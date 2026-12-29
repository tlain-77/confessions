"""《内圈》。俯拍六个座位。空隙只开一会儿，最后一枚指印由新来的人亲手按下。"""
from .draw import *


# 同一角度、同一大小的桌沿在「另一张圆桌」再出现。
WOODS=['#36656c','#75343c','#343544','#855436','#425e52','#3a465e']


def palette(warm=False):
    return [gradient('floor',['#6c4631','#44252b','#181321'] if warm else ['#455062','#282331','#141121'],True),
            gradient('wood',['#5e3126','#975034','#6d3426','#ab6140','#683429']),
            gradient('edge',['#fff1ae','#b86a32','#f1b464','#6b3524']),
            gradient('baize',['#617761','#506653','#405746','#1e3536'] if warm else ['#577376','#3e595e','#344d55','#162430'],True),
            gradient('page',['#efd094','#ffefd0','#dcad74'],horizontal=True),
            gradient('gilding',['#d48039','#ffcc6b','#a64a2c','#ffd57b'],horizontal=True),
            gradient('glass',['#dcad71','#783721','#2c1c26'],True),
            gradient('sleeve',[('#12142a',.47),('#fee6b5',.05),('#ffffff',.08),('#121728',.63)],horizontal=True),
            gradient('linen',['#c4996d','#ffefc2','#dec494'],horizontal=True),
            gradient('candle',['#fff3b8','#c78945','#9a4f35'],True),
            gradient('ink',['#422437','#1f152b','#0d0c1a'],True)]


@lru_cache(1)
def parquet():
    rng=Random(891)
    out=[rect(-1210,-838,2450,1730,ref('floor'))]
    for x in range(-1580,1530,86):
        for j in range(-3,4):
            y=j*321+(x%3)*97
            out.extend([rect(x,y,83,318,rng.choice(['#140f18','#d0804c','#714a39']),2,.17),
                        line(f'M{x+12} {y+13}q{rng.randrange(-6,19)} 88 1 290','#e7a05d',1.4,.11)])
    out.extend([oval(7,11,454,454,'#0e1221',.41),oval(8,19,383,383,'#090a18',.66)])
    return g(out,angle=22)


@lru_cache(1)
def table():
    p=[oval(0,0,356,356,'#170d1b'),oval(0,0,351,351,ref('wood')),
       oval(0,0,343,343,'none',edge='#bb7544',width=3),
       oval(0,0,320,320,'none',edge='#f9bc65',width=3),
       oval(0,0,311,311,'#3b1d1c'),oval(0,0,302,302,ref('baize'))]
    for i in range(48):
        p.append(g([path('M0 -324Q-4 -331 -14 -331Q-6 -331 0 -338Q6 -331 14 -331Q4 -331 0 -324Z','#e8a15d'),
                    oval(0,-331,2.6,2.6,'#633829')],angle=7.5*i))
    for r in (235,242,289):
        p.append(oval(0,0,r,r,'none',edge='#caa36e',width=1.8,alpha=.83))
    for i in range(24):
        p.append(g(line('M-19 279Q-1 256 18 276Q-8 272 0 252Q8 272 -19 279Z','#e9bc78',1.5,.64),angle=15*i))
    return ''.join(p)


@lru_cache(1)
def cover():
    out=[rect(-120,-150,262,338,'#110e19',8,.85),rect(-136,-164,270,338,'#412028',9),
         rect(-129,-158,261,325,'#c9864c',6),rect(-142,-176,270,338,'#722435',9),
         rect(-123,-165,239,313,'#481b29',7),rect(-126,-162,233,306,'#682639',6),
         line('M-97 -149H99V133H-97ZM-88 -141H90V125H-88Z','#daa868',1.7),
         line('M-124 -170V151M-118 -170V150M-51 -74H50M-40 70H40','#bf8049',2)]
    for j in (-1,1):
        out.append(g([line('M-41 96Q-11 73 0 104Q12 73 40 96M0 104L0 70','#d39e60',2.3),
                      path('M0 66Q-13 76 0 90Q14 76 0 66Z','#e0a561')],0,-8,scale=1,sy=j))
    for y in (-143,-119,89,118):
        out.append(rect(-141,y,22,8,ref('gilding'),3))
    return ''.join(out)


@lru_cache(1)
def lamp():
    out=[oval(3,7,66,66,'#14141e',.6),oval(0,0,62,62,ref('gilding')),
         oval(0,0,55,55,ref('glass')),oval(0,0,35,35,ref('candle')),
         oval(-4,-5,26,26,'#f9d481',edge='#fff6ae',width=3),oval(-2,-4,13,14,'#fac368'),
         line('M-4 -3L-8 -15','#422a31',6)]
    for i in range(20):
        out.append(g(oval(0,-48,2.4,3.7,'#f5c373'),angle=18*i))
    return ''.join(out)


def candle(t):
    flicker=.88+.047*sin(4.8*t)+.06*cos(t*8.7)
    return g([lamp(),oval(0,0,176*flicker,176*flicker,ref('aura'),.8),
              g(path('M0 4Q-26 -3 -3 -45Q19 -9 0 4Z','#fff9bf'),-6,-7,11*sin(4*t),flicker)],554,13)


