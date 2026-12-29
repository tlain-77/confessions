"""一声门铃从谁的角度看。手指按下铜钮，镜头跟着孩子藏到转角，最后留给来开门的人。"""
from .draw import *


@lru_cache(1)
def lane():
    rng=Random(813)
    p=[rect(-206,-180,2210,1300,ref('sky')),oval(1204,229,92,92,'#ffdf9d'),
       path('M-138 174Q111 74 358 207Q651 115 891 217T1291 181L1737 199V600H-138Z','#92676b')]
    for j in range(9):
        h=rng.randint(61,162)
        x=j*170+126
        p.extend([rect(x,304-h,196,423,'#66465c'),
                  path(f'M{x-7} {313-h}l36 -53h97l82 50Z','#343447')])
    p.extend([line('M38 14Q697 168 1558 30M405 -75Q1062 156 1675 48','#27213b',3),
              rect(-94,213,1887,491,ref('lime')),
              rect(-124,550,1852,130,'#773e38'),
              rect(-174,664,1980,438,ref('street'))])
    for j in range(4):
        for i in range(21):
            x=i*90-102-(j%2)*45
            p.append(rect(x,552+j*29,87,26,rng.choice(['#b96143','#a2543e','#8a493b']),3,.89))
    for j in range(25):
        p.append(line(f'M{(j-4)*93} 665l{(j-11)*67} 265','#4e2f39',2.4,.68))
    for y in (675,707,771,876):
        p.extend([line(f'M-38 {y}H1743','#452c36',2.8),line(f'M-38 {y+3}H1743','#fdd599',1.9,.45)])
    for j in range(85):
        x=rng.randint(60,1540);y=rng.randint(221,539)
        p.append(line(f'M{x} {y}l{rng.randint(4,17)} 2','#613445',rng.uniform(1.1,5.4),.16))
    p.extend([rect(-86,179,1770,31,'#47313b'),rect(-82,204,1796,36,ref('beam')),
              rect(829,298,255,199,'#502833',3),rect(844,310,225,175,'#644035',4),
              rect(852,318,207,156,ref('glass')),line('M856 453L886 321H916L884 474H856M994 471L1024 323','#ffc778',6,.29)])
    for x in range(857,1068,40):
        p.append(rect(x,319,9,159,'#573633'))
    p.append(rect(852,386,213,10,'#523139'))
    for x in range(-100,1750,34):
        p.extend([path(f'M{x-15} 153l19 43h30l-17 -45Z','#393743','#252239',2),
                  oval(x+14,196,16,11,'#292736',edge='#7c6c64',width=2),
                  line(f'M{x-11} 157l15 31','#b59975',2,.46)])
    # 玄关内的黄灯，老式门铃上留有两颗一字螺丝。
    p.extend([rect(238,180,437,496,'#422335',6),rect(251,193,412,472,'#874331'),
              rect(281,237,354,431,ref('hall')),
              path('M282 607H633V667H282Z','#af6531'),rect(511,411,120,208,'#905336',6),
              path('M548 405Q553 384 577 382Q598 381 604 405Z','#ffda81'),
              oval(573,397,100,136,ref('aura'),.88),
              rect(209,159,499,54,ref('beam'),7),
              line('M221 165H694M265 221V654M648 223V651','#f1ad65',3,.83),
              rect(661,350,65,95,'#65312d',11),rect(665,352,57,87,ref('brass'),7),
              oval(693,396,21,21,'#532e2b')])
    for y in (362,428):
        p.extend([oval(693,y,4.1,4.1,'#603729'),line(f'M691 {y}l5 1','#d4a65a',1.3)])
    return ''.join(p)


@lru_cache(1)
def door():
    p=[rect(0,0,354,429,ref('wood')),rect(6,5,339,414,'#572b2c'),
       rect(15,9,326,405,ref('wood'),6),rect(341,0,15,431,'#351d24')]
    for i in range(8):
        x=25+i*43
        p.append(line(f'M{x} 12V411M{x+6} 22Q{x+18} 91 {x+5} 193T{x+5} 409','#53282c',2,.72))
    for y in (30,247,366):
        p.extend([rect(8,y,336,30,ref('beam'),4),line(f'M18 {y+3}H332','#f4be79',3,.62)])
    p.extend([rect(291,163,32,69,ref('brass'),5),oval(304,194,19,19,ref('brass')),
              line('M3 6H338M328 11V403','#ffb764',3,.53)])
    return ''.join(p)


@lru_cache(1)
def corner():
    rng=Random(778)
    p=[rect(1253,-66,512,1100,'#2c1e2e')]
    for j in range(17):
        for i in range(3):
            x=1257+(63 if j%2 else 138)*min(1,i)+144*max(0,i-1)
            w=58 if i==0 and j%2 else 133 if i==0 else 139
            p.append(rect(x,j*63-49,w,59,rng.choice(['#743d38','#562c31','#623434']),4))
    p.append(rect(1254,-64,17,1063,'#ffac6f',alpha=.58))
    return ''.join(p)


