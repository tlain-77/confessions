// 卷二总结。开卷一颗梨落在地上，合卷前，梨的剖面显出一颗心。
const honey='#f2ce85',jade='#9dc8b5',clay='#d98970',night='#222731',walnut='#684734';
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
// 装订线与褐色封皮。十章的位置在前后两次提纲中保持不变。
function tablet(g,x,y,w,h){
 const b=group(g,x,y);
 panel(b,-w/2,-h/2,w,h,wood,'#44372f',9);
 panel(b,-w/2+8,-h/2+8,w-16,h-16,wood,'none',5,1.4);
 path(b,'M'+(-w/2+23)+' '+(-h/2)+'v'+h,wood,2);
 return b;
}
function heart(g,x,y,k=1,color=clay){
 const a=group(g,x,y,0,k);
 path(a,'M0 35C-9 23 -53 1 -35 -26Q-19 -44 0 -22Q21 -44 35 -26C53 1 9 23 0 35Z',color,3,'#a14f43');
 path(a,'M-29 -12Q-29 -23 -20 -24',light,2);
 return a;
}
function coin(g,x,y,k=1){
 const a=group(g,x,y,0,k);
 oval(a,0,0,22,22,honey,2,'#977042');
 oval(a,0,0,17,17,honey,1.6);
 panel(a,-5,-5,10,10,honey,night,1,2);
 return a;
}
function thorn(g,x,y,k=1){
 const v=group(g,x,y,0,k);
 path(v,'M0 0C-12 -66 17 -72 -2 -130Q-16 -179 10 -207M-1 -65Q42 -89 49 -126M0 -110L-41 -162M-4 -28L-43 -86',leaf,5);
 path(v,'M-4 -40L-23 -59L-3 -50M2 -93L22 -117L2 -104M-7 -154L-26 -180L-7 -168M29 -92L25 -122L37 -105M-25 -143L-23 -167L-34 -154',leaf,2,'#6f865a');
 return v;
}
function drop(c,x,y,z,t,k=1){
 const a=pear(c.svg);
 return c.follow(a,v=>{
   const u=clamp((v-t)/.72),b=clamp((v-t-.72)/.43);
   return [x+19*u+21*b,y+(z-y)*u*u-86*b*(1-b),10+44*u+40*b,k];
 });
}
function portal(c,x,t){
 const g=group(c.back,x,420);
 path(g,'M-77 0V-220Q0 -304 77 -220V0Z',wood,5,'#3f322c');
 panel(g,-46,-178,92,177,honey,'#b27a47',5);
 path(g,'M-38 -170L8 -153V-14L-38 -1Z',wood,3,walnut);
 dot(g,0,-84,4,honey);c.on(g,t);return g;
}

scene(0,1,'study',c=>{
 c.floor(146,860);
 const p=reader(c,314),t=c.T(1,'第十章'),b=c.T(1,'读完',1);
 p.p(.18,'give','smile');p.say(.55,1.36);
 p.p(2.48,'carry','look',.8,{head:19});
 const cover=tablet(c.back,658,261,196,261);
 c.on(cover,t-.9);c.note(11,-28,'卷二',t-.77,honey,43,cover);
 c.note(11,56,'第十章',t-.28,light,28,cover);
 p.yes(b-.56,1,6);
});
words(2,3,'letter',[2,'label','《忏悔录》里最短的一卷'],[[2,'只有'],'big','十章'],[3,'line','一次导论，十五次细读']);
scene(4,5,'bible',c=>{
 const p=reader(c,281,248),t=c.T(4,'串起来'),a=c.T(5,'公元');
 c.floor(114,894);p.say(.43,1.84,'look');p.p(t-.81,'give','smile');
 trace(c,c.back,'M476 257Q554 235 671 257T877 249',t-1.58,1.53);
 for(let i=0;i<10;i++)c.on(dot(c.svg,480+i*43,257-9*Math.sin(i*.72),7,i===9?clay:honey),t-1.51+i*.14,.24);
 c.note(673,162,'公元 370 年前后',a-.41,light,35);
 p.p(a+.56,'carry','look',.8,{head:17});c.note(672,350,'十六岁',c.T(5,'十六岁')-.72,honey,44);
});
together(4,'第十七讲','把十章从头到尾串起来');
scene(6,7,'avenue',c=>{
 const a=c.T(6,'马杜拉'),b=c.T(6,'回到'),u=c.T(7,'闲了一年'),v=c.T(7,'凑够');
 c.note(189,203,'马杜拉',a-.63,light,31);dot(c.back,189,254,8,wood);
 c.note(480,287,'塔加斯特',b-.28,honey,31);dot(c.back,480,230,8,honey);
 trace(c,c.back,'M189 254Q341 171 480 230',b-.45,1.43);
 c.on(oval(c.back,480,230,23,23,honey,2),u-.38);
 c.note(480,138,'闲了一年',u-.14,honey,37);
 for(let i=0;i<3;i++)c.on(coin(c.back,447+i*33,369,.81),v-.94+i*.28,.27);
 trace(c,c.back,'M480 230Q665 298 820 169',v+.28,1.38,jade);
 c.on(dot(c.back,820,169,8,jade),v+1.38,.2);
 c.note(820,225,'迦太基',c.T(7,'迦太基')-.51,jade,31);
});
scene(8,8,'pears',c=>{
 c.floor(149,873);const t=c.T(8,'摇下'),b=bough(c.back,264,403,1.66);
 c.note(734,166,'一件小事',c.T(8,'很小')-.53,light,40);
 c.move(b,t-.41,.144,{rotation:2.85,transformOrigin:'0% 98%',yoyo:true,repeat:5});
 drop(c,492,243,394,t+.29,1.35);
});
scene(9,9,'study',c=>{
 c.floor(130,894);pear(c.back,293,390,1.47,94);
 const t=c.T(9,'整整'),a=tablet(c.back,697,253,231,319);
 c.note(287,186,'三十年后',.1,light,40);
 trace(c,c.back,'M351 357Q395 253 532 251',t-1.93,1.65,wood);
 c.on(a,t-.73,.79);c.note(10,-41,'卷二',t-.31,honey,52,a);
 c.note(10,55,'十六岁那年',c.T(9,'回想')-.46,light,29,a);
});
words(10,11,'letter',[10,'label','卷二的五个部分'],[11,'main','一　为了爱你'],[[11,'怎样'],'quote','怎样回忆过去？'],[[11,'第一章'],'note','第一章']);
scene(12,12,'rain',c=>{
 const t=c.T(12,'情欲'),p=c.child(296,223,{face:'look',pose:'relax'});
 c.floor(99,842);
 c.pulse(p,t-.26);p.p(t-.51,'think','worry');
 c.note(645,141,'情欲',t-.25,light,35);
 c.note(645,219,'父母　伙伴',c.T(12,'父母')-.19,light,35);
 c.note(645,308,'神的打击',c.T(12,'神的')-.13,honey,38);
 p.p(c.T(12,'打击')-.48,'bow','sad',.78);
});
together(12,'第二、三章','二　十六岁的迷雾');
scene(13,13,'pears',c=>{
 bough(c.back,185,398,1.38);pear(c.back,377,267,1.55,9);
 c.note(713,204,'梨树下',c.T(13,'一棵')-.46,honey,41);
 c.note(713,302,'偷窃这件事',c.T(13,'偷窃')-.28,light,32);
});
together(13,'第四章','三　一棵梨树');
paired(14,15,'study','余下的六章', [14,'四　为什么偷？','第五、六、八、九章',[14,'第五']], [15,'五　良医和饥荒','第七、十章',[15,'第七']]);

