// 卷二 · 第六章下。追问那只梨，回到“自由”二字。
const honey='#f2ce85',jade='#9dc8b5',clay='#d98970',night='#222731',walnut='#684734';
const page=(a,b,art)=>book(a,b,art,'卷二 · 第六章',bookText.slice(a,b+1).join(''));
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
// 果皮上的两点褐斑和卷向右的叶子，承接上一讲。
function pear(parent,x=0,y=0,k=1,r=0){
 const g=group(parent,x,y,r,k);
 path(g,'M-1 -17Q-4 -27 4 -35',wood,2.4);
 path(g,'M0 -26Q5 -42 21 -33Q12 -21 0 -26Z',leaf,1.6,'#47694b');
 path(g,'M1 -20C-8 -22 -8 -11 -14 -3C-26 11 -13 22 0 20C18 23 24 6 13 -4C6 -13 10 -19 1 -20Z',honey,1.9,'#93823f');
 path(g,'M-8 -5Q-16 3 -10 9',light,1.7);
 dot(g,9,8,1.8,walnut);dot(g,4,12,1.3,walnut);
 return g;
}
function bough(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 path(a,'M-5 -56Q53 -90 99 -129T214 -185M82 -114Q136 -110 186 -130',walnut,12);
 path(a,'M-5 -60Q53 -94 99 -133T214 -189M82 -118Q136 -114 186 -134',wood,3);
 for(const [px,py,r] of [[41,-84,12],[95,-127,25],[127,-122,-8],[165,-158,48],[181,-130,12]]){
  const l=group(a,px,py,r);
  path(l,'M0 0Q-15 -37 -64 -25Q-45 11 0 0Z',leaf,1.9,'#385442');
  path(l,'M-53 -22Q-29 -16 -5 -3',leaf,1.3);
 }
 return a;
}
function leafMark(g,x,y,k=1){
 const l=group(g,x,y,-26,k);
 path(l,'M0 0Q18 -37 76 -26Q49 18 0 0Z',leaf,2,'#385442');
 path(l,'M-8 3Q16 -5 58 -21M16 -5L23 -14M29 -10L42 -6',leaf,1.5);
 return l;
}

// 摘下上一讲那张好看的名字，转回树下。
scene(0,1,'study',c=>{
 c.floor(105,870);const p=reader(c,301);
 p.p(.18,'give','smile');p.say(.56,1.11);p.p(2.09,'carry','look',.68,{head:20});
 const t=c.T(1,'第六章');
 c.note(687,165,'第六章  ·  中',t-.54,wood,31);
 c.note(687,266,'罪是冒牌货',t+.42,honey,44);
 p.p(t+.63,{head:6,lean:5},'look');p.yes(c.end-1.05);
});
words(2,2,'vanitas',[2,'label','上一次  ·  九种罪'],[2,'line','懒惰　愚蠢　奢侈'],[[2,'挥霍'],'line','挥霍　悭吝　嫉妒'],[[2,'愤怒'],'line','愤怒　恐惧　悲伤']);
scene(3,4,'siesta',c=>{
 const p=c.actor(260,253,{pose:'think',face:'neutral'});c.floor(137,864);
 const t=c.T(3,'好听'),u=c.T(4,'想要');
 const board=group(c.back,642,210);
 panel(board,-145,-72,290,144,wood,'#342e29');
 c.note(0,0,'懒惰',.12,clay,45,board);c.off(board,t-.64,.36);
 const front=group(c.svg);panel(front,-145,-72,290,144,wood,'#35524b');
 path(front,'M-125 -50H125M-125 50H125',jade,2);c.note(0,0,'恬静',t-.26,light,45,front);
 c.on(front,t-.63);c.follow(front,s=>[642,210-105*(1-ease((s-t+.65)/.7))]);
 p.p(t-.45,'give','smile');p.p(u-.48,'cross','look',.67,{head:8});
 c.note(651,357,'真正的安息在哪里？',u-.39,honey,33);
});
words(5,5,'letter',[5,'label','第六章  ·  最后十句'],[[5,'前三句'],'line','前三句，把前面的话收拢来。']);
scene(6,7,'pears',c=>{
 c.floor(76,893);const p=reader(c,258);
 bough(c.back,664,260,1.05);c.on(pear(c.back,666,261,1.78,-4),.26);
 p.w(.17,460,2.46,{aw:.05});p.p(c.T(6,'树下')-.56,'give','look',.8,{head:-8});
 p.p(c.T(7)-.49,'carry','worry',.72,{head:21});p.p(c.T(7,'模仿')-.44,{head:4},'look');
});
together(6,'后七句  ·  回到树下','那么我呢？我偷梨又是在模仿什么？');
words(8,8,'study',[8,'label','忏悔录  ·  卷二'],[8,'main','通读第六章最后十句']);
page(9,10,'avenue');page(11,11,'babel');page(12,13,'sierra');
page(14,15,'pears');page(16,17,'vanitas');page(18,18,'sunset');page(19,21,'eternity');

