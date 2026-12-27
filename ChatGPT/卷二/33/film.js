// 卷二第二章下。水从潮汐、风浪和雾中一路回到井边。诗篇、原文与讲述分层呈现。
const sourceLines=window.bookText;
const pearl='#f6edd9',teal='#a4cfd0',tide='#74a7bc',ochre='#d59d61',ash='#a6a4ac',berry='#de907b';
const {homeG,pigG,troughG,lampG}=FIG22H;
const {coinG,purseG}=FIG17H;
const box=(g,x,y,w,h,r=5,s=wood,f='#272531',sw=2)=>mk('rect',{x,y,width:w,height:h,rx:r,fill:f,stroke:s,'stroke-width':sw},g);
const draw=(c,g,d,s,t,dur,w=2.8)=>{
 const n=path(g,d,s,w),len=Math.max(1,n.getTotalLength());
 n.setAttribute('stroke-dasharray',len+' '+len);n.setAttribute('stroke-dashoffset',len);
 c.move(n,t,dur,{attr:{'stroke-dashoffset':0}});return n;
};
function waves(c,y,t,amt=9){
 const band=group(c.back);
 for(let i=0;i<3;i++){
  const g=group(band,0,y+i*20);
  let d='M102 0'; for(let j=0;j<8;j++)d+=' q25 -18 50 0 t50 0';
  path(g,d,i===1?teal:tide,2.8-i*.44);
  c.move(g,t+i*.13,1.92+i*.27,{x:15-i*9,y:y+i*20-amt,repeat:Math.ceil(c.end/1.8),yoyo:true});
 }
 return c.on(band,t,.68,.72);
}
function smallBook(g,x=0,y=0,k=1){
 const n=group(g,x,y,0,k);
 path(n,'M-55 -23 Q-22 -31 0 -11 Q22 -31 55 -23 L55 24 Q28 17 0 35 Q-28 17 -55 24 Z',GOLD,2.6,'#45352d');
 path(n,'M0 -11V35 M-48 -12 Q-22 -16 -8 -5 M-48 -2 Q-22 -6 -8 5 M8 -5 Q22 -16 48 -12 M8 5 Q22 -6 48 -2',pearl,1.8);
 return n;
}
function reader(c,x,h,face=1){
 const p=c.actor(x,h,{pose:'carry',face:'look',f:face,extra:{head:24,a1:34,e1:81}});
 const page=smallBook(p.root,0,0,.71);
 p.hold(page,1,5,-10);
 return p;
}
function roof(c,x,t,k=1.45){
 const house=c.on(homeG(c.back,x,Y,k),t,.62);house.lit(c.tl,t+.42);return house;
}
function coin(c,g,x,y,r,t){
 const n=group(g,x,y);oval(n,0,0,r,r,GOLD,2,'#825932');oval(n,0,0,r*.7,r*.7,GOLD,1);
 return c.on(n,t,.3);
}
function bough(c,x,t,h=280){
 const tree=treeG(c.back,x,Y,h);c.on(tree.g,t,.92);
 return tree;
}
function beam(c,g,x,y,t){
 const ray=group(g,x,y);
 for(let i=0;i<4;i++)draw(c,ray,'M-22 '+(i*15)+'L'+(-320+i*29)+' '+(i*32+46),GOLD,t+i*.12,1.21,1.7);
 return ray;
}
// 纸页只呈现当前读到的句子。显示时刻由原录音逐字表控制。
function pageOf(a,b,art='study'){
 const line=sourceLines.slice(a,b+1).join('');
 book(a,b,art,'卷二 · 第二章',line);
}
function key(a,b,art,label,first,second,mark=b){
 words(a,b,art,[a,'label',label],[a,'line',first],[mark,'answer',second]);
}
function paths(c,x,y,t,col=GOLD){
 for(let i=0;i<6;i++){
  const p=oval(c.back,x+53*i,y+i%2*18,12,5,col,1.2,col);
  c.on(p,t+i*.36,.55,.7);
 }
}

