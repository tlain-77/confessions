// 卷二第四章。家中的梨温暖饱满，园里的梨青涩瘦小。让两种果子自己说明差别。
const straw='#edcf89',rust='#d6846e',teal='#92c8bd',dull='#c1b57e',dark='#272c34',chestnut='#594037';
const {pigG,troughG,homeG,tabletsG}=FIG22H;
const frame=(g,x,y,width,height,stroke=wood,fill=dark,rx=4)=>mk('rect',{x,y,width,height,stroke,fill,rx,'stroke-width':2.4},g);
const page=(a,b,art)=>book(a,b,art,'卷二 · 第四章',bookText.slice(a,b+1).join(''));
const idea=(a,b,art,ref,x,y,at=b)=>words(a,b,art,[a,'label',ref],[a,'line',x],[at,'answer',y]);
const boy=(c,x,o={})=>c.actor(x,231,{hair:true,face:'look',...o});
function draw(c,g,d,t,span,color=straw,w=2.6){
 const n=path(g,d,color,w),L=n.getTotalLength();
 n.setAttribute('stroke-dasharray',L+' '+L);n.setAttribute('stroke-dashoffset',L);
 return c.move(n,t,span,{attr:{'stroke-dashoffset':0}});
}
function pear(g,x=0,y=0,k=1,r=0,good=false){
 const p=group(g,x,y,r,k);
 const edge=good?'#fff0ad':dull;
 path(p,'M0 -19 Q-4 -25 2 -32',wood,2.4);
 path(p,'M0 -27 Q7 -38 17 -33 Q11 -24 0 -27Z',leaf,1.7,'#547352');
 path(p,'M0 -19 C-10 -19 -7 -9 -13 -2 C-31 26 30 26 13 -2 C7 -10 9 -19 0 -19Z',edge,1.9,good?'#d99f3f':'#797342');
 path(p,'M-10 0Q-14 5 -9 10',edge,1.8);
 if(!good){dot(p,6,4,2.5,chestnut);dot(p,3,9,1.2,chestnut)}
 return p;
}
function fruitInHand(c,p,t=.01,good=false){
 const n=group(p.root);
 pear(n,0,-13,good?1.09:.9,9,good);
 p.hold(n,1,3,-1);return c.on(n,t,.26);
}
function orchard(c,x,t=.01,s=1){
 const g=group(c.back,x,Y,0,s);
 path(g,'M-27 0 Q-3 -24 -11 -152L-72 -225L-25 -191L-5 -184L-15 -285L5 -225L12 -198L92 -262L16 -166Q2 -37 29 0Z',wood,3,chestnut);
 path(g,'M-51 -197Q-90 -223 -131 -202 M10 -220Q52 -284 75 -316 M-9 -243Q-41 -300 -83 -299 M24 -185Q104 -233 137 -190',wood,4);
 const arr=[[-128,-175],[-70,-207],[-78,-270],[-9,-260],[58,-258],[92,-234],[121,-174],[61,-182]];
 for(const [u,v] of arr){
  const b=group(g,u,v-29);
  path(b,'M-4 -3Q-30 -35 -44 -16Q-23 2 -4 -3M-4 -3 Q19 -31 38 -13Q23 6 -4 -3',leaf,1.9,'#405944');
 }
 const fruit=arr.map(([u,v],j)=>pear(g,u,v,.81,6-j*2));
 c.on(g,t,.68);return {g,fruit,positions:arr.map(([u,v])=>[x+u*s,Y+v*s])};
}
function basket(c,x,t,k=1,good=false){
 const g=group(c.back,x,Y,0,k);
 for(let i=0;i<8;i++)pear(g,-67+i*19,-49-(i%2)*22,.94,-26+i*8,good);
 path(g,'M-89 -49H89L67 0H-67Z',wood,3,chestnut);
 path(g,'M-79 -28H79 M-76 -19H76 M-65 -44L-50 -4 M-34 -44L-24 -4M0 -44V-4 M65 -44L50 -4 M34 -44L24 -4',straw,1.7);
 return c.on(g,t,.5);
}
function read(c,x,beard=true){
 const p=c.actor(x,263,{pose:'carry',beard,face:'look',extra:{head:21}});
 const b=group(p.root);p.hold(b,1,1,-7);
 path(b,'M-49 -15Q-35 -24 0 -9Q30 -24 49 -15V16Q28 12 0 27Q-23 13 -49 16Z',straw,2.8,chestnut);
 path(b,'M0 -8V25 M-37 -8L-11 -2 M11 -2L37 -8 M-37 2L-11 8 M11 8L37 2',light,1.8);
 return p;
}
function groundFruit(c,tree,t){
 return tree.fruit.map((n,j)=>{
   const a=t+.09*j, [x,y]=tree.positions[j], dx=38*Math.sin(j*2.4)-10;
   const p=pear(c.svg);c.off(n,a,.04);c.on(p,a,.04);
   c.follow(p,u=>{
      const v=clamp((u-a)/.76), bounce=clamp((u-a-.76)/.4);
      return [x+dx*v+dx*.46*bounce,y+(407-y)*v*v-21*Math.sin(Math.PI*bounce),
              (j%2?1:-1)*(32*v+43*bounce),.81];
   });
   return p;
 });
}
function feed(c,p,start,x=738){
 const pig=c.on(pigG(c.back,x+117,Y,1.38,-1),start-2.07,.6);
 const trough=c.on(troughG(c.svg,x,Y,138),start-1.96,.59);
 const f=fruitInHand(c,p);p.p(start-.84,{a1:-43,e1:13,lean:-5,head:-4},'smile');
 p.p(start-.36,'give','grin',.48,{a1:99,e1:6,lean:14});c.off(f,start,.07);
 const u=c.on(pear(c.back),start,.05);
 const [x0,y0]=p.handAt();
 c.follow(u,t=>{
  const v=clamp((t-start)/.98);
  return [x0+(x-x0)*v,y0-14+(414-y0)*v-365*v*(1-v),280*v,.92];
 });
 p.p(start+.24,'relax','smile',.71,{head:12});
 c.move(pig,start+.76,.58,{rotation:-10,svgOrigin:(x+117)+' 420',yoyo:true,repeat:1});
 return trough;
}
function lineInHeart(c,x,y,t,step=1){
 const mark=group(c.back,x,y,0,step);
 path(mark,'M0 105C-50 62 -146 5 -88 -66 Q-46 -109 0 -51 Q45 -110 90 -66 C148 4 51 64 0 105Z',rust,3,'#553132');
 c.on(mark,t,.7);
 for(let j=0;j<3;j++)draw(c,mark,'M'+(-57+j*10)+' '+(-27+j*31)+'h'+(114-j*20),t+.6+j*.38,.77,straw,4);
 return mark;
}
function tally(c,x,t){
 const n=group(c.svg,x,Y);
 frame(n,-70,-96,140,96,wood,chestnut);
 frame(n,-76,-100,152,19,wood,dark);
 for(let k=0;k<5;k++)oval(n,-29,-109-k*8,18,4,GOLD,2,'#ad773b');
 oval(n,22,-118,18,18,GOLD,2.1,'#ad773b');
 path(n,'M18 -122H26V-114H18Z',straw,2);
 return c.on(n,t,.6);
}

