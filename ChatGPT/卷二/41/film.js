// 卷二 · 第七章。书页按正文落字，讲解和人物的动作跟着口播走。
const honey='#f2ce85',jade='#9dc8b5',clay='#d98970',night='#222731',walnut='#684734';
const page=(a,b,art)=>book(a,b,art,'卷二 · 第七章',bookText.slice(a,b+1).join(''));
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
// 果皮上的两点褐斑和卷向右的叶子，承接上一章。
function pear(parent,x=0,y=0,k=1,r=0){
 const g=group(parent,x,y,r,k);
 path(g,'M-1 -17Q-4 -27 4 -35',wood,2.4);
 path(g,'M0 -26Q5 -42 21 -33Q12 -21 0 -26Z',leaf,1.6,'#47694b');
 path(g,'M1 -20C-8 -22 -8 -11 -14 -3C-26 11 -13 22 0 20C18 23 24 6 13 -4C6 -13 10 -19 1 -20Z',honey,1.9,'#93823f');
 path(g,'M-8 -5Q-16 3 -10 9',light,1.7);
 dot(g,9,8,1.8,walnut);dot(g,4,12,1.3,walnut);
 return g;
}

// 开场。读者停在第六章，在书中看到的仍然是那只梨。
scene(0,1,'study',c=>{
 c.floor(95,846);
 const p=reader(c,284);p.p(.19,'give','smile');p.say(.68,1.04);
 p.p(2.14,'carry','look',.78,{head:21});
 const a=c.T(1,'第六章');
 c.on(pear(c.back,665,246,3.47,-9),a-.62);
 c.note(664,365,'第六章',a,honey,32);
 p.p(a+.62,{lean:8,head:11},'neutral',.88);
});bg(1,'pears');
scene(2,3,'vanitas',c=>{
 c.floor(206,796);
 const p=c.actor(500,270,{pose:'think',face:'worry',extra:{head:11}});
 p.p(c.T(2,'那句话')-.52,'tense','sad',.73,{lean:10,head:19});
 p.p(c.T(3,'读到')-.2,'face','sad',.83);
 p.shakeBody(c.tl,c.T(3,'喘')-.28,1.24,.59,2.4);
});
together(2,'第六章  ·  回顾','竟只为犯法而犯法。');
scene(4,5,'eternity',c=>{
 c.floor(115,851);
 const p=reader(c,362,274,{face:'sad'});
 const a=c.T(4,'停在这里'),b=c.T(5,'第七章');
 p.p(a-.18,{lean:11,head:17},'worry',.91);
 p.p(c.T(4,'绝望')-.57,{a1:29,e1:63,a2:27,e2:65},'sad');
 c.sun(704,191,157,b-.72,1.81);
 p.p(b-.43,'give','look',1.01,{head:-12});
 c.note(700,205,'第七章',b-.33,light,39);
 p.p(c.T(5,'罗马书')-.66,'carry','content',.83,{head:11});
});bg(5,'dawn');
verse(6,7,'bible','罗马书 7:24–25  ·  节选','我真是苦啊！','谁能救我脱离这取死的身体呢？','感谢神，靠着我们的主耶稣基督就能脱离了。');bg(7,'sunbeams');
words(8,10,'hands',[8,'label','第七章  ·  六句'],[[8,'两件事'],'line','要感谢神的两件事'],[9,'answer','赦免了我犯过的罪'],[[10,'神拦住'],'answer','拦住我去犯本来可能犯的罪']);bg(10,'avenue');
words(11,11,'study',[11,'label','忏悔录  ·  卷二'],[11,'main','通读第七章']);
page(12,12,'angelus');page(13,13,'grace');page(14,15,'sunrise');page(16,16,'sea');
page(17,18,'bible');page(19,20,'easter');page(21,22,'avenue');
page(23,23,'doctor');page(24,25,'sunbeams');

// 两种人。先把书的前四句和后两句分开，再去看开头的“一无忧惧”。
words(26,27,'study',[26,'label','前四句  ·  自己的感恩'],[27,'line','神赦免了我犯的罪，'],[[27,'也阻拦'],'answer','也阻拦了我没有犯的罪。']);
scene(28,30,'doctor',c=>{
 c.floor(141,844);
 const p=c.actor(305,250,{pose:'pray',face:'content',f:-1});
 const b=c.T(28,'转过来'),d=c.T(29,'同一位');
 p.turn(c.tl,b-.23,1,.62);p.p(b+.39,'give','look');
 const q=c.actor(711,239,{f:-1,pose:'stand',face:'neutral',appear:b+.64});
 p.say(c.T(29)+.04,1.38,'neutral');
 q.p(c.T(29,'没有生')-.61,'think','look');
 p.p(d-.47,'pray','smile',.81);q.p(d+.29,'pray','content',.83);
 c.sun(500,125,124,d-.48);
 p.yes(c.T(30)+.24);
});bg(30,'study');
together(28,'后两句  ·  对读者说','你们没有生这样的病，','也是同一位医生的恩典。');
page(31,31,'prayer');
scene(32,33,'v_youth',c=>{
 c.floor(128,817);
 const p=reader(c,286);p.p(.26,'give','look');p.p(c.T(32,'回想')-.31,'carry','neutral',.72,{head:22});
 c.note(684,122,'情欲',c.T(33)-.61,light,30);
 c.note(684,211,'偷窃',c.T(33,'偷窃')-.45,light,30);
 c.note(684,300,'只为犯法而犯法',c.T(33,'只为犯法')-.54,clay,33);
 p.p(c.T(33,'偷窃')+.11,{lean:6,head:8},'worry');
});bg(33,'pears');
together(32,'第七章  ·  第一句','一无忧惧');
scene(34,35,'eternity',c=>{
 c.floor(184,820);
 const p=c.actor(467,273,{face:'worry',pose:'tense',extra:{lean:8}});
 p.p(c.T(34,'害怕')-.6,'face','sad');
 const t=c.T(35,'没有惧怕'),u=c.T(35,'赦免');
 p.p(t-1.04,'pray','look',1.05,{head:6});c.sun(704,147,169,u-1.23);
 p.p(u-.81,'relax','content',.91,{head:-13});
});bg(35,'sunrise');

