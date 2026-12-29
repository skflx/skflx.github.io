"""Draws images/quiz/mandible-fractures/*.webp. Not part of the site or its checks; run it only to change a figure.
How to set it up and change it: .claude/skills/quiz-guide/rendered-figures.md

    python3 tools/mandible-figures.py <bodyparts3d dir> images/quiz/mandible-fractures [fig_regions fig_favorable fig_champy]

Bone and teeth are BodyParts3D meshes (CC BY 4.0). Region borders, fracture lines, plates and the nerve stub are drawn by hand.
"""
from bone_figures import *

MENTAL=np.array([23.3,-156.8,1436.5]) # the model's own left mental foramen
TEETH=['lower secondary incisor tooth','lower secondary canine tooth','lower secondary premolar tooth','lower secondary molar tooth']
P2='left lower second secondary premolar tooth'

def clip(p,f): # split a surface where f(points) crosses zero: (f>0 part, rest)
    v=vtk_to_numpy(p.GetPoints().GetData()).astype(float); p.GetPointData().SetScalars(numpy_to_vtk(f(v),deep=1))
    c=vtk.vtkClipPolyData(); c.SetInputData(p); c.SetValue(0); c.GenerateClippedOutputOn(); c.Update(); return c.GetOutput(),c.GetClippedOutput()

# ---------- regions ----------
def side(a,b): # signed distance in side view from the line a-b given as (y, z); positive on the left of a->b
    d=np.subtract(b,a)/np.linalg.norm(np.subtract(b,a)); return lambda v:d[0]*(v[:,2]-a[1])-d[1]*(v[:,1]-a[0])
both=lambda *f:lambda v:np.min([g(v) for g in f],axis=0)
def crest(v): return np.interp(v[:,1],[-178,-165,-154,-146,-135,-126],[1446,1445.5,1447.5,1450,1456,1461])
def distal_canine(v): return (np.c_[np.abs(v[:,0]),v[:,1],v[:,2]]-[14.3,-163.2,1443])@np.array([.62,.78,.25]) # positive behind the canine
REGIONS=[ # in order; each takes its share of what is left
    ('Condyle',(.90,.64,.52),both(side((-121,1486),(-99,1477)),lambda v:v[:,1]+121,lambda v:v[:,2]-1470)),
    ('Coronoid process',(.52,.77,.79),both(side((-138,1475),(-121,1486)),lambda v:-121-v[:,1],lambda v:v[:,2]-1470)),
    ('Ramus',(.77,.70,.88),both(side((-127,1463),(-97,1467)),lambda v:v[:,1]+141)),
    ('Alveolus',(.84,.62,.74),both(lambda v:v[:,2]-crest(v)+6.5,lambda v:-131-v[:,1])),
    ('Symphysis',(.93,.68,.66),both(lambda v:6-np.abs(v[:,0]),lambda v:-150-v[:,1])),
    ('Parasymphysis',(.93,.83,.55),lambda v:-distal_canine(v)),
    ('Body',(.62,.77,.58),side((-118,1430),(-127,1463))),
    ('Angle',(.55,.67,.87),lambda v:np.ones(len(v))),
]
def fig_regions():
    rest=smooth(load('mandible'),2); A=[]
    for n,col,f in REGIONS:
        part,rest=clip(rest,f); A.append(actor(part,col,spec=.08))
    A+=[actor(smooth(load(n)),(.55,.70,.92) if n==P2 else TOOTH) for n in ('left lower central secondary incisor tooth','left lower lateral secondary incisor tooth','left lower secondary canine tooth','left lower first secondary premolar tooth',P2,'left lower first secondary molar tooth','left lower second secondary molar tooth')]
    A+=[actor(smooth(load(n.replace('left','right',1))),TOOTH) for n in ('left lower central secondary incisor tooth','left lower lateral secondary incisor tooth','left lower secondary canine tooth','left lower first secondary premolar tooth',P2,'left lower first secondary molar tooth','left lower second secondary molar tooth')]
    m=MENTAL; A+=[tube([m+[-2,1.5,0],m,m+[1.8,-1.8,.8]],.9,NERVE)]+[tube([m+[1.8,-1.8,.8],m+a,m+b],.45,NERVE) for a,b in (([2.5,-4.5,1.5],[2.5,-8,4]),([2.6,-3.5,4],[2.5,-5,8]),([2.6,-1.5,4.5],[2.5,-.5,8.5]))]
    W,H=640,500; V=((360,-470,1520),(9,-134,1464),52)
    u,P=shot(A,*V,W,H); J=tm(smooth(load('mandible'),1))
    o=[]
    for q in (hit(J,(28,-123,1458),(-1,.2,-.3)),MENTAL,hit(J,(47,-100.5,1490),(-1,0,0))): # q3 weak points
        x,y=P(q); o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="13" fill="none" stroke="#fff" stroke-width="5"/><circle cx="{x:.0f}" cy="{y:.0f}" r="13" fill="none" stroke="{RED}" stroke-width="2.6"/>')
    o+=[L((572,40),P((48,-98,1501))),T(568,45,'Condyle',a='end',z=17)]
    o+=[L((392,42),P((45.5,-133,1488))),T(330,32,'Coronoid process',z=17)]
    o+=[T(628,205,'Ramus',a='end',z=17),L((572,198),P((47,-111,1475)))]
    o+=[T(628,352,'Angle',a='end',z=17),L((600,338),P((42,-108,1458)))]
    o+=[T(540,440,'Body',z=17),L((536,434),P((34,-137,1440)))]
    o+=[T(300,466,'Mental foramen, in line',z=17),T(300,488,'with 2nd premolar (blue)',z=17),L((330,448),P(MENTAL))]
    o+=[T(12,474,'Parasymphysis',z=17),L((100,456),P((11,-170,1433)))]
    o+=[T(12,442,'Symphysis',z=17),L((60,424),P((0,-173,1435)))]
    o+=[T(12,220,'Alveolus',z=17),L((60,228),P((19,-165,1445)))]
    o+=[f'<circle cx="24" cy="24" r="9" fill="none" stroke="{RED}" stroke-width="2.6"/>',T(40,30,'Weak point',RED,z=17)]
    svg("regions",W,H,[(0,0,W,H,u)],o)

