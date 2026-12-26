// 第二十五讲 · 离开你，不是在双足的步履上
// 分镜所用句序从 s30.json 的第 0 句起算。保留书中“有伦有脊”“种种觑得明白”的原字。
const {chair,desk,hearts,haha}=FIG;
const {openBookG,purseG,coinG,clockG,podiumG}=FIG17H;
const {seaG,bob,churchG}=FIG18H;
const {shipG,horseG,phoneH}=FIG20H;
const {lampG,homeG,pigG,troughG}=FIG22H;
const {screenG}=FIG16H;
const warm='#e7c68e', muted='#c9c1b3', plum='#d5b6d0';
function bookIn(c,p,t,k=.85){
  const b=bookH(p.root,k);p.hold(b,1,0,-7);c.on(b,t,.42);return b;
}
function phoneIn(c,p,t){
  const m=phoneH(p.root);p.hold(m,1,0,0);c.on(m,t,.32);
  c.move(m._lit,t+.28,.57,{attr:{fill:'rgba(150,209,255,.58)'}});return m;
}
function clap({tl},p,t,n=4,posture='stand'){
  p.p(t-.39,posture,'happy',.38,{a1:46,e1:71,a2:31,e2:46,head:-4});
  for(let k=0;k<n;k++){
    p.to(tl,t+.36*k,.15,{a1:42,e1:61,a2:42,e2:61,head:1});
    p.to(tl,t+.36*k+.15,.21,{a1:48,e1:76,a2:32,e2:43,head:-4});
  }
}
function table(c,x0,x1,tabletop=322){
  desk(c.back,x0,x1,tabletop,Y,{w:3.4,c:wood});
  const plates=group(c.back);
  for(const x of [x0+39,(x0+x1)/2,x1-39]){
    path(plates,'M'+(x-28)+' '+(tabletop-15)+' q28 4 56 0 l-11 14 h-34 Z',muted,2,ink);
    path(plates,'M'+(x-25)+' '+(tabletop-16)+' q25 -18 50 0',muted,1.8);
  }
  return plates;
}
function seated(c,x,f,h,o={}){
  const p=c.actor(x,h,{f,pose:'sit',...o});chair(c.back,p,x,Y,f);return p;
}
function torch(c,x,y,t){
  const g=c.on(lampG(c.back,x,y,1.23),t,.5);
  c.on(g.gl,t+.1,1.13,.84);
  c.move(g.flame,t+.5,.41,{scaleY:.78,scaleX:1.04,transformOrigin:'50% 100%',yoyo:true,repeat:Math.ceil(c.end/.41)});
  return g;
}
function beside(c,x,y,s=1){
  const home=c.on(homeG(c.back,x,y,s),.12,.88);
  home.lit(c.tl,.5);return home;
}
function atJoint(p,key,dx=0,dy=0){
  return ()=>{const [x,y]=p.at(p.geom(p.st)[key],p.st);return [x+dx,y+dy]};
}
function crossing(c,x,y,w){
  const sea=seaG(c.back,x,x+w,y,3);
  c.on(sea.g,.08,.68,.83);bob(c.tl,sea.ws,0,c.end,5);return sea.g;
}
function carry(c,p,when){
  const bag=purseG(p.root,0,0,1.14);p.hold(bag,1,0,20);c.on(bag,when,.43);return bag;
}
function handOver(c,giver,taker,t,bag){
  // 两只手先伸向交接点，钱袋在手掌接触后才换主人。
  giver.p(t-.93,'give','smile',.84,{lean:6,head:3});
  taker.p(t-.63,'give','look',.65,{head:5,lean:8,a1:87,e1:27});
  const [sx,sy]=giver.handAt();
  const dest=()=>wrist(taker,1,0,20);
  c.touch(taker,1,t-.6,t+.44,()=>[sx,sy],.32);
  c.off(bag,t-.07,.13);
  const item=c.follow(c.on(purseG(c.svg,0,0,1.14),t-.07,.13),dest);
  giver.p(t+.41,'relax','smile',.88,{head:4});
  taker.p(t+.52,'carry','happy',.94,{head:15,aw:.13});return item;
}
function hug(c,dad,son,t){
  // 老人探身，孩子抬头靠近。接触点随两人的脖颈和肩膀共同移动。
  dad.p(t-.62,'give','smile',.67,{head:4,lean:9,a1:81,e1:14,a2:47,e2:47});
  son.p(t-.54,'give','look',.61,{head:-8,a2:54,e2:31});
  dad.p(t+.03,'hug','content',.62,{lean:10,hy:9,head:6,curv:1.4});
  son.p(t+.27,'hug','content',.72,{lean:6,head:-7});
  c.touch(dad,1,t-.3,c.end+.5,atJoint(son,'neck',6,3),.51);
  c.touch(dad,2,t-.14,c.end+.5,atJoint(son,'sh',3,28),.48);
  c.touch(son,1,t+.08,c.end+.5,atJoint(dad,'sh',-2,37),.49);
  c.touch(son,2,t+.13,c.end+.5,atJoint(dad,'sh',-2,17),.45);
}
function cheeks(c,p,t,until){
  p.blush(c.tl,t,.4);p.sweat(c.tl,t+.05,1.1);
  if(until)c.off(p._bl,until,.52);
}
function headTalk(c,p,t,d,face='smile'){
  p.say(t,d,face);p.gesture(c.tl,t,d,.66,1.18);
}
function reading(n,d,bgName){
  const numerals='一二三四五六七八九';
  book(n,n,bgName,'卷一 · 第十八章 · 第'+numerals[d-1]+'句',source[d-1]);
}
const source=[
 '当时教我奉为模范的是那些谈到自己的常事时因措词不善或文法错误而受到讥评，便深感惭愧，演述自己的轻薄行径时却有伦有脊、情文相生、淋漓尽致，受到人家称赞而引以自豪的人。',
 '我堕入虚浮之中离开了你，又何足为奇？',
 '主，你是种种觑得明白，但默而不言，你真是“能忍的，慈祥而真实的”。',
 '但你是否始终沉默呢？',
 '现在我的灵魂追求你、渴望你的甘饴，我的心灵向你说：“我已追寻你的容光，主，我还将追寻你的容光”，因为处于情欲的暗影之中，就远离你的容光；你便把我从不测深渊中挽救出来。',
 '离开你或重新趋向你身畔，不是在双足的步履上，也不是在空间的距离上。',
 '你的次子，是否跨马或乘车搭船，或生了双翅而飞行，或徒步而去，别居于辽远的地区，挥霍你在临行时所给他的财物？',
 '你是一位温良的父亲，你给他财物；等他贫无立锥而回家时，你更是温良。',
 '因此，都是由于纵情恣欲才陷入黑暗，才远离你的容光。'
];

// 上一次的作文比赛。写字、举卷、听掌声、慢慢低头，保持同一个孩子。
scene(0,3,'study',c=>{
  const {T,tl,floor,back,child,actor,say,note,off,sun}=c;
  floor(92,913);
  const start=T(1,'作文比赛'),rage=T(1,'又气'),honor=T(2,'满堂'),turn=T(3,'回头');
  const p=child(291,228,{face:'look',pose:'carry',extra:{head:13}});
  const scroll=FIG20H.scrollH(p.root,69,49);p.hold(scroll,2,10,-11);c.on(scroll,.31,.69);
  const quill=path(p.root,'M0 4 L26 -38 Q29 -48 19 -41 Q8 -31 9 -19',warm,2,'rgba(207,169,101,.23)');
  p.hold(quill,1);c.on(quill,start-.67);
  const who=note(466,123,'作文比赛',start-.44,sky,32);
  p.p(start-.3,'carry','smile',.52,{a1:47,e1:78,head:19,lean:6});
  p.waveHand(tl,start,Math.max(1,rage-start-.49),.29,2.23);
  p.p(rage-.54,'tense','angry',.47,{head:7,a1:98,e1:46,a2:42,e2:64});
  p.say(rage,.91,'neutral','talkf');
  const a=actor(659,246,{face:'look',f:-1,appear:start-.1}),b=actor(801,231,{f:-1,dress:true,face:'smile',appear:start+.31});
  a.p(rage-.4,'think','look');b.yes(rage+.09);
  c.off(quill,T(2)-.09);p.p(T(2),'stand','grin',.67,{a2:116,e2:10,head:-9});
  clap(c,a,honor-.05,5);clap(c,b,honor+.13,5);
  p.hop(tl,honor+.26,11,1,.31);
  off([who,a.outer,b.outer],T(3)-.37,.76);sun(760,144,137,turn-.34,1.24,.61);
  p.p(turn-.42,'stand','worry',.65,{head:-10});p.p(turn+.53,'think','sad',.7,{head:-13});
  const q=T(3,'这一切');p.say(q-.1,1.45,'sad');
  say(499,126,285,338,213,'这一切不是烟云吗？',q-.24,warm);
});
bg(1,'g_school');bg(2,'athens');bg(3,'vanitas');
words(4,5,'g_carthage',[4,'label','卷一 · 第十八章 · 上'],[[4,'前九句'],'line','第一句至第九句'],
  [[5,'模仿'],'quote','上一章，孩子模仿谁？'],[[5,'榜样'],'answer','这一章，谁给孩子做榜样？']);
question(6,7,'avenue',[[6,'一个人'],'一个人离开神，'],[[6,'到底'],'到底是怎么离开的？']);
bg(7,'study');
['cicero','vanitas','david','monk','dawn','avenue','sea','prodigal','philosopher'].forEach((painting,j)=>reading(8+j,1+j,painting));

// 通读后的两层，一层看旁人，一层看自己的心。
scene(17,17,'schoolmistress',c=>{
  const {T,tl,actor,child,floor,note}=c;floor();
  const t=T(17,'榜样'),flaw=T(17,'说错'),shy=T(17,'脸红'),pride=T(17,'得意'),away=T(17,'离开');
  const p=actor(438,248,{face:'neutral'}),boy=child(203,169,{face:'look'}),other=actor(758,233,{f:-1,face:'neutral'});
  const head=note(525,97,'第一层　榜样',T(17,'前一层')-.24,warm,32);
  boy.p(t-.5,'think','look',.6,{head:-13});p.p(t-.65,'give','smile');
  headTalk(c,p,flaw-.33,.91,'worry');other.p(flaw+.2,'point','laugh');other.shakeBody(tl,flaw+.59,1.18,.75);
  p.p(shy-.36,'face','worry');cheeks(c,p,shy,pride-1);boy.p(shy+.38,'tense','worry');
  p.p(T(17,'丑事')-.45,'pointUp','smile',.68,{head:-8});headTalk(c,p,T(17,'丑事'),1.24,'happy');
  clap(c,other,pride-.21);p.p(pride-.22,'cross','grin',.66,{head:-14,lean:-6});
  boy.p(pride+.64,'cross','grin');boy.yes(pride+1.27);
  c.off([p.outer,other.outer,head],away-.65);boy.p(away-.54,'relax','neutral');
  c.sun(154,170,133,away-.98);boy.w(away-.24,639,Math.max(1.5,c.end-away-.04));
});
scene(18,20,'wanderer',c=>{
  const {T,actor,tl,floor,note,sun,on,pulse}=c;floor();
  const p=actor(520,250,{f:-1,face:'look'}),foot=T(18,'脚'),mind=T(18,'心');
  sun(185,162,157,.15);const l=note(525,91,'第二层　离开',.21,warm,32);
  p.p(foot-.57,'point','neutral',.67,{a1:22,head:23,lean:13});
  p.p(mind-.63,'stand','sad',.67,{head:9});p.turn(tl,mind-.12,1,.58);pulse(p,mind-.14);
  p.p(T(19)-.13,'think','look');on(homeG(c.back,756,Y,1.71),T(19,'浪子')-.67,.78);
  p.p(T(19,'浪子')+.23,'point','neutral',.71,{a1:63,head:4});c.off(l,T(20)-.33);
  p.p(T(20)-.34,'carry','content',.52,{...READ,head:12});bookIn(c,p,T(20)-.27,1.09);
});bg(19,'prodigal');bg(20,'study');

