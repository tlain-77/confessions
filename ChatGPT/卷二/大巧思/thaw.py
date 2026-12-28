"""拉丁原文与中文译句。石上冰消成水，镜头沿溪抬起，看见晨雾退去。"""
from .draw import *


@lru_cache(8)
def fir(seed):
    rng=Random(seed)
    out=[path('M-3 0L0 -148L3 0Z','#1a2e3e')]
    for j in range(8):
        y=-158+14*j
        w=11+j*4.1
        for s in (-1,1):
            pts=[(-4,y),(6,y+13),(w*.81,y+23),(w+2,y+29),(w*.5,y+27),
                 (w*.77,y+30),(5,y+26),(-2,y+22)]
            pts=[(p+rng.uniform(-2,2),q+rng.uniform(-2,2)) for p,q in pts]
            out.append(g([path(points(pts)+'Z','#254658' if s<0 else '#163149'),
                          path(points(pts[:4])+f'Q{w*.39} {y+26} -2 {y+8}Z',
                               '#b5d1d8' if s<0 else '#7697ae')],scale=s,sy=1))
    return ''.join(out)


@lru_cache(1)
def hills():
    out=[path('M-90 206L50 174L142 217L210 198L288 254L371 249L455 266L580 206L639 233L697 213L764 256L812 253L988 118L1017 136L1041 131L1174 224L1240 191L1280 201L1366 154L1678 334V567H-90Z',ref('frost')),
         path('M726 302L806 249L836 230L879 206L898 179L920 173L988 118L949 185L908 203L921 186L904 190L847 259L852 231Z','#ffe1bc'),
         path('M988 118L1017 136L1041 131L1174 224L1100 191L1069 163L1041 179L1036 146L1018 153L1025 177Z','#fff3d1'),
         path('M988 118L959 254L938 269L954 236L916 266L961 178Z','#4e6788',alpha=.71),
         path('M-70 246L99 281L131 272L218 314L281 303L378 326L453 318L563 373L738 279L779 292L866 236L905 263L934 241L1008 294L1077 283L1166 304L1220 275L1297 310L1488 200L1657 216V594H-70Z','#68859d'),
         path('M-70 243Q138 218 435 365Q622 412 743 395Q1181 215 1660 253V555H-70Z','#41647c')]
    rng=Random(698)
    for j in range(137):
        x=13*j-86
        y=301+98*cos((x-631)*.0037)+rng.uniform(-10,5)
        h=rng.randint(18,47)
        out.append(path(f'M{x} {y}l7 {-h}l6 {h*.77}l-2 -8l6 {h*.52}v20h-16Z','#3e6179'))
    out.append(path('M-90 313Q170 311 549 391T1214 330T1699 256V598H-90Z','#284b62'))
    # 溪岸铺雪，远水从松林之间出谷。
    out.extend([path('M-75 375Q444 366 608 414T1062 391T1681 308V696H-75Z',ref('snow')),
                path('M705 416Q1170 388 908 447T1242 466Q808 490 1061 511T1632 565L1617 931H-60V587Q20 544 581 511T462 463T705 416Z',ref('stream'))])
    for i,(x,y,s) in enumerate([(-25,415,1.58),(92,409,1.17),(207,408,1.38),(283,402,1.06),
                                 (385,410,.76),(440,419,.54),(1259,396,.67),(1318,389,.99),
                                 (1406,392,1.41),(1480,375,1.03),(1579,373,1.79)]):
        out.append(g(fir(i%5),x,y,rng.uniform(-3,3),s))
    out.extend([path('M-38 381Q296 458 380 416T769 453Q357 463 -38 613Z',ref('snow')),
                path('M1640 361Q1452 339 1265 400Q994 455 1083 473L1692 554Z',ref('snow'))])
    return ''.join(out)