function folder(g,x,y,k=1){
 const f=group(g,x,y,0,k);
 path(f,'M-90 -58H-21L-9 -45H90V61H-90Z',wood,2.5,'#8c6540');
 panel(f,-83,-35,166,90,light,'#d9c397',3);
 for(const a of [-20,-4,12])path(f,'M-67 '+a+'h113',walnut,2);
 path(f,'M-91 -3L-70 -10H91L86 62H-87Z',honey,2.7,'#805636');
 return f;
}
scene(36,37,'geographer',c=>{
 const g=folder(c.back,500,235,2);
 c.on(g,.25,.61);
 c.note(500,100,'犯罪时不满十八周岁',c.T(36,'不满')-.68,light,31);
 const stamp=group(c.svg,505,286,-8);
 panel(stamp,-57,-26,114,52,clay,'#47241d',3,4);
 c.note(0,11,'封存',.01,clay,34,stamp);
 c.on(stamp,c.T(37,'封存')-.34,.28);
 c.move(stamp,c.T(37,'封存')-.41,.3,{scale:.9,svgOrigin:'0 0'},'power3.out');
 c.note(500,415,'被判处五年有期徒刑以下刑罚',c.T(37,'五年')-.52,light,28);
});
together(36,'《中华人民共和国刑事诉讼法》第二百八十六条','未成年人犯罪记录封存');
scene(38,39,'avenue',c=>{
 c.floor();
 const p=c.actor(419,229,{f:-1,hair:true,face:'look'});
 const cab=group(c.back,712,256);
 panel(cab,-142,-156,284,319,wood,walnut,7,4);
 for(const y of [-138,54]){
  panel(cab,-123,y,246,86,wood,'#48332c');panel(cab,-33,y+29,66,24,honey,walnut);
 }
 panel(cab,-123,-39,246,80,wood,'#241b1c');
 const file=folder(cab,0,-19,.76),seal=group(cab,1,-3,-7);
 c.note(0,8,'封存',.01,clay,22,seal);
 const drawer=group(cab);
 panel(drawer,-123,-39,246,80,wood,'#48332c');panel(drawer,-33,-10,66,24,honey,walnut);
 const b=c.T(38,'重新'),t=c.T(39,'记录');
 p.w(b-.46,207,2.29);p.p(b-.26,{head:-8},'smile');
 c.sun(119,149,132,b-.81);p.turn(c.tl,t-.86,1,.47);p.p(t-.14,'think','look');
 c.move(drawer,t-.54,.85,{y:109,opacity:.08});
 c.move(file,t+.35,.82,{y:-37});c.move(seal,t+.35,.82,{y:-21});
 p.p(c.T(39,'赦免')-.52,'relax','neutral',.67,{head:-7});
});bg(39,'letter');
scene(40,40,'sea',c=>{
 const rock=group(c.back,500,115);
 path(rock,'M-49 -13L-21 -40L24 -32L48 5L17 35L-34 29Z',wood,2.6,'#635953');
 c.note(0,11,'罪',0,light,32,rock);
 const t=c.T(40,'投入');
 for(let i=0;i<5;i++){
  const g=group(c.svg,0,208+i*45);
  path(g,'M100 0q50 -25 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0',i<2?sky:'#6593b7',3.5);
  c.move(g,.1,1.75,{x:i%2?26:-26,yoyo:true,repeat:2});
 }
 c.move(rock,t-.86,1.33,{y:371,rotation:38},'power2.in');
 c.off(rock,t+.05,.46);
});
together(40,'弥迦书 7:19  ·  节选','又将我们的一切罪投于深海。');
verse(41,41,'sierra','诗篇 103:12','东离西有多远，','他叫我们的过犯离我们也有多远！');
scene(42,42,'angelus',c=>{
 c.floor(85,911);
 const p=c.actor(485,268,{pose:'relax',face:'neutral'});
 const a=c.T(42,'回头'),u=c.T(42,'不再');
 p.turn(c.tl,a-.38,-1,.62);
 c.on(pear(c.back,258,280,2.03,-12),a-.09);
 p.p(c.T(42,'羞愧')-.55,'bow','sad',.64);p.blush(c.tl,c.T(42,'羞愧'),.41);
 p.p(u-.33,'stand','content',.8,{head:-4});
});
verse(43,43,'bible','罗马书 8:1','如今，那些在基督耶稣里的就不定罪了。');

// 报答。第一回是空手提问，第二回手里多了一只杯。
function cup(g,k=1){
 const b=group(g,0,0,0,k);
 path(b,'M-19 -38H19Q18 -14 0 -12Q-18 -14 -19 -38Z',honey,2.6,'#875c36');
 oval(b,0,-38,19,4.2,honey,2,'#4a332d');
 path(b,'M0 -12V8L-12 13H12L0 8M-14 -31L-11 -25',honey,2.6);
 return b;
}
words(44,45,'angelus',[44,'label','第一句  ·  后半句'],[[44,'主啊'],'line','主啊，我怎样报答你的恩泽？'],[[45,'诗篇'],'call','诗篇  ·  第一百一十六篇']);
scene(46,47,'ninth',c=>{
 c.floor(128,864);
 const p=c.actor(458,279,{face:'tired',pose:'kneel',extra:{lean:12,head:14}});
 const t=c.T(46,'救出来');c.sun(680,135,141,t-.77);
 p.p(t-.8,'kneelPray','look',.88,{head:-10});p.p(c.T(47)-.3,'kneelUp','look',.81);
 p.say(c.T(47,'拿什么')-.09,1.5,'look');
});bg(47,'sunbeams');
together(46,'诗篇 116:12','我拿什么报答耶和华向我所赐的一切厚恩？');
scene(48,49,'grace',c=>{
 c.floor(163,841);
 const p=c.actor(444,277,{pose:'carry',face:'neutral',extra:{head:14}});
 const held=group(p.root);cup(held,1.08);p.hold(held,1);
 c.on(held,c.T(48,'下一节')-.27);
 const t=c.T(49,'举起');
 p.p(t-.42,'reachUp','look',1.03,{a1:126,e1:9,a2:75,e2:32,head:-21});
 c.sun(525,137,136,t+.2);p.say(c.T(49,'称扬')-.05,1.02,'content');
});
together(48,'诗篇 116:13','我要举起救恩的杯，称扬耶和华的名。');
scene(50,51,'zurbaran',c=>{
 c.floor(160,816);
 const p=c.actor(433,266,{pose:'shrug',face:'look'});
 const offered=group(c.svg),t=c.T(50,'接过'),u=c.T(50,'呼求'),v=c.T(51,'接受');
 cup(offered,1.2);c.on(offered,t-1.68,.71);c.sun(687,160,142,t-1.68);
 p.p(t-.97,'reach','look',.69);c.touch(p,1,t-.66,t+.59,()=>[515,239]);
 c.follow(offered,s=>s<t?mix([663,162],[515,239],ease((s-t+1.43)/1.43)):wrist(p));
 p.p(t+.38,'carry','smile',.76,{head:11});
 p.p(u-.45,{head:-18,lean:0,a1:82,e1:16},'look');p.say(u+.17,.93,'content');
 p.p(c.T(51,'还不起')-.47,'carry','neutral',.79,{head:14});
 p.p(v-.57,{a1:47,e1:75,a2:40,e2:80,head:-8},'smile',.7);
 p.p(c.T(51,'感谢')-.16,{lean:14,head:13},'content',.77);
});bg(51,'prayer');

