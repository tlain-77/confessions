"""同一枚结，从书页来到口袋。每次收紧都守住线长，也守住三处穿越的上下次序。"""
from .draw import *


@lru_cache(1)
def desk():
    p=[rect(-100,-100,1800,1130,ref('wood'))]
    rng=Random(872)
    for i in range(13):
        y=83*i
        p.append(line(f'M-41 {y}H1650','#260c17',3,.61))
        for _ in range(10):
            x=rng.uniform(-240,1400);v=y+rng.uniform(9,77)
            p.append(line(f'M{x} {v}q68 -8 145 -4t237 0t237 -1','#e59c59',1.4,.19))
    p.extend([rect(242,110,1137,708,'#28101c',13,.71),
              path('M185 122Q478 72 763 119Q989 86 1384 101L1409 779Q1041 766 773 817Q534 772 176 798Z',ref('leaf'),'#50252a',4),
              path('M187 103Q431 64 785 94Q1073 65 1387 91L1379 735Q1038 717 791 779Q513 719 197 756Z',ref('paper'),'#6b3430',4),
              path('M762 93Q794 436 776 776L818 765Q800 379 818 92Z','#935f3a',alpha=.16),
              line('M223 712L206 130Q504 97 756 131M828 126Q1106 103 1364 117L1356 710','#a56443',3),
              path('M238 89H299L295 246L271 222L249 251Z','#8d342d'),
              line('M253 93L259 215L274 201L286 214L283 93','#ffbd66',2)])
    for j in range(11):
        for x in (247,1186):
            p.append(line(f'M{x+4} {327+j*30}q31 4 54 0t44 1t54 0','#994d33',2.3,.5))
    for x in (264,1306):
        p.append(g([path('M0 -19Q-8 -6 -26 0Q-11 3 0 19Q8 6 26 0Q11 -3 0 -19Z','#9a4734'),
                    oval(0,0,6,6,'#ffd792')],x,683))
    feather=[path('M0 0Q73 -189 53 -326Q-33 -298 -29 -175L-17 -158L-25 -142Q-28 -67 0 0Z',ref('plume'),'#644345',3),
             path('M0 0L59 -82L52 -96Q102 -141 74 -254L65 -226Q69 -296 53 -326Z','#b35939'),
             line('M-27 112Q14 10 48 -303','#fcdd9a',4)]
    for i in range(7):
        feather.append(line(f'M{7+i*5} {-38-i*32}l{-25+i} -50','#90452f',2))
    p.append(g(feather,1460,528,7))
    return ''.join(p)


@lru_cache(1)
def cloth():
    p=[rect(-270,-217,2200,1460,ref('cloth'))]
    for j in range(-110,181):
        x=j*16
        p.append(line(f'M{x} -100l-700 1220','#cfdfdb',1.5,.075))
    for x in (109,1371):
        p.append(g([rect(-17,-147,47,1230,'#1e3048'),rect(-14,-125,39,1223,'#39546c'),
                    '<path d="M-6 -104V1037M15 -104V1037" stroke="#d09b58" stroke-width="3" stroke-dasharray="12 8"/>'],
                   x,0,-5))
    return ''.join(p)


@lru_cache(1)
def pocket():
    p=[path('M281 21Q781 124 1325 17L1220 536L804 768L368 522Z','#142435'),
       path('M275 0Q810 64 1320 0L1216 527L807 737L369 517Z',ref('denim'),'#131b2f',5),
       line('M284 49Q807 104 1308 49','#1a2335',6),
       '<path d="M287 14Q811 76 1308 14L1200 513L808 718L385 504Z M294 40Q746 96 1303 40M378 449L806 636L1209 453" fill="none" stroke="#f2bb70" stroke-width="4" stroke-dasharray="15 10"/>']
    for x in (318,1271):
        p.extend([oval(x,32,16,16,ref('copper'),edge='#512525',width=3),
                  oval(x,32,8,8,'none',edge='#6e3822',width=2)])
    return ''.join(p)


@lru_cache(1)
def plug():
    p=[rect(-177,-11,94,22,ref('jack'),8),
       path('M-175 -9L-191 -11L-200 0L-190 11H-175Z',ref('jack')),
       rect(-108,-26,83,52,ref('ceramic'),9),rect(-33,-17,41,34,ref('ceramic'),6)]
    for x in (-176,-154,-131):
        p.append(rect(x,-11,6,22,'#231e2d',1))
    for x in (-25,-16,-7):
        p.append(rect(x,-17,3,34,'#848e96'))
    return ''.join(p)


@lru_cache(1)
def bud():
    p=[rect(-85,-13,86,26,ref('ceramic'),7),oval(0,0,37,38,ref('shell'),edge='#374865',width=2.6),
       oval(12,0,28,31,'#435168',edge='#eefaf1',width=4),oval(-59,0,8,3,'#596270')]
    for i in range(-3,4):
        for j in range(-3,4):
            if i*i+j*j<12:
                p.append(oval(12+i*6,j*7,1.9,2.4,'#1d2039'))
    return ''.join(p)


# 三叶结在纸面上的投影，剪开最上边的一段，引出插头和两枚耳塞。
def point(v):
    a=v*pi/15
    return sin(a)+2*sin(a*2),cos(a)-2*cos(a*2)


