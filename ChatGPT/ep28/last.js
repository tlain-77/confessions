// 第二十八讲《我的存在就是你所赐与的》· 第六句到卷一回顾及收尾。
// 第六至九句的原文另有原文卡。小品从“造我的那一位”开始。
// 据 s33.json 的下标和录音字头排动作，沿用本人录制各讲的图形，神只用光表示。
(() => {
  const {mk, text, GOLD, PAPER, CORAL, WATER} = window.AH;
  const {person, baby, ground, glow, sparkle, bubble, POP, rgba, chair, desk, POSE} = window.FIG;
  const {heartG, sprout, bibleG, crown} = window.FIG13H;
  const {heartGold, rodG, bedG, quiltG, ballG, diceG, drawOn, schoolG} = window.FIG16H;
  const {bookG, openBookG, scrollG, coinG, purseG, wheatG, sackG, podiumG, basinG, held} = window.FIG17H;
  const {beamG, seaG, bob, potG, wheelG, spinIt, dropG} = window.FIG18H;
  const {cisternG, mirrorG, tearG, fall, pickH, shipG, scrollH, bookH, READ, WRITE20, LIGHT, SOFT, WOOD, GREEN, COOL} = window.FIG20H;
  const {magH, flyG, crossG, homeG, tabletsG, lampG, treeG, pigG, troughG, fenceG, sayB} = window.FIG22H;
  const {gobletG, scrollT, rockG, splashG} = window.FIG25H;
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
      const xx=(wx-sx)/(Math.abs(s.f)<.1?.1:s.f)/s.sc,yy=(wy-sy)/s.sc;
      const u=Math.hypot(g.arms[0].el[0]-g.sh[0],g.arms[0].el[1]-g.sh[1]);
      const w=Math.hypot(g.arms[0].wr[0]-g.arms[0].el[0],g.arms[0].wr[1]-g.arms[0].el[1]);
      const bend=Math.acos(Math.max(-1,Math.min(1,(xx*xx+yy*yy-u*u-w*w)/(2*u*w))));
      const shoulder=(Math.atan2(xx,yy)-Math.atan2(w*Math.sin(bend),u+w*Math.cos(bend)))*180/Math.PI;
      const origA=s[a],origE=s[e],sign=hand===1?-1:1;
      const delta=shoulder-sign*s.walk*s.aw*24*Math.cos(s.ph)-origA;
      s[a]+=opacity*(delta-360*Math.round(delta/360));
      s[e]+=opacity*(bend*180/Math.PI-s.walk*s.aw*10-origE);
      return ()=>{s[a]=origA;s[e]=origE;};
    });
  }
  // 所有动作的时刻都在本镜头内。把道具编入小人的手臂，而不是让人和道具各自做位移。
  function scene(first, title, bg, tell, floor=true) {
    window.chapter29(first, title, bg, ({tl, svg, T, end}) => {
      const cast=[], riders=[];
      const follow = (g,point) => {
        riders.push(t=>{const [x,y,r=0,k=1]=point(t);g.setAttribute("transform",`translate(${x} ${y}) rotate(${r}) scale(${k})`);});return g;
      };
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
          const stride=Math.min(p.LEG*.7,Math.abs(x-p.cur.x)/minSteps);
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
      tell({svg,tl,T,end,back,follow,move,show,hide,word,sun,heart,actor,child,reader});
      const attached=cast;
      if(attached.length||riders.length)tl.eventCallback('onUpdate',()=>{
        riders.forEach(fn=>fn(tl.time()));
        for(const p of attached){
          const restore=p._contacts.map(cb=>cb(tl.time())).filter(Boolean);
          // 起身、屈膝时取脚尖与膝盖最低点，避免关节插值把脚送到地面以下。
          const s=p.st;
          if(s.fk>.0001){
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


  // 同一幅蜡笔画贯穿第六句，最后“从哪一样数起”再回到这张纸上。
  const circle=(par,x,y,r,c=GOLD,w=2,fill='none')=>mk('circle',{cx:x,cy:y,r,stroke:c,'stroke-width':w,fill},par);
  const clamp=t=>Math.min(1,Math.max(0,t));
  const ease=t=>.5-.5*Math.cos(clamp(t)*Math.PI);
  const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const steady=(g,x,y,k=1)=>{g.setAttribute('transform','translate('+x+' '+y+') scale('+k+')');return g;};
  const pinned=(p,i=1,dx=0,dy=0)=>{const [x,y]=p.handAt(i,p.st);return [x+dx,y+dy];};
  function picture(parent){
    const sheet=mk('g',{},parent),art=mk('g',{},sheet);
    sheet.insertBefore(mk('rect',{x:-43,y:-31,width:86,height:62,rx:2,stroke:'#e3cf9d','stroke-width':1.7,fill:'#f4e6c5'}),art);
    const strokes=[
      ['M-37,19 Q-14,16 3,19 T37,19','#658354'],
      ['M-28,18 L-28,-3 L-9,-18 L11,-3 L12,18 L-28,18 M-32,0 L-9,-18 L16,1 M-15,17 L-15,4 L-5,4 L-5,17','#ba6044'],
      ['M-23,-1 h5 v5 h-5 v-5 M0,0 h5 v5 h-5 v-5','#54759b'],
      ['M18,-14 a7,7 0 1,0 14,0 a7,7 0 1,0 -14,0 M25,-24 v-2 M15,-14 h-4 M35,-14 h3 M25,-4 v4 M18,-6 l-3,3 M32,-22 l3,-3','#d89222']
    ].map(([d,c])=>line(art,d,c,2.5));
    return {sheet,strokes};
  }
  function crayon(par,c=CORAL){
    const g=mk('g',{},par);
    line(g,'M-14 -23 L-9 -26 L7 4 L7 11 L1 7 Z',c,1.5,'#9a493e');
    line(g,'M-9 -13 L-4 -16 M-3 0 L2 -3',LIGHT,2);return g;
  }
  function praise(c,p,t,d,quiet=false){
    p.p(t,{head:-19,lean:-2,a1:56,e1:72,a2:35,e2:84},'look',d*.25);
    p.p(t+d*.3,{head:-29,a1:125,e1:11,a2:77,e2:42,lean:-4},'smile',d*.32);
    if(!quiet)p.say(t+d*.41,d*.35,'happy','talkh');
    p.p(t+d*.76,{head:-18,a1:108,e1:21,a2:32,e2:95,lean:0},'content',d*.23);
  }
  function inHeart(c,p,t,s=17){
    const g=c.follow(mk('g',{},c.svg),()=>p.chestAt(p.st));
    const h=heartGold(g,0,0,s);c.show(h,t,.5);
    c.move(h,t+.54,.41,{scale:1.13,svgOrigin:'0 0',repeat:Math.max(1,Math.floor((c.end-t-.55)/.41)),yoyo:true});
    return g;
  }
  function reading(c,p,t,d){
    p.p(t,READ,'neutral',d*.22);
    p.p(t+d*.25,{head:24,lean:6,a1:46,e1:83},'look',d*.29);
    p.p(t+d*.61,{head:7,lean:2,a1:50,e1:76},'smile',d*.28);
  }
  // 第六句。先有赐下的光，再有举起的手。经文出处只列在标题处。
  scene(91,'','sunbeams',c=>{
    const {T,end,sun,actor,child,show,hide,move}=c;
    const a=T(91,'本身'),b=T(91,'而且'),d=T(91,'最大的');
    const p=actor(315,305,{beard:true,pose:'pray',face:'sleep'});
    sun(639,114,.02,185,.7);
    p.p(.34,{lean:-5,head:-21,a1:68,e1:48},'look',.86);
    p.p(a,'reachUp','smile',.85,{a2:83,e2:25});
    p.p(b-.2,'pray','content',.8);inHeart(c,p,b+.25,18);
    const k=child(590,186,{appear:b+.26,face:'smile',f:-1});
    k.w(b+.36,435,Math.max(.85,d-b-.27));
    p.p(d-.27,{head:14,lean:13,a1:70,e1:3},'happy',.59);
    k.p(d-.1,'reachUp','grin',.56);touch(p,1,d-.24,end+.5,()=>pinned(k,1),.42);
    k.yes(d+.69,1,8);
  });
  scene(92,'诗篇 16:2','prayer',c=>{
    const {T,sun,actor,end,show,svg}=c,p=actor(411,326,{beard:true,pose:'kneelPray',face:'sleep'});
    const a=T(92,'你是'),b=T(92,'我的好处');
    sun(636,86,0,195);show(beamG(svg,633,93,Y,225,.14),a,.97);
    p.p(.2,{lean:16,head:23},null,.65);
    p.p(a,{lean:0,head:-24,a1:79,e1:39},'look',.6);p.say(a+.35,Math.max(.48,b-a-.45),'smile');
    p.p(b,{lean:-4,head:-19,a1:124,e1:10,a2:105,e2:8},null,.65);
    p.p(b+(end-b)*.56,'kneelPray','content',.86,{head:6});
  });
  scene(93,'','dawn',c=>{
    const {T,child,end,actor,show,hide,svg}=c, a=T(93,'童年'),b=T(93,'歌颂');
    const p=actor(263,284,{beard:true,pose:READ,face:'smile'});p.book(0,.63,2);
    p.yes(.4);p.p(.98,{head:8,a1:71,e1:10},'happy');
    const boy=child(472,239,{face:'grin',appear:a-.53});
    boy.w(a-.52,589,Math.max(.72,b-a));boy.p(a-.37,{lean:7,a1:22,e1:62},'happy',.5);
    c.sun(779,104,a,122);
    p.p(b-.48,{a1:108,e1:13,head:-15},'look',.6);
    boy.p(b-.4,'open','grin',.52,{a2:-61,head:-18});boy.p(b+.14,'reachUp',null,.58);
    boy.say(b+.08,end-b-.28,'happy','talkh');boy.beat(b+.34,end-b-.51,.12);
  });

  // 父亲递蜡笔，母亲把纸送到孩子另一只手，纸上四笔沿笔尖依次落下。
  scene(94,'','cassatt',c=>{
    const {T,actor,child,svg,end,move,show,hide,follow,tl}=c;
    const a=T(94,'一个小孩子'),b=T(94,'爸爸'),d=T(94,'蜡笔'),e=T(94,'妈妈'),f=T(94,'纸上'),h=T(94,'画了一幅画');
    const boy=child(238,302,{face:'smile'}),father=actor(233,351,{beard:true,face:'smile',f:1,appear:a-.58}),
      mom=actor(803,344,{dress:true,veil:true,f:-1,face:'smile',appear:d-.49});
    boy.w(.1,447,Math.max(1.04,a-.18));boy.turn(tl,a-.1,-1,.27);
    boy.p(a+.12,{lean:3,head:-13,a1:55,e1:45},'look',.43);
    father.w(a-.3,286,Math.max(.7,b-a+.3));father.p(b-.31,'give','happy',.59,{lean:18,head:8});
    const cr=crayon(svg),sheet=picture(svg);
    const left=()=>[388,262],right=()=>[550,285];
    show(cr,b-.48,.37);touch(father,1,b-.37,d+.52,left,.31);touch(boy,1,b-.23,d+.43,left,.37);
    boy.p(b,{a2:38,e2:50,lean:5,head:-3},'happy',.4);
    father.p(d+.17,'stand','smile',.68,{head:16});father.yes(d+.88);
    boy.turn(tl,d+.35,1,.26);boy.p(d+.53,{a1:37,e1:54,a2:60,e2:27,head:-5,lean:7},'smile',.4);
    mom.w(d-.44,660,Math.max(.95,e-d+.43));mom.p(e-.25,'give','happy',.65,{lean:23,head:5});
    const handoff=f-.06;
    touch(mom,1,e-.4,f+.53,()=>[584,278],.38);
    touch(boy,2,e-.2,f+.51,()=>[514,284],.3);
    show(sheet.sheet,e-.35,.45);
    const X=526,Z=269,k=.86;
    // 纸贴近孩子，孩子身体向前探。落笔的轨迹取同一条 SVG 路径上的点。
    const pos=t=>blend(right(),[X,Z],ease((t-handoff)/.65));
    follow(sheet.sheet,t=>[...blend(pinned(mom,1,-34,7),pos(t),ease((t-e+.23)/.47)),0,k]);
    touch(boy,2,f+.31,end+1,t=>[pos(t)[0]-32,pos(t)[1]+20],.18);
    mom.p(f+.21,'bow','smile',.6,{lean:9,head:8});
    boy.p(f+.03,{head:18,lean:22,hy:12,a1:58,e1:30},'look',.49);
    const start=Math.min(h-.34,end-1.42),length=end-start-.07;
    const cuts=[0,.17,.6,.74,1],lens=sheet.strokes.map(p=>p.getTotalLength());
    const tip=t=>{
      const u=clamp((t-start)/length),n=u<cuts[1]?0:u<cuts[2]?1:u<cuts[3]?2:3;
      const v=(u-cuts[n])/(cuts[n+1]-cuts[n]);
      const q=sheet.strokes[n].getPointAtLength(lens[n]*v);
      return [X+k*q.x-7,Z+k*q.y-11];
    };
    sheet.strokes.forEach((p,i)=>{
      p.setAttribute('stroke-dasharray',lens[i]+.1);p.setAttribute('stroke-dashoffset',lens[i]+.1);
      move(p,start+length*cuts[i],(cuts[i+1]-cuts[i])*length,{attr:{'stroke-dashoffset':0}},'none');
    });
    touch(boy,1,start-.3,end+.5,tip,.27);
    follow(cr,t=>{
      if(t<d+.3)return [...blend(pinned(father),left(),ease((t-b+.3)/.39)),22];
      if(t<d+.81)return [...blend(left(),[493,283],ease((t-d-.3)/.51)),20];
      return [...blend(pinned(boy),tip(t),ease((t-start+.29)/.29)),0];
    });
    father.p(h-.4,{lean:8,head:14,a1:13,e1:23},'happy',.5);mom.yes(h+.22,1,6);
    boy.p(end-.51,{head:1,lean:18},'grin',.41);
  });
  // 孩子先把画举高给父母看，交到妈妈手上后，爸爸蹲下迎他。
  scene([94,'跑过来'],'','dehooch',c=>{
    const {actor,child,T,end,follow,svg,tl,move}=c;
    const a=T(94,'送给'),b=T(95),e=T(95,'收到'),d=T(95,'高兴');
    const mom=actor(765,323,{f:-1,dress:true,veil:true,face:'look'}),dad=actor(908,332,{f:-1,beard:true,face:'smile'});
    const boy=child(143,244,{face:'grin',pose:'carry',extra:{aw:.12,lean:6}});
    const pic=picture(svg).sheet;
    const arrive=Math.max(a+.68,b-.23);
    boy.w(.02,560,arrive-.02,{stride:63});
    boy.p(.35,{head:-9,lean:8,a1:59,e1:45,a2:63,e2:36},'happy',.51);
    boy.p(arrive-.36,'give','grin',.45,{a1:93,e1:6,lean:3,head:-22});
    mom.w(a-.12,703,Math.max(.7,arrive-a+.16));
    mom.p(a+.04,{head:15,lean:15,a1:52,e1:14},'smile',.72);
    dad.p(b-.36,{lean:9,head:14,a1:32,e1:13},'look',.48);dad.yes(b+.38);
    boy.yes(b+.19);boy.say(b+.74,.73,'smile','talkh');
    const gift=[625,263],take=e+.57;
    mom.p(e-.69,'kneel1','happy',.66,{lean:2,a1:65,e1:19});
    const fixed=t=>[...blend(gift,[652,303],ease((t-take)/.6)),0];
    const center=t=>t<take?blend(pinned(boy,1,14,-12),gift,ease((t-arrive+.34)/.53)):fixed(t);
    follow(pic,t=>[...center(t).slice(0,2),t<arrive?Math.sin(boy.st.ph)*4:-2,.97]);
    touch(boy,1,arrive-.26,take+.27,()=>[591,273],.23);
    touch(mom,1,e-.44,end+1,t=>[center(t)[0]+34,center(t)[1]+11],.35);
    touch(mom,2,e-.27,end+1,t=>[center(t)[0]+4,center(t)[1]+28],.34);
    boy.p(take-.06,'stand','smile',.48,{head:-8});
    dad.w(e-.69,805,1.16);dad.p(d-.41,'open','laugh',.58,{lean:5,head:7,a1:71,a2:-67});
    dad.say(d+.31,.8,'happy','talkh');mom.yes(d+.05,2,9);mom.face(tl,d+.14,'laugh');
    boy.p(d+.11,'open','laugh',.53,{a1:114,a2:-93});
    boy.hop(tl,d+.39,16,1,.26);
    window.FIG.hearts(tl,svg,687,170,d+.19,3,{s:12});
  });
  scene(96,'','grace',c=>{
    const {child,svg,sun,show,end}=c,p=child(410,270,{pose:'carry',face:'smile'}),pic=picture(p.root).sheet;
    p.hold(pic,1,15,-16);sun(650,91,.16,181);
    p.p(.27,'give','look',.62,{head:-26,a1:91,a2:76});
    p.p(end*.47,'kneelUp','content',.8,{a1:115,a2:108,lean:0,head:-15});
    p.yes(end-.71,1,6);
  });
  scene(97,'历代志上 29:14','harvest',c=>{
    const {T,end,actor,svg,sun,show,move,follow}=c;
    const a=T(97,'万物'),b=T(97,'从你而来'),d=T(97,'我们把'),e=T(97,'献给你');
    const p=actor(402,295,{beard:true,face:'look',pose:'pray'});
    sun(623,89,.14,173);p.p(.27,'pointUp',null,.73,{head:-22,a2:37,e2:83});
    p.p(a,'give','smile',.67,{lean:0,head:-16,a1:68,e1:42,a2:73,e2:19});
    const grain=mk('g',{},svg);
    for(let i=-1;i<=1;i++){
      const g=mk('g',{transform:'rotate('+(i*22)+')'},grain);
      line(g,'M0 8 V-61',GOLD,2.2);
      for(let j=0;j<4;j++)line(g,'M0 '+(-24-j*9)+' q-10 -1 -9 -10 q8 1 9 10 q10 -1 9 -10 q-8 1 -9 10',GOLD,1.3,'#ca9854');
    }
    show(grain,a,.62);
    follow(grain,t=>[...blend([588,142],pinned(p,1,0,0),ease((t-a)/(d-a-.15))),-12]);
    p.p(b,{head:2,a1:63,e1:45},'happy',.62);
    p.p(d,'kneelPray','content',.69,{head:8,a1:53,e1:68,a2:48,e2:72});
    p.p(e-.65,'kneelUp','smile',.84,{a1:113,e1:13,a2:107,e2:24,head:-18});
  });


  // 第七句。三件好东西在 101、103、107 和收束处采用相同的形状与次序。
  function tokens(parent,i,x,y,k=1){
    const outer=steady(mk('g',{},parent),x,y,k),g=mk('g',{},outer);
    const obj=[()=>ballG(g,24),()=>crown(g,0,13,1),()=>openBookG(g,0,0,.75)][i]();
    gsap.set(obj,{opacity:1});return g;
  }
  function claps(c,p,t,d){
    const n=Math.max(1,Math.floor(d/.35));
    p.p(t-.22,{a1:42,e1:42,a2:66,e2:59},'happy',.21);
    c.move(p.st,t,d/(2*n),{a1:64,e1:38,a2:57,e2:50,yoyo:true,repeat:2*n-1,onUpdate:p.draw});
    p.yes(t+.09,Math.max(1,Math.round(d/1.3)),5);
  }
  scene(99,'','study',c=>{
    const {reader,T,end,word,svg,show,move}=c,p=reader(282,329,{beard:true});
    p.write(.16,1.47);p.p(1.7,{head:-5,lean:0,a1:42,e1:71},'look',.64);
    const a=T(99,'最要紧'),b=T(100),d=T(100,'根');
    const h=show(heartG(svg,660,193,61),a-.42,.64);
    p.yes(a+.48);p.p(b,{head:17,lean:5,a1:30,e1:55},'sad',.65);
    const paths=['M660 247 Q664 295 616 338 L580 381 M630 322 Q620 357 631 375','M662 244 Q660 299 697 320 Q744 354 763 359 M711 332 L706 381','M661 271 L651 337 L664 387'];
    paths.forEach((s,i)=>drawOn(c.tl,window.FIG.pen(svg,s,{c:clay,w:3}),d-.57+i*.11,.74));
    move(h,d,.47,{scale:1.08,svgOrigin:h._o,yoyo:true,repeat:1});p.write(d+.28,Math.max(.47,end-d-.42));
  });
  scene(101,'','games',c=>{
    const {T,child,word,svg,end,show,move}=c;
    const p=child(168,255,{face:'look'}),a=T(101,'本身'),b=T(101,'快乐');
    p.w(.1,310,Math.max(1,a));p.p(a,'open','grin',.66,{a2:-47,a1:97,head:-7});
    ['快乐','高贵','真理'].forEach((s,i)=>{
      const t=T(101,s),x=488+i*164;
      const obj=tokens(svg,i,x,237,1.35);
      show(obj,t-.22,.37);move(obj,t-.18,.57,{y:-18},'power2.out');
      word(t,x,316,s,LIGHT,28);
      p.p(t-.22,{a1:105-i*9,e1:5,head:-15+i*7,lean:i*4},i===2?'happy':null,.45);
    });p.yes(end-.63);
  });
  scene(102,'','wanderer',c=>{
    const {T,tl,end,actor,sun,show,svg,move,hide}=c;
    const a=T(102,'不在神'),b=T(102,'偏偏'),d=T(102,'自己');
    const p=actor(396,282,{f:-1,face:'worry',pose:'think'});
    const gl=sun(172,96,.22,134);p.p(.61,'shrug','look',.58);
    p.p(a-.34,'pointUp','neutral',.46,{head:-17});
    p.p(a+.55,'tense','frown',.51,{head:17});
    [0,1,2].forEach(i=>show(tokens(svg,i,687+98*i,256),b-.71+.27*i));
    p.w(b-.51,609,d-b-.11);hide(gl,b+.44,1.65);
    p.p(b+.23,{head:9,a1:50,e1:28},'grin',.43);
    p.p(d-.93,'reach','look',.55,{lean:14});
    p.p(d-.3,'crossF','neutral',.62,{lean:0,head:24});
    touch(p,1,d-.17,end+.4,()=>p.chestAt(p.st),.39);inHeart(c,p,d,15);p.yes(d+.72);
  });
  // 逐格接力，前一格失落的结果留着，下一格才开始追。
  function threeFalls(c,i,go,fallAt){
    const {svg,child,word,move,show,hide,tl,end}=c;
    const x=130+315*i,d=fallAt-go,start=Math.max(.03,go-.4);
    const obj=tokens(svg,i,x+95,204,1.05);
    show(obj,start,.47);move(obj,start,Math.max(.6,d),{y:-29});
    const p=child(x-45,220,{appear:start,face:'smile'});
    p.w(start,x+18,d+.2);
    p.p(start+.15,'reachUp','grin',Math.max(.47,d*.48),{a1:125,a2:111});
    p.hop(tl,fallAt-.52,27,1,.23);hide(obj,fallAt-.2,.5);
    p.p(fallAt-.21,'squat','wow',.32,{a1:104,a2:-60,head:6,lean:7});
    p.p(fallAt+.14,i===0?'sitFloor':i===1?'kneelPray':'kneel1',i===0?'cry':i===1?'sad':'worry',.43,{head:16,lean:12});
    if(i===0){p.tears(tl,fallAt+.47,1.35);p.p(fallAt+.77,'hugKnees','sad',.57);}
    if(i===1){p.blush(tl,fallAt+.41);p.p(fallAt+.55,{a1:39,e1:142,a2:33,e2:149,head:20},'sleep',.5);}
    if(i===2)p.p(fallAt+.5,{head:6,lean:-4,a1:24,e1:130},'worry',.49);
    word(fallAt,x+48,123,['痛苦','耻辱',i===2&&c.summary?'荒谬':'错误'][i],CORAL,29);
    if(end-fallAt>2.8){p.yes(fallAt+1.46,1,7);p.p(end-1.26,{head:5,lean:4},'sad',.75);}
  }
  scene(103,'','rainy',c=>{
    const {T}=c;
    ['他找快乐','他找高人一等','他找真理'].forEach((s,i)=>threeFalls(c,i,i?T(103,s):.36,T(103,['痛苦','耻辱','错误'][i])-.2));
  });
  scene(104,'','tavern',c=>{
    const {actor,T,svg,end,follow,move,show,hide,tl}=c;
    const p=actor(413,351,{pose:'sit',face:'smile',extra:{a1:51,e1:65,head:8}});
    svg.insertBefore(chair(svg,p,413,Y),p.outer);
    const a=T(104,'酒里'),b=T(104,'快乐'),d=T(104,'最后'),e=T(104,'宿醉');
    const cup=gobletG(svg,0,-15,.47),top=279;
    svg.insertBefore(desk(svg,483,707,top,Y),p.outer);
    show(cup,0,.32);show(cup.wine,.14,.43);
    const jug=mk('g',{},svg);
    line(jug,'M609 279 L607 222 Q606 207 618 202 V181 H633 V202 Q645 205 645 223 L644 279Z',GREEN,2.4,'#233a30');
    line(jug,'M609 236 L643 236 L643 261 L609 261Z',WOOD,1.8,'#544439');
    const sip=t=>ease((t-a+.22)/(b-a+.2))*(1-ease((t-b-.39)/Math.max(.52,d-b)));
    const hand=t=>blend([524+39*ease((t-d+.51)/.64),263],[461,224],sip(t));
    follow(cup,t=>[...hand(t),-37*sip(t)]);
    touch(p,1,.15,d+.47,hand,.37);
    p.p(.21,{head:12,lean:6},'grin',.64);p.p(a-.13,{lean:2,head:-11},'happy',.53);
    hide(cup.wine,b-.11,.63);p.p(b+.24,{head:-15,lean:-7},'content',.44);
    p.p(d,{head:19,lean:21,a1:20,e1:116,a2:12,e2:86},'tired',.68);
    p.p(e,{head:14,lean:37,a1:39,e1:139,a2:28,e2:64},'worry',.7);
    p.sweat(tl,e+.22);p.shakeBody(tl,e+.4,.74,.32,3);
    p.p(end-.98,{head:29,lean:31,a2:2,e2:132},'sleep',.75);
  });
  scene([104,'有人想在升职'],'','station',c=>{
    const {actor,child,T,svg,show,move,hide,end,tl}=c,a=T(104,'升职'),b=T(104,'被人看重'),d=T(104,'丢了家');
    const house=show(homeG(svg,171,Y,2.1),0,.3);house.lit(tl,.04);
    const son=child(344,176,{face:'happy',pose:'wave'}),p=actor(451,239,{face:'look'});
    const steps=show(window.FIG25H.stairsG(svg,562,Y,3,58,35),.1,.5);
    son.waveHand(tl,.02,1.23,.94);p.w(.03,531,Math.max(.68,a));
    const span=Math.max(.39,(b-a+.37)/3);
    for(let j=0;j<3;j++){
      const t=a+.01+j*span;
      p.w(t,588+58*j,span,{stride:58});p.to(tl,t,span*.87,{y:Y-35*(j+1)},'sine.out');
      p.hop(tl,t,4,1,span*.46);
    }
    const adult=actor(849,245,{f:-1,appear:a+.24,face:'smile'});
    claps(c,adult,b,1.42);p.p(b+.25,'open','grin',.53,{head:-12,a2:-50});
    const cr=crown(p.headG,0,-21,.78);show(cr,b+.52);
    son.p(b+.19,'stand','sad',.63,{head:15});
    hide([son.outer,house],d-.9,1.13);hide([adult.outer,cr],d-.34,.86);
    p.p(d-.49,'stand','wow',.49);p.turn(tl,d-.15,-1,.34);
    p.p(d+.27,'reach','worry',.5,{head:17,lean:13});
    p.p(end-.64,'bow','sad',.51);
  });
  scene([104,'有人想在做自己'],'','portrait',c=>{
    const {actor,T,svg,show,end,tl}=c,m=mirrorG(svg,652,Y,204,314);show(m.g,0,.4);
    const a=T(104,'做自己'),d=T(104,'最后发现'),e=T(104,'靠不住');
    const p=actor(414,297,{face:'smile'}),r=actor(655,275,{f:-1,y:Y-24,face:'smile',parent:m.inner,c:sky});
    [p,r].forEach((v,i)=>{
      v.p(.12,'cross','grin',.53);v.yes(a-.17);
      v.p(a+.32,'point','happy',.65,{head:-9,lean:4,a1:93});
      v.p(d-.57,'think','look',.63);
      v.p(d+.37,'tense','worry',.58,{head:14,lean:12});
      v.shakeBody(tl,e-.24,.67,.67,3);
      v.p(e-.08,'kneel1','sad',.8,{lean:12,head:17});
      v.p(end-.63,{a1:10,e1:31,head:25},'sleep',.54);
    });
  });
  scene(105,'第三句','games',c=>{
    const {T,child,tl,word,svg,move,show,hide}=c,a=T(106),b=T(106,'逃避');
    const boy=child(451,261,{face:'look',pose:'think'});
    boy.yes(.34);boy.p(1.1,'shrug','worry',.67);boy.p(a,'stand','neutral',.54);
    boy.p(b-.12,'tense','wow',.47,{lean:-12,a1:72,e1:39,head:5});
    ['痛苦','耻辱','愚昧'].forEach((s,i)=>{
      const t=T(106,s),x=620+i*109;
      word(t-.23,x,263,s,CORAL,29);boy.p(t,{head:-12+10*i},null,.3);
    });
    boy.w(b+.48,157,Math.max(.85,c.end-b-.74));boy.p(b+.77,{lean:14,a1:12,e1:41},'worry',.56);
  });
  scene(107,'','avenue',c=>{
    const {T,end,child,svg,tl,show,hide,move,word}=c;
    const a=T(107,'一路追'),b=T(107,'追到最后'),d=T(107,'掉进去'),e=T(107,'正是');
    const y=317;
    ground(svg,20,593,y);ground(svg,908,970,y);
    line(svg,'M590 317 L617 433 L880 433 L910 317',clay,3,rgba(clay,.11));
    const p=child(114,214,{y,face:'grin'});p.w(.06,571,d-.23,{stride:55,ease:'power1.in'});
    p.p(a-.19,{lean:8,head:-8,a1:56,e1:31},'happy',.6);
    [0,1,2].forEach(i=>{
      const obj=tokens(svg,i,276+i*104,192-17*i,.86);
      show(obj,i*.15,.32);move(obj,.16,d-.18,{x:444,y:-71},'power1.in');hide(obj,d-.11,.54);
    });
    p.p(b,'reach','grin',.5,{head:-12,lean:17});
    p.p(d-.18,'open','wow',.36,{a2:-92});
    p.to(tl,d-.12,.63,{x:728,y:430},'power2.in');p.p(d+.21,'sitFloor','worry',.34);
    p.p(d+.68,'hugKnees','sad',.48);
    ['痛苦','耻辱','愚昧'].forEach((s,i)=>word(e-.19+i*.16,605+118*i,242,s,CORAL,28));
    p.sweat(tl,d+.69,.6);
  },false);
  scene(108,'罗马书 1:25','money',c=>{
    const {T,actor,svg,show,move,hide,sun,end}=c;
    const a=T(108,'虚谎'),b=T(108,'敬拜'),d=T(108,'受造之物'),e=T(108,'不敬奉');
    const p=actor(345,279,{beard:true,f:-1,face:'look',pose:'pointUp',extra:{head:-22}});
    const g=sun(144,92,0,160);
    p.p(.53,'pray','neutral',.8);p.yes(1.49);
    const altar=show(podiumG(svg,714,854,299,Y),a-.68,.53);
    const bag=show(purseG(svg,785,261,2),a-.17,.54);
    [0,1,2].forEach(i=>show(coinG(svg,734+i*14,291-i*7,9),a+.1*i));
    show(crown(svg,784,187,1.68),b-.32);
    p.w(a-.22,550,Math.max(.84,b-a+.54));p.p(a+.05,{head:-7},'grin',.55);
    p.p(b+.27,'kneelUp','happy',.81,{a1:123,a2:111,head:-15});
    p.p(d+.2,'kneelPray','sleep',.78);
    p.p(e,{lean:39,head:19,a1:53,e1:20,a2:43,e2:14},'sleep',.96);
    move(g,e,1.04,{opacity:.44});
  });
  scene(109,'罗马书 1:25','dawn',c=>{
    const p=c.actor(407,308,{pose:'kneelPray',beard:true,face:'sleep'});
    c.sun(634,108,.03);praise(c,p,.02,c.T(110)-.09,true);
    p.p(c.T(110)-.06,'kneelPray','content',.6);p.yes(c.T(110)+.57);
  });
  // 与第十八讲中耶利米书的原动画共用池壁、裂缝、水位和水滴。镐尖落到地面时才飞出土块。
  scene(111,'耶利米书 2:13','niagara',c=>{
    const {T,end,actor,svg,sun,show,move,hide,tl,word,follow}=c;
    const a=T(111,'两件恶事'),b=T(111,'离弃'),d=T(111,'为自己'),e=T(111,'破裂'),f=T(111,'不能存水');
    const y=336;
    ground(svg,27,962,y);sun(157,128,.12,117);
    show(rockG(svg,147,y,146,116),0,.46);
    mk('ellipse',{cx:236,cy:y+1,rx:84,ry:10,fill:rgba(WATER,.34),stroke:sky,'stroke-width':2},svg);
    for(let i=0;i<3;i++){
      const r=line(svg,'M'+(175+i*7)+' 247 q27 9 33 42 t32 47',i===1?PAPER:WATER,3.4);
      r.setAttribute('stroke-dasharray','19 8');
      move(r,.01,end,{attr:{'stroke-dashoffset':-27*23}},'none');
    }
    const man=actor(352,243,{y,f:-1,pose:'kneel1',face:'content'});
    man.p(.28,{lean:19,head:11,a1:45,e1:6},'smile',.73);
    man.p(1.18,{lean:2,head:-6,a1:35,e1:113},'content',.71);
    man.p(a-.42,'stand','look',.8);
    man.w(b-.18,587,d-b+.09);
    man.p(b+.27,{head:6,lean:3},'neutral',.51);
    const ci=cisternG(svg,774,y,203,73);show(ci.g,d,.19);drawOn(tl,ci.wall,d+.18,e-d-.1);
    const pk=mk('g',{},svg);
    line(pk,'M0 12 L0 -85',WOOD,5.3);line(pk,'M-26 -76 Q0 -98 26 -76',sky,5.7);
    const span=Math.max(.55,(e-d-.14)/3);
    const tool=t=>{
      const u=clamp((t-d)/(span*3))*3,v=u>=3?1:u%1;
      const n=v<.41?1-ease(v/.41):ease((v-.41)/.48);
      return [638+n*6,144+n*115,48+n*103];
    };
    follow(pk,tool);show(pk,d-.18,.31);hide(pk,e-.16,.3);
    touch(man,1,d-.3,e+.16,tool,.29);
    touch(man,2,d-.24,e+.18,t=>{const [x,y,r]=tool(t);return [x+Math.sin(r*Math.PI/180)*17,y-Math.cos(r*Math.PI/180)*17];},.24);
    for(let j=0;j<3;j++){
      const t=d+j*span;
      man.p(t-.09,{lean:-7,head:5,hy:0},'frown',span*.42);
      man.p(t+span*.37,{lean:29,head:10,hy:23},null,span*.49);
      for(let k=0;k<3;k++){
        const rock=circle(svg,683,y-3,2+k,WOOD,1,WOOD);show(rock,t+span*.82,.07);
        move(rock,t+span*.84,.21,{x:9+9*k,y:-19-11*k},'power1.out');
        move(rock,t+span*.84+.21,.25,{x:20+14*k,y:0,opacity:0},'power2.in');
      }
    }
    man.p(e-.03,'stand','smile',.47,{lean:16,head:19});
    ci.level(tl,e-.73,.88,.75);ci.cracks.forEach((r,i)=>drawOn(tl,r,e+.09*i,.32));
    man.p(e+.33,'tense','wow',.47,{head:15});
    ci.level(tl,f-.32,0,Math.max(.77,end-f-.18));
    [0,1,2,3,4].forEach(i=>fall(tl,tearG(svg,748+54*(i%2),417,6),f-.12+i*.24,44,.52));
    man.p(f+.24,'kneel1','sad',.75,{lean:23,head:19});
  },false);

  scene(112,'','study',c=>{
    const {actor,T,end}=c,p=actor(363,291,{pose:READ,beard:true,face:'look'});
    p.book(0,.75,2);p.p(.15,{head:-4,lean:2,a1:45,e1:45},'smile',.64);
    p.say(.58,end-.8,'smile');p.p(T(112,'讲道'),{a1:71,e1:55,head:-9},null,.58);
    p.beat(1.47,1.22,.34);p.p(T(112,'比方'),{a1:78,e1:9,lean:6,head:4},null,.62);
    p.yes(end-.74);
  });
  // 戒指在两只手相会时才换手。新娘转身，先前指向新郎的目光和心都落在小小的戒指上。
  scene([112,'一个新郎'],'','kiss',c=>{
    const {T,end,actor,follow,svg,tl,show,word}=c;
    const a=T(112,'做了'),b=T(112,'戒指'),d=T(112,'却爱'),e=T(112,'胜过'),f=T(113),h=T(113,'放错');
    const man=actor(256,293,{pose:'carry',face:'smile',hair:true,extra:{head:17,aw:.12}});
    const wife=actor(678,281,{f:-1,pose:'pray',face:'look',veil:true,dress:true});
    man.w(.04,398,Math.max(.9,b-.33));wife.w(.46,580,Math.max(.87,b-.49));
    man.p(a-.45,'give','smile',.83,{head:13});wife.p(a+.13,'give','happy',.72,{head:16});
    const ring=mk('g',{},svg);circle(ring,0,-15,15,GOLD,4);
    line(ring,'M-9 -33 L-5 -39 H5 L9 -33 L0 -27 Z',GOLD,2,'#e9dfce');
    const meet=t=>[490,229-6*ease((t-b+.32)/.73)];
    const arrival=b+.32;
    touch(man,1,b-.69,arrival+.36,meet,.35);touch(wife,1,b-.63,arrival+.36,meet,.35);
    follow(ring,t=>{
      const p=t<arrival?man:wife,u=ease((t-b+.69)/.35)*(1-ease((t-arrival)/.36));
      return blend(pinned(p),meet(t),u);
    });
    show(ring,a-.3,.49);sparkle(tl,svg,490,188,b-.06,{r:30});
    man.p(b+.45,'stand','happy',.7,{a1:36,e1:62,head:1});
    wife.p(b+.46,{a1:44,e1:96,a2:39,e2:87,head:11},'grin',.58);
    wife.p(d-.25,{a1:51,e1:101,head:6,lean:-3},'happy',.6);
    wife.turn(tl,e-.55,1,.46);wife.w(e+.02,689,1.33,{amp:.32});
    wife.p(e+.07,{a1:57,e1:74,a2:41,e2:72,head:7,aw:.12},'grin',.52);
    man.p(e+.1,'reach','wow',.66,{head:1});man.p(e+1.05,'stand','sad',1,{head:21,lean:6});
    wife.p(f-.17,{a1:56,e1:85,lean:-2,head:9},'happy',.79);
    const love=show(heartG(svg,0,0,20),f+.7,.57);
    follow(love,t=>blend(wife.chestAt(wife.st),pinned(wife,1,0,-71),ease((t-h+.75)/1.06)));
    man.p(h-.6,'think','worry',.6,{head:8});man.p(h+.23,'stand','sad',.8,{head:18});
    wife.p(h+.15,{a1:51,e1:95,head:12},'content',.63);
  });
  // 卷一三段旧事并列：读狄多，受喝彩，学文法。
  scene(114,'','dido',c=>{
    const {child,T,end,actor,svg,show,move,hide,word,tl}=c;
    const a=T(114,'狄多'),b=T(114,'比赛'),d=T(114,'文法'),e=T(115),f=T(115,'可是');
    const book=pages(c,500,242,2.3,.41,a-1.55,5);
    const label=word(.37,500,132,'卷一',GOLD,39);
    hide([book,label],a-1.04,.69);
    const read=child(124,208,{face:'smile',pose:READ,appear:a-.79});
    read.book(a-.8,.63);reading(c,read,a-.46,b-a+.3);
    const ship=show(shipG(svg,195,159,.71,1),a-.28);move(ship,a,b-a+.82,{x:-48,y:5});
    word(a-.16,178,66,'狄多的故事',LIGHT,26);
    const boy=child(499,225,{face:'smile',appear:b-.62,pose:'bow'});
    [399,600].forEach((x,i)=>{const p=actor(x,179,{appear:b-.38,f:i?-1:1});claps(c,p,b+.03+i*.11,d-b-.08);});
    boy.p(b-.18,'stand','grin',.66,{lean:-4,head:-12});
    boy.p(b+.59,'open','happy',.54,{a1:104,a2:-85});boy.hop(tl,b+.73,18);
    word(b-.22,500,66,'比赛的掌声',LIGHT,26);
    const pupil=child(759,204,{pose:'think',face:'look',appear:d-.45});
    const grammar=show(scrollT(svg,867,188,'文法',{s:27}),d-.29);
    word(d-.18,842,66,'文法的规矩',LIGHT,26);
    pupil.p(d-.12,'pointUp','smile',.5,{a1:111,head:-12});pupil.yes(d+.5);pupil.say(d+.62,.67,'smile');
    [read,boy,pupil].forEach((p,i)=>{
      p.p(e-.1+i*.16,{head:-8,a2:32,e2:65},'smile',.55);
      p.p(f+i*.14,{head:21,lean:4,a2:15,e2:27,...(i?{a1:13,e1:33}:{})},'neutral',.72);
    });
    [ship,grammar].forEach(g=>move(g,f+.25,.85,{opacity:.37}));
  });
  scene(116,'','money',c=>{
    const {actor,svg,tl,T,end,word,show,move,hide}=c;
    const a=T(116,'人那里'),b=T(116,'钱那里'),d=T(116,'古人'),e=T(117),f=T(117,'可是'),h=T(117,'所以');
    const p=actor(140,263,{face:'look'}),friend=actor(390,252,{f:-1,appear:.12,face:'smile'});
    p.w(.09,222,1.05);p.p(a+.08,'give','smile',.52);
    friend.p(a+.17,'give','happy',.57);
    touch(friend,1,a+.3,b-.12,()=>pinned(p),.32);
    friend.yes(a+.75);p.say(a+.87,.68,'happy','talkh');
    const love=word(a+.17,305,108,'快乐',LIGHT);
    const gold=show(purseG(svg,552,373,2.6),b-.75);
    [0,1,2].forEach(i=>show(coinG(svg,474+22*i,408-2*i,13),b-.15+i*.17));
    friend.fade(tl,b-.56,0,.53);
    p.p(b-.58,'stand',null,.39);p.w(b-.61,435,1.29);p.p(b+.43,'squat','grin',.51,{head:16,lean:12});
    const safe=word(b+.11,533,108,'安全',LIGHT);
    p.p(d-.9,'stand','look',.55);p.w(d-.53,717,1.56);
    const bk=p.book(d+.55,.81);p.p(d+.54,READ,'look',.63);p.p(d+1.19,{head:22,lean:6},'smile',.55);
    const truth=word(d+.03,758,108,'真理',LIGHT);
    p.yes(e+.09);p.p(e+.92,{head:8,lean:0,a1:42,e1:61},'neutral',.49);
    hide([love,safe,truth,bk],f,.72);p.p(f+.18,'stand','worry',.47);
    p.p(f+.82,'think','sad',.64,{head:19});
    p.w(h-.72,640,1.49);p.p(h-.56,'tense','worry',.54,{head:15});
    p.w(h+.98,791,1.63);p.p(h+1.15,'think','worry',.74,{lean:9,head:17});p.sweat(tl,h+1.64);
  });
  // 杯子只有这么大。酒面抵住杯沿时出现裂纹，随后杯壁裂开，液面退下。
  function fillCup(c,x,y,k,a,d,shade){
    const cup=c.show(gobletG(c.svg,x,y,k,{fill:shade}),0,.42);
    gsap.set(cup.wine,{scaleY:.02,scaleX:.10,svgOrigin:cup.bot});
    c.show(cup.wine,a,.2);c.move(cup.wine,a,d,{scaleY:1,svgOrigin:cup.bot},'sine.out');
    c.move(cup.wine,a,d,{scaleX:1,svgOrigin:cup.bot},'power2.out');return cup;
  }
  scene(118,'','vanitas',c=>{
    const {actor,T,end,svg,tl,show,move,hide}=c,a=T(118,'有体积'),b=T(119),d=T(119,'崩溃'),e=T(119,'虚空');
    const p=actor(357,275,{pose:'point',face:'look',extra:{head:3}});
    const cup=fillCup(c,623,296,1.88,a-.34,b-a+.87,'#6291a4');
    p.p(a-.24,'reach','smile',.67,{a1:95,e1:17,head:-9});p.yes(b-.14);
    p.p(b+.44,'stand','look',.56,{head:4});
    const cracks=['M643 165 l-25 43 13 19 -31 49 13 42','M630 227 l28 8 31 -16','M601 275 l-28 -7 -25 -22'];
    cracks.forEach((s,i)=>{
      const crack=window.FIG.pen(svg,s,{c:PAPER,w:2});
      drawOn(tl,crack,d-.55+i*.17,.37);hide(crack,d+.07,.31);
    });
    move(cup.wine,d-.22,.77,{scaleY:.01,scaleX:.15,opacity:0,svgOrigin:cup.bot},'power2.in');
    move(cup,d,.84,{scaleY:.11,opacity:0,svgOrigin:'623 418'},'power2.in');
    for(let i=0;i<7;i++){
      const x=557+i*21,y=219+i%3*35;
      const shard=show(line(svg,'M'+x+' '+y+' l14 12 -20 10 Z',GOLD,1.9,rgba(GOLD,.17)),d-.07,.14);
      move(shard,d,.73+i%2*.11,{x:(i-3)*28,y:399-y,rotation:i%2?63:-92,svgOrigin:x+' '+y},'power2.in');hide(shard,e+.36,.79);
    }
    p.p(d-.43,'tense','wow',.45,{lean:-9});p.p(d+.29,'squat','worry',.57,{head:21,lean:15});
    p.p(e+.08,'kneel1','sad',.73,{head:19,lean:16});p.p(end-.9,{head:27,lean:24,a1:11,e1:17},'sleep',.72);
  });

  // 第八句。“称呼”在纸上依次出现，后三个短镜头里只留本句要回应的词。
  scene(121,'','study',c=>{
    const {reader,T,end,word,move}=c,p=reader(275,321,{beard:true});
    p.write(.14,1.21);p.p(1.47,{head:1,a1:53,e1:79},'look',.49);
    const names=['我的甘饴','我的光荣','我的依赖','我的天主'];
    names.forEach((s,i)=>{
      const t=T(121,s);
      word(t-.17,665,133+76*i,s,i===3?GOLD:LIGHT,36);
      p.p(t,{head:-9+9*i,lean:3+i,a1:49+i*3,e1:73-i*3},i===3?'content':null,.48);
    });
    p.yes(T(122)+.01);p.write(T(122)+.65,end-T(122)-.95);
  });
  function turnToLight(c,p,i,explain){
    const t=c.T(i,'现在'),a=c.T(i,'神是');
    p.p(t-.44,'stand','look',.51,{head:-8});
    p.turn(c.tl,t+.04,1,.32);c.sun(776,105,t,161,.76);
    p.p(t+.33,'pray','smile',.58,{head:-15});
    c.word(a+.03,741,235,explain,GOLD,37);
    p.p(a+.11,{a1:107,e1:21,a2:40,e2:81,head:-24,lean:-3},'happy',.61);
    p.p(c.end-.84,'pray','content',.69,{head:-8});
  }
  scene(123,'','games',c=>{
    const {actor,T,svg,move,show,hide}=c;
    const p=actor(539,242,{f:-1,face:'look'}),ball=show(ballG(svg,29),0,.23),t=T(123,'现在');
    gsap.set(ball,{x:348,y:391});move(ball,.03,.73,{x:235,y:286},'power1.out');move(ball,.76,.77,{x:139,y:391},'power2.in');
    p.w(.09,364,t-.68);p.p(.44,'reach','grin',.41,{lean:14,head:16});hide(ball,t-.55,.55);
    turnToLight(c,p,123,'我的甘饴');
  });
  scene(124,'','station',c=>{
    const {actor,T,show,hide}=c,t=T(124,'现在');
    const p=actor(410,263,{f:-1,pose:'bow',face:'smile'}),q=actor(198,213,{face:'look'});
    claps(c,q,.39,t-.72);p.p(.45,'open','happy',.63,{lean:-6,head:-13,a2:-68});
    const cr=show(crown(p.headG,0,-24,.81),.72,.41);
    hide([q.outer,cr],t-.55,.63);turnToLight(c,p,124,'我的荣耀');
  });
  scene(125,'','wanderer',c=>{
    const {actor,T,tl}=c,t=T(125,'现在');
    const p=actor(513,275,{pose:'cross',face:'grin',f:-1});
    p.yes(.42);p.p(.98,'stand','look',.67,{head:16});p.w(1.3,427,1.18);
    p.p(t-1.74,'open','worry',.51,{lean:12,head:14,a1:78,a2:-93,hy:19});
    p.shakeBody(tl,t-1.51,.8,.82,3);p.p(t-1.07,'squat','worry',.54,{head:3});
    turnToLight(c,p,125,'我的依靠');
    p.yes(T(125,'依靠')-.25,1,7);
  });
  scene(126,'','avenue',c=>{
    const {T,actor,tl,end}=c,p=actor(345,258,{pose:'think',face:'worry'});
    const a=T(126,'找不到'),b=T(126,'原来');
    p.w(.01,584,a-.26);p.p(.43,{head:3,a1:38,e1:119},'look',.52);
    p.w(a-.13,480,1.03);p.p(a-.19,'shrug','sad',.59);
    c.sun(251,100,b-.52,185);p.p(b-.07,'pointUp','wow',.57,{head:-24});
    p.p(b+.53,'pray','happy',.7,{head:-11});
    inHeart(c,p,b+.62,15);
  });
  scene(127,'诗篇 73:25','starry',c=>{
    const {actor,T,end,sun,show,svg}=c,p=actor(421,317,{beard:true,face:'sleep',pose:'pray'});
    const a=T(127,'除你'),b=T(127,'天上'),d=T(128),e=T(128,'地上'),f=T(128,'爱慕');
    sun(647,79,.34,145);
    p.p(.23,{head:24,lean:8},null,.62);p.p(a,{head:-16,lean:-4},'look',.76);
    p.p(b-.19,'reachUp','smile',.84,{head:-26,a2:97,e2:8});p.say(b+.23,d-b-.44,'look');
    p.p(d-.35,'stand','neutral',.81,{head:6});
    p.p(e-.19,'open','look',.71,{a1:48,e1:4,a2:-48,e2:8,head:16,lean:7});
    p.say(e+.27,Math.max(.42,f-e-.45),'neutral');p.p(f-.48,'kneelPray','content',.94,{head:-6});
  });
  scene(129,'诗篇 73:26','dawn',c=>{
    const {actor,T,end,sun,tl,show,svg,move}=c,p=actor(429,321,{beard:true,pose:'kneel',face:'tired'});
    const a=T(129,'心肠'),b=T(129,'衰残'),d=T(129,'但神'),e=T(129,'力量'),f=T(129,'福分'),h=T(129,'永远');
    p.p(.2,{lean:16,head:18,a1:29,e1:101},'worry',.65);touch(p,1,.36,d+.46,()=>p.chestAt(p.st),.4);
    const love=inHeart(c,p,a,17);
    p.shakeBody(tl,a+.32,b-a+.27,.55,3.4);
    p.p(b-.27,{lean:36,head:31,a2:18,e2:2},'sleep',.79);move(love,b-.13,.66,{opacity:.28});
    sun(630,97,d-.4,186,.81);show(beamG(svg,602,77,Y,453,.15),d-.11,1.23);
    p.p(d-.25,{lean:7,head:-21,a1:49,e1:67},'look',.85);
    move(love,d+.12,e-d,{opacity:1});p.p(e-.42,'stand','smile',.96,{a1:89,e1:42,a2:43,e2:80,head:-18});
    p.p(f-.27,'reachUp','happy',.78,{a1:126,a2:110});p.p(h-.28,'pray','content',.76,{head:-9});
  });
  scene(130,'','prayer',c=>{
    const {T,actor,svg,tl,sun,follow,show,end}=c,p=actor(420,311,{beard:true,pose:'kneelPray',face:'sleep'});
    const a=T(130,'神啊'),b=T(130,'礼物'),d=T(130,'替我'),e=T(130,'不要');
    sun(647,95,a-.53,179);p.p(a-.14,{head:-19,lean:0,a1:91,e1:34,a2:56,e2:69},'look',.69);
    p.say(a+.22,b-a-.52,'smile');p.p(b-.53,{head:10,a1:57,e1:39,a2:54,e2:53},'smile',.69);
    const plant=show(sprout(svg,0,0,47),b-.26);
    follow(plant,()=>pinned(p,1));touch(p,2,b-.36,end+.4,()=>pinned(p,1,-12,3),.31);
    p.p(d-.71,{head:-18,a1:107,e1:15,lean:-5},'look',.96);
    p.p(e-.27,{head:4,a1:43,e1:88,lean:5},'content',.93);p.yes(end-.84,1,7);
  });

  // 第九句。保守从手里的一株小苗接下去，发芽、成长、结果。
  scene(132,'','bible',c=>{
    const {T,actor,word,end,svg,tl,sun}=c,p=actor(281,294,{beard:true,pose:READ,face:'look'});
    const a=T(132,'有把握'),b=T(132,'你必定'),d=T(133),e=T(133,'理由'),f=T(133,'因为'),h=T(133,'赐与');
    p.book(0,.78,2);reading(c,p,.09,a-.3);
    p.p(a-.13,{head:-11,a1:43,e1:93},'happy',.66);p.yes(a+.55);
    p.p(b-.25,{head:-8,a1:79,e1:39},'smile',.68);p.say(b+.2,d-b-.48,'smile');
    word(b-.25,674,170,'你必定会保存我',GOLD,37);
    p.p(d-.18,{head:8,a1:21,e1:143},'look',.79);p.p(d+1.24,READ,'neutral',.74);
    p.p(e-.48,{head:3,a1:74,e1:8},'smile',.55);
    const l=line(svg,'M555 212 Q672 216 795 212',GOLD,1.7);c.show(l,e-.19,.51,.7);
    word(f-.16,674,289,'因为我的存在就是你所赐与的',LIGHT,30);
    p.p(f+.08,{head:13,a1:58,e1:11},'smile',.6);touch(p,1,f+.44,h+.45,()=>p.chestAt(p.st),.39);
    p.p(h-.42,{head:-18,a1:98,e1:12},'content',.87);
  });
  scene(134,'','harvest',c=>{
    const {actor,T,end,svg,sun,show,move,tl}=c,p=actor(442,292,{pose:'kneel1',face:'look'});
    // s33 将“亲手”排在“丢下”之后，录音则提前 0.60 秒说出，按实录字头定位。
    const a=T(134,'存在'),b=T(134,'不会'),d=T(134,'丢下')-.60;
    const seed=sprout(svg,576,Y,81);gsap.set(seed,{scale:.18,svgOrigin:'576 422'});
    sun(624,74,a-.47,167);move(seed,a-.17,d-a+.76,{scale:1,svgOrigin:'576 422'});
    p.p(.24,{lean:21,head:20,a1:37,e1:18},'smile',.72);
    p.p(b-.16,{lean:4,head:-16,a1:58,e1:44,a2:19,e2:72},'look',.68);
    p.p(d-.23,{lean:13,head:18,a1:43,e1:16},'happy',.74);p.yes(end-.7);
  });
  scene(135,'腓立比书 1:6','harvest',c=>{
    const {actor,T,end,svg,sun,show,hide,tl,move}=c;
    const p=actor(426,291,{pose:'kneel1',face:'smile',extra:{lean:13,head:17,a1:43,e1:17}});
    const a=T(135,'我深信'),b=T(135,'善工'),d=T(135,'成全'),e=T(135,'直到'),f=T(135,'日子');
    sun(625,79,0,164);const seed=sprout(svg,576,Y,81);
    p.p(a-.21,{head:7,a1:38,e1:93},'content',.64);p.yes(a+.51);
    inHeart(c,p,a+.27,16);touch(p,1,a-.1,b+.28,()=>p.chestAt(p.st),.45);
    const tree=treeG(svg,576,Y,214);tree.shoots.forEach(s=>gsap.set(s,{opacity:0}));
    gsap.set(tree.g,{scale:.3,svgOrigin:'576 422'});show(tree.g,b-.59,.67);
    hide(seed,b-.49,.58);move(tree.g,b-.53,d-b+1.12,{scale:1,svgOrigin:'576 422'});
    p.p(b-.34,{head:14,a1:62,e1:23,lean:5},'look',.57);p.p(b+.37,'stand','smile',1.18,{head:8});
    tree.fruits.forEach((r,i)=>show(r,d-.34+.19*i,.55));
    p.p(d+.37,{head:0,a1:81,e1:24},'happy',.71);
    p.p(e+.33,'pray','content',.74,{head:-9});p.p(f-.41,{head:-17,lean:-2},'smile',.75);
  });
  scene(136,'犹大书 1:24','sierra',c=>{
    const {T,actor,svg,tl,show,end,sun}=c;
    const a=T(136,'保守'),b=T(136,'失脚');
    const rock=show(rockG(svg,522,Y,83,34),0,.3),p=actor(196,264,{face:'look'});
    p.w(.04,465,b-.69);p.p(.5,{head:8},null,.73);p.p(a-.34,{head:16},'worry',.49);
    sun(670,97,a-.15,182);show(beamG(svg,638,77,Y,409,.17),a+.17,.77);
    p.p(b-.69,'open','wow',.4,{lean:23,head:9,ft1:52,a1:86,a2:-81,hy:19});
    p.to(tl,b-.47,.74,{x:581},'sine.inOut');p.hop(tl,b-.47,31,1,.36);
    p.p(b-.25,'tense','look',.53,{lean:-6,head:-7,ft2:-37});
    p.p(b+.25,'pray','smile',.58,{head:-13});
  });
  // 信条第十七章：同一个人听见呼召，走入光中，途中失足，屈膝再起身，接着往前走。
  scene(137,'威斯敏斯特信条 · 第十七章','sierra',c=>{
    const {T,actor,svg,tl,show,move,hide,word,end,sun}=c;
    const a=T(137,'大意'),b=T(137,'接纳'),d=T(137,'呼召'),e=T(137,'成圣'),f=T(137,'不会完全'),h=T(137,'最终'),j=T(137,'坠落'),k=T(137,'必定'),m=T(137,'永远');
    const p=actor(174,267,{pose:READ,face:'neutral'}),bk=p.book(.01,.76,2);
    reading(c,p,.13,a-.18);p.p(a-.1,{head:9,lean:5,a1:47,e1:45},'look',.61);
    hide(bk,a+.26,.68);p.p(a+.38,'stand','neutral',.8,{head:19,lean:9});p.w(a+.79,266,1.62);
    const light=sun(837,96,b-1.13,173,.83);
    const ray=show(beamG(svg,837,91,Y,472,.17),b-.88,1.8);
    p.p(b-.65,'pray','worry',.72,{head:19});p.p(b+.08,{head:-17,lean:1},'look',.84);
    const call=word(b-.18,451,93,'接纳',LIGHT);
    word(d-.24,561,93,'呼召',LIGHT);
    p.p(d-.4,'reachUp','smile',.71,{a1:121,a2:61,e2:64});p.p(d+.28,'stand','look',.66,{head:-18});
    p.w(d+.44,478,e-d+1.05);
    word(e-.19,669,93,'成圣',LIGHT);inHeart(c,p,e-.4,17);
    p.p(e+.12,'pray','happy',.65,{head:-10});p.p(f-.8,'stand','look',.51,{head:13});
    p.w(f-.32,586,h-f+.47);p.p(f+.16,{lean:8,head:21},'worry',.69);
    p.p(h-.4,'open','wow',.47,{head:13,lean:20,a1:63,a2:-88});
    p.p(h+.12,'kneel1','sad',.67,{lean:29,head:24,a1:24,e1:2,a2:39,e2:38});
    move(ray,h+.65,1.38,{scaleX:1.58,svgOrigin:'837 421',opacity:1});
    p.p(j-.64,{lean:4,head:-17,a1:82,e1:26},'look',.71);
    p.p(k-.47,'stand','smile',.82,{head:-11});p.w(k+.32,793,Math.max(1.21,m-k+.18));
    p.p(m-.36,'pray','happy',.74,{head:-15});p.p(end-.78,{head:-8,lean:2},'content',.59);
  });
  scene(138,'使徒行传 17:28','paulathens',c=>{
    const {actor,T,end,show,hide,svg,tl}=c;
    const a=T(138,'讲道'),b=T(138,'生活'),d=T(138,'动作'),e=T(138,'存留'),f=T(138,'在乎'),h=T(139),j=T(139,'希腊诗人'),k=T(139,'我们也是');
    const paul=actor(304,304,{beard:true,pose:'stand',face:'smile',extra:{a2:30,e2:64}});
    const roll=scrollH(paul.root,63,45);paul.hold(roll,2);show(roll,.05,.35);
    const crowd=[539,657,776].map((x,i)=>actor(x,224+i*14,{f:-1,beard:i===1,dress:i===2,veil:i===2,face:'look',pose:i===1?'think':'stand',extra:{head:-4-3*i}}));
    paul.p(.15,{a1:64,e1:50,lean:2},null,.65);paul.say(a-.19,f-a+.81,'smile');
    paul.beat(a,.93,.38);paul.p(b-.48,{a1:51,e1:29,head:4},null,.6);
    paul.p(d-.31,{a1:85,e1:26,lean:8},null,.55);paul.p(e-.19,{a1:43,e1:72,head:8},null,.53);
    paul.p(f-.23,{a1:129,e1:6,head:-23,lean:-4},null,.6);
    crowd.forEach((p,i)=>{p.yes(b+.33*i);p.p(f+.08*i,{head:-19-i*3},'smile',.67);});
    paul.p(h-.44,READ,'look',.8);paul.p(h+.52,{head:23,a2:55,e2:79},null,.76);
    crowd[0].p(h+.53,'think','look',.63,{head:7});crowd[2].p(h+.92,'cross','smile',.78);
    paul.p(j-.36,{head:7,a1:64,e1:24},'smile',.65);paul.beat(j,.94,.25);
    paul.say(k-.21,end-k-.12,'smile');paul.p(k-.21,{a1:119,e1:11,head:-14},null,.62);
    crowd.forEach((p,i)=>{p.p(k+.09*i,'stand','smile',.66,{head:-10});p.yes(k+.72+i*.17);});
    c.sun(459,92,k-.34,128);
  });
  scene(140,'','athens',c=>{
    const {T,end,actor,word,tl,svg}=c,a=T(140,'精致'),b=T(140,'盛'),d=T(140,'真理');
    const p=actor(326,267,{face:'look',pose:READ});
    p.book(.03,.72,2);p.p(a-.12,{head:3,a1:73,e1:13},'smile',.76);
    const cup=fillCup(c,642,294,1.92,b-.31,end-b-.1,'#a3404d');
    sparkle(tl,svg,725,156,a+.51,{r:32});
    p.p(b-.44,{head:-8,a1:90,e1:32},'look',.65);p.p(d+.18,{head:7,a1:67,e1:19},'happy',.63);p.yes(end-.6);
  });
  function cradle(c,p,r=19,face='sleep'){
    const b=baby(p.root,{r,face});p.hold(b,'e1',0,-r*.88,0,1);
    c.move(p.st,.16,1.25,{a1:24,e1:74,a2:35,e2:63,lean:-2,head:16,repeat:Math.max(1,Math.floor((c.end-.16)/1.25)),yoyo:true,onUpdate:p.draw});
    return b;
  }
  scene(141,'','cradle',c=>{
    const {actor,T,word,end,tl,sun}=c;
    const a=T(141,'儿子'),b=T(141,'阿德奥'),d=T(141,'意思');
    const p=actor(292,347,{beard:true,pose:'cradle',face:'smile'});
    const son=cradle(c,p,21);
    son.face(tl,a-.36,'look');son.flail(tl,a-.37,1.39,.48,1.62);
    p.face(tl,a+.27,'happy');word(b-.25,675,195,'阿德奥达图斯',LIGHT,39);
    son.face(tl,b+.18,'smile');son.to(tl,b+.23,.67,{head:-14});
    word(d-.12,675,273,'神所赐的',GOLD,35);
    son.face(tl,d+.18,'laugh');son.flail(tl,d+.18,end-d-.41,.59,2.1);
    p.face(tl,d+.46,'content');sun(458,122,d-.22,135);
  });
  scene(142,'','grace',c=>{
    const {actor,T,tl,end,sun}=c;
    const a=T(142,'也可以'),b=T(142,'自己'),d=T(142,'我的存在'),e=T(142,'神所赐');
    const p=actor(407,309,{beard:true,pose:READ,face:'look'});
    const bk=p.book(0,.82,2);reading(c,p,.04,a);
    p.p(a+.03,{head:1,a1:65,e1:43},'smile',.83);p.say(a+.33,b-a-.34,'smile');
    touch(p,1,b-.61,e+.28,()=>p.chestAt(p.st),.48);p.p(b-.44,{head:16,a1:11,e1:107},'content',.66);
    inHeart(c,p,d-.24,17);c.hide(bk,d-.32,.65);sun(614,96,d-.15);
    p.p(d+.15,'pray','look',.72,{head:-13});p.p(e-.22,'reachUp','smile',.84,{a1:119,a2:86,e2:26,head:-22});
    p.p(end-.75,'pray','content',.64,{head:4});
  });

  // 回看卷一。书页从末页往回翻，回到开篇，再跟着录音重走一次童年。
  function pages(c,x,y,k,t0,d,count=4){
    const book=c.show(openBookG(c.svg,x,y,k),0,.32);
    const leaf=line(c.svg,'M'+x+' '+(y-16*k)+' q'+(-20*k)+' '+(-8*k)+' '+(-40*k)+' '+(-2*k)+' v'+36*k+' q'+20*k+' '+(-6*k)+' '+40*k+' '+2*k+' Z',PAPER,1.8,'#645742');
    gsap.set(leaf,{opacity:0,svgOrigin:x+' '+y});
    for(let n=0;n<count;n++){
      const t=t0+d*n/count,s=d/count;
      c.tl.set(leaf,{opacity:0,scaleX:1},t);
      c.move(leaf,t,s*.18,{opacity:.97});c.move(leaf,t,s*.9,{scaleX:-1});
      c.hide(leaf,t+s*.76,s*.18);
    }
    return book;
  }
  scene(143,'','study',c=>{
    const {actor,T,end,word}=c,p=actor(273,291,{beard:true,pose:READ});
    const a=T(143,'读完'),b=T(144);
    word(.17,650,154,'卷一',GOLD,39);pages(c,650,260,2.76,b-.19,end-b-.03);
    p.p(.15,{head:13,a1:58,e1:42},'smile',.63);p.yes(a+.08);
    p.p(b-.19,'point','look',.61,{lean:8,head:4});
    p.p(b+.52,{a1:52,e1:41,head:12},'smile',.73);
  },false);
  scene(145,'卷一 · 第一章','sunrise',c=>{
    const {T,actor,sun,show,svg,end}=c,p=actor(392,323,{beard:true,pose:'kneelPray',face:'sleep'});
    const a=T(145,'开口'),b=T(145,'赞美'),d=T(145,'伟大'),e=T(145,'应受'),f=T(145,'能力'),h=T(145,'智慧');
    sun(648,98,.33,193,.82);
    p.p(.58,{head:21,lean:18},null,.76);p.p(a-.47,{head:-13,lean:1},'look',.74);
    p.say(a+.12,b-a+.26,'smile');p.p(b+.01,{a1:83,e1:35,a2:52,e2:62},null,.61);
    p.say(d-.63,e-d+.52,'smile');p.p(d-.34,'kneelUp',null,.79,{a1:132,a2:111});
    show(beamG(svg,610,87,Y,421,.16),e-.23,1.49);
    p.p(e+.27,{lean:4,a1:106,e1:20,a2:77,e2:30,head:-15},'happy',.7);
    p.p(f-.73,{lean:-6,a1:146,e1:9,a2:131,e2:8,head:-26},'look',.79);p.say(f-.33,h-f+.45,'content');
    p.p(h-.23,'kneelPray',null,.94,{head:5});
  });
  scene(146,'卷一 · 第一章','dawn',c=>{
    const {actor,T,word,end,sun,move,show,svg,follow}=c,p=actor(270,289,{beard:true,face:'smile',pose:READ});
    const a=T(146,'最有名'),b=T(146,'你造'),d=T(146,'我们的心'),e=T(146,'安息'),f=T(146,'不会安宁');
    const bk=p.book(0,.71,2);reading(c,p,.05,a-.07);
    p.p(a,{a1:59,e1:52,head:-4},'look',.75);p.yes(a+.83);
    c.hide(bk,b-.59,.53);sun(762,113,b-.41,159);
    p.p(b-.24,'pointUp','smile',.76,{head:-17,a1:108});p.p(b+.82,'pray','look',.87,{head:-9});
    const h=show(heartG(svg,0,0,27),d-.45,.45);
    follow(h,t=>{const u=ease((t-d+.45)/1.3),w=ease((t-e)/.89);
      return [...blend(p.chestAt(p.st),[541+21*w*Math.sin((t-e)*5),220+w*13*Math.cos((t-e)*6)],u),0,.45+.55*u];});
    p.p(d+.07,'give','look',.68,{head:0,lean:7});p.p(e+.22,'tense','worry',.61);
    p.p(f-.45,'think','sad',.65,{head:13,lean:5});word(f-.45,548,320,'不安的心',CORAL,30);
  });
  scene(147,'','cradle',c=>{
    const {actor,T,end,tl}=c;
    const a=T(147,'出生'),b=T(147,'吃奶'),d=T(147,'哭'),e=T(147,'笑'),f=T(147,'嫉妒'),h=T(147,'说话');
    const mother=actor(340,377,{dress:true,veil:true,face:'smile',pose:'cradle'});
    const kid=cradle(c,mother,25);
    kid.face(tl,a-.12,'look');kid.flail(tl,a-.01,1.46,.36,1.73);
    mother.face(tl,a+.36,'happy');kid.to(tl,b-.71,.6,{head:-16});
    kid.face(tl,b-.53,'suck');mother.face(tl,b-.42,'content');
    kid.face(tl,d-.23,'cry',.12);kid.tears(tl,d-.16,.46);kid.flail(tl,d-.2,.61,.86,3);
    mother.face(tl,d-.16,'worry',.14);kid.face(tl,e-.19,'laugh',.14);mother.face(tl,e-.14,'smile',.17);
    kid.flail(tl,e-.16,.66,.62,2.7);
    const nurse=actor(716,326,{dress:true,veil:true,face:'happy',pose:'cradle',f:-1,appear:f-.54});
    const other=baby(nurse.root,{r:20,face:'smile'});nurse.hold(other,'e1',0,-17,0,1);
    other.flail(tl,f-.1,.86,.51);kid.to(tl,f-.34,.4,{head:9});kid.face(tl,f-.19,'angry',.22);
    kid.shakeBody(tl,f+.03,.71,.45,3.1);mother.face(tl,f+.09,'look');
    nurse.fade(tl,h-.83,0,.49);kid.face(tl,h-.55,'talk',.2);kid.to(tl,h-.45,.39,{head:-8});
    kid.flail(tl,h-.49,end-h+.33,.3,2);mother.face(tl,h-.27,'happy');
    POP(tl,bubble(c.svg,600,150,113,63,442,215,{t:'妈妈',s:30,c:LIGHT}),h-.37,.42);
  });
  scene([147,'上学'],'','g_school',c=>{
    const {actor,T,tl,svg,child,end,show,hide,move}=c;
    const a=T(147,'挨打'),b=T(147,'爱玩');
    const teacher=actor(619,259,{beard:true,f:-1,pose:{a1:28,e1:105},face:'frown'});
    const school=show(schoolG(svg,833,Y,164,182),0,.24);
    teacher.hold(rodG(teacher.root,89),1,0,0,-3,1);
    const p=child(293,238,{face:'worry'});p.w(.02,410,a-.04,{stride:45});
    window.FIG16H.strike(tl,svg,teacher,p,a+.08);
    hide([teacher.outer,school],b-.5,.42);
    const ball=show(ballG(svg,27),b-.52,.27);
    c.follow(ball,t=>{
      const q=clamp((t-b+.37)/(end-b+.29));
      return [504+233*q,394-306*q*(1-q),225*q];
    });
    p.p(b-.24,'reach','grin',.4,{head:8});p.w(b-.23,590,end-b+.11,{stride:58});
  });
  scene([147,'生了一场'],'','doctor',c=>{
    const {actor,T,tl,svg,child,end,show,move,hide}=c;
    const a=T(147,'大病'),b=T(147,'求母亲'),d=T(147,'受洗'),e=T(147,'病好了'),f=T(147,'推迟');
    const mom=actor(277,287,{pose:'stand',face:'worry',dress:true,veil:true,extra:{lean:14,head:19,a1:35,e1:8}});
    const bed=show(bedG(svg,344,689,329,Y),0,.22);
    const p=child(475,203,{pose:'lie',face:'tired',y:323,extra:{head:22}});
    const quilt=show(quiltG(svg,442,673,329),0,.19);
    p.shakeBody(tl,.1,a+.26,.63,4.4);p.sweat(tl,a-.36);
    mom.p(a-.34,{lean:22,a1:49,e1:19,a2:17,e2:82},'sad',.57);
    p.p(b-.24,{lean:-56,head:26,a1:146,e1:6,a2:139,e2:17},'worry',.5);
    p.say(b+.12,d-b+.02,'look','talkf');mom.yes(b+.23);
    const font=show(basinG(svg,792,Y),d-.54,.43);
    gsap.set(font,{scale:1.77,svgOrigin:'792 422'});
    hide(quilt,e-.31,.47);p.p(e-.22,'sitFloor','smile',.69,{head:8,lean:7});
    mom.p(e-.02,'pray','happy',.56,{head:3});p.p(f-.46,{a1:83,e1:7,head:3},'look',.4);
    move(font,f-.42,.78,{x:129,opacity:0});mom.p(f-.59,'stand','neutral',.65);
    p.p(f+.02,{head:12,lean:6,a1:14,e1:28},'sad',.48);
  });
  scene([147,'为狄多'],'','dido',c=>{
    const {T,tl,child,actor,svg,show,hide,move,end}=c;
    const a=T(147,'流泪'),b=T(147,'讨厌'),d=T(147,'被人夸'),e=T(147,'作文比赛'),f=T(147,'赢得'),h=T(147,'喝采');
    const p=child(423,258,{pose:READ,face:'sad'}),bk=p.book(0,.82,2);
    const ship=show(shipG(svg,688,264,1.66,2),0,.23);move(ship,0,b,{x:41,y:-12});hide(ship,b-.35,.46);
    p.p(a-.32,{a1:36,e1:129,head:23,lean:8},'cry',.42);p.tears(tl,a-.21,.67);
    const greek=show(scrollT(svg,658,229,'希腊文',{s:30}),b-.17,.33);
    p.p(b-.12,{a1:91,e1:5,lean:-8,head:-5},'frown',.46);p.p(b+.47,{head:11,lean:-3},'angry',.51);
    hide([greek,bk],d-.46,.33);
    const teacher=actor(674,284,{beard:true,f:-1,appear:d-.34,face:'smile',pose:'point',extra:{head:8}});
    teacher.say(d-.13,1.36,'happy','talkh');teacher.beat(d-.28,1.43,.28);
    p.p(d-.32,'stand','smile',.52,{head:-14});p.yes(d+.38);
    const tag=c.word(d+.09,549,91,'前程无量',GOLD,31);hide(tag,e-.51,.45);
    const scroll=scrollH(p.root,64,48);p.hold(scroll,2,0,-4);show(scroll,e-.39,.37);
    p.p(e-.57,READ,'look',.52);p.say(e-.23,1.08,'smile');
    p.p(f-.39,{head:-8,a1:97,e1:8,a2:56,e2:73},'happy',.58);
    const friend=child(233,225,{appear:f-.43,face:'look'});claps(c,friend,f-.04,end-f-.05);claps(c,teacher,f+.03,end-f-.09);
    p.hop(tl,f+.37,21);p.p(h-.47,{head:-14,a1:127,e1:9,lean:-5},'laugh',.5);
  });
  scene([147,'在游戏里'],'','games',c=>{
    const {T,child,tl,svg,end,show,move,follow}=c;
    const a=T(147,'作弊'),b=T(147,'不许');
    const p=child(402,247,{pose:'squat',face:'look'}),q=child(603,244,{f:-1,pose:'squat',face:'smile'});
    const die=show(diceG(svg,0,0,30),0,.19);
    const cheat=t=>[482-19*ease((t-a+.14)/.4)+43*ease((t-a-.24)/.41),407-28*Math.sin(Math.PI*clamp((t-a+.2)/.8))];
    follow(die,t=>[...cheat(t),180*ease((t-a+.12)/.64)]);
    p.p(.07,{lean:34,head:17,a1:42,e1:3,hy:68},'grin',.45);touch(p,1,a-.53,a+.78,t=>[cheat(t)[0]-12,cheat(t)[1]-13],.23);
    q.p(a-.11,{head:13,lean:18},'look',.44);q.p(a+.47,{a1:47,e1:9,head:16,lean:36,hy:57},'neutral',.46);
    p.p(b-.43,'stand','angry',.54,{a1:67,e1:14,head:12});p.say(b+.11,end-b-.3,'frown','talkf');
    q.p(b-.14,{a1:21,e1:73,lean:-2,head:-4},'wow',.48);q.p(b+.44,{head:13,lean:7},'sad',.49);
    POP(tl,bubble(svg,556,132,118,57,457,210,{t:'不许！',s:28,c:CORAL}),b-.23,.36);
  });
  scene(148,'','avenue',c=>{
    const {T,actor,child,end,tl,move}=c;
    const a=T(148,'一个孩子'),b=T(148,'可是'),d=T(148,'每一个人'),e=T(148,'不安'),f=T(148,'到处');
    const p=child(277,221,{face:'look',pose:READ});const book=p.book(.04,.64,2);
    p.w(.12,450,a-.26,{amp:.49});p.p(a-.53,{head:-5,a1:51,e1:54},'smile',.62);c.hide(book,a-.46,.54);
    p.p(a+.34,'stand','smile',.56);
    const cast=[actor(206,290,{beard:true,appear:b-.13}),actor(324,255,{dress:true,veil:true,appear:b+.16}),p,actor(578,273,{appear:d-.31}),actor(710,299,{appear:d-.09,beard:true})];
    cast.forEach((q,i)=>{
      q.p(d+.03*i,'think','look',.65,{head:i%2?-8:8});inHeart(c,q,e-.46+i*.11,14);
      q.p(e+.04*i,'tense','worry',.64,{head:7+i*2});
      q.w(f-.78,i<2?71+i*124:120+i*180,end-f+.68);q.p(f+.03*i,{head:-3,lean:7},'look',.52);
    });
  });
  scene(149,'','calvin',c=>{
    const {T,actor,end,word,svg,tl}=c,p=actor(279,291,{beard:true,pose:READ,face:'look'});
    const a=T(149,'加尔文'),b=T(149,'智慧'),d=T(149,'两部分'),e=T(149,'认识神'),f=T(149,'认识自己');
    p.book(.02,.81,2);p.yes(a-.22);p.p(a+.22,{head:4,a1:51,e1:55},'smile',.62);
    p.say(a+.86,d-a-.96,'smile');p.beat(b-.62,.96,.34);
    word(b-.44,661,147,'智慧',GOLD,38);
    drawOn(tl,window.FIG.pen(svg,'M659 178 C654 215 531 195 531 246 M659 178 C665 215 780 195 780 246',{c:GOLD,w:2}),d-.35,.71);
    p.p(d-.14,{a1:84,e1:25,head:-7},'look',.52);
    word(e-.24,530,303,'认识神',LIGHT,33);
    p.p(e-.12,{a1:69,e1:10,lean:6,head:11},'smile',.53);
    word(f-.22,784,303,'认识自己',LIGHT,33);
    p.p(f-.19,{a1:80,e1:7,head:5},'happy',.51);p.yes(end-.62);
  });
  scene(150,'','portrait',c=>{
    const {T,actor,end,svg,show,sun,hide}=c,a=T(150,'认识神'),b=T(150,'看清自己'),d=T(150,'越看清自己'),e=T(150,'赞美神');
    const mirror=mirrorG(svg,625,Y,238,351),p=actor(384,294,{beard:true,face:'neutral',pose:'think'});
    const q=actor(614,283,{f:-1,parent:mirror.inner,beard:true,c:sky,face:'neutral',pose:'think',y:Y-22});
    p.yes(.39);p.p(.94,'pray','look',.76,{head:-14});sun(654,90,a-.86,150);
    p.p(a-.37,{head:-22,a1:108,e1:21},'smile',.66);show(mirror.g,b-.83,.77);
    [p,q].forEach(v=>{
      v.p(b-.68,'stand','look',.72,{head:8,lean:5});v.p(b+.07,'think','neutral',.65,{head:13,lean:7});
      touch(v,1,d-.21,e+.17,()=>v.chestAt(v.st),.46);
      v.p(d-.03,{head:19,lean:12},'sad',.68);
    });
    hide(mirror.g,e-.88,.74);praise(c,p,e-.83,end-e+.69);
  });
  scene(151,'','grace',c=>{
    const {T,child,word,end,sun,show,svg}=c,p=child(475,234,{pose:'pray',face:'look'});
    const a=T(151,'赞美'),b=T(151,'感恩'),d=T(152,'孩子'),e=T(152,'前面'),f=T(152,'后面');
    p.p(.1,'reachUp','happy',.58);word(a-.32,218,139,'赞美',GOLD,37);
    p.p(b-.52,'pray','content',.69);word(b-.34,743,139,'感恩',GOLD,37);
    p.p(d-.77,'stand','worry',.65,{head:22,lean:10});p.p(d-.03,'hugKnees','sad',.84);
    const sin=word(d+.05,477,225,'罪',CORAL,34);
    sun(216,218,e-.66,157,.83);show(beamG(svg,215,177,Y,271,.15),e-.13,.77);
    p.turn(c.tl,e-.23,-1,.36);p.p(e+.16,{head:-14,lean:1},'look',.69);
    sun(743,216,f-.77,157,.83);show(beamG(svg,743,180,Y,276,.15),f-.26,.86);
    p.turn(c.tl,f-.49,1,.38);c.hide(sin,f-.63,.41);
    p.p(f-.09,'kneelPray','content',.86,{head:-9});p.yes(end-.73,1,6);
  });
  scene(153,'','study',c=>{
    const {T,end,reader,word}=c,p=reader(294,327,{beard:true});
    p.write(.05,1.26);p.p(1.34,{lean:1,head:3,a1:45,e1:70},'smile',.62);p.yes(2);
    const a=T(154,'三句');
    ['一','二','三'].forEach((s,i)=>word(a-.83+i*.25,576+i*105,244,s,GOLD,44));
    p.p(a-.74,{a1:68,e1:37,head:-2,lean:4},'look',.64);
  });

  // 三句回顾。前文出现的礼物、三个追逐的目标和不安的心在这里各有着落。
  scene(155,'第一句','grace',c=>{
    const {T,child,actor,word,show,sun,end,svg,tl}=c;
    const a=T(155,'孩子'),b=T(155,'罪'),d=T(155,'感谢'),e=T(155,'存在'),f=T(155,'生命'),g=T(155,'感觉'),h=T(155,'记忆'),j=T(155,'说话'),k=T(155,'友谊'),m=T(155,'礼物'),n=T(155,'这一切');
    const p=child(161,252,{face:'look'});p.w(.15,332,a-.21);p.p(a-.24,'think','look',.58);
    p.p(b-.84,'face','worry',.74);p.p(b-.08,'bow','sad',.61,{lean:16,head:18});
    sun(739,219,d-.81,121);
    p.p(d-.59,'pray','content',.79);p.p(d+.16,'stand','smile',.62,{head:-14});
    [e,f,g,h,j,k].forEach((t,i)=>word(t-.21,163+132*i,89,['存在','生命','感觉','记忆','说话','友谊'][i],LIGHT,28));
    p.p(e-.08,'open','grin',.55,{a1:98,a2:-83});inHeart(c,p,f-.23,16);
    p.p(f-.27,'stand','happy',.58);touch(p,1,f-.28,g+.09,()=>p.chestAt(p.st),.38);
    const branch=show(sprout(svg,0,0,38),g-.36,.41);c.follow(branch,()=>pinned(p,1));
    p.p(g-.38,{a1:51,e1:60,head:14},'look',.52);c.hide(branch,h-.52,.36);
    p.p(h-.41,'think','smile',.56);
    const pic=picture(svg).sheet;c.follow(pic,()=>[481,181,-6,.81]);show(pic,h-.26,.43);c.hide(pic,j-.23,.43);
    const q=child(746,241,{appear:j-.42,face:'smile',f:-1});q.w(j-.32,456,k-j+.86);
    p.p(j-.24,'wave','happy',.51,{a1:116,head:0});p.say(j-.09,k-j-.09,'smile','talkh');
    p.p(k-.25,'give','happy',.54);q.p(k-.29,'give','grin',.53);touch(p,1,k+.03,m+.47,()=>pinned(q,1),.34);
    q.yes(k+.55);p.p(m-.48,'pointUp','look',.56,{head:-21});q.turn(tl,m-.05,1,.37);q.p(m+.21,'pray','smile',.61,{head:-16});
    p.p(n-.09,'pray','content',.65,{head:8});touch(p,1,n+.03,end+.39,()=>p.chestAt(p.st),.52);
    p.yes(n+.83,1,7);q.yes(n+.66,1,6);
  });
  scene(156,'第二句','games',c=>{
    const {T,actor,show,svg,end}=c,p=actor(261,262,{pose:'think',face:'look'});
    const a=T(156,'罪不是'),b=T(156,'坏东西'),d=T(156,'在神以外'),e=T(156,'好东西');
    p.yes(a-.31);p.p(a+.36,'shrug','neutral',.55);
    [0,1,2].forEach(i=>show(tokens(svg,i,450+i*166,259,1.32),b-.43+.3*i,.41));
    p.p(b+.15,'stand','look',.46,{head:6});p.w(d-.49,341,1.04);p.p(d+.35,'reach','grin',.59);
    p.p(e-.03,{a1:78,e1:9,head:8,lean:12},'happy',.62);
  });
  scene([156,'在受造之物'],'第二句','rainy',c=>{
    const {T,word,hide}=c;
    c.summary=true;
    ['快乐','荣耀','真理'].forEach((s,i)=>{
      const a=T(156,s),b=T(156,['痛苦','耻辱','错谬'][i]),x=178+315*i;
      const label=word(a-.43,x,85,s,LIGHT,30);
      threeFalls(c,i,i?a-.61:.28,b-.41);hide(label,b-.79,.43);
    });
  });
  scene(157,'第三句','sunrise',c=>{
    const {T,actor,end,sun,svg,tl,show,move,follow}=c;
    const a=T(157,'存在'),b=T(157,'保守'),d=T(157,'赞美'),e=T(157,'感恩'),f=T(157,'不安'),h=T(157,'安息');
    const p=actor(231,287,{pose:'stand',face:'neutral',beard:true});
    sun(701,110,a-.71,185,.82);p.p(.28,'think','look',.61);
    p.p(a-.47,'stand','smile',.58,{head:-17});p.w(a+.17,487,b-a+.63);
    show(beamG(svg,654,104,Y,497,.15),b-.34,1.13);
    p.p(b+.45,'pray','content',.73,{head:-8});
    p.p(d-.83,'reachUp','happy',.8,{a1:121,a2:92,e2:31,head:-22});p.say(d-.21,.54,'smile','talkh');
    p.p(e-.73,'kneelPray','content',.87);
    const heart=show(heartGold(svg,0,0,27),f-.8,.43);
    follow(heart,t=>{
      const u=ease((t-f+.72)/1.04),v=ease((t-h+.89)/1.72);
      const r=1-v;
      return [...blend(p.chestAt(p.st),[667+28*r*Math.sin((t-f)*4.6),267+14*r*Math.cos((t-f)*6)-80*v],u),0,.52+.48*u];
    });
    p.p(f-.47,{lean:1,head:-6,a1:67,e1:40,a2:50,e2:56},'look',.6);
    p.p(h-.85,{lean:-2,head:-16,a1:96,e1:19,a2:79,e2:23},'smile',.77);
    p.p(h-.02,'kneelPray','content',.93,{head:4});
    show(glow(c.back,667,187,96,{rays:8,a:.63}),h-.26,.91);
  });
  // 从哪一样数起？又见孩子用爸爸的蜡笔在妈妈给的纸上画的那张画。
  scene(158,'','sunbeams',c=>{
    const {T,actor,end,svg,show,word,tl,follow,move}=c;
    const a=T(158,'自己'),b=T(159),d=T(159,'一样一样'),e=T(159,'礼物'),f=T(159,'哪一样');
    const p=actor(339,313,{pose:'stand',face:'look'});
    p.p(.12,'think','look',.73);p.p(a-.12,{head:15,lean:4,a1:23,e1:143},'neutral',.73);
    p.p(b+.05,'stand','smile',.84,{head:-3});p.w(b+.73,391,1.3);p.p(b+1.92,'give','look',.81,{head:16});
    const gifts=[picture(svg).sheet,sprout(svg,0,0,60),openBookG(svg,0,0,1.14)];
    gifts.forEach((item,i)=>{
      const x=529+i*136,t=d-.46+i*.66;
      const group=mk('g',{},svg);steady(mk('g',{},group),x,i===1?281:254,i?1:1.17).appendChild(item);
      gsap.set(item,{opacity:1});show(group,t,.53);move(group,t,.69,{y:-14},'power1.out');
      p.p(t,{a1:66+i*9,e1:18,head:10-i*5,lean:5+i*1.8},i===2?'smile':null,.42);
    });
    p.p(e-.54,'pray','content',.69);p.p(f-.71,'think','look',.68,{head:5});
    word(f-.49,663,125,'从哪一样数起？',GOLD,33);p.p(end-.86,{head:12,lean:5,a1:23,e1:140},'smile',.67);
  });
  scene(160,'','sunset',c=>{
    const {T,actor,end,svg,tl,show,move,hide,word}=c;
    const a=T(160,'不读'),b=T(161),d=T(161,'往后'),e=T(161,'整个卷一'),f=T(161,'从头'),h=T(161,'总结'),j=T(161,'再开始');
    const p=actor(438,285,{pose:READ,face:'smile'}),book=p.book(.02,.73,2);
    p.p(a-.06,{head:1,a1:51,e1:30},'look',.58);p.p(b-.26,'stand','smile',.75,{head:-3});
    hide(book,b-.43,.46);
    const vol1=pages(c,641,231,2.24,f-.29,h-f+.29,4),tag=word(b-.36,641,133,'卷一',GOLD,36);
    // 保持朝向书本，小步倒退。
    p.set(tl,d-.16,{stride:43});p.to(tl,d-.16,1.66,{x:266,ph:p.cur.ph-4*Math.PI},'sine.inOut');
    p.to(tl,d-.16,.42,{walk:1},'sine.out');p.to(tl,d+1.08,.42,{walk:0},'sine.in');
    p.p(d-.09,{lean:-5,head:7},'look',.67);p.p(e-.61,'point','smile',.63,{a1:88,head:4});
    p.p(f-.16,{a1:92,e1:7,head:-3,lean:6},'look',.57);p.p(f+.48,{a1:74,e1:6,head:6},null,.71);
    p.yes(h-.09);p.p(h+.39,'stand','smile',.68,{head:10});
    hide([tag,vol1],j-.73,.49);word(j-.35,641,133,'卷二',GOLD,36);show(bookG(svg,641,256,124,166),j-.39,.62);
    p.p(j-.41,'give','happy',.63,{head:6});p.yes(end-.61,1,7);
  });
})();
