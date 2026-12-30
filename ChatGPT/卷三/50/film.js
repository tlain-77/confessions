const honey='#f2ce85',jade='#9dc8b5',clay='#d98970',night='#222731',walnut='#684734';
const panel=(g,x,y,width,height,stroke=wood,fill=night,rx=6,w=2.5)=>mk('rect',{x,y,width,height,rx,stroke,fill,'stroke-width':w},g);
function trace(c,g,d,t,dur,col=honey,w=3){
 const line=path(g,d,col,w),len=line.getTotalLength();
 line.setAttribute('stroke-dasharray',len+' '+len);
 line.setAttribute('stroke-dashoffset',len);
 c.on(line,t,.04);return c.move(line,t,dur,{attr:{'stroke-dashoffset':0}});
}
function reader(c,x,h=266,o={}){
 const p=c.actor(x,h,{pose:'carry',face:'look',extra:{head:21},...o});
 const b=bookH(p.root,h/455);p.hold(b,2,10,-5,-4);
 gsap.set(b,{opacity:1});return p;
}
// 第二章中。开场是一滴泪，结尾再问这滴泪是为谁流的。
const page=(a,b,art)=>book(a,b,art,'卷三 · 第二章',bookText.slice(a,b+1).join(''));
function stool(c,x,h=237){
 const y=420-h*.226;
 panel(c.back,x-35,y-2,70,11,wood,walnut,3);
 path(c.back,'M'+(x-27)+' '+(y+7)+'V418M'+(x+27)+' '+(y+7)+'V418',wood,5);
}
function curtain(c,x,y,k=1){
 const g=group(c.back,x,y,0,k);
 panel(g,-155,-106,310,206,wood,night,4);
 path(g,'M-153 -104V96H-102L-115 27Q-54 -27 -56 -104ZM153 -104V96H102L115 27Q54 -27 56 -104Z',clay,2,'#793e40');
 path(g,'M-152 -103Q-50 -49 0 -87Q52 -49 152 -103M-134 23H-112M134 23H112',honey,4);
 panel(g,-164,97,328,13,wood,walnut,3);
 return g;
}
function tear(g,x,y,k=1){
 const d=group(g,x,y,0,k);
 path(d,'M0 -48C-7 -32 -32 -3 -31 13Q-29 45 0 43Q35 40 31 10C30 -6 8 -30 0 -48Z',sky,3,'#386582');
 path(d,'M-10 -3Q-25 14 -11 25',light,3);
 return d;
}
function spring(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 path(a,'M-162 14C-93 56 -66 -22 -14 11S64 51 117 7Q143 -9 173 -2M-132 53Q-102 70 -46 43M23 62Q72 72 113 43',sky,4);
 path(a,'M-92 7L-123 -40L-112 -104L-59 -152L8 -91L29 -28L-10 7L-34 0L-52 -36L-58 1Z',wood,3,'#51443e');
 path(a,'M-68 -5C-48 -72 40 -19 70 22M-46 0C-29 -47 38 2 47 24',jade,4);
 return a;
}
function joinHands(c,l,r,a,b){
 const joint=()=>{
   const point=p=>p.at(p.geom(p.st).sh,p.st);
   const [x,y]=point(l),[u,v]=point(r);
   return [(x+u)/2,(y+v)/2+14];
 };
 c.touch(l,1,a,b,joint,.36);c.touch(r,1,a,b,joint,.36);return joint;
}
function token(g,x,y,name,t,c,col=light){
 const a=group(g,x,y);panel(a,-95,-51,190,102,wood,night,7);
 c.note(0,0,name,.09,col,34,a);c.on(a,t);return a;
}
scene(0,1,'study',c=>{
 const p=reader(c,329);c.floor(140,858);p.p(.19,'give','smile');p.say(.41,1.07);
 p.p(1.83,'carry','look',.73,{head:19});c.note(694,149,'第二章',c.T(1,'第二章')-.42,honey,40);
 c.note(694,250,'前十二句',c.T(1,'前十二句')-.19,light,36);
 p.p(c.T(1,'奥古斯丁')-.16,'give','neutral');
});
question(2,2,'letter',[2,'人为什么愿意为虚构的悲惨故事流泪，'],[[2,'还把'],'还把伤心当作乐趣？']);
scene(3,3,'hands',c=>{
 const t=c.T(3,'眼泪');const d=tear(c.svg,0,0,1.37);c.on(d,t-1.22);
 c.follow(d,s=>[505,148+161*ease((s-t+.93)/1.64),0,1.29]);
 c.note(190,229,'仁爱',c.T(3,'仁爱')-.42,light,39);c.note(811,229,'怜悯',c.T(3,'怜悯')-.38,light,39);
 c.note(507,84,'同情',c.T(3,'同情')-.47,light,39);
 const ring=oval(c.back,505,377,97,13,sky,3);c.on(ring,t+.47,.38);c.off(ring,t+1.54,.68);
});
together(3,'上一讲的答案','仁爱、同情、怜悯离不开眼泪。');
words(4,5,'niagara',[4,'label','第二章  ·  第十三至二十一句'],[5,'line','这种同情心是从哪里来的？'],[[5,'又流到'],'answer','它又流到哪里去了？']);
words(6,6,'study',[6,'label','卷三  ·  第二章'],[6,'main','通读九句']);
page(7,8,'wave');page(9,10,'niagara');page(11,12,'prayer');page(13,14,'study');
page(15,16,'games');page(17,17,'letter');page(18,19,'vanitas');page(20,20,'hands');
scene(21,21,'angler',c=>{
 const t=c.T(21,'同情心'),a=spring(c.back,310,292,.96);
 c.on(a,t-1.08);trace(c,c.back,'M468 293Q569 262 637 340T855 372',t+.13,1.93,jade,4);
 c.note(722,187,'流向哪里？',c.T(21,'流到')-.67,honey,39);
});
together(21,'第十三至十五句','同情心从哪里来，又流到哪里去？');
words(22,22,'letter',[22,'label','第十六至十八句'],[[22,'干脆'],'line','那要不要干脆不要同情心了？'],[[22,'回答'],'quote','一个回答和一个严厉的警告']);
scene(23,24,'study',c=>{
 const p=reader(c,320,249);c.floor(122,875);p.p(c.T(23,'那时候')-.36,'give','look');
 c.note(681,143,'那时候',c.T(23,'那时候')-.58,light,35);c.note(681,244,'现在',c.T(23,'现在')-.42,honey,35);
 p.p(c.T(24)-.48,'carry','look',.69,{head:17});p.say(c.T(24)+.26,1.64,'look');
});
together(23,'第十九至二十一句','两种同情的对比');
// 一只手、三位朋友、两把椅子。
words(25,26,'letter',[25,'label','第十三句'],[25,'quote','这种同情心发源于友谊的清泉。'],[[26,'泉脉',-.69],'answer','友谊的泉脉']);
scene(27,28,'angler',c=>{
 const t=c.T(27,'水脉'),a=c.T(28,'清泉');c.note(263,132,'vena',c.T(27,'拉丁文')-.54,honey,49);
 trace(c,c.back,'M129 310Q175 198 249 286T421 242M236 273L291 203M272 308L340 391',c.T(27,'血液')-.95,.97,clay,5);
 trace(c,c.back,'M128 309Q220 349 288 316T549 289',t-.5,1.08,sky,5);
 c.on(spring(c.back,713,292,.92),a-1.4);c.note(707,395,'清泉',a-.42,jade,35);
});
together(27,'泉脉','周士良译作“清泉”。');
question(29,29,'prayer',[[29,'人为什么'],'人为什么甘愿伤心？'],[[29,'答案'],'人愿意做一个有同情心的人。']);
scene(30,31,'avenue',c=>{
 c.floor(125,887);const l=c.actor(224,248,{pose:'think',face:'look'}),r=c.actor(643,228,{pose:'stand',f:-1,face:'neutral'});
 const t=c.T(30,'友谊'),a=c.T(31,'受苦');
 l.w(t-2.73,475,2.46);l.p(t-.07,'give','smile');r.p(a-.72,'bow','sad');l.p(a+.09,'tense','worry');
 c.pulse(r,a-.23);c.pulse(l,c.T(31,'心里')-.23);l.p(c.T(31,'本来')-.57,'give','look');
});
together(30,'同情心的源头','朋友受苦，你心里也痛。');
words(32,33,'letter',[32,'quote','我应该同情人。'],[33,'line','你爱那个人，'],[[33,'他的痛'],'answer','他的痛就成了你的痛。']);
verse(34,34,'bible','传道书 4:9','两个人总比一个人好，','因为二人劳碌同得美好的果效。');
scene(35,36,'avenue',c=>{
 const l=c.actor(406,246,{pose:'relax',face:'look'}),r=c.actor(529,237,{pose:'stand',face:'neutral',f:-1});c.floor(98,898);
 const t=c.T(35,'跌倒'),a=c.T(35,'扶起'),b=c.T(36,'那只手');
 r.p(t-.11,'kneel1','worry',.49);l.p(t+.33,'bow','worry',.62);
 const grip=joinHands(c,l,r,a-.57,c.end+.12);
 l.p(a+.47,'reach','look',.95);r.p(a+.43,'give','look',1.03);
 const ring=oval(c.svg,0,0,26,26,honey,3);c.follow(ring,grip);c.on(ring,b-.56,.51);c.off(ring,b+.71,.48);
 r.yes(b+.42);c.pulse(l,b+.1);
});
together(35,'传道书 4:10  ·  节选','若是跌倒，这人可以扶起他的同伴。');
scene(37,38,'vanitas',c=>{
 const t=c.T(38,'三个朋友'),b=c.T(38,'冤枉');c.floor(147,867);
 const pot=group(c.back,254,353);
 path(pot,'M-61 -75L-56 -40Q-113 23 -39 63H43Q103 14 52 -43L60 -75Z',wood,4,walnut);
 path(pot,'M-10 -75L-25 -33L17 -9L-8 30L5 62',night,5);c.on(pot,c.T(37,'受了')-.48);
 for(let x=503;x<=799;x+=141){
  const s=group(c.svg,x,339);panel(s,-43,-7,86,15,wood,walnut);path(s,'M-31 7V77M31 7V77',wood,6);
  c.on(s,t-.75+(x-503)/380);c.move(s,b-.74,.65,{opacity:.42});
 }
 c.note(647,205,'从安慰到冤枉',b-1.16,light,39);
});
together(37,'约伯记','约伯和三个朋友');
verse(39,40,'bible','约伯记 42:10  ·  节选','约伯为他的朋友祈祷。','耶和华就使约伯从苦境转回。');
scene(41,41,'prayer',c=>{
 const p=c.actor(277,232,{pose:'bow',face:'sad'});c.floor(123,882);const t=c.T(41,'祷告');
 p.p(t-.87,'kneelPray','neutral',.92);c.pulse(p,t+.56);
 c.on(spring(c.back,687,306,1.04),c.T(41,'清泉')-1.24);
});
together(41,'友谊的清泉','自己受苦，还替朋友祷告。');
scene(42,43,'doctor',c=>{
 c.floor(108,879);stool(c,304);stool(c,464);
 panel(c.back,642,129,165,290,wood,'#355153');path(c.back,'M698 195H750M724 169V221',light,8);
 const p=c.actor(304,237,{pose:'sit',face:'look'});const a=c.T(42,'病了'),t=c.T(43,'紧张');
 p.p(a-.47,'sit','worry',.84,{lean:13,a1:35,e1:111,head:9});
 p.p(t-.71,'sit','worry',.91,{head:21,lean:23});p.tears(c.tl,c.T(43,'他哭')+.19,1.29);
});
together(42,'医院走廊','他哭，你也想哭。');
scene(44,45,'doctor',c=>{
 c.floor(108,879);stool(c,304);stool(c,464);
 const p=c.actor(304,237,{pose:'sit',face:'worry'}),q=c.actor(779,231,{f:-1,face:'sad'});
 q.w(.2,464,3.25);q.p(3.45,'sit','sad',.76);p.p(c.T(44,'心疼')-.53,'sit','look',.69,{a1:76,e1:18,lean:14});
 c.pulse(p,c.T(44,'心疼')-.14);q.p(c.T(45,'这样的')-.86,'sit','neutral',.82,{head:-5});q.yes(c.T(45,'友谊')-.3);
});
together(44,'没有人教你要有同情心','你只是心疼他。');
words(46,47,'wave',[46,'label','第十四句'],[[46,'流错'],'quote','后来，水流错了地方。'],[47,'line','但它将往何处，流向哪里呢？']);
question(48,48,'angler',[[48,'可是'],'可是它往哪里去？'],[[48,'它流向'],'它流向何方？']);
scene(49,53,'niagara',c=>{});
page(54,54,'sunbeams');
scene(55,56,'wave',c=>{
 const pot=group(c.back,500,343);
 path(pot,'M-174 -117H174Q138 62 0 60Q-154 53 -174 -117Z',wood,5,'#654131');
 oval(pot,0,-117,174,39,wood,4,'#171619');
 const t=c.T(55,'沥青'),b=c.T(56,'烧开');
 for(let i=0;i<8;i++){
  const x=-126+36*i,r=7+(i%3)*5,foam=oval(pot,x,-115,r,r,i%2?wood:clay,1.9,'#1c191e');
  c.on(foam,t-.54+i*.17,.39);
  c.move(foam,b-1.28+.13*i,.37,{y:-31-r,opacity:.12,yoyo:true,repeat:3});
 }
});
together(55,'沸腾油腻的瀑布','沸腾的沥青的洪流');
words(57,57,'sunset',[57,'label','第十五句  ·  原意'],[57,'quote','浩荡炙热的情欲深渊'],[[57,'原文'],'line','可耻的情欲的可怕热浪']);
scene(58,59,'sunrise',c=>{
 c.floor(123,874);const p=c.actor(444,252,{pose:'think',face:'look',f:-1});c.sun(247,132,211,.37);
 p.yes(c.T(58,'一点头')-.18);p.turn(c.tl,c.T(58,'一转身')-.36,1,.59);
 p.w(c.T(59,'离弃')+.27,781,3.46);p.p(c.T(59,'扭离')-.67,'bow','sad');
});bg(59,'sunset');
together(58,'自觉自愿','一点头，一转身，离弃了天上的澄明。');
scene(60,61,'angler',c=>{
 const s=spring(c.back,254,246,.74),t=c.T(61,'一转身');
 trace(c,c.back,'M372 252Q525 199 708 215',.61,1.61,jade,5);
 const turn=group(c.back,372,252);path(turn,'M0 0Q153 -53 336 -37',jade,7);
 c.move(turn,t-.27,.86,{rotation:26,transformOrigin:'0% 100%'});
 c.move(turn,c.T(61,'沥青')-.5,.81,{attr:{opacity:.1}});
 trace(c,c.svg,'M372 252Q540 246 697 389',c.T(61,'沥青')-.87,.96,clay,5);
 c.note(741,131,'友谊',.56,light,34);c.note(809,389,'情欲',c.T(61,'流进')-.37,clay,34);
});
together(60,'谁让水转了弯？','没有人推它。');
scene(62,63,'games',c=>{
 c.floor(113,884);stool(c,288);const p=c.actor(288,237,{pose:'sit',face:'neutral'});curtain(c,680,229,1.13);
 const t=c.T(63,'流泪');p.p(t-.98,'sit','sad',.67,{lean:14});p.tears(c.tl,t-.42,1.74);
});
together(62,'剧场里的眼泪','看起来是同情。');
words(64,65,'letter',[64,'label','同情心被扭进了情欲里'],[[64,'借着'],'line','借别人的爱情，满足自己的欲望。'],[[65,'安排'],'quote','把自己的情欲安排在别人的故事里。']);
scene(66,66,'bedroom',c=>{
 const p=c.actor(316,254,{face:'look',pose:'carry'});c.floor(132,856);
 const phone=group(c.svg);panel(phone,-19,-46,38,68,sky,night,7);panel(phone,-14,-39,28,48,jade,'#486373',2);
 c.follow(phone,()=>[...wrist(p,1),-12]);
 p.p(c.T(66,'上头')-.82,'carry','smile',.73,{head:26,lean:12});
 const t=c.T(66,'一集一集');for(let j=0;j<3;j++){
  const ticket=token(c.svg,682+11*j,103+126*j,'第'+(j+1)+'集',t-.53+j*.49,c,j===2?honey:light);
  c.move(ticket,t-.11+j*.47,.33,{x:685+11*j});
 }
});
together(66,'今天看剧的时候','一集一集追下去。');
question(67,67,'hands',[67,'那种投入是同情吗？'],[[67,'还是'],'还是被挑起来的欲望？']);
scene(68,68,'pitcher',c=>{
 const cup=group(c.back,500,264);path(cup,'M-95 -124L-71 108H71L95 -124M95 -93Q197 -95 143 -12L81 39',light,6);
 const water=path(cup,'M-81 -65Q-21 -87 85 -58L67 102H-66Z',sky,2,'#5a9795');
 c.move(water,c.T(68,'沥青')-.41,1.14,{attr:{fill:'#19191e',stroke:walnut}});
 c.note(500,71,'还能喝吗？',c.T(68,'可是')-.63,honey,41);
});
together(68,'清泉变成了沥青','水还是那点水。');
words(69,70,'study',[69,'label','一场爱情故事'],[[69,'为了爱'],'quote','为了爱，可以背叛家庭、抛下责任？'],[70,'line','观众却巴不得他们在一起。']);
question(71,72,'games',[71,'观众的心被什么抓住了？'],[[71,'是同情'],'是同情吗？'],[72,'还是借着故事烧起来的情欲？']);
scene(73,73,'avenue',c=>{
 c.floor(91,909);const p=c.actor(438,235,{pose:'think',face:'look',f:-1});const t=c.T(73,'转了');
 c.on(spring(c.back,227,332,.71),.39);
 p.turn(c.tl,t-.38,1,.56);p.w(t+.29,702,2.61);p.p(c.T(73,'自己愿意')-.58,'stand','neutral');p.yes(c.T(73,'愿意')-.42);
});
together(73,'自觉自愿','没有人逼你。');
words(74,75,'bible',[74,'label','第十六句'],[74,'line','那么是否应该摒弃同情心呢？'],[[75,'那么'],'quote','怜悯应该被抛弃吗？']);
scene(76,77,'hands',c=>{
 c.floor(131,876);const p=c.actor(345,245,{pose:'think',face:'neutral'}),t=c.T(76,'干脆');
 const q=c.note(689,181,'不要同情心了？',t-.37,light,39);p.p(t-.27,'shrug','worry');
 const a=c.T(77,'不有时');c.off(q,a-.67);p.p(a-.48,'give','look');c.pulse(p,a+.07);
 c.note(695,203,'有时应该爱悲痛',a+.12,honey,39);
});
words(78,79,'prayer',[78,'label','第十七句  ·  原意'],[[78,'绝不'],'key','绝不！'],[[78,'所以'],'line','有时应该爱悲痛，但要防备不洁。'],[79,'quote','不要走到另一个极端。']);
scene(80,80,'bible',c=>{
 const p=c.actor(364,259,{face:'sad',pose:'bow'});c.floor(130,844);
 const a=c.T(80,'为罪'),b=c.T(80,'为别人');
 p.p(a-.72,'kneelPray','sad',.98);c.note(681,167,'为罪忧伤',a-.47,light,36);
 p.p(b+.01,'kneelPray','look',.76,{head:-4});c.note(680,259,'为别人的苦难忧伤',b-.18,honey,36);
 p.yes(c.T(80,'应该')-.74);
});
together(80,'有时应该爱悲痛','为对的事忧伤。');
verse(81,81,'bible','传道书 7:3','忧愁强如喜笑，','因为面带愁容，终必使心喜乐。');
scene(82,83,'prayer',c=>{
 c.floor(110,890);const p=c.actor(388,241,{pose:'bow',face:'sad'});const t=c.T(82,'想起神');
 p.p(t-.29,'pray','look',.89);c.sun(644,143,193,c.T(82,'永远')-.73);
 p.p(c.T(83,'哀恸')-.62,'pray','look',1.1,{head:-14});
});
together(82,'马太福音 5:4','哀恸的人有福了！因为他们必得安慰。');
words(84,84,'study',[84,'label','爱哪一种悲痛？'],[[84,'刺激',-.62],'quote','挠痒一样的刺激？'],[[84,'带向神'],'answer','把人带向神的忧伤。']);
// 在同一句话中换了听众。光从何处来，眼睛往哪里看。
page(85,86,'letter');
scene(87,88,'prayer',c=>{
 c.floor(125,877);const p=c.actor(474,249,{pose:'pray',f:-1,face:'look',extra:{head:-11}});
 const a=c.T(88,'转身'),b=c.T(88,'灵魂');const u=c.sun(219,178,151,.43,.68);
 const name=c.note(211,256,'神',c.T(87,'对神')-.44,light,43);
 c.off(name,a-.26);c.off(u,a-.28);p.turn(c.tl,a-.36,1,.57);
 p.p(a+.38,'relax','neutral',.71,{head:19});c.pulse(p,b+.13);
 const x=c.note(739,247,'我的灵魂',b+.23,honey,42);p.p(c.T(88,'你该')-.43,'think','look');
});
together(87,'第十八句','这一次，“你”指谁？');
words(89,89,'study',[89,'label','同一句警告'],[[89,'防止'],'line','你该防止淫秽。'],[[89,'两遍'],'line','你要防止淫秽的罪。']);
question(90,90,'hands',[90,'为什么在讲“有时应该爱悲痛”时，'],[[90,'突然'],'突然警告淫秽？']);
scene(91,92,'games',c=>{
 c.floor(150,872);stool(c,294);const p=c.actor(294,237,{pose:'sit',face:'look'});
 const theatre=curtain(c,691,252,1.07),t=c.T(91,'流眼泪'),a=c.T(92,'情欲');
 p.p(t-.53,'sit','sad',.89,{lean:11});p.tears(c.tl,t-.22,1.71);c.off(theatre,a-.71);
 c.note(673,233,'情欲',a-.43,clay,49);p.p(c.T(92,'敲警钟')-.68,'sit','worry',.71,{head:21,lean:13});
});
together(91,'看起来是爱悲痛','悲痛也会被拿来放纵。');
words(93,94,'bible',[93,'quote','你可以爱悲痛，但要防止淫秽。'],[94,'label','还有一句要紧的话'],[[94,'在我'],'key','在我的天主保护之下']);
scene(95,95,'rain',c=>{
 c.floor(99,891);const p=c.actor(237,225,{pose:'tense',face:'worry'});
 path(c.back,'M467 169L654 72L841 169M495 165H807M783 165V416',wood,7);
 const t=c.T(95,'躲在');p.w(.4,601,2.48);p.p(Math.max(2.96,t+.65),'pray','neutral',.57);
 c.sun(658,257,155,t-.21,.84);
});
together(95,'神的保护','他知道自己守不住。');
scene(96,97,'hands',c=>{
 const t=c.T(96,'眼泪'),a=c.T(97,'美德');
 c.on(tear(c.svg,277,246,1.58),t-.86);const q=c.note(642,220,'眼泪　感动',t-.54,light,40);
 c.off(q,a-.69);c.note(654,196,'像美德的情感',a-.49,honey,35);
 c.note(654,285,'也可能被罪利用',c.T(97,'也可能')-.28,clay,35);
});
together(96,'讲者的提醒','眼泪和感动本身并没有错。');
words(98,98,'letter',[98,'quote','连爱悲痛这件事，'],[[98,'放在'],'line','也要放在神的看护下面。']);
verse(99,99,'bible','诗篇 119:37','求你叫我转眼不看虚假，','又叫我在你的道中生活。');
verse(100,101,'bible','哥林多前书 6:18','你们要逃避淫行。','人所犯的，无论什么罪，都在身子以外，','惟有行淫的，是得罪自己的身子。');
scene(102,102,'avenue',c=>{
 c.floor(105,890);const p=c.actor(543,241,{pose:'think',face:'look'});
 const stage=curtain(c,761,309,.66);const a=c.T(102,'转眼'),b=c.T(102,'逃避'),d=c.T(102,'求神');
 p.turn(c.tl,a+.08,-1,.61);p.p(a+.78,'relax','neutral');p.w(b-.12,276,2.18);
 c.off(stage,d-.91);c.sun(184,133,176,d-.87,.84);p.p(d-.23,'pray','look',.74,{head:-12});
});
together(102,'两处经文的动作','先转眼不看，再离开。');
// 同一场戏，观众跟台上隔了半拍。悲、喜最后都落到乐趣上。
page(103,104,'study');page(105,106,'letter');
scene(107,107,'prayer',c=>{
 c.floor(168,849);const p=c.actor(476,254,{pose:'cross',face:'neutral'});const a=c.T(107,'消除了');
 p.p(a-.03,'relax','look',.67,{head:18});c.pulse(p,c.T(107,'同情心')+.04);
 p.p(c.T(107,'冷心肠')-.63,'give','smile');
});
together(107,'第十九句','我现在并非消除了同情心。');
scene(108,108,'tavern',c=>{
 c.floor(140,899);stool(c,282);const p=c.actor(282,237,{pose:'sit',face:'look'});
 const stage=curtain(c,694,237,1.13);const a=c.T(108,'一对恋人'),b=c.T(108,'快乐');
 for(const [x,u] of [[-72,1],[72,-1]]){
  const g=group(stage);oval(g,0,-42,14,14,light,3);path(g,'M0 -27V34L-12 83M0 34L12 82M-27 14L0 -7L27 14',light,4);
  c.on(g,a-.68);c.follow(g,s=>[x+u*44*ease((s-a+.34)/1.49),11,0,1]);
 }
 p.p(b-1.74,'sit','smile',.84,{lean:13});p.yes(b-.42);
});
together(108,'从前在剧场里','我却和他们同感快乐。');
scene(109,109,'letter',c=>{
 const a=c.T(109,'同感愉快'),b=c.T(109,'同感苦难'),d=c.T(109,'同一个');
 c.note(415,171,'同感',a-.61,honey,45);c.note(576,171,'愉快',a-.49,light,45);
 c.note(415,299,'同感',b-.52,honey,45);c.note(576,299,'苦难',b-.44,light,45);
 trace(c,c.back,'M342 107V371H486V107H342',d-.87,.94,honey);
});
together(109,'两个说法里的“同感”','听听它们相同的地方。');
scene(110,110,'games',c=>{
 c.floor(105,891);const p=c.actor(351,247,{pose:'relax',face:'neutral'}),r=c.actor(674,221,{pose:'give',face:'smile',f:-1});
 const t=c.T(110,'别人哭');r.p(.17,'open','laugh');p.p(.71,'give','laugh');r.p(t-.11,'bow','sad');r.tears(c.tl,t+.22,1.2);
 p.p(t+.43,'bow','sad');p.tears(c.tl,t+.77,1.24);
});
together(110,'台上和台下','别人乐，他也乐。别人哭，他也哭。');
words(111,112,'letter',[111,'label','明知道是假的'],[[111,'虚构'],'line','虽则不过是排演虚构的故事……'],[112,'quote','看到他们恋爱失败，'],[[112,'我亦'],'answer','我亦觉得凄惶欲绝。']);
page(113,113,'study');
scene(114,114,'vanitas',c=>{
 const a=c.T(114,'悲也好'),b=c.T(114,'喜也好'),d=c.T(114,'对他');
 token(c.back,276,147,'悲',a-.47,c,sky);token(c.back,724,147,'喜',b-.38,c,honey);
 trace(c,c.back,'M276 204Q279 320 419 324',d-.72,.94,sky);
 trace(c,c.back,'M724 204Q721 320 581 324',d-.54,.92,honey);
 c.note(500,321,'享受',d+.09,light,48);
});
together(114,'最后一句','悲也好，喜也好，都是一种乐趣。');
paired(115,116,'study','那时的同情',[[115,'罪中之乐'],'罪中之乐','一同欢喜',[115,'欢喜']],[[115,'又跟'],'失去罪中之乐','一同难过',[115,'难过']]);
question(117,117,'letter',[117,'我们今天追剧的时候，'],[[117,'是不是'],'是不是也是这样？']);
scene(118,119,'bedroom',c=>{
 const p=c.actor(291,239,{pose:'sit',face:'look'});stool(c,291,239);c.floor(129,887);
 const tv=group(c.back,687,241);panel(tv,-171,-109,342,218,jade,night,10);path(tv,'M0 111V151M-47 151H47',wood,7);
 const a=c.T(118,'爱得真'),b=c.T(119,'分了手');
 for(const i of [-1,1]){
  const g=group(tv);dot(g,0,-23,18,i<0?jade:honey);path(g,'M0 0V43L-11 67M0 43L11 67M-26 26L0 9L26 26',i<0?jade:honey,4);
  c.follow(g,s=>[i*(82-54*ease((s-a+.51)/1.16)+73*ease((s-b+.62)/1.22)),0]);
 }
 p.p(c.T(118,'高兴')-.71,'sit','smile',.59,{lean:13});p.p(b+.48,'sit','sad',.67,{head:16});p.tears(c.tl,c.T(119,'惋惜')-.71,1.24);
});
together(118,'跟着剧情站队','替他们高兴，又替他们惋惜。');
question(120,120,'hands',[120,'我们流的泪是真的。'],[[120,'可是'],'可是我们站在哪一边？']);
words(121,121,'study',[121,'label','第十九句'],[[121,'或悲'],'line','或悲或喜的情味，'],[[121,'为我'],'answer','为我都是一种乐趣。']);
// 不幸的幸福。两个位置不动，掉头的是怜悯。
page(122,123,'letter');
words(124,125,'study',[124,'label','第二十句  ·  大意'],[[124,'更怜悯'],'line','我更怜悯在可耻的事上欢喜的人，'],[125,'quote','过于怜悯失去了有害的快乐、'],[[125,'可悲的福气'],'quote','可悲的福气的人。']);
scene(126,127,'hands',c=>{
 c.floor(127,870);
 const l=c.actor(264,227,{face:'sad',pose:'bow'}),r=c.actor(735,230,{face:'happy',pose:'open',f:-1}),p=c.actor(486,241,{face:'look',pose:'think',f:-1});
 const t=c.T(126,'从前'),a=c.T(127,'更可怜');
 p.p(t-.32,'give','worry');l.p(t+.5,'face','sad');
 p.turn(c.tl,a-.86,1,.5);p.p(a-.15,'give','worry');c.pulse(p,a+.44);
 r.p(c.T(127,'作乐')-.58,'pointUp','laugh');
});
together(126,'怜悯掉了个方向','从前可怜失恋的人，现在更可怜罪中作乐的人。');
paired(128,129,'study','失去的是什么？',[128,'恋爱失败','失去的并非真福',[128,'不是真福']],[129,'罪里快乐','还不知道失去了什么',[129,'他失去的']]);
words(130,130,'letter',[130,'label','不幸的幸福'],[[130,'拉丁文'],'line','misera felicitas'],[[130,'可悲的'],'quote','可悲的福气'],[[130,'神眼里'],'answer','在神眼里，那种福气是祸。']);
verse(131,131,'bible','犹大书 1:22','有些人存疑心，你们要怜悯他们。');
scene(132,135,'sunset',c=>{});
question(136,136,'hands',[[136,'人家'],'人家失了恋，你不去安慰，'],[[136,'反倒'],'反倒说更可怜那些正在恋爱的人？']);
words(137,138,'prayer',[137,'label','怜悯要看准'],[138,'quote','失去了罪中的快乐，不一定是坏事。'],[[138,'正在罪中'],'line','正在罪中快乐，才是真的可怜。']);
scene(139,140,'avenue',c=>{
 c.floor(129,874);
 const p=c.actor(297,227,{pose:'think',face:'look'}),q=c.actor(698,248,{pose:'relax',face:'grin',f:-1});
 q.p(c.T(139,'潇洒')-.62,'open','laugh');p.p(c.T(139,'羡慕')-.48,'give','smile');
 const t=c.T(140,'最值得');p.p(t-.62,'think','worry');p.w(t+.03,492,2.24);
 p.p(c.T(140,'最快乐')-.84,'give','neutral');c.pulse(q,c.T(140,'最快乐')-.63);
});
together(139,'你羡慕的人','他也可能是最值得怜悯的人。');
page(141,141,'letter');
words(142,142,'prayer',[142,'label','第二十一句  ·  原意'],[[142,'更真实'],'quote','这才是更真实的怜悯。'],[[142,'痛苦'],'line','痛苦并不叫人喜乐。']);
scene(143,143,'study',c=>{
 c.note(498,172,'比较真实',.09,light,49);
 const t=c.T(143,'完全'),a=c.T(143,'他说的是');
 trace(c,c.svg,'M389 222H495',t-.36,.59,honey,4);
 c.note(497,298,'verior',a-.22,honey,45);
 c.note(497,385,'更真的',c.T(143,'更真')-.55,light,33);
});
scene(144,145,'games',c=>{
 c.floor(115,897);stool(c,441);
 const p=c.actor(441,237,{pose:'sit',face:'sad'}),q=c.actor(199,215,{pose:'hugKnees',face:'sad',appear:.47});
 const g=curtain(c,725,235,.94),t=c.T(144,'灵魂');
 p.turn(c.tl,t-.38,-1,.57);p.p(t+.21,'stand','look',.68);c.off(g,c.T(144,'好戏')-.42);
 p.w(c.T(145)+.17,316,1.49);p.p(c.T(145,'难受')-.03,'kneel1','worry',.91);q.p(c.T(145,'享受')-.39,'sitFloor','look');
});
together(144,'为一个人的灵魂忧愁','你会难受，但你不会享受这个难受。');
verse(146,147,'bible','罗马书 9:2','我是大有忧愁，心里时常伤痛。');
scene(148,149,'letter',c=>{
 const t=c.T(148,'眼为'),a=c.T(149,'传神的');
 const drop=tear(c.svg,0,0,.88);c.on(drop,t-1);
 c.follow(drop,s=>[322,121+191*ease((s-t+.79)/1.53),0,.91]);
 const page=group(c.back,680,250,-6);panel(page,-119,-142,238,284,wood,'#4a3b34',3);
 c.on(page,c.T(149)-.61);for(let i=0;i<5;i++)trace(c,page,'M-84 '+(-77+i*38)+'H'+(i===4?13:85),a-1.24+i*.39,.48,light,2);
});
together(148,'耶利米书 9:1  ·  节选','但愿我的头为水，我的眼为泪的泉源。');
words(150,151,'study',[150,'label','怜悯从哪里来？'],[151,'line','是神先怜悯了我们，'],[[151,'我们才'],'answer','我们才懂得怜悯人。']);
verse(152,154,'bible','哥林多后书 1:3–4  ·  节选','发慈悲的父，赐各样安慰的神。','我们在一切患难中，他就安慰我们，','叫我们能用神所赐的安慰，','去安慰那遭各样患难的人。');
scene(155,155,'sunrise',c=>{
 const p=c.actor(473,231,{pose:'pray',face:'look',f:-1}),q=c.actor(721,216,{pose:'bow',face:'sad',f:-1});
 c.floor(127,881);const t=c.T(155,'怜悯'),b=c.T(155,'反光');
 c.sun(186,151,144,.21);trace(c,c.back,'M224 168L473 275',t-1.92,1.17,honey,3);
 c.pulse(p,t-.86);p.turn(c.tl,t-.58,1,.54);p.p(t+.01,'give','look');
 trace(c,c.back,'M479 275L711 294',b-1.16,1.01,honey,3);q.p(b-.63,'stand','look');c.pulse(q,b-.41);
});
together(155,'一点反光','我们身上的一点真同情。');
words(156,156,'study',[156,'label','下一句'],[[156,'奥古斯丁'],'line','把同情说得更彻底']);
page(157,158,'letter');
scene(159,159,'doctor',c=>{
 c.floor(143,876);stool(c,304);stool(c,464);
 panel(c.back,642,129,165,290,wood,'#355153');path(c.back,'M698 195H750M724 169V221',light,8);
 c.sun(387,239,177,c.T(159,'宁可')-.68);
});
together(159,'医院的走廊又安静了','宁可世上没有需要他同情的不幸。');
words(160,160,'study',[160,'label','第十三至二十一句'],[[160,'读完了'],'main','三句话']);
scene(161,162,'angler',c=>{
 c.on(spring(c.back,294,260,.94),c.T(161,'源于')-.91);
 trace(c,c.back,'M459 260Q616 211 699 361T869 404',c.T(161,'可能')-.41,1.73,clay,6);
 const t=c.T(162,'摒弃');c.note(684,135,'不必摒弃同情',t-.28,light,36);
 c.note(687,211,'要防止淫秽',c.T(162,'防止')-.83,honey,35);
});
together(161,'第一句','同情心发源于友谊的清泉，可能流进情欲的深渊。');
words(163,164,'games',[163,'label','第二句  ·  那时候'],[[163,'作乐'],'quote','为剧中人作乐而乐，'],[[163,'失恋'],'quote','为他们失恋而哭。'],[164,'line','悲和喜都成了自己的乐趣。']);
words(165,166,'letter',[165,'label','第三句  ·  现在'],[[165,'更可怜'],'quote','更可怜那些在罪中作乐的人。'],[166,'line','真正的同情不以悲痛为乐趣。']);
scene(167,168,'hands',c=>{
 c.floor(96,886);const t=c.T(168,'别人的痛'),b=c.T(168,'好戏');
 stool(c,233);stool(c,387);c.on(tear(c.svg,505,235,1.06),.49);const g=curtain(c,743,274,.79);c.on(g,b-1.09);
 c.note(275,162,'为别人的痛？',t-.62,light,31);c.note(742,115,'为一场好戏？',b-.59,honey,32);
});
together(167,'留一个问题','我的同情心是在为谁流泪？');
words(169,169,'study',[169,'label','下一讲  ·  卷三第二章下'],[[169,'第二十二'],'line','第二十二至三十一句']);
book(170,171,'prayer','卷三 · 第二章','怜悯不幸的人是爱的责任，但如果一人怀抱真挚的同情，那必然是宁愿没有怜悯别人不幸的机会。');
scene(172,173,'letter',c=>{
 c.floor(109,893);const p=c.actor(305,247,{pose:'think',face:'look'});c.on(spring(c.back,698,295,.89),.31);
 p.p(c.T(172,'宁可')-.26,'give','smile');p.p(c.T(173)+.18,'wave','smile');p.yes(c.T(173,'拜拜')-.47,1);
});
together(172,'下一讲','宁愿没有怜悯别人不幸的机会。');
