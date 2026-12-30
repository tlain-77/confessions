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
// 第二章下。开头在观众席看别人的眼泪，结尾让座位空下来。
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
function lamb(c,x,y,k=1,f=1){
 const g=group(c.svg),a=group(g);a.setAttribute('transform','scale('+f+' 1)');
 const legs=[-38,23].map(i=>path(a,'M'+i+' 7V57',wood,7));
 for(const [ax,ay,r] of [[-48,2,22],[-30,-16,27],[-1,-18,28],[27,-12,25],[36,11,21],[10,14,27],[-22,10,26]])
  dot(a,ax,ay,r,light);
 oval(a,48,-6,21,27,wood,2,walnut);oval(a,28,-17,16,7,wood,2,walnut);dot(a,56,-9,3,honey);
 path(a,'M56 10L64 7',wood,1.6);
 const drift={x,y,step:0};c.follow(g,t=>{
  const swing=drift.step*Math.sin(11.1*t);
  legs.forEach((leg,i)=>leg.setAttribute('transform','rotate('+(i?-1:1)*21*swing+' '+(i?23:-38)+' 10)'));
  return [drift.x,drift.y-4*Math.abs(swing),swing*1.5,k];
 });
 return {g,walk:(s,to,d)=>{c.move(drift,s,d,{x:to});c.move(drift,s,.26,{step:1});c.move(drift,s+d-.28,.26,{step:0})}};
}
function crook(c,x){
 return path(c.back,'M'+x+' 413v-211q0 -56 -48 -52q-37 6 -25 40q7 15 23 4',wood,8);
}
function paper(c){
 const g=group(c.back,495,251,-3);
 panel(g,-221,-123,442,246,wood,'#dcc399',4);
 for(let i=-3;i<=3;i++)path(g,'M-194 '+(i*30)+'h388','#b59975',1.3);
 return g;
}
function pencil(c,g,x,y,t,d){
 const p=group(g);path(p,'M0 0L-3 -34L75 -131L95 -115L15 -21Z',wood,2,walnut);
 path(p,'M0 0L-2 -30L14 -21Z',night,1,night);
 c.on(p,t-.23);c.follow(p,v=>[x+211*ease((v-t)/d),y+26*Math.sin(3*Math.PI*ease((v-t)/d))]);
 c.off(p,t+d+.19,.29);
}
scene(0,0,'study',c=>{
 c.floor(130,858);const p=reader(c,313,249);
 p.p(.17,'give','smile');p.say(.53,1.23);p.p(2.05,'carry','look',.74,{head:16});
 c.note(683,163,'上一次',c.T(0,'上一次')-.22,light,35);
 c.note(683,263,'第十三至二十一句',c.T(0,'第十三')-.46,honey,33);
});
scene(1,1,'niagara',c=>{
 const t=c.T(1,'清泉'),a=c.T(1,'流进');
 c.note(308,102,'友谊的清泉',t-1.46,jade,35);
 trace(c,c.back,'M140 189Q259 239 397 186T614 201',t-.8,1.63,jade,7);
 trace(c,c.back,'M614 201Q664 240 668 325Q684 378 837 389',a-.73,1.32,clay,7);
 c.note(350,331,'情欲的深渊',a+.04,clay,37);
});
scene(2,2,'games',c=>{
 c.floor(110,899);stool(c,254);const p=c.actor(254,237,{pose:'sit',face:'look'});
 curtain(c,667,257,1.24);
 const t=c.T(2,'悲喜');p.face(c.tl,t-.73,'sad');p.face(c.tl,t+.52,'smile');
 p.p(c.T(2,'乐趣')-1.1,'sit','grin',.65,{lean:16,head:6});
});
together(2,'跟着戏中人悲喜','以悲痛为乐趣');
words(3,4,'letter',[3,'label','第二章  ·  第二十二至三十一句'],[4,'line','真正的同情是什么样子？'],[[4,'神的怜悯'],'line','神的怜悯又是什么样子？']);
question(5,5,'hands',[[5,'一句'],'这可能称为生活吗？']);
words(6,6,'study',[6,'label','卷三  ·  第二章'],[6,'main','通读最后十句']);
page(7,8,'hands');page(9,10,'letter');page(11,11,'prayer');
page(12,14,'bible');page(15,15,'games');page(16,16,'study');page(17,18,'flock');
page(19,19,'vanitas');page(20,20,'letter');page(21,21,'hands');page(22,23,'prayer');
words(24,25,'study',[24,'label','第二十二至二十六句'],[[24,'真正'],'line','人的同情'],[25,'line','神的怜悯']);
scene(26,26,'flock',c=>{
 c.floor(108,897);crook(c,247);lamb(c,318,376,.69);lamb(c,435,369,.84);
 const l=lamb(c,594,365,.94);l.walk(c.T(26,'像')-.38,828,1.83);
});
together(26,'第二十七至二十九句','一头走失的羊');
scene(27,28,'letter',c=>{
 const p=reader(c,481);c.floor(177,813);p.p(c.T(27,'问他自己')-.47,'carry','neutral',.61,{head:25});
 p.p(c.T(27,'生活吗')-.54,'give','look');p.p(c.T(28)+.26,'carry','look',.74,{head:18});p.say(c.T(28)+.89,1.37,'look');
});
together(27,'第三十、三十一句','这样的生活还能叫生活吗？');
// 爱的本分。理想的一天，诊室和消防站都很安静。
page(29,30,'study');
words(31,32,'hands',[31,'label','第二十二句  ·  大意'],[[31,'为不幸'],'quote','为不幸的人哀伤，是爱的本分。'],[32,'line','真有怜悯心的人，'],[[32,'一定'],'answer','宁愿没有叫他哀伤的事。']);
words(33,33,'letter',[33,'label','爱的责任'],[[33,'拉丁文'],'line','officio caritatis'],[[33,'就是'],'answer','爱的本分']);
words(34,34,'study',[34,'label','真挚的'],[[34,'拉丁文'],'line','germanitus'],[[34,'意思'],'answer','真正的、由衷的']);
scene(35,36,'avenue',c=>{
 const a=c.actor(217,251,{pose:'relax',face:'look'}),b=c.actor(627,222,{pose:'hugKnees',face:'sad',f:-1});
 c.floor(124,882);const t=c.T(36,'怜悯');a.w(.71,474,2.74);a.p(t-.78,'kneel1','worry',.88);
 a.p(t+.8,'kneel1','neutral',.79,{a1:63,e1:21});b.p(c.T(36,'心里')-.35,'sitFloor','look',.67);
 c.pulse(a,c.T(36,'最好')-.74);b.yes(c.T(36,'没有')+.21);
});
together(35,'真同情与假同情','最好世上没有这种不幸。');
scene(37,38,'doctor',c=>{
 c.floor(108,893);
 const room=group(c.back);panel(room,145,267,421,25,wood,walnut);path(room,'M166 293V419M540 293V419',wood,8);
 panel(room,184,186,97,80,jade,'#2d514c');path(room,'M204 226H261M233 200V252',light,8);
 stool(c,724);const a=c.note(481,114,'医生盼着什么？',c.T(37,'医生')-.63,honey,34);
 const t=c.T(37,'世上');c.off(a,t-.69);const b=c.note(486,114,'没有人得病',t-.18,light,41);
 const f=c.T(38);c.off(b,f-.44);c.off(room,f-.37);
 const hat=group(c.svg,481,326);path(hat,'M-87 -12Q-74 -157 0 -157Q78 -157 87 -12Z',clay,4,'#8b4438');
 path(hat,'M-106 -11H106M0 -153V-41M-78 -47H78',honey,11);
 c.on(hat,f+.29);c.note(482,92,'没有火灾',c.T(38,'没有')-.62,light,41);
});bg(38,'station');
together(37,'最盼望的事','一个医生，一个消防员。');
words(39,39,'study',[39,'quote','盼着有机会做好事，'],[[39,'爱自己'],'answer','爱的是自己做好事的样子。']);
scene(40,42,'prayer',c=>{
 const p=c.actor(324,248,{pose:'think',face:'look'});c.floor(136,860);
 const a=c.T(41,'记得'),b=c.T(41,'感谢'),d=c.T(41,'夸我'),t=c.T(42);
 p.p(c.T(40,'帮助')-.5,'give','smile');
 const q=group(c.svg);
 c.note(682,130,'记得我？',a-.72,light,38,q);c.note(682,221,'感谢我？',b-.51,light,38,q);c.note(682,312,'夸我？',d-.42,light,38,q);
 p.p(b-.25,'think','neutral');c.off(q,t-.36);
 p.p(t+.11,'pray','look');c.pulse(p,t+.1);c.note(679,234,'宁愿没有这个机会',t+.38,honey,34);
});
scene(43,47,'mother',c=>{});
page(48,49,'letter');
words(50,51,'study',[50,'label','第二十三句  ·  反证'],[[50,'如果'],'line','假如有一种怀恶意的善意，'],[51,'quote','那么人也可以盼着别人不幸，'],[[51,'好让'],'answer','好让自己去怜悯。']);
scene(52,53,'letter',c=>{
 const a=c.T(53,'硬放'),u=c.T(53,'恶意');
 const l=group(c.svg),r=group(c.svg);
 panel(l,-134,-63,268,126,clay,night,3);panel(r,-134,-63,268,126,jade,night,3);
 c.note(0,0,'恶意',.21,clay,45,l);c.note(0,0,'善意',.43,jade,45,r);
 const press=s=>ease((s-a+.89)/1.04)-ease((s-u-.15)/.68);
 c.follow(l,s=>[241+123*press(s),245]);c.follow(r,s=>[759-123*press(s),245]);
});
together(52,'第二十三句  ·  malevola benevolentia','不怀好意的慈悲心肠');
question(54,55,'prayer',[54,'希望别人遭遇不幸，'],[[55,'希望'],'好来彰显自己的同情？']);
words(56,56,'study',[56,'label','他的同情是什么？'],[[56,'自私'],'key','自私'],[[56,'真正'],'quote','真正的同情不会盼着别人倒霉。']);
scene(57,58,'cafe',c=>{
 c.floor(125,870);const p=c.actor(352,234,{pose:'give',face:'smile'}),q=c.actor(651,239,{f:-1,pose:'relax',face:'worry'});
 const t=c.T(57,'拍一张'),focus=group(c.svg);
 for(const [x,y,r] of [[217,127,0],[807,127,90],[807,387,180],[217,387,270]])path(group(focus,x,y,r),'M0 45V0H45',honey,5);
 c.on(focus,t-.85,.24);c.off(focus,t+.36,.28);
 p.p(t-.74,'wave','grin');q.p(t-.15,'bow','sad');p.p(c.T(58)-.23,'give','smile');q.p(c.T(58)+.11,'stand','neutral');
 const cash=group(c.svg);panel(cash,-19,-10,38,20,jade,'#386452',1);c.follow(cash,()=>[...wrist(p),-8]);c.on(cash,c.T(58)+.29);
});
together(57,'慰问和捐款','为了让谁看见？');
words(59,59,'letter',[59,'label','第二十三句'],[[59,'那都'],'quote','那都不叫同情。'],[[59,'那叫'],'key','不怀好意的慈悲']);
page(60,60,'prayer');
words(61,62,'hands',[61,'label','第二十四句  ·  大意'],[[61,'有些'],'line','有些痛苦应当赞许，'],[[61,'但没有'],'line','没有一种痛苦应当喜爱。']);
paired(63,64,'letter','两个词',[63,'approbare','赞许',[63,'点头']],[64,'amare','喜爱',[64,'爱它']]);
scene(65,66,'prayer',c=>{
 const p=c.actor(336,251,{face:'sad',pose:'bow'});c.floor(131,875);
 c.note(685,147,'为罪忧伤',.18,light,36);c.note(685,246,'为别人的苦难忧伤',c.T(65,'为别人')-.18,light,34);
 p.p(c.T(65,'应当')-.33,'pray','look');p.yes(c.T(65,'赞许')-.44);
 p.p(c.T(66,'值得')-.46,'relax','neutral');p.turn(c.tl,c.T(66,'享受')-.8,-1,.55);
});
together(65,'可以赞许','不要拿悲伤来享受。');
words(67,68,'letter',[67,'label','接上第十七句'],[[67,'有时'],'quote','有时应该爱悲痛。'],[[68,'接受'],'line','接受悲痛，为对的事悲痛，'],[[68,'但不是'],'answer','不以悲痛为乐趣。']);
// 不受悲痛侵袭。照顾病人、厚此薄彼和自己的旧伤，用三个生活动作来讲。
page(69,70,'study');
words(71,72,'bible',[71,'label','第二十五句  ·  大意'],[[71,'主神'],'quote','你是主神，你爱灵魂，你怜悯我们。'],[72,'line','纯洁、高超、不朽坏'],[[72,'因为'],'answer','你不被任何痛苦伤害。']);
scene(73,73,'prayer',c=>{
 c.floor(135,887);const p=c.actor(635,228,{pose:'relax',face:'look'});
 p.turn(c.tl,c.T(73,'转过头')+.21,-1,.53);c.sun(324,134,183,1.07);p.p(c.T(73,'热爱')-.79,'pray','look',.89,{head:-8});
 c.pulse(p,c.T(73,'灵魂')-.13);
});
together(73,'转头对神说话','我的主，你热爱灵魂。');
words(74,75,'letter',[74,'label','我们的怜悯'],[[74,'情绪'],'line','常掺着自己的情绪'],[75,'quote','偏心，会累，'],[[75,'伤口'],'quote','也会被自己的伤口带着走。']);
words(76,77,'prayer',[76,'label','神的怜悯'],[[76,'纯洁'],'line','纯洁、高超、不朽坏'],[[76,'因为'],'quote','不受任何悲痛的侵袭。'],[[77,'不是说'],'answer','他在乎人的苦难。']);
verse(78,79,'bible','以赛亚书 63:9  ·  节选','他们在一切苦难中，他也同受苦难。');
scene(80,81,'doctor',c=>{
 c.floor(144,879);stool(c,590);const p=c.actor(186,231,{pose:'stand',face:'look'}),b=c.actor(590,237,{pose:'sit',face:'sad',f:-1});
 p.w(.2,439,2.62);p.p(c.T(80,'痛苦')-.78,'give','worry');b.p(c.T(80,'伤到')-.39,'sit','look',.61,{head:-9});
 p.p(c.T(81,'乱了分寸')-.91,'face','sad');p.p(c.T(81,'心肠')-.82,'bow','worry');
});
together(80,'神俯就的怜悯','我们却会被痛苦弄得乱了分寸。');
words(82,82,'hands',[82,'label','他的怜悯'],[[82,'永远'],'line','永远不会被痛苦耗尽，'],[[82,'也不会'],'answer','也不会被痛苦扭曲。']);
scene(83,84,'bedroom',c=>{
 c.floor(97,880);stool(c,312);const p=c.actor(312,237,{pose:'sit',face:'look'});
 const bed=group(c.back);panel(bed,448,294,357,67,wood,'#465565');path(bed,'M466 360V419M788 360V419',wood,8);
 oval(bed,726,283,72,14,light,3,'#dbcaa4');
 const days=c.note(585,143,'三天　五天',c.T(83,'三天')-.48,light,37);const t=c.T(83,'三年');
 c.off(days,t-.47,.28);const years=c.note(585,143,'三年　五年',t-.13,honey,37);
 p.p(t-.17,'sit','sad',1.41,{lean:27,head:25});const a=c.T(84);c.off(years,a-.16);
 c.sun(597,168,164,a+.59,.97);p.p(c.T(84,'出生')-.14,'sit','look',.88,{head:-14});
});bg(84,'sunrise');
together(83,'我们的怜悯会累','神却一天也不会疲倦。');
scene(85,86,'avenue',c=>{
 c.floor(136,874);const p=c.actor(488,238,{pose:'stand',face:'neutral'}),l=c.actor(264,216,{face:'neutral'}),r=c.actor(723,231,{face:'smile',f:-1});
 const t=c.T(85,'自己人'),a=c.T(85,'别人');
 p.p(t-.4,'give','smile');r.yes(t+.23);p.turn(c.tl,a-.63,-1,.54);p.p(a-.21,'cross','neutral');l.p(a+.2,'bow','sad');
 c.pulse(l,c.T(86,'怜悯')-.12);c.pulse(p,c.T(86,'却')-.09);c.pulse(r,c.T(86,'临到')-.1);
});
together(85,'人的偏心','神的怜悯却临到世人的灵魂。');
scene(87,87,'hands',c=>{
 const p=c.actor(509,265,{pose:'give',face:'neutral'});c.floor(180,844);
 p.p(c.T(87,'自己的伤')-.82,'cross','sad',.67);c.pulse(p,c.T(87,'伤')-.08);
 p.p(c.T(87,'神的')-.46,'pray','look',.79);
});
together(87,'人的伤口','自己的伤会牵着我们的怜悯走。');
question(88,90,'study',[88,'但哪一人能如此呢？'],[89,'谁够资格做这些事呢？'],[90,'谁能像神那样怜悯人呢？']);
scene(91,92,'letter',c=>{
 const p=reader(c,333,247);c.floor(137,869);const t=c.T(91,'做不到');
 p.p(t-.92,'carry','worry',.65,{head:26});const a=c.note(689,225,'他做不到',t-.44,light,45);
 const b=c.T(92,'有一个人');c.off(a,b-.67);c.note(689,223,'有一个人做到了',b-.46,honey,39);p.p(b-.47,'give','look');
});
verse(93,94,'flock','马太福音 9:36','他看见许多的人，就怜悯他们，','因为他们困苦流离，如同羊没有牧人一般。');
scene(95,96,'lamb',c=>{
 c.floor(114,871);const a=c.T(95,'走近'),b=c.T(96,'十字架');
 const s=lamb(c,189,358,1);s.walk(a-.61,412,2.35);c.sun(613,238,184,c.T(95,'医治')-.62);
 trace(c,c.back,'M664 419V103',b-1.44,1.05,honey,9);trace(c,c.back,'M566 195H762',b-.54,.66,honey,9);
});
together(95,'主耶稣的怜悯','走近他们，医治他们，最后为他们上了十字架。');

