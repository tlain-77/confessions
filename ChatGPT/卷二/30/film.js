// 卷二导论 · 为什么几个梨要写这么多？
// 句序自零起，动作使用逐字时间。图形的背板和落脚点不随换画移动。
const {chair,desk}=FIG;
const {bookG,openBookG,coinG,purseG,wheatG}=FIG17H;
const {homeG,pigG,troughG,lampG,fenceG}=FIG22H;
const brass='#ebc57d', sage='#bad297', mist='#bed3da', rose='#efaba1', bark='#c79969', ivory='#f3e6c9';
const inkPanel='rgba(23,23,29,.91)';
function box(g,x,y,w,h,r=5,color=wood,fill=inkPanel,sw=1.8){
  return mk('rect',{x,y,width:w,height:h,rx:r,fill,stroke:color,'stroke-width':sw},g);
}
function write(g,x,y,s,k=27,color=light) {
  return text(g,x,y,s,{s:k,c:color,font:'LXGW WenKai',wt:400,ls:'.05em'});
}
function tag(c,x,y,s,t,k=25,col=ivory,w=(s.length+.95)*k*1.05){
  const g=group(c.svg,x,y);
  box(g,-w/2,-k*.88,w,k*1.7,7,col,'rgba(27,27,28,.92)',1.35);
  write(g,0,k*.33,s,k,col);
  return c.on(g,t,.52);
}
function talk(c,p,t,d,f='smile',type='talk'){
  p.say(t,d,f,type);p.gesture(c.tl,t,d,.62,1.15);
}
function holdBook(c,p,t,scale=.96){
  const b=bookH(p.root,scale);p.hold(b,1,3,-5);c.on(b,t,.41);return b;
}
function quill(c,p,t){
  const q=group(p.root);
  path(q,'M-4 6 L27 -41 M10 -12 Q8 -31 30 -46 Q34 -25 10 -12',ivory,2,rgba(brass,.31));
  p.hold(q,1);return c.on(q,t,.42);
}
function readBook(c,x,h=252,f=1,t=0){
  const p=c.actor(x,h,{f,face:'look',pose:'carry',extra:{...READ},appear:t});
  const b=holdBook(c,p,t+.12);
  return {p,b};
}
function lamp(c,x,y,t,k=1.18){
  const a=c.on(lampG(c.back,x,y,k),t,.63);
  c.on(a.gl,t+.21,.89,.82);
  c.move(a.flame,t+.46,.36,{scaleY:.81,rotation:-6,transformOrigin:'50% 95%',yoyo:true,repeat:Math.ceil(c.end/.36)});
  return a;
}
function house(c,x,t,k=1.5){
  const g=c.on(homeG(c.back,x,Y,k),t,.66);
  g.lit(c.tl,t+.27);return g;
}
function pointAt(p,part,dx=0,dy=0){
  return ()=>{const [x,y]=p.at(p.geom(p.st)[part],p.st);return [x+dx,y+dy]};
}
function orchard(g,x,h=270){
  const tree=treeG(g,x,Y,h),fruits=tree.fruits.map((f,n)=>{
    const q=group(tree.g,+f.getAttribute('cx'),+f.getAttribute('cy')+8);
    pear(q,0,0,1.07,n%2?14:-11);
    return q;
  });
  return {g:tree.g,fruits};
}
function pear(parent,x=0,y=0,k=1,r=0,color=brass){
  const g=group(parent,x,y,r,k);
  path(g,'M0 -12 C-7 -13 -6 -5 -10 1 C-18 13 -6 19 0 17 C9 19 17 11 10 1 C6 -4 7 -13 0 -12Z',color,1.85,'#80612b');
  path(g,'M0 -12 Q0 -17 4 -21',bark,2.1);
  path(g,'M1 -15 Q-7 -23 -13 -19 Q-9 -12 1 -15',sage,1.35,'#567548');
  path(g,'M-4 -3 q0 4 -3 7',ivory,1.4);
  return g;
}
function pig(c,x,t){
  const p=c.on(pigG(c.back,x,Y,1.48,-1),t,.5);
  c.on(troughG(c.back,x-115,Y,118),t,.5);
  c.move(p,t+.16,.67,{rotation:-6.5,svgOrigin:x+' '+Y,yoyo:true,repeat:Math.max(1,Math.floor((c.end-t)/.67))});
}
function crescent(c,x,y,t){
  const g=group(c.back,x,y);
  path(g,'M0 -33 A34 34 0 1 0 30 16 Q-20 24 0 -33',ivory,2,'rgba(234,220,162,.72)');
  [[63,-8],[119,-22],[-61,17],[148,22]].forEach(([u,v])=>dot(g,u,v,2.3,ivory));
  return c.on(g,t,.86);
}
function pathline(c,g,d,color,t,span,w=2){
  const a=path(g,d,color,w);
  const n=a.getTotalLength();
  a.setAttribute('stroke-dasharray',n+' '+n);a.setAttribute('stroke-dashoffset',n);
  c.move(a,t,span,{attr:{'stroke-dashoffset':0}});
  return a;
}
function paper(c,x,y,w,h,t,tilt=0){
  const g=group(c.svg,x,y,tilt);
  box(g,-w/2,-h/2,w,h,5,'#daba82','#352c23',2);
  box(g,-w/2+6,-h/2+6,w-12,h-12,3,'#94704a','none',1);
  return c.on(g,t,.39);
}
function prayer(c,p,start,t){
  p.p(start,'pray','content',.91,{head:16});
  p.p(t,'kneelPray','content',1.14,{head:18});
  p.p(t+1.36,'kneelPray','smile',.96,{lean:-3,head:-12});
}

// 卷一回望。先由捧书的讲者问候，随后用孩子的目光带出三个回忆。
scene(0,1,'study',c=>{
  const {p}=readBook(c,385,268);
  c.floor(186,818);
  p.p(.12,'carry','smile',.64,{...READ,head:-3,a2:133,e2:26});
  p.waveHand(c.tl,.49,1.18,.6,1.8);
  p.p(1.61,'carry','content',.76,{...READ});
  p.yes(2.65);
  tag(c,670,234,'卷一　回望',c.T(1)-.25,30,brass);
  p.p(c.T(1)+.34,'carry','look',.66,{...READ,a2:89,e2:24,head:-4});
  p.yes(c.T(1,'总结')-.22);
});
scene(2,3,'cradle',c=>{
  const {T,tl}=c;c.floor();
  const mom=c.actor(236,244,{pose:'cradle',face:'smile',dress:true});
  const kid=baby(mom.root,{r:17,face:'content'});mom.hold(kid,'e1',-8,-16,3,1);
  mom.to(tl,.33,1.09,{head:14,lean:6,a1:23});mom.to(tl,1.5,.91,{head:19,lean:2,a1:14});
  const q=c.child(591,193,{f:-1,face:'look',appear:T(2,'少年')-.61});
  q.w(T(2,'少年')-.29,470,1.12);
  q.p(T(3)-.23,'reach','worry',.62,{head:-9});
  q.p(T(3,'嫉妒')-.43,'cross','frown');q.sweat(tl,T(3,'嫉妒'),.62);
  const school=T(3,'上学');
  c.off(mom.outer,school-.45,.55);
  const teacher=c.actor(247,269,{face:'frown',pose:'point',appear:school-.31});
  teacher.p(school+.08,'pointUp','angry',.53);
  q.p(T(3,'挨打')-.38,'face','worry',.49,{lean:-6});
});bg(3,'g_school');
scene(4,4,'games',c=>{
  c.floor();
  const p=c.child(384,203,{pose:'carry',face:'grin'}),b=ballG(p.root,23);
  p.hold(b,1,0,-19);c.on(b,.05);
  p.p(.37,'stand','worry',.72,{a1:-54,e1:-9,a2:79,e2:10});
  talk(c,p,c.T(4,'说的谎')-.33,.93,'worry');
  const t=c.T(4,'女神');
  c.off(b,t-1.22);p.p(t-1.1,'carry','angry',.7,{...READ,head:11});
  const sheet=FIG20H.scrollH(p.root,77,56);p.hold(sheet,2,19,4);c.on(sheet,t-.85);
  quill(c,p,t-.62);p.waveHand(c.tl,t,1.33,.36,2.5);
  const mark=c.T(4,'作文');p.p(mark-1,'stand','smile',.76,{a2:117,e2:16,head:-8});
  c.note(660,165,'作文比赛',mark-1.34,ivory,34);c.spark(532,176,mark-.16,26);
});
book(5,6,'study','卷一 · 第一章','你造我们是为了你，我们的心如不安息在你的怀中，便不会安宁。');bg(6,'dawn');
words(7,8,'v_youth',[7,'label','忏悔录'],[[7,'开始'],'big','卷二']);
words(9,11,'portrait',[9,'label','全书十三卷'],[[9,'最短'],'line','最短的一卷，只有十章。'],
  [[10,'一年'],'quote','只讲一年'],[11,'key','十六岁的那一年']);
bg(10,'sunset');bg(11,'v_youth');
scene(12,13,'geographer',c=>{
  const p=c.actor(401,251,{pose:'think',face:'look'});
  c.floor(112,887);desk(c.back,561,816,305,Y);
  c.on(openBookG(c.back,677,274,1.64),.12);lamp(c,785,302,.23);
  p.p(.37,'reach','look',.74,{lean:14,head:13});p.yes(1.28);
  p.p(c.T(13)-.36,'relax','look');
  p.w(c.T(13,'远')-.59,217,1.49);p.turn(c.tl,c.T(13,'整个')-.31,1,.45);
  p.p(c.T(13,'整个')+.26,'open','smile',.7,{a1:68,a2:-52,head:-3});
});
words(14,14,'avenue',[14,'label','先看全卷'],[[14,'位置'],'line','在全书里，它在哪里？'],
  [[14,'讲了什么'],'quote','讲什么，问什么？'],[[14,'又该'],'answer','我们怎么读？']);

