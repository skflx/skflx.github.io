/* =============================================================
   Quiz storage adapter — window.QuizStore
   One fail-safe localStorage layer: identity resolution and concept
   mastery (read by the hub's weak-concepts list).

   Loaded as a plain <script> BEFORE the engine. Progress keys
   (quiz:progress:*) are owned by the engine;
   quiz:learn:* (Interactive learning) by js/quiz/learn.js via
   getLearn/saveLearn here; quiz:typeface / sk_theme by js/quiz/prefs.js. All reads and writes
   here are guarded and never throw.

   ---- Identity ----
   Keys stay namespaced `...:<code>` because that is the shape the
   existing on-disk data already has. The multi-reviewer UI is gone
   (single user, no prompt), so the code is now resolved silently
   from the stored `quiz:reviewer` value and falls back to the
   engine's historical default, 'guest'. Same key, same data — the
   modal is what disappeared, not the namespace.
   ============================================================= */
(function () {
  'use strict';

  /* ---- primitives ---- */
  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (e) { return false; }
  }
  /* Raw string write, for restoring an exported backup byte for byte. */
  function setRaw(key, str) {
    try { localStorage.setItem(key, str); return true; }
    catch (e) { return false; }
  }
  function remove(key) {
    try { localStorage.removeItem(key); return true; }
    catch (e) { return false; }
  }
  function keysWithPrefix(prefix) {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(prefix) === 0) out.push(k);
      }
    } catch (e) {}
    return out;
  }

  /* Reviewer code → namespace. Same rule the engine has always used. */
  function norm(code) {
    return String(code || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '') || 'guest';
  }

  /* One-time rename migration (oksat:*, or the older mcq:*, → quiz:*), kept because a
     browser that has not opened the site since a rename still holds the old keys. Copies,
     never moves, and never overwrites a quiz:* key; runs once per browser. mcq:* is read
     only where oksat:* never took over: past that point it is stale. */
  (function migrateLegacyKeys() {
    try {
      if (localStorage.getItem('quiz:migrated')) return;
      var from = localStorage.getItem('oksat:migrated') ? ['oksat:'] : ['oksat:', 'mcq:'];
      from.forEach(function (prefix) {
        keysWithPrefix(prefix).forEach(function (k) {
          var nk = 'quiz:' + k.slice(prefix.length);
          if (nk !== 'quiz:migrated' && localStorage.getItem(nk) == null) localStorage.setItem(nk, localStorage.getItem(k));
        });
      });
      localStorage.setItem('quiz:migrated', new Date().toISOString());
    } catch (e) { /* storage unavailable or full: no marker, so the next load tries again */ }
  })();

  /* The active namespace. Reads whatever code this browser already
     wrote, so progress from the multi-reviewer era keeps resolving. */
  function reviewer() {
    try { return norm(localStorage.getItem('quiz:reviewer')); }
    catch (e) { return 'guest'; }
  }

  function localDate(d) {
    var dt = d || new Date();
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  }
  function today() { return localDate(); }
  var nowISO = function () { return new Date().toISOString(); };

  /* ---- concept mastery (derived layer) ---- */
  function cmasteryKey(slug, who) {
    return 'quiz:cmastery:' + slug + ':' + norm(who);
  }
  function blankConcept() {
    return { seen: 0, correct: 0, lapses: 0, last: today() };
  }
  function recordConceptResult(slug, who, conceptKeys, correct) {
    if (!slug || !Array.isArray(conceptKeys) || !conceptKeys.length) return;
    var key = cmasteryKey(slug, who);
    var rec = load(key, null) || { v: 1, concepts: {} };
    if (!rec.concepts) rec.concepts = {};
    for (var i = 0; i < conceptKeys.length; i++) {
      var c = conceptKeys[i];
      var cur = rec.concepts[c] || blankConcept();
      cur.seen = (cur.seen || 0) + 1;
      if (correct === null) { cur.correct = (cur.correct || 0) + 0.5; } // partial: half credit
      else if (correct) { cur.correct = (cur.correct || 0) + 1; }
      else { cur.lapses = (cur.lapses || 0) + 1; }
      cur.last = today();
      rec.concepts[c] = cur;
    }
    rec.v = 1;
    rec.updated = nowISO();
    save(key, rec);
  }
  function getConceptMastery(slug, who) {
    return load(cmasteryKey(slug, who), { v: 1, concepts: {} });
  }

  /* ---- Interactive learning (js/quiz/learn.js) ----
     One record per guide: { v, done:{sectionId:1}, checks:{'<section>:<id>':grade 0-3},
     practice:{'<module>:<item>':{a|g, ok}}, ui:{mode, core, last} }. Separate from the
     modules' own progress: a guide is the first pass, the module is the record. */
  function learnKey(slug, who) { return 'quiz:learn:' + slug + ':' + norm(who); }
  function getLearn(slug, who) {
    var rec = load(learnKey(slug, who), null) || {};
    return {
      v: 1,
      done: rec.done || {}, checks: rec.checks || {}, practice: rec.practice || {}, ui: rec.ui || {},
      updated: rec.updated || '',
    };
  }
  function saveLearn(slug, who, rec) {
    rec.v = 1;
    rec.updated = nowISO();
    return save(learnKey(slug, who), rec);
  }

  /* ---- a failed save ----
     One line under the top bar, once per page. The question viewer and the guide viewer
     call it when save or saveLearn returns false. */
  var warned = false;
  function warnUnsaved() {
    if (warned || !document.body) return;
    warned = true;
    var line = document.createElement('div');
    line.className = 'ok-unsaved';
    line.setAttribute('role', 'alert');
    var msg = document.createElement('span');
    msg.textContent = 'Your progress is not being saved in this browser. It will be lost when you leave this page.';
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Dismiss';
    close.addEventListener('click', function () { line.hidden = true; });
    line.appendChild(msg);
    line.appendChild(close);
    document.body.insertBefore(line, document.body.firstChild);
  }

  /* ---- wipe every local trace for one namespace ---- */
  function resetLocal(who) {
    var r = norm(who);
    var n = 0;
    /* srs, conf, session: retired families, still cleared if an old browser holds them.
       oksat:* is the copy the migration left behind: cleared too, but not counted twice. */
    ['progress:', 'srs:', 'cmastery:', 'conf:', 'session:', 'learn:'].forEach(function (family) {
      ['quiz:', 'oksat:'].forEach(function (ns) {
        keysWithPrefix(ns + family).forEach(function (k) {
          /* every key in these families ends in ':<code>' */
          if (k.slice(-(r.length + 1)) === ':' + r && remove(k) && ns === 'quiz:') n++;
        });
      });
    });
    return n;
  }

  window.QuizStore = {
    load: load, save: save, setRaw: setRaw, remove: remove, keysWithPrefix: keysWithPrefix, norm: norm,
    reviewer: reviewer, resetLocal: resetLocal, today: today,
    recordConceptResult: recordConceptResult, getConceptMastery: getConceptMastery,
    getLearn: getLearn, saveLearn: saveLearn, warnUnsaved: warnUnsaved,
  };
})();
