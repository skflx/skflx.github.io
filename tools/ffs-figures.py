"""Draws images/quiz/facial-feminization/*.webp. Not part of the site or its checks; run it only to change a figure.
Each figure is composed as an SVG (rendered bone plus vector labels) and saved as a picture by Chromium, because
tools/check-data.mjs refuses an SVG with an embedded image.

    pip install vtk trimesh manifold3d scipy rtree pillow     (needs libosmesa6 or a display, and Chromium)
    How to set it up, change a figure or start a new one: .claude/skills/quiz-guide/rendered-figures.md
    python3 tools/ffs-figures.py <bodyparts3d dir> images/quiz/facial-feminization [fig_risk fig_steps fig_section fig_chin]

<bodyparts3d dir> holds isa_element_parts.txt, isa_parts_list_e.txt and the unzipped isa_BP3D_4.0_obj_99/ from
https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/ (CC BY 4.0). Coordinates are its millimetres: x left, y back, z up.
Changed from the source mesh: brow ridge enlarged, frontal sinus carved in, chin lengthened, mandibular canal drawn by hand.
"""
from bone_figures import *
from scipy.spatial import ConvexHull

# ---------- forehead ----------
F=fine('frontal bone')
sm=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
def region(v): # 1 over the brow ridge, fading out above, below and laterally
    x,z=np.abs(v[:,0]),v[:,2]; return sm((44-x)/20)*np.where(z>1546,np.exp(-((z-1546)/11)**2),np.exp(-((z-1546)/8)**2))
def bone(A,inner=3.5):
    t=F.copy(); v=t.vertices.copy(); n=t.vertex_normals; g=region(v); front=sm((-n[:,1]-.05)/.6)*(v[:,1]<-150); back=sm((n[:,1]-.05)/.6)*(np.abs(v[:,0])<30)*sm((v[:,2]-1538)/8)
    v[:,1]+=-A*g*front+inner*g*back; t.vertices=v; return t
def blob(s=1,ry=40):
    o=md.Manifold()
    for x,z,rx,rz in ((-8,1550,11,12),(7,1551,10,13),(-14,1549,8,8),(13,1549,8,8),(0,1549,10,11)): o+=md.Manifold.sphere(1,96).scale((rx*s,ry,rz*s)).translate((x,-172,z))
    return o
B0=gm(bone(6)); B1=gm(bone(.8))
SIN=B0.translate((0,3,0))^B0.translate((0,-2,0))^blob()
win=lambda s:md.Manifold.batch_hull([blob(s)])
frontbox=lambda y:md.Manifold.cube((200,100,200)).translate((-100,y-100,1450))
sinpts=mt(SIN).vertices; print('sinus depth',np.ptp(sinpts[np.abs(sinpts[:,2]-1550)<1.5][:,1]),'height',np.ptp(sinpts[:,2]))
plate=(B0-B0.translate((0,3,0)))^win(.88)^frontbox(-165)
plate=max(plate.decompose(),key=lambda m:m.volume())
opened=(B0-SIN)-(win(.9)^(B0-B0.translate((0,3.2,0)))^frontbox(-165))
burred=((B0-SIN)^B1)-(win(.9)^(B0-B0.translate((0,5.2,0)))^frontbox(-165))
reset=max(((B1-B1.translate((0,2.6,0)))^win(.885)^frontbox(-165)).decompose(),key=lambda m:m.volume()) # cap reshaped to the new contour
REST=acts(['parietal bone','temporal bone','sphenoid bone','ethmoid','zygomatic bone','nasal bone','maxilla','lacrimal bone'])
def outline(tr,m,n=140): # edge of a front-to-back prism on the bone surface
    q=mt(m).vertices[:,[0,2]]; c=q[ConvexHull(q).vertices]; o=[]
    c=np.vstack([c,c[:1]]); d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(c,axis=0),axis=1))]
    for t in np.linspace(0,d[-1],n):
        x,z=np.interp(t,d,c[:,0]),np.interp(t,d,c[:,1]); y=surf(tr,x,z)
        while y is None or y>-172: z+=.3; y=surf(tr,x,z) # stay on the front of the bone, off the orbital roof
        o.append((x,y-.3,z))
    return o
b0=mt(B0)
def nerves():
    o=[]
    for n in ('supra-orbital nerve','supratrochlear nerve'):
        t=fine(n,0); v=t.vertices.copy(); g=region(v)*sm((-v[:,1]-160)/8); v[:,1]-=6*g+.5; t.vertices=v; o.append(act(t,NERVE))
    return o
