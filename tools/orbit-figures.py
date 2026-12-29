"""Draws images/quiz/orbit-noe-trauma/*.webp. Not part of the site or its checks; run it only to change a figure.
Set-up and method: .claude/skills/quiz-guide/rendered-figures.md

    python3 tools/orbit-figures.py <bodyparts3d dir> images/quiz/orbit-noe-trauma [fig_bones fig_medial fig_noe]

Coordinates are BodyParts3D millimetres: x to the patient's left, y back, z up. The bone is unchanged apart from a
cut through the orbit (fig_medial). The distance marks, fracture lines and canthal tendon are drawn by hand (schematic).
"""
from bone_figures import *

TINT={'frontal':(.62,.74,.90),'lacrimal':(.95,.55,.75),'ethmoid':(.97,.82,.45),'maxilla':(.66,.84,.62),
      'palatine':(.45,.8,.8),'zygomatic':(.93,.66,.48),'sphenoid':(.76,.66,.86)}
TEETH=[f'upper secondary {n} tooth' for n in ('incisor','canine','premolar','molar')]

def fig_bones(): # patient's right orbit, from in front, above and lateral
    seven={'frontal bone':'frontal','right lacrimal bone':'lacrimal','ethmoid':'ethmoid','right maxilla':'maxilla',
           'right palatine bone':'palatine','right zygomatic bone':'zygomatic','sphenoid bone':'sphenoid'}
    plain=['parietal bone','temporal bone','nasal bone','vomer','inferior nasal concha','mandible','left maxilla',
           'left zygomatic bone','left lacrimal bone','left palatine bone']+TEETH
    A=acts(plain)+[actor(smooth(load(n)),TINT[k]) for n,k in seven.items()]
    u,P=shot(A,(-330,-600,1620),(-28,-140,1514),40,640,520)
    o=[T(x,y,s,a='middle',z=20,b=700) for x,y,s in ((150,150,'Sphenoid'),(400,62,'Frontal'),(378,238,'Ethmoid'),
       (464,296,'Lacrimal'),(392,402,'Maxilla'),(212,372,'Zygomatic'))]
    o+=[L((306,532),(311,277)),T(320,549,'Palatine (small, far back on the floor)',a='middle',z=19,b=700)]
    svg('orbital-bones',640,560,[(0,0,640,520,u)],o)

def fig_medial(): # left orbit, cut front to back at x=19 and seen from the side, front of the face to the left
    parts={'frontal bone':TINT['frontal'],'left lacrimal bone':TINT['lacrimal'],'ethmoid':TINT['ethmoid'],
           'left maxilla':TINT['maxilla'],'left palatine bone':TINT['palatine'],'sphenoid bone':TINT['sphenoid'],'left nasal bone':BONE}
    A=[a for n,c in parts.items() for a in capped(gm(fine(n,1)),19,c,CUT)]
    pl=vtk.vtkPlane(); pl.SetOrigin(0,-124,0); pl.SetNormal(0,1,0); c=vtk.vtkClipPolyData(); c.SetInputData(smooth(load('left optic nerve'))); c.SetClipFunction(pl); c.Update()
    A.append(actor(c.GetOutput(),NERVE))
    Y0,ZC,ZS=-165,1515,1525 # anterior lacrimal crest (y, z) and the level of the frontoethmoid suture
    W,H,TOP=640,420,90
    u,P0=shot(A,(600,-147,1521),(0,-147,1521),31*H/480,W,H)
    P=lambda y,z: (P0((19,y,z))[0],P0((19,y,z))[1]+TOP)
    pts=[P(Y0+d,ZS) for d in (0,24,36,42)]; crest=P(Y0,ZC)
    o=[poly([pts[0],pts[-1]],BLUE,4),poly([pts[0],crest],BLUE,3,'4 4')]
    o+=[f'<path d="M{x:.1f} {y-9:.1f}v18" stroke="{BLUE}" stroke-width="3"/>' for x,y in pts]
    o+=[f'<circle cx="{crest[0]:.1f}" cy="{crest[1]:.1f}" r="5" fill="{BLUE}" stroke="#fff" stroke-width="1.5"/>']
    for (x,y),ty,s in zip(pts[1:],(82,54,26),('24 mm: anterior ethmoidal artery','36 mm: posterior ethmoidal artery','42 mm: optic nerve')):
        o+=[L((x,ty+6),(x,y-9),BLUE),T(x+8,ty,s,BLUE,'end',17)]
    o+=[T(230,TOP+122,'Frontal',a='middle',z=18),T(370,TOP+240,'Ethmoid',a='middle',z=18),T(234,TOP+270,'Lacrimal',a='middle',z=18),T(560,TOP+300,'Cut bone',a='middle',z=17,b=500)]
    o+=[L((crest[0]-12,TOP+H+8),crest,BLUE),T(12,TOP+H+28,'0 mm: anterior lacrimal crest',BLUE,z=17)]
    o+=[T(628,TOP+H+28,'Front of face: left',a='end',z=17,b=500)]
    svg('medial-wall',W,TOP+H+40,[(0,TOP,W,H,u)],o)