// 为了爱你。三次回头，最后一次把目光从过去移开。
words(16,16,'bible',[16,'label','第一章'],[[16,'第一部分'],'key','为了爱你']);
book(17,18,'study','卷二 · 第一章','我愿回忆我过去的污秽和我灵魂的纵情肉欲，并非因为我流连以往，而是为了爱你，我的天主。');
scene(19,20,'letter',c=>{
 const b=tablet(c.back,266,250,216,292);c.on(b,.1);
 c.note(12,-23,'忏悔录',.27,honey,43,b);c.note(12,58,'Confessiones',c.T(19,'拉丁文')-.58,light,21,b);
 const t=c.T(20,'承认'),a=c.T(20,'赞美');
 trace(c,c.back,'M381 240Q436 172 525 172',t-.87,.78,wood);c.note(688,170,'承认自己的罪',t-.37,light,39);
 trace(c,c.back,'M381 258Q436 326 525 326',a-.88,.78,honey);c.note(688,326,'赞美神',a-.32,honey,39);
});
paired(21,21,'hands','卷二的第一句',[[21,'回忆污秽'],'回忆污秽','认罪',[21,'认罪']],[[21,'为了爱你'],'为了爱你','赞美',[21,'赞美',-.52]]);
scene(22,23,'sunset',c=>{
 const p=c.actor(707,245,{pose:'stand',face:'look'});c.floor(124,879);
 const t=c.T(22,'回头'),a=c.T(23,'美化');
 p.turn(c.tl,t+.24,-1,.57);p.p(t+1,'think','neutral');
 const frame=group(c.back,318,251);panel(frame,-131,-88,262,176,wood,night);
 bough(frame,-99,107,.86);pear(frame,21,26,.85,11);c.on(frame,t+.53);
 c.sun(312,239,178,a);p.p(a+.41,'open','smile');p.yes(c.T(23,'好日子')-.88,1,6);
});
together(22,'回头看过去','美化　那也是一段好日子。');
scene(24,25,'vanitas',c=>{
 const p=c.actor(707,245,{pose:'think',face:'sad',f:-1});c.floor(124,879);
 const frame=group(c.back,318,251);panel(frame,-131,-88,262,176,wood,night);
 bough(frame,-99,107,.86);pear(frame,21,26,.85,11);
 const label=c.note(315,91,'绝望',c.T(24,'绝望')-.27,clay,38);
 p.p(c.T(24,'恨自己')-.43,'face','sad');p.p(c.T(24,'抬不起头')-.61,'bow','sad',.9);
 const t=c.T(25,'对着神');c.off(frame,t-1,.81);c.off(label,t-1);
 c.sun(306,174,185,t-.77);c.note(316,234,'为了爱你',t+.1,honey,49);
 p.p(t-.6,'pray','neutral',.74,{head:-13});p.p(t+.53,'kneelPray','look',1.02);
});bg(25,'prayer');
book(26,26,'hands','卷二 · 第一章','怀着满腔辛酸，追溯我最险恶的经历，为了享受你的甘饴。');
paired(27,28,'study','同一句话里',[27,'辛酸','甘饴',[27,'甘饴']],[28,'想起自己的罪','想起神的赦免',[28,'神怎么']]);
scene(29,31,'doctor',c=>{
 const t=c.T(30,'清理干净'),a=c.T(31,'愈合');
 c.note(497,98,'清创',c.T(29,'外科')-.59,honey,40);
 const gauze=group(c.back,500,279);
 panel(gauze,-219,-59,438,118,wood,'#735243',56);
 path(gauze,'M-79 0Q-7 28 76 -6M-79 0Q-6 -24 76 -6',clay,4);
 for(const [x,y] of [[-54,-2],[-8,4],[29,-7],[51,-2]])c.off(dot(gauze,x,y,5,night),t+.008*x,.24);
 const pad=group(c.svg);panel(pad,-31,-47,62,71,light,'#dfd4c5',9);
 for(let x=-18;x<26;x+=11)path(pad,'M'+x+' -34v39',wood,2);
 c.on(pad,t-1.61);c.follow(pad,v=>[402+195*ease((v-t+.77)/1.54),181+94*ease((v-t+1.39)/.57)-94*ease((v-t-.77)/.68),-9]);
 c.off(pad,t+.96);
 const strip=group(c.svg);panel(strip,410,247,180,58,honey,'#c8ad83',8);panel(strip,465,250,70,52,light,'#e1d5bc',4);
 c.on(strip,a-.87,.76);
});
together(29,'第一章的比喻','清创是疼的，可那是为了愈合。');
verse(32,34,'bible','诗篇 32:5','我向你陈明我的罪，不隐瞒我的恶。','我说，我要向耶和华承认我的过犯，','你就赦免我的罪恶。');
scene(35,38,'prayer',c=>{});
words(39,39,'study',[39,'label','《海德堡要理问答》'],[[39,'人的罪'],'line','人的罪和苦难'],[[39,'神的拯救'],'line','神的拯救'],[[39,'人的感恩'],'answer','人的感恩']);
scene(40,41,'letter',c=>{
 c.floor(110,880);const p=reader(c,284);
 p.p(.3,'carry','look',.6,{head:18});
 for(let i=0;i<10;i++){
  const x=470+i*43;c.on(panel(c.back,x,189,33,122,wood,i===9?walnut:night,2),.52+i*.14,.28);
  c.on(panel(c.back,x+4,201,25,9,honey,honey,1),c.T(41,'每一章')-.52+i*.16,.2);
 }
 c.note(679,119,'每一章里的拯救',c.T(41,'拯救')-.58,honey,33);
 p.p(c.T(41,'感恩')-.93,'give','smile',.77);p.yes(c.T(41,'感恩'),1,5);
});
together(40,'《忏悔录》卷二','整本书是用感恩的口气写的。');

