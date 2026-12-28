#!/usr/bin/env node
/* =============================================================
   practice-data.mjs — the numbers behind the monthly practice
   audit (.claude/skills/practice-audit/SKILL.md): how work moved,
   what readers opened and reported, what each PR would do better.
   Read-only. Prints Markdown.

     node tools/practice-data.mjs [days] [other repo names…]     default 30
   ============================================================= */
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert';

// Public repos only: this file is public, so private ones are named on the command line.
const REPOS = ['skflx.github.io', 'ohns-wiki-skflx', 'skull-base-atlas', ...process.argv.slice(3)];
const COUNTER = 'https://skflx.goatcounter.com/counter/';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const HOUR = 36e5;
export const median = (xs) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
/** The text after the last "Next time:" in a PR description, or '' when absent or "none". */
export const nextTime = (body) => {
  const all = [...String(body ?? '').matchAll(/^\W*next time:\W*(.+)$/gim)];
  const text = all.length ? all.at(-1)[1].trim() : '';
  return /^none\W*$/i.test(text) ? '' : text;
};

/* curl and gh, not fetch: Node's fetch ignores the sandbox HTTPS proxy. */
const gh = (route) => JSON.parse(execFileSync('gh', ['api', route], { encoding: 'utf8', maxBuffer: 1 << 28 }));
function since(repo, kind, start) {
  const out = [];
  for (let page = 1; ; page++) {
    const batch = gh(`repos/skflx/${repo}/${kind}?state=all&sort=updated&direction=desc&per_page=100&page=${page}`);
    out.push(...batch.filter((x) => x.updated_at >= start));
    if (batch.length < 100 || batch.at(-1).updated_at < start) return out;
  }
}
function views(page, start) {
  try {
    const out = execFileSync('curl', ['-sS', '-m', '20', '-w', '\n%{http_code}', `${COUNTER}${encodeURIComponent(page)}.json?start=${start}`], { encoding: 'utf8' });
    const cut = out.lastIndexOf('\n'), code = out.slice(cut + 1);
    if (code === '404') return 0; // never visited
    return code === '200' ? Number(JSON.parse(out.slice(0, cut)).count.replace(/\D/g, '')) : null;
  } catch { return null; }
}

function main() {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 2, 3]), 2.5);
  assert.equal(median([]), null);
  assert.equal(nextTime('Done.\n\nNext time: read CI first.\n\nfooter'), 'read CI first.');
  assert.equal(nextTime('**Next time:** ask sooner'), 'ask sooner');
  assert.equal(nextTime('Next time: none.'), '');
  assert.equal(nextTime(null), '');

  const days = Number(process.argv[2] ?? 30);
  if (!(days > 0)) { console.error('Usage: node tools/practice-data.mjs [days] [other repo names…]'); process.exit(2); }
  const start = new Date(Date.now() - days * 24 * HOUR).toISOString();
  const lines = [], fixes = [];
  console.log(`# Last ${days} days (since ${start.slice(0, 10)})\n\n## How work moved\n`);
  console.log('| Repo | PRs opened | Merged | Closed unmerged | Waiting now | Median hours to merge | Issues opened | Issues closed | Reader reports |\n|---|---|---|---|---|---|---|---|---|');
  for (const repo of REPOS) {
    const prs = since(repo, 'pulls', start), issues = since(repo, 'issues', start).filter((i) => !i.pull_request);
    const merged = prs.filter((p) => p.merged_at >= start);
    const hours = median(merged.map((p) => (new Date(p.merged_at) - new Date(p.created_at)) / HOUR));
    const waiting = gh(`repos/skflx/${repo}/pulls?state=open&per_page=100`).length;
    const opened = issues.filter((i) => i.created_at >= start);
    console.log(`| ${[repo, prs.filter((p) => p.created_at >= start).length, merged.length,
      prs.filter((p) => !p.merged_at && p.closed_at >= start).length, waiting, hours === null ? '' : hours.toFixed(1),
      opened.length, issues.filter((i) => i.closed_at >= start).length,
      opened.filter((i) => i.labels.some((l) => l.name === 'feedback')).length].join(' | ')} |`);
    for (const p of merged) if (nextTime(p.body)) lines.push(`- ${repo}#${p.number}: ${nextTime(p.body)}`);
    for (const p of merged) if (/^(fix|repair|revert|restore|correct)\b/i.test(p.title)) fixes.push(`- ${repo}#${p.number}: ${p.title}`);
  }
  console.log(`\n## "Next time" lines\n\n${lines.join('\n') || 'None.'}`);
  console.log(`\n## Merged PRs that repaired something\n\n${fixes.join('\n') || 'None.'}`);

  console.log('\n## What was opened\n');
  const total = views('TOTAL', start.slice(0, 10));
  if (total === null) {
    console.log('Not readable. The owner turns on "Allow adding visitor counts on your website" in GoatCounter\'s settings.');
    return;
  }
  const win = {};
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/quiz/manifest.js'), 'utf8'), { window: win });
  const pages = [
    ...fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).map((f) => (f === 'index.html' ? '/' : `/${f}`)),
    ...win.QUIZ_MANIFEST.map((m) => `/quiz-study.html?m=${m.slug}`),
    ...win.QUIZ_GUIDES.map((g) => `/quiz-learn.html?g=${g.slug}`),
  ].map((p) => [p, views(p, start.slice(0, 10))]).sort((a, b) => (b[1] ?? -1) - (a[1] ?? -1));
  console.log(`Site total: ${total}. Counts include the owner's own visits. The Wiki and the atlas are not counted.\n`);
  console.log(pages.map(([p, n]) => `- ${p}: ${n ?? 'unreadable'}`).join('\n'));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
