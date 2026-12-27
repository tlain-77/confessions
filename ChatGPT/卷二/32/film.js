// 卷二第二章上。纸页随实录逐字显现，人物场的每一次停步按动词定位。
// 叙述敏感或伤害性的行为时只用引文、物象和空景；神的同在只以光来表达。
const {chair,desk,pen}=FIG;
const {bedG,quiltG,winMoon}=FIG16H;
const {clockG,openBookG,coinG,scrollG,cloudG}=FIG17H;
const {seaG,bob,beamG}=FIG18H;
const {shipG,phoneH,scrollH}=FIG20H;
const {lampG,homeG,thornG,crossG}=FIG22H;
const dim='#c7bbaa', water='#9ecfe5', shade='#788fa8', amber='#eac286';
const rect=(g,x,y,w,h,r=3,c=wood,f='rgba(18,20,26,.8)',sw=2)=>mk('rect',{x,y,width:w,height:h,rx:r,fill:f,stroke:c,'stroke-width':sw},g);
function trace(c,d,t,l,col=GOLD,w=3,g=c.back){
  const line=pen(g,d,{c:col,w});AH.DRAW(c.tl,line,time(t),l);return line;
}
function read(c,x=400,h=275,f=1,s=.75){
  const p=c.actor(x,h,{pose:'carry',face:'look',f,extra:{...READ},beard:true});
  const b=bookH(p.root,s);p.hold(b,1,0,-8);c.on(b,.03,.55);
  return {p,b};
}
function lantern(c,x,y,t,s=1){
  const lamp=c.on(lampG(c.back,x,y,s),t,.6);c.on(lamp.gl,t+.25,1,.86);
  c.move(lamp.flame,t+.45,.5,{scaleY:.72,scaleX:1.06,transformOrigin:'50% 100%',yoyo:true,repeat:Math.ceil(c.end/.5)});
  return lamp;
}
function sayTo(c,p,t,d,face='smile'){
  p.say(t,d,face);p.gesture(c.tl,t,d,.5,1.07);
}
function shore(c,x0,x1,y,t=0,k=4){
  const s=seaG(c.back,x0,x1,y,3,water);c.on(s.g,t,.75);bob(c.tl,s.ws,time(t),c.end,k);return s.g;
}
function sitting(c,x,h,f=1,opts={}){
  const p=c.actor(x,h,{f,pose:'sit',...opts});chair(c.back,p,x,Y,f);return p;
}
function heart(c,x,y,t,r=21){
  const g=heartGold(c.svg,x,y,r);c.on(g,t,.6);return g;
}
function arc(c,g,t,d,from,to,peak=38,tilt=0){
  return c.follow(g,v=>{
    const u=ease((v-t)/d),a=typeof from==='function'?from():from,b=typeof to==='function'?to():to;
    const [x,y]=mix(a,b,u);return [x,y-4*peak*u*(1-u),tilt*(1-u)];
  });
}
function family(c,p,t){
  const child=baby(c.svg,{r:20,x:0,y:0,face:'worry'});
  child.show(c.tl,t,.6);child.flail(c.tl,t+.4,1.2,.38,1.4);child.face(c.tl,t+1.67,'content',.4);
  c.follow(child.outer,()=>[...wrist(p,1,-14,-13),5]);
  return child;
}

// 01  把分散的书页收回掌中。不是突然换景，手和纸页始终在同一坐标系。
scene(0,3,'study',c=>{
  const {T,end}=c;c.floor(190,886);
  const {p,b}=read(c,389,269),look=T(1,'第一章'),away=T(2,'过去'),love=T(2,'爱你'),collect=T(3,'收束');
  p.p(.42,{head:-2,a1:40,e1:67},'smile');sayTo(c,p,.68,1.14);
  p.p(look-.45,{...READ},'look',.8);
  p.p(away-.42,{lean:9,head:27},'sad',.8);c.off(b,away-.3);
  for(let j=0;j<5;j++){
    const s={u:0},f=group(c.svg);
    rect(f,-18,-23,36,46,2,amber,'#514334',1.6);
    for(let k=0;k<4;k++)path(f,'M-10 '+(k*7-13)+'h'+(k===3?12:20),dim,1.5);
    c.on(f,away+j*.1,.32);
    c.move(s,away+j*.09,2.3+j*.14,{u:1},'power2.out');
    c.move(s,collect-.35+(4-j)*.14,1.28,{u:0});
    c.follow(f,t=>{
      const a=wrist(p,1,0,-8);
      const [x,y]=mix(a,[563+65*j,145+27*(j-2)**2+6*Math.sin(t+j)],s.u);
      return [x,y-55*Math.sin(s.u*Math.PI),s.u*(j-2)*11];
    });
    c.off(f,collect+1.54,.46);
  }
  p.p(away+.81,'reach','worry',1);c.sun(725,137,166,love-.43,1.8,.45);
  p.p(love-.5,'open','look',1.04,{a2:26,e2:80});p.p(collect-.15,'carry','content',1.59,{...READ});
  c.move(b,collect+1.49,.52,{opacity:1});p.yes(end-1.39,1,4);
});
bg(2,'tolle');
words(4,6,'v_youth',[4,'label','卷二 · 第二章上'],[[4,'前十句'],'line','第一至第十句'],[[4,'十六岁'],'quote','十六岁的奥古斯丁'],[[5,'爱与被爱'],'key','爱与被爱'],[6,'note','通读']);
const paging='卷二 · 第二章';
book(7,8,'study',paging+' · 通读','这时我所喜欢的不过是爱与被爱。但我并不以精神与精神之间的联系为满足，不越出友谊的光明途径。');
book(9,10,'rain',paging+' · 通读','从我粪土般的肉欲中，从我勃发的青春中，吹起阵阵浓雾，笼罩并蒙蔽了我的心，以致分不清什么是晴朗的爱，什么是阴沉的情欲。');
book(11,11,'ninth',paging+' · 通读','两者混杂地燃烧着，把我软弱的青年时代拖到私欲的悬崖，推进罪恶的深渊。');
book(12,13,'vanitas',paging+' · 通读','你的愤怒愈来愈沉重地压在我身上，而我还不知道。死亡的铁链震得我昏昏沉沉，这便是我骄傲的惩罚。');
book(14,15,'wanderer',paging+' · 通读','我远离了你，而你却袖手旁观。我在淫乱之中勇往直前，漫溢着，四散着，沸腾着，而你却一言不发。');
book(16,18,'gleaners',paging+' · 通读','唉，我的快乐来得太晚了！你这时不声不响，而我则远远离开了你，散播着越来越多的只会带给我痛苦的种子，对我的堕落傲然自得，在困苦之中竭力挣扎。');
bg(18,'melencolia');
book(19,20,'sea',paging+' · 通读','谁能减轻我的烦恼呢？谁能把新奇事物的虚幻美丽化为有用，确定享受温柔的界限，使我青年的热潮达到婚姻的彼岸，至少为了生男育女的目的而平静下来？');
book(21,21,'angelus',paging+' · 通读','主啊，你的法律如此规定，你教死亡的人类传宗接代，你用温和的手腕来消除乐园外的荆棘。');
paired(22,25,'study','十句 · 三段',[22,'第一至第三句','爱与情欲',[22,'爱和情欲']],[23,'第四至第八句','愤怒与沉默',[23,'愤怒']],[24,'第九、第十句','婚姻的堤岸',[24,'婚姻']]);
book(26,26,'study',paging+' · 第一句','这时我所喜欢的不过是爱与被爱。');

scene(27,29,'mother',c=>{
  const {T,tl,back,svg}=c,inf=T(28,'婴儿'),held=T(28,'抱着'),old=T(29,'老人'),accompany=T(29,'有人');
  c.floor(80,950);
  const p=c.actor(315,280,{veil:true,dress:true,face:'smile',pose:'relax'});
  p.p(.66,'think','look');c.pulse(p,T(27,'人心里'),14);
  p.p(inf-.65,'give','smile',.76);family(c,p,inf);
  p.p(held-.88,'cradle','content',1.08,{lean:3,head:19});
  p.to(tl,held+.21,1.04,{a1:19,e1:88,head:25});
  p.to(tl,old+1,1.54,{a1:11,e1:79,head:18});
  const q=c.actor(609,215,{pose:'lie',face:'tired',extra:{y:313,x:609},beard:true,appear:old-.3});
  c.on(bedG(back,456,778,344,Y),old-.47,.75);c.on(quiltG(svg,573,760,344),old-.15,.62);
  const visitor=c.actor(924,239,{f:-1,face:'worry',appear:old+.13});
  visitor.w(old+.59,785,1.73);visitor.p(accompany-.25,'bow','smile',1.02,{a1:39,e1:31});q.p(accompany+.21,{head:19},'content',.62);
  c.sun(569,237,108,accompany+.32,1.1,.34);
});
bg(29,'bedroom');