def valley(t,light,clear):
    # 天空、晨光、山峦与照在雪上的亮色分层，太阳能从山脊背后自然出来。
    sun=392-210*light
    out=[rect(-71,-61,1742,998,ref('sky')),oval(510,sun,451,443,ref('aura')),
         oval(510,sun,54,54,'#fff2cf')]
    rng=Random(27)
    for i in range(17):
        x=rng.uniform(12,1515)+t*2.5
        y=rng.uniform(118,267)
        out.append(g(path('M-149 0Q-43 -10 0 -3Q31 -19 79 -5L175 0Z','#ffdebb',alpha=.58),
                     x,y,rng.uniform(-6,0),rng.uniform(.12,.72)))
    out.extend([hills(),rect(-69,-64,1730,978,'#162a4c',alpha=.55*(1-light)),
                oval(510,sun,534,523,ref('aura'),.72*light)])
    # 岚气在冰块后面，不遮住近处冰的轮廓。镜头抬起时，露出一层层山背。
    for i in range(16):
        sign=(-1)**i
        x=rng.uniform(311,1186)+sign*(320*clear+6*t)
        y=rng.uniform(237,397)
        width=rng.uniform(163,478)
        out.append(oval(x,y+9*sin(i+t*.6),width,width*.24,ref('mist'),(.88-.84*clear)))
    return ''.join(out)


@lru_cache(1)
def rock():
    out=[oval(790,715,578,67,'#1c3948',.84),
         path('M234 708Q216 693 256 660L314 569L409 533L532 519L926 516L1057 498L1148 519L1267 566L1334 650L1306 723L1161 747L981 724L835 754L583 739L490 752Z',ref('stone')),
         path('M314 569L409 533L532 519L926 516L1057 498L1148 519L1267 566L1098 606L831 604L740 628L410 612Z','#8c9aa8'),
         path('M313 571L457 627L492 750L232 708Z','#526c7b'),
         path('M913 634L1062 618L1088 651L1109 611L1267 566L1300 612L1134 663L1086 737L980 720Z','#345262'),
         line('M272 654L317 569L409 533L532 519M1081 505L1148 519L1267 566M665 617L737 627L826 605','#c2e6e7',4.1,.76)]
    rng=Random(352)
    for i in range(47):
        x=rng.uniform(356,1205);y=rng.uniform(552,713)
        out.append(line(f'M{x} {y}l{rng.uniform(7,55)} {rng.uniform(-6,3)}','#d4edf3',rng.uniform(1,3.2),rng.uniform(.12,.32)))
    return ''.join(out)


def ice(t,light,thaw):
    # 冰块侧面向内退，顶面沉降。气泡、裂纹与内部折光沿同一组参考点收缩。
    w=(1-thaw)**.63
    h=1-thaw
    if not h:return ''
    face='M-222 -295Q-231 -289 -224 -208L-216 -21Q-141 3 40 3L146 -17L146 -283Q103 -315 -222 -295Z'
    side='M146 -17L263 -83L257 -340L146 -283Z'
    top='M-222 -295L-119 -352L257 -340L146 -283Z'
    out=[oval(33,-36,288,66,'#243d4d',.64),
         path(face,ref('blue'),'#b8edff',3),path(side,ref('turq'),'#75c2c9',3),
         path(top,ref('shine'),'#f7fdff',4),
         path('M-222 -293L-216 -21L-154 -91L-133 -170L-154 -265Z','#e9fcff',alpha=.35),
         path('M146 -283L125 -87L60 -34L101 -272Z','#e6ffff',alpha=.31),
         path('M-95 -243L74 -155L-169 -42L-79 -112L-134 -149Z','#259bcb',alpha=.28),
         line('M-156 -258L-119 -175L-56 -154L-40 -84M-56 -154L-69 -173L-64 -192M88 -36L104 -93L46 -135L-17 -149M69 -119L107 -165L123 -201','#f9ffff',3.1,.57),
         line('M-205 -173L-208 -268Q-205 -281 -185 -279L-120 -276M-207 -153L-206 -136M118 -78L115 -47L-14 -27M171 -153L179 -245L211 -284','#effdff',5,.91)]
    rng=Random(274)
    for i in range(32):
        x=rng.uniform(-173,122);y=rng.uniform(-245,-37);r=rng.uniform(2.1,8.5)
        out.extend([oval(x,y,r,.85*r,'#d5fbf8',.32,edge='#dbf8ff',width=1.5),
                    oval(x-r*.33,y-r*.31,.42*r,.21*r,'white',.74)])
    out.extend([path('M-222 -295L-119 -352L257 -340L146 -283Z','#ffe2a6',alpha=light*.52),
                line('M-218 -291L-125 -344L80 -338M137 -284L243 -330','#fffde4',6),
                oval(-184,-266,183,144,ref('aura'),light*.83)])
    return g(out,774,572,scale=w,sy=h,alpha=sat(h*4))


