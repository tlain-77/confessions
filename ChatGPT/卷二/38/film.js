// 卷二第五章。把手中拿着的东西，与仰头望见的光，放在同一条视线上。
const brass='#edc67f',silver='#c3d9e3',blue='#90c7c9',berry='#e99984',wine='#773e3a',night='#262831';
const chapter=(a,b,art)=>book(a,b,art,'卷二 · 第五章',bookText.slice(a,b+1).join(''));
function trace(c,g,d,t,span=1,col=brass,w=2.6){
 const stroke=path(g,d,col,w),size=stroke.getTotalLength();
 stroke.setAttribute('stroke-dasharray',size+' '+size);
 stroke.setAttribute('stroke-dashoffset',size);
 c.on(stroke,t,.08);
 c.move(stroke,t,span,{attr:{'stroke-dashoffset':0}});
 return stroke;
}
function coin(g,x,y,k=1,c=brass){
 const body=group(g,x,y,0,k);
 oval(body,0,0,31,31,c,2.6,c===silver?'#485562':'#7b5229');
 oval(body,0,0,26,26,c,1.8);
 path(body,'M-17 15Q-3 12 -9 4C-27 -23 10 -24 10 -11L15 -4L11 -2Q13 6 6 5L6 10L14 15Z',c,1.8,c===silver?'#7a8f9d':'#ac773a');
 path(body,'M-14 -6 Q-3 -6 -6 -16 M-2 -10 Q-8 -2 -13 -1',c,1.7);
 dot(body,7,-8,1.5,night);
 return body;
}
function pear(g,x,y,k=1){
 const fruit=group(g,x,y,9,k);
 path(fruit,'M1 -23Q-6 -35 3 -43',wood,3);
 path(fruit,'M-1 -32Q9 -45 24 -39Q14 -26 -1 -32Z',leaf,2,'#415846');
 path(fruit,'M1 -26C-11 -28 -11 -12 -18 -6C-43 22 5 36 21 17C32 6 17 -6 12 -13C10 -20 9 -26 1 -26Z','#dace91',2.6,'#898046');
 path(fruit,'M-15 0Q-21 9 -14 14','#dfcd8c',2);
 for(const [a,b] of [[11,13],[7,10],[12,6],[-4,-11]])dot(fruit,a,b,1.6,'#483b29');
 return fruit;
}
function reader(c,x,f=1){
 const p=c.actor(x,258,{f,pose:'carry',face:'look',beard:true,extra:{head:18}});
 const g=group(p.root);p.hold(g,1,4,-4,-5);
 path(g,'M-45 -12Q-24 -16 0 -6Q24 -16 45 -12L43 17Q18 14 0 24Q-18 14 -43 17Z',wood,3,wine);
 path(g,'M-41 -18Q-17 -19 0 -9Q17 -19 41 -18V13Q16 11 0 21Q-16 11 -41 13Z',light,2,'#95724e');
 path(g,'M0 -9V20M-29 -9L-9 -4M-29 0L-9 5M9 -4L29 -9M9 5L29 0',light,1.7);
 return p;
}
const {pigG,troughG,homeG}=FIG22H;
function handFruit(p){
 const g=group(p.root);
 p.hold(g,1,4,-14);pear(g,0,0,.82);
 return g;
}
function ledge(g,x,y,w,h){
 const block=group(g,x,y);
 path(block,'M0 0H'+w+'V'+h+'H0Z',wood,2.5,'#493a33');
 path(block,'M-5 0H'+(w+5)+'M0 8H'+w,light,2.3);
 return block;
}

// 同一只手先端详果子，继而松开。说到“请看我的心”时，视线离开食槽。
scene(0,1,'study',c=>{
 const p=reader(c,262),a=c.T(1,'第四章'),b=c.T(1,'偷梨');
 c.floor(115,465);p.p(.08,'give','smile');p.say(.46,.89);p.p(1.45,'carry','look',.67,{head:22});
 c.note(687,81,'卷二  ·  第四章',a-.4,brass,26);
 const fruit=group(c.back,690,276);pear(fruit,0,0,3.5);
 c.on(fruit,b-.6,.95);c.move(fruit,b+.28,3,{rotation:-12,svgOrigin:'690 276'});
 p.p(b-.3,'give','neutral',.88);p.p(c.T(1,'形色'),'carry','worry',.92,{head:12});
});bg(1,'pears');
scene(2,3,'starry',c=>{
 c.floor();const p=c.actor(324,242,{pose:'carry',hair:true,face:'look',extra:{head:14}});
 const fruit=handFruit(p),t=c.T(2,'喂猪'),u=c.T(3,'对神');
 const pig=c.on(pigG(c.back,794,Y,1.73,-1),.09),basin=c.on(troughG(c.back,630,Y,171),.05);
 p.w(.16,471,1.76,{amp:.29});p.p(t-1.02,'give','neutral',.76,{a1:60,e1:8,lean:16});
 const [x,y]=p.handAt();c.off(fruit,t-.17,.05);
 const piece=c.on(group(c.svg),t-.18,.06);pear(piece,0,0,.82);
 c.follow(piece,v=>{
  const f=clamp((v-t+.18)/.84),d=clamp((v-t-.66)/.32);
  return [x+4+(627-x)*f+10*d,y-14+(369-y+14)*f-170*f*(1-f)-16*Math.sin(d*Math.PI),133*f+27*d];
 });
 p.p(t+.13,'stand','tired',.65,{head:24});
 c.move(pig,t+.49,.66,{rotation:-9,svgOrigin:'794 415',repeat:1,yoyo:true});
 p.p(c.T(3,'不允许')-.52,'think','worry');
 for(const g of [pig,basin,piece])c.off(g,u-.37,.96);
 c.sun(679,170,145,u-.51);p.p(u-.08,'kneelPray','sad',1.12,{head:-15});
 c.pulse(p,c.T(3,'请看')-.21);
});bg(3,'prayer');
words(4,5,'portrait',[4,'label','从第四章到第五章'],[[4,'提出'],'line','我为什么要偷？'],[[5,'更大'],'answer','一般人为什么犯罪？']);
words(6,6,'study',[6,'label','忏悔录  ·  卷二'],[6,'main','第五章'],[[6,'十八句'],'answer','通读十八句']);

// 先通读。按句读翻页，避免把一长串“抛弃了”拆成不相连的论断。
chapter(7,8,'money');
chapter(9,10,'rome');
chapter(11,11,'creation');
chapter(12,12,'hands');
chapter(13,15,'monk');bg(15,'bible');
chapter(16,17,'angelus');
chapter(18,18,'study');
chapter(19,19,'sunrise');
chapter(20,21,'david');
chapter(22,22,'melencolia');
chapter(23,24,'pollice');
chapter(25,26,'rome');bg(26,'cicero');
chapter(27,27,'philosopher');
words(28,29,'creation',[28,'label','第五章  ·  两段'],[[28,'前七句'],'term','第一至七句'],[[28,'神造'],'line','神造的东西都有它的美。'],[29,'quote','放下了更好的，去追求次好的。']);
scene(30,30,'cicero',c=>{
 const p=reader(c,223);c.floor(109,401);p.p(.52,'give','look');
 c.note(662,145,'第八至十八句',.05,brass,27);
 c.note(662,237,'人为什么犯罪？',c.T(30,'为什么')-.41,light,39);
 c.note(662,325,'杀人犯与卡提利纳',c.T(30,'杀人犯')-.4,blue,27);
 p.p(c.T(30,'举了'),'carry','neutral');p.p(c.T(30,'好我')-.29,'carry','smile',.72,{head:22});
});

