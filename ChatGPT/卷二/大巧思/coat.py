"""一块石头、一条街、一件旧衣。窗纸渐亮，小小的影子被举起来，旧衣在绳上轻轻晃。"""
from .draw import *


@lru_cache(1)
def street():
    p=[rect(-160,-147,1918,1295,ref('sky')),oval(433,188,58,58,'#ffde9b'),
       oval(433,189,252,224,ref('aura'),.62),
       path('M-80 247L161 176L247 209L303 199L475 307L624 232L828 326V618H-80Z','#524f66'),
       rect(-100,465,1820,594,ref('road'))]
    rng=Random(902)
    for j in range(15):
        p.append(line(f'M453 457L{-1904+j*491} 960','#1b283b',3,.72))
    for y in (480,502,538,592,672,788,940):
        p.extend([line(f'M-90 {y}H1765','#182434',4,.84),
                  line(f'M-73 {y+4}H1745','#d79c73',2,.41)])
    for i in range(11):
        x=-19+i*182;y=rng.randrange(597,853)
        p.append(oval(x,y,rng.uniform(70,220),rng.uniform(9,30),'#182d46',.52))
    for s in (-1,1):
        for j in range(5):
            k=.32+j*.22
            x=454+s*119*(1+j*.84)
            y=484+j*28
            home=[rect(-88,-221,185,221,'#63545c'),rect(-79,-201,166,196,'#a7806c'),
                  path('M-143 -196L-34 -269H57L134 -196Z','#252b43'),
                  line('M-132 -191H125','#e4ab66',4),
                  rect(-51,-144,96,144,'#362435'),rect(40,-152,32,53,'#493444'),
                  rect(-44,-135,78,129,'#754442')]
            p.append(g(home,x,y,scale=k))
    p.extend([path('M701 135L1450 123L1711 247V686L706 559Z',ref('wall')),
              rect(704,189,818,439,'#a1725e'),rect(732,525,762,106,'#704648'),
              rect(709,179,44,467,ref('cedar')),rect(1415,149,53,528,ref('cedar')),
              path('M607 203Q742 190 811 78L1421 67L1721 198L1596 233L752 225Z','#1f2e41'),
              line('M682 211L1517 225M723 212L799 125M1429 92L1644 207','#b18964',4),
              rect(744,225,671,20,'#563335'),rect(747,239,671,8,'#e29b61'),
              rect(1108,278,240,341,'#482731'),rect(1117,291,221,324,ref('cedar')),
              rect(1225,293,7,317,'#422132'),rect(1075,605,313,46,'#55434a'),
              rect(1096,590,278,21,'#795347'),rect(1044,647,367,28,'#765b53'),
              line('M1099 591H1367M1078 607H1379M1054 647H1408','#e2ae72',3)])
    for x in (1195,1261):
        p.append(oval(x,458,13,13,'none',edge='#c18440',width=5))
    for x in range(838,1483,29):
        p.append(line(f'M{x} 92l-46 102','#67707c',2.3,.67))
    for x in (858,1265):
        p.append(g([line('M0 -41V4M0 56V91','#522635',4),oval(0,27,32,39,'#b64131'),
                    rect(-19,-16,38,9,'#7b362a',3),rect(-18,61,36,7,'#78333a',2)],x,235))
    return ''.join(p)


def glass(t,lamp,play):
    p=[rect(-135,-127,270,245,'#582b2c'),rect(-123,-114,246,216,'#272838'),
       rect(-117,-109,234,206,ref('lamp'),alpha=lamp)]
    # 窗纸后的两道影子。大人的手和小孩的身子一起升起再落下。
    y=14-play*(37+18*sin(t*3.6))
    figures=[path('M-94 97Q-91 18 -59 -3Q-23 -12 -8 97Z','#623632'),
             oval(-54,-8,23,31,'#603535'),oval(-71,-33,16,16,'#603535'),
             line(f'M-50 21Q-16 79 49 {y+21}M-57 36Q-21 77 24 {y+33}','#603535',16),
             g([oval(0,-8,19,21,'#753734'),oval(2,24,22,24,'#753734'),
                line('M-4 32L-33 42M14 31L24 47M-5 9L-29 3','#753734',9)],47,y,12*sin(t*3))]
    p.append(g(figures,alpha=lamp))
    for x in (-105,-11,90):
        p.append(rect(x,-111,14,211,'#553439'))
    for y in (-76,72):
        p.extend([rect(-120,y,240,9,'#653437'),line(f'M-116 {y}H117','#e49354',2.4)])
    p.extend([rect(-145,100,290,15,'#513037'),oval(-10,-11,278,240,ref('aura'),.26*lamp)])
    return g(p,929,412)


