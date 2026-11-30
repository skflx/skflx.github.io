#!/usr/bin/env node
/* =============================================================
   test-oksat-feedback.mjs — behavior tests for js/oksat/feedback.js
   and its integration in js/oksat/engine.js.

   Usage:  node tools/test-oksat-feedback.mjs [--base <url>] [--headed]
   Exports runFeedbackTests({ browser, base }) for shared runners.
   ============================================================= */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer, launchBrowser, collectErrors } from './smoke-lib.mjs';

const SLUG = 'pediatrics';

const mounted = (page) => page.waitForFunction(
  () => document.querySelector('#root') && document.querySelector('#root').innerText.trim().length > 0,
  null, { timeout: 12000 },
);

async function enterFirstItem(page) {
  await page.waitForFunction(
    () => [...document.querySelectorAll('button')].some((b) => /Begin|Continue/.test(b.textContent)),
    null, { timeout: 8000 },
  );
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => /Begin|Continue/.test(x.textContent));
    if (b) b.click();
  });
  await page.waitForFunction(() => !!document.querySelector('.ok-stem'), null, { timeout: 8000 });
}

export async function runFeedbackTests({ browser: givenBrowser, base: givenBase } = {}) {
  let server = null;
  let browser = givenBrowser || null;
  let base = givenBase || null;

  const results = [];
  let failures = 0;
  function check(name, cond, detail) {
    results.push({ name, ok: !!cond, detail });
    if (!cond) failures++;
  }

  try {
    if (!base) { server = await startServer(); base = server.origin; }
    if (!browser) browser = await launchBrowser();

    /* ---- Case A: live: false in manifest.js renders zero feedback DOM ---- */
    {
      const context = await browser.newContext();
      const page = await context.newPage();
      await page.route('**/js/oksat/manifest.js*', async (route) => {
        const res = await route.fetch();
        const body = (await res.text()) + '\nwindow.OKSAT_FEEDBACK = { live: false, endpoint: "" };\n';
        await route.fulfill({ response: res, body });
      });
      const errors = collectErrors(page);
      await page.goto(base + `/oksat-study.html?m=${SLUG}`, { waitUntil: 'domcontentloaded' });
      await mounted(page);
      await enterFirstItem(page);
      const hasToggle = await page.evaluate(() => !!document.querySelector('[data-fb-toggle]'));
      await page.waitForTimeout(200);
      check('fb-a1: [data-fb-toggle] absent when feedback is not live', !hasToggle, `hasToggle=${hasToggle}`);
      check('fb-a2: zero console errors when feedback is not live', errors.length === 0, errors.map((e) => e.text).join(' | '));
      await context.close();
    }

    /* ---- Case B: live feedback via route-injected manifest + mocked endpoint ---- */
    {
      const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
      const page = await context.newPage();
      const errors = collectErrors(page);
      let posted = null;

      await page.route('**/js/oksat/manifest.js*', async (route) => {
        const resp = await route.fetch();
        const body = await resp.text();
        const inject = `\nwindow.OKSAT_FEEDBACK = { live: true, endpoint: ${JSON.stringify(base + '/__fb_mock')} };\n`;
        await route.fulfill({ response: resp, body: body + inject });
      });

      await page.route('**/__fb_mock', async (route) => {
        const req = route.request();
        try { posted = JSON.parse(req.postData() || '{}'); } catch (e) { posted = null; }
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ ok: true, number: 499 }),
        });
      });

      await page.goto(base + `/oksat-study.html?m=${SLUG}`, { waitUntil: 'domcontentloaded' });
      await mounted(page);
      await enterFirstItem(page);

      await page.keyboard.press('f');
      await page.waitForFunction(() => {
        const p = document.querySelector('.ok-fb-panel');
        return !!p && !p.hidden;
      }, null, { timeout: 5000 });

      await page.keyboard.type('Check dose');
      await page.click('.ok-fb-actions .ok-btn--primary');

      await page.waitForFunction(
        () => {
          const s = document.querySelector('.ok-fb-sent');
          return !!s && /Issue #499 opened/.test(s.textContent);
        },
        null, { timeout: 5000 },
      );

      const sentText = await page.textContent('.ok-fb-sent');
      const payloadOk = !!posted
        && posted.surface === 'oksat-study'
        && posted.slug === SLUG
        && posted.target === 'q1'
        && posted.kind === 'error'
        && posted.message === 'Check dose';

      check('fb-b1: pressing f opens panel, typing & Send posts expected payload', payloadOk, JSON.stringify(posted));
      check('fb-b2: renders Issue #499 opened confirmation', /Issue #499 opened/.test(sentText || ''), String(sentText));
      await page.waitForTimeout(200);
      check('fb-b3: zero console errors during feedback flow', errors.length === 0, errors.map((e) => e.text).join(' | '));
      await context.close();
    }
  } finally {
    if (!givenBrowser && browser) await browser.close();
    if (server) await server.close();
  }

  return { passed: results.length - failures, total: results.length, failed: failures, results, failures };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
  const base = opt('--base', null);
  const headed = args.includes('--headed');
  launchBrowser({ headed })
    .then(async (browser) => {
      try {
        const { results, failures } = await runFeedbackTests({ browser, base });
        console.log('=== OKSAT feedback tests ===');
        for (const r of results) {
          console.log(`  ${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : '  — ' + (r.detail || '')}`);
        }
        console.log(`\n${failures ? 'FAILED' : 'OK'} — ${results.length - failures}/${results.length} checks passed.`);
        process.exit(failures ? 1 : 0);
      } finally {
        await browser.close();
      }
    })
    .catch((e) => { console.error(e); process.exit(1); });
}