// 从上一章的伙伴讲起，在纸页展开前先交代本章的位置。
scene(0,1,'study',c=>{
 c.floor(86,899);
 const p=read(c,200);p.p(.08,'give','smile');p.say(.58,1.06);p.p(1.82,'carry','look',.76,{head:19});
 const t=c.T(1),s=c.T(1,'伙伴');
 const house=c.on(homeG(c.back,689,Y,1.66),t-.58,.63);
 const boy1=boy(c,530,{appear:t-.4,pose:'cross'});boy1.p(t+.9,'relax','tired');
 c.off(house,s-.68);boy1.w(s-.32,707,2.33);
 for(const [i,x] of [345,417].entries()){
  const b=boy(c,x,{c:i?teal:straw,appear:s-.48+i*.21,face:'smile'});
  b.w(s+i*.16,x+156,1.81);b.p(s+1.95,'point','grin');
 }
 p.p(s,'carry','worry');
});bg(1,'babel');
scene(2,3,'v_youth',c=>{
 c.floor();const a=boy(c,200,{c:teal}),b=boy(c,479),d=boy(c,778,{f:-1,c:straw});
 a.p(.21,'open','grin');a.say(.72,1.02,'grin');d.p(1,'point','laugh');d.yes(1.6,2);
 const t=c.T(2,'编造');b.p(t-.7,'tense','worry');b.p(t+.21,'open','grin');b.say(t+.63,1.21,'smile');
 a.p(c.T(3),'cross','smile');d.p(c.T(3)+.39,'stand','happy');
 b.p(c.T(3,'天真'),'think','worry');b.p(c.T(3,'纯洁'),'bow','sad');b.blush(c.tl,c.end-1.84);
});
idea(4,4,'monica_l','父母的盼望','盼着学问有成','放松了品行的管束',[4,'品行']);
scene(5,6,'pears',c=>{
 c.floor(84,438);const p=read(c,231);p.p(.41,'give','look');p.yes(1.26);
 c.on(pear(c.back,665,204,3.3,-7),c.T(5,'偷梨')-.59);
 const a=c.T(6,'四句'),b=c.T(6,'七章');
 c.note(662,316,'四句话',a-.31,light,36);p.p(a,'carry','neutral',.75,{head:11});
 c.note(662,381,'七章的追问',b-.48,straw,34);p.p(b,'give','look',.63,{head:-9});
});
words(7,7,'portrait',[7,'label','忏悔录  ·  卷二'],[7,'main','第四章'],[[7,'十三句'],'answer','通读十三句']);
page(8,8,'moses');page(9,10,'money');page(11,12,'study');page(13,14,'pears');
page(15,15,'harvest');page(16,17,'sea');page(18,19,'starry');page(20,20,'hands');
page(21,21,'oldman');page(22,23,'melencolia');page(24,25,'monk');

words(26,27,'study',[26,'label','十三句  ·  三段'],[27,'term','第一至六句'],[[27,'人人'],'line','人人都知道偷窃不对。'],[[27,'我偷'],'quote','我偷，不是因为需要。']);
scene(28,30,'sea',c=>{
 c.floor();const p=boy(c,396,{pose:'reach',face:'look'});
 const tree=orchard(c,642,0,.89);p.w(.2,496,1.23);p.p(1.27,'reachUp','smile');
 const tag=c.note(305,98,'第七至十句  ·  那一夜',.14,straw,24);
 const t=c.T(29,'转过身'),h=c.T(29,'请看');
 c.off(tree.g,t-.51,.86);c.off(tag,t-.41);p.turn(c.tl,t,-1,.51);
 p.p(t+.4,'pray','worry',.96);c.note(646,96,'最后三句  ·  请看我的心',t+.56,light,24);
 c.sun(242,165,126,t+.74);c.pulse(p,h-.27);p.p(h,'kneelPray','content',.91);p.p(c.T(30)+.34,'kneelUp','look',.92);
});bg(29,'angelus');
page(31,31,'bible');

