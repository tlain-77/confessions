// 沿用卷一深褐纸面、暖金字和原画。卷三以迦太基港的帆船作书签，片头片尾相照。
(()=>{
  const {mk,text,SHOW,GOLD,PAPER}=AH;
  const {number,title,chapter,latin}=filmInfo;
  function txt(g,tl,str,y,t,size,c,weight=400,tracking='.12em',delay=0){
    if(!delay){
      SHOW(tl,text(g,500,y,str,{s:size,c,wt:weight,ls:tracking}),t,1.08,{y:6});return;
    }
    const chars=Array.from(str),d=Math.min(delay,1.74/chars.length);
    chars.forEach((ch,j)=>{
      const n=text(g,500+(j-(chars.length-1)/2)*size*1.064,y,ch,{s:size,wt:weight,c,ls:'0em'});
      SHOW(tl,n,t+j*d,1.04,{y:10});
    });
  }
  function sail(g,tl,y,delay){
    const ornament=mk('g',{transform:'translate(500 '+y+')'},g);
    const stroke=(d,color,w=1.25)=>mk('path',{d,fill:'none',stroke:color,'stroke-width':w,'stroke-linecap':'round'},ornament);
    const old='#cdb17a';
    stroke('M -133 2 H-27 M27 2 H133',old,.85);
    for(const x of [-134,134])mk('circle',{cx:x,cy:2,r:1.55,fill:old},ornament);
    stroke('M-17 5 Q-5 8 17 4 L10 11 L-9 11 Z M0 3 V-16 L13 1 L0 2 M-3 -10 L-13 2 L-3 2 Z',GOLD,1.55);
    stroke('M-18 14 Q-14 12 -10 14 T-2 14 T6 14 T14 14',old,1);
    tl.fromTo(ornament,{opacity:0},{opacity:.88,duration:1.35,ease:'sine.out'},delay);
  }
  chapter29(-1,'','study',({tl,svg})=>{
    const g=mk('g',{},svg);
    txt(g,tl,'忏 悔 录   ·   逐 句 精 读',80,.21,21,'#e5cda4');
    txt(g,tl,'卷三 · '+chapter,157,.59,40,PAPER,500,'.16em');
    sail(g,tl,203,.81);
    txt(g,tl,title,296,1.35,Math.min(67,Math.floor(900/Array.from(title).length)),GOLD,700,'',.095);
    txt(g,tl,'LIBER III   ·   '+latin,385,2.5,23,'#dfd4be',400,'.35em');
    tl.fromTo(g,{scale:.994,svgOrigin:'500 245'},{scale:1.014,duration:7,ease:'sine.inOut'},0);
    tl.to(g,{opacity:0,duration:.7},6.27);
  });
  chapter29(205,'','sunbeams',({tl,svg})=>{
    txt(svg,tl,number+'  ·  完',127,.28,25,GOLD,400,'.22em');
    txt(svg,tl,title,237,.8,Math.min(55,Math.floor(910/Array.from(title).length)),PAPER,700,'',.085);
    sail(svg,tl,303,1.45);
    txt(svg,tl,'忏 悔 录   ·   逐 句 精 读',391,2.01,20,'#d6c9b0');
  });
  reel[0].end=when(0);reel[1].end=6.2;
})();
