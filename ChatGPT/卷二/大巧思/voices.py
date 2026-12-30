"""一齐人傅之，众楚人咻之。金色的声波先从左边传入，四面八方的楚音渐渐漫过来。"""
from .draw import *
from .harbor import city


@lru_cache(1)
def academy():
    p=[rect(-90,-90,1780,1060,ref('dawn')),oval(550,216,87,87,'#ffdea5')]
    rng=Random(981)
    for j,c in enumerate(('#ba9678','#8e8470','#54686b')):
        y=256+j*42
        p.append(path(f'M-84 {y-91}Q188 {y-100} 316 {y}Q427 {y-130} 605 {y}Q783 {y-90} 986 {y-20}Q1312 {y-121} 1405 {y-26}L1690 {y-48}V708H-84Z',c))
    for x,y,s in ((601,385,.81),(1035,366,.98)):
        building=[rect(-181,-6,362,190,'#e2ad71'),rect(-128,8,258,176,'#74433a')]
        for k in range(-5,6):
            building.append(rect(k*22-4,10,8,146,'#b46941'))
        building.extend([path('M-241 -59Q-204 -37 -112 -86H112Q215 -35 241 -59Q194 -10 288 2Q185 17 71 8L-237 14Q-300 7 -301 -12Q-217 -2 -241 -59Z','#284453'),
                         line('M-278 0Q-211 18 7 4Q185 13 277 0M-186 -54L-111 -82H109L188 -54','#e9b676',4)])
        p.append(g(building,x,y,scale=s))
    p.extend([rect(-22,519,1710,462,ref('court')),rect(-25,484,1696,67,'#94603e'),
              rect(-35,483,1708,9,'#ffc674'),rect(-31,501,1710,9,'#69352f')])
    for i in range(-7,8):
        p.append(line(f'M{798+129*i} 547l{126*i} 386','#673c37',2,.7))
    for x in (102,1498):
        p.extend([rect(x-71,-42,142,844,ref('pillar')),
                  rect(x-98,618,196,115,'#434249',7),rect(x-90,603,180,21,'#756451',5)])
    p.extend([rect(-30,-40,1680,199,'#173142'),rect(-32,84,1687,41,'#9a4434'),
              rect(-20,142,1691,20,'#be7046'),line('M-5 155H1666','#ffce7e',4)])
    for k in range(21):
        p.append(g(path('M-24 0L0 -13L24 0L0 13Z','#cc854d','#ffca7d',2),k*81,104))
    return ''.join(p)


def child(t,flood):
    # 两耳在同一水平线上。左右声纹抵达时眉心收紧，视线也离开书简。
    look=-8+15*flood
    blink=1-.97*max(0,cos(t*2.1))**64
    p=[path('M-164 298L-151 138Q-144 98 -47 79H48Q142 97 153 138L174 291Z',ref('coat'),'#36293a',5),
       line('M-99 119L37 254M86 105L-43 247','#e8c680',24),
       line('M-97 129L29 254M87 110L-39 247','#71452c',5),
       rect(-40,44,80,68,'#ba6b4e',20),
       oval(0,-41,114,115,'#221b2b'),oval(-1,-162,45,39,'#21192b'),
       rect(-46,-139,95,14,'#b83e2b',6),line('M-73 -179L72 -158','#ffcb66',7)]
    for s in (-1,1):
        p.extend([oval(s*104,-4,27,33,'#d78454',edge='#743a32',width=3),
                  g(line('M1 16Q23 -8 4 -17Q-9 -15 -2 1','#7d3828',4),s*104,-4,scale=s,sy=1)])
    p.extend([path('M-97 -60Q-104 34 -68 63Q0 135 76 56Q102 21 93 -69Q23 -72 -13 -110Q-29 -66 -97 -60Z',ref('skin')),
              line('M-77 -101Q-50 -137 -1 -125M-28 -173Q-1 -188 23 -168','#835347',4,.7),
              line('M0 -4L-6 17L3 19','#a95e45',3.6),
              line(f'M-22 47Q-5 {57-21*flood} 21 47','#81382e',4)])
    for side in (-1,1):
        p.extend([oval(45*side+look,-8,8.7,14*blink,'#362031'),oval(45*side+look+3,-12,2.8,4*blink,'#fff5cd'),
                  line(f'M{side*67} -30L{side*21} {-39+14*flood}','#402431',7)])
    p.append(rect(-198,227,396,77,'#633629',12))
    for k in range(-9,10):
        p.append(rect(k*20-8,221+4*sin(k*3),16,87,ref('bamboo'),4))
    p.append(line('M-187 246H188M-187 281H188','#643b31',4))
    return ''.join(p)


