// 卷二第三章中。母亲说话用暖金，伙伴间的应和用赭红。两种声音跟着少年走出家门。
const milk='#f1e5ce', rust='#e39980', jade='#9bccc2', dusk='#979bab', navy='#262431';
const paper=(a,b,art='study')=>book(a,b,art,'卷二 · 第三章',window.bookText.slice(a,b+1).join(''));
function heading(a,b,art,tag,line,main,at=b){
 words(a,b,art,[a,'label',tag],[a,'line',line],[at,'answer',main]);
}
function box(g,x,y,width,height,stroke=wood,fill=navy,rx=3,w=2.4){
 return mk('rect',{x,y,width,height,stroke,fill,rx,'stroke-width':w},g);
}
function trace(c,g,d,color,t,dur,w=2.8){
 const mark=path(g,d,color,w),len=mark.getTotalLength();
 mark.setAttribute('stroke-dasharray',len+' '+len);
 mark.setAttribute('stroke-dashoffset',len);
 c.move(mark,t,dur,{attr:{'stroke-dashoffset':0}});
 return mark;
}
function mother(c,x,o={}){
 return c.actor(x,257,{c:milk,dress:true,veil:GOLD,face:'worry',...o});
}
function son(c,x,o={}){
 return c.actor(x,229,{hair:true,face:'look',...o});
}
function house(c,x,t,k=1.7){
 const g=c.on(FIG22H.homeG(c.back,x,Y,k),t,.76);
 g.lit(c.tl,t+.49);
 return g;
}
function pages(g,x,y,k=1){
 const b=group(g,x,y,0,k);
 path(b,'M-56 -20 Q-28 -30 0 -12 Q28 -30 56 -20 V21 Q24 15 0 32 Q-24 15 -56 21Z',wood,3,'#49332c');
 path(b,'M-52 -25 Q-19 -31 0 -15 Q19 -31 52 -25 V15 Q22 10 0 28 Q-22 10 -52 15 Z M0 -15 V28',GOLD,2.1,'#66503e');
 for(let i=0;i<3;i++)path(b,'M-44 '+(-15+i*9)+'q19 -2 35 7 m18 0 q16 -9 35 -7',milk,1.45);
 return b;
}
function reader(c,x=320,h=263,o={}){
 const p=c.actor(x,h,{pose:'carry',face:'look',extra:{head:18},...o});
 const b=group(p.root);
 pages(b,0,0,h/320);
 p.hold(b,2,9,-13,-6);
 return p;
}
// 每道弧从说话人唇边出发。受话人转身以后，声波仍然向原处落。
function voice(c,a,b,t,color=GOLD,n=3,span=1.42){
 const d=a.cur.x<b.cur.x?1:-1;
 for(let j=0;j<n;j++){
  const ts=t+.31*j,arc=path(c.back,'M0 -21 Q'+(13*d)+' 0 0 21',color,3);
  c.on(arc,ts,.27,.93);
  c.follow(arc,u=>{
   const [x,y]=a.headAt(a.st),[z,w]=b.headAt(b.st),q=clamp((u-ts)/span);
   const lead=x+1.31*a.HR*d,stop=z-1.2*b.HR*d;
   return [lead+q*(stop-lead),y+6+q*(w-y-6)-19*Math.sin(Math.PI*q),0,.53+.66*q];
  });
  c.off(arc,ts+span-.33,.37);
 }
}
function skyRays(c,x,y,t,dx=376){
 for(let j=0;j<4;j++){
  const offset=j*15;
  const ray=trace(c,c.back,'M'+(x-10)+' '+(y+offset)+'l'+(-dx+offset*1.8)+' '+(99+offset),GOLD,t+.15*j,1.19,2.1);
  c.move(ray,t+1.6,.9,{opacity:.34});
 }
 c.sun(x,y,128,t);
}
// 主枝顺着贝塞尔曲线从土里伸出。每组侧刺等枝梢长过接点才展开。
function thorn(c,par,x,y,h,d,t,dur=2.25,col=rust){
 const bush=group(par,x,y);
 const stem=trace(c,bush,`M0 0 C${d*.74} ${-h*.36} ${-d*.55} ${-h*.61} ${d} ${-h}`,col,t,dur,4.6);
 const len=stem.getTotalLength();
 for(let j=0;j<7;j++){
  const k=(j+1)/8,dir=(j%2?1:-1)*Math.sign(d);
  const at=t+Math.acos(1-k*2)/Math.PI*dur;
  const p=stem.getPointAtLength(len*k),s=1-k*.64;
  const twig=group(bush,p.x,p.y);
  trace(c,twig,`M0 0 q${dir*39*s} -7 ${dir*61*s} ${-s*54}`,col,at,.46,2.8);
  trace(c,twig,`M${dir*32*s} ${-15*s} l${dir*20*s} -2 M${dir*36*s} ${-18*s} l${dir*-1} -18`,col,at+.23,.27,2.1);
 }
 return bush;
}
function grow(c,x,y,h,t){
 const n=sprout(c.back,x,y,h,{c:leaf});
 gsap.set(n,{scale:.02,svgOrigin:x+' '+y});
 c.move(n,t,1.21,{scale:1,svgOrigin:x+' '+y});
 return n;
}

// 回看上一讲。父亲筹钱铺出的路以书本收尾，下一页问那块地还好吗。
scene(0,2,'study',c=>{
 c.floor();
 const p=reader(c,233,269),t=c.T(1),u=c.T(2,'为了供');
 p.p(.16,'carry','smile',.48,{head:0});p.say(.52,1.53);
 const n=c.note(630,230,'卷二 · 第三章',t,milk,32);
 const m=c.note(630,291,'前十二句',t+.45,GOLD,40);p.p(t+.23,'point','look');p.yes(t+1.35);
 c.off(n,u-.65);c.off(m,u-.65);p.p(c.T(2),'carry','worry',.73,{head:17});
 const road=trace(c,c.back,'M327 405 C450 386 595 271 811 281',wood,u,2.82,2.4);
 for(let j=0;j<9;j++){
  const pt=road.getPointAtLength(road.getTotalLength()*j/9);
  const coin=group(c.svg);
  oval(coin,0,0,14,8,GOLD,2,'#765129');path(coin,'M-8 0H8',GOLD,1.5);
  const at=u+j*.34;
  c.follow(coin,s=>[pt.x,pt.y-65*(1-ease((s-at)/.54)),(j%2?1:-1)*45*(1-ease((s-at)/.54))]);
  c.on(coin,at,.27);
 }
 c.on(pages(c.svg,817,215,1.35),c.T(2,'迦太基'));
 c.note(816,136,'迦太基',c.T(2,'迦太基'),jade,26);
 p.p(c.T(2,'代价')-.51,'bow','sad',.83);
});
bg(2,'g_carthage');
paired(3,4,'g_school','上一讲  ·  父亲的盼望',[3,'只求','娴于辞令',[3,'娴于辞令']],[4,'不管','心地是否荒芜',[4,'心地']]);
scene(5,6,'g_monica',c=>{
 c.floor(130,870);
 const f=c.actor(292,265,{beard:true}),m=mother(c,728,{f:-1,appear:c.T(6,'母亲')});
 f.p(c.T(5,'主角'),'wave','smile');f.waveHand(c.tl,c.T(5,'父亲'),.94,.52);
 const t=c.T(6,'浴室'),u=c.T(6,'心里');
 f.p(t,'open','happy');f.hop(c.tl,t+.44,12,1);
 c.note(290,94,'高兴',t+.48,GOLD,34);c.pulse(m,u);
 m.p(u,'pray','worry',.74);c.note(722,94,'担忧',u,jade,34);
});
words(7,8,'prayer',[7,'label','奥古斯丁  ·  忏悔录'],[[7,'唉'],'key','唉，只能怨我自己！'],[8,'note','卷二第三章  ·  中篇十三句']);
paper(9,10,'gleaners');paper(11,12,'rome');paper(13,14,'tavern');paper(15,16,'abbey');
paper(17,18,'monica_s');paper(19,21,'wanderer');paper(22,23,'mother');paper(24,25,'monica_l');
paper(26,27,'v_youth');paper(28,29,'hands');
paired(30,31,'study','第三章中篇  ·  两段',[[30,'前五句'],'前五句','父母的反应',[30,'父亲']], [31,'后八句','神借母亲说话',[31,'一直']]);