// 石版与心以同一组刻痕连接。石版隐去，三条线留在心里。
scene(32,33,'moses',c=>{
 const t=c.T(32,'石版'),h=c.T(33);
 const stone=c.on(tabletsG(c.back,486,247,2.82),t-.91,.61);
 const p=c.actor(172,258,{beard:true,face:'look'});
 c.floor(71,916);p.p(t-.41,'pointUp','look');p.p(c.T(32,'第八条'),'point','neutral');
 const n=lineInHeart(c,685,247,h-.65,1.03);c.move(stone,h-.71,.99,{x:-54,opacity:.37});
 p.p(h-.4,'give','look');p.yes(h+.52);c.pulse(p,h+.7,15);
 c.move(n,h+1.61,1.18,{x:601});
});
together(32,'出埃及记 20:15  ·  第八诫','不可偷盗。');
verse(34,35,'bible','罗马书 2:15  节选','这是显出律法的功用刻在他们心里，','他们是非之心同作见证。');
scene(36,37,'babel',c=>{
 c.floor(95,900);const p=read(c,243);p.p(.54,'give','look');p.yes(c.T(36,'时代'));
 const t=c.T(37);const block=group(c.back,650,Y);
 path(block,'M-97 0V-242C-90 -356 105 -344 100 -238L107 0Z',wood,3.8,'#363137');
 path(block,'M-77 -197H80 M-48 -235H-25L-23 -284L-49 -285Z M32 -228V-282L8 -259L49 -270L63 -208H14Z M-47 -268L-4 -246 M-53 -216H-15',straw,2.5);
 c.on(block,t-.3,.69);
 for(let i=0;i<6;i++)draw(c,block,'M-70 '+(-163+i*24)+'l8 5 4 -6 9 6 7 -9 4 7 7 -4 11 6 9 -10 2 9 11 -5 8 6 11 -9 13 7 5 -6 12 4 8 -7 8 7',t+.76+i*.24,.97,wood,1.9);
 c.note(327,89,'《汉谟拉比法典》',c.T(37,'巴比伦')-.22,light,29);
 p.p(t,'carry','neutral',.82,{head:24});p.p(c.T(37,'惩罚')-.61,'give','look');
});
// 全幅一。秦简、桑叶和一枚钱。
scene(38,42,'study',c=>{});
scene(43,44,'study',c=>{
 c.floor(83,913);
 const a=c.actor(282,235,{face:'look',beard:true}),b=c.actor(715,247,{face:'look',beard:true,f:-1,appear:c.T(43,'一千六')-.43});
 const strips=group(a.root);a.hold(strips,1,6,-32);for(let i=-2;i<=2;i++)frame(strips,i*9,-24,8,57,wood,chestnut,1);
 a.p(.31,'carry','look',.62,{head:17});c.note(283,107,'秦朝人',.44,light);
 c.note(709,107,'奥古斯丁',c.T(43,'奥古斯丁')-.5,light);
 b.p(c.T(43,'奥古斯丁')-.37,'pray','content');
 const t=c.T(44,'心里');c.pulse(a,t-.26);c.pulse(b,t-.26);
 draw(c,c.back,'M342 282H655',t,.93,straw,2.9);a.yes(t+1);b.yes(t+1.18);
});
idea(45,46,'calvin','加尔文  ·  大意','自然律就是良心对是非的分辨。','人不能推说自己不知道。',[46,'不能']);
scene(47,47,'melencolia',c=>{
 const p=c.actor(315,256,{pose:'think',face:'look'});c.floor(171,797);
 const heart=lineInHeart(c,592,266,0);p.p(.57,'reach','look');p.p(1.42,'tense','worry');
 const t=c.T(47,'违背');p.w(t-.54,415,1.21);
 const wipe=group(p.root);p.hold(wipe,1);frame(wipe,-15,-46,35,77,wood,'#a5a197');c.on(wipe,t-.4);
 p.p(t+.39,'reach','frown',.54,{lean:18});c.touch(p,1,t+.65,c.end-1,u=>[511,265+43*Math.sin((u-t-.65)*5)],.3);
 c.move(heart,t+.31,.84,{x:541});c.off(wipe,c.end-1.18);p.p(c.end-1.17,'relax','worry');p.yes(c.end-.58);
});
question(48,48,'money',[48,'哪一个盗贼愿意让另一个盗贼'],[[48,'愿意'],'偷他的东西？']);
scene(49,51,'dehooch',c=>{
 c.floor();
 const desk=tally(c,640,0),p=c.actor(149,259,{pose:'cross',face:'smile'}),q=c.actor(734,236,{f:-1,pose:'squat',c:teal});
 const pouch=group(p.root);p.hold(pouch,1,0,8);
 path(pouch,'M-13 -9H14Q9 -2 17 12C42 51 -42 51 -17 12Q-9 -1 -13 -9Z',straw,2.5,chestnut);
 path(pouch,'M-13 1H13',straw,3);
 p.w(.53,477,3.43);p.p(.25,'stand','smile');
 const a=c.T(49,'回到家'),b=c.T(49,'发现');q.p(.13,'squat','look',.51,{lean:32,a1:26,e1:16});q.p(.98,'carry','smile',.8);
 c.follow(desk,u=>{
   const [x,y]=wrist(q,1),v=ease((u-.57)/.66);
   return [640+(x-640)*v,Y+(y+80-Y)*v,0,1-.31*v];
 });
 q.w(1.89,891,1.94,{amp:.09});
 q.fade(c.tl,b-.8,0,.79);c.off(desk,b-.75,.6);
 p.p(a,'stand','look');p.p(b,'reach','wow',.77,{head:18,lean:26});
 const empty=group(c.back,640,Y);path(empty,'M-68 0V-97H68V0Z',wood,2.6).setAttribute('stroke-dasharray','7 10');
 c.on(empty,b+.27,.63,.61);c.off(empty,c.T(50,'骂人家')-.25,.6);
 const anger=c.T(50,'火冒');p.p(anger-.36,'tense','angry');p.shakeBody(c.tl,anger,.75,.51,3);
 p.p(c.T(50,'骂人家')-.17,'point','angry');p.say(c.T(50,'骂人家')+.32,.89,'angry','talkf');
 p.p(c.T(51),'think','worry',.89);c.pulse(p,c.T(51,'心里'));p.p(c.T(51,'知道'),'bow','sad',1.08);
});bg(50,'money');
verse(52,52,'bible','马太福音 7:12  节选','所以，无论何事，','你们愿意人怎样待你们，','你们也要怎样待人。');
verse(53,53,'fankuan','论语  ·  卫灵公','己所不欲，勿施于人。');
scene(54,55,'beggar',c=>{
 c.floor(70,912);
 const p=c.actor(237,235,{pose:'bow',face:'tired'}),f=c.actor(703,269,{f:-1,beard:true,pose:'carry',face:'neutral',c:straw});
 const loaf=group(f.root);f.hold(loaf,1,-2,-15);oval(loaf,0,0,45,20,straw,2.5,'#9b653d');
 path(loaf,'M-19 -12L-27 3M-5 -14L-12 4M9 -14L3 4M24 -12L19 3',straw,2);
 p.w(.62,430,2.49);p.p(c.T(54,'贫困'),'tense','worry');p.p(c.T(55,'饿极'),'bow','sad');
 p.w(c.T(55,'饿极')+.59,532,1.17);p.p(c.T(55,'去偷')-.51,'reach','look',.64);
 f.p(c.T(55,'有钱人'),'cradle','frown',.51);f.w(c.T(55,'也不会'),775,1.16,{amp:.24});
 p.p(c.end-1.75,'bow','sad',.73);
});
together(54,'忏悔录  ·  卷二第四章','哪一个富人任凭一个迫于贫困的人偷窃？');
verse(56,57,'brioche','箴言 6:30–31  节选','贼因饥饿偷窃充饥，人不藐视他，','若被找着，他必赔还七倍。');
idea(58,58,'beggar','饥饿与偷窃','人会同情。','可是，偷还是偷。',[58,'可是']);
scene(59,60,'avenue',c=>{
 c.note(491,74,'意大利  ·  2016 年',.17,light,28);
 c.floor();const p=c.actor(194,261,{pose:'bow',face:'worry',beard:true});
 p.w(.47,394,2.77);p.p(c.T(60),'stand','sad',.85,{head:14});
 const g=group(c.back,671,321);frame(g,-163,0,342,16);path(g,'M-137 16V95M156 16V95',wood,5);
 c.on(g,c.T(60,'超市里')-.98);
 for(let i=0;i<2;i++){
  const v=group(g,-90+i*73,-3);path(v,'M-30 0H30V-33L-30 -10Z',straw,2,'#be783d');
  dot(v,10,-12,4,straw);dot(v,21,-19,2.7,straw);c.on(v,c.T(60,'两块')-.62+i*.18);
 }
 const pkg=group(g,88,-20);frame(pkg,-47,-21,94,40,wood,chestnut,13);
 for(let i=0;i<3;i++)path(pkg,'M-33 '+(i*10-12)+'h66',rust,6.5);
 c.on(pkg,c.T(60,'一包')-.51);
 p.w(c.T(60,'超市里')-.62,505,1.91);p.p(c.T(60,'两块')-.72,'reach','look',.71,{head:16});
 c.note(699,198,'四欧元多一点',c.T(60,'价值')-.39,straw);
 p.p(c.end-1.43,'carry','sad',.76,{head:29});
});
idea(61,62,'cicero','判决理由','为了活命','饿到了不得不吃的地步。',[61,'饿到了']);
scene(63,63,'pears',c=>{
 c.floor(127,839);const p=boy(c,437,{pose:'carry'});fruitInHand(c,p,0,true);
 basket(c,283,.21,1.14,true);p.p(.47,'give','smile',.72,{head:19});
 p.p(c.T(63,'连这点')-.35,'cradle','worry');p.p(c.end-1.51,'bow','sad',.84);
});
together(63,'奥古斯丁','他连这点理由都没有。');
page(64,65,'portrait');
question(66,66,'philosopher',[66,'正义为什么会让人厌倦？']);
scene(67,68,'breakfast',c=>{
 c.floor();const p=c.child(506,225,{f:-1,pose:'carry',face:'smile'});
 const table=group(c.back,494,334);frame(table,-280,0,560,14,wood,chestnut);
 path(table,'M-245 14V83M245 14V83',wood,5);
 const dish=group(table,-117,0);
 oval(dish,0,-7,68,9,light,2.6,dark);
 pear(dish,-25,-25,1.1,-19,true);pear(dish,2,-26,1.14,12,true);pear(dish,35,-25,.96,13,true);
 c.on(table,.18);p.p(.66,'reach','smile',.73,{head:16});
 const t=c.T(67,'吃腻'),u=c.T(67,'垃圾');
 p.p(t-.44,'cross','tired');p.turn(c.tl,t+.67,1,.45);
 const pack=group(table,139,-46);
 path(pack,'M-43 -51Q0 -41 43 -51L36 46H-37Z',rust,2.5,'#8a403e');
 oval(pack,0,-5,20,24,straw,2,'#bf8549');path(pack,'M-33 30H34M-33 -34H34',straw,1.7);
 c.on(pack,u-1.06,.56);p.p(u-.65,'reach','grin');p.w(u-.6,554,.87,{amp:.32});
 p.p(c.T(68),'tense','neutral');p.p(c.T(68,'想做'),'reach','grin',.96,{lean:18});
});
words(69,69,'vanitas',[69,'label','奥古斯丁  ·  拉丁文意译'],[69,'line','恶贯满盈'],[[69,'意思是'],'answer','被罪喂得太饱了。']);
scene(70,71,'money',c=>{
 c.floor();const desk=tally(c,676,.5);const p=c.actor(252,256,{face:'look'});
 const bag=group(p.root);p.hold(bag,1,0,-7);frame(bag,-37,-16,74,40,wood,chestnut);
 frame(bag,5,-6,32,17,wood,dark);dot(bag,14,2,3,straw);
 p.w(.42,457,2.61);p.p(c.T(70,'商店'),'carry','look');p.p(c.T(71),'think','worry');
 const t=c.T(71,'买不起');
 p.p(t-1.48,'give','neutral');c.off(desk,t-1.29);
 for(let i=0;i<3;i++){
  const coin=group(c.svg);oval(coin,0,0,16,16,straw,2.5,'#8f6037');oval(coin,0,0,11,11,straw,1);
  c.on(coin,t-1.03+.12*i);c.follow(coin,u=>{
   const [x,y]=wrist(p),v=ease((u-t+1.03-.12*i)/.81);
   return [x+(i-1)*34*v,y-66*v-10*v*(i%2)];
  });
 }
 p.yes(t+.33);
});
// 回到那晚。地面始终同一条线，左边是自己的，右边是别人的。
scene(72,73,'pears',c=>{
 const p=boy(c,432,{f:-1,pose:'carry'});
 c.floor();const h=c.on(homeG(c.back,202,Y,1.6),.18);h.lit(c.tl,.91);
 basket(c,303,c.T(72,'我自己')-.45,1.13,true);
 p.p(1.37,'think','look');p.p(c.T(72,'原是'),'give','smile',.72,{head:18});
 const t=c.T(73,'还去偷');orchard(c,795,c.T(73)-.29,.94);
 p.yes(c.T(73,'更好')-.75);p.turn(c.tl,t-1.23,1,.47);p.p(t-.69,'stand','look');
 p.w(t-.68,599,1.46);p.p(t+.51,'reachUp','grin',.78);
});
words(74,75,'rainy',[74,'label','英国  ·  二零一一年八月'],[[74,'伦敦'],'main','伦敦骚乱'],[75,'quote','一位二十三岁的电机工程系学生'],[[75,'以前'],'note','此前没有犯罪记录']);
scene(76,77,'station',c=>{
 c.floor();const p=c.actor(275,246,{face:'neutral',pose:'squat',hair:true});
 const a=c.T(76,'拿走');const crate=group(p.root);p.hold(crate,1,10,-9);
 for(let i=-2;i<3;i++){
  const b=group(crate,i*22,0);path(b,'M-9 3V-32L-4 -39V-45H4V-39L9 -32V3Z',sky,1.9,'#315773');
  frame(b,-5,-49,10,5,light,sky,1);
 }
 frame(crate,-61,-24,122,44,teal,dark,3);path(crate,'M-47 -1Q-35 -12 -21 -1T3 -1T27 -1T51 -1',sky,2.4);
 p.p(a-.49,'carry','look',.83,{head:12});p.w(a+.32,489,2.94,{amp:.09});
 const price=c.note(726,183,'3 英镑 50 便士',c.T(76,'价值')-.41,straw,28);
 const t=c.T(77,'监禁');c.off(price,t-1.1);p.p(t-.92,'cradle','worry');
 const bars=group(c.svg);for(let j=0;j<8;j++)path(bars,'M'+(355+j*50)+' 108V419','#aea9a0',6);
 c.on(bars,t-1.11,.82,.81);p.p(c.T(77,'不缺'),'bow','sad',.88);
 c.note(508,64,'六个月监禁',t-.95,light,27);
});
function king(c,x,opts={}){
 const p=c.actor(x,267,{c:straw,beard:true,...opts});
 const cr=group(c.svg);path(cr,'M-24 -21L-31 -47L-12 -35L0 -54L14 -35L29 -47L24 -21Z',straw,2.7,'#96602e');
 // 王冠随头部的姿态移动，坐标转回舞台坐标。
 c.follow(cr,t=>{
  const s=p.st,g=p.geom(s);
  const [cx,cy]=p.at(g.head,s);
  return [cx,cy,s.f*g.hd,1];
 });
 return p;
}
scene(78,78,'david',c=>{
 c.floor(155,842);const a=c.actor(224,242,{beard:true,pose:'relax'}),b=king(c,705,{f:-1,pose:'cross'});
 a.w(.41,445,2.2);a.p(c.T(78,'大卫王')-.28,'bow','neutral');
 b.p(c.T(78,'大卫王')+.57,'give','look');a.p(c.end-1.83,'give','neutral');a.say(c.end-1.3,1.01,'neutral');
});
function sheep(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 path(a,'M-17 -25V0M-6 -27V0M13 -21V0M25 -26V0',light,3);
 path(a,'M-23 -13Q-43 -18 -32 -29Q-37 -44 -20 -44Q-10 -58 2 -48Q21 -55 22 -43Q38 -42 31 -24Q31 -14 20 -15Q10 -4 0 -15Q-14 -7 -23 -13Z',light,2.1,'#c2aa86');
 oval(a,31,-38,12,14,light,2.5,'#664d40');path(a,'M29 -48L20 -54',light,4);dot(a,36,-41,2,light);return a;
}
// 拿单的比喻。一直保持同样的比例，富户的羊一只也没有少。
scene(79,80,'harvest',c=>{
 c.floor(47,946);c.note(268,89,'富户',.14,straw);c.note(733,89,'穷人',c.T(79,'穷人')-.65,light);
 const f=c.actor(387,244,{beard:true,pose:'cross',face:'neutral',f:-1,c:straw}),p=c.actor(778,219,{pose:'kneel',face:'content',f:-1});
 for(let j=0;j<7;j++)c.on(sheep(c.back,88+(j%4)*75+(j>=4?29:0),Y-56*(j>=4),.98),.39+.16*j,.44);
 const lamb=c.on(sheep(c.svg,0,0,1),c.T(79,'一只')-.34);
 const n=c.T(79,'像女儿'),take=c.T(80,'抢了');
 c.follow(lamb,t=>{
  const s=ease((t-n+.4)/.97),v=ease((t-take+.43)/1.16);
  return [681+23*s-166*v,419-62*s-47*v-13*Math.sin(Math.PI*v),0,.84];
 });
 f.p(.78,'give','smile');f.p(c.T(79,'穷人'),'cross','neutral');
 p.p(c.T(79,'羊羔')-.34,'kneel1','smile',.69,{head:24});
 c.touch(p,1,n-.7,take+.33,t=>[702,394-62*ease((t-n+.4)/.97)],.36);
 p.yes(n+.74);f.p(c.T(80,'舍不得')-.39,'think','frown');
 f.turn(c.tl,c.T(80,'自己的羊')-.38,1,.36);
 f.w(take-2.22,586,1.69);f.p(take-1.16,'reach','frown',.53,{lean:23,head:21});
 f.p(take+.12,'carry','neutral');f.w(take+.21,489,.99,{amp:.14});
 p.p(take+.27,'kneelUp','wow');p.p(take+1.08,'kneelPray','sad');
 c.off(lamb,take+1.25,.44);
});
scene(81,82,'david',c=>{
 c.floor(126,868);const a=c.actor(314,245,{beard:true}),b=king(c,655,{f:-1});
 b.p(c.T(81,'大怒')-.38,'tense','angry');b.p(c.T(81,'说')-.26,'point','angry');
 b.say(c.T(81,'这个人'),1.05,'angry','talkf');a.w(c.T(81,'拿单')-.78,420,.92);
 a.p(c.T(81,'拿单')+.11,'point','neutral');a.say(c.T(81,'你就是'),.91,'neutral');
 b.p(c.T(81,'你就是')+.37,'relax','wow');b.p(c.T(82),'think','worry');
 b.p(c.T(82,'夺了'),'kneelPray','sad',1.09);a.p(c.end-1.85,'stand','sad',.68);
});
together(81,'撒母耳记下 12:7  节选','拿单对大卫说：“你就是那人！”');
scene(83,84,'harvest',c=>{
 c.floor();const a=king(c,178,{pose:'stand',face:'look'}),n=c.actor(831,232,{f:-1,beard:true,face:'neutral'});
 const vines=group(c.back);for(let i=0;i<3;i++){
  const v=group(vines,471+i*80,420);
  path(v,'M0 0V-157M-39 -121H45M-39 -151H45',wood,3);
  path(v,'M0 -14C-33 -71 39 -116 0 -157q-21 -17 -31 -4',leaf,3);
  for(let j=0;j<6;j++)dot(v,[-7,7,21,1,15,7][j],[-135,-135,-135,-123,-123,-111][j],6.8,'#c4a6d5');
 }
 c.on(vines,c.T(83,'一块')-.74);a.w(.48,300,2.25);a.p(c.T(83,'葡萄地')-.41,'point','smile');
 n.p(c.T(83,'祖上'),'give','content');a.p(c.T(84),'give','smile');
 n.p(c.T(84,'不卖')-.3,'cross','frown');n.turn(c.tl,c.T(84,'不卖')+.6,1);
 a.p(c.T(84,'列王纪'),'tense','angry');a.w(c.T(84,'闷闷不乐')-.5,146,2.24);a.p(c.end-1.3,'bow','sad');
});
verse(85,86,'bedroom','列王纪上 21:4  节选','便躺在床上，转脸向内，也不吃饭。');
page(87,87,'portrait');
idea(88,88,'pears','第四章  ·  第六句','他要的不是梨，','是偷这件事本身。',[88,'是偷']);
scene(89,90,'dewitte',c=>{
 c.floor(77,936);const p=read(c,317,false);p.p(.41,'give','smile');
 const stand=group(c.svg);frame(stand,349,281,77,139,wood,chestnut);frame(stand,311,275,155,16);
 c.on(stand,.18);
 const t=c.T(89,'怀特');c.note(411,79,'乔治 · 怀特菲尔德',t-.78,straw,29);
 p.p(t-.65,'carry','look',.72,{head:13});p.p(c.T(90),'give','neutral');p.say(c.T(90)+.24,2.18,'smile');
 for(let j=0;j<3;j++){
  const q=c.actor(610+j*120,203+j*12,{f:-1,appear:t-.27+j*.19});
  q.yes(c.T(90,'一生')-.36+j*.33);
 }
});
scene(91,93,'bedroom',c=>{
 c.floor();const p=c.child(192,199,{pose:'think',face:'look'});
 const coat=group(c.back,608,100);path(coat,'M0 0V25L67 47H-67L0 25',wood,3);
 path(coat,'M-46 38L-101 64L-135 208L-93 219L-67 154L-58 305H61L68 150L92 219L136 209L103 63L47 38L0 76Z',teal,3,'#324448');
 frame(coat,-45,189,66,58,teal,'#263438');path(coat,'M0 76V167M-45 190Q-6 220 21 190',teal,2.1);
 c.on(coat,c.T(91,'小时候')-.83,.58);
 const t=c.T(92,'拿钱');p.w(c.T(91,'小时候')-.3,518,2.87);p.p(t-.81,'reach','look',.62);
 c.touch(p,1,t-.63,t+.27,()=>[576,296]);
 const coin=group(p.root);p.hold(coin,1,0,-4);oval(coin,0,0,12,12,straw,2.4,'#b77a40');
 c.on(coin,t-.07,.21);p.p(t+.11,'carry','grin',.77,{head:17});
 p.w(c.T(92,'为什么'),386,1.59,{amp:.08});c.off(coat,c.T(93)-.18);
 p.p(c.T(93,'拿的'),'give','smile',.68,{head:9});
 c.pulse(p,c.T(93,'那一下'));p.yes(c.end-1.32);
});bg(93,'money');

