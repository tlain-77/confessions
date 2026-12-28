// 卷二第六章上。回到那只梨，叶子卷向右，果皮有两点细斑。
const honey='#f3d287', jade='#9ecdb8', ember='#e78c73', walnut='#644335', night='#232731';
const page=(i,j,art)=>book(i,j,art,'卷二 · 第六章',bookText.slice(i,j+1).join(''));
const panel=(g,x,y,width,height,stroke=wood,fill=night,rx=5,w=2.5)=>mk('rect',{x,y,width,height,rx,stroke,fill,'stroke-width':w},g);
const youth=(c,x,o={})=>c.actor(x,232,{hair:true,face:'look',...o});
function writeLine(c,g,d,t,dur,col=honey,width=3){
 const stroke=path(g,d,col,width),length=stroke.getTotalLength();
 c.on(stroke,t,.07);
 stroke.setAttribute('stroke-dasharray',length+' '+length);
 stroke.setAttribute('stroke-dashoffset',length);
 return c.move(stroke,t,dur,{attr:{'stroke-dashoffset':0}});
}
function reader(c,x,o={}){
 const p=c.actor(x,265,{pose:'carry',beard:true,face:'look',extra:{head:20},...o});
 const book=bookH(p.root,.57);p.hold(book,2,12,-7,-3);
 gsap.set(book,{opacity:1});return p;
}
function fruit(parent,x=0,y=0,k=1,rot=0){
 const g=group(parent,x,y,rot,k);
 path(g,'M-1 -17Q-4 -27 4 -35',wood,2.4);
 path(g,'M0 -26Q5 -42 21 -33Q12 -21 0 -26Z',leaf,1.6,'#47694b');
 path(g,'M1 -20C-8 -22 -8 -11 -14 -3C-26 11 -13 22 0 20C18 23 24 6 13 -4C6 -13 10 -19 1 -20Z',honey,1.9,'#93823f');
 path(g,'M-8 -5Q-16 3 -10 9',light,1.7);
 dot(g,9,8,1.8,walnut);dot(g,4,12,1.3,walnut);
 return g;
}
function palm(c,p,t=0){
 const held=group(p.root);
 fruit(held,0,-16,.96,12);p.hold(held,1,2,-1);
 return c.on(held,t,.26);
}
function branch(c,x,y,t=.05,k=1){
 const g=group(c.back,x,y,0,k);
 path(g,'M-12 -31Q71 -54 130 -40T286 -89L292 -64Q229 -22 130 -27T-12 -31Z',wood,2.2,walnut);
 path(g,'M93 -34Q106 -85 171 -107M182 -36Q250 -8 265 22M238 -36L219 -15',wood,3.3);
 for(const [dx,dy,rot] of [[65,-46,-24],[50,-37,131],[119,-79,-115],[147,-97,8],[158,-24,64],[203,-36,-102],[256,8,8],[212,-11,104]]){
  const blade=group(g,dx,dy,rot);
  path(blade,'M0 0Q22 -32 53 -12Q36 10 0 0Z',leaf,1.9,'#365846');
  path(blade,'M4 -1Q26 -10 41 -10',jade,1.35);
 }
 const pear=fruit(g,0,0,1,-6);
 c.on(g,t,.73);return {g,pear};
}

// 初读。少年背向光去追逐的东西，讲者到第五句才叫出名字。
function coin(g,x,y,k=1){
 const disk=group(g,x,y,0,k);
 oval(disk,0,0,25,25,honey,2.9,'#9e6532');oval(disk,0,0,20,20,wood,1.3);
 path(disk,'M-5 12Q-10 8 -8 -1L-12 -3L-5 -9Q-3 -20 8 -11Q15 -4 10 3L15 12Z',honey,1.9);
 return disk;
}
scene(0,1,'study',c=>{
 c.floor(138,849);
 const p=reader(c,337,{beard:false});p.p(.24,'give','smile');p.say(.54,1.17);
 p.p(1.95,'carry','look',.7,{head:18});
 c.note(668,143,'第五章',c.T(1,'第五章')-.48,honey,31);
 const t=c.T(1,'神造');c.sun(671,267,116,t-.66);
 p.p(t-.57,'give','content',.83,{head:-8});p.yes(t+.6);
});bg(1,'harvest');
scene(2,3,'money',c=>{
 c.floor(71,927);
 const p=youth(c,484,{f:-1,pose:'pray'});const sun=c.sun(224,177,135,0,.46);
 const money=c.on(coin(c.back,768,252,1.36),0,.45);p.p(.38,'relax','content',.68,{head:-12});
 const t=c.T(3,'次要');p.turn(c.tl,t-1.53,1,.48);p.p(t-1,'stand','look');p.w(t-.82,667,2.22);
 p.p(t+1.19,'reach','smile');c.touch(p,1,t+1.41,c.end+.3,()=>[752,256]);
 c.move(sun,c.T(3,'抛弃')-.45,1.42,{opacity:.18});
});
together(2,'第五章  ·  回顾','为了次要的美好，抛弃了至善。');
scene(4,5,'cicero',c=>{
 c.floor();const p=c.actor(257,259,{pose:'cross',beard:true,face:'frown'});
 c.note(253,85,'卡提利纳',c.T(4,'卡提利纳')-.6,light,26);
 p.p(.74,'point','angry');p.w(1.7,393,2.06);
 const t=c.T(5,'目的'),q=c.T(5,'偷梨');
 const pile=group(c.back,706,317);
 for(let i=0;i<6;i++)oval(pile,-31,-i*10,43,12,honey,2.3,'#946036');
 coin(pile,33,-37,1.58);c.on(pile,c.T(4,'罪恶')-.5);
 p.p(c.T(5)-.42,'reach','look');p.p(t-.7,'give','grin');
 c.off(pile,q-1.55,.66);c.on(fruit(c.back,694,270,3.1,-6),q-.81);
 p.p(q-1,'think','worry');
});bg(5,'pears');
words(6,7,'portrait',[6,'label','卷二  ·  第六章'],[[6,'直接'],'quote','对着那次偷窃说话'],[[7,'我到底'],'answer','我到底爱你什么？']);
words(8,9,'study',[8,'line','每种罪都在偷偷地模仿神。'],[9,'label','通读  ·  前十二句']);
page(10,11,'starry');page(12,12,'melencolia');page(13,14,'pears');
page(15,16,'harvest');page(17,18,'tavern');page(19,19,'prayer');
page(20,21,'philosopher');page(22,23,'sea');page(24,24,'vanitas');
page(25,26,'babel');page(27,28,'pollice');page(29,30,'grace');page(31,31,'geographer');

