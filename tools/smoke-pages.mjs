#!/usr/bin/env node
/* =============================================================
   smoke-pages.mjs — every shipped page boots with zero real
   console errors, plus a per-page readiness assertion.

   Real browser (headless Chromium via Playwright) because the study
   viewer renders through React + htm (vendored) — a DOM shim can't stand in.
   Each page gets a fresh context (clean localStorage) so tests are
   order-independent.

   "Real" console error = any console.error / pageerror / same-origin
   requestfailed NOT matched by tools/console-allowlist.json.

   Usage:
     node tools/smoke-pages.mjs                 # start own server
     node tools/smoke-pages.mjs --base <url>    # test an existing server
     node tools/smoke-pages.mjs --page quiz.html   # just one page
     node tools/smoke-pages.mjs --headed        # visible browser (debug)

   Prints PASS/FAIL per page; exits nonzero if any page failed.
   ============================================================= */
import path from 'node:path';
import { fileURLToPath } from 'url';
import { startServer, launchBrowser, collectErrors } from './smoke-lib.mjs';

/* Each page: path + an async readiness check(page) that resolves truthy
   when the page has rendered its core content. Checks poll internally. */
const wait = (page, fn, arg = null, timeout = 12000) => page.waitForFunction(fn, arg, { timeout }).then(() => true);

