"""庞培剧场。站在舞台上，望向看台最高处的神庙。先近看柱廊，再沿石阶退回全景。"""
from .draw import *


@lru_cache(1)
def rome():
    rng=Random(44)
    p=[rect(-98,-138,1803,1284,ref('sky')),oval(331,163,377,362,ref('aura')),
       oval(331,163,61,61,'#ffebad'),
       path('M-89 262Q122 127 251 212T619 155Q846 203 970 207T1250 201Q1454 127 1697 156V585H-89Z','#946269'),
       path('M-88 279Q130 221 233 243Q454 208 657 259T1104 242Q1388 154 1666 258V634H-88Z','#765568')]
    for j in range(37):
        x=j*53-110
        y=rng.uniform(228,301)
        p.extend([rect(x,y,64,165,'#ba7854'),path(f'M{x-5} {y}l24 -18h29l30 18Z','#8c4837')])
        for a in (7,29,47):
            p.append(rect(x+a,y+13,7,14,'#703c40'))
    for x,y in ((114,320),(184,362),(478,338),(1079,302),(1157,345),(1413,308),(1517,348)):
        p.append(g([line('M-3 0Q13 -88 2 -127M0 -64L-23 -107M-2 -86L29 -104','#40303a',6),
                    path('M-76 -118Q-58 -148 -19 -143Q0 -161 48 -139Q79 -146 89 -118Q53 -99 -1 -108Q-57 -91 -76 -118Z','#40504b')],
                   x,y,scale=rng.uniform(.48,1.04)))
    return ''.join(p)


@lru_cache(1)
def shrine():
    p=[rect(-119,-117,238,110,'#682f2b'),rect(-109,-101,218,78,'#884331'),
       rect(-47,-101,94,88,'#382031'),rect(-34,-92,69,75,'#593232'),
       path('M-159 -111L0 -165L159 -111Z',ref('ivory'),'#65332a',2),
       path('M-124 -117L0 -156L124 -117Z','#b36838','#864732',2),
       line('M-149 -114L0 -161L148 -114M-124 -117H124','#ffeab1',2.4),
       rect(-145,-111,290,18,ref('stone')),rect(-141,-104,282,4,'#8d4731')]
    for x in range(-123,124,13):
        p.append(rect(x,-112,5,6,'#ffedbc'))
    for x in (-112,-77,-42,42,77,112):
        p.extend([path(f'M{x-7} -91h14l3 76h-20Z',ref('column'),'#a9704a',.7),
                  rect(x-13,-94,26,5,'#ffecad'),rect(x-10,-89,20,5,'#b97740'),
                  rect(x-12,-19,24,6,ref('stone')),
                  line(f'M{x-3} -84l-1 65M{x+4} -84l1 65','#b46b3b',1.2,.81)])
    for j in range(4):
        p.append(rect(-131-j*6,-14+5*j,262+j*12,6,ref('stone')))
    # 山墙浮雕只用月桂与贝壳。
    for s in (-1,1):
        spray=[line('M0 -123Q47 -136 86 -122','#ffe092',2)]
        for j in range(6):
            spray.append(oval(12+j*12,-130+sin(j)*3,7,1.7,'#ffd48a',angle=20+j))
        p.append(g(spray,scale=s,sy=1))
    for j in range(-3,4):
        p.append(g(path('M-1 0Q-9 -17 0 -23Q8 -18 1 0Z','#f7d689','#a96831',.9),0,-121,j*13))
    return ''.join(p)


def arc(radius,a,b):
    return [(800+radius*sin(v),805-.657*radius*cos(v)) for v in np.linspace(a,b,25)]