@lru_cache(1)
def cloth():
    p=[line('M-159 0L0 -59L159 0Z','#9a6943',8),
       line('M0 -55Q-4 -81 10 -81C24 -84 29 -99 10 -106Q-10 -111 -15 -95','#ab926a',7),
       path('M-35 -51L-125 -17L-217 105L-150 155L-94 81L-99 226Q-26 255 105 232L91 79L157 156L224 94L136 -7L41 -51Z',
            ref('shirt'),'#182b3d',4),
       path('M-44 -52Q-12 20 50 -52Q-7 -78 -44 -52Z','#25334b'),
       line('M-40 -48Q-4 36 45 -48M-91 211Q-17 232 98 217M-205 93L-146 136M146 142L211 86','#76acb9',5),
       line('M-97 32L-83 91L-92 208M96 40L83 83L94 215M-55 18L-29 158M-6 12L8 219','#16283b',4.7,.7),
       path('M21 115L82 112L87 178L28 185Z','#597c72','#22394b',2.6),
       '<path d="M27 121L77 117L81 172L34 179Z" fill="none" stroke="#ffcc81" stroke-width="2" stroke-dasharray="6 5"/>',
       line('M-85 -16L-127 3L-186 80M71 -23L130 10L161 45','#9cc9bf',3,.88)]
    for j in range(6):
        p.append(oval(1+1.5*j,28+31*j,4,4,'#f0cea4'))
    return ''.join(p)


def paint(lib,t,d,m):
    defs=[gradient('sky',['#182348','#91516a','#f9b664']),
          gradient('road',['#96644e','#3d4357','#1f2436']),
          gradient('wall',['#c39168','#805550','#33253a']),
          gradient('cedar',['#4a2531','#985035','#663334','#432334'],horizontal=True),
          gradient('lamp',['#f3a359','#ffe793','#ffbc5f']),
          gradient('light',[('#ffe5a2',.73),('#ed9565',0)]),
          gradient('shirt',['#142b4a','#567991','#35536d','#13263b'],horizontal=True)]
    night=at(t,m['alive']-.48,m['house']-m['alive']+.22)
    lamp=at(t,m['live']-.85,m['days']-m['live']+.98)
    play=at(t,m['laughter']-.57,.83)
    p=[street(),rect(-90,-110,1780,1160,'#112043',alpha=.49*night),
       glass(t,lamp,play),path('M819 520L1045 524L1387 928L624 902Z',ref('light'),alpha=.4*lamp)]
    for x in (858,1265):
        p.extend([oval(x,263,30,39,'#fc702a',.91*lamp),
                  oval(x,262,141,159,ref('aura'),lamp*(.69+.08*sin(t*3.4)))])
    p.extend([oval(566,705,151,26,'#161e2d',.67),
              path('M437 688L465 636L531 606L620 622L666 655L693 700L536 717Z','#41455a'),
              path('M437 688L465 636L531 606L620 622L562 651L488 667Z','#797375'),
              path('M531 606L620 622L666 655L563 656L488 667Z','#625b63'),
              line('M451 664L467 637L531 607L604 621M553 657L565 678L564 697','#d0a06d',3.4),
              oval(565,653,213,110,ref('aura'),.32*lamp)])
    near=1-at(t,m['stone']+.49,m['house']-m['stone']-.15)
    pull=at(t,m['street']-.22,m['coat']-m['street']+.36)
    push=at(t,m['days']-.21,m['point']-m['days']+.76)
    z=1.02+1.41*near+.47*push
    x=797-234*near+146*push;y=449+168*near-36*push
    # 晒衣绳在近景，随移镜先于远处的屋檐退出。衣架绕固定挂钩摆动。
    clothes=[line('M-570 -195Q-76 25 573 -117','#78543d',6),
             g(cloth(),0,23,5*sin(t*1.32)+2.1*cos(3*t),.83)]
    p.extend([g(clothes,1435-176*pull+27*push,404-34*pull+166*near,alpha=pull),
              mote(t,494,59,331,409,956,487,.66,.73)])
    return canvas(lib,defs,[g(p,800-x*z,451-y*z,scale=z)])
