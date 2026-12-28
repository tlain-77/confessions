"""箴言二十六章十四节。门扇、日光与被子在动，铜轴和床脚始终停在原地。"""
from .draw import *


@lru_cache(1)
def chamber():
    rng=Random(737)
    out=[rect(0,0,1600,900,ref('plaster'))]
    for i in range(6):
        y=190+80*i
        x=-100
        while x<1600:
            w=rng.randint(148,242)
            out.append(rect(x,y,w-2,77,'#da9462',4,rng.uniform(.04,.12)))
            x+=w
    out.extend([rect(0,631,1600,29,'#512d2b'),rect(0,655,1600,275,ref('floor'))])
    for i in range(-8,10):
        out.append(line(f'M{800+i*148} 655l{i*197} 254','#391e27',2,.51))
    for y in (668,719,816):
        out.append(line(f'M0 {y}H1600','#edad6e',1.7,.43))
    out.extend([rect(122,204,480,459,'#291e2a',5),
                rect(142,219,439,434,ref('cedar'),6),
                rect(184,245,360,416,'#1a1e2d'),
                line('M140 643V219H576V651M172 644V240H554V645','#b18052',3),
                rect(116,202,492,25,ref('lip'),4)])
    # 床后挂毯的经线与折纹。
    out.extend([rect(897,209,482,301,'#442331',4),rect(913,217,448,266,'#76293a'),
                rect(938,232,396,242,'#303043'),
                line('M947 466V243H1323V466','#d89751',4)])
    for i in range(9):
        x=974+i*40
        out.append(g(path('M0 -14L13 0L0 14L-13 0Z','#9e693b')+oval(0,0,3,3,'#ffe1aa'),x,266))
    for x in (1008,1135,1262):
        out.append(g([path('M0 -60L55 0L0 60L-55 0Z','#7b3440','#c98149',3),
                      path('M0 -29L10 -10L30 0L10 10L0 29L-10 10L-30 0L-10 -10Z','#dbb069')],x,357))
    return ''.join(out)


@lru_cache(1)
def panel():
    # 原点为固定的轴顶，所有板条、门环、铆钉绕同一条竖轴。
    out=[rect(-13,0,361,410,ref('cedar'),3),rect(-10,5,344,399,'#3c2626',3),
         rect(1,10,326,389,ref('cedar'),4)]
    rng=Random(5)
    for i in range(7):
        x=i*46
        out.append(line(f'M{x} 11V395','#392229',3,.64))
        for k in range(5):
            q=x+5+k*7
            out.append(line(f'M{q} 14q{rng.randrange(-17,13)} 109 2 214t-3 170','#f9c683',1.7,.2))
    for y in (24,357):
        out.extend([rect(-10,y,349,33,ref('lip'),4),
                    line(f'M1 {y}h335','#db9d60',3,.66)])
    for y in (89,305):
        out.append(g([path('M0 -15L155 -7L185 0L155 7L0 15Z','#443232','#c69752',2),
                      oval(138,0,5,5,'#f8c977'),oval(31,0,6,6,'#cd9756')],0,y))
    out.extend([oval(270,188,26,34,'#332932',edge='#d6934e',width=4),
                oval(270,203,20,21,'none',edge='#ffca72',width=6),oval(270,183,8,8,ref('bronze')),
                rect(342,1,12,410,'#3c2428',2)])
    return ''.join(out)


def doorway(t,q,dusk,shine):
    sky=[rect(184,247,360,413,ref('day')),
         rect(184,247,360,413,ref('blue'),alpha=dusk),
         oval(415+94*dusk,319+235*dusk,31,31,'#fff0ac',1-dusk),
         oval(486,444-115*dusk,27,27,'#fff1c1',dusk)]
    for x,y in ((220,331),(328,297),(403,391),(489,275),(515,366)):
        sky.append(oval(x,y,2.1,2.1,'#fff5be',dusk*(.73+.18*sin(t+.32*x))))
    sky.extend([path('M184 459Q251 395 324 440Q463 381 544 460V676H184Z','#aa7654'),
                path('M184 479Q281 426 394 488Q465 417 544 443V674H184Z','#7e6944'),
                rect(184,493,361,169,'#edc682'),
                rect(339,437,143,129,'#dfa064'),
                path('M317 450L368 409H460L507 450Z','#ae5235'),
                path('M388 563V519A20 20 0 0 1 428 519V563Z','#624032'),
                rect(353,467,19,25,'#694237'),rect(442,467,19,25,'#72412e'),
                path('M184 578L544 543V655H184Z','#c88b52'),
                rect(184,397,360,263,'#132348',alpha=.86*dusk),
                rect(442,467,19,25,'#f8c46e',alpha=dusk)])
    theta=.05+q*1.34
    c=cos(theta)
    s=sin(theta)
    x=193+354*c
    lamp=1-.74*dusk
    sky.extend([path(f'M{x} 653H544L{591+628*q} 910H{x+226}Z',ref('spill'),alpha=q*lamp),
                path(f'M{193} 661L{x} {661+66*s}L{x+87} 836L167 760Z','#221723',alpha=.76*s),
                f'<g transform="matrix({c:.6f}, {s*.185:.6f}, 0, 1, 193, 248)">'+panel()+'</g>'])
    for y in (337,553):
        sky.extend([oval(193,y,97,98,ref('aura'),.58*shine),
                    rect(180,y-37,25,74,ref('bronze'),6),
                    oval(192,y-38,15,7,'#f1c078'),
                    line(f'M178 {y-7}h28M178 {y+7}h28','#5a3828',3)])
    return ''.join(sky)


