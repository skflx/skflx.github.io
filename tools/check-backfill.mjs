#!/usr/bin/env node
/* =============================================================
   check-backfill.mjs — compare OKSAT_MANIFEST (CONCEPTS/ITEMS)
   and OKSAT_GUIDES (sections ref) against tools/skoto-notes.json
   (notes + ids), printing uncovered concepts and sections grouped
   by subspecialty.

   Usage:
     node tools/check-backfill.mjs [--slug <slug>]
   ============================================================= */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => path.join(ROOT, p);

function loadWindow(absPath) {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(absPath, 'utf8'), ctx);
  return ctx.window;
}

function parseSlugArg(argv) {
  const i = argv.indexOf('--slug');
  if (i === -1) return null;
  return argv[i + 1] || null;
}

function main() {
  const filterSlug = parseSlugArg(process.argv.slice(2));
  const man = loadWindow(rel('js/oksat/manifest.js'));
  const subs = man.OKSAT_SUBSPECIALTIES || {};
  const snap = JSON.parse(fs.readFileSync(rel('tools/skoto-notes.json'), 'utf8'));
  const noteSet = new Set(snap.notes || []);
  const idsMap = snap.ids || {};

  const bySub = new Map();
  const ensureSub = (key) => {
    if (!bySub.has(key)) bySub.set(key, { modules: [], guides: [] });
    return bySub.get(key);
  };

  let totalConcepts = 0;
  let uncoveredConcepts = 0;
  for (const entry of man.OKSAT_MANIFEST || []) {
    if (filterSlug && entry.slug !== filterSlug) continue;
    const mod = loadWindow(rel(entry.data)).__MCQ_MODULE || {};
    const concepts = mod.CONCEPTS || {};
    const items = mod.ITEMS || [];

    const conceptRefs = new Map();
    for (const it of items) {
      const refs = []
        .concat(it.skoto || [], (it.options || []).map((o) => o.skoto).filter(Boolean))
        .filter((r) => typeof r === 'string' && noteSet.has(r));
      if (!refs.length) continue;
      for (const c of it.concepts || []) {
        if (!conceptRefs.has(c)) conceptRefs.set(c, []);
        conceptRefs.get(c).push(...refs);
      }
    }

    const missing = [];
    for (const [cid, cobj] of Object.entries(concepts)) {
      totalConcepts++;
      const idKey = `${entry.slug}:${cid}`;
      const viaId = (idsMap[idKey] || []).some((p) => noteSet.has(p));
      const viaItem = (conceptRefs.get(cid) || []).length > 0;
      if (!viaId && !viaItem) {
        uncoveredConcepts++;
        missing.push({ id: cid, label: cobj && cobj.label ? cobj.label : cid });
      }
    }

    ensureSub(entry.subspecialty || 'other').modules.push({
      slug: entry.slug,
      title: entry.title,
      total: Object.keys(concepts).length,
      missing,
    });
  }

  let totalSections = 0;
  let uncoveredSections = 0;
  for (const guide of man.OKSAT_GUIDES || []) {
    if (filterSlug && guide.slug !== filterSlug) continue;
    const missing = [];
    let guideSections = 0;
    for (const chMeta of guide.chapters || []) {
      const ch = loadWindow(rel(chMeta.data)).__OKSAT_CHAPTER || {};
      for (const sec of ch.sections || []) {
        totalSections++;
        guideSections++;
        const refs = Array.isArray(sec.ref) ? sec.ref : [];
        const valid = refs.filter((r) => noteSet.has(r));
        const unknown = refs.filter((r) => !noteSet.has(r));
        if (!valid.length) {
          uncoveredSections++;
          missing.push({
            chapter: chMeta.id,
            id: sec.id,
            title: sec.title,
            unknown,
          });
        }
      }
    }
    ensureSub(guide.subspecialty || 'other').guides.push({
      slug: guide.slug,
      title: guide.title,
      total: guideSections,
      missing,
    });
  }

  if (filterSlug && totalConcepts === 0 && totalSections === 0) {
    console.error(`No module or guide found for --slug ${filterSlug}`);
    process.exit(1);
  }

  for (const [subKey, group] of bySub.entries()) {
    const label = (subs[subKey] && subs[subKey].label) || subKey;
    console.log(`\n=== ${label} (${subKey}) ===`);
    for (const m of group.modules) {
      console.log(`  Module ${m.slug} (${m.title}): ${m.total - m.missing.length}/${m.total} concepts covered`);
      for (const c of m.missing) {
        console.log(`    - ${m.slug}:${c.id} (${c.label})`);
      }
    }
    for (const g of group.guides) {
      console.log(`  Guide ${g.slug} (${g.title}): ${g.total - g.missing.length}/${g.total} sections covered`);
      for (const s of g.missing) {
        const extra = s.unknown.length ? ` [unknown ref: ${s.unknown.join(', ')}]` : '';
        console.log(`    - ${s.chapter}/${s.id}: ${s.title}${extra}`);
      }
    }
  }

  console.log(`\nSummary: ${totalConcepts - uncoveredConcepts}/${totalConcepts} concepts covered, ${totalSections - uncoveredSections}/${totalSections} guide sections covered.`);
}

main();