// 01 · 十三册书脊。章节中的三组依次抬起，第二册露出梨叶书签。
scene(15,20,'study',c=>{
  const {T,on,off,note,move,back}=c;
  note(500,64,'一　卷二在整本书里的位置',.11,brass,32);
  on(path(back,'M70 325 H930 M96 336 H904',wood,2.6),.44);
  const books=[];
  for(let j=0;j<13;j++){
    const x=110+65*j,col=j===1?brass:j<9?ivory:j===9?sky:sage;
    const g=group(back),h=[161,137,157,174,162][j%5];
    box(g,x-25,322-h,50,h,5,col,j===1?'#62502d':'#2b2a29');
    for(const y of [337-h,343-h,298,304])path(g,'M'+(x-23)+' '+y+' h46',col,1.35);
    write(g,x,337-h*.5,String(j+1),24,col);on(g,.59+j*.145,.48);
    books.push(g);
  }
  const leafmark=group(books[1],175,185);
  path(leafmark,'M-6 9 Q-10 -22 22 -25 Q19 6 -6 9 M-4 5 L12 -15',sage,2,'#385042');on(leafmark,T(15,'卷二'));
  const shift=(a,b,t,dy)=>books.slice(a,b).forEach((g,j)=>move(g,t+j*.051,.43,{y:dy}));
  shift(1,2,T(15,'卷二')+.22,-39);
  shift(1,2,T(16)-.38,0);
  shift(0,9,T(17)-.34,-29);
  const history=note(500,404,'卷一至卷九　回顾一生',T(17),ivory,31);
  off(history,T(18)-.36);
  const phases=['出生','信主','莫妮卡去世'].map((s,j)=>note(271+j*229,405,s,T(18,s)-.17,ivory,31));
  shift(0,9,T(19)-.96,0);off(phases,T(19)-.53);
  shift(9,10,T(19)-.15,-39);
  const current=note(500,405,'第十卷　写书时的自己',T(19),sky,31);
  off(current,T(20)-.46);shift(9,10,T(20)-.61,0);
  shift(10,13,T(20)-.18,-32);
  note(500,405,'最后三卷　读《创世记》',T(20),sage,31);
});bg(17,'g_school');bg(18,'monica_l');bg(19,'portrait');bg(20,'sierra');

paired(21,23,'study','写书与回忆',[21,'约公元四百年','希波城的主教',22],[23,'约公元三七〇年','十六岁的少年',[23,'三百七十年']]);
bg(22,'g_hippo');bg(23,'v_youth');

// 02 · 年表从右往左回卷。主教回头望时，年份一格格亮到少年脚下。
scene(24,26,'philosopher',c=>{
  const {T,tl,note,on,back}=c;
  const p=c.actor(785,244,{face:'look',pose:'carry',extra:{...READ}}),b=holdBook(c,p,.08);
  const turn=T(24,'回头'),young=T(24,'十六岁');
  const kid=c.child(216,216,{face:'look',appear:young-.39});
  const a=note(770,100,'约四百年',.34,ivory);
  on(path(back,'M144 423 H855',wood,2),.07,.5);
  p.p(turn-.76,'carry','look',.54,{head:-6});p.turn(tl,turn-.25,-1,.55);
  p.p(turn+.24,'carry','worry',.75,{a2:84,e2:16,head:-2});
  for(let i=0;i<=30;i++){
    const x=770-18*i,t=turn+.14+i*(young-turn+.81)/30;
    on(path(back,'M'+x+' 423 v'+(i%5===0?21:9),i%5===0?brass:ivory,2.5),t,.16);
  }
  const label=note(210,107,'约三七〇年',young,sky);
  kid.p(young+.51,'shrug','smile',.87);kid.yes(young+1.57);
  const n=note(500,310,'相隔近三十年',T(25)-.08,brass,32);
  p.p(T(25)+.57,'carry','sad',.79,{head:7});c.off(b,T(25)+.82);
  p.p(T(25)+1.54,'think','look');
  c.off([n,label,a],T(26)-.66);note(500,105,'那一年，发生了什么？',T(26)-.51,ivory,31);
});bg(25,'avenue');
scene(27,28,'g_carthage',c=>{
  const {T,tl}=c;c.floor(64,939);
  const p=c.child(260,212,{face:'look'}),home=house(c,154,.05,1.38);
  const title=tag(c,468,88,'塔加斯特',T(27,'塔加斯特')-.38,30,brass);
  p.p(.26,'pointUp','look',.82);p.turn(tl,T(27,'家')-.35,-1,.55);p.yes(T(27,'塔加斯特')+.52);
  const where=c.note(475,148,'今阿尔及利亚东北部',T(27,'今天')-.24,mist,27);
  const t=T(28);c.off([title,where],t-.68);
  const school=c.on(homeG(c.back,859,Y,1.92),t-1.03,.8);
  school.lit(tl,t-.3);p.p(t-.92,'stand','smile');p.w(t-.47,640,2.8);
  tag(c,598,95,'马杜拉',T(28,'马杜拉')-.42,30,mist);
  p.p(T(28,'读书')-.3,'carry','look',.71,{...READ});holdBook(c,p,T(28,'读书')-.32);
  p.p(T(28,'演讲')-.62,'carry','smile',.68,{a2:105,e2:31,head:-8});
});
bg(28,'g_school');
scene(29,31,'money',c=>{
  const {T,tl,actor,child,back,on,off}=c;c.floor();
  const dad=actor(312,245,{face:'worry',pose:'carry'}),q=child(830,202,{face:'look',f:-1});
  desk(back,402,604,319,Y);
  const purse=purseG(dad.root,0,0,.94);dad.hold(purse,1,0,12);on(purse,.18);
  dad.p(.24,'carry','look',.61,{head:14,a1:67,e1:49});
  const empty=T(29,'不够');
  dad.p(empty-.56,'give','worry',.64,{head:18,a1:72,e1:26});dad.shakeBody(tl,empty,.69,.36);
  for(const [j,x] of [447,471].entries()){
    const coin=on(coinG(back,x,271,9),empty+j*.32,.14);
    c.move(coin,empty+j*.32,.59,{y:38},'bounce.out');
  }
  q.p(empty+.4,'think','sad');q.w(T(30)-.23,681,1.3);dad.p(T(30)-.14,'carry','worry');
  const add=T(30,'凑够');
  for(let j=0;j<5;j++)on(coinG(back,499+23*j,309,9),add-.38+j*.17,.25);
  off(purse,add+.58);dad.p(T(31)-.46,'pointUp','smile',.82);
  q.p(T(31)+.42,'carry','look',.65,{...READ,head:-7});holdBook(c,q,T(31)+.48,.81);
  q.yes(T(31)+1.15,2);q.turn(tl,T(31,'迦太基')-.54,1,.47);
  tag(c,637,94,'迦太基',T(31,'最大')-.27,32);
});bg(30,'g_leaving');bg(31,'dido');

scene(32,35,'bedroom',c=>{
  const {T,tl,child}=c;c.floor();
  const home=house(c,148,.12);
  const q=child(314,218,{pose:'hugKnees',face:'tired'});
  q.p(.48,'hugKnees','tired',1.11,{lean:25,head:20});
  q.face(tl,T(32,'没有学'),'yawn');q.p(T(32,'没有事')-.5,'sitFloor','look',.89,{lean:-12,head:-10});
  q.p(T(33)-.34,'squat','look',.73);q.p(T(33)+.44,'up','content',.94);
  q.p(T(33,'身体')-.33,'stand','smile',.71);
  q.hop(tl,T(33,'精力')-.36,20,2,.35);
  c.off(home,T(34)-.92);const friends=[child(139,191,{face:'smile',appear:T(34)-.91}),child(497,202,{f:-1,face:'grin',appear:T(34)-.54})];
  friends[1].p(T(34),'wave','smile');friends[1].waveHand(tl,T(34)+.39,.94);
  const go=T(34,'同龄人');
  [friends[1],q,friends[0]].forEach((p,j)=>{
    p.p(go-.24+j*.17,'relax','grin');p.w(go+.04+j*.19,832-j*157,2.89);
  });
  q.p(T(35)-.46,'think','look',.55,{head:-11});c.note(500,108,'十六岁的这一年',T(35)-.68,brass,36);
});bg(33,'games');bg(34,'avenue');
verse(36,37,'athens','《中华人民共和国刑法》第十七条 · 节选','已满十六周岁的人犯罪，','应当负刑事责任。');bg(37,'cicero');
scene(38,39,'portrait',c=>{
  const {T,tl}=c;c.floor();
  const p=c.actor(500,254,{face:'look',pose:'think',f:-1});
  p.p(.68,'give','look',.83,{head:-8});
  const a=tag(c,202,225,'年纪小',T(38,'年纪小')-.71,30,mist);
  p.p(T(38,'年纪小')-.32,'cross','frown');
  p.turn(tl,T(38,'环境')-.78,1,.47);
  const b=tag(c,798,225,'环境',T(38,'环境')-.61,30,mist);
  p.p(T(39)-.39,'relax','sad');
  c.off([a,b],T(39)-.26,.62);
  const self=T(39,'是我');p.p(self-.32,'pray','content',.66);c.pulse(p,self);
  c.note(500,94,'是我做的。',self-.34,brass,40);p.yes(self+.57);
});

// 十章的骨架。摘引置于上方，人物始终在下方完成动作。
words(40,42,'study',[40,'label','二　卷二讲了什么？'],[41,'line','十章，分成两部分。'],
 [42,'term','第一至三章'],[[42,'情欲'],'quote','十六岁的情欲与身边的人']);