// 一册书从手中落到桌上。门外野枝先越过桌面，接着超过少年的头顶。
scene(32,33,'g_school',c=>{
 c.floor();const p=son(c,451,{pose:'carry',extra:{head:15}});
 const t=c.T(32,'辍学'),u=c.T(33,'情欲'),v=c.T(33,'高出');
 const b=pages(c.svg,0,0,.8),wrap=group(c.svg);wrap.appendChild(b);
 const desk=group(c.back);box(desk,498,316,170,12,wood,'#6a4939');
 path(desk,'M515 329V419 M650 329V419',wood,6);c.on(desk,.23);
 c.follow(wrap,s=>[...mix(wrist(p,1,7,-14),[572,290],ease((s-t+.6)/1.02)),0]);
 p.p(t-.86,'give','sad',.72);c.touch(p,1,t-.8,t+.74,()=>[547,301]);
 p.p(t+.38,'relax','tired',.94);
 const home=house(c,196,c.T(33),1.62);
 p.w(c.T(33)+.46,362,1.78);
 for(let j=0;j<5;j++)thorn(c,c.back,470+j*78,Y,240+64*Math.sin(j*.87),j%2?-81:83,u-.94+j*.24,2.37);
 p.turn(c.tl,u-.46,1);p.p(v-.48,'reachUp','wow',.78);c.move(home,v,.92,{opacity:.42});
 p.p(c.T(33,'没有一人'),'tense','worry',.87);p.sweat(c.tl,c.T(33,'没有一人'),.8);
});
bg(33,'gleaners');
words(34,35,'bible',[34,'label','十六岁这一年'],[34,'big','闲在家中'],[35,'note','箴言  ·  第二十四章']);
verse(36,37,'harvest','箴言 24:30–31','我经过懒惰人的田地、无知人的葡萄园，','荆棘长满了地皮，刺草遮盖了田面，','石墙也坍塌了。');
// 田埂在少年身后绕成一颗心，荆棘跟着那条线长进心里。
scene(38,39,'gleaners',c=>{
 c.floor();const p=son(c,279);
 for(let j=0;j<4;j++)trace(c,c.back,'M'+(415+j*61)+' 401l109 -87',wood,.19+j*.14,.72,2.1);
 const br=group(c.svg);
 for(let j=0;j<4;j++)thorn(c,br,477+79*j,383,111+j*21,26-j*9,c.T(38,'荆棘')-.51+.14*j,1.34);
 p.p(c.T(38,'地不种'),'point','look');p.p(c.T(38,'人不做'),'think','worry');
 const t=c.T(38,'心里');
 trace(c,c.back,'M618 414C560 358 355 224 451 122Q526 59 618 160Q708 59 785 122C879 224 674 358 618 414',GOLD,t-.63,2.38,3.6);
 c.move(br,t-.1,1.54,{scale:.63,svgOrigin:'610 140'});c.pulse(p,t);
 c.move(br,c.T(39),.92,{opacity:.38});p.p(c.T(39),'bow','sad');c.note(622,206,'闲',c.T(39,'最大的罪'),milk,54);
});
bg(39,'david');
function coronet(c,p,t){
 const g=group(p.headG,0,-p.HR*.92,0,p.HR/34);
 path(g,'M-28 2L-32 -26L-13 -15L0 -33L14 -15L33 -26L28 2Z',GOLD,2.6,'#725435');
 path(g,'M-28 -5H28',GOLD,2);dot(g,0,-16,3,milk);return c.on(g,t,.38);
}
scene(40,41,'david',c=>{
 c.floor();const king=c.actor(206,247,{beard:true,face:'look'});coronet(c,king,.32);
 const t=c.T(40,'列王'),u=c.T(41,'差派');
 king.p(t,'pointUp','look');king.say(t+.38,1.18,'neutral');king.p(u,'point','talk');king.p(u+1.37,'relax','neutral');
 for(let j=0;j<3;j++){
  const p=c.actor(476+j*141,187+j*5,{face:'neutral',pose:'stand',f:-1,appear:.52+j*.31,c:j?dusk:milk});
  const s=group(p.root);path(s,'M0 80V-116L-7 -98H7L0 -116',wood,2.7);p.hold(s,1);
  p.p(t,'carry','look',.7);p.yes(u+.3+j*.14);p.w(u+1.04-j*.18,720+109*j,2.53,{amp:.44});
 }
});
together(40,'撒母耳记下 11:1  节选','过了一年，到列王出战的时候，','大卫又差派约押，率领臣仆和以色列众人出战。');
// 出城的足迹与宫顶上徘徊的足迹，往相反方向走。
scene(42,44,'david',c=>{
 c.floor();const king=c.actor(280,236,{beard:true,pose:'sitFloor',face:'tired'});coronet(c,king,.15);
 const set=group(c.back);
 path(set,'M140 420V188L192 140L244 188V250H395V188L447 140L499 188V420 M222 217V262M412 217V262',wood,3.1);
 c.note(727,155,'耶路撒冷',c.T(42,'耶路撒冷'),milk,29,set);
 for(let j=0;j<9;j++)c.on(oval(set,541+j*45,367-6*j+8*(j%2),11,5,wood,1.6,wood),c.T(42,'打仗')+.21*j);
 king.p(c.T(42,'留在'),'hugKnees','sleep',.83);c.off(set,c.T(43),.86);
 const t=c.T(43,'太阳平西'),s=group(c.back);
 c.on(s,t);oval(s,770,132,48,48,GOLD,1.9,'#d59355');c.move(s,t,5.68,{x:43,y:159,opacity:.46});
 const bal=group(c.back);path(bal,'M105 325H914 M105 336H914',wood,3.2);
 for(let j=0;j<14;j++)path(bal,'M'+(114+61*j)+' 336v78',wood,3.7);
 c.on(bal,t+1.94,.83,.68);
 king.p(c.T(43,'起来')-.56,'stand','look',.92);
 const u=c.T(43,'王宫');king.w(u,651,3.12);king.p(c.T(44),'tense','wow',.57);
 for(let j=0;j<7;j++)c.on(oval(c.back,292+53*j,414,11,4,milk,1.7),u+.59+j*.38,.27,.6);
});
bg(43,'sunset');
words(45,46,'station',[45,'label','美国司法部  ·  上学日'],[[45,'青少年'],'line','青少年暴力犯罪的高峰'],[46,'short','不是深夜'],[[46,'放学以后'],'key','下午三点到七点']);
scene(47,48,'schoolmistress',c=>{
 c.floor();const p=c.child(144,176,{hair:true});p.w(.23,336,1.89);
 p.p(c.T(47,'又没事做'),'shrug','yawn');
 const q=reader(c,740,237,{f:-1,beard:true,appear:c.T(48)});p.p(c.T(48),'think','look');
 const t=c.T(48,'以撒');c.note(707,110,'以撒 · 华兹',t,GOLD,29);
 q.p(t,'give','smile');q.say(t+.78,1.88);
 voice(c,q,p,t+.88,GOLD,4);p.w(c.T(48,'孩子们'),469,1.68);p.yes(c.T(48,'一句')-.52);
});
bg(48,'philosopher');
heading(49,49,'study','以撒 · 华兹  诗意转述','撒但总会给闲着的手','找点坏事去做。',[49,'找点']);
scene(50,51,'harvest',c=>{
 c.floor();const p=son(c,292,{pose:'think'});
 const weed=thorn(c,c.svg,556,Y,274,52,.57,6.22);
 for(let i=0;i<3;i++){
  const sun=group(c.back);oval(sun,0,0,29,29,GOLD,2.1,'#af7440');
  const t=.34+2.32*i;
  c.on(sun,t,.32,.83);c.off(sun,t+1.76,.48);
  c.follow(sun,u=>{const q=clamp((u-t)/2.23);return [402+433*q,224-146*Math.sin(Math.PI*q)]});
 }
 p.w(c.T(50,'荆棘'),460,1.71);p.p(c.T(51),'reach','look',.59);
 p.p(c.T(51,'可是'),'stand','worry');p.w(c.T(51,'可是')+.41,342,1.38);c.move(weed,c.end-.95,.68,{opacity:.83});
});
verse(52,52,'bible','箴言 29:15','杖打和责备能加增智慧，','放纵的儿子使母亲羞愧。');
paper(53,54,'rome');paper(55,56,'tavern');