// 一张童年时的车票，接到五十年后电视演播厅里的一排椅子。
function ticket(g,x,y,k=1,r=0){
 const a=group(g,x,y,r,k);
 path(a,'M-136 -64H136V-15A15 15 0 0 0 136 15V64H-136V15A15 15 0 0 0 -136 -15Z',honey,2.6,'#53402f');
 panel(a,-120,-49,240,98,wood,'none',3,1.65);
 const seam=path(a,'M68 -64V64',wood,2);seam.setAttribute('stroke-dasharray','4 6');
 return a;
}
scene(52,53,'station',c=>{
 const a=ticket(c.back,357,246,1.34,-5);c.on(a,0);
 c.note(-26,-9,'1939',.12,honey,33,a);c.note(-26,28,'儿童车票',.51,light,24,a);
 c.note(94,10,'英',.77,honey,25,a);
 c.note(722,202,'尼古拉斯·温顿',c.T(52,'尼古拉斯')-.8,honey,31);
 c.note(722,278,'六百多个孩子',c.T(53,'六百')-.57,light,29);
 c.note(292,393,'捷克',c.T(53,'捷克')-.49,light,25);
 trace(c,c.back,'M348 382Q502 362 646 382L631 371',c.T(53,'捷克')-.15,1.07);
 c.note(708,393,'英国',c.T(53,'英国')-.44,light,25);
});bg(53,'rain');
words(54,54,'letter',[54,'label','孩子们逃过了屠杀'],[[54,'将近'],'line','将近五十年'],[[54,'几乎'],'quote','他几乎没有对人提起。']);
function seat(g,x){
 const a=group(g,x,Y);
 panel(a,-40,-117,73,76,wood,'#643f37',10);
 panel(a,-41,-47,95,13,honey,'#765043',6);
 path(a,'M-32 -34V0M44 -34V0',wood,4);
 return a;
}
function audience(c,startStanding){
 c.floor(37,965);
 const middle=seat(c.back,500);panel(middle,-58,-100,114,44,honey,night,5);
 c.note(0,-69,'温顿',.05,honey,26,middle);
 const guests=[];
 for(const [k,x] of [90,220,350,650,780,910].entries()){
  seat(c.back,x);const h=[183,193,185,190,184,195][k];
  const p=c.actor(x,h,{f:k<3?1:-1,pose:startStanding?'stand':'sit',face:startStanding?'smile':'neutral',dress:k===1||k===4,beard:k===3,c:k%2?light:sky});
  guests.push(p);
 }
 return guests;
}
scene(55,57,'cafe',c=>{
 const guests=audience(c,false);
 const t=c.T(56,'请站起来');
 const cap=c.note(500,68,'1988 年  ·  英国电视演播厅',.02,honey,29);
 const q=c.T(56,'在场');c.off(cap,q-.72);
 c.note(500,64,'在场有没有被温顿先生救过的人？',q-.48,light,29);
 c.note(500,119,'请站起来。',t-.44,honey,32);
 for(const [k,p] of guests.entries()){
  const up=t+.77+[.75,.29,.06,.51,.22,.98][k];
  p.p(q+.17*k,{head:-7},'look');
  p.p(up-.42,{lean:15,head:3},'neutral',.43);
  p.p(up,'stand','smile',.95);
 }
});
scene(58,59,'angelus',c=>{
 const guests=audience(c,true);
 const a=c.T(58,'让他看见'),b=c.T(59,'谢谢');
 for(const [k,p] of guests.entries()){
  p.p(.45+.23*k,{head:-6},'neutral');p.p(a-.41+.08*k,'give','smile',.61);
  p.p(b-.33+.1*k,'bow','content',.72);
 }
});
together(58,'重逢  ·  讲者转述','我们活下来了，谢谢你。');

// 西门家里的筵席。只画桌上的器物、眼泪与头发。
page(60,60,'hands');
words(61,61,'grace',[61,'label','三个动词'],[[61,'热爱',-.38],'term','热爱'],[[61,'感谢',-.41],'term','感谢'],[[61,'歌颂',-.67],'term','歌颂']);
scene(62,63,'zurbaran',c=>{
 const a=group(c.back,270,263);
 path(a,'M-160 39H162M-140 47H147M-120 47V155M136 47V155',wood,4.2);
 const wine=group(a,-78,13);cup(wine,1.94);
 oval(a,46,23,68,14,light,2.9,'#805d3f');
 path(a,'M-6 16Q33 -46 92 16Q47 36 -6 16Z',honey,2.6,'#836444');
 path(a,'M18 -1L32 6M36 -7L50 1M55 -4L67 3',honey,2.4);
 c.on(a,.16);
 const u=c.T(63,'眼泪'),v=c.T(63,'头发'),b=group(c.svg,674,348);
 for(let j=0;j<3;j++){
  const d=group(b,(j-1)*43,-171);
  path(d,'M0 -14Q-19 9 0 13Q19 9 0 -14Z',sky,1.8,'#577d98');
  c.on(d,u-.61+j*.21,.23);c.move(d,u-.51+j*.21,.79,{y:-9},'power2.in');c.off(d,u+.15+j*.21,.32);
 }
 const pool=oval(b,0,0,82,10,sky,2.7,'#3e5b75');
 c.on(pool,u+.11,.54);
 const hair=group(b,-100);
 for(let j=0;j<9;j++)path(hair,'M'+(12+j*4)+' -134Q-20 -41 '+(j*7)+' -5Q'+(49+j*3)+' 13 '+(90+j*5)+' -2',j%2?honey:wood,2.1);
 c.on(hair,v-.44,.25);c.move(hair,v-.28,1.07,{x:54});c.off(pool,v+.12,.75);c.off(hair,v+.84,.54);
 c.note(685,270,'西门看不起她',c.T(63,'西门')-.44,light,30);
});
together(62,'路加福音 7:36–39  ·  讲述','在法利赛人西门家里');
verse(64,65,'bible','路加福音 7:47','所以我告诉你，她许多的罪都赦免了，','因为她的爱多。','但那赦免少的，他的爱就少。');
scene(66,66,'prayer',c=>{
 c.floor(195,814);
 const p=c.actor(463,271,{pose:'kneelPray',face:'sad'});
 const t=c.T(66,'所以');c.pulse(p,t-.25);
 p.p(t-.36,'kneelUp','content',.92);c.sun(680,131,138,t-.5);
});
together(66,'如许罪恶','这么多的罪，所以有这么多的爱。');
words(67,68,'dewitte',[67,'label','海德堡要理问答'],[68,'quote','一　人的罪和苦难'],[[68,'第二'],'quote','二　神的拯救'],[[68,'第三'],'answer','三　感恩']);
words(69,70,'bible',[69,'label','海德堡要理问答  ·  第八十六问大意'],[69,'line','为什么要行善？'],[[69,'救赎'],'quote','基督用他的血救赎了我们，'],[70,'quote','又借着他的灵更新了我们。'],[[70,'一生'],'answer','一生的行为都在表达感谢。']);bg(70,'hands');
scene(71,72,'money',c=>{
 c.floor(136,865);
 const p=c.actor(426,260,{pose:'carry',face:'neutral'});
 const g=group(p.root);p.hold(g,1,0,-14);
 oval(g,0,0,17,17,honey,2.4,'#a86f38');oval(g,0,0,12,12,wood,1.5);
 const t=c.T(71,'付钱'),u=c.T(72,'白白'),v=c.T(72,'谢谢');
 c.on(g,t-1.08);p.p(t-.84,'give','look');p.p(c.T(71,'买')-.32,'carry','neutral');
 c.off(g,u-1.16);c.sun(681,166,143,u-.99);p.p(u-.76,'give','smile',.91,{head:-11});
 p.p(v-.56,'bow','content',.77);p.say(v-.15,.47,'content');
});bg(72,'sunbeams');

