"""指鹿为马。光从说鹿的笏上退去，殿中的鹿仍然昂着头。"""
from .draw import *
import re


@lru_cache(1)
def hall():
    # 殿外的山和重檐隔着一层薄雾，殿内是朱漆、黑漆与青铜。
    out=[rect(-120,-100,1890,1100,ref('sky')),
         oval(375,273,306,306,ref('aura'),.47),oval(375,273,72,72,'#ffe3a6',.69),
         path('M-100 246Q25 214 100 260T283 283Q338 223 459 320Q526 299 600 322Q694 198 838 237L900 600H-100Z','#56716e',alpha=.73),
         path('M-106 311Q111 251 263 357Q328 344 429 393Q587 270 751 323L861 265V590H-106Z','#335b60',alpha=.72)]
    for x,y,s in ((193,368,.56),(573,401,.9),(74,427,.96),(396,447,.67)):
        roof=[rect(-154,0,308,161,'#203c47'),
              path('M-212 -27Q-146 -19 -79 -80H79Q146 -19 212 -27L171 2H-171Z','#1a3741'),
              line('M-87 -84H87M-88 -87L-92 -99M88 -87L92 -99M-205 -26Q0 -6 205 -26','#b1a27d',4,.68)]
        for j in range(-5,6):
            roof.append(rect(27*j-5,12,10,66,'#b99b70',alpha=.38))
        out.append(g(roof,x,y,scale=s))
    out.extend([rect(-100,163,1030,382,ref('mist')),rect(-120,510,1890,500,ref('floor'))])
    for j in range(-7,8):
        x=800+131*j
        out.append(line(f'M{x} 510L{800+324*j} 965','#e0ba77',1.8,.17))
    for y in (537,573,626,697,796,932):
        out.append(line(f'M-105 {y}H1750','#e0ba77',2,.22))
    # 地毯边沿的两道金线也给前后脚一个落点。
    out.extend([path('M-100 596H1670V754H-100Z',ref('carpet')),
                line('M-100 602H1670M-100 611H1670M-100 738H1670M-100 748H1670','#ce9556',3,.73)])
    for j in range(38):
        out.append(g(line('M-16 0L0 -8L16 0L0 8Z','#d8a361',2.4,.54)+oval(0,0,3,3,'#e3ae6e',.54),j*44,723))
    out.extend([rect(842,-87,975,600,'#341e25'),rect(913,86,646,433,ref('screen')),
                rect(981,99,465,380,'#3a2225'),rect(989,108,450,365,'#78412d'),
                rect(994,112,440,368,ref('screen')),
                oval(1215,311,155,155,'#301c22',edge='#d09a58',width=4),
                oval(1215,311,141,141,ref('sun'),edge='#cc7c42',width=3)])
    for side in (-1,1):
        for i in range(3):
            x=1215+side*(244+24*i)
            out.append(line(f'M{x} 45V487','#201924',10))
    for j in range(3):
        x=989-35*j;y=455+j*30
        out.extend([rect(x,y,2*(1215-x),32,'#201d26',3),rect(x+6,y+6,2*(1209-x),17,'#4d2b28'),
                    line(f'M{x} {y}H{2430-x}','#da9b5f',3)])
    for x in (96,839,1576):
        out.extend([oval(x,530,87,14,'#171621',.72),rect(x-58,-52,116,558,ref('pillar')),
                    rect(x-67,446,134,17,'#251c26'),rect(x-64,451,128,5,'#cb9554'),
                    g(path('M-56 0H56L74 30H-74Z',ref('bronze')),x,483),
                    rect(x-79,513,158,18,'#382429',4),
                    line(f'M{x-75} 514H{x+75}','#ce995a',3.5)])
    out.extend([rect(-150,-90,1970,204,'#211d24'),rect(-130,68,1930,42,'#753831'),
                line('M-103 73H1667M-103 106H1667','#dca25d',3)])
    for j in range(34):
        out.append(g(line('M-25 12H12V-2H2V4H-10V-11H25V12','#dfab68',2.8,.84),j*50,89))
    for x in (96,839,1576):
        out.extend([g(path('M-146 0H146L126 25H87L81 51H-81L-87 25H-126Z',ref('bronze')),x,114),
                    rect(x-75,166,150,15,'#311f27'),rect(x-73,178,146,5,'#bc8d59')])
    return ''.join(out)


