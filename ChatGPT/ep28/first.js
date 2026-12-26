// 卷一第二十章，第一至第五句的讲解。每一项动作都按 s33 的实际字头定位。
// 叙事沿用本人录制的线描人物、道具和逐句换画。神的同在只用光。
(() => {
  const {mk, text, GOLD, PAPER, DRAW, line, circ} = AH;
  const {person, baby, ground, glow, bubble, POP, sparkle, desk, GIFT, rgba} = FIG;
  const {heartG, mover, sprout} = FIG13H;
  const {P, ballG, steam, schoolG} = FIG16H;
  const {openBookG, cloudG, wheatG} = FIG17H;
  const {bookH, READ} = FIG20H;
  const {rockG} = FIG21H;
  const {homeG, treeG, flyG} = FIG22H;
  const y=420, wood='#c6a483', red='#e9907e', sky='#afd4ee', leaf='#b0d39e', ink='#191a21';
  const G=(par,x=0,yy=0,r=0,s=1)=>mk('g',{transform:'translate('+x+' '+yy+') rotate('+r+') scale('+s+')'},par);
  const path=(g,d,c=PAPER,w=3,fill='none')=>P(g,d,{c,w,fill});
  const oval=(g,cx,cy,rx,ry,c,w=2,fill='none')=>mk('ellipse',{cx,cy,rx,ry,stroke:c,'stroke-width':w,fill},g);
  const dot=(g,cx,cy,r,fill)=>mk('circle',{cx,cy,r,fill},g);
  const show=g=>{gsap.set(g,{opacity:1});return g};
  const hide=g=>{gsap.set(g,{opacity:0});return g};
  const pose=(p,tl,name,extra={})=>p.pose(tl,0,name,.001,extra);
  const hold=(p,g,i=1,dx=0,dy=0,r=0)=>{p.hold(show(g),i,dx,dy,r);return g};
  const rad=Math.PI/180;
  // 双段反解。保持上臂朝向连续，手指按实际坐标落到物体上。第二只手可以反肘。
  function reach(p,tl,t,d,x,b,body={},i=1,bend=1,ease='sine.inOut') {
    const s={...p.cur,...body},g=p.geom(s),[sx,sy]=p.at(g.sh,s),{wr,el}=g.arms[i-1];
    const u=(x-sx)/s.sc,v=(b-sy)/s.sc,w=s.rot*rad;
    const dx=(u*Math.cos(w)+v*Math.sin(w))/s.f,dy=v*Math.cos(w)-u*Math.sin(w);
    const A=Math.hypot(el[0]-g.sh[0],el[1]-g.sh[1]),B=Math.hypot(wr[0]-el[0],wr[1]-el[1]);
    const r=Math.min(A+B-.02,Math.max(Math.abs(A-B)+.1,Math.hypot(dx,dy)));
    let a=(Math.atan2(dx,dy)-bend*Math.acos((A*A+r*r-B*B)/(2*r*A)))/rad;
    const e=bend*Math.acos((r*r-A*A-B*B)/(2*A*B))/rad;
    a+=360*Math.round((s['a'+i]-a)/360);
    p.to(tl,Math.max(t,0),Math.max(.001,d),{...body,['a'+i]:a,['e'+i]:e},ease);
    return p.handAt(i);
  }
  // 同一条时间线上允许多个小道具各自跟随身体。
  function follow(tl,fn){
    const old=tl.eventCallback('onUpdate');
    tl.eventCallback('onUpdate',()=>{if(old)old();fn()});fn();
  }
  function chest(p,tl){
    const g=G(p.root);
    follow(tl,()=>{const {hip,neck}=p.geom(p.st);
      g.setAttribute('transform','translate('+(.4*hip[0]+.6*neck[0])+' '+(.4*hip[1]+.6*neck[1])+')')});
    return g;
  }
  function pulse(tl,g,t,d){
    for(let k=t;k<d;k+=.82){
      tl.to(g,{scale:1.27,svgOrigin:'0 0',duration:.11,ease:'sine.out'},k);
      tl.to(g,{scale:1.08,svgOrigin:'0 0',duration:.11},k+.11);
      tl.to(g,{scale:1.16,svgOrigin:'0 0',duration:.07},k+.22);
      tl.to(g,{scale:1,svgOrigin:'0 0',duration:.39,ease:'sine.inOut'},k+.29);
    }
  }
  function handHeart(p,tl,t,d=.55,body={}){
    const [x,h]=p.chestAt({...p.cur,...body});
    reach(p,tl,t,d,x+p.cur.f*4,h,body);
  }
  function cover(p,tl,t,d=.56){
    const body={lean:10,head:19,curv:5},[x,h]=p.headAt({...p.cur,...body});
    reach(p,tl,t,d,x+p.HR*.51*p.cur.f,h+.47*p.HR,body);
    reach(p,tl,t+.09,d*.96,x+.02*p.HR*p.cur.f,h+.74*p.HR,{},2);
  }
  function shot(i,bg,fn,title=''){
    window.chapter29(i,title,bg,ctx=>{
      const {tl,svg,end}=ctx;
      const floor=(l=100,r=900,b=y)=>ground(svg,l,r,b,{a:.52});
      const man=(x,h=304,f=1,o={})=>{
        const p=person(svg,{x,y,h,f,...o}).breathe(tl,0,end),go=p.pose;
        // 单膝或双膝着地时踝关节略抬，让脚尖落在地线上。
        p.pose=(tl,t,name,d=.6,extra={},ease)=>{
          if(typeof name==='string' && name.startsWith('kneel')){
            const k=-90-Math.atan(.05*h/p.SH)/rad;
            extra={...(name==='kneel1'?{}:{k1:k}),k2:k,...extra};
          }
          return go(tl,t,name,d,extra,ease);
        };
        return p;
      };
      const kid=(x,h=236,f=1,o={})=>man(x,h,f,{kind:'child',hair:true,...o});
      const on=(g,t=0,d=.5,a=1)=>{hide(g);tl.to(g,{opacity:a,duration:d,ease:'sine.inOut'},Math.max(0,t));return g};
      const off=(g,t,d=.42)=>{tl.to(g,{opacity:0,duration:d},Math.max(t,0));return g};
      const note=(x,b,s,t=0,c=GOLD,size=29,par=svg)=>on(text(par,x,b,s,{c,s:size,wt:size>=38?600:500,ls:'.07em'}),t);
      const say=(x,b,w,tx,ty,s,t,c=PAPER,kind='say')=>{const g=bubble(svg,x,b,w,63,tx,ty,{t:s,kind,s:27,c});POP(tl,g,t,.36);return g};
      const light=(x,b,r,t=0,d=1.2,a=.62)=>on(glow(svg,x,b,r,{a,rays:13,ray:a*.34}),t,d);
      const trace=(d,t,dur,c=GOLD,w=3,par=svg)=>{const el=line(par,d,{w,c,glow:false});DRAW(tl,el,t,dur);return el};
      const spark=(x,b,t,r=30,c=GOLD)=>sparkle(tl,svg,x,b,t,{r,c});
      fn({...ctx,man,kid,on,off,note,say,light,floor,trace,spark});
    });
  }
  function apple(par,x=0,b=0,s=1){
    const g=G(par,x,b,0,s);
    path(g,'M0 -11 C-22 -23 -25 3 -13 15 Q-8 21 0 17 Q10 22 15 14 C24 -1 18 -22 0 -11 Z',red,2.4,'#8f493b');
    path(g,'M0 -9 q2 -10 6 -13',wood,2.5);
    path(g,'M3 -16 Q8 -27 17 -23 Q16 -14 3 -16',leaf,1.8,'#55734d');return g;
  }
  function mug(par,x,b,s=1){
    const g=G(par,x,b,0,s);
    path(g,'M-21 -40 L-18 -4 Q-18 1 -13 0 H13 Q18 1 18 -4 L21 -40 Z',sky,2.6,'#334657');
    path(g,'M20 -34 C41 -38 39 -10 19 -11 M-18 -31 H18',sky,2.1);return g;
  }
  function sun(par,x,b,r=28){
    const g=G(par,x,b);
    oval(g,0,0,r,r,GOLD,2.6,rgba(GOLD,.3));
    for(let i=0;i<12;i++)path(G(g,0,0,30*i),'M0 '+(r+8)+' v11',GOLD,2.6);
    return g;
  }
  function fruitTree(ctx,x,b,h,t,d){
    const {tl,svg,on}=ctx,tree=treeG(svg,x,b,h);
    hide(tree.shoots);on(tree.g,t,.55);
    tl.fromTo(tree.g,{scale:.08,svgOrigin:x+' '+b},{scale:1,svgOrigin:x+' '+b,ease:'sine.inOut',duration:d,immediateRender:false},t);
    tree.fruits.forEach((f,j)=>POP(tl,f,t+d+j*.21,.46));
    return tree;
  }
  // 接礼物时先抬眼，再打开双臂，礼盒在落入手心那一帧改由手腕驱动。
  function receive(ctx,p,t,d=1.7,s=1){
    const {tl,svg,on,spark}=ctx,box=GIFT(svg,0,0,s);
    const body={head:-13,lean:1,hy:0,ft1:14,ft2:-11,fk:0};
    const [sx,sy]=p.at(p.geom({...p.cur,...body}).sh,{...p.cur,...body}),x=sx+p.cur.f*p.H*.188,b=sy+p.H*.058;
    p.to(tl,t,.41,{head:-28,a1:28,e1:47,a2:17,e2:50});
    reach(p,tl,t+.39,d*.54,x,b,body);
    reach(p,tl,t+.41,d*.54,x+p.cur.f*10,b-1,{},2);
    const fall={z:0};on(box,t,.4);
    tl.to(fall,{z:1,duration:d,ease:'sine.inOut'},t);
    follow(tl,()=>{const [u,v]=p.handAt(1,p.st),q=fall.z;
      box.setAttribute('transform','translate('+((1-q)*(x+42*p.cur.f)+q*u)+' '+((1-q)*65+q*v-18*s)+') rotate('+((1-q)*-9)+')')});
    spark(x,b-16,t+d-.09,43);
    p.to(tl,t+d,.22,{hy:6,head:9}).to(tl,t+d+.22,.55,{hy:0,head:10,lean:2,a1:18,e1:80,a2:28,e2:70});
    p.face(tl,t+d+.05,'happy');return box;
  }

  // 第一句。书上的“但是”翻过上一章，孩子也由掩面慢慢抬起头。
  shot(21,'study',({tl,svg,T,man,kid,floor,note,on,off,trace,light})=>{
    floor(155,845);
    const a=man(285,325,1,{beard:true,face:'look'});pose(a,tl,READ);hold(a,bookH(a.root,.99),2);
    const word=note(624,267,'但是',0,GOLD,68);
    a.to(tl,.22,.53,{head:23,lean:4});
    a.to(tl,.87,.6,{head:-8,a1:91,e1:15});
    const u=trace('M536 292 Q600 288 710 292',T(21,'两个字'),.78);
    a.nod(tl,T(21,'要紧'),1,10,.3);
    const t=T(22),v=T(22,'这一章'),w=T(22,'转过来');
    off(word,t,.4);off(u,t,.4);
    const b=kid(655,234,-1,{face:'worry',op:0});
    b.show(tl,t+.12,.64);b.to(tl,t+.5,.43,{head:17,lean:5});cover(b,tl,T(22,'孩子')-.1);b.face(tl,T(22,'罪'),'sad');
    a.to(tl,t+.15,.66,{a1:29,e1:90,head:12});a.face(tl,t+.37,'sad');
    a.to(tl,v,.63,{a1:36,e1:119,head:3}).to(tl,v+.63,.73,{a1:94,e1:19,head:-13});
    light(512,94,154,v,.99);
    b.pose(tl,w-.35,'stand',.64,{head:-16,a1:27,e1:57});b.face(tl,w,'look');
    b.to(tl,w+.35,.61,{head:-23,a1:94,e1:24,a2:54,e2:50});a.face(tl,w,'smile');b.face(tl,w+.36,'smile');
  });

  shot(23,'sierra',ctx=>{
    const {tl,svg,T,end,man,floor,light,on,trace}=ctx;
    floor();const p=man(245,310,1,{beard:true,face:'content'});
    pose(p,tl,'pray');p.to(tl,T(23,'称呼'),.94,{head:-23,lean:-3,a1:88,e1:36,a2:62,e2:52});
    light(610,98,177,T(23,'神'),1.35);
    const z=T(23,'万物'),c=T(23,'创造者'),s=T(24,'还一直');
    trace('M374 358 L491 202 L540 261 L624 153 L785 353',z,1.5,sky,3.5);
    trace('M455 250 l25 -10 14 13 11 -12 14 8 M581 209 l21 -13 19 16 17 -11 23 11',z+.57,1.22,PAPER,2.8);
    trace('M336 418 Q452 328 591 394 T902 358',z+.32,1.87,leaf,4);
    const tree=fruitTree(ctx,771,y,210,c,Math.max(1.5,s-c-.35));
    p.to(tl,c,.84,{a1:75,e1:10,a2:22,e2:49,head:3});p.face(tl,c,'smile');
    const clouds=on(cloudG(svg,396,116,.86),T(23,'掌管者'),.77);
    tl.to(clouds,{x:338,duration:Math.max(.7,end-T(23,'掌管者')),ease:'sine.inOut'},T(23,'掌管者'));
    p.to(tl,T(24),1.25,{head:-9,a1:42,e1:28,a2:6,e2:32});
    p.to(tl,s,.76,{lean:-3,head:-24,a1:118,e1:14,a2:101,e2:21});
    tl.to(tree.leaves,{rotation:2,svgOrigin:'771 285',repeat:3,yoyo:true,duration:.55,ease:'sine.inOut'},s);
    p.nod(tl,s+.85,1,6,.45);
  });

  shot(25,'dawn',ctx=>{
    const {tl,svg,T,kid,man,floor,light}=ctx;
    floor(164,850);
    const p=man(260,308,1,{beard:true,face:'look'}),q=kid(653,211,-1,{op:0,face:'happy'});
    pose(p,tl,'pray',{head:-8});p.talk(tl,.4,1.65,'talk','smile');
    q.show(tl,T(25,'只是')-.2);q.walk(tl,T(25,'只是'),554,1.16);
    p.to(tl,T(25,'儿童')-.12,.7,{a1:70,e1:8,head:11,lean:5});
    const th=T(25,'我也感谢你');
    light(450,96,151,th-.2);p.pose(tl,th,'pray',.9,{head:16});p.face(tl,th+.33,'content');
    q.to(tl,th,.82,{head:-22,lean:-4,a1:101,e1:17,a2:58,e2:47});
    const c=T(25,'一个童年'),f=T(25,'只活到'),g=T(25,'我也感谢神');
    p.fade(tl,c-.95,0,.87);q.to(tl,c-.8,.52,{a1:21,e1:29,a2:6,e2:12,head:0});
    q.walk(tl,c-.21,429,Math.max(.8,f-c+.03));q.face(tl,c,'grin');q.hop(tl,c+.31,19,1,.23);
    q.to(tl,f,.58,{a1:60,e1:113,head:13});q.face(tl,f+.31,'smile');
    handHeart(q,tl,f+.63,.56,{head:7,lean:4});
    q.pose(tl,g-.5,'kneelPray',.87,{head:-6});q.face(tl,g,'content');q.nod(tl,g+.43,1,14,.42);
  });

  shot(26,'games',ctx=>{
    const {tl,T,kid,floor,light}=ctx;
    floor(200,806);const p=kid(472,281,1,{face:'sad'});
    pose(p,tl,'tense',{lean:8,head:15});cover(p,tl,.3);p.shakeBody(tl,1,.84,.45,3);
    const c=T(26,'可是');p.pose(tl,c-.2,'stand',.67,{head:-9,lean:-4});
    p.face(tl,c,'look');light(588,82,161,c,.9);
    receive(ctx,p,c+.46,Math.max(1,T(26,'礼物')-c-.52),1.24);
  });

  shot(27,'snowstorm',({tl,svg,T,man,kid,on,off,floor,light})=>{
    floor(82,932);
    const j=man(309,315,1,{beard:true,face:'smile'}),h=show(homeG(svg,775,y,1.82));
    const family=[kid(517,180,-1,{face:'happy'}),kid(611,152,-1,{dress:true,face:'smile'})];
    j.to(tl,.11,.78,{a1:58,e1:25,head:15,lean:6});
    family.forEach((p,i)=>{p.pose(tl,.12+.17*i,'wave',.39);p.waveHand(tl,.5,.83,.68);p.hop(tl,.66+.27*i,11)});
    const lost=T(27,'失去'),children=T(27,'儿女'),goods=T(27,'家产'),bow=T(27,'伏在'),give=T(27,'赏赐'),take=T(27,'收取'),praise=T(27,'耶和华的名');
    j.face(tl,lost,'wow');j.to(tl,lost,.47,{head:1,lean:-9,a1:28,e1:69,a2:42,e2:73});
    family.forEach((p,i)=>p.fade(tl,children-.67+i*.24,0,.74));off(h,goods-.49,.65);
    j.face(tl,children,'sad');j.tears(tl,children,1.6);cover(j,tl,children,.57);
    j.pose(tl,goods+.16,'kneel',.79,{lean:32,curv:8,head:13,a1:16,e1:67,a2:26,e2:41});
    const down={lean:99,head:16,curv:12};
    reach(j,tl,bow-.12,.85,467,418,down);reach(j,tl,bow-.07,.82,444,416,{},2);
    j.face(tl,bow+.12,'sleep');
    light(650,126,212,give-.35,2,.48);
    j.to(tl,give,.87,{head:4});j.to(tl,take,.78,{head:16});
    j.shakeBody(tl,give+.13,1.27,.42,2.1);j.shakeBody(tl,take+.14,1.25,.34,1.81);
    j.to(tl,praise,1.24,{lean:53,head:-14,a1:28,e1:52,a2:29,e2:54,curv:5});
    j.face(tl,praise+.55,'sad');j.talk(tl,praise+1,.92,'talk','sleep');
    j.to(tl,T(27,'称颂'),.75,{lean:31,head:11,a1:42,e1:90,a2:45,e2:88});
  },'约伯记 1:20–21');

  shot(28,'bible',({tl,svg,T,man,floor,on,note,light,trace})=>{
    floor(145,850);const p=man(316,319,1,{beard:true,face:'look'});
    hold(p,bookH(p.root,1.1),2);pose(p,tl,READ);p.nod(tl,.5,1,9,.46);
    const g=T(28,'凡事'),h=T(28,'因为'),k=T(28,'基督'),w=T(28,'旨意');
    const halo=light(700,115,155,g-.6,1.1,.31);tl.to(halo,{opacity:.46,duration:.97},g+.52);
    p.to(tl,g-.33,.75,{a1:106,e1:15,head:-17});
    note(650,254,'“凡事谢恩”',g,GOLD,49);trace('M537 279 Q640 275 763 280',g+.4,1);
    p.face(tl,g,'smile');p.talk(tl,g+.13,.79,'talkh','content');
    p.to(tl,h,.93,{a1:43,e1:86,head:18});p.face(tl,h+.19,'smile');
    handHeart(p,tl,k,.8,{lean:-3,head:-7});p.face(tl,k+.25,'content');
    p.to(tl,w-.42,.8,{head:15,lean:4});
  },'帖撒罗尼迦前书 5:18');


  // 第二句。“有感觉”由一只蝴蝶串起，先落在孩子指尖，接着去惊动小狗。
  shot(30,'butterfly',ctx=>{
    const {tl,svg,T,end,kid,floor,on,note,spark}=ctx;
    floor(183,822);
    const p=kid(364,280,1,{face:'look'}),b=flyG(svg,0,0,.86);
    p.walk(tl,.03,463,1.13);p.to(tl,.97,.62,{head:15,a1:55,e1:49});
    const a=T(31,'我存在'),h=T(31,'有生命'),c=T(32),f=T(32,'有感觉');
    handHeart(p,tl,a-.54,.58,{head:13});p.face(tl,a,'smile');
    const heart=on(heartG(chest(p,tl),0,0,18,{c:red,fill:'#884035'}),h-.6,.5);
    pulse(tl,heart,h-.15,end);
    p.to(tl,h-.5,.62,{a1:55,e1:25,head:-4});p.face(tl,h,'happy');
    const [x,u]=reach(p,tl,c-.18,.75,530,236,{head:-11,lean:5,a2:-26,e2:19});p.face(tl,c,'look');
    on(b,c-.69,.36);const m=mover(b,788,134);b.flap(tl,c-.76,end-c+.7);
    m.to(tl,c-.65,.83,{x:642,y:225,r:16});m.to(tl,c+.19,.46,{x:591,y:182,r:-15});
    m.to(tl,c+.65,Math.max(.41,f-c-.54),{x:x+1,y:u-9,r:0});
    p.face(tl,f+.1,'happy');p.nod(tl,f+.22,1,7,.26);spark(x,u-10,f+.1,19);
  });
  function dog(ctx,x,b,t){
    const {svg,tl,on,end}=ctx,g=on(G(svg,x,b,0,1.53),t,.5),c='#efc58c';
    const tail=G(g,-34,-36);path(tail,'M0 0 Q-21 -3 -21 -26',c,4);
    const body=G(g);path(body,'M-34 -36 Q-4 -45 26 -36 M-30 -36 l-4 35 h6 M-15 -37 l2 35 h6 M13 -36 l-1 35 h6 M24 -36 l6 35 h6',c,3.8);
    const head=G(g,26,-37),h=G(head);
    path(h,'M-6 -3 Q-15 -26 7 -28 Q19 -28 20 -14 L30 -11 Q30 2 9 1 L4 4',c,3.1,ink);
    path(h,'M-5 -24 Q-17 -22 -13 -8 Q-10 -3 -5 -9 L0 -23',c,2.4,'#906344');
    dot(h,11,-16,2.35,PAPER);dot(h,29,-11,3,PAPER);
    tl.to(h,{rotation:-16,svgOrigin:'0 0',repeat:3,yoyo:true,duration:.46,ease:'sine.inOut'},t+.64);
    tl.to(tail.firstChild,{rotation:40,svgOrigin:'0 0',repeat:Math.max(2,Math.floor((end-t-.44)/.21)),yoyo:true,duration:.21,ease:'sine.inOut'},t+.33);
    return {g,h};
  }
  shot(33,'avenue',ctx=>{
    const {tl,svg,T,kid,floor,on,off,note}=ctx;
    const stone=T(33,'石头'),grass=T(33,'一棵草'),puppy=T(33,'一只小狗'),think=T(33,'明白'),child=T(34);
    floor(66,946);
    const p=kid(863,238,-1,{face:'look'});
    p.to(tl,.12,.71,{head:14,a1:31,e1:64});p.to(tl,stone-.5,.61,{a1:66,e1:13,lean:4});
    const r=on(rockG(svg,172,y,147,78).g,stone-.46);
    note(172,291,'存在',stone,PAPER);
    p.pose(tl,T(33,'没有生命'),'think',.65,{head:11});
    const spr=on(sprout(svg,356,y,117,{c:leaf}),grass-.08,.37);
    tl.fromTo(spr,{scale:.12,svgOrigin:'356 420'},{scale:1,svgOrigin:'356 420',duration:1.53,ease:'sine.inOut',immediateRender:false},grass-.08);
    note(356,253,'生命',T(33,'有生命',1),leaf);
    p.to(tl,grass,.74,{head:9,a1:71,e1:7,lean:8});p.nod(tl,grass+.94,1,7,.29);
    const d=dog(ctx,567,420,puppy-.24);note(570,212,'感觉',puppy+.52,sky);
    const fly=on(flyG(svg,0,0,.76),puppy-.76,.35),m=mover(fly,402,216);fly.flap(tl,puppy-.69,3.48);
    m.to(tl,puppy-.69,.99,{x:487,y:290,r:-22});m.to(tl,puppy+.32,.94,{x:654,y:307,r:12});m.to(tl,puppy+1.28,1.48,{x:741,y:86,r:-31});off(fly,puppy+2.19);
    p.pose(tl,puppy,'squat',.73,{lean:14,head:12});p.face(tl,puppy+.63,'happy');
    p.pose(tl,think-.45,'think',.66);p.face(tl,think,'look');
    const q=bubble(svg,737,112,169,77,635,292,{t:'1 + 1 ？',s:25,kind:'think',c:sky});
    POP(tl,q,think);off(q,child-.33);
    tl.to(d.h,{rotation:13,duration:.65,svgOrigin:'0 0'},think+.6);
    p.pose(tl,child-.15,'stand',.48);p.walk(tl,child+.21,771,.82);
    p.pose(tl,child+.96,'open',.54);p.hop(tl,child+1.32,27,1,.28);p.face(tl,child+1.01,'laugh');
    p.to(tl,child+1.89,.68,{a1:66,e1:63,a2:28,e2:67,head:5});
  });
  shot(35,'breakfast',({tl,svg,T,end,kid,floor,spark})=>{
    floor(145,855);
    desk(svg,527,772,314,y);mug(svg,570,313,1.35);steam(tl,svg,568,260,.02,end);
    const p=kid(262,269,1,{face:'look'});
    p.walk(tl,.12,385,1.48);p.pose(tl,1.63,'think',.69,{head:12});
    const a=T(36),hot=T(36,'烫'),back=T(36,'马上');
    p.pose(tl,a-.45,'stand',.41,{head:14});p.walk(tl,a-.07,470,.68);
    reach(p,tl,a+.54,Math.max(.37,hot-a-.55),542,283,{lean:13,head:4,a2:-22,e2:16,ft1:26,ft2:-14});
    p.face(tl,hot,'wow',.12);spark(539,284,hot-.06,32,red);
    // 碰杯的一刹那先抽肘，重心和后脚才跟着回去。
    p.to(tl,hot+.08,.21,{a1:-4,e1:134,lean:-11,head:-4,hy:5},'power2.out');
    p.to(tl,hot+.32,.42,{x:443,ft1:28,ft2:-28,lean:-5,a1:37,e1:101,a2:34,e2:88});
    p.face(tl,hot+.24,'worry');p.hop(tl,hot+.1,12,1,.16);
    p.to(tl,back,.38,{lean:4,head:18,a1:37,e1:110,a2:32,e2:113});
    p.shakeBody(tl,back+.3,.72,.61,4);p.sweat(tl,hot+.31,.86);
  });
  shot([36,'摔倒'],'games',({tl,svg,T,kid,floor,spark})=>{
    floor(100,895);
    const p=kid(282,274,1,{face:'smile'}),t=T(36,'会本能'),land=T(36,'撑住');
    show(rockG(svg,436,y,52,24).g);
    p.walk(tl,.01,408,Math.max(.41,t-.13),{ease:'sine.out'});
    p.to(tl,t-.27,.34,{lean:25,head:7,a1:63,e1:9,a2:-76,e2:12,ft1:18,ft2:-34,hy:10});
    p.face(tl,t-.17,'wow',.11);
    p.to(tl,t+.05,.44,{lean:53,head:1,x:452,a1:44,e1:13,a2:57,e2:10,hy:23,fk:1,l1:-6,k1:-103,l2:-36,k2:-36});
    const down={x:492,lean:86,head:-22,hy:49,l1:-18,k1:-72,l2:-37,k2:-54};
    reach(p,tl,t+.49,Math.max(.15,land-t-.53),596,418,down,1,1,'power1.in');
    reach(p,tl,t+.49,Math.max(.15,land-t-.59),576,418,{},2,1,'power1.in');
    spark(595,419,land,20);p.face(tl,land,'worry');
    // 手掌留在原位，肘部先弯曲卸力，再撑起身体。
    reach(p,tl,land,.16,596,418,{lean:94,hy:52,head:-15});reach(p,tl,land,.16,576,418,{},2);
    reach(p,tl,land+.19,.47,596,418,{lean:84,hy:50,head:-27});reach(p,tl,land+.19,.47,576,418,{},2);
    const z=T(37,'天生'),s=T(37,'保护');
    p.pose(tl,z,'kneel1',.78,{head:14,lean:15,a1:34,e1:87,a2:26,e2:63});
    p.face(tl,z+.51,'look');p.nod(tl,z+.99,1,9,.3);
    p.pose(tl,s,'stand',.9,{head:17,a1:25,e1:58,a2:-26,e2:37});
    p.to(tl,s+.95,.69,{head:1,lean:-4,a1:10,e1:120,a2:-14,e2:113});p.face(tl,s+1,'content');
  });
  // 特写，指尖的小口随昼夜交替渐渐合上，手指再弯曲试一试。
  shot(38,'hands',({tl,svg,T,on,off,trace,spark})=>{
    const h=G(svg,501,272),m=G(h);
    path(m,'M-264 -12 L-165 -18 Q-105 -77 2 -61 L175 -61 C229 -65 236 -12 179 -11 H56 H107 C143 -11 149 22 118 28 C145 49 129 67 104 68 C124 89 103 106 71 104 H-67 L-162 75 L-264 80',PAPER,5,'#21212a');
    path(m,'M-108 -6 Q-80 -39 -21 -33 L70 -8 Q87 29 37 24 L-8 17 Q-48 59 -97 44 M118 28 H49 M103 68 H44 M22 23 Q6 46 27 65 Q16 85 33 102 M151 -53 Q135 -36 150 -20 H181 Q213 -35 183 -53 Z',PAPER,3);
    const v=T(38,'划破'),w=T(38,'过几天'),u=T(38,'自己'),e=T(38,'好了');
    const nick=trace('M103 -60 l9 11 -6 10 12 14',v-.11,.22,red,6,m);
    spark(609,229,v,31,red);
    tl.to(m,{rotation:-7,svgOrigin:'-220 30',duration:.18,yoyo:true,repeat:1},v+.03);
    const light=on(sun(svg,476,111,23),w-.48,.33),moon=on(path(svg,'M513 83 A29 29 0 1 0 536 130 A36 36 0 0 1 513 83',sky,2.6,rgba(sky,.28)),w+.3,.32);
    off(light,w+.27,.29);off(moon,u+.22,.34);on(sun(svg,570,111,23),u+.22,.4);
    tl.to(nick,{scale:.13,opacity:.08,svgOrigin:'109 -44',duration:Math.max(.51,e-w),ease:'sine.inOut'},w);
    spark(609,228,e-.13,33,GOLD);
    tl.to(m,{rotation:4,svgOrigin:'-220 30',duration:.73,yoyo:true,repeat:1,ease:'sine.inOut'},T(39));
    const ring=trace(circ(609,231,54),T(39,'保持'),1.07,GOLD,2.3);off(ring,T(39,'完整')+.29,.49);
  });

  shot(40,'portrait',({tl,T,svg,man,note,floor,light,trace})=>{
    floor(122,880);const p=man(301,326,1,{beard:true,face:'look'});hold(p,bookH(p.root,1.1),2);
    pose(p,tl,READ);p.talk(tl,.33,1.12,'talk','smile');
    const deep=T(40,'深沉'),unity=T(40,'纯一'),one=T(41,'独一'),full=T(41,'合一');
    p.to(tl,deep-.5,.93,{head:-16,a1:86,e1:22});
    const halo=light(653,244,154,deep-.14,.97,.31);tl.to(halo,{opacity:.12,duration:.77},unity-.38);note(656,255,'纯一性',unity,GOLD,40);
    p.to(tl,unity,.93,{a1:53,e1:54,head:2});p.nod(tl,unity+1,1,8,.39);
    p.to(tl,one-.45,.94,{head:-10,a1:117,e1:4});trace(circ(655,241,122),one-.19,Math.max(1.2,full-one+.28),GOLD,3.6);
    handHeart(p,tl,full+.16,.73,{head:9,lean:3});p.face(tl,full+.28,'content');
    p.to(tl,T(41,'没有'),.97,{head:18,a1:39,e1:87});
  });
  function print(par,x,b,s=1,r=0,f=1){
    const g=G(par,x,b,r,s),q=mk('g',{transform:'scale('+f+' 1)'},g);
    path(q,'M-17 -38 C-41 -24 -28 1 -22 14 C-12 34 -30 47 -10 59 C11 69 31 52 22 24 C11 -6 35 -15 22 -34 Q11 -52 -17 -38 Z',GOLD,2.3,rgba(GOLD,.3));
    [[-23,-58,10],[-4,-60,7],[11,-56,6],[23,-50,5],[31,-41,4]].forEach(([a,v,r])=>oval(q,a,v,r,r*1.22,GOLD,1.8,rgba(GOLD,.36)));
    return g;
  }
  shot(42,'sunbeams',({tl,T,svg,kid,on,off,light,floor,note,trace})=>{
    floor(171,824);const p=kid(338,277,1,{look:.15,face:'look'});
    pose(p,tl,'open',{a1:57,e1:11,a2:-56,e2:-12,head:14});
    const c=T(42,'保持'),w=T(42,'留下'),e=T(43,'拉丁文'),f=T(43,'脚印');
    p.to(tl,c-.4,.86,{head:10,a1:33,e1:-126,a2:-33,e2:126,lean:3});p.face(tl,c,'content');
    const ring=trace(circ(339,283,160),c-.46,1.68,GOLD,2.4);const halo=light(636,134,181,w-.37,1.34,.39);off(halo,e-.7,1.09);
    p.pose(tl,w-.14,'stand',.75,{head:-11,lean:3,a1:96,e1:22});p.face(tl,w,'look');
    const l=note(680,263,'迹象',T(42,'痕迹')-.46,GOLD,42);off(ring,w+.46,.9);
    p.pose(tl,T(43),'think',.88);p.nod(tl,T(43)+.93,1,8,.35);
    off(l,e-.23,.4);note(682,190,'vestigium',e,PAPER,37);
    trace('M590 210 H775',e+.32,.74);on(print(svg,634,313,.89,25),f-.51,.58);
    note(736,327,'脚印',f-.16,GOLD,34);
    p.pose(tl,f-.68,'point',.67,{head:7});p.face(tl,f,'smile');
  });
  shot(44,'sea',({tl,svg,T,end,kid,on,off})=>{
    const w=G(svg);
    [0,25,44].forEach((r,i)=>path(w,'M40 '+(80+r)+' q82 -30 154 0 t164 0 t164 0 t164 0 t164 0 t164 0',rgba(sky,.76-.17*i),2.8));
    tl.to(w,{x:-66,y:18,duration:end/4,repeat:3,yoyo:true,ease:'sine.inOut'},0);
    const p=kid(208,232,1,{face:'look',y:409});
    p.walk(tl,0,333,1.23);
    const a=T(44,'一个脚印'),b=T(44,'不是'),c=T(44,'告诉你'),d=T(44,'走过');
    on(print(svg,464,375,.85,68),a-.6,.69);
    p.pose(tl,a-.23,'squat',.78,{head:24,lean:24,a1:34,e1:25});p.to(tl,b,.79,{head:8,a1:53,e1:1});
    p.face(tl,b+.16,'look');p.nod(tl,b+.84,1,7,.3);
    [[540,311,.72,61,-1],[615,322,.62,78,1],[683,266,.55,60,-1],[752,259,.46,71,1],[809,206,.39,59,-1],[859,196,.32,76,1]].forEach((q,j)=>on(print(svg,...q),c-.29+j*.36,.52));
    p.pose(tl,c+.11,'stand',.72,{head:-2});p.pose(tl,c+.87,'point',.72,{head:-8,a1:103});
    p.face(tl,d-.47,'smile');p.nod(tl,d-.2,1,5,.32);
  });
  // 同一只苹果，先看见，再想起名字，最后伸手把它拿起来。
  shot(45,'pears',({tl,svg,T,kid,floor,on,off,spark})=>{
    floor(125,864);desk(svg,500,760,301,y);
    const p=kid(365,272,1,{face:'look'}),a=apple(svg,555,279,1.24);
    const h=T(45,'心里'),s=T(45,'感觉'),m=T(45,'思想'),w=T(45,'行动');
    handHeart(p,tl,h-.28,.67,{head:13});on(heartG(chest(p,tl),0,0,16,{c:red,fill:'#894333'}),h+.13);
    p.to(tl,h+.61,.82,{head:4,a1:12,e1:41});p.walk(tl,s-.92,469,.98);
    p.to(tl,s-.05,.48,{lean:9,head:11});spark(556,278,s-.08,41);
    const q=bubble(svg,607,115,174,83,507,186,{kind:'think',t:'苹果',s:30,c:GOLD});
    POP(tl,q,m-.16,.32);p.pose(tl,m-.18,'think',.39);p.face(tl,m,'smile');off(q,w+.21);
    reach(p,tl,w-.21,.49,534,278,{lean:13,head:2,a2:-26,e2:17});
    const fruit=hold(p,G(p.root),1,20);apple(fruit,0,0,1.24);
    off(a,w+.28,.02);on(fruit,w+.28,.02);
    p.to(tl,w+.31,.76,{a1:78,e1:56,lean:1,head:-4,a2:67,e2:48,hy:3});
    p.face(tl,w+.68,'happy');p.nod(tl,w+1.12,1,7,.27);
  });

  // “琐细”二字，从苹果里的小种子讲起。孩子低头看，顺着种子落地的方向蹲下。
  shot(46,'sunbeams',({tl,T,svg,kid,floor,note,on,off,spark,trace,light})=>{
    floor(140,855);
    const p=kid(344,283,1,{face:'look'});
    pose(p,tl,'think',{head:10});
    const small=T(46,'琐细'),truth=T(46,'欣然'),tiny=T(47,'很小'),see=T(47,'明白'),joy=T(47,'高兴');
    const w=note(693,208,'琐细',small-.74,GOLD,41),u=trace('M615 229 Q694 224 772 229',small,.73);
    const meaning=note(693,281,'细小的事',small+.52,PAPER,32);
    reach(p,tl,.2,1.11,408,255,{head:10,lean:6,a2:2,e2:35});
    const seed=on(G(svg),.78,.51);oval(seed,0,0,6,11,wood,2,'#8a5a38');
    const m=mover(seed,411,245,36);
    p.nod(tl,small+.24,1,8,.4);p.to(tl,truth-.8,.63,{head:-4,a1:73,e1:54});
    const [x,b]=p.handAt(1);m.to(tl,truth-.8,.63,{x:x+1,y:b-10,r:23});
    p.face(tl,truth,'smile');spark(x,b-7,truth,28);
    p.nod(tl,truth+.33,1,8,.26);
    [w,u,meaning].forEach(g=>off(g,T(47)-.59,.76));
    p.to(tl,T(47)-.51,.82,{lean:15,head:19,a1:49,e1:2,a2:-18,e2:8});
    const [xx,bb]=p.handAt(1);
    m.to(tl,T(47)-.51,.82,{x:xx+6,y:bb-8,r:74});
    m.to(tl,T(47)+.31,.55,{x:481,y:406,r:180},'power1.in');
    m.to(tl,T(47)+.88,.29,{x:493,y:414,r:257});
    p.pose(tl,tiny,'kneel1',.83,{head:23,lean:17,a1:38,e1:11});
    const sp=on(sprout(svg,494,y,135,{c:leaf}),tiny+.56,.52);
    tl.fromTo(sp,{scale:.04,svgOrigin:'494 420'},{scale:1,svgOrigin:'494 420',duration:2.16,ease:'sine.inOut',immediateRender:false},tiny+.56);
    off(seed,tiny+.63);p.to(tl,tiny+1.2,1.17,{head:-2,lean:6,a1:51,e1:43});
    p.face(tl,see-.49,'wow');light(494,312,87,see,.62,.27);p.face(tl,joy-.5,'laugh');
    p.pose(tl,joy-.53,'stand',.72,{a1:96,e1:12,a2:-52,e2:-55,head:9});
    p.hop(tl,joy+.16,17,1,.21);
  });

  // 最后一片与板的两条接缝严格吻合，接触后才松手。
  function puzzlePiece(par){
    return path(par,'M-32 -32 H32 V-14 C32 -9 45 -16 45 0 S32 9 32 14 V32 H11 C6 32 15 45 0 45 S-6 32 -11 32 H-32 Z',GOLD,2.9,'#795b32');
  }
  shot(48,'schoolmistress',({tl,T,svg,kid,floor,on,off,spark,trace,note,say})=>{
    floor(147,855);
    const panel=G(svg,555,246);
    path(panel,'M-32 -32 H96 V96 H-32 Z',wood,3,ink);
    path(panel,'M32 -32 H96 V32 H74 C69 32 80 19 64 19 S59 32 54 32 H32 V14 C32 9 45 16 45 0 S32 -9 32 -14 Z',leaf,2.4,'#384c37');
    path(panel,'M-32 32 H-11 C-6 32 -15 45 0 45 S6 32 11 32 H32 V54 C32 59 19 50 19 64 S32 69 32 74 V96 H-32 Z',sky,2.4,'#324657');
    path(panel,'M32 32 H54 C59 32 48 19 64 19 S69 32 74 32 H96 V96 H32 V74 C32 69 19 78 19 64 S32 59 32 54 Z',red,2.4,'#673d3a');
    const p=kid(323,281,1,{face:'look'});pose(p,tl,'carry',{head:14,a1:28,e1:64,aw:0});
    const item=hold(p,G(p.root),1,28);puzzlePiece(item);
    const join=T(48,'拼好')+.12,calc=T(48,'算对'),call=T(49,'我会了'),yes=T(49,'欣然');
    p.walk(tl,.2,468,1.41);p.to(tl,.5,.83,{head:-3});
    reach(p,tl,join-.89,.89,527,246,{lean:8,head:1,a2:19,e2:54});
    off(item,join,.03);on(puzzlePiece(panel),join,.03);spark(553,245,join+.04,42);
    p.face(tl,join+.17,'happy');p.to(tl,join+.12,.36,{a1:18,e1:47,lean:-4,head:-7});
    off(panel,calc-.94);const equation=note(671,222,'1 + 1 =',calc-.93,PAPER,48);
    p.pose(tl,calc-.93,'think',.51,{head:2});p.face(tl,calc-.96,'look');
    p.pose(tl,calc-.35,'point',.49,{a1:110,head:-13,lean:4});
    const answer=note(785,222,'2',calc-.13,GOLD,52);spark(786,200,calc+.15,40);p.face(tl,calc+.11,'happy');
    const underline=trace('M593 247 Q690 242 812 246',calc+.2,.8);p.nod(tl,calc+.54,1,10,.28);
    p.pose(tl,calc+1.3,'stand',.73,{a1:12,e1:89,a2:-25,e2:-56});
    p.to(tl,call-.66,.31,{lean:7,head:6,hy:16,ft1:26,ft2:-22});
    p.pose(tl,call-.35,'open',.33,{head:-12,a1:134,a2:-126});
    p.hop(tl,call-.25,42,1,.28);p.talk(tl,call-.06,.75,'talkh','laugh');
    const s=say(266,133,196,415,175,'我会了！',call-.24,GOLD);
    p.to(tl,call+.34,.27,{hy:8,head:3,a1:102,a2:-96});
    p.to(tl,call+.64,.48,{hy:0,head:-6,a1:113,a2:-113});
    [s,equation,answer,underline].forEach(g=>off(g,yes-.61));
    handHeart(p,tl,yes-.42,.79,{lean:4,head:16,a2:17,e2:94});p.face(tl,yes,'content');
    note(712,229,'欣然得到真理',yes-.29,GOLD,41);trace('M565 257 Q721 251 858 258',yes+.07,1);
    p.to(tl,yes+.59,.8,{head:-5,lean:0,a2:56,e2:54});p.face(tl,yes+.65,'happy');
    p.nod(tl,yes+1.55,1,7,.35);
  });

  // 第三句。先看见球，再听见“没了”，孩子亲眼看它滚出来，才指出大人的话不对。
  shot(51,'games',({tl,svg,T,kid,man,floor,on,off,say})=>{
    floor(108,924);
    const a=man(376,319,1,{beard:true,face:'smile'}),c=kid(739,224,-1,{face:'look'});
    pose(a,tl,'carry',{head:6,a1:33,e1:73});const ball=hold(a,ballG(a.root,23),1,5,-21);
    c.walk(tl,.13,616,1.43);c.to(tl,.91,.6,{head:-11,a1:42,e1:31});
    const hideAt=T(52,'受欺骗'),trick=T(52,'你骗'),discover=T(52,'发现'),cry=T(52,'你骗人');
    a.to(tl,hideAt-.47,.86,{head:14,lean:7,a1:-49,e1:-21,a2:43,e2:47});
    c.pose(tl,hideAt+.29,'think',.58,{head:-3});c.face(tl,hideAt+.11,'worry');
    const b=say(560,111,164,423,160,'没了。',trick-.16);
    a.talk(tl,trick,.81,'talkh','smile');a.nod(tl,trick+.08,1,6,.27);
    c.to(tl,trick+.13,.82,{lean:17,head:-7,a1:30,e1:49});
    off(b,discover-.86);
    const [x,h]=a.handAt(1),roll=on(ballG(svg,23),discover-1.02,.025),m=mover(roll,x+5,h-21);
    off(ball,discover-1.02,.025);
    m.to(tl,discover-1.02,.42,{x:331,y:y-23,r:105},'power1.in');
    m.to(tl,discover-.6,.24,{x:375,y:345,r:179},'sine.out');
    m.to(tl,discover-.36,.26,{x:420,y:y-23,r:241},'sine.in');
    m.to(tl,discover-.1,.93,{x:530,r:514},'power1.out');
    c.to(tl,discover-.57,.69,{head:23,lean:17,a1:27,e1:15});
    a.to(tl,discover-.44,.5,{lean:15,head:19,a1:-21,e1:9,a2:23,e2:14});
    c.face(tl,discover-.15,'wow');a.face(tl,discover+.06,'worry');
    c.to(tl,discover+.43,.43,{head:-13,lean:3,a1:21,e1:112});c.face(tl,discover+.47,'angry');
    c.pose(tl,cry-.45,'point',.42,{a1:111,lean:5,head:-19,ft1:17,ft2:-14});
    c.talk(tl,cry-.05,.65,'talkf','angry');say(745,135,186,659,221,'你骗人！',cry-.31,GOLD);
    a.to(tl,cry-.3,.48,{head:5,lean:-6,a1:28,e1:138,a2:17,e2:49});a.blush(tl,cry-.25);
  });
  function swing(par) {
    const g=G(par);path(g,'M-45 28 L-25 -35 H24 L45 28 M-25 -35 L-7 28 M24 -35 L7 28',wood,3.6);
    const seat=G(g,0,-35);path(seat,'M-14 0 V45 H14 V0 M-18 46 H18',GOLD,3.1);return {g,seat};
  }
  shot(53,'avenue',({tl,svg,T,kid,man,floor,note,on,off,say})=>{
    floor();
    const a=man(326,333,1,{beard:true,face:'smile'}),c=kid(718,246,-1,{face:'smile'});
    pose(c,tl,'think',{head:-17});a.to(tl,.04,.64,{lean:10,head:7,a1:40,e1:43});
    const promise=T(53,'答应'),forget=T(53,'忘了'),remember=T(53,'提醒'),sayAt=T(53,'你说过');
    const park=bubble(svg,542,125,247,132,393,157,{kind:'think',c:leaf});
    const frame=G(park,564,132);const s=swing(frame);
    path(park,'M445 160 H638 M469 160 V126 M469 139 l-11 -8',wood,3);
    oval(park,469,111,25,27,leaf,3,'#334735');POP(tl,park,promise-.61);
    tl.fromTo(s.seat,{skewX:-14,svgOrigin:'0 0'},{skewX:14,svgOrigin:'0 0',repeat:8,yoyo:true,duration:.53,ease:'sine.inOut',immediateRender:false},promise-.35);
    a.talk(tl,promise-.42,1.26,'talkh','smile');a.pose(tl,promise-.23,'pointUp',.59,{head:7});
    c.pose(tl,promise,'open',.49,{a2:-69,a1:119,head:-18});c.hop(tl,promise+.44,16);c.face(tl,promise+.33,'happy');
    a.pose(tl,forget-.69,'stand',.6,{head:8});a.turn(tl,forget-.29,-1);
    a.face(tl,forget,'look');off(park,forget-.55,.48);
    c.walk(tl,forget-.74,448,1.7);c.pose(tl,forget-.72,'stand',.43,{head:-16});
    c.face(tl,forget,'worry');a.to(tl,forget+.09,.48,{a1:-40,e1:17});
    const [x,h]=a.handAt(1);reach(c,tl,remember-.46,.45,x,h,{head:-14,lean:15});
    a.turn(tl,remember+.1,1);a.to(tl,remember+.25,.53,{lean:6,head:9,a1:4,e1:19});
    a.face(tl,remember+.28,'wow');c.pose(tl,remember+.06,'pointUp',.69,{a1:148,head:-16});
    c.talk(tl,sayAt-.08,1.75,'talk','smile');
    const b=say(629,178,185,506,204,'去公园！',sayAt+.11,GOLD);
    c.gesture(tl,sayAt+.13,1.36,.39,1);a.nod(tl,sayAt+.65,2,10,.21);a.face(tl,sayAt+.76,'smile');
  });
  shot(54,'breakfast',({tl,svg,T,kid,man,floor,say,off,spark})=>{
    floor(112,904);desk(svg,398,604,310,y);
    const a=man(280,318,1,{veil:true,dress:true,face:'smile'}),c=kid(789,224,-1,{face:'smile'});
    apple(svg,490,284,1.39);c.walk(tl,.17,663,1.54);
    const watch=T(54,'看着'),point=T(54,'指着'),call=T(54,'叫出'),echo=T(54,'自己');
    a.to(tl,.26,.87,{head:7,a1:51,e1:44});a.talk(tl,.23,.89,'talkh','smile');
    c.face(tl,1.44,'look');c.to(tl,1.59,.62,{head:7,a1:29,e1:67});
    a.walk(tl,1.79,381,1.16);a.pose(tl,2.14,'stand',.66,{head:9});
    c.to(tl,watch-.67,.69,{head:-18,lean:6,a1:21,e1:18});c.nod(tl,watch+.03,1,6,.27);
    reach(a,tl,point-.42,.7,456,269,{head:2,lean:20,a2:29,e2:44});
    c.to(tl,point+.12,.48,{head:9,lean:11});spark(490,283,point+.35,37);
    const word=say(602,127,152,475,165,'苹果',call-.34,GOLD);a.talk(tl,call-.09,.72,'talkh','smile');
    a.to(tl,call+.51,.69,{lean:5,head:9,a1:36,e1:51});
    c.pose(tl,echo-.39,'point',.58,{head:3,lean:7});c.face(tl,echo-.4,'smile');
    off(word,echo-.64,.47);say(545,136,152,623,220,'苹果',echo-.09,GOLD);
    c.talk(tl,echo+.12,.86,'talkh','happy');a.nod(tl,echo+.41,2,8,.22);
  },'卷一 · 第八章');
  // 小朋友相互招呼，拉起手后同向走。步幅和步相一致，跑动的起伏跟着两个肩一起走。
  shot(55,'avenue',({tl,T,end,svg,kid,floor,on,off})=>{
    floor(60,948);
    const school=on(schoolG(svg,496,333,275,193),T(55,'开学')-.61,.78,.78);
    const a=kid(152,224,1,{face:'look'}),b=kid(847,238,-1,{face:'worry',dress:true,c:sky});
    const strangers=T(55,'不认识'),bell=T(55,'一下课'),hands=T(55,'手拉着手');
    a.walk(tl,.03,287,1.86);b.walk(tl,.55,726,1.72);a.to(tl,1.97,.67,{lean:4,head:-8,a1:34,e1:85});
    b.to(tl,2.19,.66,{lean:-4,head:9,a1:22,e1:94,a2:28,e2:98});
    a.face(tl,2.64,'smile');a.pose(tl,2.91,'wave',.53,{a1:113,e1:37});a.waveHand(tl,strangers-.29,.84,.55);
    b.face(tl,strangers,'smile');b.pose(tl,strangers-.2,'wave',.44,{a1:121,e1:22});b.waveHand(tl,strangers+.11,.71,.47);
    off(school,bell-.84,.92);
    [a,b].forEach((p,j)=>{
      p.pose(tl,bell-1.06,'stand',.47,{a1:23,e1:18});p.walk(tl,bell-.89+.07*j,426+j*99,1.15);
      p.face(tl,bell+.02*j,'happy');p.to(tl,bell+.19,.49,{a1:52,e1:26,a2:-18,e2:12,head:-4});
    });
    b.turn(tl,bell+.34,1,.36);
    b.to(tl,bell+.44,.35,{a1:-47,e1:-27});
    const link={z:0};
    tl.to(link,{z:1,duration:.3},hands-.29);
    follow(tl,()=>{
      const aa=a.handAt(1,a.st),bb=b.handAt(1,b.st);
      const x=(aa[0]+bb[0])/2,h=(aa[1]+bb[1])/2;
      [a,b].forEach(p=>{
        const arm=p.geom(p.st).arms[0],hand=p.body.lastChild,stroke=hand.previousSibling;
        const hx=arm.wr[0]+link.z*((x-p.st.x)/p.st.f-arm.wr[0]);
        const hy=arm.wr[1]+link.z*((h-p.st.y+p.st.jump)-arm.wr[1]);
        if(link.z>0){stroke.setAttribute('d','M'+p.geom(p.st).sh+' L'+arm.el+' L'+[hx,hy]);hand.setAttribute('cx',hx);hand.setAttribute('cy',hy)}
      });
    });
    [a,b].forEach((p,j)=>{
      p.to(tl,hands-.09,.37,{aw:.21,lean:6,head:-2,a2:j?41:-44,e2:j?18:-8});
      p.walk(tl,hands,626+j*99,end-hands+.12,{stride:49});
      p.hop(tl,hands+.53,13,1,.22);
    });
  });
  shot(56,'schoolmistress',({tl,svg,T,end,kid,floor,note,on,off,trace,spark})=>{
    const words=['痛苦','耻辱','愚昧'],colors=[red,sky,wood],xx=[222,500,778];
    const ps=xx.map((x,j)=>{
      floor(x-119,x+119);const t=T(56,words[j]),p=kid(x,207,1,{face:'look',op:0,dress:j===1});
      p.show(tl,t-.63,.56);
      // 保留第四版原读法。补读后，画内词卡从一开始就与新旁白一致。
      const original = !window.spoken || window.spoken.some(s=>s.includes('我逃避恐惧'));
      if(!j && original)off(note(x,158,'恐惧',t-.48,colors[j],39),T(56,'孩子')+.13,.47);
      note(x,158,words[j],(j || !original)?t-.48:T(56,'躲开')-.58,colors[j],39);
      p.to(tl,t,.61,{head:-5,a1:23,e1:49});return p;
    });
    const [a,b,c]=ps,ouch=T(56,'躲开'),shame=T(56,'丢脸'),learn=T(56,'不愿意');
    const thorn=on(G(svg,278,357),ouch-1.68,.52);
    path(thorn,'M0 62 Q-6 27 9 1 M3 19 l-18 -9 14 21 M-1 44 l20 -15 -20 26',leaf,3.2);
    reach(a,tl,ouch-1.22,1.06,266,349,{head:16,lean:18,hy:14,a2:-31,e2:18});
    a.face(tl,ouch-.18,'wow',.13);a.to(tl,ouch-.11,.31,{lean:-12,head:3,hy:0,a1:18,e1:110,a2:20,e2:117,x:183,ft1:28,ft2:-16});a.hop(tl,ouch-.06,14,1,.17);
    a.face(tl,ouch+.31,'worry');a.to(tl,ouch+.47,.57,{head:12,lean:1});
    b.to(tl,ouch-.67,.6,{head:12,lean:5,a1:9,e1:39});
    b.face(tl,shame-.88,'worry');b.blush(tl,shame-.73);cover(b,tl,shame-.54,.59);b.face(tl,shame-.15,'sad');
    b.shakeBody(tl,shame,.85,.37,2);
    const book=hold(c,openBookG(c.root,0,0,.75),2,10,-11);
    c.to(tl,learn-2.06,.68,{head:15,a2:14,e2:57,a1:19,e1:38});
    c.pose(tl,learn-.96,'think',.63,{head:14,a2:14,e2:57});c.face(tl,learn-.41,'look');
    c.to(tl,learn+.02,.6,{a1:53,e1:45,a2:32,e2:65,head:5});c.face(tl,learn+.54,'smile');c.nod(tl,learn+.65,1,7,.22);
    const remember=T(57);off(thorn,remember,.73);
    ps.forEach((p,j)=>{
      const t=T(57,words[j]),x=xx[j];
      p.fade(tl,remember+.14*j,0,.77);
      const line=trace('M'+(x-65)+' 182 q57 -5 130 0',t-.27,.7,colors[j],3.2);
      const n=note(x,301,['躲开疼痛','怕丢脸','不愿做傻事'][j],t-.24,PAPER,27);
      tl.to([line,n],{opacity:.5,duration:1.3},T(58));
    });
  });
  shot(59,'dawn',ctx=>{
    const {tl,svg,T,kid,floor,on,off,note,trace,light}=ctx;
    floor(85,929);
    const a=kid(268,240,1,{face:'smile'}),b=kid(519,206,-1,{face:'look',dress:true,c:sky}),c=kid(751,273,-1,{face:'happy'});
    const give=T(59,'给了'),name=T(60,'普遍');
    const rays=light(510,86,215,T(59,'神')-.23,1.3,.43);
    [a,b,c].forEach((p,j)=>{
      p.to(tl,j*.29,.72,{lean:-4,head:-18,a1:32,e1:35,a2:11,e2:39});
      receive(ctx,p,give-1.12+.25*j,1.62,.85);
      p.nod(tl,give+1.81+j*.31,1,9,.35);
      p.to(tl,T(60)+.32*j,.82,{head:-12,lean:-1,a1:31,e1:67,a2:38,e2:64});
      p.face(tl,T(60)+.32*j,'smile');
    });
    off(rays,T(60),1.46);
    trace('M206 142 Q486 -8 817 141',T(60)+.24,1.83,GOLD,2.6);
    note(505,145,'普遍恩典',name-1.21,GOLD,45);
    b.hop(tl,name-.11,12,1,.24);a.nod(tl,name-.05,1,9,.41);c.nod(tl,name+.28,1,7,.31);
  });
  shot(61,'rain',({tl,svg,T,end,kid,floor,on,off,trace,light})=>{
    floor(87,924);
    const sunAt=T(61,'日头'),shine=T(61,'好人'),also=T(61,'歹人'),rain=T(61,'降雨');
    const s=on(sun(svg,500,116,33),sunAt-.72,.76),l=light(500,116,152,sunAt-.54,.94,.44);
    const rays=G(svg);[[-1,shine],[1,also]].forEach(([f,t])=>{
      for(let j=0;j<3;j++){
        const x=500+f*(179+j*42);
        trace('M'+(500+f*(34+j*14))+' 165 L'+x+' '+(292-j*31),t-.76+j*.06,.79,rgba(GOLD,.6),3,rays);
      }
    });
    off(rays,rain-.46,.68);off(s,rain-.55,.84);off(l,rain-.46,.76);
    [0,1].forEach(j=>{
      const x=266+468*j,t=j?also:shine,r=rain+.67*j;
      const cloud=on(cloudG(svg,x,129,2.13),r-.66,.8);
      tl.to(cloud,{x:23,duration:3.4},r-.28);
      for(let k=0;k<17;k++){
        const drop=path(svg,'M0 0 l-5 17',rgba(sky,.72),2.3);
        const m=mover(drop,x-88+((k*61)%206),174),start=r-.1+.04*k;
        on(drop,start,.08,.86);
        tl.to(m.st,{x:m.st.x-57,y:392,duration:.68+.07*(k%4),ease:'none',repeat:5,onUpdate:m.draw},start);
      }
      const p=kid(x,j?201:210,j?-1:1,{face:j?'frown':'look',c:j?sky:PAPER});
      if(j)pose(p,tl,'cross',{head:13});else pose(p,tl,'bow',{lean:6});
      p.to(tl,.41+.49*j,.83,{head:j?1:-14,lean:0});
      p.to(tl,t-.39,.62,{head:-19,a1:81,e1:49,a2:26,e2:32});p.face(tl,t-.13,'smile');
      p.to(tl,r-.33,.74,{a1:33,e1:61,head:-3,lean:3});p.face(tl,r+.21,'look');
      p.to(tl,r+.68,.61,{head:11,a1:57,e1:53,a2:43,e2:57});p.face(tl,r+.86,'happy');
      p.pose(tl,r+1.48,'open',.66,{a1:109,a2:-104,head:-17});p.hop(tl,r+2.08,16);
      p.to(tl,r+2.72,.75,{head:-8,a1:67,e1:17,a2:-56,e2:-18});
    });
    [388,618].forEach((x,j)=>{
      const spr=on(sprout(svg,x,y,69,{c:leaf}),rain+.55+j*.46,.57);
      tl.fromTo(spr,{scale:.08,svgOrigin:x+' 420'},{scale:1,svgOrigin:x+' 420',duration:2.1,ease:'sine.inOut',immediateRender:false},rain+.53+j*.52);
    });
  },'马太福音 5:45');

  // 第四句。先在襁褓里轻动，切到小手特写。大人的食指伸进手心以后，小手四指依次合拢。
  function infant(tl,svg,x,h,r){
    const b=baby(svg,{x,y:h,r,rot:12,face:'sleep',w:5.4});
    path(svg,'M224 292 Q498 360 777 292 Q505 497 224 292 Z',wood,4,rgba(wood,.19));
    path(svg,'M252 330 Q495 496 750 330',wood,5);
    return b;
  }
  shot(63,'cradle',({tl,svg,T})=>{
    const b=infant(tl,svg,414,240,69);
    b.flail(tl,.23,1.83,.49,1.8);
    b.to(tl,.16,1.96,{rot:15,head:-9,y:233});b.face(tl,T(63,'婴儿')-.54,'look');
  });
  shot(64,'hands',({tl,svg,T,on,spark})=>{
    const grip=T(64,'紧紧'),holdAt=T(64,'握住');
    const g=G(svg);path(g,'M157 304 L324 258 Q352 193 421 191 Q455 182 502 236 C548 288 479 347 385 331 L195 382',PAPER,5,'#2e2b2c');
    path(g,'M355 238 Q398 178 449 164 Q486 156 478 180 L451 209 L441 251',PAPER,4,'#2e2b2c');
    const finger=G(svg);
    path(finger,'M867 205 L761 173 Q669 130 582 182 L432 232 C394 245 409 288 460 280 L624 250 Q615 277 651 289 Q643 315 684 325 Q698 358 791 336 L869 346',wood,4.6,'#342925');
    path(finger,'M685 226 Q655 244 624 250 M651 289 L712 285 M684 325 L745 318 M442 242 Q423 250 437 268 L473 262 Q486 245 475 235 Z M526 222 l6 24',wood,3.1);
    const m=mover(finger,177,-85,-1);m.to(tl,.28,1.28,{x:0,y:0,r:0});
    [0,1,2,3].forEach(j=>{
      const g1=G(svg,427+j*26,314-j*3,-4+4*j),f=G(g1);
      path(f,'M-14 -5 L-14 -65 Q-14 -86 2 -85 Q17 -84 14 -66 L14 0',PAPER,3.6,'#2e2b2c');
      path(f,'M-10 -42 L9 -42',wood,2);
      const mm=mover(f,0,0,57+4*j,.92-.044*j);
      mm.to(tl,grip-.23+.09*j,.47,{r:-9-4*j,sc:1.1-.068*j,y:-6});mm.to(tl,holdAt+.27+.08*j,.3,{r:-3-3*j,y:-2});
    });
    spark(470,206,holdAt+.17,27);
  });
  shot([64,'他还不会'],'cradle',({tl,svg,T,on,off})=>{
    const b=infant(tl,svg,414,240,69),hear=T(64,'听见'),voice=T(64,'声音'),turn=T(64,'头转');
    b.face(tl,.08,'yawn');b.flail(tl,.16,1.29,.42,1.51);
    b.to(tl,.09,1.13,{head:11,rot:13});b.face(tl,hear-.21,'look');
    for(let j=0;j<3;j++){
      const t=hear-.07+j*.27,a=on(path(svg,'M145 159 q40 41 0 82',GOLD,4),t,.2);
      tl.to(a,{x:165,duration:1.08,ease:'sine.inOut'},t);off(a,t+.61,.45);
    }
    b.to(tl,voice-.32,.58,{a1:-78,a2:-19,head:3});
    b.to(tl,turn-.66,.92,{rot:17,head:-27,x:399,y:224,a1:-92,a2:-43},'sine.inOut');
    b.face(tl,turn-.23,'smile');b.flail(tl,turn+.08,1.02,.38,2);
  });
  // 这一段以名字、熄下的灯、渐静的声波、井台和手语特写讲述。
  shot(65,'letter',({tl,T,svg,on,off,trace,light,note})=>{
    const name=T(65,'海伦'),ill=T(66,'生了'),dark=T(66,'看不见'),quiet=T(66,'听不见');
    const title=note(500,218,'海伦·凯勒',name-.65,GOLD,53),label=note(500,292,'Helen Keller',.31,PAPER,31);
    const line=trace('M349 244 Q499 239 650 244',name-.26,1.03);
    const glow=light(503,128,219,.02,1.84,.32);
    [title,label,line,glow].forEach(g=>off(g,ill-1.09,.91));
    const lamp=on(G(svg,346,253),ill-.89,.78);
    path(lamp,'M-63 -24 H66 Q57 23 14 29 V61 Q20 71 49 73 V83 H-49 V73 Q-22 71 -14 61 V29 Q-57 22 -63 -24 Z M63 -21 Q123 -43 99 -3 Q73 17 45 11 M-13 28 H13',wood,4,rgba(wood,.18));
    const flame=on(path(lamp,'M0 -28 Q-43 -40 -4 -104 Q-5 -86 13 -70 Q37 -42 0 -28 Z',GOLD,3.7,'#aa7430'),ill-.83,.7);
    const gl=light(346,185,126,ill-.92,.78,.5);
    tl.to(flame,{rotation:-8,svgOrigin:'0 -28',duration:.22,repeat:7,yoyo:true},ill-.36);
    off(gl,dark-.48,.74);off(flame,dark-.49,.79);
    const wave=on(G(svg,664,246),ill-.61,.71);
    for(let j=0;j<11;j++){
      const x=j*17-85,h=7+68*Math.sin(j*.62)**2;
      const line=path(wave,'M'+x+' '+(-h)+' v'+h*2,sky,5.3);
      tl.to(line,{scaleY:.39,svgOrigin:x+' 0',duration:.25+.012*j,repeat:6,yoyo:true,ease:'sine.inOut'},ill-.32+.056*j);
      tl.to(line,{scaleY:.02,svgOrigin:x+' 0',duration:.71},quiet-.63+j*.02);
    }
    off(wave,quiet-.23,.73);
  });
  // 水泵的出水与压柄同拍，水流在掌心分岔，另一侧用掌心上方的小字标示触觉拼写。
  function pump(g) {
    path(g,'M-51 0 H51 L43 -15 H26 V-225 H32 V-246 H-32 V-225 H-26 V-15 H-43 Z M-27 -202 H26 M-27 -36 H26',wood,4.2,'#332925');
    path(g,'M24 -201 H112 Q133 -201 133 -180 V-155 H114 V-167 Q113 -180 97 -180 H24',wood,4.2,'#332925');
    const lever=G(g,0,-243),handle=G(lever);
    path(handle,'M0 0 L-62 -10 Q-115 -22 -158 46 L-145 54 Q-100 0 -64 9 L0 11',GOLD,3.6,'#55442f');
    dot(lever,0,5,8,GOLD);return handle;
  }
  function palm(g,x,h,s=1){
    const a=G(g,x,h,0,s);
    path(a,'M155 0 L75 -3 Q25 -31 -21 -26 L-85 -45 Q-109 -49 -101 -29 L-56 -5 L-122 -19 Q-143 -21 -132 -4 L-118 6 Q-126 20 -96 29 Q-97 47 -63 50 Q-9 72 73 42 L155 49',PAPER,3.5,'#2b2a2c');
    path(a,'M-118 6 L-51 16 M-96 29 L-42 35 M-56 -5 L-16 1 Q-9 15 17 27 M-19 -6 Q17 -14 31 10',PAPER,2.4);
    return a;
  }
  shot(67,'pitcher',({tl,svg,T,end,floor,on,off,note,spark,light})=>{
    floor(73,548);
    const well=T(67,'井边'),water=T(67,'井水'),flow=T(67,'流过'),other=T(67,'另一只'),spell=T(67,'一个字母'),name=T(67,'水这个词');
    const scene=G(svg),handle=pump(G(scene,231,419)),m=mover(scene,142,0);
    const can=on(G(svg,521,419),.34,.62);
    path(can,'M-40 -82 L-31 -2 H31 L40 -82 Z M-39 -82 Q0 -159 39 -82 M-37 -66 H37 M-31 -16 H31',wood,3.6,'#211e1d');
    oval(can,0,-82,40,7,wood,2.7,ink);
    off(can,well-.2,.7);m.to(tl,well-.28,1.04,{x:0});
    tl.to(handle,{rotation:-22,svgOrigin:'0 0',duration:.74,repeat:13,yoyo:true,ease:'sine.inOut'},well+.07);
    const hand=palm(scene,379,345,.71),u=G(svg);
    on(hand,water-.91,.81);tl.fromTo(hand,{x:458,y:368},{x:379,y:345,duration:.93,ease:'sine.inOut',immediateRender:false},water-.98);
    const stream=on(path(u,'M350 265 Q346 294 350 331 M361 265 Q359 301 364 333',sky,4.3),water-.56,.42);
    tl.fromTo(stream,{scaleY:.04,svgOrigin:'355 265'},{scaleY:1,svgOrigin:'355 265',duration:.52,ease:'sine.in',immediateRender:false},water-.42);
    [0,1,2,3,4,5,6,7].forEach(j=>{
      const drop=dot(u,0,0,2.7,sky),d=mover(drop,355,333);
      on(drop,flow-.33+j*.08,.22);
      tl.to(d.st,{x:355+(j%2?1:-1)*(16+7*j),y:318+(j%4)*3,ease:'sine.out',duration:.31,onUpdate:d.draw,repeat:26,yoyo:true},flow-.33+j*.08);
    });
    const drips=on(path(u,'M346 338 Q320 341 311 332 Q283 323 281 350 L277 402 M290 351 L288 378',sky,3.4),flow-.21,.47);
    tl.to(drips,{opacity:.46,duration:.33,repeat:23,yoyo:true,ease:'sine.inOut'},flow+.3);
    const h=on(G(svg),other-.71,.68);palm(h,755,303,1.04);
    // 教师的手先俯下，逐个字母拼写。字母只作观众的提示。
    const writer=on(G(h),other-.21,.45);
    path(writer,'M-59 -90 L-47 -59 Q-47 -49 -34 -42 L-4 -4 Q11 7 10 -14 L-4 -45 L15 -50 Q29 -51 20 -68 L11 -94 L-15 -118',wood,3.6,'#382c24');
    path(writer,'M-4 -45 L-12 -62 M8 -48 L3 -66 M18 -53 L14 -70',wood,2.6);
    const pen=mover(writer,715,239,4);
    pen.to(tl,other+.13,.64,{x:717,y:292,r:-6});
    const step=(name-spell+.32)/5;
    'WATER'.split('').forEach((ch,j)=>{
      const t=spell-.39+j*step;
      pen.to(tl,t,step*.43,{x:717+9*j,y:309,r:3-j});
      pen.to(tl,t+.44*step,step*.52,{x:722+9*j,y:286,r:-4+j});
      note(651+46*j,142,ch,t+.06,GOLD,39);
    });
    off(writer,name-.22,.69);note(744,242,'水',name-.12,sky,52);
    spark(355,325,name,32,sky);light(744,207,107,name,.69,.16);
  });
  function droplet(par,x,h,s=1){
    const g=G(par,x,h,0,s);
    path(g,'M0 -64 C-8 -27 -54 -9 -35 25 C-20 54 20 54 35 25 C54 -9 8 -27 0 -64 Z',sky,3.5,'#2d485e');
    path(g,'M-25 8 Q-28 25 -11 30',PAPER,3);return g;
  }
  shot(68,'sunrise',({tl,T,svg,on,off,light,trace,spark,note})=>{
    const see=T(68,'明白'),all=T(68,'每一样'),awake=T(69,'醒过来');
    const drop=droplet(svg,500,219);
    const word=note(500,330,'水',see-.49,sky,41);
    const join=trace('M484 277 H517',see-.61,.61,sky);
    tl.to(drop,{y:206,repeat:3,yoyo:true,duration:.58,ease:'sine.inOut'},.15);
    spark(500,224,see-.24,58,sky);
    const tree=treeG(svg,246,266,135);
    hide(tree.shoots);on(tree.g,all-.72,.79);const a=on(apple(svg,751,221,2.11),all-.12,.64);
    const words=[note(245,330,'树',all+.03,leaf,38),note(751,330,'苹果',all+.51,red,38)];
    const heart=on(heartG(svg,500,241,57,{c:GOLD,fill:'#73462b'}),T(69,'那一天')-.74,.76);
    [tree.g,a,drop,word,join,...words].forEach((g,j)=>off(g,T(69)+.04*j,.83));
    const rays=light(500,242,262,awake-1.45,2.06,.47);
    tl.fromTo(heart,{scale:.52,svgOrigin:'500 241'},{scale:1.14,svgOrigin:'500 241',duration:1.43,ease:'sine.inOut',immediateRender:false},awake-1.81);
    tl.to(heart,{scale:1,svgOrigin:'500 241',duration:.45,repeat:2,yoyo:true,ease:'sine.inOut'},awake-.38);
  });
  shot(70,'cradle',({tl,T,svg,man,floor,light})=>{
    floor(205,795);
    const a=man(440,347,1,{dress:true,veil:true,face:'smile'}),b=baby(a.root,{r:25,face:'look'});
    pose(a,tl,'cradle');a.hold(b,'e1',0,-22,0,1);
    const joy=T(70,'惊奇'),wonder=T(70,'赞叹');
    a.to(tl,.22,.99,{head:18,lean:4,a1:20,e1:82,a2:27,e2:69});
    b.flail(tl,.23,1.5,.52,1.54);
    a.to(tl,1.28,.89,{head:10,lean:-4,a1:27,e1:88,a2:39,e2:70});
    b.face(tl,joy-.63,'smile');b.to(tl,joy-.54,.47,{head:-16});
    a.face(tl,joy-.41,'wow');b.flail(tl,joy-.41,1.67,.56,1.92);
    a.face(tl,joy+.36,'happy');a.to(tl,joy+.39,.91,{head:-12,lean:-2,a1:14,e1:92,a2:36,e2:59});
    light(635,119,162,wonder-1.16,1.41,.43);a.face(tl,wonder-.48,'content');
    a.to(tl,wonder-.19,.69,{head:12,lean:2,a1:19,e1:76,a2:32,e2:55});
  });
  shot(71,'prayer',({tl,svg,T,man,floor,on,note,light,trace})=>{
    floor(163,842);
    const p=man(312,322,1,{beard:true,face:'look'});pose(p,tl,'pray',{head:12});
    const praise=T(71,'称谢'),make=T(71,'受造'),awe=T(71,'奇妙'),act=T(71,'作为'),know=T(71,'心深');
    const halo=light(746,98,164,praise-.76,1.31,.35);tl.to(halo,{opacity:.56,duration:1},make-.42);
    p.pose(tl,praise-.82,'kneelUp',1.18,{head:-17,a1:119,a2:105});p.face(tl,praise,'smile');
    p.to(tl,make-.41,.82,{a1:55,e1:72,a2:45,e2:78,head:-4});
    note(651,217,'因我受造',make-.58,PAPER,39);
    note(651,292,'奇妙可畏',awe-.29,GOLD,50);
    trace('M532 317 Q641 311 766 317',awe+.18,.92);
    p.to(tl,awe-.24,.75,{head:-26,a1:111,e1:14,a2:96,e2:12,lean:1});
    p.to(tl,act-.12,.84,{head:-10,lean:6,a1:82,e1:23,a2:47,e2:43});
    handHeart(p,tl,know-.7,.65,{lean:9,head:11,a2:22,e2:101});
    p.face(tl,know-.32,'content');p.nod(tl,know+.1,1,12,.43);
  },'诗篇 139:14');

  // 第五句。三层意思沿用同一处文字，分别落到领受、创造与“我”。
  shot(73,'sunbeams',ctx=>{
    const {tl,T,svg,man,floor,note,light,trace}=ctx;
    floor(149,847);
    const p=man(356,303,1,{face:'look'});
    p.to(tl,.12,.71,{head:-13,a1:86,e1:16,a2:31,e2:43});
    const start=T(74),give=T(74,'神给'),self=T(74,'不是');
    light(479,81,163,start-.59,1.07,.44);
    note(694,228,'一',start-.26,wood,33);
    trace('M644 244 H744',start+.1,.47,wood,2);
    note(695,305,'神所赐的',give-1.06,GOLD,43);
    receive(ctx,p,give-1.63,1.97,1.19);
    p.to(tl,self+.18,.76,{head:11,a1:8,e1:108,a2:16,e2:100,lean:3});p.face(tl,self+.45,'content');
    p.to(tl,self+1.11,.86,{head:-12,lean:-1,a1:18,e1:99,a2:24,e2:98});
  });
  shot(75,'birth',({tl,svg,T,man,floor,on,off,note,trace,light})=>{
    floor(119,893);
    const p=man(328,325,1,{face:'look'});pose(p,tl,'think');
    const born=T(75,'生出来'),beat=T(76,'心脏'),many=T(76,'十万'),ask=T(76,'问过');
    const b=baby(svg,{r:43,x:627,y:251,rot:13,face:'sleep',op:0});
    b.show(tl,born-1.63,.72);b.flail(tl,born-1.19,1.87,.47,1.57);b.face(tl,born-.39,'look');
    p.to(tl,born-.84,.84,{head:4,lean:8,a1:78,e1:8,a2:21,e2:42});p.face(tl,born-.37,'smile');
    b.fade(tl,beat-.63,0,.71);handHeart(p,tl,beat-.74,.72,{head:16,lean:1});
    const h=on(heartG(chest(p,tl),0,0,23,{c:red,fill:'#873329'}),beat-.43,.45);
    pulse(tl,h,beat-.1,ask+1.4);p.face(tl,beat+.22,'content');
    trace('M484 266 H535 L546 254 L557 273 L567 264 L578 211 L595 295 L608 266 H634 L646 256 L657 274 L667 264 L678 211 L695 295 L708 266 H799',beat+.04,2.04,red,3.2);
    note(643,171,'每天约十万次',many-.36,GOLD,37);
    p.to(tl,many-.37,.76,{head:2,a1:32,e1:86,a2:-4,e2:33});p.face(tl,many-.3,'look');
    p.pose(tl,ask-.41,'shrug',.65,{a1:42,a2:-34,e2:-64,head:-6});
    p.face(tl,ask+.03,'smile');p.nod(tl,ask+.33,1,7,.32);
  });
  shot(77,'bible',ctx=>{
    const {tl,T,svg,man,floor,note,trace,off,light}=ctx;
    floor(140,891);
    const read=man(286,312,1,{beard:true,face:'look'});pose(read,tl,READ);hold(read,bookH(read.root,1.08),2);
    const p=man(691,287,-1,{face:'look',op:0});
    const who=T(77,'与人'),receiveAt=T(78,'领受'),why=T(79,'为何'),brag=T(79,'自夸'),last=T(79,'仿佛');
    read.nod(tl,.37,1,10,.41);
    read.to(tl,who-1.01,.93,{head:3,a1:82,e1:17});read.talk(tl,who-.57,1.8,'talk','smile');
    p.show(tl,who-1.06,.78);p.to(tl,who-.34,.73,{a1:22,e1:94,head:-4});
    read.to(tl,who+.51,.8,{a1:103,e1:18,head:-11});light(517,83,162,who+.24,1.53,.49);
    const gift=receive(ctx,p,receiveAt-1.38,1.56,1.13);
    read.to(tl,receiveAt-.55,.88,{a1:39,e1:69,head:14});
    read.to(tl,why-.56,.64,{a1:66,e1:32,head:2});read.talk(tl,why-.24,1.07,'talk','look');
    p.to(tl,brag-.69,.48,{lean:-8,head:-22,a1:24,e1:84,a2:-22,e2:15});
    p.face(tl,brag-.34,'grin');p.to(tl,brag+.06,.44,{lean:0,head:6,a1:19,e1:83,a2:22,e2:85});
    p.face(tl,brag+.24,'look');p.to(tl,last,.82,{lean:15,head:9,a1:12,e1:81,a2:20,e2:76});p.face(tl,last+.45,'content');
    read.to(tl,last+.17,.91,{a1:32,e1:89,head:17});
  },'哥林多前书 4:7');
  shot(80,'sierra',ctx=>{
    const {tl,T,svg,kid,floor,light,note,trace,on}=ctx;
    floor(97,902);
    const p=kid(490,229,1,{face:'smile'});
    const good=T(80,'好的'),make=T(81,'所造'),very=T(81,'甚好');
    p.walk(tl,.18,586,1.21);p.to(tl,good-.51,.57,{head:-16,lean:-3,a1:63,e1:47});
    note(270,192,'二',.17,wood,33);trace('M220 208 H320',.52,.49,wood,2);
    note(271,270,'一切都好',good-.63,GOLD,43);
    const rays=light(650,133,175,T(81)-.46,1.82,.41);
    fruitTree(ctx,779,420,262,good-.21,2.61);
    for(let j=0;j<5;j++)on(wheatG(svg,386+j*26,y,68+14*(j%3)),make-.95+j*.17,.59);
    p.pose(tl,T(81)+.17,'point',.66,{head:0,a1:88,e1:9});p.nod(tl,T(81)+1.03,1,8,.33);
    p.pose(tl,make-.23,'open',.82);p.face(tl,make+.28,'happy');p.hop(tl,very-.18,23,1,.28);
    p.to(tl,very+.4,.46,{lean:5,head:12,a1:42,e1:78,a2:38,e2:83});
  },'创世记 1:31');
  shot(82,'portrait',({tl,T,svg,kid,floor,on,off,note,light,trace,spark})=>{
    floor(162,858);
    const p=kid(646,299,-1,{face:'look'}),me=T(82,'就是我'),hang=T(82,'挂在'),own=T(82,'它们');
    note(326,191,'三',.15,wood,33);trace('M276 207 H376',.57,.51,wood,2);
    note(322,275,'这一切就是我',me-.88,GOLD,41);
    p.pose(tl,.24,'point',.72);handHeart(p,tl,me-.46,.76,{head:12,lean:3});p.face(tl,me+.19,'smile');
    const pendant=chest(p,tl);path(pendant,'M-25 -27 Q-26 13 0 26 Q26 13 25 -27',GOLD,3.4);
    path(pendant,'M0 10 L18 27 L0 45 L-18 27 Z',GOLD,3.6,'#ab7750');
    on(pendant,hang-.64,.52);
    p.to(tl,hang-.67,.65,{a1:22,e1:31,a2:-38,e2:-7,head:20});
    p.face(tl,hang-.31,'look');p.nod(tl,hang+.15,1,6,.26);
    off(pendant,own-.67,.74);p.to(tl,own-.57,.59,{lean:-4,head:-4,a1:46,e1:24,a2:-62,e2:-11});
    light(646,282,161,own-.36,.86,.34);
    handHeart(p,tl,own+.06,.73,{head:6,lean:3,a2:12,e2:116});p.face(tl,own+.41,'content');
  });
  shot(83,'butterfly',({tl,T,svg,kid,floor,on,off,light,spark,note,end})=>{
    floor(120,886);
    const p=kid(495,261,1,{face:'look'}),life=T(83,'生命'),sense=T(83,'感觉'),think=T(83,'记忆'),gift=T(83,'礼物');
    p.to(tl,.06,.62,{a1:47,e1:15,a2:-48,e2:-15,head:8});
    handHeart(p,tl,life-.64,.61,{lean:2,head:9});
    const h=on(heartG(chest(p,tl),0,0,16,{c:red,fill:'#8f3b30'}),life-.24,.41);pulse(tl,h,life-.1,end);
    const [x,b]=reach(p,tl,sense-.72,.69,555,233,{head:-12,lean:6,a2:7,e2:82});
    const fly=on(flyG(svg,0,0,.8),life-.37,.43),m=mover(fly,798,161);
    fly.flap(tl,life-.23,end-life);
    m.to(tl,life-.23,.63,{x:639,y:174,r:21});m.to(tl,life+.41,.47,{x,y:b-9,r:0});
    p.face(tl,sense,'happy');m.to(tl,sense+.19,1.43,{x:824,y:102,r:-24});
    off(fly,think+.05,.67);p.pose(tl,think-.51,'think',.53);
    const thought=bubble(svg,670,122,167,91,557,195,{kind:'think',c:sky});
    apple(thought,670,125,1.27);POP(tl,thought,think-.37,.37);
    p.nod(tl,think+.11,1,6,.21);off(thought,gift-.86,.54);
    light(496,278,183,gift-.91,.94,.34);
    p.pose(tl,gift-.71,'open',.65,{a1:116,a2:-118});p.face(tl,gift-.39,'laugh');p.hop(tl,gift-.19,18);
  });
  shot(84,'study',({tl,T,svg,man,kid,floor,note,trace,on,off,light})=>{
    floor(85,915);
    const a=man(208,306,1,{beard:true,face:'look'}),c=kid(717,253,-1,{face:'worry'});
    pose(a,tl,READ);hold(a,bookH(a.root,1.08),2);
    const last=T(84,'上一章'),sin=T(84,'罪'),now=T(84,'这一章'),good=T(84,'都是'),both=T(85);
    a.to(tl,last-.43,.75,{head:3,a1:76,e1:31});
    note(463,179,'上一章',last-.28,wood,27);note(464,226,'孩子的罪',sin-.77,PAPER,34);
    c.to(tl,last-.04,.64,{head:12,lean:7,a1:11,e1:61});
    cover(c,tl,sin-.72);c.face(tl,sin-.47,'sad');a.face(tl,sin-.23,'sad');
    a.to(tl,now-.24,.67,{head:19,a1:33,e1:80});trace('M376 257 H552',now-.27,.65,wood,2.3);
    note(463,315,'这一章',now+.23,wood,27);note(463,365,'受造的美善',good-1.1,GOLD,34);
    light(759,121,151,now+.31,1.61,.42);
    c.pose(tl,now+.47,'stand',.81,{head:9});c.face(tl,now+.55,'look');
    a.to(tl,now+.82,.84,{head:3,a1:43,e1:34});a.face(tl,now+1.01,'smile');
    c.pose(tl,good-.75,'open',.79,{head:-13});c.face(tl,good-.45,'smile');
    a.nod(tl,good+.07,1,10,.32);handHeart(c,tl,both-.26,.74,{a2:18,e2:88,head:12});c.face(tl,both+.31,'content');
    a.to(tl,both+.21,.82,{head:12,a1:44,e1:65});
  });

  // 同一枝嫩苗被风吹弯，不凭空再生一株。始终守住根部。
  shot(86,'avenue',({tl,T,svg,kid,floor,on,off,note,light,trace})=>{
    floor(153,866);
    const p=kid(327,280,1,{face:'smile'}),plant=show(sprout(svg,645,420,185,{c:leaf}));
    const good=T(86,'好的'),sin=T(86,'罪'),bend=T(86,'用歪'),again=T(87,'而是'),twist=T(87,'扭曲');
    const rays=light(650,201,137,.04,.89,.35);
    tl.fromTo(plant,{scale:.26,svgOrigin:'645 420'},{scale:1,svgOrigin:'645 420',duration:1.84,ease:'sine.inOut'},0);
    p.to(tl,.13,1.21,{head:4,a1:67,e1:32,lean:5});p.nod(tl,good,1,8,.32);
    note(798,220,'受造',good-.83,leaf,35);
    off(rays,sin-.07,.89);p.face(tl,sin,'look');p.walk(tl,sin+.06,427,1.11);
    p.pose(tl,sin+.41,'stand',.59,{head:8});
    const origin='645 420';
    tl.to(plant,{rotation:-33,svgOrigin:origin,duration:1,ease:'sine.inOut'},bend-.72);
    reach(p,tl,bend-.61,.86,509,260,{head:3,lean:12,a2:-33,e2:14});
    p.face(tl,bend-.5,'worry');p.to(tl,bend+.31,.61,{head:13,a1:19,e1:61,a2:-14,e2:29});
    p.pose(tl,T(87)+.19,'think',.81,{head:10});
    p.to(tl,again-.28,.7,{a1:43,e1:37,head:5});
    tl.to(plant,{rotation:-7,svgOrigin:origin,duration:1.12,ease:'sine.inOut'},again-1.19);
    trace('M798 246 V292 m-10 -10 l10 10 10 -10',again-.25,.79,wood,2.6);
    note(798,346,'被扭曲',twist-.81,red,35);
    tl.to(plant,{rotation:-41,svgOrigin:origin,duration:.98,ease:'sine.inOut'},twist-.77);
    p.face(tl,twist-.23,'sad');p.to(tl,twist-.34,.66,{head:18,lean:6,a1:18,e1:14});
  });
  // 沿用原片的里拉琴轮廓。琴框保持不动，七根弦分别松下去，扫过时依次响应。
  shot(88,'study',({tl,svg,T,kid,man,floor,note,on,off,light,spark})=>{
    floor(133,882);
    const p=man(389,332,1,{face:'smile'}),c=kid(732,219,-1,{face:'look'});
    const loose=T(88,'弦乱了'),pluck=T(88,'弹出来'),loud=T(88,'很难听'),but=T(88,'可是'),good=T(88,'好琴',1);
    const lyre=G(svg,514,323,0,.71);
    svg.appendChild(p.outer);
    path(lyre,'M-53 0 C-101 -67 -89 -166 -61 -214 L-37 -203 Q-82 -85 -36 -24 H36 Q82 -85 37 -203 L61 -214 C89 -166 101 -67 53 0 Z M-60 -194 H60 V-180 H-60 Z',GOLD,4,'#6c492d');
    [-57,57].forEach(x=>oval(lyre,x,-211,12,12,GOLD,3,'#4c3928'));
    path(lyre,'M-62 -11 Q0 5 62 -11 L49 18 Q0 35 -49 18 Z',wood,3.2,'#593929');
    const chords=[];
    for(let j=0;j<7;j++){
      const x=j*12-36,curve=(j%2?1:-1)*(10+j*3);
      const d=b=>'M'+x+' -181 Q'+(x+b)+' -112 '+x+' -24';
      const s=path(lyre,d(0),PAPER,2);chords.push(s);
      tl.to(s,{attr:{d:d(curve)},duration:.69,ease:'sine.inOut'},loose-.31+j*.08);
      tl.to(s,{attr:{d:d(curve*-1.31)},duration:.081,repeat:7,yoyo:true,ease:'sine.inOut'},pluck-.13+.09*j);
      tl.to(s,{attr:{d:d(0)},duration:.85,ease:'sine.inOut'},but-.08+j*.09);
    }
    pose(p,tl,'stand',{head:6,a1:28,e1:49});
    reach(p,tl,.11,.89,463,255,{head:6,lean:6},2);
    reach(p,tl,.29,.81,479,222,{head:-3,lean:6});
    c.to(tl,.19,.67,{head:-8,a1:35,e1:55});c.nod(tl,.88,1,7,.29);
    p.face(tl,loose+.14,'look');p.to(tl,loose-.03,.63,{head:12,a1:37,e1:45});
    reach(p,tl,pluck-.79,.53,487,232,{head:2,lean:8});
    reach(p,tl,pluck-.26,.79,539,241,{x:443,lean:8,head:-5,ft1:14,ft2:-44});
    reach(p,tl,pluck-.26,.79,461,256,{},2);
    [0,1,2].forEach(j=>{
      const n=on(path(svg,'M614 218 l11 -13 12 10 12 -13 11 8',red,3.1),pluck+.13+j*.22,.22);
      tl.to(n,{x:51+12*j,y:-58+34*j,duration:.7},pluck+.1+j*.22);off(n,pluck+.54+j*.23);
    });
    c.face(tl,loud-.39,'wow');c.to(tl,loud-.62,.29,{lean:-12,head:4,hy:6});
    const body={lean:-5,head:4},[x,h]=c.headAt({...c.cur,...body});
    reach(c,tl,loud-.28,.36,x-29,h+10,body,1);reach(c,tl,loud-.26,.34,x+30,h+10,{},2,-1);
    c.face(tl,loud-.1,'worry');c.shakeBody(tl,loud,.81,.68,3.7);
    p.face(tl,loud-.2,'worry');p.to(tl,loud-.24,.74,{a1:9,e1:57,lean:0,x:389,head:12,ft1:13,ft2:-12});
    reach(p,tl,loud-.24,.74,461,251,{},2);
    c.pose(tl,but+.02,'stand',.73,{head:8});c.face(tl,but+.21,'look');
    p.to(tl,but,.67,{head:3,a1:51,e1:32});p.face(tl,but+.39,'smile');
    light(547,213,126,but+.42,.99,.3);spark(575,152,good-.24,27);
    c.face(tl,good-.49,'happy');c.nod(tl,good-.43,1,10,.36);
  });
  shot(89,'sunbeams',ctx=>{
    const {tl,svg,T,floor,man,kid,note,trace,light,off,on}=ctx;
    floor(102,906);
    const reader=man(244,307,1,{beard:true,face:'look'});pose(reader,tl,READ);hold(reader,bookH(reader.root,1.12),2);
    reader.nod(tl,.16,1,8,.39);
    const beautiful=T(89,'美善'),full=T(89,'全备'),heaven=T(89,'从上头'),source=T(89,'众光'),descend=T(89,'降下来'),always=T(89,'没有改变'),shadow=T(89,'转动');
    const gift=note(653,212,'各样美善的恩赐',beautiful-.75,GOLD,38);
    const perfect=note(653,285,'各样全备的赏赐',full-.65,PAPER,38);
    reader.to(tl,beautiful-.61,.94,{head:1,a1:86,e1:15});reader.talk(tl,beautiful-.29,1.19,'talk','smile');
    reader.to(tl,full-.56,.89,{head:10,a1:51,e1:26});reader.talk(tl,full-.37,1.33,'talk','look');
    [gift,perfect].forEach(g=>off(g,heaven-.63,.83));
    const lightBeam=light(477,91,209,heaven-.92,2.1,.56);
    reader.to(tl,heaven-.43,1.03,{a1:116,e1:12,lean:-4,head:-13});
    const p=kid(789,235,-1,{op:0,face:'look'});
    p.show(tl,heaven-.18,.75);p.walk(tl,heaven-.2,680,1.22);p.to(tl,heaven+.55,.57,{head:-14});
    const box=receive(ctx,p,source-.28,descend-source+1.02,1.15);
    reader.to(tl,source+.27,1.51,{head:13,a1:69,e1:11,lean:5});reader.face(tl,descend+.33,'smile');
    reader.to(tl,always-.53,.93,{head:4,a1:93,e1:17,lean:0});
    const line=trace('M375 288 Q475 283 570 288',always-.49,1.06,GOLD,2.6);
    note(471,259,'没有改变',always-.73,GOLD,36);
    p.to(tl,always-.01,.72,{head:-11,a1:22,e1:83,a2:23,e2:84});
    reader.nod(tl,always+.19,1,8,.36);reader.to(tl,shadow-.51,.92,{head:17,a1:33,e1:89});
    p.to(tl,shadow-.33,.78,{head:16,lean:6,a1:9,e1:89,a2:16,e2:85});p.face(tl,shadow,'content');
    p.to(tl,shadow+.86,.91,{lean:0,head:-6,a1:20,e1:78,a2:28,e2:71});p.face(tl,shadow+1.06,'smile');
  },'雅各书 1:17');
})();