// 第一句。镜头保留旁观的孩子，让他看见大人的反应。
reading(21,1,'cicero');
scene(22,23,'athens',c=>{
  const {T,tl,floor,actor,child,note}=c;floor();
  const orator=actor(437,251,{face:'smile'}),boy=child(210,173,{face:'look'}),man=actor(706,227,{f:-1}),woman=actor(836,214,{f:-1,dress:true});
  orator.p(.43,'think','neutral');boy.p(T(22,'孩子')-.48,'stand','look',.71,{head:-18});
  man.p(T(22,'榜样')-.42,'point','smile');woman.yes(T(22,'榜样')+.21,2);
  const word=T(23,'用错'),laugh=T(23,'笑话'),hide=T(23,'羞得'),boast=T(23,'放荡'),praise=T(23,'拍手');
  orator.p(T(23)-.4,'give','neutral');headTalk(c,orator,T(23),Math.max(1,word-T(23)),'worry');
  const slip=note(422,100,'说错了一个词',word-.04,red,29);
  c.off(slip,boast-.86);note(422,100,'讲自己的丑事',boast-.26,warm,29);
  man.p(laugh-.43,'point','laugh');man.shakeBody(tl,laugh,1.02,.69);
  woman.p(laugh-.29,'think','grin');woman.yes(laugh+.37,2);
  cheeks(c,orator,hide-.12,boast-.55);orator.p(hide-.3,'face','sad');boy.p(hide+.13,'tense','worry');
  orator.p(boast-.48,'pointUp','grin',.77,{a1:108,e1:22,head:-8});
  headTalk(c,orator,boast+.17,Math.max(1,praise-boast-.42),'smile');
  orator.p(T(23,'有声有色')-.46,'open',null,.66,{a2:-81});
  clap(c,man,praise);clap(c,woman,praise+.18);
  orator.p(T(23,'很得意')-.55,'cross','happy',.67,{head:-16,lean:-5});
  boy.p(praise+.41,'cross','grin',.87,{head:-8});boy.yes(praise+1.41);
});bg(23,'cicero');
words(24,25,'melencolia',[24,'key','羞耻心放错了地方。'],[25,'quote','该羞的不羞，'],[[25,'不该羞'],'call','不该羞的，却羞得要命。']);
scene(26,27,'letter',c=>{
  const {T,tl,on,off,actor,back,floor,note,spark,move}=c;floor(153,847);
  const p=actor(298,266,{face:'neutral',pose:'think'});
  const send=T(27,'动态'),wrong=T(27,'写错'),erase=T(27,'删掉'),rec=T(27,'视频'),like=T(27,'点赞');
  p.p(send-.89,'carry','smile',.73,{a1:61,e1:71,a2:41,e2:72,head:16});phoneIn(c,p,send-.88);
  const frame=on(screenG(back,687,252,225,276),send-.55,.62);
  const list=group(frame);[0,1,2].forEach(j=>path(list,'M605 '+(180+j*39)+' h'+(j===2?106:161),light,3));
  const mark=on(path(list,'M660 204 l18 25 m0 -25 l-18 25',red,5),wrong,.24);
  p.p(wrong-.15,'carry','wow',.44,{a1:54,e1:78,head:23,lean:12});p.sweat(tl,wrong+.06,1.17);
  off([mark,list],erase-.24,.4);p.to(tl,erase,.28,{a2:73,e2:49});p.to(tl,erase+.29,.38,{a2:48,e2:56});
  const fresh=on(group(frame),T(27,'重发')-.08,.45);[0,1,2].forEach(j=>path(fresh,'M605 '+(180+j*39)+' h'+(j===2?120:161),leaf,3));
  p.yes(erase+.86);p.p(rec-.83,'give','smile',.83,{a1:102,e1:27,a2:28,e2:63,head:-5});
  off(fresh,rec-.46);on(dot(frame,612,145,7,red),rec-.24);note(687,159,'录制中',rec-.12,PAPER,22);
  const t=T(27,'绘声绘色');p.say(t,Math.max(1,like-t-.47),'grin');p.to(tl,t,.66,{a2:118,e2:19});p.to(tl,t+1.43,.92,{a2:47,e2:71});
  note(687,223,'骗过老板',T(27,'骗过')-.29,red,26);note(687,268,'脚踏两条船',T(27,'脚踏')-.29,red,26);
  on(heartG(frame,619,336,20),like-.21);note(709,345,'几十万',like+.03,warm,31);
  spark(629,316,like+.18,21);p.p(T(27,'自豪')-.59,'stand','happy',.71,{a1:77,e1:52,a2:-29,e2:96,head:-11});
});bg(27,'narcissus');
scene(28,29,'tavern',c=>{
  const {T,tl,child,actor,floor,off,say}=c;floor();
  const a=seated(c,249,1,251,{face:'worry'}),b=seated(c,716,-1,247,{face:'neutral'}),q=child(875,153,{f:-1,face:'look'});
  table(c,326,641,319);
  const speak=T(28,'讲自己'),stutter=T(28,'结结巴巴'),bored=T(28,'不耐烦'),other=T(28,'另一个人'),boast=T(28,'占了'),laugh=T(28,'笑成一团');
  a.p(speak-.54,'sit','neutral',.54,{a1:66,e1:31});a.say(speak,.72,'worry');a.say(stutter,.41,'sad');a.say(stutter+.81,.36,'worry');
  const pauses=say(314,147,200,276,231,'我……今天……',stutter-.35,sky);
  b.p(bored-.71,'sit','tired',.74,{lean:-12,head:-5,a1:18,e1:128});b.face(tl,bored+.13,'yawn');off(pauses,other-.36);
  b.p(other-.4,'sit','grin',.67,{a1:72,e1:24,head:-6,lean:11});
  headTalk(c,b,other+.14,Math.max(1,laugh-other-.41),'laugh');
  b.to(tl,boast,.7,{a1:87,e1:38,a2:46,e2:74});a.p(boast+.65,'sit','look',.86,{lean:12,head:-9});
  a.face(tl,laugh-.27,'laugh');[a,b].forEach((p,j)=>p.shakeBody(tl,laugh+j*.18,1.64,.76,3.1));haha(tl,c.svg,474,183,laugh-.16,1.25);
  q.p(T(29)-.41,'think','look',.51,{head:-16});q.w(T(29)+.11,805,1.11);
  clap(c,a,T(29,'鼓掌')-.38,3,'sit');q.p(T(29,'鼓掌')-.23,'carry','smile',.45);
});bg(29,'augchild');
scene(30,31,'bedroom',c=>{
  const {T,tl,floor,child,actor,on,back,say,off}=c;floor();
  const kid=child(460,174,{f:-1,face:'look'}),adult=actor(713,247,{f:-1,dress:true,face:'smile'});
  const tv=on(screenG(back,224,285,192,142),.15),presenter=child(222,111,{y:345,face:'talk',appear:.15});
  path(tv,'M199 356 l-14 23 m64 -23 l14 23',wood,3);
  const mimic=T(30,'学着'),bad=T(30,'脏话'),laugh=T(30,'哈哈'),memory=T(31,'记住');
  presenter.p(.51,'point','neutral');presenter.say(mimic-.81,1.12,'grin');kid.p(mimic-.23,'point','look');
  kid.turn(tl,bad-.61,1,.38);kid.say(bad-.17,.65,'neutral');const dots=say(501,165,127,492,249,'……',bad-.32,muted);
  adult.p(laugh-.29,'stand','laugh',.41,{lean:-12,a1:37,e1:97});adult.shakeBody(tl,laugh,1.49,.88);haha(tl,c.svg,790,167,laugh,1.42);
  off([tv,presenter.outer,dots],memory-.77,.66);
  kid.p(memory-.31,'think','smile');kid.yes(memory+.42,2);say(312,155,298,445,237,'说这个，大人会笑。',T(31,'说这个')-.3,warm,'think');
});
verse(32,32,'paulprison','腓立比书 3:19 · 节选','他们以自己的羞辱为荣耀，','专以地上的事为念。');

