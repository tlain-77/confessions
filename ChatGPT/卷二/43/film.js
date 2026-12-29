// 卷二 · 第八章。书页按正文落字，讲解和人物的动作跟着口播走。
const honey='#f2ce85',jade='#9dc8b5',clay='#d98970',night='#222731',walnut='#684734';
const page=(a,b,art)=>book(a,b,art,'卷二 · 第八章',bookText.slice(a,b+1).join(''));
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
// 果皮上的两点褐斑和卷向右的叶子，承接第七章片尾。
function pear(parent,x=0,y=0,k=1,r=0){
 const g=group(parent,x,y,r,k);
 path(g,'M-1 -17Q-4 -27 4 -35',wood,2.4);
 path(g,'M0 -26Q5 -42 21 -33Q12 -21 0 -26Z',leaf,1.6,'#47694b');
 path(g,'M1 -20C-8 -22 -8 -11 -14 -3C-26 11 -13 22 0 20C18 23 24 6 13 -4C6 -13 10 -19 1 -20Z',honey,1.9,'#93823f');
 path(g,'M-8 -5Q-16 3 -10 9',light,1.7);
 dot(g,9,8,1.8,walnut);dot(g,4,12,1.3,walnut);
 return g;
}

// 梨梗落在同一根枝杈上。树枝不跟果实一起移动。
function bough(c,x=660,y=232) {
 const g=group(c.back,x,y);
 path(g,'M3 -43Q82 -111 259 -119M88 -87Q100 -143 166 -139Q141 -91 88 -87Z',wood,5);
 path(g,'M90 -89L148 -129M155 -105Q181 -68 230 -78Q205 -110 155 -105Z',leaf,2.5);
 return pear(c.back,x,y,1.42,-4);
}
function chair(g,x,h=242,dir=1,col=wood){
 const seat=Y-.225*h;
 const a=group(g,x,seat);
 path(a,'M-28 -86V0H47V'+(Y-seat)+'M-28 0V'+(Y-seat)+'M-24 -67H-12M-28 3H47',col,5);
 a.setAttribute('transform','translate('+x+' '+seat+') scale('+dir+' 1)');
 return a;
}
function bag(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 path(a,'M-24 -78V-98Q-24 -107 -16 -107H16Q24 -107 24 -98V-78',wood,6);
 panel(a,-67,-85,134,85,wood,'#523827',12,3.2);
 path(a,'M-66 -64H66M-51 -82V-7M51 -82V-7',wood,2.4);
 for(const i of [-47,47])panel(a,i-6,-72,12,15,honey,walnut,1,1.9);
 path(a,'M-7 -56H7V-45H19V-31H7V-19H-7V-31H-19V-45H-7Z',jade,1.9,jade);
 return a;
}

// 前一讲最后的一只出诊箱。被治好和没有生病的两个人在同一处致谢。
scene(0,1,'bible',c=>{
 c.floor(129,850);
 const p=reader(c,311,272,{face:'smile'});
 p.p(.17,'give','smile');p.say(.76,.81);p.p(1.71,'carry','neutral',.81,{head:16});
 const t=c.T(1,'第七章'),a=c.T(1,'抬起头');
 c.note(679,206,'第七章',t-.65,light,33);
 c.sun(680,169,129,a-.26);p.p(a-.54,{head:-15},'content',.92);
 c.note(679,288,'感谢神',a+.35,honey,42);
});
scene(2,3,'hands',c=>{
 c.floor(126,878);
 const p=c.actor(311,240,{pose:'kneel1',face:'tired'});
 const q=c.actor(698,240,{pose:'relax',f:-1,c:sky,appear:c.T(2,'拦住')-.86});
 const a=c.T(3),b=c.T(3,'同一位');
 p.p(a-.94,'stand','look',1.11);
 c.on(bag(c.back,500,Y,1.19),b-.94,.61);
 p.p(b-.51,'bow','content',.93);q.p(b-.17,'bow','content',.83);
});bg(3,'doctor');
together(2,'第七章  ·  回顾','赦免犯过的罪，拦住我去犯罪。');
scene(4,6,'pears',c=>{
 bough(c);
 const t=c.T(4,'回到'),a=c.T(5,'第四章'),b=c.T(6);
 c.note(310,94,'第八章',.06,honey,38);
 c.note(310,166,'又回到树下',t-.53,light,30);
 c.note(310,260,'第四章  ·  偷梨的经过',a-.49,jade,28);
 c.note(310,337,'第五、六章  ·  为什么？',b-.49,light,28);
 trace(c,c.back,'M503 243Q561 217 607 229',a-.5,1.09);
 trace(c,c.back,'M498 323Q579 329 628 271',b-.25,1.06);
});bg(5,'avenue');
// 放大镜停在脚印上。独行的那一双脚在树下折返。
function footprint(g,x,y,k,r,col){
 const f=group(g,x,y,r,k);
 path(f,'M-17 8Q-25 -2 -17 -8Q-13 -11 1 -8L1 8Z M7 -7Q19 -9 20 2Q19 9 7 8Z',col,1.5,col);
 return f;
}
scene(7,9,'starry',c=>{
 const a=c.T(7,'一遍又一遍'),b=c.T(8,'新发现'),d=c.T(9,'只有他'),e=c.T(9,'绝不会');
 bough(c,645,207);
 const marks=group(c.back);
 for(let j=0;j<7;j++){
   const other=footprint(marks,175+68*j,177+j*6+j%2*26,1.06,4,sky);
   c.on(other,a-.6+j*.19,.24);
   c.on(footprint(marks,208+67*j,300-j*5+j%2*28,1,-7,wood),a+.28+j*.17,.31);
   c.on(footprint(c.back,173+66*j,236+j%2*28,1.1,0,honey),a+.5+j*.21,.25);
 }
 const lens=group(c.svg,209,232);
 oval(lens,0,0,74,74,honey,6,'rgba(188,227,237,.08)');
 path(lens,'M52 53L108 109',wood,15);path(lens,'M-48 -24Q-38 -48 -9 -53',light,3);
 c.on(lens,.09);c.move(lens,a-.35,b-a+.58,{x:498,y:248});c.off(lens,b+.54);
 c.off(marks,d-.83,.76);
 for(let j=0;j<5;j++)c.on(footprint(c.back,611-63*j,304+16*j+15*(j%2),1,156+j*3,honey),e-.56+j*.21,.28);
 c.note(247,135,'只剩他一个人',d-.27,honey,29);
});bg(9,'pears');
words(10,10,'bible',[10,'label','忏悔录  ·  卷二'],[10,'main','通读第八章']);
page(11,12,'pears');page(13,13,'vanitas');page(14,15,'avenue');page(16,16,'tavern');
page(17,18,'melencolia');page(19,20,'sunbeams');page(21,22,'pears');page(23,23,'sunset');page(24,25,'starry');

