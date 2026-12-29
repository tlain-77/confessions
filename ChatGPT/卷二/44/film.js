// 第九章。先辨认自己的笑，最后辨认自己向谁发出了那声邀请。
const honey='#f2ce85',jade='#9dc8b5',clay='#d98970',night='#222731',walnut='#684734';
const page=(a,b,art)=>book(a,b,art,'卷二 · 第九章',bookText.slice(a,b+1).join(''));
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
// 果皮上的两点褐斑和卷向右的叶子，承接上一讲。
function pear(parent,x=0,y=0,k=1,r=0){
 const g=group(parent,x,y,r,k);
 path(g,'M-1 -17Q-4 -27 4 -35',wood,2.4);
 path(g,'M0 -26Q5 -42 21 -33Q12 -21 0 -26Z',leaf,1.6,'#47694b');
 path(g,'M1 -20C-8 -22 -8 -11 -14 -3C-26 11 -13 22 0 20C18 23 24 6 13 -4C6 -13 10 -19 1 -20Z',honey,1.9,'#93823f');
 path(g,'M-8 -5Q-16 3 -10 9',light,1.7);
 dot(g,9,8,1.8,walnut);dot(g,4,12,1.3,walnut);
 return g;
}
function bough(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 path(a,'M-5 -56Q53 -90 99 -129T214 -185M82 -114Q136 -110 186 -130',walnut,12);
 path(a,'M-5 -60Q53 -94 99 -133T214 -189M82 -118Q136 -114 186 -134',wood,3);
 for(const [px,py,r] of [[41,-84,12],[95,-127,25],[127,-122,-8],[165,-158,48],[181,-130,12]]){
  const l=group(a,px,py,r);
  path(l,'M0 0Q-15 -37 -64 -25Q-45 11 0 0Z',leaf,1.9,'#385442');
  path(l,'M-53 -22Q-29 -16 -5 -3',leaf,1.3);
 }
 return a;
}
function laugh(c,p,t,span=1.2){
 p.face(c.tl,t,'laugh',.21);p.shakeBody(c.tl,t+.15,span,.8,3.82);
 const strokes=group(c.svg);
 path(strokes,'M-17 -3L-31 -21M0 -8V-32M17 -3L31 -21',honey,3.1);
 c.follow(strokes,s=>[...p.headAt(p.st).map((z,i)=>z-(i?p.H*.19+11:0)),0,.68+.29*ease((s-t)/.33)]);
 c.on(strokes,t,.33);c.off(strokes,t+span-.23,.32);
}
function stool(g,x,h=242){
 const y=420-h*.225;panel(g,x-39,y-3,78,11,wood,walnut,2);
 path(g,'M'+(x-31)+' '+(y+8)+'V419M'+(x+31)+' '+(y+8)+'V419',wood,6);
}
function ring(c,g,x,y,t){
 const bell=group(g,x,y);
 panel(bell,-22,-39,44,78,wood,'#3b3a3d');
 oval(bell,0,0,13,13,honey,3,walnut);
 c.on(bell,t-.57);
 return bell;
}
function slip(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 panel(a,-107,-140,214,280,wood,'#47392f',6);
 path(a,'M-101 -133H99V131H-101Z',honey,1.2);
 return a;
}
function flame(c,g,x,y,k,t,d){
 const root=group(g,x,y,0,k);
 const fire=path(root,'M0 0Q-49 -8 -29 -66Q-21 -49 -14 -55Q-23 -84 5 -130Q4 -98 23 -76Q50 -43 31 -22Q23 -6 0 0Z',clay,3,'#963e2d');
 const core=path(root,'M0 -4Q-23 -14 -12 -45L0 -77Q37 -21 0 -4Z',honey,2,'#f1bf56');
 c.on(root,t,.26);
 c.move(fire,t,.28,{scaleX:.82,scaleY:.75,rotation:4,transformOrigin:'50% 100%',yoyo:true,repeat:Math.floor(d/.28)});
 c.move(core,t,.19,{scaleX:1.17,scaleY:.73,rotation:-7,transformOrigin:'50% 100%',yoyo:true,repeat:Math.floor(d/.19)});
 return root;
}
function frame(c,x,y,sign,shade=wood){
 const g=group(c.back,x,y);panel(g,-109,-60,218,120,shade,night,7);
 path(g,'M-94 -45H94M-94 45H94',shade,1.6);
 c.note(0,0,sign,.09,shade,32,g);return g;
}

// 一个人，随后是三个人的笑。说到“心情”时，笑意收住。
scene(0,1,'study',c=>{
 c.floor(108,887);const p=reader(c,282);
 p.p(.12,'give','smile');p.say(.6,1.26);p.p(2.17,'carry','look',.76,{head:17});
 const a=c.T(1,'第八章'),b=c.T(1,'一个人');
 c.note(685,125,'第八章',a-.28,honey,34);
 p.p(b-.46,'give','neutral',.85);c.on(pear(c.back,681,280,2.27,-11),b-.53);
 p.yes(c.T(1,'绝不会')-.28,1,6);
});bg(1,'pears');
scene(2,2,'games',c=>{
 c.floor(127,894);
 const a=c.child(477,202,{face:'neutral',pose:'relax'});
 const t=c.T(2,'伙伴们'),b=c.child(142,186,{appear:.52,face:'smile'}),d=c.child(859,216,{appear:1.03,f:-1,face:'smile'});
 a.turn(c.tl,t-.85,-1,.51);b.w(.89,311,1.72);d.w(1.46,678,1.77);
 b.p(t-.67,'give','smile');laugh(c,b,t-.22);laugh(c,a,t+.42);
 d.p(t+.57,'open','smile');laugh(c,d,t+.96);
});
question(3,4,'prayer',[[3,'追问'],'那到底是一种什么样的心情？'],[4,'为什么一群人在一起就会那么兴奋？']);
scene(5,6,'dehooch',c=>{
 const p=c.actor(313,253,{pose:'think',face:'look'}),a=c.T(5,'笑'),b=c.T(6,'叹息');
 c.floor(103,911);p.p(a-1.53,'shrug','smile');laugh(c,p,a-.72,1.21);
 const mark=c.note(687,210,'笑',a-.67,honey,74);
 p.p(c.T(6)+.57,'think','neutral',.83);p.p(b-.74,'bow','sad',.91,{head:9});
 c.off(mark,b-1.14);c.note(676,232,'害人不浅的友谊',b-.31,light,39);
});
words(7,7,'study',[7,'label','忏悔录  ·  卷二'],[7,'main','通读第九章']);
page(8,10,'hands');page(11,12,'pears');page(13,13,'games');page(14,15,'study');
page(16,17,'prayer');page(18,19,'letter');page(20,21,'avenue');page(22,22,'vanitas');

