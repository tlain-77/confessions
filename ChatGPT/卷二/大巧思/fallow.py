"""远处的荒山，脚下的心田。镜头逐渐俯视田埂，沟里的水退去，裂缝从渠底伸向禾苗。"""
from .draw import *


SHAPE=('M0 289C-51 232 -256 124 -321 -16C-419 -211 -183 -321 -46 -203'
       'Q-14 -177 0 -152Q19 -188 53 -207C202 -300 398 -202 319 -15'
       'C267 97 78 239 0 289Z')


@lru_cache(1)
def ridges():
    p=[rect(-166,-101,1921,990,ref('sky')),
       oval(1034,215,395,335,ref('aura')),oval(1034,215,69,69,'#fff4c1'),
       path('M-60 259L78 212L145 227L273 156L464 299L538 241L582 251L740 194L893 279L1030 218L1103 257L1279 184L1417 243L1503 212L1669 289V621H-60Z','#d48a60'),
       path('M-40 306L114 269L232 182L302 210L267 240L279 257L437 319L573 264L621 276L738 194L701 261L769 246L809 292L935 312L1008 270L1111 291L1308 234L1357 238L1486 205L1690 224V641H-49Z','#ac6650'),
       path('M-40 261L92 317L240 290L352 351L679 273L840 340L1011 298L1062 325L1126 302L1178 319L1350 269L1445 286L1675 272V617H-68Z','#74434a'),
       path('M-25 339Q330 382 600 346T1123 357T1690 292V710H-19Z',ref('dust'))]
    rng=Random(331)
    for i in range(22):
        x=25+i*76;y=352+13*sin(x/119)
        p.extend([rect(x,y-29,42,29,'#99543f'),rect(x+4,y-26,22,25,'#d48c5e'),
                  path(f'M{x-2} {y-27}l19 -10h18l12 12Z','#814339'),
                  rect(x+18,y-15,6,12,'#522938')])
    for i in range(47):
        x=rng.randrange(-60,1660);y=rng.randrange(367,483)
        p.append(line(f'M{x} {y}h{rng.randint(24,160)}','#edb879',rng.uniform(1,3.2),.6))
    return ''.join(p)


@lru_cache(1)
def tree():
    p=[path('M-45 1Q-16 -8 -12 -42L-25 -122L-61 -171L-85 -174L-124 -211L-78 -183L-57 -181L-81 -223L-78 -232L-44 -178L-11 -149L8 -223L-3 -278L15 -244L27 -266L15 -211L3 -139L47 -183L52 -212L76 -237L59 -200L58 -177L113 -209L97 -187L73 -170L124 -173L54 -157L13 -112L20 -27L41 -2L20 -4L4 2Z',ref('bark')),
       line('M-18 -101L-16 -129L-44 -172M-7 -123L11 -221M-4 -14L5 -48L-2 -105L43 -161M-31 -8L-6 -23','#e5a665',3,.64),
       line('M-50 -186L-43 -206L-48 -219M-69 -205L-96 -210M64 -166L85 -150L98 -146M94 -197L101 -222M0 -93L-40 -132L-46 -148','#512e31',4)]
    return ''.join(p)


@lru_cache(1)
def terraces():
    p=[rect(-1945,-2060,3940,4270,ref('plain'))]
    rng=Random(842)
    for j in range(-7,8):
        for side in (-1,1):
            y=j*180
            x=50+rng.randint(0,68)
            for k in range(3):
                w=rng.randint(228,496)
                plot=[path(f'M{x} {y}l{w} 21l25 151l{-w} -19Z',
                           rng.choice(['#8c4838','#bb774a','#8d4f3c','#dd9555','#a05f3e']),alpha=.83)]
                for i in range(7):
                    plot.append(line(f'M{x+19+i*3} {y+i*18+14}l{w-26} 22','#4f2831',3,.22))
                p.append(g(plot,scale=side,sy=1))
                x+=w+11
    for j in range(335):
        p.append(oval(rng.uniform(-1232,1178),rng.uniform(-616,610),rng.uniform(1,15),
                      rng.uniform(.9,4.7),rng.choice(['#632e27','#e7aa69']),.45))
    p.extend([path('M-1040 607Q-363 448 -523 138T-485 -811','#db9555','#572d2e',6,.83),
              line('M-1040 607Q-362 448 -523 138T-485 -811','#eaa559',30,.8),
              line('M906 761Q857 493 612 333T579 -711','#643630',42,.62),
              line('M908 755Q857 486 614 334T575 -702','#dc8d52',32)])
    return ''.join(p)


@lru_cache(1)
def bed():
    p=[g(path(SHAPE,'#593331'),17,19),path(SHAPE,'#8f4931','#42252d',10),
       g(path(SHAPE,'#d08c46','#f3b85b',6),-1,-7,scale=.99),
       g(path(SHAPE,ref('soil'),'#723721',5),-2,-6,scale=.93)]
    rng=Random(617)
    p.append('<g clip-path="url(#plot)">')
    for i in range(16):
        y=i*36-247
        p.extend([line(f'M-362 {y}Q-173 {y+30} -37 {y+2}T362 {y+31}','#693522',9,.45),
                  line(f'M-362 {y-2}Q-173 {y+26} -37 {y}T362 {y+27}','#ffc06e',4,.62)])
    for j in range(152):
        p.append(oval(rng.uniform(-331,330),rng.uniform(-250,239),
                      rng.uniform(1,7),rng.uniform(1.1,2.9),rng.choice(['#57302c','#ffd67f']),.39))
    p.append('</g>')
    return ''.join(p)