bg(42,'v_youth');
words(43,44,'prayer',[43,'label','第一章　序言'],[44,'quote','为什么回忆过去的污秽？'],[[44,'为了爱神'],'answer','为了爱神。']);
scene(45,46,'avenue',c=>{
  const {T,tl}=c;c.floor();
  const a=c.child(302,238,{face:'look'}),b=c.child(748,216,{f:-1,face:'smile',dress:true});
  a.w(.22,391,1.51);a.p(1.57,'give','smile',.72);b.yes(2.1);
  const t=T(45,'爱与被爱');c.pulse(a,t-.61,19);c.pulse(b,t+.37,17);
  b.p(t+.12,'give','smile',.57);b.w(t+.31,619,1.45);
  const ghost=T(46,'分不清楚');
  a.p(ghost-.55,'think','worry',.84);b.p(ghost-.31,'relax','look',.71);
  c.note(219,126,'爱',T(46,'是爱')-.48,sky,38);
  a.turn(tl,T(46,'是爱')-.62,-1,.45);
  c.note(792,126,'情欲',T(46,'情欲')-.67,rose,38);
  a.turn(tl,T(46,'情欲')-.57,1,.43);a.p(T(46,'情欲')-.25,'shrug','worry');
});
together(45,'卷二 · 第二章','这时我所欢喜的，不过是爱与被爱。');
scene(47,49,'g_school',c=>{
  const {actor,child,T,tl}=c;c.floor();
  const dad=actor(231,254,{face:'smile'}),boy=child(501,208,{f:-1,face:'look'}),
        mother=actor(787,245,{f:-1,dress:true,face:'look'});
  dad.p(.38,'give','smile');boy.yes(1.18);mother.p(1.92,'think','worry');
  const learn=T(48,'盼着'),grown=T(48,'长大成人'),grand=T(48,'抱孙子');
  const title=tag(c,322,95,'读书成名',learn-.21,28);
  dad.p(learn-.39,'pointUp','happy');boy.p(learn+.06,'carry','look',.58,{...READ});
  const b=holdBook(c,boy,learn+.03,.8);
  talk(c,dad,learn+.11,1.42);boy.p(grown-.31,'carry','smile',.81,{head:-8});
  c.off(title,grand-1.45);
  dad.p(grand-1.01,'cradle','happy',.69);
  c.say(327,99,213,260,188,'抱孙子了！',grand-.81,brass,'think');dad.yes(grand+.11);
  c.off(b,T(49)-.31);boy.turn(tl,T(49)-.37,1,.55);
  mother.w(T(49)-.39,687,1.28);
  mother.p(T(49,'私下')-.17,'give','worry',.83,{lean:11,head:6});talk(c,mother,T(49,'劝他'),1.41,'worry','talkf');
  boy.p(T(49,'不要')-.13,'cross','frown');boy.turn(tl,T(49,'耳旁风')-.76,-1,.5);
  boy.w(T(49,'耳旁风')-.24,407,.94);mother.p(T(49,'耳旁风')-.45,'pray','sad');
});bg(48,'g_carthage');bg(49,'monica_s');
scene(50,51,'games',c=>{
  const {child,T,tl}=c;c.floor(162,838);
  const a=child(245,208,{face:'grin'}),b=child(496,213,{f:-1,face:'worry'}),d=child(754,222,{f:-1,face:'look'});
  a.p(.21,'point','grin');talk(c,a,.64,1.52,'grin');
  d.p(T(50,'比谁')-.42,'cross','laugh');d.shakeBody(tl,T(50,'比谁'),1.22,.69,3.5);
  b.p(T(51)-.52,'think','worry',.66,{head:15});b.sweat(tl,T(51),1.22);
  b.turn(tl,T(51,'坏事')-.6,1,.47);b.p(T(51,'编出来')-.51,'open','grin',.6);
  talk(c,b,T(51,'编出来'),1.44,'smile');a.yes(T(51,'吹')+.21,2);d.p(T(51,'吹'),'give','grin');
  const quiet=T(51,'怕自己');b.blush(tl,quiet,.52);
  b.p(quiet+.41,'tense','worry',.66,{head:14});
  c.say(519,111,279,506,225,'怕显得太纯洁',quiet+.16,mist,'think');
});bg(51,'tavern');
words(52,52,'pears',[52,'label','第四至十章'],[[52,'只讲'],'line','只讲一件事'],[[52,'偷梨'],'big','偷梨']);

// 03 · 让观众跟住一只梨。果子离开枝条，落到地上，随手腕再抛向猪槽。
scene(53,54,'sea',c=>{
  c.floor(36,964);const {T,tl,on,off,back}=c;
  crescent(c,180,84,.13);
  const tree=orchard(back,561,304);
  on(tree.g,.04,.66);
  const a=c.child(250,214,{pose:'tense',face:'look'}),b=c.child(119,198,{face:'grin'}),d=c.child(781,211,{f:-1,face:'look'});
  a.w(.52,494,2.17);b.w(.89,326,2.32);d.w(1.05,636,1.87);
  const shake=T(53,'摇了下来')-.81;
  a.p(shake-.6,'give','grin',.52);d.p(shake-.57,'give','grin',.5);
  for(const [j,p] of [a,d].entries()){
    c.touch(p,1,shake-.25,shake+1.49,t=>[561+7*Math.sin(13*(t-shake)),291+j*31]);
    p.shakeBody(tl,shake,1.49,.79,4.1);
  }
  b.p(shake,'reachUp','wow');b.hop(tl,shake+.54,13,1,.36);
  c.move(tree.g,shake,.14,{rotation:-3,svgOrigin:'561 420',yoyo:true,repeat:9});
  const produce=tree.fruits.map((f,n)=>{
    const x=+treeGx(f,0),y=+treeGx(f,1),fx=[441,609,352,798,688][n],start=shake+.28+.12*n;
    const p=pear(c.svg);
    off(f,start,.05);on(p,start,.05);
    c.follow(p,t=>{
      const u=clamp((t-start)/.82);
      const bounce=Math.max(0,1-(t-start-.82)/.4)*Math.sin(Math.PI*clamp((t-start-.82)/.4))*28;
      return [x+(fx-x)*u,y+(401-y)*u*u-bounce,34*u*(n-2),1.04];
    });
    return p;
  });
  function treeGx(el,i){return el.getAttribute('transform').split(')')[0].slice(10).split(' ')[i];}
  const gather=T(54,'带走')-.36;
  a.turn(tl,gather-.59,-1,.4);a.p(gather-.4,'squat','look',.65,{lean:26,head:13});
  c.touch(a,1,gather-.13,gather+.88,()=>[441,395],.23);
  off(produce[0],gather+.45,.19);
  const fruit=pear(a.root);a.hold(fruit,1,0,-6);on(fruit,gather+.42,.2);
  a.p(gather+.73,'carry','look',.76,{head:12});a.turn(tl,gather+1.4,1,.52);
  off([tree.g,d.outer,...produce.slice(1)],gather+.78,.84);
  const feed=T(54,'喂猪');pig(c,897,feed-2.68);
  b.p(feed-2.22,'point','laugh');a.p(feed-2.04,'stand','grin',.68,{a1:-34,e1:12});
  a.p(feed-1.42,'give','grin',.49,{a1:109,e1:5,lean:10});
  const release=feed-.99;off(fruit,release,.07);
  const toss=on(pear(c.svg),release,.08);
  const [x0,y0]=a.handAt();
  c.follow(toss,t=>{const u=clamp((t-release)/.96);return [x0+(780-x0)*u,y0+(376-y0)*u-306*u*(1-u),300*u];});
  a.p(feed-.48,'relax','smile');b.yes(feed+.25);
});bg(54,'pears');
question(55,55,'philosopher',[55,'他用整整六章追问'],[[55,'追问'],'我为什么要偷？']);
words(56,56,'money',[56,'label','第五章　人为什么犯罪？'],[[56,'得到'],'line','想得到某样好东西，'],
  [[56,'怕失去'],'quote','或者，怕失去它。']);
scene(57,57,'cicero',c=>{
  c.floor();const {T,on}=c;
  const p=c.actor(300,252,{pose:'think',face:'frown'});
  p.w(.39,489,2.13);p.p(T(57,'阴谋家')-.48,'reach','look',.68);
  desk(c.back,610,867,304,Y);
  const t=T(57,'权势');
  const orb=group(c.back,670,284);
  path(orb,'M-38 -36 L-19 -16 L0 -44 L19 -16 L38 -36 L31 3 L-31 3Z',brass,2,rgba(brass,.27));
  on(orb,.24);c.note(668,194,'权势',t-.81,brass,28);
  for(let j=0;j<5;j++)on(coinG(c.back,794,293-j*13,10),.57+j*.23);
  p.p(t-.09,'give','grin',.68,{a1:77,e1:21,lean:12});
  c.note(797,194,'财富',T(57,'财富')-.61,brass,28);
});
words(58,58,'babel',[58,'label','第六章'],[[58,'每一种罪'],'quote','每一种罪'],[[58,'歪曲'],'answer','都在歪曲地模仿神。']);
scene(59,60,'hands',c=>{
  c.floor(201,799);const {T,tl,note}=c;
  const p=c.actor(489,253,{face:'worry',f:-1,pose:'bow'});
  const t=T(59,'转过来');
  p.turn(tl,t,1,.52);c.sun(677,138,164,t+.31);
  prayer(c,p,T(59,'感谢')-.35,T(60)+.14);
  note(241,175,'赦免',T(60,'赦免')-.41,brass,35);note(241,228,'犯过的罪',T(60,'犯过')-.21,ivory,29);
  p.p(T(60,'阻拦')-.54,'kneelUp','content',1.03,{head:-14});
  note(731,173,'阻拦',T(60,'阻拦')-.31,brass,35);note(731,226,'未犯的罪',T(60,'没有犯下')-.32,ivory,29);
  p.p(T(60,'没有犯下')+.26,'kneelPray','content',1.27);
});bg(60,'angelus');
scene(61,62,'starry',c=>{
  const {T,child,tl}=c;c.floor();
  const tree=orchard(c.back,837,251);c.on(tree.g,.03);
  const a=child(480,219,{pose:'think',face:'look'});
  a.w(.41,594,1.76);
  const alone=T(61,'一个人');
  a.p(alone-.26,'cross','frown');a.turn(tl,T(61,'不会')-.41,-1,.49);
  a.w(T(61,'不会')+.17,459,1.03);
  const t=T(62),b=child(141,193,{face:'grin',appear:t-.71}),d=child(268,211,{face:'smile',appear:t-.33});
  d.p(t-.21,'point','grin');talk(c,d,t+.22,.9,'grin');b.hop(tl,t+.55,14);
  const join=T(62,'一起');
  a.p(join-.71,'stand','grin');a.turn(tl,join-.41,1,.38);
  [a,d,b].forEach((p,j)=>p.w(join+.12*j,735-154*j,Math.max(1.48,c.end-join-.33)));
});bg(62,'pears');
words(63,63,'melencolia',[63,'label','第八、九章'],[[63,'唉'],'key','唉，害人不浅的友谊！']);
scene(64,65,'sunset',c=>{
  const {T,tl}=c;c.floor();
  const p=c.actor(277,262,{f:-1,face:'look'});
  const g=c.sun(125,132,162,.08);p.p(.5,'stand','look',.77,{head:-12});
  const leave=T(65,'离开');
  p.turn(tl,leave-.68,1,.62);c.off(g,leave,.98);
  p.w(leave,695,3.81);
  for(let j=0;j<7;j++)c.on(wheatG(c.back,159+112*j,Y,94-j%3*18,true),leave+.35*j,.62);
  p.p(T(65,'饥馑')-.34,'bow','sad',1.05,{head:11,a1:22,e1:97});
});together(64,'卷二 · 第十章 · 节选','我为我自己成为了一个饥馑的区域。');
bg(65,'monk');

