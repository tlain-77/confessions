"""《项脊轩志》的结尾。镜头从廊下进入月洞门，最后随一枚叶子落到空凳上。"""
from .draw import *


@lru_cache(1)
def courtyard():
    # 江南院墙背后，先是起伏的山色，再是屋脊和翘角。树与石凳共用这一张地面。
    out=[rect(170,-100,1760,785,ref('sky')),
         path('M160 249Q438 135 528 212T819 218Q881 147 994 189T1319 213Q1504 134 1871 233V521H160Z','#b99b80'),
         path('M156 276Q415 188 593 246Q765 156 966 263Q1104 201 1165 248T1341 247Q1521 193 1908 239V542H156Z','#82928b'),
         path('M164 303Q509 249 656 300Q779 215 886 253T1223 278Q1401 168 1886 220V503H164Z','#557b75'),
         rect(180,199,1703,154,ref('haze'))]
    for x,y,k in [(689,334,.82),(1372,304,1.2)]:
        out.append(g([rect(-177,26,340,140,'#e6c494'),
                      rect(-170,49,333,80,'#6b5140'),
                      path('M-242 -23Q-213 5 -117 -14Q-31 -13 90 -18Q163 -16 184 -39L193 -34Q160 -11 252 19Q213 43 132 35H-141Q-211 32 -259 5Q-225 14 -174 3Q-227 0 -242 -23Z','#37525a'),
                      line('M-252 5Q-147 43 135 29Q217 27 251 16M-231 -14Q-171 5 -109 -7L105 -12Q161 -11 183 -30','#c0aa81',3)],
                     x,y,scale=k))
    out.extend([rect(134,367,1790,215,ref('lime')),
                rect(134,467,1790,71,'#697570'),rect(134,480,1790,69,'#475b5b'),
                rect(134,341,1790,37,'#394649'),rect(134,377,1790,24,ref('eaves'))])
    rng=Random(96)
    for x in range(270,1880,16):
        out.extend([path(f'M{x} 339l-9 26h15l6 -26Z','#66716c'),
                    oval(x-1,366,8,5,'#263c40',edge='#8d9383',width=1.7),
                    line(f'M{x} 344l-6 15','#ccb58a',1.5,.75)])
    for x in (657,1393):
        panel=[rect(-98,-52,196,108,'#63594b',4),rect(-97,-54,194,104,'#425657',4),
               rect(-91,-48,182,92,'#223b40')]
        for i in range(-2,3):
            panel.append(g([line('M0 -47V-27L-16 -11V10L0 25V44M0 -27L16 -11V10L0 25M-18 -11H-16M16 10H18','#a49a78',4),
                            path('M-5 -1L0 -7L5 -1L0 5Z','#ad955e')],36*i))
        out.append(g(panel,x,426,scale=.88))
    for i in range(70):
        x=rng.randrange(350,1670)
        y=rng.randrange(390,453)
        out.append(line(f'M{x} {y}v{rng.randrange(6,18)}','#946c4e',rng.uniform(1,7),.08))
    out.extend([rect(130,516,1820,568,ref('tiles')),
                rect(133,505,1818,13,'#44534e'),rect(134,516,1816,7,'#304a46')])
    for y in (537,567,611,676,773,914):
        out.append(line(f'M210 {y}H1852','#463932',2,.51))
        out.append(line(f'M210 {y+3}H1852','#f9d58f',2,.48))
    for j in range(-12,13):
        out.append(line(f'M{1020+j*72} 521l{j*209} 463','#775c3e',1.7,.75))
    for i in range(71):
        x=rng.randint(520,1622)
        y=rng.uniform(531,790)
        out.append(line(f'M{x} {y}h{rng.randrange(4,47)}','#ede4ba',rng.uniform(1,2.5),.38))
    # 叠石、沿阶草与青苔留在墙脚，让地面和后墙之间有景深。
    for x,s in [(585,1.26),(745,.61),(854,.43),(1254,.48),(1348,.95),(1514,1.48)]:
        stones=[oval(0,1,123,15,'#263632',.67),
                path('M-110 -3L-86 -56L-54 -72L-39 -91L1 -98L36 -85L73 -35L98 -9L65 3L-25 9Z','#486265'),
                path('M-110 -3L-86 -56L-54 -72L-39 -91L1 -98L36 -85L9 -77L-10 -46L-44 -50L-47 -31L-72 -6Z','#7b8d7c'),
                path('M-68 0L-22 -20L-6 -46L14 -56L-2 -24L7 -18L38 -47L41 -11L85 -6L61 8Z','#334e4d'),
                line('M-84 -53L-53 -69L-41 -85L0 -94L28 -85M-46 -50L-16 -49L8 -74','#c5bea0',3,.71)]
        for j in range(42):
            xx=rng.uniform(-110,104);yy=rng.uniform(1,9);dx=rng.uniform(-22,22);h=rng.uniform(9,37)
            stones.append(path(f'M{xx} {yy}q{dx*.47} {-h*.8} {dx} {-h}q{-dx*.5} {h*.53} {4-dx} {h}Z',
                               rng.choice(['#5f7442','#3b5837','#98a450','#253d36'])))
        out.append(g(stones,x,532,scale=s))
    return ''.join(out)