// 02  八圈年轮，每一圈正好代表追踪的十年。
scene(30,31,'geographer',c=>{
  const {T,tl,end}=c;
  const p=c.actor(239,253,{pose:'think',face:'look'}),year=T(30,'一九三八年'),point=T(31,'八十年');
  c.floor(86,403);c.note(241,122,'哈佛大学',T(30,'哈佛'),light,30);
  p.p(year-.49,'point','neutral');c.note(655,264,'1938',year,light,43);
  for(let j=0;j<8;j++){
    const rr=60+15.3*j,pts=[];
    for(let n=0;n<=72;n++){
      const t=(n/72)*Math.PI*2-Math.PI/2,r=rr+Math.sin(t*4+.6*j)*2.8+Math.sin(t*7)*2;
      pts.push([(655+r*1.2*Math.cos(t)).toFixed(1),(249+r*Math.sin(t)).toFixed(1)].join(','));
    }
    trace(c,'M'+pts.join('L')+'Z',year+.33+(point-year)*j/8,1.22,j===7?GOLD:amber,j===7?3.6:1.5);
  }
  p.yes(year+1.39);p.p(point-.4,'pointUp','wow',.72);c.spark(655,84,point+.37,21);
  p.p(point+1.12,'think','look',.79);p.p(end-2.2,'shrug','worry',.85);
  c.note(641,460,'八十年追踪',point+.22,GOLD,30);
});
scene(32,33,'hands',c=>{
  const {T,tl}=c; c.floor();
  let p=c.actor(267,261,{face:'neutral',pose:'think'}),q=c.actor(817,248,{f:-1,face:'smile'});
  const money=T(32,'钱'),fame=T(32,'名声'),friend=T(32,'关系');
  const coin=c.on(coinG(c.back,421,197,30),money-.33),king=c.on(crown(c.back,542,230,1.58),fame-.41);
  p.p(money-.43,'point','look');p.p(fame-.35,'reach','wow');c.off(coin,friend-.92);c.off(king,friend-.7);
  q.w(fame+.2,592,1.94);p.w(friend-.86,428,1.51);
  p.p(friend+.42,'give','smile');q.p(friend+.46,'give','smile');
  for(const v of [p,q])c.touch(v,1,friend+.53,c.end+.8,()=>[510,261],.53);
  c.pulse(q,T(33,'有人'),15);c.pulse(p,T(33,'你也'),15);q.yes(T(33,'你也'),1);
});
scene(34,36,'sunbeams',c=>{
  const {T,tl}=c;c.floor(188,809);
  const p=c.actor(422,280,{pose:'think',face:'look'});
  p.p(.36,'shrug','worry',.85);
  c.sun(638,118,208,T(34,'造人'),1.38,.6);p.p(T(34,'造人')+.2,'reachUp','wow',1.12);
  p.p(T(35),'kneelPray','content',1.31);p.p(T(36,'形象'),'kneelUp','look',1.18);
  c.pulse(p,T(36,'渴望'),21);p.p(T(36,'放进去'),'kneelPray','content',.86);
});
together(34,'约翰一书 4:8 · 节选','神就是爱。');
scene(37,38,'study',c=>{
  const {p,b}=read(c,343); c.floor(183,612);const {T}=c;
  sayTo(c,p,.45,1.79);p.p(T(37,'想要爱')-.3,{head:-6,lean:5},'worry',.65);
  p.p(T(37,'本身')-.64,'carry','smile',.58,{...READ,head:-4});p.yes(T(37,'本身'));
  c.note(715,213,'爱与被爱',T(37,'爱与被爱'),light,48);
  c.note(720,290,'本身是好的',T(37,'是好的'),GOLD,36);
  p.p(T(38),{head:24,a1:45,e1:64},'look',.76);
});
book(39,41,'rain',paging+' · 第二句','但我不以精神与精神之间的联系为满足，不越出友谊的光明途径。从我粪土般的肉欲中，从我勃发的青春中，吹起阵阵浓雾，笼罩并蒙蔽了我的心，以致分不清什么是晴朗的爱，什么是阴沉的情欲。');
bg(40,'sea');
scene(42,43,'avenue',c=>{
  c.floor();const {T,tl}=c,t=T(42,'心和心'),bound=T(42,'界限'),pull=T(43,'不满足');
  const p=c.actor(248,264,{face:'look'}),q=c.actor(750,249,{face:'smile',f:-1,c:sky});
  p.w(.18,376,1.68);q.w(.82,630,1.35);
  p.p(t-.3,'give','smile');q.p(t+.2,'give','smile');c.pulse(p,t);c.pulse(q,t+.35);
  sayTo(c,p,t+.57,1.3);q.yes(t+1.86);
  trace(c,'M 185 403 Q 503 456 805 403',T(42,'明亮')-.83,1.44);
  c.note(502,126,'友谊的界限',bound-.4,GOLD,31);q.p(bound+.36,'stand','content');
  p.p(pull-.52,'think','frown',.78);p.turn(tl,pull+.21,-1,.53);q.p(pull+.24,'shrug','worry');
});
// 03  不把“雾”写在屏幕上。芦苇后升起层层透明薄雾，先遮水，再遮住心形。
scene(44,45,'sea',c=>{
  const {T,svg,back}=c,marsh=T(44,'沼泽'),cloud=T(44,'冒出'),blind=T(45,'罩住');
  c.floor(50,420);const p=c.actor(187,241,{pose:'stand',face:'look'});
  p.w(.15,287,1.36);p.p(T(44,'雾')-.42,'pointUp','look');
  const pool=c.on(oval(back,640,399,238,27,shade,2,'rgba(107,153,182,.14)'),marsh-.79,.94);
  for(let j=0;j<9;j++){
    const x=(j<4?400:664)+j*19,y=408-(j%3)*8;
    trace(c,'M'+x+' '+y+'q-9 -46 '+(18-j*5)+' '+(-86+j%3*18),marsh-.84+j*.06,.73,leaf,2);
    c.on(oval(back,x+18-j*5,y-88+j%3*18,4,14,wood,1.7,wood),marsh-.11+j*.045);
  }
  heart(c,628,223,1.11,56);
  for(let i=0;i<10;i++){
    const h=(i%3)*13,g=c.on(group(svg),cloud-1+i*.39,1.25,.59);
    const x=560+135*Math.sin(i*3),y=360-h;
    oval(g,x,y,148+i*7,44+(i%4)*5,'none',0,'rgba(175,184,192,.53)');
    path(g,'M'+(x-88)+' '+y+'q56 -27 154 -18','#c2c8d0',1.3);
    c.move(g,cloud-.96+i*.39,3.9,{x:i%2?38:-32,y:-112-h});
  }
  p.p(cloud-.34,'tense','worry');p.p(blind-.47,'wave','worry',.71,{a1:77,e1:67,lean:12});p.waveHand(c.tl,blind+.23,1.37,.36,.88);
  p.p(T(45,'看不清'),'think','sad',.87);
});
paired(46,46,'rainy','分不清的两件事',[[46,'晴朗'],'晴朗的爱','阴沉的情欲',[46,'阴沉']]);
words(47,50,'fankuan',[47,'label','论语 · 季氏'],[[47,'君子'],'call','君子有三戒'],[48,'quote','少之时，血气未定，戒之在色。'],[49,'quote','及其壮也，血气方刚，戒之在斗。'],[50,'quote','及其老也，血气既衰，戒之在得。']);
bg(49,'sierra');
scene(51,52,'athens',c=>{
  const {T}=c;const p=sitting(c,358,261,1,{face:'look'});c.floor(140,878);
  desk(c.back,423,724,310,Y);c.on(openBookG(c.back,536,306,1.25),.05);
  p.p(.14,'sit','neutral',.71,{lean:16,a1:70,e1:22,head:15});
  c.note(659,165,'少之时，血气未定',.33,light,30);
  p.p(T(51,'当心')-.21,'sit','worry',.81,{a1:34,e1:139,head:17});
  c.note(657,223,'戒之在色',T(51,'就是'),GOLD,39);
  p.p(T(52,'大脑')-.56,'sit','look',.77,{head:-6,a1:73,e1:85});p.yes(T(52,'大脑')+.47);
});
// 04  同一辆车的两块踏板错开落位，仪表的指针先动，空踏板的虚线还留着。
scene(53,55,'geographer',c=>{
  const {T,back,svg,tl}=c;const a=T(53,'冲动'),brake=T(54,'判断'),foot=T(55,'油门'),last=T(55,'刹车');
  const p=c.actor(208,251,{face:'look'});c.floor(82,324);
  p.p(a-.5,'point','look');c.note(621,72,'冲动与判断',a-.4,PAPER,30);
  path(back,'M442 282 A179 179 0 0 1 800 282',dim,3);
  for(let i=0;i<=24;i++){
    const theta=-Math.PI+i*Math.PI/24;
    const P=r=>[621+r*Math.cos(theta),282+r*Math.sin(theta)].join(' ');
    path(back,'M'+P(i%4?165:150)+'L'+P(176),i<19?amber:red,i%4?1.8:3);
  }
  const needle=path(svg,'M621 282 L493 282',red,5);
  dot(svg,621,282,8,GOLD);
  c.move(needle,a+.1,2.3,{rotation:131,svgOrigin:'621 282'});
  const pedal=(x,color,wait)=>{
    const g=group(svg);
    path(g,'M'+x+' 322v26',color,4);
    const f=rect(g,x-35,341,70,76,10,color,wait?'none':'rgba(238,201,141,.20)',3);
    if(wait)f.setAttribute('stroke-dasharray','7 7');
    else for(let j=0;j<4;j++)path(g,'M'+(x-20)+' '+(351+j*16)+'h40',color,2);
    return g;
  };
  const right=c.on(pedal(723,amber,false),a+.22),left=c.on(pedal(516,sky,true),brake-.14);
  c.note(723,463,'冲动',a+.21,amber,28);c.note(516,463,'判断',brake+.05,sky,28);
  p.p(brake-.57,'think','worry',.65);p.p(T(54,'二十多岁')-.26,'pointUp','neutral',.7);
  p.p(foot-.5,'reach','look',.7);c.move(right,foot,.46,{scaleY:.65,svgOrigin:'723 340',yoyo:true,repeat:1});
  c.move(needle,foot+.07,.86,{rotation:165,svgOrigin:'621 282'});
  p.p(last-.21,'shrug','worry');c.move(left,last,.48,{opacity:.3,repeat:2,yoyo:true});
});
question(56,56,'dawn',[56,'晴朗的爱和阴沉的情欲，'],[[56,'到底'],'到底有什么不一样？']);