// 先让人看见金器的光，再解释“同情心”在这里的意思。
chapter(31,32,'money');
scene(33,34,'portrait',c=>{
 c.floor(108,887);
 const p=c.actor(279,269,{pose:'think',beard:true,face:'look'});
 const a=c.T(33,'美好'),b=c.T(34,'金银');
 p.p(a-.36,'open','smile');p.yes(c.T(33,'重要')-.42);
 const g=group(c.back,657,250);
 c.on(coin(g,-72,-35,2.24,silver),b-.46,.73);c.on(coin(g,61,39,2.57),b-.09,.66);
 p.p(b-.41,'give','neutral');p.p(c.T(34,'身体'),'stand','look',.58,{head:15});
 p.p(c.T(34,'快乐'),'open','happy');p.p(c.T(34,'他说'),'point','smile');p.yes(c.T(34,'动人'));
});
together(33,'忏悔录  ·  卷二第五章','美好的东西，金银以及其他，都有动人之处。');
scene(35,36,'artofpainting',c=>{
 const p=c.actor(180,253,{pose:'stand',face:'look'});c.floor(80,925);
 const spot=c.T(35,'三星堆'),staff=c.T(36,'金杖'),mask=c.T(36,'金面具');
 c.note(591,81,'一九八六年  ·  四川广汉三星堆',.12,light,26);
 const stand=ledge(c.back,392,372,460,48);
 c.on(stand,spot-.42);
 p.w(.3,278,1.59);p.p(spot,'point','look');p.p(c.T(35,'金器')-.26,'think','neutral');
 const baton=group(c.back,465,364);
 path(baton,'M-7 5V-238Q-1 -244 7 -238V5Z',brass,2.3,'#b37d36');
 path(baton,'M-2 3V-165M-6 -235H6 M-6 -179H6M-6 -218L6 -206L-6 -194L6 -183',light,1.7);
 c.on(baton,staff-.56,.76);
 const face=group(c.back,678,233);
 path(face,'M-83 -71Q0 -81 83 -71L78 12L50 71L0 87L-50 71L-78 12Z',brass,3,'#b98339');
 for(const dir of [-1,1]){
  const side=group(face);side.setAttribute('transform','scale('+dir+' 1)');
  path(side,'M83 -53L112 -61L112 -6L81 2M87 -36L101 -43V-14L87 -11',brass,3,'#93602f');
  path(side,'M10 -12Q31 -37 66 -28Q47 0 10 -12Z',light,2.4,night);
  path(side,'M10 -34Q39 -49 69 -45M32 13L59 4',brass,3);
 }
 path(face,'M-6 -32L-11 16L0 21L11 16L6 -32 M-39 44Q0 27 39 44Q0 58 -39 44Z',light,2.5,'#66422a');
 c.on(face,mask-.41,.83);
 p.p(staff-.41,'pointUp','look');p.p(mask+.22,'relax','wow');p.p(c.T(36,'好看')-.6,'give','smile');
 p.p(c.T(36,'为什么')-.46,'think','look');p.p(c.T(36,'因为')-.35,'pray','content',.74,{head:-12});
});bg(36,'money');
words(37,37,'study',[37,'label','周士良译  ·  肉体接触的快感'],[[37,'先生'],'key','同情心']);
scene(38,38,'mother',c=>{
 c.floor(149,834);
 const a=c.actor(242,250,{pose:'crossF',face:'tired',hair:true}),b=c.actor(774,263,{f:-1,dress:true,c:blue,face:'smile'});
 const cold=c.T(38,'冷的'),warm=c.T(38,'暖的'),hug=c.T(38,'轻轻');
 a.shakeBody(c.tl,cold-.32,1.38,.61);
 b.w(.53,586,2.17);a.w(warm-.55,443,1.73,{amp:.35});
 b.p(warm-.48,'give','smile');a.p(warm-.21,'reach','look');
 a.w(hug-1.36,482,1.11,{amp:.17});a.p(hug-.82,'hug','content',.92,{lean:8,head:6});
 b.p(hug-.7,'hug','content',.89,{lean:7,head:3});
 for(const [one,two] of [[a,b],[b,a]])c.touch(one,1,hug-.74,c.end+.55,()=>two.chestAt(two.st),.55);
});
together(38,'“同情心”在这里的意思','一种相合、相投的感觉。');
// 镜头停在小猴身上，观察它离开奶瓶以后去哪里。
scene(39,43,'mother',c=>{});
verse(44,44,'creation','提摩太前书 4:4','凡神所造的物都是好的，','若感谢着领受，就没有一样可弃的。');

// 从高处受人礼敬，近看就知道哈曼在意的是哪一人。
chapter(45,45,'rome');
scene(46,47,'pollice',c=>{
 c.floor(113,902);
 const p=c.actor(560,233,{pose:'open',face:'smile',beard:true});
 const step=ledge(c.back,401,328,315,92);ledge(step,18,-20,279,20);
 p.st.y=p.cur.y=Y-112;
 const rays=c.sun(562,159,141,.42,.91);
 const a=c.T(46,'光彩'),b=c.T(46,'危险'),d=c.T(47,'为什么');
 p.p(a-.57,'up','happy',.86);p.p(a+.83,'relax','neutral',.95);
 c.off(rays,b-.59,1.17);p.p(b-.68,'tense','worry');p.p(c.T(47,'报复')-.39,'point','angry',.48,{lean:19,head:10});
 p.shakeBody(c.tl,c.T(47,'饥渴')-.4,.81,.61);
 p.p(d-.19,'cross','frown',.73);p.p(d+1.62,'think','worry');
});
question(48,48,'melencolia',[48,'地位越高，越在乎面子。'],[[48,'面子被'],'为什么咽不下这口气？']);
scene(49,51,'solomon',c=>{
 c.floor(71,939);
 const h=c.actor(114,263,{face:'smile',beard:true,c:brass,pose:'cross'});
 const court=[405,537,704,861].map((x,i)=>c.actor(x,i===2?248:228,{f:-1,face:'neutral',beard:i%2===0,c:i===2?blue:light,appear:.56+.26*i}));
 const t=c.T(50,'跪拜'),m=c.T(50,'末底改'),r=c.T(51,'怒气');
 h.w(.35,238,2.69,{amp:.45});h.p(c.T(49,'权势'),'give','smile');c.note(225,91,'权势',c.T(49,'哈曼')-.39,brass,29);
 for(const [i,p] of court.entries()){
   if(i===2)continue;
   p.p(t-.96+i*.15,'kneel','neutral',.81,{lean:22,head:15});
   p.p(t+.05+i*.15,'kneel','neutral',.62,{lean:43,head:15});
 }
 c.note(707,116,'不跪拜',m-.54,blue,27);
 court[2].p(m-.44,'relax','look',.71,{head:-6});h.p(m-.63,'tense','worry');
 h.p(c.T(51,'不跪')-.36,'point','frown',.63);court[2].p(c.T(51,'不拜'),'stand','neutral');
 h.p(r-.36,'tense','angry',.5,{lean:11});h.shakeBody(c.tl,r,.93,.9);
});bg(51,'rebuke');
together(49,'以斯帖记 3:5','哈曼见末底改不跪不拜，他就怒气填胸。');
words(52,52,'rebuke',[52,'label','以斯帖记 3:6  ·  大意'],[52,'line','只因一人不肯跪拜，'],[[52,'杀尽'],'warm','他竟要杀尽全国的犹太人。']);
words(53,53,'fankuan',[53,'label','史记  ·  伍子胥列传'],[[53,'春秋'],'main','伍子胥'],[[53,'父亲'],'quote','父亲和哥哥被楚平王杀了。']);
scene(54,55,'sierra',c=>{
 c.floor(78,936);
 const army=group(c.back,737,420);
 path(army,'M-151 0V-155H-121V-129H-89V-155H-59V-129H-24V-155H4V-129H39V-155H70V-129H104V-155H132V0H39V-49A43 43 0 0 0 -47 -49V0Z',wood,2.6,'#60483c');
 path(army,'M-150 -107H130M-150 -97H130M-72 -154V-226H62V-154 M-90 -226Q-48 -231 -4 -266Q36 -231 82 -226Z',wood,3,night);
 c.on(army,.15);const city=c.note(731,102,'楚都',.35,light,27);
 const lead=c.actor(236,237,{pose:'stand',beard:true,face:'frown'}),s=c.actor(106,221,{face:'neutral',c:blue});
 for(const [i,p] of [lead,s].entries()){
  const staff=group(p.root);p.hold(staff,1);
  path(staff,'M0 -184V88',wood,4);
  path(staff,'M0 -174L-87 -160L-69 -135L-89 -116L0 -125Z',brass,2,wine);
  p.p(.1,'carry','frown');p.w(.48+i*.2,489-i*137,3.58,{amp:.21});
 }
 const d=c.T(54,'已经死了'),q=c.T(55,'坟'),r=c.T(55,'三百下');
 c.off(army,d-.82,.92);c.off(city,d-.82,.92);s.fade(c.tl,d-.4,.21,.8);
 lead.p(d-.54,'cross','frown',.94,{head:14});
 const hill=group(c.back,732,420);
 path(hill,'M-125 0Q-100 -86 -43 -77L34 -79Q93 -82 128 0Z',wood,2.4,'#4f4035');
 path(hill,'M-34 -24V-152Q0 -181 34 -152V-24Z',wood,2.4,night);
 for(let j=0;j<3;j++)path(hill,'M-10 '+(-127+j*23)+'h20',wood,2);
 c.on(hill,d-.61,.84);lead.p(q-.7,'point','angry');lead.p(q+.39,'tense','frown',.68);
 c.off(hill,r-1.66,.67);c.note(731,232,'“鞭之三百”',r-1.12,berry,32);
 lead.p(r-.97,'cross','tired',.86,{head:23});
});bg(55,'vanitas');
chapter(56,56,'bible');