// 先让读者看清三段分别在问谁、看什么、拿什么来比。
words(32,33,'portrait',[32,'label','十二句  ·  三段'],[[32,'前三句'],'term','第一至三句'],[[32,'对着'],'quote','对着那次偷窃说话'],[33,'term','第四至八句'],[[33,'梨是'],'quote','梨有美，偷窃却没有。']);
words(34,36,'pears',[34,'label','从第九句起'],[[34,'别的罪'],'line','别的罪还有一点假的美。'],[[35,'因为'],'answer','它们都在模仿神。']);
page(37,37,'study');
scene(38,40,'prayer',c=>{
 c.floor();const a=c.actor(492,259,{pose:'pray',beard:true,f:-1,face:'content'});
 const lightSource=c.sun(222,141,127,.01);
 a.p(.48,{head:-21},'look');a.say(c.T(38,'神说话')-.82,.79,'neutral');
 const turn=c.T(39,'转过身'),reply=c.T(40);
 a.p(turn-.53,'relax','look');a.turn(c.tl,turn,1,.65);c.move(lightSource,turn,1.52,{opacity:.25});
 const tree=branch(c,693,188,c.T(39,'三十年')-.54,.8);
 const hand=group(c.back,686,184);
 path(hand,'M49 223Q37 150 7 73Q-38 42 -27 22L-20 -3Q-19 -8 -12 -2L-12 23L15 12L22 -12Q32 -17 31 -3L28 37L52 62L100 205',jade,3,'#31403e');
 c.on(hand,c.T(39,'那件事')-1.11,.7,.81);
 a.p(c.T(39,'那件事')-.64,'point','worry');a.p(reply-.47,'give','look');a.say(reply+.1,1.13,'worry','talkf');
 a.p(c.T(40,'到底')-.26,'think','sad',.82);
});bg(39,'starry');
scene(41,42,'letter',c=>{
 c.floor(91,483);const p=c.actor(248,254,{pose:'carry',beard:true,face:'look',extra:{head:17}});
 const envelope=group(p.root);p.hold(envelope,2,7,-6);
 panel(envelope,-36,-19,72,40,honey,walnut);path(envelope,'M-36 -19L0 4L36 -19',honey,2);
 dot(envelope,0,4,5,ember);p.p(.62,'give','neutral');
 const paper=group(c.back,687,249);panel(paper,-181,-120,362,240,wood,'#403631',3);
 path(paper,'M-159 -98H160M-155 94H160',wood,1.6);
 c.on(paper,c.T(41,'多年')-.42);const to=c.note(0,-32,'致多年前的自己',c.T(41,'多年'),light,30,paper);
 const t=c.T(42,'那件坏事');
 p.p(c.T(42),'carry','worry',.66,{head:15});
 c.off(to,t-1.22,.44);c.note(0,-32,'致那一次偷窃',t-.69,honey,33,paper);
 c.note(0,36,'我到底爱你什么？',c.T(42,'质问')-1.36,light,29,paper);
 p.p(t+.44,'give','sad');p.yes(c.end-1.04);
});
page(43,43,'study');
scene(44,45,'money',c=>{
 const p=c.actor(228,247,{pose:'think',face:'look'});c.floor(112,479);
 const sheet=group(c.back,687,255);
 panel(sheet,-119,-103,238,206,wood,night);
 c.note(0,5,'罪',.19,ember,63,sheet);
 const t=c.T(44,'后面'),u=c.T(45);
 const disk=c.on(coin(c.back,681,253,2.34),t,.63);c.back.insertBefore(disk,sheet);
 p.p(t-.53,'point','look');c.move(sheet,t-.26,1.27,{x:436,opacity:.43});
 p.p(c.T(44,'吸引')-.89,'reach','smile');
 c.off(disk,u,.74);c.off(sheet,u,.61);p.p(u+.38,'shrug','worry');
 c.note(661,251,'偷窃本身呢？',c.T(45,'本身')-.91,light,35);
});
words(46,47,'philosopher',[46,'quote','有什么值得我谈的呢？'],[[46,'拉丁文'],'label','拉丁文大意'],[47,'line','你算是个什么东西，'],[[47,'值得'],'answer','值得我跟你说话？']);
words(48,48,'portrait',[48,'label','奥古斯丁  ·  论恶'],[[48,'恶本身',-.81],'line','恶本身不是一个东西。']);
// 全幅插画。抽走一段毛线，原来被遮住的木纹显露。
scene(49,52,'dehooch',c=>{});
scene(53,54,'artofpainting',c=>{
 c.floor(86,472);
 const p=reader(c,260);p.p(.32,'give','look');
 const disc=group(c.back,713,242);oval(disc,0,0,118,118,wood,3.8,'#315059');
 oval(disc,0,0,105,105,jade,2.5);
 for(let j=0;j<12;j++)path(group(disc,0,0,j*30),'M0 -10Q-38 -72 0 -98Q38 -72 0 -10Z',jade,2,'#476757');
 const t=c.T(53,'缺失');const missing=path(disc,'M0 0L-72 -101A122 122 0 0 1 34 -119Z',night,2,night);
 c.on(missing,t-.62);
 writeLine(c,disc,'M32 -117L44 -52L2 -47L15 -11L-53 13L-27 49L-62 103',c.T(53,'败坏')-.43,1.19,ember,5);
 p.p(t+.13,'carry','worry',.77,{head:13});
 p.p(c.T(54,'好的')-.41,'give','look');p.p(c.T(54,'弄坏')-.88,'carry','sad',.84,{head:20});
});
together(53,'毛衣上的洞','恶是好东西的缺失、败坏、扭曲。');

// 同一只梨先在少年眼前和好梨比较，再放进一树花里。
page(55,56,'pears');
scene(57,57,'prayer',c=>{
 c.floor(109,843);const p=c.actor(484,263,{pose:'carry',beard:true,face:'look'});
 palm(c,p,.08);p.p(.43,'give','smile',.61,{head:12});
 const t=c.T(57,'回转');p.turn(c.tl,t-.51,-1,.53);
 c.sun(241,137,133,t-.72);p.p(t-.08,'give','content',.74,{head:-21});p.say(t+.92,.84,'content');
});
words(58,59,'sunbeams',[58,'label','一口气说出的称呼'],[[58,'我的好'],'quote','我的好天主'],[[58,'万有中'],'quote','万有中最美善的'],[59,'quote','万有的创造者'],[[59,'我的至善'],'line','我的至善，我真正的至宝']);
scene(60,61,'pears',c=>{
 const p=youth(c,328,{pose:'carry'});c.floor(169,803);
 const f=palm(c,p);p.p(.45,'give','look',.77,{head:12});
 p.p(c.T(60,'形色')-.48,{a1:33,e1:121,head:13,lean:5},'neutral');
 p.p(c.T(60,'并不')-.3,'give','frown');
 const t=c.T(61,'我们');
 p.p(t-.39,'carry','look',.81,{head:16});
 c.sun(662,247,128,t+.03);
 c.on(fruit(c.back,664,267,3.48,12),t+.21,.82);
 p.p(c.T(61,'美丽')-.86,'give','smile');
});
together(60,'卷二  ·  第四章与第六章','“形色香味并不可人。”','“我们所偷的果子是美丽的。”');
scene(62,63,'harvest',c=>{
 const p=youth(c,474,{f:-1,pose:'think'});c.floor(114,890);
 const ripe=group(c.back,229,258);
 path(ripe,'M0 -81Q-5 -111 17 -126',wood,6);
 path(ripe,'M9 -110Q49 -140 84 -111Q49 -80 9 -110Z',leaf,2.6,'#56814f');
 path(ripe,'M0 -85C-49 -83 -24 -53 -61 -19C-126 103 110 103 64 -13C39 -57 35 -86 0 -85Z',honey,3,'#c28a3c');
 path(ripe,'M-49 -10Q-69 16 -45 36',light,5);
 const t=c.T(62,'跟好梨'),u=c.T(63,'神造');
 c.on(ripe,.13);c.on(fruit(c.back,737,256,2.84,12),.56);
 p.p(t-.53,'give','look');p.turn(c.tl,t+.43,1);
 p.p(c.T(62,'不好吃')-.37,'relax','neutral');
 c.off(ripe,u-1.22,.87);p.w(u-1.13,573,1.39);c.sun(736,238,153,u-.81);
 p.p(u-.21,'give','content',.66,{head:-8});p.yes(c.end-1);
});
function bloom(g,x,y,k,angle=0){
 const b=group(g,x,y,angle,k);
 for(let j=0;j<5;j++)oval(group(b,0,0,72*j),0,-13,9.8,13,light,1.5,'#e9e4de');
 for(let j=0;j<7;j++){
  const n=group(b,0,0,j*51.43);path(n,'M0 0L0 -8','#805138',1.24);dot(n,0,-8,1.8,'#aa6630');
 }
 dot(b,0,0,4.7,GOLD);return b;
}
scene(64,65,'snowstorm',c=>{
 const trunk=group(c.back);
 path(trunk,'M134 420Q212 372 287 260T502 151L618 91L516 165Q387 179 327 259Q465 219 574 260L762 208L610 265L829 302Q623 304 566 283Q419 238 321 285L244 367L205 420Z',wood,3,walnut);
 path(trunk,'M322 253L286 177L204 143M450 162L454 76M537 132L534 83M704 233L752 149M703 283L836 248M212 381L107 329M495 260L544 323L656 343',wood,6);
 const white=group(c.back);
 path(white,'M151 414Q216 369 280 260L279 259M285 247Q347 169 440 157M339 249Q476 214 565 254L749 209M595 261L817 297',light,11);
 path(white,'M215 144L280 169M459 153L505 145L606 91M713 273L813 246M219 378L109 324',light,6);
 const t=c.T(64,'忽如'),u=c.T(64,'梨花');
 for(let n=0;n<31;n++){
  const flake=dot(c.svg,0,0,1.7+n%3,light);
  c.follow(flake,z=>[43+(n*89)%844+54*ease((z-t)/1.96),29+(n*61+z*(15+n%5))%399]);
  c.off(flake,t+n*.034,.6);
 }
 c.off(white,u-1.31,1.66);
 const spots=[[121,330],[196,364],[267,279],[209,142],[284,167],[319,208],[381,174],[443,87],[475,148],[519,121],[607,94],[424,240],[536,296],[615,340],[579,259],[677,228],[722,190],[748,153],[828,251],[786,292],[677,282]];
 for(const [j,[x,y]] of spots.entries()){
  const flower=bloom(c.svg,x,y,.74+.15*(j%3),j*13),a=u-1.59+j*.113;
  c.on(flower,a,.68);c.follow(flower,z=>[x,y,j*13,(.74+.15*(j%3))*(.31+.69*ease((z-a)/.76))]);
 }
});
together(64,'岑参《白雪歌送武判官归京》','忽如一夜春风来，千树万树梨花开。');
verse(66,67,'lamb','马太福音 6:28–29  节选','你想野地里的百合花怎么长起来，','它也不劳苦，也不纺线。','然而我告诉你们，就是所罗门极荣华的时候，','他所穿戴的，还不如这花一朵呢！');
scene(68,69,'artofpainting',c=>{
 const stage=group(c.back,500,401);
 path(stage,'M-295 1H295M-316 15H316M-326 29H326',wood,5);
 const lightBeam=c.sun(496,237,146,.16);
 path(stage,'M-66 -313L-165 -2H164L65 -313Z','none',0,'#f6d78416');
 const f=c.on(fruit(stage,-62,-44,2.09,-12),.42);
 const stem=group(stage,53,-7);path(stem,'M0 0Q-6 -59 17 -122M2 -66Q-34 -109 -43 -94Q-40 -63 2 -66M2 -38Q36 -83 51 -68Q44 -34 2 -38',leaf,4,'#485e48');
 bloom(stem,17,-127,1.37,6);
 const t=c.T(68,'剧场');
 for(let side of [-1,1]){
  const curtain=group(c.svg,500,78);
  const cloth=group(curtain);cloth.setAttribute('transform','scale('+side+' 1)');
  path(cloth,'M0 0H303V311Q260 297 233 316T161 312T90 309T0 316Z',wood,2,'#693334');
  for(let j=0;j<5;j++)path(cloth,'M'+(31+57*j)+' 0q15 170 0 299',ember,2);
  // 向两边收褶，帷幕的长度不变。
  c.follow(curtain,z=>{
   const open=ease((z-t+.62)/1.98);
   cloth.setAttribute('transform','scale('+side*(1-.74*open)+' 1)');
   return [500+side*224*open,78];
  });
 }
 path(c.svg,'M191 75H809',honey,6);c.move(lightBeam,c.T(69,'见证')-.73,.85,{opacity:.77});
});
together(68,'加尔文  ·  大意','这个世界是神荣耀的剧场。');