def sovereign(t,ask):
    # 冠冕与低几留在远景，听见回答前向前探身。
    body=[oval(0,0,165,13,'#170f18',.72),
          path('M-66 -172Q-14 -201 66 -170L123 -4H-137Z','#191b23','#b08b52',3),
          path('M-63 -161L55 -30H23L-75 -131Z','#7b302b'),
          path('M55 -157L-57 -32H-22L75 -132Z','#9c4532'),
          line('M-61 -161L0 -93L61 -161M-49 -61H51','#dfb574',4)]
    head=[oval(0,-33,37,47,'#b4744c'),path('M-41 -26Q-42 -100 4 -92Q43 -85 40 -27L24 -59H-29Z','#19141c'),
          path('M-31 -16Q0 4 31 -16Q28 20 0 32Q-27 20 -31 -16Z','#261922'),
          line(f'M-25 -34q6 {-4*ask} 11 1M8 -33q6 {-4*ask} 12 -2M-11 -16Q0 {-21+14*ask} 11 -16','#301b21',4),
          rect(-41,-97,82,32,'#191822',3),rect(-66,-108,132,14,'#16141c',2),
          line('M-64 -106H63M-65 -95H64','#edb563',3)]
    for j in range(-4,5):
        x=14*j
        head.extend([line(f'M{x} -94v42','#e7c07a',1.5),oval(x,-53,3,4,'#ffe1a5')])
    body.append(g(head,-12-11*ask,-183+3*ask+sin(t*1.93),-5-6*ask))
    for side in (-1,1):
        body.extend([g(path('M-54 -158Q-93 -177 -106 -132L-130 -47L-53 -35L-31 -113Z','#21222b','#ae8052',2.7),scale=side,sy=1),
                     oval(79*side,-89,16,9,'#d08b59')])
    body.extend([rect(-133,-84,266,14,'#0e111c',3),rect(-123,-70,246,19,'#713732',2),
                 line('M-123 -71H123M-123 -53H123','#d39c5c',2.4),
                 rect(-118,-51,24,46,'#2c1920'),rect(94,-51,24,46,'#2c1920')])
    return g(body,1215,449,scale=.87)


def lamp(t,x,offset,lit=1.):
    # 铜灯沿不同的相位跳动，烟尘从帘下穿过。
    light=.86+.08*sin(4*t+offset)+.055*cos(8.1*t-offset)
    out=[oval(0,0,44,7,'#151723',.77),
         path('M-34 -6Q-3 -19 -7 -50L-4 -145H4L7 -50Q3 -19 34 -6Z',ref('bronze')),
         path('M-46 -161Q0 -110 46 -161Z',ref('bronze')),
         line('M-46 -161H46','#f0b55c',4),oval(0,-181,111,127,ref('aura'),light*lit),
         g(path('M0 0C-25 -10 -2 -30 0 -56C2 -37 32 -7 0 0Z','#fff1a1'),0,-164,9*sin(5*t+offset),.82,lit,sy=light*lit)]
    return g(out,x,503)


