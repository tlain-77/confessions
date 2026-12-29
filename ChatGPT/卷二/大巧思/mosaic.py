"""彩窗上的一颗心。每一块红玻璃都能在原处找到自己的边，不增添也不丢弃。"""
from .draw import *


@lru_cache(1)
def tracery():
    p=[rect(-115,-112,1840,1172,ref('chapel'))]
    for x in (170,328,514,1086,1272,1430):
        p.extend([line(f'M{x} 946V154Q{x} 64 {x+65} -12','#060c21',20),
                  line(f'M{x+4} 895V154Q{x+4} 64 {x+70} -12','#6c5961',2.5)])
    for side in (-1,1):
        panel=[path('M-147 867V171Q-131 42 0 -18Q131 42 147 171V867Z','#101831','#877047',4)]
        for j in range(-3,7):
            for i in (-1,0,1):
                y=205+j*113-56*abs(i)
                if y<124:continue
                panel.append(g(path('M0 -57L62 0L0 57L-62 0Z',ref('azure' if (i+j)%2 else 'jade'),'#10182b',7),
                               i*94,y,scale=.77,sy=.97))
        p.append(g(panel,800+469*side,83))
    p.extend([oval(800,442,358,358,'#080e22',edge='#ae8754',width=8),
              oval(800,442,341,341,'none',edge='#653947',width=13)])
    # 玫瑰窗的窗棂固定在墙上，空出的每一处都透得进晨光。
    for i in range(24):
        arch=[path('M-41 -263Q-49 -300 0 -337Q49 -300 41 -263L0 -175Z',ref('azure' if i%2 else 'jade'),'#0d1022',6),
              path('M-21 -266Q-20 -303 0 -317Q19 -302 22 -267L0 -215Z',ref('amber'),'#38203c',4),
              path('M-11 -269L0 -302L11 -269L0 -249Z','#ffde8a','#8b532c',3),
              oval(0,-222,8,8,'#9ed9dc',edge='#174067',width=3),
              oval(0,-327,4.6,4.6,'#efd086')]
        p.append(g(arch,800,442,15*i))
    p.extend([oval(800,442,231,231,ref('halo'),edge='#061325',width=13),
              oval(800,442,224,224,'none',edge='#bc945e',width=3.6),
              oval(800,442,209,209,'none',edge='#efc067',width=2.3)])
    for i in range(30):
        p.append(g(path('M-4 -216L0 -221L4 -216L0 -211Z','#fddc8a'),800,442,i*12))
    return ''.join(p)


# 左上为王冠，右上为钱币，左下为酒杯，右下为月桂。都镶嵌在两扇边窗上。
PLACES=[(330,302),(1270,302),(330,587),(1270,587)]


@lru_cache(4)
def emblem(i):
    metal='#eebd66'
    p=[oval(0,0,106,106,'#181626',edge='#674344',width=6),
       oval(0,0,93,93,ref('jade'),edge='#e8bb63',width=4)]
    if i==0:
        p.extend([path('M-46 31L-62 -38L-24 -12L0 -52L24 -12L62 -38L46 31Z',ref('amber'),metal,3.5),
                  line('M-45 22H45M-39 39H39',metal,4),
                  path('M0 -15L11 3L0 15L-11 3Z','#ba372e',metal,2)])
        for x in (-59,0,59):
            p.append(oval(x,-55 if not x else -38,7,7,'#fde497'))
    elif i==1:
        for x,y in ((-24,-22),(24,14)):
            p.extend([oval(x,y,40,40,ref('amber'),edge=metal,width=4),
                      oval(x,y,32,32,'none',edge='#713c31',width=2),
                      g(path('M0 -24L5 -7L21 -4L8 6L12 21L0 9L-12 21L-8 6L-21 -4L-5 -7Z','#fff0a9','#ae723e',1.6),x,y)])
    elif i==2:
        p.extend([path('M-46 -51H46Q45 8 6 17L4 33L35 52H-35L-4 33L-6 17Q-45 9 -46 -51Z',ref('amber'),metal,3),
                  oval(0,-47,44,10,'#962533',edge='#ffdc7f',width=4),
                  line('M-40 -24Q0 -9 40 -24M-22 45H22',metal,3.2)])
    else:
        for s in (-1,1):
            branch=[line('M-9 59Q68 13 27 -56',metal,3)]
            for j in range(6):
                a=j*.41-.91
                x=38*cos(a);y=-47*sin(a)
                branch.append(oval(x,y,10,21,metal,angle=28-j*16))
            p.append(g(branch,scale=s,sy=1))
    return ''.join(p)