// 第七句开始，旁白回到果园。梨子从第一眼的特写，一路到喂猪的食槽。
page(94,94,'pears');
scene(95,96,'pears',c=>{
 c.floor(121,831);const p=boy(c,283,{pose:'think'});orchard(c,712,.21,.95);
 p.w(.35,506,2.43);p.p(c.T(95,'特意')-.71,'reachUp','look');
 const t=c.T(95,'梨的样子');
 p.p(t+.2,'carry','neutral',.75,{head:17});fruitInHand(c,p,t);
 const a=c.T(96,'也不香');
 p.p(a-.79,{a1:31,e1:122,head:22,lean:7},'look',.76);
 p.p(a+.16,'give','frown',.58);p.p(c.T(96,'不好吃')+.1,'relax','worry');
});
verse(97,97,'creation','创世记 3:6  节选','于是女人见那棵树的果子好作食物，','也悦人的眼目，且是可喜爱的……');
scene(98,99,'pears',c=>{
 const p=boy(c,487,{f:-1,pose:'think'});c.floor(351,647);
 const a=group(c.back,253,250);oval(a,0,0,71,71,straw,3,'#af5b34');path(a,'M0 -66Q-11 -101 7 -119',wood,6);
 path(a,'M2 -92Q48 -132 63 -96Q44 -75 2 -92',leaf,3,'#617b53');path(a,'M-51 -13Q-51 -39 -24 -48',light,4.3);
 c.on(a,.18,.62);c.note(252,374,'悦人的眼目',.81,light,25);
 p.p(c.T(98,'诱人')-.59,'reach','smile',.66);
 const t=c.T(98,'奥古斯丁');
 c.on(pear(c.back,744,248,3.86,-9),t);
 p.turn(c.tl,t+.16,1,.38);p.p(t+.61,'think','look');c.note(747,374,'形色香味并不可人',t+.91,dull,24);
 p.p(c.T(99,'更纯')-.73,'cross','neutral');p.p(c.T(99,'一点吸引力')-.37,'shrug','worry');
});
scene(100,101,'sea',c=>{
 c.floor(45,958);const p=boy(c,216,{face:'grin'}),q=boy(c,99,{c:teal,face:'smile'}),k=boy(c,862,{f:-1,c:straw,face:'grin'});
 const tree=orchard(c,586,.34);
 p.w(.69,530,3.39);q.w(.97,308,2.97);k.w(1.32,648,2.83);
 const shake=c.T(101,'摇了')-.92;
 for(const [j,m] of [p,k].entries()){
  m.p(shake-1.18,'give','grin');
  const contact=u=>[586+5*Math.sin((u-shake)*11),257+j*33];
  c.touch(m,1,shake-.56,shake+1.49,contact);
  c.touch(m,2,shake-.39,shake+1.31,u=>[contact(u)[0],contact(u)[1]+18]);
  m.shakeBody(c.tl,shake,1.36,.74,3.7);
 }
 c.move(tree.g,shake,.14,{rotation:-2.2,svgOrigin:'586 420',yoyo:true,repeat:9});
 q.p(shake-.25,'open','happy');q.hop(c.tl,shake+.37,16);groundFruit(c,tree,shake+.29);
 p.p(shake+1.5,'squat','look',.73,{head:15,lean:31});k.p(shake+1.76,'squat','smile');
 q.w(shake+.81,405,1.4);q.p(c.end-.93,'squat','look');
});
words(102,103,'v_youth',[102,'quote','我们这一批年轻坏蛋'],[[102,'用了'],'big','我们'],[103,'note','第八章  ·  第九章']);
verse(104,105,'sunbeams','约翰福音 3:20','凡作恶的便恨光，并不来就光，','恐怕他的行为受责备。');
scene(106,106,'starry',c=>{
 c.floor();const p=boy(c,291,{pose:'tense',face:'look'});
 const g=c.on(homeG(c.back,166,Y,1.64),.16);g.lit(c.tl,.7);
 p.w(.24,654,4.08);p.p(c.T(106,'深夜')-.4,{head:-13},'look');
 p.turn(c.tl,c.end-1.7,-1,.43);p.p(c.end-1.31,'cross','worry');
});
words(107,107,'sea',[107,'label','冰岛  ·  二十多年前'],[[107,'青少年'],'line','青少年酗酒、吸烟'],[[107,'欧洲'],'term','在欧洲排在前面']);
scene(108,109,'avenue',c=>{
 c.floor(41,936);const f=c.actor(121,265,{beard:true,face:'smile'}),p=boy(c,623,{f:-1,face:'neutral'});
 const house=c.on(homeG(c.back,288,Y,1.71),.21);house.lit(c.tl,1.18);
 f.p(c.T(108,'晚上')-.56,'wave','smile');f.waveHand(c.tl,c.T(108,'晚上'),1.16,.66);
 p.w(c.T(108,'晚上'),461,1.89);
 const parent=c.T(109,'父母'),run=c.T(109,'体育');c.off(house,parent-.6,.75);
 f.w(parent-.74,369,1.69);f.p(parent+.65,'reach','content');p.p(parent+.78,'stand','smile');
 c.touch(f,1,parent+.88,run-.38,()=>[450,250]);
 p.turn(c.tl,run-.57,1);p.w(run,685,2.67);f.w(run+.39,561,2.83);
 const ball=group(c.svg);oval(ball,0,0,21,21,light,2.6,dark);
 path(ball,'M-7 -5L0 -10L8 -4L5 5H-5Z M0 -10V-20 M-7 -5L-19 -9M8 -4L19 -8M5 5L12 16M-5 5L-11 16',light,2.25);
 c.on(ball,run-1.01);c.follow(ball,u=>{
  const v=clamp((u-run)/2.71);
  return [502+218*ease(v),398-43*Math.abs(Math.sin(Math.PI*2*v)),410*v];
 });
 f.p(c.end-1.2,'open','happy');
});
words(110,111,'dawn',[110,'label','冰岛  ·  十五六岁青少年'],[[110,'一个月'],'line','过去一个月喝醉的比例'],[111,'main','百分之四十多'],[[111,'降到'],'answer','降到百分之几']);
scene(112,112,'cafe',c=>{
 c.floor();const h=c.on(homeG(c.back,189,Y,1.82),.15);h.lit(c.tl,.42);
 const k=boy(c,405,{f:-1,pose:'think'});k.p(.69,'relax','look',.94,{head:-8});
 const a=c.T(112,'一群');k.turn(c.tl,a-.51,1);
 const q=boy(c,797,{appear:a-.74,c:teal,f:-1,face:'smile'}),z=boy(c,668,{f:-1,appear:a-.58,c:straw});
 q.p(a,'wave','grin');q.waveHand(c.tl,a+.52,1.17);k.w(a+.17,552,1.74);
 z.p(a+.34,'give','grin');z.say(a+.93,1.16,'smile');q.turn(c.tl,a+2.46,1);
 c.off(h,a+1.61,1.29);z.turn(c.tl,a+2.87,1);
 q.w(a+3.14,931,1.98);z.w(a+3.19,794,2.06);k.w(a+3.41,699,2.14);
});
page(113,113,'starry');
scene(114,114,'sea',c=>{
 const p=boy(c,266,{pose:'carry',face:'tired',extra:{lean:14}});
 c.floor();p.w(.18,561,4.27,{amp:.14});
 const pile=group(p.root);p.hold(pile,1,2,-7);
 for(let i=-2;i<=2;i++)pear(pile,i*19,-24-21*(i%2===0),.98,i*6);
 path(pile,'M-57 -23H58L40 7H-43Z',wood,2.8,chestnut);
 p.sweat(c.tl,1.07,1.63);
 const t=c.T(114,'最后');p.p(t-.74,'give','tired');
 c.on(pigG(c.back,882,Y,1.43,-1),t-2.29,.59);
 c.on(troughG(c.svg,762,Y,146),t-2.37,.62);
 const [x,y]=p.handAt();c.off(pile,t+.02,.21);
 for(let j=0;j<5;j++){
   const fruit=c.on(pear(c.back),t-.05+.056*j,.09);
   c.follow(fruit,u=>{
     const a=clamp((u-t-.056*j)/.92);
     return [x-37+19*j+(761-x)*a,y-34+(428-y)*a-192*a*(1-a),130*a+j*14,.9];
   });
 }
 p.p(t+.51,'relax','look',.83,{head:21});
});
scene(115,116,'prodigal',c=>{
 c.floor();const p=boy(c,326,{face:'smile'}),h=c.on(homeG(c.back,153,Y,1.67),.21);
 h.lit(c.tl,.72);p.w(c.T(115,'离开')-.48,571,2.83);
 const t=c.T(115,'花光');p.p(t-.5,'give','look');
 for(let i=0;i<3;i++){
  const coin=oval(c.svg,0,0,11,11,straw,2,'#9f6d33');
  c.on(coin,t-.26+i*.11,.13);c.off(coin,t+.62+i*.16,.32);
  c.follow(coin,u=>{const [x,y]=wrist(p),a=clamp((u-t+.15-i*.11)/1.12);return [x+52*a+i*9,y-8+141*a*a,133*a,1-.6*a]});
 }
 c.off(h,t-.63,1.38);c.on(pigG(c.back,866,Y,1.64,-1),t+.03);
 c.on(troughG(c.svg,722,Y,141),t+.14);p.p(t+1,'bow','sad');
 p.p(c.T(116,'恨不得')-.32,'kneel1','worry',.92,{lean:27,head:15});
 p.p(c.T(116,'豆荚')-.27,{a1:45,e1:5,lean:36,head:8},'tired');
});
together(115,'路加福音 15:16  节选','他恨不得拿猪所吃的豆荚充饥。');
scene(117,118,'pears',c=>{
 const p=boy(c,494,{pose:'carry',face:'neutral'});c.floor();
 feed(c,p,c.T(117,'喂了猪')-.63);
 const t=c.T(117,'饥馑');p.p(t-.9,'cross','worry',.86,{head:13});p.p(t+.57,'bow','tired');
 const h=c.on(homeG(c.back,208,Y,1.17),c.T(118)-.54);h.lit(c.tl,c.T(118)+.04);
 p.turn(c.tl,c.T(118,'自己'),-1);p.p(c.T(118,'远方'),'kneelPray','sad',1.1);
});bg(118,'prodigal');
page(119,119,'portrait');
words(120,120,'study',[120,'label','这就是答案'],[[120,'因为'],'quote','因为这勾当'],[[120,'不'],'answer','是不许可的。']);
scene(121,121,'avenue',c=>{
 const p=c.actor(733,228,{dress:true,veil:straw,face:'smile',st:{y:Y-87}}),q=boy(c,203);
 p.to(c.tl,0,.001,{y:Y-87});
 path(c.back,'M554 420V392H596V362H638V333H908V420Z',wood,3,dark);
 c.floor();q.w(.45,484,4.64);
 p.p(c.T(121,'站在')-.48,'wave','grin');p.waveHand(c.tl,c.T(121,'高处')-.53,1.19,.72);
 p.p(c.T(121,'招呼'),'give','smile');p.say(c.T(121,'招呼')+.17,1.22,'grin');
 q.p(c.end-1.68,'stand','look',.78,{head:-21});
});
// 全幅二。两只杯子里的水来自同一壶，帘子垂下，露出“偷”字。
scene(122,125,'study',c=>{});
verse(126,127,'paulprison','罗马书 7:7–8  节选','非律法说“不可起贪心”，','我就不知何为贪心。','然而，罪趁着机会，','就借着诫命叫诸般的贪心在我里头发动。');
idea(128,128,'moses','律法本身是好的','一说“不可以”，','它就偏想要。',[128,'偏想']);
scene(129,130,'bedroom',c=>{
 c.floor();const p=boy(c,238,{pose:'cross',face:'tired'});const screen=group(c.back,688,241);
 frame(screen,-181,-99,362,192,wood,dark,13);path(screen,'M0 94V128M-57 128H57',wood,5);
 c.on(screen,c.T(129,'研究')-.73);
 const a=c.T(129,'未成年');c.note(0,-2,'未成年人不宜观看',a-.37,straw,29,screen);
 p.p(a-.52,'think','look');p.w(a+.46,412,2.54);p.p(c.T(130,'更想看')-.61,'stand','wow',.81,{lean:19,head:-9});
 c.off(screen,c.end-1.11,.79);p.p(c.end-1.24,'cross','worry',.78);
});
words(131,132,'creation',[131,'label','创世记 2:17  ·  3:1  节选'],
 [131,'quote','只是分别善恶树上的果子，你不可吃。'],
 [132,'label','蛇怎样转述'],[[132,'神岂'],'line','神岂是真说，'],[[132,'不许'],'answer','不许你们吃园中所有树上的果子吗？']);