LOOP=np.asarray([point(v) for v in np.linspace(18.26,41.74,197)])
ARC=np.linalg.norm(np.diff(LOOP,axis=0),axis=1).sum()
U=np.linspace(0,1,31)[:,None]
WEIGHTS=np.hstack(((1-U)**3,3*(1-U)**2*U,3*(1-U)*U**2,U**3))


def layout(radius):
    # 弧长释放给两端。三次贝塞尔首尾的两条切线分别对齐插头和绳圈。
    def end(w):
        return WEIGHTS@np.array([(w,-radius),(w-64,-radius),(1.25*radius,-3.59*radius),
                                 LOOP[0]*radius])
    def length(w):
        return ARC*radius+2*np.linalg.norm(np.diff(end(w),axis=0),axis=1).sum()
    lo,hi=130,680
    for _ in range(15):
        x=(lo+hi)/2
        if length(x)<2255:lo=x
        else:hi=x
    return x,length(x),np.concatenate((end(x),LOOP[1:-1]*radius,end(x)[::-1]*[-1,1]))


def strand(curve,wire=False):
    d=points(curve)
    if wire:
        return ''.join([line(d,'#0c1b30',26),line(d,'#8aa3ae',22),line(d,'#d0e3e7',17),
                        g(line(d,'#fffef2',5,.96),0,-5)])
    return ''.join([line(d,'#592e23',27),line(d,'#ac4723',23),line(d,'#dc7832',19),
                    line(d,'#fabe56',10),
                    f'<path d="{d}" fill="none" stroke="#893f2a" stroke-width="17" stroke-dasharray="1 20" stroke-linecap="butt" opacity=".76"/>'])


def tie(r,wire):
    w,_,curve=layout(r)
    p=[g(line(points(curve),'#15131f',34,.39),7,12),strand(curve,wire)]
    # 每个交点上方的股线单独叠绘。端部裁在交点之外，不额外画出圆形断头。
    for i,(u,v) in enumerate([(16,46),(101,132),(188,215)]):
        over=curve[u:v]
        p.append(f'<g clip-path="url(#cross{i})">'+strand(over,wire)+'</g>')
    if wire:
        p.extend([g(plug(),-w,-r,scale=.81),rect(w-12,-r-18,52,36,ref('ceramic'),6)])
        for s in (-1,1):
            p.append(g([line('M33 0C79 0 56 76 102 76','#2e3a53',17),
                        line('M33 0C79 0 56 76 102 76','#d9e4e5',13),
                        line('M33 -3C78 -3 57 73 102 73','#ffffef',3),g(bud(),178,76)],
                        w,-r,scale=.81,sy=.81*s))
    return ''.join(p)


def paint(lib,t,d,m):
    old=at(t,m['word']-.12,m['knot']-m['word']+.56)
    modern=at(t,m['you']-.08,m['pocket']-m['you']+.15)
    lift=at(t,m['pull']-.22,m['bundle']-m['pull']+.19)
    tighten=at(t,m['force']-.23,m['tight']-m['force']+.33)
    push=at(t,m['own']-.14,m['string']-m['own']+.48)
    r=85-7*old-21*tighten
    defs=[gradient('wood',['#431e29','#8e4f33','#491f28']),
          gradient('leaf',['#ad663f','#bd8b5c','#603029']),
          gradient('paper',['#976044','#deb774','#ffdfa1','#f5c884','#a26c49'],horizontal=True),
          gradient('plume',['#66242a','#f7af56','#ad4726']),
          gradient('cloth',['#253846','#3d5b6b','#1c2c40']),
          gradient('denim',['#436170','#28405b','#182d45']),
          gradient('copper',['#8e4a26','#e1a15a','#914025']),
          gradient('ceramic',['#8299a3','#f8fffd','#becbd3','#8798a8']),
          gradient('shell',['#fffde8','#d9e8ea','#708697'],True),
          gradient('jack',['#67402d','#f1c775','#fff6bc','#94522c'])]
    for i,n in enumerate((18.706,28.706,38.706)):
        x,y=point(n)
        defs.append(f'<clipPath id="cross{i}"><circle cx="{r*x}" cy="{r*y}" r="32"/></clipPath>')
    p=[]
    if modern<1:p.extend([desk(),oval(746,347,738,611,ref('aura'),.34)])
    if modern:p.append(g(cloth(),alpha=modern))
    y=477+modern*(174-192*lift)
    # 书页的绳线仍在原处，口袋缝边从前方遮住它；两端先露出，再带起整个结。
    for wire,a in ((False,1-modern),(True,modern)):
        if a:p.append(g(tie(r,wire),800,y,5*(1-old)+modern*(1-tighten)*3*sin(t*2.4),1,a))
    if modern:p.append(g(pocket(),0,535+208*lift,alpha=modern))
    p.append(mote(t,315,44,86,201,1451,570,.53,.54))
    z=1+1.28*push
    img=canvas(lib,defs,[g(p,800-800*z,459-459*z,scale=z)])
    title(lib,img,'nodositatem',800,165,65,pulse(t,m['latin'],m['you']+.26,.77),'latin','#ffedb1',3)
    return img