scene(0,1,'study',c=>{
 const p=reader(c,347,266);c.floor(165,842);c.sun(672,230,138,.4);
 p.p(.25,'carry','smile',.65,{head:0});p.say(.52,2.1);
 const g=group(c.svg,682,263);smallBook(g,0,0,1.8);c.on(g,c.T(1),.71);
 p.p(c.T(1),'point','look',.8);p.yes(c.T(1)+1.28);
 c.note(686,162,'前 十 句',c.T(1)+.45,pearl,25);
});
// 特别设计。三个透明雾带从两端掠过，让“爱”和“情欲”渐渐难分。
scene(2,3,'rain',c=>{
 const p=c.actor(483,237,{face:'smile'});c.floor();
 const t=c.T(3,'雾');c.pulse(p,c.T(2,'欢喜'),16);
 p.p(c.T(2,'爱与被爱'),'open','happy',.78);
 c.note(243,221,'爱',c.T(2,'爱与被爱'),GOLD,48);
 c.note(765,221,'情欲',c.T(3,'情欲'),berry,45);
 for(let i=0;i<6;i++){
  const mist=oval(c.svg,0,0,220+(i%3)*45,33,'none',0,'#bcbcc5');
  c.follow(mist,u=>[500+(i%2?1:-1)*(580-490*ease((u-t-i*.12)/2.3))+i*19-40,189+i*22+6*Math.sin(u),i%2?4:-4]);
  c.on(mist,t+.07*i,1.67,.23);c.off(mist,c.end-1.43+.045*i,1.04);
 }
 p.p(t+.4,'shrug','worry',1);p.p(c.T(3,'分不清'),'think','frown',.86);
});
scene(4,5,'snowstorm',c=>{
 const p=c.actor(485,272,{face:'look'});c.floor();
 const load=group(c.back,482,83);
 for(let j=0;j<3;j++)path(load,'M-137 '+(j*20)+'Q0 '+(j*20+42)+' 137 '+j*20,berry,3-j*.35);
 c.on(load,.3);c.move(load,.4,2,{y:153});p.p(.66,'bow','worry',1.2);
 p.p(c.T(5),'think','sad');c.off(load,c.T(5,'忍耐'),.73);c.sun(718,146,109,c.T(5,'忍耐'));
});
scene(6,6,'wave',c=>{
 waves(c,305,.36); const p=c.actor(256,222,{pose:'think'});p.p(c.T(6,'结婚'),'open','look');
 for(let j=0;j<6;j++){const b=box(c.svg,563+50*j,387-25*j,50,30,3,wood,'#594336');c.on(b,c.T(6,'潮水')+.14*j);}
 p.p(c.T(6,'堤岸'),'point','smile');
});
words(7,10,'bible',[7,'label','卷二第二章  ·  后十一句'],[8,'line','一直在说话，为什么听不见？'],[9,'line','快乐中，为什么有苦味？'],[10,'key','我在哪里？']);
words(11,11,'study',[11,'label','忏悔录  ·  卷二'],[11,'main','第二章  ·  下'],[11,'note','第十一至第二十一句']);
pageOf(12,13,'dawn');pageOf(14,15,'letter');pageOf(16,17,'paulprison');pageOf(18,18,'abbey');
pageOf(19,20,'wave');pageOf(21,22,'rainy');pageOf(23,25,'sunbeams');pageOf(26,26,'wanderer');
pageOf(27,28,'tavern');pageOf(29,30,'g_school');
scene(31,33,'study',c=>{
 const p=reader(c,290,265);p.p(.25,'carry','look',.7,{head:14});c.floor(121,880);
 const t=c.T(32,'远离');paths(c,491,368,t);
 p.p(t,'point','worry',.7);c.note(710,311,'远离',t+.32,pearl);
 c.sun(741,124,104,c.T(32,'全能'));
 p.p(c.T(32,'左右'),'reachUp','look');p.p(c.T(33),'think','worry',.65);
 beam(c,c.back,735,111,c.T(33,'云际'));p.p(c.T(33,'大声'),'up','look',.8);
});
key(34,34,'sunbeams','前半句  ·  安慰','人可以离开神，','可是离不开神。',[34,'可是']);
verse(35,36,'starry','诗篇 139:7–8','我往哪里去躲避你的灵？','我往哪里逃、躲避你的面？','我若升到天上，你在那里；','我若在阴间下榻，你也在那里。');
// 特别设计。以行程的反方向展开卷起的海图，航线在风浪中折回岸边。
scene(37,39,'port',c=>{
 const boat=group(c.svg),t=c.T(38,'反方向'),storm=c.T(39,'大风浪'),back=c.T(39,'岸上');
 waves(c,333,.2,14);path(boat,'M-73 0H73L44 31H-36Z',wood,3,'#61442e');path(boat,'M-7 0V-103L51 -20H-7',pearl,3,'#84745e');
 const p=c.actor(406,171,{pose:'think',face:'worry',f:-1});
 c.note(830,187,'尼尼微',c.T(37,'尼尼微'),GOLD);c.note(175,187,'他施',c.T(37,'他施'),teal);
 draw(c,c.back,'M505 213Q658 145 773 213L754 193',GOLD,.45,2.2);
 p.p(c.T(37,'逃往'),'point','sad');p.w(c.T(37,'逃往')+.65,263,2.42);
 const board=c.T(38,'上了船');p.p(board,'sitFloor','worry');c.off(p.root,board+.45,.55);
 c.follow(boat,u=>[258-123*ease((u-t)/3),322+9*Math.sin(2.3*u),Math.sin(u*2.3)*(u<storm?4:19)]);
 c.on(boat,.33);c.off(boat,c.T(39,'鱼'),.58);
 const fish=group(c.svg);path(fish,'M-100 1Q-39 -55 50 -13L95 -38V37L50 13Q-40 55 -100 1Z',teal,3,'#23404c');dot(fish,-67,-7,4,pearl);
 c.follow(fish,u=>[288+460*ease((u-storm)/(back-storm)),375-54*Math.sin(3.14*ease((u-storm)/(back-storm))),180]);
 c.on(fish,storm,.5);c.off(fish,back,.52);
 c.actor(822,157,{pose:'kneelPray',face:'sad',appear:Math.max(.1,back-.42)});
});
bg(39,'sea');
question(40,40,'bible',[40,'神一直在大声说话，'],[[40,'为什么'],'我为什么不听？']);
scene(41,41,'letter',c=>{
 c.floor();const p=reader(c,380,267);c.sun(732,113,84,.4);beam(c,c.back,721,113,.93);
 p.p(c.T(41,'圣经'),'pointUp','look');c.note(707,308,'哥林多前书',c.T(41,'保罗'),GOLD,33);p.p(c.T(41,'第七章'),'carry','content',.61,{head:19});
});
verse(42,42,'paulprison','哥林多前书 7:28  节选','然而这等人肉身必受苦难，','我却愿意你们免这苦难。');
verse(43,43,'bible','哥林多前书 7:1  节选','我说男不近女倒好。');
paired(44,45,'letter','哥林多前书 7:32–33  节选',[44,'没有娶妻的','为主的事挂虑',[44,'为主']],[45,'娶了妻的','为世上的事挂虑',[45,'为世上']]);
// 一封信、一盏灯。镜头由书房转向受信人，手里的纸没有消失。
scene(46,48,'letter',c=>{
 const p=c.actor(298,252,{pose:'carry',face:'look',extra:{head:17}});
 const letter=group(p.root);
 box(letter,-24,-55,52,63,2,pearl,'#705244');for(let j=0;j<4;j++)path(letter,'M-15 '+(-42+j*10)+'h'+(j==3?17:34),pearl,1.5);
 p.hold(letter,1,4,-9,-7);
 c.floor(105,861);const home=roof(c,711,.4,1.95);
 p.p(c.T(46,'写信'),'give','smile',.77);p.w(c.T(46,'背景'),453,1.66);
 const t=c.T(47,'艰难');c.note(697,123,'现今的艰难',t,pearl,30);
 p.p(t,'carry','worry',.74,{head:12});p.p(c.T(48,'逼迫'),'bow','sad');c.move(home,t,2,{opacity:.49});
});
bg(48,'monk');
verse(49,49,'bible','哥林多前书 7:28  节选','你若娶妻，并不是犯罪。');
verse(50,50,'annunc','哥林多前书 7:7  节选','只是各人领受神的恩赐，','一个是这样，一个是那样。');
scene(51,52,'abbey',c=>{
 c.floor();const p=reader(c,483,262);const t=c.T(51,'独身');
 p.p(.26,'think','look');p.p(t,'carry','smile',.9,{head:17});c.sun(613,141,126,t);
 c.note(706,197,'恩赐',t+.32,GOLD,33);
 p.p(c.T(52,'专心'),'kneelPray','content',1.05);p.yes(c.T(52,'侍奉'),1,6);
});
// 海图上四十枚小刻度沿着路程排开。
scene(53,54,'geographer',c=>{
 const g=group(c.back);const p=reader(c,188,201);
 c.floor(100,905);p.p(c.T(53,'恩赐'),'open','smile');
 path(g,'M345 331Q410 260 450 281L506 235L573 243L623 180L670 206L749 186L824 143L871 195L789 227L751 293L650 333L567 316L538 380',teal,2);
 const t=c.T(54,'慕拉第');c.note(504,94,'慕拉第',t,GOLD,31);
 const u=c.T(54,'山东');draw(c,g,'M348 234Q507 94 692 264',GOLD,u-.53,1.6,3);
 c.spark(692,264,u+1.04);c.note(745,303,'山东',u+.97,pearl,25);
 for(let j=0;j<40;j++)c.on(path(g,'M'+(335+12*j)+' 382v-'+(j%10===0?26:11),GOLD,2),u+.42+.063*j,.26);
 p.p(u,'point','look');p.p(c.T(54,'终身'),'pray','content');
});
pageOf(55,56,'abbey');
verse(57,58,'bible','马太福音 19:12  节选','并有为天国的缘故自阉的。','这话谁能领受，就可以领受。');
key(59,59,'sermon','这里的意思','为神的国，','甘心选择独身。',[59,'为了神']);
scene(60,61,'sermon',c=>{
 c.floor(104,896);const a=c.actor(324,262,{beard:true}),b=c.actor(694,224,{f:-1,face:'look'});
 a.p(.32,'open','smile');a.say(c.T(60,'话'),2.55);b.p(c.T(60,'领受'),'think','look');
 b.yes(c.T(61),1);a.p(c.T(61),'give','smile',.78);b.p(c.T(61,'应该'),'pray','content',.9);
});together(60,'马太福音 19:12  节选','这话谁能领受，就可以领受。');
words(62,62,'luther_monk',[62,'label','再读这句话'],[62,'main','从改革宗来看']);
scene(63,64,'abbey',c=>{
 c.floor();const p=c.actor(392,258,{face:'look',beard:true}),q=c.actor(746,227,{f:-1});
 c.note(314,89,'独身',.45,teal); c.note(751,89,'婚姻',c.T(63,'婚姻'),GOLD);
 p.p(c.T(63,'看重'),'pointUp','look');q.p(c.T(63,'更属灵'),'bow','worry');p.p(c.T(64),'cross','frown');q.p(c.T(64,'结婚'),'think','sad');
});
// 两盘从不等高回到平衡，金线始终垂直。
scene(65,66,'calvin',c=>{
 const left=303,right=697,bar=group(c.svg);path(c.back,'M427 419 L500 202 L573 419 Z',wood,3,'#352a24');
 path(bar,'M-197 0H197',GOLD,6);dot(bar,0,0,9,pearl);
 const a=t=>.32*(1-ease((t-c.T(65,'恩赐')+.28)/1.9));
 c.follow(bar,t=>[500,204,a(t)*180/Math.PI]);
 for(const [k,s] of [[-1,'独身'],[1,'婚姻']]){
  const g=group(c.svg);path(g,'M-99 108L0 0L99 108Q0 148 -99 108Z',GOLD,2.4);
  text(g,0,95,s,{c:pearl,s:33,wt:400});
  c.follow(g,t=>[500+k*197*Math.cos(a(t)),204+k*197*Math.sin(a(t))]);
 }
 c.note(500,71,'各人领受的恩赐',c.T(65,'回到'),pearl,29);c.spark(500,204,c.T(65,'高低'));
 const p=c.actor(116,213,{pose:'think',face:'look'});p.p(c.T(66),'open','content');p.yes(c.T(66)+1);
});
verse(67,67,'bible','希伯来书 13:4  节选','婚姻，人人都当尊重，','床也不可污秽。');
paired(68,69,'luther','宗教改革时期',[68,'一五二五年','路德与凯瑟琳',[68,'凯瑟琳']],[69,'一五四零年','加尔文与伊德莱特',[69,'伊德莱特']]);bg(69,'calvin');
scene(70,71,'tolle',c=>{
 const p=reader(c,427,276);c.floor();p.p(.32,'think','worry');p.p(c.T(70,'就好了'),'bow','sad');
 const t=c.T(71,'神的话');c.sun(768,155,108,t);beam(c,c.back,742,150,t);
 p.p(t,'carry','look',.6,{head:-14});p.p(c.T(71,'留心听'),'pray','content',.83);p.yes(c.T(71,'听'),1);
});
function liner(c,g){
 path(g,'M-143 0H140L101 53H-108Z',pearl,2.7,'#2b3742');
 box(g,-96,-41,183,40,0,pearl,'#605957');
 for(let i=0;i<4;i++){box(g,-79+i*44,-78,20,37,2,ochre,'#985f35');box(g,-79+i*44,-83,20,9,2,ash,'#25272e');}
 for(let i=0;i<15;i++)dot(g,-95+13*i,19,2.35,GOLD);
 path(g,'M105 -99V-2 M-117 -95V-1M-117 -94Q0 -67 105 -98',pearl,1);
}
scene(72,73,'sea',c=>{
 const g=group(c.svg);liner(c,g);waves(c,378,.01);
 c.follow(g,t=>[278+190*ease(t/c.end),331+5*Math.sin(1.74*t),1.75*Math.sin(1.74*t)]);
 c.note(504,90,'一九一二年 四月十四日',.54,pearl,31);
 const t=c.T(73,'收到');for(let i=0;i<4;i++){
   let z=group(c.svg);box(z,-26,-17,52,34,2,pearl,'#51402d');path(z,'M-26 -17L0 5L26 -17',GOLD,2);
   const start=t+.45*i;c.on(z,start,.25);c.follow(z,u=>{let a=ease((u-start)/1.7);return [821-309*a,167+73*a-39*Math.sin(a*3.14),-12+a*25];});c.off(z,start+1.43,.31);
 }
 c.note(797,292,'冰山警告',c.T(73,'冰山'),berry);
});
// 收到的电报在桌边逐封堆起，警讯的短线延伸到下一个镜头的海平面。
scene(74,75,'letter',c=>{
 const p=c.actor(366,246,{pose:'think',face:'look'});c.floor();
 const desk=group(c.back);path(desk,'M449 315H800 M470 315V420 M779 315V420',wood,6);
 box(desk,488,281,135,32,4,GOLD,'#383439');
 const lever=path(c.svg,'M496 280L564 245',GOLD,6);
 const press=c.T(75,'忙着');c.move(lever,press,.18,{rotation:17,svgOrigin:'496 280',yoyo:true,repeat:13});
 const t=c.T(74,'消息');p.p(t,'reach','look');c.touch(p,1,t,t+2,()=>[492,268]);
 c.note(660,98,'被冰围住，停在海上',t,pearl,27);
 for(let j=0;j<9;j++){const strip=box(c.svg,646,298-8*j,104,6,2,pearl,'#644c36');c.on(strip,t+.34*j,.32);}
 p.p(press,'give','frown');c.touch(p,1,press,press+2.55,u=>[492,260+8*Math.sin(u*16)]);
 p.p(c.T(75,'闭嘴'),'cross','angry');p.say(c.T(75,'闭嘴'),1.42,'frown','talkf');
 c.say(357,93,236,378,147,'我正在忙着',c.T(75,'闭嘴'),berry);
});
scene(76,77,'snowstorm',c=>{
 const g=group(c.svg);liner(c,g);waves(c,286,.02);
 c.follow(g,t=>[250+275*ease(t/3.2),241+3*Math.sin(t*2),2*Math.sin(t)]);
 path(c.back,'M654 273L687 184L732 209L787 95L821 211L877 223L891 273Z',teal,3,'#698393');
 const t=c.T(76,'冰山');
 const ice=path(c.back,'M645 279L707 433L784 404L848 455L936 277Z',tide,2,'#203d4a');
 c.on(ice,t,.97,.84);c.spark(653,260,t,.018*1000,pearl);
 c.note(394,83,'警告一直在响',c.T(77,'警告'),pearl,30);
});
pageOf(78,79,'wave');
scene(80,80,'breakfast',c=>{
 const g=group(c.svg,512,281);
 path(g,'M-142 -29Q-134 105 -83 108H84Q133 100 142 -29Z',teal,4,'#32424a');
 oval(g,0,-29,142,25,pearl,3,'#547881');
 for(let i=0;i<18;i++){
  const b=oval(g,-109+(i*59)%216,-27,3+i%6,4+i%6,teal,1.6);
  c.move(b,i*.1,.79+i%3*.27,{y:-88-6*(i%5),opacity:0,repeat:5});
 }
 const p=c.actor(210,213,{pose:'think',face:'look'});p.p(c.T(80,'开水'),'point','worry');
});
key(81,82,'moses','界限与审判','人可以越过神的界限，','却不能越过神的审判。',[82,'却不能']);
// 影子是脚下细线绘成的奔跑姿态，借实时的关节坐标投出。
scene(83,84,'wanderer',c=>{
 const p=c.actor(265,215,{pose:'stand',face:'look'});c.floor();const t=c.T(84,'跑');
 const shadow=path(c.back,'M0 0',ash,9);c.on(shadow,c.T(83,'追上'),.64,.58);
 c.follow(shadow,()=>{
   const geo=p.geom(p.st),proj=q=>{const [x,y]=p.at(q,p.st);return [x-(420-y)*1.04,420+(420-y)*.22].join(' ')};
   const line='M'+proj(geo.head)+' L'+proj(geo.sh)+' L'+proj(geo.hip);
   shadow.setAttribute('d',line+geo.legs.map(l=>' M'+proj(geo.hip)+' L'+proj(l.knee)+' L'+proj(l.ank)).join('')+geo.arms.map(l=>' M'+proj(geo.sh)+' L'+proj(l.el)+' L'+proj(l.wr)).join(''));
   return [0,0];
 });
 p.p(.7,'think','worry');p.w(c.T(83,'追上'),398,1.6);p.w(t,824,2.43);p.p(c.T(84,'哪一个'),'bow','tired',.9);
});together(83,'民数记 32:23  节选','要知道你们的罪必追上你们。');
scene(85,86,'sermon',c=>{
 c.floor();const p=c.actor(344,250,{pose:'think',face:'look'});const q=c.actor(757,270,{beard:true,f:-1});
 c.note(340,104,'亚干',c.T(85,'亚干'));p.p(c.T(86),'stand','look');q.p(c.T(86,'吩咐'),'pointUp','frown');
 q.say(c.T(86,'财物'),2.5,'frown','talkf');p.p(c.T(86,'不可以'),'bow','worry',.65);
});
// 帐篷仍在原处，只把观众的视线移到地板下。
scene(87,88,'money',c=>{
 const tent=group(c.back);path(tent,'M510 365L700 102L897 365Z',wood,3,'#493831');path(tent,'M621 365L700 199L782 365Z',pearl,2,ink);
 const p=c.actor(247,236,{face:'look'});p.p(.51,'reach','worry');
 const t=c.T(87,'衣服'),u=c.T(87,'埋在');const loot=group(c.svg);
 const coat=path(loot,'M-71 0L-48 -20Q-31 -8 -19 -20L4 0L-7 14L-19 6V43H-54V5L-65 13Z',teal,2,'#394c54');
 c.on(coat,t);for(let j=0;j<5;j++)coin(c,loot,6+j*10,29-j*3,9,c.T(87,'银子')+.07*j);
 c.on(box(loot,2,-19,65,19,3,GOLD,'#a97531'),c.T(87,'金子'));
 c.follow(loot,v=>{const a=ease((v-u)/1.29);return [343+336*a,294+109*a-72*Math.sin(Math.PI*a),-13*a];});
 p.w(t+.32,501,Math.max(.8,u-t-.29));p.p(u,'squat','worry',.92);
 const soil=box(c.svg,488,365,438,108,5,wood,'#3d312b');c.on(soil,.1);
 c.move(soil,c.T(88,'没有人知道'),1.1,{opacity:.15});
 draw(c,c.svg,'M473 365H929',wood,u,.75);p.p(c.T(88,'大败'),'kneel','sad',1.1);
});
scene(89,89,'athens',c=>{
 const last=c.T(89,'他'),p=c.actor(726,209,{pose:'think',face:'worry'});c.floor();
 for(let i=0;i<4;i++){const q=c.actor(165+i*111,195+i%2*18,{pose:'stand',face:'look'});q.p(.42+i*.54,'open','look');c.off(q.root,.91+i*.56,.56);}
 c.sun(734,251,176,last-.82);p.p(last-.67,'bow','sad');
});
words(90,91,'rainy',[90,'label','甘肃  ·  白银'],[91,'line','一桩连环命案'],[[91,'二十八年'],'key','二十八年']);
// 两列证据的横纹随着比对对齐。
scene(92,93,'letter',c=>{
 const p=c.actor(185,232,{face:'look'});c.floor();
 const g=group(c.back,577,232);box(g,-208,-132,410,270,10,ash,'#18232c');
 for(let k=0;k<2;k++){
   const col=group(g,-100+192*k,k?31:0);
   for(let j=0;j<15;j++){
     const x=(j*23)%26;
     box(col,-76+x,-96+14*j,126-x,1+j%3,.2,'none',j%4===0?GOLD:teal,0);
   }
   if(k)c.move(col,c.T(92,'对比')-.22,.88,{y:0});
 }
 p.p(.37,'think','look');p.p(c.T(92,'对比'),'point','smile');
 draw(c,g,'M-186 -94H166 M-186 74H166',GOLD,c.T(92,'抓到'),.9,1.5);
 c.note(580,411,'比对',c.T(92,'对比'));p.p(c.T(93),'bow','content');
});
verse(94,94,'bible','希伯来书 4:13  节选','原来万物在那与我们有关系的主面前，','都是赤露敞开的。');
pageOf(95,96,'prayer');
words(97,98,'lightworld',[97,'label','这一句的两个词'],[[97,'慈爱'],'big','慈爱而严峻'],[98,'short','慈爱和严厉，是一回事。']);
scene(99,100,'breakfast',c=>{
 const p=c.actor(231,251,{pose:'think',face:'look'});c.floor();const t=c.T(99,'辛酸');
 const cup=group(c.back,600,276);path(cup,'M-115 -53Q-106 68 0 70Q108 68 115 -53Z',pearl,3,'#533f30');
 path(cup,'M109 -31C191 -68 188 42 79 23',pearl,4);oval(cup,0,-53,115,18,pearl,3,'#ae8449');
 const drop=path(c.svg,'M600 74 Q569 118 600 121 Q631 118 600 74Z',teal,2,'#89bcce');c.on(drop,t-.92);
 c.move(drop,t-.43,.52,{y:124},'power2.in');c.off(drop,t+.04,.21);
 for(let j=0;j<3;j++){const ring=oval(c.svg,600,223,12,2,pearl,1.8);c.on(ring,t+.13*j,.05);c.move(ring,t+.13*j,.89,{attr:{rx:106,ry:16},opacity:0});}
 p.p(c.T(99,'快乐'),'reach','smile');p.p(t,'think','worry');p.p(c.T(100,'厌恶'),'bow','sad');
 for(const [j,k] of ['空虚','厌恶','失望'].entries())c.note(414+j*176,408,k,c.T(100,k),berry,30);
});
key(101,102,'sunbeams','为什么？','让罪变苦，','是为了让人回头。',[102,'回头']);
// 墙沿寻找的方向长出，转身后旁边空白处的家才亮起。
scene(103,105,'avenue',c=>{
 const p=c.actor(348,235,{face:'look'});c.floor();
 const t=c.T(103,'荆棘'),u=c.T(103,'筑墙');
 draw(c,c.back,'M805 419q-80 -84 20 -138t23 -158',leaf,t,2.1,4);
 for(let i=0;i<7;i++){const y=393-i*36;draw(c,c.back,'M807 '+y+'l-32 -20l23 -2',leaf,t+.26*i,.56,2);}
 for(let i=0;i<7;i++)c.on(box(c.back,698-(i%2)*12,383-38*i,141,36,3,wood,'#544536'),u+.12*i,.32);
 p.w(.46,510,3);p.p(u,'think','worry');p.w(c.T(104),626,1.6);p.p(c.T(104,'追不上'),'reach','sad');
 const home=c.T(105,'回归');p.p(home-.57,'relax','look',.55,{f:-1});p.w(home+.4,369,2.82);
 roof(c,188,home,1.36);c.sun(187,320,131,home+.56);p.p(c.end-1.58,'pray','content');
});together(103,'何西阿书 2:6–7  节选','她必寻找他们，却寻不见。');
scene(106,108,'prodigal',c=>{
 const p=c.actor(312,255,{pose:'carry',face:'worry'});c.floor();
 for(let j=0;j<4;j++){
  const t=.32+j*.42,g=coin(c,c.svg,375,296,10,t);
  c.move(g,t+.16,.71,{y:401,x:417+j*31,rotation:52},'power2.in');c.off(g,t+.8,.35);
 }
 p.p(c.T(106,'花光'),'open','sad');p.p(c.T(106,'饥荒'),'kneel','tired',1);
 c.on(troughG(c.back,580,Y,150),c.T(107),.56);c.on(pigG(c.back,787,Y,1.62,-1),c.T(107,'猪'));
 p.p(c.T(107,'豆荚'),'kneel1','worry',.64,{a1:73,e1:17});p.p(c.T(108),'kneelUp','look');
 c.sun(158,144,125,c.T(108,'醒悟'));p.p(c.T(108,'开始')-.48,'stand','content',.77,{f:-1});
});bg(107,'gleaners');
words(109,110,'doctor',[109,'label','医学中的例子'],[110,'line','保罗·布兰德'],[[110,'印度'],'note','在印度为麻风病人做手术']);
scene(111,111,'hands',c=>{
 const p=c.actor(418,271,{pose:'think',face:'look'});c.floor();
 p.p(.88,'give','worry');const signal=c.follow(group(c.svg),()=>wrist(p));
 for(let i=0;i<3;i++){const ring=oval(signal,0,0,18+i*13,18+i*13,berry,2);
 c.on(ring,1+i*.26,.53,.8);c.off(ring,c.T(111,'失去')+i*.2,.31);}
 c.note(700,166,'痛觉',.6,pearl,29);p.p(c.T(111,'痛觉'),'bow','sad',.84);
});
// 同一只手，两声警铃。一侧有提示，另一侧只余淡淡的轮廓。
scene(112,112,'breakfast',c=>{
 const p=c.actor(315,260,{pose:'give',face:'look'});c.floor();const t=c.T(112,'烫伤');
 box(c.back,421,296,108,81,14,teal,'#474142');path(c.back,'M529 314Q576 279 561 338Q554 354 529 354',teal,3);
 for(let j=0;j<3;j++){const steam=path(c.back,'M'+(450+j*22)+' 280q13 -15 0 -25t0 -35',pearl,2);
 c.move(steam,.22*j,.85,{y:-31,opacity:0,repeat:6});}
 c.touch(p,1,.12,c.T(112,'脚'),()=>[416,307]);p.p(t+.4,'give','blank');
 for(let j=0;j<4;j++){const ring=oval(c.svg,417,307,6,6,berry,2);c.on(ring,t+.15*j,.2);c.move(ring,t+.15*j,.63,{attr:{rx:33,ry:33},opacity:0});}
 paths(c,548,401,c.T(112,'脚'),ash);c.note(717,268,'还在继续走',c.T(112,'继续'),pearl,28);
});
scene(113,114,'doctor',c=>{
 const p=reader(c,298,239);c.floor();const g=c.on(group(c.svg,655,225),c.T(113,'书'),.61);
 box(g,-134,-156,268,312,7,wood,'#284442');box(g,-122,-144,244,288,4,GOLD,'none',1);
 text(g,0,-27,'疼痛',{s:54,c:GOLD,wt:600});text(g,0,40,'无人想要的礼物',{s:25,c:pearl});
 p.p(.93,'give','look');p.p(c.T(114),'pray','content',.8);p.yes(c.T(114,'保护'));
});
words(115,117,'abbey',[115,'label','威斯敏斯特信条  ·  第五章第五条  ·  大意'],[116,'short','神有时任凭自己的儿女落在试探里，'],[117,'short','叫他们看见自己心里的诡诈，'],[[117,'谦卑'],'answer','好让他们谦卑。']);
question(118,118,'dawn',[118,'哪里有不带辛酸的快乐？']);
scene(119,120,'pitcher',c=>{
 const p=c.actor(330,241,{hair:true,pose:'relax'});const q=c.actor(774,256,{f:-1,beard:true,pose:'think'});c.floor();
 const well=group(c.back,510,314);box(well,-94,0,188,104,14,wood,'#494138');oval(well,0,1,94,17,wood,3,'#1d3038');
 path(well,'M-82 -9V-148H82V-9 M0 -149V-36',wood,4);
 const jug=group(p.root);path(jug,'M-10 0h20v13q26 31 8 48h-36q-18 -17 8 -48Z',teal,3,'#356071');p.hold(jug,1,0,-4);
 p.p(c.T(119,'打水'),'give','look');q.p(c.T(120),'open','smile');q.say(c.T(120,'凡'),3.6);
 p.p(c.T(120,'还要'),'carry','worry');q.p(c.T(120,'所赐'),'pointUp','content');p.yes(c.T(120,'永远'),1);
});together(119,'约翰福音 4:13–14  节选','凡喝这水的，还要再渴。');
scene(121,122,'milkmaid',c=>{
 const p=c.actor(212,239,{hair:true,pose:'think',face:'sad'});c.floor(125,896);
 const t=c.T(121,'五个');for(let i=0;i<5;i++){
  const g=group(c.svg,420+i*100,230);path(g,'M-29 0H29L20 74H-20Z',pearl,2.3);
  const water=path(g,'M-20 12H20L15 67H-15Z',teal,1,'#5687a0');
  c.on(g,t+i*.25);c.move(water,c.T(122)+i*.37,.84,{scaleY:0,svgOrigin:'0 66'});
 }
 p.p(c.T(121,'现在'),'bow','sad');p.p(c.T(122,'喝'),'reach','look');p.p(c.T(122,'渴'),'think','worry');
});
verse(123,123,'sunrise','诗篇 16:11  节选','在你面前有满足的喜乐；','在你右手中有永远的福乐。');
pageOf(124,126,'sunbeams');
words(127,127,'prayer',[127,'line','除非在你身上'],[[127,'两遍'],'answer','除非在你身上']);
words(128,128,'bible',[128,'label','第一处  ·  诗篇第九十四篇'],[128,'quote','你以痛苦渗入命令之中。']);
scene(129,130,'letter',c=>{
 const a=smallBook(c.back,287,231,2.17),b=smallBook(c.back,702,231,2.17);c.on(a,.3);c.on(b,c.T(129,'和合本'));
 c.note(289,372,'拉丁文译本',c.T(129,'拉丁文'),teal);c.note(691,372,'和合本',c.T(129,'和合本'),GOLD);
 c.note(699,102,'希伯来文原文',c.T(130,'希伯来文'),pearl,25);
 draw(c,c.back,'M701 121V164L691 153',GOLD,c.T(130,'原文'),.84);
});
scene(131,131,'prodigal',c=>{
 c.floor();const p=c.actor(382,263,{beard:true});const k=c.child(570,162,{face:'worry',f:-1});
 p.p(.52,'pointUp','look');k.p(1,'bow','sad');p.p(c.T(131,'痛苦'),'kneel1','content',.72);
 p.p(c.T(131,'管教'),'give','smile',.58,{hy:51});k.p(c.end-1.19,'pray','content');
});
verse(132,133,'harvest','希伯来书 12:11','凡管教的事，当时不觉得快乐，反觉得愁苦；','后来却为那经练过的人结出平安的果子，','就是义。');
verse(134,135,'moses','申命记 32:39  节选','我使人死，我使人活；','我损伤，我也医治。');
verse(136,136,'shepherd','何西阿书 6:1  节选','来吧，我们归向耶和华！','他撕裂我们，也必医治；','他打伤我们，也必缠裹。');
scene(137,138,'easter',c=>{
 const p=c.actor(493,245,{pose:'kneelPray',face:'sad'});c.floor();const t=c.T(138,'旧人');
 const circle=oval(c.back,493,290,182,182,ash,3);c.on(circle,.1,.82,.8);
 c.move(circle,t,1.5,{scale:.3,opacity:0,svgOrigin:'493 290'});p.p(t+.21,'stand','look',1.16);
 c.sun(495,205,182,t+.19);p.p(c.T(138,'永远'),'up','content',.95);
});together(137,'忏悔录  ·  卷二第二章','为了不使我们离开你而死亡。');
verse(139,140,'calvin','罗马书 6:6','因为知道我们的旧人和他同钉十字架，','使罪身灭绝，叫我们不再作罪的奴仆。');
verse(141,141,'paulprison','加拉太书 2:20  节选','我已经与基督同钉十字架，','现在活着的，不再是我，乃是基督在我里面活着。');
scene(142,143,'harvest',c=>{
 c.floor(178,826);const p=c.actor(222,216,{pose:'squat',face:'look'});
 const t=c.T(142,'旧人'),u=c.T(142,'新人');
 const shell=group(c.svg,543,393);
 for(const k of [-1,1]){
  const half=path(shell,'M0 -27Q'+(55*k)+' 12 0 27Z',wood,2.8,'#634728');
  c.move(half,t,.87,{x:37*k,rotation:37*k,opacity:.39});
 }
 draw(c,c.back,'M544 399Q525 301 563 170',leaf,u-.34,1.67,5);
 for(let i=0;i<3;i++){
   const g=group(c.svg,543+i*6,313-i*62,i%2?35:-35);
   const l=path(g,'M0 0Q-60 -8 -77 -74Q-18 -67 0 0Z',leaf,2.7,'#345b4e');
   c.on(l,u+.42+i*.38,.7);c.move(l,u+.42+i*.38,.9,{x:i%2?59:0});
 }
 c.sun(553,152,123,c.T(143));p.p(c.T(143),'kneel1','look');p.p(c.T(143,'治好')-.36,'pray','smile');
});

