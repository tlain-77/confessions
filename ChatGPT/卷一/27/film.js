// 第二十七讲 · 这是儿童的天真吗？
// 下标对应 s32 的 cues，从 0 开始。近景的孩子用暖白，其他孩子用蓝，师长用浅金。
// 同一段说完才换人；除 47 与 128 外，所有动作按日常步态、视线与物件的接触编排。
(() => {
  const {chair,desk} = FIG;
  const {coinG,purseG,podiumG,openBookG,barsG} = FIG17H;
  const {schoolG} = FIG16H;
  const {candyG,rulerG} = FIG22H;
  const cream='#f4e5ca', ember='#db8b76', mint='#a2c5ad', slate='#a3bddb', auburn='#9a5b47';
  const parent={c:cream,beard:true}, pupil={c:sky,dress:true,f:-1};
  const hold=(ctx,p,prop,t=0,i=1,dx=0,dy=0,deg=0)=>{
    ctx.follow(prop,()=>[...wrist(p,i,dx,dy),deg]);
    return ctx.on(prop,t,.35);
  };
  const bookInHand=(ctx,p,t=0,scale=.9)=>hold(ctx,p,openBookG(ctx.svg,0,0,scale),t,1,0,-13);
  const openHands=(ctx,p,t,d=.86)=>{
    p.p(t,{head:-14,lean:0,a1:63,e1:44,a2:58,e2:41,aw:.16},'look',d);
  };
  function paper27(par,errors=0){
    const g=group(par);
    path(g,'M-42 0 V-93 H26 L42 -77 V0 Z M26 -93 V-77 H42',cream,2,'#ecdec1');
    path(g,'M-27 -75 h30 M-27 -58 h36 M-27 -38 h36 M-27 -18 h36','#7c5c45',2.4);
    g.marks=[0,1,2].map(i=>{
      const mark=group(g,24,-58+20*i);
      path(mark,i<errors?'M-6 -6 L6 6 M-6 6 L6 -6':'M-6 0 L-1 5 L7 -6',i<errors?'#ba3e30':'#426954',3.3);
      return mark;
    });
    return g;
  }
  function walnut27(par,x=0,y=0,k=1){
    const g=group(par,x,y,0,k);
    path(g,'M0 -19 C-5 -12 -22 -13 -18 6 C-14 21 -3 17 0 20 C4 16 18 20 18 2 C19 -11 6 -12 0 -19 Z','#edc38e',2.3,'#714834');
    path(g,'M0 -17 Q4 -3 0 18 M-10 -7 q8 4 2 9 t3 9 M10 -5 q-6 4 -1 8 l-1 5','#e5ae76',1.9);
    return g;
  }
  function marble27(par,x=0,y=0,r=12,c=sky){
    const g=group(par,x,y);oval(g,0,0,r,r,c,2.8,'#2b3948');
    path(g,'M'+(-r*.7)+' 0 q'+(r*.8)+' '+(-r*.32)+' '+(r*1.38)+' '+(r*.23),c,2);
    dot(g,-r*.32,-r*.42,r*.17,light);return g;
  }
  function chalk27(par,x,y,color=cream,w=140){
    const g=group(par,x,y);
    path(g,'M0 0 h'+w+' v102 h-'+w+' Z',color,2.6,'#28292a');
    path(g,'M0 51 h'+w+' M'+w/2+' 0 v102',color,1.9);
    return g;
  }
  const heart27=(ctx,p,t,r=16)=>{
    const g=ctx.follow(group(ctx.svg),()=>p.chestAt(p.st));
    ctx.on(heartG(g,0,0,r,{c:red,fill:'#8e3a32'}),t,.51);
    return g;
  };
  function stroke27(ctx,el,t,d=.62){
    const n=el.getTotalLength();
    el.setAttribute('stroke-dasharray',n+' '+n);
    el.setAttribute('stroke-dashoffset',n);
    ctx.move(el,t,d,{attr:{'stroke-dashoffset':0}});
    return el;
  }

  // 同一译文用于通读和精读，标点随字显现。第八、九句在通读里一口气念完。
  const original=[
    '我童年时可怜地躺在这些风尚的门口，那里是我鏖战的沙场，那里我更怕违犯文法，不怕因自己犯文字错误而妒忌不犯错误的人。',
    '我的天主，我向你诉说以往种种，并向你忏悔我当时获得赞扬的往事，而当时我的生活标准便是使那些称道我的人满意，我尚未看出垢污的深渊，“我失足于其中，远远离开了你的双目”。',
    '在你眼中还有什么人比我更恶劣呢？',
    '由于我耽于嬉游，欢喜看戏，看了又急于依样葫芦去模仿，撒了无数的谎，欺骗伴读的家人，欺骗教师与父母，甚至连那些称道我的人也讨厌我。',
    '我还从父母的伙食间中，从餐桌上偷东西吃，以满足我口腹之欲，或以此收买其他儿童从事彼此都喜爱的游戏。',
    '在游戏中，我甚至挟持了求胜的虚荣心，往往占夺了欺骗的胜利。',
    '但假如我发现别人用此伎俩，那我绝不容忍，便疾言厉色地重重责备，相反，我若被人发觉而向我交涉时，却宁愿饱以老拳，不肯退让。',
    '这是儿童的天真吗？',
    '不是，主，不是，请许我如此说，我的天主。',
    '因为就是这一切，从对伴读家人、老师，对胡桃、弹子、麻雀是如此，进而至于对官长、君主，对黄金、土地、奴隶也就如此；随着年龄一年一年伸展，一如戒尺之后继之以更重的刑具。',
    '因此谦逊的征象仅存于儿童的娇弱：我们的君主啊，你说：“天国属于此类”，即是此意。'
  ];
  const ord=['一','二','三','四','五','六','七','八','九','十','十一'];
  const reread=(i,n,b)=>book(i,i,b,'第十九章 · 第'+ord[n-1]+'句',original[n-1]);

  // 开头。演说者仔细摊平纸页；怒火上来，伸出的手指把一个人逐出人群。
  words(0,1,'study',[0,'label','回顾第十八章'],[1,'line','人很在意念错一个音，'],[[1,'却不在乎'],'warm','却不在乎心里恨一个人。']);
  scene(2,2,'solomon',ctx=>{
    const {T,tl,svg,back,floor,actor,say,on,off}=ctx;
    const syll=T(2,'在人们中间'),anger=T(2,'怒火'),expel=T(2,'剔出去');
    floor();const orator=actor(272,259,{...parent,pose:'carry'});
    const s=hold(ctx,orator,paper27(svg),.05,1,24,23,-11);
    on(podiumG(svg,172,360,315,Y),0);
    orator.p(.35,{head:16,a1:52,e1:63,a2:32,e2:64},'look',.75);
    orator.p(syll-.48,{head:2,a1:43,e1:36,lean:4},'neutral');
    orator.say(syll,1.48,'neutral');
    const speech=say(357,86,257,307,193,'在人们中间',syll-.17);
    const crowd=[562,638,718,792].map((x,i)=>actor(x,184+13*(i%2),{f:-1,c:i===2?PAPER:slate,face:'neutral',dress:i===1}));
    crowd[0].yes(syll+.4);
    off(speech,anger-.8);off(s,anger-.28);
    orator.p(anger-.51,'tense','frown',.47);orator.shakeBody(tl,anger,.8,.41,4);
    heart27(ctx,orator,anger-.24);
    orator.p(anger+.36,'point','angry',.37,{lean:12,a1:90});
    orator.say(anger+.8,1.27,'angry','talkf');
    const victim=crowd[2];
    victim.p(anger+.37,'tense','wow');victim.p(expel-.88,'relax','sad',.57,{head:20,lean:7});
    crowd[3].w(expel-1.18,847,.78);crowd[3].turn(tl,expel-.34,-1);
    victim.p(expel-.61,{y:450},null,.36);victim.w(expel-.53,953,1.5);victim.fade(tl,expel+.31,0,.67);
    crowd[1].turn(tl,expel-.4,1);crowd[1].p(expel,'reach','worry');
  });
  scene(3,5,'g_school',ctx=>{
    const {tl,actor,child,T,floor,on,off,svg,note}=ctx;
    const teach=T(4,'老师'),praise=T(4,'夸他'),model=T(4,'榜样'),turn=T(5,'转回来'),self=T(5,'自己');
    floor(107,906);
    const a=actor(256,242,{...parent}),k=child(514,176,{f:-1,face:'worry',pose:'carry'}),b=actor(764,250,{dress:true,f:-1,c:slate});
    const title=note(500,80,'卷一　·　第十九章',0,cream,36);
    const book=bookInHand(ctx,k,.25,.78);
    a.p(.4,'think');k.p(.12,{head:14});off(title,T(4)+.49);
    a.p(teach-1.16,'point','frown',.52,{a1:64});a.say(teach-.66,1,'frown','talkf');a.gesture(tl,teach-.83,1.36,.38,1.1);
    k.p(teach-.15,{head:28,lean:8},'sad');a.p(praise+.06,'stand');
    b.p(praise-.43,'open','happy',.59,{a2:-24});b.say(praise,.97,'smile','talkh');
    k.turn(tl,praise-.09,1);k.p(praise+.34,{head:-12,lean:0},'smile');
    k.blush(tl,praise+.58);b.yes(model-.48,2);
    a.fade(tl,turn-.53,0,.77);b.fade(tl,turn-.27,0,.84);off(book,turn);
    k.p(turn,'think','look',.94,{sc:1.4,head:2});
    k.p(self+.65,'relax','neutral',.65,{head:14});
    ctx.touch(k,1,self-.47,ctx.end+.3,()=>k.chestAt(k.st),.48);
    note(504,83,'小时候的我，又是什么样子？',self+.52,cream,37);
  });
  bg(5,'v_child');
  words(6,6,'tolle',[6,'label','卷一 · 第十九章'],[[6,'十一句'],'main','通读十一句']);
  [
    [7,'g_school',0],[8,'hands',1],[9,'melencolia',2],[10,'games',3],[11,'brioche',4],
    [12,'games',5],[13,'tavern',6],[14,'samuel',7],[15,'money',9],[16,'sunrise',10]
  ].forEach(([i,art,j])=>book(i,i,art,'卷一 · 第十九章',original[j]+(i===14?original[8]:'')));
  words(17,17,'letter',[17,'label','一份清单'],[[17,'撒谎'],'line','撒谎　　偷吃　　作弊'],[[17,'只许'],'warm','只许自己作弊，不许别人作弊。']);
  scene(18,20,'cassatt',ctx=>{
    const {tl,T,child,actor,note,off,sun,floor}=ctx;
    floor(238,819);
    const p=actor(643,284,{f:-1,veil:cream,dress:true}),k=child(246,151,{face:'happy'});
    const ask=note(403,84,'这是孩子的天真吗？',.13,light,35);
    const no=T(19,'不是'),small=T(19,'是他们的小');
    k.w(.12,384,1.44);p.p(.61,'think','look',.61,{head:21});
    k.p(1.55,'reachUp','smile');
    off(ask,no-.26);p.p(no-.17,'stand','neutral',.67,{head:19});p.p(no+.43,{head:9},null,.53);
    k.p(no+.75,'relax','look',.52,{head:-27});p.p(T(19,'孩子身上'),'kneel1','smile',1,{head:19,a1:57,e1:39});
    k.w(small-1.83,527,1.33);k.p(small-.75,'reachUp','happy');
    p.p(small-.55,{lean:17,a1:50,e1:17,a2:36,e2:36},'happy',.66);
    ctx.touch(p,1,small-.31,ctx.end+.42,()=>wrist(k,1),.32);
    sun(506,251,168,small-.65,1.1,.34);note(470,88,'小',small-.38,GOLD,51);
    p.yes(T(20)+.22);k.p(T(20)+.27,{head:-14},'content');
  });

  // 第一句。分数留在纸上；嫉妒在孩子抬头的那一刻才露出来。
  reread(21,1,'g_school');
  scene(22,24,'schoolmistress',ctx=>{
    const {actor,child,note,svg,floor,T,on,off,tl,back}=ctx;
    floor();const a=actor(805,251,{f:-1,...parent,pose:'point',face:'frown'}),k=child(300,207,{pose:'tense'});
    const voice=T(22,'念错'),hate=T(22,'恨一个人'),lying=T(23,'躺在'),field=T(24,'战场');
    const front=group(back);
    path(front,'M341 419 V122 Q500 9 659 122 V419 M366 420 V138 Q500 44 634 138 V420 M319 420 H682',wood,4);
    const threshold=note(500,139,'风　尚',.17,cream,31);
    a.p(voice-.51,'point','angry',.41,{lean:14,a1:72});a.say(voice,1.06,'frown','talkf');
    k.p(voice-.11,'face','sad');k.blush(tl,voice+.5);k.p(hate-.56,'cross','frown');
    a.p(hate-.55,'relax','neutral');a.w(hate+.16,951,1.37);a.fade(tl,hate+.52);
    const h=heart27(ctx,k,hate-.11);
    k.p(T(23),'stand','tired',.6);k.w(T(23)+.41,514,1.65);
    k.p(lying-.94,'sitFloor','sad',.78);k.p(lying-.17,'lie','worry',1.12);
    off(h,lying);off(threshold,field-1.68);
    note(502,141,'鏖战的沙场',field-1.48,red,34);
    const cross=group(svg,500,220);
    [-1,1].forEach((dir,j)=>{
      const sword=group(cross,0,0,dir*46);
      path(sword,'M-5 21 V-52 L0 -66 L5 -52 V21 Z M-17 21 H17 M0 21 V46',cream,3,ink);
      on(sword,field-1.01+j*.23,.43);
    });
  });
  paired(25,26,'schoolmistress','心里究竟怕什么？',
    [25,'他怕','说错话、写错字',[25,'说错话']],
    [26,'他不怕','嫉妒没有写错的人',[26,'嫉妒']]);
  scene(27,29,'g_school',ctx=>{
    const {tl,T,child,actor,svg,back,floor,off,on,note}=ctx;
    floor();
    const a=child(300,217,{pose:'carry'}),b=child(737,213,{...pupil,pose:'carry',face:'smile'});
    const wrong=T(27,'错了三个'),correct=T(27,'一个都没错'),home=T(28,'回到家'),glare=T(28,'看同桌'),envy=T(28,'带着恨'),grade=T(29,'分数'),unseen=T(29,'嫉妒');
    const sheet=hold(ctx,a,paper27(svg,3),0,1,27,21,8),other=hold(ctx,b,paper27(svg),0,1,-27,21,-8);
    a.p(.15,{head:15,lean:7});b.p(.43,{head:14,lean:6});
    sheet.marks.forEach((m,i)=>on(m,wrong-.28+i*.23,.26));other.marks.forEach((m,i)=>on(m,correct-.47+i*.18,.26));
    a.p(wrong,{head:23,lean:10},'worry');a.sweat(tl,wrong+.45);
    b.p(correct-.3,{head:-9,lean:0},'happy');b.hop(tl,correct+.25,13,1);
    const wrongText=note(298,105,'错了三个',wrong-.16,red),ok=note(736,105,'全对',correct-.31,mint);
    off(ok,home);b.fade(tl,home,0,.8);off(other,home,.8);
    a.p(home,'relax','sad',.8,{head:13,a1:28,e1:50,aw:.1});
    a.w(home+.7,465,1.82);off(wrongText,home+.54);
    a.p(T(28,'难过')-.28,'carry','sad',.55,{head:18,lean:8});
    const memory=group(back);oval(memory,740,296,128,143,rgba(sky,.5),2,rgba(sky,.065));
    on(memory,glare-1,.65);b.fade(tl,glare-.86,.66,.54);on(other,glare-.86,.54,.66);
    a.p(glare-.82,{head:-9,lean:0,a1:35,e1:37},'frown',.57);a.p(envy-.42,{lean:7,head:-6,a2:8,e2:77},'angry',.41);
    heart27(ctx,a,envy-.63,18);a.shakeBody(tl,envy,.78,.32,4);
    b.fade(tl,T(29)-.22);off(other,T(29)-.22);off(memory,T(29)-.22);
    const adult=actor(750,275,{f:-1,...parent,appear:T(29)+.3});
    adult.w(T(29)+.6,626,1.19);adult.p(grade-.66,'point','look',.68,{lean:19,a1:52,head:21});
    a.p(grade-.18,'give','worry',.68,{head:9,lean:5,a1:45,e1:29});
    adult.gesture(tl,grade+.16,1.45,.27,1.25);adult.p(unseen-.43,'think','frown',.74,{head:24});
    note(524,80,'可曾问过他心里的嫉妒？',unseen-.26,cream,34);
    a.p(unseen+.06,{head:17,lean:8},'sad');
  });
  bg(28,'dehooch');
  verse(30,30,'bible','雅各书 3:16','在何处有嫉妒、纷争，','就在何处有扰乱和各样的坏事。');
  scene(31,33,'gleaners',ctx=>{
    const {actor,child,floor,T,tl,on,svg,off}=ctx;
    floor();
    const brothers=[189,327].map((x,i)=>actor(x,230-9*i,{c:i?slate:cream,face:'neutral',beard:!i}));
    const father=actor(807,251,{f:-1,...parent}),j=child(561,194,{c:GOLD});
    const see=T(32,'见父亲'),hatred=T(32,'就恨'),silence=T(32,'不与他'),sold=T(33,'卖到');
    brothers[0].p(.29,'think','look');brothers[1].p(T(31,'嫉妒'),'cross','frown');
    father.p(see-1.2,'give','happy',.68,{lean:7});j.w(see-1.28,703,1.47);j.p(see+.26,'reachUp','happy');
    ctx.touch(father,1,see-.15,hatred+.19,()=>[j.st.x+9,j.st.y-195],.27);
    father.yes(see+.62);father.p(hatred+.06,'relax','smile');j.p(hatred-.39,'relax','smile');
    brothers.forEach((p,i)=>{p.p(hatred-.72+i*.3,'cross','angry',.55,{head:6,lean:-5});p.turn(tl,silence-.4+i*.24,-1,.53)});
    j.turn(tl,silence-.73,-1);j.p(silence,'reach','worry',.67);
    father.fade(tl,T(33)-.66);brothers[1].turn(tl,T(33)-.46,1);brothers[1].p(T(33),'point','neutral',.44);
    j.p(sold-.72,'relax','sad',.45,{head:18});j.w(sold-.68,932,2.11);j.fade(tl,sold+.56,0,.92);
    for(let i=0;i<3;i++)on(coinG(svg,411+i*22,284,10),sold-.07+i*.15,.21);
  });
  together(31,'创世记 37:4','约瑟的哥哥们见父亲爱约瑟过于爱他们，','就恨约瑟，不与他说和睦的话。');
  bg(33,'g_carthage');
  words(34,34,'v_child',[34,'warm','嫉妒'],[[34,'心里'],'line','常从心里一点不服气开始。']);

  // 第二句。拿到神面前的，也包括奖状。
  reread(35,2,'hands');
  scene(36,38,'letter',ctx=>{
    const {tl,T,actor,child,svg,off,note,floor,sun}=ctx;
    floor();const a=actor(245,263,{...parent}),k=child(572,235,{f:-1,face:'worry'}),shame=T(36,'挨骂'),praise=T(36,'被人夸'),caught=T(37,'抓住'),good=T(38,'称赞'),pray=T(38,'神面前');
    a.p(.27,'cross','frown');k.p(.35,'bow','sad');
    a.p(shame-.56,'point','angry',.42,{a1:59});a.say(shame-.22,.97,'neutral','talkf');
    const left=note(338,83,'挨骂的事',shame-.34,red);
    a.p(praise-.48,'open','happy',.7,{a2:-63});k.p(praise-.58,'carry','grin');k.blush(tl,praise+.13);
    const praiseText=note(659,83,'被夸的事',praise-.29,GOLD);
    const sheet=hold(ctx,k,paper27(svg),praise-.38,1,-17,18,-5);
    a.p(caught-.45,'point','frown',.45,{a1:76});a.gesture(tl,caught,1.3,.32,1.2);
    k.p(caught-.19,{head:20,lean:8,a1:10,e1:19},'sad');
    a.fade(tl,T(38)-.53,0,.86);off(left,T(38)-.42,.82);
    k.turn(tl,T(38)-.37,1,.61);k.p(good-1.05,'carry','look',.76,{head:11});
    off(praiseText,good+.1,.68);
    sun(782,185,184,good+.11,1.8,.56);k.p(pray-1.2,'kneelPray','content',1.02);
    k.p(pray-.1,{a1:84,e1:32,a2:80,e2:34,head:-15,lean:3},'look',.94);
  });
  bg(38,'hands');
  words(39,39,'v_child',[39,'label','那时的生活标准'],[[39,'标准'],'line','让夸他的人满意。']);
  scene(40,40,'dehooch',ctx=>{
    const {T,tl,actor,child,svg,floor,say,off}=ctx;
    const score=T(40,'好成绩'),parents=T(40,'爸妈'),before=T(40,'做一件事'),teacher=T(40,'老师');
    floor();
    const mother=actor(223,267,{dress:true,c:cream}),k=child(508,206,{pose:'carry',f:-1}),t=actor(811,257,{...parent,f:-1,appear:before-.73});
    const sheet=hold(ctx,k,paper27(svg),.11,1,-28,28,-12);
    k.p(.44,{head:11,lean:7},'look');k.p(score-.52,{head:-9,lean:-5},'happy');k.hop(tl,score+.09,9);
    k.w(score+.47,369,1.37);k.p(parents-.45,'give','worry',.54,{head:-21});
    mother.p(parents-.14,'think','look',.49,{lean:12,head:12});
    mother.p(parents+.53,'relax','happy',.64,{a1:61,e1:21});mother.yes(parents+.99,2);
    k.p(parents+.94,{head:-7},'smile');mother.fade(tl,before-.23);off(sheet,before-.26);
    k.turn(tl,before-.17,1);k.p(before+.17,'relax','neutral');k.w(before+.49,554,1.57);
    k.p(teacher-.81,'think','worry',.63,{head:-12});
    t.p(teacher-.26,'cross','neutral');say(532,102,316,570,215,'老师会不会喜欢？',teacher-.28,sky,'think');
  });
  verse(41,43,'paulprison','加拉太书 1:10','我现在是要得人的心呢？还是要得神的心呢？','我岂是讨人的喜欢吗？','若仍旧讨人的喜欢，我就不是基督的仆人了。');
  words(44,44,'solomon',[44,'line','讨好人，可以讨好到什么地步？']);
  verse(45,45,'pollice','马可福音 15:15','彼拉多要叫众人喜悦，就释放巴拉巴给他们，','将耶稣鞭打了，交给人钉十字架。');

  // 巧思一。三扇窗格投下三条透视一致的光带。尘埃一直在，只在光经过时才可见。
  scene(46,47,'sunbeams',ctx=>{
    const {T,tl,end,back,svg,move,on,actor,sun,floor}=ctx;
    floor(105,905);
    const room=T(47),clean=T(47,'挺干净'),ray=T(47,'一道阳光'),see=T(47,'你才看见'),air=T(47,'空气里'),table=T(47,'桌上'),floorCue=T(47,'地上');
    const pane=group(back);
    path(pane,'M155 69 H305 V233 H155 Z M205 69 V233 M255 69 V233 M155 151 H305 M143 238 H317',wood,3.5,rgba(ink,.37));
    const paneGlass=on(group(back),ray-.43,1.33,.89);
    for(let col=0;col<3;col++)for(let row=0;row<2;row++){
      mk('rect',{x:158+50*col,y:72+82*row,width:44,height:76,fill:'#efd49b',opacity:.51+.1*row-.06*col},paneGlass);
    }
    sun(227,138,140,ray-.47,1.61,.42);
    const lightField=group(back),dust=group(svg);
    for(let j=0;j<3;j++) {
      const x=156+50*j, x2=424+116*j;
      const band=path(lightField,'M'+x+' 72 l44 0 L'+(x2+99)+' 419 H'+x2+' Z','none',0,'#ffdf98');
      on(band,ray-.35+.09*j,1.35,.095);
      on(path(lightField,'M'+x+' 230 l44 0 L'+(x2+99)+' 419 H'+x2+' Z','none',0,'#ffe2ac'),ray+.05+.12*j,1.13,.079);
    }
    // 固定种子。每颗微尘在横向漂移时只擦过一次光带，不周期性闪烁。
    for(let j=0;j<57;j++){
      const u=(j*47%59)/59,v=(j*31%61)/61, col=j%3, x0=163+col*50, x1=431+116*col;
      const x=x0*(1-u)+x1*u+(.52-v)*(31+36*u)+(22+30*u),y=103+292*u;
      const fleck=dot(dust,x,y,1.26+.71*(j%4),'#ffe8b7');
      const t=ray+.28+u*1.46+(j*29%17)/15;
      on(fleck,t,.69+.53*v,.43+v*.5);
      move(fleck,t-.35,Math.max(1.9,end-t+.4),{attr:{cx:x+17-35*v,cy:y-24-18*u}},'sine.inOut');
      if(j%4===2)ctx.off(fleck,t+2.37,1.07);
    }
    desk(back,453,627,315,Y,{w:4});
    const p=actor(811,248,{f:-1,face:'worry'});
    p.p(.3,'think',null,.73,{head:10});p.w(room+.15,694,1.57);
    p.p(clean-.64,'relax','smile');p.yes(clean+.15);
    p.p(ray-.21,{lean:-3,head:-17,a1:99,e1:42},'look',.81);
    p.p(see-.56,{lean:4,head:1,a1:81,e1:35},'wow',.73);
    p.p(air+.11,{lean:9,head:12,a1:50,e1:6,a2:18,e2:41},'neutral',.85);
    p.p(table-.63,{lean:26,head:15,hy:17,a1:21,e1:34},'worry',.58);
    ctx.touch(p,1,table-.72,floorCue+.27,t=>[611-34*ease((t-table+.12)/.61),311],.26);
    for(let i=0;i<12;i++)on(dot(svg,458+i*14,310-i%3,1.5+i%2,cream),table-.92+i*.05,.49);
    for(let i=0;i<17;i++)on(dot(svg,412+i*18,411-i%4*2,1.4+i%2,cream),floorCue-.62+i*.036,.52);
    p.p(floorCue-.25,'squat','sad',.75,{head:23,a1:24,e1:8});
  });
  verse(48,50,'david','诗篇 31:22','至于我，我曾急促地说，我从你眼前被隔绝。','然而，我呼求你的时候，你仍听我恳求的声音。');
  scene(51,51,'monk',ctx=>{
    const {T,actor,floor,sun,back,off}=ctx;
    floor(208,835);
    const p=actor(351,259,{pose:'bow',face:'sad'}),gap=T(51,'被隔绝'),cry=T(51,'一呼求'),hear=T(51,'神仍然听');
    const wall=group(back);path(wall,'M538 422 V88 H574 V422 M538 158 H574 M538 227 H574 M538 301 H574 M538 372 H574',wood,3,rgba(ink,.8));
    p.p(.37,'tense','worry');p.w(.89,446,1.31);p.p(gap-1.07,'reach','sad',.82);
    p.p(gap-.18,'kneelPray','cry',.87,{head:22});p.tears(ctx.tl,gap+.25,1.29);
    p.p(cry-.59,'kneelUp','look',.88);off(wall,cry-.34,1.17);
    sun(727,146,244,hear-.85,1.21,.62);p.p(hear-.27,'kneelPray','content',.9,{head:-10});
  });

  // 第三句。保罗的话独立排印，彼得的话跟随他在两船之间的俯伏。
  reread(52,3,'melencolia');
  scene(53,54,'dawn',ctx=>{
    const {actor,T,floor,sun,svg,note}=ctx;
    floor(116,884);const p=actor(191,265,{face:'look',pose:'think'});
    const lightAt=T(54,'离光'),marks=T(54,'看得清');
    p.p(.34,'shrug','worry');p.p(T(54)-.78,'relax','neutral',.66);p.yes(T(54)+.4);
    sun(754,207,221,lightAt-1.46,2.2,.56);
    p.w(lightAt-1.69,583,3.18);p.p(marks-.54,'carry','look',.49,{lean:9,head:21});
    const stains=ctx.follow(group(svg),()=>p.chestAt(p.st));
    for(let i=0;i<7;i++)ctx.on(dot(stains,i%3*9-9,i*6-18,4-i%2,ember),marks-.61+i*.12,.49);
    p.p(marks+.62,'bow','sad',.92);note(361,109,'离光越近，看得越清楚。',marks-.15,cream,31);
  });
  bg(54,'sunbeams');
  verse(55,57,'paulprison','提摩太前书 1:15','“基督耶稣降世，为要拯救罪人。”','这话是可信的，是十分可佩服的。','在罪人中我是个罪魁。');
  scene(58,58,'sea',ctx=>{
    const {T,svg,back,on,actor,sun,tl,move}=ctx;
    const miracle=T(58,'行神迹'),fish=T(58,'打上来'),full=T(58,'装满'),kneel=T(58,'俯伏'),plea=T(58,'主啊');
    [0,1,2].forEach(i=>{
      const row=path(back,'M69 '+(414+18*i)+' q31 -12 62 0 t62 0 t62 0 t62 0 t62 0 t62 0 t62 0 t62 0 t62 0 t62 0 t62 0 t62 0 t62 0 t62 0',slate,3-i*.38);
      move(row,.07,2.24,{x:21-15*i,y:-4,repeat:6,yoyo:true});
    });
    const p=actor(516,235,{beard:true,face:'neutral',pose:'tense',extra:{y:385}});
    [307,653].forEach((x,i)=>{
      path(svg,'M'+(x-177)+' 376 q163 13 350 -6 l-46 56 h-238 Z',wood,4,'#483127');
      path(svg,'M'+(x-137)+' 396 h246',cream,1.8);
      for(let j=0;j<7;j++){
        const at=fish-.36+i*.72+.093*j;
        const f=on(FIG18H.fishG(back,0,0,.85+.13*(j%3),j%2?slate:cream),at,.24);
        const tx=x-90+(j%4)*57,ty=368-Math.floor(j/4)*21;
        const item=mover(f,x-105,353,24);
        item.to(tl,at,.39,{x:(x+tx-105)/2,y:ty-49-9*j,r:-24},'power1.out');
        item.to(tl,at+.39,.38,{x:tx,y:ty,r:8-12*(j%2)},'power1.in');
      }
    });
    p.p(.35,'reach','look',.72,{lean:21,head:8});p.p(miracle-.55,'stand','wow',.6,{head:-13});
    sun(831,166,193,miracle-.56,1.43,.47);
    p.p(fish-.9,'squat','neutral',.63,{lean:24});
    p.p(fish-.31,'carry','look',.81,{head:3});p.p(full,'open','wow',.76);
    p.p(kneel-.59,'kneel','worry',.87);p.p(kneel+.16,{lean:60,head:19,a1:32,e1:4,a2:25,e2:9},'sad',.68);
    p.p(plea-.57,'kneelPray','worry',.71,{head:-9});p.say(plea,1.87,'sad');p.p(plea+1.74,{head:20,lean:24},null,.83);
  });
  together(58,'路加福音 5:8','主啊，离开我，我是个罪人！');
  scene(59,59,'tavern',ctx=>{
    const {actor,T,tl,floor,sun}=ctx;floor();
    const a=actor(374,261,{face:'smile'}),b=actor(652,227,{c:slate,f:-1,face:'tired',pose:'bow'});
    const smug=T(59,'还不错'),stand=T(59,'神面前'),day=T(59,'阳光'),ashamed=T(59,'再也不敢');
    a.p(.43,'point','grin',.77,{a1:59});a.p(smug-.61,'cross','happy',.66,{head:-13});a.yes(smug+.14);
    b.fade(tl,stand-1.18,0,.88);a.p(stand-.84,'stand','look',.91,{head:-14});
    sun(708,152,212,stand-.47,1.68,.61);a.p(day-.49,'carry','worry',.71,{head:13});a.p(ashamed-.64,'kneelPray','sad',1.26);
  });

  // 第四句。台上台下先后做同一个动作；接着让三个借口由同一个孩子说完。
  reread(60,4,'games');
  scene(61,62,'pollice',ctx=>{
    const {actor,child,tl,T,on,back,floor,note}=ctx;
    floor();const show=T(62,'看戏'),copy=T(62,'模仿');
    on(FIG17H.stageG(back,344,Y,423,309),.05);
    const player=actor(359,183,{extra:{y:380},face:'smile',c:cream}),k=child(799,207,{f:-1,face:'look'});
    note(486,57,'一　爱玩，爱看戏',T(62)-.21,GOLD,32);
    k.w(.69,683,1.14);k.p(show-1.3,'think','look',.6);
    player.p(show-1.06,'bow','happy',.69);player.p(show-.37,'open','grin',.78,{a1:134,a2:-95});
    player.hop(tl,show+.42,17);player.p(show+.96,'pointUp','smile',.47);
    k.p(copy-1.53,'bow','happy');k.p(copy-.91,'open','grin',.63,{a1:134,a2:-95});k.hop(tl,copy-.21,16);k.p(copy+.32,'pointUp','smile',.47);
  });
  scene(63,63,'schoolmistress',ctx=>{
    const {T,child,floor,on,off,svg,tl}=ctx;
    floor();const prank=T(63,'恶作剧'),school=T(63,'学校'),doIt=T(63,'照着做');
    const k=child(223,210,{pose:'carry',face:'look'}),friend=child(753,200,{...pupil,face:'smile',appear:school-1.36});
    const handset=hold(ctx,k,FIG16H.screenG(svg,0,0,32,58),0,1,7,-19,10);
    const screen=on(group(svg),.18);
    mk('rect',{x:475,y:97,width:223,height:206,rx:16,stroke:slate,'stroke-width':3,fill:ink},screen);
    const prankster=person(screen,{x:585,y:274,h:140,hair:true,face:'smile'});
    prankster.pose(tl,prank-.5,'open',.42);prankster.face(tl,prank-.27,'wow');prankster.hop(tl,prank,22);
    k.p(.32,{head:7,a1:67,e1:62},'look');k.p(prank+.43,{head:-2},'laugh');k.shakeBody(tl,prank+.51,.86,.58,4);
    off(screen,school-2.06);off(handset,school-1.97);k.p(school-1.93,'relax','grin');k.w(school-1.67,611,1.97);
    k.p(doIt-.31,'open','wow',.35);k.hop(tl,doIt+.04,26);
    friend.p(doIt+.18,'tense','wow',.26,{lean:-13});friend.hop(tl,doIt+.32,14);friend.p(doIt+.84,'cross','frown');
  });
  scene(64,65,'letter',ctx=>{
    const {T,child,actor,floor,note,tl}=ctx;
    floor();note(500,72,'二　撒谎',T(64,'撒谎')-.23,red,35);
    const k=child(444,181,{pose:'tense'}),times=[T(65,'伴读'),T(65,'老师'),T(65,'父母')];
    [216,678,851].forEach((x,i)=>{
      const a=actor(x,225+7*i,{f:i?-1:1,appear:times[i]-.91,c:[cream,slate,light][i],dress:i===2});
      a.p(times[i]-.08,'cross','frown',.46,{head:7});
      note(x,144,['伴读的家人','老师','父母'][i],times[i]-.36,cream,26);
    });
    k.p(.27,'shrug','look');k.turn(tl,times[0]-.94,-1);k.say(times[0]-.22,.79,'neutral');
    k.turn(tl,times[1]-.46,1);k.p(times[1]-.27,'point','worry',.46);k.say(times[1]+.23,.97,'worry');
    k.p(times[2],'tense');k.sweat(tl,times[2]+.18);
  });
  scene(66,67,'g_rome',ctx=>{
    const {T,tl,actor,child,floor,back,on}=ctx;
    floor();const a=actor(218,237,{...parent}),k=child(458,173,{f:-1,face:'look',pose:'carry'});
    const teach=T(66,'训蒙'),law=T(66,'律法'),walk=T(67,'送孩子'),read=T(67,'看着他');
    const school=on(schoolG(back,800,Y,226,208),walk-1.34,.83);
    a.p(.4,'point','smile',.9,{a1:66});a.say(teach-.42,1.31,'neutral');a.gesture(tl,teach-.47,1.37,.42,1);
    k.p(teach,{head:-17},'smile');k.yes(teach+.5);bookInHand(ctx,k,law-.58,.84);
    a.p(law-.57,'give','look');k.p(law+.26,{head:17,lean:7},'neutral');
    a.p(T(66,'第十四章'),'relax','neutral');k.turn(tl,walk-1.67,1);k.p(walk-1.4,{aw:.15,lean:0,head:5});
    a.w(walk-1.23,498,2.04);k.w(walk-1.14,641,1.84);
    k.p(read-.34,{head:21,a1:41,e1:91,lean:6});a.p(read-.62,'stand','smile',.6,{lean:13,head:14});a.yes(read+.22);
  });
  together(66,'加拉太书 3:24 · 节选','律法是我们训蒙的师傅。');
  bg(67,'g_school');
  scene(68,71,'dehooch',ctx=>{
    const {T,actor,child,floor,say,off,tl,back}=ctx;
    floor();const a=actor(754,253,{f:-1,c:cream,dress:true,face:'smile'}),k=child(264,198,{face:'look'});
    const play=T(68,'为了玩'),lies=[T(68,'作业做完'),T(69),T(70)],dislike=T(71,'讨厌');
    ctx.on(marble27(back,193,402,18),play-.54);
    k.turn(tl,.36,-1);k.p(play-.55,'point','happy',.53,{a1:23,head:19});k.turn(tl,play+.26,1);
    ['作业做完了。','今天老师没布置作业。','我在同学家写作业。'].forEach((s,i)=>{
      const t=lies[i],next=lies[i+1]??T(71);
      const speech=say(435,89,[231,348,316][i],310,231,s,t-.14,i===2?sky:cream);
      off(speech,next-.47,.31);
      k.p(t-.25,['shrug','pointUp','point'][i],i===2?'worry':'smile',.44,i===2?{a1:34,lean:8}:{});
      k.say(t,Math.min(1.52,next-t-.26),i===2?'worry':'neutral');
      a.p(t+.11,['think','cross','tense'][i],['look','neutral','frown'][i],.61,{head:9});
    });
    k.sweat(tl,T(71)-.27);k.p(T(71)+.17,'tense','worry');
    a.turn(tl,dislike-.69,1,.56);a.w(dislike-.19,913,1.31);
    k.p(dislike-.1,'reach','sad',.63);k.p(dislike+.49,'bow','sad',.69);
  });
  verse(72,72,'letter','歌罗西书 3:9','不要彼此说谎，','因你们已经脱去旧人和旧人的行为。');

  // 第五句。从桌上拿到手，再从手里到嘴边；第二颗从一只手传向另一只手。
  reread(73,5,'milkmaid');
  scene(74,76,'brioche',ctx=>{
    const {child,svg,back,tl,T,floor,note,on,off,follow,touch}=ctx;
    const cupboard=T(75,'储藏间'),table=T(75,'饭桌上'),eat=T(76,'嘴馋'),bribe=T(76,'收买');
    floor();
    const shelf=group(back,166,181);
    path(shelf,'M0 237 V0 H166 V237 Z M0 60 H166 M0 128 H166 M0 192 H166 M76 192 V235',wood,3,rgba(ink,.44));
    [37,74,128].forEach(x=>path(shelf,'M'+(x-10)+' 99 v-8 h20 v8 q12 22 0 26 h-20 q-12 -6 0 -26 Z',wood,2.3,rgba(wood,.19)));
    desk(back,474,650,317,Y);
    oval(back,558,317,72,8,cream,2,rgba(cream,.17));
    const k=child(391,202,{f:-1,face:'look'}),friend=child(879,191,{...pupil,face:'neutral',appear:bribe-.96});
    const label=note(521,97,'三　偷',0,GOLD,36);off(label,T(76)-.33);
    k.p(cupboard-1.06,'reach','worry',.53,{lean:17,head:12});
    const left=candyG(svg,0,0,red,.7),right=candyG(svg,0,0,GOLD,.77);
    on(left,0,.27);on(right,0,.27);
    k.p(cupboard-.05,{lean:4,a1:20,e1:63,aw:.11},'look');k.turn(tl,cupboard+.46,1);
    k.w(table-1.01,445,.82);k.p(table-.33,'reach','worry',.41,{a1:23,e1:41,lean:21,head:12});
    touch(k,1,cupboard-.58,cupboard+.26,()=>[302,232],.27);
    touch(k,2,table-.42,table+.5,()=>[515,300],.3);
    follow(left,t=>t<cupboard?[302,232]:wrist(k,1,0,-6));
    k.p(table+.57,'carry','grin',.51,{head:20,a1:23,e1:42});
    k.p(eat-1.13,{a1:37,e1:129,a2:31,e2:36,lean:4,head:11},'look',.6);
    touch(k,1,eat-.82,eat+.36,()=>{const [x,y]=k.headAt(k.st);return [x+14,y+15]},.28);
    off(left,eat-.31,.28);k.p(eat-.21,{head:-7,a1:18,e1:29},'content',.57);k.yes(eat+.31,2,4);
    friend.w(bribe-.58,769,1.24);friend.p(bribe+.03,'cross','neutral');
    k.p(bribe-.94,'carry','smile',.66,{aw:.18});k.w(bribe-.65,655,2.02);k.p(bribe+1.22,'give','happy',.73);
    const handoff=bribe+2.08;
    friend.p(handoff-.61,'reach','look');touch(friend,1,handoff-.39,handoff+.26,()=>wrist(k,2),.2);
    follow(right,t=>t<table?[515,300]:t<handoff?wrist(k,2,0,-6):wrist(friend,1,0,-6));
    k.p(handoff+.21,'relax','look');friend.p(handoff+.07,'carry','grin',.62);friend.yes(handoff+.67);
  });
  bg(76,'games');
  scene(77,78,'games',ctx=>{
    const {T,tl,svg,child,floor,follow,on,note,touch}=ctx;
    const love=T(77,'本来也喜欢'),ask=T(77,'拿东西'),buy=T(78,'买朋友'),sell=T(78,'卖给他');
    floor();const k=child(202,207,{pose:'carry'}),a=child(574,191,{...pupil,face:'happy'}),b=child(787,208,{c:mint,face:'smile',f:-1});
    const ball=on(marble27(svg,0,0,23,red),0),m=mover(ball,730,397);
    a.turn(tl,.15,1);m.to(tl,.24,.98,{x:603,y:397,r:-272});
    a.hop(tl,.69,12);m.to(tl,1.17,1.21,{x:762,r:125});b.hop(tl,1.91,18);m.to(tl,2.33,1.22,{x:691,r:-43});
    k.p(love-.58,'wave','happy',.59,{a2:42,e2:47});k.waveHand(tl,love,1.06);k.p(love+.89,'carry','smile',.68,{aw:.19});
    k.w(ask-1.93,447,1.65);a.turn(tl,ask-1.15,-1);a.p(ask-.52,'give','neutral');b.p(ask-.18,'cross','frown');
    const sweet=on(candyG(svg,0,0,GOLD,.85),ask+.01);k.p(buy-.72,'give','worry');
    touch(a,1,buy-.53,buy+.32,()=>wrist(k,1),.31);follow(sweet,t=>t<buy?wrist(k,1,0,-7):wrist(a,1,0,-7));
    k.p(buy+.15,'relax','look');a.p(buy+.34,'carry','smile');b.p(buy+.48,'point','happy',.54,{a1:42});
    note(311,110,'用零食买朋友',buy-.38,GOLD,32);note(706,110,'把陪伴卖给他',sell-.97,cream,32);
    a.p(sell-.54,'wave','happy',.62,{a1:43,e1:54,a2:124,e2:18});
    m.to(tl,sell-.47,1.19,{x:482,r:-596});k.hop(tl,sell+.29,12);k.p(sell+.42,'open','happy');
  });
  scene(79,79,'money',ctx=>{
    const {T,tl,svg,back,floor,child,on,off,follow}=ctx;
    const money=T(79,'拿钱'),snack=T(79,'买零食'),share=T(79,'同学'),command=T(79,'指挥');
    floor();
    const bag=on(purseG(back,239,271,1.91),.05);desk(back,136,288,306,Y);
    const k=child(337,217,{f:-1,face:'look'}),a=child(673,195,{...pupil,appear:snack-.87}),b=child(822,202,{f:-1,c:mint,appear:snack-.52});
    k.p(money-1.39,'reach','worry',.69,{lean:22,a1:69,e1:35});
    ctx.touch(k,1,money-.85,money+.19,()=>[257,248],.33);
    const coin=hold(ctx,k,coinG(svg,0,0,12),money-.4);k.p(money,'carry','neutral',.52,{aw:.14});k.turn(tl,money+.24,1);
    k.w(money+.57,554,1.39);off(coin,snack-.16,.33);
    k.p(share-.61,'give','smile');
    const pack=on(candyG(svg,0,0,GOLD),snack-.01);
    a.p(share-.46,'give','happy');ctx.touch(a,1,share-.32,share+.52,()=>wrist(k,1),.21);
    follow(pack,t=>t<share+.07?wrist(k,1,0,-5):wrist(a,1,0,-5));
    a.p(share+.54,'carry','grin');b.p(share+.72,'reach','smile');b.w(share+.91,771,.87);
    k.p(command-1.63,'open','laugh',.62);k.p(command-.68,'pointUp','talk',.59);k.gesture(tl,command-.17,.79,.52,1.12);
    a.yes(command-.19);b.yes(command+.07);
  });
  scene(80,81,'pears',ctx=>{
    const {T,tl,back,svg,actor,floor,on,follow,note,touch}=ctx;
    floor();const p=actor(208,247,{face:'look',hair:true});
    const steal=T(80,'偷了'),pear=T(81,'梨');
    const tree=treeG(back,704,Y,298);on(tree.g,.02,.73);const fruit=group(svg);
    path(fruit,'M0 -17 Q-8 -19 -9 -8 C-11 -1 -25 10 -12 18 Q0 24 12 18 C24 9 11 -1 9 -8 Q8 -18 0 -17 Z',GOLD,2.3,'#9c823b');
    path(fruit,'M0 -17 Q0 -26 5 -29 M3 -24 Q11 -33 18 -30 Q14 -20 3 -24',leaf,2.4);
    follow(fruit,t=>t<steal?[614,247]:wrist(p,1,0,14));
    p.w(.38,534,2.57);p.p(steal-1.34,'stand','worry',.63,{head:-12});p.p(steal-.72,'reach','look');
    touch(p,1,steal-.78,steal+.36,()=>[614,233],.29);
    p.p(steal+.25,'carry','neutral',.73,{head:14});p.p(pear-1.02,{a1:55,e1:72,head:4},'look',.64);
    note(367,107,'卷二　·　偷梨',pear-.61,cream,34);
  });

  // 第六、七句。棋子和分界线相同，换一换是谁越过了界。
  reread(82,6,'games');
  scene(83,84,'games',ctx=>{
    const {T,tl,child,back,svg,floor,note,on,off,touch}=ctx;floor();
    const a=child(349,218,{face:'look'}),b=child(662,203,{...pupil,face:'grin'});
    const win=T(84,'想赢'),trick=T(84,'骗人的手段');
    note(500,88,'四　作弊',T(83,'作弊')-.24,GOLD,34);
    desk(back,409,595,320,Y);for(let i=0;i<6;i++)path(back,'M'+(431+27*i)+' 312 v10',cream,2.8);
    const token=mover(marble27(svg,0,0,11),428,304);marble27(back,538,304,11,red);
    a.p(.48,'think','look',.54,{head:16,lean:8});b.p(.53,'point','laugh',.68,{a1:48,head:11});
    a.p(win-.79,'tense','frown',.43,{lean:8});b.turn(tl,trick-1.43,1);b.p(trick-1.04,'stand','neutral');
    a.p(trick-1.11,'reach','worry',.59,{lean:23,head:13});a.w(trick-.49,397,.71);
    touch(a,1,trick-.97,trick+.92,()=>[token.st.x,token.st.y-6],.25);
    token.to(tl,trick-.37,.94,{x:485,r:218},'sine.inOut');a.p(trick+.57,'open','grin',.63);
    b.turn(tl,trick+.73,-1);b.p(trick+1.01,'think','look',.48,{head:12});
  });
  scene(85,85,'games',ctx=>{
    const {tl,T,child,svg,back,floor,on,note}=ctx;
    const peek=T(85,'偷看'),hop=T(85,'跳房子'),cross=T(85,'踩'),hack=T(85,'偷偷开'),screen=hack-2.1;
    floor(38,340);floor(356,641);floor(668,954);
    const a=child(117,166,{face:'neutral'}),b=child(262,162,{...pupil,pose:'carry'});
    const cards=hold(ctx,b,group(svg),.02,1,-6,-8,-13);
    [-1,0,1].forEach(j=>{const c=group(cards,j*12,0,j*18);path(c,'M-11 -24 H11 V8 H-11 Z',cream,1.7,ink);dot(c,0,-9,3.4,red)});
    note(178,154,'偷看牌',peek-.12,cream);a.p(peek-.51,'stand','look',.74,{lean:33,head:16,a1:-14});
    b.p(peek+.8,{head:5,a1:22,e1:103},'frown');a.p(peek+1.04,'stand','neutral',.48,{head:-13});
    const k=child(411,173,{appear:hop-.47,face:'smile'});
    const boxes=group(back);
    path(boxes,'M381 420 L365 457 H615 L596 420 Z M447 420 L442 457 M515 420 L521 457',slate,2.2);on(boxes,hop-.69);
    k.p(hop-.31,'squat','look');k.hop(tl,hop+.27,28,1,.34);k.p(hop+.26,'open','happy',.64,{x:503});
    k.p(cross-.11,'stand','wow',.38,{head:26,ft1:12});on(oval(svg,518,420,24,11,red,2.5),cross-.11,.34);
    note(492,154,'踩了线',cross-.25,cream);k.p(cross+.62,'shrug','neutral',.52,{head:-15});
    const gamer=child(728,168,{appear:screen-.56,pose:'sit'}),deskG=group(back);desk(deskG,763,909,354,Y);chair(deskG,gamer,728,Y);
    on(deskG,screen-.59);on(FIG23CH.laptopI(svg,837,335,1.25),screen-.48);
    gamer.p(screen,{lean:14,head:7,a1:61,e1:37},'look');gamer.gesture(tl,hack-.57,1.09,.27,1.94);gamer.p(hack+.38,{head:-9},'grin');
    note(811,154,'开外挂',hack-.41,red);
  });
  words(86,87,'vanitas',[86,'label','想赢的心'],[87,'line','他赢了游戏，'],[[87,'先输给了'],'warm','却先输给了虚荣心。']);
  reread(88,7,'tavern');
  scene(89,91,'games',ctx=>{
    const {tl,T,svg,back,child,floor,note,off,touch}=ctx;
    const them=T(90,'别人作弊'),angry=T(90,'凶'),me=T(91,'自己作弊'),caught=T(91,'被别人发现'),fists=T(91,'动拳头');
    floor(143,846);note(500,68,'五　双重标准',T(89,'第五样'),GOLD,34);
    const a=child(382,211,{face:'look'}),b=child(618,207,{...pupil,face:'worry'});
    desk(back,436,561,314,Y);path(back,'M500 284 v32',wood,3);
    const blue=mover(marble27(svg,0,0,13),552,299),orange=mover(marble27(svg,0,0,13,red),446,299);
    a.p(.44,'think','look',.75,{head:11});b.p(.26,'carry','neutral',.71,{head:12});
    b.p(them-.63,'reach','worry',.62,{lean:22,head:12});
    touch(b,1,them-.8,them+1.34,()=>[blue.st.x,blue.st.y-8],.23);
    blue.to(tl,them+.05,.74,{x:522,r:-125});b.p(them+1.04,'stand','neutral');
    a.p(them+.77,'point','angry',.49,{lean:18,a1:65});a.say(them+1.31,1.12,'angry','talkf');a.gesture(tl,angry-.67,1.54,.48,1.39);
    a.p(angry+.08,{head:-9,lean:12,a1:87},'shout',.46);b.p(angry-.08,'tense','worry',.45,{lean:-11});
    b.sweat(tl,angry+.14);b.p(me-1.16,'stand','neutral');
    a.p(me-.83,'reach','worry',.6,{lean:22,head:9});touch(a,1,me-.76,me+.91,()=>[orange.st.x,orange.st.y-7],.21);
    orange.to(tl,me-.27,.55,{x:478,r:138});
    b.p(caught-.28,'point','frown',.45,{a1:59,lean:11});b.say(caught+.57,1.23,'frown','talkf');
    a.p(caught-.27,'cross','angry',.45);a.p(fists-.54,'tense','frown',.58,{a1:48,e1:93,a2:36,e2:87,lean:3});
    a.shakeBody(tl,fists,.89,.58,5);a.p(fists+.62,'cross','angry',.56,{head:-9});b.p(fists+.44,'stand','sad',.64);
  });
  scene(92,93,'games',ctx=>{
    const {T,tl,child,svg,say,floor,touch}=ctx;
    floor();const a=child(412,232,{pose:'squat',face:'look'}),b=child(691,221,{...pupil,face:'neutral'});
    const cheat=T(92,'一个作弊'),catching=T(92,'发现'),shout=T(92,'你才作弊'),push=T(93,'推过去');
    marble27(svg,574,404,15,sky);
    const chip=mover(marble27(svg,0,0,14,red),472,406);
    a.p(cheat-.58,'kneel','worry',.64,{lean:51,head:12,a1:27,e1:8});
    touch(a,1,cheat-.6,cheat+.9,()=>[chip.st.x,chip.st.y-5],.24);chip.to(tl,cheat-.05,.57,{x:505,r:129});
    b.p(catching-.43,'point','look',.54,{a1:35,lean:20});a.p(catching+.16,'stand','frown',.82);
    b.w(catching+.26,563,1.31);b.p(shout-.78,'tense','worry');
    a.p(shout-.64,'point','angry',.41,{lean:11});a.say(shout-.09,.83,'angry','talkf');
    const cry=say(335,90,230,426,194,'你才作弊！',shout-.21,red,'shout');ctx.off(cry,push-.63,.34);
    a.p(push-.84,'tense','angry',.38,{lean:-9,a1:36,e1:89,a2:27,e2:67});
    a.p(push-.41,'give','frown',.41,{x:476,lean:24,a1:89,e1:2,a2:78,e2:5,ft1:39,ft2:-43});
    touch(a,1,push-.23,push+.14,()=>b.chestAt(b.st),.13);
    b.p(push-.09,'open','wow',.36,{x:625,lean:-21,ft1:34,ft2:-24});b.hop(tl,push-.04,8,1,.2);
    b.p(push+.29,'tense','sad',.47,{x:669,hy:12,lean:-3});a.p(push+.24,'cross','frown');
  });
  scene(94,94,'rainy',ctx=>{
    const {T,tl,svg,back,say,off,on,move}=ctx;
    const other=T(94,'别人开车'),complain=T(94,'没素质'),self=T(94,'自己加塞'),rush=T(94,'我赶时间');
    path(back,'M62 251 H940 M62 409 H940',wood,3);
    for(let i=0;i<10;i++)path(back,'M'+(74+i*87)+' 330 h43',slate,2.1);
    const a=mover(on(FIG23CH.carI(svg,0,0,1.52,cream),0),294,365);
    const b=mover(on(FIG23CH.carI(svg,0,0,1.52,sky),0),351,289);
    const c=mover(on(FIG23CH.carI(svg,0,0,1.52,mint),0),737,365);
    a.to(tl,.06,other+1.11,{x:363},'sine.out');
    b.to(tl,other-.24,.76,{x:480,y:299,r:9});b.to(tl,other+.52,.83,{x:548,y:365,r:0});
    const s=say(305,169,236,368,323,'真没素质',complain-.42,cream);
    off(s,self-.47,.36);
    a.to(tl,self-.97,.63,{x:408,y:280,r:-10});a.to(tl,self-.34,1.12,{x:648,y:290,r:3});a.to(tl,self+.78,.76,{x:702,y:363,r:0});
    c.to(tl,self-.89,1.69,{x:884},'sine.inOut');
    say(675,169,236,702,320,'我赶时间',rush-.39,cream);
  });
  scene(95,95,'jdream',ctx=>{
    const {actor,tl,back,svg,T,floor,on,follow,touch,note}=ctx;
    floor();const jacob=actor(222,235,{hair:true,face:'worry'}),isaac=actor(713,276,{...parent,f:-1,pose:'sit',face:'tired',extra:{lean:13,head:9}});
    chair(back,isaac,713,Y,-1);const skin=T(95,'山羊皮'),act=T(95,'假装'),father=T(95,'老父亲');
    note(244,99,'雅各',.02);note(727,99,'以撒',father-2.27,cream);
    jacob.p(.23,'carry','neutral');jacob.p(skin-.71,'think','worry',.76,{a1:71,e1:16});
    const sleeve=follow(group(svg),()=>{
      const [x,y]=jacob.elbowAt(1,jacob.st),[u,v]=wrist(jacob);
      return [x,y,Math.atan2(v-y,u-x)*180/Math.PI];
    });
    on(path(sleeve,'M0 -10 q5 -8 10 -2 q6 -6 10 0 q4 -5 8 -1 v16 q-4 7 -10 4 q-3 6 -9 1 q-5 3 -9 -1 Z',cream,2,'#756654'),skin-.52,.47);
    jacob.p(act-.42,'carry','neutral',.53,{aw:.12,a1:46,e1:42});
    jacob.w(act-.21,544,2.31);jacob.p(father-1.28,'give','worry',.78,{lean:11});jacob.say(father-1.1,.73,'worry');
    isaac.p(father-1.55,{a1:73,e1:24,lean:20,head:9},'sleep',.73);
    touch(isaac,1,father-1.18,ctx.end+.31,()=>wrist(jacob,1,-20,-4),.39);
    isaac.yes(father-.49);
  });
  scene(96,97,'dawn',ctx=>{
    const {tl,actor,floor,T,svg,say,off,on,note,sun}=ctx;
    floor();
    const a=actor(321,248,{hair:true,face:'happy'}),l=actor(655,230,{dress:true,veil:cream,f:-1,face:'neutral',c:slate});
    const dawn=T(96,'早上'),bride=T(96,'利亚'),anger=T(97,'气坏了'),laban=T(97,'拉班'),ask=T(97,'为什么');
    sun(614,126,186,dawn-1.05,1.82,.51);a.p(.33,'carry','happy');l.p(.52,'pray','neutral');
    const veil=on(group(svg),0);path(veil,'M612 202 Q653 163 687 204 L697 335 Q652 351 606 329 Z',cream,2.3,'#70665d');
    a.w(dawn-.94,497,1.86);ctx.move(veil,dawn+.41,.88,{opacity:0,y:-49});
    a.p(dawn+.74,'tense','wow',.39,{lean:-11});a.p(bride-1.31,'think','worry',.66,{head:7});l.p(bride-.41,'bow','sad');
    const tag=note(670,110,'利亚',bride-.62,sky);a.p(bride+.26,'tense','frown');
    off(tag,anger-.91);l.fade(tl,anger-1.03,0,.69);a.w(anger-.84,394,.97);a.turn(tl,anger+.15,1);
    const uncle=actor(793,247,{...parent,face:'neutral',f:-1,appear:anger-.71});uncle.w(anger-.38,677,1.17);uncle.p(laban,'cross','neutral');
    a.shakeBody(tl,anger,1.1,.45,5);a.p(laban-.34,'point','angry',.52,{lean:16});
    say(442,84,326,463,174,'你为什么欺哄我呢？',ask-.31,red);a.say(ask-.05,1.37,'frown','talkf');a.gesture(tl,ask-.04,1.29,.38,1.3);
    uncle.p(ask+.47,'shrug','neutral');
  });
  words(98,98,'jdream',[98,'line','骗过别人的人，'],[[98,'被别人骗'],'warm','被别人骗了一次，就受不了了。']);
  scene(99,99,'bible',ctx=>{
    const {T,tl,svg,actor,floor,follow,on}=ctx;
    floor(145,849);
    const a=actor(290,277,{face:'look'}),b=actor(746,261,{f:-1,c:slate,face:'worry'});
    const needle=T(99,'刺'),own=T(99,'自己'),beam=T(99,'梁木');
    a.p(.26,'think','look');a.p(needle-1.08,'point','frown',.68,{lean:19,a1:113});
    const chip=follow(group(svg),()=>[...b.headAt(b.st),-21]);path(chip,'M-39 -16 L-22 -8 L-28 -14 Z',red,2.7,ember);
    on(chip,needle-1.04,.52);b.p(needle-.27,'face','sad');
    const plank=follow(group(svg),()=>[...a.headAt(a.st),-12+a.st.head*.32]);
    path(plank,'M15 -15 H207 V14 H15 Z M38 -6 q57 8 146 -2 M56 7 q56 -11 137 0 M201 -15 V14',wood,3,'#533e32');
    on(plank,own-.31,.85);a.p(beam-.78,'cross','neutral',.76,{lean:-7,head:-5});a.yes(beam+.07,1,5);
  });
  together(99,'马太福音 7:3','为什么看见你弟兄眼中有刺，','却不想自己眼中有梁木呢？');
  verse(100,101,'paulprison','罗马书 2:1','你这论断人的，无论你是谁，也无可推诿。','你在什么事上论断人，就在什么事上定自己的罪；','因你这论断人的，自己所行却和别人一样。');
  words(102,102,'hands',[102,'label','上一次读过'],[[102,'己所不欲'],'key','己所不欲，勿施于人。'],[[102,'刻在'],'quote','这句话刻在每个人心里。']);
  scene(103,105,'schoolmistress',ctx=>{
    const {T,child,tl,back,floor,svg,note}=ctx;floor();
    const a=child(304,239,{face:'neutral'}),b=child(650,215,{...pupil,face:'look'});
    const know=T(104,'太知道'),cheat=T(104,'别人作弊'),angry=T(104,'火了'),rule=T(105,'这把尺'),self=T(105,'自己');
    a.p(.32,'think','look');a.yes(know-.53,2);b.p(cheat-.72,'squat','worry');
    const m=mover(marble27(back,0,0,15),602,404);m.to(tl,cheat-.22,.51,{x:507,r:-315});
    a.p(angry-.75,'point','angry',.49,{lean:17,a1:62});a.shakeBody(tl,angry-.46,.84,.49);
    b.p(angry-.14,'stand','worry');const rod=hold(ctx,a,rulerG(svg,0,0,0,152),rule-.76,1,63,0,-9);
    a.p(rule-.63,'point','frown',.57,{lean:8,a1:76});a.p(self-.91,{a1:39,e1:43,lean:0,head:12},'look');
    ctx.off(rod,self-.18);a.p(self-.14,'cross','frown',.56,{head:-7});a.turn(tl,self+.19,-1,.48);
    note(490,100,'这把尺，可肯量自己？',rule-.67,cream,34);
  });

  // 第八、九句。第一次问后不马上落答案，给口播留出停顿。
  reread(106,8,'v_child');
  words(107,107,'v_child',[107,'label','清单念完了'],[[107,'这是'],'main','这是孩子的天真吗？']);
  scene(108,109,'cassatt',ctx=>{
    const {T,tl,actor,child,floor,say,off}=ctx;
    floor();
    const a=actor(222,266,{dress:true,c:cream}),b=actor(811,250,{f:-1,...parent}),k=child(430,153,{face:'grin'});
    const small=T(108,'还小'),words=T(109,'童言无忌'),grow=T(109,'长大');
    a.p(.51,'give','smile',.79,{head:11});k.w(.19,582,1.47);k.hop(tl,1.68,12);
    const s=say(274,87,298,254,163,'孩子还小，不懂事。',small-.72,cream);
    a.say(small-.59,1.31,'happy','talkh');a.gesture(tl,small-.73,1.47,.37,1.15);off(s,words-.54);
    b.p(words-.24,'shrug','happy');b.say(words,.88,'smile','talkh');
    const s2=say(674,88,186,786,174,'童言无忌',words-.19,light);off(s2,grow-1.17);
    k.turn(tl,words+.33,-1);k.w(words+.66,414,1.31);
    a.p(grow-1.14,'pointUp','happy');a.say(grow-.51,1.05,'smile','talkh');
    say(342,85,257,250,163,'长大就好了。',grow-.77,cream);k.p(grow-.23,'reachUp','happy');
  });
  reread(110,9,'hands');
  words(111,112,'prayer',[111,'main','不是，主，不是。'],[[112,'可是'],'line','“请许我如此说。”']);
  scene(113,113,'hands',ctx=>{
    const {T,actor,floor,tl,sun}=ctx;floor(220,826);
    const a=actor(466,292,{...parent,face:'worry'});
    const careful=T(113,'小心'),humble=T(113,'谦卑');
    a.p(.46,'think','neutral');a.p(T(113,'不舒服')-.52,'tense','sad',.61,{head:13});
    a.p(careful-1.22,'kneelPray','neutral',1.21);a.p(humble-.51,{head:17,lean:21},'content',.74);a.say(humble+.08,.78,'content');
    sun(659,146,193,careful-1.83,1.81,.46);
  });
  scene(114,116,'v_child',ctx=>{
    const {T,tl,back,child,actor,floor,sun,on}=ctx;floor();
    const k=child(269,187,{face:'smile'}),a=actor(725,263,{f:-1,c:cream,face:'neutral'});
    const game=T(114,'小怪物'),gift=T(115,'好东西'),thank=T(115,'感谢'),heart=T(116,'心');
    const seed=on(sprout(back,501,Y,70),.03,.7);
    k.w(.16,432,1.58);k.p(game-.55,'squat','look',.73,{head:25});
    a.p(.38,'cross','look',.71,{head:15});a.w(T(115)+.11,618,1.52);
    k.p(T(115,'读到')-.6,'kneel1','smile',.67,{head:18,lean:25,a1:31,e1:17});
    ctx.touch(k,1,T(115,'读到')-.48,gift+.32,()=>[490,371],.26);a.p(gift-1.01,'kneel1','smile',.79,{head:19});
    sun(501,301,159,gift-.28,1.64,.4);a.p(thank-.49,'kneelPray','content',.87);
    k.p(thank-.34,'stand','happy',.76,{head:-18});heart27(ctx,k,heart-.63);
    k.p(heart-.41,'think','look',.64,{head:12});a.p(heart-.29,'kneel','neutral',.77,{head:5});
  });
  bg(115,'butterfly');
  scene(117,117,'cradle',ctx=>{
    const {T,tl,svg,back,floor,actor,note}=ctx;
    floor(169,863);
    const envy=T(117,'妒忌'),silent=T(117,'说话'),glare=T(117,'盯着'),milk=T(117,'吃奶');
    const a=actor(639,289,{f:-1,c:cream,dress:true,face:'content',pose:'sit',extra:{a1:26,e1:71,head:19}});
    chair(back,a,639,Y,-1);
    const b=baby(svg,{x:520,y:274,r:30,face:'content',rot:16});
    ctx.touch(a,1,.01,ctx.end+.5,()=>[579,305],.28);
    ctx.touch(a,2,.01,ctx.end+.5,()=>[560,290],.28);
    const k=baby(svg,{x:281,y:326,r:41,face:'look',rot:21});
    path(back,'M186 337 L215 405 H410 L448 337 M199 397 Q314 444 428 397',wood,4);
    note(464,82,'卷一　·　第七章',.08,cream,32);
    k.flail(tl,.28,2,.51,1.48);k.face(tl,envy-.56,'frown');k.to(tl,envy-.6,.81,{head:-9});
    a.p(silent-.62,{head:14,lean:4},'happy');b.face(tl,silent,'suck');b.flail(tl,silent+.22,1.06,.28,1.2);
    k.to(tl,glare-1.63,.81,{x:302,y:318,head:-7});k.face(tl,glare-.93,'angry');
    k.shakeBody(tl,glare-.37,.87,.52,3);k.flail(tl,milk-.81,1.43,.72,2.08);
  });
  verse(118,118,'birth','诗篇 51:5','我是在罪孽里生的，','在我母亲怀胎的时候就有了罪。');
  verse(119,119,'schoolmistress','箴言 22:15','愚蒙迷住孩童的心，','用管教的杖可以远远赶除。');
  words(120,121,'study',[120,'label','海德堡要理问答 · 第五问（大意）'],[[120,'你能'],'quote','你能完全遵守神的律法吗？'],
    [[121,'不能'],'key','不能。'],[[121,'因为'],'quote','因为我生来就倾向于恨神和恨我的邻舍。']);
  scene(122,124,'dehooch',ctx=>{
    const {actor,child,tl,T,on,svg,back,floor,sun,off,note}=ctx;
    floor();const a=actor(722,288,{f:-1,c:cream,dress:true,face:'look'}),k=child(242,163,{face:'neutral'});
    const grow=T(123,'慢慢长大'),sin=T(123,'也有罪'),grace=T(123,'恩典'),wrong=T(124,'做错了'),repent=T(124,'认罪'),mercy=T(124,'赦免');
    const marks=group(back);path(marks,'M127 131 V420',wood,3);
    for(let i=0;i<8;i++)path(marks,'M129 '+(406-34*i)+' h'+(i%2?32:18),wood,2.7);
    k.p(.24,'relax','look',.62,{head:-12});a.p(.46,'give','smile',.6,{head:9});
    a.w(T(123)+.24,385,2.57);a.p(grow-1.02,'point','neutral',.76,{a1:89,lean:9,head:9});
    k.p(grow-.38,{sc:1.24},'smile',1.85);
    ctx.touch(a,1,grow-1.05,sin-.58,()=>[272,Y-166*k.st.sc],.47);
    const h=heart27(ctx,k,sin-.46);k.p(sin-.6,'think','worry',.77,{head:16});
    a.p(sin-.6,'bow','neutral',.69);off(marks,grace-2.68);a.w(grace-2.89,513,1.24);a.turn(tl,grace-1.39,-1);
    a.p(grace-1.08,'kneel1','smile',.88);off(h,grace-.42);
    sun(659,137,192,grace-1.12,1.81,.49);note(665,126,'恩典',grace-.26,GOLD,31);
    k.p(T(124),'stand','neutral',.62,{head:2});k.w(T(124)+.54,397,1.81);
    a.p(T(124,'好孩子')-.64,'kneel','neutral',.78,{head:8,a1:56,e1:31});a.yes(T(124,'好孩子')+.12);
    k.p(wrong-.64,'bow','sad',.56);a.turn(tl,wrong+.24,1,.49);
    a.p(repent-1.32,'kneelPray','content',.87);k.p(repent-.69,'kneelPray','sad',.87);
    openHands(ctx,k,mercy-.91);a.p(mercy-.59,'kneelUp','happy',.93);
  });
  bg(124,'hands');

  // 第十句。两边的人各有自己的伸手、接住和低头的时刻。
  reread(125,10,'money');
  words(126,126,'v_man',[126,'label','为什么说不是天真？'],[[126,'长大以后'],'line','孩子身上的毛病没有消失，'],[[126,'变大了'],'warm','只是变大了。']);
  paired(127,127,'rome','同样是欺骗',
    [127,'小时候','伴读的家人、老师',[127,'陪读']],[[127,'长大'],'长大了','官长、君主',[127,'官长']]);
  // 巧思二。口播“黄金”时，横向掠过最高点的胡桃刚好翻至侧面。
  // 另一面是一枚金币。轨迹在交接前后连续，童年和成人的手各承接一头。
  scene(128,128,'money',ctx=>{
    const {T,tl,child,actor,svg,floor,note,follow,on,off}=ctx;
    floor(118,889);
    const nut=T(128,'胡桃'),older=T(128,'长大了'),gold=T(128,'黄金');
    const release=gold-.68,catchAt=gold+.68;
    const k=child(293,226,{face:'neutral',pose:'carry'}),p=actor(705,276,{f:-1,c:cream,face:'neutral',beard:true,appear:older-.62});
    const before=note(314,90,'小时候',.04,sky,31);off(before,older-.13,.53);
    const after=note(704,90,'长大了',older-.1,GOLD,31);off(after,gold-.67,.46);
    k.p(.3,{a1:38,e1:55,head:11},'look');k.p(nut-.45,{a1:69,e1:45,head:5},'smile');
    k.p(T(128,'小球')-.24,{a1:31,e1:41,lean:5,head:12},'neutral',.62);
    k.p(T(128,'麻雀')-.3,{a1:62,e1:28,head:-12},'look');
    p.p(older-.12,'think','look',.73,{head:10});
    k.p(release-.98,'squat','neutral',.49,{a1:28,e1:19,lean:21});
    k.p(release-.49,'stand','look',.49,{a1:102,e1:21,a2:-21,e2:12,head:-21,lean:11,ft1:21,ft2:-23});
    const start=k.handAt(1);start[1]-=14;
    p.p(release-.14,'stand','look',.58,{head:-17});
    p.p(gold-.14,'reach','look',.82,{a1:89,e1:11,a2:34,e2:48,head:4,lean:6});
    const finish=p.handAt(1);finish[1]-=14;
    k.p(release+.13,{a1:41,e1:18,head:-10,lean:3},'look',.79);
    k.p(catchAt-.21,'relax','neutral',.68,{head:1});
    p.p(catchAt,{a1:47,e1:15,hy:7,lean:14,head:13},'look',.39);
    p.p(catchAt+.39,'carry','neutral',.66,{a1:59,e1:49,head:9,lean:2});
    const body=group(svg),spin=group(body);const shell=walnut27(spin,0,0,1.17);
    const face=group(spin);oval(face,0,0,21,21,'#ffe6a7',2.6,'#9b6c2e');oval(face,0,0,16,16,GOLD,1.65);
    path(face,'M-1 11 q-4 -11 2 -22 M-1 -3 q-11 -1 -8 -7 q8 1 8 7 M-1 2 Q9 1 9 -6 Q0 -5 -1 2 M0 8 Q-10 6 -10 0 Q-2 0 0 8',light,1.7);
    follow(body,t=>{
      const u=clamp((t-release)/(catchAt-release));
      const [x,y]=t<release?wrist(k,1,0,-14):t>catchAt?wrist(p,1,0,-14):mix(start,finish,u);
      const kx=(u-.5)*Math.PI;
      spin.setAttribute('transform','scale('+Math.max(.067,Math.abs(Math.sin(kx)))+' 1)');
      shell.setAttribute('opacity',u<.5?'1':'0');face.setAttribute('opacity',u>=.5?'1':'0');
      return [x,y-137*4*u*(1-u),-17*Math.sin(2*Math.PI*u),1+.38*Math.sin(Math.PI*u)];
    });
    const glint=group(spin);path(glint,'M-18 3 Q-15 -17 3 -18',light,3.1);on(glint,gold+.1,.16);off(glint,gold+.32,.42);
    note(178,322,'胡桃',nut-.33,sky,29);note(821,322,'黄金',gold+.29,GOLD,29);
  });
  scene(129,131,'games',ctx=>{
    const {T,tl,child,svg,on,off,note,floor,touch,follow}=ctx;floor();
    const hit=T(129,'弹珠'),drop=T(130,'丢下胡桃'),grown=T(130,'长大了'),want=T(131,'争胡桃的心'),still=T(131,'没有丢下');
    const k=child(304,218,{pose:'kneel',face:'look'}),b=child(723,189,{...pupil,pose:'squat',face:'neutral'});
    const nut=walnut27(svg),target=mover(walnut27(svg),538,398),marble=mover(marble27(svg,0,0,16),400,402);
    k.p(.3,'kneel','look',.66,{lean:42,head:14,a1:23,e1:16});b.p(.43,{head:19,lean:21});
    touch(k,1,hit-1.66,hit+.22,()=>[376,397],.48);
    k.p(hit-.17,{a1:64,e1:3,lean:33},'happy',.32);
    marble.to(tl,hit-.13,.32,{x:504,r:368},'power1.in');target.to(tl,hit+.19,.91,{x:628,r:210},'power2.out');
    b.p(hit+.29,'stand','wow',.6,{head:21});k.p(hit+.27,'stand','smile',.87,{a1:57,e1:56});
    follow(nut,t=>{
      if(t<drop)return wrist(k,1,0,-12);
      const u=clamp((t-drop)/.64),v=clamp((t-drop-.64)/.42);
      return [366+u*29+v*26,277+122*u*u-42*v*(1-v),u*113+v*82];
    });
    k.p(drop-1.21,{a1:78,e1:10,head:13,lean:5},'neutral',.58);
    k.p(drop+.05,'relax','look',.68,{head:12});note(510,94,'“丢下胡桃”',drop-.31,cream,37);
    b.fade(tl,grown-.51,0,.78);k.p(grown-.77,'stand','neutral',.9,{sc:1.16,head:-9});
    k.p(T(131,'是丢下了')-.7,'think','look',.67,{head:9});
    k.p(want-.79,'reach','frown',.66,{lean:21,head:21,a1:37});heart27(ctx,k,want-.39);
    k.p(still-.51,'cross','frown',.62,{head:7});
  });
  paired(132,132,'letter','同一颗心',
    [132,'玩弹珠耍赖','做假账',[132,'做假账']],
    [[132,'抢秋千'],'抢秋千','抢别人的地',[132,'抢别人的地']],
    [[132,'骗老师'],'骗老师','骗税务局',[132,'骗税务局']]);
  words(133,133,'v_man',[133,'line','心还是那颗心，'],[[133,'玩具'],'key','只是玩具换大了。']);
  scene(134,134,'money',ctx=>{
    const {tl,actor,T,svg,floor,back,note,follow,on,off,touch}=ctx;floor();
    const a=actor(409,263,{beard:true,face:'neutral',pose:'carry'}),b=actor(816,242,{c:slate,f:-1,appear:T(134,'后来')-.67});
    const purse=T(134,'钱袋'),steal=T(134,'偷拿'),coins=T(134,'三十块钱'),sell=T(134,'出卖');
    const bag=hold(ctx,a,purseG(svg,0,0,1.51),.11,2,0,28);
    a.p(purse-.96,{a1:52,e1:92,a2:34,e2:58,head:16},'look',.61);
    touch(a,1,steal-1.38,steal+.1,()=>wrist(a,2,0,11),.31);
    const coin=hold(ctx,a,coinG(svg,0,0,12),steal-.43);
    a.p(steal-.25,{a1:11,e1:35,head:2},'worry',.58);off(coin,steal+.41);off(bag,steal+.81);
    b.w(coins-1.58,593,1.34);b.p(coins-.66,'give','neutral',.66);
    a.p(coins-.61,'give','neutral',.71);
    const money=on(purseG(svg,0,0,1.56),coins-1.03);
    touch(a,1,coins-.41,coins+.73,()=>wrist(b,1),.28);follow(money,t=>t<coins+.27?wrist(b,1,0,25):wrist(a,1,0,25));
    b.p(coins+.68,'stand','neutral');a.p(coins+.71,'carry','neutral',.63,{head:12});
    note(518,87,'三十块钱',coins-.31,cream,37);a.p(sell-.54,'bow','sad',.83);
  });
  scene(135,135,'letter',ctx=>{
    const {T,actor,svg,back,on,off,floor,tl,follow,note}=ctx;floor(164,866);
    const write=T(135,'写悔过书'),first=T(135,'第一次'),gift=T(135,'一条烟'),card=T(135,'购物卡');
    const p=actor(316,270,{...parent,pose:'sit',face:'sad',extra:{head:16,lean:13}});
    chair(back,p,316,Y);desk(back,390,784,306,Y);
    const sheet=group(svg,451,301);path(sheet,'M-63 0 L-42 -18 H57 L41 0 Z',cream,2,'#dfceb0');
    p.p(write-.77,{lean:19,head:9,a1:37,e1:47},'worry',.69);
    const tip=t=>[409+46*clamp((t-write)/3.54)+4*Math.sin(t*9),287+4*Math.cos(14*t)];
    ctx.touch(p,1,.12,first+.09,tip,.41);
    const pen=group(svg);path(pen,'M-19 -37 L4 11',GOLD,4);follow(pen,tip);off(pen,first-.54);
    p.p(first-.55,{head:0,lean:2,a1:31,e1:111},'look',.71);
    const box=group(svg,641,274);path(box,'M-70 -18 H60 L76 -6 V25 H-55 L-70 13 Z M-70 -18 L-55 -6 H76 M-55 -6 V25 M-23 -5 V25',cream,2.4,auburn);on(box,gift-.53);
    const pass=group(svg,744,236,-14);mk('rect',{x:-54,y:-33,width:108,height:66,rx:7,stroke:GOLD,'stroke-width':2.6,fill:'#433b2c'},pass);
    path(pass,'M-54 -16 H54 M-35 13 H5',GOLD,4);on(pass,card-.43);
    note(643,122,'第一次收下的……',first-.4,cream,34);
    p.p(card-.41,{head:14,lean:13,a1:21,e1:141},'sad',.68);
  });
  scene(136,136,'paulprison',ctx=>{
    const {actor,child,tl,T,floor,note,svg,back,on}=ctx;floor(64,471);floor(526,947);
    const small=T(136,'小时候'),rule=T(136,'戒尺'),older=T(136,'长大了'),law=T(136,'法庭'),prison=T(136,'监狱');
    const teacher=actor(185,236,{...parent,face:'neutral'}),k=child(362,171,{pose:'bow',face:'worry',f:-1});
    note(266,97,'小时候',small-.31,cream,31);teacher.p(small-.63,'cross','frown');k.p(small-.12,{head:18},'sad');
    const stick=hold(ctx,teacher,rulerG(svg,0,0,-30,98),rule-.86,1,31,-18);
    teacher.p(rule-1.03,'point','neutral',.78,{a1:71});k.p(rule-.48,'tense','sad',.6,{head:14});
    teacher.p(rule+.21,'relax','neutral',.7,{a1:22,e1:34});
    const p=actor(735,243,{pose:'stand',face:'neutral',f:-1,appear:older-.43});
    note(731,97,'长大以后',older-.46,cream,31);p.p(law-.53,'bow','worry',.73);
    on(barsG(svg,744,Y,232,268),prison-.4,.73);p.p(prison+.14,'kneel','sad',1.03,{head:19,lean:15});
  });
  verse(137,137,'bible','路加福音 16:10','人在最小的事上忠心，在大事上也忠心；','在最小的事上不义，在大事上也不义。');
  verse(138,138,'vanitas','雅各书 1:15','私欲既怀了胎，就生出罪来；','罪既长成，就生出死来。');
  words(139,139,'v_youth',[139,'line','罪也会长大，'],[[139,'跟孩子'],'warm','跟孩子一起长大。']);

  // 第十一句。让出一条路、扶着他走、夹菜、抱起。神的同在仍只以光表现。
  reread(140,11,'samuel');
  scene(141,142,'sunrise',ctx=>{
    const {T,tl,floor,sun,child,actor}=ctx;floor();
    const a=actor(487,230,{c:cream,f:-1,pose:'cross'}),k=child(192,166,{face:'look'});
    const come=T(142,'到我这里来'),allow=T(142,'不要禁止'),belong=T(142,'在天国');
    sun(815,214,209,.21,2.11,.48);
    k.w(.35,367,1.84);a.p(.64,'point','neutral',.68,{a1:65,head:12});
    k.p(T(141,'这样的人')-.62,'relax','worry',.62,{head:-16});
    a.p(T(142,'耶稣说')-.62,'stand','look',.67);a.turn(tl,T(142,'耶稣说')-.28,1,.57);
    a.p(come-.72,'reach','look',.64);k.p(come-.49,'reachUp','smile');
    a.p(allow-.68,'stand','smile',.73,{y:380,sc:.80});a.fade(tl,allow-.43,.42,.69);
    k.p(allow-.54,'stand','happy',.58);k.w(allow-.11,716,2.97);
    k.p(belong+.81,'reachUp','happy',.66);k.hop(tl,belong+1.35,12);
  });
  together(141,'马太福音 19:14','让小孩子到我这里来，不要禁止他们；','因为在天国的，正是这样的人。');
  scene(143,145,'cassatt',ctx=>{
    const {actor,child,tl,T,floor,svg,back,note,touch,on,off}=ctx;
    const k=child(317,147,{face:'smile'}),a=actor(825,278,{f:-1,c:cream,dress:true});
    floor();const small=T(143,'孩子的小'),strength=T(144,'力气小'),lean=T(144,'靠大人'),humble=T(145,'谦卑');
    desk(back,389,607,245,Y);
    const book=on(openBookG(svg,0,0,.86),0,.3);
    k.p(.27,'think','look',.72,{head:-12});a.p(.53,'cross','smile',.61,{head:12});
    k.w(T(143,'纯洁')-.83,377,.8);k.p(small-1.16,'reachUp','look',.67,{head:-18});k.hop(tl,small-.42,14,1,.36);
    k.p(small+.34,'stand','worry',.61,{head:-22});k.p(strength-.91,'reachUp','worry');k.hop(tl,strength-.23,12,1,.29);
    k.p(strength+.38,'relax','sad',.53,{head:-13});
    a.w(lean-2.23,516,2.28);a.p(lean-.91,'reach','smile',.63,{head:18,lean:11});
    touch(a,1,lean-.88,lean+.37,()=>[438,230],.32);
    ctx.follow(book,t=>t<lean?[438,224]:wrist(a,1,0,-9));
    a.p(lean+.17,{hy:35,lean:24,head:16,a1:39,e1:28},'happy',.91);
    k.p(lean+.48,'give','happy',.62);touch(k,1,lean+.47,ctx.end+.39,()=>wrist(a,1),.33);
    note(530,82,'孩子的小　·　谦卑',humble-.94,GOLD,35);k.yes(humble-.4,1,6);
  });
  scene(146,146,'hands',ctx=>{
    const {T,tl,floor,actor,sun,say}=ctx;floor();
    const a=actor(278,237,{beard:true,face:'look'}),b=actor(416,208,{c:slate,face:'neutral'});
    const ask=T(146,'来问'),who=T(146,'谁是最大的');
    sun(756,181,191,.11,1.49,.48);
    a.w(.06,354,1.47);b.w(.26,502,1.63);a.p(ask-.23,'give','look');b.p(ask-.17,'think','neutral');
    a.say(who-.64,1.32,'look');a.gesture(tl,who-.54,1.16,.39,1.2);b.yes(who+.13);
    say(451,86,312,387,187,'天国里谁是最大的？',who-.79,cream);
  });
  verse(147,148,'sunbeams','马太福音 18:3–4','我实在告诉你们，你们若不回转，','变成小孩子的样式，断不得进天国。','所以，凡自己谦卑像这小孩子的，','他在天国里就是最大的。');
  scene(149,151,'breakfast',ctx=>{
    const {tl,actor,child,svg,T,back,floor,follow,touch,on,off}=ctx;floor();
    const k=child(342,197,{pose:'sit',face:'neutral'}),a=actor(664,269,{pose:'sit',f:-1,c:cream,dress:true,face:'smile'});
    chair(back,k,342,Y);chair(back,a,664,Y,-1);
    desk(back,398,616,334,Y);on(FIG18H.bowlG(svg,423,318,.8),.01);
    oval(svg,526,326,46,7,cream,2.3,'#59402c');
    [0,1,2,3,4].forEach(i=>oval(svg,503+i*12,320-i%2*5,9,5,i%2?mint:GOLD,1.7,'#746955'));
    const eat=T(149,'配不配'),good=T(150,'表现'),wait=T(151,'等着'),serve=T(151,'夹菜');
    k.p(.49,{head:9,a1:44,e1:32},'look');a.p(.74,{lean:11,head:14,a1:54,e1:21},'smile');
    k.p(eat-.64,{head:-9,lean:2},'smile');k.yes(eat+.39,1,5);
    a.yes(good-.26,1,6);k.p(good+.13,{a1:14,e1:48,head:3},'happy');
    k.p(wait-.84,{head:6,lean:8,a1:41,e1:34},'look');a.p(wait-.67,{lean:19,head:10},'happy',.51);
    const sticks=follow(group(svg),t=>{
      const u=ease((t-wait+.04)/1.14);
      return [530-u*100,310-32*Math.sin(Math.PI*u),0,1];
    });
    const food=group(sticks);oval(food,0,0,11,6,mint,2.4,'#4e784c');
    path(sticks,'M0 -3 L107 -64 M4 2 L116 -48',wood,3.5);
    touch(a,1,.01,ctx.end+.22,t=>{
      const u=ease((t-wait+.04)/1.14);
      return [601-u*100,274-32*Math.sin(Math.PI*u)];
    },.57);
    off(food,serve-.01,.27);on(oval(svg,425,313,11,6,mint,2.4,'#4e784c'),serve-.12,.26);
    k.p(serve-.11,{head:16,lean:12},'happy');k.yes(serve+.25,1,5);
  });
  scene(152,153,'dehooch',ctx=>{
    const {T,tl,back,floor,child,actor,touch,off,note,sun,on}=ctx;
    const tired=T(152,'不动了'),reach=T(152,'伸出'),ask=T(152,'抱抱'),heaven=T(153),open=T(153,'两手空空'),carry=T(153,'抱进去');
    floor(75,919);
    const stairs=on(FIG25H.stairsG(back,319,Y,5,78,25,wood),.02,.35);
    const p=actor(503,267,{f:-1,c:cream,dress:true,face:'neutral',extra:{y:345,head:14}});
    const k=child(221,153,{face:'look'});
    k.w(.06,308,.78);k.p(.73,{l1:68,k1:-72,l2:8,k2:-25,fk:1,lean:12,head:8,a1:47,e1:39},'neutral',.33);
    k.p(1.03,'stand','tired',.48,{x:354,y:395,hy:5,lean:11,head:17});k.sweat(tl,tired-.31,.8);
    k.p(tired-.12,{head:-26,lean:-3,hy:0},'worry',.49);
    p.p(tired-.34,'kneel1','smile',.7,{y:345,lean:15,head:13});
    k.p(reach-.24,'reachUp','look',.69);p.p(reach+.16,{lean:24,a1:32,e1:43,a2:31,e2:22},'happy');
    const request=ctx.say(260,166,152,340,253,'抱抱',ask-.45,cream);k.say(ask-.09,.52,'look');
    off(request,heaven-.33,.54);
    p.p(heaven-.71,{lean:34,head:5,x:478},'smile',.8);
    touch(p,1,heaven-.79,open+.43,()=>[k.st.x+12,k.st.y-65],.41);
    touch(p,2,heaven-.83,open+.32,()=>[k.st.x-9,k.st.y-89],.39);
    k.p(heaven-.05,{x:424,y:283,fk:1,l1:51,l2:47,k1:-62,k2:-59,lean:8,head:-8},'happy',1.06);
    p.p(heaven-.02,'stand','happy',1.08,{y:345,lean:3,head:13,a1:33,e1:78,a2:26,e2:94});
    k.p(heaven+.86,{a1:110,e1:9,a2:95,e2:14,head:11},'content',.51);
    // 最后一句保留“空手”这个姿势，抱孩子的父母和台阶淡出，光从上方落下。
    p.fade(tl,open-.67,0,.87);off(stairs,open-.68,.93);
    k.p(open-.61,'open','look',.84,{x:493,y:317,head:-16,sc:1.3,hy:2,fk:1,l1:19,l2:13,k1:-45,k2:-35});
    sun(512,211,248,open-.84,1.78,.66);
    k.p(carry-.91,{y:276,head:-13,a1:149,e1:13,a2:134,e2:14},'happy',1.26);
    note(764,297,'两手空空',open-.19,cream,32);
  });
  bg(153,'sunbeams');
  verse(154,154,'grace','以弗所书 2:8–9','你们得救是本乎恩，也因着信；','这并不是出于自己，乃是神所赐的；','也不是出于行为，免得有人自夸。');

  // 收尾。三个句子逐个落定，留足时间读最后的问题。
  words(155,156,'tolle',[155,'label','第十九章 · 第一句'],[156,'line','他也为被夸的事忏悔。'],[[156,'那时候'],'quote','那时候，他活着就是为了让夸他的人满意。']);
  words(157,157,'games',[157,'label','第十九章 · 第二句'],[[157,'撒谎'],'line','撒谎、偷吃、作弊，这不是天真。'],
    [[157,'孩子的罪'],'quote','从胡桃到黄金，'],[[157,'同一颗心'],'key','还是同一颗心。']);
  words(158,158,'cassatt',[158,'label','第十九章 · 第三句'],[[158,'值得我们学的'],'line','值得我们学的是孩子的“小”。'],
    [[158,'两手空空'],'key','两手空空，只能领受。']);
  question(159,160,'wanderer',[159,'我现在身上的哪一个毛病，'],[[160,'其实'],'其实小时候就有了，'],[[160,'换了'],'只是换了更大的“玩具”？']);
  words(161,162,'study',[161,'label','下次读 · 卷一第二十章'],[[162,'奥古斯丁'],'line','即使你要我只是一个儿童，'],[[162,'我也感谢你'],'key','我也感谢你。']);
  scene(163,164,'sunrise',ctx=>{
    const {T,child,floor,sun,pulse,back}=ctx;
    floor(218,791);
    const k=child(430,242,{face:'look',pose:'carry'}),gift=T(163,'礼物');
    sun(656,139,199,.12,1.72,.5);k.p(.29,'think','smile',.66);
    k.p(T(163,'神给')-.51,'reachUp','happy',.91);
    pulse(k,gift-.79,17);k.p(gift+.09,'pray','content',.91);
    k.yes(T(164)+.21,1,6);
  });
})();