// 界限在这里画出，结尾再让手停在同一条线前。
function boundary(c,t){
 const stop=group(c.svg);
 trace(c,stop,'M535 123V422',t,.73,berry,3.5);
 c.on(dot(stop,535,123,6,berry),t,.4);
 return stop;
}
scene(57,57,'moses',c=>{
 c.floor(105,890);
 const p=c.actor(237,249,{pose:'relax',face:'look'});
 c.on(coin(c.back,697,242,1.59),.14);
 const a=c.T(57,'界限'),d=c.T(57,'为了'),b=c.T(57,'离开神');
 p.w(.31,418,2.31);p.p(a-.83,'reach','look',.77,{lean:12});
 c.touch(p,1,a-.6,d-.22,()=>[526,243],.31);
 boundary(c,a-.62);
 p.p(d-.52,'tense','worry',.62);p.p(b-.52,'think','neutral');
 p.turn(c.tl,b+.36,-1,.38);c.sun(197,186,130,b+.29);
 p.p(c.T(57,'违背')-.29,'pray','content',.91,{head:-17});
});
paired(58,58,'money','为得到它，做了什么？',[58,'钱','偷窃',[58,'偷来']],[[58,'地位'],'地位','出卖别人',[58,'出卖']]);

// 从一个人看到细胞，再把视线放回人的心上。
chapter(59,59,'creation');
scene(60,61,'doctor',c=>{
 c.floor(110,413);
 const p=c.actor(243,279,{face:'smile',pose:'open'});
 const t=c.T(60,'身体'),u=c.T(60,'细胞'),b=c.T(61,'精密');
 p.p(t-.47,'give','look');p.yes(t+.53);p.p(u-.4,'think','look');
 const cells=group(c.back,675,244);
 const small=[];
 for(let i=0;i<6;i++){
   const r=i*Math.PI/3;
   const cell=group(cells,117*Math.cos(r),113*Math.sin(r),13*i);
   oval(cell,0,0,51,47,blue,2,'#2a4146');oval(cell,7,4,16,13,silver,1.6,'#506274');
   c.on(cell,t+.54+i*.17);small.push(cell);
 }
 const central=group(cells);
 oval(central,0,0,57,56,blue,2.5,'#284347');
 oval(central,0,-3,30,24,silver,1.7,'#496774');
 for(const [x,y] of [[34,-18],[-26,28],[14,40],[-38,-10],[-19,-34]])dot(central,x,y,3,blue);
 c.on(central,u-.76);const start=c.T(61)-.34;
 for(const other of small)c.off(other,start,.55);
 c.follow(central,v=>[0,0,0,1+1.93*ease((v-start)/.95)]);
 for(let i=0;i<3;i++)trace(c,cells,'M-44 '+(-36+28*i)+'h'+(90-7*i),b-.44+.27*i,.61,light,3.3);
 p.p(b-.49,'point','smile');p.yes(b+.47);
});
verse(62,63,'prayer','诗篇 139:14','我要称谢你，因我受造，奇妙可畏。','你的作为奇妙，这是我心深知道的。');
scene(64,64,'sunrise',c=>{
 c.floor(201,781);c.sun(658,180,137,.06);
 const p=c.actor(396,254,{pose:'pray',face:'content'});
 c.pulse(p,.16);p.p(.61,'open','happy',1.12,{head:-23});p.p(c.T(64,'本身')-.36,'pray','smile',.76,{head:-7});
});
chapter(65,65,'hands');

// 两人分钱时，额外的一枚落在管仲这一边。随后鲍叔牙转身向齐桓公引见他。
function merchant(c,x,f,color=light){
 return c.actor(x,246,{f,c:color,face:'smile'});
}
scene(66,67,'fankuan',c=>{
 c.floor();const a=merchant(c,202,1),b=merchant(c,808,-1,blue);
 a.w(.28,308,1.67);b.w(.54,692,1.82);
 c.note(302,93,'家贫',c.T(67,'年轻时')-.38,light,29);
 c.note(695,93,'知己',c.T(66,'鲍叔牙')-.39,blue,29);
 a.p(c.T(66,'管仲'),'give','smile');b.p(c.T(66,'好朋友')-.46,'bow','happy');
 const k=c.T(67),t=c.T(67,'分钱'),u=c.T(67,'多拿');
 a.p(k,'cross','worry');b.p(k+.23,'relax','look');
 const table=group(c.back,500,348);
 path(table,'M-161 0H161V14H-161ZM-134 14V71M134 14V71',wood,4,'#52352f');
 c.on(table,k+.19,.77);
 a.p(t-.77,'give','look',.81,{head:21});b.p(t-.47,'give','smile',.68,{head:19});
 for(let i=0;i<5;i++){
   const g=group(c.back);oval(g,0,0,21,6,brass,2,'#957440');
   c.on(g,k+1.15+.12*i,.35);
   const place=i===4?u-.59:t-.62+i*.28,dir=i%2===0?-1:1;
   c.follow(g,v=>{
    const r=ease((v-place)/.64);
    return [500+dir*104*r,341-8*(4-i)*(1-r)-8*Math.floor(i/2)*r-136*r*(1-r)];
   });
 }
 a.p(u-.58,'reach','neutral',.54,{lean:14,head:13});b.yes(u-.25);
});
scene(68,69,'solomon',c=>{
 c.floor();const a=merchant(c,201,1),b=merchant(c,513,-1,blue);
 a.p(.15,'bow','worry');b.p(.53,'give','smile');b.yes(1.22);
 const t=c.T(68,'后来'),d=c.T(68,'推荐'),u=c.T(69,'宰相');
 a.p(t-.75,'relax','neutral');b.turn(c.tl,t,1,.5);b.p(t+.28,'point','look');
 const king=c.actor(834,260,{f:-1,appear:t-.32,pose:'stand',c:brass,beard:true});
 crown(king.headG,0,-20,.99,{op:1});
 b.p(d-.67,'open','smile',.78);b.say(d,.99);
 king.p(d+.5,'give','smile');a.w(d+.21,351,1.56);
 a.p(u-.78,'bow','content');king.yes(u);b.turn(c.tl,u+.48,-1,.42);
 a.p(c.T(69,'管仲说')-.4,'give','smile');a.say(c.T(69,'生我'),2.29);
 b.p(c.T(69,'知我')-.37,'bow','content');
});
together(68,'史记  ·  管晏列传','生我者父母，知我者鲍子也。');
scene(70,71,'hands',c=>{
 c.floor(163,867);
 const a=c.actor(194,268,{beard:true,face:'smile'}),b=c.actor(813,251,{hair:true,f:-1,c:blue,face:'look'});
 const t=c.T(70,'约拿单'),u=c.T(70,'大卫'),r=c.T(71,'爱大卫');
 a.w(.5,363,2.51);b.w(.87,643,2.26);
 a.p(t,'give','smile');b.p(u,'give','smile');
 c.pulse(a,t+.31);c.pulse(b,u+.35);
 a.w(r-.72,449,1.47,{amp:.27});b.w(r-.52,554,1.38,{amp:.26});
 a.p(r+.11,'hug','content',.73,{lean:8,head:4});b.p(r+.23,'hug','content',.83,{lean:7,head:5});
 for(const [p,q] of [[a,b],[b,a]])c.touch(p,1,r+.25,c.end+.3,()=>q.chestAt(q.st),.61);
});
together(70,'撒母耳记上 18:1  节选','约拿单的心与大卫的心深相契合。','约拿单爱大卫，如同爱自己的性命。');
scene(72,73,'v_youth',c=>{
 c.floor();
 const p=c.actor(576,235,{pose:'carry',hair:true,face:'look',extra:{head:22}});
 handFruit(p);
 const label=c.note(506,95,'第八章  ·  第九章',c.T(72,'到了')-.25,light,30);
 p.p(c.T(72,'会发现')-.24,'give','worry',.83,{head:17});
 const a=c.T(73,'那天晚上'),b=c.T(73,'贪恋'),d=c.T(73,'伙伴');
 const m=c.actor(107,222,{appear:a,face:'grin',c:blue,hair:true}),n=c.actor(273,241,{appear:a+.37,face:'smile',hair:true,c:brass});
 m.w(a+.18,246,1.75);n.w(a+.48,409,1.84);
 p.p(a,'stand','neutral');p.turn(c.tl,b-.67,-1,.52);c.off(label,b-.31,.44);
 p.p(b+.32,'stand','smile');n.p(b+.15,'wave','grin');n.waveHand(c.tl,b+.65,1.46,.63);
 p.p(d-1.42,'wave','happy',.7,{a1:9,e1:9,a2:147,e2:25});
 c.note(419,102,'伙伴',d-.43,brass,36);m.p(d-.51,'open','happy');
});bg(73,'starry');

