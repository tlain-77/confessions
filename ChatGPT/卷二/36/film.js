// 卷二第三章下。少年与同伴相处时，先听、再看、最后才跟上他们。
const jade='#98ccbb', rust='#ea9d82', sand='#f0d6aa', shadow='#22232b';
const paper=(a,b,art='study')=>book(a,b,art,'卷二 · 第三章',window.bookText.slice(a,b+1).join(''));
const point=(a,b,art,tag,s,t,at=b)=>words(a,b,art,[a,'label',tag],[a,'line',s],[at,'answer',t]);
const box=(g,x,y,width,height,stroke=wood,fill=shadow,rx=3,w=2.6)=>mk('rect',{x,y,width,height,stroke,fill,rx,'stroke-width':w},g);
function trace(c,g,d,t,dur=1,color=GOLD,w=3){
 const n=path(g,d,color,w),len=n.getTotalLength();
 n.setAttribute('stroke-dasharray',len+' '+len);n.setAttribute('stroke-dashoffset',len);
 c.move(n,t,dur,{attr:{'stroke-dashoffset':0}});return n;
}
function childA(c,x,o={}){return c.actor(x,229,{hair:true,face:'look',...o})}
function mom(c,x,o={}){return c.actor(x,261,{c:sand,dress:true,veil:GOLD,face:'worry',...o})}
function home(c,x,t,k=1.6){
 const n=c.on(FIG22H.homeG(c.back,x,Y,k),t,.57);n.lit(c.tl,t+.44);return n;
}
function voice(c,a,b,t,col=GOLD,amount=3,span=1.28){
 const d=a.cur.x<b.cur.x?1:-1;
 for(let j=0;j<amount;j++){
  const ts=t+.30*j,arc=path(c.back,'M0 -18 Q'+(13*d)+' 0 0 18',col,3);
  c.on(arc,ts,.24,.93);
  c.follow(arc,u=>{
   const [x,y]=a.headAt(a.st),[z,w]=b.headAt(b.st),q=clamp((u-ts)/span);
   return [x+d*1.32*a.HR+q*(z-x-d*1.32*(a.HR+b.HR)),y+6+q*(w-y-6)-21*Math.sin(Math.PI*q),0,.48+.7*q];
  });
  c.off(arc,ts+span-.31,.32);
 }
}
function reader(c,x,f=1,h=269){
 const p=c.actor(x,h,{pose:'carry',face:'look',f,extra:{head:18}});
 const b=group(p.root),g=group(b,0,0,0,h/322);
 path(g,'M-56 -20 Q-28 -30 0 -12 Q28 -30 56 -20 V21 Q24 15 0 32 Q-24 15 -56 21Z',wood,3,'#49332c');
 path(g,'M-52 -25 Q-19 -31 0 -15 Q19 -31 52 -25 V15 Q22 10 0 28 Q-22 10 -52 15Z M0 -15 V28',GOLD,2.1,'#66503e');
 for(let i=0;i<3;i++)path(g,'M-44 '+(-15+i*9)+'q19 -2 35 7 m18 0 q16 -9 35 -7',light,1.45);
 p.hold(b,2,9,-13,-6);return p;
}
function friends(c,x=550,y=761){
 return [childA(c,x,{c:jade,f:-1,face:'grin'}),c.actor(y,244,{c:rust,f:-1,face:'happy'})];
}
function arch(c,x,y,k=1,col=sand){
 const g=group(c.back,x,y,0,k);
 path(g,'M-129 0V-110H-92V-201H-70V-174H-47V-198H-20V-228H20V-198H47V-174H70V-201H92V-110H129V0H42V-69A42 42 0 0 0 -42 -69V0Z',col,3,shadow);
 path(g,'M-91 -111H-66V0M91 -111H66V0M-46 -121Q0 -150 46 -121M0 -192V-164',col,3);
 for(let h of [-74,74])for(let j=1;j<=2;j++)box(g,h-9,-j*23-97,18,11,col,'#786549');
 return g;
}
function road(c,t,n=3){
 const out=group(c.back);
 for(let j=0;j<n;j++){const x=128+322*j;arch({back:out},x,Y,.88,wood)}
 return c.on(out,t,.71,.47);
}
function booth(c){
 const g=group(c.back);
 box(g,548,96,330,324,wood,'#261e21',2);box(g,580,135,266,155,sand,'#373037',1);
 path(g,'M574 299H852M715 136V290M550 137H879L848 84H575Z',wood,4,'#5d3935');
 for(let i=0;i<7;i++)path(g,'M'+(575+i*39)+' 85l'+(-25+i*7)+' 51',rust,3);
 return g;
}

// 接续中篇，保留母亲和少年的颜色、说话的弧线。
scene(0,1,'study',c=>{
 const p=reader(c,473);c.floor(221,810);p.p(.13,{head:-3},'smile');p.say(.53,1.34);
 p.p(c.T(1)+.1,{head:18},'look',.74);p.yes(c.end-1.4);
});
scene(2,3,'mother',c=>{
 c.floor();const p=childA(c,501),f=c.actor(779,275,{beard:true,f:-1});
 f.p(c.T(2,'看见'),'open','grin');p.yes(2.4);f.p(c.T(2,'高兴'),'cradle','happy');f.yes(c.T(2,'抱孙子'));
 const u=c.T(3),m=mom(c,227,{appear:u-.55});f.fade(c.tl,u-.63,0,.63);
 p.turn(c.tl,u,-1);m.p(u+.3,'give','look');m.say(c.T(3,'叮嘱'),1.78,'worry');voice(c,m,p,u+.75);
 const t=c.T(3,'当作');p.turn(c.tl,t,1,.48);p.p(t+.14,'cross','frown');p.w(t+.6,615,1.04,{amp:.17});
});
scene(4,5,'g_monica',c=>{
 const p=c.actor(648,251,{f:-1,pose:'think',face:'worry'}),m=mom(c,267,{appear:c.T(5)+.51});
 c.floor();p.p(c.T(4,'只能'),'bow','sad',.94);p.p(c.T(5,'那些'),'relax','neutral',.72);
 const t=c.T(5,'叮嘱');m.p(t,'give','look');m.say(t+.57,1.81,'smile');voice(c,m,p,t+.68,GOLD,3,1.44);
 p.p(c.T(5,'母亲'),'pray','content',.95);p.yes(c.end-1.01);
});
together(4,'忏悔录  ·  卷二第三章','唉，只能怨我自己！');
scene(6,6,'v_youth',c=>{
 c.floor();const p=childA(c,265,{pose:'think'});c.note(500,90,'第三章下篇  ·  后十一句',.34,light);
 const t=c.T(6,'第三种人');p.p(t-.66,'stand','look');p.w(t-.3,357,1.11);
 const a=childA(c,635,{appear:t,f:-1,c:jade}),b=c.actor(831,242,{appear:t+.3,f:-1,c:rust});
 a.p(t+.42,'wave','grin');a.waveHand(c.tl,t+.98,.99,.8);b.p(c.T(6,'出场'),'open','happy');p.yes(c.end-.81);
});
point(7,8,'g_leaving','忏悔录  ·  卷二第三章','再回头看父母','他们为什么没有拦住他？',[7,'为什么']);
paper(9,10,'portrait');paper(11,13,'v_youth');paper(14,15,'games');paper(16,17,'babel');
paper(18,18,'rainy');paper(19,20,'monica_l');paper(21,21,'mother');paper(22,24,'g_school');
paper(25,26,'dehooch');paper(27,28,'monica_s');paper(29,29,'games');paper(30,31,'snowstorm');