// 主动走进剧场。用两张相邻的座位分开“我的痛”和“别人的痛”。
page(97,97,'letter');page(98,99,'games');
scene(100,100,'avenue',c=>{
 c.floor(143,885);curtain(c,721,244,1.12);
 const p=c.actor(205,231,{pose:'think',face:'sad'});
 p.p(c.T(100,'悲伤')-.58,'relax','look');p.w(c.T(100,'寻找')-.32,482,2.28);
});
together(100,'那时的我','我寻找可以悲伤的故事。');
words(101,101,'letter',[101,'label','第二十七句  ·  大意'],[101,'quote','别人的、虚假的、舞动的苦难'],[[101,'演员'],'line','演员越能挤出我的眼泪，'],[[101,'越讨我'],'answer','就越讨我喜欢。']);
scene(102,103,'games',c=>{
 c.floor(119,861);curtain(c,720,232,1.1);stool(c,390);
 const p=c.actor(157,237,{face:'look'});p.w(.53,390,2.57);p.p(c.T(102,'去找')-.68,'sit','look',.79);
 p.p(c.T(103,'悲哀')-.74,'sit','sad',.84,{lean:16,head:9});p.tears(c.tl,c.T(103,'让自己')-.61,1.59,1);
});
together(102,'“贪爱”和“追求”','他主动去找让自己难过的机会。');
scene(104,105,'tavern',c=>{
 c.floor(116,884);curtain(c,685,224,1.26);stool(c,259);
 const p=c.actor(259,237,{pose:'sit',face:'look'}),a=c.T(104,'舞动'),b=c.T(105,'眼泪');
 const puppet=group(c.svg);dot(puppet,0,-31,14,light);path(puppet,'M0 -16V35L-28 74M0 35L20 71M-45 22L0 0L41 -27',light,5);
 const strings=group(puppet);path(strings,'M0 -48V-102M-45 19V-102M41 -29V-102',wood,1.8);
 c.follow(puppet,s=>[679+26*Math.sin((s-a)*3.57)*ease((s-a)/1.14),264-23*Math.abs(Math.sin(4*s))*ease((s-a)/1.03),7*Math.cos(4*s),1]);
 p.p(b-.92,'sit','sad',.81,{lean:12});p.tears(c.tl,b-.34,1.88,.94);
});
together(104,'剧中的苦难','别人的、虚假的、舞动的');
scene(106,106,'bedroom',c=>{
 const p=c.actor(362,257,{pose:'carry',face:'look'});c.floor(105,871);
 const phone=group(c.svg);panel(phone,-17,-39,34,61,sky,night,5);panel(phone,-13,-33,26,42,jade,'#467070',2);
 c.follow(phone,()=>[...wrist(p,1),-9]);p.p(c.T(106,'找悲伤')-.67,'carry','sad',.71,{head:25});
 c.note(691,150,'虐心的剧',c.T(106,'虐心')-.48,light,33);c.note(691,235,'悲伤的歌',c.T(106,'歌来听')-.86,light,33);
 const t=c.T(106,'越哭');p.tears(c.tl,t-.51,1.9);p.face(c.tl,t+.61,'smile');c.note(690,340,'痛快？',t-.29,honey,40);
});
words(107,108,'study',[107,'label','一千六百年前'],[108,'quote','不是难过找上了他，'],[[108,'是他去'],'key','是他去找难过。']);
words(109,110,'letter',[109,'label','贪爱哀情的刺激'],[[109,'很要紧',-.59],'big','刺激'],[[110,'那种'],'quote','被悲伤刺激一下的感觉']);
scene(111,112,'games',c=>{
 c.floor(138,862);stool(c,267);const p=c.actor(267,237,{pose:'sit',face:'look'}),g=curtain(c,690,226,1.14);
 const a=c.T(111,'吓一跳'),b=c.T(112,'催泪片'),d=c.T(112,'眼泪');
 const mark=c.note(0,0,'！',a-.16,honey,68,g);c.off(mark,a+.54,.28);
 p.p(a-.19,'sit','wow',.24,{lean:-21,head:-15,a1:134,e1:22});
 p.p(a+.45,'sit','neutral',.63);p.p(b+.23,'sit','look',.46,{lean:12});
 p.p(d-.17,'sit','sad',.64,{lean:5,head:14});p.tears(c.tl,d-.06,1.9);
});
together(111,'同一张座位','被吓一跳，或是眼泪涌上来。');
scene(113,113,'letter',c=>{
 c.floor(118,886);stool(c,267);const p=c.actor(267,237,{pose:'sit',face:'sad'}),g=curtain(c,690,226,1.14);
 c.off(g,.31);p.p(.61,'stand','neutral',.79);p.w(1.45,753,4.59);p.p(6.26,'stand','neutral');
});
together(113,'散场','日子照旧，心没有真的改变。');
page(114,115,'flock');
words(116,117,'shepherd',[116,'label','第二十八句  ·  大意'],[[116,'不幸的羊'],'line','我是一头不幸的羊，离开了你的羊群，'],[117,'quote','不耐烦你的看护，被可耻的疥疮玷污了。']);
scene(118,118,'lamb',c=>{
 c.floor(134,874);const a=lamb(c,209,343,1.31);a.walk(.66,351,2.09);
 c.note(695,182,'pecus',c.T(118,'拉丁文')-.26,honey,52);
 c.note(695,280,'羊一类的牲畜',c.T(118,'就是羊')-.41,light,34);
});
scene(119,121,'flock',c=>{});
verse(122,123,'bible','彼得前书 2:25  ·  节选','你们从前好像迷路的羊，','如今却归到你们灵魂的牧人监督了。');
scene(124,124,'rain',c=>{
 c.floor(107,906);const p=lamb(c,321,355,1.12);p.walk(.23,537,2.54);
 const weeds=group(c.back,696,419);
 path(weeds,'M0 0Q36 -103 -5 -180M10 -75L83 -148M10 -56L-52 -109',leaf,4);
 path(weeds,'M10 -122L-16 -155L5 -138M46 -112L40 -141L54 -118',leaf,2,leaf);
 c.move(p.g,c.T(124,'得病')+.31,1.04,{opacity:.6});
});
together(124,'迷了路的羊','这又何足为奇呢？');
words(125,126,'study',[125,'label','第二十八句'],[[125,'何足'],'quote','这又何足为奇呢？'],[126,'line','他在承认，'],[[126,'离开神'],'answer','离开神的日子本来就是这样的。']);
scene(127,128,'shepherd',c=>{
 c.floor(123,885);crook(c,246);lamb(c,322,369,.88);
 const p=lamb(c,473,362,.99),t=c.T(128,'嫌');p.walk(t-.11,779,2.09);
 c.sun(310,298,189,c.T(127,'你的看护')-.56,1.21,.34);
});
together(127,'你的看护','它嫌这看护碍事，自己要走。');
scene(129,130,'avenue',c=>{
 c.floor(76,923);
 const p=c.actor(426,221,{pose:'think',face:'look',f:-1});
 const g=group(c.back);
 for(const [x,y,word] of [[243,124,'神的话'],[243,210,'教会的劝告'],[243,297,'父母的提醒']])c.note(x,y,word,c.T(129,word)-.37,light,33,g);
 const t=c.T(130,'烦'),a=c.T(130,'都是伤');
 p.p(t-.94,'cross','frown');p.turn(c.tl,t-.15,1,.48);p.w(t+.48,759,2.67);c.off(g,t+.89);
 p.p(a-.84,'bow','sad');p.p(c.T(130,'神在哪里')-.63,'shrug','worry');c.note(413,218,'神在哪里？',a+.2,honey,43);
});bg(130,'rainy');
page(131,132,'letter');page(133,133,'study');page(134,134,'vanitas');
words(135,135,'hands',[135,'label','第二十九句'],[[135,'分两段'],'line','分两段来看']);
page(136,137,'study');page(138,138,'letter');
scene(139,140,'games',c=>{
 c.floor(101,838);stool(c,302);const p=c.actor(302,237,{pose:'sit',face:'neutral'});curtain(c,701,230,1.14);
 const t=c.T(139,'内心'),b=c.T(140,'不要');
 c.pulse(p,t-.68);p.p(t-.12,'sit','worry',.79,{head:17});
 p.p(b-.94,'sit','frown',.67,{lean:-13,a1:119,e1:16});p.turn(c.tl,b+.56,-1,.63);p.p(c.T(140,'身受')-.62,'sit','sad');
});
together(139,'深入内心的痛苦','台上演的，他不愿自己身受。');
paired(141,142,'study','两种痛苦',[141,'真落在身上','不肯承受',[141,'不肯']],[142,'听来、编出来的','刻意去找',[142,'听来的']]);
words(143,143,'letter',[143,'label','抓'],[[143,'抓是'],'line','raderer'],[[143,'意思'],'answer','轻轻地刮擦']);
scene(144,144,'hands',c=>{
 const g=paper(c),t=c.T(144,'挠一挠');
 trace(c,g,'M-106 3Q-72 48 -39 3T28 3T95 3',t-.74,1.56,walnut,3);
 pencil(c,g,-106,3,t-.74,1.56);
 const q=c.note(502,76,'觉得痒，觉得舒服',c.T(144,'觉得痒')-.53,honey,36);c.off(q,c.T(144,'疼')-.88);
});
together(144,'第二十九句的比喻','表面上轻轻挠一下');
page(145,146,'study');
words(147,148,'letter',[147,'label','第二十九句后半  ·  大意'],[[147,'指甲'],'quote','像指甲抓过一样，'],[[147,'灼烧'],'line','灼烧、肿胀，'],[148,'line','接着是溃烂。']);
scene(149,150,'hands',c=>{
 const g=paper(c),a=c.T(149,'挠一挠'),b=c.T(149,'抓破'),d=c.T(150,'溃烂');
 trace(c,g,'M-106 3Q-72 48 -39 3T28 3T95 3',a-.51,1.12,walnut,3);
 pencil(c,g,-106,3,a-.51,1.12);
 const tear=path(g,'M-106 3L-79 -7L-42 14L-13 2L21 11L54 -12L95 3',walnut,3);
 c.on(tear,b-.59);c.move(tear,b-.17,1.09,{attr:{'stroke-width':8,stroke:'#995444'}});
 c.move(tear,d-.37,1.27,{attr:{'stroke-width':24,stroke:night}});
});
together(149,'同一张纸','原来轻浅的痕迹裂开了。');
words(151,151,'vanitas',[151,'label','爱好哀情的后果'],[[151,'伤口'],'line','一个伤口发炎、化脓的过程']);
verse(152,152,'bible','箴言 18:14','人有疾病，心能忍耐。','心里忧伤，谁能承当呢？');
scene(153,153,'hands',c=>{
 const p=c.actor(318,234,{pose:'relax',face:'neutral'});c.floor(152,870);
 p.p(c.T(153,'挠一挠')-.64,'cross','smile');p.p(c.T(153,'灵魂')-.53,'stand','sad',.72,{head:19});c.pulse(p,c.T(153,'灵魂'));
 const g=curtain(c,709,241,.92);c.on(g,c.T(153,'看戏')-.48);c.off(g,c.T(153,'越挠')-.41);
 p.p(c.T(153,'越挠')-.08,'face','sad');
});
together(153,'灵魂里的病','用看戏、用刺激去挠，只会越挠越烂。');
// 最后两句是陈述和反问，中间空出一个停顿。
words(154,154,'letter',[154,'label','第三十句'],[154,'line','这是我的生活。'],[[154,'直译'],'quote','我的生活就是这样。']);
scene(155,156,'study',c=>{
 const p=reader(c,332);c.floor(129,877);
 const a=c.T(155,'看戏'),t=c.T(156,'停下来');
 const memories=group(c.svg);c.note(688,154,'看戏　流泪',a-.52,light,35,memories);
 c.note(688,250,'抓痒',c.T(155,'抓痒')-.41,light,35,memories);c.note(688,344,'发炎　化脓',c.T(155,'发炎')-.41,light,35,memories);
 p.say(.85,3.9,'look');c.off(memories,t-.34,.78);p.p(t-.28,'carry','neutral',.76,{head:2});
});
page(157,157,'prayer');
question(158,159,'hands',[[158,'直译'],'我的神啊，'],[[158,'难道'],'这难道算得上生活吗？']);
scene(160,161,'study',c=>{
 const p=c.actor(291,247,{face:'smile',pose:'stand'});c.floor(146,839);
 const list=group(c.svg);
 c.note(684,120,'吃饭',c.T(160,'吃饭')-.23,light,34,list);c.note(684,199,'上学',c.T(160,'上学')-.21,light,34,list);
 c.note(684,278,'恋爱',c.T(160,'恋爱')-.28,light,34,list);c.note(684,357,'看戏',c.T(160,'看戏')-.23,light,34,list);
 p.p(c.T(160,'什么都有')-.73,'open','smile');p.p(c.T(161)+.41,'think','worry');
 c.off(list,c.T(161,'问')-.43);c.note(663,230,'这能叫生活吗？',c.T(161,'问')+.07,honey,39);
});
scene(162,163,'vanitas',c=>{
 const paperG=paper(c);
 const hole=oval(paperG,0,0,18,12,walnut,3,night);
 for(const [word,rx,ry] of [['发炎',39,22],['再挠',60,46],['再烂',90,63],['越空',147,89]]){
  c.move(hole,c.T(162,word)-.26,.53,{attr:{rx,ry}});
 }
});
together(162,'每天的日子','心里那个洞，越填越空。');
verse(164,164,'bible','诗篇 88:3','因为我心里满了患难，','我的性命临近阴间。');
scene(165,166,'prayer',c=>{
 const p=c.actor(447,244,{pose:'bow',face:'sad'});c.floor(155,853);
 const a=c.T(165,'绝望'),b=c.T(166,'主啊');
 p.p(a-.58,'kneelPray','sad',.94);p.p(b-.73,'kneelUp','look',.81);
 p.say(b,.96,'look','talkf');c.sun(661,119,165,c.T(166,'求你')-.84);
});
together(165,'在神面前的呼求','主啊，这不是生活，求你救我！');
words(167,167,'study',[167,'label','回看卷二'],[167,'line','第十章的最后一句']);book(168,168,'letter','卷二 · 第十章','我为我自己成为了一个饥馑的区域。');
paired(169,169,'study','从卷二到卷三',[169,'我成了什么？','这还能叫生活吗？',[169,'变成了']]);
scene(170,170,'dawn',c=>{
 c.floor(103,888);stool(c,267);const p=c.actor(267,237,{pose:'sit',face:'neutral'}),g=curtain(c,690,226,1.14);
 const t=c.T(170,'不算活着');p.p(t-.26,'stand','look',1.06);p.turn(c.tl,t+.91,-1,.57);c.off(g,t+.38);
 p.w(t+1.53,113,1.22);c.sun(297,205,196,c.T(170,'动工')-.85,.84);c.pulse(p,c.T(170,'动工')-.4);
});
together(170,'当他开始这样问','神已经在他心里动工了。');
words(171,173,'hands',[171,'label','第二章末尾的三句话  ·  一'],[172,'line','宁愿没有怜悯的机会。'],[173,'quote','有些悲伤可以赞许，'],[[173,'没有一种'],'answer','没有一种悲伤值得去爱。']);
words(174,175,'bible',[174,'label','二　神的怜悯'],[[174,'纯洁'],'line','纯洁完美，不会被痛苦伤到。'],[175,'quote','谁有资格去这样怜悯呢？']);
scene(176,177,'letter',c=>{
 const g=paper(c),t=c.T(176,'抓破');trace(c,g,'M-109 1L-65 -16L-19 14L12 -7L54 15L113 0',t-.73,1.16,night,6);
 c.off(g,c.T(177)-.26,.54);c.note(501,250,'这可能称为生活吗？',c.T(177,'问')-.14,honey,47);
});
together(176,'三　贪恋哀情的刺激','像抓破皮肤一样，越抓越烂。');
question(178,179,'prayer',[178,'我的生活里，有没有哪一个部分'],[[179,'只是在'],'只是在抓痒，不配称为生活？']);
words(180,181,'study',[180,'label','下一次  ·  卷三第三章'],[181,'line','你的慈爱始终远远覆庇着我。']);
scene(182,183,'dawn',c=>{
 c.floor(129,874);const p=c.actor(298,235,{pose:'think',face:'neutral'});
 const a=c.T(182,'远处'),b=c.T(183);
 c.sun(699,145,202,a-1.13,.93,.57);p.p(a-.91,'pray','look',.8,{head:-13});
 p.p(b-.08,'wave','smile',.67);p.yes(b+.88,1,6);
});