// 迷雾、疼痛和荆棘。先看它们来自哪里，再看它们阻住了什么。
words(42,43,'rainy',[42,'label','第二、三章'],[[42,'十六岁'],'main','十六岁的迷雾'],[43,'quote','这时我所喜欢的不过是爱与被爱。']);
scene(44,44,'avenue',c=>{
 c.floor(140,871);
 const l=c.actor(264,236,{face:'look'}),r=c.actor(742,228,{face:'look',f:-1});
 l.w(.19,410,1.53);r.w(.71,588,1.49);
 l.p(1.78,'give','smile');r.p(2.32,'give','smile');
 const t=c.T(44,'活在爱里');c.pulse(l,t-1.65,15);c.pulse(r,t-.66,15);
 l.yes(t-.42);r.yes(t+.06);
});
together(44,'爱与被爱','想爱人，也想被人爱。');
words(45,46,'dawn',[45,'label','哈佛大学成人发展研究'],[[45,'跟踪'],'note','八十多年的跟踪'],[46,'quote','什么让人一辈子过得好？'],[[46,'好的关系'],'key','好的关系']);
book(47,48,'rain','卷二 · 第二章','从我粪土般的肉欲中，从我勃发的青春中，吹起阵阵浓雾，笼罩并蒙蔽了我的心，以致分不清什么是晴朗的爱，什么是阴沉的情欲。');
scene(49,49,'rainy',c=>{
 const p=c.actor(461,257,{pose:'think',face:'look'});c.floor(193,831);c.pulse(p,.32,18);
 const t=c.T(49,'自己');p.p(t-.94,'relax','neutral',.72,{head:21});
 for(let i=0;i<4;i++){
  const mist=oval(c.svg,0,0,95+i*13,32+i*5,sky,0,'#9fb3bd');
  const a=t-1.42+.36*i;
  c.on(mist,a,.49,.32);
  c.follow(mist,s=>[468+(i%2?-1:1)*(85+i*19)*ease((s-a)/1.9),268-(63+i*21)*ease((s-a)/2),-11*ease((s-a)/2),.1+1.06*ease((s-a)/1.62)]);
 }
});
together(49,'雾从哪里来？','从他自己里面。');
words(50,51,'prayer',[50,'label','第二章'],[50,'think','那神在哪里？'],[51,'quote','你以痛苦渗入命令之中，'],[[51,'你的打击'],'answer','你的打击是为了治疗。']);
scene(52,52,'letter',c=>{
 c.floor(137,856);const p=c.actor(366,253,{pose:'stand',face:'look'});
 p.p(c.T(52,'快乐')-.87,'open','happy');const q=c.note(683,183,'快乐',c.T(52,'快乐')-.72,honey,45);
 const t=c.T(52,'苦涩');c.move(q,t-.59,.75,{opacity:.39});
 p.p(t-.66,'tense','worry');c.note(685,301,'苦涩和不安',t-.48,clay,39);
});
scene(53,54,'doctor',c=>{
 const p=c.actor(376,237,{pose:'relax',face:'neutral'});c.floor(93,862);
 panel(c.back,433,316,289,16,wood,walnut);path(c.back,'M453 333V419M699 333V419',wood,8);
 const pot=group(c.back,562,284);panel(pot,-56,-35,112,68,light,'#674133',13);
 path(pot,'M-65 -36H65M-14 -37V-53H14V-37M-56 -14H-124',light,6);
 const t=c.T(54,'手被');
 for(let j=0;j<3;j++){
  const steam=path(pot,'M0 0Q16 -16 0 -34T0 -66',sky,3.2);
  c.follow(steam,s=>[-32+j*31,-69-15*Math.sin(s*2+j)]);c.on(steam,.24+j*.36,.86,.66);
 }
 p.p(t-1.38,'point','neutral');c.touch(p,1,t-1.24,c.end+.14,()=>[440,270],.45);
 c.move(pot.querySelector('path'),t-.19,.58,{attr:{stroke:clay}});
});
together(53,'布兰德医生与麻风病人','手已经烫伤了，却感觉不到疼。');
scene(55,55,'hands',c=>{
 const p=c.actor(391,250,{pose:'reach',face:'look'}),t=c.T(55,'提醒');
 c.floor(148,886);const kettle=group(c.back,565,283);
 panel(kettle,-56,-35,112,68,clay,'#674133',13);
 path(kettle,'M-65 -36H65M-14 -37V-53H14V-37M-56 -14H-124',clay,6);
 panel(c.back,433,316,289,16,wood,walnut);path(c.back,'M453 333V419M699 333V419',wood,8);
 c.touch(p,1,0,t+.13,()=>[444,269]);
 p.p(t-.18,'tense','wow',.32);p.w(t+.27,278,.94);p.p(t+1.28,'think','look',.64);
 const warning=path(c.svg,'M423 242L400 229M441 235V214M459 242L470 225',honey,3.4);
 c.on(warning,t-.32,.16);c.off(warning,t+.48,.56);
});
together(55,'疼痛是一种礼物','它在提醒你，出事了。');
scene(56,57,'avenue',c=>{
 c.floor(108,882);const p=c.actor(285,223,{pose:'stand',face:'neutral'});
 p.w(.17,538,2.68);
 const t=c.T(56,'荆棘');const hedge=thorn(c.back,679,415,1.16);
 c.on(hedge,t-.52,.59);c.on(thorn(c.back,746,414,.82),t-.18,.66);
 p.p(t+1.2,'tense','worry');p.p(c.T(56,'找不到')-.58,'shrug','worry');
 const a=c.T(57,'回到');p.turn(c.tl,a-.77,-1,.48);p.w(a-.15,321,1.61);
});
together(56,'何西阿书 2:6–7  ·  节选','我必用荆棘堵塞她的道……','我要归回前夫，因我那时的光景比如今还好。');

words(58,59,'wave',[58,'label','第二章  ·  婚姻'],[59,'line','谁能把新奇事物的虚幻美丽化为有用，'],[[59,'确定'],'answer','确定享受温柔的界限？']);
scene(60,60,'sea',c=>{
 const t=c.T(60,'彼岸'),a=c.T(60,'平静下来');
 path(c.back,'M94 386H897L916 272Q846 232 774 257L666 334L94 351Z',wood,2,'#594532');
 path(c.back,'M759 259L828 196L887 259Z',wood,3,walnut);
 panel(c.back,778,257,91,76,honey,'#514134');panel(c.back,811,281,25,52,honey,honey);
 const sea=group(c.svg);
 for(let j=0;j<4;j++){
  const wave=path(sea,'M111 0Q161 -41 211 0T311 0T411 0T511 0T611 0T711 0',j%2?sky:jade,4);
  c.follow(wave,s=>[22*Math.cos(2*s+j),251+34*j+12*Math.sin(s+j)*(1-ease((s-a+.84)/1.2)),0]);
  c.move(wave,a-.88,.94,{attr:{d:'M111 0Q161 -3 211 0T311 0T411 0T511 0T611 0T711 0'}});
 }
 c.sun(822,255,130,t-.6);
});
together(60,'卷二  ·  第二章','使我青年的热潮达到婚姻的彼岸');
book(61,62,'study','卷二 · 第二章','家中人并不想用婚姻来救我于堕落。他们只求我学到最好的辞令，能高谈阔论地说服别人。');
verse(63,63,'bible','哥林多前书 7:9  ·  节选','与其欲火攻心，倒不如嫁娶为妙。');
scene(64,65,'grace',c=>{
 const a=c.T(64,'婚姻'),love=heart(c.svg,500,292,1.29);c.on(love,.37);
 trace(c,c.back,'M330 225L502 91L672 225',a-1.23,1.11,wood,6);
 trace(c,c.back,'M371 195V397H632V195',a-.42,.97,honey,5);
 c.note(502,191,'婚姻',a-.17,light,39);
});
together(64,'婚姻','性是神造的好东西。');
words(66,67,'study',[66,'label','婚姻和独身'],[[66,'独身'],'line','奥古斯丁越来越看重独身。'],[[66,'宗教改革'],'note','宗教改革重新强调'],[67,'answer','婚姻和独身都是神的恩赐。']);
verse(68,68,'bible','希伯来书 13:4  ·  节选','婚姻，人人都当尊重，','床也不可污秽。');

