// 卷二 · 第十章。书页按正文落字，讲解和人物的动作跟着口播走。
const honey='#f2ce85',jade='#9dc8b5',clay='#d98970',night='#222731',walnut='#684734';
const page=(a,b,art)=>book(a,b,art,'卷二 · 第十章',bookText.slice(a,b+1).join(''));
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
// 果皮上的两点褐斑和卷向右的叶子，承接偷梨的几章。
function pear(parent,x=0,y=0,k=1,r=0){
 const g=group(parent,x,y,r,k);
 path(g,'M-1 -17Q-4 -27 4 -35',wood,2.4);
 path(g,'M0 -26Q5 -42 21 -33Q12 -21 0 -26Z',leaf,1.6,'#47694b');
 path(g,'M1 -20C-8 -22 -8 -11 -14 -3C-26 11 -13 22 0 20C18 23 24 6 13 -4C6 -13 10 -19 1 -20Z',honey,1.9,'#93823f');
 path(g,'M-8 -5Q-16 3 -10 9',light,1.7);
 dot(g,9,8,1.8,walnut);dot(g,4,12,1.3,walnut);
 return g;
}

// 从梨到铲子。地上同一处翻开的泥土，先回忆六章，最后放下铲子。
function stack(c,par,x,y,at,pace){
 const books=[];
 for(let i=0;i<6;i++){
  const b=group(par,x+(i%2?6:-6),y-33*i);
  panel(b,-118,-28,236,30,wood,i%2?'#344342':'#624638',6,2.3);
  path(b,'M-97 -25V-2M-90 -25V-2M92 -25V-2M99 -25V-2',honey,1.7);
  c.note(0,-5,'第'+'四五六七八九'[i]+'章',.02,light,21,b);
  if(at>=0)c.on(b,at+i*pace,.3);books.push(b);
 }
 return books;
}
function spade(parent,x,y,r){
 const a=group(parent,x,y,r);
 path(a,'M0 -112V9',walnut,13);path(a,'M-3 -115V9',wood,3);
 path(a,'M-22 -147H22Q21 -110 0 -110Q-21 -110 -22 -147Z',wood,6,'#302928');
 path(a,'M-39 -2Q0 6 39 -2L34 45L0 76L-34 45Z',sky,3,'#405262');
 path(a,'M0 4V59M-29 13L-25 40L-8 56',light,2);
 return a;
}
function soil(g){
 path(g,'M146 413Q186 363 262 386Q346 413 451 387Q505 368 537 413Z',wood,3,'#513828');
 for(const [x,y,r] of [[182,402,4],[245,399,5],[347,410,2],[471,390,3],[488,409,6],[214,386,3]])dot(g,x,y,r,wood);
}
scene(0,1,'bible',c=>{
 c.floor(98,867);
 const p=reader(c,308,261,{face:'smile'});p.p(.22,'give','smile');p.say(.73,.95);
 p.p(1.8,'carry','neutral',.74,{head:15});
 const t=c.T(1,'第九章'),u=c.T(1,'那天晚上');
 c.on(pear(c.back,678,241,3.05,-13),t-.45,.68);c.note(673,359,'第九章',t-.21,honey,34);
 p.p(u-.31,{head:-5},'look',.75);
});bg(1,'pears');
scene(2,3,'starry',c=>{
 c.floor(96,899);
 const a=c.actor(280,220,{pose:'give',hair:true,face:'smile'});
 const b=c.actor(488,231,{pose:'point',face:'smile'});
 const d=c.actor(679,209,{f:-1,c:sky,face:'happy',hair:true});
 const t=c.T(2,'笑'),u=c.T(3,'长叹');
 for(const [i,p] of [a,b,d].entries()){
  p.face(c.tl,t-.79+i*.15,'laugh');
  p.shakeBody(c.tl,t-.68+i*.17,.86,.77,2.37);
 }
 a.fade(c.tl,u-.68,0,.64);d.fade(c.tl,u-.57,0,.7);
 b.p(u-.26,'stand','sad',.95,{lean:10,head:17});
});together(2,'第九章末','唉，害人不浅的友谊！');
scene(4,4,'letter',c=>{
 c.floor(138,857);
 const a=c.T(4,'第四章'),b=c.T(4,'一件事');
 stack(c,c.back,315,420,a-.18,.28);
 c.on(pear(c.svg,682,303,2.68,-13),b-.98);
 c.note(662,147,'十六岁  ·  半夜偷梨',b-.19,honey,33);
 trace(c,c.back,'M447 287Q504 250 584 289',b-.46,.88,jade,3);
});
scene(5,5,'harvest',c=>{
 const shovel=spade(c.back,327,269,-18);
 const a=c.T(5,'挖到'),b=c.T(5,'害人不浅');
 soil(c.svg);
 for(const t of [a,b]){
  c.move(shovel,t-.82,.48,{rotation:9,y:341},'power2.in');
  c.move(shovel,t-.3,.61,{rotation:-18,y:269},'power1.out');
 }
 c.note(692,162,'只为犯法而犯法',a-.13,light,33);
 c.note(692,282,'害人不浅的友谊',b-.36,honey,33);
});
scene(6,7,'angelus',c=>{
 c.floor(90,889);
 soil(c.back);const a=c.T(7,'放下'),b=c.T(7,'抬起头'),u=c.T(7,'转向神');
 const p=c.actor(414,253,{f:-1,pose:'tense',face:'tired',extra:{lean:11,head:14}});
 // 铲刃只在土里移动，松手后铲柄倒向左边。
 const tool=c.follow(group(c.back),time=>{
  const f=ease((time-a-.25)/.85),phi=f*Math.PI*.49;
  const x=342-76*Math.sin(phi),bottom=Math.max(76*Math.cos(phi),34*Math.sin(phi)+45*Math.cos(phi),39*Math.sin(phi));
  return [x,418-bottom,-88.2*f];
 });
 spade(tool,0,0,0);
 c.touch(p,1,-1,a+.48,()=>[342,275],.39);
 c.touch(p,2,-1,a+.31,()=>[342,231],.35);
 p.p(a+.13,'stand','neutral',.8);p.p(b-.29,{head:-12},'look',.52);
 c.sun(745,166,125,u-.83,1.22);
 p.turn(c.tl,u-.73,1,.61);p.p(u-.13,'pray','content',.7,{head:-9});
});bg(7,'sunbeams');
together(6,'卷二第十章  ·  最后五句','放下铲子，抬起头来。');
words(8,8,'bible',[8,'label','忏悔录  ·  卷二'],[8,'main','通读第十章']);
page(9,10,'melencolia');page(11,11,'sunbeams');page(12,12,'dawn');
page(13,14,'grace');page(15,16,'wanderer');