scene(133,133,'expulsion',c=>{
 const a=c.actor(251,251,{face:'look',pose:'think'});c.floor(124,805);
 const h=lineInHeart(c,605,278,.03,1.15);
 const k=c.T(133,'不可以'),t=c.T(133,'一根刺');
 const tag=c.note(604,103,'不可以',k-.72,light,31);a.p(k-.63,'give','worry');
 c.off(tag,t-1.79,.56);
 draw(c,c.svg,'M633 126L611 204L653 189L589 285',t-1.68,1.36,rust,6);
 draw(c,c.svg,'M612 245L610 223 M630 219L651 215',t-1,.74,rust,3);
 a.p(t-.38,'tense','worry');c.pulse(a,t);
});
verse(134,135,'paulprison','罗马书 8:7','原来体贴肉体的，就是与神为仇；','因为不服神的律法，也是不能服。');
scene(136,137,'portrait',c=>{
 const p=boy(c,489,{pose:'carry',face:'look'});const t=c.T(136,'某样');
 const f=fruitInHand(c,p,.47);c.floor(203,803);
 p.p(.44,'give','look');p.p(t-1.61,'carry','worry',.74,{head:16});
 c.off(f,t+.25,.7);p.p(c.T(137),'cross','frown',.66);
 const kinglet=group(c.svg);
 path(kinglet,'M-26 -23L-34 -49L-12 -38L0 -57L15 -38L35 -49L24 -23Z',straw,2.3,'#8f5b22');
 const a=c.T(137,'我想要');c.on(kinglet,a-.41,.6);
 c.follow(kinglet,u=>{const [x,y]=p.headAt(p.st);return [x,y-69*(1-ease((u-a+.44)/1.42)),0,.99]});
 p.p(a+.5,'open','grin',.81);
});
together(136,'罪的根','不服神，想做自己的主人。');