// 从送去读书的钱，转到父母在意的成绩，再问孩子心里在想什么。
scene(69,70,'money',c=>{
 const b=tablet(c.back,700,284,196,250);c.on(b,c.T(69,'父亲')-.37);
 c.note(12,-22,'迦太基',c.T(70,'很爱')-.48,light,35,b);c.note(12,56,'学费',c.T(70,'供他')-.53,honey,31,b);
 const t=c.T(70,'节衣缩食');c.floor(123,883);
 for(let i=0;i<5;i++){
  const piece=coin(c.back,0,0,1);
  c.follow(piece,v=>[224+74*i,210+168*ease((v-t-.24*i)/.83),32*i,1.61]);
  c.on(piece,t-.59+.23*i,.39);
 }
});
together(69,'第三章  ·  父亲','节衣缩食，供孩子读书。');
book(71,72,'study','卷二 · 第三章','他只求我娴于辞令，不管我的心地、你的土地是否荒芜不治。');
scene(73,73,'schoolmistress',c=>{
 c.floor(125,874);
 const f=c.actor(233,247,{pose:'think',face:'look'}),p=c.child(756,184,{f:-1,face:'look'});
 for(const [i,word] of [[0,'分数'],[1,'名校'],[2,'工作']]){
  c.note(505,139+86*i,word,c.T(73,word)-.39,light,35);
 }
 f.p(c.T(73,'盯着')-.33,'pointUp','neutral');p.p(c.T(73,'名校')-.34,'tense','worry');
 const t=c.T(73,'心里');f.p(t-1.1,'point','neutral');p.p(t-.84,'relax','sad',.68,{head:28});
 c.pulse(p,t-.7);
});
together(73,'今天的父母','孩子心里在想什么？');
verse(74,74,'bible','箴言 4:23','你要保守你心，胜过保守一切，','因为一生的果效是由心发出。');
book(75,76,'letter','卷二 · 第三章','我十六岁这一年，由于家中经济拮据而辍学，闲在家中，和父母一起生活，情欲的荆棘便长得高出我的头顶，没有一人来拔掉它。');
scene(77,77,'harvest',c=>{
 c.floor(95,905);
 const bench=group(c.back);panel(bench,367,316,266,17,wood,walnut);path(bench,'M392 334V419M607 334V419',wood,7);
 for(const [x,t,k] of [[307,0,1.42],[690,.4,1.66],[382,.7,1.04],[552,.88,1.17],[452,1.12,1.57],[763,1.33,.86]]){
  const v=thorn(c.svg,x,416,k);
  c.follow(v,s=>[x,416,x>500?-12:11,k*(.2+.8*ease((s-t)/1.82))]);c.on(v,t,.41);
 }
});
together(77,'闲','一块最容易长荆棘的地');
words(78,78,'sunset',[78,'label','撒母耳记下 11:2  ·  节选'],[[78,'傍晚'],'quote','一日，太阳平西，'],[[78,'王宫'],'line','大卫从床上起来，在王宫的平顶上游行。']);
words(79,80,'letter',[79,'label','第三章  ·  母亲'],[[79,'郑重'],'quote','私下的叮嘱'],[[79,'不要'],'key','不要犯奸淫。'],[[80,'妇人'],'quote','他以为是“妇人的唠叨”。']);
book(81,82,'prayer','卷二 · 第三章','你通过我的母亲，你的忠心的婢女，在我的耳边再三叮嘱。');
scene(83,84,'games',c=>{
 c.floor(110,889);
 const l=c.child(248,217,{pose:'pointUp',face:'grin'}),r=c.child(769,226,{pose:'think',face:'look',f:-1});
 const m=c.child(514,206,{pose:'tense',face:'worry',f:-1});
 l.say(.37,1.53);r.p(1.33,'open','grin');
 m.turn(c.tl,c.T(83,'怕自己')-.58,1,.4);m.p(c.T(83,'不够坏')-.56,'bow','sad');
 const t=c.T(83,'编造');m.p(t-.54,'pointUp','smile');m.say(t+.37,1.91,'grin');
 r.yes(t+.84,2);l.p(t+.98,'give','smile');
 l.p(c.T(84)-.33,'relax','neutral');m.p(c.T(84,'越纯洁')-.54,'cross','worry');r.turn(c.tl,c.T(84,'越显得')-.72,1,.49);
});
together(83,'第三章  ·  伙伴','害怕我越天真越不堪，越纯洁越显得鄙陋。');
words(85,85,'rain',[85,'label','十六岁的雾从哪里来？'],[[85,'自己里面'],'quote','自己里面的情欲'],[[85,'家里'],'quote','家里的野心和沉默'],[[85,'伙伴们'],'quote','伙伴们的起哄']);

// 第四章。先看一枚钱币在两个小偷之间的遭遇，再看树上的梨去了哪里。
scene(86,86,'starry',c=>{
 const b=bough(c.back,260,420,1.7);c.on(b,.22);c.on(pear(c.back,488,248,1.76,8),c.T(86,'梨树')-.72);
 c.note(721,307,'半夜',c.T(86,'终于')-.44,light,39);
});
together(86,'第四章','三　一棵梨树');
book(87,88,'bible','卷二 · 第四章','主，你的法律惩罚偷窃。这法律刻在人心中，连罪恶也不能把它磨灭。');
scene(89,90,'money',c=>{
 c.floor(118,868);const p=c.actor(373,242,{face:'grin',pose:'give'}),q=c.actor(806,225,{face:'look',f:-1});
 const t=c.T(89,'另一个'),b=c.T(89,'偷取'),a=c.T(90,'被偷');
 const cash=coin(c.svg,0,0,.7);
 c.follow(cash,s=>[...wrist(p,1,6,-13),14,.78]);
 q.w(t-1.11,544,1.52);q.p(t+.38,'reach','grin');
 p.p(b-.29,'cross','worry',.44);p.turn(c.tl,b+.4,-1,.53);p.w(b+1.05,243,1.39);
 q.p(b+.68,'shrug','wow');q.p(a+.12,'stand','look');p.p(a+.39,'tense','neutral');
});
together(89,'换个位置','哪一个盗贼自愿让另一个盗贼偷取他的东西？');
verse(91,91,'bible','罗马书 2:15  ·  节选','这是显出律法的功用刻在他们心里。');
book(92,93,'pears','卷二 · 第四章','在我家葡萄园的附近有一株梨树，树上结的果实，形色香味并不可人。');
scene(94,95,'starry',c=>{
 c.floor(93,887);const t=c.T(94,'全摇'),u=c.T(95,'喂猪');
 const tree=bough(c.back,127,430,1.58);
 c.move(tree,t-.31,.135,{rotation:4.3,transformOrigin:'0% 100%',yoyo:true,repeat:5});
 const trough=group(c.back,713,391);path(trough,'M-108 -47H107L87 22H-88Z',wood,4,walnut);
 path(trough,'M-90 -36H89M-60 22V29M60 22V29',wood,3);c.on(trough,u-2.47);
 for(const [j,x,y] of [[0,198,344],[1,277,270],[2,338,268],[3,420,246],[4,404,193]]){
  const fruit=pear(c.svg),a=t-.1+j*.11,b=u-1.88+j*.21;
  c.follow(fruit,v=>{
    const z=clamp((v-a)/.57),h=clamp((v-b)/1.29);
    return [x+19*z+(630+32*j-x)*h+17*Math.sin(3*h),y+(394-y)*z*z-809*h*(1-h)-57*h,18+61*z+228*h,1.18-.19*h];
  });
 }
});
together(94,'半夜摇下的梨','不是为了大嚼，而是拿去喂猪。');
words(96,96,'pears',[96,'label','这件事有多荒唐？'],[[96,'不好吃'],'quote','梨不好吃，家里有更好的。'],[[96,'尝了几个'],'line','只尝了几个，剩下的喂了猪。']);
words(97,98,'letter',[97,'label','那为什么偷？'],[[97,'所以如此做'],'quote','我们所以如此做，'],[[97,'是因为'],'answer','是因为这勾当是不许可的。']);
scene(99,99,'prayer',c=>{
 const p=c.actor(504,258,{pose:'think',face:'look'});c.floor(214,793);
 p.p(.28,'pray','neutral');c.pulse(p,.61,16);p.p(c.T(99,'天主')-.41,'kneelPray','look',.94,{head:-7});
});
together(99,'卷二  ·  第四章','请看我的心，我的天主啊，请看我的心！');
scene(100,101,'letter',c=>{
 const t=c.T(100,'旧丝带'),a=c.T(101,'推给'),b=tablet(c.back,314,255,227,286);
 c.on(b,.17);c.note(10,-23,'十六岁',c.T(100,'十六岁')-.38,light,40,b);
 c.note(10,51,'卢梭',c.T(100,'卢梭')-.31,honey,34,b);
 const ribbon=group(c.svg);
 path(ribbon,'M-54 49Q-68 20 -19 -11C61 -89 65 -2 13 1Q-31 9 -62 -19C-98 -99 22 -33 82 68',clay,14);
 path(ribbon,'M-57 49Q-70 18 -22 -14C58 -92 62 -5 10 -2Q-34 6 -65 -22C-101 -102 19 -36 79 65',honey,1.7);
 c.on(ribbon,t-.65);c.follow(ribbon,v=>[489+217*ease((v-a+.47)/1.47),238-53*Math.sin(Math.PI*ease((v-a+.47)/1.47)),12*ease((v-a+.47)/1.47)]);
 c.note(712,374,'无辜的女孩',a+.47,light,35);
});
paired(102,103,'study','两本《忏悔录》',[102,'对着读者','解释自己',[102,'解释']],[103,'对着神','请看我的心',[103,'请看']]);
book(104,104,'hands','卷二 · 第四章','罪恶是丑陋的，我却爱它。我爱堕落，我爱我的缺点。');
question(105,105,'study',[105,'为什么一件这么小的事，'],[[105,'值得'],'值得写这么多？']);
scene(106,106,'pears',c=>{
 const a=c.T(106,'不许');c.on(pear(c.svg,499,217,3.03,-3),.19);
 c.note(215,257,'饿',.07,light,43);c.note(505,373,'穷',c.T(106,'穷')-.42,light,43);c.note(790,257,'报复',c.T(106,'报复')-.63,light,43);
 trace(c,c.back,'M177 284L253 223',c.T(106,'饿')+.17,.46,clay,5);
 trace(c,c.back,'M464 402L549 342',c.T(106,'穷')+.17,.48,clay,5);
 trace(c,c.back,'M731 285L851 225',c.T(106,'报复')+.16,.52,clay,5);
 c.note(499,63,'只是因为不许',a-.78,honey,38);
});
scene(107,107,'creation',c=>{
 const t=c.T(107,'果子'),a=c.T(107,'偏偏');
 for(const [x,y,k] of [[166,359,1.1],[328,301,1.23],[494,361,1.31],[667,296,1.12],[831,363,1.27]]){
  const b=group(c.back,x,y);path(b,'M0 41V-93M0 -19L-65 -65M0 -66L44 -117',wood,8);
  oval(b,-9,-112,79,75,leaf,2,'#445944');
  for(let [dx,dy] of [[-41,-106],[23,-131],[3,-68]])dot(b,dx,dy,10,clay);
  c.on(b,t-2.67+x/421,.33);
  if(x!==494)c.move(b,a-.31,.81,{opacity:.28});
 }
 c.sun(486,237,178,a-.48);
});
together(107,'伊甸园','那么多果子，偏偏要吃那一棵。');
words(108,109,'bible',[108,'label','《上帝之城》卷十四  ·  大意'],[109,'quote','命令那么容易遵守，'],[[109,'违背'],'line','他却违背了。'],[[109,'悖逆'],'answer','这正显出那次悖逆有多重。']);
verse(110,111,'hands','路加福音 16:10','人在最小的事上忠心，在大事上也忠心。','在最小的事上不义，在大事上也不义。');

