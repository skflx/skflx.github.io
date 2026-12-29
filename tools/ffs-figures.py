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
import base64, collections, io, os, subprocess, sys, tempfile, numpy as np, trimesh, manifold3d as md, vtk
from PIL import Image
from scipy.spatial import ConvexHull
from vtk.util.numpy_support import vtk_to_numpy, numpy_to_vtk
B=sys.argv[1]+'/'
el=collections.defaultdict(list)
for l in open(B+'isa_element_parts.txt'):
    p=l.rstrip('\n').split('\t')
    el[p[0]].append(p[-1])
names={}
for l in open(B+'isa_parts_list_e.txt'):
    p=l.rstrip('\n').split('\t'); names[p[-1]]=p[0]
def load(name):
    out=[]
    for f in sorted(set(el[names[name]])):
        r=vtk.vtkOBJReader(); r.SetFileName(B+f'isa_BP3D_4.0_obj_99/{f}.obj'); r.Update(); out.append(r.GetOutput())
    a=vtk.vtkAppendPolyData(); [a.AddInputData(o) for o in out]; a.Update(); return a.GetOutput()
def smooth(p,sub=1):
    c=vtk.vtkCleanPolyData(); c.SetInputData(p); t=vtk.vtkTriangleFilter(); t.SetInputConnection(c.GetOutputPort()); o=t
    if sub: s=vtk.vtkLoopSubdivisionFilter(); s.SetNumberOfSubdivisions(sub); s.SetInputConnection(o.GetOutputPort()); o=s
    n=vtk.vtkPolyDataNormals(); n.SetInputConnection(o.GetOutputPort()); n.SetFeatureAngle(60); n.SplittingOff(); n.Update(); return n.GetOutput()
def actor(p,col,spec=.15,op=1):
    m=vtk.vtkPolyDataMapper(); m.SetInputData(p); m.ScalarVisibilityOff(); a=vtk.vtkActor(); a.SetMapper(m); q=a.GetProperty(); q.SetColor(*col); q.SetSpecular(spec); q.SetSpecularPower(18); q.SetDiffuse(.85); q.SetAmbient(.18); q.SetOpacity(op); return a
BONE=(.93,.87,.76); TOOTH=(.97,.96,.92); NERVE=(.93,.72,.12)
def render(actors,pos,foc,scale,out,w=1600,h=1200,up=(0,0,1)):
    R=vtk.vtkRenderer(); R.SetBackground(1,1,1); [R.AddActor(a) for a in actors]
    W=vtk.vtkRenderWindow(); W.SetOffScreenRendering(1); W.SetSize(w,h); W.SetMultiSamples(8); W.AddRenderer(R)
    c=R.GetActiveCamera(); c.ParallelProjectionOn(); c.SetPosition(*pos); c.SetFocalPoint(*foc); c.SetViewUp(*up); c.SetParallelScale(scale)
    R.RemoveAllLights(); R.AutomaticLightCreationOff()
    for az,el,i in((-40,45,.8),(50,10,.32),(0,-30,.15)):
        l=vtk.vtkLight(); l.SetLightTypeToCameraLight(); l.SetPosition(np.sin(np.radians(az)),np.sin(np.radians(el)),np.cos(np.radians(az))); l.SetFocalPoint(0,0,0); l.SetIntensity(i); R.AddLight(l)
    b=vtk.vtkRenderStepsPass(); s=vtk.vtkSSAOPass(); s.SetRadius(9); s.SetBias(.5); s.SetKernelSize(160); s.BlurOn(); s.SetDelegatePass(b); R.SetPass(s)
    R.ResetCameraClippingRange(); W.Render()
    g=vtk.vtkWindowToImageFilter(); g.SetInput(W); g.ReadFrontBufferOff(); g.Update(); x=vtk.vtkPNGWriter(); x.SetFileName(out); x.SetInputConnection(g.GetOutputPort()); x.Write()
    return R
def tm(p):
    p=smooth(p,0); return trimesh.Trimesh(vtk_to_numpy(p.GetPoints().GetData()).astype(float),vtk_to_numpy(p.GetPolys().GetConnectivityArray()).reshape(-1,3),process=True)
