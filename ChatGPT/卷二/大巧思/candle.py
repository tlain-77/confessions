"""书房里的两种光。灯芯始终在同一处，改变的是周围的明暗和投影。"""
from .draw import *


@lru_cache(1)
def masonry():
    rng=Random(437)
    body=[]
    for j in range(8):
        y=j*86-45
        x=-195
        while x<1620:
            w=rng.randint(139,268)
            body.extend([rect(x,y,w-3,82,'#ffbf86',4,rng.uniform(.035,.12)),
                         line(f'M{x+5} {y+5}h{w-16}','#ffeab1',1.6,.17)])
            x+=w
    return ''.join(body)


@lru_cache(1)
def hills():
    # 朝窗望去，从最远的山脊到近处的柏树。日轮从第一道山脊背后升起。
    body=[path('M740 376Q873 284 981 343T1212 342Q1351 282 1500 348V608H740Z','#bc8061'),
          path('M740 420Q916 304 1123 414T1480 379V607H740Z','#936153'),
          path('M740 458Q879 498 1150 415T1480 440V607H740Z','#747249')]
    for i in range(15):
        body.append(line(f'M{1144+16*i} 407Q{1108+25*i} 463 {632+71*i} 528','#ffcb78',2.7,.58))
    for x,y,s in [(1081,430,.56),(1027,440,.72),(1158,438,.83),(967,449,1.08)]:
        body.append(g([rect(-53,-46,106,48,'#efba75'),rect(12,-46,41,48,'#b77151'),
                       path('M-61 -46L-39 -68H39L61 -46Z','#a34d36'),
                       path('M-28 2V-16A8 8 0 0 1 -12 -16V2Z','#483137'),
                       rect(24,-32,9,13,'#f8c374'),rect(-44,-32,8,12,'#72403d')],x,y,scale=s))
    body.append(path('M733 465Q861 432 1076 457T1495 414V600H733Z','#4b624a'))
    for x,y,s in [(774,483,1.5),(834,480,1.09),(889,473,.66),(1198,480,.55),
                  (1259,486,.69),(1350,491,1.2),(1392,485,1.53),(1450,486,1.1)]:
        body.append(g([rect(-3,-50,6,71,'#3a3431'),
                       path('M0 -162C-6 -128 -55 -10 -4 -10Q42 -11 0 -162Z','#253f3a'),
                       path('M0 -160Q-26 -46 -9 -25Q-40 -44 0 -160Z','#93a353')],x,y,scale=s))
    body.extend([path('M740 466Q966 453 1130 478Q1359 509 1510 467V603H740Z','#34463c'),
                 path('M755 508Q1035 469 1470 528V592H740Z','#293731')])
    return ''.join(body)


def casement(t,day,warm):
    sky=[rect(700,0,903,628,ref('sky')),
         rect(700,0,903,628,ref('night'),alpha=1-day)]
    rng=Random(83)
    for j in range(45):
        x=rng.uniform(776,1476);y=rng.uniform(44,357)
        sky.append(oval(x,y,1.35,1.35,'#fff7c8',(.7+.29*sin(t+j))*(1-day)))
    y=437-166*day-58*warm
    sky.extend([oval(1121,y,496,386,ref('shine'),day),
                oval(1121,y,73,73,'#fff9d3',at(day,.18,.43))])
    for j in range(13):
        x=rng.uniform(680,1525)
        sky.append(oval(x+1.9*t,rng.uniform(157,337),rng.uniform(27,136),rng.uniform(1,4),
                        '#fff5c9',.37*day))
    sky.extend([hills(),rect(707,228,843,365,ref('shade'),alpha=.94-.78*day-.16*warm)])
    for x in (975,1027,1158):
        sky.append(node(x,425,1.84,.87*(1-day)))
    frame=[path('M736 575V318a385 328 0 0 1 770 0V575Z','#191725','#a16d4c',4),
           path('M763 579V326a358 311 0 0 1 716 0V579Z','#693e35'),
           '<g clip-path="url(#arch)">'+''.join(sky)+'</g>',
           line('M788 563V326a333 283 0 0 1 666 0V563','#cf8f53',6,.2+.8*day),
           line('M807 542V338Q814 155 969 99M1436 547V330Q1432 156 1276 99','#e9ba77',3,.24+.55*day),
           rect(742,531,765,31,'#5d3934',3),rect(741,528,767,11,'#bc8050',3),
           rect(757,540,734,18,'#edbd74',3,day*.57)]
    return ''.join(frame)


