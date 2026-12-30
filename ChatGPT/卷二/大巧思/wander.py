"""离开牧群。羊蹄着地时相对地面静止，镜头沿篱笆跟到荒野。"""
from .draw import *


def foot(side,far,step,run):
    # 一个步周期前半截踏实地面，后半截提足。前后腿的膝弯方向相反。
    phase=(step+.5*far+.56*(side<0))%1
    dx=(42-168*phase if phase<.5 else -42*cos((phase-.5)*2*pi))*run
    up=(30*sin((phase-.5)*2*pi) if phase>.5 else 0)*run
    knee=dx*.34+side*(13+.34*up)
    color='#795949' if far else '#b2825a'
    leg=f'M0 0Q{side*21} 34 {knee} {59-up*.58}L{dx} {108-up}'
    return g([line(leg,'#533e38',24),line(leg,color,19),
              g(path('M-10 -5L6 -7Q22 -1 22 10H-10Z','#352a32'),dx,107-up)],
             side*85+far*24*side*-1,29)


def fleece():
    rng=Random(87)
    lobes=[]
    for j in range(21):
        theta=j*pi*2/21
        x=125*cos(theta);y=70*sin(theta)
        lobes.append((x,y,rng.uniform(28,46)))
    layers=[]
    for col,edge in (('#62493e',3),('#f5daa3',0)):
        for x,y,r in lobes:
            layers.append(oval(x,y,r+edge,r+edge,col))
        layers.append(oval(0,0,144,81,col))
    layers.append(oval(-10,-5,150,101,ref('fleece')))
    for x,y,r in lobes:
        layers.append(g(line('M-19 0Q-7 15 8 10Q23 4 13 -8Q3 -14 1 -3',
                             '#a47555',2.7,.45),x,y,24+17*sin(x),r/35))
    for j in range(21):
        x=rng.uniform(-108,102);y=rng.uniform(-58,54)
        layers.append(g(line('M-9 2Q-8 -15 8 -13Q26 -11 17 -1Q10 7 5 -1','#e5b679',3,.61),
                        x,y,rng.uniform(-69,109)))
    return ''.join(layers)


FLEECE=fleece()


def head(t,drop,stride):
    p=[g(path('M-15 -27Q23 -97 62 -78Q74 -52 14 -27Z','#b8885f','#5c463f',3),angle=26*drop),
       path('M-51 19Q-81 -55 -12 -71Q30 -80 51 -42L86 21Q99 55 55 66Q14 71 -24 46Z',
            ref('face'),'#664533',3),
       path('M43 43Q54 29 83 22Q111 48 65 60Q51 60 43 43Z','#583e3a'),
       oval(68,38,7,4,'#251f2b',1,-14),oval(86,36,5,4,'#251f2b'),
       line('M75 50Q72 61 54 58','#2e2830',2.8),
       oval(16,-15,12,12*(1-.74*drop),'#282231'),oval(19,-19,4,4,'#fff0ce',1-drop),
       line('M-1 -30Q11 -43 25 -36','#654337',4),
       g([path('M0 1Q-43 -23 -89 -5Q-99 20 -72 23Q-19 32 0 1Z','#c99968','#684333',3),
          path('M-7 6Q-52 -4 -79 3Q-71 23 -7 6Z','#995645')],-25,-19,
         -8-46*drop+5*sin(t*4.1)+5*stride)]
    for x,y,r in ((-45,-54,25),(-25,-70,25),(-1,-73,21),(19,-59,20)):
        p.append(oval(x,y,r,r,'#ffebc0'))
        p.append(line(f'M{x-9} {y}q3 -10 13 -4t0 9','#cc9665',2.7,.65))
    return g(p,151,-54+47*drop,3+26*drop+2*stride)


def sheep(t,distance,run,ache,drop,bell=True):
    step=distance/168
    stride=sin(step*2*pi)*run
    body=[g(path('M-1 0Q-61 4 -58 -52Q-20 -60 -1 0Z','#f4d9a9','#73523f',3),
            -133,-6,-18*stride-32*drop),FLEECE]
    if ache>0:
        for j,(x,y,z) in enumerate(((-89,-30,.79),(26,42,.55),(-23,-7,1.07),(83,21,.41),(-63,48,.65))):
            a=at(ache,j*.1,.6)
            body.append(g([path('M-31 4Q-38 -23 -21 -20Q-9 -37 3 -23Q24 -33 24 -11'
                                'Q46 6 26 15Q13 34 1 22Q-17 36 -21 16Z','#b28c6d'),
                           path('M-21 0Q-8 -26 9 -13Q26 -7 19 9Q6 21 -9 15Z','#8a6453'),
                           line('M-19 10L-8 1M-8 11L10 -6M3 12L17 1','#e7c389',2.8)],
                          x,y,19*j,z*a,a))
    if bell:
        body.extend([line('M96 -88Q64 36 166 31','#85312d',18),
                     line('M91 -77Q74 30 166 31','#efb452',2.7),
                     g([oval(0,35,6,11,'#412d30'),
                        path('M-3 0Q-14 1 -14 18L-22 34H22L14 18Q12 1 3 0Z',
                             ref('brass'),'#78462f',3),line('M-10 17L-13 28','#fff3a2',3)],
                       130,29,-18*stride-6*sin(t*3.4))])
    body.append(head(t,drop,stride))
    legs=[foot(s,f,step,run) for f in [1,0] for s in [-1,1]]
    return ''.join(legs)+g(body,0,-6*stride**2+2*sin(t*2.9)+6*drop)