// 第二句。口音和身段都是一点一点学会的。
reading(33,2,'vanitas');
scene(34,34,'v_child',c=>{
  const {T,tl,actor,child,back,on,sun,note}=c;
  const p=actor(321,205,{pose:'cross',face:'grin'}),q=child(148,158,{face:'look'});
  const drop=T(34,'掉进'),away=T(34,'离开');
  sun(124,134,139,.03);ground(back,44,555,Y-87);
  p.set(tl,.001,{y:Y-87});q.set(tl,.001,{y:Y-87});
  ground(back,562,954,Y);on(path(back,'M548 333 q11 77 42 87',wood,2.8),.2);
  p.w(.14,525,Math.max(1.1,drop-1.11));p.p(.37,'cross','grin',.69,{aw:.05,head:-9});
  q.w(.72,411,Math.max(1.12,drop-.92));q.p(T(34,'榜样')-.1,'cross','grin',.48,{aw:.16});
  p.fade(tl,drop-.54,0,.36);q.p(drop-.77,'open','wow',.47);
  q.to(tl,drop-.57,.78,{x:605,lean:10});q.to(tl,drop-.28,.47,{y:Y},'power2.in');
  q.p(drop+.08,'squat','worry',.42);q.p(away+.3,'hugKnees','sad',.95);
  note(737,279,'虚浮',T(34,'虚浮')-.21,muted,36);
});
scene(35,37,'portrait',c=>{
  const {T,tl,floor,actor,note,say,off}=c;floor();
  const p=actor(293,254,{beard:true,face:'neutral'});
  const who=note(626,202,'责任在谁？',T(35,'推卸')-.6,warm,38);
  p.p(T(35,'推卸')-.56,'point','worry');p.p(T(35,'责任')-.32,'think','sad');
  const a=T(36,'我堕入'),b=T(36,'离开了你'),own=T(36,'是他自己');
  off(who,a-.86,.44);p.p(a-.53,'stand','sad',.62,{a1:13,e1:155,head:7});
  p.say(a-.18,.79,'sad');note(652,183,'“我堕入”',a-.31,warm,37);
  p.say(b-.14,1.09,'sad');note(652,247,'“离开了你”',b-.27,light,36);
  p.p(own-.52,'bow','sad',.87);c.pulse(p,own+.18);
  p.p(T(37)-.34,'relax','neutral',.85);p.p(T(37,'环境')-.42,'shrug','neutral');
  p.yes(T(37,'结果')+.09);note(652,333,'他自己离开了。',T(37,'结果')-.25,muted,30);
});bg(36,'philosopher');bg(37,'study');
scene(38,40,'schoolmistress',c=>{
  const {T,tl,actor,child,floor,back,on,move,off}=c;floor();
  const a=actor(259,234,{face:'neutral'}),b=actor(754,228,{face:'smile',f:-1,dress:true}),q=child(488,162,{f:-1,face:'look'});
  // 相同的长短音，先从左、右两边传来，最后才从孩子的嘴边发出。
  function cadence(x,y,t,f,color){
    const g=group(back,x,y);[16,29,39].forEach((h,j)=>{
      const arc=on(path(g,'M'+f*j*14+' '+(-h/2)+'q'+f*h*.46+' '+h/2+' 0 '+h,color,2.7),t+j*.14,.19);
      move(arc,t+j*.14,.68,{x:19*f});off(arc,t+.45+j*.14,.49);
    });
  }
  const home=T(38,'哪里长大'),voice=T(38,'哪里的话'),hear=T(39,'天天听'),learn=T(39,'学会');
  a.p(.36,'give','smile');headTalk(c,a,home-.4,1.37);cadence(317,211,home-.38,1,warm);q.yes(home+.31);
  b.p(voice-.26,'point','happy',.74,{a1:64});headTalk(c,b,voice+.05,1.2);cadence(708,220,voice,-1,warm);
  q.turn(tl,voice-.23,1);q.p(T(39)-.18,'think','look',.68,{head:-12});
  a.p(hear-.45,'stand','neutral',.67,{a1:46,e1:63});q.turn(tl,hear-.13,-1);
  headTalk(c,a,hear,.97);cadence(320,211,hear,1,warm);
  q.turn(tl,hear+1.31,1);headTalk(c,b,hear+1.26,1.05);cadence(698,221,hear+1.26,-1,warm);
  q.p(learn-.34,'give','smile',.52,{head:-9});q.say(learn,1.06,'smile');cadence(541,267,learn,1,warm);
  b.yes(learn+.71);a.p(T(40)-.17,'pointUp','happy');b.p(T(40)+.27,'pointUp','happy');
  q.p(T(40,'学成')-.51,'pointUp','happy');q.hop(tl,T(40,'学成')+.18,8);
});bg(39,'g_school');bg(40,'augchild');
verse(41,41,'bible','哥林多前书 15:33','你们不要自欺：','滥交是败坏善行。');
scene(42,42,'sunbeams',c=>{
  const {T,actor,child,floor,sun}=c;floor();
  const a=actor(494,239,{face:'look',beard:true}),q=child(259,172,{face:'look'});
  a.w(.17,629,2.03);q.w(.91,413,1.86);
  const look=T(42,'效法我'),above=T(42,'基督');
  a.p(look-.24,'pray','smile',.86,{head:-8});q.p(look+.25,'pray','smile',.94,{head:-10});
  sun(806,124,149,above-.68);a.p(above-.51,'reachUp','content',.91);q.p(above-.06,'reachUp','happy',.92);
});together(42,'哥林多前书 11:1','你们该效法我，像我效法基督一样。');
scene(43,44,'g_school',c=>{
  const {T,tl,actor,child,floor}=c;floor();
  const dad=actor(409,257,{face:'neutral'}),q=child(637,173,{f:-1,face:'look'});
  dad.p(.33,'point','neutral',.81,{a1:65,head:9});headTalk(c,dad,T(43,'每一个人'),1.7);
  q.p(T(43,'孩子')-.68,'think','look',.78,{head:-16});
  q.turn(tl,T(44,'听')-.53,1);q.turn(tl,T(44,'会看')-.33,-1);q.to(tl,T(44,'会看'),.63,{lean:9,head:-19});
  ['笑','羞','得意'].forEach((token,j)=>{
    const t=T(44,token),pose=['open','face','cross'][j],mood=['laugh','worry','grin'][j];
    dad.p(t-.43,pose,mood,.48);q.p(t-.06,pose,mood,.51);
    if(!j)dad.shakeBody(tl,t,.86,.68);
    if(j===1){cheeks(c,dad,t,t+.85);q.blush(tl,t+.28,.35);c.off(q._bl,t+1,.27)}
  });
});bg(44,'augchild');

// 第三句。留出“等”的那一拍。两人的距离由孩子自己走完。
reading(45,3,'david');
words(46,47,'sunbeams',[46,'line','看得清清楚楚，'],[[46,'可是'],'key','却没有说话。'],[47,'label','诗篇中的忍耐']);
verse(48,48,'david','诗篇 103:8','耶和华有怜悯，有恩典，','不轻易发怒，且有丰盛的慈爱。');
verse(49,49,'hands','诗篇 86:15','主啊，你是有怜悯有恩典的神，','不轻易发怒，','并有丰盛的慈爱和诚实。');
words(50,50,'dawn',[50,'label','神的沉默'],[[50,'不知道'],'line','祂知道，祂在乎。'],[[50,'忍耐'],'key','祂在忍耐。']);
scene(51,52,'mother',c=>{
  const {T,tl,child,floor,back,on}=c;floor();
  const father=seated(c,276,1,272,{beard:true,face:'neutral',c:warm});
  const son=child(742,170,{f:-1,face:'worry'}),lie=T(51,'说了谎'),wait=T(52,'在等'),come=T(52,'自己');
  father.p(.38,'sit','look',.69,{lean:9});son.p(lie-.55,'tense','worry');son.say(lie-.26,.64,'worry');
  son.sweat(tl,lie+.03);son.to(tl,lie+.31,.81,{head:23,lean:6});
  father.p(T(51,'没有')-.33,'sit','neutral',.72,{a1:83,e1:43,head:4});
  father.p(T(51,'揭穿')-.25,'sit','smile',.73,{a1:28,e1:48,a2:22,e2:56});
  const clock=clockG(back,477,127,41);on(clock.g,wait-.59,.64,.91);c.move(clock.hand,wait-.48,c.end-wait+.32,{rotation:87,svgOrigin:clock.o});
  son.p(wait+.02,'relax','sad',.58,{head:17,lean:7});
  son.w(wait+.35,433,Math.max(1.35,come-wait+.33),{stride:38});
  father.p(come-.4,'sit','smile',.64,{a1:62,e1:26,lean:15,head:-3});son.say(come+.1,.81,'neutral');father.yes(come+.55);
});
scene(53,54,'sea',c=>{
  const {T,tl,back,actor,floor,on,note,off,sun,move}=c;floor(425,971);
  const city=on(FIG20H.wallsG(back,827,Y,212,119),T(54)-.12,.76);
  const q=actor(542,204,{beard:true,face:'neutral'});const name=note(537,127,'约拿',T(53,'约拿')-.32,warm,36);
  q.p(.64,'think','look',.81,{head:-11});sun(766,97,126,T(54)-.49);
  const n=T(54,'尼尼微'),ship=T(54,'坐船'),flee=T(54,'反方向');off(name,n-.67);
  q.p(n-.61,'point','look');note(824,241,'尼尼微',n-.35,warm,27);
  q.p(T(54,'警告')-.44,'cross','frown');q.turn(tl,ship-.99,-1,.49);
  crossing(c,64,393,387);
  const boat=on(shipG(back,303,391,1.63,1),ship-.62,.47);
  q.w(ship-.73,410,1.21);q.fade(tl,ship+.01,0,.48);
  move(boat,flee-.52,Math.max(.66,c.end-flee+.47),{x:-137,y:2,rotation:-5,svgOrigin:'303 390'});
  move(city,flee,.94,{opacity:.6});
});bg(54,'ninth');
scene(55,55,'babel',c=>{
  const {T,tl,back,actor,on,sun}=c;c.floor();on(FIG20H.wallsG(back,619,Y,469,224),.13,.82,.67);
  const q=actor(148,217,{beard:true}),people=[500,650,793].map((x,j)=>actor(x,178-8*j,{f:-1,dress:j===1,face:'look'}));
  q.w(.04,321,1.48);q.p(T(55,'去了')-.4,'pointUp','neutral');headTalk(c,q,T(55,'去了'),1.5,'neutral');
  people.forEach((p,j)=>p.p(T(55,'悔改')-.57+.15*j,'kneelPray','sad',.98));
  sun(566,102,161,T(55,'没有')-.61,.97);q.p(T(55,'降灾')-.33,'cross','frown');
});
verse(56,57,'sea','约拿书 4:2 · 节选','我知道你是有恩典、有怜悯的神，','不轻易发怒，有丰盛的慈爱，','并且后悔不降所说的灾。');bg(57,'david');
verse(58,58,'paulprison','彼得后书 3:9','主所应许的尚未成就，有人以为他是耽延，','其实不是耽延，乃是宽容你们，','不愿有一人沉沦，乃愿人人都悔改。');
verse(59,59,'bible','罗马书 2:4','还是你藐视他丰富的恩慈、宽容、忍耐，','不晓得他的恩慈是领你悔改呢？');
words(60,60,'philosopher',[60,'label','要小心'],[[60,'神不说话'],'line','神不说话，'],[[60,'不等于'],'warm','不等于神同意。']);
verse(61,61,'david','诗篇 50:21','你行了这些事，我还闭口不言，','你想我恰和你一样。','其实我要责备你，将这些事摆在你眼前。');

