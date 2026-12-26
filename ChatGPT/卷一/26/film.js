// 第十八章 · 下。全片用 s31.json 的零基句序，动作时间均取自本人录音。
// 人物知道自己正在看谁，物件跟手走。淡入的说话者先看向听众，再开口。
const {desk,chair}=FIG;
const {winMoon,bedG,quiltG,crowdG}=FIG16H;
const {purseG,clockG,basinG,coinG,podiumG}=FIG17H;
const {crossG,homeG,cupH}=FIG22H;
const {porchG,scaleG,scrollT,cardT}=FIG25H;
const moss='#abc69f', pewter='#a29989', dark='#242328', cream='#f4e8cd';
const latin=(g,x,y,s,size=62,c=cream)=>text(g,x,y,s,{c,s:size,font:'Cormorant Garamond',wt:500,ls:'.02em'});
const tablet=(g,x,y,w,h,c=wood,b='#202129',radius=7)=>mk('rect',{x,y,width:w,height:h,rx:radius,stroke:c,'stroke-width':2.7,fill:b},g);
const sweep=(c,d,t,dur=.75,col=GOLD,stroke=3)=>{
  const p=AH.line(c.svg,d,{w:stroke,c:col,glow:false});
  AH.DRAW(c.tl,p,time(t),dur);return p;
};
function readWith(c,p,t,s=.66) {
  const g=bookH(p.root,s);p.hold(g,2,1,-5);
  c.on(g,t,.41);p.p(t,READ,null,.58);return g;
}
function purse(c,p,t) {
  const g=purseG(p.root,0,0,1.25);p.hold(g,1,0,26);c.on(g,t,.33);return g;
}
function handphone(c,p,t,i=1) {
  const g=group(p.root);
  tablet(g,-10,-34,22,39,sky,'#1f2d37',4);
  path(g,'M-5 -29 h11 M-6 -23 h8 M-5 -18 h11',sky,1.2);
  dot(g,1,0,1.8,cream);p.hold(g,i,0,0,13);return c.on(g,t,.35);
}
function wearingCrown(p){
  crown(p.headG,0,-p.HR*.87,p.HR*.86/22,{op:1});
}
function pressure(c,p,t,stays=1.65){
  const [x,y]=p.headAt(),s=group(c.svg,x-p.cur.f*p.HR*1.7,y-p.HR*1.04);
  path(s,'M-15 -9 Q-6 -8 -6 1 M5 13 Q6 5 15 4 M-15 4 Q-6 5 -6 14 M5 1 Q6 -8 15 -9',red,3);
  c.on(s,t,.17);c.off(s,t+stays,.38);p.shakeBody(c.tl,t,.67,.37,3);
}
function ear(c,p,t,d=.85){
  p.p(t,'face','worry',.46,{a1:21,e1:163,a2:-8,e2:178,head:10,lean:-6});
  p.shakeBody(c.tl,t+.4,d,.48,3.1);
}
const passages=[
  '主、天主，请你看、请你和经常一样耐心地看：人的子孙多么留心遵守前人说话时通行的有关文字字母的规律，却忽视你所传授的有关永生的永恒规律；以致一个通晓或教授读音规则的人，如果违反文法，把带有气音的homo读成没有气音的omo，比起自身为人，违反你的命令而仇视他人，更使人不快。',
  '这无异认为仇人本身比我憎恨仇人的怨毒之心更有害于我，或以打击别人而加给别人的损伤过于本身因仇视别人而内心所受的损伤。',
  '在我们心中，学问知识镌刻得一定不比“己所不欲，勿施于人”的良知更深。',
  '天主，唯一的伟大者，你深邃静穆地高居天上，你用永行不废的法律对违反者撒下惩罚性的愚昧：一个人，在群众围绕之中，当法官之前，热狂地企求雄辩的声誉，怀着最不人道的怨毒攻击仇人的时候，小心翼翼地注意着不要一时失口，说出“inter omines”，但绝不想到，由于内心的怒火，能把一个人从人群中剔出去。'
];
function page26(i,j,art,recap=false){
  book(i,i,art,'卷一 · 第十八章 · '+(recap?'通读':'第'+['十','十一','十二','十三'][j]+'句'),passages[j]);
}

// 回顾。把露怯和自得留在同一张脸上。
scene(0,1,'study',c=>{
  const {T,actor,tl,back,on,off,say,floor}=c;
  floor(120,867);
  const speaker=actor(368,290,{face:'look'}), listener=actor(723,264,{f:-1,face:'neutral',beard:true});
  const word=T(1,'说错'),blush=T(1,'脸红'),boast=T(1,'丑事'),proud=T(1,'得意洋洋');
  const b=readWith(c,speaker,.04);
  speaker.yes(.83,2,5);
  listener.w(.32,645,1.28);
  listener.p(T(1)-.3,'think','smile');speaker.say(word-.14,.55,'worry');
  const slip=say(505,65,146,405,129,'念错了',word+.12,red);
  listener.p(word+.32,'point','look',.46,{a1:97});
  off(b,blush-.58,.32);speaker.p(blush-.42,'face','sad',.65);
  speaker.blush(tl,blush-.24,.41);speaker.p(blush+.56,'bow','worry',.72);
  off(slip,boast-.95,.36);
  speaker.p(boast-.68,'stand','smile',.61,{a1:21,e1:105});
  speaker.say(boast-.08,1.13,'grin','talkh');speaker.gesture(tl,boast,1.08,.64,1.2);
  speaker.p(proud-.21,'open','laugh',.67,{lean:-8,head:-12,a1:106,a2:-69});
  listener.p(proud-.29,'cross','frown',.71);speaker.yes(proud+.48,1,7);
});
bg(1,'heretics');
scene(2,3,'prodigal',c=>{
  const {actor,T,tl,on,off,back,pulse,touch,floor}=c;
  floor(60,965);
  const p=actor(406,234,{face:'neutral'}),father=actor(221,294,{beard:true,appear:T(3)-.13,face:'smile'});
  const heart=T(2,'心走远'),start=T(3,'浪子'),give=T(3,'财物'),empty=T(3,'一无所有'),home=T(3,'回家');
  const house=on(homeG(back,125,Y,1.1),.06);house.lit(tl,home-.58);
  p.p(.18,'think','look',.71);p.w(T(2,'双足')-.27,589,1.92);
  const h=pulse(p,heart-.48);p.p(heart-.25,'stand','sad',.68,{head:21,lean:7});
  p.w(heart+.31,695,1.24);
  father.w(start-.48,290,1.23);
  p.w(start-.64,437,Math.max(1.52,give-start+.12));p.p(start+.32,'give','look',.72);
  father.p(give-1.23,'give','smile',.69);
  const bag=purse(c,father,give-1.7);
  off(bag,give,.12);const owned=purse(c,p,give+.02);
  father.yes(give+.13,1,5);p.p(give+.29,'carry','happy',.46);
  p.w(give+.62,666,Math.max(1.31,empty-give-.67),{amp:.8});
  off(owned,empty-.4,.46);p.p(empty-.54,'bow','worry',.6);off(h,empty-.44);
  father.p(empty-.21,'open','smile',.59);
  p.w(empty+.13,501,1.54);father.w(empty+.29,440,1.16);
  const embrace=Math.max(home,empty+1.57);
  p.p(embrace-.39,'hug','content',.76);
  father.p(embrace-.4,'hug','content',.76,{head:15,lean:10});
  touch(father,1,embrace-.36,c.end+.7,()=>[513,258],.46);
  touch(p,1,embrace-.41,c.end+.7,()=>[441,284],.55);
  c.sun(481,260,108,embrace,.98,.36);
});
words(4,6,'portrait',[4,'label','卷一 · 第十八章 · 下'],[[4,'第十句'],'line','第十句至第十三句'],[6,'key','人在乎的东西，常常是颠倒的。']);
bg(6,'narcissus');
words(7,7,'study',[7,'label','第十八章'],[7,'main','通读四句']);
['study','melencolia','hands','cicero'].forEach((art,j)=>page26(8+j,j,art,true));
scene(12,14,'athens',c=>{
  const {T,actor,floor,tl,back,on,say,off,note}=c;
  floor(95,918);
  const a=actor(321,281,{face:'neutral'}),b=actor(703,257,{f:-1,face:'smile'});
  const sound=T(12,'念错'),hear=T(12,'刺耳'),resent=T(12,'心里恨'),attack=T(13,'狠狠'),care=T(13,'小心翼翼');
  const teacher=on(podiumG(back,334,462,306,Y),0);
  a.p(T(12,'四句')-.13,'point','talk',.67,{a1:98});a.gesture(tl,.5,1.77,.67,1.04);
  a.p(sound-.68,'stand','look',.62,{a1:31,e1:84});a.say(sound-.31,.83,'worry');
  const wrong=say(496,112,160,367,154,'一个音？',sound,red);
  ear(c,b,hear-.31);a.sweat(tl,hear-.23);
  off(wrong,resent-.81,.47);b.p(resent-.61,'stand','neutral',.63);
  a.p(resent-.31,'tense','angry',.52);pressure(c,a,resent);
  b.turn(tl,T(12,'不觉得')-.08,1);b.w(T(12,'不觉得')+.2,798,1.22);
  b.p(T(13)-.37,'relax','neutral',.42);
  on(crowdG(back,487,918,362,8),T(13,'法庭')-.6,.8,.58);
  b.turn(tl,T(13,'法庭')+.03,-1,.52);
  a.p(attack-.43,'point','shout',.42,{lean:15,a1:98,ft1:31,ft2:-22});
  a.say(attack+.16,1.07,'frown','talkf');b.p(attack,'bow','worry',.78);
  a.p(care-.36,'think','look',.63);
  note(508,169,'人',T(13,'不把')-.21,GOLD,65);
  a.p(T(13,'不把')-.27,'point','neutral',.46,{a1:101});
  b.p(T(14)-.45,'stand','sad',.51,{head:14});a.p(T(14)-.07,'stand','neutral',.69);
  off(teacher,c.end-.68);
});
bg(13,'cicero');