words(26,27,'vanitas',[26,'label','第一、二句  ·  叹息'],[27,'line','偷窃得到了什么？'],[[27,'什么也'],'answer','什么也没有。']);
scene(28,28,'avenue',c=>{
 c.floor(80,880);bough(c);
 const a=c.T(28,'一个人'),b=c.T(28,'我喜欢');
 const p=c.actor(489,233,{hair:true,pose:'think',face:'look'});
 p.p(a-.5,'stand','neutral',.74);
 const q=c.actor(301,212,{c:sky,appear:b-.97});
 const r=c.actor(151,219,{c:wood,hair:true,appear:b-.61});
 q.p(b-.52,'pointUp','grin');r.p(b+.04,'give','smile');p.p(b+.41,'reach','grin',.85);
});
together(28,'第三、四句  ·  发现','我喜欢和伙伴们一起干。');
scene(29,29,'prayer',c=>{
 c.floor(222,780);
 const p=c.actor(450,270,{pose:'think',face:'worry'});
 const b=c.T(29,'怎么回事'),a=c.T(29,'照亮');
 p.p(b-1.26,'kneelPray','sad',1.08);
 c.sun(658,170,130,a-1.04,1.31);p.p(a-.82,'kneelPray','look',.82,{head:-19});
});
together(29,'第五至七句  ·  祷告','谁能指点我？');
words(30,31,'philosopher',[30,'label','最后两句  ·  推理'],[[30,'推理'],'line','假如我欢喜所偷的果子……'],[31,'call','我们一句一句来看。']);

page(32,33,'pears');
verse(34,35,'bible','罗马书 6:21','你们现今所看为羞耻的事，','当日有什么果子呢？','那些事的结局就是死。');
// 用书和笔表示写作的年代。此后脸红的都是当下回忆自己过失的普通读者。
scene(36,37,'letter',c=>{
 const a=c.T(36,'写这本书'),b=c.T(37),d=c.T(37,'还会红');
 const g=group(c.back,498,242);
 for(const side of [-1,1]){
  const p=group(g);p.setAttribute('transform','scale('+side+' 1)');
  path(p,'M0 -93Q74 -114 181 -91V109Q90 86 0 107Z',wood,3,'#473626');
  path(p,'M5 -87Q78 -107 170 -87V96Q89 76 5 97Z',honey,1.4,'#ead6aa');
  for(let k=0;k<6;k++)path(p,'M21 '+(-64+23*k)+'q61 -9 130 0',walnut,1.8);
 }
 const f=group(g,60,58);
 path(f,'M0 0Q7 -90 104 -138Q114 -55 12 -22L6 -24Z',jade,2.6,'#44675e');
 path(f,'M0 0Q24 -58 92 -119M48 -69L47 -91M29 -40L59 -56',light,2.2);
 c.move(f,a-.53,1.74,{x:137,y:60});
 c.note(500,419,'四十多岁  ·  写《忏悔录》',a-.12,light,31);
 c.move(g,b-.65,.85,{x:315,scale:.85});
 const fruit=pear(c.back,722,238,2.91,-14);c.on(fruit,b-.11);
 c.note(729,345,'三十年前',b+.24,light,28);
 trace(c,c.back,'M165 359Q290 372 456 357',d-.66,.67,clay,6);
});bg(37,'pears');
words(38,39,'geographer',[38,'label','达尔文  ·  《人和动物的表情》大意'],[39,'line','脸红是人类所有表情里'],[[39,'最特别'],'answer','最特别、也最属于人的一种。']);
scene(40,41,'philosopher',c=>{
 const t=c.T(40,'唯一'),u=c.T(41,'需要');
 c.note(500,107,'马克·吐温',.03,honey,31);
 c.note(500,189,'人是唯一一种',t-.82,light,39);
 const can=c.note(385,279,'会',t-.47,jade,49);
 c.note(546,279,'脸红的动物。',t-.39,light,40);
 c.off(can,u-.58,.34);
 c.note(359,279,'需要',u-.21,clay,49);
 trace(c,c.back,'M306 301Q354 310 412 302',u+.09,.58,clay,3);
});
scene(42,42,'angelus',c=>{
 c.floor(213,786);const p=c.actor(492,279,{pose:'stand',face:'neutral'});
 p.p(.1,'tense','worry',.78,{head:15});p.blush(c.tl,.13,.52);
 const a=c.T(42,'良心');c.pulse(p,a-.63,19);
 p.p(a-.46,'pray','content',.83);
});
together(42,'面红耳赤','良心还活着。');
verse(43,44,'bible','耶利米书 6:15  ·  节选','他们行这可憎的事知道惭愧吗？','不然，他们毫不惭愧，','也不知羞耻。');
scene(45,45,'vanitas',c=>{
 c.floor(152,853);
 const t=c.T(45,'会脸红'),u=c.T(45,'而是');
 const p=c.actor(321,274,{face:'neutral',pose:'stand'});
 const q=c.actor(672,274,{f:-1,pose:'stand',appear:u-.56});
 p.blush(c.tl,t-.57,.48);p.p(t-.54,'bow','worry',.73);
 c.on(pear(c.back,500,274,1.89,-12),.17);
 q.p(u+.24,'cross','neutral',.86,{head:-6});
 c.note(319,96,'会脸红',t-.49,clay,31);
 c.note(681,96,'不再脸红',u+.08,light,31);
});

