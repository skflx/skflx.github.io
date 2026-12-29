#!/usr/bin/env node
/* =============================================================
   test-quiz-engine.mjs — behavior tests for js/quiz/engine.js,
   the highest-regression-risk code in the repo (5 modules depend on
   it; ItemView is closure-private by design — never export it).

   Drives quiz-study.html?m=pediatrics in headless Chromium. Needs a
   real browser + the page's CDN (React/htm) — same constraint as the
   smoke harness; in CI the CDN is reachable.

   ---- Engine contract this pins (read js/quiz/engine.js to confirm) ----
   Storage keys, namespace normalized lowercase-alnum and resolved by
   QuizStore.reviewer() from localStorage 'quiz:reviewer' (default
   'guest' — there is no prompt):
     quiz:progress:<slug>:<reviewer> = { v:1, answers:{qId:optId},
                                          firstCorrect:{qId:bool}, updated }
   An MCQ item opens on a recall gate (stem + "Reveal answer" / "Show the
   choices"): the options are hidden until the learner opens them. Pressing
   "Show the choices" (or `c`) reveals the radiogroup; picking an option locks
   it and tags progress mode 'mcq'. The recall path ("Reveal answer", or space)
   shows the answer and a 1–4 self-grade that tags mode 'recall'.
   An MCQ option button renders the option id uppercased in a fixed-width
   leading cell; the button is disabled once answered (first-attempt lock:
   answers/firstCorrect/modes are written once and never overwritten).
   Navigation: "Continue" opens the first open item (unanswered);
   "Next unanswered" (or `u`) walks open items forward; the question
   map (.ok-q-cell) shows every first attempt and jumps on a click.
   pediatrics q1: correct='b' (used to pick a deliberate wrong answer).

   Usage:  node tools/test-quiz-engine.mjs [--base <url>] [--headed]
   Exits nonzero on any failed case.
   ============================================================= */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer, launchBrowser } from './smoke-lib.mjs';

const REVIEWER = 'smoke';                       // normalizes to 'smoke'
const SLUG = 'pediatrics';
const PROGRESS = `quiz:progress:${SLUG}:${REVIEWER}`;
const LOCK_WAIT = 1800; // engine.js LOCK_MS (1500) plus margin

const ls = (page, key) => page.evaluate((k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, key);

/* Open the study page in the REVIEWER namespace with a clean context.
   The namespace is seeded directly — the page reads it from storage and
   mounts without prompting. */
async function openStudy(browser, base, seed) {
  const context = await browser.newContext();
  await context.addInitScript(`try{localStorage.setItem('quiz:reviewer','${REVIEWER}');}catch(e){}`);
  if (seed) await context.addInitScript(seed);
  const page = await context.newPage();
  await page.goto(base + `/quiz-study.html?m=${SLUG}`, { waitUntil: 'domcontentloaded' });
  await mounted(page);
  return { context, page };
}

/* Resolves once the engine has rendered into #root. */
const mounted = (page) => page.waitForFunction(
  () => document.querySelector('#root') && document.querySelector('#root').innerText.trim().length > 0,
  null, { timeout: 12000 });

/* Click "Begin", landing on the first item's recall gate. */
async function begin(page) {
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some((b) => /Begin|Continue/.test(b.textContent)), null, { timeout: 8000 });
  await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /Begin|Continue/.test(x.textContent)); b && b.click(); });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some((b) => /Show the choices/.test(b.textContent)), null, { timeout: 8000 });
}

/* From the recall gate, open the MCQ choices so the radiogroup renders. */
async function openChoices(page) {
  await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /Show the choices/.test(x.textContent)); b && b.click(); });
  await page.waitForFunction(() => document.querySelector('.ok-options[role="radiogroup"]'), null, { timeout: 8000 });
}

/* The MCQ option buttons inside the current radiogroup. */
const optionButtons = '.ok-options button[role="radio"]';