// 第十句。眼睛朝着谁看，手又忙着做什么。
page26(15,0,'study');
scene(16,18,'hands',c=>{
  const {actor,T,floor,sun,tl,note,off}=c;
  floor(218,827);
  const p=actor(363,292,{pose:'carry',face:'look'});
  const ask=T(16,'请神看'),patient=T(16,'耐心'),able=T(17,'能忍'),again=T(18,'来看');
  p.p(ask-.49,'reachUp','look',.9,{a1:119,a2:104,head:-19});
  sun(719,104,196,ask-.36,1.69,.52);
  p.p(patient-.86,'kneelPray','content',1.04);
  const line=note(666,245,'耐心地看',patient-.39,PAPER,41);
  p.p(T(17)+.1,{head:-15,lean:4},'look',.93);p.yes(able-.21,1,5);
  off(line,T(18)-.4);
  note(681,244,'能忍的神',T(18)-.05,GOLD,42);
  p.p(again-.44,'kneelUp','look',.9,{a1:108,a2:88,head:-22});
  p.p(T(18,'颠倒')-.7,'kneelPray','worry',.82);
});
bg(17,'sunbeams');
paired(19,20,'geographer','人对什么认真？',[[19,'文字'],'文字、读音的规矩','留心遵守',19],[[20,'永生'],'永生的永恒规律','却忽视了',[20,'不认真']]);
scene(21,22,'sermon',c=>{
  const {actor,back,tl,T,on,floor,touch}=c;
  floor(89,925);
  const host=actor(207,275,{veil:true,beard:true,face:'look'}),guest=actor(682,292,{f:-1,pose:'sit',face:'smile'});
  chair(back,guest,682,Y,-1);desk(back,524,624,312,Y);
  const bread=group(guest.root);
  oval(bread,0,0,15,10,'#efcb8e',2,'#886039');
  path(bread,'M-6 -8 l4 7 M1 -9 l5 7',cream,2);
  guest.hold(bread,1,0,-6);
  const wash=T(22,'洗手'),meal=T(22,'吃饭'),ask=T(22,'质问');
  on(basinG(back,378,Y),0);
  host.w(.18,296,1.25);host.p(T(21,'法利赛人'),'cross','frown',.64);
  guest.p(.29,'sit','smile',.52,{head:25,a1:39,e1:34});
  touch(guest,1,0,meal-.37,()=>[604,305]);
  host.p(wash-1.16,'point','look',.69,{a1:55,lean:16,head:18});
  host.p(wash-.23,'point','angry',.53,{lean:20,a1:34,head:29});
  guest.p(meal-.61,'sit','content',.58,{a1:33,e1:122,head:19});
  touch(guest,1,meal-.56,ask+.03,()=>[652,259],.48);
  host.w(meal+.09,445,1.03);
  host.p(ask-.41,'point','frown',.37,{a1:91,lean:11});
  host.say(ask,.76,'frown','talkf');guest.p(ask-.19,'sit','wow',.84,{head:-6});
});
bg(22,'breakfast');
verse(23,23,'bible','马可福音 7:8','你们是离弃神的诫命，','拘守人的遗传。');
scene(24,24,'oldman',c=>{
  const {T,actor,back,tl,on,off,floor}=c;
  floor(98,921);
  const son=actor(385,289,{pose:'carry',face:'neutral'}),dad=actor(721,257,{beard:true,f:-1,pose:'sit',face:'look'});
  chair(back,dad,721,Y,-1);
  const honour=T(24,'孝敬父母'),excuse=T(24,'找理由');
  const scroll=on(scrollT(back,470,69,'人的遗传',{s:29}),0);
  son.p(.23,'pointUp','look',.77,{head:-22});son.yes(1.24);
  const gift=purse(c,son,honour-.77);
  off(scroll,honour-.96);
  c.note(512,86,'当孝敬父母',honour-.49,GOLD,38);
  son.w(honour-.9,564,1.54);son.p(honour-.39,'give','neutral',.82);
  dad.p(honour-.1,'sit','smile',.62,{a1:70,e1:17,lean:13});
  son.p(excuse-.49,'carry','worry',.58);son.w(excuse+.07,366,1.71);
  dad.p(excuse+.14,'sit','sad',.87,{lean:10,head:20,a1:16,e1:27});off(gift,c.end-.41);
});

// 巧思一。「丢掉」前 h 是同一个词的一部分。送气时只让 h 的笔画随气流散去，
// 其余三个字母原地不动，留足时间让人看清少了什么。
scene(25,26,'g_school',c=>{
  const {T,actor,tl,back,svg,floor,on,off,note,move,follow}=c;
  floor(93,932);
  const teacher=actor(129,298,{beard:true,face:'neutral'});
  const person=T(25,'人'),start=T(25,'开头'),air=T(25,'送气'),lost=T(26,'丢掉'),read=T(26,'念成');
  tablet(back,358,81,530,257,wood,'#172927',5);
  path(back,'M350 338 H896 M403 338 L380 420 M843 338 L866 420',wood,5);
  path(back,'M388 328 h38 M431 328 h20',cream,5);
  teacher.w(.1,268,1.46);teacher.p(person-.61,'point','smile',.73,{head:-6,a1:93});
  note(618,302,'人',person-.51,cream,36);
  const h=on(group(svg),person-.08,.35),tail=on(group(svg),person+.02,.4);
  // 教室黑板上的有衬线粉笔字。单独画四个拉丁字母，保证换字体后间距不变。
  const stems=[
    'M459 138 L474 133 V236 M461 236 H489',
    'M474 181 C491 157 524 163 524 193 V236 M512 236 H539'
  ];
  const strokes=stems.map(d=>path(h,d,GOLD,5.5));
  path(tail,'M627 169 L639 166 V236 M626 236 H652 M639 185 C648 160 676 160 676 185 V236 M666 236 H686 M676 185 C687 160 713 160 713 185 V236 M703 236 H726',cream,5.2);
  [583,768].forEach(x=>oval(tail,x,202,28,35,cream,5.4));
  teacher.say(person+.34,.76,'neutral');
  const accent=sweep(c,'M451 252 Q494 248 540 252',start-.18,.63,GOLD,3.4);
  teacher.p(start-.43,'reach','look',.72,{a1:88,e1:10,head:1});
  const puff=(at,opacity)=>{
    [-1,0,1].forEach((q,j)=>{
      const curve=path(svg,'M319 '+(167+q*5)+' q28 '+(q*8)+' 56 '+(q*12)+' t64 '+(q*11),GOLD,1.9);
      on(curve,at+j*.055,.24,opacity);move(curve,at+j*.055,.81,{x:34,y:-5},'sine.out');
      off(curve,at+.39+j*.055,.45);
    });
  };
  puff(air-.22,.8);teacher.say(air-.26,.47,'smile');
  teacher.p(T(26)-.07,'think','neutral',.67);
  teacher.p(lost-1.39,'point','look',.75,{a1:95,head:-8});
  teacher.say(lost-.96,.56,'look');puff(lost-1.04,.96);
  off(accent,lost-.37,.41);off(h,lost-.36,.58);
  strokes.forEach((e,k)=>{
    const n=26,len=e.getTotalLength();
    for(let i=0;i<n;i++){
      const {x,y}=e.getPointAtLength((i+.5)/n*len);
      const phase=(n-i)/n,delay=.27*phase+.06*k;
      const p=dot(svg,0,0,1.62+(i%5)*.28,i%3?GOLD:cream);
      on(p,lost-.4+delay,.16,.9);off(p,lost+.11+delay,.7);
      follow(p,t=>{
        const u=clamp((t-lost+.34-delay)/1.13);
        return [x+(24+(i%6)*8)*Math.sin(u*Math.PI)+83*u,
                y-(43+60*(1-phase)+i%3*6)*u+Math.sin(7*u+i*.5)*u*17,0,1-.76*u];
      });
    }
  });
  teacher.p(lost-.17,'relax','look',.66,{head:-14});
  teacher.p(read+.13,'point','neutral',.65,{a1:86});teacher.say(read+.4,.57,'neutral');
  sweep(c,'M552 251 Q666 247 801 252',read+.15,.77,PAPER,3.1);
});
scene(27,28,'schoolmistress',c=>{
  const {T,tl,actor,child,floor,on,off,svg}=c;
  floor(60,950);
  const a=actor(241,290,{beard:true,face:'smile'}),b=child(588,212,{f:-1,face:'look'}),d=child(789,230,{f:-1,dress:true,face:'neutral'});
  const correct=T(27,'要是'),slip=T(27,'念成'),react=T(27,'刺耳'),shame=T(27,'丢人'),hate=T(28,'去恨'),normal=T(28,'反而');
  const book=readWith(c,a,.08);
  b.yes(.42);d.p(.36,'think','look',.6,{head:-11});
  a.p(correct-.32,{head:0,a1:69,e1:27},'smile',.51);
  a.say(correct+.18,.72,'smile');
  const first=on(latin(svg,472,120,'homo',66),correct-.09);
  off(first,slip-.44,.29);const last=on(latin(svg,472,120,'omo',66,red),slip-.07);
  a.say(slip+.14,.78,'look');b.p(slip+.47,'tense','wow',.41);
  ear(c,b,react-.46);ear(c,d,react-.2,.64);
  a.sweat(tl,shame-.3);a.blush(tl,shame-.06);a.p(shame-.55,'bow','worry',.68);
  off(last,T(28)-.45);off(book,T(28)-.24);
  a.p(T(28),'stand','neutral');b.p(T(28)+.09,'relax','neutral',.69);d.p(T(28)+.33,'stand','smile',.64);
  a.w(T(28,'自己'),393,1.68);a.p(hate-.91,'tense','frown',.71);
  a.p(hate-.2,'point','angry',.48,{a1:71,lean:11});pressure(c,a,hate+.28);
  b.p(hate-.04,'bow','sad',.76);b.w(hate+.75,651,1.02);
  d.p(normal-.49,'shrug','neutral',.64);d.w(normal+.7,896,1.38);
  a.p(normal+.32,'cross','frown',.76);b.p(normal+.83,'stand','sad',.81,{head:25});
});
bg(28,'g_rome');
words(29,30,'narcissus',[29,'label','同一个“人”'],[[29,'小心'],'line','把“人”这个字念对，'],[[29,'一点都不在乎'],'answer','却不在乎自己正在恨一个人。']);