// 第三句之一。融冰与云雾交给整幅手绘，经文独立留一页。
page(73,75,'dawn');
words(76,76,'sea',[76,'label','第三句  ·  第一节'],[[76,'我的罪恶'],'line','我的罪恶所以云消雾散，'],[[76,'都出于'],'answer','都出于你的恩典与慈爱。']);
scene(77,78,'sierra',c=>{});
verse(79,80,'bible','以赛亚书 44:22','我涂抹了你的过犯，像厚云消散。','我涂抹了你的罪恶，如薄云灭没。','你当归向我，因我救赎了你。');
scene(81,81,'sunrise',c=>{
 const t=c.T(81,'出来'),u=c.T(81,'雾就');
 const sun=c.sun(499,204,176,t-.57,1.56,.67);
 c.move(sun,.12,2.4,{y:'-=78'});const mist=group(c.svg);
 for(let j=0;j<7;j++){
  const ribbon=group(mist,0,113+j*29);
  path(ribbon,'M159 0Q351 -31 546 -4T841 -7',j%2?sky:light,9-j);
  c.move(ribbon,t-.22,3.18,{x:j%2?-106:114});
 }
 c.off(mist,u-.41,2.11);
 const p=c.actor(391,179,{face:'neutral',pose:'stand',extra:{head:-16}});
 p.p(u+.74,'relax','content',1.05,{head:-22});
});

// 第二节。拦在前面的东西看得见，门后的那一念仍在。
words(82,83,'hands',[82,'label','第三句  ·  第二节'],[[82,'而我'],'line','而我所以能避免不犯，'],[[82,'也出于'],'answer','也出于你的恩赐。']);
paired(84,84,'prayer','两种祷告',[[84,'犯过'],'犯过的罪','求赦免',[84,'求赦免']],[[84,'没有犯'],'没有犯过的罪','感谢神',[84,'感谢神',-.69]]);
function palace(g,x,y){
 const a=group(g,x,y);
 path(a,'M-170 0V-186H-126V-157H-89V-186H-51V-224H51V-186H89V-157H126V-186H170V0Z',wood,3,'#614337');
 for(const k of [-125,125]){
  panel(a,k-16,-111,32,58,honey,night,13);
  path(a,'M'+k+' -108v54',wood,2);
 }
 path(a,'M-61 0V-96Q-61 -145 0 -159Q61 -145 61 -96V0Z',honey,3,night);
 path(a,'M-51 0V-95Q-51 -139 0 -149Q51 -139 51 -95V0',wood,2.5);
 return a;
}
scene(85,86,'carthage2',c=>{
 c.floor(69,915);const gate=palace(c.back,698,Y);
 c.note(698,144,'基拉耳',c.T(85,'基拉耳')-.51,honey,34);
 c.note(226,151,'亚伯拉罕',c.T(85,'亚伯拉罕')-.54,light,29);
 c.note(226,227,'撒拉',c.T(86,'撒拉')-.5,light,30);
 const a=c.T(86,'妹妹'),u=c.T(86,'接进');
 const word=c.note(226,301,'“妹妹”',a-.49,clay,30);
 c.off(word,u-1.38);
 trace(c,c.svg,'M299 228Q505 211 640 348l-10 -25',u-1.11,1.31,jade,3.5);
 c.note(698,352,'宫里',u-.31,jade,27);
});
together(85,'创世记 20:1–2  ·  讲述','亚伯拉罕称妻子撒拉为妹妹。');
verse(87,88,'starry','创世记 20:6  ·  节选','我知道你作这事是心中正直，','我也拦阻了你，免得你得罪我，','所以我不容你沾着她。');bg(88,'bible');
scene(89,90,'carthage2',c=>{
 c.floor(198,801);const a=palace(c.back,500,Y);
 const brace=group(c.svg,500,275);
 panel(brace,-85,-12,170,24,honey,'#b08b4e',5);
 const sockets=group(c.svg,500,336);
 for(const k of [-71,71])panel(sockets,k-8,-20,16,40,wood,walnut,3);
 c.on(sockets,.05);c.on(brace,.09,.29);c.move(brace,.19,.92,{y:336},'power2.in');
 c.note(500,83,'亚比米勒',c.T(89,'亚比米勒')-.38,light,29);
 trace(c,c.svg,'M410 317V355H590V317',c.T(90,'神拦住')-.96,1.34,honey,4);
});
together(89,'创世记 20:6  ·  节选','我也拦阻了你，免得你得罪我。');
words(91,92,'letter',[91,'label','加尔文  ·  大意'],[[91,'没有重生'],'quote','在没有重生的人身上，'],[92,'line','神也常常用他的护理，'],[[92,'勒住'],'answer','勒住人败坏的本性。']);
scene(93,93,'philosopher',c=>{
 c.floor(146,845);
 const p=c.actor(380,254,{pose:'tense',face:'angry'});
 const dark=c.follow(group(c.svg),()=>p.chestAt(p.st));
 heartG(dark,0,0,26,{op:1,fill:'#6d3733',c:clay,w:2.9});c.on(dark,.16);
 path(dark,'M-5 -15L3 -5L-4 1L5 13',clay,2);
 const t=c.T(93,'普遍恩典'),u=c.T(93,'约束');
 const g=group(c.back,582,420);
 panel(g,-9,-208,18,208,wood,walnut,3);
 panel(g,-119,-193,235,25,honey,'#805939',4);
 for(let j=0;j<5;j++)path(g,'M'+(-102+j*44)+' -188l12 15',wood,4.6);
 c.on(g,t-1.02);p.p(t-.74,'stand','frown');
 p.p(u-.93,'reach','angry',.72);c.touch(p,1,u-.71,c.end+.3,()=>[463,239]);
});
together(93,'普遍恩典','人的行为受到约束，','里面却还没有洁净。');

