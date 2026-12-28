"""两只同样的水杯、同一块分开的饼。帘幕改变了观看的位置，食物本身不变。"""
from .draw import *

def glass(f,t):
    y=-8-121*f
    w=54+8*f
    body=[oval(0,9,90,14,'#1d131d',.64),
          path('M-65 -159L-54 0Q0 23 54 0L65 -159Z',ref('glass'),'#b6e2df',3.1),
          oval(0,-159,65,13,'none',.82,edge='#d6f6ed',width=2.8)]
    if f:
        body+=[path(f'M{-w} {y}Q0 {y+26} {w} {y}L53 -6Q0 15 -53 -6Z',ref('spring')),
               oval(0,y,w,12,'#9ddae0',.77,1.6*sin(t*6)*(1-f)),
               oval(0,y,w-6,8,'none',.65,edge='#dffff7',width=1.8)]
        for k in range(4):
            u=(t*.89+.25*k)%1
            body.append(oval(0,y,50*u,8*u,'none',(1-f)*(1-u),edge='#fffce8',width=1.8))
    body+=[line('M-51 -141L-44 -46M-44 -34L-43 -23M49 -136L46 -84','#e8ffff',4,.74),
           line('M-49 -3Q0 12 49 -3','#def8dd',3,.8),oval(0,4,47,7,'#d5fde6',.18)]
    return ''.join(body)

def decanter(x,y,angle):
    body=[path('M45 -68C162 -100 114 55 52 63','none','#d0a368',16),
          path('M-80 -107Q-22 -82 42 -96Q26 -38 56 -14C115 39 58 106 3 103C-82 105 -93 35 -56 -12Q-20 -49 -80 -107Z',ref('jug'),'#d7b579',3.3),
          line('M-37 -51Q-10 -41 36 -52M-41 -44Q-11 -34 36 -45M-74 17Q0 54 77 17M-77 27Q0 64 79 26M-62 72Q0 95 67 71','#f5d28c',3.5,.83)]
    for i in range(7):
        q=-60+i*20
        body.append(g(path('M-7 0L0 -10L7 0L0 10Z','#f4c179'),q,65-q*q*.004))
    return g(body,x,y,angle,.68)

@lru_cache(2)
def bread(sign):
    side=path('M0 -60C78 -64 160 -35 159 6Q151 66 0 68L8 37L-2 23L11 -3L1 -18L9 -42Z',
              '#a7562c','#6f3828',2)
    crust=path('M0 -68C76 -70 157 -41 160 -4Q143 53 0 50L8 25L-2 13L11 -12L1 -25L9 -49Z',ref('baked'),'#e79d4a',2.3)
    if sign<0:
        side=side.replace('L8 37L-2 23L11 -3L1 -18L9 -42','L-8 37L2 23L-11 -3L-1 -18L-9 -42')
        crust=crust.replace('L8 25L-2 13L11 -12L1 -25L9 -49','L-8 25L2 13L-11 -12L-1 -25L-9 -49')
    out=[side,crust]
    rng=Random(sign+62)
    for j in range(49):
        u=rng.uniform(13,136)
        y=-7+rng.uniform(-44,39)*sqrt(1-(u/144)**2)
        out.append(oval(u,y,rng.uniform(1.9,5.7),rng.uniform(1.2,2.8),
                       rng.choice(['#ffe7aa','#b56932','#f1b959']),.87,rng.randrange(-65,72)))
    return g(out,scale=sign,sy=1)

@lru_cache(1)
def room():
    out=[rect(0,0,1600,900,ref('dusk'))]
    for side in (-1,1):
        alcove=[path('M-226 600V297Q-204 128 0 92Q200 132 226 297V600Z','#322739','#916747',6),
                path('M-202 600V297Q-186 146 0 113Q177 144 202 297V600Z',ref('horizon')),
                oval(6,316,65,65,ref('aura'),.4),ridge(18,-207,518,455,80,'#704456',65)]
        for j in range(12):
            x=-196+j*32
            y=437+30*sin(j+.35)
            alcove.extend([rect(x,y,34,120,'#4b3a4d'),rect(x+7,y+10,9,18,'#ffcd82',1,.55)])
        alcove.append(line('M-201 320H201M-154 199V553M153 199V553','#45313a',10))
        out.append(g(alcove,800+side*514,scale=side,sy=1))
    out.append(rect(0,539,1600,361,ref('table')))
    for j in range(18):
        out.append(line(f'M0 {545+j*18}Q331 {525+18*j} 850 {551+18*j}T1620 {541+18*j}','#efb678',2,.13))
    out.append(oval(800,651,420,122,'#321c22',.59))
    for w,h,c in [(416,111,'#9f7044'),(408,107,'#e8bc7a'),(398,102,'#39555c'),(367,89,'#203944')]:
        out.append(oval(800,640,w,h,c))
    return ''.join(out)

