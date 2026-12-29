"""在牢墙上偷刻一只鸟。短暂的晴空里飞得再远，鸟喙仍会碰到那根铁栏。"""
from .draw import *


@lru_cache(1)
def shore():
    p=[path('M-150 534Q66 379 275 443T590 498Q731 419 864 462L1014 418L1101 462L1148 447L1242 476L1479 424L1710 452V614H-150Z','#b39281'),
       path('M-150 422L55 436L197 410L269 441L351 449L483 533L745 541L898 520L967 496L1101 538L1394 504L1460 449L1670 456V626H-150Z','#737b85'),
       rect(-85,542,1760,408,ref('sea')),
       path('M-40 520Q138 497 357 556L556 605L-40 699ZM1660 451Q1505 468 1361 559L1198 585L1660 733Z','#415265')]
    rng=Random(802)
    for j in range(68):
        x=rng.uniform(64,1497);y=rng.uniform(563,731)
        p.append(oval(x,y,rng.uniform(5,53),1.1,'#f9e3ba',rng.uniform(.22,.6)))
    for x,y,s in [(752,591,.86),(1287,609,1.38),(1012,564,.58)]:
        ship=[path('M-27 -2H25L17 4H-19Z','#764134'),line('M0 -4V-57','#906341',1.5),
              path('M-2 -53Q-18 -12 -23 -7L-2 -8ZM4 -43Q23 -21 21 -8H4Z','#fff5d4'),
              oval(-6,9,32,2,'#ffdeb0',.81)]
        p.append(g(ship,x,y,scale=s))
    return ''.join(p)


def open_air(t,light):
    p=[rect(-120,-150,1900,1150,ref('azure')),oval(1152,311,470,419,ref('aura')),
       oval(1152,311,63,63,'#fff6c8')]
    rng=Random(461)
    for j in range(13):
        x=rng.uniform(-60,1920)-13*t
        y=rng.uniform(83,416)
        p.append(g(path('M-178 0Q-89 -9 -58 -7Q-41 -32 10 -30Q37 -50 73 -27Q135 -39 147 -6L211 1Z','#fff2cd'),
                   x,y,1,rng.uniform(.35,1.22),.59))
    p.extend([shore(),rect(-50,-78,1710,1060,'#1c4463',alpha=.43*(1-light))])
    for i in range(5):
        x=150+132*i+27*t;y=273+62*sin(i*3.7)+15*cos(.61*t+i)
        q=-11*sin(i+t*4)
        p.append(line(f'M{x-16} {y+q}q8 -4 16 {-q}q8 {-9+q} 16 {q}','#323c51',2.7,.74))
    return ''.join(p)


ARCH='M786 674V432A282 282 0 0 1 1350 432V674Z'


@lru_cache(1)
def cell():
    rng=Random(102)
    blocks=[rect(-110,-101,1882,1120,ref('stone'))]
    for i in range(10):
        y=-60+i*115
        x=-290+rng.randint(-170,0)
        while x<1720:
            w=rng.randint(162,302)
            shape=f'M{x} {y+9}l7 -6h{w-22}l11 5v90l-8 12h{14-w}l-5 -10Z'
            blocks.extend([path(shape,rng.choice(['#938174','#65797c','#926555','#705648']),alpha=rng.uniform(.14,.31)),
                           line(f'M{x+7} {y+5}h{w-27}l12 5','#abc1c2',1.7,.18)])
            for k in range(5):
                a=x+rng.randint(10,w-30);b=y+rng.randint(17,96)
                blocks.append(line(f'M{a} {b}l{rng.uniform(4,26)} {-rng.random()*5}','#cccbad',rng.uniform(1,4),.13))
            x+=w
    blocks.extend([line('M126 62L165 142L133 199L189 248L174 306L204 381M189 248L224 226L241 238M603 752L570 669L617 601L613 539M570 669L535 647L528 605','#201e2a',4,.75),
                   line('M127 63L165 143L134 198M571 667L618 601','#819295',2,.69),
                   rect(-50,811,1730,311,'#211d27')])
    for j in range(3):
        for i in range(4):
            x=241+i*19+j*113
            blocks.append(line(f'M{x} {263+4*sin(i*9)}l{3-j*4} {57-3*sin(i)}','#b8b4a0',3,.4))
        blocks.append(line(f'M{228+j*113} 317l79 -51','#bfba9d',3,.52))
    # 拱券由独立石块围起来，镂空沿着同一条圆弧，外面的云可以连续穿过窗口。
    blocks.append(line('M755 665V432A313 313 0 0 1 1381 432V665','#222332',81))
    for i in range(15):
        a=-pi+i*pi/15+.005;b=a+pi/15-.01
        corners=[(1068+r*cos(c),432+r*sin(c)) for r,c in ((282,a),(351,a),(351,b),(282,b))]
        blocks.append(path(points(corners)+'Z',rng.choice(['#5f6264','#4f5764','#48515b']),'#222334',2))
        blocks.append(line(points(corners[:2]),'#98a6a4',2,.42))
    for side in (-1,1):
        for j in range(3):
            x=1068+side*315
            blocks.extend([rect(x-34,431+j*81,68,77,'#515767',5),rect(x-28,431+j*81,48,6,'#707b84',3)])
    p=['<g clip-path="url(#masonry)">',''.join(blocks),'</g>',
       line(ARCH,'#181f2a',23),line(ARCH,'#dcbd8c',3,.83),
       rect(677,663,780,85,ref('sill'),5),rect(683,665,766,14,'#c9c0a7',4),
       path('M789 423L751 655L-76 959V630Z',ref('shaft'),alpha=.33),
       path('M809 588L770 662L-28 862V821Z',ref('shaft'),alpha=.46)]
    return ''.join(p)