@lru_cache(1)
def fence():
    p=[]
    for v in (438,532):
        p.extend([rect(-217,v,1550,42,ref('wood'),6),line(f'M-218 {v+4}H1331','#ffe7a0',3,.66)])
    for j in range(7):
        x=-71+j*226
        p.append(g([path('M-30 0L-22 -224L4 -269L28 -247L34 -5Z',ref('wood'),'#533530',3),
                    line('M0 -250L-5 -164L9 -179L3 -58','#f4ba77',3,.57),
                    oval(0,-165,6,6,'#493435'),oval(0,-64,6,6,'#493435')],x,614,3*sin(j*8)))
    cane='M-13 0L18 -372C18 -485 151 -461 130 -408Q116 -375 93 -396'
    p.append(g([line(cane,'#432c2c',29),line(cane,'#995839',23),line(cane,'#f7b268',5),
                line('M7 -298L20 -373','#4e3030',23),
                ''.join(line(f'M{16-i*1.75} {-361+i*11}l10 4','#f5cb86',3) for i in range(6))],367,612,-4))
    return ''.join(p)


@lru_cache(1)
def ground():
    p=[rect(-520,473,4415,696,ref('earth'))]
    rng=Random(386)
    for j in range(223):
        x=rng.randrange(-170,3380);y=rng.randrange(474,802)
        s=rng.uniform(.6,1.3)
        p.append(g(path('M-22 1L-37 -21L-5 -8L-19 -39L0 -18L16 -48L7 -9L25 -23L14 2Z',
                        '#687349' if x<1650 else '#5f5745',alpha=.68),x,y,scale=s))
    return ''.join(p)


@lru_cache(1)
def thorns():
    rng=Random(641)
    p=[]
    for j in range(32):
        x=rng.uniform(1706,3629)
        y=rng.uniform(784,1034) if x<2650 else rng.uniform(632,902)
        s=1 if j%2 else -1
        p.append(g([line('M0 0L22 -74L8 -118L30 -143L18 -201M16 -56L-39 -92L-26 -136'
                         'M14 -101L72 -128L74 -180','#282738',8),
                    path('M7 -115L-21 -126L7 -103M19 -79L53 -106L24 -69M22 -192L-2 -184L24 -175'
                         'M73 -149L102 -187L71 -163M-29 -123L-54 -147L-32 -108','#2d2937')],
                   x,y,rng.randint(-14,22),s,sy=rng.uniform(.51,1.13)))
    return ''.join(p)


def paint(lib,t,d,m):
    defs=[gradient('sun',['#5c919c','#f0d092','#eaa463']),
          gradient('storm',['#182339','#475771','#acaaa0']),
          gradient('earth',['#9e9d5b','#b5a757','#927244','#615545','#4f433f'],horizontal=True),
          gradient('wood',['#664535','#a66c44','#683c36'],horizontal=True),
          gradient('fleece',['#fff6d8','#fff3be','#e9bb79'],True),gradient('face',['#ffebb0','#d6965e']),
          gradient('brass',['#ffaa39','#fff9ad','#b76031'],horizontal=True)]
    walk=at(t,m['sheep']-.39,m['hurt']-m['sheep']+.64)
    distance=1545*walk
    run=pulse(t,m['sheep']-.39,m['hurt']+.25,.91)
    cold=at(t,m['group']-.43,m['hurt']-m['group']+.52)
    ache=at(t,m['stain'],m['ill']-m['stain']+.27)
    drop=at(t,m['hurt']-1.1,m['ill']-m['hurt']+1.16)
    focus=at(t,m['stain'],m['field']-m['stain']+.66)
    sky=[rect(-360,-260,2440,1430,ref('sun')),oval(469,259,80,80,'#ffecb2'),
         oval(469,259,421,414,ref('aura')),rect(-360,-260,2440,1430,ref('storm'),alpha=cold)]
    for j in range(13):
        sky.append(oval(301*j-68*t,129+68*sin(j),303,79,'#38435a',cold*.54))
    for j in range(3):
        sky.append(ridge(851+j,-310-distance*(.06+.11*j),317+79*j,3740,170-j*28,
                         ['#74827d','#566a60','#536049'][j],148))
    sky.append(rect(-360,-250,2440,1400,'#192843',alpha=.33*cold))
    p=[ground(),fence()]
    for j,(x,y,z) in enumerate(((418,457,.62),(665,432,.53),(229,471,.76),(557,508,.71),(86,535,.93))):
        p.append(oval(x,y+145*z,160*z,17*z,'#3b332b',.37))
        p.append(g(sheep(t+j,0,0,0,.5+.44*cos(t*.82+j),False),x,y,scale=z))
    p.append(rect(-216,465,3794,542,'#11223e',alpha=.39*cold))
    x=808+distance;y=487
    p.extend([oval(x,y+148,199,23,'#302739',.51),
              g(sheep(t,distance,run,ache,drop),x,y),thorns()])
    z=1.05+.51*focus
    dx=800-z*(708+distance+121*walk)
    dy=448-z*(446+34*focus)
    q=[g(sky,800-800*z,dy,scale=z),g(p,dx,dy,scale=z)]
    for j in range(67):
        f=(t*(.67+.04*sin(j))+.618*j)%1
        q.append(line(f'M{1722-1840*f} {11*j+125*f}l-51 8','#c2d4e2',2.4,cold*.38*sin(f*pi)))
    return canvas(lib,defs,q)
