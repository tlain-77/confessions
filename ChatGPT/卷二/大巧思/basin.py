"""一盆水。两只手上沾着的尘土散进水里，盆底那颗心上的墨迹还在。"""
from .draw import *


@lru_cache(1)
def table():
    rng=Random(518)
    out=[rect(-50,-80,1700,1060,ref('walnut'))]
    for j in range(8):
        y=j*144-51
        out.extend([line(f'M-20 {y}H1650','#160e1f',6),line(f'M-20 {y+4}H1650','#bd7e56',2,.44)])
        for i in range(10):
            x=rng.uniform(-570,1245);v=y+rng.uniform(8,139)
            out.append(line(f'M{x} {v}q121 -14 222 -4t398 1t298 -2','#ffba74',rng.uniform(.8,2.7),.14))
    cloth=[rect(-190,-721,380,1500,ref('cloth'))]
    for x in (-158,158):
        for i in (-17,0,17):
            cloth.append(line(f'M{x+i} -714V756','#f8c477',4 if i else 1.5,.76))
        for y in range(-620,620,29):
            cloth.append(g(path('M-10 0L0 -13L10 0L0 13Z','#a45338','#f8c477',1.6),x,y))
    out.extend([g(cloth,1265,491,16),oval(808,542,629,376,'#1a101b',.47),
                oval(800,526,529,311,'#100f17',.74),
                oval(800,487,536,305,ref('rim')),oval(800,454,565,313,ref('bronze'))])
    # 两侧的弧形耳与錾花外沿。
    for side in (-1,1):
        ear='M-34 -80C157 -182 159 172 -34 83'
        out.append(g([line(ear,'#24152a',43),line(ear,ref('rim'),35),line(ear,'#ffe598',3,.65),
                      oval(88,0,24,31,ref('bronze')),oval(87,0,11,17,'#883d25')],800+side*548,450,scale=side,sy=1))
    for r,c,w in [(555,'#ffdb8b',3),(542,'#804022',3),(519,'#ffdf99',5),(510,'#672927',3)]:
        out.append(oval(800,454,r,r*.553,'none',.9,edge=c,width=w))
    for j in range(96):
        a=j*pi/48
        out.append(g(path('M-10 0L0 -5L10 0L0 5Z','#ffd084' if j%2 else '#72382a'),
                     800+530*cos(a),454+293*sin(a),90+degrees(atan2(sin(a),.553*cos(a))),.91))
    out.extend([oval(800,454,505,279,ref('bowl')),oval(800,476,482,249,ref('pool')),
                oval(800,476,482,249,'none',edge='#ffe5ab',width=2.5,alpha=.75),
                line('M319 435Q339 317 559 251M427 641Q540 706 688 712M729 720L813 721','#ffecb4',4,.86)])
    return ''.join(out)


@lru_cache(1)
def jug():
    # 杯嘴在原点，水流从嘴边的最低点开始。
    p=[line('M-108 -69C-275 -188 -367 -132 -351 -67Q-338 -17 -258 -19','#4e2930',33),
       line('M-108 -69C-275 -188 -367 -132 -351 -67Q-338 -17 -258 -19','#e5985f',23),
       path('M-4 3Q-56 2 -71 46C-91 143 -284 139 -290 53Q-304 -7 -240 -34Q-193 -60 -218 -81L-174 -99L-76 -62Q-97 -23 -4 3Z',ref('clay'),'#502129',4),
       path('M-289 15Q-228 55 -88 26L-101 61Q-226 91 -286 51Z','#213447','#f0bd69',4),
       line('M-283 30Q-222 68 -96 44M-255 2Q-218 21 -144 17','#f3c975',3),
       line('M-259 -5Q-236 -31 -203 -28M-193 -28L-183 -29','#ffd599',7,.85),
       path('M-216 -81Q-218 -114 -141 -101Q-51 -90 0 0Q-36 -19 -108 -34Q-182 -45 -216 -81Z','#652c25','#ffd287',6),
       path('M-202 -82Q-172 -108 -111 -82Q-63 -66 -9 -9Q-128 -41 -202 -82Z','#281f28'),
       line('M-119 -61Q-49 -39 -2 -2','#ffcf89',5)]
    return ''.join(p)


