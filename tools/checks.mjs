#!/usr/bin/env node
/* =============================================================
   checks.mjs — the owner's checklist, GitHub issue #538: one line per [[vet|…]] mark in the live modules and guides,
   with a link that opens it. The owner ticks a line that is right and comments on one that is wrong.

     node tools/checks.mjs          print the ticked lines: take the [[vet|…]] mark off each (keep the words), in one PR
     node tools/checks.mjs --sync   rewrite the list from the files, keeping ticks. Run on master after a merge that
                                    adds or removes a mark: the links open the live site
   ============================================================= */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ISSUE = 'repos/skflx/skflx.github.io/issues/538';
const SITE = 'https://skflx.github.io/';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const loadWindow = (p) => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, p), 'utf8'), c); return c.window; };
const marks = (v) => (typeof v === 'string' ? [...v.matchAll(/\[\[vet\|([^\]]+)\]\]/g)].map((m) => m[1])
  : v && typeof v === 'object' ? Object.values(v).flatMap(marks) : []);

const man = loadWindow('js/quiz/manifest.js');
const lines = [];
const add = (text, where, url) => lines.push(`${text} · [${where}](${SITE}${url})`);
for (const m of man.QUIZ_MANIFEST.filter((x) => x.unlisted !== true)) {
  loadWindow(m.data).__MCQ_MODULE.ITEMS.forEach((q, i) => marks(q).forEach((t) => add(t, `${m.title}, question ${i + 1}`, `quiz-study.html?m=${m.slug}&q=${q.id}&preview=1`)));
}
for (const g of man.QUIZ_GUIDES.filter((x) => x.unlisted !== true)) {
  for (const c of g.chapters) {
    for (const s of loadWindow(c.data).__QUIZ_CHAPTER.sections || []) marks(s).forEach((t) => add(t, `${g.title}, chapter: ${c.short}`, `quiz-learn.html?g=${g.slug}&c=${c.id}#${s.id}`));
  }
}

const body = JSON.parse(execFileSync('gh', ['api', ISSUE], { encoding: 'utf8' })).body || '';
const ticked = [...body.matchAll(/^- \[x\] (.+?)\r?$/gim)].map((m) => m[1]);
if (process.argv.includes('--sync')) {
  const next = `Tick a line if it is right; for a figure, if the drawing is right. If it is wrong, leave it and comment with what to change. Then tell Claude "do the checklist".\n\n${
    lines.map((l) => `- [${ticked.includes(l) ? 'x' : ' '}] ${l}`).join('\n') || 'Nothing is waiting.'}\n`;
  execFileSync('gh', ['api', '-X', 'PATCH', ISSUE, '--input', '-'], { input: JSON.stringify({ body: next }), stdio: ['pipe', 'ignore', 'inherit'] });
  console.log(`${lines.length} on the list, ${lines.filter((l) => ticked.includes(l)).length} ticked`);
} else {
  console.log(ticked.length ? ticked.join('\n') : 'Nothing is ticked.');
}