// “抛弃了”连着出现四次。整页读完，才给出讲者对这句话的解释。
chapter(74,76,'prayer');bg(76,'bible');
words(77,78,'portrait',[77,'label','第五章  ·  讲者释义'],[[77,'解释'],'line','罪不是去爱一样坏东西，'],[[78,'爱错'],'key','罪是爱错了次序。']);
scene(79,80,'lightworld',c=>{
 const p=c.actor(145,259,{face:'look',pose:'give'});
 c.floor(71,288);
 const list=group(c.back,616,262);
 c.note(619,69,'人心里的次序',.13,light,29);
 path(list,'M-308 -147H308M-308 -4H308M-308 140H308',wood,1.7);
 c.note(-274,-76,'一',.22,wood,27,list);c.note(-274,65,'二',.33,wood,27,list);
 const goods=group(list),highest=group(list);
 const t=c.T(79,'神是'),up=c.T(80,'放在'),out=c.T(80,'抛弃');
 for(const [i,name] of ['金银','快乐','地位','生命','友谊'].entries()){
   const x=-187+i*104,a=c.T(79,name);
   c.note(x,0,name,a-.26,blue,29,goods);
 }
 c.note(12,0,'至善',t-.35,brass,42,highest);
 p.p(c.T(79,'地位')-.26,'point','look',.77,{a1:59,head:14});
 p.p(c.T(79,'次要的')-.47,'think','neutral');p.p(t-.27,'pointUp','smile');
 // 卡片上下易位时先侧开，避开文字互相覆盖。
 c.follow(goods,v=>[0,67-143*ease((v-up+.5)/1.42)]);
 c.follow(highest,v=>{
   const z=ease((v-up+.82)/2.35);
   return [306*Math.sin(Math.PI*z),-76+143*z,0,1-.42*Math.sin(Math.PI*z)];
 });
 p.p(up-.82,'reachUp','look');p.p(up+.85,'relax','worry',.78,{head:18});
 c.off(highest,out-.29,.97);p.p(out,'cross','sad',.94,{head:19});
});bg(80,'money');
words(81,82,'g_hippo',[81,'label','奥古斯丁  ·  《上帝之城》十五卷二十二章'],[[81,'定义'],'note','大意'],[82,'key','美德就是爱的秩序。']);
verse(83,84,'hands','马太福音 22:37–39  节选','你要尽心、尽性、尽意爱主你的神。','这是诫命中的第一，且是最大的。','其次也相仿，就是要爱人如己。');
verse(85,86,'sermon','马太福音 10:37','爱父母过于爱我的，不配做我的门徒。','爱儿女过于爱我的，不配做我的门徒。');
scene(87,87,'cassatt',c=>{
 const older=c.actor(279,253,{beard:true,pose:'stand',face:'smile',c:blue,extra:{lean:11}});
 const p=c.actor(436,249,{pose:'give',f:-1,face:'smile'}),child=c.child(763,169,{f:-1,face:'happy',c:brass});
 c.floor(131,842);
 older.p(.15,'give','happy');p.p(.35,'bow','content');
 const kids=c.T(87,'儿女'),good=c.T(87,'好的'),d=c.T(87,'神吩咐'),r=c.T(87,'一旦');
 child.w(kids-.33,558,1.72);child.p(kids+.66,'reachUp','smile');
 p.turn(c.tl,kids+.11,1,.51);p.p(good-.29,'squat','smile',.81,{lean:18});
 c.touch(p,1,good+.16,d+.91,()=>child.headAt(child.st),.28);
 c.sun(645,121,99,d-.34);
 older.p(d-.24,'pray','content');child.p(d+.37,'pray','content');
 p.p(r-.53,'stand','look');p.p(r+.46,'think','worry',.7,{head:-11});p.p(c.end-1.21,'cross','sad',.68,{head:18});
});
scene(88,89,'letter',c=>{
 const desk=group(c.back,285,317);
 path(desk,'M-159 -4H163V8H-159Z M-126 8V103 M141 8V103',wood,4,'#543932');
 path(desk,'M2 -8L30 -31L133 -31L153 -8Z',light,2,'#937859');
 c.floor(74,932);
 const p=c.actor(247,253,{beard:true,pose:'stand',face:'tired',extra:{lean:21,head:19}});
 const pen=group(p.root);p.hold(pen,1,0,0,-24);
 path(pen,'M0 12V-24 M0 -17Q-16 -37 4 -66Q12 -41 0 -17Z',light,2.5,'#675348');
 const a=c.T(88,'写'),b=c.T(88,'为了家人'),d=c.T(89,'去贪');
 c.touch(p,1,a-.92,b-.18,t=>[309+12*(t-a)+9*Math.sin(t*7),286+3*Math.sin(9*t)],.37);
 for(let i=0;i<3;i++)trace(c,desk,'M'+(37+11*i)+' -'+(25-i*5)+'l5 2 6 -2 7 1 14 -2',a-.34+.5*i,.57,night,1.6);
 c.off(pen,b-.28,.27);p.p(b-.55,'relax','worry');p.say(b,.99,'worry');
 const h=c.on(homeG(c.back,785,Y,1.69),b-.42,.81);h.lit(c.tl,b+.34);
 c.note(720,125,'“为了家人，为了孩子。”',b-.06,light,29);
 p.p(c.T(89),'give','smile');const g=group(c.back);
 coin(g,0,0,1.36);c.on(g,d-.87,.59);
 c.follow(g,v=>{
   const z=ease((v-d+.37)/1.26);
   return [610-228*z,254-11*z-53*Math.sin(Math.PI*z),-16+27*z];
 });
 p.p(d-.45,'reach','look',.64,{lean:18});p.p(d+.92,'cross','sad',.92,{head:18});
});bg(89,'money');
scene(90,91,'calvin',c=>{
 c.floor(84,886);
 const a=c.actor(267,251,{face:'look',pose:'carry'});c.pulse(a,c.T(90,'心是')-.55);
 const k=c.T(90,'偶像'),e=c.T(91,'泥像'),f=c.T(91,'放在神'),u=c.T(91,'变成');
 const stone=c.on(ledge(c.back,511,316,274,104),k-.44,.8),bust=group(c.back,650,315);
 path(bust,'M-69 0L-62 -55L-27 -70L-25 -89C-69 -169 68 -169 25 -89L27 -70L62 -55L69 0Z',wood,3,'#594f4a');
 path(bust,'M-15 -115H-6M7 -115H14M-9 -95H9 M-27 -70L13 -6',wood,2.4);
 c.on(bust,k,.81);a.p(k-.31,'point','neutral');
 c.off(bust,e+.51,.72);
 const money=group(c.back);coin(money,0,0,2.43);c.on(money,e+.94,.62);
 c.follow(money,t=>{
  const v=ease((t-e-.97)/(f-e+.42));
  return [439+211*v,293-57*v-419*v*(1-v),14*(1-v)];
 });
 a.p(e+.36,'carry','look');a.p(f-.63,'reachUp','wow');a.p(u-.94,'kneelPray','neutral',1.26);
});
together(90,'加尔文  ·  大意','人的心是一座不停制造偶像的工厂。');
words(92,93,'philosopher',[92,'label','路易斯  ·  大意'],[[92,'把第一'],'line','把第一的放在第一，第二的也会加给你。'],[93,'answer','把第二的放在第一，'],[[93,'你连'],'line','你连第二的也要失去。']);
verse(94,94,'sunbeams','马太福音 6:33','你们要先求他的国和他的义，','这些东西都要加给你们了。');