words(22,24,'study',[22,'label','前三句  ·  结论'],[23,'line','罪是对神不忠，'],[[23,'颠倒'],'line','是对神颠倒的模仿。'],[[24,'神是创造主'],'answer','人逃不出神的手。']);bg(24,'hands');
scene(25,26,'pears',c=>{
 const a=c.T(25,'一句比一句'),b=c.T(25,'叹息');
 bough(c.back,411,279,1.37);pear(c.back,411,279,2.36,-3);
 c.note(715,222,'后七句',.22,honey,40);
 for(const [i,x] of [503,556,617].entries()){
  const l=leafMark(c.svg,0,0,.69),t=a+[.1,.84,1.35][i];
  c.on(l,t-.21,.25);c.follow(l,s=>{
   const u=ease((s-t)/(b-t+1.34));
   return [x-92*u+27*Math.sin(u*7),140-16*i+(240+26*i)*u,126*u];
  });
 }
 c.note(715,309,'三声叹息',b-.42,light,34);
});bg(26,'study');
page(27,28,'avenue');
words(29,29,'prayer',[29,'label','第一层  ·  不忠'],[[29,'灵魂'],'line','灵魂背叛你而贪图淫乐。']);
verse(30,31,'bible','诗篇 73:27  ·  节选','远离你的，必要死亡。','凡离弃你行邪淫的，你都灭绝了。');
scene(32,32,'dehooch',c=>{
 c.floor(160,842);const a=c.actor(345,256,{face:'neutral'}),b=c.actor(655,248,{dress:true,face:'look',f:-1});
 const t=c.T(32,'丈夫');
 a.w(.18,435,1.19);b.w(.43,565,1.19);
 a.p(t-.79,'give','smile');b.p(t-.48,'give','smile');
 for(const p of [a,b])c.touch(p,1,t-.5,c.end+.35,()=>[500,250],.33);
});
verse(33,33,'letter','耶利米书 3:20  ·  节选','以色列家，你们向我行诡诈，','真像妻子行诡诈离开她丈夫一样。');
scene(34,34,'dehooch',c=>{
 c.floor(137,917);const a=c.actor(435,256,{face:'look',pose:'give'}),b=c.actor(565,248,{dress:true,f:-1,face:'neutral',pose:'give'});
 const t=c.T(34,'不忠心'),u=c.T(34,'离开');
 for(const p of [a,b])c.touch(p,1,-1,t+.38,()=>[500,250],.43);
 a.p(t+.2,'reach','worry');b.p(t-.12,'stand','neutral');
 b.w(u-.37,806,2.58);
 a.p(c.T(34,'去爱')-.68,'relax','sad',.9,{head:17});
});
words(35,35,'hands',[35,'label','第二层  ·  到哪里找'],[[35,'想在'],'line','想在你身外寻求洁净无罪的东西。']);
scene(36,36,'vanitas',c=>{
 const p=c.actor(397,259,{face:'neutral'});c.floor(105,886);
 const m=group(c.back,692,233);
 oval(m,0,0,114,166,wood,8,'#313846');oval(m,0,0,105,157,honey,1.7);
 path(m,'M-56 -87L-20 -123M-74 -52L-43 -82M42 92L74 60',sky,2);
 p.w(.23,222,1.67);p.turn(c.tl,2.14,1,.46);p.p(2.7,'think','look');
 c.note(691,202,'好人',c.T(36,'好人')-.5,light,37);
 c.note(691,279,'干净',c.T(36,'干净')-.65,jade,37);
 p.p(c.T(36,'想觉得')-.21,'cross','smile');
});
scene(37,38,'study',c=>{
 const t=c.T(37,'服刑'),p=c.actor(247,253,{pose:'think',face:'look'});
 c.floor(97,899);
 const card=group(c.back,663,236);
 panel(card,-148,-181,296,362,wood,'#382e28',9);panel(card,-59,-189,118,18,honey,walnut);
 c.on(card,t-1.69);c.note(663,109,'品格自评',t-.48,honey,34);
 p.w(.49,375,2.26);p.p(t-.28,'think','worry',.78);
 for(const [k,label] of ['善良','诚实','自制','讲道德'].entries()){
  const y=176+k*59,a=c.T(38,label)-.33;
  const box=panel(card,56,y-252,32,32,wood,'none');
  c.on(box,a-.37);c.note(625,y,label,a-.35,light,30);
  trace(c,c.svg,'M720 '+y+'l12 11 21 -29',a+.05,.36,jade,4);
 }
 p.p(c.T(38)-.2,'point','neutral');p.yes(c.T(38,'自制'),1,8);
});
scene(39,40,'letter',c=>{
 const t=c.T(39,'品行'),u=c.T(40,'守法');
 const title=c.note(500,73,'他们眼中的自己  ·  大多数品行',t-1.58,wood,30);
 const self=group(c.svg),other=group(c.svg),publicG=group(c.svg);
 function label(g,txt,x,y,col,at){
  panel(g,-115,-41,230,82,col,night,13);c.note(0,0,txt,at,col,33,g);c.on(g,at);
  g.setAttribute('transform','translate('+x+' '+y+')');
 }
 label(self,'自己',500,190,honey,t-.66);
 label(other,'其他服刑者',191,345,light,c.T(39,'别的犯人')-.54);
 label(publicG,'普通人',810,345,jade,c.T(39,'普通人')-.68);
 c.off(other,u-.5);c.off(title,u-.47);
 c.note(500,73,'他们眼中的自己  ·  守法',u+.05,wood,30);
 c.follow(self,s=>mix([500,190],[322,249],ease((s-u-.12)/1.06)));
 c.follow(publicG,s=>mix([810,345],[678,249],ease((s-u-.12)/1.06)));
 c.note(500,249,'≈',c.T(40,'差不多')-.74,honey,48);
});
scene(41,41,'hands',c=>{
 c.floor(172,818);const p=c.actor(483,270,{pose:'cross',face:'neutral'});
 const a=c.T(41,'人心'),b=c.T(41,'身上');
 p.p(a-.4,'think','look');c.pulse(p,a-.14);
 p.p(b-.46,'give','worry',.9,{head:28,lean:9});
 c.sun(560,264,86,b,.74,.23);
});
// 马太福音 27:24。全幅插画只取陶盆和手。
scene(42,44,'pitcher',c=>{});
words(45,45,'prayer',[45,'label','第三层  ·  返回'],[[45,'这些东西'],'line','但这些东西仅有返回你身边才能获得。']);
scene(46,46,'sunbeams',c=>{
 c.floor(190,790);const p=c.actor(483,260,{pose:'give',face:'worry',extra:{head:26}});
 const a=c.T(46,'是从神');
 p.p(.39,'cross','sad',.79);p.p(a-.59,'kneelUp','look',.94);
 c.sun(552,134,152,a-.64,1.46);p.p(c.end-1.54,'kneelPray','content',.84);
});
verse(47,48,'bible','腓立比书 3:9','并且得以在他里面，','不是有自己因律法而得的义，','乃是有信基督的义，就是因信神而来的义。');
scene(49,50,'angelus',c=>{
 const p=c.actor(433,251,{pose:'stand',face:'look'});c.floor(191,791);
 const a=c.T(49,'外来'),b=c.T(50,'神白白');
 const title=c.note(703,116,'外来的义',a-.49,honey,38);c.off(title,b-1.32);
 p.p(a-.27,'give','look',.81,{head:-15});
 p.p(c.T(50)-.25,'think','neutral');p.p(b-.84,'give','look',.57);
 const cloth=group(c.svg);
 path(cloth,'M-39 -21Q-7 -12 25 -20L48 9Q8 24 -27 13Z',light,2.7,'#8a8180');
 path(cloth,'M-36 -16L-14 8Q10 13 37 6M-29 -6L-41 -3L-21 19L27 17',light,2);
 c.on(cloth,b-.76);
 c.follow(cloth,t=>[...mix([737,86],wrist(p,1,3,-9),ease((t-b+.67)/.97)),12*(1-ease((t-b+.67)/.97))]);
 p.p(b+.38,'carry','content',.76,{head:10});
});
words(51,51,'study',[51,'label','《海德堡要理问答》  ·  第 60 问  ·  大意'],[[51,'大意'],'line','我怎样在神面前称义？']);
words(52,53,'grace',[52,'answer','唯独借着真实地信耶稣基督。'],[53,'quote','神把基督完全的义和圣洁归给我，'],[[53,'好像'],'quote','好像我从来没有犯过罪一样。']);

