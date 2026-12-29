"""Draws images/quiz/midface-fractures/*.webp. Not part of the site or its checks; run it only to change a figure.
How to set it up, change a figure or start a new one: .claude/skills/quiz-guide/rendered-figures.md

    python3 tools/midface-figures.py <bodyparts3d dir> images/quiz/midface-fractures [fig_buttress fig_lefort fig_zmc]

Lines and bands are placed by hand: each waypoint is a point picked on a reference view (FR front, the others named below),
cast back onto the bone, so it keeps its place when a figure's camera changes. Bone is from BodyParts3D, unchanged in
shape; the left zygoma is tinted in one figure.
"""
import os
from bone_figures import *

SK=['frontal bone','parietal bone','temporal bone','sphenoid bone','ethmoid','nasal bone','maxilla','lacrimal bone','palatine bone','vomer','inferior nasal concha','mandible']
TEETH=[f'{a} secondary {n} tooth' for a in('upper','lower') for n in('incisor','canine','premolar','molar')]
ALL=SK+['zygomatic bone']+TEETH
S=trimesh.util.concatenate([fine(n,0) for n in ALL])
ZYG=(.86,.68,.45)
GREEN='#2f6e4a'

# reference views the waypoints were picked on: camera, target, half height in mm, picture width and height.
# A pick is a pixel of that view rendered at double size.
FR=((0,-600,1500),(0,0,1500),62,900,900)
def cam(az,foc,el=2):
    a,e=np.radians(az),np.radians(el); return tuple(np.add(foc,600*np.array([np.sin(a)*np.cos(e),-np.cos(a)*np.cos(e),np.sin(e)]))),foc
SIDE=(*cam(48,(22,-115,1492)),70,716,900) # the right panel of fig_lefort
BV=(*cam(23,(8,-130,1497)),82,640,600) # fig_buttress
ZV=(*cam(22,(42,-135,1500)),48,640,600) # fig_zmc
def U(view,x,y):
    pos,foc,sc,w,h=view; D=np.subtract(foc,pos).astype(float); D/=np.linalg.norm(D); X=np.cross(D,(0,0,1)); X/=np.linalg.norm(X); Y=np.cross(X,D); k=h/2/sc
    return hit(S,np.asarray(foc,float)+X*(x/2-w/2)/k+Y*(h/2-y/2)/k,D)
def way(view,pts):
    o=[]
    for x,y in pts:
        try: o.append(U(view,x,y))
        except ValueError: print("no bone at",x,y)
    return o
def mirror(pts): return [(1780-x,y) for x,y in pts] # the front view is centred near x = 890

def panel(az,foc,sc,w,h,el=2,A=None):
    pos,foc=cam(az,foc,el); u,P=shot(A or acts(ALL),pos,foc,sc,w,h); return u,P,pos,foc
def runs(pts,pos,foc,P,dx=0,dy=0,lift=.8):
    return [[(a+dx,b+dy) for a,b in (P(p) for p in r)] for r in trace(S,pts,pos,foc,step=.5,lift=lift)]
def lines(rr,c,w=3.5,dash='',halo=True,stub=5):
    rr=[r for r in rr if np.hypot(*np.subtract(r[0],r[-1]))>stub] # drop stubs left where a line dips behind an edge
    return ([poly(r,'#fff',w+2.5) for r in rr] if halo else [])+[poly(r,c,w,dash) for r in rr]
def chip(x,y,s,c,w): return f'<rect x="{x:.0f}" y="{y:.0f}" width="{w}" height="26" rx="5" fill="{c}"/><text x="{x+w/2:.0f}" y="{y+18.5:.0f}" fill="#fff" font-size="16" font-weight="700" text-anchor="middle">{s}</text>'

