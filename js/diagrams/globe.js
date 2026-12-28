/* =============================================================
   globe — the places on the CV timeline (cv-timeline.html).
   A plain Earth: land is shaded, sea is blank. js/cv-timeline.js
   turns it and adds the stops, which come from the page.

   Coastlines: Natural Earth 1:110m land (public domain), sampled
   every 2.5 degrees. Each row below is one band of latitude from
   north to south, west to east from 180 W, four cells per hex digit.
   Preview: node tools/ascii3d.mjs render globe --inks
   Schema:  docs/diagrams.md
   ============================================================= */
(function () {
    'use strict';
    if (!window.ASCII3D) return;

    var STEP = 2.5, D = Math.PI / 180;
    var LAND = [
        '000000000000000000000000000000000000',
        '000000000000000000000000000000000000',
        '000000000000000000000000000000000000',
        '000000000ff9ffffe0000000000000000000',
        '000000133fcfffff000700000000c0000000',
        '00000129900fffff00000000e001f8000000',
        '000003c034003fff00000006007ff8008000',
        '8040017c6fe01fffffffffe61dfffff7f800',
        'fffffffffffffffffffe01fa140000000000',
        '0ffffffffffffffffff802c0000000000000',
        '00fffffff51c1f00800f7ffffffffffffffe',
        '03ffffffc0600e00003e7ffffffffffffef8',
        '01e07fffe07a0000003e7fffffffffff8080',
        '00801ffff87e00000214fffffffffffe0380',
        '00000ffffeff80000d1fffffffffffff0300',
        '000007ffffffc00003ffffffffffffff0000',
        '000003fffff4e00003ffffffffffffff0000',
        '000003fffffc000001fff5f7fffffffe0000',
        '000003fffff0000001ebe0effffffffc4000',
        '000003ffffe000000f86f6f3fffffff08000',
        '000001ffffc000000f029ff3fffffe208000',
        '000001ffffc0000000f007ffffffff130000',
        '0000007fff80000007f003ffffffff040000',
        '0000005ffe0000000ffeebffffffff800000',
        '0000003fc10000000fffffefffffff800000',
        '0000000f810000003ffffdf3ffffff000000',
        '00000007800000003ffffdfe1ffffe800000',
        '00000003880000007ffffeff0fe7e0000000',
        '00000003d81800003ffffefe07c3d0000000',
        '00000000780000007fffff780781e0800000',
        '000000000e0000007fffffe00301f0c00000',
        '00000000002800003fffff90030160000000',
        '00000000017f00001ffffff0000100200000',
        '00000000007f80000fbffff0008080000000',
        '00000000007ff000000fffe0000186000000',
        '0000000000fff000000fffc00000ce000000',
        '0000000000fffc00000fff800000ce8c0000',
        '0000000000ffff80000fff0000004083c000',
        '0000000000ffffc00007ff0000002001e000',
        '0000000000ffffc00007ff00000001a08000',
        '00000000007fff800007ff00000000000000',
        '00000000007fff000007ff100000000c0000',
        'ffffffffffffffffffffff300000007e4000',
        '00000000000fff000007fc300000007fe000',
        '00000000000fff000007fc60000003fff000',
        '00000000000ffc000003fc60000007fff000',
        '00000000000ff8000003f800000007fff800',
        '00000000001ff0000001f800000003fff800',
        '00000000001ff0000001f000000003fff800',
        '00000000001fe0000001c000000003c3f800',
        '00000000001f80000000000000000000f000',
        '00000000001f000000000000000000002002',
        '00000000003c000000000000000000002004',
        '00000000001c000000000000000000000008',
        '000000000038000000000000000000000010',
        '000000000038000000000000000000000000',
        '000000000030800000000000000000000000',
        '000000000018000000000000000000000000',
        '000000000000000000000000000000000000',
        '000000000000000000000000000000000000',
        '000000000000000000000000000000000000',
        '000000000000800000000000000000000000',
        '000000000002000000000006000044000000',
        '00000000000400000000047ff1fffffff800',
        '00000000003e000005ffffffe7fffffffff0',
        '00000101ffbf00007fffffffffffffffffe0',
        '0003fffffff00003ffffffffffffffffff80',
        '013fffffff800e3fffffffffffffffffffe0',
        '003ffffffff8007fffffffffffffffffff00',
        '001ffffffffffffffffffffffffffffffff0',
        '000000000000000000000000000000000000',
        '000000000000000000000000000000000000'
    ];

    function isLand(lon, lat) {
        var c = Math.floor((lon + 180) / STEP), r = Math.floor((90 - lat) / STEP);
        return !!(parseInt((LAND[r] || '').charAt(c >> 2) || '0', 16) & (8 >> (c & 3)));
    }
    /* longitude 0 faces the viewer at yaw 0, north is up, east is right */
    function at(lon, lat) {
        return [Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D), -Math.cos(lat * D) * Math.cos(lon * D)];
    }

    /* a dot every 15 degrees keeps the open sea round */
    var SEA = [];
    for (var la = -75; la <= 75; la += 15) for (var lo = -180; lo < 180; lo += 15) if (!isLand(lo, la)) SEA.push(at(lo, la));

    window.ASCII3D.define('globe', {
        alt: 'A globe that turns to the place shown beside it.',
        cols: 60, rows: 31, minFont: 6,
        camera: { yaw: 95, pitch: 28, fit: 0.97, persp: 6, frame: 'sphere' },
        light: { dir: [-0.35, 0.5, -0.8], ambient: 0.3, diffuse: 0.6, spec: 0 },
        fog: 0, idEdges: false, readout: false,
        toPoint: at,
        parts: [{
            kind: 'surface', fn: at, wrapU: true,
            u: [-180, 180, 144], v: [-90, 90, 72],
            inkAt: function (lon, lat) { return isLand(lon, lat) ? 'muted' : 'ghost'; }
        }, { kind: 'points', points: SEA, glyph: '.', ink: 'faint' }],
        labels: []
    });
})();