// 口音与评论。两人面对面，随后转向手机，不换说话者。
scene(31,31,'cafe',c=>{
  const {T,actor,floor,say,tl,on,off,back,note}=c;
  const a=actor(253,267,{face:'smile'}),b=actor(713,282,{f:-1,face:'neutral',hair:true});
  const plane=T(31,'飞机'),ash=T(31,'灰机'),milk=T(31,'牛奶'),liu=T(31,'流奶'),laugh=T(31,'会笑'),web=T(31,'网上'),fix=T(31,'纠正'),turn=T(31,'转过身'),insult=T(31,'最难听');
  floor(105,930);a.w(.03,332,1.23);a.p(plane-.68,'pointUp','look',.73);
  const first=say(485,92,156,365,158,'灰机',ash-.22);
  a.say(ash-.21,.54,'smile');b.p(ash+.28,'think','look');
  off(first,milk-.33,.24);a.p(milk-.15,'carry','smile',.62);
  const second=say(485,92,156,365,158,'流奶',liu-.21);
  a.say(liu-.16,.61,'smile');b.p(laugh-.39,'stand','laugh',.58,{head:-14,lean:-8,a1:14,e1:89});
  b.shakeBody(tl,laugh-.08,.89,.61,3.6);off(second,web-.24);a.p(laugh+.09,'bow','worry',.66);
  b.p(web-.52,'carry','neutral',.63,{head:21,a1:43,e1:74});
  handphone(c,b,web-.34);a.p(web+.1,'stand','neutral',.7);
  const g=on(group(back),web+.27);tablet(g,374,48,296,91,pewter,dark,12);
  [0,1,2].forEach((j)=>{
    note(443+78*j,107,'的地得'[j],fix-.14+j*.38,PAPER,37,g);
    b.p(fix-.14+j*.48,{a2:48,e2:76},'neutral',.18);
    b.p(fix+.07+j*.48,{a2:32,e2:96},'neutral',.24);
  });
  const line=sweep(c,'M421 118 H622',fix+.5,1.24,red);
  off(line,turn-.65);off(g,turn-.56);
  b.turn(tl,turn-.14,1,.52);b.p(turn+.58,'carry','frown',.69,{head:18});
  a.p(turn+.11,'carry','look',.57,{head:16});handphone(c,a,turn+.14);
  b.p(insult-.26,'carry','angry',.39,{lean:11,head:16});
  b.gesture(tl,insult,.87,.31,1.5);
  const harsh=say(520,100,179,676,161,'……！',insult+.02,red,'shout');
  a.p(insult+.45,'carry','sad',.69,{head:29,lean:9});off(harsh,c.end-.47,.38);
});
scene(32,32,'mill',c=>{
  const {T,actor,back,on,off,tl,floor,note}=c;
  floor(92,920);
  const b=actor(725,294,{f:-1,beard:true}),j=actor(229,268,{face:'look',pose:'carry'});
  const word=T(32,'错别字'),anger=T(32,'发火'),yet=T(32,'可是'),out=T(32,'排挤'),common=T(32,'正常');
  const board=on(group(back),0);tablet(board,342,88,296,188,wood,'#292f37');
  path(board,'M490 277 V420 M442 419 H539 M337 81 H643',wood,4);
  note(490,198,'会义纪要',word-1.56,cream,36,board);
  j.p(.35,'point','smile',.57,{a1:98});j.say(.6,1.22);
  b.p(.42,'cross','neutral',.67);b.p(word-.39,'point','frown',.42,{a1:100,lean:9});
  const proof=sweep(c,'M467 160 C433 155 437 217 472 211 C504 207 501 154 463 159',word,.38,red);
  b.say(anger-.36,1.11,'angry','talkf');pressure(c,b,anger-.27);
  j.p(anger-.44,'bow','sad',.65);j.sweat(tl,anger+.1);
  off(board,yet-.18);off(proof,yet-.18);
  b.w(yet+.12,413,Math.max(1.64,out-yet-.14));
  b.p(out-.32,'point','frown',.4,{lean:12,a1:96});j.w(out+.03,80,1.29);j.p(out+.68,'bow','sad',.7);j.fade(tl,out+1.26,0,.82);
  b.p(out+.72,'stand','neutral',.64);b.turn(tl,out+1.45,1);
  const groupOn=on(crowdG(back,580,884,363,6),out+.21,.56,.72);
  b.p(common-.87,'shrug','smile',.73);b.yes(common-.04,1,6);
});

// 经文和示意图照应。筛子、杯和骆驼作大小对照，二者不可同时当成实物吞食。
function gnat(c,x,y,t){
  const wing=group(c.svg);path(wing,'M0 0 Q-17 -22 -15 -5 Q-13 2 0 0 Q12 -18 13 -6 Q14 2 0 0',sky,1.7,'#506c7d');
  dot(wing,0,0,4,cream);path(wing,'M-1 3 l-6 4 M-3 0 l-7 -2 M1 3 l5 5',cream,1.5);
  c.on(wing,t,.32);const m=mover(wing,x,y);
  c.move(wing.firstChild,t,.1,{scaleX:.31,svgOrigin:'0 0',yoyo:true,repeat:Math.round((c.end-t)*9)});
  return {g:wing,m};
}
function camel(c,x,y,s,t){
  const g=c.on(group(c.svg,x,y,0,s),t);
  path(g,'M-78 -73 C-74 -100 -62 -108 -51 -111 Q-28 -160 -6 -110 C32 -110 38 -80 52 -109 L65 -164 Q64 -179 80 -179 L89 -190 L94 -177 Q116 -172 125 -158 L129 -146 Q119 -139 96 -148 Q92 -120 87 -94 Q79 -51 54 -50 L45 -12 L53 -5 L37 -4 L30 -51 L5 -50 L0 -10 L8 -4 L-8 -4 L-12 -48 L-30 -52 L-51 -9 L-45 -4 L-62 -4 L-55 -60 L-72 -17 L-68 -4 L-86 -4 L-88 -50 Z',GOLD,3,'#735535');
  path(g,'M-74 -94 Q-97 -86 -104 -55 L-105 -49 M113 -149 L127 -148 M62 -133 Q73 -121 92 -124',GOLD,3);
  dot(g,98,-163,3,cream);return g;
}
scene(33,33,'bible',c=>{
  const {actor,T,floor}=c;floor(116,881);
  const m=T(33,'蠓虫'),d=T(33,'骆驼'),p=actor(521,268,{f:-1,face:'look'});
  p.p(.41,'think','neutral');const insect=gnat(c,195,240,m-.4);
  insect.m.to(c.tl,m,.72,{x:283,y:181});insect.m.to(c.tl,m+.72,.76,{x:347,y:210});
  p.p(m-.27,'point','look',.73,{a1:78,lean:20,head:4});
  const beast=camel(c,757,Y,1.18,d-.61);
  p.turn(c.tl,d-.45,1,.52);p.p(d+.05,'shrug','wow',.73);
});
together(33,'马太福音 23:24','你们这瞎眼领路的，蠓虫你们就滤出来，','骆驼你们倒吞下去。');
scene(34,35,'pitcher',c=>{
  const {T,tl,actor,floor,back,svg,touch,on,off}=c;floor(87,924);
  const p=actor(256,311,{face:'look'}),filter=T(35,'滤了'),again=T(35,'又滤'),d=T(35,'骆驼');
  const insect=gnat(c,489,98,.1);insect.m.to(tl,.16,1.4,{x:597,y:136,r:14});insect.m.to(tl,1.55,1.12,{x:533,y:100,r:-22});
  p.p(.3,'point','look',.83,{a1:106,head:-12});p.p(T(34,'飞虫')-.64,'think','neutral');
  desk(back,364,543,335,Y);
  const glass=on(group(svg,465,330),T(35)-.51);
  path(glass,'M-35 -77 L-27 0 H27 L35 -77 Z',sky,3.1,'#243344');
  path(glass,'M-29 -39 Q0 -44 29 -39',sky,2.6);
  const sieve=on(group(svg),filter-1.31,.4);
  path(sieve,'M-102 -1 H42 M-41 1 Q-32 46 0 46 Q32 46 41 1 M-27 4 L-4 43 M-8 4 L12 41 M18 4 L28 29 M-19 36 L-5 4 M-3 43 L15 5',pewter,2.8);
  const m=mover(sieve,465,173);m.to(tl,filter-.8,.72,{y:201});m.to(tl,filter,.46,{x:450,y:195});m.to(tl,again-.16,.47,{x:476,y:198});m.to(tl,again+.35,.59,{x:463,y:175});
  p.p(filter-1.49,'reach','neutral',.58,{lean:14,head:7});touch(p,1,filter-1.3,d-.67,()=>[m.st.x-101,m.st.y],.35);
  insect.m.to(tl,filter-1.14,1.17,{x:469,y:229});insect.m.to(tl,again-.13,.49,{x:480,y:231,r:20});
  for(let n=0;n<5;n++){const k=filter-.13+n*.21;
    const drop=on(dot(svg,461+4*(n%3),238,3.5,sky),k,.08);c.move(drop,k,.36,{y:54},'power1.in');off(drop,k+.33,.13);}
  p.yes(again+.08,1,5);
  off(sieve,d-.9);off(insect.g,d-.82);
  const b=camel(c,736,Y,1.6,d-.94);
  p.p(d-.86,'stand','wow',.63,{head:-11,lean:-6});p.p(d+.03,'shrug','worry',.64,{head:-6});
  c.note(746,74,'倒吞下去',d+.2,GOLD,35);
});