// 田里的丰收是真的，农夫的快乐也是真的。
chapter(95,96,'sunrise');
words(97,97,'angelus',[97,'label','欢忭  ·  欢喜'],[97,'line','世上的东西能让人快乐，'],[[97,'跟神'],'answer','可是跟神比，差得远。']);
verse(98,99,'sunbeams','诗篇 64:10','义人必因耶和华欢喜，并要投靠他。','凡心里正直的人都要夸口。');
verse(100,100,'harvest','诗篇 4:7','你使我心里快乐，','胜过那丰收五谷新酒的人。');
scene(101,102,'gleaners',c=>{
 c.floor();const man=c.actor(338,248,{pose:'stand',face:'smile',beard:true});
 path(man.headG,'M-54 -15Q-4 -43 51 -15Z M-26 -22L-7 -42L23 -23Z',brass,2.7,'#826137');
 const a=c.T(101,'粮食'),b=c.T(101,'新酒'),s=c.T(102,'神给');
 const bin=group(c.back,589,420);
 for(let i=-3;i<=3;i++){
   const stalk=group(bin,19*i,-123,5*i,.87);
   path(stalk,'M0 25V-109',brass,2);
   for(let j=0;j<5;j++){
    const floret=group(stalk,0,-44-j*13);
    path(floret,'M0 2Q-17 -3 -10 -16Q0 -10 0 2Q15 -6 10 -16Q0 -10 0 2',brass,1.6,'#b9874d');
   }
   c.on(stalk,a-.87+.21*i,.75);
 }
 path(bin,'M-99 -124H99L84 0H-84Z M-92 -79H92 M-88 -32H88',wood,3,'#654538');
 for(let i=-2;i<=2;i++)path(bin,'M'+(i*33)+' -119V-5',wood,1.7);
 c.on(bin,a-.98,.69);
 const jar=group(c.back,800,420);
 path(jar,'M-55 -118C-88 -70 -48 -3 -27 0H27C48 -3 88 -70 55 -118Z',brass,3,'#613f47');
 oval(jar,0,-118,57,12,brass,3,wine);
 path(jar,'M-43 -118Q-20 -124 18 -121',berry,2.5);
 c.on(jar,b-.68,.65);
 man.w(.52,401,1.43);man.p(a-.71,'give','smile',.91);man.p(b-.64,'open','happy');man.yes(b+.22);
 c.sun(196,158,116,s-.68);
 man.turn(c.tl,s-.91,-1,.42);man.p(s-.52,'pray','content',.94,{head:-17});
 c.pulse(man,s+.54,15);man.p(c.T(102,'还大')-.66,'up','happy',.81);
});bg(102,'angelus');
chapter(103,103,'philosopher');

// “想得到”与“怕失去”共用一枚钱、一双手，眼神和手臂的方向反转。
scene(104,104,'money',c=>{
 const p=c.actor(247,255,{face:'look',pose:'think'});c.floor(141,855);
 const a=c.T(104,'想得到'),b=c.T(104,'怕失去');
 const money=group(c.svg);coin(money,0,0,.85);c.on(money,.5,.59);
 c.note(303,109,'想得到',a-.53,light,31);
 p.w(.56,428,2.11);p.p(a-.55,'reach','look',.73,{lean:14});p.p(a+.34,'give','smile',.68);
 const q=c.actor(880,241,{f:-1,c:blue,face:'neutral',appear:b-1.34});
 q.w(b-.93,673,1.46);q.p(b-.25,'reach','look',.61);
 c.note(727,109,'怕失去',b-.5,berry,31);p.p(b-.35,'cross','worry',.76,{lean:-17,head:20});
 c.follow(money,t=>{
  const v=ease((t-a+.65)/.85),[x,y]=wrist(p);
  return [518+(x-518)*v,223+(y-245)*v];
 });
});
verse(105,106,'paulprison','雅各书 4:1','你们中间的争战斗殴是从哪里来的呢？','不是从你们百体中战斗之私欲来的吗？');
scene(107,107,'pollice',c=>{
 c.floor(84,926);
 const a=c.actor(180,251,{face:'look'}),b=c.actor(835,247,{f:-1,c:blue,face:'look'});
 const g=group(c.back,508,260);coin(g,0,0,1.04);const u=c.T(107,'又斗殴'),d=c.T(107,'也不能得');
 a.w(.1,352,1.76);b.w(.61,656,1.77);
 a.p(.7,'reach','look');b.p(1.08,'give','look');
 a.p(c.T(107,'得不着')-.37,'tense','frown');b.p(c.T(107,'杀害')-.47,'point','angry');
 a.p(u-.53,'reach','frown');b.p(u-.19,'reach','frown');
 c.off(g,u+.14,.53);a.p(d-.48,'open','worry');b.p(d-.21,'shrug','sad');
});
together(107,'雅各书 4:2  节选','你们贪恋，还是得不着。','你们杀害嫉妒，又斗殴争战，也不能得。');
chapter(108,108,'empyrean');
// 桌上的小火苗一直留着。日光增强时，烛光才显不出来。
scene(109,110,'dawn',c=>{});

// 三次追问。让说话的人把书递向观众，再回到书页。
scene(111,112,'study',c=>{
 c.floor(101,452);const p=reader(c,259);
 const a=c.T(111,'例子'),b=c.T(112),d=c.T(112,'原因');
 c.note(663,168,'一人杀了人。',.05,light,42);
 p.p(.4,'carry','worry',.61,{head:23});p.p(a-.66,'give','sad',.95);
 c.note(664,265,'为何杀人？',b-.28,brass,49);
 p.p(b-.17,'carry','look',.81,{head:11});p.yes(d-.74,1,6);
});
chapter(113,114,'david');
words(115,115,'bible',[115,'label','第五章  ·  为什么杀人？'],[[115,'列了'],'line','贪恋与报复'],[[115,'圣经'],'note','从圣经里看三个例子']);

// 一封军令下达。后面的两名士兵撤走，最前面的那位还在往前走。
scene(116,116,'david',c=>{
 c.floor(50,953);
 const t=c.T(116,'借敌人'),u=c.T(116,'乌利亚');
 const men=[136,294,452].map((x,i)=>{
   const p=c.actor(x,225,{pose:'carry',face:'neutral',c:i===2?brass:silver});
   const shield=group(p.root);p.hold(shield,1,0,4,-8);
   path(shield,'M-31 -47Q0 -62 31 -47V11Q28 42 0 57Q-28 42 -31 11Z',i===2?brass:silver,3,i===2?wine:'#364455');
   oval(shield,0,0,10,12,i===2?brass:silver,2.5);
   p.w(.16+i*.08,x+147,2.58,{amp:.25});
   return p;
 });
 for(const i of [0,1]){
   const p=men[i];p.p(t-.72,'carry','worry',.46,{head:14});
   p.w(t-.19,i===0?121:271,1.73,{amp:.21});
   p.fade(c.tl,t+.16,.09,1.28);
 }
 const lone=men[2];
 lone.w(t-.74,758,2.13,{amp:.36});lone.p(t+.93,'carry','worry',.8,{lean:8});
 c.note(756,113,'孤身在前',u-.9,brass,31);
});
together(116,'撒母耳记下 11:15  节选','要派乌利亚前进，到阵势极险之处，','你们便退后，使他被杀。');