// 三层答案按原书次序揭开，书签在下一层开始时向下移。
words(112,112,'study',[112,'label','第五、六、八、九章'],[[112,'为什么偷'],'main','四　为什么偷？'],[[112,'追问'],'quote','我为什么要偷？']);
scene(113,113,'letter',c=>{
 const x=299;for(let j=0;j<3;j++)c.on(panel(c.back,x,123+j*83,406,76,j===0?honey:wood,j===0?walnut:night),.11+j*.24);
 c.note(501,162,'爱的次序乱了',c.T(113,'爱的次序')-.72,honey,35);
 c.note(501,247,'？',.71,light,37);c.note(501,330,'？',.98,light,37);
});
together(113,'第五章','第一层答案');
scene(114,114,'sunrise',c=>{
 const t=c.T(114,'金银'),a=c.T(114,'尊荣'),b=c.T(114,'友谊');
 c.floor(105,902);c.on(coin(c.back,183,287,2),t-.31);c.on(coin(c.back,222,305,1.57),t-.21);
 const crown=group(c.back,462,320);
 path(crown,'M-55 0L-75 -82L-22 -49L0 -110L22 -49L75 -82L55 0Z',honey,4,walnut);
 path(crown,'M-58 -19H58',honey,2);c.on(crown,a-.37);
 const l=c.actor(686,189,{pose:'give',face:'smile',appear:b-1.48}),r=c.actor(802,192,{pose:'give',face:'smile',f:-1,appear:b-.93});
 c.touch(l,1,b-.36,c.end+.3,()=>[744,289]);c.touch(r,1,b-.36,c.end+.3,()=>[744,289]);
 c.pulse(r,c.T(114,'生命')-.38,12);
});
together(114,'金银、尊荣、友谊、生命','神造的一切都是美的。');
book(115,115,'study','卷二 · 第五章','这些东西的确有美丽动人之处，虽则和天上的美好一比较，就显得微不足道了。');
words(116,117,'bible',[116,'label','那罪是什么？'],[[116,'追求'],'quote','追求次要的美好，'],[117,'line','却抛弃了更美好的，'],[[117,'至善'],'answer','抛弃了至善。']);
scene(118,118,'money',c=>{
 const a=c.T(118,'放在'),good=group(c.svg),best=group(c.svg);
 panel(good,-125,-42,250,84,wood,walnut);panel(best,-125,-42,250,84,honey,night);
 c.note(0,0,'次好',.09,light,43,good);c.note(0,0,'最好',.04,honey,43,best);
 const step=s=>ease((s-a+.59)/1.77);
 c.follow(good,s=>[500-163*Math.sin(Math.PI*step(s)),344-199*step(s)]);
 c.follow(best,s=>[500+163*Math.sin(Math.PI*step(s)),145+199*step(s)]);
});
together(118,'爱的次序乱了','把次好的东西放在了最好的上面。');
words(119,119,'rome',[119,'label','卡提利纳'],[[119,'并不爱'],'quote','并不爱罪恶本身，'],[[119,'是爱'],'line','是爱通过犯罪而想达到的目的。']);
scene(120,120,'pears',c=>{
 const t=c.T(120,'偷梨'),a=c.T(120,'目的');
 c.on(coin(c.back,234,230,2.25),.55);c.note(241,358,'权力和财富',.27,light,36);
 trace(c,c.back,'M401 235H581',t-.79,.78,wood,2);
 c.on(pear(c.svg,744,244,2.37,14),t-.35);
 c.note(741,358,'？',a-.87,honey,53);
 trace(c,c.svg,'M676 406H809',c.T(120,'往下挖')-.64,.64,honey,3);
});
scene(121,121,'study',c=>{
 for(let j=0;j<3;j++)c.on(panel(c.back,299,123+j*83,406,76,j===1?honey:wood,j===1?walnut:night),.13);
 c.note(501,162,'爱的次序乱了',.19,light,32);c.note(501,247,'人想做神',c.T(121,'人想')-.37,honey,36);
 c.note(501,330,'？',.31,light,37);
});
together(121,'第六章','第二层答案');
paired(122,122,'hands','每种罪在冒充什么？',[122,'骄傲','伟大',[122,'伟大']],[[122,'懒惰'],'懒惰','安息',[122,'安息']],[[122,'奢侈'],'奢侈','富足',[122,'富足']]);
paired(123,123,'letter','每种罪在冒充什么？',[123,'嫉妒','至高',[123,'至高']],[[123,'恐惧'],'恐惧','安全',[123,'安全',-.41]]);
scene(124,125,'letter',c=>{
 const t=c.T(124,'模仿'),a=c.T(125,'真的');
 const piece=coin(c.back,302,259,3.87);c.on(piece,.14);
 const fake=group(c.svg);coin(fake);c.follow(fake,v=>[302+398*ease((v-t+.86)/1.68),259,22*ease((v-t+.86)/1.68),3.87]);
 c.on(fake,t-1.03,.42,.63);
 c.note(703,400,'冒牌货',c.T(125,'山寨货')-.47,clay,34);
 c.note(307,400,'真品',a-.43,honey,34);c.sun(302,262,163,a-.29);
});
together(124,'卷二  ·  第六章','便是倒行逆施地模仿你。');
words(126,126,'study',[126,'label','加尔文  ·  大意'],[[126,'人心'],'quote','人心是一座制造偶像的工厂。'],[[126,'冒牌货'],'line','冒牌货也在证明真神的存在。']);
question(127,128,'letter',[127,'偷梨模仿的是什么？'],[[127,'全能'],'没有谁能管我，'],[[128,'做了'],'做了不该做的事也不受惩罚。']);
verse(129,129,'bible','创世记 3:4','蛇对女人说，你们不一定死。');
scene(130,130,'prayer',c=>{
 const p=c.actor(245,201,{pose:'point',face:'look'});c.floor(85,903);
 p.w(.39,475,1.91);const t=c.T(130,'自由');
 const bars=group(c.svg);panel(bars,162,113,391,306,wood,'none',1,6);
 for(let x=185;x<552;x+=75)path(bars,'M'+x+' 116V414',wood,6);
 c.on(bars,t-.57,.6);p.p(t+.48,'reach','worry');
 const shadow=oval(c.back,0,0,90,15,wood,2,night);c.on(shadow,c.T(130,'逃避')-.66,.7);
 const chase=c.T(130,'追逐');c.follow(shadow,v=>[670+137*ease((v-chase+.29)/.96),397,-3,.96]);
 p.p(c.T(130,'阴影')-.45,'bow','sad');
});
together(130,'第六章','囚徒们的虚假自由');
words(131,131,'vanitas',[131,'label','卷二  ·  第六章'],[[131,'那一声'],'key','竟只为犯法而犯法！']);
scene(132,132,'games',c=>{
 for(let j=0;j<3;j++)c.on(panel(c.back,299,123+j*83,406,76,j===2?honey:wood,j===2?walnut:night),.1);
 c.note(501,162,'爱的次序乱了',.2,light,32);c.note(501,247,'人想做神',.26,light,32);
 c.note(501,330,'一群人',c.T(132,'一群人')-.64,honey,37);
});
together(132,'第八、九章','第三层答案');
scene(133,134,'avenue',c=>{
 const car=group(c.svg),stop=c.T(133,'一人开车'),b=c.T(134,'两个朋友'),go=c.T(134,'就敢');
 path(c.back,'M88 399H925M545 384H618',wood,4);
 path(c.back,'M628 398V175',wood,6);panel(c.back,599,78,58,157,wood,night,17);
 for(let j=0;j<3;j++)oval(c.back,628,106+j*49,17,17,wood,2,'#372f28');
 c.on(dot(c.back,628,155,17,honey),stop-.37,.15);
 panel(car,-117,-57,233,57,sky,'#355166',12);
 path(car,'M-93 -57L-62 -128H57L92 -57Z',sky,4,night);
 for(const x of [-70,70])oval(car,x,0,24,24,light,3,night);
 for(const x of [42,-6,-53]){
   const h=group(car,x,-94);oval(h,0,0,13,13,light,2);path(h,'M0 13V34',light,3);
   if(x!==42)c.on(h,b+(x===-6?-.51:-.13),.31);
 }
 c.follow(car,s=>[203+195*ease((s-stop+.95)/1.46)+416*ease((s-go+.07)/1.76),373]);
});
together(133,'模拟驾驶实验','同一个路口，旁边多了两位朋友。');
scene(135,136,'games',c=>{
 c.floor(124,879);
 const p=c.child(499,212,{pose:'relax',face:'look'}),l=c.child(187,202,{pose:'give',face:'smile',appear:.74}),r=c.child(810,220,{pose:'relax',face:'look',f:-1,appear:.98});
 l.w(1.3,316,1.48);r.w(1.55,688,1.52);
 const t=c.T(136,'兴高采烈');
 l.p(t-.31,'point','laugh');l.shakeBody(c.tl,t,1.18,.81,3);
 p.turn(c.tl,t-.23,-1,.43);p.p(t+.25,'give','laugh');p.shakeBody(c.tl,t+.43,1.61,.9,4);
 r.p(t+.83,'open','laugh');r.shakeBody(c.tl,t+1.07,1.52,.8,4);
});
together(135,'一群人','和朋友们一起骗过园主的那种笑');
scene(137,138,'cafe',c=>{
 const t=c.T(138,'想挤进'),b=c.T(138,'很坏的事');
 const ring=oval(c.back,592,291,213,120,honey,3,'#383027');c.on(ring,.36);
 for(const [x,y] of [[590,217],[695,255],[701,335],[596,368],[475,336],[470,247]])c.on(dot(c.back,x,y,21,wood),.38+(x-440)/220);
 const me=dot(c.svg,0,0,24,jade);c.follow(me,s=>[164+422*ease((s-t+.36)/2.86),289-27*Math.sin(ease((s-t+.36)/2.86)*Math.PI)]);
 c.move(me,b-.89,.83,{attr:{fill:clay}});
 c.note(591,94,'自己人',c.T(137,'内圈')-.32,honey,35);
});
together(137,'C. S. 路易斯《内圈》  ·  大意','想挤进圈子的欲望，能使人做很坏的事。');
book(139,139,'games','卷二 · 第九章','唉，害人不浅的友谊！');
book(140,140,'letter','卷二 · 第九章','只消别人说，走，干一下！便惭愧自己有羞耻之心。');
words(141,141,'study',[141,'label','三层答案'],[[141,'爱的次序'],'line','爱的次序乱了'],[[141,'人想做'],'line','人想做自己的神'],[[141,'人喜欢'],'line','人喜欢和别人一起作恶']);
scene(142,143,'vanitas',c=>{
 const p=reader(c,290,245);c.floor(129,892);
 const a=c.T(142,'说不通'),b=c.T(143,'了解罪恶');
 p.p(a-.91,'give','worry');p.p(b-.9,'carry','look',.72,{head:14});
 c.note(683,186,'谁能了解罪恶？',b-.74,honey,41);
 c.note(683,284,'《忏悔录》卷二第九章',b+.39,light,26);
 p.p(c.T(143,'合理')-.84,'give','sad');
});
together(142,'诗篇 19:12  ·  节选','谁能知道自己的错失呢？');
verse(144,144,'bible','耶利米书 17:9','人心比万物都诡诈，坏到极处，','谁能识透呢？');
words(145,145,'study',[145,'label','改革宗'],[[145,'全然败坏'],'main','全然败坏'],[[145,'不是说'],'quote','并不是说，人每时每刻都坏到了极点。']);
scene(146,146,'hands',c=>{
 const p=c.actor(368,261,{pose:'relax',face:'look'});c.floor(159,839);
 const a=c.T(146,'手上'),b=c.T(146,'从心里');
 p.p(a-.35,'give','look',.74,{head:18});const q=c.note(667,200,'手上做的事',a-.35,light,36);
 p.p(b-.76,'stand','neutral',.64,{head:23});c.pulse(p,b-.45);c.off(q,b-.72);
 c.note(671,200,'从心里出来',b-.46,honey,39);p.p(c.T(146,'转离')-.68,'bow','sad');
});
words(147,147,'bible',[147,'label','《威斯敏斯特信条》第六章第四条  ·  大意'],[[147,'从这'],'quote','从这原始的败坏里，'],[[147,'生出了'],'line','生出了人一切实际的罪。']);
scene(148,148,'harvest',c=>{
 const t=c.T(148,'这根'),a=c.T(148,'长出来');
 path(c.back,'M121 300H881',wood,3);
 for(const d of ['M493 291Q488 362 305 397M449 345L412 413M403 369L313 364','M500 289Q569 398 711 382M616 368L637 419M547 343L625 325','M500 288Q524 332 492 406'])trace(c,c.back,d,t-1.49,1.29,wood,4.6);
 trace(c,c.svg,'M495 302Q459 223 535 153',t-.15,1.21,leaf,6);
 const l=group(c.svg);
 path(l,'M0 0Q-5 -97 145 -83Q102 40 0 0Z',leaf,3,'#3c6354');
 path(l,'M0 0Q48 -48 124 -76M51 -38L47 -70M72 -49L105 -37',leaf,2);
 c.follow(l,s=>[529,160,3,.01+ease((s-a+.74)/1.21)]);c.on(l,a-.59);
});
together(148,'一片叶子','一个十六岁的少年偷了几个梨。');

