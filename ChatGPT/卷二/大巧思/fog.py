"""不是日出。光源的圆心固定，只有遮挡它的雾和水面的倒影变化。"""
from .draw import *

@lru_cache(None)
def shore(k):
    rng=Random(43+k)
    out=[];x=-240
    shore_y=485+54*k
    color=('#ac8781','#786475','#44485d')[k]
    while x<1840:
        w=rng.randrange(26,91)
        h=rng.randrange(38,166)
        if 830<x<1340:h*=.61
        if x<632 and rng.random()<.23:h*=1.73
        y=shore_y-h
        out.extend([rect(x,y,w,h+7,color),rect(x,y,w*.19,h,'#332e49',alpha=.15),rect(x+w*.15,y-9,w*.31,10,color)])
        if h>162:
            out.extend([line(f'M{x+w*.56} {y}v-46',color,2.5),rect(x+w*.26,y-16,w*.59,17,color)])
        for i in range(0,int(h*.052)):
            v=y+9+17*i
            out.append(line(f'M{x+w*.28} {v}h{w*.59}','#ffd3a4',2.7,.23 if rng.random()>.2 else .67))
        x+=w+rng.randrange(3,14)
    return ''.join(out)

def bridge(t):
    col='#313549'
    out=[rect(-65,542,1730,14,col),line('M-80 541H1700','#b77c62',2)]
    for x in (-242,320,882,1444):
        out.append(g(path('M-34 630L-19 506L-13 307H13L19 506L34 630H8L6 562H-6L-8 630Z',col),x))
        for i in range(1,13):
            y=484-i*14.5
            out.append(line(f'M{x-22*i} 542L{x} {y}L{x+22*i} 542',col,1.6,.89))
        out.extend([rect(x-41,608,82,24,'#282d40',3),node(x-1,303,2.1)])
    for j in range(8):
        x=(j*321+56*t)%1690-60
        out.append(g([rect(-13,-7,28,7,'#482e39',1),rect(-9,-11,16,6,'#2b3049',1),node(15,-5,2)],x,542))
    return ''.join(out)

def water(t,hidden):
    rng=Random(190)
    out=[rect(-25,582,1660,367,ref('river'))]
    for j in range(233):
        x=rng.uniform(-190,1720)+sin(rng.uniform(0,6)+t*.43)*17
        y=rng.uniform(586,904)
        out.append(oval(x,y,rng.uniform(11,70),rng.uniform(.61,2.4),rng.choice(['#f4bf92','#294358','#b8978b']),.24))
    for j in range(80):
        r=rng.random()
        x=1122+rng.uniform(-1,1)*(28+136*r)+10*sin(t+r*27)
        w=rng.uniform(3,37)*(1+r)
        out.append(oval(x,583+261*r,w,1.2+2*r,'#ffe7a2',(1-hidden)*(.58+.27*sin(j+t*1.9))))
    return ''.join(out)

def ferry(t):
    out=[path('M-135 -26H138L109 3H-106Z','#21273e'),line('M-128 -20H129','#d37d49',4.7),
         rect(-90,-53,182,27,'#d5a07a',3),rect(-71,-68,95,16,'#ad7361',2),
         line('M-9 -67V-98M-24 -86H5','#2c3144',3),node(-9,-98,3.2)]
    for j in range(10):
        out.append(rect(-84+17.5*j,-48,13,14,'#483949' if j%4 else '#ffd481',1))
    for j in range(8):
        u=(t*.37+j/8)%1
        out.append(line(f'M{120-u*388} {5+u*11}l{-22-66*u} 4','#f5cf9f',3.5,1-u))
    return g(out,120+t*26,691+sin(2*t)*2,sin(1.44*t)*.88)

def mist(t,peak,layer):
    # 同一层雾有不同尺度的软边，整层连续平移，不每帧重掷形状。
    rng=Random(485+layer)
    out=[]
    for j in range(17):
        x=rng.uniform(-590,2090)
        y=rng.uniform(115,601) if layer!=2 else rng.uniform(397,743)
        w=rng.uniform(287,563)
        out.append(oval(x,y,w,w*rng.uniform(.34,.65),ref('bank'),.82))
    speed=[25,-19,32][layer]
    return g(out,speed*(t-7),-layer*16*peak,alpha=peak)

def paint(lib,t,d,m):
    defs=[gradient('sky',['#344860','#bf8170','#ffc381','#f6dfab']),
          gradient('river',['#be8c79','#755769','#343952','#212739']),
          gradient('bank',[('#d4c9bb',.93),('#bbb7b8',.59),('#9b9fa8',.29),('#868493',0)],True),
          gradient('air',['#667082','#b0acaf','#c5b9af','#9c9ca1']),
          gradient('ray',[('#fff4ae',.66),('#ffbf88',.18),('#f6c68a',0)])]
    # 在“看不到”之前合拢，在回答“在”之后才渐渐吹开。
    cover=at(t,m['winter']-.72,m['gone']-m['winter']+.55)*(1-at(t,m['yes'],m['truth']-m['yes']+1.92))
    drift=.15+.75*cover
    sky=[rect(0,0,1600,900,ref('sky')),oval(1122,233,443,387,ref('aura'),.95),
         oval(1122,233,79,79,'#fff2b9')]
    for j in range(4):
        sky.append(g(path('M-15 0H25L162 460H-137Z',ref('ray')),1122,241,-43+31*j+3*sin(.66*t+j),alpha=.36))
    for j in range(2):
        sky.append(g(ridge(41+j,-240,374+j*55,2200,118,'#ba8875' if not j else '#b77d67',122),-t*.7*j))
    sky+=[g(shore(0),-1.1*t),rect(0,0,1600,610,ref('air'),alpha=cover),mist(t,drift,0),
          g(shore(1),-1.7*t),mist(t,drift*.9,1),g(shore(2),-2.6*t),water(t,cover),g(bridge(t),-3.95*t),
          mist(t,drift*.71,2),ferry(t)]
    # 河边的枯枝比远处的楼群平移更快，给雾留出前后的距离。
    branches=[line('M-120 849Q103 571 249 231M105 501Q27 399 69 155M201 321L363 245','#192337',18)]
    rng=Random(277)
    for x,y in ((76,401),(191,355),(347,260),(65,182),(244,247)):
        for i in range(6):
            dx=rng.randrange(-63,117);dy=rng.randrange(47,161)
            branches.append(g(line(f'M0 0q{dx} {-dy*.32} {dx} {-dy}l22 -29m-22 29l-16 -37','#20283c',rng.uniform(2,5)),x,y,sin(t*.8)*2))
    sky.append(g(branches,-42-t*8,41,scale=.84))
    return canvas(lib,defs,sky)
