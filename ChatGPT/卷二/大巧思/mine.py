"""智利铜矿。以剖面和灯的数量交代受困、钻通、报平安与返回地面。"""
from .draw import *

@lru_cache(None)
def rock():
    rng=Random(700)
    out=[rect(-300,235,2150,800,ref('ore'))]
    for j in range(10):
        y=263+j*59
        v=rng.uniform(0,5)
        ridgepts=[(i,y+24*sin(i*.009+v)+28*sin(i*.003-v)+rng.uniform(-10,10)) for i in range(-300,2000,45)]
        out.append(path(points(ridgepts)+'L2000 980H-300Z',['#271f2e','#5a3543','#201d30','#272435','#4f3037'][j%5],alpha=.59))
        for z in range(3):
            out.append(g(line(points(ridgepts),('#c3734c','#df985b','#f5c182')[z],rng.uniform(.8,2.8),.22-z*.041),y=7*z))
    for _ in range(280):
        x=rng.randrange(-80,1710);y=rng.randrange(262,840);k=rng.random()*1.3+.3
        out.append(g(path('M-6 1L-3 -2L10 -1L6 2Z',rng.choice(['#b17256','#17151e','#e5a668']),alpha=.28),x,y,rng.uniform(-28,28),k))
    out.append(line('M51 236L275 349L123 429L560 611L659 630','#291925',22))
    out.append(line('M51 236L275 349L123 429L560 611L659 630','#b4835a',2.6,.65))
    for i in (0,1,2,3,4,5):
        out.append(g(line('M0 -17L11 -5L6 8L20 17','#bf7a53',1.9,.65),96+i*290,290+i%2*93,-9+i*16,1.7))
    out.append(path('M531 652L546 581L602 555L720 548L789 555L915 542L984 557L1009 621L990 677L910 695L590 686Z','#2d2029','#895040',6))
    out.append(path('M541 646L558 592L610 564L703 559L818 566L962 562L998 624L985 663L926 681L598 679Z','#131829'))
    for i in range(6):
        x=585+i*76
        out.append(line(f'M{x} 672V588L{x+29} 563M{x-21} 566L{x} 588','#aa6846',4,.45))
    return ''.join(out)

def headgear(x,t):
    out=[line('M-80 0H80M-45 0L-14 -119H14L45 0M-22 -91H22M-34 -39H34M-24 -90L34 -40L-45 0M24 -90L-34 -40L45 0','#172134',7),
        line('M-78 -4H74M-43 -1L-12 -117H13L44 -2','#916348',2.4),
        oval(0,-112,15,15,'#203142',edge='#d29a64',width=2),
        g(line('M-10 0H10M0 -10V10','#ca9163',2),0,-112,27*t),
        rect(-108,-30,49,26,'#243140'),rect(-103,-26,20,12,'#fecd80',1),node(18,-120,3,.8+.2*sin(4*t))]
    return g(out,x,237)

