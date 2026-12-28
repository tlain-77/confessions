// 卷二第三章上。父亲为孩子铺出的路，旁边有一小块无人料理的土地。
const clay='#c9886c', jade='#90c5b3', sand='#f3dab1', soil='#4a3126', slate='#252936';
const {homeG}=FIG22H;
const box=(g,x,y,w,h,s=wood,f=slate,r=4)=>mk('rect',{x,y,width:w,height:h,rx:r,fill:f,stroke:s,'stroke-width':2.4},g);
function trace(c,g,d,t,dur=1,color=GOLD,w=3){
 const n=path(g,d,color,w),len=n.getTotalLength();
 n.setAttribute('stroke-dasharray',len+' '+len);n.setAttribute('stroke-dashoffset',len);
 c.move(n,t,dur,{attr:{'stroke-dashoffset':0}});return n;
}
function paper(a,b,art){
 book(a,b,art,'卷二 · 第三章',window.bookText.slice(a,b+1).join(''));
}
function pair(a,b,art,head,first,last,at=b){
 words(a,b,art,[a,'label',head],[a,'line',first],[at,'answer',last]);
}
function family(c){
 return {
   son:(x,o={})=>c.actor(x,221,{hair:true,...o}),
   dad:(x,o={})=>c.actor(x,277,{beard:true,c:sand,...o}),
   mom:(x,o={})=>c.actor(x,259,{veil:true,dress:true,c:jade,...o})
 };
}
function roof(c,x,t,k=1.4){
 const n=c.on(homeG(c.back,x,Y,k),t,.62);n.lit(c.tl,t+.6);return n;
}
function volume(g,x,y,k=1){
 const v=group(g,x,y,0,k);
 path(v,'M-58 -22 Q-29 -28 0 -10 Q29 -28 58 -22 V22 Q32 17 0 36 Q-30 17 -58 22Z',GOLD,3.6,soil);
 path(v,'M0 -10 V35 M-46 -11 Q-26 -13 -10 -4 M10 -4 Q26 -13 46 -11 M-46 1 Q-26 -1 -10 8 M10 8 Q26 -1 46 1',light,2);
 path(v,'M29 -20 V10 L36 5 L41 10 V-21Z',jade,1.4,jade);
 return v;
}
function readAlong(c,x,f=1,h=262){
 const p=c.actor(x,h,{f,pose:'carry',face:'look',extra:{head:19,a1:30,e1:86}});
 const g=group(p.root);volume(g,0,0,.66*h/262);p.hold(g,1,8,-14*h/262);
 return p;
}
function coin(g,x=0,y=0,r=16){
 const n=group(g,x,y);
 oval(n,0,0,r,r,GOLD,2.6,'#80502c');oval(n,0,0,.74*r,.74*r,GOLD,1.5);
 path(n,'M-3 -5 H3 V5 H-3Z',sand,1.2,soil);return n;
}
function field(c,x,y,t,k=1){
 const g=group(c.back,x,y,0,k);
 path(g,'M-127 -41L130 -41L184 17L-181 17Z',wood,2.7,soil);
 for(let i=-3;i<=3;i++)path(g,'M'+(i*33)+' -38L'+(i*46)+' 13',clay,1.6);
 return c.on(g,t,.61);
}
function thorn(c,x,y,t,k=1,col=clay){
 const n=group(c.back,x,y,0,k);
 trace(c,n,'M0 0 Q-23 -45 9 -82 Q28 -105 9 -142',t,1.46,col,4);
 trace(c,n,'M-6 -27 Q-34 -38 -47 -67 M6 -76 Q-20 -86 -29 -114 M-5 -42 Q19 -33 41 -84',t+.39,1.26,col,2.8);
 trace(c,n,'M-34 -47 l-20 -2 M-35 -48 l2 -22 M-17 -97 l-17 1 M21 -52 l-4 -22 M39 -79 l19 -3 M17 -112 l-7 -15 M16 -118 l21 -12',t+.82,1.03,col,2);
 return n;
}
function school(c,x,t,k=1){
 const g=group(c.back,x,Y,0,k);
 path(g,'M-94 -130 L0 -178 L94 -130Z M-81 -125H81V-112H-81Z M-78 -14H78V-7H-78Z M-90 -7H90V0H-90Z',sand,2.5,slate);
 for(const dx of [-60,-26,26,60])box(g,dx-6,-112,12,97,wood,soil,2);
 c.on(g,t,.67);c.on(volume(g,0,-144,.29),t+.43);
 return g;
}
function sheet(g,x,y,k=1){
 const n=group(g,x,y,0,k);
 box(n,-41,-53,82,106,sand,'#443932');
 path(n,'M-29 -34H2 M-29 -15H28 M-29 -3H28 M-29 9H15 M-29 21H28 M5 38H28',sand,2);
 return n;
}
function seedling(c,x,y,t,k=1){
 const n=group(c.back,x,y,0,k);
 trace(c,n,'M0 0 Q7 -27 0 -60',t,1.17,jade,4);
 c.on(path(n,'M3 -29 Q-34 -28 -42 -55 Q-6 -54 3 -29Z',jade,2,'#344b3e'),t+.56);
 c.on(path(n,'M1 -51 Q33 -48 40 -84 Q4 -81 1 -51Z',leaf,2,'#476742'),t+.91);
 return n;
}
function lift(c,p,t){
 p.p(t,'reachUp','look',.87);c.sun(698,120,135,t,.94);
 for(let j=0;j<4;j++)trace(c,c.back,'M692 124L'+(485-56*j)+' '+(306-31*j),t+.1*j,1.15,GOLD,1.5);
}
function purse(c,p,t){
 const g=group(p.root);p.hold(g,1,0,5);
 path(g,'M-12 -10H12L8 0Q45 47 0 47Q-43 47 -8 0Z',wood,2.4,soil);
 path(g,'M-13 0H13M5 0l11 9',GOLD,2);
 return c.on(g,t);
}