// 第十一句。先用两个问句梳理因果，再把“受伤”的视线从别人身上引回自己。
page26(36,1,'melencolia');
words(37,38,'philosopher',[37,'label','第十一句'],[[37,'再往深里'],'line','这种颠倒，还能再往深里想。'],[38,'key','恨，究竟伤了谁？']);
words(39,39,'rainy',[39,'label','第一件'],[[39,'仇人'],'line','伤我更深的，是仇人，'],[[39,'我恨他'],'answer','还是我恨他的那颗心？']);
words(40,41,'narcissus',[40,'label','第二件'],[[40,'打击别人'],'line','我打击别人，别人受的伤，'],[[40,'自己心里'],'answer','比我心里受的伤更重吗？'],[[41,'正好反过来'],'key','正好反过来。']);
scene(42,42,'vanitas',c=>{
  const {T,actor,svg,on,off,floor,tl,note,pulse}=c;
  floor(123,866);
  const p=actor(494,302,{face:'worry'});
  const body=T(42,'身体'),cash=T(42,'钱'),name=T(42,'名声'),hate=T(42,'恨'),soul=T(42,'灵魂');
  p.p(body-.72,'crossF','worry',.63,{head:12,lean:4});
  const a=note(245,143,'身体',body-.27,sky,35),b=note(212,236,'钱财',cash-.23,sky,35),d=note(246,329,'名声',name-.19,sky,35);
  const purse=on(purseG(svg,307,225,1.17),cash-.1);
  p.p(cash-.18,'carry','sad',.63,{head:18});p.turn(tl,name-.24,-1,.37);p.p(name+.06,'reach','worry',.72);
  [a,b,d,purse].forEach((g,n)=>off(g,hate-.87+n*.12,.51));
  p.turn(tl,hate-.92,1,.39);p.p(hate-.48,'tense','angry',.59);const h=pulse(p,hate-.43,19);
  c.touch(p,1,hate-.07,c.end+.4,()=>p.chestAt(p.st),.41);
  p.p(soul-.95,'bow','sad',.87,{head:23,lean:17});
  note(726,214,'灵魂',soul-.84,red,47);
});
scene(43,43,'vanitas',c=>{
  const {T,actor,floor,svg,on,tl,move,touch}=c;floor(119,910);
  const p=actor(304,304,{pose:'carry',face:'frown'}),other=actor(734,268,{f:-1,face:'neutral'});
  const sip=T(43,'喝下'),hope=T(43,'指望'),fall=T(43,'倒下');
  const cup=on(cupH(p.root,'#a4b880',cream),.23);p.hold(cup,1);
  p.p(T(43,'怨恨')-.28,'carry','angry',.58,{a1:57,e1:64,head:7});
  c.note(444,194,'怨恨',T(43,'怨恨')-.21,moss);
  p.p(sip-.92,'carry','frown',.96,{head:-8,a1:54,e1:95});
  touch(p,1,sip-1.12,sip+1.26,()=>[339,181],.64);
  p.p(sip-.05,{lean:-5,head:-13},'look',.54);
  move(cup.lq,sip,.68,{opacity:0});p.p(sip+.86,'carry','worry',.61,{head:17});
  p.p(hope-.29,'point','look',.63,{a1:31,e1:80,a2:94,e2:5});
  other.turn(tl,hope+.15,1);other.w(hope+.68,867,1.57);
  p.p(fall-.71,'hugKnees','sad',1.12,{head:24});p.shakeBody(tl,fall-.16,.76,.49,3.5);
});
scene(44,45,'bedroom',c=>{
  const {T,actor,tl,svg,back,floor,on,off,move}=c;floor(75,948);
  const lie=T(44,'躺在床上'),again=T(44,'放一遍'),far=T(45,'调走'),awake=T(45,'睡不着');
  const victim=actor(416,285,{face:'neutral'}),colleague=actor(727,249,{f:-1,face:'frown'});
  const desk1=on(podiumG(back,499,646,293,Y),.12);
  const t=T(44,'陷害');victim.p(.31,'carry','smile');colleague.p(t-1.07,'point','frown',.52,{lean:14,a1:92});
  colleague.say(t-.86,1.04,'neutral','talkf');victim.p(t-.25,'tense','wow',.42);
  victim.p(t+.48,'bow','sad',.64);off(desk1,lie-1.71);
  colleague.fade(tl,lie-1.73,0,.61);
  on(winMoon(back,197,179,161,134),lie-1.54,.9);
  on(bedG(back,259,659,340,Y),lie-1.34,.68);
  victim.p(lie-1.28,'sit','tired',.68,{y:340,x:434});
  victim.p(lie-.55,'lie','sleep',.91,{y:307,x:434,a1:64,e1:45,a2:73,e2:39});
  const quilt=on(quiltG(svg,367,639,340),lie-.09,.62);
  const clock=clockG(back,749,179,51);on(clock.g,lie+.37);
  move(clock.hand,lie+.78,c.end-lie-.88,{rotation:920,svgOrigin:clock.o},'none');
  const memory=FIG.bubble(svg,492,133,242,128,351,258,{kind:'think',c:pewter});POP(tl,memory,again-1.46,.42);
  const m=person(memory.inner,{x:537,y:176,h:87,f:-1,face:'frown',w:2.5}),r=person(memory.inner,{x:459,y:176,h:87,face:'worry',w:2.5});
  m.pose(tl,again-1.14,'point',.44);m.gesture(tl,again-.72,.8,.5);
  r.pose(tl,again-.71,'bow',.68);victim.p(again-.87,{head:24},'worry',.72);
  m.pose(tl,again+.19,'stand',.37);r.pose(tl,again+.08,'stand',.42);
  m.pose(tl,again+.65,'point',.38);r.pose(tl,again+.89,'bow',.52);
  off(memory,far-.77,.78);
  colleague.set(tl,far-.95,{x:791,f:1,y:Y});colleague.p(far-.91,'relax','smile',.13);
  colleague.show(tl,far-.64,.43);colleague.w(far-.53,947,1.95);colleague.fade(tl,far+.61,0,1.07);
  victim.face(tl,far+.42,'tired');victim.p(awake-1.15,{lean:-70,head:20},'worry',.81);off(quilt,awake-.57,.42);
  victim.p(awake-.48,'hugKnees','sad',.99,{x:390,y:341,lean:16,head:21});victim.p(awake+.75,{lean:24,head:26},'tired',.86);
});
bg(45,'starry');

// 两个旧约故事。听歌、眼神和掷枪连在一起，木架那一幕只留空架与落下的帽子。
scene(46,47,'samuel',c=>{
  const {T,actor,tl,floor,on,back}=c;floor(88,913);
  const king=actor(207,259,{beard:true,pose:'cross',face:'smile'});wearingCrown(king);
  const boy=actor(818,217,{f:-1,face:'look',appear:T(47)-.48});
  king.yes(.69,2,5);const encounter=T(47,'打败'),sing=T(47,'唱歌'),first=T(47,'扫罗'),next=T(47,'大卫',1);
  boy.w(encounter-.93,710,1.41);boy.p(encounter+.4,'bow','content',.57);
  [403,525].forEach((x,i)=>{
    const a=actor(x,213+i*13,{veil:true,dress:true,face:'smile',appear:sing-1.34+i*.24});
    a.p(sing-.79+i*.1,'carry','happy',.54,{head:-5,a1:89,a2:51});
    a.say(sing-.24,Math.max(.71,c.end-sing-.32),'smile','talkh');
    a.gesture(tl,sing+.03,Math.max(.86,c.end-sing-.46),.42,.89);
    a.turn(tl,next-.44+i*.21,1,.44);
  });
  king.p(first-.21,'stand','happy',.57,{head:-8});king.yes(first+.32,1,5);
  king.p(next-.21,'tense','look',.57);boy.p(next-.49,'stand','smile',.65);boy.yes(next+.21);
});
together(46,'撒母耳记上 18:7','扫罗杀死千千，大卫杀死万万。');
bg(47,'david');
scene(48,49,'david',c=>{
  const {T,actor,floor,tl,back,on}=c;floor(128,862);
  const king=actor(319,292,{beard:true,face:'neutral'});wearingCrown(king);
  const boy=actor(700,246,{f:-1,face:'smile'});
  const envy=T(48,'很不是滋味'),look=T(49,'怒视');
  king.p(.09,'think','look',.79);king.p(envy-.34,'tense','worry',.74);
  boy.w(.17,631,1.03);boy.p(envy-.27,'bow','content',.83);
  boy.p(T(49)-.5,'stand','neutral',.74);boy.w(T(49)+.51,762,1.76);
  king.p(T(49)+.28,'cross','frown',.65);
  king.p(look-.54,'tense','angry',.52,{lean:10,head:-2});pressure(c,king,look);
  king.w(look+.18,381,1.04);
});
together(48,'撒母耳记上 18:9','从这日起，扫罗就怒视大卫。');
scene(50,51,'sierra',c=>{
  const {actor,T,back,svg,on,off,tl,floor}=c;floor(54,958);
  const k=actor(207,260,{beard:true,face:'frown'}),b=actor(681,225,{f:-1,face:'smile'});
  wearingCrown(k);
  const lift=T(50,'拿枪'),throwAt=T(50,'刺死'),army=T(50,'带着兵'),run=T(50,'追杀'),alive=T(51,'活着'),ruin=T(51,'毁掉');
  k.p(.09,'cross','frown',.41);
  const spear=group(k.root);path(spear,'M-98 0 H109',wood,4.3);path(spear,'M109 -8 L142 0 L109 8 Z',cream,2,pewter);
  k.hold(spear,1,0,0,-8);on(spear,lift-1.06,.29);
  k.p(lift-.84,'stand','angry',.65,{a1:-66,e1:207,a2:91,lean:-9});k.p(throwAt-.33,'point','shout',.4,{a1:93,lean:19,ft1:25});
  const [x,y]=k.handAt(1),flight=on(spear.cloneNode(true),throwAt,.03);svg.appendChild(flight);
  const arrow=mover(flight,x,y,-6);off(spear,throwAt,.04);arrow.to(tl,throwAt,.65,{x:1001,y:212,r:7},'none');off(flight,throwAt+.53,.18);
  b.p(throwAt-.13,'squat','wow',.43,{lean:42,head:14});b.p(throwAt+.61,'stand','worry',.66);
  const hills=on(group(back),army-.31,.73,.56);
  path(hills,'M40 350 L210 143 L326 251 L499 77 L688 276 L794 143 L963 336',pewter,3);
  path(hills,'M444 133 L482 122 L501 138 L521 125 L556 139',sky,2.4);
  const troops=[66,146].map((x,i)=>{
    const p=actor(x,191+8*i,{face:'neutral',appear:army+.09*i});
    p.w(army+.21+i*.22,x+217,2.07);p.fade(tl,alive-.64+i*.24,0,.77);return p;
  });
  k.p(army-.08,'tense','angry',.42);k.w(army+.16,488,2.39);
  b.w(army+.36,862,2.28);b.p(run-.16,'relax','worry',.48,{lean:14});
  b.p(alive-.61,'stand','content',.69,{head:-16});b.turn(tl,alive+.16,-1);c.sun(837,142,117,alive-.18,.99,.39);
  k.p(alive-.92,'bow','tired',.81);k.sweat(tl,alive+.12);
  k.p(ruin-1.19,'kneel','worry',.84,{lean:14,head:11});
  k.p(ruin-.11,'kneel','sad',.92,{lean:38,head:20,a1:12,e1:36});k.fade(tl,c.end-1.61,.48,1.17);
});
bg(51,'sunset');
function gate26(c,t=0) {
  return c.on(porchG(c.back,547,910,135,Y,3),t,.69,.74);
}
function minister26(c,x,t=0) {
  const p=c.actor(x,271,{beard:true,face:'smile',appear:t});
  const cap=group(p.headG);
  path(cap,'M-29 -23 L-17 -53 H17 L29 -23 Z M-27 -22 H27',wood,3,'#614b42');dot(cap,0,-36,5,GOLD);
  p.cap=cap;return p;
}
scene(52,54,'solomon',c=>{
  const {actor,on,off,tl,T,back,svg,floor}=c;floor(66,935);
  const m=minister26(c,261),wealth=T(53,'有钱'),status=T(53,'有地位'),meet=T(54,'末底改'),stay=T(54,'不肯'),angry=T(54,'恼怒');
  m.w(.28,395,1.69);m.p(T(53)-.28,'cross','grin',.69,{head:-12});
  const g=on(group(back),wealth-.4);purseG(g,182,316,2).setAttribute('opacity','1');
  for(let k=0;k<4;k++)on(coinG(g,224+k*19,327,10),wealth+k*.11,.27);
  const column=on(scrollT(back,702,194,'波斯王的宠臣',{s:28}),status-.25);
  m.p(status+.19,'open','happy',.84);m.yes(status+1.06,1,7);
  off(g,T(54)-.9);off(column,T(54)-.61);
  gate26(c,T(54)-.32);
  const seated=actor(629,242,{f:-1,beard:true,pose:'sit',face:'neutral',appear:meet-.61});
  const seat=chair(back,seated,629,Y,-1);on(seat,meet-.61,.42,.77);
  m.w(T(54)-.21,458,1.12);m.p(meet+.09,'point','look',.47,{a1:69});
  seated.p(stay-.39,'sit','neutral',.73,{lean:0,head:-4});
  m.p(stay+.43,'tense','frown',.57);m.p(angry-.49,'point','angry',.54,{lean:16});pressure(c,m,angry-.15);
});
bg(54,'g_milan');
scene(55,55,'solomon',c=>{
  const {T,tl,back,actor,svg,on,off,floor}=c;
  floor(83,914);const m=minister26(c,262);
  const see=T(55,'看见'),sit=T(55,'朝门'),loss=T(55,'无益');
  const riches=[148,203,258].map((x,j)=>on(purseG(back,x,392-j%2*18,1.2),.24+j*.19));
  m.w(.12,364,1.37);m.p(.62,'tense','angry');m.say(.78,1.06,'frown','talkf');
  gate26(c,see-.37);
  const p=actor(650,226,{pose:'sit',beard:true,f:-1,face:'neutral',appear:see+.05});
  on(chair(back,p,650,Y,-1),see+.04,.47,.79);
  m.p(see-.23,'point','frown',.68,{lean:12,a1:82});m.say(see+.13,1.64,'frown','talkf');
  p.p(sit-.28,'sit','neutral',.67,{head:-7});
  m.turn(tl,sit+.41,-1,.53);m.p(sit+.84,'open','worry',.77,{a2:-57,a1:66,head:15});
  riches.forEach((g,i)=>off(g,loss-1.19+.24*i,.69));m.p(loss-.81,'bow','sad',.92);
});
together(55,'以斯帖记 5:13','只是我看见犹大人末底改坐在朝门，','这一切就与我无益。');
scene(56,56,'expulsion',c=>{
  const {T,actor,tl,svg,back,floor,on,off}=c;floor(133,879);
  const m=minister26(c,305),rise=T(56,'很高'),mark=T(56,'末底改'),last=T(56,'最后'),own=T(56,'他自己');
  m.p(.09,'pointUp','grin',.73);
  const beam=sweep(c,'M617 420 V80 H825 M617 147 L684 80',rise-.63,1.4,wood,7);
  path(back,'M588 419 H648',wood,5);m.p(rise+.53,'stand','smile',.73,{head:-23,a1:125});
  const who=c.note(728,237,'末底改？',mark-.23,sky,33);
  m.w(mark+.11,473,1.87);m.p(last-.65,'point','smile',.71,{head:-11});off(who,last-.2);
  m.p(last+.18,'tense','wow',.62,{lean:-9});m.fade(tl,own-.94,0,.69);
  const cap=on(m.cap.cloneNode(true),own-.96,.52);svg.appendChild(cap);
  const shadow=mover(cap,474,164,-4);
  shadow.to(tl,own-.78,.71,{x:529,y:398,r:108},'power1.in');
  shadow.to(tl,own-.07,.28,{x:532,y:389,r:125},'sine.out');
  shadow.to(tl,own+.21,.27,{x:535,y:393,r:116},'sine.in');
  c.note(720,241,'哈曼自己',own-.46,red,38);
});
verse(57,57,'angelus','箴言 14:30','心中安静是肉体的生命；','嫉妒是骨中的朽烂。');
verse(58,58,'bible','希伯来书 12:15','又要谨慎，恐怕有人失了神的恩；','恐怕有毒根生出来扰乱你们，','因此叫众人沾染污秽。');
words(59,59,'dawn',[59,'label','饶恕人'],[[59,'第一个'],'line','第一个得释放的，'],[[59,'常常'],'key','常常是饶恕的人自己。']);
words(60,61,'abbey',[60,'label','荷兰'],[[60,'彭柯丽'],'main','彭柯丽'],[[61,'犹太人'],'short','二战期间，她们一家因藏匿犹太人而被捕。'],[[61,'姐姐'],'short','她的姐姐死在集中营里。']);
bg(61,'monk');