@lru_cache(1)
def auditorium():
    p=[rect(-60,645,1720,493,ref('ground'))]
    for j in range(-15,16):
        a=j*.099
        x=800+803*sin(a);y=805-534*cos(a);w=79*cos(a)+6
        if abs(j)>2:
            p.append(g([rect(-41,-83,85,124,'#a45b42'),
                  path('M-28 11V-38A28 28 0 0 1 28 -38V11Z','#58313c'),
                  rect(-42,-87,87,12,ref('stone')),rect(-40,-75,9,90,ref('column')),
                  line('M-35 -28Q-34 -71 0 -68Q34 -71 34 -28','#e9bc77',4)],x,y,scale=w/82,sy=1))
    p.extend([g(shrine(),800,279),oval(800,807,821,538,'#603c37')])
    # 每一级分为踏面与立面，过道跟随椭圆看台的透视收拢。
    for j in range(22):
        r=801-j*26
        top=arc(r,-1.65,1.65)
        low=arc(r-26,1.65,-1.65)
        front=[(x,y-8) for x,y in low]
        p.extend([path(points(top+front)+'Z',ref('step')),
                  path(points(front+low[::-1])+'Z','#8d4b35'),
                  line(points(front),'#ffe0a0',2,.83)])
        for a in (-1.39,-1.077,-.734,-.378,0,.378,.734,1.077,1.39):
            x=800+r*sin(a);y=805-.657*r*cos(a)
            p.append(path(f'M{x-16} {y}h32l{-26*sin(a)} {17*cos(a)}h-32Z','#af7b53'))
            p.append(line(f'M{x-16} {y}h32','#f3ca86',1.7))
    p.extend([oval(800,802,237,163,ref('floor'),edge='#edb964',width=9),
              oval(800,802,206,135,'none',edge='#b16842',width=5)])
    for i in range(16):
        a=i*pi/8
        p.append(path(f'M800 803L{800+132*sin(a)} {802-85*cos(a)}L{800+94*sin(a+.21)} {802-61*cos(a+.21)}Z','#955637'))
    return ''.join(p)


def banner(t,i):
    p=[line('M0 470V0','#62322f',7),oval(0,-4,9,9,'#ffda8d'),
       path(f'M4 6Q37 21 79 {9+6*sin(t*3+i)}L87 131L55 113L39 140L5 109Z',ref('banner'),'#ffd076',2),
       line('M10 19Q45 33 74 22M10 94L38 115L58 101L79 113','#ffc364',2),
       path('M39 41L52 62L67 65L51 77L41 91L31 74L17 65L33 59Z','#ffc064')]
    return ''.join(p)


def paint(lib,t,d,m):
    defs=[gradient('sky',['#263d66','#e58763','#ffda8e','#edc380']),
          gradient('stone',['#f9d799','#b76d38']),
          gradient('ivory',['#ffdc98','#cf8345']),
          gradient('column',['#ab673e','#ffebb1','#d4924c','#8a4b32'],horizontal=True),
          gradient('ground',['#c28759','#472736']),
          gradient('step',['#955232','#f2bf73','#f8ca83','#b6753f','#844126'],horizontal=True),
          gradient('floor',['#d09457','#efc783','#ad5936'],True),
          gradient('banner',['#6e1d37','#b73b2c','#792538'],horizontal=True)]
    sweep=at(t,m['rome']-.46,m['seats']-m['rome']+1.08)
    far=at(t,m['show']-.33,m['general']-m['show']+1.08)
    shine=pulse(t,m['seats'],m['show']+1.61,1.1)
    p=[rome(),auditorium(),oval(800,191,264,177,ref('aura'),.36*shine)]
    for x,sign in ((151,1),(1449,-1)):
        p.append(g(banner(t,x),x,348,scale=sign,sy=1))
    for j in range(5):
        x=450+62*t+58*j;y=133+24*sin(t*.7+j*2.3);q=6*sin(t*5+j)
        p.append(line(f'M{x-13} {y-q}q6 -3 13 {q}q8 {-q-3} 13 {-q}','#352638',1.5,.82))
    p.append(mote(t,793,64,69,268,1487,538,.62,.71))
    z=2.36-1.02*sweep-.31*far
    y=234+124*sweep+67*far
    return canvas(lib,defs,[g(p,800-z*800,428-z*y,scale=z)])
