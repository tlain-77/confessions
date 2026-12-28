"""从路旁、浅石、荆棘到深土，一镜连贯的田野。"""
from .draw import *

def surface(x):
    return 537+11*sin(.007*x)-14*cos(.011*x)+8*sin(.018*x)

def ground(col):
    return path(points([(x,surface(x)) for x in range(-500,2206,9)])+'V1000H-500Z',col)

def stone(x,y,r,tilt=0):
    return g([path('M-52 6L-29 -19L-8 -25L22 -24L51 4L38 20L-17 27L-44 17Z','#736663'),
              path('M-52 6L-29 -19L-8 -25L22 -24L7 -2L-18 4Z','#ada295'),
              path('M-18 4L7 -2L22 -24L51 4L36 6L12 16L-17 27Z','#938377'),
              line('M-39 0L-17 -17L8 -19','#d6c4ab',2,.78)],x,y,tilt,r)

@lru_cache(None)
def earth():
    rng=Random(133)
    out=[ground(ref('soil'))]
    for i in range(3):
        out.append(g(line(points([(x,surface(x)+15*i+9) for x in range(-500,2200,10)]),'#e8af69',7-2*i,.39/(i+1))))
    for j in range(350):
        x=rng.uniform(-230,1890)
        y=surface(x)+rng.uniform(12,325)
        out.append(oval(x,y,rng.uniform(1.6,9.3),rng.uniform(.9,3.1),rng.choice(('#eee5ae','#0e1317','#cc875d')),rng.uniform(.08,.24),rng.uniform(-28,28)))
    for j in range(85):
        x=rng.uniform(-320,365)
        if 174<x<252:continue
        out.append(stone(x,surface(x)+rng.uniform(-1,50),rng.uniform(.06,.24),rng.uniform(-15,15)))
    out.extend([stone(468,552,1.06,-18),stone(675,565,1.13,13),stone(548,632,1.5,9),
                stone(703,636,1.56,-14),stone(440,685,1.05,3),stone(601,724,1.48,-9)])
    for x in [*range(322,410,9),*range(737,837,10),*range(1062,1798,9)]:
        if abs(x-1330)<58:continue
        h=rng.uniform(8,46)
        out.append(g(path(f'M-2 4Q2 -7 -9 -{h:.2f}Q5 -15 2 3',rng.choice(['#818744','#555d36','#d69c46','#98a351'])),x,surface(x),rng.uniform(-14,42)))
    return ''.join(out)

@lru_cache(None)
def hills():
    out=[path('M-200 414 Q126 284 445 367 T902 342 T1448 346 T1950 288 V910 H-200Z','#9f9d72'),
         path('M-200 430 Q180 470 570 380T1130 401T1900 336 V950H-200Z','#6b8062'),
         path('M-200 413Q398 340 804 430Q1350 496 1900 356V930H-200Z','#c59950')]
    for x,y,r in [(133,407,.63),(196,408,1.1),(228,405,.8),(696,407,1.08),(726,413,.55),(1106,448,.82),(1153,443,1.16),(1623,393,1.42)]:
        out.append(g([rect(-3,-59,6,68,'#4e483e'),path('M0 -126C-20 -72 -39 -10 0 -13C27 -14 18 -60 0 -126','#2b5651'),path('M0 -126Q-16 -80 -10 -43L0 -15Z','#698859')],x,y,0,r))
    for x,y in [(748,409),(797,414),(860,426)]:
        out.append(g([rect(0,-27,58,29,'#f2d596'),rect(4,-20,13,20,'#6a5346'),path('M-8 -25L10 -45H51L64 -25Z','#9a5943'),rect(33,-18,16,8,'#655044')],x,y))
    for j in range(19):
        out.append(line(f'M{735+j*10} 448Q{550+31*j} 478 {-630+160*j} 580','#fbda86',2+j%3,.61))
    return ''.join(out)