// 为什么写梨。把口播中的几个理由分别交给纸片、人物和果子。
question(66,67,'pears',[66,'为什么几个梨要写这么多？'],[[67,'几个梨'],'几个梨而已，值得吗？']);
words(68,70,'portrait',[68,'label','后来，他还做过什么？'],[69,'line','同居十几年，未曾结婚。'],
  [70,'quote','信奉摩尼教九年。']);
bg(69,'monica_l');bg(70,'heretics');
scene(71,71,'rome',c=>{
  c.floor();const {T}=c;
  const p=c.actor(332,241,{face:'smile',pose:'carry'}),listener=c.actor(722,283,{f:-1,pose:'sit',face:'look'});
  chair(c.back,listener,722,Y,-1);
  const g=FIG20H.scrollH(p.root,83,58);p.hold(g,2,10,0);c.on(g,.06);
  p.p(.21,'give','grin',.54);talk(c,p,T(71,'皇帝')-.32,1.54,'worry');
  listener.yes(T(71,'面前')+.26,2,6);
  p.p(T(71,'违心')+.16,'bow','worry',.79);p.sweat(c.tl,T(71,'违心')+.22,.77);
});
words(72,73,'pears',[72,'label','那么'],[[72,'为什么'],'line','为什么偏偏是偷梨？'],
  [[73,'罪最本来'],'key','罪最本来的样子'],[[73,'干干净净'],'quote','干干净净地露了出来。']);
bg(73,'philosopher');

// 04 · 三张借口逐一压住原字，最后的“罪”被一层层遮住。
scene(74,76,'vanitas',c=>{
  const {T,tl,move}=c;
  const p=c.actor(245,242,{f:1,pose:'think',face:'worry'});c.floor(107,887);
  c.note(608,258,'罪',.04,brass,114);
  const entries=[['饿了','偷',-9,560,166],['被人欺负','报复',7,661,241],['想往上爬','撒谎',-4,576,317]];
  entries.forEach(([cause,result,angle,x,y],j)=>{
    const t=T(75,cause),g=paper(c,x,y,337,87,t-.36,angle);
    write(g,-72,11,cause,28,ivory);
    path(g,'M1 0 h40 m-8 -6 l8 6 -8 6',brass,1.5);
    c.on(write(g,91,11,result,30,rose),T(75,result)-.22);
    move(g,t-.31,.74,{y:y-41},'power2.out');
    p.p(t-.41,'point','look',.56,{a1:116-j*23,head:-12+j*11});p.yes(t+.51,1,6);
  });
  p.p(T(76)-.26,'face','worry',.83);p.p(T(76,'看不清')-.12,'bow','sad',.77);
  c.note(558,78,'借口一多……',T(76)+.21,ivory,30);
});bg(75,'letter');
scene(77,78,'pears',c=>{
  c.floor();const {T,on,off}=c;
  const q=c.child(494,222,{f:-1,pose:'carry',face:'look'});
  const g=house(c,160,.11,1.34);
  desk(c.back,263,382,322,Y);
  const homefruit=on(group(c.back),.37);
  [-1,0,1].forEach((j)=>pear(homefruit,321+j*36,299,1.27,j*9));
  const t=T(77,'不饿');
  q.p(t-.51,'cross','neutral',.58);q.p(T(77,'还好')-.57,'point','smile',.65,{a1:63,head:7});
  const u=T(78);q.turn(c.tl,u-.45,1,.52);off(g,u);pig(c,884,u+.14);
  q.p(u+.21,'carry','frown',.73,{head:13});
  const bad=pear(q.root,0,0,.87,6,'#bfad76');q.hold(bad,1,4,-16);on(bad,u+.17);
  const feed=T(78,'喂猪');
  q.p(feed-1.42,'give','look',.72,{a1:90,e1:13});
  const [x,y]=q.handAt();
  off(bad,feed-.74,.08);
  c.follow(on(pear(c.svg,0,0,.87),feed-.74,.09),t=>{
    const u=clamp((t-feed+.74)/.94);
    return [x+(762-x)*u,y-16+(398-y)*u-233*u*(1-u),260*u,.87];
  });
  q.p(feed-.46,'relax','neutral',.67);
});bg(78,'harvest');
words(79,79,'study',[79,'label','他只找到一个理由'],[[79,'因为'],'line','因为这件事'],[[79,'不被许可'],'big','不被许可。']);

// 05 · 一幅园子的铜版画，观众跟随口播看见每个线索；没有给伊甸园的果子指定品种。
scene(80,81,'cranach',c=>{
  const {T,on,back}=c;
  const frame=group(back),garden=T(80,'园子');
  pathline(c,frame,'M475 417 H165 V192 Q165 53 500 53 Q835 53 835 192 V417 H525',wood,garden-.59,1.43,3);
  on(fenceG(frame,186,824,414,70),garden-.2,.79,.72);
  const t=T(80,'一棵树'),q=treeG(frame,501,415,324);
  on(q.g,t-.49,.69);c.move(q.g,t-.47,.83,{rotation:1.4,svgOrigin:'501 415',repeat:1,yoyo:true});
  q.fruits.forEach((g,j)=>on(g,T(80,'果子')-.47+j*.105,.39));
  const a=c.actor(289,217,{face:'look',appear:t+.34});a.p(t+.88,'reachUp','look',.8);
  const forbid=T(80,'不可以');
  tag(c,694,121,'不可以',forbid-.59,31,rose);
  a.p(forbid+.01,'think','worry',.74);
  const friend=T(81,'同伴'),b=c.actor(737,220,{f:-1,face:'look',appear:friend-.82});
  b.w(friend-.62,665,.91);b.p(friend+.31,'give','look',.7);
  a.p(friend+.93,'give','look');c.note(478,13,'这个场景，眼熟吗？',T(81,'眼熟')-.84,brass,29);
});bg(81,'expulsion');
verse(82,85,'bible','创世记 3:6','于是，女人见那棵树的果子好作食物，','也悦人的眼目，且是可喜爱的，能使人有智慧，',
  '就摘下果子来吃了，又给她丈夫，她丈夫也吃了。');bg(83,'bible');bg(85,'expulsion');
words(86,86,'pears',[86,'line','偷梨'],[[86,'重演',-1.65],'answer','第一次犯罪的小小重演']);
words(87,88,'study',[87,'label','奥古斯丁《上帝之城》 · 大意'],[88,'quote','亚当并没有被蛇骗。']);
scene(89,90,'expulsion',c=>{
  const {T,tl}=c;c.floor(100,899);
  const l=c.actor(292,255,{face:'worry'}),r=c.actor(651,234,{dress:true,f:-1,face:'sad'});
  l.p(.32,'think','look',.68);r.p(.55,'give','worry',.69);
  const t=T(89,'不愿意');r.turn(tl,t-.43,1,.48);r.w(t+.08,730,1.31);
  l.p(t+.23,'reach','worry',.61);l.w(t+.55,579,2.42);
  r.turn(tl,T(89,'分开')-.51,-1,.53);
  const u=T(90);r.p(u,'give','look',.71);l.p(u+.21,'give','sad',.71);
  c.touch(l,1,u+.5,c.end+.5,()=>[650,301]);c.touch(r,1,u+.47,c.end+.5,()=>[650,301]);
  c.note(357,169,'不愿与同伴分开',u+.5,ivory,33);
  c.note(357,233,'卷二 · 第八、九章',T(90,'第八章')-.28,brass,25);
  l.yes(T(90,'看见')-.55);
});bg(90,'v_youth');
scene(91,91,'starry',c=>{
  const {T,tl}=c;c.floor();
  const p=c.child(401,226,{pose:'cross',face:'frown'});
  c.on(orchard(c.back,831,268).g,.06);p.p(.31,'relax','worry');p.turn(tl,1.08,-1,.54);
  const t=T(91,'伙伴');
  const a=c.child(186,217,{face:'smile',appear:t-1.33});a.p(t-.94,'point','grin');
  p.turn(tl,t-.39,1,.53);p.w(t+.22,685,1.79);a.w(t+.31,474,1.87);
});together(91,'卷二 · 第八、九章 · 大意','单独一个人，我是不会做的。','为了和伙伴一起，我做了。');

