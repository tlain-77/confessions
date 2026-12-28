"""雨后街上的一次急刹车。两车先后制动，镜头停在保险杠之间的细缝。"""
from .draw import *


@lru_cache(1)
def riverfront():
    rng=Random(152)
    out=[rect(-700,-340,3220,980,ref('night')),
         oval(475,307,479,351,ref('sunset'),.78),
         oval(467,287,65,65,'#ffe8a3',.93)]
    for j in range(12):
        x=rng.randint(-300,2100)
        y=rng.uniform(88,278)
        out.append(g(path('M-150 0Q-63 -14 0 -7Q39 -28 103 -5L173 0Z','#dda999',alpha=.49),x,y))
    out.extend([path('M-651 377Q-381 272 -62 316T610 311T1157 294T1745 237T2414 341V604H-651Z','#56536c'),
                path('M-629 422L111 331L571 412L1219 328L1498 392L2154 253V542H-629Z','#3a405c')])
    x=-160
    while x<2121:
        w=rng.randrange(48,138)
        h=rng.uniform(67,243)
        out.extend([rect(x,454-h,w,h,rng.choice(['#24334c','#222c42','#2c4059'])),
                    rect(x+7,445-h,w*.48,13,'#25334a')])
        if w>105:out.append(line(f'M{x+14} {451-h}v-32','#263049',3))
        for i in range(1,int(w/18)):
            for j in range(1,int(h/19)):
                if rng.random()<.4:
                    out.append(rect(x+18*i-5,454-h+19*j,9,8,rng.choice(['#ffc884','#85cacf']),1,rng.uniform(.44,.85)))
        x+=w-2
    return ''.join(out)


@lru_cache(1)
def lights():
    out=[]
    for x in range(-107,2790,147):
        out.append(rect(x,395,8,121,'#202a3e',4))
    out.extend([rect(-144,393,3042,9,'#142135'),rect(-144,393,3042,2,'#d2b29b'),
                rect(-144,441,3042,6,'#212b3e'),rect(-144,501,3042,15,'#111e31')])
    for x in range(95,3000,634):
        out.append(g([path('M-10 0L-5 -326Q-3 -366 40 -367H110V-360H41Q8 -360 6 -328L10 0Z','#18273b'),
                      line('M3 -24V-245M8 -347Q18 -365 59 -362','#859297',2,.63),
                      rect(58,-369,79,13,'#172538',6),oval(96,-356,31,5,'#ffe8a4'),
                      oval(96,-354,107,99,ref('aura'),.88),
                      path('M65 -354H128L320 84H-122Z',ref('glow'),alpha=.36)],x,501))
    return ''.join(out)


def street(shift):
    out=[g(riverfront(),-.22*shift),
         rect(-80,444,2045,104,ref('water'))]
    for i in range(27):
        x=13+79*i-.14*shift
        out.append(oval(x,474,5+3*sin(i),34,'#f9b675',.15+.1*sin(i*5)))
    out.extend([g(lights(),-.68*shift),rect(-80,509,1830,580,ref('asphalt')),
                rect(-80,512,1830,6,'#ab907f',alpha=.78)])
    for i in range(13):
        out.append(rect(i*271-340-shift,739,159,13,'#d7d1ae',3,.66))
    for i in range(5):
        out.append(oval(191+634*i-.68*shift,567,95,371,ref('aura'),.36))
    rng=Random(107)
    for i in range(117):
        x=rng.uniform(-250,2836)-shift
        y=rng.uniform(535,867)
        out.append(oval(x,y,rng.uniform(13,107),rng.uniform(.6,2.3),
                        rng.choice(['#afcbd0','#060919']),rng.uniform(.14,.45)))
    return ''.join(out)


@lru_cache(1)
def hub():
    out=[oval(0,0,53,53,'#10121f',edge='#272631',width=3),
         oval(0,0,45,45,'#202330',edge='#363a46',width=2),
         oval(0,0,35,35,ref('chrome')),oval(0,0,30,30,'#363847')]
    for j in range(9):
        out.append(g(path('M-4 1L-6 -29L3 -32L5 -12Z',ref('chrome')),angle=40*j))
    out.extend([oval(0,0,14,14,'#a7b2ba',edge='#282535',width=3),oval(0,0,6,6,'#536281')])
    return ''.join(out)


