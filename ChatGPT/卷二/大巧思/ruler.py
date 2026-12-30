"""木尺上的方向。母亲站稳的位置不变。梦中的光走近，先照亮她的泪，再照出另一双脚印。"""
from .draw import *


@lru_cache(1)
def night():
    p=[rect(-100,-100,1850,1150,ref('sky')),oval(1197,236,351,296,ref('aura'),.41),
       oval(1197,236,58,58,'#ffedbe'),
       path('M-65 341L110 231L199 261L412 201L634 308L837 249L1044 306L1171 258L1327 288L1585 183L1674 202V540H-65Z','#495273'),
       path('M-50 307Q230 194 514 321Q713 257 876 312Q1146 235 1360 294Q1526 182 1681 260V531H-51Z','#263951')]
    rng=Random(336)
    for i in range(50):
        x=rng.uniform(54,1579)
        p.append(g([rect(0,0,33,41,'#172f46'),path('M-6 3L15 -14L37 3Z','#563f4b'),
                    rect(12,13,6,11,'#ffc77b',2,.74)],x,rng.uniform(300,341),scale=rng.uniform(.28,1.21)))
    for x in (18,76,109,159,1427,1491,1554,1577):
        p.append(g(path('M-20 0Q-35 -79 -14 -127L1 -174Q38 -61 19 0Z','#192638'),x,391,scale=rng.uniform(.71,1.58)))
    p.extend([path('M-56 306Q315 380 651 328T1663 300V512H-54Z','#1b253b'),
              rect(-150,368,1910,671,ref('river')),
              oval(1197,473,156,351,ref('aura'),.48)])
    return ''.join(p)


@lru_cache(1)
def yardstick():
    p=[path('M-674 -98H674L734 97L719 145H-719L-734 97Z',ref('edge'),'#312434',4),
       path('M-674 -112H674L734 112H-734Z',ref('wood'),'#e1a659',4)]
    rng=Random(427)
    for i in range(21):
        y=rng.uniform(-108,108)
        p.append(line(f'M-670 {y}q218 -9 441 0t426 0t459 0','#562f36',rng.uniform(1,2.3),.39))
    for s in (-1,1):
        p.append(g([path('M635 -111H672L732 111H694Z',ref('brass')),
                    line('M628 -109L685 108M646 -109L702 108','#ffda7f',3),
                    oval(661,-79,7,7,ref('rivet')),oval(700,65,8,8,ref('rivet'))],scale=s,sy=1))
    for i in range(-39,40):
        h=49 if i%10==0 else 29 if i%5==0 else 13
        p.append(line(f'M{17*i} 108l{-i*.0018*h} {-h}','#472934',3.3 if i%5==0 else 1.7))
        if i%10==0:
            p.append(g(path('M0 -6L4 0L0 6L-4 0Z','#ffe8af'),16.8*i,47))
    p.extend([rect(-676,116,1353,8,ref('brass'),3),
              line('M-676 -90H676M-676 -80H676','#ffdd87',2.7,.82)])
    for i in range(-14,15):
        p.append(g(path('M0 -10L8 0L0 10L-8 0Z','#c88e4d','#502c31',2),46*i,135,scale=.85))
    return ''.join(p)


@lru_cache(2)
def print_one(son):
    c='#163948' if son else '#7d302e'
    bright='#8ee1de' if son else '#ffdf97'
    p=[path('M-6 -41C-27 -42 -30 -13 -21 2Q-14 11 -12 23Q-17 46 -2 50Q21 56 20 36Q20 22 25 5Q35 -41 -6 -41Z',c,bright,2.7),
       line('M-4 -32Q-19 -30 -15 -14M12 28Q17 34 6 42',bright,1.8,.8)]
    for x,y,r in [(-17,-54,8),(-2,-56,6),(10,-54,5),(20,-50,4),(28,-43,3.7)]:
        p.append(oval(x,y,r,r*1.22,c,edge=bright,width=1.6))
    return ''.join(p)


def prints(x,t,son,show):
    k=1.03 if son else .87
    return g([g(print_one(son),-41,-8,-7,-k,sy=k),g(print_one(son),41,-3,7,k,sy=k)],
             x,482,alpha=show)


