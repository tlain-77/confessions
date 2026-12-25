// 沿用原片 bg.js 的光束、微尘、散焦和颗粒算法。缓慢移动的空气层单独采样。
const backdrop29=document.getElementById('bg'), motes29=document.getElementById('fg');
const air29=backdrop29.getContext('2d');
air29.scale(.25,.25);motes29.getContext('2d').scale(.25,.25);
function airFrames(keys) {
  return keys.map(([t,light,rays,fx,dust,bloom])=>{
    Object.assign(BG,{light,rays,fx,dust,bloom});
    drawBg(t);
    air29.save();air29.resetTransform();air29.globalCompositeOperation='lighter';
    air29.drawImage(motes29,0,0);air29.restore();
    return backdrop29.toDataURL('image/png').split(',')[1];
  });
}