// 葡萄架从头到尾都在原地。两位作假见证的人退场后，门口易主。
scene(117,118,'harvest',c=>{
 c.floor(64,944);
 const vineyard=group(c.back,701,Y);
 path(vineyard,'M-125 0V-251M126 0V-251M-158 -231H157M-145 -207H143',wood,6);
 path(vineyard,'M-109 0C-170 -84 -74 -122 -119 -186Q-157 -244 -47 -226T118 -238M-62 -219Q-51 -194 -30 -208M60 -226Q70 -205 89 -214',leaf,4);
 for(const x of [-79,0,86]){
   const bunch=group(vineyard,x,-199,x/7);
   path(bunch,'M0 0Q-9 -25 -38 -24Q-29 -4 0 0Q11 -25 32 -17Q23 -2 0 0Z',leaf,2,'#495840');
   for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)oval(bunch,(2*i+j-2)*14,9+14*j,8,10,'#d7b1cf',1.8,'#604860');
 }
 c.on(vineyard,.44,.75);
 const name=c.note(702,333,'拿伯的葡萄园',c.T(117,'拿伯')-.64,light,27);
 const a=c.T(118,'两个'),b=c.T(118,'石头'),d=c.T(118,'亚哈');
 const owner=c.actor(507,231,{beard:true,f:-1,face:'neutral',pose:'stand'});
 owner.p(1.27,'relax','look');owner.p(c.T(117,'想要')-.6,'open','worry',.85);
 for(const [i,x] of [144,311].entries()){
   const p=c.actor(x,225-i*10,{appear:a-.81+i*.22,c:silver,pose:'stand',face:'frown'});
   p.p(a+.05+i*.3,'point','angry',.57,{lean:7});p.say(a+.58+i*.31,.83,'frown','talkf');
   p.fade(c.tl,b+.31,0,.72);
 }
 owner.p(b-.7,'tense','worry');owner.fade(c.tl,b+.17,0,.83);
 c.off(name,b+.29,.76);
 const seal=group(c.svg,702,331);crown(seal,0,0,1.08,{op:1});
 c.on(seal,d-.34,.77);
 c.note(706,111,'亚哈占了葡萄园',d+.04,brass,30);
});bg(118,'solomon');
scene(119,120,'tavern',c=>{
 const table=group(c.back,501,309);
 path(table,'M-211 0H211V15H-211ZM-183 16V111M183 16V111',wood,4,'#573a30');
 for(const x of [-130,130]){
   const cup=group(table,x);
   path(cup,'M-16 -3H16 M0 -3V-19Q-25 -22 -22 -53H22Q25 -22 0 -19Z',brass,2.7,'#754642');
   oval(cup,0,-53,22,4,brass,2,wine);
 }
 const a=c.T(119,'押沙龙'),b=c.T(119,'暗嫩'),year=c.T(120,'两年'),d=c.T(120,'宴席'),u=c.T(120,'杀了');
 c.floor(73,924);
 const first=c.note(501,134,'受了损害，愤而报仇。',.07,berry,34);
 const title=c.note(501,237,'押沙龙与暗嫩',a-.64,light,44);
 const reason=c.note(501,321,'暗嫩玷污了他玛',b-.38,blue,28);
 for(const g of [title,reason,first])c.off(g,year-1.61,.61);
 c.note(501,99,'两年以后',year-.92,brass,34);
 c.on(table,d-.77,.84);
 const guest=c.actor(804,250,{f:-1,appear:d-.52,face:'neutral',pose:'carry'});
 const servant=c.actor(134,239,{appear:d-.08,c:blue,face:'worry'});
 guest.p(d+.12,'give','smile');servant.w(d+.24,272,1.39);
 guest.p(u-.82,'relax','look');servant.p(u-.52,'tense','sad');
 guest.fade(c.tl,u-.75,0,.61);
 servant.p(u+.1,'bow','tired',.82);
});bg(120,'vanitas');
words(121,121,'philosopher',[121,'label','杀人的背后'],[[121,'次要'],'line','次要的美好'],[[121,'女人'],'quote','一个女人　一块地　一份尊严']);
verse(122,123,'money','提摩太前书 6:10','贪财是万恶之根。','有人贪恋钱财，就被引诱离了真道，','用许多愁苦把自己刺透了。');
chapter(124,124,'melencolia');
scene(125,125,'portrait',c=>{
 c.floor(180,814);const p=c.actor(501,272,{pose:'think',beard:true,face:'look'});
 p.p(.71,'shrug','worry',.86);p.p(c.T(125,'就是')-.24,'think','neutral',.89);
 const t=c.T(125,'谁会');
 p.p(t-.36,'open','worry');p.say(t,.82,'worry','talkf');
 p.p(c.T(125,'不相信')-.83,'cross','frown',.77);
});
together(125,'忏悔录  ·  卷二第五章','谁会相信？');

// 芝加哥案件只交代事实和两人给出的理由。
words(126,126,'avenue',[126,'label','一九二四年'],[[126,'美国'],'main','美国芝加哥']);
scene(127,128,'g_school',c=>{
 const bookStack=(x,n,t)=>{
   const g=group(c.back,x,393);
   for(let i=0;i<n;i++){
     const layer=group(g,8*Math.sin(i*17),-i*27);
     path(layer,'M-95 0Q-113 -12 -95 -26H91V0Z',wood,2.5,i%2?wine:'#374b58');
     path(layer,'M-71 -6V-20M-64 -6V-20M61 -6V-20M68 -6V-20',brass,2);
     c.on(layer,t+.18*i,.41);
   }
   return g;
 };
 c.note(500,97,'两个大学生',.2,light,34);
 const a=bookStack(317,5,.16),b=bookStack(685,5,.33);
 const x=c.note(316,214,'十九岁',c.T(127,'十九岁')-.66,brass,37);
 const y=c.note(685,214,'十八岁',c.T(127,'十八岁')-.54,brass,37);
 const t=c.T(128,'绑架'),d=c.T(128,'十四岁');
 for(const g of [a,b,x,y])c.off(g,t-.06,.77);
 c.note(500,210,'绑架并杀害了一名十四岁的男孩。',d-.99,light,35);
 c.note(500,307,'不缺钱',c.T(128,'不缺')-.56,blue,33);
 c.note(500,373,'也没有仇',c.T(128,'没有仇')-.63,blue,33);
});bg(128,'rainy');
words(129,130,'narcissus',[129,'label','他们想证明什么？'],[[129,'自以为'],'line','他们自以为可以超越道德，'],[130,'answer','能做成一件“完美的犯罪”。']);
scene(131,131,'babel',c=>{
 c.floor(93,913);const p=c.actor(331,225,{pose:'think',face:'look'});
 const t=c.T(131,'其实'),d=c.T(131,'高人'),u=c.T(131,'骄傲');
 const stair=group(c.back);
 path(stair,'M-116 0H116V38H-116Z',wood,2.8,'#433738');
 c.follow(stair,t=>[331,382,0,1]);
 c.on(stair,d-1.57,.66);
 const level=c.note(688,172,'看起来毫无理由',.07,light,32);
 c.off(level,t+.13,.68);c.note(689,164,'想证明自己',t+.39,light,32);
 p.p(t-.17,'relax','neutral');p.p(d-1.15,'cross','grin',.79,{head:-13});
 p.to(c.tl,d-1.57,.66,{y:382},'sine.inOut');
 c.note(689,245,'高人一等',d-.69,light,37);
 c.note(689,347,'骄傲',u-.91,berry,47);
});