words(23,24,'study',[23,'label','第一至四句'],[[23,'这是什么'],'line','这是什么心情？'],[24,'answer','很可耻，可我还是说不清。']);
scene(25,25,'pears',c=>{
 const p=c.child(333,208,{face:'neutral',pose:'stand'});c.floor(117,895);
 const b=c.T(25,'骗过'),a=c.T(25,'别人');
 p.p(b-.64,'think','grin');p.turn(c.tl,b+.44,-1,.45);
 const q=c.child(770,203,{face:'look',f:-1,appear:a-2.93});q.w(a-2.31,548,1.74);
 p.turn(c.tl,a-2.21,1,.47);p.p(a-1.64,'give','smile');laugh(c,q,a-.83);laugh(c,p,a-.34);
});
together(25,'第五至八句','骗过园主的那种笑，常常需要和别人一起。');
words(26,26,'prayer',[26,'label','第九至十二句'],[[26,'同一句话'],'quote','反复说了三遍'],[[26,'我一个人'],'line','我一个人绝对不会去做。']);
scene(27,27,'letter',c=>{
 const p=reader(c,438);c.floor(244,773);
 p.p(c.T(27,'长叹')-.49,'carry','sad',.69,{head:22,lean:12});
 p.p(c.T(27,'好')-.37,'give','neutral',.79);p.say(c.T(27,'好'),1.42,'look');
});
together(27,'第十三句','一声长叹');
scene(28,30,'hands',c=>{
 const p=c.actor(367,257,{pose:'think',face:'neutral'});c.floor(113,854);
 const t=c.T(29,'喜欢'),b=c.T(29,'兴奋'),a=c.T(30,'他的心');
 c.note(707,152,'喜欢什么？',t-.47,light,37);p.p(t-.34,'give','smile');
 c.note(707,245,'为什么而兴奋？',b-1.11,light,35);p.p(b-.91,'open','happy');
 p.p(a-.87,'relax','look',.85,{head:22});c.pulse(p,a-.47);
 c.note(707,346,'心爱什么？',a-.12,honey,38);
});
together(28,'忏悔录  ·  卷二第九章','这是什么心情呢？');
words(31,32,'letter',[31,'label','爱德华兹  ·  大意'],[[31,'写过'],'main','《宗教感情》'],[[32,'真正的'],'quote','真正的信仰，很大一部分在于圣洁的感情。']);
scene(33,34,'study',c=>{
 c.floor(198,806);
 const p=c.actor(482,274,{pose:'stand',face:'look'});
 p.p(c.T(33,'做了什么')-.63,'give','look',.7,{head:24});
 p.p(c.T(33,'欢喜')-1.02,'open','smile');
 p.p(c.T(34)-.25,'think','neutral');p.p(c.T(34,'我做了')-.44,'give','look',.67,{head:26});
 p.p(c.T(34,'还问')+.11,'relax','neutral',.61,{head:16});c.pulse(p,c.T(34,'我那时')-.16);
});
together(33,'两个问题','我做了什么？我那时是什么心情？');
page(35,35,'prayer');
scene(36,37,'vanitas',c=>{
 const a=c.T(36,'年少'),b=c.T(36,'不懂事'),t=c.T(37,'直接说');
 const l=frame(c,303,210,'年少轻狂'),r=frame(c,695,210,'不懂事');
 c.on(l,a-.64);c.on(r,b-.75);
 trace(c,c.svg,'M192 267L419 161',a+.47,.58,clay,4);
 trace(c,c.svg,'M582 267L806 161',b+.22,.55,clay,4);
 c.note(500,359,'龌龊　可耻',t-.21,honey,42);
});
verse(38,40,'bible','以斯拉记 9:6  ·  节选','我的神啊，我抱愧蒙羞，','不敢向我神仰面。','因为我们的罪孽灭顶，我们的罪恶滔天。');
scene(41,41,'prayer',c=>{
 const p=c.actor(510,265,{pose:'shrug',face:'talk'});c.floor(239,773);
 p.p(c.T(41,'解释')-.51,'relax','worry');p.p(c.T(41,'先承认')-.51,'kneelPray','sad',.74);
});
together(41,'真正的认罪','先承认');
question(42,43,'study',[42,'但究竟是怎样的呢？'],[[43,'承认'],'已经承认了可耻，'],[[43,'自己'],'这到底是怎么回事？']);
scene(44,45,'hands',c=>{
 const first=group(c.back,503,266);
 panel(first,-174,-74,348,148,wood,'#332b27');
 c.note(0,0,'我错了',c.T(44,'我错了')-.68,light,54,first);
 c.on(first,.31);const b=c.T(45,'再往下');
 c.follow(first,t=>[503,266-149*ease((t-b+.78)/.88)]);
 c.note(503,271,'我错在哪里？',c.T(45,'我错在哪里')-.58,honey,39);
 c.note(503,362,'我那时候到底想要什么？',c.T(45,'我那时候')-.34,honey,39);
});
verse(46,47,'bible','诗篇 19:12','谁能知道自己的错失呢？','愿你赦免我隐而未现的过错。');
words(48,48,'vanitas',[48,'label','追了这么久'],[[48,'最后'],'line','罪是说不透的。']);
words(49,50,'study',[49,'label','《上帝之城》卷十二第七章  ·  大意'],[[49,'看法'],'quote','要为一个罪恶的意志，'],[[50,'找出'],'line','找出一个真正的原因……']);
scene(51,52,'dawn',c=>{
 const glow=c.sun(647,226,210,.01,.56,.71);
 const lamp=group(c.back,644,335);
 panel(lamp,-55,-8,110,12,wood,walnut);
 path(lamp,'M-35 -8L-21 -139H25L35 -8M-44 -139H44L0 -180Z',wood,4,'#3b2f29');
 const window=panel(lamp,-18,-121,36,93,honey,'#f3cf7c',7,1.8);
 const p=c.actor(289,254,{pose:'think',face:'look'});c.floor(109,845);
 const t=c.T(51,'黑暗'),s=c.T(51,'耳朵'),u=c.T(52,'光的缺失');
 p.p(.35,'reach','look');c.off(glow,t-.66,.82);c.off(window,t-.62,.75);
 p.p(t+.24,'think','worry');p.p(s+.01,{a1:23,e1:157,head:21,lean:7},'look');
 c.note(644,91,'寂静',c.T(51,'寂静')-.62,wood,32);
 p.p(u-1.19,'relax','neutral');c.on(glow,u-.77,.87);c.on(window,u-.69,.85);
});
together(51,'眼睛与耳朵','用眼睛去看黑暗，用耳朵去听寂静。');
words(53,54,'letter',[53,'label','罪的根子上'],[[53,'也找不到'],'quote','找不到一个合理的理由。'],[54,'ref','帖撒罗尼迦后书 2:7  ·  节选'],[[54,'叫作'],'answer','那不法的隐意']);
scene(55,56,'prayer',c=>{
 c.floor(206,814);const p=reader(c,456);
 p.p(.44,'carry','worry',.9,{head:29,lean:14});
 p.p(c.T(56)-.29,'give','look',.9,{head:-10});
 p.p(c.T(56,'求神')-.65,'kneelPray','sad',.91);
 c.sun(530,121,124,c.T(56,'赦免')-.64,1.43,.4);
});
together(55,'诗篇 19:12  ·  节选','愿你赦免我隐而未现的过错。');