// 罪恶也有“滋味”吗？经文各占一页，饮食的动作交给下一场。
page(70,71,'pears');page(72,72,'vanitas');
verse(73,74,'brioche','箴言 4:17','因为他们以奸恶吃饼，','以强暴喝酒。');
verse(75,75,'pitcher','约伯记 15:16','何况那污秽可憎、喝罪孽如水的世人呢？');
scene(76,76,'tavern',c=>{
 const p=youth(c,466,{pose:'carry',face:'neutral'});
 const bread=group(p.root);p.hold(bread,1,0,-6);
 oval(bread,0,0,25,11,wood,2.4,'#ae7045');path(bread,'M-12 -7L-18 0M2 -8L-5 0M14 -7L9 0',honey,2);
 c.floor(258,734);
 p.p(.23,{a1:33,e1:126,head:13},'look',.56);
 const t=c.T(76,'当水');c.off(bread,t-.93,.31);
 const cup=group(p.root);p.hold(cup,1,1,-11);
 path(cup,'M-16 -18H16L11 16H-12Z',sky,2.2,'#3c6175');oval(cup,0,-17,16,4,sky,2,night);
 c.on(cup,t-.57,.26);p.p(t-1,'carry','neutral',.47);p.p(t-.33,{a1:38,e1:125,head:-5},'look',.67);
});
scene(77,78,'rome',c=>{
 const wall=group(c.back,502,247);
 panel(wall,-363,-159,726,320,wood,'#604b3a',4,3.4);
 path(wall,'M-344 -135H344V137H-344ZM-213 -135V137M210 -135V137M-344 -102H344M-344 103H344',wood,2.7);
 for(const dx of [-278,277]){
  const stalk=group(wall,dx,16);
  path(stalk,'M-21 83L-12 -31L-48 -68Q-23 -58 -13 -52L0 -94L13 -52L48 -68L12 -31L21 83Z M-18 -29H18M-18 -20H18 M-15 49H15M-15 61H15',honey,2.6,'#775d43');
 }
 const sun=group(wall,0,-43);oval(sun,0,0,29,29,honey,2.6,'#ae7642');
 for(let side of [-1,1]){
  const wing=group(sun);wing.setAttribute('transform','scale('+side+' 1)');
  path(wing,'M27 -3Q72 -44 176 -21Q130 34 21 23Z',wood,2.6,'#6c5949');
  for(let i=0;i<8;i++)path(wing,'M'+(32+17*i)+' '+(-3-2*i)+'l-13 24',wood,2.2);
 }
 c.note(500,47,'埃及  ·  卢克索神庙',c.T(77,'埃及')-.52,light,26);
 const t=c.T(78,'中文');
 c.note(0,57,'某某某到此一游',t+.13,'#e7d7b1',29,wall);
 writeLine(c,wall,'M-121 23L-97 27L21 21M6 83L104 88L122 84',t+.32,1.39,wood,1.39);
});
scene(79,81,'v_child',c=>{
 const p=c.child(283,216,{pose:'stand',face:'look'});c.floor(113,880);
 const slab=group(c.back,611,238);panel(slab,-94,-160,222,340,wood,'#604b3a');
 path(slab,'M-77 -136H110V161H-77ZM-77 -54H110M-77 100H110',wood,2);
 oval(slab,18,-95,27,27,honey,2);p.w(c.T(79,'孩子')-.69,463,2);
 const t=c.T(79,'时刻'),u=c.T(80,'得到了');
 const stylus=group(p.root);p.hold(stylus,1);
 path(stylus,'M-6 3L29 -15',wood,4);path(stylus,'M29 -15L34 -18',light,2);
 c.on(stylus,t-.79,.31);c.off(stylus,t+1.07,.41);
 p.p(t-.86,'reach','look',.61,{lean:12});
 c.touch(p,1,t-.64,t+.96,z=>{
  const progress=ease((z-t+.22)/.81);
  return [494+27*progress,295-16*progress];
 });
 writeLine(c,slab,'M-83 39L-56 23',t-.22,.81,light,3);
 p.p(t+.94,'carry','smile');p.w(u-.44,358,1.21);
 p.turn(c.tl,u+1.03,1,.42);p.p(u+1.53,'shrug','look');
 p.p(c.T(81,'那一下')-.39,'think','neutral');c.pulse(p,c.T(81,'快感')-.52,14);
});bg(80,'vanitas');
page(82,82,'pears');
scene(83,84,'breakfast',c=>{
 c.floor(180,826);
 const p=youth(c,449,{pose:'carry'});const f=palm(c,p);
 p.p(1.03,'give','look',.74,{head:13});
 const t=c.T(83,'进了');p.p(t-.53,{a1:36,e1:121,head:12,lean:5},'smile',.89);
 p.p(t+.64,'carry','neutral',.72,{head:15});
 p.p(c.T(84,'也是罪')-.41,'give','worry',.68,{head:11});
 p.p(c.T(84,'不好吃')-.57,'relax','frown');
});
words(85,85,'pears',[85,'label','真正让他觉得香的'],[[85,'不是梨',-.65],'line','不是梨，'],[[85,'不是梨',.56],'big','是偷。']);

