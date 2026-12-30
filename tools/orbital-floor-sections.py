"""Draws the side and coronal sections in images/quiz/orbital-floor/ as SVG. Plain Python, no meshes needed:

    python3 tools/orbital-floor-sections.py images/quiz/orbital-floor

Side view: a vertical cut through the right orbit from the infraorbital rim (s = 0) back to the posterior ledge (s = 30), front of the
face to the left. Coronal view: a cut just behind the eyeball, patient's right orbit, lateral to the left. Units are millimetres.
Traced from BodyParts3D cuts: eyeball, eye muscles, optic nerve, tarsal plates, rim, roof, slope of the floor, posterior ledge.
Drawn by hand (schematic): the thin floor and the sinus below it, skin, orbicularis, septum, retractors, fat, conjunctiva, periosteum.
"""
import math, sys
OUT=sys.argv[1]
INK='#1c1c1c'; BONE='#ecdfc2'; BLINE='#8a7750'; FAT='#f7dd86'; MUS='#c65a50'; MLINE='#7d2a24'; NERVE='#edb51f'; SEP='#2c66a8'; RETR='#6d4a94'; CONJ='#d9688a'; TARS='#cfd0a0'; SKIN='#e0ab90'; SINUS='#e7edf1'; TI='#7f8b99'; RED='#941b1b'; BLUE='#1b4f94'; GREEN='#2f6b4f'; PERI='#3a8a8a'

def curve(p,closed=False):
    """Smooth path through points (Catmull-Rom)."""
    n=len(p); g=(lambda i:p[i%n]) if closed else (lambda i:p[max(0,min(n-1,i))]); d=f'M{p[0][0]:.1f} {p[0][1]:.1f}'
    for i in range(n if closed else n-1):
        a,b,c,e=g(i-1),g(i),g(i+1),g(i+2)
        d+=f'C{b[0]+(c[0]-a[0])/6:.1f} {b[1]+(c[1]-a[1])/6:.1f} {c[0]-(e[0]-b[0])/6:.1f} {c[1]-(e[1]-b[1])/6:.1f} {c[0]:.1f} {c[1]:.1f}'
    return d+('Z' if closed else '')
class View:
    def __init__(s,x0,z1,k,w=640,h=560,ox=0,oy=0): s.x0,s.z1,s.k,s.w,s.h,s.ox,s.oy=x0,z1,k,w,h,ox,oy
    def P(s,q): return (s.ox+(q[0]-s.x0)*s.k,s.oy+(s.z1-q[1])*s.k)
    def area(s,pts,fill,line=None,w=1.6,smooth=True,op=1):
        q=[s.P(p) for p in pts]; d=curve(q,True) if smooth else 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in q)+'Z'
        return f'<path d="{d}" fill="{fill}"'+(f' fill-opacity="{op}"' if op<1 else '')+(f' stroke="{line}" stroke-width="{w}" stroke-linejoin="round"' if line else '')+'/>'
    def line(s,pts,col,w=2.4,dash='',smooth=True,cap='round'):
        q=[s.P(p) for p in pts]; d=curve(q) if smooth else 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in q)
        return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="{cap}" stroke-linejoin="round"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>'
    def oval(s,c,rx,rz,fill,line=None,rot=0,w=1.6):
        x,y=s.P(c); return f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx*s.k:.1f}" ry="{rz*s.k:.1f}" fill="{fill}"'+(f' stroke="{line}" stroke-width="{w}"' if line else '')+(f' transform="rotate({-rot} {x:.1f} {y:.1f})"' if rot else '')+'/>'
    def name(s,t,x,y,to=None,a='start',z=16,c=INK,b=600,sub=''):
        o=''
        if to:
            q=s.P(to); y0=y; y=y+(0 if a!='middle' else -10 if q[1]<y else 12)
            o=f'<path d="M{x} {y}L{q[0]:.0f} {q[1]:.0f}" stroke="#fff" stroke-width="4.5"/><path d="M{x} {y}L{q[0]:.0f} {q[1]:.0f}" stroke="{c}" stroke-width="1.6"/><circle cx="{q[0]:.0f}" cy="{q[1]:.0f}" r="3.4" fill="{c}" stroke="#fff"/>'; y=y0
        tx=x+(-6 if a=='end' else 6 if a=='start' else 0) if to else x; ty=y+5 if to else y
        f=lambda q,yy,bb,zz:f'<text x="{tx}" y="{yy}" fill="{c}" font-size="{zz}" font-weight="{bb}" text-anchor="{a}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">{q}</text>'
        return o+f(t,ty,b,z)+(f(sub,ty+18,500,15) if sub else '')
    def path(s,pts,col,n): # a surgical route: cased line, arrowhead at the end, number at the start
        q=[s.P(p) for p in pts]; a,b=q[-2],q[-1]; t=math.atan2(b[1]-a[1],b[0]-a[0]); h=[(b[0]+6*math.cos(t),b[1]+6*math.sin(t))]+[(b[0]-9*math.cos(t+e),b[1]-9*math.sin(t+e)) for e in (.6,-.6)]
        o=s.line(pts,'#fff',9)+s.line(pts,col,4.6)+'<path d="M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in h)+f'Z" fill="{col}" stroke="#fff" stroke-width="1.5"/>'
        x,y=q[0]; return o+f'<circle cx="{x:.1f}" cy="{y:.1f}" r="12" fill="{col}" stroke="#fff" stroke-width="2"/><text x="{x:.1f}" y="{y+5.5:.1f}" fill="#fff" font-size="16" font-weight="700" text-anchor="middle">{n}</text>'
