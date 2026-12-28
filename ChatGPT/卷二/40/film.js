// 卷二第六章中。纸牌正面是自己起的名字，翻面后看行为。
const honey='#f3d287', jade='#a6d8c0', ember='#ee997e', walnut='#624132', night='#21262d';
const page=(i,j,art)=>book(i,j,art,'卷二 · 第六章',bookText.slice(i,j+1).join(''));
const rect=(g,x,y,width,height,stroke=wood,fill=night,rx=5,w=2.5)=>mk('rect',{x,y,width,height,rx,stroke,fill,'stroke-width':w},g);
function reader(c,x,o={}){
 const p=c.actor(x,264,{pose:'carry',face:'look',extra:{head:17},...o});
 const volume=bookH(p.root,.59);p.hold(volume,2,13,-8,-4);gsap.set(volume,{opacity:1});return p;
}
function leafPear(parent,x=0,y=0,k=1,rot=0){
 const g=group(parent,x,y,rot,k);
 path(g,'M-1 -17Q-4 -27 4 -35',wood,2.4);
 path(g,'M0 -26Q5 -42 21 -33Q12 -21 0 -26Z',leaf,1.6,'#47694b');
 path(g,'M1 -20C-8 -22 -8 -11 -14 -3C-26 11 -13 22 0 20C18 23 24 6 13 -4C6 -13 10 -19 1 -20Z',honey,1.9,'#93823f');
 path(g,'M-8 -5Q-16 3 -10 9',light,1.7);
 dot(g,9,8,1.8,walnut);dot(g,4,12,1.3,walnut);
 return g;
}
function tag(c,x,y,front,back,t,flip){
 const tag=group(c.svg,x,y),w=Math.max(98,22*Math.max(front.length,back.length)+28);
 path(tag,'M-43 -49L0 -99L43 -49',wood,2);dot(tag,0,-99,4,honey);
 const card=group(tag);
 rect(card,-w,-49,w*2,98,wood,'#39302a',8);
 rect(card,7-w,-42,w*2-14,84,'#a88857','none',5,1.4);
 for(const dx of [-43,43])dot(card,dx,-42,3,light);
 const a=c.note(0,0,front,t,honey,37,card);
 c.on(tag,t,.47);
 c.move(card,flip-.52,.52,{scaleX:.018,svgOrigin:'0 0'},'sine.in');
 c.off(a,flip-.06,.06);
 c.note(0,0,back,flip,ember,37,card);
 c.move(card,flip,.52,{scaleX:1,svgOrigin:'0 0'},'sine.out');
 return tag;
}
function coin(parent,x=0,y=0,k=1){
 const g=group(parent,x,y,0,k);
 oval(g,0,0,22,22,honey,2.4,'#9c6a2a');oval(g,0,0,17,17,honey,1.3);
 rect(g,-6,-6,12,12,honey,'#362a22',1.5,2);
 return g;
}
function bench(g,x,y,width,col=wood){
 const b=group(g,x,y);
 rect(b,-width/2,0,width,12,col,walnut,3);
 for(const d of [-1,1])path(b,'M'+d*(width/2-12)+' 13V'+(420-y),col,6);
 return b;
}
function chair(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 path(a,'M-27 0V-51H52V0M-27 -51V-142L-39 -151M-27 -72H-16V-135H-27',wood,5);
 rect(a,-34,-59,99,11,honey,walnut);
 return a;
}
function seam(c,g,d,t,span,col=honey,w=3){
 const a=path(g,d,col,w),n=a.getTotalLength();
 a.setAttribute('stroke-dasharray',n+' '+n);a.setAttribute('stroke-dashoffset',n);
 c.move(a,t,span,{attr:{'stroke-dashoffset':0}});return a;
}

// 上一讲的青梨。先见梨的两点斑，再问偷窃。
scene(0,1,'study',c=>{
 c.floor(105,861);const p=reader(c,335);
 p.p(.32,'give','smile');p.say(.65,1.3);p.p(2.15,'carry','look',.67,{head:17});
 const intro=c.note(680,212,'第六章  ·  前十二句',c.T(1)-.12,honey,29);
 const t=c.T(1,'那次偷窃');c.off(intro,t-1);
 c.on(leafPear(c.back,680,242,2.85,-9),t-.57);
 p.p(t-.45,'give','worry',.82);p.say(c.T(1,'我到底')-.21,1.12,'look');
 c.note(680,365,'我到底爱你什么？',c.T(1,'我到底')-.22,light,31);
});bg(1,'pears');
paired(2,2,'babel','第六章上  ·  所模仿的是什么？',[[2,'骄傲'],'骄傲','伟大',[2,'伟大']],[[2,'贪图'],'贪图名位','尊荣',[2,'尊荣',-.78]]);
paired(3,3,'geographer','第六章上  ·  所模仿的是什么？',[3,'暴虐','可畏',[3,'可畏']],[[3,'巧言'],'巧言令色','慈爱',[3,'慈爱']],[[3,'好奇心'],'好奇心','全知',[3,'全知',-.78]]);
words(4,4,'study',[4,'label','第六章中  ·  第十三至二十四句'],[[4,'接着'],'line','再看九种罪']);
scene(5,6,'vanitas',c=>{
 const p=c.actor(267,256,{pose:'think',face:'look'});c.floor(140,885);
 const t=c.T(5,'好听'),s=c.T(6,'背后');
 tag(c,662,224,'懒惰','恬静',.2,t);
 p.p(.53,'point','look');p.w(1.28,431,1.78);
 p.p(t+.31,'cross','smile');p.p(s-.85,'think','worry',.78);
 c.note(662,346,'它想得到什么？',s-.45,light,30);p.p(s+.64,'give','look');p.say(s+1,.91,'look');
});
words(7,7,'study',[7,'label','通读  ·  第六章中'],[7,'line','第十三至二十四句']);
page(8,9,'hands');page(10,10,'siesta');page(11,11,'breakfast');
page(12,12,'money');page(13,13,'vanitas');page(14,14,'babel');page(15,15,'snowstorm');
page(16,16,'ninth');page(17,18,'sea');page(19,19,'sunset');

paired(20,20,'study','每一句都是一对',[[20,'愚蠢'],'愚蠢','单纯',[20,'单纯']],[[20,'懒惰'],'懒惰','安逸',[20,'安逸',-.78]]);
paired(21,21,'money','冒充什么，又想要什么？',[21,'奢侈','富足',[21,'富足']],[[21,'挥霍'],'挥霍','慷慨',[21,'慷慨']],[[21,'悭吝'],'悭吝','拥有一切',[21,'拥有',-.78]]);
paired(22,23,'sea','想要什么？',[22,'嫉妒','至高',[22,'至高']],[[22,'愤怒'],'愤怒','公义',[22,'公义']],[[22,'恐惧'],'恐惧','绝对的安全',[22,'绝对']],[[22,'悲伤'],'悲伤','永远不失去',[22,'永远']]);