// 第二次“请看我的心”，这里让叙述者从书桌转身。
page(138,138,'angelus');page(139,139,'study');
scene(140,141,'prayer',c=>{
 c.floor();const p=c.actor(515,267,{beard:true,pose:'carry',face:'look',extra:{head:24}});
 const desk=group(c.back);frame(desk,585,284,266,14);path(desk,'M603 298V418M827 298V418',wood,6);
 frame(desk,590,270,185,14,straw,chestnut);
 const t=c.T(140,'转过身');p.p(.33,'reach','neutral',.62,{head:18});
 p.turn(c.tl,t-.11,-1,.62);c.off(desk,t+.15,1.17);p.p(t+.47,'pray','worry',.71);
 c.sun(271,154,115,t+.21,1.24);p.p(c.T(141),'kneelPray','content',1.06);
 c.pulse(p,c.T(141,'心'));p.yes(c.end-1.21,1,5);
});
together(140,'忏悔录  ·  卷二第四章','请看我的心，我的天主啊，请看我的心！');
verse(142,143,'david','诗篇 139:23–24','神啊，求你鉴察我，知道我的心思，','试炼我，知道我的意念，','看在我里面有什么恶行没有，','引导我走永生的道路。');
scene(144,145,'philosopher',c=>{
 c.floor();const p=c.actor(357,262,{beard:true,face:'worry',pose:'think'});
 const glass=group(c.back,610,257);oval(glass,0,0,94,137,wood,3.4,'#303746');oval(glass,0,0,84,127,straw,1.4);
 path(glass,'M-70 17L32 -110M-49 18L45 -94 M6 96L60 29',sky,1.7);
 p.p(.34,'reach','frown',.79,{lean:14,head:18});p.p(c.T(144,'请神'),'pray','look');
 const f=c.T(145,'看不清'),w=c.T(145,'怜悯');
 p.p(f-.81,'face','worry');c.move(glass,f-.4,1.28,{opacity:.26});
 c.sun(694,128,106,w-1.12,1.82);p.p(w-.73,'stand','look',.92,{head:-14});
 c.off(glass,w-1.04,.89);c.pulse(p,w-.18);
 p.p(c.end-1.52,'give','content',1.08,{head:9});
});
scene(146,147,'ninth',c=>{
 const ledges=group(c.back);
 path(ledges,'M58 119H292L387 404H630L729 119H947',wood,3.7);
 path(ledges,'M58 144H258L333 397M686 397L752 142H947',wood,1.6);
 const a=c.T(146,'跌在'),t=c.T(146,'你却');
 const h=c.on(heartGold(c.svg,0,0,37),.06,.39);
 c.follow(h,u=>{
  const v=clamp((u-a+.64)/1.44),q=ease((u-t-.23)/5.72);
  return [482+32*v,106+254*v*v-276*q,10*(v-q),1+.2*q];
 });
 c.sun(508,150,119,t-.34,1.76);c.move(ledges,t+.23,3.92,{opacity:.41});
 for(let i=-1;i<=1;i++)draw(c,c.back,'M'+(512+50*i)+' 30L'+(512+92*i)+' 357',t+.06*i,2.12,straw,2);
});
together(146,'诗篇 86:13','因为，你向我发的慈爱是大的，','你救了我的灵魂免入极深的阴间。');
words(148,149,'melencolia',[148,'label','奥古斯丁的疑问'],[148,'main','为作恶而作恶'],[149,'quote','人做坏事总有个理由。'],[[149,'偷梨'],'answer','可是偷梨呢？']);
scene(150,150,'portrait',c=>{
 const p=read(c,267);c.floor(106,886);
 const pages=group(c.back);
 for(let i=0;i<6;i++){
  const n=group(pages,427+76*i,157+8*i);
  frame(n,0,0,69,180,wood,dark,4);
  path(n,'M6 14H63 M6 166H63',wood,2);
  c.on(n,.27+i*.44);
  const label='第'+'五六七八九十'[i]+'章';
  for(let j=0;j<3;j++)c.note(34,53+j*38,label[j],.37+i*.44,light,26,n);
 }
 p.p(.21,'give','neutral');p.p(c.T(150,'一层'),'carry','look',.97,{head:18});p.yes(c.end-1.96,2,6);
});
page(151,152,'study');
question(153,153,'melencolia',[153,'人怎么会爱自己的堕落？']);
verse(154,154,'bible','箴言 8:36','得罪我的，却害了自己的性命；','恨恶我的，都喜爱死亡。');
scene(155,156,'vanitas',c=>{
 const p=c.actor(288,260,{pose:'carry',face:'look'});c.floor(125,820);
 const wrapper=group(c.back,665,250);frame(wrapper,-118,-144,236,288,wood,'#483336',6);
 frame(wrapper,-116,-140,232,68,wood,chestnut,4);frame(wrapper,-108,4,216,105,light,dark);
 c.on(wrapper,c.T(155,'吸烟')-.61);
 const a=c.T(155,'烟盒上'),b=c.T(156,'知道',0),t=c.T(156,'放不下');
 p.p(a-.51,'point','look');c.note(0,57,'吸烟有害健康',a+.25,light,26,wrapper);
 p.yes(c.T(156,'看得见')-.34);p.p(b-.1,'relax','worry');
 const box=group(p.root);p.hold(box,1,1,-15);frame(box,-18,-27,36,54,wood,chestnut);frame(box,-16,-5,32,21,light,dark);
 c.on(box,b-.1);c.off(wrapper,b+.03,.79);
 p.p(t-.82,'carry','sad',.82,{head:19});
});
verse(157,157,'starry','约翰福音 3:19  节选','光来到世间，世人因自己的行为是恶的，','不爱光，倒爱黑暗。');
page(158,159,'monk');
verse(160,162,'hands','何西阿书 11:3–4  节选','我原教导以法莲行走，','用膀臂抱着他们，','他们却不知道是我医治他们。','我用慈绳爱索牵引他们。');
// 孩子松开父亲的手，前面的道路露出断口。结尾沿用父亲的肩宽与衣色。
scene(163,164,'v_child',c=>{
 c.floor(59,724);c.floor(837,950);path(c.back,'M724 420L751 442L763 471M837 420L806 447L798 471',wood,3.5);
 const f=c.actor(181,260,{beard:true,c:straw,face:'content',pose:'bow'});
 const p=c.child(266,155,{face:'smile',pose:'stand',extra:{a2:-138,e2:-8}});
 const a=c.T(163,'学会'),s=c.T(164,'挣开');
 f.w(a-.35,321,2.36,{amp:.11});p.w(a-.35,403,2.36,{amp:.52});
 f.p(.19,'reach','smile',.67,{lean:28,head:17});
 c.touch(f,1,.19,s+.29,()=>wrist(p,2));
 p.p(s-.11,'open','grin',.47);p.p(s+.48,'stand','grin');
 p.w(s+.46,699,2.46,{amp:1.22});f.p(s+.28,'give','wow');f.w(s+.8,508,1.87);
 const h=c.T(164,'往坑里');
 p.p(h-.15,'tense','wow',.71,{head:23});f.p(h,'reach','worry',.73,{lean:24});
});
idea(165,166,'expulsion','追求耻辱本身','就是要做一件不可以的事，','要跟神对着干。',[166,'要跟神']);
question(167,167,'monk',[167,'人心怎么会坏到这个地步？']);
words(168,168,'grace',[168,'label','回到第十一句'],[168,'quote','它跌在深渊的底里，'],[[168,'你却',-.56],'big','你却怜悯它。']);
scene(169,169,'dawn',c=>{
 c.floor();const p=c.actor(475,249,{pose:'hugKnees',face:'sad',beard:true});
 p.p(.54,{head:26},'worry',1.22);const a=c.T(169,'然而');
 c.sun(692,153,122,a-1.43,1.38);p.p(a-1.14,'kneel1','look',1.04,{head:-12});
});
together(169,'以弗所书 2:1  节选','你们死在过犯罪恶之中。');
verse(170,171,'sunbeams','以弗所书 2:4–5','然而，神既有丰富的怜悯，','因他爱我们的大爱，','当我们死在过犯中的时候，','便叫我们与基督一同活过来。','你们得救是本乎恩。');
scene(172,173,'prodigal',c=>{
 c.floor(47,957);const h=c.on(homeG(c.back,857,Y,1.55),.19);h.lit(c.tl,.87);
 const p=boy(c,112,{face:'worry',pose:'bow'}),f=c.actor(717,260,{f:-1,c:straw,beard:true,pose:'stand',face:'look'});
 const a=c.T(172,'远方'),t=c.T(173,'动了'),r=c.T(173,'跑去'),meet=c.T(173,'抱着')+.13;
 p.w(a-.71,423,t-a+1,{amp:.61});
 f.p(c.T(173,'看见')-.76,'think','wow');f.p(t-.5,'open','happy');c.pulse(f,t-.58);
 f.w(r-.88,471,Math.max(1.12,meet-r+.88),{amp:1.16});
 p.p(r-.52,'stand','look',.76,{head:-12});p.p(meet-.24,'hug','content',.78,{head:-4,lean:6});
 f.p(meet-.1,'hug','content',.72,{head:16,lean:6});
 c.touch(f,1,meet-.23,c.end+.3,()=>[413,246],.44);c.touch(p,1,meet-.25,c.end+.3,()=>[477,268],.47);
 f.yes(c.end-1.51,2,4);
});
together(172,'路加福音 15:20  节选','相离还远，他父亲看见，就动了慈心，','跑去抱着他的颈项，连连与他亲嘴。');

