"""Draws images/quiz/eea-skull-base/*. Not part of the site or its checks; run it only to change a figure.

    python3 tools/eea-figures.py <bodyparts3d dir> <output dir> [figure ...]

Figures: wall coronal sagittal septum pterygoid vidian depth1 depth2 depth3 depth4 depth5 depthlabels. With none named, all are drawn.
Needs numpy, scipy, pillow and contourpy. pterygoid also needs vtk, tools/bone_figures.py and the BodyParts3D folder set up as in
.claude/skills/quiz-guide/rendered-figures.md; for every other figure the first argument is not read. SS=2 gives a quick draft; the default,
SS=4, is what the site uses, and a depth frame then takes several minutes and 3 to 4 GB of memory.

Method: each base is drawn as smooth shapes, every shape is given a height (dome, tube, pit), and the height map is lit
from the upper left, so shading and shadow come from form. Bases are WebP; overlays are SVG on the same coordinates.
wall-tap.svg is the lit wall traced into colour bands, because the page inlines it and an SVG may not hold a picture.
All shapes are placed by hand (schematic) except the bone in the pterygoid figure.
Colour: artery red-brown, nerve ochre, vein blue-grey, dura warm grey; dark red is a cut or limit, dark blue a window outline.
"""
import os, re, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
BP, OUT = sys.argv[1], sys.argv[2]
S = int(os.environ.get('SS', 4))                                   # working pixels per drawing unit; saved at 2 per unit
INK, RED, ART, BLUE, NERVE, NED, VED = '#1c1c1c', '#941b1b', '#b4574d', '#1b4f94', '#d9bb6c', '#8F7840', '#74839F'   # RED: a cut or limit. BLUE: a window outline or measurement
LINING, EDGE, BONE, CSF, DURA, VEIN = '#ecd3ca', '#7F6E62', '#D9CEB7', '#D6D1C7', '#dddbd3', '#a3b1c9'
rgb = lambda h: np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], 'f4')/255
gau = lambda a, s: nd.gaussian_filter(a, s*S, mode='nearest', truncate=3) if s*S > .3 else a
def smoothstep(a, b, x): t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)

# ---- shapes: smooth curves through points, kept as SVG path strings
def cr(P, closed=True, k=1/6):          # a point (x, y, 1) is a corner
    n = len(P); f = lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')
    q = [np.array(p[:2], float) for p in P]; c = [len(p) > 2 for p in P]
    g = lambda i: q[i % n] if closed else q[min(max(i, 0), n-1)]
    d = f'M{f(q[0][0])} {f(q[0][1])}'
    for i in range(n if closed else n-1):
        a, b = g(i), g(i+1)
        h1 = a if c[i % n] else a+(b-g(i-1))*k
        h2 = b if c[(i+1) % n] else b-(g(i+2)-a)*k
        d += 'C'+' '.join(f(v) for v in (*h1, *h2, *b))
    return d+('Z' if closed else '')
def flat(d):
    out, cur, p = [], [], None
    for cmd, args in re.findall(r'([MLCZ])([^MLCZ]*)', d):
        v = [float(x) for x in re.findall(r'-?\d+\.?\d*', args)]
        if cmd == 'M': cur = [(v[0], v[1])]; out.append(cur)
        elif cmd == 'L': cur += list(zip(v[::2], v[1::2]))
        elif cmd == 'C':
            for i in range(0, len(v), 6):
                a = np.array(cur[-1]); b, c, e = (np.array(v[i+j:i+j+2]) for j in (0, 2, 4))
                for t in np.linspace(0, 1, 17)[1:]: cur.append(tuple(a*(1-t)**3+3*b*t*(1-t)**2+3*c*t*t*(1-t)+e*t**3))
    return out
def mirror(d, cx=350): return re.sub(r'(-?\d+\.?\d*) (-?\d+\.?\d*)', lambda m: f'{2*cx-float(m[1]):g} {m[2]}', d)

# ---- height-map picture
class Relief:
    def __init__(s, w, h, seed=3):
        s.w, s.h = w, h; s.sh = (h*S, w*S); s.H = np.zeros(s.sh, 'f4'); s.C = np.ones(s.sh+(3,), 'f4'); s.on = np.zeros(s.sh, 'f4'); s.wet = np.zeros(s.sh, 'f4')
        s.edges = []; s.hide = None; s.own = np.zeros(s.sh, 'i2'); s.rng = np.random.default_rng(seed); s.Y, s.X = (a.astype('f4')/S for a in np.mgrid[:s.sh[0], :s.sh[1]])
    def mask(s, *ds):
        im = Image.new('L', (s.sh[1], s.sh[0])); dr = ImageDraw.Draw(im)
        for d in ds:
            for p in flat(d):
                if len(p) > 2: dr.polygon([(x*S, y*S) for x, y in p], fill=255)
        return np.asarray(im) > 0
    def inside(s, m): return nd.distance_transform_edt(m).astype('f4')/S
    def line(s, *ds):                   # distance to a curve
        im = Image.new('L', (s.sh[1], s.sh[0]), 1); dr = ImageDraw.Draw(im)
        for d in ds:
            for p in flat(d): dr.line([(x*S, y*S) for x, y in p], fill=0, width=1)
        return nd.distance_transform_edt(np.asarray(im)).astype('f4')/S
    def along(s, d):                    # distance to a curve and position along it, 0 to 1
        p = np.array(flat(d)[0]); im = np.ones(s.sh, 'u1'); L = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; q = np.linspace(0, L[-1], int(L[-1]*S*2)); pos = np.zeros(s.sh, 'f4')
        xs, ys = (np.clip((np.interp(q, L, p[:, i])*S).astype(int), 0, s.sh[1-i]-1) for i in (0, 1)); im[ys, xs] = 0; pos[ys, xs] = q/L[-1]
        dd, ix = nd.distance_transform_edt(im, return_indices=True); return dd.astype('f4')/S, pos[ix[0], ix[1]]
    def rod(s, d, w0, w1=None, off=0, z=None, col='#b4574d', dark=.25, wet=1, flat_=1, line='#7F6E62', lw=1, tex=None, ends=(0, 0), ref=None, sink=(0, 0)):
        # a cord or vessel lying on the surface (off = lift above it) or at given heights z along its length; it hides only what is behind it
        w1 = w0 if w1 is None else w1; p = np.array(flat(d)[0]); L = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; q = np.linspace(0, L[-1], max(8, int(L[-1]*S*1.5))); P = np.stack([np.interp(q, L, p[:, i]) for i in (0, 1)], 1); u = q/L[-1]
        g = max(w0, w1)/2+3; x0, y0 = np.maximum(((P.min(0)-g)*S).astype(int), 0); x1, y1 = np.minimum(((P.max(0)+g)*S).astype(int)+1, (s.sh[1], s.sh[0]))
        if x1-x0 < 2 or y1-y0 < 2: return None
        im = np.ones((y1-y0, x1-x0), 'u1'); ix, iy = (P[:, 0]*S).astype(int)-x0, (P[:, 1]*S).astype(int)-y0; k = np.nonzero((ix >= 0) & (iy >= 0) & (ix < x1-x0) & (iy < y1-y0))[0]
        if not len(k): return None
        im[iy[k], ix[k]] = 0; at = np.zeros(im.shape, 'i4'); at[iy[k], ix[k]] = k; j = nd.distance_transform_edt(im, return_distances=False, return_indices=True); near = at[j[0], j[1]]
        tn = np.gradient(nd.gaussian_filter1d(P, 2*S, axis=0, mode='nearest'), axis=0); tn /= np.linalg.norm(tn, axis=1)[:, None]; gy, gx = np.mgrid[y0:y1, x0:x1]; vx, vy = (gx+.5)/S-P[near, 0], (gy+.5)/S-P[near, 1]
        al = vx*tn[near, 0]+vy*tn[near, 1]; dd = np.abs(vy*tn[near, 0]-vx*tn[near, 1]).astype('f4'); past = ((near == 0) & (al < -.4)) | ((near == len(P)-1) & (al > .4)); dd = np.where(past, 1e3, dd); t = np.clip(u[near]+al/L[-1], 0, 1).astype('f4'); w = (w0+(w1-w0)*t)/2
        for e, f in zip(ends, (t, 1-t)): w = w*(np.sqrt(np.clip(f/e, 0, 1)) if e else 1)       # thins away over this share of its length
        show = np.ones_like(t)
        for e, f in zip(sink, (t, 1-t)): show = show*(smoothstep(0, e, f) if e else 1)          # passes out of sight under the surface over this share
        if z is None:
            cx, cy = np.clip((P[:, 0]*S).astype(int), 0, s.sh[1]-1), np.clip((P[:, 1]*S).astype(int), 0, s.sh[0]-1); zz = nd.gaussian_filter1d((s.H if ref is None else ref)[cy, cx], 16*S, mode='nearest')+(off if np.isscalar(off) else np.interp(u, np.linspace(0, 1, len(off)), off))
        else: zz = np.interp(u, np.linspace(0, 1, len(z)), z) if not np.isscalar(z) else np.full(len(u), z)
        sl = (slice(y0, y1), slice(x0, x1)); r2 = np.clip(1-(dd/np.maximum(w, 1e-3))**2, 0, 1); h = (np.interp(t, u, zz)+w*np.sqrt(r2)*flat_).astype('f4'); m = (dd < w) & (h > s.H[sl])
        h = np.where(m, s.H[sl]+(h-s.H[sl])*show**.6, h).astype('f4'); c = rgb(col)*(1-dark*(1-r2[..., None])**1.5)
        if tex is not None: c = c*(1+tex[sl][..., None])
        s.H[sl] = np.where(m, h, s.H[sl]); s.C[sl] = np.where(m[..., None], c*show[..., None]+s.C[sl]*(1-show[..., None]), s.C[sl]); s.wet[sl] = np.where(m, wet, s.wet[sl]); full = np.zeros(s.sh, bool); full[sl] = m
        if any(sink): s.own[full] = 0; g_ = nd.gaussian_gradient_magnitude(m.astype('f4'), .5*S)*show; s.C[sl] = s.C[sl]*(1-np.clip(g_*S*1.3, 0, .9)[..., None])+rgb(line)*np.clip(g_*S*1.3, 0, .9)[..., None]
        else: s.edge(full, line, lw)
        return full
    def net(s, parts, col, line, dark=.3, tex=None, soft=3, close=5, lw=1, within=None):
        # branching cords drawn as one surface. Each part is a list of points (x, y, width, height of the centre line); parts that meet blend into each other
        HH = np.full(s.sh, -1e4, 'f4'); RR = np.zeros(s.sh, 'f4')
        for part in parts:
            p = np.array(flat(cr([q[:2] for q in part], False))[0]); L = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; q = np.linspace(0, L[-1], max(8, int(L[-1]*S*1.5))); P = np.stack([np.interp(q, L, p[:, i]) for i in (0, 1)], 1)
            W, Z = (nd.gaussian_filter1d(np.interp(q, L[::16], [k[i] for k in part]), 6*S, mode='nearest') for i in (2, 3)); g = max(k[2] for k in part)/2+2
            x0, y0 = np.maximum(((P.min(0)-g)*S).astype(int), 0); x1, y1 = np.minimum(((P.max(0)+g)*S).astype(int)+1, (s.sh[1], s.sh[0])); im = np.ones((y1-y0, x1-x0), 'u1'); at = np.zeros(im.shape, 'i4')
            ix, iy = (P[:, 0]*S).astype(int)-x0, (P[:, 1]*S).astype(int)-y0; k = np.nonzero((ix >= 0) & (iy >= 0) & (ix < x1-x0) & (iy < y1-y0))[0]
            if not len(k): continue
            im[iy[k], ix[k]] = 0; at[iy[k], ix[k]] = k; j = nd.distance_transform_edt(im, return_distances=False, return_indices=True); near = at[j[0], j[1]]; gy, gx = np.mgrid[y0:y1, x0:x1]
            vx, vy = (gx+.5)/S-P[near, 0], (gy+.5)/S-P[near, 1]; tn = np.gradient(nd.gaussian_filter1d(P, 2*S, axis=0, mode='nearest'), axis=0); tn /= np.linalg.norm(tn, axis=1)[:, None]; al, pe = vx*tn[near, 0]+vy*tn[near, 1], vy*tn[near, 0]-vx*tn[near, 1]
            past = ((near == 0) & (al < 0)) | ((near == len(P)-1) & (al > 0)); dd = np.where(past, np.hypot(vx, vy), np.abs(nd.gaussian_filter(pe, .9*S))); w = nd.gaussian_filter(W[near], 1.5*S)/2; r2 = np.clip(1-(dd/w)**2, 0, 1); h = np.where(dd < w, gau(Z[near].astype('f4'), 2)+w*np.sqrt(r2), -1e4); sl = (slice(y0, y1), slice(x0, x1)); a = HH[sl]
            both = (h > -9e3) & (a > -9e3); HH[sl] = np.where(both, smax(a, h, soft), np.maximum(a, h)); RR[sl] = np.maximum(RR[sl], r2)
        m = HH > -9e3; c = nd.distance_transform_edt(~m)/S; c = (nd.distance_transform_edt(c < close)/S > close) & ~m                # round off the crotch where two branches part
        if c.any(): j = nd.distance_transform_edt(~m, return_distances=False, return_indices=True); hh = gau(HH[j[0], j[1]], 1.2); HH = np.where(c, hh, HH); m |= c
        m &= HH > s.H; m = m if within is None else m & within; k = rgb(col)*(1-dark*(1-RR[..., None])**1.5)
        if tex is not None: k = k*(1+tex[..., None])
        s.H = np.where(m, HH, s.H).astype('f4'); s.C = np.where(m[..., None], k, s.C).astype('f4'); s.wet[m] = 1; s.edge(m, line, lw); return m
    def noise(s, a, b=None):
        k = 1 if a > 6 else S; z = S/k   # coarse noise is made small and enlarged
        n = s.rng.standard_normal((int(s.sh[0]/z)+1, int(s.sh[1]/z)+1)).astype('f4') if z > 1 else s.rng.standard_normal(s.sh).astype('f4')
        o = nd.gaussian_filter(n, a*S/z)-(nd.gaussian_filter(n, b*S/z) if b else 0)
        if z > 1: o = nd.zoom(o, z, order=1)[:s.sh[0], :s.sh[1]]
        return (o/o.std()).astype('f4')
    def paint(s, m, col, op=1, soft=.3):
        a = gau(m.astype('f4'), soft)[..., None]*op; s.C = s.C*(1-a)+(rgb(col) if isinstance(col, str) else col)*a
    def bone(s, m, rim=4.5, col='#D9CEB7', deep='#A5947D', edge='#EDE5D4', grain=1.25): # cut bone: ivory edge, open lattice inside
        d = s.inside(m); n = np.abs(s.noise(grain, grain*2.6)); v = smoothstep(.25, 1.1, n)*smoothstep(rim*.6, rim*1.6, d)
        s.C[m] = (rgb(col)*(1-v[..., None]*.55)+rgb(deep)*v[..., None]*.55)[m]; s.paint(m & (d < rim), edge, .85, .6)
        s.H -= np.where(m, v*.55, 0)
    def vessels(s, m, n=60, col='#B4574D', op=.3, step=5, length=40, w=1):
        im = Image.new('L', (s.sh[1], s.sh[0])); dr = ImageDraw.Draw(im); ys, xs = np.nonzero(m[::S, ::S]); r = s.rng
        def walk(x, y, a, l, wd):
            for i in range(l):
                a += r.normal(0, .28); x2, y2 = x+step*np.cos(a), y+step*np.sin(a); ww = wd*(1-i/l*.7)
                dr.line([(x*S, y*S), (x2*S, y2*S)], fill=int(255*min(1, .35+ww*.4)), width=max(1, int(ww*S*.55))); x, y = x2, y2
                if l > 8 and r.random() < .13: walk(x, y, a+r.choice((-1, 1))*r.uniform(.4, .9), l//2, ww*.7)
        for i in r.integers(0, len(xs), n): walk(xs[i], ys[i], r.uniform(0, 6.3), length, w*r.uniform(.6, 1.2))
        s.paint(gau((np.asarray(im)/255).astype('f4'), .35)*m, col, op, .3)
    def flatcut(s, m, col, h=0, bevel=0, line='#7F6E62', lw=1.0): # a cut surface lying at height h
        d = s.inside(m); s.H = np.where(m, h-(bevel*(1-smoothstep(0, 3, d)) if bevel else 0), s.H).astype('f4'); s.paint(m, col); s.edge(m, line, lw); s.on = np.maximum(s.on, m); return d
    def cavity(s, m, depth=60, wall='#E4C3B8', deep='#BE9B91', lining='#F0DBD4', lw=4, r=26): # an air space seen past the cut: lining at the rim, wall falling away
        d = s.inside(m); s.H = np.where(m, -depth*(1-(1-np.clip(d/r, 0, 1))**2.2)+s.noise(18)*2.2*smoothstep(8, 40, d), s.H).astype('f4'); t = smoothstep(4, 46, d)[..., None]
        s.C = np.where(m[..., None], rgb(wall)*(1-t)+rgb(deep)*t, s.C).astype('f4'); s.paint(m & (d < lw), lining, 1, .4); s.edge(m, '#7F6E62', 1.1); s.wet = np.maximum(s.wet, m*.8)
        s.vessels(m & (d > 8), max(4, int(m.sum()/S/S/900)), op=.22, length=14); return d
    def edge(s, m, col, lw): s.edges.append((col, lw)); s.own[m] = len(s.edges)
    def ink(s):                         # fine outlines of whatever is still showing
        for i, (col, lw) in enumerate(s.edges):
            m = s.own == i+1
            if not m.any(): continue
            g_ = nd.gaussian_gradient_magnitude(m.astype('f4'), .45*S*max(.5, lw/1.4)); s.paint(np.clip(g_/g_.max(), 0, 1)*(1 if s.hide is None else 1-s.hide), col, .9, 0)
    def shade(s, light=(-.5, -.6, .95), amb=.52, k=1.0, ao=((3, .05), (10, .022), (28, .010)), spec=.07, shadow=60, warm=(.02, .11, .14), glow=None, point=None):
        H = gau(s.H, .35); L = np.array(light, 'f4'); L /= np.linalg.norm(L)
        gy, gx = np.gradient(H, 1/S); N = np.stack([-gx*k, -gy*k, np.ones_like(H)], -1); N /= np.linalg.norm(N, axis=-1, keepdims=True)
        if point is not None:           # a lamp close to the wall instead of parallel light
            V = np.stack([point[0]-s.X, point[1]-s.Y, point[2]-H], -1); V /= np.linalg.norm(V, axis=-1, keepdims=True)
        dif = np.clip(N @ L, 0, 1) if point is None else np.clip((N*V).sum(-1), 0, 1)
        occ = np.ones_like(H)
        for r, g in ao: occ *= np.exp(-g*np.clip(gau(H, r)-H, 0, None))
        q = 2; h = H[::q, ::q]; lit = np.zeros_like(h); n = int(shadow); st = L[:2]/np.hypot(*L[:2]); rise = L[2]/np.hypot(*L[:2])
        for i in range(1, n+1):         # soft shadow: march toward the light
            t = i*shadow/n; dx, dy = int(round(st[0]*t*S/q)), int(round(st[1]*t*S/q))
            b = nd.shift(h, (-dy, -dx), order=0, mode='nearest') if (dx or dy) else h
            lit = np.maximum(lit, (b-h-t*rise)/(4+t*.8))
        lit = np.clip(gau(nd.zoom(lit, q, order=1)[:s.sh[0], :s.sh[1]], 3), 0, 1)
        dif = dif*(1-lit*.55)
        E = (amb*occ+(1-amb)*1.28*dif*(.45+.55*occ))
        if glow is not None: E = E*glow
        E = smax(E, .40, .22)              # nothing but a true opening goes near black
        E = np.where(E > .8, .8+.32*np.tanh((E-.8)/.32), E)   # highlights roll off instead of burning out
        A = np.array(warm, 'f4'); C = s.C**(1+A[None, None]*(1-np.clip(E, 0, 1))[..., None]*2.0)*np.clip(E, 1e-4, None)[..., None]**np.array([.90, 1.02, 1.05], 'f4')   # shadows turn warm, not grey
        hv = (L if point is None else V)+np.array([0, 0, 1], 'f4'); hv /= np.linalg.norm(hv, axis=-1, keepdims=True); sp = np.clip((N*hv).sum(-1), 0, 1)
        C += ((sp**12)*spec*s.wet*(1-lit)*occ)[..., None]*np.array([1, .97, .93], 'f4')
        a = gau(s.on, .25)[..., None]
        return np.clip(C, 0, 1)*a+(1-a)
def pix(img, w, h):                     # a little noise before rounding, so smooth shadows do not break into steps
    im = np.stack([np.asarray(Image.fromarray(img[..., i].astype('f4')).resize((2*w, 2*h), Image.LANCZOS)) for i in range(3)], -1)*255
    n = np.random.default_rng(0).uniform(-.5, .5, im.shape[:2])[..., None]+np.random.default_rng(1).normal(0, .7, im.shape[:2])[..., None]*(im.min(-1, keepdims=True) < 254)
    return Image.fromarray(np.clip(np.round(im+n), 0, 255).astype('u1'))
def webp(img, name, w, h, q=88, limit=118):
    im = pix(img, w, h)
    while True:
        im.save(f'{OUT}/{name}.webp', quality=q, method=6); kb = os.path.getsize(f'{OUT}/{name}.webp')/1024
        if kb < limit: break
        q -= 3
    print(name+'.webp', 2*w, 2*h, round(kb), 'KB q', q)

# ---- overlay SVG
esc = lambda s: s.replace('&', '&amp;')
DEFS = {'soft': '<filter id="soft" filterUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="3"/></filter>',
        'hl': '<filter id="hl" filterUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="1.1"/></filter>',
        'band': '<filter id="band" filterUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="2"/></filter>',
        'art': '<radialGradient id="art" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#74403A"/><stop offset="1" stop-color="#643630"/></radialGradient>',
        'wall': '<linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CB8078"/><stop offset="1" stop-color="#A8504A"/></linearGradient>',
        'nv': '<radialGradient id="nv" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#EAD49B"/><stop offset=".6" stop-color="#d9bb6c"/><stop offset="1" stop-color="#BFA258"/></radialGradient>',
        'vn': '<radialGradient id="vn" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#C6D0E0"/><stop offset="1" stop-color="#8E9DB8"/></radialGradient>'}
def save(name, title, desc, body, w, h, bg=''):
    defs = ''.join(v for k, v in DEFS.items() if f'url(#{k})' in body)
    s = f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="{esc(title)}. {esc(desc)}"><title>{esc(title)}</title><desc>{esc(desc)} Schematic.</desc>'
    s += (f'<defs>{defs}</defs>' if defs else '')+bg+body+'</svg>\n'
    open(f'{OUT}/{name}.svg', 'w').write(s); print(name+'.svg', w, h, round(len(s)/1024, 1), 'KB')
def path(d, st, w, fill='none', dash='', op='', more=''):
    return f'<path d="{d}" fill="{fill}" stroke="{st}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"'+(f' stroke-dasharray="{dash}"' if dash else '')+(f' fill-opacity="{op}"' if op else '')+more+'/>'
TONE = {'a': ('#7E4038', '#b4574d', '#CB8078'), 'n': ('#8F7840', '#d9bb6c', '#EAD49B'), 'v': ('#74839F', '#a3b1c9', '#C6D0E0')}
def tube(d, kind, w, shadow=True, cap='round'):  # lit from the upper left: dark edge, body, lighter flank, highlight
    e, b, l = TONE[kind]; o = w*.13
    s = (path(d, '#4A3E38', w+2, more=f' stroke-opacity=".28" filter="url(#soft)" transform="translate({w*.12+1.5:.1f} {w*.16+2:.1f})"') if shadow else '')
    s += path(d, e, w+1.6)+path(d, b, w-.8)
    if w >= 6: s += path(d, l, w*.42, more=f' stroke-opacity=".75" filter="url(#hl)" transform="translate({-o:.1f} {-o:.1f})"')
    return s.replace('stroke-linecap="round"', f'stroke-linecap="{cap}"')
def ribbon(d, w0, w1, dx=0, dy=0, n=14): # outline of a stroke whose width runs from w0 to w1
    p = np.array(flat(d)[0]); L = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; u = np.linspace(0, 1, n); p = np.stack([np.interp(u*L[-1], L, p[:, i]) for i in (0, 1)], 1)
    t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]; k = np.stack([-t[:, 1], t[:, 0]], 1)*((w0+(w1-w0)*u)/2)[:, None]; o = np.array([dx, dy])
    return cr([(*q, 1) if i in (0, n-1) else tuple(q) for i, q in enumerate(p+k+o)]+[(*q, 1) if i in (0, n-1) else tuple(q) for i, q in enumerate((p-k+o)[::-1])])