export async function runEngineTests({ browser, base, headed = false } = {}) {
  let ownServer = null;
  let ownBrowser = null;
  if (!base) { ownServer = await startServer(); base = ownServer.origin; }
  if (!browser) { ownBrowser = await launchBrowser({ headed }); browser = ownBrowser; }

  const cases = [
    /* ---- Case 1: first-attempt lock ---- */
    async (check) => {
      const { context, page } = await openStudy(browser, base);
      try {
        await begin(page);
        await openChoices(page);
        // pick a deliberately WRONG option: q1 correct is 'b', click option 1 ('a')
        const btns = await page.$$(optionButtons);
        await btns[0].click();
        await page.waitForTimeout(LOCK_WAIT); // a pick locks after LOCK_MS (engine.js)
        const prog1 = await ls(page, PROGRESS);
        const firstAnsweredId = prog1 && prog1.answers && Object.keys(prog1.answers)[0];
        const recorded = firstAnsweredId ? prog1.answers[firstAnsweredId] : null;
        check('1a: wrong answer recorded + item locked', recorded === 'a', `recorded=${JSON.stringify(recorded)}`);
        // options now disabled → clicking another must not change the record
        await page.$$eval(optionButtons, (bs) => bs.forEach((b) => { if (b.textContent.trim().startsWith('C')) b.click(); }));
        await page.waitForTimeout(200);
        const prog2 = await ls(page, PROGRESS);
        check('1b: locked answer unchanged after 2nd click', prog2.answers[firstAnsweredId] === 'a', `now=${prog2.answers[firstAnsweredId]}`);
        // reload → still locked to original
        await page.reload({ waitUntil: 'domcontentloaded' });
        await mounted(page);
        await page.waitForTimeout(500);
        const prog3 = await ls(page, PROGRESS);
        check('1c: lock survives reload', prog3 && prog3.answers[firstAnsweredId] === 'a', `after reload=${prog3 && prog3.answers[firstAnsweredId]}`);
      } finally { await context.close(); }
    },

    /* ---- Case 2: mount-write guard; a pick locks and writes no SRS state ---- */
    async (check) => {
      const { context, page } = await openStudy(browser, base);
      try {
        const untouchedProg = await ls(page, PROGRESS);
        check('2-mount: opening an untouched module writes no progress', untouchedProg === null, `prog=${JSON.stringify(untouchedProg)}`);
        await begin(page);
        await openChoices(page);
        await (await page.$$(optionButtons))[0].click();
        await page.waitForTimeout(LOCK_WAIT); // a pick locks after LOCK_MS (engine.js)
        const wrongLocked = await page.evaluate(() => {
          const btns = [...document.querySelectorAll('.ok-options button[role="radio"]')];
          return btns.length > 0 && btns.every((b) => b.disabled) && /Not Quite/i.test(document.body.innerText);
        });
        check('2a: wrong answer stays locked with feedback', wrongLocked, `locked=${wrongLocked}`);
        const srsKeys = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('quiz:srs:')).length);
        check('2b: no SRS state is written', srsKeys === 0, `srs keys=${srsKeys}`);
      } finally { await context.close(); }
    },

    /* ---- Case 3u: the lock window (undo, change, commit on leave) ---- */
    async (check) => {
      const { context, page } = await openStudy(browser, base);
      try {
        await begin(page);
        await page.keyboard.press('c');
        await page.waitForFunction(() => document.querySelector('.ok-options[role="radiogroup"]'), null, { timeout: 8000 });
        await page.keyboard.press('1');
        await page.waitForTimeout(200);
        const bar = await page.evaluate(() => !!document.querySelector('.ok-lockbar'));
        const noFeedback = await page.evaluate(() => !/Not Quite|with the choices/i.test(document.body.innerText));
        check('3u-a: a pick shows the undo bar and no feedback yet', bar && noFeedback, `bar=${bar} noFeedback=${noFeedback}`);
        await page.keyboard.press('Escape');
        await page.waitForTimeout(LOCK_WAIT);
        let prog = await ls(page, PROGRESS);
        check('3u-b: Esc in the window undoes the pick, nothing recorded', !prog || !Object.keys(prog.answers || {}).length, `answers=${JSON.stringify(prog && prog.answers)}`);
        const stillItem = await page.evaluate(() => !!document.querySelector('.ok-options[role="radiogroup"]'));
        check('3u-c: Esc during the window stays on the question', stillItem, 'left the item');
        await page.keyboard.press('1');
        await page.waitForTimeout(150);
        await page.keyboard.press('2');
        await page.waitForTimeout(LOCK_WAIT);
        prog = await ls(page, PROGRESS);
        const id0 = prog && Object.keys(prog.answers || {})[0];
        check('3u-d: a second pick in the window replaces the first', id0 && prog.answers[id0] === 'b', `answers=${JSON.stringify(prog && prog.answers)}`);
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(400);
        await page.keyboard.press('c');
        await page.waitForFunction(() => document.querySelector('.ok-options[role="radiogroup"]'), null, { timeout: 8000 });
        await page.keyboard.press('1');
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(300);
        prog = await ls(page, PROGRESS);
        check('3u-e: leaving the item commits a waiting pick at once', prog && Object.keys(prog.answers || {}).length === 2, `answers=${JSON.stringify(prog && prog.answers)}`);
      } finally { await context.close(); }
    },

    /* ---- Case 3: keyboard ---- */
    async (check) => {
      const { context, page } = await openStudy(browser, base);
      try {
        await begin(page);
        // 'c' opens the choices from the recall gate, then '1' selects option 'a'
        await page.keyboard.press('c');
        await page.waitForFunction(() => document.querySelector('.ok-options[role="radiogroup"]'), null, { timeout: 8000 });
        await page.keyboard.press('1');
        await page.waitForTimeout(LOCK_WAIT); // a pick locks after LOCK_MS (engine.js)
        const prog = await ls(page, PROGRESS);
        const id0 = prog && prog.answers && Object.keys(prog.answers)[0];
        check('3a: key "c" opens choices, "1" selects option a', id0 && prog.answers[id0] === 'a', `answers=${JSON.stringify(prog && prog.answers)}`);
        check('3a2: mcq answer tagged mode "mcq"', prog && prog.modes && prog.modes[id0] === 'mcq', `modes=${JSON.stringify(prog && prog.modes)}`);
        // '→' advances to a different item
        const before = await page.evaluate(() => document.body.innerText);
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(400);
        const after = await page.evaluate(() => document.body.innerText);
        check('3b: ArrowRight advances item', before !== after, 'page text unchanged after ArrowRight');
        // 'h' goes home (Begin/Continue button reappears)
        await page.keyboard.press('h');
        await page.waitForTimeout(400);
        const home = await page.evaluate(() => [...document.querySelectorAll('button')].some((b) => /Begin|Continue/.test(b.textContent)));
        check('3c: key "h" returns home', home, 'no Begin/Continue after h');
      } finally { await context.close(); }
    },

    /* ---- Case 4: progress saved under the old names (oksat:*, mcq:*) is carried into quiz:* ---- */
    async (check) => {
      // seed BEFORE any script runs; the context's own init script adds quiz:reviewer
      const run = async (keys, fn) => {
        const seed = `try{if(!sessionStorage.getItem('s4')){sessionStorage.setItem('s4','1');`
          + Object.entries(keys).map(([k, v]) => `localStorage.setItem(${JSON.stringify(k)},${JSON.stringify(v)});`).join('') + `}}catch(e){}`;
        const { context, page } = await openStudy(browser, base, seed);
        try { await fn(page, (k) => page.evaluate((x) => localStorage.getItem(x), k)); } finally { await context.close(); }
      };
      const OLD = PROGRESS.replace('quiz:', 'oksat:');
      const rec = JSON.stringify({ v: 1, answers: { q1: 'a' }, firstCorrect: { q1: false }, modes: { q1: 'mcq' } });
      await run({ [OLD]: rec, 'oksat:migrated': 'x', 'oksat:typeface': 'hyperlegible', 'mcq:stale': 'old' }, async (page, get) => {
        const now = JSON.parse(await get(PROGRESS) || 'null');
        check('4a: oksat:* progress is carried into quiz:*', !!now && now.answers.q1 === 'a' && now.firstCorrect.q1 === false, JSON.stringify(now));
        check('4b: the old copy is left in place', await get(OLD) === rec, 'old record changed');
        check('4c: the stored typeface applies on the first visit', await page.evaluate(() => document.documentElement.getAttribute('data-font')) === 'hyperlegible', 'default font');
        check('4d: mcq:* is ignored once oksat:* had taken over', await get('quiz:stale') === null, 'stale key came back');
        await page.goto(base + '/quiz.html', { waitUntil: 'domcontentloaded' });
        const cleared = await page.evaluate((r) => window.QuizStore.resetLocal(r), REVIEWER);
        await page.reload({ waitUntil: 'domcontentloaded' });
        check('4e: a reset also clears the old copy, and nothing comes back', cleared === 1 && await get(OLD) === null && await get(PROGRESS) === null, `cleared=${cleared}`);
      });
      await run({ [OLD]: rec, [PROGRESS]: JSON.stringify({ v: 1, answers: { q1: 'b' }, firstCorrect: { q1: true }, modes: { q1: 'mcq' } }) }, async (page, get) => {
        check('4f: a newer quiz:* record is never overwritten', JSON.parse(await get(PROGRESS)).answers.q1 === 'b', await get(PROGRESS));
      });
      await run({ 'mcq:probe': 'hello' }, async (page, get) => {
        check('4g: mcq:* from before the first rename still arrives', await get('quiz:probe') === 'hello', String(await get('quiz:probe')));
      });
    },

    /* ---- Case 5: recall path (answer before choices) ---- */
    async (check) => {
      const { context, page } = await openStudy(browser, base);
      try {
        await begin(page);
        // space reveals the answer without ever opening the choices
        await page.keyboard.press(' ');
        await page.waitForFunction(() => [...document.querySelectorAll('button')].some((b) => /Knew it cold/.test(b.textContent)), null, { timeout: 8000 });
        const noOptions = await page.evaluate(() => !document.querySelector('.ok-options[role="radiogroup"]'));
        check('5a: recall path reveals answer without choices', noOptions, 'radiogroup appeared on recall path');
        // '4' self-grades "Knew it cold" → correct, mode 'recall'
        await page.keyboard.press('4');
        await page.waitForTimeout(LOCK_WAIT); // a pick locks after LOCK_MS (engine.js)
        const prog = await ls(page, PROGRESS);
        const id0 = prog && prog.answers && Object.keys(prog.answers)[0];
        check('5b: recall grade recorded as correct', id0 && prog.firstCorrect[id0] === true, `firstCorrect=${JSON.stringify(prog && prog.firstCorrect)}`);
        check('5c: recall answer tagged mode "recall"', id0 && prog.modes && prog.modes[id0] === 'recall', `modes=${JSON.stringify(prog && prog.modes)}`);
        // '3' self-grades "Got it partially" → neither pass nor miss: firstCorrect null
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(400);
        await page.keyboard.press(' ');
        await page.waitForFunction(() => [...document.querySelectorAll('button')].some((b) => /Got it partially/.test(b.textContent)), null, { timeout: 8000 });
        await page.keyboard.press('3');
        await page.waitForTimeout(LOCK_WAIT);
        const prog2 = await ls(page, PROGRESS);
        const id1 = prog2 && Object.keys(prog2.answers).find((k) => k !== id0);
        check('5e: "got it partially" is recorded as partial (null), not correct', id1 && prog2.answers[id1] === 'partial' && prog2.firstCorrect[id1] === null, `firstCorrect=${JSON.stringify(prog2 && prog2.firstCorrect)}`);
      } finally { await context.close(); }
    },

    /* ---- Case 5p: progress saved before partial existed reads back as partial ---- */
    async (check) => {
      const seed = `try{localStorage.setItem('${PROGRESS}',JSON.stringify({v:1,answers:{q1:'partial',q4:'cold'},firstCorrect:{q1:true,q4:true},modes:{q1:'recall',q4:'recall'}}));}catch(e){}`;
      const { context, page } = await openStudy(browser, base, seed);
      try {
        await page.waitForTimeout(600);
        const txt = await page.evaluate(() => document.body.innerText);
        check('5p: an old partial stored as true counts as partial, not correct', /1 right first time\s*·\s*1 partial/.test(txt), (txt.match(/.{0,30}right first time.{0,20}/) || [''])[0]);
      } finally { await context.close(); }
    },

    /* ---- Case 7: navigation (Continue, next unanswered, question map) ---- */
    async (check) => {
      const seed = `try{localStorage.setItem('${PROGRESS}',JSON.stringify({v:1,answers:{q1:'b',q3:'b',q5:'b'},firstCorrect:{q1:true,q3:false,q5:false},modes:{q1:'mcq',q3:'mcq',q5:'mcq'},revs:{q3:2,q5:2}}));}catch(e){}`;
      const { context, page } = await openStudy(browser, base, seed);
      try {
        const qnum = () => page.evaluate(() => { const m = document.body.innerText.match(/Question (\d+) of/i); return m ? +m[1] : null; });
        await page.waitForFunction(() => [...document.querySelectorAll('button')].some((b) => /Continue/.test(b.textContent)), null, { timeout: 8000 });
        await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => /Continue/.test(x.textContent)); b && b.click(); });
        await page.waitForTimeout(400);
        check('7a: Continue opens the first unanswered item', (await qnum()) === 3, `landed on Q${await qnum()}`);
        await page.keyboard.press('u');
        await page.waitForTimeout(400);
        check('7b: "u" skips answered items to the next unanswered', (await qnum()) === 5, `landed on Q${await qnum()}`);
        const label = await page.evaluate(() => { const b = document.querySelector('.ok-next-open'); return b ? b.textContent : ''; });
        check('7c: next-unanswered button counts what is left', /Next unanswered · \d+ left/.test(label), `label=${label}`);
        const cells = await page.evaluate(() => [...document.querySelectorAll('.ok-q-cell')].slice(0, 5).map((c) => c.className.replace('ok-q-cell', '').trim() + (c.hasAttribute('aria-current') ? '*' : '')));
        check('7d: the question map shows each first attempt and the current question', cells.join() === 'is-correct,is-incorrect,,is-incorrect,*', cells.join());
        await page.evaluate(() => document.querySelectorAll('.ok-q-cell')[9].click());
        await page.waitForTimeout(400);
        check('7e: the map jumps to a question', (await qnum()) === 10, `landed on Q${await qnum()}`);
      } finally { await context.close(); }
    },

    /* ---- Case 9: weak-concepts list (3+ attempts, at least one miss, lowest accuracy first) ---- */
    async (check) => {
      const hubSeed = (extra) => `try{localStorage.setItem('quiz:reviewer','${REVIEWER}');${extra || ''}}catch(e){}`;
      const cm = (c) => `localStorage.setItem('quiz:cmastery:${SLUG}:${REVIEWER}',JSON.stringify({v:1,concepts:${JSON.stringify(c)}}));`;
      const seed = hubSeed(cm({
        shaky: { box: 1, seen: 4, correct: 1, lapses: 3 },
        mid: { box: 2, seen: 3, correct: 2, lapses: 1 },
        solid: { box: 5, seen: 5, correct: 5, lapses: 0 },
        few: { box: 1, seen: 2, correct: 0, lapses: 2 },
      }));
      const context = await browser.newContext();
      try {
        await context.addInitScript(seed);
        const page = await context.newPage();
        await page.goto(base + '/quiz.html', { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('#weak-list a', { timeout: 8000 });
        const links = await page.$$eval('#weak-list a', (as) => as.map((a) => [a.textContent, a.getAttribute('href')]));
        check('9a: weak list shows only 3+ attempt, missed concepts, worst first',
          links.length === 2 && /· shaky$/.test(links[0][0]) && /· mid$/.test(links[1][0]) &&
          links[0][1] === `quiz-study.html?m=${SLUG}&c=shaky`, JSON.stringify(links));
      } finally { await context.close(); }
      const ctx2 = await browser.newContext();
      try {
        await ctx2.addInitScript(`try{localStorage.setItem('quiz:reviewer','${REVIEWER}');}catch(e){}`);
        const p2 = await ctx2.newPage();
        await p2.goto(base + '/quiz.html', { waitUntil: 'domcontentloaded' });
        await p2.waitForSelector('.hub-act[data-kind="module"]', { state: 'attached', timeout: 8000 });
        check('9b: weak list hidden with no data', await p2.$eval('#weak', (e) => e.hidden), 'visible without data');
      } finally { await ctx2.close(); }
    },

    /* ---- Case 11: two tabs, same module: each tab's answer survives the other's save ---- */
    async (check) => {
      const { context, page: a } = await openStudy(browser, base);
      try {
        const b = await context.newPage();
        await b.goto(base + `/quiz-study.html?m=${SLUG}`, { waitUntil: 'domcontentloaded' });
        await mounted(b);
        await begin(a); await begin(b);
        await b.keyboard.press('ArrowRight');           // B moves on to the next item
        await b.waitForTimeout(300);
        await openChoices(a);
        await (await a.$$(optionButtons))[0].click();
        await a.waitForTimeout(LOCK_WAIT);
        await openChoices(b);
        await (await b.$$(optionButtons))[0].click();
        await b.waitForTimeout(LOCK_WAIT);
        await a.reload({ waitUntil: 'domcontentloaded' });
        await mounted(a);
        const prog = await ls(a, PROGRESS);
        check('11: answers from two tabs both persist', prog && Object.keys(prog.answers || {}).length === 2, JSON.stringify(prog && prog.answers));
      } finally { await context.close(); }
    },

    /* ---- Case 10: export / clear / import round trip; malformed import writes nothing ---- */
    async (check) => {
      const prog = JSON.stringify({ v: 1, answers: { q1: 'a' }, firstCorrect: { q1: false }, modes: { q1: 'mcq' } });
      const context = await browser.newContext({ acceptDownloads: true });
      try {
        await context.addInitScript(`try{if(!sessionStorage.getItem('seeded')){localStorage.setItem('quiz:reviewer','${REVIEWER}');localStorage.setItem('${PROGRESS}',${JSON.stringify(prog)});sessionStorage.setItem('seeded','1');}}catch(e){}`);
        const page = await context.newPage();
        page.on('dialog', (d) => d.accept());
        await page.goto(base + '/quiz.html', { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('.hub-act[data-kind="module"]', { state: 'attached', timeout: 8000 });
        await page.click('#font-picker .ok-roundbtn');
        await page.click('#settings-btn');
        const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#export-progress')]);
        const fs = await import('node:fs');
        const dlPath = await dl.path();
        const exported = JSON.parse(fs.readFileSync(dlPath, 'utf8'));
        check('10a: export holds the progress record', exported[PROGRESS] === prog, JSON.stringify(Object.keys(exported)));
        await page.evaluate(() => localStorage.clear());
        await page.setInputFiles('#import-file', dlPath);
        await page.waitForFunction((k) => localStorage.getItem(k), PROGRESS, { timeout: 5000 }).catch(() => {});
        check('10b: import restores the progress', await page.evaluate((k) => localStorage.getItem(k), PROGRESS) === prog, 'progress not restored');
        await page.waitForTimeout(1800); // the import reloads the hub
        await page.waitForSelector('.hub-act[data-kind="module"]', { state: 'attached', timeout: 8000 });
        // a backup exported before the rename: every key starts oksat:
        const oldBackup = `${dlPath}.old.json`;
        fs.writeFileSync(oldBackup, JSON.stringify(Object.fromEntries(Object.entries(exported).map(([k, v]) => [k.replace(/^quiz:/, 'oksat:'), v]))));
        await page.evaluate(() => localStorage.clear());
        await page.setInputFiles('#import-file', oldBackup);
        await page.waitForFunction((k) => localStorage.getItem(k), PROGRESS, { timeout: 5000 }).catch(() => {});
        check('10e: a backup from before the rename restores', await page.evaluate((k) => localStorage.getItem(k), PROGRESS) === prog, 'progress not restored');
        fs.unlinkSync(oldBackup);
        await page.waitForTimeout(1800);
        await page.waitForSelector('.hub-act[data-kind="module"]', { state: 'attached', timeout: 8000 });
        await page.evaluate(() => localStorage.clear());
        await page.click('#font-picker .ok-roundbtn');
        await page.click('#settings-btn');
        const bad = [{ 'sk_theme': 'x' }, { 'quiz:x': 5 }, [1], 'nope'];
        for (const [i, b] of bad.entries()) {
          const f = `${dlPath}.bad${i}.json`;
          fs.writeFileSync(f, JSON.stringify(b));
          await page.setInputFiles('#import-file', f);
          await page.waitForFunction(() => /Not a Quiz/.test(document.querySelector('#backup-status').textContent), null, { timeout: 5000 }).catch(() => {});
          const st = await page.textContent('#backup-status');
          check(`10c${i}: malformed import rejected`, /Not a Quiz/.test(st), st);
          await page.evaluate(() => { document.querySelector('#backup-status').textContent = ''; });
          fs.unlinkSync(f);
        }
        check('10d: malformed imports wrote nothing', await page.evaluate(() => localStorage.length) === 0, 'storage was written');
      } finally { await context.close(); }
    },

    /* ---- Case 13: synchronous flush on pagehide before LOCK_MS ---- */
    async (check) => {
      const { context, page } = await openStudy(browser, base);
      try {
        await begin(page);
        await openChoices(page);
        await (await page.$$(optionButtons))[0].click();
        // Dispatch pagehide immediately (no LOCK_WAIT) and read localStorage synchronously
        const flushed = await page.evaluate((progKey) => {
          window.dispatchEvent(new Event('pagehide'));
          try {
            return { prog: JSON.parse(localStorage.getItem(progKey)) };
          } catch (e) { return null; }
        }, PROGRESS);
        check('13a: pagehide synchronously writes pending MCQ answer to progress',
          flushed && flushed.prog && flushed.prog.answers && flushed.prog.answers.q1 === 'a' && flushed.prog.revs && flushed.prog.revs.q1 === 1,
          JSON.stringify(flushed && flushed.prog));
      } finally { await context.close(); }
    },

    /* ---- Case 15: a failed save is announced once, in the module and in a guide ---- */
    async (check) => {
      const block = `const set = Storage.prototype.setItem;
        Storage.prototype.setItem = function (k, v) { if (/^quiz:(progress|learn):/.test(k)) throw new Error('full'); return set.call(this, k, v); };`;
      const { context, page } = await openStudy(browser, base, block);
      const lines = () => page.$$eval('.ok-unsaved', (e) => e.filter((x) => !x.hidden).length);
      try {
        const before = await lines();
        await begin(page);
        for (let i = 0; i < 2; i++) {
          await openChoices(page);
          await (await page.$$(optionButtons))[0].click();
          await page.waitForTimeout(LOCK_WAIT);
          await page.keyboard.press('ArrowRight');
          await page.waitForTimeout(300);
        }
        const after = await lines();
        check('15a: failed saves show one line, however many', before === 0 && after === 1, `before=${before} after=${after}`);
        await page.click('.ok-unsaved button');
        check('15b: the line can be dismissed', await lines() === 0, 'still there');
        await page.goto(base + '/quiz-learn.html?g=cholesteatoma', { waitUntil: 'domcontentloaded' });
        const shown = await page.waitForSelector('.ok-unsaved', { timeout: 12000 }).then(() => true, () => false);
        check('15c: a guide shows it too', shown, 'no line');
      } finally { await context.close(); }
    },

    /* ---- Case 16: &preview=1 shows the answer and records nothing ---- */
    async (check) => {
      const { context, page } = await openStudy(browser, base);
      try {
        for (const [slug, id, type] of [['mandible-fractures', 'q6', 'mcq'], ['mandible-fractures', 'q1', 'recall']]) {
          await page.goto(base + `/quiz-study.html?m=${slug}&q=${id}&preview=1`, { waitUntil: 'domcontentloaded' });
          await page.waitForSelector('.ok-detail-body', { timeout: 12000 });
          const answer = type === 'mcq' ? '.ok-option.is-correct' : '.ok-recall-answer';
          check(`16a: preview of a ${type} question shows its answer, explanation and figure`,
            await page.$(answer) && await page.$('.ok-detail-img-wrap img'), 'missing');
        }
        check('16b: a statement waiting for the owner is plain text outside a Draft', !(await page.$('.ok-check')) && /placed by hand/.test(await page.innerText('.ok-detail-body')), 'marked or missing');
        const draft = await context.newPage();
        await draft.goto(base + '/quiz-learn.html?g=facial-feminization&c=chin', { waitUntil: 'domcontentloaded' });
        check('16e: and red in a Draft', await draft.waitForSelector('.ok-check', { state: 'attached', timeout: 12000 }).then(() => true, () => false), 'no mark');
        for (const k of ['1', 'b', 'Enter', 'ArrowRight', 'c', '2']) { await page.keyboard.press(k); await page.waitForTimeout(80); }
        await page.waitForTimeout(LOCK_WAIT);
        const kept = await page.evaluate(() => Object.keys(localStorage).filter((k) => /^quiz:(progress|cmastery):/.test(k)));
        check('16c: preview records nothing', kept.length === 0, kept.join(', '));
        await page.click('.ok-q-filter a');
        await page.waitForFunction(() => /Reveal answer/.test(document.body.innerText), null, { timeout: 12000 });
        check('16d: "Answer it yourself" opens the question unanswered', !/preview/.test(page.url()), page.url());
      } finally { await context.close(); }
    },

    /* ---- Case 17: the updates page marks what is new in this browser ---- */
    async (check) => {
      const context = await browser.newContext();
      const page = await context.newPage();
      const open = async () => { await page.goto(base + '/quiz-updates.html', { waitUntil: 'domcontentloaded' }); await page.waitForFunction(() => document.documentElement.dataset.updates === 'ready', null, { timeout: 12000 }); };
      const above = () => page.$$eval('.up-list > li', (l) => l.findIndex((x) => x.className === 'up-seen'));
      try {
        await open();
        check('17a: a first visit marks nothing', await page.$('.up-new') === null, 'marked');
        await page.evaluate(() => { const u = window.QUIZ_UPDATES[2]; localStorage.setItem('quiz:updates_seen', JSON.stringify({ date: u.date, text: u.text })); });
        await open(); await open();
        check('17b: newer entries stay marked until marked as seen', await above() === 2 && /^2 new updates/.test(await page.innerText('.up-new')), String(await above()));
        await page.click('.up-new button');
        await open();
        check('17c: "Mark all as seen" clears the mark', await page.$('.up-new') === null, 'still marked');
        check('17d: every question link opens in preview', await page.$$eval('.up-item details a', (l) => l.length > 0 && l.every((a) => /&preview=1$/.test(a.href))), 'not');
        check('17e: statements waiting for the owner are listed', await page.$$eval('.up-check li a', (l) => l.length) > 0, 'none');
      } finally { await context.close(); }
    },

    /* ---- Case 14: rev bump clears stale progress on load ---- */
    async (check) => {
      const patchPediatricsRev = async (page) => {
        await page.route(`**/js/quiz/modules/${SLUG}.js*`, async (route) => {
          const resp = await route.fetch();
          const body = await resp.text();
          await route.fulfill({
            response: resp,
            body: body.replace("id: 'q1',", "id: 'q1', rev: 2,"),
          });
        });
      };
      // Subcase A: legacy progress without `revs` for q1 (rev 2) and q4 (rev 1)
      {
        const context = await browser.newContext();
        try {
          await context.addInitScript(`try{if(!sessionStorage.getItem('s14a')){sessionStorage.setItem('s14a','1');localStorage.setItem('quiz:reviewer','${REVIEWER}');` +
            `localStorage.setItem('${PROGRESS}',JSON.stringify({v:1,answers:{q1:'a',q4:'b'},firstCorrect:{q1:false,q4:true},modes:{q1:'mcq',q4:'mcq'}}));}}catch(e){}`);
          const page = await context.newPage();
          await patchPediatricsRev(page);
          await page.goto(base + `/quiz-study.html?m=${SLUG}`, { waitUntil: 'domcontentloaded' });
          await mounted(page);
          await page.waitForTimeout(400);
          const prog = await ls(page, PROGRESS);
          check('14a: item with rev:2 clears legacy progress without revs while keeping rev:1 item',
            prog && !prog.answers.q1 && !('q1' in (prog.firstCorrect || {})) && !('q1' in (prog.modes || {})) && prog.answers.q4 === 'b',
            JSON.stringify(prog));
        } finally { await context.close(); }
      }
      // Subcase B: stored revs:{q1:1,q4:1} -> q1 cleared, answering q1 stores revs:{q1:2}, reload keeps it
      {
        const context = await browser.newContext();
        try {
          await context.addInitScript(`try{if(!sessionStorage.getItem('s14b')){sessionStorage.setItem('s14b','1');localStorage.setItem('quiz:reviewer','${REVIEWER}');` +
            `localStorage.setItem('${PROGRESS}',JSON.stringify({v:1,answers:{q1:'a',q4:'b'},firstCorrect:{q1:false,q4:true},modes:{q1:'mcq',q4:'mcq'},revs:{q1:1,q4:1}}));}}catch(e){}`);
          const page = await context.newPage();
          await patchPediatricsRev(page);
          await page.goto(base + `/quiz-study.html?m=${SLUG}`, { waitUntil: 'domcontentloaded' });
          await mounted(page);
          await page.waitForTimeout(400);
          const progBefore = await ls(page, PROGRESS);
          check('14c: item with rev:2 clears progress with revs:{q1:1}',
            progBefore && !progBefore.answers.q1 && (!progBefore.revs || !progBefore.revs.q1) && progBefore.answers.q4 === 'b' && progBefore.revs.q4 === 1,
            JSON.stringify(progBefore));
          // Now answer q1 (Continue opens Q1 since Q1 was cleared!)
          await begin(page);
          await openChoices(page);
          await (await page.$$(optionButtons))[1].click();
          await page.waitForTimeout(LOCK_WAIT);
          const progAfter = await ls(page, PROGRESS);
          check('14d: answering bumped item records rev:2 in revs',
            progAfter && progAfter.answers.q1 === 'b' && progAfter.revs && progAfter.revs.q1 === 2,
            JSON.stringify(progAfter));
          await page.reload({ waitUntil: 'domcontentloaded' });
          await mounted(page);
          await page.waitForTimeout(400);
          const progReload = await ls(page, PROGRESS);
          check('14e: matching rev:2 survives reload without clearing',
            progReload && progReload.answers.q1 === 'b' && progReload.revs && progReload.revs.q1 === 2,
            JSON.stringify(progReload));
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

  console.log('=== Quiz engine behavior tests ===');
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
  const { failed } = await runEngineTests({ base: BASE, headed: HEADED });
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