// 梨园内外。院门内的人和墙角的孩子，听见的是同一声门铃。
page(57,58,'pears');
words(59,59,'study',[59,'label','一点线索'],[[59,'线索'],'line','骗过了别人的得意']);
scene(60,61,'starry',c=>{
 c.floor(73,933);
 const limbs=group(c.back);bough(limbs,636,225,1);pear(limbs,634,224,1.63,-8);
 path(limbs,'M839 47Q787 122 781 241T799 411L877 416Q817 296 843 214Q861 135 861 47Z',wood,4,walnut);
 const adult=c.actor(178,249,{pose:'relax',face:'neutral'}),kid=c.child(476,195,{face:'look',pose:'stand'});
 const t=c.T(60,'半夜'),s=c.T(61,'拼命'),a=c.T(61,'骗过');
 adult.turn(c.tl,.8,-1,.56);
 kid.w(.18,577,1.41);kid.p(t-.72,'reachUp','look',.71,{head:-14});
 c.follow(limbs,u=>[8*Math.sin((u-t)*15)*ease((u-t+.23)/.28)*(1-ease((u-t-.92)/.64)),0]);
 adult.turn(c.tl,c.T(61)-.29,1,.51);
 adult.w(c.T(61)+.2,435,1.94);adult.p(s-.55,'give','frown');
 kid.turn(c.tl,s-.41,-1,.43);kid.p(s-.18,'tense','wow');
 adult.fade(c.tl,a-.88,0,.77);kid.p(a-.47,'think','grin');laugh(c,kid,a+.33,1.26);
});bg(61,'pears');
// 门外和拐角同时留在一幅画里，主人和孩子互相看不见。
scene(62,64,'dehooch',c=>{});
verse(65,65,'bible','箴言 10:23','愚妄人以行恶为戏耍，明哲人却以智慧为乐。');
verse(66,67,'letter','箴言 26:18–19','人欺凌邻舍，却说：“我岂不是戏耍吗？”','他就像疯狂的人抛掷火把、利箭与杀人的兵器。');
scene(68,68,'dehooch',c=>{
 c.floor(110,895);
 const prank=c.child(292,208,{pose:'think',face:'grin'});
 const home=c.actor(697,246,{pose:'stand',f:-1,face:'look'});
 const jamb=path(c.back,'M551 420V107H867V420',wood,7);
 const bell=ring(c,c.back,551,239,.26);
 prank.p(.59,'point','smile');laugh(c,prank,c.T(68,'玩笑')-.91,1.38);
 home.p(.48,'shrug','look',.72);
 const t=c.T(68,'真的伤害');
 home.p(c.T(68,'在挨')-.24,'cross','worry',.76,{head:14});
 home.p(t-.49,'bow','sad',.87);prank.p(t-.24,'relax','neutral',.71);
 c.off(bell,t-.39);c.off(jamb,t-.14);
});

