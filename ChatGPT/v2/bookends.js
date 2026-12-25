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
    reveal(g,tl,'第 二 十 九 讲',113,.26,23,'#e2c793',400,'.22em');
    reveal(g,tl,'卷一总结',207,.83,46,PAPER,500,'.15em');
    reveal(g,tl,'你造我们是为了你',323,1.53,69,GOLD,700,'',.095);
    reveal(g,tl,'LIBER  I',396,2.66,24,'#d2c8b3',400,'.47em');
    tl.fromTo(g,{scale:.994,svgOrigin:'500 250'},{scale:1.013,duration:7,ease:'sine.inOut'},0);
    tl.to(g,{opacity:0,duration:.69},6.29);
  });
  chapter29(205,'','sunbeams',({tl,svg})=>{
    reveal(svg,tl,'第 二 十 九 讲  ·  完',156,.27,25,GOLD,400,'.27em');
    reveal(svg,tl,'你造我们是为了你。',262,.86,55,PAPER,700,'',.082);
    reveal(svg,tl,'忏 悔 录  ·  逐 句 精 读',402,2.09,21,'#c9bea8',400,'.2em');
  });
})();
