// 朗读沿用逐字书页。括注和提问各自定时。人物为匿名读者，具名人物以地点、书或文字指代。
const gold='#f2ce85',jade='#9dc8b5',clay='#d98970',night='#222731';
const panel=(g,x,y,width,height,stroke=wood,fill=night,rx=6,w=2.5)=>mk('rect',{x,y,width,height,rx,stroke,fill,'stroke-width':w},g);
function trace(c,g,d,t,dur,col=gold,w=3){
 const a=path(g,d,col,w),len=a.getTotalLength();
 a.setAttribute('stroke-dasharray',len+' '+len);a.setAttribute('stroke-dashoffset',len);
 c.on(a,t,.04);return c.move(a,t,dur,{attr:{'stroke-dashoffset':0}});
}
function reader(c,x,h=266,o={}){
 const p=c.actor(x,h,{pose:'carry',face:'look',extra:{head:21},...o});
 const b=bookH(p.root,h/455);p.hold(b,2,10,-5,-4);gsap.set(b,{opacity:1});return p;
}
function heart(parent,x,y,k=1,col=clay){
 const g=group(parent,x,y,0,k);
 path(g,'M0 42C-20 30 -59 3 -41 -24Q-23 -46 0 -20Q23 -46 41 -24C59 3 20 30 0 42Z',gold,3,col);
 path(g,'M-34 -10Q-32 -25 -20 -23',light,3);return g;
}
function arch(parent,x,y,k=1){
 const g=group(parent,x,y,0,k);
 path(g,'M-113 0V-148Q0 -342 113 -148V0H77V-139Q0 -270 -77 -139V0Z',wood,3,'#4a3933');
 path(g,'M-123 0H-68M68 0H123M-125 -142H-69M69 -142H125M-116 -57H-78M78 -57H116M-11 -209L-16 -252H16L11 -209Z',gold,4);
 return g;
}
function lamp(c,g,x,y,k,t){
 const a=group(g,x,y,0,k);
 path(a,'M-25 6H25L16 20H-16ZM-3 20V34M-19 35H19',wood,4,'#735039');
 const fire=path(a,'M0 3C-21 -3 -8 -22 -11 -34Q-3 -30 0 -19Q9 -30 6 -56C35 -16 17 2 0 3Z',gold,2,'#db834e');
 c.on(fire,t,.61);c.move(fire,t+.66,.51,{scaleX:.84,scaleY:.88,svgOrigin:'0 0',repeat:Math.max(1,Math.floor((c.end-t)/.51)),yoyo:true});
 return a;
}
const page=(a,b,g)=>book(a,b,g,'卷三 · 第二章',bookText.slice(a,b+1).join(''));
function curtain(g,x,y,k=1,f=1){
 const a=group(g,x,y,0,k),b=group(a);b.setAttribute('transform','scale('+f+' 1)');
 path(b,'M0 0H159Q165 114 60 214Q109 307 99 366H0Z',clay,3,'#723744');
 path(b,'M0 207L66 218M0 200L69 211M17 9Q42 119 21 192M91 7Q95 138 36 199M31 226Q55 295 47 360',wood,3);
 return a;
}
function theatre(c,x=692,k=.93){
 const g=group(c.back,x,420,0,k);
 panel(g,-225,-366,450,366,wood,'#27202a');
 path(g,'M-225 -365H225M-225 0H225',gold,7);
 const a=curtain(g,-223,-366,.97),b=curtain(g,223,-366,.97,-1);
 return {g,a,b};
}
function seat(parent,x,h=240,k=1){
 const g=group(parent,x,420,0,k),y=-h*.225;
 panel(g,-35,y,105,10,wood,'#6d392f');path(g,'M-28 0V'+(y-81)+'M58 0V'+(y+6),wood,7);
 return g;
}
function tear(c,x,y,t,d=1.2,k=1){
 const g=group(c.svg,x,y,0,k);
 path(g,'M0 -16C-5 -5 -24 16 0 17C24 16 5 -5 0 -16Z',sky,1.7,'#47728f');path(g,'M-7 8Q-6 14 1 13',light,1.5);
 c.on(g,t,.25);c.move(g,t+.22,d,{y:y+117},'power2.in');c.off(g,t+d-.16,.38);return g;
}
// 人物低头或侧身时，泪珠跟着眼角起落。书页和水纹上的泪珠仍用画面坐标。
function weep(c,p,t,n,interval=1.26){
 for(let j=0;j<n;j++){
  const z=group(p.headG,p.FC.e1,p.FC.ey+p.HR*.22,0,p.HR/80);
  path(z,'M0 -15C-4 -6 -21 16 0 17C21 16 4 -6 0 -15Z',sky,1.4,'#83b5d7');
  const start=t+j*interval;
  c.on(z,start,.23);
  c.move(z,start+.13,.94,{x:p.FC.e1+4,y:p.HR*1.46},'power2.in');
  c.off(z,start+.74,.37);
 }
}
function stageTicket(c,x,y,t){
 const g=group(c.svg,x,y,-7);
 panel(g,-106,-55,212,110,gold,'#64343a',8);
 path(g,'M57 -51V-38M57 -29V-11M57 0V13M57 22V36M57 43V50',gold,2);
 c.note(-22,11,'入场券',.01,light,29,g);c.note(80,9,'座',.01,gold,20,g);return c.on(g,t);
}
scene(0,1,'bible',c=>{ // 翻回第一章
 const p=reader(c,278,254);p.say(.25,1.13);p.p(1.44,'carry','look',.79,{head:21});c.floor();
 c.on(arch(c.back,692,420,1.16),c.T(1)-.41);p.p(c.T(1,'迦太基')-.36,{head:-14},'smile');
 c.note(692,94,'十七岁  ·  迦太基',c.T(1)-.11,gold,32);
});bg(1,'carthage2');
scene(2,3,'vanitas',c=>{ // 心、饥渴和枷锁
 const h=heart(c.back,486,233,2.71,night),b=c.T(3,'得到');c.on(h,.02);
 c.note(493,122,'感觉不到的饥渴',c.T(2,'挨饿')-.46,light,35);
 c.move(h,b,1.3,{y:248});for(let j=0;j<11;j++)c.on(oval(c.svg,218+j*54,294+34*Math.sin(Math.PI*j/10),35,j%2?8:15,wood,5),b+.18*j);
});together(2,'第一章末','高兴地戴上了苦难的枷锁。');
scene(4,5,'tavern',c=>{ // 新买的一张票|观众拿着票靠近帷幕，帷幕向两边拉开。到结尾再看观众，他手里还拿着同一张票。
 c.floor();const {a,b}=theatre(c);const p=c.actor(173,238,{face:'look'});p.w(.34,375,2.38);
 const q=stageTicket(c,0,0,.18);c.follow(q,()=>[...wrist(p,1,22,0),-9,.31]);
 const t=c.T(4,'剧场');c.move(a,t-.4,1.21,{x:-259});c.move(b,t-.4,1.21,{x:259});p.p(t,'give','wow');
 c.note(686,246,'剧场',t-.11,gold,42);c.note(682,316,'第二章  ·  前十二句',c.T(5,'前十二')-.55,light,23);
});
question(6,7,'letter',[6,'人为什么愿意看一出让人伤心的戏，'],[[6,'哭完'],'哭完了还说好看？']);
page(8,8,'tavern');page(9,9,'starry');page(10,11,'vanitas');page(12,12,'rain');page(13,14,'grace');page(15,16,'artofpainting');page(17,18,'athens');page(19,20,'letter');page(21,21,'bible');
words(22,23,'study',[22,'label','前十二句  ·  四段'],[22,'quote','第一句  ·  事实'],[[22,'剧场'],'line','剧场抓住了他。'],[23,'quote','第二至五句  ·  问题'],[[23,'为什么'],'answer','为什么把伤心当作乐趣？']);
scene(24,24,'rainy',c=>{ // 拿恻隐之心来量眼泪|刻度一格格排到泪珠边，读到“算不算同情”时，刻度旁边浮现一个问号。
 const a=c.T(24,'量一量'),g=group(c.back,356,261);
 path(g,'M0 -141C-55 -38 -167 114 0 117C167 114 55 -38 0 -141Z',sky,3,'#355674');
 path(g,'M-67 23Q-84 63 -41 82',light,5);c.on(g,a-.66);
 trace(c,c.back,'M515 123V377',a-.76,.72,wood,4);
 for(let i=0;i<11;i++)c.on(path(c.back,'M515 '+(124+25*i)+'h'+(i%5?24:54),gold,3),a+i*.15);
 c.note(733,306,'？',c.T(24,'这算')-.41,gold,107);
});together(24,'第六至九句','看戏时流的眼泪，这算不算同情？');
words(25,26,'letter',[25,'label','第十至十二句  ·  又一个问题'],[[25,'人爱'],'quote','人爱眼泪，可是人人都要快乐。'],[26,'line','是不是因为愿意同情别人，'],[[26,'才甘愿'],'answer','才甘愿伤心？']);
page(27,27,'tavern');
scene(28,29,'study',c=>{ // 把长句抽出骨干|两条说明先写在中间。主干清楚以后，两段说明留在上方，两端的词靠近，让听者看到“我被戏剧所赚取了”。
 const a=c.T(28,'骨干');c.note(500,121,'悲惨生活的写照',.13,light,34);c.note(500,194,'燃炽欲火的炉灶',.47,light,34);
 const x=c.note(183,339,'我被',.19,gold,47),y=c.note(784,339,'戏剧所赚取了',.52,gold,47);
 const guides=trace(c,c.svg,'M246 302L314 191M687 191L733 294',.58,.56,wood,2);c.off(guides,a-.18,.31);
 c.move(x,a-.23,1.04,{x:170});c.move(y,a-.23,1.04,{x:-218});
});
scene(30,31,'avenue',c=>{ // 剧场一次次把人拉回座位|观众两次起身想离开，一到“又一回”，身体又转向舞台，最后重新坐下。
 const p=c.actor(312,238,{face:'look',pose:'sit'});seat(c.back,312,238);theatre(c);c.floor();
 const t=c.T(30,'抢走'),u=c.T(30,'一回又一回');
 for(const a of [t,u]){p.p(a-.48,'stand','neutral',.61);p.turn(c.tl,a-.23,-1,.47);p.turn(c.tl,a+.71,1,.56);p.p(a+1.32,'sit','wow',.88);}
 c.sun(692,212,95,c.T(31,'一再')-.44);
});together(30,'第一句  ·  赚取','剧场里的表演一再把我抢走。');
paired(32,33,'letter','谁抓住了谁？',[32,'我','爱看戏',[32,'爱看戏']],[33,'戏','在抓人',[33,'戏在抓']]);
words(34,34,'starry',[34,'label','第一章末  ·  他的生活'],[[34,'猜忌'],'line','猜忌  ·  怀疑  ·  忧惧'],[[34,'愤恨'],'line','愤恨  ·  争吵'],[[34,'烧红'],'warm','烧红的铁鞭的鞭打']);
scene(35,35,'tavern',c=>{ // 台下的人也皱起了眉头|演员皱眉、抱臂，观众跟着皱眉、抱臂。两位演员各自转身后，台下的人垂下了头。
 const a=c.actor(566,219,{face:'smile',pose:'give'}),b=c.actor(825,214,{f:-1,pose:'give',face:'smile',c:sky});
 const p=c.actor(220,260,{face:'look',pose:'sit'});seat(c.back,220,260);c.floor();path(c.back,'M428 420V142H905V420',wood,4);
 a.p(c.T(35,'吃醋')-.27,'cross','frown');b.p(c.T(35,'猜疑')-.23,'think','worry');p.p(c.T(35,'吵架')-.4,'sit','frown',.53,{a1:18,e1:93,a2:15,e2:84});
 a.turn(c.tl,c.T(35,'分离')-.31,-1,.68);b.turn(c.tl,c.T(35,'分离')-.37,1,.68);p.p(c.T(35,'自己')-.73,'sit','sad',.78,{head:26});
});
scene(36,37,'vanitas',c=>{ // 戏里的柴添在已有的火上|心里的火先点着，木柴才落下去。要分清火从哪里来，戏又加了什么。
 const t=c.T(36,'引火'),d=c.T(37,'火本来'),u=c.T(37,'添柴'),g=group(c.back,517,329);
 lamp(c,g,0,0,1.5,t-1.5);c.on(heart(c.back,211,237,1.58),d-.69);
 const a=group(c.svg,711,158,-18);
 panel(a,-105,-13,210,26,wood,'#694231');path(a,'M-79 -5Q-48 8 69 -3',wood,2);
 c.on(a,t-.4);c.move(a,u-1.21,.93,{x:504,y:325,rotation:10},'power2.in');
 c.sun(508,252,153,u-.43);
});together(36,'我那团火的引柴','戏是往火里添柴。');
paired(38,39,'letter','两处“我的”',[38,'悲惨','是他自己的',[38,'悲惨']],[[38,'火也'],'火','也是他自己的',[38,'也是']]);
verse(40,40,'bible','箴言 6:27','人若怀里搋火，衣服岂能不烧呢？');
scene(41,41,'tavern',c=>{ // 走进剧场以前，火已在怀里
 c.floor();const p=c.actor(128,231,{face:'neutral'});theatre(c);seat(c.back,363,231);
 const a=c.follow(group(c.svg),()=>p.chestAt(p.st));lamp(c,a,0,14,.62,c.T(41,'怀里')-.11);
 p.w(c.T(41,'揣着')-.31,363,2.3);p.p(c.T(41,'坐着')-.73,'sit','look',.77);
});
words(42,42,'carthage2',[42,'label','迦太基的剧场'],[[42,'一百七十年'],'line','比他早约一百七十年'],[[42,'公元'],'answer','公元 200 年前后']);
words(43,44,'study',[43,'label','德尔图良'],[[43,'小书'],'main','《论戏剧》'],[44,'line','剧场  ·  赛车场  ·  角斗场']);
scene(45,47,'rome',c=>{});
words(48,48,'athens',[48,'label','当时的剧场'],[[48,'挑动'],'line','一个挑动情欲的地方']);
words(49,50,'letter',[49,'label','回看卷一第十三章'],[[49,'史诗'],'line','为迦太基的狄多流泪'],[[50,'只知'],'quote','只知哭狄多的殉情，'],[[50,'不哭'],'answer','而不哭自己。']);
scene(51,51,'bible',c=>{ // 从书里的城到城里的剧场|书页上小小的城门淡去，看台的椅子和戏台接替它。刚才孩子的泪滴还落在书页上，长大了的读者已经坐在台下。
 const g=group(c.back,498,265);panel(g,-252,-158,504,316,wood,'#45322a');path(g,'M0 -154V154',gold);
 arch(g,-125,94,.7);tear(c,614,166,c.T(51,'掉眼泪')-.48,1.3,1.5);
 const t=c.T(51,'现在');c.off(g,t-.35,.85);
 c.on(theatre(c).g,t+.12);c.on(seat(c.back,289,245),t+.15);const p=c.actor(289,245,{face:'look',appear:t+.26});p.p(c.T(51,'坐进')-.37,'sit','wow',.86);
});
page(52,52,'letter');
words(53,55,'bible',[53,'label','第二句  ·  为什么？'],[54,'line','看悲惨的事，愿意伤心，'],[55,'line','自己却不愿意遭受。']);
scene(56,57,'rain',c=>{ // 他害怕事情落到自己身上
 c.floor();const p=c.actor(513,243,{face:'look'});p.p(c.T(56,'愿意')-.16,'give','neutral');p.p(c.T(56,'不愿')-.31,'cross','worry');
 for(const [j,s] of ['生离死别','被抛弃','被冤枉'].entries()){
  c.note(239+259*j,111,s,c.T(57,s)-.48,light,34);
 }
 p.p(c.T(57,'没有人')-.42,'face','sad');
});
scene(58,58,'tavern',c=>{ // 坐到台下，眼泪却落了下来
 theatre(c);const p=c.actor(281,245,{pose:'sit',face:'look'});seat(c.back,281,245);
 const b=c.actor(696,228,{f:-1,face:'sad',pose:'bow'});b.p(c.T(58,'假的')-.38,'face','cry');
 p.p(c.T(58,'愿意')-.73,'sit','sad');weep(c,p,c.T(58,'掉眼泪')-.24,2,.85);
});
scene(59,60,'cafe',c=>{ // 离场时还捏着擦泪的纸巾
 c.floor();const p=c.actor(285,254,{pose:'sit',face:'sad'});seat(c.back,285,254);arch(c.back,791,420,1.23);
 const h=group(p.root);path(h,'M-19 -17L16 -15L18 8L-14 17Z',sky,2,light);p.hold(h,1,0,0,0);gsap.set(h,{opacity:1});
 p.p(c.T(59,'催泪')-.22,'sit','cry',.64,{a1:34,e1:146});p.p(c.T(60)-.36,'stand','sad');p.w(c.T(60,'纸巾')-.17,680,2.57);
 p.p(c.T(60,'真好')-.3,'give','smile');c.note(746,88,'真好！',c.T(60,'真好')-.38,gold,35);
});
words(61,61,'letter',[61,'quote','也许你会说，'],[[61,'假的'],'line','那些是假的，'],[[61,'伤到我'],'answer','不会真的伤到我。']);
page(62,62,'study');
words(63,64,'tavern',[63,'label','第三句  ·  乐趣'],[[63,'痛苦本身'],'quote','痛苦本身就是他的乐趣。'],[64,'term','voluptas'],[[64,'感官'],'line','感官的快乐，快感']);
scene(65,66,'vanitas',c=>{ // 同一刻落下的眼泪和笑容|不把笑留到散场。泪珠刚落下，嘴角就已经在笑，两件事发生在同一刻。
 const p=c.actor(485,299,{pose:'sit',face:'neutral'});seat(c.back,485,299);c.floor();
 const t=c.T(65,'哭的');p.p(t-.52,'sit','sad');
 weep(c,p,t+.16,5,1.2);
 p.p(t+.57,'sit','smile');p.p(c.T(66,'享受')-.34,'sit','happy');
});together(65,'哭的那个当下','眼泪和享受，在他那里是同一件事。');
scene(67,67,'rainy',c=>{ // 一个人戴上耳机，另一个拿起电影票
 const p=c.actor(265,253,{pose:'think',face:'sad'}),q=c.actor(702,238,{f:-1,pose:'cross',face:'worry',appear:c.T(67,'有人心里')-.69});c.floor();
 const h=group(c.svg,265,195);
 path(h,'M-35 6C-39 -53 39 -53 35 6',sky,5);for(const i of [-1,1])panel(h,i*32-7,-4,14,31,sky,'#364662');
 c.on(h,c.T(67,'偏要听')-.5);p.p(c.T(67,'悲伤')-.36,'relax','sad');
 const d=stageTicket(c,0,0,c.T(67,'催泪')-.52);c.follow(d,()=>[...wrist(q,1,-26,-5),-15,.42]);q.p(c.T(67,'电影')-.78,'carry','look');
});
words(68,69,'rain',[68,'line','眼泪流出来的时候，'],[[68,'心里'],'answer','心里有一种说不出来的痛快。'],[69,'quote','这在人心里很普遍。']);
words(70,71,'letter',[70,'label','第四句  ·  一个反问'],[70,'line','这岂非一种可怜的变态？'],[[71,'离奇'],'quote','这不是一种离奇的疯狂吗？']);
words(72,73,'study',[72,'label','译文中的“变态”'],[[72,'反常'],'answer','反常，病态'],[[73,'不合理'],'line','这不合理。']);
scene(74,74,'money',c=>{ // 把钱换成一滴眼泪|三枚钱从左向右依次移动，售票处送回的票上有一滴泪。照应“花钱去买痛苦”的反常。
 const a=c.T(74,'花钱'),b=c.T(74,'痛苦还');
 const slot=panel(c.back,606,114,261,258,wood,'#50372d');c.note(738,196,'售票处',.15,light,32);path(c.back,'M652 276H824',night,17);
 const z=stageTicket(c,669,278,b-.6);c.move(z,b-.49,1.12,{x:309,y:236});
 for(let j=0;j<3;j++){const d=oval(c.svg,310-61*j,278,25,25,gold,3,'#885636');c.move(d,a-.93+.21*j,.91,{x:427+61*j});c.off(d,a-.07+.21*j,.13);}
 tear(c,324,270,b+.61,1.24,1.12);
});
words(75,75,'sunbeams',[75,'label','神造人的目的'],[[75,'真正'],'main','真正的喜乐']);
scene(76,77,'avenue',c=>{ // 路上的一站成了终点|走向远处的路原本穿过“痛苦”，后来后半段褪去，终点线反而落在痛苦上。
 const t=c.T(76,'通往'),u=c.T(77,'痛苦成了');c.note(459,213,'痛苦',.36,clay,40);
 trace(c,c.back,'M91 262H460',t-1,1.24,wood,4);const h=group(c.back);trace(c,h,'M460 262H862L839 245M862 262L839 279',t+.22,1.17,jade,4);
 c.note(794,208,'好东西',t+.18,jade,38,h);c.off(h,u-.57);
 trace(c,c.svg,'M459 235V307',u-.36,.45,clay,7);c.note(458,368,'目的',u-.39,gold,37);
});
verse(78,79,'bible','传道书 7:2','往遭丧的家去，强如往宴乐的家去，','因为死是众人的结局，活人也必将这事放在心上。');
scene(80,81,'rainy',c=>{ // 把生命放在心上，又回到看台
 c.floor();theatre(c,733,.9);seat(c.back,391,251);const p=c.actor(191,251,{pose:'pray',face:'sad'});
 c.pulse(p,c.T(80,'生命')-.31,17);p.w(c.T(81)-.18,391,2.52);p.p(c.T(81,'剧场')-.41,'sit','look');p.p(c.T(81,'流泪')-.73,'sit','sad');
});bg(81,'tavern');
page(82,82,'letter');
words(83,84,'doctor',[83,'label','第五句  ·  不能摆脱'],[[83,'不健康'],'line','越是不健康，越被打动。'],[84,'term','sanus'],[[84,'健康'],'quote','健康，健全']);
scene(85,85,'melencolia',c=>{ // 泪珠把整个人牵了过去
 const p=c.actor(252,238,{face:'worry'});c.floor();const a=c.T(85,'越容易');
 const d=group(c.back,466,245);path(d,'M0 -54C-123 90 123 90 0 -54Z',sky,3,'#43627b');
 c.move(d,a-1.35,3.23,{x:794});p.w(a-.81,622,3.1);p.p(c.end-1,'reach','sad');
});together(85,'第五句','被戏里的眼泪牵着走。');
words(86,86,'study',[86,'label','容易被悲剧感动'],[[86,'心软'],'line','心软？善良？'],[[86,'不一定'],'answer','不一定。']);
scene(87,87,'rain',c=>{ // 三种没有处理好的感情醒来
 const p=c.actor(210,240,{face:'neutral',pose:'cross'});c.floor();
 const a=c.T(87,'忧伤'),b=c.T(87,'自怜'),d=c.T(87,'愤怒');
 for(const [j,s] of ['忧伤','自怜','愤怒'].entries())c.note(474+151*j,216,s,[a,b,d][j]-.32,[sky,light,clay][j],35);
 p.p(a-.37,'bow','sad',.5);p.p(b-.22,'hug','worry',.48);p.p(d-.23,'tense','angry',.59);
 trace(c,c.back,'M416 300H513L534 241L576 349L599 306H864',c.T(87,'一碰')-.69,.91,clay,3);
});
verse(88,88,'bible','提摩太前书 4:2  ·  节选','这等人的良心如同被热铁烙惯了一般。');
words(89,89,'doctor',[89,'line','麻木和过敏，'],[[89,'同一种'],'answer','常常是同一种病。']);
page(90,90,'grace');
paired(91,91,'letter','第六句  ·  从不幸到怜悯',[[91,'自己受苦'],'自己受苦','不幸',[91,'不幸']],[[91,'与别人'],'与别人一同受苦','怜悯',[91,'怜悯']]);
function well(g,x,y,k=1){
 const s=group(g,x,y,0,k);
 path(s,'M-92 -83V-24C-92 11 92 11 92 -24V-83Z',wood,3,'#544234');oval(s,0,-83,92,24,wood,3,'#242637');
 path(s,'M-92 -55C-92 -20 92 -20 92 -55M-58 -65V-35M0 -57V-33M58 -65V-35M-30 -33V-1M30 -33V-1',wood,2);
 return s;
}
scene(92,93,'fankuan',c=>{ // 先看见孩子，再看见伸出的手
 c.floor();const p=c.actor(223,245,{face:'neutral'});well(c.back,815,422);
 const q=c.child(462,160,{face:'neutral',appear:c.T(93,'看见')-.67});
 q.w(c.T(93,'看见')-.24,667,2.33);p.p(c.T(93,'快要')-.24,'tense','wow');p.w(c.T(93,'井里')-.45,542,1.88);
 p.p(c.T(93,'一惊')-.15,'reach','worry',.45);q.turn(c.tl,c.T(93,'一惊')+.24,-1,.42);c.pulse(p,c.T(93,'一惊')-.52,17);
});
words(94,94,'fankuan',[94,'label','为什么会担心这个孩子？'],[[94,'父母'],'quote','为了讨好父母？'],[[94,'乡邻'],'quote','为了在乡邻面前得好名声？'],[[94,'自然'],'answer','心里自然就有。']);
words(95,96,'letter',[95,'label','孟子  ·  公孙丑上'],[[95,'今人'],'line','今人乍见孺子将入于井，'],[[95,'皆有'],'line','皆有怵惕恻隐之心。'],[96,'answer','恻隐之心，仁之端也。'],[[96,'惊惧'],'note','怵惕  ·  惊惧']);
scene(97,98,'artofpainting',c=>{ // 井原来画在一块布景上|先看刚才那口井。两根吊绳从画布上方露出来，井随布景升起。台下伸手救人的观众抬头一看，当初着急的对象原来是画出来的。
 const p=c.actor(202,242,{face:'worry',pose:'reach'}),g=group(c.back,674,402);
 const cloth=panel(g,-173,-268,346,284,wood,'#393536');well(g,0,-3,1.17);
 const a=c.T(98,'画出来'),b=c.T(98,'孩子');c.on(cloth,a-.49);
 for(let i=0;i<2;i++)c.on(path(g,'M'+(i?129:-129)+' -268v-87',gold,3),a-.3);
 const lift={u:0};
 c.move(lift,b-.2,1.76,{u:1,onUpdate(){
  g.setAttribute('transform','translate(674 '+(402-164*lift.u)+') scale('+(1-.4*lift.u)+')');
 }});p.p(b-.34,'think','look',.87,{head:-19});
 c.note(0,-178,'画出来的井',a-.2,light,35,g);
 c.note(674,330,'编出来的孩子',b+.89,jade,34);
});together(97,'假如是戏','那恻隐之心又是什么？');
scene(99,99,'rain',c=>{ // 茅草被掀，雨滴落进屋子
 const g=group(c.back,485,410);
 path(g,'M-168 0V-189L0 -282L168 -189V0ZM-42 0V-122H28V0',wood,4,'#393033');
 const roof=group(g);path(roof,'M-228 -171L0 -305L228 -171L180 -161L-4 -259L-181 -152Z',gold,4,'#806641');
 const a=c.T(99,'秋风');c.move(roof,a-.64,1.52,{x:192,y:-72,rotation:9});
 for(let i=0;i<7;i++){
  const z=path(g,'M'+(-121+i*37)+' -174l-7 19',sky,4);c.on(z,a+.14+i*.28,.11);c.move(z,a+.24+i*.28,.71,{y:128});c.off(z,a+.9+i*.28,.21);
 }
});
words(100,100,'rainy',[100,'label','杜甫  ·  《茅屋为秋风所破歌》'],[[100,'安得'],'line','安得广厦千万间，'],[[100,'大庇'],'answer','大庇天下寒士俱欢颜，'],[[100,'风雨'],'line','风雨不动安如山！']);
scene(101,102,'rain',c=>{ // 一把伞偏向另一个人|伞一开始只遮住自己，看见旁边的人后，持伞人向他走去，让出伞下的一半。
 c.floor();const p=c.actor(241,237,{face:'sad',pose:'carry',extra:{a1:58,e1:65,aw:0}}),q=c.actor(699,229,{f:-1,face:'worry',pose:'cross'});
 const a=c.T(101,'想到');p.w(a-.5,521,2.2);p.p(a+1.68,'give','smile',.88,{a1:78,e1:22});q.p(a+2.31,'relax','smile');q.yes(a+3.06);
 const b=c.follow(group(c.svg),()=>[...wrist(p,1)]);
 path(b,'M0 18V-180M-154 -136Q0 -275 154 -136Q117 -158 78 -136Q40 -160 0 -136Q-38 -157 -78 -136Q-116 -158 -154 -136Z',sky,4,'#405d73');
});together(101,'真的同情','自己受苦，想到别人也受苦，愿意别人好。');
page(103,103,'study');
words(104,105,'letter',[104,'label','第七句  ·  虚构的舞台'],[[104,'究竟'],'line','这究竟是什么样的怜悯？'],[[105,'恻隐'],'quote','恻隐之心']);
scene(106,107,'tavern',c=>{ // 台上的人退场，台下人的心仍在跳|台上的人影淡去，泪滴单独悬在空了的舞台中央。讲到“连眼泪也是假的”，泪滴也落下去，台下那颗心却还在跳。
 const p=c.actor(222,251,{pose:'sit',face:'look'});seat(c.back,222,251);theatre(c);
 const q=c.actor(678,219,{f:-1,face:'cry',pose:'face'}),a=c.T(107,'不存在');weep(c,q,1.02,6,1.25);q.fade(c.tl,a-.42,0,1.1);
 const drop=group(c.svg,679,246);
 path(drop,'M0 -61C-20 -28 -81 61 0 61C81 61 20 -28 0 -61Z',sky,3,'#355674');
 path(drop,'M-26 28Q-18 42 -4 42',light,3);
 c.on(drop,a+.51,.57);const gone=c.T(107,'也是假的');c.move(drop,gone-.4,.87,{y:339},'power2.in');c.off(drop,gone+.02,.54);
 p.p(c.T(107,'眼泪')-.6,'sit','sad');c.pulse(p,c.T(107,'台下')-.52,22);
});together(106,'台上与台下','台上是编出来的，台下是真的动了心。');
verse(108,109,'bible','希伯来书 4:15','因我们的大祭司并非不能体恤我们的软弱。','他也曾凡事受过试探，与我们一样，','只是他没有犯罪。');
scene(110,111,'sunbeams',c=>{ // 光一直落到十字架脚下
 c.sun(494,156,118,c.T(110,'体恤')-.31);
 const a=c.T(111,'下来');trace(c,c.back,'M492 96V420',a-.63,2.11,wood,15);
 trace(c,c.svg,'M363 225H625',c.T(111,'软弱')-.27,1.17,wood,15);c.floor();
});
scene(112,112,'grace',c=>{ // 离开椅子走到受苦的人身边
 seat(c.back,232,234);c.floor();const p=c.actor(232,234,{face:'worry',pose:'sit'}),q=c.actor(721,229,{face:'sad',pose:'kneel1',f:-1});
 p.p(.01,'stand','worry',.44);p.w(.47,597,2.05);p.p(2.49,'kneel1','smile',.71,{a1:56,e1:42});q.p(2.98,'kneel1','look',.54,{head:-6,a1:50,e1:41});
 const clasp=()=>[659,318];c.touch(p,1,3.04,c.end+.37,clasp,.31);c.touch(q,1,3.04,c.end+.37,clasp,.31);
});
page(113,113,'tavern');
paired(114,115,'study','第八句  ·  戏剧给观众的邀请',[[114,'不是被'],'并没有激励','去搭救',[114,'搭救']],[[114,'邀请'],'只邀请','去伤心',[114,'伤心']],[115,'哭得越厉害','越称赞演员',[115,'越称赞']]);
words(116,116,'letter',[116,'label','帮助别人'],[[116,'拉丁文'],'term','subvenire'],[[116,'意思'],'line','赶去搭救']);
scene(117,117,'tavern',c=>{ // 脚没有离开看台，眼泪却一直往下掉
 const p=c.actor(258,239,{pose:'sit',face:'neutral'});seat(c.back,258,239);theatre(c);c.floor();
 const t=c.T(117,'请你');p.p(t,'sit','sad');weep(c,p,t+.35,4,1.13);
 p.p(c.T(117,'越好')-.63,'sit','happy');
});together(117,'观众的反应','你哭得越凶，越说明戏写得好。');
scene(118,122,'rainy',c=>{});
page(123,124,'letter');
scene(125,126,'tavern',c=>{ // 同一张椅子，第一次是扫兴离场
 c.floor();theatre(c,745,.85);seat(c.back,343,249);
 const p=c.actor(343,249,{pose:'sit',face:'neutral'}),t=c.T(126,'扫兴');
 p.p(c.T(125,'灾难')-.28,'sit','tired');p.p(t-.82,'stand','frown');
 p.turn(c.tl,t-.15,-1,.54);p.w(t+.41,139,1.75);p.p(c.T(126,'挑剔')-.16,'shrug','frown');
});together(125,'第九句  ·  毫不动情','败兴出场，批评指摘。');
scene(127,128,'tavern',c=>{ // 同一张椅子，第二次是舍不得走|机位、椅背和人物位置不变。上场他嫌没意思，起身走掉。这次他反倒一边哭一边坐得更专心。
 c.floor();theatre(c,745,.85);seat(c.back,343,249);
 const p=c.actor(343,249,{pose:'sit',face:'sad'}),t=c.T(127,'专心');
 p.p(t-.37,'sit','look',.66,{lean:13,head:-7});p.p(c.T(127,'欢喜')-.38,'sit','smile',.55,{lean:13});
 weep(c,p,c.T(127,'流泪')-.31,5,1.41);
 p.p(c.T(128,'高兴')-.37,'sit','happy',.63,{lean:14});
});together(127,'第九句  ·  回肠荡气','一边欢喜，一边流泪。');
words(129,129,'study',[129,'label','剧场里的实情'],[[129,'捕风'],'main','捕风捉影'],[[129,'凭空'],'quote','凭空编出来的']);
scene(130,131,'artofpainting',c=>{ // 两种故事落到同一滴泪
 const a=c.T(130,'历史上'),b=c.T(130,'编造'),u=c.T(130,'效果');
 c.note(267,125,'历史上的',a-.33,gold,37);c.note(718,125,'编造的',b-.23,sky,37);
 trace(c,c.back,'M256 161Q255 263 480 288',u-1.13,1.23,gold,4);
 trace(c,c.back,'M722 161Q713 263 520 288',u-1,1.14,sky,4);
 tear(c,500,288,c.T(131)-.5,1.8,1.68);
});together(130,'观众要什么？','只要故事够惨，能让我哭就行。');
page(132,132,'letter');
words(133,133,'melencolia',[133,'label','第十句  ·  直译'],[[133,'所以'],'key','所以，痛苦也是被爱的。']);
scene(134,135,'rainy',c=>{ // 绕了一圈回到爱
 const t=c.T(134,'为什么');c.note(494,179,'为什么愿意伤心？',t-.3,light,32);
 trace(c,c.svg,'M428 349C131 291 252 54 525 68C846 78 842 394 534 414Q489 410 457 382L483 381',c.T(134,'绕了')-.62,3.52,sky,4);
 c.note(488,266,'人真的爱眼泪，',c.T(135,'真的')-.42,gold,36);c.note(494,326,'爱悲伤。',c.T(135,'爱悲伤')-.34,gold,36);
});
page(136,136,'grace');
words(137,139,'study',[137,'label','第十一句  ·  一个推想'],[137,'line','人人都愿意快乐，'],[[138,'人人都'],'line','又愿意自己是有怜悯心的人。'],[[139,'怜悯'],'quote','而怜悯不能没有痛苦。'],[[139,'才被爱'],'answer','所以，痛苦才被爱吗？']);bg(139,'letter');
scene(140,141,'cafe',c=>{ // 从躲开自己的苦到盼望有同情心
 const p=c.actor(477,256,{face:'worry',pose:'cross',f:-1});c.floor();
 const t=c.T(140,'受苦');c.note(205,195,'自己受苦',t-.68,clay,32);
 const b=c.T(141,'愿意');p.turn(c.tl,b-.41,1,.68);c.on(heart(c.back,770,221,1.8),b-.36);
 p.p(b+.28,'give','smile');c.note(771,356,'有同情心',c.T(141,'同情心')-.47,gold,33);
});
scene(142,143,'vanitas',c=>{ // 镜里看自己有没有流泪|人物在镜外作出哭泣的姿势，镜中才出现泪滴。把“我是不是一个善良的人”的疑问留在画面里。
 const p=c.actor(247,253,{face:'look',pose:'think'});c.floor();
 oval(c.back,685,234,153,184,wood,5,night);oval(c.back,685,234,142,173,gold,2);
 heart(c.back,689,219,1.55);p.p(c.T(142,'不哭')-.42,'shrug','worry');
 const a=c.T(143,'甘愿');p.p(a-.77,'face','cry',.79);tear(c,690,244,a-.48,.88,1.21);
});together(142,'同情与眼泪','不哭就不像同情吗？');
page(144,144,'prayer');
words(145,145,'letter',[145,'label','第十二句  ·  直译'],[[145,'痛苦被爱'],'line','痛苦被爱，'],[[145,'仅仅'],'answer','仅仅是因为这一个原因吗？']);
scene(146,147,'study',c=>{ // 放下书，迟一点才问
 const p=reader(c,281,260);c.floor();p.p(c.T(146,'停了')-.52,'relax','neutral',.82);
 p.p(c.T(146,'自己问')-.22,'carry','look',.74,{head:-9});
 c.note(666,185,'就这些吗？',c.T(146,'就这些')-.45,gold,45);
 c.note(666,282,'只是想做一个',c.T(147,'只是')-.18,light,33);
 c.note(667,349,'有同情心的人吗？',c.T(147,'同情心')-.53,light,33);
});
scene(148,149,'niagara',c=>{ // 一滴泪变成泉源|泪落下的地方先散开一圈水纹，一道细流再从水纹中引出来。水流的去处留到下一讲。
 const a=c.T(148,'源头'),t=c.T(149,'清泉');
 tear(c,505,92,a-.52,1.23,1.17);
 for(let j=0;j<3;j++){
  const r=oval(c.back,505,221,8,3,sky,3);c.on(r,a+.52+j*.41);c.move(r,a+.56+j*.41,2.07,{attr:{rx:152-35*j,ry:32-8*j}});
 }
 trace(c,c.back,'M491 229C62 335 1015 325 479 487',t-.74,3.66,sky,13);
 trace(c,c.back,'M531 232C111 325 1088 319 527 487',t-.61,3.76,jade,4);
});together(148,'下一讲','这种同情心发源于友谊的清泉。');
words(150,150,'bible',[150,'label','第二章  ·  前十二句'],[150,'main','读完以后的三句话']);
scene(151,152,'tavern',c=>{ // 那张入场券还在手里
 theatre(c);seat(c.back,267,248);c.floor();const p=c.actor(267,248,{pose:'sit',face:'look'});
 const q=stageTicket(c,0,0,.02);c.follow(q,()=>[...wrist(p,1,23,0),-9,.33]);
 p.p(c.T(151,'为什么')-.48,'sit','sad');weep(c,p,c.T(151,'悲惨')-.19,2);
 p.p(c.T(152),'sit','smile');
});together(151,'第一句','为什么为虚构的故事伤心，还把伤心当作乐趣？');
words(153,154,'letter',[153,'label','第二句'],[[153,'人爱'],'quote','人爱的是同情，怜悯离不开眼泪。'],[[153,'痛苦'],'line','所以连痛苦也被爱了。'],[[154,'剧场'],'answer','剧场里的恻隐只叫人去哭。']);
scene(155,156,'grace',c=>{ // 终于把座位空出来|观众不再面向戏台。他从反方向走到身旁的另一人面前，放低身体，伸出手。
 const p=c.actor(670,246,{pose:'sit',face:'neutral'}),q=c.actor(236,235,{face:'sad',pose:'kneel1'});seat(c.back,670,246);c.floor();
 const t=c.T(155,'坐在');p.p(t-.36,'stand','worry');p.turn(c.tl,t+.16,-1,.59);
 p.w(t+.79,368,2.45);p.p(t+3.24,'kneel1','smile',.8,{a1:58,e1:37});q.p(t+3.85,'kneel1','look',.65,{a1:51,e1:37});
 const clasp=()=>[301,314];c.touch(p,1,t+3.92,c.end+.44,clasp,.35);c.touch(q,1,t+3.92,c.end+.44,clasp,.35);
 c.pulse(p,c.T(156)-.37,17);
});together(155,'第三句','真正的怜悯，像基督那样体恤我们的软弱。');
question(157,157,'prayer',[[157,'我为'],'我为别人的苦难流眼泪之后，'],[[157,'做了'],'做了什么？']);
words(158,159,'bible',[158,'label','下一次  ·  第二章中'],[[158,'第十三句'],'line','第十三至二十一句'],[[159,'这种'],'quote','这种同情心发源于友谊的清泉。']);
scene(160,161,'niagara',c=>{ // 清泉流向画外，读者挥手
 c.floor(101,338);const p=c.actor(235,247,{face:'look',pose:'think'});
 oval(c.back,582,151,111,26,sky,3,'#284862');
 trace(c,c.back,'M580 153C186 232 1005 282 596 459',c.T(160,'清泉')-.73,4.28,sky,19);
 p.p(c.T(160,'后来')-.46,'point','look',.67,{head:14});p.p(c.T(161)-.33,'wave','smile');p.say(c.T(161,'拜拜')-.37,.72);
});