@lru_cache(1)
def gate():
    # 砖圈、墙面与前景竹影随摄影机先移出画外，廊外的庭院稍后才移近。
    out=['<path fill="url(#wall)" fill-rule="evenodd" d="M-1480 -901H1480V901H-1480Z'
         'M-340 0A340 340 0 1 0 340 0A340 340 0 1 0 -340 0Z"/>',
         oval(0,0,354,354,'none',edge='#131f26',width=38),
         oval(0,0,357,357,'none',edge='#51635f',width=29),
         oval(0,0,376,376,'none',edge='#947354',width=5)]
    for j in range(48):
        out.append(g(line('M0 -373V-342','#1b2d31',3),angle=j*7.5))
    out.extend([oval(0,0,339,339,'none',edge='#bea077',width=5),
                oval(0,0,346,346,'none',edge='#293939',width=5),
                rect(-1240,368,2150,90,'#2a393a'),
                rect(-1240,366,2130,7,'#76684b')])
    # 靠近观者的一枝竹子，从侧边斜入砖圈。
    bamboo=[line('M22 548Q-6 73 -216 -115M-20 241Q-42 145 -165 76M-86 47Q-102 -21 -64 -145','#172c2e',6)]
    for x,y,angle in [(-202,-95,-37),(-124,0,12),(-154,85,-45),(-66,-129,89),(-73,144,-8),(-19,268,81)]:
        spray=[line('M0 0Q-45 -28 -85 -17','#172c2e',3)]
        for j in range(5):
            spray.append(g(path('M0 0Q-44 -12 -112 17Q-40 -21 0 0Z','#132931'),-j*18,-3*j,29-21*j,.67+.41*sin(j*.9)))
        bamboo.append(g(spray,x,y,angle))
    out.append(g(bamboo,483,-93))
    return ''.join(out)


@lru_cache(1)
def scroll():
    p=[rect(125,127,482,613,'#0b1920',6,.71),
       rect(109,114,485,613,ref('silk')),rect(131,138,441,567,ref('indigo')),
       line('M141 150H562V693H141ZM149 158H554V685H149Z','#d5b476',1.7,.88)]
    for x in (149,554):
        for y in (158,685):
            p.append(g(line('M0 29H17V9H8V18H30V0','#e5bf85',2),x,y,
                       scale=1 if x==149 else -1,sy=1 if y==158 else -1))
    for y in (114,726):
        p.extend([rect(74,y-13,556,27,ref('pin'),8),
                  rect(99,y-12,507,25,ref('silk'),4),
                  line(f'M105 {y-8}H599','#f3c173',2,.78)])
    # 在落款下方保留用朱色压下的细小花押。
    p.extend([rect(491,204,36,36,'#bf4d35',3),
              line('M495 208H523V236H495ZM499 214H506V230H501V219M519 213H511V221H518V230H511',
                   '#ffd49b',2.1)])
    return ''.join(p)


@lru_cache(1)
def seat():
    # 凳心微凹，凳边雕回纹。最后一片枇杷叶停在凳面上。
    p=[oval(0,82,96,12,'#223530',.65),
       path('M-51 68Q-26 48 -41 19H42Q29 47 49 68Z',ref('pedestal')),
       rect(-50,61,100,10,'#324340',4),rect(-56,68,112,14,'#6e7565',4),
       line('M-50 68H50M-47 61H-24','#e1c590',2,.77),
       path('M-68 0H68V24Q-7 35 -68 24Z',ref('pedestal')),
       line('M-65 8Q0 17 65 8M-65 21Q0 30 65 21','#2d443e',1.8)]
    for i in range(-4,5):
        x=14*i
        p.append(g(line('M-6 3V-3H4V1H0M6 3H-2','#e4d9a6',1.3,.82),x,19-i*i*.26))
    p.extend([oval(0,0,69,10,ref('top'),edge='#f9db9a',width=1.65),
              line('M-51 -4Q-37 -7 1 -7M-23 -2H-5M45 0H58','#ffe7ae',1.5,.9)])
    return ''.join(p)


