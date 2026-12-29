"""Shared helpers for the rendered bone figures (tools/*-figures.py). How to use them: .claude/skills/quiz-guide/rendered-figures.md
Every script takes the BodyParts3D folder and an output folder as its first two arguments, then optional figure names."""
import base64, collections, io, os, subprocess, sys, tempfile, numpy as np, trimesh, manifold3d as md, vtk
from PIL import Image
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

RED3=(.72,.22,.20)
def surf(tris,x,z):
    r=trimesh.ray.ray_triangle.RayMeshIntersector(tris); h=r.intersects_location([[x,-400,z]],[[0,1,0]])[0]; return h[:,1].min() if len(h) else None
def hit(tr,q,d): # first point on the bone met from far outside, moving along d through q
    d=np.asarray(d,float)/np.linalg.norm(d); o=np.asarray(q,float)-d*300; h=trimesh.ray.ray_triangle.RayMeshIntersector(tr).intersects_location([o],[d])[0]
    if not len(h): raise ValueError(f'no bone at {q}')
    return h[np.argmin((h-o)@d)]
def trace(tr,way,pos,foc,step=.6,lift=.3): # 3D waypoints -> list of visible runs on the bone surface; draw each with poly([P(p) for p in run],RED)
    w=np.asarray(way,float); e=np.r_[0,np.cumsum(np.linalg.norm(np.diff(w,axis=0),axis=1))]; t=np.arange(0,e[-1],step); q=np.stack([np.interp(t,e,w[:,i]) for i in range(3)],1)
    q=trimesh.proximity.closest_point(tr,q)[0]; v=np.subtract(pos,foc).astype(float); v/=np.linalg.norm(v); q=q+v*lift
    hid=trimesh.ray.ray_triangle.RayMeshIntersector(tr).intersects_any(q+v*.5,np.tile(v,(len(q),1))); runs=[]; k=[]
    for p,h in zip(q,hid):
        if h:
            if len(k)>2: runs.append(k)
            k=[]
        else: k.append(p)
    return runs+([k] if len(k)>2 else [])
def miniplate(tr,a,b,d=(0,1,0),k=1): # plate from a to b, laid on the bone; d is the direction you look in at the bone; k is its size
    d=np.asarray(d,float)/np.linalg.norm(d); a,b=(np.array([q[0],0,q[1]],float) if len(q)==2 else np.asarray(q,float) for q in (a,b)); out=[]; pts=[]
    for f in np.linspace(0,1,9):
        q=a+(b-a)*f; pts.append(tuple(hit(tr,q,d)-.45*d))
    out.append(tube(pts,.75*k,TI)); M=k*(1.55*np.eye(3)-.8*np.outer(d,d))
    for i in (0,3,5,8):
        s=vtk.vtkSphereSource(); s.SetRadius(1); s.SetThetaResolution(40); s.SetPhiResolution(40); m=np.eye(4); m[:3,:3]=M; m[:3,3]=pts[i]; t=vtk.vtkTransform(); t.SetMatrix(m.ravel()); f=vtk.vtkTransformFilter(); f.SetTransform(t); f.SetInputConnection(s.GetOutputPort()); f.Update(); out.append(actor(f.GetOutput(),TI,spec=.5))
        s2=vtk.vtkSphereSource(); s2.SetRadius(.6*k); s2.SetCenter(*(np.asarray(pts[i])-.45*k*d)); s2.Update(); out.append(actor(s2.GetOutput(),(.3,.32,.36)))
    return out
def capped(m,x,col,cap):
    t=mt(m.trim_by_plane((-1,0,0),-x)); on=(np.abs(t.triangles[:,:,0]-x)<1e-2).all(1); a=trimesh.Trimesh(t.vertices,t.faces[~on],process=False); b=trimesh.Trimesh(t.vertices,t.faces[on],process=False); return [act(a,col),act(b,cap)]
def cutcol(m,planes,col=BONE,cap=CUT):
    t=mt(m); c=t.triangles; on=np.zeros(len(c),bool)
    for n,d in planes: on|=(np.abs(c @ np.asarray(n,float)-d)<2e-2).all(1)
    return [act(trimesh.Trimesh(t.vertices,t.faces[~on],process=False),col),act(trimesh.Trimesh(t.vertices,t.faces[on],process=False),cap)]
