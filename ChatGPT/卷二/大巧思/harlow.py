"""哈洛实验的示意。两侧的假妈妈始终静止，小猴自己作出两次选择。"""
from .draw import *


@lru_cache(1)
def laboratory():
    base=[rect(-100,-50,1800,1010,ref('slate'))]
    for i in range(39):
        base.append(line(f'M{-30+i*44} 0V595','#7fbebc',1,.085))
    for i in range(14):
        base.append(line(f'M-70 {i*44}H1660','#8ac2ba',1,.085))
    base.extend([rect(-100,569,1800,31,'#16303b'),rect(-100,585,1800,364,ref('table')),
                 line('M-60 585H1710','#e7b06a',4,.68)])
    rng=Random(842)
    for j in range(32):
        x=rng.randint(-153,1340);y=rng.randint(590,813)
        base.append(line(f'M{x} {y}q134 -3 {rng.randint(96,486)} 1','#f7daa7',1.6,.18))
    for x in (385,1215):
        base.extend([rect(x-4,-40,8,114,'#152430'),rect(x-29,44,58,38,'#132530',10),
                     g(path('M-104 0Q-53 -68 0 -61Q54 -68 104 0Z',ref('steel')),x,121),
                     oval(x,120,105,14,'#193446',edge='#cfab70',width=3),
                     oval(x,121,73,9,'#e7c384')])
    return ''.join(base)


@lru_cache(2)
def surrogate(wire):
    # 两张脸轮廓相同，差别集中在小猴能够接触的部分。
    body=[oval(0,7,194,25,'#12141f',.67),oval(0,-1,158,22,'#3c2727'),
          oval(0,-7,157,21,'#896249',edge='#c28955',width=3)]
    if wire:
        body.extend([path('M-127 -10L-96 -330H96L127 -10Z','#152932',alpha=.74),
                     oval(0,-330,96,19,'#37515d',edge='#b1c6c0',width=4)])
        for j in range(-6,7):
            q=j/6
            body.append(line(f'M{q*96} {-330+18*sqrt(1-q*q)}L{q*127} {-8+14*sqrt(1-q*q)}',
                             '#a6c1c2',4 if abs(j)==6 else 2.9))
        for j in range(15):
            w=97+j*2.14;y=-329+j*22.7
            body.append(line(f'M{-w} {y}Q0 {y+37} {w} {y}','#c2ceba',3.1))
            body.append(line(f'M{-w} {y}Q0 {y-27} {w} {y}','#83a4ab',1.6,.26))
        body.append(oval(0,-6,127,16,'none',edge='#bfd6cc',width=5))
    else:
        body.append(path('M-154 -21Q-150 -157 -113 -309Q-111 -337 -87 -342Q0 -358 89 -342Q115 -337 117 -308Q147 -167 154 -21Q151 1 132 5Q-3 28 -133 3Q-157 -1 -154 -21Z',
                         ref('towelling'),'#fcd18e',4))
        for x in (-103,-98,95,100):
            body.append(line(f'M{x*.74} -331Q{x*.88} -246 {x} 3','#9c4933',2,.75))
        rng=Random(641)
        for i in range(148):
            y=rng.uniform(-318,-6);x=rng.uniform(-1,1)*(143+y*.12)
            body.append(line(f'M{x} {y}q5 -9 9 -3t8 -2','#ffe8b1' if i%3 else '#aa522e',2.7,.44))
        for j in range(2):
            body.append(line(f'M-150 {-42+8*j}Q0 {-18+8*j} 150 {-42+8*j}','#fff1b7',4,.83))
    base='#8b684b' if not wire else '#526779'
    face='#f5c588' if not wire else '#c4d1c6'
    for side in (-1,1):
        body.extend([oval(side*89,-395,28,36,base),oval(side*90,-395,19,25,face)])
    body.extend([oval(0,-395,95,82,base),oval(0,-385,80,64,face),
                 oval(0,-362,48,31,'#f3d4a9' if not wire else '#a6b6b6'),
                 path('M-12 -379Q0 -388 12 -379Q0 -359 -12 -379','#463538'),
                 line('M-20 -352Q0 -343 20 -352','#6b4741',3)])
    for side in (-1,1):
        body.extend([oval(side*34,-406,9,12,'#1c2831'),oval(side*34-3,-409,3,3,'#fff8d3')])
    return ''.join(body)