// 卷二第二章下，末段。追问「我在哪里」，再看少年的脚步怎样从门口走到荒地。
(() => {
  const finalYouth={hair:true,c:teal},finalElder={beard:true,c:pearl};
  function satchel(c){
    const bag=group(c.svg);
    box(bag,-31,7,62,46,8,ochre,'#5e4232',2.7);
    path(bag,'M-13 8 Q-12 -14 0 -10 Q12 -14 13 8 M-31 17 Q0 28 31 17 M-13 8 V53 M13 8 V53',wood,2.5);
    box(bag,-5,19,10,8,1,GOLD,'#a57339',1.9);
    return bag;
  }
  function field(c,x,y,f=1){
    const g=group(c.back,x,y);
    for(let j=0;j<4;j++){
      const v=19*j;
      path(g,'M'+v+' 0 Q'+(v+9)+' -19 '+(v-11)+' '+(-42-j%2*12)+' M'+(v+2)+' -11 l18 -16',j%2?wood:ochre,2.2);
    }
    g.setAttribute('transform','translate('+x+' '+y+') scale('+f+' 1)');return g;
  }
  function letter(g,seal=false){
    const p=group(g);
    path(p,'M-38 -43 H38 V44 H-38 Z M-27 -29 H27 M-27 -18 H27 M-27 -7 H13 M-27 4 H19',wood,2.7,'#463833');
    if(seal){dot(p,16,22,12,'#ac5548');path(p,'M9 20 H23 M16 14 V29',vellum33,2);}
    return p;
  }
  const vellum33='#f6d798';
  words(144,145,'portrait',[144,'key','我十六岁时在哪里呢？'],[[145,'圣经'],'quote','圣经里，神问人的第一个问题……']);
  scene(146,147,'avenue',c=>{
    const {actor,T,back,tl}=c;c.floor(103,917);
    bough(c,315,.02,325);bough(c,806,.03,304);
    const a=actor(520,224,{f:-1,c:pearl}),e=actor(621,211,{dress:true,c:teal});
    const fruit=T(146,'禁果'),hide=T(146,'躲在'),call=T(147,'呼唤'),ask=T(147,'在哪里');
    a.p(.13,'carry','neutral');e.p(.21,'carry','neutral');
    const f=c.follow(dot(c.svg,0,0,11,berry),()=>wrist(a,1,0,-8));
    a.p(fruit-.92,{a1:31,e1:124,head:14},'neutral',.61);c.off(f,fruit+.09);
    a.p(fruit+.03,'tense','worry',.38);e.p(fruit+.15,'tense','worry',.4);
    a.w(hide-.1,240,1.69);e.w(hide+.05,773,1.42);
    const shrub=group(c.svg);
    for(const x of [171,238,305,686,752,819]) {
      const tree=treeG(shrub,x,Y,154+x%43);tree.g.setAttribute('opacity','.88');
    }
    a.p(hide+1.52,'squat','sad',.71);e.p(hide+1.62,'squat','worry',.68);
    c.sun(499,121,198,call-.44,1.45,.53);
    a.turn(tl,call+.17,1);e.turn(tl,call+.41,-1);
    a.p(ask-.86,{head:-27,lean:0},'look',.79);
    e.p(ask-.48,{head:-29,lean:3},'look',.65);
  });
  together(146,'创世记 3:9','耶和华神呼唤那人，对他说：“你在哪里？”');

  // 特别设计。留下的脚印依次回转，在回望时组成问号。
  scene(148,148,'wanderer',c=>{
    const {T,actor,tl,back}=c;c.floor(94,911);
    const p=actor(320,255,{face:'worry',pose:'think'});
    const see=T(148,'看清'),where=T(148,'我在哪里'),why=T(148,'怎么走');
    p.w(.42,688,3.67);p.p(see-.61,'stand','neutral',.67,{head:8});
    p.turn(tl,see+.09,-1,.71);p.p(where-.49,'think','look',.8);
    const curve=path(back,'M284 171 C288 37 516 55 484 186 C472 240 390 233 390 316',GOLD,.1);
    curve.setAttribute('opacity','0');
    const length=curve.getTotalLength();
    for(let i=0;i<13;i++){
      const a=group(back);oval(a,0,-4,5.4,11,ochre,1.6,GOLD);dot(a,0,11,4.2,ochre);
      const u=(12-i)/12,pt=curve.getPointAtLength(length*u),next=curve.getPointAtLength(Math.min(length,length*u+1));
      const rot=Math.atan2(next.y-pt.y,next.x-pt.x)*180/Math.PI+90;
      const origin=[304+29*i,407+i%2*18];c.on(a,.62+i*.28,.39);
      c.follow(a,t=>{
        const q=ease((t-see-.16-.1*i)/1.35);
        return [...mix(origin,[pt.x,pt.y],q),90+(rot-90)*q];
      });
    }
    c.on(dot(back,390,377,11,GOLD),why-.61,.51);
    p.p(why-.23,'reach','worry',.86,{a1:58});p.p(c.end-.98,'relax','sad',.78,{head:16});
  });
  words(149,150,'study',[149,'label','《论语》· 为政'],[[149,'十有五'],'line','“吾十有五而志于学。”'],[150,'answer','十六岁的奥古斯丁在哪里？']);
  pageOf(151,151,'v_youth');
  scene(152,152,'angelus',c=>{
    const {actor,T,tl}=c;
    c.floor(102,891);roof(c,697,.09,2.46);
    const p=actor(207,238,{...finalYouth,pose:'think',face:'worry'});
    const home=T(152,'神的家'),day=T(152,'住一日'),more=T(152,'千日');
    p.p(home-.68,'relax','look',.81,{head:-8});p.w(home+.38,484,3.1);
    c.sun(687,246,176,day-.68,1.37,.45);p.p(day+.53,'pray','content',1.19);
    p.yes(more-.46,1,6);
  });
  together(152,'诗篇 84:10 · 节选','在你的院宇住一日，胜似在别处住千日。');
  scene(153,155,'prodigal',c=>{
    const {actor,T,tl,back,svg}=c;c.floor(79,935);
    roof(c,167,.04,1.82);
    const p=actor(323,220,{...finalYouth,face:'look'}),bag=satchel(c);
    const mention=T(153,'浪子'),pick=T(154,'收拾'),leave=T(154,'往远方'),waste=T(155,'浪费');
    c.follow(bag,t=>[...mix([412,365],wrist(p,1),ease((t-pick)/.42)),0,.92]);
    p.p(mention-.33,'point','smile',.77,{a1:113});p.p(mention+.8,'think','neutral');
    p.p(pick-1.17,'squat','neutral',.91,{head:16,lean:32});
    c.touch(p,1,pick-.71,pick+.64,()=>[408,362],.25);
    p.p(pick+.28,'stand','smile',.84,{a1:28,e1:12,aw:.08});
    p.w(leave-.52,748,3.26);p.p(T(155)+1.13,'give','grin',.82,{a1:69,e1:13});
    for(let i=0;i<5;i++){
      const money=coin(c,svg,0,0,9,waste-.57+i*.16);
      c.follow(money,t=>{
        const u=clamp((t-waste+.53-i*.16)/.87);
        const origin=wrist(p,1,0,12);
        return [origin[0]+(-1+i*.45)*94*u,origin[1]+(404-origin[1])*u*u-44*Math.sin(u*Math.PI)];
      });
    }
  });
  bg(154,'avenue');bg(155,'tavern');
  scene(156,157,'angler',c=>{
    const {T,actor,tl,svg,back}=c;
    const p=actor(329,236,{...finalElder,face:'neutral',pose:'carry'});
    const exile=T(156,'被贬'),far=T(156,'最远'),island=T(156,'儋州'),court=T(157,'朝廷');
    c.floor(94,531);waves(c,364,.27,8);
    path(back,'M603 378 Q633 346 666 358 Q719 299 754 337 Q813 307 877 380 Z',teal,2.6,'#2c403c');
    const decree=c.follow(letter(svg,true),()=>[...wrist(p,1,0,-21),-9,.91]);
    c.on(decree,.05);p.p(.28,{head:23,a1:54,e1:66},'neutral');
    p.p(exile-.87,{head:16,a1:21,e1:56},'sad',.89);
    const name=c.note(319,106,'苏东坡',T(156,'东坡')-.55,light,32);
    draw(c,back,'M560 182 Q744 137 752 304 L742 286 M752 304 L762 283',GOLD,far-.57,1.9);
    c.note(746,272,'儋州',island-.41,pearl,33);
    p.p(far,{head:-12},'look',.78);p.p(court-.4,{lean:9,head:13},'sad');
    p.w(court+.58,455,1.51);p.p(c.end-.73,{lean:11,head:16},'sad');
  });
  // 特别设计。让少年自己的手拨开门闩，门后的道路才从这只手的方向延伸出去。
  scene(158,159,'g_leaving',c=>{
    const {T,actor,tl,svg,back}=c;
    c.floor(69,950);const door=group(back,444,Y);
    path(door,'M-128 0 V-238 Q-128 -325 -48 -325 Q26 -325 26 -238 V0',wood,5);
    const slab=group(door);
    path(slab,'M-122 -3 V-235 Q-122 -316 -48 -316 Q20 -316 20 -235 V-3Z',wood,3,'#403433');
    path(slab,'M-102 -14 V-232 M-72 -14 V-270 M-43 -14 V-270 M-13 -14 V-232',ochre,1.6);
    const p=actor(310,239,{...finalYouth,pose:'think',face:'neutral'}),bag=satchel(c);
    const alone=T(158,'自己'),pack=T(159,'收拾'),go=T(159,'离开');
    const latch=group(svg);box(latch,-24,-6,48,12,3,GOLD,'#806240',2);dot(latch,10,0,6,light);
    const release=t=>ease((t-alone+.32)/.69),open=t=>ease((t-alone-.38)/1.28);
    c.follow(latch,t=>{
      const q=open(t),width=1-.92*q;
      slab.setAttribute('transform','translate(-122 0) scale('+width+' 1) translate(122 0)');
      return [322+(112-25*release(t))*width,274,0,1-.79*q];
    });
    c.follow(bag,t=>mix([390,365],wrist(p,1,1,0),ease((t-pack-.05)/.38)));
    p.p(alone-.86,'reach','look',.69,{head:6});c.touch(p,1,alone-.58,alone+.61,t=>[433-25*release(t),274]);
    draw(c,back,'M451 421 Q523 330 702 348 T890 239',GOLD,alone+.45,2.19,2.7);
    p.p(alone+.53,'stand','neutral',.57);p.p(pack-.89,'squat','neutral',.79,{head:16,lean:36});
    c.touch(p,1,pack-.34,pack+.58,()=>[389,364]);
    p.p(pack+.32,'stand','neutral',.72,{a1:21,e1:32,aw:.15});
    p.w(go-.66,699,2.74);p.p(go+.93,{head:-9},'look');
  });
  bg(159,'avenue');
  book(160,161,'study','卷二 · 第二章',sourceLines[160]+'我对它也是唯命是从。');
  scene(162,162,'rome',c=>{
    const {actor,T,tl}=c;c.floor(135,887);
    const a=actor(271,256,{...finalElder,face:'neutral'}),p=actor(504,213,{...finalYouth,face:'worry'}),b=actor(737,247,{f:-1,c:ochre,face:'smile'});
    const rome=T(162,'罗马'),young=T(162,'年轻男子'),normal=T(162,'很正常');
    a.p(.34,'point','neutral');p.turn(tl,1.08,-1,.48);p.p(1.7,'tense','worry');
    a.say(rome-.64,1.73,'smile');a.gesture(tl,rome-.4,1.31,.36,1.12);
    p.turn(tl,young+.15,1);b.p(young-.52,'shrug','grin');b.say(young+.38,1.84,'smile');
    a.p(normal-1.62,'relax','smile');a.yes(normal-.91,2,8);b.yes(normal-.53,1,9);
    p.p(normal-.48,'relax','smile');
  });
  scene(163,164,'cicero',c=>{
    const {T,tl,actor}=c;c.floor(98,921);
    const orator=actor(356,266,{...finalElder,pose:'carry'}),boy=actor(187,198,{...finalYouth,face:'worry'}),judge=actor(791,262,{c:ochre,f:-1,pose:'sit'});
    FIG.chair(c.back,judge,791,Y,-1);FIG.desk(c.back,606,769,296,Y);
    const person=T(163,'西塞罗'),plead=T(163,'辩护'),speech=T(164,'年轻人'),play=T(164,'玩乐');
    orator.w(.58,448,1.56);orator.p(person-.12,'point','neutral');orator.say(person+.26,1.36,'neutral');
    boy.p(plead-1.29,'cross','sad');judge.p(plead-.52,{head:9,lean:13,a1:33,e1:139},'look',.63);
    orator.turn(tl,plead-.49,-1);orator.p(plead+.04,'give','look');
    orator.turn(tl,speech-.92,1);orator.p(speech-.43,'open','smile',.84,{a1:97,a2:-53});orator.say(speech+.22,1.83,'smile');
    c.note(500,78,'西塞罗为青年辩护　·　大意',speech-.94,pearl,30);
    boy.p(play-.45,'stand','neutral');judge.yes(play+.01,1,6);
  });
  words(165,165,'letter',[165,'line','社会允许的，神未必允许。'],[[165,'第二件'],'label','第二件事'],[[165,'称王道寡'],'key','称王道寡　　唯命是从']);
  scene(166,166,'vanitas',c=>{
    const {actor,T,back,svg}=c;c.floor(177,839);
    const p=actor(300,227,{...finalYouth,face:'smile'}),king=T(166,'一个王'),obey=T(166,'听命');
    p.w(.25,486,1.84);p.p(.71,'open','happy',.75);
    const throne=group(svg);const crown1=crown(throne,0,0,1.5);crown1.setAttribute('opacity','1');
    c.follow(throne,t=>[...p.headAt(p.st).map((v,i)=>v-(i===1?p.HR+63*(1-ease((t-king+.45)/.8)):0)),p.st.lean*.5]);
    c.on(throne,king-.97,.55);
    p.p(king+.02,'tense','worry',.76);p.p(obey-1.24,'bow','sad',1.16,{lean:38,hy:25,head:13});
    c.note(791,233,'听命',obey-.64,berry,33);
  });
  verse(167,168,'bible','彼得后书 2:19','他们应许人得以自由，自己却作败坏的奴仆，','因为人被谁制伏，就是作谁的奴仆。');
  verse(169,169,'hands','约翰福音 8:34 · 节选','所有犯罪的，就是罪的奴仆。');
  // 特别设计。手柄由掌心升至头顶，按键下的线仍然接在两只手腕上，主客对调。
  scene(170,172,'bedroom',c=>{
    const {actor,T,tl,back,svg}=c;
    c.floor(128,891);
    const p=actor(359,241,{...finalYouth,pose:'sit',face:'neutral'});
    FIG.chair(back,p,359,Y);
    const title=c.note(707,168,'2019 年',.15,pearl,27),diagnosis=c.note(707,231,'游戏障碍',T(170,'游戏障碍')-.61,GOLD,39);
    const first=T(171,'玩游戏'),reverse=T(171,'游戏玩人'),stop=T(171,'停不下来'),reign=T(172,'称王');
    const controller=group(svg);
    path(controller,'M-45 -19 Q-25 -29 -14 -17 H14 Q25 -29 45 -19 L56 25 Q53 47 35 31 L20 16 H-20 L-35 31 Q-53 47 -56 25Z',teal,3,'#1d303b');
    path(controller,'M-34 -2 H-14 M-24 -12 V8',light,4);dot(controller,22,4,5,berry);dot(controller,33,-5,5,GOLD);
    const left=path(svg,'M0 0',pearl,1.7),right=path(svg,'M0 0',pearl,1.7);
    c.on(left,reverse-.39);c.on(right,reverse-.39);
    c.follow(controller,t=>{
      const u=ease((t-reverse+.39)/1.53);
      const origin=wrist(p,1,-13,-6),target=mix(origin,[392+31*Math.sin(3*t),91],u);
      for(const [wire,f,n] of [[left,-1,2],[right,1,1]]) {
        const [x,y]=wrist(p,n),x0=target[0]+f*39,y0=target[1]+13;
        wire.setAttribute('d','M'+x0+' '+y0+' Q'+((x+x0)/2+f*(1-u)*18)+' '+((y+y0)/2+7)+' '+x+' '+y);
      }
      return [...target,7*Math.sin(t*4.1),.67+u*.53];
    });
    p.p(.32,{head:18,lean:12,a1:52,e1:49,a2:34,e2:62},'look',.71);
    p.gesture(tl,1.03,Math.max(1,first-.88),.11,2.31);p.p(first-.6,{head:14,lean:4},'happy');
    c.off(title,first);c.off(diagnosis,first+.33);
    p.p(reverse-.28,{head:-18,a1:122,e1:18,a2:-71,e2:-56},'wow',1.32);
    p.p(stop-.34,{lean:17,head:9,a1:94,e1:23,a2:-33,e2:-47},'worry',.73);
    p.gesture(tl,stop+.35,2.27,.31,1.15);
    c.note(753,153,'谁在听谁的命令？',reign-.41,light,31);
    p.p(reign-.37,{head:14,lean:29,a1:103,e1:19,a2:-43,e2:-35},'tired',1.18);
    p.p(c.end-1.29,{head:21,lean:37,a1:96,a2:-69},'sad',.83);
  });
  bg(171,'cafe');bg(172,'melencolia');
  verse(173,173,'paulprison','罗马书 6:12','所以，不要容罪在你们必死的身上作王，','使你们顺从身子的私欲。');
  pageOf(174,174,'study');
  scene(175,177,'g_school',c=>{
    const {actor,T,tl,back}=c;c.floor(99,919);
    const mom=actor(247,254,{dress:true,veil:true,c:pearl,face:'sad'}),dad=actor(729,268,{f:-1,...finalElder}),boy=actor(502,205,{...finalYouth,face:'worry'});
    const title=c.note(500,75,'第二章末　·　第三章初',0,vellum33,32);
    const see=T(176,'看得见'),fear=T(176,'更怕'),future=T(176,'前途'),words=T(177,'说话'),win=T(177,'出人头地');
    mom.p(.67,'think','worry');dad.p(.82,'cross','neutral');boy.p(1.43,'bow','sad',1.04);
    c.off(title,see-.4);mom.w(see-.54,343,1.21);mom.p(see+.67,'give','worry');
    dad.yes(see+.93,1,8);boy.p(see+1.13,'stand','sad',.95,{head:11});
    dad.p(fear-.85,'tense','frown');dad.say(fear-.21,1.14,'worry');
    mom.turn(tl,fear+.3,1);mom.p(fear+.69,'pray','worry');
    dad.p(future-.81,'pointUp','look');boy.p(future-.31,'think','look',.72,{head:-8});
    const scroll=c.follow(letter(c.svg),()=>[...wrist(boy,1,0,-14),-6,.79]);c.on(scroll,T(177)+.28);
    dad.p(T(177)+.15,'point','neutral',.86,{a1:68});boy.p(T(177)+.14,'carry','neutral',.91,{head:8});
    mom.p(words-.87,'stand','smile');boy.p(words-.47,'give','look',.86,{head:-5});boy.say(words+.14,1.82,'smile');
    dad.p(win-.86,'open','happy');mom.yes(win-.56,2,5);
  });
  bg(176,'monica_l');bg(177,'cicero');
  // 特别设计。天平横梁绕支点真实转动，盘子始终保持竖直；分数沉下去，心被抬到远处。
  scene(178,178,'schoolmistress',c=>{
    const {T,back,svg}=c;c.floor(94,870);
    const score=T(178,'成绩'),heart=T(178,'孩子的心'),only=T(178,'分数好');
    const center=[563,141],span=194;
    path(back,'M503 405 H623 M526 405 L563 141 L600 405',wood,5);
    const beam33=group(svg);path(beam33,'M-194 0 H194',GOLD,5);dot(beam33,0,0,10,pearl);
    const angle=t=>-16*ease((t-heart+.15)/1.48)-4*ease((t-only+.32)/.97);
    c.follow(beam33,t=>[...center,angle(t)]);
    for(const side of [-1,1]){
      const tray=group(svg);
      path(tray,'M0 0 L-77 147 H77 L0 0 M-77 147 Q0 182 77 147',wood,2.8);
      if(side===-1){
        const card=group(tray,0,115);
        box(card,-43,-30,86,60,3,teal,'#1f3541');
        c.note(0,0,'100',score-.43,pearl,33,card);c.on(card,score-.62);
      }else c.on(heartG(tray,0,114,31,{c:berry,fill:'#924d46'}),heart-.48);
      c.follow(tray,t=>[center[0]+side*span*Math.cos(angle(t)*Math.PI/180),center[1]+side*span*Math.sin(angle(t)*Math.PI/180)]);
    }
    const k=c.child(162,180,{face:'neutral',hair:true});
    k.p(score-.59,'pointUp','smile');k.p(heart-.18,'think','look',.69,{head:-21});
    k.p(only-.33,'relax','sad',.91,{head:9});
  });
  verse(179,179,'bible','马太福音 16:26 · 节选','人若赚得全世界，赔上自己的生命，','有什么益处呢？');
  question(180,180,'monica_s',[180,'奥古斯丁的父母到底在想什么？']);
  words(181,182,'study',[181,'label','第二章 · 第一句'],[182,'line','人可以离开神，却离不开神。'],[[182,'一直'],'quote','神的话一直在大声地说，'],[[182,'留心听'],'answer','只是我们没有留心听。']);
  words(183,184,'sea',[183,'label','第二章 · 第二句'],[[183,'严峻'],'line','神慈爱而严峻。'],[[183,'回头'],'quote','回头寻找不带辛酸的快乐。'],[184,'key','那样的快乐只在神身上。']);
  scene(185,185,'sunbeams',c=>{
    const {actor,T}=c;c.floor(173,827);
    const p=actor(386,257,{pose:'hugKnees',face:'sad',c:pearl});
    const healing=T(185,'治疗'),old=T(185,'旧人'),stay=T(185,'永远');
    c.note(500,67,'第二章 · 第三句',.07,pearl,28);
    c.sun(666,173,200,healing-.47,1.51,.47);
    p.p(healing-.69,'kneel1','worry',1.1,{lean:13});
    p.p(old-.71,'kneelPray','content',.94);
    p.p(stay-1.11,'stand','look',1.13,{head:-18});
    c.note(708,252,'为了治疗',healing-.53,GOLD,37);
    p.p(stay+.24,'pray','content',1.1,{head:3});
  });
  question(186,187,'philosopher',[187,'最近，我在哪一件事上'],[[187,'尝到了'],'尝到了辛酸的滋味？'],[[187,'会不会'],'那会不会是神在叫我回头？']);
  words(188,189,'g_school',[188,'label','下次读 · 第三章开头'],[[188,'父亲'],'line','奥古斯丁的父亲'],[189,'quote','“这是由于父亲的望子成龙，'],[[189,'不是因为'],'quote','不是因为家中富有。”']);
  // 收回邻人的赞许。手里的讲稿放低，目光落到地上，留到片尾的梨叶书签。
  scene(190,192,'harvest',c=>{
    const {actor,T,tl,back}=c;c.floor(84,906);
    const parent=actor(364,258,{...finalElder,face:'smile'}),neighbour=actor(160,227,{c:wood,face:'smile'}),son=reader(c,616,212,1);
    const praise=T(190,'夸'),talk=T(190,'说话'),fieldTime=T(191,'心地'),waste=T(191,'荒芜');
    parent.turn(tl,.13,-1);neighbour.p(praise-.43,'give','smile');neighbour.say(praise+.08,1.12,'smile');
    parent.yes(praise+.28);parent.turn(tl,praise+1.35,1);parent.p(talk-1.25,'point','smile',.66,{a1:66});
    son.p(talk-1.13,'carry','look',.68,{head:2});son.say(talk-.28,1.01,'neutral');
    parent.fade(tl,fieldTime-.76,0,1.14);neighbour.fade(tl,fieldTime-1.16,0,.92);
    son.p(fieldTime-.42,{head:14,a1:31,e1:42,a2:23,e2:23},'worry',.95);
    for(let i=0;i<3;i++)c.on(field(c,714+66*i,Y,i===1?-1:1),fieldTime+.18*i,.91);
    c.note(325,184,'我的心地，你的土地，',fieldTime-.53,pearl,31);
    c.note(325,239,'是否荒芜不治？',waste-.73,GOLD,36);
    son.p(waste-.37,{head:26,lean:9},'sad',1.08);
    son.p(T(192)-.27,{head:17},'neutral',1.18);
  });
  bg(191,'gleaners');
})();