// 自称直爽的人的视线一直在前面，听话的人已经退了一步。
page(24,25,'hands');
scene(26,27,'dehooch',c=>{
 c.floor();const a=c.actor(288,252,{face:'smile'}),b=c.actor(653,232,{f:-1,face:'smile',hair:true});
 const t=c.T(26,'就是直'),s=c.T(27,'不是直');
 a.p(.4,'give','neutral');a.p(t-.78,'point','grin');a.say(t-.4,1.77,'grin');
 const bubble=c.say(331,79,277,319,172,'我这个人就是直',t-1.5,honey);
 b.p(t+.48,'tense','worry');b.p(s-.69,'cross','sad',.81,{head:14});
 b.to(c.tl,s-.65,.75,{x:701});b.turn(c.tl,s+.15,1,.48);b.w(s+.79,793,1.16);
 c.off(bubble,s-.2);a.p(s+.67,'relax','look');a.p(s+1.55,'think','worry');
});
scene(28,29,'schoolmistress',c=>{
 c.floor(70,923);const teacher=reader(c,273,{beard:true}),guest=c.actor(730,241,{hair:true,f:-1,pose:'cross',face:'neutral'});
 teacher.w(.43,456,2.1,{aw:.06});teacher.p(2.23,'give','look');guest.p(c.T(28,'简单')-.23,'shrug','smile');guest.say(c.T(28,'那些道理')-.22,1.33,'neutral');
 guest.p(c.T(29)-.34,'cross','neutral');guest.turn(c.tl,c.T(29,'不愿意')-.24,1,.55);
 guest.w(c.T(29,'不愿意')+.52,853,1.32,{aw:0});teacher.p(c.end-2.35,'carry','sad',.68,{head:20});
});
words(30,30,'philosopher',[30,'label','愚蠢借用的名字'],[[30,'单纯'],'big','单纯'],[[30,'可是'],'line','圣经里的单纯是指什么？']);
verse(31,32,'bible','哥林多前书 14:20','弟兄们，在心志上不要作小孩子。','然而，在恶事上要作婴孩，','在心志上总要作大人。');
scene(33,34,'games',c=>{
 c.floor(95,908);const kid=c.child(494,208,{face:'look',pose:'stand',f:-1});
 const pouch=group(c.back,244,354);
 path(pouch,'M-17 -28L-28 -57Q-8 -47 1 -55L23 -56L13 -28C61 17 48 57 0 54C-53 55 -68 24 -17 -28Z',wood,3,walnut);
 path(pouch,'M-22 -26L22 -29M15 -29Q56 -40 49 -24Q42 -11 15 -29L42 -6',honey,3);
 coin(pouch,0,12,.87);c.on(pouch,.09);c.note(242,211,'别人的钱',.41,wood,25);
 kid.p(c.T(33,'坏招')-.45,'cross','neutral',.68,{head:14});kid.p(c.T(33,'单纯')-.63,'relax','content');
 const t=c.T(34),book=bookH(c.back,1.11);book.setAttribute('transform','translate(768 356)');
 c.on(book,t-.5);c.note(763,210,'该读的书',t,light,25);
 kid.turn(c.tl,t,1,.63);kid.p(t+.76,'think','look',.61,{head:18});kid.p(c.T(34,'不想懂')-.47,'cross','frown',.6,{head:-15});
 kid.turn(c.tl,c.T(34,'不想懂')+.3,-1,.77);
});bg(34,'study');
question(35,35,'prayer',[35,'真正的单纯在哪里呢？'],[[35,'奥古斯丁'],'有什么比你更纯一？']);
words(36,37,'bible',[36,'label','改革宗信条  ·  大意'],[[36,'至纯'],'key','神是至纯的灵'],[[36,'身体'],'line','没有身体，没有部分。'],[[37,'他的爱'],'quote','他的爱和他的公义不打架。']);
scene(38,38,'letter',c=>{
 c.floor(152,855);const p=c.actor(466,265,{face:'look',pose:'open'});
 const sun=c.sun(469,161,147,.2),turn=c.T(38,'人却');p.p(.75,'relax','content',.94,{head:-16});
 c.off(sun,turn-.84);p.p(turn-.31,'think','look');const h=c.T(38,'心里'),say=c.T(38,'嘴上'),doit=c.T(38,'手上');
 c.pulse(p,h);c.note(226,240,'心里一套',h-.34,jade,29);
 p.p(say-.34,'shrug','grin');p.say(say,.74,'neutral');
 c.say(679,89,203,494,160,'嘴上一套',say-.25);
 p.p(doit-.39,'reach','frown');c.note(751,267,'手上又一套',doit-.4,ember,29);
});
page(39,39,'study');
verse(40,40,'dawn','哈巴谷书 1:13  节选','你眼目清洁，不看邪僻，不看奸恶。');
words(41,41,'sunbeams',[41,'label','真正的纯洁'],[[41,'完全知道'],'line','完全知道罪是什么，'],[[41,'完全与罪'],'answer','又完全与罪为敌。']);

// 区分真疲惫和不愿担事，恬静的牌子再翻一次。
page(42,42,'siesta');
scene(43,43,'bedroom',c=>{
 c.floor(87,917);const p=c.actor(222,248,{face:'tired',pose:'stand',extra:{lean:18,head:12}});
 const mat=group(c.back,656,410);
 rect(mat,-204,-12,408,19,wood,'#6a4d3b',7);
 oval(mat,-132,-21,56,13,light,2,'#a4896d');
 p.w(.29,636,3.78);p.sweat(c.tl,1,1.43);p.p(c.T(43,'躺平')-.24,'sitFloor','tired',.95);
 p.p(c.T(43,'真实')-.42,'lie','sleep',1.15,{jump:22});
 c.note(693,160,'真实的疲惫',c.T(43,'疲惫')-.62,light,34);
});
scene(44,45,'study',c=>{
 const a=c.actor(263,247,{pose:'think',face:'look'});c.floor(128,863);
 const t=c.T(45,'剥开'),s=c.T(44,'懒惰');
 tag(c,664,212,'恬静','懒惰',s-.68,t);
 a.p(s-.44,'give','smile');a.say(c.T(45),1.53,'neutral');a.p(t-.74,'point','look');a.p(t+.67,'relax','sad');
 c.note(661,339,'我什么都不想担。',c.T(45,'我什么')-.54,ember,32);
});
// 全幅插画在门扇的铰链及床上翻身的人之间来回。
scene(46,48,'bedroom',c=>{});

// 完工后的安息。书最后归到原处，人才坐下来。
verse(49,50,'sunrise','创世记 2:2','到第七日，神造物的工已经完毕，','就在第七日歇了他一切的工，安息了。');
verse(51,51,'sierra','以赛亚书 40:28  节选','永在的神耶和华，创造地极的主，','并不疲乏，也不困倦。');
scene(52,53,'study',c=>{
 c.floor();const p=c.actor(192,251,{pose:'carry',face:'look',extra:{head:14}});
 const rack=group(c.back,521,263),seat=group(c.back,348,420);
 chair(seat,0,0,.96);
 for(const y of [-106,0,120])rect(rack,-9,y,238,10,wood,walnut);
 for(const x of [0,212])rect(rack,x,-110,9,266,wood,walnut);
 for(let i=0;i<5;i++){
  const h=60+i%3*12;
  rect(rack,73+i*26,-h,23,h,[wood,light,sky][i%3],'#46352c',2);
  path(rack,'M'+(77+i*26)+' -14h15',honey,2);
 }
 const last=group(c.svg);rect(last,0,-36,31,76,honey,'#53645b',3);
 path(last,'M5 -27H26M5 30H26M5 22H26',honey,2);
 p.w(.44,480,4.16,{aw:0});p.p(4.86,'reach','look',.83);
 const done=c.T(53,'做完');
 c.touch(p,1,5.23,done+.67,()=>[548,223],.51);
 c.follow(last,t=>t<done?[...wrist(p,1,0,0),-10*(1-ease((t-5.23)/.51))]:[548,223]);
 p.p(done+.41,'relax','content');p.w(done+.65,348,1.42);
 p.turn(c.tl,done+2.08,1,.31);p.p(done+2.34,'sit','content',.61,{head:-7});
 c.sun(327,292,129,c.T(53,'心里')-.31);
});
scene(54,54,'avenue',c=>{
 c.floor();const p=c.actor(202,255,{pose:'carry',face:'tired',extra:{lean:15,head:14}});
 const load=group(c.svg);
 rect(load,-39,-41,78,82,wood,walnut,11);path(load,'M-39 -14H39M-39 6H39M-10 -41V41M7 -41V41',honey);
 p.w(.15,527,4.01,{aw:0});p.sweat(c.tl,1.71,1.47);
 const t=c.T(54,'我就使');
 p.p(t-1,'squat','tired',.86,{head:19});
 c.touch(p,1,t-.93,t+.47,()=>[586,355],.53);
 c.follow(load,u=>u<t?[...wrist(p,1,30,15),0]:[616,370+9*ease((u-t)/.29)]);
 p.p(t+.34,'stand','content',.96,{head:-15});c.sun(514,225,197,t+.19);
});
together(54,'马太福音 11:28','凡劳苦担重担的人可以到我这里来，','我就使你们得安息。');
words(55,56,'abbey',[55,'label','《海德堡要理问答》  ·  第 103 问  ·  大意'],[[55,'一生'],'quote','一生的日子都停止我的恶行，'],[56,'quote','让主借着他的灵在我里面做工，'],[[56,'这样'],'line','这样在今生就开始那永远的安息。']);
words(57,57,'gleaners',[57,'line','要停止的是恶行，'],[[57,'不是',-.34],'answer','不是一切工作。']);
verse(58,58,'prayer','《忏悔录》  ·  卷一第一章','我们的心如不安息在你怀中，','便不会安宁。');
scene(59,59,'sunbeams',c=>{
 c.floor();const p=c.actor(455,252,{pose:'lie',face:'tired',extra:{jump:23}});
 p.p(1.32,'sitFloor','look',1.07,{jump:0,head:12});
 p.p(2.92,'kneel','look',1.03,{head:-24});
 const t=c.T(59,'神那里');c.sun(586,163,176,t-.94,1.5);p.p(t-.13,'kneelPray','content',.92);
});