// 三个动作只用一个人来做。转身时青梨还在，回望时才看见那片田。
scene(17,19,'pears',c=>{
 c.floor(100,902);
 const p=c.actor(495,257,{f:-1,pose:'think',face:'worry',extra:{head:10}});
 pear(c.back,226,359,2.36,-13);
 const a=c.T(18,'转身'),b=c.T(19,'仰望');
 p.p(a-.61,'stand','neutral',.61);p.turn(c.tl,a-.21,1,.68);
 c.note(498,87,'一  转身',a-.42,honey,31);
 c.sun(742,169,124,b-.74,1.31);p.p(b-.67,'pray','look',.89,{head:-19});
 c.note(744,308,'二  仰望',b-.56,light,31);
});bg(19,'sunbeams');
scene(20,21,'gleaners',c=>{
 c.floor(98,866);
 const p=c.actor(495,257,{pose:'pray',face:'look',extra:{head:-19}});
 const a=c.T(20,'回头'),b=c.T(20,'饥荒');
 p.p(a-.22,'stand','neutral',.72);p.turn(c.tl,a-.33,-1,.68);
 c.note(501,93,'三  回头一望',a-.37,honey,31);
 const field=group(c.back,254,348);
 path(field,'M-126 46L-48 -57H46L127 46Z',wood,2.5,'#4f392b');
 path(field,'M-58 46L-18 -7L-35 -22L-14 -57M-18 -7L21 -17L45 -2L59 -14M31 46L40 26L29 4L45 -2',wood,2.7);
 c.on(field,b-1.1,.85);p.p(b-.65,'think','sad',.72,{head:17});
 p.p(c.T(21)-.21,'stand','neutral',.71);
});bg(21,'bible');
page(22,22,'letter');
words(23,23,'geographer',[23,'label','周士良 译'],[[23,'译作'],'line','曲折复杂的内幕']);
// 全幅画里出现耳机线，手越用力，结就越紧。
scene(24,26,'melencolia',c=>{});

