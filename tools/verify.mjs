#!/usr/bin/env node
/* =============================================================
   verify.mjs — unified local and CI verification runner.

   Modes:
     --changed        (default) static checks + targeted or full browser suite
     --full           static checks + full browser suite in one shared Chromium
     --fast           static checks only
     --slug <slug>    static checks + targeted browser smoke for <slug>
   ============================================================= */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { installHooks } from './install-hooks.mjs';
import { startServer, launchBrowser, collectErrors, ROOT } from './smoke-lib.mjs';
import { runSmoke } from './smoke-pages.mjs';
import { runEngineTests } from './test-quiz-engine.mjs';
import { runLearnTests } from './test-quiz-learn.mjs';

const CONTENT_OR_DOC_RE = /^(js\/quiz\/(modules|guides)\/|js\/quiz\/(manifest|terms|updates)\.js$|js\/search-index\.json$|images\/quiz\/|docs\/|plans\/|README\.md$)/;
const DOC_ONLY_RE = /^(docs|plans)\/|^README\.md$/;

const args = process.argv.slice(2);
const wantFull = args.includes('--full');
const wantFast = args.includes('--fast');
const slugArgs = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--slug' && args[i + 1]) {
    for (const s of args[++i].split(',')) if (s.trim()) slugArgs.push(s.trim());
  }
}