// 第七章与第十章。空着的病床，亮着的门。
scene(149,150,'vanitas',c=>{
 const p=reader(c,345,261);c.floor(154,877);
 p.p(c.T(149,'很深')-.43,'carry','sad',.66,{lean:13,head:26});
 const t=c.T(150,'第七章'),a=c.T(150,'第十章');c.sun(696,208,181,t-.43,.76);
 c.note(691,168,'第七章',t-.45,honey,41);c.note(691,257,'第十章',a-.28,honey,41);
 p.p(t-.25,'give','look',.67,{head:-9});p.p(c.T(150,'抬头')-.79,'carry','smile',.76,{head:-23});
});bg(150,'dawn');
together(149,'卷二的第五部分','良医和饥荒');
book(151,151,'prayer','卷二 · 第七章','主啊，我怎样报答你的恩泽？');
paired(152,153,'bible','主啊，我怎样报答你的恩泽？',[[152,'赦免'],'赦免','犯过的罪',[152,'犯过']],[153,'拦阻','本来可能犯的罪',[153,'没有去犯']]);
book(154,154,'letter','卷二 · 第七章','我能为罪恶而爱罪恶，那么还有什么干不出来呢？');
scene(155,155,'avenue',c=>{
 const p=c.actor(214,237,{face:'look'});c.floor(98,895);
 const a=c.T(155,'拦住');p.w(.52,505,3.7);
 const fence=group(c.back);path(fence,'M581 415V212M708 415V212M577 286H710M577 344H710',wood,10);
 c.on(fence,a-1.75,.63);p.p(a-.96,'tense','worry');p.p(a-.1,'pray','look',.73);
});
together(155,'第七章','他没有去犯本来可能犯的罪。');
scene(156,157,'doctor',c=>{
 c.floor(107,877);const p=c.actor(338,234,{face:'neutral',pose:'stand'}),q=c.actor(699,238,{f:-1,face:'grin',pose:'relax'});
 p.p(c.T(156,'不要笑')-.72,'give','look');q.p(c.T(156,'不要笑')-.25,'stand','neutral');
 c.pulse(p,c.T(156,'治好')-.26,15);
 q.p(c.T(157,'没有生')-.32,'think','look');c.pulse(q,c.T(157,'重病')-.71,15);
 p.p(c.T(157,'归功')-.49,'pray','smile');q.p(c.T(157,'良医')-.67,'pray','smile');
});
together(156,'第七章','不生这样的重病，也应归功于这位良医。');
scene(158,159,'doctor',c=>{
 const a=c.T(158,'糖丸'),b=c.T(159,'从小'),d=c.T(159,'感谢');
 const packet=group(c.back,501,159);panel(packet,-64,-85,128,170,light,'#546e70',3);
 path(packet,'M-58 -72H58M-58 69H58M-22 -15H22M0 -37V7',light,7);
 c.note(0,41,'糖丸',a-.54,light,26,packet);c.on(packet,a-.91);
 c.note(242,201,'治好',c.T(158,'治好')-.56,light,38);
 c.on(dot(c.back,559,284,19,light),b-.47);
 c.note(765,200,'没有发病',b+.81,light,38);
 trace(c,c.back,'M238 253Q253 352 405 355',c.T(158,'感谢')-.5,.89,honey);
 trace(c,c.back,'M766 253Q747 352 595 355',d-.71,.89,honey);
 c.note(501,351,'感谢',c.T(158,'感谢')-.14,honey,45);
});
together(158,'两个人，同一位医生','得医治的和没有发病的，都要感谢。');
verse(160,160,'bible','哥林多前书 4:7  ·  节选','使你与人不同的是谁呢？','你有什么不是领受的呢？');
scene(161,161,'pears',c=>{
 c.floor(102,900);
 const a=c.T(161,'不再挖'),b=c.T(161,'不愿');
 const spade=group(c.back,351,408);
 path(spade,'M0 -54V-236M-20 -267H20L0 -236Z',wood,7);
 path(spade,'M-36 -72H36Q42 -31 0 0Q-42 -31 -36 -72Z',jade,3,'#526366');
 c.move(spade,a-.76,1.06,{rotation:87,transformOrigin:'50% 100%'});
 c.note(657,198,'不再挖了',a-.39,light,39);
 c.off(spade,b-.21);c.on(pear(c.back,277,390,1.46,94),b-.38);
});
together(161,'第十章','丑恶不堪，我不愿意再去想它、看它了！');
words(162,163,'prayer',[162,'label','第十章'],[162,'main','我现在需要的是你。'],[[162,'乐而不厌'],'quote','使人乐而不厌'],[[163,'谁投入'],'line','谁投入你的怀抱，进入主的福乐，便不再忧虑。']);
book(164,165,'sunset','卷二 · 第十章','我的天主，我青年时曾远离了你，远离了你的扶持，深入歧途，我为我自己成为了一个饥馑的区域。');
scene(166,166,'vanitas',c=>{
 const a=c.T(166,'耗尽');c.floor(114,884);
 const bowl=group(c.back,501,398);path(bowl,'M-164 -87Q-133 12 0 17Q129 13 164 -87Z',wood,4,walnut);
 oval(bowl,0,-85,165,34,wood,3,night);
 for(let j=0;j<3;j++)c.off(coin(c.back,410+j*84,307,1.06),a-.57+j*.34,.36);
 c.note(500,173,'饥荒',c.T(166,'饥荒')-.91,honey,42);
});
together(166,'路加福音 15:14  ·  节选','他既耗尽了一切所有的，又遇着那地方大遭饥荒。');
scene(167,167,'sunrise',c=>{
 c.floor(81,929);portal(c,221,.08);
 const p=c.actor(341,227,{face:'look',pose:'relax'}),q=c.actor(861,207,{f:-1,face:'sad',pose:'bow'});
 const a=c.T(167,'浪子会回来'),t=c.T(167,'跑过去'),b=c.T(167,'抱住');
 q.w(a-.36,701,2.47);q.p(a+2.24,'bow','sad');p.p(c.T(167,'远远')-.77,'open','smile');
 p.w(t-.67,644,Math.max(1.12,b-t+.38));p.p(b-.53,'hug','smile',.62);
 q.p(b-.4,'hug','neutral',.67);c.sun(673,242,155,b-.82,.69,.39);
});
together(167,'路加福音 15:20  ·  节选','相离还远，他父亲看见，就动了慈心。');
scene(168,168,'dawn',c=>{
 const a=c.T(168,'三十一岁'),t=c.T(168,'米兰');
 bough(c.back,173,418,1.69);c.floor(141,868);
 c.note(696,154,'三十一岁',a-.87,honey,38);
 c.note(696,235,'米兰的花园',t-.47,light,34);
 c.sun(483,170,197,t-.31,1.54);trace(c,c.svg,'M226 417H860',t-.12,1.73,jade,3);
});
verse(169,169,'bible','约翰福音 6:35  ·  节选','我就是生命的粮。','到我这里来的，必定不饿。','信我的，永远不渴。');
verse(170,170,'hands','以赛亚书 53:6  ·  节选','耶和华使我们众人的罪孽都归在他身上。');
scene(171,171,'sunset',c=>{
 const t=c.T(171,'最底下'),a=c.T(171,'十字架'),root=group(c.back);
 c.floor(120,883);
 c.on(heart(c.svg,261,245,1.33),c.T(171,'心')-.92);
 trace(c,root,'M269 311Q419 459 677 339',t-1.43,1.89,wood,4);
 trace(c,c.svg,'M691 386V86',a-1.18,.87,honey,11);
 trace(c,c.svg,'M588 170H790',a-.46,.69,honey,11);
 c.sun(690,171,184,a-.35,.8,.51);
});
together(171,'挖到最底下','等待他的是十字架上的恩典。');
book(172,172,'study','卷二 · 第八章','谁促使我追究、分析、思考？');
scene(173,173,'prayer',c=>{
 const p=c.actor(490,244,{pose:'think',face:'look'}),a=c.T(173,'追问'),b=c.T(173,'神在');
 c.floor(215,786);p.p(a-.38,'pray','neutral');c.pulse(p,b-.72);p.p(b+.09,'kneelPray','look',.98);
});
together(173,'连愿意认罪','也是神在他里面推动的。');
words(174,174,'sunbeams',[174,'label','改革宗'],[[174,'唯独恩典'],'main','唯独恩典'],[[174,'从罪里'],'quote','从罪里被找回来，'],[[174,'从头到尾'],'answer','从头到尾，都是神的工作。']);