function knot(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 path(a,'M-149 68C-24 74 -13 -144 77 -71C153 -14 -117 104 -94 -26C-73 -135 104 -20 61 52C-8 151 -120 -82 -8 -82Q90 -74 38 21Q17 55 143 60',honey,7);
 path(a,'M-53 -49Q-83 26 -1 41Q78 61 73 -44M-99 22Q-37 120 29 -27Q40 -95 -19 -81',ink,13);
 path(a,'M-53 -49Q-83 26 -1 41Q78 61 73 -44M-99 22Q-37 120 29 -27Q40 -95 -19 -81',jade,6);
 return a;
}
scene(27,29,'pears',c=>{
 const g=knot(c.back,487,275,1.14);
 const a=c.T(27,'为了梨'),b=c.T(28,'伙伴'),t=c.T(28,'笑'),d=c.T(29,'解不开');
 trace(c,c.back,'M369 305Q296 315 229 193',a-.84,.72,wood,3);
 c.on(pear(c.svg,219,151,1.71,-10),a-.45);
 trace(c,c.back,'M483 178Q495 159 491 121',b-.52,.48,jade,3);
 c.note(491,95,'伙伴',b-.34,light,36);
 trace(c,c.back,'M650 342Q762 287 765 201',t-.58,.58,honey,3);
 c.note(764,167,'笑',t-.27,honey,38);
 c.move(g,d-.71,.29,{x:479,y:286,yoyo:true,repeat:1});c.note(501,431,'这个结，我解不开。',d-1.23,clay,31);
});bg(28,'tavern');
words(30,30,'philosopher',[30,'label','忏悔录  ·  卷四第四章大意'],[[30,'我对我'],'line','我对我自己，'],[[30,'成了一个'],'answer','成了一个很大的问题。']);
scene(31,31,'melencolia',c=>{
 c.floor(233,796);
 const p=c.actor(367,248,{pose:'think',face:'look'});
 const q=c.actor(633,248,{pose:'think',face:'look',f:-1,c:sky});
 panel(c.back,515,108,237,327,wood,'#1d2938',112,4);
 const t=c.T(31,'自己'),u=c.T(31,'解开');
 for(const k of [p,q]){k.p(t-.79,'reach','worry',.74);k.p(u-.71,'shrug','look',.7);}
});
together(31,'卷四的追问','人最看不透的，常常就是自己。');
verse(32,33,'bible','希伯来书 4:12','神的道是活泼的，是有功效的，比一切两刃的剑更快，','甚至魂与灵、骨节与骨髓，都能刺入、剖开，','连心中的思念和主意都能辨明。');
verse(34,35,'sunbeams','希伯来书 4:13','并且被造的，没有一样在他面前不显然的。','原来万物，在那与我们有关系的主面前，','都是赤露敞开的。');
scene(36,36,'dawn',c=>{
 const t=c.T(36,'神面前');
 const g=c.on(knot(c.back,500,261,1.33),.01,.19,.29);
 c.sun(500,226,156,t-.64,1.2);c.move(g,t-.32,.85,{opacity:1});
});
together(36,'希伯来书 4:13  ·  节选','都是赤露敞开的。');
page(37,37,'letter');
scene(38,40,'philosopher',c=>{
 c.floor(137,873);
 const a=c.T(39,'六章'),b=c.T(39,'翻来覆去'),t=c.T(40,'够了'),u=c.T(40,'盯着');
 const p=c.actor(496,228,{pose:'think',face:'worry',f:-1});
 const books=stack(c,c.back,274,420,a-1.01,.14);
 for(const [i,v] of books.entries())c.move(v,b-.56+i*.14,.37,{x:277+i*6,yoyo:true,repeat:1});
 p.p(a-.63,'reach','neutral',.77,{lean:13});
 p.p(t-.73,'stand','neutral',.69);p.w(u-.36,741,1.86);
 c.sun(799,175,127,t-.15);
});bg(40,'avenue');
// 从牛的反刍到反复咀嚼一件往事。两次回旋，第三次离开。
scene(41,41,'gleaners',c=>{
 c.floor(174,806);const a=c.T(41,'牛'),t=c.T(41,'再嚼');
 const cow=group(c.back,495,213);
 for(const x of [-139,139]){
  const ear=group(cow,x,0);ear.setAttribute('transform','translate('+x+' 0) scale('+Math.sign(x)+' 1)');
  path(ear,'M-69 -27Q-22 -78 -12 -107Q-5 -55 -40 -19Z',wood,3,'#a38661');
  path(ear,'M-48 2Q19 -46 63 3Q-2 38 -48 20Z',light,4,'#694837');
 }
 path(cow,'M-57 128L-98 20Q-128 -69 -4 -76Q98 -72 97 6L59 126Z',light,3.5,'#835f49');
 path(cow,'M-23 -64L10 -55Q-6 -7 17 32L-9 96Z',wood,2,wood);
 for(const x of [-59,59]){dot(cow,x,10,9,night);dot(cow,x-2,8,3,light);}
 const jaw=group(cow,0,118);
 oval(jaw,0,0,81,44,wood,4,'#a47461');
 for(const x of [-37,37])oval(jaw,x,-8,10,6,walnut,3,night);
 path(jaw,'M-48 21Q0 36 47 21',walnut,4);
 const grass=group(jaw,30,29);
 for(const d of [3,22,42])path(grass,'M0 0Q30 -9 88 '+d,leaf,5);
 c.on(cow,.11,.61);c.move(jaw,a-.38,.34,{x:5,y:113,repeat:3,yoyo:true});
 c.move(grass,a+.48,.89,{scaleX:.05,opacity:0});c.move(jaw,t-1.12,.26,{x:-8,y:124,yoyo:true,repeat:5});
});together(41,'心理学中的一个词','反刍');
scene(42,43,'melencolia',c=>{
 c.floor(115,865);
 const p=c.actor(298,252,{face:'worry',pose:'think'});
 const a=c.T(43,'反复'),b=c.T(43,'持续');
 c.note(671,238,'失败和痛苦',.34,light,33);
 const loop='M667 127C445 127 466 342 665 335C870 328 875 134 675 127L702 143M675 127L702 112';
 trace(c,c.back,loop,a-1.51,1.81,wood,2.9);
 trace(c,c.back,loop,a+.35,1.91,clay,5.6);
 p.p(a-.88,'face','sad',1.11);p.p(b-1.47,'hugKnees','sad',1.44);
 c.note(674,408,'更久、更重',b-.67,clay,29);
});bg(43,'abbey');
together(42,'诺伦－霍克西马  ·  关于反刍的研究','反复咀嚼失败和痛苦');
scene(44,45,'philosopher',c=>{
 c.floor(90,413);c.floor(572,929);
 const p=c.actor(248,238,{pose:'think',face:'worry'});
 const q=c.actor(751,238,{pose:'think',f:-1,face:'worry',c:sky});
 const a=c.T(44,'相反'),t=c.T(45,'看清'),u=c.T(45,'转向');
 c.note(245,100,'反刍',a-.89,clay,34);c.note(743,100,'认罪',a-.65,honey,34);
 p.p(c.T(45)+.33,{head:18,lean:11},'sad',.9);p.p(t-.41,'face','sad',.91);
 q.p(t-.87,'tense','sad',.75,{head:14});c.pulse(q,t-.71);
 c.sun(888,156,112,t-.98,1.24);q.turn(c.tl,u-.69,1,.57);
 q.p(u-.13,'pray','look',.72,{head:-15});
});bg(45,'sunbeams');
words(46,46,'letter',[46,'label','十九世纪  ·  苏格兰'],[[46,'年轻'],'main','麦琴牧师'],[[46,'麦琴'],'note','1813—1843']);
scene(47,47,'hands',c=>{
 const a=c.T(47,'看自己'),b=c.T(47,'看基督');
 c.note(266,158,'看自己',.16,light,36);c.note(669,158,'看基督',a-.39,honey,36);
 c.on(dot(c.back,266,262,15,light),a-.54,.4);
 for(let i=0;i<10;i++)c.on(dot(c.back,557+56*(i%5),231+Math.floor(i/5)*62,15,honey),b-.83+i*.115,.27);
});
together(47,'麦琴书信  ·  大意','你每看自己一眼，就要看基督十眼。');
verse(48,49,'avenue','腓立比书 3:13–14  ·  节选','我只有一件事，就是忘记背后，努力面前的，','向着标竿直跑，','要得神在基督耶稣里从上面召我来得的奖赏。');
scene(50,51,'sunset',c=>{
 c.floor(112,896);
 const town=group(c.back,255,411);
 for(let j=0;j<4;j++){
  const x=j*51-115,h=83+37*(j%2);
  panel(town,x,-h,50,h,wood,walnut,1);
  path(town,'M'+x+' '+(-h)+'l25 -35l25 35Z',wood,2,walnut);
  panel(town,x+19,-37,14,37,wood,night,5);
 }
 const a=c.T(51,'离开'),t=c.T(51,'回头'),u=c.T(51,'盐柱');
 const road=group(c.back);
 for(let j=0;j<6;j++)c.on(oval(road,413+j*48,398+j%2*14,14,6,wood,1.2,wood),a-.54+j*.21,.22);
 trace(c,c.back,'M673 342Q511 251 365 300l20 -21m-20 21l30 3',t-.48,.69,clay);
 const salt=group(c.svg,718,419);
 path(salt,'M-53 -1L-28 -168L-8 -202L15 -192L25 -137L51 0Z',light,3,'#b6afa0');
 path(salt,'M-15 -156L-27 -36M5 -94L16 -45M21 -120L38 -19',light,3);
 c.on(salt,u-.64,.69);
});together(50,'路加福音 17:32','你们要回想罗得的妻子。');
scene(52,52,'avenue',c=>{
 c.floor(123,882);
 const p=c.actor(448,243,{f:-1,pose:'think',face:'sad'});
 knot(c.back,225,300,.73);
 const t=c.T(52,'认了'),u=c.T(52,'转身');
 p.p(t-.61,'bow','sad',.63);p.p(u-.57,'stand','neutral',.57);
 p.w(u-.19,772,2.54);c.sun(858,177,124,u-.73);
 p.p(c.T(52,'不要')-.24,{head:-10},'look');
});
page(53,53,'sunbeams');page(54,54,'angelus');
words(55,55,'bible',[55,'label','第三句  ·  第一段'],[[55,'我现在'],'key','我现在需要的是你。']);
scene(56,57,'letter',c=>{
 const a=c.T(56,'改掉'),b=c.T(56,'换一群'),t=c.T(56,'而是'),u=c.T(57,'一位神');
 const g=group(c.back,635,221);
 panel(g,-153,-126,306,232,wood,night,8);
 c.note(0,-42,'改掉坏习惯',a-.72,light,34,g);
 c.note(0,44,'换一群朋友',b-.62,light,34,g);
 c.note(0,169,'一套方法',c.T(57,'一套方法')-.64,wood,29,g);
 const p=c.actor(273,261,{pose:'point',face:'neutral'});
 p.p(b-.49,{a1:61},'neutral');p.p(t-.21,'pray','look',.84,{head:-12});
 c.off(g,u-1.28,.57);
 c.sun(630,233,151,u-1.11,.89);c.note(632,235,'我需要你',u-.69,honey,44);
});bg(57,'prayer');