// 同伴接连发话，少年的回应从小心翼翼到复刻对方的姿态。
scene(32,33,'g_leaving',c=>{
 const p=childA(c,161);c.floor();p.w(.3,332,2.18);
 const t=c.T(33,'奔向');p.p(t-.26,'relax','smile');p.w(t,553,1.74);p.p(c.T(33,'同辈'),'think','worry',.8);
 const q=childA(c,809,{appear:t+1.18,c:jade,f:-1});q.p(t+2.19,'open','grin');q.say(t+2.72,1.53,'grin');
 p.p(c.T(33,'自愧'),'bow','sad',.92);
});
together(32,'忏悔录  ·  卷二第三章','我自愧不如他们的无耻。');
scene(34,35,'games',c=>{
 const p=childA(c,240,{pose:'think'}),[a,b]=friends(c,558,833);c.floor();
 const t=c.T(34,'夸耀');a.p(t-.47,'open','grin',.68,{head:-13});a.say(t,1.83,'grin');voice(c,a,p,t,rust);
 b.yes(t+.79,2);p.p(c.T(34,'自豪'),'tense','worry');
 const u=c.T(35,'效仿');p.p(u-.34,'open','grin',.82,{head:-13});p.say(u+.51,1.7,'look');
 a.p(u+.12,'cross','neutral');b.p(u+.9,'think','look');
 const k=c.T(35,'博取');p.p(k,'give','worry');a.p(k+.58,'wave','grin');b.yes(k+.72,2);p.p(c.end-.98,{head:-9},'smile');
});
scene(36,37,'v_youth',c=>{
 c.floor();const p=childA(c,95),[a,b]=friends(c,488,771);p.w(.42,261,2.18);a.turn(c.tl,.5,1);
 const t=c.T(36,'在一起');a.p(t-.68,'point','grin');a.say(t-.24,2.19,'grin');a.gesture(c.tl,t,1.59,.73);
 b.yes(t+.88,2);p.p(t+.94,'cross','look');const u=c.T(37,'谁更无耻');
 b.p(u-.3,'open','grin');b.say(u+.27,1.91,'grin');a.p(u+.54,'relax','wow');
 a.p(c.T(37,'下流'),'wave','happy');a.waveHand(c.tl,c.end-1.59,1.12,.8);b.p(c.T(37,'越有面子'),'cross','grin',.67,{head:-18});p.p(c.end-1.52,'bow','sad');
});
words(38,38,'portrait',[38,'label','少年的惭愧'],[[38,'羞愧'],'line','自愧不如'],[[38,'惭愧'],'key','我还不够坏。']);
verse(39,39,'vanitas','腓立比书 3:19  节选','他们以自己的羞辱为荣耀。');
scene(40,40,'paulprison',c=>{
 const p=reader(c,427,1,275);c.floor(248,764);p.p(.35,'carry','look',.64,{head:14});p.p(1.47,{a1:77,e1:26,head:0},'neutral');p.say(1.95,1.63,'worry');p.p(c.end-1.22,'carry','sad',.7,{head:17});
});
verse(41,42,'bible','罗马书 1:32','他们虽知道神判定行这样事的人是当死的，','然而他们不但自己去行，','还喜欢别人去行。');
point(43,43,'games','两种动机','不仅出于私欲','甚至为了博取别人的赞许',[43,'甚至']);
scene(44,44,'tavern',c=>{
 const p=childA(c,241,{pose:'think',face:'worry'}),[a,b]=friends(c,603,798);c.floor();
 p.p(c.T(44,'未必'),'cross','frown');a.p(1.1,'give','look');b.p(1.93,'wave','grin');
 const t=c.T(44,'可是');p.p(t-.16,'relax','neutral');p.w(t+.28,419,1.42);
 a.yes(t+1.19);b.yes(t+1.55,2);p.p(c.T(44,'敬佩'),'open','grin',.68,{head:-9});
});
scene(45,47,'study',c=>{
 const p=reader(c,312),q=c.actor(666,239,{hair:true,f:-1,face:'grin',appear:c.T(46)-.51});
 c.floor();c.note(502,83,'约翰 · 班扬  《天路历程》的作者',c.T(45,'约翰')-.57,light,30);
 p.p(c.T(45,'自传'),{head:3},'neutral');p.p(c.T(46),'carry','sad',.83,{head:18});p.fade(c.tl,c.T(46),.37,.83);
 q.p(c.T(46,'咒骂')-.36,'point','angry');q.say(c.T(46,'咒骂'),1.76,'frown','talkf');q.gesture(c.tl,c.T(46,'发誓')-.63,1.73,.98);
 q.p(c.T(46,'说谎'),'shrug','grin');q.say(c.T(46,'亵渎'),1.22,'grin');q.p(c.T(47),'cross','grin',.62,{head:-16});
 p.fade(c.tl,c.T(47),1,.81);p.p(c.T(47)+.52,'carry','worry',.87,{head:-1});q.fade(c.tl,c.end-1.24,.2,.94);
});
bg(46,'oldman');
scene(48,49,'dehooch',c=>{
 booth(c);c.floor();const p=c.actor(160,239,{hair:true,face:'smile'});p.w(.15,360,1.63);p.p(1.89,'point','grin');
 const t=c.T(48,'满口');p.say(t-.8,2.29,'grin','talkf');p.gesture(c.tl,t-.25,1.75,1.1);
 const m=c.actor(740,234,{dress:true,appear:c.T(49)-.75,f:-1,pose:'cross',face:'frown',c:sand});
 m.p(c.T(49,'女人'),'think','worry');p.p(c.T(49,'自己'),'shrug','grin');p.say(c.T(49,'行为'),1.78);
 m.w(c.T(49,'检点')-.28,578,1.31);m.p(c.T(49,'忍不住')-.25,'point','frown');
});
scene(50,51,'rebuke',c=>{
 const m=mom(c,721,{f:-1,pose:'point',face:'frown'}),p=c.actor(273,252,{hair:true,face:'grin',pose:'open'});c.floor();
 m.say(.12,2.71,'frown','talkf');voice(c,m,p,.25,rust,4,1.62);m.gesture(c.tl,.81,1.87,.74);
 p.p(c.T(50,'难听')-.38,'stand','wow');m.p(c.T(50,'全城')-.43,'give','worry');m.say(c.T(50,'全城'),1.77,'worry');p.p(c.T(50,'带坏'),'tense','worry');
 m.p(c.T(51),'relax','sad');m.fade(c.tl,c.T(51)+.35,.32,1.27);p.p(c.T(51,'这句话'),'bow','sad');p.p(c.T(51,'羞'),'face','sad',1.1);
});
together(50,'班扬自传  ·  大意','你会把全城的年轻人都带坏的。');
scene(52,53,'oldman',c=>{
 c.floor(221,771);const p=reader(c,422,1,254);
 p.p(.71,'carry','look',.73,{head:14});p.p(c.T(52,'什么'),{a1:70,e1:40,head:-8},'worry');
 p.p(c.T(52,'反问')-.76,'carry','neutral',.76,{head:8});p.p(c.T(53,'应该'),'give','look');p.yes(c.end-1.12);
});
together(52,'忏悔录  ·  卷二第三章','除了罪恶外，有什么值得谴责呢？');
paired(54,54,'games','伙伴眼中的对错',[[54,'颠倒'],'做坏事','不丢人',[54,'不丢人']],[[54,'不做坏事'],'不做坏事','才丢人',[54,'才丢人']]);
verse(55,56,'lightworld','以赛亚书 5:20','祸哉！那些称恶为善、称善为恶，','以暗为光、以光为暗，','以苦为甜、以甜为苦的人。');
paper(57,58,'v_youth');paper(59,59,'portrait');
scene(60,61,'games',c=>{
 const p=childA(c,264,{pose:'think',face:'worry'}),[a,b]=friends(c,612,778);c.floor();
 a.p(.43,'point','grin');a.say(.93,1.43);b.yes(2.21);p.p(c.T(60,'坏得'),'bow','sad');p.p(c.T(60,'编')-.35,'stand','look',.46);
 const t=c.T(61);const q=c.say(257,86,204,264,170,'没做过',t-.18,sky,'think');
 const u=c.T(61,'说自己');c.off(q,u-.45,.37);p.p(u-.27,'open','grin');p.say(u+.14,1.24,'grin');
 c.say(259,86,216,264,170,'我做过！',u,rust);a.yes(u+1.11);b.p(u+1.36,'open','happy');
 p.p(c.T(61,'怕自己'),'cross','worry',.89);p.p(c.end-1.07,{head:13},'sad');
});
words(62,63,'g_school',[62,'label','一项关于同伴看法的研究'],[63,'main','普林斯顿大学'],[[63,'学者'],'note','20 世纪 90 年代'],[[63,'调查学生'],'line','学生怎么看待校园里的酗酒风气？']);
scene(64,66,'study',c=>{});
scene(67,67,'v_youth',c=>{
 const p=childA(c,220,{pose:'cross',face:'worry'}),[a,b]=friends(c,524,820);c.floor();a.p(.32,'open','grin');a.say(.65,1.64,'grin');b.yes(1.3);
 const t=c.T(67,'说不定');a.p(t,'think','worry');b.p(t+.55,'cross','worry');p.p(t+1.19,'stand','look');
 c.note(500,85,'他们也在编吗？',t+.55,sand,35);
});
verse(68,69,'avenue','彼得前书 4:4','他们在这些事上，','见你们不与他们同奔那放荡无度的路，','就以为怪，毁谤你们。');
scene(70,71,'g_leaving',c=>{
 c.floor();const p=childA(c,172),q=childA(c,359,{c:jade}),r=childA(c,532,{c:rust});
 p.w(.08,304,1.36);q.w(.18,658,2.65);r.w(.22,845,2.58);p.p(1.48,'tense','worry');
 q.turn(c.tl,2.98,-1);r.turn(c.tl,3.34,-1);q.p(3.5,'point','grin');r.p(4.1,'cross','laugh');p.p(4.7,'bow','sad');
 const t=c.T(71,'圣经');p.p(t-.24,'stand','neutral',.88,{head:-6});p.turn(c.tl,t+1.05,-1);p.w(t+1.56,154,1.49);q.p(t+1.39,'relax','look');r.p(t+1.75,'think','look');
});
scene(72,73,'babel',c=>{
 c.floor();c.on(arch(c,769,Y,1.26),.21,.72,.67);
 const friends=[1,2,3,4].map((j)=>c.actor(10+j*136,191+j*4,{hair:j%2===0,c:[jade,rust,sky,PAPER][j-1],face:'worry'}));
 friends.forEach((p,j)=>{p.w(.42+j*.19,253+j*136,2.23);p.p(2.8+j*.34,'think','look')});
 const u=c.T(73,'吃王的膳');const tray=group(c.svg,826,310);path(tray,'M-82 0H82M-66 -4Q-57 -64 7 -4Z',GOLD,3,shadow);
 path(tray,'M23 -66H69Q66 -34 46 -34Q25 -34 23 -66M46 -34V-7M32 -6H60',sand,3,'#764039');
 c.on(tray,u-.5,.65);friends[3].p(u,'reach','look');friends[3].p(c.T(73,'喝王的酒'),'cross','neutral');friends[2].yes(c.end-1.63);
});
scene(74,74,'solomon',c=>{
 c.floor();const p=childA(c,339,{pose:'think'}); const t=c.T(74,'立志');
 p.p(t-.26,'stand','neutral');p.p(c.T(74,'不以'),'point','neutral',.69,{a1:73,e1:41});p.turn(c.tl,c.T(74,'酒'),-1);p.w(c.end-1.56,183,1.35);
 const tray=group(c.back,668,305);box(tray,-100,0,207,11,wood,shadow);path(tray,'M-77 -7 Q-50 -112 3 -7Z M-37 -57V-68M-42 -68H-32',sand,3,shadow);
 path(tray,'M33 -80H82Q79 -42 58 -42Q35 -42 33 -80M58 -42V-7M38 -7H78',GOLD,3,'#764039');
});
together(74,'但以理书 1:8  节选','但以理却立志，','不以王的膳和王所饮的酒玷污自己。');
scene(75,75,'g_leaving',c=>{
 c.floor();const p=c.actor(442,239,{f:-1}),q=mom(c,217,{face:'neutral'});
 q.p(.35,'give','look');q.w(1.01,275,1.09);p.p(1.54,'tense','worry');p.turn(c.tl,2.73,1);p.w(3.21,699,2.32);p.p(c.T(75,'怎能'),'pray','sad');p.p(c.T(75,'得罪神')-.3,'kneelPray','content',.99);c.sun(825,151,96,c.T(75,'得罪神'));
});
together(75,'创世记 39:9  节选','我怎能行这大恶，得罪神呢？');