const fmtMs = (ms) => (ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(2)}s`);

function runScript(label, relPath, ...rest) {
  const t0 = Date.now();
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [path.join(ROOT, relPath), ...rest], {
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (d) => { stdout += d; });
    child.stderr.on('data', (d) => { stderr += d; });
    child.on('close', (code) => {
      const ms = Date.now() - t0;
      const lines = stdout.trim().split('\n').filter(Boolean);
      const tail = lines[lines.length - 1] || '';
      resolve({ label, relPath, ok: code === 0, code, ms, tail, stdout, stderr });
    });
  });
}

function getChangedFiles() {
  const files = new Set();
  const addLine = (line) => {
    const t = line.trim();
    if (t) files.add(t);
  };
  try {
    const diffOut = execFileSync('git', ['diff', '--name-only', 'origin/master...HEAD'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    diffOut.split(/\r?\n/).forEach(addLine);
  } catch {
    try {
      const headOut = execFileSync('git', ['diff', '--name-only', 'HEAD'], {
        cwd: ROOT,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      });
      headOut.split(/\r?\n/).forEach(addLine);
    } catch { /* ignore */ }
  }
  try {
    const statusOut = execFileSync('git', ['status', '--porcelain'], {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    for (const rawLine of statusOut.split(/\r?\n/)) {
      if (!rawLine || rawLine.length < 4) continue;
      let p = rawLine.slice(3).trim();
      const arrow = p.indexOf(' -> ');
      if (arrow >= 0) p = p.slice(arrow + 4).trim();
      if (p.startsWith('"') && p.endsWith('"')) p = p.slice(1, -1);
      addLine(p);
    }
  } catch { /* ignore */ }
  return [...files];
}

function extractSlugs(files, extraSlugs) {
  const slugs = new Set(extraSlugs);
  for (const f of files) {
    let m = /^js\/quiz\/modules\/([^/]+)\.js$/.exec(f);
    if (m) slugs.add(m[1]);
    m = /^js\/quiz\/guides\/([^/]+)\//.exec(f);
    if (m) slugs.add(m[1]);
    m = /^images\/quiz\/([^/]+)\//.exec(f);
    if (m) slugs.add(m[1]);
  }
  return [...slugs];
}

function loadManifest() {
  const w = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/quiz/manifest.js'), 'utf8'), w);
  return {
    manifest: w.window.QUIZ_MANIFEST || [],
    guides: w.window.QUIZ_GUIDES || [],
  };
}

async function runTargetedBrowser(slugs) {
  const { manifest, guides } = loadManifest();
  const checks = [
    {
      label: 'quiz.html',
      url: 'quiz.html',
      ready: (p) => p.waitForFunction(
        () => document.querySelectorAll('.hub-act[data-kind="module"]').length > 0
          && document.querySelectorAll('.hub-act[data-kind="guide"]').length > 0,
        null, { timeout: 12000 },
      ),
    },
    {
      label: 'search.html',
      url: 'search.html',
      ready: (p) => p.waitForFunction(
        () => document.documentElement.getAttribute('data-search') === 'ready',
        null, { timeout: 12000 },
      ),
    },
  ];

  for (const slug of slugs) {
    if (manifest.some((m) => m.slug === slug)) {
      checks.push({
        label: `quiz-study.html?m=${slug}`,
        url: `quiz-study.html?m=${slug}`,
        ready: (p) => p.waitForFunction(
          () => document.querySelector('#root') && document.querySelector('#root').innerText.trim().length > 0,
          null, { timeout: 12000 },
        ),
      });
    }
    const g = guides.find((x) => x.slug === slug);
    if (g) {
      checks.push({
        label: `quiz-learn.html?g=${slug}`,
        url: `quiz-learn.html?g=${slug}`,
        ready: (p) => p.waitForFunction(
          () => document.querySelector('.lr-chapter .lr-card, .lr-chapter .lr-sec, .lr-chapter .lr-how')
            && document.querySelectorAll('.lr-nav').length > 0,
          null, { timeout: 12000 },
        ),
      });
      const ch1 = (g.chapters || []).find((c) => c.id !== 'start');
      if (ch1) {
        checks.push({
          label: `quiz-learn.html?g=${slug}&c=${ch1.id}`,
          url: `quiz-learn.html?g=${slug}&c=${ch1.id}`,
          ready: (p) => p.waitForFunction(
            () => document.querySelectorAll('.lr-chapter .lr-sec').length > 0,
            null, { timeout: 12000 },
          ),
        });
      }
    }
  }

  const server = await startServer();
  const browser = await launchBrowser();
  const outcomes = new Array(checks.length);
  let nextIdx = 0;

  const runCheck = async (idx) => {
    const spec = checks[idx];
    const context = await browser.newContext();
    const page = await context.newPage();
    const errors = collectErrors(page);
    let ok = true;
    let reason = '';
    try {
      await page.goto(server.origin + '/' + spec.url, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await spec.ready(page);
      await page.evaluate(() => new Promise((r) => setTimeout(r, 50)));
      if (errors.length) {
        ok = false;
        reason = errors.slice(0, 3).map((e) => `${e.type}: ${e.text}`).join(' | ');
      }
    } catch (e) {
      ok = false;
      reason = (e.message || String(e)).split('\n')[0];
      if (errors.length) reason += ` [+console: ${errors[0].text}]`;
    } finally {
      await context.close();
    }
    outcomes[idx] = { label: spec.label, ok, reason };
  };

  try {
    const CONCURRENCY = 4;
    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, checks.length) }, async () => {
      while (nextIdx < checks.length) {
        const i = nextIdx++;
        await runCheck(i);
      }
    }));
  } finally {
    await browser.close();
    await server.close();
  }

  let failed = 0;
  console.log('\n=== Targeted browser checks ===');
  for (const o of outcomes) {
    if (!o.ok) failed++;
    console.log(`  ${o.ok ? 'PASS' : 'FAIL'}  ${o.label}${o.reason ? '  — ' + o.reason : ''}`);
  }
  const total = outcomes.length;
  const passed = total - failed;
  console.log(`\n${failed ? 'FAILED' : 'OK'} — ${passed}/${total} targeted pages passed.`);
  return { passed, total, failed };
}

async function main() {
  const totalStart = Date.now();

  try {
    if (!fs.existsSync(path.join(ROOT, '.git/hooks/commit-msg'))) {
      installHooks({ quiet: true });
    }
  } catch { /* ignore if not inside a git repo */ }

  /* Step 1: static checks in parallel */
  console.log('=== Step 1: static checks ===');
  const staticScripts = [
    ['check-data', 'tools/check-data.mjs'],
    ['test-hypocalcemia', 'tools/test-hypocalcemia.mjs'],
    ['lint-quiz', 'tools/lint-quiz.mjs'],
    ['lint-quiz-guide', 'tools/lint-quiz-guide.mjs'],
    ['feedback-worker', 'tools/feedback-worker/test-worker.mjs'],
    ['quiz-update', 'tools/quiz-update.mjs', '--check'],
  ];
  const staticResults = await Promise.all(staticScripts.map((s) => runScript(...s)));
  let staticFailed = 0;
  for (const r of staticResults) {
    if (!r.ok) staticFailed++;
    console.log(`  ${r.ok ? 'PASS' : 'FAIL'}  ${r.label} (${fmtMs(r.ms)})${r.tail ? '  — ' + r.tail : ''}`);
  }
  if (staticFailed) {
    for (const r of staticResults) {
      if (r.ok) continue;
      console.error(`\n--- ${r.relPath} (exit ${r.code}) ---`);
      if (r.stdout.trim()) console.error(r.stdout.trimEnd());
      if (r.stderr.trim()) console.error(r.stderr.trimEnd());
    }
    process.exit(1);
  }

  if (wantFast) {
    console.log(`\nverify --fast OK (${fmtMs(Date.now() - totalStart)})`);
    process.exit(0);
  }

  /* Step 2: browser verification */
  const changedFiles = wantFull ? [] : getChangedFiles();
  const isContentOrDocOnly = !wantFull && (
    slugArgs.length > 0
    || changedFiles.length === 0
    || changedFiles.every((f) => CONTENT_OR_DOC_RE.test(f))
  );

  if (isContentOrDocOnly) {
    const isDocsOrEmpty = slugArgs.length === 0 && (
      changedFiles.length === 0
      || changedFiles.every((f) => DOC_ONLY_RE.test(f))
    );
    if (isDocsOrEmpty) {
      console.log(`\nverify --changed OK (docs/empty diff; skipped browser, ${fmtMs(Date.now() - totalStart)})`);
      process.exit(0);
    }
    const slugs = extractSlugs(changedFiles, slugArgs);
    const { failed } = await runTargetedBrowser(slugs);
    console.log(`\nverify (${slugArgs.length ? '--slug' : '--changed'}) ${failed ? 'FAILED' : 'OK'} (${fmtMs(Date.now() - totalStart)})`);
    process.exit(failed ? 1 : 0);
  }

  /* Full suite in one shared server + Chromium */
  console.log('\n=== Step 2: full browser suite ===');
  const server = await startServer();
  const browser = await launchBrowser();
  const suiteSummary = [];
  let totalFailed = 0;

  try {
    const runSuite = async (name, fn) => {
      const t0 = Date.now();
      const res = await fn({ browser, base: server.origin });
      const ms = Date.now() - t0;
      suiteSummary.push({ name, ...res, ms });
      totalFailed += res.failed || 0;
    };

    await runSuite('smoke-pages', runSmoke);
    await runSuite('test-quiz-engine', runEngineTests);
    await runSuite('test-quiz-learn', runLearnTests);

    const feedbackTestPath = path.join(ROOT, 'tools/test-quiz-feedback.mjs');
    if (fs.existsSync(feedbackTestPath)) {
      const mod = await import('./test-quiz-feedback.mjs');
      if (typeof mod.runFeedbackTests === 'function') {
        await runSuite('test-quiz-feedback', mod.runFeedbackTests);
      }
    }
  } finally {
    await browser.close();
    await server.close();
  }

  console.log('\n=== Summary ===');
  for (const s of suiteSummary) {
    console.log(`  ${s.failed ? 'FAIL' : 'PASS'}  ${s.name}: ${s.passed}/${s.total} (${fmtMs(s.ms)})`);
  }
  console.log(`\nTotal: ${fmtMs(Date.now() - totalStart)}`);
  process.exit(totalFailed ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
