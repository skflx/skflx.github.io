/* =============================================================
   search.js — search.html: one box over the OKSAT question
   modules and the CPT table. The index is fetched from
   js/search-index.json on load (nothing persisted); hits are in
   match order, grouped by corpus. Every piece of data reaches the
   DOM through textContent. An empty box shows recent searches
   (sk_search_recent, this browser only) and a few concepts to try,
   drawn from the loaded modules.
   ============================================================= */
(function () {
    'use strict';

    var DEBOUNCE = 150;   /* ms after the last keystroke */
    var CAP = 60;         /* rows drawn per group; the count still shows the total */
    var INDEX_URL = 'js/search-index.json';

    var input = document.getElementById('srch-input');
    var statusEl = document.getElementById('srch-status');
    var errorsEl = document.getElementById('srch-errors');
    var resultsEl = document.getElementById('srch-results');
    var startEl = document.getElementById('srch-start');
    if (!input || !statusEl || !errorsEl || !resultsEl) return;

    var RECENT_KEY = 'sk_search_recent';
    var RECENT_MAX = 6;
    var scope = 'all';       /* all | oksat | cpt */

    var GROUPS = [
        { id: 'oksat', title: 'OKSAT question modules' },
        { id: 'cpt', title: 'CPT codes' },
    ];

    var index = [];          /* { group, label, href, fields: [{ name, text }] } */
    var ready = false;       /* true once every OKSAT module has loaded or failed */
    var timer = null;

    /* ---------- errors (inline, one line each) ---------- */
    function notice(msg) {
        var p = document.createElement('p');
        p.className = 'srch-error';
        p.setAttribute('role', 'alert');
        p.textContent = msg;
        errorsEl.appendChild(p);
    }

    /* ---------- CPT corpus: payload.cpt from js/search-index.json ---------- */
    function buildCpt(rows) {
        if (!Array.isArray(rows)) {
            notice('The CPT table did not load, so CPT codes are not searched.');
            return [];
        }
        return rows.map(function (r, i) {
            return {
                group: 'cpt',
                label: 'CPT ' + String(r[0] || ''),
                href: 'cpt-search.html#cpt-' + i,   /* cpt-search.js gives each row id cpt-<index> */
                fields: [
                    { name: 'code', text: String(r[0] || '') },
                    { name: 'procedure', text: String(r[1] || '') },
                    { name: 'area', text: String(r[2] || '') },
                    { name: 'type', text: String(r[3] || '') },
                    { name: 'category', text: String(r[4] || '') + ' ' + String(r[5] || '') },
                ],
            };
        });
    }

    /* ---------- OKSAT corpus: payload.modules from js/search-index.json ---------- */
    function studyHref(slug, concept) {
        return 'oksat-study.html?m=' + encodeURIComponent(slug) + (concept ? '&c=' + encodeURIComponent(concept) : '');
    }

    function oksatEntries(m) {
        var out = [];
        var mfields = [{ name: 'module', text: String(m.title || '').replace(/\s+/g, ' ') }];
        if (m.kicker && String(m.kicker).length <= 60) mfields.push({ name: 'kicker', text: String(m.kicker) });
        out.push({ group: 'oksat', label: String(m.title), href: studyHref(m.slug), fields: mfields });
        (m.concepts || []).forEach(function (c) {
            if (!c || !c[1]) return;
            out.push({
                group: 'oksat', label: String(m.title), href: studyHref(m.slug, c[0]),
                fields: [{ name: 'concept', text: String(c[1]) }],
            });
        });
        (m.items || []).forEach(function (it) {
            if (!it || !it[2]) return;
            out.push({
                group: 'oksat', label: String(m.title), href: studyHref(m.slug, it[1]),
                fields: [{ name: 'question', text: String(it[2]) }],
            });
        });
        return out;
    }

    function buildOksat(modules) {
        if (!Array.isArray(modules)) {
            notice('The OKSAT question modules did not load, so they are not searched.');
            return [];
        }
        return [].concat.apply([], modules.map(oksatEntries));
    }

    /* ---------- matching: substring, case-insensitive, first matching field ---------- */
    function matches(q) {
        var hits = [];
        index.forEach(function (e) {
            for (var i = 0; i < e.fields.length; i++) {
                if (e.fields[i].text.toLowerCase().indexOf(q) !== -1) {
                    hits.push({ entry: e, field: e.fields[i] });
                    return;
                }
            }
        });
        return hits;
    }

    function hitLinks() {
        return Array.prototype.slice.call(resultsEl.querySelectorAll('a.srch-hit'));
    }

    function hitRow(h) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.className = 'srch-hit';
        a.href = h.entry.href;
        var label = document.createElement('span');
        label.className = 'srch-label';
        label.textContent = h.entry.label;
        var field = document.createElement('span');
        field.className = 'srch-field';
        field.textContent = h.field.name;
        var text = document.createElement('span');
        text.className = 'srch-text';
        text.textContent = h.field.text;
        a.append(label, field, text);
        li.appendChild(a);
        return li;
    }

    /* ---------- recent searches: the query, its scope and its hit count ---------- */
    function readRecent() {
        try {
            var v = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
            return Array.isArray(v) ? v.filter(function (r) { return r && typeof r.q === 'string' && r.q; }).slice(0, RECENT_MAX) : [];
        } catch (e) { return []; }
    }

    function remember(q, n) {
        q = String(q || '').trim().slice(0, 80);
        if (!q) return;
        var list = readRecent().filter(function (r) { return r.q.toLowerCase() !== q.toLowerCase(); });
        list.unshift({ q: q, scope: scope, n: n });
        try { localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, RECENT_MAX))); } catch (e) { /* no-op */ }
    }

    function suggRow(text, meta, onPick) {
        var li = document.createElement('li');
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'srch-sugg';
        var t = document.createElement('span');
        t.className = 'srch-sugg-q';
        t.textContent = text;
        var m = document.createElement('span');
        m.className = 'srch-sugg-meta';
        m.textContent = meta;
        b.append(t, m);
        b.addEventListener('click', onPick);
        li.appendChild(b);
        return li;
    }

    function pick(q, sc) {
        if (sc) setScope(sc);
        input.value = q;
        run();
        input.focus();
    }

    var tryList = null;      /* chosen once per load, after the modules arrive */
    function concepts() {
        if (tryList) return tryList;
        var seen = {};
        var all = index.filter(function (e) {
            if (e.group !== 'oksat' || e.fields[0].name !== 'concept' || /^case\b/i.test(e.fields[0].text)) return false;
            var k = e.fields[0].text.toLowerCase();
            if (seen[k]) return false;
            seen[k] = true;
            return true;
        });
        for (var i = all.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var t = all[i]; all[i] = all[j]; all[j] = t;
        }
        tryList = all.slice(0, 4);
        return tryList;
    }

    function drawStart(show) {
        if (!startEl) return;
        startEl.hidden = !show;
        if (!show) return;
        var recent = readRecent();
        var rl = document.getElementById('srch-recent-list');
        var rs = document.getElementById('srch-recent');
        if (rl && rs) {
            rl.replaceChildren();
            recent.forEach(function (r) {
                var where = r.scope === 'cpt' ? 'CPT' : r.scope === 'oksat' ? 'Questions' : 'All';
                rl.appendChild(suggRow(r.q, where + (typeof r.n === 'number' ? ' · ' + r.n : ''), function () { pick(r.q, r.scope); }));
            });
            rs.hidden = !recent.length;
        }
        var tl = document.getElementById('srch-try-list');
        var ts = document.getElementById('srch-try');
        if (tl && ts) {
            tl.replaceChildren();
            var list = ready ? concepts() : [];
            list.forEach(function (e) {
                tl.appendChild(suggRow(e.fields[0].text, e.label, function () { pick(e.fields[0].text, 'oksat'); }));
            });
            ts.hidden = !list.length;
        }
    }

    /* ---------- scope: All, Questions or CPT ---------- */
    var scopeBtns = Array.prototype.slice.call(document.querySelectorAll('.srch-scope [data-scope]'));
    function setScope(sc) {
        scope = sc === 'oksat' || sc === 'cpt' ? sc : 'all';
        scopeBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-scope') === scope ? 'true' : 'false'); });
    }
    scopeBtns.forEach(function (b) {
        b.addEventListener('click', function () { setScope(b.getAttribute('data-scope')); run(); });
    });

    var lastQuery = '';
    var lastCount = 0;

    function run() {
        var raw = input.value.trim();
        var q = raw.toLowerCase();
        resultsEl.replaceChildren();
        if (!q) {
            statusEl.textContent = ready ? '' : 'Loading the index…';
            drawStart(true);
            return;
        }
        drawStart(false);
        var hits = matches(q).filter(function (h) { return scope === 'all' || h.entry.group === scope; });
        lastQuery = raw;
        lastCount = hits.length;
        GROUPS.forEach(function (g) {
            var mine = hits.filter(function (h) { return h.entry.group === g.id; });
            if (!mine.length) return;
            var sec = document.createElement('section');
            sec.className = 'srch-group';
            var h2 = document.createElement('h2');
            h2.className = 'site-kicker';
            h2.textContent = g.title + ' · ' + mine.length;
            var ol = document.createElement('ol');
            mine.slice(0, CAP).forEach(function (h) { ol.appendChild(hitRow(h)); });
            sec.append(h2, ol);
            if (mine.length > CAP) {
                var more = document.createElement('p');
                more.className = 'srch-more';
                more.textContent = 'Showing the first ' + CAP + ' of ' + mine.length + '; narrow the search to see the rest.';
                sec.appendChild(more);
            }
            resultsEl.appendChild(sec);
        });
        var msg = hits.length + (hits.length === 1 ? ' match' : ' matches') + ' for “' + raw + '”';
        if (!hits.length && scope !== 'all') msg += ' in ' + (scope === 'cpt' ? 'CPT codes' : 'questions') + ' · try All';
        if (!ready) msg += ' · still loading the question modules';
        statusEl.textContent = msg;
    }

    /* ---------- keyboard: Down from the box enters the results; Up/Down move; Enter opens ---------- */
    input.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(run, DEBOUNCE);
    });

    input.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
            var links = hitLinks();
            if (links.length) { e.preventDefault(); links[0].focus(); }
        } else if (e.key === 'Enter') {
            clearTimeout(timer);
            run();
            var first = hitLinks()[0];
            if (first) { e.preventDefault(); first.click(); }
        }
    });

    /* opening a hit (click, Enter, middle-click) records the query */
    resultsEl.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('a.srch-hit')) remember(lastQuery, lastCount);
    }, true);
    resultsEl.addEventListener('auxclick', function (e) {
        if (e.target.closest && e.target.closest('a.srch-hit')) remember(lastQuery, lastCount);
    }, true);

    resultsEl.addEventListener('keydown', function (e) {
        var links = hitLinks();
        var i = links.indexOf(document.activeElement);
        if (i === -1) return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (i < links.length - 1) links[i + 1].focus();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (i > 0) links[i - 1].focus(); else input.focus();
        }
    });

    /* ---------- boot: single fetch of js/search-index.json ---------- */
    drawStart(true);

    fetch(INDEX_URL, { cache: 'no-cache', credentials: 'omit' })
        .then(function (r) { if (!r.ok) throw new Error('status ' + r.status); return r.json(); })
        .then(function (payload) {
            var oksat = buildOksat(payload && payload.modules);
            var cptIndex = buildCpt(payload && payload.cpt);
            index = oksat.concat(cptIndex);
            ready = true;
            document.documentElement.setAttribute('data-search', 'ready');
            run();
        })
        .catch(function () {
            notice('Could not load the search index.');
            ready = true;
            document.documentElement.setAttribute('data-search', 'ready');
            run();
        });

    input.focus();
})();
