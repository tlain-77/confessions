"""灯光、热与一段毛线。用同一张桌面贯穿三个问题，露出的木纹始终连续。"""
from .draw import *


@lru_cache(1)
def desk():
    body=[rect(-510,-240,2940,1420,ref('oak'))]
    rng=Random(96)
    for j in range(9):
        y=-170+j*159
        body.extend([rect(-510,y,2940,153,rng.choice(['#975635','#4d3932','#231c27']),5,.29),
                     line(f'M-510 {y+1}h2940','#efc688',2,.23)])
        for k in range(17):
            x=rng.randint(-441,1711)
            body.append(line(f'M{x} {y+9*k+8}q116 {rng.randint(-8,9)} 325 1t341 -3','#ecbd78',1.8,.14))
    for x,y in ((347,671),(124,385),(1134,494),(1605,219),(1653,639),(943,191)):
        for r in (9,19,29,53):
            body.append(oval(x,y,r*1.88,r*.41,'none',.36,edge='#351d23',width=2.2))
    return ''.join(body)


def lamp(t,lux,extinguish):
    body=[oval(0,3,172,27,'#1e1421',.65),
          path('M-130 -16Q-108 -64 -54 -51Q-48 -99 -84 -122L84 -122Q48 -99 54 -51Q108 -64 130 -16Q0 22 -130 -16Z',ref('gold')),
          oval(0,-17,130,18,'none',edge='#efb559',width=4),
          oval(0,-122,123,69,ref('gold'),edge='#99673d',width=4),
          line('M-120 -132Q0 -83 120 -132M-120 -119Q0 -70 120 -119','#ffe2a2',3.2,.76),
          rect(-52,-203,104,41,ref('gold'),11),oval(0,-195,62,12,'#3c2c32'),
          line('M0 -199L-2 -226','#211923',10)]
    for j in range(7):
        body.append(rect(-44+13*j,-192,6,17,'#503431',3))
    if lux:
        wave=7*sin(t*8.4)+5*sin(t*4.8)
        body.append(g([path('M0 0C-81 -25 -4 -90 1 -154C1 -110 75 -24 0 0Z',ref('flame')),
                       path('M0 -1Q-38 -17 4 -86Q38 -15 0 -1','#fffaaf')],
                      0,-219,wave+63*(1-lux),.45+.55*lux,lux,sy=(1+.08*cos(9*t))*lux))
    body.extend([path('M-62 -455Q-44 -372 -87 -314Q-123 -241 -53 -197H53Q123 -241 87 -314Q44 -372 62 -455Q0 -438 -62 -455Z',
                      ref('glass'),'#abc4c9',3,.56),
                 oval(0,-455,62,11,'none',.7,edge='#d9e2d8',width=3),
                 line('M-50 -421Q-47 -367 -79 -307M-80 -297Q-94 -251 -57 -223M56 -361Q90 -297 79 -266','#fff1c5',4.6,.62)])
    for j in range(4):
        u=at(t,.12*j+extinguish-.14,2.94)
        if 0<u<1:
            body.append(line(f'M{j*3-3} -223q{91*u} {-91*u} 0 {-149*u}t{-72*u} {-198*u}',
                             '#f5ecd5',3+j*1.1,.31*sin(pi*u)))
    return g(body,315,664)


def gauge(chill):
    top=-134+231*chill
    body=[rect(-70,-223,151,469,'#201723',34,.7),rect(-77,-232,151,469,ref('gold'),34),
          rect(-69,-223,134,449,'#d3b37e',28),rect(-52,-201,102,403,'#eee4c6',19),
          oval(0,-212,6,6,'#694a38'),oval(0,215,6,6,'#694a38')]
    for j in range(27):
        for side in (-1,1):
            body.append(line(f'M{side*22} {-176+j*12}h{side*(18 if j%5==0 else 10)}',
                             '#624034' if j<16 else '#2c6977',2))
    body.extend([rect(-15,-189,30,354,'#6b7775',14),oval(0,162,29,29,'#728580'),
                 rect(-10,top,20,170-top,'#b73028',8),oval(0,162,24,24,'#b73028'),
                 line(f'M-5 {top+10}V142','#ffad76',2.8,.88),oval(-8,151,8,5,'#ffac89',.73,-24)])
    return g(body,642,423)


# 内部轮廓和最外层同填一条偶奇路径，放大后洞里仍能看见木板的接缝与木节。
OUTLINE=('M-70 -234Q0 -196 70 -234L187 -189Q206 -181 213 -152L318 130L217 164L157 8L165 241'
         'Q4 260 -166 241L-157 8L-222 161L-315 132L-212 -152Q-206 -181 -185 -189Z')
STITCHES=('''<pattern id="knit" width="16" height="17" patternUnits="userSpaceOnUse">
<path d="M1 -1Q2 7 7 12M15 -1Q14 7 9 12" stroke="#5a2233" opacity=".46" stroke-width="5" fill="none"/>
<path d="M2 -1Q4 6 7 10M14 -1Q12 6 9 10" stroke="#ffab76" opacity=".52" stroke-width="3" fill="none"/>
</pattern>''')