// 第二卷里的两次偷窃。
words(92,93,'artofpainting',[92,'label','一个对照'],[[93,'一千四百年'],'line','一千四百年以后'],
 [[93,'卢梭'],'term','卢梭'],[[93,'书名'],'quote','另一本《忏悔录》']);
paired(94,94,'study','两本《忏悔录》 · 都在第二卷',[94,'奥古斯丁','卢梭',94],[[94,'十六岁'],'十六岁偷梨','十六岁偷丝带',[94,'偷东西']]);

// 06 · 旧丝带的路径。它始终握在偷窃者手里。推诿时延长的暗红细线只画出指控的方向。
scene(95,97,'letter',c=>{
  const {T,tl,on,off,back,actor}=c;
  c.floor(41,955);const table=desk(back,365,535,305,Y);
  const boy=c.child(182,223,{face:'look'}),girl=actor(775,217,{f:-1,dress:true,face:'look',appear:T(96)+.91});
  const maid=actor(63,251,{face:'frown',appear:T(96)-.51});
  const ribbon=(par,x,y)=>{
    const g=group(par,x,y);
    path(g,'M-4 -1 C5 -12 28 -22 23 -6 Q17 7 -3 -1 C-29 -18 -33 -4 -19 1 Q-15 5 -4 -1',rose,5);
    path(g,'M0 1 Q-20 18 -9 35 T-23 59 M0 0 Q17 21 8 34 T14 47','#dd7f78',5.2);return g;
  };
  const cloth=on(ribbon(back,395,301),.11);
  const take=T(95,'偷了'),found=T(96,'发现');
  boy.w(.19,321,2.06);boy.p(take-.87,'reach','look',.72,{head:13,lean:14});
  c.touch(boy,1,take-.72,take+.38,()=>[395,301]);off(cloth,take-.05,.09);
  const held=ribbon(boy.root,0,0);boy.hold(held,1);on(held,take-.04,.09);
  boy.p(take+.34,'carry','look',.71,{head:18});c.move(held.childNodes[1],take+.29,.61,{rotation:10,svgOrigin:'0 0',repeat:3,yoyo:true});
  maid.w(found-.62,145,1.28);maid.p(found,'point','angry',.64);
  boy.p(found-.44,'tense','worry',.59);boy.sweat(tl,found+.09,1.6);
  off(table,found+.45);boy.turn(tl,found+.27,-1,.5);
  const blame=T(96,'面说');boy.p(blame-.51,'give','worry',.64);talk(c,boy,blame,1.65,'worry','talkf');
  boy.turn(tl,blame+1.62,1,.47);
  const name=T(96,'玛丽勇');
  boy.p(name-.86,'stand','worry',.73,{a1:28,e1:49,a2:90,e2:3});
  const trail=pathline(c,back,'M421 270 Q545 200 649 274 Q689 313 736 291','#e2928a',name-.41,1.26,3.6);
  const title=tag(c,783,106,'玛丽勇',name-.63,30,ivory);
  girl.p(name-.43,'shrug','wow',.74);girl.p(name+.92,'pray','worry',.8);
  const out=T(97,'辞退');off([trail,title],out-.49);maid.p(out-.77,'pointUp','frown');
  girl.p(out-.31,'bow','sad',.86);boy.p(out-.86,'relax','sad');boy.w(out-.41,505,1.97);
  const ashamed=T(97,'小偷');girl.p(ashamed-.91,'face','sad');girl.tears(tl,ashamed-.14,1.14);
  c.note(708,118,'背上小偷的名声',ashamed-.68,rose,32);
});bg(96,'milkmaid');bg(97,'rainy');

scene(98,99,'eternity',c=>{
  const {T,tl}=c;c.floor(112,883);
  const p=c.actor(299,260,{pose:'sit',face:'worry',extra:{head:20,lean:14,a1:36,e1:142}});
  chair(c.back,p,299,Y);desk(c.back,390,678,324,Y);lamp(c,606,319,.15);
  const title=c.note(542,116,'四十年',T(98,'折磨')-.27,brass,41);
  p.p(T(98,'四十年')-.58,'sit','sad',.91,{lean:21,head:16,a1:36,e1:144});
  const t=T(99,'写的时候');c.off(title,t-.56);
  const b=c.on(openBookG(c.back,443,300,1.19),t-.63);quill(c,p,t-.68);
  p.p(t-.67,'sit','look',.71,{lean:18,head:12,a1:73,e1:18,a2:53,e2:41});
  p.waveHand(tl,t,2.24,.29,1.77);
  const shy=T(99,'太害羞');
  p.p(shy-.59,'sit','worry',.61,{a1:58,e1:55,head:-4});
  const speech=c.say(573,126,308,342,258,'我当时太害羞了。',shy-.79,ivory,'think');
  p.blush(tl,shy-.22);c.off(speech,shy+1.18,.36);
  c.say(573,126,328,342,258,'我心里没有恶意。',shy+1.61,ivory,'think');
  p.yes(shy+2.11);
});bg(99,'study');

words(100,102,'letter',[100,'label','两本书，十六岁时的一次偷窃'],[101,'term','卢梭向读者说'],
 [102,'note','《忏悔录》开篇 · 大意'],[[102,'让所有'],'quote','让所有的人都来听我的忏悔。'],[[102,'看看'],'line','有谁敢说，我比这人好？']);
bg(101,'cicero');bg(102,'artofpainting');
scene(103,104,'hands',c=>{
  const {T}=c;c.floor(180,820);
  const p=c.actor(471,282,{pose:'think',face:'worry'});
  c.sun(747,137,171,T(103,'神')-.67,1.73,.49);
  p.p(T(103,'神')-.58,'stand','look',.76,{head:-11});
  p.p(T(103,'辩解')-.61,'bow','sad',.87);
  const q=T(104,'请看');
  p.p(q-.47,'kneelPray','content',1.17);c.pulse(p,q+.15,19);
  p.p(T(104,'天主')-.64,'kneelUp','smile',1.09,{head:-12});
  p.p(T(104,'请看',1)-.09,'kneelPray','content',.94);
});together(103,'奥古斯丁《忏悔录》 · 卷二','请看我的心，我的天主啊，','请看我的心。');
paired(105,106,'anslo','两个不同的听者',[105,'卢梭','向人辩护自己',[105,'向人']],[[105,'一个是向神'],'奥古斯丁','向神承认自己',[105,'向神']]);
bg(106,'prayer');

// 七个问题。题签提示下一章的读法，故事和图解仍沿着口播展开。
words(107,109,'avenue',[107,'label','四　卷二要回答的几个问题'],[108,'big','七个问题'],[109,'quote','带着它们往下读。']);
bg(109,'g_school');
words(110,111,'eternity',[110,'label','第一问 · 第一章'],[[110,'回忆'],'line','回忆自己的罪是为了什么？'],
 [[110,'自责'],'quote','为了自责，还是为了别的？']);
words(112,112,'narcissus',[112,'label','第二问 · 第二章'],[[112,'爱和'],'line','爱和情欲怎么分？']);

// 07 · 雾穿过两块路牌，灯下的字时隐时现。两只手仍能看清。
scene(113,114,'wanderer',c=>{
  const {T,tl}=c;
  const boy=c.child(477,226,{f:-1,pose:'think',face:'look'});
  c.floor();
  const sign=(x,f,s,col)=>{
    const g=group(c.back,x,176);path(g,'M0 0 V241',wood,5);
    const a=group(g);
    path(a,f===1?'M-94 -34 H65 L103 0 L65 34 H-94 Z':'M94 -34 H-65 L-103 0 L-65 34 H94 Z',col,2.4,inkPanel);
    write(a,0,12,s,36,col);c.on(g,.19);
  };
  sign(236,-1,'爱',mist);sign(779,1,'情欲',rose);
  boy.p(.22,'reach','look',.71,{head:-14});
  const cloud=T(113,'起了雾')-.73;
  for(const k of [0,1]){
    const veil=group(c.back);
    for(let j=0;j<8;j++){
      const x=153+111*j,y=153+42*Math.sin(j*2)+k*32;
      oval(veil,x,y,134,44+(j%3)*14,'none',0,'rgba(78,90,92,.29)');
    }
    c.on(veil,cloud+k*.18,1.26);c.move(veil,cloud,4.62,{x:k?-128:163},'sine.inOut');
  }
  boy.p(cloud+.6,'think','worry',.75);boy.turn(tl,T(113,'分不清楚')+.58,1,.63);
  boy.p(T(113,'是情欲')-.39,'shrug','worry',.68);boy.yes(T(114)+.14,1,-7);
});
words(115,115,'mother',[115,'label','第三问 · 第三章'],[[115,'父母'],'line','父母最在乎孩子的什么？']);
scene(116,117,'g_school',c=>{
  const {T,actor,child,tl,on,off}=c;c.floor();
  const dad=actor(258,247,{pose:'carry',face:'worry'}),son=child(466,208,{f:-1,face:'look'}),n=actor(789,236,{f:-1,face:'smile'});
  const bag=purseG(dad.root,0,0,1.1);dad.hold(bag,1,0,17);on(bag,.16);
  const give=T(116,'也要供');dad.p(give-.67,'give','look');son.p(give-.46,'give','smile');
  c.touch(dad,1,give-.23,give+1.12,()=>[370,294]);
  c.touch(son,1,give-.29,give+.98,()=>[370,294]);
  const coins=purseG(son.root,0,0,1.1);son.hold(coins,1,0,17);
  off(bag,give+.09,.16);on(coins,give+.11,.17);
  son.p(give+1,'carry','look',.69,{head:10});dad.p(give+1.14,'relax','content');
  n.p(T(116,'邻居')-.61,'pointUp','happy');n.yes(T(116,'邻居')+.29,2);
  const t=T(117,'父亲');off(n.outer,t-.94);
  son.p(t-.27,'pointUp','look',.57,{head:-9});talk(c,son,t+.27,1.77,'look');off(coins,t-.43);
  dad.p(t+.36,'cross','grin');dad.yes(t+1.27,2);
  const q=T(117,'心是');
  son.p(q-.42,'tense','worry',.67);c.pulse(son,q-.33);
  [689,753,817].forEach((x,j)=>on(wheatG(c.back,x,Y,145+j*18,true),q-.28+j*.17));
  c.note(739,144,'心荒芜了吗？',q-.28,ivory,31);
});bg(117,'harvest');