@lru_cache(2)
def body(lead):
    # 远车造型更方，后车有斜背和低一些的车顶。
    roof=('M-261 -114L-227 -202Q-221 -221 -199 -223L53 -218Q79 -217 92 -204L163 -137'
          if lead else 'M-255 -112L-188 -140L-116 -195Q-89 -216 22 -212Q61 -211 78 -197L151 -138')
    silhouette=(roof+'L232 -121Q251 -118 261 -97L264 -62L230 -48L218 -51'
                'A55 55 0 0 0 108 -51H-108A55 55 0 0 0 -218 -51L-256 -58Q-263 -77 -261 -114Z')
    rear=('M-219 -197Q-213 -207 -191 -207H-76L-79 -146H-232Z' if lead
          else 'M-168 -145L-114 -187Q-96 -201 -38 -200L-37 -146Z')
    front=('M-60 -206L43 -202Q66 -201 80 -193L139 -142L-65 -145Z' if lead
           else 'M-24 -200Q51 -202 68 -188L131 -143L-23 -145Z')
    out=[path(silhouette,ref('green' if lead else 'amber'),'#201d2b',3.6),
         line(roof+'L234 -120','#ffddb0',3.7,.79),
         path(rear,ref('glass'),'#1d202f',6),path(front,ref('glass'),'#1d202f',6),
         path('M11 -199L-12 -146H8L32 -198Z','#b9d2d5',alpha=.41),
         path('M66 -145L68 -164Q59 -170 61 -182Q64 -193 76 -185L84 -173L81 -170L86 -161L91 -146Z','#182238'),
         line('M-252 -123Q-68 -106 225 -119M-106 -60H101','#ffe4b8',3,.7),
         line('M-178 -136L-150 -111Q-105 -100 -105 -69H92Q126 -90 112 -136M-41 -140L-45 -69','#302334',2,.65),
         line('M-129 -109L-111 -109M-23 -109L-4 -109','#212238',6),
         line('M-128 -110L-112 -110M-22 -110L-6 -110','#d8e1d7',2.7),
         path('M-262 -115L-222 -111L-231 -88L-262 -90Z','#781829','#351c29',2),
         path('M261 -99L222 -109Q224 -90 250 -89H262Z','#ffe5a1','#4d3332',2.3),
         rect(232,-78,33,22,ref('chrome'),6),rect(-265,-78,39,22,ref('chrome'),6),
         line('M263 -99L260 -84M255 -82H227','#fffcdb',3),
         path('M100 -140Q117 -167 140 -145Q136 -133 113 -137Z','#263140','#ebd1a3',1.6)]
    return ''.join(out)


def car(x,travel,lead,braking,dip):
    group=[oval(0,2,289,20,'#0d1020',.77),
           oval(0,15,218,36,'#0b0d18',.29),
           oval(230,27,69,51,ref('aura'),.31),
           oval(-231,25,69,72,ref('red'),braking*.38),
           rect(-235,-89,474,43,'#101222',12)]
    for c in (-163,163):
        group.append(g(hub(),c,-53,degrees(travel/53)))
    chassis=[body(lead),oval(246,-96,50,40,ref('aura'),.65),
             path('M-262 -113L-224 -110L-233 -89L-262 -92Z','#ff5532',alpha=.31+.69*braking),
             line('M-260 -106L-232 -105M-261 -99L-239 -98','#ffe0aa',3.4,braking),
             oval(-256,-100,74,69,ref('red'),braking*.87)]
    group.append(g(chassis,0,1.8*dip,.81*dip))
    return g(group,x,634)


def motion(t,m):
    # 沿水平方向各自积分匀速与匀减速段。制动时差只改变逼近距离，
    # 两车都停下时，两端各 265 单位长，保险杠之间还留 8 单位。
    first,second=m['near']-.14,m['brake']-.10
    v=381/(second-first)
    span=m['front']-second+.18
    def travel(start):
        u=min(span,max(0,t-start))
        return v*(min(t,start)+u*(1-.5*u/span))
    lead=travel(first)
    rear=travel(second)
    return lead,rear,538+381+lead-rear,first,second,span


def paint(lib,t,d,m):
    defs=[gradient('night',['#102440','#435575','#d88a74','#f3bb83']),
          gradient('sunset',[('#ffcb7c',.96),('#f6a473',.37),('#ff9758',0)],True),
          gradient('glow',[('#ffe586',.84),('#fff7cd',0)]),
          gradient('water',['#517082','#243657']),
          gradient('asphalt',['#615361','#3b414d','#262d43','#151c2a']),
          gradient('amber',['#864932','#b55629','#f9b44f','#bd5928','#7a3428']),
          gradient('green',['#325460','#276473','#64adb3','#417788','#172f48']),
          gradient('glass',['#5f7992','#273949','#111d34']),
          gradient('chrome',['#858795','#efdfca','#9eabb7','#373c4d']),
          gradient('red',[('#fff5bc',.98),('#ff5044',.64),('#ff2a17',0)],True)]
    lead,rear,gap,first,second,span=motion(t,m)
    shift=(lead+rear)*.5
    out=[street(shift)]
    for sign,travel,start in ((1,lead,first),(-1,rear,second)):
        brake=at(t,start-.11,.18)
        dip=pulse(t,start-.08,start+span+.21,.36)
        out.append(car(800+sign*.5*gap,travel,sign>0,brake,dip))
    # 镜头贴近到能看见透过保险杠的路面，再退回到两辆完好的车。
    push=at(t,m['front']-.41,m['space']-m['front']+.97)
    pull=at(t,m['safe']+.46,m['avoid']-m['safe']+.24)
    z=1+3.32*push-3.08*pull-.18*at(t,m['avoid'],d-m['avoid']+.3)
    beam=pulse(t,m['space']-.28,m['danger']+1.64,.66)
    out.extend([oval(800,559,29,57,ref('aura'),.42*beam),
                rect(797,548,6,43,'#ffdc93',3,.91*beam)])
    # 风里的细雨让街道继续流动，车轮和背景都已经停下。
    rng=Random(38)
    for i in range(125):
        x=(rng.uniform(0,1690)-shift-47*t)%1690-33
        y=(rng.uniform(0,995)+267*t)%995-30
        out.append(line(f'M{x} {y}l-2 11','#c5d9d7',1,.21))
    focus=438+117*push-115*pull
    return canvas(lib,defs,[g(out,800*(1-z),434-z*focus,scale=z)])
