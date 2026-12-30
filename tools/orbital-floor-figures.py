"""Draws the rendered figures in images/quiz/orbital-floor/ (front view, floor from above). Not part of the site or its checks;
run it only to change a figure. Set-up and method: .claude/skills/quiz-guide/rendered-figures.md

    python3 tools/orbital-floor-figures.py <bodyparts3d dir> images/quiz/orbital-floor [fig_front fig_floor]

Each picture is a bare render plus see-through layers of the same size, so labels and tissues switch on and off.
Coordinates are BodyParts3D millimetres: x to the patient's left, y back, z up; the right orbit has negative x.
From the model: bone, eye muscles, eyeball, optic nerve, tarsal plates, lacrimal sac and gland, skin.
Placed by hand (schematic): fat pads, septum, canthal tendons, orbicularis, arcuate expansion, infraorbital nerve and artery.
"""
from bone_figures import *
from PIL import ImageChops

W,H=640,560
MUS=(.74,.30,.27); FAT=(.96,.82,.36); SEP=(.80,.85,.90); TEND=(.93,.93,.90); LAC=(.35,.62,.56); TARS=(.86,.84,.66); SKIN=(.87,.69,.59); ART=(.80,.12,.12)
SKULL=['frontal bone','right lacrimal bone','ethmoid','right maxilla','right palatine bone','right zygomatic bone','sphenoid bone','nasal bone','left maxilla',
       'temporal bone','left lacrimal bone','inferior nasal concha','vomer']
def A(ns,c,**k): return [actor(smooth(load(n),1),c,**k) for n in ns]

def shoot(actors,cam,flat=False,s=2):
    """Lit render, or a flat one (colours as given, no shading) used to find which pixels a tissue owns."""
    pos,foc,scale,up=cam
    if not flat:
        render(actors,pos,foc,scale,OUT+'/_.png',W*s,H*s,up=up)
    else:
        R=vtk.vtkRenderer(); R.SetBackground(0,0,0); [R.AddActor(a) for a in actors]
        w=vtk.vtkRenderWindow(); w.SetOffScreenRendering(1); w.SetSize(W*s,H*s); w.SetMultiSamples(8); w.AddRenderer(R)
        c=R.GetActiveCamera(); c.ParallelProjectionOn(); c.SetPosition(*pos); c.SetFocalPoint(*foc); c.SetViewUp(*up); c.SetParallelScale(scale); R.ResetCameraClippingRange(); w.Render()
        g=vtk.vtkWindowToImageFilter(); g.SetInput(w); g.ReadFrontBufferOff(); g.Update(); x=vtk.vtkPNGWriter(); x.SetFileName(OUT+'/_.png'); x.SetInputConnection(g.GetOutputPort()); x.Write()
    return Image.open(OUT+'/_.png').convert('RGB')
def flat_(actors,v):
    out=[]
    for a in actors:
        b=vtk.vtkActor(); b.SetMapper(a.GetMapper()); p=b.GetProperty(); p.LightingOff(); p.SetColor(v,v,v); out.append(b)
    return out