def rim(a):
    return 181*sin(a)**3, -11.1*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))-17


@lru_cache(20)
def tile(i):
    edge=[rim((i+k/10)*pi/10) for k in range(11)]
    x,y=edge[5]
    # 原点不变的内缘三角形，拼回去后共用相邻放射缝。
    p=[path(points([(0,0),*edge])+'Z',ref(('rose','ruby','wine')[i%3]),'#4d1a29',3),
       line(points(edge),'#ffc078',3),
       path(points([(x*.17,y*.17),edge[1],(x*.74,y*.74)])+'Z','#ffb369',alpha=.46),
       line(points([(x*.32,y*.32),edge[7]]),'#ffefb9',1.65,.55)]
    return ''.join(p)


def pose(i,t,m):
    x,y=rim((i+.5)*pi/10)
    zone=(1,3,2,0)[i//5]
    tx,ty=PLACES[zone]
    a=i*2*pi/5
    begin=m['turn']+.23+i*.12
    leave=at(t,begin,m['breaks']-begin+.92)
    gather=at(t,m['call']-.78+(19-i)*.071,m['whole']-m['call']-.03)
    v=leave*(1-gather)
    # 离散时看得见每一片的来路。收回时先回到心尖，才轮到最后的缺口。
    bend=sin(pi*v)
    px=800+(tx-800+93*cos(a)+6*sin(1.5*t+i))*v
    py=442+(ty-442+94*sin(a)+6*cos(t+i))*v+(-1)**i*71*bend
    angle=(93+(43*i)%114)*v*(-1 if i%3 else 1)
    return px,py,angle,1-.67*v,v


def paint(lib,t,d,m):
    defs=[gradient('chapel',['#465160','#121d38','#090b21'],True),
          gradient('azure',['#207ca3','#155082','#142953'],True),
          gradient('jade',['#2d7476','#164b5c','#231f45'],True),
          gradient('amber',['#f9be56','#b96a35','#6e3139']),
          gradient('halo',['#ffde86','#bb722e','#601e37'],True),
          gradient('ruby',['#a02536','#ec4a39','#f78943']),
          gradient('rose',['#ff955d','#ce2736','#992131']),
          gradient('wine',['#7d2147','#ce2939','#ff5736'])]
    dawn=at(t,m['plea'],m['bind']-m['plea']+.6)
    shine=pulse(t,m['one']-.61,m['leave']+.3,1.1)+at(t,m['confess'],m['whole']-m['confess']+.7)
    unite=at(t,m['pray']-.26,m['unite']-m['pray']+.87)
    out=[tracery(),rect(-40,-40,1690,988,'#0c0d1d',alpha=.41*(1-dawn))]
    for i,(x,y) in enumerate(PLACES):
        lit=pulse(t,m['scatter']+.51*i,m['bring']-.37*i,1.14)
        out.extend([g(emblem(i),x,y,alpha=.25+.75*lit),
                    oval(x,y,157,169,ref('aura'),.42*lit)])
    out.append(oval(800,442,398,398,ref('aura'),.44*shine))
    for i in range(20):
        x,y,angle,size,away=pose(i,t,m)
        out.append(g(tile(i),x,y,angle,size))
    for i in range(20):
        a=i*pi/10
        ray=(.26+.24*cos(3*t+i))*unite
        out.append(g(path('M-4 -12L-15 -245L3 -381L10 -144Z',ref('amber'),alpha=ray*.49),800,442,degrees(a)))
    out.extend([oval(800,416,151,189,ref('aura'),.42*unite),
                mote(t,819,92,210,271,1234,601,.85,.92)])
    z=1+.09*(1-dawn)+.086*unite
    return canvas(lib,defs,[g(out,800*(1-z),442*(1-z),scale=z)])