# ---------- buttresses ----------
MED=[(1150,1335),(1110,1240),(1105,1140),(1090,1010),(1060,900),(1040,750),(1030,620),(1020,520),(1018,440),(1022,370)]
LAT=[(1300,1340),(1360,1270),(1420,1190),(1470,1120),(1525,1020),(1555,950)]
BAR=[(205,390),(280,300),(390,250),(500,245),(630,290),(760,350),(890,370),(1020,350),(1150,290),(1280,245),(1390,250),(1500,300),(1575,390)]
RIM=[(1085,830),(1170,860),(1260,890),(1350,920),(1430,925),(1500,920),(1555,930)]
ARCB=[(812,606),(880,585),(945,566),(1005,556),(1040,540),(1075,518)] # BV
ALV=[(1310,1330),(1200,1310),(1100,1320),(1000,1315),(895,1325),(780,1315),(680,1320),(580,1310),(470,1330)]
def fig_buttress():
    W,H=640,600
    u,P,pos,foc=panel(23,(8,-130,1497),82,W,H)
    R=lambda pts:runs(pts,pos,foc,P,lift=2)
    vert=[R(way(FR,m)) for m in (MED,mirror(MED),LAT,mirror(LAT))]
    hor=[R(way(FR,BAR)),R(way(FR,RIM)),R(way(BV,ARCB)),R(way(FR,mirror(RIM))),R(way(FR,ALV))]
    band=lambda rr,c:f'<g opacity=".55">'+''.join(poly(r,c,13) for s in rr for r in s)+'</g>'
    o=[band(hor,GREEN),band(vert,BLUE)]
    def at(view,x,y): return P(U(view,x,y))
    o+=[chip(12,12,'Vertical buttresses',BLUE,170),chip(12,44,'Horizontal buttresses',GREEN,188)]
    o+=[T(628,34,'Frontal bar',GREEN,'end',17),L((575,42),at(FR,1390,250),GREEN)]
    o+=[T(12,506,'Medial',BLUE,z=17),T(12,526,'(nasomaxillary)',BLUE,z=15),L((95,498),at(FR,*mirror(MED)[3]),BLUE)]
    o+=[T(628,506,'Lateral',BLUE,'end',17),T(628,526,'(zygomaticomaxillary)',BLUE,'end'),L((540,488),at(FR,1440,1165),BLUE)]
    o+=[T(628,262,'Arch',GREEN,'end',17),L((600,270),at(BV,1005,556),GREEN)]
    o+=[T(12,566,'Maxillary alveolus and palate',GREEN,z=16),L((200,550),at(FR,780,1315),GREEN)]
    o+=[T(628,588,'Posterior (pterygomaxillary): hidden from the front','#555','end',15,500)]
    svg('buttresses',W,H,[(0,0,W,H,u)],o)

# ---------- Le Fort ----------
# front view (FR)
LF1F=[(1045,1150),(1120,1165),(1200,1185),(1290,1195),(1370,1205)]
SEPT=[(878,1140),(902,1140)]
LF2=[(890,462),(960,468),(1040,478),(1095,540),(1120,640),(1150,730),(1210,800),(1255,880),(1285,950),(1330,1035),(1370,1100),(1430,1140),(1495,1140)]
LF3=[(890,425),(980,420),(1070,425),(1110,500),(1130,600),(1170,690),(1260,740),(1340,735),(1400,690),(1445,630),(1465,530),(1500,470),(1550,430),(1600,400)]
# turned view (SIDE)
S1=[(60,1095),(200,1122),(300,1125),(400,1115),(500,1105),(575,1108)]
S2=[(8,428),(110,437),(175,485),(230,560),(270,660),(280,750),(300,840),(330,900),(370,965),(420,1010),(480,1040),(560,1075)]
S3=[(8,405),(130,415),(240,465),(340,535),(420,610),(470,680),(540,715)]
S3FZ=[(570,385),(610,375),(665,372)]
S3A=[(905,735),(915,800),(925,860)]
def fig_lefort():
    W,H=640,500; pw=318
    u1,P1,p1,f1=panel(0,(0,-130,1492),70,pw,400)
    u2,P2,p2,f2=panel(48,(22,-115,1492),70,pw,400)
    C=[(BLUE,''),(RED,''),(INK,'9 5')]
    im=[(0,44,pw,400,u1),(322,44,pw,400,u2)]; o=[]
    R1=lambda pts:runs(way(FR,pts),p1,f1,P1,0,44)
    sets1=[[R1(LF1F),R1(mirror(LF1F))],[R1(LF2),R1(mirror(LF2))],[R1(LF3),R1(mirror(LF3))]]
    R2=lambda pts:runs(way(SIDE,pts),p2,f2,P2,322,44,lift=1.5)
    sets2=[[R2(S1)],[R2(S2)],[R2(S3),R2(S3FZ),R2(S3A)]]
    for i in (0,1,2):
        c,d=C[i]
        for rr in sets1[i]+sets2[i]: o+=lines(rr,c,3.6,d)
    o+=lines(R1(SEPT),BLUE,3.6,stub=0)
    o+=[T(pw/2,28,'Front',a='middle',z=18),T(322+pw/2,28,'Turned to the left side',a='middle',z=18),f'<path d="M320 8V448" stroke="#bbb" stroke-width="1"/>']
    for x,n,i in ((40,'Le Fort I',0),(250,'Le Fort II',1),(460,'Le Fort III',2)):
        c,d=C[i]; o+=[poly([(x,476),(x+46,476)],c,4.5,d),T(x+56,482,n,c,z=18,b=700)]
    A=lambda P,dx,view,x,y:tuple(np.add(P(U(view,x,y)),(dx,44)))
    for P,dx,pts in ((P1,0,[(FR,1200,1185),(FR,1285,950),(FR,1600,400)]),(P2,322,[(SIDE,400,1115),(SIDE,330,900),(SIDE,915,800)])):
        for (v,x,y),n,(c,d),off in zip(pts,('I','II','III'),C,((34,30),(36,8),(-4,-34)) if dx==0 else ((24,34),(46,4),(10,-34))):
            a=A(P,dx,v,x,y); q=(a[0]+off[0],a[1]+off[1]); o+=[L(q,a,c),f'<circle cx="{q[0]:.0f}" cy="{q[1]:.0f}" r="14" fill="#fff" stroke="{c}" stroke-width="2.5"/>',f'<text x="{q[0]:.0f}" y="{q[1]+5.5:.0f}" fill="{c}" font-size="16" font-weight="800" text-anchor="middle">{n}</text>']
    svg('le-fort',W,H,im,o)