// 第四句。米兰花园的书和声音。
reading(62,4,'monk');
words(63,64,'sunset',[63,'line','神会一直沉默吗？'],[64,'key','不会。']);
scene(65,65,'portrait',c=>{
  const {T,tl,actor,back,note,off,on,floor,pulse}=c;floor();
  const aug=actor(472,253,{face:'worry',beard:true}),restless=T(65,'不安'),tears=T(65,'眼泪'),pages=T(65,'读到'),friend=T(65,'遇到');
  aug.p(.51,'think','worry');const h=pulse(aug,restless-.44);aug.to(tl,restless-.43,.81,{head:20,lean:7});
  const m=actor(244,217,{dress:true,veil:true,face:'sad',pose:'kneelPray',appear:tears-.76,c:plum});
  m.tears(tl,tears-.06,1.49);aug.turn(tl,tears-.21,-1);m.p(tears+.32,'kneelUp','sad');
  off(h,pages-.62);const b=bookIn(c,aug,pages-.47,1.04);
  aug.p(pages-.53,'carry','look',.51,{...READ,head:16});
  const other=actor(714,238,{f:-1,face:'smile',appear:friend-.76});off(b,friend-.38);
  aug.turn(tl,friend-.51,1);aug.p(friend-.26,'stand','look');other.p(friend-.54,'give','smile');other.say(friend-.22,1.03);
});
scene(66,66,'conversion',c=>{
  const {T,tl,floor,actor,say,on,back,off}=c;floor(64,943);
  on(treeG(back,237,Y,281).g,.13,.92);on(path(back,'M695 420 v-162 h214 v162 M680 254 h243',wood,3),.18,.91,.74);
  const t=T(66,'痛哭'),voice=T(66,'听见'),again=T(66,'反复'),read=T(66,'拿起来');
  const p=actor(459,246,{f:1,beard:true,pose:'kneel',face:'sad'});
  const page=on(openBookG(back,568,396,.78),.15);p.p(t-.82,'kneel','cry',.74,{a1:37,e1:135,a2:39,e2:136,head:24,lean:23});
  p.tears(tl,t-.32,Math.max(1,voice-t+.15));p.shakeBody(tl,t-.22,Math.max(.85,voice-t),.62,3.06);
  p.p(voice-.32,'kneel','look',.64,{a1:19,e1:133,head:-13,lean:1});
  for(let j=0;j<3;j++){
    const s=on(path(back,'M747 155 q-35 30 0 60',sky,2.5),voice+.63*j,.24);
    c.move(s,voice+.63*j,1.12,{x:-105,scaleY:1.25,svgOrigin:'747 185'});off(s,voice+.63*j+.62);
  }
  p.yes(again);say(726,113,268,840,236,'拿起来，读。',read-.37,warm);
  p.p(read-.74,'kneel','look',.7,{lean:46,head:19,a1:24,e1:16,a2:28,e2:22});
  c.touch(p,1,read-.54,read+.59,()=>[544,387],.26);
  off(page,read+.07,.28);bookIn(c,p,read+.07,.84);p.p(read+.14,'kneel','content',.74,{a1:61,e1:56,a2:50,e2:65,head:17});
});
scene(67,68,'abbey',c=>{
  const {T,tl,actor,back,on,move,floor,off,note}=c;floor();
  const snow=T(68,'下大雪'),turn=T(68,'走不到'),small=T(68,'躲进'),isle=T(68,'礼拜堂');
  const name=note(289,111,'司布真',T(67,'司布真')-.29,warm,37);
  const p=actor(263,217,{hair:true,face:'smile',pose:'relax'});p.p(.7,'think','look');
  const church=churchG(back,725,Y,241,201);on(church.g,turn-.46,.75);
  const layer=group(back);off(name,snow-.58,.42);
  p.w(T(68)+.21,429,Math.max(1.56,turn-T(68)-.24));p.p(snow-.58,'tense','worry',.67,{lean:8,aw:.39,head:9});
  const rnd=AH.rng(2518);
  for(let i=0;i<47;i++){
    const x=160+730*rnd(),y=43+265*rnd(),d=1.68+1.46*rnd();
    const f=on(dot(layer,x,y,1+2.16*rnd(),light),snow-.73+.71*rnd(),.47,.65);
    move(f,snow-.49,d,{x:-70-60*rnd(),y:102+42*rnd(),repeat:Math.ceil((c.end-snow)/d),yoyo:true},'sine.inOut');
  }
  p.p(turn-.3,'stand','tired',.63,{a1:79,e1:91,lean:12,head:-3});
  p.p(small-.38,'tense','look',.54,{lean:11,head:5});p.w(small-.11,719,Math.max(1.36,isle-small+.52),{stride:62});
  p.fade(tl,isle+.04,0,.68);off(layer,isle-.14,.92);
});bg(68,'snowstorm');
scene(69,69,'abbey',c=>{
  const {T,tl,actor,on,floor,back}=c;floor();
  const p=actor(210,242,{face:'neutral'}),s=seated(c,759,-1,218,{face:'sad',hair:true,extra:{head:16,lean:9}});
  const up=T(69,'站上去'),poor=T(69,'不太好'),read=T(69,'反复'),look=T(69,'仰望');
  on(podiumG(back,370,538,310,Y),.04);p.w(T(69,'普通')-.29,413,Math.max(1.32,up-T(69,'普通')+.52));
  p.p(up+.14,'carry','worry',.67,{...READ,head:15});bookIn(c,p,up+.06,1.09);
  p.say(poor-.47,.58,'worry');p.sweat(tl,poor+.12);s.yes(poor+.12);
  p.say(read-.21,Math.max(.8,look-read+.25),'smile');p.to(tl,look-.48,.77,{a2:128,e2:9,head:-14});
  s.p(look-.33,'sit','look',.81,{head:-9,lean:7});c.sun(724,130,119,look-.44);
});together(69,'以赛亚书 45:22 · 节选','地极的人都当仰望我，就必得救。');
scene(70,72,'abbey',c=>{
  const {T,tl,actor,back,floor,say,off,on,sun}=c;floor();
  const p=actor(413,242,{face:'neutral',pose:'carry',extra:{...READ,head:14}}),s=seated(c,759,-1,218,{face:'sad',hair:true,extra:{head:16,lean:9}});
  on(podiumG(back,370,538,310,Y),.01);bookIn(c,p,.04,1.09);
  const point=T(70,'指着'),speak=T(70,'年轻人'),hurt=T(70,'痛苦'),up=T(71,'仰望'),trust=T(71,'信了');
  p.to(tl,point-.35,.76,{a2:76,e2:1,head:4,lean:9});s.to(tl,point+.45,.64,{head:9});
  const quote=say(521,98,232,462,203,'年轻人……',speak-.36);p.say(speak-.14,Math.max(.62,hurt-speak+.35),'neutral');
  s.p(hurt-.38,'sit','worry',.69,{head:23,lean:15,a1:19,e1:133});off(quote,up-.56,.39);
  p.to(tl,up-.42,.63,{a2:135,e2:7,head:-16});p.say(up,.64,'smile');say(521,98,212,462,205,'仰望吧！',up-.17,warm);
  sun(787,135,153,up+.15,1.47,.69);
  s.p(up+.31,'sit','look',.97,{head:-21,lean:0,a1:26,e1:85});s.p(trust-.32,'sit','content',.88,{head:-12,a1:29,e1:114,a2:24,e2:112});
  c.pulse(s,trust);p.to(tl,T(72)-.15,.91,{...READ,head:8});s.yes(T(72,'沉默')+.33,1,6);
  p.yes(T(72,'开口')-.46,1,6);
});bg(71,'sunbeams');bg(72,'snowstorm');
verse(73,73,'bible','希伯来书 1:1–2 · 节选','神既在古时藉着众先知','多次多方地晓谕列祖，','就在这末世藉着他儿子晓谕我们。');

// 第五句。书桌上停下来的笔，转到“现在”的祷告。
reading(74,5,'dawn');
scene(75,77,'study',c=>{
  const {T,tl,back,floor,on,off,note}=c;floor(123,896);
  const p=seated(c,334,1,287,{beard:true,face:'neutral',extra:{a1:52,e1:17,head:22,lean:9}});
  const top=Y-p.SH-41;desk(back,408,703,top,Y);on(openBookG(back,464,top-18,1.04),.01);
  const pen=path(p.root,'M0 0 l21 -41 q8 -15 17 -11 q-1 17 -20 24',warm,2.2,'rgba(255,229,158,.22)');
  p.hold(pen,1,0,0);torch(c,628,top-17,.11);
  const now=T(75,'写'),age=T(75,'四十多岁'),long=T(76,'追求'),ps=T(77,'诗篇');
  const heading=note(550,136,'写《忏悔录》时',now-.44,warm,29);
  p.waveHand(tl,.24,Math.max(1,age-.34),.23,2.4);p.yes(now+.1);
  const years=note(550,190,'四十多岁',age-.45,light,35);
  p.p(age+.21,'sit','look',.85,{head:-6,a1:54,e1:66});
  off([heading,years,pen],T(76)-.4,.59);c.sun(720,145,174,T(76)-.21,1.44,.64);
  p.p(long-.63,'sit','content',.86,{a1:40,e1:98,a2:38,e2:102,head:-16});
  c.pulse(p,long-.16);p.yes(T(76,'甘甜')-.11,1,7);
  p.p(ps-.88,'sit','smile',.73,{a1:62,e1:11,a2:46,e2:36,head:19,lean:14});
  c.touch(p,1,ps-.42,c.end+.1,()=>[433,top-24]);
});bg(76,'sunbeams');bg(77,'david');
verse(78,79,'bible','诗篇 27:8','你说，你们当寻求我的面。','那时我心向你说，','耶和华啊，你的面我正要寻求。');
words(80,81,'dawn',[80,'label','诗篇 27:8'],[[80,'神说'],'quote','“你们当寻求我的面。”'],
  [[80,'心才回答'],'answer','“你的面我正要寻求。”'],[[81,'先呼唤'],'note','神先呼唤，人心回应。']);