def vine(t):
    rng=Random(64)
    p=[line('M1678 372Q1382 101 1137 112Q906 120 872 -66M1339 191Q1262 234 1173 132','#224234',10)]
    for j in range(87):
        x=rng.randint(907,1761)
        y=.31*(x-902)+rng.uniform(-160,63)
        p.append(g([path('M0 0Q-9 -40 52 -74Q66 -13 0 0Z',rng.choice(['#264338','#2c4c41','#465f39','#73753c'])),
                    line('M-4 5L43 -62M20 -27L18 -48M29 -41L43 -43','#bdad59',2,.44)],
                  x,y,rng.randint(-86,128)+4*sin(t*1.51+j),rng.uniform(.42,1.24)))
    return ''.join(p)


def face(i,t,laugh=0,search=0):
    # 四张不同的脸。眼神随主人向左、向右看，躲在墙后的人眯起眼睛。
    skin=('#ee9b66','#f0b176','#da875f','#dd8859')[i]
    hair=('#322132','#3c2530','#592c28','#39303a')[i]
    p=[oval(3,-4,46,50,hair),oval(12,9,38,45,skin,edge='#582a31',width=2),
       oval(51,12,6,5,skin),oval(-20,11,9,12,'#df7d54'),
       line('M-25 12Q-20 5 -16 16','#863735',2.4),
       path('M-36 -15Q-30 -56 3 -52C29 -63 52 -39 57 -19Q51 -13 37 -19L31 -11L14 -17Q-1 -21 -5 -3L-12 10L-17 -2Z',hair),
       line('M-21 -28Q-1 -50 29 -40M-27 -22L-16 -30','#e69767',2,.44),
       oval(12,21,10,5,'#c75243',.55)]
    for x in (14,40):
        p.extend([oval(x+search*3,6+2*sin(.7*t),3.4,5.5*(1-laugh),'#281828'),
                  line(f'M{x-6} 8q6 -8 12 -1','#392028',3,laugh),
                  line(f'M{x-6} {-4-search*3}l11 {-3 if x==14 else 3}','#482332',2.8)])
    if i==3:
        p.extend([path('M-33 1Q-33 -24 -4 -21Q-13 -17 -17 4Z','#96857b'),
                  oval(28,31,6+2*search,4+abs(search)*5,'#692d2b'),
                  line('M5 18Q9 22 14 21M-3 34L1 38','#9f5239',1.9)])
    else:
        p.extend([line('M15 30Q25 37 38 28','#81342c',2.9),
                  oval(26,32,11,9*laugh,'#782b2b',laugh)])
    if i==0:
        p.extend([path('M-42 -22Q-24 -70 19 -52Q44 -47 52 -22L23 -11Z','#bb392d','#531d2c',2),
                  path('M-9 -17Q71 -32 81 -15L28 -10Z','#fa9540','#722c2a',2.2)])
    if i==1:
        p.extend([oval(-33,-42,24,24,hair),oval(-21,-38,14,6,'#ed8b41',angle=54)])
    return ''.join(p)


def runner(t,m):
    touch=pulse(t,m['press']-.55,m['run']+.04,.62)
    dash=at(t,m['run']-.23,m['corner']-m['run']+.69)
    k=sin(pi*dash)
    step=sin(dash*pi*6)
    x=866+512*dash
    y=545-18*k*abs(step)-3*sin(3*t)
    # 双腿从胯部轮流前摆；鞋只在抬膝时离地。
    p=[oval(0,128+18*k*abs(step),100,13,'#331e2c',.62)]
    for j in (-1,1):
        dx=j*(25+51*step*k)
        dy=120-max(0,j*cos(dash*6*pi))*49*k
        limb=f'M{j*16} 0L{dx*.48+24*k} 68L{dx} {dy}'
        p.extend([line(limb,'#19263e',37),line(limb,'#2f4c68',27),
                  g([path('M-14 -11H12L30 0Q40 13 18 14H-17Z','#632d2d'),rect(-18,8,52,7,'#ecc596',3)],
                    dx,dy,7*k,1 if dash>.14 else -1,sy=1)])
    # 远侧的手臂在衣服后面，跑动时向后摆。
    far=88-48*step*k
    p.extend([line(f'M17 -93L65 -57L{far} {-29-44*step*k}','#ad462a',26),
              oval(far,-29-44*step*k,14,14,'#df8851')])
    p.extend([path('M-52 -5Q-43 -45 -45 -93Q-31 -118 0 -121Q37 -116 44 -91L52 6L-57 8Z',ref('jersey'),'#35273a',3),
              line('M-46 -22L48 -19M-41 -37L46 -34','#fce0a0',6),g(face(0,t),6*k,-144,10*k,
                scale=-1 if dash<.05 else 1,sy=1)])
    # 手臂终点和门钮对齐，身体转过来以后手臂随步幅摆回。
    elbow=-70-12*touch+108*dash
    ex=-92-66*touch+135*dash+48*step*k
    ey=-53+touch*(396-y+53)-12*k
    p.extend([line(f'M-25 -93L{elbow} {-70-22*touch}L{ex} {ey}','#642f30',32),
              line(f'M-25 -93L{elbow} {-70-22*touch}L{ex} {ey}','#d86431',25),
              oval(ex,ey,16,13,'#efaa78'),line(f'M{ex} {ey}l-15 0','#efaa78',7)])
    return g(p,x,y)