def fig_noe(): # one close front view, three overlays, on the patient's right (viewer's left)
    names_=['frontal bone','nasal bone','maxilla','lacrimal bone','ethmoid','sphenoid bone','zygomatic bone','inferior nasal concha','vomer','palatine bone']
    tr=trimesh.util.concatenate([fine(n,1) for n in ('frontal bone','right nasal bone','right maxilla','right lacrimal bone')])
    W,H,TOP=208,270,38
    pos,foc=(-7,-600,1516),(-7,0,1516)
    u,P=shot(acts(names_),pos,foc,23,W,H)
    at=lambda x,z:P((x,-170,z))
    def line(way): # (x, z) points seen from the front; in this flat view each must have bone under it
        for x,z in way:
            if surf(tr,x,z) is None: raise ValueError(f'no bone under {x},{z}')
        return [at(x,z) for x,z in way]
    RIM=[(-6,1530.5),(-10,1530),(-13.3,1529),(-13.2,1522),(-13.4,1515),(-16,1509),(-18,1505),(-14,1502),(-9.5,1502.5),(-8,1508),(-6.2,1516),(-5.5,1524),(-6,1530.5)]
    OUTLINE=[RIM]
    II=OUTLINE+[[(-9.3,1530),(-10,1523)],[(-5.8,1521),(-10,1523),(-13.2,1522)],[(-10,1523),(-9,1515),(-9.6,1508),(-16,1508.5)],[(-9.6,1508),(-12,1502.3)],[(-7,1512),(-9,1515)]]
    III=II+[[(-13.4,1517),(-11,1514),(-9,1515)],[(-11,1514),(-12.5,1519),(-10,1523)],[(-11,1514),(-13,1511),(-13.8,1512)],[(-13,1511),(-9.6,1508)],[(-12.5,1519),(-13.2,1522)],[(-6.5,1527),(-9.5,1526),(-13,1526)]]
    TIED=[RIM[:-1],[(-10,1523),(-13.2,1522),(-13.4,1515),(-16,1508.5),(-9.6,1508),(-9,1515)]]
    im=[]; o=[]
    for i,(title,lines,cap) in enumerate((('Type I',OUTLINE,('one large piece','holds the tendon')),('Type II',II,('comminuted; tendon','on a fixable piece')),('Type III',III,('severe; tendon','off the bone')))):
        x0=4+i*212; off=lambda q:(q[0]+x0,q[1]+TOP); im.append((x0,TOP,W,H,u))
        if i<2: o.append(poly([off(at(*q)) for q in TIED[i]],'none',0,fill='rgba(27,79,148,.38)'))
        o+=[poly([off(q) for q in line(way)],RED,2.6) for way in lines]
        a=off(at(-12,1515) if i<2 else at(-18.5,1514.3)); b=off(at(-24,1515))
        o+=[poly([a,b],INK,10),poly([a,b],'#f4f1ea',7)]
        o.append(T(x0+W/2,26,title,a='middle',z=22,b=700))
        o+=[T(x0+W/2,TOP+H+22+20*k,s,a='middle',z=17,b=500) for k,s in enumerate(cap)]
        if i==0: q=off(at(-21,1515)); o+=[L((x0+40,TOP+H-22),q),T(x0+6,TOP+H-6,'Canthal tendon',z=16)]
        if i==2: q=off(at(-16.3,1514.5)); o+=[L((q[0]-14,TOP+H-22),(q[0],q[1]+3)),T(q[0]-20,TOP+H-6,'Gap',a='middle',z=16)]
    svg('noe-types',640,TOP+H+52,im,o)

for f in sys.argv[3:] or ['fig_bones','fig_medial','fig_noe']: globals()[f]()
os.remove(OUT+'/_.png')