@lru_cache(1)
def trim():
    parts=[path('M-70 -234Q-71 -176 0 -173Q71 -176 70 -234Q0 -212 -70 -234Z','#4b2331','#ed9163',5),
           path('M-83 -237Q-79 -158 0 -162Q79 -158 83 -237L62 -239Q54 -187 0 -187Q-54 -187 -62 -239Z',
                '#cf6747','#914031',3)]
    for i in range(-9,10):
        a=i*.155
        parts.append(line(f'M{58*sin(a)} {-240+53*cos(a)}L{80*sin(a)} {-240+76*cos(a)}','#ffc58b',2.7,.54))
    for side in (-1,1):
        cuff=[path('M209 136L305 106L323 150L226 183Z','#a03e37','#712e31',3),
              line('M163 -99L157 10L208 134','#702937',6,.63)]
        for j in range(11):
            cuff.append(line(f'M{214+j*8.6} {140-j*2.71}l14 36','#ef9968',3.3,.63))
        parts.append(g(cuff,scale=side,sy=1))
    parts.append(path('M-165 206Q0 219 165 206V251Q0 266 -165 251Z','#aa443a','#65202e',4))
    for i in range(-17,18):
        x=i*9
        parts.append(line(f'M{x} {217-x*x*.00031}v35','#f48c60',3,.72))
    parts.extend([path('M-164 -125Q0 -95 164 -125L159 -44Q0 -17 -159 -44Z','#253f49'),
                  line('M-164 -124Q0 -93 164 -124M-159 -44Q0 -18 159 -44','#f0c185',6)])
    for i in range(-3,4):
        x=i*45;y=-70-.00053*x*x
        if i%2:
            parts.append(g(path('M-12 0L0 -18L12 0L0 18Z','#e89c5d')+oval(0,0,4,6,'#7c3a38'),x,y))
        else:
            for j in range(6):
                parts.append(g(line('M0 0V-24M-7 -15L0 -9L7 -15','#ffe4b1',3),x,y,60*j))
    return ''.join(parts)


def jumper(t,loose,pull):
    rng=Random(575)
    rim=[]
    for i in range(34):
        a=2*pi*i/34
        factor=(.94+rng.uniform(-.09,.10))*loose
        rim.append((14+factor*(60+23*pull)*cos(a),74+factor*(42+23*pull)*sin(a)))
    cut=points(rim)+'Z' if loose else ''
    parts=[]
    for texture in ('jersey','knit'):
        parts.append(f'<path d="{OUTLINE+cut}" fill-rule="evenodd" fill="url(#{texture})"/>')
    parts.extend([line(OUTLINE,'#6c322e',2.1),trim()])
    if loose:
        parts.append(line(cut,'#5a1623',4.2,loose))
        for i,(x,y) in enumerate(rim):
            x1,y1=rim[(i+1)%len(rim)]
            dx=14-x;dy=74-y
            parts.append(line(f'M{x} {y}Q{x+.31*dx} {y+.28*dy} {x1} {y1}','#f39b69',2.5,loose))
            if i%6==4:
                parts.append(line(f'M{x} {y}q{9*sin(i+t)} 9 {dx*.2} {dy*.31+12}','#bc5539',3.8,loose))
        # 一根断线离开洞口，沿着袖口向右展开。线圈散开后，木节完整露出。
        x,y=rim[2]
        thread=f'M{x} {y}C{x+39} {y+53} {x+78} {y-56} {x+104} {y+34}S{x+236} {y+112} {x+268} {y+66}S{x+368} {y-29} {x+386} {y+11}'
        for col,w,dy in (('#351b28',10,4),('#d26041',8,0),('#ffa96e',2,-2)):
            parts.append(g(line(thread,col,w),x*(1-pull),y*(1-pull)+dy,scale=pull,alpha=pull))
    return g(parts,1120,420)


def paint(lib,t,d,m):
    defs=[gradient('oak',['#432d2c','#8f6143','#67452d','#5f3e33']),
          gradient('gold',['#5e352c','#d79249','#ffd38a','#a75f34','#56332c','#ffba61'],horizontal=True),
          gradient('glass',[('#8cbac2',.63),('#b5c9c0',.13),('#4f747e',.52)],horizontal=True),
          gradient('flame',['#ff9a2f','#ffffc8','#ffe348','#b96232']),
          gradient('jersey',['#893338','#ad4842','#c55740','#d7754d','#ab3935','#913337'],horizontal=True),
          gradient('cool',[('#b7e4de',.52),('#549dac',.25),('#19263e',0)],True),STITCHES]
    wind=at(t,m['dark'],m['light']-m['dark']+.26)
    lux=1-wind
    chill=at(t,m['cold']-.3,m['heat']-m['cold']+.47)
    pan=at(t,m['heat']-.64,m['sweater']-m['heat']+1.14)
    loose=at(t,m['hole']-.35,1.51)
    pull=at(t,m['thread']-.82,m['missing']-m['thread']+1.5)
    focus=at(t,m['sweater']+.41,m['evil']-m['sweater']+.19)
    flicker=.91+.06*sin(8*t)+.03*cos(11*t)
    read=at(t,m['cold']-.78,1.1)
    layers=[desk(),lamp(t,lux,m['light']),gauge(chill),jumper(t,loose,pull),
            rect(-300,-100,2300,1121,'#081630',alpha=(.27+.47*wind)*(1-.91*pan)),
            oval(316,373,702,707,ref('aura'),.85*lux*flicker),
            oval(639,439,391,463,ref('cool'),chill*(1-.73*pan)),
            oval(642,424,223,366,ref('aura'),.41*(1-pan)*read),
            g(gauge(chill),alpha=.76*(1-pan)*read),
            oval(1159,456,694,634,ref('aura'),.19*pan),
            mote(t,62,42,-209,207,1792,519,1,.44)]
    # 先看灯，再移向温度计和毛衣，末尾停在洞下的木纹。
    look=at(t,m['light']-.25,1.95)
    z=1.16+.17*look-.17*pan+.74*focus
    x=537+118*look+431*pan+48*focus
    return canvas(lib,defs,[g(layers,800-z*x,416-z*(420+60*focus),scale=z)])