// 美在哪里。先由问答回到书页，再一项一项地看。
page(86,86,'prayer');
scene(87,88,'angelus',c=>{
 const p=c.actor(526,265,{pose:'think',beard:true,face:'worry'});
 c.floor(111,878);const pear=c.on(fruit(c.back,725,232,2.03,8));
 const t=c.T(87,'转回来'),a=c.T(87,'绝无');
 c.off(pear,t,.98);p.turn(c.tl,t,-1,.55);
 c.sun(290,163,138,t);p.p(t+.33,'pray','look',.81,{head:-16});
 p.p(a-.21,'relax','sad',.64,{head:9});p.p(c.T(88,'一点')-.32,'kneelPray','content',1.03);
});
together(87,'卷二  ·  第六章','绝无可人之处。');
page(89,89,'solomon');
words(90,91,'athens',[90,'quote','世上的美，'],[[90,'看看'],'line','偷窃有哪一种？'],[91,'term','一　品德'],[[91,'公平'],'quote','公平与明智']);
scene(92,93,'solomon',c=>{
 c.floor(100,889);
 const judge=c.actor(333,263,{dress:true,pose:'carry',face:'look'});
 const elder=c.actor(706,251,{beard:true,f:-1,face:'neutral',pose:'think',appear:c.T(92,'明智')-.71});
 const t=c.T(92,'法官'),a=c.T(92,'光彩'),b=c.T(93);
 judge.p(t-.62,'reach','neutral',.65,{a1:102,e1:11,head:8});
 const scale=group(c.svg);
 path(scale,'M0 2V28M-56 33Q-37 24 0 28Q37 24 56 33',honey,2.7);dot(scale,0,27,5,honey);
 for(const x of [-56,56]){
  path(group(scale,x,33),'M0 0L-23 45H23ZM-23 45Q0 76 23 45Z',wood,2.2,'#493730');
 }
 c.follow(scale,()=>[...wrist(judge,1),0,.82]);c.on(scale,t-.29);
 elder.p(c.T(92,'长者'),'give','smile',.76,{head:6});
 const l=c.sun(326,194,108,a-.67),r=c.sun(693,199,108,a-.47);
 elder.yes(a+.47);c.move(l,b,.85,{opacity:.35});c.move(r,b,.85,{opacity:.35});
 judge.p(b+.12,'give','look');elder.p(c.T(93,'没有')-.64,'relax','neutral');elder.p(c.end-1.04,{head:13},'sad');
});
page(94,94,'philosopher');page(95,96,'starry');bg(96,'vanitas');
scene(97,97,'v_child',c=>{
 c.floor(153,855);
 const p=c.child(391,225,{pose:'think',face:'look'});
 const seed=group(c.back,649,419);
 const a=c.T(97,'会看'),b=c.T(97,'会听'),d=c.T(97,'会生长');
 sprout(seed,0,0,128,{c:jade});
 c.follow(seed,z=>[649,419,0,.33+.8*ease((z-b)/1.37)]);
 p.p(c.T(97,'会思想')-.51,'think','neutral');
 p.p(a-.36,'squat','look',.55,{head:21});
 p.p(b-.22,{a1:44,e1:142,head:5},'smile',.42);
 p.p(d-.29,'stand','happy',.78,{head:19});
});
together(97,'二  ·  人本身','思想、记忆、感官、生长。');
function arch(parent,x,y,k=1){
 const g=group(parent,x,y,0,k);
 path(g,'M-100 0V-191A100 100 0 0 1 100 -191V0H79V-191A79 79 0 0 0 -79 -191V0Z',wood,2.8,'#493e36');
 path(g,'M-10 -268L-18 -296H18L10 -268Z',honey,2.6,'#6c533b');
 for(const dx of [-89,89]){
  const pillar=group(g,dx,0);
  panel(pillar,-16,-193,32,14,wood,walnut,2);
  path(pillar,'M-4 -170V-20M4 -170V-20',wood,2);
  panel(pillar,-16,-15,32,15,wood,walnut,2);
 }
 return g;
}
scene(98,99,'dewitte',c=>{
 c.floor(95,943);const p=reader(c,191);
 const t=c.T(98,'记忆'),u=c.T(99,'宽广'),v=c.T(99,'天上');
 p.p(.16,'give','look',.61);p.p(c.T(98,'卷十')-.54,'carry','neutral',.91,{head:21});
 const hall=group(c.back);c.on(hall,t-.97,.72);
 for(let j=0;j<3;j++)c.on(arch(hall,440+202*j,Y),t-1.01+j*.27,.73);
 c.on(fruit(hall,439,310,1.54,12),t+.1);
 c.on(bloom(hall,643,302,1.45,8),t+.45);
 const skyPanel=group(c.back,844,270);
 for(let j=0;j<23;j++)dot(skyPanel,(j*29)%117-58,(j*47)%165-70,j%5===0?3.6:1.87,j%3?light:sky);
 c.on(skyPanel,u-.48,.77);
 p.p(t-.22,'give','look',.89,{head:-11});p.yes(u+.29);
 c.off(hall,v-1.38,1.14);
 c.follow(skyPanel,z=>[844-194*ease((z-v+1.34)/1.49),270,0,1+1.26*ease((z-v+1.34)/1.49)]);
 p.p(v-1.18,'carry','smile',.8,{head:-25});
});bg(99,'starry');
scene(100,101,'starry',c=>{
 // 望远镜始终对准同一块天区。星系只在这一框内显影。
 const scope=group(c.back,239,254,-16);
 for(const y of [-95,96]){
  panel(scope,-47,y-38,103,76,sky,'#263553',1);
  for(let j=0;j<4;j++)path(scope,'M'+(-27+j*21)+' '+(y-38)+'v76',sky,1.65);
  path(scope,'M-47 '+y+'h103 M4 '+y+'V0',sky,2.4);
 }
 panel(scope,-118,-48,86,96,wood,'#715842',7);
 panel(scope,-43,-38,137,76,light,'#564c45',3);
 path(scope,'M-31 -38V38M56 -38V38M65 -38V38M-99 -48V48M-85 -48V48M-44 -29H91',wood,2.3);
 oval(scope,95,0,12,38,light,2.4,night);oval(scope,95,0,8,29,sky,1.5);
 path(scope,'M96 -37L119 -71 M99 -37L152 -68L121 -72Z',wood,3,'#705b48');
 c.note(216,56,'哈勃望远镜',c.T(100,'哈勃')-.56,light,27);
 const a=c.T(100,'一块'),t=c.T(101,'连续'),u=c.T(101,'照片'),v=c.T(101,'三千');
 const box=group(c.svg,706,234);panel(box,-173,-173,346,346,'#8594af','#171b27',3,2.2);
 c.on(box,a-.47,.78);c.move(scope,a-1.67,1.45,{rotation:-4,svgOrigin:'239 254'});
 const field=group(box);
 // 固定位置和朝向，避免每帧闪动。少数较大的盘面有双旋臂。
 let seed=39;
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 for(let j=0;j<260;j++){
  const x=rnd()*314-157,y=rnd()*314-157,k=.42+rnd()*.94;
  const color=[sky,honey,light,'#c29ca4'][j%4];
  if(j%5)dot(field,x,y,k*1.6,color);
  else {
   const disk=group(field,x,y,rnd()*165,k);
   oval(disk,0,0,8,3.5,color,1.2,rgba(color,.25));
   dot(disk,0,0,2.3,light);
   if(j%15===0)path(disk,'M-12 2C-8 8 9 5 2 -1M12 -2C8 -8 -9 -5 -2 1',color,1.1);
  }
 }
 c.on(field,u-.77,1.94);
 const ticks=group(c.back,580,436);
 for(let j=0;j<10;j++)c.on(path(ticks,'M'+(28*j)+' 0v13',wood,3),t-.17+(u-t)*j*.087,.14);
 c.off(ticks,u,.5);
 c.note(705,448,'约三千个星系',v-.93,honey,29);
});
verse(102,103,'starry','诗篇 8:3–4  节选','我观看你指头所造的天，','并你所陈设的月亮星宿，','便说，人算什么，你竟顾念他！');
scene(104,105,'sea',c=>{
 const tide=group(c.back);
 for(let j=0;j<3;j++)path(tide,'M36 '+(128+j*22)+'q42 -28 86 0t86 0t86 0t86 0t86 0t86 0t86 0t86 0t86 0t86 0',j?sky:light,2.3);
 c.follow(tide,z=>[29+17*Math.sin(z*1.6),8*Math.cos(z*1.7)]);
 const t=c.T(105,'海'),q=c.T(105,'动物');
 for(let j=0;j<8;j++){
  const g=group(c.svg);
  const body=group(g);body.setAttribute('transform','scale('+(j===0?1:-1)+' 1)');
  const color=j===0?sky:j%2?jade:honey;
  path(body,'M-63 0Q8 -57 63 0Q7 57 -63 0L-89 21Q-77 0 -89 -21Z',color,2.8,j===0?'#284258':'#3f504a');
  dot(body,39,-4,3.5,light);
  path(body,'M22 -18Q10 0 22 18M-32 -20L-17 -39L4 -27M4 2L-18 10L-4 -6',color,2.1);
  const start=j===0?t-.9:q-1.53+j*.123;
  c.on(g,start,.65);
  c.follow(g,z=>j===0?[174+279*ease((z-start)/(c.end-start+1)),302+24*Math.sin(z*.81),7*Math.cos(z*.81),1.92]:
   [659+j%3*110-92*ease((z-start)/4),209+j%4*58+11*Math.sin(z*1.53+j),6*Math.cos(z*1.53+j),.4+j%3*.106]);
 }
});
together(104,'诗篇 104:25','那里有海，又大又广，','其中有无数的动物，大小活物都有。');
words(106,107,'vanitas',[106,'label','偷窃'],[[106,'一样'],'quote','这些美，一样都没有。'],[107,'line','连骗人的罪恶所具有的'],[[107,'虚假'],'answer','虚假的美也没有。']);
question(108,108,'melencolia',[108,'什么叫罪恶所具有的虚假的美？']);

