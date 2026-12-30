"""从掌心看向窗外。球在夜里靠着窗下，到天亮时滚进草地。"""
from .draw import *
from .wool import lamp


@lru_cache(1)
def room():
    p=[rect(-180,-270,2220,1500,ref('room'))]
    rng=Random(28)
    for j in range(13):
        x=-146+j*176
        p.append(line(f'M{x} -120V774','#2e1d29',6))
        for k in range(5):
            u=x+rng.randrange(12,164)
            p.append(line(f'M{u} 0q-10 72 0 189t4 346','#dd975e',rng.uniform(1.2,4),.13))
    p.extend([rect(563,-28,1015,598,'#392730',22),rect(580,-19,978,552,'#765047',10),
              rect(601,-17,934,542,'#2e2532',7),rect(541,499,1060,43,ref('ledge'),9),
              rect(-120,586,742,423,'#3e2830'),rect(-144,577,765,49,ref('ledge'),10),
              line('M-70 611H590M560 532H1587','#e8a976',2.7,.65)])
    return ''.join(p)


def child(t,u):
    # 前后两侧的肘、膝交替摆动，衣摆压在髋关节之上。
    phase=u*pi*11
    a=sin(phase)
    limbs=[]
    for s in (-1,1):
        f=a*s
        leg=[line('M0 0V29','#3d3030',13),
             g(line('M0 0L-1 28L12 29','#433531',10)+line('M-3 28L13 29','#262534',10),
               0,26,17+45*max(0,f))]
        arm=line('M0 0V23','#573b32',9)+g(line('M0 0L19 9','#573b32',8),0,23,-35)
        limbs.append(g(leg,0,0,-5+52*f)+g(arm,10,-34,13-48*f))
        if s==-1:
            limbs.extend([path('M-17 9L-1 -38L22 -41L17 8Z','#b34e35','#74332a',2.3),
                          path('M-15 4Q2 -1 16 4L20 11H-21Z','#da7239'),
                          line('M6 -45L15 -41L23 -43M8 -58L4 -47','#604336',8),
                          oval(17,-60,16,17,'#744438'),
                          path('M2 -46Q-8 -43 0 -66Q9 -87 29 -77L41 -68L20 -66Z','#362938')])
    return g(limbs,643+698*u,378-10*a*a,scale=.86)


def garden(t,dawn,play):
    p=[rect(597,-161,949,690,ref('night')),rect(597,-161,949,690,ref('morning'),alpha=dawn),
       oval(907,238,44,44,'#fceeca',1-dawn),oval(907,238,205,189,ref('aura'),.75*(1-dawn)),
       oval(1289,337-113*dawn,54,54,'#ffefad',dawn),oval(1289,337-113*dawn,336,317,ref('aura'),dawn)]
    rng=Random(916)
    for j in range(42):
        p.append(oval(rng.randint(642,1489),rng.randint(51,267),2,2,'#ffdfb2',(.76+.23*sin(t+j))*(1-dawn)))
    p.extend([path('M575 315Q873 214 993 291T1594 261V537H560Z','#73847d'),
              path('M579 379Q979 276 1563 358V538H574Z',ref('leaf'))])
    for x in range(641,1551,62):
        p.append(g([line('M0 0V-55','#715746',7),
                    path('M-29 -26Q-50 -50 -30 -72Q-5 -162 21 -80Q57 -56 24 -24Z','#4c7151'),
                    oval(-12,-62,16,32,'#7c8d49',.74,20)],x,332+15*cos(.031*x),scale=rng.uniform(.34,.96)))
    for j in range(112):
        x=rng.randint(617,1514);y=rng.randint(356,508)
        p.append(line(f'M{x} {y}l-6 -7l5 5l6 -9','#f3d36b' if j%5 else '#674e3d',2,.57))
    bx=799+652*play
    h=26*abs(sin(play*6*pi))*(1-.6*play)
    p.extend([oval(bx,430,29,6,'#303535',.55),oval(643+698*play,430,67,8,'#303535',play*.46),
              g([oval(0,0,19,19,'#ae3b2c'),path('M-5 -18Q10 0 -4 18L5 18Q19 0 5 -18Z','#ffe391'),
                 oval(-7,-6,4,6,'#fec49a',.85,25)],bx,411-h,1120*play),
              child(t,play),rect(595,-100,970,667,'#102344',alpha=.89*(1-dawn)),
              rect(590,129,965,19,'#533635'),line('M590 149H1529','#be8559',3)])
    for x,s in ((611,1),(1530,-1)):
        p.append(g([path('M-22 -19H210Q183 175 77 317Q132 387 131 514H-22Z',ref('drape')),
                    line('M21 500L43 328L42 -6M93 -5Q87 228 64 277M147 -7Q101 250 68 292','#ffd895',3,.41),
                    path('M-4 300L82 309L75 335L-2 330Z','#e1ad5f'),
                    line('M71 330Q103 373 94 396','#ecc983',4),oval(94,396,7,15,'#db9843')],x,0,
                   1.1*sin(t*1.4),s*(1-.47*dawn),sy=1))
    return '<g clip-path="url(#garden)">'+''.join(p)+'</g>'