def svg(name,over,desc,w=640,h=560,ground=False):
    open(f'{OUT}/{name}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" role="img" aria-label="{desc}"><title>{desc}</title><!-- Outlines traced from BodyParts3D, (c) The Database Center for Life Science, CC BY 4.0; modified -->'+(f'<rect width="{w}" height="{h}" fill="#fff"/>' if ground else '')+''.join(over)+'</svg>'); print(name)

# ---------- side section: shared outlines (s, z) ----------
FLOOR=[(-1.2,1498.6),(1.4,1499.4),(4,1499.6),(8,1500.4),(13,1502),(18,1504.4),(23,1506.9),(27,1508.4),(30,1509.2),(33.8,1511)]
SEPTUM=[(-1.3,1498.4),(-2.5,1500),(-2.5,1502.2),(-1.2,1503.9)]; FUSED=[(-1.2,1503.9),(-1.1,1505.6),(-1.0,1507.4)]
ROOF=[(-20,1545),(-10,1545.6),(-7,1543.6),(-1,1543.4),(6,1544),(13.4,1542.9),(22,1540.2),(34,1535.2),(40,1531.8),(47,1529),(60,1531)]
G=(8.8,1517.9); GR=12.25
def on_globe(z,front=True): return G[0]+(-1 if front else 1)*math.sqrt(GR*GR-(z-G[1])**2)
GAP=(6,25.5) # where the floor is missing in the fracture drawings
def floor_at(s):
    for a,b in zip(FLOOR,FLOOR[1:]):
        if a[0]<=s<=b[0]: return a[1]+(b[1]-a[1])*(s-a[0])/(b[0]-a[0])
def cut(lo,hi): return [(lo,floor_at(lo))]+[p for p in FLOOR if lo<p[0]<hi]+[(hi,floor_at(hi))]

def bend(p,phi=math.radians(112),h1=5.5,piv=(-4,1499.6)): # the lower lid turned down by traction, above the level of the rim
    h=p[1]-piv[1]; u=p[0]-piv[0]
    if h<=0: return p
    t=phi*min(h/h1,1); R=h1/phi; c=[piv[0]-R*(1-math.cos(t)),piv[1]+R*math.sin(t)]
    if h>h1: c[0]-=(h-h1)*math.sin(t); c[1]+=(h-h1)*math.cos(t)
    return (c[0]+u*math.cos(t),c[1]+u*math.sin(t))