// 暗嫩与他玛。原叙述保留在字幕，画面仅是门扇合拢，门外没有人物形象。
scene(57,58,'rebuke',c=>{
  const {T,back,svg}=c;
  c.floor(132,874);
  path(back,'M352 418 V208 A148 148 0 0 1 648 208 V418',wood,4,'rgba(7,10,18,.92)');
  c.sun(500,239,124,.09,1.3,.21);
  for(const dir of [-1,1]){
    const g=group(svg),x=dir<0?363:500;
    path(g,dir<0?'M363 417V209 A137 137 0 0 1 500 72V417Z':'M500 72 A137 137 0 0 1 637 209V417H500Z',wood,2.5,'#282429');
    for(let j=1;j<4;j++){
      const u=x+34*j;
      path(g,'M'+u+' 415V'+(209-Math.sqrt(137**2-(u-500)**2)),dim,1);
    }
    oval(g,500+dir*18,283,7,11,amber,2.5);
    const origin=(500+dir*137)+' 417';
    gsap.set(g,{scaleX:.32,svgOrigin:origin});
    c.move(g,T(58,'诡计')-.51,1.09,{scaleX:1,svgOrigin:origin});
  }
  c.note(216,270,'暗嫩',T(57,'暗嫩'),dim,32);c.note(791,270,'他玛',T(57,'他玛'),PAPER,32);
});
verse(59,59,'bible','撒母耳记下 13:15 · 节选','随后，暗嫩极其恨她，','那恨她的心比先前爱她的心更甚。');
scene(60,61,'vanitas',c=>{
  const {T,svg,tl}=c;c.floor(154,827);
  const p=c.actor(367,275,{face:'neutral',pose:'stand'});
  const claim=T(60,'说爱'),hate=T(60,'恨'),discard=T(61,'丢掉');
  p.p(claim-.6,'give','smile');sayTo(c,p,claim-.1,.75,'smile');
  const card=group(svg);rect(card,-40,-42,80,84,4,amber,'#382d27',2);
  c.on(card,claim-.36);const a=c.note(0,14,'爱',claim-.22,amber,39,card);
  p.p(T(60,'得到')-.35,'carry','neutral',.72);p.p(hate-.52,'tense','frown',.62);
  c.off(a,hate-.54,.53);c.note(0,14,'恨',hate-.1,red,39,card);
  c.follow(card,t=>{
    const [x,y]=wrist(p,1,31,-16),u=clamp((t-discard+.12)/.68);
    return [x+112*u,y+(376-y)*u*u-65*u*(1-u),u*89];
  });
  p.p(T(61,'自己')-.5,'cross','frown');p.p(discard-.86,'give','angry',.72);
  p.p(discard+.32,'relax','neutral',.57);p.turn(tl,discard+.68,-1,.51);
});
verse(62,62,'hands','哥林多前书 13:5 · 节选','不求自己的益处。');
scene(63,63,'rainy',c=>{
  const {T,tl,svg}=c;c.floor(121,887);
  const p=c.actor(410,238,{face:'smile',pose:'carry'}),q=c.actor(630,222,{f:-1,c:sky,face:'worry'});
  const forYou=T(63,'对方'),forMe=T(63,'自己');
  const umbrella=group(svg);path(umbrella,'M0 -151V25 Q-11 46 -24 25',wood,4);
  path(umbrella,'M-138 -99Q-100 -191 0 -156Q110 -187 138 -99Q83 -123 47 -99Q2 -120 -48 -99Q-99 -122 -138 -99Z',amber,3,'#594831');
  path(umbrella,'M-48 -99Q-31 -145 0 -156Q37 -141 47 -99',dim,2);
  c.follow(umbrella,t=>[...wrist(p),22*ease((t-forYou+.63)/.84)-44*ease((t-forMe+.74)/1.07)]);
  p.p(forYou-.87,'give','smile',.74,{a1:91,e1:10});q.p(forYou+.23,'relax','happy');q.yes(forYou+.76);
  p.p(forMe-1.03,'carry','frown',.9,{a1:31,e1:80});q.p(forMe-.33,'cross','sad');
  for(let i=0;i<13;i++){
    const s=path(c.back,'M'+(188+i*53)+' '+(35+i*11%47)+'l-15 34',water,1.9);
    c.move(s,i*.053,.84+i%3*.12,{x:-60,y:247,opacity:.02,repeat:7},'none');
  }
});
book(64,64,'snowstorm',paging+' · 第三句','两者混杂地燃烧着，把我软弱的青年时代拖到私欲的悬崖，推进罪恶的深渊。');

