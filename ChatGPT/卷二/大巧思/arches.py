"""卷一的饭桌与卷二的梨树。两座拱门由一道金线连起，手在长大，留下的果子却没有人去拿。"""
from .draw import *


@lru_cache(1)
def room():
    out=[rect(-366,-369,729,709,ref('wall')),
         oval(-178,-97,207,287,ref('aura'),.62)]
    rng=Random(862)
    for j in range(9):
        for i in range(7):
            x=-386+124*i-63*(j%2)
            out.append(rect(x,-332+j*55,121,52,rng.choice(['#753727','#a45a37','#b26137']),5,.17))
    # 烧陶的颈环、双耳和垫圈。近景盛果浅盘和杯沿在同一桌面。
    for x,s in ((-171,1.1),(-34,.48),(146,.87)):
        pot=[line('M-32 -133C-82 -161 -80 -93 -43 -84M31 -133C82 -168 70 -99 48 -88','#6f3828',12),
             path('M-36 -8Q-48 -25 -64 -84Q-62 -110 -32 -121L-34 -155H35L33 -125Q68 -105 65 -78L39 -8Z',ref('clay'),'#4b2528',2.6),
             oval(0,-155,39,6,'#44212a',edge='#f7b35d',width=4),
             line('M-58 -70Q0 -54 59 -70M-55 -59Q0 -42 55 -59M-49 -41Q0 -29 46 -41','#e09d4a',3.4),
             line('M-26 -145L-25 -124Q-49 -111 -50 -89','#ffd882',4,.79)]
        out.append(g(pot,x,-24,scale=s))
    out.extend([rect(-294,-40,580,24,ref('wood')),
                path('M-288 -19H280L355 93H-341Z',ref('board')),
                rect(-330,91,654,37,ref('wood')),
                rect(-343,123,690,166,'#381e23'),
                line('M-268 93H293M-244 109H278','#f8bb6c',3,.71),
                oval(-89,66,170,21,'#381a27',.76),
                path('M-269 8Q-247 72 -94 65Q41 71 78 7Z',ref('ceramic')),
                oval(-96,9,174,26,'#996041',edge='#f5ce8f',width=6),
                line('M-248 32Q-91 68 52 32','#744633',4)])
    return ''.join(out)


@lru_cache(1)
def apple():
    return ''.join([path('M0 -32Q-35 -49 -40 -17C-44 14 -22 44 3 33Q23 41 33 14C51 -23 23 -49 0 -32Z',ref('apple'),'#652322',2.3),
                    line('M-2 -27L5 -51','#703321',5),
                    path('M1 -40Q-8 -63 -31 -47Q-16 -34 1 -40Z','#8d9143'),
                    oval(-19,-14,7,12,'#fff0a3',.81,34)])


@lru_cache(1)
def top():
    return ''.join([path('M-37 -55Q-40 -27 -1 0Q36 -31 36 -55Z',ref('top'),'#4d222a',2),
                    rect(-5,-86,10,32,'#854122',5),oval(0,-54,37,13,'#f8b654'),
                    oval(0,-54,27,8,'#94371a'),
                    rect(-6,-86,12,33,ref('wood'),5),
                    line('M-34 -43Q0 -31 33 -44M-26 -28Q0 -20 25 -28','#ffd16e',4)])


@lru_cache(1)
def hand():
    # 同一条轮廓先抓桌上的果子，后握上枝条。手指在前，掌心在物件背面。
    return ''.join([path('M344 -115L100 -70Q63 -87 27 -72L-8 -53Q-31 -37 -20 -30Q-13 -25 -4 -32'
               'Q-46 -17 -29 -3Q-28 2 -11 -2Q-32 12 -14 20Q-4 22 26 7Q42 44 67 28L114 5L374 -13Z',
               ref('hand'),'#6b302a',2.3),
            path('M-4 11Q18 -15 49 -15L76 -52L65 -22C71 12 16 35 -9 27Q-23 20 -4 11Z',ref('hand'),'#743526',2),
            line('M-11 -33L25 -50L46 -55M-9 -2L24 -22M-9 18Q-3 8 13 7L16 15L0 22M49 -29Q65 -40 76 -36M110 -48L120 -29',
                 '#ac563b',2),
            line('M-18 -38L-8 -44M-25 -10L-11 -18M-8 15L4 10M51 -64Q74 -69 89 -62','#ffe8b4',3.3,.86),
            path('M151 -94L408 -132V12L171 24Z',ref('sleeve'),'#3a2230',3),
            line('M165 -87L181 18M174 -87L191 17M192 -90L209 12','#f7bd71',4),
            line('M217 -59L368 -83M220 3L258 -19L303 -6','#183148',4,.7)])


