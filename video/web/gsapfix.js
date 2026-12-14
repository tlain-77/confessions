// GSAP 会把单位是 px 的 CSS 值取整（autoRound）。描线用 pathLength=1（整条线长算 1），
// 一取整，stroke-dashoffset 就只剩 1 和 0 两个值：线会在补间走到一半时整条冒出来，不是一笔一笔画出来。
// 这里让所有碰到 strokeDashoffset 的补间都不取整。每个页面在 gsap 之后马上载入。
(() => {
  const fix = v => { if (v && typeof v === 'object' && 'strokeDashoffset' in v && !('autoRound' in v)) v.autoRound = false; };
  const wrap = (o, name, idx) => { const f = o[name]; o[name] = function (...a) { idx.forEach(i => fix(a[i])); return f.apply(this, a); }; };
  [gsap, gsap.core.Timeline.prototype].forEach(o => { wrap(o, 'to', [1]); wrap(o, 'from', [1]); wrap(o, 'fromTo', [1, 2]); wrap(o, 'set', [1]); });
})();
