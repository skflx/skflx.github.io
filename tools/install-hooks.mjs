#!/usr/bin/env node
/* =============================================================
   install-hooks.mjs — idempotently install repo git hooks into
   the current git dir (works in both normal clones and worktrees).
   ============================================================= */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function installHooks({ quiet = false } = {}) {
  const src = path.join(ROOT, 'tools/hooks/commit-msg');
  if (!fs.existsSync(src)) {
    throw new Error(`Hook source missing: ${src}`);
  }
  const rawDest = execFileSync('git', ['rev-parse', '--git-path', 'hooks/commit-msg'], {
    cwd: ROOT,
    encoding: 'utf8',
  }).trim();
  const dest = path.resolve(ROOT, rawDest);
  const srcBuf = fs.readFileSync(src);
  let changed = true;
  if (fs.existsSync(dest)) {
    const destBuf = fs.readFileSync(dest);
    const mode = fs.statSync(dest).mode & 0o777;
    if (Buffer.compare(srcBuf, destBuf) === 0 && mode === 0o755) {
      changed = false;
    }
  }
  if (changed) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
    fs.chmodSync(dest, 0o755);
  }
  if (!quiet) {
    console.log(changed ? `Installed ${dest}` : `Hook already up to date: ${dest}`);
  }
  return dest;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  installHooks();
}