// 只比较“独处”和“交谈”的相对次数，三十个小记号按组点亮。
page(69,69,'study');page(70,71,'games');
words(72,73,'geographer',[72,'label','一个人容易笑吗？'],[[72,'自问'],'line','奥古斯丁的自问自答'],[[73,'马里兰'],'quote','美国马里兰大学  ·  普罗文'],[[73,'研究'],'answer','人为什么会笑？']);
scene(74,74,'study',c=>{
 const a=c.T(74,'在一起'),b=c.T(74,'独自'),n=c.T(74,'三十倍');
 c.note(489,61,'笑的次数  ·  相对比较',.17,wood,27);
 c.note(185,171,'与人同在',a-.88,light,31);
 c.note(185,301,'独处',b-1.17,light,31);
 path(c.back,'M283 105V342',wood,2);
 for(let i=0;i<30;i++){
  const tick=path(c.back,'M'+(311+i*19)+' 140v60',honey,8);
  c.on(tick,a-.66+i*Math.max(.026,(n-a-.27)/30),.21);
 }
 c.on(path(c.back,'M311 271v60',jade,8),b-.66,.25);
 c.note(500,411,'约三十倍',n-.55,honey,43);
});
scene(75,76,'cafe',c=>{
 c.floor(139,858);
 stool(c.back,275,241);stool(c.back,722,237);
 const a=c.actor(275,241,{pose:'sit',face:'neutral'});
 const b=c.actor(722,237,{pose:'sit',f:-1,hair:true,face:'look'});
 panel(c.back,386,301,228,13,wood,walnut);path(c.back,'M413 315V419M583 315V419',wood,5);
 const q=c.T(75,'什么笑话'),t=c.T(76,'说话');
 a.p(.67,{a1:34,e1:59,head:-5},'neutral');b.p(q-.27,{head:8},'look');
 a.say(c.T(76)-.22,1.84,'smile');a.gesture(c.tl,c.T(76)-.21,1.57,.57);
 b.yes(t-.28,2);b.say(t+.46,.61,'smile');laugh(c,a,t+1.08);laugh(c,b,t+1.44);
});
scene(77,78,'bedroom',c=>{
 c.floor(114,873);
 const tv=group(c.back,703,214);
 panel(tv,-166,-108,332,216,wood,'#503e32',19);
 panel(tv,-148,-88,251,176,sky,'#232c3d',18);path(tv,'M-27 -108L-70 -158M-27 -108L31 -153M-107 108L-121 127M111 108L127 127',wood,5);
 oval(tv,130,-37,14,14,honey,2);oval(tv,130,15,14,14,wood,2);
 for(let i=0;i<4;i++)path(tv,'M118 '+(48+7*i)+'h23',wood,2);
 c.note(680,208,'情景喜剧',.28,light,29);
 const p=c.actor(293,259,{pose:'sit',face:'neutral'});stool(c.back,293,259);
 const a=c.T(77,'罐头'),b=c.T(78,'别人在笑');
 p.p(.88,{head:10},'look');
 for(const t of [a-.31,b-.59]){
  for(let j=0;j<3;j++){
   const ray=path(c.svg,'M'+(518-j*22)+' 193q-25 33 0 66',honey,4);
   c.on(ray,t+j*.15,.21);c.off(ray,t+.71+j*.15,.32);
  }
 }
 p.p(a+.34,{head:-6},'smile');p.p(c.T(77,'为什么')-.37,{head:8},'look');
 p.p(b+.25,{head:-6},'smile');laugh(c,p,c.T(78,'自己')-.13,1.58);
});
scene(79,80,'games',c=>{
 c.floor(80,922);const p=c.child(495,215,{pose:'think',face:'neutral'});
 const a=c.T(79,'一个人'),t=c.T(80);
 p.p(.57,'relax','look');p.p(a-.7,'cross','neutral');
 const q=c.child(191,190,{face:'grin',appear:t-1.02}),r=c.child(805,202,{face:'look',f:-1,appear:t-.42});
 q.w(t-.57,313,1.05);r.w(t,680,1.06);p.turn(c.tl,t-.52,-1,.46);
 laugh(c,q,t+.12,1.28);laugh(c,p,t+.68);laugh(c,r,t+1.21);
});
together(79,'笑会传染','的确，一个人不容易笑。');
scene(81,82,'study',c=>{
 c.floor(199,812);const p=reader(c,527,257,{face:'look'});
 const t=c.T(81,'补了'),b=c.T(82,'可笑');
 p.p(.35,'give','look');p.p(t-.64,'carry','neutral',.88,{head:28});
 p.p(b-.94,'carry','smile',.81,{head:13});laugh(c,p,c.T(82,'也会笑')-.42,1.36);
});
together(81,'一个人也会笑','看到或想到太可笑的事情，也会破颜而笑的。');
words(83,83,'letter',[83,'label','笑能解释多少？'],[[83,'笑能'],'quote','笑能解释一部分，'],[[83,'还不能',-.37],'line','还不能解释全部。']);
verse(84,85,'bible','传道书 7:6','愚昧人的笑声，好像锅下烧荆棘的爆声，','这也是虚空。');
scene(86,86,'vanitas',c=>{
 c.floor(137,871);
 const stove=group(c.back,500,417);
 for(const f of [-1,1])path(stove,'M'+(f*181)+' 0L'+(f*141)+' -213',wood,11);
 path(stove,'M-194 -287Q-154 -152 0 -152T194 -287Z',sky,4,'#242631');
 oval(stove,0,-287,194,24,sky,3,'#171c24');
 path(stove,'M-195 -275h-38v-11h36M196 -275h38v-11h-36',sky,6);
 const thorns=group(stove);
 for(let i=0;i<6;i++){
  const l=group(thorns,0,-17-i*4,i%2?i*3:-i*5);
  path(l,'M-113 0Q-42 -9 17 0T103 0M-66 -2L-86 -21M-34 -4L-17 -27M18 0L29 -19M76 3L65 -13',wood,3.4);
 }
 const a=c.T(86,'噼噼'),u=c.T(86,'没了');
 for(let i=-1;i<=1;i++){
  const f=flame(c,stove,i*53,-30,1-.32*Math.abs(i),.16+.12*i,u);
  c.off(f,u-.57+i*.11,.48);
 }
 for(let i=0;i<9;i++){
  const x=500+74*Math.sin(i*4.23),at=a-.57+i*.17;
  const spark=dot(c.svg,x,374,3.9,honey);
  c.on(spark,at,.12);c.move(spark,at,.61,{x:i%2?21:-29,y:-66-i*3});c.off(spark,at+.39,.21);
 }
 c.move(thorns,u-.57,.52,{opacity:.14});c.on(oval(c.back,500,408,96,6,wood,1,'#504541'),u-.43);
});
scene(87,88,'cradle',c=>{
 const bed=group(c.back,508,308);
 path(bed,'M-220 -113H220L177 0H-177Z',wood,5,'#59402d');
 path(bed,'M-168 0V58M168 0V58M-249 19Q0 153 249 19M-141 -94H141M-126 -77H126',wood,7);
 for(let i=-4;i<5;i++)path(bed,'M'+i*32+' -55v36',honey,2.5);
 const wrap=group(bed,0,-111);
 path(wrap,'M-101 -5Q-93 -42 -57 -44L85 -31Q142 -17 98 6L-86 12Z',light,3,'#806d57');
 path(wrap,'M-45 -32L-8 9M-1 -35L27 6M46 -31L67 6',light,2);
 const t=c.T(88,'以撒');
 c.on(wrap,t-.26,.73);c.sun(490,165,176,t+.12,1.65,.58);
 c.follow(bed,s=>[508,308,4.9*Math.sin((s-t)*3.42)*ease((s-t)/1.02)]);
 c.note(505,83,'以撒',t+.52,honey,37);
});
together(87,'创世记 21:6  ·  节选','神使我喜笑，凡听见的必与我一同喜笑。');
scene(89,89,'sunrise',c=>{
 c.floor(128,872);
 const a=c.actor(337,241,{pose:'open',face:'smile'}),b=c.actor(682,217,{f:-1,face:'smile',pose:'give'});
 laugh(c,a,.17);laugh(c,b,.58);const u=c.T(89,'恩典');
 c.sun(513,98,126,u-.8);a.p(u-.54,'pray','content',.81);b.p(u-.2,'pray','content',.75);
});