// 巴比伦的城门是同一个轮廓。第一次从城内看，第二次从城外回望。
scene(76,77,'babel',c=>{
 road(c,.16);c.floor();const p=childA(c,358,{face:'grin'}),q=childA(c,161,{c:jade,face:'smile'}),r=c.actor(519,224,{c:rust});
 [q,p,r].forEach((a,i)=>{a.w(.21+.15*i,337+181*i,3.16);a.p(3.75+i*.23,'open','happy')});
 const t=c.T(77);q.fade(c.tl,t,.29,.86);r.fade(c.tl,t,.29,.86);
 p.p(t+.42,'sitFloor','laugh',.87);p.p(c.T(77,'打滚'),'lie','happy',.92);
 const mud=oval(c.back,470,Y-1,207,22,wood,2,'#5c3c33');c.on(mud,t-.36,.76);
 for(let j=0;j<4;j++)trace(c,c.back,'M'+(415+j*57)+' 400q-48 -57 4 -93t-7 -81',c.T(77,'好像')+.18*j,1.53,GOLD,3.6);
});
point(78,78,'babel','巴比伦','在《圣经》里常常代表','离开神的世界',[78,'离开神']);
verse(79,80,'expulsion','启示录 18:4  节选','我的民哪，你们要从那城出来，','免得与她一同有罪，受她所受的灾殃。');
scene(81,81,'study',c=>{
 c.floor();const p=reader(c,489,1,214);p.p(.37,'carry','look',.74,{head:17});
 const t=c.T(81,'两座城');c.on(arch(c,214,Y,.93,rust),t-.42,.86);c.on(arch(c,793,Y,.93,jade),t+.48,.85);
 p.turn(c.tl,t-.53,-1);p.p(t-.36,{head:0},'look');p.turn(c.tl,t+.85,1,.56);
 p.p(c.T(81,'两种爱'),'give','smile');c.note(500,88,'两种爱造成两座城',c.T(81,'两种爱')-.34,GOLD,35);
});
paired(82,83,'babel','《上帝之城》  ·  大意',[82,'爱自己，藐视神','地上之城',[82,'造成']],[83,'爱神，藐视自己','天上之城',[83,'造成']]);
scene(84,85,'carthage2',c=>{
 c.floor();c.on(arch(c,186,Y,.97),.14,.57,.62);
 const p=childA(c,249,{face:'grin',extra:{head:-11}});p.w(c.T(84,'大摇大摆')-.3,519,2.63,{amp:1.29});
 const t=c.T(85);p.p(t-.39,'squat','smile',.85);const mud=oval(c.back,643,Y,170,21,wood,2,'#684834');c.on(mud,t-.82,.7);
 for(let j=0;j<3;j++){
  const a=trace(c,c.svg,'M'+(600+j*56)+' 409q-37 -54 5 -102q19 -38 -19 -83',t+.25*j,1.55,wood,3.1);
  c.move(a,c.T(85,'玉桂')+.18*j,1.4,{attr:{stroke:GOLD}});
 }
 p.p(c.T(85,'玉桂'),'stand','content',.94,{lean:10,head:-8});
 p.p(c.T(85,'烂泥'),'think','look',.73,{head:11});p.p(c.T(85,'闻起来'),'open','content',.86,{head:-17});
});
scene(86,86,'mill',c=>{
 c.floor();const g=group(c.svg),pig=FIG22H.pigG(g,0,0,1.81);c.on(pig,.15,.45);
 const mud=oval(c.back,698,Y-3,189,19,wood,2,'#694638');c.on(mud,.65,.53);
 const t=c.T(86,'又回到');c.follow(g,u=>[241+435*ease((u-t+.3)/1.69),Y-9*Math.abs(Math.sin(8*u))*clamp(2*(u-t+.3))*clamp(2*(t+1.3-u)),12*Math.sin(9*u)*ease((u-t-.9)/.62)]);
 for(let j=0;j<4;j++){const d=dot(c.svg,184+31*j,268,5,sky);c.on(d,.93+.3*j,.33);c.move(d,1.25+j*.3,1.03,{y:138});c.off(d,2.07+j*.3,.27)}
});
together(86,'彼得后书 2:22  俗语','猪洗净了，又回到泥里去打滚。');
words(87,88,'oldman',[87,'label','《孔子家语》  ·  六本'],[[87,'与不善人居'],'line','与不善人居，如入鲍鱼之肆，'],[88,'line','久而不闻其臭，亦与之化矣。']);
scene(89,90,'milkmaid',c=>{
 c.floor();const p=childA(c,166);p.w(.23,388,1.87);
 const g=group(c.back,693,122);path(g,'M-131 298V0H131V298M-138 22H138',wood,5);
 for(let j=0;j<4;j++){
  const x=j*55-83;path(g,'M'+x+' 25v36',sand,1.8);
  const fish=group(g,x,62,-7+j*4);path(fish,'M0 0Q-30 32 0 82L-14 104L17 104L0 82Q30 27 0 0Z',sky,2.6,'#444d57');
  path(fish,'M-11 20Q0 31 12 20',sky,2.3);dot(fish,4,12,2.1,sand);
 }
 const smell=group(c.back);for(let j=0;j<3;j++)trace(c,smell,'M559 '+(225+j*40)+'q-33 -31 -62 -14t-48 -13',.65+j*.19,1.64,sand);
 p.p(2.09,'face','worry',.55);p.p(c.T(90,'人'),'tense','frown');p.p(c.T(90,'鼻子'),'relax','neutral',1.21);
 c.off(smell,c.T(90,'慢慢'),1.76);p.p(c.end-1.86,'think','look',.87);p.yes(c.end-.97);
});
point(91,91,'narcissus','罪也是这样','待久了，就不觉得臭了，','甚至觉得香。',[91,'甚至']);
paper(92,92,'rainy');
words(93,93,'ninth',[93,'line','无形的敌人  ·  魔鬼']);
verse(94,95,'paulprison','以弗所书 6:12','因我们并不是与属血气的争战，','乃是与那些执政的、掌权的、管辖这幽暗世界的，','以及天空属灵气的恶魔争战。');
verse(96,97,'shepherd','彼得前书 5:8','务要谨守、警醒。因为你们的仇敌魔鬼，','如同吼叫的狮子，遍地游行，','寻找可吞吃的人。');
scene(98,99,'rain',c=>{
 c.floor();const p=childA(c,515,{pose:'tense',face:'worry'});const wall=group(c.back,343,Y);
 box(wall,-40,-293,77,293,wood,shadow,3);box(wall,-53,-306,103,28,sand,shadow,3);
 path(wall,'M-39 -187H37M-39 -63H37',wood,3);dot(wall,29,-149,5.5,sand);
 const t=c.T(99);p.turn(c.tl,1.35,-1);p.p(2.03,'think','look');
 const dark=group(c.back);for(let j=0;j<3;j++)trace(c,dark,'M120 '+(208+42*j)+' Q174 '+(189+42*j)+' 286 '+(245+31*j),t+.24*j,1.46,rust,3.4);
 p.p(t+.62,'cross','worry');p.w(c.T(99,'得手')-.37,447,.91);const u=c.T(99,'里面');
 p.p(u-.4,'reach','neutral');c.touch(p,1,u-.27,u+.59,z=>[372-58*ease((z-u-.19)/.91),Y-149],.18);
 c.move(wall,u+.19,.91,{scaleX:.15,svgOrigin:'-40 0'});c.pulse(p,u+.26,14);
});
together(98,'忏悔录  ·  卷二第三章','因为我极易受诱惑。');
words(100,102,'prayer',[100,'label','《海德堡要理问答》  ·  第 127 问  ·  大意'],[[100,'不叫'],'quote','不叫我们遇见试探'],[[101,'魔鬼'],'line','魔鬼、世界、我们自己的肉体'],[102,'answer','外面有敌人，里面也有内应。']);
verse(103,104,'wave','诗篇 69:2','我陷在深淤泥中，没有立脚之地。','我到了深水中，大水漫过我身。');
scene(105,105,'rainy',c=>{
 const p=c.actor(458,265,{face:'worry',pose:'reachUp'}),q=c.actor(603,248,{f:-1,appear:c.T(105,'要有人')-.51,pose:'kneel1'});
 path(c.back,'M569 345H849L881 490H537Z',wood,3,'#503b36');
 q.to(c.tl,.01,.01,{y:345});const t=c.T(105,'挣扎');p.to(c.tl,.2,1.01,{y:445});p.to(c.tl,t,1.83,{y:481});
 p.p(t,'up','wow',.5);p.p(t+.63,'open','worry',.69);p.p(t+1.31,'reachUp','sad',.72);
 const mud=path(c.svg,'M119 346Q234 361 337 345T554 353L558 495H119Z',wood,3,'#4a3532');
 for(let j=0;j<4;j++){const z=oval(c.svg,426+18*j,365+j*12,36,6,sand,2);c.on(z,t+j*.49,.3);c.move(z,t+.29+j*.49,.8,{scaleX:2.11,svgOrigin:(426+18*j)+' '+(365+j*12),opacity:0})}
 const u=c.T(105,'伸手');q.p(u-1.13,'kneel1','look',.61,{lean:26,a1:77,e1:8});p.p(u-1.14,'reach','worry',.61,{a1:111,e1:13});
 const grip=z=>[521+30*ease((z-u)/1.26),266-33*ease((z-u)/1.26)];
 c.touch(q,1,u-1.12,c.end+.65,grip,.49);c.touch(p,1,u-1.12,c.end+.65,grip,.49);
 p.to(c.tl,u+.07,1.27,{x:490,y:418});q.p(u+.19,'kneel1','neutral',.96,{lean:6});
});