def speaker(t,j):
    color=('#276270','#824136','#6d3943','#5c3846','#91532f','#714338')[j]
    p=[path('M-94 200Q-89 100 -62 82L-8 60Q49 77 62 108L77 213Z',color,'#281b2b',4),
       line('M-48 79L32 168L18 205M11 95L-54 195','#e5bb79',11),
       oval(-15,-7,82,86,'#271b28'),oval(-68,-75,36,34,'#241b27'),
       path('M-62 17L-11 -58Q37 -28 56 -36L55 -7L76 11L58 19L53 48L29 59L25 89L-29 64L-32 21Z',ref('skin')),
       oval(-25,11,15,21,'#c57b53'),line('M-32 8Q-22 -1 -20 19','#874432',2.3),
       oval(42,-6,4.4,7.2,'#2a1927'),line('M22 -20L47 -16','#472329',4.6),
       oval(52,32,7,4+4*sin(t*9+j),'#73312b'),
       line('M-86 -22Q-59 -83 -4 -72M-77 -37L-60 -51','#735046',3.7),
       line('M-97 -66L-26 -91','#d19645',6)]
    if not j:p.extend([path('M-33 22Q-19 44 43 43L26 54Q36 102 5 118Q-42 87 -33 22Z','#40303a'),
                      line('M-18 64Q-6 93 14 100M-10 58L25 74','#94846a',2.7)])
    return ''.join(p)


def voice(t,x,y,X,Y,n,c):
    p=[]
    for i in range(5):
        v=(t*.56+i/5)%1
        a=lerp(x,X,v);b=lerp(y,Y,v)
        angle=degrees(atan2(Y-y,X-x))
        p.append(g([line('M-3 -48Q35 -8 -3 48',c,5.5),
                    line('M-18 -35Q10 0 -18 35',c,2.4)],
                   a,b,angle,.76+.32*v,n*sin(v*pi)))
    return ''.join(p)


def paint(lib,t,d,m):
    defs=[gradient('dawn',['#6f8096','#f5c078','#95593c']),
          gradient('court',['#d28e52','#442533']),
          gradient('pillar',['#54282b','#a83d2a','#77322c','#3f2231'],horizontal=True),
          gradient('skin',['#ffd197','#e9a067','#bb6345']),
          gradient('coat',['#5c8b77','#335766','#1a343e']),
          gradient('bamboo',['#9c5738','#ffda84','#b37243'],horizontal=True),
          gradient('sky',['#374b73','#eb9462','#f4bf78']),
          gradient('sea',['#618b90','#19324e']),gradient('slope',['#936e53','#d59b67'])]
    boy=at(t,m['story']-.34,m['boy']-m['story']+.45)
    crowd=at(t,m['many']-.33,m['loud']-m['many']+.82)
    cityview=at(t,m['also']-.12,m['city']-m['also']+.62)
    out=[academy(),g(city(),alpha=cityview),
         rect(0,0,1600,900,'#16122b',alpha=.25+.26*cityview)]
    out.append(g(child(t,crowd),798,471+61*(1-boy),alpha=boy))
    teach=at(t,m['teacher']-.68,.88)
    out.extend([g(speaker(t,0),227,418,scale=1.28,alpha=teach),
                voice(t,317,452,657,470,teach*(1-.88*crowd),'#ffeb86')])
    for j,(x,y,s) in enumerate([(1319,390,1.06),(1101,243,.74),(1238,579,.92),(514,273,.68),(346,596,.92)]):
        v=at(t,m['many']-.26+.45*j,.84)
        side=1 if x<798 else -1
        out.append(g(speaker(t,j+1),x-side*67*(1-v),y,scale=side*s,sy=s,alpha=v))
        out.append(voice(t+.14*j,x+side*s*54,y+32*s,798-side*135,470,v,'#ff8254'))
    out.extend([mote(t,324,45,110,277,1464,543,.68,.47),rect(0,0,1600,182,ref('brow'))])
    img=canvas(lib,defs,out)
    title(lib,img,'齐',227,236,51,teach,'kai','#ffdd89')
    title(lib,img,'楚',1324,242,51,crowd,'kai','#ffb383')
    return img