# ---------- horizontally favorable and unfavorable ----------
TILT=np.radians(13) # the model's occlusal plane, levelled so that "horizontal" is horizontal
def level(v): c,s=np.cos(TILT),np.sin(TILT); return np.c_[v[:,0],v[:,1]*c+v[:,2]*s,-v[:,1]*s+v[:,2]*c]
def levelled(name,n=1): t=fine(name,n); t.vertices=level(t.vertices); return t
def fig_favorable():
    J=levelled('mandible'); half=gm(J).trim_by_plane((1,0,0),0)
    teeth=[act(levelled(f'left lower {n} tooth'),TOOTH) for n in ('central secondary incisor','lateral secondary incisor','secondary canine','first secondary premolar','second secondary premolar','first secondary molar','second secondary molar')]
    lo,hi=half.bounding_box()[1:3],half.bounding_box()[4:6]; yc,zc=(lo[0]+hi[0])/2,(lo[1]+hi[1])/2+2
    W,H=320,290; V=((600,yc+5,zc),(0,yc+5,zc),43)
    ray=trimesh.ray.ray_triangle.RayMeshIntersector(J); on=lambda y,z:ray.intersects_any([[200,y,z]],[[-1,0,0]])[0]
    ym,zm=yc-2.8,zc-2.8 # both lines start at one point on the upper border, just behind the second molar
    def line(k,dz=0): # k>0: going down, the line runs forward
        runs=[[]]
        for z in np.arange(zm,zm-60,-.25):
            y=ym+k*(z-zm)
            if on(y,z) or on(y,z-.4): runs[-1].append((30,y,z+dz))
            elif runs[-1]: runs.append([])
        out=max(runs,key=len)
        return out
    K=.7; UP=4.5; n=np.array([0,1,K])/np.hypot(1,K); d=float(n@[0,ym,zm])
    body=half.trim_by_plane(tuple(-n),-d); ramus=half.trim_by_plane(tuple(n),d).translate((0,0,UP))
    u1,P1=shot([act(mt(half))]+teeth,*V,W,H)
    u2,P2_=shot(cutcol(body,[(n,d)])+cutcol(ramus,[(n,d+n[2]*UP)])+teeth,*V,W,H)
    Y=34; ov=[]
    def arrow(P,dz):
        x,y=P((30,*level(np.array([[0,-101.5,1472.]]))[0,1:])); y+=Y-dz*H/2/V[2]
        a=f'M{x-6:.0f} {y+30:.0f}V{y-14:.0f}H{x-15:.0f}L{x:.0f} {y-38:.0f}L{x+15:.0f} {y-14:.0f}H{x+6:.0f}V{y+30:.0f}Z'
        ov.append(f'<path d="{a}" fill="{BLUE}" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>')
    for i,(P,k,t,sub) in enumerate(((P1,.45,'favorable','Body blocks the ramus'),(P2_,-K,'unfavorable','Nothing blocks the ramus'))):
        ox=320*i; Q=lambda p:np.add(P(p),(ox,Y))
        if i==0: ov.append(poly([Q(p) for p in line(k)],RED,4.5))
        else: ov.extend([poly([Q(p) for p in line(k)],RED,3),poly([Q(p) for p in line(k,UP)],RED,3)])
        arrow(lambda p:(P(p)[0]+ox,P(p)[1]),UP if i else 0)
        ov+=[T(ox+160,22,'Horizontally '+t,a='middle',z=20,b=700),T(ox+160,Y+H+4,sub,a='middle',z=19)]
    ov+=[f'<path d="M320 8V{Y+H+10}" stroke="#ccc" stroke-width="1.5"/>',T(320,Y+H+38,'Arrow: pull of masseter, medial pterygoid and temporalis',BLUE,'middle',z=18),T(320,Y+H+62,'Red: fracture line. Front of the jaw is to the left.',a='middle',z=16,b=500)]
    svg('angle-favorable',640,Y+H+76,[(0,Y,W,H,u1),(320,Y,W,H,u2)],ov)