def leg(front,near,q,bob):
    # 步相按前进距离计算。支撑相蹄子在地面上静止，摆动相前膝先行、后跗关节后折。
    offset=(.125 if front else .375) if near else (-.375 if front else -.125)
    phase=(q+offset)%1
    swing=sat((phase-.375)/.25)
    lift=sin(pi*swing)**2
    x=185*(ease(swing)-phase)
    y=-14-34*lift
    k=x*.53+(34*lift+2 if front else -25-17*lift)
    h=-99-16*lift+bob*.5
    color='#bd6a35' if near else '#814132'
    shade='#e2a363' if near else '#a0593a'
    if front:
        thigh=f'M-24 {-214+bob}Q-19 -151 {k-9} {h}L{k+9} {h}Q17 -159 24 {-214+bob}Z'
    else:
        thigh=(f'M-40 {-226+bob}Q-37 -163 {k-10} {h}L{k+10} {h}'
               f'Q{k+17} -129 {x*.28+28} {-153+bob}L35 {-220+bob}Z')
    shin=(f'M{k-10} {h-5}Q{k-8} {h+17} {x-7} {y}L{x+7} {y}'
          f'Q{k+4} {h+16} {k+10} {h-5}Z')
    pieces=[path(thigh,ref('thigh') if near and not front else color),path(shin,shade),oval(k,h,10,12,color),
            oval(x,y,8,8,shade),
            g(path('M-6 -2L6 -2L18 13Q5 16 -9 14Z','#231922')+
              line('M6 9L10 13','#79503e',2),x,y,25*lift)]
    return g(pieces,96 if front else -105,0 if near else -7)


@lru_cache(1)
def antlers():
    # 两支角绘成逐渐收尖的枝条，留出天光。
    far=path('M0 -25C-20 -79 -19 -104 4 -150C-3 -114 -9 -96 -3 -83Q18 -97 27 -124Q26 -92 0 -71L8 -53Q37 -73 45 -90Q40 -59 10 -41L15 -24Z','#bf8752')
    near=path('M-16 -23Q-26 -56 -59 -68Q-102 -84 -128 -136Q-99 -103 -81 -97Q-104 -132 -90 -158Q-92 -121 -65 -90L-40 -80Q-61 -128 -40 -173Q-49 -120 -32 -100Q-26 -128 -17 -130Q-23 -117 -23 -86L-10 -58Q-3 -69 6 -73L-4 -40L-1 -25Z','#f7cf89','#815336',2)
    return far+near+line('M-13 -31Q-22 -67 -49 -77T-102 -108M-35 -83Q-55 -116 -45 -150','#fff0b0',3,.72)


def head(t,blink):
    ear=path('M-3 3Q-33 -43 -84 -23Q-49 15 -3 3Z','#edb36a','#8f4935',2)+path('M-17 -1Q-45 -24 -71 -19Q-40 -1 -17 -1','#894335')
    out=[antlers(),g(ear,-13,-13,-3+5*sin(2.1*t)),
         path('M-34 -11Q-21 -46 17 -29Q30 -24 39 -5L80 24Q85 50 60 46L29 34Q10 39 -20 23Q-38 15 -34 -11Z',ref('hide')),
         path('M-13 23Q25 29 44 23Q60 34 81 28Q81 49 61 46L28 36Q7 39 -13 23Z','#ffe1ad'),
         path('M66 20Q82 15 87 26Q87 37 72 35Z','#251b22'),line('M59 38Q70 42 78 37','#6c3527',2.2),
         line('M-1 -10Q11 -19 22 -11','#ffe9b6',4.1),
         oval(11,-3,9,8*(1-blink),'#221822'),oval(14,-6,3,3,'#fff4d4',1-blink),
         line('M0 -3Q9 3 20 -3','#301722',3,blink)]
    return ''.join(out)