// 巧思二。不给讲述者画像。只见两只手。一方先伸手；另一方停住、祷告，最后才回应。
// 双臂由肩和腕解算肘的位置。光沿同一条折线移动，始终贴着袖子和手掌。
scene(62,65,'dewitte',c=>{
  const {tl,svg,back,T,end,on,off,move,follow,note}=c;
  const walk=T(62,'走过来'),offer=T(62,'伸出手'),thanks=T(62,'感谢'),recognize=T(63,'认出'),guard=T(63,'看守');
  const still=T(64,'抬不起来'),pray=T(64,'祷告'),help=T(64,'帮助'),accept=T(64,'伸了过去'),join=accept+.48;
  const warmth=T(65,'暖流'),shoulder=T(65,'肩膀'),hand=T(65,'手上');
  const hall=on(group(back),0);
  on(podiumG(hall,426,574,240,Y),.03);
  on(FIG17H.openBookG(hall,500,224,1.15),.12);
  on(crowdG(hall,131,347,398,4),.25,.66,.68);on(crowdG(hall,653,869,398,4),.49,.64,.68);
  note(500,106,'战后，德国',.11,PAPER,38,hall);off(hall,walk-.83,.79);
  const prayer=note(500,84,'默默地祷告',pray-1.03,GOLD,34);
  off(prayer,accept-.91,.65);
  const words=note(500,84,'“谢谢你。”',thanks-.48,PAPER,33);
  off(words,recognize-.48,.49);
  const memory=on(group(back),recognize-.23,.88,.42);
  for(let i=0;i<6;i++)path(memory,'M'+(388+i*45)+' 52 v100',pewter,3);
  path(memory,'M367 70 H634 M367 136 H634',pewter,3);
  off(memory,still-.51,.75);
  const curtain=on(group(svg),walk-.77,.81);
  const l={x:315,y:336,a:34,dx:0},r={x:684,y:321,a:28,dx:122};
  const arm=(state,dir,col,fabric)=>{
    const outer=group(curtain),shade=path(outer,'M0 0',col,3.9);
    const fill=path(outer,'M0 0',fabric,58),cap=path(outer,'M0 0',col,3.7);
    const edge=group(outer);
    path(edge,'M-33 -29 H0 V29 H-33 Z',col,2.8,fabric);
    path(edge,'M-26 -25 V25',col,1.4);dot(edge,-12,14,3.2,col);
    const open=group(outer);
    path(open,'M0 -18 Q19 -19 35 -38 Q49 -51 56 -45 Q61 -39 48 -25 L43 -17 L89 -17 Q104 -17 96 -5 Q102 1 91 8 Q97 14 83 19 Q85 26 68 27 Q39 34 22 23 L0 18 Z',cream,3.1,'#544231');
    path(open,'M96 -5 H65 M91 8 H62 M83 19 H59 M43 -17 Q20 -8 31 8',cream,1.95);
    const outline=path(outer,'M0 0',col,64);
    outer.insertBefore(outline,shade);
    const draw=()=>{
      const sx=(dir===1?171:829)+state.dx,sy=114,wx=state.x+state.dx,wy=state.y;
      const dx=wx-sx,dy=wy-sy,d=Math.hypot(dx,dy),u=Math.sqrt(Math.max(0,178*178-d*d*.25));
      const ex=sx+dx*.5-dir*u*dy/d,ey=sy+dy*.5+dir*u*dx/d;
      const a=Math.atan2(dy-(ey-sy),dir*(wx-ex))*180/Math.PI;
      const v='M'+sx+' '+sy+' L'+ex+' '+ey+' L'+wx+' '+wy;
      outline.setAttribute('d',v);fill.setAttribute('d',v);
      cap.setAttribute('d','M'+(sx-dir*21)+' '+(sy-17)+' q'+(dir*27)+' -15 '+(dir*43)+' 1');
      shade.setAttribute('d','M'+(ex-dir*7)+' '+(ey+18)+' q'+(dir*11)+' -12 '+(dir*30)+' -14');
      edge.setAttribute('transform','translate('+wx+' '+wy+') scale('+dir+' 1) rotate('+a+')');
      open.setAttribute('transform','translate('+wx+' '+wy+') scale('+dir+' 1) rotate('+state.a+')');
      state.route=[[sx,sy],[ex,ey],[wx,wy],[500,wy]];
    };
    draw();follow(group(back),()=>{draw();return [0,0]});
    return open;
  };
  const lhs=arm(l,1,wood,'#624d41'),rhs=arm(r,-1,sky,'#39475a');
  move(r,walk-.56,1.19,{dx:0});move(r,offer-.37,1.04,{x:556,y:230,a:1});
  move(l,thanks-.89,.89,{x:331,y:327,a:30});move(l,recognize-.24,.52,{x:299,y:341,a:41});
  move(l,guard-.57,.77,{x:282,y:343,a:43});
  move(r,guard-.49,.84,{x:555,y:241,a:3});
  move(l,still-.68,.56,{x:306,y:315,a:26});move(l,still-.12,.98,{x:278,y:351,a:45});
  move(l,pray-1.15,1.24,{x:266,y:222,a:-66});move(l,help-.32,.9,{x:267,y:247,a:-48});
  move(l,accept-1.24,1.73,{x:444,y:230,a:1});
  move(r,accept-.55,1.03,{x:556,y:230,a:0});
  off(lhs,join-.24,.27);off(rhs,join-.24,.27);
  const clasp=on(group(svg),join-.24,.29);
  path(clasp,'M-58 -19 L-33 -25 Q-17 -36 -1 -28 L13 -22 L31 -22 L58 -20 V18 L35 22 L15 32 L-14 24 Q-29 29 -44 22 L-58 19 Z',cream,3.4,'#614936');
  path(clasp,'M-33 -25 Q-9 -14 17 2 L31 14 Q35 22 25 23 L6 13 M24 23 Q21 32 13 28 L-3 19 M9 27 Q4 34 -7 29 L-19 22',cream,2.4);
  path(clasp,'M58 -17 Q25 -23 18 -30 Q10 -39 -5 -29 L-28 -10 Q-34 4 -17 1 L3 -10 L32 9',cream,3,'#725c43');
  for(let i=0;i<3;i++)path(clasp,'M'+(-45+i*11)+' '+(13+i*5)+' q9 -13 14 -9 q6 5 -6 16 q-12 3 -8 -7',cream,1.9,'#725c43');
  follow(clasp,()=>[500,l.y]);
  for(const handState of [l,r]){
    move(handState,join+.11,.53,{y:243});move(handState,join+.64,.71,{y:228});
    move(handState,join+1.35,1.14,{y:234});
  }
  const warmDot=on(group(svg),warmth-.27,.67);
  glow(warmDot,0,0,80,{op:1,a:.71});dot(warmDot,0,0,6,'#fff4c4');
  const thread=on(path(svg,'M0 0','#ffe39a',3.9),warmth,.77);
  follow(warmDot,t=>{
    const raw=clamp((t-shoulder+.31)/Math.max(.94,hand-shoulder+.37)),u=ease(raw)*3;
    const n=Math.min(2,Math.floor(u)),points=l.route;
    const cur=mix(points[n],points[n+1],u-n);
    thread.setAttribute('d','M'+points.slice(0,n+1).concat([cur]).map(p=>p.join(' ')).join(' L'));
    return [cur[0],cur[1],0,.87+.34*raw];
  });
  off(thread,hand+.08,.83);off(warmDot,hand+.23,1.16);c.sun(500,231,151,hand-.22,.97,.44);
});
bg(63,'abbey');bg(64,'hands');bg(65,'sunbeams');

