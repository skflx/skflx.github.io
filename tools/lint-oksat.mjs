#!/usr/bin/env node
/* =============================================================
   lint-oksat.mjs — quality lint for OKSAT modules (js/oksat/modules/*).

   tools/check-data.mjs enforces the structural minimum (count, ids,
   correct option). This enforces the rest of docs/authoring-oksat.md's
   quality spec and the authoring lessons in .claude/skills/oksat-module:

     ERROR  domains 5–8; concepts 20–50 (a guide's companion module: up to
            its chapters and sections); 1–3 concepts per item; unknown or
            orphan concepts; duplicate ids; missing brief/detailed/answer;
            image or explanationImage that does not exist or lacks alt text;
            headings (^#{1,6}\s), backticks, or unbalanced * or [[ ]] in text;
            raw citation/[[src|...]] leaks in stem or options[].text;
            longest-key bias on draft modules.
     WARN   answer-letter skew (any letter >40% of MCQs); longest-key bias
            on non-draft modules; no recall items; no case-* concepts or cases
            not at the end; items lacking `section` in a >30-item module;
            exclamation marks.

   Usage:  node tools/lint-oksat.mjs [slug ...]     (default: every module)
   Exits nonzero on any ERROR. Deps-free.
   ============================================================= */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (rel) => {
  const w = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), w);
  return w.window;
};

const { OKSAT_MANIFEST: manifest, OKSAT_GUIDES: guides = [] } = load('js/oksat/manifest.js');
const want = process.argv.slice(2);
let errors = 0;