OUT=sys.argv[2]; RED='#941b1b'; BLUE='#1b4f94'; INK='#1c1c1c'
CUT=(.86,.55,.42); TI=(.62,.66,.72)
def gm(t): return md.Manifold(md.Mesh(np.asarray(t.vertices,'f4'),np.asarray(t.faces,'u4')))
def mt(m):
    k=m.to_mesh(); return trimesh.Trimesh(k.vert_properties[:,:3],k.tri_verts,process=False)
def pd(v,f):
    p=vtk.vtkPolyData(); q=vtk.vtkPoints(); q.SetData(numpy_to_vtk(np.asarray(v,float),deep=1)); p.SetPoints(q)
    c=vtk.vtkCellArray(); c.SetData(3,numpy_to_vtk(np.asarray(f,np.int64).ravel(),deep=1,array_type=vtk.VTK_ID_TYPE)); p.SetPolys(c); return p
def act(t,col=BONE,**k):
    n=vtk.vtkPolyDataNormals(); n.SetInputData(pd(t.vertices,t.faces)); n.SetFeatureAngle(40); n.SplittingOn(); n.Update(); return actor(n.GetOutput(),col,**k)
def fine(name,n=1):
    p=smooth(load(name),n); return trimesh.Trimesh(vtk_to_numpy(p.GetPoints().GetData()).astype(float),vtk_to_numpy(p.GetPolys().GetConnectivityArray()).reshape(-1,3),process=True)
def acts(names): return [actor(smooth(load(n)),TOOTH if 'tooth' in n else BONE) for n in names]
def tube(pts,r,col,op=1):
    p=vtk.vtkPoints(); [p.InsertNextPoint(*q) for q in pts]; s=vtk.vtkParametricSpline(); s.SetPoints(p); g=vtk.vtkParametricFunctionSource(); g.SetParametricFunction(s); g.SetUResolution(60)
    t=vtk.vtkTubeFilter(); t.SetInputConnection(g.GetOutputPort()); t.SetRadius(r); t.SetNumberOfSides(20); t.CappingOn(); t.Update(); return actor(t.GetOutput(),col,op=op)
def shot(A,pos,foc,scale,w,h):
    R=render(A,pos,foc,scale,OUT+'/_.png',w*2,h*2)
    im=Image.open(OUT+'/_.png').convert('RGB'); b=io.BytesIO(); im.save(b,'WEBP',quality=84); uri=base64.b64encode(b.getvalue()).decode()
    D=np.subtract(foc,pos).astype(float); D/=np.linalg.norm(D); X=np.cross(D,(0,0,1)); X/=np.linalg.norm(X); Y=np.cross(X,D); k=h/2/scale
    def P(p): d=np.subtract(p,foc); return w/2+k*float(d@X),h/2-k*float(d@Y)
    return uri,P
def T(x,y,s,c=INK,a='start',z=15,b=600): return f'<text x="{x:.0f}" y="{y:.0f}" fill="{c}" font-size="{z}" font-weight="{b}" text-anchor="{a}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">{s}</text>'
def L(p,q,c=INK): return f'<path d="M{p[0]:.0f} {p[1]:.0f}L{q[0]:.0f} {q[1]:.0f}" stroke="#fff" stroke-width="4"/><path d="M{p[0]:.0f} {p[1]:.0f}L{q[0]:.0f} {q[1]:.0f}" stroke="{c}" stroke-width="1.6"/><circle cx="{q[0]:.0f}" cy="{q[1]:.0f}" r="3" fill="{c}"/>'
def poly(pts,c,w=3,dash='',fill='none'): return f'<path d="M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+f'" fill="{fill}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"'+(f' stroke-dasharray="{dash}"' if dash else '')+'/>'
def svg(name,w,h,imgs,over):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif"><!-- Bone: BodyParts3D, (c) The Database Center for Life Science, CC BY 4.0; modified --><rect width="{w}" height="{h}" fill="#fff"/>'
    s+=''.join(f'<image x="{x}" y="{y}" width="{a}" height="{b}" href="data:image/webp;base64,{u}"/>' for x,y,a,b,u in imgs)+''.join(over)+'</svg>'
    flatten(s,name,w,h)