// 园中和院中。刀、火和一条被照亮的长凳交代彼得身边的变化。
page(90,91,'prayer');page(92,93,'pears');
words(94,94,'letter',[94,'label','第九至十二句  ·  再三申说'],[[94,'连着'],'line','我一个人不会做，'],[[94,'绝对',-.42],'key','绝对不会做。']);
scene(95,96,'starry',c=>{
 const t=c.T(95,'客西马尼'),u=c.T(96,'拔出');
 c.note(498,84,'客西马尼园',t-.48,wood,33);
 const scabbard=group(c.svg,429,281);
 path(scabbard,'M14 -25L-263 -14L-297 0L-263 14L14 25Z',wood,4,'#583f31');
 path(scabbard,'M4 -24V24M-16 -22V22M-251 -14V14',honey,4);
 const blade=group(c.back);
 path(blade,'M-270 0L-221 -19L-2 -20V19L-223 13Z',sky,3,'#70869a');
 path(blade,'M-252 0L-8 -7',light,2);
 panel(blade,-1,-53,12,106,honey,walnut);
 panel(blade,10,-12,111,24,wood,walnut);oval(blade,124,0,13,18,honey,3,walnut);
 for(let k=0;k<6;k++)path(blade,'M'+(19+k*15)+' -12l8 24',wood,1.7);
 c.follow(blade,s=>[444+308*ease((s-u+.33)/.93),281-53*ease((s-u-.23)/.9),-16*ease((s-u-.46)/.98)]);
 trace(c,c.svg,'M726 189l34 -37M740 196l52 -14',u+.39,.51,light,3.2);
 c.note(484,410,'门徒在身边',c.T(96,'大祭司')-.38,light,31);
});
scene(97,98,'dehooch',c=>{
 const a=c.T(97,'几个小时'),b=c.T(98,'火'),s=c.T(98,'彼得也');
 const yard=group(c.back,501,270);
 path(yard,'M-373 93V-88Q-272 -253 -176 -88V93M-176 -88Q0 -282 176 -88V93M176 -88Q272 -253 373 -88V93',wood,4);
 c.on(yard,a-.44,.89);
 c.floor(80,920);
 for(const [i,x] of [190,328,672,810].entries()){
  const chair=group(c.back);
  path(chair,'M'+(x-37)+' 389h74M'+(x-28)+' 393v26M'+(x+28)+' 393v26',wood,8);
  c.on(chair,b+.22+i*.21,.39);
 }
 c.note(500,195,'大祭司的院子',c.T(97,'大祭司')-.78,wood,32);
 c.on(oval(c.back,501,413,97,12,wood,3,'#534132'),b-.79);
 c.sun(500,357,140,b-.63,.91,.67);flame(c,c.svg,501,410,1.14,b-.63,c.end-b+1);
 trace(c,c.svg,'M636 388H707',s-.17,.69,honey,9);
 c.note(672,318,'彼得',s+.11,honey,28);
});
together(97,'路加福音 22:55','他们在院子里生了火，一同坐着，','彼得也坐在他们中间。');
words(99,100,'bible',[99,'ref','路加福音 22:56–57  ·  节选'],[[99,'使女'],'verse','“这个人素来也是同那人一伙的。”'],[100,'verse','彼得却不承认，说：'],[[100,'女子'],'line','“女子，我不认得他。”']);
scene(101,101,'avenue',c=>{
 const p=c.actor(499,241,{pose:'stand',face:'neutral'});c.floor(123,877);
 const t=c.T(101,'更勇敢'),s=c.T(101,'更软弱');
 const a=c.actor(182,215,{face:'smile',appear:.49}),b=c.actor(823,223,{f:-1,face:'smile',appear:.75});
 a.w(.92,339,1.78);b.w(1.03,672,1.88);
 a.p(t-.74,'give','smile');b.p(t-.53,'give','smile');
 p.p(t-.36,'open','smile',.67,{head:-8});
 a.p(s-1.97,'point','frown');b.p(s-1.53,'point','frown');p.p(s-.97,'tense','worry',.59);p.p(s-.22,'bow','sad');
});
together(101,'在一群人中间','可以变得更勇敢，也可以变得更软弱。');
scene(102,102,'hands',c=>{
 const t=c.T(102,'大权'),b=c.T(102,'查不出');
 const ledger=slip(c.back,629,240,1.04);c.on(ledger,t-.58);
 c.note(628,201,'查不出',b-.62,honey,33);c.note(628,278,'有什么罪',b+.22,light,33);
 const ring=group(c.back,293,230,-23);
 panel(ring,-74,11,148,68,wood,'#67362b',10);
 panel(ring,-32,-57,64,64,honey,walnut,12);
 oval(ring,0,-73,46,23,honey,3,walnut);
 path(ring,'M-59 49H59M-59 62H59',honey,2);
 c.on(ring,.16,.64);c.note(299,403,'彼拉多',c.T(102,'彼拉多')-.44,wood,33);
});
verse(103,104,'bible','马可福音 15:15','彼拉多要叫众人喜悦，就释放巴拉巴给他们，','将耶稣鞭打了，交给人钉十字架。');
book(105,105,'prayer','卷二 · 第九章 · 第十句','我的天主，这是我的心灵在你面前活生生的回忆。');
scene(106,107,'study',c=>{
 c.floor(93,927);const p=reader(c,258);
 const t=c.T(106,'推卸责任'),s=c.T(107,'摊开');
 p.p(.26,'give','neutral');p.p(t-.43,'carry','look',.66,{head:21});
 const sheet=slip(c.back,671,244,1.15);c.on(sheet,c.T(107,'神面前')-1.41,.81);
 const f=pear(c.back,671,231,1.87,-11);
 c.on(f,s-1.13,.53);c.note(673,335,'我的记忆',s-.74,honey,29);
 p.p(c.T(107,'神面前')-.86,'give','look',.93);
});
together(106,'一个人不会做','他是在神面前把记忆摊开来。');
// 工具留在画中，跟经文对照亚伦自己的讲法。
scene(108,113,'vanitas',c=>{});
scene(114,115,'hands',c=>{
 c.floor(126,884);const p=c.child(486,217,{face:'smile',pose:'give'});
 const left=c.child(301,198,{face:'smile'}),right=c.child(703,210,{f:-1,face:'smile'});
 const a=c.T(114,'影响'),b=c.T(115,'我的心');
 laugh(c,left,.3,1.22);laugh(c,right,.72,1.36);laugh(c,p,1.32,1.46);
 p.p(a-.36,'think','neutral');
 for(const q of [left,right])q.fade(c.tl,c.T(114,'可是')-.24,.18,.88);
 p.p(c.T(115)+.1,'relax','look',.76,{head:21});c.pulse(p,b-.86,18);p.p(b-.12,'bow','sad',.83);
});
words(116,116,'prayer',[116,'line','群体能解释罪，'],[[116,'却不能',-.39],'answer','却不能替我们承担罪。']);