def pantry(t,m):
    lift=at(t,m['take']-.13,m['play']-m['take']+.23)
    arm=pulse(t,m['cellar']-.47,m['play']+.73,.98)
    x=-44+366*lift
    y=-19-101*sin(lift*pi)-61*lift
    speed=at(t,m['play']-.2,m['cheat']-m['play']+.5)
    toy=at(t,m['trade']-.22,m['toy']-m['trade']+.78)
    roll=sin(9*t)*speed
    p=[room(),g(apple(),-163,-25,angle=-20),g(apple(),-218,-12,13,.76),
       g(apple(),-101,-46,26,.94),g(apple(),x,y,11*lift,.93),
       oval(155-toy*133,63,45,9,'#593026',.64),
       g(top(),155-toy*133,61,7*roll-15*(1-speed),1.04),
       g(hand(),x+314*(1-arm),y-41*(1-arm),-2,scale=.84),
       oval(5,24,145,126,ref('aura'),toy*.36)]
    # 旋转陀螺的漆面亮斑和落在桌上的影子随倾角移动。
    p.append(oval(155-toy*133+23*sin(t*18),20,3.2,5,'#fff4b9',speed*.9))
    return ''.join(p)


@lru_cache(1)
def orchard():
    p=[rect(-386,-378,786,768,ref('night')),
       oval(-114,-146,187,178,ref('moon'),.94),oval(-114,-146,36,36,'#ffebb1')]
    rng=Random(713)
    for i in range(60):
        x=rng.randrange(-255,268);y=rng.randrange(-284,-24)
        p.append(oval(x,y,1.3,1.3,'#e6f2da',rng.uniform(.4,.9)))
    p.extend([path('M-343 59Q-232 -48 -146 -5Q-86 -34 -48 -12T82 -31T342 14V128H-343Z','#31516a'),
              path('M-329 75L-173 20L-71 55L156 16L327 38V177H-332Z','#193847'),
              rect(-305,86,636,78,'#87715b'),rect(-305,79,636,12,'#344454'),
              path('M-368 163Q-156 137 32 153T348 124V333H-387Z',ref('moss'))])
    for i in range(44):
        x=-282+i*13
        p.append(line(f'M{x} 80l-9 11','#9ea89a',1.5))
    for i in range(65):
        x=rng.randrange(-277,278)
        p.append(line(f'M{x} 161l{rng.randrange(-13,15)} {-rng.randrange(5,24)}','#304b37',2))
    return ''.join(p)


@lru_cache(1)
def maple():
    p=[path('M123 222Q157 190 127 86Q115 53 120 19L74 -52L36 -138L98 -68L140 -14L124 -140'
            'L151 -171L151 -95L203 -203L160 -62L165 6C129 72 210 155 191 201L220 223Z',ref('bark')),
       path('M138 23Q83 -33 -79 -44Q-135 -45 -172 -136Q-151 -79 -101 -71L-57 -97L-69 -64Q79 -60 144 -6Z',ref('bark')),
       line('M127 13Q63 -40 -93 -52M134 -48L121 -83M146 36L159 137M167 179L157 214','#938057',3,.82)]
    rng=Random(890)
    for i in range(130):
        x=rng.uniform(-216,264)
        y=rng.uniform(-284,-71 if x<61 else -117)
        if (x+114)**2+(y+146)**2<60**2:continue
        p.append(g([path('M0 0Q-15 -27 33 -35Q37 -3 0 0Z',rng.choice(['#285544','#417054','#334b40','#183c34'])),
                    line('M-4 4L20 -19','#b2ad69',1.5,.66)],
                   x,y,rng.uniform(-70,210),rng.uniform(.49,1.27)))
    return ''.join(p)


@lru_cache(1)
def pear():
    return ''.join([path('M0 -29Q-10 -30 -14 -9C-49 35 39 47 17 0Q10 -9 9 -21Q8 -28 0 -29Z',ref('pear'),'#674721',1.6),
                    line('M-1 -27Q0 -35 5 -43','#72421e',4),
                    path('M3 -39Q-8 -52 -21 -42Q-7 -35 3 -39Z','#97a749'),
                    oval(-9,-1,4,7,'#ffedb0',.91,28)])


def shake(t,m):
    u=t-m['shake']+.23
    return pulse(t,m['shake']-.23,m['nothing']+.21,.52)*sin(u*10)*3.5


def limb(x,y,a):
    v=a*pi/180
    return (x-142)*cos(v)-(y-213)*sin(v)+142, (x-142)*sin(v)+(y-213)*cos(v)+213