def side(v,broken=False,sag=0,lift=False,globe=(0,0),raised=False,lw=1,open_=False):
    """The orbit from the side. sag: how far (mm) tissue hangs through the gap; lift: tissue held up off the floor."""
    o=[]; k=max(1,v.k/12)*lw; A,L_,O=v.area,v.line,v.oval; up=1.7 if lift else 0; B_=(lambda q:[bend(p) for p in q]) if open_ else (lambda q:q)
    sept=[(-.5,1500.7),(-1.9,1501.7),(-2.0,1503.1),(-1.2,1503.9)] if raised else SEPTUM
    # sinus, then orbital fat, then what lies in it
    o.append(A([(33.4,1511),(42.4,1516),(41,1506),(37.5,1498),(35,1488.5),(35.4,1470),(33,1470),(32.7,1499),(32.3,1505)],'#f3e6bd',None,1,False)) # pterygopalatine fossa
    o.append(A([(2.4,1498)]+cut(4,28)+[(30,1505),(31.3,1498),(31.6,1470),(3,1470),(3,1490)],SINUS,smooth=False))
    top=[(s,z+(up if 3<s<29 else 0)) for s,z in FLOOR]
    if sag: top=cut(-1.2,GAP[0]+.4)+[(8.4,1500.4-sag*.55),(12.5,1502-sag),(17,1504-sag),(21.5,1506-sag*.7),(24.8,1507.6-.8)]+cut(GAP[1]-.3,33.8)
    if not open_: o.append(A([(-4.0,1512.4),(-3.6,1504),(-3.9,1498),(-1,1498),(0,1503),(-1,1507.4),(-2.4,1512.4)],'#fbeed0',None,1,False))
    o.append(A([(0,1507.4),(-1.0,1507.4)]+[(a,b) for a,b in reversed(sept)]+top+[(42.4,1516),(41.6,1521),(43,1525),(44,1531),(34,1535.2),(22,1540.2),(13.4,1542.9),(6,1544),(-1,1543.4),(-3.2,1540),(-3,1530),(0,1524)],FAT,smooth=False))
    if sag: o.append(L_(top[len(cut(-1.2,GAP[0]+.4))-1:-len(cut(GAP[1]-.3,33.8))+1],'#a9801d',1.6*k))
    bed=[(-4.9,1512.6),(-4.0,1504.5),(-4.3,1499.7)]; back=[(-3.2,1499.7),(-2.7,1504.5),(-1.0,1507.4),(-2.4,1512.4)]
    if open_: o.append(A(B_(bed+back),'#fbeed0',None,1,False))
    o.append(A([(-4.3,1500.3),(-4.5,1497.4),(1,1497.4),(1,1499),(-1.2,1498.8),(-3.0,1499.3)],'#fbeed0',None,1,False)); o.append(A([(-4.2,1497.4),(1,1497.4),(3,1490),(3,1470),(-7,1470),(-4.4,1486),(-3.5,1492)],'#f3cf7a',None,1,False))
    # bone
    o.append(A([(-20,1560)]+ROOF+[(60,1560)],BONE,BLINE,1.6,False))
    o.append(A([(41.3,1521),(42,1525),(46,1524.6),(60,1520),(60,1470),(35.3,1470),(35,1488.5),(37.5,1498),(41,1506),(42.3,1516)],BONE,BLINE,1.6))
    under=lambda q:[(s,z-.95) for s,z in reversed(q)]
    o.append(A([(-1.5,1494.4),(-1.6,1497.6),(-1.2,1498.6),(1.4,1499.4),(4,1499.6)]+([(GAP[0],floor_at(GAP[0])),(GAP[0]-.2,floor_at(GAP[0])-.9)] if broken else [(5,1499.8),(5,1498.9)])+[(3.8,1498.2),(3.2,1495.5),(3.4,1490),(3,1470),(1,1470),(1.2,1488),(1.9,1493.1)],BONE,BLINE,1.6,False))
    if not broken: q=cut(4,28); o.append(A(q+under(q),BONE,None,1,False)); o+=[L_(q,BLINE,1.6),L_(list(reversed(under(cut(5,28)))),BLINE,1.6)]
    q=cut(GAP[1] if broken else 27,33.8); o.append(A(q+[(33.9,1509),(32.3,1505),(32.7,1499),(33,1470),(31.6,1470),(31.3,1499),(29.8,1504.6),(28,1507.2)]+([(GAP[1]+.1,floor_at(GAP[1])-.9)] if broken else [(27,1507.5)]),BONE,BLINE if broken else BLINE,1.6,False))
    # periosteum and periorbita
    if raised: o+=[L_([(1.6,1492.6),(-1.8,1494.2),(-1.95,1496.2)],PERI,2.2*k,smooth=False),L_([(-.6,1500.4)]+[(s,z+.35+(up if s>3 else .9)) for s,z in FLOOR if 1<s<27]+[(29,1509.6),(33.8,1511.4)],PERI,2.2*k)]
    else: o.append(L_([(1.6,1492.6),(-1.8,1494.2),(-1.9,1497.8),(-1.3,1498.9)]+([(s,z+.3) for s,z in (cut(0,GAP[0]) if broken else cut(0,33.8))]),PERI,2.2*k,smooth=False))
    if broken and not raised: o.append(L_([(s,z+.3) for s,z in cut(GAP[1],33.8)],PERI,2.2*k))
    # nerve, muscles, eyeball
    gx,gz=globe; g=(G[0]+gx,G[1]+gz); d=-sag*.42 if sag else up*.5
    o.append(L_([(g[0]+11.6,g[1]+1.6),(31,1524.4),(37,1526.8),(44.5,1529.4)],'#b98a12',4.4*v.k,cap='butt')); o.append(L_([(g[0]+11.6,g[1]+1.6),(31,1524.4),(37,1526.8),(44.6,1529.4)],NERVE,4.0*v.k,cap='butt'))
    o.append(A([(4,1528.9+gz),(9,1531.3+gz),(14,1530.9+gz),(20,1531.4),(30,1531.6),(43,1530.6),(33,1529.2),(20,1529.6),(13,1530),(9,1530.1+gz)],MUS,MLINE,1.3)) # superior rectus
    o.append(A([(-3.0,1529),(-1,1533),(4,1536.2),(8,1536.8),(20,1534.6),(32,1532.6),(42,1531.8),(32,1531.9),(20,1533.2),(8,1535.2),(3,1534.4),(-.6,1531)],'#a99bc4','#6d5f8c',1.2)) # levator
    o.append(O(g,GR,GR,'#f7f6f2','#6b6b66',w=1.8)); o.append(A([(on_globe(1524.2)+gx,1524.2+gz),(-2.6+gx,1521.5+gz),(-3.75+gx,1517.9+gz),(-2.6+gx,1514.3+gz),(on_globe(1511.6)+gx,1511.6+gz),(-1.3+gx,1514.6+gz),(-2.3+gx,1517.9+gz),(-1.3+gx,1521.2+gz)],'#c9dde6','#6b8a99',1.2)); o.append(O((2.6+gx,1517.9+gz),1.5,3.4,'#dcebf2','#6b8a99'))
    o.append(A([(3.1+gx,1507.1+gz),(5.6+gx,1506.0+gz),(9+gx,1505.6+gz),(13+gx,1506.4+gz),(20,1509.3+d),(26,1512.7+d*.6),(33,1518.5),(42.4,1526),(42.6,1525.2),(33,1514.7),(28,1509.9+d*.5),(24,1507.6+d*.9),(18,1505.5+d),(13+gx,1504.8+gz),(9+gx,1504.6+gz),(5.4+gx,1505.4+gz)],MUS,MLINE,1.3)) # inferior rectus
    # lower lid
    o.append(A(B_([(-5.2,1512.7),(-4.7,1509),(-4.5,1504.5),(-4.9,1500.5),(-5.8,1495),(-7.2,1489),(-9,1482),(-12,1470),(-5,1470),(-4.4,1486),(-3.5,1492),(-3.2,1498),(-3.0,1504),(-3.4,1509),(-3.8,1512.6)]),'#f6dfae',None,1,False))
    o.append(L_(B_([(-5.6,1512.8),(-5.0,1508.5),(-4.8,1504.5),(-5.2,1500.5),(-6.1,1495),(-7.5,1489),(-9.3,1482),(-12.4,1470)]),SKIN,.75*v.k+1))
    o.append(A(B_([(-4.9,1512.2),(-4.2,1508.4),(-4.0,1504.5),(-4.3,1500.4),(-4.4,1496.6),(-4.8,1492),(-5.7,1486),(-7.6,1476),(-6.4,1476),(-4.5,1486),(-3.6,1492),(-3.2,1496.6),(-3.2,1500.4),(-2.95,1504.5),(-3.2,1508.4),(-3.9,1512.4)]),MUS,MLINE,1.3))
    o.append(A(B_([(-5.9,1513),(-4.9,1513.5),(-3.4,1513.3),(-2.5,1512.8),(-3.2,1512.4),(-4.9,1512.2)]),SKIN,None))
    o.append(A(B_([(-3.3,1512.6),(-2.5,1512.4),(-1.6,1510),(-.7,1507.6),(-1.3,1507.3),(-2.4,1509.8)]),TARS,'#77783f',1.3))
    o.append(L_([(9,1504.6+gz),(6.8,1503.5),(4.4,1503.05),(2.2,1503.4),(0.4,1503.6),(-1.2,1503.9)],RETR,2.3*k)); o.append(L_([(9,1504.6+gz),(6.6,1505.25),(4.4,1505.4),(2.2,1504.7),(1,1503.75)],RETR,2.3*k))
    o.append(O((4.4,1504.3),2.3,.85,MUS,MLINE)); o.append(L_([(1.9,1504.3),(.6,1505.1),(-.5,1506.8)],'#d98a7f',2.2*k))
    o.append(L_(sept,SEP,2.8*k)); F_=FUSED if not open_ else [(-1.2,1503.9),(-1.05,1505.4)]; o.append(L_(F_,SEP,2.8*k)); o.append(L_([(s+.22,z) for s,z in F_],RETR,2*k))
    pal=[(-2.4,1512.9),(-1.8,1511.4),(-1.0,1509.5),(0,1507.4)]; forn=[(.9,1506.0),(2.0,1505.35),(2.9,1506.0),(on_globe(1507.2)+gx-.1,1507.3+gz),(on_globe(1509)+gx-.1,1509+gz),(on_globe(1511.4)+gx-.1,1511.4+gz)]
    if open_: o+=[A([(-1.05,1505.4),(.1,1506.9)]+forn+[(-2.4,1512.9),(-3,1509)],'#fff',None),L_(B_(pal),CONJ,2.4*k),L_([(-.3,1506.6)]+forn,CONJ,2.4*k)]
    else: o+=[A(pal+forn,'#fff',None),L_(pal+forn,CONJ,2.4*k)]
    o.append(L_(B_([(-5.3,1513.2),(-6.6,1513.2),(-7.8,1514)]),INK,1.4))
    # upper lid, kept simple
    o.append(L_([(-20,1545.8),(-12,1538),(-6.6,1531.6),(-5.4,1527),(-5.6,1522.6)],SKIN,.75*v.k+1)); o.append(L_([(-15,1543),(-8,1534),(-4.8,1530),(-4.5,1526),(-4.8,1522.8)],MUS,.9*v.k)); o.append(A([(-3.9,1522.4),(-3.1,1522.3),(-2.4,1526),(-2.7,1529),(-3.4,1528.6),(-3.8,1525.6)],TARS,'#77783f',1.3)); o.append(L_([(-3.2,1529),(-4,1534),(-3.6,1539),(-3,1543.2)],SEP,2.2*k)); o.append(L_([(-5.8,1522.2),(-7.4,1522.4),(-8.6,1523.4)],INK,1.4))
    return o

