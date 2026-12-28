/* =============================================================
   cv-timeline.js — the journey on cv-timeline.html.
   One value, the month, drives everything: the globe (scene
   js/diagrams/globe.js), the readout beside it and the cursor on the
   chart. Every fact is read from the page's own marks and log, which
   the private cv repo generates; nothing is written here.
   ============================================================= */
(function () {
    'use strict';
    var trip = document.querySelector('.trip'), chart = document.querySelector('.chart');
    if (!trip || !chart || !window.ASCII3D) return;

    var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var ARROWS = 14;         /* dots drawn along each move */
    var reduced = false;
    try { reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* no-op */ }

    function $(cls) { return trip.querySelector('.' + cls); }
    function month(y) { return Math.round(parseFloat(y) * 12); }
    function el(tag, text) { var n = document.createElement(tag); n.textContent = text; return n; }

    /* ---------- the marks on the chart ---------- */
    var bars = [].map.call(chart.querySelectorAll('.role-bar'), function (a) {
        return { a: a, lane: a.dataset.lane, from: month(a.dataset.from), to: month(a.dataset.to), text: a.title, name: a.textContent.trim() };
    });
    var points = [].map.call(chart.querySelectorAll('.pt'), function (a) {
        return { a: a, at: month(a.dataset.at), kind: a.classList.contains('paper') ? 'paper' : a.classList.contains('award') ? 'award' : 'talk', text: a.title };
    });
    /* the places, from the year-by-year log (newest first there) */
    var stops = [].map.call(document.querySelectorAll('.log [data-place]'), function (li) {
        var d = li.dataset;
        return { from: month(d.from), to: month(d.to), years: 'years' in d, place: d.place, note: d.note, lat: +d.lat, lon: +d.lon };
    }).reverse();
    /* places without dates come first: each gets a year of slider before the first dated one, and no date is claimed */
    var early = stops.filter(function (s) { return isNaN(s.from); }).length;
    for (var e = early - 1; e >= 0 && stops[early]; e--) { stops[e].to = stops[e + 1].from; stops[e].from = stops[e].to - 12; }
    var roles = bars.filter(function (b) { return b.lane !== 'Places'; });
    if (!stops[early]) { trip.hidden = true; return; }

    var y0 = +chart.dataset.y0, y1 = +chart.dataset.y1, last = month(chart.dataset.now);
    var first = Math.min(stops[0].from, y0 * 12);

    /* ---------- globe ---------- */
    var scene = window.ASCII3D.get('globe'), fig = trip.querySelector('[data-a3d]');
    var view = null, goal = null, raf = 0;

    /* n points on the great circle from a to b, ends left out */
    function arc(a, b, n) {
        var p = scene.toPoint(a.lon, a.lat), q = scene.toPoint(b.lon, b.lat), out = [];
        var w = Math.acos(Math.max(-1, Math.min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2])));
        if (w < 1e-3) return out;
        for (var i = 1; i < n; i++) {
            var t = i / n, k = Math.sin((1 - t) * w) / Math.sin(w), m = Math.sin(t * w) / Math.sin(w);
            out.push([0, 1, 2].map(function (j) { return p[j] * k + q[j] * m; }));
        }
        return out;
    }
    function dot(at, mark, ink) { return { at: at, text: '', mark: mark, ink: ink, leader: false, clear: false, hideOccluded: true }; }

    function drawStops(i) {
        var labels = [];
        for (var k = 0; k <= i; k++) {
            if (k) arc(stops[k - 1], stops[k], ARROWS).forEach(function (p) { labels.push(dot(p, '.', k === i ? 'signal' : 'ink')); });
            if (k < i) labels.push(dot(scene.toPoint(stops[k].lon, stops[k].lat), 'o', 'ink'));
        }
        labels.push(dot(scene.toPoint(stops[i].lon, stops[i].lat), '@', 'signal'));
        scene.labels = labels;
    }
    function turn() {
        raf = 0;
        var st = fig.__a3d;
        if (!st || !goal) return;
        var dy = ((goal.lon - st.v.yaw) % 360 + 540) % 360 - 180, dp = goal.lat - st.v.pitch;
        var near = Math.abs(dy) + Math.abs(dp) < 0.5, k = reduced || near ? 1 : 0.12;
        st.v.yaw += dy * k; st.v.pitch += dp * k;
        st.refresh();
        if (!near && !reduced) raf = requestAnimationFrame(turn); else goal = null;
    }
    fig.addEventListener('pointerdown', function () { goal = null; });

    /* ---------- one month ---------- */
    var range = $('trip-range'), play = $('trip-play'), cursors = [], shown = -1;
    range.min = first; range.max = last;
    [].forEach.call(chart.querySelectorAll('.grid-lines'), function (g) {
        var c = document.createElement('i');
        c.className = 'cursor'; g.appendChild(c); cursors.push(c);
    });

    function count(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

    function show(m) {
        m = Math.max(first, Math.min(last, m));
        range.value = m;
        range.style.setProperty('--at', (m - first) / (last - first) * 100 + '%');
        var i = 0;
        while (i + 1 < stops.length && stops[i + 1].from <= m) i++;
        var stop = stops[i], here = m >= stop.from && (m < stop.to || i === stops.length - 1);
        var year = Math.floor(m / 12);
        var when = i < early ? 'Before ' + Math.floor(stops[early].from / 12) : stop.years ? '' + year : MONTHS[((m % 12) + 12) % 12] + ' ' + year;
        range.setAttribute('aria-valuetext', when + (here ? ', ' + stop.place : ''));
        $('trip-date').textContent = when;
        $('trip-place').textContent = here ? stop.place : m < stop.from ? 'Before ' + stop.place.split(',')[0] : 'After ' + stop.place.split(',')[0];
        $('trip-note').textContent = here ? stop.note : '';

        var dl = $('trip-roles'), lane = '';
        dl.textContent = '';
        roles.forEach(function (b) {
            var on = b.from <= m && (m < b.to || m === last && b.to >= last);
            b.a.classList.toggle('off', !on);
            if (!on) return;
            if (b.lane !== lane) { lane = b.lane; dl.appendChild(el('dt', lane)); dl.appendChild(document.createElement('dd')); }
            var a = el('a', b.name);
            a.href = b.a.getAttribute('href');
            if (dl.lastChild.firstChild) dl.lastChild.append(', ');
            dl.lastChild.appendChild(a);
        });
        bars.forEach(function (b) { if (b.lane === 'Places') b.a.classList.toggle('off', !(b.from <= m && m < b.to)); });

        var n = { paper: 0, talk: 0, award: 0 };
        points.forEach(function (p) {
            var on = p.at <= m;
            p.a.classList.toggle('off', !on);
            if (on) n[p.kind]++;
        });
        $('trip-sum').textContent = !(n.paper + n.talk + n.award) ? '' : 'So far: ' + [count(n.paper, 'article', 'articles'), count(n.talk, 'abstract or talk', 'abstracts and talks'), count(n.award, 'award', 'awards')].join(', ');

        chart.classList.toggle('is-past', m < last);
        var left = Math.max(0, (m / 12 - y0) / (y1 - y0) * 100) + '%';
        cursors.forEach(function (c) { c.style.left = left; c.hidden = m >= last || m < y0 * 12; });

        if (i !== shown) {
            shown = i;
            drawStops(i);
            goal = { lon: stop.lon, lat: stop.lat };
            if (!raf) raf = requestAnimationFrame(turn);
        }
    }

    /* ---------- play ---------- */
    var timer = 0;
    function stopPlay() { clearInterval(timer); timer = 0; play.textContent = 'Play'; }
    function step() {
        var m = +range.value;
        if (m >= last) { stopPlay(); return; }
        if (reduced) {                               /* no sweep: jump from move to move */
            var next = stops.filter(function (s) { return s.from > m; })[0];
            show(next ? next.from : last);
        } else show(m + 1);
    }
    play.addEventListener('click', function () {
        if (timer) { stopPlay(); return; }
        if (+range.value >= last) show(first);
        play.textContent = 'Pause';
        timer = setInterval(step, reduced ? 2500 : 80);
    });
    range.addEventListener('input', function () { stopPlay(); show(+range.value); });

    /* A click on empty chart goes to that month; a mark still opens its entry. */
    chart.addEventListener('click', function (e) {
        var track = e.target.closest('.track');
        if (!track || e.target.closest('a')) return;
        var r = track.getBoundingClientRect();
        stopPlay();
        show(Math.round((y0 + (e.clientX - r.left) / r.width * (y1 - y0)) * 12));
    });

    /* ---------- details on hover or focus, in place of the slow native tooltip ---------- */
    var tip = el('div', '');
    tip.className = 'tip'; tip.hidden = true;
    document.body.appendChild(tip);
    bars.concat(points).forEach(function (b) {
        b.a.setAttribute('aria-label', b.text);
        b.a.removeAttribute('title');
        function open() {
            tip.textContent = b.text; tip.hidden = false;
            var r = b.a.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
            var x = Math.max(16, Math.min(document.documentElement.clientWidth - w - 16, Math.max(r.left, 16)));
            var above = r.top - h - 8;
            tip.style.left = x + window.scrollX + 'px';
            tip.style.top = (above > 60 ? above : r.bottom + 8) + window.scrollY + 'px';
        }
        function close() { tip.hidden = true; }
        b.a.addEventListener('mouseenter', open); b.a.addEventListener('mouseleave', close);
        b.a.addEventListener('focus', open); b.a.addEventListener('blur', close);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') tip.hidden = true; });

    show(last);
})();