def grate(t,knock):
    a=max(0,t-knock)
    recoil=11*exp(-5*a)*sin(36*a)
    p=[]
    for x in (840,956,1072,1188,1304):
        y=432-sqrt(282**2-(x-1068)**2)
        s=recoil if x==1188 else 0
        # 上下入石的两端不动，中段受撞后短促弯曲。
        p.append(path(f'M{x-15} {y-8}Q{x-15+2*s} 431 {x-15} 668H{x+15}Q{x+15+2*s} 431 {x+15} {y-8}Z',ref('iron'),'#171421',2))
        for v in (y+14,639):
            p.extend([rect(x-20,v,40,21,ref('iron'),4),
                      line(f'M{x-17} {v+1}h31','#d29d69',2.7,.62)])
    p.extend([rect(778,506,582,21,ref('crossbar'),4),rect(780,506,578,3,'#a28c73')])
    for x in (840,956,1072,1188,1304):
        p.extend([rect(x-25,489,50,56,ref('iron'),4),oval(x,515,10,10,ref('peg'))])
    return ''.join(p)


def watchman(t,m):
    away=at(t,m['away']-.16,m['breaks']-m['away']+.53)
    x=260+128*at(t,m['cell']-1.7,2.7)-716*away
    p=[path('M-156 559L-108 189Q-81 110 -31 100L-29 69Q-73 58 -72 -16Q-55 -88 -2 -81Q45 -83 54 -27L80 1L65 7L63 35Q68 62 36 64L47 86Q118 106 120 195L162 559Z','#0b0b19'),
       line('M-21 149L158 208L186 172M188 -135L179 513','#0b0b19',28),
       path('M164 -109L188 -178L214 -109L187 -78Z','#0b0b19')]
    return g(p,x,335-13*sin(3.1*t),7,1.12,.65)


def chip(t,m):
    # 两道连续弧线。手中石片的尖端始终压在线的终点。
    u=sat((t-m['breaks'])/(m['scratch']-m['breaks']+.58))
    v=2*u-1
    x=455+149*v;y=481-178*abs(v)+76*v*v
    pts=[(455+149*s,481-178*abs(s)+76*s*s) for s in [i/38-1 for i in range(int(76*u)+1)]+[v]]
    scratch=[line(points(pts),'#241f29',11),line(points(pts),'#dad6b6',5)]
    hand=[path('M112 615L58 219L46 154L5 97Q-17 71 6 49L29 34L68 30Q97 36 104 62L107 134L208 555Z',ref('skin'),'#443037',3),
          path('M0 0L41 7L64 60L36 95L15 46Z','#a5a597','#342635',3),
          path('M0 0L28 10L40 29L13 32Z','#e2d3ac'),
          path('M23 76Q34 50 74 48Q95 48 90 59L53 74L44 101Z','#d69261'),
          path('M75 58Q103 26 85 15Q61 15 40 26L15 47Q10 66 27 64L57 45Z',ref('skin'),'#643932',2.6),
          line('M14 47L28 41L34 49L25 58M12 104L33 91M28 125L47 115M64 149L91 142','#794339',3),
          path('M16 225L137 185L304 604H44Z','#332938','#192235',5),
          line('M23 239L136 203M36 256L143 219','#7f6550',4)]
    reach=pulse(t,m['breaks']-.68,m['dream']+.1,.63)
    return ''.join([g(scratch,alpha=at(u,0,.03)),
                    g(hand,x+310*(1-reach),y+465*(1-reach),4*sin(12*t),1,reach)])


