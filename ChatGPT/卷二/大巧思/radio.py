"""从屋顶上早已存在的电波，过渡到胡桃木收音机。调准后振幅取自实际混音。"""
from .draw import *
import subprocess
from pathlib import Path

@lru_cache(2)
def envelope(start,duration,modified):
    data=subprocess.check_output(['ffmpeg','-nostdin','-loglevel','error','-ss',str(start),'-t',str(duration),
                  '-i','.work/book2/35/verified.m4a','-vn','-ar','12000','-ac','1','-f','f32le','-'])
    values=np.frombuffer(data,dtype='<f4')
    energy=np.sqrt(np.mean(values[:len(values)//400*400].reshape(-1,400)**2,axis=1))
    normalized=np.clip((energy-.004)/max(.02,np.percentile(energy,89)),0,1)
    return np.convolve(normalized,[.08,.24,.36,.24,.08],mode='same')

def volume(start,t,d):
    source=Path('.work/book2/35/verified.m4a')
    if not source.exists():return .3+.16*sin(6*t)
    v=envelope(start,d,source.stat().st_mtime_ns)
    return float(v[min(len(v)-1,max(0,round(30*t)))])

@lru_cache(4)
def town(level):
    rng=Random(9734+level)
    out=[];x=-101
    while x<1770:
        w=rng.randrange(41,118)
        h=rng.randrange(48,215)
        y=571+level*87-h
        color=['#254156','#1e3348','#101c2c'][level]
        out.extend([rect(x,y,w,h+96,color),rect(x+17,y-9,w*.42,10,color)])
        if rng.random()<.49:out.append(line(f'M{x+w*.42} {y-8}v-30m-13 5h26m-23 9h21','#132634',2))
        for i in range(0,int((w-12)//21)):
            for j in range(0,int((h-20)//27)):
                if rng.random()<.29:
                    out.append(rect(x+12+21*i,y+17+27*j,10,12,rng.choice(['#ffc890','#f2b880','#77aeb3']),1,.64))
        x+=w+5
    return ''.join(out)

def mast(t):
    result=[line('M-82 0L-16 -299L0 -457L16 -299L82 0M0 -446V0','#0e2035',6)]
    for i in range(9):
        y=-i*34
        w=77-i*7
        result.append(line(f'M{-w} {y}L{w-7} {y-34}H{-w+7}L{w} {y}Z','#122239',4))
    result+= [rect(-48,-253,96,12,'#152134'),rect(-22,-333,44,25,'#983d39'),node(0,-456,4.4,.78+.19*sin(4.6*t))]
    for j in range(4):
        u=(t*.41+j*.25)%1
        for side in (-1,1):
            r=23+u*138
            result.append(g(line(f'M{r*.74} {-r*.69}Q{1.37*r} 0 {r*.74} {r*.69}','#f9c77d',3,1-u),0,-456,scale=side,sy=1))
    return ''.join(result)

def waves(t,m,power):
    result=[]
    tune=at(t,m['tune']-.24,m['sound']-m['tune']+.15)
    for j,col in enumerate(['#73c6c2','#ffc47b','#df9587']):
        phi=t*2.1+j*1.53*(1-tune)
        freq=lerp(1/(39.+12*j),1/52.,tune)
        pts=[]
        for x in range(251,1728,5):
            phase=(x-254)*freq-phi
            spread=at(x,251,220)
            swell=(48+26*cos(.006*x-t*.75)+38*power)*spread
            y=176+spread*(137+69*j-213*tune)+swell*sin(phase)*(.72+.22*power)
            pts.append((x,y))
        result.append(line(points(pts),col,3.6,.9-.18*abs(j-1)))
        for i in range(4):
            k=(int(23*t)+i*73+j*34)%len(pts)
            result.append(node(*pts[k],2.5,.87))
    return ''.join(result)

def dial(x,y,r,rot):
    out=[oval(4,7,r+3,r+2,'#2e1d1c'),oval(0,0,r,r,ref('brass'),edge='#ead19a',width=2),
         oval(0,0,r*.83,r*.83,'#3d3635'),oval(0,0,r*.71,r*.71,ref('knob'))]
    for j in range(28):out.append(g(line(f'M0 {-r*.82}v4','#dbc28a',1.5),angle=j*360/28))
    out.append(g(line(f'M0 {-r*.65}V{-r*.25}','#ffe3a5',3.6),angle=rot))
    return g(out,x,y)

@lru_cache(1)
def case():
    rng=Random(18)
    box=[rect(-492,-222,984,450,'#241b1c',49),
         rect(-487,-228,974,438,ref('walnut'),48),
         rect(-470,-213,940,402,'#422321',40),
         rect(-464,-207,928,390,ref('burl'),36)]
    for j in range(38):
        y=-181+9*j
        a,b=rng.uniform(-14,11),rng.uniform(-10,11)
        box.append(line(f'M-450 {y}q190 {a} 429 0t469 {b}','#f8af65',1.6,.24))
    box.extend([rect(-440,-185,880,344,'#dfb075',32),rect(-436,-181,872,336,'#391f1b',29),
                rect(-429,-174,858,322,'#312a29',25),rect(20,-163,399,301,ref('walnut'),16)])
    box.append(rect(-416,-163,413,298,'#25292c',17))
    # 喇叭前的米色编织网与横向木格栅。
    box.append(oval(-212,-14,139,139,'#141f25'))
    for j in range(56):
        x=-406+7*j
        box.append(line(f'M{x} -147v267','#946a43',2,.64))
    for j in range(36):
        y=-149+7.55*j
        box.append(line(f'M-405 {y}H-14','#d8af68',2.6,.43))
    return ''.join(box)

def receiver(t,m,power):
    switch=at(t,m['switch']-.07,.49)
    rot=at(t,m['tune']-.52,m['sound']-m['tune']+.5)
    needle=105+199*rot+26*sin(rot*3*pi)*sin(rot*pi)
    out=[rect(-391,203,85,40,'#251f23',7),rect(302,203,85,40,'#251f23',7),case()]
    warm=at(t,m['sound']-.25,.54)
    # 开机与对频分开。发音后才让振膜响应。
    for j in range(3):
        r=74+j*27+power*(8+3*j)
        out.append(oval(-212,-14,r,r,'none',warm*(.46+.48*power),edge='#f9d891',width=3))
    out.append(oval(-212,-14,166,166,ref('aura'),.35*power))
    for j in range(7):
        y=-139+j*42
        out.extend([rect(-422,y,423,15,'#371f1b',6),rect(-422,y-3,423,12,ref('burl'),5),
                    line(f'M-416 {y-2}H-7','#dda874',2,.91)])
    out.extend([rect(42,-140,356,132,'#e0b272',11),
                rect(46,-136,348,124,'#14262c',9),rect(50,-132,340,116,ref('dial'),6,switch),
                line('M66 -83H375M66 -36H375','#ecdda7',1.6,.77)])
    for k in range(51):
        x=70+k*6
        out.append(line(f'M{x} -83v{-17 if k%5==0 else -8}M{x} -36v{-11 if k%5==0 else -5}','#ffebab',1.4,.43+.48*switch))
    for k,num in enumerate(('88','92','96','100','104','108')):
        out.append(f'<text x="{70+60*k}" y="-107" text-anchor="middle" font-size="16" font-family="serif" fill="#fce8b0">{num}</text>')
    out.append(line(f'M{needle} -129V-19','#fff3dc',6,.45))
    out.append(line(f'M{needle} -129V-19','#da513c',3.1))
    out.append(oval(305,-82,39,38,ref('aura'),warm*.73))
    out.extend([dial(108,64,54,-92+142*switch),dial(334,64,54,-118+249*rot),
                rect(174,39,93,58,'#3b2925',16),oval(220,64,13,13,'#2f2620',edge='#c39a65',width=3),node(220,64,8,switch)])
    for i in range(4):
        k=(t*.97+.25*i)%1
        out.append(oval(-214,-13,149+120*k,149+120*k,'none',warm*(1-k)*(.34+.32*power),edge='#ffe197',width=2.4))
    return ''.join(out)

def paint(lib,t,d,m,start):
    defs=[gradient('sky',['#0c152e','#174860','#48757e','#b47759']),
          gradient('desk',['#825038','#3b2720','#241a1e']),
          gradient('burl',['#834329','#b2764a','#944828','#61301d']),
          gradient('walnut',['#723d2c','#ab663b','#6a3328','#b27348','#61281d'],horizontal=True),
          gradient('brass',['#ffe79c','#bd8350','#7e4626']),
          gradient('knob',['#423337','#231e20','#171719']),
          gradient('dial',['#31594e','#76a684','#214940'])]
    intro=at(t,m['silent']-1.76,2.92)
    power=volume(start,t,d)*at(t,m['sound']-.12,.37)
    layers=[rect(0,0,1600,907,ref('sky'))]
    rng=Random(78)
    for i in range(94):
        layers.append(oval(rng.uniform(0,1600),rng.uniform(65,382),1.52,1.52,'#fff8c7',.56+.26*sin(i+t)))
    layers.extend([oval(1298,188,122,122,ref('aura'),.47),oval(1298,188,45,45,'#f7dfa1'),
                   g(town(0),-t*.57),g(mast(t),254,632),waves(t,m,power),g(town(1),-t*1.14),g(town(2),-t*1.69),
                   rect(0,713,1600,190,ref('desk')),line('M0 714H1600','#dc8d55',4)])
    for i in range(14):
        y=727+11*i
        layers.append(line(f'M0 {y}q342 -6 800 0t800 0','#e8ae68',1.5,.19))
    if intro>0:
        zoom=1+.053*at(t,m['switch']-.21,6.9)
        layers+=[oval(845,758,550,37,'#15141b',intro*.84),
                 g(receiver(t,m,power),846,510+454*(1-intro)-9*(zoom-1),scale=zoom,alpha=intro)]
    layers.append(mote(t,932,47,63,574,1480,235,.68,.41))
    return canvas(lib,defs,layers)
