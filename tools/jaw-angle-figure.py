"""Draws images/quiz/facial-feminization/jaw-angle.webp. Not part of the site or its checks; run it only to change the figure.
How to set it up and change it: .claude/skills/quiz-guide/rendered-figures.md

    python3 tools/jaw-angle-figure.py <bodyparts3d dir> images/quiz/facial-feminization

Bone and teeth are BodyParts3D meshes (CC BY 4.0). The nerves, artery, masseter outline and cut are drawn by hand.
"""
from bone_figures import *
J=fine('mandible'); V=((600,-190,1452),(0,-134,1458),50); W,H=640,460
A=[act(J)]+[actor(smooth(load(f'left lower {n} tooth')),TOOTH) for n in ('central secondary incisor','lateral secondary incisor','secondary canine','first secondary premolar','second secondary premolar','first secondary molar','second secondary molar')]
u,P=shot(A,*V,W,H)
def curve(pts,n=60): # smooth line through picture points
    p=np.array(pts,float); t=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]
    from scipy.interpolate import PchipInterpolator as I
    s=np.linspace(0,t[-1],n); return np.c_[I(t,p[:,0])(s),I(t,p[:,1])(s)]
s3=lambda q:[P((40,y,z)) for y,z in q]
G='#8a6400'; o=[]
o.append(poly(curve(s3([(-129,1484),(-133,1462),(-133,1441),(-118,1444),(-103,1449),(-99,1460),(-96,1482)])),'#8a3d36',2,'3 4','#c9746b2e'))
cut=curve(s3([(-98.5,1467),(-103,1456),(-111,1448),(-123,1440.5)])); corner=s3([(-112,1444.5),(-103,1450.5),(-100,1455)])
o.append(f'<path d="M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in [*cut,*corner])+f'Z" fill="{RED}" fill-opacity=".22"/>'); o.append(poly(cut,RED,3.5))
o.append(poly(curve(s3([(-111,1475),(-117,1463),(-130,1450),(-145,1440),(-155,1434),(-159,1436.5)])),G,3.5,'6 5'))
o.append(poly(curve(s3([(-128,1420),(-134,1437),(-139,1450),(-149,1470)])),'#c22a22',6))
mm=curve(s3([(-90,1463),(-99,1446),(-114,1438),(-134,1438.5),(-148,1434),(-166,1430)])); o+=[poly(mm,'#fff',7),poly(mm,'#d9a300',4)]
Z=17
o+=[T(12,150,'Nerve canal',G,z=Z),L((108,152),s3([(-137,1445.2)])[0],G),T(12,58,'Facial artery','#c22a22',z=Z),L((120,60),s3([(-146,1464)])[0],'#c22a22')]
o+=[T(330,52,'Masseter','#8a3d36',z=Z),L((372,60),s3([(-121,1470)])[0],'#8a3d36'),T(628,300,'Bone removed',RED,'end',z=Z),L((560,284),s3([(-104,1452)])[0],RED)]
o+=[T(628,400,'Marginal mandibular branch',a='end',z=Z),L((470,382),s3([(-118,1437.6)])[0]),T(12,440,'Mental foramen',z=Z),L((90,422),s3([(-159,1436.5)])[0])]
svg('jaw-angle',W,H,[(0,0,W,H,u)],o)
os.remove(OUT+'/_.png')