// 第二章的杯子只在开场露一次面。少年口里说的话与胸前的心，直到末尾才放在一起看。
scene(0,1,'study',c=>{
 const p=readAlong(c,322);c.floor(124,858);
 p.p(.12,{head:-4},'smile');p.say(.36,1.14);p.p(1.72,{head:20},'look');
 const t=c.T(1,'第二章');c.on(volume(c.back,656,254,1.96),t,.66);
 c.note(656,114,'第 二 章',t,light,30);p.p(t,'give','smile',.69);
 p.yes(c.T(1,'慈爱'));p.p(c.T(1,'严峻'),{head:14},'neutral');
});
scene(2,3,'wave',c=>{
 c.floor();const p=family(c).son(366,{pose:'give',face:'smile'}),t=c.T(2,'洒下');
 const cup=group(p.root);p.hold(cup,1,7,-17);
 path(cup,'M-25 -10H25L17 26H-17Z',GOLD,2.2,soil);oval(cup,0,-10,25,5,GOLD,2,sand);
 const d=group(c.svg);path(d,'M0 -20Q20 6 0 8Q-20 6 0 -20Z',sky,2,jade);
 c.follow(d,u=>{const [x,y]=wrist(p,1,7,-27);return [x,y-155*(1-clamp((u-t)/.88)**2)]});
 c.on(d,t,.2);c.off(d,t+.85,.22);p.p(t+1,'carry','worry',.63);
 const find=c.T(2,'寻找');p.w(find,505,1.55,{amp:.1});p.p(find,{head:-16},'look');
 c.sun(714,149,119,find+.73);p.p(c.T(3),'give','content',1.16);c.pulse(p,c.T(3,'治疗'));
});
pair(4,5,'cicero','第二章  ·  最后一句','家人只求我学到好的辞令，','能高谈阔论，说服别人。',[5,'高谈阔论']);
scene(6,7,'v_youth',c=>{
 const {dad,mom,son}=family(c);c.floor();
 const p=son(514,{pose:'think',face:'look'});p.w(.2,468,1.32);
 c.note(500,80,'卷二  ·  第三章',.35,sand,31);
 const f=c.T(7,'父亲'),m=c.T(7,'母亲'),b=c.T(7,'伙伴');
 const father=dad(144,{appear:f-.4,face:'smile'}),mother=mom(304,{appear:m-.4,face:'smile'});
 p.turn(c.tl,2.15,-1);father.p(f,'point','smile');mother.p(m,'pray','content');
 const a=son(717,{f:-1,appear:b-.32}),q=son(846,{f:-1,appear:b,c:sky});
 p.turn(c.tl,b,1);p.p(b+.49,'stand','look');
 a.p(b+.38,'wave','grin');a.waveHand(c.tl,b+.96,1.22);q.yes(b+.61);
});
words(8,9,'oldman',[8,'label','忏悔录  ·  卷二'],[8,'main','第三章  ·  上'],[[8,'父亲'],'key','父亲'],[9,'note','第一至第十二句']);
paper(10,11,'g_school');paper(12,12,'g_carthage');paper(13,14,'angelus');
paper(15,16,'prayer');paper(17,18,'letter');paper(19,20,'melencolia');paper(21,22,'dawn');
paper(23,24,'money');paper(25,25,'dehooch');paper(26,26,'g_monica');paper(27,28,'harvest');
paired(29,30,'study','十二句  ·  三段',[29,'第一至四句','停学与打算',[29,'停学']],[30,'第五至九句','为何讲述',[30,'为什么']]);
scene(31,31,'dehooch',c=>{
 c.floor();const p=family(c).dad(482,{face:'neutral'}),l=c.actor(233,243),r=c.actor(765,239,{f:-1});
 c.note(500,74,'第十至十二句  ·  又回到父亲',.26,sand,27);
 const t=c.T(31,'人人');l.p(t-.51,'give','happy');l.yes(t+.28,2);r.p(t,'give','grin');r.say(t+.54,.74);
 p.p(t+.19,'bow','smile',.65);p.p(c.T(31,'忘了'),'think','worry');c.pulse(p,c.T(31,'最重要'));
});
scene(32,33,'g_school',c=>{
 c.floor();school(c,762,.23,1.3);
 const p=family(c).son(262,{face:'look'});p.w(.44,509,2.96);
 const t=c.T(33,'停学');p.p(t,'tense','worry');p.turn(c.tl,t+.77,-1);
 p.p(t+1.15,'relax','sad',.45,{head:21});p.w(c.T(33,'十六岁'),329,1.96);
});
together(32,'忏悔录  ·  卷二第三章','就在那一年上，我停学了。');
scene(34,35,'money',c=>{
 const {dad,son}=family(c),p=dad(361,{pose:'carry',face:'look'}),q=son(687,{f:-1});
 c.floor();const bag=purse(c,p,.2);p.p(.6,'give','look');q.p(.84,'reach','smile');
 const t=c.T(34,'钱不够');p.p(t,'carry','sad',.87,{head:22});q.p(t+.51,'tense','worry');
 c.off(bag,c.T(35,'因为穷')-.33,.63);q.w(c.T(35,'因为穷'),506,1.42);q.p(c.T(35,'停学'),'bow','sad');p.p(c.T(35,'心疼'),'reach','worry',.62);
 c.touch(p,2,c.T(35,'心疼')-.36,c.end+.22,()=>q.chestAt(q.st));c.pulse(p,c.T(35,'心疼'));
});
// 镜头里的铅笔。快门合拢，留下细边框；女孩手里的铅笔向上扬起。
scene(36,37,'schoolmistress',c=>{
 const t=c.T(36,'照片'),p=c.actor(222,277,{face:'look'});c.floor(87,900);
 const camera=group(p.root);p.hold(camera,1,2,-13);box(camera,-28,-19,56,38,wood,ink);
 box(camera,28,-14,22,28,light,slate);box(camera,-17,-26,22,7,wood,ink);
 p.p(.3,'carry','look');p.p(c.T(36,'摄影记者'),{a1:46,e1:97,a2:49,e2:83,lean:11,head:4},'look',1.17);
 const frame=group(c.back,656,266);box(frame,-167,-144,334,288,sand,'#272736',2);c.on(frame,t-1.68,.58);
 const kid=c.child(650,216,{dress:true,pose:'carry',face:'look',appear:t-.63,st:{jump:16}});
 const pencil=group(kid.root);kid.hold(pencil,1,0,-3,21);
 path(pencil,'M-4 -28H4V19L0 32L-4 19Z',GOLD,2,GOLD);path(pencil,'M-4 18H4L0 30Z',light,2,ink);
 const shutter=group(c.svg,656,266);
 for(let j=0;j<2;j++){
  const h=box(shutter,-166,j?-143:0,332,143,'none',ink,1);
  c.move(h,t,.41,{attr:{height:1,y:j?-143:142}});
 }
 c.on(shutter,t-.61,.24);c.off(shutter,t+.42,.18);c.spark(323,195,t,48);
 const desk=group(c.svg);box(desk,511,345,289,14,wood,soil);box(desk,599,333,121,11,sand,slate);c.on(desk,t-.44,.31);
 kid.p(c.T(37,'握着'),{head:20,a1:36,e1:40},'neutral');
 kid.p(c.T(37,'睁着'),{head:-12,a1:38,e1:94},'wow',.69);
 p.p(c.T(37,'大眼睛'),'carry','smile');
});
pair(38,38,'augchild','希望工程  ·  一九九一年','在那双眼睛里，','是一个穷孩子对读书的渴望。',[38,'一个穷孩子']);
scene(39,40,'siesta',c=>{
 c.floor();const p=family(c).son(346,{pose:'think',face:'neutral'});roof(c,161,.35,1.25);
 const b=c.on(volume(c.back,709,343,1.46),.56);p.p(c.T(39,'没有'),'reach','look');
 p.p(c.T(40),'sitFloor','tired',1.24);c.off(b,c.T(40,'没事'),1.03);
 p.p(c.T(40,'越来越'),'hugKnees','worry',.97);thorn(c,647,415,c.T(40,'没事'),.92);
});
pair(41,41,'v_youth','停学的一年','同样是停学，','结果不一样。',[41,'结果']);
paper(42,42,'study');
scene(43,43,'geographer',c=>{
 c.floor(84,386);const p=readAlong(c,200);
 const t=c.T(43,'塔加斯特'),s=c.T(43,'南边');
 p.p(t,'give','look');c.note(705,99,'塔加斯特',t,sand,28);c.on(dot(c.svg,576,90,6,sand),t);
 trace(c,c.back,'M576 90Q538 146 572 193T562 339',s,1.63,jade);
 p.p(s+.33,{head:14},'look',.69);c.note(750,215,'向南约三十公里',c.T(43,'三十公里'),jade,23);
 c.on(dot(c.svg,562,339,6,GOLD),s+1.41);c.note(665,349,'马杜拉',s+1.61,GOLD,32);p.yes(s+2.28);
});
paired(44,44,'cicero','当时的功课',[44,'文章','文学',[44,'文学']],[[44,'雄辩术'],'雄辩术','演讲',[44,'演讲']]);
// 讲台边缘延长成台阶。每种出路都比前一阶高，最后一阶在帝国的柱廊前停住。
scene(45,46,'athens',c=>{
 c.floor();const p=c.actor(203,246,{face:'look'});p.p(.31,'pointUp','smile');
 const t=c.T(45,'向上走');trace(c,c.back,'M326 402H448V340H585V263H724V178H904',t,2.9,sand,4);
 p.p(t,'give','smile');p.say(t+.56,1.43);p.gesture(c.tl,t+.6,1.4,.46,1.07);
 for(const [i,word,title] of [[0,'律师','律师'],[1,'官府','官府'],[2,'帝国','帝国高位']]){
  const mark=c.T(46,word),x=[517,653,816][i],y=[340,263,178][i];
  c.note(x,y-25,title,mark,GOLD,28);c.on(dot(c.svg,x,y,6,GOLD),mark-.1);
  p.p(mark-.27,{a1:60+i*32,e1:12,head:14-i*17},'smile',.74);
 }
 const pillars=group(c.back,815,112);
 path(pillars,'M-62 -33L0 -62L62 -33Z M-54 -27H54M-56 0H56 M-45 -25V0 M-17 -25V0 M17 -25V0 M45 -25V0',sand,3);
 c.on(pillars,c.T(46,'一路'),.76);
});
pair(47,48,'cicero','罗马的演说家','西塞罗','最好就业、最有前途的专业',[48,'最好就业']);
scene(49,49,'g_leaving',c=>{
 c.floor();const p=family(c).son(802,{f:-1,face:'neutral'});
 school(c,894,.21,.72);roof(c,177,c.T(49,'回乡'),1.55);
 p.w(c.T(49,'离城'),372,3.78);p.p(c.T(49,'更远'),'think','look');p.turn(c.tl,c.T(49,'迦太基'),1);
 p.p(c.T(49,'留学'),'pointUp','smile');
});
together(49,'忏悔录  ·  卷二第三章','这时我离城回乡，家中为我准备更远的、','到迦太基留学的费用。');
scene(50,51,'carthage2',c=>{
 c.floor();school(c,762,.15,1.53);c.note(762,104,'迦太基',.45,sand,33);
 const p=family(c).son(309,{face:'wow'});p.p(.55,'pointUp','look');p.p(c.T(50,'罗马城'),'think','look');
 roof(c,143,2.25,1.11);c.note(148,240,'塔加斯特',c.T(51),light,26);
 trace(c,c.back,'M322 411Q460 315 631 402',c.T(51),1.75,jade,3);
 p.p(c.T(51),'stand','smile');p.w(c.T(51)+.36,536,2.58);
 c.note(436,123,'两百多公里',c.T(51,'两百多'),GOLD,30);
});
pair(52,52,'station','从小城到大城市','一个孩子的求学路','今天的中国，太熟悉这幅画面了。',[52,'今天的中国']);
// 两条方向相反的弧线。一个孩子越走越远，家中的钱币逐枚离开钱袋。
scene(53,54,'avenue',c=>{
 c.floor();const p=family(c).son(200,{pose:'stand',face:'look'}),d=family(c).dad(102,{pose:'carry',face:'smile'});purse(c,d,0);
 const marks=['县城','省城','北京','出国'].map(s=>c.T(53,s));
 const labels=['县城','省城','北京、上海','海外'];
 for(let i=0;i<4;i++){
  const x=254+i*196,y=197-31*i,t=marks[i];
  c.on(dot(c.svg,x,y,6,GOLD),t);c.note(x,y-22,labels[i],t,sand,26);
  if(i)trace(c,c.back,'M'+(x-196)+' '+(y+31)+'q80 -76 196 -31',marks[i-1]+.24,t-marks[i-1]-.14,jade);
 }
 p.w(.2,840,marks[3]+.95);p.p(marks[3]+1,'wave','happy');p.waveHand(c.tl,marks[3]+1.48,1.55);
 const t=c.T(54);d.p(t,'give','smile');d.p(c.T(54,'开销')-.34,'carry','worry',.64,{head:20});
 for(let j=0;j<4;j++){
  const g=group(c.svg);coin(g,0,0,13);const a=t+.64+.57*j;
  c.on(g,a,.22);c.follow(g,u=>{const v=clamp((u-a)/1.21);return [194+572*v,291+90*v-107*Math.sin(Math.PI*v),320*v]});
  c.off(g,a+1.12,.35);
 }
});
paper(55,56,'angelus');
words(57,57,'study',[57,'label','译者  ·  周士良'],[57,'big','望子成龙']);
// 钱罐上留十二个刻度，钱币从父亲手里逐枚落下。
scene(58,59,'gleaners',c=>{
 c.floor();const p=family(c).dad(328,{face:'look'});field(c,740,395,.53,.91);p.p(.58,'give','smile');
 c.note(318,84,'帕特里修斯',c.T(58,'父亲'),sand,29);
 const t=c.T(58,'一点田地');p.p(t,'point','look');p.p(c.T(58,'并不'),'carry','worry',.76,{head:15});
 const jar=group(c.svg,520,407);path(jar,'M-42 -123H42L36 -106Q83 -52 46 0H-46Q-83 -52 -36 -106Z',sky,3,'rgba(90,119,127,.24)');
 oval(jar,0,-123,44,7,sky,2);const save=c.T(59)-.91;c.on(jar,save-.35,.6);
 p.p(save,'give','look');p.gesture(c.tl,save+.4,3.28,.13,2.31);p.sweat(c.tl,save+1.45,1.63);
 for(let j=0;j<12;j++){
  const a=save+.14+j*.262,g=group(c.svg);coin(g,0,0,11);
  c.on(g,a,.14);c.follow(g,u=>{
   const v=clamp((u-a)/.74),x=487+22*(j%4),y=395-22*Math.floor(j/4);
   return [428+(x-428)*v,257+(y-257)*v*v-36*Math.sin(v*Math.PI),360*v];
  });
  path(jar,'M78 '+(-4-j*10)+'h'+(j%3===2?20:9),wood,1.5);
  c.on(dot(c.svg,590,403-j*10,3.7,GOLD),a+.45,.23);
 }
 c.note(741,227,'攒一年',c.T(59,'攒一年'),GOLD,33);
});
scene(60,61,'dehooch',c=>{
 c.floor();const p=c.actor(237,269,{face:'smile',beard:true,c:jade}),q=family(c).son(730,{f:-1,face:'look'});
 const t=c.T(60,'罗曼尼亚努斯');p.w(.32,375,2.15);q.w(1.61,560,1.79);
 c.note(359,76,'罗曼尼亚努斯',t,sand,28);
 const gave=c.T(60,'援助');p.p(gave-1.15,'give','smile');q.p(gave-.82,'give','look');
 const g=c.on(coin(c.svg),t-.65,.44);
 c.follow(g,u=>mix(wrist(p,1,0,-9),wrist(q,1,0,-9),ease((u-gave+.43)/.93)));
 p.p(gave+1.04,'stand','smile');q.p(gave+1.26,'carry','smile');
 c.on(volume(c.back,765,285,1.33),c.T(61,'别的书'));
 q.p(c.T(61,'感谢')-.46,'bow','content',.74);p.yes(c.T(61,'感谢')+.16);
});
// 猪、粮与亲戚的借款在同一个书包里汇成学费。书包最终跟着少年走。
scene(62,63,'harvest',c=>{
 c.floor();const p=family(c).son(606,{pose:'carry',face:'look'}),d=family(c).dad(349,{pose:'think',face:'neutral'});
 const pig=c.on(FIG22H.pigG(c.back,148,Y,1.16),.23);
 const wheat=group(c.back,202,275);
 for(let j=-1;j<=1;j++){
  const stem=group(wheat,0,0,22*j);
  path(stem,'M0 0V-91',sand,2.2);
  for(let m=0;m<6;m++)oval(stem,6*(m%2?1:-1),-36-m*9,5,10,GOLD,1.7,soil);
 }
 c.on(wheat,.64);const bag=group(p.root);p.hold(bag,1,0,23);
 box(bag,-32,-18,64,49,wood,soil,5);path(bag,'M-32 -14L0 5L32 -14 M-12 -18V-24H12V-18',GOLD,2);
 const cash=c.on(sheet(c.back,435,133,.57),c.T(63,'卖了粮'));
 const sales=[[pig,'卖了猪',148,378],[wheat,'卖了粮',202,211],[cash,'亲戚',435,133]];
 d.p(c.T(63),'give','look');p.p(c.T(63),'stand','look',.52,{a1:36,e1:52});
 for(const [g,word,x,y] of sales){
  const a=c.T(63,word);c.off(g,a,.43);const n=group(c.svg);coin(n,0,0,12);
  c.on(n,a,.29);c.follow(n,u=>{
   const v=clamp((u-a)/1.22),[xx,yy]=mix([x,y],wrist(p),v);return [xx,yy-91*Math.sin(v*Math.PI),180*v];
  });c.off(n,a+1,.35);
 }
 const t=c.T(63,'凑够');p.p(t,'carry','happy');d.p(t,'wave','smile');d.waveHand(c.tl,t+.63,1.66);
 school(c,862,t+.4,1.08);p.w(c.T(63,'把孩子')-.47,693,1.56,{amp:.11});
});
pair(64,64,'hands','望子成龙','父母盼望孩子有出息，','肯为孩子吃苦也是一种爱。',[64,'肯为孩子']);
question(65,66,'prayer',[65,'奥古斯丁没有说这是坏事。'],[66,'父亲盼的是什么样的出息？']);
scene(67,68,'philosopher',c=>{
 c.floor(145,844);const p=c.actor(451,266,{pose:'carry',beard:true,extra:{head:22},face:'look'});
 const quill=group(p.root);p.hold(quill,1,4,-3);path(quill,'M-9 12L18 -34Q43 -43 38 -65Q12 -49 18 -34Z',sand,2.3,soil);
 const top=284;box(c.svg,488,top,280,15,wood,soil);for(const x of [512,724])box(c.svg,x,top+15,17,119,wood,soil);
 path(c.svg,'M499 283L520 265H648L639 283Z',sand,1.9,'#765f43');
 const t=c.T(67,'突然');c.touch(p,1,.14,t,sec=>[511+7*sec,264+3.6*Math.sin(10*sec)],.48);
 p.p(t,'think','look',.65,{a1:41,e1:85,head:-16});c.note(736,135,'向谁说？',c.T(68),GOLD,37);
 p.yes(c.T(68)+.45);
});
pair(69,69,'prayer','读《忏悔录》','写给读者的自传？','这是一篇对神说的话。',[69,'这是一篇']);
paper(70,71,'letter');
scene(72,73,'sunbeams',c=>{
 c.floor();const p=c.actor(382,252,{pose:'pray',beard:true,face:'content'});
 const t=c.T(72,'对神');lift(c,p,t-.34);
 const l=c.actor(164,199,{face:'look',appear:c.T(72,'同时')-.13,c:jade}),r=c.actor(837,222,{face:'look',appear:c.T(72,'同时')+.46,f:-1});
 l.p(c.T(72,'听见'),'think','look');r.yes(c.T(72,'听见')+.3);
 p.p(c.T(73),'pray','content');l.p(c.T(73,'同类')-.3,'pray','smile');r.p(c.T(73,'同类')-.28,'pray','smile');
});
together(72,'忏悔录  ·  卷二第三章','我愿在你面前，向我的同类、向人类讲述。');
// 一句话说给父亲听。从孩子到父亲再到家人，桌上每一只碗的边缘依次泛起光圈。
scene(74,75,'breakfast',c=>{
 c.floor();const {dad,mom}=family(c),p=c.child(208,198,{face:'worry'}),d=dad(811,{f:-1,face:'look'}),m=mom(570,{f:-1,face:'neutral'}),q=c.child(417,222,{f:-1,face:'look'});
 p.w(.27,231,1.49);d.p(.69,'think','look');q.p(1.51,'cross','look');
 const table=group(c.svg);for(const x of [342,674])box(table,x,343,17,77,wood,soil);box(table,310,323,413,20,wood,soil);
 const bowls=[339,684,573,416];
 for(const x of bowls){
  path(table,'M'+(x-27)+' 299q28 48 54 0Z',sand,2.5,slate);oval(table,x,299,27,6,sand,1.7,soil);
 }
 const t=c.T(74,'认错');p.p(t-.91,'bow','sad',.67);p.say(t-.22,1.8,'sad');
 d.p(c.T(75,'父亲'),'give','smile');d.yes(c.T(75,'说的'),2);
 const listen=c.T(75,'一家人');m.p(listen,'think','look');q.p(listen+.55,'pray','content');m.yes(listen+1.34);
 for(const [j,a] of [t,c.T(75,'父亲'),listen,listen+.54].entries()){
  const ring=oval(c.svg,bowls[j],298,29,7,GOLD,2.7);c.on(ring,a,.24);
  c.move(ring,a+.16,1.2,{attr:{rx:46,ry:21}});c.off(ring,a+.76,.72);
 }
 p.p(c.T(75,'学到'),'stand','smile');c.pulse(q,c.T(75,'学到'));
});
words(76,76,'luther',[76,'label','路德与加尔文'],[[76,'拉丁文'],'main','Coram Deo'],[[76,'意思'],'key','在神面前']);
scene(77,77,'study',c=>{
 const p=readAlong(c,414);c.floor();const t=c.T(77,'神面前');c.sun(721,153,181,t-.68);
 p.p(.29,'give','smile');p.p(t,{head:-20},'look',.7);p.p(c.T(77,'写书'),'carry','content',.91,{head:24});p.yes(c.T(77,'也是'));
 c.on(sheet(c.back,701,302,1.17),c.T(77,'写书'),.81);
});
together(77,'在神面前','人一生的每一件事，都是在神面前做的。');
pair(78,79,'letter','奥古斯丁的预想','虽则我的著作可能仅仅落在','极少数人手中。',[78,'极少数']);
// 从一册向远方铺开的扇面，每本书的中心都沿同一张圆弧移动。
scene(80,81,'abbey',c=>{
 const p=readAlong(c,500,1,216);c.floor(161,842);
 const t=c.T(80,'一千六百年');c.note(498,61,'一千六百年后',t,sand,26);p.p(t+.39,{head:-19},'look');
 const a=c.T(80,'许许多多');trace(c,c.back,'M142 318 Q500 -95 858 318',t+1.05,2.1,jade,1.9);
 for(let j=0;j<=8;j++){
  const v=j/8,x=142+716*v,y=318-826*v*(1-v);
  const g=group(c.back);volume(g,0,0,.67);c.on(g,a+j*.264,.42);
  c.follow(g,u=>{const r=ease((u-a-j*.264)/1.26);return [500+r*(x-500),137+(y-137)*r,(1-r)*20+8*(v-.5),.56+.44*r]});
 }
 p.p(c.T(81),'give','smile');p.p(c.T(81,'我们今天'),'carry','content',.74,{head:15});p.yes(c.T(81,'一句一句'));
 c.pulse(p,c.T(81,'读它'));
});
// 书信先封好，再穿过三道经线。收信人展开信纸，另外两位读者才抬头。
scene(82,83,'paulprison',c=>{
 c.floor();const p=c.actor(167,252,{beard:true,pose:'carry',face:'look'}),q=c.actor(814,231,{f:-1,face:'look'});
 const g=group(c.svg),paper=sheet(g,0,0,.64),cover=group(g);
 box(cover,-36,-23,72,46,sand,soil,2);path(cover,'M-35 -22L0 5L35 -22',GOLD,2.4);
 const write=c.T(82,'书信'),seal=c.T(82,'私人信'),send=c.T(83,'求情'),end=c.T(83,'全世界');
 c.on(g,write-.76,.49);p.p(write,{head:24},'look');p.p(seal-.56,'give','smile');c.off(paper,seal-.4);c.on(cover,seal-.4);
 const world=group(c.back,500,221);for(const r of [43,107,157])oval(world,0,0,r,157,jade,1.6);oval(world,0,0,157,51,jade,1.6);
 c.on(world,send-.92,.76,.59);q.p(end-.66,'give','look');
 c.follow(g,u=>{const v=ease((u-send)/(end-send+.46)),[x,y]=mix(wrist(p,1,6,-10),wrist(q,1,-8,-14),v);return [x,y-102*Math.sin(Math.PI*v),-14*Math.sin(2*Math.PI*v)]});
 c.off(cover,end+.38);c.on(paper,end+.41);q.p(end+.92,'carry','smile',.68,{head:17});
 const a=readAlong(c,373,1,149),b=readAlong(c,624,-1,149);
 a.show(c.tl,end-.08,.66);b.show(c.tl,end+.35,.66);a.p(end+.59,{head:0},'smile');b.p(end+.96,{head:2},'smile');
});
question(84,84,'melencolia',[84,'可是为什么要讲述呢？'],[[84,'丢人'],'讲这些丢人的事有什么用？']);
book(85,85,'prayer','卷二 · 第三章','为了使我和所有的读者想想，我们该从多么深的坑中向你呼号。');
scene(86,86,'sierra',c=>{
 const p=c.actor(313,242,{pose:'think',face:'look'});c.floor(91,438);
 path(c.back,'M438 420L482 453H738L789 421H920',wood,3.5);
 const t=c.T(86,'坑有多深');p.w(.42,389,1.14);p.p(t-.43,'bow','worry');
 trace(c,c.back,'M428 308Q580 300 600 405L609 438M590 421L609 438L619 415',t,.94,sand);
 p.p(c.T(86,'怎样'),'kneelUp','look',.88);c.sun(617,132,158,c.T(86,'怎样'));
});
verse(87,87,'ninth','诗篇 130:1','耶和华啊，','我从深处向你求告！');
verse(88,89,'sierra','诗篇 40:2','他从祸坑里，从淤泥中，把我拉上来，','使我的脚立在磐石上，','使我的脚步稳当。');
// 同一口蓄水池，两个镜头使用相同的井壁、绳结和脚下淤泥。绳子长度直接由人物高度给出。
function cistern(c,up){
 const shaft=group(c.back);path(shaft,'M93 107H322L354 431H666L698 107H912',wood,4.5);
 for(let j=0;j<8;j++){
  const h=124+37*j;path(shaft,'M'+(323+j*3.6)+' '+h+'h-48 M'+(697-j*3.6)+' '+h+'h49',wood,1.75);
 }
 const dropped=up ? .01 : c.T(90,'系下去'),stuck=up?0:c.T(91,'陷在');
 const rise=up ? c.T(92,'从坑里') : 0;
 const p=c.actor(510,185,{face:'worry',beard:true,pose:'give',st:{jump:up?-7:144}});
 const line=path(c.svg,'M530 74V295',GOLD,4);
 const cord=group(c.svg);path(cord,'M-31 -6L-7 4L29 -5M-30 1L0 10L27 2',wood,3.8);
 c.follow(cord,u=>{
  const [x,y]=p.chestAt(p.st);line.setAttribute('d','M572 62L'+(x+34)+' '+(y+1));return [x,y];
 });
 const mud=group(c.svg,510,407);
 path(mud,'M-148 -16Q-102 -30 -33 -17T150 -19V23H-151Z',clay,2,soil);
 for(let j=0;j<7;j++)oval(mud,-123+j*41,4+j%2*7,17,3,wood,1.3);
 const hold=(p,i,t0,t1,h)=>c.touch(p,i,t0,t1,()=>{const [x,y]=p.chestAt(p.st);return [x+36,y-h]});
 if(!up){
  c.on(line,c.T(90,'绳子')-.57);c.on(cord,c.T(90,'绳子')-.52);
  p.p(.43,'think','sad');p.to(c.tl,dropped,2.35,{jump:5},'power2.inOut');p.p(dropped,'give','worry');
  hold(p,1,dropped,dropped+2.72,22);p.p(c.T(91,'没有水'),'shrug','worry');p.to(c.tl,stuck,1.14,{jump:-7},'power1.out');
  p.p(stuck,'give','sad');c.note(168,231,'没有水',c.T(91,'没有水'),sand,26);c.note(168,278,'只有淤泥',c.T(91,'只有淤泥'),clay,27);
 }else{
  const rags=group(c.svg);path(rags,'M-22 -9L-9 7L5 1L17 6L27 -9L14 0L-2 -5L-9 0Z',sky,3.3,jade);
  c.follow(rags,u=>p.chestAt(p.st));c.on(rags,c.T(92,'破布')-.79);
  p.p(.1,'give','look',.67,{head:-23});hold(p,1,.35,c.end+.31,28);hold(p,2,1.08,c.end+.32,15);
  p.to(c.tl,rise-.43,2.11,{jump:223},'power1.inOut');p.p(rise+.46,{head:-9},'smile');
  c.sun(636,122,116,rise);
 }
}
scene(90,91,'rainy',c=>cistern(c,false));
scene(92,92,'dawn',c=>cistern(c,true));
// 全幅一：地底的三十三盏灯。
scene(93,97,'study',c=>{});
pair(98,99,'sierra','地下七百米','一个人知道自己在哪里，','他会拼命地呼救。',99);
scene(100,101,'prayer',c=>{
 const p=c.actor(491,231,{pose:'bow',face:'worry',beard:true});c.floor(219,782);
 const t=c.T(100,'读者');const q=c.actor(319,177,{face:'sad',f:1,appear:t-.3,c:jade}),r=c.actor(685,194,{f:-1,face:'worry',appear:t+.27,c:sand});
 const down=c.T(100,'很深');trace(c,c.back,'M136 62L216 421H792L865 62',down-.53,2.41,wood,3.4);
 p.p(down,'kneel','sad');q.p(down+.31,'bow','worry');r.p(down+.49,'think','worry');
 const up=c.T(101,'真心');p.p(up-.96,'kneelUp','look',1);r.p(up,'pray','content');q.p(up-.39,'pray','content');
 c.sun(519,81,164,up-1.03);
});
paper(102,103,'prayer');
pair(104,104,'grace','谁离神的耳朵最近？','不是最会说话的人，','是真心忏悔的人。',[104,'真心忏悔']);
scene(105,105,'sierra',c=>{
 c.floor();const p=c.actor(312,252,{beard:true,pose:'carry',face:'look'});
 p.p(.4,'give','look');p.say(.71,1.36);lift(c,p,c.T(105,'至高'));
 p.p(c.T(105,'名为圣者'),'kneelPray','content',1.04);
});
together(105,'以赛亚书 57:15','因为那至高至上、永远长存、','名为圣者的如此说。');
verse(106,107,'sunbeams','以赛亚书 57:15','我住在至高至圣的所在，','也与心灵痛悔谦卑的人同居，','要使谦卑人的灵苏醒，','也使痛悔人的心苏醒。');
// 两次禁食、十中取一。计数只出现在法利赛人那一侧，税吏始终留在人群之外。
scene(108,109,'dewitte',c=>{
 c.floor();const p=c.actor(378,267,{beard:true,face:'neutral'}),q=c.actor(853,204,{f:-1,face:'sad',c:jade});
 const t=c.T(108,'圣殿');p.w(.34,469,2.29);q.w(t-.33,782,1.64);
 trace(c,c.back,'M117 408V201Q117 44 270 44H730Q883 44 883 201V408',t-.66,2,wood,2.4);
 p.p(c.T(108,'法利赛人'),'pray','content');q.p(c.T(108,'税吏'),'bow','sad');
 p.p(c.T(109),'up','smile');p.say(c.T(109,'说自己'),2.14,'smile');p.yes(c.T(109,'两次'));
 const two=c.T(109,'禁食');for(let j=0;j<7;j++){
  const x=168+j*33;const n=box(c.back,x,197,23,31,wood,slate);
  c.on(n,two-1+j*.14);if(j===1||j===4)c.move(n,two+.12*j,.31,{attr:{fill:GOLD}});
 }
 const tenth=c.T(109,'十分之一');
 for(let j=0;j<10;j++){
  const n=coin(c.back,177+j%5*46,284+Math.floor(j/5)*41,16);
  c.on(n,tenth-2.35+.135*j,.31);
  if(j===9){c.move(n,tenth-.5,.68,{y:385});c.spark(361,385,tenth+.18,22)}
 }
 p.p(tenth-.65,'open','smile');q.p(tenth-.56,'pray','worry');
});
scene(110,111,'prayer',c=>{
 c.floor();const p=c.actor(244,252,{face:'content',pose:'up',beard:true});
 const q=c.actor(765,225,{face:'sad',f:-1,c:jade});p.fade(c.tl,.52,.29,.99);
 const t=c.T(110,'捶着胸');q.p(c.T(110,'举目'),'bow','sad',.8);q.p(t-.51,'pray','worry');
 c.touch(q,1,t-.27,t+1.84,u=>{
  const [x,y]=q.chestAt(q.st);return [x-4-11*(1+Math.cos((u-t)*8)),y];
 },.25);q.p(c.T(111)+.68,'kneelPray','sad',1.16);q.tears(c.tl,c.T(111)+1,1.38);c.pulse(q,c.T(111),13);
});
together(110,'路加福音 18:13','神啊，开恩可怜我这个罪人！');
verse(112,112,'dawn','路加福音 18:14','这人回家去比那人倒算为义了。');
scene(113,114,'gleaners',c=>{
 c.floor();const p=c.actor(254,245,{pose:'pray',face:'content'}),tree=treeG(c.back,708,Y,246);
 c.on(tree.g,.22,.72);p.p(.75,'think','look');
 const t=c.T(113,'遵照信仰');p.p(t,'stand','smile');p.w(t+.17,536,2.47);
 p.p(c.T(114,'结出')-.91,'reachUp','look',.77);
 tree.fruits.forEach((n,j)=>c.on(n,c.T(114,'结出')-.47+j*.21,.47));p.p(c.T(114,'果子')-.22,'give','happy');
});
words(115,116,'calvin',[115,'label','加尔文论信心  ·  大意'],[116,'line','使人称义的唯独是信心，'],[[116,'可是'],'line','可是使人称义的信心'],[[116,'从来'],'key','从来不是孤单的。']);
paper(117,118,'angelus');
scene(119,119,'dehooch',c=>{
 c.floor();const p=family(c).dad(461,{pose:'carry',face:'smile'});purse(c,p,.1);
 const a=c.actor(208,213,{face:'look'}),b=c.actor(675,229,{f:-1,face:'smile',dress:true,c:jade});
 const t=c.T(119,'邻居');a.p(t,'give','happy');a.say(t+.3,1.51);b.yes(t+.49,2);
 p.p(c.T(119,'家里不富'),'bow','content');p.p(c.T(119,'还肯'),'give','smile');
 school(c,857,c.T(119,'供儿子')-.33,.94);
 b.turn(c.tl,c.T(119,'供儿子'),1);b.p(c.T(119,'大城市'),'point','smile');a.yes(c.end-1.14);
});
// 家里那扇亮窗慢慢移到校门边。钥匙转动时，租房的短牌换成学区房。
scene(120,121,'dehooch',c=>{
 c.floor();const {mom,son}=family(c);const p=mom(307,{face:'look'}),q=son(463,{face:'smile'});
 p.p(.29,'think','look');q.p(.8,'point','smile');school(c,837,1,1.32);
 const t=c.T(120,'学校旁边'),house=roof(c,129,.28,1.08);
 p.p(t-1.12,'stand','smile');q.w(t-1.16,663,2.06);p.w(t-.83,415,1.29);
 c.move(house,t-1.13,2.32,{x:410});
 const rent=c.note(562,240,'租房陪读',c.T(120,'租房子'),jade,25);
 const k=group(c.svg);oval(k,-21,0,13,13,GOLD,3);path(k,'M-8 0H32V11 M18 0V11',GOLD,4);
 const buy=c.T(121,'砸锅卖铁');c.follow(k,u=>[561,166,90*ease((u-buy)/1.21)]);
 c.on(k,c.T(121,'有远见')-.42);c.off(rent,buy,.48);p.p(buy,'give','look');
 c.note(561,240,'学区房',c.T(121,'也要买')-.5,GOLD,27);q.turn(c.tl,buy,-1);q.p(buy+.53,'think','look');
});
paper(122,122,'money');
scene(123,123,'money',c=>{
 c.floor();const p=c.actor(218,242,{c:jade,pose:'give',face:'neutral'}),d=family(c).dad(743,{face:'smile'});
 const t=c.T(123,'舍不得');purse(c,p,.19);p.p(t-.43,'cross','frown');p.turn(c.tl,t+.44,-1);
 const q=c.actor(486,204,{face:'look',appear:t+.36});q.p(c.T(123,'人眼里'),'point','smile');
 const good=c.T(123,'模范');d.turn(c.tl,t+.43,-1);d.p(good-.71,'bow','smile');
 c.note(727,101,'模范',good-.77,GOLD,35);q.yes(good-.72);
});
pair(124,124,'prayer','两个眼光','人所称赞的，','神怎么看？',[124,'神的眼光']);
scene(125,126,'samuel',c=>{
 c.floor();const p=c.actor(189,238,{beard:true,face:'neutral'});p.w(.26,449,2.47);
 const horn=group(p.root);p.hold(horn,1,3,-9);path(horn,'M-8 9Q27 10 22 -42L41 -38Q26 24 -8 12Z',sand,2.4,soil);
 p.p(c.T(125,'膏立'),'carry','look');const t=c.T(125,'看见');
 const q=c.actor(770,319,{f:-1,face:'smile',appear:t-.37});q.w(t+.17,680,1.15);
 p.p(t+.24,{head:-24},'wow');c.note(425,111,'耶西的长子  ·  以利押',t+.45,sand,25);
 p.p(c.T(126),'give','smile');p.yes(c.T(126,'一定'),2);q.p(c.T(126,'一定'),'bow','content');
});
verse(127,128,'david','撒母耳记上 16:7','不要看他的外貌和他身材高大，我不拣选他。','因为，耶和华不像人看人，','人是看外貌，耶和华是看内心。');
paper(129,129,'v_youth');paper(130,131,'angelus');
// 儿子在讲台上说话，声纹向左边父亲眼前展开。讲台背后另一边，一颗心落入了荒土。
scene(132,133,'cicero',c=>{
 c.floor();const {dad,son}=family(c),d=dad(189,{face:'look'}),p=son(506,{f:-1,pose:'stand',face:'smile'});
 const podium=group(c.svg);box(podium,414,328,110,91,wood,soil);box(podium,398,304,139,24,sand,slate);
 const t=c.T(132,'娴于辞令');d.p(.55,'think','look');p.p(c.T(132,'儿子'),'point','smile');p.say(t-.23,2.78);p.gesture(c.tl,t,2.12,.38,1.3);
 for(let j=0;j<4;j++){
  const n=path(c.svg,'M434 202Q407 222 434 246',GOLD,3);
  c.on(n,t+.54*j,.19);c.move(n,t+.54*j,1.15,{x:-153});c.off(n,t+.54*j+.68,.47);
 }
 d.p(c.T(132,'有前途')-.41,'give','happy');d.yes(c.T(132,'有前途')+.15,2);
 const land=c.T(133,'不在乎'),heart=group(c.svg);c.on(heartGold(heart,0,0,18),land);
 c.follow(heart,u=>{const v=ease((u-land-.44)/1.8),[x,y]=mix(p.chestAt(p.st),[773,368],v);return [x,y-112*Math.sin(v*Math.PI)]});
 field(c,765,408,land,.78);p.p(land+.37,'tense','worry');p.turn(c.tl,land+1.4,1);
 thorn(c,704,395,land+1.25,1.04);thorn(c,843,386,land+1.92,.83);
 d.p(land+1.42,'cross','content');p.p(c.T(133,'洁净')-.56,'bow','sad');
});
scene(134,135,'harvest',c=>{
 const p=c.actor(285,254,{face:'look'});c.floor();const t=c.T(134,'一块地');
 p.p(.17,'think','look');field(c,654,404,t-.22,1.22);p.p(t,'point','look');
 p.w(t+.95,427,1.51);p.p(c.T(135,'你们'),'kneel1','smile',.76);
 seedling(c,612,389,c.T(135,'神所')-.59,1.62);seedling(c,741,406,c.T(135,'耕种')-.37,.83);
});
together(134,'哥林多前书 3:9','你们是神所耕种的田地。');
// 全幅二：一粒种子的四种去处。
scene(136,138,'study',c=>{});
verse(139,139,'grace','箴言 4:23','你要保守你心，胜过保守一切，','因为一生的果效是由心发出。');
verse(140,141,'augchild','路加福音 2:52','耶稣的智慧和身量，','并神和人喜爱他的心，','都一齐增长。');
scene(142,142,'mother',c=>{
 const p=c.child(502,217,{face:'look'});c.floor();
 c.on(volume(c.back,244,253,1.22),.13);p.p(.19,'think','smile');
 for(let j=0;j<7;j++)c.on(path(c.back,'M590 '+(412-42*j)+' h'+(j%2?22:34),wood,2.3),c.T(142,'身体')+.08*j);
 p.p(c.T(142,'身体'),'stand','smile',.47);p.p(c.T(142,'和神'),'reachUp','content');c.sun(611,122,132,c.T(142,'和神'));
 const t=c.T(142,'和人'),q=c.child(764,185,{face:'look',f:-1,appear:t-.42,c:jade});
 q.w(t,653,.87);q.p(t+.33,'give','smile');p.p(t,'give','happy');c.pulse(p,c.T(142,'不少')-.42);
});
// 一排白键上浮出信纸。每一页顺着同一条弧线来到父亲和儿子之间，叠成家书。
scene(143,144,'letter',c=>{
 const p=c.actor(175,246,{face:'look',pose:'carry'}),q=c.actor(829,207,{f:-1,face:'look'});c.floor();
 const t=c.T(143,'傅雷'),key=c.T(143,'钢琴'),send=c.T(143,'写了');
 c.note(177,102,'傅雷',t,sand,26);p.p(t,'give','smile');
 c.note(824,139,'傅聪',c.T(143,'傅聪'),jade,26);q.p(key-.34,'give','look');q.gesture(c.tl,key+.23,2.54,.22,2.35);
 const piano=group(c.back,565,301);box(piano,-6,-6,209,103,wood,slate);
 for(let i=0;i<14;i++)box(piano,i*14,0,14,85,ink,light,1);
 for(const i of [1,2,4,5,6,8,9,11,12,13])box(piano,i*14-4,0,8,46,ink,ink,1);
 c.on(piano,key-.38);const b=c.T(144,'编成');
 for(let i=0;i<6;i++){
  const a=send-1.13+.35*i;const g=group(c.svg);sheet(g,0,0,.62);
  c.on(g,a,.24);c.follow(g,u=>{
   const v=ease((u-a)/1.55);return [672+i*15-(229+15*i)*v,307-55*v-151*Math.sin(Math.PI*v),-25*Math.sin(Math.PI*v)-13+4*i];
  });c.off(g,b+.1*i,.51);
 }
 c.on(volume(c.svg,436,245,1.43),b+.16,.8);c.note(437,131,'傅雷家书',b+.15,GOLD,29);q.p(b,'carry','smile');p.yes(b+.58);
});
words(145,146,'oldman',[145,'label','傅雷写给儿子的信  ·  大意'],[146,'key','先做人'],[[146,'然后'],'line','然后才是做艺术家、做音乐家'],[[146,'最后'],'line','最后才是做钢琴家']);
scene(147,147,'letter',c=>{
 c.floor();const p=c.actor(336,253,{pose:'carry',face:'look'}),q=c.actor(685,219,{pose:'think',face:'look',f:-1});
 const t=c.T(147,'认错');p.p(t-.74,'give','sad');q.p(t+.39,'give','look');
 const n=group(c.svg);sheet(n,0,0,.68);c.follow(n,u=>mix(wrist(p,1,9,-26),wrist(q,1,-9,-26),ease((u-t-.32)/1.93)));
 p.p(c.T(147,'严厉'),'bow','sad',.86);q.p(c.T(147,'粗暴'),'carry','worry',.84,{head:14});
 p.p(c.T(147,'对不起'),'pray','sad');q.p(c.T(147,'孩子'),{head:1},'smile');
});
paired(148,148,'oldman','两位父亲',[148,'傅雷','先做人',[148,'先做人']],[[148,'奥古斯丁'],'奥古斯丁的父亲','口才',[148,'口才']]);
pair(149,149,'angelus','这块心地的主人','唯一的，真正的，','良善的主人。',[149,'良善的']);
scene(150,151,'harvest',c=>{
 c.floor();const {mom,dad,son}=family(c),p=dad(128,{face:'look'}),q=mom(844,{f:-1,face:'look'}),r=son(381,{face:'smile'});
 p.p(.65,'point','smile');q.p(.89,'give','smile');
 const t=c.T(150,'是神的');c.sun(538,118,129,t-.24);r.p(t-.49,'up','content');p.p(t,'pray','content');q.p(t+.13,'pray','content');
 field(c,605,402,t,.81);p.w(c.T(151),225,1.47);q.w(c.T(151),782,1.22);
 q.p(c.T(151,'替神'),'kneel1','look');p.p(c.T(151,'管理'),'give','smile');r.p(c.T(151,'管理'),'stand','look');
 seedling(c,568,386,c.T(151,'管理')-.81,1.23);
});
scene(152,152,'dehooch',c=>{
 c.floor();const p=c.actor(293,245,{pose:'give',face:'look'});p.w(.21,454,1.62);
 const t=c.T(152,'建造房屋');const g=roof(c,672,t-.24,2.14);
 p.p(t,'reach','look');p.sweat(c.tl,t+.32,1.28);p.p(c.T(152,'建造的人'),'bow','tired');
 c.off(g,c.T(152,'枉然')-.82,.91);p.p(c.T(152,'枉然'),'kneel','sad',.64);
});
together(152,'诗篇 127:1','若不是耶和华建造房屋，建造的人就枉然劳力。');
// 成绩与方向提示迅速退下。枯枝与年轮慢慢让路，最后一株小苗从原地长出。
scene(153,153,'gleaners',c=>{
 c.floor();const p=family(c).dad(264,{face:'look',pose:'give'});
 const score=c.on(sheet(c.back,563,245,1.23),.13);
 const arrow=trace(c,c.back,'M713 245H839M810 217L839 245L810 273',c.T(153,'前途'),.58,sky);
 p.p(c.T(153,'前途'),'point','look');const t=c.T(153,'荒了'),years=c.T(153,'很多年');
 c.off(score,t-.21);c.off(arrow,t+.33);field(c,604,395,t,1.05);
 const thorns=[thorn(c,534,368,t,.73),thorn(c,657,369,t+.21,.71)];
 p.w(t-.5,431,1.82);p.p(t+1.21,'kneel1','worry',.93);p.gesture(c.tl,years-.65,2.35,.49,1.04);
 for(let i=0;i<6;i++)c.on(oval(c.back,588,147,23+12*i,17+8*i,wood,1.7),years-1.26+.28*i,.49,.79);
 thorns.forEach((n,j)=>c.off(n,years+.33*j,.86));seedling(c,584,368,years+.38,1.03);
 p.p(c.T(153,'重新'),'give','content',1.1);
});
words(154,154,'study',[154,'label','卷二第三章  ·  前十二句'],[[154,'三句话'],'key','三句话']);
words(155,156,'harvest',[155,'label','一  ·  望子成龙'],[[155,'付出'],'line','父亲付出了很大的代价。'],[[156,'只在乎'],'line','只在乎儿子会不会说话，'],[[156,'不在乎'],'answer','不在乎儿子的心是不是荒芜了。']);
words(157,158,'prayer',[157,'label','二  ·  讲述的缘由'],[[157,'在你面前'],'line','在你面前，向我的同类讲。'],[158,'line','让我们知道，我们是从多么深的坑中'],[[158,'向神呼求'],'answer','向神呼求。']);
pair(159,159,'sunbeams','三  ·  离神的耳朵最近的人','真心忏悔，','照着信仰生活。',[159,'照着']);
scene(160,160,'harvest',c=>{
 c.floor();const {son,dad}=family(c),p=son(352,{pose:'stand',face:'smile'}),d=dad(774,{f:-1,face:'look'});
 field(c,519,402,.28,.83);c.pulse(p,.44);p.p(.87,'give','smile');d.p(c.T(160,'父母'),'kneel1','content');
 seedling(c,545,386,c.T(160,'田地')-.47,1.25);p.yes(c.T(160,'管理'));
});
words(161,161,'study',[161,'label','留给自己的问题'],[161,'line','我也在想……']);
question(162,163,'mother',[162,'如果有人问我的孩子，或者问我的父母，'],[[162,'最在乎'],'你家最在乎的是什么？'],[163,'你们会怎么回答？']);
// 预告。家门并没有关，荆棘已从脚边长到头顶以上。
scene(164,165,'v_youth',c=>{
 c.floor();roof(c,735,.27,1.7);
 const p=family(c).son(289,{face:'neutral'});p.w(c.T(164,'第三章'),487,2.63);
 c.note(332,77,'下次  ·  第三章中篇',.39,sand,27);
 p.p(c.T(164,'闲在家里')-.64,'sitFloor','tired',1.16);
 const t=c.T(165,'荆棘');
 for(const [j,x] of [374,607,262,689,537].entries())thorn(c,x,415,t-.84+.48*j,[.85,1.26,1.8,2.14,2.42][j],j%2?wood:clay);
 p.p(t,'hugKnees','worry');p.p(c.T(165,'头顶')-.39,{head:-38},'wow',.61);
 p.p(c.T(165,'没有一人'),'face','sad',1.05);
});
scene(166,167,'g_monica',c=>{
 c.floor();const {dad,mom,son}=family(c),p=dad(198,{face:'neutral'}),q=mom(777,{f:-1,face:'worry'}),r=son(455,{f:-1,face:'look'});
 p.p(c.T(166,'父亲'),'point','smile');p.p(c.T(166,'高兴')-.43,'open','happy');
 const t=c.T(166,'母亲');r.turn(c.tl,t-.46,1);q.w(t-.63,613,1.17);p.fade(c.tl,t,.41);
 q.p(t+.47,'give','worry');q.say(c.T(166,'私下里'),1.23,'worry');r.p(c.T(166,'叮嘱')-.41,'think','look');
 r.yes(c.T(167)-.12);r.p(c.T(167)+.46,'wave','smile');r.waveHand(c.tl,c.T(167)+.87,1.35);
});