// 公共浴室只以拱廊、蒸汽和交谈交代地点。
scene(57,58,'rome',c=>{
 c.floor();
 for(let j=0;j<3;j++){
  const x=118+j*258;
  trace(c,c.back,'M'+x+' 416V214a120 120 0 0 1 240 0V416',wood,.21+j*.25,1.61,4.1);
  const g=group(c.back);
  path(g,'M'+(x+68)+' 385q-36 -24 0 -54t0 -52 M'+(x+125)+' 394q-26 -18 0 -37t0 -35',jade,2.4);
  c.on(g,1.18+j*.37,.5,.58);c.move(g,1.79+j*.41,2.33,{y:-72,repeat:4,yoyo:true});
 }
 const f=c.actor(355,257,{beard:true,face:'smile'}),p=son(c,649,{f:-1});
 f.p(c.T(57,'聊天'),'point','smile');f.say(c.T(57,'聊天')+.21,1.72);voice(c,f,p,c.T(57,'聊天')+.4,jade);
 p.yes(c.T(57,'交朋友'),2);p.p(c.T(58),'open','smile');p.w(c.T(58)+1.09,507,1.4);
 f.p(c.T(58,'看见'),'give','happy',.87,{a1:109,e1:0});p.p(c.T(58,'儿子'),'stand','smile',.72);
});
scene(59,59,'mother',c=>{
 c.floor(122,871);house(c,790,.1,1.24);
 const f=c.actor(170,266,{beard:true,face:'smile'}),m=mother(c,569,{f:-1,face:'look'});
 f.w(.06,358,1.13);f.p(c.T(59,'告诉'),'cradle','happy');
 const t=c.T(59,'我们快');f.say(t,1.59,'happy','talkh');m.p(t+.76,'think','worry');
 c.say(383,43,314,394,163,'快要抱孙子了！',t,GOLD);
});
scene(60,61,'cradle',c=>{
 c.floor(85,894);const a=c.actor(220,261,{beard:true,pose:'think'}),b=son(c,515,{f:-1,face:'smile'});
 a.p(c.T(60,'父亲'),'open','smile');b.yes(c.T(60,'长大'));
 const t=c.T(60,'抱孙子');a.p(t,'cradle','content');a.p(c.T(60,'不是罪'),'give','smile');
 b.turn(c.tl,c.T(61),1);b.p(c.T(61)+.55,'reach','happy');
 const k=c.child(857,134,{f:-1,face:'happy',appear:c.T(61)+.3});k.w(c.T(61)+.68,661,1.94);
 k.p(c.T(61,'你看见'),'reachUp','happy');k.hop(c.tl,c.end-1.24,19,1);a.p(c.end-1.47,'open','happy');
});
together(60,'诗篇 128:6  节选','愿你看见你儿女的儿女！');
heading(62,62,'tavern','问题在哪？','奥古斯丁说，那是一种','醉后的狂喜。',[62,'醉后']);
// 父亲靠尺看身量，心里的荆棘却从同一把尺上穿出去。
scene(63,64,'v_youth',c=>{
 c.floor();const f=c.actor(245,269,{face:'smile',beard:true}),p=son(c,498);
 const rule=group(c.back);path(rule,'M599 420V98',milk,2.6);
 for(let i=0;i<17;i++)path(rule,'M599 '+(420-i*20)+'h'+(i%4?14:29),milk,2);
 c.on(rule,.2);
 const h=c.T(63,'身体');f.w(.38,357,1.65);
 f.p(h-.77,'reachUp','smile',.81);
 trace(c,c.svg,'M449 180H627',GOLD,h-.22,.68,2.6);c.note(747,183,'身量',h,GOLD);
 c.touch(f,1,h-.55,h+1.65,()=>[454,182]);p.p(h,'stand','smile',.68,{head:-11});
 f.p(c.T(63,'有后'),'open','happy');const t=c.T(64,'儿子');
 f.w(c.T(64),212,1.78);
 const [x,y]=p.chestAt();c.pulse(p,t);
 thorn(c,c.back,x+25,y,211,112,t-.23,2.05);
 thorn(c,c.back,x-10,y,175,-71,t+.04,2.11);
 p.p(c.T(64,'荆棘'),'tense','worry');
 c.note(757,103,'心地',c.T(64,'高过')-.38,rust);p.sweat(c.tl,c.end-1.6,.7);
});
heading(65,65,'portrait','父亲看见了什么','看见一个男人，','没有看见一个灵魂。',[65,'没有看见']);
scene(66,67,'creation',c=>{
 c.floor();const p=c.actor(333,248,{face:'look',pose:'reachUp',beard:true});
 skyRays(c,666,74,.24,259);
 const tree=treeG(c.back,775,Y,245);c.on(tree.g,.83);
 p.p(c.T(66,'狂喜'),'open','happy');
 const t=c.T(66,'忘却');p.p(t,'stand','look');p.w(t+.31,570,2.38);
 tree.fruits.forEach((g,i)=>c.on(g,t+.54+i*.23,.37));
 p.p(c.T(67,'爱受造物')-.61,'reach','smile',.86);c.pulse(p,c.T(67,'爱受造物'));
});
verse(68,69,'bible','罗马书 1:25  节选','他们将神的真实变为虚谎，','去敬拜事奉受造之物，','不敬奉那造物的主。');
// 四个词各写在一张纸上。举牌的人都齐了，孩子的位置留空。
scene(70,71,'avenue',c=>{
 c.floor();c.note(500,78,'上海  ·  人民公园',.28,milk,28);
 const a=c.actor(172,228,{face:'look',beard:true}),b=c.actor(797,227,{face:'look',f:-1,dress:true});
 a.w(c.T(70,'每到'),257,1.42);b.w(c.T(70,'周末'),717,1.41);
 const t=c.T(71,'举着');
 a.p(t-.46,'give','look');b.p(t-.26,'give','look');
 for(const [j,p] of [a,b].entries()){
  const sign=group(p.root),g=group(sign);
  if(j)g.setAttribute('transform','scale(-1 1)');
  box(g,-66,-119,132,124,wood,'#433735',5,2.6);
  path(g,'M-51 -58H51',wood,1.42);
  p.hold(sign,1,6,-6);c.on(sign,t-.41+j*.14);
  const txt=j?['工作','收入']:['年纪','学历'];
  txt.forEach((v,i)=>c.note(0,-89+i*62,v,c.T(71,v),milk,26,g));
  p.yes(c.T(71,'对象')-.71+j*.32);
 }
 const place=group(c.back);oval(place,486,402,62,11,jade,2.3);path(place,'M486 401v-77 M458 334l28 -10 27 10',jade,2.2);c.on(place,c.T(71,'替儿女')-.52);
});
scene(72,72,'dehooch',c=>{
 c.floor();const f=c.actor(253,256,{beard:true,pose:'think'}),m=mother(c,495,{f:-1,pose:'pray'});
 const h=house(c,772,c.T(72,'心愿'),1.85);f.p(c.T(72,'心愿'),'point','smile');
 m.turn(c.tl,c.T(72,'看着'),1);m.p(c.T(72,'成家'),'cradle','content');f.p(c.end-1.62,'open','happy');
 c.move(h,c.end-1.5,1,{opacity:.8});
});
words(73,74,'grace',[73,'label','一个家的盼望'],[[73,'可是'],'line','如果只是传宗接代，'],[74,'line','只是孩子成家立业，'],[[74,'不爱你'],'answer','那就是不爱你而爱受造物。']);
// 先举起婚戒，后伸手把书移到前头。两只圆环仍在后面等。
scene(75,76,'g_school',c=>{
 c.floor();const f=c.actor(234,261,{beard:true,pose:'cradle',face:'smile'});
 const rings=group(c.svg,576,256);
 oval(rings,-38,0,56,56,GOLD,4.6);oval(rings,38,0,56,56,milk,4.6);
 path(rings,'M17 -59L38 -74L59 -59',milk,3.1);c.on(rings,c.T(75,'盼着'));
 f.p(c.T(75,'抱孙子'),'open','happy');f.p(c.T(75,'后面'),'think','worry');
 const t=c.T(76,'结婚');f.p(c.T(76),'point','frown');
 const b=pages(c.svg,827,259,1.38);c.on(b,c.T(76));
 c.move(rings,t-.43,1.69,{x:792,y:311,opacity:.44});c.move(b,t-.43,1.69,{x:509,y:244});
 f.p(t+.77,'give','look');c.note(504,148,'前途',c.T(76,'耽误'));
});
// 全幅场景一　心中的宫殿
scene(77,78,'study',c=>{});
verse(79,80,'bible','约翰福音 14:23  节选','人若爱我，就必遵守我的道；','我父也必爱他，','并且我们要到他那里去，与他同住。');
verse(81,81,'abbey','以弗所书 2:22','你们也靠他同被建造，','成为神借着圣灵居住的所在。');
heading(82,83,'monica_l','留意这个“开始”','已经开始建造','神是一点一点建造她的。',[83,'一点一点']);