// 餐桌和席上的水。先是平常的一碗饭，后来是一滴够不着的水。
function meal(g,x,y,k=1){
 const b=group(g,x,y,0,k);
 path(b,'M-38 -33 Q-34 -6 -12 -4V0H12V-4Q34 -6 38 -33Z',light,2.5,'#486269');
 oval(b,0,-34,38,8,light,2,'#d9bd8c');
 path(b,'M-31 -23Q0 -9 31 -23',sky,2);
 path(b,'M9 -31L35 -65M16 -30L41 -62',wood,3);
 return b;
}
function rainDrop(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 path(a,'M0 -25C-6 -8 -20 6 -11 17C-2 28 17 20 14 7Q11 -5 0 -25Z',sky,2,'#5484a5');path(a,'M-9 7Q-10 13 -4 15',light,2.1);
 return a;
}
page(60,60,'breakfast');
scene(61,62,'letter',c=>{
 const a=c.actor(248,252,{face:'look',pose:'stand'}),b=c.actor(742,252,{f:-1,face:'look',hair:true});
 c.floor();const win=c.T(61,'中了'),ref=c.T(61,'普通人'),s=c.T(62,'并没有');
 const ticket=group(c.svg);rect(ticket,-42,-25,84,50,honey,'#624435');path(ticket,'M-35 -12H35M-35 13H35',wood,1.5);
 for(const x of [-25,0,25])dot(ticket,x,0,6,honey);
 c.follow(ticket,()=>wrist(a,1,15,-8));c.on(ticket,win-.67);
 a.p(win-.4,'give','grin');a.hop(c.tl,win+.37,16,1,.28);c.note(261,105,'彩票得主',win-.22,honey,30);
 b.p(ref-.48,'carry','smile');c.note(744,105,'对照组',ref-.24,light,30);
 a.p(s-.36,'carry','smile');b.yes(s+.55);c.note(496,366,'快乐相差不大',s-.1,light,30);
});
together(61,'1978 年  ·  美国','彩票得主比普通人快乐多少？');
scene(63,63,'dehooch',c=>{
 c.floor();chair(c.back,322,420);
 const reverse=group(c.back);reverse.setAttribute('transform','translate(676 420) scale(-1 1)');chair(reverse,0,0);
 const a=c.actor(322,255,{pose:'sit',face:'smile'}),b=c.actor(676,255,{pose:'sit',face:'smile',hair:true,f:-1});
 bench(c.svg,500,332,257);meal(c.svg,426,332,.9);meal(c.svg,570,332,.9);
 a.p(.38,'sit','look',.58,{head:19});b.say(c.T(63,'朋友')-.29,1.68);
 b.p(1.47,'sit','smile',.48,{a1:41,e1:66});a.yes(2.42,2);
 a.p(c.T(63,'快乐')-.36,'sit','neutral',.82,{head:13});b.p(c.T(63,'反而')-.58,'sit','look');
});
scene(64,64,'money',c=>{
 const p=c.actor(289,250,{pose:'carry',face:'smile'});c.floor();
 const level=group(c.back,0,310);
 path(level,'M497 0H864',honey,4);c.note(681,-37,'门槛',.36,honey,28,level);
 const t=c.T(64,'门槛'),s=c.T(64,'再加');
 c.move(level,t-.28,1.01,{y:234});p.p(t,'point','look');
 c.move(level,s-.43,.98,{y:128});p.p(s-.35,'pointUp','worry',.74);
 const watch=group(c.svg,560,268);
 rect(watch,-19,-75,38,150,wood,walnut);oval(watch,0,0,45,45,honey,5,night);
 path(watch,'M0 -31V0L23 9',light,4);dot(watch,0,0,5,honey);
 c.on(watch,c.T(64,'更贵')-.68);
 const house=group(c.svg,786,334);
 path(house,'M-79 0V-95L0 -160L79 -95V0ZM-99 -84L0 -167L99 -84M-19 0V-61H19V0',light,3,walnut);
 for(const x of [-47,47])rect(house,x-13,-78,26,33,honey,'#a57a44');
 c.on(house,c.T(64,'更大的')-.61);p.p(c.end-1.58,'reach','look');
});
scene(65,66,'breakfast',c=>{
 c.floor(112,858);const a=c.actor(344,268,{pose:'sit',face:'smile',dress:'#ae7bc8',beard:true});
 chair(c.back,344,420,1.03);const table=group(c.svg);
 bench(table,609,319,358);meal(table,510,319,1.15);
 for(let j=0;j<3;j++)leafPear(table,612+46*j,294,1.17,16*j-14);
 oval(table,665,314,91,5,wood,3,walnut);
 const robe=group(a.root);
 path(robe,'M-11 -130L19 -122L5 -78L66 -61L47 -19L-20 -26Z','#c899dd',3,'#68417c');
 path(robe,'M-10 -116L2 -85M-19 -36L50 -28',light,3);a.root.insertBefore(robe,a.body);
 c.on(robe,c.T(65,'紫色')-.65);c.on(table,c.T(65,'宴乐')-1.36);
 a.p(c.T(65,'细麻')-.37,'sit','grin',.6,{a1:43,e1:82});a.p(c.T(65,'天天')+.05,'sit','smile',.59,{a1:72,e1:24});
 a.yes(c.T(66)+.2,2);
 const s=c.T(66,'死了'),t=c.T(66,'一滴');
 c.off(table,s-.37,.75);c.off(robe,s-.32,.64);a.p(s-.39,'sit','sad',1.1,{head:26});
 c.on(rainDrop(c.svg,572,245,1.52),t-.67);a.p(t-.47,'sit','worry',.89,{a1:122,e1:-8,lean:14,head:-28});
 a.p(c.T(66,'都要不到')-.48,'sit','sad',1.14,{head:27});
});bg(66,'vanitas');
words(67,68,'harvest',[67,'label','真正的富足'],[[67,'神是'],'quote','含有一切不朽甘饴的无尽库藏'],[68,'term','不朽'],[[68,'不会坏'],'line','不会坏，不会腻，也用不完。']);
verse(69,69,'dawn','诗篇 34:8','你们要尝尝主恩的滋味，便知道他是美善。','投靠他的人有福了！');
scene(70,70,'vanitas',c=>{
 c.floor();const p=c.actor(260,264,{pose:'stand',face:'look'});
 const fruit=group(c.svg),fresh=leafPear(fruit,0,0,1.47),rot=group(fruit);
 path(rot,'M0 -27 Q-14 -30 -14 -11C-49 31 32 42 25 7Q4 -26 0 -27Z',wood,2,'#77503a');
 path(rot,'M-2 -23L4 -39',wood,3);for(const [x,y] of [[-8,-4],[9,8],[-11,14]])dot(rot,x,y,5,'#492926');
 p.w(.28,459,1.76);p.p(1.71,'reach','look');const s=c.T(70,'甘饴'),t=c.T(70,'过期');
 c.follow(fruit,u=>mix([564,228],wrist(p,1,8,-6),ease((u-s+.47)/.46)));
 p.p(s+.11,'carry','smile',.85,{head:17});c.off(fresh,t-.54,.9);c.on(rot,t-.54,.9);
 p.p(t-.39,'stand','sad',.88,{head:19});p.turn(c.tl,t+.72,-1,.64);c.sun(233,155,149,t+1);
 p.p(t+1.44,'pray','content',.94,{head:-17});c.off(fruit,t+.56,.54);
});