def kernel(x,y,z,angle):
    return g([path('M-9 13Q-19 -11 9 -18Q16 5 -9 13Z','#f0c258','#9c5625',1.55),
              line('M-7 10L5 -9','#ffecaa',2.5)],x,y,angle,z)

def bird(t,land):
    v=at(t,land+.15,1.25)
    depart=at(t,land+1.82,1.58)
    flap=18+cos(t*11)*45
    pick=pulse(t,land+1.21,land+2.1,.43)
    x=lerp(-124,138,v)-340*depart
    y=lerp(184,surface(212)-35,v)-252*depart
    out=[path('M-22 1L-90 -13L-55 8L-88 11L-22 16Z','#293132'),
         line('M-12 14L-17 32H-4M7 12L9 31H22','#714225',3.4),oval(0,0,52,25,'#303235',1,-11),
         g([oval(43,-21,19,20,'#272e34'),oval(50,-24,3,3,'#f5d686'),path('M61 -22L82 -15L60 -12Z','#d9913c')],0,0,33*pick),
         g([path('M15 -2Q-18 -35 -68 -22Q-37 14 15 12Z','#425154'),
            line('M-46 -15L-20 -3M-32 -16L-9 -4','#7d877e',2)],0,0,flap*(1-v+depart))]
    if t>land+1.7:out.append(kernel(79*cos(.56*pick)+15*sin(.56*pick),79*sin(.56*pick)-15*cos(.56*pick),.71,15))
    return g(out,x,y)

def root(x,y,deep,time,seed):
    if time<=0:return ''
    out=[];rng=Random(seed)
    tip=deep*time
    out.append(line(points([(sin(j*.07)*4,j) for j in np.linspace(0,tip,36)]),'#ffdb9e',3.1,.87))
    for i in range(1,10):
        u=i*deep/12;v=min(1.,max(0.,(tip-u)/(deep*.36)))
        if v<=0:continue
        side=1 if i%2 else -1
        dx=side*rng.uniform(.2,.41)*deep*v
        out.append(line(f'M{sin(u*.07)*4} {u}q{dx*.68} 6 {dx} {deep*.28*v}','#f0c692',1.8,.87))
        out.append(line(f'M{dx*.54} {u+deep*.11*v}l{dx*.12} {v*deep*.18}','#debc80',1.35))
    return g(out,x,y)

def stalk(x,y,h,t,ripe,dry=0):
    if h<1:return ''
    out=[line(f'M0 0Q-8 {-h*.52} 0 {-h}', '#88a15a' if dry<.5 else '#b5863e',4)]
    for j,side in [(1,-1),(2,1),(3,-1)]:
        q=min(1.,h/111)
        d=h*(.15+.169*j)
        blade=path('M0 2Q20 -51 82 -57Q45 -40 35 -17Q13 1 0 2Z',('#52763d','#ced06c','#84a551')[j-1] if dry<.5 else '#ab6a35')
        out.append(g(blade,-4,-d,side*(sin(2*t+j)*4+dry*107),side*q,sy=q))
    if ripe>.01:
        ear=[line('M0 2V-84','#ffdc77',3)]
        for j in range(9):
            side=(-1)**j;u=-j*9
            ear.append(oval(7*side,u-8,6.3,14,'#ffcf5f' if j%2 else '#dca345',1,27*side,'#ffd778',.98))
            ear.append(line(f'M{11*side} {u-15}l{8*side} -25','#ffe3a0',1.45))
        out.append(g(ear,0,-h,24*ripe,ripe))
    return g(out,x,y,sin(1.65*t+x)*2+31*dry)

