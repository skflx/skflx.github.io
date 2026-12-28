#!/usr/bin/env node
/* =============================================================
   test-quiz-learn.mjs — behavior tests for the Interactive learning
   viewer (quiz-learn.html + js/quiz/learn.js) and its hub segment.

   Drives the AR · CRS · AERD guide in headless Chromium. Pins:
     - storage: quiz:learn:<slug>:<reviewer> = { v:1, done:{'<chapter>/<section>':1},
       checks:{'<chapter>/<section>:<id>': grade 0-3}, practice:{'<module>:<item>':{a|g, ok}},
       ui:{mode:'scroll'|'step', core:bool, last:<view>} }
     - predict-then-reveal: the typed answer is echoed back and never stored
     - the checkers evaluate their declared rules
     - module questions render inline by reference and lock on the first answer
     - drill links carry the module and concept, with a live count
     - step / scroll, core-only, deep links, flashcards and the pearl wall
     - untrusted input (?g=, ?c=, the hash) is only ever matched against known ids
     - the hub shows the guide card and its progress
     - unlisted: true entries get no hub card and no hub count, yet still open at their own URL
     - lexicon terms (js/quiz/terms.js) are marked; hover, focus and tap show the full name
     - anatomy blocks (hotspot, layers, neighbors, sequence) on a route-served fixture guide
       (fx-anat); nothing is written into the repo (plans/2026-11-02-ear-anatomy-guide.md 4.2.6)

   Usage:  node tools/test-quiz-learn.mjs [--base <url>] [--headed]
   Exits nonzero on any failed case.
   ============================================================= */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer, launchBrowser, collectErrors, ROOT } from './smoke-lib.mjs';

const REVIEWER = 'smoke';
const SLUG = 'ar-crs-aerd';
const KEY = `quiz:learn:${SLUG}:${REVIEWER}`;
const ls = (page, key) => page.evaluate((k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, key);

async function open(browser, base, url, seed) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await context.addInitScript(`try{localStorage.setItem('quiz:reviewer','${REVIEWER}');}catch(e){}`);
  if (seed) await context.addInitScript(seed);
  const page = await context.newPage();
  const errors = collectErrors(page);
  await page.goto(base + '/' + url, { waitUntil: 'domcontentloaded' });
  return { context, page, errors };
}
const chapterReady = (page) => page.waitForFunction(() => document.querySelector('.lr-chapter .lr-sec, .lr-chapter .lr-card, .lr-chapter .lr-how'), null, { timeout: 12000 });

/* ---- fixture for section 10: a route-served guide; nothing is written into the repo ---- */
const FX_SLUG = 'fx-anat';
const FX_KEY = `quiz:learn:${FX_SLUG}:${REVIEWER}`;
const GLOSS = (() => {
  const win = {};
  new Function('window', fs.readFileSync(path.join(ROOT, 'js/quiz/glossary.js'), 'utf8'))(win);
  return win.QUIZ_ANATOMY.glossary;
})();
const NAME = (g) => GLOSS[g].name;
const NAME_TO_G = Object.fromEntries(Object.keys(GLOSS).map((g) => [GLOSS[g].name, g]));
const gradeFrom3 = (right) => (right === 3 ? 3 : right / 3 >= 0.75 ? 2 : right / 3 >= 0.5 ? 1 : 0);
const svgWrap = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120">${inner}</svg>`;
const region = (g, x, y) => `<g data-g="${g}"><rect x="${x}" y="${y}" width="50" height="40" fill="#b9c4d8" stroke="#333"/></g>`;
const FX_SVGS = {
  'hs1.svg': svgWrap(region('antrum', 10, 10) + region('tegmen', 75, 10) + region('aditus', 140, 10) + '<text data-label="lbl" x="10" y="110" font-size="10">labels</text>'),
  'hs2.svg': svgWrap(region('lscc', 10, 10) + region('mcfdura', 75, 10) + region('tegment', 140, 10)),
  'evil.svg': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120" onload="window.__pwned=1">'
    + '<script>window.__pwned=1</script><foreignObject width="10" height="10"><div xmlns="http://www.w3.org/1999/xhtml">x</div></foreignObject>'
    + '<g data-g="antrum" onclick="window.__pwned=1"><rect x="10" y="10" width="50" height="40" fill="#b9c4d8"/></g>'
    + region('tegmen', 75, 10) + region('aditus', 140, 10)
    + '<style>.lr-chapter{letter-spacing:7px !important}</style>'
    + '<set attributeName="href" to="javascript:window.__pwned=1"/><animate attributeName="href" to="javascript:window.__pwned=1"/>'
    + '<animateTransform attributeName="transform" type="rotate" to="45"/></svg>',
  'base.svg': svgWrap('<rect x="5" y="5" width="190" height="110" fill="#eee"/>'),
  'l0.svg': svgWrap('<rect x="20" y="20" width="60" height="60" fill="#c33" opacity="0.6"/>'),
  'l1.svg': svgWrap('<rect x="120" y="20" width="60" height="60" fill="#36c" opacity="0.6"/>'),
};
const SEQ_ITEMS = ['CN VIII', 'Ventral cochlear nucleus', 'Superior olivary complex (both sides)', 'Facial motor nucleus', 'Stapedius'];
const LAYERS = [{ id: 'l0', label: 'Layer zero', src: 'images/quiz/fx-anat/l0.svg' }, { id: 'l1', label: 'Layer one', src: 'images/quiz/fx-anat/l1.svg' }];
const hs = (id, frames, extra) => ({ t: 'hotspot', id, alt: 'Fixture ear figure', label: 'Fixture hotspot', modes: ['explore', 'find'], frames, ...extra });
const FX_SECTIONS = [
  { id: 'hs-s1', n: '1', title: 'Hotspot: explore and find', ref: ['Otology/Note Alpha & Beta', 'Otology/Second Note'], blocks: [hs('hs1', [{ src: 'images/quiz/fx-anat/hs1.svg', cap: 'Frame one', regions: [{ g: 'antrum' }, { g: 'tegmen' }, { g: 'aditus' }] }])] },
  { id: 'hs-s2', n: '2', title: 'Hotspot: two frames', ref: ['Otology/Note Alpha & Beta'], blocks: [hs('hs2', [
    { src: 'images/quiz/fx-anat/hs1.svg', cap: 'Frame one cap', regions: [{ g: 'antrum' }, { g: 'tegmen' }, { g: 'aditus' }] },
    { src: 'images/quiz/fx-anat/hs2.svg', cap: 'Frame two cap', regions: [{ g: 'lscc' }, { g: 'mcfdura' }, { g: 'tegment' }] },
  ])] },
  { id: 'hs-s3', n: '3', title: 'Hotspot: scrubbed SVG', blocks: [hs('hs3', [{ src: 'images/quiz/fx-anat/evil.svg', cap: 'Hostile', regions: [{ g: 'antrum' }, { g: 'tegmen' }, { g: 'aditus' }] }])] },
  { id: 'hs-s4', n: '4', title: 'Hotspot: degrade', blocks: [hs('hs4', [{ src: 'images/quiz/fx-anat/missing.svg', cap: 'Degrade cap', regions: [{ g: 'antrum' }, { g: 'tegmen' }, { g: 'aditus' }] }], { alt: 'Degrade fallback alt' })] },
  { id: 'lay-s', n: '5', title: 'Layers', blocks: [
    { t: 'layers', id: 'lay1', alt: 'Layers base', base: 'images/quiz/fx-anat/base.svg', mode: 'toggle', layers: LAYERS, on: [], cap: 'Toggle cap' },
    { t: 'layers', id: 'lay2', alt: 'Layers base', base: 'images/quiz/fx-anat/base.svg', mode: 'step', cumulative: false, layers: LAYERS },
    { t: 'layers', id: 'lay3', alt: 'Layers base', base: 'images/quiz/fx-anat/base.svg', mode: 'step', cumulative: true, layers: LAYERS },
  ] },
  { id: 'ch-s', n: '5b', title: 'Chooser', blocks: [
    { t: 'chooser', id: 'ch1', title: 'Pick a repair', src: 'Fixture',
      axes: [{ k: 'site', label: 'Site', opts: [{ v: 'tip', x: 'Tip' }, { v: 'ala', x: 'Ala' }] }, { k: 'size', label: 'Size', opts: [{ v: 's', x: 'Small' }, { v: 'l', x: 'Large' }] }],
      rows: [
        { when: { site: ['tip'] }, h: 'Tip row', items: ['first'] },
        { when: { site: ['ala'] }, h: 'Ala row', items: ['second'] },
        { when: { size: ['l'] }, extra: true, tone: 'no', h: 'Large caution', items: ['third'] },
      ] },
  ] },
  { id: 'nb-s', n: '6', title: 'Neighbors', blocks: [{ t: 'neighbors', id: 'nb1', g: 'antrum', label: 'Neighbours of the antrum' }] },
  { id: 'sq-s', n: '7', title: 'Sequence', blocks: [
    { t: 'sequence', id: 'sq1', q: 'Order the stapedial reflex arc.', items: SEQ_ITEMS },
    { t: 'sequence', id: 'sq2', q: 'Second arc, left as shuffled.', items: ['A one', 'B two', 'C three'] },
  ] },
  { id: 'tl-s', n: '8', title: 'Tally', blocks: [
    { t: 'check', id: 'tc1', q: 'Predict the answer.', a: 'The answer.' },
    { t: 'neighbors', id: 'tn1', g: 'antrum' },
    { t: 'sequence', id: 'tq1', q: 'Order these.', items: ['A one', 'B two', 'C three'] },
  ] },
  { id: 'hs-s5', n: '9', title: 'Hotspot: two frames, graded by the lower', blocks: [hs('hs5', [
    { src: 'images/quiz/fx-anat/hs1.svg', cap: 'Lower frame', regions: [{ g: 'antrum' }, { g: 'tegmen' }, { g: 'aditus' }] },
    { src: 'images/quiz/fx-anat/hs2.svg', cap: 'Higher frame', regions: [{ g: 'lscc' }, { g: 'mcfdura' }, { g: 'tegment' }] },
  ])] },
  { id: 'dg-s', n: '10', title: 'A degraded figure does not block Ready to mark done', blocks: [
    { t: 'check', id: 'dc1', q: 'Predict the answer.', a: 'The answer.' },
    hs('dg1', [{ src: 'images/quiz/fx-anat/absent.svg', cap: 'Gone. [[src|Fixture source]]', regions: [{ g: 'antrum' }, { g: 'tegmen' }, { g: 'aditus' }] }]),
  ] },
];
const FX_CHAPTER = { id: 'anat', kicker: 'Fixture', title: 'Anatomy blocks fixture', lede: 'Served by route interception.', sections: FX_SECTIONS };
const FX_GUIDE = {
  slug: FX_SLUG, title: 'Fixture anatomy', kicker: 'Fixture', subspecialty: 'fundamentals', accent: '#2445B0', desc: 'Test fixture.',
  chapters: [{ id: 'anat', short: 'Fixture', min: 5, sections: FX_SECTIONS.length, data: 'js/quiz/guides/fx-anat/anat.js' }],
};