// 05  两股焰心异色相缠，落在外面的“爱”字纸罩被提起，才见里面的私欲。
scene(65,66,'tavern',c=>{
  const {T,svg,back}=c;
  c.floor(103,921);
  const p=c.actor(292,263,{pose:'stand',face:'look'});
  const wrapped=T(66,'穿着'),show=T(66,'察觉');
  path(back,'M502 412 H786 M540 411 L559 352H723L739 411Z',wood,3,'#292127');
  for(let j=0;j<2;j++){
    const f=group(back,641+(2*j-1)*33,356);
    const k=path(f,'M0 0 Q-57 -33 -22 -116 Q-12 -96 -4 -94 Q20 -123 10 -180 Q80 -47 26 -13Z',j?red:GOLD,3,j?'rgba(220,105,87,.35)':'rgba(232,199,110,.42)');
    c.on(f,.2+.37*j);c.move(k,.74+j*.25,.86+j*.3,{scaleY:.79,skewX:j?-9:9,transformOrigin:'50% 100%',repeat:13,yoyo:true});
  }
  p.p(.31,'give','wow');p.p(T(65,'搅在一起')-.4,'tense','worry',.8);
  c.note(638,390,'私 欲',T(66,'情欲'),red,29);
  p.p(show-.66,'point','look');p.p(wrapped-.22,'think','worry');
  const cover=group(svg);
  rect(cover,526,163,231,242,34,amber,'#3d3029',3);
  path(cover,'M535 198H749M535 371H749',amber,1.5);
  c.note(643,308,'爱',.03,light,68,cover);
  c.on(cover,T(65,'搅在一起')+.57,.7);
  c.move(cover,T(66,'危险')-.4,1.57,{y:-163,opacity:.12});
  c.move(cover,wrapped-.18,1.28,{y:0,opacity:1});
});
scene(67,67,'sierra',c=>{
  const {T,svg,tl}=c;const p=c.actor(250,241,{pose:'tense',face:'worry'});
  path(c.back,'M37 420 H776 L805 460 L779 518',dim,4);
  const cord=path(svg,'M0 0L1 0',red,3);
  c.follow(cord,()=>{
    const [x,y]=wrist(p);
    cord.setAttribute('d','M'+x+' '+y+'Q'+(x+844)/2+' '+(y+13)+' 862 266');
    return [0,0];
  });
  p.p(.12,'reach','worry',.63,{lean:-8});p.w(.49,443,1.42);
  p.w(T(67,'推进')-.17,558,1.32);p.p(T(67,'深渊')-.26,'tense','wow',.68,{head:28,a1:68});
  p.w(T(67,'一个拖')-.13,681,1.56);p.p(T(67,'一步')-.46,'reach','sad',.67,{lean:-12});
});
verse(68,70,'bible','雅各书 1:14–15','但各人被试探，乃是被自己的私欲牵引诱惑的。','私欲既怀了胎，就生出罪来；','罪既长成，就生出死来。');
// 06  走过的脚印一对一留下。最后一次回望才看见岩壁是怎样靠近的。
scene(71,72,'wanderer',c=>{
  const {T,back,tl}=c;const p=c.actor(194,237,{face:'look'});
  path(back,'M57 420H809L849 438L815 473L863 521',wood,3.6);
  path(back,'M750 495 l33 -24 l-13 -17 M511 437 l11 23 l-28 24',wood,1.8);
  const times=[.24,T(71,'怀胎'),T(71,'生出罪'),T(71,'死')];
  ['牵引','怀胎','罪','死'].forEach((word,j)=>{
    const t=times[j],x=289+109*j;
    p.w(t,x,1.12);c.note(x,95,word,t+.17,j>1?red:dim,26);
    for(const k of [0,1])c.on(oval(back,x-78+k*47,421+5*k,13,3,'none',0,'#d9bd8d'),t+.37+k*.44,.38);
  });
  p.p(T(72),'think','look',.79);p.turn(tl,T(72,'一步'),-1,.42);
  const t=T(72,'一点一点');p.p(t-.25,'tense','worry',.71);
  p.w(t+.26,746,1.88);p.p(t+2.12,'tense','wow',.78,{head:31,lean:-5});
  c.note(775,367,'悬崖',t+.87,red,27);
});
book(73,73,'snowstorm',paging+' · 第四句','你的愤怒愈来愈沉重地压在我身上，而我还不知道。');
words(74,75,'bible',[74,'quote','神会发怒吗？'],[75,'ref','罗马书 1:18 · 节选'],[75,'verse','原来，神的忿怒从天上显明在'],[[75,'一切'],'verse','一切不虔不义的人身上。']);
scene(76,76,'ninth',c=>{
  const {T,back}=c,p=c.actor(469,236,{face:'worry'});
  c.floor(178,835);
  c.on(cloudG(back,633,83,1.24),.08,.6);
  const thunder=c.on(path(back,'M636 112L589 186H620L572 259L675 156H641L679 111',GOLD,2,'#cfbc8c'),T(76,'雷')-.39,.29,.75);
  p.p(.39,'pointUp','worry');c.off(thunder,T(76,'下来'),.86);
  p.p(T(76,'安静')-.52,'stand','neutral',.79,{head:6});p.w(T(76,'安静')+.39,611,1.44);
});
verse(77,77,'bible','罗马书 1:24 · 节选','所以，神任凭他们逞着心里的情欲，','行污秽的事。');
// 07  门朝前打开。门外落下竖向阴影，第二层门形显出牢笼的轮廓。
scene(78,80,'dewitte',c=>{
  const {T,back,tl}=c;const p=c.actor(227,241,{face:'look'});c.floor();
  path(back,'M403 420V105H587V420',dim,4);
  const gate=group(back);rect(gate,412,115,165,303,3,amber,'#392d26',3);
  rect(gate,427,131,135,161,3,wood,'none');dot(gate,551,311,6,GOLD);
  const start=T(78,'放手'),walk=T(78,'照着'),prison=T(79,'审判'),late=T(80,'还不知道');
  p.w(.12,349,1.42);p.p(start-.35,'reach','smile');
  c.move(gate,start,.98,{scaleX:.07,svgOrigin:'412 410'});p.p(walk-.38,'stand','smile');
  p.w(walk-.1,743,2.74);p.p(T(79,'自由')-.4,'open','happy',.69);
  for(let j=0;j<6;j++){
    const x=611+j*52;
    const bar=path(c.svg,'M'+x+' 120V419',shade,6);
    c.on(bar,prison-.47+j*.091,.43,.9);gsap.set(bar,{scaleY:0,svgOrigin:x+' 419'});
    c.move(bar,prison-.43+j*.089,.8,{scaleY:1,svgOrigin:x+' 419'});
  }
  trace(c,'M600 121H884',prison-.32,.83,shade,5,c.svg);
  p.p(T(80),'relax','neutral',.81);p.turn(tl,late-.13,-1,.6);
  c.note(303,84,'我还不知道',late-.14,light,29);
});
scene(81,83,'vanitas',c=>{
  const {T,svg,back,tl}=c;const p=c.actor(415,292,{beard:true,face:'smile',pose:'stand'});
  c.floor(140,844);const lightbeam=c.on(beamG(back,354,32,Y,450,.105),.16,.63);
  const locks=c.follow(group(svg),()=>p.headAt(p.st));
  for(let i=0;i<7;i++)path(locks,'M'+(-11-3*i)+' -24q'+(-38-i)+' 23 -18 65l-7 23',amber,2.9);
  p.p(T(81,'力量')-.91,'up','grin');p.hop(tl,T(81,'力量')-.1,17,1,.31);
  p.p(T(82)-.38,'sitFloor','sleep',.89,{head:26});
  const gone=T(82,'剃了');c.move(locks,gone-.35,.72,{opacity:0});c.off(lightbeam,gone-.08,1.2);
  p.p(T(82,'醒过来')-.36,'stand','look',.82);p.p(T(82,'以前')-.58,'up','smile',.7);
  p.p(T(83,'不知道')-.33,'tense','worry',.71);p.sweat(tl,T(83,'耶和华'));p.p(T(83,'离开')-.29,'bow','sad',1);
});
together(81,'士师记 16:20 · 节选','他却不知道耶和华已经离开他了。');

scene(84,86,'snowstorm',c=>{
  const {T,tl,svg,back}=c;c.floor(109,918);
  c.on(winMoon(back,121,119,178,131),.1);const p=sitting(c,681,278,-1,{face:'neutral'});
  const stove=group(back);rect(stove,342,279,124,123,11,dim,'#23262a',3);
  path(stove,'M323 279H480 M368 402V419 M442 402V419 M367 278V74H295 M393 278V54H295',dim,4);
  rect(stove,359,309,89,67,8,amber,'#211b18');c.on(stove,.18);
  for(let j=0;j<7;j++){
    const coal=dot(stove,369+(j%4)*21+9*(j>3),359-16*(j>3),7,j%2?red:amber);
    c.move(coal,.06*j,.62+j*.16,{opacity:.38,yoyo:true,repeat:27});
  }
  c.sun(406,348,138,T(84,'取暖')-.51,1.2,.47);p.p(.26,'sit','content',.83,{lean:15,a1:73,e1:13,a2:57,e2:23});
  c.note(659,103,'一氧化碳',T(85),dim,27);c.note(653,147,'无色 · 无味',T(85,'气味'),sky,30);
  const sleepy=T(85,'困');p.p(sleepy-.44,'sit','tired',.93,{head:17});p.yes(sleepy+.53,2,8);
  p.p(T(85,'想睡')-.68,'sit','sleep',.98,{lean:26,head:35});
  p.p(T(86,'不对')-.37,'sit','wow',.48,{lean:6});p.p(T(86,'站不起来')-.82,'squat','worry',.76,{lean:22});p.p(c.end-1.21,'sit','sad',.95,{head:26});
});
bg(85,'bedroom');
scene(87,88,'melencolia',c=>{
  const {T,back}=c,p=c.actor(450,284,{face:'worry'});c.floor(147,832);
  const t=T(87,'越压越重');
  for(let i=0;i<3;i++){const g=c.on(cloudG(back,452+(i-1)*99,67-i*8,1.26),i*.53,.85);c.move(g,t-.71,.93+i*.21,{y:62+i*13});c.off(g,T(88,'明白')-.43,1.07);}
  p.p(t-.67,'bow','sad',1.36,{head:23,lean:46});p.p(T(88,'明白')-.6,'pointUp','look',1);c.sun(754,108,148,T(88,'明白')-.3,1.3,.47);
});
words(89,90,'bible',[89,'ref','以弗所书 2:3 · 节选'],[89,'verse','我们从前本为可怒之子。'],[90,'ref','以弗所书 1:4 · 大意'],[[90,'创立'],'verse','神从创立世界以前就拣选了我们。']);
verse(91,91,'balticcross','罗马书 5:8','惟有基督在我们还作罪人的时候为我们死，','神的爱就在此向我们显明了。');
scene(92,92,'tolle',c=>{
  const {T,back}=c;c.floor();
  const p=c.actor(354,243,{hair:true,face:'neutral'});p.w(.31,532,2.26);
  c.on(cloudG(back,645,105,1.43),T(92,'愤怒')-.54,.84);
  p.p(T(92,'愤怒')-.36,'cross','frown',.84,{head:14});
  c.sun(445,91,253,T(92,'同时'),2.17,.57);p.w(T(92,'永远')-.26,728,2.09,{amp:.7});
  p.p(T(92,'还不知道')-.79,'stand','neutral',.84,{head:8});
});