// 敞开的外衣里，手稿从接缝下露出。把纸抽到一旁才显出日期。
scene(58,59,'letter',c=>{
 const a=c.T(58,'外衣'),b=c.T(59,'缝在'),d=c.T(59,'夜晚');
 const coat=group(c.back,337,239);
 path(coat,'M-67 -153L-153 -116L-218 113L-164 129L-115 0L-129 169H120L104 -6L156 125L212 101L151 -110L57 -153Z',wood,3,'#3a464c');
 path(coat,'M-65 -155L4 -21L63 -156M-86 -141L-104 -84L-58 -78L-77 -52L1 5M83 -140L102 -79L64 -74L79 -50L9 4V166',wood,2.5);
 for(let j=0;j<4;j++)dot(coat,23,18+34*j,5,honey);
 const paper=group(coat,-63,57);
 panel(paper,-48,-57,96,114,wood,'#e0c399',2.5);
 for(let j=0;j<6;j++)path(paper,'M-35 '+(-37+13*j)+'q18 -5 41 0t26 -2',walnut,1.55);
 const lining=group(coat);
 path(lining,'M-108 -9L-4 35V158H-114Z',wood,2.5,'#34424a');
 for(let j=0;j<8;j++)path(lining,'M'+(-104+12*j)+' '+(3+j*5)+'l6 2',honey,1.8);
 c.on(coat,.19,.66);c.move(lining,a-.69,1.31,{x:-57,y:20,rotation:22});
 c.move(paper,b-.46,1.64,{x:353,y:-30,scale:1.91,rotation:-6});
 c.note(694,383,'一六五四年',d-.63,honey,31);
});
together(58,'帕斯卡尔  ·  《纪念文》','缝在外衣夹层里的一页纸');
scene(60,60,'starry',c=>{
 c.note(504,94,'1654 年 11 月 23 日',.1,light,32);
 const clock=group(c.back,500,257);
 oval(clock,0,0,126,126,honey,4,'#26222a');
 for(let j=0;j<12;j++)path(group(clock,0,0,j*30),'M0 -116V-105',wood,3.5);
 const hour=group(clock,0,0,-45),minute=group(clock,0,0,180);
 path(hour,'M0 10V-72',light,7);path(minute,'M0 9V-99',honey,4);dot(clock,0,0,7,honey);
 const b=c.T(60,'晚上');
 c.move(hour,b-.52,1.79,{rotation:15});c.move(minute,b-.52,1.79,{rotation:900});
 c.note(497,437,'晚十点半至次日零点半',b-.58,light,28);
});
words(61,62,'letter',[61,'label','帕斯卡尔  ·  《纪念文》节选'],[[61,'火'],'big','火'],[[61,'亚伯拉罕'],'line','亚伯拉罕的神，以撒的神，雅各的神，'],[62,'short','不是哲学家和学者的神。']);
scene(63,64,'hands',c=>{
 const t=c.T(63,'喜乐的眼泪'),a=c.T(64,'学说'),b=c.T(64,'神自己');
 const row=group(c.svg);
 for(let j=0;j<3;j++)c.note(286+211*j,197,'喜乐',c.T(63,'喜乐',j)-.38,honey,40,row);
 const drop=group(row,502,217);
 path(drop,'M0 0C0 12 -13 19 -13 30Q-13 45 0 45Q13 45 13 30Q13 18 0 0Z',sky,2,'#6198b1');
 c.on(drop,t-.25,.33);c.move(drop,t+.05,.73,{y:300},'power2.in');
 c.off(drop,t+.53,.33);c.note(500,358,'喜乐的眼泪',t+.57,light,39,row);
 c.off(row,a-.63,.64);c.note(500,260,'神自己',b-.81,honey,57);
 c.sun(502,218,152,b-1.23,1.28);
});bg(64,'dawn');
together(63,'十七世纪  ·  法国','帕斯卡尔《纪念文》');
verse(65,66,'starry','诗篇 73:25','除你以外，在天上我有谁呢？','除你以外，在地上我也没有所爱慕的。');
scene(67,67,'angelus',c=>{
 c.floor(141,849);
 const p=c.actor(473,273,{pose:'tense',face:'tired'});
 const t=c.T(67,'衰残'),a=c.T(67,'力量');
 p.p(t-1.18,'kneel1','sad',1.12,{lean:13,head:17});p.p(a-1.24,'kneelPray','look',.79,{head:-10});
 c.pulse(p,a-.91,18);c.sun(639,156,116,a-.58);
 p.p(c.T(67,'福分')-.58,'pray','content',1.14);
});
together(67,'诗篇 73:26','我的肉体和我的心肠衰残，','但神是我心里的力量，又是我的福分，直到永远。');

// 四个形容词沿花窗出现。随后保留窗格，把目光引向从窗里照进来的光。
words(68,68,'lightworld',[68,'label','第三句  ·  第二段'],[[68,'纯洁光辉'],'line','具有纯洁光辉的、使人乐而不厌的、'],[[68,'美丽灿烂'],'line','美丽灿烂的正义与纯洁']);
function rosette(c,par,x,y,start){
 const w=group(par,x,y);
 oval(w,0,0,136,136,wood,4,'#27303a');
 for(let j=0;j<12;j++){
  const petal=group(w,0,0,j*30);
  path(petal,'M0 -29C-55 -92 -8 -100 0 -121Q44 -75 0 -29Z',wood,1.7,['#558275','#8d5a4f','#4a748a'][j%3]);
  c.on(petal,start+.087*j,.56);
 }
 dot(w,0,0,26,honey);return w;
}
scene(69,70,'dewitte',c=>{
 rosette(c,c.back,500,216,.03);
 for(const [j,w] of ['纯洁','光辉','美丽','灿烂'].entries()){
  const x=j%2?759:241,y=171+118*Math.floor(j/2),t=c.T(69,w);
  c.note(x,y,w,t-.48,j%2?light:honey,37);
 }
 c.note(500,427,'神的公义与纯洁',c.T(70,'公义')-.58,light,31);
 c.sun(500,216,155,c.T(70,'形容美')-.74,1.22);
});
scene(71,71,'sunbeams',c=>{
 c.floor(173,838);rosette(c,c.back,653,218,.04);
 const p=c.actor(347,253,{pose:'cross',face:'neutral'});
 p.p(c.T(71,'规条')-.46,'stand','look',.76,{head:-9});
 const t=c.T(71,'而是美');
 c.sun(649,213,151,t-1.11,1.05,.76);p.p(t-.79,'open','content',.81,{head:-11});
});
verse(72,73,'dewitte','诗篇 27:4','有一件事，我曾求耶和华，我仍要寻求，','就是一生一世住在耶和华的殿中，','瞻仰他的荣美，在他的殿里求问。');
words(74,75,'sunrise',[74,'label','忏悔录  ·  卷十第二十七章大意'],[75,'line','我爱你已经太晚了！'],[[75,'万古常新'],'answer','你是万古常新的美善，'],[[75,'美善',.28],'line','我爱你已经太晚了！']);
scene(76,76,'breakfast',c=>{
 c.floor(167,839);
 const p=c.actor(351,248,{pose:'stand',face:'smile'});
 const t=c.T(76,'快乐'),a=c.T(76,'会腻');
 const fruit=group(p.root);
 pear(fruit,0,0,1.03,-18);p.hold(fruit,1,6,-15);
 p.p(t-.61,'carry','happy',.73);p.p(t+.26,'think','neutral',.66);
 p.p(a-.8,'stand','tired',.75);
 c.note(681,232,'乐而不厌',.33,honey,40);
 c.note(682,308,'会腻',a-.71,light,29);
});
function ring(g,x,y,k=1){
 const p=group(g,x,y,0,k);
 oval(p,0,8,50,48,honey,13);oval(p,0,9,41,40,wood,2.5);
 path(p,'M-46 -15L-43 -50L-26 -63H26L43 -50L46 -15L19 -5H-19Z',honey,3,'#966f36');
 path(p,'M-26 -40L0 -56L26 -40L0 -14Z M-26 -40H26M0 -55V-14',light,2.6,'#6192a0');
 for(const a of [-34,34])dot(p,a,-31,3.4,light);
 return p;
}
scene(77,78,'geographer',c=>{
 const a=c.T(77,'汤姆'),u=c.T(78,'三次');
 c.note(500,98,'2005 年  ·  美国',.04,light,30);
 c.note(500,163,'汤姆·布雷迪',a-.81,honey,41);
 for(let j=0;j<3;j++)c.on(ring(c.back,286+214*j,293,1.05),u-.63+.36*j,.46);
 c.note(500,422,'三次超级碗冠军',u+.41,light,31);
});
scene(79,80,'vanitas',c=>{
 for(let j=0;j<3;j++){
  const r=ring(c.back,286+214*j,222,1.05);
  c.move(r,c.T(79,'外面')-.72,1.38,{x:180+162*j,scale:.81});
 }
 const t=c.T(79,'更大的东西');
 c.note(777,243,'？',t-.39,honey,76);
 c.note(501,359,'一定不只是这些。',c.T(80,'一定')-.68,light,38);
});together(79,'2005 年电视访谈  ·  大意','已经有了三枚冠军戒指，为什么还不满足？');
words(81,82,'angelus',[81,'label','忏悔录  ·  卷一第一章'],[81,'line','得到了，还是不满足。'],[[82,'我们的心'],'call','我们的心如不安息在你怀中，便不会安宁。']);
verse(83,84,'sunrise','诗篇 16:11  ·  节选','在你面前有满足的喜乐；','在你右手中有永远的福乐。');
scene(85,85,'siesta',c=>{
 c.floor(118,890);
 const p=c.actor(501,243,{pose:'sitFloor',face:'worry',extra:{head:10}});
 const t=c.T(85,'安宁');
 c.sun(495,203,145,t-1.04,1.31);
 p.p(t-.78,'lie','sleep',1.72);
});together(85,'第三句  ·  第三段','在你左右才是无比的安宁和无忧无虑的生活。');
verse(86,86,'prayer','以赛亚书 26:3','坚心倚赖你的，你必保守他十分平安，','因为他倚靠你。');
words(87,88,'bible',[87,'label','《威斯敏斯特小要理问答》第一问  ·  大意'],[[87,'人生'],'line','人生的首要目的是什么？'],[[88,'荣耀神'],'answer','荣耀神，以神为乐，直到永远。']);
scene(89,90,'pears',c=>{
 const a=c.T(89,'偷梨'),b=c.T(89,'哄笑'),u=c.T(90),v=c.T(90,'以神为乐');
 const fruit=c.on(pear(c.back,500,232,3.15,-8),a-.86);
 const age=c.note(500,368,'十六岁',.49,light,31);
 const laugh=group(c.back);
 for(const d of [1,-1]){
  const g=group(laugh);g.setAttribute('transform','translate(500 232) scale('+d+' 1)');
  for(let i=0;i<3;i++)trace(c,g,'M'+(97+31*i)+' -37q26 29 0 66',b-.67+i*.16,.27,wood,3);
 }
 for(const g of [fruit,laugh,age])c.off(g,u-.32,.55);
 c.on(rosette(c,c.back,500,216,u+.01),u+.14);
 c.note(500,422,'四十多岁  ·  以神为乐',v-1.24,honey,33);
 c.sun(500,216,154,v-.89,.96);
});bg(90,'sunbeams');

