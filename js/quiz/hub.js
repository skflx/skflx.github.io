/* =============================================================
   js/quiz/hub.js — quiz.html: one fold per subspecialty (plus the hub-only
   Operate and Trauma groups), one row per topic (a guide and its question modules), a
   filter over every topic, Resume, weak concepts, and the settings modal.
   Reads progress only through window.QuizStore. No markup from data:
   every string reaches the DOM as textContent.
   ============================================================= */
(function () {
  QuizPrefs.mountThemeToggle(document.getElementById('theme-toggle'));
  /* The Aa menu also opens the progress dialog: display and data settings in one control. */
  QuizPrefs.mountFontPicker(document.getElementById('font-picker'), [
    { id: 'settings-btn', label: 'Progress and backup…', hint: 'reset · export', onClick: function () { openSettings(); } },
  ]);

  var today = QuizStore.today();
  var reviewer = QuizStore.reviewer();
  /* `unlisted: true` keeps a module or guide reachable by its own URL but out of
     the hub: no card, and nothing it holds reaches the hub's counts or banner. */
  function listed(x) { return !!x && x.unlisted !== true; }
  var manifest = (window.QUIZ_MANIFEST || []).filter(listed);
  var subs = window.QUIZ_SUBSPECIALTIES || {};

  /* ---- per-module local state (answered count) ---- */
  function stateFor(slug) {
    var progress = QuizStore.load('quiz:progress:' + slug + ':' + reviewer, {}) || {};
    return { answered: Object.keys(progress.answers || {}).length, updated: String(progress.updated || '') };
  }
  var guides = (window.QUIZ_GUIDES || []).filter(listed);
  function guideTotals(g) {
    var total = 0, mins = 0;
    g.chapters.forEach(function (c) { total += c.sections || 0; mins += c.min || 0; });
    return { total: total, mins: mins, chapters: g.chapters.filter(function (c) { return c.sections; }).length };
  }
  function hue(h) { return /^#[0-9a-fA-F]{3,8}$/.test(h || '') ? h : ''; }

  /* ---- topics: a guide and its question modules are one row. A guide pairs with
     the modules named in its `modules`, else with the module of its own slug; a
     module no guide claims is a topic of its own. ---- */
  var bySlug = {};
  manifest.forEach(function (m) { bySlug[m.slug] = m; });
  var claimed = {}, topics = [];
  guides.forEach(function (g) {
    var ms = (Array.isArray(g.modules) ? g.modules : [g.slug]).map(function (s) { return bySlug[s]; }).filter(Boolean);
    ms.forEach(function (m) { claimed[m.slug] = 1; });
    topics.push({ guide: g, mods: ms, base: g, title: ms.length === 1 && ms[0].slug === g.slug ? ms[0].title : g.title });
  });
  manifest.forEach(function (m) { if (!claimed[m.slug]) topics.push({ guide: null, mods: [m], base: m, title: m.title }); });
  topics.forEach(function (t) {
    t.draft = (t.guide && t.guide.draft === true) || t.mods.some(function (m) { return m.draft === true; });
    t.find = [t.title, t.base.desc, t.base.kicker].concat(t.mods.map(function (m) { return m.title + ' ' + m.desc; })).join(' ').toLowerCase();
    var d = 0, n = 0;
    if (t.guide) { t.gt = guideTotals(t.guide); t.gd = Object.keys(QuizStore.getLearn(t.guide.slug, reviewer).done).length; d += t.gd; n += t.gt.total; }
    t.ms = t.mods.map(function (m) { var st = stateFor(m.slug); d += st.answered; n += m.count; return st; });
    t.done = d; t.of = n;
    t.q = t.mods.reduce(function (a, m) { return a + m.count; }, 0);
  });
  topics.sort(function (a, b) { return a.title.localeCompare(b.title); });

  /* ---- groups: one fold per subspecialty, except entries whose `group` names a
     hub-only fold: 'operate' (operative guides, listed first) or 'trauma' (after
     Facial Plastics). Each keeps its subspecialty's hue and Wiki link. ---- */
  var EXTRA = { operate: { label: 'Operate' }, trauma: { label: 'Trauma', after: 'fprs' }, other: { label: 'Other' } };
  function groupOf(x) {
    if (x.group === 'operate' || x.group === 'trauma') return x.group;
    return subs[x.subspecialty] ? x.subspecialty : 'other';
  }
  var order = ['operate'];
  Object.keys(subs).forEach(function (k) {
    order.push(k);
    if (k === EXTRA.trauma.after) order.push('trauma');
  });
  if (order.indexOf('trauma') === -1) order.push('trauma');
  order.push('other');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function meter(done, of) {
    var b = el('span', 'hub-bar'), f = el('span');
    f.style.width = Math.round(done / of * 100) + '%';
    b.appendChild(f);
    return b;
  }
  function chevron() {
    var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('width', '16'); svg.setAttribute('height', '16'); svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'ok-domain-chev');
    path.setAttribute('d', 'm6 9 6 6 6-6'); path.setAttribute('fill', 'none'); path.setAttribute('stroke', 'currentColor'); path.setAttribute('stroke-width', '2');
    svg.appendChild(path);
    return svg;
  }
  /* The ways into a topic: its guide, then each question module. */
  function act(kind, href, label, facts, done, of, title) {
    var a = el('a', 'hub-act');
    a.dataset.kind = kind;
    a.href = href;
    if (title) a.title = title;
    a.appendChild(el('span', 'hub-act-k', label));
    a.appendChild(el('span', 'hub-act-n', done > 0 ? done + ' / ' + of : facts));
    if (done > 0) a.appendChild(meter(done, of));
    return a;
  }
  /* Short labels for a guide's modules when it has more than one. */
  function modLabel(m) { return String(m.title).replace(/^Rhinosinusitis:\s*/, '').replace(/ and Allergy Testing$/, ' testing'); }
  function topicRow(t) {
    var row = el('div', 'hub-topic');
    var info = subs[t.base.subspecialty];
    var tick = el('span', 'hub-topic-tick');
    tick.style.background = hue(info && info.hue) || 'currentColor';
    row.appendChild(tick);
    var head = el('div', 'hub-topic-title');
    var link = el('a', '', t.title);
    link.href = t.guide ? 'quiz-learn.html?g=' + encodeURIComponent(t.guide.slug) : 'quiz-study.html?m=' + encodeURIComponent(t.mods[0].slug);
    head.appendChild(link);
    /* `draft: true` on the guide or any of its modules: a visible Draft badge (docs/decisions.md section 9). */
    if (t.draft) head.appendChild(el('span', 'module-draft', 'Draft: in progress'));
    if (t.guide && /journal club/i.test(t.guide.kicker || '')) head.appendChild(el('span', 'hub-topic-tag', 'Journal club'));
    row.appendChild(head);
    var acts = el('div', 'hub-acts');
    if (t.guide) {
      acts.appendChild(act('guide', 'quiz-learn.html?g=' + encodeURIComponent(t.guide.slug), 'Guide',
        t.gt.chapters + ' ch', t.gd, t.gt.total, t.gt.chapters + ' chapters · ~' + Math.round(t.gt.mins / 6) / 10 + ' h' + (t.gd ? ' · ' + t.gd + ' / ' + t.gt.total + ' sections' : '')));
    }
    t.mods.forEach(function (m, i) {
      acts.appendChild(act('module', 'quiz-study.html?m=' + encodeURIComponent(m.slug), t.mods.length > 1 ? modLabel(m) : 'Questions',
        m.count + ' Q', t.ms[i].answered, m.count, m.title + ' · ' + m.count + ' questions'));
    });
    row.appendChild(acts);
    row.title = t.base.desc || '';
    return row;
  }

  var root = document.getElementById('groups');
  var folds = [];
  order.forEach(function (key) {
    var ts = topics.filter(function (t) { return groupOf(t.base) === key; });
    if (!ts.length) return;
    var info = subs[key] || EXTRA[key];
    var nG = ts.filter(function (t) { return t.guide; }).length, nQ = 0, d = 0, n = 0;
    ts.forEach(function (t) { nQ += t.q; d += t.done; n += t.of; });

    var li = el('li', 'ok-domain hub-fold');
    li.id = 'g-' + key;
    var row = el('button', 'ok-domain-row');
    row.type = 'button';
    row.setAttribute('aria-expanded', 'false');
    row.setAttribute('aria-controls', 'gb-' + key);
    var tick = el('span', 'ok-domain-tick');
    tick.style.background = hue(subs[key] && subs[key].hue) || 'currentColor';
    row.appendChild(tick);
    row.appendChild(el('span', 'ok-domain-name', info.label));
    var meta = el('span', 'ok-domain-meta hub-fold-meta');
    meta.appendChild(el('span', '', [ts.length + (ts.length === 1 ? ' topic' : ' topics')]
      .concat(nG ? [nG + (nG === 1 ? ' guide' : ' guides')] : []).concat([nQ + ' Q']).join(' · ')));
    if (d > 0) meta.appendChild(meter(d, n));
    row.appendChild(meta);
    row.appendChild(chevron());
    var body = el('div', 'hub-fold-body');
    body.id = 'gb-' + key;
    body.hidden = true;
    var rows = ts.map(function (t) { var r = topicRow(t); body.appendChild(r); return { t: t, el: r }; });
    li.appendChild(row);
    li.appendChild(body);
    root.appendChild(li);
    var f = { key: key, li: li, row: row, body: body, rows: rows, open: false };
    row.addEventListener('click', function () { setOpen(f, !f.open); });
    folds.push(f);
  });
  function setOpen(f, open) {
    f.open = open;
    f.row.setAttribute('aria-expanded', String(open));
    f.body.hidden = !open;
  }

  /* Open all / close all, and a filter over every topic's titles and descriptions:
     while it has text, every fold with a match opens and shows only its matches. */
  var tools = document.getElementById('hub-tools');
  var filter = document.getElementById('hub-filter');
  var allBtn = document.getElementById('hub-all');
  var empty = document.getElementById('hub-empty');
  function syncAll() { allBtn.textContent = folds.every(function (f) { return f.open; }) ? 'Close all' : 'Open all'; }
  allBtn.addEventListener('click', function () {
    var open = allBtn.textContent === 'Open all';
    folds.forEach(function (f) { setOpen(f, open); });
    syncAll();
  });
  folds.forEach(function (f) { f.row.addEventListener('click', syncAll); });
  var saved = null;
  filter.addEventListener('input', function () {
    var q = filter.value.trim().toLowerCase();
    if (q && !saved) saved = folds.map(function (f) { return f.open; });
    var hits = 0;
    folds.forEach(function (f, i) {
      var n = 0;
      f.rows.forEach(function (r) { var on = !q || r.t.find.indexOf(q) !== -1; r.el.hidden = !on; if (on) n++; });
      f.li.hidden = !!q && n === 0;
      hits += n;
      setOpen(f, q ? n > 0 : (saved ? saved[i] : f.open));
    });
    if (!q) saved = null;
    empty.hidden = hits > 0;
    allBtn.hidden = !!q;
    syncAll();
  });
  if (folds.length) tools.hidden = false;

  /* A hash naming a group (the one-pager links #g-otology and so on) opens it. */
  function openHash() {
    var id = (location.hash || '').slice(1);
    folds.forEach(function (f) {
      if ('g-' + f.key === id) {
        setOpen(f, true);
        syncAll();
        try { f.li.scrollIntoView(); } catch (e) {}
      }
    });
  }
  openHash();
  window.addEventListener('hashchange', openHash);

  /* ---- resume: the module or guide touched last, while it is unfinished ---- */
  var last = null;
  function consider(c) { if (c.updated && (!last || c.updated > last.updated)) last = c; }
  manifest.forEach(function (m) {
    var st = stateFor(m.slug);
    if (st.answered > 0 && st.answered < m.count) {
      consider({ updated: st.updated, title: m.title, href: 'quiz-study.html?m=' + encodeURIComponent(m.slug), meta: st.answered + ' / ' + m.count + ' answered' });
    }
  });
  guides.forEach(function (g) {
    var rec = QuizStore.getLearn(g.slug, reviewer) || {};
    var total = 0;
    g.chapters.forEach(function (c) { total += c.sections || 0; });
    var done = Object.keys(rec.done || {}).length;
    var at = rec.ui && rec.ui.last ? g.chapters.filter(function (c) { return c.id === rec.ui.last; })[0] : null;
    if (done > 0 && done < total) {
      consider({
        updated: String(rec.updated || ''), title: g.title,
        href: 'quiz-learn.html?g=' + encodeURIComponent(g.slug) + (at ? '&c=' + encodeURIComponent(at.id) : ''),
        meta: (at && at.short ? at.short + ' · ' : '') + done + ' / ' + total + ' sections',
      });
    }
  });
  var resumeEl = document.getElementById('resume');
  if (last && resumeEl) {
    resumeEl.href = last.href;
    resumeEl.querySelector('.hub-resume-title').textContent = last.title;
    resumeEl.querySelector('.hub-resume-meta').textContent = last.meta;
    resumeEl.hidden = false;
  }

  /* ---- weak concepts: lowest accuracy among concepts tried 3+ times and missed at
     least once. Read from stored mastery only (no module file is loaded here), so
     the concept shows by its id. ---- */
  var weak = [];
  manifest.forEach(function (m) {
    var cs = QuizStore.getConceptMastery(m.slug, reviewer).concepts || {};
    Object.keys(cs).forEach(function (id) {
      var c = cs[id] || {};
      if ((c.seen || 0) >= 3 && (c.lapses || 0) > 0) {
        weak.push({ slug: m.slug, title: m.title, id: id, acc: (c.correct || 0) / c.seen });
      }
    });
  });
  weak.sort(function (a, b) { return a.acc - b.acc; });
  if (weak.length) {
    var weakList = document.getElementById('weak-list');
    weak.slice(0, 8).forEach(function (w) {
      var a = document.createElement('a');
      a.className = 'rv-link';
      a.href = 'quiz-study.html?m=' + encodeURIComponent(w.slug) + '&c=' + encodeURIComponent(w.id);
      a.textContent = w.title + ' · ' + w.id;
      weakList.appendChild(a);
    });
    document.getElementById('weak').hidden = false;
  }

  /* Ask the browser not to evict this site's storage; the answer does not matter. */
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}

  /* ---- settings modal ---- */
  var overlay = document.getElementById('settings-overlay');
  function openSettings() { overlay.hidden = false; }
  function closeSettings() { overlay.hidden = true; }
  document.getElementById('settings-close').addEventListener('click', closeSettings);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSettings(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !overlay.hidden) closeSettings();
  });

  var resetBtn = document.getElementById('reset-local');
  var resetStatus = document.getElementById('reset-status');
  var armed = false;
  resetBtn.addEventListener('click', function () {
    if (!armed) {
      armed = true;
      resetBtn.textContent = 'Confirm reset';
      resetStatus.textContent = 'Click again to erase all local progress.';
      setTimeout(function () {
        if (!armed) return;
        armed = false;
        resetBtn.textContent = 'Reset…';
        resetStatus.textContent = '';
      }, 5000);
      return;
    }
    armed = false;
    resetBtn.textContent = 'Reset…';
    var n = QuizStore.resetLocal(reviewer);
    resetStatus.textContent = n + ' local record' + (n === 1 ? '' : 's') + ' cleared. Reloading…';
    setTimeout(function () { location.reload(); }, 900);
  });

  /* ---- backup: every quiz:* key as one JSON file ---- */
  var backupStatus = document.getElementById('backup-status');
  function say(msg, bad) {
    backupStatus.textContent = msg;
    backupStatus.className = 'ok-status ' + (bad ? 'bad' : 'good');
  }
  document.getElementById('export-progress').addEventListener('click', function () {
    var out = {};
    QuizStore.keysWithPrefix('quiz:').forEach(function (k) {
      try { out[k] = localStorage.getItem(k); } catch (e) {}
    });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: 'application/json' }));
    a.download = 'quiz-progress-' + today + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    say(Object.keys(out).length + ' records exported.');
  });
  var importFile = document.getElementById('import-file');
  document.getElementById('import-progress').addEventListener('click', function () { importFile.click(); });
  importFile.addEventListener('change', function () {
    var f = importFile.files && importFile.files[0];
    importFile.value = '';
    if (!f) return;
    f.text().then(function (text) {
      var data = JSON.parse(text);
      var keys = data && typeof data === 'object' && !Array.isArray(data) ? Object.keys(data) : [];
      /* 'oksat:' = a backup exported before the tool was renamed */
      if (!keys.length || !keys.every(function (k) { return /^(quiz|oksat):/.test(k) && typeof data[k] === 'string'; })) {
        throw new Error('bad shape');
      }
      if (!confirm('Merge ' + keys.length + ' records from this file into local progress? Records with the same key will be overwritten; other local records are kept.')) { say('Import cancelled.'); return; }
      var n = 0;
      keys.forEach(function (k) { if (QuizStore.setRaw(k.replace(/^oksat:/, 'quiz:'), data[k])) n++; });
      say(n + ' records imported. Reloading…');
      setTimeout(function () { location.reload(); }, 900);
    }).catch(function () {
      say('Not a Quiz progress file. Nothing was changed.', true);
    });
  });
})();