book(93,93,'vanitas',paging+' · 第五句','死亡的铁链震得我昏昏沉沉。这便是我骄傲的惩罚。');
book(94,95,'snowstorm',paging+' · 第六句','我远离了你，而你却袖手旁观。我在淫乱之中勇往直前，漫溢着，四散着，沸腾着，而你却一言不发。');
scene(96,97,'babel',c=>{
  const {T,back}=c;c.floor();
  const p=c.actor(377,273,{face:'worry',pose:'think'});
  const stamp=clockG(back,721,256,102);c.on(stamp.g,T(96,'必死')-.47);
  c.move(stamp.hand,T(96,'必死'),3.56,{svgOrigin:stamp.o,rotation:269});
  p.p(T(96,'为什么')-.46,'shrug','worry');c.off(stamp.g,T(97)-.22);
  p.w(T(97)+.07,507,1.41);
  p.p(T(97,'骄傲')-.6,'cross','grin',.7,{head:-24,lean:-9});
  p.p(T(97,'一样')-.93,'up','smile',.69,{head:-18});
});
verse(98,99,'bible','罗马书 5:12','这就如罪是从一人入了世界，','死又是从罪来的，','于是死就临到了众人，','因为众人都犯了罪。');
// 08  波峰沿铁链传向双耳，远处的细波纹逐层退去。画面负责表现噪声，声轨只留下口述。
scene(100,100,'paulprison',c=>{
  const {T,back,svg}=c;c.floor(95,877);
  const p=c.actor(646,270,{pose:'stand',f:-1,face:'neutral'});
  const noise=T(100,'哗啦'),deaf=T(100,'聋了'),gone=T(100,'听不见');
  for(let j=0;j<5;j++){
    const x=834+j*26;
    const beam=path(back,'M'+x+' 118q-44 79 0 150',amber,2.2);
    c.on(beam,.11+j*.16,.75,.62);c.move(beam,1+j*.14,1.3,{x:-33,repeat:2,yoyo:true});
    c.off(beam,gone-.73+j*.18,1);
  }
  for(let j=0;j<12;j++){
    const x=100+38*j,y=157+132*Math.sin(j*Math.PI/13),a=(6-j)*8;
    const g=group(svg);oval(g,0,0,31,j%2?6:19,j%2?sky:dim,5);
    c.on(g,.02*j,.44);
    c.follow(g,t=>{
      const u=t-noise+.34-.13*j;
      const v=Math.sin(Math.max(0,u)*10)*ease(u/.73)*(1-ease((t-gone+.2)/1.26));
      return [x,y+v*27,a+9*v];
    });
  }
  p.p(noise+.09,'tense','worry',.68);p.p(deaf-.94,'face','sad',.81,{head:15});
  for(const i of [1,2])c.touch(p,i,deaf-.7,c.end+.53,()=>{const [x,y]=p.headAt(p.st);return [x+(i===1?-33:33),y+6]},.42);
  p.p(gone+.27,'bow','sad',.94,{lean:18,head:22});
});
scene(101,101,'milkmaid',c=>{
  const {T,back,svg}=c;c.floor(81,877);
  const p=c.actor(313,235,{pose:'stand',face:'look'});
  const boil=T(101,'沸腾'),spill=T(101,'溢出'),spread=T(101,'到处');
  path(back,'M489 243h291l-34 138q-2 19-28 19H555q-25 0-31-22Z M490 257h-37v18h42M775 257h38v18h-42',dim,4,'#353335');
  oval(back,634,242,145,19,dim,3,'#345473');
  for(let j=0;j<11;j++){
    const b=oval(svg,529+(j*83)%215,241,j%5+4,j%5+6,water,2);
    c.on(b,.17*j,.2);c.move(b,.23*j+.17,.94+.1*(j%3),{y:-(57+11*(j%5)),x:j%2?-8:14,repeat:6,opacity:0});
  }
  p.p(.51,'point','neutral');p.p(boil-.4,'tense','wow',.73);p.w(boil+.67,246,1.15);
  for(const [x,d] of [[488,-1],[780,1]]){
    trace(c,'M'+x+' 243q'+(24*d)+' -4 '+(30*d)+' 44t'+(12*d)+' 122',spill-.56,1,water,6,svg);
    const pool=c.on(oval(svg,x+41*d,416,52,7,water,1.6,'rgba(173,203,225,.32)'),spill+.24);
    c.move(pool,spill+.6,1.8,{scaleX:2.35,transformOrigin:'50% 50%'});
  }
  p.p(spread-.62,'shrug','worry',.6);
});
scene(102,103,'fankuan',c=>{
  const {T,back}=c,p=c.actor(239,258,{pose:'stand',beard:true,face:'look'});c.floor(74,401);
  c.note(261,93,'李冰',T(102,'李冰')-.4,light,31);
  path(back,'M391 222l113-130 99 111 75-133 112 129 49-44 91 100',dim,3);
  p.p(T(102,'都江堰')-.41,'point','smile');p.p(T(102,'带人')-.33,'open','talk',.72);
  p.p(T(103)-.26,'think','neutral');p.yes(T(103,'还在用'));
  const arrival=T(103,'岷江');
  for(let j=0;j<4;j++){
    const u=598+j*10;
    trace(c,'M'+u+' 195c-120 47 143 78 13 142 q-65 32 -127 84',arrival-.4+.13*j,1.6,water,3);
  }
  p.p(T(103,'冲下来')-.32,'point','wow');p.p(T(103,'泛滥')-.61,'tense','worry',.75);
  shore(c,357,885,391,T(103,'又急')-.49,8);
});
// 09  俯看两支水流。先看鱼嘴分出内外江，随后内江引出的细渠逐畦点亮秧苗。
scene(104,104,'sierra',c=>{
  const {T,back,svg}=c;const fork=T(104,'分流'),guide=T(104,'引导'),harvest=T(104,'天府');
  path(back,'M144 62Q335 86 394 223T841 406M222 61Q335 83 409 149T906 155',shade,2.7);
  for(let j=0;j<3;j++)trace(c,'M'+(161+17*j)+' 66Q318 94 '+(383+10*j)+' '+(206-12*j),.09+j*.14,2,water,3.9);
  const wedge=path(svg,'M423 207Q489 244 582 242L522 290Q461 266 423 207Z',wood,2.6,'#5d4c37');
  c.on(wedge,fork-.94,.67);
  trace(c,'M404 181C488 231 640 207 899 177',fork-.45,1.31,water,5.4);
  trace(c,'M384 204Q446 339 852 388',fork-.28,1.45,sky,5.2);
  c.note(467,150,'鱼嘴',fork-.5,amber,28);
  c.note(813,132,'内江',fork+.05,light,26);c.note(693,420,'外江',fork+.43,light,26);
  for(let j=0;j<4;j++){
    const x=633+66*j;
    trace(c,'M'+x+' '+(205-j*5)+'l-24 114',guide+.16*j,1.36,water,2.8);
    for(let k=0;k<3;k++){
      const seed=c.on(sprout(svg,x+19-k*7,245+35*k,17,{c:leaf}),guide+.51+.17*j+.15*k,.7);
      c.move(seed,guide+.83+.18*j+.15*k,.71,{scale:1.57,transformOrigin:'50% 100%'});
    }
  }
  c.note(243,358,'天府之国',harvest-.39,GOLD,38);c.sun(243,341,176,harvest-.67,1.37,.47);
});
paired(105,106,'niagara','同样的水',[[105,'水本身'],'水','堤岸',[105,'堤岸']],[[105,'青春'],'青春的力量','界限',[105,'界限']]);
words(107,108,'study',[107,'label','一再出现的沉默'],[[107,'你却袖手'],'quote','你却袖手旁观。'],[[107,'你却一言'],'quote','你却一言不发。'],[108,'key','神真的不管吗？']);
verse(109,110,'bible','诗篇 50:21','你行了这些事，我还闭口不言，','你想我恰和你一样。','其实我要责备你，','将这些事摆在你眼前。');
scene(111,111,'v_man',c=>{
  const {T,tl}=c;const p=c.actor(289,234,{face:'neutral'});c.floor(111,894);
  p.w(.19,466,1.8);p.turn(tl,T(111,'断定')+.69,-1,.5);
  p.p(T(111,'立刻')-.42,'shrug','smile',.6);
  p.turn(tl,T(111,'所以')-.23,1,.47);p.w(T(111,'世人')-.36,717,1.69);p.p(c.end-1.11,'cross','grin',.71,{head:-14});
});
together(111,'传道书 8:11','因为断定罪名不立刻施行，','所以世人满心作恶。');
words(112,112,'sunbeams',[112,'main','神的沉默'],[[112,'忍耐'],'key','是忍耐。']);
verse(113,114,'abbey','彼得后书 3:9 · 节选','主所应许的尚未成就，','有人以为他是耽延，其实不是耽延，','乃是宽容你们，不愿有一人沉沦，','乃愿人人都悔改。');
words(115,116,'study',[115,'label',paging+' · 第七句'],[115,'quote','唉，我的快乐来得太晚了！'],[[116,'指的是'],'note','“我的快乐”指的是神。']);
// 10  同一面椭圆镜里先映出年长的读者，回头时镜里的人却比他年轻了二十多年。
scene(117,118,'portrait',c=>{
  const {T,back,tl}=c;c.floor(125,472);
  const p=c.actor(303,263,{pose:'think',face:'look',f:-1,beard:true});
  oval(back,705,248,147,192,wood,4,'rgba(57,74,94,.27)');oval(back,705,248,136,181,dim,1.4);
  const q=c.actor(703,269,{pose:'think',face:'look',beard:true,f:1,c:dim});
  const turn=T(118,'回头'),young=T(118,'十六岁'),sigh=T(118,'叹气');
  p.p(T(117,'真正')-.52,'relax','content');q.p(T(117,'真正')-.52,'relax','content');
  p.turn(tl,turn-.29,1,.63);q.turn(tl,turn-.29,-1,.63);
  p.p(turn+.25,'reach','look',.91);q.fade(tl,young-.61,0,.82);
  const boy=c.actor(701,224,{hair:true,face:'worry',f:-1,c:sky,appear:young-.23});
  boy.p(young+.3,'think','look');p.p(sigh-.35,'bow','sad',1.17,{lean:14,head:19});
  boy.p(sigh+.63,'relax','sad',.88,{head:15});p.p(T(118,'为什么')+.13,'open','worry',.99);
});
words(119,119,'tolle',[119,'label','忏悔录 · 卷十 · 大意'],[[119,'我爱你'],'call','我爱你已经太晚了。']);
scene(120,121,'balticcross',c=>{
  const {T,back}=c;
  path(back,'M54 422Q452 278 933 420',dim,2);
  const t=T(120,'十字架'),late=T(121,'最后');
  c.on(crossG(back,479,348,267),t-.92,.83);
  for(const x of [265,722])c.on(path(back,'M'+x+' 367v-183m-53 56h106',wood,4.9),t+.32+.001*x,.74);
  const clock=clockG(back,814,105,48);c.on(clock.g,T(121)-.05);
  c.move(clock.hand,T(121)+.17,3.4,{rotation:134,svgOrigin:clock.o});
  c.sun(694,257,124,late-.25,1.5,.41);
});
words(122,123,'bible',[122,'ref','路加福音 23:42–43'],[122,'verse','耶稣啊，你的国降临的时候，'],[[122,'求你'],'verse','求你记念我！'],[123,'verse','我实在告诉你，'],[[123,'今日'],'verse','今日你要同我在乐园里了。']);
// 11  同一片田的残茬从根部返青，麦穗从左至右成熟下垂。
scene(124,125,'harvest',c=>{
  const {T,back,svg}=c;c.floor(55,952);
  const p=c.actor(212,227,{face:'sad',pose:'squat'}),returning=T(124,'补还'),years=T(125,'年日');
  for(let j=0;j<14;j++){
    const x=355+40*j,top=293-(j*23)%64,t=returning-.59+j*.23;
    path(back,'M'+x+' 420l5 -27 -8 -11M'+(x+5)+' 393l12 -10',wood,2.1);
    trace(c,'M'+x+' 420Q'+(x+18)+' 305 '+(x-6)+' '+top,t,1.13,leaf,2.4);
    trace(c,'M'+(x+5)+' 365q-30 -9 -32 -28q21 1 32 28',t+.48,.64,leaf,1.8);
    const ear=c.on(group(svg),t+.78,.72);
    for(let k=0;k<8;k++){
      const a=oval(ear,x-6+(k%2?5:-5),top-5*k,4,8,amber,1.6,GOLD);
      a.setAttribute('transform','rotate('+(k%2?27:-32)+' '+(x-6+(k%2?5:-5))+' '+(top-5*k)+')');
    }
    c.move(ear,t+1.43,1.01,{rotation:31,svgOrigin:(x-6)+' '+top});
  }
  p.p(T(124,'吃的')-.67,'kneel1','worry',.74,{head:19,a1:24});
  p.p(returning-.4,'stand','wow',1.19);p.p(years-.34,'open','happy',.72);
  p.p(T(125,'也能')-.44,'pray','content',.83);c.sun(644,257,177,years,1.67,.45);
});
together(124,'约珥书 2:25 · 节选','那些年所吃的，我要补还你们。');
book(126,127,'gleaners',paging+' · 第八句','你这时不声不响，而我却远远离开了你，散播着越来越多的只能给我带来痛苦的种子，对我的堕落傲然自得，在困倦之中竭力挣扎。');
scene(128,128,'mill',c=>{
  const p=c.actor(331,259,{pose:'carry',face:'neutral'});
  c.floor(142,896);p.p(.37,'give','look',.86,{a1:86,e1:13});
  for(let j=0;j<7;j++){
    const seed=c.on(oval(c.svg,0,0,5,9,amber,1.7,wood),.39+.09*j,.25);
    arc(c,seed,.59+.11*j,1.36,()=>wrist(p),[514+51*j,415],67+j*6,j*82);
  }
  p.p(c.T(128,'痛苦')-.55,'bow','worry',.87,{head:21,lean:17});
});
verse(129,129,'harvest','加拉太书 6:7','不要自欺，神是轻慢不得的。','人种的是什么，收的也是什么。');
scene(130,130,'mill',c=>{
  const {T,back}=c;const p=c.actor(350,256,{pose:'kneel1',face:'look'});
  c.floor(142,896);
  for(let j=0;j<7;j++){
    const x=514+51*j,t=T(130,'收的')-.61+j*.12;
    const seed=oval(back,x,415,5,9,amber,1.7,wood);c.off(seed,t,.42);
    const plant=thornG(back,x,419,49);c.on(plant,t,.63);
    c.move(plant,t+.18,.85,{scaleY:2.41,transformOrigin:'50% 100%'});
  }
  p.p(T(130,'看不出')-.38,'think','worry',.84);p.p(T(130,'才知道')-.5,'tense','wow',.72);
  p.p(c.end-1.14,'bow','sad',.8,{lean:24});
});
scene(131,131,'station',c=>{
  const {T,tl}=c;const p=c.actor(335,253,{hair:true,pose:'stand',face:'neutral'});c.floor(154,821);
  p.w(.17,431,1.69);
  const phone=phoneH(p.root);p.hold(phone,1,0,-4);c.on(phone,T(131,'借校园贷')-.37);
  p.p(T(131,'借校园贷')-.46,'carry','look',.65,{head:18});p.yes(T(131,'开始'));
  c.note(676,204,'校园贷',T(131,'校园贷'),light,35);c.note(681,279,'几百元',T(131,'几百块'),GOLD,49);
  p.p(T(131,'手机')-.41,'carry','smile',.52,{head:15,a1:43,e1:101});p.hop(tl,T(131,'买套')-.33,13,1);
});
// 12  一枚钱币顺地面滚动，一层层的借据缠到外缘，越滚越重。人物边退边看。
scene(132,133,'money',c=>{
  const {T,svg}=c;c.floor(65,925);
  const p=c.actor(575,250,{f:-1,face:'smile',hair:true,pose:'think'}),debt=T(132,'利滚利'),double=T(132,'再借'),huge=T(133,'十几万');
  const ball=group(svg);
  oval(ball,0,0,29,29,amber,2,'#544022');oval(ball,0,0,23,23,GOLD,1.5);
  c.note(0,11,'¥',0,GOLD,29,ball);
  const size=t=>29+92*ease((t-debt+.28)/(huge-debt+.84));
  c.follow(ball,t=>{
    const r=size(t),x=178+431*ease((t-debt+.58)/(huge-debt+1.52));
    return [x,Y-r-.8,(x-178)*1.42];
  });
  for(let j=0;j<12;j++){
    const r=34+j*7.36,t=debt-.12+(huge-debt)*j/12;
    const paper=c.on(group(ball),t,.59);
    oval(paper,0,0,r,r,j%2?wood:dim,6);
    for(let k=0;k<9;k++){
      const strip=group(paper,0,0,k*40+j*29);
      path(strip,'M-8 '+(-r)+'h12',j<6?ink:'#853d32',2.7);
    }
  }
  p.p(debt-.46,'relax','look',.65);p.w(debt+.44,670,1.33);
  p.p(double-.74,'tense','worry',.67);p.w(double-.26,846,2.13);p.sweat(c.tl,huge-.68);
  c.note(387,143,'几万',T(133,'几万')-.58,light,34);c.note(605,143,'十几万',huge-.37,red,42);
  p.p(T(133,'学业')-.58,'sitFloor','sad',1.05,{head:11});
  p.p(T(133,'一家人')-.73,'hugKnees','cry',.8,{head:23});
});
words(134,135,'letter',[134,'label','2017 年'],[[134,'叫停'],'line','叫停网贷机构的校园贷业务'],[135,'key','每一笔借款，都是一颗种子。']);
scene(136,137,'melencolia',c=>{
  const {T}=c;const p=c.actor(374,283,{pose:'relax',face:'neutral'});
  c.floor(166,862);p.w(.17,524,1.86);
  const proud=T(136,'傲然'),tired=T(136,'困倦');
  p.p(proud-.59,'cross','grin',.76,{lean:-7,head:-19});p.hop(c.tl,proud+.16,10,1);
  p.p(tired-.47,'bow','tired',.79,{head:22,lean:33});p.sweat(c.tl,T(136,'挣扎')-.28);
  p.p(T(137,'得意')-.56,'cross','smile',.62,{head:-17});p.p(T(137,'疲惫')-.64,'squat','sad',.95,{head:28});
});
scene(138,138,'ninth',c=>{
  const {T,back}=c,p=c.actor(252,227,{pose:'stand',face:'look'});c.floor(67,362);
  path(back,'M352 420l37 42 75-13',dim,2.8);
  const rise=T(138,'翻腾'),mud=T(138,'涌出');
  shore(c,399,940,376,.12,11);const swell=shore(c,426,919,337,rise-.7,16);
  c.move(swell,rise-.15,1.51,{y:-28,yoyo:true,repeat:3});
  p.p(rise-.44,'tense','worry',.81);p.w(T(138,'不得')-.35,161,1.43);
  for(let j=0;j<11;j++){
    const d=c.on(oval(back,461+(j%5)*94+(j%3)*18,401,6+j%4,5,wood,1,'#896948'),mud-1+j*.13,.48);
    c.move(d,mud-.91+j*.13,1.12,{x:24,y:-65-24*(j%4),repeat:1,yoyo:true});
  }
  p.p(T(138,'污秽')-.34,'face','sad',.76);
});
together(138,'以赛亚书 57:20 · 节选','惟独恶人，好像翻腾的海，不得平静。');
scene(139,141,'wanderer',c=>{
  const {T,back,tl}=c;c.floor(69,933);
  const p=c.actor(440,228,{hair:true,pose:'think',face:'sad'});
  p.p(.21,'open','worry');p.say(.58,1.84,'sad','talkf');
  p.p(T(139,'求救')-.48,'reachUp','worry',.69);p.p(T(140,'没有人')-.31,'bow','sad',.83);
  const parents=T(140,'父母'),friends=T(140,'伙伴'),letter=T(141,'保罗');
  const q=c.actor(174,241,{beard:true,pose:'carry',face:'look',appear:parents-.81,extra:{...READ}});
  const b=bookH(q.root,.62);q.hold(b,1,0,-5);c.on(b,parents-.84);
  q.yes(parents+.59);p.turn(tl,parents-.35,-1,.52);p.p(parents+.22,'reach','worry',.77);
  const f=c.actor(796,239,{hair:true,face:'smile',f:-1,c:sky,appear:friends-1.27});
  f.w(friends-.97,607,1.45);p.turn(tl,friends-.44,1,.55);f.p(friends-.31,'give','grin',.63);
  p.p(friends+.19,'reach','neutral');f.turn(tl,friends+.76,1,.46);
  f.w(friends+1.11,792,1.65);p.w(friends+1.11,628,1.75);
  c.touch(f,2,friends+.14,friends+3.2,()=>[p.st.x+80,287],.44);
  c.touch(p,1,friends+.14,friends+3.2,()=>[p.st.x+80,287],.44);
  f.fade(tl,T(141)-.26,0,.7);q.fade(tl,T(141)-.26,0,.7);
  p.p(T(141)+.11,'kneel1','worry',1.17,{head:11});c.sun(443,118,161,letter,1.26,.42);
  p.turn(tl,letter-.17,-1,.59);p.p(T(141,'呐喊')-.85,'kneelUp','shout',.73);
});
bg(141,'paulprison');
verse(142,143,'bible','罗马书 7:24–25 · 节选','我真是苦啊！','谁能救我脱离这取死的身体呢？','感谢神，','靠着我们的主耶稣基督就能脱离了。');