verse(82,82,'sunbeams','约翰福音 6:44 · 节选','若不是差我来的父吸引人，','就没有能到我这里来的。');
words(83,83,'dawn',[83,'big','容光'],[[83,'神的面'],'line','神的面，神的同在。']);
scene(84,84,'hands',c=>{
  const {T,actor,child,floor,sun,pulse}=c;floor();
  const elder=actor(295,260,{beard:true,face:'neutral'}),mom=actor(612,227,{f:-1,dress:true,veil:true}),kid=child(752,155,{f:-1,face:'look'});
  const bless=T(84,'祝福'),shine=T(84,'光照');
  elder.p(bless-.6,'stand','smile',.95,{a1:106,e1:6,a2:91,e2:8,head:-10});
  elder.say(bless+.35,Math.max(1,c.end-bless-.67),'content');
  mom.p(bless+.13,'pray','content',.92);kid.p(bless+.43,'pray','content');
  sun(658,112,201,shine-.83,1.36,.72);
  mom.to(c.tl,shine-.42,.67,{head:-13});kid.p(shine-.34,'reachUp','happy',.81);pulse(kid,shine+.39,13);
});together(84,'民数记 6:25','愿耶和华使他的脸光照你，赐恩给你。');
scene(85,86,'cradle',c=>{
  const {T,tl,on,back,actor}=c;c.floor(124,881);
  const q=baby(c.svg,{x:385,y:320,r:34,rot:7,face:'look'});
  path(back,'M308 330 Q444 452 583 330 Q543 409 447 399 Q349 397 308 330 M449 400 v20',wood,4,'rgba(145,103,63,.19)');
  q.to(tl,.24,.71,{head:-16,rot:-4});q.to(tl,1,.89,{head:15,rot:4});
  const cry=T(86,'哭'),search=T(86,'四处'),look=T(86,'看见'),rest=T(86,'安静');
  q.face(tl,cry-.31,'cry');q.flail(tl,cry-.21,Math.max(.9,look-cry));q.tears(tl,cry,Math.max(1,look-cry-.24));
  q.face(tl,search-.24,'look');q.to(tl,search-.15,.43,{head:-21});q.to(tl,search+.31,.55,{head:16});
  const m=actor(775,271,{f:-1,face:'look',veil:true,dress:true,appear:look-1.63});
  m.w(look-1.41,531,1.33);m.p(look-.42,'stand','smile',.88,{lean:37,head:24,a1:21,e1:32,a2:13,e2:34,hy:12});
  q.to(tl,look-.14,.61,{head:7,rot:2});q.face(tl,look+.04,'smile');q.face(tl,rest-.14,'content');
  c.touch(m,1,look+.16,c.end+.36,()=>[407,309],.45);hearts(tl,c.svg,410,227,rest-.42,2,{s:12,rise:54});
});bg(86,'cassatt');
scene(87,88,'station',c=>{
  const {T,tl,actor,floor,on,off,back,move,child}=c;floor();
  const travel=T(87,'挤火车'),stand=T(87,'站一路'),home=T(87,'看一眼'),eat=T(87,'吃一顿');
  const train=group(back);
  path(train,'M109 406 V132 Q109 102 136 102 H831 Q872 102 872 132 V406 Z M109 138 H872',sky,3,'rgba(34,46,60,.54)');
  for(let i=0;i<6;i++){
    const x=146+i*119;mk('rect',{x,y:175,width:95,height:94,rx:8,stroke:sky,fill:'rgba(16,21,31,.45)','stroke-width':2.3},train);
    path(train,'M'+(x+49)+' 138 v26 l-11 15 h22 l-11 -15',muted,2.6);
  }
  const p=actor(181,221,{hair:true,face:'look'});
  const riders=[441,545,652,771].map((x,j)=>actor(x,216-6*(j%3),{f:j%2?1:-1,c:j%2?plum:sky,face:'neutral',pose:'stand',extra:{a1:154,e1:14},appear:travel-.79+j*.12}));
  p.w(travel-.72,335,1.72);p.p(stand-.49,'stand','tired',.76,{a1:151,e1:17,head:12,lean:3});
  [p,...riders].forEach((person,j)=>{person.to(tl,stand+.06*j,.61,{lean:5});person.to(tl,stand+.66+.06*j,.63,{lean:-3})});
  off([train,...riders.map(r=>r.outer)],home-.87,.79);
  const mother=actor(594,222,{f:-1,dress:true,face:'happy',veil:true,appear:home-.46}),dad=actor(755,238,{f:-1,beard:true,face:'smile',appear:home-.32});
  p.p(home-.61,'open','happy',.69);mother.p(home+.04,'give','smile');dad.p(home+.08,'wave','happy');dad.waveHand(tl,home+.59,1.05,.64);
  const food=group(back);desk(food,401,525,329,Y);[428,484].forEach(x=>path(food,'M'+(x-21)+' 317 q21 -13 42 0 l-9 11 h-24 Z',warm,2.5,ink));
  on(food,eat-.72,.52);p.p(eat-.37,'bow','content',.58);mother.yes(eat,1);dad.yes(eat+.28,1);
  c.pulse(p,T(88)-.16);p.p(T(88)+.32,'pray','smile',.83,{head:-7});c.sun(461,147,148,T(88,'神的面')-.45);
});bg(88,'grace');
scene(89,90,'ninth',c=>{
  const {T,tl,actor,sun,back,on,off,move}=c;
  const person=actor(477,233,{f:-1,y:348,face:'neutral'}),glow=sun(246,107,183,.03);
  const dark=T(89,'暗影'),away=T(89,'远离'),pit=T(90,'深渊'),save=T(90,'救了');
  const shade=on(path(back,'M340 453 Q460 272 911 212 L883 458 Z','#686271',1.4,'rgba(14,17,30,.71)'),dark-.44,.74);
  person.turn(tl,dark-.21,1,.56);person.w(away-.36,650,1.54);person.p(away+.5,'tense','worry',.74,{lean:8,head:11});
  person.to(tl,T(90)-.33,1.06,{y:433,hy:31,head:19});c.move(glow,away-.23,.79,{opacity:.4});
  const waves=crossing(c,251,404,635);
  person.turn(tl,pit-.53,-1,.42);person.p(pit-.18,'reachUp','look',.56);
  const shaft=on(path(back,'M220 111 L321 81 L774 439 L511 439 Z','none',0,'rgba(255,222,153,.23)'),save-.86,.73);
  move(glow,save-.73,.74,{opacity:1});off([shade,waves],save-.45,.86);
  person.to(tl,save-.61,1.07,{x:489,y:343,head:-19,hy:0});person.face(tl,save-.06,'content');
});bg(90,'sunbeams');

// 第六句。先量地上的距离，接着再问心在何处。
reading(91,6,'avenue');
scene(92,94,'fankuan',c=>{
  const {T,tl,actor,floor,note,on,off,sun,back}=c;floor();
  const p=actor(272,223,{face:'look'});p.p(.4,'think','neutral');
  const key=note(557,123,'这一章的钥匙',T(92,'钥匙')-.69,warm,33);
  const go=T(93,'离开神'),backTo=T(93,'回到'),measure=T(93,'距离'),every=T(94,'无所不在');
  off(key,go-.2);sun(172,145,125,.12);
  p.w(go-.22,590,Math.max(1.46,backTo-go+.16));p.w(backTo+.12,396,1.91);
  const line=group(back);path(line,'M207 458 H814',warm,2);
  for(let j=0;j<=20;j++)path(line,'M'+(207+j*30.35)+' 458 v'+(j%5?-7:-16),warm,2);
  on(line,measure-.73,.67);p.p(measure-.51,'point','worry',.68,{a1:34,head:24,lean:18});
  const why=note(630,171,'为什么？',T(94)-.17,PAPER,33);
  off([line,why],every-.76,.51);p.p(every-.61,'open','content',.81);
  [419,718,895].forEach((x,j)=>sun(x,148-j*21,152,every-.73+j*.21,1,.37));
});bg(93,'avenue');bg(94,'dawn');
verse(95,97,'empyrean','诗篇 139:7–8','我往哪里去躲避你的灵？','我往哪里逃、躲避你的面？','我若升到天上，你在那里；','我若在阴间下榻，你也在那里。');bg(97,'starry');
words(98,99,'wanderer',[98,'line','离开神，是怎么离开的？'],[99,'key','是心离开的。']);

// 巧思一。风筝线的下端跟随胸口，另一端牵住心的尖端。
// 画面里饭桌和椅子始终不动。每颗心的飞行方向、迟起时间和线的下垂弧度各不相同。
scene(100,101,'grace',c=>{
  const {T,tl,back,floor,follow,on,move,svg}=c;floor(126,871);
  const togetherAt=T(100,'围着'),phone=T(100,'手机'),close=T(101,'很近'),apart=T(101,'心却');
  const people=[seated(c,324,1,229,{face:'smile'}),seated(c,466,1,208,{hair:true,face:'look',kind:'child'}),seated(c,682,-1,232,{dress:true,face:'smile'})];
  table(c,383,612,334);
  people.forEach((p,j)=>{
    const start=phone-1.93+j*.36;
    p.yes(togetherAt+.17*j);p.p(start-.21,'sit','neutral',.73,{a1:58,e1:67,a2:54,e2:43,lean:9,head:23});
    phoneIn(c,p,start-.16);p.to(tl,start+.62,.46,{a2:47,e2:71});p.to(tl,start+1.11,.45,{a2:51,e2:56,head:25});
    const dx=[-222,30,216][j],dy=[-170,-231,-159][j],color=[warm,plum,sky][j];
    const startAt=apart-.44+j*.13,span=Math.max(1.21,c.end-startAt-.18);
    const line=on(path(back,'M0 0',color,1.68),startAt,.54,.88);
    const kite=on(heartG(svg,0,0,16,{c:color,fill:rgba(color,.56),w:2.4}),close-.52,.38);
    follow(kite,t=>{
      const [x,y]=p.chestAt(p.st),u=clamp((t-startAt)/span),v=ease(u),swing=Math.sin(u*5.23+j*1.41)*u;
      const xx=x+dx*v+10*swing,yy=y+dy*(.15*u+.85*Math.sin(u*1.57))+6*swing;
      const r=1+.66*Math.sin(u*1.57);
      line.setAttribute('d','M'+x+' '+y+' Q'+(x+.56*(xx-x)+18*swing)+' '+(y+.45*(yy-y)+v*51)+' '+xx+' '+(yy+11*r));
      return [xx,yy,15*swing+dx*.035*v,r];
    });
  });
});bg(101,'starry');
scene(102,102,'bedroom',c=>{
  const {T,tl,back,on,actor,off,floor,move}=c;floor(167,847);
  on(FIG16H.bedG(back,265,740,354,Y),.07);
  const a=actor(423,198,{f:-1,y:354,face:'sad',pose:'sit',beard:true}),b=actor(586,196,{y:354,face:'worry',pose:'sit',dress:true});
  const bed=T(102,'床上'),far=T(102,'隔得'),dream=T(102,'同床异梦');
  a.p(bed-.42,'sit','sad',.73,{lean:12,head:15,a1:13,e1:144});b.p(bed-.36,'sit','tired',.82,{lean:9,head:22});
  const left=on(bubble(c.svg,251,98,192,105,381,184,{kind:'think',c:muted}),far-.66);
  const right=on(bubble(c.svg,767,98,192,105,627,184,{kind:'think',c:sky}),far-.24);
  on(shipG(left,251,129,.82,0),far-.43);on(homeG(right,767,129,.81),far-.23);
  c.note(508,119,'同床异梦',dream-.47,warm,34);
});
verse(103,103,'hands','以赛亚书 29:13 · 节选','这百姓亲近我，用嘴唇尊敬我，','心却远离我。');
scene(104,104,'sierra',c=>{
  const {T,actor,tl,back,on,off,sun,floor,note}=c;floor();
  const p=actor(233,227,{face:'neutral'});p.w(.21,381,1.36);p.p(T(104,'跑')-.42,'stand','look');
  const city=on(FIG20H.wallsG(back,639,Y,206,142),T(104,'耶路撒冷')-.64);
  const mountain=on(path(back,'M674 420 L813 127 L909 420 Z M775 207 l35 14 l21 -13',sky,3,'rgba(106,130,162,.17)'),T(104,'爬')-.27,.64);
  p.p(T(104,'耶路撒冷')-.39,'point','look');p.p(T(104,'圣山')-.7,'pointUp','look',.55,{head:-17});
  p.p(T(104,'圣山')-.05,'pray','content',.73);sun(393,145,129,T(104,'圣山')-.53);
});
verse(105,105,'sunbeams','约翰福音 4:23 · 节选','时候将到，如今就是了，','那真正拜父的，','要用心灵和诚实拜他。');

