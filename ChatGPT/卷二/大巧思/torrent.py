"""循着水流找方向。远景清泉、河湾、石崖与深渊共用一幅连续的竖长画。"""
from .draw import *


RIVER=('M679 241C962 236 1098 273 907 306C787 324 346 353 643 387'
       'C869 412 1217 457 990 495Q640 538 595 629H1080'
       'C1060 561 1291 539 1240 474C1183 397 732 357 764 350'
       'C823 324 1139 332 1116 274Q1101 234 679 241Z')


@lru_cache(1)
def hills():
    p=[rect(-170,-367,1940,1177,ref('sky')),oval(682,159,332,257,ref('aura')),
       oval(682,159,64,64,'#fff3c2'),
       path('M-60 176L141 91L231 102L363 182L486 130L561 167L721 213L911 114L1022 128L1129 59L1370 175L1493 146L1664 205V351H-60Z','#6f8280'),
       path('M-82 143Q159 173 262 201L409 159L665 238L937 191L1005 206L1266 139L1491 179L1750 159V420H-82Z','#426460'),
       path('M-98 224Q491 189 657 231L870 239Q1409 201 1785 238V756H-98Z',ref('meadow'))]
    rng=Random(642)
    for x in range(33,1674,65):
        y=247+16*sin(.017*x)
        if 542<x<979:continue
        p.append(g([rect(-4,-128,8,130,'#544339'),
                    path('M-15 -4Q-49 -75 3 -185Q43 -87 18 -11Z','#29534c'),
                    path('M-20 -12Q-31 -86 -2 -160L4 -45Z','#62784c')],
                   x,y,1,scale=rng.uniform(.25,.78)))
    for j in range(149):
        x=rng.randint(40,1560);y=rng.randint(272,578)
        s=rng.uniform(.43,1.13)
        p.append(g(path('M0 0L-18 -13L-5 -10L-8 -34L1 -15L13 -24L7 -9L29 -14L9 0Z',
                        rng.choice(['#a0a04f','#557140','#2d5140'])),x,y,scale=s))
    return ''.join(p)


@lru_cache(1)
def crags():
    rng=Random(431)
    p=[rect(-146,602,1894,1109,ref('pit'))]
    for s in (-1,1):
        side=[]
        for i in range(9):
            x=188+i*93
            y=rng.randrange(537,647)
            w=rng.randrange(84,145);h=rng.randrange(487,856)
            side.extend([path(f'M{x} {y+44}l25 -62l{w-32} 4l24 48l-5 {h*.3}l-17 73l7 {h*.6}h{-w}Z',
                              rng.choice(['#382839','#322333','#513441','#2c273c'])),
                         path(f'M{x} {y+44}l25 -62l{w-32} 4l24 48l-49 -17Z','#786345'),
                         path(f'M{x+7} {y+55}l47 -17l-41 163l14 71l-22 187Z','#715149',alpha=.57)])
            side.append(line(f'M{x+26} {y+136}l-9 93l24 45l-15 150l23 41l-28 133','#d96036',2.7,.52))
        for i in range(47):
            x=rng.randint(235,822);y=rng.randint(908,1434)
            side.append(line(f'M{x} {y}l-9 34l17 56','#d15e39',2,.38))
        p.append(g(side,800,0,scale=s,sy=1))
    p.append(oval(813,1296,867,492,ref('lava')))
    return ''.join(p)


def flow(t,f):
    p=[path(RIVER,ref('stream'),'#dbe1a1',3),path(RIVER,ref('tar'),alpha=f)]
    rng=Random(611)
    for j in range(18):
        x=rng.uniform(-141,163)
        curve=(f'M698 234Q{1283+x*.4} 251 {911+x*.6} 304T{696+x} 374'
               f'Q{1268+x} 429 {1030+x} 498Q{812+x} 563 {827+x} 641')
        p.append(f'<path d="{curve}" fill="none" stroke="#ffe0a4" stroke-width="{rng.uniform(1.3,4):.1f}" '
                 f'stroke-opacity=".59" stroke-dasharray="27 120" stroke-dashoffset="{-95*t+14*j:.2f}" clip-path="url(#banks)"/>')
    # 一点日光顺着两次转弯到达断崖，镜头沿着它的路线往下看。
    return ''.join(p)


def plunge(t,f):
    p=[path('M595 620Q551 671 521 799L462 1450H1208Q1121 804 1080 620Z',ref('cascade')),
       path('M595 620Q551 671 521 799L462 1450H1208Q1121 804 1080 620Z',ref('black'),alpha=f)]
    rng=Random(417)
    for j in range(67):
        v=(rng.random()+t*rng.uniform(.34,.64))%1
        x=rng.uniform(-218,220)
        xx=834+x*(1+.61*v)
        y=608+689*v*v
        w=rng.uniform(1.7,8.5)
        p.append(line(f'M{xx} {y}q{.04*x} {19+42*v} {x*.13} {44+209*v}',
                      '#ffe994' if j%6 else '#fb6531',w,sin(v*pi)*.61))
    for j in range(49):
        x=rng.uniform(533,1125)
        v=(rng.random()+t*.87)%1
        r=rng.uniform(6,33)*sin(v*pi)
        p.append(oval(x,625+30*sin(j)-92*v*(1-v),r,r*.68,ref('bubble'),f))
    for j in range(18):
        v=(t*.3+j*.18)%1
        p.append(oval(844+411*sin(j*3.7+v*.54),1331-v*356,193,121,ref('smoke'),sin(pi*v)*.8))
    return ''.join(p)


def paint(lib,t,d,m):
    defs=[gradient('sky',['#416e8d','#f6d392','#ffd2a1']),
          gradient('meadow',['#97a368','#637744','#5b503a']),
          gradient('stream',['#417e96','#a1deda','#447e8c','#31546b']),
          gradient('tar',[('#90cfd0',0),'#85524a','#382638','#161526']),
          gradient('pit',['#342435','#1e1628','#471828']),
          gradient('cascade',['#4a757c','#25536c','#18253a']),
          gradient('black',['#161526','#38222e','#5a2f33','#9d3a27']),
          gradient('bubble',['#291828','#372630','#f37736'],True),
          gradient('lava',[('#ffce60',.84),('#df491e',.69),('#c6242a',0)],True),
          gradient('smoke',[('#ffbf67',.82),('#c34222',.48),('#e3411d',0)],True),
          '<clipPath id="banks"><path d="'+RIVER+'"/></clipPath>']
    spring=at(t,m['river']-.4,m['clear']-m['river']+.14)
    bend=at(t,m['where']-.54,m['turn']-m['where']+.73)
    drop=at(t,m['reply']-.26,m['abyss']-m['reply']+.52)
    stain=at(t,m['turn']-.28,m['boil']-m['turn']+.71)
    heat=at(t,m['boil']-.24,m['burn']-m['boil']+.58)
    p=[hills(),crags(),flow(t,stain),plunge(t,stain),
       rect(-55,-99,1710,1776,'#241228',alpha=.27*stain),
       oval(814,1201,811,501,ref('lava'),heat)]
    rng=Random(371)
    for i in range(91):
        v=(t*.46+i*.44)%1
        p.append(oval(807+rng.uniform(-608,639)+24*sin(i+t),1377-497*v,2,6,
                      '#ffca55',heat*sin(pi*v),9*cos(i+t)))
    y=301-44*spring+207*bend+637*drop
    x=777+51*spring+39*sin(pi*bend)
    z=1.39+.47*spring-.59*bend+.22*drop
    return canvas(lib,defs,[g(p,800-z*x,442-z*y,scale=z)])
