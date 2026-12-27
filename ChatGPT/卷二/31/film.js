// 卷二 · 第一章。时间取自这一章的逐字录音。少年用蓝灰，执笔的奥古斯丁用象牙白。
// 画面留出上方题签、下方字幕。经文与动作同屏时不重复题签。
(() => {
  const {chair,desk}=FIG, {openBookG,coinG,purseG}=FIG17H;
  const blue='#accce2', ochre='#d3aa72', copper='#d5866a', teal='#91c4b5', vellum='#f0ddba';
  const adult={c:light,beard:true}, young={hair:true,c:blue};
  // 线迹从一端写出。在任意时间点跳转，长度和位置都可重现。
  function draw(c,g,t,d=.94){
    const n=g.getTotalLength();
    g.setAttribute('stroke-dasharray',n+' '+n);
    g.setAttribute('stroke-dashoffset',n);
    c.move(g,t,d,{attr:{'stroke-dashoffset':0}});
    return g;
  }
  function hand(c,p,thing,t=.01,dx=0,dy=0,r=0,n=1){
    c.follow(thing,()=>[...wrist(p,n,dx,dy),r]);
    return c.on(thing,t,.38);
  }
  function reader(c,p,t=.01,s=1){
    return hand(c,p,openBookG(c.svg,0,0,s),t,0,-12);
  }
  function seal(c,p,t,r=18){
    const a=c.follow(group(c.svg),()=>p.chestAt(p.st));
    c.on(heartG(a,0,0,r,{fill:'#803d3b',c:red}),t,.64);
    return a;
  }
  function sprig(g,x,y,a,s,col=teal){
    const e=group(g,x,y,a,s);
    path(e,'M0 0 Q-19 -19 2 -43 Q23 -15 0 0 Z',col,2,rgba(col,.22));
    path(e,'M0 5 L1 -29 M1 -17 L-6 -23 M1 -11 L8 -18',col,1.35);
    return e;
  }
  function lamp(c,x,y,s=1,t=.1){
    const g=group(c.back,x,y,0,s);
    path(g,'M-28 -13 Q-19 -1 -9 0 H13 Q27 -4 43 -25 Q21 -16 6 -19 H-7 L-12 -13 Z M-21 -11 C-45 -18 -42 -38 -29 -30 Q-26 -24 -19 -23',ochre,2.9,'#674731');
    path(g,'M-10 -19 Q1 -26 12 -19 M31 -20 L34 -30',light,2.3);
    const f=group(g,34,-27);
    path(f,'M0 1 C-14 -3 -4 -20 4 -30 Q2 -20 7 -11 Q12 -1 0 1Z',GOLD,1.7,'#eab265');
    path(f,'M0 -2 Q-5 -9 1 -15 Q7 -3 0 -2',light,1.7,light);
    c.move(f,t,.69,{rotation:-8,svgOrigin:'34 -27',yoyo:true,repeat:Math.ceil(c.end/.69)});
    c.sun(x+34*s,y-37*s,120*s,t,1,.38);
    return c.on(g,t);
  }
  function quill(c,p,t=.1){
    const g=group(c.svg);
    path(g,'M-10 18 L46 -69 M4 -7 C5 -31 18 -53 46 -69 L43 -42 L33 -40 L41 -36 Q30 -16 4 -7',vellum,2.2,'#69563f');
    path(g,'M4 -7 L38 -57',vellum,1.8);
    return hand(c,p,g,t);
  }
  function study(c,x=305){
    const p=c.actor(x,267,{...adult,pose:'sit',face:'neutral'});
    chair(c.back,p,x,Y);
    desk(c.back,x+47,x+290,291,Y);
    path(c.back,'M'+(x+59)+' 286 l11 -9 h113 l18 9 Z',vellum,2.2,'#8a7254');
    lamp(c,x+249,289,.86);
    const pen=quill(c,p);
    return {p,pen,write(t,d){
      p.p(t-.38,{head:20,lean:14,a2:42,e2:18},'neutral',.51);
      c.touch(p,1,t-.27,t+d+.4,u=>[x+94+38*clamp((u-t)/d),263+Math.sin(u*13)*3]);
      c.touch(p,2,t-.31,t+d+.43,()=>[x+66,283]);
      draw(c,path(c.svg,'M'+(x+84)+' 281 q5 6 11 0 t13 0 t14 0',ink,1.9),t,d);
    }};
  }
  // 四块有连续卷叶纹的陶片。先在共用的底稿中确定所有拼缝，再分别平移、旋转。
  function mended(c,x,y,scatter,join){
    const d=[
      'M-84 -40 C-120 -113 -43 -140 0 -80 L-6 -42 8 -26 -12 3 -41 -18 -59 -14 Z',
      'M0 -80 C43 -140 120 -113 84 -40 L61 -15 36 -25 19 -4 -12 3 8 -26 -6 -42 Z',
      'M84 -40 Q67 0 0 63 L-3 36 6 23 -12 3 19 -4 36 -25 61 -15 Z',
      'M0 63 Q-67 0 -84 -40 L-59 -14 -41 -18 -12 3 6 23 -3 36 Z'
    ];
    const stem=[
      'M-69 -41 C-103 -105 -35 -112 -13 -77 M-58 -45 Q-34 -78 -38 -47 Q-52 -36 -58 -45',
      'M69 -41 C103 -105 35 -112 13 -77 M58 -45 Q34 -78 38 -47 Q52 -36 58 -45',
      'M59 -8 Q37 17 11 40 M36 1 Q14 -4 16 15 Q29 18 36 1',
      'M-59 -8 Q-37 17 -11 40 M-36 1 Q-14 -4 -16 15 Q-29 18 -36 1'
    ];
    const pieces=[[-156,-31,-32],[144,-19,26],[139,128,48],[-186,98,-42]];
    const g=group(c.svg,x,y);
    d.forEach((shape,i)=>{
      const part=group(g);
      path(part,shape,'#ffcc96',2.6,['#803e36','#893e38','#773732','#8d4338'][i]);
      path(part,stem[i],vellum,2.2);
      c.follow(part,t=>{
        const q=(scatter==null?1:ease((t-scatter-.13*i)/2.7))-ease((t-join-.22*i)/2.9);
        const [dx,dy,r]=pieces[i];
        return [dx*q,dy*q-33*Math.sin(Math.PI*q),r*q];
      });
    });
    const seam=path(g,'M0 -80 L-6 -42 8 -26 -12 3 6 23 -3 36 0 63 M-84 -40 L-59 -14 -41 -18 -12 3 19 -4 36 -25 61 -15 84 -40','#ffe0a0',4);
    draw(c,seam,join+3.43,1.72);c.spark(x-12,y+3,join+4.4,27);
    c.sun(x,y-20,205,join+2.88,1.95,.31);
    return g;
  }

  function pear(par,x,y,k=1){
    const g=group(par,x,y,0,k);
    path(g,'M-3 -21 C-14 -19 -9 -10 -21 5 C-41 39 37 42 23 7 C11 -8 17 -24 -3 -21Z',GOLD,2.4,'#715632');
    path(g,'M-1 -20 q-4 -9 3 -20 M-16 9 q-4 7 0 12',vellum,2.5);
    sprig(g,1,-32,67,.61);return g;
  }
  function memo(g,x,y,k=1){
    const e=group(g,x,y,0,k);
    path(e,'M-42 0 V-94 H21 L42 -73 V0 Z M21 -94 V-73 H42',vellum,2.4,'#433a38');
    path(e,'M-29 -64 H13 M-29 -51 H27 M-29 -38 H4 M-29 -25 H22',vellum,2);
    return e;
  }
  function window31(c,x,y,t){
    const g=group(c.back,x,y);
    path(g,'M-87 108 V-38 A87 87 0 0 1 87 -38 V108 Z',wood,3,'#253342');
    path(g,'M0 -125 V108 M-87 -38 H87 M-87 25 H87 M-104 109 H104',wood,3);
    path(g,'M-80 -37 L-56 92 L39 71 L-8 -37 Z',GOLD,.5,rgba(GOLD,.09));
    return c.on(g,t);
  }
  // 卷二回顾。先读书，再看向当年尚未离乡的自己。
  scene(0,1,'study',c=>{
    const {T,actor,floor,tl,note}=c;
    floor(154,853);
    const a=actor(302,270,{...adult,face:'smile',pose:'carry'}),q=reader(c,a,.1,1.14);
    a.p(.29,{head:19,a1:54,e1:58,aw:.17},'neutral',.66);
    a.yes(1.43,1,5);
    const recall=T(1,'卷二'),age=T(1,'十六岁');
    a.p(recall-.5,{a1:37,e1:47,head:-7},'look',.81);
    const youth=actor(745,218,{...young,f:-1,appear:recall,face:'neutral'});
    youth.w(recall+.27,638,1.22);
    note(669,107,'十六岁',age-.42,blue,37);
    youth.p(age-.38,'think','worry');youth.p(age+.47,{head:15},'neutral');
    c.off(q,c.end-.38);
  });
  bg(1,'v_youth');
  scene(2,2,'pears',c=>{
    const {T,floor,actor,svg,back,note}=c;
    const turn=T(2,'后七章'),take=T(2,'偷梨');
    floor(161,830);
    const y=actor(187,228,{...young}),b=actor(89,191,{...young,c:teal,appear:.62});
    y.w(.14,475,2.55);b.w(.8,298,2.2);y.p(2.69,'pointUp','look');
    const label=note(465,73,'情欲　·　父母　·　伙伴',.14,light,31);
    c.off(label,turn-.3);
    path(back,'M767 420 Q810 286 766 207 Q746 168 625 174 M776 219 Q784 128 841 113',wood,9);
    [0,1,2,3,4,5].forEach(i=>sprig(back,615+i*29,172-i%3*4,i%2?42:-31,1));
    const pick=[607,216],fruit=pear(svg,0,0,.88);
    c.follow(fruit,t=>[...mix(pick,wrist(y,1,0,26),ease((t-take)/.24)),0,.88]);
    y.w(turn-.1,540,1.02);y.p(take-.72,'reachUp','look',.69);
    c.touch(y,1,take-.47,take+.49,()=>[607,189],.21);
    b.p(turn,'pointUp','wow');b.p(take+.15,'tense','worry');
    y.p(take+.28,'carry','worry',.65);note(329,121,'偷　梨',take-.27,GOLD,37);
  });
  words(3,3,'portrait',[3,'label','卷二 · 第一章'],[[3,'三句话'],'key','三句话'],[[3,'像是'],'quote','整卷的序言']);

  // 特别设计一。墨迹延长成少年的归路，悬笔时路和脚步一起停住。
  scene(4,5,'study',c=>{
    const {T,actor,back,tl,note,off}=c;
    c.floor(79,569);
    const a=study(c,205),start=T(4,'回忆'),pause=T(5,'停下来'),ask=T(5,'为什么');
    a.write(.44,1.4);
    const memory=group(back);
    draw(c,path(memory,'M330 281 C485 289 504 379 725 371 S832 271 730 259 Q577 236 711 159',GOLD,2.8),start,3.2);
    const boy=actor(846,151,{...young,appear:start+.74,f:-1,face:'worry',y:357});
    boy.w(start+1.18,661,Math.max(1,pause-start-1.3));
    boy.p(pause-.28,'tense','sad');boy.p(pause+.48,{head:19,lean:8});
    a.p.p(start+.94,{head:-4,lean:1,a1:54,e1:67},'worry',1.14);
    a.p.p(pause-.41,{a1:61,e1:61,head:7},'sad',.61);
    off(memory,ask-.55,.85);boy.fade(tl,ask-.6,0,.89);
    a.p.p(ask-.47,{head:-15,lean:-3,a1:52,e1:46},'look',.86);
    note(735,194,'我为什么要回忆？',ask-.38,light,35);
    c.sun(737,162,178,ask-.71,1.5,.24);
  });
  bg(5,'philosopher');
  words(6,6,'letter',[6,'label','卷二 · 第一章'],[6,'key','通读三句']);
  const source=[
    '我愿回忆我过去的污秽和我灵魂的纵情肉欲，并非因为我流连以往，而是为了爱你，我的天主。',
    '因为我喜欢你的爱，才这样做，怀着满腔辛酸，追溯我最险恶的经历，',
    '为了享受你的甘饴，这甘饴不是欺人的甘饴，而是幸福可靠的甘饴，',
    '为了请你收束这支离放失的我、因背弃了独一无二的你而散失于许多事物之中的我。',
    '我青年时一度狂热地渴求以地狱的快乐为满足，滋长着各式各样的黑暗恋爱；',
    '我的美丽凋谢了，我在你面前不过是腐臭，而我却沾沾自喜，并力求取悦于人。'
  ];
  book(7,7,'study','卷二第一章 · 第一句',source[0]);
  book(8,9,'hands','卷二第一章 · 第二句（上）',source[1]+source[2]);
  bg(9,'angelus');
  book(10,10,'avenue','卷二第一章 · 第二句（下）',source[3]);
  book(11,12,'v_youth','卷二第一章 · 第三句',source[4]+source[5]);
  bg(12,'narcissus');
  paired(13,15,'portrait','三句话，三个问题',
    [13,'第一句','为何回忆？',[13,'目的']],
    [14,'第二句','想得到什么？',[14,'心情']],
    [15,'第三句','当时的我？',[15,'那时']]);
  bg(15,'study');
  book(16,16,'letter','第一句 · 为了爱你',source[0]);
  words(17,18,'oldman',[17,'label','人怎样回忆自己的错事？'],[18,'key','一　流连'],[[18,'留恋'],'note','留恋那些往事']);
  scene(19,20,'tavern',c=>{
    const {actor,tl,back,T}=c;
    c.floor(111,902);
    const a=actor(290,271,{...adult,pose:'sit',face:'smile'}),b=actor(625,248,{f:-1,c:blue,pose:'sit'});
    chair(back,a,290,Y);chair(back,b,625,Y,-1);
    const tell=T(19,'年轻'),bright=T(19,'眉飞色舞'),bookshop=T(20,'书店'),read=T(20,'写得');
    a.p(.22,{lean:14,a1:59,e1:68},'smile');a.say(.84,1.68);
    b.p(tell-.4,{lean:9,head:3},'look');b.yes(tell+.28,1,8);
    a.gesture(tl,tell-.2,2.06,.71,1.12);a.say(tell+.54,1.89,'grin');
    a.p(bright-.44,{lean:-7,a1:137,e1:17,a2:113,e2:19,head:-14},'laugh',.72);
    b.p(bright+.24,{lean:-8,head:-5,a2:37,e2:93},'wow');
    a.p(T(19,'光荣')-.23,{head:-10,lean:-5,a1:57,e1:85,a2:23,e2:90},'grin');
    const shelf=group(back,758,157);
    for(let i=0;i<5;i++)path(shelf,'M'+(19*i)+' 2 v-'+(47+i%3*12),[wood,teal,copper][i%3],15);
    path(shelf,'M-22 12 H111',wood,6);c.on(shelf,bookshop);
    b.p(bookshop+.26,{head:16,lean:5,a1:49,e1:65,a2:52,e2:56},'neutral',.72);
    reader(c,b,bookshop+.46,1.08);a.p(bookshop+.1,{lean:8,a1:71,e1:12,head:4},'smile');
    c.note(784,238,'回忆录',bookshop+1.12,light,29);
    b.p(read-.27,{head:24,a1:53},'grin');b.yes(read+.27,1,5);
  });
  bg(20,'geographer');
  paired(21,21,'vanitas','同一段往事',[21,'表面','承认',[21,'承认']],[[21,'骨子里'],'骨子里','怀念',[21,'怀念']]);
  words(22,22,'portrait',[22,'label','奥古斯丁'],[[22,'我不是'],'quote','“并非因为我流连以往。”']);
  scene(23,23,'eternity',c=>{
    const {actor,T,tl}=c;c.floor(208,776);
    const p=actor(413,285,{face:'sad'});
    c.note(506,79,'二　自我折磨',.06,red,38);
    p.p(.34,'think','worry');p.p(T(23,'恨自己')-.74,'face','sad',.82);
    p.shakeBody(tl,T(23,'恨自己'),1.07,.38,2.5);
    p.p(T(23,'绝望')-.94,'hugKnees','tired',1.18,{lean:24,head:21});
  });
  scene(24,24,'melencolia',c=>{
    const {actor,T,note}=c;c.floor(128,878);
    const left=actor(333,249,{face:'sad',f:-1}),right=actor(681,249,{...adult,face:'worry'});
    left.p(.38,'bow','worry',.87);right.p(.77,'think','sad',.83);
    const one=T(24,'犹大'),two=T(24,'彼得');
    left.p(one-.61,'carry','sad');right.p(two-.82,'cross','neutral');
    note(313,93,'犹大',one-.48,light,35);note(692,93,'彼得',two-.48,light,35);
  });
  // 退回银钱后，只留下空座和钱袋，不直画人的死。
  scene(25,25,'money',c=>{
    const {actor,T,tl,svg,back}=c;c.floor(112,866);
    desk(back,431,726,293,Y);
    const p=actor(170,254,{pose:'carry',face:'sad'}),a=actor(730,260,{...adult,f:-1,pose:'cross',face:'frown'});
    const turn=T(25,'马太'),money=T(25,'三十'),give=T(25,'拿回来'),gone=T(25,'最后');
    p.p(.27,{head:22,lean:8,aw:.17},'worry');p.w(turn-.3,368,1.88);
    const bag=purseG(svg,0,0,1.24);c.on(bag,.05);
    c.follow(bag,u=>mix(wrist(p,1,0,7),[462,273],ease((u-give+.4)/.48)));
    p.p(money-.33,'give','worry',.59);c.touch(p,1,give-.71,give+.36,()=>[459,256]);
    a.p(give-.35,'tense','frown');a.turn(tl,give+.35,1,.47);
    p.p(gone-.48,'relax','sad');p.w(gone,158,1.79);p.fade(tl,gone+.28,0,1.23);
    a.fade(tl,gone+.26,0,.72);
  });
  together(25,'马太福音 27:3 · 节选','他就后悔，把那三十块钱拿回来。');
  scene(26,27,'dawn',c=>{
    const {actor,T,tl,back}=c;c.floor(155,824);
    const p=actor(635,260,{...adult,f:-1,pose:'cross',face:'frown'});
    p.p(.17,{head:-7});p.turn(tl,.74,1);
    const cry=T(26,'鸡叫了'),weep=T(26,'痛哭'),shore=T(27,'加利利'),ask=T(27,'你爱我');
    const g=group(back,218,255);
    for(let i=0;i<3;i++)draw(c,path(g,'M'+i*15+' '+(-13-i*11)+' q'+(11+i*10)+' '+(14+i*12)+' 0 '+(28+i*24),GOLD,2.8),cry+i*.15,.34);
    c.off(g,cry+1.34);p.turn(tl,cry+.15,-1);
    p.p(cry+.48,'tense','wow');p.p(weep-1.34,'face','sad',.61);
    p.p(weep-.59,'kneelPray','cry',.89,{lean:21});p.tears(tl,weep-.17,2.87);
    [0,1,2].forEach(i=>{
      const surf=path(back,'M110 '+(347+22*i)+' q65 -14 130 0 t130 0 t130 0 t130 0 t130 0 t130 0',blue,2);
      c.on(surf,shore-.98+i*.3,.7,.47);c.move(surf,shore-.6,2.03,{x:23-i*20,yoyo:true,repeat:1});
    });
    c.sun(281,247,212,shore-.71,2.37,.5);
    p.p(shore+.08,{head:4,lean:8},'worry',.84);
    p.p(ask-.8,{head:-15,lean:1,a1:69,e1:42,a2:47,e2:51},'look',.94);
    c.note(304,172,'你爱我吗？',ask-.43,light,43);
  });
  bg(27,'sea');
  words(28,28,'sunrise',[28,'line','两个人都难过，'],[[28,'结局'],'key','结局完全不一样。']);
  verse(29,30,'bible','哥林多后书 7:10','因为依着神的意思忧愁，','就生出没有后悔的懊悔来，以致得救；','但世俗的忧愁是叫人死。');
  words(31,31,'hands',[31,'label','第三种回忆'],[[31,'为了爱你'],'key','为了爱你，我的天主。']);
  question(32,32,'monk',[32,'回忆自己的污秽，'],[[32,'怎么会'],'怎么会是为了爱呢？']);

  // 同一个拉丁词，书脊左右两扇对开。页脚的一笔把认罪和称颂连在一起。
  scene(33,34,'study',c=>{
    const {T,svg,note}=c;
    const title=T(33,'忏悔录'),latin=T(33,'拉丁文'),left=T(34,'认罪'),right=T(34,'称颂');
    const front=group(svg,500,278);
    path(front,'M-94 -122 H94 V122 H-94 Z M-79 -122 V122',wood,3,'#2a3541');
    path(front,'M-62 -90 H70 V88 H-62 Z',GOLD,1.7);
    note(3,-7,'忏悔录',title-.55,light,32,front);
    c.off(front,latin-.76,.53);
    const book=group(svg,500,257);
    for(const f of [-1,1]){
      const wing=group(book);
      path(wing,'M0 -91 Q114 -130 246 -90 V121 Q131 80 0 121 Z',vellum,3,'#2c2b31');
      path(wing,'M9 -79 Q114 -114 233 -79 V104 Q134 70 9 105',wood,1.6);
      const st={p:.008},paint=()=>wing.setAttribute('transform','scale('+(f*st.p)+' 1)');
      paint();c.move(st,latin-.73,1.23,{p:1,onUpdate:paint});
      c.on(wing,latin-.71);
    }
    c.on(text(svg,500,91,'confessio',{s:47,c:GOLD,font:'Cormorant Garamond',ls:'.05em'}),latin-.41);
    note(375,229,'认　罪',left-.5,red,41);note(375,294,'承认自己的罪',left+.6,light,27);
    note(625,229,'称　颂',right-.5,GOLD,41);note(625,294,'承认神的好',right+.52,light,27);
    draw(c,path(svg,'M341 329 Q437 320 494 344 Q500 347 506 344 Q568 320 659 329',GOLD,2.6),right-.19,1.23);
  });
  bg(34,'letter');
  words(35,36,'bible',[35,'label','拉丁文《诗篇》'],[[35,'称谢'],'line','称谢耶和华'],[36,'quote','回忆自己的罪，'],[[36,'称颂神'],'key','为了称颂神。']);
  scene(37,37,'prodigal',c=>{
    const {actor,T,tl}=c;
    c.floor(93,912);
    const p=actor(351,265,{...adult,pose:'kneel1',face:'worry',f:-1});
    p.p(.18,{head:22,lean:23},'sad');
    const rescue=T(37,'救出来'),see=T(37,'那一位');
    c.sun(704,136,254,rescue-.85,1.86,.59);
    p.p(rescue-.64,'stand','look',.97);
    p.turn(tl,rescue+.43,1,.72);
    p.w(rescue+1.24,474,1.35);p.p(see-.24,'reachUp','smile',.95);
    seal(c,p,see+.25);p.p(c.end-1.12,'pray','content',.81,{head:-6});
  });
  scene(38,38,'david',c=>{
    const {p,write}=study(c,320);c.floor(162,788);
    c.note(691,103,'大卫',.2,light,34);
    p.p(.16,{lean:17,head:23,a1:49,e1:27},'sad');
    write(c.T(38,'写了')-.73,1.82);
  });
  verse(39,39,'bible','诗篇 51:4 · 节选','我向你犯罪，惟独得罪了你，','在你眼前行了这恶。');
  scene(40,41,'choir',c=>{
    const {actor,T,tl}=c;
    c.floor(117,900);
    const sing=T(40,'唱了');
    [243,404,579,758].forEach((x,i)=>{
      const p=actor(x,[206,238,251,218][i],{pose:'carry',face:'neutral',f:i>1?-1:1,beard:i===1,dress:i%2===0,c:[teal,light,blue,vellum][i]});
      reader(c,p,.19*i,.87);
      p.p(.21+i*.2,{head:14,a1:53,e1:54},'neutral');
      p.p(sing-1.03+.12*i,{head:-14,a1:59},'look',.82);
      p.say(sing-.16+.08*i,1.7,'content');p.p(T(41)+.3+.16*i,{head:11},'neutral',1.2);
    });
    c.note(500,80,'为什么不把这件事藏起来？',T(41)-.38,light,33);
  });
  scene(42,42,'david',c=>{
    const {actor,T,tl}=c;c.floor(127,876);
    const d=actor(345,266,{...adult,pose:'carry'}),visitor=actor(778,251,{f:-1,face:'sad',c:blue});
    const teach=T(42,'指教'),returnTo=T(42,'归顺');
    reader(c,d,.1,1.01);d.p(.25,{head:13,a1:48,e1:64},'neutral',.68);
    visitor.p(.4,{head:18,lean:7},'sad');visitor.w(1.14,574,2.34);
    d.p(teach-.91,'give','smile',.83,{a1:66,e1:28});
    d.say(teach-.12,1.21,'smile');
    visitor.p(teach-.23,'think','look',.74,{head:6});
    visitor.p(returnTo-1.4,'pray','content',.88,{head:12});
    d.p(returnTo-.74,'carry','content');c.sun(482,125,209,returnTo-1.64,1.65,.39);
  });
  together(42,'诗篇 51:13','我就把你的道指教有过犯的人，','罪人必归顺你。');
  scene(43,43,'paulprison',c=>{
    const {T,actor,svg}=c;
    c.floor(166,829);
    const p=actor(378,276,{...adult,pose:'carry'}),letter=hand(c,p,memo(svg,0,0,.82),.03,8,29,-6);
    p.p(.57,{head:17,lean:4,a1:56,e1:55},'neutral',.82);
    p.say(T(43,'提摩太'),1.56,'sad');
    p.p(T(43,'罪魁')-.93,{head:29,a1:28,e1:47,a2:13,e2:159},'sad',.87);
    c.note(727,247,'我是罪魁',T(43,'罪魁')-.67,vellum,37);
  });
  verse(44,45,'bible','提摩太前书 1:16','然而，我蒙了怜悯，','是因耶稣基督要在我这罪魁身上显明他一切的忍耐，','给后来信他得永生的人作榜样。');

  // 牛顿晚年：沿着记忆的书架逐页褪墨，只有两页落到桌上。
  scene(46,47,'oldman',c=>{
    const {T,back,actor,tl}=c;
    c.floor(98,919);
    const a=actor(286,253,{...adult,pose:'sit'}),b=actor(724,255,{...young,f:-1,pose:'sit'});
    chair(back,a,286,Y);chair(back,b,724,Y,-1);desk(back,355,654,302,Y);
    const lost=T(46,'记性'),said=T(47,'老朋友'),gone=T(47,'没有了'),two=T(47,'记得');
    const title=c.note(500,59,'约翰·牛顿　《奇异恩典》',0,light,28);
    for(let i=-3;i<=3;i++){
      const page=memo(back,0,0);
      const stay=i===-1||i===1;
      c.on(page,.17+i*.05+.49);
      if(!stay)c.off(page,lost+.79*(i+3),1.24);
      c.follow(page,t=>{
        const u=ease((t-(stay?two-1:lost+.79*(i+3)))/(stay?1.37:1.6));
        const [x,y]=mix([500+i*97,161],[500+i*(stay?58:119),stay?298:115],u);
        return [x,y-(stay?21:6)*Math.sin(Math.PI*u),i*u*(stay?3:11),.54+(stay?.31:0)*u];
      });
    }
    a.p(.56,{head:-14,a1:61,e1:48},'smile');a.p(lost-.26,{head:10,a1:25,e1:132},'worry');
    b.p(lost+.44,{lean:14,a1:42,e1:43},'look');
    a.p(said-.41,{head:-7,a1:58,e1:43,lean:5},'neutral');a.say(said+.75,1.98,'neutral');
    a.p(gone-.72,{head:13,a1:15,e1:30},'sad');b.yes(gone-.53,1,6);
    a.p(two-.61,{lean:17,head:8,a1:86,e1:-8},'smile',.82);b.p(two-.06,{head:13},'smile');
    c.off(title,gone+.17,.69);
  });
  bg(47,'anslo');
  words(48,48,'hands',[48,'label','约翰·牛顿的话 · 大意'],[48,'quote','我是一个大罪人，'],[[48,'耶稣基督'],'key','耶稣基督是一位大救主。']);
  scene(49,49,'study',c=>{
    const {T,actor,tl,note}=c;
    const sin=T(49,'自己的罪'),grace=T(49,'神的恩');
    const a=actor(500,224,{...adult,pose:'think',face:'neutral',look:0});c.floor(119,880);
    a.p(.66,'pray','content',1.06);
    note(500,87,'两件事，一起记得',T(49,'两件事')-.53,vellum,32);
    a.p(sin-1.22,'open','look',.96,{a1:81,a2:-81,e1:17,e2:-17});
    note(276,247,'自己的罪',sin-.37,red,34);a.p(sin-.12,{head:9},'worry');
    note(735,247,'神的恩',grace-.58,GOLD,35);c.sun(735,241,128,grace-.64,1,.38);
    a.p(grace-.58,{head:-11,a1:99},'smile',.74);
  });
  words(50,51,'portrait',[50,'label','第二句 · 第一层'],[[50,'喜欢你的爱'],'key','“因为我喜欢你的爱”'],[51,'note','留意，奥古斯丁说的是谁先爱。']);
  scene(52,53,'sunbeams',c=>{
    const {T,actor}=c;c.floor(167,845);
    const a=actor(395,278,{...adult,face:'sad',pose:'bow'});
    c.sun(659,115,225,T(52,'神的爱')-.67,1.78,.58);
    a.p(T(52,'神的爱')+.06,'stand','look',.84,{head:-19});
    seal(c,a,T(52,'回应')-.52,17);a.p(T(52,'回应')-.32,'reachUp','smile',.9);
    a.p(T(53,'我们爱')-.56,'pray','content',1.1,{head:7});
    a.yes(T(53,'先爱')-.15,1,8);
  });
  together(52,'约翰一书 4:19','我们爱，因为神先爱我们。');
  scene(54,55,'letter',c=>{
    const {T,actor,tl,svg}=c;
    c.floor(161,875);
    const a=actor(291,235,{...young,pose:'carry',face:'worry'}),b=actor(677,262,{...adult,f:-1,face:'neutral'});
    hand(c,a,memo(svg,0,0),0,9,31,-8);
    const open=T(54,'摊开'),who=T(55,'谁的面前');
    a.p(.6,{a1:15,e1:105,head:14},'sad');a.w(1.4,407,1.49);
    a.p(open-.42,'give','worry',.8);a.p(who+.1,{head:-9},'look');
    b.p(who-.53,'think','neutral');b.p(T(55,'爱不爱')-.5,'give','smile',.95);
    b.yes(c.end-.77,1,7);
  });

  // 花瓶顺着桌边转落，蓝色花纹在碎片间保留。孩子藏起的那一片最后亲手交回。
  scene(56,59,'dehooch',c=>{
    const {T,actor,child,back,tl,svg}=c;
    c.floor(74,947);
    const k=child(161,198,{face:'smile',hair:true}),mom=actor(867,268,{c:teal,dress:true,veil:true,f:-1,appear:T(57)+.2});
    desk(back,110,370,282,Y);
    const hit=T(56,'打碎')-.3,fall=.8,hide=T(57,'藏起来'),love=T(58,'爱他'),show=T(59,'妈妈说'),own=T(59,'我打碎的');
    const shapes=[
      'M-13 -77 H13 L9 -54 -5 -48 -12 -58Z',
      'M-12 -58 L-5 -48 9 -54 Q38 -33 19 -8 L3 -23 -11 -16 Q-35 -29 -12 -58 Z',
      'M-11 -16 L3 -23 19 -8 15 0 H-14 Z'
    ];
    const endPoints=[[491,409,78],[563,414,15],[436,415,-23]];
    k.w(.11,317,Math.max(.82,hit));k.p(hit-.43,'reach','neutral',.48);
    k.p(hit+.12,'tense','wow',.29,{lean:-9});k.p(hit+.7,{head:26,lean:11},'worry');
    const pick=T(57,'办法')-.47;
    const handover=own+.6;
    shapes.forEach((d,i)=>{
      const part=group(svg);path(part,d,blue,2.4,'#243b57');
      path(part,['M-10 -70 H11 M-9 -64 H10','M-17 -33 Q-9 -44 0 -30 Q10 -19 18 -31','M-12 -6 H11'][i],light,2.1);
      c.follow(part,t=>{
        const u=clamp((t-hit)/fall),v=clamp((t-hit-fall)/.6);
        const [x,y,r]=endPoints[i];
        let place=[367+75*u+(x-442)*ease(v),281+135*u*u+(y-416)*v-34*Math.sin(Math.PI*v),34*u+(r-34)*v];
        if(i===2){
          place=mix(place,[...wrist(k,1,-1,9),12],ease((t-pick)/.36));
          place=mix(place,[...wrist(mom,1,0,9),-8],ease((t-handover)/.35));
        }
        return place;
      });
    });
    mom.p(T(57,'打骂')-.28,'point','frown');mom.p(T(58)+.26,'relax','neutral');
    k.w(T(57)+.25,382,.9);k.p(pick-.88,'squat','worry',.69,{head:31,lean:37});
    c.touch(k,1,pick-.32,pick+.47,()=>[433,402]);
    k.p(hide-.28,'stand','sad',.82,{a1:-24,e1:0,head:12});
    k.p(love-.63,{head:-14},'look');mom.p(love-.8,'kneel1','smile',.82,{a1:64,e1:37});
    k.w(love+.25,709,2.19);k.p(show+.25,'give','sad',.71);
    k.say(show+.74,1.41,'sad');c.say(580,103,307,701,211,'是我打碎的。',show+.36);
    mom.p(own-.36,{a1:65,e1:28,head:10},'smile',.65);
    c.touch(mom,1,handover-.52,handover+.87,()=>[792,307]);
    c.touch(k,1,handover-.57,handover+.71,()=>[792,307]);
    mom.yes(own+.5,1,6);
  });
  bg(58,'cassatt');
  words(60,60,'study',[60,'quote','他敢写这本书，'],[[60,'神的爱'],'key','因为他已经被神的爱抓住了。']);
  scene(61,61,'money',c=>{
    const {actor,back,T}=c;
    c.floor(182,825);desk(back,357,717,289,Y);
    const z=actor(337,227,{c:ochre,face:'smile',pose:'carry'});
    c.on(purseG(back,661,261,1.5));c.note(688,126,'税吏长　撒该',T(61,'撒该')-.47,light,33);
    z.p(.14,{lean:15,head:21});z.p(T(61,'税吏长')-.22,'reach','neutral',.58,{head:19,lean:15});
    for(let i=0;i<5;i++)c.on(coinG(back,470+30*i,274,12),T(61,'讹诈')-.33+i*.17,.33);
    z.p(T(61,'发了财')-.39,'carry','grin',.69,{head:15});
  });
  scene(62,63,'avenue',c=>{
    const {actor,T,back}=c;c.floor(123,897);
    c.on(treeG(back,603,Y,344).g,.01);path(back,'M620 290 Q643 280 778 295',wood,8);
    const z=actor(680,207,{f:-1,face:'look',pose:'sit',c:ochre,y:343});
    z.p(.48,{head:29,lean:17},'neutral');z.p(T(62,'名字')-.74,{head:17,lean:7,a1:20,e1:124},'wow',.65);
    c.sun(334,218,201,T(62,'抬头')-.6,1.32,.5);
    z.p(T(62,'住在你家里')-.53,{a1:81,e1:19,head:13},'smile');z.yes(T(63)+.26,2,8);
    z.p(T(63,'先来了')-.81,{a1:32,e1:96,a2:37,e2:96,head:23},'content',.93);
  });
  together(62,'路加福音 19:5 · 节选','今天我必住在你家里。');
  scene(64,65,'gleaners',c=>{
    const {actor,T,tl,svg}=c;c.floor(103,889);
    const z=actor(290,239,{c:ochre,pose:'kneel1'}),r=actor(706,248,{f:-1,c:blue,face:'sad'});
    const give=T(64,'一半'),poor=T(64,'穷人'),four=T(65,'四倍');
    z.p(T(64,'站起来')-.36,'carry','smile',.75);
    z.w(give-1.44,424,1.18);
    r.w(give-.96,605,1.04);
    const bag=purseG(svg,0,0,1.17);c.on(bag,.18);
    const target=()=>[517,255];c.touch(r,1,poor-.74,poor+.82,target);c.touch(z,1,poor-.86,poor+.68,target);
    z.p(give-.23,'give','smile',.79);r.p(poor-.71,'carry','look');
    c.follow(bag,t=>mix(wrist(z,1,0,19),wrist(r,1,0,19),ease((t-poor)/.31)));
    r.p(poor+.67,{head:14,lean:8,a1:24,e1:74},'smile');
    z.p(T(65)+.16,'pointUp','neutral');z.say(T(65)+.68,1.1,'smile');
    for(let i=0;i<4;i++)c.on(coinG(c.back,410+i*60,94,18),four-.99+.21*i,.32);
  });
  words(66,66,'sunbeams',[66,'line','先被爱，'],[[66,'然后'],'key','然后才敢认罪。']);
  book(67,67,'philosopher','第二句 · 满腔辛酸','怀着满腔辛酸，追溯我最险恶的经历。');
  words(68,68,'eternity',[68,'label','认罪的心情'],[[68,'轻松'],'line','不是轻松，'],[[68,'满腔'],'warm','是满腔辛酸。']);
  scene(69,71,'doctor',c=>{
    const {T,actor,tl,back,svg}=c;
    c.floor(118,875);
    const patient=actor(369,256,{...young,pose:'sit',face:'worry'}),doc=actor(638,265,{...adult,f:-1});
    chair(back,patient,369,Y);desk(back,435,580,306,Y);
    const treat=T(69,'伤口'),clean=T(69,'清创'),swab=T(70,'一点一点'),hurt=T(71),heal=T(71,'长不好');
    patient.p(.58,{lean:13,head:19,a1:71,e1:6},'sad',.97);
    c.touch(patient,1,treat-.85,c.end,()=>[474,294]);
    const wrap=group(svg,458,293,-9);
    path(wrap,'M-16 -8 H15 V10 H-16Z M-6 -8 V9 M4 -8 V9',light,2.4,'#8b8683');c.on(wrap,treat-.35);
    doc.p(treat-.63,'think','neutral',.63,{head:15});doc.say(T(69,'医生')+.34,1.71,'neutral');
    doc.w(clean-1.09,565,.88);doc.p(clean-.17,'kneel1','neutral',.83,{lean:24,head:4});
    const cotton=hand(c,doc,oval(svg,0,0,12,8,light,2,light),clean+.38,-4,8);
    c.touch(doc,1,clean+.52,hurt+.61,t=>[462+8*Math.sin(7*t),274+3*Math.cos(7*t)]);
    patient.p(swab-.5,{head:6,lean:7},'worry');patient.shakeBody(tl,swab+.44,.8,.3,2.78);
    patient.p(hurt-.56,{head:-18,a2:31,e2:117},'sad');c.off(cotton,hurt+.32);
    doc.p(hurt+.49,{a1:27,e1:58,head:-5,lean:8},'smile');doc.yes(hurt+1.39);
    patient.p(heal-1.23,{head:12,lean:9,a2:22,e2:11},'neutral');patient.yes(heal-.45,1,6);
  });
  verse(72,72,'david','诗篇 32:3','我闭口不认罪的时候，','因终日唉哼而骨头枯干。');
  verse(73,74,'bible','诗篇 32:5','我向你陈明我的罪，不隐瞒我的恶。','我说，我要向耶和华承认我的过犯，','你就赦免我的罪恶。');
  scene(75,76,'hands',c=>{
    const {T,actor}=c;c.floor(159,840);
    const p=actor(440,289,{...adult,pose:'kneel',face:'sad'});
    p.p(.12,'kneelPray','worry',.87,{lean:24,head:22});
    p.p(T(76)-.5,{lean:4,head:-9,a1:63,e1:39,a2:47,e2:64},'sad',.93);p.say(T(76)+.24,1.63,'sad');
    const grace=T(76,'赦免');c.sun(653,155,258,grace-2.39,2.15,.59);
    p.p(grace-2.02,'kneelUp','look',1.24);p.p(grace-.54,'kneelPray','content',1.12,{head:3});
  });

  // 第二句第三层。葡萄汁与蜂蜜的器皿配色不同，人物选择时仍用原先那两只杯子。
  function cup(g,x,y,col,liquid){
    const a=group(g,x,y);
    path(a,'M-27 -61 Q-20 -21 -6 -21 L-4 -6 L-20 -1 H20 L4 -6 L6 -21 Q20 -21 27 -61 Z',col,2.7,rgba(col,.1));
    path(a,'M-21 -51 Q0 -57 21 -51 Q15 -24 0 -24 Q-15 -24 -21 -51',liquid,1.2,rgba(liquid,.69));
    oval(a,0,-61,27,5,col,1.7);
    return a;
  }
  function cells(g,x,y,r){
    const comb=group(g,x,y);
    for(const [j,k] of [[0,0],[1,0],[-1,0],[.5,1],[-.5,1],[.5,-1],[-.5,-1]]){
      const pts=Array.from({length:6},(_,i)=>[r*(Math.sqrt(3)*j+Math.sin(i*Math.PI/3)),r*(1.5*k+Math.cos(i*Math.PI/3))]);
      path(comb,'M'+pts.join(' L')+'Z',GOLD,2.2,rgba(GOLD,k===1?.43:.14));
    }
    return comb;
  }
  book(77,77,'study','第二句 · 幸福可靠的甘饴',source[2].replace(/，$/,'。'));
  words(78,78,'zurbaran',[78,'label','两种甜'],[[78,'欺人的'],'warm','欺人的甘饴'],[[78,'幸福可靠'],'key','幸福可靠的甘饴']);
  scene(79,80,'brioche',c=>{
    const {T,actor,svg}=c;c.floor(208,772);
    const p=actor(418,268,{...young,face:'smile',pose:'carry'});
    hand(c,p,cup(svg,0,0,blue,copper),0,4,18);
    p.p(.4,{a1:64,e1:57,head:4},'look');p.p(1.39,{a1:32,e1:127,head:-1},'content');
    p.p(T(80)-.31,{a1:39,e1:42,head:17},'worry',.83);
    c.note(747,221,'骗人的甜',T(80,'骗人的')-.45,red,39);
    p.p(T(80,'真事')-1.28,{lean:-4,a1:71,e1:22,head:4},'neutral',.85);
  });
  // 一滴糖浆放大后分出铅灰色的内层，投回原先的杯子，甜和毒留在同一滴里。
  scene(81,83,'rome',c=>{
    const {T,actor,svg,back,tl}=c;c.floor(93,901);
    const pan=group(back,412,336),cook=actor(230,254,{c:light,pose:'carry',face:'neutral'});
    path(pan,'M-82 -15 Q-72 58 -28 60 H32 Q72 52 82 -15 M-82 -14 q-38 -15 -29 8 h29 M82 -14 q38 -15 29 8 H82',blue,4,'#303c47');
    oval(pan,0,-16,81,13,blue,2.8,'#8c463c');
    for(let i=0;i<5;i++)dot(pan,-47+23*i,-15+i%2*4,5,GOLD);
    path(pan,'M-66 61 H66 M-62 62 L-71 84 M62 62 L71 84',wood,4);
    const spoon=hand(c,cook,path(svg,'M-21 -28 L43 50 Q52 69 63 59 Q69 50 43 50',wood,5,'#956844'),.1);
    const boil=T(81,'葡萄汁'),sweet=T(81,'特别甜'),lead=T(82,'铅溶'),poison=T(83,'慢性'),yes=T(83,'真的甜');
    cook.p(.53,{head:16,lean:14,a1:67,e1:37},'neutral');
    c.touch(cook,1,.82,sweet+.31,t=>[317+15*Math.cos(3.3*t),262+7*Math.sin(3.3*t)]);
    cook.p(sweet-.24,'reach','smile',.89,{a1:102,e1:5});cook.yes(sweet+.8);
    for(let i=0;i<3;i++){
      const vap=path(pan,'M'+(-33+35*i)+' -40 q12 -14 0 -27 t4 -30',vellum,1.8);
      c.on(vap,boil+i*.38,.96,.52);c.move(vap,boil+.3,1.41,{x:5,y:-15,yoyo:true,repeat:9});
    }
    const goblet=cup(back,740,Y,blue,copper);
    c.on(goblet,sweet-.37);
    const drop=group(svg);
    path(drop,'M0 -79 C-7 -48 -54 -8 -50 20 A51 51 0 1 0 50 20 C53 -11 8 -54 0 -79Z',GOLD,3,'#a75e43');
    path(drop,'M-32 23 Q-35 5 -20 -10',vellum,5);
    c.on(drop,sweet+.27);
    const metal=group(drop);
    for(let i=0;i<11;i++)dot(metal,-24+(i%4)*16,9+Math.floor(i/4)*18+(i%2)*4,4+i%3,blue);
    c.on(metal,lead-.67,1.13);
    c.follow(drop,t=>{
      const u=ease((t-sweet-.28)/2.18),v=ease((t-yes-.56)/1.44);
      const [sx,sy]=wrist(cook,1,54,58);
      return [sx+(740-sx)*u,sy*(1-u)+176*u+196*v-101*Math.sin(Math.PI*u),0,.1+.9*u-.93*v];
    });
    c.off(drop,yes+1.88,.32);c.off(spoon,lead-.46);
    cook.p(lead-.14,'think','worry');cook.p(poison-.3,'tense','sad');
    const label=c.note(740,63,'铅',lead-.33,blue,39);c.off(label,yes-.1);
    c.note(667,204,'甜',yes+.9,vellum,38);c.note(811,204,'毒',T(83,'真的毒')-.57,red,38);
    cook.p(yes+.97,'point','worry',.86,{a1:85});
  });
  bg(82,'zurbaran');
  verse(84,84,'moses','希伯来书 11:25','他宁可和神的百姓同受苦害，','也不愿暂时享受罪中之乐。');
  words(85,85,'dawn',[85,'line','罪中之乐是暂时的。'],[[85,'神的甜'],'key','神的甜是另一种甜。']);
  verse(86,86,'bible','诗篇 34:8','你们要尝尝主恩的滋味，便知道他是美善；','投靠他的人有福了！');
  // 蜂蜜落在书脊，光由书的中线沿着两边的字迹流开。
  scene(87,87,'sunbeams',c=>{
    const {back,T}=c;
    const honey=T(87,'甘甜'),drop=T(87,'下滴');
    const comb=cells(back,500,103,28);c.on(comb,.09,.97);
    const bible=openBookG(c.svg,500,350,4.77);c.on(bible,.2);
    const bead=group(c.svg);
    path(bead,'M0 -25 Q-25 5 0 13 Q25 5 0 -25Z',GOLD,2.1,'#d08c35');dot(bead,-4,0,3,light);
    c.follow(bead,t=>{
      const u=clamp((t-drop+.25)/.48);
      return [500,173+142*u*u,0,.13+.85*ease((t-honey+.52)/1.7)];
    });
    c.on(bead,honey-.53);c.off(bead,drop+.25,.28);
    for(const f of [-1,1]){
      const g=group(c.svg,500,315);g.setAttribute('transform','translate(500 315) scale('+f+' 1)');
      for(let j=0;j<3;j++)draw(c,path(g,'M19 '+(j*24)+' q68 -19 139 -5',GOLD,3.2),drop+.2+.11*j,.76);
    }
    c.sun(500,311,201,drop+.1,1.15,.55);
  });
  together(87,'诗篇 19:10 · 节选','比蜜甘甜，且比蜂房下滴的蜜甘甜。');
  scene(88,88,'zurbaran',c=>{
    const {T,actor,back,tl}=c;c.floor(197,829);
    const a=actor(510,259,{...adult,face:'neutral',pose:'think',f:-1});
    desk(back,291,458,299,Y);desk(back,580,741,299,Y);
    cup(back,414,297,blue,copper);cup(back,611,297,light,GOLD);
    const compare=T(88,'比一比'),choose=T(88,'要选');
    a.p(.41,{head:19,lean:11},'worry');a.p(1.57,'reach','worry',.69,{head:15,a1:70});
    c.touch(a,1,1.95,compare-.37,()=>[421,273]);
    a.p(compare-.47,'think','neutral',.62);a.turn(tl,compare+.28,1,.6);
    a.p(choose-.63,'give','smile',.76,{head:9});c.touch(a,1,choose-.36,c.end,()=>[609,277]);
    c.sun(617,246,127,choose-.4,1.24,.33);
  });
  book(89,89,'study','第二句 · 收束',source[3]);
  // 一把卷二的钥匙。齿纹由散开的短线组成，合拢成形后又循原来的方向散失。
  scene(90,91,'letter',c=>{
    const {T,back,actor}=c;c.floor(88,445);
    const p=actor(229,236,{...adult,face:'neutral',pose:'think'});
    const key=T(90,'钥匙'),gather=T(91,'聚拢'),breakup=T(91,'支离破碎');
    const bow=group(back,503,227);
    oval(bow,0,0,46,46,GOLD,5);oval(bow,0,0,32,32,GOLD,2);
    for(let i=0;i<4;i++)dot(bow,39*Math.sin(Math.PI*i/2),39*Math.cos(Math.PI*i/2),4,light);
    c.on(bow,key-.92);
    const pieces=['M549 222 H643 M549 232 H643','M643 222 H764 M643 232 H764','M764 222 H801 V232 H764','M711 235 V270 H730 V249 H752 V264 H776 V235'];
    pieces.forEach((d,i)=>{
      const e=path(back,d,GOLD,5);c.on(e,key-.84+i*.13);
      c.follow(e,t=>{
        const q=1-ease((t-gather+1.47-i*.12)/1.44)+ease((t-breakup+.32-i*.16)/1.26);
        return [(i-1.83)*33*q,(i%2?82:-76)*q];
      });
    });
    p.p(key-.85,'point','look');p.w(key+.16,319,1.2);
    p.p(gather-1.63,'open','look',.56);p.p(gather-1.03,'carry','smile',.95);
    c.spark(642,227,gather+.36,24);
    p.p(breakup-.71,'reach','worry');p.p(breakup+.67,'relax','sad',1.12);
    const label=c.note(658,81,'收　束',T(91)-.34,GOLD,39);
    c.off(label,T(91,'支离放失')-.44);
    c.note(658,81,'支离放失',T(91,'支离放失')-.18,light,39);
  });
  words(92,93,'wanderer',[92,'label','离开独一无二的你'],[[92,'结果'],'quote','我就散失于许多事物之中。'],[93,'key','离开了“一”，就散成了“多”。']);

  function phone(g,k=1){
    const e=group(g,0,0,0,k);
    mk('rect',{x:-20,y:-34,rx:6,width:40,height:68,fill:'#203348',stroke:blue,'stroke-width':2.6},e);
    path(e,'M-5 -27 H5 M-5 28 H5',light,2);dot(e,0,2,8,blue);return e;
  }
  scene(94,96,'bedroom',c=>{
    const {T,actor,back,tl,svg}=c;c.floor(141,886);
    const p=actor(391,249,{...young,pose:'sit',face:'sleep'});
    chair(back,p,391,Y);desk(back,461,715,293,Y);
    const awake=T(95,'醒来'),take=T(95,'摸手机'),evening=T(96,'一天下来');
    p.p(.02,{lean:18,head:21});p.p(awake-.63,{lean:-4,head:-11,a1:146,e1:34},'yawn',.77);
    const ph=phone(svg);
    c.follow(ph,t=>[...mix([473,284],wrist(p,1,5,-9),ease((t-take)/.45)),90-96*ease((t-take)/.6)]);
    p.p(take-.4,{lean:11,head:12,a1:61,e1:65},'look',.6);
    c.touch(p,1,take-.37,take+.48,()=>[473,284]);
    const messages=['消息','视频','新闻'];
    messages.forEach((word,i)=>{
      const u=T(95,word);
      const text=c.say(692,132,171,537,235,word,u-.47,blue);
      c.off(text,u+1.12,.38);
      c.touch(p,2,u-.26,u+.58,()=>wrist(p,1,8,-7),.22);
      p.p(u-.19,{head:19+i*3,a1:46+(i%2)*8},i===1?'smile':'neutral',.45);
    });
    p.p(evening+.73,{head:23,a1:23,e1:51,lean:15},'tired',.94);
    p.p(T(96,'什么都没做')-.67,{head:-6,lean:1,a2:17,e2:97},'worry',.93);
    c.sun(690,147,116,evening+.61,1.8,.18);
  });
  bg(96,'starry');
  // 碎镜先合后裂，每片各留一个倒影。场景在各片尚未掉出画框时结束。
  scene(97,97,'narcissus',c=>{
    const {T,svg}=c;
    const crack=T(97,'打碎了'),reflect=T(97,'照着');
    const shards=[
      ['M-147 -129 H17 L-14 -50 13 -7 -147 41 Z',-90,-53,-13],
      ['M17 -129 H147 V21 L13 -7 -14 -50Z',85,-61,14],
      ['M147 21 V129 H-9 L-36 57 13 -7 Z',77,78,13],
      ['M-147 41 L13 -7 -36 57 -9 129 H-147 Z',-84,66,-12]
    ];
    shards.forEach(([d,x,y,r],i)=>{
      const g=group(svg);path(g,d,blue,2.4,'#273e53');
      const icon=group(g,[-81,77,62,-87][i],[-45,-60,70,77][i]);
      if(i===0)phone(icon,.81);
      if(i===1)c.on(coinG(icon,0,0,25),reflect-.8);
      if(i===2)c.on(openBookG(icon,0,0,1.12),reflect-.65);
      if(i===3)c.on(heartG(icon,0,0,22,{c:red}),reflect-.44);
      c.on(icon,reflect-.68+i*.13,.61);
      c.follow(g,t=>{
        const u=ease((t-crack+.04-i*.09)/1.17);
        return [500+x*u,226+y*u,r*u];
      });
    });
    c.spark(513,219,crack-.16,32,light);
  });
  words(98,99,'geographer',[98,'label','2009　·　斯坦福大学'],[99,'quote','越习惯同时做好多事情，'],[[99,'越难'],'key','越难把注意力收回来。'],[[99,'越容易'],'note','越容易被不相干的东西分心。']);
  words(100,102,'philosopher',[100,'label','帕斯卡尔的话 · 大意'],[101,'quote','人的一切不幸，都来自一件事，'],[102,'line','不会安安静静地待在自己的房间里。']);
  scene(103,104,'sunbeams',c=>{
    const {actor,T,tl}=c;
    c.floor(132,862);window31(c,667,217,.1);
    const p=actor(393,255,{...young,pose:'sit',face:'neutral'});
    chair(c.back,p,393,Y);
    p.p(.31,{head:17,lean:7},'worry',.93);
    p.p(T(103,'面对自己')-.35,{lean:14,a1:28,e1:137},'sad');
    p.p(T(103,'面对神')-.33,{head:-24,lean:0,a1:45,e1:60},'look');
    const busy=T(104,'许多'),lost=T(104,'越填');
    p.turn(tl,busy-.72,-1,.5);p.p(busy-.14,'stand','worry',.72);
    Array.from({length:4},(_,i)=>{
      const item=memo(c.svg,0,0,.61);c.on(item,busy+i*.37,.34);
      c.follow(item,t=>{
        const u=ease((t-lost+.19-i*.19)/1.38);
        return [...wrist(p,1,(i-1)*9+(i-1.45)*125*u,-19+6*i-(81+i%2*81)*Math.sin(u*Math.PI*.65)),(i-1)*9+(i-1.4)*26*u,.6];
      });return item;
    });
    p.p(busy+.49,'carry','worry');p.w(lost-.21,564,1.52);p.p(lost+.67,'shrug','wow');
  });
  verse(105,106,'grace','路加福音 10:41–42 · 节选','马大！马大！你为许多的事思虑烦扰，','但是不可少的只有一件；','马利亚已经选择那上好的福分，','是不能夺去的。');
  scene(107,107,'david',c=>{
    const {T,actor}=c;c.floor(179,788);
    const d=actor(422,289,{...adult,pose:'bow',face:'neutral'});
    const pray=T(107,'求你'),revere=T(107,'敬畏');
    d.p(.32,'pray','neutral',.78);d.p(pray-1.48,'kneelPray','content',1.04);
    c.sun(629,181,222,pray-.74,1.82,.48);
    d.p(pray-.27,{head:-15,lean:2,a1:71,e1:56,a2:60,e2:67},'look',.78);
    d.p(revere-.48,'kneelPray','content',.85,{head:9});
  });
  together(107,'诗篇 86:11 · 节选','求你使我专心敬畏你的名！');
  words(108,108,'hands',[108,'label','专心'],[[108,'合在一起'],'key','一颗合在一起的心'],[[108,'不再分成'],'line','不再分成好多块。']);
  scene(109,110,'prodigal',c=>{
    const {T,actor,tl}=c;c.floor(94,375);
    const a=actor(228,255,{...adult,pose:'think',face:'worry'});
    const tidy=T(109,'收拾好'),please=T(109,'请你收束'),join=T(110,'只有');
    mended(c,656,239,null,join-.68);
    a.p(tidy-1.34,'give','worry',.7);a.w(tidy-.54,305,1.12);
    a.p(please-.83,'pray','sad',.86);a.p(T(110)-.54,'kneelPray','neutral',1.07);
    a.p(join+.08,'kneelUp','look',1.12,{a1:84,a2:92,e1:24,e2:32});
    a.p(T(110,'聚拢')-1.2,'kneelPray','content',.96,{head:-5});
    c.note(655,80,'请你收束',please-.39,GOLD,41);
  });

  // 第三句。取景不显示诱惑的对象，跟随少年的脚步去看路的终点。
  book(111,112,'v_youth','第三句 · 地狱的快乐','我青年时一度狂热地渴求以地狱的快乐为满足。');
  question(113,113,'monk',[113,'“地狱的快乐”'],[[113,'很刺耳'],'快乐，怎么会是地狱的呢？']);
  verse(114,114,'bible','箴言 7:27','她的家是在阴间之路，','下到死亡之宫。');
  verse(115,115,'abbey','箴言 9:18','人却不知有阴魂在她那里；','她的客在阴间的深处。');
  scene(116,117,'avenue',c=>{
    const {actor,T,back,tl}=c;
    const joy=T(116,'快乐'),death=T(116,'死亡'),walk=T(117),ahead=T(117,'看不见');
    const p=actor(99,199,{...young,face:'smile'});
    path(back,'M48 420 H713 L676 442 L690 461 L623 482',wood,4);
    const rest=path(back,'M713 420 H962 M773 421 L867 366',wood,3);
    c.off(rest,death-.94,.87);
    const marker=group(back,879,420);
    path(marker,'M-47 0 L-38 -110 Q0 -149 38 -110 L47 0Z',blue,2.8,'#2c3640');
    path(marker,'M0 -84 V-36 M-16 -68 H16',blue,3.7);
    c.on(marker,death-.75,.89);
    for(let j=0;j<8;j++){
      const x=132+76*j;
      const g=group(back,x,417);
      path(g,'M-29 -2 H31 L21 8 H-40Z',GOLD,2.1,rgba(GOLD,.25));
      const bloom=group(g);
      for(let i=0;i<5;i++){
        const ray=group(bloom,0,-12,i*72,.31);
        path(ray,'M0 0 Q-35 -47 0 -49 Q35 -47 0 0Z',GOLD,2,rgba(GOLD,.58));
      }
      c.on(bloom,joy-1.06+j*.16,.56);
      const t=walk+.4*j-1.9;
      c.move(bloom,t,.94,{y:23,opacity:0,rotation:72});
      c.move(g,t+.45,1.12,{opacity:.12,y:17});
    }
    p.p(.25,{head:22},'happy');p.w(.51,330,3.31);
    p.p(death-.76,{lean:11,head:13},'smile');
    p.w(walk-.48,648,4.86);p.p(ahead-.57,{head:27,lean:4},'neutral');
    c.note(870,232,'尽头',death-.35,blue,31);
    c.note(570,111,'只看见脚下',T(117,'脚下')-.64,vellum,32);
  });
  bg(117,'wanderer');
  // 苗从胸前抽出。在光扫过的地方，叶片卷下，少年退到没有光的角落。
  scene(118,121,'abbey',c=>{
    const {actor,T,tl,back,svg}=c;c.floor(118,897);
    const p=actor(478,251,{...young,pose:'carry',face:'neutral'});
    const dark=T(118,'黑暗'),weeds=T(119,'野草'),spread=T(119,'到处'),why=T(120,'为什么'),avoid=T(121,'怕光');
    const root=seal(c,p,dark-.74,20);
    p.p(.73,{head:24,a1:41,e1:81},'smile');p.p(dark+.56,'think','neutral');
    const row=group(back,484,266);
    for(let k=0;k<6;k++){
      const i=Math.floor(k/2),f=k%2===0?1:-1;
      const branch=group(row,0,0);branch.setAttribute('transform','scale('+f+' 1)');
      const d=['M0 0 C86 70 142 7 186 80 S251 153 314 131',
               'M0 0 Q71 -72 148 -5 T309 -54',
               'M0 0 C124 -70 76 -183 256 -166'][i];
      const main=path(branch,d,'#adc899',3.4);
      const t=dark+.31+k*.71,length=main.getTotalLength();
      draw(c,main,t,3.31);
      for(let j=1;j<=5;j++){
        const point=main.getPointAtLength(j*length/6);
        const e=sprig(branch,point.x,point.y,j%2===0?42:132,.78+i*.14,k%3===0?ochre:teal);
        c.on(e,t+.51*j,.59);
        c.off(e,avoid-.34+f*.4+point.x*.002,.45);
      }
    }
    p.p(weeds-.51,'give','look',.86);p.p(spread-.73,'open','wow',.87);
    p.turn(tl,spread+.42,-1);p.turn(tl,T(120)+.34,1);p.p(T(120,'心里')-.6,'cross','worry');
    p.p(why-.61,'tense','sad',.79,{head:11});
    const shaft=path(back,'M59 -12 H197 L694 425 H319Z',GOLD,.6,rgba(GOLD,.15));
    c.on(shaft,avoid-.97,.76);c.move(shaft,avoid-.97,2.18,{x:219});
    c.sun(362,72,201,avoid-.88,1.18,.47);c.off(row,avoid+.34,1.1);
    p.p(avoid-.53,'face','worry');p.w(avoid+.03,793,1.67);p.p(avoid+1.63,'hugKnees','sad',.71);
    c.off(root,avoid+.21);
  });
  bg(119,'fankuan');bg(121,'sunbeams');
  verse(122,123,'bible','约翰福音 3:19','光来到世间，世人因自己的行为是恶的，','不爱光，倒爱黑暗，','定他们的罪就是在此。');
  scene(124,126,'bedroom',c=>{
    const {actor,T,tl,back,svg}=c;c.floor(190,826);
    const p=actor(495,223,{...young,face:'neutral',f:-1});
    const close=T(124,'关上'),phoneT=T(124,'手机'),fast=T(126,'更快');
    path(back,'M210 418 V123 H422 V418 Z',wood,3.3,'#685a43');
    const panel=group(back,210,123);
    path(panel,'M0 0 H209 V295 H0Z M20 17 H187 V136 H20Z M20 155 H187 V272 H20Z',wood,2.6,'#232631');
    dot(panel,180,152,8,GOLD);
    const slide=t=>{const f=.52+.48*ease((t-close+.64)/1.22);return 210+180*f;};
    const hinge={progress:.52},door=()=>panel.setAttribute('transform','translate(210 123) scale('+hinge.progress+' 1)');
    door();c.move(hinge,close-.64,1.22,{progress:1,onUpdate:door});
    p.p(close-1.01,'reach','neutral');p.w(close-1.22,379,1.01);
    c.touch(p,1,close-.86,close+.64,t=>[slide(t),275]);
    p.turn(tl,close+.64,1,.49);p.w(close+.96,606,1.91);
    p.p(phoneT-.21,'carry','neutral',.62,{head:16,aw:.05});
    hand(c,p,phone(svg),phoneT-.09,3,-9,-5);
    const glow1=c.follow(group(svg),()=>wrist(p,1,0,-19));
    c.on(glow(glow1,0,0,95,{a:.52,c0:blue,c1:blue}),phoneT+.21);
    for(let t=T(125)+.9;t<c.end-1;t+=1.19)c.touch(p,2,t,t+.64,()=>wrist(p,1,3,-10),.21);
    p.p(T(125,'奥古斯丁')-.36,{head:22,a1:49,e1:64},'look');
    p.p(T(126)-.24,{lean:8,head:26},'tired');p.p(fast-.95,{head:17,lean:17,a1:39},'worry',1.08);
  });
  book(127,127,'portrait','第三句 · 凋谢','我的美丽凋谢了，我在你面前不过是腐臭。');
  words(128,129,'sierra',[128,'line','人本来是美的。'],[[128,'照着'],'quote','神照着自己的形象造人。'],[[129,'甚好'],'key','都甚好'],[[129,'可是'],'warm','罪让这份美凋谢。']);
  scene(130,131,'butterfly',c=>{
    const {T,svg}=c;
    const bloom=T(130,'美容'),wither=T(131),drop=T(131,'凋残');
    c.floor(206,812);
    for(let j=-2;j<=2;j++){
      const x=500+j*94,h=220-33*Math.abs(j);
      const g=group(svg,x,Y);
      const stem=path(g,'M0 0 Q33 -94 0 -'+h,teal,3);
      draw(c,stem,.1+Math.abs(j)*.27,1.49);
      for(let f of [-1,1]){
        const e=sprig(g,15,-47-(f+1)*22,58*f,1.27,teal);
        c.on(e,.7+Math.abs(j)*.17,.63);
        c.move(e,wither+.13*Math.abs(j),1.22,{opacity:.34});
      }
      const flower=group(g,0,-h);
      c.on(flower,bloom-1.2+Math.abs(j)*.26,.87);
      dot(flower,0,0,9,GOLD);
      const petals=j===0?10:7;
      for(let i=0;i<petals;i++){
        const piece=group(flower);
        path(piece,'M0 -5 Q-18 -31 0 -39 Q18 -31 0 -5Z',vellum,1.8,rgba(j===0?red:light,.51));
        const a=i*360/petals,s=j===0?1:.64;
        c.follow(piece,t=>{
          const u=clamp((t-drop+1.01-.14*Math.abs(j)-.034*i)/1.19);
          return [(18*Math.sin(i*2.9)+36)*Math.sin(u*Math.PI*.7)+24*u*u,
            (h-13)*u*u, a+121*u, s*(1-.42*u)];
        });
      }
      c.move(stem,wither+.12*Math.abs(j),.83,{attr:{stroke:wood}});
      c.move(g,wither+.06,1.39,{rotation:6,svgOrigin:x+' '+Y});
    }
  });
  together(130,'以赛亚书 40:6–7 · 节选','凡有血气的尽都如草；他的美容像野地的花。','草必枯干，花必凋残。');

  function cave(c){
    const g=group(c.back);
    path(g,'M96 419 Q147 357 164 230 Q211 83 349 100 Q491 112 529 256 Q561 366 641 419',wood,4,'#342f34');
    path(g,'M222 418 V275 A113 113 0 0 1 448 275 V418Z',wood,3,'#12181f');
    path(g,'M147 394 L188 365 L175 330 M489 213 L466 240 L491 272 L486 337 M236 149 L293 132 L332 147',wood,2);
    return g;
  }
  function stone(c,x){
    const g=group(c.back,x,294);
    oval(g,0,0,125,125,wood,4,'#3d4148');oval(g,0,0,105,105,wood,2.4);
    path(g,'M-81 16 Q-95 -40 -31 -82 M77 40 Q63 76 25 83',ochre,4);return g;
  }
  scene(132,133,'abbey',c=>{
    const {T,actor}=c;c.floor(79,899);
    cave(c);const g=stone(c,339);
    const p=actor(798,221,{c:vellum,f:-1,face:'sad'});
    const arrive=T(132,'第十一章'),death=T(133),move=T(133,'挪开');
    p.w(1.09,569,Math.max(1.45,arrive-1));p.p(death-.61,'pray','sad');
    p.p(move-2.03,'give','worry',.69,{lean:16});p.w(move-1.21,472,1.36);
    const stoneX=t=>339-97*ease((t-move+1.21)/1.36);
    c.follow(g,t=>[stoneX(t),294,(stoneX(t)-339)*.458]);
    for(let i of [1,2])c.touch(p,i,move-1.5,c.end, t=>[stoneX(t)+118,274+17*i]);
  });
  verse(134,134,'bible','约翰福音 11:39 · 马大的话','主啊，他现在必是臭了，','因为他死了已经四天了。');
  // 石头滚过，洞口只剩遮光的轮廓；呼声到达时，晨光先穿过空门，脚步再越过门槛。
  scene(135,136,'easter',c=>{
    const {T,actor,tl,back,svg}=c;
    c.floor(84,930);cave(c);const rock=stone(c,242);
    c.follow(rock,t=>[242-143*ease(t/2.29),294,-44-66.39*ease(t/2.29)]);
    const call=T(136,'拉撒路'),out=T(136,'出来'),walk=T(136,'走出来');
    const rays=path(back,'M246 403 L338 200 L756 413Z',GOLD,.3,rgba(GOLD,.14));
    c.on(rays,call-.29,1.58);
    c.sun(348,299,182,out-.74,1.33,.55);
    const man=actor(341,216,{...adult,pose:'bow',face:'tired',appear:out+.12});
    c.note(701,109,'拉撒路出来！',call-.35,light,38);
    man.p(out+.34,'stand','look',1.13,{head:-4});
    const cloth=group(svg);
    for(let j=0;j<4;j++)path(cloth,'M-19 '+(10*j)+' l39 -7',vellum,6);
    c.follow(cloth,()=>[...man.chestAt(man.st),man.st.lean]);
    man.w(walk-2.41,664,3.29);
    man.p(walk+.02,'open','smile',.91);
  });
  words(137,138,'g_hippo',[137,'quote','“我在你面前不过是腐臭。”'],[[137,'绝望'],'line','这不是绝望的话。'],[[138,'复活'],'key','神能叫发臭的人复活。'],[[138,'已经'],'note','这件事已经发生在奥古斯丁身上。']);
  scene(139,140,'narcissus',c=>{
    const {actor,T,tl,back}=c;c.floor(134,864);
    const p=actor(359,261,{...young,pose:'stand',face:'smile'}),q=actor(644,261,{...young,pose:'stand',f:-1,face:'smile'});
    path(back,'M497 420 V73 M486 420 H508',wood,4);c.note(502,41,'镜　中',.23,light,28);
    for(const a of [p,q]){
      a.p(.52,'think','grin',.64,{head:-11});a.yes(1.6);
      a.p(T(139,'力求')-.32,'cross','smile',.63,{lean:-6});
      a.p(T(140,'不知道')-.71,'shrug','look',.8);
      a.p(T(140,'沾沾自喜')-.58,'open','grin',.73,{head:-11});
    }
    seal(c,p,T(140,'腐臭')-.22,19);
  });
  verse(141,143,'money','启示录 3:17 · 节选','你说：我是富足，已经发了财，','一样都不缺；却不知道你是那困苦、','可怜、贫穷、瞎眼、赤身的。');
  scene(144,144,'artofpainting',c=>{
    const {T,actor,tl,svg}=c;
    c.floor(148,867);
    const p=actor(302,258,{...young,face:'neutral'}),b=actor(721,235,{f:-1,c:light,appear:T(144,'在人面前')-.73});
    p.w(.2,419,1.28);p.p(T(144,'神面前')-.38,'bow','sad');const h=seal(c,p,T(144,'腐臭')-.52);
    const turn=T(144,'在人面前');
    p.p(turn-.79,'stand','neutral');
    const band=group(svg);
    path(band,'M0 0 l-19 -13 -3 23 22 -7 20 9 -3 -25Z',GOLD,2.3,'#993c42');
    dot(band,0,0,5,vellum);
    c.follow(band,()=>[...p.at(p.geom(p.st).neck,p.st),0,1]);
    c.touch(p,1,turn-.35,turn+1.39,()=>p.at(p.geom(p.st).neck,p.st));
    c.on(band,turn+.12);c.off(h,turn+.11);
    p.p(turn+.86,'wave','grin',.82,{head:-6});b.yes(turn+1.49,2,9);
  });
  // 同一部手机再次出现。计数从小数字变成肩上的砝码，最后人被迫弯下腰。
  scene(145,147,'cafe',c=>{
    const {actor,T,tl,svg,back,note}=c;
    c.floor(147,886);
    const p=actor(388,247,{...young,pose:'carry',face:'smile'});
    const photo=T(145,'照片'),likes=T(145,'点赞'),hide=T(146,'隐藏'),breathe=T(147,'喘不过气');
    hand(c,p,phone(svg),.11,4,-4);
    p.p(photo-.67,'pointUp','grin',.69,{head:-10,a1:113});
    c.spark(465,205,photo+.1,33,light);p.p(photo+.74,'carry','neutral',.82,{head:14});
    for(let i=0;i<3;i++){
      const t=photo+1.23+i*1.34;
      p.p(t,{head:6},'look',.27);p.p(t+.46,{head:24},'smile',.39);
      c.touch(p,2,t+.17,t+.82,()=>wrist(p,1,8,-6),.22);
    }
    const panel=group(back,687,186);
    mk('rect',{x:-87,y:-42,width:174,height:84,rx:19,fill:'#253449',stroke:blue,'stroke-width':2.5},panel);
    c.on(heartG(panel,-45,1,19,{c:red,fill:rgba(red,.67)}),likes-.63);
    c.on(panel,likes-.71);
    const figures=['1','12','87','…'];
    figures.forEach((n,i)=>{
      const t=likes-.56+i*1.04;
      const count=note(24,1,n,t,light,38,panel);
      if(i<3)c.off(count,t+.79,.2);
    });
    const year=note(684,82,'2019 年',T(146)-.15,vellum,27);
    p.p(T(146)+.61,{head:-4,lean:2},'look');p.p(hide-.45,'carry','worry',1,{head:15});
    c.off(year,hide+.65);c.off(panel,hide+.3,.7);
    const scale=group(svg);
    path(scale,'M-69 -1 L-45 -67 H45 L69 -1 Z',blue,3,'#30425a');
    oval(scale,0,-74,17,11,blue,3);
    note(0,-34,'点赞数',T(147)-.39,vellum,23,scale);
    c.on(scale,T(147)-.38,.45);
    c.follow(scale,t=>{
      const neck=p.at(p.geom(p.st).sh,p.st),u=ease((t-T(147)+.21)/2.06);
      return [...mix([686,201],[neck[0]-68,neck[1]-20],u),p.st.lean*.45*u];
    });
    p.p(breathe-1.12,{head:22,lean:37,hy:26,a1:31,e1:42,a2:-4,e2:15},'tired',1.05);
    p.p(breathe+.12,{lean:47,hy:48},'sad',.81);
  });
  bg(146,'letter');bg(147,'melencolia');
  verse(148,148,'bible','约翰福音 12:43','这是因他们爱人的荣耀，','过于爱神的荣耀。');
  verse(149,149,'paulprison','加拉太书 1:10 · 节选','我岂是讨人的喜欢吗？','若仍旧讨人的喜欢，','我就不是基督的仆人了。');

  // 结尾回到三个句子。摄取开场的路、写字时的墨色和金线。
  words(150,151,'letter',[150,'label','第一章 · 第一句'],[151,'line','回忆罪的三种样子'],[[151,'留恋'],'quote','留恋　　绝望'],[[151,'为了爱你'],'key','为了爱你']);
  words(152,152,'portrait',[152,'quote','看清自己从哪里被救出来，'],[[152,'称颂'],'key','好称颂救他的神。']);
  words(153,153,'sunbeams',[153,'label','第一章 · 第二句'],[[153,'辛酸'],'line','认罪是满腔辛酸的，'],[[153,'离开'],'quote','离开骗人的甜，'],[[153,'去尝'],'key','尝那幸福可靠的甘饴。']);
  scene(154,155,'study',c=>{
    const {T,actor,svg,back}=c;c.floor(168,862);
    const p=actor(497,249,{...adult,face:'smile',pose:'open',look:0});
    c.note(500,49,'第一章 · 第三句',.04,light,29);
    const away=T(154,'人就散'),wilt=T(154,'凋谢'),bring=T(155,'收拢'),hope=T(155,'复活');
    p.p(.21,{head:-12},'smile');p.p(away-.45,{a1:91,a2:-90},'grin');
    const dots=[[236,145],[763,153],[247,348],[781,339],[363,98],[644,101]];
    for(const [i,[x,y]] of dots.entries()){
      const pen=sprig(svg,0,0,0,1,i%2?teal:ochre);
      c.follow(pen,t=>{
        const u=ease((t-away+.71-i*.09)/1.66)-ease((t-bring+.95-i*.1)/1.51);
        const chest=p.chestAt(p.st);
        const v=ease((t-wilt+.34)/1.62)*(1-ease((t-bring+.73)/1.77));
        const [cx,cy]=mix(chest,[x,y],u);
        return [cx,cy+52*v-34*Math.sin(Math.PI*u),i*60+v*177,.34+u*.55];
      });
      c.off(pen,hope,.74);
    }
    p.p(wilt-.69,'crossF','grin',.66);p.p(bring-1.15,'kneelPray','worry',.89);
    c.sun(497,164,246,bring-.42,1.51,.49);p.p(hope-.32,'stand','look',1.23,{head:-18,a1:123,a2:-123});
    c.pulse(p,hope,18);
  });
  bg(155,'sunrise');
  question(156,157,'philosopher',[157,'我回想起自己过去的时候，'],[[157,'最常'],'最常是哪一种样子？'],[[157,'留恋'],'留恋、绝望，还是感谢？']);
  words(158,158,'v_youth',[158,'label','下次读 · 卷二第二章'],[[158,'这时'],'quote','“这时我所喜欢的不过是爱与被爱。”']);
  scene(159,160,'wanderer',c=>{
    const {actor,T,back}=c;
    path(back,'M69 421 H683 L649 438 L666 448 L611 481 M129 448 H460 M780 466 L889 347 L979 416',wood,3.1);
    const p=actor(201,238,{...young,face:'smile'});
    seal(c,p,.29);p.w(.25,578,4.73);p.p(T(159,'少年')-.35,'tense','look');
    p.p(T(159,'悬崖')-.57,{lean:-5,head:27,a1:49,a2:-57,e2:-8},'worry',.73);
    c.note(746,133,'下一章　爱与被爱',T(160)-1.37,GOLD,32);
  });
})();