// 第七句。父亲在左，远方在右。这个方向一直保持到下段回家。
reading(106,7,'sea');
scene(107,109,'prodigal',c=>{
  const {T,tl,floor,actor,note,off,say}=c;floor();
  const ref=note(493,98,'路加福音 · 第十五章',T(107,'路加福音')-.57,warm,34);
  beside(c,179,Y,1.62);
  const dad=actor(360,264,{beard:true,c:warm,face:'smile'}),
    big=actor(777,231,{f:-1,face:'neutral',appear:T(108)-.24,c:sky}),
    boy=actor(650,209,{hair:true,f:-1,face:'smile',appear:T(108)+.03});
  dad.p(.58,'think','look');dad.p(T(108)-.28,'open','smile');big.yes(T(108,'儿子')+.12);
  const call=T(109,'跟父亲'),ask=T(109,'把我');big.p(call-.46,'cross','look');off(ref,call-.46,.58);
  boy.w(T(109)-.18,522,1.35);dad.p(call-.45,'relax','neutral',.65,{head:8});
  boy.p(ask-.55,'give','neutral',.72,{a1:55,e1:37});headTalk(c,boy,ask,Math.max(.89,c.end-ask-.55),'look');
  say(627,109,328,536,227,'把我应得的分给我吧。',ask-.31);dad.p(ask+.57,'think','worry',.84,{head:12});
});bg(108,'grace');bg(109,'money');
verse(110,111,'v_youth','路加福音 15:13','过了不多几日，','小儿子就把他一切所有的都收拾起来，','往远方去了。','在那里任意放荡，浪费赀财。');bg(111,'tavern');
scene(112,115,'geographer',c=>{
  const {T,tl,floor,actor,note,on,off,back,move}=c;floor();
  const boy=actor(496,209,{hair:true,face:'neutral',pose:'think'}),icons=group(back);
  const title=note(492,83,'怎样去的远方？',T(112,'怎么')-.55,warm,32);
  const horse=T(113,'骑马'),cart=T(113,'坐车'),boat=T(113,'坐船'),wing=T(113,'翅膀'),walk=T(114,'走路');
  off(title,horse-.39,.4);
  // 书中的四种设问都保留，每次只点出一个动词。
  const mount=on(group(icons,147,219),horse-.3,.51);
  path(mount,'M-52 -54 Q-67 -17 -76 -41 M-54 -50 q9 -12 25 -7 L-3 -54 L13 -83 l1 -16 12 11 29 18 -14 9 -13 -5 -8 39 -4 26 h9 M6 -29 l-12 24 7 4 M13 -29 q-33 7 -48 -1 l-15 27 h7 M-37 -28 l-29 19 7 4 M-54 -50 q-7 22 4 27',warm,3.6);
  dot(mount,29,-80,2.2,warm);
  const carriage=on(group(icons,352,195),cart-.32);path(carriage,'M-36 -8 v-36 q34 -31 72 0 v36 h14 M-53 -8 h106 M0 -54 v44',wood,3);
  [-29,29].forEach(dx=>oval(carriage,dx,4,15,15,warm,2.4));
  const sail=on(shipG(icons,639,214,1.17,0),boat-.3);
  const wings=on(group(icons,850,193),wing-.5);for(const dir of [-1,1]){
    const g=group(wings);g.setAttribute('transform','scale('+dir+' 1)');
    path(g,'M0 3 Q14 -50 63 -58 Q59 -39 45 -32 L57 -33 Q45 -13 28 -12 L42 -15 Q23 7 0 3',sky,3,'rgba(175,212,238,.14)');
  }
  move(wings,wing-.42,.65,{y:-11,yoyo:true,repeat:1});
  boy.turn(tl,horse-.57,-1);boy.p(horse-.39,'pointUp','look',.52,{a1:108,head:-12});
  boy.to(tl,cart-.13,.55,{a1:126,head:-21});boy.turn(tl,boat-.37,1,.49);boy.to(tl,wing-.27,.67,{a1:106,head:-10});
  boy.p(walk-.51,'stand','neutral');boy.w(walk-.12,682,1.91,{stride:47});off(icons,T(115)-.47,.86);
  boy.p(T(115),'shrug','neutral',.8);note(339,256,'这些都不要紧。',T(115,'这些')-.43,warm,36);
});bg(113,'v_youth');bg(114,'avenue');
scene(116,117,'money',c=>{
  const {T,tl,actor,floor,back,move,off,note}=c;floor();
  const father=actor(395,265,{beard:true,c:warm,face:'neutral',pose:'carry'}),boy=actor(579,216,{f:-1,hair:true,face:'smile'});
  const h=beside(c,187,Y,1.74),bag=carry(c,father,.21);
  const leave=T(116,'离开父亲'),door=T(116,'出门'),ask=T(116,'要家产'),truth=T(117,'心');
  boy.p(leave-.55,'think','look');father.yes(leave+.19);
  boy.p(door-.49,'point','neutral',.69,{a1:62});boy.p(door+.82,'stand','neutral');
  boy.say(ask-.59,1.11,'look');const purse=handOver(c,father,boy,ask+.32,bag);
  const heart=c.pulse(boy,ask-.23,18);off(heart,truth-.33,.55);
  boy.turn(tl,truth-.48,1,.64);boy.p(truth-.17,'carry','neutral',.54,{head:-8});
  move([father.outer,h],truth-.19,1.09,{opacity:.51});
  note(517,103,'他的心已经走了。',truth-.42,warm,34);
});bg(117,'prodigal');
scene(118,118,'bedroom',c=>{
  const {T,tl,floor,actor,on,back,off,move}=c;floor();
  const close=T(118,'房门'),set=T(118,'耳机'),away=T(118,'很远');
  const mom=seated(c,184,1,225,{dress:true,face:'smile'}),dad=seated(c,465,-1,238,{beard:true,face:'smile'});
  table(c,247,395,333);
  const kid=actor(592,193,{hair:true,face:'neutral',f:-1});
  mom.p(.57,'sit','smile',.75,{a1:75,e1:21,head:-4});dad.yes(T(118,'父母'));
  kid.p(T(118,'吃饭')-.2,'relax','tired');kid.w(close-1.17,820,1.67,{stride:57});
  const frame=on(path(back,'M623 420 V143 H735 V420 M678 105 V457',wood,3),close-.6,.63);
  const door=on(path(back,'M623 153 h105 v267 h-105 Z',wood,3,'#312623'),close-.47,.52);
  gsap.set(door,{scaleX:.08,svgOrigin:'623 300'});move(door,close-.12,.45,{scaleX:1},'power2.out');
  on(dot(back,706,304,5,warm),close+.13);
  kid.p(set-.51,'stand','neutral',.54,{a1:61,e1:118,a2:-50,e2:-115,head:2});
  const phones=on(group(kid.headG),set-.29,.4);path(phones,'M-24 0 C-24 -38 24 -38 24 0',sky,3);
  [-1,1].forEach(k=>oval(phones,k*22,2,5.5,10,sky,2.1,ink));
  kid.p(set+.29,'relax','content',.65,{head:9});kid.yes(set+1.14,2,6);
  move([mom.outer,dad.outer],away-.85,1.03,{opacity:.37});c.pulse(kid,away-.69,15);
});
scene(119,119,'station',c=>{
  const {T,tl,floor,actor,on,note,back}=c;floor(186,489);floor(641,953);
  const p=actor(321,226,{face:'tired',hair:true}),q=actor(769,191,{f:-1,beard:true,c:warm,face:'smile'});
  const far=T(119,'千里之外'),near=T(119,'心却');
  const phone=phoneIn(c,p,far+.12),other=phoneIn(c,q,near-.65);
  p.p(far-.46,'carry','look',.71,{a1:44,e1:87,head:17});q.p(near-.74,'think','neutral',.66,{head:2,a1:39,e1:134});
  p.p(near-.49,'think','happy',.71,{head:-4,a1:38,e1:138});p.say(near+.09,.81,'smile');q.yes(near+.36);
  const g=on(path(back,'M357 193 Q546 48 733 230',warm,2),near-.73,.78,.76);
  beside(c,909,Y,1.03);hearts(tl,c.svg,540,139,near-.41,2,{s:14,rise:48});
});
scene(120,122,'g_leaving',c=>{
  const {T,tl,floor,actor,back,on,move,off,note,sun}=c;floor(38,340);crossing(c,293,383,650);
  const mom=actor(154,220,{dress:true,veil:true,face:'neutral',c:plum}),aug=actor(287,210,{f:-1,beard:true,face:'neutral'});
  const go=T(120,'搭船'),lie=T(121,'骗了'),night=T(121,'半夜里'),leave=T(121,'迦太基'),rome=T(121,'罗马');
  const ship=on(shipG(back,409,381,2.05,1),go-.36,.87);
  aug.p(.48,'think','neutral');mom.yes(go+.29);
  aug.p(lie-.57,'give','smile');aug.say(lie-.14,.83,'neutral');mom.p(lie+.36,'pray','smile');
  on(path(back,'M677 66 q-20 57 42 59 q-62 44 -74 -12 q-2 -34 32 -47',muted,2,'#d3cbaf'),night-.58,.81,.78);
  aug.turn(tl,night-.61,1,.45);aug.w(night-.13,386,1.04);aug.fade(tl,night+.12,0,.62);
  const route=group(back);note(259,148,'迦太基',leave-.49,muted,25,route);note(860,178,'罗马',rome-.54,warm,27,route);
  const sail=group(c.svg);sail.appendChild(ship);
  move(sail,night+.73,Math.max(1.71,rome-night+.41),{x:304});
  move(ship,go,.97,{rotation:-3,y:7,svgOrigin:'409 381',repeat:Math.ceil((c.end-go)/.97),yoyo:true});
  mom.p(leave-.47,'reach','sad');mom.tears(tl,rome-.23,1.27);
  off(route,T(122)-.15,.71);c.move([mom.outer,sail],T(122,'最远')-.46,.81,{opacity:.53});
  note(502,145,'在他心里。',T(122,'心里')-.72,warm,36);
});bg(121,'sea');bg(122,'monk');

