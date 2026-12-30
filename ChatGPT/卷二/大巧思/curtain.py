"""从剧场到手机。台上的空椅子，新闻里泡在水中的椅子，手一划，第二把也消失了。"""
from .draw import *


@lru_cache(1)
def chair():
    return ''.join([line('M-37 0L-36 -124M40 0L37 -129M-22 -118L-23 -57M21 -118L22 -57M-40 -129H42M-39 -106H38M-34 -28H38','#42202c',9),
                    line('M-39 -129H38M-39 -106H35M-40 -65H40','#e3a662',3),
                    rect(-49,-64,99,13,ref('wood'),3),line('M-45 -61H48','#ffdc8b',3)])


@lru_cache(1)
def velvet():
    p=[]
    for i in range(9):
        x=i*45
        p.append(path(f'M{x} -88h84q-121 329 -13 595q-36 31 -95 10Q{x-66} 319 {x} -88Z',ref('red')))
    p.append(line('M-9 488Q59 515 102 492T230 497T381 496','#edb562',5))
    return ''.join(p)


@lru_cache(1)
def seat():
    return ''.join([rect(-75,-52,150,185,'#271322',29),rect(-69,-48,138,138,ref('seat'),24),
                    line('M-60 27V-19Q-54 -42 -33 -39H39Q56 -38 61 -13V52','#c3694b',3,.78),
                    line('M-75 65V112M76 62V111','#df9550',7)])


def hall(t,m):
    up=at(t,m['light']-.23,m['leave']-m['light']+.15)
    end=at(t,m['end']-.62,m['gone']-m['end']+.66)
    p=[rect(-140,-150,1940,1300,ref('hall')),path('M246 415H1354L1800 717H-219Z',ref('floor'))]
    for i in range(-9,10):
        p.append(line(f'M{800+i*70} 417l{i*87} 241','#492535',2.9,.55))
    p.extend([path('M709 -36H904L1161 487H443Z',ref('spot'),alpha=.86-.48*up),
              oval(800,481,370,59,'#f5c786',.69-.2*up),
              oval(817,491,117,12,'#482431',.7),g(chair(),800,478,scale=1.37)])
    for side in (-1,1):
        x=800+side*(763-91*end)
        p.append(g(velvet(),x,scale=-side,sy=1))
    for i in range(17):
        x=94*i+47
        p.extend([path(f'M{x-65} -10h133q0 138 -66 142Q{x-76} 118 {x-65} -10Z',ref('red')),
                  oval(x,128,4,13,'#efbd79')])
    p.append(rect(-30,544,1720,131,'#352034'))
    for i in range(23):
        x=30+i*70
        p.extend([oval(x,553,6,6,'#ffd777'),oval(x,553,53,52,ref('aura'),.25+.58*up)])
    # 一束花在掌声中被抛上台，工整的丝带落到空椅子脚边。
    u=sat((t-m['praise']+.65)/1.43)
    flowers=[path('M-36 -64L37 -66L3 72Z','#f7d59a'),line('M-15 16H15','#bf1d39',8)]
    for j in range(6):
        flowers.append(oval(24*cos(j*2.4),-70+16*sin(j*2.4),16,14,'#b63340',edge='#ffae6e',width=2))
    p.append(g(flowers,1134-207*u,869-386*u-259*sin(u*pi),65*u))
    for row in range(3):
        s=.77+.17*row
        for j in range(-8,9):
            x=800+j*170*s;y=636+row*111
            if x<-140 or x>1740:continue
            a=at(t,m['leave']-.66+.09*abs(j)+row*.34,1.23)
            b=at(t,m['leave']+.48+.2*abs(j)+row*.34,3.31)
            if b<1:
                person=[path('M-64 44V-44Q-60 -92 0 -93Q62 -95 63 -49V44Z','#191a2a'),
                        oval(0,-107,33,43,'#1b1422'),line('M-27 -124Q-8 -164 22 -132','#b07856',3,.43)]
                if j%3==1:person.append(oval(18,-143,21,18,'#231627'))
                p.append(g(person,x+(1 if j>0 else -1)*999*b,y-82*a+b*264+6*sin(t*8)*a,
                           scale=s,alpha=1-at(b,.25,.48)))
            p.append(g(seat(),x,y,scale=s))
    p.append(rect(0,0,1600,900,'#100d21',alpha=.43*(1-up)))
    return ''.join(p)