// 屏上满是回声，奉献箱旁只有两枚小钱。
page(71,71,'letter');
function handset(c){
 const phone=group(c.back,679,236);rect(phone,-126,-185,252,370,light,'#182129',26,4);
 rect(phone,-41,-167,82,6,wood,wood,3);rect(phone,-38,161,76,4,wood,wood,2);
 return phone;
}
scene(72,73,'money',c=>{
 const p=c.actor(294,259,{pose:'think',face:'look'});c.floor();const screen=handset(c);
 c.note(0,-110,'直播',.22,light,31,screen);rect(screen,-87,-69,174,65,ember,'#774236',14);
 c.note(0,-36,'打赏',c.T(72,'主播')-.48,light,31,screen);
 p.p(c.T(72,'网络')-.46,'give','smile');p.w(2.5,414,1.31);
 const cash=c.note(0,62,'几万、十几万',c.T(72,'几万')-.51,honey,28,screen);
 p.p(c.T(72,'打赏')-.22,'reach','grin');const s=c.T(73,'父母');
 c.off(cash,s-.72);c.note(0,39,'父母的积蓄',s-.49,ember,28,screen);c.note(0,99,'单位的钱',c.T(73,'单位')-.46,ember,28,screen);
 p.p(s-.23,'cross','neutral');p.p(c.T(73,'为什么')-.34,'think','look');
});
scene(74,75,'tavern',c=>{
 const p=c.actor(413,260,{pose:'reach',face:'look'});c.floor();const screen=handset(c);
 const gift=coin(c.svg,505,236,1.23);c.move(gift,.27,1.16,{x:682,y:139});c.off(gift,1.23);
 const names=['谢谢你！','谢谢支持','谢谢！','谢谢大哥'];
 for(let j=0;j<4;j++){
  const y=-111+58*j,t=c.T(74,'喊他')-.3+j*.85;
  const row=group(screen);rect(row,-97,y-23,194,46,wood,'#283b45',11,1.5);
  c.on(row,t,.29);c.note(0,y,names[j],t,honey,27,row);
 }
 p.p(1.52,'stand','smile');p.p(c.T(74,'满屏')-.39,'cross','grin',.68,{head:-18});
 c.note(0,125,'大哥',c.T(74,'大哥')-.52,light,34,screen);
 p.p(c.T(75,'自己')-.54,'open','grin',.86);p.yes(c.T(75,'慷慨')+.18,1);
});
words(76,76,'vanitas',[76,'label','挥霍捞到了什么？'],[[76,'只是'],'key','慷慨的影子'],[[76,'被人感谢'],'quote','被人感谢，被人仰望。']);
scene(77,77,'dewitte',c=>{
 c.floor();const p=c.actor(213,241,{veil:true,dress:true,pose:'carry',extra:{head:19},face:'look'});
 const chest=group(c.svg,589,307);rect(chest,-79,-25,158,136,wood,walnut);
 rect(chest,-85,-32,170,22,honey,'#71513b');rect(chest,-30,-22,60,5,ink,ink);
 path(chest,'M-64 -6V103M64 -6V103',wood,4);
 p.w(.62,517,4.59,{aw:0});p.p(5.18,'give','look',.87,{head:18});
 const t=c.T(77,'投了');c.touch(p,1,t-.94,t+1.19,()=>[584,239],.45);
 for(let i=0;i<2;i++){
  const money=group(c.svg);coin(money,0,0,.41);
  const at=t-.06+i*.51;
  c.follow(money,u=>mix(wrist(p,1,20*i-10,-7),[575+20*i,289],clamp((u-at)/.41)**2));
  c.off(money,at+.32,.14);
 }
 p.p(t+1.03,'relax','content',.55,{head:17});
});
verse(78,78,'dewitte','马可福音 12:43  节选','我实在告诉你们，这穷寡妇投入库里的，','比众人所投的更多。');
paired(79,79,'hands','一切慷慨的源头是神',[79,'挥霍','自己的面子',[79,'自己']],[[79,'慷慨'],'慷慨','别人的需要',[79,'别人']]);
verse(80,81,'sunbeams','雅各书 1:17','各样美善的恩赐和各样全备的赏赐，','都是从上头来的，从众光之父那里降下来的。','在他并没有改变，也没有转动的影儿。');
words(82,82,'dawn',[82,'quote','挥霍只得到影子，'],[[82,'神那里'],'line','在神那里，'],[[82,'没有转动',-.31],'answer','没有转动的影儿。']);
function shower(c,x,y,t,d,n,span){
 for(let j=0;j<n;j++){
  const a=group(c.back,x+(j*173%span),y+(j*37%51)),r=path(a,'M0 0l-8 24',sky,2);
  const at=t+j*.071;c.on(r,at,.14,.83);c.move(r,at,d,{x:-51,y:164},'none');c.off(r,at+d-.23,.23);
 }
}
scene(83,83,'harvest',c=>{
 c.floor();const p=c.actor(484,252,{pose:'stand',face:'neutral'});
 p.p(1.04,'relax','look');p.p(2.69,'open','content',1.17,{head:-16});
 c.pulse(p,c.T(83,'生命')-.4);
 c.sun(694,112,136,c.T(83,'阳光')-.72);shower(c,271,46,c.T(83,'雨水')-.26,1.15,22,421);
 const t=c.T(83,'独生子');p.p(t-.72,'kneelPray','content',1.17);
 seam(c,c.svg,'M664 164V393',t-.67,.87,honey,7);seam(c,c.svg,'M608 228H720',t-.16,.66,honey,7);
});