// 第八句。分家时与回家时，反复使用同一户人家、同一身衣色。
reading(123,8,'prodigal');
scene(124,125,'money',c=>{
  c.floor();beside(c,187,Y,1.74);
  const dad=c.actor(395,265,{beard:true,c:warm,face:'smile',pose:'carry'}),son=c.actor(579,216,{f:-1,hair:true,face:'neutral'});
  const give=c.T(124,'给了'),bag=carry(c,dad,.02);
  son.say(c.T(124,'家产')-.47,.81,'neutral');handOver(c,dad,son,give,bag);
  dad.yes(give+.63,1,6);c.note(493,99,'温良',c.T(125,'温良')-.61,warm,39);
  dad.p(c.T(125)-.1,'stand','happy',.63,{head:5,a1:56,e1:27});son.yes(c.T(125)+.33);
});bg(125,'prodigal');
scene(126,126,'harvest',c=>{
  const {T,tl,back,floor,actor,on,off,move,note}=c;floor();
  const q=actor(457,216,{face:'smile',hair:true,pose:'give'}),bag=carry(c,q,.04);
  const spent=T(126,'花光'),hungry=T(126,'饿得'),pig=T(126,'豆荚'),home=T(126,'回家');
  const [x,y]=q.handAt();
  for(let j=0;j<5;j++){
    const t=spent-.81+j*.14,g=on(coinG(c.svg,x,y+19,7.3),t,.08);
    move(g,t,.57,{x:j*15-23,y:Y-y-28},'power1.in');off(g,t+.46,.27);
  }
  off(bag,spent-.08,.23);q.p(spent+.14,'shrug','wow',.5);q.p(hungry-.13,'bow','tired',.67,{lean:23,a1:15,e1:100,head:21});
  const animals=group(back),pink=on(pigG(animals,770,Y,1.42,-1),hungry-.18,.67),food=on(troughG(animals,626,Y,132),hungry+.01,.57);
  q.p(pig-.92,'kneel1','sad',.95,{lean:35,a1:52,e1:6,a2:19,e2:68,head:14});
  q.to(tl,pig,.61,{a1:65,e1:3,lean:44});move(pink,pig-.48,.76,{x:-33,rotation:-4,svgOrigin:'781 414'});
  off(animals,home-.85,.82);q.p(home-.73,'stand','sad',.84,{head:16});q.w(home+.03,288,1.98);
  beside(c,112,Y,1.04);note(645,183,'一无所有',T(126,'一无所有')-.35,muted,33);
});
scene(127,128,'prodigal',c=>{
  const {T,tl,actor,floor}=c;floor();
  const dad=actor(253,265,{face:'worry',beard:true,c:warm}),
    boy=actor(863,216,{f:-1,face:'tired',hair:true,pose:'kneel1',extra:{head:17,lean:19}});
  beside(c,111,Y,1.32);
  const rise=T(127,'起来'),far=T(128,'相离'),see=T(128,'看见'),run=T(128,'跑去'),hold=T(128,'抱着'),kiss=T(128,'亲嘴');
  boy.p(rise-.38,'stand','sad',.83,{head:14,lean:8});
  boy.w(rise+.36,568,Math.max(2.04,see-rise-.33),{stride:44});
  dad.p(far-.58,'stand','look',.64,{lean:12,a1:63,e1:108,head:-15});
  dad.p(see-.37,'reach','wow',.59,{lean:11});boy.to(tl,see+.16,.67,{head:-10,lean:0});
  dad.p(run-1.21,'stand','happy',.52,{lean:11,a1:41,e1:38,a2:-35,e2:51,aw:1.1});
  dad.w(run-.91,488,Math.max(1.16,hold-run+.92),{stride:71});hug(c,dad,boy,hold+.08);
  dad.yes(kiss-.81,2,6);hearts(tl,c.svg,549,180,kiss-.66,2,{s:12,rise:53});
});together(127,'路加福音 15:20 · 节选','相离还远，他父亲看见，就动了慈心，','跑去抱着他的颈项，连连与他亲嘴。');
scene(129,131,'avenue',c=>{
  const {T,tl,actor,floor,back,note,off,follow,on}=c;floor();
  const dad=actor(250,263,{beard:true,c:warm,face:'neutral'}),run=T(130,'跑'),lift=T(130,'撩起来'),rush=T(131,'跑了');
  const cloth=path(back,'M0 0',wood,2.3,'rgba(147,97,53,.57)');
  const garment={up:0};
  follow(group(back),()=>{
    const st=dad.st,[x,y]=dad.at(dad.geom(st).hip,st),u=garment.up;
    cloth.setAttribute('d','M'+(x-19)+' '+(y-27)+' L'+(x+16)+' '+(y-27)+' L'+(x+38+u*16)+' '+(Y-21-u*93)+' Q'+x+' '+(Y-u*64)+' '+(x-53-u*8)+' '+(Y-27-u*24)+' Z');
    return [0,0];
  });
  dad.w(.42,374,Math.max(1.67,T(129,'不会')-.64),{stride:40});dad.p(T(129,'不会')-.41,'cross','neutral',.72,{head:-3});
  const what=note(681,203,'有身份的老人',T(129,'有身份')-.4,muted,32);
  dad.p(run-.22,'stand','look',.68,{head:16,lean:7,a1:11,e1:13});off(what,lift-.63);
  dad.p(lift-.54,'stand','neutral',.62,{a1:25,e1:54,a2:21,e2:63,lean:9,head:13});
  c.move(garment,lift-.46,.71,{up:1});dad.yes(T(130,'体面')-.27);
  dad.to(tl,T(131)-.26,.63,{head:-13,lean:14,aw:.45});dad.face(tl,T(131)+.13,'happy');
  dad.w(T(131)+.41,753,Math.max(1.26,c.end-T(131)-.58),{stride:77});
});
scene(132,132,'prodigal',c=>{
  const {T,actor,floor,say}=c;floor();
  const dad=actor(344,264,{beard:true,c:warm,face:'look'}),son=actor(556,216,{f:-1,hair:true,face:'sad'});
  son.p(.33,'bow','sad');son.p(T(132,'把我')-.61,'kneelPray','worry',.88);son.say(T(132,'把我'),1.43,'sad');
  say(702,156,321,545,261,'把我当作一个雇工吧！',T(132,'把我')-.26,muted);
  dad.p(T(132,'雇工')-.61,'give','smile',.74,{head:12,lean:14});
});
scene(133,133,'prodigal',c=>{
  const {T,tl,actor,floor,on,back,spark,move}=c;floor();
  const dad=actor(224,264,{face:'smile',beard:true,c:warm}),q=actor(515,216,{f:-1,hair:true,face:'sad'}),servant=actor(814,231,{f:-1,face:'neutral',c:sky});
  const ask=T(133,'吩咐'),robe=T(133,'袍子'),wear=T(133,'给他穿'),ring=T(133,'戒指'),finger=T(133,'指头'),shoe=T(133,'鞋穿');
  dad.p(ask-.44,'point','smile');headTalk(c,dad,ask,1.25);servant.yes(ask+.31);
  servant.p(robe-.72,'carry','neutral',.65,{aw:.14});servant.w(robe-.36,609,Math.max(1.23,wear-robe+.29));
  servant.p(wear-.49,'give','smile',.66,{a1:108,e1:12,head:-5});
  const robeG=on(path(back,'M490 267 Q513 285 538 267 L562 395 Q517 411 465 395 Z',warm,3,'rgba(181,125,55,.55)'),wear-.39,.84);
  q.p(robe-.12,'stand','look',.63,{head:7,a1:26,a2:-29,e2:-9});
  q.p(ring-.44,'give','smile',.74,{a1:65,e1:29});dad.p(ring-.26,'give','smile');
  const pos=c.follow(group(c.svg),()=>wrist(q,1));on(oval(pos,0,0,9,9,GOLD,3.4),finger-.18);
  const [x,y]=q.handAt();spark(x,y,finger+.01,26);servant.p(shoe-.64,'kneel1','smile',.81,{lean:31,a1:23,e1:10});
  on(path(c.svg,'M481 419 q3 -11 25 -10 l4 10 Z M502 419 q2 -11 23 -10 l6 10 Z',warm,2.4,'#896744'),shoe-.13);
  q.face(tl,shoe+.09,'content');dad.yes(shoe+.18);
});together(133,'路加福音 15:22 · 节选','把那上好的袍子快拿出来给他穿，','把戒指戴在他指头上，把鞋穿在他脚上。');
words(134,135,'study',[134,'label','提摩太·凯勒'],[[134,'比喻'],'quote','浪子的比喻'],[[135,'浪子'],'big','prodigal'],[[135,'挥霍无度'],'call','挥霍无度']);
words(136,136,'prodigal',[136,'label','凯勒的解释 · 大意'],[[136,'真正'],'line','真正“挥霍”的，竟是父亲。'],[[136,'恩典'],'key','他把恩典毫无保留地'],[[136,'儿子'],'call','给了一个不配的儿子。']);
scene(137,139,'monica_l',c=>{
  const {T,tl,actor,floor,on,off,sun,back,note}=c;floor();
  const mom=actor(327,238,{veil:true,dress:true,c:plum,face:'sad'}),son=actor(661,219,{beard:true,face:'neutral'});
  const name=note(316,108,'莫尼卡',T(137,'莫尼卡')-.3,warm,32);
  const leave=T(138,'离开'),pray=T(138,'祷告'),visit=T(139,'去求'),ask=T(139,'劝一劝'),no=T(139,'不肯');
  mom.p(T(137,'等')-.49,'give','worry');son.w(leave-.5,903,2.37);son.fade(tl,leave+.79,0,.83);
  mom.p(leave+.15,'kneelPray','sad',1.16);mom.tears(tl,T(138,'流泪')-.07,2.15);
  const light=sun(571,137,156,pray-.63,.94,.65);mom.p(pray-.41,'kneelUp','sad',.86);
  off([light,name],T(139)-.25,.74);
  const bishop=actor(714,249,{f:-1,beard:true,mitre:true,face:'neutral',appear:T(139)+.02});
  mom.p(visit-.9,'stand','worry',.77);mom.w(visit-.08,538,1.87);
  mom.p(ask-.34,'pray','sad',.8,{lean:9});mom.say(ask-.14,1.24,'sad');
  bishop.p(ask-.09,'think','neutral');bishop.p(no-.55,'stand','worry',.63,{a1:74,e1:57});bishop.to(tl,no,.37,{head:-7});
  mom.p(T(139,'一直哭')-.45,'kneelPray','cry',.96);mom.tears(tl,T(139,'一直哭'),1.63);
});bg(138,'hands');bg(139,'g_hippo');
words(140,140,'monica_s',[140,'label','《忏悔录》卷三 · 第十二章 · 大意'],[[140,'你去吧'],'quote','你去吧，一个母亲为他流了这么多眼泪，'],[[140,'这样的儿子'],'call','这样的儿子，是不会灭亡的。']);
scene(141,142,'hands',c=>{
  const {T,tl,actor,floor,on,off,back,note,sun,move}=c;floor();
  const mom=actor(339,227,{veil:true,dress:true,c:plum,face:'sad',pose:'kneelPray'});
  const years=T(141,'十几年'),until=T(142,'等到了'),returnAt=T(142,'回到了');
  const clock=clockG(back,624,221,74);on(clock.g,.05);
  move(clock.hand,.13,Math.max(1.64,T(142)-.22),{rotation:545,svgOrigin:clock.o});
  const timeNote=note(623,351,'十几年',years-.48,warm,32);off([clock.g,timeNote],T(142)-.38,.61);
  const son=actor(786,236,{f:-1,beard:true,appear:T(142)+.1});son.w(T(142)+.36,609,1.83);
  mom.p(until-.37,'kneelUp','wow',.84);c.pulse(mom,until+.1);
  sun(477,136,183,until-.32,.94,.76);son.p(returnAt-.69,'kneelPray','content',1.06);
  mom.p(returnAt+.13,'kneelPray','happy',.77);
});bg(142,'conversion');
verse(143,144,'cradle','以赛亚书 49:15','妇人焉能忘记她吃奶的婴孩，','不怜恤她所生的儿子？','即或有忘记的，我却不忘记你。');bg(144,'mother');
paired(145,145,'prodigal','神就是这样的父亲',[[145,'离开'],'离开的时候','祂是温良的',[145,'是温良的']],[[145,'回来'],'回来的时候','祂更温良',[145,'更温良']]);