// 先还原他急于夺取罗马的处境，再回到“手臂和精神都会松弛”。
chapter(132,133,'pollice');
words(134,134,'rome',[134,'label','罗马共和国末期'],[[134,'最后一句'],'main','卡提利纳'],[[134,'公元前'],'note','公元前一世纪的罗马贵族']);
scene(135,135,'money',c=>{
 const tray=group(c.back,285,335);
 path(tray,'M-120 0H120L107 26H-107Z',wood,3,'#543931');
 for(let i=0;i<6;i++){
   const g=group(c.back);oval(g,0,0,29,8,brass,2,'#a57035');
   const t=.1+i*.27;
   c.follow(g,v=>{
     const z=ease((v-t)/.68);
     return [285-169*z,272+11*i-78*z+180*z*z,-45*z,1-z*.37];
   });
   c.off(g,t+.31,.38);
 }
 c.note(285,158,'债台高筑',c.T(135,'欠了')-.36,berry,35);
 const t=c.T(135,'两次'),d=c.T(135,'落选');
 c.note(694,143,'竞选执政官',t-.37,light,33);
 for(const i of [0,1]){
   const x=607+i*168;
   const vote=group(c.back,x,267);
   path(vote,'M-60 -71H60V71H-60Z',wood,2.5,'#483b34');
   path(vote,'M-45 -56H45M-45 59H45',wood,1.5);
   c.note(x,255,i?'第二次':'第一次',t+.31*i,light,27);
   c.note(x,296,'落选',d-.71+.32*i,berry,25);
   c.on(vote,t-.29+.36*i,.52);
   trace(c,vote,'M-41 42H41',d-.71+.32*i,.54,berry,2.2);
 }
});
scene(136,137,'rome',c=>{
 c.floor();
 const people=[134,480,852].map((x,i)=>c.actor(x,221+i*5,{pose:'stand',face:'neutral',f:i===0?1:-1,c:i===1?blue:light,appear:.06+i*.26}));
 const [left,middle,right]=people;
 left.w(.2,344,1.73);right.w(.68,620,1.56);
 const t=c.T(136,'政变'),d=c.T(137,'执政官'),u=c.T(137,'揭穿');
 left.p(1.42,'give','frown',.71,{lean:18});left.say(2.1,.84,'frown','talkf');
 middle.p(1.71,'cross','look',.48,{lean:10});middle.yes(2.42);
 right.p(2.03,'think','look',.72,{lean:16});
 c.note(496,102,'图谋夺取罗马政权',t-.68,light,34);
 middle.turn(c.tl,t+.25,1,.5);middle.p(t+.59,'point','frown',.68);
 right.yes(t+.98);
 c.sun(798,190,157,d-.25,1.25);
 for(const [i,p] of people.entries()){
   if(i===2)p.turn(c.tl,d+.52,1,.38);
   p.p(d+.33*i,'stand','look',.58,{head:-8});
   p.p(u-.93+i*.14,'tense','worry',.58,{lean:-7,head:1});
 }
 right.w(u-.77,575,.82,{amp:.28});
 left.p(u-.19,'bow','tired',.65);
});bg(137,'cicero');
words(138,139,'cicero',[138,'label','西塞罗在元老院的演说  ·  大意'],[139,'key','卡提利纳，'],[[139,'你到底',-.39],'line','你到底要滥用我们的耐心到什么时候？']);
scene(140,140,'vanitas',c=>{
 c.floor(134,854);
 const flag=group(c.back);
 path(flag,'M0 0V-269',wood,5);
 path(flag,'M-4 -251Q40 -271 92 -250T196 -251L169 -199L200 -156Q158 -129 95 -154T-4 -157Z',brass,3,wine);
 path(flag,'M10 -237Q55 -258 92 -237T176 -232M10 -166Q46 -182 96 -161T171 -161',brass,2);
 const t=c.T(140,'战场上');
 c.follow(flag,v=>[241,Y,36*ease((v-t+.44)/1.34)]);
 c.note(684,186,'公元前 62 年',.06,brass,32);
 c.note(683,260,'卡提利纳战死',t-.51,light,37);
});
words(141,141,'study',[141,'label','罗马史家'],[[141,'萨洛斯'],'line','萨洛斯提乌斯'],[[141,'一本书'],'answer','记述卡提利纳的阴谋']);
scene(142,143,'pollice',c=>{
 c.floor(83,923);
 const a=c.actor(305,241,{pose:'relax',face:'neutral',hair:true});
 const b=c.actor(571,234,{pose:'stand',face:'look',hair:true,c:blue});
 const drill=c.T(142,'训练'),again=c.T(143,'无缘无故');
 const posts=group(c.back);
 for(const x of [465,731]){
   const post=group(posts,x,Y);
   path(post,'M0 0V-208M-27 -4H27',wood,5);
   oval(post,0,-152,35,49,wood,3,'#564033');
   oval(post,0,-152,19,28,wood,2);
 }
 c.on(posts,drill-1.51,.56);
 for(const [i,p] of [a,b].entries()){
   const baton=group(p.root);p.hold(baton,1,0,0,69);
   path(baton,'M0 9V-55',wood,6);
   c.on(baton,drill-1.33+.19*i);
   p.p(drill-1.27+.34*i,'tense','frown');p.p(drill-.42+.26*i,'point','frown',.48,{lean:16});
   p.p(drill+.57+.14*i,'cross','neutral',.83,{head:14});
   p.p(again-1.25+.26*i,'tense','look',.79);
   p.p(again+.13+.38*i,'point','angry',.59,{lean:18});
   p.p(again+1.18+.19*i,'tense','frown',.64);
 }
});bg(143,'rome');
words(144,144,'philosopher',[144,'label','忏悔录  ·  卷二第五章'],[[144,'他担心'],'line','他担心闲着不动，'],[[144,'手臂',-.49],'answer','手臂和精神都会松弛。']);
scene(145,145,'g_school',c=>{
 c.floor(119,873);
 const p=c.child(359,212,{pose:'stand',face:'look'});
 const desk=group(c.back,537,329);
 path(desk,'M-105 -5H127V7H-105Z M-83 7V91 M106 7V91',wood,4,'#563930');
 const leaf=group(desk,-14,-11);
 path(leaf,'M-76 -8Q-52 -34 0 -16Q52 -34 76 -8V1Q36 -7 0 4Q-43 -6 -76 1Z',light,2,'#73533d');
 path(leaf,'M0 -16V3M-51 -13L-12 -10M13 -10L48 -13',light,1.7);
 p.w(.21,399,.81);p.p(.66,'give','look',.82,{lean:19,head:19});
 c.touch(p,1,1.08,3.32,()=>[486,304],.28);
 p.p(c.T(145,'所以')-.46,'think','neutral',.81,{head:-5});
 c.note(682,167,'手臂和精神',c.T(145,'记得')-.87,brass,34);
});
scene(146,147,'melencolia',c=>{
 c.floor(95,484);
 const p=c.actor(286,261,{pose:'think',face:'neutral'});
 const t=c.T(146,'不让'),d=c.T(146,'那么'),u=c.T(147);
 const text=c.note(682,153,'但为何担心呢？',.1,light,35);
 p.p(t-.76,'stand','look',.58,{head:24});
 p.p(t+.19,'reach','frown',.76,{a1:49,e1:93,head:9});
 p.p(d-.41,'shrug','worry',.73);
 c.off(text,d-.33,.61);
 c.note(688,161,'为什么怕手松弛？',d-.19,light,36);
 c.note(689,255,'手不松弛是为了什么？',u-.63,brass,37);
 p.p(u-.79,'think','look',.92,{head:6});
});
chapter(148,149,'rome');bg(149,'vanitas');
paired(150,151,'rome','卡提利纳的目的',[150,'想得到','光荣、权势、财富',[150,'光荣']],[[151,'摆脱'],'想摆脱','窘迫和恐惧',[151,'没钱']]);

// 把新投资者交来的钱付给先来的人。账面损失按讲者口径保留币种。
words(152,152,'station',[152,'label','二〇〇八年底  ·  美国'],[[152,'纳斯达克'],'quote','纳斯达克证券交易所前主席'],[[152,'前主席',-.28],'key','麦道夫被捕']);
scene(153,153,'money',c=>{
 c.floor();
 const late=c.actor(191,220,{pose:'carry',face:'smile',hair:true,c:blue});
 const early=c.actor(805,236,{pose:'give',face:'neutral',f:-1,beard:true});
 const t=c.T(153,'拆东墙'),d=c.T(153,'投资者'),b=c.T(153,'账面');
 c.note(211,122,'后来的人',.04,blue,29);c.note(797,122,'先来的人',.13,light,29);
 late.p(t-.19,'give','smile',.77);early.p(d-.62,'reach','look',.71);
 const paid=group(c.svg);coin(paid,0,0,.78);c.on(paid,.08,.36);
 c.follow(paid,v=>{
   const q=ease((v-t-.32)/Math.max(1.26,d-t-.14)),[x,y]=wrist(late),[r,s]=wrist(early);
   return [x+(r-x)*q,y+(s-y)*q-19-64*Math.sin(Math.PI*q),-15*q];
 });
 late.p(d+.36,'relax','worry',.6);early.p(d+.46,'carry','smile',.6);
 c.note(501,185,'账面损失',b-.5,light,29);
 c.note(501,247,'六百多亿美元',b+.33,brass,38);
 late.p(b+.12,'think','worry',.7);early.p(b+.65,'cross','worry',.83);
});
words(154,154,'paulprison',[154,'label','麦道夫案'],[[154,'判了'],'line','判处监禁一百五十年'],[[154,'他图'],'note','他图的是什么？'],[[154,'财富'],'answer','财富、名声、地位']);
chapter(155,155,'cicero');