@lru_cache(1)
def palm():
    # 从掌心向指尖看。五个指头和手腕是一条轮廓，另一手以中轴反射。
    outline=('M-106 682Q-77 361 -63 117Q-62 74 -88 43L-129 2Q-157 -19 -142 -31'
             'Q-131 -44 -108 -24L-75 -4Q-69 -26 -79 -90L-87 -156'
             'C-90 -190 -56 -192 -52 -163L-36 -73L-39 -188C-40 -217 -2 -216 -1 -186'
             'L3 -75L13 -169C16 -196 51 -190 48 -159L38 -64L57 -126'
             'C66 -150 94 -144 88 -115L78 -54Q73 12 58 57Q54 83 60 125L104 676Z')
    return ''.join([path(outline,ref('skin'),'#51282a',3.2),
        path('M-67 501L-60 112Q-52 76 -86 37L-129 -4Q-70 22 -54 -3Q-5 22 -28 75L-16 134Z','#fff1b5',alpha=.36),
        path('M16 93Q59 32 47 -18L79 -86Q66 13 56 61L77 434L40 320Z','#783229',alpha=.33),
        line('M-83 -156L-72 -81M-34 -187L-31 -94M18 -170L12 -83M63 -125L48 -76M-140 -22Q-136 -36 -110 -21','#ffe5ad',5,.79),
        line('M-76 -133L-58 -136M-69 -102L-54 -106M-29 -153H-9M-26 -114H-9M19 -138L39 -136M18 -111L35 -108M60 -104L76 -101M56 -82L68 -80M-111 8L-101 -8','#943d35',2,.79),
        line('M-65 -40Q-44 -2 -27 3Q-2 16 -14 55M-38 -41Q-6 -15 38 -29M-23 -11Q6 3 41 -7M-37 73Q-5 84 31 76','#9a493b',2.6,.72),
        line('M-34 89Q-9 96 28 91M-52 117Q-44 99 -40 133','#a94832',2,.49),
        path('M-92 261Q3 222 82 259L155 709H-152Z',ref('linen'),'#873e30',3),
        line('M-78 284Q2 249 71 276M-56 298L-74 533M46 278L69 491','#a57b57',4,.77)])


def hands(t,approach,clean,apart):
    out=[]
    for side in (-1,1):
        shift=(1-approach)*177+apart*168
        x=800+side*(149+shift*.84+4*sin(t*2.2))
        y=446+shift*.88+side*13*sin(2.5*t)
        a=-side*(17+4*sin(1.8*t)+9*apart)
        rng=Random(857+side)
        hand=[palm()]
        for j in range(54):
            u=rng.uniform(-43,38);v=rng.uniform(-58,47)
            s=at(clean,.008*j,.52)
            hand.append(oval(u+s*14,v+38*s,rng.uniform(1.4,8.1),rng.uniform(2,12),'#47343a',
                             (1-s)*rng.uniform(.44,.91),rng.randrange(140)))
        hand.extend([line('M-36 -176L-32 -148M62 -115L59 -104M-43 3Q-11 35 -42 49','#fffae1',3,.86*clean),
                     oval(-11,3,82,110,ref('aura'),clean*.44)])
        for j in range(13):
            u=(.48*t+j*.17)%1
            hand.append(oval(rng.uniform(-37,37),-30+113*u,2.3,4.8,'#fff8d5',sin(pi*u)*clean*.81,17))
        out.extend([oval(x,y+42,115,167,'#19323e',.35,a),g(hand,x,y,a,-side,sy=1)])
    return ''.join(out)


def pour(t,x,y,flow):
    if not flow:return ''
    w=flow*(15+1.6*sin(10*t))
    target=800+107*sin(2.38*t)
    shape=f'M{x-w} {y-7}Q{x+7} {y+41} {target-w} 420Q{target} 440 {target+w} 420Q{x+38} {y+35} {x+w} {y-4}Z'
    out=[path(shape,ref('water'),alpha=.94),line(f'M{x+4} {y}Q{x+30} {y+43} {target+6} 415','#f7ffef',4,flow*.78),
         oval(target,418,71,34,ref('foam'),flow)]
    rng=Random(617)
    for i in range(33):
        u=(i*.31+1.21*t)%1
        h=rng.uniform(26,95)
        xx=target+(-1)**i*rng.uniform(31,113)*u
        yy=418-4*h*u*(1-u)+u*u*rng.uniform(8,61)
        out.append(oval(xx,yy,2.6,5.3,'#f4fff2',sin(pi*u)*flow,(-1)**i*40*(1-2*u)))
    return ''.join(out)