def deer(t,q,raise_head):
    gait=pulse(q,0,4,.41)
    bob=-4*gait*cos(4*pi*q)+1.9*sin(2.7*t)
    hx=151+6*gait*sin(4*pi*q)-9*raise_head
    hy=-320-30*raise_head+bob-5*gait*sin(4*pi*q)
    blink=max(sin(pi*at(t,a,.32)) for a in (6.2,10.4,14.7,18.3,22.7))
    body=[oval(0,-3,212,16,'#281624',.68),leg(True,False,q,bob),leg(False,False,q,bob)]
    coat=[g(path('M6 0Q-26 -31 -53 -12Q-35 17 4 15Z','#fff2cf','#ab683c',2),-137,-251,4+11*sin(t*2)),
          path('M-147 -238C-149 -286 -104 -299 -50 -281Q-6 -272 78 -289L137 -236Q133 -169 53 -164Q-14 -184 -67 -174Q-141 -143 -147 -238Z',ref('hide')),
          path('M-125 -192Q-97 -174 -53 -193Q22 -173 93 -196Q76 -145 -6 -169Q-48 -182 -99 -167Z','#ffe0a6'),
          path('M-123 -268Q-155 -207 -80 -181Q-133 -162 -148 -219Q-157 -258 -123 -268Z','#ffe9b7')]
    for i in range(3):
        for j in range(7-i):
            x=-103+25*j+12*i
            coat.append(oval(x,-263+i*26+8*sin(j*.68),8-i,4.6-i*.3,'#ffecc4',.96,-9+j*3))
    neck=(f'M33 {-277+bob}Q94 {-278+bob} {hx-29} {hy-5}L{hx+22} {hy+20}'
          f'Q155 {-217+bob} 126 {-178+bob}Q99 {-149+bob} 69 {-202+bob}Z')
    bib=(f'M{hx+10} {hy+22}L{hx+25} {hy+20}Q154 {-217+bob} 125 {-175+bob}'
         f'L123 {-194+bob}L107 {-179+bob}Q125 {-223+bob} {hx+10} {hy+22}Z')
    collar=f'M{90-5*raise_head} {-289+bob-8*raise_head}Q101 -249 153 -254'
    body.extend([g(coat,0,bob),leg(False,True,q,bob),leg(True,True,q,bob),
                 path(neck,ref('neck')),path(bib,'#ffe5ae'),
                 line(collar,'#8c3724',10),line(collar,'#f0b15a',2.3),
                 oval(154,-253,7,7,'#632b26',edge='#fdc977',width=3),
                 g(head(t,blink),hx,hy,5+4*gait*cos(q*4*pi)-21*raise_head+1.2*sin(2.4*t))])
    return ''.join(body)


def minister(t,q,present):
    # 随鹿入殿，拱袖朝向御座。手与牵绳的端点共用同一个坐标。
    walk=pulse(q,0,4,.43)
    bob=-7*walk*sin(q*4*pi)**2
    hem=-14*walk*(1+.61*sin(4*pi*q))
    out=[oval(0,0,101,15,'#251924',.77)]
    for side in (-1,1):
        phase=(q*2+.25*side)%1
        swing=sat((phase-.32)/.36)
        x=92.5*(ease(swing)-phase)
        out.append(g(path('M-22 -31H15L21 -10Q42 -11 40 -19Q52 1 27 1H-20Z','#181721'),x,-8*sin(pi*swing)))
    robe=[path(f'M-26 -202L30 -202Q47 -107 65 -15Q9 12 {hem-95} -19Q-58 -128 -26 -202Z','#17272c'),
          line(f'M-31 -161Q-47 -49 {hem-61} -21L56 -16M2 -164Q33 -65 38 -30','#486259',3),
          path('M-42 -292Q-17 -332 32 -309L43 -198H-46Z','#1a333a'),
          path('M-43 -290L25 -189L39 -215L-21 -310Z','#903d2b'),
          rect(-48,-217,93,18,'#793527',2),rect(18,-216,21,17,'#c69a56',3)]
    head=[path('M-14 -4Q-38 -27 -22 -64Q-3 -88 28 -61L31 -37L38 -27L30 -25Q35 -4 14 -4Z','#bc774b'),
          path('M-19 0Q-43 -33 -29 -59Q-12 -84 22 -68L19 -53Q-4 -54 2 -25L-6 -25L-6 -10Z','#19171c'),
          path('M16 -12Q26 -16 34 -9Q43 12 21 29Q25 11 16 -12Z','#19171c'),
          oval(19,-37,3,2,'#241b23'),line('M10 -45L25 -44','#312025',3),
          path('M-27 -62L-33 -113Q11 -103 14 -65Z','#16161d','#87613e',2),
          line('M-41 -62H30M-47 -82H11','#e8b565',4)]
    robe.extend([g(head,-5+13*present,-308,3+17*present),
                 g([oval(114,-13,19,10,'#d99462',angle=-19),
                    path('M-10 -29Q5 -42 46 -14L97 -32L114 18L77 103L18 81Q8 25 -10 -29Z','#243d43','#121c23',3),
                    path('M85 -26L100 -35L118 12L105 22Z','#a14b32'),
                    line('M86 -24L101 17L73 89','#efb461',3)],0,-264,16-29*present,.78,sy=.93),
                 oval(-102,-193,15,11,'#cd8856'),
                 path('M-32 -296Q-56 -293 -66 -242L-99 -212L-82 -128L-27 -147L-19 -246Z','#253d41','#111c24',3),
                 line('M-93 -209L-76 -135','#b45333',10),line('M-85 -213L-69 -141','#d6a669',3)])
    out.append(g(robe,0,bob))
    tether=f'M-192 -253Q-156 {-123+7*sin(4*t)} -102 {-194+bob}'
    out.extend([line(tether,'#6e3028',6),line(tether,'#d39252',2.7)])
    return g(out,347,-24)


