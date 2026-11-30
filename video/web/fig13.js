// 第十一讲（卷一第七章上 · 婴儿的纯洁不过是肢体的稚弱）里每一个例子的火柴人动画。
// 火柴人、婴儿和各种画法都用 fig.js（window.FIG）和 anim.js（window.AH）的；挂到 window.ANIMS 上，场景表 self13_lec.js 里用 anim: '名字'。
// 神、耶稣不画成人：只画成光（glow）。比方里的人（师傅、种菜的人、父母、孩子）照常画成人。
(function () {
  const { mk, text, DRAW, SHOW, GOLD, PAPER } = window.AH;
  const { person, baby, POSE, pen, ground, glow, bubble, POP, UNPOP, POPT, hearts, haha, sparkle, label, HEART, rgba, WARM, ROSE,
    base, OPT, desk, chair, rain, flow, GIFT } = window.FIG;
  // 完全水平或完全垂直的直线：fig.js 的光晕滤镜按外框算区域，外框的高（或宽）是 0，整条线就画不出来。
  // 这种线改用按画布坐标算区域的同样的光晕（只在这一讲里改，别的讲已经照原样核对过了）。
  const flatD = d => { if (!/^[ML\d\s,.\-]+$/.test(d)) return false; const n = d.match(/-?\d*\.?\d+/g).map(Number), xs = n.filter((_, i) => !(i % 2)), ys = n.filter((_, i) => i % 2);
    return Math.max(...xs) - Math.min(...xs) < .5 || Math.max(...ys) - Math.min(...ys) < .5; };
  const glowU = svg => { if (!svg._fgu) { const id = 'fgu' + svg._uid, f = mk('filter', { id, filterUnits: 'userSpaceOnUse', x: -300, y: -300, width: 1600, height: 1100 }, svg.querySelector('defs'));
      mk('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: 3.4, result: 'b' }, f); mk('feColorMatrix', { in: 'b', type: 'matrix', values: '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .62 0', result: 'g' }, f);
      const m = mk('feMerge', {}, f); mk('feMergeNode', { in: 'g' }, m); mk('feMergeNode', { in: 'SourceGraphic' }, m); svg._fgu = id; } return svg._fgu; };
  const stroke = (par, d, o = {}) => { const e = window.FIG.stroke(par, d, o); if (o.glow !== false && flatD(d)) e.setAttribute('filter', `url(#${glowU(par.ownerSVGElement || par)})`); return e; };
  const A = window.ANIMS;
  const hide = (...els) => gsap.set(els, { opacity: 0 });
  const fadeIn = (tl, e, t, d = .7, o = 1) => tl.to(e, { opacity: o, duration: d }, t);
  const fadeOut = (tl, e, t, d = .6) => tl.to(e, { opacity: 0, duration: d }, t);
  const lab = (par, x, y, t, o = {}) => { const e = label(par, x, y, t, { s: o.s || 24, c: o.c || '#b5aa96' }); gsap.set(e, { opacity: 0 }); return e; };
  const X = (par, x, y, s = 40) => { const e = label(par, x, y, '✗', { s, c: '#e0a08c', font: 'Noto Serif SC', wt: 700 }); gsap.set(e, { opacity: 0 }); return e; };
  const OK = (par, x, y, s = 40) => { const e = label(par, x, y, '✓', { s, c: '#9fd39a', font: 'Noto Serif SC', wt: 700 }); gsap.set(e, { opacity: 0 }); return e; };
  const QM = (par, x, y, s = 60, c = '#c9d6ea') => { const e = label(par, x, y, '？', { s, c, font: 'Noto Serif SC', wt: 700 }); gsap.set(e, { opacity: 0 }); return e; };
  const n1 = v => Math.round(v * 10) / 10;
  // 小王冠（中心 x、底边 y）
  const crown = (par, x, y, s = 1, o = {}) => { const g = mk('g', { opacity: o.op ?? 0 }, par);
    mk('path', { d: `M${x - 22 * s},${y} L${x - 26 * s},${y - 26 * s} L${x - 11 * s},${y - 13 * s} L${x},${y - 32 * s} L${x + 11 * s},${y - 13 * s} L${x + 26 * s},${y - 26 * s} L${x + 22 * s},${y} Z`,
      fill: rgba(GOLD, .3), stroke: GOLD, 'stroke-width': 2.4 * Math.max(.7, s), 'stroke-linejoin': 'round' }, g);
    [-26, 0, 26].forEach((dx, i) => mk('circle', { cx: x + dx * s, cy: y - (i === 1 ? 32 : 26) * s, r: 3.2 * s, fill: '#fff1c8' }, g)); g._o = `${x} ${y}`; return g; };
  // 心形（描边，可以填色）
  const heartG = (par, x, y, s, o = {}) => { const g = mk('g', { opacity: o.op ?? 0 }, par);
    mk('path', { d: HEART(x, y, s), fill: o.fill || 'rgba(235,150,130,.22)', stroke: o.c || '#eba27c', 'stroke-width': o.w || 2.4, 'stroke-linejoin': 'round' }, g); g._o = `${x} ${y}`; return g; };
  // 一株小苗（菜苗：两片圆叶）/ 一株杂草（尖叶、带刺）：底部 (x, y)，h 高
  const sprout = (par, x, y, h = 40, o = {}) => { const g = mk('g', { opacity: o.op ?? 1 }, par), c = o.c || '#9fd39a';
    mk('path', { d: `M${x},${y} L${x},${y - h}`, stroke: c, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, g);
    mk('path', { d: `M${x},${y - h * .7} Q${x - h * .55},${y - h * 1.05} ${x - h * .62},${y - h * .62} Q${x - h * .3},${y - h * .5} ${x},${y - h * .7} Z M${x},${y - h * .82} Q${x + h * .55},${y - h * 1.2} ${x + h * .66},${y - h * .76} Q${x + h * .3},${y - h * .6} ${x},${y - h * .82} Z`,
      fill: rgba(c, .35), stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g); g._o = `${x} ${y}`; return g; };
  const weed = (par, x, y, h = 46, o = {}) => { const g = mk('g', { opacity: o.op ?? 1 }, par), c = o.c || '#b8a86a';
    mk('path', { d: `M${x},${y} Q${x - 4},${y - h * .5} ${x + 2},${y - h} M${x},${y - h * .25} L${x - h * .42},${y - h * .62} M${x + 1},${y - h * .45} L${x + h * .44},${y - h * .82} M${x - 1},${y - h * .1} L${x + h * .34},${y - h * .4} M${x},${y - h * .62} L${x - h * .3},${y - h * .98}`,
      stroke: c, 'stroke-width': 2.4, 'stroke-linecap': 'round', fill: 'none' }, g); g._o = `${x} ${y}`; return g; };
  // 一颗种子（小椭圆）
  const seedE = (par, x, y, o = {}) => mk('ellipse', { cx: x, cy: y, rx: o.rx || 5, ry: o.ry || 3.4, fill: o.fill || 'rgba(196,170,110,.85)', stroke: o.c || '#e0c98e', 'stroke-width': 1.2, transform: `rotate(${o.r || 0} ${x} ${y})`, opacity: o.op ?? 1 }, par);
  // 小提琴（正面），中心 (0,0)，高约 2.6*s*60；返回 { g, body, strings, neck }
  const violin = (par, s = 1, o = {}) => {
    const g = mk('g', {}, par), c = o.c || '#e7c08a', u = 60 * s;
    const bodyD = `M0,${-u * .95} C${u * .42},${-u * .98} ${u * .5},${-u * .62} ${u * .4},${-u * .38} C${u * .3},${-u * .2} ${u * .3},${-u * .02} ${u * .42},${u * .12} C${u * .62},${u * .34} ${u * .6},${u * .95} 0,${u * 1}` +
      ` C${-u * .6},${u * .95} ${-u * .62},${u * .34} ${-u * .42},${u * .12} C${-u * .3},${-u * .02} ${-u * .3},${-u * .2} ${-u * .4},${-u * .38} C${-u * .5},${-u * .62} ${-u * .42},${-u * .98} 0,${-u * .95} Z`;
    const body = mk('path', { d: bodyD, fill: o.fill || 'rgba(196,128,62,.42)', stroke: c, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
    mk('path', { d: `M${-u * .16},${-u * .12} q${-u * .06},${u * .14} 0,${u * .3} M${u * .16},${-u * .12} q${u * .06},${u * .14} 0,${u * .3}`, stroke: c, 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' }, g);   // f 孔
    const neck = mk('path', { d: `M${-u * .07},${-u * .95} L${-u * .06},${-u * 1.75} Q0,${-u * 1.95} ${u * .06},${-u * 1.75} L${u * .07},${-u * .95}`, fill: 'rgba(40,30,24,.8)', stroke: c, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
    mk('path', { d: `M${-u * .14},${u * .56} L${u * .14},${u * .56}`, stroke: c, 'stroke-width': 2.4, 'stroke-linecap': 'round' }, g);   // 琴码
    const strings = mk('path', { d: [-.045, -.015, .015, .045].map(k => `M${u * k},${-u * 1.72} L${u * k * 1.6},${u * .8}`).join(' '), stroke: o.sc || '#f6efe0', 'stroke-width': 1.1, opacity: .9 }, g);
    return { g, body, strings, neck, bodyD, u };
  };
  // 一张桌子（正面画法：桌面一条线 + 两条腿）
  const table = (par, x0, x1, top, gy, o = {}) => stroke(par, `M${x0},${top} L${x1},${top} M${x0 + 16},${top} L${x0 + 22},${gy} M${x1 - 16},${top} L${x1 - 22},${gy}`, { c: o.c || '#bfae92', w: o.w || 3.2, op: o.op ?? .9 });
  // 盘子 + 冒热气的菜
  const dish = (par, x, y, o = {}) => { const g = mk('g', { opacity: o.op ?? 0 }, par);
    mk('ellipse', { cx: x, cy: y, rx: 40, ry: 9, fill: 'rgba(246,239,224,.16)', stroke: '#f1e8d6', 'stroke-width': 2.2 }, g);
    mk('path', { d: `M${x - 26},${y - 2} Q${x},${y - 30} ${x + 26},${y - 2} Z`, fill: 'rgba(214,150,90,.5)', stroke: '#e8b48a', 'stroke-width': 2 }, g);
    mk('path', { d: `M${x - 10},${y - 34} q-6,-10 0,-20 q6,-10 0,-20 M${x + 10},${y - 32} q-6,-10 0,-20`, stroke: 'rgba(241,232,214,.55)', 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' }, g); g._o = `${x} ${y}`; return g; };
  // 积木玩具小车（中心 x，底 y）
  const toycar = (par, x, y, s = 1, c = '#e8b4a0') => { const g = mk('g', {}, par);
    mk('path', { d: `M${x - 30 * s},${y - 10 * s} L${x - 30 * s},${y - 26 * s} L${x - 14 * s},${y - 26 * s} L${x - 6 * s},${y - 40 * s} L${x + 16 * s},${y - 40 * s} L${x + 24 * s},${y - 26 * s} L${x + 30 * s},${y - 26 * s} L${x + 30 * s},${y - 10 * s} Z`, fill: rgba(c, .3), stroke: c, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
    [-17, 17].forEach(dx => mk('circle', { cx: x + dx * s, cy: y - 8 * s, r: 7.5 * s, fill: 'rgba(20,18,20,.9)', stroke: c, 'stroke-width': 2.2 }, g)); g._o = `${x} ${y}`; return g; };
  // 一本打开的圣经（中心 x、y），发光
  const bibleG = (par, x, y, s = 1, o = {}) => { const g = mk('g', { opacity: o.op ?? 0 }, par);
    glow(g, x, y - 6, 90 * s, { a: .5, op: 1 });
    mk('path', { d: `M${x},${y - 30 * s} Q${x - 30 * s},${y - 42 * s} ${x - 62 * s},${y - 34 * s} L${x - 62 * s},${y + 26 * s} Q${x - 30 * s},${y + 18 * s} ${x},${y + 30 * s} Q${x + 30 * s},${y + 18 * s} ${x + 62 * s},${y + 26 * s} L${x + 62 * s},${y - 34 * s} Q${x + 30 * s},${y - 42 * s} ${x},${y - 30 * s} Z M${x},${y - 30 * s} L${x},${y + 30 * s}`,
      fill: 'rgba(246,239,224,.14)', stroke: '#f6e7c4', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
    [-1, 1].forEach(k => [0, 1, 2].forEach(i => mk('path', { d: `M${x + k * 12 * s},${y + (-16 + i * 12) * s} L${x + k * 48 * s},${y + (-20 + i * 12) * s}`, stroke: 'rgba(246,231,196,.5)', 'stroke-width': 1.4 }, g)));
    g._o = `${x} ${y}`; return g; };
  // 心里的箭头：从 (x, y) 出发，朝 ang 度（0 朝右、-90 朝上）；bend 让箭头往回弯（1 就弯成一个钩，指回自己）
  const arrowD = (x, y, L, ang, bend = 0) => {
    const a = ang * Math.PI / 180, ex = x + L * Math.cos(a), ey = y + L * Math.sin(a);
    if (!bend) return { d: `M${x},${y} L${n1(ex)},${n1(ey)}`, tip: [ex, ey, a] };
    const b2 = a + Math.PI * (.55 + .5 * bend), c1x = x + L * 1.1 * Math.cos(a), c1y = y + L * 1.1 * Math.sin(a), tx = x + L * .45 * Math.cos(b2) * bend + L * .2 * Math.cos(a) * (1 - bend), ty = y + L * .45 * Math.sin(b2) * bend + L * .2 * Math.sin(a) * (1 - bend);
    const ta = Math.atan2(ty - c1y, tx - c1x);
    return { d: `M${x},${y} Q${n1(c1x)},${n1(c1y)} ${n1(tx)},${n1(ty)}`, tip: [tx, ty, ta] };
  };
  const tipD = ([x, y, a], s = 12) => `M${n1(x - s * Math.cos(a - .5))},${n1(y - s * Math.sin(a - .5))} L${n1(x)},${n1(y)} L${n1(x - s * Math.cos(a + .5))},${n1(y - s * Math.sin(a + .5))}`;

  // ── 抱着一个刚出生的孩子：父亲抱着襁褓里的婴儿轻轻摇（心飘起来）→ “那么小”（婴儿旁边一只大人的手对比）→ “那么软”（婴儿的小手握住大人的一根手指）
  // → 右边浮出一个“罪”字，和婴儿之间一条虚线，线断开：放不到一起
  A.newborn = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tSmall = OPT(AT, s, 'small', t0 + 2), tSoft = OPT(AT, s, 'soft', tSmall + 1.2), tSin = OPT(AT, s, 'sin', tSoft + 2.4);
    ground(svg, 120, 760, GY, { a: .36 });
    const dad = person(svg, { x: 360, y: GY, h: 280, op: 0, hair: true }); dad.pose(tl, 0, 'cradle', .01); dad.face(tl, 0, 'smile', .01);
    const b = baby(dad.root, { r: 15, face: 'sleep' }); dad.hold(b, 'e1', 0, -13, 0, 1);
    const lSmall = lab(svg, 360, GY + 34, '这么小', { s: 26, c: WARM }), lSoft = lab(svg, 360, GY + 34, '这么软', { s: 26, c: '#f3c9b8' });
    const sin = mk('g', { opacity: 0 }, svg); label(sin, 760, 230, '罪', { s: 96, c: '#9a8f86', font: 'Noto Serif SC', wt: 700 });
    const gap = pen(svg, 'M470,200 L560,200 M600,200 L690,200', { c: '#8f8270', w: 2, go: .1 }); gsap.set(gap._p, { strokeDasharray: '6 10' }); hide(gap);
    const brk = X(svg, 580, 214, 40), lNo = lab(svg, 600, GY + 34, '很难放在一起', { s: 24, c: '#c9d6ea' });
    dad.show(tl, t0 - .2, .8); dad.breathe(tl, t0, tSin + 6);
    tl.to(dad.st, { rot: 3, duration: 1.1, yoyo: true, repeat: Math.max(1, 2 * Math.round((tSin + 5 - t0) / 2.2) - 1), ease: 'sine.inOut', onUpdate: dad.draw }, t0 + .2);
    hearts(tl, svg, 330, 200, t0 + .6, 3, { s: 11 });
    SHOW(tl, lSmall, tSmall); b.face(tl, tSmall + .3, 'content');
    fadeOut(tl, lSmall, tSoft - .2, .3); SHOW(tl, lSoft, tSoft); b.to(tl, tSoft + .2, .5, { a1: -90 }); hearts(tl, svg, 350, 210, tSoft + .4, 2, { s: 10, c: '#f3c9b8' });
    tl.to(sin, { opacity: 1, duration: 1 }, tSin); tl.to(gap, { opacity: 1, duration: .6 }, tSin + .5);
    POPT(tl, brk, tSin + 1.1); fadeOut(tl, lSoft, tSin + .9, .3); SHOW(tl, lNo, tSin + 1.1);
  };

  // ── 一声叹息，不是指着别人骂：左边一个人指着另一个人（“都是你们！”）——划掉 → 他慢慢把手收回来，按在自己胸口：胸口里一团暗
  // → 低下头，叹出一口气：“罪真可恨！”（心里发出来的，一圈暗暗的光散开）
  A.sigh2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tSelf = OPT(AT, s, 'self', t0 + 2.4), tHeart = OPT(AT, s, 'heart', tSelf + 2.2);
    ground(svg, 120, 880, GY, { a: .36 });
    const me = person(svg, { x: 400, y: GY, h: 250, op: 0 }); me.face(tl, 0, 'talkf', .01);
    const other = person(svg, { x: 680, y: GY, h: 240, f: -1, op: 0 }); other.face(tl, 0, 'worry', .01);
    const shout = bubble(svg, 520, 120, 210, 70, 470, 190, { t: '都是你们！', s: 30, c: '#e0a08c', tc: '#f0b4a0' });
    const xx = X(svg, 640, 110, 46), lNot = lab(svg, 520, GY + 34, '不是指着人骂', { s: 24, c: '#e0b4a4' });
    const dark = mk('g', { opacity: 0 }, svg); const dk = glow(dark, 0, 0, 34, { a: .9, c0: '#3a2c2c', c1: '#2a2024', op: 1 });
    const sighG = bubble(svg, 290, 120, 300, 72, 380, 196, { t: '人们的罪恶真可恨！', s: 28, c: '#d8c7a5', tc: '#f1e8d6' });
    const lSelf = lab(svg, 400, GY + 34, '看清了自己的罪', { s: 24, c: WARM }), lHeart = lab(svg, 400, GY + 34, '从心里发出来的', { s: 26, c: GOLD });
    const ring = mk('circle', { cx: 0, cy: 0, r: 30, fill: 'none', stroke: '#cdbfa3', 'stroke-width': 1.6, opacity: 0 }, svg);
    me.show(tl, t0 - .3, .7); other.show(tl, t0 - .2, .7); me.breathe(tl, t0, tHeart + 6); other.breathe(tl, t0, tHeart + 6);
    me.pose(tl, t0 + .1, 'point', .4, { lean: 6 }); POP(tl, shout, t0 + .4); me.talk(tl, t0 + .4, 1.4, 'talkf', 'frown'); other.to(tl, t0 + .5, .4, { lean: -6 });
    POPT(tl, xx, t0 + 1.4); SHOW(tl, lNot, t0 + 1.3);
    UNPOP(tl, shout, tSelf - .3); fadeOut(tl, [xx, lNot], tSelf - .3, .3); other.fade(tl, tSelf, .25, .8);
    const ch = me.chestAt({ ...me.cur, ...POSE.stand(me) });
    gsap.set([dark, ring], { x: ch[0] + 4, y: ch[1] + 6 });
    me.pose(tl, tSelf, { a1: 30, e1: 128, a2: -6, e2: 20, lean: 4, head: 18 }, 1); me.face(tl, tSelf + .3, 'sad');
    tl.to(dark, { opacity: 1, duration: 1 }, tSelf + .7); SHOW(tl, lSelf, tSelf + .4);
    fadeOut(tl, lSelf, tHeart - .3, .3); POP(tl, sighG, tHeart); me.to(tl, tHeart, 1.2, { lean: 10, head: 24 }); SHOW(tl, lHeart, tHeart + .4);
    tl.fromTo(ring, { opacity: .7, attr: { r: 30 } }, { opacity: 0, attr: { r: 120 }, duration: 1.8, ease: 'sine.out', immediateRender: false }, tHeart + .3);
    gsap.set(ring, { x: ch[0] + 4, y: ch[1] + 6 });
  };

  // ── 税吏：圣殿的柱子；一个人远远地站在角落里，低着头，不敢望天，一下一下捶着胸：“神啊，开恩可怜我这个罪人！”
  // → 上面的光慢慢照到他身上 → “回家去，倒算为义了”：他直起身，往家走
  A.taxman = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 430;
    const t0 = AT(s.at), tNoLook = OPT(AT, s, 'nolook', t0 + 1.6), tBeat = OPT(AT, s, 'beat', tNoLook + 1.6), tJust = OPT(AT, s, 'just', tBeat + 4.6);
    ground(svg, 60, 940, GY, { a: .36 });
    const temple = mk('g', { opacity: 0 }, svg);
    [480, 590, 700, 810].forEach(x => { mk('rect', { x: x - 16, y: 120, width: 32, height: GY - 120, fill: 'rgba(205,191,163,.07)', stroke: '#8f8270', 'stroke-width': 1.6 }, temple);
      mk('path', { d: `M${x - 24},${120} L${x + 24},${120} M${x - 22},${GY} L${x + 22},${GY}`, stroke: '#8f8270', 'stroke-width': 2 }, temple); });
    mk('path', { d: `M440,120 L850,120 L645,62 Z`, fill: 'rgba(205,191,163,.06)', stroke: '#8f8270', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, temple);
    const tx = person(svg, { x: 170, y: GY, h: 230, op: 0, f: 1 }); tx.face(tl, 0, 'sad', .01);
    const lFar = lab(svg, 170, GY + 34, '站在远处', { s: 24, c: '#c9d6ea' }), lNoLook = lab(svg, 170, GY + 34, '连举目望天都不敢', { s: 24, c: '#c9d6ea' });
    const say = bubble(svg, 250, 84, 400, 68, 200, 196, { t: '神啊，开恩可怜我这个罪人！', s: 25, c: '#e8d9b8' });
    const light = glow(svg, 170, 40, 150, { rays: 9, a: .65, ray: .2 }), beam = mk('path', { d: `M120,40 L60,${GY} L280,${GY} L220,40 Z`, fill: 'rgba(255,236,190,.07)', opacity: 0 }, svg);
    const lJust = lab(svg, 645, GY + 34, '这个人回家去，倒算为义了', { s: 26, c: GOLD });
    tl.to(temple, { opacity: 1, duration: 1 }, t0 - .4); tx.show(tl, t0 - .2, .7); tx.breathe(tl, t0, tJust + 6); SHOW(tl, lFar, OPT(AT, s, 'far', t0 + 1.4));
    tx.pose(tl, tNoLook - .2, { ...POSE.stand(tx), a1: 10, e1: 20, a2: -6, e2: 18, lean: 12, head: 26 }, .8); fadeOut(tl, lFar, tNoLook - .2, .3); SHOW(tl, lNoLook, tNoLook);
    // 捶胸
    const nBeat = Math.max(3, Math.round((tJust - tBeat - .6) / .9));
    for (let i = 0; i < nBeat; i++) { const tt = tBeat + i * .9; tx.to(tl, tt, .3, { a1: 34, e1: 118 }, 'power2.out'); tx.to(tl, tt + .3, .45, { a1: 24, e1: 96 }, 'sine.inOut'); }
    POP(tl, say, OPT(AT, s, 'say', tBeat + 1.2) - .1); tx.face(tl, tBeat, 'cry'); fadeOut(tl, lNoLook, tBeat + 1.8, .4);
    tl.to(light, { opacity: 1, duration: 2.4 }, tBeat + 1.6); tl.to(beam, { opacity: 1, duration: 2.4 }, tBeat + 1.8);
    UNPOP(tl, say, tJust - .2); tx.face(tl, tJust, 'content'); tx.pose(tl, tJust, 'stand', .8); SHOW(tl, lJust, tJust + .2);
    tx.walk(tl, tJust + 1.2, 60, 2.2, { stride: 40 }); tx.fade(tl, tJust + 3, 0, .8); tl.to([light, beam], { opacity: .3, duration: 1.2 }, tJust + 2.6);
  };

  // 自己算变换的小组（道具飞、转、缩放用）：st 里是 x、y、r（度）、sc
  const mover = (g, x = 0, y = 0, r = 0, sc = 1) => { const st = { x, y, r, sc };
    const draw = () => g.setAttribute('transform', `translate(${n1(st.x)},${n1(st.y)}) rotate(${n1(st.r)}) scale(${st.sc.toFixed(3)})`); draw();
    return { st, draw, to: (tl, t, d, p, ease = 'power2.inOut') => tl.to(st, { ...p, duration: d, ease, onUpdate: draw }, t), set: (tl, t, p) => tl.set(st, { ...p, onUpdate: draw }, t) }; };
  // 小提琴的琴身：w = 0 是好的，w = 1 是泡变形了（两条路径数字个数一样，好补间）
  const vBody = (u, w) => { const k = (a, b) => n1(a + (b - a) * w);
    return `M${k(0, u * .1)},${k(-u * .95, -u * .9)} C${k(u * .42, u * .5)},${k(-u * .98, -u * .86)} ${k(u * .5, u * .66)},${k(-u * .62, -u * .56)} ${k(u * .4, u * .56)},${k(-u * .38, -u * .3)} ` +
      `C${k(u * .3, u * .44)},${k(-u * .2, -u * .12)} ${k(u * .3, u * .16)},${k(-u * .02, -u * .02)} ${k(u * .42, u * .3)},${k(u * .12, u * .16)} C${k(u * .62, u * .76)},${k(u * .34, u * .46)} ${k(u * .6, u * .44)},${k(u * .95, u * .84)} ${k(0, u * .16)},${k(u, u * .9)} ` +
      `C${k(-u * .6, -u * .42)},${k(u * .95, u * 1.06)} ${k(-u * .62, -u * .82)},${k(u * .34, u * .2)} ${k(-u * .42, -u * .52)},${k(u * .12, u * .02)} C${k(-u * .3, -u * .42)},${k(-u * .02, -u * .04)} ${k(-u * .3, -u * .38)},${k(-u * .2, -u * .22)} ${k(-u * .4, -u * .3)},${k(-u * .38, -u * .4)} ` +
      `C${k(-u * .5, -u * .4)},${k(-u * .62, -u * .64)} ${k(-u * .42, -u * .3)},${k(-u * .98, -u * 1.04)} ${k(0, u * .1)},${k(-u * .95, -u * .9)} Z`; };

  // ── 小提琴：师傅在工作台前一点一点做出一把好琴（琴亮起来）→ 师傅走开；后来有人把它扔到外面的雨里 → 琴身泡变形、琴弦生锈
  // → “琴是师傅做的”✓ “变形、生锈不是师傅做的”✗ → 好东西被弄坏了 → 恨的是那个变形、那个锈（红圈）；怜悯的是那把琴：师傅回来，跪下，手放在琴上，暖光
  A.violin = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 430;
    const t0 = AT(s.at), tRain = OPT(AT, s, 'rain', t0 + 3.6), tWarp = OPT(AT, s, 'warp', tRain + 1.8), tRust = OPT(AT, s, 'rust', tWarp + 1.6),
      tHis = OPT(AT, s, 'his', tRust + 2), tNot = OPT(AT, s, 'nothis', tHis + 1.8), tSpoil = OPT(AT, s, 'spoiled', tNot + 4.4), tHate = OPT(AT, s, 'hate', tSpoil + 4.2), tPity = OPT(AT, s, 'pity', tHate + 2.2);
    ground(svg, 30, 970, GY, { a: .36 });
    const bench = desk(svg, 220, 420, GY - 120, GY); hide(bench);
    const mas = person(svg, { x: 140, y: GY, h: 236, beard: true, hair: true, op: 0 }); mas.face(tl, 0, 'smile', .01);
    const vg = mk('g', { opacity: 0 }, svg), vm = mover(vg, 330, GY - 196), V = violin(vg, .8), u = V.u;
    V.body.setAttribute('d', vBody(u, 0));
    const stand = stroke(svg, `M330,${GY - 148} L330,${GY - 120} M312,${GY - 120} L348,${GY - 120}`, { c: '#bfae92', w: 2.4 }); hide(stand);
    const shine = glow(svg, 330, GY - 210, 110, { a: .55 });
    const lMake = lab(svg, 300, GY + 34, '一个手艺很好的师傅，做了一把很好的小提琴', { s: 22, c: WARM });
    const thr = person(svg, { x: 520, y: GY, h: 226, f: -1, c: '#a9a090', op: 0 }); thr.face(tl, 0, 'frown', .01);
    const specks = mk('g', { opacity: 0 }, vg); [[-2, -60], [3, -30], [-4, 2], [2, 26], [-1, -88], [4, -104]].forEach(([dx, dy], i) => mk('circle', { cx: dx, cy: dy, r: 2.6 + (i % 3) * .8, fill: '#b06a3a', opacity: .9 }, specks));
    const lWarp = lab(svg, 760, GY + 34, '琴身泡变形了', { s: 24, c: '#c9d6ea' }), lRust = lab(svg, 760, GY + 34, '琴弦也生锈了', { s: 24, c: '#e0b4a4' });
    const okV = OK(svg, 860, 250, 44), lHis = lab(svg, 760, 150, '琴：是师傅做的', { s: 24, c: '#9fd39a' });
    const xV = X(svg, 860, 330, 44), lNot = lab(svg, 760, 190, '变形、生锈：不是师傅做的', { s: 24, c: '#e0a08c' });
    const lSpoil = lab(svg, 500, GY + 34, '罪：是神造的好东西被弄坏了', { s: 26, c: GOLD });
    const hateR = mk('ellipse', { cx: 790, cy: GY - 40, rx: 120, ry: 44, fill: 'none', stroke: '#e07a64', 'stroke-width': 2.6, 'stroke-dasharray': '8 8', opacity: 0 }, svg);
    const lHate = lab(svg, 560, 150, '恨的：那个变形、那个锈', { s: 24, c: '#e0a08c' }), lPity = lab(svg, 560, 196, '怜悯的：那把琴', { s: 26, c: GOLD });
    const warm = glow(svg, 760, GY - 50, 170, { a: .6 });
    // 做琴
    tl.to(bench, { opacity: 1, duration: .6 }, t0 - .4); mas.show(tl, t0 - .4, .7); mas.breathe(tl, t0, tRain);
    mas.pose(tl, t0, { ...POSE.stand(mas), a1: 70, e1: 40, a2: 56, e2: 50, lean: 8, head: 10 }, .6); mas.gesture(tl, t0 + .4, 2.4, .35, 2.4);
    tl.to(stand, { opacity: 1, duration: .5 }, t0 + .2); tl.to(vg, { opacity: 1, duration: 1.6 }, t0 + .4); sparkle(tl, svg, 330, GY - 220, t0 + 2, { r: 40 });
    tl.to(shine, { opacity: 1, duration: .8 }, t0 + 1.9); tl.to(shine, { opacity: 0, duration: 1 }, t0 + 3.2); SHOW(tl, lMake, OPT(AT, s, 'make', t0 + .3)); mas.face(tl, t0 + 2.1, 'happy');
    // 后来有人把它扔在雨里
    fadeOut(tl, lMake, tRain - 1.4, .4); mas.walk(tl, tRain - 1.6, 30, 1.2, { stride: 40 }); mas.fade(tl, tRain - .7, 0, .5);
    thr.show(tl, tRain - 1, .5); thr.pose(tl, tRain - .7, 'reach', .4, { a1: 96 });
    thr.pose(tl, tRain - .1, { ...POSE.stand(thr), a1: 150, e1: 10, lean: -6 }, .3);
    vm.to(tl, tRain - .1, 1.1, { x: 760 }, 'power1.out'); tl.to(vm.st, { keyframes: [{ y: GY - 290, duration: .45, ease: 'power1.out' }, { y: GY - 31, duration: .65, ease: 'power2.in' }], onUpdate: vm.draw }, tRain - .1);
    vm.to(tl, tRain - .1, 1.1, { r: 450 }, 'power1.out'); tl.to(stand, { opacity: 0, duration: .4 }, tRain); thr.fade(tl, tRain + .6, 0, .6);
    rain(tl, svg, 600, 980, 30, 380, tRain + .4, tPity + 6 - tRain, { n: 46, seed: 7 });
    // 泡变形、生锈
    tl.to(V.body, { attr: { d: vBody(u, 1.6) }, fill: 'rgba(110,92,80,.42)', duration: 2.2, ease: 'sine.inOut' }, tWarp); tl.to(V.neck, { rotation: 16, svgOrigin: `0 ${-u * .95}`, duration: 2.2 }, tWarp);
    SHOW(tl, lWarp, tWarp + .1); fadeOut(tl, lWarp, tRust - .2, .3); SHOW(tl, lRust, tRust);
    tl.to(V.strings, { stroke: '#b06a3a', opacity: .75, duration: 1.6 }, tRust); tl.to(specks, { opacity: 1, duration: 1.4 }, tRust + .3);
    // 是谁做的
    fadeOut(tl, lRust, tHis - .3, .3); POPT(tl, okV, tHis); SHOW(tl, lHis, tHis + .1);
    POPT(tl, xV, tNot); SHOW(tl, lNot, tNot + .1);
    fadeOut(tl, [okV, xV, lHis, lNot], tSpoil - .4, .4); SHOW(tl, lSpoil, tSpoil);
    // 恨的、怜悯的
    fadeOut(tl, lSpoil, tHate - .3, .3); tl.fromTo(hateR, { opacity: 0 }, { opacity: 1, duration: .6, immediateRender: false }, tHate); SHOW(tl, lHate, tHate + .1);
    tl.to(hateR, { opacity: .35, duration: .8 }, tPity); mas.set(tl, tPity - 1.4, { x: 520, f: 1 }); mas.face(tl, tPity - 1.4, 'sad', .01); mas.pose(tl, tPity - 1.4, 'stand', .01);
    mas.fade(tl, tPity - 1.3, 1, .5); mas.walk(tl, tPity - 1.2, 640, 1, { stride: 40 }); mas.pose(tl, tPity - .1, 'kneel1', .7, { a1: 70, e1: 20, a2: 40, e2: 30, lean: 14, head: 22 });
    tl.to(warm, { opacity: 1, duration: 1.6 }, tPity); SHOW(tl, lPity, tPity + .2); mas.face(tl, tPity + .6, 'smile'); mas.breathe(tl, tPity, tPity + 8);
  };

  // ── 亚当是全人类的根：最上面一个人（亚当）→ 下面一代一代的人，线连下来 → 他犯罪以后，他胸口暗下去 →
  // 暗沿着线流到每一个后代身上：“罪责”归给了所有的后代 →“死亡和败坏的本性”，借着生育传下去（第三代也暗了）
  A.familytree = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 480);
    const t0 = AT(s.at), tSin = OPT(AT, s, 'sin', t0 + 2.4), tGuilt = OPT(AT, s, 'guilt', tSin + 1.4), tNature = OPT(AT, s, 'nature', tGuilt + 3.6), tBirth = OPT(AT, s, 'birth', tNature + 2);
    const ad = person(svg, { x: 500, y: 150, h: 118, op: 0 }); ad.face(tl, 0, 'smile', .01);
    const G1 = [230, 500, 770].map((x, i) => person(svg, { x, y: 300, h: 92, op: 0, dress: i === 1 ? true : false, f: x < 500 ? 1 : -1 }));
    const G2 = [90, 230, 370, 500, 630, 770, 910].map((x, i) => person(svg, { x, y: 450, h: 74, op: 0, kind: i % 3 === 1 ? 'child' : 'adult', hair: i % 2 === 0 }));
    const lines1 = G1.map(p => pen(svg, `M500,156 C500,${190} ${p.st.x},${170} ${p.st.x},${300 - 96}`, { c: '#8f8270', w: 1.8, go: .1 }));
    const par2 = [0, 0, 1, 1, 1, 2, 2];
    const lines2 = G2.map((p, i) => pen(svg, `M${G1[par2[i]].st.x},306 C${G1[par2[i]].st.x},${340} ${p.st.x},${320} ${p.st.x},${450 - 78}`, { c: '#8f8270', w: 1.6, go: .1 }));
    const all = [ad, ...G1, ...G2];
    const darks = all.map(p => { const c = p.chestAt(); return heartG(svg, c[0], c[1] + 2, Math.max(5, p.H * .07), { fill: 'rgba(120,40,36,.85)', c: '#e07a64', w: 1.8 }); });
    const lRoot = lab(svg, 690, 112, '亚当：全人类的根', { s: 24, c: WARM }), lSin = lab(svg, 690, 112, '他犯罪以后……', { s: 24, c: '#e0b4a4' });
    const lGuilt = lab(svg, 870, 250, '罪责', { s: 26, c: '#e0a08c' }), lNat = lab(svg, 120, 250, '死亡 · 败坏的本性', { s: 22, c: '#e0a08c' }), lBirth = lab(svg, 500, 476, '借着普通的生育，传给所有的后代', { s: 22, c: '#c9d6ea' });
    ad.show(tl, t0 - .3, .7); SHOW(tl, lRoot, t0);
    lines1.forEach((l, i) => DRAW(tl, l, t0 + .5 + i * .15, .8)); G1.forEach((p, i) => p.show(tl, t0 + .9 + i * .15, .6));
    lines2.forEach((l, i) => DRAW(tl, l, t0 + 1.3 + i * .08, .7)); G2.forEach((p, i) => p.show(tl, t0 + 1.6 + i * .08, .5));
    fadeOut(tl, lRoot, tSin - .3, .3); SHOW(tl, lSin, tSin); ad.face(tl, tSin + .2, 'sad'); POP(tl, darks[0], tSin + .2);
    lines1.forEach((l, i) => { flow(tl, svg, l._m, tGuilt - .2, tBirth + 6, { c: '#c07060', n: 4, r: 3.6, speed: .5 }); });
    G1.forEach((p, i) => { POP(tl, darks[1 + i], tGuilt + .3 + i * .2); p.face(tl, tGuilt + .5 + i * .2, 'sad'); });
    SHOW(tl, lGuilt, tGuilt + .4); fadeOut(tl, lSin, tGuilt + 1.6, .5);
    lines2.forEach((l, i) => flow(tl, svg, l._m, tNature - .1, tBirth + 6, { c: '#c07060', n: 3, r: 3.2, speed: .5 }));
    SHOW(tl, lNat, tNature + .2);
    G2.forEach((p, i) => { POP(tl, darks[4 + i], tBirth + i * .12); p.face(tl, tBirth + .2 + i * .12, 'sad'); });
    SHOW(tl, lBirth, tBirth + .3);
  };

  // ── 在神面前：左边一个大人（手边几团暗暗的“做过的事”），右边摇篮里的婴儿 → 拿婴儿和大人比，婴儿当然干净得多 ✓
  // → 上面亮起光：在神面前，不在跟谁比 → 手做了什么暗下去：看的是心朝着哪里（两个人胸口都亮出一颗心）
  // → 不是说婴儿已经做了很多坏事 ✗ → 原罪：心本来该朝着神（箭头朝上），可是从一开始就偏了，弯回来朝着自己
  A.compare = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 420;
    const t0 = AT(s.at), tClean = OPT(AT, s, 'clean', t0 + 2.4), tBefore = OPT(AT, s, 'before', tClean + 2.2), tHand = OPT(AT, s, 'hand', tBefore + 2),
      tHeart = OPT(AT, s, 'heart', tHand + 1.6), tNotBad = OPT(AT, s, 'notbad', tHeart + 3), tBent = OPT(AT, s, 'bent', tNotBad + 4), tSelf = OPT(AT, s, 'self', tBent + 1.4);
    ground(svg, 120, 880, GY, { a: .36 });
    const ad = person(svg, { x: 300, y: GY, h: 250, op: 0, hair: true }); ad.face(tl, 0, 'neutral', .01);
    const cribD = `M600,${GY - 96} Q680,${GY - 34} 760,${GY - 96} M592,${GY - 96} L768,${GY - 96} M626,${GY - 62} L610,${GY} M734,${GY - 62} L750,${GY}`;
    const cr = stroke(svg, cribD, { c: '#cdbfa3', w: 3 }); hide(cr);
    const b = baby(svg, { x: 650, y: GY - 108, r: 18, face: 'content', op: 0 });
    const smudge = mk('g', { opacity: 0 }, svg); [[372, 250, 16], [398, 292, 12], [350, 316, 14], [404, 222, 10]].forEach(([x, y, r]) => glow(smudge, x, y, r * 1.6, { a: .95, c0: '#2c2022', c1: '#3c2c2e', op: 1 }));
    const lAd = lab(svg, 300, GY + 34, '大人', { s: 24, c: '#cdbfa3' }), lB = lab(svg, 680, GY + 34, '婴儿', { s: 24, c: '#cdbfa3' });
    const okB = OK(svg, 680, 250, 44), lClean = lab(svg, 500, 120, '跟大人比：婴儿当然干净得多', { s: 24, c: '#9fd39a' });
    const light = glow(svg, 500, 10, 160, { rays: 10, a: .7, ray: .2 }), lBefore = lab(svg, 500, 120, '不在跟谁比，在神面前', { s: 26, c: GOLD });
    const lHand = lab(svg, 500, 168, '看的不是手做了什么', { s: 22, c: '#b5aa96' }), lHeart = lab(svg, 500, 168, '是心朝向哪里', { s: 26, c: WARM });
    const cA = ad.chestAt(), cB = [672, GY - 112];
    const hA = heartG(svg, cA[0], cA[1] + 4, 13), hB = heartG(svg, cB[0], cB[1], 9);
    const up = [cA, cB].map(([x, y]) => { const g = pen(svg, `M${x},${y - 14} L${x},${y - 110}`, { c: GOLD, w: 2.6, go: .3 }); const t = pen(svg, tipD([x, y - 110, -Math.PI / 2], 12), { c: GOLD, w: 2.6, go: .3 }); return [g, t]; });
    const bent = [cA, cB].map(([x, y]) => { const g = pen(svg, `M${x},${y - 14} C${x},${y - 100} ${x + 74},${y - 96} ${x + 56},${y - 30} Q${x + 46},${y + 2} ${x + 18},${y + 4}`, { c: '#e0a08c', w: 2.6, go: .3 }); const t = pen(svg, tipD([x + 18, y + 4, Math.PI * 1.02], 12), { c: '#e0a08c', w: 2.6, go: .3 }); return [g, t]; });
    hide(...up.flat(), ...bent.flat());
    const xBad = X(svg, 680, 250, 44), lBad = lab(svg, 500, 120, '不是说一个婴孩已经做了很多坏事', { s: 24, c: '#e0a08c' });
    const lBent = lab(svg, 500, 120, '心本来该朝着神……', { s: 24, c: GOLD }), lSelf = lab(svg, 500, 120, '从一开始就偏了：偏离了神，朝着自己', { s: 24, c: '#e0a08c' });
    ad.show(tl, t0 - .3, .7); ad.breathe(tl, t0, tSelf + 8); tl.to(cr, { opacity: 1, duration: .6 }, t0 - .1); b.show(tl, t0, .7); SHOW(tl, lB, t0 + .3); SHOW(tl, lAd, OPT(AT, s, 'adult', t0 + .4) + .2);
    tl.to(smudge, { opacity: 1, duration: .8 }, t0 + .5); ad.face(tl, t0 + .6, 'worry');
    POPT(tl, okB, tClean); SHOW(tl, lClean, tClean + .1);
    fadeOut(tl, [okB, lClean], tBefore - .3, .3); tl.to(light, { opacity: 1, duration: 1.4 }, tBefore - .2); SHOW(tl, lBefore, tBefore + .2);
    SHOW(tl, lHand, tHand); tl.to(smudge, { opacity: .25, duration: .8 }, tHand + .2);
    fadeOut(tl, lHand, tHeart - .3, .3); SHOW(tl, lHeart, tHeart); POP(tl, hA, tHeart + .1); POP(tl, hB, tHeart + .3);
    fadeOut(tl, [lBefore, lHeart], tNotBad - .3, .3); POPT(tl, xBad, tNotBad + .1); SHOW(tl, lBad, tNotBad + .1);
    fadeOut(tl, [xBad, lBad], tBent - .9, .3);
    up.forEach(([g, t], i) => { tl.set([g, t], { opacity: 1 }, tBent - .7 + i * .15); DRAW(tl, g, tBent - .7 + i * .15, .6); DRAW(tl, t, tBent - .1 + i * .15, .3); });
    SHOW(tl, lBent, tBent - .6);
    up.forEach(([g, t]) => fadeOut(tl, [g, t], tSelf - .1, .5)); fadeOut(tl, lBent, tSelf - .3, .3);
    bent.forEach(([g, t], i) => { tl.set([g, t], { opacity: 1 }, tSelf + i * .15); DRAW(tl, g, tSelf + i * .15, .9); DRAW(tl, t, tSelf + .8 + i * .15, .3); });
    SHOW(tl, lSelf, tSelf + .2); ad.face(tl, tSelf + .4, 'sad'); tl.to(light, { opacity: .45, duration: 1 }, tSelf + .4);
  };

  // ── 一块地：刚翻过土，地面上什么也没有 → 剖开来看：土里已经有草籽了 → 天一暖（太阳）、雨一来 → 草就冒出来了 → 没有人去地里撒草籽 ✗
  A.weedseed = function ({ tl, el, AT, s }) {
    const { svg, defs } = base(el, 470), SY = 250;
    const t0 = AT(s.at), tNone = OPT(AT, s, 'none', t0 + 1.4), tSeeds = OPT(AT, s, 'seeds', tNone + 1.6), tWarm = OPT(AT, s, 'warm', tSeeds + 1.6), tRain = OPT(AT, s, 'rain', tWarm + 1),
      tSprout = OPT(AT, s, 'sprout', tRain + 1.1), tNoSow = OPT(AT, s, 'nosow', tSprout + 1.8);
    const soil = mk('g', { opacity: 0 }, svg);
    window.AH.grad(defs, 'soil' + svg._uid, 'linearGradient', { x1: 0, y1: SY, x2: 0, y2: 460 }, [[0, '#6a5040', .5], [1, '#2a2018', .05]]);
    mk('path', { d: `M80,${SY} L920,${SY} L920,450 L80,450 Z`, fill: `url(#soil${svg._uid})` }, soil);
    const furrow = pen(svg, `M80,${SY} ` + Array.from({ length: 14 }, (_, i) => `q30,-14 60,0`).join(' '), { c: '#bfa07a', w: 2.6, go: .2 });
    const crumbs = mk('g', { opacity: 0 }, svg); for (let i = 0; i < 26; i++) mk('circle', { cx: 96 + i * 32 + (i % 3) * 5, cy: SY - 4 - (i % 4) * 3, r: 2 + (i % 2), fill: 'rgba(191,160,122,.6)' }, crumbs);
    const SEEDS = [[150, 330], [250, 372], [350, 312], [450, 390], [540, 336], [640, 366], [740, 318], [840, 380]];
    const seeds = mk('g', { opacity: 0 }, svg); SEEDS.forEach(([x, y], i) => { glow(seeds, x, y, 16, { a: .5, op: 1, c0: '#f2dca0' }); seedE(seeds, x, y, { r: (i * 37) % 60 - 30 }); });
    const lPlow = lab(svg, 500, SY - 140, '刚翻过土', { s: 26, c: WARM }), lNone = lab(svg, 500, SY - 140, '还看不见一根杂草', { s: 26, c: '#c9d6ea' }), lSeeds = lab(svg, 500, 440, '可是土里，已经有草籽了', { s: 24, c: GOLD });
    const sun = glow(svg, 140, 60, 90, { rays: 10, a: .8, c0: '#fff0c8', c1: '#ffd9a0' }), lWarm = lab(svg, 400, 70, '天气一暖', { s: 24, c: WARM }), lRain = lab(svg, 400, 70, '雨水一来', { s: 24, c: '#c9d6ea' });
    const stems = SEEDS.map(([x, y]) => { const g = mk('g', { opacity: 0 }, svg); mk('path', { d: `M${x},${y} Q${x + 6},${(y + SY) / 2} ${x},${SY}`, stroke: '#b8a86a', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }, g); weed(g, x, SY, 54 + (x % 3) * 10); g._o = `${x} ${y}`; return g; });
    const lSprout = lab(svg, 400, 70, '草就长出来了', { s: 26, c: '#d8c88a' });
    const sower = person(svg, { x: 760, y: SY, h: 170, op: 0, c: '#8f8270' }); const xS = X(svg, 820, 96, 48), lNoSow = lab(svg, 500, SY - 140, '没有人需要去地里撒草籽', { s: 24, c: '#e0a08c' });
    tl.to(soil, { opacity: 1, duration: .8 }, t0 - .4); DRAW(tl, furrow, t0 - .2, 1.4); tl.to(crumbs, { opacity: 1, duration: .8 }, t0 + .6); SHOW(tl, lPlow, OPT(AT, s, 'plow', t0 + 2));
    fadeOut(tl, lPlow, tNone - .3, .3); SHOW(tl, lNone, tNone);
    fadeOut(tl, lNone, tSeeds + 1, .4); tl.to(seeds, { opacity: 1, duration: 1.2 }, tSeeds); SHOW(tl, lSeeds, tSeeds + .2); SEEDS.forEach(([x, y], i) => sparkle(tl, svg, x, y, tSeeds + .3 + i * .1, { r: 16 }));
    tl.to(sun, { opacity: 1, duration: 1.2 }, tWarm - .2); SHOW(tl, lWarm, tWarm);
    fadeOut(tl, lWarm, tRain - .2, .3); SHOW(tl, lRain, tRain); rain(tl, svg, 100, 900, 20, 220, tRain, tNoSow + 4 - tRain, { n: 40, seed: 11 });
    fadeOut(tl, [lRain, lSeeds], tSprout - .2, .3); SHOW(tl, lSprout, tSprout);
    stems.forEach((g, i) => { tl.set(g, { opacity: 1 }, tSprout + i * .12); tl.fromTo(g, { scaleY: 0, svgOrigin: g._o }, { scaleY: 1, svgOrigin: g._o, duration: 1.1, ease: 'back.out(1.4)', immediateRender: false }, tSprout + i * .12); });
    fadeOut(tl, lSprout, tNoSow - .3, .3); sower.show(tl, tNoSow - .2, .5); sower.pose(tl, tNoSow, { ...POSE.stand(sower), a1: 120, e1: 10, lean: 4 }, .5); POPT(tl, xS, tNoSow + .5); SHOW(tl, lNoSow, tNoSow + .2); sower.fade(tl, tNoSow + 1.4, .35, .6);
  };

  // 几块积木
  const blocks = (par, x, y, o = {}) => { const g = mk('g', { opacity: o.op ?? 1 }, par);
    [[0, 0, '#e8b4a0'], [26, 0, '#9fb0c8'], [13, -24, '#d8c88a']].forEach(([dx, dy, c]) => mk('rect', { x: x + dx - 12, y: y + dy - 22, width: 24, height: 22, rx: 3, fill: rgba(c, .3), stroke: c, 'stroke-width': 2.2 }, g)); return g; };
  const block1 = (par, x, y, c = '#d8c88a') => { const g = mk('g', {}, par); mk('rect', { x: x - 12, y: y - 11, width: 24, height: 22, rx: 3, fill: rgba(c, .35), stroke: c, 'stroke-width': 2.2 }, g); return g; };

  // ── “我的！”：三个两三岁的孩子坐在地上玩积木 → 最早学会、喊得最响的词是哪一个？（问号）→ 一个孩子抓起一块积木搂在怀里：“我的！”
  // → 旁边的大人摊开手：没有人教过他 ✗ → 可他就是会：又喊一声，更响
  A.mine = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tWord = OPT(AT, s, 'word', t0 + 2), tMine = OPT(AT, s, 'mine', tWord + 2.2), tNoTeach = OPT(AT, s, 'noteach', tMine + 1.2), tCan = OPT(AT, s, 'can', tNoTeach + 1.6);
    ground(svg, 100, 900, GY, { a: .36 });
    const k1 = person(svg, { x: 290, y: GY, h: 180, kind: 'child', hair: true, op: 0 }), k2 = person(svg, { x: 570, y: GY, h: 172, kind: 'child', op: 0, f: -1 }), k3 = person(svg, { x: 430, y: GY, h: 164, kind: 'child', hair: true, op: 0, f: -1 });
    [k1, k2, k3].forEach(k => { k.pose(tl, 0, 'sitFloor', .01); k.face(tl, 0, 'smile', .01); });
    const bl = blocks(svg, 360, GY, { op: 0 }); const grab = block1(svg, 0, 0, '#e8b4a0'); const gm = mover(grab, 360, GY - 11); hide(grab);
    const q = QM(svg, 430, 170, 64), lQ = lab(svg, 430, GY + 34, '最早学会的、叫得最响的词？', { s: 24, c: '#c9d6ea' });
    const shout = bubble(svg, 170, 150, 190, 96, 270, 280, { t: '我的！', s: 40, kind: 'shout', c: '#f0c2b2', tc: '#f6d2c4' });
    const shout2 = bubble(svg, 170, 140, 250, 124, 270, 280, { t: '我的！！', s: 44, kind: 'shout', c: '#f0b4a0', tc: '#f6d2c4' });
    const ad = person(svg, { x: 760, y: GY, h: 230, f: -1, op: 0 }); ad.face(tl, 0, 'wow', .01);
    const xT = X(svg, 760, 120, 46), lNo = lab(svg, 700, GY + 34, '没有人教他说', { s: 24, c: '#e0b4a4' }), lCan = lab(svg, 420, GY + 34, '可是他就是会', { s: 26, c: GOLD });
    [k1, k3, k2].forEach((k, i) => { k.show(tl, t0 - .3 + i * .15, .6); k.breathe(tl, t0, tCan + 6); }); tl.to(bl, { opacity: 1, duration: .6 }, t0 - .2);
    k1.gesture(tl, t0 + .2, 2.4, .5); k2.gesture(tl, t0 + .4, 2.2, .5); k3.gesture(tl, t0 + .3, 2.3, .4);
    POPT(tl, q, tWord); SHOW(tl, lQ, tWord + .1);
    fadeOut(tl, [q, lQ], tMine - .2, .3);
    tl.set(grab, { opacity: 1 }, tMine - .25); tl.to(bl.children[0], { opacity: 0, duration: .1 }, tMine - .25);
    k1.pose(tl, tMine - .3, 'sitFloor', .3, { a1: 70, e1: 20 }); k1.pose(tl, tMine, 'sitFloor', .35, { a1: 40, e1: 110, a2: 36, e2: 104, lean: -8 });
    gm.to(tl, tMine - .1, .4, { x: 312, y: GY - 100 }, 'power2.out'); k1.face(tl, tMine + .9, 'shout'); POP(tl, shout, tMine + 1);
    k2.face(tl, tMine + .3, 'wow'); k3.face(tl, tMine + .4, 'sad');
    ad.show(tl, tNoTeach - .5, .6); ad.pose(tl, tNoTeach - .1, 'shrug', .5); POPT(tl, xT, tNoTeach + .2); SHOW(tl, lNo, tNoTeach + .1);
    UNPOP(tl, shout, tCan - .5); POP(tl, shout2, tCan); k1.hop(tl, tCan + .1, 8, 2, .14); fadeOut(tl, [lNo, xT], tCan - .1, .3); SHOW(tl, lCan, tCan + .2);
  };

  // ── 两个孩子抢一个玩具：两个孩子一人抓着一头，拉过来拉过去 → 旁边明明还有一辆一模一样的（虚线圈）→ 他们看都不看（摇头）→ 就要抢对方手里的那一个
  A.twotoys = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tSame = OPT(AT, s, 'same', t0 + 2.2), tNoOne = OPT(AT, s, 'noone', tSame + 2.4), tOther = OPT(AT, s, 'other', tNoOne + 1.4);
    ground(svg, 100, 900, GY, { a: .36 });
    const a = person(svg, { x: 400, y: GY, h: 184, kind: 'child', hair: true, op: 0 }), b = person(svg, { x: 600, y: GY, h: 176, kind: 'child', op: 0, f: -1 });
    a.face(tl, 0, 'frown', .01); b.face(tl, 0, 'frown', .01);
    const REACH = { a1: 84, e1: 6, a2: 76, e2: 12, lean: -10, head: -4 };
    a.pose(tl, 0, 'stand', .01, REACH); b.pose(tl, 0, 'stand', .01, REACH);
    const toy = mk('g', {}, svg), tm = mover(toy, 0, 0); toycar(toy, 0, 16, .9); hide(toy);
    const ha = a.handAt(), hb = b.handAt(); tm.st.x = (ha[0] + hb[0]) / 2; tm.st.y = (ha[1] + hb[1]) / 2; tm.draw();
    const twin = toycar(svg, 770, GY, .9); hide(twin);
    const ring = mk('ellipse', { cx: 770, cy: GY - 22, rx: 58, ry: 36, fill: 'none', stroke: GOLD, 'stroke-width': 2.2, 'stroke-dasharray': '7 7', opacity: 0 }, svg);
    const lTug = lab(svg, 500, GY + 34, '两个孩子抢一个玩具', { s: 24, c: '#e0b4a4' }), lSame = lab(svg, 790, 330, '一模一样的', { s: 24, c: GOLD });
    const lNo = lab(svg, 500, GY + 34, '他们谁都不要', { s: 24, c: '#c9d6ea' }), lOther = lab(svg, 500, GY + 34, '就要抢对方手上的那一个', { s: 26, c: '#f0b4a0' });
    a.show(tl, t0 - .3, .6); b.show(tl, t0 - .2, .6); tl.to(toy, { opacity: 1, duration: .5 }, t0 - .2); a.breathe(tl, t0, tOther + 6); b.breathe(tl, t0, tOther + 6);
    // 拉过来、拉过去（人、玩具一起晃）
    const tug = (t1, t2, amp) => { const n = Math.max(1, Math.round((t2 - t1) / .7));
      for (let i = 0; i < n; i++) { const tt = t1 + i * .7, dir = i % 2 ? 1 : -1;
        a.to(tl, tt, .35, { x: 400 + dir * amp, lean: -10 - (dir < 0 ? 8 : 0) }, 'sine.inOut'); b.to(tl, tt, .35, { x: 600 + dir * amp, lean: -10 - (dir > 0 ? 8 : 0) }, 'sine.inOut');
        tm.to(tl, tt, .35, { x: (ha[0] + hb[0]) / 2 + dir * amp, r: dir * 6 }, 'sine.inOut'); } };
    tug(t0, tSame - .2, 16); SHOW(tl, lTug, t0 + .2); a.face(tl, t0 + .4, 'talkf'); b.face(tl, t0 + .5, 'shout');
    tl.to(twin, { opacity: 1, duration: .6 }, tSame - .2); tl.to(ring, { opacity: 1, duration: .6 }, tSame); SHOW(tl, lSame, OPT(AT, s, 'samel', tSame + 2.5)); fadeOut(tl, lTug, tSame, .3);
    b.to(tl, tSame + .3, .4, { head: 30, f: 1 }); b.to(tl, tSame + 1.2, .4, { head: -4, f: -1 });
    fadeOut(tl, lSame, tNoOne - .2, .3); SHOW(tl, lNo, tNoOne); a.nod(tl, tNoOne + .1, 2, 14, .16); b.nod(tl, tNoOne + .2, 2, 14, .16);
    fadeOut(tl, lNo, tOther - .2, .3); SHOW(tl, lOther, tOther); tl.to(ring, { opacity: .3, duration: .6 }, tOther);
    tug(tOther, tOther + 5, 26); a.face(tl, tOther + .2, 'shout'); b.face(tl, tOther + .2, 'cry'); b.tears(tl, tOther + .8, 3);
  };

  // ── 回家的路上：几栋房子，母亲牵着孩子走 → 孩子停下来，把玩具抱在怀里：“这明明是我的东西，为什么要给对方玩？”
  A.homeway = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tSay = OPT(AT, s, 'say', t0 + 3.2);
    ground(svg, 40, 960, GY, { a: .36 });
    const town = mk('g', { opacity: 0 }, svg);
    [[120, 150, 170], [300, 120, 210], [820, 160, 180]].forEach(([x, w, h]) => mk('path', { d: `M${x - w / 2},${GY} L${x - w / 2},${GY - h} L${x},${GY - h - 50} L${x + w / 2},${GY - h} L${x + w / 2},${GY}`, fill: 'rgba(205,191,163,.05)', stroke: '#6f665a', 'stroke-width': 2 }, town));
    const sunG = glow(town, 640, 70, 70, { a: .5, op: 1 });
    const mom = person(svg, { x: 330, y: GY, h: 236, dress: true, veil: true, op: 0 }); mom.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 400, y: GY, h: 152, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'neutral', .01);
    const toy = mk('g', {}, kid.root); toycar(toy, 0, 12, .7); hide(toy); kid.hold(toy, 1, 4, -6);
    const say = bubble(svg, 735, 140, 360, 110, 606, 258, { c: '#f0c2b2' });
    text(say.inner, 735, 130, '这明明是我的东西，', { s: 28, c: '#f6d2c4', font: 'LXGW WenKai', wt: 400, ls: '0.04em' }); const ln2 = text(say.inner, 735, 172, '为什么要给对方玩？', { s: 28, c: '#f6d2c4', font: 'LXGW WenKai', wt: 400, ls: '0.04em' }); gsap.set(ln2, { opacity: 0 });
    const lWay = lab(svg, 500, GY + 34, '今天中午，回家的路上', { s: 22, c: '#cdbfa3' });
    tl.to(town, { opacity: 1, duration: .8 }, t0 - .4); mom.show(tl, t0 - .3, .6); kid.show(tl, t0 - .2, .6); tl.to(toy, { opacity: 1, duration: .5 }, t0 - .2); SHOW(tl, lWay, t0);
    mom.walk(tl, t0 + .2, 520, tSay - t0 - .8, { stride: 52 }); kid.walk(tl, t0 + .2, 590, tSay - t0 - .8, { stride: 34 });
    kid.pose(tl, tSay - .4, { ...POSE.stand(kid), a1: 40, e1: 110, a2: 34, e2: 104, lean: -6, head: -6 }, .4); kid.turn(tl, tSay - .5, -1);
    kid.face(tl, tSay, 'talkf'); POP(tl, say, tSay + .1); tl.to(ln2, { opacity: 1, duration: .3 }, OPT(AT, s, 'why', tSay + 1.6)); kid.talk(tl, tSay + .1, 2.6, 'talkf', 'frown'); mom.turn(tl, tSay - .2, 1); mom.to(tl, tSay + .3, .6, { lean: 14, head: 16 }); mom.face(tl, tSay + .4, 'worry');
    mom.breathe(tl, t0, tSay + 6); kid.breathe(tl, t0, tSay + 6);
  };

  // ── 一面镜子：一个大人站在大镜子前 → 镜子里不是他，是一个抢积木、喊“我的”的小孩 → “记忆所不及的我” → 那些孩子，就是一面镜子
  A.mirror = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tMirror = OPT(AT, s, 'mirror', t0 + 3);
    ground(svg, 120, 880, GY, { a: .36 });
    const frame = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: 540, y: 90, width: 250, height: 320, rx: 120, fill: 'rgba(170,190,210,.07)', stroke: '#cdbfa3', 'stroke-width': 3.4 }, frame);
    mk('rect', { x: 552, y: 102, width: 226, height: 296, rx: 108, fill: 'none', stroke: 'rgba(205,191,163,.35)', 'stroke-width': 1.4 }, frame);
    mk('path', { d: 'M600,150 L640,120 M596,190 L668,130', stroke: 'rgba(230,240,250,.25)', 'stroke-width': 3, 'stroke-linecap': 'round' }, frame);
    const me = person(svg, { x: 380, y: GY, h: 250, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const kid = person(svg, { x: 665, y: 398, h: 150, kind: 'child', hair: true, op: 0, f: -1 }); kid.pose(tl, 0, 'sitFloor', .01, { a1: 40, e1: 110, a2: 36, e2: 104 }); kid.face(tl, 0, 'shout', .01);
    const kb = block1(kid.root, 0, 0, '#e8b4a0'); kid.hold(kb, 1, -6, -2); hide(kb);
    const yell = bubble(svg, 708, 222, 132, 62, 684, 290, { t: '我的！', s: 30, kind: 'shout', c: '#f0c2b2', tc: '#f6d2c4' });
    const lMe = lab(svg, 470, GY + 34, '在他们身上，我可以看到记忆所不及的我', { s: 22, c: WARM }), lMirror = lab(svg, 470, GY + 34, '那些孩子，就是一面镜子', { s: 26, c: GOLD });
    tl.to(frame, { opacity: 1, duration: .8 }, t0 - .4); me.show(tl, t0 - .3, .6); me.breathe(tl, t0, tMirror + 6); SHOW(tl, lMe, t0 + 1);
    tl.to([kid.outer, kb], { opacity: .9, duration: 1.2 }, t0 + .6); POP(tl, yell, t0 + 1.4); kid.hop(tl, t0 + 1.5, 6, 2, .14);
    me.face(tl, t0 + 1.6, 'wow'); me.to(tl, t0 + 1.6, .6, { lean: 6, head: 4 });
    fadeOut(tl, lMe, tMirror - .3, .3); SHOW(tl, lMirror, tMirror); me.face(tl, tMirror + .4, 'sad'); me.pose(tl, tMirror + .3, 'think', .7);
  };

  // ── 问题不在要吃：左边母亲抱着婴儿喂奶，婴儿安安静静地吃（✓ 饿了要吃，是神给的本能）→ 不是罪 → 右边：同样饿，可是婴儿又哭又踢、抓、吼：在“怎么要”
  A.howwant = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tInst = OPT(AT, s, 'instinct', t0 + 3), tNotSin = OPT(AT, s, 'notsin', tInst + 1.6), tHow = OPT(AT, s, 'how', tNotSin + 2.4);
    ground(svg, 60, 940, GY, { a: .36 });
    stroke(svg, `M500,110 L500,${GY}`, { c: '#8f8270', w: 1.4, op: .4 });
    const claim = mk('g', { opacity: 0 }, svg); label(claim, 500, 80, '“婴儿饿了就要吃奶，就是罪”', { s: 26, c: '#b5aa96' }); const xC = X(svg, 724, 86, 40);
    const strike = stroke(svg, 'M330,72 L670,72', { c: '#e0a08c', w: 2.6 }); gsap.set(strike, { opacity: 0 });
    const mom = person(svg, { x: 240, y: GY, h: 250, dress: true, veil: true, op: 0 }); mom.pose(tl, 0, 'cradle', .01); mom.face(tl, 0, 'smile', .01);
    const b1 = baby(mom.root, { r: 13, face: 'suck' }); mom.hold(b1, 'e1', 0, -11, 0, 1);
    const soft = glow(svg, 250, 230, 120, { a: .45 });
    const okL = OK(svg, 250, 150, 44), lInst = lab(svg, 260, GY + 34, '饿了要吃：神给的本能', { s: 24, c: '#9fd39a' }), lNot = lab(svg, 260, GY + 34, '本身不是罪', { s: 24, c: '#9fd39a' });
    const crib2 = stroke(svg, `M620,${GY - 96} Q700,${GY - 34} 780,${GY - 96} M612,${GY - 96} L788,${GY - 96} M646,${GY - 62} L630,${GY} M754,${GY - 62} L770,${GY}`, { c: '#cdbfa3', w: 3 }); hide(crib2);
    const b2 = baby(svg, { x: 700, y: GY - 114, r: 21, face: 'shout', op: 0, rot: 18 });
    const yell = bubble(svg, 800, 180, 150, 70, 722, 274, { t: '快给我！', s: 30, kind: 'shout', c: '#e0a08c', tc: '#f0b4a0' });
    const lHow = lab(svg, 740, GY + 34, '问题在“怎么要”', { s: 26, c: '#f0b4a0' });
    const tClaim = OPT(AT, s, 'claim', t0 - .2); tl.to(claim, { opacity: 1, duration: .6 }, tClaim); tl.to(strike, { opacity: 1, duration: .4 }, tClaim + 1.4); POPT(tl, xC, tClaim + 1.5);
    mom.show(tl, t0 - .2, .7); mom.breathe(tl, t0, tHow + 6); tl.to(soft, { opacity: 1, duration: 1 }, tInst - .2);
    POPT(tl, okL, tInst); SHOW(tl, lInst, tInst + .1); fadeOut(tl, lInst, tNotSin - .2, .3); SHOW(tl, lNot, tNotSin);
    tl.to(crib2, { opacity: 1, duration: .6 }, tHow - .5); b2.show(tl, tHow - .3, .5); b2.flail(tl, tHow, 4.5, 1.2, 3.4); b2.shakeBody(tl, tHow, 4.5, 1); b2.tears(tl, tHow + .3, 4); POP(tl, yell, tHow + .2); SHOW(tl, lHow, tHow + .1);
  };

  // ── 四十多岁的人去朋友家吃饭：一张桌子，主人和客人坐着 → 他拍桌子、大吼大叫（“快上菜！”）→ 菜一上来，一把抢过去，谁都不让
  // → 大家瞪着他：太没规矩了，太自私了 → 换成一个婴儿（婴儿椅上）一样地哭、拍、抢 → 大家笑：“好可爱，饿坏了吧” → 两个并排：动作一样、心一样，只是个子大小
  A.dinner = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 430, TT = GY - 118;
    const t0 = AT(s.at), tBang = OPT(AT, s, 'bang', t0 + 2.6), tGrab = OPT(AT, s, 'grab', tBang + 2.2), tLook = OPT(AT, s, 'look', tGrab + 2.4), tBaby = OPT(AT, s, 'baby', tLook + 3.2),
      tLaugh = OPT(AT, s, 'laugh', tBaby + 1.6), tSame = OPT(AT, s, 'same', tLaugh + 2.6), tSize = OPT(AT, s, 'size', tSame + 2.6);
    ground(svg, 40, 960, GY, { a: .36 });
    const room = mk('g', {}, svg); const tab = table(room, 300, 700, TT, GY); hide(tab);
    const host = person(room, { x: 250, y: GY, h: 224, op: 0, dress: true }); host.pose(tl, 0, 'sit', .01); host.face(tl, 0, 'smile', .01); const ch1 = chair(room, host, 250, GY, 1); hide(ch1);
    const g2 = person(room, { x: 750, y: GY, h: 220, op: 0, f: -1, hair: true }); g2.pose(tl, 0, 'sit', .01); g2.face(tl, 0, 'smile', .01); const ch2 = chair(room, g2, 750, GY, -1); hide(ch2);
    const man = person(room, { x: 500, y: GY, h: 240, op: 0, beard: true }); man.face(tl, 0, 'neutral', .01);
    const lMan = lab(svg, 500, GY + 34, '一个四十多岁的人，去朋友家吃饭', { s: 22, c: '#cdbfa3' });
    const yell = bubble(svg, 640, 110, 190, 70, 540, 190, { t: '快上菜！', s: 32, kind: 'shout', c: '#e0a08c', tc: '#f0b4a0' });
    const bangFx = mk('g', { opacity: 0 }, svg); [[-40, -8], [-26, -30], [0, -38], [26, -30], [40, -8]].forEach(([dx, dy]) => mk('path', { d: `M${560 + dx * .4},${TT - 4 + dy * .4} L${560 + dx},${TT - 4 + dy}`, stroke: '#f0c2b2', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, bangFx));
    const plate = dish(svg, 0, 0, { op: 1 }), pm = mover(plate, 420, TT - 10); hide(plate);
    const lRude = lab(svg, 500, GY + 34, '太没规矩了，太自私了', { s: 26, c: '#e0a08c' });
    // 婴儿
    const bwrap = mk('g', { opacity: 0 }, svg);
    const hc = stroke(bwrap, `M470,${GY} L486,${GY - 150} M530,${GY} L514,${GY - 150} M456,${GY - 150} L544,${GY - 150} M464,${GY - 150} L464,${GY - 190} M536,${GY - 150} L536,${GY - 190}`, { c: '#cdbfa3', w: 3 });
    const bb = baby(bwrap, { x: 488, y: GY - 196, r: 20, rot: 78, face: 'shout' });
    const wah = bubble(bwrap, 630, 130, 160, 66, 520, 200, { t: '哇——！', s: 32, kind: 'shout', c: '#e0a08c', tc: '#f0b4a0' });
    const cute = bubble(svg, 250, 110, 270, 70, 260, 200, { t: '好可爱，饿坏了吧', s: 26, c: '#e8d9b8' });
    const lSame = lab(svg, 500, 60, '动作是一样的，心也是一样的', { s: 26, c: WARM }), lSize = lab(svg, 500, GY + 34, '不一样的，只是个子大小', { s: 26, c: GOLD });
    const hA = heartG(svg, 300, 156, 13, { fill: 'rgba(224,120,100,.3)', c: '#e07a64' }), hB = heartG(svg, 680, 304, 13, { fill: 'rgba(224,120,100,.3)', c: '#e07a64' });
    const bigM = person(svg, { x: 300, y: GY, h: 240, op: 0, beard: true }); bigM.face(tl, 0, 'shout', .01); bigM.pose(tl, 0, 'stand', .01, { a1: 120, e1: 30, a2: 100, e2: 40, lean: -4 });
    const smB = baby(svg, { x: 680, y: GY - 60, r: 20, rot: 70, face: 'shout', op: 0 });
    const bar1 = stroke(svg, `M190,${GY} L190,${GY - 240} M180,${GY - 240} L200,${GY - 240}`, { c: '#9fb0c8', w: 2 }), bar2 = stroke(svg, `M790,${GY} L790,${GY - 90} M780,${GY - 90} L800,${GY - 90}`, { c: '#9fb0c8', w: 2 }); hide(bar1, bar2);
    // 场面
    [tab, ch1, ch2].forEach(e => tl.to(e, { opacity: 1, duration: .6 }, t0 - .4)); host.show(tl, t0 - .4, .6); g2.show(tl, t0 - .3, .6); man.show(tl, t0 - .2, .6); SHOW(tl, lMan, t0);
    [host, g2, man].forEach(p => p.breathe(tl, t0, tBaby));
    man.pose(tl, tBang - .1, { ...POSE.stand(man), a1: 120, e1: 30, lean: 4 }, .2);
    const nb = Math.max(3, Math.round((tGrab - tBang) / .5));
    for (let i = 0; i < nb; i++) { const tt = tBang + i * .5; man.to(tl, tt, .16, { a1: 64, e1: 20 }, 'power2.in'); man.to(tl, tt + .16, .3, { a1: 120, e1: 30 }, 'power1.out'); tl.fromTo(bangFx, { opacity: 1 }, { opacity: 0, duration: .3, immediateRender: false }, tt + .16); }
    man.face(tl, tBang, 'shout'); POP(tl, yell, tBang + .2); fadeOut(tl, lMan, tBang + .2, .3); host.face(tl, tBang + .4, 'wow'); g2.face(tl, tBang + .5, 'wow');
    UNPOP(tl, yell, tGrab - .2); tl.set(plate, { opacity: 1 }, tGrab - .6); pm.set(tl, tGrab - .6, { x: 240, y: TT - 10 }); pm.to(tl, tGrab - .6, .5, { x: 420 }, 'power2.out');
    man.pose(tl, tGrab, 'reach', .3, { a1: 70, lean: 12 }); pm.to(tl, tGrab + .25, .45, { x: 520, y: TT - 70 }, 'power2.out'); man.pose(tl, tGrab + .3, { ...POSE.stand(man), a1: 40, e1: 100, a2: 30, e2: 96, lean: -6 }, .4);
    man.face(tl, tGrab + .3, 'grin');
    host.face(tl, tLook, 'frown'); g2.face(tl, tLook, 'frown'); host.to(tl, tLook, .4, { head: -6 }); SHOW(tl, lRude, OPT(AT, s, 'rude', tLook + 1.6));
    // 换成婴儿
    tl.to([man.outer, plate], { opacity: 0, duration: .5 }, tBaby - .4); fadeOut(tl, lRude, tBaby - .3, .3);
    tl.to(bwrap, { opacity: 1, duration: .6 }, tBaby - .2); bb.flail(tl, tBaby, tSame - tBaby, 1.2, 3.2); bb.shakeBody(tl, tBaby, tSame - tBaby, .9); POP(tl, wah, tBaby + .3);
    host.face(tl, tLaugh, 'laugh'); g2.face(tl, tLaugh, 'laugh'); POP(tl, cute, OPT(AT, s, 'cute', tLaugh + .2)); hearts(tl, svg, 425, 205, tLaugh + .4, 3, { s: 10 }); haha(tl, svg, 760, 200, tLaugh + .2, 1.6);
    // 并排：动作一样、心一样，个子不一样
    tl.to([room, bwrap, cute], { opacity: 0, duration: .6 }, tSame - .4); bigM.show(tl, tSame - .2, .6); smB.show(tl, tSame - .1, .6);
    smB.flail(tl, tSame, tSize + 4 - tSame, 1.1, 3); bigM.gesture(tl, tSame, tSize + 4 - tSame, .8, 2.4); SHOW(tl, lSame, tSame + .1); POP(tl, hA, tSame + .6); POP(tl, hB, tSame + .8);
    tl.to([bar1, bar2], { opacity: 1, duration: .6 }, tSize); SHOW(tl, lSize, tSize + .1);
  };

  // ── 婴儿听不懂责备：一个大人弯着腰，竖着手指说婴儿（“不可以！”）→ 婴儿眨着眼：问号 → 所以不应受此苛责：大人的手放下来，叹口气笑了
  // → 不是说大人该去骂婴儿 ✗ → 是要看清楚这是什么（放大镜照在婴儿心上）
  A.scold = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tCant = OPT(AT, s, 'cant', t0 + 2.4), tNot = OPT(AT, s, 'not', tCant + 3.4), tSee = OPT(AT, s, 'see', tNot + 2);
    ground(svg, 140, 860, GY, { a: .36 });
    const ad = person(svg, { x: 380, y: GY, h: 250, op: 0, dress: true }); ad.face(tl, 0, 'frown', .01);
    const cribD = `M520,${GY - 96} Q600,${GY - 34} 680,${GY - 96} M512,${GY - 96} L688,${GY - 96} M546,${GY - 62} L530,${GY} M654,${GY - 62} L670,${GY}`;
    const cr = stroke(svg, cribD, { c: '#cdbfa3', w: 3 }); hide(cr);
    const b = baby(svg, { x: 570, y: GY - 108, r: 18, face: 'blank', op: 0 });
    const no = bubble(svg, 300, 120, 170, 66, 380, 196, { t: '不可以！', s: 30, c: '#e8d9b8' });
    const q = QM(svg, 610, 220, 56), lCant = lab(svg, 520, GY + 34, '婴儿听不懂责备', { s: 24, c: '#c9d6ea' }), lFair = lab(svg, 520, GY + 34, '“准情酌理也不应受此苛责”', { s: 24, c: WARM });
    const xN = X(svg, 300, 142, 64), lNot = lab(svg, 520, GY + 34, '不是说大人应该去骂婴儿', { s: 24, c: '#e0a08c' });
    const lens = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 610, cy: 290, r: 46, fill: 'rgba(200,220,240,.08)', stroke: '#e8d9b8', 'stroke-width': 3 }, lens); mk('path', { d: 'M644,322 L690,368', stroke: '#e8d9b8', 'stroke-width': 6, 'stroke-linecap': 'round' }, lens);
    const hB = heartG(svg, 596, 300, 9, { fill: 'rgba(224,120,100,.3)', c: '#e07a64' }), lSee = lab(svg, 520, GY + 34, '是要看清楚：这是什么', { s: 26, c: GOLD });
    const tEnter = Math.min(t0 - .4, OPT(AT, s, 'enter', t0 - .4)), tFirst = OPT(AT, s, 'first', t0 - .3), lFirst = lab(svg, 520, GY + 34, '第一层：他很公道', { s: 24, c: WARM });
    ad.show(tl, tEnter - .3, .6); ad.breathe(tl, tEnter, tSee + 6); tl.to(cr, { opacity: 1, duration: .6 }, tEnter - .2); b.show(tl, tEnter - .1, .6);
    SHOW(tl, lFirst, tFirst); fadeOut(tl, lFirst, tCant - .3, .3);
    ad.pose(tl, t0 + .1, { ...POSE.stand(ad), a1: 70, e1: 70, lean: 14, head: 10 }, .5); POP(tl, no, t0 + .4); ad.talk(tl, t0 + .4, 1.6, 'talkf', 'frown');
    tl.to(ad.st, { e1: 50, duration: .2, yoyo: true, repeat: 5, ease: 'sine.inOut', onUpdate: ad.draw }, t0 + .5);
    POPT(tl, q, tCant); SHOW(tl, lCant, tCant + .1); b.to(tl, tCant + .2, .3, { head: 14 }); b.to(tl, tCant + .8, .3, { head: -10 });
    const tFair = OPT(AT, s, 'fair', tCant + 1.8); fadeOut(tl, lCant, tFair - .2, .3); SHOW(tl, lFair, tFair); ad.pose(tl, tCant + 1.8, 'stand', .8); ad.face(tl, tCant + 2, 'smile'); UNPOP(tl, no, tCant + 1.6);
    fadeOut(tl, [lFair, q], tNot - .3, .3); ad.pose(tl, tNot - .1, { ...POSE.stand(ad), a1: 70, e1: 70, lean: 14, head: 10 }, .4); ad.face(tl, tNot, 'frown'); POP(tl, no, tNot); POPT(tl, xN, tNot + .7); SHOW(tl, lNot, tNot + .1);
    ad.pose(tl, tNot + 1.6, 'stand', .7); ad.face(tl, tNot + 1.7, 'smile'); fadeOut(tl, [lNot, xN, no], tSee - .3, .3); tl.to(lens, { opacity: 1, duration: .6 }, tSee); POP(tl, hB, tSee + .5); SHOW(tl, lSee, tSee + .1); b.face(tl, tSee + .2, 'content');
  };

  // ── 长大以后：一个小孩（身上贴着“抢”“吼”“迫不及待”三张小牌子）一点一点长高，长成大人 → 三张牌子一张一张掉下去、淡掉
  A.growup = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), t1 = OPT(AT, s, 'w1', t0 + 2.2), t2 = OPT(AT, s, 'w2', t1 + .8), t3 = OPT(AT, s, 'w3', t2 + .8), tEnter = Math.min(t0 - .4, OPT(AT, s, 'enter', t0 - .4));
    ground(svg, 200, 800, GY, { a: .36 });
    const kid = person(svg, { x: 420, y: GY, h: 150, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'frown', .01);
    const man = person(svg, { x: 420, y: GY, h: 250, op: 0, hair: true }); man.face(tl, 0, 'smile', .01);
    const tags = ['抢', '吼', '迫不及待'].map((t, i) => { const g = mk('g', { opacity: 0 }, svg), x = 590, y = 170 + i * 74, w = t.length > 1 ? 150 : 74;
      mk('rect', { x: x - w / 2, y: y - 26, width: w, height: 50, rx: 10, fill: 'rgba(60,40,40,.75)', stroke: '#e0a08c', 'stroke-width': 2 }, g); label(g, x, y + 10, t, { s: 28, c: '#f0b4a0' }); g._o = `${x} ${y}`; return g; });
    // 牌子用细线连在身上：小孩长高的时候，线也跟着连到大人身上
    const P0 = [[432, GY - 128], [436, GY - 96], [444, GY - 62]], P1 = [[436, GY - 214], [440, GY - 164], [448, GY - 112]], LX = i => 590 - (i === 2 ? 75 : 37);
    const links = tags.map((g, i) => mk('path', { d: `M${LX(i)},${170 + i * 74} L${P0[i][0]},${P0[i][1]}`, stroke: '#8f8270', 'stroke-width': 1.4, fill: 'none', opacity: 0 }, svg));
    const lTwo = lab(svg, 420, GY + 34, '第二层：一个很巧的论证', { s: 24, c: WARM }), lGrow = lab(svg, 420, GY + 34, '长大以后，都会把这些毛病删除掉', { s: 24, c: WARM });
    kid.show(tl, tEnter - .3, .6); kid.breathe(tl, tEnter, t0 + 1.6); SHOW(tl, lTwo, tEnter + .2);
    tags.forEach((g, i) => { const ta = tEnter + .5 + i * .4; tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, ta); tl.fromTo(links[i], { opacity: 0 }, { opacity: .5, duration: .4, immediateRender: false }, ta); });
    fadeOut(tl, lTwo, t0 - .3, .3); SHOW(tl, lGrow, t0 + .2);
    kid.to(tl, t0 + .6, 1.6, { sc: 1.55 }, 'sine.inOut'); kid.fade(tl, t0 + 1.6, 0, .6); man.show(tl, t0 + 1.6, .7); man.breathe(tl, t0 + 1.6, t3 + 6);
    links.forEach((l, i) => tl.to(l, { attr: { d: `M${LX(i)},${170 + i * 74} L${P1[i][0]},${P1[i][1]}` }, duration: 1.6, ease: 'sine.inOut' }, t0 + .6));
    [t1, t2, t3].forEach((tt, i) => { tl.to(links[i], { opacity: 0, duration: .3 }, tt + .3); tl.to(tags[i], { y: 120, rotation: (i % 2 ? 1 : -1) * 18, svgOrigin: tags[i]._o, opacity: 0, duration: 1, ease: 'power2.in' }, tt + .3); });
    man.face(tl, t3 + .6, 'happy');
  };

  // ── 种菜的人去地里除草：一畦菜苗（圆叶），中间夹着几棵杂草（尖叶）→ 他蹲下来，拔的是杂草（一棵一棵飞进筐里）→ 菜苗一棵也不动 ✓
  // → 我们长大的时候，也都在拔这些东西（杂草上浮出“抢”“吼”“迫不及待”）→ 说明我们心里都知道：这些不是菜苗，是杂草
  A.garden = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 400;
    const t0 = AT(s.at), tPull = OPT(AT, s, 'pull', t0 + 2.2), tKeep = OPT(AT, s, 'keep', tPull + 2.6), tWe = OPT(AT, s, 'we', tKeep + 3), tKnow = OPT(AT, s, 'know', tWe + 3);
    ground(svg, 60, 940, GY, { a: .4, c: '#bfa07a' });
    const bed = mk('path', { d: `M300,${GY} Q600,${GY - 18} 900,${GY}`, fill: 'none', stroke: 'rgba(191,160,122,.5)', 'stroke-width': 2 }, svg);
    const XS = [340, 400, 460, 520, 580, 640, 700, 760, 820, 880], WEED = [1, 4, 6, 8];
    const plants = XS.map((x, i) => WEED.includes(i) ? weed(svg, x, GY, 52) : sprout(svg, x, GY, 40));
    plants.forEach(p => gsap.set(p, { opacity: 0 }));
    const basket = mk('g', { opacity: 0 }, svg); mk('path', { d: `M110,${GY} L98,${GY - 50} L182,${GY - 50} L170,${GY} Z M92,${GY - 50} L188,${GY - 50}`, fill: 'rgba(191,160,122,.18)', stroke: '#bfa07a', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, basket);
    const gd = person(svg, { x: 250, y: GY, h: 230, op: 0, hair: true }); gd.face(tl, 0, 'smile', .01);
    const lGd = lab(svg, 560, GY + 40, '种菜的人去地里除草', { s: 24, c: WARM }), lPull = lab(svg, 560, GY + 40, '他拔的是杂草', { s: 26, c: '#d8c88a' });
    const okK = OK(svg, 400, 250, 44), lKeep = lab(svg, 560, GY + 40, '没有人会把好好的菜苗也一起拔掉', { s: 24, c: '#9fd39a' });
    const tags = ['抢', '吼', '迫不及待'];
    const lWe = lab(svg, 560, 90, '我们每个人长大的时候，都在拔掉这些东西', { s: 24, c: WARM }), lKnow = lab(svg, 560, GY + 40, '心里都知道：这些不是菜苗，是杂草', { s: 26, c: GOLD });
    const tagG = [1, 4, 6].map((wi, k) => { const g = mk('g', { opacity: 0 }, svg), x = XS[wi], y = GY - 110, w = tags[k].length > 1 ? 110 : 54;
      mk('rect', { x: x - w / 2, y: y - 20, width: w, height: 38, rx: 8, fill: 'rgba(60,40,40,.75)', stroke: '#e0a08c', 'stroke-width': 1.8 }, g); label(g, x, y + 8, tags[k], { s: 22, c: '#f0b4a0' }); return g; });
    tl.to(bed, { opacity: 1, duration: .5 }, t0 - .4); plants.forEach((p, i) => tl.to(p, { opacity: 1, duration: .5 }, t0 - .3 + i * .05)); tl.to(basket, { opacity: 1, duration: .5 }, t0);
    gd.show(tl, t0 - .3, .6); SHOW(tl, lGd, t0 + .1); gd.breathe(tl, t0, tKnow + 6);
    // 一棵一棵拔杂草：走到草跟前，蹲下，拔，扔进筐
    fadeOut(tl, lGd, tPull - .3, .3); SHOW(tl, lPull, tPull);
    const T = [tPull - .4, tPull + 1.3, tKeep + .6, tKeep + 2.3];
    WEED.forEach((wi, k) => { const x = XS[wi], tt = T[k];
      gd.walk(tl, tt, x - 46, .7, { stride: 40 }); gd.pose(tl, tt + .7, 'squat', .35, { a1: 70, e1: 10 });
      tl.to(plants[wi], { y: -40, duration: .3, ease: 'power2.out' }, tt + 1.05);
      tl.to(plants[wi], { x: 140 - x, y: -10, rotation: 200, svgOrigin: `${x} ${GY}`, opacity: 0, duration: .6, ease: 'power1.in' }, tt + 1.3);
      gd.pose(tl, tt + 1.25, 'stand', .35, { a1: 120, e1: 20 }); });
    POPT(tl, okK, tKeep + .2); fadeOut(tl, lPull, tKeep - .3, .3); SHOW(tl, lKeep, tKeep);
    // 我们长大的时候
    fadeOut(tl, okK, tWe - .4, .3); gd.walk(tl, tWe - .6, 250, .9, { stride: 44 }); gd.pose(tl, tWe + .4, 'stand', .5); SHOW(tl, lWe, tWe);
    // 被拔掉的杂草留下淡淡的影子，牌子就浮在影子上：这些东西，就是那些杂草
    const ghosts = [1, 4, 6].map(wi => { const g = weed(svg, XS[wi], GY, 52); gsap.set(g, { opacity: 0 }); return g; });
    tagG.forEach((g, k) => { tl.to(ghosts[k], { opacity: .32, duration: .6 }, tWe + .2 + k * .3); tl.to(g, { opacity: 1, duration: .5 }, tWe + .4 + k * .3); tl.fromTo(g, { y: -10 }, { y: 0, duration: .5, immediateRender: false }, tWe + .4 + k * .3); });
    fadeOut(tl, lKeep, tWe - .2, .3); SHOW(tl, lKnow, tKnow); gd.face(tl, tKnow + .2, 'happy'); gd.nod(tl, tKnow + .3, 2, 8);
  };

  // ── 我们教孩子的方向：没有人教孩子“你要抢，你要吼” ✗ → 父母蹲下来教：“要等一等”“要分享”“要说谢谢”（一个一个冒出来）
  // → 教的方向（金色箭头朝外，朝着别人）正好和孩子本来的方向（红色箭头弯回自己）相反
  A.teach = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tWait = OPT(AT, s, 'wait', t0 + 3), tShare = OPT(AT, s, 'share', tWait + 1), tThanks = OPT(AT, s, 'thanks', tShare + 1), tDir = OPT(AT, s, 'dir', tThanks + 1.8), tOrig = OPT(AT, s, 'orig', tDir + 1.6);
    ground(svg, 120, 880, GY, { a: .36 });
    const par = person(svg, { x: 360, y: GY, h: 250, op: 0, dress: true }); par.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 560, y: GY, h: 160, kind: 'child', hair: true, op: 0, f: -1 }); kid.face(tl, 0, 'neutral', .01);
    const bad = bubble(svg, 230, 110, 240, 64, 330, 196, { t: '你要抢，你要吼', s: 26, c: '#b5aa96' }), xB = X(svg, 370, 110, 46);
    const W = [['要等一等', 210, 92], ['要分享', 380, 70], ['要说谢谢', 560, 92]].map(([t, x, y]) => bubble(svg, x, y, 160, 58, 390, 196, { t, s: 26, c: '#e8d9b8' }));
    const cK = [kid.st.x + 2, GY - 104];
    const outA = pen(svg, `M${cK[0]},${cK[1]} L${cK[0] + 160},${cK[1] - 40}`, { c: GOLD, w: 3, go: .35 }), outT = pen(svg, tipD([cK[0] + 160, cK[1] - 40, Math.atan2(-40, 160)], 14), { c: GOLD, w: 3, go: .35 });
    const inA = pen(svg, `M${cK[0]},${cK[1]} C${cK[0] + 130},${cK[1] - 120} ${cK[0] + 170},${cK[1] + 30} ${cK[0] + 26},${cK[1] + 10}`, { c: '#e0a08c', w: 3, go: .35 }), inT = pen(svg, tipD([cK[0] + 26, cK[1] + 10, Math.PI * 1.03], 14), { c: '#e0a08c', w: 3, go: .35 });
    hide(outA, outT, inA, inT);
    const lDir = lab(svg, 790, 230, '我们教的方向', { s: 24, c: GOLD }), lOrig = lab(svg, 790, 360, '孩子本来的方向', { s: 24, c: '#e0a08c' });
    par.show(tl, t0 - .3, .6); kid.show(tl, t0 - .2, .6); par.breathe(tl, t0, tOrig + 6); kid.breathe(tl, t0, tOrig + 6);
    const tBad = OPT(AT, s, 'bad', t0 + .2); POP(tl, bad, tBad); POPT(tl, xB, tBad + 1); UNPOP(tl, bad, tWait - .5); fadeOut(tl, xB, tWait - .5, .3);
    par.pose(tl, tWait - .5, 'kneel1', .6, { a1: 60, e1: 30, a2: 40, e2: 40 }); par.gesture(tl, tWait, tThanks - tWait + 1.6, .4);
    [tWait, tShare, tThanks].forEach((tt, i) => { POP(tl, W[i], tt); par.talk(tl, tt, .8, 'talkh', 'smile'); });
    kid.face(tl, tShare, 'look');
    W.forEach(w => tl.to(w, { opacity: .35, duration: .5 }, tDir - .2));
    tl.set([outA, outT], { opacity: 1 }, tDir); DRAW(tl, outA, tDir, .7); DRAW(tl, outT, tDir + .6, .3); SHOW(tl, lDir, tDir + .2);
    tl.set([inA, inT], { opacity: 1 }, tOrig); DRAW(tl, inA, tOrig, .9); DRAW(tl, inT, tOrig + .8, .3); SHOW(tl, lOrig, tOrig + .2); kid.face(tl, tOrig + .3, 'frown');
  };

  // ── 一种释放：一位母亲看见孩子发脾气、抢东西、说谎（“不是我！”，身后藏着饼干）→ 吓一跳：“我的孩子怎么会这样？”
  // → 旁边一本打开的圣经亮起来：每一个孩子都是这样 → 她肩膀松下来，长出一口气
  A.relief = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tTan = OPT(AT, s, 'tantrum', t0 + 1.6), tGrab = OPT(AT, s, 'grab', tTan + 1), tLie = OPT(AT, s, 'lie', tGrab + 1), tShock = OPT(AT, s, 'shock', tLie + 1.6), tBible = OPT(AT, s, 'bible', tShock + 2);
    ground(svg, 100, 900, GY, { a: .36 });
    const mom = person(svg, { x: 300, y: GY, h: 250, op: 0, dress: true, veil: true }); mom.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 560, y: GY, h: 160, kind: 'child', hair: true, op: 0, f: -1 }); kid.face(tl, 0, 'neutral', .01);
    const ck = mk('g', { opacity: 0 }, kid.root); mk('circle', { cx: 0, cy: 0, r: 9, fill: 'rgba(214,170,110,.6)', stroke: '#e0c08a', 'stroke-width': 1.8 }, ck); [[-3, -2], [3, 2], [1, -4]].forEach(([x, y]) => mk('circle', { cx: x, cy: y, r: 1.4, fill: '#5a4030' }, ck));
    kid.hold(ck, 2, 0, 0);
    const T1 = bubble(svg, 700, 150, 130, 60, 588, 252, { t: '哼！', s: 30, kind: 'shout', c: '#e0a08c', tc: '#f0b4a0' });
    const T3 = bubble(svg, 700, 150, 170, 60, 588, 252, { t: '不是我！', s: 28, c: '#e8d9b8' });
    const lTan = lab(svg, 730, 310, '发脾气', { s: 24, c: '#e0b4a4' }), lGrab = lab(svg, 730, 310, '抢东西', { s: 24, c: '#e0b4a4' }), lLie = lab(svg, 730, 310, '学会说谎', { s: 24, c: '#e0b4a4' });
    const toy = toycar(svg, 660, GY, .8); hide(toy);
    const shock = bubble(svg, 210, 100, 300, 64, 290, 196, { t: '我的孩子怎么会这样？', s: 24, c: '#c9d6ea' });
    const bib = bibleG(svg, 470, 120, .8), lBib = lab(svg, 470, 200, '每一个孩子都是这样', { s: 24, c: GOLD });
    const lRel = lab(svg, 470, GY + 34, '对当父母的人，其实是一种释放', { s: 24, c: WARM });
    mom.show(tl, t0 - .3, .6); kid.show(tl, t0 - .2, .6); mom.breathe(tl, t0, tBible + 6); kid.breathe(tl, t0, tBible + 6); SHOW(tl, lRel, OPT(AT, s, 'rel', t0 + .8));
    // 发脾气
    kid.face(tl, tTan, 'shout'); kid.pose(tl, tTan, { ...POSE.stand(kid), a1: 140, e1: 30, a2: 130, e2: 40 }, .3); kid.hop(tl, tTan + .1, 8, 2, .14); POP(tl, T1, tTan); SHOW(tl, lTan, tTan);
    // 抢东西
    UNPOP(tl, T1, tGrab - .1); fadeOut(tl, lTan, tGrab - .1, .2); tl.to(toy, { opacity: 1, duration: .3 }, tGrab - .3); kid.pose(tl, tGrab, 'reach', .3, { a1: 70 }); tl.to(toy, { x: -60, y: -40, duration: .4 }, tGrab + .2); SHOW(tl, lGrab, tGrab);
    // 说谎：饼干藏在身后
    fadeOut(tl, [lGrab, toy], tLie - .2, .3); tl.to(ck, { opacity: 1, duration: .3 }, tLie - .2); kid.pose(tl, tLie - .1, { ...POSE.stand(kid), a2: -60, e2: 40, a1: 8, e1: 14 }, .3); kid.face(tl, tLie, 'smile'); POP(tl, T3, tLie + .1); SHOW(tl, lLie, tLie);
    // 吓一跳
    mom.face(tl, tShock, 'wow'); mom.pose(tl, tShock, { ...POSE.stand(mom), a1: 120, e1: 120, a2: 110, e2: 130, lean: -6 }, .4); POP(tl, shock, tShock + .2); mom.sweat(tl, tShock + .3, 1.6);
    // 圣经：每一个孩子都是这样
    UNPOP(tl, shock, tBible - .2); UNPOP(tl, T3, tBible - .2); fadeOut(tl, lLie, tBible - .2, .3); POP(tl, bib, tBible); SHOW(tl, lBib, tBible + .3);
    mom.pose(tl, tBible + .8, 'relax', 1.2, { head: 6 }); mom.face(tl, tBible + 1, 'content'); mom.to(tl, tBible + 1, 1.4, { hy: 4 }, 'sine.inOut'); mom.to(tl, tBible + 2.4, 1, { hy: 0 }, 'sine.inOut');
  };

  // ── 管教只能管住手：孩子伸手要抢，大人握住他的手（手停住了 ✓）→ 可是孩子胸口那颗心里，还有一只小手在抓（管不了心 ✗）
  // → 父母跪下来为孩子祷告：“求神让他乖一点”（淡）→“求神改变他的心”（金）→ 光照到孩子的心上，心里那只手松开
  A.handheart = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tEnter = Math.min(t0 - .6, OPT(AT, s, 'enter', t0 - .6)), tHeart = OPT(AT, s, 'heart', t0 + 1.6), tPray = OPT(AT, s, 'pray', tHeart + 1.8), tGood = OPT(AT, s, 'good', tPray + 1.6), tChange = OPT(AT, s, 'change', tGood + 1.6);
    ground(svg, 100, 900, GY, { a: .36 });
    const par = person(svg, { x: 380, y: GY, h: 250, op: 0, hair: true }); par.face(tl, 0, 'neutral', .01);
    const kid = person(svg, { x: 560, y: GY, h: 156, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'frown', .01);
    // 开头：父亲捧着一本育儿书在看——只要方法用对了，孩子就会自己变好？
    const book = mk('g', { opacity: 0 }, par.root); mk('path', { d: 'M-26,-16 L0,-10 L26,-16 L26,10 L0,16 L-26,10 Z M0,-10 L0,16', fill: 'rgba(20,18,14,.85)', stroke: '#e8d9b8', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, book);
    [-1, 1].forEach(k => [-4, 2].forEach(y => mk('path', { d: `M${k * 6},${y - 3} L${k * 20},${y - 6}`, stroke: 'rgba(232,217,184,.5)', 'stroke-width': 1.4 }, book))); par.hold(book, 1, 4, -6);
    const lWay = lab(svg, 500, GY + 34, '只要方法用对了，孩子就会自己变好？', { s: 24, c: '#c9d6ea' });
    const toy = toycar(svg, 720, GY, .8); hide(toy);
    const okH = OK(svg, 520, 200, 42), lHand = lab(svg, 500, GY + 34, '管教只能管得住手', { s: 24, c: '#9fd39a' });
    const cK = kid.chestAt(); const hk = heartG(svg, cK[0] + 2, cK[1] + 2, 15, { fill: 'rgba(60,40,40,.8)', c: '#e07a64' });
    const claw = pen(svg, `M${cK[0] + 2},${cK[1] + 4} l10,-6 m-10,6 l12,2 m-12,-2 l8,8`, { c: '#f0b4a0', w: 2, go: .2 }); hide(claw);
    const xH = X(svg, 640, 260, 42), lHeart = lab(svg, 500, GY + 34, '管不了心', { s: 26, c: '#e0a08c' });
    const p1 = bubble(svg, 190, 150, 230, 54, 330, 220, { t: '求神让他乖一点', s: 24, c: '#8f8270', tc: '#a9a090' }), p2 = bubble(svg, 300, 62, 250, 64, 350, 204, { t: '求神改变他的心', s: 28, c: GOLD, tc: '#f2e3c2' });
    const strike = mk('path', { d: 'M96,150 L284,150', stroke: '#a9a090', 'stroke-width': 2.2, 'stroke-linecap': 'round', opacity: 0 }, svg);
    const light = glow(svg, 590, 30, 130, { rays: 9, a: .7, ray: .2 }), beam = mk('path', { d: `M560,40 L${cK[0] - 26},${cK[1]} L${cK[0] + 30},${cK[1]} L620,40 Z`, fill: 'rgba(255,236,190,.12)', opacity: 0 }, svg);
    par.show(tl, tEnter - .3, .6); kid.show(tl, tEnter - .2, .6); tl.to(toy, { opacity: 1, duration: .5 }, tEnter - .2); par.breathe(tl, tEnter, tChange + 6); kid.breathe(tl, tEnter, tChange + 6);
    par.pose(tl, 0, 'carry', .01, { head: 14 }); tl.to(book, { opacity: 1, duration: .5 }, tEnter); SHOW(tl, lWay, tEnter + .3); par.face(tl, tEnter + .3, 'smile');
    fadeOut(tl, [lWay, book], t0 - .5, .3);
    kid.pose(tl, t0 - .3, 'reach', .4, { a1: 80 }); par.pose(tl, t0, 'reach', .4, { a1: 74, e1: 8, lean: 10 }); kid.to(tl, t0 + .4, .3, { a1: 60 }); POPT(tl, okH, t0 + .5); SHOW(tl, lHand, OPT(AT, s, 'hand', t0 + 2));
    tl.to(claw, { opacity: 1, duration: .1 }, tHeart - .1); POP(tl, hk, tHeart - .2); DRAW(tl, claw, tHeart, .5);
    tl.to(claw, { x: 4, duration: .18, yoyo: true, repeat: 9 }, tHeart + .5); POPT(tl, xH, tHeart + .3); fadeOut(tl, [lHand, okH], tHeart - .3, .3); SHOW(tl, lHeart, tHeart + .1);
    fadeOut(tl, [lHeart, xH], tPray - .3, .3); par.pose(tl, tPray - .2, 'kneelPray', .9); par.face(tl, tPray + .2, 'sleep'); kid.pose(tl, tPray, 'stand', .6); kid.face(tl, tPray, 'neutral');
    POP(tl, p1, tGood); tl.to(p1, { opacity: .62, duration: .4 }, tChange - .2); tl.to(strike, { opacity: 1, duration: .3 }, tChange - .1); POP(tl, p2, tChange);
    tl.to(light, { opacity: 1, duration: 1.4 }, tChange + .3); tl.to(beam, { opacity: 1, duration: 1.4 }, tChange + .6);
    tl.to(hk, { opacity: 0, duration: 1 }, tChange + 1.6); tl.to(claw, { opacity: 0, duration: .8 }, tChange + 1.4);
    const hk2 = heartG(svg, cK[0] + 2, cK[1] + 2, 15, { fill: 'rgba(255,226,170,.45)', c: GOLD }); tl.to(hk2, { opacity: 1, duration: 1.2 }, tChange + 1.8); kid.face(tl, tChange + 2.2, 'smile');
  };

  // 蜡烛（底在 (x, y)），火苗会跳
  const candle = (tl, par, x, y, t0, t1) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 9, y: y - 46, width: 18, height: 46, rx: 3, fill: 'rgba(246,239,224,.25)', stroke: '#f1e8d6', 'stroke-width': 2 }, g);
    const fl = mk('path', { d: `M${x},${y - 72} C${x + 9},${y - 60} ${x + 8},${y - 50} ${x},${y - 48} C${x - 8},${y - 50} ${x - 9},${y - 60} ${x},${y - 72} Z`, fill: 'rgba(255,200,120,.85)', stroke: '#ffd98a', 'stroke-width': 1.4 }, g);
    glow(g, x, y - 58, 34, { a: .8, op: 1, c0: '#fff0c0', c1: '#ffc878' });
    const n = Math.max(1, Math.round((t1 - t0) / .24)); tl.to(fl, { scaleY: 1.18, scaleX: .9, svgOrigin: `${x} ${y - 48}`, duration: .12, yoyo: true, repeat: 2 * n - 1, ease: 'sine.inOut' }, t0); return g; };

  // ── 哭着要有害的东西：婴儿伸手要桌上点着的蜡烛 → 母亲把蜡烛拿开（“不行”）→ 旁边懂事的大人也摇头 → 婴儿发怒、又哭又踢，一巴掌打在母亲手上（“啪”）
  // → 心里想：你们不听我的，我要惩罚你们！→ 那一巴掌打不疼人（母亲还在笑）→ 问题是那颗心：我的意志，你们必须服从 → 头上一顶王冠：我要做王
  A.harmful = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 430;
    const t0 = AT(s.at), tEnter = Math.min(t0 - .5, OPT(AT, s, 'enter', t0 - .5)), tHarm = OPT(AT, s, 'harm', t0 + 1.6), tWant = OPT(AT, s, 'want', tHarm + 2), tNo = OPT(AT, s, 'no', t0 + 2), tNo2 = OPT(AT, s, 'no2', tNo + 1), tRage = OPT(AT, s, 'rage', tNo2 + 2.6), tThink = OPT(AT, s, 'thought', tRage + 4),
      tSlap = OPT(AT, s, 'slap', tThink + 3.4), tWill = OPT(AT, s, 'will', tSlap + 2.2), tKing = OPT(AT, s, 'king', tWill + 3.2);
    ground(svg, 60, 940, GY, { a: .36 });
    const tab = table(svg, 610, 790, GY - 96, GY); hide(tab);
    const shelf = stroke(svg, `M770,${GY - 232} L930,${GY - 232} M790,${GY - 232} L800,${GY - 214} M910,${GY - 232} L900,${GY - 214}`, { c: '#bfae92', w: 3 }); hide(shelf);
    const cdl = candle(tl, svg, 700, GY - 96, t0 - .4, tKing + 6), cm = mover(cdl, 0, 0);
    const mat = mk('ellipse', { cx: 466, cy: GY - 14, rx: 90, ry: 10, fill: 'rgba(205,191,163,.12)', stroke: 'rgba(205,191,163,.4)', 'stroke-width': 1.4, opacity: 0 }, svg);
    const b = baby(svg, { x: 450, y: GY - 62, r: 22, rot: 62, face: 'look', op: 0 }); b.set(tl, 0, { a1: -20, a2: -30 });
    const mom = person(svg, { x: 870, y: GY, h: 246, op: 0, f: -1, dress: true, veil: true }); mom.face(tl, 0, 'smile', .01);
    const gp = person(svg, { x: 180, y: GY, h: 236, op: 0, beard: true }); gp.face(tl, 0, 'neutral', .01);
    const lWant = lab(svg, 500, GY + 34, '孩子要的，是会伤害自己的东西', { s: 22, c: '#e0b4a4' }), lHarm = lab(svg, 500, GY + 34, '这里讲的是“有害的东西”', { s: 24, c: '#e0b4a4' });
    const noB = bubble(svg, 690, 96, 130, 60, 800, 172, { t: '不行。', s: 28 }), no2B = bubble(svg, 300, 110, 150, 60, 200, 186, { t: '不能给。', s: 26 });
    const wah = bubble(svg, 600, 236, 150, 66, 492, 330, { t: '哇——！', s: 32, kind: 'shout', c: '#e0a08c', tc: '#f0b4a0' });
    const lRage = lab(svg, 500, GY + 34, '“我发怒，要打他们、损害他们”', { s: 24, c: '#f0b4a0' });
    const th = bubble(svg, 560, 120, 400, 100, 480, 330, { kind: 'think', c: '#e0a08c' });
    text(th.inner, 560, 112, '你们不听我的，', { s: 26, c: '#f0b4a0', font: 'LXGW WenKai', wt: 400, ls: '0.04em' }); const th2 = text(th.inner, 560, 148, '我就要惩罚你们！', { s: 26, c: '#f0b4a0', font: 'LXGW WenKai', wt: 400, ls: '0.04em' }); gsap.set(th2, { opacity: 0 });
    const pa = label(svg, 520, GY - 112, '啪', { s: 30, c: '#f0c2b2', wt: 700 }); gsap.set(pa, { opacity: 0 });
    const lSlap = lab(svg, 500, GY + 34, '那一巴掌，打不疼人', { s: 24, c: '#c9d6ea' }), lWill = lab(svg, 500, GY + 34, '问题是那颗心：我的意志，你们必须服从', { s: 24, c: WARM });
    const cr = crown(svg, 450, GY - 102, 1.1), lKing = lab(svg, 500, 60, '罪最深的那个根：我要做王', { s: 28, c: GOLD });
    tl.to([tab, mat, shelf], { opacity: 1, duration: .6 }, tEnter - .3); tl.to(cdl, { opacity: 1, duration: .6 }, tEnter - .3); b.show(tl, tEnter - .2, .6); mom.show(tl, tEnter - .1, .6); gp.show(tl, tEnter, .6);
    mom.breathe(tl, tEnter, tKing + 6); gp.breathe(tl, tEnter, tKing + 6);
    SHOW(tl, lHarm, tHarm); b.face(tl, tHarm, 'look'); b.to(tl, tHarm + .2, .6, { head: -14 }); fadeOut(tl, lHarm, tWant - .3, .3);
    b.to(tl, tWant, .5, { a1: -70, a2: -60, head: -10 }); b.face(tl, tWant + .1, 'talk'); SHOW(tl, lWant, tWant + .1);
    // 父母不给：母亲把蜡烛放到高处
    mom.walk(tl, tNo - .9, 790, .7, { stride: 40 }); mom.pose(tl, tNo - .2, 'reach', .3, { a1: 74 }); cm.to(tl, tNo + .1, .9, { x: 130, y: -136 }, 'power2.inOut');
    mom.pose(tl, tNo + .2, 'reachUp', .7); POP(tl, noB, tNo + .3); mom.pose(tl, tNo + 1.1, 'stand', .5);
    gp.nod(tl, tNo2, 3, 12, .18); POP(tl, no2B, tNo2 + .1);
    // 发怒
    UNPOP(tl, noB, tRage - .2); UNPOP(tl, no2B, tRage - .2); fadeOut(tl, lWant, tRage - .3, .3);
    b.face(tl, tRage, 'shout'); b.flail(tl, tRage, tKing - tRage + 4, 1.3, 3.4); b.shakeBody(tl, tRage, tKing - tRage + 4, 1); b.tears(tl, tRage + .3, 3); POP(tl, wah, tRage + .2); SHOW(tl, lRage, tRage + .1);
    UNPOP(tl, wah, tThink - .3); POP(tl, th, tThink); tl.to(th2, { opacity: 1, duration: .3 }, OPT(AT, s, 'punish', tThink + 1)); mom.face(tl, tThink, 'worry'); gp.face(tl, tThink, 'worry');
    // 一巴掌：母亲弯下腰哄他，他一巴掌打在母亲手上
    fadeOut(tl, lRage, tSlap - .3, .3); UNPOP(tl, th, tSlap - .4); mom.walk(tl, tSlap - 1.3, 590, .8, { stride: 40 }); mom.pose(tl, tSlap - .45, 'reach', .4, { a1: 110, e1: 36, lean: 22, head: 14 });
    tl.fromTo(pa, { opacity: 0, scale: .5, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1.2, duration: .2, immediateRender: false }, tSlap + .1); tl.to(pa, { opacity: 0, duration: .5 }, tSlap + .8);
    mom.face(tl, tSlap + .4, 'smile'); SHOW(tl, lSlap, tSlap + .2);
    fadeOut(tl, lSlap, tWill - .3, .3); SHOW(tl, lWill, tWill); mom.pose(tl, tWill, 'stand', .6);
    POP(tl, cr, tKing); SHOW(tl, lKing, tKing + .1); tl.to(cr, { y: -4, duration: .5, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tKing + .6);
  };

  // ── 弯向自己：一个人站在中间，上面是光，两边是别人 → 心本来向外、向上：金色箭头朝上（朝着神）、朝两边（朝着别人）
  // → 罪让心弯回来：箭头一根根弯回胸口，人也弓起背、低下头，只朝着自己（incurvatus in se）
  A.incurvatus = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 430;
    const t0 = AT(s.at), tEnter = Math.min(t0 - .5, OPT(AT, s, 'enter', t0 - .5)), tLu = OPT(AT, s, 'luther', tEnter + 1), tUp = OPT(AT, s, 'up', t0 + 1), tGod = OPT(AT, s, 'god', tUp + .8), tOth = OPT(AT, s, 'others', tGod + 1), tBend = OPT(AT, s, 'bend', tOth + 1.4), tSelf = OPT(AT, s, 'self', tBend + 1.6);
    ground(svg, 120, 880, GY, { a: .36 });
    const me = person(svg, { x: 500, y: GY, h: 240, op: 0 }); me.face(tl, 0, 'smile', .01);
    const l = person(svg, { x: 220, y: GY, h: 220, op: .0, dress: true }), r = person(svg, { x: 780, y: GY, h: 226, op: 0, f: -1, hair: true });
    const light = glow(svg, 500, 10, 130, { rays: 10, a: .7, ray: .22 });
    const c = me.chestAt(), hM = heartG(svg, c[0], c[1] + 4, 14);
    const mk3 = (d, tip, col) => { const g = pen(svg, d, { c: col, w: 3, go: .35 }), t = pen(svg, tipD(tip, 14), { c: col, w: 3, go: .35 }); hide(g, t); return [g, t]; };
    const aUp = mk3(`M${c[0]},${c[1] - 14} L${c[0]},${c[1] - 150}`, [c[0], c[1] - 150, -Math.PI / 2], GOLD);
    const aL = mk3(`M${c[0] - 14},${c[1]} L${c[0] - 180},${c[1] + 10}`, [c[0] - 180, c[1] + 10, Math.PI - .06], GOLD);
    const aR = mk3(`M${c[0] + 14},${c[1]} L${c[0] + 180},${c[1] + 10}`, [c[0] + 180, c[1] + 10, .06], GOLD);
    const bUp = mk3(`M${c[0]},${c[1] - 14} C${c[0]},${c[1] - 120} ${c[0] + 70},${c[1] - 110} ${c[0] + 50},${c[1] - 40} Q${c[0] + 40},${c[1] - 10} ${c[0] + 18},${c[1] - 4}`, [c[0] + 18, c[1] - 4, Math.PI * 1.05], '#e0a08c');
    const bL = mk3(`M${c[0] - 14},${c[1]} C${c[0] - 130},${c[1] - 30} ${c[0] - 120},${c[1] + 70} ${c[0] - 40},${c[1] + 40} Q${c[0] - 20},${c[1] + 30} ${c[0] - 14},${c[1] + 14}`, [c[0] - 14, c[1] + 14, -Math.PI / 2.4], '#e0a08c');
    const bR = mk3(`M${c[0] + 14},${c[1]} C${c[0] + 130},${c[1] - 30} ${c[0] + 120},${c[1] + 70} ${c[0] + 40},${c[1] + 40} Q${c[0] + 20},${c[1] + 30} ${c[0] + 14},${c[1] + 14}`, [c[0] + 14, c[1] + 14, -Math.PI / 1.7], '#e0a08c');
    const lOut = lab(svg, 500, GY + 34, '心本应该：向外、向上', { s: 24, c: GOLD }), lGod = lab(svg, 640, 90, '朝着神', { s: 24, c: GOLD }), lOth = lab(svg, 362, 320, '朝着别人', { s: 22, c: GOLD }), lLu = lab(svg, 500, 60, '马丁·路德：罪就是人“弯向自己”', { s: 24, c: '#e8d9b8' });
    const lBend = lab(svg, 500, GY + 34, '罪让人的心弯了回来，只朝着自己', { s: 24, c: '#e0a08c' }), lLat = lab(svg, 500, 60, 'incurvatus in se · 弯向自己', { s: 24, c: '#e8d9b8' });
    me.show(tl, tEnter - .3, .6); l.show(tl, tEnter - .2, .6); r.show(tl, tEnter - .1, .6); [me, l, r].forEach(p => p.breathe(tl, tEnter, tSelf + 6)); POP(tl, hM, t0 + .2); SHOW(tl, lOut, t0 + .1);
    SHOW(tl, lLu, tLu); fadeOut(tl, lLu, tGod - .5, .4);
    const draw3 = ([g, t], tt, d = .6) => { tl.set([g, t], { opacity: 1 }, tt); DRAW(tl, g, tt, d); DRAW(tl, t, tt + d - .1, .3); };
    draw3(aUp, tUp); tl.to(light, { opacity: 1, duration: 1 }, tGod - .3); SHOW(tl, lGod, tGod); draw3(aL, tOth); draw3(aR, tOth + .1); SHOW(tl, lOth, tOth + .2); l.face(tl, tOth + .3, 'smile'); r.face(tl, tOth + .3, 'smile');
    [aUp, aL, aR].forEach(([g, t]) => fadeOut(tl, [g, t], tBend - .1, .5)); fadeOut(tl, [lGod, lOth, lOut], tBend - .2, .4);
    draw3(bUp, tBend + .2, .9); draw3(bL, tBend + .35, .9); draw3(bR, tBend + .5, .9); SHOW(tl, lBend, tBend + .1);
    me.to(tl, tBend + .3, 1.6, { curv: 34, lean: 16, head: 30, a1: 30, e1: 110, a2: 36, e2: 104 }); me.face(tl, tBend + .6, 'sad');
    tl.to(light, { opacity: .35, duration: 1.2 }, tSelf); l.face(tl, tSelf, 'sad'); r.face(tl, tSelf, 'sad'); SHOW(tl, lLat, tSelf + .1);
  };

  // 一棵橄榄树（剪影）
  const olive = (par, x, gy, s = 1) => { const g = mk('g', {}, par);
    mk('path', { d: `M${x},${gy} Q${x - 6 * s},${gy - 50 * s} ${x + 4 * s},${gy - 90 * s} M${x + 2 * s},${gy - 70 * s} Q${x + 30 * s},${gy - 90 * s} ${x + 40 * s},${gy - 110 * s}`, stroke: '#6f665a', 'stroke-width': 5 * s, fill: 'none', 'stroke-linecap': 'round' }, g);
    [[0, -120, 46], [-34, -100, 34], [38, -112, 36], [10, -146, 30]].forEach(([dx, dy, r]) => mk('circle', { cx: x + dx * s, cy: gy + dy * s, r: r * s, fill: 'rgba(110,120,96,.22)', stroke: 'rgba(150,160,130,.5)', 'stroke-width': 1.6 }, g)); return g; };

  // ── 照我的意思 / 不要照我的意思：左边，头戴小王冠的婴儿喊“照我的意思！”；右边，客西马尼园的夜里（橄榄树、月光），一块石头旁边一团安静的光：
  // “不要照我的意思，只要照你的意思”（耶稣只画成光）
  A.mywill = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 430;
    const t0 = AT(s.at), tPray = OPT(AT, s, 'pray', t0 + 1.4), tBaby = OPT(AT, s, 'baby', tPray + 4), tJesus = OPT(AT, s, 'jesus', tBaby + 1.8);
    ground(svg, 40, 460, GY, { a: .36 }); ground(svg, 540, 960, GY, { a: .36 });
    stroke(svg, `M500,80 L500,${GY}`, { c: '#8f8270', w: 1.4, op: .4 });
    const night = mk('g', { opacity: 0 }, svg);
    olive(night, 600, GY, 1); olive(night, 900, GY, .9); mk('path', { d: `M700,${GY} Q720,${GY - 60} 790,${GY - 56} Q850,${GY - 50} 860,${GY} Z`, fill: 'rgba(90,84,76,.6)', stroke: '#8f8270', 'stroke-width': 2 }, night);
    const mo = mk('path', { d: 'M884,50 A26,26 0 1 0 884,102 A20,20 0 1 1 884,50 Z', fill: 'rgba(240,226,180,.7)' }, night);
    const jl = glow(svg, 750, GY - 110, 80, { a: .85, rays: 8, ray: .18 });
    const lG = lab(svg, 750, 70, '客西马尼园', { s: 24, c: '#c9d6ea' });
    const jsay = bubble(svg, 730, 190, 360, 96, 750, 290, { c: GOLD });
    text(jsay.inner, 730, 182, '“不要成就我的意思，', { s: 24, c: '#f2e3c2', font: 'LXGW WenKai', wt: 400, ls: '0.03em' }); const js2 = text(jsay.inner, 730, 216, '只要成就你的意思。”', { s: 24, c: '#f2e3c2', font: 'LXGW WenKai', wt: 400, ls: '0.03em' }); gsap.set(js2, { opacity: 0 });
    const b = baby(svg, { x: 220, y: GY - 76, r: 24, rot: 70, face: 'shout', op: 0 }); const cr = crown(svg, 222, GY - 110, 1);
    const bsay = bubble(svg, 250, 196, 230, 70, 240, 280, { t: '照着我的意思！', s: 28, kind: 'shout', c: '#e0a08c', tc: '#f0b4a0' });
    const lB = lab(svg, 250, GY + 34, '婴儿说：照着我的意思', { s: 24, c: '#f0b4a0' }), lJ = lab(svg, 750, GY + 34, '耶稣说：不要照着我的意思', { s: 24, c: GOLD });
    tl.to(night, { opacity: 1, duration: 1 }, t0 - .4); SHOW(tl, lG, t0 + 1); tl.to(jl, { opacity: 1, duration: 1.6 }, t0 + .4); POP(tl, jsay, tPray); tl.to(js2, { opacity: 1, duration: .3 }, OPT(AT, s, 'yours', tPray + 1.4));
    // 左边先放一个淡淡的婴儿（上一段讲的那个“我要做王”的心），讲到“婴儿说”时才亮起来
    b.fade(tl, t0 + .2, .26, 1); tl.to(cr, { opacity: .26, duration: 1 }, t0 + .2); b.fade(tl, tBaby - .5, 1, .5); tl.to(cr, { opacity: 1, duration: .5 }, tBaby - .4); b.flail(tl, tBaby, tJesus - tBaby + 4, 1, 3); POP(tl, bsay, tBaby + .8); SHOW(tl, lB, tBaby + .1);
    SHOW(tl, lJ, tJesus); tl.to(jsay, { scale: 1.05, svgOrigin: '750 290', duration: .6, yoyo: true, repeat: 1 }, tJesus + .1); tl.to([b.outer, cr, bsay], { opacity: .5, duration: 1 }, tJesus + 1.2);
  };

  // 小猫 / 小狮子 / 大狮子（侧面，朝右）：底在 (0, 0)，s 是大小；mane = 鬃毛
  const feline = (par, s = 1, o = {}) => { const g = mk('g', {}, par), c = o.c || '#e8c48a', w = Math.max(2, 2.6 * s);
    const S = { stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    const hr = (o.head || 16) * s, bx = 0, by = -26 * s, hx = 34 * s, hy = -40 * s;
    mk('path', { ...S, fill: 'none', d: `M${-30 * s},${-28 * s} Q${-52 * s},${-38 * s} ${-50 * s},${-62 * s}` + (o.mane ? ` m0,0 l-5,-4 l6,-2 l-2,-6` : '') }, g);   // 尾巴
    mk('path', { ...S, fill: 'none', d: `M${-22 * s},${-14 * s} L${-26 * s},0 M${-10 * s},${-14 * s} L${-8 * s},0 M${14 * s},${-14 * s} L${12 * s},0 M${24 * s},${-14 * s} L${28 * s},0` }, g);   // 腿
    mk('ellipse', { ...S, cx: bx, cy: by, rx: 34 * s, ry: 15 * s, fill: rgba(c, .16) }, g);
    if (o.mane) { let d = ''; const k = 14; for (let i = 0; i <= k; i++) { const a = i / k * Math.PI * 2, r = (i % 2 ? 1.5 : 1.85) * hr; d += (i ? ' L' : 'M') + `${n1(hx + r * Math.cos(a))},${n1(hy + r * Math.sin(a))}`; } mk('path', { ...S, d: d + ' Z', fill: rgba(o.mc || '#c99b4e', .3), stroke: o.mc || '#c99b4e' }, g); }
    const head = mk('g', {}, g);
    mk('circle', { ...S, cx: hx, cy: hy, r: hr, fill: 'rgba(20,18,20,.9)' }, head);
    const ear = o.cat ? `M${hx - hr * .7},${hy - hr * .55} L${hx - hr * .5},${hy - hr * 1.45} L${hx - hr * .05},${hy - hr * .95} M${hx + hr * .2},${hy - hr * .95} L${hx + hr * .62},${hy - hr * 1.45} L${hx + hr * .78},${hy - hr * .5}`
      : `M${hx - hr * .75},${hy - hr * .6} q${-hr * .1},${-hr * .6} ${hr * .45},${-hr * .48} M${hx + hr * .3},${hy - hr * .9} q${hr * .5},${-hr * .3} ${hr * .5},${hr * .3}`;
    mk('path', { ...S, d: ear, fill: rgba(c, .2) }, head);
    mk('circle', { cx: hx + hr * .1, cy: hy - hr * .1, r: Math.max(1.6, hr * .13), fill: c }, head); mk('circle', { cx: hx + hr * .62, cy: hy - hr * .1, r: Math.max(1.6, hr * .13), fill: c }, head);
    const mouth = mk('path', { ...S, 'stroke-width': w * .8, fill: 'none', d: `M${hx + hr * .2},${hy + hr * .35} q${hr * .18},${hr * .2} ${hr * .36},0 q${hr * .18},${hr * .2} ${hr * .36},0` }, head);
    const roar = o.mane ? mk('ellipse', { cx: hx + hr * .42, cy: hy + hr * .42, rx: hr * .34, ry: hr * .3, fill: 'rgba(80,20,20,.9)', stroke: c, 'stroke-width': w * .8, opacity: 0 }, head) : null;
    g._head = head; g._roar = roar; g._mouth = mouth; g._hc = [hx, hy]; return g; };

  // ── 小狮子：草地上一只毛茸茸的小狮子打滚，旁边一只小猫，一样可爱（心飘起来）→ 可是没有人会说狮子是温顺的动物：后面慢慢浮出一只大狮子，张嘴一吼
  // → 小狮子可爱，是因为它还小
  A.lioncub = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 410;
    const t0 = AT(s.at), tRoll = OPT(AT, s, 'roll', t0 + 1.4), tKit = OPT(AT, s, 'kitten', tRoll + 1.6), tTame = OPT(AT, s, 'tame', tKit + 2), tSmall = OPT(AT, s, 'small', tTame + 2.2);
    ground(svg, 60, 940, GY, { a: .4, c: '#9fb88a' });
    const grass = mk('g', { opacity: 0 }, svg); for (let i = 0; i < 40; i++) { const x = 80 + i * 21 + (i % 3) * 4; mk('path', { d: `M${x},${GY} q2,-10 -2,-${14 + (i % 4) * 4} M${x + 6},${GY} q-1,-8 3,-${10 + (i % 3) * 4}`, stroke: 'rgba(159,184,138,.55)', 'stroke-width': 1.6, fill: 'none' }, grass); }
    const big = mk('g', { opacity: 0 }, svg); const bigL = feline(big, 3.4, { mane: true, head: 17, c: '#d8b070' }); gsap.set(big, { x: 700, y: GY });
    const cubG = mk('g', { opacity: 0 }, svg), cubIn = mk('g', { transform: 'translate(0,42)' }, cubG), cub = feline(cubIn, 1.6, { head: 18, c: '#ecc890' }), cm = mover(cubG, 350, GY - 42);
    const kitG = mk('g', { opacity: 0 }, svg); feline(kitG, 1.3, { cat: true, head: 15, c: '#cdbfa3' }); mover(kitG, 530, GY);
    const lCub = lab(svg, 440, GY + 36, '毛茸茸的小狮子，在草地上打滚', { s: 22, c: WARM }), lKit = lab(svg, 440, GY + 36, '跟小猫一样可爱', { s: 24, c: '#f3c9b8' });
    const lTame = lab(svg, 300, 90, '可是没有人会说：狮子是温顺的动物', { s: 24, c: '#e0b4a4' }), lSmall = lab(svg, 440, GY + 36, '小狮子可爱，是因为它还小', { s: 26, c: GOLD });
    const roarFx = mk('g', { opacity: 0 }, svg); [0, 1, 2].forEach(i => mk('path', { d: `M${700 + 150 + i * 22},${GY - 160 - i * 10} q14,24 0,48`, stroke: '#e0b4a4', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, roarFx));
    tl.to(grass, { opacity: 1, duration: .8 }, t0 - .5); tl.to(cubG, { opacity: 1, duration: .6 }, t0 - .3); SHOW(tl, lCub, OPT(AT, s, 'fluffy', t0 + 1));
    // 打滚：转一整圈，弹两下
    [tRoll - .4, tRoll + 1.2].forEach((tt, i) => { cm.to(tl, tt, .9, { r: -360 * (i + 1), x: 350 + (i ? -20 : 30) }, 'sine.inOut'); tl.to(cm.st, { y: GY - 42 - 24, duration: .45, yoyo: true, repeat: 1, ease: 'sine.out', onUpdate: cm.draw }, tt); });
    tl.to(kitG, { opacity: 1, duration: .6 }, tKit - .4); fadeOut(tl, lCub, tKit - .3, .3); SHOW(tl, lKit, tKit); hearts(tl, svg, 430, GY - 124, tKit + .2, 3, { s: 11 });
    tl.to(cub._head, { rotation: -14, svgOrigin: `${cub._hc[0]} ${cub._hc[1]}`, duration: .4, yoyo: true, repeat: 3 }, tKit + .3);
    fadeOut(tl, lKit, tTame - .3, .3); tl.to(big, { opacity: .85, duration: 1.4 }, tTame - .2); SHOW(tl, lTame, tTame + .1);
    tl.to(bigL._mouth, { opacity: 0, duration: .2 }, tTame + 1.1); tl.to(bigL._roar, { opacity: 1, duration: .2 }, tTame + 1.1); tl.to(roarFx, { opacity: 1, duration: .3 }, tTame + 1.2); tl.to(roarFx, { opacity: 0, duration: .6 }, tTame + 2.3);
    tl.to(cubG, { opacity: .9, duration: .2 }, tTame + 1.2);
    tl.to(big, { opacity: .3, duration: 1 }, tSmall - .2); fadeOut(tl, lTame, tSmall - .3, .3); SHOW(tl, lSmall, tSmall); cm.to(tl, tSmall + .2, .8, { sc: 1.12 }, 'sine.inOut');
  };

  // ── 还没有结出罪的果子，心里已经有罪的种子：左边一棵小苗，上面什么果子都没有 → 剖开看，土里有一颗暗色的种子（它会长成什么？）
  // → 右边淡淡地浮出它长大以后的样子：一棵结满暗色果子的树
  A.seedfruit = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), SY = 300;
    const t0 = AT(s.at), tSeed = OPT(AT, s, 'seed', t0 + 3), tEnter = Math.min(t0 - .6, OPT(AT, s, 'enter', t0 - .6));
    const soil = mk('path', { d: `M120,${SY} L880,${SY} L880,440 L120,440 Z`, fill: 'rgba(106,80,64,.22)', opacity: 0 }, svg); ground(svg, 100, 900, SY, { a: .42, c: '#bfa07a' });
    // 土里撒一些小石子，看得出是土
    const peb = mk('g', { opacity: 0 }, svg); for (let k = 0; k < 34; k++) { const x = 140 + ((k * 197) % 720), y = SY + 14 + ((k * 61) % 118); mk('ellipse', { cx: x, cy: y, rx: 2 + (k % 3), ry: 1.4 + (k % 2), fill: 'rgba(191,160,122,.2)' }, peb); }
    // 开头：加尔文《基督教要义》
    const bk = mk('g', { opacity: 0 }, svg); mk('path', { d: 'M444,104 L556,104 L556,236 L444,236 Z', fill: 'rgba(40,30,22,.85)', stroke: GOLD, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, bk);
    mk('path', { d: 'M458,104 L458,236 M472,128 L542,128 M472,212 L542,212', stroke: rgba(GOLD, .6), 'stroke-width': 1.6 }, bk); label(bk, 507, 182, '要义', { s: 28, c: GOLD, font: 'Noto Serif SC', wt: 700 });
    const lCal = lab(svg, 500, 272, '加尔文《基督教要义》', { s: 24, c: WARM });
    const sap = sprout(svg, 330, SY, 64); gsap.set(sap, { opacity: 0 });
    const lNo = lab(svg, 330, 150, '还没有结出罪的果子', { s: 24, c: '#c9d6ea' });
    const seedG = mk('g', { opacity: 0 }, svg); glow(seedG, 330, 380, 40, { a: .9, op: 1, c0: '#3a2426', c1: '#4a3032' }); seedE(seedG, 330, 380, { rx: 11, ry: 7, fill: 'rgba(60,36,36,.95)', c: '#e07a64', r: -20 });
    const root = pen(svg, `M330,${SY} L330,372`, { c: '#9a8a70', w: 2, go: .1 }); hide(root);
    const lSeed = lab(svg, 330, 434, '心里，已经有罪的种子了', { s: 24, c: '#e0a08c' });
    const tree = mk('g', { opacity: 0 }, svg);
    mk('path', { d: `M690,${SY} Q684,${SY - 80} 692,${SY - 140} M690,${SY - 100} Q650,${SY - 140} 630,${SY - 170} M692,${SY - 120} Q730,${SY - 160} 760,${SY - 180}`, stroke: '#8f8270', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, tree);
    [[690, SY - 190, 80], [630, SY - 170, 54], [760, SY - 176, 58]].forEach(([x, y, r]) => mk('circle', { cx: x, cy: y, r, fill: 'rgba(100,110,90,.16)', stroke: 'rgba(150,160,130,.4)', 'stroke-width': 1.6 }, tree));
    [[650, 120], [700, 100], [740, 130], [620, 150], [770, 160], [690, 150], [720, 175], [660, 180]].forEach(([x, y]) => { mk('circle', { cx: x, cy: y, r: 9, fill: 'rgba(90,40,40,.85)', stroke: '#c07060', 'stroke-width': 1.6 }, tree); });
    const arrow = pen(svg, 'M420,250 Q520,200 600,210', { c: '#8f8270', w: 2, go: .1 }); gsap.set(arrow._p, { strokeDasharray: '6 8' }); hide(arrow);
    const lTree = lab(svg, 700, 34, '长大以后', { s: 22, c: '#b5aa96' });
    tl.to([soil, peb], { opacity: 1, duration: .8 }, tEnter - .3); tl.to(bk, { opacity: 1, duration: .7 }, tEnter); SHOW(tl, lCal, tEnter + .3); fadeOut(tl, [bk, lCal], t0 - .6, .5);
    tl.to(sap, { opacity: 1, duration: .8 }, t0 - .2); SHOW(tl, lNo, t0 + .2);
    tl.to(sap, { rotation: 4, svgOrigin: `330 ${SY}`, duration: 1.4, yoyo: true, repeat: 5, ease: 'sine.inOut' }, t0);
    tl.set(root, { opacity: 1 }, tSeed - .2); DRAW(tl, root, tSeed - .2, .6); tl.to(seedG, { opacity: 1, duration: 1 }, tSeed); SHOW(tl, lSeed, tSeed + .2);
    tl.set(arrow, { opacity: 1 }, tSeed + 1.6); DRAW(tl, arrow, tSeed + 1.6, .8); tl.to(tree, { opacity: .75, duration: 1.6 }, tSeed + 2); SHOW(tl, lTree, tSeed + 2.2);
  };

  // ── 只能接受：一个孩子仰着头、张开空空的两只手 → 他什么都给不出来（手里空的）→ 上面的光里落下一份礼物，正好落进他手里 → 天国，就是要这样来接受的
  A.receive = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tNo = OPT(AT, s, 'nothing', t0 + 2.4), tTake = OPT(AT, s, 'take', tNo + 1.6), tKing = OPT(AT, s, 'kingdom', tTake + 1.4);
    ground(svg, 200, 800, GY, { a: .36 });
    const kid = person(svg, { x: 500, y: GY, h: 178, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'look', .01);
    const light = glow(svg, 500, 20, 150, { rays: 10, a: .75, ray: .22 });
    const gift = GIFT(svg, 500, 40, 1.35); const gm = mover(gift, 500, 40); hide(gift);
    const lHum = lab(svg, 500, GY + 34, '耶稣夸的，是小孩子谦卑、依靠', { s: 24, c: WARM }), lNo = lab(svg, 500, GY + 34, '什么都给不出来', { s: 24, c: '#c9d6ea' }), lTake = lab(svg, 500, GY + 34, '只能接受', { s: 26, c: GOLD });
    const lKing = lab(svg, 500, GY + 34, '天国要的，就是这样来接受的', { s: 28, c: GOLD });
    kid.show(tl, t0 - .3, .6); kid.breathe(tl, t0, tKing + 6); SHOW(tl, lHum, t0); tl.to(light, { opacity: .8, duration: 1.4 }, t0 + .2);
    kid.pose(tl, t0 + .4, { ...POSE.stand(kid), a1: 120, e1: -20, a2: 112, e2: -24, head: -22 }, .8);
    fadeOut(tl, lHum, tNo - .3, .3); SHOW(tl, lNo, tNo); kid.face(tl, tNo + .2, 'neutral'); kid.nod(tl, tNo + .4, 1, 8);
    fadeOut(tl, lNo, tTake - .3, .3); SHOW(tl, lTake, tTake);
    const hand = kid.handAt(); tl.set(gift, { opacity: 1 }, tTake - .4); gm.set(tl, tTake - .4, { x: 500, y: 40 }); gm.to(tl, tTake - .4, 1.6, { x: hand[0] - 8, y: hand[1] - 24 }, 'power1.inOut');
    sparkle(tl, svg, hand[0] - 2, hand[1] - 24, tTake + 1.2, { r: 40 }); kid.face(tl, tTake + 1.2, 'happy'); kid.hop(tl, tTake + 1.3, 6, 1, .2);
    fadeOut(tl, lTake, tKing - .3, .3); SHOW(tl, lKing, tKing); tl.to(light, { opacity: 1, duration: .8 }, tKing);
  };

  // ── 从不洁净的根里，长不出洁净的枝子：土里一团暗色的根 → 往上长出的枝子也是暗的；想要一根洁净的枝子（亮的）——长不出来 ✗
  A.rootbranch = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), SY = 300;
    const t0 = AT(s.at), tBr = OPT(AT, s, 'branch', t0 + 2), tEnter = Math.min(t0 - .6, OPT(AT, s, 'enter', t0 - .6)), tSame = OPT(AT, s, 'same', tEnter + 1.2);
    // 开头：两本译本，字句不一样，意思相通
    const card = (x, t1, t2) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 96, y: 96, width: 192, height: 104, rx: 10, fill: 'rgba(20,18,14,.8)', stroke: '#cdbfa3', 'stroke-width': 2 }, g);
      label(g, x, 138, t1, { s: 24, c: '#e8d9b8' }); label(g, x, 176, t2, { s: 20, c: '#b5aa96' }); return g; };
    const cA = card(320, '拉丁文圣经', '约伯记十四章'), cB = card(680, '和合本', '约伯记十四章'), eq = label(svg, 500, 162, '≈', { s: 44, c: GOLD }); gsap.set(eq, { opacity: 0 });
    const lSame = lab(svg, 500, 250, '字句不太一样，意思是相通的', { s: 24, c: WARM });
    const soil = mk('path', { d: `M180,${SY} L820,${SY} L820,450 L180,450 Z`, fill: 'rgba(106,80,64,.2)', opacity: 0 }, svg); ground(svg, 160, 840, SY, { a: .42, c: '#bfa07a' });
    const roots = pen(svg, `M500,${SY} Q490,340 450,380 M500,${SY} Q512,350 560,392 M500,${SY + 10} Q470,330 400,344 M500,${SY + 8} Q540,330 610,340 M455,375 Q440,400 420,420 M556,390 Q580,410 600,426`, { c: '#6a4a40', w: 4, go: .3 }); hide(roots);
    const rdark = glow(svg, 500, 370, 120, { a: .85, c0: '#2a1c1e', c1: '#3a2a2c' });
    const trunk = pen(svg, `M500,${SY} Q496,240 500,180 M500,232 Q450,200 420,150 M500,206 Q556,170 590,128 M500,186 Q490,140 470,108`, { c: '#7a6a60', w: 4, go: .2 }); hide(trunk);
    const leaves = mk('g', { opacity: 0 }, svg); [[420, 140], [590, 118], [470, 98], [520, 150], [446, 176]].forEach(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 18, ry: 9, fill: 'rgba(80,70,64,.5)', stroke: '#7a6a60', 'stroke-width': 1.6, transform: `rotate(${(x % 50) - 25} ${x} ${y})` }, leaves));
    const want = pen(svg, `M500,180 Q540,120 620,96`, { c: '#f2e3c2', w: 3, go: .5 }); gsap.set(want._p, { strokeDasharray: '7 7' }); hide(want); const xW = X(svg, 650, 100, 44);
    const lRoot = lab(svg, 500, 440, '不洁净的根', { s: 24, c: '#e0a08c' }), lBr = lab(svg, 500, 60, '长不出洁净的枝子来', { s: 26, c: WARM });
    tl.to(cA, { opacity: 1, duration: .6 }, tEnter - .2); tl.to(cB, { opacity: 1, duration: .6 }, tEnter + .2); POPT(tl, eq, tSame); SHOW(tl, lSame, tSame + .1); fadeOut(tl, [cA, cB, eq, lSame], t0 - .5, .4);
    tl.to(soil, { opacity: 1, duration: .8 }, tEnter); tl.set(roots, { opacity: 1 }, t0 - .2); DRAW(tl, roots, t0 - .2, 1.2); tl.to(rdark, { opacity: 1, duration: 1.2 }, t0 + .3); SHOW(tl, lRoot, t0 + .3);
    tl.set(trunk, { opacity: 1 }, tBr - .3); DRAW(tl, trunk, tBr - .3, 1.4); tl.to(leaves, { opacity: 1, duration: 1 }, tBr + .9); SHOW(tl, lBr, tBr + .2);
    tl.set(want, { opacity: 1 }, tBr + 1.1); DRAW(tl, want, tBr + 1.1, .5); POPT(tl, xW, tBr + 1.6); tl.to(want, { opacity: .3, duration: .5 }, tBr + 1.9);
  };

  // ── 长大只能把罪藏得更好：小孩手里攥着一团暗的东西，明明白白地抢 → 长成大人，那团暗的东西背到身后，脸上笑着（藏得更好）
  // → 只有重生：上面的光照下来，他胸口那个弯回自己的箭头翻转过来，朝上、朝外（金色），身后那团暗的散掉
  A.grownhide = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tGrow = OPT(AT, s, 'grow', t0 + 2.6), tHide = OPT(AT, s, 'hide', tGrow + 1.6), tReborn = OPT(AT, s, 'reborn', tHide + 1.6), tFlip = OPT(AT, s, 'flip', tReborn + 1.8);
    ground(svg, 160, 840, GY, { a: .36 });
    const kid = person(svg, { x: 470, y: GY, h: 132, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'frown', .01);
    const man = person(svg, { x: 470, y: GY, h: 250, op: 0, hair: true }); man.face(tl, 0, 'grin', .01);
    const blobK = glow(kid.root, 0, 0, 16, { a: .95, c0: '#2a1c1e', c1: '#3a2a2c', op: 1 }); gsap.set(blobK, { opacity: 0 }); kid.pose(tl, 0, 'stand', .01, { a1: 90, e1: 10 }); kid.hold(blobK, 1, 6, 0);
    const blobM = glow(man.root, 0, 0, 20, { a: .95, c0: '#2a1c1e', c1: '#3a2a2c', op: 1 }); gsap.set(blobM, { opacity: 0 }); man.pose(tl, 0, 'stand', .01, { a2: -64, e2: 40 }); man.hold(blobM, 2, -4, 4);
    const c = man.chestAt();
    const inA = pen(svg, `M${c[0]},${c[1] - 8} C${c[0]},${c[1] - 90} ${c[0] + 64},${c[1] - 84} ${c[0] + 48},${c[1] - 28} Q${c[0] + 40},${c[1] + 2} ${c[0] + 16},${c[1] + 2}`, { c: '#e0a08c', w: 2.8, go: .3 }), inT = pen(svg, tipD([c[0] + 16, c[1] + 2, Math.PI * 1.03], 12), { c: '#e0a08c', w: 2.8, go: .3 });
    const upA = pen(svg, `M${c[0]},${c[1] - 8} L${c[0]},${c[1] - 120}`, { c: GOLD, w: 3, go: .4 }), upT = pen(svg, tipD([c[0], c[1] - 120, -Math.PI / 2], 13), { c: GOLD, w: 3, go: .4 });
    const outA = pen(svg, `M${c[0] + 8},${c[1]} L${c[0] + 150},${c[1] - 30}`, { c: GOLD, w: 3, go: .4 }), outT = pen(svg, tipD([c[0] + 150, c[1] - 30, Math.atan2(-30, 142)], 13), { c: GOLD, w: 3, go: .4 });
    hide(inA, inT, upA, upT, outA, outT);
    const light = glow(svg, 470, 10, 150, { rays: 10, a: .75, ray: .22 });
    const lNeed = lab(svg, 470, GY + 34, '需要的不只是长大，而是重生', { s: 24, c: WARM }), lHide = lab(svg, 470, GY + 34, '长大，只能让我们学会把罪藏得更好', { s: 24, c: '#e0b4a4' });
    const lFlip = lab(svg, 470, GY + 34, '只有重生，才能把心从“弯向自己”翻转过来', { s: 24, c: GOLD });
    kid.show(tl, t0 - .3, .6); tl.to(blobK, { opacity: 1, duration: .5 }, t0); kid.breathe(tl, t0, tGrow + 1); SHOW(tl, lNeed, t0 + .1); kid.face(tl, t0 + .4, 'shout');
    kid.to(tl, tGrow - .2, 1.2, { sc: 1.6 }, 'sine.inOut'); kid.fade(tl, tGrow + .6, 0, .5); man.show(tl, tGrow + .6, .6); tl.to(blobM, { opacity: 1, duration: .5 }, tGrow + .7); man.breathe(tl, tGrow + .6, tFlip + 6);
    fadeOut(tl, lNeed, tHide - .3, .3); SHOW(tl, lHide, tHide); tl.set([inA, inT], { opacity: 1 }, tHide + .2); DRAW(tl, inA, tHide + .2, .8); DRAW(tl, inT, tHide + .9, .3);
    tl.to(light, { opacity: 1, duration: 1.4 }, tReborn - .2); man.face(tl, tReborn + .2, 'look');
    fadeOut(tl, [inA, inT], tFlip, .5); tl.set([upA, upT, outA, outT], { opacity: 1 }, tFlip + .2); DRAW(tl, upA, tFlip + .2, .7); DRAW(tl, upT, tFlip + .8, .3); DRAW(tl, outA, tFlip + .4, .7); DRAW(tl, outT, tFlip + 1, .3);
    tl.to(blobM, { opacity: 0, scale: 1.8, transformOrigin: '50% 50%', duration: 1.4 }, tFlip + .4); man.pose(tl, tFlip + .6, 'open', .9); man.face(tl, tFlip + .8, 'happy');
    fadeOut(tl, lHide, tFlip - .2, .3); SHOW(tl, lFlip, tFlip + .2);
  };

  // ── “加油”还是“救命”：左边，一个人在跑道上跑，脚有点小毛病，一拐一拐，旁边的人喊“加油！”→ 右边，一个人掉在深水里，只剩头和两只手，
  // 岸上喊“加油”没有用 ✗ → 福音是救命：上面的光里垂下一根光绳和救生圈，把他拉上来 → 耶稣不是来给好人加油的，祂是来救命的
  A.rescue = function ({ tl, el, AT, s }) {
    const { svg, defs } = base(el, 470), GY = 400, WY = 260;
    const t0 = AT(s.at), tCheer = OPT(AT, s, 'cheer', t0 + 2.2), tRoot = OPT(AT, s, 'root', tCheer + 1.8), tSave = OPT(AT, s, 'save', tRoot + 1.6), tJesus = OPT(AT, s, 'jesus', tSave + 1.6), tLife = OPT(AT, s, 'life', tJesus + 1.6), tEnter = Math.min(t0 - .6, OPT(AT, s, 'enter', t0 - .6)), tLink = OPT(AT, s, 'link', tEnter + 1.4);
    // 开头：这一章难听（讲罪）——却跟福音连在一起（一条金线连过去）
    const cardC = (x, t, c, fill) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 110, y: 150, width: 220, height: 84, rx: 12, fill, stroke: c, 'stroke-width': 2.2 }, g); label(g, x, 202, t, { s: 28, c }); return g; };
    const cSin = cardC(270, '这一章：难听', '#e0a08c', 'rgba(50,30,30,.8)'), cGos = cardC(730, '福音', GOLD, 'rgba(40,34,20,.8)'), gGlow = glow(svg, 730, 192, 120, { a: .5 });
    const link = pen(svg, 'M380,194 Q500,176 620,194', { c: GOLD, w: 3, go: .4 });  // 稍微弯一点：完全水平的线，渐变描边画不出来 hide(link);
    ground(svg, 30, 470, GY, { a: .36 }); stroke(svg, `M500,90 L500,${GY + 20}`, { c: '#8f8270', w: 1.4, op: .4 });
    const track = stroke(svg, `M40,${GY + 12} L460,${GY + 12}`, { c: '#9fb0c8', w: 1.6, op: .5 });
    const run = person(svg, { x: 210, y: GY, h: 200, op: 0 }); run.face(tl, 0, 'tired', .01);
    const fan = person(svg, { x: 400, y: GY, h: 190, op: 0, f: -1, dress: true }); fan.face(tl, 0, 'happy', .01);
    const jy = bubble(svg, 380, 150, 130, 58, 392, 216, { t: '加油！', s: 28, c: '#e8d9b8' });
    const lGood = lab(svg, 250, GY + 40, '人本来是好的，只有些小毛病？', { s: 21, c: '#c9d6ea' }), lCheer = lab(svg, 250, GY + 40, '那福音就只是一句“加油”', { s: 22, c: WARM });
    window.AH.grad(defs, 'sea' + svg._uid, 'linearGradient', { x1: 0, y1: WY, x2: 0, y2: 460 }, [[0, '#4a6a88', .5], [1, '#0a1420', .1]]);
    const sea = mk('g', { opacity: 0 }, svg); mk('path', { d: `M520,${WY} L980,${WY} L980,460 L520,460 Z`, fill: `url(#sea${svg._uid})` }, sea);
    const waves = pen(sea, `M520,${WY} ` + Array.from({ length: 12 }, () => 'q19,-8 38,0 ').join(''), { c: '#8fb8d8', w: 2, go: .3 }); shownW(waves);
    const sink = person(svg, { x: 760, y: WY + 150, h: 200, op: 0 }); sink.pose(tl, 0, 'up', .01); sink.face(tl, 0, 'cry', .01);
    const front = mk('path', { d: `M520,${WY + 2} ` + Array.from({ length: 12 }, () => 'q19,-6 38,0 ').join('') + ` L976,460 L520,460 Z`, fill: 'rgba(20,40,60,.55)', opacity: 0 }, svg);
    const bub = mk('g', { opacity: 0 }, svg); [[740, WY - 20, 5], [780, WY - 40, 4], [750, WY - 60, 3]].forEach(([x, y, r]) => mk('circle', { cx: x, cy: y, r, fill: 'none', stroke: '#c9d6ea', 'stroke-width': 1.4 }, bub));
    const jy2 = bubble(svg, 620, 150, 130, 58, 640, 230, { t: '加油！', s: 28, c: '#8f8270', tc: '#a9a090' }), xJ = X(svg, 690, 150, 44);
    const lRoot = lab(svg, 750, GY + 40, '如果人从根上就坏了', { s: 22, c: '#c9d6ea' }), lSave = lab(svg, 750, GY + 40, '福音就是“救命”', { s: 26, c: GOLD });
    const light = glow(svg, 760, 10, 120, { rays: 9, a: .8, ray: .22 });
    const rope = pen(svg, `M760,40 L760,${WY - 80}`, { c: '#fff1c8', w: 3, go: .6 }); hide(rope);
    const ring = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 760, cy: WY - 60, r: 22, fill: 'none', stroke: '#fff1c8', 'stroke-width': 7 }, ring); glow(ring, 760, WY - 60, 50, { a: .5, op: 1 });
    const lJ = lab(svg, 500, 64, '耶稣不是来给好人加油的', { s: 24, c: '#e8d9b8' }), lL = lab(svg, 500, 64, '祂是来救命的', { s: 30, c: GOLD });
    // 左：跑步
    tl.to(cSin, { opacity: 1, duration: .6 }, tEnter - .2); tl.to([cGos, gGlow], { opacity: 1, duration: .7 }, tEnter + .5); tl.set(link, { opacity: 1 }, tLink); DRAW(tl, link, tLink, .8);
    fadeOut(tl, [cSin, cGos, gGlow, link], t0 - .5, .4);
    tl.to(track, { opacity: .5, duration: .4 }, t0 - .4); run.show(tl, t0 - .3, .6); fan.show(tl, t0 - .2, .6); SHOW(tl, lGood, t0);
    run.set(tl, t0, { walk: 1, stride: run.LEG * .5 }); run.to(tl, t0, tSave - t0 + 1, { ph: run.cur.ph + Math.PI * Math.round((tSave - t0 + 1) / .36) }, 'none');
    tl.to(run.st, { hy: 6, duration: .36, yoyo: true, repeat: 2 * Math.round((tSave - t0 + 1) / .72) - 1, ease: 'sine.inOut', onUpdate: run.draw }, t0);
    POP(tl, jy, OPT(AT, s, 'jy', tCheer + 1) + .3); fan.waveHand(tl, tCheer, 1.6); fan.pose(tl, tCheer - .2, 'wave', .3); fadeOut(tl, lGood, tCheer - .2, .3); SHOW(tl, lCheer, tCheer);
    // 右：深水
    tl.to([sea, front], { opacity: 1, duration: .8 }, tRoot - .5); sink.show(tl, tRoot - .3, .6); tl.to(bub, { opacity: 1, duration: .4 }, tRoot); tl.to(bub, { y: -30, opacity: 0, duration: 1.4 }, tRoot + .4);
    tl.to(sink.st, { y: WY + 170, duration: .8, yoyo: true, repeat: 3, ease: 'sine.inOut', onUpdate: sink.draw }, tRoot);
    SHOW(tl, lRoot, tRoot + .1); POP(tl, jy2, tRoot + .9); POPT(tl, xJ, tRoot + 1.3);
    tl.to([run.outer, fan.outer, jy, lCheer, track], { opacity: .35, duration: .8 }, tRoot);
    fadeOut(tl, [jy2, xJ], tSave - .3, .3); tl.to(light, { opacity: 1, duration: 1 }, tSave - .3); tl.set(rope, { opacity: 1 }, tSave); DRAW(tl, rope, tSave, .7); tl.to(ring, { opacity: 1, duration: .5 }, tSave + .5);
    fadeOut(tl, lRoot, tSave - .2, .3); SHOW(tl, lSave, tSave + .1);
    sink.to(tl, tSave + 1.2, 1.6, { y: WY + 40 }, 'power2.inOut'); sink.face(tl, tSave + 2, 'wow'); tl.to(ring, { y: 40, duration: 1.6, ease: 'power2.inOut' }, tSave + 1.2);
    SHOW(tl, lJ, tJesus); fadeOut(tl, lJ, tLife - .3, .3); SHOW(tl, lL, tLife); sink.face(tl, tLife + .2, 'happy');
  };
  const shownW = g => { gsap.set(g._p || g, { strokeDashoffset: 0 }); return g; };

  // ── 长大了，还是只是长高了：一个人胸口里，坐着一个戴王冠的小婴儿：“你们都得听我的！”→ 旁边的尺子一格一格往上，人长高了
  // → 可是胸口里那个婴儿，还是那么大，还在喊
  A.taller = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 430;
    const t0 = AT(s.at), tGrown = OPT(AT, s, 'grown', t0 + 2.4), tTall = OPT(AT, s, 'taller', tGrown + 1.2), tEnter = Math.min(t0 - .6, OPT(AT, s, 'enter', t0 - .6));
    ground(svg, 200, 800, GY, { a: .36 });
    const man = person(svg, { x: 520, y: GY, h: 230, op: 0, c: '#cdbfa3' }); man.face(tl, 0, 'neutral', .01);
    const ruler = mk('g', { opacity: 0 }, svg); stroke(ruler, `M330,${GY} L330,60`, { c: '#9fb0c8', w: 2 });
    for (let i = 0; i <= 12; i++) { const y = GY - i * 30; stroke(ruler, `M330,${y} L${i % 2 ? 342 : 350},${y}`, { c: '#9fb0c8', w: 1.6 }); }
    const mark = stroke(svg, `M318,${GY - 230} L362,${GY - 230}`, { c: GOLD, w: 3 }); hide(mark);
    const c1 = man.chestAt(), c2 = [c1[0], GY - (GY - c1[1]) * 1.32];
    const inner = mk('g', { opacity: 0 }, svg), im = mover(inner, c1[0], c1[1] + 6);
    // 胸口开一个小圆窗，里面坐着那个戴王冠的婴儿（人长高了，它还是那么大）
    mk('circle', { cx: 0, cy: 0, r: 34, fill: 'rgba(24,16,16,.9)', stroke: '#e0a08c', 'stroke-width': 2.2 }, inner);
    const b = baby(inner, { x: 0, y: 6, r: 13, rot: 70, face: 'shout' }); crown(inner, 2, -12, .62, { op: 1 });
    const dyG = c2[1] - c1[1], tip = [c1[0] + 26, c1[1] - 22];
    const yell = bubble(svg, 730, 150, 280, 66, tip[0], tip[1], { t: '你们都得听我的！', s: 26, kind: 'shout', c: '#e0a08c', tc: '#f0b4a0' });
    const lG = lab(svg, 520, GY + 30, '长大了没有？', { s: 24, c: '#c9d6ea' }), lT = lab(svg, 520, GY + 30, '还是只是长高了？', { s: 26, c: WARM });
    man.show(tl, tEnter - .3, .6); man.breathe(tl, tEnter, tTall + 6); man.pose(tl, tEnter + .2, 'think', .8); man.pose(tl, t0 - .2, 'stand', .5); tl.to(inner, { opacity: 1, duration: .8 }, t0); POP(tl, yell, t0 + .6); b.flail(tl, t0 + .5, tTall + 4 - t0, .9, 3);
    tl.to(ruler, { opacity: 1, duration: .6 }, tGrown - .4); tl.to(mark, { opacity: 1, duration: .4 }, tGrown - .2); SHOW(tl, lG, tGrown);
    man.to(tl, tGrown + .2, 1.8, { sc: 1.32 }, 'sine.inOut'); tl.to(mark, { y: -230 * .32, duration: 1.8, ease: 'sine.inOut' }, tGrown + .2);
    im.to(tl, tGrown + .2, 1.8, { x: c2[0], y: c2[1] + 6 }, 'sine.inOut'); tl.to(yell, { y: dyG, duration: 1.8, ease: 'sine.inOut' }, tGrown + .2);
    fadeOut(tl, lG, tTall - .3, .3); SHOW(tl, lT, tTall); tl.to(yell, { scale: 1.06, svgOrigin: `${tip[0]} ${tip[1] + dyG}`, duration: .25, yoyo: true, repeat: 5 }, tTall + .4);
  };

  // ── 最后的问题：一个人跪在光前面 → 两个念头：左边，一个小孩子张开手，谦卑地接受（礼物落下来）；右边，一个戴王冠的婴儿，
  // 神不照他的意思，他就在心里发脾气（“哼！”）→ 中间一个问号
  A.twohearts = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 430;
    const t0 = AT(s.at), tEnter = Math.min(t0 - .6, OPT(AT, s, 'enter', t0 - .6)), tHum = OPT(AT, s, 'humble', t0 + 1.6), tBaby = OPT(AT, s, 'baby', tHum + 2), tTemp = OPT(AT, s, 'temper', tBaby + 1.6);
    ground(svg, 200, 800, GY, { a: .36 });
    const me = person(svg, { x: 430, y: GY, h: 220, op: 0 }); me.pose(tl, 0, 'kneelPray', .01); me.face(tl, 0, 'neutral', .01);
    const light = glow(svg, 860, 120, 110, { rays: 10, a: .75, ray: .2 });
    const tb1 = bubble(svg, 250, 150, 230, 170, 400, 300, { kind: 'think', c: '#e8d9b8' }), tb2 = bubble(svg, 600, 110, 230, 150, 462, 286, { kind: 'think', c: '#e0a08c' });
    const kid = person(tb1.inner, { x: 250, y: 214, h: 92, kind: 'child', hair: true }); kid.pose(tl, 0, 'stand', .01, { a1: 120, e1: -20, a2: 112, e2: -24, head: -20 }); kid.face(tl, 0, 'happy', .01);
    const gift = GIFT(tb1.inner, 250, 100, .5); const gm = mover(gift, 250, 96);
    const bb = baby(tb2.inner, { x: 580, y: 120, r: 16, rot: 70, face: 'shout' }); crown(tb2.inner, 582, 96, .7, { op: 1 });
    const hm = label(tb2.inner, 650, 96, '哼！', { s: 26, c: '#f0b4a0' });
    const q = QM(svg, 420, 70, 56, '#e8d9b8');
    const lHum = lab(svg, 215, 268, '像小孩子那样谦卑地接受', { s: 22, c: GOLD }), lTemp = lab(svg, 612, 216, '神不照着我的意思，就在心里跟祂发脾气', { s: 22, c: '#e0a08c' });
    me.show(tl, tEnter - .3, .6); me.breathe(tl, tEnter, tTemp + 6); tl.to(light, { opacity: 1, duration: 1.2 }, tEnter + .4); POPT(tl, q, tEnter + .8);
    POP(tl, tb1, tHum - .2); SHOW(tl, lHum, tHum); gm.to(tl, tHum + .2, 1.4, { y: 150 }, 'power1.inOut');
    POP(tl, tb2, tBaby); bb.flail(tl, tTemp, 4, 1.2, 3.2); SHOW(tl, lTemp, tTemp); tl.to(q, { scale: 1.15, transformOrigin: '50% 80%', duration: .3, yoyo: true, repeat: 1 }, tTemp + 1.2);
  };

  // ── 婴儿的嫉妒（下一讲预告）：乳母抱着一个婴儿吃奶；旁边另一个婴儿还不会说话，脸色发白，狠狠地盯着（虚线从眼睛射过去）
  // → 然后他突然转过来赞美神：上面亮起光
  A.jealous = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 430;
    const t0 = AT(s.at), tEnter = Math.min(t0 - .5, OPT(AT, s, 'enter', t0 - .5)), tStare = OPT(AT, s, 'stare', t0 + 2), tPraise = OPT(AT, s, 'praise', tStare + 2.6);
    ground(svg, 120, 880, GY, { a: .36 });
    const nurse = person(svg, { x: 360, y: GY, h: 246, op: 0, dress: true, veil: true }); nurse.pose(tl, 0, 'sit', .01, { ...POSE.cradle(nurse), fk: 1, hy: nurse.TH, l1: 90, k1: -90, l2: 84, k2: -86, head: 24 }); nurse.face(tl, 0, 'smile', .01);
    const ch = chair(svg, nurse, 360, GY, 1); hide(ch);
    const b1 = baby(nurse.root, { r: 13, face: 'suck' }); nurse.hold(b1, 'e1', 0, -11, 0, 1);
    const cot = stroke(svg, `M560,${GY - 70} Q620,${GY - 26} 680,${GY - 70} M552,${GY - 70} L688,${GY - 70} M576,${GY - 44} L566,${GY} M664,${GY - 44} L674,${GY}`, { c: '#cdbfa3', w: 3 }); hide(cot);
    const b2 = baby(svg, { x: 600, y: GY - 82, r: 18, face: 'angry', op: 0, c: '#c8d0b8' });
    const stare = pen(svg, `M590,${GY - 88} L420,${GY - 94}`, { c: '#e0a08c', w: 2, go: .2 }); gsap.set(stare._p, { strokeDasharray: '5 7' }); hide(stare);
    const lStare = lab(svg, 520, GY + 34, '还不会说话，就会狠狠地盯着一起吃奶的孩子', { s: 22, c: '#e0b4a4' });
    const light = glow(svg, 500, 10, 140, { rays: 10, a: .7, ray: .2 }), lPraise = lab(svg, 520, GY + 34, '然后，他会突然转过身来赞美神', { s: 24, c: GOLD });
    tl.to([ch, cot], { opacity: 1, duration: .6 }, tEnter - .3); nurse.show(tl, tEnter - .3, .6); b2.show(tl, tEnter, .6); nurse.breathe(tl, tEnter, tPraise + 6);
    tl.set(stare, { opacity: 1 }, tStare); DRAW(tl, stare, tStare, .6); SHOW(tl, lStare, tStare + .1); b2.shakeBody(tl, tStare + .4, 2, .5);
    tl.to(stare, { opacity: .5, duration: .3, yoyo: true, repeat: 5 }, tStare + .7);
    fadeOut(tl, [stare, lStare], tPraise - .3, .4); tl.to(light, { opacity: 1, duration: 1.4 }, tPraise - .2); SHOW(tl, lPraise, tPraise); b2.face(tl, tPraise + .3, 'content');
  };
})();
