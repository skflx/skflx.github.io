/* =============================================================
   js/quiz/updates-page.js — quiz-updates.html: the entries of js/quiz/updates.js with links to what changed.
   Question numbers and wording come from js/search-index.json; without it the links still work.
   Every string reaches the DOM as textContent.
   ============================================================= */
(function () {
  QuizPrefs.mountThemeToggle(document.getElementById('theme-toggle'));
  QuizPrefs.mountFontPicker(document.getElementById('font-picker'));
  var SHOWN = 8; /* a longer list of questions starts folded */
  var box = document.getElementById('updates');
  function index(list) {
    var o = {};
    (list || []).forEach(function (x) { if (x.unlisted !== true) o[x.slug] = x; });
    return o;
  }
  var mods = index(window.QUIZ_MANIFEST), guides = index(window.QUIZ_GUIDES);

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function links(rows) {
    var ul = el('ul');
    rows.forEach(function (r) {
      var li = el('li'), a = el('a', '', r[1]);
      a.href = r[0];
      a.title = r[1];
      li.appendChild(a);
      ul.appendChild(li);
    });
    return ul;
  }
  function fold(label, rows) {
    var d = el('details');
    d.open = rows.length <= SHOWN;
    d.appendChild(el('summary', '', label));
    d.appendChild(links(rows));
    return d;
  }
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  function render(stems) {
    function questions(m, ids, word) {
      var url = 'quiz-study.html?m=' + encodeURIComponent(m.slug) + '&q=';
      var at = stems[m.slug];
      var rows = ids.filter(function (id) { return !at || at[id]; }) /* since deleted */
        .map(function (id) { return at ? at[id].concat(id) : [0, 'Question ' + id, id]; })
        .sort(function (a, b) { return a[0] - b[0]; })
        .map(function (r) { return [url + encodeURIComponent(r[2]), r[0] ? r[0] + '. ' + r[1] : r[1]]; });
      return rows.length ? fold(plural(rows.length, word + ' question'), rows) : null;
    }
    box.textContent = '';
    (window.QUIZ_UPDATES || []).forEach(function (u) {
      var li = el('li', 'up-item'), t = el('time', '', u.date);
      t.dateTime = u.date;
      li.appendChild(t);
      li.appendChild(el('h2', '', u.text));
      u.changes.forEach(function (c) {
        var x = c.g ? guides[c.g] : mods[c.m];
        if (!x) return;
        var parts = [];
        if (c.g) {
          var url = 'quiz-learn.html?g=' + encodeURIComponent(c.g);
          parts.push(c.isNew ? links([[url, 'Open the new guide']])
            : links(x.chapters.filter(function (ch) { return c.c.indexOf(ch.id) !== -1; }).map(function (ch) { return [url + '&c=' + encodeURIComponent(ch.id), ch.short]; })));
        } else if (c.isNew) {
          parts.push(links([['quiz-study.html?m=' + encodeURIComponent(c.m), 'Open the new questions (' + x.count + ')']]));
        } else {
          parts.push(c.added && questions(x, c.added, 'new'), c.changed && questions(x, c.changed, 'changed'));
        }
        parts = parts.filter(Boolean);
        if (!parts.length) return;
        li.appendChild(el('h3', '', x.title + (c.g ? ': guide' : ': questions')));
        parts.forEach(function (p) { li.appendChild(p); });
      });
      box.appendChild(li);
    });
    document.documentElement.setAttribute('data-updates', 'ready');
  }

  fetch('js/search-index.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (ix) {
    var stems = {};
    ix.modules.forEach(function (m) {
      stems[m.slug] = {};
      m.items.forEach(function (q, i) { stems[m.slug][q[0]] = [i + 1, q[2]]; });
    });
    return stems;
  }).catch(function () { return {}; }).then(render);
})();
