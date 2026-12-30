"""隔火相救。先在拇指和手腕处接力，再把焦点交给袖口的一根线。"""
from .draw import *


@lru_cache(1)
def arch():
    p=[rect(-560,-340,2704,1651,ref('wall')),
       path('M295 1150V328A592 536 0 0 1 1479 328V1150Z',ref('smoulder'))]
    rng=Random(413)
    for j in range(17):
        a=pi*(j+.51)/17
        block=[]
        for r,v in [(578,-.088),(757,-.088),(757,.087),(578,.087)]:
            block.append((887+r*cos(a+v),328-.9*r*sin(a+v)))
        p.append(path(points(block)+'Z',rng.choice(['#4f3837','#613a34','#472d32']),'#2d2030',3))
    for x in (126,1464):
        for j in range(7):
            p.append(rect(x,328+j*115,179,110,rng.choice(['#42313b','#392732','#452e35']),6))
        p.append(rect(x-34,282,251,60,'#5e3c3e',7))
    for x,y,a in ((745,422,-21),(1340,465,18),(1238,404,74),(1486,471,-64),(624,722,-53)):
        p.append(g([rect(-23,-415,62,887,'#35202a'),
                    path('M-23 -416L-12 -397L-19 417L-23 420Z','#be4f30'),
                    line('M11 -395L2 -270L14 -182L1 -21L6 200','#823731',3)],
                   x,y,a))
    for x,y,a in ((137,805,5),(488,941,-7),(1479,946,8)):
        p.append(g(rect(-422,-72,864,173,'#211826',14)+line('M-396 -67H437','#964033',6),x,y,a))
    return ''.join(p)


def blaze(t,x,y,w,h,n,speed,light):
    b=[]
    rng=Random(n)
    for j in range(n):
        u=x+w*j/(n-1)
        v=y+52*cos(3.8*j)
        z=h*rng.uniform(.37,1.16)
        a=(t*speed+rng.random())%1
        sway=24*cos(6.74*t+13*j)
        tip=79*sin(3*t+j*2.31)
        curve=(f'M-113 38Q-132 -60 {sway-49} -128Q{32+sway} -199 {tip} -335'
               f'Q{88+tip} -258 41 -150Q162 -206 137 -246Q166 -97 113 47Z')
        b.append(g([path(curve,ref('flame')),g(path(curve,'#ffe481'),17,29,-5,.53,light)],
                   u,v,scale=.62+.41*sin(j)**2,sy=(z/335)*(.69+.27*sin(pi*a))))
    return ''.join(b)