scene(118,118,'anslo',c=>{
  const {T,tl}=c;c.floor(212,788);
  const a=c.actor(358,253,{pose:'sit',face:'look'}),b=c.actor(663,241,{f:-1,pose:'sit',dress:true,face:'look'});
  chair(c.back,a,358,Y);chair(c.back,b,663,Y,-1);
  a.p(.2,'sit','worry',.75,{head:14,a1:52,e1:62});holdBook(c,a,.12);
  b.p(.48,'sit','worry',.72,{lean:15});b.yes(1.32);
  a.p(T(118,'坐立不安')-.43,'carry','worry',.72,{...READ,head:2});a.sweat(tl,T(118,'坐立不安'),.82);
  a.p(T(118,'第三章')-.27,'sit','sad',.61,{a1:52,e1:62,lean:9});
});
words(119,120,'philosopher',[119,'label','第四问 · 第四至六章'],[[119,'人为什么'],'key','人为什么犯罪？']);

// 08 · 一架活动吊秤。四样礼物好端端挂在下方，少年松开中央的绳，整架秤倾斜。
scene(121,122,'money',c=>{
  const {T,on,move,back,tl}=c;c.floor(91,915);
  const p=c.child(763,225,{f:-1,face:'look'});
  const pivotX=381,pivotY=193;
  const rail=group(back,pivotX,pivotY);
  const bar=on(path(rail,'M-250 0 H250',wood,5),.61);
  const tether=on(path(back,'M381 85 V193',brass,2.8),.27);
  const hub=c.on(heartGold(back,381,82,33),.14);
  c.note(521,92,'最好的',T(121,'好的')-.32,brass,28);
  let gifts=[];
  for(const [j,name] of ['金银','地位','友谊','生命'].entries()){
    const x=147*j-220.5;
    const g=group(rail,x,0);
    path(g,'M0 0 V77',mist,1.7);
    box(g,-59,76,118,64,10,ivory,inkPanel);
    write(g,0,119,name,31,ivory);
    on(g,T(121,name)-.29,.49);gifts.push(g);
  }
  p.p(T(121,'一切')-.19,'open','content',.89);p.p(T(121,'友谊')-.24,'think','look',.56);
  p.w(T(121,'都有')-.43,698,1.12);
  const fall=T(122,'放下');
  p.p(fall-.86,'reachUp','look',.66);
  move(tether,fall-.31,1.09,{scaleY:0,svgOrigin:'381 85'});c.off(hub,fall+.05,1.02);
  const get=T(122,'去抓');
  p.p(get-.45,'give','wow',.64,{head:7});
  c.touch(p,1,get-.27,get+1.77,()=>[604,304]);
  move(rail,get+.16,1.54,{rotation:12.4,svgOrigin:'381 193'});
  gifts.forEach((g,j)=>move(g,get+.16,1.54,{rotation:-12.4,svgOrigin:'0 0'}));
  p.p(get+1.48,'tense','worry');p.sweat(tl,get+1.76,.89);
  c.note(753,99,'次序乱了',T(122,'次序')-.3,rose,34);
});bg(122,'melencolia');

words(123,123,'grace',[123,'label','第五问 · 第七章'],[[123,'没有犯'],'line','没有犯的罪，也要感谢神吗？'],[[123,'会说'],'answer','要。']);
scene(124,125,'avenue',c=>{
  const {T,tl}=c;c.floor(60,603);c.floor(811,934);
  path(c.back,'M604 420 Q622 471 649 489 H779 L811 420',wood,3.5,'rgba(15,13,14,.7)');
  const p=c.actor(201,222,{face:'look'});p.w(.15,552,2.94);
  p.p(T(124,'不一定')-.37,'stand','wow',.58,{lean:-11,head:14,a1:56,e1:36,a2:-42});
  p.sweat(tl,T(124,'不一定')+.21,1.37);
  p.p(T(124,'别人好')-.45,'think','worry',.59);
  const stop=T(125,'拦住了');c.sun(621,224,127,T(125)-.29,1.18,.37);
  const edge=pathline(c,c.back,'M604 420 V221 M600 267 H415',brass,T(125)-.27,.88,4.2);
  p.p(stop-.66,'pray','content',.86);p.yes(stop+.26);
});
words(126,127,'games',[126,'label','第六问 · 第八、九章'],[[126,'一个人'],'quote','一个人不会做的事，'],[[126,'一群人'],'line','一群人为什么就做了？'],
 [[127,'心理学家'],'note','今天的心理学家也在研究这个问题。']);bg(127,'athens');

// 09 · 丰盛的静物和一颗空心。心形容器的色面逐层退去，桌面上的东西一件也没少。
scene(128,129,'vanitas',c=>{
  const {T,back,on,tl}=c;c.floor();
  const q=c.actor(265,253,{face:'look'});q.w(.31,348,1.46);
  const title=c.note(516,83,'第七问　离开神会怎样？',.17,ivory,32);
  q.p(T(128,'离开')-.46,'think','worry');q.p(T(128,'变成')+.09,'reach','look');
  const table=desk(back,484,899,341,Y);on(table,T(129)-.36);
  const t=T(129,'饥荒');
  c.off(title,t-.82);c.note(460,71,'第十章　饥荒之地',t-.27,brass,32);
  const basket=on(group(back),t-.66,.53);
  path(basket,'M505 302 H668 L641 338 H530 Z',wood,3,'#403125');
  for(let j=0;j<5;j++)pear(basket,527+29*j,282-j%2*13,1.19,j%2?13:-5);
  for(let j=0;j<6;j++)on(coinG(back,737+j%2*31,331-j*13,12),t+.12*j);
  on(purseG(back,848,308,1.5),t+.12,.7);
  const heart=group(c.svg,657,175);
  const d='M0 60 C-101 -2 -57 -83 0 -39 C57 -83 101 -2 0 60Z';
  on(path(heart,d,brass,3.4,inkPanel),t+.15);
  const rows=Array.from({length:18},(_,j)=>{
    const y=-39+j*5.42,w=55*Math.sqrt(Math.max(.001,1-((y+12)/73)**2))*(1-Math.max(0,y)*.009);
    return on(path(heart,'M'+(-w)+' '+y+' H'+w,brass,3),t+.17,.48);
  });
  const hunger=T(129,'心却');rows.forEach((el,j)=>c.off(el,hunger-.71+.069*j,.47));
  q.p(T(129,'什么都有')-.51,'open','look');q.p(hunger-.13,'bow','sad',.82,{a1:11,e1:115});
});bg(129,'brioche');

// 10 · 一点烛火沿书页的边注穿过两个时代，落在不同书案上。
words(130,131,'abbey',[130,'label','五　从改革宗的角度读卷二'],[131,'line','《忏悔录》与宗教改革'],[[131,'关系特别深'],'term','罪与恩典']);
scene(132,134,'study',c=>{
  const {T,back,on,off}=c;
  c.note(500,74,'同一个问题，隔了一千多年',.26,brass,31);
  const desks=[206,498,797],titles=['奥古斯丁','马丁·路德','加尔文'],works=['《忏悔录》','奥古斯丁修会','《基督教要义》'];
  const ts=[.24,T(133)-.61,T(134)-.59];
  desks.forEach((x,j)=>{
    const t=ts[j];
    on(openBookG(back,x,295,1.98),t,.96);
    c.note(x,390,titles[j],t+.15,brass,32);c.note(x,442,works[j],t+.52,ivory,25);
    lamp(c,x-22,214,t+.24,1.03);
    if(j){
      const start=desks[j-1],duration=j===1?2.31:1.47;
      const line='M'+start+' 201 Q'+((start+x)/2)+' 85 '+x+' 201';
      pathline(c,back,line,wood,t-duration,duration,2.2);
      const flare=on(dot(c.svg,0,0,4.5,brass),t-duration,.16);
      c.follow(flare,v=>{const u=clamp((v-t+duration)/duration);return [start+u*(x-start),201-232*u*(1-u)]});off(flare,t+.19);
    }
  });
  c.spark(802,213,T(134,'引用')+.17,19);
  c.move(back,T(134,'教父')-.64,1.66,{scale:1.018,svgOrigin:'500 278'});
});bg(133,'luther_monk');bg(134,'calvin');

words(135,136,'philosopher',[135,'label','改革宗'],[[135,'全然'],'key','全然败坏'],[136,'warm','常见误解'],[[136,'坏到了'],'quote','人一件好事都做不出来？']);

// 11 · 三支指针逐渐弯向自身，真正变化的是朝向。
scene(137,139,'geographer',c=>{
  const {T,on,back,move}=c;
  const p=c.actor(201,235,{pose:'think',face:'look'});c.floor(70,319);
  c.note(607,68,'人的每一个部分',T(137,'意思')-.31,brass,34);
  const t=T(138,'弯曲');
  for(const [j,s] of ['理智','情感','意志'].entries()){
    const x=424+204*j,y=256;
    const g=group(back,x,y);
    oval(g,0,0,81,81,ivory,2.3,'rgba(31,32,31,.77)');
    for(let k=0;k<16;k++){const a=k*Math.PI/8,u=Math.cos(a),v=Math.sin(a);
      path(g,'M'+70*u+' '+70*v+' L'+(k%4?75:81)*u+' '+(k%4?75:81)*v,mist,1.63);
    }
    const line=path(g,'M0 38 Q0 0 0 -49',brass,5);
    const tip=path(g,'M-9 -34 L0 -52 L9 -34 Z',brass,1.3,brass);
    dot(g,0,0,6,ivory);on(g,1.16+j*1.26,.72);
    c.note(x,403,s,T(138,s)-.43,ivory,32);
    const k=t-.49+j*.2;
    move(line,k,.97,{attr:{d:'M0 38 Q-20 -68 48 -24'}});move(tip,k,.97,{attr:{d:'M29 -25 L49 -22 L40 -39 Z'}});
    move(g,k+1.19,1.49,{rotation:68,svgOrigin:'0 0'});
  }
  p.p(1.29,'point','look');p.p(T(137,'部分')-.71,'open','look');
  p.p(T(138)+.41,'give','look');p.p(T(138,'理智')-.57,'pointUp','look');p.yes(T(138,'情感')-.1);
  p.p(t-.18,'tense','worry');p.p(T(139)+.28,'face','sad',1.06);
});bg(138,'portrait');bg(139,'monk');