// 三句话各留一屏，最后的问题给观众足够的时间。
words(174,176,'moses',[174,'label','第四章  ·  第一句'],[175,'line','偷窃不对。'],[[175,'法律'],'answer','这条法律刻在每一个人的心里。'],[176,'note','窃贼也不愿意被偷。']);
scene(177,178,'pears',c=>{
 const p=boy(c,449,{pose:'carry',face:'neutral'});c.floor(47,954);basket(c,209,.23,1.26,true);
 feed(c,p,c.T(177,'喂猪')-.98);
 const t=c.T(178,'因为');p.p(t-.43,'think','worry');p.p(t+1.56,'bow','sad',1.11);
});
together(177,'第四章  ·  第二句','他偷，是因为这勾当是不许可的。');
words(179,180,'grace',[179,'label','第四章  ·  第三句'],[179,'quote','罪最深的根，是不服神。'],[[179,'主人',-1.16],'line','要做自己的主人。'],[180,'answer','可是，神也怜悯它。']);
scene(181,181,'pears',c=>{
 const p=read(c,246,false);c.floor(109,895);
 p.p(.31,'give','look');p.p(1.34,'carry','neutral',.71,{head:18});
 const t=c.T(181,'我的生命');orchard(c,680,t-.89,.87);
 p.p(t-.21,'give','worry',.89,{head:-3});p.yes(c.end-1.43,1,6);
});
question(182,182,'philosopher',[182,'我的生命里有没有一棵梨树？'],[[182,'不需要'],'明明不需要，也不太喜欢，'],[[182,'因为'],'却因为不许可，才偏要去做。']);
scene(183,184,'harvest',c=>{
 const p=read(c,257);c.floor(139,891);p.p(.52,'give','smile');
 c.note(643,116,'第五章',c.T(183,'第五章')-.21,straw,32);c.sun(690,191,135,c.T(183,'一切')-.93);
 p.p(c.T(183,'神造'),'carry','content',1.03,{head:16});
 const things=['金银','地位','友谊','生命'];
 for(let i=0;i<4;i++)c.note(497+99*i,244,things[i],c.T(184,things[i])-.38,light,31);
 p.p(c.T(184,'动人'),'give','look');p.p(c.T(184,'人犯罪'),'carry','worry',.85,{head:16});
});
words(185,185,'cicero',[185,'label','罗马共和国末期'],[185,'line','阴谋家'],[[185,'卡提利纳',-.84],'answer','卡提利纳']);
scene(186,186,'study',c=>{
 const p=boy(c,337,{face:'look',pose:'think'});c.floor(133,837);
 c.on(pear(c.back,657,221,3.3,-9),.1);
 p.p(.64,'give','look');p.p(c.T(186,'什么'),'think','neutral');
 const t=c.T(186,'下次');p.p(t-.48,'wave','smile');p.waveHand(c.tl,t+.06,1.31,.74);p.say(t+.21,1.46,'smile');
});