def flatten(s,name,w,h):
    with tempfile.TemporaryDirectory() as d:
        open(d+'/f.svg','w').write(s)
        subprocess.run([os.environ.get('CHROMIUM','/opt/pw-browsers/chromium'),'--headless','--no-sandbox','--hide-scrollbars','--force-device-scale-factor=2',f'--window-size={w},{h}',f'--screenshot={d}/f.png',f'file://{d}/f.svg'],check=True,capture_output=True)
        im=Image.open(d+'/f.png').convert('RGB'); assert im.size==(2*w,2*h),im.size
        im.save(f'{OUT}/{name}.webp',quality=88,method=6)
    print(name,os.path.getsize(f'{OUT}/{name}.webp')//1024,'KB')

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
def surf(tris,x,z):
    r=trimesh.ray.ray_triangle.RayMeshIntersector(tris); h=r.intersects_location([[x,-400,z]],[[0,1,0]])[0]; return h[:,1].min() if len(h) else None
def miniplate(tr,a,b):
    out=[]; pts=[]
    for k in np.linspace(0,1,9):
        x,z=a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k; pts.append((x,surf(tr,x,z)-.45,z))
    out.append(tube(pts,.75,TI))
    for i in (0,3,5,8):
        s=vtk.vtkSphereSource(); s.SetRadius(1); s.SetThetaResolution(40); s.SetPhiResolution(40); t=vtk.vtkTransform(); t.Translate(*pts[i]); t.Scale(1.55,.75,1.55); f=vtk.vtkTransformFilter(); f.SetTransform(t); f.SetInputConnection(s.GetOutputPort()); f.Update(); out.append(actor(f.GetOutput(),TI,spec=.5))
        s2=vtk.vtkSphereSource(); s2.SetRadius(.6); s2.SetCenter(pts[i][0],pts[i][1]-.45,pts[i][2]); s2.Update(); out.append(actor(s2.GetOutput(),(.3,.32,.36)))
    return out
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
def capped(m,x,col,cap):
    t=mt(m.trim_by_plane((-1,0,0),-x)); on=(np.abs(t.triangles[:,:,0]-x)<1e-2).all(1); a=trimesh.Trimesh(t.vertices,t.faces[~on],process=False); b=trimesh.Trimesh(t.vertices,t.faces[on],process=False); return [act(a,col),act(b,cap)]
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
RED3=(.72,.22,.20)

# ---------- chin ----------
def stretch(v): v=v.copy(); z=v[:,2]; v[:,2]=np.where(z<1445,1445-(1445-z)*1.35,z); return v
J=fine('mandible'); J.vertices=stretch(J.vertices); JM=gm(J)
NRM=np.array([0,.24,1.]); NRM/=np.linalg.norm(NRM); PT=np.array([0,-158,1427.6]); OFF=float(NRM@PT)
zc=lambda y:PT[2]-.24*(y-PT[1])
UP=JM.trim_by_plane(tuple(NRM),OFF); LO=JM.trim_by_plane(tuple(-NRM),-OFF)
TEETH=lambda:[a for n in ('incisor','canine') for a in [clipz(smooth(load(f'lower secondary {n} tooth')))]]+[clipz(smooth(load(n))) for n in ('left lower first secondary premolar tooth','left lower second secondary premolar tooth','right lower first secondary premolar tooth','right lower second secondary premolar tooth','left lower first secondary molar tooth','right lower first secondary molar tooth')]
def clipz(p):
    P=vtk.vtkPlane(); P.SetOrigin(0,0,1441); P.SetNormal(0,0,1); c=vtk.vtkClipPolyData(); c.SetInputData(p); c.SetClipFunction(P); c.Update(); return actor(c.GetOutput(),TOOTH)
def cutcol(m,planes,col=BONE,cap=CUT):
    t=mt(m); c=t.triangles; on=np.zeros(len(c),bool)
    for n,d in planes: on|=(np.abs(c @ np.asarray(n,float)-d)<2e-2).all(1)
    return [act(trimesh.Trimesh(t.vertices,t.faces[~on],process=False),col),act(trimesh.Trimesh(t.vertices,t.faces[on],process=False),cap)]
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