for (const entry of manifest) {
  if (want.length && !want.includes(entry.slug)) continue;
  const { meta, DOMAINS, CONCEPTS, ITEMS } = load(entry.data).__MCQ_MODULE;
  const E = (m) => { errors++; console.log(`  ERROR ${entry.slug}: ${m}`); };
  const W = (m) => console.log(`  warn  ${entry.slug}: ${m}`);
  console.log(`\n${entry.slug} (${ITEMS.length} items)`);

  // A guide's companion module (same slug) keys one concept per guide section, so its caps follow the guide.
  const guide = guides.find((g) => g.slug === entry.slug);
  const maxD = guide ? Math.max(8, guide.chapters.filter((c) => c.k).length) : 8;
  const maxC = guide ? Math.max(50, guide.chapters.reduce((n, c) => n + (c.sections || 0), 0)) : 50;
  // A draft companion grows one chapter at a time, so its minimums wait until the owner drops `draft`.
  const minD = guide && entry.draft ? 1 : 5, minC = guide && entry.draft ? 1 : 20;
  const nd = Object.keys(DOMAINS).length;
  if (nd < minD || nd > maxD) E(`${nd} domains (spec ${minD}–${maxD})`);
  const nc = Object.keys(CONCEPTS).length;
  if (nc < minC || nc > maxC) E(`${nc} concepts (spec ${minC}–${maxC})`);
  for (const [k, c] of Object.entries(CONCEPTS)) if (!DOMAINS[c.domain]) E(`concept ${k}: unknown domain ${c.domain}`);

  const used = new Set(), ids = new Set();
  const badPlainMd = /\*\*|^#{1,6}\s|`|(?:\[\[|\]\])/m;
  const badRichMd = /^#{1,6}\s|`/m;
  const citeLeak = /\[[A-Z]+\d+(?:\s*,\s*[A-Z]+\d+)*\]|\[\[src\|/;
  const checkRich = (s) => {
    if (badRichMd.test(s)) return 'markdown heading or backtick in text';
    const bare = s.replace(/\\\*/g, '').replace(/\[\[(?:src|vet)\|[^\]]+\]\]/g, '');
    if (/\[\[|\]\]/.test(bare)) return 'unbalanced or unsupported [[ ]] chip in text';
    let bold = false, ital = false;
    const tok = /\*\*|\*/g;
    let m;
    while ((m = tok.exec(bare))) {
      if (m[0] === '**') bold = !bold;
      else ital = !ital;
    }
    if (bold || ital) return 'unbalanced * or ** in text (escape a literal star as \\*)';
    return null;
  };
  ITEMS.forEach((it, i) => {
    const w = `${it.id || '#' + i}`;
    if (ids.has(it.id)) E(`duplicate id ${w}`);
    ids.add(it.id);
    const n = (it.concepts || []).length;
    if (n < 1 || n > 3) E(`${w}: ${n} concept tags (spec 1–3)`);
    (it.concepts || []).forEach((c) => { used.add(c); if (!CONCEPTS[c]) E(`${w}: unknown concept ${c}`); });
    const recall = it.type === 'recall';
    if (!it.brief) E(`${w}: missing brief`);
    if (recall ? !it.answer : !it.detailed) E(`${w}: missing ${recall ? 'answer' : 'detailed'}`);
    for (const k of ['image', 'explanationImage']) {
      if (!it[k]) continue;
      if (!fs.existsSync(path.join(ROOT, it[k]))) E(`${w}: ${k} not found: ${it[k]}`);
      if (!it[k + 'Alt']) E(`${w}: ${k} has no ${k}Alt`);
    }
    const richFields = [it.stem, it.answer, it.brief, it.detailed, ...Object.values(it.distractorNotes || {})].filter(Boolean);
    for (const f of richFields) {
      const err = checkRich(String(f));
      if (err) { E(`${w}: ${err}`); break; }
    }
    for (const o of (it.options || [])) {
      const t = String((o && o.text) || '');
      if (badPlainMd.test(t)) E(`${w}: unsupported markdown or [[ ]] in plain-text option ${o.id}`);
      if (citeLeak.test(t)) E(`${w}: raw citation or [[src|...]] leak in option ${o.id}`);
    }
    if (it.stem && citeLeak.test(String(it.stem))) E(`${w}: raw citation or [[src|...]] leak in stem`);
    const text = [it.stem, it.answer, it.brief, it.detailed, ...(it.options || []).map((o) => o.text)].filter(Boolean).join('\n');
    if (/!/.test(text)) W(`${w}: exclamation mark (voice is a teaching attending)`);
    if (ITEMS.length > 30 && !it.section) W(`${w}: no section label`);
  });
  for (const c of Object.keys(CONCEPTS)) if (!used.has(c)) E(`orphan concept ${c}`);

  const mcq = ITEMS.filter((i) => (i.type || 'mcq') === 'mcq');
  const dist = {};
  mcq.forEach((i) => { dist[i.correct] = (dist[i.correct] || 0) + 1; });
  const top = Math.max(0, ...Object.values(dist));
  if (mcq.length >= 10 && top / mcq.length > 0.4) W(`answer-letter skew ${JSON.stringify(dist)}`);
  if (mcq.length && mcq.length === ITEMS.length) W('no recall items (free-response)');

  const reportKey = entry.draft === true ? E : W;
  const mcq3 = mcq.filter((it) => (it.options || []).length >= 3);
  let strictLong = 0;
  mcq3.forEach((it) => {
    const w = `${it.id}`;
    const keyOpt = it.options.find((o) => String(o.id) === String(it.correct));
    const keyLen = String((keyOpt && keyOpt.text) || '').trim().length;
    const maxDistLen = Math.max(0, ...it.options.filter((o) => String(o.id) !== String(it.correct)).map((o) => String(o.text || '').trim().length));
    if (keyLen > maxDistLen) strictLong++;
    if (!it.allowLongKey && keyLen > maxDistLen + 15 && keyLen > maxDistLen * 1.20) {
      reportKey(`${w}: correct option longer than distractors (${keyLen} vs max ${maxDistLen} chars)`);
    }
  });
  if (mcq3.length >= 10 && strictLong / mcq3.length > 0.35) {
    reportKey(`longest-key skew: ${strictLong}/${mcq3.length} (${Math.round((strictLong / mcq3.length) * 100)}%) MCQs have strictly longest key (>35%)`);
  }

  const caseKeys = Object.keys(CONCEPTS).filter((k) => k.startsWith('case-'));
  if (!caseKeys.length) W('no case-* concepts (synthesis cases)');
  else {
    const firstCase = ITEMS.findIndex((it) => it.concepts.some((c) => c.startsWith('case-')));
    const late = ITEMS.slice(firstCase).filter((it) => !it.concepts.some((c) => c.startsWith('case-')));
    if (late.length) W(`${late.length} non-case item(s) after the first case (cases belong at the end)`);
  }
  if (!meta.sources || !meta.sources.length) W('meta.sources is empty');
}

console.log(errors ? `\n${errors} error(s)` : '\nOK');
process.exit(errors ? 1 : 0);
