// 原片的关节动画保持在浏览器端，按原声的字头而不是固定速度取样。
const reel = [];
const clean = x => x.replace(/[^一-鿿0-9]/g,'');
function when(i,word='',nth=0){
  const q=align[i];
  if(!word) return q.start;
  const str=clean(word);
  let pos=-1;
  for(let k=0;k<=nth;k++) pos=q.line.indexOf(str,pos+1);
  if(pos<0) { console.warn('未找到词',i,word);return q.start; }
  return q.times[pos] ?? q.start;
}
window.chapter29=(a,title,bg,run)=>{
  const [i,word,n] = Array.isArray(a)?a:[a];
  reel.push({i,title,bg,run,start:i<0?0:i===205?total-6.2:when(i,word,n)});
};
function plan(){
  reel.sort((a,b)=>a.start-b.start);
  return reel.map((r,k)=>{
    r.end=(reel[k+1]?.start??total)-r.start;
    return {i:r.i,bg:r.bg,cap:SHOT_CAPS[r.bg]||'',focus:FOCUS[r.bg]?.[2]??.5,title:r.title,start:r.start,end:r.end};
  });
}
let current;
function openScene(k){
  const {start,end,run}=reel[k];
  if(current)current.tl.kill();
  const root=document.querySelector('#scene');root.replaceChildren();
  const {svg}=FIG.base(root,500),tl=gsap.timeline({paused:true});
  svg.setAttribute('xmlns','http://www.w3.org/2000/svg');
  svg.setAttribute('viewBox','-125 -62.5 1250 625');
  svg.setAttribute('width',String(width));svg.setAttribute('height',String(width/2));
  const T=(...a)=>Math.max(0,when(...a)-start);
  run({svg,tl,T,end});
  tl.to({p:0},{p:1,duration:end},0);
  gsap.ticker.sleep();
  for(const el of svg.querySelectorAll('filter'))el.remove();
  for(const el of svg.querySelectorAll('[filter]'))el.removeAttribute('filter');
  for(const el of svg.querySelectorAll('text'))el.setAttribute('font-family','Noto Serif CJK SC');
  // librsvg 使用绝对长度。与原来的 pathLength = 1 描线一一对应。
  const trace=[...svg.querySelectorAll('[pathLength]')].map(e=>[e,Math.max(.01,e.getTotalLength())]);
  const attr=e=>Array.from(e.attributes,a=>' '+a.name+'="'+a.value.replaceAll('&','&amp;').replaceAll('"','&quot;')+'"').join('');
  function pack(e) {
    const tag=e.localName;
    const children=Array.from(e.children,pack);
    const leaf=!children.length;
    return ()=>{
      const op=e.style.opacity||e.getAttribute('opacity');
      if(op!==null&&op!==''&&+op<.002)return '';
      if(leaf)return e.outerHTML;
      return '<'+tag+attr(e)+'>'+children.map(fn=>fn()).join('')+'</'+tag+'>';
    };
  }
  current={tl,svg,trace,read:pack(svg)};
}
function frames(ts){
  const {tl,read,trace}=current;
  return ts.map(t=>{
    tl.time(Math.max(.0001,t),false);
    for(const [e,l] of trace){
      if(e.style.strokeDashoffset){
        const offset=parseFloat(e.style.strokeDashoffset);
        e.setAttribute('stroke-dasharray',String(l));
        e.setAttribute('stroke-dashoffset',String(offset*l));
      }
    }
    return read().replace(/stroke-dashoffset: [^;]+;/g,'');
  });
}