page(91,92,'bible');
words(93,93,'money',[93,'label','马太福音 25:14–30'],[[93,'耶稣'],'line','按才干受托的比喻']);
verse(94,96,'bible','马太福音 25:21  ·  节选','好，你这又良善又忠心的仆人，','你在不多的事上有忠心，我要把许多事派你管理；','可以进来享受你主人的快乐。');
function doorway(c,x){
 const g=group(c.back,x,420);
 path(g,'M-130 0V-231A130 130 0 0 1 130 -231V0',wood,8,'#392f26');
 const room=path(g,'M-114 0V-226A114 114 0 0 1 114 -226V0Z',honey,3,'#9c7542');
 const door=group(g);
 path(door,'M-114 0V-226A114 114 0 0 1 114 -226V0Z',wood,3,'#513b2d');
 path(door,'M-87 -18V-208Q-87 -309 0 -312Q87 -309 87 -208V-18Z M-87 -140H87',wood,3);
 dot(door,72,-126,9,honey);
 const open=t=>{
  c.move(door,t,1.2,{scaleX:.08,x:-105});
  c.sun(x,238,162,t+.43,1.16,.67);
 };
 return {g,door,room,open};
}
scene(97,98,'dehooch',c=>{
 c.floor(111,911);const gate=doorway(c,690);
 const p=c.actor(252,242,{pose:'give',face:'look'});
 const t=c.T(97,'而是'),u=c.T(98,'邀请'),a=c.T(98,'快乐里面');
 p.p(t-1.22,'stand','neutral',.63);
 gate.open(t-.36);
 p.w(t+.17,479,1.88);p.p(t+.27,{head:-9},'look');p.w(u-.39,689,1.98);
 p.p(a-.61,'open','happy',.69);
});bg(98,'grace');
together(97,'马太福音 25:21  ·  节选','可以进来享受你主人的快乐。');
scene(99,101,'avenue',c=>{
 c.floor(79,916);
 const son=c.actor(171,229,{pose:'bow',face:'sad',hair:true});
 const dad=c.actor(841,257,{pose:'stand',f:-1,face:'neutral'});
 const a=c.T(100,'看见'),b=c.T(100,'慈心'),d=c.T(101,'抱着'),u=c.T(101,'连连');
 son.w(.48,391,a-.21);son.p(.75,{lean:13,head:13},'tired');
 dad.p(a-.81,'reach','look',.64);dad.p(b-.79,'open','worry',.61);
 dad.w(b-.69,479,d-b+.96,{stride:97,amp:1});
 son.p(d-.82,'stand','look',.73);dad.p(d-.13,'hug','content',.78,{lean:14,head:18});
 son.p(d+.04,'hug','content',.64,{lean:9,head:0});
 c.touch(dad,1,d-.37,c.end+.41,()=>[411,249],.55);
 c.touch(son,1,d-.16,c.end+.41,()=>[458,261],.53);
 dad.yes(u+.19,2,7);
});bg(100,'prodigal');
together(99,'路加福音 15:20  ·  节选','相离还远，他父亲看见，就动了慈心，','跑去抱着他的颈项，连连与他亲嘴。');
scene(102,103,'dehooch',c=>{
 c.floor(86,917);
 const gate=doorway(c,693),t=c.T(102,'谁'),a=c.T(103,'不论');
 c.note(240,134,'谁',t-.74,honey,57);
 gate.open(a-.17);
 const p=c.actor(391,221,{appear:a-.12,pose:'stand',face:'look'});
 const q=c.child(218,164,{appear:a+.36,face:'smile'});
 p.w(a+.57,703,2.63);q.w(a+1.16,518,2.81);
 p.p(a+3.11,'give','smile');p.turn(c.tl,a+3.06,-1,.51);
 q.p(a+3.88,'wave','happy');
});together(102,'第十章  ·  第四句','谁投入你的怀抱，进入主的福乐……');
verse(104,105,'sea','启示录 22:17  ·  节选','口渴的人也当来；','愿意的，都可以白白取生命的水喝。');
scene(106,107,'prayer',c=>{
 c.floor(191,811);const p=c.actor(471,265,{pose:'face',face:'sad'});
 const a=c.T(106,'一无挂虑'),b=c.T(107,'祷告'),d=c.T(107,'告诉神');
 p.p(a-.97,'kneel','neutral',1.12);p.p(b-.73,'kneelPray','look',.89);
 c.sun(663,181,124,b-.41,1.64);
 p.p(d-.92,'kneelUp','content',1.03);
});
together(106,'腓立比书 4:6','应当一无挂虑，只要凡事借着祷告、祈求，','和感谢，将你们所要的告诉神。');
verse(108,108,'sunbeams','腓立比书 4:7','神所赐、出人意外的平安，','必在基督耶稣里保守你们的心怀意念。');