// 第三节。受试者看得见仪器，却看不见隔壁。两处房间用实墙隔开。
words(94,94,'vanitas',[94,'label','第三句  ·  第三节'],[[94,'我能'],'line','我能为罪恶而爱罪恶，'],[[94,'那么'],'answer','那么还有什么干不出来呢？']);
scene(95,96,'pears',c=>{
 c.floor(157,868);const p=c.actor(432,239,{hair:true,face:'neutral'});
 const fruit=group(p.root);pear(fruit,0,-18,.99,-16);p.hold(fruit,1);c.on(fruit,.29);
 p.p(.52,'carry','look',.73,{head:18});
 const t=c.T(96,'只为犯法');
 p.p(t-.58,'give','worry',.82,{head:9});p.p(c.T(96,'什么事')-.38,'carry','sad',.64,{head:17});
});
together(95,'第六章的自问','只为犯法而犯法');
words(97,97,'schoolmistress',[97,'label','1961 年  ·  耶鲁大学'],[[97,'心理学家'],'line','米尔格拉姆的服从实验']);
function consoleBox(c,count){
 const g=group(c.back,240,239);panel(g,-154,-59,308,118,wood,night,8);
 for(let k=0;k<10;k++){
  panel(g,-137+28*k,-10,20,37,wood,'#534333',2,1.6);
  const bulb=dot(g,-127+28*k,-28,6,k>6?clay:honey);
  if(k>=count)gsap.set(bulb,{opacity:.18});
 }
 path(g,'M-137 40H137l-15 -6',wood,2);return g;
}
function divider(c){
 const wall=group(c.back);
 path(wall,'M500 48V420',wood,8);
 for(let j=0;j<16;j++)path(wall,'M488 '+(59+j*22)+'l24 13',wood,1.9);
 return wall;
}
scene(98,99,'mill',c=>{
 divider(c);c.floor(563,923);consoleBox(c,0);
 c.note(240,105,'实验员下指令',c.T(98,'实验员')-.58,light,30);
 c.note(240,354,'受试者按开关',c.T(98,'隔壁')-.54,light,28);
 const t=c.T(98,'一级'),u=c.T(99,'演员');
 for(let k=0;k<7;k++)c.on(dot(c.back,113+28*k,211,6,honey),t-.55+.24*k,.14);
 const a=c.actor(758,227,{f:-1,face:'neutral',pose:'stand',appear:c.T(98,'隔壁')-.3});
 const role=c.note(752,102,'隔壁答题的人',c.T(98,'答错')-.61,light,28);
 c.off(role,u-.87);c.note(752,102,'演员',u-.38,honey,30);
 a.p(u-.42,'relax','neutral');
 c.note(745,154,'没有真的电击',c.T(99,'并没有')-.39,jade,26);
});bg(99,'dehooch');
scene(100,101,'schoolmistress',c=>{
 consoleBox(c,7);
 for(let j=7;j<10;j++)c.on(dot(c.back,113+j*28,211,6,clay),c.T(100,'最高')-.81+.24*(j-7),.17);
 c.note(240,351,'最高一档',c.T(100,'最高')-.41,clay,27);
 const x=c.T(101,'教师'),y=c.T(101,'工人'),z=c.T(101,'职员');
 for(const [k,job,t] of [[0,'教师',x],[1,'工人',y],[2,'职员',z]]){
  const p=c.actor(538+153*k,205,{pose:'stand',face:'neutral',f:-1,appear:t-.63,beard:k===1,dress:k===0,c:k===0?light:k===1?sky:jade});
  c.note(538+153*k,147,job,t-.48,light,26);p.p(t+.18,{head:8},'look');
 }
 c.floor(464,931);
});
together(100,'米尔格拉姆实验  ·  示意','约三分之二的受试者加到了最高一档。');
words(102,102,'letter',[102,'label','索尔仁尼琴  ·  《古拉格群岛》'],[[102,'写过'],'line','善与恶的分界线在哪里？']);
scene(103,104,'philosopher',c=>{
 const t=c.T(104,'穿过');
 for(const [k,x,word,at] of [[0,219,'国家',c.T(103,'国家')],[1,500,'阶级',c.T(103,'阶级')],[2,781,'党派',c.T(104,'党派')]]){
  const label=c.note(x,227,word,at-.78,light,39);
  c.off(label,t-.99+.12*k,.42);
  const h=heartG(c.back,x,222,92,{fill:'#81453f',c:clay,w:3.5});
  c.on(h,t-.63+.13*k,.43);
 }
 trace(c,c.svg,'M72 229C230 177 382 243 501 223S752 186 927 222',t-.31,1.74,honey,5.2);
});
together(103,'《古拉格群岛》  ·  大意','善与恶的分界线穿过每一个人的心。');
scene(105,106,'narcissus',c=>{
 c.floor(103,841);
 const p=c.actor(285,257,{face:'frown',pose:'cross'});
 const t=c.T(105,'我不是'),u=c.T(106,'神拦住');
 const a=c.note(659,231,'我不是这种人。',t-.56,light,33);
 p.p(t-.62,'point','frown');p.say(t,1.16,'frown','talkf');
 c.off(a,u-1.56);p.p(u-1.34,'relax','neutral',.68,{head:12});
 c.note(659,231,'神拦住了我。',u-.71,honey,35);
 p.p(u-.38,'pray','content',.82);
});bg(106,'hands');

// 第四句。手没有碰到果实，镜头把注意力移向胸前。
page(107,108,'bible');
question(109,110,'philosopher',[109,'没有犯的罪为什么也需要赦免？'],[110,'手上没有，心里呢？']);
verse(111,111,'bible','马太福音 5:28  ·  节选','凡看见妇女就动淫念的，','这人心里已经与她犯奸淫了。');
scene(112,113,'pears',c=>{
 c.floor(154,855);const p=c.actor(371,251,{face:'look',hair:true});
 path(c.back,'M556 197Q613 159 740 133L779 106',wood,8);
 path(c.back,'M614 167Q664 194 676 153Q637 137 614 167Z',leaf,2.2,'#426448');
 pear(c.back,555,238,1.38);
 p.p(.51,'reach','look');const t=c.T(112,'心里'),u=c.T(113,'罪');
 const wish=c.follow(group(c.svg),()=>p.chestAt(p.st));
 const h=heartG(wish,0,0,36,{fill:'#683b32',c:clay,w:3.1});c.on(h,t-.26);
 c.on(pear(wish,0,2,.57),t+.03);
 p.p(t+.42,'relax','neutral',.78,{head:17});p.p(u-.56,'bow','sad');
});
words(114,115,'geographer',[114,'label','安全管理'],[[114,'海因里希'],'line','海因里希法则'],[[115,'一九三一年',-.42],'short','1931 年  ·  《工业事故预防》']);
scene(116,117,'mill',c=>{
 const t=c.T(116,'二十九'),u=c.T(117,'三百');
 const block=group(c.back,625,130);
 c.note(219,100,'严重事故',0,light,30);c.note(219,146,'一',.24,clay,30);
 dot(block,0,-11,12,clay);
 c.note(219,220,'轻微事故',t-.47,light,30);c.note(219,263,'二十九',t-.27,honey,30);
 for(let j=0;j<29;j++)c.on(dot(block,(j-14)*16,108,5.7,honey),t-.17+j*.037,.24);
 c.note(219,348,'险情',u-.57,light,30);c.note(219,394,'三百',u-.33,jade,30);
 for(let j=0;j<10;j++){
  const band=group(block,0,180+12*j);
  for(let k=0;k<30;k++)dot(band,(k-14.5)*17,0,4.15,jade);
  c.on(band,u-.21+j*.088,.25);
 }
});
together(116,'海因里希的统计  ·  约数','一次严重事故背后，还有多少次险情？');
scene(118,121,'rainy',c=>{});
scene(122,122,'rain',c=>{
 c.floor(145,847);
 const p=c.actor(449,259,{pose:'tense',face:'worry'});
 p.p(c.T(122,'差一点')-.21,'think','sad',.68);
 const t=c.T(122,'恩典');
 c.sun(534,116,179,t-1.19,1.13);p.p(t-.58,'kneelPray','content',1.04,{head:3});
});
together(122,'回到第四句','那些差一点犯下的罪，也需要恩典来遮盖。');
verse(123,125,'prayer','诗篇 19:13','求你拦阻仆人不犯任意妄为的罪，','不容这罪辖制我，','我便完全，免犯大罪。');
scene(126,126,'fankuan',c=>{
 const p=c.actor(231,241,{face:'look'});
 c.floor(122,589);path(c.back,'M589 420L597 446L576 489M814 492L803 463L805 420H958',wood,3);
 const t=c.T(126,'保守');
 p.w(.38,469,t-.32);p.p(t-.55,'tense','worry',.56,{head:17});
 c.sun(631,194,126,t-.47);p.p(t+.51,'pray','content',.67,{head:-8});
});
together(126,'犹大书 1:24  ·  节选','那能保守你们不失脚……');
words(127,127,'sunbeams',[127,'key','被拦住也是被救。']);