def taper(d, kind, w0, w1, shadow=True): # a vessel or nerve that thins toward its end
    e, b, l = TONE[kind]; o = w0*.12; f = lambda c, a, z, x=0, m='': f'<path d="{ribbon(d, a, z, -x, -x)}" fill="{c}"{m}/>'
    return (f('#4A3E38', w0+2, w1+1, -w0*.16-1.5, ' fill-opacity=".35" filter="url(#soft)"') if shadow else '')+f(e, w0+1.8, w1+1.2)+f(b, w0-.6, max(w1-.4, .4))+(f(l, w0*.42, w1*.3, o, ' filter="url(#hl)"') if w0 >= 5 else '')
def ring(x, y, r):                      # an artery cut across
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#wall)" stroke="#7E4038" stroke-width="1.4"/><circle cx="{x}" cy="{y}" r="{r*.68:.1f}" fill="url(#art)" stroke="#5C332D" stroke-width="1"/>'
def clip(body, d, i='cut'): return f'<clipPath id="{i}"><path d="{d}"/></clipPath><g clip-path="url(#{i})">{body}</g>'
def fade(body, pts, w, h, i='fade'):    # ends that pass out of sight behind bone: (x, y, radius)
    return f'<mask id="{i}" maskUnits="userSpaceOnUse" x="0" y="0" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="#fff"/><g filter="url(#soft)">'+''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#000"/>' for x, y, r in pts)+f'</g></mask><g mask="url(#{i})">{body}</g>'
def dot(x, y, r, k='nv', st=NED): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#{k})" stroke="{st}" stroke-width="1.5"/>'
FONT, LS = "Archivo, 'Helvetica Neue', Arial, sans-serif", 1.0   # LS: label scale, so text and leaders come out the same size on a larger canvas
def T(x, y, s, col=INK, z=20, a='middle', b=600, halo='#fff'):
    z = round(z*LS)
    return ''.join(f'<text x="{x}" y="{y+i*(z+2)}" font-family="{FONT}" font-size="{z}" font-weight="{b}" fill="{col}" text-anchor="{a}" stroke="{halo}" stroke-width="{4*LS:.1f}" stroke-linejoin="round" paint-order="stroke">{esc(q)}</text>' for i, q in enumerate(s.split('|')))

def LD(*p, col=INK):                    # leader; the dot sits on the structure
    d = 'M'+'L'.join(f'{x} {y}' for x, y in p); x, y = p[-1]
    return f'<path d="{d}" stroke="#fff" stroke-width="{4*LS:.1f}" stroke-linejoin="round" fill="none"/><path d="{d}" stroke="{col}" stroke-width="{1.7*LS:.1f}" stroke-linejoin="round" fill="none"/><circle cx="{x}" cy="{y}" r="{3.6*LS:.1f}" fill="{col}"/>'