# ---------- Champy: tension, compression, plates ----------
GREEN='#2f6b45'
def fig_champy():
    J=tm(smooth(load('mandible'),1)); v=J.vertices
    teeth=acts(TEETH)
    f0=(9,-136,1455); D=np.subtract(f0,(300,-500,1515)).astype(float); D/=np.linalg.norm(D); X=np.cross(D,(0,0,1)); X/=np.linalg.norm(X); Y=np.cross(X,D); k=460/2/46 # plate and angle fracture were placed by eye in this 640x460 view
    def on(u,w): return hit(J,np.add(f0,X*(u-320)/k+Y*(230-w)/k),D) # picture point -> bone under it
    U=lambda pts,n: [on(*q) for q in np.stack([np.interp(np.linspace(0,1,n),np.linspace(0,1,len(pts)),np.array(pts,float)[:,i]) for i in (0,1)],1)]
    mp=miniplate(J,on(434.3,227.5),on(477.3,170.5),D,k=.78)
    mp+=miniplate(J,(-9.5,-170,1426.8),(9.5,-170,1426.8),k=.78)
    mp+=miniplate(J,(-10.5,-170,1422.9),(10.5,-170,1422.9),k=.78)
    W,H=640,500; V=((300,-500,1515),(9,-136,1461),51)
    u,P=shot([actor(smooth(load('mandible'),1),BONE)]+teeth+mp,*V,W,H); pos,foc=V[0],V[1]
    side_=lambda y,z:hit(J,(20,y,z),(-1,0,0)) if y>-140 else hit(J,(20,y,z),(-.8,.6,0))
    low=lambda y:v[(np.abs(v[:,1]-y)<1.5)&(v[:,0]>8),2].min()
    def band(way,c,w): # one smooth stroke through the visible run
        q=np.array([P(p) for p in max(trace(J,way,pos,foc),key=len)]); x=np.linspace(q[0,0],q[-1,0],60)
        return [poly(list(zip(x,np.polyval(np.polyfit(q[:,0],q[:,1],3),x))),c,w)]
    tension=[side_(y,crest(np.array([[0,y,0]]))[0]-3.5) for y in np.linspace(-160,-128,10)]
    comp=[side_(y,low(y)+3) for y in np.linspace(-160,-104,20)]
    o=band(tension,BLUE,8)+band(comp,GREEN,8)
    frac=U([(443,181),(456,200),(476,215),(493,240),(513,263),(521,272)],10)
    mid=[hit(J,(x,-165,z),(0,1,0)) for x,z in ((0,1443),(.8,1440),(-.6,1434),(.7,1428),(0,1423))]
    frac_run=trace(J,frac,pos,foc); mid_run=trace(J,mid,pos,foc)
    o+=[poly([P(p) for p in r],RED,3.5) for r in frac_run+mid_run]
    o+=[T(215,150,'Tension side:',BLUE,z=18),T(215,172,'superior border',BLUE,z=18),L((300,184),P(tension[6]),BLUE)]
    o+=[T(628,400,'Compression side:',GREEN,'end',z=18),T(628,422,'inferior border',GREEN,'end',z=18),L((540,380),P(comp[13]),GREEN)]
    o+=[T(330,40,'One miniplate',z=18),L((398,48),P(on(475,174)))]
    o+=[T(628,300,'Angle',RED,'end',z=18),T(628,322,'fracture',RED,'end',z=18),L((566,304),P(frac[5]),RED)]
    o+=[T(12,300,'Symphysis',RED,z=18),T(12,322,'fracture',RED,z=18),L((92,330),P(mid[1]),RED)]
    o+=[T(12,484,'Two plates at the symphysis',z=18),L((110,466),P((-6,-171.5,1423))),L((110,466),P((-7,-171,1426.8)))]
    svg('champy',W,H,[(0,0,W,H,u)],o)

import os
for f in sys.argv[3:] or ['fig_regions','fig_favorable','fig_champy']: globals()[f]()
os.remove(OUT+'/_.png')