// 第十二句。翻译和出处用文字说清楚，插队的两次动作共享同一排小孩。
page26(66,2,'study');
words(67,68,'fankuan',[67,'label','《论语》· 卫灵公'],[67,'key','己所不欲，勿施于人。'],[68,'note','周士良译《忏悔录》时借用此句']);
words(69,69,'angler',[69,'label','奥古斯丁的意思'],[[69,'自己不愿意'],'line','自己不愿意受的，'],[[69,'不要加'],'answer','不要加在别人身上。']);
scene(70,71,'schoolmistress',c=>{
  const {T,child,actor,pulse,tl,on,off,note,touch,floor}=c;floor(142,901);
  const reader=actor(287,293,{face:'neutral'}),little=child(720,210,{f:-1,face:'smile'});
  const thought=T(70,'刻在我们'),inner=T(70,'良知'),know=T(71,'不用上学');
  readWith(c,reader,.11,.77);reader.yes(.83,1,6);little.w(.12,625,1.42);
  note(286,75,'学问',T(70,'学问')-.31,sky,33);
  reader.p(thought-.26,{head:4,a1:13,e1:109},'look',.72);
  touch(reader,1,thought-.29,inner+.12,()=>reader.chestAt(reader.st),.41);
  little.p(inner-.61,'stand','look',.7,{head:16});
  const h=pulse(little,inner-.32,17);note(635,137,'良知',inner-.18,GOLD,35);
  touch(little,1,inner-.06,c.end+.8,()=>little.chestAt(little.st),.6);
  little.p(know-.43,{head:-12,a2:76,e2:25},'happy',.57);little.yes(know+.56,1,6);
  reader.p(know+.12,{head:5},'smile',.57);reader.yes(know+.94,1,6);
});
scene(72,74,'games',c=>{
  const {child,T,tl,back,on,off,say,floor}=c;floor(51,938);
  const a=child(397,228,{face:'smile',c:cream}),b=child(658,232,{face:'neutral',c:sky,dress:true}),last=child(826,216,{face:'neutral',c:pewter,appear:.21});
  const first=T(72,'插了队'),cry=T(72,'不公平'),fair=T(73,'公平'),other=T(74,'自己插队'),hold=T(74,'不喊');
  // 队首在左。蓝衣孩子从后排绕到前面；喊「不公平」的那位随后也走到她前面。
  for(const p of [a,b,last])p.turn(tl,.04,-1,.33);
  a.w(.39,372,.82);b.w(.49,589,1.02);last.w(.58,784,1.03);
  b.p(first-1.13,'tense','look',.38,{lean:12});
  b.to(tl,first-1.07,.61,{sc:.89,y:375});b.w(first-1.1,219,1.89,{stride:43});
  b.to(tl,first+.17,.63,{sc:1,y:Y});b.p(first+.58,'stand','grin',.53);
  a.p(first+.08,'tense','look',.55);a.p(cry-.81,'point','angry',.47,{lean:12,a1:97});
  const shout=say(323,103,201,361,198,'不公平！',cry-.45,red);
  a.say(cry-.19,.74,'frown','talkf');last.p(cry-.31,'think','look');
  off(shout,T(73)+.43);
  const sign=c.note(412,103,'公平',fair-.42,GOLD,44);a.p(fair-.48,'think','neutral',.63);
  a.yes(T(73,'知道')-.42);off(sign,T(74)-.28);
  a.p(T(74)+.07,'stand','look',.6,{head:-6});a.w(other-1.03,88,1.96,{stride:42});
  a.to(tl,other-.91,.46,{sc:1.06,y:446});a.to(tl,other+.31,.61,{sc:1,y:Y});
  b.w(other+.07,383,1.34);b.turn(tl,other+1.45,-1,.29);b.p(hold-.71,'shrug','look',.59);
  a.p(hold-.73,'stand','neutral',.71,{head:7});last.p(hold-.53,'cross','worry',.61);
});
bg(73,'v_child');bg(74,'games');
scene(75,75,'station',c=>{
  const {actor,T,tl,off,floor,say}=c;floor(126,913);
  const man=actor(443,295,{face:'neutral',pose:'carry'}),officer=actor(818,268,{pose:'relax',beard:true,face:'look',f:-1,appear:T(75,'气得')-.54});
  const missing=T(75,'被偷'),complain=T(75,'报警');
  const phone=handphone(c,man,.06);
  man.p(.18,'carry','grin',.63,{head:21,a1:40,e1:77});
  off(phone,missing-.18,.3);man.p(missing-.13,'shrug','wow',.58,{head:22});
  man.w(missing+.41,631,1.27);man.p(complain-.63,'point','angry',.55);
  man.say(complain-.29,.62,'frown','talkf');officer.p(complain-.51,'think','look',.61);
  say(604,89,243,626,151,'手机被偷了！',complain-.79,red);
});
words(76,76,'letter',[76,'label','C. S. 路易斯'],[[76,'返璞归真'],'line','《返璞归真》第一章 · 大意'],[[76,'听听'],'answer','听听人吵架的时候都说些什么。']);
scene(77,78,'cafe',c=>{
  const {T,actor,tl,back,floor,off,say}=c;floor(91,906);
  const a=actor(276,259,{face:'angry'}),b=actor(739,263,{f:-1,dress:true,face:'worry'});
  chair(back,a,504,Y,1);
  const seat=T(77,'位子'),promise=T(78,'答应'),ask=T(78,'你也不想');
  a.w(.03,363,1.13);a.p(seat-.24,'point','angry',.54,{a1:59,lean:18});a.say(seat,.91,'frown','talkf');
  const mine=say(390,91,259,328,168,'我先来的！',seat-.19,cream);
  b.p(seat+.22,'cross','frown',.61);b.w(promise-.99,646,1.01);
  off(mine,promise-.64);b.p(promise-.36,'point','angry',.47,{a1:98});
  const yours=say(585,82,279,662,151,'你答应过我的！',promise-.34,red);b.say(promise-.05,.73,'frown','talkf');
  off(yours,ask-.32,.37);
  b.p(ask+.03,'shrug','worry',.62);b.say(ask+.41,1.04,'worry');a.p(ask+.1,'think','look',.86);
  say(526,84,402,622,154,'你也不想别人这样待你吧？',ask+.02,sky);
});
words(79,79,'philosopher',[79,'label','吵架时，我们在诉诸什么？'],[[79,'我比你'],'line','“我比你厉害”？'],[[79,'违反了'],'answer','“你违反了一个我们都知道的标准。”']);
verse(80,80,'bible','罗马书 2:15','这是显出律法的功用刻在他们心里，','他们是非之心同作见证。');
verse(81,81,'sermon','马太福音 7:12','所以，无论何事，','你们愿意人怎样待你们，你们也要怎样待人，','因为这就是律法和先知的道理。');
scene(82,83,'gleaners',c=>{
  const {actor,T,tl,floor,touch,note,off,on,svg}=c;floor(139,914);
  const p=actor(296,282,{face:'neutral'}),elder=actor(697,264,{f:-1,beard:true,pose:'bow',face:'tired'});
  const no=T(82,'不要做'),go=T(83,'要去做'),first=T(83,'先去');
  const bag=on(FIG17H.sackG(svg,0,0,.71),0);
  const m=mover(bag,620,338);
  touch(elder,1,0,first+.34,()=>[m.st.x,m.st.y-27],.36);
  const title=note(496,69,'不要做',no-.23,sky,38);
  p.p(.11,'point','look',.61);p.p(no-.51,'stand','neutral',.57);p.p(no+.29,'think','worry',.78);
  elder.p(no+.2,'bow','tired',.93,{lean:33});elder.sweat(tl,no+.6);
  off(title,T(83)-.39);
  note(496,69,'要去做',go-.48,GOLD,38);
  p.w(go-.71,518,2.14);
  p.p(first-1.22,'reach','smile',.74,{a1:39,lean:22,head:13});
  touch(p,1,first-1.19,c.end+.6,()=>[m.st.x,m.st.y-27],.35);
  m.to(tl,first-.36,.81,{x:588,y:305});elder.p(first-.18,'stand','smile',.72,{head:11});
  elder.yes(first+.22,1,5);p.p(first-.13,'carry','smile',.7,{head:5});
});
scene(84,85,'schoolmistress',c=>{
  const {actor,T,tl,touch,floor,off,pulse}=c;floor(212,788);
  const p=actor(488,296,{face:'content'});
  const law=T(84,'刻在'),learn=T(85,'去学'),tune=T(85,'读音'),grammar=T(85,'文法'),silent=T(85,'不去听');
  const heart=pulse(p,law-.08,21);p.p(law-.51,'pray','content',.64);
  touch(p,1,law-.32,T(85)-.24,()=>p.chestAt(p.st),.64);
  p.yes(T(84,'学问')-.09,1,5);
  const b=readWith(c,p,T(85)+.23,.84);p.p(learn-.18,READ,'neutral',.55);p.say(tune-.24,.74,'neutral');
  c.note(739,144,'读音',tune-.38,sky,34);c.note(739,205,'文法',grammar-.35,sky,34);
  p.yes(grammar+.18,1,5);off(b,silent-.79);
  ear(c,p,silent-.54,.64);off(heart,silent+.05,1.36);
  p.p(silent+.54,'stand','tired',.97,{head:24,lean:9,a1:2,e1:23});
});
bg(85,'study');

