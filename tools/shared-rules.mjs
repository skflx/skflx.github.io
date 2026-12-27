#!/usr/bin/env node
/* =============================================================
   shared-rules.mjs — one set of process rules for every repo.

   The source is the block between the shared-rules markers in this
   repo's AGENTS.md. The marker carries the block's hash, so a copy
   edited by hand fails its check.

     node tools/shared-rules.mjs             restamp the source, refresh every sibling checkout that has a copy
     node tools/shared-rules.mjs <repo dir>  also add the block to a repo that has none yet
     node tools/shared-rules.mjs --check <repo dir>   exit 1 if the block was edited or a pointer is wrong
   ============================================================= */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BLOCK = /<!-- shared-rules:(\w*)[^\n]*-->\n([\s\S]*?)<!-- \/shared-rules -->/;
const hash = (body) => crypto.createHash('sha256').update(body).digest('hex').slice(0, 8);
const wrap = (body) => `<!-- shared-rules:${hash(body)} | edit only in skflx.github.io/AGENTS.md, then run node tools/shared-rules.mjs there -->\n${body}<!-- /shared-rules -->`;

/** Problems with a repo's instruction files; empty when sound. */
export function problems(dir) {
  const file = path.join(dir, 'AGENTS.md');
  if (!fs.existsSync(file)) return ['AGENTS.md is missing'];
  const found = [];
  const m = fs.readFileSync(file, 'utf8').match(BLOCK);
  if (!m) found.push('AGENTS.md has no shared-rules block');
  else if (m[1] !== hash(m[2])) found.push('the shared-rules block was edited here: change it in skflx.github.io/AGENTS.md and run node tools/shared-rules.mjs there');
  for (const f of ['CLAUDE.md', 'GEMINI.md']) {
    const p = path.join(dir, f);
    if (!fs.existsSync(p) || !fs.readFileSync(p, 'utf8').includes('AGENTS.md')) found.push(`${f} is missing or does not point to AGENTS.md`);
  }
  return found;
}

function write(dir, body) {
  const file = path.join(dir, 'AGENTS.md');
  const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : `# AGENTS.md\n`;
  // Function replacements, so a $ in a rule is never read as a pattern.
  const next = BLOCK.test(old) ? old.replace(BLOCK, () => wrap(body)) : old.replace(/^(# [^\n]*\n)/, (h) => `${h}\n${wrap(body)}\n`);
  if (next !== old) fs.writeFileSync(file, next);
  console.log(`${next === old ? 'current' : 'updated'}  ${path.basename(dir)}/AGENTS.md`);
}

function main([flag, ...rest]) {
  if (flag === '--check') {
    const found = problems(path.resolve(rest[0] || ROOT));
    if (found.length) { console.error('shared-rules FAILED\n- ' + found.join('\n- ')); process.exit(1); }
    console.log('shared-rules OK');
    return;
  }
  const source = fs.readFileSync(path.join(ROOT, 'AGENTS.md'), 'utf8').match(BLOCK);
  if (!source) { console.error('AGENTS.md has no shared-rules block'); process.exit(1); }
  const parent = path.dirname(ROOT);
  const siblings = fs.readdirSync(parent).map((d) => path.join(parent, d)).filter((d) => {
    const f = path.join(d, 'AGENTS.md');
    return d !== ROOT && fs.existsSync(f) && BLOCK.test(fs.readFileSync(f, 'utf8'));
  });
  for (const d of new Set([ROOT, ...siblings, ...[flag, ...rest].filter(Boolean).map((p) => path.resolve(p))])) write(d, source[2]);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