// 第五句。转过身来对着另一种人。出生的彩票只写已经分到的那一份。
page(128,129,'angelus');
scene(130,131,'study',c=>{
 c.floor(125,886);
 const p=reader(c,304,257,{f:-1});
 const b=c.T(130,'转过身'),t=c.T(131,'规规矩矩');
 p.turn(c.tl,b-.09,1,.59);p.p(b+.43,'give','look',.64,{head:1});
 const q=c.actor(682,244,{f:-1,pose:'stand',face:'neutral',appear:b+.56,c:sky});
 q.p(t-.64,{head:-7,lean:-5},'smile',.62);
 p.p(t+.34,'carry','neutral',.84,{head:12});q.p(t+1.5,'think','look');
});
together(130,'第五句  ·  对读者的追问','敢把纯洁天真归功于自己的努力？');
verse(132,133,'bible','哥林多前书 4:7','使你与人不同的是谁呢？','你有什么不是领受的呢？','若是领受的，为何自夸，仿佛不是领受的呢？');
scene(134,135,'money',c=>{
 const g=ticket(c.back,500,252,1.97,-3);
 const a=c.T(134,'巴菲特'),t=c.T(134,'出生'),u=c.T(135,'时代'),v=c.T(135,'家庭');
 c.note(500,62,'巴菲特  ·  大意',a-.72,light,29);
 c.on(g,a-.25,.82);
 for(const [j,n] of ['哪','年','生','在','哪','里'].entries()){
  const wheel=group(g,-90+j*25,0);
  panel(wheel,-11,-21,22,42,wood,night,3,1.2);
  c.note(0,7,n,a+.31+j*.16,light,17,wheel);
  c.off(wheel,t-1.33+j*.083,.37);
 }
 c.note(94,8,'中',t-.7,honey,20,g);
 c.note(-27,-15,'出生的彩票',t-.89,honey,22,g);
 c.note(-68,23,'时代',u-.56,light,16,g);c.note(-27,23,'美国',u-.19,light,16,g);
 c.note(15,23,'家庭',v-.79,light,16,g);
});bg(135,'cradle');
words(136,136,'geographer',[136,'label','出生的彩票'],[[136,'成就'],'quote','成就里有很多是领受的。'],[[136,'那品格',-.7],'answer','那品格呢？']);
function home(c,t){
 const g=group(c.back);
 trace(c,g,'M135 212L401 59L667 212M175 193V420M628 193V420',t,1.85,wood,4);
 trace(c,g,'M452 420V222H588V420',t+.76,.91,honey,3.3);
 return g;
}
scene(137,138,'mother',c=>{
 c.floor(86,920);home(c,c.T(137,'安定')-1.07);
 const p=c.child(495,152,{face:'look',f:-1,extra:{head:-19}});
 const m=reader(c,323,236,{dress:true,face:'smile',appear:c.T(137,'母亲')-.71});
 const a=c.T(137,'是非'),t=c.T(138,'偷梨'),u=c.T(138,'哪样');
 m.p(a-1.13,'give','neutral',.89,{head:18,lean:17});
 p.p(a-.49,'carry','look',.7,{head:7});p.yes(a+.19);
 path(c.back,'M777 235Q816 182 923 152',wood,7);
 c.on(pear(c.back,775,282,1.5,-4),t-1.27,.71);
 p.p(t-.67,'stand','neutral',.61,{head:-18});m.p(t+.26,'carry','smile');
 p.p(u-.54,'shrug','look',.73,{head:-19});
});bg(138,'pears');
// 父亲留着敞开的门。大儿子已经走到门边，却没有迈进去。
function doorway(c,t=0){
 const g=group(c.back,680,Y);
 path(g,'M-157 0V-331H157V0M-132 0V-306H132V0',wood,4);
 path(g,'M130 0L219 -14V-260L130 -305Z',honey,3,'#5d4134');
 path(g,'M148 -278L204 -248V-153L148 -171ZM148 -137L204 -124V-28L148 -22Z',wood,2.3);
 dot(g,197,-140,6,honey);
 c.sun(680,255,162,t,1.38,.6);
 return g;
}
scene(139,140,'prodigal',c=>{
 c.floor(77,952);
 const a=c.T(139,'弟弟'),t=c.T(139,'肥牛犊'),u=c.T(140,'生气'),v=c.T(140,'不肯');
 doorway(c,a-.14);
 const p=c.actor(184,242,{face:'look',c:sky,hair:true});
 const q=c.actor(626,194,{face:'smile',appear:a-.71});
 q.w(a-.48,718,1.57);q.fade(c.tl,t-1.26,0,.69);
 const table=group(c.back,683,Y);
 path(table,'M-106 -111H106M-91 -111V0M91 -111V0',wood,5);
 oval(table,0,-121,72,10,wood,2.1,'#694737');
 path(table,'M-49 -127C-30 -178 38 -163 53 -128Q18 -119 -49 -127Z',honey,2.2,'#965538');
 c.on(table,t-.92,.66);
 p.w(a-.52,454,u-a+.27);p.p(u-.55,'tense','angry');
 p.p(v-.26,'cross','frown',.72,{lean:-12,head:-3});
 p.say(c.T(140,'父亲')+.26,.6,'frown','talkf');
});bg(140,'tavern');
together(139,'路加福音 15:25–28  ·  讲述','大儿子却生气，不肯进去。');
verse(141,142,'bible','路加福音 15:29  ·  节选','我服事你这多年，从来没有违背过你的命，','你并没有给我一只山羊羔，叫我和朋友一同快乐。');
scene(143,144,'prodigal',c=>{
 c.floor(77,952);doorway(c);
 const p=c.actor(454,242,{face:'frown',pose:'cross',hair:true,c:sky});
 const father=c.actor(685,259,{f:-1,face:'worry',beard:true});
 const a=c.T(143,'心离'),t=c.T(144,'慈爱'),u=c.T(144,'用不着');
 const h=c.follow(group(c.svg),s=>{
  const [x,y]=p.chestAt(p.st),d=ease((s-a+.3)/2.09);
  return [x-252*d,y-22*Math.sin(d*Math.PI)];
 });
 heartG(h,0,0,25,{op:1,fill:'#87372f',c:clay,w:3});c.on(h,a-.86,.49);
 father.p(t-.74,'give','neutral',.72,{lean:10});
 p.p(t+.54,'point','angry');p.turn(c.tl,u-1.17,-1,.6);
 p.p(u-.42,'cross','frown',.72,{lean:-7});father.p(u-.22,'carry','sad');
});
words(145,146,'prayer',[145,'label','第五句'],[[145,'敢少爱'],'line','敢少爱你一些？'],[[146,'没有跌倒'],'quote','没有跌倒过的人，'],[[146,'更多理由'],'quote','本来有更多理由感恩，'],[[146,'不需要'],'answer','却因为觉得自己不需要，爱得更少。']);

