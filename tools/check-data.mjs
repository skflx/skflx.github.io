#!/usr/bin/env node
/* ===============================================   check-data.mjs — committed-data invariant checker (dev-only).

   The site ships no build step, so the committed JS data files ARE
   the databases: nothing re-checks the Quiz manifest/modules or the
   airway bank once they land. This does.

   Pure Node, ZERO npm dependencies. Reports PASS/FAIL per check and
   exits nonzero if any check fails. Loads window.*-style data files
   in a sandbox.

   Usage:  node tools/check-data.mjs

   Item schemas learned from the real modules (read before trusting):
   - MCQ item:    { id, type:'mcq', stem, options:[{id,text}...],
                    correct:<option id>, brief, ... concepts:[] }
   - Recall item: { id, type:'recall', stem, answer, brief, concepts:[] }
     (no options / no `correct`; graded by self-report)
   - Airway question: { id, topic, difficulty, q, a, pearl,
                        choices:[correct, ...distractors] }  (choices[0] correct)

   Every check here passes on master. If a check fails
   on untouched master, the CHECK is wrong — investigate before editing data.
   ============================================================= */
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'url';
import { hashOf, stampHtml, stampPalette, rootPages } from './stamp-assets.mjs';
import { buildSearchIndexPayload } from './prep.mjs';
import { loadEngine, bakeAll } from './ascii3d.mjs';
import { checkAtlas } from './atlas.mjs';
import { problems as sharedRulesProblems } from './shared-rules.mjs';
/* Resolve repo root from this file so the checker runs from anywhere. */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => path.join(ROOT, p);

let failures = 0;
let checks = 0;
function pass(msg) { checks++; console.log('  PASS  ' + msg); }
function fail(msg) { checks++; failures++; console.log('  FAIL  ' + msg); }
/* Assert helper: cond true → pass(okMsg); else fail(failMsg). */
function ok(cond, okMsg, failMsg) { cond ? pass(okMsg) : fail(failMsg || okMsg); }

/* Load a `window.__X = {...}` data file in a sandbox, return the window. */
function loadWindow(absPath) {
  const src = fs.readFileSync(absPath, 'utf8');
  const win = {};
  new Function('window', src + '\n;return window;')(win);
  return win;
}

/* ====================================================   1. Quiz manifest <-> modules
   =========================================================== */
function checkQuiz() {
  console.log('\njs/quiz/manifest.js <-> js/quiz/modules/*');
  let man;
  try { man = loadWindow(rel('js/quiz/manifest.js')); }
  catch (e) { fail('manifest load: ' + e.message); return; }

  const manifest = man.QUIZ_MANIFEST;
  const subs = man.QUIZ_SUBSPECIALTIES || {};
  ok(Array.isArray(manifest) && manifest.length > 0, 'QUIZ_MANIFEST is a non-empty array', 'QUIZ_MANIFEST missing/empty');
  if (!Array.isArray(manifest)) return;

  // item.skoto / option.skoto: sk.oto note paths, checked against the snapshot (no network)
  let skNotes = new Set(), skAliases = {};
  try {
    const snap = JSON.parse(fs.readFileSync(rel('tools/skoto-notes.json'), 'utf8'));
    skNotes = new Set(snap.notes || []);
    skAliases = snap.aliases || {};
  } catch { /* reported in the sk.oto section */ }

  const manifestFiles = new Set();
  for (const entry of manifest) {
    const tag = entry.slug || '<no slug>';
    if (!entry.data || !fs.existsSync(rel(entry.data))) { fail(`${tag}: data file missing (${entry.data})`); continue; }
    manifestFiles.add(path.basename(entry.data));

    let w;
    try { w = loadWindow(rel(entry.data)); }
    catch (e) { fail(`${tag}: module load threw — ${e.message}`); continue; }
    const mod = w.__MCQ_MODULE;
    if (!mod || !Array.isArray(mod.ITEMS)) { fail(`${tag}: no __MCQ_MODULE.ITEMS array`); continue; }

    ok(entry.count === mod.ITEMS.length, `${tag}: manifest count ${entry.count} === ITEMS ${mod.ITEMS.length}`,
      `${tag}: manifest count ${entry.count} !== ITEMS ${mod.ITEMS.length}`);
    const wantV = hashOf(entry.data);
    ok(entry.v === wantV, `${tag}: manifest v ${entry.v} matches ${entry.data}`,
      `${tag}: manifest v ${entry.v || '<missing>'} !== ${wantV} (run node tools/prep.mjs)`);
    ok(entry.slug === path.basename(entry.data, '.js'), `${tag}: slug matches filename`,
      `${tag}: slug !== filename ${path.basename(entry.data, '.js')}`);
    ok(!!subs[entry.subspecialty], `${tag}: subspecialty '${entry.subspecialty}' is a known hue`,
      `${tag}: subspecialty '${entry.subspecialty}' not in QUIZ_SUBSPECIALTIES`);

    // per-item shape
    const bad = [];
    mod.ITEMS.forEach((it, i) => {
      const where = `${tag}#${it.id || i}`;
      const type = it.type || 'mcq';
      if (it.skoto !== undefined && !Array.isArray(it.skoto)) bad.push(`${where}: skoto must be an array`);
      [].concat(it.skoto || [], (it.options || []).map((o) => o.skoto).filter((p) => p !== undefined))
        .forEach((p) => {
          if (typeof p !== 'string' || !skNotes.has(p)) {
            const hint = typeof p === 'string' && skAliases[p] ? ` -> merged into '${skAliases[p]}' (run node tools/retarget-skoto-refs.mjs)` : '';
            bad.push(`${where}: sk.oto note not in tools/skoto-notes.json: ${p}${hint}`);
          }
        });
      if (type === 'recall') {
        if (typeof it.answer !== 'string' || !it.answer.trim()) bad.push(`${where}: recall missing answer`);
      } else {
        if (!Array.isArray(it.options) || it.options.length < 2) { bad.push(`${where}: <2 options`); return; }
        const optIds = it.options.map((o) => String(o.id));
        if (!optIds.includes(String(it.correct))) bad.push(`${where}: correct '${it.correct}' not an option id`);
      }
    });
    ok(bad.length === 0, `${tag}: all ${mod.ITEMS.length} items well-formed`,
      `${tag}: ${bad.length} malformed items (e.g. ${bad.slice(0, 3).join(' ; ')})`);
  }

  // orphan detection: every js/quiz/modules/*.js must be in the manifest
  const onDisk = fs.readdirSync(rel('js/quiz/modules')).filter((f) => f.endsWith('.js'));
  const orphans = onDisk.filter((f) => !manifestFiles.has(f));
  ok(orphans.length === 0, 'no orphan module files', `module files not in manifest: ${orphans.join(', ')}`);
}

/* ====================================================   1c. Guide block validators (ear-anatomy plan §4.2.5, rules 1-8).
   Pure functions over an injected env, so the self-test below runs
   on in-memory fixtures and the real run runs on the repo:
     env = { G, hasG(id), exists(path), text(path) -> string|null,
             list(dir) -> relative file paths }
   Each validator returns a list of problem strings.
   =========================================================== */
const DIRS6 = ['sup', 'inf', 'ant', 'post', 'lat', 'med'];
const REVERSE_DIR = { sup: 'inf', inf: 'sup', ant: 'post', post: 'ant', med: 'lat', lat: 'med' };
/* Slugs whose non-SVG files must all be listed in images/quiz/<slug>/ATTRIBUTION.md (rule 8). */
const ATTRIBUTED = ['ear-anatomy', 'jc-whisking-auditory-cortex', 'iac-anatomy', 'salivary-tumors', 'facial-feminization',
    'mandible-fractures', 'midface-fractures', 'orbit-noe-trauma', 'orbital-floor',
    'eea-skull-base'];
/* Graded blocks share the check id key space (rule 1) and store a grade. */
const GRADED_BLOCKS = new Set(['hotspot', 'neighbors', 'sequence']);
const NEW_BLOCKS = new Set(['hotspot', 'layers', 'neighbors', 'sequence', 'chooser']);
const hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

/* Directions in which an id has at least one relation: its own rel plus every reverse. */
function relationDirs(G, id) {
  const out = new Set();
  const own = (hasOwn(G, id) && G[id].rel) || {};
  for (const d of DIRS6) if ((own[d] || []).length) out.add(d);
  for (const [other, e] of Object.entries(G)) {
    if (other === id) continue;
    for (const d of DIRS6) if ((((e && e.rel) || {})[d] || []).includes(id)) out.add(REVERSE_DIR[d]);
  }
  return out;
}