def hands(t,reach,grip,tug,near,fall):
    # 两条手臂始终共用一个握点坐标。握住后随拉力一起移，袖口的线头单独受风。
    a=1-reach
    left=[path('M-413 -79L-203 -70Q-103 -54 -50 -81L69 -68L49 66Q-99 45 -188 81L-421 69Z',
               ref('hand'),'#6e362b',4),
          path('M-1650 -201L-454 -129Q-388 -104 -272 -93L-217 -108L-181 73L-229 111L-350 109L-1615 208Z',
               ref('sleeve'),'#132435',5),
          path('M-1416 -63L-352 -103L-271 -54L-606 -71L-790 -20Z','#67858a',alpha=.58),
          path('M-886 130L-351 22L-684 116L-314 56L-238 104Z','#162e3b'),
          path('M-292 -101L-216 -114L-179 88L-252 110Z',ref('border'),'#25323b',4),
          line('M-277 -91L-241 98M-233 -100L-195 82','#ffa95f',4)]
    for i in range(7):
        left.append(g(path('M0 -11L9 0L0 11L-9 0Z','#ffcc84')+oval(0,0,3,4,'#914933'),-254+5*i,-78+i*26,-12))
    left.extend([path('M-88 -54Q-32 -108 20 -91L100 -66Q133 -60 158 -34L173 13Q177 60 141 50'
                      'L115 16Q92 4 64 13L13 51L-24 62L-95 44Z',ref('hand')),
                 line('M-95 -63Q-18 -111 20 -94L107 -65Q141 -49 153 -33M42 -58L108 -36L142 5',
                      '#87422e',4),
                 line('M-68 52Q-34 57 6 45M7 -71L71 -48M-144 -4L-80 -13','#b55c3e',3,.6)])
    # 掌心从下方托住对方，临近时指节绕到手背上。
    right=[path('M374 -76L113 -58Q53 -70 -38 -44L-141 13Q-193 69 -113 95'
                'L-13 101Q73 94 125 75L354 94Z',ref('wrist'),'#662f30',4),
           path('M218 -91L375 -114L398 -144L1522 -178V166L433 144L403 120L230 111Z',
                ref('rust'),'#552533',5),
           path('M290 86L478 48L602 61L974 -7L495 120Z','#612730'),
           line('M232 -68L242 92M252 -72L259 96M292 -91L300 -7L316 86','#ec9552',4,.81),
           line('M-113 82Q-23 115 78 71M8 74Q61 74 116 52','#ffaf5f',4)]
    fingers=[]
    for j in range(4):
        fingers.append(g([path('M-17 8Q-30 -31 -18 -72Q-15 -94 9 -88Q24 -82 17 -55'
                               'Q10 -38 21 6Q4 22 -17 8Z',ref('wrist'),'#7d382c',3),
                          path('M-11 -77Q-2 -89 8 -78L8 -65Q0 -60 -11 -65Z','#ffb879',alpha=.69),
                          line('M-11 -47Q0 -50 9 -46','#984534',2.7)],
                         -148+37*j,66+5*j,-69+grip*(73+j*5),1-.07*j))
    thumb=[path('M-48 15Q-13 -28 32 -23L126 -3Q173 21 156 45Q149 63 108 49'
                'L65 36Q22 72 -18 56',ref('hand'),'#883d2b',3.6),
           path('M117 11Q162 14 151 39Q140 47 114 34Z','#ffca92','#c27550',2),
           line('M86 8Q75 20 81 34M-22 38Q7 32 22 10','#a55c38',3)]
    u=-215+8*sin(5*t)
    v=99+11*near+6*sin(7*t)
    spark_x=u+80*(1-near)+103*fall
    spark_y=v+393*(1-near)+591*fall*fall
    thread=line(f'M-220 97Q-201 116 {u} {v+22}t{7*sin(6*t)+15} 23','#f4bb70',2.6)
    return [g(right,199*a+17*(1-grip),72*a),
            g(left,-204*a,-40*a),
            g(fingers,199*a+17*(1-grip),72*a),
            g(thumb,-204*a,-40*a,12*(1-grip)+2*tug),
            g(thread,-204*a,-40*a),
            g(node(0,0,12)+path('M-11 3L-6 -10L10 -6L5 8Z','#ffe494'),spark_x,spark_y,
              133*fall+19*sin(8*t),.89+.17*sin(7*t),near*(1-fall))]


def paint(lib,t,d,m):
    defs=[gradient('wall',['#141626','#281e2b','#8d4435']),
          gradient('smoulder',['#221d2c','#6b2730','#f07329','#ffdd73']),
          gradient('flame',[('#d8381a',.47),'#f35a1e','#ffa531','#ffed80']),
          gradient('sleeve',['#162d41','#466274','#243c49','#1f2936','#cc7545']),
          gradient('rust',['#542232','#a54037','#d06a39','#873831','#fb9e42']),
          gradient('border',['#21364b','#698077','#385461','#ce7141']),
          gradient('hand',['#9a543e','#dc8e59','#f7bd83','#ffc884']),
          gradient('wrist',['#854033','#ab5334','#d66a3a','#f6a857'])]
    reach=at(t,m['fire']-.46,m['rescue']-m['fire']+.34)
    grip=at(t,m['reach']+.25,1.06)
    zoom=at(t,m['other']-.32,m['stain']-m['other']+.54)*(1-at(t,m['compassion']-.25,3.4))
    tug=at(t,m['inside']-.68,m['self']-m['inside']+.92)
    near=at(t,m['stain']-1.97,2.65)
    fall=at(t,m['afraid']+.33,m['touch']-m['afraid']+.25)
    heat=at(t,m['fire']-.74,1.6)
    shiver=3.9*sin(6.37*t)+2.3*sin(9.1*t)
    x=856-280*tug+18*sin(t)+shiver
    y=427-152*tug+14*sin(t*1.4)+shiver*.5
    p=[arch(),oval(1036,711,924,792,ref('aura'),.64+.13*sin(3.6*t)),
       blaze(t,524,802,1280,420+216*heat,18,.67,.42),
       g(hands(t,reach,grip,tug,near,fall),x,y,22+7*tug),
       blaze(t,701,951,1018,392,13,1.06,.77)]
    rng=Random(112)
    for j in range(85):
        k=(t*rng.uniform(.19,.63)+rng.random())%1
        u=rng.uniform(480,1715)-k*139+23*cos(t+j)
        p.append(oval(u,928-k*807,1.8,6+rng.random()*7,'#ffbb4f',sin(pi*k),-25+28*sin(t+j)))
    z=1.04+zoom*.85+.13*at(t,m['cry'],3.7)
    cx=816-132*zoom-127*tug;cy=440-81*tug
    return canvas(lib,defs,[g(p,800-z*cx,447-z*cy,scale=z)])