// 至善。山顶的泉水同时流到山脚，不把中间的一样美好当成源头。
words(109,110,'starry',[109,'line','在至善之中享受圆满的生活。'],[110,'big','至善']);
scene(111,112,'sierra',c=>{
 const a=c.T(111,'源头'),b=c.T(112,'金银'),u=c.T(112,'次好的');
 path(c.back,'M99 315L216 214L286 248L498 96L683 256L752 197L883 319',wood,4);
 path(c.back,'M386 174L454 158L478 174L522 154L585 170',light,4);
 c.sun(499,96,83,a-.53,.98);
 c.note(499,59,'至善',a-.52,honey,32);c.note(495,427,'次好的',u-.91,light,32);
 for(const [j,name] of ['金银','名声','友谊','快乐'].entries()){
  const x=208+195*j,at=c.T(112,name);
  trace(c,c.back,'M498 103Q501 221 '+x+' 290',b-2.41+j*.37,1.94,sky,3.8);
  c.note(x,351,name,at-.46,light,32);
 }
});bg(112,'niagara');
scene(113,114,'sunrise',c=>{
 c.floor(167,817);
 const p=c.actor(371,253,{pose:'carry',face:'look'});
 const bowl=group(p.root);p.hold(bowl,2,9,-8);
 path(bowl,'M-30 -11Q-26 19 0 12Q26 16 30 -11Z',wood,2.4,'#3d5051');
 oval(bowl,0,-11,30,5,sky,2,'#456379');
 const t=c.T(113,'什么也不缺'),u=c.T(114,'尝到');
 c.sun(688,175,128,t-.9,1.11);p.p(t-.73,'give','smile',.67);
 p.p(u-.63,{a1:27,e1:139,a2:32,e2:140,head:14},'content',.81);
 c.note(690,294,'只尝到一个开头',u-.12,light,32);
});
verse(115,116,'sunbeams','启示录 21:4','神要擦去他们一切的眼泪；不再有死亡，','也不再有悲哀、哭号、疼痛，','因为以前的事都过去了。');
scene(117,119,'dawn',c=>{
 const a=c.T(118,'现在'),b=c.T(119,'这一生以后'),u=c.T(119,'完全');
 c.floor(116,867);
 const p=c.actor(319,263,{pose:'pray',face:'neutral'});
 c.pulse(p,a-.19,18);p.p(a+.34,{head:-8},'smile');
 const start=c.note(703,242,'喜乐的开端',a+.08,light,34);
 c.off(start,b-.37,.52);c.sun(701,217,151,b-.19,1.28,.67);
 c.note(701,238,'完全的福乐',u-.83,honey,43);
 p.p(u-.67,'open','content',.91);
});bg(119,'sunrise');
together(117,'《海德堡要理问答》第五十八问  ·  大意','永生给你什么安慰？');

page(120,121,'wanderer');
scene(122,123,'philosopher',c=>{
 c.floor(104,904);
 const p=reader(c,598,258),t=c.T(122,'回头'),b=c.T(123);
 p.p(.38,{head:17},'look');p.turn(c.tl,t-.49,-1,.83);
 c.on(pear(c.back,302,282,2.23,-9),t-.06,.5);
 c.note(299,389,'十六岁',t+.27,light,30);
 p.p(b-.51,'give','sad',.72);
 c.note(289,131,'远方的饥荒',b+.46,honey,35);
});bg(123,'prodigal');
function coinPile(g,n){
 const a=group(g);
 for(let j=0;j<n;j++){
  const b=group(a,1,-7*j);
  path(b,'M-17 0V4A17 5 0 0 0 17 4V0Z',honey,1.6,'#846239');
  oval(b,0,0,17,5,honey,1.5,'#b4894a');
 }
 return a;
}
scene(124,125,'avenue',c=>{
 c.floor(81,906);
 const p=c.actor(188,237,{pose:'carry',face:'happy',extra:{aw:0}});
 const money=group(p.root);p.hold(money,2,0,-3);
 const a=c.T(124,'远方'),d=c.T(124,'耗尽'),u=c.T(125,'饥荒');
 for(let j=0;j<5;j++){
  const pile=coinPile(money,1);pile.setAttribute('transform','translate(0 '+(-7*j)+')');
  c.off(pile,d-.63+(4-j)*.28,.29);
 }
 p.w(a-1.84,595,3.79,{stride:63});p.p(d+.26,'shrug','worry',.68);
 p.p(u-.19,'hugKnees','sad',1.27);
});bg(125,'harvest');
together(124,'路加福音 15:14  ·  节选','又遇着那地方大遭饥荒，就穷苦起来。');