function dish(g,x,y,k=1){
 const b=group(g,x,y,0,k);
 path(b,'M-94 0Q-83 56 -34 60L-31 68H31L34 60Q83 56 94 0Z',sky,3,'#435766');
 oval(b,0,0,94,14,sky,3,night);
 path(b,'M-76 26Q0 47 76 26',sky,2);
 return b;
}
// 梨和果实。相同的盘子在第二遍落空，接下去还能看见它。
scene(46,47,'pears',c=>{
 const t=c.T(47,'果子'),u=c.T(47,'问的是'),v=c.T(47,'结果');
 c.on(dish(c.back,302,268,1.32),.05);
 c.on(pear(c.back,302,226,2.34,-13),t-.98,.64);
 c.note(302,115,'偷的果子',t-.76,honey,33);
 c.on(dish(c.back,702,268,1.32),u-.41);
 c.note(702,115,'结的果实',u-.14,honey,33);
 c.note(702,231,'？',v-.68,light,67);
});
scene(48,49,'harvest',c=>{
 const g=group(c.back,709,275);
 path(g,'M99 -9Q139 -20 129 -36Q119 -45 117 -35Q118 -24 143 -28',wood,3.5);
 path(g,'M-83 -24Q-37 -88 80 -50Q120 -41 94 29L89 76H69L57 36H-26L-43 76H-63L-65 29Q-85 24 -83 -24Z',wood,3,'#965f52');
 const head=group(g,-73,-6);
 oval(head,0,0,55,44,wood,3,'#965f52');
 path(head,'M-3 -42Q16 -82 22 -60L13 -28Z',wood,3,'#854d41');
 oval(head,-51,14,20,13,wood,2.5,'#c57c69');
 dot(head,-57,14,2.45,night);dot(head,-46,14,2.45,night);dot(head,-17,-9,4,night);
 const a=c.T(48,'尝了'),b=c.T(48,'喂'),d=c.T(49);
 const tray=dish(c.back,263,223,1.23);
 const fruits=[-66,-22,24,66].map((dx,j)=>pear(c.back,263+dx,203-11*(j%2),1.1,-10+j*6));
 c.off(fruits[0],a-.44);
 for(let j=1;j<4;j++)c.move(fruits[j],b-1.24+.23*j,.87,{x:446+31*j,y:340-12*(j%2),rotation:43-j*25},'power2.in');
 path(c.svg,'M436 339H589L567 384H454Z',wood,3,walnut);
 c.move(head,b-.34,.86,{x:-99,y:43,rotation:-20});
 for(const k of [g,...fruits.slice(1),c.svg.lastChild])c.off(k,d-.25,.66);
 c.move(tray,d-.09,.84,{x:500,y:267});
 c.note(500,149,'结出了什么？',d+.27,honey,38);
});bg(49,'vanitas');
page(50,50,'vanitas');
scene(51,52,'starry',c=>{
 c.floor(121,819);
 const p=c.actor(289,254,{pose:'stand',face:'grin'});
 dish(c.back,657,309,1.18);const a=c.T(51,'一个晚上'),b=c.T(52,'三十年'),d=c.T(52,'脸红');
 const moon=group(c.back,656,133);
 path(moon,'M-16 -42A45 45 0 1 0 43 10Q-11 23 -16 -42Z',honey,2,honey);
 c.on(moon,a-.89);p.p(a-.48,'pointUp','happy',.71);
 c.off(moon,b-.69,.56);p.p(b-.3,'stand','worry',.92,{head:13});
 c.note(657,178,'三十年以后',b-.5,light,36);
 p.blush(c.tl,d-.54,.52);p.p(d-.29,'bow','sad',.75);
});bg(52,'dawn');
scene(53,54,'brioche',c=>{
 const ring=group(c.back,500,238);
 const a=c.T(53,'善的缺失'),t=c.T(54,'虚无');
 path(ring,'M-127 0a127 127 0 1 0 254 0a127 127 0 1 0 -254 0M-52 0a52 52 0 1 1 104 0a52 52 0 1 1 -104 0',honey,3,'#645135');
 oval(ring,0,0,107,107,wood,2);
 const center=dot(ring,0,0,52,'#645135');
 c.on(ring,.23,.52);c.off(center,a-.46,.83);
 c.note(500,61,'善的缺失',a-.09,honey,32);
 trace(c,c.back,'M696 183Q607 187 521 229',a+.27,.83,light);
 c.note(763,191,'窟窿',a+.34,light,28);
 c.note(500,434,'偷窃本身就是虚无',t-1.56,light,30);
});
scene(55,55,'vanitas',c=>{
 c.floor(191,795);
 const p=c.actor(430,287,{pose:'tense',face:'look'});
 const a=c.T(55,'拼命'),b=c.T(55,'抓到'),v=c.T(55,'空的');
 const s=c.sun(535,224,68,.01,.55,.57);
 p.p(a-.43,'give','frown',.53);p.p(a+.22,'reach','frown',.41);
 c.off(s,b-.13,.28);p.p(b-.06,'carry','look',.6,{head:24});
 c.note(669,263,'空的',v-.44,light,31);
 p.p(v-.45,'shrug','sad',.58,{head:19});
});
verse(56,56,'sea','诗篇 4:2  ·  节选','你们喜爱虚妄，寻找虚假，','要到几时呢？');
verse(57,57,'vanitas','传道书 1:2  ·  节选','虚空的虚空，虚空的虚空，','凡事都是虚空。');
scene(58,60,'money',c=>{
 const a=c.T(59),b=c.T(59,'付出'),d=c.T(59,'还得到了'),t=c.T(60);
 const p=c.actor(290,254,{pose:'think',face:'worry'});
 c.floor(99,881);
 for(const [x,at] of [[556,a-.57],[798,t-.61]]){
  c.on(dish(c.back,x,303,.87),at-.24);
  const cash=group(c.back,x,174);
  dot(cash,0,0,28,honey);panel(cash,-7,-7,14,14,walnut,night,1);
  c.on(cash,at);c.move(cash,(x===556?b:t+.84)-.27,.77,{y:80,opacity:0});
 }
 p.p(a-.17,'give','look');c.on(pear(c.back,556,270,1.71,-14),d-.47);
 p.yes(d+.41);c.note(559,188,'得到果子',d+.07,jade,28);
 p.p(t-.32,'point','neutral',.78);c.note(798,188,'一无所得',t+.98,clay,28);
 p.p(c.T(60,'可怜')-.9,'bow','sad',.84);
});bg(60,'vanitas');
page(61,62,'avenue');