// 同一城门与脚步。母亲走出后再回头，罗得需要有人拉他往前。
scene(106,106,'monica_l',c=>{
 c.floor();c.on(arch(c,226,Y,1.11),.12,.55,.64);const m=mom(c,343);m.w(.62,554,2.35);m.p(2.78,'pray','worry');
 m.w(c.T(106,'城郊'),652,1.91,{amp:.37});m.turn(c.tl,c.end-1.08,-1,.61);
});
together(106,'忏悔录  ·  卷二第三章','虽则已经逃出巴比伦城，但尚在城郊踽踽而行。');
paper(107,108,'mother');
scene(109,110,'g_monica',c=>{
 c.floor();const p=reader(c,782,-1,233),m=mom(c,265);c.on(arch(c,201,Y,1.08),.11,.69,.53);
 p.p(.22,'carry','smile',.67,{head:-2});m.p(1.06,'give','worry');p.p(c.T(109,'诚实')-.52,'carry','sad',.78,{head:23});
 const t=c.T(110,'逃出');m.p(t-.7,'relax','neutral');m.w(t-.3,440,1.82);
 m.w(c.T(110,'城郊'),513,1.65,{amp:.24});m.turn(c.tl,c.end-1.55,-1,.59);m.p(c.end-1.18,'think','worry');
});
point(111,111,'monica_s','母亲的两面','她真心信主。','有些想法还和这个世界差不多。',[111,'可是']);
scene(112,114,'expulsion',c=>{
 c.floor();c.on(arch(c,138,Y,1.04),.13,.64,.5);const a=c.actor(722,240,{f:-1,c:sand,face:'look'}),p=c.actor(444,226,{beard:true,face:'worry'});
 const m=c.actor(301,201,{dress:true,c:jade,face:'worry'}),girls=[146,47].map((x,i)=>c.actor(x+21,158-i*13,{c:sky,dress:true,face:'look'}));
 a.p(.54,'wave','look');a.waveHand(c.tl,.98,1.16);a.p(2.23,'give','worry');p.p(c.T(112,'迟延')-.75,'think','worry');m.p(4.22,'pray','sad');
 const t=c.T(113);a.w(t-.53,593,1.32);p.p(t+.31,'reach','look');a.p(t+.51,'reach','neutral');
 const u=c.T(114)-1.11;
 const grip=z=>{const h=ease((z-u)/2.91);return [518+211*h,273+6*Math.sin(h*14)]};
 c.touch(p,1,t+.55,c.end+.39,grip,.32);c.touch(a,1,t+.55,c.end+.39,grip,.32);
 m.p(c.T(113,'妻子'),'reach','look');girls.forEach((q,i)=>q.p(c.T(113,'女儿')+.15*i,'reach','look'));
 p.w(u,655,2.91,{amp:.32});a.to(c.tl,u,2.91,{x:804,ph:4.5*Math.PI,stride:-52.75},'sine.inOut');a.to(c.tl,u,.3,{walk:.61});a.to(c.tl,u+2.54,.36,{walk:0});
 m.w(u+.12,505,2.91);girls.forEach((q,i)=>q.w(u+.28+i*.18,362-119*i,2.91));
});
bg(114,'g_leaving');
scene(115,115,'babel',c=>{
 c.floor();c.on(arch(c,233,Y,1.13),.13,.45,.77);
 const p=c.actor(372,229,{face:'look'}),heart=c.on(heartGold(c.svg,238,325,22),.31,.55);
 p.w(.4,737,3.18);trace(c,c.back,'M244 326Q445 403 737 274',1.49,2.08,GOLD,2.1);
 p.turn(c.tl,c.T(115,'心里')-.52,-1);p.p(c.T(115,'一部分'),'reach','worry',.73);c.move(heart,c.end-1.95,.76,{scale:1.19,svgOrigin:'238 325',yoyo:true,repeat:1});
});
words(116,118,'grace',[116,'label','改革宗论成圣'],[117,'line','神的工作遍及全人，'],[[117,'可是在今生'],'answer','今生还不完全。'],[118,'quote','每一部分都还留着一些败坏。']);
scene(119,119,'mother',c=>{
 const m=mom(c,247,{pose:'think'}),p=reader(c,687,1,231);c.floor();
 m.p(.44,'give','worry');m.w(1.38,422,1.87);m.p(3.12,'relax','sad');p.p(2.3,'carry','look',.68,{head:13});p.w(3.54,829,1.7,{amp:.2});
 m.p(c.T(119,'为什么')-.2,'think','worry');
});
paper(120,121,'letter');
paired(122,123,'g_school','同一个词  ·  两种前途',[[122,'学问'],'学问上的','在今生',[122,'学问上的']],[[122,'身后'],'身后的','在永恒里',[122,'永恒里']]);
scene(124,125,'schoolmistress',c=>{
 c.floor();const a=mom(c,186,{pose:'cross'}),p=reader(c,513,1,223),f=c.actor(798,238,{f:-1,beard:true,c:jade});
 a.p(c.T(124,'上学'),'point','neutral');p.turn(c.tl,2.18,-1);f.p(c.T(124,'不允许'),'cross','frown');p.p(3.22,'carry','worry',.74,{head:16});
 const t=c.T(125);p.turn(c.tl,t,1,.56);f.p(t+.36,'give','look');f.say(t+.83,1.24,'neutral');
 a.p(c.T(125,'怕耽误'),'think','worry');const u=c.T(125,'三十岁');
 a.w(u-.32,324,1.34);f.w(u-.18,683,1.24);a.p(u+.88,'give','look');f.p(u+1,'point','worry');p.p(u+.91,{head:-7},'wow');
 a.say(c.T(125,'催着')-.36,.97,'look');f.yes(c.end-.8);
});
scene(126,128,'sierra',c=>{
 const p=c.actor(231,254,{beard:true,pose:'think'});c.floor();p.p(c.T(126,'亚伯拉罕'),'stand','look',.61,{head:-12});p.w(3.14,374,1.64);
 trace(c,c.back,'M534 420H893',c.T(126,'根基')-.46,.83,GOLD,5);
 const arch1=arch(c,714,Y,1.14,sand);c.on(arch1,c.T(126,'城')-.48,1.73);c.sun(716,173,188,c.T(127),1.96);
 p.p(c.T(127)+.17,'pray','content',.85);p.p(c.T(128),'kneelPray','content',1.34);
});
together(126,'希伯来书 11:10','因为他等候那座有根基的城，','就是神所经营、所建造的。');
verse(129,129,'sunbeams','马太福音 6:33','你们要先求他的国和他的义，','这些东西都要加给你们了。');