// 童年的莫妮卡。酒杯沿她的腕骨运动，每次倾斜都显出更多的酒。
function wine(c,x){
 const p=c.child(x,205,{face:'look',dress:true,hair:false,pose:'carry'});
 const cup=group(p.root);p.hold(cup,1,1,-4);
 path(cup,'M-20 -38L-15 1Q0 9 15 1L20 -38Z',milk,2.4,'#663b36');
 const fill=path(cup,'M-14 -8H14V0H-14Z',rust,1.7,rust);
 path(cup,'M15 -29q25 -4 13 18l-13 3',milk,2);
 return {p,cup,fill};
}
scene(84,85,'milkmaid',c=>{
 c.floor();
 const jar=group(c.back,751,417);
 path(jar,'M-40 -192H40 Q12 -149 58 -114Q102 -71 47 0H-47Q-102 -71 -58 -114Q-12 -149 -40 -192Z',wood,3,'#674438');
 path(jar,'M-56 -111Q0 -92 56 -111 M-73 -81Q0 -60 73 -81 M-40 -183H40',wood,2);
 const {p,fill}=wine(c,193);p.w(c.T(84,'母亲'),395,2.62);
 const label=c.note(545,126,'卷九  ·  童年的莫妮卡',.28,milk,29);c.off(label,c.T(85));
 p.w(c.T(85)+.29,573,1.16);p.p(c.T(85,'打酒')-.62,'give','look',.65);
 const t=c.T(85,'偷偷');
 p.p(t-.31,'think','worry',.69,{a1:32,e1:130});p.p(t+.62,'carry','look',.54);
 c.move(fill,t+1.06,.63,{attr:{d:'M-15 -26H15V0H-15Z'}});
 p.p(c.T(85,'一天比')-.19,'think','smile',.75,{a1:32,e1:130});p.p(c.end-.86,'carry','neutral',.64);
});
scene(86,87,'tavern',c=>{
 const {p,fill}=wine(c,573);c.floor();c.move(fill,.14,.7,{attr:{d:'M-16 -34H16V0H-16Z'}});
 p.p(c.T(86,'喝下')-.31,'think','smile',.77,{a1:32,e1:130});
 const t=c.T(86,'女仆');p.p(t-.37,'carry','wow');p.turn(c.tl,t, -1);
 const maid=c.actor(163,252,{dress:true,c:jade,face:'angry',appear:t-.38});maid.w(t,338,1.17);
 maid.p(c.T(86,'吵架'),'point','angry');maid.say(c.T(86,'骂她'),1.33,'frown','talkf');
 voice(c,maid,p,c.T(86,'骂她')-.26,rust);
 const u=c.T(87,'刺痛');p.p(u-.42,'tense','sad');p.blush(c.tl,u);
 maid.p(u+.34,'stand','neutral');p.turn(c.tl,c.T(87,'从此'),1);p.p(c.T(87,'再也'),'relax','sad',.93);
});
scene(88,88,'abbey',c=>{
 c.floor();const p=mother(c,348,{face:'look'});
 const prickle=thorn(c,c.svg,501,Y,118,-28,.05,.81);
 const t=c.T(88,'拔掉');p.p(t-1.05,'kneel1','worry',.71);c.touch(p,1,t-.88,t+.54,()=>[471,317]);
 p.p(t+.07,'stand','content',.85);c.move(prickle,t,.76,{y:323,rotation:14});c.off(prickle,t+.54,.6);
 grow(c,504,Y,77,t+.47);house(c,728,t+.13,1.91);
});
words(89,90,'g_baptism',[89,'label','奥古斯丁的父亲'],[[89,'望教者'],'key','望教者'],[90,'line','正在学道，准备受洗'],[[90,'还不算'],'note','还不算正式的基督徒']);
scene(91,92,'g_monica',c=>{
 c.floor();const f=c.actor(301,261,{beard:true,face:'frown'}),m=mother(c,686,{f:-1});
 const t=c.T(91,'脾气');c.note(301,94,'帕特里修斯',c.T(91,'父亲'),milk,27);
 f.p(t-.38,'point','angry');f.shakeBody(c.tl,t,.95,.66);f.say(t+.21,1.52,'frown','talkf');
 voice(c,f,m,t,rust,5);m.p(t+.31,'tense','worry');f.p(c.T(91,'不忠'),'cross','frown');
 m.p(c.T(92,'回忆'),'bow','sad',.94);m.p(c.T(92,'母亲')+.76,'pray','worry',.74);f.p(c.end-1.72,'relax','tired');
});
scene(93,94,'prayer',c=>{
 c.floor();const f=c.actor(301,261,{beard:true,face:'tired'}),m=mother(c,686,{f:-1});
 m.w(.33,548,1.52);const t=c.T(93,'心平气和');
 m.p(t,'give','smile');m.say(t+.29,1.79);voice(c,m,f,t+.27);f.p(t+.93,'think','look');f.yes(c.T(93,'讲道理')+.32);
 const u=c.T(94,'祷告');m.p(u-.44,'kneelPray','content',.92);skyRays(c,753,103,u,376);
 f.p(c.T(94,'去世'),'pray','worry');f.p(c.T(94,'信了主')-.48,'kneelPray','content',.94);
});
verse(95,97,'letter','彼得前书 3:1  节选','你们作妻子的要顺服自己的丈夫；','这样，若有不信从道理的丈夫，','他们虽然不听道，','也可以因妻子的品行被感化过来。');
// 祷告留在画面中间。妻子的两滴泪向相反方向落下，涟漪各接住一个人。
scene(98,99,'monica_s',c=>{
 const m=mother(c,493,{pose:'pray',face:'sad',look:0});c.floor();
 const start=c.T(98,'很多眼泪')-.43; m.p(start-.4,'kneelPray','sad',.76);
 for(let i=0;i<2;i++){
  const sign=2*i-1,x=496+sign*281,t=start+i*.78;
  const drop=path(c.svg,'M0 -13 Q17 9 0 13Q-17 9 0 -13Z',sky,2.2,jade);
  c.follow(drop,s=>{const [a,b]=m.headAt(m.st),q=clamp((s-t)/1.47);
   return [a+(x-a)*ease(q)+sign*12*(1-q),b+11+(386-b)*q*q,-32*sign*Math.sin(Math.PI*q),.72]});
  c.on(drop,t,.32);c.off(drop,t+1.27,.26);
  for(let j=0;j<3;j++){
   const ring=oval(c.svg,x,407,10,2,jade,1.82);
   const at=t+1.36+j*.33;c.on(ring,at,.31);c.move(ring,at,1.38,{attr:{rx:124,ry:13}});c.off(ring,at+.87,.55);
  }
 }
 const f=c.actor(215,226,{beard:true,appear:c.T(99,'丈夫')-.41}),p=son(c,777,{f:-1,appear:c.T(99,'儿子')-.52});
 const u=c.T(99,'神两个');f.p(u,'pray','content');p.p(u+.23,'pray','content');m.p(u,'kneelUp','content');c.sun(496,155,142,u-.4);
});

