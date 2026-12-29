"""两次讲述，同一个炉子。第二次讲述中被省去的那一步，落在金牛犊肩头的凿痕上。"""
from .draw import *


@lru_cache(1)
def mountain():
    p=[rect(-84,-102,1820,1183,ref('sky')),oval(914,269,394,370,ref('aura')),
       oval(914,269,83,83,'#ffeda4'),
       path('M-65 267L146 167L220 203L368 124L659 293L837 215L968 283L1209 115L1296 139L1391 81L1738 281V599H-85Z','#ae6951'),
       path('M-84 318L110 229L187 254L291 160L368 124L346 157L331 151L252 250L293 220L251 338L383 287L457 239L451 324L621 223L791 348L969 337L1130 212L1253 152L1445 282L1645 211V596H-84Z','#774550'),
       path('M-32 438L93 349L220 367L325 307L743 403L894 371L1023 380L1184 332L1254 373L1588 263L1666 316V815H-36Z','#4f3042'),
       path('M-86 486Q367 386 770 453Q1187 495 1689 386V1000H-86Z',ref('sand'))]
    rng=Random(227)
    for x in (53,164,330,470,654,740,858,1034,1350,1410,1534):
        p.append(g([oval(0,0,83,8,'#452532',.57),
                    path('M-75 -1L-32 -64L29 -48L83 -1Z','#9e5240'),
                    path('M-69 -3L-32 -64L3 -2Z','#e89c5d'),
                    path('M-51 -2L-33 -49L-19 -2Z','#472531'),
                    line('M-87 0L-32 -65L30 -48L96 -1','#ffbc76',1.8)],
                    x,rng.uniform(425,502),scale=rng.uniform(.43,1.23)))
    for i in range(86):
        x=rng.uniform(-70,1644);y=rng.uniform(511,757)
        p.append(oval(x,y,rng.uniform(5,37),rng.uniform(1,4),'#f2be70',rng.uniform(.09,.43)))
    p.extend([path('M-10 617Q492 585 931 635L1611 586V1004H-30Z',ref('rock')),
              line('M-5 623Q176 594 580 616M20 687L187 658L211 679L398 652M613 750L707 706L817 734L756 790','#4d2e37',3.7)])
    return ''.join(p)


@lru_cache(1)
def furnace():
    p=[oval(0,53,307,62,'#281623',.65),
       path('M-211 -21Q-213 59 -120 76Q7 113 129 74Q207 50 211 -21Z',ref('clay')),
       oval(0,-18,211,65,'#c06e38'),oval(0,-19,185,51,'#5a2523'),oval(0,-14,174,39,'#ff8731')]
    rng=Random(310)
    for j in range(21):
        p.append(g(path('M-88 -26L67 -16L94 1L-86 16Z',rng.choice(['#673129','#b54822','#ea6a24']),'#f59836',2.5),
                   rng.uniform(-88,87),rng.uniform(-35,4),rng.uniform(-16,18),rng.uniform(.5,.86)))
    for j in range(11):
        angle=pi*(j+.5)/11
        p.append(g([path('M-34 -9L-21 -24L29 -19L37 8L21 35L-25 30Z',ref('clay'),'#542830',2),
                    path('M-34 -9L-21 -24L29 -19L11 0Z','#e29550')],
                   193*cos(angle),54*sin(angle)-7,5*sin(j*2)))
    return ''.join(p)


def fire(t,bright):
    out=[furnace(),oval(0,-126,357,355,ref('flame'),.72+.25*bright)]
    for i in range(16):
        a=i*3.31+t*(5+i%3)
        x=133*sin(i*4.2)
        h=(127-36*cos(i*3)+47*sin(a))*(1+.45*bright)
        w=23+13*cos(i*7)
        d=f'M{-w} 0C{-w-20} {-h*.32} 10 {-h*.46} {18*sin(a)} {-h}Q{1.36*w} {-h*.52} {w} 0Z'
        out.append(g(path(d,ref('tongue'),alpha=.84),x,-13+10*sin(i),9*sin(a*.69)))
    for i in range(41):
        f=(t*(.47+i%3*.22)+i*.457)%1
        out.append(oval(142*cos(i*14)+34*sin(t*4+i)*f,-33-f*323,2.7,5,'#ffda89',
                        sin(pi*f)*(.75+.24*bright),17*sin(t*2+i)))
    return g(out,416,605)