// 五个比喻的开头。让仿品只借到真东西的轮廓。
page(109,110,'babel');bg(110,'money');
page(111,112,'pollice');bg(112,'eternity');
function lamp(c,parent,x,y,lit=true){
 const g=group(parent,x,y);
 path(g,'M-58 0Q-62 -21 -23 -25L-10 -96L-15 -133H15L10 -96L23 -25Q62 -21 58 0Z',wood,3,walnut);
 path(g,'M-64 -144Q-61 -103 0 -108Q61 -103 64 -144ZM-52 -11H52M-17 -88H17M-17 -82H17',honey,3,'#81562f');
 path(g,'M0 -144V-169',wood,3);
 const shape='M0 -155C-35 -160 -32 -192 -8 -226C-7 -195 15 -205 20 -189Q30 -162 0 -155Z';
 if(lit){
  const fire=group(g,0,-155);
  path(group(fire,0,155),shape,honey,2.6,'#d78043');
  path(fire,'M0 0Q-15 -12 0 -35Q16 -14 0 0Z',light,1.7,'#faebae');
  c.follow(fire,z=>[0,-155,4*Math.sin(z*4),.95+.06*Math.sin(z*3.7)]);
 }else{
  path(g,shape,wood,2.8,'#594036');
  path(g,'M-20 -185L-9 -191M-17 -173L4 -185M-4 -167L11 -176',wood,2.1);
 }
 return g;
}
scene(113,114,'study',c=>{
 const p=reader(c,194);c.floor(77,925);
 p.p(.23,'give','smile');p.yes(c.T(113,'发现')-.59);
 const t=c.T(114,'模仿'),u=c.T(114,'假货');
 c.on(lamp(c,c.back,769,403),.39,.68);
 c.sun(769,219,131,t-.71,.86);
 p.p(t-.51,'carry','look',.74,{head:-7});
 const copy=lamp(c,c.svg,769,403,false);c.on(copy,t+.05,.34);
 c.follow(copy,z=>[769-276*ease((z-t-.12)/(u-t)),403]);
 c.note(493,104,'仿品',u-.47,wood,28);c.note(769,104,'真品',c.T(114,'真货')-.78,honey,28);
 p.p(u-.4,'give','neutral');
});
scene(115,116,'wanderer',c=>{
 c.floor(101,897);
 const p=c.actor(375,244,{face:'look',pose:'think'});
 const lightSource=c.sun(706,113,147,c.T(115,'伟大')-.71);
 p.p(c.T(115,'骄傲')-.48,'relax','look',.73,{head:-18});
 p.p(c.T(115,'真正')-.37,'give','look',.78,{head:-21});
 const a=c.T(116,'骄傲'),b=c.T(116,'自己'),t=c.T(116,'高高');
 const stage=group(c.back,528,420);
 panel(stage,-72,-52,144,52,wood,'#674432',2);panel(stage,-81,-65,162,13,honey,'#77543f',2);
 path(stage,'M-60 -40H59V-11H-60Z',wood,2);
 c.on(stage,a-.89,.61);
 p.p(a-.81,'stand','neutral',.56,{head:24});p.w(a-.41,434,.83);
 p.p(b-.53,'squat','look',.47,{lean:18,head:1});
 // 跳上矮台。两脚落稳后留在台面高度。
 p.to(c.tl,b-.14,.65,{jump:91,x:491},'sine.out');
 p.to(c.tl,b+.51,.34,{jump:65,x:528},'sine.in');
 p.p(b-.12,'open','grin',.59);p.p(b+.6,'squat','grin',.43,{hy:16,lean:4});
 p.p(Math.max(t-.43,b+.99),'cross','smile',.61,{head:-14});
});
together(115,'第一种  ·  骄傲','骄傲模仿伟大。');
verse(117,117,'creation','创世记 3:5  节选','你们便如神能知道善恶。');

// 王所夸耀的都城与城外的草，同一顶冠连接两处景物。
function babylon(parent){
 const g=group(parent,484,408);
 for(const [dx,dy,w] of [[-261,-126,173],[262,-177,173],[-104,-202,173],[104,-162,173],[0,-240,234]]){
  const tower=group(g,dx,dy);
  panel(tower,-w/2,0,w,-dy,wood,'#5e4436',1);
  for(let x=-w/2+2;x<w/2-18;x+=32)panel(tower,x,-14,18,14,wood,'#5e4436',1);
  path(tower,'M'+(-w/2)+' 13h'+w+'M'+(-w/2)+' 22h'+w,wood,2.2);
  for(const x of [-54,0,54])panel(tower,x-7,42,14,22,wood,night,1,2);
 }
 path(g,'M-389 0H389M-408 14H408M-49 0V-82A49 49 0 0 1 49 -82V0Z',honey,3,night);
 for(const dx of [-66,66])path(group(g,dx,0),'M0 -93V0M-9 -95H8M-9 -87H8',wood,3.2);
 return g;
}
scene(118,119,'babel',c=>{
 const city=babylon(c.back);
 const top=crown(c.svg,484,143,2.37,{op:1});c.on(top,c.T(118,'王宫')-.82);
 const a=c.T(119,'大能'),u=c.T(119,'威严');
 c.sun(484,120,113,u-.6);
 for(let j=0;j<4;j++){
  const y=376-26*j;
  writeLine(c,city,'M-335 '+(y-408)+'h174 M161 '+(y-408)+'h174',a-.52+j*.25,.84,honey,2.1);
 }
});
together(118,'但以理书 4:30','这大巴比伦不是我用大能大力建为京都，','要显我威严的荣耀吗？');
scene(120,121,'carthage2',c=>{
 const city=babylon(c.back),top=group(c.svg);
 crown(top,0,0,2.37,{op:1});
 const a=c.T(120,'审判'),b=c.T(121,'出去'),t=c.T(121,'吃草'),u=c.T(121,'七年'),v=c.T(121,'称颂');
 c.off(city,a-.33,1.13);
 c.follow(top,z=>{
  const s=clamp((z-a)/(b-a)),bounce=clamp((z-b)/.55);
  return [484-196*s-21*bounce,143+245*s*s-22*Math.sin(bounce*Math.PI),-72*s+15*bounce,1-.26*s];
 });
 const grass=group(c.back);
 path(grass,'M104 422Q305 401 514 416T891 414',leaf,3);
 for(let j=0;j<26;j++){
  const blade=group(grass,134+j*29,417-j%5*2,j%4*8-11,.68+.26*(j%3));
  path(blade,'M-1 0Q-12 -23 -18 -25M0 0Q1 -26 -2 -43M0 0Q4 -23 13 -28',j%3?leaf:jade,2.9);
 }
 c.on(grass,b-.86,.82);c.off(top,t+.42,1.31);
 for(let j=0;j<7;j++)writeLine(c,grass,'M'+(369+43*j)+' 165l-7 53',u-.67+j*.16,.41,wood,4);
 c.note(496,266,'七年以后',u-.28,light,29);
 c.sun(757,150,139,v-1.15);
});bg(121,'gleaners');