// 每日的供应与过夜的吗哪。
page(84,84,'money');
function jar(g,x,y,k=1){
 const v=group(g,x,y,0,k);
 path(v,'M-43 -82Q-28 -62 -48 -48Q-57 -14 -32 0H32Q57 -14 48 -48Q28 -62 43 -82Z',wood,3,'#81563d');
 path(v,'M-45 -48Q0 -41 45 -48M-47 -40Q0 -32 47 -40',honey,2);
 oval(v,0,-82,45,9,wood,3,'#312725');return v;
}
scene(85,86,'sierra',c=>{
 const p=c.actor(249,254,{pose:'stand',face:'look'});c.floor();
 c.sun(722,146,144,c.T(85,'每天')-.76);jar(c.back,619,420);
 const grains=[];
 for(let j=0;j<21;j++){
  const grain=oval(c.back,j<17?344+(j*109)%213:543+5*(j-17),j<17?400+j*7%17:402,5,3,light,1.1,light);
  c.on(grain,c.T(85,'降下')-.63+j*.07,.3);grains.push(grain);
 }
 p.p(1.32,'open','content');p.w(3.51,478,2.11);p.p(5.58,'think','look');
 p.p(c.T(86,'不放心')-.65,'kneel1','worry',.89,{head:13,lean:18});
 const t=c.T(86,'偷偷'),s=c.T(86,'藏起来');
 p.p(t-.62,'kneel1','look',.52,{lean:71,head:-9,a1:15,e1:9});
 p.p(t+.15,'kneel1','worry',.8,{lean:38,a1:58,e1:25});
 c.touch(p,1,t-.65,t+1.24,u=>mix([543,400],[584,308],ease((u-t)/.66)),.38);
 for(let j=0;j<4;j++){
  c.off(grains[20-j],t-.1,.19);
  const a=dot(c.svg,0,0,4,light);c.on(a,t-.12,.22);
  c.follow(a,u=>mix(wrist(p,1,5*j,-5),[607+8*j,339],ease((u-t-.67-j*.04)/.55)));
  c.off(a,t+1.13+j*.04,.21);
 }
 const lid=group(c.svg,619,307);oval(lid,0,0,47,10,honey,2,walnut);c.on(lid,s-.51);c.move(lid,s-.42,.47,{y:337});
});
scene(87,87,'dawn',c=>{
 const v=jar(c.svg,503,409,2.53),cap=group(v,0,-82);
 oval(cap,0,0,47,10,honey,2,walnut);rect(cap,-9,-16,18,7,wood,walnut,3,1.4);
 const t=c.T(87,'早晨');c.sun(222,173,115,t-1.13);
 c.move(cap,t-.98,1.36,{x:93,y:-126,rotation:15});c.off(cap,t+.18,.61);
 for(let i=-2;i<=2;i++)c.on(oval(v,11*i,-83,6,3,light,1,light),t-.36,.26);
 const worm=c.T(87,'生虫');
 for(let j=0;j<3;j++){
  const a=group(v,21*j-20,-85);
  seam(c,a,'M0 0q-7 -8 0 -12t2 -12',worm-.46+.21*j,.65,jade,2.7);
  c.move(a,worm+.11,.31,{rotation:j%2?17:-15,yoyo:true,repeat:3});
 }
});
together(87,'出埃及记 16:20  节选','然而他们不听摩西的话，内中有留到早晨的，','就生虫变臭了。');
words(88,88,'sunrise',[88,'line','你积攒的保不住你。'],[[88,'保住你的是'],'answer','保住你的是每天供应你的那一位。']);
function storehouse(g,x,y,k){
 const a=group(g,x,y,0,k);
 path(a,'M-97 0V-127L0 -211L97 -127V0ZM-118 -123L0 -221L118 -123',wood,4,'#50342b');
 rect(a,-39,-99,78,98,honey,walnut,2,2.5);path(a,'M-39 -99L39 0M39 -99L-39 0',wood);oval(a,0,-143,18,18,honey,3);
 return a;
}
scene(89,89,'harvest',c=>{
 c.floor();const p=c.actor(271,246,{pose:'think',face:'look'});
 const small=storehouse(c.back,661,419,.72),large=storehouse(c.back,661,419,1.46);
 const t=c.T(89,'拆了');p.p(t-1.12,'point','look');c.off(small,t-.51,.64);
 c.on(large,t+.16,.86);p.p(t+.39,'open','grin',.79);p.say(c.T(89,'自己')-.36,1.06,'smile');
});
verse(90,91,'starry','路加福音 12:19–20  节选','“只管安安逸逸地吃喝快乐吧！”','神却对他说，“无知的人哪，今夜必要你的灵魂。','你所预备的要归谁呢？”');
words(92,92,'vanitas',[92,'label','悭吝想得到什么？'],[[92,'积聚'],'quote','靠积聚得到安全。'],[[92,'只有神'],'line','只有神是具备一切的。']);
verse(93,93,'sea','诗篇 50:12','我若是饥饿，我不用告诉你，','因为世界和其中所充满的都是我的。');
scene(94,94,'money',c=>{
 c.floor();c.sun(678,166,146,.23);const p=c.actor(249,261,{pose:'stand',face:'look'});
 const cash=group(c.svg);for(let j=0;j<3;j++)coin(cash,j*15,-j*4,.86);
 const t=c.T(94,'人什么'),s=c.T(94,'拼命');c.on(cash,t-.76);p.w(t-.67,465,1.84);
 p.p(s-.49,'reach','worry');c.follow(cash,u=>mix([558,236],wrist(p,1),ease((u-s)/.33)));
 p.p(s+.27,'cross','frown',.79,{head:19,lean:9});p.p(s+1.38,'cross','worry',.84,{head:23,lean:14});
});

// 同门的两卷竹简。人物只在署名中出现。
page(95,95,'babel');
function slips(c,x,y,name,t){
 const a=group(c.svg,x,y);
 for(let i=-4;i<=4;i++){
  rect(a,i*21-9,-102,19,204,wood,'#513b2d',4,1.3);
  for(const j of [-73,73])path(a,'M'+(i*21-10)+' '+j+'h21',honey,2.5);
 }
 rect(a,-29,-61,58,122,honey,'#352a26');
 for(let i=0;i<2;i++)c.note(0,i*46-23,name[i],t,light,38,a);
 c.on(a,t-.22);return a;
}
scene(96,97,'fankuan',c=>{
 const a=slips(c,298,227,'庞涓',c.T(96,'庞涓')-.58),b=slips(c,696,227,'孙膑',c.T(96,'孙膑')-.44);
 const s=c.T(96,'同学'),t=c.T(97,'骗来');
 const tie=seam(c,c.back,'M393 227H604',s-.45,.79,wood,3);
 const label=c.note(495,187,'同学',s-.46,light,27);
 c.note(298,376,'魏国将军',c.T(96,'魏国')-.58,honey,29);
 c.off(tie,t-1.07);c.off(label,t-1.16);c.move(b,t-.76,1.02,{x:560});
 c.note(560,376,'受刑',c.T(97,'双脚')-.59,ember,30);
 const bars=group(c.svg,560,227);
 for(const x of [-85,-46,46,85])path(bars,'M'+x+' -113v226',wood,5);
 path(bars,'M-98 -94H98M-98 97H98',wood,5);c.on(bars,c.T(97,'一辈子')-.82);
});
together(96,'战国  ·  《史记》','庞涓和孙膑');
scene(98,98,'fankuan',c=>{
 const t=c.T(98,'马陵'),s=c.T(98,'兵败');
 const a=slips(c,277,228,'庞涓',.04),b=slips(c,529,228,'孙膑',.15);
 c.move(b,.49,1.14,{x:786});c.note(786,380,'齐国',.88,jade,30);
 c.note(514,81,'马陵',t-.64,honey,35);
 for(const d of [-1,1])seam(c,c.back,'M671 '+(218+107*d)+'Q541 '+(220+93*d)+' 505 234',t-.1,.94,wood,3);
 c.move(a,t+.21,1.27,{x:495});c.move(a,s-.31,.89,{rotation:-4,y:249,opacity:.26});
 c.note(504,394,'兵败',s-.23,ember,30);
});
together(98,'《史记》','孙子吴起列传');
verse(99,99,'choir','撒母耳记上 18:7  节选','扫罗杀死千千，大卫杀死万万。');
verse(100,100,'vanitas','撒母耳记上 18:9','从这日起，扫罗就怒视大卫。');
words(101,101,'geographer',[101,'label','2009 年  ·  《科学》'],[[101,'日本'],'line','人在嫉妒时，大脑有什么反应？']);
paired(102,103,'study','研究中观察到的脑区活动',[102,'嫉妒别人','与疼痛有关',[102,'疼痛']],[[103,'倒了霉'],'那个人倒霉','与奖赏有关',[103,'奖赏']]);
scene(104,104,'games',c=>{
 c.floor();const a=c.actor(301,258,{pose:'cross',face:'frown'}),b=c.actor(678,251,{hair:true,f:-1,pose:'give',face:'smile'});
 const s=c.T(104,'倒霉');const cup=group(c.svg);
 path(cup,'M-29 -28H29Q25 4 0 4Q-25 4 -29 -28ZM0 4V21M-16 21H16',honey,4,'#975a28');
 c.follow(cup,t=>mix(wrist(b,1,0,-21),[507,396],clamp((t-s+.48)/.72)**2).concat(83*ease((t-s+.46)/.72)));
 a.p(.65,'tense','sad',.66,{lean:16,head:19});c.pulse(a,.76,13);
 b.p(s-.27,'squat','sad',.76,{head:24});a.p(c.T(104,'一点快乐')-.68,'cross','smile',.69);
});
verse(105,105,'bones','箴言 14:30','心中安静是肉体的生命，','嫉妒是骨中的朽烂。');
function highSeat(c){
 const a=group(c.back);
 for(let i=0;i<3;i++)rect(a,485+45*i,369-i*51,377-45*i,51,wood,'#433329',2);
 chair(a,690,266,1.3);return a;
}
scene(106,106,'babel',c=>{
 highSeat(c);c.floor();const p=c.actor(206,250,{face:'frown',pose:'cross'});
 p.w(.31,443,2.32);p.p(c.T(106,'最高')-.28,'pointUp','look');c.sun(698,152,151,c.T(106,'只有')-.88);
 p.p(c.T(106,'只有')-.32,'tense','worry',.89,{head:-18});
});
verse(107,108,'sierra','诗篇 113:4–5','耶和华超乎万民之上，他的荣耀高过诸天。','谁像耶和华我们的神呢？他坐在至高之处。');
scene(109,110,'babel',c=>{
 const high=highSeat(c);c.floor();chair(c.back,259,420);
 const p=c.actor(443,250,{face:'frown',pose:'tense',extra:{head:-18}});
 p.p(1.25,'cross','angry');p.p(c.T(109,'安排')-.53,'pointUp','frown');p.p(4.63,'think','look',.76);
 const t=c.T(109,'至高'),s=c.T(110,'坐在');
 c.sun(688,155,136,t-.97);c.off(high,t+.24,1.53);
 p.w(t-.27,259,1.66);p.turn(c.tl,s-.47,1,.46);p.p(s-.03,'sit','content',.78);
 const q=c.actor(804,251,{f:-1,hair:true,pose:'carry',face:'smile',appear:s+.54});
 q.w(s+.94,569,2.17,{aw:0});
 const picture=group(c.svg);rect(picture,-73,-63,146,126,honey,'#314452');
 path(picture,'M-67 42L-25 -14L5 13L39 -32L68 43Z',jade,2,'#446250');dot(picture,-26,-33,13,honey);
 c.follow(picture,()=>wrist(q,1,-33,0));c.on(picture,s+.59);
 p.p(c.T(110,'别人')-.29,'sit','happy',.68,{a1:74,e1:39});p.yes(c.T(110,'高兴')-.47,2);
});bg(110,'artofpainting');