// 原文中那声“走”先完整读一遍。拉丁文的两组词和两条相反的路随后才展开。
page(117,118,'letter');page(119,119,'games');
words(120,121,'study',[120,'label','第一段  ·  害人不浅的友谊'],[121,'line','唉，害人不浅的友谊，'],[[121,'不可思议'],'line','不可思议的思想诱惑。']);
scene(122,124,'letter',c=>{
 const t=c.T(123,'朋友'),b=c.T(123,'仇敌'),s=c.T(124,'像仇敌');
 c.note(500,60,'拉丁文',c.T(122,'拉丁文')-.45,wood,30);
 c.note(270,165,'amicus',t-.84,light,54);c.note(270,239,'朋友',t-.43,light,34);
 c.note(728,165,'inimicus',b-.64,honey,54);c.note(728,239,'仇敌',b-.31,honey,34);
 trace(c,c.back,'M324 268Q500 368 673 268',c.T(123,'同一个')-.42,1.25,wood,3);
 c.note(500,367,'inimica amicitia',c.T(124)-.15,light,39);
 c.note(500,433,'像仇敌一样的友谊',s-.57,honey,34);
});
verse(125,125,'bible','箴言 27:6','朋友加的伤痕出于忠诚，','仇敌连连亲嘴却是多余。');
verse(126,126,'avenue','箴言 13:20','与智慧人同行的，必得智慧。','和愚昧人作伴的，必受亏损。');
scene(127,128,'sierra',c=>{
 const t=c.T(127,'旷野'),s=c.T(128,'约拿单'),b=c.T(128,'树林'),u=c.T(128,'倚靠');
 const hill=path(c.back,'M75 394Q242 311 391 383Q590 208 923 327',wood,4);
 c.on(hill,.12,.54);
 for(let i=0;i<6;i++){
  const x=603+i*49,y=283+(i%2)*43;
  const g=group(c.back,x,y);
  path(g,'M0 21V-69M-32 -71L0 -38L32 -72',wood,4);
  path(g,'M-39 -57Q-68 -82 -42 -103Q-31 -139 6 -129Q51 -134 43 -97Q74 -74 44 -52L0 -71Z',leaf,2,'#364e45');
  c.on(g,t-.69+i*.12);
 }
 c.note(741,84,'大卫',t-.54,light,36);c.note(213,249,'约拿单',s-.41,honey,34);
 trace(c,c.svg,'M160 342C331 255 430 387 556 319Q601 302 689 324',s+.24,b-s+1.31,honey,4);
 trace(c,c.svg,'M663 306L692 325L659 331',b+1.13,.41,honey,3.7);
 c.sun(738,218,171,u-.57,1.18,.49);
});
together(127,'撒母耳记上 23:16','扫罗的儿子约拿单起身，往那树林里去见大卫，','使他倚靠神得以坚固。');
scene(129,129,'sunrise',c=>{
 const a=c.actor(378,256,{face:'smile',pose:'give'}),b=c.actor(510,249,{face:'worry',f:-1,pose:'stand'});
 c.floor(77,917);c.sun(191,124,126,.07);
 const hand=c.T(129,'倚靠神'),away=c.T(129,'害人');
 b.p(.24,'give','look');a.yes(hand-.3);
 for(const p of [a,b])c.touch(p,1,.28,away+.18,()=>[445,248],.41);
 b.p(away-.09,'stand','neutral');b.w(away+.4,774,c.end-away-.68);
 a.p(away+.54,'reach','worry');a.p(c.end-1.27,'relax','sad');
});
together(129,'朋友把人带向哪里？','倚靠神，还是离开神？');