/* opts.live sets QUIZ_SKOTO.live (left as the real manifest has it when omitted);
   opts.noRefs serves the fixture chapter with every section ref removed. */
async function openFx(browser, base, url, opts = {}) {
  const chapter = opts.noRefs
    ? { ...FX_CHAPTER, sections: FX_SECTIONS.map(({ ref, ...s }) => s) }
    : FX_CHAPTER;
  const setLive = opts.live === undefined ? '' : `window.QUIZ_SKOTO.live = ${!!opts.live};`;
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await context.addInitScript(`try{localStorage.setItem('quiz:reviewer','${REVIEWER}');}catch(e){}`);
  await context.route(/\/js\/quiz\/manifest\.js(\?.*)?$/, async (route) => {
    const res = await route.fetch();
    const body = (await res.text()) + `\nwindow.QUIZ_GUIDES.push(${JSON.stringify(FX_GUIDE)});${setLive}`;
    await route.fulfill({ status: 200, contentType: 'application/javascript', body });
  });
  await context.route(/\/js\/quiz\/guides\/fx-anat\/anat\.js(\?.*)?$/, (route) => route.fulfill({
    status: 200, contentType: 'application/javascript', body: `window.__QUIZ_CHAPTER = ${JSON.stringify(chapter)};`,
  }));
  await context.route(/\/images\/quiz\/fx-anat\/[^/?]+(\?.*)?$/, (route) => {
    const name = decodeURIComponent(new URL(route.request().url()).pathname.split('/').pop());
    const svg = FX_SVGS[name];
    if (!svg) return route.fulfill({ status: 404, contentType: 'text/plain', body: 'not found' });
    return route.fulfill({ status: 200, contentType: 'image/svg+xml', body: svg });
  });
  const page = await context.newPage();
  const errors = collectErrors(page);
  await page.goto(base + '/' + url, { waitUntil: 'domcontentloaded' });
  return { context, page, errors };
}
const dlRow = (page, sec, label) => page.evaluate(([s, l]) => {
  const dl = document.querySelector(`#${s} .lr-hs-nbs`);
  const dt = dl && [...dl.querySelectorAll('dt')].find((t) => t.textContent === l);
  if (!dt) return null;
  const dd = dt.nextElementSibling;
  return { buttons: [...dd.querySelectorAll('button')].map((b) => b.textContent), text: dd.textContent };
}, [sec, label]);
const seqTexts = (page, i) => page.evaluate((n) => [...document.querySelectorAll('#sq-s .lr-seq')[n].querySelectorAll('.lr-seq-row .lr-seq-text')].map((e) => e.textContent), i);
const gradeOf = (rec, k) => (rec && rec.checks ? rec.checks[k] : undefined);