book(144,145,'sea',paging+' · 重读','谁能把新奇事物的虚幻美丽化为有用，确定享受温柔的界限，使我青年的热潮到达婚姻的彼岸，至少为了生男育女的目的而平静下来？');
scene(146,147,'port',c=>{
  const {T,back}=c;const p=c.actor(281,245,{face:'look',pose:'stand'});
  c.floor(86,420);p.w(.17,348,1.14);
  const waterline=shore(c,429,900,384,.23,11);
  p.p(T(146,'有人')-.35,'give','worry',.8);
  const boundary=T(146,'界限'),quiet=T(147,'平静');
  trace(c,'M423 420V290H445V414M885 414V290H907V420',boundary-.94,1.9,wood,4);
  p.p(boundary-.45,'point','look');p.p(T(146,'结婚')-.49,'think','content',.68);
  const h=c.on(homeG(back,757,284,1.55),T(146,'结婚')-.3);h.lit(c.tl,T(147,'有了岸')-.44);
  c.move(waterline,quiet-.86,1.19,{scaleY:.43,transformOrigin:'50% 0%'});
  p.p(quiet-.65,'relax','content',.83,{head:7});
});
scene(148,148,'sierra',c=>{
  const {T}=c;const p=c.actor(199,228,{pose:'stand',face:'look'});
  c.floor(81,346);p.p(.36,'point','look');
  for(let j=0;j<3;j++)trace(c,'M396 '+(148+j*17)+' Q655 '+(258+j*21)+' 876 '+(147+j*16),.17+j*.19,1.43,water,3);
  const t=T(148,'堤岸');
  trace(c,'M379 117Q649 249 892 115 M384 216Q652 327 892 217',t-.73,1.3,dim,4);
  c.note(634,105,'江水需要堤岸',t-.5,light,33);p.p(t+.24,'open','neutral');
  c.note(635,364,'情欲需要婚姻',T(148,'婚姻')-.87,GOLD,37);p.yes(T(148,'婚姻')-.49);
});
verse(149,149,'abbey','哥林多前书 7:9','倘若自己禁止不住，就可以嫁娶。','与其欲火攻心，倒不如嫁娶为妙。');
scene(150,151,'cradle',c=>{
  const {T,tl}=c;const p=c.actor(474,248,{face:'look',dress:true,veil:true,pose:'stand'});
  const q=c.actor(844,271,{face:'smile',f:-1,beard:true,appear:T(151)-.4});c.floor(141,947);
  p.p(T(150,'至少')-.55,'carry','smile',.8);family(c,p,T(150,'生男育女')-.39);
  p.p(T(150,'目的')-.42,'cradle','content',.83,{head:18,lean:5});
  q.w(T(151)+.38,657,2.48);q.p(T(151,'主要')-.31,'bow','smile',.75,{lean:16,head:18});
  q.p(T(151,'生孩子')-.4,'give','happy',.76,{head:13});p.p(T(151,'生孩子')-.2,'cradle','smile',.83,{head:5});
  c.touch(q,1,T(151,'生孩子')-.28,c.end-.16,()=>wrist(p,1,-5,-13),.59);
  p.yes(T(151,'我自己')+.36);q.yes(T(151,'这样')-.48);
});
words(152,153,'study',[152,'label','威斯敏斯特信条 · 第二十四章 · 大意'],[[152,'威斯敏斯特'],'line','婚姻的目的'],[[153,'相互帮助'],'quote','夫妻相互帮助'],[[153,'合法'],'quote','合法地繁衍后代'],[[153,'防止'],'quote','防止不洁']);
scene(154,155,'dehooch',c=>{
  const {T}=c;c.floor(95,907);
  const p=c.actor(258,243,{beard:true,face:'smile'}),q=c.actor(758,232,{f:-1,dress:true,veil:true,face:'smile'});
  p.w(.12,410,1.78);q.w(.32,589,1.69);
  p.p(1.77,'give','smile',.69);q.p(1.84,'give','content',.72);
  for(const v of [p,q])c.touch(v,1,1.93,c.end+.55,()=>[500,286],.46);
  c.pulse(p,T(154,'祝福')-.45,15);c.pulse(q,T(154,'祝福')+.05,14);
  q.yes(T(155)+.68);q.p(T(155,'泉源')-.23,{head:12,lean:9},'smile',.67);
  p.p(T(155,'蒙福')-.41,{lean:11,head:7},'content',.83);
  c.sun(504,217,226,T(155,'喜悦')-.53,1.48,.53);p.yes(T(155,'妻')-.91,1,5);
});
together(154,'箴言 5:18','要使你的泉源蒙福，','要喜悦你幼年所娶的妻。');

