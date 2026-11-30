/* =============================================================
   worker.js — Zero-login feedback relay (Cloudflare Worker)
   Accepts feedback JSON from allowed site origins and creates a
   triaged GitHub issue on skflx/skflx.github.io or skflx/ohns-wiki-skflx.
   ============================================================= */

const DEFAULT_ALLOW_ORIGIN = 'https://skflx.github.io,http://localhost:8000,http://127.0.0.1:8000';
const SURFACES = new Set(['oksat-study', 'oksat-learn', 'wiki']);
const KINDS = new Map([
  ['error', 'Factual error'],
  ['outdated', 'Outdated guideline / evidence'],
  ['wording', 'Wording / unclear'],
  ['suggestion', 'Suggestion'],
]);
const AREA_MAP = {
  otology: 'area:otology',
  rhinology: 'area:rhinology',
  sinus: 'area:rhinology',
  laryngology: 'area:laryngology',
  hn_onc: 'area:hn-onc',
  'hn-onc': 'area:hn-onc',
  head_and_neck: 'area:hn-onc',
  'head-and-neck': 'area:hn-onc',
  fprs: 'area:fprs',
  pediatrics: 'area:pediatrics',
  sleep: 'area:sleep',
  fundamentals: 'area:fundamentals',
  trauma: 'area:trauma',
};

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 8;
const ipHits = new Map();

export function resetRateLimit() {
  ipHits.clear();
}

function allowedOrigins(env) {
  const raw = (env && env.ALLOW_ORIGIN) || DEFAULT_ALLOW_ORIGIN;
  return raw.split(',').map((s) => s.trim()).filter(Boolean);
}

function corsHeaders(origin) {
  const headers = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
  if (origin) headers['Access-Control-Allow-Origin'] = origin;
  return headers;
}

function json(data, status, origin = '') {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(origin),
    },
  });
}

function cleanStr(val, max = 500) {
  return typeof val === 'string' ? val.trim().slice(0, max) : '';
}

function mapArea(subspecialty) {
  const raw = cleanStr(subspecialty, 64).toLowerCase();
  if (!raw) return '';
  if (AREA_MAP[raw]) return AREA_MAP[raw];
  const slug = raw.replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
  return slug ? `area:${slug}` : '';
}

export default {
  async fetch(req, env = {}) {
    const origin = req.headers.get('Origin') || '';
    const allowed = allowedOrigins(env);
    if (!origin || !allowed.includes(origin)) {
      return json({ ok: false, error: 'Origin not allowed' }, 403);
    }

    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    const urlObj = new URL(req.url);
    if (urlObj.pathname !== '/' && urlObj.pathname !== '/feedback') {
      return json({ ok: false, error: 'Not found' }, 404, origin);
    }
    if (req.method !== 'POST') {
      return json({ ok: false, error: 'Method not allowed' }, 405, origin);
    }

    let payload;
    try {
      payload = await req.json();
    } catch {
      return json({ ok: false, error: 'Invalid JSON' }, 400, origin);
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return json({ ok: false, error: 'Invalid payload' }, 400, origin);
    }

    // Honeypot: silently succeed without creating an issue.
    if (typeof payload.hp === 'string' && payload.hp.length > 0) {
      return json({ ok: true, number: 0 }, 200, origin);
    }

    // Per-IP sliding window rate limit (8 requests / 10 min).
    const ip = req.headers.get('CF-Connecting-IP') || 'unknown';
    const now = Date.now();
    const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
    if (recent.length >= RATE_LIMIT) {
      ipHits.set(ip, recent);
      return json({ ok: false, error: 'Rate limit exceeded' }, 429, origin);
    }
    recent.push(now);
    ipHits.set(ip, recent);

    const surface = cleanStr(payload.surface, 32);
    const kind = cleanStr(payload.kind, 32);
    const message = typeof payload.message === 'string' ? payload.message.trim() : '';

    if (!SURFACES.has(surface)) {
      return json({ ok: false, error: 'Invalid surface' }, 400, origin);
    }
    if (!KINDS.has(kind)) {
      return json({ ok: false, error: 'Invalid kind' }, 400, origin);
    }
    if (message.length < 3 || message.length > 2000) {
      return json({ ok: false, error: 'Message must be 3 to 2000 characters' }, 400, origin);
    }

    const slug = cleanStr(payload.slug, 160);
    const target = cleanStr(payload.target, 160);
    const title = cleanStr(payload.title, 200);
    const noteUrl = cleanStr(payload.url, 1000);
    const source = cleanStr(payload.source, 1000);
    const who = cleanStr(payload.who, 200);
    const area = mapArea(payload.subspecialty);

    const repo = surface === 'wiki' ? 'skflx/ohns-wiki-skflx' : 'skflx/skflx.github.io';
    const kindLabel = KINDS.get(kind);
    const targetLine = target ? `${slug}#${target}` : (slug || '_No response_');

    const body = [
      `### Note\n\n${noteUrl || '_No response_'}`,
      `### Target\n\n${targetLine}`,
      `### Kind\n\n${kindLabel}`,
      `### What should change\n\n${message}`,
      `### Source\n\n${source || '_No response_'}`,
      `### You are\n\n${who || '_No response_'}`,
    ].join('\n\n');

    const labels = ['feedback', 'status:triage', `kind:${kind}`];
    if (area) labels.push(area);
    if ((kind === 'error' || kind === 'outdated') && !source) {
      labels.push('needs-source');
    }

    const issueTitle = title
      ? `[feedback] ${title}`
      : `[feedback] ${surface}: ${target ? `${slug}#${target}` : (slug || 'page')} (${kind})`;

    if (!env.GITHUB_TOKEN) {
      return json({ ok: false, error: 'Worker missing GITHUB_TOKEN' }, 500, origin);
    }

    const ghRes = await fetch(`https://api.github.com/repos/${repo}/issues`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        'User-Agent': 'skflx-feedback-worker',
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title: issueTitle, body, labels }),
    });

    if (!ghRes.ok) {
      return json({ ok: false, error: `GitHub API returned ${ghRes.status}` }, 502, origin);
    }

    const data = await ghRes.json();
    return json({ ok: true, number: data.number, html_url: data.html_url }, 201, origin);
  },
};
