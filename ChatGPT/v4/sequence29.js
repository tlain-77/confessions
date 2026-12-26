// 卷一总结。沿用原来讲次里画过的教鞭、课桌、球、襁褓、渡口等。
// 前景只在一个完整意思结束时退场，背景仍按本人录制时的句内分镜走。
(() => {
  const {mk,text,PAPER,GOLD,WATER}=AH;
  const {ground,glow,person,baby,chair,desk,bubble,POP,UNPOP,hearts,sparkle,haha,POSE}=FIG;
  const {heartG,crown,mover,sprout}=FIG13H;
  const {schoolG,rodG,ballG,strike,bedG,quiltG,steam,winMoon}=FIG16H;
  const {bookG,openBookG,coinG,scrollG,podiumG,basinG,masksG}=FIG17H;
  const {READ,bookH,scrollH,shipG,wallsG}=FIG20H;
  const {lampG,homeG}=FIG22H;
  const Y=422, blue='#b5cfe5', clay='#eca08c', wood='#cab695';
  const group=(root,attrs={})=>mk('g',attrs,root);
  const on=e=>{gsap.set(e,{opacity:1});return e};
  const line=(root,d,c=wood,w=2.65,fill='none')=>mk('path',{d,stroke:c,fill,'stroke-linejoin':'round','stroke-linecap':'round','stroke-width':w},root);
  const place=(p,e,hand=1,x=0,y=0,rotation=0,relative=0)=>{p.hold(e,hand,x,y,rotation,relative);return e};
  // 在桌面书写、托住手腕、拍掌时按前后臂的实际长度落点，躯干先靠近再伸手。
  function reach(p,t,d,x,y,body={},hand=1) {
    const s={...p.cur,...body},g=p.geom(s),[sx,sy]=p.at(g.sh,s),{el,wr}=g.arms[hand-1];
    const a=Math.hypot(el[0]-g.sh[0],el[1]-g.sh[1]),b=Math.hypot(el[0]-wr[0],el[1]-wr[1]);
    const dx=(x-sx)/s.f/s.sc,dy=(y-sy)/s.sc;
    const bend=Math.acos(Math.min(1,Math.max(-1,(dx*dx+dy*dy-a*a-b*b)/(2*a*b))));
    const angle=Math.atan2(dx,dy)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend));
    p.motion(t,d,{...body,['a'+hand]:angle*180/Math.PI,['e'+hand]:bend*180/Math.PI});
    return p.handAt(hand);
  }
  function sequence(start,last,title,play,floor=true){
    window.continueScene(start,last,title,({svg,tl,end,T})=>{
      const back=group(svg), anchors=[];
      if(floor)ground(svg,44,953,Y,{a:.44});
      const move=(o,t,d,props,ease='sine.inOut')=>{tl.to(o,{...props,ease,duration:d},Math.max(0,t));return o};
      const show=(o,t,d=.54,opacity=1)=>{gsap.set(o,{opacity:0});return move(o,t,d,{opacity})};
      const hide=(o,t,d=.46)=>move(o,t,d,{opacity:0});
      const note=(x,y,str,t,s=29,c=GOLD,target=svg)=>{
        const e=text(target,x,y,str,{s,c,wt:400,ls:'0.07em',font:'LXGW WenKai'});
        gsap.set(e,{y:7});show(e,t,.47);move(e,t,.63,{y:0},'power2.out');return e;
      };
      const say=(x,y,tx,ty,str,t,until,kind='say',c=GOLD)=>{
        const b=bubble(svg,x,y,Math.max(133,str.length*33+48),72,tx,ty,{kind,t:str,c,tc:PAPER,s:27});
        POP(tl,b,t,.44);if(until)UNPOP(tl,b,until,.4);return b;
      };
      const sun=(x,y,t,r=133,opacity=.64)=>{
        const g=glow(back,x,y,r,{rays:14,a:opacity,ray:.14});
        show(g,t,1.12);move(g._rays,t,end-t,{rotation:22,svgOrigin:x+' '+y},'none');return g;
      };
      const actor=(x,h=264,f=1,opts={})=>{
        const {parent=svg,enter=0,pose='stand',extra={},...o}=opts;
        const p=person(parent,{x,y:Y,h,f,...o});
        p.pose(tl,0,pose,.001,extra);
        if(enter>0)p.show(tl,enter,.59);
        p.breathe(tl,0,end);
        // 站起、屈膝时校正从锁膝到屈腿的中间帧，脚尖不能穿过地面。
        anchors.push(()=>{
          const s=p.st;
          if(s.fk<=.0001||s.fk>=.9999)return;
          const depth=Math.max(0,...p.geom(s).legs.flatMap(leg=>[leg.ank[1],leg.knee[1],leg.toe[1]]));
          if(!depth)return;
          const jump=s.jump;s.jump+=s.sc*depth;p.draw();
          return ()=>{s.jump=jump};
        });
        p.motion=(t,d,state)=>p.to(tl,Math.max(.002,t),d,state,'sine.inOut');
        p.go=(t,name,face,d=.64,extra={})=>{
          const body={...(typeof name==='string'?POSE[name](p):name),...extra};
          if(d>.38&&body.head!=null){
            p.motion(t-.095,d*.86,{head:body.head});delete body.head;
          }
          if(Object.keys(body).length)p.motion(t,d,body);
          if(face)p.face(tl,Math.max(.002,t+.04),face,Math.min(.21,d*.48));
          return p;
        };
        p.walkTo=(t,x,d,extra={})=>p.walk(tl,t,x,d,{
          stride:Math.min(p.LEG*.62,Math.abs(x-p.cur.x)/Math.max(1,Math.round(d*1.63))),...extra});
        // 自然停顿时眨眼，错开站在一起的几个人。
        const eyes=['neutral','smile','look','worry','sad','grin','frown','talk']
          .flatMap(k=>Array.from(p.faces[k].querySelectorAll('circle')));
        for(let i=0,t=enter+1.6+(x%131)/110;t<end-.2;t+=3.04+((x+47*(++i))%121)/81){
          const eye={v:1};
          tl.to(eye,{v:.08,duration:.075,repeat:1,yoyo:true,ease:'sine.inOut',onUpdate:()=>{
            for(const dot of eyes)dot.setAttribute('transform','translate(0 '+(p.FC.ey*(1-eye.v)).toFixed(2)+') scale(1 '+eye.v.toFixed(2)+')');
          }},t);
        }
        return p;
      };
      const kid=(x,h=193,f=1,o={})=>actor(x,h,f,{kind:'child',hair:true,...o});
      const cradle=(x,h,f,t=0)=>{
        const m=actor(x,h,f,{pose:'cradle',veil:true,dress:true,face:'smile',enter:t});
        const infant=place(m,baby(m.root,{r:h*.056,face:'suck'}),'e1',0,-h*.047,0,1);
        tl.to(m.st,{lean:5,head:27,a1:20,e1:80,duration:1.44,yoyo:true,repeat:Math.max(0,Math.floor((end-t)/1.44)-1),ease:'sine.inOut',onUpdate:m.draw},t);
        return [m,infant];
      };
      const chest=(p,t,s=16,color=clay)=>{
        const mount=group(p.root),beat=heartG(mount,0,0,s,{fill:'#863939',c:color});
        anchors.push(()=>{
          const g=p.geom(p.st);
          mount.setAttribute('transform','translate('+(g.hip[0]*.37+g.neck[0]*.63)+' '+(g.hip[1]*.37+g.neck[1]*.63)+')');
        });
        show(beat,t,.38);move(beat,t+.32,.36,{scale:1.16,svgOrigin:'0 0',repeat:5,yoyo:true});
        return mount;
      };
      play({svg,back,tl,end,T,move,show,hide,note,say,sun,actor,kid,cradle,chest,anchors});
      if(anchors.length)tl.eventCallback('onUpdate',()=>{
        const undo=anchors.map(update=>update(tl.time())).filter(Boolean);
        for(const restore of undo.reverse())restore();
      });
    });
  }

  // 二十册书一直在。讲到哪一段，上方对应的书就亮起来，末章单独收在感恩里。
  sequence(13,17,'卷一 · 二十章',({svg,tl,T,actor,kid,cradle,show,hide,move,note,sun,say})=>{
    const a=actor(181,256,1,{beard:true,mitre:true,face:'smile'});
    const shelf=group(svg),books=Array.from({length:20},(_,j)=>{
      const b=bookG(shelf,343+j*29,68,23,66+(j%3)*3,PAPER);
      return show(b,.08+j*.095,.51,.47);
    });
    line(shelf,'M316 112 H923',wood,2);
    const marker=mk('circle',{cx:343,cy:122,r:4.7,fill:GOLD},svg);
    a.go(.15,'pointUp','look',.68,{head:-19});
    a.motion(.95,1.48,{head:-7,a1:107,lean:5});
    const labels=['第一至第五章','第六至第八章','第九至第十九章','第二十章'];
    const starts=[T(14),T(15),T(16),T(17)];
    show(marker,starts[0]-.26);
    [0,5,8,19].forEach((l,i)=>{
      const t=starts[i],u=starts[i+1],last=[4,7,18,19][i];
      move(marker,t-.28,.63,{x:29*(last+l)/2});
      const tag=note(625,164,labels[i],t-.13,26);
      for(let j=l;j<=last;j++){
        move(books[j],t+(j-l)*.072,.47,{opacity:1,y:-14});
        if(u)move(books[j],u-.58,.53,{opacity:.47,y:0});
      }
      if(u)hide(tag,u-.51);
    });
    const praise=T(14,'赞美'),prayer=T(14,'祷告'),first=sun(614,301,T(14,'几乎没有故事'),101);
    a.go(starts[0],'think','look');a.go(praise-.73,'open','happy',.76,{head:-18});
    a.go(prayer-.41,'kneelPray','content',.84);a.go(T(14,'神是谁')-.35,'kneelUp','smile',.75);
    hide(first,starts[1]-.42);
    a.go(starts[1]-.32,'stand','smile',1.06,{head:9});
    const [m,b]=cradle(488,207,1,starts[1]+.22);
    const k=kid(741,135,-1,{enter:starts[1]+1.22,face:'look'});
    const cry=T(15,'哭闹'),speak=T(15,'学说话');
    b.flail(tl,cry-.25,1.35,.88,3.1);b.face(tl,cry-.2,'cry');m.face(tl,cry-.1,'worry');
    k.go(speak-.45,'reachUp','grin',.54);say(690,233,730,291,'妈妈',speak-.39,starts[2]-.31);
    k.talk(tl,speak-.26,.88,'talkh','grin');a.nod(tl,speak,1,8,.31);
    // 同一个孩子从学语到入学，脚仍站在原处。
    m.fade(tl,starts[2]-.24,0,.64);k.go(starts[2],'stand','neutral',.64);
    k.motion(starts[2],1.55,{sc:1.38});k.walkTo(starts[2]+.82,642,1.45);
    const teacher=actor(435,213,1,{face:'frown',beard:true,enter:starts[2]+.6,extra:{a1:18,e1:111}});
    place(teacher,rodG(teacher.root,105),1,0,0,0,1);
    const hit=T(16,'挨打'),game=T(16,'贪玩'),read=T(16,'读诗'),win=T(16,'比赛'),lie=T(16,'撒谎');
    a.go(starts[2]+.63,'think','look');strike(tl,svg,teacher,k,hit);
    k.tears(tl,hit+.05,.75);teacher.fade(tl,game-.42,0,.46);
    const ball=ballG(svg,18),roll=mover(ball,894,403);
    show(ball,game-.4,.36);roll.to(tl,game-.3,.82,{x:684,r:-476},'sine.out');
    k.turn(tl,game-.29,1);k.go(game,'open','happy',.31);k.hop(tl,game+.09,13);
    const book=place(k,bookH(k.root,.58),1,2,-4);
    k.go(read-.24,'stand','content',.47,READ);show(book,read-.21,.39);
    const prize=crown(k.headG,0,-k.HR-5,.65);POP(tl,prize,win-.3,.4);k.face(tl,win-.14,'grin');
    UNPOP(tl,prize,lie-.22,.41);k.face(tl,lie-.24,'worry');k.sweat(tl,lie-.21,.63);
    say(815,225,690,267,'不是我',lie-.29,starts[3]-.33);
    hide([k.outer,ball],starts[3]-.38,.58);
    sun(627,293,starts[3]-.35,106);
    a.go(starts[3]-.28,'kneelPray','content',1.01);note(620,325,'感 恩',T(17,'感恩')-.63,42,PAPER);
  });

  // 从出生地转到存在本身。人物不撤走，同一个疑问先有答案，随后又深一层。
  sequence(65,69,'第六章',({svg,tl,T,actor,say,note,show,hide,move})=>{
    const a=actor(246,262,1,{beard:true,mitre:true,face:'look'});
    a.go(.16,'think','look');say(557,114,286,171,'我从哪里来？',.56,T(66)+.33,'think');
    a.go(T(66)+.22,'shrug','worry');
    a.talk(tl,T(66,'我并不')-.09,1.05,'talk','neutral');a.gesture(tl,T(66,'我并不'),.98,.38,.84);
    const known=T(67),birth=T(67,'公元'),city=T(67,'塔加斯特'),deeper=T(68,'更深');
    a.go(known,'stand','smile');a.go(known+.92,'point','smile',.76);
    const village=group(svg);
    [[463,1.04],[584,1.85],[736,1.58],[877,.88]].forEach(([x,s],j)=>{
      const h=homeG(village,x,Y,s);show(h,known+.65+j*.26,.75);h.lit(tl,known+2.64+j*.31);
    });
    note(655,100,'公元 354 年',birth-.15,32,GOLD,village);note(655,173,'北非 · 塔加斯特',T(67,'北非')-.05,33,PAPER,village);
    a.motion(birth,.77,{a1:124,head:-15});a.motion(city-.49,.72,{a1:81,head:4});
    a.go(T(68),'think','look',.83);hide(village,deeper-.37,.98);
    const before=T(68,'在我还'),why=T(69),science=T(69,'生物课'),again=T(69,'可它');
    a.walkTo(deeper,439,1.81);a.go(before-.11,'relax','look',.93,{head:-26,lean:-5});
    const q=note(643,102,'我在哪里？',T(68,'我在哪里')-.46,36);
    a.fade(tl,before+.47,.44,.98);a.fade(tl,why-.32,1,.79);
    a.go(why,'shrug','wow');hide(q,why+.87);
    a.go(science-.71,'stand','neutral',.39);a.walkTo(science-.58,245,1.68);a.turn(tl,science+1.08,1);
    const book=show(openBookG(svg,651,288,4.55),science+.38),bud=show(sprout(svg,723,325,86),science+.89);
    const how=note(560,299,'怎样',science+.91,34,PAPER);
    move(bud,science+.93,1.75,{scale:1.36,svgOrigin:'723 325'});
    a.go(science+1.42,'point','look');a.motion(science+2.3,.86,{head:-7,a1:101});
    hide([book,bud,how],again-.22,.77);a.go(again+.08,'think','look',.81);
    note(637,246,'为什么偏偏有了你？',T(69,'为什么偏偏有了你')-.54,36);
    a.nod(tl,again+1.53,1,6,.4);
  });

  // 妈妈从头到尾抱的是同一个婴儿。听别人叙述、看见、相信，再看见赐下这一切的光。
  sequence(70,75,'第六章',({svg,tl,T,actor,cradle,show,hide,move,note,sun})=>{
    const [m,b]=cradle(316,305,1),a=actor(807,260,-1,{beard:true,mitre:true,face:'look'});
    m.fade(tl,.19,.52,.81);a.go(.35,'think','look');a.go(T(70,'记不得')-.41,'shrug','worry');
    const tell=T(71,'别人告诉他'),trust=T(71,'他相信'),see=T(71,'他看见');
    const elder=actor(546,247,1,{dress:true,veil:true,c:blue,face:'smile',enter:tell-.91});
    elder.go(tell-.23,'point','smile');elder.talk(tl,tell,1.17,'talkh','smile');elder.gesture(tl,tell,1.16,.48,1.04);
    a.go(tell-.2,'relax','look');a.nod(tl,trust-.24,2,11,.26);
    elder.fade(tl,see-.7,0,.67);m.fade(tl,see-.49,1,.76);
    a.walkTo(see-.41,566,1.74);a.go(see+1.24,'squat','smile',.84,{lean:15,head:-4});
    b.flail(tl,see+.45,1.76,.71,1.93);b.face(tl,T(71,'婴儿'),'happy');
    const giver=T(72,'谁造了他'),parents=T(72,'父亲'),saved=T(75,'同一位');
    const light=sun(521,76,giver-.39,119);
    a.go(T(72)+.08,'stand','look',1.03,{head:-21});a.go(giver,'pray','content',.78);
    a.fade(tl,parents-1.45,0,.74);
    const dad=actor(794,273,-1,{enter:parents-.89,beard:true,face:'smile'});
    dad.walkTo(parents-.63,516,2.09);dad.go(parents+1.39,'reach','happy',.8,{head:16,lean:12,a1:62,a2:53,e2:15});
    b.flail(tl,parents+1.2,1.4,.43,1.69);hearts(tl,svg,417,226,parents+1.48,2,{s:13});
    dad.nod(tl,parents+2.47,1,8,.41);dad.fade(tl,T(73)+.45,0,.79);
    b.face(tl,T(73)+.31,'suck');m.face(tl,T(73)+.49,'content');
    const through=T(73,'通过母亲'),q=note(657,218,'来自母亲？',T(73,'来自')-.45,33,blue);
    hide(q,through-.55,.4);
    const answer=note(660,218,'通过母亲',through-.23,35);
    hide(answer,T(74)-.12);
    const [nurse,other]=cradle(724,302,-1,T(74)+.14);
    function stream(t,x,y){
      for(let j=0;j<4;j++){
        const drop=mk('circle',{cx:521,cy:91,r:4.1,fill:GOLD},svg),start=t+.27*j;
        show(drop,start,.31);move(drop,start,1.13,{x:x-521,y:y-91},'sine.in');hide(drop,start+.89,.29);
      }
    }
    stream(through-.25,352,237);
    const m1=note(311,470,'母亲',T(74),24,blue),m2=note(721,470,'奶妈',T(74,'奶妈')-.24,24,blue);
    const both=T(74,'借着');
    stream(both-.51,352,237);stream(both-.36,685,244);
    [b,other].forEach((v,i)=>{v.flail(tl,both-.27+i*.17,1.62,.5,1.73);v.face(tl,both+1.37,'content')});
    hide([m1,m2],T(75));move(light,T(75),2.13,{scale:1.49,y:49,svgOrigin:'521 76'});
    m.face(tl,T(75)+.33,'smile');nurse.face(tl,T(75)+.6,'content');
    note(518,334,'同一位',saved-.59,36);
  });

  // 校舍在右。孩子走到校门前跪下祈祷，站起来回身受罚，仍在同一地方听见亲人的笑声。
  sequence(99,100,'第九章',({svg,tl,T,actor,kid,note,sun,hide,move})=>{
    const school=on(schoolG(svg,735,Y,271,207));
    const child=kid(270,210,1,{face:'look'});
    const fear=T(99,'怕挨打'),pray=T(99,'祷告'),ask=T(99,'求'),punish=T(99,'夏楚');
    child.walkTo(.03,400,Math.max(.99,fear));
    child.go(fear,'tense','worry',.5,{lean:-10,head:-14});child.shakeBody(tl,fear+.19,.97,.46);
    child.sweat(tl,fear,1);
    const ruler=FIG22H.rulerG(svg,646,113,-28,129);
    POP(tl,ruler,fear);hide(ruler,pray-.36,.65);
    const light=sun(560,98,pray-.38,154,.54);
    child.go(pray-.26,'kneelPray','sleep',.83,{head:-6});
    child.motion(ask+.17,1.04,{head:-22,a1:54,e1:78,a2:56,e2:76});
    child.motion(punish-.86,.67,{head:8,a1:30,e1:104,a2:33,e2:99});
    const gloss=note(726,474,'夏楚 · 旧时学校的刑具',punish-.94,24,blue);
    const hit=T(100,'挨了打')+.26,hurt=T(100,'难过'),laugh=T(100,'大人们'),parents=T(100,'父母');
    const teacher=actor(163,294,1,{beard:true,enter:hit-1.93,face:'frown',extra:{a1:24,e1:112}});
    place(teacher,rodG(teacher.root,136),1,0,0,0,1);
    child.go(hit-1.84,'stand','worry',.81);child.turn(tl,hit-1.17,-1,.43);
    hide(light,hit-1.66,.85);
    strike(tl,svg,teacher,child,hit);
    child.tears(tl,hit+.17,1.19);child.face(tl,hurt,'sad');
    child.turn(tl,hurt+.2,1,.44);child.motion(hurt+.56,.55,{head:24,a1:28,e1:126,a2:21,e2:123,lean:8});
    child.motion(laugh-.71,.68,{head:-16,lean:-2,a1:30,e1:65,a2:22,e2:74});
    move(school,hurt+.15,1.15,{opacity:.21});hide(gloss,hurt-.61);
    teacher.fade(tl,hurt+.61,.28,.94);
    const dad=actor(681,271,-1,{beard:true,face:'smile',enter:laugh-.57});
    const mom=actor(835,246,-1,{dress:true,veil:true,face:'smile',enter:parents-1.15});
    [dad,mom].forEach((p,i)=>{
      const t=i?parents-.22:laugh;
      p.go(t,'point','laugh',.62,{a1:76,e1:11,a2:23,e2:93,lean:8,head:11});
      p.shakeBody(tl,t+.24,i?1.39:1.91,.78,3.21);
      haha(tl,svg,p.cur.x-28,Y-p.H-9,t+.32,i?1.03:1.89,{s:24});
      p.motion(t+(i?.91:1.48),.63,{a1:22,e1:138,head:8,lean:2});
    });
    child.go(laugh+.44,'tense','worry',.66,{lean:-6,head:-13});
    child.motion(parents-.93,.41,{lean:1,head:2});
    const tuck={lean:12,head:18,curv:5},[cx,cy]=child.headAt({...child.cur,...tuck});
    reach(child,parents-.33,.66,cx+13,cy+18,tuck);
    reach(child,parents-.24,.62,cx+1,cy+22,{},2);
    child.face(tl,parents+.12,'cry');child.tears(tl,parents+.14,1.36);child.shakeBody(tl,parents+.39,1.17,.46,3);
  });

  // 一边是大人的争抢，一边是孩子。孩子的球从书桌前一直滚到他手里，末尾与讲稿并置。
  sequence(101,105,'第九章 · 两种游戏',({svg,tl,T,kid,actor,move,show,hide,note,chest})=>{
    const deskTop=desk(svg,93,245,309,Y),book=on(openBookG(svg,168,284,1.18));
    const p=kid(293,203,-1,{face:'tired',extra:{a1:62,e1:58,head:22}});
    const play=T(101,'爱玩'),kick=play+.72,ball=on(ballG(svg,26)),rolling=mover(ball,495,396);
    p.turn(tl,play-.63,1);p.face(tl,play-.25,'grin');p.go(play-.35,'stand',null,.27,{head:15});
    p.walkTo(play-.23,426,.77);
    p.motion(kick-.33,.21,{fk:1,l1:-14,k1:-42,l2:0,k2:0,a1:33,e1:18,a2:-41,e2:-3,lean:7});
    p.to(tl,kick-.12,.16,{l1:41,k1:-5,a1:-35,a2:47,lean:-5},'power1.in');
    p.to(tl,kick+.04,.12,{l1:58,k1:-6,a1:-49,lean:-8},'sine.out');
    p.go(kick+.16,'stand','happy',.32,{lean:4});
    rolling.to(tl,kick,1.83,{x:820,r:705},'power1.out');
    let t=kick;
    for(const [duration,h] of [[.33,94],[.21,30],[.138,11]]){
      rolling.to(tl,t,duration,{y:396-h},'power1.out');rolling.to(tl,t+duration,duration,{y:396},'power1.in');t+=2*duration;
    }
    p.walkTo(kick+.45,747,1.97,{stride:59});hide([deskTop,book],T(102)-.51);
    const adults=T(102,'大人们'),title=T(102,'正经事'),children=T(102,'孩子们'),punish=T(102,'责打');
    const a=actor(107,259,1,{enter:adults-.62,face:'look'}),b=actor(449,239,-1,{beard:true,enter:adults-.52,face:'frown'});
    const prize=crown(svg,283,235,1.31);
    a.walkTo(adults-.25,184,.94);b.walkTo(adults-.14,374,.96);
    POP(tl,prize,adults,.5);
    [a,b].forEach((q,j)=>{
      q.go(adults+.41+.12*j,'reach','frown',.56,{head:-7,a1:104,e1:5,a2:66,e2:28,lean:9});
      for(let k=0;k<4;k++){
        const pull=(k+j)%2===0;
        reach(q,adults+1.06+.49*k,.48,(j?313:253)+(k%2?9:-9),225,{lean:pull?7:17,head:pull?-9:3});
      }
      q.go(children-.53,'tense','neutral',.72,{head:3});
    });
    move(prize,adults+1.06,.48,{x:-9});move(prize,adults+1.55,.48,{x:9,repeat:2,yoyo:true});
    const name=note(279,103,'正经事',title-.18,31);
    p.go(adults+.18,'squat','look',.79,{lean:32,head:12,hy:41});
    // 拾球。两个手腕先搭在球的边缘，随后球的中心跟随手。
    const palm=reach(p,adults+.89,.62,803,382,{lean:38,head:8,hy:46});
    reach(p,adults+.93,.58,800,393,{},2);
    const held=place(p,ballG(p.root,26),1,820-palm[0],396-palm[1]);
    show(held,adults+1.49,.06);hide(ball,adults+1.49,.06);
    p.go(adults+1.57,'carry','smile',.83,{a1:51,e1:56,a2:65,e2:9,head:11});
    p.hop(tl,children-.51,16,2,.24);p.face(tl,children-.46,'happy');
    const tutor=actor(545,236,1,{beard:true,enter:children-.09,face:'frown',extra:{a1:27,e1:104}});
    place(tutor,rodG(tutor.root,109),1,0,0,0,1);
    p.turn(tl,children+.29,-1,.36);p.face(tl,children+.37,'worry');
    // 球落地，仍留在这个孩子身旁。
    const [hx,hy]=p.handAt(1),dropX=hx-(820-palm[0]),dropY=hy+396-palm[1];
    rolling.set(tl,children+.68,{x:dropX,y:dropY});move(ball,children+.68,.07,{opacity:1});hide(held,children+.68,.07);
    rolling.to(tl,children+.71,.54,{y:396},'power1.in');rolling.to(tl,children+1.25,.16,{y:379},'power1.out');
    rolling.to(tl,children+1.41,.18,{y:396},'power1.in');rolling.to(tl,children+.7,1.69,{x:688,r:787},'power1.out');
    p.go(children+.74,'tense','sad',.49);strike(tl,svg,tutor,p,punish);
    p.sweat(tl,punish,.69);tutor.fade(tl,punish+.54,0,.71);
    const when=['争名','争利','争地位','争面子'].map(w=>T(103,w));
    const props=[prize,coinG(svg,282,223,27),podiumG(svg,243,321,202,244),masksG(svg,280,219,1.2)];
    move(prize,punish,.49,{x:0});hide(name,punish+.27);
    const nice=T(103,'好听'),proper=T(103,'正经事'),boy=T(104),adult=T(104,'长大'),talk=T(104,'演讲稿');
    props.forEach((g,i)=>{
      if(i)show(g,when[i]-.15,.24);
      hide(g,i===3?nice-.68:when[i+1]-.26,.24);
      const q=i%2?b:a;
      q.go(when[i]-.38,'reach','frown',.49,{lean:16,head:-8,a1:96,e1:4});
      q.go(when[i]+.22,'tense','worry',.48);
    });
    p.go(when[0]-.33,'think','look',.84,{head:-8});p.nod(tl,when[2],1,7,.36);
    [a,b].forEach((q,i)=>{q.go(nice-.47+i*.19,'cross','grin');q.nod(tl,proper+.14,1,8,.27)});
    move(name,proper-.41,.45,{opacity:1});hide(name,boy-.41);
    b.fade(tl,boy-.55,0,.74);a.go(boy-.32,'relax','neutral');a.walkTo(boy+.41,327,1.54);
    p.go(boy-.66,'squat','neutral',.79,{lean:36,head:6,hy:46});
    const take=reach(p,boy+.04,.45,702,382,{lean:38,head:6,hy:46});
    reach(p,boy+.09,.4,700,394,{},2);
    const last=place(p,ballG(p.root,26),1,take[0]-688,396-take[1]);
    hide(ball,boy+.48,.06);show(last,boy+.48,.06);
    p.go(boy+.57,'carry','smile',.76,{a1:58,e1:47,a2:68,e2:12});
    p.go(T(104,'球')-.38,'give','happy',.54);p.go(adult+.2,'carry','look',.68,{head:-12});
    const speech=place(a,scrollH(a.root,79,57),2,7,-8);
    a.go(adult-.26,'stand','smile',.78,READ);show(speech,adult-.06,.49);
    a.go(talk-.48,'pointUp','grin',.65,{a2:48,e2:69,head:-7});
    a.talk(tl,talk-.19,1.02,'talkh','grin');a.gesture(tl,talk,.91,.22,.87);
    a.go(T(105)+.12,'carry','smile',.77);p.go(T(105)+.11,'carry','smile',.68);
    for(const q of [a,p]){chest(q,T(105,'心')-.44,17);q.nod(tl,T(105,'心')+.11,1,7,.32)}
  });

  // 受洗的请求、洗礼的推迟和「越早医治越好」共用病床边的母子。
  sequence(109,112,'第十一章',({svg,tl,T,show,hide,move,kid,actor,say,sun,chest})=>{
    const room=group(svg);
    on(winMoon(room,155,123,131,109));on(bedG(room,128,438,348,Y));
    const k=kid(261,199,1,{y:341,pose:'lie',face:'sad'}),quilt=on(quiltG(svg,222,430,352));
    const mother=actor(527,266,-1,{dress:true,veil:true,face:'worry'});
    const sick=T(109,'急病'),ask=T(109,'求着'),well=T(109,'病一好'),delay=T(109,'推迟');
    mother.go(.14,'reach','worry',.82,{a1:47,a2:33,lean:21,head:15});
    k.shakeBody(tl,sick-.71,1.28,.57,4);k.face(tl,sick-.25,'cry');steam(tl,svg,198,251,sick-.62,1.48);k.sweat(tl,sick,.96);
    k.motion(ask-.31,.49,{lean:-27,head:14,a1:68,e1:35,a2:72,e2:33});
    k.talk(tl,ask,1.03,'talk','sad');mother.nod(tl,ask+.21,1,10,.36);
    say(370,128,266,245,'请给我受洗',ask-.02,well-.29);
    const font=show(basinG(svg,757,Y),ask+.27);
    k.go(well-.06,'sitFloor','happy',.68,{head:4});
    hide(quilt,well-.07,.66);mother.go(well,'stand','smile',.58);mother.turn(tl,well+.54,1);
    mother.go(delay-.34,'point','neutral',.64);move(font,delay-.23,1.03,{x:66,opacity:.45});
    const dad=actor(134,273,1,{beard:true,enter:T(110)-.4,face:'neutral'});
    const choice=T(110,'听凭'),go=T(110,'由他'),bapt=T(110,'还没有'),sin=T(111,'犯'),ignore=T(111,'不算数');
    hide(room,T(110)-.73,.81);
    k.go(T(110)-.59,'stand','smile',.86,{y:Y});k.turn(tl,T(110)+.34,-1);
    mother.walkTo(T(110),679,1.48);mother.turn(tl,T(110)+1.52,-1);
    dad.go(choice-.38,'shrug','smile');dad.talk(tl,choice,Math.max(1,T(111)-choice-.26),'talk','neutral');
    dad.go(choice+.32,'wave',null,.51);dad.waveHand(tl,go-.17,1.16,.64,1.28);
    k.nod(tl,choice-.23,1,9);k.walkTo(go-.09,478,1.94);k.face(tl,go,'grin');k.hop(tl,go+1.84,17);
    say(371,94,181,181,'他还没有受洗',bapt-.24,sin-.61);
    hide(font,bapt+.39,.92);mother.go(bapt,'think','worry');mother.nod(tl,bapt+.88,1,7,.42);
    const hurt=chest(k,sin,18);k.go(sin-.63,'tense','worry',.71,{head:16});
    dad.go(sin-.36,'cross','neutral');dad.turn(tl,ignore-.13,-1,.48);dad.face(tl,ignore,'sleep');
    hide(dad.outer,T(112),.83);hide(hurt,T(112)-.28,.75);
    const arm=T(112,'身体'),pain=T(112,'受了伤'),wrap=T(112,'没有人'),soul=T(112,'灵魂'),soon=T(112,'越早');
    k.go(T(112)+.07,'relax','sad',.48);k.walkTo(T(112)+.36,515,.72);
    k.go(arm-.69,'give','look',.72,{head:18});
    const [x,y]=k.handAt(),wound=glow(svg,x,y,47,{c0:'#ff7556',c1:'#953738',a:.87});
    show(wound,arm-.13,.38);sparkle(tl,svg,x,y,pain,{c:clay,r:27});
    k.face(tl,pain,'cry');k.shakeBody(tl,pain,.63,.37);
    const band=place(k,FIG18H.bandG(k.root,0,0),1,-9,1,-8);
    reach(mother,arm-.46,.82,x-2,y+6,{head:16,lean:31,hy:38,curv:5},2);
    reach(mother,pain-.22,.73,x-9,y-8);
    reach(mother,wrap+.03,.38,x-8,y-1);reach(mother,wrap+.41,.39,x+3,y-4);
    show(band,wrap+.31,.44);hide(wound,wrap+.21,.6);
    mother.motion(wrap+.89,.63,{a1:44,e1:43,a2:38,e2:48,head:14,lean:22});
    k.face(tl,wrap+.59,'smile');k.go(wrap+1.26,'carry','smile',.71);
    mother.go(wrap+1.6,'relax','smile',.75);
    move(hurt,soul-.29,.44,{opacity:1});k.go(soul-.16,'think','sad');
    const light=sun(320,153,soul+.21,154);
    k.turn(tl,soon-1.28,-1,.5);k.go(soon-.86,'kneelPray','content',.88);
    mother.go(soon-.33,'kneelPray','content',.89);
    move(light,soon-.49,1.39,{x:135,y:79});hide(hurt,soon,.81);
  });

  // 波涛渐退，显出校门。送行的人仍在原位，贽仪从他手中交到老师手里。
  sequence(121,123,'第十六章 · 人世间习俗的洪流',({svg,back,tl,T,end,actor,kid,show,hide,move,note})=>{
    const shore=332,edge=group(back),water=group(back);
    ground(svg,43,943,shore);line(edge,'M454 332 l19 42 -30 39 4 39');
    const river=FIG24H.riverG(water,456,939,392,4);
    on(river.g);river.flow(tl,0,end,44);
    const wave=on(FIG24H.bigWaveG(water,766,392,182,227));
    move(wave,.01,1.67,{x:44,y:-12,repeat:5,yoyo:true});
    const m=actor(125,217,1,{y:shore,dress:true,face:'smile'});
    const p=kid(234,155,1,{y:shore,face:'look'});
    const gift=T(122,'贽仪'),cast=T(122,'投入'),fee=T(123,'学费'),pay=T(123,'交了'),send=T(123,'送');
    p.walkTo(.08,305,1.04);p.go(T(121,'不是')+.44,'tense','worry',.58,{lean:-8});
    p.turn(tl,T(122)-.56,-1,.39);m.walkTo(.89,221,1.49);m.go(T(122)-.13,'carry','smile',.68,{head:9});
    const bag=place(m,FIG17H.purseG(m.root,0,13,.92));show(bag,gift-.73);
    m.go(gift-.59,'give','smile',.68);p.turn(tl,gift-.15,1);
    p.walkTo(cast-1.22,436,1.16);m.motion(cast-1.35,.39,{aw:.16,a1:28,e1:76});
    m.walkTo(cast-1.19,352,1.15);
    m.motion(cast-.45,.61,{lean:15,head:9,a2:71,e2:6});
    p.go(cast-.19,'up','wow',.46,{head:-12});
    const mask=mk('clipPath',{id:'waterline'+svg._uid},svg.querySelector('defs'));
    mk('rect',{x:0,y:-250,width:1040,height:642},mask);
    p.outer.setAttribute('clip-path','url(#'+mask.id+')');
    p.to(tl,cast-.13,.46,{x:508,lean:11},'sine.in');p.to(tl,cast+.33,.61,{x:594,lean:16},'sine.out');
    p.to(tl,cast-.13,.23,{y:316},'power1.out');p.to(tl,cast+.1,.72,{y:497},'power1.in');
    const splash=FIG25H.splashG(svg,576,389,1.14);POP(tl,splash,cast+.61,.3);hide(splash,cast+1.07);
    p.to(tl,cast+.82,.46,{y:460,x:612,lean:4},'sine.out');p.face(tl,cast+.61,'worry');
    p.motion(cast+1.28,.74,{x:661,y:478,head:-12});p.gesture(tl,cast+.79,1.73,.65,1.6);
    m.go(cast+.49,'tense','worry',.63,{head:19,lean:11});
    // 一幅画的两层意思：波浪的边界成为校门的台阶，保留孩子和同行的大人。
    hide([edge,water],fee-.29,1.51);
    const school=schoolG(back,834,shore,239,195);show(school,fee+.06,1.26);
    note(497,44,'贽仪（zhì yí） · 这里指学费',fee-.55,27);
    p.motion(fee-.42,1.32,{y:shore,x:677});p.go(fee-.39,'stand','look',1.26);
    p.turn(tl,fee+1.05,-1,.38);
    const master=actor(509,218,-1,{beard:true,enter:fee+.55,y:shore,face:'neutral'});
    m.go(fee+.63,'carry','smile',.72,{head:6});hearts(tl,svg,403,153,T(123,'爱他们')-.21,2,{s:12});
    const [x,y]=reach(m,pay-.63,.68,429,201,{lean:14,head:11,a2:52,e2:55});
    reach(master,pay-.58,.64,x,y,{lean:14,head:9,a2:42,e2:54});
    const received=place(master,FIG17H.purseG(master.root,0,13,.92));
    show(received,pay+.06,.12);hide(bag,pay+.06,.12);
    p.nod(tl,pay,1,9,.31);
    master.go(pay+.29,'carry','smile');master.nod(tl,pay+.89,1,6,.31);master.fade(tl,send-.74,.42,.69);
    m.go(pay+.27,'relax','smile',.59,{head:6});m.go(send-.69,'point','neutral',.73,{head:8});
    p.walkTo(send-.87,834,1.86);p.fade(tl,send+.43,.08,.61);
  },false);

  // 握笔和落墨共用手腕坐标。末尾在同样的位置重现书桌，然后成为讲台。
  function writing({svg,back,tl,show,kid},x,h){
    const p=kid(x,h,1,{pose:'sit',face:'look'}),page=group(back);
    const floor=Y-Math.round(h*.413),edge=x+Math.round(h*.217);
    chair(page,p,x,Y);desk(page,edge-12,edge+131,floor+6,Y);line(page,'M'+edge+' '+floor+' h110',PAPER,3);
    const pen=place(p,line(p.root,'M-6 12 L16 -21 M7 -9 Q15 -34 34 -33 Q26 -14 7 -9',GOLD,2.4,'#886e43'));
    const write=(t,n,dt)=>{
      for(let j=0;j<n;j++){
        const x0=edge+5+j*4,when=t+j*dt;
        reach(p,when,dt*.57,x0+4,floor-12,{lean:15+j*1.9,head:9-j*.82,a2:64,e2:21});
        reach(p,when+dt*.57,dt*.43,x0+3,floor-16,{lean:14+j*1.85,head:10-j*.82});
        show(line(page,'M'+(x0-5)+' '+(floor-3)+' l3 -3 2 3',GOLD,1.47),when+dt*.35,.12);
      }
    };
    return {p,page,pen,write};
  }
  sequence(124,126,'第十七章 · 作文',ctx=>{
    const {svg,tl,T,actor,kid,hide,note,show,move}=ctx;
    const {p,page,pen,write}=writing(ctx,355,224);
    const teacher=actor(151,259,1,{beard:true,face:'smile'});
    const question=T(124,'题目'),start=T(124,'写'),troy=T(124,'特洛伊'),port=T(124,'意大利'),anger=T(124,'又气');
    const best=T(125,'最好'),cheers=T(125,'满堂'),turn=T(126),cloud=T(126,'烟云');
    teacher.go(.64,'point','look',.69,{head:7});teacher.talk(tl,1.12,1.39,'talk','neutral');
    p.motion(.21,.71,{head:-17,lean:-7,a1:31,e1:73,a2:18,e2:66});p.nod(tl,question-.35,1,8,.28);
    show(pen,start-.34,.47);reach(p,start-.47,.51,409,316,{lean:16,head:8,a2:62,e2:16});write(start+.1,3,.42);
    p.go(troy-.62,{lean:4,head:-15,a1:84,e1:43},'look',.52);
    const vision=group(svg),ship=shipG(vision,604,344,1.17),coast=wallsG(vision,864,347,126,72);
    note(757,115,'朱诺的怒话',T(124,'朱诺')-.21,29,GOLD,vision);
    show(ship,troy-.37);show(coast,troy+.17);
    const water=FIG18H.seaG(vision,557,795,353,2,WATER);show(water.g,troy-.39);FIG18H.bob(tl,water.ws,troy,best,3);
    move(ship,troy-.14,port-troy+.89,{x:142});
    move(ship,troy,.66,{rotation:4,svgOrigin:'604 344',repeat:5,yoyo:true});
    note(856,399,'意大利',port-.11,23,blue,vision);
    reach(p,troy+.39,.53,410,316,{lean:17,head:8});write(troy+.94,4,.36);
    p.face(tl,anger,'angry');steam(tl,svg,365,222,anger,1.49);write(anger+.05,5,.35);
    teacher.go(anger,'think','look');hide(pen,best-.86,.44);hide(vision,best-.79,.78);
    p.go(best-.82,'stand','grin',.91,{a1:45,e1:54,a2:39,e2:61});hide(page,best-.61,.8);
    const scroll=place(p,scrollH(p.root,65,47),2,2,-5);show(scroll,best-.43,.46);
    const prize=crown(p.headG,0,-p.HR-10,1.05);POP(tl,prize,best);
    p.go(cheers-.39,'pointUp','happy',.66,{a2:42,e2:61,head:-8});
    p.talk(tl,cheers+.24,1.16,'talkh','grin');p.nod(tl,cheers+1.54,1,9,.33);
    [teacher,...[585,731,864].map((x,i)=>kid(x,168+i*8,-1,{c:i===1?blue:PAPER,hair:i!==1,enter:cheers-.68+i*.09}))]
      .forEach((q,i)=>{
        const t=cheers+i*.084,x=q.cur.x+q.cur.f*q.H*(i?.194:.227),y=Y-q.H*(i?.569:.677);
        q.go(t-.52,'carry','happy',.45,{head:-8});q.nod(tl,t,2,6,.26);
        for(let j=0;j<5;j++){
          const beat=t+j*(.37+i*.014),cy=y+3*Math.sin(j);
          reach(q,beat-.08,.14,x,cy-17);reach(q,beat-.08,.14,x,cy+15,{},2);
          reach(q,beat+.06,.17,x,cy-1);reach(q,beat+.06,.17,x,cy+1,{},2);
          if(j===1||j===3)sparkle(tl,svg,x,cy,beat+.22,{r:14});
        }
        q.fade(tl,turn-.47+i*.13,.08,.85);
      });
    p.go(turn-.38,'stand','neutral',.74,READ);p.motion(turn+.45,.86,{head:4,lean:4});
    const drift=group(svg);
    for(let j=0;j<4;j++){
      const x=356+j*16,y=155-(j%2)*19;
      const curl=line(drift,'M'+x+' '+y+' q16 -19 40 -7 t45 -5',PAPER,2.2);
      show(curl,cloud-1.03+j*.12,.57,.68);
      move(curl,cloud-.91+j*.11,1.44,{x:101+j*17,y:-39-j*5});
    }
    hide(prize,cloud-.99,.67);hide(drift,cloud+.18,.72);
    p.motion(cloud-1.07,.86,{head:-22,a1:80,e1:27});p.face(tl,cloud-.51,'worry');p.go(cloud+.19,'bow','sad',.75,{a2:35,e2:63});
  });

  // 从好书、好故事与朋友之间的分享，到把它们抬得过高。目光和书一起上移。
  sequence(138,140,'爱的次序',({svg,tl,T,actor,show,hide,move,note,sun})=>{
    const p=actor(222,276,1,{face:'look'});
    p.walkTo(.06,355,1.42);
    const read=T(138,'读书'),tale=T(138,'故事'),speak=T(138,'口才'),friend=T(138,'朋友');
    const book=place(p,bookH(p.root,1.16),2,1,-5);
    p.go(read-.68,'stand','content',.69,READ);show(book,read-.49);p.nod(tl,read+.09,1,8);
    const ship=show(shipG(svg,503,154,1.09),tale-.38);move(ship,tale-.31,2.51,{x:134});hide(ship,friend-.48,.78);
    p.go(tale-.08,'pointUp','smile',.67,{a2:53,e2:58,head:-11});p.talk(tl,speak-.23,1.05,'talkh','happy');
    const other=actor(782,251,-1,{enter:speak-.4,face:'smile',c:blue});
    other.walkTo(speak-.18,559,1.67);
    reach(p,friend-.49,.64,448,255,{lean:11,head:9,a1:72,e1:21},2);
    reach(other,friend-.36,.6,492,259,{lean:8,head:11,a2:48,e2:62});
    other.face(tl,friend,'happy');other.nod(tl,friend+.31,1,7);hearts(tl,svg,477,222,friend,2,{s:12});
    const order=T(139,'次序'),out=T(139,'神以外'),create=T(139,'受造'),put=T(139,'放在');
    const light=sun(663,114,order-.41,120);
    other.fade(tl,order-.59,0,.89);
    p.go(order-.66,'stand','look',.71,{...READ,head:-15});p.motion(order+.22,.71,{head:-22,lean:-5});
    p.motion(out-.31,.44,{aw:.14,head:7,lean:5});p.walkTo(out,574,1.71);
    p.go(create-.74,'give','smile',.79,{lean:16,head:12,aw:1,a1:55,e1:8,a2:49,e2:13,hy:18});
    p.motion(put-.69,.59,{hy:4,lean:16,head:-7,a1:78,e1:28,a2:72,e2:32});
    reach(p,put-.1,.69,638,153,{lean:12,head:-27});reach(p,put-.1,.69,620,148,{},2);
    move(light,put-.48,1.13,{opacity:.18});
    const caption=note(812,170,'受造之物',put+.12,29);
    hide([caption,book,light],T(140)-.07,.72);
    const left=['快乐','荣耀','真理'],right=['痛苦','耻辱','错谬'];
    p.go(T(140)-.44,'stand','look',.52);p.turn(tl,T(140)-.11,-1,.38);
    const divider=line(svg,'M302 134 v231',wood,1.55);show(divider,T(140),.67,.45);
    // 同一行从追求到后果，先出现左边，再显示右边，前一行不消失。
    [164,250,336].forEach((y,i)=>{
      const t=T(140,left[i]),to=T(140,right[i]);
      note(187,y,left[i],t-.19,32);note(416,y,right[i],to-.17,32,clay);
      p.go(t-.22,'point','look',.56,{head:-14+14*i,a1:109-23*i,lean:5});
      p.go(to-.28,['tense','face','bow'][i],i===0?'worry':'sad',.49,{head:8+4*i});
    });
  });

  // 牵手和相拥：每帧以另一人的实际关节定位，不会因为呼吸和俯身脱开。
  function contact(anchors,p,hand,from,until,where,blend=.31){
    anchors.push(t=>{
      if(t<from||t>until)return;
      const f=Math.min(1,(t-from)/blend,(until-t)/blend),w=f*f*(3-2*f);
      const s=p.st,g=p.geom(s),[sx,sy]=p.at(g.sh,s),[x,y]=where(t);
      const {wr,el}=g.arms[hand-1],a=Math.hypot(el[0]-g.sh[0],el[1]-g.sh[1]),b=Math.hypot(wr[0]-el[0],wr[1]-el[1]);
      const dx=(x-sx)/s.f/s.sc,dy=(y-sy)/s.sc;
      const bend=Math.acos(Math.min(1,Math.max(-1,(dx*dx+dy*dy-a*a-b*b)/(2*a*b))));
      const angle=Math.atan2(dx,dy)-Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend));
      const shoulder='a'+hand,elbow='e'+hand;
      const old=[s[shoulder],s[elbow]],walk=s.walk*s.aw;
      s[shoulder]+=w*(angle*180/Math.PI+(hand===1?1:-1)*24*walk*Math.cos(s.ph)-old[0]);
      s[elbow]+=w*(bend*180/Math.PI-10*walk-old[1]);
      p.draw();
      // 下一只手要在第一只手已经就位的基础上重画；时间轴上的原始角度在本帧结束时复原。
      return ()=>{s[shoulder]=old[0];s[elbow]=old[1]};
    });
  }
  // 路十五章的比喻。只画故事里站在家门口等候的老人和儿子。
  // 回到「回到神那里」的讲解时，老人与家舍一起退到画外，仍沿用原片的光。
  sequence(159,161,'',({svg,back,tl,T,actor,show,hide,move,sun,anchors})=>{
    const leave=T(159,'小儿子'),spend=T(159,'家产'),empty=T(159,'光了'),home=T(159,'回家'),far=T(159,'相离还');
    const see=T(159,'看见'),run=T(159,'跑'),hug=T(159,'抱'),kiss=T(159,'连连');
    const house=on(homeG(back,111,Y,1.77));
    const father=actor(245,267,1,{beard:true,pose:'relax',face:'neutral',c:'#e7c68e'});
    const son=actor(367,221,1,{hair:true,pose:'carry',face:'smile',extra:{aw:.17}});
    const bag=place(son,FIG17H.purseG(son.root,0,0,1.16),1,0,13);
    show(bag,.09);
    son.motion(.42,.7,{a1:64,e1:52,head:8,lean:6});son.nod(tl,1.26,1,8,.31);
    father.go(.64,'give','smile',.91);father.go(leave-.84,'wave','worry',.71);
    father.waveHand(tl,leave-.14,1.19,.43,1.33);
    son.go(leave-.66,'carry','grin',.63,{head:-11,aw:.17});
    son.walkTo(leave-.29,787,spend-leave+.28,{stride:71});
    father.go(spend-.81,'relax','sad',.85,{head:8});move([father.outer,house],spend-.89,1.19,{opacity:.3});
    son.go(spend-.21,'give','happy',.44,{aw:.07});
    const [cx,cy]=son.handAt();
    for(let i=0;i<6;i++){
      const at=spend+.19+i*.082,coin=coinG(svg,cx,cy+11,8.6);
      show(coin,at,.08);move(coin,at,.66,{y:Y-cy-22},'power1.in');
      move(coin,at,.81,{x:(i%2?1:-1)*(13+i*8)},'none');
      move(coin,at+.66,.41,{opacity:0,y:Y-cy-14},'bounce.out');
    }
    hide(bag,empty+.09,.29);son.go(empty+.11,'shrug','wow',.42);
    son.go(empty+.58,'bow','tired',.46,{head:9});son.go(home-.07,'stand','sad',.49,{head:16,lean:7,aw:1});
    son.walkTo(home+.06,557,3.59,{stride:52});
    house.lit(tl,far-.45);move([father.outer,house],far-.49,1.09,{opacity:1});
    father.go(far-.02,'think','look',.72,{head:-6});
    // 先辨认远方的人，再抬手遮眼、前倾、迈开步子。
    father.go(see-1.13,'stand','look',.61,{lean:12,head:-16,a1:82,e1:91,a2:-6,e2:30});
    father.go(see-.21,'reach','wow',.57,{lean:14,head:-8});
    father.motion(run-.58,.34,{lean:11,aw:1.12,a1:37,e1:41,a2:-31,e2:62,head:-5});
    father.walkTo(run-.38,475,1.34,{stride:73});
    father.face(tl,run-.22,'happy');son.go(see+.22,'stand','look',.66,{head:-10});
    // 儿子先抬头，等老人到身前才伸手。脚站稳后，两人的手分别落在颈项和背上。
    father.go(hug-.43,'give','smile',.69,{head:3,lean:10,a1:90,e1:12,a2:60,e2:29});
    son.go(hug-.33,'carry','wow',.68,{a1:69,e1:15,a2:57,e2:31,head:-6});
    father.motion(hug+.19,.54,{lean:11,head:6,hy:10,curv:1.4,a1:51,e1:59,a2:41,e2:63});
    son.go(hug+.27,'hug','content',.69,{lean:7,head:-8,a1:47,e1:59,a2:53,e2:43});
    father.face(tl,hug+.45,'content');son.blush(tl,hug+.38,.7);
    const point=(p,k,x,y)=>()=>{
      const pos=p.at(p.geom(p.st)[k],p.st);return [pos[0]+x,pos[1]+y];
    };
    const release=T(160)+.84;
    contact(anchors,father,1,hug-.07,release,point(son,'neck',6,3),.39);
    contact(anchors,father,2,hug+.08,release,point(son,'sh',5,22),.35);
    contact(anchors,son,1,hug+.26,release,point(father,'sh',-3,38),.37);
    contact(anchors,son,2,hug+.37,release,point(father,'sh',-1,23),.42);
    // 两下轻轻低头，父亲的下巴贴近额头，脚下不滑移。
    father.motion(kiss-.34,.32,{head:1,hy:7});
    for(let j=0;j<2;j++){
      const t=kiss-.02+j*.58;
      father.motion(t,.27,{head:10,lean:12,hy:11});
      father.motion(t+.27,.29,{head:2,lean:11,hy:8});
    }
    son.motion(kiss,.68,{head:-5});hearts(tl,svg,523,174,hug+.57,2,{s:12,life:1.1});
    hide([house,father.outer],T(160)-.16,.72);
    const pivot=T(160,'转过身'),steps=T(160,'不用走'),memory=T(161,'婴儿'),ask=T(161,'凭什么');
    const light=sun(283,215,T(160)+.15,163);
    son.go(T(160)+.39,'stand','neutral',.73,{head:7});son.turn(tl,T(160)+.61,1,.48);
    son.go(steps,'point','look',.61,{a1:84,head:-7});son.go(steps+.96,'stand','sad',.67,{head:9});
    son.turn(tl,pivot-.23,-1,.62);son.go(pivot+.27,'open','smile',.81,{head:-13});
    move(light,pivot-.11,1.32,{x:98,y:7});
    const thought=bubble(svg,798,147,254,155,594,228,{kind:'think',c:blue});
    const b=baby(thought.inner,{x:758,y:138,rot:12,r:25,face:'frown'});
    POP(tl,thought,memory-.41);b.flail(tl,memory+.1,1.43,.71);b.face(tl,memory+.36,'angry');
    son.go(memory-.59,'cross','sad',.76);hide(thought,ask-.34);
    son.go(ask-.23,'shrug','look',.77,{head:-11});
  });

  // 莫尼卡牵孩子走过这一段路。放开手以后，儿子继续走，她留在原地祷告。
  sequence(165,168,'',({svg,tl,T,actor,kid,note,sun,move,show,hide,anchors})=>{
    const name=T(165,'莫尼卡'),husband=T(166,'丈夫'),pray=T(166,'祷告'),lead=T(166,'带到');
    const stay=T(167,'一直'),son=T(168,'儿子'),tears=T(168,'眼泪');
    const mother=actor(337,246,1,{dress:true,veil:true,face:'smile',pose:'carry'});
    const k=kid(510,166,-1,{face:'happy'});k.hop(tl,.18,12,2);k.walkTo(.87,425,1.07);
    mother.go(.38,'reach','smile',.68,{head:17});mother.motion(name-.14,.61,{lean:13,head:13});
    const label=note(336,117,'莫尼卡',name-.28,27,PAPER);
    contact(anchors,mother,1,name-.21,husband-.24,()=>{const [x,y]=k.headAt(k.st);return [x-6,y-k.HR]},.42);
    k.nod(tl,name+.67,1,8,.32);
    const dad=actor(143,259,1,{face:'neutral',beard:true,c:blue,enter:husband-.66,pose:'cross'});
    dad.turn(tl,husband+.19,-1);mother.go(husband-.32,'stand','neutral');k.go(husband+.32,'think','look');
    mother.go(T(166,'品行')-.73,'bow','smile',.62);k.nod(tl,pray-.65,1,8);
    mother.go(pray-.48,'kneelPray','sleep',.72);k.go(pray-.16,'pray','content',.71);
    const light=sun(782,174,lead-.34,178,.58);
    hide(label,lead-.83);dad.fade(tl,lead-1.12,0,.93);
    mother.go(lead-1.06,'stand','smile',.72,{aw:.38});k.turn(tl,lead-.91,1,.46);
    k.go(lead-.58,'relax','smile',.48,{aw:.26});mother.walkTo(lead-.32,529,2.42);k.walkTo(lead-.32,612,2.42);
    const meet=()=>[mother.st.x*.39+k.st.x*.61,Y-115+mother.st.walk*2*Math.sin(mother.st.ph)];
    const part=T(167,'几句话');
    contact(anchors,mother,1,lead-.62,part+.32,meet,.41);contact(anchors,k,2,lead-.58,part+.32,meet,.4);
    mother.motion(T(167)+.55,.62,{head:14,lean:7});k.nod(tl,part-.69,1,8,.33);
    k.go(part+.08,'relax','smile',.71,{aw:1});k.walkTo(part+.62,873,3.27);
    mother.go(part+.14,'reach','smile',.82,{head:6,a1:69,e1:11,a2:31,e2:72});
    k.fade(tl,stay+.62,0,1.29);mother.go(stay-.42,'kneelPray','content',1.17,{head:0});
    move(light,stay+.13,1.73,{opacity:.26});
    const lamp=lampG(svg,681,408,1.32);show([lamp,lamp.gl],stay+.22,1.09);
    move(lamp.flame,stay+.46,.29,{scaleY:.76,svgOrigin:lamp.fl.join(' '),repeat:18,yoyo:true});
    mother.motion(T(168)-.07,1.23,{head:-22,lean:2,a1:54,e1:83,a2:56,e2:79});
    mother.go(son-.77,'kneelPray','sad',1.03);mother.tears(tl,son-.08,1.88);
    mother.go(tears-.56,'kneelPray','sleep',.89,{head:24,lean:12});
  });

  // 与第十七章同一张课桌、同一支笔。赞许的冠冕退去，稿页留下，成为讲道时的书页。
  sequence(174,176,'口才换了主人',ctx=>{
    const {svg,tl,T,show,hide,move,actor,say,sun}=ctx;
    const {p,page,pen,write}=writing(ctx,355,224);
    const anger=T(174,'怒话'),best=T(174,'最好'),talent=T(175,'口才'),change=T(175,'换了');
    const sermon=T(176,'讲道'),pages=T(176,'留下来');
    p.motion(.01,.14,{head:17,lean:13});write(.18,5,.44);
    p.go(anger-.37,{head:1,lean:9},'angry',.53);p.shakeBody(tl,anger+.14,.62,.61);
    say(573,153,403,247,'！',anger-.18,best+.62,'shout',clay);
    p.go(best-.19,{head:-7},'grin',.51);const prize=crown(p.headG,0,-p.HR-7,.89);
    POP(tl,prize,best+.19);p.talk(tl,talent-.87,1.12,'talk','neutral');
    p.motion(talent-.43,.72,{a2:96,e2:32,head:-8});
    const light=sun(624,146,change-1.23,167);hide(prize,change-1.01,.68);
    p.motion(change-1.02,.72,{head:-19,a2:113,e2:14});hide(pen,change-.74,.54);
    p.go(change-.47,'pray','content',.95);
    const turn=T(176),bishop=actor(355,264,1,{beard:true,mitre:true,pose:'pray',face:'content',enter:turn-.34});
    hide([p.outer,page],turn-.4,.71);hide(light,turn+.07,1.29);
    show(podiumG(svg,378,532,304,Y),turn-.49,.84);
    show(openBookG(svg,454,277,1.31),turn-.23,.94);
    bishop.go(turn+.38,'stand','neutral',.83,READ);bishop.go(sermon-.84,{head:-5,a1:85,e1:37},'smile',.84);
    bishop.talk(tl,sermon-.38,pages-sermon+.25,'talk','smile');bishop.gesture(tl,sermon-.2,pages-sermon+.11,.53,.94);
    [655,761,872].forEach((x,i)=>{
      const q=actor(x,185+i*9,-1,{pose:'sitFloor',c:i===1?blue:PAPER,dress:i===1,veil:i===1,enter:turn+.45+i*.19});
      q.go(sermon-.61+i*.21,{head:-16},'look');q.nod(tl,sermon+.43+i*.24,1,7,.29);
    });
    bishop.motion(pages,.71,{head:6,a1:44,e1:63});bishop.nod(tl,pages+.89,1,7,.35);
    for(let i=0;i<8;i++)show(scrollG(svg,184+(i%3)*3,408-i*19,87,22),pages+.09+i*.21,.37);
  });

  // 两种念头在同一位回忆者的左右出现。两个气泡退去后，写字的人亲自起身祷告。
  sequence(190,193,'',({svg,back,tl,T,actor,kid,show,hide,move,note,sun})=>{
    const recall=T(190,'回忆'),turn=T(191,'回头'),beauty=T(191,'美化'),pride=T(191,'想当年');
    const regret=T(191,'后悔'),wish=T(191,'早知道'),third=T(192,'第三种'),pray=T(192,'对着');
    const envy=T(193,'吃奶'),admit=T(193,'承认'),trust=T(193,'不绝望'),road=T(193,'歪路'),hand=T(193,'神的');
    const p=actor(467,262,1,{beard:true,pose:'sit',extra:FIG20H.WRITE20});
    const furniture=group(back);
    chair(furniture,p,467,Y);
    const [x,y]=p.handAt();
    desk(furniture,x-29,x+88,y+18,Y);on(openBookG(furniture,x+17,y+3,.91));
    const pen=place(p,line(p.root,'M-6 11 L16 -20 M8 -8 Q14 -34 33 -32 Q24 -14 8 -8',PAPER,2.38,'#725835'));
    move(p.st,.13,.33,{a1:44,e1:67,head:21,repeat:5,yoyo:true,onUpdate:p.draw});
    p.motion(recall-.54,.82,{head:-8,lean:-6,a1:73,e1:58});hide(pen,recall+.09);
    p.go(recall+.67,{a1:28,e1:142,a2:16,e2:88,head:6,lean:0},'look',.74);
    const question=note(498,54,'怎样回忆自己的过去？',recall-.35,30,PAPER);
    p.motion(turn-.19,.84,{head:-18,lean:-9});p.nod(tl,T(191,'两种')-.51,2,8,.29);hide(question,beauty-.65);
    const left=bubble(svg,205,176,288,252,429,230,{kind:'think',c:GOLD});
    const right=bubble(svg,803,176,279,247,505,235,{kind:'think',c:blue});
    const boy=kid(205,134,1,{parent:left.inner,y:273,face:'smile',pose:'carry'});
    const award=crown(boy.headG,0,-boy.HR-5,.76);
    const younger=kid(765,131,1,{parent:right.inner,y:268,face:'tired',pose:'bow'});
    on(scrollG(right.inner,854,243,56,37));
    p.turn(tl,beauty-.96,-1,.48);POP(tl,left,beauty-.42,.62);
    p.go(beauty-.11,{head:-17,lean:3},'grin');boy.go(beauty+.09,'open','happy');POP(tl,award,pride-.18);
    boy.hop(tl,pride+.43,9);p.nod(tl,pride+.46,2,7,.28);
    const once=note(210,379,'想当年……',pride-.22,28);
    move([once,left],regret-.89,.66,{opacity:.38});p.turn(tl,regret-.78,1,.49);
    POP(tl,right,regret-.32,.67);p.go(regret-.16,{lean:4,head:4},'worry');
    younger.go(regret+.14,'face','cry');younger.tears(tl,wish+.11,1.42);
    const ifOnly=note(799,379,'早知道……',wish-.19,28,blue);
    p.go(wish+.45,{lean:14,head:17,a1:28,e1:145,a2:21,e2:77},'sad',.84);
    hide([left,right,once,ifOnly],T(192)-.53,.83);
    hide(furniture,third-.56,.84);p.go(third-.54,'stand','neutral',1.06,{head:-8});
    const label=note(536,69,'对着神回忆',pray-.13,32);
    p.go(pray-.28,'pray','content',.91);p.nod(tl,T(193)-.54,1,8,.32);
    const memory=bubble(svg,756,196,289,191,512,178,{kind:'think',c:blue});
    const infant=baby(memory.inner,{x:696,y:178,rot:19,r:28,face:'frown'});
    POP(tl,memory,envy-.81);infant.face(tl,envy+.19,'angry');infant.flail(tl,envy+.26,1.53,.87,2.17);
    p.go(envy-.61,'cross','sad',.78,{head:4});p.go(admit-.62,'bow','sad',.77);
    hide([memory,label],trust-.71,.72);p.go(trust-.47,'kneelPray','neutral',.86);
    const winding=line(back,'M878 260 Q888 309 758 321 T708 376 Q849 408 519 422',wood,3.15);
    show(winding,road-.82,.82);
    const glow=sun(875,266,road-.96,118);p.go(road-.45,{head:-22,lean:-3},'look',.72);
    move(glow,road-.45,.94,{x:-180,y:69});move(glow,road+.49,.62,{x:-137,y:105});
    move(glow,hand-.58,1.23,{x:-356,y:44,scale:1.42,svgOrigin:'875 266'});
    p.go(hand-.43,'kneelUp','smile',.83);
  });
})();
