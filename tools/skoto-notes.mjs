#!/usr/bin/env node
/* =============================================================
   skoto-notes.mjs — snapshot the note list and frontmatter metadata
   of skflx/ohns-wiki-skflx.

   Lists content/<path>.md (without content/ prefix or .md suffix),
   sorted lexicographically, and writes tools/skoto-notes.json with:
     { generated, notes, aliases, ids, tags }

   Usage:
     node tools/skoto-notes.mjs [local-wiki-repo-path]
   ============================================================= */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, 'skoto-notes.json');
const REPO = 'skflx/ohns-wiki-skflx';

function walkMarkdown(dir, prefix, out) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${ent.name}` : ent.name;
    if (ent.isDirectory()) walkMarkdown(path.join(dir, ent.name), rel, out);
    else if (ent.isFile() && ent.name.endsWith('.md')) out.push(rel.slice(0, -3));
  }
}

function unquoteYaml(raw) {
  const s = raw.trim();
  if (!s) return '';
  if (s.startsWith('"') && s.endsWith('"') && s.length >= 2) {
    return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
  if (s.startsWith("'") && s.endsWith("'") && s.length >= 2) {
    return s.slice(1, -1).replace(/''/g, "'");
  }
  return s.replace(/\s+#.*$/, '').trim();
}

function parseInlineList(rest) {
  const inner = rest.slice(1, -1).trim();
  if (!inner) return [];
  const items = [];
  let cur = '';
  let quote = null;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (quote) {
      if (ch === '\\' && quote === '"' && i + 1 < inner.length) {
        cur += ch + inner[++i];
      } else if (ch === quote) {
        if (quote === "'" && inner[i + 1] === "'") {
          cur += "''";
          i++;
        } else {
          cur += ch;
          quote = null;
        }
      } else {
        cur += ch;
      }
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
    } else if (ch === ',') {
      const val = unquoteYaml(cur);
      if (val) items.push(val);
      cur = '';
    } else {
      cur += ch;
    }
  }
  const last = unquoteYaml(cur);
  if (last) items.push(last);
  return items;
}

function parseFrontmatterLists(mdText) {
  const out = { aliases: [], tags: [], ids: [] };
  const m = mdText.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!m) return out;
  const lines = m[1].split(/\r?\n/);
  let current = null;
  for (const line of lines) {
    const keyMatch = line.match(/^([A-Za-z0-9_-]+):(?:\s*(.*))?$/);
    if (keyMatch) {
      const key = keyMatch[1];
      const rest = (keyMatch[2] || '').trim();
      if (key === 'aliases' || key === 'tags' || key === 'ids') {
        current = key;
        if (rest.startsWith('[') && rest.endsWith(']')) {
          out[key].push(...parseInlineList(rest));
          current = null;
        } else if (rest && rest !== 'null' && rest !== '~') {
          const v = unquoteYaml(rest);
          if (v) out[key].push(v);
        }
      } else {
        current = null;
      }
      continue;
    }
    if (current) {
      const itemMatch = line.match(/^\s+-\s+(.*)$/);
      if (itemMatch) {
        const val = unquoteYaml(itemMatch[1]);
        if (val) out[current].push(val);
      } else if (/^\S/.test(line)) {
        current = null;
      }
    }
  }
  return out;
}

function sortObject(obj) {
  const sorted = {};
  for (const k of Object.keys(obj).sort()) sorted[k] = obj[k];
  return sorted;
}

async function fetchTree() {
  try {
    const raw = execFileSync('gh', ['api', `repos/${REPO}/git/trees/HEAD?recursive=1`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return JSON.parse(raw);
  } catch {
    const res = await fetch(`https://api.github.com/repos/${REPO}/git/trees/HEAD?recursive=1`, {
      headers: { 'User-Agent': 'skflx-skoto-notes' },
    });
    if (!res.ok) throw new Error(`GitHub API HTTP ${res.status}`);
    return res.json();
  }
}

async function main() {
  const localArg = process.argv[2];
  let contentDir = null;
  if (localArg) {
    contentDir = path.resolve(localArg, 'content');
    if (!fs.existsSync(contentDir)) {
      console.error(`Content directory not found: ${contentDir}`);
      process.exit(1);
    }
  } else {
    for (const candidate of [process.env.SKOTO_WIKI_DIR, path.join(os.homedir(), 'Desktop', 'ohns-wiki-skflx')]) {
      if (candidate && fs.existsSync(path.join(path.resolve(candidate), 'content'))) {
        contentDir = path.join(path.resolve(candidate), 'content');
        break;
      }
    }
  }

  let notes = [];
  const rawAliases = {};
  const rawIds = {};
  const rawTags = {};

  if (contentDir) {
    walkMarkdown(contentDir, '', notes);
    notes.sort();
    const noteSet = new Set(notes);
    for (const notePath of notes) {
      const md = fs.readFileSync(path.join(contentDir, `${notePath}.md`), 'utf8');
      const fm = parseFrontmatterLists(md);
      const slash = notePath.lastIndexOf('/');
      const folder = slash !== -1 ? notePath.slice(0, slash) : '';
      for (const alias of fm.aliases) {
        const aliasPath = folder ? `${folder}/${alias}` : alias;
        if (!noteSet.has(aliasPath) && !Object.prototype.hasOwnProperty.call(rawAliases, aliasPath)) {
          rawAliases[aliasPath] = notePath;
        }
      }
      for (const id of fm.ids) {
        if (!Object.prototype.hasOwnProperty.call(rawIds, id)) rawIds[id] = new Set();
        rawIds[id].add(notePath);
      }
      if (fm.tags.length) {
        rawTags[notePath] = fm.tags.join(' ');
      }
    }
  } else {
    const tree = await fetchTree();
    if (tree.truncated) {
      console.error('GitHub git tree response was truncated; pass a local clone path instead.');
      process.exit(1);
    }
    notes = (tree.tree || [])
      .filter((t) => t.type === 'blob' && t.path.startsWith('content/') && t.path.endsWith('.md'))
      .map((t) => t.path.slice('content/'.length, -'.md'.length));
    notes.sort();
  }

  const idsSorted = {};
  for (const id of Object.keys(rawIds).sort()) {
    idsSorted[id] = [...rawIds[id]].sort();
  }

  const payload = {
    generated: new Date().toISOString().slice(0, 10),
    notes,
    aliases: sortObject(rawAliases),
    ids: idsSorted,
    tags: sortObject(rawTags),
  };
  fs.writeFileSync(OUT, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${notes.length} notes (${Object.keys(payload.aliases).length} aliases, ${Object.keys(payload.ids).length} ids) to ${path.relative(process.cwd(), OUT)}`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
