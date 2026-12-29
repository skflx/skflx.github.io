/* =============================================================
   js/quiz/updates-page.js — quiz-updates.html: the entries of js/quiz/updates.js with links to what changed.
   A question link opens in preview (answer showing, nothing recorded). Entries above the last one marked as
   seen in this browser (quiz:updates_seen) are the new ones. Question numbers, wording and the list of
   statements waiting for the owner's check come from js/search-index.json; without it the links still work.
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

  /* The first visit has nothing to compare with, so it only sets the mark. */
  var SEEN = 'quiz:updates_seen';
  function markNew(list) {
    if (!list.length) return;
    var mark = { date: list[0].date, text: list[0].text }, seen = QuizStore.load(SEEN, null);
    if (!seen || !seen.date) { QuizStore.save(SEEN, mark); return; }
    var n = list.findIndex(function (u) { return u.text === seen.text; });
    if (n < 0) n = list.findIndex(function (u) { return u.date <= seen.date; }); /* that entry was reworded */
    if (n < 0) n = list.length;
    if (!n) return;
    var top = el('div', 'up-new'), line = el('li', 'up-seen', 'You have seen everything below.');
    var b = el('button', 'ok-btn', 'Mark all as seen');
    b.type = 'button';
    b.addEventListener('click', function () { QuizStore.save(SEEN, mark); top.remove(); line.remove(); });
    top.appendChild(el('p', '', plural(n, 'new update')));
    top.appendChild(b);
    box.parentNode.insertBefore(top, box);
    if (box.children[n]) box.insertBefore(line, box.children[n]);
  }
  function openChecks(vet, stems) {
    if (!vet.length) return;
    var d = el('details', 'up-check'), ul = el('ul');
    d.appendChild(el('summary', '', plural(vet.length, 'statement') + ' waiting for the owner\u2019s check, underlined in red where they appear'));
    vet.forEach(function (v) {
      var g = v[2] && guides[v[0]], x = g || mods[v[0]];
      if (!x) return;
      var li = el('li'), a = el('a', '', x.title + ', '
        + (g ? 'chapter: ' + x.chapters.filter(function (c) { return c.id === v[1]; })[0].short : 'question ' + stems[v[0]][v[1]][0]));
      a.href = g ? 'quiz-learn.html?g=' + encodeURIComponent(v[0]) + '&c=' + encodeURIComponent(v[1]) + '#' + encodeURIComponent(v[2])
        : 'quiz-study.html?m=' + encodeURIComponent(v[0]) + '&q=' + encodeURIComponent(v[1]) + '&preview=1';
      li.appendChild(el('span', 'ok-check', v[3]));
      li.appendChild(a);
      ul.appendChild(li);
    });
    d.appendChild(ul);
    box.parentNode.insertBefore(d, box);
  }

  function render(ix) {
    var stems = {};
    (ix.modules || []).forEach(function (m) {
      stems[m.slug] = {};
      m.items.forEach(function (q, i) { stems[m.slug][q[0]] = [i + 1, q[2]]; });
    });
    function questions(m, ids, word) {
      var url = 'quiz-study.html?m=' + encodeURIComponent(m.slug) + '&q=';
      var at = stems[m.slug];
      var rows = ids.filter(function (id) { return !at || at[id]; }) /* since deleted */
        .map(function (id) { return at ? at[id].concat(id) : [0, 'Question ' + id, id]; })
        .sort(function (a, b) { return a[0] - b[0]; })
        .map(function (r) { return [url + encodeURIComponent(r[2]) + '&preview=1', r[0] ? r[0] + '. ' + r[1] : r[1]]; });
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
    markNew(window.QUIZ_UPDATES || []);
    openChecks(ix.vet || [], stems);
    document.documentElement.setAttribute('data-updates', 'ready');
  }

  fetch('js/search-index.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).catch(function () { return {}; }).then(render);
})();