function sheep(g,x,y,k=1){
 const s=group(g,x,y,0,k);
 const legs=[];
 for(const j of [-30,24]){
  const hoof=group(s,j,-25);legs.push(hoof);
  path(hoof,'M0 -7V24H8M12 -7V22H18',wood,4);
 }
 path(s,'M-46 -57Q-43 -80 -20 -74Q-8 -89 10 -76Q35 -84 40 -66Q65 -60 46 -39Q46 -13 18 -20Q3 -7 -11 -20Q-36 -12 -43 -31Q-62 -47 -46 -57Z',light,2,'#d1c1a4');
 const head=group(s,50,-50,10);
 oval(head,0,0,18,23,light,2.8,'#69564b');
 path(head,'M-8 -15Q-31 -25 -26 -8L-15 -1M10 -14Q32 -18 25 -5L17 -2',wood,4);
 dot(head,7,-5,3,light);dot(head,14,10,1.6,light);
 return {s,head,legs};
}
scene(126,127,'shepherd',c=>{
 c.floor(61,954);
 for(const [x,k] of [[151,.94],[259,.82],[372,1.02]])sheep(c.back,x,420,k);
 const {s,head,legs}=sheep(c.svg,531,420,1.14);
 const a=c.T(126,'深入'),b=c.T(127,'走迷');
 c.move(s,a-.47,3.69,{x:845});
 for(const [i,h] of legs.entries())c.move(h,a-.47,.33,{rotation:i?32:-32,repeat:9,yoyo:true});
 c.move(head,b-.83,.85,{rotation:49,y:-35});
 c.note(299,195,'远离了你的扶持',a-.73,wood,32);
 c.note(784,239,'走迷了',b-.71,light,31);
});bg(127,'flock');
verse(128,128,'flock','以赛亚书 53:6  ·  上半节','我们都如羊走迷，各人偏行己路；');
scene(129,130,'balticcross',c=>{
 c.floor(91,906);sheep(c.back,256,Y,1.52);
 const a=c.T(129,'罪孽'),b=c.T(130,'我们'),d=c.T(130,'担罪');
 path(c.back,'M690 119V419M596 202H784',walnut,19);path(c.back,'M690 119V419M596 202H784',wood,9);
 const burden=group(c.svg,254,252);
 path(burden,'M-44 -4L-31 -29L16 -34L51 -9L36 31H-33Z',clay,3,'#6e372d');
 c.note(0,9,'罪',0,light,30,burden);c.on(burden,a-.37,.4);
 c.move(burden,a+.19,1.65,{x:690,y:261});
 c.note(258,154,'走迷的是我们',b-.96,light,31);
 c.note(690,69,'担罪的是他',d-.46,honey,31);
});
together(129,'以赛亚书 53:6  ·  下半节','耶和华使我们众人的罪孽都归在他身上。');
// 田埂合成心的轮廓。后面回家的两次镜头还会遇到这片田。
scene(131,133,'gleaners',c=>{});
verse(134,135,'bible','阿摩司书 8:11  ·  节选','日子将到，我必命饥荒降在地上。','人饥饿非因无饼，干渴非因无水，','乃因不听耶和华的话。');
words(136,137,'rainy',[136,'label','2018 年 1 月  ·  英国'],[[136,'孤独事务'],'line','指定大臣负责应对孤独问题'],[[137,'九百多万'],'answer','九百多万人'],[[137,'经常'],'short','经常或总是感到孤独']);
function loaf(g,x=0,y=0,k=1){
 const l=group(g,x,y,0,k);
 path(l,'M-70 0C-69 -53 -18 -63 22 -56Q67 -48 73 -10Q73 11 3 13Q-53 12 -70 0Z',honey,3,'#a46b37');
 path(l,'M-26 -52Q-42 -40 -44 -20M3 -54Q-14 -41 -16 -22M33 -47Q17 -36 15 -20',light,5);
 return l;
}
scene(138,139,'cafe',c=>{
 const p=c.actor(702,241,{pose:'stand',face:'neutral'});
 const a=c.T(139,'物质'),t=c.T(139,'心里');
 c.floor(99,896);
 const label=c.note(323,192,'2021 年  ·  日本',.06,light,34);
 c.off(label,a-.69,.42);
 path(c.back,'M129 309H582M149 309V420M559 309V420',wood,6);
 for(let i=0;i<4;i++)c.on(loaf(c.back,192+i*108,294,.67),a-.71+i*.19);
 for(let j=0;j<3;j++)c.on(pear(c.svg,229+109*j,229,1.39,-8+j*17),a+.21+j*.23);
 p.p(a+.09,'think','sad',.79,{head:18});
 const pos=c.follow(group(c.svg),()=>p.chestAt(p.st));
 c.on(path(pos,'M0 20C-45 -11 -4 -29 0 -10C6 -29 43 -11 0 20Z',clay,2.8,night),t-.89,.71);
 p.p(t-.43,'tense','worry',.81,{head:22});
});bg(139,'breakfast');
verse(140,140,'geographer','传道书 2:11  ·  上半节','后来，我察看我手所经营的一切事','和我劳碌所成的功。');
scene(141,141,'rain',c=>{
 c.floor(101,883);
 const p=c.actor(390,253,{pose:'stand',face:'look'});
 const a=c.T(141,'捕风'),t=c.T(141,'毫无益处');
 p.p(a-.64,'reach','look',.65);
 for(let j=0;j<3;j++){
  const stream=group(c.svg,127,212+j*22);
  path(stream,'M-41 3Q4 -10 54 -1T154 -1',sky,2.5);
  c.on(stream,a-1.24+j*.18,.37);c.move(stream,a-1.12+j*.21,2.24,{x:837},'none');c.off(stream,a+.77+j*.22,.5);
 }
 p.p(a+.06,'carry','look',.61,{head:16});
 p.p(t-.48,'shrug','sad',.62,{head:15});
});together(141,'传道书 2:11  ·  下半节','谁知都是虚空，都是捕风，在日光之下毫无益处。');

verse(142,143,'niagara','以赛亚书 55:1  ·  节选','你们一切干渴的都当就近水来；','没有银钱的也可以来。');
verse(144,144,'money','以赛亚书 55:2  ·  节选','你们为何花钱买那不足为食物的，','用劳碌得来的买那不使人饱足的呢？');
scene(145,145,'brioche',c=>{
 const t=c.T(145,'生命的粮'),a=c.T(145,'不饿'),b=c.T(145,'信我');
 path(c.back,'M170 345H833M209 345V421M794 345V421',wood,6);
 const bread=loaf(c.svg,399,320,1.77);
 c.on(bread,t-.83,.71);c.sun(420,235,142,a-.75,1.06);
 const cup=group(c.svg,692,342);
 path(cup,'M-54 -131H54L38 0H-38Z',sky,3,'#273741');
 path(cup,'M-48 -93Q-18 -104 0 -94T48 -93L35 -4H-35Z',sky,2,'#47849d');
 oval(cup,0,-131,54,9,light,2.6);
 c.on(cup,b-.43,.68);
});together(145,'约翰福音 6:35  ·  节选','我就是生命的粮。到我这里来的，必定不饿；','信我的，永远不渴。');
words(146,146,'v_youth',[146,'label','第十章  ·  最后一句'],[146,'big','我年轻时']);
verse(147,149,'bible','传道书 12:1','你趁着年幼，衰败的日子尚未来到，','就是你所说，我毫无喜乐的那些日子未曾临近以先，','当记念造你的主。');
scene(150,151,'gleaners',c=>{
 c.floor(114,875);
 const t=c.T(151,'可是'),u=c.T(151,'记念');
 const a=c.actor(303,218,{hair:true,face:'sad',pose:'bow'});
 pear(c.back,422,372,1.64,-17);
 const b=reader(c,674,218,{hair:true,appear:t-.58});
 c.note(300,119,'十六岁',.23,light,33);
 c.note(673,119,'同样是十六岁',t+.21,honey,33);
 a.p(t-.59,'hugKnees','sad',.89);
 b.p(u-.87,'give','content',.86,{head:-12});c.sun(803,193,124,u-.95,1.19);
});bg(151,'sunrise');
together(150,'传道书 12:1  ·  节选','当记念造你的主。');
scene(152,152,'prodigal',c=>{
 c.floor(103,927);
 path(c.back,'M110 369H302L278 415H139Z',wood,4,walnut);pear(c.back,184,359,.93,34);
 const p=c.actor(394,236,{pose:'hugKnees',face:'tired'});
 const a=c.T(152,'醒悟'),b=c.T(152,'起来'),u=c.T(152,'到我父');
 p.p(a-.27,{head:-29},'look',.56);p.p(b-.98,'stand','neutral',.92);
 c.sun(810,156,118,a+.15,1.17);p.w(u-.42,636,1.83);
});
together(152,'路加福音 15:18  ·  节选','我要起来，到我父亲那里去。');