def save(im,name): im.save(f'{OUT}/{name}.webp',quality=86,method=6); print(name,os.path.getsize(f'{OUT}/{name}.webp')//1024,'KB')
def layer(under,new,cam,name):
    """The new tissue alone, lit in place among what lies under it, on a transparent ground."""
    im=shoot(under+new,cam); m=shoot(flat_(under,0)+flat_(new,1),cam,True).convert('L'); im.putalpha(m); save(im,name)
def project(cam):
    pos,foc,scale,up=cam; D=np.subtract(foc,pos).astype(float); D/=np.linalg.norm(D); X=np.cross(D,up); X/=np.linalg.norm(X); Y=np.cross(X,D); k=H/2/scale
    return lambda p:(W/2+k*float(np.subtract(p,foc)@X),H/2-k*float(np.subtract(p,foc)@Y))

def sheet(a,b,bulge=0,n=80,m=16,col=SEP):
    """Surface between two border curves with the same number of points; bulge pushes the middle forward."""
    from scipy.interpolate import interp1d
    def curve(c): c=np.asarray(c,float); t=np.linspace(0,1,len(c)); return interp1d(t,c,axis=0,kind='cubic')(np.linspace(0,1,n))
    a,b=curve(a),curve(b); v=[]
    for f in np.linspace(0,1,m):
        r=a+(b-a)*f; r[:,1]-=bulge*np.sin(np.pi*f); v.append(r)
    v=np.concatenate(v); q=np.arange(n*m).reshape(m,n); f=[]
    for i in range(m-1):
        for j in range(n-1): f+=[[q[i,j],q[i,j+1],q[i+1,j]],[q[i,j+1],q[i+1,j+1],q[i+1,j]]]
    t=trimesh.Trimesh(v,f,process=False); return act(t,col)
def disc(r,y,col,c=(-31.5,1518)): # iris and pupil: the model's cornea is an open ring
    th=np.linspace(0,2*np.pi,60,endpoint=False); v=np.r_[[(c[0],y,c[1])],np.c_[c[0]+r*np.cos(th),np.full(60,y),c[1]+r*np.sin(th)]]; return act(trimesh.Trimesh(v,[[0,1+i,1+(i+1)%60] for i in range(60)],process=False),col)
def blob(c,r,rot=0,col=FAT,seed=0):
    """A slightly lobulated ellipsoid: a fat pad."""
    t=trimesh.creation.icosphere(5); v=t.vertices.copy(); g=np.random.default_rng(seed); k=g.normal(0,3.2,(9,3)); ph=g.uniform(0,6.3,9)
    v*=(1+.035*np.sin(v@k.T+ph).sum(1))[:,None]; v*=r; a=np.radians(rot); M=np.array([[np.cos(a),0,-np.sin(a)],[0,1,0],[np.sin(a),0,np.cos(a)]])
    return act(trimesh.Trimesh(v@M.T+np.asarray(c),t.faces,process=False),col)

# Borders of the right lids and orbit, read off the meshes
LT=[(-44.4,-156.4,1514.6),(-42.7,-158,1511.5),(-39.5,-161,1509.1),(-36.2,-163,1507.6),(-33,-163.9,1507),(-29.8,-164.2,1507),(-26.5,-164.3,1507.5),(-23.3,-164.1,1508.8),(-20,-163.6,1510.6),(-17.6,-164.6,1513.4)]
LR=[(-50.3,-150.6,1512),(-47.5,-154,1504),(-43,-158.6,1498.6),(-38,-161,1496),(-34,-161.8,1495.8),(-29.5,-162.3,1496.1),(-25,-162.8,1497.3),(-20.5,-163.5,1500),(-17,-163.4,1505),(-14.6,-164.5,1510)]
UT=[(-44.8,-156.4,1518.6),(-43.6,-158,1522),(-40.2,-161.4,1526.6),(-36.7,-163.6,1528.3),(-33.2,-164.8,1529),(-29.7,-165.2,1528.9),(-26.2,-165.2,1528.3),(-22.7,-165,1526.5),(-19.3,-164.6,1522.3),(-17.6,-164.8,1518.4)]
UR=[(-51,-149.6,1520),(-50.2,-151.5,1527),(-47.9,-158,1534.7),(-42.9,-163.4,1539),(-36.7,-166.6,1541),(-30,-169,1542.8),(-23,-169.5,1540.5),(-17,-168.5,1535),(-14,-166,1526),(-13.6,-165.6,1518)]
FOR=(-26.5,-163.5,1488.5) # infraorbital foramen: 26.5 mm from the midline, 8 to 10 mm below the rim (Hwang SH 2013; Ozer 2016)

def soft():
    d={}
    d['muscle']=A(['right superior rectus','right inferior rectus','right medial rectus','right lateral rectus','right superior oblique','right inferior oblique'],MUS)+A(['right optic nerve'],NERVE)+[actor(smooth(load('trochlea of right superior oblique'),0),TEND)]
    d['globe']=A(['right sclera'],(.96,.95,.93))+[disc(6.1,-161.6,(.36,.47,.50)),disc(2.3,-161.9,(.08,.08,.09))]+A(['right lacrimal sac','right lacrimal canaliculus','right nasolacrimal duct','right lacrimal gland'],LAC)
    d['fat']=[blob((-28.3,-160.9,1501.2),(6.6,2.3,3.5),-6,seed=1),blob((-39.6,-158.6,1505.4),(3.9,2.1,3.1),-38,seed=2),blob((-19.1,-162.4,1508.8),(2.4,2.1,2.8),20,seed=3)]
    d['fat']+=[tube([(-43.5,-157.4,1499.6),(-38,-161.2,1501.6),(-32,-163.4,1504.4),(-25,-164.4,1507.4),(-18,-164.6,1511.6)],.5,TEND)] # arcuate expansion
    d['lid']=A(['tarsal plate of right upper eyelid','tarsal plate of right lower eyelid'],TARS)+[sheet(LT,LR,3.4),sheet(UT,UR,2)]
    mct=lambda z:tube([(-19.8,-164.4,z),(-18.6,-165.2,(z+1515.6)/2),(-17,-166.4,1515.6)],.75,TEND); lct=lambda z:tube([(-44,-157.6,z),(-45.6,-156.6,(z+1516.7)/2),(-47,-155.2,1516.7)],.7,TEND)
    d['lid']+=[mct(1518.6),mct(1513),tube([(-17.2,-166.3,1515.6),(-15,-167.6,1515.5),(-12.8,-168.8,1515.4)],1.05,TEND),lct(1519.6),lct(1513.8),tube([(-46.6,-155.6,1516.7),(-48.6,-152.4,1516.8),(-50.4,-149,1517)],.95,TEND)]
    # orbicularis: rings of fibre just under the skin, from the lid margins to beyond the rim
    sk=tm(load('skin')); sk=sk.submesh([np.where((np.abs(sk.triangles_center[:,0]+31)<42)&(np.abs(sk.triangles_center[:,2]-1517)<45)&(sk.triangles_center[:,1]<-120))[0]],append=True)
    R=trimesh.ray.ray_triangle.RayMeshIntersector(sk); rings=[]
    for t in np.linspace(0,1,24):
        th=np.linspace(0,2*np.pi,72,endpoint=False); a,b=15.4+12.6*t,5+18.4*t; cx,cz=-30.8-4.2*t,1517.8+.4*t
        x=cx+a*np.cos(th); z=cz+b*np.sin(th); o=np.c_[x,np.full(72,-400.),z]; loc,ri,_=R.intersects_location(o,np.tile([0.,1,0],(72,1)),multiple_hits=False)
        y=np.full(72,np.nan); y[ri]=loc[:,1]; ok=~np.isnan(y); y=np.interp(np.arange(72),np.flatnonzero(ok),y[ok],period=72)
        y=np.convolve(np.r_[y[-4:],y,y[:4]],np.ones(9)/9,'valid'); p=np.c_[x,y+1.9+2.4*t,z]; rings.append(tube(np.r_[p,p[:1]],.62,(.74-.07*(len(rings)%2),.32,.28)))
    d['orbic']=rings; 
    d['skin']=A(['skin'],SKIN)
    for n,dz in (('upper',-.5),('lower',.4)): # the model's skin stops short of the lid margins: carry it down over each tarsal plate
        t=fine(f'tarsal plate of right {n} eyelid',1); c=t.vertices.mean(0); d['skin'].append(act(trimesh.Trimesh((t.vertices-c)*(1.1,1.15,1.1)+c+(0,-.9,dz),t.faces,process=False),SKIN))
    d['skin']+=[blob((-18.3,-164.9,1515.4),(2,1.1,1.7),0,(.86,.52,.47),4),blob((-44.9,-157.8,1516.8),(1.1,1.2,1.5),0,SKIN,5)] # caruncle; lateral canthus
    return d

def ion(): # infraorbital nerve and artery leaving the foramen
    x,y,z=FOR; e=[(-31.5,-167,1484.5),(-28.5,-169,1479.5),(-24.5,-170,1478.5),(-20.5,-170.5,1482.5)]
    o=[tube([(x,y+3,z+1),(x,y-1.6,z-.2),tuple((np.array((x,y-2,z))+p)/2+(0,-.6,.5)),p],.75,NERVE) for p in e]
    return o+[tube([(x+1.2,y+3,z+1.3),(x+1.3,y-2,z+.5),(-22.5,-168.5,1484.8),(-18.5,-170,1485.5)],.42,ART)]

def fig_front():
    cam=((-38,-600,1548),(-31,-155,1511.5),32,(0,0,1)); P=project(cam); d=soft(); B=acts(SKULL)
    save(shoot(B,cam),'front-bone')
    U=list(B)
    for k,n in (('nerve','front-nerve'),('muscle','front-muscle'),('globe','front-globe'),('fat','front-fat'),('lid','front-lid'),('orbic','front-orbicularis'),('skin','front-skin')):
        new=ion() if k=='nerve' else d[k]; layer(U,new,cam,n); U+=new
    a=lambda s,x,y,p,anchor='start':[L((x,y),P(p)),T(x+(-5 if anchor=='end' else 5),y+5,s,a=anchor,z=15)]
    vec('front-names-deep',a('Lacrimal gland',124,30,(-42,-160,1530),'end')+a('Lateral rectus',118,190,(-43,-157,1518),'end')+a('Inferior oblique',130,330,(-34,-155,1505),'end')+a('Infraorbital rim',130,420,(-38,-161,1497),'end')+a('Infraorbital nerve',240,500,(-26.8,-166,1487),'end')
        +a('Infraorbital artery',470,506,(-22.3,-168.5,1484.8))+a('Inferior rectus',482,400,(-29,-159.7,1507))+a('Lacrimal sac',482,250,(-14.6,-164,1514))+a('Medial rectus',482,170,(-17.5,-150,1519)),'Names of the deep structures of the right orbit from in front')
    vec('front-names-fat',a('Lateral fat pad',118,330,(-40,-160,1505.4),'end')+a('Arcuate expansion',146,392,(-41,-159,1500.4),'end')+a('Central fat pad',250,470,(-28.5,-163,1500.5),'end')
        +a('Medial fat pad',482,372,(-19,-164.5,1508.6)),'Names of the three lower eyelid fat pads and the band between two of them')
    vec('front-names-lid',a('Orbital septum',124,120,(-46,-158,1528),'end')+a('Lateral canthal tendon',178,300,(-47,-155,1516.6),'end')+a('Lower tarsal plate',482,320,(-26,-165,1509.6))+a('Medial canthal tendon',466,214,(-15,-167.6,1515.5))+a('Upper tarsal plate',482,130,(-24,-166,1525)),'Names of the eyelid structures from in front')

def vec(name,over,desc):
    """A see-through layer of lines and labels, saved as real SVG."""
    open(f'{OUT}/{name}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" role="img" aria-label="{desc}"><title>{desc}</title>'+''.join(over)+'</svg>'); print(name)
def fig_floor(): # right orbit from above, roof cut away; the front of the face is at the bottom
    cam=((-30,-139,2100),(-30,-139,1500),32,(0,1,0)); P=project(cam); C=[]
    for n in SKULL[:7]+['right nasal bone','temporal bone']: C+=cutcol(gm(fine(n,1)).trim_by_plane((0,0,-1),-1532),[((0,0,1),1532)])
    save(shoot(C,cam),'floor-bone')
    pl=vtk.vtkPlane(); pl.SetOrigin(0,-139,0); pl.SetNormal(0,1,0); c=vtk.vtkClipPolyData(); c.SetInputData(smooth(load('right optic nerve'))); c.SetClipFunction(pl); c.Update()
    M=A(['right inferior rectus','right inferior oblique'],MUS)+[actor(c.GetOutput(),NERVE)]
    save_on_top(C,M,cam,'floor-muscles')
    q=lambda *w:[P((x,y,1500)) for x,y in w]
    thin=q((-29.2,-155),(-25,-157),(-21.4,-155),(-20.6,-146),(-20.8,-136.5),(-25,-135.6),(-29.4,-137),(-31.2,-142),(-30.3,-149))
    strut=q((-19.2,-155.5),(-19,-147),(-19.6,-137.5)); ledge=q((-22.6,-134.3),(-18.4,-134.5),(-18.2,-129.8),(-21,-129.4),(-23,-131.6))
    groove=q((-34.4,-135.4),(-32,-142),(-29.7,-149.8)); canal=q((-29.7,-149.8),(-26.6,-160.8)); twig=q((-31,-145.4),(-28.6,-147),(-26.6,-146.4))
    ior=q((-41.6,-146.5),(-39.4,-142.6),(-34.6,-136),(-30.4,-131.4),(-27.4,-129.4))
    dim=q((-24.6,-161.5),(-21.2,-134.3))
    G='#2f6b4f'
    vec('floor-zones',[poly(thin+[thin[0]],RED,2.5,fill='rgba(148,27,27,.30)'),poly(strut,BLUE,8),poly(ledge+[ledge[0]],G,2.5,fill='rgba(47,107,79,.55)')],'Thin zone, inferomedial strut and posterior ledge marked on the right orbital floor')
    vec('floor-nerve',[poly(ior,'#5a3b8a',5,'2 8'),poly(groove,'#fff',10),poly(groove,'#c98a00',7),poly(canal,'#fff',9),poly(canal,'#c98a00',5,'7 7'),poly(twig,'#fff',6),poly(twig,'#b3201b',3.4)],'Infraorbital groove and canal, inferior orbital fissure and the orbital branch of the infraorbital artery')
    a=lambda s,x,y,to,anchor='start',z=16:[L((x,y),P((to[0],to[1],1500))),T(x+(-6 if anchor=='end' else 6 if anchor=='start' else 0),y+(5 if anchor!='middle' else (18 if y>P((to[0],to[1],1500))[1] else -6)),s,a=anchor,z=z)]
    vec('floor-names',a('Posterior ledge',430,50,(-20.4,-131.5))+[T(436,72,'(palatine bone)',z=15,b=500)]+a('Inferomedial strut',446,300,(-19,-147))+[T(452,322,'(floor meets medial wall)',z=15,b=500)]
        +a('Inferior orbital fissure',196,150,(-31.4,-132.4),'end')+a('Infraorbital groove',196,262,(-32,-142),'end')+a('Canal, in the bone',196,420,(-28.2,-155),'end')+a('Thin floor',446,400,(-23.5,-150))
        +a('Lacrimal sac fossa',446,470,(-16.5,-160.5))+[T(12,548,'Lateral',z=16,b=500),T(628,548,'Medial',a='end',z=16,b=500),T(320,548,'Front',a='middle',z=16,b=500),T(12,24,'Right orbit from above, roof cut away',z=16,b=500)],'Names on the right orbital floor')
    vec('floor-names-muscle',a('Optic nerve',430,24,(-20.5,-124.5))+a('Inferior rectus',196,340,(-26.5,-147),'end')+a('Inferior oblique',196,380,(-33,-152.5),'end'),'Names of the optic nerve and the two inferior muscles')
    vec('floor-distance',[poly(dim,'#fff',7),poly(dim,INK,3)]+[f'<circle cx="{x:.0f}" cy="{y:.0f}" r="6" fill="{INK}" stroke="#fff" stroke-width="2"/>' for x,y in dim]+[T(dim[0][0]+4,dim[0][1]+30,'Rim to ledge: about 33 mm',a='middle',z=17)],'Distance from the infraorbital rim to the posterior ledge')
    # the same floor with a hole in it, and three implants
    hole=q((-29.5,-153),(-25,-155),(-21.6,-153),(-20.9,-145),(-21,-135.4),(-25,-134.6),(-29.6,-136.4),(-31.4,-142),(-30.8,-149))
    plate=q((-33.5,-158.5),(-29,-160.6),(-22,-160.4),(-18.8,-156),(-18.4,-145),(-18.6,-131.5),(-22.4,-130.8),(-28,-133.4),(-33,-138),(-35,-146)); short=[p if p[1]>P((0,-142,0))[1] else (p[0],P((0,-142,0))[1]) for p in plate]
    vec('repair-hole',[poly(hole+[hole[0]],'#5c1512',3,fill='#2a1512')],'Hole in the right orbital floor'); ti=lambda w:poly(w+[w[0]],'#3f4a57',3,fill='rgba(150,163,178,.86)')
    vec('repair-seated',[ti(plate)],'Implant resting on bone all round and on the posterior ledge'); vec('repair-short',[ti(short)],'Implant that stops short of the posterior ledge')

def fig_canthus(): # close on the right lateral canthus: skin, then what lies under it, then the two cuts
    cam=((-52,-600,1540),(-40,-155,1513.5),17,(0,0,1)); P=project(cam); d=soft(); B=acts(SKULL); deep=B+d['muscle']+d['globe']+d['fat']+d['lid']
    save(shoot(deep+d['orbic']+d['skin'],cam),'canthus-skin'); save(shoot(deep,cam),'canthus-deep')
    c=lambda *w:[P(q) for q in w]; cut1=c((-45,-159,1516.6),(-54.5,-152,1516.4)); cut2=c((-46.6,-157.5,1514.0),(-43.6,-157.5,1516.0)); 
    line=lambda q,col:poly(q,'#fff',9)+poly(q,col,5,'11 8')
    tag=lambda q,n,col:f'<circle cx="{q[0]:.0f}" cy="{q[1]:.0f}" r="14" fill="{col}" stroke="#fff" stroke-width="2"/><text x="{q[0]:.0f}" y="{q[1]+6:.0f}" fill="#fff" font-size="18" font-weight="700" text-anchor="middle">{n}</text>'
    vec('canthus-cut1',[line(cut1,RED),tag((cut1[1][0]-18,cut1[1][1]),1,RED)],'Lateral canthotomy: from the lateral canthus to the bony rim'); vec('canthus-cut2',[line(cut2,BLUE),tag((cut2[0][0]-10,cut2[0][1]+18),2,BLUE)],'Inferior cantholysis: across the lower limb of the lateral canthal tendon')
    a=lambda s,x,y,p,anchor='start':[L((x,y),P(p)),T(x+(-6 if anchor=='end' else 6),y+5,s,a=anchor,z=17)]
    vec('canthus-names',a('Superior crus',190,110,(-44.8,-157,1518.2),'end')+a('Inferior crus',250,410,(-44.7,-157.2,1514.9),'end')+a('Lateral rim',106,330,(-51.5,-150,1511),'end')+a('Lower tarsal plate',420,470,(-37,-163.5,1509.6)),'Names around the lateral canthus')

def save_on_top(under,new,cam,name): # as layer(), but nothing hides the new tissue
    im=shoot(new,cam); m=shoot(flat_(new,1),cam,True).convert('L'); im.putalpha(m); save(im,name)

for f in sys.argv[3:] or ['fig_front','fig_floor','fig_canthus']: globals()[f]()
if os.path.exists(OUT+'/_.png'): os.remove(OUT+'/_.png')
