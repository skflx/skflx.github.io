#!/usr/bin/env node
/* =============================================================
   quiz-update.mjs — writes this branch's entry in js/quiz/updates.js, the list behind quiz-updates.html.
   You write the sentence; the questions and chapters are found by comparing the files with master.

     node tools/quiz-update.mjs "What changed, in one sentence"   write or replace this branch's entry
     node tools/quiz-update.mjs --check                           fail if Quiz content changed and the entry does not say so

   node tools/prep.mjs then keeps the entry's questions and chapters current. A change with no question or chapter in it (the hub, the viewer) needs a sentence too,
   but nothing checks that one.
   ============================================================= */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = 'js/quiz/updates.js';
const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });
const run = (src) => { const c = { window: {} }; if (src) vm.runInNewContext(src, c); return c.window; };

/* Readers: a file at a commit, or in the working tree (rev = null). Missing file: ''. */
const read = (rev, p) => {
  try { return rev ? git('show', `${rev}:${p}`) : fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch { return ''; }
};
const changedPaths = (from, to) => new Set((to ? git('diff', '--name-only', from, to)
  : git('diff', '--name-only', from) + git('ls-files', '--others', '--exclude-standard')).split('\n').filter(Boolean));

/* Questions and chapters that differ between two states. A redrawn figure counts for each question or chapter that shows it. */
export function changesBetween(from, to = null) {
  const paths = changedPaths(from, to);
  const images = [...paths].filter((p) => p.startsWith('images/quiz/'));
  const man = run(read(to, 'js/quiz/manifest.js'));
  /* chapters write a figure's folder and file name apart */
  const shows = (src) => images.some((p) => src.includes(path.dirname(p) + '/') && src.includes(path.basename(p)));
  const out = [];
  for (const g of man.QUIZ_GUIDES || []) {
    const c = g.chapters.filter((ch) => paths.has(ch.data) || shows(read(to, ch.data))).map((ch) => ch.id);
    if (!c.length) continue;
    out.push(g.chapters.every((ch) => !read(from, ch.data)) ? { g: g.slug, isNew: true } : { g: g.slug, c });
  }
  for (const m of man.QUIZ_MANIFEST || []) {
    if (!paths.has(m.data) && !images.length) continue;
    const items = (rev) => new Map(((run(read(rev, m.data)).__MCQ_MODULE || {}).ITEMS || []).map((q) => [q.id, JSON.stringify(q)]));
    const old = items(from);
    const now = items(to);
    if (!old.size && now.size) { out.push({ m: m.slug, isNew: true }); continue; }
    const added = [...now.keys()].filter((id) => !old.has(id));
    const changed = [...now].filter(([id, s]) => old.has(id) && (old.get(id) !== s || images.some((p) => s.includes(p)))).map(([id]) => id);
    if (added.length || changed.length) out.push({ m: m.slug, ...(added.length && { added }), ...(changed.length && { changed }) });
  }
  return out;
}

const HEAD = `/* What changed in Quiz, newest first: read by quiz-updates.html. Written by node tools/quiz-update.mjs "One sentence".
   m = module slug with question ids, g = guide slug with chapter ids. */
window.QUIZ_UPDATES = [
`;
const line = (e) => `  ${JSON.stringify(e)},\n`;
export const write = (list) => fs.writeFileSync(path.join(ROOT, FILE), HEAD + list.map(line).join('') + '];\n');

/* This branch's entry is the one master does not have. null: no origin/master to compare with. */
function state() {
  let base;
  /* While a merge of master is not committed yet, HEAD does not hold master's entries: compare with what is coming in. */
  let head = 'HEAD';
  try { git('rev-parse', '-q', '--verify', 'MERGE_HEAD'); head = 'MERGE_HEAD'; } catch { /* no merge running */ }
  try { base = git('merge-base', 'origin/master', head).trim(); } catch { return null; }
  const list = [...(run(read(null, FILE)).QUIZ_UPDATES || [])];
  const known = new Set((run(read(base, FILE)).QUIZ_UPDATES || []).map((e) => e.text));
  const at = list.findIndex((e) => !known.has(e.text));
  return { list, at, changes: changesBetween(base) };
}
function put({ list, at, changes }, text) {
  const date = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
  const entry = { date, text: text || list[at].text, changes };
  if (at >= 0) list.splice(at, 1);
  write([entry, ...list]);
  return entry;
}
/* For prep.mjs: same sentence, current questions and chapters. */
export function refresh() {
  const s = state();
  if (s && s.at >= 0 && JSON.stringify(s.list[s.at].changes) !== JSON.stringify(s.changes)) { put(s); console.log(`updated ${FILE}`); }
}

function main() {
  const text = process.argv.slice(2).find((a) => !a.startsWith('--'));
  const s = state();
  if (!s) { console.log('OK — skipped: origin/master is not available here, so there is nothing to compare with'); return; }
  if (process.argv.includes('--check')) {
    const { list, at, changes } = s;
    const listed = at < 0 ? [] : list[at].changes;
    if (JSON.stringify(listed) !== JSON.stringify(changes) && changes.length) {
      console.error(`Quiz content changed, but ${FILE} ${at < 0 ? 'has no entry for this branch' : 'lists something else'}.\n`
        + 'Run: node tools/quiz-update.mjs "What changed, in one sentence" && node tools/prep.mjs');
      process.exit(1);
    }
    console.log('OK — every changed question and chapter is in the updates list');
    return;
  }
  if (!text) { console.error('Say what changed: node tools/quiz-update.mjs "One sentence"'); process.exit(1); }
  console.log(`wrote ${FILE}: ${JSON.stringify(put(s, text))}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
