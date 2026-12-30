"""迦太基和煎锅。让一圈码头与一口锅沿重合，把耳朵听见的拉丁文双关画出来。"""
from .draw import *


@lru_cache(1)
def city():
    rng=Random(413)
    p=[rect(-440,-205,2390,1250,ref('sky')),oval(1227,199,518,378,ref('aura')),
       oval(1227,199,69,69,'#ffedaf'),
       path('M-385 224L-81 183L151 201L362 116L608 189L713 135L819 199L928 171L1064 205L1171 220L1418 165L1523 203L1743 135L1896 184V531H-370Z','#c08770'),
       path('M-380 280Q-198 166 -32 217Q69 187 345 262Q436 140 613 161L775 235L975 204L1069 244L1300 251L1624 183L1816 289V551H-380Z','#775c68'),
       rect(-480,235,2460,816,ref('sea')),
       path('M-287 201Q574 88 1060 276Q1109 318 1430 321L1458 464Q936 695 82 657L-290 610Z',ref('slope'))]
    for row in range(5):
        x=-280
        while x<1267:
            y=218+row*56-92*sin((x+123)*.0037)+rng.uniform(-21,13)
            width=rng.randint(37,101)
            h=rng.uniform(22,83)
            if not (row==0 and 669<x<993):
                tone=rng.choice(['#e3a75d','#f8d290','#f5c483','#d38b51'])
                p.extend([rect(x,y,width,h,tone),
                          path(f'M{x+width} {y}l23 10v{h}l-23 -10Z','#98513f'),
                          path(f'M{x-6} {y}l18 -16h{width-6}l{width*.34} 26l-21 -7Z','#a43f2b'),
                          line(f'M{x} {y}h{width}','#ffdc91',2.1,.72)])
                for i in range(int(width/21)):
                    p.append(rect(x+9+20*i,y+9,7,12,'#592f32',2,.81))
            x+=width+5
    # 丘顶的山墙、柱廊，海边的拱券和柏树各自遮挡街巷。
    temple=[rect(-147,0,294,106,'#6e3637'),rect(-163,77,326,22,'#d59857'),
            path('M-172 4L0 -67L172 4Z','#e7a55e','#803e36',4),
            path('M-143 -2L0 -55L143 -2Z','#c96d37'),
            line('M-135 -1L0 -49L134 -1M-166 13H166','#ffe2a6',3.8)]
    for x in range(-130,145,37):
        temple.extend([rect(x-9,14,18,69,ref('pillar')),rect(x-13,12,26,7,'#ffe5ae',2),
                       rect(x-13,75,26,7,'#ffdfa4',2)])
    p.append(g(temple,432,165,scale=.92))
    p.append(g(temple,875,243,scale=.57))
    for x,y in [(217,271),(252,269),(712,316),(788,282),(118,336),(99,366),(603,369),(1033,356)]:
        p.append(g(path('M-6 0L-6 -17Q-38 -55 0 -146Q39 -57 5 -17L5 0Z','#544536'),x,y,scale=rng.uniform(.55,1.1)))
    p.extend([path('M-291 415Q325 392 830 338L1054 406Q611 460 121 486L-288 479Z','#ffce88'),
              path('M-292 461Q613 419 1106 369L1074 467L-278 589Z','#ab5936')])
    for i in range(23):
        x=i*62-290;y=468-93*(i/23)**1.3
        p.append(path(f'M{x} {y+69}V{y+14}q23 -34 46 0v46Z','#572d32','#cc8855',3))
    return ''.join(p)


@lru_cache(1)
def boat():
    return ''.join([oval(0,5,97,13,'#122d41',.48),
        path('M-89 -28Q-72 -24 57 -25L86 -42L62 2Q-7 20 -74 -2Z',ref('boat'),'#40252a',2.5),
        line('M-81 -19Q-28 -7 68 -21M-61 -5H49','#ffd98d',3),
        line('M-19 -28V-165M31 -27V-119M-71 -129L32 -129M-71 -26L-19 -152L65 -27','#473039',3.7),
        path('M-20 -162Q-8 -179 23 -156L-21 -148Z','#b53230'),
        path('M-67 -126H30Q-8 -74 22 -45H-74Q-96 -81 -67 -126Z',ref('sail'),'#77482e',2),
        path('M34 -116L63 -45H32Z','#fce5ae','#885133',2),
        line('M-51 -122Q-75 -81 -61 -49M8 -123Q-23 -80 -3 -50','#b38856',2.1),
        path('M-56 -95L-32 -106L-25 -82L-45 -72Z','#bb5835',alpha=.76)])


