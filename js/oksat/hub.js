/* =============================================================
   js/oksat/hub.js — oksat.html: one section per subspecialty (plus the
   hub-only Trauma group), its guides then its question modules, per-card
   completion meter, and the settings modal (local reset). Reads progress only through window.OKSATStore. External (not inline) so the page's CSP can
   forbid inline script.
   ============================================================= */
(function () {
  OKSATPrefs.mountThemeToggle(document.getElementById('theme-toggle'));
  /* The Aa menu also opens the progress dialog: display and data settings in one control. */
  OKSATPrefs.mountFontPicker(document.getElementById('font-picker'), [
    { id: 'settings-btn', label: 'Progress and backup…', hint: 'reset · export', onClick: function () { openSettings(); } },
  ]);

  /* `draft: true` lists the entry with a visible Draft badge (docs/decisions.md section 9). */
  function draftTag(x) { return x.draft === true ? ' <span class="module-draft">Draft: in progress</span>' : ''; }
  /* The row's meta line: its facts, each kept whole on one line. The kicker
     drops a leading group name, which the group heading above already shows. */
  function metaLine(x, groupLabel, facts) {
    var k = String(x.kicker || ''), lab = String(groupLabel || '');
    if (lab && k.toLowerCase().indexOf(lab.toLowerCase()) === 0) k = k.slice(lab.length).replace(/^\s*·\s*/, '');
    return (k ? [k] : []).concat(facts).map(function (f) { return '<span>' + esc(f) + '</span>'; }).join(' · ');
  }
  var today = OKSATStore.today();
  var reviewer = OKSATStore.reviewer();
  /* `unlisted: true` keeps a module or guide reachable by its own URL but out of
     the hub: no card, and nothing it holds reaches the hub's counts or banner. */
  function listed(x) { return !!x && x.unlisted !== true; }
  var manifest = (window.OKSAT_MANIFEST || []).filter(listed);
  var subs = window.OKSAT_SUBSPECIALTIES || {};

  /* ---- per-module local state (answered count) ---- */
  function stateFor(slug) {
    var progress = OKSATStore.load('oksat:progress:' + slug + ':' + reviewer, {}) || {};
    return { answered: Object.keys(progress.answers || {}).length, updated: String(progress.updated || '') };
  }

  /* Manifest strings are committed data, but escape anyway: innerHTML
     should never be the thing that decides whether markup runs. */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function hue(h) { return /^#[0-9a-fA-F]{3,8}$/.test(h || '') ? h : 'transparent'; }

  /* ---- module card ---- */
  function moduleCard(m, st, groupLabel) {
    var subInfo = subs[m.subspecialty];
    var pct = m.count ? Math.round((st.answered / m.count) * 100) : 0;
    var a = document.createElement('a');
    a.className = 'module-card';
    a.dataset.kind = 'module';
    a.href = 'oksat-study.html?m=' + encodeURIComponent(m.slug);
    a.innerHTML =
      '<div class="module-accent" style="background:' + hue(subInfo ? subInfo.hue : m.accent) + '"></div>' +
      '<div class="module-body">' +
        '<div class="module-label">' + metaLine(m, groupLabel, [m.count + ' questions']) + '</div>' +
        '<div class="module-title">' + esc(m.title) + draftTag(m) + '</div>' +
        '<p class="module-desc">' + esc(m.desc) + '</p>' +
        (st.answered > 0
          ? '<div class="module-meter"><span class="bar"><span class="fill" style="width:' + pct + '%"></span></span>' +
            '<span>' + st.answered + ' / ' + m.count + '</span></div>'
          : '') +
      '</div>' +
      '<div class="module-arrow">' + (st.answered > 0 && st.answered < m.count ? 'Resume' : 'Launch') + ' &rarr;</div>';
    return a;
  }

  /* ---- Interactive learning: one card per guide, progress = sections marked done ---- */
  var guides = (window.OKSAT_GUIDES || []).filter(listed);
  function guideCard(g, groupLabel) {
    var subInfo = subs[g.subspecialty];
    var total = 0, mins = 0;
    g.chapters.forEach(function (c) { total += c.sections || 0; mins += c.min || 0; });
    var done = Object.keys(OKSATStore.getLearn(g.slug, reviewer).done).length;
    var pct = total ? Math.round((done / total) * 100) : 0;
    var chapters = g.chapters.filter(function (c) { return c.sections; }).length;
    var a = document.createElement('a');
    a.className = 'module-card';
    a.dataset.kind = 'guide';
    a.href = 'oksat-learn.html?g=' + encodeURIComponent(g.slug);
    a.innerHTML =
      '<div class="module-accent" style="background:' + hue(subInfo ? subInfo.hue : g.accent) + '"></div>' +
      '<div class="module-body">' +
        '<div class="module-label">' + metaLine(g, groupLabel, ['Interactive guide', chapters + ' chapters', '~' + Math.round(mins / 60 * 10) / 10 + ' h']) + '</div>' +
        '<div class="module-title">' + esc(g.title) + draftTag(g) + '</div>' +
        '<p class="module-desc">' + esc(g.desc) + '</p>' +
        (done > 0
          ? '<div class="module-meter"><span class="bar"><span class="fill" style="width:' + pct + '%"></span></span>' +
            '<span>' + done + ' / ' + total + ' sections</span></div>'
          : '') +
      '</div>' +
      '<div class="module-arrow">' + (done > 0 && done < total ? 'Resume' : 'Open') + ' &rarr;</div>';
    return a;
  }
  /* ---- render: one section per group, its guides first, then its modules.
     A group is the subspecialty, except entries marked `group: 'trauma'`, which
     the hub gathers under Trauma (after Facial Plastics) while each card keeps
     its subspecialty's hue and sk.oto link. ---- */
  var EXTRA = { trauma: { label: 'Trauma', after: 'fprs' }, other: { label: 'Other' } };
  function groupOf(x) { return x.group === 'trauma' ? 'trauma' : (subs[x.subspecialty] ? x.subspecialty : 'other'); }
  var order = [];
  Object.keys(subs).forEach(function (k) {
    order.push(k);
    if (k === EXTRA.trauma.after) order.push('trauma');
  });
  if (order.indexOf('trauma') === -1) order.push('trauma');
  order.push('other');

  var root = document.getElementById('groups');
  var jump = document.getElementById('hub-jump');
  order.forEach(function (key) {
    var gs = guides.filter(function (g) { return groupOf(g) === key; });
    var mods = manifest.filter(function (m) { return groupOf(m) === key; });
    if (!gs.length && !mods.length) return;
    var info = subs[key] || EXTRA[key];
    var counts = (gs.length ? gs.length + (gs.length === 1 ? ' guide' : ' guides') : '') +
      (gs.length && mods.length ? ' · ' : '') +
      (mods.length ? mods.length + (mods.length === 1 ? ' module' : ' modules') : '');

    var sec = document.createElement('section');
    sec.className = 'hub-group';
    sec.id = 'g-' + key;
    sec.setAttribute('aria-labelledby', 'gh-' + key);
    var head = document.createElement('h2');
    head.className = 'hub-subhead';
    head.id = 'gh-' + key;
    head.innerHTML = '<span class="tick" style="background:' + (subs[key] ? hue(subs[key].hue) : 'currentColor') + '"></span>' +
      '<span class="hub-subhead-t">' + esc(info.label) + '</span><span class="hub-subhead-n">' + esc(counts) + '</span>';
    sec.appendChild(head);
    gs.forEach(function (g) { sec.appendChild(guideCard(g, info.label)); });
    mods.forEach(function (m) { sec.appendChild(moduleCard(m, stateFor(m.slug), info.label)); });
    root.appendChild(sec);

    if (jump) {
      var a = document.createElement('a');
      a.href = '#g-' + key;
      a.textContent = info.label;
      jump.appendChild(a);
    }
  });
  if (jump && jump.children.length > 1) jump.hidden = false;

  /* ---- resume: the module or guide touched last, while it is unfinished ---- */
  var last = null;
  function consider(c) { if (c.updated && (!last || c.updated > last.updated)) last = c; }
  manifest.forEach(function (m) {
    var st = stateFor(m.slug);
    if (st.answered > 0 && st.answered < m.count) {
      consider({ updated: st.updated, title: m.title, href: 'oksat-study.html?m=' + encodeURIComponent(m.slug), meta: st.answered + ' / ' + m.count + ' answered' });
    }
  });
  guides.forEach(function (g) {
    var rec = OKSATStore.getLearn(g.slug, reviewer) || {};
    var total = 0;
    g.chapters.forEach(function (c) { total += c.sections || 0; });
    var done = Object.keys(rec.done || {}).length;
    var at = rec.ui && rec.ui.last ? g.chapters.filter(function (c) { return c.id === rec.ui.last; })[0] : null;
    if (done > 0 && done < total) {
      consider({
        updated: String(rec.updated || ''), title: g.title,
        href: 'oksat-learn.html?g=' + encodeURIComponent(g.slug) + (at ? '&c=' + encodeURIComponent(at.id) : ''),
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
    var cs = OKSATStore.getConceptMastery(m.slug, reviewer).concepts || {};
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
      a.href = 'oksat-study.html?m=' + encodeURIComponent(w.slug) + '&c=' + encodeURIComponent(w.id);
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
    var n = OKSATStore.resetLocal(reviewer);
    resetStatus.textContent = n + ' local record' + (n === 1 ? '' : 's') + ' cleared. Reloading…';
    setTimeout(function () { location.reload(); }, 900);
  });

  /* ---- backup: every oksat:* key as one JSON file ---- */
  var backupStatus = document.getElementById('backup-status');
  function say(msg, bad) {
    backupStatus.textContent = msg;
    backupStatus.className = 'ok-status ' + (bad ? 'bad' : 'good');
  }
  document.getElementById('export-progress').addEventListener('click', function () {
    var out = {};
    OKSATStore.keysWithPrefix('oksat:').forEach(function (k) {
      try { out[k] = localStorage.getItem(k); } catch (e) {}
    });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: 'application/json' }));
    a.download = 'oksat-progress-' + today + '.json';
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
      if (!keys.length || !keys.every(function (k) { return k.indexOf('oksat:') === 0 && typeof data[k] === 'string'; })) {
        throw new Error('bad shape');
      }
      if (!confirm('Merge ' + keys.length + ' records from this file into local progress? Records with the same key will be overwritten; other local records are kept.')) { say('Import cancelled.'); return; }
      var n = 0;
      keys.forEach(function (k) { if (OKSATStore.setRaw(k, data[k])) n++; });
      say(n + ' records imported. Reloading…');
      setTimeout(function () { location.reload(); }, 900);
    }).catch(function () {
      say('Not an OKSAT progress file. Nothing was changed.', true);
    });
  });
})();