def paint(lib,t,d,m):
    defs=[gradient('sky',['#183347','#966057','#e99c67','#ffd797']),
          gradient('ore',['#8e5346','#563946','#262336','#1a1e32']),
          gradient('page',['#fff2ce','#e1c08f','#f4d6a5'])]
    fall=at(t,m['fall']-.24,1.22)
    drill=at(t,m['drill']-.9,m['hit']-m['drill']+1.18)
    drawup=at(t,m['up']-.21,1.88)
    day=at(t,m['wait']-.72,3.52)
    lift=at(t,m['lift']-.27,m['top']-m['lift']+.55)
    p=t/d
    layers=[rect(0,0,1600,900,ref('sky')),rect(0,0,1600,300,'#eb9c63',alpha=.36*day)]
    sx=1282-130*p;sy=160+57*at(t,0,9)-90*day
    layers.extend([oval(sx,sy,220,220,ref('aura'),.7),oval(sx,sy,51,51,'#ffe7ae')])
    for i,color in enumerate(['#aa6955','#744352','#372f42']):
        x=-16*t*(i+1)/d
        layers.append(g(ridge(55+i,-180,183+i*20,2050,91-i*29,color,135-i*31),x))
    for j in range(5):
        x=1220+62*j
        layers.extend([rect(x,198-j%2*10,48,39+j%2*10,'#252936'),rect(x+8,208,14,7,'#ffc678',alpha=.74)])
    layers.extend([rock(),line('M0 232H1600','#e5ac6c',4),headgear(930,t),headgear(248,t*.6),mote(t,11,56,5,243,1560,78,.56,.55)])
    # 坍塌发生在旧巷道，新钻孔沿避难所另一端垂直下探。
    stones=[]
    rng=Random(61)
    for j in range(17):
        z=at(t,m['fall']-.45+j*.038,.61)
        stones.append(g(path('M-29 0L-9 -24L17 -18L31 3L9 22L-20 17Z','#91533c','#3c2930',2),
                     238+rng.uniform(-51,25),336+rng.uniform(-16,47)-51*(1-z),z*rng.randrange(-55,60),.42+rng.random()*.54,z))
    layers.append(g(stones))
    # 左尺只表示相对深度，不当作按比例的井道图。
    mdepth=at(t,m['depth']-1.52,1.73)
    y=246+375*mdepth
    layers.append(line(f'M443 246V{y:.1f}','#e4bc83',2.1,.87))
    for j in range(8):
        y=246+375*j/7
        if mdepth>=j/7:layers.append(line(f'M{421 if j in (0,7) else 433} {y}H452','#efc47e',2.3))
    y=239+345*drill
    layers.extend([line(f'M930 233V{y:.2f}','#171a26',28),line(f'M917 237V{y:.2f}M943 237V{y:.2f}','#c99763',2,.8)])
    drill_y=239+(y-239)*(1-drawup)
    layers.append(line(f'M930 207V{drill_y:.2f}','#ebc294',4,1-day))
    bit=[path('M-8 -19H8L9 -2L0 12L-9 -2Z','#c3c1b7','#594651',2)]
    for i in range(3):bit.append(line(f'M-8 {-18+i*6}l16 4','#82685d',2))
    layers.append(g(bit,930,drill_y,scale=1.32,alpha=at(t,m['drill']-1,.4)*(1-day)))
    if .12<drill<1: layers.append(oval(930,drill_y,76,42,ref('aura'),.83))
    # 33 盏彼此可数的灯。最后以时间压缩的方式把它们放回地面。
    for j in range(33):
        on=at(t,m['men']-.12+.038*j,.34)
        x=625+(j%11)*26;y=595+(j//11)*28
        phase=at(t,m['lift']-.2+(j*.068),.82)
        if phase<.48:layers.append(node(x,y,5+.38*sin(j+t*1.9),on*(1-ease(phase/.48))))
        if phase>.46:layers.append(node(501+12.1*j,212-2*sin(.5*j),4.1,ease((phase-.46)/.54)))
    if day>0:
        for j in range(2):
            r=at(t,m['lift']-.6+j*1.49,1.64)
            q=1-r
            layers.append(g([rect(-10,-25,20,50,'#e8c8a1',7),rect(-10,-15,20,18,'#a74c37',2),rect(-8,-11,16,7,'#182333',2),node(0,13,3.4)],930,214+400*q,alpha=4*r*q))
    layers.append(oval(926,218,235,143,ref('aura'),.59*lift))
    # 纸条从钻头旁展开，留在剖面右边。文字按同一句实录给出。
    paper_on=pulse(t,m['note']-.8,m['wait']+.38,.68)
    k=at(t,m['note']-.86,1.02)
    if paper_on:
        sheet=[path('M-224 -108L216 -111L222 95L182 101L-222 102Z','#120e14',alpha=.5),
               path('M-236 -117L211 -120L213 57L180 89L-231 91L-238 61Z',ref('page')),
               path('M180 89L181 56L213 57Z','#c8a278')]
        for j in range(4):sheet.append(line(f'M-214 {-57+j*41}h398','#935750',1,.23))
        for i,s in enumerate(('我们三十三个人','都在避难所里，','都还好。')):
            q=at(t,[m['note']+.23,m['note']+1.76,m['safe']-.8][i],.56)
            sheet.append(f'<text x="-182" y="{-22+i*42}" font-size="33" letter-spacing="3" font-family="LXGW WenKai,Noto Serif CJK SC" fill="#932f29" opacity="{q}">{s}</text>')
        layers.append(g(sheet,942+314*k,272+173*k,15-17*k,.11+.89*k,paper_on))
    img=canvas(lib,defs,layers)
    title(lib,img,'智利   ·   2010',223,114,39,at(t,.14,.72),'serif')
    title(lib,img,'地下约 700 米',301,623,33,at(t,m['depth']-.48,.71),'sans')
    title(lib,img,'第十七天',1284,402,48,pulse(t,m['day']-.4,m['note']-.56,.64))
    title(lib,img,'又过了五十天',1284,402,40,pulse(t,m['wait']-.45,m['top']-.16,.52))
    return img