// 第六句。桌上留下一个医生的出诊箱，用它来辨认同一位良医。
page(147,148,'doctor');
words(149,150,'study',[149,'label','第六句  ·  第一段'],[[149,'第一段'],'line','病后受这位良医的治疗而痊愈'],[[150,'基督'],'answer','基督是良医']);
verse(151,152,'bible','路加福音 5:31–32  ·  节选','无病的人用不着医生，有病的人才用得着。','我来本不是召义人悔改，乃是召罪人悔改。');
function bag(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 path(a,'M-24 -78V-98Q-24 -107 -16 -107H16Q24 -107 24 -98V-78',wood,6);
 panel(a,-67,-85,134,85,wood,'#523827',12,3.2);
 path(a,'M-66 -64H66M-51 -82V-7M51 -82V-7',wood,2.4);
 for(const i of [-47,47])panel(a,i-6,-72,12,15,honey,walnut,1,1.9);
 path(a,'M-7 -56H7V-45H19V-31H7V-19H-7V-31H-19V-45H-7Z',jade,1.9,jade);
 return a;
}
scene(153,154,'avenue',c=>{
 c.floor(99,904);
 const a=c.T(153,'呼唤'),t=c.T(154,'重病人'),u=c.T(154,'治好');
 const p=c.actor(791,236,{pose:'stand',face:'neutral',f:-1,c:sky});
 const q=c.actor(332,232,{pose:'sitFloor',face:'tired',extra:{head:16,lean:14}});
 const caseG=bag(c.back,506,Y,.79);c.on(caseG,a-.81);
 c.sun(502,160,148,a-.62);p.p(a-.83,{head:-17},'look');
 p.w(a+.18,649,1.44);p.p(c.T(154,'笑')-.46,'relax','worry',.72,{head:13});
 q.p(t-1.07,'kneel1','worry',1.06);
 q.p(u-1.17,'stand','smile',1.39);p.p(u-.46,'give','smile');
});bg(154,'doctor');
page(155,155,'hands');
words(156,157,'cradle',[156,'label','第六句  ·  第二段'],[156,'line','同一位良医'],[157,'short','二十世纪五六十年代  ·  中国'],[[157,'小儿麻痹症'],'quote','小儿麻痹症流行'],[[157,'终身残疾',-.7],'short','许多孩子因此终身残疾。']);
function spoon(g,x,y,k=1){
 const a=group(g,x,y,-8,k);
 path(a,'M51 -6Q133 -10 218 -22C252 -26 252 6 221 5Q128 5 46 9Z',sky,2.5,'#536774');
 oval(a,0,0,64,33,sky,3.2,'#587585');oval(a,-3,-3,53,24,sky,1.5,'#324655');
 path(a,'M-39 12Q-17 26 9 16',sky,2.8);
 return a;
}
function sugar(g,x,y,r){
 const a=group(g,x,y,0,r/22);
 oval(a,0,0,22,22,light,2,'#ead9bb');
 path(a,'M-10 -8Q-6 -16 6 -13', '#fff9e7',4);
 path(a,'M-11 14Q7 21 16 7', '#c9af88',2.5);
 return a;
}
scene(158,159,'study',c=>{
 const t=c.T(158,'糖丸'),u=c.T(159,'不满一岁');
 c.note(498,90,'顾方舟和他的团队',c.T(158,'顾方舟')-.6,honey,33);
 c.note(498,158,'脊髓灰质炎疫苗',c.T(158,'疫苗')-.76,light,32);
 const a=spoon(c.back,354,303,1.59);c.on(a,t-1.79,.83);
 const pill=sugar(c.svg,354,212,41);c.on(pill,t-.89);
 c.move(pill,t-.63,.78,{y:292},'power2.out');
 const text=c.note(500,419,'糖丸',t-.48,honey,31);c.off(text,u-1.06);
 c.note(500,419,'他的孩子当时还不满一岁',u-.51,light,29);
});bg(159,'cradle');
scene(160,161,'schoolmistress',c=>{
 const t=c.T(160,'一代又一代'),u=c.T(161,'二零零零年'),v=c.T(161,'本土');
 const groupOfSpoons=group(c.back);
 for(let j=0;j<3;j++){
  const x=161+j*276,a=group(groupOfSpoons,x,219);
  spoon(a,0,0,.81);sugar(a,0,-9,19);
  c.on(a,t-.68+j*.49,.68);
 }
 c.move(groupOfSpoons,u-.92,.93,{y:-87});
 c.note(500,266,'2000 年',u-.66,honey,40);
 c.note(500,329,'世界卫生组织确认',c.T(161,'世界卫生组织')-.37,light,29);
 c.note(500,404,'中国已阻断本土脊髓灰质炎野病毒传播',v-1.59,jade,31);
});bg(161,'sunrise');
function patients(c,pose='stand',face='neutral',show=0){
 c.floor(106,904);
 const left=c.actor(305,247,{face,pose});
 const right=c.actor(692,243,{f:-1,face:'neutral',pose:'stand',c:sky,appear:show});
 bag(c.back,500,Y,.94);
 return [left,right];
}
scene(162,163,'doctor',c=>{
 const a=c.T(162,'治好'),b=c.T(162,'感谢'),t=c.T(163,'糖丸'),u=c.T(163,'要不要');
 const [p,q]=patients(c,'kneel1','tired',c.T(163)-.41);
 p.p(a-.79,'stand','smile',1.09);p.p(b-.64,'bow','content',.8);
 p.p(t-1.55,'relax','smile',.75);
 q.p(t-.92,'carry','look',.74,{head:18});
 const pill=group(q.root);q.hold(pill,1,0,-11);sugar(pill,0,0,10);
 c.on(pill,t-.49);c.off(pill,u-1.29);
 q.p(u-.98,'shrug','look',.73);q.p(u+.07,'think','neutral');
});
together(162,'良医的比喻','被治好的人要感谢医生。','没有得病的人呢？');
scene(164,164,'grace',c=>{
 const [p,q]=patients(c);
 const t=c.T(164,'一点也');
 q.yes(.14,1,14);q.p(.78,'bow','content',.84);
 p.p(t-.77,'bow','content',.71);
 c.sun(500,229,186,t-.68);
 p.p(t+.46,'pray','smile',.87);q.p(t+.65,'pray','smile',.79);
});
page(165,166,'hands');
scene(167,167,'sunbeams',c=>{
 const [p,q]=patients(c);
 const t=c.T(167,'治好'),u=c.T(167,'保守'),v=c.T(167,'更多');
 p.p(t-.28,'pray','content',.85);c.pulse(p,t+.42,18);
 q.p(u-.31,'pray','content',.85);c.pulse(q,u+.59,18);
 c.sun(500,133,165,v-1.05);q.p(v-.78,'open','smile',1.09,{head:-16});
});
together(167,'第六句  ·  末段','能同样爱你，能更热爱你。');