// 山寨包装只借一个字。两组字形留在同一位置，点出那一笔之差。
page(54,54,'babel');
scene(55,56,'brioche',c=>{
 const pack=group(c.back,319,248),bottle=group(c.back,698,233);
 path(pack,'M-126 -114H126L118 -89Q132 2 118 89L126 114H-126L-118 89Q-132 2 -118 -89Z',wood,3,'#65332a');
 for(const y of [-102,102])path(pack,'M-117 '+y+'h234',wood,2);
 path(pack,'M-49 41Q0 110 49 41Z',light,3,'#916638');oval(pack,0,41,49,9,honey,2,'#714531');
 for(const x of [-21,-3,15])path(pack,'M'+x+' 33q9 -5 0 -13t0 -14',honey,2);
 path(bottle,'M-27 -134H27V-93C27 -69 64 -68 64 -33V114Q64 135 43 135H-43Q-64 135 -64 114V-33C-64 -68 -27 -69 -27 -93Z',jade,3,'#19493d');
 panel(bottle,-31,-142,62,23,leaf,'#59795b');panel(bottle,-65,-37,130,93,jade,'#304c45');
 const t=c.T(55,'康帅傅'),b=c.T(55,'雷碧'),d=c.T(56,'名牌'),e=c.T(56,'只差');
 c.note(498,54,'小卖部',.1,wood,29);
 path(c.back,'M102 371H904M136 378H871',wood,5);c.on(pack,t-1.59);c.on(bottle,b-1.09);
 c.note(319,204,'康帅傅',t-.49,light,45);c.note(698,242,'雷碧',b-.51,light,41);
 c.note(319,423,'康师傅',d-.97,wood,32);c.note(698,423,'雪碧',d-.83,wood,32);
 trace(c,c.svg,'M336 181C294 151 273 235 318 235C360 235 348 166 307 176',e-.48,.64,honey,3.7);
 trace(c,c.svg,'M691 219C660 194 643 258 668 270C708 283 711 206 671 215',e-.17,.64,honey,3.7);
});
question(57,57,'philosopher',[57,'为什么没有人去山寨'],[[57,'山寨'],'一个没人要的牌子？']);
words(58,59,'study',[58,'label','真品与仿冒品'],[58,'line','只有真的有价值，才值得被冒充。'],[[59,'不会创造'],'quote','罪不会创造任何新东西。'],[[59,'只会',-.71],'warm','它只会冒充。']);
paired(60,60,'siesta','前两讲  ·  罪在冒充什么？',[[60,'骄傲'],'骄傲','神的伟大',[60,'伟大']],[[60,'懒惰'],'懒惰','神的安息',[60,'安息']],[[60,'嫉妒'],'嫉妒','神的至高',[60,'至高',-.64]]);
scene(61,62,'avenue',c=>{
 const root=group(c.back,501,402);
 path(root,'M-73 0Q-20 -4 -17 -44L-9 -179Q-4 -187 1 -263Q10 -202 18 -165L25 -49Q33 -8 81 0Z',wood,3,walnut);
 path(root,'M-3 -99L-101 -195M16 -148Q86 -141 116 -241M1 -231L-69 -286',wood,6);
 for(const [x,y] of [[-115,-197],[-69,-289],[-4,-265],[110,-243],[-141,-147],[80,-182],[23,-213]])leafMark(root,x,y,1.04);
 const t=c.T(62,'寄生'),b=c.T(62,'被糟蹋');
 trace(c,root,'M12 -69C102 -50 50 -135 8 -114C-31 -104 -46 -162 -10 -177C22 -191 -49 -236 -77 -215Q-100 -195 -120 -226',t-.28,2.82,clay,7);
 trace(c,root,'M-10 -177C-2 -126 74 -197 97 -195Q131 -192 111 -230',t+1.09,1.69,clay,5);
 c.note(224,326,'善',.32,jade,44);c.note(780,205,'恶',t-.26,clay,44);
 c.move(root,b,.96,{rotation:5,svgOrigin:'501 402'});
});
together(61,'路易斯  ·  大意','坏只是被糟蹋了的好。');
words(63,64,'babel',[63,'label','反对和模仿'],[[63,'妄自'],'line','妄自尊大地反对你'],[[63,'倒行'],'line','倒行逆施地模仿你'],[[64,'其实',-.41],'answer','其实是一回事儿。']);
verse(65,66,'bible','诗篇 2:2–3  ·  节选','世上的君王一齐起来，','臣宰一同商议，要敌挡耶和华并他的受膏者，','说：“我们要挣开他们的捆绑，','脱去他们的绳索。”');
scene(67,68,'babel',c=>{
 c.floor(87,864);const seat=group(c.back,531,420);
 path(seat,'M-42 -55V-229L-60 -259L-29 -249L-9 -282L9 -247L37 -263L21 -229V-56Z',honey,3,'#63302a');
 panel(seat,-54,-68,140,21,honey,walnut);path(seat,'M-43 -47V-4M74 -47V-4',wood,10);
 const p=c.actor(251,252,{pose:'tense',face:'frown'});
 const strap=group(c.svg);for(let y of [-4,4])oval(strap,0,y,23,7,wood,3.6);
 c.touch(p,1,-.38,.78,()=>[289,296],.21);
 c.follow(strap,t=>t<.57?[...wrist(p,1),15]:[289,296+112*clamp((t-.57)/.44)**2,15]);
 c.off(strap,1.38,.93);
 p.p(.49,'open','grin',.55);p.w(1.23,531,1.97);
 p.p(2.65,'relax','neutral');p.p(c.T(67,'宝座'),'sit','grin',.61,{head:-6});
 p.p(c.T(67,'定规矩')-.32,{a1:92,e1:7},'frown');p.say(4.42,.93,'frown','talkf');
 const b=c.T(68,'自己做神');p.p(c.T(68)+.56,{a1:28,e1:43,head:6},'neutral');
 p.p(b-1.42,{a1:131,e1:5,head:-15},'grin',.85);
 c.note(790,142,'自己做神',b-.86,clay,34);
});
scene(69,69,'sunset',c=>{
 c.floor(91,940);const p=c.actor(466,240,{f:-1,face:'look',pose:'reach'});
 c.sun(210,172,147,.1,1.22,.59);
 const b=c.T(69,'走的');p.p(.64,'reachUp','look');p.p(2.37,'cross','smile');p.p(3.76,'relax','neutral');
 p.turn(c.tl,b-.53,1,.49);p.w(b+.02,814,3.09);
 for(let i=0;i<5;i++)c.on(oval(c.back,472+68*i,428+(i%2)*8,14,3,wood,1,wood),b+.51+i*.5,.26,.69);
});
together(69,'倒着的模仿','模仿的是神的样子，走的却是背离神的方向。');