FRUIT=[(-138,-82,-190,166),(-75,-26,-82,184),(35,-27,44,189),
       (-31,-111,-12,153),(9,-142,109,170)]


def drop(i,t,m):
    x,y,X,Y=FRUIT[i]
    start=m['shake']+.14+i*.38
    a=shake(min(t,start),m)
    x,y=limb(x,y,a)
    # 离枝以后停止跟树摆动。下落、回弹、滚动沿同一条轨迹。
    u=max(0,t-start)
    duration=sqrt((Y-y)/632)
    v=min(1,u/duration)
    bounce=max(0,u-duration)
    xx=x+(X-x)*v*.73+(X-x)*.27*at(bounce,0,.67)
    yy=y+632*(duration*v)**2-29*abs(sin(bounce*11.7))*exp(-3.8*bounce)
    return xx,yy,a+(-1)**i*(19*v+48*at(bounce,0,.54))


def grove(t,m):
    a=shake(t,m)
    p=[orchard(),g(g(maple(),-142,-213),142,213,a)]
    for i in range(len(FRUIT)):
        x,y,b=drop(i,t,m)
        p.extend([oval(x,FRUIT[i][3]+25,29,7,'#081c22',.51*at(y,98,68)),
                  g(pear(),x,y,b)])
    arm=pulse(t,m['night']-1.08,m['nothing']+.93,1.)
    x,y=limb(48,-30,a)
    p.extend([g(hand(),x+306*(1-arm),y,21,1.24),
              mote(t,501,20,-188,21,410,232,.31,.61)])
    return ''.join(p)


ARCH='M-289 266V11A289 289 0 0 1 289 11V266Z'


@lru_cache(1)
def surround():
    p=[line(ARCH,'#201724',28),line(ARCH,'#9a6745',17),line(ARCH,'#f2bf76',3.4)]
    for i in range(15):
        p.append(g(path('M-22 -302L-18 -287L14 -287L21 -302Z','#955d3e','#291f2d',2),0,11,12*i-84))
    for j in (-1,1):
        p.append(g([rect(-21,0,42,267,ref('column')),
                    rect(-28,-6,56,14,ref('wood'),2),
                    rect(-26,244,52,24,ref('column'))],289*j,0))
    p.append(rect(-318,256,636,34,ref('wood'),6))
    return ''.join(p)


def paint(lib,t,d,m):
    defs=[gradient('plaster',['#7d4737','#3e2631','#17131e'],True),
          gradient('wall',['#482234','#a8593d','#522637']),
          gradient('clay',['#512232','#d27436','#743134'],horizontal=True),
          gradient('column',['#402332','#b3734c','#683741','#24192e'],horizontal=True),
          gradient('wood',['#d08245','#864030','#50252d']),
          gradient('board',['#bf6c38','#e59a5b']),
          gradient('apple',['#ffb84e','#ce402c','#7a2032']),
          gradient('ceramic',['#fff0bb','#995136']),
          gradient('top',['#6b2e22','#eba251','#7e2d20'],horizontal=True),
          gradient('hand',['#ffc787','#dc8750','#8f4534']),
          gradient('sleeve',['#326071','#397487','#163546']),
          gradient('night',['#0c1839','#305779','#85867a']),
          gradient('moon',[('#f3eec1',.9),('#ebe6d4',.17),('#c4e2ff',0)],True),
          gradient('moss',['#4a6049','#1e3538']),
          gradient('bark',['#755035','#382637','#251e36'],horizontal=True),
          gradient('pear',['#f9e986','#daa632','#925124']),
          '<clipPath id="window"><path d="'+ARCH+'"/></clipPath>']
    out=[rect(-112,-77,1827,1086,ref('plaster'))]
    for x,scene in ((440,pantry),(1160,grove)):
        out.append(g(['<g clip-path="url(#window)">',scene(t,m),'</g>',surround()],x,428))
    line_end=lerp(149,1451,at(t,m['line']-.61,m['book1']-m['line']+.85))
    out.extend([line(f'M149 717H{line_end}','#ffcf71',4),node(line_end,717,5),
                mote(t,814,36,263,362,1024,371,.39)])
    # 移动镜头沿金线越过中柱，门楣和墙随镜头移出，最后一起回到画面。
    close=at(t,m['book1']-.51,m['cellar']-m['book1']+.37)
    move=at(t,m['book2']-.77,m['night']-m['book2']+.94)
    back=at(t,m['nothing']+.16,m['get']-m['nothing']-.04)
    u=close*(1-back)
    z=1+.82*u
    return canvas(lib,defs,[g(out,800-z*(800+u*(move*720-360)),450-z*(450+11*u),scale=z)])