// 实验。一个人和朋友在场两种情况下，电脑的位置和游戏画面都相同。
words(63,64,'geographer',[63,'line','我单独一人绝不会干这勾当。'],[64,'label','2005  ·  天普大学'],[[64,'心理学家'],'short','加德纳、斯坦伯格的实验']);
function monitor(g,x,y,k){
 const screen=group(g,x,y,0,k);
 panel(screen,-270,-135,540,270,sky,night,14,4);
 path(screen,'M-12 135V156H-80V162H80V156H12V135Z',sky,3,'#334a56');
 path(screen,'M-251 -52H35V-117M149 -117V-52H251M-251 52H35V117M149 117V52H251',light,2.9);
 for(const x of [-242,-186,-130,-74,-18,168,224])path(screen,'M'+x+' 0h22',honey,2.6);
 for(const y of [-116,-76,62,102])path(screen,'M91 '+y+'v15',honey,2.3);
 path(screen,'M17 3V50',light,5);
 panel(screen,-60,-119,82,44,wood,ink,10);
 for(const [x,v] of [[-44,'#823f40'],[-19,'#675434'],[6,'#477469']])dot(screen,x,-97,9,v);
 return screen;
}
function autoBody(g,x,y,color,r=0){
 const a=group(g,x,y,r);
 panel(a,-31,-15,62,30,color,'#394254',8,3);
 path(a,'M-18 -12H12L19 -6V6L12 12H-18L-22 7V-7Z M10 -12V12 M-14 -12V12',color,1.8);
 for(const y of [-9,9])dot(a,28,y,2.8,light);
 return a;
}
scene(65,67,'station',c=>{
 const g=monitor(c.back,500,227,1.22);
 const a=c.T(65,'模拟'),b=c.T(66,'黄灯'),d=c.T(66,'停下来'),u=c.T(67),t=c.T(67,'撞车');
 const car=autoBody(g,-202,26,jade);
 c.move(car,a-.63,d-a+1,{x:-20},'power1.out');
 c.on(dot(g,-19,-97,11,honey),b-.16,.19);c.sun(477,108,69,b-.14,.36,.41);
 const left=c.note(500,30,'黄灯亮了',b-.41,honey,27);
 c.off(left,u-.38);
 c.move(car,u-.16,1.25,{x:94},'power1.in');
 const points=c.note(503,30,'得分',c.T(67,'得分')-.22,jade,30);
 const risk=autoBody(g,122,-92,clay,90);c.on(risk,u+.91,.29);
 c.move(risk,t-1.15,1.05,{y:-21},'power2.out');c.off(points,t-.68);
 c.note(500,30,'也可能撞车',t-.4,clay,29);
 trace(c,c.svg,'M643 193l9 -12m5 20l17 -3m-24 13l11 7',t-.15,.33,clay,3.5);
});bg(66,'rain');
function gameRoom(c,h){
 c.floor(76,953);chair(c.back,506,h);
 const y=Y-h*.49;
 path(c.back,'M582 '+(y+15)+'H879M603 '+(y+15)+'V420M853 '+(y+15)+'V420',wood,5);
 const board=monitor(c.back,749,y-64,.47);
 const car=autoBody(board,-156,26,jade);
 dot(board,-19,-97,11,honey);
 panel(c.back,555,y+5,82,8,wood,night,3);
 const p=c.actor(506,h,{pose:'sit',face:'neutral',extra:{lean:7,head:-4}});
 c.touch(p,1,.1,c.end+.6,()=>[565,y+5],.43);
 return [p,car];
}
scene(68,69,'games',c=>{
 const [p,car]=gameRoom(c,227);
 const a=c.T(68,'一个人'),b=c.T(69,'两个'),t=c.T(69,'明显');
 c.move(car,a-.61,2.03,{x:-20});
 const q=c.actor(325,215,{pose:'stand',face:'look',hair:true,c:sky,appear:b-.71});
 const r=c.actor(180,227,{face:'smile',c:wood,appear:b-.34});
 q.p(b+.38,'think','look',.82,{lean:10});r.p(b+.73,'point','smile');
 p.p(b+.57,{lean:14,head:-8},'grin',.54);
 c.move(car,t-.94,1.16,{x:171},'power1.in');q.p(t-.68,'give','wow');r.yes(t-.17,2);
});bg(69,'cafe');
together(68,'模拟驾驶  ·  青少年','同龄人在场时，冒险行为增多。');
scene(70,70,'games',c=>{
 const [p,car]=gameRoom(c,265);
 const t=c.T(70,'朋友');
 const q=c.actor(317,261,{appear:t-.44,pose:'stand',face:'look',c:sky});
 c.actor(145,248,{appear:t-.22,pose:'cross',c:wood});
 q.p(t+.31,'think','neutral',.7);p.yes(t+.36);
 c.move(car,.27,2.87,{x:-20},'power1.out');
});
together(70,'模拟驾驶  ·  成年人','同伴在场，变化较小。');
words(71,72,'doctor',[71,'label','后续研究  ·  脑部扫描'],[[71,'有同伴'],'line','知道同伴在看'],[72,'answer','与奖赏有关的脑区更活跃']);
scene(73,74,'v_youth',c=>{
 c.floor(77,886);bough(c);
 const p=c.actor(422,238,{face:'look',pose:'think',hair:true});
 const a=c.T(73,'观察'),t=c.T(74),b=c.T(74,'一群人');
 p.p(a-.55,'stand','neutral',.9,{head:-11});
 p.turn(c.tl,t-.22,-1,.51);
 const q=c.actor(206,225,{c:sky,pose:'point',face:'smile',appear:b-.67});
 const v=c.actor(331,209,{c:wood,face:'grin',hair:true,appear:b-.38});
 q.say(b-.43,.54);v.p(b-.2,'pointUp','grin');
 p.w(b-.18,555,1.2);p.p(b+.39,'reach','look',.5);
 c.touch(p,1,b+.56,c.end+.65,()=>[640,235],.43);
});bg(74,'pears');
together(73,'回望梨树下','一个人，我不会。一群人，我就去了。');

scene(75,75,'fankuan',c=>{
 const a=c.T(75,'近朱'),b=c.T(75,'近墨');
 for(const [x,t,col] of [[321,a,'#aa4431'],[681,b,'#21232c']]){
  const g=group(c.back,x,306);
  oval(g,0,0,109,34,wood,3,col);
  const brush=group(g,0,-78);
  path(brush,'M-7 -160V-56H7V-160Z',wood,3,walnut);
  path(brush,'M-10 -51Q-27 -21 2 0Q-1 -13 9 -24L9 -51Z',light,2,light);
  c.move(brush,t-.54,.5,{y:4});
  c.on(path(brush,'M-14 -27Q-11 -8 2 0Q-1 -13 9 -24L9 -29Z',col,1.6,col),t-.14,.18);
  c.move(brush,t+.05,.6,{y:-41});
 }
});
together(75,'傅玄《太子少傅箴》','近朱者赤，近墨者黑。');
scene(76,76,'letter',c=>{
 c.note(500,115,'我单独一人绝不会干这勾当。',.1,light,34);
 const t=c.T(76,'据我回忆');
 trace(c,c.back,'M258 193L272 165L285 193M274 168Q305 248 397 240',t-.78,.85,wood,3.1);
 c.note(500,298,'据我回忆',t-.29,honey,44);
 c.note(500,373,'我当时的心情是如此。',t+.36,light,32);
});
scene(77,78,'philosopher',c=>{
 c.floor(150,828);const p=reader(c,291);
 const a=c.T(77,'三十年'),u=c.T(77,'记忆'),t=c.T(78,'诚实');
 const b=c.on(bough(c),a-.65);
 c.move(b,u-.28,.99,{opacity:.21});
 p.p(u-.56,{head:0,a1:29,e1:125},'worry');p.p(t-.68,'carry','neutral',.74,{head:18});
 c.note(636,323,'据我回忆',t-.76,honey,34);
 p.yes(t+.16);
});
verse(79,79,'bible','箴言 1:10','我儿，恶人若引诱你，','你不可随从。');
scene(80,81,'avenue',c=>{
 c.floor(76,937);
 const p=c.actor(405,210,{pose:'stand',hair:true,face:'neutral'});
 const a=c.T(80,'青年人'),b=c.T(80,'招呼'),d=c.T(81);
 const q=c.actor(670,219,{c:sky,face:'smile',f:-1,appear:a-.62});
 const r=c.actor(818,231,{c:wood,face:'neutral',f:-1,appear:a-.38});
 q.p(b-.61,'wave','grin');q.waveHand(c.tl,b-.24,.95,.8);q.say(b,.83);
 r.p(b+.08,'point','grin',.51);p.p(b+.29,'tense','look');
 const f=c.actor(219,267,{pose:'stand',face:'worry',appear:d-.54});
 p.turn(c.tl,d+.17,-1,.53);f.p(d+.36,'give','worry',.71);
 q.fade(c.tl,d+.68,0,.97);r.fade(c.tl,d+.75,0,.97);
 f.say(c.T(81,'父亲'),1.38,'worry');p.w(d+2.06,336,1.18);p.yes(d+3.49);
});bg(81,'angelus');
together(80,'箴言 1:15  ·  节选','我儿，不要与他们同行一道，','禁止你脚走他们的路。');