def paint(lib,t,d,m):
    defs=[gradient('dusk',['#181830','#212635','#393045']),
          gradient('horizon',['#142133','#3f5c78','#d88965','#ffcd8d']),
          gradient('table',['#98634a','#724535','#3f202d']),
          gradient('glass',[('#7fd2d6',.65),('#5bb7ba',.24),('#beeae8',.5)],horizontal=True),
          gradient('spring',['#65b9c9','#327b95','#2c566d']),
          gradient('jug',['#643222','#ad5234','#d98b53','#9d4a36','#522535'],horizontal=True),
          gradient('baked',['#e2a055','#ffc978','#e9a247','#ae6434'],True),
          gradient('cloth',['#42172c','#8d3941','#572234','#361c2c'],horizontal=True)]
    slide=at(t,m['stolen']-.2,1.12)
    curtain=at(t,m['dark']-.42,1.47)
    split=at(t,m['cake']-.36,1.44)
    focus=at(t,m['sweet']-.56,1.31)
    layers=[room(),mote(t,271,48,84,310,1440,307,.66,.64)]
    for s in (-1,1):
        start=m['same']-1.58+(1 if s==1 else 0)*2.09
        rise=at(t,start+.09,1.24)
        pour=pulse(t,start,start+1.34,.29)
        x=800+s*321
        if pour:
            layers.extend([line(f'M{x} 356Q{x+7*s} 376 {x} {546-121*rise}','#60c0d1',10*pour),
                           line(f'M{x} 356Q{x+7*s} 376 {x} {546-121*rise}','#daffff',2.2*pour)])
        dx=(221*slide if s>0 else 0)
        layers.append(g(glass(rise,t),x+dx,561-38*sin(pi*slide)*(s>0)))
    # 沿壶嘴的世界坐标旋转壶身，先后注入两杯，液面齐平。
    on=pulse(t,m['same']-2.06,m['stolen']+.77,.67)
    move=at(t,m['same']-.23,.73)
    rot=-43+43*sin(pi*move)
    x=479+642*move;y=356-36*sin(pi*move)
    theta=rot*pi/180
    layers.append(g(decanter(x+.68*(80*cos(theta)-107*sin(theta)),y+.68*(80*sin(theta)+107*cos(theta)),rot),alpha=on))
    for s in (-1,1):
        layers.append(g(bread(s),800+s*split*132+(194*curtain if s==1 else 0),623,split*6*s))
    # 幕布移入，只让右边的那一份处在阴影里。
    layers.append(rect(930,0,670,764,'#131125',alpha=.34*curtain))
    for j in range(6):
        layers.append(g(path('M0 -8H98L76 647Q56 681 0 653Z',ref('cloth')),1600+j*80-261*curtain,0,angle=-1.6*curtain))
    layers.append(rect(0,0,1600,900,'#131323',alpha=.59*focus))
    img=canvas(lib,defs,layers)
    title(lib,img,'箴言  9:17',800,122,34,1-.62*focus,'serif')
    title(lib,img,'偷来的水是甜的，',800,195,54,at(t,-.18,.62)*(1-.8*focus))
    title(lib,img,'暗吃的饼是好的。',800,267,54,at(t,m['bread']-.27,.7)*(1-.8*focus))
    # 末句只改变视觉重心，没有改变水的颜色和数量。
    title(lib,img,'甜的不是水',800,394,51,focus,'serif')
    title(lib,img,'是 偷',800,502,87,at(t,m['steal']-.34,.56),'kai','#ffd887')
    return img