def blade(t,x,y,h,side,dry):
    bend=side*h*(.29+.42*dry)+2.1*sin(t*1.3+x)
    tip=h*(-.72+.77*dry)
    return path(f'M0 0Q{bend*.21} {-h*1.35+h*dry*.76} {bend*1.23} {tip}Q{bend*.8} {-h*.63+h*dry*.73} 0 0Z',
                '#71834c' if side==1 else '#99a74c')


def crops(t,dry):
    rng=Random(18)
    p=['<g clip-path="url(#plot)">']
    for j in range(10):
        y=-185+j*41
        for i in range(-4,5):
            x=i*61+13*sin(y/12)
            if abs(x)<30 or abs(y+81)<14:continue
            h=rng.uniform(32,59)
            w=at(dry,abs(y+80)*.00091,.56)
            seedling=[oval(8,0,h*.41,5,'#603124',.48,5),
                      blade(t,x,y,h,-1,w),blade(t,x,y,h,1,w),
                      line(f'M0 0Q-2 {-h*.8} {w*h*.57} {-h+h*w*.77}','#e9bf60',2.1)]
            p.append(g(seedling,x,y,scale=1,sy=1-.51*w))
    p.extend([path(SHAPE,'#b57340',alpha=dry*.67),'</g>'])
    return ''.join(p)


STREAMS=['M-93 1092C24 696 -120 614 0 288Q-33 199 3 125Q28 76 1 14Q-12 -31 0 -95',
         'M0 -95Q-87 -117 -165 -80T-308 -89','M0 -95Q124 -113 171 -81T295 -89',
         'M-1 126Q-71 119 -121 80T-241 3','M7 114Q141 77 157 40T244 -6']


def canal(t,dry):
    p=[]
    for i,d in enumerate(STREAMS):
        width=37 if not i else 15
        p.extend([line(d,'#743823',width+11),line(d,'#bf743d',width+5)])
    for i,d in enumerate(STREAMS):
        width=34 if not i else 11
        pull=at(dry,.43 if not i else 0,.57 if not i else .62)
        if pull>=1:continue
        length=1230 if not i else 343
        p.append(f'<path d="{d}" fill="none" stroke="#3e8191" stroke-width="{width}" stroke-dasharray="{(1-pull)*length:.2f} 2100"/>')
        p.append(f'<path d="{d}" fill="none" stroke="#b8d6b6" stroke-opacity=".64" stroke-width="{width*.42}" stroke-dasharray="{(1-pull)*length:.2f} 2100"/>')
    for i in range(13):
        v=(t*.2+i/13)%1
        y=215-v*229
        x=10*sin(y/37)
        p.append(oval(x,y,6.8,1.2,'#e5e8b2',sin(pi*v)*(1-dry)))
    return ''.join(p)


def fissures(dry):
    p=['<g clip-path="url(#plot)">']
    rng=Random(385)
    for i in range(17):
        x=rng.uniform(-29,30);y=rng.uniform(-149,175)
        side=(-1)**i
        base=at(dry,.06+i*.018,.63)
        for j in range(9):
            k=sat(base*9-j)
            dx=rng.uniform(17,56)*side
            dy=rng.uniform(-58,47)
            if k:
                p.append(path(f'M{x} {y+3}l{dx*k} {dy*k}L{x} {y-3}Z','#582e2b',alpha=base))
                p.append(line(f'M{x} {y}l{dx*k} {dy*k}','#4f2c26',2,base))
            x+=dx;y+=dy
    p.append('</g>')
    return ''.join(p)


def paint(lib,t,d,m):
    defs=[gradient('sky',['#533343','#dd7655','#ffca80']),
          gradient('dust',['#ca7750','#e49353','#804737']),
          gradient('plain',['#c98148','#8a4a37','#663235']),
          gradient('soil',['#bb7d48','#e09754','#b36b39'],True),
          gradient('bark',['#413136','#7c4631','#4d2c2a'],horizontal=True),
          '<clipPath id="plot"><path d="'+SHAPE+'" transform="translate(-2 -6) scale(.90)"/></clipPath>']
    near=at(t,m['go']-.85,m['turn']-m['go']+.76)
    rise=at(t,m['but']-.34,m['waste']-m['but']+.89)
    dry=at(t,m['part']-.48,m['field']-m['part']+.65)
    # 地平线先抬高，进而从画框消失。脚下的田从斜视变成俯视，近树向画外退出。
    z=1+.58*near-.39*rise
    h=.48+.14*near+.47*rise
    cx=790+82*near-42*rise
    cy=803-68*near-291*rise
    far=398-90*near-580*rise
    land=[terraces(),bed(),crops(t,dry),canal(t,dry),fissures(dry)]
    out=[g(ridges(),0,far-389),'<g clip-path="url(#land)">',g(land,cx,cy,scale=z,sy=h),'</g>']
    defs.append(f'<clipPath id="land"><rect x="0" width="1600" y="{far}" height="1340"/></clipPath>')
    for x,y,s in ((276,572,1.36),(1357,512,.91),(110,435,.28),(553,440,.29)):
        px=800+(x-800)*(1+.42*near+.75*rise)
        py=y-104*near-591*rise
        out.extend([oval(px-51,py,91*s,6*s,'#633431',.56),
                    g(tree(),px,py,3*sin(x),s*(1+.4*near),1-rise)])
    out.extend([oval(1048,199-434*rise,513,388,ref('aura'),.47*(1-rise)),
                mote(t,743,83,42,271,1578,587,.74,.78),
                rect(0,0,1600,183,ref('brow'))])
    return canvas(lib,defs,out)