page(82,82,'tavern');page(83,84,'vanitas');
scene(85,87,'letter',c=>{
 const t=c.T(85,'前几章'),d=c.T(86,'不完全'),b=c.T(87);
 c.note(500,90,'前几章',.11,wood,30);
 c.note(368,164,'我爱的',t-.54,light,37);
 const only=c.note(460,164,'只',t-.54,honey,37);
 c.note(612,164,'是偷窃本身。',t-.54,light,37);
 trace(c,c.back,'M441 171L480 142',d-.52,.45,clay,3);
 c.move(only,d+.25,.61,{opacity:.26});
 c.note(500,255,'到了第八章',d+.2,wood,30);
 c.note(500,337,'我还爱和伙伴一起干坏事的感觉。',b-.56,honey,36);
});
words(88,88,'vanitas',[88,'label','为什么又说是正确的？'],[[88,'也对'],'line','狼狈为奸，也不过是虚无。']);
// 路易斯《内圈》。全幅插画从圆桌外面的一双手开始。
scene(89,92,'tavern',c=>{});
scene(93,93,'pears',c=>{
 c.floor(168,838);
 const p=c.actor(258,212,{face:'look',pose:'stand'});
 const q=c.actor(653,220,{c:wood,pose:'cross',f:-1});
 const r=c.actor(786,207,{c:sky,f:-1,hair:true});
 const a=c.T(93,'就是这个'),t=c.T(93,'自己人');
 q.p(a-.51,'give','grin');p.w(a-.73,522,1.85);r.p(a+.34,'wave','smile');
 p.p(t-.71,'give','happy');q.yes(t-.43);
});
together(93,'十六岁的心愿','被伙伴当成自己人。');
words(94,95,'geographer',[94,'label','《中华人民共和国刑法》第二百九十二条'],[[94,'聚众'],'main','聚众斗殴'],[[95,'追究'],'line','追究首要分子和其他积极参加者的刑事责任']);
scene(96,96,'tavern',c=>{
 c.floor(132,885);
 const p=c.actor(504,238,{pose:'stand',face:'neutral'});
 const a=c.T(96,'一群人'),u=c.T(96,'干出');
 const q=c.actor(295,241,{c:wood,face:'frown',pose:'point',appear:a-.68});
 const r=c.actor(710,227,{f:-1,pose:'tense',face:'worry',c:sky,appear:a-.36});
 q.say(a-.21,.86,'angry','talkf');p.p(u-.43,'point','angry',.56);
 p.say(u+.1,.71,'frown','talkf');r.p(u+.37,'cross','frown');
});
verse(97,97,'bible','出埃及记 23:2  ·  节选','不可随众行恶。');
verse(98,98,'avenue','诗篇 1:1','不从恶人的计谋，不站罪人的道路，','不坐亵慢人的座位。');
question(99,99,'philosopher',[99,'为什么狼狈为奸也不过是虚无？']);
scene(100,101,'tavern',c=>{
 c.floor(143,876);
 const p=c.actor(443,251,{pose:'stand',face:'look'});
 const q=c.actor(557,246,{f:-1,c:sky,pose:'stand',face:'worry'});
 const a=c.T(100,'一起犯'),t=c.T(101),u=c.T(101,'事情一过');
 const link=time=>[500+5*Math.sin((time-t)*4),268+2*Math.sin((time-t)*6)];
 for(const person of [p,q]){
  person.p(a-.4,'give','worry',.67);c.touch(person,1,a-.54,u+.23,link,.42);
  person.p(t-.12,{lean:-5,head:-3,a2:-38,e2:12},'frown',.52);
  person.p(u-.09,'stand','sad',.62);
 }
 p.w(u+.39,271,1.39);q.w(u+.51,728,1.52);
 p.fade(c.tl,u+1.02,0,.84);q.fade(c.tl,u+1.11,0,.85);
});bg(101,'vanitas');

// “但”承接前句，接下来的五个字另占一行。
scene(102,102,'letter',c=>{
 const t=c.T(102,'只有'),u=c.T(102,'重要');
 const first=c.note(191,239,'但',0,wood,48);
 c.move(first,t-.34,.59,{opacity:.31});
 for(const [j,ch] of [...'究竟如何呢'].entries()){
  const x=315+101*j;
  c.note(x,245,ch,.11+j*.13,light,65);
  trace(c,c.back,'M'+(x-30)+' 276h60',t-.25+j*.14,.23,honey,3.6);
 }
 c.note(801,245,'？',.66,light,65);
 c.sun(517,245,180,u-.83,1.09,.26);
});
scene(103,104,'angelus',c=>{
 c.floor(170,802);
 const p=reader(c,399,268,{face:'look'});
 const a=c.T(103,'停下来'),b=c.T(103,'承认'),t=c.T(104);
 p.p(.48,'give','neutral',.82);p.p(a-.71,'carry','worry',.8,{head:17});
 p.say(b+.38,1.35,'sad');p.p(t-.51,{lean:13,head:21},'sad',.97);
 c.pulse(p,c.T(104,'认罪')-.72,16);
});
together(103,'承认自己不知道','我还是不太懂。');
words(105,105,'philosopher',[105,'label','帕斯卡尔  ·  《思想录》大意'],[[105,'心有'],'line','心有它自己的理由，'],[[105,'理智'],'answer','是理智所不知道的。']);
scene(106,107,'melencolia',c=>{
 c.floor(135,863);
 const p=c.actor(218,263,{face:'neutral'});
 const a=c.T(106,'为什么'),b=c.T(107,'停下来'),d=c.T(107,'求神');
 p.w(.43,424,1.93);p.p(a-.38,'think','worry');
 p.w(c.T(107)+.42,544,2.2);p.p(b-.53,'stand','sad',.73,{head:16});
 c.sun(703,103,94,d-.84,1.29);p.p(d-1.07,'kneelPray','look',1.01,{head:-12});
});bg(107,'prayer');
page(108,108,'sunbeams');
scene(109,109,'abbey',c=>{
 c.floor(216,789);
 const p=c.actor(458,278,{face:'worry',pose:'think',extra:{head:12}});
 const a=c.T(109,'靠自己');
 p.p(a-.58,'tense','look',.68,{head:18});
 const h=c.pulse(p,.08,18);
 c.move(h,a-.12,.99,{opacity:.12});p.p(a+.44,'face','sad',.78);
});
verse(110,111,'bible','耶利米书 17:9–10  ·  节选','人心比万物都诡诈，坏到极处，谁能识透呢？','我耶和华是鉴察人心、试验人肺腑的。');