def bay(t):
    p=[city()]
    rng=Random(45)
    for i in range(137):
        x=rng.uniform(-260,1830)+13*sin(t*.84+i)
        y=rng.uniform(492,857)+6*sin(t*1.1+i)
        p.append(oval(x,y,rng.uniform(8,57),rng.uniform(.7,2.7),'#ffe6b1',.29+.21*sin(t*1.4+i)))
    for x,y,s in ((1452,365,.42),(1684,523,.81),(1393,302,.19),(1527,449,.59),(115,692,.88)):
        p.append(g(boat(),x-5*t,y+3*sin(t+x),3*cos(t*1.51+x),s))
    return ''.join(p)


@lru_cache(1)
def quay():
    p=[oval(0,22,415,198,'#924b33'),oval(0,10,423,192,'#e3a460'),
       oval(0,0,438,197,'#f0c78d'),oval(0,0,384,163,ref('port'))]
    for i in range(70):
        a=2*pi*i/70
        x=413*cos(a);y=181*sin(a)
        p.append(line(f'M{384*cos(a)} {163*sin(a)}L{438*cos(a)} {197*sin(a)}','#825339',2,.8))
        if i%2==0:
            p.extend([rect(x-5,y-13,10,18,ref('pillar')),oval(x,y-13,5,2,'#f9d692')])
    return ''.join(p)


def simmer(t,heat):
    p=[]
    rng=Random(818)
    for i in range(45):
        r=sqrt(rng.random())*.87
        a=rng.random()*2*pi+t*.12
        x,y=369*r*cos(a),149*r*sin(a)
        v=(t*(.55+r*.28)+i*.37)%1
        intensity=(.4+.6*sin(pi*v))*(.42+.57*heat)
        p.append(oval(x,y,35*v+6,16*v+3,'none',intensity*(1-v),edge='#ffe194',width=2.5))
        if v<.67:
            s=sin(v*pi*1.49)
            p.extend([oval(x,y-5*s,22*s,15*s,ref('bubble'),intensity),
                      oval(x-7*s,y-10*s,7*s,3*s,'#fff8be',intensity)])
    return ''.join(p)


def skillet(t,heat):
    p=[oval(0,122,510,258,ref('heat'),.79),
       line('M-347 -30L-890 -164','#251727',67),line('M-359 -36L-891 -171','#754130',48),
       line('M-475 -79L-881 -177','#ea9961',5,.66),
       oval(-891,-169,23,19,'#24202d',edge='#cb7041',width=5)]
    for j in range(23):
        q=j*7+t*(2+j%4)
        h=(77+48*sin(q))*(1+.73*heat)
        p.append(g(path(f'M-30 0Q-49 {-h*.4} {18*sin(q)} {-h}Q42 {-h*.26} 26 0Z',ref('tongue')),
                   j*33-360,243-51*cos(j*.29)**2,14*sin(q*.8)))
    p.extend([path('M-434 3C-422 230 -232 256 -12 257C220 253 414 229 434 3Z',ref('copper'),'#2e1928',5),
              oval(0,0,439,197,ref('edge'),edge='#ffc986',width=4),
              oval(0,1,417,179,'#4a2828'),oval(0,15,389,151,ref('oil')),
              line('M-380 117Q-258 243 77 218M116 214Q270 194 320 163','#ed9c4c',4,.87),
              g(simmer(t,heat),0,14)])
    for i in range(10):
        a=(.23*t+.1*i)%1
        x=211*cos(i*1.7)+65*sin(i+2*a)
        y=-22-258*a
        p.append(oval(x,y,35+84*a,67+64*a,ref('steam'),(.21+.43*heat)*sin(a*pi),23*sin(i+t*.72)))
    return ''.join(p)