# ---------- 1. lower lid, close ----------
def lid():
    v=View(-15.2,1515.2,22.86); svg('lid-base',side(v),'Side section through the lower eyelid and the front of the orbit, no labels',ground=True)
    R=[(-1.75,1497)]
    pre=[(.35,1506.9),(-.6,1506.3),(-2.0,1505.7),(-2.65,1504),(-2.9,1501.6),(-2.9,1499.6),(-2.6,1498)]+R
    retro=[(1.5,1505.65),(.6,1504.4),(.1,1502.6),(-.3,1500.8),(-.5,1499.7)]
    subc=[(-5.5,1511.3),(-4.75,1509.8),(-4.5,1508),(-3.9,1506.8),(-2.8,1505.6),(-2.7,1504),(-2.9,1501.6),(-2.9,1499.6),(-2.6,1498)]+R
    subt=[(-5.0,1506.4),(-4.3,1505.2),(-3.2,1504.2),(-2.8,1503),(-2.9,1501.4),(-2.9,1499.6),(-2.6,1498)]+R
    for n,p,c,i,t in (('preseptal',pre,BLUE,1,'Transconjunctival, preseptal'),('retroseptal',retro,GREEN,2,'Transconjunctival, retroseptal'),('subciliary',subc,RED,3,'Subciliary'),('subtarsal',subt,'#8a4b00',4,'Subtarsal')): svg('lid-'+n,[v.path(p,c,i)],t+' route to the infraorbital rim')
    N=v.name
    svg('lid-names',[N('Skin',150,150,(-5.0,1508.6),'end'),N('Orbicularis',150,232,(-3.7,1505),'end'),N('Orbital septum',150,306,(-2.6,1501.6),'end'),N('Preseptal plane',150,350,(-2.85,1500),'end',c=BLUE),N('Fat under orbicularis',178,430,(-2.7,1496),'end'),N('Rim',178,500,(-.2,1496.4),'end'),
        N('Tarsal plate',420,40,(-2.0,1510.6)),N('Conjunctiva',420,84,(-.4,1508.2)),N('Fornix',420,128,(2,1505.3)),N('Eyeball',560,40,None),N('Inferior oblique',470,196,(5.4,1504.3)),N('Lower lid retractors',440,268,(1.6,1503.5)),N('Orbital fat',440,322,(3.4,1501.4)),N('Periorbita',440,386,(5.6,1500.1)),N('Maxillary sinus',500,470,None),N('Front of the face: left',12,548,None,z=15,b=500)],'Names on the lower eyelid section')