// 第九句。让叙述和转身动作同步，不用空间变化解释心的方向。
reading(146,9,'monk');
words(147,147,'vanitas',[147,'label','远离神的面'],[[147,'距离'],'line','地理上的距离？'],[[147,'放纵'],'warm','放纵的情欲。']);
verse(148,148,'paulprison','以弗所书 4:18','他们心地昏昧，与神所赐的生命隔绝了，','都因自己无知，心里刚硬。');

// 巧思二。灯下的影子按人物本帧的关节投到地面。
// 光线依旧从左照来。转身后，影子从脚下伸到视线正前方，双脚没有离开原位。
scene(149,150,'philosopher',c=>{
  const {T,tl,actor,back,follow,move,on,floor}=c;
  const fire=T(149,'灯前'),leave=T(149,'离开光'),turn=T(149,'转过身去'),face=T(149,'背对'),see=T(149,'影子'),backTo=T(150,'转过身来');
  floor(73,945);
  const p=actor(486,251,{f:-1,face:'neutral'});
  const stand=on(path(back,'M148 244 H275 M211 244 V402 M169 420 Q212 385 253 420',wood,3.5),.2);
  const lamp=torch(c,210,226,.23),lightCone=on(path(back,'M246 201 Q536 144 878 374 Q742 426 390 421 Z','none',0,'rgba(255,207,120,.135)'),.39,1.38);
  const halo=on(glow(back,306,211,237,{a:.49}),.39,1.26);
  const shadow=group(back),body=path(shadow,'M0 0','#0b0912',13),skull=oval(shadow,0,0,25,10,'none',0,'#0b0912');
  const shade={reach:.34};on(shadow,.46,1.04,.49);
  follow(group(back),()=>{
    const s=p.st,g=p.geom(s);
    // 灯右侧的地面略朝镜头倾斜，人物越高的部位投得越远。
    const project=joint=>{
      const [x,y]=p.at(joint,s),h=Y-y;
      return [x+1.49*h*shade.reach,Y+.18*h*shade.reach+.097*(x-s.x)];
    };
    const chain=(...points)=>'M'+points.map(pt=>project(pt).map(v=>v.toFixed(2)).join(' ')).join(' L');
    body.setAttribute('d',chain(g.hip,g.sh,g.head)+g.legs.map(l=>chain(g.hip,l.knee,l.ank,l.toe)).join('')+g.arms.map(a=>chain(g.sh,a.el,a.wr)).join(''));
    const [x,y]=project(g.head);skull.setAttribute('cx',x);skull.setAttribute('cy',y);skull.setAttribute('rx',14+21*shade.reach);
    skull.setAttribute('transform','rotate(7 '+x+' '+y+')');
    return [0,0];
  });
  p.p(fire-.67,'stand','smile',.78,{head:6,a1:55,e1:47});
  p.p(leave-.36,'think','look',.83,{head:8});
  p.p(turn-.89,'relax','neutral',.75,{head:13,lean:5});
  p.turn(tl,turn-.29,1,.79);p.to(tl,face-.28,.88,{head:16,lean:7,a1:42,e1:22});
  move(shade,turn-.24,Math.max(1.04,see-turn+.17),{reach:1});
  move(shadow,turn-.17,1.83,{opacity:.91});move(halo,turn,.93,{opacity:.32});move(lightCone,turn,1.21,{opacity:.44});
  p.p(see-.94,'point','worry',.86,{a1:42,head:20,lean:17});p.p(T(150)+.02,'stand','sad',1.06,{head:21});
  p.to(tl,backTo-1.11,.74,{head:2,lean:-3});
  p.turn(tl,backTo-.49,-1,.81);p.p(backTo-.04,'stand','content',.87,{head:2,a1:46,e1:70,a2:48,e2:61});
  move(shade,backTo-.59,1.34,{reach:.31});move(shadow,backTo-.44,1.09,{opacity:.42});
  move([lightCone,halo],backTo-.43,1.17,{opacity:1});move(lamp.gl,backTo-.41,.74,{opacity:1});
});
scene(151,152,'bedroom',c=>{
  const {T,tl,actor,back,on,off,move,floor,note}=c;floor(85,923);
  const mother=actor(245,233,{face:'worry',dress:true}),q=actor(453,228,{f:-1,hair:true,face:'frown'});
  const slam=T(151,'摔门'),mad=T(151,'生闷气'),near=T(152,'一步路'),turn=T(152,'转过身'),push=T(152,'推开');
  const inside=on(glow(back,354,226,177,{a:.52}),.15);
  path(back,'M370 420 V131 H525 V420',wood,4);
  const panel=group(c.svg);
  path(panel,'M371 419 V132 H524 V419 Z M391 390 V171 H503 V390 Z',wood,3,'#382b25');dot(panel,495,298,6,warm);
  gsap.set(panel,{scaleX:.07,svgOrigin:'371 298'});
  mother.p(.49,'give','sad');q.p(T(151,'吵')-.53,'point','angry',.55);q.say(T(151,'吵')-.23,.48,'frown','talkf');
  q.w(slam-.61,627,1.28,{stride:61});move(panel,slam+.05,.45,{scaleX:1},'power2.in');move(inside,slam+.21,.51,{opacity:.36});
  q.p(mad-.66,'cross','angry',.65,{head:-9});mother.p(mad-.43,'pray','sad');q.to(tl,T(152),1.28,{head:12,lean:1});
  const distance=on(path(back,'M526 451 V441 M526 446 H626 M626 451 V441',warm,2),near-.49,.43);
  const one=note(747,348,'一步路',near-.44,warm,29);
  off([distance,one],turn-.89,.72);q.p(turn-.77,'relax','neutral',.64,{head:7});q.turn(tl,turn-.39,-1,.52);
  q.w(turn+.05,563,.76);q.p(push-.53,'reach','look',.64,{head:7,lean:6,a1:59,e1:13});
  c.touch(q,1,push-.21,push+.53,()=>[495,297],.17);
  move(panel,push+.11,.83,{scaleX:.07});move(inside,push+.05,.94,{opacity:1});
  q.w(push+.41,435,1.02);mother.p(push+.39,'give','smile');q.face(tl,push+.57,'smile');
});bg(152,'dehooch');
scene(153,153,'dawn',c=>{
  const {T,actor,floor,sun}=c;floor();
  const q=actor(247,235,{face:'neutral'}),light=sun(679,147,143,.06,.9,.64);
  const approach=T(153,'亲近神'),answer=T(153,'神就');
  q.w(approach-.77,457,1.89);q.p(answer-.15,'pray','smile',.67,{head:-8});
  c.move(light,answer-.07,.89,{x:-79,y:26,scale:1.22,svgOrigin:'679 147'});
  c.pulse(q,answer+.31);
});together(153,'雅各书 4:8 · 节选','你们亲近神，神就必亲近你们。');
words(154,154,'portrait',[154,'label','《忏悔录》卷十 · 大意'],[[154,'一直'],'quote','神一直在他里面，'],[[154,'自己'],'call','是他自己跑到外面去了。']);

// 收尾。把讲述收回安静的大字，保留一句供个人思考的问题。
words(155,156,'study',[155,'label','卷一 · 第十八章 · 上'],[156,'key','收成三句话']);
words(157,157,'schoolmistress',[157,'label','第一句 · 榜样'],[[157,'说错'],'line','说错一个字会脸红，'],[[157,'丑事'],'line','讲起自己的丑事却得意洋洋。'],
  [[157,'羞耻心'],'call','羞耻心放错了地方，'],[[157,'孩子'],'answer','孩子就跟着学错了。']);
words(158,158,'david',[158,'label','第二句 · 忍耐'],[[158,'清清楚楚'],'quote','神看得清清楚楚，却不说话。'],
  [[158,'忍耐'],'key','那是祂的忍耐。'],[[158,'我们会'],'line','我们会寻求祂的面，'],[[158,'先呼唤'],'call','是因为祂先呼唤了我们。']);
words(159,159,'prodigal',[159,'label','第三句 · 回家'],[[159,'离开神'],'line','离开神，是心走远了。'],[[159,'回到神'],'line','回到神那里，只要转过身来。'],
  [[159,'那位父亲'],'call','那位父亲，比我们离开的时候'],[[159,'更温柔'],'key','更温柔。']);
question(160,161,'monk',[160,'此刻，我的人在这里，'],[[161,'我的心'],'我的心，离神有多远？']);
scene(162,165,'athens',c=>{
  const {T,tl,actor,floor,child,back,off,on,move,note}=c;floor();
  const kid=child(348,192,{face:'look'}),teacher=actor(164,245,{face:'neutral'}),other=child(605,177,{face:'neutral',f:-1,c:sky}),far=child(764,177,{f:-1,c:plum});
  const latin=T(163,'拉丁字'),drop=T(164,'气音'),laugh=T(164,'笑话'),hate=T(164,'心里'),exclude=T(164,'剔出去');
  const next=note(547,108,'下次 · 第十八章下半',.17,warm,32);off(next,latin-.76,.47);
  teacher.p(T(162,'后一半')-.52,'pointUp','smile',.67,{head:-11});
  const h=on(text(back,450,139,'h',{s:78,c:warm,font:'Cormorant Garamond',wt:500,ls:0}),latin-.04);
  const omo=on(text(back,537,139,'omo',{s:78,c:light,font:'Cormorant Garamond',wt:500,ls:0}),latin-.04);
  const person=note(694,131,'人',T(163,'就是')-.36,sky,39);
  kid.p(latin-.51,'think','look',.66,{head:-16});other.yes(latin+.42);
  kid.say(drop-.46,.77,'worry');off(h,drop-.06,.46);
  [teacher,other,far].forEach((p,j)=>{p.face(tl,laugh-.41+.13*j,'laugh');p.shakeBody(tl,laugh-.09+.11*j,1.01,.68)});
  kid.p(laugh-.16,'face','sad');cheeks(c,kid,laugh+.07,hate-.34);off([omo,person],hate-.8);
  [teacher,far].forEach(p=>p.p(hate-.5,'relax','neutral'));
  kid.p(hate-.38,'cross','angry');other.p(hate+.15,'tense','worry');
  kid.w(T(164,'恨得')-.36,473,1.24);kid.p(exclude-.68,'point','angry',.72);
  far.w(exclude-.77,896,1.12);other.w(exclude-.25,759,1.36);other.p(exclude+.74,'bow','sad');
  teacher.p(T(164,'没有人')-.38,'shrug','neutral');teacher.turn(tl,T(164,'觉得')-.36,-1);
  off([teacher.outer,kid.outer,other.outer,far.outer],T(165)-.34,.7);
  note(505,231,'下次见',T(165)-.36,warm,39);
});bg(163,'study');bg(164,'cicero');bg(165,'sunset');