def fig_risk():
    u,P=shot(REST+[act(b0)]+nerves(),(0,-600,1552),(0,0,1552),36,640,480)
    o=[poly([P(p) for p in outline(b0,win(1))],BLUE,2.5,'6 5'),poly([P(p) for p in outline(b0,win(.88))],RED,3)]
    o+=[T(16,30,'Frontal sinus edge (mapped)',BLUE),L((150,38),P(outline(b0,win(1))[62]),BLUE),T(624,30,'Osteotomy: inside the sinus edge',RED,'end'),L((500,38),P(outline(b0,win(.88))[14]),RED)]
    o+=[T(16,452,'Supraorbital nerve'),L((90,436),P((-25.5,-178,1541.5))),T(320,452,'Supratrochlear nerve',a='middle'),L((300,436),P((-12.5,-178,1539))),T(624,452,'Lateral rim: burr, no sinus here',a='end'),L((540,436),P((40,-165,1545)))]
    svg('forehead-risk',640,480,[(0,0,640,480,u)],o)
def fig_steps():
    V=((-300,-560,1625),(-3,-172,1551),30); W,H=640,440
    pl=mt(plate); po=mt(reset); bu=mt(burred); op=mt(opened); both=trimesh.util.concatenate([bu,po])
    u,P=shot(REST+[act(b0)],*V,W,H); svg('forehead-step-1',W,H,[(0,0,W,H,u)],[poly([P(p) for p in outline(b0,win(.88))],RED,3.5),T(16,28,'1  Mark and cut inside the sinus edge')])
    u,P=shot(REST+[act(op)]+[act(mt(plate.translate((0,-30,24))))],*V,W,H); c=P((-6,-168,1549)); q=P((0,-215,1570)); svg('forehead-step-2',W,H,[(0,0,W,H,u)],[T(16,28,'2  Lift the anterior table off in one piece'),T(16,424,'Posterior table: leave intact',BLUE),L((120,408),c,BLUE)])
    mp=miniplate(both,(-11,1567),(-8,1553))+miniplate(both,(11,1567),(8,1553))
    u,P=shot(REST+[act(bu),act(po)]+mp,*V,W,H); svg('forehead-step-3',W,H,[(0,0,W,H,u)],[T(16,28,'3  Burr the ridge, set the plate back, fix it'),T(16,424,'Two miniplates'),L((112,408),P((-9,-177,1557)))])
def fig_section():
    X=9; W,H=206,300; im=[]; o=[]
    rows=[('Before',[(B0-SIN,BONE,CUT)]),('Set back',[(burred,BONE,CUT),(reset,BONE,RED3)]),('Set too far',[(burred,BONE,CUT),(reset.translate((0,3.9,0)),BONE,RED3)])]
    for i,(t,ps) in enumerate(rows):
        A=[a for m,c,k in ps for a in capped(m,X,c,k)]
        u,P=shot(A,(600,-167,1556),(0,-167,1556),24,W,H); x0=6+i*211; im.append((x0,44,W,H,u)); o.append(T(x0+W/2,28,t,INK if i<2 else RED,'middle',17))
        front=[P((X,surf(b0,X,z),z)) for z in np.linspace(1538,1576,30)]
        if i: o.append(poly([(a+x0,b+44) for a,b in front],INK,1.6,'4 4'))
    o+=[T(109,366,'Sinus between',a='middle',z=14,b=500),T(109,384,'the two tables',a='middle',z=14,b=500),T(320,366,'Air space kept',a='middle',z=14,b=500),T(320,384,'dashed: old contour',a='middle',z=14,b=500),T(531,366,'Tables touch: trapped',RED,'middle',14,500),T(531,384,'mucosa, mucocele risk',RED,'middle',14,500)]
    svg('forehead-section',640,396,im,o)

# ---------- chin ----------
def stretch(v): v=v.copy(); z=v[:,2]; v[:,2]=np.where(z<1445,1445-(1445-z)*1.35,z); return v
J=fine('mandible'); J.vertices=stretch(J.vertices); JM=gm(J)
NRM=np.array([0,.24,1.]); NRM/=np.linalg.norm(NRM); PT=np.array([0,-158,1427.6]); OFF=float(NRM@PT)
zc=lambda y:PT[2]-.24*(y-PT[1])
UP=JM.trim_by_plane(tuple(NRM),OFF); LO=JM.trim_by_plane(tuple(-NRM),-OFF)
TEETH=lambda:[a for n in ('incisor','canine') for a in [clipz(smooth(load(f'lower secondary {n} tooth')))]]+[clipz(smooth(load(n))) for n in ('left lower first secondary premolar tooth','left lower second secondary premolar tooth','right lower first secondary premolar tooth','right lower second secondary premolar tooth','left lower first secondary molar tooth','right lower first secondary molar tooth')]
def clipz(p):
    P=vtk.vtkPlane(); P.SetOrigin(0,0,1441); P.SetNormal(0,0,1); c=vtk.vtkClipPolyData(); c.SetInputData(p); c.SetClipFunction(P); c.Update(); return actor(c.GetOutput(),TOOTH)
FOR=np.array([22.5,-157,1434.5])
def ian(s): # schematic: the canal dips below the foramen before it exits
    f=FOR*[s,1,1]; return tube([f+[s*.8,-1.6,.6],f+[0,2.5,-1],f+[-s*.6,3,-4.2],f+[s*3,8,-4.4],f+[s*8,19,-2],f+[s*13,34,3]],1.0,NERVE)