def host(t,m,opened):
    surprise=at(t,m['owner']-.35,m['puzzle']-m['owner']+.4)
    search=sin((t-m['look'])*2.39)
    p=[oval(0,0,112,17,'#160f22',.52)]
    for j in (-1,1):
        p.extend([line(f'M{j*24} -150L{j*32} -22','#292835',42),oval(j*35,-9,31,12,'#331d28')])
    p.extend([path('M-68 -138L-55 -259Q-34 -283 6 -283Q49 -280 59 -249L72 -141Q-12 -119 -68 -138Z',ref('coat'),'#312534',3),
              line('M-18 -277L3 -249L26 -279M3 -249V-136M19 -245H38','#e7c389',3.3),
              g(face(3,t,0,search),12+14*search,-320,-8+16*surprise,1.18)])
    for j in range(4):
        p.append(oval(-6,-234+j*26,4,4,'#f9d888'))
    for j in (-1,1):
        turn=surprise if j==1 else 0
        arm=f'M{j*44} -245L{j*74} -177L{j*(82+40*turn)} {-123-105*turn}'
        p.append(line(arm,'#31535e',35))
        p.append(oval(j*(82+46*turn),-120-104*turn,22,14,'#e49c69',angle=j*24))
    return g(p,451+54*opened,645+19*opened,alpha=at(opened,.18,.52))


def paint(lib,t,d,m):
    defs=[gradient('sky',['#42517c','#fa9760','#f7cb8c']),
          gradient('lime',['#753740','#ca8159','#dba566']),
          gradient('beam',['#984231','#833433','#501f2a']),
          gradient('wood',['#833b28','#b25332','#692839'],horizontal=True),
          gradient('glass',['#ffcc71','#cf7442','#734135']),
          gradient('hall',['#321c27','#64302e','#e6994d']),
          gradient('brass',['#a15e2d','#ffda82','#8f4a30'],horizontal=True),
          gradient('street',['#ba7956','#60383a','#45253a']),
          gradient('jersey',['#c75127','#f29a3c','#aa362a']),
          gradient('coat',['#375d64','#659085','#2f535f'],horizontal=True)]
    opened=at(t,m['open']-.4,m['look']-m['open']+.71)
    ring=at(t,m['bell']-.19,.25)
    p=[lane(),host(t,m,opened),
       g(door(),281,237,scale=cos(1.37*opened),sy=1),
       oval(693,396,16,16,ref('brass')),oval(694,396,10,10,'#ffdc7a',ring)]
    for j in range(3):
        u=sat((t-m['bell']+.26-j*.15)/.88)
        p.append(oval(693,396,24+64*u,24+64*u,'none',sin(pi*u),edge='#fff1a1',width=3))
    p.append(runner(t,m))
    laugh=at(t,m['laugh']-.35,.55)
    for i in range(3):
        peep=pulse(t,m['corner']-.31+.23*i,m['owner']+1.14+i*.18,.64)
        x=1320-111*peep
        y=323+i*104-10*laugh*cos(9*t+2*i)
        shoulder=path('M5 35Q11 72 83 103L109 47L46 14Z',('#4a6e75','#868840','#e3732e')[i],'#542834',2)
        p.extend([g(shoulder,x,y,alpha=peep),g(face((i+1)%3,t,laugh),x,y,12+7*laugh*sin(9*t+i),-.89,peep,sy=.89)])
    p.append(corner())
    p.extend([vine(t),mote(t,128,77,24,357,1472,391,.7,.54)])
    near=pulse(t,m['memory']-1.36,m['corner']+.4,1.62)
    side=pulse(t,m['many']-.45,m['owner']+.49,1.42)
    close=at(t,m['fun']+.07,m['puzzle']-m['fun']+.33)
    z=1.025+.98*near+.28*side+.84*close
    x=800-59*near+91*side-234*close
    y=439-34*near-32*close
    return canvas(lib,defs,[g(p,800-z*x,450-z*y,scale=z)])