page(70,71,'sierra');
// 巴黎的两次节庆。建筑与祭坛分别出现，不用人物肖像。
scene(72,73,'abbey',c=>{
 const g=group(c.back,286,406);
 for(const x of [-120,62]){
  panel(g,x,-289,58,289,wood,'#43372e',1);
  for(const d of [11,32])path(g,'M'+(x+d)+' -226v-26q7 -17 14 0v26Z',wood,2,night);
  path(g,'M'+(x-7)+' -218h72M'+(x-9)+' -289h76',wood,5);
 }
 panel(g,-66,-225,132,225,wood,'#463b36',1);
 oval(g,0,-152,44,44,honey,2);for(let i=0;i<12;i++){
  const spoke=group(g,0,-152,i*30);oval(spoke,0,-22,6,19,wood,1.4);
 }
 for(const x of [-76,-21,36])path(g,'M'+x+' -1v-54q20 -52 40 0v54Z',wood,2.6,night);
 trace(c,c.svg,'M92 410H467',.01,1.4);
 c.note(676,99,'1793 年 11 月',.22,wood,31);
 c.note(679,184,'巴黎圣母院',c.T(72,'巴黎')-.87,light,38);
 c.note(679,267,'理性的殿堂',c.T(72,'理性')-.47,jade,35);
 c.note(679,373,'理性节',c.T(73,'理性节')-.67,honey,38);
});
words(74,74,'letter',[74,'label','1794 年 6 月'],[[74,'罗伯斯庇尔'],'quote','罗伯斯庇尔主持典礼'],[[74,'典礼',-.3],'key','最高主宰节']);
scene(75,76,'dawn',c=>{
 const t=c.T(76,'搭起'),b=c.T(76,'最高主宰');
 const cross=group(c.back,487,226);path(cross,'M0 -110V146M-71 -35H71',wood,11);
 c.off(cross,c.T(75,'赶走')-.6,1.14);
 c.floor(142,851);
 for(let i=0;i<4;i++){
  const block=panel(c.back,276+i*32,389-32*i,448-i*64,31,wood,i%2?'#383235':'#473630',1);
  c.on(block,t-.6+.26*i,.32);c.move(block,t-.6+.26*i,.49,{y:0,startAt:{y:-18}});
 }
 const altar=group(c.back,500,289);
 path(altar,'M-97 -68H97L89 -49H69V-2H-69V-49H-89Z',honey,3,walnut);
 c.on(altar,t+.48);
 c.note(500,165,'最高主宰',b-.51,honey,37);
 c.sun(500,141,137,b-.81);
 for(let x of [177,823]){
  const p=c.actor(x,202,{f:x>500?-1:1,appear:c.T(76,'节期')-.61});
  p.p(c.T(76,'敬拜')-1.21,'kneelPray','neutral',.85);
 }
});
words(77,78,'study',[77,'label','加尔文  ·  大意'],[[77,'每一个人'],'quote','神在每一个人心里，'],[[77,'放下'],'line','都放下了对神的意识。'],[78,'quote','连拜偶像这件事本身，都足以证明这一点。']);
scene(79,80,'vanitas',c=>{
 const t=c.T(80,'冒牌货'),s=c.T(80,'有一个');
 pear(c.svg,496,226,2.8,-7);
 const copies=[];
 for(let i=0;i<4;i++){
  const copy=pear(c.back,[136,316,684,864][i],247,2.29,i%2?11:-15);
  c.on(copy,t-.91+i*.26,.51,.47);copies.push(copy);
 }
 c.note(500,385,'有一个是真的',s-.55,honey,32);
 c.sun(496,214,138,s-.66);for(const copy of copies)c.off(copy,s+.02,.71);
});
together(79,'反对与证明','人就是在反对神的时候，也还在证明神。');
page(81,81,'sierra');
words(82,82,'hands',[82,'label','为什么？'],[[82,'人用来'],'quote','人用来反对神的一切，'],[[82,'都是',-.54],'answer','都是神给的。']);
verse(83,84,'bible','但以理书 5:23  ·  节选','却没有将荣耀归与那手中有你气息，','管理你一切行动的神。');
scene(85,85,'breakfast',c=>{
 const g=group(c.back,501,288);
 path(g,'M-70 -142Q-62 -38 -6 -35L-6 50Q-11 66 -61 70H61Q11 66 6 50L6 -35Q62 -38 70 -142Z',honey,3,'#836336');
 oval(g,0,-142,70,14,honey,3,'#613c33');path(g,'M-53 -99Q0 -70 53 -99M-45 -84Q0 -55 45 -84',honey,2);
 panel(g,-344,74,688,15,wood,walnut);
 c.note(752,243,'伯沙撒的筵席',.2,light,29);
 const a=c.T(85,'气息');
 for(let i=0;i<3;i++){
  const puff=trace(c,g,'M-274 '+(-126+33*i)+'q48 -30 87 -2t113 -14',a-.66+i*.25,1.06,sky,2.7);
  c.off(puff,a+.58+.25*i,.63);
 }
 c.move(g,c.T(85,'亵渎')-.35,.74,{opacity:.52});
});
verse(86,86,'athens','使徒行传 17:28  ·  节选','我们生活、动作、存留，都在乎他。');
scene(87,88,'avenue',c=>{
 c.floor(83,923);const p=c.actor(261,247,{f:-1,face:'look'});
 c.sun(159,194,194,.1,.94,.43);p.turn(c.tl,c.T(87,'背向')-.08,1,.45);
 p.w(1.36,765,4.72,{amp:1.3});p.sweat(c.tl,3.42,1.33);
 p.p(c.T(88,'双腿')-.55,'bow','tired',.69,{head:27});
 c.sun(764,357,103,c.T(88,'双腿')-.22,.9,.53);
 p.p(c.T(88,'神造')-.61,'relax','worry');
});
scene(89,90,'sunbeams',c=>{
 c.floor(83,920);
 const p=c.actor(765,247,{face:'worry',pose:'tense'});c.sun(159,194,194,.1,.94,.43);
 const a=c.T(89,'面对'),s=c.T(90,'找回来');
 c.note(490,81,'警告',c.T(89,'警告')-.27,clay,37);p.turn(c.tl,a-.55,-1,.57);p.p(a+.18,'face','sad');
 const ray=path(c.back,'M175 148L887 397H397Z','none',0,'#eed79c');
 c.on(ray,c.T(90)-.4,1.04,.15);
 c.note(490,162,'盼望',c.T(90)-.39,jade,37);
 p.p(c.T(90)+.52,'relax','look');p.w(s-1.71,359,2.48);p.p(c.end-1.03,'pray','content',.71);
});bg(90,'dawn');

