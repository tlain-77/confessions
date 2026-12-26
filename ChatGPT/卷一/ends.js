(()=>{
  const {mk,text,SHOW,GOLD,PAPER}=AH;
  const {number,title,chapter,latin}=filmInfo;
  const reveal=(g,tl,str,y,t,size,c,weight,tracking,stagger=0)=>{
    if(!stagger){SHOW(tl,text(g,500,y,str,{s:size,c,wt:weight,ls:tracking}),t,1.14,{y:7});return;}
    Array.from(str).forEach((ch,j)=>{
      const v=text(g,500+(j-(str.length-1)*.5)*size*1.075,y,ch,{s:size,wt:weight,c,ls:'0em'});
      SHOW(tl,v,t+j*stagger,1.12,{y:12});
    });
  };
  chapter29(-1,'','study',({tl,svg})=>{
    const g=mk('g',{},svg);
    reveal(g,tl,number,113,.26,23,'#e2c793',400,'.22em');
    reveal(g,tl,'卷一 · '+chapter,207,.83,46,PAPER,500,'.15em');
    reveal(g,tl,title,323,1.53,Math.min(69,Math.floor(940/title.length)),GOLD,700,'',.095);
    reveal(g,tl,'LIBER  I    ·    CAPUT  '+latin,396,2.66,24,'#d2c8b3',400,'.47em');
    tl.fromTo(g,{scale:.994,svgOrigin:'500 250'},{scale:1.013,duration:7,ease:'sine.inOut'},0);
    tl.to(g,{opacity:0,duration:.69},6.29);
  });
  chapter29(205,'','sunbeams',({tl,svg})=>{
    reveal(svg,tl,number+'  ·  完',156,.27,25,GOLD,400,'.27em');
    reveal(svg,tl,title+(title.endsWith('吗')?'？':'。'),262,.86,55,PAPER,700,'',.082);
    reveal(svg,tl,'忏 悔 录  ·  逐 句 精 读',402,2.09,21,'#c9bea8',400,'.2em');
  });
  reel[0].end=when(0);reel[1].end=6.2;
})();