// 第十三句。先停留在原文和经文上，再沿着门前的小路进入法庭。
page26(86,3,'cicero');
words(87,88,'empyrean',[87,'label','第十八章 · 最后一句'],[88,'line','“天主，唯一的伟大者，'],[[88,'静静地'],'key','你深邃静穆地高居天上。”']);
words(89,89,'moses',[89,'label','永行不废的法律'],[[89,'违背'],'line','人违背祂，祂就让人瞎眼。'],[[89,'这种瞎眼'],'answer','这种瞎眼，本身就是惩罚。']);
verse(90,90,'paulprison','罗马书 1:28','他们既然故意不认识神，','神就任凭他们存邪僻的心，','行那些不合理的事。');
scene(91,92,'avenue',c=>{
  const {actor,T,tl,floor,back,svg,on,off,move}=c;
  floor(54,954);
  const p=actor(223,284,{face:'look'}),stop=T(91,'不再拦'),go=T(91,'自己的意思'),blind=T(92,'越瞎'),judge=T(92,'审判');
  const radiance=c.sun(163,145,212,.06,.98,.46);
  const rail=on(group(back),.08);path(rail,'M379 420 V247 M379 267 H482 V420 M380 289 H482',wood,5);
  p.w(.01,327,1.11);p.p(stop-.57,'point','frown',.63);
  off(rail,stop-.23,.86);p.p(go-.64,'relax','grin',.69,{head:-9});
  p.w(go-.49,783,Math.max(3.16,judge-go+.53));off(radiance,go+.49,2.51);
  p.p(blind-.81,'reach','worry',.81,{a1:87,a2:69,e2:12,head:7,aw:.12});
  const veil=on(group(p.headG),blind-.78,1.2);
  path(veil,'M-25 -11 Q0 -8 26 -13 L27 5 Q1 10 -26 7 Z',pewter,2,'#393843');
  p.p(judge-.68,'squat','worry',.86,{lean:17,a1:87,e1:0,head:9});
  p.p(judge+.25,{head:18,lean:24},null,.62);
});
bg(92,'monk');

function hearing(c,opening=false){
  const {actor,back,svg,T,tl,on,floor}=c;
  floor(41,965);
  const begin=opening?T(94):0, crowd=opening?T(94,'四周'):0, bench=opening?T(94,'法官'):0;
  const court=on(porchG(back,98,902,116,Y,5),begin-.48,opening?.81:.01,.29);
  const left=on(crowdG(back,61,281,309,5),crowd-.37,opening?.64:.01,.57);
  const right=on(crowdG(back,721,947,309,5),crowd-.23,opening?.64:.01,.57);
  const judge=actor(501,223,{face:'neutral',pose:'sit',look:0,beard:true,appear:opening?bench-.69:0,y:351});
  const dais=on(podiumG(svg,392,610,286,360),bench-.84,opening?.52:.01);
  tablet(dais,401,293,200,61,pewter,'#342a28');
  text(dais,501,335,'法官',{s:29,c:cream,font:'LXGW WenKai',wt:400});
  const seatT=opening?T(95)-.58:0;
  const speaker=actor(270,273,{pose:opening?'sit':'point',face:opening?'neutral':'angry',appear:seatT,extra:opening?{}:{a1:94,lean:14}});
  const defendant=actor(733,254,{f:-1,face:'worry',pose:opening?'stand':'bow',appear:seatT});
  const seat=chair(back,speaker,270,Y);on(seat,seatT,opening?.31:.01,.79);
  return {judge,speaker,defendant,left,right,seat,dais,court};
}
scene(93,95,'cicero',c=>{
  const {T,tl,off,floor,on}=c;
  const {judge,speaker,defendant}=hearing(c,true);
  const q=c.note(495,235,'法庭',.04,PAPER,55);off(q,T(94,'四周')-.49);
  const rise=T(95,'站起来'),talk=T(95,'演讲'),fame=T(95,'口才好'),rage=T(95,'怨恨'),attack=T(95,'攻击');
  judge.yes(rise-.76,1,4);judge.p(rise-.24,'sit','look',.63,{head:9,f:-1});
  speaker.p(rise-.41,'stand','neutral',.8,{a1:79,e1:16});
  speaker.p(talk+.18,'open','smile',.63,{a1:102,a2:-96,lean:-4});
  speaker.gesture(tl,talk+.11,1.49,.4,.84);speaker.say(talk+.13,1.51,'smile');
  const acclaim=c.say(363,76,178,287,141,'口才好！',fame-.21,GOLD,'think');
  speaker.p(fame-.15,'open','grin',.67,{head:-14,a1:117,a2:-88});
  judge.p(fame+.29,'sit','neutral',.69,{a1:34,e1:143});
  defendant.p(fame+.23,'cross','look',.64);
  off(acclaim,rage-.99);
  speaker.p(rage-1.04,'tense','frown',.62);
  speaker.p(attack-.53,'point','angry',.62,{a1:94,lean:14});
  speaker.say(attack+.08,.77,'angry','talkf');
  defendant.p(attack-.24,'bow','worry',.84);defendant.sweat(tl,attack+.11);
});
bg(94,'athens');bg(95,'cicero');
scene(96,98,'cicero',c=>{
  const {T,tl,svg,on,off}=c;
  const {judge,speaker,defendant,right,dais}=hearing(c);
  const careful=T(96,'小心翼翼'),not=T(96,'千万'),meaning=T(96,'在人们中间'),miss=T(96,'念成'),anger=T(97,'怒火'),gone=T(97,'剔出去');
  speaker.say(.26,.83,'frown','talkf');judge.p(.28,'sit','neutral',.56,{a1:34,e1:143,f:-1});
  speaker.p(careful-.48,'think','look',.68);
  const good=on(latin(svg,491,81,'inter homines',53),not-.25);
  speaker.p(not+.08,'pointUp','look',.71,{a1:118,head:-18});speaker.say(not+.71,1.28,'neutral');
  const translation=c.note(495,143,'在人们中间',meaning-.42,sky,31);
  defendant.p(meaning-.27,'stand','worry',.72,{head:-11});
  off(good,miss-.58,.43);const bad=on(latin(svg,491,81,'inter omines',53,red),miss-.13);
  speaker.say(miss+.14,1.1,'worry');
  off(bad,T(97)-.2);off(translation,T(97)-.13);
  speaker.p(T(97)+.11,'stand','neutral',.71);judge.p(T(97)+.51,'sit','frown',.83,{head:12});
  speaker.p(anger-.94,'tense','frown',.58);
  speaker.p(anger-.21,'point','angry',.54,{lean:13,a1:97});pressure(c,speaker,anger+.22);
  speaker.say(anger+.31,1.24,'angry','talkf');
  defendant.p(anger+.34,'bow','sad',.87);judge.p(gone-1.28,'sit','frown',.8,{a1:76});
  off(right,gone-1.13,.64);
  defendant.p(gone-.97,'stand','sad',.74,{lean:16,head:14});
  defendant.w(gone-.59,843,1.42);
  const exile=T(98,'流放'),vanish=T(98,'消失');
  speaker.p(T(98)+.18,'cross','frown',.77);
  judge.p(T(98)+.92,'sit','neutral',.74,{head:11});
  defendant.w(exile-.81,955,2.64);defendant.fade(tl,vanish-1.16,0,1.24);
  speaker.p(vanish-.92,'stand','neutral',.76);judge.p(vanish-.44,'sit','sad',.64,{head:16});
});
bg(97,'pollice');bg(98,'expulsion');
words(99,99,'cicero',[99,'label','在人们中间'],[[99,'嘴上'],'line','嘴上小心守着这几个字的读音，'],[[99,'心里却'],'answer','心里却要把一个人从人群中除掉。']);

// 从当时的法庭到今天的键盘，保持左侧发言、右侧承受的空间关系。
scene(100,102,'letter',c=>{
  const {actor,child,T,tl,floor,back,svg,on,off,note}=c;floor(39,950);
  const writer=actor(200,253,{face:'neutral',pose:'sit'});chair(back,writer,200,Y);desk(back,239,383,323,Y);
  const laptop=group(back);path(laptop,'M249 320 H345 L372 252 H363 L336 314 H249 Z',sky,2.3,'#354151');
  const start=T(101,'文章'),marks=T(101,'标点'),good=T(101,'文采'),hate=T(101,'骂得'),job=T(101,'工作'),family=T(101,'家人');
  writer.p(.25,'sit','neutral',.73,{a1:47,e1:23,a2:48,e2:16,lean:10,head:9});
  writer.gesture(tl,start-.91,Math.max(1,good-start+.75),.19,1.93);
  const sheet=on(group(back),start-.83,.55);
  tablet(sheet,331,64,226,151,pewter,'#242832');
  for(let j=0;j<4;j++) {
    const y=95+j*30;const span=[129,147,125,94][j];
    on(path(sheet,'M356 '+y+' h'+span,cream,3),start-.63+j*.38,.38);
    on(dot(sheet,365+span,y+1,3.05,GOLD),marks-.12+j*.21,.32);
  }
  writer.p(good-.43,'sit','grin',.61,{head:-3,a1:43,e1:89});writer.yes(good+.21,1,5);
  const target=actor(754,244,{f:-1,face:'smile',pose:'carry',appear:good-.65});
  const device=handphone(c,target,good-.21);target.p(good-.03,'carry','look',.49,{head:17});
  const attack=sweep(c,'M567 145 l46 15 -19 13 60 16',hate-.71,.53,red,5);
  writer.p(hate-.64,'sit','frown',.56,{a1:65,e1:16,a2:57,e2:13,head:9});writer.gesture(tl,hate-.31,1.16,.23,1.96);
  target.p(hate-.19,'tense','wow',.51,{head:14});target.p(job-.78,'bow','sad',.86);
  off(device,job-.61);off(attack,job-.46);
  const caseG=group(svg);tablet(caseG,-23,-28,46,31,wood,'#463b35',3);path(caseG,'M-9 -28 v-7 H9 v7',wood,2.5);
  on(caseG,good-.17);off(caseG,job+.27,.77);
  const bag=mover(caseG,838,351);bag.to(tl,job-.45,.5,{y:417,r:8},'power1.in');
  const kid=child(846,160,{f:-1,pose:'stand',face:'worry',appear:family-.64});
  const shelter=on(group(back),family-.17);
  path(shelter,'M612 152 L785 42 L958 152 M642 132 V420 H927 V132',wood,3.8);
  kid.w(family-.17,799,.76);kid.p(family+.31,'hugKnees','sad',.69);
  target.p(family+.29,'kneel','sad',.64,{head:14});target.turn(tl,family+.89,1,.38);
  c.touch(target,1,family+1.14,c.end+.45,()=>kid.headAt(kid.st),.54);
  const pen=T(102,'文笔'),harm=T(102,'毁掉');
  writer.p(pen-.46,'sit','smile',.55,{a1:33,e1:111,head:-7});writer.yes(pen+.14);
  off(sheet,harm-.89);writer.p(harm-.71,'sit','neutral',.67,{head:14,a1:39,e1:37});
  target.p(harm-.68,'kneel','sad',.75,{lean:15,head:24});target.tears(tl,harm-.71,1.4);
});
bg(101,'mill');bg(102,'rainy');
verse(103,104,'sermon','马太福音 5:21–22 节选','你们听见有吩咐古人的话，说：不可杀人；','又说：凡杀人的难免受审判。','只是我告诉你们：凡向弟兄动怒的，','难免受审判。');
verse(105,105,'bible','约翰一书 3:15 节选','凡恨他弟兄的，就是杀人的。');
words(106,106,'moses',[106,'label','海德堡要理问答 · 第 106 问 · 大意'],[[106,'第六条'],'line','第六条诫命，只是讲杀人吗？']);
words(107,107,'bible',[107,'label','海德堡要理问答 · 第 106 问 · 大意'],[[107,'根源'],'line','神恨恶杀人的根源，'],[[107,'嫉妒'],'key','嫉妒、仇恨、怒气和报复的心。'],[[107,'在神眼里'],'answer','在神眼里，这些都是杀人。']);