def mental(s): f=FOR*[s,1,1]; return [tube([f+[0,1.5,0],f+[s*.5,-1.6,.8],f+[s*(-1.5+d),-3-abs(d)*.2,5+d*.3]],.55,NERVE) for d in (-3,0,3.5)]
def fig_chin():
    V=((0,-600,1440),(0,0,1436),28); W,H=640,440; jt=mt(JM); PL=[(NRM,OFF)]
    def line(P): # the cut on the front surface, stopped where it leaves the visible bone
        o=[]
        for d in (-1,1):
            k=[]
            for x in np.arange(0 if d<0 else .5,29,.5)*d:
                y,z=front(jt,x)
                if k and (abs(z-k[-1][2])>.6 or (P((x,y,z))[0]-P(k[-1])[0])*d<=.4): break
                k.append((x,y-.3,z))
            o=o+k if o else k[::-1]
        return [P(p) for p in o]
    A=TEETH()+mental(1)+mental(-1)
    u,P=shot(A+[act(jt,op=1)],*V,W,H)
    f=P(FOR); g=P(FOR*[-1,1,1]); cut=line(P)
    k=lambda s:[P(FOR*[s,1,1]+q) for q in np.array([[0,0,0],[-s*1.5,0,-2.6],[-s*.4,0,-4.6],[s*4,8,-4.7],[s*9,19,-3],[s*15,34,1]])]
    ov=[poly(k(1),'#b98500',3,'5 4'),poly(k(-1),'#b98500',3,'5 4'),poly(cut,RED,3.5)]
    ov+=[T(16,28,'Mental nerve'),L((70,36),(g[0],g[1]-14)),T(624,424,'Canal can dip below the foramen',a='end'),L((540,408),k(1)[2]),T(16,424,'Horizontal osteotomy',RED),L((110,408),cut[len(cut)//4],RED)]
    pass
    y1,y2=f[1],[q for q in cut if q[0]>f[0]][0][1]; x=f[0]-20
    ov+=[f'<path d="M{x-6:.0f} {y1:.0f}h12M{x-6:.0f} {y2:.0f}h12M{x:.0f} {y1:.0f}V{y2:.0f}" stroke="{BLUE}" stroke-width="2" fill="none"/>',T(x-10,(y1+y2)/2+5,'6 mm here',BLUE,'end')]
    svg('chin-risk',W,H,[(0,0,W,H,u)],ov)
    w=5.0
    mid=LO.trim_by_plane((-1,0,0),-w).trim_by_plane((1,0,0),-w); R_=LO.trim_by_plane((1,0,0),w); L_=LO.trim_by_plane((-1,0,0),w)
    V=((-190,-560,1500),(0,-150,1429),29); PX=[((1,0,0),w),((1,0,0),-w)]
    u,P=shot(TEETH()+mental(1)+mental(-1)+[act(jt)],*V,W,H)
    vert=lambda x:[P((x,surf(jt,x,z)-.3,z)) for z in np.linspace(1416,zc(surf(jt,x,1428))-.2,12)]
    svg('chin-step-1',W,H,[(0,0,W,H,u)],[poly(line(P),RED,3.5),poly(vert(-w),RED,3.5),poly(vert(w),RED,3.5),T(16,28,'1  One horizontal cut, two vertical cuts')])
    u,P=shot(TEETH()+mental(1)+mental(-1)+cutcol(UP,PL)+cutcol(R_,PL+PX)+cutcol(L_,PL+PX)+[a for a in cutcol(mid.translate((0,-10,-9)),[(NRM,OFF+float(NRM@[0,-10,-9]))]+PX,BONE,CUT)],*V,W,H)
    svg('chin-step-2',W,H,[(0,0,W,H,u)],[T(16,28,'2  Take out the central block'),T(16,424,'Side pieces keep their soft tissue')])
    a,b=R_.translate((-w,0,0)),L_.translate((w,0,0)); both=trimesh.util.concatenate([mt(UP),mt(a),mt(b)]); PZ=[((1,0,0),0)]
    mp=miniplate(both,(-8,1435),(-7,1422))+miniplate(both,(8,1435),(7,1422))
    u,P=shot(TEETH()+mental(1)+mental(-1)+cutcol(UP,PL)+cutcol(a,PL+PZ)+cutcol(b,PL+PZ)+mp,*V,W,H)
    e=P((-30,-150,1424)); svg('chin-step-3',W,H,[(0,0,W,H,u)],[T(16,28,'3  Bring the side pieces together, fix, burr the step'),T(16,424,'Step at each side: burr smooth',RED),L((120,408),e,RED)])
def front(tr,x,dz=0):
    z=1429.
    for _ in range(12):
        y=surf(tr,x,z)
        if y is None: break
        z=zc(y)+dz
    return (y if y is not None else -150),z
import os
for f in sys.argv[3:] or ['fig_risk','fig_steps','fig_section','fig_chin']: globals()[f]()
os.remove(OUT+'/_.png')