// 查尔斯顿。用九个空位记住遇难者，随后在同一页保留两句话。
page(111,111,'snowstorm');
scene(112,113,'abbey',c=>{
 const seats=group(c.svg),books=[];
 for(let j=0;j<9;j++){
  const x=211+j%3*248+Math.floor(j/3)*43,y=158+Math.floor(j/3)*128;
  const unit=group(seats,x,y);chair(unit,0,0,.69);
  const v=group(unit,16,-46,1,.62);
  path(v,'M0 -5Q-20 -22 -48 -16L-43 4Q-22 -3 0 9Q17 -4 44 4L49 -16Q18 -20 0 -5Z',light,2.3,'#a1825b');
  path(v,'M0 -5V9',walnut,2);books.push(v);c.on(v,c.T(112,'查经')-.89+j*.09,.43);
 }
 const t=c.T(113,'拔枪');
 for(const v of books)c.off(v,t-.23,.88);
 c.move(seats,t-.23,1.1,{opacity:.53});
});
together(112,'2015 年 6 月  ·  美国查尔斯顿','一间教会的查经聚会');
words(114,115,'abbey',[114,'label','两天后  ·  法庭上'],[[114,'女儿',-.71],'note','一位失去母亲的女儿说'],[[114,'我原谅',-.55],'key','“我原谅你。”'],[[115,'联邦法院',-.59],'quote','后来，联邦法院判处凶手死刑。'],[[115,'饶恕'],'line','饶恕和审判同时出现。']);
verse(116,117,'bible','罗马书 12:19','亲爱的弟兄，不要自己伸冤，宁可让步，听凭主怒。','因为经上记着，主说，“伸冤在我，我必报应。”');
words(118,118,'study',[118,'label','罗马书  ·  第十二章'],[118,'line','对个人说的话'],[[118,'紧接着'],'quote','下一章又说了什么？']);
verse(119,119,'dewitte','罗马书 13:4  节选','他是神的用人，是伸冤的，刑罚那作恶的。');
paired(120,120,'bible','罗马书  ·  第十二章和第十三章',[[120,'个人',-.8],'个人','不可私自报复',[120,'不可']],[[120,'地上的',-.51],'国家','审判约束恶',[120,'审判',-.57]]);
words(121,121,'sunbeams',[121,'quote','最完全的审判在神自己手里。'],[[121,'奥古斯丁'],'label','《忏悔录》  ·  卷二第六章'],[[121,'谁比',-.53],'line','谁比你的报复更公正呢？']);
scene(122,123,'money',c=>{
 const s=c.T(122,'一拳'),t=c.T(122,'十拳'),justice=c.T(123,'只有神');
 const left=group(c.svg),right=group(c.svg),beam=group(c.svg,499,183);
 path(c.back,'M420 418H580L500 139ZM500 140V417',wood,4,'#413128');
 path(beam,'M-268 0H268',honey,7);dot(beam,0,0,11,light);
 for(const p of [left,right])path(p,'M-102 118L0 0L102 118Q0 156 -102 118Z',wood,3);
 const angle=u=>.29*(ease((u-t+.39)/1.14)-ease((u-justice+.44)/1.21));
 c.follow(beam,u=>[499,183,angle(u)*180/Math.PI]);
 for(const d of [-1,1])c.follow(d<0?left:right,u=>[499+d*234*Math.cos(angle(u)),183+d*234*Math.sin(angle(u))]);
 c.on(dot(left,0,104,12,light),s-.75);
 const extra=group(right),keep=group(right,-14,104);
 for(let i=0;i<10;i++){
  const row=i<4?0:i<7?1:i<9?2:3,x=[-42,-14,14,42,-28,0,28,-14,14,0][i];
  c.on(i===1?dot(keep,0,0,12,ember):dot(extra,x,104-row*25,12,ember),t-.61+.08*i,.22);
 }
 const words=group(c.svg);
 c.note(265,89,'一拳',s-.84,light,31,words);c.note(733,89,'十拳',t-.66,ember,31,words);
 for(const [j,w] of ['骄傲','委屈','看不清的事实'].entries())c.note(729,122+j*39,w,c.T(123,w)-.52,ember,27,words);
 c.off(words,justice-.63);c.off(extra,justice-.4,.78);c.move(keep,justice-.14,.68,{x:0});
 c.note(501,87,'一分不多，一分不少。',justice+.57,honey,34);
});
verse(124,125,'balticcross','彼得前书 2:23','他被骂不还口，受害不说威吓的话，','只将自己交托那按公义审判人的主。');
scene(126,126,'prayer',c=>{
 const p=c.actor(411,266,{pose:'tense',face:'angry',extra:{a1:97,e1:42}});
 c.floor();const stone=group(c.svg);
 path(stone,'M-18 -6L-5 -21L14 -13L23 6L5 17L-20 12Z',wood,3,'#534d49');
 const t=c.T(126,'放下');p.p(t-.49,'squat','sad',.93,{head:20,lean:37,a1:18,e1:11});
 c.follow(stone,u=>mix(wrist(p,1),[496,402],clamp((u-t-.31)/.54)**2));
 p.p(t+1,'stand','sad',.86,{head:22});p.w(3.46,274,1.46);p.turn(c.tl,5.06,1,.46);
 const s=c.T(126,'公正');c.sun(654,171,177,s-.86);p.p(s-.04,'pray','content',.89,{head:-15});
});