@lru_cache(1)
def folio():
    body=[oval(0,37,349,85,'#251622',.57),
          path('M-328 47L-214 -68Q-117 -102 0 -55Q106 -104 216 -65L331 43Q257 83 33 89Q0 117 -32 88Q-237 80 -328 47Z',
               '#56272c','#321e2a',4)]
    for side in (-1,1):
        leaf=[path('M0 81V53Q93 -1 302 17L310 42Q157 40 0 81Z','#b87844','#6b452c',2),
              line('M3 61Q145 21 306 24M3 72Q124 29 306 35','#f6d097',3,.82),
              path('M0 -59Q120 -123 211 -84L303 18Q109 3 0 56Z',ref('vellum'),'#f4d593',2.4),
              line('M10 -47Q99 -100 197 -77L271 6Q102 -2 13 37Z','#b78546',1.3)]
        rng=Random(361+side)
        for i in range(8):
            a=14+i*10
            leaf.append(line(f'M32 {-51+a}Q{83+i*4} {-82+a} {rng.randint(164,192)+i*7} {-84+a}',
                             '#7b392d' if i%4 else '#b44828',2.6,.82))
        body.append(g(leaf,scale=side,sy=1))
    body.extend([path('M-12 32L-15 115L-4 108L5 116L4 31Z','#ac3833'),
                 line('M-5 39L-6 101','#d5954e',2.3)])
    return g(body,1057,682,angle=-3)


@lru_cache(1)
def lamp():
    # 托盘、铜柄、蜡泪与灯芯分开刻画。
    parts=[oval(0,16,196,39,'#231520',.71),
           path('M83 -45C250 -191 220 38 92 -19','none','#77402a',20),
           line('M83 -51C250 -197 220 32 92 -25','#e5a352',5),
           oval(0,1,161,35,'#9d512a'),oval(0,-4,164,34,ref('metal'),edge='#ffda87',width=3),
           oval(0,-7,135,24,'#744326'),oval(0,-9,118,18,'#b97d3d'),
           path('M-82 -22Q-25 -22 -21 -82L-27 -139H27L21 -82Q25 -24 82 -22Q0 8 -82 -22Z',ref('metal')),
           oval(0,-28,77,11,'none',.9,edge='#ffd179',width=3),
           oval(0,-84,38,14,ref('metal')),oval(0,-91,30,7,'#f1bc5d'),
           path('M-86 -149Q-73 -102 0 -102Q73 -102 86 -149Z',ref('metal')),
           oval(0,-149,88,17,'#704126',edge='#f8c36d',width=4),
           path('M-58 -342L-54 -151Q-2 -135 54 -151L58 -342Z',ref('wax')),
           path('M-59 -342Q-22 -320 58 -342L54 -267C54 -244 40 -246 40 -269L36 -304Q14 -297 8 -309L6 -221Q-4 -198 -11 -222L-15 -314Q-27 -292 -34 -317L-40 -277Q-49 -265 -53 -285Z',ref('melt')),
           oval(0,-342,58,13,'#ffe9af'),oval(2,-341,40,8,'#ddad63'),oval(3,-339,31,5,'#ffdb83'),
           line('M4 -341Q-4 -356 1 -368','#39232b',6)]
    return ''.join(parts)


