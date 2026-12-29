#!/usr/bin/env node
/* =============================================================
   prep.mjs — build-free prep step for Quiz manifests, search
   index, and asset stamps.

   1. Updates `count` and `v` on every QUIZ_MANIFEST entry and
      `sections` and `v` on every QUIZ_GUIDES chapter in
      js/quiz/manifest.js.
   2. Writes deterministic js/search-index.json (for palette.js
      and search.js, replacing runtime iframe/script loading).
   3. Runs stampPalette({ write: true }) and stampHtml across all
      root HTML pages.
   4. Brings this branch's entry in js/quiz/updates.js up to date
      (its sentence comes from tools/quiz-update.mjs).
   5. With --prune-terms, removes unused keys from TERMS in
      js/quiz/terms.js.

   Usage:
     node tools/prep.mjs [--prune-terms]
   ============================================================= */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { refresh as refreshUpdates } from './quiz-update.mjs';
import { hashOf, stampHtml, stampPalette, rootPages } from './stamp-assets.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => path.join(ROOT, p);

function loadWindow(absPath) {
  const src = fs.readFileSync(absPath, 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(src, ctx);
  return ctx.window;
}

export function buildSearchIndexPayload() {
  const man = loadWindow(rel('js/quiz/manifest.js'));
  const subs = man.QUIZ_SUBSPECIALTIES || {};
  const subLabel = (key) => (subs[key] && subs[key].label ? String(subs[key].label) : '');

  const guides = (man.QUIZ_GUIDES || [])
    .filter((g) => g && g.unlisted !== true)
    .map((g) => ({
      kicker: g.kicker || '',
      slug: g.slug,
      sub: subLabel(g.subspecialty),
      title: g.title,
    }));

  const modules = (man.QUIZ_MANIFEST || [])
    .filter((m) => m && m.unlisted !== true)
    .map((m) => {
      const mod = loadWindow(rel(m.data)).__MCQ_MODULE || {};
      const concepts = Object.entries(mod.CONCEPTS || {}).map(([id, c]) => [id, c.label]);
      const items = (mod.ITEMS || [])
        .filter((q) => q && q.stem)
        .map((q) => [q.id, (q.concepts && q.concepts[0]) || null, q.stem]);
      return {
        concepts,
        items,
        kicker: m.kicker || '',
        slug: m.slug,
        sub: subLabel(m.subspecialty),
        title: m.title,
      };
    });

  const cptDb = loadWindow(rel('js/cpt-data.js')).CPT_DB || [];
  const cpt = cptDb.map((r) => [r.code, r.desc, r.area, r.type, r.ki, r.cat]);

  const snap = JSON.parse(fs.readFileSync(rel('tools/skoto-notes.json'), 'utf8'));
  const tagsByNote = snap.tags || {};
  const wiki = (snap.notes || []).map((p) => [p, tagsByNote[p] || '']);

  /* Every [[vet|…]] mark: [module or guide slug, question or chapter id, section id ('' in a module), text]. */
  const vet = [];
  const marks = (v, add) => {
    if (typeof v === 'string') for (const m of v.matchAll(/\[\[vet\|([^\]]+)\]\]/g)) add(m[1]);
    else if (v && typeof v === 'object') Object.values(v).forEach((x) => marks(x, add));
  };
  for (const m of (man.QUIZ_MANIFEST || []).filter((x) => x.unlisted !== true)) {
    for (const q of (loadWindow(rel(m.data)).__MCQ_MODULE || {}).ITEMS || []) marks(q, (t) => vet.push([m.slug, q.id, '', t]));
  }
  for (const g of (man.QUIZ_GUIDES || []).filter((x) => x.unlisted !== true)) {
    for (const c of g.chapters || []) {
      for (const s of (loadWindow(rel(c.data)).__QUIZ_CHAPTER || {}).sections || []) marks(s, (t) => vet.push([g.slug, c.id, s.id, t]));
    }
  }

  return { cpt, guides, modules, vet, wiki };
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function updateManifest() {
  const manPath = rel('js/quiz/manifest.js');
  let src = fs.readFileSync(manPath, 'utf8');
  const man = loadWindow(manPath);

  for (const entry of man.QUIZ_MANIFEST || []) {
    const mod = loadWindow(rel(entry.data)).__MCQ_MODULE;
    const count = (mod && Array.isArray(mod.ITEMS)) ? mod.ITEMS.length : entry.count;
    const v = hashOf(entry.data);
    const dataRe = new RegExp(`(\\n([ \\t]*)data:\\s*'${escapeRe(entry.data)}',?)([ \\t]*(?:\\n|$))`);
    const slugRe = new RegExp(
      `(slug:\\s*'${escapeRe(entry.slug)}'[\\s\\S]*?)(?=\\n\\s*\\},?)`
    );
    const blockMatch = src.match(slugRe);
    if (!blockMatch) continue;
    let block = blockMatch[1];
    block = block.replace(/(\bcount:\s*)\d+/, `$1${count}`);
    if (/\bv:\s*'[^']*'/.test(block)) {
      block = block.replace(/(\bv:\s*')[^']*(')/, `$1${v}$2`);
    } else {
      block = block.replace(dataRe, (m, line, indent, nl) => {
        const withComma = line.endsWith(',') ? line : `${line},`;
        return `${withComma}\n${indent}v: '${v}',${nl}`;
      });
    }
    src = src.replace(blockMatch[1], block);
  }

  for (const guide of man.QUIZ_GUIDES || []) {
    for (const ch of guide.chapters || []) {
      const chObj = loadWindow(rel(ch.data)).__QUIZ_CHAPTER;
      const hasSections = Array.isArray(chObj && chObj.sections);
      const secCount = hasSections ? chObj.sections.length : null;
      const v = hashOf(ch.data);
      const lineRe = new RegExp(`^([^\\n]*data:\\s*'${escapeRe(ch.data)}'[^\\n]*)$`, 'm');
      src = src.replace(lineRe, (line) => {
        let next = line;
        if (secCount !== null) {
          if (/\bsections:\s*\d+/.test(next)) {
            next = next.replace(/(\bsections:\s*)\d+/, `$1${secCount}`);
          } else {
            next = next.replace(/(\bdata:\s*')/, `sections: ${secCount}, $1`);
          }
        }
        if (/\bv:\s*'[^']*'/.test(next)) {
          next = next.replace(/(\bv:\s*')[^']*(')/, `$1${v}$2`);
        } else {
          next = next.replace(
            new RegExp(`(data:\\s*'${escapeRe(ch.data)}')(\\s*(?:,\\s*)?\\})`),
            `$1, v: '${v}'$2`
          );
        }
        return next;
      });
    }
  }

  const prev = fs.readFileSync(manPath, 'utf8');
  if (src !== prev) {
    fs.writeFileSync(manPath, src, 'utf8');
    console.log('updated js/quiz/manifest.js');
  }
}

function pruneUnusedTerms() {
  const man = loadWindow(rel('js/quiz/manifest.js'));
  const termsPath = rel('js/quiz/terms.js');
  const T = loadWindow(termsPath).QuizTerms;
  if (!T) return;

  const SKIP = new Set(['t', 'id', 'src', 'k', 'alt', 'm', 'c', 'ref', 'refs', 'tone', 'data', 'g', 'base', 'dirs', 'poly', 'modes', 'mode', 'on']);
  const used = new Set();
  const scanVal = (v, key) => {
    if (typeof v === 'string') {
      if (SKIP.has(key)) return;
      const r = T.scan(v.replace(/\[\[[^\]]+\]\]/g, ' ').replace(/\\?\*/g, ''));
      r.hits.forEach((x) => used.add(x.key));
    } else if (Array.isArray(v)) {
      v.forEach((x) => scanVal(x, key));
    } else if (v && typeof v === 'object') {
      for (const [k, x] of Object.entries(v)) scanVal(x, k);
    }
  };

  for (const g of man.QUIZ_GUIDES || []) {
    for (const c of g.chapters || []) {
      const ch = loadWindow(rel(c.data)).__QUIZ_CHAPTER;
      if (ch) scanVal(ch, '');
    }
  }

  const idle = T.keys().filter((k) => !used.has(k));
  if (!idle.length) {
    console.log('terms.js: no unused terms to prune');
    return;
  }

  let src = fs.readFileSync(termsPath, 'utf8');
  for (const key of idle) {
    const lineRe = new RegExp(`^[ \\t]*'${escapeRe(key)}':[^\\n]*\\n`, 'm');
    src = src.replace(lineRe, '');
  }
  fs.writeFileSync(termsPath, src, 'utf8');
  console.log(`pruned ${idle.length} unused term(s) from js/quiz/terms.js: ${idle.join(', ')}`);
}

function main() {
  const pruneTerms = process.argv.includes('--prune-terms');
  updateManifest();
  refreshUpdates();

  const indexPath = rel('js/search-index.json');
  const indexJson = JSON.stringify(buildSearchIndexPayload()) + '\n';
  if (!fs.existsSync(indexPath) || fs.readFileSync(indexPath, 'utf8') !== indexJson) {
    fs.writeFileSync(indexPath, indexJson, 'utf8');
    console.log('wrote js/search-index.json');
  }

  const pal = stampPalette({ write: true });
  for (const e of pal.errors) console.log(`error   ${e}`);
  for (const s of pal.stale) console.log(`stamped  ${s}`);
  if (pal.errors.length) process.exit(1);

  for (const page of rootPages()) {
    const abs = rel(page);
    const { html, stale } = stampHtml(fs.readFileSync(abs, 'utf8'));
    for (const s of stale) console.log(`stamped  ${page}: ${s}`);
    if (stale.length) fs.writeFileSync(abs, html, 'utf8');
  }

  if (pruneTerms) pruneUnusedTerms();
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