book(156,156,'angelus',paging+' · 重读','主啊，你的律法如此规定，你教死亡的人类传宗接代，你用温和的手腕来消除乐园外的荆棘。');
scene(157,157,'dawn',c=>{
  const {T}=c;const {p}=read(c,333,243);c.floor(104,874);
  p.p(.19,{head:24,lean:10},'look',.82);
  p.p(T(157,'吩咐')-.6,{head:-8,lean:-2},'neutral',.66);p.say(T(157,'生养')-.44,2.1,'smile');
  c.sun(673,251,153,T(157,'生养')-.91,1.62,.39);
  const tree=treeG(c.back,676,420,214);c.on(tree.g,T(157,'吩咐')-.22,.82);
  tree.fruits.forEach((fruit,i)=>c.move(fruit,T(157,'生养')+.12*i,.56,{opacity:1}));
  p.p(c.end-1.18,{head:11},'content',.77);
});
together(157,'创世记 1:28 · 节选','要生养众多，遍满地面。');
words(158,159,'bible',[158,'label','乐园外的荆棘'],[[158,'指的是'],'note','离开伊甸园之后'],[159,'ref','创世记 3:18 · 节选'],[[159,'地必'],'verse','地必给你长出荆棘和蒺藜来。']);
// 13  保留荆棘的外缘，只让家门前的几簇向两侧让开，门内的光落成一条归路。
scene(160,161,'angelus',c=>{
  const {T,back,svg,tl}=c;const p=c.actor(191,240,{pose:'bow',face:'sad',beard:true});
  c.floor(80,946);
  const outside=T(161,'外面'),mates=T(161,'婚姻'),child=T(161,'孩子');
  const house=c.on(homeG(back,698,381,2.26),outside-.81,1.2);
  const glowPath=path(back,'M683 381L705 381 674 445H319Z','none',0,'rgba(243,203,129,.30)');
  c.on(glowPath,mates-.51,1.07);
  for(let i=0;i<10;i++){
    const x=301+i*65;
    const k=c.on(thornG(svg,x,421,72),i*.13,.72);
    if(i<7)c.move(k,mates-1.65+i*.12,1.21,{x:i<3?-50:86,y:22,scaleY:.47,opacity:.29,transformOrigin:'50% 100%'});
  }
  p.p(T(160,'不管了')-.62,'think','worry',.71);
  p.p(outside-.4,'relax','look',.67);house.lit(tl,mates-1.29);
  const q=c.actor(578,221,{f:-1,pose:'carry',face:'smile',veil:true,dress:true,appear:mates-1.1});
  p.w(mates-1.37,409,1.97);p.p(mates+.38,'give','smile',.61);
  family(c,q,child-.96);q.p(child-.89,'cradle','content',.71,{head:19});p.p(child-.5,'bow','smile',.63,{head:15,lean:21});
});
scene(162,163,'mother',c=>{
  const {T}=c;c.floor(170,847);
  const p=sitting(c,402,286,1,{face:'look',veil:true,dress:true});p.p(.21,'sit','smile',.81,{a1:26,e1:74,head:21});
  family(c,p,T(162,'夏娃')-.45);p.p(T(162,'该隐')-.59,'sit','content',.74,{a1:33,e1:96,head:19});
  c.sun(644,128,188,T(162,'她说')-.48,1.36,.49);
  p.p(T(163)-.47,'sit','look',.73,{head:-13,a1:37,e1:82});p.say(T(163)+.12,1.74,'content');
  p.p(c.end-.85,{head:12},'content',.76);
});
scene(164,164,'cassatt',c=>{
  const {T,back}=c;c.floor(107,866);
  const p=c.actor(247,244,{pose:'stand',face:'look',beard:true}),q=c.actor(696,221,{face:'neutral',f:-1,veil:true,dress:true});
  c.on(thornG(back,805,420,102),.12);c.on(thornG(back,152,420,102),.34);
  p.w(.22,406,1.8);q.w(1.28,582,1.48);
  p.p(T(164,'温和')-.58,'give','smile');q.p(T(164,'手腕')-.38,'give','smile');
  const meet=T(164,'手腕');
  for(const v of [p,q])c.touch(v,1,meet-.09,c.end+.6,()=>[500,278],.56);
  q.yes(T(164,'家庭')-.16);p.p(T(164,'抹平')-.22,{head:9,lean:11},'content',.85);
  q.p(T(164,'生活')-.3,{lean:7,head:9},'content',.93);
});
verse(165,165,'bible','诗篇 127:3','儿女是耶和华所赐的产业，','所怀的胎是他所给的赏赐。');
scene(166,167,'sunbeams',c=>{
  const {T,back}=c;c.floor(64,911);
  const p=c.actor(206,228,{beard:true,face:'neutral'});p.w(.15,330,1.65);
  const q=c.actor(841,213,{face:'look',f:-1,appear:T(166,'所有人')-.62});
  q.w(T(166,'所有人')-.1,683,1.95);p.p(T(166,'所有人')+.43,'give','smile');
  const title=c.note(489,118,'普遍恩典',T(166,'普遍')-.45,light,39);
  const day=T(167,'日头'),home=T(167,'家庭');c.off(title,day-.56,.81);
  c.sun(505,112,269,day-.41,1.71,.71);
  p.p(day,'open','look',.84,{head:-15});q.p(T(167,'歹人')-.63,'open','look',.83,{head:-13});
  const h=c.on(homeG(back,500,Y,1.36),home-.83,.8);h.lit(c.tl,home+.18);
  p.p(home-.18,'stand','smile',.83);q.p(home+.16,'stand','smile',.77);q.yes(c.end-1.22);
});
words(168,168,'luther',[168,'label','马丁·路德 · 大意'],[[168,'世上'],'quote','世上没有比一段好的婚姻'],[[168,'更可爱'],'quote','更可爱、更亲密、'],[[168,'更美好'],'quote','更美好的关系了。']);
scene(169,169,'study',c=>{
  const {p}=read(c,375,272);c.floor(135,826);
  p.p(c.T(169,'读完')-.43,{head:-2,lean:0},'smile',.75);p.yes(c.T(169,'读完')+.45);
  c.note(674,238,'三句话',c.T(169,'三句话')-1.16,GOLD,50);p.say(1.6,1.42);
});
words(170,171,'rainy',[170,'label','一 · 爱与被爱'],[[170,'放在人心里'],'line','这份渴望本身是好的。'],[[171,'像雾'],'quote','情欲像雾一样。'],[[171,'对方好'],'main','爱是为了对方好。'],[[171,'为了自己'],'main','情欲是为了自己。']);
bg(171,'sea');
// 14  沙漏里的一粒粒金砂转换成下半部的沙丘。“悔改”时只有人转身，时间仍向前。
scene(172,172,'oldman',c=>{
  const {T,back,tl}=c;c.floor(110,867);
  const p=c.actor(337,245,{f:-1,face:'neutral'});
  const go=T(172,'任凭'),silence=T(172,'沉默'),wait=T(172,'忍耐'),returning=T(172,'悔改');
  c.note(489,71,'二 · 忍耐',.05,light,30);
  const hourglass=group(back,692,267);c.on(hourglass,.21,.83);
  path(hourglass,'M-90 -128H90 M-90 128H90 M-86 -128V128M86 -128V128',wood,5);
  path(hourglass,'M-69 -122C-66 -15 -5 -25 -5 0C-5 25 -66 16 -69 122H69C66 16 5 25 5 0C5 -25 66 -15 69 -122Z',sky,2.7,'rgba(112,141,161,.12)');
  const top=path(hourglass,'M-60 -89H60Q51 -44 0 -6Q-51 -44 -60 -89','none',0,amber);
  c.move(top,.6,c.end-1.25,{scale:.18,svgOrigin:'0 -6'},'none');
  const pile=path(hourglass,'M-60 118Q0 27 60 118Z','none',0,amber);
  gsap.set(pile,{scaleY:.08,svgOrigin:'0 118'});c.move(pile,.71,c.end-1.45,{scaleY:1,svgOrigin:'0 118'},'none');
  for(let j=0;j<7;j++){
    const sand=c.on(dot(hourglass,0,-4,j%2?2.1:2.6,GOLD),.36+j*.09,.1);
    c.move(sand,.52+j*.09,.73,{y:114,x:(j%3-1)*3,repeat:16},'power1.in');
  }
  p.w(go-.83,190,1.89);p.p(silence-.52,'think','worry',.79);
  c.sun(678,256,224,wait-.67,1.36,.51);
  p.turn(tl,wait-.39,1,.65);p.w(wait+.37,299,1.19);p.p(returning-.62,'pray','content',.78,{head:12});
});
// 15  重现分流时的两条水线，终点逐渐画出两只相扣的圆环，屋檐在后方合上。
scene(173,173,'port',c=>{
  const {T,back}=c;const p=c.actor(204,218,{pose:'stand',face:'look'});
  c.floor(75,355);c.note(495,70,'三 · 堤岸',.09,light,30);
  const waterT=T(173,'江水'),bank=T(173,'堤岸'),marriage=T(173,'婚姻'),home=T(173,'家庭');
  const lines=['M353 301Q473 248 544 289L578 306','M347 341Q469 297 537 331L593 356'];
  lines.forEach((d,i)=>trace(c,d,waterT-.82+.16*i,1.31,water,3.8));
  p.p(waterT-.67,'point','look',.71);
  trace(c,'M339 268Q491 194 583 269 M343 375Q459 332 527 361',bank-.74,1.14,wood,3.3);
  trace(c,'M578 306A60 60 0 1 1 593 356A60 60 0 0 1 578 306',marriage-.68,1.63,GOLD,4.7);
  trace(c,'M593 356Q638 380 656 342A60 60 0 1 0 656 290A60 60 0 0 0 656 342',marriage-.37,1.79,amber,4.7);
  trace(c,'M503 239L682 108L866 235 M542 220V403H825V220',home+.13,2.03,light,3);
  p.p(home-.37,'open','happy',.77);c.sun(675,303,177,T(173,'给人')-.6,1.14,.6);p.p(c.end-1.72,'pray','content',.91);
});
question(174,175,'hands',[[175,'我现在'],'我现在心里最热的那一份爱，'],[[175,'对方好'],'是为了对方好，'],[[175,'我自己'],'还是为了我自己？']);
words(176,177,'study',[176,'label','下一讲 · 卷二第二章下'],[177,'quote','因为即使我们远离了你，'],[[177,'全能'],'quote','你的全能仍不离弃我们左右。']);
scene(178,179,'tolle',c=>{
  const {T}=c;c.floor(156,827);
  const {p}=read(c,407,275);lantern(c,687,290,.18,1.44);desk(c.back,574,782,304,Y);
  p.p(.2,{head:16,lean:7},'look',.67);p.say(.7,1.67,'neutral');
  p.p(T(178,'享乐')-.46,{head:21,lean:10},'worry',.77);
  p.p(T(178,'辛酸')-.57,{head:24,lean:15},'sad',.83);p.p(T(179)-.51,{head:1,lean:3},'smile',.8);
  p.say(T(179)+.04,.82,'smile');p.yes(c.end-.69,1,5);
});
