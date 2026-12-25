// 第 28 讲片头片尾、回顾、通读和分句入口。
(() => {
  const {text,SHOW,GOLD,PAPER,mk}=AH;
  const reveal=(g,tl,str,y,t,size,c,weight,tracking,stagger=0)=>{
    if(!stagger){SHOW(tl,text(g,500,y,str,{s:size,c,wt:weight,ls:tracking}),t,1.14,{y:7});return;}
    Array.from(str).forEach((ch,j)=>{
      const v=text(g,500+(j-(str.length-1)*.5)*size*1.075,y,ch,{s:size,wt:weight,c,ls:'0em'});
      SHOW(tl,v,t+j*stagger,1.12,{y:12});
    });
  };
  chapter29(-1,'','study',({tl,svg})=>{
    const g=mk('g',{},svg);
    reveal(g,tl,'第 二 十 八 讲',113,.26,23,'#e2c793',400,'.22em');
    reveal(g,tl,'卷一 · 第二十章',207,.83,46,PAPER,500,'.15em');
    reveal(g,tl,'我的存在就是你所赐与的',323,1.53,62,GOLD,700,'',.095);
    reveal(g,tl,'LIBER  I    ·    CAPUT  XX',396,2.66,24,'#d2c8b3',400,'.47em');
    tl.fromTo(g,{scale:.994,svgOrigin:'500 250'},{scale:1.013,duration:9.8,ease:'sine.inOut'},0);
    tl.to(g,{opacity:0,duration:.69},9.32);
  });
  chapter29(205,'','sunbeams',({tl,svg})=>{
    reveal(svg,tl,'第 二 十 八 讲  ·  完',156,.27,25,GOLD,400,'.27em');
    reveal(svg,tl,'我的存在就是你所赐与的。',262,.86,55,PAPER,700,'',.082);
    reveal(svg,tl,'忏 悔 录  ·  逐 句 精 读',402,2.09,21,'#c9bea8',400,'.2em');
  });
})();
(() => {
const {mk,text,GOLD,PAPER,CORAL,WATER,SHOW}=AH;
const {person,baby,ground,glow,house,bubble,POP,UNPOP,hearts,sparkle}=FIG;
const {heartG,crown}=FIG13H;
const {bookG,openBookG,scrollG,coinG}=FIG17H;
const {READ,bookH}=FIG20H;
const {treeG}=FIG22H;
const Y=422,ice='#b2cbdc',wood='#d1b798',rose='#eb9e8b';
const line=(g,d,c=PAPER,w=2.8,fill='none')=>mk('path',{d,fill,stroke:c,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round'},g);
const group=(g,attr={})=>mk('g',attr,g);
const on=g=>{gsap.set(g,{opacity:1});return g};
function scene(i,title,bg,fn,floor=true){
  chapter29(i,title,bg,({tl,svg,T,end})=>{
    if(floor)ground(svg,62,938,Y,{a:.46});
    function act(x,h=272,f=1,o={},parent=svg){
      let p=person(parent,{x,y:Y,h,f,...o});
      p.breathe(tl,0,end);
      p.go=(t,pose,face,d=.67,extra={})=>{
        p.pose(tl,t,pose,d,extra);
        if(face)p.face(tl,t+d*.24,face,Math.min(.23,d*.46));
        return p;
      };
      return p;
    }
    const kid=(x,h=162,f=1,o={})=>act(x,h,f,{kind:'child',hair:true,...o});
    const see=(e,t=0,d=.72,a=1)=>{gsap.set(e,{opacity:0});tl.to(e,{opacity:a,duration:d,ease:'sine.out'},t);return e};
    const off=(e,t,d=.55)=>tl.to(e,{opacity:0,duration:d},t);
    const move=(e,t,d,q,ease='sine.inOut')=>tl.to(e,{...q,ease,duration:d},t);
    const word=(x,y,v,t=0,s=29,c=GOLD,wt=500)=>{let e=text(svg,x,y,v,{s,c,ls:'.075em',wt});SHOW(tl,e,t,.85);return e};
    function sun(x,y,r,t=0,a=.84){
      const e=glow(svg,x,y,r,{a,rays:17});
      see(e,t,1.25);
      if(e._rays)move(e._rays,t,Math.max(1,end-t),{rotation:23,svgOrigin:x+' '+y},'none');
      return e;
    }
    const say=(x,y,s,tx,ty,t,until,kind='say',size=28,c=GOLD)=>{
      const b=bubble(svg,x,y,s.length*size*1.12+48,76,tx,ty,{kind,c,t:s,s:size,tc:PAPER});
      POP(tl,b,t);if(until)UNPOP(tl,b,until);return b;
    };
    function read(p,t=0,s=1.06,d=.02){
      const b=bookH(p.root,s);p.hold(b,1,4,-9);p.go(t,'stand',null,d,READ);see(b,t,d);return b;
    }
    function cradle(x,t=0,h=303,f=1){
      const mom=act(x,h,f,{dress:true,veil:true,face:'smile'});mom.go(0,'cradle',null,.01);
      const infant=baby(mom.root,{r:h*.057,face:'suck'});mom.hold(infant,'e1',0,-h*.05,0,1);
      if(t)mom.show(tl,t);
      tl.to(mom.st,{lean:5,head:28,a1:19,e1:81,duration:1.15,repeat:Math.max(0,Math.floor((end-t)/1.15)-1),yoyo:true,ease:'sine.inOut',onUpdate:mom.draw},t);
      return [mom,infant];
    }
    fn({tl,svg,T,end,act,kid,see,off,move,word,sun,say,read,cradle});
  });
}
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
const {breadG}=FIG20H,{diceG,steam}=FIG16H;
scene([0,'上一次'],'上一次 · 第十九章','brioche',({svg,tl,T,act,kid,read,say,see,off,end})=>{
  const a=act(194,262,1,{beard:true}),book=read(a);
  const k=kid(622,208,-1,{face:'worry'});
  a.to(tl,.3,1.05,{head:20,a1:47,e1:71});
  a.to(tl,T(1)-.32,.71,{head:0,lean:3});
  a.go(T(1,'小时候')-.44,'give','sad',.85);
  k.show(tl,T(1,'小时候')-.72);k.go(T(1,'小时候')-.12,'cross','worry');
  k.to(tl,T(1,'一件'),.54,{head:27,lean:11});
  const tray=group(svg);FIG.desk(tray,691,877,307,Y);
  on(FIG22H.cookieJar(tray,823,307));const cake=on(breadG(tray,712,299,.54));
  see(tray,T(1,'一件')+.33);a.to(tl,T(1,'摆出来')-.32,.57,{a2:78,e2:21,head:7});
  const lie=T(1,'撒谎'),steal=T(1,'偷吃');
  k.go(lie-.41,'shrug','wow',.36);k.talk(tl,lie-.09,.44,'talk','grin');k.sweat(tl,lie-.21,.63);
  say(477,142,'没有！',587,229,lie-.33,lie+.44);
  a.go(lie+.12,'stand','sad',.44);off(book,lie+.06,.39);a.turn(tl,lie+.36,-1);
  k.turn(tl,lie+.18,1);
  touch(k,tl,steal-.23,.32,712,299,{lean:27,head:4,a2:-16,e2:28});
  const bite=breadG(k.root,2,-4,.54);k.hold(bite,1);see(bite,steal+.07,.08);off(cake,steal+.07,.08);
  const pose={lean:4,head:12},[xx,yy]=k.headAt({...k.cur,...pose});
  touch(k,tl,steal+.11,.31,xx+3,yy+k.HR*.63,pose);
  k.face(tl,steal+.33,'happy');off(bite,steal+.41,.16);k.nod(tl,steal+.46,1,9,.12);
});
scene([1,'游戏'],'','games',({svg,tl,T,kid})=>{
  const l=kid(374,224,1,{face:'grin'}),r=kid(626,219,-1,{hair:false,c:ice,face:'smile'});
  FIG.desk(svg,430,570,316,Y);
  const dice=[on(diceG(svg,456,300,29)),on(diceG(svg,544,300,29))];
  [l,r].forEach((p,j)=>{
    const t=T(1,'作弊',j),x=j?544:456,f=j?-1:1;
    p.go(0,'carry',null,.001,{head:19});
    touch(p,tl,Math.max(.01,t-.46),.27,x-f*15,299,{lean:18,head:5,a2:27,e2:74});
    touch(p,tl,t-.11,.31,x+f*6,299,{lean:34,head:-6,hy:5});
    tl.to(dice[j],{x:f*18,rotation:90*f,svgOrigin:x+' 300',duration:.31,ease:'sine.inOut'},t-.11);
    p.go(t+.22,'carry',null,.33,{head:17});
  });
  const other=T(1,'作弊',1),rage=T(1,'大发');
  l.face(tl,other-.15,'wow');l.go(rage-.37,'point','angry',.4,{lean:19,a1:112});
  l.talk(tl,rage,.79,'talkf','angry');l.shakeBody(tl,rage-.14,.9,.71,4);steam(tl,svg,412,196,rage-.18,1.14);
  r.go(rage-.11,'tense','worry',.47,{lean:-17});
});
scene(2,'','prayer',({svg,tl,T,act,kid,word,sun,off})=>{
  const a=act(304,259,1,{beard:true}),k=kid(714,173,-1,{face:'worry'});
  k.go(.12,'cross',null);k.to(tl,.94,.91,{head:23,lean:8});
  a.go(0,'think','look',.47);a.go(.92,'shrug','worry',.69);
  const ask=word(505,89,'这是儿童的天真吗？',.21,40,PAPER,700);
  a.talk(tl,.6,1.21,'talk','sad');const no=T(3,'不是');
  off(ask,no-.78);k.fade(tl,no-.91,.0,.86);
  sun(661,159,119,no-1.02);a.go(no-.75,'pray','sad',.64,{head:-19});
  a.go(no+.63,'bow','sad',.9,{head:21});
  word(644,344,'不是，主，不是。',no-.12,39,GOLD,700);
});
scene(4,'今天 · 第二十章','study',({svg,tl,T,act,read,word,sun,off,see,move})=>{
  const p=act(289,262,1,{face:'look',beard:true}),book=read(p);
  const end=word(655,249,'卷一的最后一章',.7,44,PAPER,700);
  p.nod(tl,.41,2,6,.28);p.to(tl,1.87,1.03,{lean:7,head:17});
  off(end,T(5)-.21);
  const sigh=word(656,248,'一声叹息？',T(5,'你可能')-.43,41,PAPER,500);
  p.face(tl,T(5),'sad');p.to(tl,T(5,'你可能')-.45,1.12,{head:7,lean:-1});
  const s=T(5,'叹气');p.to(tl,s-.59,.99,{lean:16,head:27,a1:19,e1:60,a2:12,e2:40});
  for(let j=0;j<3;j++){
    const breath=line(svg,'M385 '+(203+10*j)+' q30 -14 60 -3',ice,2.1);
    see(breath,s+.1*j,.32,.5);move(breath,s,.94,{x:32,y:-9});off(breath,s+.41,.54);
  }
  const song=T(6,'感恩');off(sigh,T(6)-.06);off(book,T(6)-.16);
  p.go(T(6),'stand','wow',.66,{head:-14});sun(662,167,124,T(6)+.05);
  p.go(song-1.3,'open','smile',.86);p.go(song-.49,'up','happy',.81);
  p.gesture(tl,song+.29,1.79,.28,.7);word(665,350,'一首感恩的歌',song-.67,46,GOLD,700);
  p.go(T(7)-.76,'pray','content',.81);
});
scene(7,'卷一 · 第二十章','bible',({svg,tl,word,see})=>{
  const book=openBookG(svg,500,313,2.62);see(book,0,.78);
  word(500,123,'共九句，先连起来读一遍。',.08,44,PAPER,500);
},false);
// 同一句通读和精读分别按各自的录音逐字排出，使用相同底本。
const plates=['study','hands','letter','sunbeams','grace','harvest','wanderer','prayer','dawn'];
[20,29,50,62,72,90,98,120,131].forEach((i,j)=>{
  for(const x of [8+j,i])chapter29(x,'',plates[j],()=>{});
});
scene(17,'第二十章','grace',({svg,tl,T,kid,sun,word,see,off,move})=>{
  const pivot=T(17,'后一半');
  for(let j=0;j<2;j++){
    const x=j?744:256;
    const frame=mk('rect',{x:x-217,y:65,width:434,height:360,rx:9,stroke:'#c9bc9e',fill:'#110f13','fill-opacity':.51,'stroke-width':1.4},svg);
    see(frame,.13+.38*j);
    word(x-142,107,j?'后一半':'前一半',.24+.42*j,24);
  }
  const a=kid(190,183),b=kid(697,177,1,{face:'look'});
  a.show(tl,T(17,'前一半')-.61);a.go(T(17,'前一半')-.24,'reachUp','wow',.95);
  const warm=sun(348,158,76,T(17,'一样一样')-.49);
  const h=heartG(svg,321,238,36,{fill:'#6f413a',c:rose});
  const open=openBookG(svg,294,325,1.05);
  see(h,T(17,'一样一样'));move(h,T(17,'一样一样'),1.55,{y:22});see(open,T(17,'礼物')-.88);
  a.go(T(17,'神给')-.43,'give','smile');a.go(T(17,'这一切')-.42,'hug','content',.81,{head:15});
  word(283,151,'这一切就是我',T(17,'这一切')-.34,29,PAPER);off(warm,T(17,'最后')-.3);
  b.show(tl,pivot-.28);b.go(pivot,'think','worry',.68);b.to(tl,pivot+1.68,.83,{head:21,lean:13});
  const gold=coinG(svg,884,362,27);see(gold,pivot+2.6);sun(601,209,72,pivot+2.15);
  b.turn(tl,T(17,'不是')-.24,-1);b.go(T(17,'不是')+.21,'open','look',.73,{head:-26});
  b.turn(tl,T(17,'神那里')-.26,1);b.walk(tl,T(17,'偏在')-.71,819,1.26);
  b.go(T(17,'造的')-.14,'squat','sad',.69,{lean:21,a1:68,e1:14});
  word(782,214,'只在受造之物里找',T(17,'偏在')-.75,27,PAPER);
},false);
scene(18,'','sunbeams',({svg,tl,T,act,sun,word})=>{
  const p=act(244,304,1,{beard:true,face:'look'});
  sun(675,130,126,.1);p.go(.08,'open','smile',.82,{head:-14});
  p.go(1.33,'kneelUp','content',1.23);p.go(T(18,'神的手里')+.02,'kneelPray','content',.91);
  word(643,326,'我的存在就是你所赐与的。',T(18,'我的存在')-.39,40,GOLD,700);
  p.nod(tl,T(19),1,10,.43);p.go(T(19)+.29,'kneelUp','smile',.93);
});
})();
