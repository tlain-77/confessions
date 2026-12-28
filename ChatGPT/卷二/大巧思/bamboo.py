"""竹简、桑叶和一枚钱。所有字句为讲解用的现代汉语，刻痕按十日为一行。"""
from .draw import *

@lru_cache(None)
def slip(j):
    rng=Random(j+192)
    out=[rect(-24,-266,50,540,'#172129',8,.65),
         rect(-23,-270,46,532,ref('bark' if j%3 else 'pale'),5),
         line('M-19 -261V255M17 -257V251','#f8da98',1.6,.44)]
    for z in range(21):
        x=rng.uniform(-20,20);y=rng.uniform(-255,216)
        out.append(line(f'M{x} {y}q{rng.uniform(-2,2)} 15 0 {rng.randint(9,43)}','#7c5032',.7,.21))
    for y in [-217,207]:
        out.append(g([path('M-25 2Q-9 -2 23 0L24 10L-24 12Z','#453431'),
                      line('M-26 2L24 1M-23 8L23 6','#81573c',2.5),
                      line('M-24 0L-20 10M-18 1L-24 12','#d7ac71',1.6)],0,y))
    return ''.join(out)

def leaf(x,y,z,theta):
    # 桑叶的叶缘有锯齿，叶脉从柄端分出。
    border=[(0,19),(13,25),(24,25),(35,18),(31,17),(43,9),(38,8),(48,0),(42,0),(50,-12),
            (43,-11),(45,-23),(38,-20),(39,-31),(33,-28),(30,-39),(27,-34),(24,-44),(20,-40),(13,-47),(0,-76)]
    half=points(border)+'Q-14 -44 0 19Z'
    out=[g(path(half,'#789350','#394f39',2)),g(path(half,'#95ad63','#394f39',2),scale=-1,sy=1),
         line('M4 46Q0 33 0 17L0 -61','#c3d280',3.4)]
    for s in (-1,1):
        for i,w in enumerate([33,37,32,19]):
            out.append(line(f'M0 {13-i*15}q{s*w*.6} -5 {s*w} -20','#cfda90',1.7))
    return g(out,x,y,theta,z)

@lru_cache(None)
def cash():
    return ''.join([oval(0,0,44,44,ref('coin'),edge='#e8bf79',width=3.6),
                    oval(0,0,37,37,'none',edge='#594b34',width=2.3),
                    rect(-12,-12,24,24,'#273234',1),
                    line('M-13 14H14V-13H-13V14','#ecbf6d',2.7),
                    line('M-30 -8H-17M-23 -14V0M-31 1H-16M-24 0V12M-31 7H-16M18 -10H30L20 0L31 10M18 9L30 -3M23 -12L21 -16','#664832',2.1)])

def balance(t,m):
    unveil=at(t,m['ask']-.6,1.38)
    q=at(t,m['money']-.28,1.38)
    theta=-.061*at(t,m['leaf']-.6,1.24)+.221*q+.019*sin((t-m['money'])*5)*q*(1-at(t,m['money']+1.35,1.82))
    out=[oval(0,234,160,18,'#0f171b',.66),path('M-100 232L-100 221L-33 205L-7 -39H7L33 205L100 221L100 232Z',ref('brass')),
         line('M-18 204V172L-4 4','#f1cb84',3.5,.7),
         g(path('M-218 -3L-12 -11H12L218 -3V4L12 9L-12 9L-218 4Z',ref('brass'),'#63422d',2),angle=degrees(theta)),
         oval(0,0,19,19,'#5d4835',edge='#ebc777',width=4),oval(0,0,6,6,'#ffdb94')]
    for s in (-1,1):
        x=207*s*cos(theta);y=207*s*sin(theta)
        tray=[oval(0,0,6,6,'#977547',edge='#f7d499',width=2),
              line('M-98 152L0 0L98 152','#e2ba73',2.35),
              oval(0,152,102,13,'#694429',edge='#fbcd82',width=3.7)]
        if s<0:
            for j in range(3):
                r=at(t,m['leaf']-1+j*.33,.85)
                tray.append(leaf(-38+32*j-52*(1-r),121-131*(1-r),.71*r,-46+46*j+65*(1-r)))
        else:tray.append(g(cash(),0,111-165*(1-q),170*(1-q),1,q))
        tray.append(path('M-102 152Q0 218 102 152Q0 179 -102 152Z',ref('brass')))
        out.append(g(tray,x,y))
    return g(out,1132,323,alpha=unveil)

def paint(lib,t,d,m):
    defs=[gradient('silk',['#152632','#2c4944','#14252a'],True),
          gradient('bark',['#a26938','#e4b775','#efd59e','#c89653','#966132'],horizontal=True),
          gradient('pale',['#995c30','#d6a565','#ddbb83','#c28d50','#935f35'],horizontal=True),
          gradient('coin',['#fbdf96','#cca360','#90723e'],True),gradient('brass',['#f2cd89','#85532c','#bb8747'])]
    rng=Random(801)
    layers=[rect(0,0,1600,900,ref('silk'))]
    for i in range(13):
        layers.append(line(f'M0 {75+i*24}Q424 {147+i*21} 928 {188+i*27}T1630 {187+27*i}','#85a078',1.7,.088))
    layers.extend([oval(336,432,600,512,ref('aura'),.23),mote(t,98,70,34,166,1500,577,1,.32)])
    x0=168+368*(1-at(t,m['law']-.1,3.18))
    y=428
    # 逐根解卷。侧面可见宽度与单根竹片的转角同时改变。
    for j in range(12):
        turn=at(t,.03+.268*j,1.22)
        layers.append(g(slip(j),x0+j*48,y+rng.uniform(-4,4)+42*(1-turn),-6*(1-turn),turn,turn,sy=1))
    start=m['days']-.32
    for j in range(30):
        a=at(t,start+j*.073,.23)
        if a:
            x=945+j%10*42
            q=616+j//10*42
            layers.append(line(f'M{x} {q}l{-5*a} {26*a}', '#f4bd75',5.5,a))
    layers.append(balance(t,m))
    stamp=at(t,m['last']-.88,.6)
    layers.append(g([rect(-59,-32,118,64,'#a84231',6),rect(-55,-28,110,56,'#cf6442',4),rect(-52,-25,104,50,'#a84231',3)],x0+48,y+138,alpha=stamp))
    img=canvas(lib,defs,layers)
    title(lib,img,'睡虎地秦简   ·   大意',x0+264,116,32,at(t,m['place']-.82,.92),'serif')
    for j,ch in enumerate('法律答问'):
        title(lib,img,ch,x0+288,305+j*77,55,pulse(t,2.05+.29*j,m['ask']-.44,.61),'kai','#443026')
    title(lib,img,'一九七五年   ·   湖北云梦',x0+264,752,32,pulse(t,.24,m['law']+.44,.92),'serif')
    for j,(s,anchor,col) in enumerate([('有人偷采桑叶','ask',10),('不值一钱','small',8),('该怎么判','judge',6),('罚服劳役三十日','days',3)]):
        for i,ch in enumerate(s):
            title(lib,img,ch,x0+col*48,278+i*47,40,at(t,m[anchor]-.69+.14*i,.44),'kai','#392523')
    title(lib,img,'也是偷',x0+48,y+138,33,stamp,'kai','#fff0cb',1)
    title(lib,img,'不值一个钱',1132,190,48,at(t,m['money']-.47,1.08),'serif')
    return img