// 恐惧。讲到传言时直接给出澄清，货架随后空下来。
page(127,127,'wave');
scene(128,129,'wave',c=>{
 const date=c.note(498,143,'2011 年 3 月',.08,honey,34);
 const place=c.note(498,237,'日本地震与福岛核事故',c.T(128,'日本')-.33,light,39);
 const w=c.T(128,'几天以后'),s=c.T(129,'货架');
 c.off(date,w-.47);c.off(place,w-.47);const shelf=group(c.back);
 for(let y=279;y<=407;y+=128)rect(shelf,147,y,706,13,wood,walnut,2);
 for(const x of [153,833])rect(shelf,x,149,14,271,wood,walnut);
 c.on(shelf,w-.04);
 for(let j=0;j<12;j++){
  const a=group(c.svg,223+j%6*110,276+128*Math.floor(j/6));
  path(a,'M-38 0L-32 -15Q-42 -55 -31 -77L-38 -90H38L32 -76Q42 -49 32 -13L38 0Z',sky,2,'#344957');
  path(a,'M-34 -80H34M-34 -9H34',sky,2);c.note(0,-43,'盐',w+.29+.05*j,light,27,a);
  c.on(a,w+.21+.05*j);c.off(a,s-.49+.12*j,.41);
 }
 const loc=c.note(500,81,'几天后，国内多地抢盐。',w+.22,light,32);
 const t=c.T(129,'传言');c.off(loc,t-.99);c.note(500,79,'吃碘盐不能防辐射。',t-.67,ember,36);
});bg(129,'dehooch');
scene(130,130,'mother',c=>{
 c.floor();const p=c.actor(326,247,{face:'worry',pose:'tense'});
 const kid=c.child(692,167,{pose:'stand',face:'look',f:-1});
 p.p(.6,'think','look');p.p(2.03,'cross','worry',.71,{head:16});kid.w(2.16,487,2.18);
 p.p(c.T(130,'健康')-.84,'kneel1','worry',.96,{head:12});c.pulse(kid,c.T(130,'健康')-.38,12);
 const s=c.T(130,'家人');kid.w(s-.98,398,1.03);
 p.p(s-.73,'kneel1','sad',.87,{a1:48,e1:68,a2:65,e2:42,lean:9,head:17});
 kid.p(s-.38,'hug','content',.91);p.p(c.end-1.88,'kneel1','content',.92,{a1:38,e1:82,a2:43,e2:64,lean:16,head:22});
});
page(131,131,'starry');
scene(132,133,'sea',c=>{
 const p=c.actor(490,254,{pose:'tense',face:'worry'});c.floor();
 const t=c.T(132,'绝对'),s=c.T(132,'世上');
 const shell=seam(c,c.back,'M303 419V248C303 12 677 12 677 248V419',t-.67,1.88,sky,5);
 p.p(t+.1,'pointUp','look');p.p(3.36,'relax','smile');
 c.off(shell,s-.93,.85);p.p(s-.69,'tense','worry');
 const a=c.T(133);p.p(a+.23,'think','look',.81,{head:-16});c.sun(735,123,163,a+.08);
 c.note(494,76,'只有神不受意外所困。',a+1.18,light,33);p.p(a+3.51,'pray','content',.85,{head:-18});
});bg(133,'sunrise');
verse(134,135,'ninth','诗篇 46:1–3  节选','神是我们的避难所，是我们的力量，','是我们在患难中随时的帮助。','所以，地虽改变，山虽摇动到海心，','……我们也不害怕。');
scene(136,136,'rainy',c=>{
 c.floor(81,921);const p=c.actor(208,247,{pose:'stand',face:'worry',extra:{lean:15,head:22}});
 for(let n=0;n<5;n++)shower(c,137,38,n*1.16,.9,18,732);
 const roof=group(c.back);
 path(roof,'M470 420V152L660 36L849 152V420',wood,6,'#322d2a');
 path(roof,'M432 173L660 30L890 173',honey,9);
 for(let n=0;n<5;n++)shower(c,140,226,n*1.14+.21,.97,15,319);
 p.w(.28,672,3.98);p.p(3.87,'relax','content',.97,{head:4});p.turn(c.tl,4.92,-1,.62);
});
words(137,137,'bible',[137,'label','《忏悔录》  ·  卷二第六章'],[137,'line','能使你所爱的和你脱离吗？'],[[137,'回声',-1.56],'quote','《罗马书》第八章的回声']);
verse(138,138,'hands','罗马书 8:35  节选','谁能使我们与基督的爱隔绝呢？');
verse(139,140,'eternity','罗马书 8:38–39  节选','无论是死，是生，是天使，是掌权的，','是有能的，是现在的事，是将来的事，','……都不能叫我们与神的爱隔绝。','这爱是在我们的主基督耶稣里的。');
scene(141,142,'avenue',c=>{
 c.floor();const p=c.actor(433,249,{face:'smile',pose:'stand'}),k=c.child(520,185,{pose:'stand',face:'look',f:-1});
 p.p(.32,'give','smile',.68,{head:13});k.p(.79,'reachUp','smile');
 // 随两肩移动寻找握手点。孩子屈膝时大人也俯身，手腕始终够得到。
 const shoulder=a=>a.at(a.geom(a.st).sh,a.st);
 const grip=()=>mix(shoulder(p),shoulder(k),.62);
 c.touch(p,1,.63,c.end+1,grip,.62);c.touch(k,1,.67,c.end+1,grip,.64);
 k.p(c.T(141,'自己')-.61,'squat','worry',.91,{a2:21,e2:41,head:19});
 p.p(5.13,'stand','look',.76,{lean:16,head:12});
 const t=c.T(142,'抓住');p.p(t-.41,'stand','smile',1.08,{lean:12,head:17});
 k.p(t-.07,'stand','content',1.11,{head:-18});k.yes(c.T(142,'不会')-.23);
});
together(141,'圣徒蒙保守','抓住他的那一只手不会松开。');
verse(143,143,'flock','约翰福音 10:28','我又赐给他们永生，他们永不灭亡，','谁也不能从我手里把他们夺去。');
words(144,144,'hands',[144,'line','我们害怕失去，'],[[144,'抓不住',-.51],'quote','因为我们抓不住。'],[[144,'神不会'],'line','神不会失去他所爱的，'],[[144,'抓得住',-.52],'answer','因为他抓得住。']);

// 希波城内。先看城墙，再看墙上的诗，床边不画人物。
question(145,145,'sunset',[145,'除了在你左右，还有可靠的安全吗？'],[[145,'写下'],'写下这句话的人后来是怎么离世的？']);
scene(146,147,'port',c=>{
 const wall=group(c.svg,492,258);
 rect(wall,-192,-29,384,127,wood,'#534239',2);
 for(const d of [-1,1]){
  const tower=group(wall,d*184,0);
  rect(tower,-38,-114,76,212,wood,'#675040',2);rect(tower,-44,-122,88,14,wood,walnut,2);
  for(const x of [-34,-8,18])rect(tower,x,-137,15,16,wood,walnut,2);
  rect(tower,-8,-77,16,43,honey,night,6);
 }
 path(wall,'M-34 98V32C-32 -11 32 -11 34 32V98Z',wood,3,'#1d2630');
 for(let i=0;i<5;i++)rect(wall,-140+i*61,-49,33,19,wood,'#534239',2);
 c.note(495,129,'希波城',.31,honey,38);c.note(495,201,'公元 430 年',.49,light,26);
 const t=c.T(146,'围困');
 for(let i=0;i<6;i++){
  const a=group(c.svg,i<3?77+i*42:838+(i-3)*42,330+i%3*16);
  path(a,'M0 0V-173M0 -172L41 -162L0 -133Z',ember,3,'#733c32');
  c.on(a,t-.99+i*.12);c.move(a,t-.9+i*.12,1.75,{x:'+='+(i<3?62:-62)});
 }
 c.note(494,416,'围城第三个月',c.T(147,'第三')-.53,ember,32);
});
together(146,'希波城之围','七十五岁的奥古斯丁病倒。');
scene(148,149,'bedroom',c=>{
 const bed=group(c.back,551,383);
 rect(bed,-266,-31,532,40,wood,'#5e4438');rect(bed,-259,-53,518,29,light,'#866c4a',13);
 oval(bed,-158,-68,88,18,light,2,'#a08767');
 for(const x of [-252,238])rect(bed,x,-24,16,61,wood,walnut,3);
 const t=c.T(148,'悔罪'),s=c.T(148,'贴在');
 for(let j=0;j<3;j++){
  const page=group(c.svg,294+j*204,172,-3+j*3);
  rect(page,-83,-109,166,218,wood,'#ddccaa',3);
  c.on(page,t-.98+.44*j,.64);
  for(let i=0;i<8;i++)seam(c,page,'M-57 '+(-74+i*20)+'h'+(113-((i+j)*17)%49),t-.81+.4*j+.15*i,.34,walnut,2.5);
  c.move(page,s-.76+.14*j,.81,{y:147,rotation:j-1});
  c.on(dot(page,0,-98,4,walnut),s-.3+.15*j);
 }
 const u=c.T(149,'流泪');
 const drop=rainDrop(c.svg,403,261,.41);c.on(drop,u-.61,.23);
 c.move(drop,u-.6,.61,{y:306},'sine.in');c.off(drop,u+.01,.38);
});
together(148,'波西提乌  ·  《奥古斯丁传》','把几篇悔罪的诗抄出来，贴在墙上。');
words(150,151,'port',[150,'quote','城外是敌军，'],[[150,'城里'],'quote','城里是一个快要离世的老人。'],[[150,'如果'],'line','如果安全是没有危险，'],[[150,'一点也',-.44],'line','他一点也不安全。'],[[151,'除了'],'answer','除了在神左右，没有可靠的安全。']);
question(152,152,'prayer',[152,'《海德堡要理问答》第一问'],[[152,'你活着',-.77],'你活着和死的时候，唯一的安慰是什么？']);
words(153,153,'balticcross',[153,'label','《海德堡要理问答》  ·  第一问  ·  答案大意'],[[153,'我不属于',-.61],'line','我不属于我自己。'],[[153,'身体'],'quote','我的身体和灵魂，无论活着还是死了，'],[[153,'都属于'],'answer','都属于我信实的救主耶稣基督。']);