/* Rule 6: no script, foreignObject, on* attribute, or href that is not a fragment. */
function svgSafety(svg) {
  const p = [];
  if (/<script/i.test(svg)) p.push('SVG contains <script');
  if (/<foreignObject/i.test(svg)) p.push('SVG contains <foreignObject');
  if (/\son[a-z]+\s*=/i.test(svg)) p.push('SVG contains an on* event attribute');
  for (const t of ['style', 'set', 'animate', 'animateTransform', 'animateMotion']) {
    if (new RegExp(`<${t}\\b`, 'i').test(svg)) p.push(`SVG contains <${t}`);
  }
  for (const m of svg.matchAll(/\bhref\s*=\s*["']([^"']*)["']/gi)) {
    if (!m[1].startsWith('#')) p.push(`SVG href '${m[1].slice(0, 40)}' is not a fragment`);
  }
  return p;
}

const dataGIds = (svg) => [...svg.matchAll(/\bdata-g\s*=\s*["']([^"']*)["']/gi)].map((m) => m[1]);

/* A figure-like image: exists, and if SVG, passes the safety rule. */
function imageProblems(src, env, where) {
  if (typeof src !== 'string' || !src) return [`${where}: missing image src`];
  if (!env.exists(src)) return [`${where}: file not found ${src}`];
  if (/\.svg$/i.test(src)) return svgSafety(env.text(src) || '').map((m) => `${where}: ${src}: ${m}`);
  return [];
}

/* Rule 2: hotspot. */
function hotspotProblems(b, env) {
  const p = [];
  if (!b.id) p.push('hotspot needs an id');
  if (!b.alt) p.push('hotspot needs alt text');
  const modes = b.modes || ['explore'];
  if (!Array.isArray(modes) || modes.some((m) => m !== 'explore' && m !== 'find')) p.push("modes must be a subset of ['explore', 'find']");
  if (!Array.isArray(b.frames) || b.frames.length < 1) { p.push('hotspot needs at least one frame'); return p; }
  b.frames.forEach((f, i) => {
    const w = `frame ${i + 1}`;
    if (!f || typeof f.src !== 'string' || !f.src.startsWith('images/quiz/')) { p.push(`${w}: src must be under images/quiz/`); return; }
    if (!env.exists(f.src)) { p.push(`${w}: file not found ${f.src}`); return; }
    let regions;
    if (/\.svg$/i.test(f.src)) {
      const svg = env.text(f.src) || '';
      svgSafety(svg).forEach((m) => p.push(`${w}: ${m}`));
      const dataG = dataGIds(svg);
      dataG.filter((g) => !env.hasG(g)).forEach((g) => p.push(`${w}: data-g '${g}' is not a glossary id`));
      const listed = Array.isArray(f.regions) ? f.regions : null;
      if (f.regions !== undefined && !listed) p.push(`${w}: regions must be a list`);
      if (listed) listed.filter((r) => !r || !dataG.includes(r.g)).forEach((r) => p.push(`${w}: region '${r && r.g}' has no data-g in the file`));
      regions = listed || dataG.map((g) => ({ g }));
    } else if (/\.(png|jpe?g|webp)$/i.test(f.src)) {
      regions = Array.isArray(f.regions) ? f.regions : [];
      if (regions.length < 1) p.push(`${w}: raster frame needs at least one region`);
      regions.forEach((r) => {
        const poly = r && r.poly;
        if (!Array.isArray(poly) || poly.length < 6 || poly.length % 2 || poly.some((v) => typeof v !== 'number' || v < 0 || v > 100)) {
          p.push(`${w}: region '${r && r.g}' poly must be an even list of at least 6 numbers in 0..100`);
        }
      });
    } else { p.push(`${w}: unsupported image type ${f.src}`); return; }
    regions.filter((r) => !r || typeof r.g !== 'string' || !env.hasG(r.g)).forEach((r) => p.push(`${w}: region '${r && r.g}' is not a glossary id`));
    if (modes.includes('find') && regions.length < 3) p.push(`${w}: find mode needs at least 3 regions (has ${regions.length})`);
  });
  return p;
}

/* Rule 3: layers. */
function layersProblems(b, env) {
  const p = [];
  if (!b.id) p.push('layers needs an id');
  if (!b.alt) p.push('layers needs alt text');
  if (b.mode !== 'toggle' && b.mode !== 'step') p.push("mode must be 'toggle' or 'step'");
  const layers = Array.isArray(b.layers) ? b.layers : [];
  if (layers.length < 2) p.push(`layers needs at least 2 layers (has ${layers.length})`);
  const ids = layers.map((l) => l && l.id);
  if (new Set(ids).size !== ids.length) p.push('layer ids must be unique');
  imageProblems(b.base, env, 'base').forEach((m) => p.push(m));
  layers.forEach((l) => imageProblems(l && l.src, env, `layer '${l && l.id}'`).forEach((m) => p.push(m)));
  layers.forEach((l) => { if (l && l.labels) imageProblems(l.labels, env, `labels of layer '${l.id}'`).forEach((m) => p.push(m)); });
  (Array.isArray(b.on) ? b.on : []).filter((id) => !ids.includes(id)).forEach((id) => p.push(`on: '${id}' is not a layer id`));
  return p;
}

/* Rule 4: neighbors. */
function neighborsProblems(b, env) {
  const p = [];
  if (!b.id) p.push('neighbors needs an id');
  if (!env.hasG(b.g)) return p.concat(`anchor g '${b.g}' is not a glossary id`);
  if (b.dirs !== undefined && (!Array.isArray(b.dirs) || b.dirs.some((d) => !DIRS6.includes(d)))) p.push('dirs must be a subset of sup, inf, ant, post, lat, med');
  const own = relationDirs(env.G, b.g);
  if (own.size < 2) p.push(`anchor '${b.g}' has relations in ${own.size} direction(s); needs 2`);
  if (Array.isArray(b.dirs) && b.dirs.length && !b.dirs.some((d) => own.has(d))) {
    p.push(`dirs ${b.dirs.join(', ')} do not overlap the anchor's relations (${[...own].join(', ') || 'none'})`);
  }
  return p;
}

/* Rule 5: sequence. */
function sequenceProblems(b) {
  const p = [];
  if (!b.id) p.push('sequence needs an id');
  if (typeof b.q !== 'string' || !b.q.trim()) p.push('sequence needs a question (q)');
  const items = Array.isArray(b.items) ? b.items : [];
  if (items.length < 3) p.push(`sequence needs at least 3 items (has ${items.length})`);
  if (items.some((x) => typeof x !== 'string' || !x.trim())) p.push('sequence items must be non-empty strings');
  if (new Set(items).size !== items.length) p.push('sequence items must be unique');
  return p;
}

/* A chooser must answer every combination its buttons allow, from axes and values that exist. */
function chooserProblems(b) {
  const p = [];
  const axes = b.axes || [], rows = b.rows || [];
  if (axes.length < 2) p.push('chooser needs at least 2 axes');
  if (axes.some((a) => !a.k || !a.label || (a.opts || []).length < 2 || a.opts.some((o) => !o.v || !o.x))) return [...p, 'chooser axis needs k, label and at least 2 opts of {v, x}'];
  for (const r of rows) {
    if (!r.h || !Array.isArray(r.items) || !r.items.length || !r.when) { p.push(`chooser row '${r.h}' needs when, h and items`); continue; }
    for (const [k, vals] of Object.entries(r.when)) {
      const a = axes.find((x) => x.k === k);
      if (!a) p.push(`chooser row '${r.h}': unknown axis '${k}'`);
      else for (const v of vals) if (!a.opts.some((o) => o.v === v)) p.push(`chooser row '${r.h}': unknown value '${k}=${v}'`);
    }
  }
  if (p.length) return p;
  const combos = axes.reduce((acc, a) => acc.flatMap((c) => a.opts.map((o) => ({ ...c, [a.k]: o.v }))), [{}]);
  const gap = combos.filter((c) => !rows.some((r) => !r.extra && Object.entries(r.when).every(([k, v]) => v.includes(c[k]))));
  if (gap.length) p.push(`chooser has no answer for ${gap.length} combination(s), e.g. ${JSON.stringify(gap[0])}`);
  return p;
}

function blockProblems(b, env) {
  if (b.t === 'hotspot') return hotspotProblems(b, env);
  if (b.t === 'layers') return layersProblems(b, env);
  if (b.t === 'neighbors') return neighborsProblems(b, env);
  if (b.t === 'sequence') return sequenceProblems(b);
  if (b.t === 'chooser') return chooserProblems(b);
  return [];
}