// 仪器逐行照过同一片胸廓。右边是病人问诊时看不见的内部。
scene(112,113,'doctor',c=>{
 c.floor(116,844);
 const p=c.actor(289,266,{face:'worry',pose:'tense'});
 p.say(.63,1.38,'worry');p.p(c.T(112,'说不清')-.35,'shrug','look',.79);
 const a=c.T(113,'仪器'),b=c.T(113,'身体里面'),d=c.T(113,'人心');
 const box=group(c.back,676,222);
 panel(box,-137,-158,274,316,wood,'#192732',11,4);
 panel(box,-121,-141,242,282,sky,'#203442',3,1.4);
 c.on(box,a-.89);
 const beam=group(box,0,-129);
 path(beam,'M-110 0H110',light,3.5);
 c.on(beam,a-.02,.21);c.move(beam,a,b-a+.71,{y:129},'none');c.off(beam,b+.66,.43);
 const lit=y=>a+(y+129)*(b-a+.71)/258;
 for(const sign of [-1,1]){
  const half=group(box);half.setAttribute('transform','scale('+sign+' 1)');
  c.on(path(half,'M4 -89Q41 -113 93 -81',sky,6),lit(-103),.48);
  for(let j=0;j<7;j++){
   const y=-72+21*j,k=61+22*Math.sin(Math.PI*(j+1)/8);
   const rib=path(half,'M5 '+y+'C'+k+' '+(y-22)+' '+(k+21)+' '+(y+28)+' '+(43-j*4)+' '+(y+41),sky,4.4);
   c.on(rib,lit(y),.41,.87);
  }
 }
 for(let j=0;j<14;j++)c.on(panel(box,-5,-115+j*16,10,12,sky,'#598397',2,1.2),lit(-115+j*16),.36);
 p.p(a-.16,'point','look',.77,{head:-9});p.p(b-.06,'think','neutral',.79);
 c.move(box,d-.31,.78,{opacity:.27});
 p.p(d+.24,'stand','look',.67,{head:22});c.pulse(p,d-.11,19);c.sun(302,251,123,d-.19);
});
verse(114,114,'sunbeams','诗篇 36:9','因为在你那里有生命的源头，','在你的光中，我们必得见光。');
words(115,115,'bible',[115,'label','改革宗信条  ·  《威斯敏斯特信条》一章六节大意'],[[115,'真正明白'],'line','真正明白神所启示的救恩，'],[[115,'需要'],'answer','需要圣灵在人心里光照。']);
verse(116,116,'hands','约翰福音 16:8','他既来了，就要叫世人为罪、为义、为审判，','自己责备自己。');
scene(117,117,'prayer',c=>{
 c.floor(218,795);
 const p=c.actor(439,273,{pose:'think',face:'worry',extra:{head:16}});
 const a=c.T(117,'分析'),b=c.T(117,'神的光');
 p.p(a-.61,{head:25,lean:6},'sad',.78);
 c.sun(596,142,113,b-.76,1.31,.67);
 p.p(b-.42,'pray','look',.96,{head:-11});
 c.pulse(p,c.T(117,'看见')-.88,19);
});
page(118,118,'letter');
scene(119,120,'philosopher',c=>{
 c.floor(118,836);
 const p=reader(c,261,265);
 const a=c.T(119,'三个动作'),b=c.T(120,'连我'),d=c.T(120,'神推动');
 c.note(575,195,'追究',.03,honey,35);
 c.note(690,195,'分析',c.T(119,'分析')-.16,honey,35);
 c.note(805,195,'思考',c.T(119,'思考')-.16,honey,35);
 trace(c,c.back,'M531 222Q692 239 844 220',a-.04,1.04,jade,3);
 p.p(a+.53,'give','look',.71,{head:0});
 p.p(b-.17,'carry','neutral',.69,{head:13});
 c.note(682,305,'谁促使我？',b-.09,light,39);
 c.sun(656,134,112,d-1.16,1.43);
 p.p(d-.73,{head:-15},'content',.89);
});bg(120,'sunbeams');

verse(121,121,'fankuan','《论语》学而篇  ·  曾子','吾日三省吾身。');
scene(122,122,'melencolia',c=>{
 c.floor(124,875);
 const a=c.T(122,'还不错'),b=c.T(122,'灰心');
 const p=c.actor(322,263,{pose:'think',face:'neutral'});
 const q=c.actor(684,263,{pose:'think',face:'neutral',f:-1,appear:a+.27});
 p.p(a-.72,'cross','grin',.67,{head:-14});
 c.note(316,92,'我还不错',a-.48,honey,29);
 q.p(b-1.12,'hugKnees','sad',.89);c.note(684,92,'越来越灰心',b-.7,light,29);
});
verse(123,124,'bible','耶利米哀歌 3:40','我们当深深考察自己的行为，','再归向耶和华。');
scene(125,125,'avenue',c=>{
 c.floor(82,917);
 const p=c.actor(475,262,{f:-1,face:'look',pose:'stand'});
 const frame=group(c.back,231,246);
 oval(frame,0,0,85,135,wood,6,'#324655');
 path(frame,'M-55 -26L15 -101M-55 11L-8 -39M-62 94L-73 174M62 94L73 174',wood,4);
 const a=c.T(125,'看起来'),b=c.T(125,'归向');
 p.p(a-.73,'cross','smile',.64,{head:-10});
 c.move(frame,b-1.06,.79,{opacity:.16});c.sun(821,138,114,b-1.73,1.15);
 p.p(b-1.32,'stand','neutral',.54);p.turn(c.tl,b-1.03,1,.55);
 p.w(b-.52,685,1.81);p.p(b+.63,'pray','content',.75,{head:-10});
});
together(125,'省察的目的','再归向耶和华。');