def sleeper(t,turn):
    # 人随被子向墙侧滚去。先转头，再带动肩膀和被角，最后回到原来的凹窝里。
    x=1269-31*turn
    y=471-11*sin(turn*pi)+2*sin(t*3.1)
    face=[path('M-63 -21Q-55 -71 -1 -73Q58 -84 83 -39L96 28Q86 66 31 77Q-13 88 -49 58Z','#33202a'),
          path('M-43 -51Q26 -68 49 -25Q76 13 46 52Q14 84 -35 62Q-70 51 -76 18Q-93 -24 -43 -51Z',ref('skin')),
          path('M-58 -47Q-31 -87 22 -73Q65 -70 78 -36Q94 10 83 54Q61 81 14 67Q37 43 29 21Q51 -4 16 -34Q-10 -44 -2 -23Q-23 -37 -58 -47Z','#36202a'),
          oval(37,28,16,21,'#bb6e4c'),line('M34 25Q47 18 39 37','#784134',3),
          line('M-54 -19Q-42 -10 -31 -22M-7 -15Q5 -5 16 -17M-30 -6L-35 9L-21 11M-35 33Q-18 38 -9 31','#5a2b26',3.6)]
    hair=[path('M-80 -17Q-75 -73 -15 -80Q65 -86 88 -30Q111 28 67 61Q31 90 -38 65Q-88 47 -80 -17Z','#3c2329'),
          line('M-63 -26Q-48 -63 0 -61M-76 -11Q-67 -43 -18 -51M44 52Q81 25 73 -9','#895242',3,.64),
          oval(-35,49,15,10,'#b96e50')]
    return g([g(face,scale=1-.31*turn,sy=1,alpha=1-at(turn,.43,.43)),
              g(hair,alpha=at(turn,.28,.41))],x,y,-37-51*turn)


def bed(t,turn,bend):
    out=[oval(1106,689,424,47,'#1a1424',.71),rect(1428,363,55,341,ref('cedar'),6),
         oval(1456,359,34,34,ref('bronze')),rect(712,544,757,83,ref('lip'),8),
         rect(764,603,43,104,ref('cedar'),4),rect(1385,604,44,104,ref('cedar'),4),
         rect(727,504,721,61,'#c18758',21),
         path('M1148 547Q1119 517 1172 487Q1347 428 1387 445Q1445 425 1422 491L1415 544Z',ref('pillow')),
         line('M1361 507Q1410 475 1405 458M1301 536L1372 520','#946343',3,.81),
         sleeper(t,turn)]
    y=414-42*bend+3*sin(3.1*t)
    x=1205+37*sin(bend*pi)
    cloth=f'M764 506Q785 414 856 441Q929 400 1001 421Q1097 {y-74} {x} {y}Q{x+5} 561 {x+97} 581L1287 642Q1027 620 797 657Z'
    out.extend([path(cloth,ref('cloth'),'#352437',3),
                line(f'M804 503Q856 436 895 473L932 556Q976 601 961 613M989 434Q1042 {y-31} 1062 468T1124 587','#91b6a0',5,.44),
                line(f'M{x-21} {y+2}Q{x-15} 565 {x+66} 586M797 629Q1015 587 1282 616','#f7c381',5),
                line('M804 640Q1029 608 1284 628','#de9a51',3),
                rect(694,435,55,261,ref('cedar'),10),oval(722,428,31,31,ref('bronze')),
                line('M728 471V661M1464 411V672','#c18452',4,.52)])
    return ''.join(out)


def paint(lib,t,d,m):
    defs=[gradient('plaster',['#211321','#482c2f','#794b39','#503437']),
          gradient('floor',['#985936','#3b2030']),
          gradient('cedar',['#502b28','#a45a31','#6a372a','#8c452b','#452627'],horizontal=True),
          gradient('lip',['#bc7c41','#7f412a','#4b2826']),
          gradient('bronze',['#503127','#ffcd74','#b06535','#75432e'],horizontal=True),
          gradient('day',['#5593a7','#ffd590','#fff1a2']),
          gradient('blue',['#181936','#285077','#b3665c']),
          gradient('spill',[('#ffeaa2',.92),('#ffce73',0)]),
          gradient('cloth',['#57868a','#295766','#122e40']),
          gradient('skin',['#ffcc8f','#d88c57','#9a4d36']),
          gradient('pillow',['#fbe2a4','#c58957'])]
    first=pulse(t,m['swing']-.39,m['bed']+.8,1.39)
    turn=pulse(t,m['sleep']-.17,m['again']+.1,1.11)
    bend=pulse(t,m['sleep']+.16,m['again']+.3,1.03)
    second=pulse(t,m['again']-.51,m['still']-.07,1.2)
    dusk=at(t,m['day']-.73,m['still']-m['day']+1.07)
    q=.17+.78*(first+second)+.42*dusk*(1-second)
    shine=pulse(t,m['door']-.57,m['sleep']+.1,.65)+at(t,m['still']-.29,.57)
    out=[chamber(),doorway(t,q,dusk,shine),bed(t,turn,bend),
         oval(493,461,850,513,ref('aura'),.31*q*(1-dusk)),
         rect(0,0,1600,900,'#0d1b35',alpha=.39*dusk),
         mote(t,571,72,165,337,900,363,.69,.62),
         rect(0,0,1600,234,ref('brow'))]
    img=canvas(lib,defs,out)
    title(lib,img,'箴言  26:14',800,111,33,at(t,m['book'],.72),'serif','#ffd891')
    title(lib,img,'门在枢纽转动，',566,171,47,at(t,m['hint']+.6,1.09))
    title(lib,img,'懒惰人在床上也是如此。',953,171,47,at(t,m['sleep']-.64,.67))
    return img
