#!/usr/bin/env node
/* =============================================================
   atlas.mjs — bake the atlas control points into inline SVG.

   tools/atlas/anatomy.json (schema: docs/atlas.md) holds
   every shape as control points. This tool turns them into
   Catmull-Rom curves written as cubic Béziers and bakes the SVG
   between the markers in atlas.html:

     <!-- atlas:svg --> … <!-- /atlas:svg -->

   Usage:
     node tools/atlas.mjs bake      # rewrite the block (stdout if atlas.html is absent)
     node tools/atlas.mjs check     # exit 1 on a schema error or a stale block
     node tools/atlas.mjs preview --out <png> [--theme dark] [--hover <group>] [--crop x,y,w,h]

   tools/check-data.mjs imports checkAtlas(). Output is
   deterministic (coordinates rounded to 0.1, fixed order) and
   carries no <text> or <title> (D6: no visible labels). Pure Node;
   only `preview` needs Playwright.
   ============================================================= */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => path.join(ROOT, p);
export const DATA = 'tools/atlas/anatomy.json';
export const PAGE = 'atlas.html';
const OPEN = '<!-- atlas:svg -->', CLOSE = '<!-- /atlas:svg -->';

export const TISSUES = ['skin', 'fat', 'soft', 'muscle', 'mucosa', 'cavity', 'air', 'bone', 'cutbone', 'cancellous',
  'disc', 'cartilage', 'tooth', 'gland', 'brain', 'whitematter', 'cord', 'csf', 'sulcus', 'dura', 'nerve', 'vessel'];
/* Open-line tissues: stroked, never filled, and never carry fibres. */
const LINES = ['sulcus', 'dura', 'nerve', 'vessel'];
/* Shaded tissues: a bounding-box gradient (hi, base, lo stops on --atlas-<tissue>[-hi|-lo]). */
const SHADED = ['skin', 'soft', 'muscle', 'mucosa', 'cavity', 'air', 'bone', 'disc', 'cartilage', 'tooth', 'brain', 'whitematter', 'cord', 'csf'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isNum = (n) => typeof n === 'number' && Number.isFinite(n);

/* OKSAT subspecialty keys, read from the manifest the page loads. */
function subspecialties() {
  try {
    const ctx = {};
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(rel('js/oksat/manifest.js'), 'utf8'), ctx);
    return Object.keys(ctx.OKSAT_SUBSPECIALTIES || {});
  } catch (e) { return null; }
}

/* A link may only be a same-site relative URL: no scheme, no
   protocol-relative host, nothing that could run script. */