def stars(t):
    rng=Random(783)
    p=[]
    for i in range(63):
        x=rng.uniform(28,1560)
        y=rng.uniform(16,227)
        p.append(oval(x,y,1.8,1.8,'#fff2bb',.57+.34*sin(1.1*t+7*i)))
    for i in range(121):
        x=rng.uniform(12,1626);y=rng.uniform(381,874)
        hot=abs(x-1197)<108
        p.append(oval(x+8*sin(t*1.6+i),y,rng.uniform(7,49),rng.uniform(1,3),
                      '#ffe39a' if hot else '#9dc5ca',(.48 if hot else .19)*(.7+.3*sin(t*2+i))))
    return ''.join(p)


def paint(lib,t,d,m):
    defs=[gradient('sky',['#0a142f','#39456a','#b27278','#d8936d']),
          gradient('river',['#4f6f87','#2a4a66','#172840','#0f192b']),
          gradient('edge',['#925130','#451e28']),
          gradient('wood',['#784432','#e8a654','#c38641','#76432d']),
          gradient('brass',['#6e3f29','#ffdf81','#98542c','#f5bf66','#643822'],horizontal=True),
          gradient('rivet',['#fff5b1','#cd8744','#573325'],True),
          gradient('tear',['#e2faf8','#75acc3','#53799b']),
          gradient('light',[('#fffcca',0),('#ffde7f',.25),('#ffffcf',.85)])]
    l=at(t,m['dream']-.46,m['rule']-m['dream']+1.12)
    mom=at(t,m['stand']-.21,.92)
    shine=pulse(t,m['light']-.26,m['answer']+1.3,1.44)
    glow=at(t,m['walk']-.39,m['cry']-m['walk']+.54)
    direction=at(t,m['see']-.44,m['both']-m['see']+.57)
    pos=1264-622*glow+216*direction
    p=[night(),stars(t),oval(805,618,745,110,'#071526',l*.63),
       g(yardstick(),800,575-81*l,scale=.8+.2*l,alpha=l)]
    p.extend([path(f'M{pos-9} -73L{pos+9} -73L{pos+183} 547L{pos-179} 547Z',ref('light'),alpha=.48*shine),
              oval(pos,307,187,411,ref('aura'),shine),
              oval(pos,438,223,91,ref('aura'),shine)])
    # 泪落到母亲足边，落点留下一圈一圈渐淡的光。
    for i in range(3):
        a=sat((t-m['cry']+.45-i*.79)/.79)
        y=166+341*a*a
        x=486+19*i
        p.append(g(path('M0 -22C-1 -14 -26 14 0 18C24 15 6 -7 0 -22Z',ref('tear'),'#ebfcff',2),
                   x,y,scale=.73,alpha=sin(pi*a)**.55))
        ring=sat((t-m['cry']-.34-i*.79)/1.68)
        p.append(oval(x,507,74*ring,32*ring,'none',sin(pi*ring)*.9,edge='#e9f7e6',width=2.7))
    wrong=pulse(t,m['answer']-.63,m['no']+.43,.72)
    returned=at(t,m['he']-.93,.98)
    son=pulse(t,m['both']-.36,m['answer']+.7,.84)+returned
    p.extend([prints(624,t,False,mom),prints(885,t,True,son),
              prints(1326,t,True,wrong+.36*pulse(t,m['no'],m['he'],.72))])
    # 儿子的猜测只以淡淡的虚影演示。母亲说「不对」时，实印从未移动。
    for j in range(5):
        u=j/4
        back=m['no']+.16+j*(m['he']-m['no']-.63)/4
        forward=m['mistake']-.32+j*(m['mother']-m['mistake']-.12)/4
        for s,x,stamp,peak in ((False,743+u*430,forward,.43),(True,1269-u*310,back,.88)):
            v=pulse(t,stamp,stamp+1.41,.55)
            p.append(g(print_one(s),x,478+18*(-1)**j,-90 if s else 90,.54,peak*v))
    p.extend([oval(765,476,316,146,ref('aura'),returned*.39),mote(t,515,104,163,256,1270,518,.49,.75)])
    img=canvas(lib,defs,p)
    title(lib,img,'母亲',624,329,40,at(t,m['rule'],.68),'kai','#ffedb9')
    title(lib,img,'儿子',885,329,40,son,'kai','#c6f3ef')
    title(lib,img,'儿子',1326,329,40,wrong,'kai','#c6f3ef')
    return img
