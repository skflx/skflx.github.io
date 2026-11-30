#!/usr/bin/env node
/* =============================================================
   feedback.mjs — triage CLI for open feedback issues across
   skflx/skflx.github.io and skflx/ohns-wiki-skflx via `gh`.

   Usage:
     node tools/feedback.mjs [list] [--repo site|wiki|all]
     node tools/feedback.mjs close <num> --repo <site|wiki>
   ============================================================= */
import { execFileSync } from 'node:child_process';

const REPOS = {
  site: 'skflx/skflx.github.io',
  wiki: 'skflx/ohns-wiki-skflx',
};

const args = process.argv.slice(2);
let cmd = 'list';
let issueNum = null;
let repoArg = 'all';

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--repo') {
    repoArg = args[++i] || '';
  } else if (a === 'list' || a === 'close') {
    cmd = a;
  } else if (/^\d+$/.test(a) && cmd === 'close' && !issueNum) {
    issueNum = a;
  } else {
    console.error(`Unknown argument: ${a}`);
    process.exit(2);
  }
}

function gh(ghArgs) {
  return execFileSync('gh', ghArgs, { encoding: 'utf8' });
}

if (cmd === 'close') {
  if (!issueNum) {
    console.error('Usage: node tools/feedback.mjs close <num> --repo <site|wiki>');
    process.exit(2);
  }
  if (!REPOS[repoArg]) {
    console.error('Pass --repo site or --repo wiki when closing an issue.');
    process.exit(2);
  }
  const repo = REPOS[repoArg];
  gh(['issue', 'close', issueNum, '--repo', repo]);
  try {
    gh(['issue', 'edit', issueNum, '--repo', repo, '--remove-label', 'status:triage']);
  } catch { /* ignore if label already removed */ }
  console.log(`Closed ${repo}#${issueNum}`);
  process.exit(0);
}

const selected = repoArg === 'all'
  ? Object.entries(REPOS)
  : (REPOS[repoArg] ? [[repoArg, REPOS[repoArg]]] : null);

if (!selected) {
  console.error(`Invalid --repo "${repoArg}" (expected site, wiki, or all).`);
  process.exit(2);
}

let total = 0;
for (const [alias, repo] of selected) {
  const raw = gh([
    'issue', 'list',
    '--repo', repo,
    '--label', 'feedback',
    '--label', 'status:triage',
    '--state', 'open',
    '--limit', '50',
    '--json', 'number,title,url,body,labels,createdAt',
  ]);
  const issues = JSON.parse(raw);
  console.log(`## ${alias} (${repo}) — ${issues.length} open triage issue(s)`);
  if (!issues.length) {
    console.log('_None._\n');
    continue;
  }
  for (const iss of issues) {
    total++;
    const labelNames = (iss.labels || []).map((l) => l.name).join(', ');
    console.log(`\n### #${iss.number} ${iss.title}`);
    console.log(`- Repo: ${repo}`);
    console.log(`- URL: ${iss.url}`);
    console.log(`- Created: ${iss.createdAt}`);
    console.log(`- Labels: ${labelNames}`);
    if (iss.body) {
      console.log('');
      console.log(iss.body.trim());
    }
    console.log('');
  }
}
console.log(`Total triage issues: ${total}`);