@lru_cache(1)
def bole():
    return ''.join([
        path('M-77 5Q-28 -2 -20 -43Q-9 -87 -38 -145C-52 -170 -33 -203 -39 -241L-83 -283Q-24 -267 -5 -232L4 -282L19 -310L18 -266Q17 -192 -5 -156Q24 -102 23 -62Q22 -5 78 3L29 1L7 11L-12 5L-32 9Z',ref('wood')),
        path('M6 -168Q33 -219 103 -243C143 -256 154 -304 156 -328Q134 -259 89 -258C29 -249 4 -217 -16 -185L-27 -153Z','#4c392a'),
        path('M-8 -178Q-81 -254 -111 -249Q-163 -259 -178 -317Q-167 -262 -131 -243Q-69 -224 -18 -145Z','#735039'),
        path('M-77 5Q-28 -2 -20 -43Q-9 -87 -38 -145C-52 -170 -33 -203 -39 -241L-83 -283Q-30 -269 -23 -233Q-28 -170 -17 -155Q18 -51 -18 -12Z','#bc8549',alpha=.68),
        line('M-65 2Q-25 -12 -17 -52M-14 -65C-18 -124 -39 -133 -36 -177M-33 -216Q-35 -257 -64 -269M22 -220Q48 -246 85 -250','#f2bf77',2.8,.77),
        line('M-32 -1Q1 -42 -5 -86Q-6 -96 -14 -123M16 -64Q12 -139 -17 -163M-25 -174L-26 -216M16 -13Q12 -34 10 -49M-6 -210L12 -272','#4a3626',3,.72),
        oval(3,-105,6,12,'#332924',.81,-13,edge='#a97443',width=1.9),
        line('M-22 -78l13 7M-1 -171l-9 6M-24 -128l-6 -9M10 -145l-8 8','#e2ac60',2.3,.67)])


@lru_cache(12)
def leaf(tone):
    # 枇杷叶的主脉弯向长尖，叶背浅一些，叶缘有浅锯齿。
    shade,high,ink=[('#163e35','#305946','#70925d'),('#325639','#648146','#a4b36a'),
                    ('#52773d','#83a453','#c3d47d'),('#83973b','#b1b655','#eaeb96'),
                    ('#955026','#d88531','#ffcd65')][tone]
    return ''.join([
        path('M0 0Q-18 -11 -19 -24L-16 -23L-19 -36L-16 -33L-13 -45L-11 -41Q-4 -54 15 -64Q21 -54 16 -39L18 -40L14 -26L17 -28L10 -15L13 -16Q8 -2 0 0Z',shade),
        path('M0 0Q-18 -11 -19 -24L-16 -23L-19 -36L-16 -33L-13 -45L-11 -41Q-4 -54 15 -64Q-3 -42 0 0Z',high),
        line('M0 6Q-3 -30 12 -59M-1 -12L-13 -27M-1 -20L13 -32M2 -31L-9 -41M5 -39L15 -48',ink,1.4,.78)])


@lru_cache(1)
def berries():
    parts=[line('M0 -24Q-3 -9 0 18M1 -5L-14 6M0 0L13 8','#bf9249',3.5)]
    for x,y,angle in [(-12,9,21),(13,11,-24),(1,27,-8)]:
        parts.append(g([oval(0,0,11.9,14.7,ref('fruit'),edge='#8d4d20',width=1.3),
                        oval(-5,-6,3,4,'#fff6a7',.83,29),
                        path('M-3 10L1 10L2 6L4 10L9 11L5 12L4 15Z','#6f3b23')],x,y,angle))
    return ''.join(parts)