/* Rule 8: every non-SVG file under images/quiz/<slug>/ appears by relative path in ATTRIBUTION.md. */
function attributionProblems(slug, files, text) {
  const out = [];
  for (const f of files) {
    if (f === 'ATTRIBUTION.md' || /\.svg$/i.test(f)) continue;
    const esc = f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (!new RegExp(`(^|[^\\w./-])${esc}($|[^\\w./-])`).test(text)) out.push(`${slug}/${f}: not listed in ATTRIBUTION.md`);
  }
  return out;
}

/* Rule 7b: `draft`, when present, is a boolean. */
function draftProblem(entry) {
  return entry && entry.draft !== undefined && typeof entry.draft !== 'boolean'
    ? `draft must be a boolean (got ${JSON.stringify(entry.draft)})` : null;
}

/* Rule 7: `unlisted`, when present on a guide or module entry, is a boolean. */
function unlistedProblem(entry) {
  return entry && entry.unlisted !== undefined && typeof entry.unlisted !== 'boolean'
    ? `unlisted must be a boolean (got ${JSON.stringify(entry.unlisted)})` : null;
}

function liveGuideEnv(G) {
  return {
    G,
    hasG: (id) => typeof id === 'string' && hasOwn(G, id),
    exists: (p) => fs.existsSync(rel(p)),
    text: (p) => (fs.existsSync(rel(p)) ? fs.readFileSync(rel(p), 'utf8') : null),
    list: (dir) => {
      const abs = rel(dir);
      if (!fs.existsSync(abs)) return [];
      return fs.readdirSync(abs, { recursive: true }).map(String).filter((f) => fs.statSync(path.join(abs, f)).isFile());
    },
  };
}

/* Rule 11: section `ref` rows cite real sk.oto notes and never appear on a chapter or duplicate within a section. */
function guideRefProblems(ch, chId, noteSet, aliases = {}) {
  const out = [];
  if (ch.ref !== undefined) out.push(`${chId}: ref belongs on a section, not a chapter`);
  for (const s of ch.sections || []) {
    if (s.ref === undefined) continue;
    if (!Array.isArray(s.ref) || s.ref.some((r) => typeof r !== 'string' || !r)) {
      out.push(`${chId}/${s.id}: ref must be an array of non-empty strings`);
      continue;
    }
    const seen = new Set();
    for (const r of s.ref) {
      if (seen.has(r)) out.push(`${chId}/${s.id}: duplicate ref '${r}'`);
      seen.add(r);
      if (!noteSet.has(r)) {
        const hint = aliases[r] ? ` -> merged into '${aliases[r]}' (run node tools/retarget-skoto-refs.mjs)` : '';
        out.push(`${chId}/${s.id}: unknown sk.oto ref '${r}'${hint}`);
      }
    }
  }
  return out;
}

/* Rule 10: in-memory good and bad fixtures; nothing is written to the repo. */
function checkBlockValidators() {
  console.log('\nguide block validators: in-memory self-test (no fixture files written)');
  const G = {
    manubrium: { name: 'Malleus manubrium', rel: { sup: ['latproc'], inf: ['umbo'] } },
    latproc: { name: 'Lateral process', rel: {} },
    umbo: { name: 'Umbo', rel: {} },
    cochlea: { name: 'Cochlea', rel: {} },
    lone: { name: 'Lone', rel: { ant: ['manubrium'] } },
  };
  const SVG_OK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path data-g="manubrium" d="M0 0"/><circle data-g="umbo" cx="5" cy="5" r="2"/><rect data-g="latproc" width="4" height="4"/></svg>';
  const DIR = 'images/quiz/ear-anatomy/';
  const TM = DIR + 'tm-right.svg';
  const TM_BAD_G = DIR + 'tm-bad-g.svg';
  const TM_ONLOAD = DIR + 'tm-onload.svg';
  const TM_STYLE = DIR + 'tm-style.svg';
  const TM_ANIMATE = DIR + 'tm-animate.svg';
  const RASTER = DIR + 'ct/ax-3.png';
  const RASTER_NOT_LISTED = DIR + 'ct/ax-9.png';
  const BASE = DIR + 'auricle-base.svg';
  const GAN = DIR + 'auricle-gan.svg';
  const ATTR = DIR + 'ATTRIBUTION.md';
  const files = {
    [TM]: SVG_OK,
    [TM_BAD_G]: SVG_OK.replace('data-g="umbo"', 'data-g="zzbogus"'),
    [TM_ONLOAD]: SVG_OK.replace('<svg xmlns="http://www.w3.org/2000/svg"', '<svg xmlns="http://www.w3.org/2000/svg" onload="window.__pwned=1"'),
    [TM_STYLE]: SVG_OK.replace('</svg>', '<style>body{display:none}</style></svg>'),
    [TM_ANIMATE]: SVG_OK.replace('</svg>', '<set attributeName="href" to="javascript:window.__pwned=1"/></svg>'),
    [BASE]: SVG_OK,
    [GAN]: SVG_OK,
    [RASTER]: '',
    [RASTER_NOT_LISTED]: '',
    [ATTR]: 'ct/ax-3.png | source | author | license',
  };
  const hasOwnFile = (p) => hasOwn(files, p);
  const env = {
    G,
    hasG: (id) => typeof id === 'string' && hasOwn(G, id),
    exists: hasOwnFile,
    text: (p) => (hasOwnFile(p) ? files[p] : null),
  };

  const CHOOSE_AXES = [{ k: 'a', label: 'A', opts: [{ v: '1', x: 'One' }, { v: '2', x: 'Two' }] }, { k: 'b', label: 'B', opts: [{ v: '1', x: 'One' }, { v: '2', x: 'Two' }] }];
  const GOOD = [
    ['hotspot, SVG, explore and find', { t: 'hotspot', id: 'tm-hs', alt: 'Right TM', modes: ['explore', 'find'], frames: [{ src: TM, cap: 'Right ear' }] }],
    ['hotspot, raster with a poly', { t: 'hotspot', id: 'ax-hs', alt: 'Axial', frames: [{ src: RASTER, cap: 'Axial', regions: [{ g: 'cochlea', poly: [52, 40, 60, 38, 63, 47, 54, 50] }] }] }],
    ['layers, toggle', { t: 'layers', id: 'au-ly', alt: 'Auricle', base: BASE, mode: 'toggle', layers: [{ id: 'gan', label: 'Great auricular', src: GAN }, { id: 'occ', label: 'Lesser occipital', src: GAN }], on: ['gan'] }],
    ['neighbors, three directions', { t: 'neighbors', id: 'mz-nb', g: 'manubrium', dirs: ['sup', 'inf', 'post'], label: 'Neighbours' }],
    ['chooser, every combination answered', { t: 'chooser', id: 'c', axes: CHOOSE_AXES, rows: [{ when: { a: ['1'] }, h: 'One', items: ['x'] }, { when: { a: ['2'] }, h: 'Two', items: ['x'] }] }],
    ['sequence, three items', { t: 'sequence', id: 'os-seq', q: 'Order the arc.', items: ['a', 'b', 'c'] }],
  ];
  /* Each bad fixture names the message its rule must emit, so a rule that fires for the wrong reason still fails. */
  const BAD = [
    ['hotspot region with unknown glossary id', { t: 'hotspot', id: 'x', alt: 'a', frames: [{ src: RASTER, regions: [{ g: 'nosuchid', poly: [1, 1, 9, 1, 9, 9] }] }] }, "region 'nosuchid' is not a glossary id"],
    ['SVG data-g not in glossary', { t: 'hotspot', id: 'x', alt: 'a', frames: [{ src: TM_BAD_G }] }, "data-g 'zzbogus' is not a glossary id"],
    ['raster poly with 5 numbers', { t: 'hotspot', id: 'x', alt: 'a', frames: [{ src: RASTER, regions: [{ g: 'cochlea', poly: [1, 1, 9, 1, 9] }] }] }, 'poly must be an even list'],
    ['find mode with 2 regions', { t: 'hotspot', id: 'x', alt: 'a', modes: ['explore', 'find'], frames: [{ src: RASTER, regions: [{ g: 'cochlea', poly: [1, 1, 9, 1, 9, 9] }, { g: 'umbo', poly: [1, 1, 9, 1, 9, 9] }] }] }, 'find mode needs at least 3 regions'],
    ['layers with one layer', { t: 'layers', id: 'x', alt: 'a', base: BASE, mode: 'toggle', layers: [{ id: 'gan', label: 'Great auricular', src: GAN }] }, 'layers needs at least 2 layers'],
    ['neighbors anchor with one direction', { t: 'neighbors', id: 'x', g: 'lone' }, 'has relations in 1 direction(s)'],
    ['neighbors dirs that the anchor has no relation in', { t: 'neighbors', id: 'x', g: 'manubrium', dirs: ['ant', 'lat'] }, 'do not overlap'],
    ['chooser with an unanswered combination', { t: 'chooser', id: 'c', axes: CHOOSE_AXES, rows: [{ when: { a: ['1'] }, h: 'One', items: ['x'] }, { when: {}, extra: true, h: 'Always', items: ['x'] }] }, 'no answer for 2 combination(s)'],
    ['chooser row naming a value no button has', { t: 'chooser', id: 'c', axes: CHOOSE_AXES, rows: [{ when: { a: ['3'] }, h: 'One', items: ['x'] }] }, "unknown value 'a=3'"],
    ['sequence with duplicate items', { t: 'sequence', id: 'x', q: 'Order.', items: ['a', 'a', 'b'] }, 'must be unique'],
    ['SVG containing onload=', { t: 'hotspot', id: 'x', alt: 'a', frames: [{ src: TM_ONLOAD }] }, 'on* event attribute'],
    ['SVG containing a style element', { t: 'hotspot', id: 'x', alt: 'a', frames: [{ src: TM_STYLE }] }, 'SVG contains <style'],
    ['SVG containing a set element that retargets href', { t: 'hotspot', id: 'x', alt: 'a', frames: [{ src: TM_ANIMATE }] }, 'SVG contains <set'],
  ];
  const selfFail = [];
  for (const [label, b] of GOOD) {
    const r = blockProblems(b, env);
    if (r.length) selfFail.push(`good '${label}' rejected: ${r.join('; ')}`);
  }
  for (const [label, b, needle] of BAD) {
    const r = blockProblems(b, env);
    if (!r.some((m) => m.includes(needle))) selfFail.push(`bad '${label}' not rejected for '${needle}' (got: ${r.join('; ') || 'nothing'})`);
  }
  if (unlistedProblem({ unlisted: true }) || unlistedProblem({}) || unlistedProblem({ unlisted: false })) selfFail.push('good unlisted rejected');
  if (!unlistedProblem({ unlisted: 'yes' })) selfFail.push("bad 'unlisted: yes' accepted");
  if (draftProblem({ draft: true }) || draftProblem({})) selfFail.push('good draft rejected');
  if (!draftProblem({ draft: 'yes' })) selfFail.push("bad 'draft: yes' accepted");
  if (attributionProblems('ear-anatomy', ['ct/ax-3.png', 'tm-right.svg', 'ATTRIBUTION.md'], files[ATTR]).length) selfFail.push('good attribution rejected');
  if (!attributionProblems('ear-anatomy', [RASTER_NOT_LISTED.slice(DIR.length)], files[ATTR]).length) selfFail.push("bad 'raster absent from ATTRIBUTION.md' accepted");
  const refSet = new Set(['Otology/Note A', 'Otology/Note B']);
  if (guideRefProblems({ sections: [{ id: 's1', ref: ['Otology/Note A'] }] }, 'ch1', refSet).length) selfFail.push('good section ref rejected');
  if (!guideRefProblems({ ref: ['Otology/Note A'], sections: [] }, 'ch1', refSet).some((m) => m.includes('ch1: ref belongs on a section'))) selfFail.push('bad chapter ref accepted');
  if (!guideRefProblems({ sections: [{ id: 's1', ref: ['Otology/Missing'] }] }, 'ch1', refSet).some((m) => m.includes("ch1/s1: unknown sk.oto ref 'Otology/Missing'"))) selfFail.push('bad unknown ref accepted');
  if (!guideRefProblems({ sections: [{ id: 's1', ref: ['Otology/Note A', 'Otology/Note A'] }] }, 'ch1', refSet).some((m) => m.includes("ch1/s1: duplicate ref 'Otology/Note A'"))) selfFail.push('bad duplicate ref accepted');
  ok(selfFail.length === 0, 'guide block validators reject the W0.3 bad fixtures',
    'guide block validator self-test: ' + selfFail.join(' | '));
}

