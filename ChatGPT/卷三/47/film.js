// 朗读沿用逐字书页。括注和提问各自定时。人物为匿名读者，具名人物以地点、书或文字指代。
const gold='#f2ce85',jade='#9dc8b5',clay='#d98970',night='#222731';
const panel=(g,x,y,width,height,stroke=wood,fill=night,rx=6,w=2.5)=>mk('rect',{x,y,width,height,rx,stroke,fill,'stroke-width':w},g);
function trace(c,g,d,t,dur,col=gold,w=3){
 const a=path(g,d,col,w),len=a.getTotalLength();
 a.setAttribute('stroke-dasharray',len+' '+len);a.setAttribute('stroke-dashoffset',len);
 c.on(a,t,.04);return c.move(a,t,dur,{attr:{'stroke-dashoffset':0}});
}
function reader(c,x,h=266,o={}){
 const p=c.actor(x,h,{pose:'carry',face:'look',extra:{head:21},...o});
 const b=bookH(p.root,h/455);p.hold(b,2,10,-5,-4);gsap.set(b,{opacity:1});return p;
}
function heart(parent,x,y,k=1,col=clay){
 const g=group(parent,x,y,0,k);
 path(g,'M0 42C-20 30 -59 3 -41 -24Q-23 -46 0 -20Q23 -46 41 -24C59 3 20 30 0 42Z',gold,3,col);
 path(g,'M-34 -10Q-32 -25 -20 -23',light,3);return g;
}
function arch(parent,x,y,k=1){
 const g=group(parent,x,y,0,k);
 path(g,'M-113 0V-148Q0 -342 113 -148V0H77V-139Q0 -270 -77 -139V0Z',wood,3,'#4a3933');
 path(g,'M-123 0H-68M68 0H123M-125 -142H-69M69 -142H125M-116 -57H-78M78 -57H116M-11 -209L-16 -252H16L11 -209Z',gold,4);
 return g;
}
function lamp(c,g,x,y,k,t){
 const a=group(g,x,y,0,k);
 path(a,'M-25 6H25L16 20H-16ZM-3 20V34M-19 35H19',wood,4,'#735039');
 const fire=path(a,'M0 3C-21 -3 -8 -22 -11 -34Q-3 -30 0 -19Q9 -30 6 -56C35 -16 17 2 0 3Z',gold,2,'#db834e');
 c.on(fire,t,.61);c.move(fire,t+.66,.51,{scaleX:.84,scaleY:.88,svgOrigin:'0 0',repeat:Math.max(1,Math.floor((c.end-t)/.51)),yoyo:true});
 return a;
}
const page=(a,b,g,n,s)=>book(a,b,g,'卷三 · 第'+n+'章',s);
function pear(g,x,y,k=1){
 const p=group(g,x,y,0,k);
 path(p,'M0 -21Q0 -34 7 -41M0 -29Q-18 -47 -24 -32Q-17 -24 0 -29',leaf,2,'#3f5735');
 path(p,'M0 -24C-12 -24 -8 -12 -19 2C-32 34 32 34 19 2C8 -12 12 -24 0 -24Z',gold,2,'#948141');
 dot(p,8,13,2,night);return p;
}
function trunk(c,x,y,t){
 const a=group(c.back,x,y);
 panel(a,-85,-60,170,118,wood,'#4a3330',11);path(a,'M-26 -60V-77Q-26 -84 -17 -84H17Q26 -84 26 -77V-60M-55 -59V57M55 -59V57',wood,6);
 panel(a,-14,-15,28,26,gold,'#8f6635');return c.on(a,t);
}
scene(0,2,'bible',c=>{ // 翻完卷二的读者回望那一颗梨
 const p=reader(c,304);p.say(.21,1);p.p(1.37,'carry','look',.8,{head:17});
 c.floor();const a=c.T(1,'卷二');c.note(681,141,'卷二  ·  十六岁',a-.2,gold,31);
 const b=c.T(2,'摇'),g=pear(c.svg,685,301,2.3);c.on(g,c.T(2)-.6);
 c.move(g,b-.28,.3,{rotation:13,yoyo:true,repeat:3});p.p(b-.2,{head:0},'smile');
});bg(2,'pears');
scene(3,4,'g_carthage',c=>{ // 带着行李走进拱门
 c.floor();const p=c.actor(167,231,{face:'look'});arch(c.back,751,420,1.23);
 const h=group(p.root);panel(h,-28,4,56,38,wood,'#644634');path(h,'M-6 4V-3H6V4',gold);p.hold(h,2,0,0,0);gsap.set(h,{opacity:1});
 const a=c.T(4);p.w(a-.46,638,3.31);p.p(a+3,'pointUp','wow');
 c.note(737,70,'迦太基',c.T(4,'北非'),gold,36);
});
scene(5,6,'study',c=>{ // 书上点灯，旁边却开了另一扇门|学生读书点亮心里的火，等他望向右侧的新入口，原先那盏灯仍在照亮书页。
 c.floor();const p=reader(c,440,245),t=c.T(5,'燃起'),u=c.T(6,'走进');
 lamp(c,c.back,265,376,1,t-.32);c.note(240,221,'智慧',t+.23,gold,34);
 c.on(arch(c.back,803,420,.93),u-.39);p.p(u-.4,{head:-8},'look');p.w(u,665,1.6);
 c.note(803,126,'摩尼教',u,sky,33);
});bg(6,'melencolia');
words(7,8,'avenue',[7,'label','忏悔录  ·  卷三导论'],[[7,'三件事'],'main','他在迦太基找什么？'],[[8,'站远'],'note','先看三条线']);
words(9,10,'port',[9,'line','卷三在全书里的位置'],[[9,'这座城'],'line','迦太基这座城'],[10,'line','三条线'],[[10,'怎么读'],'answer','怎么读卷三']);
scene(11,13,'letter',c=>{ // 十六岁的家门与十七岁的城门
 c.floor();const p=c.actor(268,230,{pose:'think',face:'neutral'});
 c.note(253,110,'卷二  ·  十六岁',c.T(11,'卷二'),wood,30);
 const a=c.T(12);c.on(arch(c.back,766,420,1.09),a);c.note(752,110,'卷三  ·  十七至十九岁',a+.35,gold,30);
 p.p(a,'stand','look');p.w(c.T(13,'离开家')-.52,689,3.14);
});bg(12,'carthage2');
scene(14,15,'bible',c=>{ // 卷末两章换了颜色|前十册依次立起，最后两册留到母亲出场才补齐。十二章的重心从儿子移到母亲。
 const t=c.T(14,'十二章'),u=c.T(15,'后两章');
 for(let i=0;i<12;i++){
  const x=128+67*i,g=group(c.svg,x,372);
  panel(g,-26,-201,52,201,i<10?wood:jade,i<10?'#49352d':'#25403d');
  path(g,'M-25 -170H25M-25 -164H25M-25 -30H25',i<10?wood:jade,2);
  c.note(0,-87,String(i+1),.02,light,27,g);c.on(g,i<10?t+i*.21:u+(i-10)*.35,.29);
 }
 c.note(421,121,'三年里的事',c.T(14,'前十章'),gold,32);c.note(836,120,'母亲的祈求',c.T(15,'母亲'),jade,29);
});
scene(16,17,'schoolmistress',c=>{ // 被人带领的孩子跟着伙伴走
 c.floor();const a=c.actor(267,257,{f:1,pose:'relax',face:'smile'}),b=c.child(427,171),d=c.child(698,168,{f:-1,face:'happy',appear:c.T(17,'被人管教')});
 a.p(c.T(17,'被人喂养')-.24,'give','smile');a.p(c.T(17,'管教')-.22,'point','frown');
 b.w(c.T(17,'跟着')-.38,581,1.4);d.p(c.T(17,'伙伴')-.31,'wave','grin');b.p(c.end-1.26,'wave','happy');
});
words(18,19,'wanderer',[18,'label','卷三的转折'],[[18,'第一次'],'line','第一次自己出去找'],[[19,'爱'],'key','爱    智慧    真理']);
paired(20,21,'letter','三次寻找',[20,'第一章','渴望爱',[20,'渴望']],[21,'第四章','不朽的智慧',[21,'向往']]);
scene(22,23,'avenue',c=>{ // 两声真理从两边传来|左右两个人先后凑近，中间的人跟着声音转头。当说到“找的地方”时，两边的人退开，露出两条路。
 c.floor();const a=c.actor(295,247,{c:sky,f:1}),p=c.actor(498,237,{f:-1}),b=c.actor(701,238,{f:-1,c:sky});
 const t=c.T(22,'真理');for(const [i,r] of [a,b].entries()){
  r.p(t-1.1+i*.49,'give','look');r.say(t-.41+i*.52,.55);c.note(i?715:270,110,'真理',t-.37+.52*i,sky,36);
  r.fade(c.tl,c.T(23,'毛病')-.31,0,.79);
 }
 p.turn(c.tl,t+.12,1,.42);p.p(t+1,'think','worry');
 trace(c,c.back,'M400 410L245 267M589 410L742 267',c.T(23,'毛病'),1.8,wood,5);
});together(22,'卷三第六章','他们口口声声说的是什么？');
words(24,25,'study',[24,'label','卷八回看卷三'],[25,'line','他回头算了一笔账。']);
scene(26,27,'letter',c=>{ // 算一算，从何时算起|十二年由短刻度逐一拼出，读到“起点”才有一圈落在最左端的火光上。
 const a=c.T(26,'十九岁'),b=c.T(27,'十二年');
 lamp(c,c.back,156,243,1.2,c.T(26,'燃起'));trace(c,c.back,'M145 306H865',a,3.8);
 for(let j=0;j<=12;j++){const x=145+j*60;c.on(path(c.back,'M'+x+' 303v'+(j%3?17:36),wood,3),a+j*.32);}
 c.note(153,389,'十九岁',a,light,31);c.note(692,210,'大约十二年',b-.65,gold,40);
 c.on(oval(c.svg,156,224,88,108,jade,3),c.T(27,'起点')-.27);
 c.note(164,90,'卷三第四章',c.T(27,'起点'),jade,29);
});
words(28,29,'melencolia',[28,'label','卷四第一章  ·  大意'],[[28,'十九岁'],'line','十九岁到二十八岁'],[29,'quote','我被人引诱，也引诱别人，'],[[29,'受了骗'],'quote','受了骗，也骗别人。']);
scene(30,31,'port',c=>{ // 把两头放在一条路上
 lamp(c,c.back,182,317,1.41,c.T(31,'火')-.43);c.note(173,185,'迦太基',c.T(30,'迦太基')-.26,light,36);
 trace(c,c.back,'M206 375C732 437 207 180 777 274',c.T(30,'一头'),5.7,jade,5);
 const t=c.T(31,'十二年');c.note(429,133,'十二年以后',t-.51,wood,31);c.on(arch(c.back,804,390,.72),t);
 c.note(801,156,'米兰的花园',t+.32,gold,34);
});bg(31,'avenue');
words(32,32,'wanderer',[32,'line','这条路为什么走了这么久？'],[[32,'一开始'],'answer','一开始就走岔了几步。']);
words(33,34,'carthage2',[33,'label','第二部分  ·  城市'],[[33,'这座城'],'big','迦太基'],[[33,'北非'],'line','北非最大的城市']);
scene(35,36,'geographer',c=>{ // 两百多公里的路和一千五百多年的间隔
 const a=c.T(35,'家乡'),b=c.T(36);
 c.on(arch(c.back,207,363,.54),a-.45);c.note(207,165,'塔加斯特',a,wood,30);
 trace(c,c.back,'M307 312Q479 408 658 283',a+.16,1.65,sky,4);
 c.on(arch(c.back,798,364,.91),a+.9);c.note(798,102,'迦太基',a+1.3,gold,31);
 c.note(472,285,'两百多公里',c.T(35,'两百'),light,32);
 trunk(c,453,121,b);c.note(501,440,'一千五百多年以后',b+.58,jade,31);
});bg(36,'station');
words(37,37,'letter',[37,'label','鲁迅  ·  《呐喊》自序'],[37,'quote','我要到 N 进 K 学堂去了，'],[[37,'仿佛'],'quote','仿佛是想走异路，逃异地，'],[[37,'寻求'],'call','去寻求别样的人们。']);
scene(38,39,'station',c=>{ // 行李旁凑齐了路费|八枚钱一枚一枚放到行李旁，箱子先走。母亲落泪时，钱和行李的位置都空了。
 const t=c.T(38,'凑了'),a=c.T(38,'由他去'),g=group(c.back);
 const b=trunk(c,461,327,.05);
 for(let i=0;i<8;i++){const x=251+i%4*48,y=171-47*Math.floor(i/4);
 c.on(oval(g,x,y,20,20,gold,2,'#745024'),t-.61+.15*i);panel(g,x-5,y-5,10,10,wood,night,1);}
 c.on(g,t-.66);c.off(g,a-.4);c.move(b,a-.3,4.2,{x:779},'power1.inOut');
 const d=path(c.back,'M256 254Q223 300 255 305Q289 300 256 254Z',sky,2,'#427290');
 c.on(d,c.T(38,'哭')-.34);c.move(d,c.T(38,'哭'),1.6,{y:100},'power2.in');c.off(d,c.T(38,'哭')+1.29);
 c.note(746,185,'离开小城',c.T(39,'小城')-.38,light,31);
});bg(39,'port');
words(40,41,'sea',[40,'label','突尼斯湾'],[[40,'很老'],'main','一座很老的城'],[41,'line','公元前九世纪  ·  腓尼基人']);
scene(42,44,'rome',c=>{ // 城被毁又在原处立起|同一座拱门先落入石块，地基不换位置，重建时才从原处升起。
 c.floor();const a=arch(c.back,298,420,1.12),t=c.T(42,'被毁'),b=c.T(43,'废墟');
 c.move(a,t-.41,.83,{scaleY:.12,svgOrigin:'0 0'},'power2.in');
 const s=group(c.svg);for(let j=0;j<8;j++)panel(s,163+j*33,388-(j%3)*5,29,28,wood,'#483c34',1);
 c.on(s,t-.18);c.off(s,b);c.move(a,b,1.33,{scaleY:1});
 c.note(677,167,'公元前 146 年',c.T(42,'公元'),clay,33);c.note(677,255,'在废墟上重建',b,light,34);
 c.note(677,343,'阿非利加行省首府',c.T(44,'罗马'),gold,34);
});bg(44,'carthage2');
words(45,46,'athens',[45,'label','城里的公共建筑'],[45,'line','剧场  ·  圆形剧场  ·  赛车场'],[[45,'浴场'],'answer','安东尼浴场'],[46,'note','始建于公元二世纪']);
words(47,47,'port',[47,'label','世界遗产'],[47,'line','迦太基考古遗址']);
words(48,49,'rome',[48,'label','城中的信仰'],[[48,'当地人'],'line','塔尼特'],[[48,'罗马人'],'answer','天上的女神']);
scene(50,51,'letter',c=>{ // 四面八方的人潮汇向同一座舞台
 const a=c.T(51,'四面八方');arch(c.back,500,352,.9);c.note(500,91,'《上帝之城》',c.T(50,'上帝之城'),gold,32);
 for(let j=0;j<10;j++){
  const r=j%2?1:-1,b=c.actor(500+r*(303+30*(j%5)),107+j*4,{f:-r,c:j%3?wood:sky,appear:a-1+j*.08});
  b.w(a-.81+j*.13,500+r*(52+40*(j%5)),1.95);b.p(a+1.23+j*.13,'stand','look',.42,{head:-22});
 }
});bg(51,'athens');
words(52,53,'tavern',[52,'label','神庙前的演出'],[52,'line','妓女的游行  ·  贞女的神像'],[53,'line','敬神的地方，'],[[53,'也是'],'answer','也是放纵的地方。']);
scene(54,55,'starry',c=>{ // 暮色里还有一座城的灯光
 const t=c.T(55,'大城');arch(c.back,522,415,1.18);
 c.sun(513,263,126,t-.58);c.note(516,80,'哥林多',t,gold,39);
 for(let i=0;i<5;i++)lamp(c,c.back,194+i*163,378,.78,t-.55+i*.42);
});together(54,'使徒行传第十八章','保罗来到哥林多。');
words(56,57,'money',[56,'label','加尔文  ·  《使徒行传注释》大意'],[[56,'哥林多'],'main','哥林多'],[57,'line','商人多，人们极其贪图享乐。']);
scene(58,59,'port',c=>{ // 一件行李，四样都没有
 trunk(c,496,316,.01);
 ['名气','口才','排场','钱'].forEach((s,i)=>{const x=200+i*201,t=c.T(58,s);
 c.note(x,117,s,t-.43,light,36);trace(c,c.svg,'M'+(x-58)+' 121l116 -38',t,.34,clay,4);});
 c.sun(502,256,163,c.T(59,'夜里'),1.44);
});bg(59,'starry');
verse(60,60,'bible','使徒行传 18:10','有我与你同在，必没有人下手害你，','因为在这城里我有许多的百姓。');
scene(61,63,'study',c=>{ // 人还在门外，名字已在册上|册上的三个记号依次亮起，站在门外的三个人才开始向门里走。
 const t=c.T(62,'外人'),u=c.T(62,'名字'),a=c.T(63,'招聚');
 panel(c.back,660,114,248,275,wood,'#49352f');
 for(let j=0;j<3;j++){
  const q=c.actor(117+115*j,167+j*14,{face:'neutral',appear:t-1.38+j*.18,c:[jade,sky,gold][j]});
  trace(c,c.back,'M706 '+(215+j*54)+'q33 -19 64 -4t86 -3',u+j*.51,.54,[jade,sky,gold][j],4);
  q.w(a-.6+j*.32,330+96*j,2);q.p(a+1.49+j*.32,'stand','smile');
 }
 c.note(784,167,'生命册',u-.48,light,30);arch(c.back,494,420,1.15);
});bg(63,'sunrise');
function sheep(parent,x,y,k=1){
 const s=group(parent,x,y,0,k);
 path(s,'M-24 -17V0M7 -21V0M-10 -19V0M20 -17V0',wood,4);
 for(let j=0;j<6;j++)dot(s,Math.cos(j*1.047)*21,-30+Math.sin(j*1.047)*10,17,light);
 oval(s,33,-33,13,17,wood,2,night);dot(s,36,-35,2,gold);return s;
}
scene(64,64,'flock',c=>{ // 牧群缺了最右边的一只|最后一只羊起初随群而行，在“外面游荡”时多走了一段，脚下的路一直伸出羊群。
 c.floor(75,929);
 for(let i=0;i<5;i++)sheep(c.back,151+86*i,420,1.15);
 const s=sheep(c.svg,596,420,1.19),t=c.T(64,'外面');
 c.move(s,t-.36,3.03,{x:827});c.move(s,t-.29,.26,{y:409,yoyo:true,repeat:9});c.note(774,236,'一只羊',c.T(64,'十七岁'),gold,37);
});
page(65,66,'shepherd','二','我这一头不幸的牲口，不耐烦你的看护，脱离了你的牧群。');
words(67,68,'grace',[67,'line','他还不认识神，神却早已认识他。'],[68,'label','卷三第三章'],[[68,'慈爱'],'answer','你的慈爱始终遥遥覆庇着我。']);
scene(69,70,'avenue',c=>{ // 在远处跟着他的光
 c.floor();const p=c.actor(206,218,{face:'worry'});p.w(.73,746,8.3);
 const t=c.T(69,'慈爱');c.sun(249,146,108,t-.4);trace(c,c.back,'M191 158Q472 53 849 174',t-.38,4.3,gold,6);
 p.p(c.T(70,'远走')-.4,'think','sad',.8,{head:-6});
});bg(70,'rainy');
verse(71,71,'sunrise','使徒行传 18:10  ·  节选','在这城里我有许多的百姓。');
words(72,72,'carthage2',[72,'label','第一条线  ·  第一至二章'],[[72,'情欲'],'main','情欲和戏剧']);
scene(73,77,'port',c=>{});
page(78,79,'letter','一','我还没有爱上什么，但渴望爱。');
page(80,81,'avenue','一','我追求恋爱的对象，只想恋爱。我恨生活的平凡，恨没有陷阱的道路。');
scene(82,82,'wanderer',c=>{ // 路上多出一道缺口
 const t=c.T(82,'陷阱'),p=c.actor(215,230,{face:'tired'});p.w(.23,509,3.75);
 c.floor(65,590);c.floor(776,935);const top=path(c.back,'M590 420H776',wood,3);
 c.off(top,t-.66);trace(c,c.back,'M590 420L620 488H746L776 420',t-.6,.83,clay,4);
 p.p(t-.29,'reach','wow',.62,{head:24});p.p(t+.78,'open','grin');
});
scene(83,84,'cafe',c=>{ // 手机上的心跳|一指划过，胸前心跳跟着变快，背后心电线由平缓变密。
 const p=c.actor(317,267,{pose:'carry',face:'look',extra:{head:11}});
 const phone=group(p.root);panel(phone,-21,-57,42,70,sky,night);path(phone,'M-8 -48H8M-5 3H5',sky,3);p.hold(phone,1,3,1,6);gsap.set(phone,{opacity:1});
 p.p(c.T(83,'刷')-.27,{e2:85},'happy');c.pulse(p,c.T(84)-.5,18);
 trace(c,c.back,'M472 272H525L537 245L554 294L564 272H638L651 179L663 335L677 272H730L745 167L762 339L777 272H810L820 158L835 351L850 272H906',c.T(83,'追剧'),4.5,clay,4);
});
page(85,86,'bible','一','我心灵因为缺乏滋养的粮食，缺乏你，我的天主，而饥渴，但我并不感觉这种饥渴。');
scene(87,88,'vanitas',c=>{ // 画出心里那块空地
 const q=heart(c.back,670,270,3,night);c.on(q,.03);const p=c.actor(216,245,{face:'worry'});
 p.w(c.T(87,'留给神')-.22,370,1.63);p.p(c.T(88)-.2,'reach','look');
 c.note(672,144,'留给谁？',c.T(87,'留给神'),gold,32);
});
words(89,89,'fankuan',[89,'label','中国  ·  明代'],[[89,'写戏'],'main','汤显祖']);
scene(90,91,'jdream',c=>{ // 《牡丹亭》里凋谢又盛开的花|梦醒后花瓣垂下，三年过去，花在原处重开。
 const b=c.T(90,'梦醒'),d=c.T(91,'活了');trace(c,c.back,'M471 414Q511 298 498 217',.02,1.6,jade,6);
 path(c.back,'M490 342Q390 341 372 287Q461 286 490 342M494 315Q566 230 614 280Q551 318 494 315',leaf,3,'#365343');
 for(let i=0;i<14;i++){
  const p=group(c.back,494,213,360*i/14);oval(p,0,-54,i%2?31:22,i%2?58:40,gold,2,i%2?'#aa5c63':'#ce8b75');
  c.on(p,.9+i*.08);c.move(p,b-.27+i*.04,1.4,{y:302,scale:.18,rotation:145+i*6});c.move(p,d-.76,1.26,{y:213,scale:1,rotation:360*i/14});
 }
 c.note(193,181,'《牡丹亭》',.21,light,33);c.note(770,349,'三年以后',c.T(91,'三年'),gold,30);
});
words(92,93,'fankuan',[92,'label','汤显祖  ·  《牡丹亭》题词'],[[92,'情不知'],'line','情不知所起，一往而深。'],[[92,'生者'],'answer','生者可以死，死可以生。']);
words(94,95,'sunbeams',[94,'label','爱本身'],[95,'line','把被造的爱，'],[[95,'放到了'],'answer','放到了造物主的位置上。']);
scene(96,96,'letter',c=>{ // 没有名字的那一行留白
 panel(c.back,223,123,546,261,wood,'#463732');c.note(494,188,'迦太基',c.T(96,'迦太基'),gold,32);
 c.note(344,294,'姓名',c.T(96,'没有'),light,30);trace(c,c.back,'M412 304H698',c.T(96,'没有'),1.24,wood,2);
});
page(97,97,'melencolia','一','我得到了爱，我神秘地戴上了享受的桎梏，高兴地戴上了苦难的枷锁。');
scene(98,98,'vanitas',c=>{ // 心形旁长出一串锁环|得到了爱，紧接着十个金环从心的两侧合拢。喜悦和束缚同时留在画上。
 heart(c.back,500,220,2.62);const a=c.T(98,'戴上');
 for(let j=0;j<=16;j++){const g=group(c.svg,136+j*46,250+87*Math.sin(Math.PI*j/16),32*Math.cos(Math.PI*j/16));
 c.on(oval(g,0,0,33,j%2?7:15,gold,6),a-.45+Math.abs(8-j)*.17,.27);}
});
scene(99,100,'grace',c=>{ // 两枚婚戒在婚姻一词落下时相连
 const a=c.T(100,'男女'),b=c.T(100,'婚姻');c.note(495,94,'爱与身体',c.T(99,'圣经'),light,34);
 const x=oval(c.back,283,271,94,94,gold,9),y=oval(c.back,717,271,94,94,light,9);
 c.on(x,a-.43);c.on(y,a);c.move(x,b-1.43,1.34,{x:150});c.move(y,b-1.43,1.34,{x:-150});
});
words(101,102,'bible',[101,'label','《海德堡要理问答》  ·  108 问大意'],[[101,'不可奸淫'],'line','第七条诫命教导我们什么？'],[102,'quote','一切不贞都是神所咒诅的。'],[[102,'所以'],'answer','我们要从心里恨恶它。']);
words(103,103,'letter',[103,'label','第 108 问  ·  大意'],[103,'quote','无论已婚还是未婚，'],[[103,'贞洁'],'line','都要过贞洁、有节制的生活。']);
words(104,105,'dewitte',[104,'label','第 109 问  ·  大意'],[[104,'身体'],'line','我们的身体和灵魂都是圣灵的殿。'],[105,'quote','行为、举动、言语、思想和欲望'],[[105,'引诱'],'short','也包括引诱我们不贞的事。']);
words(106,106,'angelus',[106,'line','出了什么问题？'],[[106,'婚姻之外'],'quote','在婚姻之外去找爱'],[[106,'爱本身'],'answer','把爱本身当成了神']);
page(107,108,'pollice','二','我被充满着我的悲惨生活的写照和燃炽我欲火的炉灶一般的戏剧所赚取了。');
scene(109,109,'tavern',c=>{ // 台下人一面掉泪一面笑
 c.floor();const a=c.actor(675,239,{pose:'bow',face:'sad',f:-1}),p=c.actor(267,249,{face:'look'});
 a.p(.48,'face','cry');p.p(c.T(109,'台下')-.19,'think','sad');
 p.p(c.T(109,'好看')-.84,'open','smile');
});together(109,'剧场里','哭得越伤心，越觉得好看。');
page(110,110,'melencolia','二','人们愿意看自己不愿意遭遇的悲惨故事而伤心，这究竟为了什么？');
scene(111,112,'artofpainting',c=>{ // 戏散了，观众的目光转向自己
 c.floor();const q=reader(c,674,241,{f:-1}),p=c.actor(283,250,{pose:'point',face:'look'});
 p.p(c.T(111,'不是反对')-.18,'relax','neutral');q.fade(c.tl,c.T(112,'问题')-.54,0,.9);
 p.p(c.T(112,'问题')-.29,'think','worry',.67);c.pulse(p,c.T(112,'人心')-.36,19);
 c.note(673,203,'为什么别人的痛苦',c.T(112,'为什么')-.24,light,34);c.note(675,287,'变成我的享受？',c.T(112,'变成')-.3,gold,37);
});
verse(113,113,'bible','传道书 1:8  ·  节选','眼看，看不饱，耳听，听不足。');
scene(114,114,'sea',c=>{ // 向外望了很久，又把手放下
 c.floor();const p=c.actor(487,271,{pose:'think',face:'look'});
 p.p(c.T(114,'去看')-.34,{a1:106,e1:73,head:-15},'wow');p.p(c.T(114,'最后')-.26,'relax','tired',.78,{head:18});
});
words(115,115,'study',[115,'label','第二条线  ·  第四至五章'],[[115,'西塞罗'],'main','西塞罗和圣经']);
scene(116,117,'schoolmistress',c=>{ // 读者翻到学校指定的一页
 const p=reader(c,272);p.p(c.T(116,'照课程')-.36,'carry','neutral',.56,{head:16});
 c.note(665,181,'十九岁  ·  学校的功课',.52,wood,30);
 c.note(665,278,'西塞罗',c.T(116,'西塞罗')-.52,gold,50);p.p(c.T(117,'罗马人')-.39,{head:-6},'look');
 c.note(663,352,'罗马演说家',c.T(117,'罗马人')-.48,light,30);
});bg(117,'rome');
scene(118,119,'letter',c=>{ // 留下的残句|一页写满字的文章只剩三段墨痕，读到“改变”时，残页下方的灯火亮了。
 panel(c.back,159,67,683,293,wood,'#483733');
 const b=c.T(119,'失传'),d=c.T(119,'改变');
 c.note(500,143,'《赫尔顿西乌斯》',c.T(118,'劝人'),gold,41);
 for(let j=0;j<4;j++)for(let i=0;i<9;i++){
  const x=220+63*i,y=196+35*j,g=path(c.back,'M'+x+' '+y+'q12 -8 26 0t26 0',wood,4);
  if(![2,3,12,13,14,25,26].includes(9*j+i))c.off(g,b+.11*j+.04*i,.44);
 }
 lamp(c,c.svg,486,412,1.16,d-.87);c.sun(494,321,111,d-.23,.89);
});
page(120,120,'bible','四','这本书使我的思想转变，使我的祷告转向你，使我的希望和志愿彻底改变。');
scene(121,121,'sunbeams',c=>{ // 从手中书页抬起头来
 c.floor();const p=reader(c,310,279);p.p(c.T(121,'起身')-.24,'carry','look',.8,{head:-17});
 c.sun(677,169,125,c.T(121,'归向')-.62);c.pulse(p,c.T(121,'内容')-.54,15);
});together(121,'卷三第四章','向往不朽的智慧');
words(122,123,'fankuan',[122,'label','论语  ·  里仁'],[[122,'朝闻道'],'key','朝闻道，夕死可矣。'],[123,'quote','世上的好东西都可以不要，'],[[123,'这一样'],'answer','这一样我要。']);
scene(124,126,'letter',c=>{ // 一本典雅的书里少了一个名字|书脊两边的花纹逐渐写齐，中间一格始终空着。“基督”这个名字留在书外。
 const t=c.T(124,'那本书'),u=c.T(125,'母亲');
 panel(c.back,111,119,518,271,wood,'#503b31');path(c.back,'M370 120V389',gold,3);
 for(const x of [147,404])for(let j=0;j<5;j++)if(j!==2)trace(c,c.back,'M'+x+' '+(175+j*41)+'q22 -20 50 -3t50 0t50 0',t+.2*j,.64,wood,2.6);
 c.note(792,268,'基督',u-.2,gold,52);c.note(792,338,'母亲怀里的名字',u+.51,light,26);
 trace(c,c.svg,'M390 255H609',c.T(126,'没有'),1.26,sky,3);
});bg(125,'mother');
scene(127,128,'bible',c=>{ // 书页刚打开就合上了|读到“合上了”，宽阔的两页缩成竖立的书脊。真正敞开要等十多年。
 const t=c.T(128,'合上'),p=c.actor(240,245,{pose:'think',face:'look'});
 p.p(c.T(127,'嫌')-.28,'cross','frown',.63,{head:-14});
 const g=group(c.back,656,270);panel(g,-191,-141,382,282,wood,'#46372e');path(g,'M0 -139V139',gold);
 for(let i=0;i<5;i++)path(g,'M-166 '+(-78+38*i)+'h143m46 0h144',wood,3);
 c.move(g,t-.64,.72,{scaleX:.062,svgOrigin:'0 0'});p.p(t-.38,'stand','neutral');p.turn(c.tl,t-.34,-1,.54);
});together(127,'卷三第五章','我的傲气藐视圣经的质朴。');
words(129,130,'sunrise',[129,'label','改革宗的看法'],[[129,'普遍'],'line','神普遍恩典的预备'],[130,'quote','明白圣经，归向神，人靠自己做不到。']);
verse(131,131,'sunbeams','约翰福音 6:44  ·  节选','若不是差我来的父吸引人，','就没有能到我这里来的。');
scene(132,133,'avenue',c=>{ // 路上两位听道的人渐渐靠近
 c.floor();const a=c.actor(195,236,{face:'neutral'}),b=c.actor(447,236,{face:'look',c:sky});
 a.w(.62,529,4.1);b.w(1,719,3.99);
 b.turn(c.tl,c.T(132,'后来')-.31,-1,.65);a.p(c.T(133)-.52,'open','wow');b.p(c.T(133)-.26,'pray','content');
 c.pulse(a,c.T(133,'心')-.25,18);c.pulse(b,c.T(133,'火热')-.22,18);
});together(132,'路加福音 24:32  ·  节选','我们的心岂不是火热的吗？');
verse(134,134,'easter','路加福音 24:45','于是耶稣开他们的心窍，使他们能明白圣经。');
words(135,135,'bible',[135,'line','读不懂圣经，'],[[135,'心窍'],'answer','是心窍还没有开。']);
verse(136,136,'study','歌罗西书 2:3','所积蓄的一切智慧知识，都在他里面藏着。');
scene(137,138,'dawn',c=>{ // 十多年后才打开的书
 arch(c.back,275,420,1.07);c.floor();const t=c.T(138,'真正'),g=group(c.back,700,278);
 panel(g,-158,-115,316,230,wood,'#503e36');path(g,'M0 -114V115',gold);
 for(let j=0;j<4;j++)path(g,'M-124 '+(-59+j*40)+'h98m52 0h98',wood,3);
 gsap.set(g,{scaleX:.08,svgOrigin:'0 0'});c.move(g,t-.92,1.25,{scaleX:1,svgOrigin:'0 0'});
 c.note(264,109,'智慧的门口',c.T(137,'门口')-.62,gold,36);c.note(693,109,'十多年后',c.T(138,'十多年')-.47,light,35);
});bg(138,'bible');
words(139,140,'rain',[139,'label','第三条线  ·  第六至十二章'],[[139,'摩尼教'],'main','摩尼教和母亲的眼泪'],[140,'note','从第六章的一群人说起']);
scene(141,141,'melencolia',c=>{ // 把两声真理擦掉|呼应开场的两声“真理”，只留口头的字。说到“没有一丝一毫”时，两个字样相继消失。
 const a=c.T(141,'真理'),b=c.T(141,'没有');
 for(const [x,i] of [[269,0],[732,1]]){
  const p=c.actor(x,229,{f:i?-1:1,c:sky});p.p(a-.79+i*.53,'point','look');p.say(a-.23+i*.53,.61);
  const s=c.note(x,115,'真理',a-.51+i*.48,gold,40);c.off(s,b-.19+.29*i);p.p(b-.25,'stand','neutral');
 }
});together(141,'卷三第六章','却没有一丝一毫的真理。');
words(142,142,'letter',[142,'label','公元三世纪'],[[142,'摩尼教'],'main','摩尼教'],[[142,'一个叫'],'note','创立者  ·  摩尼']);
scene(143,143,'starry',c=>{ // 摩尼教所说的两种本源
 const l=c.T(143,'光明'),d=c.T(143,'黑暗'),f=c.T(143,'碎片');
 c.on(dot(c.back,238,250,93,gold),l-.35);c.on(oval(c.back,757,250,94,94,wood,3,night),d-.28);
 c.note(241,113,'光明',l-.32,light,33);c.note(757,113,'黑暗',d-.32,light,33);
 const s=path(c.svg,'M278 228L224 250L261 287Z',gold,2,light);
 c.on(s,f-.8);c.move(s,f-.66,1.43,{x:243});c.on(panel(c.svg,444,199,108,115,sky,'none'),c.T(143,'关在')-.53);
});together(143,'摩尼教的说法','灵魂是被关在身体里的光明碎片。');
words(144,145,'vanitas',[144,'label','摩尼教的说法'],[[144,'人犯罪'],'line','人犯罪，“不是我做的”。'],[[144,'另一种'],'quote','推给里面的另一种本性'],[145,'answer','我本人没有错。']);
words(146,146,'melencolia',[146,'label','从十九岁到二十八岁'],[[146,'大约'],'main','大约九年'],[[146,'听讲者'],'term','听讲者']);
words(147,148,'rainy',[147,'label','在错误的黑暗中'],[[147,'深坑'],'line','垢污的深坑'],[148,'answer','母亲莫妮卡']);
scene(149,153,'jdream',c=>{});
scene(154,155,'prayer',c=>{ // 一本书和一位不肯走的求告者
 c.floor();const p=c.actor(301,249,{face:'sad',pose:'pray'}),q=reader(c,688,255,{f:-1});
 q.say(c.T(154,'让他去')-.32,1.76,'neutral');q.p(c.T(155)-.27,'give','neutral');
 p.p(c.T(155,'哭着')-.81,'face','cry');p.p(c.T(155,'不肯')+.26,'pray','sad');
});together(154,'卷三第十二章  ·  主教的劝告','只要为他祈求神。');
words(156,156,'letter',[156,'label','卷三第十二章'],[[156,'这样'],'line','这样一个儿子是不可能死亡的。']);
scene(157,158,'rain',c=>{ // 一次次试着起身
 c.floor();const p=c.actor(330,268,{pose:'kneel1',face:'worry'});
 p.p(c.T(157,'站起来')-.91,'tense','worry',.93);p.p(c.T(157,'陷得')-.73,'kneel','sad',.94);
 p.p(c.T(158)-.25,'kneel1','tired');p.p(c.T(158,'站不起来')-.12,'kneel','sad');
 const q=c.actor(699,252,{f:-1,pose:'pray',face:'sad',appear:c.T(158,'母亲')-.46});q.p(c.T(158,'一直在求')-.86,'kneelPray','content',.94);
});
words(159,159,'study',[159,'line','主教的这句话，'],[[159,'一定'],'answer','不能当成一定应验的公式。']);
scene(160,161,'angelus',c=>{ // 书、人和时间|一本书，一个祷告的人，一只钟，按讲者提起的顺序出现。钟走了好几圈，人还在祈求。
 const a=c.T(160,'用书'),t=c.T(160,'时间');
 const g=group(c.back,224,305);panel(g,-90,-81,180,128);path(g,'M0 -81V46M-78 -43H-15M15 -43H78M-78 -12H-15M15 -12H78',gold,3);c.on(g,a-.39);
 const p=c.actor(491,242,{pose:'pray',face:'sad',appear:c.T(160,'用人')-.42});p.p(c.T(161,'十几年')-.37,'kneelPray','content');
 const h=group(c.back,781,268);oval(h,0,0,104,104,wood,3,night);for(let i=0;i<12;i++)path(group(h,0,0,i*30),'M0 -84V-95',gold,3);
 const j=path(h,'M0 0V-74',light,4);c.on(h,t-.46);c.move(j,t,c.end-t,{rotation:980,svgOrigin:'0 0'},'none');
});together(160,'母亲的祷告','神一直听，只是时候还没有到。');
words(162,162,'bible',[162,'label','三个建议'],[162,'main','怎么读卷三？']);
scene(163,164,'study',c=>{ // 读者从回忆转为祈祷
 const p=reader(c,310,258);p.p(c.T(164,'回忆录')-.27,'carry','look',.67,{head:22});
 c.sun(719,158,129,c.T(164,'跟神')-.5);p.p(c.T(164,'跟神')-.3,'pray','content',.79,{head:-11});
});together(163,'第一','当作一篇祷告来读');
page(165,165,'sunrise','三','你的慈爱始终遥遥覆庇着我。');
scene(166,167,'artofpainting',c=>{ // 同一面镜子换了卷次|镜中先是卷二的梨，再变成空心的轮廓。读到卷三，镜子照到的是自己的渴。
 const p=c.actor(248,254,{face:'look'});p.p(c.T(166,'镜子')-.46,'think','look');
 oval(c.back,693,258,168,189,gold,6,night);oval(c.back,693,258,154,174,wood,2);
 const q=pear(c.svg,689,273,2.8);c.on(q,c.T(166,'那棵')-.5);c.off(q,c.T(167));
 c.on(heart(c.svg,693,262,2.5,night),c.T(167)+.38);p.p(c.T(167,'心里')-.2,'pray','worry');
});together(166,'第二','当作一面镜子来读');
words(168,169,'vanitas',[168,'line','我们拿什么去填？'],[[168,'是爱'],'quote','爱  ·  刺激  ·  看戏  ·  动听的道理'],[169,'answer','那块地方本来是留给神的。']);
scene(170,172,'avenue',c=>{ // 走得很远的人已经回来|人先往远处走，讲到“写这一卷的人”时转身，回到出发点，重新看见身旁的光。
 const p=c.actor(236,228,{face:'neutral'});c.floor();
 p.w(c.T(170,'卷三')-.62,718,3.2);const t=c.T(171,'写这');p.turn(c.tl,t-.14,-1,.7);
 p.w(t+.58,272,3.47);p.p(c.T(172,'信主')-.37,'pray','look',.84,{head:-10});
 c.sun(151,203,105,c.T(172,'神却')-.58);
});bg(172,'sunbeams');together(170,'第三','带着盼望来读');
words(173,173,'letter',[173,'label','卷三共二十二讲'],[[173,'今天'],'line','导论  ·  逐章读二十讲  ·  总结']);
scene(174,176,'bible',c=>{ // 十二章排成二十讲|每章先放一本，第二和第六章加到三本，另四章加到两本。横看是十二章，逐本数就是二十讲。
 for(let i=0;i<12;i++){
  const x=92+i*74,top=[1,5].includes(i)?3:[3,6,7,10].includes(i)?2:1;
  c.note(x,401,'一二三四五六七八九十'.split('')[i]||['十一','十二'][i-10],.04,light,25);
  for(let j=0;j<top;j++){
   const t=i===1?c.T(174):i===5?c.T(174,'第六'):top===1?0:c.T(175)+([3,6,7,10].indexOf(i)*.5);
   c.on(panel(c.back,x-29,310-j*52,58,44,j?gold:wood,j?'#765333':'#403932',4),j?t+j*.26:.02);
  }
 }
 c.note(485,121,'逐章读  ·  二十讲',.13,gold,35);c.note(495,477,'另有导论、总结各一讲',c.T(176),jade,27);
});
words(177,178,'port',[177,'label','卷三导论  ·  三句话'],[178,'main','十七岁到十九岁'],[[178,'迦太基'],'line','迦太基的两年多']);
paired(179,180,'letter','三条线，三次寻找',[[179,'情欲'],'情欲和戏剧','爱',[180,'爱']],[[179,'西塞罗'],'西塞罗和圣经','智慧',[180,'智慧']],[[179,'摩尼教'],'摩尼教和母亲的眼泪','真理',[180,'真理']]);
words(181,181,'vanitas',[181,'line','毛病出在找的地方。'],[[181,'被造'],'quote','把被造的东西放到了神的位置上。']);
scene(182,183,'sunbeams',c=>{ // 岔路旁照旧有看顾的光
 c.floor();const a=c.actor(278,258,{f:1,pose:'pray',face:'sad'});a.p(c.T(183,'为他哭')-.34,'kneelPray','sad');
 const p=c.actor(492,227,{face:'neutral'});p.w(c.T(182,'岔路')-.51,791,4.48);
 trace(c,c.back,'M161 169Q503 4 865 164',c.T(182,'慈爱')-.73,3.5,gold,5);c.sun(705,122,96,c.T(183,'神都')-.71);
});together(182,'卷三第三章','你的慈爱始终遥遥覆庇着我。');
question(184,185,'prayer',[185,'我心里那块空着的地方，'],[[185,'现在'],'现在拿什么在填？']);
words(186,186,'bible',[186,'label','下一次'],[[186,'第一章'],'main','卷三第一章  ·  九句']);
page(187,187,'carthage2','一',bookText[187]);
scene(188,189,'port',c=>{ // 城门前停下来挥手，下一讲再进城
 c.floor();const p=c.actor(171,250,{face:'look'});arch(c.back,750,420,1.26);p.w(.16,528,3.5);
 c.note(742,80,'一口煎锅？',c.T(188,'一口')-.51,gold,34);p.p(c.T(188,'自己')-.1,'think','wow');
 p.p(c.T(189)-.18,'wave','smile');p.say(c.T(189,'拜拜')-.14,.58);
});