page(126,127,'pears');page(128,128,'sunset');
words(129,129,'geographer',[129,'label','把同伴这个条件拿掉'],[[129,'推理'],'line','一个人还会去偷吗？']);
scene(130,131,'avenue',c=>{
 c.floor(115,901);
 const a=c.T(130,'吃梨'),b=c.T(130,'也可以'),u=c.T(131),v=c.T(131,'不是梨');
 const p=c.actor(426,238,{hair:true,face:'look',pose:'stand'});
 const branch=bough(c),hyp=c.note(311,102,'假如只想吃梨',.08,honey,31);
 p.w(a-.41,561,1.34);p.p(b-.55,'reach','look',.55);
 // 假设中取梨，果实随右手退回。回到实情时，梨重新留在枝上。
 const start=b+.15;
 const pickAt=[641,233];
 c.touch(p,1,b-.44,start+.42,()=>pickAt,.27);
 const fruit=c.follow(group(c.svg),t=>{
  if(t<=start)return [660,232,-4];
  const loc=wrist(p,1,15,-5),f=ease((t-start)/.57);
  return mix([660,232,-4],[loc[0],loc[1],-14],f);
 });
 pear(fruit,0,0,1.42);c.on(fruit,start,.03);c.off(branch,start,.03);
 p.p(start+.18,'carry','smile',.91,{head:21});
 c.off(hyp,u-.46,.38);c.off(fruit,u-.51,.41);c.move(branch,u-.42,.43,{opacity:1});
 c.note(279,102,'实际一个人时',u-.04,jade,30);
 p.p(u-.41,'stand','neutral',.72);p.w(u+.68,307,2.13);
 p.p(v-.72,{head:9},'neutral');c.note(662,359,'梨还在',v-.61,light,31);
});bg(131,'pears');
words(132,132,'sunset',[132,'line','同谋者的相互激励，'],[[132,'燃起'],'warm','燃起我的贪心。']);
function flame(c,g,x,y,k,t){
 const f=group(g,x,y,0,k);
 path(f,'M0 2C-37 -12 -28 -43 -20 -58Q-20 -43 -15 -42Q3 -62 -4 -99C32 -66 8 -58 24 -34Q40 -64 36 -36Q40 -2 0 2Z',clay,2,'#b75a36');
 path(f,'M0 -1Q-18 -8 -9 -33Q-3 -22 6 -55Q26 -8 0 -1Z',honey,1.5,honey);
 c.on(f,t,.38);c.move(f,t+.31,.39,{scaleY:1.24*k,rotation:6,yoyo:true,repeat:Math.max(1,Math.floor((c.end-t-.31)/.39))});
}
scene(133,134,'sunset',c=>{
 const a=c.T(133,'一根'),b=c.T(134),d=c.T(134,'一点');
 function log(x,y,r,t){
  const g=group(c.back,x,y,r);
  panel(g,-131,-14,262,28,wood,walnut,10,2.6);
  oval(g,125,0,9,13,wood,2,'#c5a177');oval(g,125,0,4,8,walnut,1.5);
  path(g,'M-119 -4H-53L-30 1H19M38 5H103',wood,1.4);
  c.on(g,t,.46);return g;
 }
 log(500,338,-4,.16);
 const spark=dot(c.back,463,327,6,honey);
 c.on(spark,a-.43,.26);c.off(spark,b-.71,.54);
 for(const [j,ang] of [31,-34,12,-15].entries())log(500,308-j*11,ang,b-.61+j*.19);
 for(const [j,x] of [491,543,447].entries())flame(c,c.svg,x,274,1.72-j*.32,d-.61+j*.17);
 c.sun(501,213,158,d-.71,.81,.56);
});
verse(135,135,'sierra','雅各书 3:5  ·  节选','看哪，最小的火能点着最大的树林。');
words(136,137,'geographer',[136,'label','法国  ·  古斯塔夫·勒庞'],[[136,'一本书'],'main','《乌合之众》'],[[137,'大意'],'short','一个人一旦进入群体，'],[[137,'文明程度'],'short','文明程度往往会下降好几级。']);bg(137,'tavern');
scene(138,138,'avenue',c=>{
 c.floor(106,894);
 const p=c.actor(476,232,{face:'smile'});
 const b=c.T(138,'有教养'),a=c.T(138,'在群体');
 p.p(b-.44,'bow','content',.66);p.p(b+.41,'stand','neutral',.52);
 const q=c.actor(287,236,{pose:'point',face:'frown',appear:a-.64,c:wood});
 const r=c.actor(704,220,{pose:'cross',face:'frown',f:-1,appear:a-.26,c:sky});
 q.say(a+.07,.93,'angry','talkf');r.p(a+.56,'point','angry');
 p.p(c.T(138,'本能')-.66,'point','angry');p.say(c.T(138,'本能')-.11,.69,'frown','talkf');
});
scene(139,140,'cafe',c=>{
 const a=c.T(139,'球场'),u=c.T(139,'网上'),b=c.T(140,'评论区'),d=c.T(140,'一群人');
 const arena=group(c.back,500,246);
 oval(arena,0,0,225,123,wood,4,'#433f38');
 oval(arena,0,0,201,101,wood,2);panel(arena,-141,-61,282,122,light,'#375443');
 path(arena,'M0 -60V60 M-138 -29H-94V29H-138 M138 -29H94V29H138',light,2.7);
 oval(arena,0,0,22,22,light);
 c.on(arena,.13);c.off(arena,u-.67,.47);
 for(let j=0;j<7;j++){
  const wave=group(c.back,315+61*j,95-(j%2)*15);
  path(wave,'M-20 3L-10 -16L-1 -2L7 -29L18 -5',clay,3.8);
  c.on(wave,a-.64+j*.1,.34);c.off(wave,u-.63,.48);
 }
 const web=group(c.svg,500,250);
 panel(web,-236,-174,472,348,sky,night,14);
 c.on(web,u-.35);
 panel(web,-211,93,421,56,wood,'#333744',5);
 const cursor=path(web,'M-189 103V137',light,2.5);
 c.on(cursor,b-.51);c.move(cursor,b,.34,{opacity:.03,yoyo:true,repeat:5});c.off(cursor,d-.46);
 for(let j=0;j<4;j++){
  const row=group(web,0,-134+61*j);
  const y=j%2?1:-1;
  dot(row,y*189,0,16,j%2?sky:wood);panel(row,-149,-19,297,39,clay,'#572e2c',8,1.9);
  path(row,'M-128 0H-18M3 0H79M101 -8V1M101 9V10M115 -8V1M115 9V10',light,3.6);
  c.on(row,d-.64+j*.22,.28);
 }
});
page(141,142,'vanitas');
words(143,143,'pears',[143,'label','第八章的结论'],[[143,'他爱'],'line','罪恶本身'],[[143,'加上'],'answer','加上多人合作']);
verse(144,144,'bible','罗马书 1:32  ·  节选','然而他们不但自己去行，','还喜欢别人去行。');

// 石头没变轻。另一双手接在下面，原先弯腰的人直起身来。
scene(145,146,'v_man',c=>{
 c.floor(146,844);
 const a=c.T(145,'需要伙伴'),b=c.T(146,'有人一起'),t=c.T(146,'没那么重');
 const p=c.actor(423,250,{pose:'carry',face:'tired',extra:{lean:12,hy:32}});
 const q=c.actor(733,248,{f:-1,c:sky,face:'look',appear:a-.56});
 q.w(a-.11,576,1.41);
 const level=u=>314-53*ease((u-b-.24)/1.06);
 const block=c.follow(group(c.svg),u=>[500,level(u)]);
 path(block,'M-64 -8L-53 -62L-19 -77L33 -72L59 -43L59 -12L31 1H-39Z',wood,3,'#54433d');
 c.note(0,-24,'罪',.02,light,32,block);
 c.touch(p,1,-1,c.end+1,u=>[453,level(u)-2]);
 c.touch(p,2,-1,c.end+1,u=>[482,level(u)]);
 q.p(b-.32,'carry','neutral',.73,{lean:10,hy:25});
 c.touch(q,1,b-.21,c.end+1,u=>[551,level(u)-3]);
 c.touch(q,2,b-.21,c.end+1,u=>[521,level(u)]);
 p.p(b+.26,{lean:5,hy:0},'neutral',1.06);
 q.p(b+.26,{lean:5,hy:0},'neutral',1.06);p.p(t-.51,{head:-6},'smile',.6);
});
together(145,'第三章  ·  回顾','因为有人一起，罪就显得没那么重了。');
words(147,147,'bible',[147,'label','奥古斯丁  ·  《上帝之城》第十四卷第十一章'],[[147,'亚当'],'line','亚当为什么吃了？']);
verse(148,148,'expulsion','提摩太前书 2:14','且不是亚当被引诱，乃是女人被引诱，','陷在罪里。');
scene(149,151,'avenue',c=>{
 const a=c.T(149,'说'),b=c.T(150,'分开'),d=c.T(150,'一同'),u=c.T(151,'离开');
 const left=group(c.back),right=group(c.back);
 for(let i=0;i<5;i++){
  c.on(footprint(left,225+58*i,209-9*(i%2),1.05,-9,honey),.21+.23*i,.3);
  c.on(footprint(right,225+58*i,268+9*(i%2),1.05,9,sky),a-.64+.23*i,.3);
 }
 const fork=group(c.back);
 for(let i=1;i<=4;i++)c.on(footprint(fork,457+57*i,211-27*i-7*(i%2),1,-28,honey),b-1.41+.21*i,.34);
 c.off(fork,b-.31,.64);
 for(let i=1;i<=6;i++){
  c.on(footprint(right,457+59*i,270+10*i+7*(i%2),1.06,12,sky),b-.4+.31*i,.31);
  c.on(footprint(left,457+59*i,209+10*i-7*(i%2),1.06,12,honey),d-.5+.3*i,.31);
 }
 c.note(501,82,'舍不得离开同伴',u-1.29,light,35);
});bg(150,'expulsion');
together(149,'《上帝之城》  ·  奥古斯丁的理解','他不愿和唯一的伴侣分开。');
scene(152,152,'avenue',c=>{
 c.floor(150,850);
 const p=c.actor(393,236,{pose:'think',face:'neutral'});
 const b=c.T(152,'神造人'),d=c.T(152,'独居');
 const q=c.actor(751,228,{f:-1,c:sky,face:'smile',appear:b-.17});
 q.w(b+.32,570,1.53);p.p(d-.84,'give','smile',.73);q.p(d-.32,'give','smile');
});
together(152,'创世记 2:18  ·  节选','那人独居不好。');
question(153,153,'dawn',[153,'同伴把我们往哪里推？']);
verse(154,154,'angelus','希伯来书 10:24','又要彼此相顾，激发爱心，勉励行善。');