def wet(t,thaw):
    out=[path('M-413 7Q-425 -39 -201 -42C-88 -87 72 -61 255 -36Q410 -21 381 -5Q348 11 280 8C246 35 142 24 114 30Q65 57 -52 38C-143 48 -120 30 -185 31Q-340 43 -413 7Z',
              ref('puddle'),'#d4ebdf',2.4)]
    for i in range(4):
        a=(.39*t+.25*i)%1
        out.append(oval(7,9,347*a,27*a,'none',.67*(1-a),edge='#fdf8d1',width=2.2))
    out.extend([line('M-360 -6Q-298 -25 -176 -22M-111 26Q-43 43 72 29M164 10Q307 5 327 -3','#fff9dc',3,.84)])
    return g(out,805,555,scale=.33+.67*thaw,sy=.6+.36*thaw,alpha=sat(3*thaw))


def paint(lib,t,d,m):
    defs=[gradient('sky',['#567ca1','#e2a774','#ffda8c','#f5deb9']),
          gradient('mist',[('#eaf5f7',.92),('#dae9fc',.55),('#e7f3fc',0)],True),
          gradient('frost',['#baafad','#778eac','#dbe1e4']),
          gradient('snow',['#d7e9f1','#a0b4c1','#638396']),
          gradient('stream',['#879faf','#31586d','#508d99','#263e4d']),
          gradient('stone',['#537289','#223850','#172731']),
          gradient('blue',['#95d7ed','#66b1cc','#417aaf','#7bd2d9']),
          gradient('turq',['#6fc4d4','#277599','#194f79','#478ca2']),
          gradient('shine',['#c3def2','#e9f8ff','#d4f4f8']),
          gradient('puddle',['#88c5cb','#407b93','#316980','#8fc7c9'])]
    light=at(t,m['origin'],m['ice']-m['origin']+1.43)
    thaw=at(t,m['melt']-.53,m['translation']-m['melt']+1.12)
    clear=at(t,m['cloud']-.16,m['verse']-m['cloud']+.18)
    rise=at(t,m['translation']+.39,m['isaiah']-m['translation']-.31)
    out=[valley(t,light,clear)]
    rng=Random(140)
    for i in range(63):
        x=rng.uniform(-60,1620)
        y=rng.uniform(615,822)
        a=(.1*t+i*.13)%1
        out.append(oval(x+66*a,y+6*sin(t+a),rng.uniform(11,71),1.7,'#feefbf',
                        (.15+.34*light)*sin(a*pi)))
    out.extend([rock(),wet(t,thaw),ice(t,light,thaw),
                rect(-73,-56,1753,970,'#223a5c',alpha=.3*(1-light)),
                oval(412,351,579,481,ref('aura'),.52*light),
                mote(t,67,36,16,152,1566,707,1,.42)])
    # 近景枝叶沿溪岸伸入。融化时，视野降到石面上的水纹。
    near=[g(fir(7),-72,1014,11,4.77),g(fir(1),1692,1058,-12,4.82)]
    close=at(t,m['sin']-.9,m['translation']-m['sin']+.95)
    z=1.07+.35*close+.73*rise
    y=433+104*thaw-261*rise
    return canvas(lib,defs,[g(out,800-z*(800-34*rise),443-z*y,scale=z),
                            g(near,800*(1-z),473*(1-z)+280*rise,scale=z)])
