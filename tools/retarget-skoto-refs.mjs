#!/usr/bin/env node
/* =============================================================
   retarget-skoto-refs.mjs — rewrite aliased sk.oto references in
   OKSAT guide chapters (`ref`) and modules (`skoto` / `option.skoto`)
   to canonical note paths using tools/skoto-notes.json.

   Usage:
     node tools/retarget-skoto-refs.mjs [--dry-run]
   ============================================================= */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => path.join(ROOT, p);

function decodeJsString(token) {
  const quote = token[0];
  const inner = token.slice(1, -1);
  return inner.replace(/\\(.)/g, (_, ch) => {
    if (ch === 'n') return '\n';
    if (ch === 'r') return '\r';
    if (ch === 't') return '\t';
    if (ch === quote || ch === '\\') return ch;
    return ch;
  });
}

function encodeJsString(value, quote) {
  const escaped = value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t')
    .replace(new RegExp(quote, 'g'), '\\' + quote);
  return quote + escaped + quote;
}

function rewriteStringsInExpr(src, propPattern, aliases, noteSet, fileLabel, changes) {
  const propRe = new RegExp(`(\\b(?:${propPattern})\\s*:\\s*)(\\[[\\s\\S]*?\\]|'(?:\\\\.|[^'\\\\])*'|"(?:\\\\.|[^"\\\\])*")`, 'g');
  return src.replace(propRe, (whole, prefix, expr) => {
    const strRe = /'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/g;
    const nextExpr = expr.replace(strRe, (tok) => {
      const val = decodeJsString(tok);
      if (!noteSet.has(val) && Object.prototype.hasOwnProperty.call(aliases, val)) {
        const nextVal = aliases[val];
        changes.push(`${fileLabel}: "${val}" -> "${nextVal}"`);
        return encodeJsString(nextVal, tok[0]);
      }
      return tok;
    });
    return prefix + nextExpr;
  });
}

function listJsFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...listJsFiles(abs));
    else if (ent.isFile() && ent.name.endsWith('.js')) out.push(abs);
  }
  return out.sort();
}

function main() {
  const dryRun = process.argv.includes('--dry-run');
  const snap = JSON.parse(fs.readFileSync(rel('tools/skoto-notes.json'), 'utf8'));
  const aliases = snap.aliases || {};
  const noteSet = new Set(snap.notes || []);
  const changes = [];

  for (const abs of listJsFiles(rel('js/oksat/guides'))) {
    const label = path.relative(ROOT, abs);
    const src = fs.readFileSync(abs, 'utf8');
    const next = rewriteStringsInExpr(src, 'ref', aliases, noteSet, label, changes);
    if (next !== src && !dryRun) fs.writeFileSync(abs, next, 'utf8');
  }

  for (const abs of listJsFiles(rel('js/oksat/modules'))) {
    const label = path.relative(ROOT, abs);
    const src = fs.readFileSync(abs, 'utf8');
    const next = rewriteStringsInExpr(src, 'skoto', aliases, noteSet, label, changes);
    if (next !== src && !dryRun) fs.writeFileSync(abs, next, 'utf8');
  }

  for (const c of changes) console.log(c);
  console.log(`${dryRun ? 'Would rewrite' : 'Rewrote'} ${changes.length} reference(s).`);
}

main();