# ---------- 2. operative steps and implant position ----------
def ops():
    v=View(-19,1541.4,10); N=v.name; L_=v.line
    tool=lambda pts,tip=6:L_(pts,'#333c46',tip+2.5)+L_(pts,'#aab4bf',tip)
    front=N('Front',12,548,None,z=15,b=500)
    note=lambda *t:[f'<rect x="0" y="0" width="640" height="{14+24*len(t)}" fill="#fff" fill-opacity=".95"/>']+[N(q,12,24+24*i,None,z=17 if i==0 else 16,b=700 if i==0 else 500) for i,q in enumerate(t)]
    imp=lambda pts:L_(pts,'#39434f',9)+L_(pts,TI,5.5)
    seat=[(-.4,1499.7),(2,1500.1),(8,1501.0),(14,1502.8),(20,1505.8),(25,1508.2),(29.6,1509.8)]
    mal=[(-19,1508.8),(-11,1507.2),(-6,1505.2),(-3.4,1502),(-1.6,1500.2),(3,1500.7),(9,1502),(15,1504.2),(21,1507.2)]
    def st(n,desc,body): svg(n,body+[front],desc,ground=True)
    route=[(.2,1506.7),(-1.4,1505.6),(-2.6,1504.2),(-3.0,1501.6),(-2.9,1499.6),(-2.6,1498),(-2.0,1496.7)]
    sick=dict(globe=(1.2,-.8))
    st('op-1','Step 1: the fracture before repair. Fat and the inferior rectus hang into the maxillary sinus',side(v,True,5.5,**sick)+[N('Tissue in the sinus',330,480,(15,1497.4),'middle'),N('Ledge',566,420,(29,1508.2))]+note('1. The problem','Part of the floor is missing and orbital tissue hangs into the sinus.'))
    st('op-2','Step 2: lid turned down, preseptal route to the rim, periosteum cut on the front of the rim',side(v,True,5.5,open_=True,**sick)+[L_(route,'#fff',7),L_(route,BLUE,4),N('Cut the periosteum here',250,520,(-1.9,1496.6),'middle')]+note('2. Reach the rim','Stay in front of the septum. Cut the periosteum on the front of the rim.'))
    st('op-3','Step 3: periosteum raised over the rim and along the floor to the front edge of the hole',side(v,True,5.5,raised=True,open_=True,**sick)+[tool([(-19,1507.4),(-11,1505.8),(-6,1503.6),(-3.4,1500.6),(-1.4,1499.3),(2,1499.9),(5.6,1500.5)],4),N('Edge of the hole',300,480,(5.9,1499.6),'middle')]+note('3. Raise the periosteum','Follow the bone back until you reach the edge of the hole.'))
    st('op-4','Step 4: trapped tissue lifted out of the sinus and held up by a malleable retractor',side(v,True,0,True,raised=True,open_=True)+[tool(mal,5),N('Malleable retractor',360,480,(9,1502),'middle')]+note('4. Bring the tissue back','Free it from every edge of the hole, then hold it up.'))
    wall=[(30.6,1495.5),(30.5,1500),(29.4,1504.4),(27,1507.1)]
    st('op-5','Step 5: an elevator follows the back wall of the sinus up to the posterior ledge',side(v,True,0,True,raised=True,open_=True)+[tool(mal,5),tool([(-19,1505.6),(-11,1504.8),(-6,1502.6),(-3.2,1499.9),(1,1499.6),(8,1498.4),(18,1498.6),(27,1501),(29.7,1504)],4),L_(wall,'#fff',7),L_(wall,GREEN,3.6,'1 7'),N('Ledge',566,420,(28.4,1508)),N('Back wall of the sinus',340,510,(30.6,1496),'middle',c=GREEN)]+note('5. Find the ledge','Slide up the back wall of the sinus until it turns into a shelf.'))
    st('op-6','Step 6: implant resting on bone behind the rim in front and on the posterior ledge behind',side(v,True,0,open_=True)+[imp(seat),N('Implant',330,480,(12,1502.1),'middle'),N('Ledge',566,420,(29,1508.2))]+note('6. Seat the implant','Bone under it in front and behind. Then repeat forced duction.'))
    st('implant-good','Implant in the correct position: it follows the rise of the floor and rests on the posterior ledge',side(v,True,0)+[imp(seat),N('Rests on the ledge',420,450,(28.5,1509.4),'middle',c=GREEN)]+note('Correct','Rises behind the eyeball and rests on the ledge.'))
    st('implant-short','Implant too short: tissue falls into the sinus behind it',side(v,True,4,globe=(1.2,-.8))+[imp([(-.4,1499.7),(2,1500.1),(8,1500.9),(13,1501.6)]),N('Tissue falls behind it',430,500,(20,1501.6),'middle',c=RED)]+note('Too short','Stops before the ledge. The orbit stays too large at the back.'))
    st('implant-low','Implant angled down into the maxillary sinus below the posterior ledge',side(v,True,5.2,globe=(1.5,-1.1))+[imp([(-.4,1499.7),(2,1499.7),(8,1497.6),(15,1495.6),(23,1494.4),(30.4,1493.8)]),N('Ledge, above the implant',470,520,(28.6,1507.6),'middle',c=RED)]+note('Angled into the sinus','Passes under the ledge and touches the back wall of the sinus.'))

