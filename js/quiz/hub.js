/* =============================================================
   js/quiz/hub.js — quiz.html: every topic on one page, one section per
   subspecialty (plus the hub-only Operate and Trauma) with a jump list beside it, one
   row per topic (a guide and its question modules), a filter, Resume, weak concepts,
   and the settings modal.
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

  /* ---- groups: one section per subspecialty, except entries whose `group` names a
     hub-only one: 'operate' (operative guides, listed first) or 'trauma' (after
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
  /* A line as long as the work in it (against the largest entry), filled as far as you are. */
  var most = Math.max.apply(null, guides.map(function (g) { return guideTotals(g).total; }).concat(manifest.map(function (m) { return m.count; }), 1));
  function meter(done, of) {
    var b = el('span', 'hub-bar'), f = el('span');
    b.style.width = Math.max(6, of / most * 100) + '%';
    f.style.width = Math.round(done / of * 100) + '%';
    b.appendChild(f);
    return b;
  }
  /* The ways into a topic: its guide, then each question module. */
  function act(kind, href, label, facts, done, of, title) {
    var a = el('a', 'hub-act');
    a.dataset.kind = kind;
    a.href = href;
    if (title) a.title = title;
    a.appendChild(el('span', 'hub-act-k', label));
    a.appendChild(el('span', 'hub-act-n', done > 0 ? done + ' / ' + of : facts));
    a.appendChild(meter(done, of));
    return a;
  }
  /* Short labels for a guide's modules when it has more than one. */
  function modLabel(m) { return String(m.title).replace(/^Rhinosinusitis:\s*/, '').replace(/ and Allergy Testing$/, ' testing'); }
  function topicRow(t) {
    var row = el('div', 'hub-topic');
    var info = subs[t.base.subspecialty];
    row.style.setProperty('--h', hue(info && info.hue) || 'var(--ink)');
    var head = el('div', 'hub-topic-title');
    var link = el('a', '', t.title.replace(/^Journal Club:\s*/, '')); /* its tag says so */
    link.href = t.guide ? 'quiz-learn.html?g=' + encodeURIComponent(t.guide.slug) : 'quiz-study.html?m=' + encodeURIComponent(t.mods[0].slug);
    head.appendChild(link);
    /* `draft: true` on the guide or any of its modules: a visible Draft badge (docs/decisions.md section 9). */
    if (t.draft) head.appendChild(el('span', 'module-draft', 'Draft'));
    if (t.guide && /journal club/i.test(t.guide.kicker || '')) head.appendChild(el('span', 'hub-topic-tag', 'Journal club'));
    row.appendChild(head);
    var acts = el('div', 'hub-acts');
    if (t.guide) {
      acts.appendChild(act('guide', 'quiz-learn.html?g=' + encodeURIComponent(t.guide.slug), 'Guide',
        t.gt.chapters + (t.gt.chapters === 1 ? ' chapter' : ' chapters'), t.gd, t.gt.total, t.gt.chapters + ' chapters · ~' + Math.round(t.gt.mins / 6) / 10 + ' h' + (t.gd ? ' · ' + t.gd + ' / ' + t.gt.total + ' sections' : '')));
    }
    t.mods.forEach(function (m, i) {
      acts.appendChild(act('module', 'quiz-study.html?m=' + encodeURIComponent(m.slug), t.mods.length > 1 ? modLabel(m) : 'Questions',
        String(m.count), t.ms[i].answered, m.count, m.title + ' · ' + m.count + ' questions'));
    });
    row.appendChild(acts);
    row.title = t.base.desc || '';
    return row;
  }

  /* The jump list is short enough to scan: "Otology / Neurotology" is "Otology" there. */
  var root = document.getElementById('groups'), nav = document.getElementById('hub-nav');
  var groups = [];
  order.forEach(function (key) {
    var ts = topics.filter(function (t) { return groupOf(t.base) === key; });
    if (!ts.length) return;
    var info = subs[key] || EXTRA[key];
    var h = hue(subs[key] && subs[key].hue) || 'var(--ink)';
    var sec = el('section', 'hub-group');
    sec.id = 'g-' + key;
    sec.style.setProperty('--h', h);
    var head = el('h2', '', info.label);
    head.id = 'gh-' + key;
    sec.setAttribute('aria-labelledby', head.id);
    sec.appendChild(head);
    var rows = ts.map(function (t) { var r = topicRow(t); t.find += ' ' + info.label.toLowerCase(); sec.appendChild(r); return { t: t, el: r }; });
    root.appendChild(sec);
    var a = el('a', '', info.label.split(' / ')[0]);
    a.href = '#' + sec.id;
    a.style.setProperty('--h', h);
    a.appendChild(el('small', '', String(ts.length)));
    nav.appendChild(a);
    groups.push({ sec: sec, link: a, rows: rows });
  });

  /* The filter reads every topic's titles, descriptions and subspecialty. */
  var filter = document.getElementById('hub-filter');
  var empty = document.getElementById('hub-empty');
  filter.addEventListener('input', function () {
    var q = filter.value.trim().toLowerCase(), hits = 0;
    groups.forEach(function (g) {
      var n = 0;
      g.rows.forEach(function (r) { var on = !q || r.t.find.indexOf(q) !== -1; r.el.hidden = !on; if (on) n++; });
      g.sec.hidden = g.link.hidden = n === 0;
      hits += n;
    });
    empty.hidden = hits > 0;
  });

  /* The jump list follows the scroll: the last section whose head has passed the top. */
  function follow() {
    var at = groups.filter(function (g) { return !g.sec.hidden; }).reduce(function (last, g) {
      return !last || g.sec.getBoundingClientRect().top < innerHeight * 0.35 ? g : last;
    }, null);
    groups.forEach(function (g) {
      if ((g === at) === g.link.hasAttribute('aria-current')) return;
      if (g !== at) { g.link.removeAttribute('aria-current'); return; }
      g.link.setAttribute('aria-current', 'true');
      /* phones: keep the current name in view, without moving the page */
      nav.scrollLeft = g.link.offsetLeft - nav.clientWidth / 2 + g.link.offsetWidth / 2;
    });
  }
  window.addEventListener('scroll', follow, { passive: true });
  window.addEventListener('resize', follow);
  follow();

  /* The sections are built here, after the browser looked for the hash (the one-pager links #g-otology). */
  var target = document.getElementById((location.hash || '').slice(1));
  if (target) target.scrollIntoView();

  /* ---- resume: the module or guide touched last, while it is unfinished ---- */
  var last = null;
  function consider(c) { if (c.updated && (!last || c.updated > last.updated)) last = c; }
  manifest.forEach(function (m) {
    var st = stateFor(m.slug);
    if (st.answered > 0 && st.answered < m.count) {
      consider({ updated: st.updated, title: m.title, href: 'quiz-study.html?m=' + encodeURIComponent(m.slug), meta: st.answered + ' of ' + m.count + ' questions', part: st.answered / m.count });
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
        meta: 'Guide, ' + done + ' of ' + total + ' sections' + (at && at.short ? '. Last open: ' + at.short : ''), part: done / total,
      });
    }
  });
  var resumeEl = document.getElementById('resume');
  if (last && resumeEl) {
    resumeEl.href = last.href;
    resumeEl.querySelector('.hub-resume-title').textContent = last.title;
    resumeEl.querySelector('.hub-resume-meta').textContent = last.meta;
    resumeEl.querySelector('.hub-resume-line span').style.width = Math.round(last.part * 100) + '%';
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
      a.href = 'quiz-study.html?m=' + encodeURIComponent(w.slug) + '&c=' + encodeURIComponent(w.id);
      a.textContent = w.title + ' · ' + w.id.replace(/-/g, ' ');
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