// 从“人们”回到“我”。问诊的手也回到病人最先指出来的地方。
page(91,91,'pears');
scene(92,93,'study',c=>{
 const p=reader(c,245);c.floor(120,865);p.p(.44,'give','look');
 pear(c.back,647,210,1.84,-6);
 const a=c.T(93,'绕了'),b=c.T(93,'原点');
 trace(c,c.back,'M637 81C411 81 417 359 656 359C886 359 877 81 653 81',a-.31,b-a+.34,honey,3);
 trace(c,c.back,'M683 63L647 81L683 99',b-.28,.52,honey,3.2);
 p.p(a-.18,'carry','neutral',.57,{head:22});p.p(b-.85,'give','look',.64);
 c.sun(645,211,119,b-.41,.64);
});
scene(94,96,'doctor',c=>{
 c.floor(185,838);
 const p=c.actor(213,245,{face:'look',beard:true,pose:'stand'}),q=c.actor(542,238,{f:-1,face:'neutral'});
 const pain=c.T(94,'肚子疼'),heart=c.T(95,'心'),lung=c.T(95,'肺'),liver=c.T(95,'肝'),stomach=c.T(95,'胃');
 const again=c.T(95,'放回'),finish=c.T(96);
 p.w(.34,371,2.1);p.p(2.19,'think','look');
 q.p(pain-.72,'cross','worry',.51,{lean:10,head:16});q.say(pain-.44,.91,'worry');
 const site=oval(c.svg,534,275,11,11,clay,3,'#65362e');
 c.on(site,pain-.35,.27);c.off(site,heart-.66,.37);
 c.touch(q,1,pain-.53,heart-.44,()=>[534,275]);
 q.p(heart-.76,'relax','sad',.52,{lean:6,head:8});
 p.w(heart-1.56,466,1.05);
 p.p(heart-1.01,'reach','look',.47,{lean:8,head:17});
 const spots=[[heart,533,252],[lung,534,245],[liver,538,266],[stomach,536,269],[again,534,275]];
 function check(t){
  let v=[533,252];
  for(const [at,x,y] of spots)v=mix(v,[x,y],ease((t-at+.35)/.46));
  return v;
 }
 c.touch(p,1,heart-.49,stomach+1.43,check,.31);
 for(const [i,part] of ['心','肺','肝','胃'].entries()){
  const y=126+61*i,a=spots[i][0];
  c.note(720,y,part,a-.34,light,32);
  trace(c,c.svg,'M760 '+y+'l9 8 20 -24',a,.31,jade,3);
 }
 p.p(stomach+.93,'think','neutral',.78);p.p(again-.85,'reach','look',.68,{lean:10,head:14});
 c.on(oval(c.back,534,275,15,15,clay,2),again-.31);
 c.touch(p,1,again-.45,c.end+.47,()=>[534,275],.45);
 p.say(finish+.56,1.43,'look');
 c.say(367,86,291,468,155,'到底是哪里疼？',finish-.26,honey);
});
page(97,97,'prayer');
words(98,99,'letter',[98,'label','道理用在谁身上？'],[98,'line','人们'],[[98,'现在'],'key','我'],[[99,'如果'],'quote','如果不用在自己身上，就只是学问。']);
scene(100,100,'vanitas',c=>{
 const p=reader(c,268);c.floor(108,901);
 const m=group(c.back,693,236);
 oval(m,0,0,128,162,wood,8,'#313846');oval(m,0,0,118,153,honey,1.7);
 path(m,'M-56 -87L-20 -123M-74 -52L-43 -82M42 92L74 60',sky,2);
 p.w(.42,423,2.19,{aw:.09});p.p(c.T(100,'拿来')-.28,'give','look',.69);
 const fruit=pear(c.back,693,245,2.42,-9);
 c.on(fruit,c.T(100,'照自己')-.25);p.p(c.T(100,'是不是')-.26,'carry','worry',.8,{head:18});
});
together(100,'照自己','我偷梨是不是也在颠倒地模仿神？');
scene(101,102,'games',c=>{
 const p=c.child(308,191,{pose:'stand',face:'neutral'});
 c.floor(107,878);
 const rule=group(c.back,191,417);
 path(rule,'M0 0V-308',wood,4);for(let i=0;i<13;i++)path(rule,'M0 '+(-25*i)+'H'+(i%3===0?32:14),wood,2.3);
 c.note(671,164,'第一次抽烟',c.T(101,'抽烟')-.64,wood,33);
 c.note(671,248,'第一次喝酒',c.T(101,'喝酒')-.43,wood,33);
 p.p(.7,'cross','neutral');p.say(c.T(101,'喝酒')+.32,.84,'neutral');
 p.turn(c.tl,c.T(102)-.24,-1,.56);p.p(c.T(102,'显得')-.32,'pointUp','look',.7);
 p.hop(c.tl,c.T(102,'像一个')+.28,13,1,.31);
 c.note(685,362,'像个大人',c.T(102,'一个大人')-.21,honey,38);
 trace(c,c.back,'M196 149H409',c.T(102,'显得')-.16,1.1,honey,3);
});
paired(103,103,'schoolmistress','他学了什么？',[103,'大人的担当','大人的毛病',[103,'而是',-.35]]);
scene(104,104,'avenue',c=>{
 const p=c.actor(494,240,{face:'look',pose:'think',f:-1});c.floor(80,917);
 const aim=c.T(104,'好东西'),t=c.T(104,'走的');
 const sign=group(c.back,213,420);
 path(sign,'M0 -214V0',wood,12);
 path(sign,'M-118 -212L-48 -270H98V-155H-48Z',honey,4,'#294438');
 c.note(224,207,'担当',.27,light,35);
 p.p(aim-1.19,'point','look');p.turn(c.tl,t-.37,1,.5);p.p(t,'stand','smile');
 p.w(t+.17,824,2.73);
 c.note(805,132,'反方向',c.T(104,'反方向')-.64,clay,33);
});
page(105,106,'pears');
words(107,108,'study',[107,'label','前半句  ·  想模仿什么？'],[108,'quote','想违反法律而无能为力，'],[[108,'自欺'],'quote','便自欺欺人，'],[[108,'想模仿',-.21],'answer','想模仿囚徒们的虚假自由。']);
scene(109,109,'bedroom',c=>{
 const g=group(c.back,339,306);
 panel(g,-181,0,362,17,wood,walnut);path(g,'M-163 17V114M164 17V114',wood,7);
 const book=bookH(g,1.33);book.setAttribute('transform','translate(0 -28) scale(1.34)');gsap.set(book,{opacity:1});
 const a=c.T(109,'没钱'),b=c.T(109,'闲在');
 c.note(681,119,'十六岁',.27,honey,38);
 c.note(681,212,'没钱读书',a-.62,light,33);
 c.note(681,297,'闲在家里',b-.24,light,33);
 c.move(g,b+.36,1.29,{opacity:.39});c.note(684,381,'做不了主',c.T(109,'做不了主')-.56,clay,34);
});
scene(110,110,'pears',c=>{
 const wall=group(c.back,125,428);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)panel(wall,84*i+42*(j%2),-44*(j+1),83,43,wood,'#603e32',3,1.6);
 path(wall,'M-12 -180H384',wood,9);
 bough(c.back,668,246,1.17);pear(c.back,788,142,1.53,7);
 const fruit=pear(c.svg);
 const a=c.T(110,'翻进'),b=c.T(110,'摘几');
 trace(c,c.svg,'M86 309C192 -36 488 51 564 336',a-.79,1.54,honey,3.7);
 trace(c,c.svg,'M541 301L565 341L575 294',a+.62,.3,honey,4);
 c.follow(fruit,t=>[668-59*ease((t-b)/.78),248+129*ease((t-b)/.78),-8-26*ease((t-b+.25)/.34),1.98]);
 c.floor(95,884);
});
// 全幅插画。墙上刻出的鸟飞了一小段，又回到铁栏内。
scene(111,113,'eternity',c=>{});
words(114,114,'vanitas',[114,'label','后半句  ·  错在何处？'],[[114,'荒谬'],'line','荒谬地曲解你的全能，'],[[114,'企图'],'warm','企图犯法而不受惩罚。']);
words(115,115,'sierra',[115,'label','神是全能的'],[[115,'没有谁'],'line','没有谁能管神，'],[[115,'没有谁能惩罚',-.58],'line','没有谁能惩罚神。']);
scene(116,116,'pears',c=>{
 pear(c.back,256,269,4.61,-12);
 const a=c.T(116,'我也要'),b=c.T(116,'谁也');
 c.note(673,110,'偷梨的少年',.18,wood,28);
 c.note(673,193,'我也要这样。',a-.66,honey,41);
 c.note(673,278,'做了不该做的事，',c.T(116,'做了')-.39,light,33);
 c.note(673,358,'谁也不能把我怎么样。',b-.46,clay,33);
});
scene(117,118,'avenue',c=>{
 bough(c.back,446,290,1.36);
 const a=c.T(117,'蛇的'),b=c.T(118,'蛇却说'),u=c.T(118,'犯了法');
 const fruit=group(c.back,446,291);
 path(fruit,'M-1 -52Q-6 -71 2 -79',wood,4);
 oval(fruit,0,0,47,56,honey,3,'#954532');
 path(fruit,'M-30 -31Q-39 -21 -34 6',light,3);
 const snake=group(c.svg);
 const d='M754 360C976 257 666 325 720 149C751 45 517 58 558 165Q569 189 599 193';
 trace(c,snake,d,a-.96,2.98,leaf,17);trace(c,snake,d,a-.92,2.9,'#3e6047',11);
 const head=group(snake,602,193,169);oval(head,0,0,27,16,leaf,2,'#416951');dot(head,5,-7,3,honey);c.on(head,a+1.82,.26);
 const tongue=path(head,'M22 1L52 3L60 -1M52 3L60 9',clay,2.6);
 c.on(tongue,b-.43,.24);c.off(tongue,b+1.92);
 c.note(202,143,'必定死',c.T(117,'吃了')-.21,light,35);
 c.note(202,248,'不一定死',b+.05,clay,36);
 c.move(snake,u+.33,.74,{opacity:.49});
 c.note(502,419,'犯了法，又不受惩罚',u-.3,honey,36);
});
together(117,'创世记 2:17、3:4  ·  节选','你吃的日子必定死！','你们不一定死。');
words(119,120,'study',[119,'label','曲解了哪两个字？'],[[119,'曲解'],'key','全能'],[120,'line','从来不是想做什么就做什么。']);
words(121,121,'bible',[121,'ref','希伯来书 6:18  ·  节选'],[121,'verse','神决不能说谎。'],[[121,'又说'],'ref','提摩太后书 2:13  ·  节选'],[[121,'他不能'],'verse','他不能背乎自己。']);
words(122,122,'prayer',[122,'label','全能的神有一样不能'],[[122,'他不能',-.61],'key','他不能犯罪。']);
words(123,123,'study',[123,'label','从奥古斯丁的思想谈起'],[[123,'根据'],'line','人的四种处境']);
paired(124,125,'sunrise','留心“不”字的位置',[124,'亚当起初','能够不犯罪',[124,'能够']],[[124,'堕落'],'堕落以后','不能不犯罪',[124,'不能不']],[[125,'重生'],'重生以后','靠恩典能够不犯罪',[125,'恩典']],[[125,'到了天上'],'到了天上','不能犯罪',[125,'不能犯罪',-.65]]);
scene(126,127,'letter',c=>{
 const vol=group(c.back,328,243);
 panel(vol,-133,-168,245,326,wood,'#412724',12);panel(vol,-116,-159,231,325,light,'#d3ba8a',8);
 panel(vol,-141,-178,243,321,wood,'#343e39',9);panel(vol,-110,-170,202,303,honey,'none',4,1.8);
 path(vol,'M-117 -177V142M-141 -113H-117M-141 89H-117',wood,4);
 c.note(309,222,'1720',c.T(126,'一七二零')-.21,honey,46);
 c.note(691,123,'苏格兰',.19,wood,31);
 c.note(691,221,'托马斯·波士顿',c.T(126,'托马斯')-.51,light,34);
 c.note(691,335,'《人性的四重状态》',c.T(126,'书叫')-.36,honey,40);
});
words(128,128,'sunbeams',[128,'label','最高的自由'],[[128,'不是'],'line','不是想做什么就做什么，'],[[128,'而是'],'key','而是不能犯罪。']);
scene(129,130,'dawn',c=>{
 const door=group(c.back,499,420);
 const t=c.T(130,'天父'),s=c.T(130,'真自由');
 const gate=group(door);
 path(door,'M-157 0V-339H157V0',wood,16);
 for(let i=0;i<7;i++)path(gate,'M'+(-128+i*43)+' -330V-5',sky,8);
 for(let y of [-283,-65])path(gate,'M-148 '+y+'H148',sky,12);
 panel(gate,49,-201,47,66,wood,walnut);dot(gate,72,-177,7,night);
 c.on(gate,c.T(129,'犯罪')-.61);c.floor(113,882);
 const p=c.actor(207,229,{pose:'tense',face:'worry'});
 p.w(.18,286,1.16);p.p(c.T(129,'奴仆')-.7,'bow','sad');
 c.move(gate,t-.37,1.78,{scaleX:.026,svgOrigin:'-149 -180'},'sine.inOut');
 c.sun(502,216,182,t+.12,1.62,.74);
 p.p(t+.06,'relax','look');p.w(t+.78,548,2.64);
 p.p(s+.14,'open','content',.83,{head:-13});
});
together(129,'约翰福音 8:34、36  ·  节选','所有犯罪的就是罪的奴仆。','所以天父的儿子若叫你们自由，你们就真自由了。');