scene(140,141,'pears',c=>{
  const {T,tl}=c;c.floor(164,859);
  const p=c.actor(376,255,{pose:'carry',face:'look'}),g=pear(p.root,0,0,1.52);
  p.hold(g,1,0,-19);c.on(g,.17);
  p.p(.53,'carry','look',.77,{head:11,a1:63,e1:63});
  const small=T(141,'很小');
  p.p(T(141)-.23,'give','look',.8,{head:5});tag(c,745,217,'几个梨',T(141)-.35,30,ivory);
  p.p(small-.19,'shrug','smile');p.yes(small+.61);
  const see=T(141,'看见');p.p(see-1.21,'think','worry',.88,{head:9});
  c.off(g,see-1.43);p.p(see+.02,'pray','content',.61);c.pulse(p,see-.19);
  c.note(737,315,'整颗心的朝向',see+.04,brass,32);
});bg(141,'philosopher');
words(142,142,'narcissus',[142,'line','我想做我自己的主人。'],[[142,'神说'],'quote','神说不可以的，'],[[142,'我偏要'],'warm','我偏要去做。']);
verse(143,143,'bible','耶利米书 17:9','人心比万物都诡诈，','坏到极处，谁能识透呢？');
words(144,145,'bible',[144,'label','海德堡要理问答 · 第五问'],[[144,'你能'],'line','你能完全遵守神的律法吗？'],
 [145,'note','回答大意'],[[145,'不能'],'term','不能。'],[[145,'因为'],'quote','我天生就倾向于恨神，也恨我的邻舍。']);bg(145,'moses');
words(146,148,'prayer',[146,'label','卷二 · 第七章'],[[147,'没有犯'],'line','没有犯的罪'],[[147,'归功'],'answer','也要归功于神的恩典。'],
 [148,'note','普遍恩典与神的护理']);bg(148,'angelus');

// 12 · 路旁编成的护栏。草梗依次立起来，两股绳穿过它们，最后成为行人的扶手。
scene(149,150,'avenue',c=>{
  const {T,back,on,move}=c;
  c.floor(35,665);c.floor(876,966);
  path(back,'M665 420 L705 487 H821 L876 420',wood,3,'rgba(25,26,33,.53)');
  const p=c.actor(149,235,{face:'look'});
  p.w(.32,484,3.82);
  const stop=T(149,'阻拦');
  for(let j=0;j<5;j++){
    const x=617+57*j;
    pathline(c,back,'M'+x+' 420 v-116',wood,stop-1.65+.29*j,.72,5.7);
  }
  for(const j of [-1,1]){
    const y=j===1?327:372;
    const d='M603 '+y+' q37 '+j*9+' 70 0 t58 0 t58 0 t64 0';
    pathline(c,back,d,j===1?brass:ivory,stop+.11+(j+1)*.31,1.69,3.3);
  }
  p.p(stop-.46,'tense','wow',.54,{head:15,lean:-7});p.p(stop+.56,'think','look');
  const walk=T(150,'他的孩子')-.57;
  p.w(walk,548,1.13);
  p.p(walk+.62,'reach','look',.82,{head:14});
  c.touch(p,1,walk+.9,c.end+.64,()=>[617,325],.43);
  p.p(T(150,'掉进')-.11,'reach','content',.79,{head:-11});c.sun(443,100,137,T(150,'他的孩子')+.48,1.26,.39);
});bg(150,'sierra');

words(151,151,'portrait',[151,'label','一千六百年前'],[[151,'有些看法'],'quote','奥古斯丁有些看法与改革宗不同。']);
scene(152,153,'paulprison',c=>{
  c.floor(164,862);const {T,back,tl}=c;
  const a=c.actor(355,268,{pose:'sit',face:'look'});chair(back,a,355,Y);
  desk(back,438,732,321,Y);lamp(c,643,315,.46);
  c.on(openBookG(back,497,290,1.43),.28);
  a.p(.41,'sit','look',.82,{lean:14,head:16,a1:69,e1:9});
  a.yes(T(152,'保罗')-.15,2,6);
  c.note(557,95,'第二章　谈独身',T(152,'不结婚')-.9,ivory,34);
  a.p(T(152,'专心')-.47,'sit','content',.83,{lean:6,head:17,a1:31,e1:106,a2:36,e2:97});
  c.sun(741,164,132,T(153)-.49,1.47,.38);
  a.p(T(153,'看重')-.44,'sit','smile',.79,{head:-11,a1:32,e1:91,a2:39,e2:82});
});bg(153,'abbey');
words(154,154,'dawn',[154,'label','改革宗的理解'],[[154,'独身'],'line','独身与婚姻'],[[154,'都是'],'key','都是神所恩赐的。']);
scene(155,155,'grace',c=>{
  c.floor();
  const a=c.actor(232,237,{face:'look',pose:'pray'}),u=c.actor(621,251,{face:'smile'}),v=c.actor(829,231,{f:-1,dress:true,face:'look'});
  const t=c.T(155,'领受');a.p(t-.92,'open','content',.99,{head:-8});a.p(t+.43,'pray','content');
  c.sun(320,124,131,t-.65,1.18,.46);
  u.w(t-.14,672,.97);v.w(t+.13,789,.83);
  u.p(t+.98,'give','smile');v.p(t+1.09,'give','smile');
  const hand=()=>[729,288];
  c.touch(u,1,t+1.21,c.end+.54,hand);c.touch(v,1,t+1.34,c.end+.53,hand);
  v.yes(c.T(155,'一个是那样')-.34);
});together(155,'哥林多前书 7:7 · 节选','只是各人领受神的恩赐，','一个是这样，一个是那样。');
scene(156,156,'anslo',c=>{
  c.floor(234,766);
  const p=c.actor(416,249,{face:'look'}),q=c.actor(584,228,{f:-1,dress:true,face:'look'});
  p.p(.21,'bow','content',.98);q.p(.43,'bow','content',.97);
  p.p(1.33,'give','smile',.73);q.p(1.47,'give','smile',.79);
  [p,q].forEach((a,j)=>c.touch(a,1,1.65+j*.12,c.end+.41,()=>[500,294],.31));
  q.yes(2.61,1,6);
});together(156,'希伯来书 13:4 · 节选','婚姻，人人都当尊重。');
words(157,157,'luther',[157,'line','路德与加尔文'],[[157,'结了婚'],'quote','后来都结了婚。'],[[157,'读到那里'],'note','详见卷二第二章']);


// 祷告、镜子与盼望。
words(158,159,'angelus',[158,'label','六　为什么读卷二？'],[[158,'三个'],'line','三个读卷二的建议'],[159,'key','一　当作一篇祷告来读']);
scene(160,161,'study',c=>{
  const {T,back,tl}=c;
  c.floor(126,853);
  const p=c.actor(342,273,{face:'look',pose:'sit'});chair(back,p,342,Y);
  desk(back,424,782,322,Y);lamp(c,657,316,.18);
  const sheet=FIG20H.scrollH(p.root,88,56);p.hold(sheet,2,21,4);c.on(sheet,.14);
  const feather=quill(c,p,.14);
  p.p(.17,'sit','look',.58,{a1:73,e1:28,a2:58,e2:34,head:13,lean:11});
  p.waveHand(tl,.7,1.61,.26,2.44);
  const pray=T(160,'跟神');
  p.p(pray-.49,'sit','look',.69,{a1:67,e1:46,a2:44,e2:76,head:-8});
  talk(c,p,pray+.23,1.61,'look');const stop=T(161,'停下来');c.off([feather,sheet],stop-.35);
  p.p(stop-.43,'sit','content',1,{a1:31,e1:108,a2:40,e2:94,head:13});
  const t=T(161,'我的天主');p.p(t-.86,'sit','content',.81,{a1:31,e1:100,a2:40,e2:94,head:-13});
  c.note(532,105,'我的天主',t-.41,brass,40);p.say(t,.87,'content');
});bg(161,'hands');
scene(162,162,'prayer',c=>{
  c.floor(101,903);const {T,tl}=c;
  const p=c.actor(273,225,{face:'look',pose:'kneelPray'});
  const {p:q,b}=readBook(c,768,248,-1,.22);
  const t=T(162,'旁观');q.p(t-.41,'carry','look',.7,{head:-4});q.w(t+.37,582,1.88);
  c.off(b,T(162,'一起')-.41);prayer(c,q,T(162,'一起')-.47,T(162,'自己的事')-.36);
  p.p(t+.36,'kneelPray','content',1.27,{head:21});
  c.sun(432,118,171,T(162,'一起')+.16,1.47,.48);
  p.p(T(162,'神的面前')-.47,'kneelPray','content',.93,{head:-8});
});

