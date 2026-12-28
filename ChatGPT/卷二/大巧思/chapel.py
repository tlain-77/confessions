"""同心拱券、石柱与花窗。砖块对应开始建造，内室的光落在地面。"""
from .draw import *

def arch_segment(a,b,r,R,col):
    # 拱心在原点。外弧与内弧用同心圆，留出石缝。
    def pt(theta,r):return f'{cos(theta)*r:.2f} {-sin(theta)*r:.2f}'
    return path(f'M{pt(a,r)}L{pt(a,R)}A{R} {R} 0 0 0 {pt(b,R)}L{pt(b,r)}A{r} {r} 0 0 1 {pt(a,r)}Z',col,'#2a2332',1.7)

def pillar(x,y,h,w,t,start):
    pieces=[]
    k=at(t,start,.86)
    pieces.append(rect(-w*.8,-12,1.6*w,14,'#b58460',3))
    for j in range(6):
        u=at(t,start+.28*j,.66)
        if u==0:continue
        dy=(h-41)/6
        z=-12-(j+1)*dy-43*(1-u)
        pieces.append(g([rect(-w*.5,0,w,dy-1.6,ref('flute'),1.6),
                        line(f'M{-w*.32} 2v{dy-6}M{-w*.19} 2v{dy-6}M{w*.19} 2v{dy-6}M{w*.32} 2v{dy-6}','#5c3e46',2.1,.38)],
                        0,z,alpha=u))
    top=at(t,start+1.79,.6)
    pieces.append(g([rect(-w*.84,0,1.68*w,9,'#d1a370',2),
                    path(f'M{-w*.75} 9H{w*.75}L{w*.47} 29H{-w*.47}Z',ref('flute')),
                    line(f'M{-w*.5} 25H{w*.5}','#f8d390',2.8)],0,-h-16*(1-top),alpha=top))
    return g(pieces,x,y+12*(1-k),alpha=k)

def arcade(x,y,w,h,t,start,big=False):
    scale=w/195
    out=[pillar(-w,y,h,w*.256,t,start),pillar(w,y,h,w*.256,t,start+.12)]
    arc=[];N=23 if big else 15
    for j in range(N):
        n=min(j,N-j-1)
        z=at(t,start+1.92+n*(.225 if big else .18),.78)
        if z==0: continue
        key=j==N//2
        col=('#bf875e','#b17151','#d79d6a','#865956','#dfac79')[j%5]
        if key:col='#edc283'
        arc.append(g(arch_segment(pi*j/N,pi*(j+1)/N,163 if key else 172,237 if key else 219,col),
                     0,-(67 if key else 36)*(1-z),alpha=z))
    if arc:
        out.append(g(arc,0,y-h,scale=scale))
        trim=at(t,start+(4.76 if big else 3.87),.8)
        out.append(g(line('M-231 0A231 231 0 0 1 231 0M-168 0A168 168 0 0 1 168 0','#f5c889',2.3,trim),0,y-h,scale=scale))
    return g(out,x)

def glass(t,k):
    out=[oval(0,0,159,159,'#1f3247',edge='#d1ae71',width=6),
         oval(0,0,148,148,'#40566b',edge='#412839',width=9)]
    for j in range(12):
        rise=at(t,k+j*.118,1.3)
        a=g([path('M0 -46Q-54 -98 0 -138Q54 -98 0 -46',('#5caeab','#b55845','#dfa754','#5689a8')[j%4],'#f6cb86',2.45),
             path('M0 -66Q-17 -100 0 -117Q17 -100 0 -66Z','#ffe2a2',alpha=.68),
             line('M0 -50V-139','#5a3b3e',2),oval(0,-94,8,8,'#ffdb97',edge='#644244',width=3),
             oval(0,-149,3.7,3.7,'#fdd282')],0,0,j*30,scale=.43+.57*rise,alpha=rise)
        out.append(a)
    out.extend([oval(0,0,50,50,'#642e39',edge='#e7ac6b',width=6),oval(0,0,40,40,'#974841',edge='#352637',width=2)])
    out.append(path('M0 25C-62 -15 -11 -38 0 -15C13 -38 61 -15 0 25Z','#ffdfa1'))
    return g(out,0,0,angle=-5*(1-at(t,k,4.3)))