# ---------- 3. coronal ----------
def coronal():
    K=4.55; o=[]; tint=[]; names=[]; H=372
    for i,t in enumerate(('Normal','Open blowout','Trapdoor')):
        v=View(-48.6,1545,K,ox=8+i*212,oy=34); A,L_,O=v.area,v.line,v.oval; b=i==1; tr=i==2
        o.append(f'<clipPath id="c{i}"><rect x="{8+i*212}" y="34" width="200" height="290"/></clipPath><g clip-path="url(#c{i})">')
        o.append(A([(-60,1560),(5,1560),(5,1470),(-60,1470)],'#fbf6ea',None,1,False))
        o.append(A([(-18.7,1508.4),(-24,1505.2),(-28,1503),(-33,1501.2),(-35.5,1497),(-36.4,1490),(-33,1470),(-20,1470),(-17,1488),(-16.4,1500)],SINUS,BLINE,2,False))
        o.append(A([(-18.7,1509.2),(-24,1506),(-28,1503.8),(-33.4,1502),(-36.8,1504.6),(-37.5,1509.5),(-40.6,1517),(-41,1524),(-40.6,1530),(-38,1535),(-34,1538.6),(-27,1540),(-21.5,1539.4),(-16.5,1536),(-13,1531),(-12.2,1524.6),(-15.6,1517)],FAT,None,1,False))
        # thick bone: roof and lateral wall; thin: medial wall and floor
        o.append(A([(-60,1552),(-46,1541),(-40.6,1530),(-38,1535),(-34,1538.6),(-27,1540),(-21.5,1539.4),(-16.5,1536),(-13,1531),(-12.2,1524.6),(-4,1524),(-4,1543),(-20,1543.6),(-34,1543.2),(-44,1546),(-52,1560),(-60,1560)],BONE,BLINE,1.6,False))
        o.append(A([(-40.6,1530),(-41,1524),(-40.6,1517),(-37.5,1509.5),(-37.2,1506.8),(-39.6,1507.6),(-43.4,1514),(-45,1521),(-44.6,1526),(-42.6,1531)],BONE,BLINE,1.6,False))
        for c,r in (((-10.8,1519.6),2.6),((-13.4,1513),2.3),((-7,1514.6),2.6),((-9.6,1508.4),2.4)): o.append(O(c,r,r*1.15,SINUS,BLINE))
        o.append(L_([(-12.2,1524.6),(-15.6,1517),(-18.7,1509.2)],BLINE,3.4)); o.append(L_([(-18.7,1508.8),(-17,1504.6),(-16.4,1498),(-17,1488)],BLINE,3))
        full=[(-18.7,1508.8),(-24,1505.6),(-28,1503.4),(-33.4,1501.6)]
        fat=[(-29.2,1504.2),(-28.4,1501),(-26.6,1497.6),(-23.6,1496.6),(-21,1499.4),(-20.4,1504),(-20.2,1508.6)]; bead=[(-27.6,1503.6),(-27.7,1502.4),(-28.9,1500.4),(-28,1498.6),(-26.4,1498.8),(-26,1500.6),(-26.7,1502.6),(-26.5,1504)]
        if b: o.append(A(fat,FAT,'#a9801d',1.6)); o+=[L_([(-18.7,1508.8),(-20.2,1507.9)],BLINE,3.6),L_([(-29,1503),(-33.4,1501.6)],BLINE,3.6),L_([(-29.2,1502.6),(-30.2,1498.4)],BLINE,3.2)]
        elif tr: o+=[L_([(-18.7,1508.8),(-24,1505.4),(-26.5,1503.6)],BLINE,3.6),L_([(-27.8,1503.3),(-33.4,1501.6)],BLINE,3.6),A(bead,MUS,MLINE,1.4)]
        else: o.append(L_(full,BLINE,3.6))
        o.append(O((-30.9,1502.2 if not b else 1501.9),1.25,1.1,NERVE,'#8a6500'))
        o.append(O((-28.4,1521.6),2.6,2.6,NERVE,'#8a6500')); o.append(O((-26,1533.6),4.6,.9,'#a99bc4','#6d5f8c')); o.append(O((-26,1530.4),4.4,1.4,MUS,MLINE)); o.append(O((-16.4,1521.8),1.4,3.4,MUS,MLINE,-14)); o.append(O((-37.2,1523.6),1.5,4.1,MUS,MLINE,-24)); o.append(O((-15.4,1531),1.5,2.6,MUS,MLINE,14))
        ir=((-24.4,1509.4),4.6,1.8,16) if i==0 else ((-24.8,1505.4),3.5,3.0,10) if b else None
        if ir: o.append(O(*ir[:3],MUS,MLINE,ir[3]))
        else: o.append(A([(-21,1510.6),(-24,1509.8),(-26.2,1506.6),(-26.9,1503.6),(-27.4,1503.7),(-28.4,1506.4),(-28.4,1509),(-26,1511.4),(-23,1512)],MUS,MLINE,1.4))
        o.append('</g>'); o.append(f'<rect x="{8+i*212}" y="34" width="200" height="290" fill="none" stroke="#b9b4a6"/>'); o.append(v.name(t,108+i*212,24,None,'middle',z=18,b=700))
        for j,q in enumerate((('Flat muscle on a','whole floor'),('Muscle sags and','looks round'),('Small crack, muscle','caught in it'))[i]): o.append(v.name(q,108+i*212,343+19*j,None,'middle',z=15,b=500))
        if b: tint+=[A(fat,RED,RED,2,op=.45),O((-24.8,1505.4),4,3.5,'none',RED,10,3)]
        if tr: tint+=[A(bead,RED,RED,2.4,op=.6),O((-27.2,1503),4.6,4.6,'none',RED,0,3)]
        if i==0: names+=[v.name('Optic nerve',106,60,(-28.4,1521.6),'end',z=15),v.name('Inferior rectus',118,172,(-25.6,1509.2),'end',z=15),v.name('Infraorbital nerve',76,268,(-30.9,1502),'middle',z=15),v.name('Strut',178,268,(-18.6,1508.8),'middle',z=15)]
        if b: names+=[v.name('Fat in the sinus',320,304,(-24,1498),'middle',z=15)]
        if tr: names+=[v.name('Crack',532,304,(-27.2,1503),'middle',z=15)]
    svg('coronal-base',o,'Three coronal sections of the right orbit behind the eyeball: normal, open blowout and trapdoor fracture',h=H,ground=True); svg('coronal-tissue',tint,'Displaced or trapped tissue marked',h=H); svg('coronal-names',names,'Names on the coronal sections',h=H)

lid(); ops(); coronal()