// 先铺一片坐得下来的树荫，随后让影子跟着人的脚步向前挪。
page(131,131,'sunset');
scene(132,133,'harvest',c=>{
 c.floor(81,896);const p=c.actor(298,236,{pose:'bow',face:'tired'});
 const t=c.T(132,'奴仆'),a=c.T(133,'干活'),s=c.T(133,'树荫');
 const tr=group(c.back,756,420);
 path(tr,'M-38 0Q2 -28 -9 -122L-71 -205L0 -153L18 -252L21 -161L93 -210L27 -126Q14 -26 46 0Z',wood,3,walnut);
 for(const [x,y,r] of [[0,-237,89],[-97,-188,82],[90,-188,72],[-19,-177,79]])oval(tr,x,y,r,r*.83,leaf,2,'#365141');
 c.on(tr,t-.31,.84);
 const shade=oval(c.back,666,419,158,17,jade,1,'#1d3538');
 c.on(shade,t+.45,.87,.75);
 c.sun(213,97,107,.17,.9,.65);
 p.p(1.15,'squat','tired');p.p(2.57,'carry','tired',.87,{lean:16,head:6});
 p.p(4.15,'bow','tired',.83);p.sweat(c.tl,4.41,1.57);
 p.p(c.T(133)-.26,'squat','tired');p.p(a-.81,'stand','tired',.84,{head:-9});
 p.sweat(c.tl,a-.42,1.04);p.p(a+.35,'point','look',.63,{head:-9});
 p.w(s-1.71,518,2.19);
});
together(132,'约伯记 7:2  ·  节选','像奴仆切慕黑影。');
scene(134,134,'sunset',c=>{
 c.floor(63,937);
 const house=group(c.back,157,420);
 path(house,'M-78 0V-226L0 -308L78 -226V0M-45 0V-157H45V0',wood,5);
 c.sun(140,175,112,.24);
 const p=c.actor(271,239,{f:-1,face:'worry'});
 const t=c.T(134,'逃出');
 p.turn(c.tl,2.93,1,.56);p.p(t-.64,'tense','neutral');p.w(t-.53,668,3.36);
 const shadow=group(c.back);
 path(shadow,'M0 0L84 -14L118 -24L85 -42M81 -15L137 -7L196 -22M84 -14L191 -38L207 -68M192 -38L236 -38',sky,12);
 oval(shadow,259,-41,25,12,sky,1,sky);
 c.follow(shadow,()=>[p.st.x,p.st.y]);c.on(shadow,t-.8,.69,.38);
 p.p(c.T(134,'追一')-.47,'reach','look',.71,{head:28});
});
scene(135,136,'pears',c=>{
 c.floor(124,873);const p=c.actor(254,244,{face:'look',pose:'reach',extra:{head:27}});
 const a=c.T(135,'他追'),b=c.T(136,'扔掉'),t=c.T(136,'哄笑');
 p.w(.25,387,1.71);
 const g=group(c.back);
 for(let i=0;i<3;i++)c.on(oval(g,570+100*i,403,42,9,sky,1,'#273840'),a-.32+.17*i,.46,.74);
 for(const [i,r] of [34,-72,85].entries()){
  const f=pear(c.svg,0,0,1.22,r);
  c.on(f,b-.62+i*.16,.21);
  c.follow(f,u=>[566+100*i,190+187*clamp((u-b+.46-.16*i)/.69)**2,r*ease((u-b+.52-.16*i)/.9),1.14]);
 }
 p.p(a-.31,'think','look');p.p(b-.51,'squat','neutral',.72);
 c.note(687,148,'一阵哄笑',c.T(136,'伙伴们')-.49,wood,32);
 p.p(t-.58,'face','sad',.93);
});
verse(137,137,'bible','歌罗西书 2:17','这些原是后事的影儿，那形体却是基督。');
words(138,138,'sunbeams',[138,'label','影子与形体'],[138,'quote','影子再像，也只是影子。'],[[138,'真正'],'line','人真正想要的那个东西在基督里。']);