// 加冕礼采用静物近景。镜头只跟随软垫、冠冕与堂内的玫瑰窗。
scene(122,123,'dewitte',c=>{
 const rose=group(c.back,677,202);
 for(const r of [150,142,37,23])oval(rose,0,0,r,r,wood,2.5);
 for(let k=0;k<12;k++){
  const n=group(rose,0,0,30*k);
  path(n,'M0 -39Q-52 -95 0 -135Q52 -95 0 -39Z',wood,2,k%2?'#3b4858':'#50403f');
  path(n,'M0 -55Q-24 -96 0 -118Q24 -96 0 -55Z',k%2?sky:ember,1.6);
 }
 const a=c.T(122,'巴黎'),b=c.T(123,'皇冠'),u=c.T(123,'亲手');
 c.on(rose,a-.76,.84);c.move(rose,u-.84,1.71,{opacity:.36});
 const cushion=group(c.back,322,351);
 path(cushion,'M-144 3Q-145 -28 -119 -24Q-95 -8 -65 -17Q0 -36 71 -15Q99 -8 125 -24Q148 -27 144 3Q151 55 91 39Q-12 49 -87 39Q-150 54 -144 3Z',wood,3,'#7d393b');
 path(cushion,'M-144 4Q2 33 144 4M-144 5L-155 33M144 5L155 33',honey,3);
 for(const x of [-155,155])path(group(cushion,x,31),'M0 0L-9 26H9Z',honey,2,'#a46734');
 const diadem=group(c.svg);
 path(diadem,'M-79 -20Q-111 -103 0 -112Q111 -103 79 -20Z',wood,3,'#873a3a');
 path(diadem,'M-69 -7Q-111 -90 0 -113Q111 -90 69 -7M-45 -8Q-70 -87 0 -113Q70 -87 45 -8M0 -113V-13M-69 -33H69M-67 -22H67M-71 -9H71',honey,6);
 oval(diadem,0,-122,9,10,honey,3,'#b48447');path(diadem,'M0 -130V-151M-8 -143H8',honey,4);
 for(let j=-3;j<=3;j++)dot(diadem,19*j,-22,4,j%2?jade:light);
 c.follow(diadem,z=>[322+355*ease((z-b+.61)/2.18),335-96*ease((z-b+1.05)/1.38)-33*Math.sin(Math.PI*ease((z-b)/2.18))]);
 c.note(678,392,'亲手加冕',u-.22,light,34);
});
together(122,'1804 年  ·  巴黎圣母院','拿破仑的加冕礼');

// 同样是一张高座，想要它的人在意的是众人仰望的目光。
function throne(c,x,robe=false){
 const g=group(c.back,x,Y);
 path(g,'M-81 -87V-239Q-70 -274 0 -291Q70 -274 81 -239V-87Z',honey,3.3,'#583337');
 path(g,'M-65 -97V-231Q-40 -260 0 -267Q40 -260 65 -231V-97',wood,2.4);
 for(const dx of [-87,87]){
  const pillar=group(g,dx,0);
  panel(pillar,-9,-241,18,241,wood,walnut,2);
  oval(pillar,0,-254,13,13,honey,2.5,'#9c6f38');
  panel(pillar,-22,-159,44,17,honey,'#8d5e33',2);
 }
 panel(g,-106,-96,212,23,honey,'#704936',4);
 path(g,'M-127 0H127M-143 16H143',wood,4);
 if(robe){
  const silk=group(g);
  path(silk,'M-27 -234Q0 -216 27 -234L63 -215L83 -129L54 -120L37 -154L65 -30Q18 -13 -55 -31L-33 -158L-50 -119L-77 -128L-59 -215Z',light,3,'#936753');
  path(silk,'M-27 -234Q-27 -206 0 -192Q27 -208 27 -234M0 -192L3 -41M-52 -42Q0 -31 60 -43M-38 -214L-57 -154M38 -214L59 -154',honey,3);
  for(let i=0;i<4;i++)dot(silk,14,-168+i*28,3.2,honey);
  return {g,silk};
 }
 return {g};
}
words(124,125,'money',[124,'label','第二种  ·  贪婪'],[[124,'追求'],'quote','追求地位、光荣。'],[[124,'尊荣'],'line','尊荣永远是属于你的。'],[[125,'指的是'],'term','贪图名位']);
scene(126,126,'solomon',c=>{
 c.floor(120,900);
 const p=c.actor(317,249,{pose:'stand',face:'look'}),seat=throne(c,716);
 p.w(.17,526,2.06);p.p(.11,{head:-16},'look');
 p.p(c.T(126,'仰望')-.65,'reach','grin',.76,{head:-26});
 const t=c.T(126,'可是');p.p(t-.32,'relax','neutral',.58);
 p.turn(c.tl,t+.12,-1,.54);c.move(seat.g,t,.98,{opacity:.19});
 c.sun(243,151,146,t+.13);p.p(t+.54,'kneelPray','content',1.23,{head:-15});
});
verse(127,128,'moses','以赛亚书 42:8','我是耶和华，这是我的名。','我必不将我的荣耀归给假神，','也不将我的称赞归给雕刻的偶像。');
scene(129,130,'pollice',c=>{
 c.floor(88,900);
 const {g,silk}=throne(c,712,true);
 const a=c.T(129,'朝服'),u=c.T(129,'向百姓'),b=c.T(130,'喊着');
 c.on(g,.15,.72);c.on(silk,a-.72,.85);
 const l=c.sun(712,249,144,b-.57);
 const crowd=[196,334,465].map((x,j)=>c.actor(x,206+j*19,{pose:'stand',c:[jade,light,sky][j],face:'look',extra:{head:-15},appear:u-1.37+.18*j}));
 for(const [j,p] of crowd.entries()){
  p.p(b-.76+.22*j,j===1?'reachUp':'pointUp','look',.7,{head:-21});
  p.say(b+.24*j,1.43,'smile','talkh');
 }
});
together(129,'使徒行传 12:21–22  ·  百姓的呼喊','这是神的声音，不是人的声音！');
scene(131,132,'vanitas',c=>{
 const {g,silk}=throne(c,712,true);
 const halo=c.sun(712,249,144,.01,.14);
 const candle=group(c.svg,305,407);
 panel(candle,-39,-164,78,164,wood,'#ad8a64',2);
 path(candle,'M-37 -162Q-26 -133 -24 -103Q-15 -78 -9 -149Q-2 -163 19 -133Q31 -120 36 -161',honey,3);
 path(candle,'M0 -162L-6 -193',wood,3);
 const flame=group(candle,-4,-175);
 path(flame,'M0 0Q-52 -9 -23 -60Q-10 -83 -10 -112Q25 -69 26 -42Q34 -8 0 0Z',honey,2.9,'#c57736');
 path(flame,'M0 -3Q-20 -15 0 -47Q20 -12 0 -3Z',light,2.3,'#f5cd75');
 const aura=c.sun(300,183,127,0,.15);
 const a=c.T(131,'不归荣耀'),t=c.T(132,'罚他'),u=c.T(132,'气');
 c.off(halo,a-.51,1.2);c.move(silk,t-.69,1.83,{opacity:.19});
 // 灯芯以下保持不动。
 c.follow(flame,z=>[-5,-175,7*Math.sin(5*z),(1+.046*Math.sin(7*z))*(1-ease((z-u+.46)/.7))]);
 c.off(aura,u-.75,.93);c.off(g,u-.38,1.53);
 const smoke=group(candle,-6,-194);
 writeLine(c,smoke,'M0 0C-39 -44 28 -62 -3 -112',u+.08,1.18,sky,2.3);
 c.off(smoke,u+1.03,.94);
});
together(131,'使徒行传 12:23  节选','希律不归荣耀给神，','所以主的使者立刻罚他。');