@lru_cache(1)
def calf():
    # 牛犊面向炉子，肢体在同一底座，明暗由左方的炉火决定。
    p=[line('M130 -137Q209 -121 197 -23','#bc7330',11),
       path('M198 -42Q205 -23 223 -8Q197 12 185 -18Z','#995028','#542c30',2)]
    for x,y in ((-112,-6),(93,-6),(-72,10),(135,10)):
        p.append(g([path('M-22 -101L-11 -58L-16 -24L-21 -8L-29 1H8L12 -44L23 -97Z',
                         ref('gold' if y==10 else 'old'),'#7e3e26',2.2),
                    path('M-21 -14H11L9 2H-29Z','#8e4a25'),
                    line('M-7 -71L-6 -27M-20 -13H6','#ffdb7f',3)],x,y))
    p.extend([path('M-135 -131Q-126 -187 -76 -189L68 -185Q155 -204 170 -145C186 -95 155 -48 117 -64Q87 -79 72 -76Q-28 -52 -77 -81Q-144 -54 -135 -131Z',ref('body'),'#793e21',3),
              path('M-116 -155Q-107 -188 -49 -180L80 -177Q136 -186 154 -160Q56 -142 -21 -149Q-90 -132 -116 -155Z','#ffeaa0',alpha=.74),
              path('M-138 -100Q-154 -139 -179 -184L-102 -216Q-75 -173 -50 -159L-51 -97Q-116 -57 -138 -100Z',ref('gold')),
              line('M-152 -148Q-112 -147 -88 -181M-147 -138Q-116 -131 -82 -168','#8b471d',5),
              line('M-152 -143Q-112 -137 -85 -176M-28 -168Q21 -174 64 -161M123 -169L142 -159','#fff2ac',4),
              path('M-169 -208Q-205 -215 -207 -259Q-196 -240 -150 -237L-128 -200Z',ref('gold'),'#955427',2),
              path('M-159 -197Q-189 -228 -226 -206Q-212 -184 -170 -180Z','#c57c2d','#803c21',3),
              path('M-189 -209Q-146 -252 -109 -212Q-87 -192 -113 -160L-169 -129Q-210 -122 -225 -158L-198 -180Z',ref('gold'),'#824023',2.5),
              path('M-125 -192Q-75 -223 -61 -187Q-91 -161 -125 -192Z',ref('body'),'#8a421e',2.4),
              path('M-146 -214Q-94 -221 -88 -262Q-79 -209 -117 -194Z',ref('body'),'#6b331e',2.3),
              oval(-208,-151,28,19,'#bf7429',angle=-9),oval(-221,-157,5,4,'#6c331d'),
              line('M-216 -139Q-205 -136 -190 -144M-186 -196Q-168 -211 -155 -190','#72371d',3.5),
              oval(-170,-185,8,7,'#321c22'),oval(-173,-188,2.7,2.7,'#fff2ac'),
              line('M-119 -186L-81 -193M-191 -190L-206 -171M-98 -114Q-76 -94 -69 -107','#ffe99a',3.2)])
    return ''.join(p)


@lru_cache(1)
def tools():
    return ''.join([path('M0 0L-16 -34L-19 -146L12 -147L12 -34Z',ref('steel'),'#362332',2),
                    rect(-22,-169,38,86,ref('handle'),7),
                    rect(-23,-169,40,14,ref('gold'),3),rect(-23,-99,40,12,ref('gold'),3),
                    line('M-8 -75L-6 -28','#e4e1d4',3)])


@lru_cache(1)
def hammer():
    return ''.join([rect(-20,-12,235,25,ref('handle'),8),rect(-46,-56,70,101,ref('steel'),5),
                    rect(-51,-61,80,12,'#c6c4ad',3),rect(-48,38,74,13,'#755449',3),
                    line('M-35 -37V25M46 -6L200 -6','#ffe6a7',4,.69)])