@lru_cache(1)
def bulletin():
    p=[rect(-127,-222,254,170,ref('storm'),9),rect(-124,-32,207,13,'#332b3d',4)]
    for i in range(5):
        x=-106+i*54
        p.extend([rect(x-21,-171,44,95,'#736264'),path(f'M{x-25} -168l27 -29l24 29Z','#402f42')])
    p.extend([rect(-126,-130,253,78,ref('flood')),
              g(chair(),0,-77,-9,.78),path('M-127 -92Q-88 -110 -28 -99T126 -97V-54H-127Z','#426880'),
              line('M-125 -92Q-82 -103 -30 -96T126 -97M-44 -80L27 -77M61 -65L114 -72','#9fc6c1',3)])
    for j in range(4):p.append(rect(-125,-3+j*22,229 if j!=3 else 156,8,'#908477',3))
    p.extend([rect(-127,93,255,3,'#b4a994'),
              rect(-127,119,254,151,ref('spring'),8),oval(29,171,28,28,'#fff4b3'),
              path('M-126 217L-71 180L-16 215L40 205L127 167V274H-126Z','#447b78'),
              path('M-127 208Q-21 258 126 216V274H-127Z','#90ab62')])
    for j in range(7):p.append(rect(-121,301+j*22,207 if j!=4 else 135,9,'#847361',3))
    return ''.join(p)


def phone(t,m):
    swipe=at(t,m['swipe']-.11,.8)
    thumb=pulse(t,m['sigh']-.43,m['care']+.36,.67)
    drag=at(t,m['swipe']-.25,.83)
    p=[path('M-188 435L-241 52Q-279 12 -237 -52L-128 -166L145 -26L268 149L294 461Z',ref('palm'))]
    for i in range(3):
        p.append(g(rect(-27,-52,57,99,ref('palm'),27),-179,-133+59*i,60))
    p.extend([rect(-170,-298,340,624,'#111324',38),rect(-164,-291,328,610,'#485368',35),
              rect(-159,-287,318,602,'#121526',32),rect(-143,-259,286,537,'#f9e8cf',16),
              rect(-61,-282,123,13,'#343445',7),oval(82,-275,6,6,'#385470'),
              rect(-49,293,98,6,'#78788f',4),
              '<g clip-path="url(#feed)">',g(bulletin(),0,-338*swipe),'</g>'])
    # 拇指先覆盖新闻，再往上滑；窗口中的椅子和图文由同一位移裁切。
    x=199-144*thumb;y=165-216*drag
    p.extend([path(f'M244 376Q119 294 {x-21} {y+16}Q{x-30} {y-43} {x+27} {y-27}Q182 {y+10} 264 83L292 383Z',
                   ref('palm'),'#814333',3),
              oval(x+6,y+5,24,35,'#f8bd8a',angle=-25,edge='#b85f48',width=2)])
    return ''.join(p)


def paint(lib,t,d,m):
    defs=[gradient('hall',['#141124','#593448','#261b2e']),
          gradient('floor',['#975235','#5b3429']),
          gradient('red',['#3f1328','#a42b37','#702135','#300e21'],horizontal=True),
          gradient('wood',['#d59351','#813b2a','#41222c']),
          gradient('seat',['#942735','#53142a','#280f24']),
          gradient('spot',[('#fffcd0',.58),('#ffcd84',.16)]),
          gradient('storm',['#393756','#6985a4']),gradient('flood',['#749c9c','#3c687f']),
          gradient('spring',['#3e89bc','#fbe5a3']),
          gradient('palm',['#ac5541','#ffbc81','#c4694b','#7c3735'],horizontal=True),
          '<clipPath id="feed"><rect x="-142" y="-249" width="284" height="522" rx="14"/></clipPath>']
    lift=at(t,m['today']-.26,m['phone']-m['today']+.47)
    lower=at(t,m['play']+.31,m['stand']-m['play']+.37)
    press=at(t,m['leave']+.45,m['nothing']-m['leave']+.07)
    z=1+.63*press-.6*lift
    p=[g(hall(t,m),800-800*z,437-z*(437-68*press),scale=z),
       rect(0,0,1600,900,'#07091c',alpha=.61*(lift-lower)),
       mote(t,117,91,225,158,1230,542,.59,.64),
       g(phone(t,m),1000+15*cos(t),544+865*(1-lift+lower)-93*lift,-8+4*lift,1.03)]
    return canvas(lib,defs,p)