// 从“他以为好的”回到手里的钱，再问人把钱放在什么位置。
scene(156,157,'portrait',c=>{
 const p=reader(c,261);
 c.floor(93,419);
 p.p(.42,'give','smile');p.p(c.T(156,'凶恶')-.44,'carry','worry',.95,{head:17});
 const d=c.T(156,'为了作恶'),t=c.T(157,'为了得到');
 c.note(670,137,'第五章的结论',.12,brass,29);
 c.note(670,224,'为作恶而作恶？',d-.56,light,34);
 p.p(t-.57,'give','neutral');p.yes(t+.85,1,7);
 c.note(670,324,'想得到他以为好的东西。',t-.25,blue,34);
});
question(158,158,'philosopher',[158,'这是不是在替坏人说好话？']);
scene(159,160,'calvin',c=>{
 c.floor(81,917);
 const p=c.actor(259,244,{pose:'carry',face:'smile'});
 const g=group(c.svg);coin(g,0,0,1.05);
 const a=c.T(159,'寄生'),t=c.T(160,'偷来'),u=c.T(160,'用错');
 p.p(.16,'give','look',.87,{head:14});
 const seat=group(c.back,672,Y);
 ledge(seat,-137,-100,274,100);ledge(seat,-150,-120,300,20);
 c.on(seat,a-.61,.88);
 p.p(a-.52,'carry','neutral');p.w(a+.33,452,2.33,{amp:.2});
 p.p(t-.55,'reach','look',.82,{lean:18});
 c.follow(g,v=>{
   const [x,y]=wrist(p),z=ease((v-t+.21)/1.25);
   return [x+(672-x)*z,y-26+(267-y)*z-61*Math.sin(Math.PI*z),11*(1-z),1.05+.81*z];
 });
 p.p(u-.46,'kneelPray','neutral',1.17,{head:-7});
});
together(159,'第五章  ·  讲者释义','恶没有自己的东西。');

// 最初的问题还在。人家想得到钱，少年却把手中的梨扔掉了。
scene(161,162,'pears',c=>{
 const p=c.actor(478,244,{pose:'think',hair:true,face:'worry',f:-1});c.floor(118,893);
 c.pulse(p,c.T(161,'自己的')-.34,14);
 const t=c.T(162),a=c.T(162,'权势'),b=c.T(162,'财富'),d=c.T(162,'那么');
 c.note(222,112,'卡提利纳',t-.31,light,29);
 const seat=group(c.back,220,241);
 crown(seat,0,-10,1.66,{op:1});c.on(seat,a-.7,.66);
 c.on(coin(c.back,221,293,1.46),b-.49,.51);
 p.p(t-.52,'relax','look');p.p(a-.26,'give','neutral');
 p.turn(c.tl,d-.46,1,.45);p.p(d-.13,'carry','worry',.73,{head:14});
 c.note(769,112,'我',d-.05,light,32);
 c.on(pear(c.back,771,265,2.58),c.T(162,'梨')-.72,.65);
 p.p(c.T(162,'为了什么')-.36,'shrug','sad');
});bg(162,'rome');
scene(163,164,'starry',c=>{
 c.floor(102,888);
 const p=c.actor(404,243,{hair:true,pose:'carry',face:'neutral'});
 const small=handFruit(p),t=c.T(163,'喂猪'),u=c.T(163,'难道'),d=c.T(164);
 const pig=c.on(pigG(c.back,792,Y,1.73,-1),.07),bin=c.on(troughG(c.back,630,Y,171),.04);
 p.p(.12,'give','look',.62,{head:13});p.p(t-1.1,'reach','neutral',.77,{a1:64,e1:9,lean:14});
 const [x,y]=p.handAt();const flight=group(c.svg);pear(flight,0,0,.82);
 c.off(small,t-.29,.04);c.on(flight,t-.3,.05);
 c.follow(flight,v=>{
   const z=clamp((v-t+.3)/.79),r=clamp((v-t-.49)/.29);
   return [x+4+(625-x)*z+6*r,y-14+(383-y)*z-257*z*(1-z)-12*Math.sin(Math.PI*r),129*z+20*r];
 });
 c.move(pig,t+.52,.51,{rotation:-9,svgOrigin:'792 415',repeat:1,yoyo:true});
 p.p(t-.05,'relax','neutral',.68,{head:19});p.p(u-.12,'open','worry',.83,{head:6});
 for(const part of [pig,bin,flight])c.off(part,u+.7,.89);
 c.note(689,208,'我究竟要什么？',u+1.02,brass,38);
 p.p(d-.71,'think','sad',.98,{head:15});
});

// 三句话。最后一次先看掌心，再让目光从掌心移向那条界限。
words(165,166,'creation',[165,'label','第五章  ·  第一句'],[166,'answer','神造的一切都有它的美。'],[[166,'金银'],'quote','金银、身体的快乐、荣耀、生命、友谊']);
words(167,167,'lightworld',[167,'label','爱错了次序'],[167,'line','为了次要的美好，'],[[167,'次要'],'warm','抛弃了至善。']);
scene(168,169,'money',c=>{
 c.floor(126,863);
 const p=c.actor(307,248,{pose:'relax',face:'look'});
 const a=c.T(168,'得到'),d=c.T(168,'怕失去');
 const money=group(c.svg);coin(money,0,0,.94);
 p.w(.29,430,1.82);
 p.p(a-.9,'reach','look',.68,{lean:15});p.p(a+.08,'give','smile',.63);
 c.follow(money,t=>{
   const v=ease((t-a+.75)/.8),[x,y]=wrist(p);
   return [549+(x-549)*v,217+(y-239)*v];
 });
 const q=c.actor(869,229,{appear:d-.91,pose:'stand',face:'look',f:-1,c:blue});
 q.w(d-.68,667,1.78);q.p(d-.25,'reach','look',.74);
 p.p(d-.19,'cross','worry',.86,{lean:-12,head:17});
 p.w(c.T(169)-.41,337,1.23,{amp:.3});q.p(c.T(169)+.23,'relax','neutral');
 p.p(c.T(169,'卡提利纳')-.24,'cross','sad',.84,{head:25});
});
together(168,'第五章  ·  第二句','人犯罪一般是为了得到，','或者怕失去这些次要的美好。');
words(170,170,'grace',[170,'label','第五章  ·  第三句'],[[170,'恶没有'],'line','恶没有自己的东西，'],[[170,'偷用'],'quote','它总是偷用神造的好东西。'],[[170,'美德',-.35],'key','美德就是爱的次序。']);
question(171,171,'prayer',[171,'我心里面排第一位的，'],[[171,'我心里面'],'真的是神吗？']);
scene(172,172,'moses',c=>{
 c.floor(95,894);
 const p=c.actor(254,248,{pose:'relax',face:'look'});
 const a=c.T(172,'好东西'),t=c.T(172,'边界'),d=c.T(172,'那样东西');
 const halo=c.sun(717,223,105,a-.6);
 c.off(halo,d-.46,.53);
 p.w(.21,411,1.68);p.p(a-.18,'give','look',.77);
 boundary(c,t-.95);
 p.p(t-.78,'reach','worry',.65,{lean:13});
 c.touch(p,1,t-.67,d+.53,()=>[528,242],.36);
 p.p(d+.09,'think','neutral',.84,{head:13});
 c.note(724,243,'是什么？',d-.22,brass,40);
});
together(172,'留给自己的问题','为了什么，我愿意去碰神的边界？');
scene(173,173,'study',c=>{
 c.floor(110,891);
 const p=reader(c,284);
 p.p(.46,'give','look');
 c.note(674,141,'第六章  ·  前半部分',c.T(173,'第六章')-.37,brass,29);
 p.p(c.T(173,'奥古斯丁')-.71,'carry','neutral',.94,{head:17});
 c.on(pear(c.back,681,288,2.48),c.T(173,'对着')-.72,.94);
 p.p(c.T(173,'偷的')-.54,'give','worry',.79);p.say(c.end-1.38,.89,'worry','talkf');
});
verse(174,174,'pears','忏悔录  ·  卷二第六章  节选','哎，我这一次偷窃，','我十六岁上所犯的罪行，','这可怜的我究竟爱你什么？');
scene(175,175,'sunrise',c=>{
 c.floor(243,755);const p=c.actor(484,258,{pose:'give',face:'smile',beard:true});
 p.p(.1,'wave','happy',.48);p.waveHand(c.tl,.4,1.36,.67);
 p.say(.19,1.49,'smile');
});