const PAGES = [
  { path: 'index.html', ready: async (p) => {
    await wait(p, () => !!document.querySelector('.hero-name') && /PGY-\d/.test(document.getElementById('pgy-status').textContent));
    /* Tools starts open, the other four start folded; a head tap opens one */
    await wait(p, () => document.querySelectorAll('.block[data-fold]').length === 5
      && getComputedStyle(document.getElementById('tools-body')).display !== 'none'
      && [...document.querySelectorAll('.block[data-fold]:not(#tools) > .block-body')].every((b) => getComputedStyle(b).display === 'none'));
    await p.click('#about-h .block-toggle');
    await wait(p, () => getComputedStyle(document.getElementById('about-body')).display !== 'none');
    for (const egg of ['name', 'portrait']) {
      const fig = await p.$('#hero-' + (egg === 'name' ? 'realname' : 'portrait'));
      if (await fig.isVisible()) throw new Error(`hero ${egg} shows before its click`);
      await p.click(`.egg[data-egg="${egg}"]`);
      if (!(await fig.isVisible())) throw new Error(`hero ${egg} did not open`);
    }
    if ((await p.getAttribute('.egg[href]', 'href')) !== 'cv-timeline.html') throw new Error('the globe egg does not open the CV timeline');
    await p.click('.egg[data-egg="cochlea"]');       /* eggs start hidden */
    await figureReady(p, 'cochlea');
    await p.click('#research-h .block-toggle');
    await wait(p, () => document.querySelector('#research-h .block-toggle').getAttribute('aria-expanded') === 'true'
      && getComputedStyle(document.getElementById('research-body')).display !== 'none');
    await p.click('.egg[data-egg="fusion"]');
    return figureReady(p, 'fusion', { themeFlip: true });
  } },
  /* CV: both views render, and every mark in the chart leads to an entry that exists. */
  { path: 'cv.html', ready: (p) => wait(p, () => document.querySelectorAll('ol.refs > li').length > 10) },
  { path: 'cv-timeline.html', ready: async (p) => {
    await wait(p, () => {
      const marks = [...document.querySelectorAll('.chart a')];
      return marks.length > 20 && marks.every((a) => document.getElementById(a.hash.slice(1)));
    });
    /* The slider moves the readout, the chart's cursor and the globe together. */
    const first = await p.$$eval('.log [data-place]', (all) => { const d = all[all.length - 1].dataset; return { place: d.place, month: document.querySelector('.trip-range').min, lon: +d.lon }; });
    await p.$eval('.trip-range', (r, m) => { r.value = m; r.dispatchEvent(new Event('input', { bubbles: true })); }, first.month);
    await wait(p, (f) => document.querySelector('.trip-place').textContent === f.place
      && document.querySelector('.chart').classList.contains('is-past')
      && Math.abs(((document.querySelector('[data-a3d="globe"]').__a3d.v.yaw - f.lon) % 360 + 540) % 360 - 180) < 1, first);
    return figureReady(p, 'globe', { themeFlip: true });
  } },
  { path: 'Fusion.html', ready: (p) => wait(p, () => !!document.querySelector('.fusion-qr-svg')) },
  { path: 'quiz.html', ready: (p) => wait(p, () => document.querySelectorAll('.hub-act[data-kind="module"]').length > 0
    && document.querySelectorAll('.hub-act[data-kind="guide"]').length > 0) },
  /* Updates: every entry renders, and each question link carries its number and wording from the search index. */
  { path: 'quiz-updates.html', ready: (p) => wait(p, () => document.documentElement.dataset.updates === 'ready'
    && document.querySelectorAll('.up-item').length === window.QUIZ_UPDATES.length
    && document.querySelectorAll('.up-item details a').length > 10
    && [...document.querySelectorAll('.up-item details a')].every((a) => /^\d+\. \S/.test(a.textContent))) },
  /* The old addresses forward to the same page under its new name, query and hash kept. */
  { path: 'oksat.html#g-trauma', ready: async (p) => { await p.waitForURL(/\/quiz\.html#g-trauma$/); return wait(p, () => document.querySelector('.hub-nav a[aria-current]').hash === '#g-trauma'); } },
  { path: 'oksat-study.html?m=pediatrics&q=q3', ready: async (p) => { await p.waitForURL(/\/quiz-study\.html\?m=pediatrics&q=q3$/); return wait(p, () => !document.querySelector('.ok-notice') && document.title.startsWith('Congenital')); } },
  { path: 'oksat-learn.html?g=ar-crs-aerd&c=aerd#ae-3', ready: async (p) => { await p.waitForURL(/\/quiz-learn\.html\?g=ar-crs-aerd&c=aerd#ae-3$/); return wait(p, () => document.querySelectorAll('.lr-chapter .lr-sec').length === 6); } },
  { path: 'quiz-study.html?m=pediatrics', ready: quizStudyReady },
  { path: 'quiz-study.html?m=congenital-neck-masses', ready: quizStudyReady },
  { path: 'quiz-study.html?m=pediatric-osa', ready: quizStudyReady },
  /* Interactive learning: the chapter rail built and the start chapter rendered; a content chapter loads its
     data file, its modules (each in its own frame) and draws sections. Behavior is tools/test-quiz-learn.mjs. */
  { path: 'quiz-learn.html?g=ar-crs-aerd', ready: (p) => wait(p, () => document.querySelectorAll('.lr-nav').length === 13
      && document.querySelectorAll('.lr-chapter .lr-card').length > 0) },
  { path: 'quiz-learn.html?g=ar-crs-aerd&c=aerd', ready: (p) => wait(p, () => document.querySelectorAll('.lr-chapter .lr-sec').length === 6
      && document.querySelectorAll('.lr-drill-link').length > 0) },
  /* Regression, same class as ?m= below: ?g=, ?c= and the hash only select among known ids. */
  { path: 'quiz-learn.html?g=' + encodeURIComponent('<img src=x id=pwn onerror=window.__pwned=1>'),
    ready: (p) => wait(p, () => !!document.querySelector('.ok-notice') && !document.getElementById('pwn') && !window.__pwned) },
  { path: 'quiz-learn.html?g=ar-crs-aerd&c=' + encodeURIComponent('<img src=x id=pwn onerror=window.__pwned=1>') + '#' + encodeURIComponent('<b>'),
    ready: (p) => wait(p, () => document.querySelectorAll('.lr-nav').length === 13 && !document.getElementById('pwn') && !window.__pwned) },
  /* Regression: ?m= once reached innerHTML (reflected DOM XSS). It must
     render as text in the not-found notice, never as markup. */
  { path: 'quiz-study.html?m=' + encodeURIComponent('<img src=x id=pwn onerror=window.__pwned=1>'),
    ready: (p) => wait(p, () => !!document.querySelector('.ok-notice')
      && !document.getElementById('pwn') && !window.__pwned
      && /<img/.test(document.querySelector('.ok-notice').textContent)) },
  { path: 'airway-jeopardy.html', ready: async (p) => {
    await wait(p, () => !!window.AIRWAY_DATA && Array.isArray(window.AIRWAY_DATA.questions));
    await p.click('.egg[data-egg="larynx"]');
    await figureReady(p, 'larynx');
    /* the app re-renders the whole screen on every change: the figure must come back */
    await p.click('[data-action="pick-mode"]:not(.active)');
    await p.click('.egg[data-egg="larynx"]');
    return figureReady(p, 'larynx');
  } },
  { path: 'cpt-search.html', ready: (p) => wait(p, () => document.body.innerText.trim().length > 0) },
  /* Postop hypocalcemia: the protocol text renders; a PTH below 10 builds the overnight plan with its citations.
     Branch logic is tools/test-hypocalcemia.mjs. */
  { path: 'hypocalcemia.html', ready: async (p) => {
    await wait(p, () => document.getElementById('hc').getAttribute('data-ready') === '1' && document.querySelectorAll('.hc-src-item').length > 40);
    await p.click('input[name="hc-setting"][value="ip"]');
    await p.fill('#hc-in-pth', '8');
    return wait(p, () => document.querySelectorAll('.hc-step').length >= 4 && document.querySelector('.hc-src-item.is-cited')
      && !document.getElementById('hc-in-amCa').closest('.hc-q').hidden);
  } },
  /* Needles: picking one draws it at its true length (in mm), and picking a suture redraws the strength plot. */
  { path: 'needles.html', ready: async (p) => {
    await wait(p, () => document.getElementById('nd').dataset.ready === '1' && document.querySelectorAll('.nd-combos li').length > 0);
    await p.click('.nd-pick[data-id="UR-6"]');
    await p.click('#nd-pills [data-id="PDS II, 3-0 and larger"]');
    return wait(p, () => [...document.querySelectorAll('#nd-stage .nd-spine')].some((s) => Math.abs(s.getTotalLength() - 26) < 0.1)
      && document.querySelectorAll('.nd-pick[aria-pressed="true"]').length === 2
      && /PDS II/.test(document.querySelector('#nd-plot svg').getAttribute('aria-label')));
  } },
  /* Search: the index is built (Quiz modules loaded in frames, CPT table present); a query yields hits from both. */
  { path: 'search.html', ready: (p) => wait(p, () => document.documentElement.getAttribute('data-search') === 'ready') },
  /* PDF chapter splitter: vendored libs loaded, negative interval guard terminates with 1-page parts,
     and a synthetic 3-page PDF loads via handleUploadedFile and renders in the chapter table. */
  { path: 'pdf-chapter-splitter.html', ready: async (p) => {
    await wait(p, () => !!window.PDFLib && !!window.JSZip && !!document.querySelector('.tool-title'));
    const ok = await p.evaluate(async () => {
      const parts = generateFixedIntervals(10, -5);
      if (!Array.isArray(parts) || parts.length !== 10 || !parts.every((it, i) => it.start === i + 1 && it.end === i + 1)) {
        return false;
      }
      const doc = await PDFLib.PDFDocument.create();
      doc.addPage();
      doc.addPage();
      doc.addPage();
      const bytes = await doc.save();
      const file = new File([bytes], 'synthetic.pdf', { type: 'application/pdf' });
      await handleUploadedFile(file);
      return document.getElementById('filePagesCountLabel').textContent === '3 pgs'
        && document.querySelectorAll('#chapterTableBody tr .row-title-input').length > 0;
    });
    if (!ok) throw new Error('pdf-chapter-splitter negative-interval guard or synthetic PDF load failed');
    return true;
  } },
  /* Atlas (unlisted): the head map drew; focusing a group lights it. */
  { path: 'atlas.html', ready: async (p) => {
    await wait(p, () => document.querySelectorAll('.at-svg .at-group').length > 0);
    await p.focus('.at-group[data-group="cn7"]');
    return wait(p, () => document.querySelector('.at-group[data-group="cn7"]').classList.contains('is-lit'));
  } },
];

/* An ASCII 3D figure (js/ascii3d.js) mounted and drew. With themeFlip,
   flipping html[data-theme] must re-shade it (paper -> dark ground). */
async function figureReady(page, id, { themeFlip = false } = {}) {
  const sel = `[data-a3d="${id}"].is-live .a3d-grid`;
  await wait(page, (s) => { const g = document.querySelector(s); return !!g && g.textContent.trim().length > 40; }, sel);
  if (!themeFlip) return true;
  const fig = `[data-a3d="${id}"]`;
  const before = await page.$eval(fig, (f) => f.getAttribute('data-a3d-shade'));
  await page.evaluate(() => {
    const r = document.documentElement;
    r.setAttribute('data-theme', r.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
  await page.waitForFunction(([s, b]) => { const a = document.querySelector(s).getAttribute('data-a3d-shade'); return !!a && a !== b; }, [fig, before], { timeout: 5000 });
  return true;
}

/* quiz-study.html loads the module data, then mounts immediately —
   there is no reviewer prompt any more. Assert the module actually
   rendered (proves manifest + engine + module script all loaded). */
async function quizStudyReady(page) {
  await page.waitForFunction(() => /Pediatric/i.test(document.body.innerText)
    && document.querySelector('#root') && document.querySelector('#root').innerText.trim().length > 0,
    null, { timeout: 12000 });
  return true;
}

export async function runSmoke({ browser, base, only = null, offline = false, headed = false } = {}) {
  let ownServer = null;
  let ownBrowser = null;
  if (!base) { ownServer = await startServer(); base = ownServer.origin; }
  if (!browser) { ownBrowser = await launchBrowser({ headed }); browser = ownBrowser; }

  const pages = only ? PAGES.filter((p) => p.path.startsWith(only)) : PAGES;
  const outcomes = new Array(pages.length);
  let nextIdx = 0;

  const runOne = async (idx) => {
    const spec = pages[idx];
    const context = await browser.newContext();
    const page = await context.newPage();
    if (offline) {
      await page.route('**/*', (route) => {
        const u = route.request().url();
        if (u.startsWith('http://127.0.0.1') || u.startsWith('http://localhost')) return route.continue();
        return route.abort();
      });
    }
    const errors = collectErrors(page);
    let verdict = 'PASS';
    let reason = '';
    try {
      if (spec.setup) await spec.setup(page);
      await page.goto(base + '/' + spec.path, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await spec.ready(page);
      // settle so late-boot errors surface
      await page.evaluate(() => new Promise((r) => setTimeout(r, 50)));
      if (errors.length) { verdict = 'FAIL'; reason = errors.slice(0, 3).map((e) => `${e.type}: ${e.text}`).join(' | '); }
    } catch (e) {
      verdict = 'FAIL';
      reason = (e.message || String(e)).split('\n')[0];
      if (errors.length) reason += ` [+console: ${errors[0].text}]`;
    } finally {
      await context.close();
    }
    outcomes[idx] = { path: spec.path, verdict, reason };
  };

  try {
    const CONCURRENCY = 4;
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, pages.length) }, async () => {
      while (nextIdx < pages.length) {
        const i = nextIdx++;
        await runOne(i);
      }
    }));
  } finally {
    if (ownBrowser) await ownBrowser.close();
    if (ownServer) await ownServer.close();
  }

  let failed = 0;
  for (const o of outcomes) {
    if (o.verdict === 'FAIL') failed++;
    console.log(`  ${o.verdict}  ${o.path}${o.reason ? '  — ' + o.reason : ''}`);
  }
  const total = pages.length;
  const passed = total - failed;
  console.log(`\n${failed ? 'FAILED' : 'OK'} — ${passed}/${total} pages passed.`);
  return { passed, total, failed };
}

async function main() {
  const args = process.argv.slice(2);
  const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
  const BASE = opt('--base', null);
  const ONLY = opt('--page', null);
  const HEADED = args.includes('--headed');
  // --offline aborts every non-localhost request (fonts, any CDN). Use it
  // against a fully self-contained/vendored build for hermetic, fast runs;
  // it will (correctly) break pages that still depend on CDN scripts.
  const OFFLINE = args.includes('--offline');
  const { failed } = await runSmoke({ base: BASE, only: ONLY, offline: OFFLINE, headed: HEADED });
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
