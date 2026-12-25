// 卷一总结 · 开头及前三部分。数字为 s34 的句序，T 取本次口播的字头。
// 道具与面部沿用本人录制的 FIG。远景、书页、破瓶与海面由本讲单独调度。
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
// 书签从第一章走到末章，捧书的手随目光上下移动。
scene(0,'卷一 · 第二十章','bible',({tl,svg,T,act,read,word,see,off,move})=>{
  const a=act(244,282,1,{mitre:true,beard:true});
  read(a);a.nod(tl,1,2,7,.39);a.to(tl,T(0,'卷一'),.7,{head:-8,a1:35,e1:72,a2:32,e2:75});a.face(tl,3.2,'smile');
  const roll=scrollG(svg,647,242,293,160);see(roll,.2);
  const mark=word(648,258,'卷  一',.62,49);
  const st=T(1);off([roll,mark],st-.42);
  const boxes=[];
  for(let j=0;j<20;j++){
    let x=421+j*23;boxes.push(see(bookG(svg,x,270-(j%4)*2,17,91+(j%4)*4,j===0||j===19?GOLD:wood),st+j*.085,.3));
  }
  word(426,367,'第一章',st,23);word(865,367,'第二十章',T(1,'第二十章'),23);
  a.go(st,'stand','content',.78,READ);a.nod(tl,T(1,'一句'),2,9,.32);
  let n=word(640,138,'二十八讲',T(1,'二十八讲')-.3,41);
  a.to(tl,T(1,'一共'),1,{head:-10,lean:-4});a.face(tl,T(1,'二十八讲'),'happy');
  off(n,T(1,'二十八讲')+1.02);word(640,138,'分作三十期',T(1,'二十八讲')+1.47,35);
});
// 先在树前细看，再退后。用脚步和视差把单株还原到林子里。
scene(2,'','avenue',({svg,tl,T,act,see,off,move,say,end})=>{
  const out=T(4,'往后退'),trees=group(svg);
  [245,367,501,627,763,881].forEach((x,j)=>{
    const t=treeG(trees,x,409-(j%3)*11,211+47*((j+2)%3));
    see(t.g,out+.28+j*.155,1.32,.52-(j%2)*.16);
    move(t.leaves,out,Math.max(.1,end-out),{rotation:(j%2?5:-5),svgOrigin:x+' 350'});
  });
  const one=treeG(svg,522,Y,350),two=treeG(svg,800,Y,300);
  see(one.g,.4);see(two.g,1.38);
  const a=act(115,224);a.walk(tl,.12,396,2.22);
  const touch=T(2,'一棵树');
  a.go(touch,'reach','wow',.58,{lean:19,head:-17,a1:102,e1:8});
  a.to(tl,touch+.63,.58,{head:16,lean:23,a1:66});
  a.go(touch+1.15,'relax','smile',.33);
  a.walk(tl,touch+1.37,679,1.62);
  a.go(touch+2.94,'squat','look',.67,{lean:22,head:-7,a1:80,e1:3});
  const lost=T(2,'容易忘了');
  a.go(lost,'think','worry',.85,{head:-23});a.turn(tl,lost+1,-1);
  say(488,102,'？',632,190,lost+.37,T(3)+.45,'think',36);
  a.go(T(3)+.35,'relax','neutral');a.to(tl,T(3)+1.27,.6,{head:14});
  a.walk(tl,out-.28,151,2.52,{stride:70});a.turn(tl,out+2.31,1);
  move(one.g,out,2.4,{scale:.75,x:-110,svgOrigin:'522 422'});
  move(two.g,out,2.4,{scale:.82,x:-65,svgOrigin:'800 422'});
  a.go(out+2.65,'open','happy',.83,{head:-10});a.go(T(5),'think','look',.72,{head:-14});
  a.go(T(6),'carry','smile',.7);a.nod(tl,T(6)+.84,1,11,.35);
  const leaf=line(svg,'M505 171 q-29 -22 -43 9 q26 15 43 -9z','#b0c99b',2,'#536945');
  see(leaf,T(5)+.12,.46);move(leaf,T(5)+.14,2.6,{x:-262,y:117,rotation:-72,svgOrigin:'485 173'});
});
scene(7,'卷一总结','study',({tl,svg,T,act,word,move,off,see})=>{
  const a=act(249,265,1,{hair:true});a.go(.28,'pointUp','smile');
  const items=['一篇祷告','神是谁','我从哪里来','一个孩子的罪','神没有放手'];
  items.forEach((s,j)=>{
    const t=T(8,'第'+'一二三四五'[j]),y=84+73*j;
    const mark=word(454,y,'一二三四五'[j],t-.14,26);
    const title=text(svg,528,y,s,{a:'start',s:33,c:PAPER});
    SHOW(tl,title,t-.08);
    a.to(tl,t,.62,{head:-22+10*j,a1:136-20*j,e1:7});a.nod(tl,t+.65,1,5,.28);
    const dot=mk('circle',{cx:499,cy:y-10,r:2.6,fill:GOLD},svg);see(dot,t);
  });
  a.go(T(9),'pray','content',.82);
},false);
function part(i,n,s,bg){
  scene(i,'',bg,({tl,svg,word,move})=>{
    word(500,158,'第 '+n+' 部 分',0,26,GOLD);
    word(500,284,s,.26,56,PAPER,700);
    const g=line(svg,'M358 340 H642',GOLD,1.6);
    tl.fromTo(g,{scaleX:0,svgOrigin:'500 340'},{scaleX:1,duration:1.1,ease:'power2.inOut'},.24);
  },false);
}
part(10,'一','一篇祷告','study');
scene(11,'《忏悔录》','g_hippo',({tl,svg,T,act,read,word,see,move,off})=>{
  const a=act(271,260,1,{beard:true,mitre:true,face:'content'});read(a);
  for(let j=0;j<13;j++)see(bookG(svg,425+j*35,278,27,117,GOLD),j*.108,.52);
  const title=word(635,167,'十三卷',T(11,'十三卷')-.28,36);
  a.nod(tl,1.42,1,7,.42);a.to(tl,2.45,.87,{head:6,lean:6,a1:47,e1:81});a.face(tl,3.5,'smile');
  off(title,T(11,'四十三岁')-.55);word(635,167,'约四十三岁',T(11,'四十三岁')-.08,33);
  a.to(tl,T(11,'北非')-.4,.79,{head:-19,lean:-3,a1:34,e1:87,a2:33,e2:87});
  word(635,399,'北非希波的主教',T(11,'北非')-.18,27,PAPER);
});
scene(12,'出生到十五岁','games',({tl,svg,T,act,kid,cradle,say,read,see,off,move,word})=>{
  const [m,b]=cradle(131,.2,278);
  const a=kid(416,148);a.show(tl,1.53);a.go(1.95,'reachUp','happy',.65);
  const boy=kid(720,242);boy.show(tl,2.55);boy.go(2.91,'point','smile');
  const bottle=T(12,'吃奶'); b.flail(tl,bottle,.78,.51,2.15);
  const lang=T(12,'学说话');a.turn(tl,lang-.4,-1);a.talk(tl,lang,.69,'talkh','grin');say(371,146,'妈妈',396,249,lang-.12,lang+1.21);
  const school=T(12,'上学');boy.walk(tl,school-.3,807,.85);
  boy.go(T(12,'挨打')-.08,'face','sad',.39);boy.shakeBody(tl,T(12,'挨打'),.56,.7);
  let ball=FIG16H.ballG(group(svg,{transform:'translate(564 401)'}),21);see(ball,school+.71,.35);
  const play=T(12,'玩游戏');a.turn(tl,play-.42,1);a.go(play,'open','laugh',.35);a.hop(tl,play+.21,27,2);
  move(ball,play,.8,{x:130,y:-102},'power2.out');move(ball,play+.8,.69,{x:190,y:0},'power2.in');
  read(boy,T(12,'读诗')-.23,.88,.5);boy.face(tl,T(12,'读诗'),'content');boy.nod(tl,T(12,'读诗')+.36,2,7,.26);
  const prize=crown(svg,809,138,.98);POP(tl,prize,T(12,'比赛')-.68);boy.face(tl,T(12,'比赛')-.48,'happy');
});
scene(13,'二十章','bible',({svg,tl,T,act,word,sun,see,off})=>{
  const a=act(284,257,1,{beard:true,mitre:true});a.go(.26,'point','smile');
  const g=scrollG(svg,673,244,289,165);see(g,.4);const txt=word(673,258,'三 段',.91,40);
  off([g,txt],T(14)-.49);word(673,170,'第一至第五章',T(14),32);
  const sun1=sun(664,288,108,T(14,'几乎没有故事'),.85);
  a.go(T(14),'think','look');a.go(T(14,'赞美')-.5,'open','happy',.85,{head:-18});
  a.go(T(14,'祷告')-.18,'kneelPray','content',.93);a.go(T(14,'神是谁')-.58,'kneelUp','smile',.88);
});
scene(15,'第六至第八章 · 婴儿时代','cradle',({tl,svg,T,cradle,kid,say})=>{
  const [m,b]=cradle(313,0,327);const k=kid(688,162,-1);k.show(tl,.57);k.go(1,'squat','look');
  b.flail(tl,T(15,'哭闹')-.36,1.41,1.12,3.5);b.face(tl,T(15,'哭闹')-.25,'cry');m.face(tl,T(15,'哭闹'),'worry');
  k.go(T(15,'学说话')-.61,'reachUp','smile',.56);say(609,163,'妈妈',662,249,T(15,'学说话')-.35);k.talk(tl,T(15,'学说话')-.21,.77,'talkh','grin');
});
scene(16,'第九至第十九章 · 上学','g_school',({tl,svg,T,act,kid,word,see,say,move,off,read})=>{
  const a=act(215,299,1,{beard:true}),k=kid(516,190,-1);
  const rod=FIG16H.rodG(a.root,128);a.hold(rod,1,0,0,-18);on(rod);
  a.go(.15,'point','frown');k.walk(tl,.34,433,1.46);k.go(1.89,'bow','worry');
  const hit=T(16,'挨打');
  a.go(hit-.62,'pointUp','angry',.45,{a1:165,e1:10});a.to(tl,hit,.23,{a1:69,e1:3,lean:7});
  k.go(hit,'face','cry',.34);k.tears(tl,hit+.16,1.31);a.fade(tl,hit+.48,0);
  const play=T(16,'贪玩');let ball=FIG16H.ballG(group(svg,{transform:'translate(679 399)'}),22);see(ball,play-.32,.39);
  k.turn(tl,play-.28,1);k.go(play,'open','happy',.36);k.hop(tl,play+.13,18,1);move(ball,play,.86,{x:-172,rotation:122,svgOrigin:'0 0'});
  read(k,T(16,'读诗')-.23,.77,.42);k.face(tl,T(16,'读诗'),'content');k.nod(tl,T(16,'读诗')+.29,1,7,.26);
  const reward=crown(svg,436,185,1.05);POP(tl,reward,T(16,'比赛')-.21);k.face(tl,T(16,'比赛'),'grin');
  UNPOP(tl,reward,T(16,'撒谎')-.37);k.face(tl,T(16,'撒谎')-.39,'worry');k.sweat(tl,T(16,'撒谎')-.23);
  say(677,154,'不是我',467,222,T(16,'撒谎')-.37);
});
scene(17,'第二十章','prayer',({tl,svg,act,sun,word})=>{
  const a=act(348,276,1,{mitre:true,beard:true});sun(695,146,129);a.go(.1,'kneelPray','content',1.03);word(691,350,'感 恩',.51,43);
});
scene(18,'','anslo',({tl,svg,T,act,kid,word,read,see,sun,off,move})=>{
  const wr=act(494,259,1,{beard:true,mitre:true});let book=read(wr);
  const readers=[act(841,241,-1,{c:ice}),act(726,220,-1,{dress:true,c:ice})];
  const lab=word(758,113,'读者',1,28,ice);
  readers.forEach((r,j)=>{r.show(tl,.89+j*.49);r.go(T(19)+.5,'think','look');r.nod(tl,T(19)+1.29,1,8,.36)});
  wr.to(tl,2.3,.85,{head:-5});wr.talk(tl,T(19),1.66,'talk','neutral');
  const pivot=T(19,'这本书');off(lab,pivot);off(book,pivot);
  wr.turn(tl,pivot,-1);wr.go(pivot+.24,'pray','content',.84);
  const sun1=sun(195,121,140,pivot+.28);wr.go(T(19,'神听的')-.38,'reachUp','smile',.94);
  wr.talk(tl,T(20)+.32,2.88,'talkh','content');wr.gesture(tl,T(20)+.76,2.47,.37,.82);
  wr.go(T(21)-.4,'kneelPray','content',1.12);
  readers.forEach((r,j)=>{r.walk(tl,T(21)+.1+j*.33,771-j*128,1.32);r.go(T(21)+1.64+j*.36,'stand','content',.76,{head:9,lean:8})});
  word(716,111,'在旁边听',T(21,'站在')-.24,27,ice);
});
scene(22,'“忏悔”的两层意思','monk',({tl,svg,T,act,word,move,sun,see})=>{
  const a=act(493,274,1,{beard:true,face:'look'});
  const down=T(22,'承认自己的罪'),up=T(22,'神的伟大');
  a.go(.32,'think','look');a.turn(tl,down-.7,-1);a.go(down-.34,'bow','sad',1.08);
  const l=word(226,304,'认罪',down,40,rose);const r=word(775,178,'赞美',up,40);
  sun(773,104,78,up-.46,.61);
  a.turn(tl,up-.79,1);a.go(up-.44,'reachUp','happy',1.21);
  a.go(T(23),'pray','content');a.nod(tl,T(23)+.86,1,8,.4);
  const low=T(23,'认罪'),high=T(23,'赞美');a.turn(tl,low-.56,-1);a.go(low-.38,'kneelPray','sad',.76);move(l,low-.4,.7,{scale:1.13,svgOrigin:'226 304'});
  a.turn(tl,high-.49,1);a.go(high-.25,'kneelUp','smile',.7);move(r,high-.32,.7,{scale:1.12,svgOrigin:'775 178'});
});
scene(24,'卷一 · 头与尾','bible',({tl,svg,T,act,word,off,see,sun})=>{
  const a=act(181,238,1,{mitre:true,beard:true});a.go(.26,'pray','content');
  const book=openBookG(svg,629,259,3.5);see(book,.02);off(book,T(25)+.59);
  const p=T(25,'主');a.go(p-.6,'open','smile',1.12,{head:-13});sun(195,63,77,p-.25);
  a.talk(tl,p,3.4,'talkh','smile');a.gesture(tl,p+.73,2.36,.45,.96);
  let lines=[word(623,164,'主，你是伟大的，',p-.23,36),word(623,246,'你应受一切赞美。',T(25,'你应受')-.19,36,PAPER),word(623,328,'你有无上的能力、无限的智慧。',T(25,'无上的能力')-.43,30,PAPER)];
  a.go(T(25,'无限的智慧')-.48,'reachUp','happy',.94);
  off(lines,T(26));a.go(T(26)+.21,'kneelPray','content',1.26);
  word(620,212,'我的存在',T(26,'我的存在')-.4,41,PAPER);word(620,301,'就是你所赐与的。',T(26,'就是你')-.26,41);
  a.nod(tl,T(26,'所赐与')-.27,1,14,.55);
});
scene(27,'卷一','sunbeams',({tl,svg,T,kid,word,see,move,sun})=>{
  const k=kid(500,204,1,{face:'worry'});k.show(tl,T(27,'中间')-.53);
  word(214,256,'赞美',.08,36);word(786,256,'感恩',T(27,'结尾')-.14,36);
  word(500,139,'一个孩子的罪',T(27,'一个孩子')-.3,29,rose);
  k.go(T(27,'罪')-.62,'hugKnees','sad',.91);
  const left=T(28,'前面'),right=T(28,'后面');
  sun(214,130,104,left,.67);k.turn(tl,left,-1);k.to(tl,left+.27,.83,{head:-24,lean:-4});
  sun(786,130,104,right,.67);k.turn(tl,right,1);k.go(right+.28,'kneelUp','smile',.96);
  k.go(T(29),'kneelPray','content',1.14);
});
part(30,'二','神 是 谁','sierra');
scene(31,'第一至第五章','study',({tl,svg,T,act,read,word,see,off,sun})=>{
  const a=act(258,267,1,{mitre:true,beard:true});const b=read(a);a.nod(tl,.52,1,8,.46);
  const books=Array.from({length:5},(_,j)=>see(scrollG(svg,475+j*94,286,72,78),.33+.27*j));
  const lift=T(31,'讲的都是神');sun(660,109,112,lift-.49);
  a.to(tl,lift-.43,.79,{head:-22,lean:-6,a1:30,e1:89,a2:32,e2:88});a.face(tl,lift,'smile');
  off(books.slice(1),T(32)-.18);tl.to(books[0],{x:177,scale:2.63,svgOrigin:'475 286',duration:1},T(32));
  a.to(tl,T(32)+.49,.8,{...READ,lean:0});a.nod(tl,T(32)+1.53,2,6,.39);
});
scene(33,'第一章','bible',({tl,svg,T,act,word,off,sun,see,move})=>{
  const a=act(173,254,1,{beard:true,mitre:true});a.go(0,'pray','content',.41);
  const q=[word(627,140,'因为你造我们是为了你，',.07,38,GOLD,700),
    word(627,234,'我们的心如不安息在你怀中，',T(33,'我们的心')-.17,33,PAPER),
    word(627,323,'便不会安宁。',T(33,'便不会')-.17,36,PAPER)];
  a.go(T(33,'你造我们'),'reachUp','smile',1);a.talk(tl,.55,1.56,'talkh','smile');
  a.go(T(33,'我们的心'),'kneelPray','content',1.18);a.nod(tl,T(33,'便不会'),1,10,.54);
  const t=T(34);off(q,t-.24);
  const book=openBookG(svg,693,254,4);see(book,t,.8);
  const key=group(svg);mk('circle',{cx:343,cy:270,r:20,fill:'none',stroke:GOLD,'stroke-width':6},key);
  line(key,'M363 270 H460 V291 M443 270 V285',GOLD,6);
  see(key,t+.41);a.go(t+.15,'point','look',.86);move(key,t+.9,1.36,{x:219,y:-17,rotation:-23,svgOrigin:'343 270'});
  sun(687,226,98,t+1.83);a.face(tl,t+2.2,'happy');
});
scene(35,'一颗不安的心','wanderer',({tl,svg,T,act,sun,see,word,move,off})=>{
  const a=act(248,276,1,{beard:true});a.go(0,'pray','content');const h=heartG(svg,651,251,153,{c:rose,w:3.4,fill:'rgba(14,12,21,.65)'});
  see(h,.58);const light=sun(651,243,124,T(35,'只有神')-.48);
  a.go(T(35,'心里'),'think','look',.73);a.go(T(35,'填得满')-.83,'open','smile',.88);off(light,T(36)-.36);
  const objs=[coinG(svg,651,249,33),crown(svg,651,266,1.45),heartG(svg,651,247,47),openBookG(svg,651,244,1.21)];
  const ts=['钱','名声','爱情','学问'].map(x=>T(36,x));
  objs.forEach((g,j)=>{
    const t=ts[j],stop=ts[j+1]||T(37)-.08;
    a.go(t-.14,'give','look',.39,{a1:73+j*4,e1:24-j*4,lean:9});
    tl.fromTo(g,{x:-273,y:24,opacity:0,rotation:-18,svgOrigin:'651 246'},{x:0,y:0,opacity:1,rotation:0,duration:.45,ease:'power2.out',immediateRender:false},t-.15);
    move(g,stop-.38,.49,{y:118,opacity:0,rotation:16,svgOrigin:'651 246'},'power2.in');
    a.to(tl,t+.28,.35,{a1:48,e1:56,lean:0,head:13});a.face(tl,t+.36,'worry');
  });
  move(h,T(37),.9,{scale:.26,svgOrigin:'651 251',x:-286,y:4});
  a.go(T(37),'relax','sad',1);a.to(tl,T(37)+1.16,.8,{head:27,lean:9});
  const seek=T(37,'到处');a.walk(tl,seek-.89,574,2.77);move(h,seek-.89,2.73,{x:22,y:-51});
  move(h,seek-1.25,.32,{rotation:12,svgOrigin:'651 251',repeat:7,yoyo:true});
  const rest=T(37,'最后');sun(789,155,155,rest-.6);
  move(h,rest-.09,1.56,{x:138,y:-96,rotation:0,svgOrigin:'651 251'});a.go(rest-.41,'kneelUp','smile',.87);
  a.go(T(37,'找到了')-.47,'kneelPray','content',.77);
});
scene(38,'第一章 · 鼓动','angelus',({tl,svg,T,act,sun,see,word,off,move})=>{
  const a=act(498,263,1,{face:'tired'});a.go(.12,'bow','sad',1);
  const at=T(38,'是神');const g=sun(706,92,127,at-.4);
  const h=heartG(svg,690,105,27,{fill:'#9b573a',c:'#ffd09e'});see(h,at+.28);
  move(h,at+.55,1.26,{x:-185,y:147});a.go(at+.42,'stand','wow',.97,{head:-25,lean:-4});
  move(h,at+1.88,.35,{scale:1.16,svgOrigin:'690 105',repeat:5,yoyo:true});a.go(T(39)-.22,'open','happy',1.12,{head:-10});
  const l=word(251,179,'赞美',T(39,'赞美'),32);a.talk(tl,T(39)+.67,1.65,'talkh','smile');
  off([h,g,l],T(40)-.67);a.go(T(40)-.88,'stand','neutral',.7);a.walk(tl,T(40)-.21,318,1.41);
  const find=T(40,'先找人');const g2=sun(695,128,146,find-.92);
  move(g2,find-.51,1.12,{x:-218,y:25});a.turn(tl,find-.53,1);a.go(find-.16,'kneelUp','happy',.84);
  word(695,260,'恩 典',T(41)-.34,42);
});
scene(42,'第二章 · 第三章','abbey',({tl,svg,T,act,say,sun,move,off})=>{
  const a=act(442,267,1,{beard:true,mitre:true});a.go(.28,'think','look');a.to(tl,1.94,.69,{head:17,lean:8});
  a.go(T(42,'我求神')-.53,'reachUp','smile',.92);a.talk(tl,T(42,'我求神'),1.78,'talk','look');
  a.go(T(42,'可是')-.29,'shrug','wow',.81);a.gesture(tl,T(42,'可是')+.52,1.29,.36,.85);
  say(707,93,'从哪里来？',482,157,T(42,'可是'),T(43)+.42,'think',29);
  const h=sun(527,225,215,T(43,'在你之中')-1.12,.46);
  a.go(T(43)+.51,'think','look',.95);a.talk(tl,T(43)+.77,2.56,'talk','smile');
  a.go(T(43,'否则')-.4,'open','content',1.15,{head:-20});a.go(T(44)-.11,'pray','look',.88);
  a.go(T(44,'是我')-.18,'kneelUp','smile',1.22);a.go(T(44,'托在')+.56,'kneelPray','content',1);
});
// 瓶的上沿、两壁、底座分别坠下；光保持原位。
scene(45,'第三章 · 瓶即使破碎','pitcher',({tl,svg,T,act,move,see,off,sun})=>{
  const a=act(247,260);a.go(.21,'point','look');
  const light=sun(654,254,138,T(45,'充满了你')-.46,.81);
  const ds=['M611 105 H697 L697 122 H687 L686 186 L650 200 L622 180 V122 H611 Z','M622 180 Q547 222 550 277 L605 296 L649 271 L650 200 Z','M686 186 Q752 214 760 282 L702 269 L682 310 L649 271 L650 200 Z','M550 277 Q553 389 606 397 L635 346 L605 296 Z','M605 296 L649 271 L682 310 L702 269 L760 282 Q754 366 704 397 L606 397 L635 346 Z'];
  const pieces=ds.map(d=>line(svg,d,ice,2.25,'rgba(140,192,214,.11)'));
  const intact=line(svg,'M611 105 H697 V122 H687 L686 186 Q752 214 760 282 Q754 366 704 397 H606 Q553 389 550 277 Q547 222 622 180 V122 H611 Z',ice,3.6,'rgba(140,192,214,.12)');
  see(intact,.23);a.go(T(45,'一只瓶')-.54,'carry','smile');a.gesture(tl,T(45,'一只瓶'),1.64,.53,1.03);
  a.go(T(45,'固定下来')-.68,'think','look',.77,{head:-14});
  const br=T(45,'破碎');off(intact,br-.15,.21);
  pieces.forEach((p,j)=>{
    see(p,br-.24,.17);
    move(p,br+.03*j,.69,{x:[-171,-114,163,-58,64][j],y:[247,130,107,57,55][j],rotation:[-79,34,56,-35,23][j],scale:.63,svgOrigin:['650 151','599 246','710 245','580 346','682 336'][j]},'power2.in');
    move(p,br+.76+.03*j,.29,{y:'-=8',yoyo:true,repeat:1},'power2.out');
    off(p,T(46)-.23);
  });
  a.go(br-.05,'tense','wow',.39,{lean:-10});a.go(br+1.03,'pray','content',.78);
  a.go(T(46),'hugKnees','sad',.85);
  const home=house(svg,476,Y,151,117,{c:wood});see(home.g,T(46)-.08,.43);
  home.to(tl,T(46,'倒')-.14,.68,{h:6,rh:11,w:179});a.go(T(46,'神不会')-.37,'kneelUp','smile',.77);
});
scene(47,'第四章','sierra',({tl,svg,T,act,sun,say,word,off,move})=>{
  const a=act(197,251,1,{mitre:true,beard:true});a.go(.09,'pray','look',.66);sun(574,135,155,.2,.48);
  a.go(T(47,'我的天主')-.35,'reachUp','smile',1.01);
  say(505,220,'你究竟是什么？',237,191,T(47,'我的天主'),T(48),'say',34);a.talk(tl,T(47,'我的天主'),2.1,'talk','look');
  a.go(T(48),'stand','smile',.7,{head:-13});
  const attrs=['至高','至美','至能','无所不能','至仁','至义','至隐','无往而不在'];
  const words=attrs.map((s,j)=>{
    const t=T(48,s),y=j<4?216:331,x=[368,505,642,830][j%4];
    const e=word(x,y,s,t-.22,32,j%4===3?GOLD:PAPER);
    a.to(tl,t-.17,.47,{a1:j<4?98+j*8:61+j*6,e1:19,head:j<4?-9-j*3:15-j*4});
    return e;
  });
  a.talk(tl,T(48,'至高'),T(49)-T(48,'至高')-.58,'talk','smile');off(words,T(49)-.25);
  a.go(T(49),'pray','content',.85);
  ['爱而不偏','嫉而不愤','悔而不怨','蕴怒而仍安'].forEach((s,j)=>{
    const t=T(49,s);word(482+(j%2)*287,209+Math.floor(j/2)*125,s,t-.19,33,j%2?GOLD:PAPER);
    a.nod(tl,t+.13,1,6,.33);
  });
});
scene(50,'','eternity',({tl,svg,T,act,see,word,move,off,sun})=>{
  const a=act(235,264,1,{face:'neutral'});a.go(.25,'think','look',.8);
  const h=heartG(svg,633,226,126,{w:3.5});see(h,1);
  const moods=[['爱','open','happy'],['忌邪','cross','frown'],['愤怒','tense','angry']];
  moods.forEach(([s,p,f],j)=>{const t=T(50,s);word(465+171*j,393,s,t-.26,27,j===0?GOLD:rose);a.go(t-.16,p,f,.45)});
  a.shakeBody(tl,T(50,'愤怒'),.79,.58,3);
  sun(632,218,169,T(50,'可是'),.63);a.go(T(50,'可是')+.32,'pray','content',1.13);
  a.to(tl,T(50,'那一层')-.28,.86,{head:-17,lean:-4});
});
scene(51,'第四章','monk',({tl,svg,T,act,word,say,sun,off,move})=>{
  const a=act(396,262,1,{beard:true,mitre:true});a.go(.2,'pointUp','smile');a.gesture(tl,.4,1.31,.7,1.41);
  a.go(T(51,'承认')-.28,'shrug','worry',.71);
  say(660,99,'一人能说什么呢？',442,168,T(51,'谈到你')-.37,T(52),'say',27);
  a.talk(tl,T(51,'谈到你'),1.97,'talkf','worry');a.go(T(52),'think','look',.59);
  a.go(T(52,'但谁')-.12,'point','frown',.64);a.talk(tl,T(52,'但谁'),2.29,'talkf','worry');a.gesture(tl,T(52,'但谁')+.21,1.9,.63,1.14);
  const q=word(724,206,'默而不言',T(52,'默而不言')-.46,35,rose);off(q,T(53));
  a.go(T(53),'open','look',.8);sun(712,142,153,T(53));a.go(T(53,'闭口')-.4,'face','sad',.72);
  a.go(T(53,'祸事')-.88,'kneelPray','content',.84);
});
scene(54,'第五章','sunbeams',({tl,svg,T,act,word,sun,move,off})=>{
  const a=act(290,267,1,{beard:true,mitre:true});a.go(.3,'think','look');sun(699,101,116,.46);
  const ask=T(54,'你对我');a.go(ask-.5,'pointUp','wow',.63);a.talk(tl,ask,1.27,'talk','look');
  word(679,253,'你对我算什么？',ask-.36,35);
  a.go(T(55),'pray','smile',.77);a.talk(tl,T(55,'我对你'),2.54,'talkh','content');
  word(679,340,'我对你算什么？',T(55,'我对你')-.21,35,PAPER);
  a.go(T(55,'爱你')-.74,'kneelUp','content',.96);hearts(tl,svg,375,216,T(55,'爱你')-.38,2);
});
scene(56,'《基督教要义》','calvin',({tl,svg,T,act,read,word,sun,see,off,move})=>{
  const a=act(250,270,1,{beard:true});read(a);a.nod(tl,1.14,2,6,.43);
  const book=scrollG(svg,652,245,372,185);see(book,1.12);
  const l=word(650,258,'基督教要义',T(56,'基督教要义')-.61,40);a.talk(tl,3.67,2.48,'talk','smile');
  const t=T(56,'两部分');off([l,book],t-.78);
  a.to(tl,t-.54,.71,{head:-13,lean:-3});word(644,174,'认识神',T(56,'认识神')-.39,40);
  a.to(tl,T(56,'认识自己')-.36,.63,{head:17,lean:8});word(644,328,'认识自己',T(56,'认识自己')-.32,40,PAPER);
});
scene(57,'卷一','balticcross',({tl,svg,T,act,sun,see,word,off})=>{
  const a=act(516,271,1,{beard:true,mitre:true});a.go(.39,'think','look');sun(812,107,141,T(57,'认识神')-.73);
  a.go(T(57,'认识神')-.33,'reachUp','smile',.79);
  const mirror=mk('ellipse',{cx:222,cy:256,rx:105,ry:159,fill:'rgba(100,140,160,.13)',stroke:ice,'stroke-width':2.8},svg);
  const b=act(220,214,1,{beard:true,mitre:true,y:366,c:ice});
  const t=T(57,'看清自己');see(mirror,t-.48);b.show(tl,t-.4);a.turn(tl,t-.5,-1);
  a.go(t-.01,'pray','sad',.74);b.go(t-.01,'pray','sad',.74);
  const r=T(57,'赞美神');b.fade(tl,r-.94,0);off(mirror,r-.94);a.turn(tl,r-1.02,1);a.go(r-.66,'open','happy',.83,{head:-19});
});
scene(58,'第五章 · 灵魂的居处','sunbeams',({tl,svg,T,act,see,move,word,sun,off})=>{
  const h=house(svg,539,Y,194,228,{rh:74,c:wood});
  const a=act(536,203,1,{beard:true,face:'worry'});a.go(.37,'think','look');a.turn(tl,1.61,-1);
  a.go(2.14,'bow','sad',.81);a.turn(tl,3.31,1);
  const pray=T(58,'祷告');a.go(pray-.57,'kneelPray','content',1.22);
  const tight=T(58,'狭隘的');h.to(tl,tight-1.26,1.13,{w:123,h:171,rh:53});a.go(tight-.36,'kneel','worry',.7,{head:-24});
  const expand=T(58,'扩充');a.go(expand-.92,'kneelUp','look',.99);
  h.to(tl,expand-.57,1.38,{w:481,h:262,rh:112});const crack=group(svg);
  line(crack,'M299 173 l46 52 -22 36 52 43 -15 44',rose,4.1);line(crack,'M778 223 l-51 60 29 40 -37 31',rose,4.1);
  const ruin=T(59,'毁败');see(crack,ruin-.52,.35);a.go(ruin-.25,'kneelPray','sad',.59);
  move(h.g,ruin-.17,.08,{rotation:1.75,svgOrigin:'540 414',yoyo:true,repeat:5});
  const mend=T(59,'修葺');const light=sun(539,111,149,mend-.65,.69);
  off(crack,mend-.2,1.34);a.go(mend-.08,'kneelUp','smile',.91);
  a.go(T(60)+.1,'kneelPray','content',1.06);a.nod(tl,T(60)+1.32,1,11,.53);a.to(tl,T(60)+2.34,.99,{head:-15});
});
part(61,'三','我从哪里来','sunrise');
scene(62,'第六章','monica_s',({tl,svg,T,act,read,word,off,sun,see,move})=>{
  const a=act(251,261,1,{beard:true,mitre:true});const book=read(a);
  a.nod(tl,.69,2,8,.42);
  const home=FIG22H.homeG(svg,723,Y,2.71);see(home,.46);
  home.lit(tl,1.32);a.to(tl,2,.89,{head:-10});
  const t=T(63);off(home,t+.4);off(book,t+.55);a.go(t+.6,'pray','content',1.08);
  const q=T(63,'请允许我');a.talk(tl,q,1.35,'talk','content');
  a.go(q+.41,'kneelPray','sad',1.17,{lean:20,head:25});
  word(652,141,'请允许我，',q-.27,35,PAPER);
  word(652,231,'请允许尘埃粪土的我',T(63,'尘埃')-.44,33,PAPER);
  word(652,320,'向你的慈爱说话。',T(63,'向你的')-.33,36);
  const glow1=sun(422,136,103,T(63,'向你的')-.49,.64);
  a.go(T(63,'向你的')-.38,'kneelUp','smile',1.21);
});
scene(64,'','prayer',({tl,svg,T,act,sun})=>{
  const a=act(465,253,1,{beard:true,mitre:true});
  const listeners=[act(727,229,-1,{c:ice}),act(837,201,-1,{c:ice,dress:true})];
  a.go(.02,'give','look');a.talk(tl,.45,1.64,'talk','neutral');
  const crowd=T(64,'看热闹');listeners.forEach((r,j)=>{
    r.go(.37+j*.27,'point','grin',.66);r.talk(tl,1.02+j*.47,1.39,'talkh','happy');r.gesture(tl,1,1.85,.73,1.19);
    r.fade(tl,crowd+.49,.15,.85);
  });
  a.turn(tl,crowd+.29,-1);sun(213,114,153,crowd+.27);
  a.go(crowd+.53,'pray','content',.84);a.go(T(64,'慈爱听')-.44,'kneelUp','smile',.92);
});
scene(65,'','geographer',({tl,svg,T,act,say,word,off,see,move})=>{
  const a=act(256,266,1,{beard:true,mitre:true});a.go(.26,'think','look',.62);
  const q=say(513,113,'我从哪里来？',298,174,.67,T(66)+.37,'think',30);
  a.go(T(66)+.14,'shrug','worry',.73);
  a.talk(tl,T(66,'我并不')-.15,1.04,'talk','neutral');a.gesture(tl,T(66,'我并不')-.06,.99,.35,.89);
  a.go(T(67),'stand','smile',.69);a.go(T(67)+1.21,'point','smile',.83);
  const village=group(svg);
  [[486,1.12],[603,1.86],[764,1.61],[875,.81]].forEach(([x,s],j)=>{
    const h=FIG22H.homeG(village,x,Y,s);see(h,T(67)+.61+j*.28,.74);h.lit(tl,T(67)+2.85+j*.3);
  });
  word(652,97,'公元 354 年',T(67,'公元')-.15,33);
  word(652,174,'北非 · 塔加斯特',T(67,'北非')-.12,34,PAPER);
  a.to(tl,T(67,'公元'),.88,{head:-15,a1:129});a.to(tl,T(67,'塔加斯特')-.48,.77,{head:4,a1:81});
});
scene(68,'','starry',({tl,svg,T,act,word,sun,off,see,move,say})=>{
  const a=act(480,246,1,{beard:true,face:'look'});a.go(.11,'think','look');
  const t=T(68,'在我还');a.to(tl,t-.53,.72,{head:-27,lean:-6,a1:7,e1:13,a2:-12,e2:13});
  a.fade(tl,t+.39,.18,1.19);const q=word(501,102,'我在哪里？',T(68,'我在哪里')-.31,38);
  a.fade(tl,T(69)-.21,1,.63);a.go(T(69),'shrug','wow',.72);off(q,T(69)+.93);
  const science=T(69,'生物课');a.walk(tl,science-.79,192,1.67);a.turn(tl,science+.94,1);
  a.go(science+1.36,'point','look');const bk=openBookG(svg,643,272,4.79);see(bk,science+.11);
  // 由一条芽茎的伸展解释「怎样」，再回到「为什么偏偏有了我」。
  const bud=FIG13H.sprout(svg,733,339,93);see(bud,science+.84);
  move(bud,science+.79,1.62,{scale:1.33,svgOrigin:'733 339'});
  const label=word(549,288,'怎样',science+.64,33,PAPER);
  const why=T(69,'可它');off([bk,bud,label],why+.1);a.go(why+.13,'think','look',.82);a.nod(tl,why+1,1,5,.39);
  word(639,244,'为什么偏偏有了你？',T(69,'为什么偏偏有了你')-.5,41);
});
scene(70,'','cassatt',({tl,svg,T,act,cradle,word,see,off,move})=>{
  const a=act(755,269,-1,{mitre:true,beard:true});a.go(.25,'think','look',.82);
  const [mom,b]=cradle(276,.71,302);mom.fade(tl,1.72,.47,.68);
  a.go(T(70,'记不得')-.43,'shrug','worry',.68);
  const teller=act(465,242,1,{veil:true,dress:true,c:ice,face:'smile'});
  const tell=T(71,'别人告诉他');teller.show(tl,tell-.87);teller.go(tell-.27,'point','smile',.72);
  teller.talk(tl,tell,1.32,'talkh','smile');teller.gesture(tl,tell,1.43,.51,1.14);
  a.go(tell-.2,'stand','look');a.nod(tl,T(71,'他相信')-.22,2,12,.24);
  teller.fade(tl,T(71,'他看见')-.42,0);mom.fade(tl,T(71,'他看见')-.49,1);
  a.walk(tl,T(71,'他看见')-.31,507,1.43);a.go(T(71,'婴儿')-.27,'squat','smile',.87,{head:7});
  b.flail(tl,T(71,'别的'),1.9,.76,2.07);b.face(tl,T(71,'婴儿'),'happy');
});
scene(72,'第六章','dehooch',({tl,svg,T,act,cradle,word,sun,see,off,move})=>{
  const light=sun(526,87,127,T(72,'谁造了他')-.51,.72);
  const dad=act(348,278,1,{beard:true,face:'content'});dad.show(tl,.41);dad.go(.67,'pray','content',.96);
  const [mom,b]=cradle(652,.67,276,-1);
  const t=T(72,'父亲');dad.go(t-.46,'stand','smile',.7,{head:-15});dad.walk(tl,t+.14,455,1.32);
  dad.go(T(72,'在母腹')-.57,'reach','happy',.95,{head:17,lean:10,a1:64,a2:48,e2:17});
  b.flail(tl,t+1.23,1.27,.58,1.7);hearts(tl,svg,544,231,t+1.29,3);
});
scene(73,'','mother',({tl,svg,T,cradle,word,off,move,see,sun})=>{
  const [mom,b]=cradle(476,0,305);const q=word(738,222,'来自母亲？',T(73,'来自')-.31,33,ice);
  const through=T(73,'通过母亲');off(q,through-.46);
  const light=sun(484,61,106,through-.63);const answer=word(743,222,'通过母亲',through-.27,35);
  const drops=Array.from({length:4},(_,j)=>{
    const drop=mk('circle',{cx:499,cy:93,r:5,fill:GOLD},svg);
    see(drop,through-.35+j*.27,.32);move(drop,through-.31+j*.27,1.13,{x:24,y:136},'sine.in');off(drop,through+.59+j*.27,.28);return drop;
  });
  b.flail(tl,through+.34,1.27,.52,1.82);
  const t=T(74);off(answer,t-.15);move(mom.outer,t,1.4,{x:-186});
  const [nurse,b2]=cradle(709,t+.53,300,-1);nurse.face(tl,t+1.07,'content');b2.face(tl,t+1.21,'suck');
  const m=word(284,475,'母亲',t+.1,24,ice),n=word(716,475,'奶妈',T(74,'奶妈')-.17,24,ice);
  [b,b2].forEach((v,j)=>{v.flail(tl,t+1.41+j*.33,1.6,.47,1.98);v.face(tl,t+3.37+j*.12,'content')});
  const both=T(75);off([m,n],both+.09);move(light,both,1.32,{scale:1.44,y:49,svgOrigin:'484 61'});
  word(505,334,'同一位',T(75,'同一位')-.61,36);mom.face(tl,both+1.24,'content');
});
scene(76,'第六章','vanitas',({tl,svg,T,act,cradle,see,off,word,sun,move})=>{
  const a=act(669,275,1,{beard:true,mitre:true});a.turn(tl,.42,-1);a.go(1.02,'think','look',.88,{head:16});
  const [mom,b]=cradle(237,.43,269);mom.fade(tl,1.63,.68,.72);b.flail(tl,1.43,1.39,.65,2.1);
  const t=T(76,'死去');mom.fade(tl,t-.74,0,1.03);
  a.go(t-.52,'bow','sad',.85);a.go(T(76,'还活着')-.41,'stand','smile',.93,{head:-12});
  let leaves=[];
  for(let j=0;j<6;j++){
    const x=132+j*72,at=T(77)+j*.43;
    const paper=group(svg);line(paper,'M-24 -34 H24 V31 H-24 Z M-16 -14 H14 M-16 -3 H14 M-16 8 H6',wood,2,'#211e1c');
    gsap.set(paper,{x,y:172+9*j});see(paper,at,.47);
    move(paper,at+.59,1.59,{x:x+57,y:397,rotation:(j%2?-95:130)},'power1.in');
    off(paper,at+1.79,.51);leaves.push(paper);
  }
  a.go(T(77)+.37,'reach','look',.92);a.to(tl,T(77)+1.47,.91,{a1:109,head:-13});a.go(T(77,'留不住')-.47,'bow','sad',.95);
  const now=T(77,'今天');sun(359,136,127,now-.96);word(359,321,'今 天',now-.29,43);
  a.go(now-.65,'kneelUp','smile',1.15);a.go(T(77,'没有丢')-.51,'kneelPray','content',1.1);
});
scene(78,'','easter',({tl,svg,T,act,sun,say,word})=>{
  const a=act(185,269);a.go(.1,'think','worry');say(362,118,'？',228,159,.45,2.41,'think',42);
  const t=T(78,'宁愿');a.go(t-.22,'stand','look',.48);a.walk(tl,t+.31,521,2.24);
  sun(770,160,177,t+.84);a.go(T(78,'找到神')+.22,'reachUp','smile',.95);
  a.to(tl,T(78,'专求')+.23,.67,{head:-32});a.go(T(78,'找不到神')-.49,'kneelPray','content',.89);
});
scene(79,'第八章 · 学语','schoolmistress',({tl,svg,T,act,kid,word,say,off,move,see,sun})=>{
  const m=act(298,294,1,{dress:true,veil:true,face:'smile'}),k=kid(710,151,-1,{face:'look'});
  m.go(.22,'give','smile',.92,{lean:15,head:21});k.go(.41,'reachUp','happy',.64);k.hop(tl,1.03,14,2,.26);
  const t=T(80);m.go(t,'point','look',.7);k.go(t,'stand','look',.6,{head:-24});
  const cards=['甲','乙','丙'].map((v,j)=>{
    const g=group(svg),x=448+j*86;
    mk('rect',{x:x-31,y:104,width:62,height:80,rx:5,stroke:wood,'stroke-width':2,fill:'#25211c'},g);text(g,x,158,v,{s:31});
    see(g,t+.85+j*.48,.43);return g;
  });
  const cross=line(svg,'M412 177 L654 101 M414 99 L654 181',rose,3);see(cross,t+2.83,.44);off([...cards,cross],t+3.65);
  const self=T(80,'是他自己');m.go(self-.34,'squat','smile',.77,{lean:13});k.go(self-.26,'think','look',.64,{head:-16});
  const hear=T(80,'听');m.talk(tl,hear-.76,.81,'talkh','smile');say(461,159,'妈妈',369,224,hear-.88,hear+.68);
  k.go(hear-.4,'stand','wow',.4,{a1:43,e1:126,head:-18,lean:12});
  k.nod(tl,T(80,'记')-.23,1,12,.26);
  const echo=T(80,'学着说');say(649,166,'妈妈',685,255,echo-.42);k.go(echo-.41,'reachUp','happy',.44);k.talk(tl,echo-.14,.9,'talkh','grin');
});
scene(81,'第八章','games',({tl,svg,T,act,kid,word,sun,say,see,off,move})=>{
  const k=kid(241,171,1);k.go(.26,'wave','happy',.73);k.waveHand(tl,.67,1.42,.67,1.37);k.talk(tl,.56,1.37,'talkh','smile');
  const q=say(418,149,'我开始学语了',269,251,.53,2.41);sun(235,108,116,T(81,'礼物')-1.68);
  k.go(T(81,'神给的')-.66,'open','happy',.82);k.hop(tl,T(81,'礼物')-.41,21,1);
  const crowd=T(81,'人群');
  [589,765,879].forEach((x,j)=>{
    const p=act(x,[273,216,252][j],-1,{dress:j===0,c:j===2?wood:ice});p.show(tl,crowd-1.84+j*.28);
    p.go(crowd-.86+j*.24,j===2?'wave':'point','smile',.88,{head:11});
    p.talk(tl,crowd-.27+j*.36,1.43,'talk','smile');
  });
  k.go(crowd-2.46,'stand','look',.49);k.walk(tl,crowd-1.91,462,1.97);k.go(crowd+.25,'reachUp','happy',.67);
  const sea=FIG18H.seaG(svg,80,926,424);see(sea.g,T(81,'人生')-.44,.49);FIG18H.bob(tl,sea.ws,T(81,'人生')-.32,T(81,'风浪')+1,13);
});
scene(82,'','grace',({tl,svg,T,act,kid,word,say,move})=>{
  const m=act(288,283,1,{dress:true,veil:true,face:'content'});m.go(.28,'squat','smile',.91,{head:14});
  const k=kid(630,153,-1);k.go(.45,'reachUp','happy',.69);k.hop(tl,.98,18,2);
  const mom=T(82,'妈妈');say(505,138,'妈妈',608,244,mom-.67,mom+.54);
  k.talk(tl,mom-.18,.69,'talkh','grin');hearts(tl,svg,393,240,mom-.12,2);
  const lie=T(82,'说谎');k.to(tl,mom+.6,1.29,{sc:1.35});k.go(mom+.73,'relax','worry',.88);m.go(mom+.62,'stand','look',1.21,{head:12});
  k.turn(tl,lie-.99,1);k.go(lie-.56,'shrug','worry',.41);k.sweat(tl,lie-.55);k.talk(tl,lie-.37,.8,'talkf','worry');
  say(808,113,'不是我',673,202,lie-.68);
});
// 风、船、身体与水线共用一个相位。平静前先减浪，再收船的余摆。
scene(83,'马可福音 4:39','ninth',({tl,svg,T,act,word,see,sun,off,move,end})=>{
  const cease=T(85,'风就止住'),danger=T(84,'就要沉了');
  const boat=group(svg),rig=group(boat);
  line(rig,'M504 353 L504 89 M430 131 H602',wood,4.6);
  const sail=line(rig,'M511 101 Q612 159 522 218 Z',PAPER,2.5,'rgba(239,222,179,.18)');
  line(rig,'M504 109 L265 326 M504 109 L740 325',wood,1.7);
  const men=[act(403,152,1,{y:344,beard:true},boat),act(596,161,-1,{y:344,hair:true},boat)];
  line(boat,'M258 320 Q500 371 745 320 L665 400 H359 Q283 383 258 320Z',wood,4,'#242121');
  line(boat,'M303 353 Q500 392 704 353 M331 380 Q504 410 682 380',wood,1.9);
  const waves=[0,1,2].map((j)=>line(svg,'M50 420 H950',j?WATER:ice,3-j*.42,'rgba(22,37,54,.46)'));
  const storm={s:0};
  function draw(){
    let t=storm.s;
    const clamp=n=>Math.min(1,Math.max(0,n));
    const force=(.52+.48*clamp((t-3)/3.6))*(1-clamp((t-cease+.32)/1.82));
    const pitch=force*Math.sin(t*3.16)*9.6;
    const rise=force*Math.cos(t*3.16)*24;
    const sink=clamp((t-danger+1)/1.7)*force*43;
    boat.setAttribute('transform','translate(0 '+(rise+sink-22)+') rotate('+pitch+' 500 354)');
    for(let j=0;j<3;j++){
      let d='';
      for(let n=0;n<=64;n++){
        const x=36+14.5*n;
        const y=372+j*26+(force*32+1.72)*Math.sin(x*.0209+t*3.16+j*.46)+(force*14)*Math.sin(t*4.1-x*.033+j*.22);
        d+=(n?' L':'M')+x.toFixed(1)+' '+y.toFixed(1);
      }
      waves[j].setAttribute('d',d);
      waves[j].setAttribute('fill','none');
    }
  }
  tl.to(storm,{s:end,duration:end,ease:'none',onUpdate:draw},0);draw();
  for(let j=0;j<14;j++){
    const x=110+((j*139)%780),y=84+((j*119)%252);
    const gust=line(svg,'M'+x+' '+y+' l-41 16',ice,1.6);
    gsap.set(gust,{opacity:0});
    tl.fromTo(gust,{x:48,opacity:.18},{x:-95,y:45,opacity:.01,duration:.58+j*.015,repeat:Math.floor((cease-.72)/(.58+j*.015))-1,ease:'none',immediateRender:false},j*.04);
    off(gust,cease-.45,.71);
  }
  men.forEach((p,j)=>{
    p.go(.11+j*.13,'squat','worry',.67,{a1:92,e1:6,lean:10});
    p.to(tl,1.29+j*.21,.81,{lean:19,head:-21,a1:115});p.go(2.57+j*.24,'reach','wow',.91);
    p.go(T(84)+.22+j*.16,'squat','worry',.71);p.shakeBody(tl,danger-.33,1.42,.49,2.31);
    p.go(danger-.44+j*.3,'reachUp','wow',.7);p.talk(tl,danger+.05+j*.24,.95,'talkf','worry');
    p.go(T(84,'醒了')+j*.29,'kneel','look',.76,{head:-29});
    p.go(cease+.23+j*.23,'stand','wow',1.01,{head:-15});p.go(cease+1.69+j*.27,'pray','content',.93);
  });
  const bright=sun(504,87,151,T(84,'醒了')-.39,.73);
  const words=[word(252,140,'住了吧！',T(84,'住了吧')-.22,43,GOLD,700),word(772,140,'静了吧！',T(85)-.19,43,GOLD,700)];
  off(words,cease+1.68,.89);move(bright,cease,2.82,{scale:1.32,svgOrigin:'504 87'});
},false);
})();