def paint(lib,t,d,m):
    defs=[gradient('sky',['#4f8396','#e8c188','#ffe29f','#f0ad68']),
          gradient('night',['#101126','#16243c','#383751','#44364a']),
          gradient('shade',[('#11172e',0),'#11172e','#11172e','#11172e','#11172e','#11172e']),
          gradient('wall',['#1c1725','#402637','#211824']),
          gradient('desk',['#995635','#562c28','#3d2328']),
          gradient('shine',[('#fffde5',.99),('#ffe7af',.69),('#fff3ae',.23),('#ffcd72',0)],True),
          gradient('beam',[('#ffefbb',.67),('#ffe397',.38),('#ffe69b',0)]),
          gradient('metal',['#5a2c23','#cb7132','#ffe195','#b26f28','#63331f','#f5ad48'],horizontal=True),
          gradient('wax',['#d2a364','#ffdf94','#e5ad73','#a7704c'],horizontal=True),
          gradient('melt',['#ffe9aa','#e1b46d','#a4643b']),
          gradient('fire',['#ff991c','#fffba1','#fff4cc','#f08536']),
          gradient('vellum',['#ad7040','#e7c488','#ffdc98','#cd8449'],horizontal=True),
          '<clipPath id="arch"><path d="M788 550V326a333 283 0 0 1 666 0V550Z"/></clipPath>']
    bright=at(t,m['bright']-.91,1.1)
    day=at(t,m['sun']-.58,m['faint']-m['sun']+1.06)
    warm=at(t,m['faint'],m['compare']-m['faint']+1.15)
    flicker=sin(t*9.7)*.42+.32*sin(13.1*t)+.26*sin(t*5.6)
    k=.71+.24*bright+.045*flicker
    x,y=489,664
    layers=[rect(0,0,1600,900,ref('wall')),masonry(),
            oval(x,330,694,685,ref('aura'),k*(.78-.64*day)),
            rect(0,0,1600,600,'#ffc379',alpha=.1*day+.28*warm),
            casement(t,day,warm)]
    table=[rect(0,576,1600,331,ref('desk'))]
    for i in range(23):
        table.append(line(f'M0 {577+i*14}q430 -5 779 0t842 0','#fcc677',1.9,.22))
    table.extend([folio(),rect(0,576,1600,324,'#1e1425',alpha=.75*(1-day)),
                  oval(504,632,574,213,ref('aura'),.73*k*(1-day)),
                  oval(912,632,1063,245,ref('shine'),day*.75),
                  path('M541 641L223 865H-88L382 653Z','#3a1e26',alpha=.74*day)])
    layers.extend(table)
    for j in range(4):
        layers.append(g(path('M-22 0H37L163 1250H-88Z',ref('beam')),1121,269-55*warm,
                        35+11*j,alpha=(.27+.16*sin(j+1))*day))
    layers.extend([g(lamp(),x,y),oval(x,286,257,281,ref('aura'),k*(1-day*.92))])
    # 亮度和火苗大小不随太阳变化。末句让散射的日光跨过火焰，暗部也照亮。
    tilt=flicker*7+sin(t*3.2)*4
    flame=[path(f'M0 0C-46 -8 0 -60 {tilt} -105C8 -68 54 -6 0 0Z',ref('fire')),
           path('M0 -7Q-18 -17 4 -57Q24 -13 0 -7','#fffde1'),
           oval(0,-5,10,4,'#b0cfe9',.65)]
    layers.extend([g(flame,x+1,y-359,tilt*.68,1,sy=.99+.047*flicker),
                   oval(1121,275-58*warm,969,700,ref('shine'),.42*day+.34*warm),
                   mote(t,3,78,65,188,1447,514,1,.47+.35*day)])
    z=1.06-.06*at(t,m['room'],m['small']-m['room']+.74)
    return canvas(lib,defs,[g(layers,800*(1-z),367*(1-z),scale=z)])
