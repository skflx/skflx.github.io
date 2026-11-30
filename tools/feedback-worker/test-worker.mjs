#!/usr/bin/env node
/* =============================================================
   test-worker.mjs — dependency-free unit tests for worker.js.
   Mocks globalThis.fetch; requires no wrangler or network access.
   ============================================================= */
import assert from 'node:assert/strict';
import worker, { resetRateLimit } from './worker.js';

const ENV = { GITHUB_TOKEN: 'ghp_test_token' };
const ORIGIN = 'https://skflx.github.io';

function makeReq(body, { method = 'POST', path = '/feedback', origin = ORIGIN, ip = '203.0.113.1' } = {}) {
  const headers = new Headers();
  if (origin !== null) headers.set('Origin', origin);
  if (ip !== null) headers.set('CF-Connecting-IP', ip);
  if (method === 'POST') headers.set('Content-Type', 'application/json');
  return new Request(`https://feedback.workers.dev${path}`, {
    method,
    headers,
    body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined,
  });
}

let failures = 0;
const results = [];
async function test(name, fn) {
  resetRateLimit();
  try {
    await fn();
    results.push({ name, ok: true });
  } catch (err) {
    failures++;
    results.push({ name, ok: false, detail: err.message });
  }
}

const origFetch = globalThis.fetch;

try {
  await test('CORS preflight returns 204 with allowed origin header', async () => {
    const res = await worker.fetch(makeReq(null, { method: 'OPTIONS' }), ENV);
    assert.equal(res.status, 204);
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), ORIGIN);
  });

  await test('disallowed origin is rejected with 403', async () => {
    const res = await worker.fetch(makeReq({ surface: 'oksat-study' }, { origin: 'https://evil.example' }), ENV);
    assert.equal(res.status, 403);
  });

  await test('custom env.ALLOW_ORIGIN comma-separated list is honored', async () => {
    const res = await worker.fetch(makeReq(null, { method: 'OPTIONS', origin: 'https://preview.example' }), {
      ...ENV,
      ALLOW_ORIGIN: 'https://a.example, https://preview.example',
    });
    assert.equal(res.status, 204);
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), 'https://preview.example');
  });

  await test('honeypot hp silently returns 200 { ok: true, number: 0 } without calling GitHub', async () => {
    let called = 0;
    globalThis.fetch = async () => { called++; throw new Error('should not call fetch'); };
    const res = await worker.fetch(makeReq({
      surface: 'oksat-study',
      kind: 'error',
      message: 'spam bot text',
      hp: 'filled-by-bot',
    }), ENV);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true, number: 0 });
    assert.equal(called, 0);
  });

  await test('invalid surface, kind, or message returns 400', async () => {
    const r1 = await worker.fetch(makeReq({ surface: 'bad', kind: 'error', message: 'valid message' }), ENV);
    assert.equal(r1.status, 400);
    const r2 = await worker.fetch(makeReq({ surface: 'oksat-study', kind: 'bad', message: 'valid message' }), ENV);
    assert.equal(r2.status, 400);
    const r3 = await worker.fetch(makeReq({ surface: 'oksat-study', kind: 'error', message: 'hi' }), ENV);
    assert.equal(r3.status, 400);
  });

  await test('oksat-learn error without source routes to skflx.github.io with needs-source and area labels', async () => {
    let captured = null;
    globalThis.fetch = async (url, init) => {
      captured = { url, init, body: JSON.parse(init.body) };
      return new Response(JSON.stringify({ number: 512, html_url: 'https://github.com/skflx/skflx.github.io/issues/512' }), { status: 201 });
    };
    const res = await worker.fetch(makeReq({
      surface: 'oksat-learn',
      slug: 'cholesteatoma',
      target: 'com-et-anatomy',
      title: 'ET length mismatch',
      url: 'https://skflx.github.io/oksat-learn.html?g=cholesteatoma&c=com-tm#com-et-anatomy',
      subspecialty: 'otology',
      kind: 'error',
      message: 'Adult ET inclination says 45 degrees here.',
      source: '',
      who: 'PGY-2',
      hp: '',
    }), ENV);
    assert.equal(res.status, 201);
    assert.deepEqual(await res.json(), {
      ok: true,
      number: 512,
      html_url: 'https://github.com/skflx/skflx.github.io/issues/512',
    });
    assert.equal(captured.url, 'https://api.github.com/repos/skflx/skflx.github.io/issues');
    assert.deepEqual(captured.body.labels, ['feedback', 'status:triage', 'kind:error', 'area:otology', 'needs-source']);
    assert.match(captured.body.body, /### Target\n\ncholesteatoma#com-et-anatomy/);
    assert.match(captured.body.body, /### Source\n\n_No response_/);
    assert.match(captured.body.body, /### You are\n\nPGY-2/);
  });

  await test('wiki wording with source routes to ohns-wiki-skflx without needs-source', async () => {
    let captured = null;
    globalThis.fetch = async (url, init) => {
      captured = { url, init, body: JSON.parse(init.body) };
      return new Response(JSON.stringify({ number: 42, html_url: 'https://github.com/skflx/ohns-wiki-skflx/issues/42' }), { status: 201 });
    };
    const res = await worker.fetch(makeReq({
      surface: 'wiki',
      slug: 'otology/prussak-space',
      target: '',
      url: 'https://skflx.github.io/ohns-wiki-skflx/otology/prussak-space',
      subspecialty: 'hn_onc',
      kind: 'wording',
      message: 'Clarify lateral boundary wording.',
      source: 'Cummings Ch. 2',
      who: '',
      hp: '',
    }, { path: '/' }), ENV);
    assert.equal(res.status, 201);
    assert.equal(captured.url, 'https://api.github.com/repos/skflx/ohns-wiki-skflx/issues');
    assert.deepEqual(captured.body.labels, ['feedback', 'status:triage', 'kind:wording', 'area:hn-onc']);
  });

  await test('rate limit returns 429 on 9th request from same IP within 10 minutes', async () => {
    globalThis.fetch = async () => new Response(JSON.stringify({ number: 1, html_url: 'https://github.com/skflx/skflx.github.io/issues/1' }), { status: 201 });
    const payload = { surface: 'oksat-study', slug: 'pediatrics', target: 'q1', kind: 'suggestion', message: 'Helpful tip.' };
    for (let i = 0; i < 8; i++) {
      const r = await worker.fetch(makeReq(payload, { ip: '198.51.100.9' }), ENV);
      assert.equal(r.status, 201, `request ${i + 1} should pass`);
    }
    const r9 = await worker.fetch(makeReq(payload, { ip: '198.51.100.9' }), ENV);
    assert.equal(r9.status, 429);
    const otherIp = await worker.fetch(makeReq(payload, { ip: '198.51.100.10' }), ENV);
    assert.equal(otherIp.status, 201);
  });
} finally {
  globalThis.fetch = origFetch;
}

console.log('=== feedback-worker tests ===');
for (const r of results) {
  console.log(`  ${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : '  — ' + r.detail}`);
}
const passed = results.length - failures;
console.log(`\n${failures ? 'FAILED' : 'OK'} — ${passed}/${results.length} checks passed.`);
process.exit(failures ? 1 : 0);