// 用出门、抵达、归来的路线讲一封信，写信者和收信者不出镜。
scene(139,140,'letter',c=>{
 const t=c.T(139,'阿尼西母'),p=c.T(140,'家里'),u=c.T(140,'坐牢');
 path(c.back,'M115 270V180L210 102L305 180V270H115M182 270V195H238V270',wood,5);
 c.note(210,341,'腓利门家',c.T(140,'主人')-.61,light,32);
 const jail=group(c.back,789,259);
 panel(jail,-85,-137,170,148,sky,night);for(let x=-60;x<=60;x+=30)path(jail,'M'+x+' -134V11',sky,6);
 c.on(jail,u-1.41);
 c.note(788,341,'狱中的保罗',u-.45,light,32);
 c.note(499,119,'阿尼西母',t-1.57,honey,39);
 trace(c,c.svg,'M250 291Q407 336 505 255T736 289',p-.06,u-p+.34,honey,3.7);
 trace(c,c.svg,'M705 286L737 292L731 260',u+.16,.42,honey,3.6);
 c.sun(787,210,129,c.T(140,'信了')-.28);
});
scene(141,142,'study',c=>{
 const letter=group(c.back,703,259);
 panel(letter,-117,-72,234,144,wood,'#594533');path(letter,'M-115 -69L0 17L114 -69M-115 69L-23 6M115 69L23 6',light,3);dot(letter,0,14,18,clay);
 const t=c.T(141,'回到'),u=c.T(142,'乃是');
 c.follow(letter,s=>[703-425*ease((s-t+.09)/2.36),259-51*Math.sin(ease((s-t+.09)/2.36)*Math.PI),-6+9*ease((s-t)/2.36)]);
 const label=c.note(694,181,'奴仆',c.T(142)-.21,wood,36);
 c.off(label,u+.09,.39);
 c.note(691,255,'亲爱的弟兄',c.T(142,'亲爱')-.71,honey,43);
 c.sun(278,269,136,u,.9,.27);
});
together(141,'腓利门书 1:16  ·  节选','不再是奴仆，乃是高过奴仆，是亲爱的兄弟。');
scene(143,143,'dehooch',c=>{
 const table=group(c.back,506,287);
 panel(table,-207,0,414,15,wood,walnut);
 path(table,'M-185 16V132M185 16V132',wood,7);
 const t=c.T(143,'弟兄');
 for(const [i,x] of [365,645].entries()){
  const dish=group(c.svg,x,271);
  oval(dish,0,0,73,13,light,2.5,'#645444');oval(dish,0,0,54,8,wood,1.5);
  const cup=group(dish,i?-92:92,-12);
  path(cup,'M-22 -37H22L15 5H-15Z',light,2.6,'#776256');oval(cup,0,-37,22,5,light,2,'#392315');
  if(i){c.on(dish,t-1.46,.61);c.follow(dish,u=>[645+53*(1-ease((u-t+1.28)/.98)),271]);}
 }
 c.floor(134,869);c.sun(512,160,154,t-.48,.95,.47);
 c.note(510,133,'亲爱的弟兄',t-.41,honey,38);
});

// 梨的两点斑连成一片，最后留下说“我”的人。
scene(144,146,'pears',c=>{
 c.floor(109,928);
 const branch=bough(c.back,648,203,1.06);
 path(branch,'M-3 -56Q5 -41 4 -25',wood,3);
 const p=c.actor(571,246,{pose:'think',face:'look'});
 const a=c.T(145,'摘下'),b=c.T(145,'扔在'),r=c.T(145,'过几天'),t=c.T(146,'是我');
 p.p(a-.84,'reach','neutral',.48,{head:-7});
 c.touch(p,1,a-.65,a+.61,()=>[640,222],.41);
 const f=pear(c.svg);
 const mark=path(f,'M-8 -2Q-2 -10 4 -2Q16 -3 16 7Q12 22 -6 18Q-18 14 -17 1Z',walnut,1.6,'#47332b');
 c.on(mark,r-.43,.82);
 c.follow(f,s=>{
  if(s<a)return [650,213,-6,1.07];
  if(s<b)return [...wrist(p,1,10,-9),-6-16*ease((s-a)/.61),1.07];
  const k=clamp((s-b)/.72);
  return [666+108*k,237-110*k+269*k*k,-22+155*k,1.07];
 });
 p.p(a+.22,'carry','neutral',.49,{head:16});p.p(b-.48,'reach','frown',.49,{head:16});
 p.p(b+.21,'relax','look',.7,{head:24});p.p(r+.25,'think','worry',.68,{head:22});
 c.off(branch,c.T(146),.63);c.off(f,t-1.33,.82);p.p(t-.74,'face','sad',.91);
 c.note(284,146,'唉，真是腐臭！',.15,wood,36);c.note(284,249,'是我。',t-.55,clay,49);
});
verse(147,148,'bible','诗篇 14:3','他们都偏离正路，一同变为污秽。','并没有行善的，连一个也没有。');
words(149,150,'vanitas',[149,'label','从果子想到人'],[[149,'腐败'],'key','腐败'],[[149,'本来'],'quote','东西烂了，坏了。'],[150,'line','人离开了神，就像果子离开了树。']);
page(151,151,'ninth');
scene(152,153,'sierra',c=>{
 const g=group(c.back);
 path(g,'M70 420H527L564 448L522 471L547 493H68ZM958 420H797L774 443L812 478L803 493H956Z',wood,3,'#473939');
 path(g,'M120 441L309 447L415 431L512 448M157 475L318 458M822 438L944 455',wood,2);
 c.sun(254,198,137,.15,1.45,.27);
 const p=c.actor(153,240,{face:'smile'});
 p.w(.41,450,5.48);p.p(c.T(152,'相反')-.29,'tense','look');
 p.p(c.T(153,'深渊')-.46,'bow','worry',.84,{head:27,lean:33});
 const s=c.T(153,'看不到'),a=c.T(153,'祷告');
 const pebble=oval(c.back,0,0,10,6,wood,2,walnut);
 c.follow(pebble,t=>[523+71*ease((t-s+.3)/.54),413+153*clamp((t-s)/.65)**2]);
 c.off(pebble,s+.28,.28);
 p.p(a-1.18,'kneelPray','sad',.79);p.p(a-.03,'kneelUp','look',.83);
});
verse(154,154,'prayer','诗篇 130:1','耶和华啊，我从深处向你求告！');
verse(155,155,'sunrise','路加福音 15:24  ·  节选','因为我这个儿子是死而复活，失而又得的。');
scene(156,157,'sierra',c=>{
 path(c.back,'M67 230H488L546 308L487 392L528 487H62Z',wood,3,'#423437');
 path(c.back,'M67 261H342L504 310M83 390L337 344L482 401',wood,2);
 const t=c.T(156,'深渊'),b=c.T(157,'也敢');
 const hook=group(c.back,366,180);
 path(hook,'M-57 -3L-26 -53L48 -44L65 15L43 47H-70Z',wood,3,walnut);
 path(hook,'M-23 -39L39 -22L30 9M-52 13L-22 27',wood,2);
 const rope=path(c.back,'M318 151Q442 214 466 208V460',honey,5);
 const loop=group(c.svg);
 path(loop,'M-14 0Q-46 41 -13 64Q40 94 33 51Q29 19 8 0',honey,6);
 for(let k=0;k<3;k++)path(loop,'M-14 '+(-10+k*6)+'l26 5',wood,5);
 c.follow(loop,s=>{
  const v=ease((s-t+.72)/2.28),y=393-220*v,x=567-42*v;
  rope.setAttribute('d','M307 171Q389 201 458 183Q'+x+' 156 '+x+' '+y);
  return [x,y,9-9*v];
 });
 c.sun(539,215,125,b-.33);
 c.note(271,76,'能往下看',c.T(157)-.21,light,37);c.note(720,76,'也敢往下看',b-.32,honey,37);
});
page(158,158,'study');
words(159,159,'letter',[159,'label','第六章最后一句'],[[159,'最后一句'],'key','竟只为犯法而犯法！']);
scene(160,161,'avenue',c=>{
 c.floor(83,908);
 const sign=group(c.back,746,420);
 path(sign,'M-102 0V-237M101 0V-237',wood,8);
 panel(sign,-169,-273,338,93,wood,'#263d36');
 panel(sign,-160,-264,320,75,leaf,'none',2,1.4);
 c.note(746,194,'请勿践踏草坪',c.T(160,'写着')-.43,light,36);
 const p=c.actor(202,245,{face:'neutral'});
 const t=c.T(160,'踩一脚'),u=c.T(161,'只是');
 p.w(.31,367,1.72);p.p(1.91,'think','look');
 p.p(2.61,'relax','grin');p.w(t-1.02,480,1.21);
 for(let i=0;i<34;i++){
  const x=443+i*14,g=group(c.svg,x,422);
  path(g,'M-6 -13L0 0L4 -20M-8 -19L0 0L9 -11',i%3===0?leaf:jade,2.4);
  if(i<6)c.follow(g,s=>[x,422,77*ease((s-t-.01*i)/.26),1]);
 }
 p.p(c.T(161)-.17,'shrug','smile');p.w(u-1.16,365,1.46);p.turn(c.tl,u+.43,1,.42);
 p.p(u+.87,'think','worry');
 trace(c,sign,'M-107 -196h61',u+.14,.49,honey,4);
});
verse(162,162,'bible','约翰一书 3:4','凡犯罪的，就是违背律法。违背律法就是罪。');
scene(163,163,'vanitas',c=>{
 const f=pear(c.back,233,269,2.91,-6),coin=group(c.back,765,250);
 oval(coin,0,0,58,58,honey,4,'#8a6430');oval(coin,0,0,48,48,honey,2);
 panel(coin,-14,-14,28,28,honey,night,1);
 const p=c.actor(495,252,{pose:'think',face:'neutral'});c.floor(104,908);
 const a=c.T(163,'不为了梨'),b=c.T(163,'不为了钱'),t=c.T(163,'你管不着');
 p.turn(c.tl,a-1.2,-1,.54);p.p(a-.85,'cross','frown');c.off(f,a-.13,.66);
 p.turn(c.tl,b-.41,1,.51);c.off(coin,b+.06,.66);
 p.p(t-.81,'pointUp','angry',.64);p.say(t-.08,1.15,'frown','talkf');
 c.say(712,99,253,535,175,'你管不着我！',t-.41,clay);
});
words(164,165,'study',[164,'label','改革宗  ·  全然败坏'],[[164,'不是说'],'quote','不是说人每时每刻都坏到了极点，'],[165,'line','而是说人的心从根上转离了神。']);
scene(166,166,'pears',c=>{
 path(c.back,'M68 293H923',wood,3);
 const trunk=group(c.back,536,292);
 path(trunk,'M-73 0Q-7 -16 -11 -150L-76 -213L0 -178L56 -236L16 -159Q9 -14 82 0Z',wood,3,walnut);
 path(trunk,'M-9 -138Q-103 -174 -202 -97M-118 -137L-143 -185M15 -127Q90 -100 172 -178',wood,6);
 for(const [x,y] of [[-143,-178],[-181,-155],[-92,-188],[-46,-197],[31,-190],[115,-132],[144,-147]])leafMark(trunk,x,y,.87);
 path(c.back,'M345 180L341 192M439 143Q454 150 457 174',wood,3);
 pear(c.back,337,235,1.26,-3);pear(c.back,441,210,1.11,18);
 const a=c.T(166,'偷几'),b=c.T(166,'看见');
 for(const d of ['M-11 -4Q-63 68 -130 57T-252 128M-118 58L-125 108','M0 -4Q33 63 -47 127M-8 78L30 152','M14 0C33 109 172 36 221 119M116 72L143 146'])
  trace(c,trunk,d,a+.56,1.84,wood,5);
 c.sun(510,357,132,b-.21,1.12,.31);
 c.note(836,348,'根',b-.19,honey,47);
});
// 讲者把两节经文连在一句里解释，屏上各标原句所在的节数。
words(167,167,'bible',[167,'ref','罗马书 5:20  ·  节选'],[167,'verse','律法本是外添的，叫过犯显多。'],[[167,'是叫'],'ref','罗马书 7:13  ·  节选'],[[167,'罪因着'],'verse','叫罪因着诫命更显出是恶极了。']);
verse(168,168,'sunbeams','罗马书 5:20  ·  节选','只是罪在哪里显多，恩典就更显多了。');
scene(169,170,'dawn',c=>{
 const p=reader(c,275);c.floor(105,894);
 const t=c.T(169,'挖这么'),s=c.T(170,'最底下'),a=c.T(170,'是恩典');
 p.p(t-.36,'carry','worry',.95,{head:23,lean:16});
 const soil=group(c.back,658,421);
 for(let i=0;i<4;i++){
  const r=path(soil,'M-166 '+(-281+i*65)+'q38 -19 95 2t117 3t117 -9',wood,4.8);
  c.off(r,t+i*.88,.81);
 }
 p.p(s-.19,'give','look',.79);c.sun(648,301,171,s-.39,2.1,.56);
 c.note(648,299,'恩典',a-.83,honey,65);
 p.p(a-.11,'carry','content',.9,{head:3});
});
together(169,'挖到最底下','等着他的不是定罪，是恩典。');