@lru_cache(3)
def tablet(i):
    # 笏身和握笏的手在同一层。三色袖口各有一线朱边。
    color=('#233c41','#472734','#283048')[i]
    board='M-59 10Q-59 -16 0 -16Q59 -16 59 10L46 321H-46Z'
    out=[g(path(board,'#512824'),6,5),path(board,ref('bamboo'),'#d5944c',4),
         line('M-51 8Q0 -14 51 8M-50 20L-41 244M50 20L41 244','#fff1b5',2.3,.85),
         line('M-41 35H41M-38 219H38','#a46939',2.4,.86)]
    rng=Random(54+i)
    for k in range(18):
        x=rng.randint(-41,41);y=rng.randint(9,228)
        out.append(line(f'M{x} {y}q{rng.uniform(-2,2)} 8 0 {rng.randint(22,70)}','#a46b36',1.2,.32))
    out.extend([path('M-65 241Q-80 248 -64 294L-72 322L12 340L38 299L59 266L48 244L-9 264L-46 240Z','#b96842'),
                path('M-71 286L20 311L51 547H-120L-85 344Z',color,'#161a27',3),
                line('M-71 296L20 322','#bb5836',15),line('M-79 310L19 337','#e7b66c',4)])
    for j in range(3):
        out.append(rect(-68+j,237+17*j,63-j*6,18,'#dc925d',8))
    out.extend([oval(42,262,16,38,'#e8a26a',angle=31),oval(54,244,7,11,'#f5be88',angle=28)])
    return ''.join(out)


@lru_cache(3)
def shadow(i):
    # 用同一组轮廓遮光，连笏后露出的拇指和袖子都随之入暗。
    return re.sub(r'(fill|stroke)="(?!none)[^"]+"',r'\1="#0b1120"',tablet(i))


def answers(t,m,dim):
    # 第一块只留下三点。光随说话顺序移动，最后一块笏的字仍在，灯光却消失了。
    out=[]
    for j,key in enumerate(('silent','agree','deer')):
        up=at(t,m['ask']-.19+j*.18,1.19)
        if not up:continue
        write=at(t,m[key]-.26,.55)
        lit=at(t,m[key]-.74,.85)
        if j<2:lit*=1-.65*at(t,m[('agree','deer')[j]]-.52,.82)
        else:lit*=1-dim
        y=358+511*(1-up)-13*lit+1.6*sin(2.4*t+j*3.1)
        body=[oval(0,101,171,284,ref('aura'),.54*lit),tablet(j)]
        if j==0:
            for k in range(3):
                body.append(oval(0,98+29*k,6,6,'#482622',at(t,m[key]-.23+k*.19,.33)))
        else:
            char='马' if j==1 else '鹿'
            body.append(f'<text x="0" y="155" text-anchor="middle" font-family="LXGW WenKai" font-size="85" fill="#391b22" opacity="{write}">{char}</text>')
        darkness=.41*(1-lit)+(.39*dim if j==2 else 0)
        body.append(g(shadow(j),alpha=darkness))
        out.append(g(body,1030+j*179,y,angle=(j-1)*2.5*(1-up)))
    return ''.join(out)