export async function runLearnTests({ browser, base, headed = false } = {}) {
  let ownServer = null;
  let ownBrowser = null;
  if (!base) { ownServer = await startServer(); base = ownServer.origin; }
  if (!browser) { ownBrowser = await launchBrowser({ headed }); browser = ownBrowser; }

  const cases = [
    /* ---- 1: chapter renders; predict-then-reveal; grade; done; persistence ---- */
    async (check) => {
      const { context, page, errors } = await open(browser, base, `quiz-learn.html?g=${SLUG}&c=science`);
      try {
        await chapterReady(page);
        const n = await page.$$eval('.lr-chapter .lr-sec', (e) => e.length);
        const rail = await page.$$eval('.lr-nav', (e) => e.length);
        check('1a: science chapter renders its 10 sections', n === 10, `sections=${n}`);
        check('1b: rail lists 11 chapters plus flashcards and pearls', rail === 13, `rail=${rail}`);
        check('1c: the 30-second summary renders with inline bold as <strong>', await page.$eval('.lr-tldr strong', (e) => e.textContent.length > 0));
        check('1d: no raw ** or [[ ]] markup reaches the page', await page.evaluate(() => !/\*\*|\[\[|\]\]/.test(document.querySelector('.lr-chapter').textContent)));

        await page.fill('#sci-1 .lr-q-input', 'my private guess');
        await page.click('#sci-1 .lr-reveal');
        check('1e: reveal echoes the typed answer and shows the model answer', await page.$eval('#sci-1 .lr-q-answer', (e) => !e.hidden && /my private guess/.test(e.textContent) && /Model answer/.test(e.textContent)));
        await page.keyboard.press('4');                                 // "Knew it cold"
        await page.waitForTimeout(200);
        let rec = await ls(page, KEY);
        check('1f: key 4 grades the prompt (stored as 3)', rec && rec.checks && rec.checks['science/sci-1:c1'] === 3, JSON.stringify(rec && rec.checks));
        check('1g: the typed answer is never stored', !JSON.stringify(rec).includes('my private guess'));
        check('1h: the section hint counts graded prompts', await page.$eval('#sci-1 .lr-hint', (e) => /1 of 2 prompts graded/.test(e.textContent)));

        await page.click('#sci-1 .lr-mark');
        rec = await ls(page, KEY);
        check('1i: Mark section done is stored', rec.done['science/sci-1'] === 1, JSON.stringify(rec.done));
        check('1j: the rail and the section dot reflect it', await page.evaluate(() => /10%/.test(document.querySelector('.lr-nav[data-view="science"] .lr-nav-pct').textContent) && document.querySelector('.lr-dot[data-sec="sci-1"]').classList.contains('is-done')));
        await page.reload({ waitUntil: 'domcontentloaded' });
        await chapterReady(page);
        check('1k: progress survives a reload', await page.evaluate(() => document.querySelector('#sci-1 .lr-mark').getAttribute('aria-pressed') === 'true' && document.querySelector('#sci-1 .lr-q').classList.contains('is-graded')));
        // A second tab marks sci-2; this (older) tab then marks sci-3: both must persist.
        const tab2 = await context.newPage();
        await tab2.goto(base + `/quiz-learn.html?g=${SLUG}&c=science`, { waitUntil: 'domcontentloaded' });
        await chapterReady(tab2);
        await tab2.click('#sci-2 .lr-mark');
        await page.waitForTimeout(300);
        await page.click('#sci-3 .lr-mark');
        const both = (await ls(page, KEY)).done;
        check('1k2: sections marked in two tabs both persist', both['science/sci-1'] === 1 && both['science/sci-2'] === 1 && both['science/sci-3'] === 1, JSON.stringify(both));
        await tab2.close();
        await page.waitForFunction(() => [...document.querySelectorAll('#sci-1 .lr-drill-link')].every((l) => /\(\d+\)$/.test(l.textContent)), null, { timeout: 12000 });
        check('1l: drill links from two different modules both load (each module in its own frame)', (await page.$$eval('#sci-1 .lr-drill-link', (e) => e.length)) === 2);
        await page.goto(base + '/quiz.html', { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('.hub-act[data-kind="guide"]', { state: 'attached', timeout: 8000 });
        const resume = await page.$eval('#resume', (e) => ({ hidden: e.hidden, href: e.getAttribute('href') }));
        check('1n: hub Resume banner shows the guide after marking a section done', !resume.hidden && resume.href && resume.href.startsWith(`quiz-learn.html?g=${SLUG}`), JSON.stringify(resume));
        check('1m: no console errors', errors.length === 0, JSON.stringify(errors.slice(0, 2)));
      } finally { await context.close(); }
    },

    /* ---- 2: core-only and step mode, both persisted ---- */
    async (check) => {
      const { context, page } = await open(browser, base, `quiz-learn.html?g=${SLUG}&c=science`);
      try {
        await chapterReady(page);
        const vis = () => page.$$eval('.lr-deep--go', (els) => els.filter((e) => getComputedStyle(e).display !== 'none').length);
        const before = await vis();
        await page.click('.lr-core');
        const after = await vis();
        check('2a: Core only hides every "Go deeper" block', before > 0 && after === 0, `before=${before} after=${after}`);
        check('2b: the choice persists', (await ls(page, KEY)).ui.core === true);

        await page.click('.lr-mode[data-mode="step"]');
        await page.waitForTimeout(150);
        const shown = () => page.$$eval('.lr-chapter .lr-sec', (e) => e.filter((s) => getComputedStyle(s).display !== 'none').map((s) => s.id));
        check('2c: Step shows exactly one section', (await shown()).join() === 'sci-1', (await shown()).join());
        await page.click('.lr-stepbar [data-step="1"]');
        check('2d: Next advances one section', (await shown()).join() === 'sci-2', (await shown()).join());
        check('2d2: later steps drop the 30-second version and name the section by its number', await page.evaluate(() =>
            getComputedStyle(document.querySelector('.lr-tldr')).display === 'none'
            && /^1\.2 · /.test(document.querySelector('.lr-where').textContent)
            && document.querySelector('.lr-dot[aria-current="step"]').dataset.sec === 'sci-2'));
        check('2d3: the step bar is not sticky over the text', await page.$eval('.lr-stepbar', (e) => getComputedStyle(e).position === 'static'));
        await page.click('#sci-2 .lr-mark');
        check('2d4: marking a section done stays on it', (await shown()).join() === 'sci-2', (await shown()).join());
        await page.click('#sci-2 .lr-mark');
        await page.keyboard.press('ArrowRight');
        check('2e: the arrow key advances too', (await shown()).join() === 'sci-3', (await shown()).join());
        await page.keyboard.press('ArrowLeft');
        check('2f: and goes back', (await shown()).join() === 'sci-2', (await shown()).join());
        check('2g: mode persists', (await ls(page, KEY)).ui.mode === 'step');
        await page.click('.lr-mode[data-mode="scroll"]');
        check('2h: Scroll shows every section again', (await shown()).length === 10);
      } finally { await context.close(); }
    },

    /* ---- 3: checkers evaluate their rules (part A: ars + crs) ---- */
    async (check) => {
      const { context, page } = await open(browser, base, `quiz-learn.html?g=${SLUG}&c=ars`);
      try {
        await chapterReady(page);
        const out = () => page.$eval('#rs-2 .lr-tool-out', (e) => e.textContent);
        check('3a: ABRS with none ticked advises against antibiotics', /0 of 5 present\. Fewer than 3/.test(await out()), await out());
        await page.check('#tool-abrs-0'); await page.check('#tool-abrs-2'); await page.check('#tool-abrs-4');
        check('3b: three criteria make ABRS likely', /3 of 5 present\. ABRS likely/.test(await out()), await out());
        await page.goto(base + `/quiz-learn.html?g=${SLUG}&c=crs`, { waitUntil: 'domcontentloaded' });
        await chapterReady(page);
        const essOut = () => page.$eval('#crs-5 .lr-tool-out', (e) => e.textContent);
        await page.check('#tool-ess-0'); await page.check('#tool-ess-1'); await page.check('#tool-ess-2');
        check('3c: ESS with three of four reads "1 criterion missing" (singular)', /^1 criterion missing/.test(await essOut()), await essOut());
        await page.check('#tool-ess-3');
        check('3d: all four make ESS appropriate', /appropriate option/.test(await essOut()), await essOut());
      } finally { await context.close(); }
    },

    /* ---- 3: checkers evaluate their rules (part B: biologics) ---- */
    async (check) => {
      const { context, page } = await open(browser, base, `quiz-learn.html?g=${SLUG}&c=biologics`);
      try {
        await chapterReady(page);
        const bio = () => page.$eval('#bi-3 .lr-tool:nth-of-type(1) .lr-tool-out', (e) => e.textContent).catch(() => '');
        const tools = await page.$$eval('#bi-3 .lr-tool', (e) => e.length);
        check('3e: biologics chapter has both the eligibility and response tools', tools === 2, `tools=${tools}`);
        const outs = () => page.$$eval('#bi-3 .lr-tool-out', (e) => e.map((x) => x.textContent));
        await page.check('#tool-bio-0'); await page.check('#tool-bio-1'); await page.check('#tool-bio-2');
        check('3f: three criteria without the prerequisite is not eligible', /Prerequisite missing/.test((await outs())[0]), (await outs())[0]);
        await page.check('#tool-bio-pre');
        check('3g: with the prerequisite, three criteria are indicated', /indicated per EPOS 2020/.test((await outs())[0]), (await outs())[0]);
        for (let i = 0; i < 3; i++) await page.check(`#tool-resp-${i}`);
        check('3h: three response domains grade as moderate', /Moderate response \(3\/5\)/.test((await outs())[1]), (await outs())[1]);
        void bio;
      } finally { await context.close(); }
    },

    /* ---- 4: module questions inline, drill links ---- */
    async (check) => {
      const { context, page, errors } = await open(browser, base, `quiz-learn.html?g=${SLUG}&c=ars`);
      try {
        await chapterReady(page);
        await page.waitForSelector('#rs-4 .lr-item .lr-reveal', { timeout: 10000 });
        check('4a: module questions load into the section by reference', (await page.$$eval('#rs-4 .lr-item', (e) => e.length)) === 2);
        await page.click('#rs-4 .lr-item:first-of-type .lr-reveal');
        check('4b: Show the choices opens the radiogroup', await page.$eval('#rs-4 .lr-item .lr-options', (e) => !e.hidden && e.querySelectorAll('button').length === 4));
        await page.click('#rs-4 .lr-item .lr-option:nth-child(2)');       // a deliberate wrong pick (correct is stage 3)
        await page.waitForTimeout(150);
        const state = await page.$eval('#rs-4 .lr-item', (e) => ({
          locked: [...e.querySelectorAll('.lr-option')].every((b) => b.disabled),
          right: e.querySelectorAll('.lr-option.is-right').length, wrong: e.querySelectorAll('.lr-option.is-wrong').length,
          verdict: e.querySelector('.lr-verdict').textContent,
        }));
        check('4c: the answer locks and marks right and wrong', state.locked && state.right === 1 && state.wrong === 1 && /Not quite/.test(state.verdict), JSON.stringify(state));
        const rec = await ls(page, KEY);
        check('4d: the attempt is stored under the module reference', rec.practice['crs-ars:q8'] && rec.practice['crs-ars:q8'].a === 'b' && rec.practice['crs-ars:q8'].ok === false, JSON.stringify(rec.practice));
        const modRec = await ls(page, `quiz:progress:crs-ars:${REVIEWER}`);
        check('4e: the module\'s own progress is untouched', modRec === null);
        const links = await page.$$eval('#rs-4 .lr-drill-link', (a) => a.map((x) => ({ href: x.getAttribute('href'), t: x.textContent })));
        check('4f: drill links point at the module and concept', links.some((l) => l.href === 'quiz-study.html?m=crs-ars&c=chandler'), JSON.stringify(links));
        check('4g: drill links show a live question count', links.every((l) => /\(\d+\)$/.test(l.t)), JSON.stringify(links));
        await page.reload({ waitUntil: 'domcontentloaded' });
        await chapterReady(page);
        await page.waitForSelector('#rs-4 .lr-item .lr-option', { timeout: 10000 });
        check('4h: a locked answer restores locked after reload', await page.$eval('#rs-4 .lr-item', (e) => [...e.querySelectorAll('.lr-option')].every((b) => b.disabled) && !!e.querySelector('.lr-verdict')));
        check('4i: no console errors', errors.length === 0, JSON.stringify(errors.slice(0, 2)));
      } finally { await context.close(); }
    },

    /* ---- 5: deep links ---- */
    async (check) => {
      {
        const { context, page } = await open(browser, base, `quiz-learn.html?g=${SLUG}&c=aerd#ae-3`);
        try {
          await chapterReady(page);
          await page.waitForTimeout(900);
          const top = await page.$eval('#ae-3', (e) => e.getBoundingClientRect().top);
          check('5a: a section deep link scrolls to the section', top < 200 && top > -50, `top=${top}`);
        } finally { await context.close(); }
      }
      {
        const s = await open(browser, base, `quiz-learn.html?g=${SLUG}&c=aerd#ae-3`, `try{localStorage.setItem('${KEY}',JSON.stringify({v:1,ui:{mode:'step'}}));}catch(e){}`);
        try {
          await chapterReady(s.page);
          await s.page.waitForTimeout(300);
          const shown = await s.page.$$eval('.lr-chapter .lr-sec', (e) => e.filter((x) => getComputedStyle(x).display !== 'none').map((x) => x.id));
          check('5b: in Step mode a deep link opens that section', shown.join() === 'ae-3', shown.join());
        } finally { await s.context.close(); }
      }
    },

    /* ---- 6: flashcards and pearls ---- */
    async (check) => {
      const { context, page, errors } = await open(browser, base, `quiz-learn.html?g=${SLUG}&c=deck`);
      try {
        await page.waitForSelector('.lr-deck .lr-q', { timeout: 20000 });
        const label = await page.$eval('.lr-stage .lr-label', (e) => e.textContent);
        check('6a: the deck loads every chapter\'s prompts', /\/ 82$/.test(label), label);
        await page.click('.lr-stage .lr-reveal');
        await page.keyboard.press('3');
        await page.waitForTimeout(200);
        const rec = await ls(page, KEY);
        check('6b: grading a card writes the same record as the section prompt', rec && Object.keys(rec.checks).length === 1 && Object.values(rec.checks)[0] === 2, JSON.stringify(rec && rec.checks));
        await page.click('.lr-seg .lr-chipbtn:nth-child(3)');             // Weak
        check('6c: the Weak filter holds nothing above "partially"', await page.$eval('.lr-stage', (e) => /No weak cards/.test(e.textContent)));
        await page.goto(base + `/quiz-learn.html?g=${SLUG}&c=pearls`, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('.lr-pearls .lr-pearl', { timeout: 20000 });
        check('6d: the pearl wall collects pearls from every chapter', (await page.$$eval('.lr-pearl', (e) => e.length)) >= 14);
        check('6e: no console errors', errors.length === 0, JSON.stringify(errors.slice(0, 2)));
      } finally { await context.close(); }
    },

    /* ---- 7: untrusted input ---- */
    async (check) => {
      const payload = encodeURIComponent('<img src=x id=pwn onerror=window.__pwned=1>');
      {
        const a = await open(browser, base, `quiz-learn.html?g=${payload}`);
        try {
          await a.page.waitForSelector('.ok-notice', { timeout: 8000 });
          check('7a: an unknown ?g= is shown as text, never markup', await a.page.evaluate(() => !document.getElementById('pwn') && !window.__pwned && /<img/.test(document.querySelector('.ok-notice').textContent)));
        } finally { await a.context.close(); }
      }
      {
        const b = await open(browser, base, `quiz-learn.html?g=${SLUG}&c=${payload}#${payload}`);
        try {
          await chapterReady(b.page);
          await b.page.waitForTimeout(300);
          check('7b: a hostile ?c= and hash fall back safely', await b.page.evaluate(() => !document.getElementById('pwn') && !window.__pwned && document.querySelector('.lr-nav[aria-current="page"]').dataset.view === 'start'));
        } finally { await b.context.close(); }
      }
    },

    /* ---- 8: hub ---- */
    async (check) => {
      const seed = `try{localStorage.setItem('${KEY}',JSON.stringify({v:1,done:{'science/sci-1':1,'science/sci-2':1}}));}catch(e){}`;
      const { context, page, errors } = await open(browser, base, 'quiz.html', seed);
      try {
        await page.waitForSelector('.hub-act[data-kind="guide"]', { state: 'attached', timeout: 8000 });
        const row = (sel) => page.$eval(sel, (e) => e.closest('.hub-topic').textContent);
        const t = await row('.hub-act[data-kind="guide"][href*="ar-crs-aerd"]');
        const g = await page.$eval('.hub-act[data-kind="guide"][href*="ar-crs-aerd"]', (e) => ({ text: e.textContent, title: e.title }));
        const dr = await page.$$eval('.hub-topic .module-draft', (e) => e.map((x) => x.textContent));
        check('8-draft: draft topics carry a Draft badge, the finished guide none', dr.length >= 1 && !/Draft/.test(t), JSON.stringify(dr));
        check('8a: the guide is one topic row with its three rhinology modules', /Allergic Rhinitis, CRS & AERD/.test(t) && /10 chapters/.test(g.title)
          && (await page.$$eval('.hub-act[data-kind="guide"][href*="ar-crs-aerd"]', (e) => e[0].closest('.hub-topic').querySelectorAll('.hub-act[data-kind="module"]').length)) === 3, t.slice(0, 120));
        check('8b: its meter counts sections marked done', /2 \/ 54/.test(g.text) && /2 \/ 54 sections/.test(g.title), g.text);
        check('8c: the question modules are still listed', (await page.$$eval('.hub-act[data-kind="module"]', (e) => e.length)) >= 15);
        await page.fill('#hub-filter', 'parotid');
        const vis = await page.$$eval('.hub-topic', (rs) => rs.filter((r) => r.offsetParent !== null).map((r) => r.querySelector('.hub-topic-title a').textContent));
        check('8e: the filter shows only matching topics', vis.length >= 1 && vis.every((x) => /Salivary|Parotid/.test(x)), JSON.stringify(vis));
        await page.fill('#hub-filter', 'zzzz');
        check('8f: no match shows the empty note', !(await page.$eval('#hub-empty', (e) => e.hidden)));
        check('8d: no console errors', errors.length === 0, JSON.stringify(errors.slice(0, 2)));
      } finally { await context.close(); }
    },

    /* ---- 9: terms: every lexicon abbreviation is marked; hover, tap and keys show its full name ---- */
    ...[{ width: 1280, height: 900 }, { width: 390, height: 844, hasTouch: true, isMobile: true }].map((vp) => async (check) => {
      const tag = vp.isMobile ? 'phone' : 'desktop';
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, hasTouch: !!vp.hasTouch, isMobile: !!vp.isMobile });
      try {
        await context.addInitScript(`try{localStorage.setItem('quiz:reviewer','${REVIEWER}');}catch(e){}`);
        const page = await context.newPage();
        const errors = collectErrors(page);
        await page.goto(base + `/quiz-learn.html?g=${SLUG}&c=ars`, { waitUntil: 'domcontentloaded' });
        await chapterReady(page);
        const tip = () => page.$eval('#lr-tip', (e) => (e.hidden ? null : e.textContent));
        const unmarked = await page.evaluate(() => {
          const w = document.createTreeWalker(document.querySelector('.lr-chapter'), NodeFilter.SHOW_TEXT);
          const miss = [];
          for (let n; (n = w.nextNode());) {
            if (n.parentElement.closest('.lr-term, .lr-src, .lr-ev, a, button, summary, .lr-meta, .lr-kicker, .lr-sn, .lr-dots')) continue;
            window.QuizTerms.scan(n.data).hits.forEach((x) => miss.push(x.key));
          }
          return miss;
        });
        check(`9a (${tag}): every lexicon term in the chapter text is marked`, unmarked.length === 0 && (await page.$$eval('.lr-chapter .lr-term', (e) => e.length)) > 20, unmarked.slice(0, 5).join(', '));
        const sel = '#bi-3 .lr-tool-opt .lr-term';
        if (!vp.isMobile) {
          await page.hover('.lr-chapter .lr-term[data-term="ABRS"]');
          check('9b: hover shows the full name', /ABRS acute bacterial rhinosinusitis/.test(await tip() || ''), await tip());
          await page.mouse.move(5, 500);
          check('9c: moving away hides it', (await tip()) === null);
          await page.focus('.lr-chapter .lr-term[data-term="ARS"]');
          check('9d: focus shows it; the term is described by the tip', /acute rhinosinusitis/.test(await tip() || '') && await page.$eval('.lr-chapter .lr-term[data-term="ARS"]', (e) => e.getAttribute('aria-describedby') === 'lr-tip'));
          await page.keyboard.press('Escape');
          check('9e: Escape closes it', (await tip()) === null);
        } else {
          await page.tap('.lr-chapter .lr-term[data-term="ABRS"]');
          check('9b (phone): a tap pins the full name', /acute bacterial rhinosinusitis/.test(await tip() || ''), await tip());
          const box = await page.$eval('#lr-tip', (e) => { const r = e.getBoundingClientRect(); return [r.left, r.right]; });
          check('9c (phone): the tip stays inside the 16px gutters', box[0] >= 15 && box[1] <= 390 - 15, JSON.stringify(box));
          await page.tap('.lr-chapter .lr-p');
          check('9d (phone): a tap elsewhere closes it', (await tip()) === null);
        }
        await page.goto(base + `/quiz-learn.html?g=${SLUG}&c=biologics`, { waitUntil: 'domcontentloaded' });
        await chapterReady(page);
        const id = await page.$eval(sel, (e) => e.closest('label').querySelector('input').id).catch(() => null);
        if (id) await page.click(sel);
        check(`9f (${tag}): a term inside a checker label opens the tip without ticking the box`, id && !(await page.$eval('#' + id, (e) => e.checked)) && (await tip()) !== null, `checker term ${id}`);
        check(`9g (${tag}): no console errors`, errors.length === 0, JSON.stringify(errors.slice(0, 2)));
      } finally { await context.close(); }
    }),

    /* ---- 10: unlisted entries: no hub card or count, still reachable by URL ----
       The real manifest is served with two synthetic entries appended by a route
       (nothing is written into the repo). The probe guide reuses a real chapter file. */
    async (check) => {
      const UNL_GUIDE = 'unlisted-probe-guide';
      const UNL_MOD = 'unlisted-probe-module';
      const probe = [
        `window.QUIZ_GUIDES.push({ slug: '${UNL_GUIDE}', title: 'Unlisted probe guide', kicker: 'Probe', subspecialty: 'rhinology', accent: '#6E4A6B', desc: 'Probe.', unlisted: true,`,
        `  chapters: [{ id: 'start', short: 'Start here', data: 'js/quiz/guides/ar-crs-aerd/start.js' },`,
        `    { id: 'science', k: 1, short: 'Science', min: 5, sections: 10, data: 'js/quiz/guides/ar-crs-aerd/science.js' }] });`,
        `window.QUIZ_MANIFEST.push({ slug: '${UNL_MOD}', title: 'Unlisted probe module', kicker: 'Probe', subspecialty: 'rhinology', count: 62, accent: '#6E4A6B', desc: 'Probe.', data: 'js/quiz/modules/crs-ars.js', unlisted: true });`,
      ].join('\n');
      const routed = async (url, seed) => {
        const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
        await context.route((u) => u.pathname.endsWith('/js/quiz/manifest.js'), async (route) => {
          const r = await route.fetch();
          await route.fulfill({ response: r, body: (await r.text()) + '\n' + probe });
        });
        await context.addInitScript(`try{localStorage.setItem('quiz:reviewer','${REVIEWER}');}catch(e){}`);
        if (seed) await context.addInitScript(seed);
        const page = await context.newPage();
        const errors = collectErrors(page);
        await page.goto(base + '/' + url, { waitUntil: 'domcontentloaded' });
        return { context, page, errors };
      };
      const hub = await routed('quiz.html');
      try {
        await hub.page.waitForSelector('.hub-act[data-kind="guide"]', { state: 'attached', timeout: 8000 });
        await hub.page.waitForSelector('.hub-act[data-kind="module"]', { state: 'attached', timeout: 8000 });
        const hrefs = await hub.page.$$eval('a.hub-act[data-kind="guide"], a.hub-act[data-kind="module"]', (as) => as.map((a) => a.getAttribute('href')));
        check('10a: an unlisted guide and an unlisted module get no hub card', !hrefs.some((h) => h.includes(UNL_GUIDE) || h.includes(UNL_MOD)), JSON.stringify(hrefs));
        check('10b: listed guide and module still get their cards', hrefs.includes('quiz-learn.html?g=ar-crs-aerd') && hrefs.includes('quiz-study.html?m=crs-ars'), JSON.stringify(hrefs));
        const modCards = await hub.page.$$eval('a.hub-act[data-kind="module"]', (a) => a.length);
        const listedLen = await hub.page.evaluate(() => window.QUIZ_MANIFEST.filter((m) => !m.unlisted).length);
        check('10c: the module cards are exactly the listed modules', modCards === listedLen, `cards=${modCards} listed=${listedLen}`);
        check('10e: no console errors on the hub', hub.errors.length === 0, JSON.stringify(hub.errors.slice(0, 2)));
      } finally { await hub.context.close(); }

      const g = await routed(`quiz-learn.html?g=${UNL_GUIDE}&c=science`);
      try {
        await chapterReady(g.page);
        check('10f: the unlisted guide still boots at its own URL', (await g.page.$$eval('.lr-chapter .lr-sec', (e) => e.length)) === 10 && !(await g.page.$('.ok-notice')));
        check('10g: no console errors on the unlisted guide', g.errors.length === 0, JSON.stringify(g.errors.slice(0, 2)));
      } finally { await g.context.close(); }

      const m = await routed(`quiz-study.html?m=${UNL_MOD}`);
      try {
        await m.page.waitForTimeout(1500);
        check('10h: the unlisted module still opens at its own URL', (await m.page.title()).startsWith('Unlisted probe module') && !(await m.page.$('.ok-notice')), await m.page.title());
        check('10i: no console errors on the unlisted module', m.errors.length === 0, JSON.stringify(m.errors.slice(0, 2)));
      } finally { await m.context.close(); }
    },

    /* ---- 11: Wiki map link (plans/2026-11-04-skoto-links.md): present where the subspecialty has a map, absent where not, hidden when live is false ---- */
    async (check) => {
      const skLink = async (url, patch) => {
        const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
        try {
          await context.addInitScript(`try{localStorage.setItem('quiz:reviewer','${REVIEWER}');}catch(e){}`);
          if (patch) {
            await context.route((u) => u.pathname.endsWith('/js/quiz/manifest.js'), async (route) => {
              const r = await route.fetch();
              await route.fulfill({ response: r, body: (await r.text()) + '\n' + patch });
            });
          }
          const page = await context.newPage();
          const errors = collectErrors(page);
          await page.goto(base + '/' + url, { waitUntil: 'domcontentloaded' });
          await page.waitForTimeout(1500);
          const links = await page.$$eval('a[href*="ohns-wiki-skflx"]', (as) => as.map((a) => ({ href: a.href, text: a.textContent, rel: a.rel, target: a.target })));
          const want = await page.evaluate(() => { const s = window.QUIZ_SKOTO; return { base: s.base, rhinology: s.maps.rhinology, otology: s.maps.otology }; });
          return { links, want, errors };
        } finally { await context.close(); }
      };
      const g = await skLink('quiz-learn.html?g=ar-crs-aerd&c=start');
      check('11a: a guide with a mapped subspecialty shows one Wiki link with the exact href', g.links.length === 1 && g.links[0].href === g.want.base + g.want.rhinology && g.links[0].text === 'Wiki map ↗' && g.links[0].target === '_blank' && /noopener/.test(g.links[0].rel), JSON.stringify(g.links));
      const m = await skLink('quiz-study.html?m=vestibular-schwannoma');
      check('11b: a module with a mapped subspecialty shows one Wiki link with the exact href', m.links.length === 1 && m.links[0].href === m.want.base + m.want.otology && m.links[0].text === 'Wiki map ↗' && /noopener/.test(m.links[0].rel), JSON.stringify(m.links));
      const n = await skLink('quiz-study.html?m=dtc-risk-stratification', 'delete window.QUIZ_SKOTO.maps.hn_onc;');
      check('11c: a module whose subspecialty has no map shows no Wiki link', n.links.length === 0, JSON.stringify(n.links));
      const off1 = await skLink('quiz-learn.html?g=ar-crs-aerd&c=start', 'window.QUIZ_SKOTO.live = false;');
      const off2 = await skLink('quiz-study.html?m=vestibular-schwannoma', 'window.QUIZ_SKOTO.live = false;');
      check('11d: with live false nothing renders on either viewer', off1.links.length === 0 && off2.links.length === 0, JSON.stringify([off1.links, off2.links]));
      check('11e: no console errors', [g, m, n, off1, off2].every((r) => r.errors.length === 0), JSON.stringify([g, m, n].map((r) => r.errors.slice(0, 1))));
    },

    /* ---- 10: anatomy blocks (hotspot, layers, neighbors, sequence) on the fixture guide ---- */
    async (check) => {
      const { context, page, errors } = await openFx(browser, base, `quiz-learn.html?g=${FX_SLUG}&c=anat`);
      try {
        await chapterReady(page);
        await page.waitForSelector('#hs-s1 .lr-hs-stage svg', { timeout: 12000 });

        /* T1: explore names the region and lists its neighbours by direction, reverses included */
        await page.click('#hs-s1 [data-g="antrum"]');
        check('10-T1a: explore fills the panel with the glossary name', (await page.textContent('#hs-s1 .lr-hs-name')) === NAME('antrum'), await page.textContent('#hs-s1 .lr-hs-panel'));
        const sup = await dlRow(page, 'hs-s1', 'Superior');
        check('10-T1b: Superior lists the in-frame neighbour as a button', !!sup && sup.buttons.includes(NAME('tegmen')), JSON.stringify(sup));
        const ant = await dlRow(page, 'hs-s1', 'Anterior');
        check('10-T1c: Anterior lists aditus as a button', !!ant && ant.buttons.includes(NAME('aditus')), JSON.stringify(ant));
        await page.click('#hs-s1 [data-g="tegmen"]');
        const inf = await dlRow(page, 'hs-s1', 'Inferior');
        check('10-T1d: a reverse relation shows (tegmen lies inferior to antrum, so tegmen lists antrum below)', !!inf && inf.buttons.includes(NAME('antrum')), JSON.stringify(inf));
        check('10-T1e: the selected region carries aria-pressed=true and the others false', await page.evaluate(() => [...document.querySelectorAll('#hs-s1 [data-g]')].every((e) => e.getAttribute('aria-pressed') === (e.dataset.g === 'tegmen' ? 'true' : 'false'))));

        /* T6: keyboard — focus a region and press Enter */
        await page.focus('#hs-s1 [data-g="aditus"]');
        await page.keyboard.press('Enter');
        check('10-T6a: Enter on a focused region selects it and fills the panel', (await page.textContent('#hs-s1 .lr-hs-name')) === NAME('aditus'));
        check('10-T6b: regions are in the tab order with role=button', await page.$eval('#hs-s1 [data-g="aditus"]', (e) => e.getAttribute('tabindex') === '0' && e.getAttribute('role') === 'button'));

        /* T2: find — first target right, the other two wrong: 1 / 3, graded 0 */
        await page.click('#hs-s1 button[data-mode="find"]');
        for (let k = 0; k < 3; k++) {
          const target = NAME_TO_G[(await page.textContent('#hs-s1 .lr-hs-prompt')).replace(/^Tap: /, '')];
          const choice = k === 0 ? target : ['antrum', 'tegmen', 'aditus'].find((g) => g !== target);
          await page.click(`#hs-s1 [data-g="${choice}"]`);
        }
        check('10-T2a: find ends with n / N', (await page.textContent('#hs-s1 .lr-hs-score')) === '1 / 3', await page.textContent('#hs-s1 .lr-hs-panel'));
        let rec = await ls(page, FX_KEY);
        check('10-T2b: the round stores its grade at the check key (0 for 1 of 3)', gradeOf(rec, 'anat/hs-s1:hs1') === 0, JSON.stringify(rec && rec.checks));
        check('10-T2c: hits and misses are marked on the figure', await page.evaluate(() => document.querySelectorAll('#hs-s1 .is-hit').length === 1 && document.querySelectorAll('#hs-s1 .is-miss').length === 2));

        /* T3: two frames; changing frame advances the stepper and restarts the find round */
        await page.click('#hs-s2 button[data-mode="find"]');
        const first = NAME_TO_G[(await page.textContent('#hs-s2 .lr-hs-prompt')).replace(/^Tap: /, '')];
        await page.click(`#hs-s2 [data-g="${first}"]`);
        await page.click('#hs-s2 button[aria-label="Next frame"]');
        check('10-T3a: next frame shows its cap', (await page.textContent('#hs-s2 .lr-cap')).includes('Frame two cap'), await page.textContent('#hs-s2 .lr-cap'));
        check('10-T3b: the stepper reads 2 / 2', (await page.textContent('#hs-s2 .lr-hs-count')) === '2 / 2');
        check('10-T3c: the find round restarts on the new frame', (await page.textContent('#hs-s2 .lr-hs-hint')).includes('Target 1 of 3') && (await page.$$eval('#hs-s2 .is-hit, #hs-s2 .is-miss', (e) => e.length)) === 0);

        /* T4: the SVG sanitizer */
        await page.waitForSelector('#hs-s3 [data-g="antrum"]', { timeout: 12000 });
        const bad = await page.evaluate(() => {
          const root = document.querySelector('#hs-s3 .lr-hs-stage');
          const els = root ? [root, ...root.querySelectorAll('*')] : [];
          return els.filter((e) => e.localName.toLowerCase() === 'foreignobject' || e.localName.toLowerCase() === 'script' || [...e.attributes].some((a) => /^on/i.test(a.name))).length;
        });
        check('10-T4a: an SVG with script and onload does not run, and the stage keeps the region but no script', (await page.evaluate(() => window.__pwned)) === undefined
          && (await page.$$eval('#hs-s3 .lr-hs-stage [data-g="antrum"]', (e) => e.length)) === 1);
        check('10-T4b: no on* attribute, foreignObject or script reaches the DOM', bad === 0, String(bad));
        const animated = await page.evaluate(() => {
          const root = document.querySelector('#hs-s3 .lr-hs-stage');
          return root ? root.querySelectorAll('style, set, animate, animateTransform').length : -1;
        });
        check('10-T4c: style and animation elements are removed from the stage', animated === 0, String(animated));
        check('10-T4d: an SVG <style> does not restyle the page', await page.evaluate(() => getComputedStyle(document.querySelector('.lr-chapter')).letterSpacing !== '7px'));

        /* T7: layers, toggle and step */
        await page.waitForSelector('#lay-s .lr-layers-l', { state: 'attached', timeout: 10000 });
        const lay = (i) => page.locator('#lay-s .lr-layers').nth(i);
        const hidden = (i) => page.evaluate((n) => [...document.querySelectorAll('#lay-s .lr-layers')[n].querySelectorAll('.lr-layers-l')].map((im) => im.hidden), i);
        check('10-T7a: layers start with every toggled layer off', JSON.stringify(await hidden(0)) === '[true,true]', JSON.stringify(await hidden(0)));
        await lay(0).locator('.lr-chipbtn', { hasText: 'Layer zero' }).click();
        check('10-T7b: a chip shows its layer', JSON.stringify(await hidden(0)) === '[false,true]', JSON.stringify(await hidden(0)));
        await lay(0).locator('.lr-chipbtn', { hasText: 'Layer zero' }).click();
        check('10-T7c: the chip hides it again', JSON.stringify(await hidden(0)) === '[true,true]', JSON.stringify(await hidden(0)));
        await lay(1).locator('input[type=range]').focus();
        await page.keyboard.press('ArrowRight');
        check('10-T7d: step at 1 shows layer 1 only', JSON.stringify(await hidden(1)) === '[true,false]', JSON.stringify(await hidden(1)));
        await lay(2).locator('input[type=range]').focus();
        await page.keyboard.press('ArrowRight');
        check('10-T7e: step at 1 with cumulative shows layers 0 to 1', JSON.stringify(await hidden(2)) === '[false,false]', JSON.stringify(await hidden(2)));

        /* T7f: chooser shows every row that matches the picked values */
        const rows = () => page.$$eval('#ch-s .lr-choose-row > strong', (e) => e.map((x) => x.textContent));
        check('10-T7f: a chooser opens on its first values', JSON.stringify(await rows()) === '["Tip row"]', JSON.stringify(await rows()));
        await page.locator('#ch-s .lr-chipbtn', { hasText: 'Ala' }).click();
        await page.locator('#ch-s .lr-chipbtn', { hasText: 'Large' }).click();
        check('10-T7g: a chooser follows both axes and adds the caution row', JSON.stringify(await rows()) === '["Ala row","Large caution"]', JSON.stringify(await rows()));

        /* T8: neighbors reveal and grade */
        await page.waitForSelector('#nb-s .lr-nbwrap .lr-reveal', { timeout: 10000 });
        await page.click('#nb-s .lr-nbwrap .lr-reveal');
        const outs = await page.$$eval('#nb-s .lr-nb-out', (els) => els.map((e) => ({ dir: e.querySelector('.lr-label').textContent, names: e.querySelector(':scope > p:last-of-type').textContent })));
        check('10-T8a: Superior reveals the tegmen name', outs.some((o) => o.dir === 'Superior' && o.names === NAME('tegmen')), JSON.stringify(outs));
        check('10-T8b: Anterior reveals the aditus name', outs.some((o) => o.dir === 'Anterior' && o.names.split(', ').includes(NAME('aditus'))), JSON.stringify(outs));
        await page.keyboard.press('4');
        await page.waitForTimeout(150);
        rec = await ls(page, FX_KEY);
        check('10-T8c: Knew it cold is stored as 3', gradeOf(rec, 'anat/nb-s:nb1') === 3, JSON.stringify(rec && rec.checks));

        /* T9: sequence — the shuffle differs, the move buttons reach the order, check, then an unchanged block */
        await page.waitForSelector('#sq-s .lr-seq', { timeout: 10000 });
        const initial = await seqTexts(page, 0);
        check('10-T9a: the shuffle differs from the authored order', JSON.stringify(initial) !== JSON.stringify(SEQ_ITEMS), JSON.stringify(initial));
        const seq1 = page.locator('#sq-s .lr-seq').nth(0);
        for (let pos = 0; pos < SEQ_ITEMS.length; pos++) {
          const cur = await seqTexts(page, 0);
          for (let k = cur.indexOf(SEQ_ITEMS[pos]); k > pos; k--) {
            await seq1.getByRole('button', { name: 'Move up: ' + cur[k], exact: true }).click();
            cur[k] = cur[k - 1]; cur[k - 1] = SEQ_ITEMS[pos];
          }
        }
        check('10-T9b: the move buttons reach the authored order', JSON.stringify(await seqTexts(page, 0)) === JSON.stringify(SEQ_ITEMS));
        await seq1.getByRole('button', { name: 'Check order' }).click();
        await page.waitForTimeout(100);
        rec = await ls(page, FX_KEY);
        check('10-T9c: a correct order is stored as 3', gradeOf(rec, 'anat/sq-s:sq1') === 3, JSON.stringify(rec && rec.checks));
        await page.locator('#sq-s .lr-seq').nth(1).getByRole('button', { name: 'Check order' }).click();
        const right = await page.$$eval('#sq-s .lr-seq', (els) => els[1].querySelectorAll('.is-right').length);
        const expect2 = gradeFrom3(right);
        rec = await ls(page, FX_KEY);
        check('10-T9d: an unchanged order is graded by the positions rule (below 3)', gradeOf(rec, 'anat/sq-s:sq2') === expect2 && expect2 < 3, `right=${right} stored=${gradeOf(rec, 'anat/sq-s:sq2')} expect=${expect2}`);

        /* T10: the tally counts the check and the two graded blocks */
        check('10-T10a: a section with a check, neighbors and sequence counts 3', /^0 of 3 prompts graded/.test(await page.textContent('#tl-s .lr-hint')), await page.textContent('#tl-s .lr-hint'));
        await page.click('#tl-s .lr-q .lr-reveal');
        await page.keyboard.press('2');
        await page.waitForTimeout(100);
        check('10-T10b: grading one makes it 1 of 3', /^1 of 3 prompts graded/.test(await page.textContent('#tl-s .lr-hint')), await page.textContent('#tl-s .lr-hint'));

        /* T12: a two-frame find is graded by its lower frame, and a reload keeps that grade */
        const F1 = ['antrum', 'tegmen', 'aditus'];
        const F2 = ['lscc', 'mcfdura', 'tegment'];
        const playRound = async (sel, right, ids) => {
          for (let k = 0; k < 3; k++) {
            const target = NAME_TO_G[(await page.textContent(`${sel} .lr-hs-prompt`)).replace(/^Tap: /, '')];
            await page.click(`${sel} [data-g="${k < right ? target : ids.find((g) => g !== target)}"]`);
          }
        };
        await page.click('#hs-s5 button[data-mode="find"]');
        await playRound('#hs-s5', 0, F1);
        await page.click('#hs-s5 button[aria-label="Next frame"]');
        await playRound('#hs-s5', 3, F2);
        rec = await ls(page, FX_KEY);
        check('10-T12a: a two-frame find stores the lower frame grade (0), not the last frame (3)', gradeOf(rec, 'anat/hs-s5:hs5') === 0, JSON.stringify(rec && rec.checks));
        await page.reload();
        await chapterReady(page);
        await page.waitForSelector('#hs-s5 .lr-hs-stage svg', { timeout: 12000 });
        await page.click('#hs-s5 button[data-mode="find"]');
        await page.click('#hs-s5 button[aria-label="Next frame"]');
        await playRound('#hs-s5', 3, F2);
        rec = await ls(page, FX_KEY);
        check('10-T12b: after a reload, a perfect higher frame keeps the stored lower grade', gradeOf(rec, 'anat/hs-s5:hs5') === 0, JSON.stringify(rec && rec.checks));

        /* T13: a figure that fails to load is not counted, so the section can reach Ready to mark done */
        await page.waitForSelector('#dg-s .lr-figure img', { state: 'attached', timeout: 12000 });
        check('10-T13c: a caption renders its source chip, not the markup', await page.$eval('#dg-s figcaption', (c) => !c.textContent.includes('[[') && c.children.length === 1));
        check('10-T13a: a degraded hotspot leaves the count at 0 of 1', /^0 of 1 prompts graded$/.test(await page.textContent('#dg-s .lr-hint')), await page.textContent('#dg-s .lr-hint'));
        await page.click('#dg-s .lr-q .lr-reveal');
        await page.keyboard.press('3');
        await page.waitForTimeout(100);
        check('10-T13b: grading the one counted prompt reaches Ready to mark done', /^1 of 1 prompts graded\. Ready to mark done\.$/.test(await page.textContent('#dg-s .lr-hint')), await page.textContent('#dg-s .lr-hint'));

        /* The only errors allowed are the browser's own 404 lines for the deliberately missing SVGs (T5, T13). */
        const other = errors.filter((e) => !/status of 404 \(Not Found\)$/.test(e.text));
        check('10-T-err: no console errors on the fixture guide beyond the deliberate missing.svg 404s', other.length === 0, JSON.stringify(other.slice(0, 3)));
      } finally { await context.close(); }
    },

    /* T14: real ear-anatomy imaging chapter. ax-18 lists ssc twice: Find asks it once, either region counts, and a miss marks every region of the answer */
    async (check) => {
      const { context, page, errors } = await open(browser, base, 'quiz-learn.html?g=ear-anatomy&c=imaging');
      try {
        await chapterReady(page);
        const sel = '#im-axial';
        await page.waitForSelector(`${sel} .lr-hs-stage .lr-hs-poly`, { timeout: 12000 });
        await page.click(`${sel} button[data-mode="find"]`);
        const n = Number((await page.textContent(`${sel} .lr-hs-hint`)).match(/of (\d+)/)[1]);
        const asked = [];
        for (let k = 0; k < n; k++) {
          const target = NAME_TO_G[(await page.textContent(`${sel} .lr-hs-prompt`)).replace(/^Tap: /, '')];
          asked.push(target);
          const polys = page.locator(`${sel} .lr-hs-poly[data-g="${target}"]`);
          await polys.last().click();
        }
        check('10-T14a: Find asks each structure once (ssc has two regions on ax-18)', asked.length === n && new Set(asked).size === n && asked.filter((g) => g === 'ssc').length === 1, JSON.stringify(asked));
        check('10-T14b: clicking the second ssc region counts as a hit and marks both ssc regions', (await page.textContent(`${sel} .lr-hs-score`)) === `${n} / ${n}` && (await page.$$eval(`${sel} .is-hit`, (e) => e.length)) === 5, await page.textContent(`${sel} .lr-hs-panel`));
        await page.locator(`${sel} .lr-hs-panel`).getByRole('button', { name: 'Again', exact: true }).click();
        const t1 = NAME_TO_G[(await page.textContent(`${sel} .lr-hs-prompt`)).replace(/^Tap: /, '')];
        const other = await page.locator(`${sel} .lr-hs-poly`).evaluateAll((els, t) => els.find((e) => e.dataset.g !== t).dataset.g, t1);
        await page.locator(`${sel} .lr-hs-poly[data-g="${other}"]`).last().click();
        const misses = await page.$$eval(`${sel} .is-miss`, (e) => e.length);
        const targets = await page.$$eval(`${sel} .is-target`, (e) => e.length);
        check('10-T14c: a miss on one region marks every region of the answer', misses === (other === 'ssc' ? 2 : 1) && targets === (t1 === 'ssc' ? 2 : 1), `misses=${misses} targets=${targets} t1=${t1} other=${other}`);
        check('10-T14d: no console errors on the imaging chapter', errors.length === 0, JSON.stringify(errors.slice(0, 2)));
      } finally { await context.close(); }
    },

    /* T5: a missing SVG degrades to a plain figure with the block alt */
    async (check) => {
      const { context, page } = await openFx(browser, base, `quiz-learn.html?g=${FX_SLUG}&c=anat`);
      try {
        await chapterReady(page);
        await page.waitForSelector('#hs-s4 .lr-figure img', { state: 'attached', timeout: 12000 });
        check('10-T5a: a missing SVG renders as a plain figure with the block alt', (await page.$eval('#hs-s4 .lr-figure img', (e) => e.alt)) === 'Degrade fallback alt');
        check('10-T5b: the degraded block has no interactive stage', (await page.$$eval('#hs-s4 .lr-hs-stage', (e) => e.length)) === 0);
      } finally { await context.close(); }
    },

    /* 12: Related in the Wiki (section ref renderer) */
    async (check) => {
      {
        const { context, page } = await openFx(browser, base, `quiz-learn.html?g=${FX_SLUG}&c=anat`, { live: true });
        try {
          await chapterReady(page);
          const items = await page.$$eval('.lr-related-item', (els) => els.map((el) => ({
            text: el.querySelector('.lr-related-link')?.textContent,
            href: el.querySelector('.lr-related-link')?.getAttribute('href'),
            rel: el.querySelector('.lr-related-link')?.getAttribute('rel'),
            secs: el.querySelector('.lr-related-secs')?.textContent,
          })));
          check('12a: Related in the Wiki lists distinct notes in first-cited order with Quartz slugs',
            items.length === 2
            && items[0].text === 'Note Alpha & Beta'
            && items[0].href === 'https://skflx.github.io/ohns-wiki-skflx/otology/note-alpha--and--beta'
            && items[0].rel === 'noopener'
            && items[0].secs === ' (§1, 2)'
            && items[1].text === 'Second Note'
            && items[1].href === 'https://skflx.github.io/ohns-wiki-skflx/otology/second-note'
            && items[1].secs === ' (§1)',
            JSON.stringify(items));
        } finally { await context.close(); }
      }
      {
        const { context, page } = await openFx(browser, base, `quiz-learn.html?g=${FX_SLUG}&c=anat`, { live: false });
        try {
          await chapterReady(page);
          check('12b: Related in the Wiki is hidden when QUIZ_SKOTO.live is false', (await page.$$eval('.lr-related', (e) => e.length)) === 0);
        } finally { await context.close(); }
      }
      {
        const { context, page } = await openFx(browser, base, `quiz-learn.html?g=${FX_SLUG}&c=anat`, { live: true, noRefs: true });
        try {
          await chapterReady(page);
          check('12c: Related in the Wiki is omitted when no section has ref', (await page.$$eval('.lr-related', (e) => e.length)) === 0);
        } finally { await context.close(); }
      }
    },
  ];

  const results = [];
  let failures = 0;
  const BATCH = 4;
  try {
    for (let i = 0; i < cases.length; i += BATCH) {
      const batchResults = await Promise.all(cases.slice(i, i + BATCH).map(async (fn) => {
        const local = [];
        await fn((name, cond, detail) => { local.push({ name, ok: !!cond, detail }); });
        return local;
      }));
      for (const local of batchResults) {
        for (const r of local) {
          results.push(r);
          if (!r.ok) failures++;
        }
      }
    }
  } finally {
    if (ownBrowser) await ownBrowser.close();
    if (ownServer) await ownServer.close();
  }

  console.log('=== Quiz interactive learning behavior tests ===');
  for (const r of results) console.log(`  ${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.ok ? '' : '  — ' + (r.detail || '')}`);
  const total = results.length;
  const passed = total - failures;
  console.log(`\n${failures ? 'FAILED' : 'OK'} — ${passed}/${total} checks passed.`);
  return { passed, total, failed: failures };
}

async function main() {
  const args = process.argv.slice(2);
  const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
  const BASE = opt('--base', null);
  const HEADED = args.includes('--headed');
  const { failed } = await runLearnTests({ base: BASE, headed: HEADED });
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