def stain(t,show,close):
    shape='M0 80C-33 42 -125 -1 -92 -67Q-59 -116 0 -59Q48 -117 89 -74C138 -21 45 37 0 80Z'
    out=[oval(0,-2,177,137,ref('ink')),path(shape,'#341929','#57222e',4),
         line('M-80 -41Q-77 -76 -50 -76M35 39L20 55','#c87151',3,.73)]
    for i in range(13):
        out.append(oval(102*cos(i*8),87*sin(i*8)+4*sin(t+i),2+i%4,3+i%5,'#301929',.6))
    return g(out,800,469+3*sin(t*2),scale=.78+.27*close,alpha=show)


def paint(lib,t,d,m):
    defs=[gradient('walnut',['#44242c','#805240','#43222c']),
          gradient('cloth',['#722e34','#ad5040','#48172a'],horizontal=True),
          gradient('bronze',['#935033','#ffce77','#af6332','#f5bd63','#783a29']),
          gradient('rim',['#fcdb94','#bd6235','#582832']),
          gradient('bowl',['#633431','#d7a462','#8d4231']),
          gradient('pool',['#74a09b','#638a83','#214351'],True),
          gradient('clay',['#6e2629','#c55732','#f29a51','#9f422c','#512332'],horizontal=True),
          gradient('skin',['#cd6746','#ef9d67','#ffbf82','#dd8053','#95412f'],horizontal=True),
          gradient('linen',['#a7876c','#ffe1af','#ca9c75'],horizontal=True),
          gradient('water',[('#fff5c9',.93),('#8dd9e2',.71),('#9edbda',.64),('#feffdf',.92)],horizontal=True),
          gradient('foam',[('#fffeee',1),('#afeeee',.51),('#dcffed',0)],True),
          gradient('ink',[('#30142a',.95),('#49182c',.85),('#512439',0)],True)]
    approach=at(t,m['sentence']-.33,m['wash']-m['sentence']+.31)
    clean=at(t,m['clean']-.57,m['dust']-m['clean']+.62)
    apart=at(t,m['dust']-.38,m['inside']-m['dust']+.26)
    lift=pulse(t,m['cross']-.51,m['dust']+.4,1.22)
    flow=pulse(t,m['water']+.04,m['dust']+.01,.57)
    x=755+38*lift+86*sin(2.38*t+.6);y=-153+336*lift+4*sin(t*1.9)
    out=[table(),stain(t,at(t,m['deny']-.53,.92),apart)]
    for j in range(6):
        v=(t*.47+j/6)%1
        out.append(oval(800,465,403*v,196*v,'none',(.15+.64*flow)*sin(v*pi),
                        edge='#fbffe0',width=2.7-v))
    # 干净的水面映出窗框的十字，水流一落，倒影断开。
    shadow=pulse(t,m['sentence']-.34,m['blood'],.94)
    for j in range(27):
        x0=800+(3+flow*18)*sin(t*3+j*.65)
        out.append(rect(x0-(110 if 6<=j<=8 else 14),286+j*13,220 if 6<=j<=8 else 28,13.5,
                        '#2b2738',alpha=shadow*.57))
    out.extend([hands(t,approach,clean,apart),g(jug(),x,y,-14+25*flow),
                pour(t,x,y,flow),oval(480,301,705,429,ref('aura'),.21),
                mote(t,74,43,203,197,1174,590,.5,.53)])
    zoom=1+.11*at(t,m['blame'],m['clean']-m['blame']+.7)+.44*at(t,m['keep']-.21,d-m['keep']+.03)
    return canvas(lib,defs,[g(out,800-800*zoom,453-465*zoom,scale=zoom)])