def bottle(t,m,fill):
    # 以奶嘴尖作原点。瓶中液面用世界坐标水平裁切。
    tip_x,tip_y=564,457
    bottle_path='M-31 -150Q-31 -160 -19 -160H19Q31 -160 31 -150V-67Q30 -48 19 -45L17 -34H-17L-19 -45Q-31 -53 -31 -67Z'
    milk_y=366+23*fill
    milk=f'<clipPath id="bottle">{g(path(bottle_path,"#fff"),tip_x,tip_y,-55)}</clipPath>'
    milk+=f'<g clip-path="url(#bottle)">{rect(363,milk_y,248,124,"#fff0c8")}</g>'
    glass=[path(bottle_path,'#98e4df','#e8fff5',3,.44),
           line('M-22 -145V-73','#fffbee',3.5),
           path('M-20 -30Q-18 -10 -8 -12L-5 -3Q0 3 5 -3L8 -12Q18 -10 20 -30Z','#ed9e68'),
           rect(-25,-46,50,17,'#c45740',3),line('M-17 -43V-32M-10 -43V-32M-3 -43V-32','#ffb282',3)]
    for j in range(6):
        glass.append(line(f'M22 {-135+11*j}h{-9-6*(j%2)}','#77969a',2.4))
    appear=at(t,m['bottle']-.62,.91)
    return g([milk,g(glass,tip_x,tip_y,-55),line('M424 392L450 356M439 404L465 368','#83a0a2',5)],
             0,-38*(1-appear),alpha=appear)


def paw(x,y,angle=0):
    fingers=[oval(0,0,17,13,'#e9a275')]
    for j in range(4):
        fingers.append(oval(11,-10+j*6,11-j*.8,4.6,'#f6bc89',angle=-19+11*j))
    return g(fingers,x,y,angle)


def face(t,facing,rest,sip):
    # 转身时，五官沿头部曲面移过来，头骨保持圆形。
    blink=max(sin(pi*at(t,a,.31)) for a in (1.6,4.5,7.3,10.6,14.1,17.5,20.7))
    shut=max(blink,rest)
    parts=[]
    for side in (-1,1):
        x=side*60
        parts.extend([oval(x,-81,25,30,'#713927'),oval(x,-81,19,23,'#eba77b'),
                      oval(x,-81,12,15,'#bc6550')])
    parts.extend([oval(0,-91,67,67,ref('fur')),
                  path('M-39 -137Q-21 -173 1 -174L-3 -162Q17 -172 34 -157L28 -150Z','#643423'),
                  g(path('M0 -29C-58 -60 -71 -2 -36 30Q0 59 36 30C71 -2 58 -60 0 -29Z',
                         ref('skin')),16*facing,-91)])
    for side in (-1,1):
        x=25*facing+side*22
        parts.append(line(f'M{x-10} -114q9 -6 19 0','#88452d',3))
        parts.append(oval(x,-96,8.4,11.7*(1-shut),'#241b20',1-shut))
        parts.append(oval(x-2,-100,3.1,3.4,'#fffac6',1-shut))
        parts.append(line(f'M{x-12} -95q11 10 24 0','#43211a',3.4,shut))
    parts.extend([oval(46*facing,-66,32,23,ref('skin')),
                  oval(53*facing,-78,10,6,'#713b2e'),
                  g(line(f'M0 0q10 {4*rest-5*sip} 17 0','#823f31',3.2),58*facing,-61,
                    scale=facing,sy=1)])
    return ''.join(parts)