# ---------- ZMC ----------
# picked on ZV
FZ=[(603,215),(625,182),(655,166),(688,182)]
SZ=[(603,212),(615,228),(575,295),(558,380),(532,425)]
FLOOR=[(462,562),(430,575),(395,600),(362,630)]
FACE=[(362,630),(372,685),(420,745),(478,797),(508,822),(538,850)]
ARCH=[(852,525),(868,580),(872,645)]
def zmc_scene():
    A=acts(SK+TEETH+['right zygomatic bone']); A.append(actor(smooth(load('left zygomatic bone')),ZYG)); return A
def fig_zmc():
    W,H=640,600
    u,P,pos,foc=panel(22,(42,-135,1500),48,W,H,A=zmc_scene())
    R=lambda pts:runs(pts,pos,foc,P,lift=2)
    o=[]
    for rr in (R(way(ZV,FZ)),R(way(ZV,SZ)),R(way(ZV,FLOOR+FACE)),R(way(ZV,ARCH))): o+=lines(rr,RED,4)
    at=lambda x,y:P(U(ZV,x,y))
    def num(n,q,a): return [L(q,a),f'<circle cx="{q[0]:.0f}" cy="{q[1]:.0f}" r="17" fill="{INK}" stroke="#fff" stroke-width="2.5"/>',f'<text x="{q[0]:.0f}" y="{q[1]+6.5:.0f}" fill="#fff" font-size="19" font-weight="800" text-anchor="middle">{n}</text>']
    o+=num(1,(470,520),at(505,820))+num(2,(560,60),at(640,172))+num(3,(130,440),at(366,640))+num(4,(590,400),at(868,585))
    o+=[T(12,30,'Check alignment here',z=18),T(12,52,'(sphenozygomatic suture)',z=16,b=500),L((214,40),at(565,335))]
    o+=[T(12,552,'1  Zygomaticomaxillary buttress',z=16),T(12,576,'2  Frontozygomatic suture',z=16),T(360,552,'3  Infraorbital rim',z=16),T(360,576,'4  Zygomatic arch',z=16)]
    svg('zmc',W,H,[(0,0,W,H,u)],o)

for f in sys.argv[3:] or ['fig_buttress','fig_lefort','fig_zmc']: globals()[f]()
os.remove(OUT+'/_.png')