// 两位家长都看向正在读书的孩子。指的方向不同。
paper(130,131,'dehooch');paper(132,132,'monica_l');
scene(133,134,'g_school',c=>{
 c.floor();const f=c.actor(178,248,{c:jade,beard:true,face:'smile'}),p=reader(c,482,1,208),m=mom(c,799,{f:-1,face:'smile'});
 f.p(.47,'give','smile');m.p(1.03,'pray','content');p.yes(1.95);p.p(2.94,'carry','smile',.66,{head:0});
 const t=c.T(134);m.fade(c.tl,t,.14,.73);f.p(t+.58,'think','look');
 const g=group(c.back);c.on(g,t+1.2,.64);
 trace(c,g,'M559 420H650V365H718V310H786V255H854V200H911',t+1.3,2.07,GOLD,4.8);
 f.p(c.T(134,'满脑子')-.5,'pointUp','grin');p.p(c.T(134,'将来'),{head:-14},'look');
});
scene(135,136,'monica_s',c=>{
 c.floor();const p=reader(c,423,1,236),m=mom(c,171);
 m.p(.34,'think','worry');m.p(2.21,'give','look');p.p(c.T(135,'读这些书'),'carry','look',.67,{head:13});
 const t=c.T(135,'认识神');trace(c,c.back,'M505 261 Q635 258 789 119',t-1.7,1.94,GOLD,2.6);
 c.sun(791,117,155,t-.37,1.25);p.p(t-.37,'give','smile',.88,{head:-13});m.p(t-.12,'pray','content');
 p.w(c.T(136),565,1.69,{amp:.2});p.p(c.end-1.51,'carry','content',.76,{head:9});
});
bg(136,'prayer');
scene(137,139,'cicero',c=>{
 c.floor();const p=reader(c,376,1,267);p.w(.41,478,1.59,{amp:.16});p.p(c.T(137,'十九岁'),'carry','look',.85,{head:16});
 p.yes(c.T(137,'西塞罗'));const t=c.T(138,'燃起');
 const g=group(c.svg);c.follow(g,u=>{const [x,y]=p.chestAt(p.st);return [x,y,4*Math.sin(3*u),.98+.056*Math.sin(u*7)]});
 path(g,'M-4 18Q-29 7 -8 -19L-8 -32Q14 -20 12 -4L19 -12Q24 17 -4 18',rust,2.6,'#ce723c');
 path(g,'M-3 17Q-12 6 1 -10Q14 16 -3 17',GOLD,2,sand);c.on(g,t-.28,.72);
 p.p(t-.33,{head:-4},'wow');p.p(c.T(138,'追寻神'),'give','smile',.85,{head:-13});c.sun(758,147,111,c.T(138,'追寻神')-.26);
 const u=c.T(139);p.p(u,'carry','neutral',.79,{head:1});p.p(u+1.4,{a1:105,e1:13},'look');p.say(c.T(139,'成了'),1.96,'smile');p.gesture(c.tl,u+2.25,1.39,.68);
});
bg(138,'lightworld');bg(139,'sermon');
scene(140,141,'calvin',c=>{
 c.floor();const p=reader(c,262,1,251);p.p(.62,'carry','look',.9,{head:19});
 const t=c.T(140,'加尔文');c.note(485,77,'加尔文',t-.27,sand,32);p.yes(t+.26);
 const folio=group(c.back);box(folio,521,154,306,214,wood,'#4f3d35',8);
 for(let j=0;j<5;j++)path(folio,'M556 '+(191+j*32)+'h'+(134+(j%2)*30),light,3.1);
 path(folio,'M741 170V352',sand,1.9);
 c.on(folio,c.T(140,'法律')-.38,.86);p.p(c.T(141),'give','neutral',.89,{head:1});
 const u=c.T(141,'塞涅卡');p.p(u,'carry','look',.75,{head:13});
 for(let j=0;j<4;j++)trace(c,folio,'M758 '+(224+17*j)+'h'+(53-7*j),u+.26*j,.63,GOLD,2.2);
 p.p(c.end-1.74,{a1:85,e1:5,head:0},'smile',.76);
});
words(142,144,'study',[142,'label','加尔文  ·  《基督教要义》  ·  大意'],[143,'line','神的灵是真理唯一的源头。'],[[143,'无论'],'line','无论真理在哪里出现，'],[144,'answer','我们都不会拒绝它，也不会轻看它。']);
words(145,145,'schoolmistress',[145,'label','学问和次序'],[145,'line','学问不是问题，次序才是问题。'],[[145,'神可以'],'line','神可以用学问，'],[[145,'可是'],'key','学问代替不了神。']);
scene(146,147,'letter',c=>{
 c.floor();const p=reader(c,464,1,257);p.p(.41,'carry','look',.79,{head:13});p.p(2.32,{head:0},'worry');
 p.p(c.T(146,'猜测')-.68,'carry','neutral',.62,{head:15});p.p(c.T(147,'跳过')-.31,'give','look');p.p(c.T(147,'喜欢')-.46,{head:-4},'smile',.62);
});
together(146,'忏悔录  ·  卷二第三章','这是据我记忆所及，回想父母的性情，','作如此猜测。');
point(148,149,'oldman','回想父母的性情','这是凭着记忆猜的。','我不敢说我一定对。',[149,'不敢说']);
// 四块拼片来自同一幅家屋图。再次拼合时，错开一段屋顶。
scene(150,151,'artofpainting',c=>{
 const x=500,y=248;
 const points=[
   ['M-171 -118H0V0H-171Z','M-146 -15L-34 -88L0 -66 M-100 -40V0'],
   ['M0 -118H171V0H0Z','M0 -66L81 -15M41 -38V0M56 -36V-95H86V-51 M91 0Q121 -67 153 0'],
   ['M-171 0H0V118H-171Z','M-100 0V78H0M-57 78V26H-16V78M-145 80H0'],
   ['M0 0H171V118H0Z','M41 0V78H0M0 80H142 M122 78V21M91 0Q122 56 153 0']
 ];
 const t=c.T(150,'不是录像'),u=c.T(151,'重新拼'),v=c.T(151,'会走样');
 points.forEach(([outline,art],j)=>{
  const g=group(c.svg);path(g,outline,sand,1.8,'#262a30');path(g,art,GOLD,4.3);
  const dx=(j%2?1:-1)*(j<2?83:68),dy=(j<2?-1:1)*26;
  c.follow(g,z=>{
   const apart=ease((z-t+.39)/1.09)-ease((z-u+.32-j*.09)/.93);
   const skew=j===1?ease((z-v+.69)/.64):0;
   return [x+apart*dx+skew*13,y+apart*dy-skew*13,(j%2?1:-1)*apart*8+skew*4];
  });
 });
 c.note(500,61,'回  忆',.28,sand,31);
});
point(152,152,'portrait','奥古斯丁的谦卑','说别人的动机，','要留一点余地。',[152,'要留']);
verse(153,154,'lightworld','哥林多前书 4:5  节选','所以，时候未到，什么都不要论断，','只等主来，他要照出暗中的隐情，','显明人心的意念。');
scene(155,156,'dehooch',c=>{
 c.floor();const p=c.actor(470,235,{pose:'think',face:'look'}),f=c.actor(181,264,{c:jade,beard:true,face:'neutral',appear:.57}),m=mom(c,788,{f:-1,appear:1.02});
 p.turn(c.tl,1.42,-1);p.p(c.T(156),'point','neutral');p.say(c.T(156,'说出'),1.54,'worry');f.p(c.T(156,'不足'),'bow','sad');
 const t=c.T(156,'承认');p.p(t-.51,'relax','worry',.6);p.turn(c.tl,t+.09,1,.48);m.p(t+.51,'give','sad');p.p(t+1.15,'bow','sad',.88);f.p(c.end-1.67,'relax','look');
});
paper(157,157,'games');
words(158,158,'g_school',[158,'line','功课上抓得紧，'],[[158,'品行'],'answer','品行上放了松。']);
scene(159,159,'samuel',c=>{
 c.floor();const p=c.child(331,193,{pose:'kneel1',face:'look'}),q=c.actor(683,264,{beard:true,f:-1,pose:'bow',face:'sad'});
 c.sun(186,131,122,.52);p.turn(c.tl,.71,-1);p.p(1.42,'kneelPray','content');p.p(c.T(159,'神对'),'stand','look',.92);p.turn(c.tl,c.T(159,'说起')-.38,1);q.p(c.end-1.19,'face','sad',.75);
});
verse(160,160,'bible','撒母耳记上 3:13','我曾告诉他必永远降罚与他的家，','因他知道儿子作孽，自招咒诅，','却不禁止他们。');
scene(161,161,'david',c=>{
 c.floor();const p=c.actor(237,248,{beard:true,face:'tired'}),q=c.actor(839,239,{hair:true,f:-1});
 const cap=group(c.back,530,245);path(cap,'M-48 -23L-17 -2L0 -42L23 -2L50 -23L39 24H-41Z',GOLD,4,'#73552e');path(cap,'M-40 9H39',sand,3);
 box(c.back,462,270,135,150,wood,shadow);p.turn(c.tl,1.13,-1);q.w(1.37,681,1.69);q.p(c.T(161,'想篡位')-.36,'reach','look');
});
verse(162,162,'solomon','列王纪上 1:6  节选','他父亲素来没有使他忧闷，','说：“你是做什么呢？”');
scene(163,164,'rebuke',c=>{
 c.floor();const f=c.actor(312,251,{beard:true,face:'worry'}),p=childA(c,603,{face:'smile'});
 const q=c.say(317,86,305,312,145,'你在做什么呢？',.64,sand,'think');
 f.p(1.39,'reach','look');p.w(c.T(164)-.34,837,3.05);c.off(q,c.T(164),.72);
 f.p(c.T(164),'relax','sad',.81);f.p(c.T(164,'很像爱'),'think','worry');f.p(c.T(164,'其实'),'bow','sad',1.16);
});
paper(165,166,'snowstorm');
words(167,167,'rainy',[167,'label','第二章开头  ·  第三章结尾'],[167,'big','雾']);
scene(168,170,'study',c=>{});
point(171,172,'study','诗篇 73:7  ·  拉丁文译本大意','奥古斯丁读到的经文','罪恶从肥胖里长出来。',172);
verse(173,174,'bible','诗篇 73:7  ·  和合本','他们的眼睛因体胖而凸出，','他们所得的，过于心里所想的。');
scene(175,176,'breakfast',c=>{
 c.floor();const p=c.actor(289,253,{pose:'carry',face:'happy',beard:true});
 box(c.back,416,297,288,16,wood,shadow);for(const x of [438,667])box(c.back,x,313,15,107,wood,shadow);
 for(let j=0;j<3;j++){
  const g=group(c.back,461+89*j,292);path(g,'M-38 -11Q-22 -59 0 -41Q31 -50 38 -11Z',sand,2.8,'#805534');
  path(g,'M-41 -10H41L29 3H-29Z',light,3,shadow);c.on(g,.46+j*.38,.72);
 }
 p.p(c.T(175,'太饱'),'relax','content',.84,{lean:-8,head:-8});p.p(c.T(175,'心就'),'think','worry');p.p(c.T(176),'stand','look',.76,{head:-17});c.sun(736,124,146,c.T(176,'会散'),1.48);p.p(c.end-1.85,'pray','content',.87);
});
bg(176,'sunbeams');
verse(177,178,'dawn','哥林多后书 4:6','那吩咐光从黑暗里照出来的神，','已经照在我们心里，','叫我们得知神荣耀的光显在耶稣基督的面上。');
words(179,179,'study',[179,'label','卷二第三章'],[179,'key','三句话']);
words(180,181,'games',[180,'label','一  ·  人群里的颠倒'],[[180,'善恶'],'line','坏事成了面子，纯洁成了笑柄。'],[181,'answer','怕显得太纯洁，竟编起丑事来。']);
scene(182,183,'babel',c=>{
 c.floor();c.on(arch(c,218,Y,1.04),.11,.59,.56);const p=childA(c,553,{face:'look'});
 const mud=oval(c.back,709,Y-6,143,16,wood,2,'#694638');c.on(mud,.28,.42);
 p.p(c.T(182,'烂泥')-.47,'squat','look');const t=c.T(182,'闻起来');
 for(let j=0;j<3;j++)trace(c,c.back,'M'+(677+j*53)+' 400q-47 -55 -3 -104t-9 -71',t-.44+j*.22,1.35,GOLD,2.8);
 p.p(t+.23,'stand','content',.84,{head:-13});p.turn(c.tl,c.T(183)+.16,-1);p.p(c.T(183,'敌人'),'tense','worry');p.p(c.T(183,'里面'),'think','worry');c.pulse(p,c.T(183,'极易'));p.p(c.end-1.04,'bow','sad');
});
together(182,'二  ·  巴比伦的广场','外面有无形的敌人，里面也有极易受诱惑的心。');
scene(184,185,'monica_l',c=>{
 c.floor();const a=mom(c,232),p=reader(c,509,1,222),f=c.actor(805,261,{f:-1,beard:true,c:jade});
 a.p(.74,'give','look');p.p(c.T(184,'学业'),'carry','smile',.59,{head:0});f.p(c.T(184,'学业'),'open','grin');
 const t=c.T(184,'放松');a.p(t,'relax','sad');f.p(t+.4,'relax','look');p.turn(c.tl,t+.56,-1);p.p(t+1.25,'carry','look',.63,{head:19});
 const u=c.T(185);f.fade(c.tl,u,0,.81);p.fade(c.tl,u,0,.81);c.on(arch(c,185,Y,.92),u,.62,.47);a.w(u+.17,424,2.54,{amp:.39});a.turn(c.tl,u+3,-1);a.p(u+3.58,'think','worry');
 a.p(c.T(185,'次序')-.33,'pray','content',.95);
});
together(184,'三  ·  父母的盼望','学问不是问题，次序才是问题。');
words(186,186,'oldman',[186,'line','最后，我也问自己……']);
question(187,188,'portrait',[187,'在我身边的圈子里，'],[[187,'做什么事'],'做什么事会被人笑太单纯？'],[188,'我有没有为了不被笑，装得比自己更坏？']);
scene(189,189,'pears',c=>{
 c.floor();const p=childA(c,182),tree=treeG(c.back,672,Y,285);c.on(tree.g,.21,.64);
 const fruit=group(c.back,586,234);path(fruit,'M0 -22C-13 -21 -8 -8 -21 4C-43 38 45 38 20 4C10 -8 12 -20 0 -22Z',GOLD,3,'#928345');path(fruit,'M0 -22Q-1 -35 12 -41M5 -33Q-28 -44 -25 -20Q-10 -18 5 -33Z',leaf,3,'#56683d');
 p.w(.31,452,2.59);p.p(c.T(189,'有名的')-.4,'think','look',.84,{head:-9});p.p(c.end-1.12,'reach','look',.69,{a1:104,e1:10});
 c.note(503,76,'下次  ·  第四章',.21,sand,31);
});
book(190,192,'pears','卷二 · 第四章','主，你的法律惩罚偷窃。这法律刻在人心中，连罪恶也不能把它磨灭。');