words(171,171,'study',[171,'label','第六章  ·  小结'],[171,'line','三句话']);
words(172,173,'prayer',[172,'label','第一句'],[[172,'离开神'],'key','离开神是不忠。'],[[172,'人想'],'quote','人想在神以外找到纯洁，'],[173,'line','可纯洁只有回到神那里才能得着。']);
scene(174,175,'avenue',c=>{
 const p=c.actor(387,254,{f:-1,face:'look'});c.floor(102,917);
 c.sun(209,148,157,.2,1.6,.52);
 const t=c.T(174,'它学'),u=c.T(174,'背着'),b=c.T(175,'逃不出');
 p.p(t-2.02,'reachUp','look');p.p(t-.41,'cross','smile');
 p.turn(c.tl,u-.49,1,.46);p.p(u-.14,'stand','neutral');
 p.w(u+.21,776,3.21);p.p(b-.81,'bow','tired',.78,{head:24});
 c.sun(773,357,111,b-.89,.86,.54);p.p(b+.23,'relax','look');
});
together(174,'第二句','罪是在倒行逆施地模仿神。','可连这种模仿也证明神是创造主。');
scene(176,177,'pears',c=>{
 const a=c.T(176,'全能'),t=c.T(177,'囚徒'),b=c.T(177,'追逐');
 pear(c.back,500,232,3.21,-7);const aim=c.note(495,388,'全能和自由',a-.91,honey,39);
 c.off(aim,t-.92,.66);
 const bars=group(c.svg);
 for(let x of [278,365,452,548,635,722])path(bars,'M'+x+' 79V377',sky,7);
 path(bars,'M251 93H749M251 364H749',sky,9);
 c.on(bars,t-.64,.54);c.follow(bars,v=>[0,-124*(1-ease((v-t+.65)/.86))]);
 c.note(499,433,'囚徒的虚假自由',t+.08,clay,36);
 const shade=oval(c.back,500,341,89,11,wood,1,'#514338');
 c.on(shade,b-.82);c.follow(shade,v=>[215*ease((v-b+.61)/1.74),0]);
});
together(176,'第三句','偷梨的少年得到了什么？');
question(178,179,'letter',[179,'我心里有没有一样事，'],[[179,'我做它'],'我做它不为别的，'],[[179,'只是因为',-.43],'只是因为不许？']);
words(180,181,'sunrise',[180,'label','下一次  ·  第七章'],[[180,'只有六句'],'line','只有六句，语气完全变了。'],[181,'answer','主啊，我怎样报答你的恩泽？']);
scene(182,184,'study',c=>{
 c.floor(77,897);const p=reader(c,254);
 const a=c.T(182,'赦免'),b=c.T(183,'拦住');
 p.p(.21,'give','look');p.p(1.78,'carry','neutral',.72,{head:21});
 const f=pear(c.back,643,220,2.16,-5);
 c.off(f,a-.61,.84);c.sun(648,182,133,a-.55,1.2,.37);
 c.note(675,183,'赦免了犯过的罪',a-.52,light,33);
 c.note(675,288,'拦住了没有犯过的罪',b-.47,honey,33);
 p.p(b-.71,'give','content');p.p(c.T(184)-.58,'carry','smile',.61,{head:5});
 p.p(c.T(184)+.08,{a1:139,e1:15},'smile',.51);p.waveHand(c.tl,c.T(184)+.54,1.13,.71);
});bg(183,'sunbeams');