// 13 · 镜面不显示另一张脸。读者抬手，倒影同步；手臂落下，镜中只剩一棵梨树。
scene(163,165,'narcissus',c=>{
  const {T,tl,on,off,back}=c;c.floor(87,918);
  const frame=group(back,701,239);
  box(frame,-172,-181,344,362,70,brass,'rgba(30,51,56,.61)',4);
  box(frame,-164,-173,328,346,63,wood,'none',1.45);
  path(frame,'M-137 -65 l81 -81 M-124 -40 l100 -100 M85 147 l50 -50',mist,1.5);
  on(frame,.1,.82);
  const p=c.actor(196,237,{face:'look'}),image=c.actor(837,237,{face:'look',f:-1,c:mist,appear:T(163,'镜子')-.56});
  const t=T(163,'镜子');
  p.w(t-.59,377,1.91);image.w(t-.59,682,1.91);
  for(const q of [p,image])q.p(T(164)-.11,'reach','look',.77,{head:6,a1:121,e1:27});
  const touch=T(164,'自己');
  for(const q of [p,image]){q.yes(touch-.33);q.p(touch+.47,'relax','worry',.78);}
  const reveal=T(164,'梨树');
  off(image.outer,reveal-.48,.86);
  const g=orchard(back,702,290);on(g.g,reveal-.33,1.02);
  const k=T(165,'小时候');p.p(k-.18,'think','sad',.71);
  p.p(T(165,'偷拿')-.48,'reach','worry',.63);
  const apple=pear(p.root,0,0,1.08);p.hold(apple,1,0,-12);on(apple,T(165,'偷拿')-.27);
  p.p(T(165,'别人')-.34,'carry','sad',.77,{head:17,lean:7});
  c.note(314,98,'我的梨树',reveal+.27,ivory,35);
});bg(165,'pears');
scene(166,167,'games',c=>{
  const {T,child,tl}=c;c.floor();
  const a=child(141,206,{face:'look'}),b=child(293,190,{face:'look'}),q=child(539,216,{f:-1,face:'worry',pose:'cross'});
  const gate=c.on(fenceG(c.back,751,924,Y,154),.18);
  tag(c,837,270,'不可以',T(166,'不对')-.41,27,rose);
  a.p(.18,'point','grin');b.p(.36,'wave','grin');
  const cheer=T(166,'起哄');
  talk(c,a,cheer-.92,1.12,'grin');b.waveHand(tl,cheer-.71,1.54);b.hop(tl,cheer-.4,17,2,.32);
  q.p(cheer-.27,'shrug','worry');q.turn(tl,T(166,'跟着')-.38,1,.42);q.w(T(166,'跟着')+.11,697,1.22);
  q.p(T(167)+.19,'think','worry',.74,{head:-12});
  a.w(T(167)+.42,359,2.49);b.w(T(167)+.05,514,2.51);
  q.p(T(167,'想做')-.45,'reach','grin',.67);
  c.touch(q,1,T(167,'不可以')-.26,c.end+.7,()=>[756,307]);
});bg(167,'starry');
words(168,169,'narcissus',[168,'line','读卷二，也在看我们自己。'],[169,'key','三　带着盼望来读']);
bg(169,'dawn');
scene(170,171,'monk',c=>{
  const {T,tl}=c;c.floor();
  const p=c.actor(674,251,{face:'sad',pose:'hugKnees',f:-1});
  p.p(.51,'hugKnees','sad',1.21,{head:26,lean:22});
  const bright=T(170,'可是');
  p.p(bright-.23,'sitFloor','look',.93,{lean:-6,head:-11});
  const lampAt=T(170,'找回来');
  c.sun(223,144,207,bright+.08,2.18,.67);
  const cottage=house(c,221,bright+.39,1.91);
  p.p(lampAt-.92,'squat','look',.74);p.p(lampAt-.18,'stand','smile',.72,{head:-7});
  const back=T(171,'回头');p.turn(tl,back-.11,1,.54);
  p.p(back+.44,'think','look',.86);p.turn(tl,T(171,'绝望')+.04,-1,.58);
  p.p(T(171,'恩典')-.64,'relax','content',.59);
  p.w(T(171,'恩典')-.47,479,1.68);
});bg(171,'prodigal');
verse(172,172,'sunrise','罗马书 5:20 · 节选','罪在哪里显多，','恩典就显得更多了。');

// 14 · 十枚书签各有自己的宽度。第二、三、六章展开分讲，首尾各留一枚书签。
scene(173,176,'geographer',c=>{
  const {on,back,T}=c;
  const t=T(173,'十七次');c.note(500,81,'卷二　十七讲',t-.91,brass,41);
  pathline(c,back,'M47 365 H953',wood,t-.3,1.23,3);
  const counts=[1,2,3,1,1,3,1,1,1,1];
  let j=0;
  const spread=T(174,'十五讲');
  const leading=(x,s,t)=>{
    const g=group(back,x,153);
    path(g,'M-34 0 H34 V178 L0 151 L-34 178Z',brass,2,'#45392e');
    Array.from(s).forEach((z,i)=>write(g,0,58+47*i,z,31,brass));on(g,t,.87);
  };
  leading(76,'导论',T(173,'今天')-.5);
  for(let i=0;i<10;i++){
    const n=counts[i],x0=122+j*51;
    const g=group(back);
    box(g,x0,153,n*51-6,177,4,i===1?mist:n===3?sage:ivory,'rgba(59,51,40,.93)',1.6);
    write(g,x0+(n*51-6)/2,204,'一二三四五六七八九十'[i],29,ivory);
    on(g,spread-.28+.16*i,.65);
    const begin=n===1?T(176)-.47:i===1?T(175):i===2?T(175,'第三章'):T(175,'第六章');
    for(let u=0;u<n;u++){
      const x=x0+22.5+51*u;
      const b=group(g,x,244),col=n===3?sage:n===2?mist:ivory;
      path(b,'M-19 0 H19 V77 L0 62 L-19 77Z',col,1,rgba(col,.16));
      write(b,0,42,n===1?'一':n===2?'上下'[u]:'上中下'[u],23,col);
      on(b,begin+u*.34,.42);
    }
    j+=n;
  }
  leading(925,'总结',T(176,'最后一讲')-.47);
  c.note(501,433,'导论一讲　　精读十五讲　　总结一讲',T(176,'最后一讲')-.17,ivory,29);
});bg(174,'study');bg(175,'bible');bg(176,'avenue');

words(177,177,'study',[177,'label','卷二导论'],[[177,'我想'],'big','三句话']);
words(178,179,'v_youth',[178,'label','第一句'],[[178,'十六岁'],'key','十六岁的那一年'],
 [179,'line','前三章　情欲、母亲与伙伴'],[[179,'后七章'],'line','后七章　偷梨']);bg(179,'pears');
words(180,181,'philosopher',[180,'label','第二句'],[[180,'偷梨'],'line','偷梨，显出了罪的本相。'],
 [181,'quote','不是出于需要，也不是为了果子。'],[[181,'只是因为'],'answer','只是因为不许可。']);bg(181,'pears');
words(182,182,'expulsion',[182,'line','伊甸园里'],[[182,'第一次'],'quote','人类第一次犯罪的样子。']);
words(183,183,'prayer',[183,'label','第三句'],[[183,'回忆'],'quote','回忆自己的罪'],[[183,'向人'],'line','不向人辩护，向神承认。']);
scene(184,185,'hands',c=>{
  c.floor(113,867);
  const p=c.actor(503,257,{face:'sad',pose:'bow'});
  const t=c.T(184,'恩典');
  c.sun(682,119,149,t-.81,1.2,.48);p.p(t-.63,'pray','content',.89,{head:-5});
  p.p(t+.35,'kneelPray','content',1.04);
  const l=c.T(185,'赦免'),r=c.T(185,'拦住');
  c.note(287,146,'赦免',l-.34,brass,38);
  c.note(287,213,'犯过的罪',l+.19,ivory,30);
  p.p(l+1.14,'kneelPray','smile',.76,{head:4});p.yes(l+2.01,1,6);
  c.note(712,146,'拦阻',r-.46,brass,38);
  c.note(712,213,'未犯的罪',r+.23,ivory,30);
  p.p(r+.61,'kneelUp','content',.89,{head:-14});
});bg(185,'angelus');

// 15 · 路上的脚印由大渐小，留白处最后浮出给观众的问题。
scene(186,187,'avenue',c=>{
  const {T,tl,back}=c;
  const p=c.actor(809,249,{f:-1,face:'look'});
  c.floor(93,912);p.w(.15,693,1.61);p.p(1.79,'think','look',.73,{head:14});
  const then=T(187,'十六岁');
  for(let j=0;j<10;j++){
    const g=group(back,658-j*54,402-(j%2)*29,-82+(j%2?9:-9),1.29-.075*j);
    oval(g,0,-8,7,13,brass,1.5,rgba(brass,.48));oval(g,0,10,5.7,5.6,brass,1.2,rgba(brass,.39));
    c.on(g,then-1.96+j*.23,.44);
  }
  const q=c.child(142,191,{face:'look',appear:then+.13});
  q.p(then+.49,'bow','sad',.91);p.p(then+.76,'relax','worry',.78);
  const a=c.note(447,85,'我十六岁那年，在哪里？',then-.4,brass,35);
  c.note(435,182,'最不想被谁看见？',T(187,'最不想')-.31,ivory,32);
  q.p(T(187,'看见')-.43,'face','worry',.64);
  c.note(435,242,'最怕被谁看不起？',T(187,'最怕')-.31,ivory,32);
  p.p(T(187,'最怕')+.19,'bow','sad',.97);
});bg(187,'v_youth');
words(188,189,'study',[188,'label','下一次'],[[188,'卷二'],'key','卷二 · 第一章'],[[188,'只有'],'quote','全章只有三句话。']);
book(190,191,'bible','卷二 · 第一章','我愿回忆我过去的污秽和我灵魂的纵情肉欲，并非因为我流连以往，而是为了爱你，我的天主。');bg(191,'hands');
question(192,192,'dawn',[192,'一个人回忆自己的污秽，'],[[192,'怎么会'],'怎么会是为了爱呢？']);
