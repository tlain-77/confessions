// 第二十八讲。连续语义段各共享一条人物时间轴。画作仍在另一路按原句的时长移动。
// 所有句号都是 s33 的零基序号；T 取本人录音中对应词的起点。
// 与前稿共用 FIG 的线条、表情、步态与持物方式。光表示神的同在。
(() => {
  const {mk,text,GOLD,PAPER,CORAL} = AH;
  const {person,baby,ground,glow,sparkle,bubble,POP,rgba} = FIG;
  const {heartG,sprout,crown,mover} = FIG13H;
  const {ballG,heartGold} = FIG16H;
  const {bookH,READ} = FIG20H;
  const {rockG} = FIG21H;
  const {treeG,flyG} = FIG22H;
  const Y=420, wood='#c6a483', red='#e9907e', sky='#afd4ee', leaf='#b0d39e', ink='#191a21', light='#f4e7ca';
  const group=(parent,x=0,y=0,r=0,k=1)=>mk('g',{transform:'translate('+x+' '+y+') rotate('+r+') scale('+k+')'},parent);
  const path=(g,d,c=PAPER,w=3,fill='none')=>mk('path',{d,stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',fill},g);
  const oval=(g,cx,cy,rx,ry,stroke,w=2,fill='none')=>mk('ellipse',{cx,cy,rx,ry,stroke,'stroke-width':w,fill},g);
  const dot=(g,cx,cy,r,fill)=>mk('circle',{cx,cy,r,fill},g);
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>.5-.5*Math.cos(Math.PI*clamp(x));
  const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
  const wrist=(p,i=1,x=0,y=0)=>{const [a,b]=p.handAt(i,p.st);return [a+x,b+y]};
  const time=x=>Math.max(.001,x);

  function scene(first,last,story){
    window.continueScene(first,last,'',({tl,svg,T,end})=>{
      const back=group(svg),cast=[],followers=[];
      const move=(g,t,d,key,ease='sine.inOut')=>{
        tl.to(g,{...key,ease,duration:Math.max(.001,d)},time(t));return g;
      };
      const on=(g,t=0,d=.47,a=1)=>{gsap.set(g,{opacity:0});return move(g,t,d,{opacity:a})};
      const off=(g,t,d=.46)=>move(g,t,d,{opacity:0});
      const note=(x,y,s,t,c=GOLD,size=30,par=svg)=>on(text(par,x,y,s,{s:size,c,font:'LXGW WenKai',wt:400,ls:'.065em'}),t);
      const say=(x,y,w,tx,ty,s,t,c=PAPER,kind='say')=>{
        const g=bubble(svg,x,y,w,65,tx,ty,{t:s,c,s:27,kind});
        POP(tl,g,t,.35);return g;
      };
      const sun=(x,y,r,t,d=1.16,a=.49)=>on(glow(back,x,y,r,{a,rays:13,ray:.13}),t,d);
      const floor=(l=65,r=935)=>ground(back,l,r,Y,{a:.5});
      const spark=(x,y,t,r=30,c=GOLD)=>sparkle(tl,svg,x,y,t,{r,c});
      const follow=(g,fn)=>{
        followers.push(t=>{
          const [x,y,r=0,k=1]=fn(t);
          g.setAttribute('transform','translate('+x+' '+y+') rotate('+r+') scale('+k+')');
        });return g;
      };
      // 两段手臂按肩、肘、腕的实际长度反解。接近物体时渐入，松手后交还给原来的手势。
      const touch=(p,i,t0,t1,fn,d=.28)=>{
        p.contacts.push(t=>{
          if(t<=t0 || t>=t1)return;
          const s=p.st, w=ease(Math.min(t-t0,t1-t)/d);
          const g=p.geom(s),[sx,sy]=p.at(g.sh,s),[wx,wy]=fn(t),{el,wr}=g.arms[i-1];
          const len1=Math.hypot(el[0]-g.sh[0],el[1]-g.sh[1]),len2=Math.hypot(wr[0]-el[0],wr[1]-el[1]);
          const x=(wx-sx)/(s.sc*s.f),y=(wy-sy)/s.sc;
          const bend=Math.acos(Math.min(1,Math.max(-1,(x*x+y*y-len1*len1-len2*len2)/(2*len1*len2))));
          const shoulder=Math.atan2(x,y)-Math.atan2(len2*Math.sin(bend),len1+len2*Math.cos(bend));
          const walk=s.walk*s.aw,a='a'+i,e='e'+i;
          const delta=shoulder*180/Math.PI-(i===1?-1:1)*walk*24*Math.cos(s.ph)-s[a];
          s[a]+=w*(delta-360*Math.round(delta/360));
          s[e]+=w*(bend*180/Math.PI-walk*10-s[e]);
        });
      };
      const actor=(x,h,o={})=>{
        const {pose='stand',extra={},appear=0,...style}=o;
        const p=person(svg,{x,y:Y,h,...style});
        p.breathe(tl,0,end);
        p.contacts=[];cast.push(p);
        if(appear>0)p.show(tl,appear,.46);
        p.pose(tl,0,pose,.001,extra);
        p.p=(t,name,face,d=.56,add={})=>{
          const start=time(t);
          if(name){
            const key={...(typeof name==='string'?FIG.POSE[name](p):name),...add};
            if(key.head!=null && d>.39){
              p.to(tl,time(t-.08),d*.86,{head:key.head},'sine.inOut');
              delete key.head;
            }
            p.to(tl,start,d,key,'sine.inOut');
          }
          if(face)p.face(tl,start+.04,face,Math.min(.21,d*.47));
        };
        p.w=(t,x,d,opts={})=>p.walk(tl,time(t),x,d,{stride:Math.min(p.LEG*.67,Math.abs(x-p.cur.x)/Math.max(1,Math.round(d*1.8))),...opts});
        p.yes=(t,n=1,amp=8)=>p.nod(tl,t,n,amp,.23);
        p.say=(t,d,back='smile',voice='talk')=>p.talk(tl,t,d,voice,back);
        // 错开眨眼时刻，避免两个人像照镜子。
        const eyes=['neutral','smile','grin','sad','angry','frown','talk','talkf','worry']
          .flatMap(k=>[...p.faces[k].querySelectorAll('circle')]);
        for(let i=0,t=appear+1.56+x%85/52;t<end-.3;t+=3.1+(x+79*(++i))%138/92){
          const eye={v:1},blink=()=>eyes.forEach(el=>el.setAttribute('transform','translate(0 '+p.FC.ey*(1-eye.v)+') scale(1 '+eye.v+')'));
          move(eye,t,.071,{v:.1,yoyo:true,repeat:1,onUpdate:blink});
        }
        return p;
      };
      const child=(x,h,opts={})=>actor(x,h,{kind:'child',hair:true,...opts});
      const pulse=(p,t,r=16)=>{
        const pos=follow(group(svg),()=>p.chestAt(p.st));
        const heart=on(heartGold(pos,0,0,r),t,.34);
        move(heart,t+.37,.4,{scale:1.16,svgOrigin:'0 0',yoyo:true,repeat:Math.floor(Math.max(0,end-t-.37)/.4)});
        return pos;
      };
      story({tl,svg,back,T,end,move,on,off,note,say,sun,floor,spark,follow,touch,actor,child,pulse});
      tl.eventCallback('onUpdate',()=>{
        const t=tl.time(),restore=[];
        for(const p of cast){
          const s=p.st;
          if(!p.contacts.length && !s.fk)continue;
          const old={a1:s.a1,e1:s.e1,a2:s.a2,e2:s.e2,jump:s.jump};
          if(s.fk>0)s.jump+=Math.max(0,...p.geom(s).legs.flatMap(l=>[l.knee[1],l.ank[1],l.toe[1]]));
          for(const contact of p.contacts)contact(t);
          p.draw();restore.push(()=>Object.assign(s,old));
        }
        for(const f of followers)f(t);
        for(const f of restore)f();
      });
    });
  }

  function apple(par,x=0,b=0,s=1){
    const g=group(par,x,b,0,s);
    path(g,'M0 -11 C-22 -23 -25 3 -13 15 Q-8 21 0 17 Q10 22 15 14 C24 -1 18 -22 0 -11 Z',red,2.4,'#8f493b');
    path(g,'M0 -9 q2 -10 6 -13',wood,2.5);
    path(g,'M3 -16 Q8 -27 17 -23 Q16 -14 3 -16',leaf,1.8,'#55734d');return g;
  }
  function dog(ctx,x,b,t){
    const {svg,tl,on,end}=ctx,g=on(group(svg,x,b,0,1.53),t,.5),c='#efc58c';
    const tail=group(g,-34,-36);path(tail,'M0 0 Q-21 -3 -21 -26',c,4);
    const body=group(g);path(body,'M-34 -36 Q-4 -45 26 -36 M-30 -36 l-4 35 h6 M-15 -37 l2 35 h6 M13 -36 l-1 35 h6 M24 -36 l6 35 h6',c,3.8);
    const head=group(g,26,-37),h=group(head);
    path(h,'M-6 -3 Q-15 -26 7 -28 Q19 -28 20 -14 L30 -11 Q30 2 9 1 L4 4',c,3.1,ink);
    path(h,'M-5 -24 Q-17 -22 -13 -8 Q-10 -3 -5 -9 L0 -23',c,2.4,'#906344');
    dot(h,11,-16,2.35,PAPER);dot(h,29,-11,3,PAPER);
    tl.to(h,{rotation:-16,svgOrigin:'0 0',repeat:3,yoyo:true,duration:.46,ease:'sine.inOut'},t+.64);
    tl.to(tail.firstChild,{rotation:40,svgOrigin:'0 0',repeat:Math.max(2,Math.floor((end-t-.44)/.21)),yoyo:true,duration:.21,ease:'sine.inOut'},t+.33);
    return {g,h};
  }
  function swing(par) {
    const g=group(par);path(g,'M-45 28 L-25 -35 H24 L45 28 M-25 -35 L-7 28 M24 -35 L7 28',wood,3.6);
    const seat=group(g,0,-35);path(seat,'M-14 0 V45 H14 V0 M-18 46 H18',GOLD,3.1);return {g,seat};
  }
  function pump(g) {
    path(g,'M-51 0 H51 L43 -15 H26 V-225 H32 V-246 H-32 V-225 H-26 V-15 H-43 Z M-27 -202 H26 M-27 -36 H26',wood,4.2,'#332925');
    path(g,'M24 -201 H112 Q133 -201 133 -180 V-155 H114 V-167 Q113 -180 97 -180 H24',wood,4.2,'#332925');
    const lever=group(g,0,-243),handle=group(lever);
    path(handle,'M0 0 L-62 -10 Q-115 -22 -158 46 L-145 54 Q-100 0 -64 9 L0 11',GOLD,3.6,'#55442f');
    dot(lever,0,5,8,GOLD);return handle;
  }
  function palm(g,x,h,s=1){
    const a=group(g,x,h,0,s);
    path(a,'M155 0 L75 -3 Q25 -31 -21 -26 L-85 -45 Q-109 -49 -101 -29 L-56 -5 L-122 -19 Q-143 -21 -132 -4 L-118 6 Q-126 20 -96 29 Q-97 47 -63 50 Q-9 72 73 42 L155 49',PAPER,3.5,'#2b2a2c');
    path(a,'M-118 6 L-51 16 M-96 29 L-42 35 M-56 -5 L-16 1 Q-9 15 17 27 M-19 -6 Q17 -14 31 10',PAPER,2.4);
    return a;
  }
  function droplet(par,x,h,s=1){
    const g=group(par,x,h,0,s);
    path(g,'M0 -64 C-8 -27 -54 -9 -35 25 C-20 54 20 54 35 25 C54 -9 8 -27 0 -64 Z',sky,3.5,'#2d485e');
    path(g,'M-25 8 Q-28 25 -11 30',PAPER,3);return g;
  }
  function picture(parent){
    const sheet=mk('g',{},parent),art=mk('g',{},sheet);
    sheet.insertBefore(mk('rect',{x:-43,y:-31,width:86,height:62,rx:2,stroke:'#e3cf9d','stroke-width':1.7,fill:'#f4e6c5'}),art);
    const strokes=[
      ['M-37,19 Q-14,16 3,19 T37,19','#658354'],
      ['M-28,18 L-28,-3 L-9,-18 L11,-3 L12,18 L-28,18 M-32,0 L-9,-18 L16,1 M-15,17 L-15,4 L-5,4 L-5,17','#ba6044'],
      ['M-23,-1 h5 v5 h-5 v-5 M0,0 h5 v5 h-5 v-5','#54759b'],
      ['M18,-14 a7,7 0 1,0 14,0 a7,7 0 1,0 -14,0 M25,-24 v-2 M15,-14 h-4 M35,-14 h3 M25,-4 v4 M18,-6 l-3,3 M32,-22 l3,-3','#d89222']
    ].map(([d,c])=>path(art,d,c,2.5));
    return {sheet,strokes};
  }
  function crayon(par,c=CORAL){
    const g=mk('g',{},par);
    path(g,'M-14 -23 L-9 -26 L7 4 L7 11 L1 7 Z',c,1.5,'#9a493e');
    path(g,'M-9 -13 L-4 -16 M-3 0 L2 -3',light,2);return g;
  }


  // 第二句。蝴蝶从孩子的指尖飞到石头、草尖和小狗的鼻子旁，再回到孩子面前。
  scene(30,34,c=>{
    const {tl,T,svg,child,floor,on,off,note,spark,pulse,touch}=c;
    const a=T(31,'我存在'),b=T(31,'有生命'),f=T(32,'有感觉'),example=T(33);
    const rock=T(33,'石头'),grass=T(33,'一棵草'),pup=T(33,'一只小狗'),why=T(33,'明白'),all=T(34);
    floor(57,948);
    const p=child(757,271,{f:-1,face:'look'});
    p.w(.04,645,1.34);p.p(1.08,'think',null,.6,{head:5});
    touch(p,1,a-.52,b-.33,()=>p.chestAt(p.st),.4);
    p.p(a-.48,{head:14,lean:4,a1:11,e1:124},'smile',.6);p.yes(a+.39);
    const heart=pulse(p,b-.52,16);
    p.p(b-.45,'stand','happy',.69,{head:-6,a1:49,e1:36});
    p.p(f-.99,'point','look',.89,{head:-16,a1:102,e1:23,lean:4});
    const [x,y]=p.handAt();
    const fly=on(flyG(svg,0,0,.87),f-1.52,.49),m=mover(fly,326,124);
    fly.flap(tl,f-1.53,all-f+1.93);
    m.to(tl,f-1.48,.77,{x:443,y:225,r:19});
    m.to(tl,f-.71,.83,{x:x-1,y:y-12,r:0});
    p.yes(f+.21,1,6);p.face(tl,f+.12,'happy');spark(x,y-14,f+.22,19);
    m.to(tl,example-.21,.9,{x:370,y:131,r:-15});
    m.to(tl,example+.69,rock-example-.47,{x:166,y:324,r:-3});
    p.p(example,'stand','look',.56,{head:15});p.w(example+.29,824,1.74);
    p.turn(tl,example+2.04,-1,.36);
    on(rockG(svg,164,Y,149,78).g,rock-.48);
    note(164,254,'存在',rock+.27,PAPER);
    p.p(rock+.51,'point',null,.67,{head:10,lean:7,a1:71});
    p.p(T(33,'没有生命')-.4,'think','worry',.61);
    m.to(tl,grass-.99,.7,{x:259,y:194,r:26});
    m.to(tl,grass-.29,1.35,{x:344,y:282,r:2});
    const spr=on(sprout(svg,349,Y,115,{c:leaf}),grass-.18,.47);
    tl.fromTo(spr,{scale:.09,svgOrigin:'349 420'},{scale:1,svgOrigin:'349 420',duration:1.3,ease:'sine.inOut',immediateRender:false},grass-.18);
    note(349,222,'生命',T(33,'有生命',1)-.3,leaf);
    p.p(grass-.26,'reach','smile',.72,{a1:69,head:8});p.yes(grass+1.1);
    p.p(grass+1.86,'stand','look',.72,{head:11});
    const d=dog(c,551,Y,pup-.22);
    note(553,205,'感觉',pup+.34,sky);
    m.to(tl,pup-1.09,1.04,{x:455,y:235,r:-18});
    m.to(tl,pup-.05,.79,{x:617,y:326,r:8});
    m.to(tl,pup+.74,1.41,{x:760,y:94,r:29});
    off(fly,pup+1.72,.48);
    p.p(pup-.26,'squat','happy',.81,{head:6,lean:16});
    p.p(why-.75,'think','look',.7);
    const q=bubble(svg,565,92,173,69,558,246,{t:'1 + 1 ？',s:24,kind:'think',c:sky});
    POP(tl,q,why-.4);off(q,all-.43);
    tl.to(d.h,{rotation:12,duration:.76,svgOrigin:'0 0'},why+.04);
    p.p(all-.41,'stand','smile',.5);p.w(all+.06,747,.8);
    p.p(all+.7,'open','laugh',.58,{head:-8});p.hop(tl,all+1.14,26,1,.28);
    spark(749,159,all+1.16,26);
    p.p(all+1.8,'pray','happy',.65,{head:6});off(heart,all+2.44,.38);
  });

  // 第三句。球从掌中掉了出来；记得公园之约的还是这个孩子。最后指着那只球学发音。
  scene(51,54,c=>{
    const {tl,T,svg,actor,child,floor,on,off,say,spark}=c;
    floor(104,892);
    const a=actor(343,316,{beard:true,face:'smile',pose:'carry',extra:{head:6,a1:33,e1:73}});
    const kid=child(752,237,{f:-1,face:'look'});
    const hide=T(52,'受欺骗'),trick=T(52,'你骗'),found=T(52,'发现'),cry=T(52,'你骗人');
    const ball=ballG(a.root,23);gsap.set(ball,{opacity:1});a.hold(ball,1,5,-21);
    kid.w(.13,619,1.43);kid.p(.92,{head:-11,a1:42,e1:31},'smile',.6);
    a.p(hide-.49,{head:14,lean:7,a1:-49,e1:-21,a2:43,e2:47},null,.82);
    kid.p(hide+.25,'think','worry',.62,{head:-3});
    const f=say(548,110,163,394,151,'没了。',trick-.16);
    a.say(trick,.8,'smile','talkh');a.yes(trick+.08,1,6);
    kid.p(trick+.14,{lean:17,head:-5,a1:30,e1:49},'look',.82);
    off(f,found-.92);
    const [x,y]=a.handAt(1),roll=on(ballG(svg,23),found-1.02,.025),m=mover(roll,x+5,y-21);
    off(ball,found-1.02,.025);
    m.to(tl,found-1.02,.42,{x:306,y:Y-23,r:96},'power1.in');
    m.to(tl,found-.6,.24,{x:352,y:353,r:206},'sine.out');
    m.to(tl,found-.36,.26,{x:401,y:Y-23,r:328},'sine.in');
    m.to(tl,found-.1,.94,{x:511,r:602},'power1.out');
    kid.p(found-.57,{head:23,lean:17,a1:27,e1:15},null,.69);
    a.p(found-.44,{lean:15,head:19,a1:-21,e1:9,a2:23,e2:14},'worry',.5);
    kid.face(tl,found-.13,'wow');kid.p(found+.43,{head:-13,lean:3,a1:21,e1:112},'angry',.44);
    kid.p(cry-.46,'point',null,.43,{a1:111,lean:5,head:-19,ft1:17,ft2:-14});
    kid.say(cry-.05,.64,'angry','talkf');
    const protest=say(754,123,182,656,206,'你骗人！',cry-.31,GOLD);
    a.p(cry-.3,{head:5,lean:-6,a1:28,e1:138,a2:17,e2:49},null,.49);a.blush(tl,cry-.25);

    const memory=T(53),promise=T(53,'答应'),forget=T(53,'忘了'),remember=T(53,'提醒'),sayAt=T(53,'你说过');
    off(protest,memory-.24);
    kid.p(memory-.15,'think','look',.68,{head:-11});
    a.p(memory-.16,'stand','smile',.64,{head:11});
    const park=bubble(svg,552,106,225,118,625,196,{kind:'think',c:leaf});
    const s=swing(group(park,578,109));
    path(park,'M457 137 H644 M486 137 V103 M486 116 l-11 -8',wood,3);
    oval(park,486,88,25,27,leaf,3,'#334735');POP(tl,park,promise-.7);
    tl.fromTo(s.seat,{skewX:-14,svgOrigin:'0 0'},{skewX:14,svgOrigin:'0 0',repeat:8,yoyo:true,duration:.53,ease:'sine.inOut',immediateRender:false},promise-.45);
    a.say(promise-.42,1.18,'smile','talkh');a.p(promise-.3,'pointUp',null,.61,{head:7});
    kid.p(promise,'open','happy',.52,{a2:-69,a1:119,head:-17});kid.hop(tl,promise+.44,16);
    a.p(forget-.66,'stand','look',.56,{head:1});a.w(forget-.25,261,1.16);
    kid.p(forget-.47,'stand','worry',.68,{head:-16});off(park,forget-.47,.55);
    kid.w(forget+.12,586,.83);kid.p(remember-.4,'pointUp','look',.59,{head:-14,a1:121});
    a.turn(tl,remember+.09,1);a.p(remember+.25,{lean:6,head:9,a1:4,e1:19},'wow',.53);
    kid.say(sayAt-.12,1.64,'smile');kid.gesture(tl,sayAt+.12,1.38,.31,1);
    const reminder=say(692,121,204,601,210,'去公园！',sayAt+.05,GOLD);
    a.yes(sayAt+.43,2,10);a.face(tl,sayAt+.59,'smile');

    const talk=T(54),watch=T(54,'看着'),point=T(54,'指着'),call=T(54,'叫出'),echo=T(54,'自己');
    off(reminder,talk-.26);
    kid.p(talk-.17,'stand','smile',.63,{head:-12});
    a.w(talk+.09,379,1.59);a.p(talk+.42,'open','happy',.65,{a1:74,a2:-47,head:5});
    kid.p(talk+1.32,'think','look',.71,{head:-15});kid.yes(talk+2.16);
    a.p(watch-1.51,'kneel1','smile',.87,{head:6,lean:8,a1:41,e1:41});
    kid.p(watch-.67,{head:-15,lean:5,a1:23,e1:12},null,.69);
    a.p(point-.42,'kneel1','look',.74,{head:8,lean:37,a1:38,e1:8,a2:5,e2:78});
    kid.p(point+.09,'squat',null,.64,{head:16,lean:14});spark(511,392,point+.35,33);
    const word=say(317,155,123,385,228,'球',call-.32,GOLD);
    a.say(call-.09,.68,'smile','talkh');a.p(call+.51,{lean:10,head:6,a1:36,e1:51},null,.69);
    kid.p(echo-.49,{head:9,lean:24,a1:25,e1:8},'smile',.46);
    off(word,echo-.53,.42);say(682,184,132,614,251,'球！',echo-.1,GOLD);
    kid.say(echo+.1,.79,'happy','talkh');a.yes(echo+.37,2,8);
  });


  // 第四句。襁褓始终留在画面中。握手时拉近小手，母亲发声后视线再回到婴儿脸上。
  scene(63,64,({tl,svg,T,on,off,spark})=>{
    const crib=group(svg),frame=mover(crib,0,0);
    const b=baby(crib,{x:414,y:240,r:69,rot:12,face:'sleep',w:5.4});
    path(crib,'M224 292 Q498 360 777 292 Q505 497 224 292 Z',wood,4,rgba(wood,.19));
    path(crib,'M252 330 Q495 496 750 330',wood,5);
    b.flail(tl,.21,1.8,.51,1.8);
    b.to(tl,.16,1.9,{rot:15,head:-9,y:232});b.face(tl,T(63,'婴儿')-.54,'look');
    const grip=T(64,'紧紧'),holdAt=T(64,'握住'),quiet=T(64,'他还不会'),hear=T(64,'听见'),voice=T(64,'声音'),turn=T(64,'头转');
    frame.to(tl,T(64)-.58,1.15,{x:-108,y:77,sc:.74},'sine.inOut');
    b.to(tl,T(64)-.37,.94,{rot:11,head:7,y:237,a1:-66,a2:-24});
    const link=on(path(crib,'M548 157 Q632 90 823 138',wood,1.7),T(64)+.25,.71,.7);
    const inset=on(group(svg,435,84,0,.61),T(64)+.31,.62);
    b.to(tl,grip-.2,.46,{head:15,a1:-82,a2:-34});b.face(tl,holdAt-.14,'smile');
    const g=group(inset);path(g,'M157 304 L324 258 Q352 193 421 191 Q455 182 502 236 C548 288 479 347 385 331 L195 382',PAPER,5,'#2e2b2c');
    path(g,'M355 238 Q398 178 449 164 Q486 156 478 180 L451 209 L441 251',PAPER,4,'#2e2b2c');
    const finger=group(inset);
    path(finger,'M867 205 L761 173 Q669 130 582 182 L432 232 C394 245 409 288 460 280 L624 250 Q615 277 651 289 Q643 315 684 325 Q698 358 791 336 L869 346',wood,4.6,'#342925');
    path(finger,'M685 226 Q655 244 624 250 M651 289 L712 285 M684 325 L745 318 M442 242 Q423 250 437 268 L473 262 Q486 245 475 235 Z M526 222 l6 24',wood,3.1);
    const m=mover(finger,177,-85,-1);m.to(tl,T(64)+.05,1.28,{x:0,y:0,r:0});
    [0,1,2,3].forEach(j=>{
      const g1=group(inset,427+j*26,314-j*3,-4+4*j),f=group(g1);
      path(f,'M-14 -5 L-14 -65 Q-14 -86 2 -85 Q17 -84 14 -66 L14 0',PAPER,3.6,'#2e2b2c');
      path(f,'M-10 -42 L9 -42',wood,2);
      const mm=mover(f,0,0,57+4*j,.92-.044*j);
      mm.to(tl,grip-.23+.09*j,.47,{r:-9-4*j,sc:1.1-.068*j,y:-6});mm.to(tl,holdAt+.27+.08*j,.3,{r:-3-3*j,y:-2});
    });
    spark(721,210,holdAt+.17,27);
    off([link,inset],quiet-.19,.67);
    frame.to(tl,quiet+.06,1.37,{x:0,y:0,sc:1},'sine.inOut');
    b.face(tl,quiet+.06,'yawn');b.flail(tl,quiet+.1,1.31,.42,1.51);
    b.to(tl,quiet+.1,1.13,{head:11,rot:13});b.face(tl,hear-.21,'look');
    for(let j=0;j<3;j++){
      const t=hear-.07+j*.27,a=on(path(svg,'M145 159 q40 41 0 82',GOLD,4),t,.2);
      tl.to(a,{x:165,duration:1.08,ease:'sine.inOut'},t);off(a,t+.61,.45);
    }
    b.to(tl,voice-.32,.58,{a1:-78,a2:-19,head:3});
    b.to(tl,turn-.66,.92,{rot:17,head:-27,x:399,y:224,a1:-92,a2:-43},'sine.inOut');
    b.face(tl,turn-.23,'smile');b.flail(tl,turn+.08,1.02,.38,2);
  });

  // 触摸和拼写是同时发生的。拼完的“水”字移向手上的水滴，先得到一个词，再认出万物各有名字。
  scene(67,69,({tl,svg,T,floor,on,off,note,spark,sun:light,move})=>{
    const base=floor(73,548);
    const well=T(67,'井边'),water=T(67,'井水'),flow=T(67,'流过'),other=T(67,'另一只'),spell=T(67,'一个字母'),name=T(67,'水这个词');
    const pumpLayer=group(svg),handle=pump(group(pumpLayer,231,419)),m=mover(pumpLayer,142,0);
    const can=on(group(svg,521,419),.34,.62);
    path(can,'M-40 -82 L-31 -2 H31 L40 -82 Z M-39 -82 Q0 -159 39 -82 M-37 -66 H37 M-31 -16 H31',wood,3.6,'#211e1d');
    oval(can,0,-82,40,7,wood,2.7,ink);
    off(can,well-.2,.7);m.to(tl,well-.28,1.04,{x:0});
    tl.to(handle,{rotation:-22,svgOrigin:'0 0',duration:.74,repeat:13,yoyo:true,ease:'sine.inOut'},well+.07);
    const hand=palm(pumpLayer,379,345,.71),u=group(svg);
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
    const h=on(group(svg),other-.71,.68);palm(h,755,303,1.04);
    // 教师的手先俯下，逐个字母拼写。字母只作观众的提示。
    const writer=on(group(h),other-.21,.45);
    path(writer,'M-59 -90 L-47 -59 Q-47 -49 -34 -42 L-4 -4 Q11 7 10 -14 L-4 -45 L15 -50 Q29 -51 20 -68 L11 -94 L-15 -118',wood,3.6,'#382c24');
    path(writer,'M-4 -45 L-12 -62 M8 -48 L3 -66 M18 -53 L14 -70',wood,2.6);
    const pen=mover(writer,715,239,4);
    pen.to(tl,other+.13,.64,{x:717,y:292,r:-6});
    const letters=group(svg),step=(name-spell+.32)/5;
    'WATER'.split('').forEach((ch,j)=>{
      const t=spell-.39+j*step;
      pen.to(tl,t,step*.43,{x:717+9*j,y:309,r:3-j});
      pen.to(tl,t+.44*step,step*.52,{x:722+9*j,y:286,r:-4+j});
      note(651+46*j,142,ch,t+.06,GOLD,39,letters);
    });
    off(writer,name-.22,.69);const word=note(744,242,'水',name-.12,sky,52);
    spark(355,325,name,32,sky);const flare=light(744,207,107,name,.69,.16);
    const see=T(68,'明白'),all=T(68,'每一样'),awake=T(69,'醒过来');
    const drop=on(droplet(svg,355,318,.26),T(68)-.43,.41);
    const dm=mover(drop,355,318,0,.26);
    dm.to(tl,T(68)-.24,1.64,{x:500,y:221,sc:1},'sine.inOut');
    move(word,T(68)-.16,1.5,{x:-244,y:112});
    off([pumpLayer,u,h,letters,flare,base],T(68)+.29,1.09);
    spark(500,224,see-.19,54,sky);
    dm.to(tl,see+.14,.64,{y:208},'sine.inOut');
    dm.to(tl,see+.78,.88,{y:222},'sine.inOut');
    const tree=treeG(svg,246,266,135);
    gsap.set(tree.shoots,{opacity:0});on(tree.g,all-.72,.79);
    const a=on(apple(svg,751,221,2.11),all-.12,.64);
    const words=[note(245,347,'树',all+.03,leaf,38),note(751,347,'苹果',all+.51,red,38)];
    const heart=on(heartG(svg,500,241,57,{c:GOLD,fill:'#73462b'}),T(69,'那一天')-.74,.76);
    [tree.g,a,drop,word,...words].forEach((g,j)=>off(g,T(69)+.04*j,.83));
    light(500,242,262,awake-1.45,2.06,.47);
    tl.fromTo(heart,{scale:.52,svgOrigin:'500 241'},{scale:1.14,svgOrigin:'500 241',duration:1.43,ease:'sine.inOut',immediateRender:false},awake-1.81);
    tl.to(heart,{scale:1,svgOrigin:'500 241',duration:.45,repeat:2,yoyo:true,ease:'sine.inOut'},awake-.38);
  });


  // 第六句。只有一张纸，空白时由母亲递给孩子，着色后再由孩子递还。沿四条实际笔画移动蜡笔。
  scene(94,96,c=>{
    const {T,actor,child,svg,end,move,on,off,follow,touch,tl,floor,sun}=c;
    const a=T(94,'一个小孩子'),b=T(94,'爸爸'),d=T(94,'蜡笔'),e=T(94,'妈妈'),f=T(94,'纸上'),h=T(94,'画了一幅画');
    const run=T(94,'跑过来'),gift=T(94,'送给'),both=T(95),get=T(95,'收到'),joy=T(95,'高兴'),offer=T(96);
    floor(73,937);
    const boy=child(262,294,{face:'smile'}),father=actor(186,346,{beard:true,face:'smile',appear:a-.21}),
      mom=actor(765,337,{dress:true,veil:true,f:-1,face:'smile',appear:b-.13});
    boy.w(.08,410,a-.19);boy.turn(tl,a-.1,-1,.32);
    boy.p(a+.12,{lean:3,head:-13,a1:55,e1:45},'look',.43);
    father.w(a-.09,260,b-a-.24);father.p(b-.59,'give','happy',.65,{lean:19,head:7});
    const sheet=picture(svg),cr=crayon(svg),left=()=>[344,254];
    on(cr,b-.62,.44);touch(father,1,b-.48,d+.53,left,.35);touch(boy,1,b-.27,d+.34,left,.32);
    boy.p(b,{a2:38,e2:50,lean:5,head:-3},'happy',.4);
    father.p(d+.23,'stand','smile',.72,{head:16});father.yes(d+.97);
    boy.turn(tl,d+.31,1,.28);boy.p(d+.51,{a1:37,e1:54,a2:60,e2:27,head:-5,lean:7},'smile',.41);
    mom.w(b-.07,628,e-b-.24);mom.p(e-.54,'kneel1','happy',.7,{lean:25,head:2,a1:65,e1:18});
    on(sheet.sheet,e-.51,.46);
    const X=468,Z=277,k=.88,inkStart=h-.31,length=run-inkStart-.11;
    const hold=()=>[X,Z],pass=()=>[518,277],arrival=both-.08,take=get+.49;
    const startPos=t=>mix(pass(),hold(),ease((t-f+.07)/.51));
    const giftPos=t=>mix([671,250],[705,272],ease((t-take)/.74));
    const carry=t=>{
      if(t<f-.04)return mix(wrist(mom,1,-31,5),pass(),ease((t-e+.42)/.54));
      if(t<run-.13)return startPos(t);
      if(t>take)return mix(giftPos(t),[705,216],ease((t-offer+.15)/.92));
      const held=mix(hold(),wrist(boy,1,13,-13),ease((t-run+.13)/.41));
      return mix(held,giftPos(t),ease((t-arrival+.52)/.7));
    };
    follow(sheet.sheet,t=>[...carry(t),t>run && t<arrival?Math.sin(boy.st.ph)*boy.st.walk*4:0,k]);
    touch(mom,1,e-.46,f+.24,()=>[549,272],.34);
    touch(boy,2,e-.21,run+.17,t=>[startPos(t)[0]-38,startPos(t)[1]+8],.36);
    boy.p(f-.13,{head:8,lean:18,hy:0,a1:58,e1:30},'look',.51);
    mom.p(f+.31,'stand','smile',.66,{head:15});
    mom.w(f+1.02,795,1.92);mom.turn(tl,run+1.03,-1,.39);
    const cuts=[0,.23,.63,.81,1],lens=sheet.strokes.map(p=>p.getTotalLength());
    const point=(n,u)=>{
      const q=sheet.strokes[n].getPointAtLength(lens[n]*u);
      return [X+k*q.x-7,Z+k*q.y-11];
    };
    // 换笔时先收起笔尖，移到下一道笔画的起点再落笔。
    const span=i=>(cuts[i+1]-cuts[i])*length-(i===3?0:.097);
    const tip=t=>{
      const u=clamp((t-inkStart)/length),n=u<cuts[1]?0:u<cuts[2]?1:u<cuts[3]?2:3;
      const dt=(u-cuts[n])*length;
      if(n===3 || dt<=span(n))return point(n,clamp(dt/span(n)));
      const v=clamp((dt-span(n))/.097),q=mix(point(n,1),point(n+1,0),ease(v));
      return [q[0],q[1]-Math.sin(v*Math.PI)*6];
    };
    sheet.strokes.forEach((p,i)=>{
      p.setAttribute('stroke-dasharray',lens[i]+.1);p.setAttribute('stroke-dashoffset',lens[i]+.1);
      move(p,inkStart+length*cuts[i],span(i),{attr:{'stroke-dashoffset':0}},'none');
    });
    touch(boy,1,inkStart-.23,run+.09,tip,.21);
    follow(cr,t=>[...wrist(t<d+.07?father:boy),t<d+.27?17:0]);
    off(cr,run-.17,.29);
    father.p(h-.33,{lean:9,head:12,a1:13,e1:23},'happy',.58);
    boy.p(run-.25,'carry','grin',.44,{aw:.16,head:-5,lean:8,a1:52,e1:39});
    boy.w(run,596,arrival-run,{stride:58});boy.p(gift+.61,'give','grin',.53,{head:-15,a1:93,e1:6});
    father.w(run+.61,445,2.14);
    mom.w(arrival+.02,761,.78);mom.p(arrival+.09,{lean:15,head:12,a1:53,e1:16},'look',.69);
    boy.yes(both+.23);boy.say(both+.81,.66,'smile','talkh');
    father.p(both+.41,'kneel1','smile',.79,{lean:8,head:1});father.yes(both+1.37);
    touch(boy,1,arrival-.41,take+.37,()=>[636,263],.31);
    touch(boy,2,arrival-.24,take+.24,()=>[643,274],.29);
    mom.p(get-.81,'kneel1','happy',.71,{lean:7,head:4});
    touch(mom,1,get-.53,end+.69,t=>[carry(t)[0]+31,carry(t)[1]+8],.4);
    touch(mom,2,get-.33,end+.69,t=>[carry(t)[0]-3,carry(t)[1]+25],.37);
    boy.p(take-.11,'stand','smile',.53,{head:-8});
    father.p(joy-.37,'kneel1','laugh',.54,{lean:8,head:7,a1:74,a2:-59});
    father.say(joy+.14,.76,'happy','talkh');mom.yes(joy+.05,2);mom.face(tl,joy+.14,'laugh');
    boy.p(joy+.03,'open','laugh',.53,{a1:114,a2:-93});
    boy.hop(tl,joy+.34,17);FIG.hearts(tl,svg,643,159,joy+.21,3,{s:12});
    sun(610,68,179,offer-.31,1.31,.64);
    boy.p(offer-.27,'kneelUp','smile',.89,{a1:121,a2:112,head:-19});
    mom.p(offer-.07,{head:-16,lean:1},'happy',.81);
    father.p(offer+.01,'kneelPray','smile',.83,{head:-19,lean:0});
    boy.p(offer+1.05,'kneelPray','content',.8,{head:8});
  });


  // 第七句。讲比方的人仍站在画面左侧指引目光。新郎手里的戒指在两手接触时才换手。
  scene(112,113,c=>{
    const {T,end,actor,follow,touch,svg,tl,on,off,floor,spark}=c;
    const example=T(112,'比方'),enter=T(112,'一个新郎');
    const a=T(112,'做了'),b=T(112,'戒指'),d=T(112,'却爱'),e=T(112,'胜过'),f=T(113),h=T(113,'放错');
    floor(49,950);
    const p=actor(219,266,{pose:READ,beard:true,face:'look',c:light});
    const book=bookH(p.root,.68);p.hold(book,2,0,-3);on(book,.02,.31);
    p.p(.14,{head:-4,lean:2,a1:45,e1:45},'smile',.64);
    p.say(.58,enter-.99,'smile');p.p(T(112,'讲道'),{a1:71,e1:55,head:-9},null,.58);
    p.gesture(tl,1.47,1.21,.32,1);p.p(example,{a1:78,e1:9,lean:6,head:4},null,.62);
    p.yes(enter-.84);p.p(enter+.35,READ,'smile',.65,{head:-3});
    p.fade(tl,enter+.71,.52,.91);p.yes(b+.38);p.p(d-.21,{head:1,lean:5},'look',.62);
    p.p(e+.38,{head:14,lean:7,a1:31,e1:89},'sad',.68);
    p.fade(tl,f-.45,1,.61);p.p(f-.34,'point','look',.63,{head:6,a2:40,e2:83});
    p.say(f+.03,1.06,'look');p.p(h-.28,{head:9,a1:41,e1:73},'sad',.72);
    const man=actor(382,292,{pose:'carry',face:'smile',hair:true,appear:enter-.62,extra:{head:17,aw:.12}});
    const wife=actor(833,281,{f:-1,pose:'pray',face:'look',veil:true,dress:true,appear:enter+.09});
    man.w(enter-.35,505,b-enter+.04);wife.w(enter+.34,689,b-enter-.4);
    man.p(a-.52,'give','smile',.83,{head:13});wife.p(a-.06,'give','happy',.72,{head:16});
    const ring=group(svg);oval(ring,0,-15,15,15,GOLD,4);
    path(ring,'M-9 -33 L-5 -39 H5 L9 -33 L0 -27 Z',GOLD,2,'#e9dfce');
    const meet=t=>[597,229-6*ease((t-b+.32)/.73)],arrival=b+.32;
    touch(man,1,b-.61,arrival+.36,meet,.35);touch(wife,1,b-.59,arrival+.36,meet,.35);
    follow(ring,t=>wrist(t<arrival?man:wife));
    on(ring,a-.3,.44);spark(597,188,b-.06,29);
    man.p(b+.45,'stand','happy',.7,{a1:36,e1:62,head:1});
    wife.p(b+.46,{a1:44,e1:96,a2:39,e2:87,head:11},'grin',.58);
    wife.p(d-.25,{a1:51,e1:101,head:6,lean:-3},'happy',.6);
    wife.turn(tl,e-.55,1,.46);wife.w(e+.02,788,1.33);
    wife.p(e+.07,{a1:57,e1:74,a2:41,e2:72,head:7,aw:.12},'grin',.52);
    man.p(e+.1,'reach','wow',.66,{head:1});man.p(e+1.05,'stand','sad',1,{head:21,lean:6});
    wife.p(f-.17,{a1:56,e1:85,lean:-2,head:9},'happy',.79);
    const love=on(heartG(svg,0,0,18),f+.7,.57);
    follow(love,t=>mix(wife.chestAt(wife.st),wrist(wife,1,15,-78),ease((t-h+.77)/1.09)));
    man.p(h-.6,'think','worry',.6,{head:8});man.p(h+.23,'stand','sad',.8,{head:18});
    wife.p(h+.15,{a1:51,e1:95,head:12},'content',.63);
  });


  // 第八句。四个称呼在同一列里保留。一个人先后追球、受夸、失足，
  // 每次听到“现在”转回同一束光，右侧对应的称呼随说话点亮。
  scene(121,126,c=>{
    const {tl,svg,T,end,floor,sun,move,on,off,actor,pulse}=c;
    floor(28,606);
    const p=actor(358,271,{pose:READ,face:'smile',beard:true});
    const book=bookH(p.root,.75);p.hold(book,2,0,-4);on(book,.03,.24);
    p.p(.21,{head:11,lean:5,a1:46,e1:83},'look',.71);
    const names=['我的甘饴','我的光荣','我的依赖','我的天主'];
    const labels=names.map((s,i)=>{
      const t=T(121,s);
      const y=131+79*i;
      const word=on(text(svg,758,y,s,{s:39,c:light,font:'LXGW WenKai',wt:400,ls:'.09em'}),t-.2,.51,.95);
      p.p(t-.24,{head:-12+9*i,lean:3+i,a1:98-i*9,e1:12+i},i===3?'content':'smile',.59);
      return word;
    });
    p.yes(T(122)+.07);p.p(T(122)+.58,READ,'look',.75,{head:14});
    const old=T(123),fun=T(123,'现在'),more=T(124),glory=T(124,'现在');
    const self=T(125),rest=T(125,'现在'),search=T(126),lost=T(126,'找不到'),here=T(126,'原来');
    off(book,old-.75,.53);
    const highlighter=on(group(svg),T(123,'神是')-.26,.44);
    path(highlighter,'M0 0 Q80 -3 167 0',GOLD,2.2);
    const marker=mover(highlighter,675,151);
    const sunbeam=sun(602,81,139,fun-.21,1.14,.57);
    function home(i,n){
      const t=T(i,'现在'),when=T(i,'神是');
      p.p(t-.49,'stand','look',.52,{head:-7});
      p.turn(tl,t+.04,1,.39);
      p.p(t+.43,'pray','smile',.65,{head:-15});
      p.p(when+.09,{a1:109,e1:22,a2:39,e2:82,head:-24,lean:-3},'happy',.61);
      p.p(T(i+1)-.82,'pray','content',.64,{head:-8});
      if(n)marker.to(tl,when-.44,.63,{y:151+79*n},'sine.inOut');
      if(n)move(sunbeam,t,.81,{opacity:1});
      move(sunbeam,T(i+1)-.54,.63,{opacity:.2});
      labels.forEach((g,k)=>move(g,when-.41,.59,{opacity:k===n?1:.54}));
      move(labels[n],when-.39,.47,{attr:{fill:GOLD}});
    }

    const ball=on(ballG(svg,27),old-.35,.43),toy=mover(ball,262,393);
    toy.to(tl,old-.2,.69,{x:179,y:302,r:-102},'power1.out');
    toy.to(tl,old+.49,.72,{x:99,y:393,r:-236},'power2.in');
    toy.to(tl,old+1.21,.48,{x:71,y:394,r:-302},'power1.out');
    p.w(old-.23,215,fun-old-.48);p.p(old+.31,'reach','grin',.49,{lean:19,head:11,a1:58});
    off(ball,fun-.45,.55);
    home(123,0);

    // 掌声中的两只手在胸前合拢，停住，再分开。
    const fan=actor(71,215,{face:'smile',appear:more-.15,pose:'carry'});
    p.turn(tl,more-.09,-1);p.p(more+.22,'bow','smile',.5);
    for(let j=0;j<3;j++){
      fan.p(more+.31+j*.5,{a1:60,e1:76,a2:66,e2:64},null,.19);
      fan.p(more+.53+j*.5,{a1:23,e1:112,a2:86,e2:30},'happy',.21);
    }
    p.p(more+.81,'open','happy',.57,{lean:-6,head:-13,a2:-68});
    const badge=on(crown(p.headG,0,-26,.81),more+.84,.4);
    off([fan.outer,badge],glory-.54,.62);
    home(124,1);

    p.w(self-.09,414,1.79);
    p.p(self+.23,'cross','grin',.59,{head:-3});p.yes(self+.86);
    p.turn(tl,self+1.67,-1);p.p(self+1.89,'stand','look',.55,{head:14});
    p.p(rest-1.59,'open','worry',.58,{lean:13,head:17,a1:76,a2:-87,hy:19});
    p.shakeBody(tl,rest-1.43,.79,.71,3.3);
    p.p(rest-1.15,'squat','worry',.52,{head:5});
    home(125,2);p.yes(T(125,'依靠')-.13,1,8);
    p.p(search-.02,'think','look',.71);p.w(search+.02,260,lost-search-.21);
    p.p(lost-.41,'shrug','worry',.58);p.turn(tl,lost+.16,1,.36);
    p.w(lost+.57,375,1.22);p.p(here-.08,'pointUp','wow',.56,{head:-21});
    marker.to(tl,here-.49,.61,{y:388},'sine.inOut');
    move(labels[3],here-.28,.46,{attr:{fill:GOLD}});
    labels.forEach(g=>move(g,here-.18,.64,{opacity:1}));
    move(sunbeam,here-.47,.84,{opacity:1});
    p.p(here+.51,'pray','happy',.71,{head:-10});pulse(p,here+.56,15);
    p.yes(end-.63);
  });

  // 儿子的名字与父亲的自白指向同一句“神所赐的”。婴儿始终由一只手托住，
  // 父亲先凝视他，再把另一只手按到自己的胸前，最后把孩子抱回怀中。
  scene(141,142,c=>{
    const {tl,svg,T,floor,actor,move,on,off,note,touch,sun,pulse}=c;
    floor(142,519);
    const p=actor(302,344,{pose:'cradle',face:'smile',beard:true});
    const son=baby(p.root,{r:23,face:'sleep'});p.hold(son,'e1',0,-20,0,1);
    const child=T(141,'儿子'),name=T(141,'阿德奥'),meaning=T(141,'意思');
    const quote=T(142),again=T(142,'也可以'),me=T(142,'自己'),exist=T(142,'我的存在'),gift=T(142,'神所赐');
    move(p.st,.12,1.22,{a1:24,e1:74,a2:35,e2:63,lean:-2,head:16,repeat:5,yoyo:true,onUpdate:p.draw});
    son.face(tl,child-.4,'look');son.flail(tl,child-.46,1.43,.45,1.59);
    p.face(tl,child+.16,'happy');
    const title=note(703,193,'阿德奥达图斯',name-.28,light,42);
    son.face(tl,name+.18,'smile');son.to(tl,name+.23,.67,{head:-14});
    const meaningText=note(703,281,'神所赐的',meaning-.12,GOLD,42);
    son.face(tl,meaning+.17,'laugh');son.flail(tl,meaning+.21,1.78,.51,2.03);
    p.face(tl,meaning+.49,'content');sun(471,107,129,meaning-.22);
    p.p(quote+.35,{head:12,lean:3,a1:23,e1:86,a2:33,e2:66},'look',.91);
    son.face(tl,quote+.14,'smile');son.to(tl,quote+.32,.9,{head:-6,a1:-67,a2:-41});
    p.p(again-.18,{lean:-2,head:-6,a1:19,e1:80},'smile',.78);
    p.say(again+.69,1.29,'smile');off(title,me-.61,.81);
    touch(p,2,me-.69,gift+.66,()=>p.chestAt(p.st),.42);
    p.p(me-.36,{head:12,a2:21,e2:135},'content',.77);
    const heart=pulse(p,me+.08,17);
    son.face(tl,me+.29,'sleep');son.flail(tl,me+.51,1.3,.21,1.45);
    note(703,193,'我的存在',exist-.21,light,42);
    move(meaningText,gift-.32,.57,{scale:1.075,svgOrigin:'703 267',repeat:1,yoyo:true});
    sun(517,97,173,gift-.61,1.69,.37);
    p.p(gift-.19,{head:-17,lean:-1,a1:24,e1:74},'smile',.78);
    off(heart,gift+.79,.59);p.p(gift+.87,'cradle','content',1.12,{a1:21,e1:84,head:18});
  });
})();