/* ====================================================   1b. Quiz interactive guides <-> chapters <-> modules
   (docs/authoring-quiz-guide.md.) Counts agree with the manifest, every
   block is a known type with balanced inline markup, every figure exists
   with alt text, and every module question or concept a guide points at
   resolves, so a renamed concept or id fails here instead of in a browser.
   =========================================================== */
function checkGuides() {
  console.log('\njs/quiz/manifest.js QUIZ_GUIDES <-> js/quiz/guides/*');
  let man;
  try { man = loadWindow(rel('js/quiz/manifest.js')); } catch (e) { fail('manifest load: ' + e.message); return; }
  const guides = man.QUIZ_GUIDES || [];
  const subs = man.QUIZ_SUBSPECIALTIES || {};
  ok(Array.isArray(guides) && guides.length > 0, 'QUIZ_GUIDES is a non-empty array', 'QUIZ_GUIDES missing/empty');
  const mods = {};
  for (const m of man.QUIZ_MANIFEST) {
    try { mods[m.slug] = loadWindow(rel(m.data)).__MCQ_MODULE; } catch (e) { /* reported by checkQuiz */ }
  }
  const BLOCKS = new Set(['p', 'why', 'h', 'ul', 'ol', 'table', 'kv', 'call', 'deep', 'cards', 'steps', 'figure', 'tool', 'practice', 'check', ...NEW_BLOCKS]);
  /* Anatomy glossary (rule 9): loaded once with loadWindow; a failed load makes every glossary id unknown. */
  let G = {};
  try { G = loadWindow(rel('js/quiz/glossary.js')).QUIZ_ANATOMY.glossary || {}; } catch (e) { fail('js/quiz/glossary.js load: ' + e.message); }
  const liveEnv = liveGuideEnv(G);
  const CALLS = new Set(['pearl', 'trap', 'mech', 'hook']);
  /* **bold** and *italic* toggle, \* is a literal star, [[...]] is a chip: every string must close what it opens. */
  const markup = (t) => {
    const bare = t.replace(/\\\*/g, '').replace(/\[\[[^\]]+\]\]/g, '');
    if (/\[\[|\]\]/.test(bare)) return 'unbalanced [[ ]]';
    const stars = (bare.match(/\*/g) || []).length;
    return stars % 2 ? 'odd number of * (unclosed bold or italic; escape a literal star as \\*)' : null;
  };
  /* Terms (js/quiz/terms.js): the viewer marks every lexicon term; here the same scanner
     runs over every string a reader sees (markup and source chips stripped) and fails on
     an acronym-shaped token the lexicon does not know, and on a lexicon entry no guide uses. */
  let T = null;
  try { T = loadWindow(rel('js/quiz/terms.js')).QuizTerms; } catch (e) { fail('js/quiz/terms.js load: ' + e.message); }
  let noteSet = new Set(), skAliases = {};
  try {
    const snap = JSON.parse(fs.readFileSync(rel('tools/skoto-notes.json'), 'utf8'));
    if (Array.isArray(snap.notes)) noteSet = new Set(snap.notes);
    if (snap.aliases && typeof snap.aliases === 'object') skAliases = snap.aliases;
  } catch (e) { fail('tools/skoto-notes.json load: ' + e.message); }
  ok(noteSet.size > 0, `tools/skoto-notes.json: ${noteSet.size} sk.oto note paths`, 'tools/skoto-notes.json missing or empty');
  const SKIP = new Set(['t', 'id', 'src', 'k', 'alt', 'm', 'c', 'ref', 'refs', 'tone', 'data', 'g', 'base', 'dirs', 'poly', 'modes', 'mode', 'on']);
  const used = new Set();
  const termScan = (v, key, where, out) => {
    if (typeof v === 'string') {
      if (SKIP.has(key)) return;
      const r = T.scan(v.replace(/\[\[[^\]]+\]\]/g, ' ').replace(/\\?\*/g, ''));
      r.hits.forEach((x) => used.add(x.key));
      r.unknown.forEach((u) => out.push(`${where}: '${u}' is not in js/quiz/terms.js`));
    } else if (Array.isArray(v)) v.forEach((x) => termScan(x, key, where, out));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) termScan(x, k, where, out);
  };
  const files = [];
  for (const g of guides) {
    const tag = g.slug;
    ok(!!subs[g.subspecialty] && g.accent === subs[g.subspecialty].hue, `${tag}: subspecialty '${g.subspecialty}' and accent match QUIZ_SUBSPECIALTIES`,
      `${tag}: subspecialty '${g.subspecialty}' unknown or accent ${g.accent} is not its hue`);
    if (g.modules !== undefined) {
      const bad = Array.isArray(g.modules) && g.modules.length ? g.modules.filter((x) => !mods[x] && !man.QUIZ_MANIFEST.some((m) => m.slug === x)) : ['(not a non-empty array)'];
      ok(bad.length === 0, `${tag}: hub pairs it with modules ${g.modules.join(', ')}`, `${tag}: modules names no manifest entry: ${bad.join(', ')}`);
    }
    const secIds = new Set(), problems = [];
    for (const c of g.chapters) {
      files.push(path.basename(c.data));
      if (!fs.existsSync(rel(c.data))) { problems.push(`${c.id}: data file missing`); continue; }
      const wantChV = hashOf(c.data);
      if (c.v !== wantChV) problems.push(`${c.id}: manifest v ${c.v || '<missing>'} !== ${wantChV} (run node tools/prep.mjs)`);
      let ch;
      try { ch = loadWindow(rel(c.data)).__QUIZ_CHAPTER; } catch (e) { problems.push(`${c.id}: load threw ${e.message}`); continue; }
      if (!ch) { problems.push(`${c.id}: no __QUIZ_CHAPTER`); continue; }
      if (ch.id !== c.id || c.id !== path.basename(c.data, '.js')) problems.push(`${c.id}: id/filename disagree`);
      const n = (ch.sections || []).length;
      if ((c.sections || 0) !== n) problems.push(`${c.id}: manifest sections ${c.sections || 0} !== ${n}`);
      if (!ch.title || !ch.kicker) problems.push(`${c.id}: missing title or kicker`);
      const strings = [];
      const walk = (blocks, where) => (blocks || []).forEach((b, i) => {
        const at = `${where}[${i}]`;
        if (!BLOCKS.has(b.t)) { problems.push(`${at}: unknown block '${b.t}'`); return; }
        for (const k of ['x', 'q', 'a', 'title', 'label']) if (typeof b[k] === 'string') strings.push([at + '.' + k, b[k]]);
        (b.items || []).forEach((it) => { if (typeof it === 'string') strings.push([at, it]); else { if (it.x) strings.push([at, it.x]); if (it.h) strings.push([at, it.h]); } });
        (b.head || []).forEach((h) => strings.push([at, h]));
        if (b.t !== 'chooser') (b.rows || []).forEach((r) => r.forEach((cell) => strings.push([at, typeof cell === 'string' ? cell : cell.x])));
        if (b.t === 'call' && !CALLS.has(b.k)) problems.push(`${at}: call kind '${b.k}'`);
        if (b.t === 'call' || b.t === 'deep') walk(b.blocks, at);
        if (b.t === 'cards') b.items.forEach((it, j) => walk(it.blocks, `${at}.${j}`));
        if (b.t === 'table' && b.rows.some((r) => !r.length)) problems.push(`${at}: empty table row`);
        if (b.t === 'figure') {
          if (!fs.existsSync(rel(b.src))) problems.push(`${at}: figure not found ${b.src}`);
          if (!b.alt) problems.push(`${at}: figure without alt text`);
          if (/\.svg$/i.test(b.src || '') && liveEnv.exists(b.src)) svgSafety(liveEnv.text(b.src) || '').forEach((m) => problems.push(`${at}: ${m}`));
        }
        if (NEW_BLOCKS.has(b.t)) blockProblems(b, liveEnv).forEach((m) => problems.push(`${at}: ${m}`));
        /* Captions and layer labels reach the reader, so they get the same markup and term checks. */
        const extra = [];
        if (b.t === 'hotspot') (b.frames || []).forEach((f) => extra.push(f && f.cap));
        if (b.t === 'layers') { extra.push(b.cap); (b.layers || []).forEach((l) => extra.push(l && l.label)); }
        if (b.t === 'chooser') { extra.push(b.title, b.note); (b.axes || []).forEach((a) => { extra.push(a.label); (a.opts || []).forEach((o) => extra.push(o.x)); }); (b.rows || []).forEach((r) => extra.push(r.h, ...(r.items || []))); }
        extra.filter((v) => typeof v === 'string').forEach((v) => strings.push([at, v]));
        if (b.t === 'tool') {
          if (!b.crit.length || !b.rules.length) problems.push(`${at}: tool needs crit and rules`);
          if (b.rules[b.rules.length - 1].pre !== undefined || b.rules.every((r) => r.eq !== undefined)) problems.push(`${at}: last tool rule must be a catch-all`);
        }
        if (b.t === 'practice') for (const ref of b.refs) {
          const [m, id] = ref.split(':');
          if (!mods[m] || !mods[m].ITEMS.some((q) => q.id === id)) problems.push(`${at}: ${ref} does not resolve to a module item`);
        }
      });
      const checkIds = new Set();
      (ch.sections || []).forEach((s) => {
        if (secIds.has(s.id)) problems.push(`${c.id}/${s.id}: duplicate section id in guide`);
        secIds.add(s.id);
        if (!/^[a-z0-9-]+$/.test(s.id)) problems.push(`${s.id}: section id must be kebab-case`);
        walk(s.blocks, s.id);
        (s.blocks || []).filter((b) => b.t === 'check' || GRADED_BLOCKS.has(b.t)).forEach((b) => {
          if (!b.id || checkIds.has(s.id + ':' + b.id)) problems.push(`${s.id}: check/graded block id missing or duplicate (${b.id})`);
          checkIds.add(s.id + ':' + b.id);
        });
        for (const d of s.drill || []) {
          const mod = mods[d.m];
          if (!mod) { problems.push(`${s.id}: drill module ${d.m} unknown`); continue; }
          for (const k of d.c || []) {
            if (!mod.CONCEPTS[k]) problems.push(`${s.id}: drill concept ${d.m}/${k} unknown`);
            else if (!mod.ITEMS.some((q) => (q.concepts || []).includes(k))) problems.push(`${s.id}: drill concept ${d.m}/${k} has no items`);
          }
        }
      });
      walk(ch.intro, c.id + '.intro');
      (ch.tldr || []).forEach((t) => strings.push([c.id + '.tldr', t]));
      for (const [at, t] of strings) { const m = markup(t); if (m) problems.push(`${at}: ${m}: ${t.slice(0, 50)}`); }
      if (T) termScan(ch, '', c.id, problems);
      if (noteSet.size) guideRefProblems(ch, c.id, noteSet, skAliases).forEach((m) => problems.push(m));
    }
    ok(problems.length === 0, `${tag}: ${g.chapters.length} chapters, blocks, markup, figures and module references resolve`,
      `${tag}: ${problems.length} problem(s):\n        ` + problems.slice(0, 12).join('\n        '));
  }
  /* Source tags (js/quiz/sources.js): every guide [[src|TAG]] chip, and every [TAG] bracket in a module
     whose meta.sources declares tags, must resolve to a full citation, since the reader sees only the tag. */
  {
    let C = null;
    const modWin = {};
    for (const [k, m] of Object.entries(mods)) if (m) modWin[k] = m;
    try { C = new Function('window', 'document', fs.readFileSync(rel('js/quiz/sources.js'), 'utf8') + '\n;return window;')({ QUIZ_MODULES: modWin }, {}).QuizCite; }
    catch (e) { fail('js/quiz/sources.js load: ' + e.message); }
    if (C) {
      const miss = [];
      for (const g of guides) for (const c of g.chapters) {
        if (!fs.existsSync(rel(c.data))) continue;
        const text = fs.readFileSync(rel(c.data), 'utf8');
        for (const m of text.matchAll(/\[\[src\|([^\]]+)\]\]/g)) {
          const label = m[1].replace(/\\(['"\\])/g, '$1');
          if (!C.resolve(label, [g.slug])) miss.push(`${g.slug}/${c.id}: [[src|${label}]]`);
        }
      }
      let tagged = 0;
      for (const [slug, mod] of Object.entries(modWin)) {
        const srcs = (mod.meta && mod.meta.sources) || [];
        if (!srcs.some((x) => /\[[^\[\]]+\]\s*$/.test(String(x)))) continue;
        tagged++;
        for (const it of mod.ITEMS || mod.QUESTIONS || []) for (const k of ['answer', 'brief', 'detailed']) {
          for (const m of String(it[k] || '').matchAll(/\[([A-Z][^\[\]\n]{0,59})\]/g)) {
            if (!C.resolve(m[1], [slug])) miss.push(`${slug}:${it.id}.${k}: [${m[1]}]`);
          }
        }
      }
      ok(miss.length === 0, `js/quiz/sources.js: every guide source chip and tagged-module bracket (${tagged} modules) resolves to a citation`,
        `${miss.length} source tag(s) resolve to no citation (add them to js/quiz/sources.js or the module's meta.sources):\n        ` + miss.slice(0, 12).join('\n        '));
    }
  }
  if (T) {
    const idle = T.keys().filter((k) => !used.has(k));
    pass(`js/quiz/terms.js: ${T.keys().length} terms loaded (${idle.length} currently unused by guides)`);
    if (idle.length) console.log(`  INFO  js/quiz/terms.js: unused terms (optional cleanup via node tools/prep.mjs --prune-terms): ${idle.join(', ')}`);
  }
  const dir = rel('js/quiz/guides');
  const onDisk = fs.existsSync(dir) ? fs.readdirSync(dir, { recursive: true }).filter((f) => String(f).endsWith('.js')).map((f) => path.basename(String(f))) : [];
  const orphans = onDisk.filter((f) => !files.includes(f));
  ok(orphans.length === 0, 'no orphan guide chapter files', `chapter files not in QUIZ_GUIDES: ${orphans.join(', ')}`);

  /* Rule 7: `unlisted` is a boolean wherever it is set (guides and module entries). */
  const badUnlisted = [...guides, ...(man.QUIZ_MANIFEST || [])].map((e) => [e.slug || e.id, unlistedProblem(e)]).filter(([, m]) => m);
  ok(badUnlisted.length === 0, 'unlisted is a boolean on every guide and module entry where it is set',
    `non-boolean unlisted: ${badUnlisted.map(([s, m]) => `${s} (${m})`).join(' ; ')}`);
  /* sk.oto links (plans/2026-11-04-skoto-links.md): plain string rules, no network. */
  const sk = man.QUIZ_SKOTO;
  const usedSubs = new Set([...guides, ...(man.QUIZ_MANIFEST || [])].map((e) => e.subspecialty));
  const skProblems = [];
  if (!sk || typeof sk !== 'object') skProblems.push('QUIZ_SKOTO missing');
  else {
    if (typeof sk.live !== 'boolean') skProblems.push(`live must be a boolean (got ${JSON.stringify(sk.live)})`);
    if (sk.base !== 'https://skflx.github.io/ohns-wiki-skflx/') skProblems.push(`base is ${JSON.stringify(sk.base)}`);
    for (const [key, v] of Object.entries(sk.maps || {})) {
      if (!subs[key]) skProblems.push(`${key}: not a key of QUIZ_SUBSPECIALTIES`);
      if (!usedSubs.has(key)) skProblems.push(`${key}: no module or guide uses it`);
      if (typeof v !== 'string' || !v || v.includes('..') || /^[a-z][a-z0-9+.-]*:/i.test(v) || /\s/.test(v)) skProblems.push(`${key}: bad map path ${JSON.stringify(v)}`);
    }
  }
  ok(skProblems.length === 0, 'QUIZ_SKOTO: fixed base, boolean live, every map key a used subspecialty, every path a plain relative string', skProblems.join('; '));
  const fb = man.QUIZ_FEEDBACK;
  const fbProblems = [];
  if (!fb || typeof fb !== 'object') fbProblems.push('QUIZ_FEEDBACK missing');
  else {
    if (typeof fb.live !== 'boolean') fbProblems.push(`live must be a boolean (got ${JSON.stringify(fb.live)})`);
    if (typeof fb.endpoint !== 'string') fbProblems.push('endpoint must be a string');
    else if (fb.live === true && (!/^https:\/\/[^\s]+$/.test(fb.endpoint))) fbProblems.push(`live endpoint must be https:// URL (got ${JSON.stringify(fb.endpoint)})`);
  }
  ok(fbProblems.length === 0, 'QUIZ_FEEDBACK: boolean live and valid endpoint string', fbProblems.join('; '));
  const badDraft = [...guides, ...(man.QUIZ_MANIFEST || [])].map((e) => [e.slug || e.id, draftProblem(e)]).filter(([, m]) => m);
  ok(badDraft.length === 0, 'draft is a boolean on every guide and module entry where it is set',
    `non-boolean draft: ${badDraft.map(([s, m]) => `${s} (${m})`).join(' ; ')}`);

  /* Rule 8: the figure attribution rule for every attributed slug. */
  for (const slug of ATTRIBUTED) {
    const base = `images/quiz/${slug}`;
    const bad = attributionProblems(slug, liveEnv.list(base), liveEnv.text(`${base}/ATTRIBUTION.md`) || '');
    ok(bad.length === 0, `${slug}: every non-SVG file under ${base}/ is listed in ATTRIBUTION.md`,
      `${bad.length} unattributed file(s) under ${base}/: ${bad.join(' ; ')}`);
  }

  checkBlockValidators();
}

/* ====================================================   2. Airway question bank
   =========================================================== */
function checkAirway() {
  console.log('\njs/airway/questions.js');
  let w;
  try { w = loadWindow(rel('js/airway/questions.js')); }
  catch (e) { fail('load: ' + e.message); return; }
  const data = w.AIRWAY_DATA;
  ok(data && Array.isArray(data.questions), 'AIRWAY_DATA.questions is an array', 'AIRWAY_DATA.questions missing');
  if (!data || !Array.isArray(data.questions)) return;

  const topicIds = new Set((data.topics || []).map((t) => t.id));
  const bad = [];
  data.questions.forEach((q, i) => {
    const where = q.id || `#${i}`;
    if (!Array.isArray(q.choices) || q.choices.length < 2) bad.push(`${where}: <2 choices`);
    else if (q.choices[0] == null || String(q.choices[0]).trim() === '') bad.push(`${where}: empty correct choice[0]`);
    if (q.topic && topicIds.size && !topicIds.has(q.topic)) bad.push(`${where}: unknown topic '${q.topic}'`);
  });
  ok(bad.length === 0, `all ${data.questions.length} airway questions well-formed`,
    `${bad.length} malformed (e.g. ${bad.slice(0, 3).join(' ; ')})`);
}

/* ====================================================   CPT table (cpt-search.html, search.html, palette)
   Every row is a 5-digit code listed once, with every field filled,
   and each key-indicator abbreviation names exactly one category.
   =========================================================== */
function checkCpt() {
  console.log('\nCPT table');
  let db;
  try { db = loadWindow(rel('js/cpt-data.js')).CPT_DB; } catch (e) { fail('js/cpt-data.js load: ' + e.message); return; }
  if (!Array.isArray(db) || !db.length) { fail('CPT_DB is not a non-empty array'); return; }
  const problems = [];
  const seen = new Set();
  const catOf = new Map();
  db.forEach((r, i) => {
    const at = `row ${i} (${r && r.code})`;
    if (!/^\d{5}$/.test(String(r && r.code))) problems.push(`${at}: code is not 5 digits`);
    ['desc', 'area', 'type', 'ki', 'cat'].forEach((f) => { if (!r || !String(r[f] || '').trim()) problems.push(`${at}: empty ${f}`); });
    if (seen.has(r.code)) problems.push(`${at}: duplicate code`);
    seen.add(r.code);
    if (/[;,]\s*$/.test(String(r.desc))) problems.push(`${at}: desc ends in a dangling separator`);
    if (catOf.has(r.ki) && catOf.get(r.ki) !== r.cat) problems.push(`${at}: ki ${r.ki} has two categories`);
    catOf.set(r.ki, r.cat);
  });
  ok(!problems.length, `CPT_DB: ${db.length} rows, unique codes, ${catOf.size} key indicators`, 'CPT_DB: ' + problems.join('; '));
}

/* ====================================================   Needles (needles.html)
   Every combination names a needle that is drawn, a Wiki note in the snapshot
   or a Quiz item that exists, and a product code.
   =========================================================== */
function checkNeedles() {
  console.log('\nNeedles');
  let D, notes, man;
  try {
    D = loadWindow(rel('js/needles-data.js')).NEEDLES;
    notes = new Set(JSON.parse(fs.readFileSync(rel('tools/skoto-notes.json'), 'utf8')).notes);
    man = loadWindow(rel('js/quiz/manifest.js')).QUIZ_MANIFEST;
  } catch (e) { fail('needles load: ' + e.message); return; }
  const problems = [];
  const items = D.FAMILIES.flatMap((f) => f.items);
  const ids = new Set(items.map((n) => n.id));
  if (ids.size !== items.length) problems.push('duplicate needle id');
  items.forEach((n) => { if (!(n.mm > 0) || ![0, 3 / 8, 1 / 2, 5 / 8].includes(n.arc) || !n.of || !n.use) problems.push(`needle ${n.id}: bad or missing field`); });
  D.SUTURES.forEach((s) => { if (!s.pts.length && !s.note) problems.push(`suture ${s.id}: neither strength points nor a note`); });
  const rows = D.COMBOS.flatMap((g) => g.rows);
  rows.forEach((r) => {
    if (!ids.has(r.needle)) problems.push(`"${r.job}": needle ${r.needle} is not drawn`);
    if (!r.code) problems.push(`"${r.job}": no product code`);
    if (r.quiz) {
      const entry = man.find((m) => m.slug === r.quiz[0]);
      const mod = entry && loadWindow(rel(entry.data)).QUIZ_MODULES[r.quiz[0]];
      if (!mod || !mod.ITEMS.some((it) => it.id === r.quiz[1])) problems.push(`"${r.job}": no Quiz item ${r.quiz.join(' ')}`);
    } else if (!notes.has(r.note)) problems.push(`"${r.job}": Wiki note not in tools/skoto-notes.json: ${r.note}`);
  });
  ok(!problems.length, `NEEDLES: ${items.length} needles, ${D.SUTURES.length} sutures, ${rows.length} combinations resolve`, 'NEEDLES: ' + problems.join('; '));
}

/* ====================================================   3. Security invariants (docs/security.md)
   Static checks over every shipped page, so a regression fails CI
   instead of waiting for someone to notice. Regex, not a parser:
   the pages are hand-written and these patterns are simple.
   =========================================================== */

/* SHA-384 of each vendored file (js/vendor/README.md). A mismatch
   means the file was edited or swapped — re-derive it from npm. */
const VENDOR_SHA384 = {
  'js/vendor/pdf-lib-1.17.1.min.js': 'weMABwrltA6jWR8DDe9Jp5blk+tZQh7ugpCsF3JwSA53WZM9/14PjS5LAJNHNjAI',
  'js/vendor/jszip-3.10.1.min.js': '+mbV2IY1Zk/X1p/nWllGySJSUN8uMs+gUAN10Or95UBH0fpj6GfKgPmgC5EXieXG',
  'js/vendor/goatcounter-count.v5.js': 'atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ',
};

/* Pages that must make no third-party request at all. */
const SELF_CONTAINED = new Set(['airway-jeopardy.html', 'index.html', 'cv.html', 'cv-timeline.html', 'cpt-search.html', 'hypocalcemia.html', 'needles.html', 'search.html', 'pdf-chapter-splitter.html']);

/* The one remote origin a self-contained page may name: GoatCounter's count
   endpoint, in connect-src. Every page loads the counter; offline, the count
   fails silently and the page still works. */
const ANALYTICS = 'https://skflx.goatcounter.com';

function checkSecurity() {
  console.log('\nsecurity: vendored scripts + page policies');

  for (const [file, want] of Object.entries(VENDOR_SHA384)) {
    let got = null;
    try { got = crypto.createHash('sha384').update(fs.readFileSync(rel(file))).digest('base64'); } catch (e) { /* missing */ }
    ok(got === want, `${file} matches pinned SHA-384`, `${file} ${got ? 'hash changed' : 'missing'}`);
  }

  const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).sort();
  for (const page of pages) {
    const html = fs.readFileSync(rel(page), 'utf8');
    const problems = [];

    const csp = (html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i) || [])[1];
    if (!csp) problems.push('no CSP meta');
    else {
      const dir = (name) => (csp.split(';').map((d) => d.trim()).find((d) => d.startsWith(name + ' ')) || '');
      const scriptSrc = dir('script-src') || dir('default-src');
      if (!scriptSrc) problems.push('CSP has no script-src/default-src');
      if (/'unsafe-inline'|'unsafe-eval'|\*|https?:|data:/.test(scriptSrc)) problems.push(`script-src too broad: "${scriptSrc}"`);
      if (!/object-src 'none'/.test(csp)) problems.push("CSP lacks object-src 'none'");
      if (!/base-uri 'none'|base-uri 'self'/.test(csp)) problems.push('CSP lacks base-uri');
      const remote = csp.split(ANALYTICS).join('');
      if (SELF_CONTAINED.has(page) && /https?:/.test(remote)) problems.push('self-contained page allows a remote origin in CSP');
    }

    /* Inline executable script: a <script> without src whose type is not a data block. */
    for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      const attrs = m[1];
      if (/\bsrc\s*=/.test(attrs)) {
        const src = (attrs.match(/\bsrc\s*=\s*"([^"]+)"/) || [])[1] || '';
        if (/^(https?:)?\/\//i.test(src)) problems.push(`third-party script ${src}`);
        else if (!fs.existsSync(rel(src.split('?')[0]))) problems.push(`script src missing on disk: ${src}`);
      } else if (!/type\s*=\s*"application\/(ld\+)?json"/i.test(attrs) && m[2].trim()) {
        problems.push('inline <script> (move it to a file; CSP forbids it)');
      }
    }
    if (!html.includes(`data-goatcounter="${ANALYTICS}/count"`)) problems.push('no GoatCounter script');
    if (/\son[a-z]+\s*=\s*["']/i.test(html.replace(/<script\b[\s\S]*?<\/script>/gi, ''))) problems.push('inline on*= event handler');
    if (/href\s*=\s*["']\s*javascript:/i.test(html)) problems.push('javascript: URL');

    for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
      if (!/rel="[^"]*noopener/.test(m[0])) problems.push(`target=_blank without rel=noopener: ${m[0].slice(0, 80)}`);
    }

    if (SELF_CONTAINED.has(page)) {
      const loaded = [...html.matchAll(/<(?:link|script|img|iframe|source)\b[^>]*>/gi)]
        .map((m) => m[0]).filter((tag) => !/rel="canonical"/i.test(tag))
        .map((tag) => (tag.match(/(?:href|src|srcset)\s*=\s*"(https?:\/\/[^"]+)"/i) || [])[1]).filter(Boolean);
      if (loaded.length) problems.push(`loads remote resources: ${loaded.join(', ')}`);
    }

    ok(problems.length === 0, `${page}: CSP present, no inline/third-party script`, `${page}: ${problems.join(' ; ')}`);
  }
}

/* ====================================================   4. Asset stamps (tools/stamp-assets.mjs)
   Every same-origin CSS/JS reference carries ?v=<hash of the file>,
   so a deploy can never pair new HTML with a cached old stylesheet.
   Editing a CSS/JS file without re-stamping fails here.
   =========================================================== */
function checkStamps() {
  console.log('\nasset stamps: ?v= matches each css/ and js/ file');
  for (const page of rootPages()) {
    const { stale } = stampHtml(fs.readFileSync(rel(page), 'utf8'));
    ok(stale.length === 0, `${page}: asset stamps current`,
      `${page}: stale stamp (run node tools/stamp-assets.mjs): ${stale.join(' ; ')}`);
  }
  /* js/palette.js stamps manifest.js and cpt-data.js; js/site.js stamps js/palette.js via PALETTE_V. */
  const pal = stampPalette();
  ok(pal.errors.length === 0 && pal.stale.length === 0, 'js/palette.js and js/site.js: dynamic script stamps current',
    `${[...pal.errors, ...pal.stale].join(' ; ')} (run node tools/stamp-assets.mjs)`);
}

/* ====================================================   5. ASCII 3D figures (js/ascii3d.js, js/diagrams/*, docs/diagrams.md)
   Scenes render, pages load what they show (engine first), no
   scene file is orphaned, and baked no-JS frames are current.
   =========================================================== */
function checkFigures() {
  console.log('\nASCII figures: js/diagrams/* <-> pages');
  let eng;
  try { eng = loadEngine(); } catch (e) { fail('engine + scenes load: ' + e.message); return; }
  const { A3D, fileOf } = eng;

  for (const id of A3D.ids()) {
    try {
      const fr = A3D.frame(id, {});
      ok(fr.chars.some((c) => c !== ' '), `${id}: renders`, `${id}: renders a blank frame`);
    } catch (e) { fail(`${id}: frame threw — ${e.message}`); }
  }

  /* data-a3d ids a page shows: in its HTML, or in the page's own
     scripts (Airway renders its markup from js/airway/app.js). */
  const used = new Set();
  const idsIn = (src) => [...src.matchAll(/data-a3d="([a-z0-9-]+)"/g)].map((m) => m[1]);
  for (const page of rootPages()) {
    const html = fs.readFileSync(rel(page), 'utf8');
    const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"?]+)/g)].map((m) => m[1]);
    const ids = new Set(idsIn(html));
    for (const src of scripts) {
      if (src.startsWith('js/') && !src.startsWith('js/diagrams/') && src !== 'js/ascii3d.js' && fs.existsSync(rel(src))) {
        idsIn(fs.readFileSync(rel(src), 'utf8')).forEach((id) => ids.add(id));
      }
    }
    for (const id of ids) {
      used.add(id);
      const file = fileOf[id];
      const eIdx = scripts.indexOf('js/ascii3d.js'), sIdx = file ? scripts.indexOf(file) : -1;
      ok(!!file && eIdx >= 0 && sIdx > eIdx, `${page}: figure '${id}' loads js/ascii3d.js then ${file}`,
        `${page}: figure '${id}' needs ${file ? 'js/ascii3d.js then ' + file : 'a scene (no js/diagrams file defines it)'}`);
      ok(/css\/ascii3d\.css/.test(html), `${page}: figure '${id}' has css/ascii3d.css`, `${page}: figure '${id}' without css/ascii3d.css`);
    }
  }
  const orphans = A3D.ids().filter((id) => !used.has(id));
  ok(orphans.length === 0, 'no orphan scene files', `scenes no page shows (delete them): ${orphans.join(', ')}`);

  for (const r of bakeAll({ write: false })) {
    if (r.unknown) fail(`${r.page}: baked block a3d:${r.id} has no scene`);
    else ok(r.fresh, `${r.page}: baked frame '${r.id}' current`, `${r.page}: baked frame '${r.id}' stale (run node tools/ascii3d.mjs bake)`);
  }
}

/* ---- agent instructions (AGENTS.md, cross-agent standard) ----
   AGENTS.md is canonical; every model-specific entry file only points to it. */
function checkAgents() {
  ok(fs.existsSync(rel('AGENTS.md')), 'AGENTS.md exists', 'AGENTS.md missing (the canonical agent manual)');
  for (const f of ['CLAUDE.md', '.claude/CLAUDE.md', '.gemini/GEMINI.md', '.gemini/settings.json', '.agents/AGENTS.md']) {
    const src = fs.existsSync(rel(f)) ? fs.readFileSync(rel(f), 'utf8') : '';
    ok(src.includes('AGENTS.md'), `${f} points to AGENTS.md`, `${f} missing or does not point to AGENTS.md`);
  }
  const shared = sharedRulesProblems(ROOT);
  ok(shared.length === 0, 'shared rules block is stamped', `shared rules: ${shared.join('; ')} (here: run node tools/shared-rules.mjs)`);
}

/* ---- atlas and unlisted pages (docs/atlas.md) ----
   atlas.html is unlisted: noindex, and nothing links to it. A js/ file may name a page
   only as a quoted navigation target; js/atlas.js (the atlas's own script) is exempt.
   cv-timeline.html is noindex too: it opens from an egg in the home page's About text. */
const UNLISTED = ['atlas.html', 'cv-timeline.html'];
function checkAtlasAndUnlisted() {
  const r = checkAtlas();
  ok(r.ok, 'atlas: bake is fresh and the data validates', 'atlas: ' + r.errors.join('; '));

  for (const page of UNLISTED) {
    const html = fs.existsSync(rel(page)) ? fs.readFileSync(rel(page), 'utf8') : '';
    ok(/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html), `${page}: noindex`, `${page}: missing <meta name="robots" content="noindex">`);
  }

  /* Basename of a link target: "atlas.html#foo" -> "atlas.html". */
  const target = (v) => v.split(/[?#]/)[0].replace(/^\.\//, '').split('/').pop();
  const attrRe = /\b(?:href|src)\s*=\s*["']([^"']*)["']/gi;
  let linkProblems = [];
  for (const page of rootPages()) {
    const html = fs.readFileSync(rel(page), 'utf8');
    for (const m of html.matchAll(attrRe)) {
      const t = target(m[1]);
      if (t === 'atlas.html' && page !== 'atlas.html') linkProblems.push(`${page} links to atlas.html`);
    }
  }
  const jsFiles = [];
  const walk = (dir) => { for (const f of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, f.name); if (f.isDirectory()) walk(p); else if (f.name.endsWith('.js')) jsFiles.push(p); } };
  walk(rel('js'));
  for (const abs of jsFiles) {
    const file = path.relative(ROOT, abs).split(path.sep).join('/');
    if (file === 'js/atlas.js') continue;
    const src = fs.readFileSync(abs, 'utf8');
    if (/['"`](?:\.\/)?atlas\.html/.test(src)) linkProblems.push(`${file} navigates to atlas.html`);
  }
  ok(linkProblems.length === 0, 'unlisted pages: nothing links to atlas.html', linkProblems.join('; '));
}

/* No e-mail addresses in tracked text (owner decision 2026-11-11, docs/decisions.md §11). Author names may
   appear; e-mail addresses may not. Reports file:line only, never the address. Allowed: GitHub no-reply
   addresses and the reserved example domains. An npm-style "@scope/pkg" has no dot-TLD domain, so it never matches. */
function checkNoEmails() {
  console.log('\nsecurity: no e-mail addresses in tracked text');
  const EMAIL = /[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})\b/g;
  const ALLOW = /(^|\.)(users\.noreply\.github\.com|example\.(com|org|net)|test)$/i;
  const SKIP = /^(js\/vendor\/|node_modules\/)|\.min\.js$/;
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, maxBuffer: 1 << 28 }).toString('utf8').split('\0').filter(Boolean);
  const hits = [];
  let scanned = 0;
  for (const file of files) {
    if (SKIP.test(file) || !fs.existsSync(rel(file))) continue;
    const buf = fs.readFileSync(rel(file));
    if (buf.subarray(0, 8000).includes(0)) continue; /* binary */
    scanned++;
    const lines = buf.toString('utf8').split('\n');
    lines.forEach((line, i) => {
      for (const m of line.matchAll(EMAIL)) {
        if (!ALLOW.test(m[1])) { hits.push(`${file}:${i + 1}`); break; }
      }
    });
  }
  ok(hits.length === 0, `no e-mail addresses in ${scanned} tracked text files`, 'e-mail address shape at ' + hits.join(', '));
}

/* One name per tool (AGENTS.md, Names): the retired name stays only where code must still read it
   (saved progress, old backups, old addresses, old feedback surfaces) or a record explains it. */
function checkRetiredName() {
  console.log('\nnames: the retired tool name');
  const ALLOW = /^(oksat(-study|-learn)?\.html|js\/forward\.js|js\/quiz\/(store|hub|feedback)\.js|tools\/(check-data|smoke-pages|test-quiz-engine|test-quiz-feedback)\.mjs|tools\/feedback-worker\/(test-)?worker\.(m?js)|AGENTS\.md|docs\/decisions\.md|docs\/wip\.md|plans\/2026-11-30-learning-first-streamline\.md)$/;
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, maxBuffer: 1 << 28 }).toString('utf8').split('\0').filter(Boolean);
  const hits = files.filter((f) => !ALLOW.test(f) && fs.existsSync(rel(f)) && fs.lstatSync(rel(f)).isFile()
    && (/oksat/i.test(f) || /oksat/i.test(fs.readFileSync(rel(f), 'latin1'))));
  ok(hits.length === 0, 'no OKSAT in a tracked path or text (it is Quiz)', `OKSAT is now Quiz (js/oksat -> js/quiz, OKSAT_ -> QUIZ_): ${hits.slice(0, 12).join(', ')}`);
}

function checkSearchIndex() {
  console.log('\nsearch index: js/search-index.json');
  const idxPath = rel('js/search-index.json');
  if (!fs.existsSync(idxPath)) { fail('js/search-index.json missing (run node tools/prep.mjs)'); return; }
  const got = fs.readFileSync(idxPath, 'utf8');
  const want = JSON.stringify(buildSearchIndexPayload()) + '\n';
  ok(got === want, 'js/search-index.json matches manifest, modules, CPT and sk.oto snapshot',
    'js/search-index.json stale (run node tools/prep.mjs)');
}

/* ---- run ---- */
console.log('=== check-data.mjs ===');
checkAgents();
checkQuiz();
checkGuides();
checkSearchIndex();
checkAirway();
checkSecurity();
checkStamps();
checkFigures();
checkCpt();
checkNeedles();
checkAtlasAndUnlisted();
checkNoEmails();
checkRetiredName();
console.log(`\n${failures ? 'FAILED' : 'OK'} — ${checks - failures}/${checks} checks passed.`);
process.exit(failures ? 1 : 0);
