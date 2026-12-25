// 第四部分 · 一个孩子的罪。每一场从本讲录音的词头取时。
// 小演员沿用原片 FIG 的关节、表情、手持物。回顾旧例时保留当时的画法。
(() => {
  const {mk, text, GOLD, PAPER, WATER} = AH;
  const {person, baby, ground, glow, POP, UNPOP, bubble, sparkle, hearts, haha, chair, desk} = FIG;
  const {crown, heartG, mover} = FIG13H;
  const {P, rodG, ballG, strike, steam, diceG, bedG, quiltG, winMoon, schoolG, fireG, flicker, crowdG} = FIG16H;
  const {openBookG, stageG, coinG, basinG, cloudG, podiumG, masksG} = FIG17H;
  const {READ, SIT, bookH, scrollH, chalkG, breadG, horseG, wallsG, shipG, tearG} = FIG20H;
  const {homeG, rulerG, cookieJar} = FIG22H;
  const {riverG, swimmer, bigWaveG} = FIG24H;
  const {splashG} = FIG25H;
  const y = 422, red = '#e88e7d', blue = '#adcce3';
  const at = window.chapter29;
  const opaque = el => {gsap.set(el, {opacity:1}); return el};
  const attach = (p, g, hand=1, dx=0, dy=0, rot=0) => {p.hold(g, hand, dx, dy, rot); return g};
  const pulse = (tl,g,t,n=4) => tl.to(g,{scale:1.19,svgOrigin:g._o,duration:.28,yoyo:true,repeat:2*n-1,ease:'sine.inOut'},t);
  const line = (par,d,c,w=2.2) => P(par,d,{c,w});
  const plain = (par,x,yy,str,c=GOLD,s=28) => text(par,x,yy,str,{s,c,ls:'.08em'});
  // 两段等比手臂的反解。道具的位置由桌面、手心或嘴边确定。
  function touch(p,tl,t,d,x,yy,pose={},arm=1,ease='sine.inOut') {
    const state={...p.cur,...pose}, {sh,arms}=p.geom(state), [sx,sy]=p.at(sh,state);
    const dx=(x-sx)/state.f,dy=yy-sy;
    const [u,v]=arms[arm-1].el,[w,z]=arms[arm-1].wr;
    const A=Math.hypot(u-sh[0],v-sh[1]),B=Math.hypot(w-u,z-v);
    const r=Math.min(A+B-.03,Math.max(Math.abs(A-B)+.1,Math.hypot(dx,dy)));
    const a=Math.atan2(dx,dy)-Math.acos((A*A+r*r-B*B)/(2*r*A));
    const e=Math.acos((r*r-A*A-B*B)/(2*A*B));
    p.to(tl,t,d,{...pose,['a'+arm]:a*180/Math.PI,['e'+arm]:e*180/Math.PI},ease);
    return p.handAt(arm);
  }
  // 低头、手抬到眼下、接触脸颊，掩面时手不穿过头。
  function cover(p,tl,t,d=.62,extra={}) {
    const pose={lean:12,head:19,curv:5,...extra}, st={...p.cur,...pose};
    const [x,yy]=p.headAt(st);
    touch(p,tl,t,d,x+p.HR*.49*st.f,yy+p.HR*.55,pose);
    touch(p,tl,t+.08,d*.91,x+p.HR*.05*st.f,yy+p.HR*.75,{},2);
  }
  // 胸前的图形也跟着关节走，尤其俯身、跪下时不能留在原地。
  function onChest(p,tl){
    const g=mk('g',{},p.root);
    const position=()=>{
      const {hip,neck}=p.geom(p.st);
      const x=.4*hip[0]+.6*neck[0], yy=.4*hip[1]+.6*neck[1];
      g.setAttribute('transform','translate('+x.toFixed(1)+' '+yy.toFixed(1)+')');
    };
    position(); tl.eventCallback('onUpdate',position); return g;
  }
  // 头、手、身子稍微错时动作，静下来的时候也有呼吸。
  function stage({svg,tl,end},left=75,right=925) {
    if (left!==false) ground(svg,left,right,y,{a:.44});
    const actor = (x,h=277,f=1,o={}) => {
      let p = person(svg,{x,y,h,f,...o}); p.breathe(tl,0,end);
      return p;
    };
    const kid = (x,h=203,f=1,o={}) => actor(x,h,f,{kind:'child',hair:true,...o});
    const fade = (el,t=0,d=.46,a=1) => {tl.to(el,{opacity:a,duration:d},Math.max(t,0));return el};
    const off = (el,t,d=.4) => fade(el,t,d,0);
    const note = (x,yy,str,t,c=GOLD,s=27) => {
      const g=plain(svg,x,yy,str,c,s);
      gsap.set(g,{opacity:0});
      tl.fromTo(g,{opacity:0,y:8},{opacity:1,y:0,duration:.55,immediateRender:false},Math.max(t,0));
      return g;
    };
    const say = (x,yy,w,tx,ty,str,t,c=PAPER,kind='say') => {
      const b=bubble(svg,x,yy,w,62,tx,ty,{kind,c,t:str,s:26});
      POP(tl,b,t);return b;
    };
    return {actor,kid,fade,off,note,say};
  }

  // 从卷首的安静到第七章的转折，先由读者看婴儿，再从婴儿的眼睛看。
  at(86,'第四部分 · 一个孩子的罪','cradle',ctx=>{
    const {svg,tl,T,end}=ctx, {actor,fade,off,note}=stage(ctx,135,865);
    const p=actor(220,285,1,{beard:true,face:'look'});
    attach(p,opaque(bookH(p.root,.97)));
    p.pose(tl,0,READ,.01);p.nod(tl,.55,1,8,.35);
    const cot=line(svg,'M490,344 Q655,452 820,344 Z M556,380 L528,421 M754,380 L782,421','#cab495',4);
    const b=baby(svg,{x:590,y:302,r:43,face:'sleep'});
    const switchAt=T(87,'转折'), pure=T(88,'纯洁');
    b.to(tl,0,1.8,{head:-8,rot:-3}).to(tl,2,1.5,{head:4,rot:0});
    p.pose(tl,T(87),{head:6,a1:40,e1:55},.6);
    p.face(tl,switchAt,'worry'); p.pose(tl,switchAt,{head:-4,lean:12,a2:78,e2:3},.55);
    b.face(tl,T(88),'content');b.flail(tl,T(88),Math.max(.8,end-T(88)),.36,1.2);
    const halo=glow(svg,644,277,180,{a:.5});svg.insertBefore(halo,cot);fade(halo,pure-.6,.98);
    p.pose(tl,T(88),{head:11,lean:3,a2:23,e2:60},.65);p.face(tl,pure,'smile');
  });

  at(89,'','mother',ctx=>{
    const {svg,tl,T,end}=ctx, {actor,fade,off}=stage(ctx,105,895);
    const m=actor(268,345,1,{dress:true,veil:true,face:'smile'});
    const seat=chair(svg,m,268,y);svg.insertBefore(seat,m.outer);
    m.pose(tl,0,'sit',.01,{a1:16,e1:76,a2:30,e2:58,head:24});
    const n=baby(m.root,{r:19,face:'suck'});m.hold(n,'e1',0,-16,0,1);
    const cot=line(svg,'M551,315 H858 M562,317 Q709,404 847,317 M610,340 L585,420 M800,340 L825,420','#cab495',3.5);
    const b=baby(svg,{x:642,y:278,r:37,face:'smile'});
    const see=T(89,'我见过'), envy=T(89,'孩子的')+.55, pale=T(89,'面若死灰'), stare=T(89,'狠狠');
    n.flail(tl,.35,end-.4,.15,.7);
    m.to(tl,.2,1.8,{a1:23,e1:71,lean:5,head:21}).to(tl,2.1,1.45,{a1:16,e1:76,lean:0});
    b.to(tl,.2,1.1,{rot:-4,head:6}).face(tl,see,'look').to(tl,see,.7,{head:-13,rot:0});
    b.face(tl,envy,'frown'); b.flail(tl,envy,Math.max(.7,pale-envy),.65,2);
    m.nod(tl,envy,2,6,.44);
    b.to(tl,pale,.55,{head:-5,a1:-85,a2:-45}); b.face(tl,pale,'angry');
    const tint=glow(svg,642,278,62,{a:.33,c0:'#b5c7a6',c1:'#829681'});
    fade(tint,pale,.45);
    const ray=P(svg,'M599,276 L310,297',{c:red,w:2,dash:'8 7',op:0});
    const target=m.at([m.geom(m.cur).arms[0].el[0],m.geom(m.cur).arms[0].el[1]-16]);
    ray.setAttribute('d','M599,276 L'+(target[0]+23)+','+target[1]);
    fade(ray,stare,.2);tl.to(ray,{opacity:.35,duration:.4,repeat:5,yoyo:true},stare+.25);
    b.shakeBody(tl,stare,Math.max(.65,end-stare),.37,4);
    m.face(tl,stare+.4,'content');
    // 目光锁定以后，婴儿缩臂又突然伸出去，襁褓里的脚跟着蹬。
    b.to(tl,stare+.13,.36,{a1:-39,a2:-35,head:-8});
    b.to(tl,stare+.57,.28,{a1:-112,a2:-86,head:-3},'power1.out');
    b.to(tl,stare+1.2,.71,{a1:-65,a2:-46});
    b.flail(tl,stare+.57,.81,.4,1.8);
  });

  at(90,'','cassatt',ctx=>{
    const {svg,tl,T,end}=ctx,{fade,note}=stage(ctx,false);
    const b=baby(svg,{x:340,y:233,r:68,face:'sleep'});
    const t=T(90,'婴儿'), weak=T(90,'肢体'), h=T(90,'本心'), j=T(91,'不打人'), a=T(91,'不想打'), u=T(91,'没有力气');
    b.to(tl,.3,1.6,{head:-13,a1:-60}); b.face(tl,t,'look');
    b.flail(tl,t,Math.max(.8,weak-t),.4,1.1);
    b.to(tl,weak,.72,{a1:-98,a2:-64,head:8}); b.face(tl,weak,'worry');
    note(495,82,'肢体的稚弱',weak,blue,31);
    const heart=heartG(b.root,458-340,0,23,{fill:'#762f38',c:red});
    fade(heart,h,.4);pulse(tl,heart,h+.4,8);
    b.face(tl,h,'angry');note(495,404,'本心的无辜？',h,red,31);
    b.flail(tl,j,Math.max(.75,a-j),.45,1.35);
    b.shakeBody(tl,a,1.1,.54,4).flail(tl,a,Math.max(.7,u-a),1,2.6);
    b.to(tl,u,.55,{head:14,a1:-12,a2:14});b.face(tl,u,'sad');
  });

  at(92,'诗篇','bible',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,fade,note}=stage(ctx,130,870);
    const p=actor(290,295,1,{beard:true});
    p.pose(tl,0,READ,.01);attach(p,opaque(bookH(p.root,1.05)));
    p.talk(tl,.3,1.25,'talk','sad');p.nod(tl,T(92,'罪孽'),1,13,.5);
    const ask=T(92,'然后问'), answer=T(93,'从来没有');
    p.pose(tl,ask,{a1:27,e1:46,a2:123,e2:8,head:-23},.85);p.face(tl,ask,'look');
    fade(glow(svg,690,99,175,{a:.6,rays:12}),ask,.98);
    p.talk(tl,ask+.6,Math.max(.6,T(93)-ask-.8),'talk','worry');
    note(664,247,'何时何地',T(92,'何时'),GOLD,34);
    note(664,308,'你的仆人曾是无罪的？',T(92,'你的仆人'),PAPER,31);
    p.pose(tl,T(93),'kneel',.88,{a1:33,e1:97,a2:36,e2:89,head:21,lean:11});p.face(tl,answer,'sleep');
    note(664,395,'从来没有',answer,red,29);
  });

  at(94,'','melencolia',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,fade,note,off}=stage(ctx,193,807);
    const p=actor(424,317,1,{look:.12});
    p.walk(tl,.18,500,1.14);p.pose(tl,T(94,'原罪'),'think',.7);
    p.face(tl,T(94,'原罪'),'worry');
    const full=T(94,'全然败坏'), limit=T(95,'极点'), every=T(95,'没有哪一');
    note(500,60,'全然败坏',full,GOLD,34);
    p.to(tl,T(94,'改革宗'),.7,{head:-10,lean:-3});p.nod(tl,T(94,'改革宗')+.7,1,6,.28);
    p.pose(tl,full,'shrug',.65);p.pose(tl,limit,{a1:98,e1:15,head:-12},.5);p.waveHand(tl,limit,.92,.6,1.6);
    p.pose(tl,every,'open',1,{head:5,ft1:25,ft2:-25});p.face(tl,every,'sad');
    const cloud=(x,yy,r,t)=>fade(glow(svg,x,yy,r,{a:.84,c0:'#a54d45',c1:'#68343b'}),t,.65);
    const t1=T(95,'思想'), t2=T(95,'感情'), t3=T(95,'意志');
    p.to(tl,every+1.18,.87,{head:15,a1:81,e1:23,a2:-86,e2:-14});
    p.to(tl,t1-.66,.62,{head:-4,a1:118,e1:-8,a2:-110,e2:-8});
    p.to(tl,t2-.11,.52,{head:12});p.to(tl,t3+.03,.66,{head:5});
    [[500,140,53,t1,668,'思想'],[500,224,49,t2,668,'感情'],[412,156,43,t3,286,'意志']].forEach(([x,b,r,t,l,word])=>{
      cloud(x,b,r,t); note(l,b+9,word,t,red,26);
    });
    cloud(590,156,39,t3+.18);cloud(475,403,39,t3+.32);cloud(525,403,39,t3+.48);
    p.nod(tl,T(96),1,11,.47);
    const all=T(96,'遍体');
    const veil=glow(svg,500,246,208,{a:.45,c0:'#9b4541',c1:'#923637'});
    svg.insertBefore(veil,p.outer);fade(veil,all,1);
    p.pose(tl,all+.35,{head:16,lean:3},.87);
    note(500,475,'遍体',all,red);
  });

  at(97,'第九章到第十九章','letter',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,note,fade}=stage(ctx);
    const p=actor(188,285,1,{beard:true,face:'look'});
    p.pose(tl,0,READ,.01);attach(p,opaque(bookH(p.root,.95)),2);p.nod(tl,.5,1,11,.35);
    const start=T(97,'小时候'), laid=T(97,'一件一件'), d=Math.max(1.2,T(98)-laid);
    p.pose(tl,start,{a1:54,e1:53,head:12},.6);p.face(tl,start,'sad');
    const items=[rulerG(svg,387,249,-30,110),ballG(svg,36),masksG(svg,680,246,1.2),diceG(svg,821,247,57)];
    mover(items[1],536,249);
    p.pose(tl,laid,'point',.46,{a2:29,e2:42,head:4});
    items.forEach((g,i)=>{let t=laid+d*i/4;fade(g,t,.3);sparkle(tl,svg,387+145*i,247,t+.1,{r:48});});
    p.pose(tl,T(98),{a1:50,e1:18,head:12},.6);p.nod(tl,T(98)+.68,1,7);
  });


  // 夏楚：先展示孩子怕挨打时的犹豫，下一镜戒尺落下，人物视线从老师转到父母。
  at(99,'第九章','g_school',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,fade,off,note}=stage(ctx,110,890);
    const p=kid(145,216,1,{face:'look'});
    const school=opaque(schoolG(svg,712,y,273,218));
    const rod=rulerG(svg,653,107,-28,139);
    const scared=T(99,'怕挨打'), pray=T(99,'祷告'), ask=T(99,'求'), punish=T(99,'夏楚');
    p.walk(tl,.05,339,Math.max(.8,scared-.1));
    p.face(tl,scared,'worry');p.pose(tl,scared,'tense',.5,{lean:-10,head:-15});
    p.shakeBody(tl,scared+.2,1.05,.46);p.sweat(tl,scared,.95);
    POP(tl,rod,scared);off(rod,pray-.2,.65);
    const light=glow(svg,505,86,149,{rays:10,a:.52});
    p.pose(tl,pray-.25,'kneelPray',.88,{head:-6});p.face(tl,pray+.1,'sleep');
    fade(light,pray-.12,1.4);
    p.to(tl,ask+.22,1.1,{head:-24,a1:54,e1:78,a2:56,e2:76});
    p.to(tl,Math.max(ask+1.35,punish-.59),.8,{head:14,a1:30,e1:104,a2:33,e2:99});
    note(712,477,'夏楚 · 旧时学校的刑具',scared+.26,blue,24);
  });

  at(100,'','schoolmistress',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,kid,fade}=stage(ctx);
    const teacher=actor(180,294,1,{beard:true,face:'frown',st:{a1:24,e1:112}});
    teacher.hold(rodG(teacher.root,142),1,0,0,-3,1);
    const k=kid(422,193,-1,{face:'worry'});
    const hit=Math.max(.8,T(100,'挨了打')+.23), hurt=T(100,'难过'), laughter=T(100,'大人们'), parents=T(100,'父母');
    strike(tl,svg,teacher,k,hit);
    k.tears(tl,hit+.3,1.4);k.face(tl,hurt,'sad'); k.turn(tl,hurt,1,.42);
    k.pose(tl,hurt+.38,{head:27,a1:28,e1:126,a2:22,e2:124,lean:8},.51);
    k.to(tl,laughter-.68,.7,{head:-16,lean:-2,a1:30,e1:70,a2:24,e2:80});
    teacher.fade(tl,hurt+.6,.34,.82);
    const dad=actor(719,275,-1,{op:0,beard:true,face:'smile'});
    const mom=actor(850,249,-1,{op:0,dress:true,veil:true,face:'smile'});
    [dad,mom].forEach((p,i)=>{
      const t=(i?parents:laughter)+.1;p.show(tl,t-.4);
      p.pose(tl,t,{a1:76,e1:11,a2:23,e2:93,lean:8,head:13},.62);
      p.face(tl,t+.25,'laugh');p.shakeBody(tl,t+.3,2,.88,3.5);
      haha(tl,svg,p.cur.x-32,y-p.H-8,t+.4,1.92,{s:25});
      p.pose(tl,t+1.54,{a1:20,e1:138,head:9,lean:2},.64);
    });
    k.face(tl,laughter+.44,'worry');k.to(tl,laughter+.6,.6,{lean:-5,head:-12});k.to(tl,parents-.61,.38,{lean:1,head:2});cover(k,tl,parents-.12,.47);
    k.face(tl,parents+.2,'cry');k.tears(tl,parents+.2,1.83);k.shakeBody(tl,parents+.46,1.45,.46,3);
  });

  // 球滚远，书留在桌上。下一镜，成年人同样争抢。
  at(101,'','games',ctx=>{
    const {svg,tl,T,end}=ctx,{kid}=stage(ctx);
    desk(svg,107,261,307,y);opaque(openBookG(svg,189,282,1.16));
    const p=kid(320,197,-1,{face:'tired',st:{a1:61,e1:60,head:25}});
    const b=opaque(ballG(svg,28)), move=mover(b,515,393);
    const play=T(101,'爱玩'), stop=T(101,'不好好');
    p.turn(tl,Math.max(0,play-.64),1); p.face(tl,play-.27,'grin');
    // 脚先后摆，再触球。支撑腿留在地上，球离开脚尖后做两次抛物线弹跳。
    p.pose(tl,play-.26,'stand',.26,{head:12});p.walk(tl,play-.08,450,.55);
    const kick=play+.77;
    p.to(tl,kick-.36,.23,{fk:1,l1:-12,k1:-45,l2:0,k2:0,a1:37,e1:18,a2:-42,e2:-4,lean:8},'sine.inOut');
    p.to(tl,kick-.13,.17,{l1:40,k1:-4,a1:-36,a2:48,lean:-6},'power1.in');
    p.to(tl,kick+.04,.12,{l1:61,k1:-6,a1:-50,lean:-9},'sine.out');
    p.to(tl,kick+.16,.27,{fk:0,l1:0,k1:0,a1:8,a2:-8,lean:4});
    move.to(tl,kick,1.35,{x:830,r:616},'power1.out');
    move.to(tl,kick,.31,{y:308},'power1.out');move.to(tl,kick+.31,.35,{y:394},'power1.in');
    move.to(tl,kick+.66,.19,{y:371},'power1.out');move.to(tl,kick+.85,.2,{y:394},'power1.in');
    move.to(tl,kick+1.05,.12,{y:386},'power1.out');move.to(tl,kick+1.17,.12,{y:394},'power1.in');
    p.walk(tl,kick+.33,699,Math.max(.89,end-kick-.37),{stride:65});p.face(tl,stop,'laugh');
  });

  at(102,'','games',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,kid,fade,note}=stage(ctx);
    const a=actor(117,237,1,{face:'look'}), b=actor(434,232,-1,{face:'frown',beard:true});
    const prize=crown(svg,277,214,1.2);
    const adults=T(102,'大人们'), title=T(102,'正经事'), kids=T(102,'孩子们'), punish=T(102,'责打');
    POP(tl,prize,adults);a.walk(tl,.12,194,1.05);b.walk(tl,.27,358,1.22);
    [a,b].forEach((p,i)=>{p.pose(tl,adults+.54+i*.25,'reachUp',.62,{a1:119,e1:5,a2:96,e2:15,lean:6});
      p.shakeBody(tl,adults+1,2.07,.5,3.2);p.face(tl,adults+1,'angry');
      for(let n=0;n<3;n++){
        const t=adults+1.41+n*.53,l=(i+n)%2===0;
        touch(p,tl,t,.44,(i?300:254)+(n%2?10:-9),207,{lean:l?7:16,head:l?-12:3});
      }
    });
    tl.to(prize,{x:-9,duration:.31},adults+1.48);
    tl.to(prize,{x:9,duration:.47,yoyo:true,repeat:1,ease:'sine.inOut'},adults+1.99);
    tl.to(prize,{x:0,duration:.42},title+.49);
    note(277,104,'正经事',title,GOLD,29);
    const boy=kid(722,162,-1,{face:'happy',op:0}),teacher=actor(566,241,1,{beard:true,op:0,face:'frown',st:{a1:20,e1:107}});
    teacher.hold(rodG(teacher.root,90),1,0,0,-4,1);
    const ball=attach(boy,ballG(boy.root,20),2,3,-13);
    boy.pose(tl,0,'carry',.01);boy.show(tl,kids-.4);fade(ball,kids-.24);
    boy.hop(tl,kids,16,2,.23);teacher.show(tl,kids+.6);boy.face(tl,kids+.8,'worry');
    strike(tl,svg,teacher,boy,Math.max(kids+1.4,punish));
    boy.sweat(tl,punish,.85);
    a.pose(tl,kids,{a1:110,a2:66},.67);b.pose(tl,kids+.2,{a1:101,a2:89},.76);
    a.face(tl,punish,'grin');a.hop(tl,punish,13);
  });

  at(103,'','money',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,note,fade,off}=stage(ctx);
    const a=actor(165,263,1,{face:'look'}),b=actor(834,255,-1,{face:'look',beard:true});
    a.walk(tl,.1,366,1.52);b.walk(tl,.27,636,1.46);
    const prizes=[crown(svg,500,190,1.6),coinG(svg,500,203,28),podiumG(svg,449,551,211,245),masksG(svg,500,198,1.35)];
    const times=['争名','争利','争地位','争面子'].map(w=>T(103,w));
    const name=T(103,'好听'), serious=T(103,'正经事');
    prizes.forEach((g,i)=>{
      fade(g,times[i],.21);if(i<3)off(g,times[i+1]-.07,.17);
      let p=i%2?a:b;p.pose(tl,times[i],'reach',.42,{head:-7,a1:102,e1:5,lean:16});p.face(tl,times[i],'frown');
      p.to(tl,times[i]+.44,.36,{lean:3,a1:55,e1:76});
    });
    off(prizes[3],name-.33,.42);
    [a,b].forEach((p,i)=>{p.pose(tl,name-.3+i*.12,'cross',.61);p.face(tl,name,'grin');p.nod(tl,serious,1,9)});
    sayBanner(svg,tl,serious);
  });
  function sayBanner(svg,tl,t) {
    const g=mk('g',{opacity:0},svg);
    mk('rect',{x:399,y:53,width:202,height:69,rx:7,fill:'#392d20',stroke:GOLD,'stroke-width':2},g);
    plain(g,500,100,'正经事',GOLD,33);
    g._o='500 86';POP(tl,g,t,.62);
  }

  // 玩具由一个球换成一卷讲稿，两个年龄的姿势、神情和胸口的心同时落定。
  at(104,'','cicero',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,kid,fade,note}=stage(ctx);
    const a=kid(236,202,1,{face:'happy'}),b=actor(736,286,-1,{beard:true,op:0,face:'look'});
    const toy=attach(a,ballG(a.root,29),1,9,-19);
    const scroll=attach(b,scrollH(b.root,87,56),2,7,-8);
    const ball=T(104,'球'), grown=T(104,'长大'), speech=T(104,'演讲稿'), h=T(105,'心');
    a.pose(tl,.1,'carry',.61);fade(toy,.24);
    a.pose(tl,ball-.36,'give',.48);a.hop(tl,ball,10);a.pose(tl,grown,'carry',.8);
    a.to(tl,grown+.96,.62,{head:-17,lean:9});a.nod(tl,speech+.19,1,11,.37);
    a.to(tl,T(105)+.18,.55,{head:3,lean:0});
    b.show(tl,grown);b.pose(tl,grown,READ,.7);fade(scroll,grown+.25);
    b.pose(tl,speech-.46,'pointUp',.6,{a2:46,e2:77,head:-4});
    b.talk(tl,speech-.2,1.12,'talkh','grin');b.gesture(tl,speech,.86,.16,.95);
    b.pose(tl,T(105),'carry',.69);a.face(tl,T(105),'grin');
    [a,b].forEach(p=>{
      const [x,yy]=p.chestAt();const heart=heartG(svg,x,yy,17,{fill:'#8e433e',c:'#f8ac98'});fade(heart,h-.17,.3);pulse(tl,heart,h+.14,3);
      p.nod(tl,h+.12,1,8,.28);
    });
    line(svg,'M395,300 H598',GOLD).setAttribute('stroke-dasharray','4 10');
  });

  at(106,'第十章','games',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,kid,fade,off}=stage(ctx);
    const k=kid(319,211,1,{face:'grin'}),other=kid(708,202,-1,{hair:false,c:blue,face:'smile'});
    const play=T(106,'游戏'),win=T(106,'赢了'), listen=T(106,'听故事'), hot=T(106,'心越热');
    k.hop(tl,.3,22,2);other.hop(tl,.5,19,2);
    k.walk(tl,Math.max(.85,play-.67),454,1.17);other.walk(tl,Math.max(.93,play-.48),557,1.17);
    [k,other].forEach(p=>{p.pose(tl,play+.48,'give',.4);p.face(tl,play+.54,'angry');p.shakeBody(tl,play+.75,1.1,.5,3)});
    other.pose(tl,win,'sitFloor',.48,{lean:-23,head:13});other.face(tl,win,'sad');
    k.pose(tl,win,'up',.4);k.face(tl,win,'laugh');k.hop(tl,win+.27,23);
    other.fade(tl,listen-.68,0,.54);k.pose(tl,listen-.55,'stand',.55,{head:-16,lean:8});
    const teller=actor(733,277,-1,{beard:true,op:0,face:'smile'});
    teller.show(tl,listen-.51);teller.pose(tl,listen-.57,'pointUp',.65);
    teller.talk(tl,listen,Math.max(.58,end-listen-.14),'talkh');teller.gesture(tl,listen,Math.max(.71,end-listen),.44,1.04);
    k.face(tl,listen,'look');k.pose(tl,listen+.45,{a1:46,e1:137,a2:25,e2:27,lean:14,head:-15},.63);
    hearts(tl,svg,489,259,Math.max(listen+.5,hot-.43),3);k.face(tl,hot-.4,'happy');
  });

  at(107,'','pollice',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,kid,fade,off}=stage(ctx,20,980);
    const dad=actor(110,257,1,{beard:true,face:'smile'}),k=kid(284,156,1,{face:'look'});
    const theatre=opaque(stageG(svg,755,y,354,287)), masks=opaque(masksG(svg,750,269,1.75));
    const cash=attach(dad,coinG(dad.root,8,-10,17));
    const pay=T(107,'出钱'), wish=T(107,'盼'), viewers=T(107,'全城'), watch=T(107,'现在去看戏'), delay=T(107,'耽误'), hit=T(107,'一顿'), glory=T(108,'荣耀');
    dad.pose(tl,.01,'carry',.01);fade(cash,pay-.22,.36);
    dad.pose(tl,pay+.21,'give',.47);off(cash,pay+.65);
    dad.pose(tl,wish,'point',.66,{a1:97,head:-3});dad.talk(tl,wish,1.4,'talkh','happy');
    k.face(tl,wish,'smile'); k.nod(tl,wish+.35,2);
    const crowd=crowdG(svg,591,920,462,7);fade(crowd,viewers-.3);
    // 大人盼望的是将来的荣耀。台上的孩子只是想象，走近戏台时随即淡去。
    const dream=kid(742,184,-1,{y:y-40,op:0,face:'happy'});
    const future=T(107,'将来');
    off(masks,future-.28);dream.show(tl,future-.15);dream.pose(tl,future-.16,'bow',.67);
    dream.pose(tl,viewers-.52,'open',.59);dream.hop(tl,viewers+.07,14);dream.fade(tl,watch-1.09,0,.62);
    fade(masks,watch-.73,.63);k.to(tl,future+.24,.69,{head:-18,lean:9});
    k.to(tl,watch-.79,.45,{head:1,lean:3});
    dad.to(tl,future+.4,.74,{head:-10,a1:114,a2:25,e2:77});dad.nod(tl,viewers,1,8,.35);
    k.walk(tl,watch-.46,512,1.49);k.face(tl,watch,'happy');k.hop(tl,watch+1.07,21,2);
    dad.face(tl,watch+.6,'worry'); dad.walk(tl,Math.max(watch+.54,delay-.8),341,1.44);
    const stick=rodG(dad.root,97);gsap.set(stick,{opacity:0});dad.hold(stick,1,0,0,-4,1);
    dad.pose(tl,delay+.2,{a1:24,e1:112},.48);fade(stick,delay+.32);dad.face(tl,delay+.36,'frown');
    k.turn(tl,delay+.25,-1);k.face(tl,delay+.45,'worry');
    strike(tl,svg,dad,k,Math.max(delay+1.2,hit+.23));off(stick,T(108)-.28);
    off([theatre,masks,crowd],T(108,'不是戏'),.62);
    const crownG=crown(svg,747,260,2.55);POP(tl,crownG,glory-.35);sparkle(tl,svg,748,202,glory,{r:77});
    dad.pose(tl,T(108),'pointUp',.78,{a1:104,e1:4});dad.face(tl,T(108)+.27,'grin');
  });


  // 第十一章。受洗的请求和洗礼被推迟分给两个人演，池子退到远处。
  at(109,'第十一章','doctor',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,kid,fade,off,say}=stage(ctx);
    opaque(winMoon(svg,141,132,131,110));opaque(bedG(svg,139,455,350,y));
    const p=kid(273,174,1,{y:344,face:'sad'});
    p.pose(tl,0,'lie',.01);const quilt=opaque(quiltG(svg,236,451,353));
    const m=actor(527,256,-1,{dress:true,veil:true,face:'worry'});
    const font=basinG(svg,793,y);
    const sick=T(109,'急病'),ask=T(109,'求着'),recover=T(109,'病一好'),delay=T(109,'推迟');
    m.pose(tl,.12,'reach',.81,{a1:53,a2:30,lean:19,head:16});
    p.shakeBody(tl,sick-.67,1.33,.49,4.3);p.face(tl,sick,'cry');steam(tl,svg,215,263,sick-.47,1.48);p.sweat(tl,sick,.9);
    p.pose(tl,ask-.32,{lean:-29,head:11,a1:77,e1:18,a2:72,e2:33},.44);
    p.talk(tl,ask,.91,'talk','sad');m.nod(tl,ask+.21,1,11,.35);
    const request=say(350,145,178,260,247,'请给我受洗',ask);
    fade(font,ask+.3,.64);UNPOP(tl,request,recover-.31);
    p.pose(tl,recover,'sitFloor',.71,{head:5});p.face(tl,recover,'happy');
    off(quilt,recover,.7);m.pose(tl,recover,'stand',.52);m.turn(tl,recover+.36,1);m.face(tl,recover,'smile');
    m.pose(tl,delay,'point',.58,{a1:74,e1:18});tl.to(font,{x:92,opacity:.33,duration:.98,ease:'sine.inOut'},delay);
  });

  at(110,'','dehooch',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,kid,fade,off,say}=stage(ctx);
    const dad=actor(189,281,1,{beard:true,face:'smile'});
    const p=kid(455,198,1,{face:'look'});
    const font=opaque(basinG(svg,831,y));const choice=T(110,'听凭'), run=T(110,'由他'), bapt=T(110,'还没有'), sin=T(111,'犯'), ignore=T(111,'不算数');
    dad.pose(tl,.35,'shrug',.64);dad.talk(tl,choice,Math.max(1,T(111)-choice-.25),'talk','smile');
    dad.pose(tl,choice,'point',.62,{a1:77,e1:12});dad.waveHand(tl,run,1.08,.66,1.23);
    p.turn(tl,.37,-1);p.nod(tl,choice,1);p.walk(tl,run,657,1.74);
    p.face(tl,run,'grin');p.hop(tl,run+1.51,21,1,.31);
    const b=say(408,91,283,230,187,'他还没有受洗',bapt);
    off(font,bapt,.87);UNPOP(tl,b,sin-.55);
    const stain=heartG(p.root,0,-98,22,{fill:'#833738',c:red});fade(stain,sin,.35);pulse(tl,stain,sin+.37,2);
    p.to(tl,sin-.34,.68,{head:18,a1:22,e1:90});p.face(tl,sin,'worry');
    dad.pose(tl,sin,'cross',.58);dad.turn(tl,ignore,-1,.53);dad.face(tl,ignore,'sleep');
  });

  at(112,'','bible',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,kid,fade,off}=stage(ctx,176,843);
    const p=kid(322,240,1,{face:'look'}),m=actor(508,307,-1,{dress:true,veil:true,face:'worry'});
    const arm=T(112,'身体'), pain=T(112,'受了伤'), heal=T(112,'没有人'), soul=T(112,'灵魂'), urgent=T(112,'越早');
    p.pose(tl,.39,'give',.88,{head:22});let [x,yy]=p.handAt();
    const hurt=glow(svg,x,yy,46,{c0:'#ff7556',c1:'#953738',a:.95});
    fade(hurt,arm,.45);sparkle(tl,svg,x,yy,pain,{r:28,c:red});
    p.face(tl,pain,'cry');p.shakeBody(tl,pain,.78,.45);
    // 托住孩子手腕，另一手绕过手背贴好绷带，再慢慢松开。
    const bend={head:16,lean:30,hy:31,curv:6};
    touch(m,tl,arm+.12,.71,x-2,yy+5,bend,2);
    touch(m,tl,pain-.14,.66,x-9,yy-8,{});
    touch(m,tl,heal+.08,.39,x-7,yy-1,{});
    touch(m,tl,heal+.49,.38,x+4,yy-4,{});
    m.to(tl,heal+.91,.42,{a1:45,e1:41,a2:36,e2:52,head:12,lean:21});
    const patch=FIG18H.bandG(p.root,0,0);p.hold(patch,1,-9,1,-8);
    fade(patch,heal+.3);off(hurt,heal+.27);m.nod(tl,heal+.43,1,9,.34);
    p.face(tl,heal+.53,'smile');p.pose(tl,heal+1.06,'carry',.69);m.pose(tl,heal+1.18,'relax',.66);
    const h=heartG(p.root,0,-112,19,{fill:'#772b30',c:red});fade(h,soul,.47);
    m.face(tl,soul,'sad');p.face(tl,soul,'sad');p.pose(tl,soul,'pray',.72);
    const light=glow(svg,421,83,146,{rays:13,a:.62});fade(light,urgent-.47,1.18);
    m.pose(tl,urgent-.43,'kneelPray',1.02);p.to(tl,urgent,.78,{head:-21,lean:-4});
    const warm=glow(p.root,0,-112,43,{a:.87});fade(warm,urgent,.82);p.face(tl,urgent+.33,'content');
  });

  // 读故事和为自己流泪。避免演出自杀，沿用第十八讲书上的小人和水滴。
  at(113,'第十三章','athens',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,fade,off}=stage(ctx,108,891);
    const p=kid(427,249,1,{face:'look'});desk(svg,493,836,292,y);
    const board=opaque(chalkG(svg,580,222,['Α Β Γ','Δ Ε Ζ'],{w:183,h:130,s:30}));
    const t=T(113,'讨厌'),a=T(113,'爱读');
    p.to(tl,.12,.58,{head:16,lean:7,a1:32,e1:58});
    touch(p,tl,t-.47,.47,489,276,{lean:5,head:0,a2:22,e2:28});p.face(tl,t,'frown');
    touch(p,tl,t,.23,508,273,{lean:24,hy:4,a2:-19,e2:11},1,'power1.in');
    tl.to(board,{x:20,duration:.23,ease:'power1.in'},t);
    tl.to(board,{x:111,duration:.51,ease:'power2.out'},t+.23);
    p.to(tl,t+.29,.49,{lean:0,hy:0,head:-4,a1:15,e1:40});
    p.pose(tl,a-.34,READ,.57,{lean:1});p.face(tl,a,'grin');
    const book=attach(p,bookH(p.root,.89));fade(book,a-.09,.4);p.nod(tl,a+.43,1,9);
    off(board,a+.15);const scroll=FIG22H.storyG(svg,690,210,214,116,'AENEIS',27);POP(tl,scroll,a+.19);
  });

  at(114,'','dido',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,kid,fade,off,note}=stage(ctx);
    const book=opaque(openBookG(svg,275,342,2.84));
    const q=actor(277,127,1,{dress:true,y:347,face:'sad'});opaque(crown(q.headG,0,-12,.43));
    const reader=kid(515,223,-1,{face:'look'});reader.pose(tl,0,READ,.01);attach(reader,opaque(bookH(reader.root,.75)));
    const fall=T(114,'为爱'), cry=T(114,'哭了'),own=T(114,'自己'),dry=T(114,'一滴'),said=T(115,'只知哭'), contrast=T(115,'而不知');
    q.pose(tl,fall,'kneel',.62,{head:27,lean:18});q.fade(tl,cry,.25,.82);
    reader.face(tl,cry-.14,'cry');reader.tears(tl,cry-.1,1.8);reader.shakeBody(tl,cry,.9,.36,3.5);
    const self=actor(756,241,1,{hair:true,face:'neutral',op:0});
    const glowGod=glow(svg,624,96,105,{a:.63,rays:12});fade(glowGod,own-.24);self.show(tl,own-.25);
    self.walk(tl,own+.32,850,1.48);self.face(tl,dry,'blank');off(glowGod,dry,.76);
    const tear1=tearG(svg,276,118,26),tear2=tearG(svg,843,108,26,{fill:false});
    POP(tl,tear2,dry);reader.face(tl,dry,'sad');
    reader.to(tl,T(115),.68,{head:7,a1:49,e1:65});
    reader.face(tl,said,'cry');reader.tears(tl,said,1.65);
    POP(tl,tear1,said);tl.to(tear1,{y:162,duration:.79,ease:'power2.in'},said+.47);off(tear1,said+1.15,.22);
    note(274,469,'哭狄多',said,blue);
    self.pose(tl,contrast,'cross',.62);self.face(tl,contrast,'sleep');note(820,469,'不知哭自己',contrast,red);
  });

  at(116,'','study',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,fade,off,note}=stage(ctx);
    const p=kid(247,238,1,{face:'tired'});p.pose(tl,0,'cross',.01);
    const a=T(116,'一一'), b=T(116,'二二'), hate=T(116,'讨厌'), toy=T(116,'木马'), soldiers=T(116,'藏'),burn=T(116,'大火'), interest=T(116,'津津');
    const board=opaque(chalkG(svg,627,242,['1 + 1 = 2','2 + 2 = 4'],{w:342,h:215,s:38,hideText:true}));
    fade(board.ts[0],a);fade(board.ts[1],b);p.nod(tl,a,2,8,.32);
    p.face(tl,hate,'frown');p.to(tl,hate,.37,{lean:-8,head:-15});p.turn(tl,hate+.2,-1,.4);
    off(board,toy-.37);p.turn(tl,toy-.21,1,.44);p.face(tl,toy,'look');p.pose(tl,toy,READ,.6,{lean:6});
    const book=attach(p,bookH(p.root,.73));fade(book,toy);
    const walls=wallsG(svg,743,396,317,171);fade(walls,toy,.76);
    const horse=horseG(svg,471,399,1.67);fade(horse,toy,.43);
    const soldiersG=crowdG(horse,404,508,339,3);fade(soldiersG,soldiers,.34);
    tl.to(horse,{x:187,duration:2.18,ease:'sine.inOut'},soldiers-.4);
    const fire=fireG(svg,749,229,7,260,124);fade(fire.g,burn,.63);flicker(tl,fire,burn,end);
    p.face(tl,burn,'wow');p.to(tl,burn,.67,{head:0,lean:10});
    p.face(tl,interest-.49,'happy');p.pose(tl,interest-.49,READ,.44,{lean:5});p.nod(tl,interest,1,9);
  });

  at(117,'第十六章','wave',ctx=>{
    const {svg,tl,T,end}=ctx,{fade}=stage(ctx,false);
    const river=riverG(svg,69,915,356,4);
    opaque(river.g);river.flow(tl,0,end);
    const wave=bigWaveG(svg,258,355,244,327),{p}=swimmer(svg,494,355,246,{kind:'child'});
    p.show(tl,0,.32);p.pose(tl,.14,'up',.6);p.face(tl,.12,'worry');p.gesture(tl,.24,end,.69,1.72);
    const t=T(117,'洪流');fade(wave,.13);tl.to(wave,{x:301,duration:end,ease:'power1.inOut'},0);
    p.to(tl,.31,end-.4,{x:792},'power1.in');p.to(tl,.27,.56,{jump:18}).to(tl,1.02,.64,{jump:-7});
    p.to(tl,t-.4,.58,{jump:22});p.to(tl,t+.34,.49,{jump:-23});p.face(tl,t,'wow');
  });

  // 神话只在课本里用图记表示。孩子先模仿书上的态度，再把它当作借口。
  at(118,'课本里的故事','g_carthage',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,note,fade,off}=stage(ctx,98,888);
    const p=kid(240,223,1,{face:'look'});p.pose(tl,0,READ,.01);
    attach(p,opaque(bookH(p.root,.74)));
    const bk=opaque(openBookG(svg,668,242,5.22));
    const name=T(118,'优庇特'), punish=T(118,'雷霆'),bad=T(118,'勾引');
    note(668,83,'优庇特',name,GOLD,30);
    p.nod(tl,.69,2,8,.32);p.to(tl,name,.64,{head:4});
    const bolt=P(svg,'M579,174 L520,252 L561,252 L542,300 L620,220 L572,220 Z',{fill:'#977037',c:GOLD,w:3,op:0});
    fade(bolt,punish,.22);tl.to(bolt,{opacity:.38,duration:.18,repeat:3,yoyo:true},punish+.24);p.face(tl,punish,'wow');
    const h=heartG(svg,768,243,55);fade(h,bad);p.face(tl,bad,'worry');p.to(tl,bad,.56,{head:17});
    const crack=P(svg,'M772,209 L763,225 L776,244 L761,267 L773,289',{c:'#2e2420',w:5,op:0});
    fade(crack,bad+.24,.31);
  });

  at(119,'','schoolmistress',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,actor,say,off,note,fade}=stage(ctx,145,868);
    const p=kid(305,225,1,{face:'look'});p.pose(tl,0,READ,.01);const bk=attach(p,opaque(bookH(p.root,.74)),2);
    const adult=actor(681,286,-1,{face:'frown',beard:true});
    const sin=T(119,'犯罪'),excuse=T(119,'借口'),quote=T(119,'连天上'),aug=T(120),word=T(120,'罪恶');
    adult.pose(tl,sin-.47,'point',.49,{lean:6,a1:73,head:9});p.face(tl,sin,'worry');
    p.pose(tl,sin,'shrug',.45,{a2:45,e2:58});p.sweat(tl,sin,.71);
    p.pose(tl,excuse,'pointUp',.5,{a2:50,e2:76,head:-9});p.talk(tl,quote-.25,Math.max(.76,aug-quote),'talk','grin');
    const e=say(437,110,277,342,211,'连天上的神都这样',quote,GOLD);
    adult.pose(tl,quote,'think',.72);adult.face(tl,quote,'worry');
    UNPOP(tl,e,aug-.27);off(bk,aug+.27);adult.pose(tl,aug+.33,'bow',.72);adult.face(tl,aug+.45,'sad');
    p.pose(tl,aug+.34,'cross',.64);p.face(tl,word,'happy');
    const mark=heartG(p.root,0,-112,19,{fill:'#8f443a',c:red});fade(mark,word,.43);
    note(501,92,'“使罪恶不成为罪恶”',word,PAPER,34);pulse(tl,mark,word+.3,3);
  });


  at(121,'','ninth',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,actor,fade,off,note}=stage(ctx,false);
    const shore=319;
    ground(svg,34,463,shore);
    line(svg,'M450,319 L472,368 L436,398 L442,459','#bca786',3.2);
    const river=riverG(svg,453,932,391,4);
    opaque(river.g);river.flow(tl,0,end,47);
    const wave=opaque(bigWaveG(svg,774,391,178,239));tl.to(wave,{x:48,y:-14,duration:1.62,repeat:5,yoyo:true,ease:'sine.inOut'},.1);
    const m=actor(111,222,1,{dress:true,y:shore,face:'smile'}),p=kid(226,154,1,{y:shore,face:'look'});
    const still=T(121,'不是'),gift=T(122,'贽仪'),cast=T(122,'投入');
    p.walk(tl,.15,292,1.04);p.pose(tl,still+.28,'tense',.48,{lean:-7});p.face(tl,still+.28,'worry');
    p.turn(tl,T(122)-.4,-1);m.walk(tl,Math.max(.9,still+.21),208,1.44);m.pose(tl,T(122)-.06,'carry',.52);
    const giftBag=attach(m,FIG17H.purseG(m.root,0,10,.82));fade(giftBag,gift-.38);
    m.pose(tl,gift,'give',.42);p.turn(tl,gift,1);m.to(tl,gift+.46,.5,{lean:22});off(giftBag,cast-.58);
    p.walk(tl,cast-1.03,433,1.05);m.walk(tl,cast-1.03,342,1.13,{amp:.93});
    m.pose(tl,cast-.31,'reach',.45);p.pose(tl,cast-.28,'up',.44);p.face(tl,cast,'wow');
    // 让同一个孩子完完整整落到水里，水面遮去脚和身体，全程不切换另一个姿势。
    const clip=mk('clipPath',{id:'waterline'+svg._uid},svg.querySelector('defs'));
    mk('rect',{x:0,y:-250,width:1000,height:641},clip);
    p.outer.setAttribute('clip-path','url(#'+clip.id+')');
    p.to(tl,cast-.08,.38,{x:508,lean:12},'sine.in');
    p.to(tl,cast+.30,.57,{x:589,lean:16},'sine.out');
    p.to(tl,cast-.08,.21,{y:306},'power1.out');
    p.to(tl,cast+.13,.71,{y:498},'power1.in');
    const splash=splashG(svg,584,390,1.13);POP(tl,splash,cast+.61,.29);off(splash,cast+1.07);
    p.to(tl,cast+.84,.39,{y:463,x:617,lean:4},'sine.out');p.face(tl,cast+.63,'worry');
    p.to(tl,cast+1.23,.68,{x:685,y:479,head:-13});p.gesture(tl,cast+.74,1.34,.62,1.61);
    m.pose(tl,cast+.68,'tense',.55,{head:22});m.face(tl,cast+.72,'worry');
  });

  at(123,'','g_school',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,actor,fade,note,off}=stage(ctx,36,964);
    const parent=actor(120,262,1,{beard:true,face:'smile'});
    const p=kid(272,127,1,{face:'look'}),master=actor(555,248,-1,{face:'neutral'});
    const school=opaque(schoolG(svg,804,y,244,201));
    const price=T(123,'学费'),accept=T(123,'交了'),send=T(123,'送');
    note(468,88,'贽仪（zhì yí） · 这里指学费',price-.17,GOLD,29);
    parent.pose(tl,0,'carry',.01);
    const coins=attach(parent,coinG(parent.root,5,-10,16));fade(coins,.15);
    hearts(tl,svg,458,247,T(123,'爱他们'),2);
    p.walk(tl,.52,488,2.05);parent.walk(tl,.58,392,2.35,{amp:.88});parent.set(tl,.54,{aw:0});
    // 手指从两边托住同一枚金币，先松开父亲的手，再让老师收回。
    touch(parent,tl,accept-.49,.6,468,248,{lean:10,head:8,a2:42,e2:63});
    touch(master,tl,accept-.42,.51,478,248,{lean:11,head:12,a2:28,e2:69});
    const revenue=attach(master,coinG(master.root,5,-10,16));
    fade(revenue,accept+.09,.15);off(coins,accept+.09,.15);
    p.to(tl,accept-.44,.58,{head:-17});p.to(tl,accept+.45,.52,{head:2});
    master.pose(tl,accept+.32,'carry',.63);master.nod(tl,accept+.4,1,6);master.fade(tl,send-.65,.25,.67);
    parent.pose(tl,accept+.4,'relax',.68,{head:13});
    parent.pose(tl,send-.25,'point',.48,{a1:76,head:9});
    p.walk(tl,send-.59,803,1.82);p.fade(tl,send+.86,.12,.48);
  });

  at(124,'第十七章 · 作文','letter',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,actor,fade,note}=stage(ctx,59,934);
    const p=kid(342,215,1,{face:'look'});p.pose(tl,0,'sit',.01,SIT);
    const ch=chair(svg,p,342,y);svg.insertBefore(ch,p.outer);
    desk(svg,389,543,325,y);line(svg,'M399,322 H493',PAPER,3);
    const tutor=actor(161,253,1,{beard:true,face:'smile'});
    const subject=T(124,'题目'),write=T(124,'写'), troy=T(124,'特洛伊'), port=T(124,'意大利'), anger=T(124,'又气');
    tutor.pose(tl,.66,'point',.75,{head:11});tutor.talk(tl,1.1,1.45,'talk','neutral');
    // 坐姿保持脚和座椅的位置。抬头听题、落笔、提笔思索，再低头续写。
    p.to(tl,.36,.54,{head:-17,lean:-8,a1:23,e1:64,a2:18,e2:69});
    p.nod(tl,subject-.24,1,8);
    const quill=line(p.root,'M-7,13 L20,-21 M10,-10 Q17,-30 39,-36 Q29,-17 10,-10',GOLD);
    p.hold(quill);gsap.set(quill,{opacity:0});fade(quill,write-.16);
    touch(p,tl,write-.38,.62,398,309,{lean:17,head:6,a2:70,e2:56});
    function writeLine(t,n,speed){
      for(let j=0;j<n;j++){
        const x=399+(j%3)*2, s=t+j*speed;
        touch(p,tl,s,speed*.58,x+4,309,{lean:22+j%3,head:4+j%3});
        touch(p,tl,s+speed*.58,speed*.42,x,306,{lean:19+j%3});
      }
    }
    writeLine(write+.28,3,.39);
    p.to(tl,troy-.56,.45,{lean:5,head:-15,a1:87,e1:46});p.face(tl,troy,'look');
    touch(p,tl,troy+.36,.51,398,309,{lean:16,head:7});p.face(tl,troy+.56,'neutral');
    writeLine(troy+.9,4,.39);writeLine(anger+.08,5,.32);
    const scroll=FIG22H.storyG(svg,730,127,298,86,'朱诺的怒话',25);fade(scroll,T(124,'朱诺'));
    const ship=shipG(svg,590,356,1.43),coast=wallsG(svg,854,356,131,71);
    fade(ship,troy);fade(coast,troy+.24);
    const water=FIG18H.seaG(svg,555,789,360,2,WATER);fade(water.g,troy);FIG18H.bob(tl,water.ws,troy,end,3);
    tl.to(ship,{x:139,duration:Math.max(1,port-troy+.7),ease:'sine.inOut'},troy);
    tl.to(ship,{rotation:4,svgOrigin:'590 356',duration:.61,yoyo:true,repeat:5},troy);
    note(853,404,'意大利',port,blue,24);
    p.face(tl,anger,'angry');steam(tl,svg,372,221,anger,1.63);
    tutor.pose(tl,anger,'think',.63);tutor.face(tl,anger,'look');
  });

  at(125,'','cicero',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,actor,fade,off}=stage(ctx,45,955);
    const p=kid(512,208,1,{y:358,face:'grin'});
    const platform=opaque(podiumG(svg,405,617,358,y));
    const scroll=attach(p,opaque(scrollH(p.root,58,41)),2);
    p.pose(tl,.01,READ,.02);p.talk(tl,.14,1.14,'talkh','happy');
    const best=T(125,'最好'), cheers=T(125,'满堂'), turn=T(126), fadeAway=T(126,'不是');
    const prize=crown(svg,513,121,1.46);POP(tl,prize,best);
    p.pose(tl,cheers,'pointUp',.54,{a2:39,e2:60,head:-7});
    [126,265,748,872].forEach((x,i)=>{
      const f=i<2?1:-1;
      const l=i===0?actor(x,229,f,{beard:true,face:'look'}):kid(x,160+i*9,f,{hair:i%2===0,face:'neutral'});
      l.pose(tl,cheers-.25,'carry',.35,{head:-14});
      const t=cheers+i*.11;
      l.face(tl,t,'happy');l.nod(tl,t,2,7,.27);
      // 每个人有各自的速度，手掌真正合到一起时才亮一下。
      const dx=l.H*(i?.185:.224),chestY=y-l.H*(i?.569:.674);
      for(let j=0;j<5;j++){
        const beat=t+j*(.35+i*.014),cx=x+f*dx, cy=chestY+3*Math.sin(j);
        touch(l,tl,beat-.09,.145,cx,cy-21,{});
        touch(l,tl,beat-.09,.145,cx,cy+18,{},2);
        touch(l,tl,beat+.055,.135,cx,cy-1,{},1,'power1.in');
        touch(l,tl,beat+.055,.135,cx,cy+1,{},2,'power1.in');
        if(j===0||j===3)sparkle(tl,svg,cx,cy,beat+.19,{r:19});
      }
      l.fade(tl,turn,.23);return l;
    });
    p.pose(tl,turn,'bow',.74,{a2:27,e2:48});p.face(tl,turn,'sad');
    [prize,platform,scroll].forEach(g=>off(g,fadeAway-.45,.87));
    p.to(tl,fadeAway-.34,.66,{y,lean:0,head:-15});
    for(let j=0;j<4;j++){
      const g=cloudG(svg,447+j*45,148-j%2*34,.58+j*.12,'rgba(176,174,178,.26)');
      fade(g,fadeAway-.44+j*.13,.3,.73);tl.to(g,{x:98+j*13,y:-61,opacity:0,duration:1.47,ease:'sine.out'},fadeAway+.03+j*.15);
    }
  });

  at(127,'第十八章 · 一个音','g_rome',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,fade,off}=stage(ctx);
    const a=actor(242,269,1,{face:'look'});a.pose(tl,.13,READ,.52);attach(a,opaque(scrollH(a.root,61,42)),2);
    const people=[644,819].map((x,i)=>actor(x,268-i*21,-1,{beard:i===0,face:'neutral'}));
    const word=T(127,'一个音'),wrong=T(127,'念错'),ears=T(127,'刺耳'),hate=T(127,'心里'),ignore=T(127,'不觉得');
    a.nod(tl,.46,2,9,.4);a.pose(tl,word-.35,'point',.61,{a2:46,e2:86,head:0});a.talk(tl,word-.44,1.65);
    const sound=FIG17H.wavesG(svg,302,187,1,4,blue);fade(sound.g,word-.43);FIG17H.pulse(tl,sound.ws,word-.13,3);
    tl.to(sound.g,{x:185,duration:1.73,ease:'none'},word);off(sound.g,ears);
    const noise=P(svg,'M460,197 l23,-48 l13,63 l20,-55 l14,39',{c:red,w:4,op:0});fade(noise,wrong,.32);off(noise,ears+.2);
    people.forEach((p,i)=>{
      p.nod(tl,.54+i*.21,2,8,.38);
      const t=wrong+.38+i*.18, recoil={head:1,lean:-10,curv:7},[hx,hy]=p.headAt({...p.cur,...recoil});
      touch(p,tl,t,.36,hx+p.HR*.98,hy+3,recoil);
      touch(p,tl,t+.05,.32,hx-p.HR*.96,hy+2,{},2);
      p.face(tl,wrong+.48+i*.17,'cry');
      p.shakeBody(tl,ears,.62,.55);p.pose(tl,hate,'relax',.57);p.face(tl,hate,'neutral');
      p.pose(tl,ignore+.08*i,i?'shrug':'cross',.67);p.face(tl,ignore,'smile');
    });
    a.pose(tl,hate,'point',.46,{lean:9,a2:29,e2:53});a.face(tl,hate,'angry');
    const stain=heartG(onChest(a,tl),0,0,20,{fill:'#712933',c:red});fade(stain,hate,.42);pulse(tl,stain,hate+.44,4);
  });

  at(128,'','cicero',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,fade,off}=stage(ctx,33,967);
    const judge=actor(506,194,1,{beard:true,y:271,look:0,face:'neutral'});
    mk("rect",{x:378,y:201,width:252,height:y-201,fill:"#17161a"},svg);
    opaque(podiumG(svg,378,630,201,y));const scales=FIG17H.scaleG(svg,506,249,145);opaque(scales.g);
    judge.pose(tl,0,'sit',.01,SIT);
    const a=actor(157,248,1,{face:'neutral'}),b=actor(826,243,-1,{face:'look'});
    const inCourt=T(128,'法官'),hate=T(128,'怨毒'),accuse=T(128,'攻击'),careful=T(128,'小心'),precise=T(128,'一个音');
    a.walk(tl,.4,257,1.46);a.pose(tl,inCourt-.24,'bow',.7);judge.nod(tl,inCourt+.13,1,8);
    a.pose(tl,hate-.34,'tense',.35);a.face(tl,hate-.21,'frown');
    const fire=fireG(onChest(a,tl),0,13,5,52,46);fade(fire.g,hate-.17,.41);flicker(tl,fire,hate,end);
    a.pose(tl,accuse-.26,'point',.47,{lean:15,a1:105,e1:3});a.talk(tl,accuse-.13,1.18,'talkf','angry');
    a.waveHand(tl,accuse,.92,.45,1.7);b.pose(tl,accuse+.35,'tense',.5,{lean:-13});b.face(tl,accuse+.38,'worry');
    judge.turn(tl,accuse+.35,-1);judge.face(tl,accuse+.59,'frown');
    a.pose(tl,careful-.19,{a1:31,e1:123,a2:26,e2:99,lean:1,head:7},.7);a.face(tl,careful,'neutral');
    a.talk(tl,precise-.91,.98,'talk','smile');a.nod(tl,precise,1,9);judge.nod(tl,precise,1,8);
  });

  at(129,'','melencolia',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,fade,off,note}=stage(ctx);
    const p=actor(595,292,1,{face:'look'}),other=actor(195,270,1,{beard:true,face:'frown'});
    const hit=T(129,'伤害'),body=T(129,'身体'),cash=T(129,'钱'),name=T(129,'名声'),rage=T(129,'恨'),soul=T(129,'灵魂');
    other.walk(tl,.1,304,1.15);p.turn(tl,.7,-1);
    other.pose(tl,hit-.37,'point',.56,{lean:12,a1:98});other.talk(tl,hit,.9,'talkf','angry');
    p.pose(tl,body-.26,'tense',.48,{lean:-8});p.face(tl,body-.23,'worry');p.sweat(tl,body,.77);
    const patch=FIG18H.bandG(p.headG,13,-21,-17);fade(patch,body,.37);
    const money=FIG17H.purseG(svg,780,274,1.54),nameG=crown(svg,777,142,1.63);
    [[money,cash],[nameG,name]].forEach(([g,t])=>{
      fade(g,t-.17,.2);tl.to(g,{opacity:0,y:91,rotation:21,svgOrigin:g._o||'779 203',duration:.81,ease:'power1.in'},t+.25);
    });
    other.fade(tl,rage-.42,.2);p.pose(tl,rage-.25,'point',.42,{lean:4});p.face(tl,rage-.16,'angry');
    const h=heartG(onChest(p,tl),0,0,24,{fill:'#8d3331',c:red});fade(h,rage-.29,.27);pulse(tl,h,rage+.07,3);
    p.face(tl,soul-.58,'sad');p.pose(tl,soul-.71,'kneel',.77,{head:22,a1:14,e1:136,a2:21,e2:123});
    note(740,272,'灵魂',soul,red,29);
  });


  at(130,'第十九章','brioche',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,actor,say,fade,off}=stage(ctx);
    const k=kid(437,215,-1,{face:'smile'}),m=actor(211,274,1,{veil:true,dress:true,face:'look'});
    desk(svg,579,815,310,y);
    const jar=opaque(cookieJar(svg,760,309)),snack=opaque(breadG(svg,628,301,.59));
    const lie=T(130,'撒谎'),steal=T(130,'偷'),eat=T(130,'吃');
    m.pose(tl,.21,'point',.5,{a1:78,head:13});k.pose(tl,.21,'shrug',.46);
    k.talk(tl,lie-.34,.77,'talk','grin');k.sweat(tl,lie-.24,.65);
    const msg=say(396,111,148,423,214,'没有！',lie-.23);
    m.turn(tl,lie+.31,-1);m.pose(tl,lie+.42,'stand',.48);
    k.turn(tl,lie+.55,1);UNPOP(tl,msg,lie+.6);
    k.walk(tl,lie+.86,551,.71);
    touch(k,tl,steal-.38,.45,623,305,{a2:-10,e2:19,lean:25,head:3});
    const bite=attach(k,breadG(k.root,5,-4,.59));
    off(snack,steal+.06,.08);fade(bite,steal+.06,.08);
    const tilt={lean:2,head:18}, [mx,my]=k.headAt({...k.cur,...tilt});
    touch(k,tl,steal+.17,.42,mx+2,my+k.HR*.47+5,tilt);
    k.face(tl,eat-.05,'happy');off(bite,eat+.11,.22);k.nod(tl,eat+.17,1,7,.14);
  });

  at([130,'玩游戏'],'','games',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,fade}=stage(ctx);
    const left=kid(375,218,1,{face:'grin'}),right=kid(625,214,-1,{face:'smile',hair:false,c:blue});
    desk(svg,431,569,316,y);
    const a=opaque(diceG(svg,456,300,29)),b=opaque(diceG(svg,544,300,29));
    const cheat=T(130,'作弊'),other=T(130,'作弊',1),angry=T(130,'大发');
    [left,right].forEach(p=>p.pose(tl,0,'carry',.03,{head:18}));
    [[left,a,cheat,456,1],[right,b,other,544,-1]].forEach(([p,g,t,x,f])=>{
      touch(p,tl,t-.49,.33,x-f*14,299,{lean:18,head:5,a2:27,e2:73});
      touch(p,tl,t-.16,.33,x+f*3,299,{lean:35,head:-5,hy:6});
      tl.to(g,{x:f*18,rotation:90*f,svgOrigin:x+' 300',duration:.33,ease:'sine.inOut'},t-.16);
      p.pose(tl,t+.18,'carry',.38,{head:19});
    });
    left.face(tl,other-.08,'wow');left.face(tl,angry-.29,'shout');
    left.pose(tl,angry-.27,'point',.34,{lean:20,a1:111});
    left.shakeBody(tl,angry-.1,.84,.81,5);steam(tl,svg,412,182,angry-.23,1.14);
    right.face(tl,angry-.08,'worry');right.pose(tl,angry,'tense',.43,{lean:-17});
  });

  at(131,'','prayer',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,kid,fade,off,note}=stage(ctx,131,870);
    const k=kid(679,211,-1,{face:'worry'});
    const p=actor(298,279,1,{beard:true,face:'look'});
    p.pose(tl,.2,'point',.63,{head:14,a1:70});p.talk(tl,T(131,'这是'),1.49,'talk','sad');
    const q=note(643,129,'儿童的天真？',T(131,'儿童'),PAPER,33);
    k.pose(tl,T(131,'天真')-.26,'bow',.69);k.face(tl,T(131,'天真'),'sad');
    const first=T(132,'不是'),lord=T(132,'主'),second=T(132,'不是',1);
    off(q,T(132)+.16);k.fade(tl,T(132)+.13,0);
    p.pose(tl,T(132)+.08,'kneelPray',.84,{head:-10});p.talk(tl,first-.08,.55,'talk','sleep');
    fade(glow(svg,525,87,156,{rays:10,a:.62}),first-.43,1.21);
    p.to(tl,lord,.55,{lean:14,head:18});
    note(583,268,'不是，主，不是。',second-.51,GOLD,32);
  });

  at(133,'','melencolia',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,fade,off}=stage(ctx);
    const a=actor(192,273,1,{beard:true,face:'look'});
    desk(svg,314,776,297,y);
    const bk=opaque(breadG(svg,398,282,.84)), dice=opaque(diceG(svg,551,276,41)), toy=opaque(ballG(svg,26));
    mover(toy,707,270);
    const single=T(133,'单看'),small=T(133,'不大'),look=T(134,'看的'), source=T(134,'从哪里');
    a.walk(tl,.04,274,1.02);a.pose(tl,single-.17,'think',.49,{lean:23,head:12});
    a.nod(tl,single+.38,1,9,.3);a.pose(tl,small-.52,'shrug',.59);
    a.pose(tl,look-.38,'point',.57,{a1:65,head:12});
    [bk,dice,toy].forEach((g,i)=>{tl.to(g,{y:-24,duration:.29,yoyo:true,repeat:1},look+i*.33);off(g,source-.76,.56)});
    a.to(tl,source-.8,.66,{lean:4,a1:99,head:-6});
    const h=heartG(svg,545,195,65,{fill:'#723431',c:red});
    POP(tl,h,source-.44);pulse(tl,h,source+.09,3);a.face(tl,source-.46,'sad');
  });

  // 失序的心把自己困住。原句与释义分开，动作从书页延续到人。
  at(135,'第十二章','bible',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,fade,note,off}=stage(ctx);
    const p=actor(203,276,1,{beard:true,face:'look'});
    const b=attach(p,opaque(bookH(p.root,.91)));p.pose(tl,0,READ,.01);
    const q=T(135,'你促使'),thought=T(135,'思想'),sentence=T(135,'罪刑'),truth=T(135,'事实');
    p.nod(tl,.71,1,7,.45);p.to(tl,1.73,.83,{head:6,lean:3});p.to(tl,3.29,.75,{head:21,lean:7});
    note(393,152,'“',q-.74,GOLD,82);
    note(649,184,'你促使一切不正常的思想',q,PAPER,33);
    p.talk(tl,q,Math.max(1,sentence-q+.53),'talk','sad');p.to(tl,thought,.77,{head:4,lean:1,a1:49,e1:60});
    note(646,260,'化成本人的罪刑，',T(135,'化成'),GOLD,35);
    note(645,339,'事实确然如此。',truth,PAPER,33);note(846,391,'”',truth+.23,GOLD,82);
    p.pose(tl,truth,'bow',.95,{a1:42,e1:83,a2:40,e2:88});p.face(tl,truth+.3,'sleep');
  });

  at(136,'','vanitas',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,fade,note}=stage(ctx,182,818);
    const p=actor(398,244,1,{face:'look'});p.walk(tl,.15,508,1.59);
    const order=T(136,'失了次序'), heart=T(136,'心'), prison=T(136,'自己的');
    const h=heartG(svg,511,258,31,{fill:'#80332e',c:red});
    p.pose(tl,1.65,'open',.86);fade(h,order-.47,.55);pulse(tl,h,order+.11,2);
    p.face(tl,order,'worry');
    const bars=mk('g',{},svg);
    for(let i=-2;i<=2;i++){
      const x=511+i*55;
      const g=line(bars,'M'+x+',99 V418','#b08079',4);
      gsap.set(g,{scaleY:.01,svgOrigin:x+' 255',opacity:0});
      tl.to(g,{opacity:.95,scaleY:1,duration:.83,ease:'power2.inOut'},heart-.44+Math.abs(i)*.28);
    }
    // 想挣开，先摸到右侧栏杆，再缩回去。
    touch(p,tl,heart-.06,.43,566,245,{head:8,lean:5,a2:30,e2:75});
    touch(p,tl,heart+.19,.4,566,273,{},2);
    p.face(tl,heart+.26,'worry');p.shakeBody(tl,heart+.4,.64,.47,2.8);
    p.face(tl,prison-.15,'sad');
    fade(line(bars,'M382,114 H639 M382,400 H639','#b08079',5),prison,.42);
    gsap.set(bars.lastChild,{opacity:0});cover(p,tl,prison-.14,.62);p.shakeBody(tl,prison+.32,.79,.41);
    note(510,56,'失了次序的心',order,GOLD,30);
  });

  at(137,'第二十章 · 罪的根','sunbeams',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,fade,off}=stage(ctx);
    const light=opaque(glow(svg,193,111,171,{a:.71,rays:13})),p=actor(398,253,-1,{face:'look'});
    p.pose(tl,.09,'think',.72,{head:-7});p.to(tl,1.27,.83,{a1:56,e1:55,head:-18,lean:-3});
    const sin=T(137,'我的犯罪'),turn=T(137,'不从'),things=T(137,'所造'), self=T(137,'我本身'),other=T(137,'其他');
    const h=heartG(onChest(p,tl),0,0,20,{fill:'#802f2e',c:red});fade(h,T(137,'根'),.4);
    p.pose(tl,sin,'bow',.83);p.face(tl,sin,'sad');
    p.pose(tl,turn-.33,'stand',.57);p.turn(tl,turn,1,.49);tl.to(light,{opacity:.39,duration:1.19},turn+.26);
    p.walk(tl,turn+.62,539,1.72);p.face(tl,turn+.83,'look');
    const coin=coinG(svg,704,228,36),c=crown(svg,842,249,1.46),g=openBookG(svg,772,345,1.24);
    [coin,c,g].forEach((item,i)=>POP(tl,item,things-.55+i*.42));
    p.pose(tl,things,'reach',.71);p.face(tl,things+.29,'smile');
    // 说到“我本身”时手指向自己的胸口。
    const chest=p.chestAt({...p.cur,lean:3});
    touch(p,tl,self-.32,.61,chest[0]+11,chest[1]+2,{head:22,lean:3,a2:16,e2:25});
    p.nod(tl,self+.37,1,7);
    p.pose(tl,other,'give',.69);p.face(tl,other,'grin');
  });

  at([137,'追求快乐'],'','vanitas',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,actor,fade,note,off}=stage(ctx);
    const t=[0,T(137,'超脱')-.44,T(137,'真理')-.41],fall=T(137,'陷入');
    const stop=[T(137,'痛苦'),T(137,'耻辱'),T(137,'错谬')];
    [203,499,795].forEach((x,i)=>{
      const p=actor(x,201,1,{face:'look',op:i?0:1});
      p.show(tl,t[i],.49);
      p.pose(tl,t[i]+.23,['open','reachUp','pointUp'][i],.68,{head:-15});
      p.face(tl,t[i]+.46,'smile');
      const tag=note(x,139,['快乐','超脱','真理'][i],t[i]+.21,GOLD,33);
      if(i===0) {
        p.hop(tl,.83,20,1,.37);p.face(tl,1.08,'laugh');
        p.pose(tl,2.13,'carry',.71,{head:17});p.to(tl,fall-.64,.53,{lean:10,head:11});
      } else if(i===1) {
        p.to(tl,t[i]+.97,.71,{lean:-8,a1:159,a2:139});p.to(tl,fall-.41,.6,{head:4,lean:2});
      } else {
        p.pose(tl,t[i]+1,'think',.74);p.nod(tl,t[i]+1.82,1,8);
      }
      tl.to(tag,{y:36,opacity:0,duration:.46},stop[i]-.47);
      if(i===1)cover(p,tl,stop[i]-.56,.7);
      else p.pose(tl,stop[i]-.56,i?'kneel':'hugKnees',.72,{head:22,lean:12});
      p.face(tl,stop[i]-.45,['cry','sad','worry'][i]);if(!i)p.tears(tl,stop[i],1.57);
      note(x,139,['痛苦','耻辱','荒谬'][i],stop[i]-.15,red,33);
      return p;
    });
  });

  at(138,'','study',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,fade,note}=stage(ctx,85,915);
    const p=actor(241,276,1,{face:'look'});p.walk(tl,.11,367,1.54);
    const book=attach(p,bookH(p.root,1.05),2);
    const read=T(138,'读书'),tale=T(138,'故事'),speak=T(138,'口才'),friend=T(138,'朋友');
    p.pose(tl,read-.66,READ,.71);fade(book,read-.42);p.nod(tl,read+.06,1,9);
    const ship=shipG(svg,526,139,1.12);fade(ship,tale-.29,.51);
    tl.to(ship,{x:117,duration:2.32,ease:'sine.inOut'},tale-.17);
    p.face(tl,tale,'smile');p.pose(tl,tale+.12,'pointUp',.71,{a2:53,e2:59,head:-9});
    p.talk(tl,speak-.16,1.25,'talkh','happy');
    const other=actor(796,258,-1,{op:0,face:'smile',c:blue});other.show(tl,speak-.24);other.walk(tl,speak-.06,561,1.51);
    // 分享书本，一只手托住近侧，朋友另一只手接住书脊。
    touch(p,tl,friend-.46,.61,454,253,{lean:11,head:9,a1:72,e1:21},2);
    touch(other,tl,friend-.3,.55,491,260,{lean:8,head:11,a2:40,e2:77});
    other.face(tl,friend,'happy');other.nod(tl,friend+.25,1,7);
    hearts(tl,svg,469,236,friend+.07,2);
  });

  at(139,'','sunbeams',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,fade,off,note}=stage(ctx);
    const p=actor(262,284,1,{face:'look'});
    const light=glow(svg,704,107,128,{op:1,a:.75,rays:10});
    const foot=opaque(podiumG(svg,598,805,325,y));
    const gift=openBookG(svg,701,289,1.69);opaque(gift);
    const order=T(139,'次序'),out=T(139,'神以外'),create=T(139,'受造'),put=T(139,'放在');
    p.pose(tl,0,'think',.52);p.to(tl,order,.73,{head:-19,lean:-6});p.face(tl,order,'worry');
    p.pose(tl,out-.33,'relax',.42);p.walk(tl,out,560,1.65);
    touch(p,tl,create-.35,.56,633,291,{lean:21,head:9,a2:51,e2:2,hy:14});
    touch(p,tl,create-.23,.57,641,311,{},2);
    p.to(tl,put-.44,.4,{hy:4,lean:16,head:-7,a1:79,e1:40,a2:69,e2:33});
    touch(p,tl,put-.04,.57,633,141,{lean:12,head:-29},1);
    touch(p,tl,put-.04,.57,620,150,{},2);
    tl.to(gift,{y:-171,x:-16,duration:1.01,ease:'sine.inOut'},put-.44);
    p.to(tl,put+.61,.52,{lean:5,head:-22,a1:94,e1:17,a2:65,e2:34});
    tl.to(light,{opacity:.14,duration:1.23},put-.5);
    note(703,242,'受造之物',put+.11,GOLD,29);
  });

  at(140,'','philosopher',ctx=>{
    const {svg,tl,T,end}=ctx,{actor,note,off}=stage(ctx);
    const p=actor(196,223,1,{face:'look'});
    const starts=['快乐','荣耀','真理'].map(w=>T(140,w));
    const outcomes=['痛苦','耻辱','错谬'].map(w=>T(140,w));
    [201,493,787].forEach((x,i)=>{
      const from=starts[i],to=outcomes[i],label=note(x,117,['快乐','荣耀','真理'][i],from-.2,GOLD,33);
      p.pose(tl,from-.16,['open','reachUp','think'][i],.53,{head:-16});p.face(tl,from,'smile');
      off(label,to-.28,.34);note(x,117,['痛苦','耻辱','错谬'][i],to-.04,red,33);
      if(i===1)cover(p,tl,to-.41,.39);else p.pose(tl,to-.35,i?'bow':'tense',.43,{head:14});
      p.face(tl,to-.31,['worry','sad','sad'][i]);
      if(i<2){
        p.pose(tl,to+.08,'stand',.26);p.walk(tl,to+.05,x+294,Math.max(.73,starts[i+1]-to+.02));
      }
    });
  });

  // 与 104 呼应。球、成绩、房子、职位、点赞轮换，画面最后留下同一颗心。
  at(141,'','avenue',ctx=>{
    const {svg,tl,T,end}=ctx,{kid,actor,fade,off}=stage(ctx);
    const a=kid(235,202,1,{face:'look'}),b=kid(767,202,-1,{hair:false,face:'look',c:blue});
    const play=T(141,'玩具'),adult=T(141,'长大'),score=T(141,'分数'),house=T(141,'房子'),job=T(141,'职位'),like=T(141,'点赞'),last=T(142,'心');
    a.walk(tl,.17,411,1.65);b.walk(tl,.23,590,1.66);
    const toy=ballG(svg,32),ballPos=mover(toy,500,295);fade(toy,.21);
    ballPos.to(tl,play-.04,.24,{x:494,r:-9},'sine.inOut');
    ballPos.to(tl,play+.20,.29,{x:506,r:9},'sine.inOut');
    const things=[chalkG(svg,500,211,['100'],{w:86,h:62,s:33}),homeG(svg,500,241,.85),crown(svg,500,230,1.31),heartG(svg,500,206,33,{fill:'#b2484f',c:'#fcac9b'})];
    [a,b].forEach((p,i)=>{
      p.pose(tl,play-.62,'reach',.49,{lean:17,a1:104,a2:71,e2:17});p.face(tl,play-.38,'angry');
      // 手掌分别搭在球的两侧，互相拉扯，动作错开半拍。
      touch(p,tl,play-.24,.2,i?528:472,295,{lean:21,head:-11});
      touch(p,tl,play-.04,.24,i?522:466,295,{lean:i?29:15,head:-5});
      touch(p,tl,play+.20,.29,i?534:478,295,{lean:i?15:29,head:-11});
      p.shakeBody(tl,play-.12,.62,.48);p.fade(tl,adult-.26,0,.53);
    });
    off(toy,adult-.28,.38);
    const grown=[actor(372,272,1,{op:0,face:'look'}),actor(628,272,-1,{op:0,face:'look',c:blue})];
    grown.forEach((p,i)=>{p.show(tl,adult-.24,.54);p.pose(tl,adult-.23,'reach',.53,{a1:103})});
    [score,house,job,like].forEach((t,i)=>{
      if(i)off(things[i-1],t-.34,.32);
      POP(tl,things[i],t-.25,.43);const p=grown[i%2];
      const targetX=[458,539,466,530][i],targetY=[216,225,209,205][i];
      touch(p,tl,t-.23,.39,targetX,targetY,{lean:19,head:-17,a2:67,e2:24});
      p.to(tl,t+.21,.39,{lean:4,head:-6,a1:67,e1:47});
      p.face(tl,t,'frown');
    });
    off(things[3],T(142)+.28);
    grown.forEach((p,i)=>{
      p.pose(tl,T(142)+.02,'stand',.75,{head:21});p.face(tl,T(142)+.32,'sad');
      const h=heartG(p.root,0,-168,20,{fill:'#8e433e',c:'#f8ac98'});
      fade(h,last-.32,.41);pulse(tl,h,last+.08,2);
    });
  });
})();