@lru_cache(1)
def panel():
    p=[rect(65,110,463,626,'#10162a',9,.87),rect(83,124,427,598,ref('ink'),6),
       line('M94 134H500V709H94ZM103 141H491V701H103Z','#daa65e',2,.78),
       line('M163 422H270M324 422H430','#c68b4a',2.3),
       path('M280 422L297 409L314 422L297 435Z','#ce8c46'),oval(297,422,5,5,'#ffe995')]
    for x in (103,491):
        for y in (141,701):
            p.append(g(path('M-22 0Q1 -4 0 -23Q8 -6 34 0Q1 4 0 27Q-3 7 -22 0Z','#ebbe74'),x,y))
    return ''.join(p)


def names(lib,img,t,m):
    from lettering import put
    # 相同的 ar 和 ago 先用同一种浅色，再随「读起来」转成金色。
    for y,initial,middle,zh,mark in [(281,'C','th','迦太基','name'),(527,'s','t','煎锅','stove')]:
        a=at(t,m[mark]-.16,.67)
        match=at(t,m['sound']-.07,m['alike']-m['sound']+.23)
        ink='#ffda70' if match>.32 else '#ffedcf'
        groups=[(s,'latin',86,1.3,col) for s,col in ((initial,'#ffedcf'),('ar',ink),(middle,'#ffedcf'),('ago',ink))]
        put(lib.over,img,groups,356,round(y*1.2),a)
        title(lib,img,zh,298,y+76,39,a,'kai','#f1c993',5)


def paint(lib,t,d,m):
    defs=[gradient('sky',['#365579','#c97f78','#ffbc70','#ffe1a0']),
          gradient('sea',['#789b9a','#42797c','#14556d','#142e4b']),
          gradient('slope',['#a3755d','#d4954b']),
          gradient('pillar',['#85452c','#ffe8b6','#9b6435'],horizontal=True),
          gradient('sail',['#f5c67e','#ffefd2','#efbe76'],horizontal=True),
          gradient('boat',['#bc603c','#562c2c']),
          gradient('port',['#417a76','#4e9d9d','#1b5169'],True),
          gradient('ink',['#2a273b','#172236','#0f1a2a']),
          gradient('stove',['#a74a30','#4d2030','#110d20'],True),
          gradient('copper',['#44202b','#ca6330','#78432a','#51262b','#24151e'],horizontal=True),
          gradient('edge',['#a04429','#e98842','#693228']),
          gradient('oil',['#f9ac31','#db6621','#8c2c1f'],True),
          gradient('bubble',['#ad3023','#faae28','#fff695'],True),
          gradient('tongue',['#ff340e','#ffce48','#f54312']),
          gradient('heat',[('#fff693',.94),('#ff6227',.68),('#ff4d00',0)],True),
          gradient('steam',[('#ffefb7',.71),('#ffe4bb',.36),('#fff2cb',0)],True)]
    q=at(t,m['pun']-1.19,m['latin']-m['pun']+1.35)
    first=pulse(t,m['pan']-1.03,m['name']+.76,1.39)
    hot=at(t,m['town']-.39,m['hot']-m['town']+.68)
    pan=first+hot
    heat=pulse(t,m['boil']-.62,m['pot']+.53,1.16)+at(t,m['hot']-.18,m['fall']-m['hot']+.31)
    center=821+207*q
    p=[g(bay(t),77*q),rect(0,0,1600,900,ref('stove'),alpha=pan*.94)]
    port=[quay(),g(boat(),65+86*cos(.23*t),76+7*sin(2*t),2*sin(t*2),.81),
          g(simmer(t,0),alpha=.82*heat)]
    p.extend([g(port,center,486,alpha=1-pan),g(skillet(t,heat),center,486,alpha=pan),
              mote(t,120,73,380,175,1175,578,1,.65*pan),g(panel(),-89*(1-q),0,alpha=q)])
    img=canvas(lib,defs,p)
    names(lib,img,t,m)
    return img