// 另一个法庭。耶稣只用光表示，十字架留空。
scene(108,110,'solomon',c=>{
  const {actor,T,tl,back,svg,floor,on,off,sun}=c;
  floor(54,956);
  const crowd=T(109,'群众'),trial=T(109,'面前'),cry=T(109,'喊着'),cross=T(109,'钉他'),expel=T(110,'剔出去');
  const dais=on(porchG(back,175,822,109,Y,4),.12,.96,.37);
  const judge=actor(504,233,{pose:'sit',face:'neutral',beard:true,look:0,y:336,appear:.33});
  const panel=on(podiumG(svg,406,599,257,343),.35,.76);
  const glow=sun(511,358,141,trial-.87,.88,.62);
  [131,245,357,643,755,867].forEach((x,i)=>{
    const p=actor(x,171+(i%3)*17,{f:i<3?1:-1,veil:i%2===0,face:'frown',appear:crowd-.74+i*.12});
    p.p(cry-.93+i*.07,'point','angry',.67,{a1:99,lean:7,head:-10});
    p.p(cross-.51+.09*(i%3),'reachUp','shout',.47,{a1:133,a2:110,head:-10});
    p.gesture(tl,cross-.05,1.24,.57,1.31+i*.12);p.p(expel-.94+i*.1,'stand','neutral',.65,{head:-9});
  });
  judge.p(trial-.18,'sit','worry',.73,{head:17});judge.p(cry+.05,'sit','frown',.62,{a1:77,head:4});
  const shout=c.say(535,75,257,679,204,'钉他十字架！',cry+.16,red);
  off(shout,T(110)-.2);off(glow,expel-.31,.7);
  [judge.outer,panel,dais].forEach(g=>off(g,expel-.77,.74));
  on(crossG(svg,500,Y,319),expel-.12,1.03);
});
bg(109,'pollice');bg(110,'balticcross');
scene(111,112,'g_rome',c=>{
  const {actor,T,tl,back,svg,on,floor}=c;floor(82,943);
  const hold=T(111,'不进'),fear=T(112,'恐怕'),meal=T(112,'筵席');
  on(porchG(back,519,901,129,Y,4),.13,.76,.76);
  path(back,'M486 415 H939',wood,4);
  const light=c.sun(648,289,119,T(111,'彼拉多')-.5,1.2,.49);
  const a=actor(258,256,{veil:true,face:'frown'}),b=actor(100,232,{beard:true,face:'look'});
  a.w(.14,455,2.48);b.w(.46,302,2.36);
  a.p(hold-.94,'point','neutral',.71,{a1:92});b.p(hold-.47,'reach','look',.68);
  a.p(hold-.33,'tense','worry',.46,{lean:-8,head:17});a.w(hold+.13,402,.98);a.turn(tl,hold+1.11,1,.35);
  b.p(fear-.86,'cross','worry',.66,{head:10});a.p(fear-.44,'think','worry',.62);
  b.p(meal-1.36,'stand','neutral',.72,{head:14});b.yes(meal-.83);
  a.p(meal-.8,'cross','neutral',.72);
});
together(111,'约翰福音 18:28 节选','恐怕染了污秽，不能吃逾越节的筵席。');
scene(113,114,'hands',c=>{
  const {actor,back,T,tl,floor,on,off}=c;floor(101,914);
  const p=actor(314,270,{veil:true,face:'neutral'}),touch=T(113,'沾上'),yet=T(113,'却一点'),innocent=T(113,'无罪'),send=T(113,'十字架');
  const basin=on(basinG(back,464,Y),0);
  p.p(touch-.71,'reach','look',.74,{head:13,lean:17,a1:65});
  p.p(touch+.27,'tense','worry',.54,{head:20,lean:-8,a1:16,e1:96,a2:37,e2:104});
  p.p(yet-.21,'cross','frown',.69);
  off(basin,innocent-1.43);
  const radiance=c.sun(728,232,159,innocent-.76,1.16,.53);
  p.p(innocent-.39,'point','angry',.58,{a1:92,lean:9});
  p.say(innocent+.22,.87,'frown','talkf');
  on(crossG(c.svg,724,Y,301),send-.96,.94);
  p.p(T(114)-.03,'stand','neutral',.81,{head:6});p.turn(tl,T(114)+.72,-1,.43);
  p.w(T(114)+1.17,162,1.76);off(radiance,c.end-.82);
});
bg(114,'cicero');
verse(115,115,'lamb','以赛亚书 53:8 节选','从活人之地被剪除');
scene(116,116,'balticcross',c=>{
  const {T,on,svg,back}=c;
  const light=c.sun(495,210,250,.17,2.4,.35);
  const symbol=on(crossG(svg,500,Y,349),.03,.92);
  c.floor(204,798);const mercy=T(116,'赦免');c.sun(500,173,179,mercy-.64,1.73,.64);
});
together(116,'路加福音 23:34','父啊，赦免他们；','因为他们所做的，他们不晓得。');
scene(117,117,'sunbeams',c=>{
  const {T,actor,child,on,back,tl,floor}=c;
  floor(95,906);on(crossG(back,500,Y,331),0);
  const a=actor(164,237,{face:'sad',pose:'bow'}),b=child(816,197,{f:-1,pose:'bow',face:'sad'});
  const come=T(117,'接回来'),stir=T(117,'恨过人');
  a.p(stir-.73,'stand','look',.7,{head:-12});b.p(stir-.37,'stand','look',.71,{head:-16});
  a.w(come-1.71,382,2.02);b.w(come-1.45,623,1.86);
  a.p(come+.08,'kneelPray','content',.83);b.p(come+.17,'pray','content',.73);
  c.sun(500,327,248,come-.73,1.39,.51);
});

// 收尾。每一条都让关键词先停稳，再接出下一行。
words(118,119,'portrait',[118,'label','回看第十八章 · 一'],[[119,'念错'],'line','在乎念错一个音、写错一个字，'],[[119,'恨一个人'],'answer','却不在乎心里恨一个人。'],[[119,'蠓虫'],'key','滤出蠓虫，吞下骆驼。']);
words(120,120,'melencolia',[120,'label','回看第十八章 · 二'],[[120,'恨一个人'],'line','恨人，伤得最重的是自己的心。'],[[120,'己所不欲'],'key','己所不欲，勿施于人。'],[[120,'刻在'],'answer','这良知刻在心里，比任何学问都深。']);
words(121,121,'balticcross',[121,'label','回看第十八章 · 三'],[[121,'任凭'],'line','神任凭人瞎下去。'],[[121,'有一位'],'quote','有一位从活人之地被剪除，'],[[121,'为的是'],'answer','为的是把我们接回来。']);
question(122,123,'philosopher',[123,'我对别人的错字、口音、小毛病，'],[[123,'自己心里'],'是不是比对自己心里的怨恨，'],[[123,'敏感'],'还要敏感？']);
scene(124,124,'games',c=>{
  const {child,actor,T,tl,on,back,svg,floor,say,off,touch}=c;floor(121,912);
  const a=child(351,241,{face:'neutral'}),b=child(675,218,{f:-1,face:'look',appear:T(124,'游戏')-.83});
  const lie=T(124,'撒谎'),steal=T(124,'偷吃'),cheat=T(124,'游戏'),caught=T(124,'抓到'),rage=T(124,'发脾气');
  const next=c.note(505,77,'下次 · 第十九章',0,GOLD,38);
  a.w(.32,419,1.11);a.p(1.28,'think','look',.7,{head:-13});
  const jar=on(FIG22H.cookieJar(back,530,Y,1),T(124,'小时候')-.31,.53);
  off(next,lie-.89);a.turn(tl,lie-.69,-1,.46);a.p(lie-.42,'shrug','worry',.51);
  a.say(lie-.06,.56,'worry');a.turn(tl,steal-.63,1,.31);
  a.p(steal-.43,'squat','look',.48,{head:12,lean:22});a.p(steal+.06,'stand','content',.67,{a1:37,e1:122,head:12});
  const biscuit=dot(a.root,0,0,10,wood);a.hold(biscuit,1,0,-6);on(biscuit,steal-.19,.18);off(biscuit,steal+.59,.26);
  off(jar,cheat-.13,.51);
  const board=on(group(svg),cheat+.12);tablet(board,476,376,143,34,wood,dark,6);
  for(let k=0;k<5;k++)dot(board,492+27*k,393,2,pewter);
  const one=dot(board,493,393,10,red),two=dot(board,520,393,10,sky);
  a.p(cheat+.56,'squat','grin',.71,{head:12});b.p(cheat+.22,'squat','look',.63);
  c.move(one,cheat+.46,.68,{attr:{cx:572}});c.move(two,caught-.3,.61,{attr:{cx:601}});
  b.p(caught+.19,'stand','worry',.63);
  a.p(caught+.27,'stand','look',.52);a.p(rage-.5,'point','angry',.51,{a1:94,lean:13});
  pressure(c,a,rage-.24);b.p(rage-.22,'bow','sad',.8);
});
words(125,127,'v_child',[125,'label','第十九章'],[[125,'天真'],'line','这是儿童的天真吗？'],[126,'key','不是，主，不是。']);