def paint(lib,t,d,m):
    defs=[gradient('sky',['#163947','#84a194','#efd49c','#9d5f44']),
          gradient('mist',[('#27505b',0),('#32545a',.16),('#d6bc88',.44)]),
          gradient('floor',['#4d3734','#241c27','#121622']),
          gradient('carpet',['#602629','#994632','#652327']),
          gradient('pillar',['#331c22','#994435','#6f2e26','#2b1621'],horizontal=True),
          gradient('bronze',['#392427','#ad703a','#d9a15d','#683b2b','#2d1f28'],horizontal=True),
          gradient('screen',['#b16135','#6b312b','#381f27'],True),
          gradient('sun',['#f5bd64','#cd8040','#874333'],True),
          gradient('hide',['#a24c2f','#e9924c','#ae5432']),
          gradient('thigh',[('#c97942',0),'#c97942','#bd6a35']),
          gradient('neck',['#b45b35','#e68a48','#bd6936'],horizontal=True),
          gradient('bamboo',['#a66c39','#f3cb7e','#ffe9b6','#eac177','#c3873f'],horizontal=True),
          gradient('beam',[('#ffdb89',.07),('#ffde9e',.14),('#ffcb79',.24),('#ffcb79',.28),('#ffda87',0)]),
          gradient('ink',[('#11111f',1),('#11111f',.95),('#11111f',.72),('#11111f',0)],True),
          gradient('shade',[('#0a1123',0),('#0a1022',.78),('#0f1323',.92)],horizontal=True)]
    # 开头先看御座，拉开让出一条入殿的路。四个步幅抵达御前。
    reveal=at(t,.03,m['lead']+.42)
    present=at(t,m['present']-.43,1.6)*(1-.68*at(t,m['ask'],1.1))
    ask=at(t,m['ask']-.68,.96)
    dim=at(t,m['hurt']-.93,1.42)
    close=at(t,m['hurt']+.13,max(.5,d-m['hurt']-.4))
    q=4*at(t,m['court']+.40,m['horse']-m['court']-1.02)
    x=-247+185*q
    lift=.47*at(t,m['present']-.15,1.51)+.53*at(t,m['idiom']-1.32,1.96)
    shade=at(t,m['then']+.55,m['hurt']-m['then']+.68)
    claim=pulse(t,m['horse']-.72,m['ask']+.02,.51)
    layers=[hall(),sovereign(t,ask),lamp(t,1009,.3),lamp(t,1421,5.1,1-dim),
            path('M222 115H485L855 758H158Z',ref('beam'),alpha=.52+.42*reveal),
            oval(486,679,334,41,ref('aura'),.78),oval(474,486,450,425,ref('aura'),.26),
            g(deer(t,q,lift),x,676),g(minister(t,q,present),x,676),
            oval(971,161,286,91,ref('ink'),.76*claim),
            rect(712,0,1095,975,ref('shade'),alpha=.77*ask+.23*close),
            oval(1215,249,362,275,ref('ink'),shade),
            mote(t,74,74,149,206,1327,575,.68,.6),answers(t,m,dim)]
    zoom=1.58-.58*reveal+.065*close
    img=canvas(lib,defs,[g(layers,800-zoom*(1048-248*reveal-13*close),420-zoom*(336+84*reveal),scale=zoom)])
    title(lib,img,'秦二世时',252,346,67,pulse(t,-.3,m['court']+.46,.89),'serif','#fff0bd',8)
    title(lib,img,'“这是一匹马。”',971,161,52,claim)
    title(lib,img,'指鹿为马',1231,192,76,at(t,m['idiom']-.45,.75),'kai','#ffe6a4',9)
    title(lib,img,'《史记·秦始皇本纪》',1231,269,35,at(t,m['history']-.41,.66),'serif','#f8d698',2)
    return img
