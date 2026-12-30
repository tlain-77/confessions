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
const page=(a,b,g)=>book(a,b,g,'卷三 · 第一章',bookText.slice(a,b+1).join(''));
function bowl(g,x,y,k=1){
 const h=group(g,x,y,0,k);
 path(h,'M-90 -46Q-80 20 0 24Q80 20 90 -46Z',sky,3,'#31455e');
 oval(h,0,-46,90,18,sky,2,'#1c2532');path(h,'M-30 22H30M-51 -4Q0 22 51 -4',light,3);return h;
}
function loaf(g,x,y,k=1){
 const a=group(g,x,y,-6,k);
 path(a,'M-83 18C-99 -23 -45 -59 0 -48C67 -55 109 19 70 36Q-15 51 -83 18Z',gold,3,'#ac7144');
 path(a,'M-53 -32L-36 -4M-19 -46L-2 -11M17 -46L35 -12M54 -32L67 -4',light,6);return a;
}
function pan(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 path(a,'M94 -64L225 -105L229 -92L90 -34M-122 -71Q-104 20 0 23Q104 20 122 -71Z',wood,4,'#594534');
 oval(a,0,-71,122,24,wood,4,'#24202a');return a;
}
function rings(g,x,y,k=1){
 const h=group(g,x,y,0,k);
 for(let i=0;i<9;i++){
  const r=group(h,52*i-208,61*Math.sin(Math.PI*i/8),24*Math.cos(Math.PI*i/8));
  oval(r,0,0,36,i%2?11:19,i===0||i===8?light:wood,6);
 }return h;
}
scene(0,1,'bible',c=>{ // 拿书回看导论中的城门
 c.floor();const p=reader(c,241,250,{face:'smile'});p.say(.31,.93);p.p(1.46,'carry','look',.81,{head:21});
 c.on(arch(c.back,703,420,1.12),c.T(1)-.65);p.p(c.T(1,'地点')-.48,{head:-10},'look');
 c.note(711,92,'迦太基',c.T(1,'地点'),gold,33);
});bg(1,'port');
words(2,3,'letter',[2,'label','卷三的三条线'],[[2,'情欲'],'line','情欲和戏剧'],[[2,'西塞罗'],'line','西塞罗和圣经'],[[2,'摩尼教'],'line','摩尼教和母亲的眼泪']);bg(3,'study');
words(4,5,'carthage2',[4,'label','第一条线  ·  卷三第一章'],[[4,'九句'],'line','九句话，'],[[5,'青年'],'answer','一个青年心里的饥渴。']);
scene(6,7,'brioche',c=>{ // 一碗、一颗心和一副锁链|空碗在左，心形在右。等读者伸手去够心形，金属环才绕上来，预告本章两段的关系。
 const p=c.actor(469,242,{f:-1,face:'neutral'});c.floor();const a=c.T(6,'饿得'),b=c.T(7,'去找'),d=c.T(7,'枷锁');
 c.on(bowl(c.back,216,392),a-.48);p.p(a-.26,'think','look');p.turn(c.tl,b-.76,1,.66);
 c.on(heart(c.back,801,266,1.48),b-.61);p.w(b-.04,659,1.79);p.p(b+1.71,'reach','happy');
 c.on(rings(c.svg,791,284,.55),d-.56);p.p(d-.16,'tense','worry');
});
words(8,8,'bible',[8,'main','通读第一章']);
page(9,9,'carthage2');page(10,10,'letter');page(11,11,'avenue');page(12,13,'brioche');page(14,14,'vanitas');
page(15,16,'melencolia');page(17,17,'grace');page(18,18,'sea');page(19,19,'artofpainting');
page(20,21,'prayer');page(22,23,'starry');
scene(24,25,'brioche',c=>{ // 第一段的食物就在眼前
 const p=c.actor(367,245,{face:'neutral',pose:'cross'});c.floor();
 panel(c.back,603,322,267,17,wood,'#533a28');path(c.back,'M630 341V420M844 341V420',wood,7);
 c.on(loaf(c.back,736,290,.8),c.T(25,'饿得')-.58);
 p.turn(c.tl,c.T(25,'不觉得')-.39,-1,.72);p.p(c.T(25,'只想')-.35,'reach','look');c.pulse(p,c.T(25,'找一个')-.17,14);
});together(24,'第一段  ·  第一至四句','心里很饿，自己却不觉得。');
scene(26,27,'letter',c=>{ // 同一颗心，到了第二段已经被链子缠住
 const p=c.actor(189,245,{face:'look'});c.floor();heart(c.back,681,233,1.9);
 p.w(c.T(26,'扑向')-.85,505,2.13);p.p(c.T(26,'得到')-.29,'give','happy');
 c.on(rings(c.svg,664,257,.81),c.T(27,'戴上')-.56);p.p(c.T(27,'枷锁')-.48,'cross','worry');
});together(26,'第二段  ·  第五至九句','得到了爱，也戴上了枷锁。');
page(28,28,'port');
scene(29,30,'avenue',c=>{ // 只有二十三个字的一扇门|两扇门伴着讲者的“砰”迅速打开，门后只出现一句平平常常的日记。
 const t=c.T(29,'砰'),u=c.T(30,'迦太基');c.sun(507,261,143,t-.42);
 c.note(500,240,'我来到了迦太基。',c.T(30,'我来')-.46,gold,34);c.note(500,321,'像一句日记',u+.92,light,26);
 for(const i of [-1,1]){
  const pivot=group(c.svg,500+398*i,253),g=group(pivot,-198*i,0);panel(g,-198,-194,396,388,wood,'#50372c');panel(g,-168,-165,336,327,wood,'#3a302e');
  dot(g,-148*i,35,11,gold);const swing={angle:0};c.move(swing,t-.14,.52,{angle:1.44},'power3.out');
  c.follow(pivot,()=>{const k=Math.cos(swing.angle);g.setAttribute('transform','scale('+k+' 1) translate('+(-198*i)+' 0)');return [500+398*i,253]});
 }
});
scene(31,32,'port',c=>{ // 城门的一侧升起一口锅
 arch(c.back,240,420,1.24);const t=c.T(31,'后半句'),b=c.T(32,'沸腾');c.floor();
 c.on(pan(c.back,655,324,1.18),t-.54);
 for(let j=0;j<8;j++){const a=b-.05+.39*j;const s=oval(c.back,569+23*j,233,8+j%4,7+j%5,sky,2);
 c.on(s,a,.24);c.move(s,a,1.71,{y:-101,scale:1.42});c.off(s,a+1.24,.46);}
 c.note(648,97,'鼎镬  ·  锅',c.T(32,'这个词')-.73,gold,34);
});bg(32,'tavern');
paired(33,35,'letter','拉丁文里的双关',[34,'sartago','煎锅',[34,'煎锅']],[[34,'迦太基'],'Carthago','迦太基',[34,'迦太基']]);bg(35,'carthage2');
scene(36,37,'starry',c=>{ // 先听见，才看见自己被包围|声音从四周逼近，一圈又一圈落到耳畔。讲到“围在锅当中”，锅沿的前半圈合在读者身前。
 const p=c.actor(500,234,{face:'look'});p.p(c.T(36,'动词')-.26,'think','look');
 const t=c.T(36,'四面');for(let i=0;i<3;i++)for(const f of [-1,1]){
  const s=group(c.back,500+338*f,258);path(s,'M0 -92Q'+(-f*56)+' 0 0 92',i===1?sky:wood,4);
  c.on(s,t+i*.73);c.move(s,t+i*.73,1.92,{x:500+98*f});c.off(s,t+1.51+i*.73);
 }
 const g=group(c.svg);path(g,'M154 345C154 450 846 450 846 345Q808 494 500 495Q192 494 154 345Z',wood,4,'#583e34');
 c.on(g,c.T(37,'自己')-.45);p.p(c.T(37,'自己')-.21,'open','wow');
});
words(38,38,'tavern',[38,'label','罪恶恋爱'],[[38,'不法'],'line','不法的、可耻的爱'],[[38,'这座城'],'quote','这座城里到处都在烧。']);
scene(39,40,'avenue',c=>{ // 橱窗外的声音
 const p=c.actor(346,240,{face:'neutral'});p.p(c.T(39,'我周围')-.25,'think','look');c.floor();
 const b=panel(c.back,558,120,247,244,sky,'#273036');c.on(b,c.T(40)-.43);c.off(b,c.T(40,'围着')-.39);
 const a=c.T(40,'响在');for(let i=0;i<3;i++)trace(c,c.back,'M'+(433+i*43)+' 160q65 53 0 107',a-.91+i*.17,.45,gold,3);
 p.p(a-.2,'tense','worry');
});together(39,'第一句的三个字','我周围');
scene(41,43,'schoolmistress',c=>{});
scene(44,45,'station',c=>{ // 话从旁人的嘴里传到自己嘴里|先由身边两个人轮流开口。几拍以后，中间刚到城里的人也用同一种节奏说话。
 c.floor();const q=c.actor(258,236,{face:'smile'}),r=c.actor(766,242,{f:-1,face:'look'}),p=c.actor(493,223,{f:-1,face:'neutral'});
 const b=c.T(45,'说什么'),d=c.T(45,'追什么'),u=c.T(45,'长成');
 q.say(b-.25,1.1);q.p(b-.39,'give','happy');p.p(b,'think','look');
 r.say(d-.17,1.25);r.p(d-.4,'point','smile');p.turn(c.tl,d-.52,1,.55);
 p.p(u-.59,'point','smile');p.say(u-.16,1.19);
 c.note(483,94,'他的口音',u-.52,gold,32);
});
page(46,46,'letter');
scene(47,47,'tavern',c=>{ // 锅在外面，火在里面|锅留在舞台一侧。另一侧的人低头，火光从胸前透出来。
 pan(c.back,242,323,1.13);const p=c.actor(718,266,{pose:'think',face:'look',f:-1});c.floor();
 const t=c.T(47,'心里');p.p(t-.27,'pray','worry',.66,{head:26});c.pulse(p,t,22);
 lamp(c,c.back,719,329,1.19,c.T(47,'里面')-.49);
 c.note(283,135,'锅在外面',c.T(47,'锅在')-.4,sky,35);c.note(706,106,'火在里面',c.T(47,'火在')-.46,gold,35);
});
words(48,48,'study',[48,'label','第二句  ·  直译'],[[48,'我还没有'],'line','我还没有在爱，'],[[48,'可是'],'key','可是我爱爱。']);
scene(49,49,'letter',c=>{ // 两个爱，各有一根引线|保留“我爱爱”的词序，第一根引线指向动词，第二根引线指向作为对象的爱。
 const a=c.T(49,'一个是动词'),b=c.T(49,'不定式');
 c.note(394,184,'我',0,light,72);c.note(500,184,'爱',.29,gold,72);c.note(606,184,'爱',.51,jade,72);
 trace(c,c.svg,'M500 215Q480 290 301 311',a-.68,.75,gold,4);c.note(281,371,'在爱  ·  动词',a,gold,39);
 trace(c,c.svg,'M606 216Q646 275 740 311',b-.69,.75,jade,4);c.note(752,371,'爱这件事本身',b,jade,38);
});
words(50,51,'prayer',[50,'label','第二句  ·  后半句'],[[50,'由于'],'line','由于内心的渴望，'],[[50,'我更恨'],'answer','我更恨自己渴望得还不够。']);
scene(52,53,'melencolia',c=>{ // 越往里，缺口越深
 c.note(500,86,'内心的渴望',c.T(52,'内心')-.41,light,34);
 const a=c.T(52,'更隐秘');for(let j=0;j<4;j++)c.on(heart(c.back,501,294,3.92-j*.94,['#8e503f','#6b443e','#4d3937',night][j]),a-.71+j*.84);
 c.note(493,437,'更深的缺乏',c.T(53,'更深')-.28,gold,32);
});
words(54,54,'vanitas',[54,'line','不但想爱，'],[[54,'还想'],'answer','还想更想爱。'],[[54,'不够浓'],'quote','不够浓，不够烈。']);
scene(55,56,'cafe',c=>{ // 对面的人渐渐淡去，心跳还在|起初两个人相对而立。讲者说到“心跳”时，听者已经只顾着看自己的心。
 c.floor();const p=c.actor(330,254,{face:'smile'}),q=c.actor(679,248,{f:-1,face:'happy'});
 p.p(c.T(55,'谈恋爱')-.43,'give','smile');q.p(c.T(55,'谈恋爱')+.3,'give','happy');
 const a=c.T(56,'对面');q.fade(c.tl,a-.16,.22,1.05);p.p(a+.14,'pray','look',.71,{head:25});c.pulse(p,c.T(56,'心跳')-.63,20);
});together(55,'一个人的疑问','人怎么会爱渴望本身呢？');
words(57,58,'bible',[57,'label','从感受回到神的律法'],[57,'line','自己正在爱着'],[[58,'做了'],'quote','我们做了什么？'],[[58,'想要'],'answer','我们想要什么？']);
words(59,59,'letter',[59,'label','《海德堡要理问答》  ·  第 113 问'],[[59,'第十条'],'line','第十条诫命'],[[59,'不可贪恋'],'key','不可贪恋']);
words(60,61,'dewitte',[60,'label','第 113 问  ·  回答大意'],[[60,'一丝'],'quote','连一丝一毫违背神诫命的念头'],[[60,'欲望'],'quote','或欲望都不该起。'],[61,'answer','全心恨恶一切的罪，喜爱一切的义。']);
scene(62,63,'prayer',c=>{ // 一团乱线随着低头的动作显出来
 const p=c.actor(326,261,{pose:'open',face:'look'});c.floor();p.p(c.T(62,'浪漫')-.22,'think','worry');
 p.p(c.T(63,'神面前')-.73,'kneelPray','sad',.92);
 trace(c,c.svg,'M591 291C873 300 614 81 603 229C580 423 898 362 767 214C682 155 579 292 766 327Q869 347 891 243',c.T(63,'承认')-.64,2.78,clay,5);
});together(62,'在神面前承认','我的渴望本身已经乱了。');
page(64,64,'avenue');page(65,66,'brioche');page(67,67,'vanitas');
words(68,69,'letter',[68,'label','第三句  ·  第一段'],[[69,'我追求'],'quote','我追求恋爱的对象，只想恋爱。'],[[69,'我恨生活'],'line','我恨生活的平凡，'],[[69,'恨没有'],'answer','恨没有陷阱的道路。']);
words(70,70,'study',[70,'label','拉丁文的意思'],[[70,'找一样'],'line','我在找一样东西来爱，'],[[70,'我爱的是'],'answer','我爱的是爱本身。']);
scene(71,71,'artofpainting',c=>{ // 一个人的舞台|台上明明有两个人，到了“真正想演”，光只跟着一个人走，台上剩下的是恋爱这出戏。
 c.floor();const a=c.actor(382,243,{face:'smile',pose:'give'}),b=c.actor(647,239,{f:-1,face:'happy',pose:'give'});
 const u=c.T(71,'舞台'),d=c.T(71,'真正');
 for(const i of [0,1]){
  const g=group(c.svg,i?940:60,60,0,1);path(g,i?'M0 0H-170Q-154 130 -57 240L-81 377H0Z':'M0 0H170Q154 130 57 240L81 377H0Z',clay,3,'#6a3033');
  c.on(g,u-.7);
 }
 b.fade(c.tl,d-.6,.12,.6);a.w(d-.5,488,1.24);a.p(d+.68,'open','grin');
 c.sun(497,178,144,d-.28);c.note(492,99,'恋爱',c.T(71,'恋爱这出')-.49,gold,39);
});
words(72,72,'dawn',[72,'label','我恨生活的平凡'],[[72,'拉丁文'],'line','平凡'],[[72,'本意'],'answer','安稳，没有忧虑']);
function road(c,hole=false){
 c.floor(82,548);c.floor(739,923);
 const lid=path(c.back,'M548 420H739',wood,3);
 const pit=path(c.back,'M548 420L571 490H716L739 420',clay,4,'#482b2c');
 if(hole)lid.remove();else pit.remove();
 return lid;
}
scene(73,74,'avenue',c=>{ // 平整的路变成有缺口的路
 const lid=road(c),p=c.actor(182,224,{face:'tired'});p.w(.45,463,4.29);p.p(c.T(73,'受不了')-.54,'cross','frown');
 const t=c.T(74,'陷阱');c.off(lid,t-.71);trace(c,c.back,'M548 420L571 490H716L739 420',t-.82,.96,clay,5);
 p.p(t-.33,'think','wow',.43,{head:30});c.note(670,257,'会伤人',c.T(74,'会伤人')-.58,clay,33);
});
scene(75,76,'wanderer',c=>{ // 同一处陷阱，两个人的脚步|路上同一个坑，右侧的人往后躲，左侧的人却凑上去看。第七句仍用这处缺口。
 road(c,true);const p=c.actor(174,221,{face:'tired'}),q=c.actor(811,212,{f:-1,face:'look',c:sky});
 const t=c.T(75,'一般');q.p(t-.4,'tense','worry');q.turn(c.tl,t+.21,1,.45);q.w(t+.71,924,1.12);
 p.w(c.T(75,'却恨')-.42,487,3.24);p.p(c.T(76,'至少')-.57,'reach','look',.82,{head:29});c.pulse(p,c.T(76,'还活着')-.66,16);
});
words(77,77,'rainy',[77,'line','一个心里发空的人'],[[77,'危险'],'quote','会故意去找危险、刺激的事，'],[[77,'证明'],'answer','来证明自己的存在。']);
verse(78,78,'bible','传道书 6:7','人的劳碌都为口腹，心里却不知足。');
scene(79,79,'money',c=>{ // 越填越大的洞|每投入一枚钱，洞口就张大一点。最后一枚也落下去，里面仍然是空的。
 const g=oval(c.back,499,359,87,25,wood,3,night);
 for(let i=0;i<4;i++){
  const t=.14+i*.89,d=oval(c.svg,504+i*3,74,20,20,gold,3,'#7e5830');c.on(d,t,.18);c.move(d,t,.75,{y:282},'power2.in');c.off(d,t+.71,.12);
  c.move(g,t+.61,.46,{attr:{rx:118+40*i,ry:33+12*i}});
 }
});
book(80,81,'brioche','卷三 · 第一章',bookText[80].replace('第二段，','')+bookText[81]);page(82,82,'melencolia');
words(83,84,'letter',[83,'label','第三句  ·  第二段'],[84,'line','滋养的粮食'],[[84,'里面'],'answer','里面的食物']);
scene(85,86,'brioche',c=>{ // 手里空着，碗里也空着
 c.floor();const p=c.actor(301,248,{face:'sad',pose:'pray'});bowl(c.back,705,373,1.45);
 c.sun(694,144,117,c.T(85,'饿的是')-.37);
 p.p(c.T(86,'心一沉')-.46,'bow','tired');p.turn(c.tl,c.T(86,'并不感觉')-.6,-1,.72);p.p(c.T(86,'却')-.31,'cross','neutral');
});together(85,'第三句','但我并不感觉这种饥渴。');
words(87,88,'bible',[87,'label','不朽的粮食'],[[87,'神自己'],'line','神自己'],[88,'quote','并非我已饱饫这种粮食。'],[[88,'吃饱'],'short','饱饫  ·  吃饱']);
scene(89,90,'vanitas',c=>{ // 一碗水慢慢见底|碗内的一圈水越来越小，“无味”两个字也随之转淡，让“越空”和“越无味”同时发生。
 bowl(c.back,279,343,1.71);const a=oval(c.svg,279,265,143,27,sky,2,'#5691aa');
 const t=c.T(89,'越缺乏');c.move(a,t,4.71,{attr:{rx:7,ry:1},opacity:0});
 const s=c.note(716,282,'无味',c.T(89,'无味')-.81,light,58);c.move(s,c.T(90,'越空')-.41,1.81,{opacity:.47});
 c.note(283,142,'越空',c.T(90,'越空')-.67,gold,39);
});together(89,'原文里相连的两个词','越空，就越觉得没有味道。');
scene(91,92,'doctor',c=>{ // 面包原封不动|有人把面包送来，病人摆手转开，端面包的人站住。吃不下这件事本身就是病。
 c.floor();const p=c.actor(667,262,{face:'tired',f:-1,pose:'kneel1'}),q=c.actor(219,248,{pose:'carry',face:'worry',c:sky});
 const b=loaf(q.root,0,0,.51);q.hold(b,1,0,-18,0);gsap.set(b,{opacity:1});q.w(.61,487,2.91);q.p(3.46,'give','worry');
 p.p(c.T(91,'不想吃饭')-.29,'kneel1','tired',.68,{head:18,a1:63,e1:75});
 q.p(c.T(92)-.39,'carry','sad');p.p(c.T(92,'病')-.49,'kneel','sad');
});together(91,'讲者的比喻','不想吃，本身就是病。');
words(93,93,'rain',[93,'line','越缺神，越不想要神，'],[[93,'越不想要越'],'answer','越不想要，越觉得没有味道。']);
verse(94,94,'sea','诗篇 42:1','神啊，我的心切慕你，如鹿切慕溪水。');
verse(95,95,'sunbeams','马太福音 5:6','饥渴慕义的人有福了！因为他们必得饱足。');
scene(96,97,'breakfast',c=>{ // 还是那块面包，这次先转身|同一位病人面对同一块面包。最后只让他转过头、伸出手，回应“先让他感觉到饿”。
 c.floor();const q=c.actor(296,239,{pose:'carry',face:'smile',c:sky}),p=c.actor(611,241,{face:'tired',pose:'kneel'});
 const b=loaf(q.root,0,0,.52);q.hold(b,1,0,-18,0);gsap.set(b,{opacity:1});
 q.p(c.T(96,'喂饱')-.56,'give','smile');p.p(c.T(96,'不到')-.28,'kneelPray','worry');
 const t=c.T(97,'怜悯');c.sun(433,215,113,t-.31);p.turn(c.tl,t+.21,-1,.67);p.p(c.T(97,'感觉')-.67,'kneel1','look',.84,{a1:81,e1:4,head:-10});
});
page(98,99,'melencolia');
words(100,101,'doctor',[100,'label','第四句的诊断'],[[100,'诊断'],'big','病'],[101,'line','我的心灵患着病。'],[[101,'直译'],'quote','灵魂不太健康。']);
scene(102,103,'rainy',c=>{ // 从中心向外散开的线条
 const t=c.T(102,'向外');heart(c.back,502,263,2.76,night);
 for(let j=0;j<6;j++){
  const q=group(c.svg,500,259,60*j);trace(c,q,'M63 0Q97 -20 133 0T206 0',t+.31*j,1.35,clay,3);
 }
 c.note(854,298,'往外找',c.T(103,'往外找')-.46,gold,32);
});together(102,'向外流注','把自己抛到外面去。');
words(104,105,'letter',[104,'label','可怜地渴求物质的刺激'],[[104,'原文'],'line','渴求  ·  刺激'],[105,'quote','被摸得到、看得到的东西'],[[105,'抓一抓'],'answer','抓一抓，挠一挠。']);
scene(106,106,'cafe',c=>{ // 抓痒只舒服了一小会儿
 const p=c.actor(474,269,{pose:'cross',face:'worry'});c.floor();const a=c.T(106,'拼命');
 p.p(a-.39,{a1:24,e1:96,a2:48,e2:117},'tired');for(let j=0;j<5;j++)p.p(a+.22+j*.29,{a1:j%2?24:11,e1:j%2?99:127},null,.28);
 p.p(c.T(106,'舒服')-.42,'cross','content');p.p(c.T(106,'更痒')-.45,'tense','worry');
});
scene(107,107,'tavern',c=>{ // 一次次伸手，还是差一点
 c.floor();const p=c.actor(251,238,{face:'worry'});for(const [i,s] of ['找爱','找戏','找刺激'].entries()){
  const t=c.T(107,s);c.note(551+153*i,245,s,t-.37,light,34);
  p.p(t-.36,'reach','look',.36);p.p(t+.08,'tense','worry',.37);
 }
 p.p(c.T(107,'挠不到')-.52,'face','sad');
});together(107,'爱、戏和刺激','挠一个挠不到的痒。');
words(108,108,'study',[108,'label','第四句的转折'],[[108,'物质'],'line','但物质没有灵魂，'],[[108,'人们'],'answer','人们也不会爱的。']);
scene(109,112,'avenue',c=>{});
scene(113,114,'avenue',c=>{ // 越过旧街的石头，抬头寻找生命
 c.floor();const p=c.actor(234,245,{face:'look',pose:'think'});arch(c.back,702,420,1.23);
 path(c.back,'M363 418L384 377L421 365L467 380L491 418Z',sky,3,'#484751');
 p.p(c.T(113,'死东西')-.45,'bow','neutral');p.p(c.T(113,'生命')-.43,'stand','look',.65,{head:-18});
 p.w(c.T(114,'被造的')-.55,595,2.14);c.sun(703,199,119,c.T(114,'造物')-.82);p.p(c.T(114,'造物')-.31,'pray','content');
});
book(115,115,'bible','卷一 · 第一章','你造我们是为了你，我们的心如不安息在你的怀中，便不会安宁。');
scene(116,116,'wanderer',c=>{ // 来回张望
 c.floor();const p=c.actor(277,238,{face:'worry'});p.w(.21,618,2.54);p.turn(c.tl,2.84,-1,.62);p.p(3.54,'shrug','look');
});
page(117,117,'grace');
scene(118,118,'letter',c=>{ // 两颗心相向移动
 const t=c.T(118,'被爱'),a=heart(c.back,237,251,1.83),b=heart(c.back,763,251,1.83,'#977640');
 c.on(a,t-.8);c.on(b,t-.26);c.move(a,t+.34,1.41,{x:393});c.move(b,t+.34,1.41,{x:607});
 c.note(390,389,'爱',t+.37,gold,34);c.note(610,389,'被爱',t+.64,light,34);
});together(118,'第五句','爱与被爱，已经很甜了。');
scene(119,119,'angelus',c=>{ // 两只婚戒有了家|屋顶从中间架起，两只圆环保持相扣的位置，落在同一片屋檐下。
 const t=c.T(119,'身体'),d=c.T(119,'婚姻');
 c.on(oval(c.back,438,291,91,91,gold,7),t-.78);c.on(oval(c.back,562,291,91,91,light,7),t-.25);
 trace(c,c.svg,'M241 414V205L500 65L759 205V414Z',d-2.58,2.36,wood,6);
});
words(120,121,'study',[120,'label','他老实地交代'],[121,'quote','心里想被爱，也要得到对方的身体。'],[[121,'那时候'],'answer','那时候他不在婚姻里。']);
page(122,122,'sea');page(123,123,'artofpainting');
scene(124,125,'niagara',c=>{ // 从泉眼流入水道
 const g=group(c.back,475,140);oval(g,0,0,73,25,sky,4,'#24495e');
 trace(c,c.back,'M473 140C-14 227 913 321 265 463',c.T(124,'清泉')-.92,3.8,sky,37);
 for(let i=0;i<6;i++)trace(c,c.back,'M'+(476+5*i)+' 126C48 222 954 331 '+(278+4*i)+' 460',c.T(125,'污垢')-1.5+i*.12,1.52,'#754634',6);
});together(124,'第六句  ·  第一层','友谊的清泉被弄脏了。');
scene(126,127,'dawn',c=>{ // 日光还在，雾从前面过|先让光亮起来，一层层雾才从眼前飘过去。太阳留在原处，说明阴霾遮住了光辉。
 const t=c.T(127,'阴霾'),d=c.T(127,'太阳');
 c.sun(500,258,123,c.T(126,'友谊')-.31);c.on(dot(c.back,500,258,88,gold),c.T(126,'友谊')-.21);
 for(let j=0;j<7;j++){
  const f=oval(c.svg,213,154+j*35,188,42,'none',0,'#56596a');
  c.on(f,t+j*.44,.92,.38);c.move(f,t+j*.44,5.27,{x:271+j*7});
 }
 c.note(501,459,'太阳还在',d-.4,light,32);
});bg(127,'rain');together(126,'第六句  ·  第一层','柔情的阴霾掩盖了友谊的光辉。');
words(128,129,'letter',[128,'label','第六句  ·  第二层'],[[128,'里面'],'line','知道自己里面的光景'],[[129,'竭力'],'answer','竭力装点出温文尔雅的态度']);
function shirt(g,x,y,k=1){
 const h=group(g,x,y,0,k);
 path(h,'M-67 -111L-159 -61L-123 11L-82 -9V122H82V-9L123 11L159 -61L67 -111Z',light,3,'#5e8495');
 path(h,'M-62 -111L-22 -46L0 -83L22 -46L62 -111M0 -83V120M22 -21H66V23L45 38L22 23Z',light,2);
 for(let j=0;j<4;j++)dot(h,9,-37+j*39,3,light);return h;
}
scene(130,131,'bedroom',c=>{ // 熨平衬衫上的褶皱|熨斗滑过衣襟，经过一处才消失一道皱纹，动作止在最后一粒扣子旁。
 const h=shirt(c.back,524,266,1.31),q=c.T(131,'熨衬衫');
 const iron=group(c.svg,461,250);path(iron,'M-39 13H42Q20 -17 -35 -17ZM-27 -17V-33H9L24 -15',wood,4,night);
 for(let i=0;i<4;i++){
  const l=path(h,'M-62 '+(i*23-5)+'l19 -5 24 5',sky,3);c.off(l,q-.3+i*.3,.25);
 }
 c.on(iron,q-.8);c.move(iron,q-.42,1.38,{y:371});c.off(iron,q+1.1);
});together(130,'温文尔雅','优雅，有教养，像一个体面的城里人。');
scene(132,133,'cafe',c=>{ // 一件衬衫遮住一团乱线
 trace(c,c.back,'M350 266Q771 53 519 269T501 195T385 326Q571 414 597 234Q620 180 402 267',.15,2.3,clay,6);
 const h=shirt(c.svg,487,232,1.24),t=c.T(132,'体面');
 c.on(h,t-.63);c.move(h,t-.52,1.01,{y:266});
 c.note(503,476,'别人看见的那个自己',c.T(133,'别人')-.61,light,30);
});
page(134,134,'avenue');
words(135,135,'letter',[135,'label','第七句  ·  原文的意思'],[[135,'我扑进'],'line','我扑进了爱里，'],[[135,'巴不得'],'answer','巴不得被它抓住。']);
scene(136,137,'wanderer',c=>{ // 回到同一个陷阱|这次身后没有人推，走到缺口仍多迈了一步。锁环贴着手腕合拢，让观众看到他是甘愿的。
 road(c,true);const p=c.actor(216,214,{face:'look'});heart(c.back,649,277,1.47);
 const a=c.T(136,'现在'),b=c.T(136,'自己'),d=c.T(137,'亲手');
 p.w(a-.45,485,1.86);p.w(b-.24,631,1.13);p.p(b+.88,'carry','happy',.45,{jump:60});p.p(c.T(137,'甘愿')-.46,'carry','smile',.65,{jump:60});
 for(const j of [1,2]){const g=c.follow(group(c.svg),()=>wrist(p,j));c.on(oval(g,0,0,12,16,wood,5),d-.34+j*.28);}
});bg(137,'vanitas');
verse(138,138,'bible','罗马书 6:16  ·  节选','岂不晓得你们献上自己作奴仆，','顺从谁，就作谁的奴仆吗？');
words(139,140,'starry',[139,'line','你把自己交给谁，'],[[139,'你就是'],'quote','你就是谁的奴仆。'],[[140,'他就'],'answer','爱的俘虏']);
page(141,141,'prayer');
scene(142,143,'sunbeams',c=>{ // 从讲自己的事转向神
 c.floor();const p=reader(c,500,245,{f:-1});p.p(c.T(142,'说自己')-.42,'carry','worry',.77,{head:24});
 const t=c.T(143,'转过头');p.turn(c.tl,t-.64,1,.78);p.p(t,'pray','content',.76,{head:-14});c.sun(768,160,118,t-.5);
 c.note(761,332,'我的天主',c.T(143,'我的天主')-.23,gold,32);c.note(761,386,'我的慈爱',c.T(143,'我的慈爱')-.33,light,32);
});together(142,'第八句','再一次直接喊出“我的天主”。');
scene(144,145,'brioche',c=>{ // 苦胆落入甜味|轻轻撒出的几滴落进蜜里，水面先泛起涟漪，再慢慢转色。
 bowl(c.back,494,397,2.46);const s=oval(c.back,494,284,206,36,gold,3,'#cb8943'),t=c.T(144,'轻轻');
 for(let j=0;j<6;j++){
  const x=369+49*j,at=t-.56+j*.47;
  const d=dot(c.svg,x,75+j%2*16,8,'#adbc77');c.on(d,at,.21);c.move(d,at,.84,{y:210-16*(j%2)},'power2.in');c.off(d,at+.8,.11);
  const r=oval(c.svg,x,285,4,2,light,2);c.on(r,at+.79,.1);c.move(r,at+.8,.74,{attr:{rx:58,ry:13}});c.off(r,at+1.14,.49);
 }
 c.move(s,c.T(145,'极苦')-.51,2.27,{attr:{fill:'#747343'}});
});together(144,'撒下苦胆','撒种子、洒水那样，轻轻地撒。');
words(146,146,'melencolia',[146,'label','下一句里的苦'],[[146,'猜忌'],'line','猜忌  ·  怀疑  ·  忧惧'],[[146,'愤恨'],'warm','愤恨  ·  争吵']);
verse(147,148,'bible','箴言 5:3–4','因为淫妇的嘴滴下蜂蜜，她的口比油更滑，','至终却苦似茵陈，快如两刃的刀。');
words(149,149,'sunbeams',[149,'line','这苦是神撒的，'],[[149,'是神的慈爱'],'answer','是神的慈爱。']);
paired(150,151,'letter','回到卷二第七章',[[150,'赦免'],'犯过的罪','赦免',[150,'犯过']],[151,'没犯过的罪','拦阻',[151,'拦住']]);
scene(152,152,'vanitas',c=>{ // 举起的杯停在半路|杯子已从手中举起。说到“神不让他”，手腕在嘴边停一下，杯子被放低。
 c.floor();const p=c.actor(416,269,{face:'look',pose:'carry'});
 const b=group(p.root);path(b,'M-21 -32H21L16 14H-16Z',sky,3,'#896638');path(b,'M-20 -23H20',gold,3);p.hold(b,1,0,0,0);gsap.set(b,{opacity:1});
 p.p(.67,{a1:47,e1:94,head:7},'look',1.47);
 const t=c.T(152,'神不让');p.p(t-.54,{a1:41,e1:112},'worry',.6);p.p(t+.69,'stand','sad',1.57,{head:17});
 c.note(711,177,'糖水？',.35,gold,34);c.note(711,254,'毒药',c.T(152,'毒药')-.4,clay,44);
});
page(153,154,'starry');
scene(155,156,'melencolia',c=>{ // 三件刑具逐一对照
 const a=c.T(155,'桎梏'),b=c.T(156,'枷锁'),t=c.T(156,'鞭打');
 c.on(rings(c.back,234,255,.53),a-.53);c.note(234,392,'桎梏',a-.38,light,32);
 const s=group(c.back,500,266);panel(s,-86,-49,172,98,wood,'#654331');oval(s,0,0,39,39,gold,4,night);path(s,'M-83 0H-39M39 0H83',wood);
 c.on(s,b-.36);c.note(500,392,'枷锁',b,light,32);trace(c,c.back,'M751 326Q885 119 751 171Q624 223 806 253',t-.72,1.21,clay,7);c.note(759,392,'铁鞭',t+.11,clay,32);
});together(155,'第九句','他用了哪几个词？');
words(157,157,'letter',[157,'label','得到了爱'],[[157,'神秘'],'line','神秘地'],[[157,'暗中'],'answer','暗中的、偷偷的']);
scene(158,159,'tavern',c=>{ // 笑着戴上去|两只手向前，腕上的圆环扣紧。说到“他是笑的”，让笑容和锁环同时留到切镜。
 c.floor();const p=c.actor(481,283,{face:'neutral'});p.p(c.T(158,'享受是真的')-.65,'give','smile');
 const a=c.T(158,'桎梏也');for(let j=1;j<=2;j++){
  const h=c.follow(group(c.svg),()=>wrist(p,j));const b=oval(h,0,0,25,27,wood,5);c.on(b,a-.56+j*.23);c.move(b,a+j*.26,.62,{attr:{rx:14,ry:17}});
 }
 p.p(c.T(159,'最可怕')-.45,'carry','smile');p.p(c.T(159,'笑')-.64,{head:-7},'happy');
});together(158,'享受的桎梏','享受是真的，桎梏也是真的。');
scene(160,161,'vanitas',c=>{ // 每说一种痛苦，链子就响一下|五次轻摆落在五个词的字头上。锁链的声音由画面提示，保留讲者的原声。
 const g=rings(c.back,500,272,1.24);
 for(const [j,s] of ['猜忌','怀疑','忧惧','愤恨','争吵'].entries()){
  const t=c.T(160,s);c.note(166+167*j,141,s,t-.38,light,32);c.move(g,t-.16,.21,{rotation:(j%2?-1:1)*6,svgOrigin:'0 0',yoyo:true,repeat:1});
 }
 trace(c,c.svg,'M217 407Q454 366 790 416',c.T(161,'烧红')-.61,1.26,clay,6);
});
verse(162,162,'bible','罗马书 6:23','因为罪的工价乃是死，','惟有神的恩赐，在我们的主基督耶稣里，乃是永生。');
words(163,163,'easter',[163,'line','罪给的工钱'],[[163,'神给的'],'answer','神给的是在基督里的永生。']);
scene(164,165,'dawn',c=>{ // 链子分开，中间留出一条路
 const a=rings(c.back,388,309,.51),b=rings(c.back,612,309,.51),t=c.T(164,'救了');
 c.on(arch(c.back,500,420,1.12),t-.97);c.sun(504,218,144,t-.74);
 c.move(a,t-.72,1.5,{x:143});c.move(b,t-.72,1.5,{x:857});c.note(500,88,'卷八',c.T(165,'卷八')-.6,gold,38);
});
words(166,166,'letter',[166,'label','第一章读完了'],[166,'main','三句话']);
scene(167,168,'carthage2',c=>{ // 心在锅里，火在心里
 const a=c.T(167,'一口');pan(c.back,461,380,1.57);const h=heart(c.svg,460,159,1.8);
 c.on(h,a-.48);c.move(h,a,1.31,{y:241});lamp(c,c.svg,465,384,1.05,c.T(168,'渴望')-.73);
});together(167,'第一句','我还没有爱上什么，但渴望爱。');
words(169,169,'brioche',[169,'label','第二句'],[[169,'渴的'],'line','他渴的其实是神。'],[[169,'并不感觉'],'quote','但我并不感觉这种饥渴。'],[[169,'越缺'],'answer','越缺，越无味。']);
scene(170,171,'grace',c=>{ // 锁环没有遮住照在身上的光
 const a=c.T(170,'得到了'),b=c.T(171,'慈爱');const p=c.actor(318,241,{face:'smile',pose:'open'});
 c.on(heart(c.back,681,284,1.92),a-.64);c.on(rings(c.svg,665,309,.71),c.T(170,'戴上')-.42);p.p(a+.41,'think','worry');
 c.sun(325,188,132,b-.41);p.p(b+.24,'pray','content',.8,{head:-11});
});together(170,'第三句','神的慈爱没有离开他。');
question(172,173,'prayer',[173,'我心里有没有哪一块地方，'],[[173,'明明'],'明明是渴的，'],[[173,'却不感觉'],'我却不感觉这种饥渴？']);
words(174,175,'bible',[174,'label','下一次  ·  卷三第二章'],[[174,'三十一句'],'line','三十一句，分上中下三讲。']);
book(176,176,'pollice','卷三 · 第二章',bookText[176]);
scene(177,177,'tavern',c=>{ // 读者身旁的舞台帷幕稍稍拉开
 const p=c.actor(245,249,{face:'look',pose:'point'});c.floor();
 for(const i of [-1,1]){const x=696+i*87,g=panel(c.back,x-87,108,174,310,clay,'#672a35');
 c.move(g,c.T(177,'戏剧')-.51,1.36,{x:i*79});}
 p.p(c.T(177,'下次')-.25,'wave','smile');p.say(c.T(177,'拜拜')-.29,.63);
});