scene(133,134,'pollice',c=>{
 c.floor(85,943);const ruler=c.actor(301,275,{pose:'cross',face:'frown',c:honey});
 const victim=c.actor(642,227,{pose:'stand',face:'look',f:-1});
 const rod=group(ruler.root);ruler.hold(rod,1);
 path(rod,'M0 39V-94',wood,6);oval(rod,0,-106,12,12,honey,2.6,walnut);
 const a=c.T(133,'企图'),t=c.T(134,'敬畏'),u=c.T(134,'暴君');
 ruler.w(.19,435,1.81);ruler.p(.15,'stand','neutral');ruler.p(a-.37,'point','angry');
 victim.p(a+.27,'tense','worry',.62,{lean:-10,head:-12});
 victim.sweat(c.tl,a+.45,.92);ruler.p(t-1.88,'relax','frown');
 const glow=c.sun(798,120,116,t-1.51);victim.turn(c.tl,t-1.68,1,.47);
 victim.p(t-1.07,'pray','content',.77,{head:-24});c.move(glow,u-.23,.69,{opacity:.25});
 ruler.p(u-.38,'reach','angry');victim.turn(c.tl,u-.29,-1,.45);
 victim.p(u+.18,'bow','worry',.67);
});
together(133,'第三种  ·  暴虐','有权势者的暴虐企图使人畏惧。');
// 全幅插画。鹿留在原地，三种回答和回答的后果依次显出。
scene(135,139,'fankuan',c=>{});
question(140,140,'monk',[140,'人能让人怕到什么地步呢？']);
verse(141,142,'sermon','马太福音 10:28','那杀身体、不能杀灵魂的，不要怕他们。','惟有能把身体和灵魂都灭在地狱里的，','正要怕他。');
scene(143,144,'eternity',c=>{
 c.floor(75,921);
 const p=c.actor(272,246,{face:'look',pose:'stand'});
 const a=c.T(143,'何时'),t=c.T(143,'越出'),u=c.T(144,'边界'),b=c.T(144,'神的');
 const gate=group(c.back,585,420);
 panel(gate,-18,-282,36,282,wood,walnut,2);panel(gate,-25,-303,50,21,honey,'#7e5839',3);
 path(gate,'M-95 -177H0',wood,10);oval(gate,0,-177,10,10,honey,3,walnut);
 p.w(a-.38,418,3.32);p.p(a-.4,{head:-8},'look');
 p.p(t-.86,'reach','neutral');c.touch(p,1,t-.64,u+.45,()=>[495,243]);
 p.p(u+.18,'relax','look',.48,{head:-24});
 const patch=group(c.back);c.back.insertBefore(patch,gate);
 path(patch,'M57 410L542 87L934 411Z','none',0,'#f7d98818');
 c.on(patch,b-.91,.9);c.sun(546,83,116,b-.74);
 c.move(gate,b-.43,.89,{opacity:.27});p.p(b+.15,'pray','content',.81,{head:-18});
});
together(143,'卷二  ·  第六章','一人在何时何地，用什么方法，','凭借什么，能越出你的权力？');

// 讨好的笑和安慰人的手。
page(145,146,'grace');bg(146,'sunbeams');page(147,147,'geographer');
words(148,150,'fankuan',[148,'label','第四种  ·  巧言令色'],[[148,'博得'],'quote','想博得爱怜。'],[149,'label','《论语》  ·  学而'],[[149,'孔子'],'line','巧言令色，鲜矣仁。'],[150,'note','《忏悔录》译者  ·  周士良']);
scene(151,152,'tavern',c=>{
 c.floor(112,876);
 const p=c.actor(290,259,{face:'neutral',pose:'carry'}),q=c.actor(662,247,{f:-1,face:'look'});
 const mask=group(p.root);p.hold(mask,1,0,-32);
 path(mask,'M-27 -22Q0 -32 28 -22L26 4Q24 29 0 31Q-29 26 -27 -22Z',honey,2.5,'#8a503c');
 path(mask,'M-16 -5q7 -9 13 0M7 -5q7 -9 13 0M-13 9Q2 24 17 8M0 31V47',light,3);
 const t=c.T(151,'讨好'),a=c.T(151,'喜欢'),u=c.T(152,'甜言蜜语'),v=c.T(152,'假的');
 p.p(t-.88,'stand','neutral',.56,{a1:36,e1:121});
 c.touch(p,1,t-.79,v+.44,()=>{
  const [x,y]=p.headAt(p.st);return [x+7,y+32];
 },.53);
 p.w(t-.12,458,2.39);p.p(a-.81,{lean:9,head:3,a2:65,e2:26});
 q.p(a-.57,'give','smile');q.yes(a+.41);
 q.p(c.T(152,'慈爱')-.28,'think','look');
 p.p(u-.46,{lean:0,head:4,a2:12,e2:14});p.p(v-.36,'give','neutral',.59,{head:16});
 q.p(v-.44,'relax','worry');p.p(c.end-1.12,'relax','sad',.7,{head:17});
});bg(152,'mother');
scene(153,153,'mother',c=>{
 c.floor(194,799);
 const mother=c.actor(409,281,{veil:true,dress:true,pose:'stand',face:'worry',extra:{head:18}});
 const child=c.child(693,170,{f:-1,pose:'face',face:'cry'});
 const a=c.T(153,'母亲'),b=c.T(153,'儿子'),u=c.T(153,'照样');
 child.tears(c.tl,.43,1.22);
 child.p(.62,'tense','sad',.48,{head:12});child.w(.99,507,b-.92);
 mother.p(a-1.02,'kneel1','look',1.15,{lean:13,head:11});
 mother.p(a+.34,'kneel1','smile',.68,{a1:78,e1:17,a2:62,e2:21,lean:16,head:12});
 child.p(b-.91,'hug','sad',.69,{lean:8});
 for(const i of [1,2])c.touch(mother,i,b-.63,c.end+.55,()=>{
  const [x,y]=child.chestAt(child.st);return [x-7,y-(i===1?14:30)];
 },.45);
 child.p(u-.56,'hug','content',.66,{head:13,lean:14});
 mother.p(u-.22,{lean:19,head:13},'content',.73);
});
together(153,'以赛亚书 66:13  节选','母亲怎样安慰儿子，','我就照样安慰你们。');

// 三人始终站在同一位置，第二遍才交代各人的缘由。
function visitors(c,times){
 const people=[c.actor(407,225,{f:-1,dress:true,veil:true,c:honey,face:'smile',appear:times[0]}),
  c.actor(622,208,{f:-1,dress:true,c:jade,face:'neutral',appear:times[1]}),
  c.actor(819,244,{f:-1,beard:true,c:sky,face:'look',appear:times[2]})];
 for(const [j,p] of people.entries())c.note(p.st.x,85,['妻子','妾','客人'][j],times[j],p.c,27);
 return people;
}
function mirror(parent,x,y,k,showShine=true){
 const g=group(parent,x,y,0,k);
 path(g,'M-19 69Q1 109 -39 131H39Q-1 109 19 69Z',wood,2.7,walnut);
 oval(g,0,0,83,83,honey,3.6,'#604534');oval(g,0,0,74,74,wood,2.6,'#2e4b54');
 if(showShine)path(g,'M-51 -2L2 -54M-45 11L18 -51M-20 10L-6 -4',sky,2.6);
 return g;
}
scene(154,155,'fankuan',c=>{
 c.floor(68,936);
 const glass=mirror(c.back,174,295,.94);
 const people=visitors(c,[c.T(154,'妻子')-.68,c.T(154,'小妾')-.59,c.T(154,'客人')-.49]);
 const t=c.T(155,'谁更美'),u=c.T(155,'三个人');
 c.move(glass,t-.6,.73,{opacity:.52});
 for(const [j,p] of people.entries()){
  p.p(t-.42+j*.13,'carry','look',.49);
  p.p(u-.53+j*.27,'give','smile',.49);
  p.say(u+.25*j,.58,'smile');p.yes(u+.69+j*.19);
 }
});
together(154,'《战国策》  ·  齐策一  ·  大意','我和城北的徐公比，谁更美？');
scene(156,156,'narcissus',c=>{
 const m=mirror(c.back,505,231,1.55,false);
 c.floor(243,765);
 const t=c.T(156,'徐公'),u=c.T(156,'差远');
 const words=c.note(501,225,'我美？',.07,light,37);
 c.off(words,t-.42,.45);c.note(505,225,'不如徐公',t+.11,honey,32);
 c.move(m,u-.47,.83,{opacity:.61});
});
scene(157,158,'fankuan',c=>{
 c.floor(68,936);mirror(c.back,174,295,.94);
 const [wife,concubine,guest]=visitors(c,[0,0,0]);
 const a=c.T(157,'妻子'),b=c.T(157,'偏爱'),d=c.T(157,'小妾'),u=c.T(157,'怕我'),v=c.T(158,'有求');
 wife.p(a-.32,'give','smile');wife.yes(a+.6);c.pulse(wife,b-.57,14);
 c.note(407,140,'偏爱',b-.45,light,27);
 concubine.p(d-.26,'carry','look');concubine.p(u-.6,'tense','worry',.66,{lean:-12,head:14});
 c.note(622,140,'害怕',u-.49,light,27);
 const letter=group(guest.root);guest.hold(letter,1,0,-17,-7);
 panel(letter,-17,-22,34,47,honey,walnut,2);path(letter,'M-9 -12H9M-9 -5H9M-9 3H4',light,1.9);
 c.on(letter,c.T(158)-.28);guest.p(c.T(158)-.18,'carry','look');
 guest.p(v-.56,'give','smile',.74,{lean:15,head:10});
 c.note(819,140,'有求于人',v-.5,light,27);
 const finish=c.T(158,'奉承');
 for(const [j,p] of [wife,concubine,guest].entries())p.p(finish+.24*j,'relax','neutral',.94,{head:12});
});

