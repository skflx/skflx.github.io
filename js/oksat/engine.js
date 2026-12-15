/* =============================================================
   OKSAT study engine — StudyViewer
   (OHNS Knowledge Self-Assessment Tool; formerly the MCQ engine.)
   Pure Vanilla JS (zero React/htm, zero static inline styles).
   Mount via window.mountOKSAT(rootEl, module, entry, code).
   Colors resolve to CSS custom properties (css/oksat.css), so the whole
   UI follows the site-wide light/dark theme. Tolerant of sparse module
   data — see docs/authoring-oksat.md for the schema.
   ============================================================= */
(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  /* ---- DOM helpers ---- */
  function h(tag, cls, kids) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (kids) {
      for (let i = 0; i < kids.length; i++) {
        const k = kids[i];
        if (k == null || k === false) continue;
        e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k);
      }
    }
    return e;
  }

  function txt(tag, cls, s) {
    const e = h(tag, cls);
    e.textContent = s == null ? '' : String(s);
    return e;
  }

  /* ---- Icons (lucide geometry) ---- */
  function makeIcon(paths) {
    return function (opts) {
      const o = opts || {};
      const size = o.size || 24;
      const svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('width', String(size));
      svg.setAttribute('height', String(size));
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      if (o.className) svg.setAttribute('class', o.className);
      for (let i = 0; i < paths.length; i++) {
        const p = document.createElementNS(SVG_NS, 'path');
        p.setAttribute('d', paths[i]);
        svg.appendChild(p);
      }
      return svg;
    };
  }

  const ChevronLeft = makeIcon(['m15 18-6-6 6-6']);
  const ChevronRight = makeIcon(['m9 18 6-6-6-6']);
  const Check = makeIcon(['M20 6 9 17l-5-5']);
  const X = makeIcon(['M18 6 6 18', 'm6 6 12 12']);
  const ChevronDown = makeIcon(['m6 9 6 6 6-6']);
  const Sparkles = makeIcon(['M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .962 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.962 0z', 'M20 3v4', 'M22 5h-4', 'M4 17v2', 'M5 18H3']);
  const ArrowRight = makeIcon(['M5 12h14', 'm12 5 7 7-7 7']);
  const Layers = makeIcon(['M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z', 'M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12', 'M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17']);
  const Filter = makeIcon(['M22 3H2l8 9.46V19l4 2v-8.54L22 3z']);
  const Home = makeIcon(['m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M9 22V12h6v10']);
  const Shuffle = makeIcon(['M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22', 'm18 2 4 4-4 4', 'M2 6h1.9c1.5 0 2.9.9 3.6 2.2', 'M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8', 'm18 14 4 4-4 4']);
  const Eye = makeIcon(['M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z', 'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z']);

  // How long a pick waits, undoable, before it locks as the first attempt.
  const LOCK_MS = 1500;

  /* Recall (free-response) self-grade tiers. `correct` feeds the "first
     attempt" accuracy stat: true a pass, false a miss, null a partial (neither:
     half credit in concept mastery). Keyboard 1–4 maps to order. */
  const RECALL_GRADES = [
    { id: 'unknown', label: "Didn't know", correct: false, color: 'incorrect' },
    { id: 'guessed', label: 'Guessed', correct: false, color: 'ochre' },
    { id: 'partial', label: 'Got it partially', correct: null, color: 'accent' },
    { id: 'cold', label: 'Knew it cold', correct: true, color: 'correct' },
  ];

  /* sk.oto note path -> published URL. Note-path subset of skotoSlug in learn.js (Quartz); notes never end in _index. */
  function skotoHref(p) {
    const sk = window.OKSAT_SKOTO;
    if (!sk || !sk.live || !sk.base || typeof p !== 'string') return null;
    const slug = p.normalize('NFC').split('/').map((seg) => seg.replace(/\s/g, '-').replace(/&/g, '-and-')
      .replace(/%/g, '-percent').replace(/[?#<>:"|*]/g, '').toLowerCase()).join('/');
    return sk.base + slug;
  }
  function skotoTitle(p) { return p.slice(p.lastIndexOf('/') + 1); }

  /* ---- Terms tooltip (#ok-term-tip, optional js/oksat/terms.js) ---- */
  function getTerms() { return window.OKSATTerms || null; }

  let tipEl = null;
  let tipFor = null;
  let tipPinned = false;

  function placeTip() {
    if (!tipEl || !tipFor) return;
    const r = tipFor.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const w = tipEl.offsetWidth;
    const ht = tipEl.offsetHeight;
    let top = r.bottom + 6;
    if (top + ht > vh - 8 && r.top - 6 - ht > 8) top = r.top - 6 - ht;
    tipEl.style.left = Math.max(16, Math.min(r.left + r.width / 2 - w / 2, vw - 16 - w)) + 'px';
    tipEl.style.top = top + 'px';
  }

  function showTip(el, pin) {
    if (!tipEl) return;
    if (el.dataset.cite !== undefined) {
      if (!window.OKSATCite || !window.OKSATCite.fill(tipEl, el)) return;
    } else {
      const TERMS = getTerms();
      const exp = TERMS && TERMS.get(el.dataset.term);
      if (!exp) return;
      tipEl.replaceChildren(txt('b', '', el.dataset.term), document.createTextNode(' ' + exp));
    }
    if (tipFor && tipFor !== el) tipFor.removeAttribute('aria-describedby');
    tipFor = el;
    tipPinned = !!pin;
    tipEl.hidden = false;
    el.setAttribute('aria-describedby', 'ok-term-tip');
    placeTip();
  }

  function hideTip() {
    if (!tipFor || !tipEl) return;
    tipFor.removeAttribute('aria-describedby');
    tipFor = null;
    tipPinned = false;
    tipEl.hidden = true;
  }

  function ensureTermTooltip() {
    if (tipEl) return;
    tipEl = document.getElementById('ok-term-tip');
    if (!tipEl) {
      tipEl = h('div', 'lr-tip');
      tipEl.id = 'ok-term-tip';
      tipEl.setAttribute('role', 'tooltip');
      tipEl.hidden = true;
      document.body.appendChild(tipEl);
    }
    const termAt = (e) => (e.target && e.target.closest ? e.target.closest('.lr-term, .lr-cite') : null);
    document.addEventListener('mouseover', (e) => { const t = termAt(e); if (t && !tipPinned) showTip(t, false); });
    document.addEventListener('mouseout', (e) => { const t = termAt(e); if (t && t === tipFor && !tipPinned && !t.contains(e.relatedTarget)) hideTip(); });
    document.addEventListener('focusin', (e) => { const t = termAt(e); if (t && t !== tipFor) showTip(t, false); });
    document.addEventListener('focusout', (e) => { if (termAt(e) === tipFor && !tipPinned) hideTip(); });
    document.addEventListener('click', (e) => {
      const t = termAt(e);
      if (!t) { if (tipPinned) hideTip(); return; }
      e.preventDefault();
      if (t === tipFor && tipPinned) hideTip(); else showTip(t, true);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && tipFor) { hideTip(); return; }
      const t = termAt(e);
      if (t && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        if (t === tipFor && tipPinned) hideTip(); else showTip(t, true);
      }
    });
    window.addEventListener('scroll', placeTip, { passive: true });
    window.addEventListener('resize', placeTip);
  }

  /* ---- Rich text rendering (\n, **bold**, *italic*, \*, [[src|…]], [[vet|…]], Discrepancy:, OKSATTerms) ---- */
  function renderTerms(text) {
    const frag = document.createDocumentFragment();
    const s = String(text == null ? '' : text);
    const TERMS = getTerms();
    if (!TERMS) {
      if (s) frag.appendChild(document.createTextNode(s));
      return frag;
    }
    let i = 0;
    const hits = TERMS.scan(s).hits;
    for (let k = 0; k < hits.length; k++) {
      const t = hits[k];
      if (t.i > i) frag.appendChild(document.createTextNode(s.slice(i, t.i)));
      const a = txt('abbr', 'lr-term', s.slice(t.i, t.j));
      a.dataset.term = t.key;
      a.tabIndex = 0;
      frag.appendChild(a);
      i = t.j;
    }
    if (i < s.length) frag.appendChild(document.createTextNode(s.slice(i)));
    return frag;
  }

  /* Source tags: [[src|TAG]] chips and [TAG] brackets open their full citation (js/oksat/sources.js),
     resolved against the mounted module's tagged meta.sources. */
  let citeSlugs = [];
  function renderCited(text) {
    const C = window.OKSATCite;
    if (!C || !citeSlugs.length || String(text).indexOf('[') === -1) return renderTerms(text);
    const frag = document.createDocumentFragment();
    C.brackets(text, citeSlugs).forEach((x) => frag.appendChild(x.cite ? C.chip(x.cite, citeSlugs) : renderTerms(x.text)));
    return frag;
  }

  function renderChip(body) {
    const idx = body.indexOf('|');
    if (idx === -1) return document.createTextNode('[[' + body + ']]');
    const kind = body.slice(0, idx);
    const val = body.slice(idx + 1);
    if (kind === 'src') return window.OKSATCite ? window.OKSATCite.chip(val, citeSlugs) : txt('span', 'lr-src', val);
    if (kind === 'vet') {
      const s = h('span', 'ok-vet');
      s.appendChild(renderTerms(val));
      return s;
    }
    return document.createTextNode('[[' + body + ']]');
  }

  function renderInline(text) {
    const frag = document.createDocumentFragment();
    const s = String(text == null ? '' : text);
    let bold = false;
    let ital = false;
    let i = 0;
    const re = /\[\[([^\]]+)\]\]|\\\*|\*\*|\*/g;
    const run = (t) => {
      if (!t) return;
      let n = renderCited(t);
      if (ital) { const e = document.createElement('em'); e.appendChild(n); n = e; }
      if (bold) { const e = document.createElement('strong'); e.appendChild(n); n = e; }
      frag.appendChild(n);
    };
    let m;
    while ((m = re.exec(s))) {
      run(s.slice(i, m.index));
      i = re.lastIndex;
      if (m[1] !== undefined) {
        let chip = renderChip(m[1]);
        if (ital) { const e = document.createElement('em'); e.appendChild(chip); chip = e; }
        if (bold) { const e = document.createElement('strong'); e.appendChild(chip); chip = e; }
        frag.appendChild(chip);
      } else if (m[0] === '\\*') {
        run('*');
      } else if (m[0] === '**') {
        bold = !bold;
      } else {
        ital = !ital;
      }
    }
    run(s.slice(i));
    return frag;
  }

  const VET_RE = /\[\[vet\|([^\]]+)\]\]|((?:Discrepancy|Caveat|Owner review|To vet|Vet):[\s\S]*?)(?=\s+(?:Pearl|Application|Mechanism|Added teaching|Discrepancy|Caveat|Owner review|To vet|Vet):|$)/g;
  function renderLine(ln) {
    if (!ln) return document.createTextNode('');
    VET_RE.lastIndex = 0;
    let m = VET_RE.exec(ln);
    if (!m) return renderInline(ln);
    const frag = document.createDocumentFragment();
    let pos = 0;
    while (m) {
      if (m.index > pos) frag.appendChild(renderInline(ln.slice(pos, m.index)));
      const body = m[1] !== undefined ? m[1] : m[2];
      const span = h('span', 'ok-vet');
      span.appendChild(m[1] !== undefined ? renderTerms(body) : renderInline(body));
      frag.appendChild(span);
      pos = m.index + m[0].length;
      m = VET_RE.exec(ln);
    }
    if (pos < ln.length) frag.appendChild(renderInline(ln.slice(pos)));
    return frag;
  }

  function renderText(s) {
    const str = s == null ? '' : String(s);
    const frag = document.createDocumentFragment();
    if (str.indexOf('\n') === -1) {
      frag.appendChild(renderLine(str));
      return frag;
    }
    const parts = str.split('\n');
    for (let i = 0; i < parts.length; i++) {
      if (i > 0) frag.appendChild(document.createElement('br'));
      frag.appendChild(renderLine(parts[i]));
    }
    return frag;
  }

  /* Storage: the one adapter (js/oksat/store.js, loaded before this file;
     viewer.js already needs it to resolve the reviewer). */
  const load = OKSATStore.load;
  const save = OKSATStore.save;
  const hasOwn = Object.prototype.hasOwnProperty;

  const KEYS = [
    ['Space · Enter', 'reveal the answer; once answered, next'],
    ['c', 'show the choices'],
    ['1–9 · a–d', 'pick a choice (once the choices are open)'],
    ['1–4', 'grade a revealed answer, Didn\u2019t know \u2192 Knew it cold'],
    ['Esc · Backspace', 'undo a pick before it locks'],
    ['\u2190 \u2192', 'previous \u00b7 next'],
    ['u', 'next unanswered'],
    ['r', 'random question'],
    ['d', 'detailed explanation'],
    ['h · Esc', 'back to the module menu'],
    ['?', 'show or hide this list'],
  ];

  /* =========================================================
     MOUNT STUDY VIEWER
     ========================================================= */
  window.mountOKSAT = function (rootEl, module, entry, code) {
    if (!rootEl) return;
    if (typeof rootEl.__okCleanup === 'function') rootEl.__okCleanup();

    ensureTermTooltip();

    const meta = (module && module.meta) || {};
    const DOMAINS = (module && module.DOMAINS) || {};
    const CONCEPTS = (module && module.CONCEPTS) || {};
    const slug = (entry && entry.slug) || meta.id || 'module';
    citeSlugs = [slug];
    const reviewer = OKSATStore.norm(code);
    const hasTaxonomy = Object.keys(DOMAINS).length > 0 && Object.keys(CONCEPTS).length > 0;

    const rawItems = (module && (module.ITEMS ?? module.QUESTIONS)) || [];
    const ITEMS = rawItems.map((it) => ({
      ...it,
      type: it.type || 'mcq',
      concepts: Array.isArray(it.concepts) ? it.concepts : [],
      options: Array.isArray(it.options) ? it.options : [],
    }));

    const PROGRESS_KEY = 'oksat:progress:' + slug + ':' + reviewer;

    let initialConcept = null;
    let initialItem = null;
    try {
      const params = new URLSearchParams(window.location.search);
      const c = params.get('c');
      if (c && CONCEPTS[c] && ITEMS.some((q) => q.concepts.includes(c))) initialConcept = c;
      const qid = params.get('q');
      if (qid) initialItem = ITEMS.find((q) => q.id === qid) || null;
    } catch (e) { /* no-op */ }
    if (initialItem) initialConcept = null;

    const getStaleIds = (storedRevs) => {
      const revMap = storedRevs || {};
      const stale = new Set();
      for (let i = 0; i < ITEMS.length; i++) {
        const q = ITEMS[i];
        if ((q.rev || 1) > (revMap[q.id] || 1)) stale.add(q.id);
      }
      return stale;
    };

    const readProgress = () => {
      const p = load(PROGRESS_KEY, {}) || {};
      const answers = { ...(p.answers || {}) };
      const fc = { ...(p.firstCorrect || {}) };
      const md = { ...(p.modes || {}) };
      const revs = { ...(p.revs || {}) };
      let dropped = false;
      getStaleIds(revs).forEach((id) => {
        if (hasOwn.call(answers, id) || hasOwn.call(fc, id) || hasOwn.call(md, id) || hasOwn.call(revs, id)) {
          delete answers[id];
          delete fc[id];
          delete md[id];
          delete revs[id];
          dropped = true;
        }
      });
      Object.keys(answers).forEach((q) => {
        if (answers[q] === 'partial' && md[q] !== 'mcq') fc[q] = null;
      });
      return { answers, firstCorrect: fc, modes: md, revs, dropped };
    };

    const initProg = readProgress();
    let answers = initProg.answers;
    let firstCorrect = initProg.firstCorrect;
    let modes = initProg.modes;
    let revs = initProg.revs;

    // Mount-write guard: write only when stale rev entries were dropped on load.
    if (initProg.dropped) {
      save(PROGRESS_KEY, { v: 1, answers, firstCorrect, modes, revs, updated: new Date().toISOString() });
    }

    let view = initialConcept || initialItem ? 'item' : 'home';
    let keysOpen = false;
    const firstMatch = initialItem || (initialConcept ? (ITEMS.find((q) => q.concepts.includes(initialConcept)) || ITEMS[0]) : ITEMS[0]);
    let currentId = firstMatch ? firstMatch.id : undefined;
    let conceptFilter = initialConcept;
    let showDetailed = false;
    let revealed = false;
    let choicesShown = false;
    let domainFilter = null;
    let pending = null;
    let pendingTimer = null;
    let scrollTimer = null;
    let scrub = null;

    const cardRoot = h('div', 'ok-root');
    const wrapEl = h('div', 'ok-wrap');
    cardRoot.appendChild(wrapEl);
    rootEl.replaceChildren(cardRoot);

    const getFilteredItems = () => {
      if (!conceptFilter) return ITEMS;
      return ITEMS.filter((q) => q.concepts.includes(conceptFilter));
    };

    const shownAttempt = (qId) => (answers[qId] ? { value: answers[qId], correct: firstCorrect[qId], mode: modes[qId] } : null);
    const isOpen = (qId) => !shownAttempt(qId);

    const statusOf = (qId) => {
      const a = shownAttempt(qId);
      if (a) {
        const g = a.mode === 'recall' ? RECALL_GRADES.find((x) => x.id === a.value) : null;
        if (g) return g.label.toLowerCase();
        return a.correct ? 'correct' : 'missed';
      }
      return 'unanswered';
    };

    const getRelatedItems = (currentItem) => {
      if (!currentItem || !currentItem.concepts.length) return [];
      return ITEMS
        .filter((q) => q.id !== currentItem.id)
        .map((q) => ({ q, overlap: q.concepts.filter((c) => currentItem.concepts.includes(c)).length }))
        .filter((x) => x.overlap > 0)
        .sort((a, b) => b.overlap - a.overlap)
        .slice(0, 3)
        .map((x) => x.q);
    };

    // Atomic multi-tab save: always read latest PROGRESS_KEY and merge.
    const recordAnswer = (qId, value, correct, mode) => {
      const latest = readProgress();
      if (latest.answers[qId]) {
        answers = latest.answers;
        firstCorrect = latest.firstCorrect;
        modes = latest.modes;
        revs = latest.revs;
        return;
      }
      const it = ITEMS.find((q) => q.id === qId);
      latest.answers[qId] = value;
      latest.firstCorrect[qId] = correct;
      if (mode) latest.modes[qId] = mode;
      latest.revs[qId] = (it && it.rev) || 1;
      save(PROGRESS_KEY, {
        v: 1,
        answers: latest.answers,
        firstCorrect: latest.firstCorrect,
        modes: latest.modes,
        revs: latest.revs,
        updated: new Date().toISOString(),
      });
      answers = latest.answers;
      firstCorrect = latest.firstCorrect;
      modes = latest.modes;
      revs = latest.revs;
      if (it && it.concepts.length) OKSATStore.recordConceptResult(slug, reviewer, it.concepts, correct);
    };

    const clearPendingTimer = () => {
      if (pendingTimer) { clearTimeout(pendingTimer); pendingTimer = null; }
    };

    const commitPending = (skipRender) => {
      const p = pending;
      if (!p) return;
      pending = null;
      clearPendingTimer();
      recordAnswer(p.qId, p.value, p.correct, p.mode);
      if (!skipRender) render();
    };

    const undoPending = () => {
      if (!pending) return;
      pending = null;
      clearPendingTimer();
      render();
    };

    const propose = (value, correct, mode) => {
      if (shownAttempt(currentId)) return;
      clearPendingTimer();
      pending = { qId: currentId, value, correct, mode };
      pendingTimer = setTimeout(() => commitPending(false), LOCK_MS);
      render();
    };

    const handleSelect = (optionId) => {
      const currentItem = ITEMS.find((q) => q.id === currentId) || ITEMS[0];
      if (!currentItem) return;
      propose(optionId, optionId === currentItem.correct, 'mcq');
    };
    const handleGrade = (grade) => propose(grade.id, grade.correct, 'recall');
    const showChoices = () => { choicesShown = true; render(); };

    const goToItem = (qId) => {
      commitPending(true);
      hideTip();
      currentId = qId;
      showDetailed = false;
      revealed = false;
      choicesShown = false;
      scrub = null;
      view = 'item';
      render();
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        if (cardRoot.scrollTo) cardRoot.scrollTo(0, 0);
      }, 50);
      try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { /* no-op */ }
    };

    const goHome = () => {
      commitPending(true);
      hideTip();
      scrub = null;
      view = 'home';
      render();
    };

    const handleNext = () => {
      const filteredItems = getFilteredItems();
      if (!filteredItems.length) return;
      const idx = filteredItems.findIndex((q) => q.id === currentId);
      goToItem(filteredItems[(idx + 1) % filteredItems.length].id);
    };

    const handlePrev = () => {
      const filteredItems = getFilteredItems();
      if (!filteredItems.length) return;
      const idx = filteredItems.findIndex((q) => q.id === currentId);
      goToItem(filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length].id);
    };

    const handleRandom = () => {
      const filteredItems = getFilteredItems();
      const pool = filteredItems.filter((q) => q.id !== currentId);
      if (!pool.length) return;
      goToItem(pool[Math.floor(Math.random() * pool.length)].id);
    };

    const handleNextOpen = () => {
      const filteredItems = getFilteredItems();
      const currentIdx = filteredItems.findIndex((q) => q.id === currentId);
      const n = filteredItems.length;
      for (let k = 1; k <= n; k++) {
        const q = filteredItems[(Math.max(currentIdx, -1) + k + n) % n];
        if (q && q.id !== currentId && isOpen(q.id)) { goToItem(q.id); return; }
      }
    };

    const jumpToIdx = (idx) => {
      const filteredItems = getFilteredItems();
      const q = filteredItems[idx];
      if (q && q.id !== currentId) goToItem(q.id);
    };

    const handleConceptClick = (conceptId) => {
      conceptFilter = conceptId;
      const first = ITEMS.find((q) => q.concepts.includes(conceptId));
      if (first) goToItem(first.id);
    };

    const startModule = () => {
      conceptFilter = null;
      const first = ITEMS.find((q) => isOpen(q.id)) || ITEMS[0];
      if (first) goToItem(first.id);
    };

    const randomFromHome = () => {
      const r = ITEMS[Math.floor(Math.random() * ITEMS.length)];
      if (r) goToItem(r.id);
    };

    /* ---- Render HomeView ---- */
    function renderHome() {
      const totalAnswered = Object.keys(answers).length;
      const totalCorrect = Object.values(firstCorrect).filter((v) => v === true).length;
      const totalPartial = Object.keys(answers).filter((q) => firstCorrect[q] === null).length;
      const resumeIdx = ITEMS.findIndex((q) => isOpen(q.id));
      const started = totalAnswered > 0;
      const progressPct = ITEMS.length ? (totalAnswered / ITEMS.length) * 100 : 0;
      const title = String(meta.title || 'Study').replace(/\s*\n\s*/g, ' ');
      const nDomains = hasTaxonomy ? Object.keys(DOMAINS).length : 0;
      const nConcepts = hasTaxonomy ? Object.keys(CONCEPTS).length : 0;

      const facts = [ITEMS.length + ' questions'];
      if (nDomains) facts.push(nDomains + ' domains');
      if (nConcepts) facts.push(nConcepts + ' concepts');
      facts.push(started
        ? totalAnswered + ' / ' + ITEMS.length + ' answered \u00b7 ' + totalCorrect + ' right first time' + (totalPartial ? ' \u00b7 ' + totalPartial + ' partial' : '')
        : 'not started');

      const startLabel = started ? (resumeIdx >= 0 ? 'Continue at Q' + (resumeIdx + 1) : 'Continue') : 'Begin';

      const head = h('header', 'ok-home-head', [
        txt('p', 'ok-home-kicker', meta.kicker || 'Self-Assessment'),
        txt('h1', 'ok-home-title', title),
        meta.subtitle ? txt('p', 'ok-home-sub', meta.subtitle) : null,
        h('p', 'ok-home-facts', facts.map((f) => txt('span', '', f))),
      ]);

      if (started) {
        const fill = document.createElement('span');
        fill.style.width = progressPct + '%';
        const meter = h('div', 'ok-home-meter', [fill]);
        meter.setAttribute('role', 'progressbar');
        meter.setAttribute('aria-valuenow', String(totalAnswered));
        meter.setAttribute('aria-valuemin', '0');
        meter.setAttribute('aria-valuemax', String(ITEMS.length));
        meter.setAttribute('aria-label', 'Questions answered');
        head.appendChild(meter);
      }

      const startBtn = h('button', 'ok-btn ok-btn--primary', [
        txt('span', '', startLabel),
        txt('kbd', 'ok-kbd ok-kbd--inv', 'enter'),
      ]);
      startBtn.type = 'button';
      startBtn.addEventListener('click', startModule);

      const randBtn = h('button', 'ok-btn', [
        txt('span', '', 'Random'),
        txt('kbd', 'ok-kbd', 'r'),
      ]);
      randBtn.type = 'button';
      randBtn.addEventListener('click', randomFromHome);

      const actions = h('div', 'ok-home-actions', [startBtn, randBtn]);
      const home = h('div', 'fade-up ok-home', [head, actions]);

      if (hasTaxonomy) {
        const conceptsByDomain = {};
        Object.entries(CONCEPTS).forEach(([id, c]) => {
          (conceptsByDomain[c.domain] = conceptsByDomain[c.domain] || []).push({ id, ...c });
        });
        const conceptCounts = {};
        Object.keys(CONCEPTS).forEach((cId) => {
          conceptCounts[cId] = {
            total: ITEMS.filter((q) => q.concepts.includes(cId)).length,
            answered: ITEMS.filter((q) => q.concepts.includes(cId) && answers[q.id]).length,
          };
        });

        const secH = txt('h2', 'ok-home-label', 'Domains');
        secH.id = 'ok-domains-h';
        const ul = h('ul', 'ok-domains');

        Object.entries(DOMAINS).forEach(([dId, d]) => {
          const domainConcepts = conceptsByDomain[dId] || [];
          const expanded = domainFilter === dId;
          const ids = new Set();
          domainConcepts.forEach((c) => ITEMS.forEach((q) => { if (q.concepts.includes(c.id)) ids.add(q.id); }));
          const domainAnswered = [...ids].filter((id) => answers[id]).length;

          const tick = h('span', 'ok-domain-tick');
          tick.style.backgroundColor = d.color;
          const rowBtn = h('button', 'ok-domain-row', [
            tick,
            txt('span', 'ok-domain-name', d.label),
            txt('span', 'ok-domain-meta', domainConcepts.length + ' concept' + (domainConcepts.length === 1 ? '' : 's') + ' \u00b7 ' + ids.size + ' q' + (domainAnswered > 0 ? ' \u00b7 ' + domainAnswered + ' done' : '')),
            ChevronDown({ size: 16, className: 'ok-domain-chev' }),
          ]);
          rowBtn.type = 'button';
          rowBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
          rowBtn.addEventListener('click', () => {
            domainFilter = expanded ? null : dId;
            render();
          });

          const li = h('li', 'ok-domain', [rowBtn]);
          if (expanded) {
            const body = h('div', 'fade-up ok-domain-body');
            domainConcepts.forEach((c) => {
              const ct = conceptCounts[c.id] || { total: 0, answered: 0 };
              const complete = ct.total > 0 && ct.answered === ct.total;
              const chip = h('button', 'ok-chip', [
                c.label,
                txt('span', 'ok-chip-count', ct.answered + '/' + ct.total),
                complete ? Check({ size: 10, className: 'ok-correct' }) : null,
              ]);
              chip.type = 'button';
              chip.style.backgroundColor = d.hex;
              chip.style.color = d.color;
              chip.addEventListener('click', () => handleConceptClick(c.id));
              body.appendChild(chip);
            });
            li.appendChild(body);
          }
          ul.appendChild(li);
        });

        const sec = h('section', 'ok-home-domains', [secH, ul]);
        sec.setAttribute('aria-labelledby', 'ok-domains-h');
        home.appendChild(sec);
      }

      wrapEl.replaceChildren(home);
    }

    /* ---- Render KeySheet ---- */
    function renderKeySheet() {
      const dl = document.createElement('dl');
      const list = window.OKSAT_FEEDBACK && window.OKSAT_FEEDBACK.live
        ? KEYS.concat([['f', 'spot an error / suggest a fix']])
        : KEYS;
      list.forEach(([k, v]) => {
        const dt = h('dt', '', [txt('kbd', 'ok-kbd', k)]);
        const dd = txt('dd', '', v);
        dl.appendChild(dt);
        dl.appendChild(dd);
      });
      const box = h('div', 'ok-keys fade-up', [dl]);
      box.id = 'ok-keys';
      return box;
    }

    /* ---- Render LockBar ---- */
    function renderLockBar(pendingValue) {
      if (pendingValue == null) return null;
      const g = RECALL_GRADES.find((x) => x.id === pendingValue);
      const pendingLabel = (g && g.label) || String(pendingValue).toUpperCase();
      const msg = h('span', 'ui-font', ['Locking ', txt('b', '', pendingLabel), ' as your first attempt']);
      const undoBtn = h('button', 'ok-btn ok-btn--sm', ['Undo ', txt('span', 'ok-kbd', 'Esc')]);
      undoBtn.type = 'button';
      undoBtn.addEventListener('click', undoPending);
      const timer = h('span', 'ok-lockbar-timer');
      timer.style.animationDuration = LOCK_MS + 'ms';
      const bar = h('div', 'ok-lockbar fade-up', [msg, undoBtn, timer]);
      bar.setAttribute('role', 'status');
      bar.setAttribute('aria-live', 'polite');
      return bar;
    }

    /* ---- Render ItemView ---- */
    function renderItem() {
      const filteredItems = getFilteredItems();
      const currentItem = ITEMS.find((q) => q.id === currentId) || ITEMS[0];
      const currentIdx = filteredItems.findIndex((q) => q.id === currentId);

      if (!currentItem) {
        const menuBtn = h('button', 'ok-btn', [Home({ size: 14 }), txt('span', 'display-font', 'Menu')]);
        menuBtn.type = 'button';
        menuBtn.addEventListener('click', goHome);
        wrapEl.replaceChildren(h('div', 'ok-empty fade-up', [txt('p', '', 'No questions here.'), menuBtn]));
        return;
      }

      const attempt = shownAttempt(currentId);
      const answer = attempt ? attempt.value : undefined;
      const isCorrect = attempt ? attempt.correct : undefined;
      const mode = attempt ? attempt.mode : undefined;
      const answered = !!answer;
      const isRecall = currentItem.type === 'recall';
      const answeredViaRecall = answered && (mode ? mode === 'recall' : isRecall);
      const recallGrade = answeredViaRecall ? RECALL_GRADES.find((g) => g.id === answer) : null;
      const passLike = recallGrade ? recallGrade.correct : isCorrect;
      const pendingValue = pending && pending.qId === currentId ? pending.value : null;

      const correctOption = currentItem.options.find((o) => o.id === currentItem.correct);
      const revealAnswerText = isRecall ? currentItem.answer : (correctOption ? correctOption.text : '');
      const showOptions = !isRecall && (choicesShown || (answered && !answeredViaRecall));
      const showRecallBlock = revealed || (answered && answeredViaRecall);
      const atGate = !isRecall && !answered && !revealed && !choicesShown;

      const filterConcept = conceptFilter ? CONCEPTS[conceptFilter] : null;
      const filterDomain = filterConcept ? DOMAINS[filterConcept.domain] : null;

      const container = h('div', 'fade-up');

      // Top bar
      const homeBtn = h('button', 'ok-item-home', [
        Home({ size: 14 }),
        txt('span', 'display-font ok-item-home-label', 'Menu'),
      ]);
      homeBtn.type = 'button';
      homeBtn.addEventListener('click', goHome);

      const keysBtn = txt('button', 'ok-keys-btn', '?');
      keysBtn.type = 'button';
      keysBtn.setAttribute('aria-expanded', keysOpen ? 'true' : 'false');
      keysBtn.setAttribute('aria-controls', 'ok-keys');
      keysBtn.title = 'Keyboard shortcuts (?)';
      keysBtn.setAttribute('aria-label', 'Keyboard shortcuts');
      keysBtn.addEventListener('click', () => { keysOpen = !keysOpen; render(); });

      const metaDiv = h('div', 'display-font ok-item-meta', [
        currentItem.difficulty ? txt('span', 'ok-ochre', currentItem.difficulty) : null,
        conceptFilter
          ? txt('span', '', 'Filter \u00b7 ' + (filterConcept ? filterConcept.label : conceptFilter))
          : txt('span', '', 'Question ' + (currentIdx + 1) + ' of ' + filteredItems.length),
        keysBtn,
      ]);

      container.appendChild(h('div', 'ok-item-top', [homeBtn, metaDiv]));
      if (keysOpen) container.appendChild(renderKeySheet());

      if (conceptFilter) {
        const clearBtn = h('button', 'ok-filter-clear', [X({ size: 14 })]);
        clearBtn.type = 'button';
        clearBtn.setAttribute('aria-label', 'Clear filter');
        clearBtn.addEventListener('click', () => { conceptFilter = null; render(); });
        const banner = h('div', 'ok-filter-banner fade-up', [
          h('div', 'ok-row-sm', [
            Filter({ size: 12 }),
            txt('span', 'ui-font ok-filter-banner-text', 'Showing ' + filteredItems.length + ' of ' + ITEMS.length + (filterConcept ? ' \u00b7 ' + filterConcept.label : '')),
          ]),
          clearBtn,
        ]);
        if (filterDomain) {
          banner.style.backgroundColor = filterDomain.hex;
          banner.style.color = filterDomain.color;
        }
        container.appendChild(banner);
      }

      if (currentItem.section) container.appendChild(txt('div', 'ui-font ok-item-section', currentItem.section));

      if (currentItem.concepts.length) {
        const chips = h('div', 'ok-item-chips');
        currentItem.concepts.forEach((cId) => {
          const c = CONCEPTS[cId]; if (!c) return;
          const d = DOMAINS[c.domain]; if (!d) return;
          const b = txt('button', 'ok-chip', c.label);
          b.type = 'button';
          b.style.backgroundColor = d.hex;
          b.style.color = d.color;
          b.addEventListener('click', () => handleConceptClick(cId));
          chips.appendChild(b);
        });
        container.appendChild(chips);
      }

      // Stem card
      const stemP = h('p', 'display-font ok-stem');
      stemP.appendChild(renderText(currentItem.stem));
      const stemCard = h('div', 'ok-card ok-stem-card', [stemP]);

      if (currentItem.image) {
        const img = document.createElement('img');
        img.className = 'ok-item-img';
        img.src = currentItem.image;
        img.alt = currentItem.imageAlt || '';
        stemCard.appendChild(h('div', 'ok-stem-img-wrap', [img]));
      }

      if (atGate) {
        const revBtn = h('button', 'ok-btn ok-btn--primary ok-btn--block', [
          Eye({ size: 15 }),
          txt('span', 'display-font ok-btn-label', 'Reveal answer'),
        ]);
        revBtn.type = 'button';
        revBtn.addEventListener('click', () => { revealed = true; render(); });

        const chBtn = h('button', 'ok-btn ok-btn--block', [
          Layers({ size: 15, className: 'ok-ochre' }),
          txt('span', 'display-font ok-btn-label', 'Show the choices'),
        ]);
        chBtn.type = 'button';
        chBtn.addEventListener('click', showChoices);

        stemCard.appendChild(h('div', 'ok-gate fade-up', [
          txt('p', 'ui-font ok-gate-hint', "Work out your answer from memory first, then reveal it \u2014 or open the choices if you'd rather pick."),
          revBtn,
          chBtn,
        ]));
      }

      if (isRecall && !revealed && !answered) {
        const revBtn = h('button', 'ok-btn ok-btn--primary ok-btn--block', [
          Eye({ size: 15 }),
          txt('span', 'display-font ok-btn-label', 'Reveal answer'),
        ]);
        revBtn.type = 'button';
        revBtn.addEventListener('click', () => { revealed = true; render(); });
        stemCard.appendChild(h('div', 'ok-recall-block', [revBtn]));
      }

      if (showRecallBlock) {
        const ansDiv = h('div', 'ok-recall-answer');
        ansDiv.appendChild(renderText(revealAnswerText));
        const recBlock = h('div', 'ok-recall-block fade-up', [
          txt('div', 'display-font ok-recall-label', 'Answer'),
          ansDiv,
        ]);

        if (!answered) {
          const gradesDiv = h('div', 'ok-grades');
          RECALL_GRADES.forEach((g, i) => {
            const picked = pendingValue === g.id;
            const dim = pendingValue != null && !picked ? ' is-dim' : '';
            const gb = h('button', 'ok-btn ok-grade ok-grade--' + g.color + dim, [
              txt('span', 'display-font ok-grade-num', String(i + 1)),
              txt('span', 'display-font ok-grade-label', g.label),
            ]);
            gb.type = 'button';
            gb.setAttribute('aria-pressed', picked ? 'true' : 'false');
            gb.addEventListener('click', () => handleGrade(g));
            gradesDiv.appendChild(gb);
          });
          recBlock.appendChild(h('div', 'ok-recall-prompt', [
            txt('div', 'display-font ok-eyebrow ok-recall-prompt-label', 'Did you know it?'),
            gradesDiv,
            renderLockBar(pendingValue),
          ]));
        }
        stemCard.appendChild(recBlock);
      }

      if (showOptions) {
        const optsDiv = h('div', 'ok-options');
        optsDiv.setAttribute('role', 'radiogroup');
        optsDiv.setAttribute('aria-label', 'Answer options');
        if (currentItem.options.length) {
          currentItem.options.forEach((opt) => {
            const isPending = !answered && pendingValue === opt.id;
            const isSelected = answer === opt.id || isPending;
            const isCorrectOption = opt.id === currentItem.correct;
            const showAsCorrect = answered && isCorrectOption;
            const showAsIncorrect = answered && isSelected && !isCorrectOption;

            let stateCls = '';
            if (showAsCorrect) stateCls = ' is-correct';
            else if (showAsIncorrect) stateCls = ' is-incorrect';
            else if (answered) stateCls = ' is-muted';
            else if (isPending) stateCls = ' is-pending';

            const optBtn = h('button', 'ok-option' + stateCls, [
              txt('div', 'display-font ok-option-id', String(opt.id).toUpperCase()),
              txt('div', 'ok-option-text', opt.text),
              showAsCorrect ? Check({ size: 16, className: 'ok-option-icon ok-correct' }) : null,
              showAsIncorrect ? X({ size: 16, className: 'ok-option-icon ok-incorrect' }) : null,
            ]);
            optBtn.type = 'button';
            optBtn.setAttribute('role', 'radio');
            optBtn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
            optBtn.disabled = answered;
            optBtn.addEventListener('click', () => handleSelect(opt.id));
            optsDiv.appendChild(optBtn);
          });
        } else {
          optsDiv.appendChild(txt('p', 'ok-options-empty', 'No options provided for this question.'));
        }
        const lb = renderLockBar(pendingValue);
        if (lb) optsDiv.appendChild(lb);
        stemCard.appendChild(optsDiv);
      }

      container.appendChild(stemCard);

      // Feedback stack
      if (answered) {
        const tone = recallGrade ? recallGrade.color : (isCorrect ? 'correct' : 'incorrect');
        const head = h('div', 'ok-feedback-head');
        if (recallGrade) {
          if (recallGrade.correct !== null) head.appendChild((passLike ? Check : X)({ size: 16, className: 'ok-feedback-icon' }));
          head.appendChild(txt('span', 'display-font ok-feedback-verdict', recallGrade.label));
        } else if (isCorrect) {
          head.appendChild(Check({ size: 16, className: 'ok-correct' }));
          head.appendChild(txt('span', 'display-font ok-feedback-verdict ok-correct', 'Correct'));
          head.appendChild(txt('span', 'ok-feedback-note', '\u00b7 with the choices'));
        } else {
          head.appendChild(X({ size: 16, className: 'ok-incorrect' }));
          head.appendChild(txt('span', 'display-font ok-feedback-verdict ok-incorrect', 'Not Quite'));
          head.appendChild(txt('span', 'ok-feedback-note', '\u00b7 Answer: ' + (currentItem.correct ? String(currentItem.correct).toUpperCase() : '\u2014')));
        }

        const fbCard = h('div', 'ok-feedback ok-feedback--' + tone, [head]);

        if (!answeredViaRecall && !isCorrect && currentItem.distractorNotes && answer && currentItem.distractorNotes[answer]) {
          const dBody = h('p', 'ok-distractor-body');
          dBody.appendChild(renderText(currentItem.distractorNotes[answer]));
          fbCard.appendChild(h('div', 'ok-distractor', [
            txt('div', 'ui-font ok-distractor-label', 'Your distractor \u00b7 ' + String(answer).toUpperCase()),
            dBody,
          ]));
        }

        const briefP = h('p', 'ok-feedback-brief');
        briefP.appendChild(renderText(currentItem.brief));
        fbCard.appendChild(briefP);

        if (currentItem.reference) fbCard.appendChild(txt('p', 'ui-font ok-feedback-ref', currentItem.reference));

        const skLinks = (currentItem.skoto || []).map((p) => ({ p, tag: null }))
          .concat((currentItem.options || []).filter((o) => o.skoto && o.id !== currentItem.correct).map((o) => ({ p: o.skoto, tag: String(o.id).toUpperCase() })))
          .filter((l) => skotoHref(l.p));
        if (skLinks.length) {
          const ul = h('ul', 'ok-skoto-list');
          skLinks.forEach((l) => {
            const a = txt('a', 'ok-skoto-link', skotoTitle(l.p));
            a.href = skotoHref(l.p);
            a.target = '_blank';
            a.rel = 'noopener';
            ul.appendChild(h('li', '', [
              l.tag ? txt('span', 'ok-skoto-tag', 'Choice ' + l.tag + ': ') : null,
              a,
            ]));
          });
          fbCard.appendChild(h('div', 'ui-font ok-skoto-box', [
            txt('div', 'ok-skoto-head', 'In sk.oto'),
            ul,
          ]));
        }

        const fbStack = h('div', 'ok-feedback-stack fade-up', [fbCard]);
        fbStack.setAttribute('aria-live', 'polite');

        if (currentItem.detailed) {
          const detBtn = h('button', 'ok-btn ok-btn--block ok-btn--between', [
            h('span', 'ok-row-sm', [
              Sparkles({ size: 14, className: 'ok-ochre' }),
              txt('span', 'display-font ok-btn-label', showDetailed ? 'Hide detailed explanation' : 'Read detailed explanation'),
            ]),
            ChevronDown({ size: 16, className: 'ok-detail-chev' + (showDetailed ? ' is-open' : '') }),
          ]);
          detBtn.type = 'button';
          detBtn.addEventListener('click', () => { showDetailed = !showDetailed; render(); });
          fbStack.appendChild(detBtn);

          if (showDetailed) {
            const detP = h('p', 'ok-detail-body');
            detP.appendChild(renderText(currentItem.detailed));
            const detCard = h('div', 'ok-card ok-card--pad fade-up', [detP]);
            if (currentItem.explanationImage) {
              const eImg = document.createElement('img');
              eImg.className = 'ok-item-img';
              eImg.src = currentItem.explanationImage;
              eImg.alt = currentItem.explanationImageAlt || '';
              detCard.appendChild(h('div', 'ok-detail-img-wrap', [eImg]));
            }
            fbStack.appendChild(detCard);
          }
        }

        const relatedItems = getRelatedItems(currentItem);
        if (relatedItems.length) {
          const relList = h('div', 'ok-related-list');
          relatedItems.forEach((q) => {
            const isAns = hasOwn.call(answers, q.id);
            const wc = firstCorrect[q.id];
            const statusIcon = isAns
              ? (wc === true ? Check({ size: 11, className: 'ok-correct' }) : wc === null ? h('span', 'ok-partial-dot') : X({ size: 11, className: 'ok-incorrect' }))
              : null;
            if (statusIcon && wc === null) statusIcon.setAttribute('aria-label', 'partial');
            const relBtn = h('button', 'ok-related-item', [
              h('div', 'ok-related-badge', [
                txt('div', 'display-font ok-related-id', String(q.id).replace(/^q/i, 'Q')),
                statusIcon,
              ]),
              txt('div', 'ok-related-stem', q.stem),
              ArrowRight({ size: 14, className: 'ok-related-arrow' }),
            ]);
            relBtn.type = 'button';
            relBtn.addEventListener('click', () => goToItem(q.id));
            relList.appendChild(relBtn);
          });
          fbStack.appendChild(h('div', 'ok-card ok-card--pad', [
            h('div', 'ok-related-head', [
              Layers({ size: 14, className: 'ok-ochre' }),
              txt('span', 'display-font ok-related-title', 'Explore Related'),
            ]),
            relList,
          ]));
        }

        container.appendChild(fbStack);
      }

      // Navigation row
      const prevBtn = h('button', 'ok-btn ok-btn--flex', [ChevronLeft({ size: 16 }), txt('span', 'display-font ok-btn-label', 'Prev')]);
      prevBtn.type = 'button';
      prevBtn.addEventListener('click', handlePrev);

      const randBtn = h('button', 'ok-btn', [Shuffle({ size: 16, className: 'ok-muted' })]);
      randBtn.type = 'button';
      randBtn.title = 'Random';
      randBtn.setAttribute('aria-label', 'Random question');
      randBtn.addEventListener('click', handleRandom);

      const nextBtn = h('button', 'ok-btn ok-btn--primary ok-btn--flex', [txt('span', 'display-font ok-btn-label', answered ? 'Next' : 'Skip'), ChevronRight({ size: 16 })]);
      nextBtn.type = 'button';
      nextBtn.addEventListener('click', handleNext);

      container.appendChild(h('div', 'ok-nav-row', [prevBtn, randBtn, nextBtn]));

      // Next unanswered
      const openCount = filteredItems.filter((q) => isOpen(q.id)).length;
      const others = openCount - (answered ? 0 : 1);
      const openLabel = others > 0 ? 'Next unanswered \u00b7 ' + openCount + ' left' : (openCount ? 'This is the last unanswered' : 'All answered');
      const nextOpenBtn = h('button', 'ok-btn ok-btn--block ok-next-open', [txt('span', 'display-font ok-next-open-label', openLabel)]);
      nextOpenBtn.type = 'button';
      nextOpenBtn.disabled = others < 1;
      nextOpenBtn.title = 'Next unanswered (u)';
      nextOpenBtn.addEventListener('click', handleNextOpen);
      container.appendChild(nextOpenBtn);

      // Jump slider
      const total = filteredItems.length;
      if (total > 1) {
        const previewFor = (idx) => {
          const q = filteredItems[idx];
          return q ? 'Q' + (idx + 1) + ' of ' + total + (q.section ? ' \u00b7 ' + q.section : '') + ' \u00b7 ' + statusOf(q.id) : '';
        };
        const idx0 = scrub != null ? scrub : Math.max(currentIdx, 0);
        const initPreview = previewFor(idx0);
        const previewSpan = txt('span', 'ok-jump-preview', initPreview);
        const range = document.createElement('input');
        range.type = 'range';
        range.className = 'ok-jump-range';
        range.min = '1';
        range.max = String(total);
        range.step = '1';
        range.value = String(idx0 + 1);
        range.setAttribute('aria-label', 'Jump to question');
        range.setAttribute('aria-valuetext', initPreview);

        range.addEventListener('input', () => {
          scrub = Number(range.value) - 1;
          const pText = previewFor(scrub);
          previewSpan.textContent = pText;
          range.setAttribute('aria-valuetext', pText);
        });
        const commitJump = () => {
          if (scrub != null) {
            const i = scrub;
            scrub = null;
            jumpToIdx(i);
          }
        };
        range.addEventListener('pointerup', commitJump);
        range.addEventListener('keyup', commitJump);
        range.addEventListener('touchend', commitJump);
        range.addEventListener('blur', commitJump);

        container.appendChild(h('div', 'ok-jump', [
          h('div', 'ok-jump-head', [txt('span', 'display-font', 'Jump to'), previewSpan]),
          range,
        ]));
      }

      // Dot row
      const dotRow = h('div', 'ok-dotrow');
      dotRow.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < total; i++) {
        const q = filteredItems[i];
        if (!q) continue;
        const isCurrent = i === currentIdx;
        const isAns = hasOwn.call(answers, q.id);
        const wc = firstCorrect[q.id];
        let cls = 'ok-dot';
        if (isAns) cls += wc === true ? ' is-correct' : wc === null ? ' is-partial' : ' is-incorrect';
        if (isCurrent) cls += ' is-current';
        dotRow.appendChild(h('div', cls));
      }
      container.appendChild(dotRow);

      // Feedback hook
      if (window.OKSATFeedback && typeof window.OKSATFeedback.itemBar === 'function') {
        const fb = window.OKSATFeedback.itemBar({
          surface: 'oksat-study',
          slug: slug,
          subspecialty: (entry && entry.subspecialty) || '',
          itemId: currentItem.id,
          item: currentItem,
          notes: (currentItem.skoto || []).map(skotoHref).filter(Boolean),
          title: String(meta.title || (entry && entry.title) || slug).replace(/\s*\n\s*/g, ' '),
        });
        if (fb) container.appendChild(fb);
      }

      wrapEl.replaceChildren(container);
    }

    function render() {
      if (view === 'home') renderHome();
      else renderItem();
    }

    /* ---- Keyboard & window listeners ---- */
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tgt = e.target;
      if (tgt && tgt.matches && tgt.matches('input, textarea, select, [contenteditable]')) return;
      if (view === 'home') {
        if (tgt && tgt.closest && tgt.closest('button, a, summary')) return;
        if (e.key === 'Enter') { e.preventDefault(); startModule(); return; }
        if (e.key === 'r') { e.preventDefault(); randomFromHome(); return; }
        return;
      }
      const currentItem = ITEMS.find((q) => q.id === currentId) || ITEMS[0];
      if (view !== 'item' || !currentItem) return;
      const key = e.key;
      if (key === '?') { e.preventDefault(); keysOpen = !keysOpen; render(); return; }
      if (key === 'Escape' && keysOpen) { e.preventDefault(); keysOpen = false; render(); return; }
      if (key === 'f' && window.OKSATFeedback && window.OKSAT_FEEDBACK && window.OKSAT_FEEDBACK.live === true) {
        e.preventDefault();
        window.OKSATFeedback.toggleActive(rootEl);
        return;
      }

      const answered = !!shownAttempt(currentId);
      const isRecall = currentItem.type === 'recall';

      if (pending && pending.qId === currentId) {
        if (key === 'Escape' || key === 'Backspace') { e.preventDefault(); undoPending(); return; }
        if (key === ' ' || key === 'Enter') { e.preventDefault(); commitPending(false); return; }
      }

      if (key === 'ArrowLeft') { e.preventDefault(); handlePrev(); return; }
      if (key === 'ArrowRight') { e.preventDefault(); handleNext(); return; }
      if (key === 'h' || key === 'Escape') {
        e.preventDefault();
        if (key === 'Escape' && conceptFilter) { conceptFilter = null; render(); return; }
        goHome();
        return;
      }
      if (key === 'r') { e.preventDefault(); handleRandom(); return; }
      if (key === 'u') { e.preventDefault(); handleNextOpen(); return; }
      if (key === 'd' && answered && currentItem.detailed) { e.preventDefault(); showDetailed = !showDetailed; render(); return; }

      if (!isRecall && !answered && !revealed && !choicesShown && (key === 'c' || key === 'C')) {
        e.preventDefault();
        showChoices();
        return;
      }
      if (!isRecall && choicesShown && !answered && currentItem.options.length) {
        let opt = null;
        if (/^[1-9]$/.test(key)) opt = currentItem.options[parseInt(key, 10) - 1];
        else opt = currentItem.options.find((o) => String(o.id).toLowerCase() === key.toLowerCase());
        if (opt) { e.preventDefault(); handleSelect(opt.id); return; }
      }
      if (revealed && !choicesShown && !answered && /^[1-4]$/.test(key)) {
        e.preventDefault();
        handleGrade(RECALL_GRADES[parseInt(key, 10) - 1]);
        return;
      }
      if (key === ' ' || key === 'Enter') {
        e.preventDefault();
        if (!revealed && !choicesShown && !answered) { revealed = true; render(); return; }
        if (answered) handleNext();
      }
    };

    const onStorage = (e) => {
      if (e.key === PROGRESS_KEY) {
        const p = readProgress();
        answers = p.answers;
        firstCorrect = p.firstCorrect;
        modes = p.modes;
        revs = p.revs;
        render();
      }
    };

    const flush = () => {
      if (!pending) return;
      commitPending(false);
    };
    const onVis = () => {
      if (document.visibilityState === 'hidden') flush();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('storage', onStorage);
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', onVis);

    rootEl.__okCleanup = () => {
      clearPendingTimer();
      if (scrollTimer) { clearTimeout(scrollTimer); scrollTimer = null; }
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', onVis);
      hideTip();
    };

    render();
  };
})();