// 用同样的两只手再演一次。前面是彼此拉住，这里是扶人站起。
scene(155,156,'pears',c=>{
 c.floor(104,898);
 const a=c.T(155,'相互'),b=c.T(155,'神的家'),d=c.T(155,'彼此照顾'),u=c.T(156);
 bough(c);
 const p=c.actor(313,239,{pose:'stand',face:'look',hair:true});
 const q=c.actor(477,236,{pose:'point',face:'grin',hair:true,c:sky});
 p.p(a-.48,'reach','grin',.52);q.p(a+.08,'pointUp','smile',.64);
 p.fade(c.tl,b-.57,0,.47);q.fade(c.tl,b-.43,0,.42);
 for(const k of [...c.back.children].slice(-3))c.off(k,b-.56,.47);
 const r=c.actor(434,254,{pose:'stand',face:'worry',appear:b-.12});
 const s=c.actor(555,238,{f:-1,pose:'kneel1',face:'tired',c:sky,appear:b+.19});
 const join=t=>[497,329-69*ease((t-u+.51)/1.33)];
 r.p(d-1.23,'give','look',.74,{lean:19,hy:27,head:17});
 s.p(d-.87,'kneel1','look',.58,{a1:72,e1:19,head:-14});
 for(const who of [r,s])c.touch(who,1,d-.55,c.end+.41,join,.4);
 r.p(u-.5,'give','smile',1.33,{head:3});s.p(u-.5,'give','smile',1.33);
 s.yes(c.T(156,'行善')-.69);
});bg(156,'angelus');
// 对照《内圈》的圆桌，从祷告到联署和议会立法。
scene(157,161,'letter',c=>{});

scene(162,164,'vanitas',c=>{
 c.floor(98,882);
 const p=c.actor(308,257,{pose:'stand',face:'neutral'});
 const t=c.T(163),b=c.T(164,'虚无'),a=c.T(164,'脸红');
 c.note(500,77,'第八章  ·  三句话',.04,honey,32);
 p.p(t-.51,'give','look',.81);
 c.on(dish(c.back,678,268,1.24),t+.61);
 c.note(678,369,'一无所得',b-.61,light,29);
 p.p(b-.42,'stand','worry',.87,{head:11});
 p.blush(c.tl,a-.48,.44);p.p(a-.33,'bow','sad',.63);
});bg(164,'pears');
scene(165,166,'avenue',c=>{
 c.floor(91,903);bough(c);
 const p=c.actor(433,232,{face:'look',hair:true});
 const a=c.T(165,'绝不会'),t=c.T(166,'伙伴'),u=c.T(166,'虚无');
 p.p(a-.78,'cross','neutral',.71);
 const q=c.actor(241,221,{pose:'pointUp',face:'smile',hair:true,c:sky,appear:t-.99});
 const r=c.actor(113,213,{pose:'give',face:'grin',c:wood,appear:t-.58});
 q.say(t-.43,.97);r.p(t+.08,'point','grin');p.w(t-.08,553,1.28);
 p.p(t+.68,'reach','smile',.68);
 for(const a of [q,r])a.fade(c.tl,u-1.29,0,.82);
 p.p(u-.82,'stand','sad',.71,{head:13});
});bg(166,'starry');
together(165,'第二句  ·  狼狈为奸','一个人，我不会。一群人，我就去了。');
scene(167,167,'prayer',c=>{
 const p=c.actor(469,272,{pose:'kneelPray',face:'sad'});
 const a=c.T(167,'神的光'),b=c.T(167,'看得清');
 c.floor(219,742);c.sun(584,160,124,a-.96,1.24);
 p.p(a-.24,'kneelPray','look',.87,{head:-15});c.pulse(p,b-.79,19);
});
together(167,'第三句  ·  人心里的事','在神的光里才能看得清。');
scene(168,169,'dawn',c=>{
 const a=c.T(168,'伙伴'),t=c.T(169,'推向罪'),u=c.T(169,'推向爱');
 for(let j=0;j<5;j++){
  c.on(footprint(c.back,158+69*j,230+7*(j%2),1.1,0,honey),.18+.2*j,.32);
  c.on(footprint(c.back,158+69*j,288+7*(j%2),1.1,0,sky),a-.72+.2*j,.32);
 }
 trace(c,c.back,'M471 260Q557 304 739 354l-22 -24m22 24l-34 6',t-.71,.7,clay,5);
 trace(c,c.back,'M471 260Q557 216 739 116l-22 26m22 -26l-36 4',u-.9,.67,jade,5);
 c.note(794,375,'罪',t-.32,clay,43);c.note(794,128,'爱',u-.64,jade,43);
});bg(169,'sunbeams');
question(170,171,'philosopher',[171,'有没有一件事，'],[[171,'一个人'],'我一个人绝不会做，'],[[171,'可是'],'可是和某些人一起我就会做？']);
scene(172,173,'cafe',c=>{
 c.floor(126,849);
 const p=c.actor(312,224,{pose:'give',face:'smile',hair:true});
 const q=c.actor(651,222,{c:sky,f:-1,face:'happy',pose:'stand'});
 const r=c.actor(781,214,{f:-1,face:'grin',hair:true,pose:'stand',c:wood});
 const a=c.T(172,'为什么'),t=c.T(173),u=c.T(173,'长叹');
 p.p(.61,'give','laugh');q.p(.43,'open','laugh');r.p(.73,'give','laugh');
 for(const j of [p,q,r])j.shakeBody(c.tl,1.17,1.27,.86,2.81);
 q.fade(c.tl,a-.44,0,.65);r.fade(c.tl,a-.32,0,.68);
 p.p(a+.2,'stand','neutral',.63);
 c.note(666,253,'一个人不容易笑？',t-.19,light,31);
 p.p(t-.46,'think','look',.76);p.p(u-1.08,'bow','sad',.91);
});
together(172,'下一次  ·  卷二第九章','为什么一个人不会那样兴高采烈？');
scene(174,174,'bible',c=>{
 c.floor(122,817);
 const p=reader(c,326,251,{face:'sad'});
 const a=c.T(174,'我们下次'),t=c.T(174,'拜拜');
 bough(c);
 p.p(.19,'carry','sad',.85,{head:20});
 p.p(a-.5,'wave','smile',.64,{a2:43,e2:57});
 p.waveHand(c.tl,t-.59,1.06,.93);p.say(t-.25,.54);
});
together(174,'第九章  ·  预告','唉！害人不浅的友谊！');