paper(100,101,'monica_l');
scene(102,102,'letter',c=>{
 c.floor();const p=reader(c,327,266);const t=c.T(102,'背着你');
 c.sun(732,149,103,.13);p.p(.23,'pointUp','look',.49);p.turn(c.tl,t,-1);
 p.p(t+.28,'carry','worry',.65,{head:21});
 c.note(703,260,'耶利米书',c.T(102,'出自'),milk,34);
 c.note(703,327,'第二章',c.T(102,'耶利米书')+.43,GOLD,27);
});
verse(103,104,'bible','耶利米书 2:27  节选','他们以背向我，不以面向我；','及至遭遇患难的时候却说：','起来拯救我们！');
// 脚还没有动，脸已经转过去。每一步都把上一组脚印留在身后。
scene(105,106,'wanderer',c=>{
 const p=son(c,360,{f:-1,pose:'pray',face:'content'});c.floor();
 c.sun(161,137,115,.15);
 for(let j=0;j<4;j++)trace(c,c.back,'M191 '+(148+17*j)+'l116 '+(66-5*j),GOLD,.36+.12*j,.82,2);
 p.p(c.T(105,'不是一下子'),'think','worry');
 const t=c.T(106,'转过身去'),u=c.T(106,'背对着神')+.66;
 p.turn(c.tl,t-.12,1,.77);p.p(t+.36,'stand','look');p.w(u,787,c.end-u-.25);
 for(let j=0;j<9;j++){
  const footprint=group(c.svg,363+45*j,412+j%2*10);
  oval(footprint,0,0,9,3,wood,1.2,wood);dot(footprint,12,0,2.3,wood);
  c.on(footprint,u+Math.acos(1-2*j/9)/Math.PI*(c.end-u-.25)+.11,.23);
 }
});
words(107,108,'monica_s',[107,'label','莫妮卡的担心'],[[107,'虔诚'],'key','虔诚的忧惧'],[108,'line','怕孩子吃亏？'],[[108,'而是怕'],'answer','怕孩子的灵魂离开神。']);
scene(109,110,'study',c=>{
 c.floor();const p=son(c,207);
 const table=group(c.back);box(table,533,301,308,17);path(table,'M547 318V420 M821 318V420',wood,5);
 for(let j=0;j<4;j++)box(table,720+j*21,210-11*(j%2),18,89+11*(j%2),wood,j%2?'#74463a':'#24413b');
 c.note(584,106,'英国  ·  1849 年 6 月',c.T(109,'一八四九年'),milk,31);
 p.p(c.T(109,'一个下午'),'think','look');p.w(c.T(109,'少年')-.53,467,2.47);
 const t=c.T(110,'翻开'),b=group(c.svg);pages(b,0,0,.86);
 c.follow(b,s=>[...mix([595,273],wrist(p,1,4,-11),ease((s-t+.51)/1.03)),0]);
 p.p(t-.62,'reach','look',.56);c.touch(p,1,t-.91,t+.48,()=>[581,282]);
 p.p(t+.25,'carry','look',.85,{head:22});p.yes(c.T(110,'读着'),1,5);
 c.sun(506,254,125,c.T(110,'读着'));p.p(c.T(110,'信了主')-.48,'carry','content',.8,{head:7});
});
// 两间房子相隔一百多公里。画面右边的门合上，左边的书还摊着。
scene(111,112,'prayer',c=>{
 c.floor();const p=reader(c,200,212,{hair:true}),m=mother(c,735,{f:-1});
 const door=group(c.back,557,414);box(door,0,-229,98,229,wood,'#533d33');
 const panel=group(door);box(panel,0,-226,96,226,GOLD,'#403131');dot(panel,81,-107,4.5,GOLD);
 gsap.set(panel,{scaleX:.19,svgOrigin:'0 0'});
 p.yes(.51,2,4);m.p(.4,'think','worry');
 const t=c.T(111,'一百多公里');
 trace(c,c.back,'M217 161Q445 20 719 127',wood,t-.62,1.54,2.8);
 c.note(450,71,'一百多公里',t,milk,32);
 const u=c.T(112,'关上门');m.w(c.T(111,'催促')-.49,690,1.13);m.p(u-.54,'reach','look');
 c.move(panel,u-.4,.93,{scaleX:1,svgOrigin:'0 0'});
 m.p(c.T(112,'祷告')-.29,'kneelPray','worry',.88);c.sun(279,247,107,c.T(112,'祷告'));
 m.p(c.T(112,'平安')-.96,'kneelPray','content',.8,{head:4});p.p(c.end-1.41,'carry','content',.77,{head:-5});
});
heading(113,113,'fankuan','那位十七岁的少年','后来到中国宣教的','戴德生',[113,'戴德生']);
scene(114,114,'prayer',c=>{
 c.floor(245,755);const m=mother(c,471,{pose:'think'});
 m.p(c.T(114,'忧惧'),'bow','sad',.78);m.p(c.T(114,'最好的出路'),'kneelPray','content',1.24);
 skyRays(c,739,103,c.T(114,'变成')-.32,221);
});
together(114,'母亲的祷告','母亲的忧惧，最好的出路是变成祷告。');
words(115,115,'study',[115,'label','转折'],[115,'big','唉，只能怨我自己！']);
// 指向别处的箭头沿原来的笔画折返，最后一截停在自己胸前。
scene(116,117,'portrait',c=>{
 const p=son(c,405);c.floor();
 const a=c.T(116,'父亲'),b=c.T(116,'家里');
 p.p(a-.43,'pointUp','look');const f=c.note(769,130,'父亲',a,milk,31),h=c.note(767,293,'家里',b,milk,31);
 const line=trace(c,c.back,'M523 221L700 132l-22 -4 M700 132l-9 21',wood,a,.91,3.1);
 p.p(b-.37,'point','worry');const line2=trace(c,c.back,'M516 268L702 288l-22 -15M702 288l-22 12',wood,b,.95,3.1);
 const u=c.T(117,'停住');p.p(u-.41,'tense','wow');p.p(c.T(117,'不对'),'think','worry');
 [f,h,line,line2].forEach(g=>c.off(g,c.T(117,'不能都'),.64));
 trace(c,c.back,'M773 210C815 339 653 394 438 286L467 284 M438 286L455 307',GOLD,c.T(117,'不能都'),2.06,3.4);
 p.p(c.T(117,'只能怨'),'pray','sad',.71);c.pulse(p,c.T(117,'我自己')-.37);
});
scene(118,119,'expulsion',c=>{
 c.floor();const p=c.actor(390,227,{pose:'bow',face:'worry'}),q=c.actor(747,225,{dress:true,f:-1,face:'sad'});
 const tree=treeG(c.back,148,Y,244);c.on(tree.g,.15);tree.fruits.forEach((g,i)=>c.on(g,.31+i*.13));
 p.p(c.T(118,'神问'),'tense','wow');p.p(c.T(119),'pointUp','worry');
 p.p(c.T(119,'女人')-.44,'point','frown');q.p(c.T(119,'女人'),'face','sad');
 const f=group(p.root);dot(f,0,-12,13,rust);path(f,'M0 -22q2 -16 13 -13',leaf,2.6);
 p.hold(f,2);c.on(f,c.T(119,'果子')-.6);p.p(c.T(119,'我就吃了')-.52,'carry','worry');
});
together(118,'创世记 3:12  节选','你所赐给我、与我同居的女人，','她把那树上的果子给我，我就吃了。');
scene(120,121,'expulsion',c=>{
 c.floor();const p=c.actor(303,250,{face:'look'});p.p(.17,'point','frown');
 const word=c.note(703,237,'女人',c.T(120,'女人')-.42,milk);
 p.p(c.T(120,'甚至'),'pointUp','worry');c.sun(652,117,119,c.T(120,'甚至'));c.off(word,c.T(121)-.32);
 const names=['原生家庭','社会','基因','压力'];
 names.forEach((s,j)=>{
  const t=c.T(121,s);p.p(t-.27,'point','frown',.43,{a1:94-j*9});
  const tag=c.note(475,156+j*67,s,t-.35,j%2?milk:GOLD,31);
  c.move(tag,t-.26,.85,{x:254},'power2.out');
 });
 p.p(c.end-1.03,'tense','worry');
});
bg(121,'station');
heading(122,122,'portrait','责任','这些都会影响人，','没有一样能替人担罪。',[122,'没有一样']);
verse(123,124,'bible','以西结书 18:20  节选','惟有犯罪的，他必死亡。','儿子必不担当父亲的罪孽，','父亲也不担当儿子的罪孽。');
scene(125,125,'g_school',c=>{
 c.floor();const f=c.actor(215,256,{beard:true,pose:'bow',face:'sad'}),p=son(c,681,{f:-1,pose:'point'});
 f.p(c.T(125,'有错'),'pray','sad');p.p(c.T(125,'可是'),'think','worry');p.w(c.T(125,'犯罪'),550,1.2);
 p.p(c.end-1.58,'bow','sad',.83);c.pulse(p,c.end-1.58);
});
together(125,'卷二  ·  第三章','唉，只能怨我自己！');
paper(126,126,'wanderer');
scene(127,128,'rain',c=>{
 const p=reader(c,254,255);c.floor();p.p(.55,'carry','look',.61,{head:16});
 const a=c.note(672,165,'一言不发',c.T(127,'一言不发'),milk,40);
 const b=c.note(672,248,'不声不响',c.T(127,'不声不响'),milk,40);
 const t=c.T(128,'收回');p.p(t-.6,'give','worry');[a,b].forEach((g,i)=>{
   c.move(g,t-.53+i*.2,1.03,{x:-319,y:81-71*i,opacity:0});
 });
 p.p(t+.56,'carry','wow',.58);c.note(657,192,'神沉默吗？',c.T(128,'我敢说'),GOLD,42);
});
question(129,130,'hands',[129,'这时你真的一言不发吗？'],[130,'还是我没有在听？']);
// 全幅场景二　听见之前，电波已经在
scene(131,132,'study',c=>{});
verse(133,133,'letter','希伯来书 1:1','神既在古时借着众先知，','多次多方地晓谕列祖，');
scene(134,134,'bible',c=>{
 c.floor();const p=reader(c,342,252,{face:'look'});
 p.p(c.T(134,'圣经')-.26,'carry','content',.72,{head:23});
 c.pulse(p,c.T(134,'良心'));skyRays(c,663,113,c.T(134,'环境')-.58,208);
 const q=c.actor(736,229,{f:-1,appear:c.T(134,'也借着')-.47,face:'smile'});
 q.p(c.T(134,'也借着'),'give','smile');voice(c,q,p,c.T(134,'也借着'),GOLD,2,.96);p.yes(c.end-.97);
});
scene(135,136,'mother',c=>{
 c.floor();const m=mother(c,277,{face:'smile'}),p=son(c,731,{f:-1});
 const t=c.T(135,'母亲');m.w(t-.45,378,1.67);m.p(c.T(135,'婢女'),'give','look',.75);
 m.say(c.T(135,'耳旁')-.44,1.86,'worry');voice(c,m,p,c.T(135,'耳旁')-.57,GOLD,4);
 p.p(c.T(135,'再三'),'cross','frown');p.turn(c.tl,c.T(136),1,.53);
 m.p(c.T(136,'借着母亲'),'pray','sad',.85);
});
together(135,'忏悔录  ·  卷二第三章','你通过我的母亲，你的忠心的婢女，','在我的耳边再三叮嘱。');
verse(137,137,'paulprison','哥林多后书 5:20  节选','所以，我们作基督的使者，','就好像神借我们劝你们一般。');
scene(138,140,'mother',c=>{
 c.floor();const m=reader(c,288,242,{dress:true,veil:jade}),p=c.child(638,166,{f:-1,face:'look'});
 c.note(635,137,'约翰 · 牛顿',c.T(138,'约翰'),milk,31);
 m.p(c.T(138,'母亲'),'give','smile');voice(c,m,p,c.T(138,'母亲')+.34);
 p.yes(c.T(139),2);m.fade(c.tl,c.T(139,'去世')-.29,0,1.17);p.p(c.T(139,'去世'),'bow','sad');
 const t=c.T(140,'那些经文');c.on(pages(c.back,335,275,1.21),t-.36);
 const seed=oval(c.svg,0,0,10,6,GOLD,1.6,wood);c.on(seed,t);
 const u=c.T(140,'心里');c.follow(seed,s=>{const q=ease((s-t)/(u-t));return [...mix([337,249],p.chestAt(p.st),q).map((v,i)=>i?v-91*Math.sin(q*Math.PI):v),90*q]});
 p.p(u-.61,'pray','content');c.pulse(p,u);c.off(seed,u,.46);
});
bg(140,'study');
// 船身倾斜时，船上的人随甲板俯仰。儿时听到的三道声波从浪里显现。
scene(141,141,'sea',c=>{
 const storm=c.T(141,'大风暴'),sink=c.T(141,'快要沉'),u=c.T(141,'那些话');
 const boat=group(c.svg);path(boat,'M-181 0H183L115 55H-123Z',wood,4,'#69432d');
 path(boat,'M-74 0V-218L-156 -69H-75 M-59 -213L64 -56H-59Z',milk,3,'#867053');
 const p=c.actor(589,140,{beard:true,pose:'tense',face:'worry'});boat.appendChild(p.outer);
 p.set(c.tl,0,{x:89,y:0});
 c.follow(boat,t=>{const q=ease((t-storm+.51)/1.36),z=ease((t-sink+.7)/1.55)*(1-ease((t-u)/1.67));
  return [526+19*Math.sin(t*1.8),299+q*15*Math.sin(t*3)+66*z,4*Math.sin(t*2)+q*10*Math.sin(t*3)+11*z]});
 for(let j=0;j<4;j++){
  const wave=group(j>1?c.svg:c.back,0,312+j*27);
  let d='M102 0'; for(let i=0;i<7;i++)d+='q30 -24 60 0t60 0';
  path(wave,d,j%2?sky:jade,3.7-j*.38);
  c.move(wave,.03,.77+j*.12,{x:j%2?-47:31,y:297+27*j,yoyo:true,repeat:11});
 }
 p.p(storm,'reach','wow');p.p(sink,'kneel','worry');p.p(u,'kneelPray','content',.9);
 for(let j=0;j<3;j++){
  const arc=path(c.svg,'M-14 -27 Q9 0 -14 27',GOLD,3.1);
  const t=u-.48+j*.46;c.on(arc,t,.32);c.off(arc,t+1.06,.37);
  c.follow(arc,s=>{const q=ease((s-t)/1.4);return [136+431*q,313-184*Math.sin(q*2.53),-27+42*q,1+.51*Math.sin(q*3.14)]});
 }
 c.sun(775,131,144,u+.11);
});
words(142,143,'gleaners',[142,'label','母亲的叮嘱'],[[142,'很多年'],'line','有时等了很多年，'],[[142,'才会'],'answer','才会在孩子心里发芽。'],[143,'short','那时，一句也没有进入我的心房。']);
scene(144,144,'harvest',c=>{
 const p=c.actor(218,235,{pose:'carry',beard:true});p.w(.16,336,1.23);p.p(c.T(144,'撒种')-.32,'give','look',.65);
 trace(c,c.back,'M163 432Q489 384 923 412',wood,.14,.94,3.3);
 const t=c.T(144,'种子'),u=c.T(144,'飞鸟');
 const bird=group(c.svg);path(bird,'M-35 -3Q-12 -11 6 -2Q19 -30 30 -9L43 -6L29 0Q9 26 -35 -3Z',milk,2.2,'#757079');
 const wing=path(bird,'M4 4Q-9 -44 -48 -49Q-35 -11 4 4Z',milk,2.2,'#626879');
 c.move(wing,u-1.2,.2,{scaleY:-.56,svgOrigin:'4 4',repeat:14,yoyo:true});
 c.follow(bird,s=>{const q=ease((s-u+.91)/2.41);return [428+389*q,151+232*Math.sin(Math.PI*q),39*Math.cos(Math.PI*q)]});
 c.on(bird,u-.83);
 for(let j=0;j<4;j++){
  const g=oval(c.svg,0,0,6,3,GOLD,1.5,GOLD);const at=t-.31+j*.08;c.on(g,at,.17);
  c.follow(g,s=>{const q=clamp((s-at)/1.1),[x,y]=wrist(p);return [x+(592+33*j-x)*q,y+(393-y)*q-68*Math.sin(Math.PI*q),83*q]});
  c.off(g,u+.18+j*.1,.19);
 }
 p.p(u,'think','look');
});
verse(145,146,'sermon','马太福音 13:19','凡听见天国道理不明白的，','那恶者就来，把所撒在他心里的夺了去；','这就是撒在路旁的了。');
scene(147,147,'paulathens',c=>{
 c.floor();const teacher=reader(c,244,258,{beard:true});
 teacher.p(c.T(147,'神对'),'pointUp','look');teacher.say(c.T(147,'先知说'),1.74);
 for(let j=0;j<3;j++){
  const p=c.actor(633+111*j,202-j*15,{f:-1,appear:.41+j*.34,c:j%2?jade:milk});
  p.w(c.T(147,'先知')-.57+j*.22,492+129*j,1.52);p.yes(c.end-1.14+.17*j);
 }
});
verse(148,149,'letter','以西结书 33:32  节选','他们看你如善于奏乐、','声音幽雅之人所唱的雅歌，','他们听你的话却不去行。');
heading(150,150,'study','两回事','听进耳朵','进入心房',[150,'进入']);
paper(151,152,'mother');
scene(153,155,'monica_l',c=>{
 c.floor();const p=son(c,691,{f:-1}),m=mother(c,331,{face:'look'});
 const sides=[123,877].map((x,j)=>c.actor(x,203,{f:j?-1:1,pose:'think',face:'look',c:dusk}));
 m.p(c.T(153,'非常关切'),'give','smile');
 for(let j=0;j<2;j++){sides[j].w(c.T(153,'私下')-.53,39+j*908,1.49);sides[j].fade(c.tl,c.T(153,'私下'),0,1.11)}
 m.w(c.T(154,'当众'),453,1.61);p.p(c.T(154,'也不是'),'think','look');
 m.p(c.T(155),'give','look');m.say(c.T(155,'认真地'),2.33,'worry');
 voice(c,m,p,c.T(155,'认真地'),GOLD,4,1.14);p.p(c.T(155,'跟儿子'),'cross','frown');p.turn(c.tl,c.end-.92,1);
});
scene(156,157,'bedroom',c=>{
 c.floor();const p=son(c,518,{f:-1}),f=c.actor(225,264,{beard:true,face:'worry'});
 f.p(c.T(156,'还不敢'),'tense','look');f.p(c.T(156,'谈性'),'think','worry');
 f.p(c.T(156,'难以开口'),'bow','sad');
 const t=c.T(157,'孩子');p.turn(c.tl,t,1);p.p(t+.38,'carry','look',.51,{head:17});
 const phone=group(p.root);box(phone,-15,-52,31,54,sky,'#34545e',5);path(phone,'M-8 -35H8M-8 -26H8M-8 -17H4',milk,1.51);
 p.hold(phone,1,2,-2,-9);c.on(phone,t+.31);
 const q=son(c,852,{f:-1,appear:t+.83,c:jade});q.w(t+1.12,721,1.14);q.p(c.T(157,'同学'),'point','grin');q.say(c.T(157,'同学')+.29,1.61,'grin');
 voice(c,q,p,c.T(157,'同学')+.13,rust);p.p(c.T(157,'常常'),'carry','worry');
});
verse(158,159,'solomon','箴言 31:3','不要将你的精力给妇女；','也不要有败坏君王的行为。');
scene(160,161,'letter',c=>{
 c.floor();const f=reader(c,252,245,{beard:true}),p=son(c,755,{f:-1});
 f.p(c.T(160,'父亲'),'give','look');p.w(c.T(160,'父亲')+.18,545,2.49);
 f.say(c.T(160,'反复'),2.49,'look');voice(c,f,p,c.T(160,'反复'),GOLD,4);
 p.p(c.T(160,'远离'),'think','worry');f.p(c.T(161),'carry','look',.74,{head:24});
 f.say(c.T(161,'与妇人'),2.54,'worry');f.p(c.T(161,'行这事的'),'point','look');voice(c,f,p,c.T(161,'行这事的'));
 p.p(c.end-2.35,'bow','sad');p.yes(c.end-1.44);
});
together(160,'箴言 6:32','与妇人行淫的，便是无知；','行这事的，必丧掉生命。');
paper(162,162,'v_youth');
scene(163,163,'games',c=>{
 c.floor();const p=son(c,321,{pose:'think'}),a=son(c,579,{f:-1,c:jade}),b=son(c,797,{f:-1,c:dusk});
 p.w(.18,408,1.25);p.p(c.T(163,'最怕'),'tense','worry');
 const t=c.T(163,'被人笑');a.p(t-.54,'point','laugh');b.p(t-.33,'open','laugh');
 a.shakeBody(c.tl,t-.34,.92,.49);b.hop(c.tl,t,12,1);voice(c,a,p,t-.53,rust,2,.81);
 p.blush(c.tl,t);p.p(t+.31,'face','sad');
});
scene(164,165,'solomon',c=>{
 c.floor();const king=c.actor(637,247,{f:-1,face:'look'});coronet(c,king,c.T(164,'罗波安')-.33);
 const elder=reader(c,206,241,{beard:true,c:dusk,appear:c.T(164,'所罗门')});
 c.note(632,87,'罗波安',c.T(164,'罗波安'),GOLD,30);
 king.p(c.T(164,'刚作王'),'open','smile');
 const p=c.actor(406,194,{pose:'kneel',face:'worry',appear:c.T(165)-.36});
 p.p(c.T(165,'百姓'),'kneelUp','worry');p.say(c.T(165,'求他'),1.56,'worry');king.p(c.T(165,'劳役'),'think','look');
 elder.p(c.T(165,'老臣们'),'point','look');elder.say(c.T(165,'劝他'),1.52,'look');voice(c,elder,king,c.T(165,'劝他')-.61);
});
// 十二个方块原为一体。议事时王转向少年，图块沿断线分为大小两组。
scene(166,167,'solomon',c=>{
 const king=c.actor(451,202,{f:-1,pose:'think'});coronet(c,king,.02);
 const s=c.actor(171,197,{beard:true,c:dusk,pose:'give'});c.floor();
 const land=group(c.back,445,92);
 const halves=[group(land),group(land)];
 for(let j=0;j<12;j++){
  const x=j%6-3,y=Math.floor(j/6);
  box(halves[x<2?0:1],x*39,y*37,38,36,wood,'#62503a',3,1.7);
 }
 s.p(c.T(166,'老年人'),'bow','sad');king.turn(c.tl,c.T(166,'主意'),1);
 const a=son(c,693,{f:-1,appear:c.T(166,'就和'),c:jade}),b=son(c,871,{f:-1,appear:c.T(166,'那些'),c:jade});
 a.p(c.T(166,'长大'),'point','smile');a.say(c.T(166,'长大')+.19,2.19);
 b.p(c.T(166,'面前'),'cross','grin');voice(c,a,king,c.T(166,'少年人')-.27,rust);king.yes(c.T(167),2);
 const t=c.T(167,'结果');
 trace(c,land,'M78 -9L69 13L82 29L71 48L83 61L78 80',rust,t-.52,.59,4.3);
 halves.forEach((g,i)=>c.move(g,t,.99,{x:i?96:-96,y:i?-19:14,rotation:i?6:-6}));
 king.p(t+.32,'open','wow');s.p(t+.28,'face','sad');
});
verse(168,168,'bible','箴言 15:5','愚妄人藐视父亲的管教；','领受责备的，得着见识。');
paper(169,170,'hands');
scene(171,172,'g_monica',c=>{
 c.floor();const p=son(c,682,{f:-1,pose:'cross',face:'frown'}),m=mother(c,292,{pose:'give'});
 m.say(c.T(171,'身上'),2.68,'worry');voice(c,m,p,c.T(171,'身上'),GOLD,4);
 p.turn(c.tl,c.T(171,'轻蔑')-.57,1,.59);p.p(c.T(171,'轻蔑'),'stand','frown');
 skyRays(c,584,92,c.T(172),229);m.p(c.T(172,'其实'),'pray','look');
 voice(c,m,p,c.T(172,'神的话'),GOLD);p.p(c.T(172,'轻看了母亲'),'think','worry');p.p(c.end-1.61,'bow','sad');
});
verse(173,174,'sermon','路加福音 10:16','听从你们的就是听从我；','弃绝你们的就是弃绝我；','弃绝我的就是弃绝那差我来的。');
words(175,175,'paulprison',[175,'label','保罗的书信'],[[175,'保罗'],'line','帖撒罗尼迦前书'],[[175,'第四章'],'key','第四章']);
verse(176,176,'letter','帖撒罗尼迦前书 4:3','神的旨意就是要你们成为圣洁，','远避淫行；');
scene(177,178,'bible',c=>{
 c.floor();const p=son(c,684,{f:-1}),m=mother(c,276,{face:'look'});
 m.p(c.T(177,'所以'),'give','look');m.say(c.T(177,'所以')+.38,2.89,'sad');voice(c,m,p,c.T(177,'弃绝的'),GOLD);
 p.p(c.T(177,'弃绝人'),'cross','frown');p.turn(c.tl,c.T(177,'乃是'),1);
 m.p(c.T(177,'圣灵'),'pray','worry');skyRays(c,688,91,c.T(177,'圣灵'),319);
 p.p(c.T(178,'私下'),'think','worry');p.turn(c.tl,c.end-1.75,-1);p.yes(c.end-.93);
});
together(177,'帖撒罗尼迦前书 4:8','所以，那弃绝的，不是弃绝人，','乃是弃绝那赐圣灵给你们的神。');
scene(179,179,'study',c=>{
 c.floor();const p=reader(c,353,256,{beard:true}),m=mother(c,719,{pose:'pray',f:-1,appear:c.T(179,'称自己')});
 p.p(c.T(179,'称自己'),'give','smile');p.p(c.T(179,'仆人'),'carry','content',.71,{head:18});
 c.pulse(m,c.T(179,'婢女'));m.yes(c.end-1);
});
verse(180,181,'hands','诗篇 116:16','耶和华啊，我真是你的仆人；','我是你的仆人，是你婢女的儿子。','你已经解开了我的绑索。');
// 镜头保持在同一对人物身上。祷告的双手和成年后的书页在同一点相遇。
scene(182,183,'monica_l',c=>{
 c.floor();const m=mother(c,290,{pose:'kneelPray',face:'content'}),p=reader(c,669,267,{f:-1,beard:true});
 const b=son(c,669,{pose:'cross',face:'frown'});b.fade(c.tl,0,0,.02);
 const t=c.T(182,'仆人');p.p(t,'carry','content',.82,{head:17});
 c.sun(424,199,139,c.T(182,'母亲'));m.p(c.T(182,'婢女'),'pray','content',.94);
 p.fade(c.tl,c.T(183)-.56,0,.62);b.fade(c.tl,c.T(183)-.5,1,.81);
 b.turn(c.tl,c.T(183,'母亲'),-1);b.p(c.T(183,'少年'),'think','worry');
 const u=c.T(183,'最后');b.fade(c.tl,u,0,.79);p.fade(c.tl,u,1,.88);
 p.w(u+.18,475,1.39,{amp:.54});p.p(c.T(183,'祷告')-.2,'give','smile',.68);
 m.p(c.T(183,'母亲祷告')-.52,'give','smile',.91);c.spark(389,263,c.T(183,'答案')-.5,30);
});
words(184,184,'study',[184,'label','卷二  ·  第三章中篇'],[[184,'读完了'],'key','记住三句话']);
scene(185,186,'gleaners',c=>{
 c.floor();const p=son(c,490,{pose:'relax',face:'look'});c.pulse(p,c.T(185,'心'));
 const t=c.T(185,'最容易');thorn(c,c.back,427,Y,282,-74,t,2.27);
 thorn(c,c.back,570,Y,276,81,t+.16,2.36);p.p(t,'tense','worry');
 const f=c.actor(181,233,{beard:true,face:'smile',appear:c.T(186)-.49}),m=mother(c,818,{f:-1,appear:c.T(186,'身体')-.32});
 f.p(c.T(186,'看见'),'point','smile');f.yes(c.T(186,'长大'));m.p(c.T(186,'担忧'),'pray','worry');p.p(c.end-1.35,'bow','sad');
});
words(187,188,'portrait',[187,'label','第二句'],[[187,'唉'],'key','唉，只能怨我自己！'],[188,'line','父母有错，环境有错，'],[[188,'可是'],'line','可是犯罪的是我自己，不能推。']);
scene(189,190,'mother',c=>{
 c.floor();const m=mother(c,270,{face:'look'}),p=son(c,732,{f:-1,pose:'cross',face:'frown'});
 skyRays(c,572,93,c.T(189,'沉默'),233);
 m.p(c.T(189,'借着母亲'),'give','look');m.say(c.T(189,'母亲'),2.47,'smile');voice(c,m,p,c.T(189,'口'),GOLD,5,1.83);
 p.p(c.T(190),'think','worry');p.w(c.T(190,'传话'),565,1.37);p.p(c.end-1.56,'pray','content',.98);c.pulse(p,c.end-1.57);
});
question(191,192,'prayer',[191,'现在，神有没有借着我身边的'],[[192,'某一个人'],'某一个人在跟我说话，'],[[192,'而我'],'而我还以为只是唠叨？']);
scene(193,194,'games',c=>{
 c.floor();const p=son(c,216,{pose:'think'});
 c.note(503,87,'下次  ·  第三章下篇',.31,milk,30);
 const t=c.T(193,'奥古斯丁');p.w(t-.51,393,2.02);
 const a=son(c,622,{f:-1,c:jade,appear:t-.23}),b=son(c,805,{f:-1,c:dusk,appear:t+.43});
 a.p(c.T(193,'伙伴'),'open','grin');b.p(c.T(194),'point','laugh');a.say(c.T(194)+.38,1.21);
 voice(c,a,p,c.T(194),rust);p.p(c.T(194,'无耻'),'tense','worry');
 p.p(c.T(194,'没有做过'),'open','grin');p.say(c.T(194,'坏事'),1.48,'grin');voice(c,p,a,c.T(194,'坏事'),rust,2,1.01);
});
heading(195,196,'v_youth','下一讲  ·  少年的伙伴','害怕我越天真越不堪，','越纯洁越显得鄙陋。',[195,'越纯洁']);