// “什么都想知道”落到一个具体的人身上。屏幕只保留栏名，涉及个人的信息一概不写。
words(159,160,'geographer',[159,'label','第五种  ·  好奇心'],[[159,'追求'],'quote','仿佛在追求知识，'],[[159,'你却'],'line','你却洞悉一切事物的底蕴。'],[[160,'什么都'],'quote','想什么都知道，在模仿什么？'],[[160,'全知',-.73],'answer','全知']);
scene(161,162,'letter',c=>{
 const p=youth(c,220,{pose:'think'});c.floor(90,925);
 const screen=group(c.back,676,235);
 panel(screen,-183,-137,366,274,sky,night,12,3);panel(screen,-167,-121,334,224,'#6d899e','#263441',3,2);
 path(screen,'M-33 138L-42 176H-87V184H87V176H42L33 138',sky,2.8,night);
 dot(screen,0,119,5,jade);
 const info=group(screen);
 for(const [j,x] of [-136,-117,-98].entries())dot(info,x,-103,4,[ember,honey,jade][j]);
 const chat=group(info,0,6);panel(chat,-121,-69,242,99,wood,'#394852',14);
 path(chat,'M42 30L65 50L72 30',wood,2.3,'#394852');
 c.note(0,-21,'吃瓜',c.T(161,'吃瓜')-.53,light,34,chat);
 const t=c.T(161,'隐私'),u=c.T(162,'人肉搜索'),v=c.T(162,'挂在');
 p.w(t-1.72,416,1.92);p.p(t-1.6,'relax','look');p.p(t+.11,'reach','look',.7,{lean:19});
 c.off(chat,u-.52,.44);p.p(u+.39,'think','neutral');
 for(let j=0;j<3;j++){
  const key=['姓名','住址','工作'][j],a=c.T(162,key)-.56;
  const row=group(screen,0,-62+62*j);
  c.note(-99,0,key,a,light,24,row);c.on(panel(row,-42,-9,169,18,'#8297ac','#8297ac',3),a,.38);
 }
 p.p(v-.49,'point','neutral');c.touch(p,1,v-.38,c.end+.2,()=>[494,246]);
});
scene(163,163,'study',c=>{
 const a=c.T(163,'工作'),b=c.T(163,'性命'),t=c.T(163,'真正');
 c.floor(90,903);
 const desk=group(c.back,347,421);
 panel(desk,-216,-137,432,22,wood,walnut,1);
 for(const x of [-199,176])panel(desk,x,-115,22,115,wood,walnut,1);
 const badge=group(c.svg);
 panel(badge,-59,-74,118,74,sky,'#284052',4);
 oval(badge,-32,-47,12,12,sky,1.8);path(badge,'M-49 -15Q-42 -44 -13 -15M-3 -47H43M-3 -34H29M-3 -21H39',sky,2.5);
 c.follow(badge,z=>[314+37*ease((z-a+.46)/1.06),284+131*clamp((z-a+.46)/1.06)**2,-66*ease((z-a+.46)/1.06)]);
 c.off(badge,a+.47,.61);c.off(desk,b-.72,.94);
 const chair=group(c.back,721,420);panel(chair,-76,-94,145,16,wood,walnut,3);
 path(chair,'M-71 -77V0M62 0V-234M65 -222Q0 -255 -61 -222V-135H63M-46 -210V-146M-21 -210V-146M4 -210V-146M29 -210V-146',wood,5);
 c.move(chair,b-.08,1.07,{opacity:.35});c.note(409,221,'真正知道一切的只有神。',t-.06,light,32);
});
verse(164,165,'eternity','罗马书 11:33','深哉，神丰富的智慧和知识！','他的判断何其难测！','他的踪迹何其难寻！');
verse(166,167,'moses','申命记 29:29','隐秘的事是属耶和华我们神的，','惟有明显的事是永远属我们和我们子孙的，','好叫我们遵行这律法上的一切话。');
scene(168,169,'calvin',c=>{
 c.floor(77,925);
 const p=reader(c,264),sealed=group(c.back,686,250);
 panel(sealed,-131,-93,262,186,wood,'#5b4435',4,3);
 path(sealed,'M-131 -93L0 12L131 -93M-131 93L-21 -5M131 93L21 -5',wood,2.7);
 oval(sealed,0,2,22,22,ember,2.9,'#863931');oval(sealed,0,2,15,15,ember,2.3);
 path(sealed,'M-7 2H7M0 -6V10',ember,2.2);
 const t=c.T(168,'隐秘'),u=c.T(168,'不要'),a=c.T(169,'宁可'),b=c.T(169,'有学问');
 p.p(.19,'carry','look',.64,{head:21});
 p.w(t-.44,448,2.5);p.p(t-.32,'carry','look',.71,{head:-5,aw:0});
 p.p(u-.77,'reach','look',.58,{lean:21,a2:-11,e2:55});
 c.touch(p,1,u-.55,u+.56,()=>[555,248]);
 p.p(u+.28,'carry','neutral',.72,{head:8});p.p(a-.73,'carry','content',.92,{head:23});
 p.yes(a+.64);c.move(sealed,b-1.28,.79,{opacity:.28});
 c.note(724,110,'有学问的无知',b-.72,honey,30);
});
together(168,'加尔文  ·  大意','在神没有启示的地方，宁可承认自己不知道。');

// 三句话。先回到提问，再让观众从树上一路看到掌心，最后留下五组对照。
words(170,172,'portrait',[170,'label','第六章  ·  前十二句'],[[170,'三句话'],'term','第一句'],[171,'quote','我这一次偷窃，'],[[171,'到底'],'line','我到底爱你什么？'],[172,'quote','恶是好东西的缺失和扭曲。']);
scene(173,174,'pears',c=>{
 c.floor(130,881);
 const p=youth(c,312,{pose:'stand',face:'look',extra:{head:-19}});
 const a=c.T(173,'梨'),b=c.T(174,'偷窃'),u=c.T(174,'虚假');
 const tree=branch(c,575,215,.01,1.04);
 c.sun(575,198,131,a-.58);p.w(.44,510,2.73);p.p(.38,{head:-12},'look');
 p.p(b-1.35,'reachUp','look',.85,{lean:9,head:-12});
 c.touch(p,1,b-1.1,b+.45,()=>[575,231],.32);
 c.off(tree.pear,b-.07,.13);palm(c,p,b-.16);
 p.p(b+.17,'carry','neutral',.93,{head:17});p.w(b+1.39,374,1.77,{amp:.4});
 p.p(u-1.4,'give','worry',.62,{head:15});p.p(u+.1,'relax','sad',.72,{head:24});
});
together(173,'第二句','偷来的梨有它的美，','偷窃本身却没有一点美。');
words(175,177,'melencolia',[175,'label','第三句  ·  五种罪各在模仿什么？'],
 [[175,'骄傲'],'quote','　　骄傲　模仿　伟大'],
 [[176,'贪图'],'quote','贪图名位　模仿　尊荣'],
 [[176,'暴虐'],'quote','　　暴虐　模仿　可畏'],
 [[177,'巧言'],'quote','巧言令色　模仿　慈爱'],
 [[177,'好奇'],'quote','　好奇心　模仿　全知']);
question(178,179,'prayer',[[178,'问题'],'在这五种罪里，哪一种在我身上最常见？'],[[179,'它在',-.58],'它在模仿神的什么？']);
words(180,181,'study',[180,'label','下一次  ·  卷二第六章'],[[180,'第十三'],'term','第十三至第二十四句'],[[181,'愚蠢'],'quote','愚蠢　懒惰　奢侈'],[[181,'挥霍'],'quote','挥霍　吝啬　嫉妒'],[[181,'愤怒'],'quote','愤怒　恐惧　悲伤']);
scene(182,183,'study',c=>{
 c.floor(126,868);
 const p=reader(c,360,{beard:false});
 p.p(.15,'give','look');p.p(c.T(182,'名字')-.41,'carry','neutral',.63,{head:19});
 const t=c.T(182,'模仿'),u=c.T(183);
 c.on(fruit(c.back,656,266,2.76,9),t-1.73,.82);
 p.p(t-.68,'give','look',.66,{head:2});p.p(u-.54,'carry','smile',.48);
 p.say(u+.09,.87);p.yes(u+.98);
});