@lru_cache(12)
def sleeve(i):
    p=[path('M-60 790L-47 41L39 38L66 790Z','#0f101d'),
       path('M-34 -6L32 -6L42 89H-43Z',ref('linen'),'#735049',2),
       line('M-29 0H26M-28 7H26','#af814c',2),
       path('M-73 811L-52 64L-48 35Q2 28 45 39L62 86L84 811Z',WOODS[i]),
       path('M-73 811L-52 64L-48 35Q2 28 45 39L62 86L84 811Z',ref('sleeve')),
       line('M-35 49Q2 43 36 52M36 62L41 116L23 157M-27 98L-35 290','#ffd88b',2.4,.36),
       line('M-38 77Q-31 88 -14 107M44 118L13 180L33 259M-52 97L-56 218','#181423',4,.52)]
    for y in (62,87):
        p.append(oval(24,y,7,7,ref('edge'),edge='#341521',width=1.4))
    return ''.join(p)


def skin(i):
    return ('#e5a370','#c88556','#8f523d','#e2ad80','#b97356','#e4a16c')[i]


@lru_cache(12)
def hand(i):
    # 指尖朝桌心，绘制手背、拇指和三根屈指。
    d=('M-27 129L-34 102Q-62 83 -62 57Q-63 41 -50 46L-35 59L-30 16'
       'C-28 -7 -7 -5 -9 15L-8 48Q5 36 12 49Q25 41 31 55Q43 54 44 79L40 94L29 124Z')
    p=[g(sleeve(i),0,115),path(d,skin(i),'#452434',2.5),
       path(d,ref('sleeve')),path('M-27 17L-26 9Q-22 4 -15 8L-13 16Q-19 21 -27 17Z','#ffe1ab',alpha=.58),
       line('M-30 27L-12 28M-10 47L-8 80M12 49L14 79M31 55L30 81M-48 68L-31 67M-26 90L-23 109','#764433',2.1,.89),
       line('M-25 36L-24 52M-50 50L-44 57M-1 56L0 68M21 58L21 68','#ffdfac',3,.55)]
    return g(p,20)


def reach(i,angle,r,t,press=0):
    x=-r*sin(angle*pi/180);y=r*cos(angle*pi/180)
    shadow=path('M-8 18Q4 -7 12 19L18 40L49 60L52 107L69 151L74 472H-31L-22 126L-44 63L-29 48L-11 58Z','#150f22')
    return g([g(shadow,10*(1-press),15*(1-press),scale=.83,alpha=.42),
              g(hand(i),angle=2*sin(2*t+i),scale=.84+.046*sin(i*2.6),sy=.84)],x,y,angle)


@lru_cache(1)
def mark():
    p=[oval(0,1,19,26,'#171223',.96)]
    for j in range(5):
        p.append(oval(-2,4,3+3.1*j,6+3.8*j,'none',edge='#bd8373',width=.96,alpha=.58,angle=-17))
    return ''.join(p)


def paper_marks(t,m):
    p=[rect(-139,-143,299,313,'#0d1021',6,.67),
       path('M-147 -150L126 -156L148 -138L153 145L-142 155Z',ref('page')),
       path('M126 -156L129 -136L148 -138Z','#b58a55'),
       line('M-134 -137L109 -144M-132 142L134 133','#a06d4e',1.7)]
    for i in range(1,6):
        f=stamp(t,m,i)
        v=at(t,m['desire']-.47,m['person']-m['desire']+.17)
        p.append(g(mark(),-(88-51*v)*sin(i*pi/3),(88-51*v)*cos(i*pi/3)+21*v,
                   i*60,1+.21*v,f))
    pool=at(t,m['pull']-.6,m['person']-m['pull']+.9)
    p.extend([oval(0,31,47,46,ref('ink'),pool),
              oval(14,27,15,4,'#dbc39e',pool*.48,-50),
              g(mark(),0,93,-13,1.37,at(t,m['bad']-.17,.51))])
    return ''.join(p)


def stamp(t,m,i):
    start=m['words']-.87+(i-1)*.67
    return at(t,start+.42,.32)


def paint(lib,t,d,m):
    enter=at(t,m['want']-.23,m['join']-m['want']+.64)
    open_seat=pulse(t,m['inner']+.73,m['words']+.65,1.39)
    light=at(t,m['year'],m['city']-m['year']+.59)
    out=[parquet(),table(),g(cover(),-578,-13),candle(t),
         g(paper_marks(t,m),angle=-2),
         oval(0,0,433,433,ref('aura'),.2+.14*light)]
    for i in range(1,6):
        angle=180+(i-3)*(73-13*open_seat-10*enter*(1-open_seat))
        time=m['words']-.87+(i-1)*.67
        press=pulse(t,time,time+1.37,.55)
        push=at(t,m['again']-.28,m['person']-m['again']+.18)
        radius=199+6*sin(t+i*2.4)-111*press-77*push
        out.append(reach(i,angle,radius,t,press))
    lower=at(t,m['person']-.38,m['deed']-m['person']+.22)
    pull=at(t,m['deed']-.1,m['bad']-m['deed']+.25)
    lift=at(t,m['bad']-.1,d-m['bad']-.07)
    r=319-126*enter-147*lower+52*pull+75*lift
    out.append(reach(0,0,r,t,lower-lift))
    out.extend([mote(t,117,54,-584,-172,1120,550,.81,.74),
                rect(-860,-480,1720,966,'#0f1428',alpha=.37*(1-light))])
    close=at(t,m['join']+.34,m['person']-m['join']-.21)
    z=1+1.03*close+1.24*lower
    img=canvas(lib,palette(),[g(out,800,444-46*close-61*lower,scale=z)])
    for word,y,size,start in [('一九四四年',382,34,m['year']),('伦敦',424,34,m['city']),('《内圈》',486,43,m['inner']-.38)]:
        title(lib,img,word,224,y,size,pulse(t,start,m['want']+.26,.63))
    return img