// 米兰的花园用树下的一卷书来指代，不为历史人物塑像。
function garden(c,x,y,at){
 const trunk=group(c.back,x,y);
 path(trunk,'M-103 0Q-60 -146 -121 -221Q-70 -190 -66 -161L-53 -270Q-37 -203 -39 -148Q-8 -193 66 -209Q-47 -151 -24 0Z',wood,3,'#624635');
 for(const [i,[cx,cy,sz]] of [[-138,-197,42],[-124,-242,49],[-73,-270,63],[9,-237,55],[78,-224,54],[106,-179,43]].entries()){
  const canopy=oval(trunk,cx,cy,sz*1.15,sz,leaf,2.3,i%2?'#385345':'#425c46');
  c.move(canopy,at+.26*i,1.92,{x:6*(i%2?1:-1),repeat:3,yoyo:true});
 }
 c.on(trunk,at,.84);return trunk;
}
scene(153,154,'avenue',c=>{
 c.floor(117,887);
 const a=c.T(153,'卷八'),b=c.T(154,'米兰'),u=c.T(154,'归向神');
 garden(c,353,419,a-.64);
 const scroll=group(c.back,578,368,-8);
 path(scroll,'M-101 -24Q-12 -45 12 -9Q46 -57 127 -43L127 29Q41 15 11 37Q-12 13 -101 36Z',wood,3,'#d7bc84');
 path(scroll,'M12 -9L11 37M-78 -9L-23 -10M-78 6L-23 5M36 -16L106 -28M36 -1L106 -13',walnut,2);
 c.on(scroll,b-.48);
 c.note(718,148,'米兰  ·  三十一岁',b-.41,honey,33);c.sun(604,286,135,u-.94,1.3);
});bg(154,'sunbeams');
together(153,'卷八  ·  花园里的回转','他的醒悟来得很晚。');
scene(155,155,'wanderer',c=>{
 const a=c.T(155,'三十一岁'),u=c.T(155,'十五年');
 c.note(155,157,'十六岁',.14,light,30);c.note(825,157,'三十一岁',a-.36,honey,30);
 path(c.back,'M114 277Q197 188 361 237T620 258Q761 198 878 281',wood,2);
 for(let j=0;j<15;j++){
  const x=149+50*j,y=254-30*Math.cos(j*.5)+(j%2)*11;
  const boot=group(c.svg,x,y,j<7?12:-7);
  path(boot,'M-17 -7Q0 -11 13 -6Q23 1 12 8Q1 11 -17 7Z',honey,1,honey);
  c.on(boot,.42+j*(u-.48)/14,.18);
 }
 c.note(498,396,'十五年',u-.49,honey,44);
});
function fieldCracks(g){
 const a=group(g,247,329);
 path(a,'M-167 58L-91 -65L60 -73L168 58Z',wood,3,'#574333');
 path(a,'M-72 58L-23 4L-48 -23L-19 -69M-23 4L35 -17L49 3L82 -37M54 58L69 40L40 20L49 3',wood,2.6);
 return a;
}
scene(156,157,'gleaners',c=>{
 c.floor(64,932);
 fieldCracks(c.back);
 const gate=doorway(c,713);
 gsap.set(gate.g,{opacity:.17});
 const t=c.T(156,'结局'),a=c.T(157,'写下'),u=c.T(157,'父亲的家');
 c.note(247,169,'饥馑的区域',.36,light,33);
 c.move(gate.g,t-.78,.96,{opacity:1});gate.open(a-.22);
 c.on(loaf(c.svg,716,332,1.21),u-.73,.74);
});bg(157,'grace');

words(158,158,'bible',[158,'label','卷二第十章  ·  五句原文'],[[158,'读完了'],'main','读完这一章的三句话']);
scene(159,160,'melencolia',c=>{
 c.floor(81,912);knot(c.back,244,282,.86);
 const p=c.actor(497,244,{pose:'think',face:'worry',f:-1});
 const a=c.T(160,'看清了'),b=c.T(160,'承认了'),t=c.T(160,'转身');
 p.p(a-.42,'reach','look',.73);p.p(b-.17,'bow','sad',.74);
 p.p(t-1.43,'stand','neutral',.73);p.turn(c.tl,t-.9,1,.65);
 c.sun(806,149,113,t-1.22,1.26);
 p.p(t-.25,'pray','content',.91,{head:-14});
});bg(160,'sunbeams');
together(159,'第一句','罪是一个人解不开的结。');
scene(161,162,'prayer',c=>{
 c.floor(132,828);const p=c.actor(318,243,{pose:'kneelPray',face:'neutral'});
 const t=c.T(161,'神自己'),u=c.T(162,'安宁');
 rosette(c,c.back,687,225,t-.97);
 c.sun(688,228,154,t-.71,1.6);
 p.p(t-.72,'kneelUp','look',.91);
 p.p(u-1.71,'kneelPray','content',1.25,{head:-7});
});bg(162,'dawn');
together(161,'第二句','人真正需要的是神自己。');
scene(163,164,'gleaners',c=>{
 c.floor(83,921);const a=c.T(163,'成了'),t=c.T(164,'生命的粮');
 const field=fieldCracks(c.back);
 const gate=doorway(c,738);c.on(gate.g,a-.17);
 c.note(230,171,'我成了一片荒地',a-.57,light,30);
 gate.open(t-1.19);c.move(field,t-.64,.69,{opacity:.48});
 c.on(loaf(c.svg,742,325,1.42),t-.4,.59);
});bg(164,'brioche');
together(163,'第三句','生命的粮就在父亲的家里。');
question(165,166,'philosopher',[166,'我心里有没有哪一块地方，'],[[166,'还是'],'还是饥馑的区域？'],[[166,'我在用'],'我在用什么来填它？']);
scene(167,169,'letter',c=>{
 c.floor(81,916);
 const p=reader(c,242,245);
 const a=c.T(167,'最后一讲'),b=c.T(168,'十章'),u=c.T(168,'十六岁'),t=c.T(169,'拜拜');
 c.note(666,92,'下一讲  ·  卷二总结',a-.54,honey,35);
 const row=group(c.back);
 for(let i=0;i<10;i++){
  const x=449+47*i;
  const spine=group(row,x,242);
  panel(spine,-21,-82,42,164,wood,i%2?'#344342':'#624638',5,2);
  path(spine,'M-19 -58H19M-19 57H19',wood,2);
  c.note(1,10,'一二三四五六七八九十'[i],.02,light,28,spine);
  c.on(spine,b-1.18+i*.24,.28);
 }
 p.p(a-.11,'give','look',.72);trace(c,c.back,'M417 344H905',b+.86,1.5,honey,3);
 c.note(654,413,'十六岁那年告诉了我们什么？',u-.94,light,29);
 p.p(t-1.41,'wave','smile',.69,{a2:39,e2:59});p.waveHand(c.tl,t-.89,1.35,.86);
 p.say(t-.24,.52);
});bg(168,'bible');