@lru_cache(1)
def bed():
    p=[path('M465 765Q479 562 895 514L1961 507V1075H458Z',ref('linen')),
       path('M920 526Q874 487 1022 450Q1192 396 1379 459L1655 435L1647 652L953 654Z',ref('pillow'),'#915b4b',4),
       line('M984 491Q1172 406 1376 486M955 521Q1041 496 1070 525M1396 484Q1442 459 1499 468','#fff0be',4,.68),
       path('M406 769Q415 602 620 576T946 553L1291 577Q1424 523 1942 576V986H427Z',ref('cover')),
       path('M489 636Q644 556 901 573L1469 603L1560 700Q732 590 489 695Z','#a64638'),
       line('M446 695Q623 582 1421 668M502 628Q684 528 1455 628','#ffc178',5)]
    for x in range(578,1398,57):
        y=599+.00015*(x-772)**2
        p.append(g(path('M-14 1L0 -14L15 1L0 15Z','#f2c170')+oval(0,0,4,4,'#a34539'),x,y))
    for x in (434,516,608,997,1139,1262,1380):
        p.append(path(f'M{x} 841q-24 -98 29 -175q-21 68 9 178Z','#202b39',alpha=.32))
    return ''.join(p)


def care(t,m):
    u=at(t,m['parent']+.15,m['night']-m['parent']+.1)
    v=at(t,m['mother'],m['stay']-m['mother'])
    y=541+3.6*sin(t*2.1)
    p=[oval(928,y+35,227,31,'#372538',.39),
       g([path('M324 -17L5 -32L-39 -48Q-60 -51 -52 -33L-36 -20L-92 -20Q-117 -10 -89 -4'
               'L-97 -3Q-119 9 -89 17Q-111 29 -79 33L-64 34Q-64 48 -38 45L107 42L342 64Z',
               ref('skin'),'#824538',3),
          line('M-92 -4L-53 -7M-88 16L-49 14M-68 32L-44 30','#a1543d',2),
          path('M66 -47Q106 7 79 55L441 88L454 -87Z',ref('pillow'),'#af7151',3),
          line('M96 -42Q129 2 99 53M106 -41Q139 2 109 53','#af7151',3)],888,y),
       g([path('M-682 104L-77 -27Q-34 -71 32 -69L132 -47Q156 -37 143 -22Q192 -3 155 10'
               'Q171 32 138 34Q138 53 117 52L50 39L-23 51L-644 263Z',ref('skin'),'#773d38',3),
          line('M149 -21L87 -41L56 -37M156 9L83 -14L65 -13M136 33L74 13M-51 -25L-96 2','#b06744',3),
          path('M-884 118L-183 -49Q-109 -5 -139 123L-736 392Z',ref('robe')),
          path('M-209 -41Q-151 -4 -174 129L-144 124Q-119 -7 -179 -48Z','#f0bd7e'),
          line('M-360 91Q-280 9 -202 12M-455 128L-289 98','#e69172',5,.6)],
         769-377*(1-u)+27*v,y-15-77*sin(u*pi)+6*v,4-5*v)]
    return ''.join(p)


def paint(lib,t,d,m):
    defs=[gradient('room',['#31243a','#754736','#533336']),gradient('ledge',['#d3935f','#93543d','#382436']),
          gradient('night',['#11203d','#34537b','#a59788']),gradient('morning',['#67949c','#f2d293','#fff4b8']),
          gradient('leaf',['#868d4e','#dac26a']),gradient('drape',['#3f444c','#975642','#744032'],horizontal=True),
          gradient('cover',['#739699','#386879','#243a50']),gradient('pillow',['#f5deb0','#d5a475','#73504c']),
          gradient('linen',['#f6b366','#603533']),gradient('robe',['#6c3136','#ac5649','#622936']),
          gradient('skin',['#ffe2aa','#dc915f','#a75441']),
          gradient('gold',['#6f372d','#e8974d','#ffca7e','#784432','#de9051'],horizontal=True),
          gradient('flame',['#ff7e36','#ffffce','#fdcf52']),
          gradient('glass',[('#91ccbe',.43),('#b3d2d0',.09),('#6caaa0',.48)],horizontal=True),
          '<clipPath id="garden"><rect x="608" y="0" width="923" height="500"/></clipPath>']
    close=at(t,m['night']-.36,m['stay']-m['night']+.83)
    dawn=at(t,m['hard']-.49,m['without']-m['hard']+2.3)
    pull=at(t,m['answer'],m['mercy']-m['answer']+.9)
    play=at(t,m['without']+.41,d-m['without']-.34)
    lux=1-at(t,m['well'],2.22)
    p=[room(),garden(t,dawn,play),g(lamp(t,lux,m['well']+2.24),72,182,scale=.62),bed(),
       g(care(t,m),alpha=1-at(t,m['well']+.72,2.18)),
       rect(-143,-194,2093,1390,'#10172d',alpha=.47-.39*dawn),
       oval(268,361,654,624,ref('aura'),lux*(.77+.05*cos(t*9))),
       oval(812,530,399,265,ref('aura'),.32*(1-dawn)),
       oval(992,461,1322,615,ref('aura'),.62*sin(pi*dawn)**4),
       mote(t,41,57,96,180,1454,641,1.28,.67)]
    z=1.16+.58*close-.29*pull+.26*play
    x=731+96*close+184*pull+155*play
    y=432+75*close-156*pull-28*play
    return canvas(lib,defs,[g(p,800-x*z,440-y*z,scale=z)])