const SAFE_HREF = /^(?!\/\/)[A-Za-z0-9._\-/]+(\?[A-Za-z0-9._\-=&]*)?(#[A-Za-z0-9._\-=&]*)?$/;

/* Returns a list of error strings; empty means valid. */
export function validate(data) {
  const errs = [];
  if (!data || typeof data !== 'object') return ['anatomy: not an object'];
  const vb = data.viewBox;
  if (!Array.isArray(vb) || vb.length !== 4 || !vb.every(isNum) || vb[2] <= 0 || vb[3] <= 0) errs.push('viewBox: want [x, y, w, h] with w, h > 0');
  const groups = data.groups && typeof data.groups === 'object' ? data.groups : null;
  if (!groups || !Object.keys(groups).length) errs.push('groups: missing or empty');
  const subs = subspecialties();
  for (const [id, g] of Object.entries(groups || {})) {
    const at = `group "${id}"`;
    if (!/^[a-z][a-z0-9_-]*$/.test(id)) errs.push(`${at}: id must be lowercase [a-z0-9_-]`);
    if (!g || typeof g !== 'object') { errs.push(`${at}: not an object`); continue; }
    if (g.sub !== null && typeof g.sub !== 'string') errs.push(`${at}: sub must be a subspecialty key or null`);
    else if (g.sub !== null && subs && !subs.includes(g.sub)) errs.push(`${at}: unknown subspecialty "${g.sub}" (OKSAT_SUBSPECIALTIES)`);
    if (g.href !== null && (typeof g.href !== 'string' || !SAFE_HREF.test(g.href))) errs.push(`${at}: href must be null or a relative same-site URL`);
    if (typeof g.ariaLabel !== 'string' || !g.ariaLabel.trim()) errs.push(`${at}: ariaLabel missing`);
    if (typeof g.interactive !== 'boolean') errs.push(`${at}: interactive must be true or false`);
    if (g.href && g.interactive === false) errs.push(`${at}: a linked group must be interactive`);
  }
  if (!Array.isArray(data.shapes) || !data.shapes.length) { errs.push('shapes: missing or empty'); return errs; }
  const seen = new Set();
  data.shapes.forEach((s, i) => {
    const at = `shape "${s && s.id != null ? s.id : '#' + i}"`;
    if (!s || typeof s !== 'object') { errs.push(`${at}: not an object`); return; }
    if (typeof s.id !== 'string' || !s.id) errs.push(`${at}: id missing`);
    else if (seen.has(s.id)) errs.push(`${at}: duplicate id`);
    seen.add(s.id);
    if (!groups || !Object.prototype.hasOwnProperty.call(groups, s.group)) errs.push(`${at}: unknown group "${s.group}"`);
    if (!TISSUES.includes(s.tissue)) errs.push(`${at}: unknown tissue "${s.tissue}"`);
    if (!Array.isArray(s.points) || s.points.length < 3) errs.push(`${at}: needs at least 3 points`);
    else if (!s.points.every((p) => Array.isArray(p) && p.length === 2 && isNum(p[0]) && isNum(p[1]))) errs.push(`${at}: every point must be [x, y]`);
    if (typeof s.closed !== 'boolean') errs.push(`${at}: closed must be true or false`);
    if (!isNum(s.tension) || s.tension < 0 || s.tension > 1) errs.push(`${at}: tension must be 0..1`);
    if (!Number.isInteger(s.z)) errs.push(`${at}: z must be an integer`);
    if (s.fan !== undefined && !(s.fan && Array.isArray(s.fan.origin) && s.fan.origin.length === 2 && s.fan.origin.every(isNum) && Number.isInteger(s.fan.count) && s.fan.count > 1)) errs.push(`${at}: fan must be { origin: [x, y], count: int > 1 }`);
    if (s.fibres !== undefined && !(s.fibres && isNum(s.fibres.angle) && isNum(s.fibres.gap) && s.fibres.gap >= 2)) errs.push(`${at}: fibres must be { angle: deg, gap: px >= 2 }`);
    if ((s.fan || s.fibres) && (!s.closed || LINES.includes(s.tissue))) errs.push(`${at}: fan and fibres need a closed, filled shape`);
    if (s.dashed !== undefined && typeof s.dashed !== 'boolean') errs.push(`${at}: dashed must be true or false`);
  });
  return errs;
}

/* 0.1 precision, no trailing zeros, no "-0". */
function num(n) {
  const r = Math.round(n * 10) / 10;
  return String(Object.is(r, -0) ? 0 : r);
}
const pt = (p) => `${num(p[0])} ${num(p[1])}`;

/* Cardinal spline through the points as cubic Béziers: tension 0 is
   Catmull-Rom, 1 is straight segments. Open ends repeat the end
   point; closed shapes wrap and end with Z. */
export function pathD(points, closed, tension) {
  const n = points.length, k = (1 - tension) / 6;
  const P = (i) => closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))];
  let d = `M${pt(points[0])}`;
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1 = [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
    const c2 = [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
    d += `C${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return closed ? d + 'Z' : d;
}

/* Fibres: straight strokes clipped to their shape, so muscle reads by
   direction. fan: from one origin to points evenly spaced (by length)
   round the control polygon; fibres: parallel lines at angle, gap px
   apart, across the shape's box. Deterministic: no randomness. */
export function fibreD(s) {
  const P = s.points, n = P.length, segs = [];
  if (s.fan) {
    const len = [], tot = P.reduce((t, p, i) => { const q = P[(i + 1) % n]; const l = Math.hypot(q[0] - p[0], q[1] - p[1]); len.push(l); return t + l; }, 0);
    for (let k = 0; k < s.fan.count; k++) {
      let d = (k + 0.5) * tot / s.fan.count, i = 0;
      while (d > len[i]) d -= len[i++];
      const p = P[i], q = P[(i + 1) % n], t = len[i] ? d / len[i] : 0;
      segs.push([s.fan.origin, [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]]);
    }
  } else {
    const a = s.fibres.angle * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux;
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const r = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2 + 2;
    for (let o = -r + (r % s.fibres.gap); o <= r; o += s.fibres.gap) {
      const mx = cx + nx * o, my = cy + ny * o;
      segs.push([[mx - ux * r, my - uy * r], [mx + ux * r, my + uy * r]]);
    }
  }
  return segs.map(([p, q]) => `M${pt(p)}L${pt(q)}`).join('');
}

/* Paint servers the CSS names: shading gradients (stop colours are
   classes on tokens, so a theme flip re-colours them), and the
   cancellous, fat and gland textures. Baked with the figure so the
   preview and the page draw the same thing. */
const DEFS = [
  '<defs>',
  ...SHADED.map((t) => `<radialGradient id="at-g-${t}" cx="0.38" cy="0.32" r="0.82"><stop offset="0" class="at-hi"/><stop offset="0.55" class="at-mid"/><stop offset="1" class="at-lo"/></radialGradient>`),
  '<pattern id="at-p-cancellous" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(17)"><rect class="at-pc-bg" width="22" height="22"/>'
    + '<path class="at-pc-hole" d="M3 4c2-2 5-1 5 1s-3 3-5 2-1-2 0-3ZM13 2c2 0 3 2 2 3s-3 1-3-1 0-2 1-2ZM9 10c3-1 5 1 4 3s-4 2-5 0 0-3 1-3ZM18 9c2 0 3 1 2 3s-3 1-3-1 0-2 1-2ZM3 15c2-1 4 0 4 2s-3 3-4 1-1-3 0-3ZM14 17c2-1 5 0 4 2s-3 2-4 1-1-3 0-3Z"/>'
    + '<path class="at-pc-marrow" d="M7 7c1 0 1 1 0 1s-1-1 0-1ZM17 14c1 0 1 1 0 1s-1-1 0-1ZM10 19c1 0 1 1 0 1s-1-1 0-1Z"/></pattern>',
  '<pattern id="at-p-fat" width="16" height="14" patternUnits="userSpaceOnUse"><rect class="at-pf-bg" width="16" height="14"/>'
    + '<path class="at-pf-lobule" d="M4 1a3.4 3.4 0 1 0 .1 0ZM12 8a3.4 3.4 0 1 0 .1 0ZM-4 8a3.4 3.4 0 1 0 .1 0ZM20 1a3.4 3.4 0 1 0 .1 0Z"/></pattern>',
  '<pattern id="at-p-gland" width="9" height="8" patternUnits="userSpaceOnUse"><rect class="at-pg-bg" width="9" height="8"/>'
    + '<path class="at-pg-lobule" d="M2.5 0.8a2 2 0 1 0 .1 0ZM7 4.8a2 2 0 1 0 .1 0ZM-2 4.8a2 2 0 1 0 .1 0Z"/></pattern>',
  '</defs>',
].join('');

/* Paint order: shapes by z (file order breaks ties). Each group is
   one element, so groups are placed by their lowest z (declaration
   order breaks ties) and their shapes by z inside them. */
export function toSVG(data) {
  const errs = validate(data);
  if (errs.length) throw new Error('atlas: ' + errs.join('\n       '));
  const ids = Object.keys(data.groups);
  const byGroup = new Map(ids.map((id) => [id, []]));
  data.shapes.forEach((s, i) => byGroup.get(s.group).push({ s, i }));
  const order = ids.filter((id) => byGroup.get(id).length)
    .map((id, gi) => ({ id, gi, z: Math.min(...byGroup.get(id).map((e) => e.s.z)) }))
    .sort((a, b) => a.z - b.z || ids.indexOf(a.id) - ids.indexOf(b.id));
  const lines = [`<svg class="at-svg" xmlns="http://www.w3.org/2000/svg" viewBox="${data.viewBox.map(num).join(' ')}" focusable="false">`, DEFS];
  for (const { id } of order) {
    const g = data.groups[id];
    const tag = g.href ? 'a' : 'g';
    let attrs = ` class="at-group" data-group="${esc(id)}"`;
    if (g.sub) attrs += ` data-sub="${esc(g.sub)}"`;
    if (g.href) attrs += ` href="${esc(g.href)}"`;
    if (g.interactive && !g.href) attrs += ` role="group" tabindex="0" aria-label="${esc(g.ariaLabel)}"`;
    else if (g.interactive) attrs += ` aria-label="${esc(g.ariaLabel)}"`;
    else attrs += ' aria-hidden="true"';
    lines.push(`  <${tag}${attrs}>`);
    const shapes = byGroup.get(id).slice().sort((a, b) => a.s.z - b.s.z || a.i - b.i);
    for (const { s } of shapes) {
      const cls = `at-shape at-${s.tissue}${s.dashed ? ' at-dashed' : ''}`;
      const d = pathD(s.points, s.closed, s.tension);
      lines.push(`    <path class="${cls}" data-shape="${esc(s.id)}" d="${d}"/>`);
      if (s.fan || s.fibres) {
        lines.push(`    <clipPath id="at-clip-${esc(s.id)}"><path d="${d}"/></clipPath>`);
        lines.push(`    <path class="at-fibres at-fibres-${s.tissue}" clip-path="url(#at-clip-${esc(s.id)})" d="${fibreD(s)}"/>`);
      }
    }
    lines.push(`  </${tag}>`);
  }
  lines.push('</svg>');
  return lines.join('\n');
}

export function loadData() {
  return JSON.parse(fs.readFileSync(rel(DATA), 'utf8'));
}

/* Replace the marked block; null if the page has no markers. */
function spliced(html, svg) {
  const a = html.indexOf(OPEN), b = html.indexOf(CLOSE);
  if (a < 0 || b < a) return null;
  return html.slice(0, a + OPEN.length) + '\n' + svg + '\n' + html.slice(b);
}

/* For check-data: { ok, errors[] }. A missing page is not an error
   until the page exists (2C); its markers are, once it does. */
export function checkAtlas() {
  let data;
  try { data = loadData(); } catch (e) { return { ok: false, errors: [`${DATA}: ${e.message}`] }; }
  const errors = validate(data).map((e) => `${DATA}: ${e}`);
  if (errors.length) return { ok: false, errors };
  if (!fs.existsSync(rel(PAGE))) return { ok: true, errors: [] };
  const html = fs.readFileSync(rel(PAGE), 'utf8');
  const next = spliced(html, toSVG(data));
  if (next === null) return { ok: false, errors: [`${PAGE}: missing ${OPEN} … ${CLOSE} markers`] };
  if (next !== html) return { ok: false, errors: [`${PAGE}: atlas bake is stale (run: node tools/atlas.mjs bake)`] };
  return { ok: true, errors: [] };
}

function bake() {
  const svg = toSVG(loadData());
  if (!fs.existsSync(rel(PAGE))) { process.stdout.write(svg + '\n'); return; }
  const html = fs.readFileSync(rel(PAGE), 'utf8');
  const next = spliced(html, svg);
  if (next === null) { console.error(`${PAGE}: missing ${OPEN} … ${CLOSE} markers`); process.exit(1); }
  if (next !== html) { fs.writeFileSync(rel(PAGE), next); console.log(`baked ${PAGE}`); }
  else console.log(`${PAGE} current`);
}

/* Preview: the bake on the site's tokens and css/atlas.css, screenshotted by Playwright. --hover lights one group the
   way the page does: .is-lit on it with --hue, .is-dim on the rest. */
async function preview(args) {
  const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
  const out = opt('--out');
  if (!out) { console.error('preview: --out <png> is required'); process.exit(2); }
  const theme = opt('--theme') === 'dark' ? 'dark' : 'light';
  const hover = opt('--hover');
  const data = loadData();
  if (hover && !Object.prototype.hasOwnProperty.call(data.groups, hover)) { console.error(`preview: unknown group "${hover}"`); process.exit(2); }
  const read = (p) => (fs.existsSync(rel(p)) ? fs.readFileSync(rel(p), 'utf8') : '');
  const css = read('css/site.css') + '\n' + read('css/atlas.css');
  const html = `<!doctype html><html data-theme="${theme}"><head><meta charset="utf-8"><style>${css}</style></head>`
    + `<body style="margin:0;background:var(--bg)">${toSVG(data)}</body></html>`;
  let browser;
  try { browser = await (await import('./smoke-lib.mjs')).launchBrowser(); } catch (e) { console.error('preview needs Playwright (npm install): ' + e.message); process.exit(2); }
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: Math.round(1200 * data.viewBox[3] / data.viewBox[2]) }, deviceScaleFactor: 2 });
    await page.setContent(html);
    if (hover) {
      const hue = (() => {
        const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
        try { vm.runInContext(read('js/oksat/manifest.js'), ctx); } catch (e) { return null; }
        const sub = data.groups[hover].sub;
        return sub && ctx.OKSAT_SUBSPECIALTIES[sub] ? ctx.OKSAT_SUBSPECIALTIES[sub].hue : null;
      })();
      await page.evaluate(([id, h]) => {
        document.querySelectorAll('.at-group').forEach((g) => {
          const lit = g.getAttribute('data-group') === id;
          g.classList.toggle('is-lit', lit);
          g.classList.toggle('is-dim', !lit);
          if (lit && h) g.style.setProperty('--hue', h);
        });
      }, [hover, hue]);
    }
    const crop = (opt('--crop') || '').split(',').map(Number);   /* x,y,w,h in viewBox units: a close look at one region */
    if (crop.length === 4 && crop.every(isNum)) {
      const k = 1200 / data.viewBox[2];
      await page.screenshot({ path: path.resolve(out), clip: { x: crop[0] * k, y: crop[1] * k, width: crop[2] * k, height: crop[3] * k } });
    } else await page.locator('svg.at-svg').screenshot({ path: path.resolve(out) });
    console.log(`wrote ${out}`);
  } finally { await browser.close(); }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const [cmd, ...args] = process.argv.slice(2);
  try {
    if (cmd === 'bake') bake();
    else if (cmd === 'check') {
      const r = checkAtlas();
      if (r.ok) console.log('atlas ok');
      else { r.errors.forEach((e) => console.error(e)); process.exit(1); }
    } else if (cmd === 'preview') await preview(args);
    else { console.error('usage: node tools/atlas.mjs bake | check | preview --out <png> [--theme dark] [--hover <group>]'); process.exit(2); }
  } catch (e) { console.error(e.message); process.exit(1); }
}
