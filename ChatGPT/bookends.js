(() => {
  const {text,SHOW,GOLD,PAPER,mk}=AH;
  chapter29(-1,'','study',({tl,svg})=>{
    const g=mk('g',{},svg);
    [[118,'第 二 十 九 讲',26,GOLD,400,'.35em'],[210,'卷一总结',49,PAPER,500,'.16em'],[322,'你造我们是为了你',72,GOLD,700,'.045em'],[399,'LIBER  I',26,'#d2c8b3',400,'.48em']].forEach(([y,str,s,c,wt,ls],i)=>SHOW(tl,text(g,500,y,str,{s,c,wt,ls}),.16+i*.45,1.25,{y:12}));
    tl.fromTo(g,{scale:.962,svgOrigin:'500 250'},{scale:1.026,duration:7,ease:'sine.inOut'},0);
  });
  chapter29(205,'','sunbeams',({tl,svg})=>{
    const rays=mk('g',{},svg);
    for(let i=-4;i<=4;i++)mk('path',{d:'M500 -115 L'+(495+i*117)+' 500 h'+(30+18*Math.cos(i*7))+'Z',fill:GOLD,opacity:.042},rays);
    tl.to(rays,{rotation:6,svgOrigin:'500 -115',duration:6,ease:'sine.inOut'},0);
    [[144,'第 二 十 九 讲  ·  完',26,GOLD,400],[260,'你造我们是为了你。',59,PAPER,700],[398,'忏 悔 录  ·  逐 句 精 读',22,'#c9bea8',400]].forEach(([y,s,size,c,wt],i)=>SHOW(tl,text(svg,500,y,s,{s:size,c,wt,ls:'.09em'}),.1+i*.47,1.2));
  });
})();