def paint(lib,t,d,m):
    begin=m['begin']
    openup=at(t,begin-.8,6.2)
    back=at(t,m['mother']-.94,3.3)
    lit=at(t,m['live']-.85,1.75)*(.48+.52*back)
    defs=[gradient('night',['#101e32','#423748','#bd7355','#ffcd80']),
          gradient('marble',['#674452','#2a2638','#141929']),
          gradient('flute',['#452d38','#a0654c','#f2c080','#af704a','#47313b'],horizontal=True),
          gradient('glint',[('#ffe6ae',.61),('#ffd583',.18),('#ffbc67',0)]),
          gradient('red',[('#6a2335',.94),('#873642',.32),('#73243b',0)],horizontal=True)]
    layers=[rect(0,0,1600,685,ref('night'))]
    rng=Random(89)
    for j in range(83):
        layers.append(oval(rng.randint(25,1575),rng.randint(78,465),1.45,1.45,'#ffe7c1',.35+.29*cos(t*.83+j*56)))
    for j,c in enumerate(('#a35b53','#584055','#302b42')):
        layers.append(ridge(43+j,-20,565+j*37,1690,104,c,93-j*15))
    layers.extend([rect(0,674,1600,252,ref('marble')),oval(800,671,430,220,ref('aura'),.43*lit)])
    # 石板按透视线铺设，前缘用暗红与金色相间的镶边。
    for j in range(-10,11):
        layers.append(line(f'M{800+j*46} 674L{800+j*213} 924','#c89670',1.9,.48))
    for j in range(8):
        y=676+(j/7)**2*196
        layers.append(line(f'M0 {y:.2f}H1600','#d5a976',2,.5))
    layers.append(path('M767 674L836 674L1060 900H540Z','#822c38','#dc9563',4,.86*openup))
    # 双侧远廊与前景主拱有独立的出场节奏。
    for side in (-1,1):
        for j in range(2):
            x=800+side*(425+263*j)
            layers.append(arcade(x,670,117+17*j,251+45*j,t,begin+.5+j*.64))
    layers.append(g(path('M-185 290V-22A185 185 0 1 1 185 -22V290Z','#232538','#c69e64',3),800,381,alpha=at(t,begin+1.4,2.3)))
    # 心的轮廓引出花窗，中心保留原来的一点光。
    scale=at(t,begin+.1,2.9)
    layers.append(g(glass(t,m['live']-.55),800,365,scale=.21+.86*scale,alpha=at(t,begin-.1,.95)))
    layers.append(g(path('M0 26C-63 -16 -12 -40 0 -16C13 -40 63 -16 0 26Z','#ffda8a'),800,365,scale=1.7-.9*scale,alpha=at(t,m['heart']-.83,.9)*(1-scale)))
    layers.append(node(800,365,10,1-.91*scale))
    for i in range(3):
        x=677+82*i
        layers.append(g(path('M0 104V28A32 32 0 0 1 64 28V104Z','#f0bb76','#9c7355',3)+line('M32 0V104M1 34H63','#754242',4),x,565,alpha=at(t,begin+2.1+i*.21,1.26)))
    layers.append(arcade(800,676,252,302,t,begin-.64,True))
    for j in range(4):
        y=677+j*12;w=575+65*j
        layers.append(g([rect(-w/2,0,w,12,'#634449'),line(f'M{-w/2} 0h{w}','#f0c082',3)],800,y,alpha=at(t,begin+j*.13,.68)))
    for side in (-1,1):
        layers.append(g(arcade(0,752,395,360,t,begin+1.14,True),800+side*983,scale=1))
    layers.append(rect(0,0,760,740,ref('red'),alpha=.69*pulse(t,m['party']-1,m['mother']+.62,.65)))
    for j in range(5):
        x=712+42*j
        layers.append(g(path('M0 0L23 0L247 493H68Z',ref('glint')),x,334+28*sin(j),angle=6*sin(t*.28+j)+3,alpha=.57*lit))
    layers.append(oval(800,361,450,423,ref('aura'),lit*.56))
    layers.append(oval(800,723,424,39,ref('aura'),.68*at(t,m['home']-1,1.34)))
    layers.append(mote(t,384,72,343,313,902,450,1.4,.72))
    # 缓慢向内移动，亮窗在中轴上保持稳定。
    z=1+.055*ease(t/d)
    return canvas(lib,defs,[g(layers,800*(1-z),437*(1-z),scale=z)])
