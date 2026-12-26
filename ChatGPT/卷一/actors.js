// 共用第四版的手腕接触、呼吸、转向、眨眼和持物动作。由 director.py 和单讲脚本一起加载。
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

  function scene(first,last,art,story){
    window.stageScene(first,last,art,({tl,svg,T,end})=>{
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
