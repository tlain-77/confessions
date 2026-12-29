"""同一张圆桌，这回几双手向外送信。账簿上的红线止于英国废除奴隶贸易的法案。"""
from .draw import *
from .circle import palette,parquet,table,candle,skin,sleeve,reach


@lru_cache(6)
def clasped(i):
    # 祷告者俯身，两边袖口向中间收拢，指节交叠。
    p=[oval(6,75,92,66,'#121423',.44)]
    for s in (-1,1):
        p.append(g(sleeve(i),51*s,85,-9*s,.73))
    hand=('M-69 94L-62 64Q-54 26 -29 12Q0 -4 29 13Q59 22 63 54L72 94L33 107'
          'Q3 77 -34 105Z')
    p.extend([path(hand,skin(i),'#54232c',3),path(hand,ref('sleeve')),
              line('M-55 60Q-30 60 -4 83M51 47Q36 50 28 69','#87442f',3)])
    for j in range(4):
        p.append(g([path('M-34 0Q-29 -10 -19 -8L27 -6Q39 0 29 9L-20 6Z',
                         skin(i),'#663734',1.8),
                    line('M-21 -3L-8 -2M16 -2L25 0','#ffe2af',2.2,.73)],
                   (j%2-.5)*9,24+j*14,-7+14*(j%2)))
    p.append(path('M-44 36Q-39 11 -16 10L15 18Q25 26 20 34Q16 37 -8 29L-25 49Z',
                  skin(i),'#6a362c',2.4))
    return ''.join(p)


@lru_cache(6)
def letter(i):
    # 各封信的署名笔迹与纸色稍有不同。共用一枚火漆印，不借用真实签名。
    rng=Random(746+i)
    p=[rect(-72,-67,168,171,'#141425',4,.46),rect(-79,-85,163,174,ref('page'),3),
       line('M-66 -72H71V75H-66Z','#ba834d',1.4),line('M-24 -56H34','#99432d',3)]
    for j in range(6):
        x=-54
        while x<37:
            w=rng.randint(7,26)
            p.append(line(f'M{x} {j*9-37}q{w/3} -4 {w} 0','#4e4544',rng.uniform(1,2.4),.85))
            x+=w+rng.randint(2,8)
    p.extend([line('M-54 44Q-25 10 -44 49Q-11 21 -31 48Q-6 27 -23 47L11 38M-38 57L22 48','#4d3835',1.9),
              oval(43,46,16,15,'#a83d2e',edge='#792222',width=2),
              oval(43,46,11,10,'none',edge='#e6875b',width=1.7),
              path('M36 45L43 37L51 45L43 54Z','#e07643')])
    return ''.join(p)


@lru_cache(1)
def ship():
    p=[path('M-66 3L60 6L44 22L-51 19Z','#6c4635'),
       line('M-62 7L53 10M-47 16L40 18','#f5cd83',1.5),
       line('M-34 4V-80M5 7V-90M37 7V-66M-88 -7L-45 11M-76 -3L-34 -72L5 -86L38 -54L56 4','#574336',2)]
    for x,y,s in [(-34,-79,.84),(5,-90,1),(37,-66,.65)]:
        mast=[path('M0 0Q4 4 17 3Q13 10 0 8Z','#a2442f')]
        for j in range(3):
            mast.append(g([line('M-20 2H20','#473633',1.4),
                           path('M-16 2H16Q9 14 17 22L-21 23Q-26 11 -16 2Z','#ead2a1','#745032',1.5),
                           line('M-15 6Q-22 17 -17 20M-10 7Q-17 13 -11 19','#956645',1.3)],0,12+j*24))
        p.append(g(mast,x,y,scale=s))
    p.append(line('M-78 24Q-51 20 -30 24T21 24T75 25M-60 30Q-20 30 9 32T65 31M-38 36H29','#534338',1.7))
    return ''.join(p)


@lru_cache(1)
def ledger():
    p=[rect(-193,-125,407,275,'#0e111a',7,.53),rect(-205,-140,408,277,'#6e2a2b',7),
       rect(-199,-130,395,259,'#ab653d',5),rect(-194,-124,387,250,'#f9d890',4)]
    for s in (-1,1):
        p.append(g([path('M0 -107Q64 -137 190 -118V112Q61 92 0 121Z',ref('page'),'#9a5932',1.5),
                    line('M0 117Q45 94 186 108M0 123Q70 101 188 114M11 -91Q75 -111 174 -101','#bd7f45',1.1),
                    line('M20 -80Q87 -88 172 -82M23 90Q87 79 171 86','#9c6140',1.6)],scale=s,sy=1))
    p.extend([line('M0 -104V118','#572e26',2,.7),g(ship(),-95,17,scale=.94),
              line('M-139 68H-47M-124 76H-69','#874632',1.5)])
    rng=Random(884)
    for j in range(10):
        p.append(line(f'M20 {15*j-65}H173','#864634',.91,.75))
        for x in (23,78,122):
            p.append(line(f'M{x} {15*j-71}q9 -5 18 -1t{rng.randint(7,22)} -1','#644035',1.65,.86))
    p.extend([line('M71 -80V83M114 -81V82M159 -80V82','#9a5f48',1.1),
              line('M22 -92H67M75 -92H106M121 -92H157','#894a2d',2.8)])
    return ''.join(p)


def meeting(t,m):
    out=[parquet(),table(),candle(t)]
    gather=at(t,m['century'],m['friends']-m['century']+1)
    pray=pulse(t,m['place']-.48,m['member']+.4,1.6)
    send=at(t,m['talk']+.17,m['help']-m['talk']+.69)
    book=at(t,m['years']-.78,m['year']-m['years']+.79)
    close=at(t,m['all']-.55,m['together']-m['all']+.77)
    for i in range(6):
        turn=60*i
        v=sin(i*2.9+t*1.8)
        radius=207+62*(1-gather)-41*pray+6*v+51*book
        deliver=at(t,lerp(m['talk'],m['trade'],i/5),.98)
        radius-=44*sin(pi*deliver)
        x=-sin(turn*pi/180);y=cos(turn*pi/180)
        if deliver:
            r=206-154*deliver+121*book
            out.append(g(letter(i),r*x,r*y,turn-5+10*sin(5*i),.74,at(deliver,0,.16)))
        if pray:
            out.append(g(clasped(i),x*radius,y*radius,turn,.81,pray))
        if pray<1:
            out.append(g(reach(i,turn,radius,t),alpha=1-pray))
    out.append(g(ledger(),0,0,-11*(1-book),.4+.6*book,book))
    # 法案通过时在航运账簿上止付。随后拉回原先的座次。
    cancel=at(t,m['stop']-.18,m['all']-m['stop']-.24)
    if cancel:
        out.append(line(f'M-172 88L{-172+344*cancel} {88-181*cancel}','#a02226',9,.96))
        out.append(line(f'M-172 94L{-172+344*cancel} {94-181*cancel}','#d45236',2.2,.85))
    shine=at(t,m['together']-.44,m['opposite']-m['together']+1.46)
    out.extend([oval(0,0,451,456,ref('aura'),.45-.27*book+.21*close),
                oval(0,0,300+780*shine,300+780*shine,ref('aura'),.55*shine),
                mote(t,408,67,-707,-111,1454,547,.71,.82)])
    z=1+.32*pray+.45*send*(1-book)+1.39*book*(1-close)
    return g(out,800+236*book*(1-close),444,scale=z)


def paint(lib,t,d,m):
    return canvas(lib,palette(warm=True),[meeting(t,m),rect(0,0,1600,173,ref('brow'))])