def bird(t):
    v=sin(t*9.7)
    tip=-35-84*v
    def wing(y,c,back):
        p=[path(f'M-47 -6C-75 {-32+y*.26} -109 {y*.8} -138 {y}Q-85 {y-4} -46 {y*.65}L-32 {y*.65+10}Q-12 {y*.67} 24 -17L-4 8Z',c,'#8a6860',1.6)]
        for i in range(5):
            p.append(line(f'M{-119+i*10} {y*(.91-.078*i)}L{-65+i*9} {y*(.79-.09*i)}',back,2,.63))
        return ''.join(p)
    return ''.join([g(wing(tip+27,'#d6bda1','#a78b78'),12,0,-5),
           path('M-68 -3L-124 -1L-144 15L-139 22L-117 25L-66 13Q-24 44 14 21L47 -5Q85 -5 77 -30Q68 -57 42 -38L24 -24L-19 -18Z',ref('dove'),'#9e8273',2),
           path('M76 -32L96 -23L77 -20Z','#ba672f'),oval(64,-31,4,4,'#2b2935'),oval(65,-32,1,1,'#fff7d9'),
           line('M-133 17L-98 14M-101 9L-85 7M23 -7Q46 -11 50 -16','#a18370',2,.76),
           wing(tip,'#fff5d8','#b6a28a')])


def flight(t,m):
    depart=at(t,m['dream']-.08,m['freedom']-m['dream']+.37)
    soar=at(t,m['freedom']+.22,m['jail']-m['freedom']+.01)
    retreat=at(t,m['jail']-.13,m['real']-m['jail']+.35)
    # 起飞、盘旋、扑向铁栏；碰撞一帧改变速度方向，随后随重力落下。
    start=m['cage']-.33
    run=sat((t-start)/(m['knock']-start))**1.52
    a=max(0,t-m['knock'])
    x=455+379*depart+174*soar-255*retreat+324*run-124*min(a,1.4)
    y=456-115*depart+75*soar-46*retreat+77*run+263*a*a-91*a
    y+=(1-run)*depart*22*sin(t*2.37)
    angle=-15*depart+15*soar+min(72,67*a)
    return x,y,angle


def paint(lib,t,d,m):
    defs=[gradient('azure',['#23416a','#73b3c8','#ffc684','#ffcc97']),
          gradient('sea',['#6c9fa4','#395e75','#24354d']),
          gradient('stone',['#171627','#374457','#192339']),
          gradient('sill',['#948979','#4d5061','#262535']),
          gradient('shaft',[('#ffebbf',0),('#ffefce',.4),('#fff1bc',.76)],horizontal=True),
          gradient('iron',['#131526','#322c36','#504049','#a78663','#292939'],horizontal=True),
          gradient('peg',['#c1ac83','#57423e','#161c2a'],True),
          gradient('crossbar',['#645657','#292734','#171523']),
          gradient('skin',['#de9c63','#ac653e','#784031'],horizontal=True),
          gradient('dove',['#fffbdf','#fff5d5','#d8a984']),
          '<clipPath id="masonry"><path clip-rule="evenodd" d="M-93 -103H1693V1003H-93Z'+ARCH+'"/></clipPath>']
    sun=pulse(t,m['dream']-.32,m['jail']+.46,1.16)
    appear=pulse(t,m['dream']-.04,m['end']+.83,.61)
    x,y,angle=flight(t,m)
    walls=[cell(),watchman(t,m),chip(t,m),grate(t,m['knock'])]
    out=[open_air(t,sun),g(walls,alpha=1-sun),
         oval(462,444,310,237,ref('aura'),.38*pulse(t,m['away'],m['freedom'],.72)),
         oval(x-12,y-7,197,161,ref('aura'),.83*appear),g(bird(t),x,y,angle,1,appear)]
    a=sat((t-m['knock'])/.56)
    for j in range(9):
        out.append(g(line('M0 0h23','#ffdfa4',3),1173+51*a*cos(j*.698),424+51*a*sin(j*.698),40*j,
                     1-a,sat(11*a)))
    out.extend([mote(t,431,72,144,217,1261,576,.71,.8),
                rect(0,0,1600,189,ref('brow'))])
    near=pulse(t,m['guard']-.4,m['freedom']+.8,1.35)
    stop=pulse(t,m['fake'],d+.32,1.85)
    z=1.01+.45*near+.32*stop
    return canvas(lib,defs,[g(out,800-z*(800-196*near+132*stop),450-z*450,scale=z)])