# 坐标取树根为原点。每一行是枝条出发点、梢头、明暗以及是否挂果。
TIPS=[(-30,-218,-186,-289,0,0),(96,-246,187,-282,0,0),(0,-221,31,-345,0,0),
      (-26,-220,-96,-316,0,0),(0,-212,103,-294,0,0),(-24,-217,-34,-266,0,0),
      (-73,-252,-218,-280,1,1),(-155,-271,-166,-325,2,0),(-84,-251,-112,-358,2,0),
      (-26,-245,-49,-371,2,0),(8,-251,29,-394,2,0),(35,-228,103,-372,1,0),
      (128,-271,171,-344,1,0),(117,-259,211,-293,1,1),(127,-270,149,-266,0,0),
      (4,-249,47,-316,1,1),(-64,-255,-54,-305,2,1),(-64,-250,-120,-268,1,1),
      (48,-241,108,-302,1,1),(-61,-245,-176,-242,1,0),(-22,-199,-61,-237,1,1),
      (-21,-192,27,-247,0,0),(69,-248,84,-235,1,1),(129,-265,171,-242,1,1),
      (-66,-244,-159,-300,2,0),(-35,-242,-25,-344,2,0),(62,-244,115,-335,1,0)]


@lru_cache(32)
def spray(i):
    rng=Random(i+441)
    tone=TIPS[i][4]
    parts=[]
    for j in range(8):
        k=min(3,max(0,tone+rng.choice((-1,0,0,0,1))))
        parts.append(g(leaf(k),angle=j*45+rng.uniform(-12,12),scale=rng.uniform(.59,1.08)))
    return ''.join(parts)


def tree(t,grow,spread,ripe):
    if grow<=0:return ''
    # 先立住树干，后来长出的枝条沿弧线向外分叉，叶丛略迟于枝端舒展。
    branches=[bole()]
    leaves=[]
    for i,(x,y,X,Y,_,fruit) in enumerate(TIPS):
        f=at(spread,.018*(i%8),.81)
        u=X*f+(1-f)*x
        v=Y*f+(1-f)*y+1.26*sin(t*1.5+i*3)
        w=7.5 if i<8 else 4.6
        branches.append(path(f'M{x-w} {y}Q{(x+u)/2} {v+32} {u} {v}Q{(x+u)/2} {v+42} {x+w} {y}Z','#53422d'))
        size=at(spread,.05+.027*(i%8),.70)
        if size:
            leaves.append(g(spray(i),u,v,3.7*sin(t*1.67+i*11),size))
            if fruit:
                k=at(ripe,(i%4)*.13,.61)
                leaves.append(g(berries(),u,v+27*size,7*sin(t*1.37+i),size*k))
    # 小树最早的三簇叶子在伸枝时让位给树冠。
    if spread<1:
        for i,(x,y) in enumerate([(17,-303),(-78,-278),(152,-311)]):
            leaves.append(g(spray(i+10),x,y,7*sin(t*1.21+i*4),1.4*(1-spread)))
    return g(branches+leaves,1028,617,scale=grow*(.69+.31*spread),sy=grow)


def shadow(t,grow,spread,sun):
    # 太阳偏西之后，树影掠过石凳。树根和凳脚一直不动。
    x=1028+(344-213*sun)*grow
    y=617+22*grow
    w=grow*(.25+.75*spread)
    shade=[path(f'M1012 617L{x-62*grow} {y}L{x+66*grow} {y+7}L1047 617Z','#26322d'),
           oval(x,y,244*w,46*w,'#26322d')]
    for i in range(34):
        a=2*pi*i/34
        shade.append(oval(x+227*w*cos(a),y+41*w*sin(a),w*(27+12*cos(t+i*14)),8*w,
                          '#26322d',angle=6*sin(i)))
    return g(shade,alpha=.54*grow)


def drifting(t,m):
    # 前半程受风向外摆，末段逐渐躺平，影子与叶片在凳面相合。
    a=at(t,m['words']-.04,m['grief']-m['words']+.32)
    x=1198-54*sin(3*pi*a)-37*a
    y=388+156*a+11*sin(a*4*pi)
    rest=at(a,.81,.19)
    spin=157-68*a+69*sin(a*3*pi)
    return (oval(x+23,544,22,3,'#64462a',.62*at(a,.87,.13))+
            g(g(leaf(4),angle=spin,scale=.79),x,y,scale=1,sy=1-.77*rest))


def inscription(lib,img,t,m,opacity):
    title(lib,img,'明  ·  归有光',352,222,32,opacity*at(t,m['author']-.42,.85),'serif','#e7c388')
    title(lib,img,'《项脊轩志》',352,182,41,opacity*at(t,m['work']-.58,.80))
    # 依照朗读顺序从右至左落墨。单独排逗点，防止横排字体把标点推到列外。
    for x,words,key,step in [(478,'庭有枇杷树','tree',.235),(353,'吾妻死之年','wife',.255),
                             (353,'所手植也','planted',.29),(228,'今已','today',.28),
                             (228,'亭亭如盖矣','crown',.218)]:
        offset={'planted':5,'crown':2}.get(key,0)
        for i,ch in enumerate(words):
            title(lib,img,ch,x,296+(offset+i)*44,44,
                  opacity*at(t,m[key]-.16+step*i,.37),'kai','#ffecc2')