def work(t,m,truth):
    out=[oval(1075,623,337,64,'#1c1220',.66),
         path('M766 579H1393L1364 660H801Z',ref('bronze')),
         rect(749,566,657,30,ref('body'),5),rect(779,650,601,26,ref('body'),5)]
    reveal=at(t,m['ask']-.16,m['calf']-m['ask']+.4)
    cut=at(t,m['make'],m['calf']-m['make']+.87)
    marks=[line(f'M{j*16} -127l8 11l10 -12','#89451f',5,at(cut,j*.14,.17)) for j in range(5)]
    out.append(g([calf(),*marks],1074,541,scale=1.51,alpha=reveal))
    swing=pulse(t,m['ask']-.44,m['question']+.19,.66)
    tip=at(t,m['make']-.47,m['calf']-m['make']+.68)
    x=1074+118*tip;y=360
    # 刻刀以尖端作支点。金属相碰的一瞬间，肩上的短凿痕一笔笔出现。
    a=-((t-m['make'])*2.34)%1
    hit=sin(pi*a)**2
    out.extend([g(tools(),x,y,32,1,swing),g(hammer(),x+93,y-188-53*hit,5-15*hit,1,swing),
                oval(x,y,73,75,ref('aura'),(1-hit)*swing)])
    for i in range(6):
        out.append(oval(x+72*cos(i)*a,y+49*sin(i)*a,2,3,'#ffe680',swing*sin(pi*a)))
    show=(1-swing)*at(t,m['question']-.44,.9)
    out.extend([oval(1058,696,312,16,'#211326',.56*show),g(hammer(),1118,696,-7,.89,show),
                g(tools(),883,686,98,1.08,show),oval(1067,680,350,91,ref('aura'),.56*truth)])
    return ''.join(out)


def tale(t,m):
    rings=[]
    for i in range(6):
        x=sat((t-m['offer']+.74-.17*i)/(m['fire']-m['offer']+.47))
        rings.append(g([oval(0,0,27,21,'none',edge='#9e451d',width=9),
                        oval(0,0,27,21,'none',edge='#ffe586',width=5)],
                       48+380*x+8*i,219+328*x*x-80*sin(pi*x),326*x+17*i,
                       1,sin(pi*x)**.47,sy=.53+.43*cos(6*x)))
    appear=pulse(t,m['spring']-.41,m['out']+.91,1.32)
    lift=at(t,m['spring']-.25,m['like']-m['spring']+.53)
    p=[]
    for i in range(12):
        g1=(t*.37+i*.28)%1
        p.append(oval(sin(i*5.19+t)*61,-277*g1,87+114*g1,89+22*g1,ref('smoke'),sin(pi*g1)*.46))
    p.append(g(calf(),0,-142*lift,-8+8*lift,.41+.55*lift,.75))
    rings.append(g(p,411,521,scale=1.1,alpha=appear))
    return ''.join(rings)


def paint(lib,t,d,m):
    defs=[gradient('sky',['#19223c','#ae5360','#fdad61','#efbb6b']),
          gradient('sand',['#bf6b44','#79403e','#331d2e']),
          gradient('rock',['#8a5044','#361e30','#17162b']),
          gradient('clay',['#c5743f','#8d4331','#48252c']),
          gradient('flame',[('#ffefa4',.85),('#ff5b18',.46),('#f61f16',0)],True),
          gradient('shade',[('#181126',.83),('#181126',.76),('#181126',0)],True),
          gradient('smoke',[('#ffe59e',.96),('#fbab74',.63),('#ffca83',0)],True),
          gradient('tongue',[('#ff4e16',.42),'#ffac28','#fff095']),
          gradient('handle',['#371427','#a3582a','#6b291d']),
          gradient('steel',['#362a34','#f7e2bc','#9a857b','#453447'],horizontal=True),
          gradient('gold',['#8d421c','#f9b439','#fff396','#db8522','#7e391a'],horizontal=True),
          gradient('body',['#ffe17b','#f8af36','#ffed7c','#da831f','#80351e']),
          gradient('old',['#ae5e1f','#683329']),
          gradient('bronze',['#894320','#b16d27','#613124'])]
    story=pulse(t,m['reply']-.27,m['fault']+.18,1.7)
    truth=at(t,m['out']-.43,m['fault']-m['out']+.95)
    burn=pulse(t,m['offer']-.66,m['out']+1.22,1.18)
    down=at(t,m['mount']-.42,m['ask']-m['mount']+.65)
    push=pulse(t,m['ask']-.55,m['reply']+1.59,1.91)
    camera=pulse(t,m['people']+.32,m['fault']+.08,2.74)
    p=[mountain(),rect(-50,-50,1720,1020,'#171a2c',alpha=.18*down+.31*story),
       work(t,m,truth),oval(1156,409,650,571,ref('shade'),.88*story),
       fire(t,burn),tale(t,m),mote(t,426,71,19,308,1491,421,.38,.66)]
    z=1+.29*push+.42*camera
    return canvas(lib,defs,[g(p,800-z*(800+215*push-199*camera),447-z*(364+83*down),scale=z)])