// 合卷。回到第一颗梨，在剖开的果肉上找一颗心。
words(175,176,'letter',[175,'label','用三句话说完卷二'],[176,'main','一个十六岁少年的一年']);
scene(177,177,'starry',c=>{
 const a=c.T(177,'半夜');c.floor(108,887);
 c.note(302,146,'情欲的雾',.14,light,31);c.note(302,224,'父亲的野心',c.T(177,'父亲')-.31,light,31);
 c.note(302,298,'母亲的叮嘱',c.T(177,'母亲')-.28,light,31);c.note(302,370,'伙伴的起哄',c.T(177,'伙伴')-.32,light,31);
 c.on(bough(c.back,514,426,1.58),a-.83);c.on(pear(c.svg,734,272,1.64,-4),a-.16);
});
words(178,179,'study',[178,'label','从一件小事里看见罪的全貌'],[179,'line','爱的次序乱了'],[[179,'人想'],'line','人想做自己的神'],[[179,'人喜欢'],'line','人喜欢和别人一起作恶']);
words(180,180,'vanitas',[180,'label','在最深处'],[[180,'罪是'],'quote','罪是说不出理由的悖逆。'],[[180,'只为犯法'],'key','只为犯法而犯法。']);
scene(181,181,'letter',c=>{
 const first=tablet(c.back,282,246,257,307),last=tablet(c.back,718,246,257,307);
 const t=c.T(181,'第一句'),b=c.T(181,'最后一句');
 c.on(first,t-1.81);c.on(last,t-1.17);
 c.note(10,-74,'第一章',t-.61,honey,31,first);c.note(10,12,'为了爱你',t-.22,light,35,first);
 c.note(10,-74,'第十章',b-.52,honey,31,last);c.note(10,12,'饥馑的区域',b-.13,light,34,last);
 trace(c,c.svg,'M413 249H584',b-.93,1.17,honey);
});
together(181,'第三句','卷二不是一本绝望的书。');
scene(182,182,'dawn',c=>{
 const p=c.actor(235,222,{face:'look',pose:'pray'});c.floor(93,900);
 const a=c.T(182,'心的神'),b=c.T(182,'找他回家');
 c.pulse(p,a-.74);portal(c,796,a-.19);c.sun(790,263,159,b-1.48);
 p.p(a+.44,'stand','smile');p.w(b-1.49,646,2.79);
});
together(182,'每一个字都是对着神说的','那位看见他的心的神，也医治他、找他回家。');
scene(183,187,'pears',c=>{});
scene(188,189,'letter',c=>{
 c.floor(114,887);const p=reader(c,316);
 const a=c.T(188,'小事'),b=c.T(189,'好人');
 c.on(pear(c.back,659,388,1.49,94),a-1.28);
 p.p(a-.81,'carry','look',.87,{head:27});c.note(671,178,'小事',a-.57,light,40);
 p.p(b-.8,'give','neutral',.65);c.note(672,259,'好人？',b-.48,honey,40);
});
scene(190,191,'pears',c=>{
 const t=c.T(190,'几个梨'),a=c.T(190,'照出'),b=c.T(191,'医治');
 const pair=group(c.back,499,261);
 pear(pair,0,0,5.12);c.on(pair,.21);
 const core=group(c.svg,499,261,0,4.92);
 path(core,'M1 -18C-8 -20 -6 -10 -13 -2C-23 9 -13 19 0 18C15 21 23 6 12 -3C6 -11 9 -18 1 -18Z',wood,.5,'#edd4a2');
 c.on(core,t+.21);
 c.on(heart(c.svg,499,277,.93),a-.24,.72);
 c.sun(499,280,225,b-.79,.96,.65);
 const l=group(c.svg,499,277);path(l,'M0 -11L-5 1L6 8L-2 22',night,2.4);
 c.on(l,a+.64,.53);c.off(l,b-.29,.7);
});
together(190,'几个梨就能照出一颗心','一颗被照出来的心，正是神要医治的心。');
scene(192,192,'study',c=>{
 const p=reader(c,472,261);c.floor(194,833);p.say(.38,1.48,'look');
 p.p(c.T(192,'自己在想')-.54,'carry','neutral',.87,{lean:11,head:23});
 p.p(c.T(192,'年轻时')-.38,'give','look',.77);
});
together(192,'留一个问题','如果让我也挑一件自己年轻时的小事……');
question(193,193,'prayer',[193,'对着神，一层一层地追问下去，'],[[193,'我会挑'],'我会挑哪一件？'],[[193,'追到最底下'],'追到最底下，我会看见什么呢？']);
scene(194,194,'carthage2',c=>{
 const t=c.T(194,'十七岁'),b=c.T(194,'迦太基');
 c.note(189,203,'马杜拉',.31,light,31);dot(c.back,189,254,8,wood);
 c.note(480,287,'塔加斯特',.47,honey,31);dot(c.back,480,230,8,honey);
 path(c.back,'M189 254Q341 171 480 230',wood,3);
 c.note(480,138,'十七岁',t-.44,honey,37);
 trace(c,c.back,'M480 230Q665 298 820 169',t+.37,1.64,jade);
 c.on(dot(c.back,820,169,8,jade),t+1.89,.2);c.note(820,225,'迦太基',b-.78,jade,31);
});
together(194,'下一次  ·  卷三','终于去了迦太基');
words(195,195,'study',[195,'label','迦太基'],[195,'quote','学修辞、看戏、谈恋爱'],[[195,'十九岁'],'note','十九岁，读到西塞罗的一本书'],[[195,'心里'],'answer','心里燃起了对智慧的爱。']);
scene(196,196,'letter',c=>{
 const p=c.actor(318,247,{pose:'think',face:'look'});c.floor(138,861);
 const a=c.T(196,'摩尼教'),b=c.T(196,'拜拜');
 c.note(692,208,'摩尼教',a-.58,light,39);p.p(a+.54,'stand','smile');p.p(b-.76,'wave','smile');p.yes(b-.28,1,5);
});