// 同一本书放在孩子和成年读者手中，照应“从小明白圣经”。
function familyBible(c,x,h,kind='adult',appear=0){
 const p=reader(c,x,h,{kind,appear,hair:true});
 const ribbon=group(p.root);p.hold(ribbon,2,10,-5,-4);
 path(ribbon,'M0 4L0 22L4 18L8 22L8 4',clay,1.8,'#a7503b');
 return p;
}
scene(168,169,'study',c=>{
 c.floor(146,847);
 const p=familyBible(c,306,258);
 const t=c.T(168,'平淡'),v=c.T(169,'惊天动地');
 p.p(t-.98,'carry','neutral',.74,{lean:8,head:18});
 const a=c.note(694,211,'我的见证很平淡。',t-.72,light,29);
 c.off(a,v-1.12);
 c.note(694,211,'没有惊天动地的回转。',v-.75,light,28);
 p.p(v-.69,{a1:29,e1:103,a2:30,e2:95,head:8},'worry',.94);
});
verse(170,171,'bible','提摩太后书 3:15','并且知道你是从小明白圣经，','这圣经能使你因信基督耶稣，有得救的智慧。');
scene(172,172,'mother',c=>{
 c.floor(142,884);
 const p=familyBible(c,306,171,'child');
 const t=c.T(172,'平淡'),u=c.T(172,'同一位'),v=c.T(172,'药');
 p.p(t-.76,'carry','smile',.76,{head:17});
 const b=bag(c.back,667,Y,1.5);c.on(b,u-.65,.76);
 const a=group(c.back,604,195);spoon(a,0,0,.84);sugar(a,0,-7,18);
 c.on(a,v-1.16,.84);p.p(v-.57,'give','content',.79,{head:-13});
 c.sun(632,204,123,v-.81);
});
together(172,'从小被保守','那是同一位医生早早把药给了你。');

// 三句话。沿用原来的梨、杯和出诊箱，让每次回顾都接得上先前的动作。
words(173,173,'study',[173,'label','卷二  ·  第七章'],[173,'main','三句话']);
scene(174,175,'angelus',c=>{
 c.floor(89,917);
 const p=c.actor(482,266,{pose:'stand',face:'neutral'});
 const a=c.T(174,'回头'),b=c.T(174,'羞愧'),t=c.T(174,'不再'),u=c.T(175,'报答'),v=c.T(175,'接受');
 const fruit=pear(c.back,268,274,2.03,-12);
 c.on(fruit,a-.76);p.turn(c.tl,a-.27,-1,.59);
 p.p(b-.74,'bow','sad',.79);p.blush(c.tl,b-.3,.4);
 p.p(t-.71,'stand','content',.84);c.off(fruit,t-.08,.7);
 p.turn(c.tl,u-1.74,1,.55);p.p(u-1.01,'shrug','look',.74);
 const offered=group(c.svg);cup(offered,1.21);c.on(offered,v-1.41,.46);
 c.follow(offered,s=>s<v?mix([701,191],[555,241],ease((s-v+1.3)/1.3)):wrist(p));
 p.p(v-1.24,'reach','look',.68);c.touch(p,1,v-.81,v+.52,()=>[555,241]);
 p.p(v+.27,'carry','smile',.63);
 p.p(c.T(175,'感谢')-.57,{lean:16,head:14},'content',.7);
});bg(175,'grace');
together(174,'第一句','会羞愧，却不再惧怕。','接受恩典，然后感谢。');
words(176,177,'hands',[176,'label','第二句  ·  恩典的两种样子'],[[176,'赦免'],'line','赦免我们犯过的罪'],[[177,'拦住'],'line','拦住我们没有犯过的罪'],[[177,'两样'],'answer','两样都是恩典，两样都要感谢。']);bg(177,'avenue');
scene(178,179,'doctor',c=>{
 const [p,q]=patients(c);
 const a=c.T(178,'治好'),b=c.T(178,'没有生病'),t=c.T(178,'同一位'),u=c.T(179,'夸口'),v=c.T(179,'爱神');
 p.p(a-.48,'give','smile',.78);q.p(b-.51,'give','smile',.77);
 c.sun(501,275,171,t-.87);
 p.p(t-.56,'carry','look',.65,{head:14});q.p(t-.39,'carry','look',.72,{head:16});
 p.p(u-.69,'bow','content',.76);q.p(u-.53,'bow','content',.75);
 p.p(v-1.28,'pray','smile',.96);q.p(v-1.04,'pray','smile',.86);
});bg(179,'prayer');
together(178,'第三句','被治好的和没有生病的，','欠的是同一位医生。');
question(180,182,'prayer',[181,'有哪些罪我没有犯，'],[[181,'不是因为'],'不是因为我好，而是因为神拦住了我？'],[182,'我为这些感谢过神吗？']);
words(183,184,'pears',[183,'label','下一次  ·  卷二第八章'],[184,'line','我从中得到了什么果实？'],[[184,'什么都',-.51],'answer','什么都没有。']);
scene(185,186,'avenue',c=>{
 c.floor(71,943);
 const p=c.actor(470,229,{pose:'stand',face:'look',hair:true});
 const a=c.actor(301,213,{pose:'point',face:'smile',hair:true,c:sky});
 const b=c.actor(157,224,{pose:'stand',face:'neutral',c:wood});
 path(c.back,'M663 189Q742 121 919 113M748 145Q760 89 826 93Q801 141 748 145Z',wood,5);
 pear(c.back,660,232,1.42,-4);
 const t=c.T(185,'只有我'),u=c.T(185,'绝不会'),v=c.T(186,'拜拜');
 p.p(.38,'reach','look',.78);
 a.fade(c.tl,t-.81,0,.68);b.fade(c.tl,t-.62,0,.65);
 p.p(t+.09,'stand','neutral',.71,{head:9});
 p.w(u-.4,333,1.75);p.p(u-.08,{head:15},'neutral');
 c.note(700,360,'如果只有我一个人……',t-.47,light,27);
 const r=reader(c,333,241,{appear:c.T(186)-.18,face:'smile'});
 p.fade(c.tl,c.T(186)-.57,0,.41);
 r.p(v-.94,'wave','smile',.6,{head:0,a2:42,e2:58});
 r.waveHand(c.tl,v-.53,1.02,.83);r.say(v-.23,.47);
});