// 从墙角的笑说到键盘。病房里只留下信纸、花和一张没有人像的相纸。
book(130,131,'study','卷二 · 第九章',bookText[130].replace(/^第二段，/,'')+bookText[131]);
scene(132,133,'dehooch',c=>{
 c.floor(111,883);
 const a=c.actor(260,246,{face:'smile'}),b=c.actor(440,231,{f:-1,face:'grin'}),d=c.actor(754,244,{f:-1,face:'neutral'});
 const t=c.T(132,'玩笑'),s=c.T(132,'伤害'),u=c.T(133,'什么也得不到');
 a.p(.27,'point','smile');laugh(c,a,t-.17);laugh(c,b,t+.46);
 b.turn(c.tl,s-1.53,1,.43);b.p(s-1.01,'point','grin');d.p(s-.49,'cross','worry');d.w(s+.21,862,1.61);
 const v=c.say(659,96,211,475,212,'只是玩笑',t+.38,honey);c.off(v,s-.24);
 b.p(u-.47,'give','neutral');a.p(u+.24,'shrug','look');b.p(c.T(133,'没有仇')-.44,'relax','sad',.69,{head:21});
});
function notice(g,x,y){
 const card=group(g,x,y);
 panel(card,-145,-145,290,290,'#ddae9e','#513837',7);
 panel(card,-134,-134,268,268,'#bc8477','none',3,1.4);
 for(let i=0;i<4;i++)path(card,'M-99 '+(2+i*18)+'h'+(i===3?104:198),wood,2);
 oval(card,77,90,23,23,'#d4968f',2);oval(card,77,90,18,18,'#d4968f',1.2);
 return card;
}
scene(134,135,'letter',c=>{
 const card=notice(c.back,366,244),a=c.T(134,'通知书'),b=c.T(135,'合影');
 c.on(card,c.T(134,'研究生')-.51);c.note(366,191,'录取通知书',a-1.41,light,36);
 c.note(697,126,'2022 年夏天',.21,wood,28);
 const flower=group(c.back,690,377);
 path(flower,'M4 -93Q10 -133 -14 -162M-2 -124L38 -148M-5 -134L-58 -148',leaf,3);
 path(flower,'M-36 -86L-40 -29Q-39 0 0 0T40 -29L36 -86Z',sky,2.3,'#32474b');
 path(flower,'M-27 -40H27M-36 -85H36',sky,2);
 for(const [x,y] of [[-60,-148],[39,-148],[-16,-168]]){
  const f=group(flower,x,y);
  for(let i=0;i<5;i++)oval(group(f,0,0,72*i),0,-12,8,11,light,1.4,'#b79382');
  dot(f,0,0,6,honey);
 }
 c.on(flower,c.T(134,'病床')-.51);
 const photo=group(c.svg,556,347,-8);
 panel(photo,-79,-69,158,138,light,'#b6a897',3);
 panel(photo,-72,-61,144,105,light,'#4c4e51',2);
 path(photo,'M-11 -18H11M0 -29V-7',wood,2);
 c.on(photo,b-.61,.69);c.floor(116,867);
});
scene(136,137,'letter',c=>{
 const card=notice(c.back,366,244);
 c.note(366,191,'录取通知书',.02,light,36);
 const msgs=group(c.back,724,123),a=c.T(136,'陌生人'),b=c.T(137);
 for(let i=0;i<5;i++){
  const g=group(msgs,i%2?19:-12,i*52);
  panel(g,-109,-20,219,40,'#8f8c88','#37373a',12,1.8);
  path(g,'M-81 -5h'+(127-9*i)+'M-81 7h'+(165-11*i),'#84858a',2.2);
  c.on(g,a-.46+i*.39,.46,.74);
 }
 c.off(msgs,b-.52,1.18);c.move(card,b+.17,1.61,{opacity:.4});
});
words(138,138,'prayer',[138,'label','讲者的追问'],[[138,'绝大多数'],'line','素不相识'],[[138,'得不到'],'quote','得不到任何好处，'],[[138,'没有任何仇',-.43],'quote','也没有任何仇要报。']);
scene(139,140,'study',c=>{
 const keys=group(c.back,256,248);panel(keys,-145,-76,290,152,wood,'#252932',9);
 const t=c.T(139,'起哄'),a=c.T(140,'摇梨树'),b=c.T(140,'同一颗心');
 for(let i=0;i<3;i++)for(let j=0;j<8;j++){
  const cap=panel(keys,-130+33*j,-61+31*i,27,25,wood,'#424246',3,1.3);
  if(i+j===4)c.move(cap,t-.61+i*.23,.17,{y:3,fill:honey,repeat:1,yoyo:true});
 }
 panel(keys,-85,37,170,24,wood,'#424246',3,1.3);
 c.note(254,387,'键盘前',.49,wood,30);
 const crown=group(c.back);
 bough(crown,679,247,.81);pear(crown,679,248,1.34,-3);
 c.on(crown,c.T(140)+.12,.85);c.note(733,387,'梨树下',a-.37,wood,30);
 trace(c,c.back,'M408 240H480M520 240H612',a+.18,.84,wood,2);
 c.on(heartGold(c.svg,500,239,23),b-.77,.48);
 c.note(501,103,'同一颗心',b-.52,honey,39);
});
words(141,142,'letter',[141,'label','2023 年  9 月'],[[141,'最高人民法院'],'quote','最高人民法院、最高人民检察院、公安部'],[142,'line','《关于依法惩治网络暴力违法犯罪的指导意见》']);

// 杯中水面一直没有变化，变的是面对起哄时的表情。
book(143,144,'study','卷二 · 第九章',bookText[143].replace(/^第三段，/,''));
paired(145,145,'hands','为什么感到羞愧？',[145,'做了坏事','羞愧',[145,'羞愧']],[[145,'现在'],'不肯一起干坏事','反而觉得丢脸',[145,'反而',-.54]]);
scene(146,148,'tavern',c=>{
 c.floor(127,873);stool(c.back,334,249);stool(c.back,672,252);
 const p=c.actor(334,249,{pose:'sit',face:'smile'}),q=c.actor(672,252,{f:-1,pose:'sit',face:'smile'});
 panel(c.back,403,308,193,12,wood,walnut);path(c.back,'M423 321V420M578 321V420',wood,7);
 function cup(parent){
  const g=group(parent);
  path(g,'M-18 -23L-13 23H13L18 -23Z',light,2,'#674234');oval(g,0,-23,18,4,light,1.9,'#542e23');
  path(g,'M-15 -8Q0 -5 15 -8',honey,2);return g;
 }
 const still=cup(c.svg),raise=cup(c.svg);
 const a=c.T(146,'不喝酒'),b=c.T(147,'起哄'),t=c.T(148,'自己的'),d=c.T(148,'难为情');
 c.follow(still,()=>[439,284]);
 q.p(a-.9,{a1:77,e1:22,head:3},'smile');
 c.touch(q,1,a-.96,b-.13,()=>[600,284],.39);
 const ask=c.say(518,86,342,665,205,'不喝就是不给面子',b-.32,honey);
 q.p(b-.46,{a1:52,e1:78,head:-9},'grin',.71);
 c.follow(raise,s=>[...mix([583,284],wrist(q,1,-17,-3),ease((s-b+.57)/.59)),0]);
 q.say(b+.34,1.39,'smile');
 p.p(a-.46,{a1:58,e1:61,head:6},'neutral');p.p(b-.11,{a1:73,e1:49,head:12},'worry');
 p.p(t-.59,{a1:14,e1:31,a2:11,e2:38,head:21,lean:11},'sad',.96);
 p.blush(c.tl,d-.59,.54);c.off(ask,d-1.37);
});
verse(149,150,'bible','箴言 1:11','他们若说：“你与我们同去，','我们要埋伏流人之血，要蹲伏害无罪之人。”');
words(151,151,'letter',[151,'quote','“你与我们同去。”'],[[151,'就是',-.47],'warm','“走，干一下！”']);
words(152,152,'prayer',[152,'label','《威斯敏斯特信条》  ·  第二十章'],[[152,'信条'],'line','唯独神是良心的主。']);
scene(153,153,'sunbeams',c=>{
 c.floor(90,919);
 const p=c.actor(503,254,{face:'look',pose:'think'});
 const chair=frame(c,245,239,'酒桌'),mates=frame(c,754,236,'伙伴');
 const crowd=group(c.back,502,77);
 panel(crowd,-148,-46,296,92,wood,night,8);c.note(0,0,'网上的人群',.17,wood,32,crowd);
 const t=c.T(153,'酒桌'),b=c.T(153,'伙伴'),a=c.T(153,'网上'),u=c.T(153,'只向神');
 p.turn(c.tl,t-.77,-1,.44);c.off(chair,t+.21);
 p.turn(c.tl,b-.62,1,.46);c.off(mates,b+.23);
 p.p(a-.54,'relax','look',.64,{head:-13});c.off(crowd,a+.41);
 c.pulse(p,u-.85);p.p(u-.61,'kneelPray','content',.94);c.sun(554,161,134,u-.42);
});
together(153,'良心归谁管？','只向神负责。');
verse(154,155,'bible','约翰福音 15:13、15  ·  节选','人为朋友舍命，人的爱心没有比这个大的。','……我乃称你们为朋友。');
scene(156,157,'pears',c=>{
 const twig=group(c.back);
 bough(twig,296,275,1.11);pear(twig,295,275,1.87,-8);
 const t=c.T(156,'带到'),b=c.T(157,'为了'),a=c.T(157,'十字架');
 c.note(281,411,'梨树下',t-.51,wood,31);
 const cross=group(c.back,744,242);
 path(cross,'M-13 -171H13V-90H93V-64H13V150H-13V-64H-93V-90H-13Z',honey,2.6,'#7b5435');
 c.on(cross,b-1.04,1.16);c.sun(741,162,160,b-.41,1.31);
 trace(c,c.back,'M353 306Q484 358 531 297T729 301',c.T(157)-.18,a-c.T(157)+.42,wood,3);
 c.note(741,430,'十字架',a-.39,honey,31);c.move(twig,b+.54,1.69,{opacity:.43});
});bg(157,'sunbeams');