def thorn(x,y,height,side,t):
    if height<2:return ''
    def xy(q):return (side*(14+52*sin(q*.029)+q*.148),-q)
    out=[line(points([xy(q) for q in np.linspace(0,height,42)]),'#552e32',7.7),line(points([(xx+1,yy) for xx,yy in (xy(q) for q in np.linspace(0,height,42))]),'#bc6b4a',1.7)]
    for i in range(int(height//17)):
        u,v=xy((i+1)*17)
        out.append(g(path('M-2 4L-7 -19L5 -3Z','#683938'),u,v,side*(46 if i%2 else -42)))
    return g(out,x,y,sin(t+x)*1.14)

def paint(lib,t,d,m):
    defs=[gradient('sky',['#264954','#6d9d9e','#d6c690','#ffdd91']),gradient('soil',['#754734','#422b2c','#2d2129','#18202a'])]
    u=t/d
    pan=-74+128*at(t,m['sow'],m['road']-m['sow']+1)-122*at(t,m['rock']-.15,6.1)+62*at(t,m['wild'],4.14)
    layers=[rect(0,0,1600,500,ref('sky')),oval(1250+pan*.15,223-22*u,303,255,ref('aura'),.92),oval(1250+pan*.15,224-22*u,75,75,'#ffe8ae'),
            g(hills(),pan*.36),g(earth(),pan)]
    clouds=[]
    for i in range(8):
        x=(i*369)%2130-170;y=138+(i*121)%160
        clouds.append(oval(x,y,72+i*12,2+i%3,'#ffefc8',.29))
    layers.append(g(clouds,t*2.5,0))
    field=[]
    # “撒种”时先看清一颗近处的麦粒。它随风飞远，沿同一条弧线落到路旁。
    begin=m['sow']-.55
    handoff=m['road']-1.53
    if begin<t<handoff:
        f=at(t,begin,handoff-begin)
        x=lerp(1195,71,f)
        y=lerp(358,surface(212)-359,f)-122*sin(pi*f)
        z=lerp(4.4,1.09,f)
        glint=oval(0,0,39*z,39*z,ref('aura'),.5*(1-f))
        field.append(g(glint+kernel(0,0,z,52-237*f),x,y,alpha=at(t,begin,.48)))
    for i,(x,name) in enumerate(zip((212,558,944,1330),('road','rock','thorn','soil'))):
        land=m[name];y=surface(x)
        drop=at(t,land-1.53,1.59)
        if 0<=drop<1 and t>=land-1.53:
            field.append(g(kernel(x-141*(1-drop),y-12-347*(1-drop**2),1.09,-185+204*drop),
                           alpha=1 if i==0 else at(t,land-1.53,.36)))
        elif drop>=1 and (i!=0 or t<land+1.7):
            z=at(t,land+.11,.43)
            field.append(kernel(x,y-(13 if i==0 else 11-20*z),1-.16*z,38-17*z))
        if i==0:field.append(bird(t,land))
        if i==1:
            dry=at(t,land+2.24,1.8)
            field.append(root(x,y+5,48,at(t,land,.99),77))
            field.append(stalk(x,y,113*at(t,land,1.87)*(1-.46*dry),t,0,dry))
        if i==2:
            field.append(root(x,y+5,77,at(t,land,2.1),12))
            field.append(stalk(x,y,157*at(t,land+.06,1.73),t,0,.79*at(t,land+1.54,1.55)))
            for k in range(5):
                z=at(t,land+.15*k-.38,2.76)
                field.append(thorn(x-66+33*k,y,30+(201+k*12)*z,(-1)**k,t))
        if i==3:
            field.append(root(x,y+6,203,at(t,land,3.15),19))
            for j in (-2,2,-1,1,0):
                a=at(t,land+abs(j)*.45,2.76)
                field.append(stalk(x+39*j,surface(x+39*j),a*(237-abs(j)*36),t,at(t,land+2.15+abs(j)*.3,1.43)))
    layers+=[g(field,pan),mote(t,4,68,0,362,1600,262,1,.66)]
    img=canvas(lib,defs,layers)
    for x,name,s in zip((212,558,944,1330),('road','rock','thorn','soil'),('路旁','石头地','荆棘里','好土里')):
        title(lib,img,s,x+pan,116,41,at(t,m[name]-.35,.7),'serif')
    return img
