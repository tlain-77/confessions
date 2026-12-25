// 卷一总结  ·  第五部分与尾声
// 继续沿用 fig.js 的关节、步态与表情。章节下标来自 s34.json，动作跟随本次口播。
// 浪子归家时只画迎向浪子的光，神不以形象或局部肢体出现。
(() => {
  const {mk, text, GOLD, PAPER, CORAL, WATER} = window.AH;
  const {person, baby, ground, glow, sparkle, bubble, POP, rgba, chair, desk, POSE} = window.FIG;
  const {heartG, sprout, bibleG, crown} = window.FIG13H;
  const {heartGold, rodG} = window.FIG16H;
  const {bookG, openBookG, scrollG, coinG, purseG, wheatG, sackG, podiumG, basinG, held} = window.FIG17H;
  const {beamG, seaG, bob, potG, wheelG, spinIt, dropG} = window.FIG18H;
  const {shipG, scrollH, bookH, READ, WRITE20, LIGHT, SOFT, WOOD, GREEN, COOL} = window.FIG20H;
  const {magH, flyG, crossG, homeG, tabletsG, lampG, treeG, pigG, troughG, fenceG, sayB} = window.FIG22H;
  const {shackleG, breakChain} = window.FIG24H;
  const Y = 422, sky = '#bdd2df', clay = '#cd8f77';
  const line = (g, d, stroke=WOOD, w=2.4, fill='none', op=1) =>
    mk('path', {d, stroke, 'stroke-width':w, fill, 'stroke-linecap':'round', 'stroke-linejoin':'round', opacity:op}, g);

  // 从肩到腕的两段反解。走路时仍用原片的腿和重心，手要真正牵住、托住或抓住。
  // 只在接触的那几秒接管手臂，松手前回到原本的摆臂轨迹。
  function touch(p,hand,t0,t1,at,blend=.25) {
    const a='a'+hand,e='e'+hand;
    p._contacts.push(t=>{
      if(t<t0||t>t1)return;
      const v=Math.min(1,(t-t0)/blend,(t1-t)/blend),opacity=v*v*(3-2*v);
      const s=p.st,g=p.geom(s),[sx,sy]=p.at(g.sh,s),[wx,wy]=at(t);
      const xx=(wx-sx)/s.f/s.sc,yy=(wy-sy)/s.sc;
      const u=Math.hypot(g.arms[0].el[0]-g.sh[0],g.arms[0].el[1]-g.sh[1]);
      const w=Math.hypot(g.arms[0].wr[0]-g.arms[0].el[0],g.arms[0].wr[1]-g.arms[0].el[1]);
      const bend=Math.acos(Math.max(-1,Math.min(1,(xx*xx+yy*yy-u*u-w*w)/(2*u*w))));
      const shoulder=(Math.atan2(xx,yy)-Math.atan2(w*Math.sin(bend),u+w*Math.cos(bend)))*180/Math.PI;
      const origA=s[a],origE=s[e],sign=hand===1?-1:1;
      s[a]+=opacity*(shoulder-sign*s.walk*s.aw*24*Math.cos(s.ph)-origA);
      s[e]+=opacity*(bend*180/Math.PI-s.walk*s.aw*10-origE);
      return ()=>{s[a]=origA;s[e]=origE;};
    });
  }
  // 所有动作的时刻都在本镜头内。把道具编入小人的手臂，而不是让人和道具各自做位移。
  function scene(first, title, bg, tell, floor=true) {
    window.chapter29(first, title, bg, ({tl, svg, T, end}) => {
      const cast=[];
      const back=mk('g',{},svg);
      const dur = d => Math.max(.05,d);
      const move = (g,t,d,props,ease='sine.inOut') => {
        tl.to(g,{...props,ease,duration:dur(d)}, Math.max(t,0)); return g;
      };
      const show = (g,t=0,d=.52,opacity=1) => {
        gsap.set(g,{opacity:0}); move(g,t,d,{opacity}); return g;
      };
      const hide = (g,t,d=.45) => move(g,t,d,{opacity:0});
      const word = (t,x,y,txt,c=GOLD,s=29) => {
        const e=text(svg,x,y,txt,{c,s,font:'LXGW WenKai',wt:400,ls:'0.075em'});
        e.setAttribute('paint-order','stroke');
        e.setAttribute('stroke','#171411');e.setAttribute('stroke-opacity','.55');
        e.setAttribute('stroke-width','2');e.setAttribute('stroke-linejoin','round');
        gsap.set(e,{y:9}); show(e,t,.56); move(e,t,.7,{y:0},'power2.out'); return e;
      };
      const sun = (x,y,t=0,r=165,a=.68) => {
        const g=glow(back,x,y,r,{a:a*.85,rays:14,ray:.112});
        show(g,t,1.1);
        if (end>t+1.6) move(g,t+1,dur(end-t-1),{scale:1.105,rotation:8,svgOrigin:x+' '+y});
        return g;
      };
      const heart = (t,x,y,s=20) => {
        const g = heartGold(svg,x,y,s);
        POP(tl,g,t,.55); sparkle(tl,svg,x,y,t+.25,{r:s*1.9});
        move(g,t+.84,.58,{scale:1.105,svgOrigin:g._o,yoyo:true,repeat:Math.max(1,Math.floor((end-t-.85)/.58))});return g;
      };
      const actor = (x,h=258,opts={}) => {
        const {parent=svg,pose='stand',extra={},f=1,appear=0,y=Y,...config}=opts;
        const p = person(parent,{x,h,f,y,...config});
        p._contacts=[];cast.push(p);
        p.pose(tl,0,pose,.001,extra);
        // 专注时偶尔眨眼。每人错时，保留原片的笑、哭、闭眼。
        const pupils=['neutral','smile','grin','sad','angry','frown','talk','talkf','worry','shout']
          .flatMap(k=>[...p.faces[k].querySelectorAll('circle')]);
        for(let i=0,t=appear+1.32+(x%179)/86;t<end-.22;t+=3.06+((x+71*(++i))%161)/89){
          const eye={v:1};
          const update=()=>pupils.forEach(node=>node.setAttribute('transform','translate(0 '+(p.FC.ey*(1-eye.v)).toFixed(3)+') scale(1 '+eye.v.toFixed(3)+')'));
          tl.to(eye,{v:.11,duration:.072,yoyo:true,repeat:1,ease:'sine.inOut',onUpdate:update},t);
        }
        if(appear>0) p.show(tl,appear,.54);
        p.breathe(tl,0,end);
        p.p=(t,name,face,d=.66,add={})=>{
          // 身子发力之前先看向目标。手臂比头部稍晚抵达，肘部在末端轻轻收住。
          if(name){
            const key={...(typeof name==='string'?POSE[name](p):name),...add};
            const start=Math.max(.005,t);
            if(key.head!=null&&d>.39){
              p.to(tl,Math.max(.002,start-.09),d*.85,{head:key.head},'sine.inOut');
              delete key.head;
            }
            if(Object.keys(key).length)p.to(tl,start,d,key,'sine.inOut');
          }
          if(face) p.face(tl,t+.06,face,Math.min(.28,d*.48));
          return p;
        };
        p.w=(t,x,d,o={})=>{
          const len=Math.max(.45,d);
          // 小步加速、平稳迈步、缓收。短路程不用跑出长路程的步幅。
          const minSteps=Math.max(1,Math.round(len*1.65));
          const stride=Math.min(p.LEG*.59,Math.abs(x-p.cur.x)/minSteps);
          return p.walk(tl,Math.max(.01,t),x,len,{stride,...o});
        };
        p.say=(t,d,back='neutral',kind='talk')=>p.talk(tl,t,dur(d),kind,back);
        p.yes=(t,n=1,amp=10)=>p.nod(tl,t,n,amp,.25);
        p.beat=(t,d,a=.43)=>p.gesture(tl,t,dur(d),a,1);
        p.book=(at=0,size=.72,hand=1)=>{
          const b=bookH(p.root,size);p.hold(b,hand,0,-3);return show(b,at,.35);
        };
        return p;
      };
      const child = (x,h=192,opts={}) => actor(x,h,{kind:'child',hair:true,...opts});
      const reader = (x,h,opts={}) => {
        const p=actor(x,h,{pose:'sit',extra:WRITE20,...opts}), f=opts.f||1;
        const c=chair(svg,p,x,Y,f); svg.insertBefore(c,p.outer);
        const [px,py]=p.handAt();
        const e=desk(svg,px-48,px+64,py+8,Y); svg.insertBefore(e,p.outer);
        const bk=show(openBookG(svg,px,py+1,.83),opts.appear||0);
        if(opts.appear) show([e,c],opts.appear,.5,.85);
        const q=mk('g',{},p.root);
        line(q,'M-15,-28 L3,8 M-15,-28 Q-37,-54 -14,-44 L-4,-21 Z',PAPER,2,rgba(PAPER,.2));
        p.hold(q);
        let row=0;
        p.write=(time,len)=>{
          // 每次落笔都在书页上留下一小行墨迹，笔稍顿一下，再另起一行。
          const left=px-25+Math.floor(row/3)*31;
          const mark=line(svg,'M'+left+' '+(py-8+row%3*6)+' l18 2',LIGHT,1.7,'none',0);
          row=(row+1)%6;
          mark.setAttribute('stroke-dasharray','23');
          mark.setAttribute('stroke-dashoffset','23');mark.setAttribute('opacity','.75');
          move(mark,time+.17,Math.max(.2,len-.27),{attr:{'stroke-dashoffset':0}},'none');
          p.furniture.push(mark);
          const n=Math.max(1,Math.floor(len/.62));
          move(p.st,time,len/(n*2),{a1:43,e1:69,head:23,repeat:2*n-1,yoyo:true,onUpdate:p.draw});
        };
        p.tableTop=py+8;p.tableRight=px+64;
        p.pages=bk;p.pen=q;p.furniture=[bk,e,c];return p;
      };
      if(floor)ground(svg,38,962,Y,{a:.46});
      tell({svg,tl,T,end,move,show,hide,word,sun,heart,actor,child,reader});
      const attached=cast;
      if(attached.length)tl.eventCallback('onUpdate',()=>{
        for(const p of attached){
          const restore=p._contacts.map(cb=>cb(tl.time())).filter(Boolean);
          // 起身、屈膝时取脚尖与膝盖最低点，避免关节插值把脚送到地面以下。
          const s=p.st;
          if(s.fk>.0001 && s.fk<.9999){
            const sink=Math.max(0,...p.geom(s).legs.flatMap(l=>[l.ank[1],l.toe[1],l.knee[1]]));
            const jump=s.jump;
            s.jump+=sink;
            restore.push(()=>{s.jump=jump;});
          }
          if(restore.length){p.draw();restore.reverse().forEach(cb=>cb());}
        }
      });
      // 光柱置于人后，细线和面部不会被光束洗白。
      [...svg.children].filter(el=>el.firstElementChild?.tagName==='path'&&el.firstElementChild.getAttribute('fill')?.startsWith('url(#bm')).forEach(el=>back.appendChild(el));
    });
  }

  // 一张病历，拿开之后的动作是屈膝。下一镜开始走歪路。
  scene(143,'第五部分 · 神没有放手','prayer',({tl,svg,T,end,actor,show,hide,word,move,sun})=>{
    const g=sun(598,110,T(145,'祷告')-.35,198);
    const p=actor(427,285,{beard:true,face:'worry',pose:'think'});
    const paper=mk('g',{},p.root);
    mk('rect',{x:-5,y:-40,width:65,height:81,rx:5,stroke:sky,fill:'#25323a','stroke-width':2},paper);
    line(paper,'M20,-31 v17 M11.5,-22.5 h17',sky,4);
    line(paper,'M6,0 H48 M6,12 H36 M6,24 H46',sky,1.8);
    p.hold(paper);
    p.yes(.45);p.p(T(144),'carry','sad',.8,{head:17});
    const a=T(144,'病历'),b=T(145,'病历'),c=T(145,'祷告');
    show(paper,T(144)+.39,.43);
    p.p(T(144)+1.38,{lean:9,head:22,a1:39,e1:74},'worry',.64);
    p.yes(T(144)+2.09,1,6);
    const l=word(a,610,240,'病历',sky,33);
    p.p(a+.2,READ,null,.5);p.p(b,'give','neutral',.54);
    hide([l,paper],b+.2,.45);p.p(c-.56,'kneelPray','sleep',.66);
    p.p(c+.6,{head:-16,lean:-2,a1:60,e1:73,a2:55,e2:81},'content',.85);
  });
  scene(146,'','avenue',({tl,svg,T,end,child,move,sun,show})=>{
    const f=T(146,'神都'),lamp=sun(160,137,0,145,.47);
    const p=child(126,212,{face:'smile'});
    const points=[126,373,289,608],times=[0,f*.35,f*.6,f+.13];
    for(let i=1;i<4;i++){
      const t=times[i-1],d=times[i]-t,x=points[i];
      p.w(t,x,d);move(lamp,t,d,{x:x-126});
    }
    p.p(f*.42,{head:16},'worry',.4);
    p.p(f+.16,'kneel1','sad',.48,{lean:13,head:18});
    p.p(f+.7,'reachUp','look',.62);
  });
  scene(147,'第十章','dawn',({tl,svg,T,end,actor,move,show,word,sun,hide})=>{
    const p=actor(254,265,{beard:true,pose:'carry'});p.book(0,.79,2);
    const a=T(147,'对于罪'),b=T(147,'管理者'),c=T(148,'万物'),d=T(148,'不是'),e=T(148,'逃不出');
    p.p(.22,READ,'neutral',.55);p.yes(1.1);
    p.say(a,b-a+.78,'neutral');p.p(a+.15,{a1:43,e1:75,head:-7});p.beat(a+.7,1.6,.16);
    const l=word(a,643,213,'对于罪恶，你仅仅是',PAPER,28),l2=word(b,643,277,'管理者',GOLD,42);
    p.p(b,{a1:95,e1:7,head:-8},'neutral');
    hide([l,l2],c-.5);p.p(c,{a1:129,e1:8,head:-25},'look');
    sun(655,133,c-.35,185);
    const tree=treeG(svg,757,Y,191);show(tree.g,c,.85);tree.fruits.forEach((v,i)=>show(v,c+.35+i*.12));
    const boy=actor(560,176,{appear:d-.58,pose:'cross',face:'angry',hair:true});
    boy.p(d,'point','shout',.52);boy.shakeBody(tl,d+.36,.67);
    const spot=heartG(svg,560,314,16,{fill:'#3d2624',c:clay});show(spot,d+.38);
    p.p(d+.74,{a1:65,e1:29,head:13},'sad');hide(spot,e-.45);
    boy.p(e-.5,'bow','sad',.6);p.p(e,{a1:34,e1:67,head:4},'smile');
    show(beamG(svg,560,116,Y,201,.15),e-.52,.94);
  });
  scene(149,'第十二章','g_school',({tl,T,end,svg,actor,reader,show,hide,word,sun,move})=>{
    const adult=actor(705,282,{beard:true,f:-1,face:'frown'});
    const pupil=reader(349,231,{kind:'child',hair:true,face:'tired'});
    const rod=rodG(adult.root,107);adult.hold(rod,1,0,0,26);
    const a=T(149,'逼他'),b=T(149,'钱'),c=T(149,'偷懒'),d=T(150,'我的天主'),e=T(150,'有益'),f=T(151,'成全'),g=T(151,'管教');
    pupil.write(.1,Math.max(.7,a-.1));
    adult.w(.15,636,a+.3);adult.p(a+.25,'point','frown',.5,{lean:12});
    adult.say(a+.67,1.25,'frown','talkf');adult.yes(a+1.97);
    pupil.p(a+.9,{lean:-12,head:-23},'wow');pupil.sweat(tl,a+1);
    const thought=bubble(svg,759,89,230,99,669,163,{kind:'think',c:GOLD});
    gsap.set([purseG(thought.inner,714,92,1.12),crown(thought.inner,803,107,1)],{opacity:1});
    POP(tl,thought,b-.13);adult.p(b,{a1:24,e1:43,lean:-6,head:-8},'grin');
    hide(pupil.pen,c-.62,.42);move(pupil.pen,d+.33,.49,{opacity:1});
    pupil.p(c-.47,{head:30,lean:25,a1:15,e1:38,a2:28,e2:50},'sleep',1);
    hide([thought,rod],d-.75);
    adult.p(d-.35,'relax','neutral'); sun(465,125,d,184,.42);
    pupil.p(d+.15,{lean:0,...WRITE20,head:-22},'look',.85);
    pupil.p(e,WRITE20,'smile',.58);
    pupil.write(e+.61,f-e-.45); adult.p(f-.37,'give','smile');adult.yes(f+.67,2);
    pupil.p(f+.15,{head:-9},'happy');pupil.yes(f+.85);
    pupil.p(g-.64,WRITE20,'neutral');pupil.write(g,end-g);adult.p(g,'relax','content');
  });
  scene(152,'约瑟与哥哥们','harvest',({tl,svg,T,end,actor,move,show,sun,word})=>{
    const a=T(152,'从前'),b=T(152,'害我'),c=T(152,'但神'),d=T(152,'好的');
    const jo=actor(266,258,{face:'neutral'}),bros=[636,765,862].map((x,i)=>actor(x,245-i*9,{f:-1,beard:true,c:i?SOFT:PAPER}));
    jo.w(.12,405,Math.max(1.2,a-.15));jo.p(a,'open','neutral');jo.say(a+.31,b-a+.34,'sad');
    bros.forEach((p,i)=>{p.p(a+.41+i*.21,'tense','worry');p.p(b+i*.14,'bow','sad');});
    jo.p(b,'cross');sun(528,113,c-.2);
    jo.p(c,'give','smile',.85);jo.say(c+.32,d-c+.4,'smile');
    const [x,y]=jo.handAt();const bag=sackG(svg,x,y+54,1.24);show(bag,c+.46);
    touch(jo,1,c+.15,end+.5,()=>[x-9,y+5],.49);
    touch(bros[0],1,c+.64,end+.5,()=>[x+10,y+8],.48);
    bros[0].w(c+.05,573,.65);bros[0].p(c+.7,'give','look',.5);
    [1,2].forEach(i=>bros[i].p(c+.74+i*.14,'pray','content'));
    [0,1,2].forEach(i=>show(wheatG(svg,491+i*9,y+1,56-i*6),c+.72+i*.11));
    bros[0].yes(d-.36);
  });
  scene(153,'第十四章','butterfly',({tl,T,end,svg,child,actor,word,show,move})=>{
    const a=T(153,'自由'),b=T(153,'被迫'),c=T(153,'更有效果');
    const k=child(108,195,{face:'smile',pose:'carry',extra:{aw:0}}),mag=magH(k.root);k.hold(mag);
    const fly=flyG(svg,225,262,1.42);show(fly,0,.36);fly.flap(tl,.15,end-.2);
    move(fly,.4,a-.35,{x:162,y:-82});move(fly,a+.05,b-a,{x:211,y:-12});
    k.w(.39,305,Math.max(.9,a-.35));k.p(a,'reachUp','look',.42,{a2:14,e2:43});k.p(a+.95,'reach','happy',.6,{lean:16});
    const k2=child(655,187,{appear:b-.6,f:1,face:'worry',pose:'carry'});k2.book(b-.41,.67);
    const ad=actor(837,241,{appear:b-.6,f:-1,face:'frown'});ad.p(b,'point','frown');ad.yes(b+.65,2);
    k2.p(b+.14,{...READ,head:26,lean:8},'sad');
    k.yes(b+.41,1,7);k2.p(b+.81,{lean:13,head:19},'worry',.46);
    const l=word(a,295,95,'好奇心',GOLD,29),r=word(b,750,95,'勉强',sky,29);
    move(fly,c-.45,1.1,{x:145,y:-92});k.p(c-.5,'pointUp','happy');k.hop(tl,c+.09,13);
  });
  scene(154,'','schoolmistress',({tl,T,end,svg,child,show,actor,move,hide})=>{
    const a=T(154,'乱跑'),b=T(154,'律法'),c=T(154,'戒尺'),d=T(154,'拉回来');
    const fly=flyG(svg,375,238,1.35);show(fly,.02);fly.flap(tl,0,d);
    move(fly,.15,a+.38,{x:279,y:-53});
    move(fly,a+.54,b-a-.16,{x:378,y:-137});hide(fly,b+.17);
    const k=child(230,189,{face:'happy'});k.w(.16,665,b+.22);k.hop(tl,a,12);
    const ad=actor(830,263,{f:-1,face:'neutral',appear:b-.31});
    const rod=rodG(ad.root,105);ad.hold(rod,1,0,0,-32);show(rod,c-.4);
    ad.p(b,'point','frown',.5);k.p(b+.36,'tense','wow',.38,{lean:-14});k.sweat(tl,b+.55);
    const book=show(openBookG(svg,298,302,1.22),c-.23);
    const table=desk(svg,224,372,329,Y);show(table,c-.2);
    ad.p(c,{a1:74,e1:4,head:8},'neutral');k.p(c,'bow','sad');
    k.w(c+.65,451,Math.max(1,end-c-1.27));k.p(Math.max(c+.82,end-.59),'carry','smile',.37,{head:12});
  });
  scene(155,'加拉太书','balticcross',({tl,T,end,svg,child,actor,show,word})=>{
    const a=T(155,'师傅'),b=T(155,'引我们'),c=T(155,'基督');
    const ad=actor(130,254,{beard:true,face:'smile',extra:{a1:17,e1:13,a2:-40,e2:22,aw:0}});
    const volume=bookG(ad.root,0,0,38,48);ad.hold(volume,2,-8,19,12);show(volume,0);
    const kid=child(199,181,{face:'smile',extra:{aw:0,a2:-88,e2:9}});
    const meet=()=>[(ad.st.x+kid.st.x)*.5, Y-114+ad.st.walk*2*Math.sin(ad.st.ph)];
    touch(ad,1,-.31,c+.54,meet,.22);
    touch(kid,2,-.31,c+.54,meet,.22);
    const walk=(t,x,d)=>{ad.w(t,x,d,{stride:50});kid.w(t,x+69,d,{stride:50});};
    walk(.08,367,a-.16);
    ad.yes(a);kid.p(a,{head:-23},'look',.36);
    show(crossG(svg,861,Y,238),b-.15,.98);
    walk(b-.27,599,Math.max(.7,c-b+.65));
    kid.p(c+.48,'reachUp','happy',.5);ad.p(c+.45,{a1:100,e1:12,head:-10},'content',.5);
  });

  scene(156,'第十五章','prayer',({tl,T,svg,end,actor,move,sun,show,heart,hide})=>{
    const a=T(156,'停下来'),b=T(156,'坚决'),c=T(156,'握住'),d=T(157,'我们握着'),e=T(157,'搀着');
    const g=sun(529,107,b-.65,146),p=actor(240,282,{beard:true});
    p.w(.08,456,a+.08);p.p(a+.14,'kneelPray','sleep',.9);p.yes(b-.3,1,8);
    p.p(b+.34,{lean:-3,head:-17,a1:64,e1:86,a2:60,e2:92},'look');
    p.p(c-.48,'kneelUp','neutral',.85,{a1:143,a2:138});const [hx,hy]=p.handAt();
    const palm=show(glow(svg,hx,hy,69,{a:.91}),c+.22);
    p.p(d-.6,{lean:8,head:14,a1:98,a2:88,e1:17,e2:22},'tired',.92);
    hide(palm,d-.6,.52);p.p(d+.55,{head:-15},'look');
    show(beamG(svg,506,105,Y,305,.17),e-.7,1.1);
    p.p(e-.57,'reachUp','content',1.25);p.p(e+.81,'open','smile',.85);
  });
  scene(158,'第十八章','wanderer',({tl,T,svg,end,actor,move,hide,word,sun})=>{
    const a=T(158,'用脚'),b=T(158,'重新'),c=T(158,'步履'),d=T(158,'距离');
    const p=actor(278,256,{face:'sad'});sun(194,144,0,140);
    p.p(.17,'bow','worry');p.p(1.04,'stand','sad');
    p.w(a-.57,766,b-a+.3);p.p(b-.3,'think','look');p.turn(tl,b+.58,-1,.38);
    const rule=line(svg,'M190 458 H773 M190 447 v22 M773 447 v22',sky,2,'none',0);
    const ticks=Array.from({length:19},(_,i)=>line(svg,'M'+(219+i*29)+' 454 v9',sky,1.8,'none',0));
    [rule,...ticks].forEach((g,i)=>move(g,b+.36+i*.054,.22,{opacity:.62}));
    p.p(c-.64,'point','neutral',.73,{a1:36,head:20});
    p.p(c+.69,'cross','sad');p.p(d-.67,'pray','content',.7);
    hide([rule,...ticks],d-.5,.68);
    move(sun(183,141,d-.7,142,.45),d-.6,.97,{x:573,y:43});
  });

  // 浪子出去时一路花钱。回来的时候，人尚在远处，家里的光已越过长路。
  scene(159,'浪子','sunset',({tl,T,end,svg,actor,move,show,word,sun,hide})=>{
    const a=T(159,'小儿子'),b=T(159,'家产'),c=T(159,'光了'),d=T(159,'回家'),e=T(159,'相离还'),f=T(159,'跑'),g=T(159,'抱');
    const home=show(homeG(svg,166,Y,1.78),0);
    const p=actor(300,241,{hair:true,face:'smile',pose:'carry',extra:{aw:.18}});
    const bag=purseG(p.root,0,0,1.28);p.hold(bag,1,0,16);show(bag,0);
    p.yes(.43);p.p(1.06,{head:-13,lean:-4,a1:64,e1:55},'grin');p.w(a-.36,817,b-a+.21);
    p.p(b-.12,'give','happy',.54);const [x,y]=p.handAt();
    for(let i=0;i<7;i++){
      const t=b+.28+i*.071;
      const coin=coinG(svg,x,y+13,8.6);show(coin,t,.09);
      move(coin,t,.67,{y:Y-y-27},'power1.in');move(coin,t,.9,{x:(i%2?1:-1)*(16+i*7)},'none');
      move(coin,t+.7,.41,{opacity:0,y:Y-y-16},'bounce.out');
    }
    hide(bag,c+.12,.27);p.p(c+.23,'shrug','wow',.49);p.p(c+.79,'bow','tired',.5,{head:9});
    p.p(d-.15,'stand','sad',.51,{head:22,lean:5,aw:1}); p.w(d+.07,638,e-d+1.17);
    home.lit(tl,e);p.p(e+1.37,'bow','sad');p.p(f-.77,'stand','look',.59,{head:-13});
    const light=glow(svg,163,297,204,{a:.6,rays:16,ray:.15});svg.insertBefore(light,p.outer);
    show(light,f-.74,.75);move(light,f-.25,Math.max(.65,g-f+.31),{x:466,y:-16,scale:1.17,svgOrigin:'163 297'});
    p.p(g-.16,'open','wow',.5);p.p(g+.61,'hug','content',.76);p.blush(tl,g+1);p.yes(g+1.51,1,5);
  });
  scene(160,'','avenue',({tl,T,end,svg,actor,move,sun,word,show,hide})=>{
    const p=actor(519,278,{face:'worry'}),a=T(160,'不用走'),b=T(160,'转过身'),c=T(161,'婴儿'),d=T(161,'凭什么');
    const light=sun(315,158,0,163);p.p(.38,'think');p.p(a,'point','neutral',.5);
    p.p(a+.94,'stand','sad',.5);p.turn(tl,b-.05,-1,.59);
    p.p(b+.39,'open','smile',.75);move(light,b+.3,1.1,{x:116});
    const memory=bubble(svg,739,116,263,136,563,171,{kind:'think',c:sky});
    const bb=baby(memory.inner,{x:698,y:107,r:25,rot:9,face:'angry'});
    POP(tl,memory,c-.18);bb.flail(tl,c+.27,1.43,.69);p.p(c,'cross','sad');p.p(d-.1,'shrug','look');
    const q=word(d,315,322,'凭什么回家？',PAPER,29);
  });
  scene(162,'第七章','cradle',({tl,T,end,svg,actor,show,hide,move,sun,word})=>{
    const a=T(162,'找回'),b=T(162,'本来就'),c=T(162,'基督的义');
    const p=actor(504,268,{pose:'think',f:-1});
    const cot=mk('g',{},svg);
    line(cot,'M76 294 Q172 351 282 290 M76 294 L103 348 Q179 397 260 349 L282 290 M128 361 L109 416 M239 358 L260 416 M76 415 Q174 430 294 415',WOOD,3);
    show(cot,0,.48);hide(cot,b+.19,.97);
    const baby0=baby(svg,{x:134,y:245,rot:18,r:36,face:'content'});baby0.flail(tl,.32,1.45,.28,1.6);
    p.p(.36,'shrug','worry');p.w(a-.57,366,1.03);p.p(a+.42,'give','smile');
    baby0.face(tl,a+.88,'angry');baby0.flail(tl,a+1.04,1.27,.9);
    p.p(b-.32,'tense','sad');baby0.fade(tl,b+.19,0,.97);
    const cross=crossG(svg,761,Y,272);show(cross,c-1.14,1.25);
    p.turn(tl,c-1.13,1,.42);p.w(c-.91,542,.99);p.p(c+.06,'kneelPray','content',.72);
  });
  scene(163,'第一章','balticcross',({tl,T,end,svg,actor,show,hide,move,sun,heart})=>{
    const a=T(163,'信仰'),b=T(163,'圣子'),c=T(164,'死'),d=T(164,'复活'),e=T(164,'不安'),f=T(164,'回家');
    const p=actor(232,251,{beard:true,face:'neutral',pose:'carry'});
    const bk=p.book(0,.91);p.p(.32,READ,'neutral');p.yes(1.08);p.p(a,{head:-16,lean:-4},'look');
    const cr=show(crossG(svg,674,Y,254),b-.28,.84);
    hide(bk,b+.37);p.p(b+.47,'reachUp','content');p.p(T(164),'kneelPray','neutral',1);
    move(cr,c-.41,.68,{opacity:.46});p.p(c-.41,{lean:18,head:18},'sad');
    move(cr,d-.26,1,{opacity:1});sun(679,212,d-.24,205,.44);p.p(d-.26,'kneelUp','look');
    p.p(e-.53,'stand','neutral',.84);p.w(e+.09,543,f-e+.09);
    p.p(f+.19,'pray','content',.56);heart(f+.34,...p.chestAt(),16);
  });

  // 莫尼卡。先带孩子走，后独自在灯下祈祷。受洗、陶轮呼应第十六讲。
  scene(165,'','monica_s',({tl,T,end,svg,actor,child,show,word,sun,move})=>{
    const a=T(165,'莫尼卡'),b=T(166,'丈夫'),c=T(166,'品行'),d=T(166,'祷告'),e=T(166,'带到');
    const mo=actor(334,248,{dress:true,veil:true,face:'smile',pose:'carry'}),k=child(494,168,{f:-1,face:'happy'});
    k.hop(tl,.21,12,2);mo.p(.37,'reach','smile',.7,{head:17});k.w(.97,423,1.03);
    touch(mo,1,1.66,b-.04,()=>{const [x,y]=k.headAt(k.st);return [x-7,y-k.HR];},.43);
    mo.p(1.64,{lean:13,head:13},'happy',.46); k.yes(a+.6,1,8);
    const name=word(a,341,118,'莫尼卡',LIGHT,28);
    const dad=actor(153,254,{pose:'cross',face:'neutral',appear:b-.57,c:sky,beard:true});
    dad.turn(tl,b+.3,-1);mo.p(b,'stand','neutral');k.p(b+.38,'think','look');
    mo.p(c,'bow','smile');k.yes(c+.37);mo.p(d-.47,'kneelPray','sleep',.74);k.p(d,'pray','content');
    sun(807,169,e-.45,183,.58);kidWalk();
    function kidWalk(){
      mo.p(e-.98,'stand','smile',.59,{aw:.35});k.turn(tl,e-.84,1,.36);
      k.p(e-.42,'relax','smile',.48,{aw:.34});mo.w(e-.36,595,end-e);k.w(e-.36,680,end-e);
      const meet=()=>[mo.st.x*.42+k.st.x*.58,Y-112+mo.st.walk*2*Math.sin(mo.st.ph)];
      touch(mo,1,e-.54,end+.55,meet,.34);touch(k,2,e-.53,end+.55,meet,.34);
      move(name,e-.36,.46,{opacity:0});
    }
  });
  scene(167,'','monica_l',({tl,T,end,svg,actor,show,word,sun,move,hide})=>{
    const p=actor(444,281,{veil:true,dress:true,face:'neutral',pose:'kneelPray'});
    const lamp=lampG(svg,621,405,1.52);show([lamp,lamp.gl],.12,.85);
    move(lamp.flame,0,.27,{scaleY:.75,svgOrigin:lamp.fl.join(' '),repeat:Math.ceil(end/.27),yoyo:true});
    const a=T(167,'几句话'),b=T(167,'一直'),c=T(168,'儿子'),d=T(168,'眼泪');
    p.p(.51,{head:2},'sleep');p.p(a,{head:-13,lean:1},'neutral');
    p.p(b-.47,'kneelUp','content',.81);
    const bb=bubble(svg,735,150,260,176,499,190,{kind:'think',c:sky});
    const son=actor(719,129,{hair:true,y:218,parent:bb.inner,face:'neutral'});
    POP(tl,bb,c-.41);son.w(c,772,1.57);son.fade(tl,c+1.2,0,.93);
    p.p(c-.18,'kneelPray','sad',.9);hide(bb,d-.44);
    p.tears(tl,c+.37,1.8);p.p(d-.08,'kneelPray','sleep',.7,{head:26,lean:13});
  });
  scene(169,'公元387年 · 米兰 · 32岁','g_milan',({tl,T,end,svg,actor,sun,show,word,move,hide})=>{
    const a=T(169,'米兰'),b=T(169,'受了洗'),c=T(169,'施洗'),d=T(169,'安波罗修');
    const yo=actor(222,232,{hair:true,face:'neutral'}),am=actor(571,278,{beard:true,mitre:true,f:-1,face:'smile'});
    show(basinG(svg,741,Y),.14);
    yo.w(.02,464,Math.max(a-.18,.84));yo.p(a-.14,'kneelPray','sleep',.82);
    am.yes(.24);am.p(b-.62,{a1:92,e1:21,head:6,a2:24,e2:85},'content',.72);
    const [x,y]=am.handAt(),[hx,hy]=yo.headAt();
    for(let i=0;i<5;i++){
      const t=b+.22+i*.27,dr=dropG(svg,x-4+i*2,y+12,sky);
      show(dr,t,.13);move(dr,t,.5,{x:hx-x-3,y:hy-yo.HR-y-12},'power1.in');hide(dr,t+.44,.19);
    }
    sun(hx,143,b+.34,147,.46);
    am.p(c+.16,'pray','content',.71);yo.p(c+.56,{head:-11,lean:-1},'content');
    word(d-.36,717,126,'安波罗修',GOLD,29);am.yes(d+.17);
  });
  scene(170,'','sunbeams',({tl,T,end,svg,actor,show,sun,move})=>{
    const wheel=wheelG(svg,565,309,Y),pot=potG(svg,565,309,0,1.46);
    const a=T(170,'窑匠'),b=T(170,'没有'),c=T(170,'泥');
    show([wheel.g,pot],0,.3);spinIt(tl,wheel.spin,565,.11,end);
    const yo=actor(340,225,{pose:'kneelPray',face:'smile'});
    sun(565,83,a-.24,99);show(beamG(svg,565,88,316,208,.16),a,.87);
    yo.p(a,{head:-18},'look');pot._set(tl,b-.22,1,Math.max(.88,c-b+.33));
    yo.p(b,'kneelUp','content');sparkle(tl,svg,565,182,c-.1,{r:28});
  });
  scene(171,'','calvin',({tl,T,end,svg,reader,actor,word,show,move,hide,heart})=>{
    const a=T(171,'恩典'),b=T(172,'加尔文'),c=T(172,'引用'),d=T(172,'路德'),e=T(172,'修士'),f=T(173,'身上'),g=T(173,'看见');
    const p=actor(506,252,{mitre:true,beard:true,pose:'carry'});const book=p.book(.1,.84);
    p.p(.35,READ,'neutral');p.p(a-.23,{head:-13},'content');const l=word(a,500,73,'恩典的博士',GOLD,35);
    const ca=reader(167,242,{beard:true,appear:b,face:'neutral'});ca.write(b+.48,c-b-.39);
    const w=word(b,173,152,'加尔文',LIGHT,25);
    ca.p(c-.21,{head:-18},'look');ca.yes(c+.76);
    p.turn(tl,c+.06,-1);p.p(c+.54,'give','smile');ca.p(c+1.56,WRITE20,'neutral');ca.write(c+2.31,d-c-2.31);
    const lu=actor(828,231,{f:-1,face:'neutral',pose:'carry',appear:d-.3,c:sky});lu.book(d,.69);
    const v=word(d,824,131,'路德',LIGHT,25);p.turn(tl,d,1);lu.p(d+.3,READ,'neutral');lu.p(e-.58,{head:-7},'look');lu.yes(e);
    p.p(e+.4,READ,'content');ca.p(e+.51,{head:10});
    hide([v,w,book],T(173)+.12);move([lu.outer,ca.outer,...ca.furniture],T(173),.8,{opacity:.25});
    p.p(T(173)+.28,'think','neutral');p.yes(T(173)+1.45,1,8);
    p.p(T(173)+2.36,'open','look',.76);p.p(f-.32,'relax','smile',.6,{head:20});
    heart(g-.44,...p.chestAt(),21);p.p(g+.31,{head:-15},'content',.75);
  });

  scene(174,'从前 · 写朱诺的怒话','g_school',({tl,T,end,svg,actor,reader,word,show,move,hide,sun})=>{
    const p=reader(416,258,{kind:'child',hair:true});
    const a=T(174,'怒话'),b=T(174,'最好'),c=T(175,'口才'),d=T(175,'换了');
    p.write(.2,a-.05);p.p(a,{head:3,lean:8},'angry',.35);p.shakeBody(tl,a+.29,.7,.64);
    const br=bubble(svg,594,110,141,67,477,235,{kind:'shout',t:'！',s:35,c:CORAL});
    POP(tl,br,a+.17,.34);p.p(b,{head:-6},'grin');hide(br,b+.52);
    const crownG=crown(p.headG,0,-p.HR-11,.85);POP(tl,crownG,b+.42);
    p.say(c-.38,1.04,'neutral');p.p(c,{a2:96,e2:35},null);
    const dot=sun(687,118,d-.37,168);hide(crownG,d-.39);
    p.p(d-.26,{head:-17,a2:111,e2:14},'look');hide(p.pen,d+.11);
    move(p.pages,d+.08,.68,{opacity:.42});p.p(d+.49,{a1:39,e1:98,a2:41,e2:90,head:9},'content',.65);
  });
  scene(176,'后来 · 讲道','abbey',({tl,T,svg,end,actor,show,move,word})=>{
    const a=T(176,'讲道'),b=T(176,'留下来'),c=T(176,'几百');
    const p=actor(351,259,{beard:true,mitre:true,pose:'carry',face:'smile'});
    const podium=show(podiumG(svg,368,526,298,Y),0);show(bibleG(svg,447,277,.72));
    const seats=[654,751,841].map((x,i)=>actor(x,172+i*10,{f:-1,c:i===1?sky:PAPER,dress:i===1,veil:i===1,pose:'sitFloor',face:'neutral'}));
    p.p(.28,READ,'neutral');p.p(1.17,{head:-5,a1:85,e1:38},'smile');
    p.say(1.83,b-1.89,'smile');p.beat(1.95,b-1.98,.47);
    seats.forEach((q,i)=>{q.p(a-.36+i*.19,{head:-14},'look');q.yes(a+.58+i*.26);});
    p.p(b,{a1:45,e1:55,head:5},'content');
    const stack=mk('g',{},svg);
    for(let i=0;i<8;i++)show(scrollG(stack,217+(i%3)*3,408-i*19,83,22),b+i*.18,.33);
    word(c-.37,215,223,'几百篇',GOLD,26);
  });

  // 约翰·牛顿。甲板上的锁链到他信主时仍在；转到晚年公开反对奴隶贸易才解开。
  scene(177,'第十六章','sea',({tl,T,svg,end,actor,show,move,word,hide,sun})=>{
    const a=T(177,'约翰'),b=T(178,'贩卖'),c=T(178,'信主'),d=T(178,'还做了'),e=T(178,'船长');
    const sea=seaG(svg,73,949,388,4,sky);show(sea.g,0,.46);bob(tl,sea.ws,.01,end,5);
    const deck=mk('g',{},svg);show(shipG(deck,448,388,4.14,0),0,.45);
    const p=actor(351,163,{hair:true,parent:deck,y:330});const chain=shackleG(deck,542,306,1.45);
    move(deck,0,end,{x:99});
    gsap.set(deck,{rotation:-2,svgOrigin:'448 380'});
    move(deck,.11,1.58,{rotation:2,svgOrigin:'448 380',repeat:Math.ceil(end/1.58),yoyo:true});
    p.p(.52,'think','neutral');p.p(a,'point','neutral');const name=word(a,224,111,'约翰·牛顿',LIGHT,28);
    show(chain,b-.13);p.p(b,'cross','frown',.66,{head:22});hide(name,c-.87);
    const lamp=sun(317,109,c-.38,123);
    p.p(c-.43,'kneelPray','sleep',.88);p.p(d+.21,'stand','neutral',.83);
    p.p(d+1.48,'point','neutral');move(chain,d+1.62,.51,{scale:1.17,svgOrigin:chain._o,yoyo:true,repeat:1});
    p.p(e-.53,'cross','neutral');word(e-.4,664,214,'船长',LIGHT,26);
  },false);
  scene(179,'','letter',({tl,T,end,svg,reader,actor,move,word,show,hide,sun})=>{
    const a=T(179,'牧师'),b=T(179,'写下'),c=T(179,'奇异'),d=T(179,'晚年'),e=T(179,'站出来'),f=T(179,'反对');
    const nw=reader(249,267,{beard:true,face:'neutral'});nw.write(.14,1.17);nw.p(1.4,{head:-7},'look');
    const bible=show(bibleG(svg,560,185,1.15),a-.55);
    nw.p(b-.7,WRITE20,'content');nw.write(b+.06,d-b-.18);
    const txt=word(c-.13,561,294,'《奇异恩典》',GOLD,31);
    hide([bible,txt],d-.28);move([nw.outer,...nw.furniture],d,.86,{opacity:.27});
    const old=actor(540,236,{appear:d-.18,beard:true,face:'neutral'});
    const paper=window.FIG24BH.paperH(old.root);old.hold(paper);show(paper,d-.12);
    old.w(d,664,e-d+.31);old.p(e+.24,'pointUp','frown',.47);
    const chain=shackleG(svg,828,220,1.47);show(chain,e+.21,.55);
    old.say(f-.26,end-f-.06,'neutral','talkf');old.beat(f-.2,1.03,.21);
    breakChain(tl,chain,f+.26);word(f,817,328,'反对奴隶贸易',GOLD,23);
  });
  scene(180,'约翰·牛顿','paulprison',({tl,T,end,svg,actor,reader,move,word,show,hide,sun})=>{
    const a=T(180,'墓志铭'),b=T(180,'曾经'),c=T(180,'蒙我'),d=T(180,'怜悯'),e=T(180,'被保守'),f=T(180,'被挽回'),g=T(180,'被赦免'),h=T(180,'传讲'),j=T(180,'竭力');
    const nw=reader(225,268,{beard:true});nw.write(.15,b-.3);nw.p(b,{head:0},'worry');
    const caption=word(a,686,88,'墓志铭节意',GOLD,27);
    const past=actor(606,216,{hair:true,appear:b-.46,face:'grin',pose:'cross'});
    const ch=show(shackleG(svg,762,353,1.67),b,.62);
    past.p(b+.37,'point','neutral');past.say(b+.84,1.34,'frown','talkf');
    past.p(c-.91,'bow','sad');nw.p(c-.58,WRITE20,'neutral');nw.write(c+.14,d-c);
    hide([caption,ch],c+.14);
    const lamp=sun(712,148,c,125,.49);past.p(c+.84,'kneelPray','sleep',.96);
    past.p(d-.73,'kneelUp','look',.82);
    [e,f,g].forEach((time,i)=>{
      word(time,485+i*169,55,['被保守','被挽回','被赦免'][i],GOLD,26);
      past.p(time,[{head:-8,lean:2,a1:93,e1:31},{head:-21,a1:136,e1:12},{head:9,a1:38,e1:95,a2:35,e2:99}][i],['look','smile','content'][i],.44);
    });
    nw.p(g+.2,{head:-8},'content');past.p(h-1,'stand','smile',.8);
    past.book(h-.5,.67,2);past.p(h-.22,{a1:95,e1:27,a2:63,e2:60},'neutral');
    past.say(h+.34,end-h-.92,'content');past.beat(h+.41,end-h-1.01,.48);
    nw.p(h,WRITE20,'smile');nw.write(h+.75,j-h-.4);nw.p(j+.53,{head:-9},'content');nw.yes(end-1.04);
  });
  scene(181,'卷一 · 第二十章','sunbeams',({tl,T,end,svg,actor,show,hide,word,sun,move})=>{
    const a=T(181,'保存'),b=T(181,'日益'),c=T(181,'一起'),d=T(181,'存在'),e=T(182,'把握'),f=T(182,'信实');
    const p=actor(262,253,{beard:true,mitre:true,pose:'carry'}),bk=p.book(0,.78);
    p.p(.17,READ,'neutral');p.yes(1.31);p.say(T(181,'你必定'),b-a+1.2,'smile');
    p.p(a-.32,{head:-15,lean:-2},null,.52);
    const tree=treeG(svg,736,Y,242);gsap.set(tree.g,{scale:.3,svgOrigin:'736 422'});show(tree.g,a,.7);
    sun(755,110,a+.38,127);
    move(tree.g,a+.64,b-a-.11,{scale:1,svgOrigin:'736 422'});
    move(tree.leaves,b-.24,.81,{scale:1.15,svgOrigin:'736 211',repeat:1,yoyo:true});
    tree.fruits.forEach((q,i)=>POP(tl,q,b+.18*i,.61));
    p.p(b,'give','happy');hide(bk,b+.47);p.p(c-1.42,'stand','smile');p.w(c-.82,467,1.72);
    p.p(d-.38,'kneelPray','content',.96);
    const phrase=word(d,446,100,'我的存在就是你所赐与的。',PAPER,30);
    p.yes(d+1.1);hide(phrase,e-.12);
    p.p(e,{head:0},'neutral');p.p(T(182,'多好')-.7,{head:17,lean:12},'sleep',.83);
    p.p(f-.78,'kneelUp','content',1.12);show(beamG(svg,482,98,Y,248,.15),f-.91,.89);
  });
  scene(183,'腓立比书','bible',({tl,T,end,svg,actor,show,word,sun,heart,hide,move})=>{
    const a=T(183,'心里'),b=T(183,'善工'),c=T(183,'成全'),d=T(183,'基督');
    const p=actor(245,248,{pose:'carry',face:'neutral'}),book=p.book(.1,.92);
    p.p(.46,READ);p.say(1.1,b-1.04,'content');p.p(a,{head:23,lean:3});heart(a+.22,...p.chestAt(),18);
    const lamp=sun(644,114,b-.31,118,.49);
    const l1=word(a-.47,644,226,'那在你们心里动了善工的，',PAPER,32);
    const l2=word(c-.39,644,292,'必成全这工，',GOLD,38);
    word(d-.57,644,355,'直到耶稣基督的日子。',PAPER,30);
    p.p(c-.46,{head:-14,lean:-2},'look');p.yes(c+.53,1,6);
    hide(book,d-.68);p.p(d-.62,'pray','content',.83);p.yes(d+.54,1,9);
  });

  // 收为三句。三个阶段的心形留在相同高度，方便看出同一个根源。
  scene(184,'卷一','study',({tl,T,end,svg,actor,show,move,word,hide})=>{
    const p=actor(242,257,{pose:'carry'});const bk=p.book(.01,.78);
    const a=T(184,'读完'),b=T(184,'三句');
    p.p(.1,READ,'smile');p.p(a,{head:-9},'content');hide(bk,a+.52);
    p.p(a+.78,'open','smile');
    for(let i=0;i<3;i++){
      const x=465+i*158,t=b-.36+i*.18;
      const g=scrollG(svg,x,249,105,88);POP(tl,g,t,.58);
      word(t+.14,x,333,['一','二','三'][i],GOLD,28);
    }
    p.p(b-.69,'point','smile');
  });
  scene(185,'第一句','dawn',({tl,T,end,svg,actor,sun,word,move,heart,show,hide})=>{
    const a=T(185,'神造'),b=T(185,'认识神'),c=T(185,'认识自己'),d=T(185,'连在'),e=T(186,'心'),f=T(186,'安息'),g=T(186,'安宁');
    const p=actor(480,258,{beard:true,pose:'think'});sun(505,99,a-.45,133,.62);
    p.p(a-.39,'open','look');p.p(b-.41,'reachUp','smile');const l=word(b,258,147,'认识神',GOLD,35);
    p.p(c-.41,'cross','neutral',.57,{head:17});const r=word(c,753,147,'认识自己',GOLD,35);
    move(l,d-.24,.76,{x:105});move(r,d-.24,.76,{x:-109});p.p(d,'pray','content',.81);
    hide([l,r],e-.36);p.p(e-.63,'relax','worry',.7);
    const h=heartG(svg,480,261,20);POP(tl,h,e-.04);
    move(h,e+.49,.16,{scale:1.21,svgOrigin:h._o,yoyo:true,repeat:7});
    p.p(f+.19,'kneelPray','sleep',1.16);hide(h,f+.19,.48);
    show(beamG(svg,506,93,Y,305,.14),f+.1,1.31);
    p.p(g-.9,{head:3,lean:0},'content',.84);
  });
  scene(187,'第二句','games',({tl,T,end,svg,actor,child,show,hide,word,move})=>{
    const a=T(187,'婴儿'),b=T(187,'孩子'),c=T(187,'大人'),d=T(187,'根'),e=T(187,'以外'),f=T(187,'次序');
    const kid=child(500,192,{face:'smile'});kid.hop(tl,.23,14,2);kid.p(1.37,'think','neutral');kid.yes(2.34,1);kid.turn(tl,a-.83,-1);kid.turn(tl,b-.47,1);
    const cot=line(svg,'M55 361 Q174 443 288 363 M93 389 L83 421 M249 389 L259 421 M55 361 L288 363',WOOD,2.7,'rgba(176,147,108,.19)');show(cot,a-.42,.59);
    const bb=baby(svg,{x:114,y:306,r:39,rot:17,face:'content',op:0});bb.show(tl,a-.41);bb.face(tl,a+.16,'angry');bb.flail(tl,a+.33,1.37,.92);
    kid.p(b-.37,'shrug','neutral');kid.say(b+.19,1.02,'worry');kid.sweat(tl,b+.56);
    const balloon=sayB(svg,573,171,526,245,sky);POP(tl,balloon,b+.21);hide(balloon,c-.24);
    const ad=actor(785,248,{f:-1,pose:'carry',face:'smile',appear:c-.46});ad.p(c-.3,'open','grin');ad.yes(c+.34);
    [673,889].forEach((x,i)=>{
      const fan=actor(x,163,{f:i?-1:1,c:sky,face:'happy',appear:c-.14,pose:'carry'});
      fan.p(c+.02,{a1:67,e1:74,a2:44,e2:47},'happy',.23);
      move(fan.st,c+.28+i*.07,.17+i*.018,{a1:50,e1:68,a2:50,e2:68,head:6,onUpdate:fan.draw,repeat:9,yoyo:true});
    });
    const paths=[189,500,785].map((x,i)=>line(svg,'M'+x+' '+[277,225,159][i]+' Q'+x+' 129 500 113',CORAL,1.7,'none',0));
    show(paths,d-.61,.86,.8);const h=heartG(svg,500,109,35);POP(tl,h,d-.34);
    ad.p(d+.2,'relax','neutral',.74,{head:-6});kid.p(d+.1,'stand','look',.6,{head:-14});
    const trinkets=[purseG(svg,369,102,1.24),crown(svg,633,123,1.27)];
    trinkets.forEach((v,i)=>{POP(tl,v,e+i*.23);move(v,f-.77,.79,{y:-42,x:i?-49:49});});
    move(h,f-.73,.81,{y:45});ad.p(f-.44,'bow','sad');kid.p(f-.41,'bow','worry');
  });
  scene(188,'第三句','angelus',({tl,T,end,svg,actor,child,move,show,sun,word,hide})=>{
    const a=T(188,'没有放手'),b=T(188,'管理'),c=T(188,'人的错'),d=T(188,'成全'),e=T(189,'存在'),f=T(189,'到底');
    const k=child(167,186,{face:'smile'});const g=sun(166,167,a-.42,131,.57);
    const p=actor(749,244,{f:-1,beard:true,face:'neutral',appear:b-.6});
    k.w(.21,447,c-.3);move(g,.22,c-.28,{x:274});p.p(b,'point','frown');
    k.p(c-.12,'kneel1','worry',.51,{lean:24,head:20});p.p(c+.29,'tense','wow');k.sweat(tl,c+.12);
    show(beamG(svg,468,144,Y,228,.16),d-.46,.93);
    k.p(d-.61,'stand','neutral',.73);k.p(d+.31,READ,'smile');
    const bk=k.book(d+.31,.72);p.p(d-.19,'relax','content');p.yes(d+.52,2);
    hide(bk,e-.23);k.p(e-.06,'pray','content');p.p(e-.31,'kneelPray','sleep',1);
    k.p(f-.8,'reachUp','happy');p.p(f-.73,'kneelUp','content');
  });

  // 两种回忆。小人向左看年轻时的荣耀，向右看放弃的机会。
  scene(190,'','study',({tl,T,end,svg,reader,actor,child,show,hide,move,word})=>{
    const a=T(190,'回忆'),b=T(191,'回头'),c=T(191,'两种'),d=T(191,'美化'),e=T(191,'想当年'),f=T(191,'后悔'),g=T(191,'早知道');
    const p=reader(490,276,{beard:true});p.write(.13,2.08);p.p(a-.53,{head:-13,lean:-3},'look');
    hide(p.pen,a+.19);p.p(a+.49,'think','neutral',.7,{fk:1,l1:90,k1:-90,l2:84,k2:-86,hy:p.TH});
    const l=bubble(svg,224,174,293,257,452,214,{kind:'think',c:GOLD});
    const r=bubble(svg,787,174,282,257,536,213,{kind:'think',c:sky});
    const boy=child(221,134,{parent:l.inner,y:283,face:'smile',pose:'carry'});
    const bd=crown(boy.headG,0,-boy.HR-7,.78);
    const boy2=child(765,134,{parent:r.inner,y:281,face:'tired',pose:'bow'});
    const papers=scrollG(r.inner,852,256,56,37);gsap.set(papers,{opacity:1});
    p.p(b,{head:-19,lean:-11},'neutral');
    const q=word(a,500,62,'怎样回忆自己的过去？',LIGHT,28);hide(q,d-.53);
    p.yes(c-.24);POP(tl,l,d-.31,.62);p.p(d,{head:-23},'grin');
    boy.p(d+.27,'open','happy');POP(tl,bd,e-.17);boy.hop(tl,e+.55,8);
    const left=word(e,225,375,'想当年……',GOLD,29);p.yes(e+.45,2,7);
    move(l,f-.68,.6,{opacity:.3});move(left,f-.68,.6,{opacity:.5});
    POP(tl,r,f-.29,.62);p.p(f,{lean:4,head:6},'worry');
    boy2.p(f+.22,'face','cry');boy2.tears(tl,g-.13,1.37);
    word(g,793,375,'早知道……',sky,29);p.p(g+.3,{lean:14,head:19,a1:28,e1:147,a2:18,e2:76},'sad');
  });
  scene(192,'','prayer',({tl,T,end,svg,actor,word,sun,show,move,hide})=>{
    const a=T(192,'对着'),b=T(193,'吃奶'),c=T(193,'承认'),d=T(193,'不绝望'),e=T(193,'歪路'),f=T(193,'神的');
    const p=actor(423,257,{beard:true,mitre:true,pose:'think'});
    const l=word(a,547,72,'对着神回忆',GOLD,33);p.p(a-.42,'pray','content',.83);
    const mem=bubble(svg,705,202,282,181,475,201,{kind:'think',c:sky});
    const bb=baby(mem.inner,{x:660,y:182,rot:21,r:29,face:'frown'});
    POP(tl,mem,b-.47);bb.face(tl,b+.23,'angry');bb.flail(tl,b+.39,1.42);
    p.p(b-.21,'cross','sad',.7,{head:6});p.p(c-.31,'bow','sad');hide(mem,d-.67);hide(l,d-.62);
    p.p(d-.41,'kneelPray','neutral',.8);p.p(e-.16,{head:-27,lean:-1},'look');
    const path=line(svg,'M855 268 Q858 307 740 319 T692 376 Q803 406 525 422',WOOD,3,'none',0);
    show(path,e-.91,.65);const light=sun(849,279,e-.64,113);
    move(light,e-.21,.94,{x:-177,y:48});move(light,e+.73,.64,{x:-126,y:97});
    move(light,f-.57,1.03,{x:-390,y:40,scale:1.55,svgOrigin:'849 279'});
    p.p(f-.4,'kneelUp','smile',.73);
  });
  scene(194,'保罗','paulprison',({tl,T,end,svg,actor,show,move,sun,hide,word})=>{
    const a=T(194,'从前'),b=T(194,'亵渎'),c=T(194,'逼迫'),d=T(194,'侮慢'),e=T(194,'然而'),f=T(194,'怜悯');
    const p=actor(290,266,{beard:true,pose:'think'});p.p(.48,'cross','neutral');
    const other=actor(659,205,{appear:a-.4,f:-1,face:'neutral',pose:'pray',c:sky});
    p.w(a-.21,482,c-a);p.p(b-.28,'point','frown',.47);p.say(b+.21,d-b+.31,'angry','talkf');
    p.beat(c-.08,1.32,.41);other.p(c-.08,'tense','wow',.33,{lean:-11});other.sweat(tl,c+.26);
    other.w(c+.6,774,1.3);other.fade(tl,d+.21,0,.57);
    p.p(d,'open',null,.41);p.p(e-.38,'bow','sad',.7);
    sun(567,111,e-.43,166);p.p(e+.27,'kneelPray','content',.87);
    show(beamG(svg,513,121,Y,285,.13),f-.54,.65);p.p(f-.1,{head:-15},'content');
  });
  scene(195,'留一个问题','letter',({tl,T,end,svg,reader,child,show,move,sun,hide,word})=>{
    const a=T(195,'想的'),b=T(196,'奥古斯丁'),c=T(196,'从小到大'),d=T(196,'对着神'),e=T(196,'感谢'),f=T(197,'承认');
    const p=reader(308,282,{beard:true});p.write(.17,1.39);p.p(a-.43,{head:-4,a1:27,e1:145},'neutral');
    hide(p.pen,a-.4);p.yes(b-.41,1,7);
    const lamp=lampG(svg,p.tableRight-14,p.tableTop-8,.72);show([lamp,lamp.gl],b-.48);
    const k=child(533,146,{face:'happy',appear:c-.61});
    k.w(c-.12,778,Math.max(1.22,d-c+.51));k.p(d-.52,{sc:1.37},'smile',.88);k.p(d+.44,'pray','content');
    p.p(d-.64,{head:-13,a1:43,e1:90,a2:37,e2:97},'smile');
    const light=sun(804,117,d,141);hide([light,k.outer],e-.95,.71);
    word(e-.38,693,185,'我会先感谢什么？',GOLD,33);p.yes(e+.13);
    word(f-.31,693,269,'又会承认什么？',PAPER,33);p.p(f-.33,{head:15,lean:9},'sleep');
  });
  scene(198,'','sunrise',({tl,T,end,svg,actor,sun,move,word,show,hide,heart})=>{
    const a=T(198,'重担'),b=T(198,'到我'),c=T(198,'安息'),d=T(199,'不安'),e=T(199,'地方'),f=T(199,'那里');
    const p=actor(176,273,{face:'tired',extra:{lean:24,aw:.05,a1:-43,e1:114,a2:-36,e2:110,head:12}});
    const sack=window.FIG23H.sackH(p.root,1.42);
    // 把重担放在背后，绳口靠近手，落地时继续使用同一条轮廓。
    p.root.insertBefore(sack,p.body);p.hold(sack,1,-18,10,0,1);show(sack,0,.4);
    p.w(.16,309,b-.32);p.sweat(tl,a-.31,.81);p.p(a,{lean:32,head:4},'tired');
    const l=sun(664,168,b-.57,197,.64);
    p.w(b,523,c-b-.48);p.p(b+.24,{lean:12,head:-15},'look',.93);
    const [x,y]=p.handAt();
    const down=mk('g',{transform:'translate('+(x-18)+' '+(y+10)+')'},svg);
    const dropped=window.FIG23H.sackH(down,1.42);gsap.set(dropped,{opacity:1});
    svg.insertBefore(down,p.outer);
    hide(sack,c-.58,.25);show(down,c-.56,.19);move(down,c-.53,.77,{y:Y+14,x:x-67},'bounce.out');
    p.p(c-.32,'relax','smile',.83,{head:-12});p.p(d-.2,'kneelPray','neutral',.85);
    const [cx,cy]=p.chestAt();const h=heart(d+.53,cx,cy,20);
    move(l,e-.45,1.09,{x:-80,y:70});p.p(e,{head:6,lean:0},'content',.72);
    move(down,e-.46,.68,{opacity:.38});show(beamG(svg,568,130,Y,322,.13),f-.58,.7);
  });

  // 卷二预告。梨树上每个果实单独绘制；掉落起点随枝干转动，落地后回弹。
  scene(200,'下一次 · 卷二','study',({tl,T,end,svg,actor,reader,sun,word,move,show,hide})=>{
    const a=T(200,'卷二'),b=T(201,'十六岁'),c=T(201,'一开头'),d=T(201,'回忆'),e=T(201,'污秽'),f=T(201,'纵情'),g=T(201,'流连'),h=T(201,'爱你'),i=T(201,'天主');
    const p=reader(314,274,{beard:true});p.write(.21,a-.13);
    const book=show(bookG(svg,703,218,151,216),a-.71);
    const number=word(a,703,231,'II',GOLD,51);
    p.p(a-.15,{head:-8},'look');hide([number,book],b-.46);
    const boy=actor(798,239,{hair:true,face:'smile',f:-1,appear:b-.42});boy.w(b-.29,636,1.52);
    const age=word(b,675,126,'十六岁',LIGHT,27);
    p.p(c-.46,WRITE20,'neutral');p.write(c+.23,d-c-.12);boy.p(c+.16,'think','neutral');
    p.p(d-.14,{head:-2},'worry');hide(age,e-.52);
    const dust=Array.from({length:6},(_,i)=>mk('circle',{cx:632+i%3*8,cy:248+Math.floor(i/3)*17,r:6+i%3,fill:clay,opacity:0},svg));
    dust.forEach((v,i)=>show(v,e+i*.15,.51,.84));
    boy.p(e-.21,'cross','sad',.8,{head:19});p.p(f-.38,WRITE20);p.write(f+.28,g-f-.21);
    hide(dust,g-.74);boy.p(g-.52,'bow','sad');boy.fade(tl,g+.51,0,.91);
    p.p(g+.17,{head:-11,lean:-2,a1:42,e1:81},'neutral');hide(p.pen,g+.22);
    sun(668,133,h-.91,153);p.p(h-.67,{a1:121,e1:6,a2:112,e2:16,head:-18},'content',.89);
    p.p(i-.56,{a1:41,e1:89,a2:37,e2:96,head:12,lean:5},'sleep',.75);
  });

  const pear=(par,x,y,size=1)=>{
    const g=mk('g',{},par),p=mk('g',{transform:'translate('+x+' '+y+') scale('+size+')'},g);
    line(p,'M0 -10 q-1 -6 5 -9 M1 -13 Q-2 -22 -11 -18 Q-6 -10 1 -13',GREEN,1.6,rgba(GREEN,.4));
    line(p,'M0 -11 C-6 -12 -4 -6 -8 -2 C-18 14 16 15 9 -1 C4 -6 6 -11 0 -11Z','#e5c974',1.7,'#aa8543');
    line(p,'M-5 2 q-1 3 2 4','#ffe3a2',1.6);return g;
  };
  scene(202,'','starry',({tl,T,end,svg,actor,show,hide,move,word})=>{
    const a=T(202,'深夜'),b=T(202,'少年'),c=T(202,'一棵'),d=T(202,'摇'),e=T(202,'下来'),f=T(202,'大嚼');
    const moon=show(glow(svg,816,71,84,{a:.47}),a-.8,.92);
    for(let j=0;j<18;j++){
      const cx=66+(j*171)%870,cy=23+(j*73)%115;
      const star=mk('circle',{cx,cy,r:1.4+j%3*.43,fill:LIGHT,opacity:.1},svg);
      move(star,j*.16,.62+j%3*.31,{opacity:.8,yoyo:true,repeat:9});
    }
    const tree=mk('g',{},svg);line(tree,'M490 422 Q508 315 494 217 Q483 139 508 85',WOOD,12);
    line(tree,'M496 253 Q416 189 307 183 M494 193 Q582 129 681 171 M496 168 Q447 99 388 101 M493 217 Q587 168 726 226 M494 121 Q552 85 605 80',WOOD,5);
    const fruits=[[295,182],[369,167],[396,108],[448,132],[509,93],[562,111],[613,76],[659,151],[607,184],[720,223],[341,215],[560,154]];
    const falling=fruits.map(([x,y],j)=>{
      const branch=line(tree,'M'+x+' '+y+' q-10 -15 -19 -18 M'+x+' '+y+' q11 -18 23 -23',WOOD,2);
      for(let k=0;k<4;k++){
        const cx=x+[14,0,-16,29][k],cy=y+[-4,-12,-10,-18][k];
        mk('ellipse',{cx,cy,rx:18-j%3,ry:8.5,fill:rgba(GREEN,.22),stroke:GREEN,'stroke-width':1.4,transform:'rotate('+(-43+(j*17+52*k)%94)+' '+cx+' '+cy+')'},tree);
      }
      return pear(tree,x,y+16,1+j%3*.16);
    });
    const left=actor(104,207,{appear:a-.05,hair:true,face:'neutral'}),right=actor(906,194,{appear:b-.72,hair:true,c:sky,f:-1,face:'smile'});
    const watch=actor(136,179,{appear:b-.36,hair:true,c:SOFT,face:'neutral'});
    left.w(a+.15,425,c-a+.12);right.w(b-.55,564,c-b+.94);watch.w(b-.14,221,c-b+.49);
    watch.p(c+.41,'pointUp','look',.49);left.p(c+.3,'reach','look',.56,{lean:9,head:-24,a2:66,e2:22});
    right.p(c+.41,'reach','grin',.54,{head:-22,a2:69,e2:19});
    const t0=d-.68,span=Math.max(1.14,e-d+.88);
    // 接触树干时两人的上半身跟树同向摆动，脚留在原位。
    const pulse=(frac,target,dt)=>{
      const theta=frac*4,at=t0+dt;
      move(tree,at,target,{rotation:theta,svgOrigin:'493 422'});
      move(left.st,at,target,{lean:9+frac*9,a1:82+frac*6,onUpdate:left.draw});
      move(right.st,at,target,{lean:8-frac*10,a1:83-frac*7,onUpdate:right.draw});
    };
    const motion=[0,-.9,1,-1,.88,-.63,.24,0],step=span/(motion.length-1);
    // 两只手在树干的不同高度着力，树冠摆动时手与树一起转，不会穿过树干。
    const grip=(x,y)=>()=>{
      const ang=Number(gsap.getProperty(tree,'rotation'))*Math.PI/180;
      return [493+(x-493)*Math.cos(ang)+(Y-y)*Math.sin(ang),Y+(x-493)*Math.sin(ang)+(y-Y)*Math.cos(ang)];
    };
    [1,2].forEach((hand,j)=>{
      touch(left,hand,c+.38,t0+span+.25,grip(491,268+17*j),.25);
      touch(right,hand,c+.51,t0+span+.22,grip(504,279+17*j),.22);
    });
    motion.slice(1).forEach((v,j)=>pulse(v,step,j*step));
    falling.forEach((fruit,j)=>{
      const k=j===3?1:1+(j*5)%6,t=t0+step*k,angle=motion[k]*4*Math.PI/180;
      const [x,y]=fruits[j],dx=x-493,dy=y+16-Y;
      const fx=493+dx*Math.cos(angle)-dy*Math.sin(angle),fy=Y+dx*Math.sin(angle)+dy*Math.cos(angle);
      const g=pear(svg,fx,fy,1+j%3*.16);
      const to=[264,307,387,470,502,537,633,695,728,789,330,593][j],fall=.57+(j%4)*.055;
      tl.set(fruit,{opacity:0},t);show(g,t,.005);
      move(g,t,fall+.44,{x:to-fx,rotation:j%2?113:-126,svgOrigin:fx+' '+fy},'sine.out');
      move(g,t,fall,{y:Y-fy-12},'power1.in');
      move(g,t+fall,.17,{y:Y-fy-31-j%4*3},'power1.out');move(g,t+fall+.17,.21,{y:Y-fy-12},'power1.in');
      if(j===3)hide(g,f-.59,.11);
    });
    watch.p(d+.34,'tense','wow',.41);watch.hop(tl,e,11);
    left.p(t0+span,'squat','neutral',.52,{hy:70,lean:31,a1:4,e1:14,a2:-15,e2:22,head:5});
    const picked=pear(left.root,0,-6,1.17);left.hold(picked,1);show(picked,f-.56,.11);touch(left,1,f-.82,f-.16,()=>[470,414],.23);
    left.p(f-.34,'stand','neutral',.62,{a1:43,e1:88,head:12});
    right.p(t0+span,'stand','look',.55,{head:19});
    right.p(f-.52,'point','neutral',.55);
  });
  scene([202,'而是'],'','pears',({tl,T,end,svg,actor,show,hide,move,word,sun})=>{
    const a=T(202,'喂猪'),b=T(203,'追问'),c=T(203,'为什么'),d=T(204);
    show(fenceG(svg,603,907,Y,95),0,.26,.71);
    const pig=show(pigG(svg,814,Y,1.62,-1),0,.25);
    const snout=[...pig.children].slice(3),head=mk('g',{},pig);
    snout.forEach(v=>head.appendChild(v));
    const tray=show(troughG(svg,591,Y,151),0,.26);
    const boy=actor(347,251,{hair:true,face:'neutral',pose:'carry',extra:{a1:43,e1:87,head:10}});
    const fruit=pear(boy.root,0,-5,1.32);boy.hold(fruit);
    boy.p(a-.81,'give','neutral',.42,{a1:104,e1:7,lean:13});
    const [x,y]=boy.handAt(),t=a-.39;tl.set(fruit,{opacity:0},t);
    const tossed=pear(svg,x,y-5,1.32);show(tossed,t,.008);
    move(tossed,t,.76,{x:596-x,rotation:124,svgOrigin:x+' '+y},'none');
    move(tossed,t,.22,{y:-31},'power1.out');move(tossed,t+.22,.54,{y:Y-27-y},'power1.in');
    const feet=pig.firstElementChild, stride={phase:0};
    move(stride,.13,a+.57,{phase:4*Math.PI,onUpdate:()=>{
      const x=814,y=Y,legs=[-24,-10,12,26],v=stride.phase;
      const d=legs.map((sx,j)=>{
        const z=v+(j%2?Math.PI:0),lift=Math.max(0,Math.sin(z))*6;
        const footX=x+sx*1.62;
        return 'M'+footX+' '+(y-25)+' L'+(footX-6*Math.sin(z))+' '+(y-lift);
      }).join(' ');
      feet.setAttribute('d',d);
    }});
    move(pig,.13,a+.57,{x:-84});
    move(head,a+.19,.46,{rotation:-27,svgOrigin:'786 378',yoyo:true,repeat:5});
    move(head,a+3.13,.58,{rotation:-14,svgOrigin:'786 378',yoyo:true,repeat:3});
    hide(tossed,a+.62,.42);boy.p(a+.28,'relax','neutral',.54,{head:13});
    boy.p(b-.57,'think','worry',.58);
    const ask=bubble(svg,542,107,275,76,387,213,{kind:'think',t:'我为什么要偷？',s:29,c:GOLD});
    POP(tl,ask,c-.28,.64);boy.p(c+.26,{head:13,lean:5},'sad',.66);
    move([tray,pig],d-.46,.63,{opacity:.58});boy.yes(d-.12,1,4);
  });
})();