// 不用人物表演悲伤。庭中树冠与空石凳由独立全幅插画接管。
page(154,154,'eternity');
scene(155,159,'fankuan',c=>{});
words(160,160,'sunset',[160,'label','《忏悔录》  ·  卷二第六章'],[[160,'悲伤',-.81],'line','悲伤想和你一样，'],[[160,'不可能',-.63],'answer','不可能有所丧失。']);
scene(161,162,'sunset',c=>{
 c.floor();const a=c.actor(398,258,{pose:'carry',face:'content',extra:{head:13}});
 const twig=group(c.svg),leaflet=group(c.svg);
 path(twig,'M0 0Q4 -34 26 -66',wood,3.4);path(twig,'M7 -34Q-41 -50 -35 -83Q6 -78 7 -34Z',leaf,2,'#44604a');
 path(leaflet,'M0 0Q26 -34 76 -17Q49 17 0 0Z',honey,2,'#997139');path(leaflet,'M0 0L59 -14',honey,1.5);
 c.follow(twig,()=>wrist(a,1));const t=c.T(161,'可是');
 c.follow(leaflet,u=>{
  const k=clamp((u-t)/3.84),[x,y]=mix(wrist(a,1,26,-66),[661,416],ease(k));
  return [x+36*Math.sin(k*4*Math.PI),y,27*Math.sin(3*Math.PI*k)+7*k];
 });
 a.p(1.38,'carry','smile',1,{head:12});a.p(t+.41,'reach','look',.96);a.p(t+2.11,'stand','sad',1.08,{head:22});
 c.sun(694,138,151,c.T(162)-.24);a.tears(c.tl,c.T(162,'信徒')-.43,1.47);
});
verse(163,163,'prayer','约翰福音 11:35','耶稣哭了。');
verse(164,164,'dawn','帖撒罗尼迦前书 4:13  节选','叫你们不至忧伤，像那些没有指望的人一样。');
scene(165,166,'letter',c=>{
 chair(c.back,273,420,1.14);const right=group(c.back);
 right.setAttribute('transform','translate(727 420) scale(-1 1)');chair(right,0,0,1.14);
 bench(c.svg,498,312,375);
 const two=[365,631].map((x,i)=>{
  const cup=group(c.svg,x,310);
  path(cup,'M-32 -49H32Q31 0 0 0Q-31 0 -32 -49Z',light,3,'#6a5648');
  path(cup,'M26 -41C62 -54 56 -9 21 -14',light,3);
  oval(cup,0,-49,32,5,honey,2,'#372821');
  const steam=group(cup);for(let j=0;j<2;j++)seam(c,steam,'M'+(j*18-10)+' -62q-15 -15 0 -32t-2 -34',.7+.31*i+.28*j,1.24,light,2.4);
  c.move(steam,1.44,3.09,{y:-14,x:i?-6:6});return steam;
 });
 c.off(two[1],c.T(165,'死了')-.17,1.29);c.off(two[0],c.T(165,'痛得')+.48,2.04);
 const t=c.T(166,'会死的人');
 c.note(497,88,'爱一个会死的人，',t-1.16,light,32);
 c.note(497,142,'好像这个人不会死一样。',c.T(166,'好像')-.56,honey,32);
});
together(165,'《忏悔录》  ·  卷四','一位挚友去世。');
verse(167,167,'sunrise','彼得前书 1:4','可以得着不能朽坏、不能玷污、不能衰残、','为你们存留在天上的基业。');
words(168,168,'dawn',[168,'line','这是唯一一样'],[[168,'不会失去',-.36],'answer','不会失去的东西。']);

// 还原开场的牌子。留下的问题是我自己给它取了什么名字。
words(169,170,'study',[169,'label','第六章中  ·  三句话'],[170,'term','第一句'],[[170,'每种罪',-.49],'line','每种罪都给自己起了一个好听的名字。']);
paired(171,171,'vanitas','给自己起的名字',[171,'愚蠢','单纯',[171,'单纯']],[[171,'懒惰'],'懒惰','恬静',[171,'恬静']],[[171,'奢侈'],'奢侈','富足',[171,'富足']],[[171,'挥霍',-.26],'挥霍','慷慨',[171,'慷慨',-.89]]);
words(172,173,'sunbeams',[172,'term','第二句'],[[172,'每一个'],'quote','每一个好听的名字背后，'],[[172,'都藏着'],'line','都藏着一样只有神才真正拥有的东西。'],[173,'call','纯一　安息　富足'],[[173,'慷慨'],'call','慷慨　拥有一切　至高'],[[173,'公义'],'call','公义　安全　永不失去']);
words(174,174,'study',[174,'term','第三句'],[[174,'罪是',-.37],'big','罪是冒牌货。'],[[174,'人'],'quote','人在罪里拼命想抓住的，'],[[174,'其实'],'line','其实都在神那里，而且是真的。']);
question(175,175,'prayer',[[175,'问题',-.52],'我最常给自己的哪样毛病'],[[175,'我最常',-.24],'起好听的名字？']);
scene(176,176,'letter',c=>{
 const t=c.T(176,'揭下');c.note(496,226,'我真正想要什么？',t+.43,light,36);
 const cover=group(c.svg);
 rect(cover,283,166,426,119,wood,'#46342d',9);
 rect(cover,291,174,410,103,honey,'none',4,1.5);
 c.note(496,226,'好听的名字',.06,honey,40,cover);
 c.move(cover,t-.26,1.14,{rotation:-9,x:57,y:-145,svgOrigin:'496 226'});c.off(cover,t+.41,.61);
 c.note(496,316,'本来只有神才能给吗？',c.T(176,'是不是')-.37,honey,34);
});
words(177,178,'study',[177,'label','下一次  ·  第六章最后一段'],[[177,'人远离',-.58],'quote','人远离神、反对神，'],[[178,'其实'],'line','其实还是在倒行逆施地模仿神。'],[[178,'回到',-.61],'quote','再回到那次偷窃。']);bg(178,'pears');
scene(179,180,'pears',c=>{
 c.floor();const pear=leafPear(c.back,683,279,2.14,-9),bars=group(c.svg);
 for(let i=0;i<5;i++)path(bars,'M'+(587+i*48)+' 114V412',wood,6);
 path(bars,'M560 131H806M560 395H806',wood,6);
 const p=reader(c,327);p.p(.31,'give','look');c.on(bars,c.T(179,'囚徒')-.66,.87);
 p.p(c.T(179,'虚假')-.62,'think','worry');
 const end=c.T(180);c.off(bars,end-.29);c.off(pear,end-.05);
 p.p(end+.09,'wave','smile',.62);p.waveHand(c.tl,end+.63,1.49,.69,1.45);
});
together(179,'卷二  ·  第六章','我偷梨是不是在模仿囚徒们的虚假自由？');