def trace(img, w, h, levels=20, tol=.35, sig=1.1): # a lit picture as stacked flat bands of colour, small enough to inline
    import contourpy
    im = np.stack([nd.gaussian_filter(img[..., i], sig*S)[S//2::S, S//2::S] for i in range(3)], -1); L = im @ np.array([.4, .4, .2], 'f4')
    lo, hi = np.percentile(L, [.3, 99.5]); T_ = np.linspace(lo, hi, levels+1); LP = np.pad(L, 1, constant_values=-1); out = ''
    hexc = lambda c: '#'+''.join(f'{int(round(v*255)):02x}' for v in np.clip(c, 0, 1)); G = contourpy.contour_generator(z=LP, fill_type='OuterCode')
    def rdp(p):
        keep = np.zeros(len(p), bool); keep[[0, -1]] = True; st = [(0, len(p)-1)]
        while st:
            a, b = st.pop()
            if b-a < 2: continue
            u = p[b]-p[a]; n = np.hypot(*u); e = p[a+1:b]-p[a]; q = np.abs(u[0]*e[:, 1]-u[1]*e[:, 0])/n if n > 1e-6 else np.hypot(*e.T); i = int(q.argmax())
            if q[i] > tol: keep[a+1+i] = True; st += [(a, a+1+i), (a+1+i, b)]
        return p[keep]
    for i in range(levels):
        sel = (L >= T_[i]) & (L < T_[i+1]) if i else (L < T_[1])
        if not sel.any(): continue
        d = ''
        for p in contourpy.contour_generator(z=LP).lines(T_[i] if i else -.5):
            if len(p) < 8 or abs(np.sum(p[:-1, 0]*p[1:, 1]-p[1:, 0]*p[:-1, 1]))/2 < 10: continue
            q = np.round(rdp(p-.5), 1); k = np.round(np.diff(q[:-1] if np.allclose(q[0], q[-1]) else q, axis=0), 1); num = lambda v: re.sub(r'^(-?)0\.', r'\1.', f'{v:g}')
            c = np.round(q[0], 1); d += f'M{num(c[0])} {num(c[1])}l'+' '.join(f'{num(a)} {num(b)}' for a, b in k)+'z'
        out += f'<path fill="{hexc(im[sel].mean(0))}" d="{d}"/>'
    return out.replace(' -', '-')
def smax(a, b, k): h = np.clip(.5+.5*(a-b)/k, 0, 1); return b*(1-h)+a*h+k*h*(1-h)
def smin(a, b, k): return -smax(-a, -b, k)

# ================= 1. back wall of the sphenoid
WW, WH = 700, 560
OPEN = cr([(66,112),(180,74),(350,62),(520,74),(634,112),(664,210),(668,320),(640,440),(560,512),(440,532),(350,536),(260,532),(140,512),(60,440),(32,320),(36,210)])
SELLA = cr([(278,222),(350,212),(422,222),(440,262),(432,312),(404,336),(350,344),(296,336),(268,312),(260,262)])
TUB = cr([(284,192),(350,184),(416,192),(424,204),(420,216),(350,207),(280,216),(276,204)])
PLAN = cr([(150,92,1),(250,74),(350,69),(450,74),(550,92,1),(500,130),(440,168),(414,187,1),(350,179),(286,187,1),(260,168),(200,130)])
CLIV = cr([(296,378),(350,362),(404,378),(422,416),(418,466),(400,506),(350,516),(300,506),(282,466),(278,416)])
OPT = cr([(262,190),(214,176),(150,160),(84,150)], False)
CAR = cr([(246,520),(237,460),(238,410),(233,372),(216,336),(208,294),(214,256),(234,230),(264,213)], False)
CAR_PC = cr([(246,518),(237,460),(238,410),(234,376)], False)
CAR_PS = cr([(233,370),(216,336),(208,294),(214,256),(234,232),(254,219)], False)
LOCR = cr([(214,216),(186,214),(158,200),(136,184),(168,186),(204,194),(228,202)])
MOCR = cr([(256,204),(270,195),(283,199),(286,209),(278,217),(266,213)])
V2 = cr([(40,334),(84,324),(130,326),(172,338)], False)
VID = cr([(217,476),(184,483),(140,496),(104,512)], False)
LATR = cr([(44,362),(100,352),(150,358),(180,376),(186,410),(176,444),(140,464),(96,482),(64,452),(46,410)])
TP = cr([(212,104),(280,88),(350,84),(420,88),(488,104),(462,142),(420,184,1),(428,208,1),(350,204),(272,208,1),(280,184,1),(238,142)])
WTP = cr([(225,106),(284,91),(350,87),(416,91),(475,106),(453,133),(419,161),(401,186),(398,210,1),(350,206),(302,210,1),(299,186),(281,161),(247,133)])   # stays between the optic nerves and carotids
def tubeout(d, w):                      # outline of a tube, for tap regions
    p = np.array(flat(d)[0])[::8]; t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]; n = np.stack([-t[:, 1], t[:, 0]], 1)*w/2
    return cr([tuple(q) for q in p+n]+[tuple(q) for q in (p-n)[::-1]])
def wall_relief():
    r = Relief(WW, WH, 5); m = r.mask(OPEN); r.on = m.astype('f4'); d = r.inside(m)
    R = np.sqrt(((r.X-350)/318)**2+((r.Y-296)/238)**2)
    H = 95*np.clip(R, 0, 1.2)**3
    H += 46*smoothstep(200, 70, r.Y)*smoothstep(330, 120, np.abs(r.X-350))                    # roof comes forward
    pit = lambda p, dep, s: gau(r.mask(p).astype('f4'), s)*dep
    H -= pit(CLIV, 62, 9)+pit(CLIV, 26, 24)
    for f in (lambda p: p, mirror):
        H -= pit(f(LATR), 78, 9)+pit(f(LATR), 20, 22)
        H -= pit(f(LOCR), 62, 3.4)
    ds = r.inside(r.mask(SELLA)); dome = 30*np.sqrt(np.clip(1-(1-np.clip(ds/44, 0, 1))**2, 0, 1))
    H = H+gau(dome, 2.5)
    H -= pit(TUB, 13, 3.5)
    B = np.zeros(r.sh, 'f4')            # canals bulge under the lining: a tube half buried, fading at its inner end
    for p, w, h, fade in ((OPT, 25, 29, (-.12, .06)), (V2, 19, 23, (1.0, .72)), (VID, 13, 16, (.0, .22)), (CAR, 28, 38, (1.03, .93))):
        for f in (lambda q: q, mirror):
            dd, t = r.along(f(p)); b = gau(h*np.sqrt(np.clip(1-(dd/w)**2, 0, 1))*(.12+.88*smoothstep(*fade, t)), w*.2); B = smax(B, b, 7)
    H = gau(H, 1.2)+B
    for f in (lambda p: p, mirror): H -= pit(f(MOCR), 19, 3)
    H += r.noise(20)*1.6+r.noise(6)*.22
    r.H = H.astype('f4')
    n = r.noise(26); col = rgb('#ecd3ca')*(1+.035*n[..., None]); r.C[...] = col
    r.paint(r.mask(CLIV), '#DAB3A8', .45, 9)
    r.paint(r.mask(SELLA), '#F2DED6', .75, 7); r.paint(r.mask(PLAN), '#EFD7CF', .5, 12)
    for f in (lambda p: p, mirror):
        r.paint(r.line(f(OPT)) < 17, '#F0DFCE', .7, 4); r.paint(r.line(f(CAR)) < 18, '#E2B7AD', .65, 5)
        r.paint(r.line(f(V2)) < 11, '#F0DFCE', .6, 4); r.paint(r.line(f(VID)) < 7, '#F0DFCE', .6, 3)
        r.paint(r.mask(f(LOCR)), '#8E6A60', .5, 3)
    r.vessels(m, 90, op=.18, length=26, w=1)
    r.wet[...] = 1; r.H += r.noise(2.4)*.05
    d = d+r.noise(9)*1.1
    # cut edge of the opened front wall, nearest the viewer
    e = smoothstep(12, 8, d); r.H += e*20-gau((d < 3).astype('f4'), 1)*8; r.paint((d < 10.5) & m, '#EBE1CF', .95, .5); r.H += (d < 10)*r.noise(1.6)*.5; r.paint((d < 1.6) & m, '#7F6E62', .7, .3)
    return r, m
def fig_wall():
    r, m = wall_relief()
    glow = (1.13-.26*np.clip(np.sqrt(((r.X-330)/330)**2+((r.Y-270)/260)**2), 0, 1.2)**2.2).astype('f4')
    img = r.shade(glow=glow*1.0, shadow=60, amb=.56, point=(250, 170, 330), ao=((3, .05), (9, .022), (20, .012))); webp(img, 'wall-blank', WW, WH)
    paper = r.on[..., None]; body = clip('<g filter="url(#band)">'+trace(img*paper, WW, WH, 22, .7, 1.8)+'</g>', OPEN)
    tap = {'planum': [PLAN], 'tuberculum': [TUB], 'sella': [SELLA], 'clival-recess': [CLIV], 'optic-canal': [tubeout(OPT, 38)], 'ica-parasellar': [tubeout(CAR_PS, 46)], 'ica-paraclival': [tubeout(CAR_PC, 46)],
           'lat-recess': [LATR], 'v2': [tubeout(V2, 28)], 'vidian-canal': [tubeout(VID, 22)], 'locr': [LOCR], 'mocr': [MOCR]}
    G = ''.join(f'<g data-g="{k}">'+''.join(f'<path d="{q}" fill="#fff" fill-opacity="0" stroke="rgba(122,94,76,.75)" stroke-width="1.4" pointer-events="all"/>' for q in ([v[0]] if k in ('planum', 'tuberculum', 'sella', 'clival-recess') else [v[0], mirror(v[0])]))+'</g>' for k, v in tap.items())
    lab = T(350, 284, 'Sella')+T(350, 128, 'Planum')+T(350, 450, 'Clival recess')+T(124, 178, 'Optic canal')+T(112, 412, 'Lateral|recess')
    save('wall-tap', 'Back wall of the sphenoid sinus', 'Surgeon’s view into the opened sphenoid sinus with each bulge and pit as a separate region.', body+clip(G, OPEN, 'cut2')+f'<g data-label="1">{lab}</g>', WW, WH, f'<rect width="{WW}" height="{WH}" fill="#fff"/>')
    save('wall-carotid', 'Carotid artery', 'Course of the internal carotid artery behind the wall on both sides: up beside the clival recess, curving outward beside the sella, then inward above it.', clip(fade(tube(CAR, 'a', 40)+tube(mirror(CAR), 'a', 40), [(278,208,14),(422,208,14)], WW, WH), OPEN), WW, WH)
    save('wall-nerves', 'Nerves', 'Optic nerve above, maxillary nerve on the lateral wall and vidian nerve at the floor, on both sides. The dashed line is the optic chiasm behind the bone.',
         clip(path(cr([(270,186),(310,192),(350,194),(390,192),(430,186)], False), NED, 3, dash='7 7')
         +fade(''.join(tube(f(p), 'n', w) for f in (lambda p: p, mirror) for p, w in ((OPT, 30), (V2, 20), (VID, 11))), [(76,148,13),(624,148,13),(270,193,9),(430,193,9),(180,341,11),(520,341,11)], WW, WH), OPEN), WW, WH)
    wn = lambda d: path(d, '#fff', 6, '#fff', op='.2')+path(d, BLUE, 3)
    win = wn(cr([(296,226),(350,220),(404,226),(426,262),(422,310),(398,332),(350,338),(302,332),(278,310),(274,262)]))+wn(WTP)+wn(cr([(294,366),(350,354),(406,366),(422,416),(418,470),(398,512),(350,520),(302,512),(282,470),(278,416)]))
    save('wall-windows', 'Bone windows', 'Outlines of the bone removed for the sellar, transplanum and transclival corridors, all between the two carotid arteries or optic canals.', win+T(350, 262, 'Transsellar', BLUE)+T(350, 150, 'Transplanum', BLUE)+T(350, 476, 'Transclival', BLUE), WW, WH)
    L = T(350, 112, 'Planum')+T(350, 318, 'Sella')+T(350, 416, 'Clival recess')+LD((86,40),(100,150))+T(80, 34, 'Optic canal')+LD((258,40),(300,194))+T(248, 34, 'Tuberculum')
    L += LD((470,40),(429,206))+T(506, 34, 'Medial opticocarotid recess')+LD((146,238),(178,206))+T(112, 256, 'Lateral|opticocarotid|recess')
    L += LD((555,258),(494,292))+T(598, 262, 'Carotid|beside sella')+LD((544,435),(464,448))+T(590, 440, 'Carotid|beside clivus')+LD((628,370),(604,332))+T(632, 390, 'V2')
    L += T(114, 408, 'Lateral|recess')+LD((128,534),(150,493))+T(104, 550, 'Vidian canal')
    save('wall-labels', 'Labels', 'Names of the landmarks on the back wall of the sphenoid sinus.', L, WW, WH)

# ================= 2. coronal section through the sella, seen from in front
CW, CH = 700, 560
cs = [(438,160),(480,156),(514,166),(530,206),(540,262),(545,318),(536,344),(514,334),(484,294),(450,266),(436,240),(432,196)]
def fig_coronal():
    r = Relief(CW, CH, 8); both = lambda d: r.mask(d, mirror(d)); N = r.noise
    cist = r.mask(cr([(36,130),(100,66),(210,40),(350,32),(490,40),(600,66),(664,130),(668,384,1),(32,384,1)]))
    r.flatcut(cist, '#D6D1C7', 0, line='#B9B2A6')
    temp = both(cr([(556,164),(600,124),(640,112),(668,122),(672,240),(668,380,1),(622,380),(580,366),(556,326),(556,270),(546,214)])); d = r.flatcut(temp, '#E1D6CF', 5, 5, '#7F6E62')
    w = smoothstep(13, 19, d+N(12)*2.4); r.paint(w, '#F0EAE3', .9, .6); r.H += N(7)*temp*.35
    bone = r.mask(cr([(262,258),(350,272),(438,258),(474,284),(504,324),(530,352),(572,366),(622,366),(668,352,1),(672,402,1),(626,420),(586,442),(572,482),(578,538,1),(520,542,1),(504,512),(470,500),(410,502),(350,512),(290,502),(230,500),(196,512),(180,542,1),(122,538,1),(128,482),(114,442),(74,420),(28,402,1),(32,352,1),(78,366),(128,366),(170,352),(196,324),(226,284)]))
    r.flatcut(bone, '#D9CEB7', 0, 2); r.bone(bone)
    muc = r.mask(cr([(196,512,1),(230,500),(290,502),(350,512),(410,502),(470,500),(504,512,1),(500,524),(470,512),(410,514),(350,526),(290,514),(230,512),(200,524)])); r.flatcut(muc, '#E7C5BA', 0, 2)
    left = r.mask(cr([(248,292),(276,287),(293,293),(300,340),(318,392),(336,440),(330,458),(280,464),(228,456),(204,434),(202,392),(216,338)]))
    right = r.mask(cr([(310,292),(350,294),(400,292),(446,288),(470,308),(496,352),(518,386),(560,392),(588,408),(586,430),(556,440),(524,434),(492,432),(470,452),(420,464),(370,464),(350,452),(334,398),(314,342),(304,304)]))
    r.cavity(left, 70); r.cavity(right, 78)
    vid = both(cr([(500,453),(508,456),(511,464),(508,472),(500,475),(492,472),(489,464),(492,456)])); r.cavity(vid, 18, lining='#EDE5D4', lw=2, r=8)
    dura = both(cr([(436,150),(482,146),(520,157),(539,204),(550,262),(555,320),(542,356),(520,350),(508,336),(480,296),(446,268),(430,240),(428,190)])); r.flatcut(dura, '#dddbd3', 1, 2, '#8B8272')
    cav = both(cr(cs)); d = r.flatcut(cav, '#a3b1c9', -5, 0, '#74839F'); n = np.abs(N(3.4, 9)); v = smoothstep(.34, .10, n)*smoothstep(1, 5, d); r.paint(v, '#C9D1DE', .42, .5); r.H += cav*(v*.9-3*smoothstep(0, 8, d))
    sac = r.mask(cr([(262,166),(350,160),(438,166),(446,212),(440,252),(410,270),(350,276),(290,270),(260,252),(254,212)])); r.flatcut(sac, '#dddbd3', 0, 1, '#8B8272')
    gl = r.mask(cr([(276,176),(350,169),(424,176),(434,210),(428,244),(400,260),(350,266),(300,260),(272,244),(266,210)])); d = r.flatcut(gl, '#DDB9A4', 2, 3, '#7F6E62'); r.H += gl*(9*np.sqrt(np.clip(1-(1-np.clip(d/26, 0, 1))**2, 0, 1))+N(1.3)*.28); r.paint((N(1.6) > .7)*gl, '#CBA28C', .35, .5)
    ic = r.mask(cr([(300,266),(350,270),(400,266),(404,272),(350,278),(296,272)])); r.flatcut(ic, '#a3b1c9', 1, 0, '#74839F')
    dia = r.line(cr([(262,170),(310,163),(343,166)], False), cr([(357,166),(390,163),(438,170)], False)) < 2.8; r.flatcut(dia, '#dddbd3', 4, 1, '#8B8272', .8)
    st = r.mask(cr([(338,112,1),(362,112,1),(356,140),(355,172,1),(345,172,1),(344,140)])); d = r.flatcut(st, '#DDB9A4', 0, 0, '#7F6E62'); r.H += st*8*np.sqrt(np.clip(d/6, 0, 1))
    ch = r.mask(cr([(256,98),(280,86),(320,90),(350,93),(380,90),(420,86),(444,98),(438,114),(410,118),(350,116),(290,118),(262,114)])); d = r.flatcut(ch, '#E3C67A', 0, 0, NED); r.H += ch*9*np.sqrt(np.clip(1-(1-np.clip(d/12, 0, 1))**2, 0, 1)); r.paint((N(1.2) > .8)*ch, '#C2A65C', .3, .4)
    r.wet += .25*(gl | cav | ch); r.ink()
    webp(r.shade(shadow=46, amb=.56), 'coronal-blank', CW, CH)
    m2 = lambda f: ''.join(f(x) for x in (lambda x: x, lambda x: 700-x))
    save('coronal-arteries', 'Carotid arteries', 'Each carotid artery is cut twice: inside the cavernous sinus beside the gland, and above the roof of the sinus beside the chiasm.', m2(lambda f: ring(f(468), 206, 26)+ring(f(472), 112, 17)), CW, CH)
    save('coronal-nerves', 'Nerves', 'Cranial nerves III, IV and V1 in the lateral wall, VI beside the artery, V2 at the lower corner, and the vidian nerve in the sinus floor, on both sides.', m2(lambda f: ''.join(dot(f(x), y, q) for x, y, q in ((516,182,9), (529,209,6), (537,250,10), (535,318,13), (502,232,7.5), (500,464,10)))), CW, CH)
    L = T(350, 70, 'Optic chiasm')+T(350, 222, 'Pituitary')+T(412, 150, 'Diaphragm')+T(258, 382, 'Sphenoid|sinus')+T(426, 382, 'Sphenoid|sinus')+LD((618,466),(560,416))+T(636, 486, 'Lateral|recess')
    for ty, s, x, y in ((150,'III',184,182), (184,'IV',171,209), (252,'V1',163,250), (318,'V2',165,318)): L += LD((104,ty-6), (x,y))+T(98, ty, s, a='end')
    L += LD((104,212),(198,232))+T(98, 218, 'VI', a='end')
    L += LD((558,78),(489,106))+T(600, 84, 'Carotid|above the sinus')+LD((578,176),(494,200))+T(620, 180, 'Carotid|in the sinus')
    L += LD((566,268),(520,282))+T(622, 272, 'Cavernous|sinus')+LD((108,488),(200,466))+T(72, 494, 'Vidian|nerve')
    save('coronal-labels', 'Labels', 'Names of the structures in the coronal section.', L, CW, CH)

# ================= 3. midline section, nose on the left
def fig_sagittal():
    W, H = 700, 560; r = Relief(W, H, 11); N = r.noise
    fr = r.mask(cr([(24,96,1),(120,52),(350,24),(560,34),(676,74,1),(676,548,1),(24,548,1)])); r.flatcut(fr, '#D6D1C7', 0, line='#B9B2A6')
    def brain(p, rim=9):
        m = r.mask(p) & fr; d = r.flatcut(m, '#E1D6CF', 5, 6, '#7F6E62'); r.paint(smoothstep(rim, rim+5, d+N(9)*2), '#F0EAE3', .9, .6); r.H += N(6)*m*.3
    brain(cr([(10,60,1),(300,0,1),(420,0,1),(412,60),(392,96),(360,122),(330,150),(270,164),(180,170),(90,168),(10,172,1)]))
    brain(cr([(452,0,1),(690,0,1),(690,560,1),(664,552,1),(648,492),(632,432),(612,384),(604,372),(588,336),(570,276),(570,222),(588,176),(574,152),(536,142),(496,146),(470,154),(452,146),(440,122),(434,80)]))
    nas = r.mask(cr([(24,203,1),(262,200),(276,290),(296,412),(380,420),(470,458),(524,552,1),(24,552,1)])); r.flatcut(nas, '#ecd3ca', -46, 0, '#7F6E62', .6); r.wet += nas*.9
    r.H = np.where(nas, r.H+18*smoothstep(330, 30, r.X), r.H).astype('f4')
    for p, h in ((cr([(150,238),(200,226),(250,238),(262,262),(230,274),(180,262)]), 15), (cr([(60,300),(120,282),(200,296),(262,330),(286,366),(262,378),(210,360),(140,346),(80,336)]), 30), (cr([(30,432),(90,410),(180,416),(262,440),(300,470),(276,492),(200,488),(110,484),(40,474)]), 32), (cr([(392,470),(420,462),(446,478),(462,512),(452,536),(436,520),(420,494),(398,490)]), 20)): # turbinates and the mouth of the auditory tube
        m = r.mask(p); d = r.inside(m); r.H += gau(h*np.sqrt(np.clip(1-(1-np.clip(d/20, 0, 1))**2, 0, 1)), 1.2)*nas; r.paint(m, '#F0D8D0', .6, 4)
    r.H -= gau(r.mask(cr([(408,500),(426,506),(440,530),(424,528)]))*1., 2)*26*nas; r.H += nas*N(9)*.8; r.vessels(nas, 70, op=.25, length=22)
    bone = r.mask(cr([(24,190,1),(140,186),(262,183),(300,183),(360,185),(380,189),(391,200),(394,222),(399,250),(414,272),(436,281),(458,275),(473,254),(479,226),(483,204),(492,192),(506,195),(514,216),(524,262),(546,330),(574,410),(606,490),(628,556,1),(524,556,1),(500,500),(470,458),(430,432),(380,420),(330,420),(296,412),(284,360),(276,290),(270,212),(262,200),(140,199),(24,203,1)]))
    r.flatcut(bone, '#D9CEB7', 2, 2); r.bone(bone, 3.5)
    for x in range(44, 250, 17): m = r.mask(cr([(x,186),(x+4,186),(x+5,203),(x+1,203)])); r.flatcut(m, '#ecd3ca', 0, 0, '#7F6E62', .6)
    muc = r.mask(cr([(276,290),(284,360),(296,412),(330,420),(380,420),(430,432),(470,458),(500,500),(524,552,1),(514,552,1),(490,504),(462,466),(426,441),(378,429),(328,429),(290,420),(276,362),(268,290)])); r.flatcut(muc, '#E7C5BA', 1, 2)
    sin = r.mask(cr([(288,206),(330,202),(364,204),(375,214),(380,240),(387,268),(404,291),(436,299),(462,296),(479,312),(494,346),(502,378),(480,398),(440,402),(392,398),(340,405),(306,399),(295,350),(289,280)])); r.cavity(sin, 80)
    ost = r.mask(cr([(270,290),(284,286),(296,292),(298,314),(285,318),(273,314)])); r.flatcut(ost, '#8E6A60', -30, 0, '#7F6E62'); 
    for x, y in ((3,285), (6,320)): m = r.mask(cr([(268+x,y-4),(280+x,y-6),(292+x,y-4),(293+x,y+3),(280+x,y+5),(269+x,y+3)])); r.flatcut(m, '#F0DBD4', 3, 3)
    dura = r.line(cr([(24,186),(140,182),(300,179),(362,181),(384,186),(396,199),(398,222),(403,250),(417,269),(436,277),(455,271),(469,252),(475,226),(479,202),(492,188),(509,192),(518,214),(528,260),(550,328),(578,408),(610,488),(630,546)], False)) < 2.4; r.flatcut(dura, '#dddbd3', 4, 1, '#8B8272', .7)
    gl = r.mask(cr([(403,204),(438,199),(474,204),(471,228),(464,251),(451,268),(434,272),(418,264),(406,248),(401,224)])); d = r.flatcut(gl, '#DDB9A4', 3, 3, '#7F6E62'); r.H += gl*(7*np.sqrt(np.clip(1-(1-np.clip(d/18, 0, 1))**2, 0, 1))+N(1.3)*.25)
    r.paint(gl & (r.X > 457+N(9)*1.5), '#EBD6C5', .9, .8)
    st = r.mask(ribbon(cr([(441,202),(447,176),(462,148)], False), 9, 15)); d = r.flatcut(st, '#DDB9A4', 2, 0, '#7F6E62'); r.H += st*6*np.sqrt(np.clip(d/6, 0, 1))
    dia = (r.line(cr([(394,199),(414,197),(434,199)], False), cr([(450,199),(470,197),(486,196)], False)) < 2.2); r.flatcut(dia, '#dddbd3', 5, 1, '#8B8272', .7)
    ch = r.mask(cr([(398,158),(410,144),(432,136),(450,136),(452,146),(438,156),(418,164),(402,166)])); d = r.flatcut(ch, '#E3C67A', 3, 0, NED); r.H += ch*8*np.sqrt(np.clip(1-(1-np.clip(d/10, 0, 1))**2, 0, 1))
    r.wet += .25*(gl | ch); r.ink(); webp(r.shade(shadow=46, amb=.56), 'sagittal-blank', W, H)
    art = fade(taper(cr([(404,112),(392,90),(384,64),(388,34)], False), 'a', 10, 7), [(388,30,8)], W, H)+ring(404, 116, 10)+fade(taper(cr([(541,204),(553,270),(572,336),(598,398),(618,446),(640,512)], False), 'a', 14, 12), [(540,200,11),(642,516,13)], W, H, 'fade2')
    vein = taper(cr([(520,234),(531,272),(553,334),(582,410),(612,486),(626,522)], False), 'v', 6.5, 4, False)+dot(400, 208, 5.5, 'vn', VED)+dot(418, 271, 5.5, 'vn', VED)
    save('sagittal-vessels', 'Vessels', 'Anterior communicating artery above and in front of the chiasm, basilar artery in front of the pons, intercavernous sinuses at the top and bottom of the front of the sella, and the venous plexus behind the clivus.', vein+art, W, H)
    seg = [cr([(40,198),(140,193),(250,191)], False), cr([(288,193),(320,191),(352,192)], False), cr([(372,194),(384,204),(386,222)], False), cr([(390,246),(402,274),(420,287),(446,289)], False), cr([(480,300),(504,352),(534,420),(568,496)], False)]
    st = [(74,336), (74,376), (74,416), (74,456), (74,496)]; tip = [(108,205), (300,202), (366,212), (386,266), (536,416)]
    def arrow(a, b, c):
        a, b = np.array(a, float), np.array(b, float); u = (b-a)/np.hypot(*(b-a)); n = np.array([-u[1], u[0]]); e = b-u*20; f = lambda q: f'{q[0]:.0f} {q[1]:.0f}'
        sh = f'M{f(a)}L{f(e)}'; hd = f'M{f(b)}L{f(e+n*9)}L{f(e-n*9)}Z'
        return path(sh, '#fff', 7.5)+path(hd, '#fff', 4, '#fff')+path(sh, c, 3.6)+path(hd, c, 1, c)
    b = ''.join(path(d, '#fff', 11)+path(d, INK, 7) for d in seg)+''.join(arrow(a, t, INK) for a, t in zip(st, tip))
    num = lambda x, y, n, q=17: f'<circle cx="{x}" cy="{y}" r="{q}" fill="#fff" stroke="{INK}" stroke-width="2.6"/><text x="{x}" y="{y+q*.4:.1f}" font-family="{FONT}" font-size="{20 if q > 12 else 16}" font-weight="700" fill="{INK}" text-anchor="middle">{n}</text>'
    b += ''.join(num(*q, i+1) for i, q in enumerate(st))+''.join(num(*q, i+1, 11) for i, q in enumerate([(226,192), (322,192), (380,204), (430,289), (556,470)]))
    save('sagittal-corridors', 'Corridors', 'Five stretches of bone and the direction of approach to each: 1 cribriform plate, 2 planum, 3 tuberculum, 4 sella, 5 clivus.', b, W, H)
    L = T(120, 166, 'Cribriform plate')+T(290, 166, 'Planum')+LD((340,136),(370,187))+T(318, 130, 'Tuberculum')+LD((538,142),(456,212))+T(544, 146, 'Pituitary', a='start')
    L += LD((492,76),(432,148))+T(500, 72, 'Chiasm', a='start')+LD((520,112),(452,172))+T(526, 114, 'Stalk', a='start')+LD((556,186),(504,200))+T(616, 186, 'Dorsum|sellae')
    L += T(338, 346, 'Sphenoid|sinus')+T(442, 326, 'Clival|recess')+T(500, 452, 'Clivus')+T(634, 300, 'Pons')+LD((234,404),(282,306))+T(218, 424, 'Ostium')
    save('sagittal-labels', 'Labels', 'Names of the structures in the midline section.', L, W, H)
    save('sagittal-vessel-labels', 'Vessel labels', 'Names of the vessels.', LD((288,88),(395,114))+T(180, 84, 'Anterior communicating')+T(180, 106, 'artery')+LD((600,524),(630,484))+T(590, 546, 'Basilar artery'), W, H)

# ================= 4. septum from the side, nostril on the left
def fig_septum():
    W, H = 700, 560; r = Relief(W, H, 21); N = r.noise
    skin = r.mask(cr([(262,22,1),(238,70),(196,132),(138,214),(80,298),(38,356),(26,390),(40,418),(80,434),(98,452),(92,488),(84,520),(92,552,1),(168,552,1),(180,480),(300,300),(330,60),(330,22,1)])); r.flatcut(skin, '#E3C9B4', 0, 5, '#7F6E62'); r.H += N(1.2)*skin*.15
    np_ = r.mask(cr([(500,470,1),(516,390),(538,330),(552,280),(606,300),(644,336),(668,384),(684,430,1),(684,552,1),(650,552,1),(620,508),(560,480)])); r.flatcut(np_, '#DEBCB2', -60, 0, '#7F6E62', .7); r.wet += np_*.8; r.H += np_*N(9)*1.2
    m = r.mask(cr([(566,384),(596,366),(624,384),(634,430),(620,462),(604,440),(588,412),(570,404)])); d = r.inside(m); r.H += gau(22*np.sqrt(np.clip(1-(1-np.clip(d/16, 0, 1))**2, 0, 1)), 1.4)*np_
    r.H -= gau(r.mask(cr([(576,416),(592,424),(604,452),(590,452)]))*1., 2.5)*26*np_; r.vessels(np_, 24, op=.25)
    bone = r.mask(cr([(270,22,1),(332,22,1),(328,58),(360,72),(450,74),(540,72),(600,66),(624,72),(634,92),(640,116),(656,122),(668,104),(684,96,1),(684,432,1),(664,382),(640,336),(604,306),(560,296),(548,200),(548,92,1),(420,92),(300,98),(250,118),(238,100)])); r.flatcut(bone, '#D9CEB7', 1, 2); r.bone(bone, 3.5)
    fs = r.mask(cr([(284,34),(306,32),(312,52),(300,74),(286,82),(278,62)])); r.cavity(fs, 26, r=12)
    for x in range(330, 540, 17): m = r.mask(cr([(x,74),(x+4,74),(x+5,92),(x+1,92)])); r.flatcut(m, '#ecd3ca', 0, 0, '#7F6E62', .6)
    pal = r.mask(cr([(120,462),(300,464),(500,462),(514,474),(500,490),(300,494),(190,492),(160,516),(132,520),(116,492)])); r.flatcut(pal, '#D9CEB7', 1, 2); r.bone(pal, 3.5)
    sp = r.mask(cr([(500,462),(560,472),(616,500),(650,552,1),(622,552,1),(584,520),(530,500),(498,492)])); r.flatcut(sp, '#E4C2B7', 1, 5)
    om = r.mask(cr([(160,516),(190,492),(300,494),(500,490),(530,500),(584,520),(622,552,1),(604,552,1),(570,532),(510,508),(300,506),(200,506),(172,528),(160,552,1),(140,552,1),(146,530)])); r.flatcut(om, '#E7C5BA', 1, 3)
    sin = r.mask(cr([(594,94),(612,92),(620,118),(634,138),(656,148),(668,176),(666,250),(640,284),(606,282),(594,240),(588,160)])); r.cavity(sin, 60)
    sept = r.mask(cr([(300,98),(420,92),(546,92,1),(554,120),(556,190),(556,250),(552,292),(538,330),(516,390),(504,440),(500,466,1),(150,466,1),(122,452),(90,420),(66,392),(78,356),(128,276),(184,194),(240,124)])); d = r.flatcut(sept, '#ecd3ca', 8, 7, '#7F6E62'); r.wet += sept*.95
    r.H += sept*(gau(r.mask(cr([(190,250),(270,190),(350,190),(360,240),(300,290),(220,310)]))*1., 14)*9+gau(r.mask(cr([(330,466),(420,360),(520,300),(516,400),(500,466)]))*1., 16)*6-gau((r.line(cr([(300,130),(330,230),(320,330),(250,430)], False)) < 5)*1., 7)*4+N(13)*.55+N(4)*.08)
    vest = r.mask(cr([(66,392),(78,356),(110,306),(126,330),(116,380),(124,430),(122,452),(90,420)])); r.paint(vest & sept, '#E3C9B4', .8, 5)
    r.vessels(sept, 130, op=.26, length=26); 
    face = r.mask(cr([(546,92,1),(590,92,1),(588,160),(594,240),(604,290),(580,300),(552,294),(556,250),(556,190),(554,120)])); r.flatcut(face, '#E6C6BC', 0, 0, '#7F6E62'); r.H = np.where(face, 6-.42*np.clip(r.X-552, 0, 60)+N(7)*.5, r.H).astype('f4'); r.wet += face*.9
    ost = r.mask(cr([(574,180),(582,186),(584,200),(580,214),(573,218),(567,210),(565,196),(568,184)])); r.flatcut(ost, '#6A5148', -46, 0, '#7F6E62')
    r.wet = np.clip(r.wet, 0, 1); r.ink(); webp(r.shade(shadow=46, amb=.56), 'septum-blank', W, H)
    A = taper(cr([(594,266),(574,250),(552,241),(526,236)], False), 'a', 11, 9)+taper(cr([(530,237),(472,212),(400,207),(320,218),(256,250),(196,302)], False), 'a', 7.5, 2)+taper(cr([(530,236),(488,272),(430,330),(340,382),(240,410),(158,424)], False), 'a', 7.5, 2)
    A += taper(cr([(430,208),(390,236),(340,262)], False), 'a', 3.4, 1, False)+taper(cr([(448,314),(400,322),(350,318)], False), 'a', 3.4, 1, False)+taper(cr([(340,382),(300,366),(262,358)], False), 'a', 3, 1, False)+taper(cr([(488,217),(450,196),(404,192)], False), 'a', 3, 1, False)
    save('septum-artery', 'Posterior septal artery', 'The artery crosses the face of the sphenoid between the opening and the top of the choana, then divides into an upper and a lower branch on the septum.', A, W, H)
    LOW = [(566,178),(500,179),(430,181),(340,188),(270,208),(210,250)]
    save('septum-strip', 'Olfactory strip', 'Strip of mucosa along the top of the septum left in place for smell.', path(cr([(552,176,1),(500,179),(430,181),(340,188),(270,208),(210,250,1),(184,196),(240,126),(300,100),(420,94),(545,94,1)]), NED, 2.4, NERVE, '4 5', '.32'), W, H)
    dn = ''.join(path(f'M{x} 196C{x+5} 214 {x+5} 232 {x} 250', '#fff', 6.5)+path(f'M{x} 196C{x+5} 214 {x+5} 232 {x} 250', INK, 3)+path(f'M{x-9} 241L{x-1} 254L{x+9} 243', '#fff', 6.5)+path(f'M{x-9} 241L{x-1} 254L{x+9} 243', INK, 3) for x in (410, 460, 510))
    RC = cr(LOW[:3]+[(392,184)], False); FC = cr(LOW+[(156,330),(126,400),(122,444,1),(300,452),(490,450,1),(510,386),(530,330),(546,300),(572,296),(598,292)], False)
    save('septum-rescue', 'Rescue flap cut', 'Partial cut: from the top of the sphenoid opening forward along the lower edge of the olfactory strip, with the back upper mucosa and its artery pushed down.', path(RC, '#fff', 9)+path(RC, RED, 5)+dn, W, H)
    save('septum-full', 'Full nasoseptal flap', 'Outline of the whole flap: upper cut below the olfactory strip, front cut, floor cut, and back cut along the choana, leaving the artery’s stalk intact.', path(FC, '#fff', 8.5, more=' stroke-opacity=".9"')+path(FC, RED, 4, dash='12 8'), W, H)
    save('septum-septectomy', 'Posterior septectomy', 'Back part of the septum removed in front of the sphenoid, 1.5 to 2 cm.', path(cr([(414,188,1),(553,183,1),(554,250),(549,294),(535,332),(520,372,1),(414,372,1)]), RED, 3.4, RED, op='.2'), W, H)
    L = T(632, 236, 'Sphenoid|sinus')+LD((612,42),(576,184))+T(626, 36, 'Ostium')+T(440, 60, 'Cribriform plate')+T(330, 532, 'Hard palate')+LD((590,350),(546,350))+T(630, 356, 'Choana')
    save('septum-labels', 'Labels', 'Names of the structures around the septum.', L, W, H)

# ================= 5. right pterygoid base from in front: the BodyParts3D sphenoid bone read as a height map
DRILL = cr([(172,214),(206,226),(226,262),(228,306),(204,336),(162,338),(132,312),(122,268),(138,228)])
def fig_pterygoid():
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.append(os.environ.get('TOOLS', '.'))
    import vtk; from vtk.util.numpy_support import vtk_to_numpy; from bone_figures import load, smooth, actor
    PTO = cr([(40,58,1),(46,48),(56,42,1),(644,42,1),(654,48),(660,58,1),(660,504,1),(654,514),(644,520,1),(56,520,1),(46,514),(40,504,1)]); W, H, K = 700, 560, 17.0; fx, fz = -17.7+(350-215)/K, 1519.4-(280-170)/K      # K drawing units per mm; the foramen rotundum lands at (215, 170)
    R = vtk.vtkRenderer(); R.AddActor(actor(smooth(load('sphenoid bone'), 2), (1, 1, 1))); w = vtk.vtkRenderWindow(); w.SetOffScreenRendering(1); w.SetMultiSamples(0); w.SetSize(W*S, H*S); w.AddRenderer(R)
    c = R.GetActiveCamera(); c.ParallelProjectionOn(); c.SetPosition(fx, -400, fz); c.SetFocalPoint(fx, 0, fz); c.SetViewUp(0, 0, 1); c.SetParallelScale(H/2/K); c.SetClippingRange(200, 400); w.Render()
    z = vtk.vtkFloatArray(); w.GetZbufferData(0, 0, W*S-1, H*S-1, z); z = vtk_to_numpy(z).reshape(H*S, W*S)[::-1]; y = -400+200+z*200     # patient depth in mm, back positive
    bone = z < .9999; r = Relief(W, H, 41); N = r.noise; Y0 = np.median(y[bone & (abs(r.X-240) < 40) & (abs(r.Y-280) < 40)])
    h = np.where(bone, np.clip(-(y-Y0)*K*.62, -120, 120), -120).astype('f4'); r.H = gau(h, .5); r.on[:] = 1
    r.C[...] = np.where(bone[..., None], rgb('#D6CBB5'), rgb('#C4A49B')); r.wet += ~bone*.6; r.edge(bone, '#7F6E62', 1.1)
    pores = np.clip(N(1.2, 3.4)-2.3, 0, 1)*bone; r.H -= pores*1.6; r.paint(pores, '#97876F', .5, .3); r.paint(np.clip(N(20)*.5+.4, 0, 1)*bone, '#C8BBA1', .4, 2); r.H += N(3)*.25*bone
    sin = r.mask(cr([(404,96),(470,66),(560,58),(650,66),(700,70,1),(700,286,1),(640,292),(560,290),(470,272),(420,232),(396,166)])); d = r.inside(sin); r.H = np.where(sin, gau(r.H, 10), r.H).astype('f4')
    base = gau(np.where(sin, 0, r.H), 6); r.cavity(sin, 90, lw=4); r.paint(sin & (d < 9) & (d > 4), '#EDE5D4', .9, .5)
    def hole(x, y, a, b, dep):
        m = r.mask(cr([(x+a*np.cos(t)*(1+.07*np.sin(3*t)), y+b*np.sin(t)*(1+.05*np.cos(2*t))) for t in np.linspace(0, 2*np.pi, 9)[:-1]])); d = r.inside(m); r.H = np.where(m, nd.median_filter(r.H[::S, ::S], 3).repeat(S, 0).repeat(S, 1)*0+gau(r.H, 4)-dep*smoothstep(0, 5, d), r.H).astype('f4')
        rim = gau(((r.line(cr([(x+a*np.cos(t), y+b*np.sin(t)) for t in np.linspace(0, 2*np.pi, 9)[:-1]])) < 3.2) & ~m)*1., 1); r.H += rim*4; r.paint(m, '#5C4A42'); r.paint(rim*.9, '#EDE5D4', .8, .4); r.edge(m, '#7F6E62', 1)
    hole(215, 170, 22, 19, 60); hole(307, 280, 14, 12, 50); hole(376, 318, 9, 7.5, 40)
    fr = r.mask(cr([(0,0,1),(236,0,1),(176,50),(116,100),(84,170),(78,270),(86,380),(118,470),(166,560,1),(0,560,1)])); r.flatcut(fr, '#ecd3ca', 70, 0); d = r.inside(fr); r.wet += fr*.9; r.H += fr*N(12)*1.5; r.paint(fr & (d < 9), '#EDE5D4', 1, .5); r.paint(fr & (d < 3), '#E7C5BA', 1, .4); r.H -= fr*(1-smoothstep(0, 9, d))*10; r.vessels(fr & (d > 12), 30, op=.28, length=20)
    r.ink(); r.on = r.mask(PTO).astype('f4'); r.paint(r.line(PTO) < 1, EDGE); webp(r.shade(shadow=80, amb=.56), 'pterygoid-blank', W, H)
    G = cr([(268,322),(292,316),(306,332),(302,354),(280,362),(262,348)])
    V = fade(taper(cr([(217,168),(176,180),(120,206),(60,236)], False), 'n', 24, 21), [(234,161,14),(58,238,15)], W, H, 'f1')+fade(taper(cr([(310,278),(302,300),(290,328)], False), 'n', 12, 11), [(314,272,6)], W, H, 'f2')
    V += taper(cr([(196,180),(236,232),(262,284),(280,326)], False), 'n', 5, 5)+taper(cr([(182,184),(216,236),(246,294),(272,334)], False), 'n', 4.5, 4.5)+fade(''.join(taper(cr(p, False), 'n', a, b) for p, a, b in (([(284,350),(294,400),(300,450),(302,512)], 8, 6), ([(278,350),(280,400),(280,450),(278,512)], 5.5, 4))), [(290,514,17)], W, H, 'f3')
    V += path(G, NED, 1.8, '#d9bb6c')+path(cr([(272,328),(286,322),(294,332),(284,342),(272,340)]), 'none', 0, '#EAD49B', more=' filter="url(#hl)"')
    save('pterygoid-nerves', 'Nerves', 'Maxillary nerve leaving the foramen rotundum, vidian nerve leaving its canal, and the pterygopalatine ganglion between them.', V, W, H)
    save('pterygoid-window', 'Bone to drill', 'Window through the pterygoid base into the lateral recess, below the foramen rotundum and lateral to the vidian canal.', path(DRILL, '#fff', 6, '#fff', op='.2')+path(DRILL, BLUE, 3)+T(178, 270, 'Drill|here', BLUE), W, H)
    L = LD((352,34),(224,158))+T(356, 28, 'Foramen rotundum (V2)', a='middle')+T(566, 184, 'Sphenoid|sinus')+LD((86,540),(62,470))+T(120, 554, 'Maxillary sinus')
    L += LD((436,388),(318,284))+T(450, 402, 'Vidian canal', a='start')+LD((458,336),(384,319))+T(464, 344, 'Palatovaginal canal', a='start')+T(560, 490, 'Choana')+T(40, 28, 'Lateral', a='start')+T(660, 28, 'Medial', a='end')
    save('pterygoid-labels', 'Labels', 'Names of the openings and the sinuses beside them.', L, W, H)

# ================= 6. horizontal section at the vidian canal, right side, front at the top
def fig_vidian():
    W, H = 700, 560; r = Relief(W, H, 31); N = r.noise
    slab = r.mask('M40 36L658 36L658 534L40 534Z'); r.flatcut(slab, '#DDB6A9', 0, 3); f = np.sin((r.X*.5+r.Y*.9)*.55+N(8)*1.5); r.H += slab*f*.35; r.paint((f > .55)*slab, '#C99E90', .35, .6)
    bn = lambda m, h=2, rim=4: (r.flatcut(m & slab, '#D9CEB7', h, 2), r.bone(m & slab, rim))
    bn(r.mask(cr([(72,40),(200,32),(342,32),(352,90),(338,150),(300,168),(200,172),(120,166),(74,146),(62,90)])))
    fat = r.mask(cr([(76,176),(180,180),(280,178),(350,164),(388,172),(394,190),(380,206),(340,216),(250,224),(150,216),(84,200)])); r.flatcut(fat, '#EDE5CE', 0, 3, '#7F6E62'); r.H += fat*N(2.6)*1.0
    MAIN = cr([(388,168),(440,162),(540,166),(690,166,1),(690,560,1),(140,560,1),(90,500),(70,430),(82,340),(130,274),(210,232),(300,222),(352,214),(384,204),(396,188)]); main = r.mask(MAIN); bn(main, 3, 5)
    bn(r.mask(cr([(382,20),(400,20),(402,90),(404,150),(396,172),(382,160),(384,100)])))
    r.cavity(r.mask(cr([(82,50),(200,42),(332,42),(341,90),(328,142),(290,156),(200,161),(126,155),(84,138),(73,90)])), 70)
    nas = r.mask(cr([(400,38,1),(640,38,1),(641,100),(640,162,1),(540,160),(440,156),(404,152),(402,90)])); r.cavity(nas, 66)
    for p in (cr([(430,58),(476,50),(520,62),(544,92),(530,120),(500,112),(470,104),(436,108),(420,84)]),): # a turbinate
        m = r.mask(p); d = r.flatcut(m, '#E7C5BA', -8, 0); r.H += m*12*np.sqrt(np.clip(1-(1-np.clip(d/14, 0, 1))**2, 0, 1)); r.bone(r.mask(cr([(448,76),(480,68),(512,78),(528,98),(516,100),(484,88),(450,90)])), 2)
    sp = r.mask(cr([(640,20,1),(690,20,1),(690,170,1),(640,166,1)])); bn(sp)
    r.cavity(r.mask(cr([(436,196),(500,186),(580,186),(640,190,1),(640,326,1),(580,338),(510,340),(458,326),(436,290),(430,240)])), 80)
    def canal(d, w, dep, lim):
        dd, t = r.along(d); m = (dd < w/2) & main; r.H = np.where(m, 3-dep*np.sqrt(np.clip(1-(dd/(w/2))**2, 0, 1)), r.H).astype('f4'); r.paint(m, '#BCAE95'); r.edge(m, '#7F6E62', 1); r.paint(m & (dd > w/2-2.4), '#EDE5D4', .9)
    canal(cr([(378,200),(371,262),(362,326),(356,368)], False), 17, 9, 0); canal(cr([(50,532),(126,504),(200,478),(300,436),(364,404),(396,384)], False), 54, 20, 0)
    r.wet += fat*.15; r.ink(); webp(r.shade(shadow=46, amb=.56), 'vidian-blank', W, H)
    save('vidian-canal', 'Vidian canal', 'The vidian nerve in its canal, running backward and slightly outward from the pterygopalatine fossa through the pterygoid base, beside the sinus floor, to the outer side of the front bend of the carotid.', taper(cr([(379,192),(372,262),(363,326),(362,376)], False), 'n', 11, 9), W, H)
    save('vidian-carotid', 'Carotid artery', 'The petrous carotid runs forward and inward, then turns up at its front bend. The vidian canal ends on the outer side of that bend.', clip(clip(tube(cr([(50,532),(126,504),(200,478),(300,436),(364,404),(394,386)], False), 'a', 44), MAIN), 'M40 36L658 36L658 534L40 534Z', 'slab')+ring(396, 384, 26), W, H)
    L = T(206, 106, 'Maxillary sinus')+LD((206,262),(214,204))+T(186, 282, 'Pterygopalatine|fossa')+T(540, 262, 'Sphenoid|sinus')+LD((272,344),(362,324))+T(238, 342, 'Vidian|canal')+T(560, 446, 'Clivus')+T(522, 144, 'Nasal cavity')
    L += LD((470,452),(412,400))+T(488, 474, 'Front bend|of the carotid')+T(150, 440, 'Petrous carotid')+T(54, 24, 'Lateral')+T(640, 24, 'Medial')
    save('vidian-labels', 'Labels', 'Names of the structures in the horizontal section.', L, W, H)

# ================= 7. the back wall peeled in five depths. One canvas; x grows toward the patient's left, y down
DW, DH = 1000, 1100
def dp(d): return re.sub(r'(-?\d+\.?\d*) (-?\d+\.?\d*)', lambda m: f'{500+(float(m[1])-350)*1.36:.1f} {44+(float(m[2])-62)*1.36:.1f}', d)   # wall drawing -> this canvas
dm = lambda d: mirror(d, 500)
D_OPEN = cr([(112,116),(269,64),(500,46),(731,64),(888,116),(930,245),(938,395),(930,560),(914,690),(904,800),(894,930),(836,1036),(700,1068),(500,1076),(300,1068),(164,1036),(106,930),(96,800),(86,690),(70,560),(62,395),(70,245)])
D_OPT, D_V2 = dp(OPT), dp(V2); D_SELLA, D_TUB, D_PLAN = dp(SELLA), dp(TUB), dp(PLAN)
CK = [(378,250),(345,266),(312,300),(303,356),(316,414),(340,466),(349,520),(347,590),(348,645),(338,694),(308,728),(258,750),(190,766)]
D_CAR = cr([(410,232),(388,250),(345,266),(312,300),(303,356),(316,414),(340,466),(349,520),(347,590),(348,645),(338,694),(308,728),(258,750),(190,766)], False)
D_CARG = cr([(394,244),(378,252),(345,266),(312,300),(303,356),(316,414),(340,466),(349,520),(347,590),(348,645),(338,694),(308,728),(258,750),(190,766)], False)
D_VID = cr([(326,694),(296,676),(236,678),(170,694),(96,724)], False)
D_LATR = cr([(84,452),(160,440),(240,452),(290,496),(296,560),(276,616),(220,636),(150,652),(96,600),(76,520)])
D_CLIVW = cr([(404,452),(500,446),(596,452),(604,520),(602,600),(600,690),(636,760),(652,860),(640,970),(590,1004),(500,1012),(410,1004),(360,970),(348,860),(364,760),(400,690),(398,600),(396,520)])
D_CLIVO = cr([(410,474),(500,466),(590,474),(604,530),(602,600),(600,690),(636,760),(652,860),(640,970),(590,1004),(500,1012),(410,1004),(360,970),(348,860),(364,760),(400,690),(398,600),(396,530)])
D_SEL = cr([(404,284),(500,274),(596,284),(610,340),(600,396),(560,416),(500,422),(440,416),(400,396),(390,340)])
D_CAVR = cr([(104,282),(190,272),(286,268),(352,254),(388,270),(382,340),(390,400),(384,440),(350,456),(300,452),(250,440),(180,404),(104,398),(92,340)])
VENL, DUR, ARTL, NRV, VLINE, DLINE, LIP = '#a3b1c9', '#D6D1C8', '#B75C52', '#E3C67A', '#74839F', '#8B8272', '#F0EEE8'
def canvas(seed=7):
    r = Relief(DW, DH, seed); r.m = r.mask(D_OPEN); r.on = r.m.astype('f4'); r.d = r.inside(r.m); r.both = lambda d: r.mask(d, dm(d))
    R = np.sqrt(((r.X-500)/440)**2+(np.minimum(r.Y-400, 0)/350)**2+(np.maximum(r.Y-900, 0)/420)**2); r.H0 = (112*np.clip(R, 0, 1.3)**3+52*smoothstep(230, 60, r.Y)*smoothstep(460, 160, np.abs(r.X-500))).astype('f4'); return r
def lining(r):                          # depth 1: everything under its lining
    N = r.noise; H = r.H0.copy(); pit = lambda q, dep, s: gau(r.both(q).astype('f4'), s)*dep
    H -= gau(r.mask(cr([(430,486),(500,464),(570,486),(592,540),(588,620),(570,700),(540,780),(460,780),(430,700),(412,620),(408,540)])).astype('f4'), 16)*80
    H -= pit(D_LATR, 100, 12)+pit(dp(LOCR), 84, 4.6)
    ds = r.inside(r.mask(D_SELLA)); H += gau(42*np.sqrt(np.clip(1-(1-np.clip(ds/64, 0, 1))**2, 0, 1))*1.15, 3.4)-gau(r.mask(D_TUB).astype('f4'), 4.6)*17
    B = np.zeros(r.sh, 'f4')
    for p, w, h, fd in ((D_OPT, 34, 42, (-.12, .06)), (D_V2, 26, 31, (1.0, .72)), (D_VID, 18, 22, (.0, .2)), (D_CAR, 38, 58, (.05, .12))):
        for f in (lambda q: q, dm):
            dd, t = r.along(f(p)); b = h*np.sqrt(np.clip(1-(dd/w)**2, 0, 1))*(.1+.9*smoothstep(*fd, t))
            if p is D_CAR: b *= smoothstep(.86, .70, t)
            B = smax(B, gau(b, w*.2), 9)
    H = gau(H, 1.6)+B; H -= pit(dp(MOCR), 26, 4)
    # back wall of the nasopharynx with the mouths of the auditory tubes
    low = smoothstep(740, 800, r.Y); H += low*(7*np.cos((r.X-500)/26)*np.exp(-((r.X-500)/120)**2)+18*np.exp(-((r.X-500)/150)**2))
    tor = cr([(176,892),(190,838),(236,812),(284,830),(302,880),(296,946),(268,992),(248,980),(256,926),(244,884),(214,874),(196,906)]); mo = cr([(200,908),(216,886),(240,896),(248,936),(240,980),(218,976),(204,944)]); ros = cr([(318,836),(340,880),(338,950),(316,1000),(312,940),(314,880)])
    for f in (lambda q: q, dm):
        d = r.inside(r.mask(f(tor))); H += gau(44*np.sqrt(np.clip(1-(1-np.clip(d/24, 0, 1))**2, 0, 1)), 4); H -= gau(r.mask(f(mo)).astype('f4'), 5)*78+gau(r.mask(f(ros)).astype('f4'), 7)*46
    H += N(26)*2.2+N(8)*.35+N(3)*.05
    r.H = H.astype('f4'); r.C[...] = rgb(LINING)*(1+.02*N(34)[..., None]); r.paint(r.mask(D_SELLA), '#F2DED6', .7, 9); r.paint(r.mask(D_PLAN), '#EFD7CF', .5, 16)
    for f in (lambda q: q, dm):
        r.paint(r.line(f(D_OPT)) < 23, '#F0DFCE', .65, 6); r.paint((r.line(f(D_CAR)) < 25) & (r.Y < 716), '#E2B7AD', .6, 7); r.paint(r.line(f(D_V2)) < 15, '#F0DFCE', .55, 6); r.paint(r.line(f(D_VID)) < 10, '#F0DFCE', .55, 4)
        r.paint(r.mask(f(dp(LOCR))), '#8E6A60', .5, 4); r.paint(r.mask(f(mo)), '#7A5850', .7, 6); r.paint(r.mask(f(tor)), '#F2DCD3', .55, 6)
    r.paint(low, '#E8C9BF', .45, 0); r.vessels(r.m, 230, op=.20, length=30, w=1.1); r.wet[...] = 1
    # floor of the sinus drilled back: a cut ledge each side, ending where the bone is flush with the clivus
    led = cr([(40,676,1),(120,690),(200,706),(276,722),(330,742),(352,764),(320,776),(260,772),(180,764),(110,756),(40,766,1)])
    m = r.cut = r.led = r.both(led) & r.m; d = r.inside(m); r.H = np.where(m, gau(r.H, 14)+30*smoothstep(0, 5, d), r.H).astype('f4'); r.paint(m, BONE, 1, .6); r.bone(m, 4.5, grain=1.7); r.wet[m] = .25; r.edge(m, EDGE, 1.3)
    # stump of the partition inside the sinus, attached over the patient's right carotid
    dd, t = r.along(cr([(492,768),(474,706),(452,646),(424,590),(388,538),(348,498)], False)); w = (8.5+1.0*np.sin(t*9)+2.5*t)*np.sqrt(np.clip(t/.10, 0, 1))*np.sqrt(np.clip((1.012-t)/.05, .0, 1))*(1+.5*smoothstep(.75, .95, t)); top = gau(r.H, 9); t = gau(t, 1.5); m = r.stump = dd < gau(w, 1.5); r.H += gau(np.exp(-(dd/20)**2)*16*smoothstep(1.03, .9, t)*smoothstep(-.02, .3, t), 2)
    r.H = np.where(m, top+44*smoothstep(-.02, .3, t)+N(2), r.H).astype('f4'); r.paint(m, BONE, 1, .5); r.bone(m, 3, grain=1.5); r.wet[m] = .25; r.edge(m, EDGE, 1.3)
def finish(r, name, extra=None):
    N = r.noise; d = r.d+N(14)*.8; r.H = (r.H+smoothstep(15, 9, d)*26).astype('f4'); rim = (d < 13) & r.m; r.paint(rim, '#E7DECB', 1, .6); r.bone(rim, 3, grain=1.6); r.wet[rim] = .2; r.edge(rim | r.cut, EDGE, 1.3); r.ink(); r.paint((r.d < 1.6) & r.m, EDGE, 1, .3); r.on = r.m.astype('f4')
    q = np.sqrt(((r.X-480)/520)**2+((r.Y-520)/620)**2); glow = 1.10-.24*np.clip(q, 0, 1.3)**2.2
    img = r.shade(glow=glow.astype('f4'), shadow=80, amb=.52, point=(300, 270, 430), ao=((3, .05), (10, .024), (28, .012)))
    if extra: img = extra(img)
    webp(img, name, DW, DH, 92, 255)
def window(r):                          # the bone taken off in depths 2 to 4
    u = r.mask(dp(TP), D_CLIVW, 'M352 430L648 430L648 690L620 730L380 730L352 690Z', cr([(98,276),(210,266),(330,246),(400,232),(600,232),(670,246),(790,266),(902,276),(912,340),(904,436),(800,446),(700,470),(640,480),(360,480),(300,470),(200,446),(96,436),(88,340)]))
    for f, keepx in ((lambda q: q, r.X), (dm, 1000-r.X)): u |= (r.line(f(D_OPT)) < 31) | (r.line(f(D_V2)) < 24) | (r.line(f(D_CAR)) < 38*smoothstep(205, 262, keepx)) | (r.line(f(D_VID)) < 17)
    return (gau(u.astype('f4'), 9)+r.noise(9)*.008 > .5) & (r.d > 16)
def open_bone(r, win):                  # keep the lining outside the window; eggshell edge around it; clear the inside down to dura
    N = r.noise; o = nd.distance_transform_edt(~win).astype('f4')/S; e = (~win) & (o < 9+N(8)*.7) & r.m
    
    b = e | (r.led & ~win); c = nd.distance_transform_edt(~b)/S < 7; c = (nd.distance_transform_edt(c)/S > 7) & ~win & r.m & (r.Y > 640) & (r.Y < 790); b = b | c          # rim and drilled ledge are one piece of cut bone
    r.H = np.where(b & (r.Y > 640), gau(r.H, 5), r.H); r.H -= np.where(~win, 10*smoothstep(12, 0, o), 0); r.paint(b, BONE, 1, .5); r.bone(b, 2.5, grain=1.6); r.wet[b] = .25; r.own[r.led] = 0; r.edge(b, EDGE, 1.3); r.cut = b; r.keep = r.H.copy(), r.C.copy(), r.wet.copy(), r.own.copy()
    ds = r.inside(r.mask(D_SELLA)); r.H = np.where(win, r.H0-24+gau(26*np.sqrt(np.clip(1-(1-np.clip(ds/60, 0, 1))**2, 0, 1)), 4)+N(24)*1.1+N(7)*.2, r.H).astype('f4'); r.C = np.where(win[..., None], rgb(DUR)*(1+.03*N(18)[..., None]), r.C).astype('f4')
    soft = r.mask(cr([(330,84),(500,60),(670,84),(640,160),(620,236),(910,262),(920,452),(640,470),(640,700),(668,860),(650,990),(500,1020),(350,990),(332,860),(360,700),(360,470),(80,452),(90,262),(380,236),(360,160)])); ca = (gau((~soft).astype('f4'), 5)*win)[..., None]; r.C = (r.C*(1-ca)+rgb('#CFC4AE')*ca).astype('f4')       # floor of the opened bony canals
    r.vessels(win & soft, 90, col='#B0A596', op=.22, length=22, w=.9); r.wet[win] = .8; r.own[win] = 0
def cover(r, win):                      # put the bone back over whatever runs out under its edge
    h, c, w, o = r.keep; r.H = np.where(win, r.H, h); r.C = np.where(win[..., None], r.C, c); r.wet = np.where(win, r.wet, w); r.own = np.where(win, r.own, o)
def both_sides(f): f(lambda q: q, 0); f(dm, 1)
def z_at(r, x, y): return float(r.H0[int(y*S), int(x*S)])
def nerve_tex(r): return (np.clip(r.noise(.9, 3), -2, 2)*.025).astype('f4')
def Z(r, P, k=-24): return [(x, y, w, z_at(r, x, y)+k+o) for x, y, w, o in P]      # heights given above the dura
CARP = [(190,766,54,-26),(258,750,54,-10),(308,728,54,0),(338,694,53,3),(348,645,53,4),(347,590,52,4),(349,520,51,4),(340,466,50,4),(316,414,49,4),(303,356,48,4),(312,300,47,4),(345,266,46,2)]
OPHP = [(384,247,24,-2),(362,241,19,2),(338,235,13.5,6),(316,229,11,8),(228,207,11,8),(140,194,9,8),(100,188,8,4)]
OPTP = [(50,150,44,6),(138,164,44,6),(228,177,43,9),(315,199,42,9),(380,218,42,4)]
V2P = [(40,416,29,6),(140,402,28,6),(200,404,28,6),(256,416,27,0),(292,427,26,-22),(322,436,26,-44)]
flip = lambda P: [(1000-x, y, w, z) for x, y, w, z in P]
A_, N_ = dict(col=ARTL, line='#7E4038'), dict(col=NRV, line=NED, dark=.24)
def art_tex(r): return (np.clip(r.noise(3, 12), -2, 2)*.025).astype('f4')
def vessels_nerves(r, tex, optic=True, closed=(0, 1)): # both carotids with the ophthalmic artery, optic nerves, V2 and vidian nerves
    tx = art_tex(r)
    for i, g in enumerate((lambda P: P, flip)):
        if i in closed: under(r, g(Z(r, V2P)), 232, 272, VENL, tex)
        else: r.net([g(Z(r, V2P))], tex=tex, **N_)
        if optic: r.net([g(Z(r, CARP+[(378,250,45,-4),(398,235,43,-16),(406,212,40,-34)])), g(Z(r, OPHP))], tex=tx, close=1.5, **A_); under(r, g(Z(r, OPTP+[(414,211,41,-6),(462,192,38,-34)])), 384, 432, DUR, tex)
        r.net([g(Z(r, [(330,696,15,-6),(296,676,15,6),(236,678,15,6),(170,694,15,6),(80,730,15,4)]))], tex=tex, **N_)
def under(r, part, a, b, col, tex):     # a nerve that passes under closed dura: colour and outline fade from a to b, a low bulge stays
    h = r.H.copy(); m = r.net([part], tex=tex, **N_); x = np.where(part[0][0] < 500, r.X, 1000-r.X); t = smoothstep(a, b, x)*m; r.C = (r.C*(1-t[..., None])+rgb(col)*t[..., None]).astype('f4')
    r.H = np.where(m, r.H*(1-t)+(h+.3*(r.H-h))*t, r.H).astype('f4'); u = nd.maximum_filter(t, int(2*S)+1); r.hide = u if r.hide is None else np.maximum(r.hide, u)
def cavernous(r, win, sides=(0, 1)):    # closed: blood showing blue through the dura
    N = r.noise; reg = cr([(92,268),(210,262),(340,248),(396,252),(384,300),(380,360),(380,420),(362,446),(330,458),(280,448),(180,440),(92,436)]); v = np.clip(.74+N(14)*.10, 0, .95)
    for i in sides: m = r.mask(dm(reg) if i else reg) & win; r.paint(gau(m*1., 5)*v, VENL, 1, 0); r.H += gau(m*1., 8)*7+gau(m*1., 3)*N(9)*.5
def bands(r, upper=True):               # intercavernous sinuses along the upper and lower edges of the sella
    if upper: r.rod(cr([(338,284),(376,270),(430,262),(500,259),(570,262),(624,270),(662,284)], False), 21, off=0, col=VENL, flat_=.55, line=VLINE)
    r.rod(cr([(322,410),(372,424),(430,434),(500,438),(570,434),(628,424),(678,410)], False), 24, off=0, col=VENL, flat_=.55, line=VLINE)
def bed(r): lining(r); w = window(r); open_bone(r, w); return w, nerve_tex(r)
def fig_depth1(): r = canvas(); lining(r); finish(r, 'depth-1')
def fig_depth2():
    r = canvas(); win, tex = bed(r); cavernous(r, win); bands(r); vessels_nerves(r, tex); cover(r, win); finish(r, 'depth-2')
def open_cavernous(r, tex):             # patient's right only: blood spaces, then the nerves lateral to the artery, deepest first
    N = r.noise; m = r.mask(D_CAVR); d = r.inside(m); r.H = np.where(m, r.H0-24-28*smoothstep(0, 9, d), r.H).astype('f4'); r.paint(m, '#959CB4', 1, .5); r.paint(m & (d > 8), '#8A91AA', .6, 8)
    for a, b, h, op in ((5.5, 15, 2.2, .42), (3.2, 9, 1, .2)): v = smoothstep(.20, .04, np.abs(N(a, b)))*smoothstep(2, 9, d)*m; r.H += v*h; r.paint(v, '#A9B0C4', op, .4)
    l = np.where((r.X < 101) & (r.Y > 276) & (r.Y < 350), 99, r.line(D_CAVR));                # the nerves leave together through the superior orbital fissure
    r.H += gau((l < 3.4)*1., .8)*7; r.paint(l < 3, LIP, .95, .5); r.wet[m] = 1; r.own[m] = 0
    for P in ([(314,424,21,-40),(294,412,21,-20),(256,400,21,-6),(206,372,21,-2),(156,348,20,0),(70,334,19,2)],             # V1, lateral
              [(312,352,9,-24),(296,346,9,-8),(262,335,9,0),(208,318,9,2),(156,306,9,3),(70,309,9,4)],                       # IV
              [(314,309,19,-30),(300,305,19,-12),(268,297,19,0),(216,289,19,2),(160,285,18,3),(70,292,17,4)],                # III
              [(346,470,11,-40),(322,446,11,-10),(296,430,11,4),(270,398,11,9),(248,369,11,10),(206,342,11,8),(150,324,11,6),(70,320,10,5)]):   # VI, against the artery
        r.net([Z(r, P)], tex=tex, **N_)
def sella_open(r, gland=True):
    N = r.noise; m = r.mask(D_SEL); d = r.inside(m); r.H = np.where(m, r.H0-24-gau((16 if gland else 74)*smoothstep(0, 8 if gland else 28, d), 1 if gland else 3), r.H).astype('f4'); r.paint(m, '#C9C4B9' if gland else '#D3CFC5', 1, .5)
    lip = r.line(D_SEL) < 4; r.H += gau(lip*1., 1)*6; r.edge(m, DLINE, 1.2)
    if gland:
        g = r.mask(cr([(420,296),(500,284),(580,296),(596,344),(584,394),(546,410),(500,414),(454,410),(416,394),(404,344)])); d = r.inside(g); r.H = np.where(g, r.H0-34+46*np.sqrt(np.clip(1-(1-np.clip(d/56, 0, 1))**2, 0, 1))+N(9)+N(2)*.18, r.H).astype('f4'); r.paint(g, '#EDC3AB', 1, .6); r.paint(np.clip(N(16)*.4+.2, 0, 1)*g, '#F2D3C0', .6, 1); r.vessels(g, 46, col=ART, op=.28, length=20, w=1); r.edge(g, EDGE, 1.3)
    r.paint(lip, LIP, .95, .5); r.wet[m] = 1
def fig_depth3():
    r = canvas(); win, tex = bed(r); cavernous(r, win, (1,)); bands(r); open_cavernous(r, tex); sella_open(r); vessels_nerves(r, tex, closed=(1,)); cover(r, win); finish(r, 'depth-3')
def diaphragm(r, z):                     # roof of the sella with the opening for the stalk
    dia = r.mask(cr([(384,262),(440,256),(500,254),(560,256),(616,262),(616,286),(560,290),(500,288),(440,290),(384,286)])) & ~r.mask(cr([(500,261),(520,264),(526,271),(518,278),(500,281),(482,278),(474,271),(480,264)])); d = r.inside(dia); r.H = np.where(dia, z-26+8*smoothstep(0, 6, d), r.H).astype('f4'); r.paint(dia, '#E4E1D8', 1, .5); r.edge(dia, DLINE, 1.2); hole = r.mask(cr([(500,261),(520,264),(526,271),(518,278),(500,281),(482,278),(474,271),(480,264)])); r.H = np.where(hole, z-52, r.H).astype('f4'); r.paint(hole, '#8F867B', 1, .3)
def fig_depth4():
    r = canvas(); win, tex = bed(r); N = r.noise; cavernous(r, win, (1,)); bands(r, False); open_cavernous(r, tex); sella_open(r, False); ST = '#DDB9A4'
    m = r.mask(cr([(512,336),(540,330),(568,338),(576,360),(562,382),(534,388),(508,378),(500,356)])); l = nd.distance_transform_edt(~m)/S; r.H += gau(((l < 3.5) & ~m)*1., .7)*5; r.H = np.where(m, r.H-4, r.H).astype('f4'); r.paint((l < 3.5), LIP, .95, .5); r.paint(m, BONE, 1, .4); r.bone(m, 1.5, grain=1.6); r.wet[m] = .25; r.edge(m, EDGE, 1.2)   # back wall of the sella: dura, cut away over a patch of the dorsum
    # posterior fossa through the open clival dura, which starts below the lower intercavernous sinus
    cl = r.mask(D_CLIVO); dc = gau(r.inside(cl), 1); cl &= dc > 13; r.H = np.where(cl, r.H0-150, r.H).astype('f4'); r.paint(cl, '#ADA69B', 1, .5); r.edge(cl, DLINE, 1.3); lip = (dc > 7) & (dc <= 13); r.H += gau(lip*1., 1.2)*8; r.paint(lip, LIP, .95, .6)
    po = r.mask(cr([(300,470),(500,440),(700,470),(730,640),(700,760),(620,806),(560,816),(500,806),(440,816),(380,806),(300,760),(270,640)])) & cl; q = np.clip(1-((r.X-500)/250)**2-((r.Y-632)/200)**2, 0, 1); r.H = np.where(po, r.H0-138+96*np.sqrt(q)-14*np.exp(-((r.X-500)/18)**2)+N(16)*.8, r.H).astype('f4'); r.paint(po, '#E9DFD4', 1, .6); r.paint(np.clip(N(20)*.5, 0, 1)*po, '#DACBBE', .5, 2); r.edge(po, EDGE, 1.2)
    x_ = np.abs(r.X-500); wd = 98-.13*(r.Y-816)                                                        # medulla: pyramids beside the front groove, an olive outside each
    hh = r.H0-152+50*np.sqrt(np.clip(1-(x_/wd)**2, 0, 1))*smoothstep(806, 846, r.Y)-11*np.exp(-(x_/5)**2)+8*np.exp(-((x_-25)/13)**2)+11*np.sqrt(np.clip(1-((x_-66)/17)**2-((r.Y-884)/46)**2, 0, 1))+N(8)*.5
    md_ = (x_ < wd) & (r.Y > 806) & cl & ~po; r.H = np.where(md_, hh, r.H).astype('f4'); r.paint(md_, '#E9DFD4', 1, .6); r.paint(np.exp(-((x_-25)/14)**2)*md_, '#F1E9E0', .7, 1); r.edge(md_, EDGE, 1.2)
    r.vessels(cl, 110, col=ART, op=.22, length=16, w=.8); r.wet[cl] = 1; tx = art_tex(r); base = np.minimum(gau(r.H, 5), r.H0-46); zb = lambda x, y: float(base[int(y*S), int(x*S)]); B = lambda P: [(x, y, w, zb(x, y)+o) for x, y, w, o in P]
    bx = lambda y: float(np.interp(y, [474,520,610,690,770,840], [510,512,500,489,494,503])); tree = [B([(510,462,31,-26),(511,492,31,-4),(512,520,31,8),(500,610,31,9),(488,690,32,9),(494,770,33,10),(503,840,34,12)])]
    tree += [B([(503,834,32,12),(485,872,29,12),(456,924,27,8),(420,972,27,8),(392,1030,27,10)]), B([(503,834,30,12),(530,862,26,11),(564,902,24,8),(596,956,23,8),(620,1030,23,10)])]
    tree += [B([(492,744,14,8),(452,757,12,3),(410,767,11,3),(368,790,9,3),(320,802,8,3)]), B([(492,756,13,8),(540,763,12,3),(588,784,10,3),(640,792,8,3),(690,800,7,3)]), B([(410,767,6,4),(398,784,4,3),(392,797,2,2)]), B([(588,784,6,4),(596,794,4,3),(600,803,2,2)])]
    for y, s, l, up in ((524,-1,62,6), (552,1,54,10), (590,-1,66,-4), (618,1,64,4), (656,-1,58,4), (690,1,60,-6)): x = bx(y); tree += [B([(x,y,8,5),(x+s*l*.45,y+up,5,4),(x+s*l,y+up*2.4,2,3)]), B([(x+s*l*.45,y+up,4,4),(x+s*l*.7,y+up+13,3,3),(x+s*l*.95,y+up+19,1.8,3)])]
    r.net(tree, tex=tx, close=1.5, **A_)
    for g in (lambda P: P, flip): m = r.net([g([(454,818,11,zb(451,798)-2),(450,798,11,zb(450,798)+1),(441,768,11,zb(441,760)+4),(429,706,11,zb(429,706)+6),(420,655,10,z_at(r, 420, 655)-34),(410,606,10,z_at(r, 410, 606)-16)])], tex=tex, **N_); t = smoothstep(800, 815, r.Y)*m; r.C = (r.C*(1-t[..., None])+rgb('#DED1C4')*t[..., None]).astype('f4'); u = nd.maximum_filter(t, 2*S+1); r.hide = u if r.hide is None else np.maximum(r.hide, u)   # the root comes out of the groove below the pons
    e = r.mask(D_CLIVO) & (dc <= 13); r.H = np.where(gau((dc < 14)*1., 1)*(dc < 14) > .3, gau(r.H, .9), r.H); r.H = np.where(e, np.maximum(r.H, r.H0-24+4*smoothstep(0, 6, dc)), r.H).astype('f4')
    both_sides(lambda f, i: r.rod(f(cr([(413,624),(408,604),(402,582)], False)), 17, 12, off=[-1, 4, -4], col=LIP, ends=(.3, .3), line=DLINE))   # sleeve of dura where VI goes in
    # suprasellar space through the open planum
    P1 = [(338,96),(420,76),(500,70),(580,76),(662,96),(640,150),(618,196)]; ps = r.mask(cr(P1+[(622,258),(560,264),(500,262),(440,264),(378,258),(382,196),(360,150)])); d = r.inside(ps); r.H = np.where(ps, r.H0-70-70*smoothstep(0, 24, d), r.H).astype('f4'); r.paint(ps, '#B2ABA0', 1, .6); r.edge(ps, DLINE, 1.3)
    lip = r.line(cr(P1, False), cr([(382,196),(360,150),(338,96)], False)) < 4; r.H += gau(lip*1., 1.2)*8; r.paint(lip, LIP, .95, .6)
    for s in (-1, 1):                   # inner edge of each frontal lobe
        m = r.mask(cr([(500+s*8,40),(500+s*90,40),(500+s*170,70),(500+s*150,112),(500+s*96,120),(500+s*40,108),(500+s*12,84)])) & ps; q = r.inside(m); r.H = np.where(m, r.H0-96+30*np.sqrt(np.clip(1-(1-np.clip(q/26, 0, 1))**2, 0, 1))+N(7), r.H).astype('f4'); r.paint(m, '#E1D6CF', 1, .6); r.edge(m, EDGE, 1.2)
    r.wet[ps] = 1; z = z_at(r, 500, 190)-24; st = (np.clip(gau(N(1.2), .3), -2, 2)*.04).astype('f4')
    r.net([[(500,196,25,z-66),(500,216,20,z-50),(500,246,15,z-48),(500,270,14,z-48)]], tex=st, col=ST, line=EDGE)
    up = [(400,234,44,z-28),(409,206,42,z-46),(404,180,39,z-54),(398,157,31,z-54),(412,141,23,z-50),(438,133,18,z-44),(482,128,15,z-38)]; tree = []; twigs = []; tx = art_tex(r)
    for g in (lambda P: P, flip):       # each carotid runs on through the dura, then turns inward as the anterior cerebral artery (A1, A2)
        tree += [g(Z(r, CARP+[(378,250,45,-4)])+up), g(Z(r, OPHP)), g([(482,128,15,z-38),(474,100,14,z-36),(478,74,14,z-36),(484,46,13,z-40)])]
        twigs += [g([(400,236,12,z-20),(412,238,8,z-16),(434,242,6,z-16),(462,240,4.4,z-16),(491,238,2.6,z-18)]), g([(434,242,5,z-16),(450,226,3.4,z-22),(462,206,2,z-26)]), g([(462,240,3.6,z-16),(477,227,2.6,z-20),(484,208,1.8,z-24)])]
    tree += [[(480,128,13,z-38),(500,130,12,z-37),(520,128,13,z-38)]]
    diaphragm(r, z); art = r.net(tree+twigs, tex=tx, close=1.5, **A_)
    for f in (lambda q: q, dm): l = r.line(f(cr([(371,229),(382,243),(388,264)], False))); r.paint((l < 2.6) & art, LIP, .95, .4); r.H += gau(((l < 2.6) & art)*1., .6)*3   # ring of dura round the carotid
    o = Z(r, OPTP[:-1]+[(376,215,42,6)])+[(424,207,43,z-8),(462,192,44,z-28)]; r.net([o+[(500,187,46,z-34)]+flip(o)[::-1]], tex=tex, **N_)              # optic nerves and chiasm, one piece
    r.net([[(500,268,13,z-34),(500,282,14,z-14),(500,298,12,z-16),(500,312,7,z-24)]], tex=st, col=ST, line=EDGE)
    vessels_nerves(r, tex, False, (1,)); cover(r, win); finish(r, 'depth-4')
D_TPW = cr([(330,104),(410,84),(500,78),(590,84),(670,104),(640,140),(594,178),(570,212),(566,246,1),(500,240),(434,246,1),(430,212),(406,178),(360,140)])
WINS = (D_TPW, D_SEL, cr([(416,470),(500,460),(584,470),(592,540),(590,680),(626,770),(636,860),(624,960),(580,988),(500,994),(420,988),(376,960),(364,860),(374,770),(410,680),(408,540)]), cr([(100,456),(170,444),(240,456),(284,498),(288,560),(270,612),(214,630),(150,648),(108,600),(92,530)]))
def fig_depth5():
    r = canvas(); lining(r)
    def extra(img):
        inn = gau((r.d > 13).astype('f4'), 1.5); out = img
        inn *= 1-gau(r.stump*1., .3); x = np.abs(r.X-500)                    # the stump stands in front of the artery
        for d, w, c, lim in ((D_V2, 26, NERVE, inn*smoothstep(224, 262, x)), (D_VID, 16, NERVE, inn), (D_CARG, 50, ART, smoothstep(745, 715, r.Y)*inn), (D_OPT, 40, NERVE, inn)):       # seen through the bone
            k = np.sqrt(np.clip(1-(r.line(d, dm(d))/(w/2))**2, 0, 1))*lim; al = gau(np.clip(k*1.6, 0, 1), 2.2)[..., None]*.72; lum = (out @ np.array([.4, .4, .2], 'f4'))[..., None]; out = out*(1-al)+np.clip(rgb(c)*(.42+.72*lum), 0, 1)*al
        for d in WINS:
            m = r.mask(d)[..., None]*.20; e = r.line(d); out = out*(1-m)+m*.97
            for w, k in ((4.4, '#ffffff'), (2.5, BLUE)): q = np.clip((w-e)*S*.6+.5, 0, 1)[..., None]; out = out*(1-q)+rgb(k)*q
        ar = r.mask('M494 92L494 40L482 40L500 12L518 40L506 40L506 92Z'); e = nd.distance_transform_edt(~ar).astype('f4')/S; q = np.clip((3.2-e)*S*.6, 0, 1)[..., None]; out = out*(1-q)+q; q = gau(ar*1., .25)[..., None]; return out*(1-q)+rgb(INK)*q
    finish(r, 'depth-5', extra)

def fig_depthlabels():
    global LS
    LS = 1.4; RL = T(40, 1084, 'R', b=700)+T(960, 1084, 'L', b=700); t = lambda i, s: (f'depth-{i}-labels', f'Labels, depth {i}', s+' R is the patient’s right.')
    L = T(500, 134, 'Planum')+T(500, 352, 'Sella')+T(532, 552, 'Clival|recess')+LD((170,42),(178,164))+T(170, 32, 'Optic canal')+LD((388,42),(446,222))+T(376, 32, 'Tuberculum')+LD((634,42),(609,236))+T(650, 32, 'Medial recess')
    L += LD((218,268),(250,238))+T(170, 292, 'Lateral|opticocarotid|recess')+LD((770,322),(692,336))+T(828, 316, 'Carotid|bulge')+LD((510,670),(464,664))+T(562, 668, 'Septum|stump')+LD((390,976),(228,944))+LD((610,976),(772,944))+T(500, 986, 'Eustachian tube')+T(192, 545, 'Lateral|recess')+LD((850,500),(850,392))+T(850, 526, 'V2 ridge')+LD((846,612),(772,676))+T(836, 604, 'Vidian ridge')
    save(*t(1, 'Landmarks on the back wall of the opened sinus and the nasopharynx below it.'), L+RL, DW, DH)
    L = LD((170,42),(190,166))+T(170, 32, 'Optic nerve')+LD((592,42),(560,256))+T(604, 32, 'Intercavernous sinus')+LD((790,276),(752,208))+T(822, 300, 'Ophthalmic|artery')+LD((262,322),(306,336))+T(178, 318, 'Carotid|beside sella')+LD((284,548),(340,560))+T(188, 540, 'Carotid|beside clivus')
    L += LD((800,470),(816,410))+T(798, 498, 'V2')+LD((800,620),(792,668))+T(800, 610, 'Vidian nerve')+T(500, 352, 'Sellar dura')+T(500, 640, 'Clival dura')
    save(*t(2, 'Structures seen once the bone is off and the dura is still closed.'), L+RL, DW, DH)
    L = ''.join(LD((52, y-9), q)+T(48, y, s, a='end') for y, s, q in ((236,'III',(190,287)), (276,'IV',(206,318)), (316,'VI',(216,347)), (358,'V1',(186,363)), (418,'V2',(140,403))))
    L += LD((236,540),(340,530))+T(182, 550, 'Carotid')+LD((500,42),(500,306))+T(500, 32, 'Pituitary gland')+T(808, 316, 'Left side|closed')
    save(*t(3, 'Nerves of the opened right cavernous sinus, the carotid and the pituitary gland. The left side is closed.'), L+RL, DW, DH)
    L = LD((262,66),(440,240))+T(150, 28, 'Superior hypophyseal|artery')+LD((352,42),(424,134))+T(346, 32, 'A1')+LD((560,42),(504,128))+T(606, 32, 'Anterior communicating artery')+LD((872,42),(546,184))+T(908, 32, 'Chiasm')
    L += LD((736,292),(600,272))+T(816, 302, 'Diaphragm')+LD((770,342),(506,294))+T(816, 352, 'Stalk')+LD((746,476),(556,372))+T(806, 500, 'Dorsum sellae|(back wall)')+LD((262,492),(502,492))+T(190, 502, 'Basilar tip|hidden behind|the dorsum')+LD((764,576),(566,566))+T(804, 586, 'Pons')+LD((254,616),(488,656))+T(190, 612, 'Basilar|artery')+LD((776,626),(576,680))+T(800, 636, 'VI')
    L += LD((694,806),(606,788))+T(734, 816, 'AICA')+LD((452,1034),(436,950))+T(500, 1056, 'Vertebral artery')
    save(*t(4, 'Structures behind the sella and the clivus.'), L+RL, DW, DH)
    L = T(500, 128, 'Planum and|tuberculum', BLUE)+T(500, 352, 'Sella', BLUE)+T(500, 850, 'Clivus', BLUE)+T(186, 536, 'Pterygoid|route', BLUE)+T(534, 34, 'Cribriform plate, further forward', a='start')
    save(*t(5, 'The four routes and the direction of the cribriform plate.'), L+RL, DW, DH); LS = 1.0

FIGS = 'wall coronal sagittal septum pterygoid vidian depth1 depth2 depth3 depth4 depth5 depthlabels'.split()
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for f in sys.argv[3:] or FIGS: globals()['fig_'+f]()