def paint(lib,t,d,m):
    defs=[gradient('wall',['#516b64','#36504e','#1a2b32'],True),
          gradient('sky',['#508789','#ffd98e','#ffedbd']),
          gradient('haze',[('#ffe8b7',0),('#ffeac7',.65)]),
          gradient('lime',['#daba80','#e6d4a5','#887353']),
          gradient('eaves',[('#4a4834',.74),('#67432a',0)]),
          gradient('tiles',['#c5ac79','#dfbe80','#806451','#3b322e']),
          gradient('silk',['#30262a','#956235','#deb06a','#75452f','#302831']),
          gradient('pin',['#65432b','#ffe0a1','#68402b']),
          gradient('indigo',['#335150','#173941','#152732'],True),
          gradient('wood',['#966a37','#704826','#3e2c25','#342728'],horizontal=True),
          gradient('pedestal',['#c5b68b','#838b78','#555f54','#36413e'],horizontal=True),
          gradient('top',['#fff5c6','#cfcaa6','#9d967c']),
          gradient('fruit',['#fbe36c','#ed9b23','#b64e1d']),
          gradient('dusk',['#88372c',('#e79a34',.14),'#283a50']),
          '<clipPath id="stone"><ellipse cx="1180" cy="544" rx="69" ry="10"/></clipPath>']
    # 从一株贴着土面的幼苗，长到与屋檐齐高，然后横向铺成一把伞。
    sapling=at(t,m['tree']-.35,m['wife']-m['tree']+.68)
    length=at(t,m['planted']-.28,m['crown']-m['planted']+.55)
    grow=.4*sapling+.6*length
    spread=at(t,m['today']-.59,m['yard']-m['today']+.6)
    ripe=at(t,m['yard']-.82,m['hand']-m['yard']+1.3)
    sun=at(t,m['time']-.64,m['words']-m['time']+.18)
    walk=at(t,m['hand']+.34,m['umbrella']-m['hand']+.39)
    close=at(t,m['words']+.31,m['grief']-m['words']+.43)
    # 树冠的影子先遮住石凳，再让最后一片落叶留在明处。
    shadow_x=1359-313*at(t,m['now']-.49,m['sad']-m['now']+.81)
    flecks=[oval(shadow_x,547,83,25,'#24352e',.33)]
    for i in range(13):
        flecks.append(oval(shadow_x+78*cos(i*4),543+8*sin(i),23,4,'#233939',.24,9*sin(t+i)))
    out=[courtyard(),
         oval(906-121*sun,177+191*sun,310,281,ref('aura'),.73),
         shadow(t,grow,spread,sun),
         oval(1029,618,81,15,'#534531',.74*grow),
         tree(t,grow,spread,ripe),
         g(seat(),1180,544),
         '<g clip-path="url(#stone)">'+''.join(flecks)+'</g>',
         rect(233,-58,1730,1177,ref('dusk'),alpha=.33*sun),
         g(drifting(t,m),alpha=at(t,m['now'],1.2)),
         mote(t,164,56,628,244,949,616,.65,.62)]
    # 廊下卷轴留给观者读完。进院时月洞门比院墙更快地移出画框。
    z=1+.27*walk+1.66*close
    cx=1049-249*walk
    cy=423-20*walk
    layers=[g(out,cx-z*(1049+93*close),cy-z*(423+87*close),scale=z)]
    if walk<1:
        layers.append(g(gate(),cx,cy,scale=1+2*walk))
    opacity=1-at(t,m['hand']-.71,1.08)
    if opacity:
        stroke=at(t,m['line']-.34,.95)
        paper=[scroll(),line(f'M531 256h{-358*stroke}','#d5b476',1.6,.81*stroke)]
        for x,y,key in [(495,490,'wife'),(370,665,'today'),(245,576,'yard')]:
            paper.append(oval(x,y,3.3,3.3,'#ffda92',at(t,m[key]-.48,.38)))
        layers.append(g(paper,alpha=opacity))
    img=canvas(lib,defs,layers)
    if opacity:inscription(lib,img,t,m,opacity)
    return img