// 最后把问话从墙那边换到自己这一边。
words(158,160,'study',[158,'label','第九章  ·  三句话'],[159,'term','第一句'],[[159,'罪的根子'],'quote','罪的根子上找不到一个合理的理由。'],[[160,'只能说'],'line','谁能了解罪恶？']);
scene(161,161,'games',c=>{
 c.floor(153,856);
 const a=c.child(265,206,{face:'smile'}),b=c.child(498,198,{face:'look',f:-1}),d=c.child(734,211,{face:'look',f:-1});
 const t=c.T(161,'笑得'),s=c.T(161,'胆子'),u=c.T(161,'也更容易');
 laugh(c,a,t-1.11);laugh(c,b,t-.73);laugh(c,d,t-.21);
 a.p(s-.26,'open','grin');b.p(s-.11,'point','smile');d.p(s+.21,'give','smile');
 b.turn(c.tl,u-.35,1,.47);a.p(u+.35,'point','neutral');d.p(u+.53,'tense','look');
});
together(161,'第二句','一群人在一起笑得更多，胆子更大。');
scene(162,163,'prayer',c=>{
 const a=c.child(265,206,{face:'neutral',pose:'point'}),b=c.child(498,198,{face:'look',pose:'point'}),d=c.child(734,211,{face:'look',f:-1,pose:'tense'});c.floor(153,856);
 const t=c.T(162,'不能替'),s=c.T(163,'我的心');
 for(const p of [a,d])p.fade(c.tl,t-.28,.09,.86);
 b.p(t+.13,'think','worry');b.p(c.T(163,'承认')-.47,'relax','sad',.79,{head:21});c.pulse(b,s-1.07,18);
 b.p(s-.29,'pray','content',.87);
});
together(162,'第二句','群体能解释罪，却不能替我们承担罪。');
words(164,164,'vanitas',[164,'label','第三句  ·  害人的友谊'],[[164,'友谊'],'quote','让人为自己的羞耻心感到羞耻。']);
words(165,166,'sunrise',[165,'label','真正的朋友'],[[165,'朋友'],'line','使我们倚靠神得以坚固。'],[166,'answer','最大的朋友为我们舍命。']);
scene(167,168,'dehooch',c=>{
 const a=c.actor(296,240,{pose:'stand',face:'neutral'}),b=c.actor(702,249,{f:-1,face:'look',pose:'think'});c.floor(160,843);
 const from=c.T(168,'有人对我'),to=c.T(168,'我有没有');
 const left=c.say(377,84,256,324,176,'走，干一下！',from+.27,honey);
 a.p(from-.2,'give','smile');a.say(from+1.12,1.25,'neutral');
 b.p(from+.43,'tense','worry');c.off(left,to-.42,.34);
 c.say(377,84,256,679,168,'走，干一下！',to-.22,honey);
 a.p(to-.15,'relax','look');b.p(to-.16,'give','neutral');b.say(to+.27,.71,'worry');
});
together(167,'留给自己的问题','有没有人对我说过？我有没有对人说过？');
words(169,170,'study',[169,'label','下一次  ·  第十章'],[[169,'最后一章'],'quote','卷二的最后一章，只有五句。'],[[170,'不愿意'],'quote','他不愿意再看那些丑恶了。'],[[170,'现在'],'answer','他现在需要的是神。']);
scene(171,172,'sierra',c=>{
 c.floor(98,905);const p=reader(c,288);
 const a=c.T(171,'离开了神'),b=c.T(171,'饥馑');
 p.p(.29,'carry','look',.89,{head:18,lean:4});
 const land=group(c.back);
 trace(c,land,'M495 312Q586 274 660 300Q715 238 887 302M602 320L643 339L621 361M745 304L722 322L768 356M722 322L670 346',a-.61,1.63,wood,3.5);
 c.note(690,177,'饥馑的区域',b-.57,light,39);
 p.p(b-.93,'give','sad',.81);p.p(c.T(172)-.53,'carry','smile',.63,{head:4});
 p.p(c.T(172)+.14,{a1:132,e1:21},'smile',.48);p.waveHand(c.tl,c.T(172)+.6,1.13,.64);
});
