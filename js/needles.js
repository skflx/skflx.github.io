/* =============================================================
   needles.js — needles.html. Draws every needle as SVG from its real
   length and curve (js/needles-data.js), in millimetres, so any two
   compare at one scale. Red marks the edge that cuts, everywhere.
   All text reaches the page through textContent.
   ============================================================= */
(function () {
    'use strict';
    var D = window.NEEDLES;
    if (!D) return;
    var WIKI = 'https://skflx.github.io/ohns-wiki-skflx/';
    var $ = function (id) { return document.getElementById(id); };
    var ARC = { 0: 'Straight', 0.375: '3/8 circle', 0.5: '1/2 circle', 0.625: '5/8 circle' };
    var BY = {};
    D.FAMILIES.forEach(function (f) { f.items.forEach(function (n) { n.point = f.point; n.kind = f.label; BY[n.id] = n; }); });
    var SUT = {};
    D.SUTURES.forEach(function (s) { SUT[s.id] = s; });

    function el(tag, cls, kids) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        [].concat(kids == null ? [] : kids).forEach(function (k) { e.append(k); });
        return e;
    }
    function svg(tag, attrs, kids) {
        var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
        Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
        (kids || []).forEach(function (k) { e.append(k); });
        return e;
    }
    function draw(box, label, kids) {
        var s = svg('svg', { viewBox: box.map(r3).join(' '), role: 'img', 'aria-label': label }, kids);
        return s;
    }
    function r3(v) { return Math.round(v * 1000) / 1000; }
    function line(pts) { return 'M' + pts.map(function (p) { return r3(p[0]) + ' ' + r3(p[1]); }).join('L'); }

    /* ---- Geometry (mm). The needle hangs like a U, point at the left,
       thread end at the right, its lowest point at y = 0. ---- */
    function spine(n) {
        if (!n.arc) return { w: n.mm, h: 0, at: function (t, off) { return [-n.mm / 2 + t * n.mm, off]; } };
        var R = n.mm / (2 * Math.PI * n.arc), half = Math.PI * n.arc;
        return {
            R: R,
            w: 2 * R * (half > Math.PI / 2 ? 1 : Math.sin(half)),
            h: R - R * Math.cos(half),
            /* off > 0 is the outer (convex) side */
            at: function (t, off) {
                var a = Math.PI / 2 + half - 2 * half * t, r = R + off;
                return [r * Math.cos(a), r * Math.sin(a) - R];
            },
        };
    }
    /* Wire thickness is not published: this only looks right. */
    function wire(n) { return Math.min(1.1, 0.055 * n.mm + 0.1); }
    function halfWidth(n, t) {
        var w = wire(n) / 2;
        if (n.point === 'taper') return w * Math.min(1, Math.sqrt(t / 0.38));
        return w * (t < 0.3 ? 1.12 * Math.sin(Math.PI / 2 * Math.min(1, t / 0.2)) : 1.12 - 0.12 * Math.min(1, (t - 0.3) / 0.15));
    }
    function needle(n) {
        var S = spine(n), out = [], inn = [], edge = [], edge2 = [], shine = [], i, t, h;
        var side = n.point === 'cutting' ? -1 : 1;
        for (i = 0; i <= 80; i++) {
            t = i / 80; h = halfWidth(n, t);
            out.push(S.at(t, h)); inn.push(S.at(t, -h));
            if (t <= 0.3) { edge.push(S.at(t, side * h)); edge2.push(S.at(t, -h)); }
            if (t > 0.32 && t < 0.9) shine.push(S.at(t, -h * 0.4));
        }
        var g = svg('g', { 'class': 'nd-needle' }, [
            svg('path', { d: line(out.concat(inn.reverse())) + 'Z', fill: 'currentColor' }),
            svg('path', { d: line(shine), 'class': 'nd-shine', 'stroke-width': r3(wire(n) * 0.16) }),
        ]);
        if (n.point !== 'taper') g.append(svg('path', { d: line(edge) + (n.point === 'straight' ? line(edge2) : ''), 'class': 'nd-edge', 'stroke-width': r3(wire(n) * 0.34) }));
        /* the measured length: the check walks this path (smoke-pages) */
        var mid = [];
        for (i = 0; i <= 80; i++) mid.push(S.at(i / 80, 0));
        g.append(svg('path', { d: line(mid), 'class': 'nd-spine', fill: 'none' }));
        g.box = S;
        return g;
    }
    function thread(n) {
        var S = spine(n), a = S.at(1, 0), b = S.at(0.97, 0), dx = a[0] - b[0], dy = a[1] - b[1], k = 7 / Math.hypot(dx, dy);
        return svg('path', { 'class': 'nd-thread', d: 'M' + a.map(r3).join(' ') + 'q' + [dx * k, dy * k, dx * k + 4, dy * k * 1.15 - 1].map(r3).join(' ') });
    }
    function describe(n) { return n.id + ': ' + n.kind.toLowerCase() + ', ' + ARC[n.arc] + ', ' + n.mm + ' mm'; }
    /* Every small needle is drawn at one scale; KS is too long for it. */
    function mini(n) {
        var g = needle(n), S = g.box, p = wire(n), px = n.id === 'KS' ? 1.1 : 3.2;
        var s = draw([-S.w / 2 - p, -S.h - p, S.w + 2 * p, S.h + 2 * p], describe(n), [g]);
        s.style.width = r3((S.w + 2 * p) * px) + 'px';
        s.style.maxWidth = '100%';
        return s;
    }

    /* ---- One comparer, used twice: tap a third and it replaces the older pick. ---- */
    function comparer(host, first, buttons, paint) {
        var picks = first.slice(), newest = 1;
        function show(changed) {
            buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(picks.indexOf(b.dataset.id) >= 0)); });
            paint(picks, changed);
        }
        buttons.forEach(function (b) {
            b.addEventListener('click', function () {
                if (picks.indexOf(b.dataset.id) >= 0) return;
                newest = 1 - newest;
                picks[newest] = b.dataset.id;
                show(newest);
            });
        });
        show(-1);
    }
    /* The two picks as one table, so each label appears once. */
    function facts(host, heads, rows) {
        var cell = function (tag, scope, cls, text) { var c = el(tag, cls, text); if (scope) c.scope = scope; return c; };
        host.replaceChildren(el('table', 'nd-facts', [
            el('colgroup', '', [el('col'), el('col'), el('col')]),
            el('thead', '', el('tr', '', [el('td')].concat(heads.map(function (h) { return cell('th', 'col', h[1], el('span', '', h[0])); })))),
            el('tbody', '', rows.map(function (r) { return el('tr', '', [cell('th', 'row', '', r[0]), el('td', '', r[1]), el('td', '', r[2])]); })),
        ]));
    }
    /* one table row: the same field of both picks */
    function row(label, picks, get) { return [label, get(picks[0]), get(picks[1])]; }

    /* ---- Needles ---- */
    function rack() {
        var btns = [];
        D.FAMILIES.forEach(function (f) {
            var ul = el('ul', 'nd-rack');
            f.items.forEach(function (n) {
                var b = el('button', 'nd-pick', [el('span', 'nd-pic', mini(n)), el('b', '', n.id), el('small', '', n.mm + ' mm')]);
                b.type = 'button'; b.dataset.id = n.id;
                btns.push(b); ul.append(el('li', '', b));
            });
            var fam = el('div', 'nd-family', [el('h3', 'nd-fam', f.label), ul]);
            fam.style.setProperty('--n', f.items.length);
            $('nd-racks').append(fam);
        });
        return btns;
    }
    function stage(picks, changed) {
        var DIME = 17.91, GAP = 5, x = GAP, H = 13, kids = [], ns = picks.map(function (id) { return BY[id]; });
        ns.forEach(function (n) { H = Math.max(H, spine(n).h + 1.5); });
        var parts = ns.map(function (n, i) {
            var g = needle(n), S = g.box, out = svg('g', { transform: 'translate(' + r3(x + S.w / 2) + ' ' + H + ')' }, [svg('g', { 'class': 'nd-drive' + (i === changed ? ' is-new' : '') }, [thread(n), g])]);
            /* it moves the way it is driven: round its own centre */
            out.firstChild.style.transformOrigin = '0px ' + r3(n.arc ? -S.R : 0) + 'px';
            x += S.w + GAP + (n.arc ? 4 : 9);
            return out;
        });
        var W = Math.max(x + DIME + GAP - 2, 58), i;
        for (i = 0; i <= W; i++) kids.push(svg('path', { 'class': 'nd-tick', d: 'M' + i + ' ' + (H + 2) + 'v' + (i % 10 ? (i % 5 ? 0.6 : 1) : 1.6) }));
        kids.push(svg('circle', { 'class': 'nd-dime', cx: r3(W - DIME / 2 - 2), cy: r3(H - DIME / 2 + 0.6), r: DIME / 2 }));
        kids.push(svg('text', { 'class': 'nd-dime-t', x: r3(W - DIME / 2 - 2), y: r3(H - DIME / 2 + 1.2) }, [document.createTextNode('dime')]));
        var top = Math.max(H, DIME - 0.6) + 3;
        $('nd-stage').replaceChildren(draw([0, H - top, W, top + 4], ns.map(describe).join('. ') + '. Drawn at one scale beside a dime.', kids.concat(parts)));
        facts($('nd-facts'), ns.map(function (n) { return [n.id, '']; }), [
            row('Stands for', ns, function (n) { return n.of; }),
            row('Point', ns, function (n) { return n.kind; }),
            row('Curve', ns, function (n) { return ARC[n.arc]; }),
            row('Length', ns, function (n) { return n.mm + ' mm'; }),
            row('For', ns, function (n) { return n.use; }),
        ]);
    }

    /* ---- Points: the needle, and the hole it leaves beside the wound ---- */
    function pointFig(kind) {
        var n = { id: kind, point: kind, arc: 1 / 2, mm: 26, kind: '' }, g = needle(n), S = g.box;
        var c = 34, y = -4.6, hole = { taper: svg('circle', { cx: c, cy: y, r: 2.3, 'class': 'nd-hole' }), reverse: svg('path', { d: 'M' + (c - 2.8) + ' ' + (y - 2) + 'h5.6l-2.8 4.8z', 'class': 'nd-hole' }), cutting: svg('path', { d: 'M' + (c - 2.8) + ' ' + (y + 2) + 'h5.6l-2.8 -4.8z', 'class': 'nd-hole' }) }[kind];
        var kids = [svg('g', { transform: 'translate(' + r3(S.w / 2 + 1.5) + ' -1)' }, [thread(n), g]),
            svg('path', { d: 'M25 -13.4q4.5 .7 9 0t9 0V0H25z', 'class': 'nd-skin' }),
            svg('path', { d: 'M25 -13.4q4.5 .7 9 0t9 0', 'class': 'nd-wound' }), hole];
        var apex = { taper: y - 2.3, reverse: y + 2.8, cutting: y - 2.8 }[kind];
        if (kind === 'reverse') kids.push(svg('path', { d: 'M' + (c - 1) + ' ' + r3(apex - 1.7) + 'l1 1.7 1 -1.7', 'class': 'nd-edge', 'stroke-width': 0.45 }));
        if (kind === 'cutting') kids.push(svg('path', { d: 'M' + (c - 1) + ' ' + r3(apex + 1.7) + 'l1 -1.7 1 1.7', 'class': 'nd-edge', 'stroke-width': 0.45 }), svg('path', { d: 'M' + c + ' ' + r3(apex - 0.3) + 'l.5 -1.2 -.8 -1.1 .5 -1.3', 'class': 'nd-tear' }));
        kids.push(svg('path', { d: 'M' + (c + 0.02) + ' ' + y + 'V-17', 'class': 'nd-pull' + (kind === 'cutting' ? ' is-off' : '') }));
        return draw([0, -18, 44, 19], { taper: 'Taper needle and its round hole', reverse: 'Reverse cutting needle, sharp on the outer curve. The hole has a flat side toward the wound edge', cutting: 'Conventional cutting needle, sharp on the inner curve. The hole has a corner toward the wound edge, where it can tear' }[kind], kids);
    }
    function curveFig(arc) {
        var n = { id: '', point: 'taper', arc: arc, mm: 2 * Math.PI * 8 * (arc || 0.3183), kind: '' };
        var kids = arc ? [svg('circle', { cx: 0, cy: -8, r: 8, 'class': 'nd-ring' }), needle(n)] : [svg('path', { d: 'M-8 -8h16', 'class': 'nd-ring' }), svg('g', { transform: 'translate(0 -8)' }, [needle(n)])];
        return draw([-9.5, -17.5, 19, 19], ARC[arc], kids);
    }

    /* ---- Sutures: strength over six weeks ---- */
    function strength(picks) {
        var W = 640, H = 250, L = 44, R = 16, T = 26, B = 34;
        var X = function (d) { return r3(L + (W - L - R) * d / 42); }, Y = function (p) { return r3(T + (H - T - B) * (1 - p / 100)); };
        var kids = [], S = picks.map(function (id) { return SUT[id]; });
        [0, 50, 100].forEach(function (p) {
            kids.push(svg('path', { 'class': 'nd-grid', d: 'M' + L + ' ' + Y(p) + 'H' + (W - R) }), text(L - 8, Y(p) + 5, p + '%', 'end'));
        });
        [0, 7, 14, 21, 28, 35, 42].forEach(function (d) { kids.push(text(X(d), H - 10, d ? String(d) : 'Day 0', d === 42 ? 'end' : d ? 'middle' : 'start')); });
        S.forEach(function (s, i) {
            if (!s.pts.length) return;
            kids.push(svg('path', { 'class': 'nd-line is-' + i, d: line(s.pts.map(function (p) { return [X(p[0]), Y(p[1])]; })) }));
            s.pts.forEach(function (p) {
                kids.push(svg('circle', { 'class': 'nd-dot is-' + i, cx: X(p[0]), cy: Y(p[1]), r: 5 }));
                if (p[0]) {
                    var end = p[0] === 42;
                    /* the lower of two labels at one day goes under its dot */
                    var other = S[1 - i].pts.filter(function (q) { return Math.abs(q[0] - p[0]) < 3; })[0];
                    var under = p[1] > 10 && other && (other[1] > p[1] || (other[1] === p[1] && i));
                    kids.push(text(X(p[0]) + (end ? 0 : under ? -8 : 8), Y(p[1]) + (under ? 20 : -10), p[2] || p[1] + '%', end ? 'end' : under ? 'end' : 'start', 'nd-val'));
                }
            });
        });
        $('nd-plot').replaceChildren(draw([0, 0, W, H], 'Strength left, by day. ' + S.map(function (s) {
            return s.id + ': ' + (s.pts.length ? s.pts.map(function (p) { return 'day ' + p[0] + ', ' + (p[2] || p[1] + '%'); }).join('; ') : s.note);
        }).join('. ') + '.', kids));
        var rows = [
            row('What it is', S, function (s) { return s.gen; }),
            row('Build', S, function (s) { return s.build; }),
            row('Color', S, function (s) { return s.color; }),
            row('Gone by', S, function (s) { return s.gone; }),
            row('For', S, function (s) { return s.use; }),
        ];
        if (S[0].note || S[1].note) rows.unshift(row('Strength', S, function (s) { return s.note || 'As plotted'; }));
        facts($('nd-sfacts'), S.map(function (s, i) { return [s.id, 'nd-key is-' + i]; }), rows);
        function text(x, y, t, a, c) { return svg('text', { x: x, y: y, 'text-anchor': a, 'class': c || 'nd-ax' }, [document.createTextNode(t)]); }
    }
    function sutureTable() {
        D.SUTURES.forEach(function (s) {
            var held = s.pts.length ? s.pts.slice(1).map(function (p) { return p[1] === 100 ? 'No loss' : (p[2] || p[1] + '%') + ' at day ' + p[0]; }).join(', ') : s.note;
            $('nd-all').append(el('tr', '', [el('th', '', s.id), el('td', '', s.build), el('td', '', held), el('td', '', s.gone)]));
        });
    }

    /* ---- Combinations ---- */
    function source(r) {
        var a = el('a', '', r.job);
        /* note path -> address: the same rule as skotoHref in js/quiz/engine.js */
        a.href = r.quiz ? 'quiz-study.html?m=' + r.quiz[0] + '&q=' + r.quiz[1] : WIKI + r.note.replace(/\s/g, '-').replace(/&/g, '-and-').replace(/[?#<>:"|*]/g, '').toLowerCase();
        a.setAttribute('aria-label', r.job + ' (' + (r.quiz ? 'Quiz question' : 'Wiki note') + ')');
        return a;
    }
    function combos() {
        D.COMBOS.forEach(function (g) {
            var ul = el('ul', 'nd-combos');
            g.rows.forEach(function (r) {
                var n = BY[r.needle];
                ul.append(el('li', r.ended ? 'is-ended' : '', [
                    el('span', 'nd-job', source(r)),
                    el('span', 'nd-what', [el('b', '', r.suture), ' on ', el('b', '', r.needle), r.ended ? el('span', 'nd-end', 'Discontinued by Ethicon. ' + r.ended + '.') : '']),
                    el('span', 'nd-pic', mini(n)),
                    el('span', 'nd-code', r.code),
                ]));
            });
            $('nd-combo').append(el('div', 'nd-area', [el('h3', 'nd-fam', g.area), ul]));
        });
    }

    document.querySelectorAll('[data-point]').forEach(function (e) { e.append(pointFig(e.dataset.point)); });
    document.querySelectorAll('[data-curve]').forEach(function (e) { e.append(curveFig(+e.dataset.curve)); });
    comparer($('nd-stage'), ['RB-1', 'PS-1'], rack(), stage);
    var pills = D.SUTURES.map(function (s) {
        var b = el('button', 'site-pill', s.id);
        b.type = 'button'; b.dataset.id = s.id;
        return b;
    });
    $('nd-pills').append.apply($('nd-pills'), pills);
    comparer($('nd-plot'), ['Vicryl', 'Vicryl Rapide'], pills, strength);
    sutureTable();
    combos();
    $('nd').dataset.ready = '1';
})();
