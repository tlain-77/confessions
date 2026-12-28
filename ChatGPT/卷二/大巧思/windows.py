"""几扇窗，同一场误会。让真实静止的杯子和想象中举起的杯子处在不同景深。"""
from .draw import *

@lru_cache(None)
def house():
    rng=Random(272)
    out=[rect(-40,-30,1680,975,ref('brick'))]
    for j in range(23):
        y=43*j
        for i in range(-1,16):
            x=i*116+j%2*58
            out.append(rect(x,y,113,40,rng.choice(('#482c42','#69505b','#835956','#553a46','#603948')),4,.4))
            out.append(line(f'M{x+6} {y+2}h101','#ce9466',1,.15))
    for x in (300,800,1300):
        # 石券、窗扇、暖灯与窗台属于实体层。窗内书本各不相同。
        out.append(g(path('M-187 690V321A187 187 0 1 1 187 321V690Z','#181b32','#31202d',16),x))
        for i in range(17):
            a=-90+(i+.5)*180/17
            out.append(g(path('M-16 -184L-20 -226L20 -226L16 -184Z',
                              '#986454' if i%3 else '#805344','#443045',2.5),x,321,a,1.05 if i==8 else 1))
        for side in (-1,1):
            xx=x+side*205
            for i in range(7):
                out.append(rect(xx-18,321+52*i,37,50,'#694453' if i%2 else '#875d58',3))
        layer=[path('M-163 651V320A163 163 0 1 1 163 320V651Z',ref('lamp')),
               line('M0 158V307M-112 206L0 307L112 206M-157 267L0 307L157 267M-165 307H165','#503847',8),
               path('M-163 320H163V630H-163Z',ref('room'))]
        for side in (-1,1):
            layer.append(g(path('M0 0H64Q74 100 18 185Q63 266 49 330H0Z','#864652' if x!=800 else '#386067'),-side*163,320,scale=side,sy=1))
            layer.append(g(line('M18 0Q42 80 8 185Q35 251 24 323M0 186L20 184','#fbc681',2.8,.56),-side*163,320,scale=side,sy=1))
        layer+=[rect(-171,614,342,47,ref('wood')),line('M-170 614H170','#f6c283',3),
                oval(-31,620,65,7,'#120d22',.5)]
        for j in range(2+x//530):
            w=rng.randint(61,90)
            layer.append(g(rect(0,0,w,15,'#e7c89f',2)+line(f'M{w} 0H0V14H{w}','#623344' if j%2 else '#20505b',3.3),
                           rng.randint(46,64),596-j*16))
        layer.extend([rect(-203,659,406,34,'#332839',3),rect(-228,643,456,23,'#a87861',3),
                      line('M-225 644H225','#d39c71',4),rect(-218,670,436,8,'#724957')])
        out.append(g(layer,x))
    return ''.join(out)

def cup(t,ghost=False):
    # 杯沿的椭圆和两侧高光均随杯身转动。
    body=[path('M-33 -91L-24 -6Q0 6 24 -6L33 -91Z','#ffefcb' if not ghost else '#8ed0dc','#ffecd2',2.6,.32),
          path('M-29 -62Q0 -54 29 -62L22 -9Q0 -1 -22 -9Z',ref('amber')),
          oval(0,-62,29,5.8,'#ffdb8d'),oval(0,-91,33,7,'none',.95,edge='#ffefc6',width=2.5),
          line('M-25 -81L-19 -20M26 -79L20 -21','#fff4d5',2.8,.87)]
    for k in range(6):
        v=(t*.45+k*.19)%1
        body.append(oval(-15+6*k,-12-46*v,1.7,1.7,'#fff6d1',.85*sin(pi*v)))
    return ''.join(body)

def paint(lib,t,d,m):
    defs=[gradient('brick',['#27253a','#68404a','#171b32']),
          gradient('lamp',['#774e4e','#e19458','#ffce8d']),
          gradient('wood',['#b66e4d','#694049','#422d38']),
          gradient('amber',['#ecab4c','#bc5830']),
          gradient('room',['#583746','#bd6950','#805256','#322232'])]
    layers=[house()]
    held=at(t,m['think']-.45,1.3)*(1-at(t,m['actually']+.05,1.64))
    for j,x in enumerate((300,800,1300)):
        lamp=at(t,.14+j*.46,1.6)
        layers.extend([oval(x,265,186,167,ref('aura'),lamp*(.33+.04*sin(.91*t+j))),
                       g(cup(t+j),x-31,614,(-1)**j*2.8,.92)])
        layers.append(g(path('M-161 602V324H161V602Z','#1c2e49',alpha=.52*held),x))
        rise=at(t,m['other']-.35+.24*j,1.65)
        clink=pulse(t,m['act']-.43+.15*j,m['everyone']+1.1,.95)
        if held:
            for sign in (-1,1):
                v=sin(t*1.42+sign+j*.9)
                delta=65-13*rise+9*clink
                layers.append(g(cup(t+.53*j,True),x+sign*delta,520-29*rise-16*clink+4*v,
                                -sign*(7+13*clink)+v,1.08,held*.86))
            # 倒影相碰的光只出现在两只想象中的杯子之间。
            bright=sin(pi*at(t,m['act']+.18+.15*j,1.13))*held
            for k in range(5):
                layers.append(g(line('M0 -14V-32','#ffe8a2',3.1,bright),x,376,38*(k-2)))
        layers.append(g(path('M-157 325H-113L-162 448V354ZM93 325H140L30 608H-15Z','#ffdcb6',alpha=.067),x))
        layers.append(g(path('M-161 638V320A161 161 0 1 1 161 320V638Z','#15283d',alpha=(1-lamp)*.73),x))
    layers.append(mote(t,609,64,-20,221,1670,578,.47,.59))
    z=1+.037*at(t,0,m['act'])-.03*at(t,m['actually']-.4,3.4)
    a=canvas(lib,defs,[g(layers,800*(1-z),410*(1-z),scale=z)])
    for j,x in enumerate((300,800,1300)):
        q=at(t,m['private']-.85+j*.44,1.15)
        alpha=q*(1-at(t,m['think']-.86,1.08))+at(t,m['actually']+1.17+j*.12,.86)
        title(lib,a,'不太自在',800+z*(x-800),425,37,alpha,'kai')
    title(lib,a,'我以为，别人都很享受',800,731,42,held,'serif')
    return a