def infant(t,facing,gait,phase,feed,sip,hug):
    # 四肢分前后，步相相反。始终让尾巴在身体后面，抱紧时前臂横过布面。
    swing=gait*sin(phase)
    breath=(1-feed)*sin(t*2.85)*2.3
    tail=f'M{-32*facing} 44C{-79*facing} 42 {-90*facing} 120 {-156*facing} 92Q{-205*facing} 67 {-170*facing} {38+sin(t*2)*13}'
    body=[line(tail,'#542c25',19),line(tail,'#a46439',9)]
    for side in (-1,1):
        x=facing*(57+54*swing*side)
        y=109-28*gait*max(0,side*cos(phase))-31*hug
        body.extend([line(f'M0 55Q{x+8*facing} 20 {x} {y-4}','#643122',32),
                     oval(x+9*facing,y,27,11,'#df9467')])
        if side<0:
            body.extend([oval(0,13,66,88,ref('fur'),angle=facing*12),
                         oval(24*facing,17,38,61,'#d0935b',angle=-11*facing)])
    body.append(g(face(t,facing,hug,sip),0,breath))
    hand_x=facing*(46-38*swing+68*feed+97*hug)
    hand_y=57-130*feed-69*hug-28*gait+breath
    limb=f'M{-27*facing} -22Q{20*facing} {37-63*feed-27*hug} {hand_x} {hand_y}'
    body.extend([line(limb,'#5d3127',39),line(limb,'#9b5938',28),
                 paw(hand_x,hand_y,angle=(180 if facing<0 else 0)-34*feed-11*hug)])
    return ''.join(body)


def paint(lib,t,d,m):
    defs=[gradient('slate',['#3c6968','#243841','#12202f'],True),
          gradient('table',['#bb8957','#81513d','#3f2931']),
          gradient('steel',['#28414a','#618184','#243f49'],horizontal=True),
          gradient('cone',[('#f8d77b',.39),('#f8e799',.17),('#f5d788',0)]),
          gradient('towelling',['#994233','#f89b4c','#ffbf62','#db7940','#973933'],horizontal=True),
          gradient('fur',['#bf7940','#92522c','#57271f'],True),
          gradient('skin',['#ffdc9c','#f1b484','#da8e5f'],True)]
    layers=[laboratory()]
    let_in=at(t,m['pair']-.67,1.46)
    drink,rest=m['drink'],m['rest']
    first=at(t,drink-.07,.34);second=at(t,(drink+rest)*.5-.07,.34)
    sip=sin(pi*first)+sin(pi*second)
    for wire,x in ((True,385),(False,1215)):
        glow=at(t,m['wire' if wire else 'cloth']-.52,1.12)
        if wire:glow*=1-.59*at(t,m['warm']-1.6,2)
        layers.extend([g(path('M-75 0L-337 677H337L75 0Z',ref('cone')),x,120,alpha=glow),
                       oval(x,119,83,8,'#fffad3',glow),
                       oval(x,423,372,397,ref('aura'),.47*glow),
                       g(surrogate(wire),x,651,alpha=let_in*(.36+.64*glow))])
    layers.append(bottle(t,m,.5*(first+second)))
    run=at(t,m['run']-.43,drink-m['run']+.22)
    press=at(t,drink-.71,.49)*(1-at(t,rest-.08,.28))
    turn=at(t,rest, .48)
    dash=at(t,rest+.15,m['hug']-rest-.16)
    hug=at(t,m['hug']-.34,.65)
    gait=sin(pi*run)+sin(pi*dash)
    phase=2*pi*(run+2*dash)
    x=806-167*run+371*dash
    y=530-12*press-38*gait*abs(cos(phase))-20*hug+7*pulse(t,m['hungry']-.44,m['run'],.38)
    side=-1+2*turn
    layers.extend([oval(x,653,111-25*gait,15,'#241924',.55-.24*gait),
                   g(infant(t,side,gait,phase,press,sip,hug),x,y),
                   mote(t,81,49,87,249,1496,477,.82,.58)])
    # 前景起初只见小猴，拉开看全两架，末句向相拥的一侧缓推。
    wide=at(t,m['baby']-1.7,3.2)
    focus=at(t,m['hug'],max(1,d-m['hug']))
    z=1.44-.44*wide+.41*focus
    a=canvas(lib,defs,[g(layers,800-z*(800+212*focus),417-z*(417+7*focus),scale=z)])
    title(lib,a,'20 世纪 50 年代',800,165,32,pulse(t,m['era']-.69,m['baby']-.28,.95),'serif')
    title(lib,a,'哈洛的实验',800,235,65,pulse(t,m['harlow']-.38,m['baby']-.33,.86))
    return a
