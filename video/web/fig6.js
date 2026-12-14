// 第四讲（卷一第四章上 · 我的天主，你究竟是什么）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13/16/17/18/20/21/22.js（FIG13H … FIG22H）的画法；
// 挂到 window.ANIMS 上，场景表 self6_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊：只画成光（glow）。
// 荆棘里叫摩西的只画火和光；比方里指神的那一位（画家、牧者、父亲、写书的人、浪子的父亲）也只画成光；托住世界的也是光，不画手。
// 圣经里的人（摩西、浪子、大儿子、仆人）、奥古斯丁和生活里的人照常画成人。
// 例子都是真实的事（圣经、历史、日常生活），不用神话。字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面。
(function () {
  // 注意：时刻的名字不能用 lec.js 认得的条目类型（q、t、v、pic、think、stars、tri、fig、ill、n、k……），否则会被当成别的条目
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, rgba, base, OPT, desk, house } = window.FIG;
  const { fadeOut, X, OK, QM, heartG } = window.FIG13H;
  const { tEnter, P, on, fireG, flicker, sofaG } = window.FIG16H;
  const { coinG, clockG, held, popIn, staffG, pyramidG, sackG, wheatG, arrowP } = window.FIG17H;
  const { seaG, bob, at_ } = window.FIG18H;
  const { L, windP, crackP, bookH, COOL, BADL, LIGHT, SOFT, GREEN, WOOD, SAND, WATER, SEA, READ } = window.FIG20H;
  const { rockG } = window.FIG21H;
  const { treeG, magH } = window.FIG22H;
  const A = window.ANIMS;

  // ── 小东西 ──
  const n1 = v => Math.round(v * 10) / 10;
  // 线一笔一笔画出来
  const drawOn = (tl, e, t, d = .6) => { const ps = e.tagName === 'path' ? [e] : [...e.querySelectorAll('path')];
    ps.forEach(p => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', 1); gsap.set(p, { strokeDashoffset: 1.01 }); });
    tl.set(e, { opacity: 1 }, t); ps.forEach(p => tl.to(p, { strokeDashoffset: 0, duration: d * 1.1, ease: 'power2.inOut' }, t)); };
  // 带字的气泡（说出来的话）：中心 (x, y)、宽 w，尾巴指向 (tx, ty)；o.kind = 'think' 是想
  const bub = (svg, x, y, w, tx, ty, t, o = {}) => { const h = o.h || 54, s = o.s || 25, b = bubble(svg, x, y, w, h, tx, ty, { c: o.c || LIGHT, kind: o.kind });
    text(b.inner, x, y + s * .36, t, { s, c: o.tc || o.c || LIGHT, font: 'LXGW WenKai', wt: 400, ls: '0.06em' }); return b; };
  // 声波（几道弧，从 (x, y) 往 dir 那边：1 右、-1 左）；rot 转个角度
  const arcs = (par, x, y, dir = 1, n = 3, r0 = 18, c = LIGHT, rot = 0) => { const g = mk('g', { opacity: 0 }, par);
    for (let i = 0; i < n; i++) { const r = r0 + i * 15, cx = n1(r * Math.cos(.7)), sy = n1(r * Math.sin(.7));
      P(g, `M${x + dir * cx},${y - sy} A${r},${r} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * cx},${y + sy}`, { c, w: 2.6, op: 1 - i * .2 }); }
    if (rot) g.setAttribute('transform', `rotate(${rot} ${x} ${y})`); g._o = `${x} ${y}`; return g; };
  const send = (tl, g, t, n = 3, d = .7) => { for (let i = 0; i < n; i++) tl.fromTo(g, { opacity: 0, scale: .7, svgOrigin: g._o }, { opacity: 1, scale: 1.12, svgOrigin: g._o, duration: d * .5, ease: 'sine.out', immediateRender: false }, t + i * d).to(g, { opacity: 0, duration: d * .45 }, t + i * d + d * .5); };
  const qm = (svg, x, y, s = 60) => at_(QM(svg, x, y, s), x, y - s * .3);
  const ok = (svg, x, y, s = 34) => at_(OK(svg, x, y, s), x, y - s * .3);
  const xx = (svg, x, y, s = 60) => at_(X(svg, x, y, s), x, y - s * .3);
  // 窗：左上角 (x, y)、宽 w、高 h；g.inner 里画窗外的景（景在窗棂底下）
  const winG = (par, x, y, w, h, o = {}) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x, y, width: w, height: h, rx: 4, fill: o.fill || 'rgba(38,58,84,.5)' }, g);
    const inner = mk('g', {}, g);
    mk('rect', { x, y, width: w, height: h, rx: 4, fill: 'none', stroke: o.c || SAND, 'stroke-width': 3.2 }, g);
    P(g, `M${x + w / 2},${y} L${x + w / 2},${y + h} M${x},${y + h * .42} L${x + w},${y + h * .42}`, { c: o.c || SAND, w: 2.4 });
    g.inner = inner; return g; };
  // 窗外的海：海平线 + 几道浪
  const seaView = (W, x, y, w, h) => { P(W.inner, `M${x + 6},${y + h * .5} L${x + w - 6},${y + h * .5}`, { c: 'rgba(156,195,221,.55)', w: 2 });
    const s = seaG(W.inner, x + 12, x + w - 12, y + h * .62, 4, SEA); gsap.set(s.g, { opacity: 1 }); return s; };
  // 蝴蝶（中心 x, y）
  const bflyG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par), c = '#e8b26a';
    const W = k => `M${x},${y} C${x + k * 40 * s},${y - 52 * s} ${x + k * 74 * s},${y - 22 * s} ${x + k * 48 * s},${y + 4 * s} C${x + k * 64 * s},${y + 28 * s} ${x + k * 30 * s},${y + 46 * s} ${x},${y + 8 * s}`;
    [1, -1].forEach(k => { mk('path', { d: W(k), fill: 'rgba(232,178,106,.3)', stroke: c, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
      mk('circle', { cx: x + k * 34 * s, cy: y - 14 * s, r: 6 * s, fill: 'none', stroke: c, 'stroke-width': 1.6 }, g); });
    P(g, `M${x},${y - 16 * s} L${x},${y + 24 * s} M${x},${y - 16 * s} q-5,-12 -12,-15 M${x},${y - 16 * s} q5,-12 12,-15`, { c: LIGHT, w: 2.2 });
    g._o = `${x} ${y}`; return g; };
  // 羊（脚底 x, gy；f 朝向）
  const sheepG = (par, x, gy, s = 1, f = 1) => { const g = mk('g', { opacity: 0 }, par), y = gy - 30 * s, c = '#efe6d2';
    P(g, `M${x - 14 * s},${y + 10 * s} L${x - 15 * s},${gy} M${x + 12 * s},${y + 10 * s} L${x + 13 * s},${gy}`, { c, w: 2.4 });
    let d = ''; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, a2 = (i + 1) / 10 * Math.PI * 2, m = (a + a2) / 2;
      d += (i ? '' : `M${n1(x + 26 * s * Math.cos(a))},${n1(y + 15 * s * Math.sin(a))}`) + ` Q${n1(x + 33 * s * Math.cos(m))},${n1(y + 21 * s * Math.sin(m))} ${n1(x + 26 * s * Math.cos(a2))},${n1(y + 15 * s * Math.sin(a2))}`; }
    mk('path', { d: d + ' Z', fill: 'rgba(242,236,222,.25)', stroke: c, 'stroke-width': 2.2 }, g);
    mk('ellipse', { cx: x + f * 32 * s, cy: y - 8 * s, rx: 10 * s, ry: 7 * s, fill: 'rgba(40,36,34,.8)', stroke: c, 'stroke-width': 2 }, g);
    g._o = `${x} ${gy}`; return g; };
  // 天上飞的鸟（一个 V，扇翅膀用 flap）
  const birdV = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par), w = mk('g', {}, g);
    P(w, `M${x - 17 * s},${y - 7 * s} Q${x - 7 * s},${y - 10 * s} ${x},${y} Q${x + 7 * s},${y - 10 * s} ${x + 17 * s},${y - 7 * s}`, { c: LIGHT, w: 2.4 });
    g.w = w; g._o = `${x} ${y}`; return g; };
  const flap = (tl, b, t0, t1) => tl.to(b.w, { scaleY: -.6, svgOrigin: b._o, duration: .22, yoyo: true, repeat: Math.max(1, Math.round((t1 - t0) / .22)) | 1, ease: 'sine.inOut' }, t0);
  // 落在地上的麻雀（脚底 x, gy；f 朝向）
  const sparrowG = (par, x, gy, s = 1, f = 1) => { const g = mk('g', { opacity: 0 }, par), y = gy - 16 * s, c = '#d8b88a', S = { fill: 'rgba(191,160,120,.35)', stroke: c, 'stroke-width': 2 };
    P(g, `M${x - 2 * s},${y + 8 * s} L${x - 4 * s},${gy} M${x + 4 * s},${y + 8 * s} L${x + 5 * s},${gy}`, { c, w: 1.8 });
    mk('path', { d: `M${x - f * 16 * s},${y - 2 * s} Q${x - f * 2 * s},${y - 16 * s} ${x + f * 12 * s},${y - 8 * s} Q${x + f * 14 * s},${y + 7 * s} ${x},${y + 9 * s} Q${x - f * 12 * s},${y + 8 * s} ${x - f * 16 * s},${y - 2 * s} L${x - f * 28 * s},${y - 9 * s}`, ...S }, g);
    mk('circle', { cx: x + f * 12 * s, cy: y - 13 * s, r: 7 * s, ...S }, g);
    P(g, `M${x + f * 18 * s},${y - 15 * s} l${f * 7 * s},${3 * s} l${-f * 7 * s},${2 * s}`, { c: '#f0c070', w: 1.8 });
    g._o = `${x} ${gy}`; return g; };
  // 地球（中心 x, y，半径 r）：g.mer 是经线，可以转
  const globeG = (par, x, y, r) => { const g = mk('g', { opacity: 0 }, par);
    mk('circle', { cx: x, cy: y, r, fill: 'rgba(70,120,160,.3)', stroke: '#9cc3dd', 'stroke-width': 3 }, g);
    const cp = 'gc' + Math.random().toString(36).slice(2, 8), defs = mk('defs', {}, g), clip = mk('clipPath', { id: cp }, defs); mk('circle', { cx: x, cy: y, r: r - 2 }, clip);
    const inside = mk('g', { 'clip-path': `url(#${cp})` }, g), mer = mk('g', {}, inside);
    for (let i = -2; i <= 3; i++) mk('ellipse', { cx: x + i * r * .42, cy: y, rx: r * .22, ry: r, fill: 'none', stroke: 'rgba(156,195,221,.4)', 'stroke-width': 1.5 }, mer);
    mk('path', { d: `M${n1(x - r * .62)},${n1(y - r * .28)} q${n1(r * .22)},${n1(-r * .34)} ${n1(r * .5)},${n1(-r * .14)} q${n1(r * .12)},${n1(r * .32)} ${n1(-r * .1)},${n1(r * .5)} q${n1(-r * .32)},${n1(r * .1)} ${n1(-r * .4)},${n1(-r * .36)} Z M${n1(x + r * .1)},${n1(y + r * .1)} q${n1(r * .3)},${n1(-r * .2)} ${n1(r * .5)},${n1(r * .06)} q${n1(-r * .04)},${n1(r * .34)} ${n1(-r * .3)},${n1(r * .4)} q${n1(-r * .2)},${n1(-r * .1)} ${n1(-r * .2)},${n1(-r * .46)} Z`, fill: 'rgba(140,190,120,.34)', stroke: '#a8d39a', 'stroke-width': 1.8 }, inside);
    [-.45, 0, .45].forEach(k => P(inside, `M${x - r},${n1(y + k * r)} L${x + r},${n1(y + k * r)}`, { c: 'rgba(156,195,221,.38)', w: 1.3 }));
    g.mer = mer; g._o = `${x} ${y}`; return g; };
  const spin = (tl, G, r, t0, t1) => tl.fromTo(G.mer, { x: 0 }, { x: -r * .84, duration: 3, repeat: Math.max(0, Math.round((t1 - t0) / 3) - 1), ease: 'none', immediateRender: false }, t0);
  // 一丛荆棘（底 x, gy）
  const bushG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par); let d = '';
    [[-50, 70], [-26, 98], [0, 112], [24, 94], [48, 68]].forEach(([dx, h]) => { d += `M${x + dx * .25 * s},${gy} Q${x + dx * .6 * s},${gy - h * .5 * s} ${x + dx * s},${gy - h * s} `; });
    [[-34, 52, -14], [-16, 74, 12], [12, 70, -12], [32, 48, 14], [-42, 30, -10], [40, 28, 10]].forEach(([dx, h, tw]) => { d += `M${x + dx * s},${gy - h * s} l${tw * s},${-12 * s} `; });
    P(g, d, { c: '#b89a74', w: 3 }); g._o = `${x} ${gy}`; return g; };
  // 遥控器（拿在手里）
  const remoteH = par => { const g = held(mk('g', { opacity: 0 }, par));
    mk('rect', { x: -7, y: -42, width: 16, height: 40, rx: 4, fill: 'rgba(60,64,80,.85)', stroke: '#c9d6ea', 'stroke-width': 2 }, g);
    [[1, -33, '#e0a08c'], [1, -23, '#c9d6ea'], [1, -13, '#c9d6ea']].forEach(([cx, cy, c]) => mk('circle', { cx, cy, r: 2.8, fill: c }, g)); return g; };
  // 一幅画（中心 x, y，宽 w，高 h）：g.mt 是画里的山（金色描一遍用）
  const canvasG = (par, x, y, w, h, kind = 'mt') => { const g = mk('g', { opacity: 0 }, par), x0 = x - w / 2, y0 = y - h / 2;
    mk('rect', { x: x0, y: y0, width: w, height: h, fill: 'rgba(30,34,44,.75)', stroke: WOOD, 'stroke-width': 5 }, g);
    const dd = kind === 'mt' ? `M${x0 + 8},${y0 + h - 10} L${n1(x - w * .22)},${n1(y - h * .14)} L${n1(x - w * .06)},${n1(y + h * .06)} L${n1(x + w * .14)},${n1(y - h * .3)} L${x0 + w - 8},${y0 + h - 10}`
      : kind === 'sea' ? `M${x0 + 8},${n1(y + h * .1)} q${n1(w * .1)},-8 ${n1(w * .2)},0 t${n1(w * .2)},0 t${n1(w * .2)},0 t${n1(w * .2)},0 M${x0 + 8},${n1(y + h * .3)} q${n1(w * .1)},-8 ${n1(w * .2)},0 t${n1(w * .2)},0 t${n1(w * .2)},0 t${n1(w * .2)},0`
      : `M${x},${y0 + h - 8} L${x},${n1(y - h * .05)} M${x},${n1(y + h * .1)} l${n1(-w * .14)},${n1(-h * .16)} M${x},${n1(y)} l${n1(w * .14)},${n1(-h * .18)}`;
    g.mt = P(g, dd, { c: kind === 'sea' ? '#9cc3dd' : kind === 'mt' ? '#9fb3c8' : '#9fd39a', w: 2.6 });
    if (kind === 'tree') mk('circle', { cx: x, cy: n1(y - h * .18), r: n1(h * .2), fill: 'rgba(159,211,154,.2)', stroke: '#9fd39a', 'stroke-width': 2 }, g);
    g.dd = dd; g._o = `${x} ${y}`; return g; };
  // 谷仓（底 x, gy）
  const barnG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par), w = 110 * s, h = 70 * s, x0 = x - w / 2;
    mk('path', { d: `M${x0},${gy} L${x0},${gy - h} L${x},${gy - h - 40 * s} L${x0 + w},${gy - h} L${x0 + w},${gy} Z`, fill: 'rgba(120,70,50,.3)', stroke: '#c98d6c', 'stroke-width': 2.8, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x - 22 * s},${gy} L${x - 22 * s},${gy - 44 * s} L${x + 22 * s},${gy - 44 * s} L${x + 22 * s},${gy} M${x - 22 * s},${gy - 44 * s} L${x + 22 * s},${gy} M${x + 22 * s},${gy - 44 * s} L${x - 22 * s},${gy}`, { c: '#c98d6c', w: 2 });
    g._o = `${x} ${gy}`; return g; };
  // 天上的小星星（一片，慢慢闪）
  const starsG = (par, n, x0, x1, y0, y1, seed = 7) => { const g = mk('g', { opacity: 0 }, par); let k = seed;
    const r = () => { k = (k * 9301 + 49297) % 233280; return k / 233280; };
    for (let i = 0; i < n; i++) mk('circle', { cx: n1(x0 + r() * (x1 - x0)), cy: n1(y0 + r() * (y1 - y0)), r: n1(1.2 + r() * 2.2), fill: '#fff1c8', opacity: n1(.4 + r() * .6) }, g);
    return g; };
  const twinkle = (tl, g, t0, t1) => [...g.children].forEach((c, i) => tl.to(c, { opacity: .15, duration: .6 + (i % 4) * .2, yoyo: true, repeat: Math.max(1, Math.round((t1 - t0) / 1.4)) | 1, ease: 'sine.inOut' }, t0 + (i % 7) * .15));

  // ════════ 开头：在海边住了很多年，却说不出海是什么 ════════
  // ── 住在海边：窗外就是海（浪一直在动，浪声一阵一阵传进来），大人在窗边看书；孩子跑过来拉他的衣角问：“爸爸，海到底是什么？”
  A.sea6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 362, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWi = OPT(AT, s, 'win', t0 + 2.2), tWa = OPT(AT, s, 'waves', tWi + 1.6), tKi = OPT(AT, s, 'kid', tWa + 2.2), tAs = OPT(AT, s, 'ask', tKi + 1.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const W = winG(svg, 560, 56, 330, 210), sea = seaView(W, 560, 56, 330, 210);
    const dad = person(svg, { x: 380, y: GY, h: 196, op: 0 }); dad.face(tl, 0, 'content', .01); dad.pose(tl, 0, READ, .01);
    const bk = bookH(dad.root); dad.hold(bk, 1, 10, -8);
    const sw = arcs(svg, 548, 170, -1, 3, 16, WATER);
    const kid = person(svg, { x: 150, y: GY, h: 116, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'smile', .01);
    const q = bub(svg, 220, 104, 300, 262, 222, '爸爸，海到底是什么？', { c: SOFT, s: 24 });
    on(tl, W, tE - .3, .8); dad.show(tl, tE - .2); on(tl, bk, tE - .2, .5); dad.breathe(tl, tE, tAs + 6); bob(tl, sea.ws, tE, tAs + 6);
    tl.to(W, { scale: 1.04, svgOrigin: '725 160', duration: .6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tWi + .1); dad.to(tl, tWi + .1, .5, { head: -6 }); dad.face(tl, tWi + .2, 'smile');
    send(tl, sw, tWa + .1, 3, .8); dad.face(tl, tWa + .4, 'content');
    kid.show(tl, tKi - .2, .5); kid.walk(tl, tKi, 288, 1.1); kid.pose(tl, tKi + 1.15, { a1: 74, e1: 26 }, .35); kid.gesture(tl, tKi + 1.5, 1.2, .7);
    dad.turn(tl, tKi + 1.3, -1); fadeOut(tl, bk, tKi + 1.3, .3); dad.pose(tl, tKi + 1.4, 'relax', .4); dad.face(tl, tKi + 1.5, 'look');
    POP(tl, q, tAs); kid.face(tl, tAs, 'look'); kid.to(tl, tAs, .4, { head: -10 }); dad.face(tl, tAs + 1.2, 'wow');
  };

  // ── 张了张嘴：大人张嘴想说，说不出来；“很大”“是水”“是蓝的”三个小气泡冒出来（都打个勾）——窗外的海却越来越大，几个小词显得那么小
  A.mouth6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 362, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCa = OPT(AT, s, 'cant', t0 + 1.2), tBi = OPT(AT, s, 'big', tCa + 1.6), tWa = OPT(AT, s, 'water', tBi + .9), tBl = OPT(AT, s, 'blue', tWa + .9),
      tRi = OPT(AT, s, 'right', tBl + 1.2), tMi = OPT(AT, s, 'miss', tRi + 1.3);
    ground(svg, 60, 940, GY, { a: .3 });
    const W = winG(svg, 560, 56, 330, 210), sea = seaView(W, 560, 56, 330, 210);
    const kid = person(svg, { x: 288, y: GY, h: 116, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'look', .01); kid.to(tl, 0, .01, { head: -10 });
    const dad = person(svg, { x: 380, y: GY, h: 196, op: 0, f: -1 }); dad.face(tl, 0, 'look', .01);
    const words = [['很大', 200, 92], ['是水', 330, 62], ['是蓝的', 470, 96]].map(([w, x, y]) => bub(svg, x, y, w.length * 26 + 36, 364, 186, w, { s: 23, h: 46, c: SOFT }));
    const oks = [[250, 70], [380, 40], [540, 74]].map(([x, y]) => ok(svg, x, y, 30));
    const q = qm(svg, 250, 200, 46);
    on(tl, W, tE - .3, .6); [kid, dad].forEach(p => { p.show(tl, tE - .25); p.breathe(tl, tE, tMi + 6); }); bob(tl, sea.ws, tE, tMi + 6);
    dad.face(tl, t0 + .1, 'O'); dad.to(tl, t0 + .1, .4, { head: 4 }); dad.face(tl, t0 + .7, 'o');
    dad.face(tl, tCa + .1, 'worry'); dad.pose(tl, tCa + .1, 'shrug', .5); dad.sweat(tl, tCa + .3);
    dad.pose(tl, tBi, 'open', .5); [tBi, tWa, tBl].forEach((t, i) => { POP(tl, words[i], t + .05); dad.talk(tl, t + .05, .6); });
    oks.forEach((o, i) => popIn(tl, o, tRi + .1 + i * .25, .4)); kid.face(tl, tRi + .2, 'smile');
    tl.to([...words, ...oks], { opacity: .3, scale: .82, svgOrigin: '364 186', duration: .7 }, tMi); tl.to(W, { scale: 1.16, svgOrigin: '725 160', duration: 1.8, ease: 'sine.inOut' }, tMi + .2);
    dad.pose(tl, tMi + .1, 'think', .5); dad.face(tl, tMi + .2, 'worry'); popIn(tl, q, tMi + .7); kid.to(tl, tMi + .5, .4, { head: 10 }); kid.face(tl, tMi + .5, 'look');
  };

  // ════════ 两种问法 ════════
  // ── 隔着玻璃看标本：玻璃柜里钉着一只蝴蝶；一个人拿着放大镜凑近看；标签“蝴蝶”、尺子量翅膀“几厘米”、再问“属于什么科”
  A.specimen6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 362, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGl = OPT(AT, s, 'glass', t0 + 1.6), tBf = OPT(AT, s, 'bfly', tGl + 2.4), tCm = OPT(AT, s, 'cm', tBf + 1.3), tKi = OPT(AT, s, 'kind', tCm + 1.2);
    ground(svg, 120, 900, GY, { a: .3 });
    const cab = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: 520, y: 96, width: 300, height: 196, rx: 6, fill: 'rgba(120,150,180,.12)', stroke: '#9cb4cc', 'stroke-width': 3 }, cab);
    P(cab, 'M520,292 L820,292 M542,292 L542,362 M798,292 L798,362', { c: WOOD, w: 3.4 });
    const bf = bflyG(svg, 670, 180, 1.15), pin = P(svg, 'M670,148 L670,198', { c: '#d8d0c0', w: 1.6, op: 0 });
    const shine = P(svg, 'M566,112 L544,168 M606,112 L566,206 M786,232 L768,276', { c: 'rgba(220,235,250,.5)', w: 2.6, op: 0 });   // 玻璃反光（盖在蝴蝶前面）
    const tag = mk('g', { opacity: 0 }, svg); mk('rect', { x: 630, y: 248, width: 80, height: 30, rx: 3, fill: 'rgba(242,227,194,.15)', stroke: LIGHT, 'stroke-width': 1.6 }, tag);
    text(tag, 670, 270, '蝴蝶', { s: 18, c: LIGHT, font: 'LXGW WenKai' });
    const rul = mk('g', { opacity: 0 }, svg); mk('rect', { x: 612, y: 222, width: 116, height: 12, rx: 2, fill: 'rgba(191,174,146,.5)', stroke: WOOD, 'stroke-width': 1.6 }, rul);
    P(rul, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `M${616 + i * 13.5},222 l0,${i % 2 ? 4 : 7}`).join(' '), { c: '#3a3328', w: 1.3 });
    const me = person(svg, { x: 380, y: GY, h: 196, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const mg = magH(me.root); me.hold(mg, 1, 0, 0); gsap.set(mg, { opacity: 0 });
    const lGl = L(svg, 670, 66, '隔着玻璃', COOL, 24), lCm = L(svg, 898, 200, '几厘米', SOFT, 24), lKi = L(svg, 898, 252, '属于什么科', SOFT, 24);
    on(tl, cab, tE - .3, .7); on(tl, [bf, pin, shine], tE - .1, .7); me.show(tl, tE - .2); me.breathe(tl, tE, tKi + 5);
    SHOW(tl, lGl, tGl + .2); me.pose(tl, tGl + .1, { a1: 72, e1: 34, lean: 8, head: 6 }, .6); on(tl, mg, tGl + .2, .4); me.face(tl, tGl + .4, 'look');
    on(tl, tag, tBf + .1, .5); me.nod(tl, tBf + .3, 1);
    on(tl, rul, tCm, .3); tl.fromTo(rul, { scaleX: .1, svgOrigin: '612 228' }, { scaleX: 1, svgOrigin: '612 228', duration: .6, immediateRender: false }, tCm); SHOW(tl, lCm, tCm + .1);
    me.to(tl, tCm + .2, .7, { a1: 64, e1: 40 }); me.to(tl, tCm + .9, .7, { a1: 74, e1: 30 });
    SHOW(tl, lKi, tKi + .1); me.face(tl, tKi + .2, 'neutral');
  };

  // ── 拉着手问：两个人手拉着手，眼睛对着眼睛（一条细细的视线）；“你到底是谁？”——“我认识你这么多年，我真的认识你吗？”
  A.hands6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 362, tE = tEnter(AT, s);
    const t0 = AT(s.at), tEy = OPT(AT, s, 'eyes', t0 + 2.2), tWh = OPT(AT, s, 'who', tEy + 1.4), tYe = OPT(AT, s, 'years', tWh + 1.6), tRe = OPT(AT, s, 'really', tYe + 1.8);
    ground(svg, 220, 780, GY, { a: .3 });
    const a = person(svg, { x: 446, y: GY, h: 196, op: 0 }), b = person(svg, { x: 556, y: GY, h: 186, op: 0, f: -1, dress: true });
    [a, b].forEach(p => { p.pose(tl, 0, { a1: 60, e1: 16 }, .01); p.face(tl, 0, 'content', .01); });
    const eye = P(svg, 'M466,186 L536,190', { c: 'rgba(255,226,160,.7)', w: 1.8, dash: '3 6', op: 0 });
    const q1 = bub(svg, 300, 96, 200, 432, 168, '你到底是谁？'), q2 = bub(svg, 300, 96, 250, 432, 168, '我真的认识你吗？', { s: 24 });
    const lYe = L(svg, 720, 110, '认识这么多年', SOFT, 24);
    [a, b].forEach(p => { p.show(tl, tE - .25); p.breathe(tl, tE, tRe + 6); });
    a.to(tl, tEy, .5, { head: -4 }); b.to(tl, tEy, .5, { head: -2 }); on(tl, eye, tEy + .2, .6); a.face(tl, tEy + .2, 'look'); b.face(tl, tEy + .3, 'smile');
    POP(tl, q1, tWh + .05); a.talk(tl, tWh + .05, .9);
    UNPOP(tl, q1, tYe - .1); SHOW(tl, lYe, tYe + .2); hearts(tl, svg, 501, 236, tYe + .3, 3); a.face(tl, tYe + .3, 'content');
    POP(tl, q2, tRe + .05); a.talk(tl, tRe + .05, 1.1); a.face(tl, tRe + 1.2, 'look'); fadeOut(tl, lYe, tRe + .3, .5);
  };

  // ── 想想你的母亲：一块小黑板上写“母亲 =”，写了又划掉，下不出定义；转过身来，旁边是一段记忆：妈妈蹲下来抱着小时候的你
  A.mother6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 362, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDe = OPT(AT, s, 'def', t0 + 1.2), tCa = OPT(AT, s, 'cant', tDe + 2), tKn = OPT(AT, s, 'know', tCa + 1), tDp = OPT(AT, s, 'deep', tKn + 1.2);
    ground(svg, 60, 940, GY, { a: .3 });
    const bd = mk('g', { opacity: 0 }, svg); mk('rect', { x: 70, y: 78, width: 250, height: 160, rx: 6, fill: 'rgba(30,48,40,.72)', stroke: WOOD, 'stroke-width': 4 }, bd);
    P(bd, 'M110,238 L98,362 M280,238 L292,362', { c: WOOD, w: 3.4 });
    const dt = mk('g', { opacity: 0 }, svg); text(dt, 150, 146, '母亲 =', { s: 30, c: LIGHT, font: 'LXGW WenKai' });
    const scr = P(svg, 'M204,136 q9,-15 18,0 t18,0 t18,0 t18,0 M110,196 q11,-14 22,0 t22,0 t22,0 t22,0 t22,0', { c: 'rgba(242,227,194,.75)', w: 2.2, op: 0 });
    const no = xx(svg, 196, 196, 96);
    const mem = mk('g', { opacity: 0 }, svg); mk('rect', { x: 560, y: 70, width: 360, height: 270, rx: 18, fill: 'rgba(255,200,150,.08)', stroke: 'rgba(255,214,170,.5)', 'stroke-width': 2, 'stroke-dasharray': '8 8' }, mem);
    const mom = person(mem, { x: 690, y: 318, h: 176, dress: true }), kid = person(mem, { x: 772, y: 318, h: 92, kind: 'child', hair: true, f: -1 });
    mom.pose(tl, 0, 'kneel', .01, { a1: 66, e1: 60, a2: 60, e2: 66 }); mom.face(tl, 0, 'happy', .01); kid.pose(tl, 0, 'open', .01); kid.face(tl, 0, 'happy', .01);
    const me = person(svg, { x: 400, y: GY, h: 190, op: 0, f: -1 }); me.face(tl, 0, 'neutral', .01);
    const lCa = L(svg, 196, 280, '下不出来', BADL, 24), lKn = L(svg, 740, 46, '可你认识她', GOLD, 26);
    on(tl, bd, tE - .3, .6); me.show(tl, tE - .2); me.breathe(tl, tE, tDp + 6);
    on(tl, dt, tDe + .1, .4); me.pose(tl, tDe, 'point', .5); drawOn(tl, scr, tDe + .6, 1.1); me.face(tl, tDe + .5, 'look');
    popIn(tl, no, tCa + .05); SHOW(tl, lCa, tCa + .1); me.pose(tl, tCa + .1, 'shrug', .5); me.face(tl, tCa + .2, 'worry');
    me.turn(tl, tKn - .1, 1); on(tl, mem, tKn, .8); hearts(tl, svg, 730, 190, tKn + .5, 3); SHOW(tl, lKn, tKn + .2); me.pose(tl, tKn + .1, 'relax', .5); me.face(tl, tKn + .4, 'content');
    tl.to([bd, dt, scr, no, lCa], { opacity: .25, duration: .7 }, tDp); tl.to(mem, { scale: 1.05, svgOrigin: '740 205', duration: 1.4, ease: 'sine.inOut' }, tDp); hearts(tl, svg, 720, 150, tDp + .6, 2);
  };

  // ════════ 摩西在荆棘那里问 ════════
  // ── 旷野里，摩西拄着杖、领着几只羊；荆棘着了火却没有烧毁；火里叫他（只画火和光、一道道声音），要差他回埃及去（远处一座金字塔）；
  //    摩西问：差你来的那一位叫什么名字？我怎么回答？
  A.bush6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 352, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWi = OPT(AT, s, 'wild', t0 + 2.4), tFi = OPT(AT, s, 'fire', tWi + 1.4), tUn = OPT(AT, s, 'unburnt', tFi + 1.2), tCa = OPT(AT, s, 'call', tUn + 1.2),
      tEg = OPT(AT, s, 'egypt', tCa + 1.4), tAs = OPT(AT, s, 'ask', tEg + 1.6), tNa = OPT(AT, s, 'name', tAs + 2), tHo = OPT(AT, s, 'how', tNa + 2.2);
    ground(svg, 40, 960, GY, { a: .36, c: '#d8c09a' });
    const dunes = P(svg, 'M40,300 Q200,264 360,292 T700,284 T960,296', { c: 'rgba(216,192,154,.32)', w: 2, op: 0 });
    const sh = [[150, .8], [212, .7]].map(([x, k]) => sheepG(svg, x, GY, k, 1));
    const bush = bushG(svg, 690, GY, 1.1), F = fireG(svg, 690, GY - 14, 7, 130, 104), lt = glow(svg, 690, GY - 66, 120, { a: .75, rays: 12 });
    const sw = arcs(svg, 618, 244, -1, 3, 18, GOLD);
    const mo = person(svg, { x: 300, y: GY, h: 196, op: 0, beard: true }); mo.face(tl, 0, 'neutral', .01);
    const stf = staffG(mo.root, 170); mo.hold(stf, 1, 0, 0, 0);
    const pyr = pyramidG(svg, 70, GY, 110, 74), path = arrowP(svg, 250, 322, 140, 322, { c: SAND });
    const lUn = L(svg, 690, 112, '却没有烧毁', GOLD, 24), lEg = L(svg, 120, 252, '回埃及去', SAND, 24);
    const q = bub(svg, 420, 92, 270, 330, 166, '那一位叫什么名字？', { s: 24 });
    const q2 = qm(svg, 262, 186, 50);
    on(tl, [dunes, bush, ...sh], tE - .3, .8); mo.show(tl, tE - .2); mo.breathe(tl, tE, tHo + 6);
    mo.walk(tl, tWi - .4, 340, 1.4); sh.forEach((g, i) => tl.to(g, { x: 30, duration: 1.4, ease: 'sine.inOut' }, tWi - .3 + i * .1));
    on(tl, F.g, tFi, .5); flicker(tl, F, tFi, tHo + 6); tl.to(lt, { opacity: .55, duration: .8 }, tFi + .1); mo.face(tl, tFi + .2, 'wow'); mo.to(tl, tFi + .2, .4, { head: -4 });
    SHOW(tl, lUn, tUn + .2);
    tl.to(lt, { opacity: 1, scale: 1.15, svgOrigin: `690 ${GY - 66}`, duration: .8 }, tCa); send(tl, sw, tCa + .2, 3, .8); mo.pose(tl, tCa + .3, 'kneel', .8); mo.face(tl, tCa + .4, 'content');
    fadeOut(tl, lUn, tEg - .2, .4); on(tl, pyr, tEg, .7); on(tl, path, tEg + .3, .5); SHOW(tl, lEg, tEg + .3); mo.pose(tl, tEg + .1, 'stand', .7); mo.turn(tl, tEg + .5, -1);
    mo.turn(tl, tAs, 1); tl.to([pyr, path, lEg], { opacity: .3, duration: .6 }, tAs + .2); mo.pose(tl, tAs + .3, 'shrug', .5); mo.face(tl, tAs + .3, 'look');
    POP(tl, q, tNa); mo.talk(tl, tNa, 1.6); mo.pose(tl, tNa, { a1: 40, e1: 70, a2: 60, e2: 20 }, .5);
    UNPOP(tl, q, tHo + 1.4); popIn(tl, q2, tHo + .2); mo.face(tl, tHo + .1, 'worry'); mo.pose(tl, tHo + .1, 'shrug', .5);
  };

  // ════════ 拿画去介绍画家 ════════
  // ── 画家只画成一团光（右边）；我手里只有他画的几幅画（河、树、山）；指着那幅山说：“您有点像这幅画里的山”——太荒唐了：山是他画的（一道金线从光里描出那座山）
  A.painter6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 362, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOn = OPT(AT, s, 'only', t0 + 3), tPo = OPT(AT, s, 'point', tOn + 2.4), tLi = OPT(AT, s, 'like', tPo + 1.2), tAb = OPT(AT, s, 'absurd', tLi + 2.4), tMa = OPT(AT, s, 'made', tAb + 1.8);
    ground(svg, 60, 940, GY, { a: .3 });
    const lt = glow(svg, 830, 150, 84, { a: .92, rays: 12 });
    const me = person(svg, { x: 330, y: GY, h: 190, op: 0 }); me.face(tl, 0, 'smile', .01);
    const pics = [canvasG(svg, 110, 118, 110, 80, 'sea'), canvasG(svg, 230, 104, 96, 96, 'tree')], big = canvasG(svg, 560, 236, 180, 130, 'mt');
    const legs = at_(P(svg, 'M500,300 L486,362 M620,300 L634,362', { c: WOOD, w: 3, op: 0 }), 560, 330);
    const gold = P(svg, big.dd, { c: '#f3d38c', w: 3.4, op: 0 }), thr = P(svg, 'M770,176 Q690,150 640,200', { c: 'rgba(255,226,160,.85)', w: 2.4, op: 0 });
    const q = bub(svg, 480, 52, 300, 344, 168, '您有点像这幅画里的山', { s: 24 }), q2 = qm(svg, 392, 150, 50);
    const lAb = L(svg, 160, 236, '太荒唐了', BADL, 26);
    on(tl, lt, tE - .3, 1); me.show(tl, tE - .2); me.breathe(tl, tE, tMa + 6);
    me.talk(tl, t0 + .4, 1.6); me.pose(tl, t0 + .3, 'open', .5);
    [...pics, big, legs].forEach((g, i) => popIn(tl, g, tOn + .1 + Math.min(i, 2) * .3, .5)); me.pose(tl, tOn + .2, 'relax', .5);
    me.pose(tl, tPo + .1, 'point', .5); me.face(tl, tPo + .2, 'look');
    POP(tl, q, tLi + .05); me.turn(tl, tLi + .1, 1); me.talk(tl, tLi + .1, 1.8); me.pose(tl, tLi + .2, { a1: 60, e1: 30, a2: 30, e2: 40 }, .5);
    UNPOP(tl, q, tAb + .2); popIn(tl, q2, tAb + .3); me.face(tl, tAb + .3, 'blank'); SHOW(tl, lAb, AT('太荒唐了') - .3);
    drawOn(tl, thr, tMa, .7); drawOn(tl, gold, tMa + .5, 1.2); tl.to(lt, { scale: 1.1, svgOrigin: '830 150', duration: .6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tMa); 
    fadeOut(tl, [q2, lAb], tMa + .2, .4); me.face(tl, tMa + .6, 'wow'); me.pose(tl, tMa + .4, 'relax', .5);
  };

  // ── 神自己用的比方：四个框（先只有框，按说到的次序一个个亮起来）——磐石（浪打不动，上面站着一个人）、牧者（一团光在前头，羊跟着走）、
  //    父亲（孩子蜷在一团暖光里睡着了）、光；父亲和牧者都只画成光
  A.names6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), tE = tEnter(AT, s);
    const t0 = AT(s.at), tRo = OPT(AT, s, 'rock', t0 + 7.6), tSh = OPT(AT, s, 'shep', tRo + 1), tFa = OPT(AT, s, 'father', tSh + .9), tLi = OPT(AT, s, 'light', tFa + .9);
    const X0 = [140, 380, 620, 860], frames = X0.map(x => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 108, y: 26, width: 216, height: 270, rx: 14, fill: 'rgba(242,227,194,.04)', stroke: 'rgba(242,227,194,.32)', 'stroke-width': 2 }, g); return g; });
    const rk = rockG(svg, 140, 262, 150, 84), sea = seaG(svg, 46, 234, 270, 2, SEA), man = person(svg, { x: 140, y: 180, h: 70, op: 0 }); man.face(tl, 0, 'smile', .01);
    const sl = glow(svg, 450, 140, 34, { a: .9, rays: 8 }), sh = [[296, .72], [350, .84], [404, .94]].map(([x, k]) => sheepG(svg, x, 268, k, 1));
    const fl = glow(svg, 620, 200, 86, { a: .75 }), kid = person(svg, { x: 620, y: 268, h: 100, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'hugKnees', .01); kid.face(tl, 0, 'sleep', .01);
    const ll = glow(svg, 860, 160, 74, { a: .95, rays: 14 });
    const lb = [['磐石', SOFT], ['牧者', GOLD], ['父亲', GOLD], ['光', GOLD]].map(([t, c], i) => L(svg, X0[i], 330, t, c, 28));
    frames.forEach((f, i) => on(tl, f, tE - .3 + i * .15, .6));
    tl.to([rk.g, sea.g, sl, ...sh, fl, ll], { opacity: .13, duration: 1, stagger: .15 }, tE + .3);   // 框里先有淡淡的影子，说到哪一个，哪一个亮起来
    on(tl, [rk.g, sea.g], tRo - .2, .5); man.show(tl, tRo); bob(tl, sea.ws, tRo, tLi + 6); SHOW(tl, lb[0], tRo + .1);
    on(tl, [sl, ...sh], tSh - .2, .5); tl.to(sl, { x: 22, duration: 2.4, ease: 'sine.inOut' }, tSh + .2); sh.forEach((g, i) => tl.to(g, { x: 18, duration: 2.4, ease: 'sine.inOut' }, tSh + .4 + i * .1)); SHOW(tl, lb[1], tSh + .1);
    on(tl, fl, tFa - .2, .7); kid.show(tl, tFa); kid.breathe(tl, tFa, tLi + 6); SHOW(tl, lb[2], tFa + .1);
    on(tl, ll, tLi - .2, .8); tl.to(ll, { scale: 1.12, svgOrigin: '860 160', duration: 1.2, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tLi + .4); SHOW(tl, lb[3], tLi + .1);
  };

  // ── 站在地上指着天：手指的方向是对的（一条金色虚线指上去，打个勾）；可天比手指够得着的地方高得多——镜头拉远，人和手指变得很小，满天星星
  A.point6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 372, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPo = OPT(AT, s, 'point', t0 + .8), tRi = OPT(AT, s, 'right', tPo + 2.2), tDi = OPT(AT, s, 'dir', tRi + 1.2), tHi = OPT(AT, s, 'high', tDi + 1.4);
    const sky = starsG(svg, 70, 20, 980, 14, 300, 11);
    const world = mk('g', {}, svg); ground(world, 220, 780, GY, { a: .4 });
    const me = person(world, { x: 470, y: GY, h: 170, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const ray = P(world, 'M512,216 L737,40', { c: 'rgba(255,226,160,.85)', w: 2.4, dash: '5 9', op: 0 }), reach = mk('circle', { cx: 512, cy: 214, r: 24, fill: 'none', stroke: 'rgba(242,227,194,.6)', 'stroke-width': 2, 'stroke-dasharray': '4 5', opacity: 0 }, world);
    const o1 = ok(world, 600, 196, 34), lDi = L(world, 742, 130, '方向是对的', GOLD, 24), lHi = L(svg, 500, 52, '还要高得多', GOLD, 28);
    me.show(tl, tE - .2); me.breathe(tl, tE, tHi + 6);
    me.pose(tl, tPo + .1, 'pointUp', .6); me.to(tl, tPo + .3, .5, { head: -18 }); me.face(tl, tPo + .4, 'look'); drawOn(tl, ray, tPo + .7, 1);
    popIn(tl, o1, tRi + .1); SHOW(tl, lDi, tDi + .1); me.face(tl, tDi + .2, 'smile');
    on(tl, reach, tHi, .4); tl.to([lDi, o1], { opacity: 0, duration: .5 }, tHi + .2);
    tl.to(world, { scale: .45, svgOrigin: `470 ${GY}`, duration: 2.4, ease: 'power2.inOut' }, tHi + .4); on(tl, sky, tHi + .6, 1.6); twinkle(tl, sky, tHi + 1.6, tHi + 10);
    SHOW(tl, lHi, AT('还要高得多') - .3); me.face(tl, tHi + 1.6, 'wow');
  };

  // ════════ 一个词接一个词地往外冒 ════════
  // ── 海边看日出：天刚亮，人站在沙滩上；嘴里一个劲地冒出小星星；太阳从海里升起来——“太大了”“太亮了”……后面接不上了
  A.sunrise6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 372, HZ = 150, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSe = OPT(AT, s, 'see', t0 + 1.4), tBe = OPT(AT, s, 'beauty', tSe + 1.3), tWo = OPT(AT, s, 'words', tBe + 2.4), tFi = OPT(AT, s, 'first', tWo + 2.8),
      tBi = OPT(AT, s, 'big', tFi + 3.4), tBr = OPT(AT, s, 'bright', tBi + .9), tSt = OPT(AT, s, 'stuck', tBr + .9);
    const cid = 'sr' + Math.random().toString(36).slice(2, 8), defs = svg.querySelector('defs') || mk('defs', {}, svg), cp = mk('clipPath', { id: cid }, defs); mk('rect', { x: 0, y: -400, width: 1000, height: 400 + HZ }, cp);
    const sk = mk('g', { 'clip-path': `url(#${cid})` }, svg), haze = glow(sk, 720, HZ, 240, { a: .35, c0: '#ffd9a0', c1: '#f0a070' }), sun = glow(sk, 720, HZ + 76, 62, { a: .95, rays: 14, c0: '#fff2c4', c1: '#ffc074' });
    P(svg, `M40,${HZ} L960,${HZ}`, { c: 'rgba(156,195,221,.6)', w: 2 }); const sea = seaG(svg, 60, 940, HZ + 22, 3, SEA);
    const glit = P(svg, `M690,${HZ + 14} L750,${HZ + 14} M670,${HZ + 34} L770,${HZ + 34} M700,${HZ + 54} L740,${HZ + 54}`, { c: 'rgba(255,214,150,.7)', w: 3, op: 0 });
    const shore = P(svg, `M40,${HZ + 92} Q300,${HZ + 78} 520,${HZ + 90} T960,${HZ + 86}`, { c: 'rgba(224,204,164,.45)', w: 2, op: 0 });
    ground(svg, 60, 940, GY, { a: .34, c: '#e0cca4' });
    const me = person(svg, { x: 300, y: GY, h: 150, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const b1 = bub(svg, 430, 96, 130, 316, 230, '太大了'), b2 = bub(svg, 560, 50, 130, 322, 228, '太亮了'), b3 = bub(svg, 176, 120, 110, 292, 232, '……');
    on(tl, [sea.g, haze, shore], tE - .3, 1.2); me.show(tl, tE - .2); me.breathe(tl, tE, tSt + 6); bob(tl, sea.ws, tE, tSt + 6);
    me.to(tl, tSe + .2, .5, { head: -6 }); me.face(tl, tSe + .3, 'look'); me.face(tl, tBe + .3, 'wow');
    [0, 1, 2, 3].forEach(i => sparkle(tl, svg, 334 + (i % 2) * 18, 224 - i * 12, tWo + .2 + i * .55, { r: 16 }));
    on(tl, sun, tFi, .8); tl.fromTo(sun, { y: 0 }, { y: -150, duration: 6, ease: 'sine.out', immediateRender: false }, tFi); tl.to(haze, { opacity: .9, duration: 3 }, tFi); on(tl, glit, tFi + 1.5, 1.5);
    me.pose(tl, tFi + .5, 'open', .9); me.face(tl, tFi + 1, 'wow');
    POP(tl, b1, tBi + .05); me.talk(tl, tBi + .05, .6); POP(tl, b2, tBr + .05); me.talk(tl, tBr + .05, .6); tl.to(sun, { scale: 1.15, svgOrigin: `720 ${HZ + 76}`, duration: 1 }, tBr);
    POP(tl, b3, tSt + .1); me.face(tl, tSt + .2, 'O'); me.pose(tl, tSt + .4, { a1: 30, e1: 120, a2: 20, e2: 60 }, .8);
  };

  // ── 奥古斯丁看的不是日出：海边站着奥古斯丁，太阳在天上；可他抬头看的是比太阳大得多的一片光（造日出的那一位，只画成光）
  A.maker6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 318, HZ = 120, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNo = OPT(AT, s, 'notsun', t0 + 1.4), tMa = OPT(AT, s, 'maker', tNo + 1.8);
    const sky = mk('g', { transform: 'translate(0,60) scale(1,.5)' }, svg), big = glow(sky, 500, 120, 300, { a: .5, rays: 18, ray: .2 });   // 压扁的一大片光：整片天都亮了，边上是软的，不出画
    const sun = glow(svg, 740, 70, 40, { a: .9, rays: 12, c0: '#fff2c4', c1: '#ffc074' });
    P(svg, `M40,${HZ} L960,${HZ}`, { c: 'rgba(156,195,221,.6)', w: 2 }); const sea = seaG(svg, 60, 940, HZ + 20, 3, SEA); gsap.set(sea.g, { opacity: 1 });
    ground(svg, 60, 940, GY, { a: .34, c: '#e0cca4' });
    const au = person(svg, { x: 300, y: GY, h: 124, op: 0, beard: true }); au.face(tl, 0, 'wow', .01);
    on(tl, sun, tE - .3, .8); au.show(tl, tE - .2); au.breathe(tl, tE, tMa + 6); bob(tl, sea.ws, tE, tMa + 6); au.to(tl, tE, .01, { head: -6 });
    tl.to(sun, { opacity: .45, scale: .8, svgOrigin: '740 70', duration: 1 }, tNo + .2); au.to(tl, tNo + .3, .8, { head: -22 }); au.face(tl, tNo + .4, 'look');
    tl.to(big, { opacity: 1, duration: 2, ease: 'sine.inOut' }, tMa); au.pose(tl, tMa + .4, 'open', 1); au.face(tl, tMa + .6, 'content');
    tl.to(big._rays, { rotation: 8, svgOrigin: '500 120', duration: 8, ease: 'none' }, tMa);
  };

  // ════════ 光的比方 ════════
  // ── 屋里的一切都是借着光看见的：窗外的太阳、一道光照进来；桌子、墙上的画、人的脸都被照亮了——光本身却看不见（那一道光慢慢淡掉，东西还亮着）；
  //    直勾勾去看太阳，眼睛受不了（捂住眼睛）
  A.light6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 362, tE = tEnter(AT, s);
    const t0 = AT(s.at), tIs = OPT(AT, s, 'isl', t0 + 1), tSe = OPT(AT, s, 'see', tIs + 1), tBy = OPT(AT, s, 'by', tSe + 1.6), tWh = OPT(AT, s, 'where', tBy + 1),
      tEv = OPT(AT, s, 'every', tWh + .9), tSf = OPT(AT, s, 'self', tEv + 1.1), tLi = OPT(AT, s, 'lit', tSf + 2.2), tWa = OPT(AT, s, 'wall', tLi + 1.6), tFa = OPT(AT, s, 'face', tWa + .4),
      tIn = OPT(AT, s, 'inv', tFa + 1), tSu = OPT(AT, s, 'sun', tIn + 1.8), tEy = OPT(AT, s, 'eyes', tSu + 2.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const W = winG(svg, 90, 60, 170, 150, { fill: 'rgba(120,160,200,.25)' }), sun = glow(W.inner, 175, 110, 34, { a: .95, rays: 10, c1: '#ffd27a' }); gsap.set(sun, { opacity: .5 });
    const room = mk('g', { opacity: .3 }, svg), tb = desk(room, 580, 760, 286, GY, { op: 1 }), cup = P(room, 'M650,286 L652,266 L670,266 L672,286 M672,272 q8,2 0,10', { c: SOFT, w: 2.4 });
    const pic = canvasG(room, 850, 140, 100, 76, 'mt'); gsap.set(pic, { opacity: 1 });
    const beam = mk('path', { d: `M98,210 L252,210 L600,${GY} L330,${GY} Z`, fill: 'rgba(255,230,170,.17)', opacity: 0 }, svg);
    const me = person(svg, { x: 430, y: GY, h: 180, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const hl = [P(svg, `M572,286 L768,286 M580,286 L580,${GY} M760,286 L760,${GY}`, { c: '#f3d38c', w: 3.4, op: 0 }), mk('rect', { x: 800, y: 102, width: 100, height: 76, fill: 'none', stroke: '#f3d38c', 'stroke-width': 3.4, opacity: 0 }, svg),
      mk('circle', { cx: 438, cy: 200, r: 26, fill: 'rgba(255,226,160,.16)', stroke: '#f3d38c', 'stroke-width': 2.4, opacity: 0 }, svg)];
    const lb = [L(svg, 670, 250, '桌子', GOLD, 24), L(svg, 850, 70, '墙', GOLD, 24), L(svg, 520, 150, '人的脸', GOLD, 24)], lIn = L(svg, 340, 300, '光本身你看不见', SOFT, 24);
    const q = qm(svg, 430, 140, 46);
    on(tl, W, tE - .3, .7); me.show(tl, tE - .2); me.breathe(tl, tE, tEy + 6); me.face(tl, tE, 'look');
    tl.to(sun, { opacity: 1, duration: .8 }, tIs); sparkle(tl, svg, 175, 110, tIs + .2, { n: 5, r: 30 });
    me.to(tl, tSe + .1, .6, { head: -8 }); me.turn(tl, tSe + .8, -1); me.turn(tl, tSe + 1.5, 1);
    on(tl, beam, tBy, 1); tl.to(room, { opacity: 1, duration: 1.2 }, tBy + .1); me.face(tl, tBy + .3, 'smile');
    popIn(tl, q, tWh + .1); me.turn(tl, tWh + .3, -1); me.turn(tl, tWh + .9, 1); fadeOut(tl, q, tEv, .3);
    [[180, 300], [700, 200], [850, 250], [300, 120]].forEach(([x, y], i) => sparkle(tl, svg, x, y, tEv + .1 + i * .25, { n: 4, r: 22 }));
    me.pose(tl, tSf + .2, { a1: 78, e1: 10, a2: 10, e2: 10 }, .6); me.turn(tl, tSf + .1, -1); me.to(tl, tSf + .8, .8, { a1: 60 }); me.face(tl, tSf + .6, 'look');
    me.turn(tl, tLi - .2, 1); me.pose(tl, tLi - .1, 'relax', .5); [tLi, tWa, tFa].forEach((t, i) => { on(tl, hl[i], t + .05, .4); SHOW(tl, lb[i], t + .1); });
    tl.to(beam, { opacity: .05, duration: 1.4 }, tIn); SHOW(tl, lIn, tIn + .1); tl.to([...hl, ...lb], { opacity: 0, duration: .8 }, tIn + .8);
    fadeOut(tl, lIn, tSu - .2, .4); me.turn(tl, tSu, -1); me.to(tl, tSu + .2, .6, { head: -20 }); tl.to(sun, { scale: 1.8, svgOrigin: '175 110', duration: 1.6, ease: 'power2.in' }, tSu + .3); me.face(tl, tSu + .4, 'look');
    me.pose(tl, tEy + .05, { a1: 150, e1: 150, a2: 140, e2: 150, head: 14, lean: -4 }, .35); me.face(tl, tEy + .1, 'squeeze'); me.shakeBody(tl, tEy + .3, .8, .5); tl.to(sun._rays, { opacity: .4, duration: .2, yoyo: true, repeat: 3 }, tEy + .2);
  };

  // ════════ 抓 ════════
  // ── 人活着总想抓住点什么：钱（几枚金币）、人（拉住一个朋友不放）、健康（一颗心）、一个说法（一张写满字的纸）——都抱在怀里，以为就安全了（外面一圈虚线）
  A.grab6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGr = OPT(AT, s, 'grab', t0 + 2.8), tMo = OPT(AT, s, 'money', tGr + 1.6), tPp = OPT(AT, s, 'ppl', tMo + .9), tHe = OPT(AT, s, 'health', tPp + .9),
      tId = OPT(AT, s, 'idea', tHe + .9), tSa = OPT(AT, s, 'safe', tId + 1.4);
    ground(svg, 80, 920, GY, { a: .3 });
    const me = person(svg, { x: 500, y: GY, h: 184, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const cg = mk('g', { opacity: 0 }, svg); [[120, 334], [148, 334], [134, 318]].forEach(([x, y]) => gsap.set(coinG(cg, x, y, 13), { opacity: 1 }));
    const fr = person(svg, { x: 276, y: GY, h: 160, op: 0, dress: true }); fr.face(tl, 0, 'neutral', .01);
    const hg = heartG(svg, 770, 150, 26, { fill: 'rgba(224,120,120,.3)', c: '#e89a9a' }); hg._o = '770 150';
    const pp = mk('g', { opacity: 0 }, svg); mk('rect', { x: 760, y: 226, width: 60, height: 76, rx: 4, fill: 'rgba(242,227,194,.14)', stroke: LIGHT, 'stroke-width': 2 }, pp);
    P(pp, 'M770,244 L810,244 M770,258 L806,258 M770,272 L810,272 M770,286 L798,286', { c: 'rgba(242,227,194,.7)', w: 1.6 });
    const lb = [L(svg, 134, 284, '钱', GOLD, 26), L(svg, 276, 168, '人', SOFT, 26), L(svg, 770, 98, '健康', SOFT, 26), L(svg, 870, 270, '一个说法', SOFT, 24)];
    const safe = mk('ellipse', { cx: 520, cy: 260, rx: 170, ry: 120, fill: 'none', stroke: 'rgba(242,227,194,.5)', 'stroke-width': 2, 'stroke-dasharray': '6 8', opacity: 0 }, svg), lSa = L(svg, 520, 120, '就安全了', SOFT, 26);
    me.show(tl, tE - .2); me.breathe(tl, tE, tSa + 6); on(tl, [cg, pp], tE - .1, .6); on(tl, hg, tE - .1, .6); fr.show(tl, tE);
    me.pose(tl, tGr + .1, 'open', .5); me.face(tl, tGr + .2, 'look'); me.turn(tl, tGr + .8, -1); me.turn(tl, tGr + 1.3, 1);
    me.turn(tl, tMo - .2, -1); me.pose(tl, tMo, 'reach', .35); SHOW(tl, lb[0], tMo + .05); tl.to(cg, { x: 352, y: -66, scale: .8, svgOrigin: '134 328', duration: .6, ease: 'power2.in' }, tMo + .35); me.pose(tl, tMo + .7, 'carry', .3);
    me.pose(tl, tPp, 'reach', .35); SHOW(tl, lb[1], tPp + .05); fr.walk(tl, tPp + .3, 404, .7); fr.face(tl, tPp + .4, 'worry'); me.pose(tl, tPp + .9, { a1: 64, e1: 40, a2: 40, e2: 70 }, .3);
    me.turn(tl, tHe - .2, 1); me.pose(tl, tHe, 'reach', .35); SHOW(tl, lb[2], tHe + .05); tl.to(hg, { x: -224, y: 96, scale: .8, svgOrigin: '770 150', duration: .6, ease: 'power2.in' }, tHe + .35);
    me.pose(tl, tId, 'reach', .35); SHOW(tl, lb[3], tId + .05); tl.to(pp, { x: -230, y: 4, scale: .7, svgOrigin: '790 264', duration: .6, ease: 'power2.in' }, tId + .35);
    tl.to(lb, { opacity: 0, duration: .5 }, tSa - .3); me.pose(tl, tSa, 'hug', .5); me.face(tl, tSa + .2, 'grin'); on(tl, safe, tSa + .3, .8); SHOW(tl, lSa, AT('就安全了') - .3);
  };

  // ── 祷告成了遥控器：跪着的人想抓住那团光（抛出去的绳子够不着）；心里一张清单（要祂办的事）；举起遥控器冲着光按——光没有跟着动
  A.remote6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 332, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGr = OPT(AT, s, 'grab', t0 + 1.4), tWo = OPT(AT, s, 'work', tGr + 1.8), tRe = OPT(AT, s, 'remote', tWo + 2), tPr = OPT(AT, s, 'press', tRe + 2.2);
    ground(svg, 80, 920, GY, { a: .3 });
    const lt = glow(svg, 800, 130, 70, { a: .92, rays: 12 });
    const me = person(svg, { x: 330, y: GY, h: 180, op: 0 }); me.face(tl, 0, 'neutral', .01); me.pose(tl, 0, 'kneel', .01);
    const rope = P(svg, 'M380,214 Q520,50 646,262', { c: '#d9b87c', w: 2.6, dash: '7 7', op: 0 });
    const th = bubble(svg, 180, 84, 170, 110, 300, 190, { kind: 'think', c: SOFT });
    [0, 1, 2].forEach(i => { mk('rect', { x: 128, y: 56 + i * 22, width: 12, height: 12, rx: 2, fill: 'none', stroke: SOFT, 'stroke-width': 1.6 }, th.inner); P(th.inner, `M150,${62 + i * 22} L${224 - i * 14},${62 + i * 22}`, { c: SOFT, w: 1.8 }); });
    const rc = remoteH(me.root); me.hold(rc, 1, 0, 0, 0);
    const sig = arcs(svg, 420, 188, 1, 3, 16, COOL, -14);
    const lRe = L(svg, 420, 120, '遥控器', COOL, 26), lPr = L(svg, 600, 300, '按一下……', SOFT, 24);
    on(tl, lt, tE - .3, 1); me.show(tl, tE - .2); me.breathe(tl, tE, tPr + 6);
    me.pose(tl, tGr, 'kneel', .5, { a1: 104, e1: 0, a2: 98, e2: 6, lean: 8, head: -8 }); me.face(tl, tGr + .2, 'look'); drawOn(tl, rope, tGr + .3, .9); tl.to(rope, { opacity: 0, duration: .5 }, tGr + 1.7);
    POP(tl, th, tWo + .1); me.pose(tl, tWo, 'kneel', .5); me.face(tl, tWo + .2, 'smile');
    UNPOP(tl, th, tRe - .2); on(tl, rc, tRe, .3); me.pose(tl, tRe + .1, 'kneel', .5, { a1: 82, e1: 6 }); SHOW(tl, lRe, tRe + .2);
    send(tl, sig, tPr + .1, 2, .6); send(tl, sig, tPr + 1.6, 2, .5); SHOW(tl, lPr, tPr + .2); me.face(tl, tPr + 1.3, 'frown'); me.shakeBody(tl, tPr + 1.5, .6, .5);
    me.face(tl, tPr + 2.6, 'look');
  };

  // ════════ 写书的人 ════════
  // ── 一本摊开的书，写书的人只画成上面的一团光（一道金线落在纸上）；书里的人长大、变老、死了，一页一页翻过去；书里过了五十年，写书的人一点没变老
  A.author6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), tE = tEnter(AT, s);
    const t0 = AT(s.at), tGr = OPT(AT, s, 'grow', t0 + 2.4), tOl = OPT(AT, s, 'old', tGr + 1.6), tDi = OPT(AT, s, 'die', tOl + .8), tPa = OPT(AT, s, 'page', tDi + .8),
      tFi = OPT(AT, s, 'fifty', tPa + 2), tNo = OPT(AT, s, 'notold', tFi + 2.6);
    const lt = glow(svg, 500, 64, 52, { a: .92, rays: 10 });
    const BX = 500, BY = 140, BW = 480, BH = 200;
    const book = mk('g', { opacity: 0 }, svg), S = { fill: 'rgba(242,227,194,.16)', stroke: LIGHT, 'stroke-width': 2.4, 'stroke-linejoin': 'round' };
    mk('path', { d: `M${BX},${BY + 10} Q${BX - BW * .25},${BY - 8} ${BX - BW / 2},${BY} L${BX - BW / 2},${BY + BH} Q${BX - BW * .25},${BY + BH - 8} ${BX},${BY + BH + 10} Z`, ...S }, book);
    mk('path', { d: `M${BX},${BY + 10} Q${BX + BW * .25},${BY - 8} ${BX + BW / 2},${BY} L${BX + BW / 2},${BY + BH} Q${BX + BW * .25},${BY + BH - 8} ${BX},${BY + BH + 10} Z`, ...S }, book);
    P(book, [0, 1, 2, 3, 4, 5, 6].map(i => `M${BX - BW / 2 + 24},${BY + 34 + i * 22} L${BX - 22},${BY + 38 + i * 22}`).join(' '), { c: 'rgba(242,227,194,.45)', w: 1.6 });
    const flip = mk('path', { d: `M${BX},${BY + 10} Q${BX + BW * .25},${BY - 8} ${BX + BW / 2},${BY} L${BX + BW / 2},${BY + BH} Q${BX + BW * .25},${BY + BH - 8} ${BX},${BY + BH + 10} Z`, fill: 'rgba(60,56,52,.9)', stroke: LIGHT, 'stroke-width': 2.2, opacity: 0 }, svg);
    const pen = P(svg, `M500,112 Q560,130 610,250`, { c: 'rgba(255,226,160,.85)', w: 2.2, op: 0 });
    const PG = BY + BH - 18, PX = 640;
    const kid = person(svg, { x: PX, y: PG, h: 86, op: 0, kind: 'child', hair: true }), man = person(svg, { x: PX, y: PG, h: 134, op: 0 }), old = person(svg, { x: PX, y: PG, h: 126, op: 0, beard: true });
    kid.face(tl, 0, 'happy', .01); man.face(tl, 0, 'smile', .01); old.face(tl, 0, 'tired', .01); old.pose(tl, 0, 'bow', .01, { lean: 16, head: 10 });
    const cane = staffG(old.root, 104); old.hold(cane, 1, 2, 4, 0); gsap.set(cane, { opacity: 0 });
    const grave = mk('g', { opacity: 0 }, svg); mk('path', { d: `M${PX - 22},${PG} L${PX - 22},${PG - 40} Q${PX},${PG - 62} ${PX + 22},${PG - 40} L${PX + 22},${PG} Z`, fill: 'rgba(160,160,170,.2)', stroke: '#b8b8c0', 'stroke-width': 2.4 }, grave);
    const rl = P(svg, [0, 1, 2, 3, 4, 5, 6].map(i => `M${BX + 24},${BY + 38 + i * 22} L${BX + BW / 2 - 22},${BY + 34 + i * 22}`).join(' '), { c: 'rgba(242,227,194,.45)', w: 1.6, op: 0 });
    const lFi = L(svg, 500, 386, '书里过了五十年', SOFT, 24), lNo = L(svg, 640, 60, '没有变老', GOLD, 26);
    on(tl, book, tE - .3, .7); on(tl, lt, tE - .2, 1); drawOn(tl, pen, t0 + 1, .9); kid.show(tl, t0 + 1.4, .6); kid.breathe(tl, t0 + 1.4, tGr + 1);
    kid.fade(tl, tGr + .1, 0, .5); man.show(tl, tGr + .3, .6); man.breathe(tl, tGr + .3, tOl + 1);
    man.fade(tl, tOl + .1, 0, .5); old.show(tl, tOl + .2, .6); on(tl, cane, tOl + .2, .5); old.breathe(tl, tOl + .2, tDi + 1);
    old.fade(tl, tDi + .1, 0, .5); fadeOut(tl, cane, tDi + .1, .5); on(tl, grave, tDi + .3, .6);
    fadeOut(tl, grave, tPa + .1, .3);
    [0, 1, 2].forEach(i => { const t = tPa + .3 + i * .7; tl.set(flip, { opacity: 1, scaleX: 1, svgOrigin: `${BX} ${BY + BH / 2}` }, t); tl.to(flip, { scaleX: -1, svgOrigin: `${BX} ${BY + BH / 2}`, duration: .55, ease: 'power1.inOut' }, t); tl.set(flip, { opacity: 0 }, t + .56); });
    on(tl, rl, tPa + 2.4, .6); SHOW(tl, lFi, AT('书里过了五十年') - .3); tl.to(lt, { scale: 1.08, svgOrigin: '500 64', duration: 1, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tNo);
    SHOW(tl, lNo, tNo + 1);
  };

  // ── 春天每年都来：一棵树一年又一年地开花、落花、又开花；上面一团光，一道金线连到树上（春天是神造的）；可光和树分得清清楚楚（神不是春天）
  A.spring6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 318, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNe = OPT(AT, s, 'new', t0 + 1.6), tMa = OPT(AT, s, 'made', tNe + 1.2), tNo = OPT(AT, s, 'not', tMa + 1.6);
    ground(svg, 200, 800, GY, { a: .34 });
    const tr = treeG(svg, 500, GY, 190); gsap.set(tr.leaves, { opacity: .12 });
    const bl = mk('g', { opacity: 0 }, svg); [[440, 170], [470, 140], [515, 132], [556, 160], [452, 206], [548, 196], [500, 158], [580, 210], [420, 212]].forEach(([x, y], i) => mk('circle', { cx: x, cy: y, r: 6 + (i % 3) * 2, fill: 'rgba(250,190,210,.5)', stroke: '#f4b6c8', 'stroke-width': 1.6 }, bl));
    const fls = mk('g', { opacity: 0 }, svg); [300, 344, 380, 620, 660, 704].forEach((x, i) => { P(fls, `M${x},${GY} q${i % 2 ? 4 : -4},-12 0,-22`, { c: '#9fd39a', w: 2 }); mk('circle', { cx: x, cy: GY - 25, r: 4.5, fill: i % 2 ? 'rgba(250,214,120,.6)' : 'rgba(250,190,210,.6)', stroke: i % 2 ? '#f3d38c' : '#f4b6c8', 'stroke-width': 1.4 }, fls); });
    const lt = glow(svg, 790, 74, 40, { a: .92, rays: 10 }), thr = P(svg, 'M752,92 Q672,96 596,146', { c: 'rgba(255,226,160,.85)', w: 2.4, op: 0 });   // 光在树的右上方，一道金线连到树上：春天是祂造的，祂不是春天
    on(tl, tr.g, tE - .3, .7);
    tl.to(tr.leaves, { opacity: 1, duration: .8 }, t0 + .2); tl.to(bl, { opacity: 1, duration: .8 }, t0 + .5); on(tl, fls, t0 + .6, .8);
    tl.to([tr.leaves, bl, fls], { opacity: .12, duration: .35 }, tNe - .2); tl.to([tr.leaves, bl, fls], { opacity: 1, duration: .6 }, tNe + .35);
    sparkle(tl, svg, 450, 150, tNe + .5, { r: 24 }); sparkle(tl, svg, 566, 176, tNe + .8, { r: 24 });
    on(tl, lt, tMa, .8); drawOn(tl, thr, tMa + .4, .6);
    tl.to(thr, { opacity: .25, duration: .6 }, tNo); tl.to(lt, { scale: 1.1, svgOrigin: '790 74', duration: .8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tNo + .2);
  };

  // ── 被蛀空的树：外面好好的（打个勾）；里面早被虫蛀空了（树干透出来一个黑洞、几条小虫）；一阵风吹过来，树倒了；路过的人一看：里面早就空了
  A.hollow6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 362, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFi = OPT(AT, s, 'fine', t0 + 1), tWo = OPT(AT, s, 'worm', tFi + 1.4), tWi = OPT(AT, s, 'wind', tWo + 2.4), tFa = OPT(AT, s, 'fall', tWi + 1.2), tFo = OPT(AT, s, 'found', tFa + .8);
    ground(svg, 60, 940, GY, { a: .34 });
    const tree = mk('g', { opacity: 0 }, svg);
    mk('path', { d: `M452,${GY} Q446,250 458,140 L486,140 Q498,250 494,${GY} Z`, fill: 'rgba(160,120,80,.35)', stroke: WOOD, 'stroke-width': 3 }, tree);
    P(tree, 'M462,170 Q430,140 404,128 M484,178 Q520,146 548,136 M470,146 Q466,110 476,86', { c: WOOD, w: 4 });
    const crown = mk('g', {}, tree); [[470, 90, 78, 50], [400, 124, 52, 36], [548, 128, 54, 38], [430, 80, 44, 32], [520, 76, 46, 34]].forEach(([x, y, rx, ry]) => mk('ellipse', { cx: x, cy: y, rx, ry, fill: rgba(GREEN, .26), stroke: GREEN, 'stroke-width': 2 }, crown));
    const hole = mk('g', { opacity: 0 }, tree); mk('path', { d: `M462,${GY - 10} Q456,260 468,164 L478,164 Q488,260 484,${GY - 10} Z`, fill: 'rgba(12,10,8,.9)', stroke: 'rgba(242,227,194,.45)', 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }, hole);
    P(hole, `M470,200 q3,-4 6,0 t6,0 M466,260 q3,-4 6,0 t6,0 M472,310 q3,-4 6,0 t6,0`, { c: '#e8d8a0', w: 1.8 });
    const wind = mk('g', { opacity: 0 }, svg); [0, 1, 2].forEach(i => gsap.set(windP(wind, 640, 100 + i * 56, 260, 14), { opacity: 1 }));
    const o1 = ok(svg, 600, 160, 44), stump = mk('g', { opacity: 0 }, svg);
    mk('path', { d: `M452,${GY} L456,${GY - 34} L494,${GY - 34} L494,${GY} Z`, fill: 'rgba(160,120,80,.35)', stroke: WOOD, 'stroke-width': 3 }, stump); mk('ellipse', { cx: 475, cy: GY - 34, rx: 19, ry: 6, fill: 'rgba(12,10,8,.95)', stroke: WOOD, 'stroke-width': 2 }, stump);
    const p1 = person(svg, { x: 940, y: GY, h: 176, op: 0, f: -1 }), p2 = person(svg, { x: 1000, y: GY, h: 166, op: 0, f: -1, dress: true });
    [p1, p2].forEach(p => p.face(tl, 0, 'neutral', .01));
    const lWo = L(svg, 640, 260, '蛀空了', BADL, 26), lFo = L(svg, 640, 110, '里面早就空了', BADL, 26);
    on(tl, tree, tE - .3, .8); popIn(tl, o1, tFi + .1); tl.to(o1, { opacity: 0, duration: .4 }, tWo - .1);
    on(tl, hole, tWo + .1, .8); SHOW(tl, lWo, AT('蛀空了') - .3);
    on(tl, wind, tWi, .4); tl.fromTo(wind, { x: 200 }, { x: -420, duration: 2.4, ease: 'none', immediateRender: false }, tWi); tl.to(tree, { rotation: -4, svgOrigin: `475 ${GY}`, duration: .35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tWi + .2);
    fadeOut(tl, [wind, lWo], tFa + .4, .5); on(tl, stump, tFa, .1); tl.to(tree, { rotation: -82, svgOrigin: `475 ${GY - 34}`, duration: .9, ease: 'power2.in' }, tFa); tl.to(tree, { opacity: .7, duration: .6 }, tFa + 1);
    sparkle(tl, svg, 330, GY - 20, tFa + .9, { r: 30, c: SAND });
    [p1, p2].forEach((p, i) => { p.show(tl, tFo - .6 + i * .2, .4); p.walk(tl, tFo - .6 + i * .2, 560 + i * 90, 1.4); p.face(tl, tFo + 1, 'wow'); p.to(tl, tFo + 1, .5, { head: 12, lean: 8 }); });
    SHOW(tl, lFo, AT('里面早就空了') - .3);
  };

  // ════════ 我们忙，神行而不息 ════════
  // ── 人忙乱的样子：桌前一个人，电话响个不停，一张张纸飞来飞去，越忙越乱；一天一百件事；到了晚上（天黑了、月亮出来），瘫在沙发上，累得一句话说不出来
  A.busy6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMe = OPT(AT, s, 'messy', t0 + 1.6), tRu = OPT(AT, s, 'rush', tMe + 1), tHu = OPT(AT, s, 'hundred', tRu + 1.2), tNi = OPT(AT, s, 'night', tHu + 2.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const dk = desk(svg, 360, 600, 268, GY, { op: 0 }), ph = mk('rect', { x: 556, y: 246, width: 30, height: 20, rx: 4, fill: 'rgba(60,64,80,.8)', stroke: '#c9d6ea', 'stroke-width': 2, opacity: 0 }, svg), ring = arcs(svg, 594, 240, 1, 3, 12, COOL, -20);
    const ck = clockG(svg, 760, 104, 34);
    const me = person(svg, { x: 470, y: GY, h: 184, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const ps = [[400, 236], [440, 230], [510, 234], [380, 250], [530, 250]].map(([x, y]) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 14, y: y - 18, width: 28, height: 36, rx: 2, fill: 'rgba(242,227,194,.16)', stroke: LIGHT, 'stroke-width': 1.6 }, g); g._o = `${x} ${y}`; return g; });
    const fly = [[-160, -130, -40], [-40, -190, 30], [150, -170, 60], [-230, -40, -80], [260, -60, 90]];
    const lHu = L(svg, 800, 210, '一百件事', BADL, 28);
    const night = starsG(svg, 16, 560, 980, 24, 170, 5), moon = mk('path', { d: 'M880,50 a28,28 0 1 0 22,46 a22,22 0 1 1 -22,-46 Z', fill: 'rgba(240,230,190,.4)', stroke: '#efe3b8', 'stroke-width': 2, opacity: 0 }, svg);
    const sofa = sofaG(svg, 640, 820, 300, GY), b = bub(svg, 820, 190, 100, 760, 250, '……');
    on(tl, [dk, ph, ck.g, ...ps], tE - .3, .6); me.show(tl, tE - .2); me.breathe(tl, tE, tNi + 6); send(tl, ring, t0 + .3, 3, .6);
    me.pose(tl, tMe, 'shrug', .3); me.face(tl, tMe + .1, 'worry'); ps.forEach((g, i) => tl.to(g, { x: fly[i][0], y: fly[i][1], rotation: fly[i][2], svgOrigin: g._o, duration: 1.1, ease: 'power2.out' }, tMe + .1 + i * .08));
    me.turn(tl, tMe + .6, -1); me.turn(tl, tMe + 1, 1); send(tl, ring, tRu, 3, .5); me.shakeBody(tl, tRu + .1, 1.2, .8); me.sweat(tl, tRu + .3); me.face(tl, tRu + .2, 'frown');
    tl.to(ck.hand, { rotation: 720, svgOrigin: ck.o, duration: 1.6, ease: 'power1.inOut' }, tRu);
    SHOW(tl, lHu, AT('一百件事') - .3); fadeOut(tl, ps, tHu + .4, .6);
    on(tl, night, tNi, 1.2); twinkle(tl, night, tNi + 1.2, tNi + 8); on(tl, moon, tNi + .4, .8); fadeOut(tl, [lHu, ck.g], tNi, .5); tl.to([dk, ph], { opacity: .4, duration: 1 }, tNi); me.walk(tl, tNi + .1, 700, 1); me.pose(tl, tNi + 1.2, 'sit', .6); on(tl, sofa, tNi, .6);
    me.face(tl, tNi + 1.3, 'tired'); me.to(tl, tNi + 1.4, .8, { head: 16, lean: -10 }); POP(tl, b, tNi + 1.8);
  };

  // ── 神总持万机：中间一团安安静静的光；左边星星绕着转，下面一颗心一下一下地跳，右边一只麻雀落到地上；每一样都有一根细细的金线连着光——一刻不停，可一点也不乱
  A.stars6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), tE = tEnter(AT, s);
    const t0 = AT(s.at), tAl = OPT(AT, s, 'all', t0 + 1.3), tSt = OPT(AT, s, 'orbit', tAl + 2.2), tHe = OPT(AT, s, 'heart', tSt + 1.2), tBi = OPT(AT, s, 'bird', tHe + 1.2),
      tNo = OPT(AT, s, 'nonstop', tBi + 2.4), tCa = OPT(AT, s, 'calm', tNo + 1.6), tOr = OPT(AT, s, 'order', tCa + 1.4), END = tOr + 6;
    const lt = glow(svg, 500, 180, 92, { a: .9, rays: 14 });
    const dust = starsG(svg, 90, 40, 960, 20, 380, 5);
    const orb = mk('g', { opacity: 0 }, svg); mk('ellipse', { cx: 190, cy: 150, rx: 110, ry: 40, fill: 'none', stroke: 'rgba(242,227,194,.3)', 'stroke-width': 1.4 }, orb); mk('circle', { cx: 190, cy: 150, r: 8, fill: '#fff1c8' }, orb);
    const st3 = mk('g', {}, orb); [[300, 150], [80, 150], [190, 110]].forEach(([x, y], i) => mk('path', { d: `M${x},${y - 9} L${x + 3},${y - 3} L${x + 9},${y} L${x + 3},${y + 3} L${x},${y + 9} L${x - 3},${y + 3} L${x - 9},${y} L${x - 3},${y - 3} Z`, fill: '#fff1c8' }, st3));
    const hg = heartG(svg, 500, 330, 24, { fill: 'rgba(224,120,120,.3)', c: '#e89a9a' }); hg._o = '500 330';
    P(svg, 'M760,330 L900,330', { c: 'rgba(205,191,163,.5)', w: 2 });
    const sp = sparrowG(svg, 830, 330, 1.2, -1);
    const thr = [P(svg, 'M420,170 Q320,150 290,150', { c: 'rgba(255,226,160,.5)', w: 1.6, dash: '3 6', op: 0 }), P(svg, 'M500,270 L500,304', { c: 'rgba(255,226,160,.5)', w: 1.6, dash: '3 6', op: 0 }), P(svg, 'M580,200 Q760,240 820,300', { c: 'rgba(255,226,160,.5)', w: 1.6, dash: '3 6', op: 0 })];
    const lb = [L(svg, 190, 228, '星星怎么转', SOFT, 24), L(svg, 500, 386, '你的心怎么跳', SOFT, 24), L(svg, 840, 380, '一只麻雀', SOFT, 24)], lCa = L(svg, 500, 52, '安安静静', GOLD, 28);
    on(tl, lt, tE - .3, 1); tl.to(lt, { scale: 1.04, svgOrigin: '500 180', duration: 2, yoyo: true, repeat: Math.max(1, Math.round((END - tE) / 2)) | 1, ease: 'sine.inOut' }, tE + .6);
    on(tl, dust, tAl, 1.2); twinkle(tl, dust, tAl + .8, END);
    on(tl, orb, tSt - .2, .6); tl.to(st3, { rotation: 360, svgOrigin: '190 150', duration: 6, repeat: Math.max(0, Math.round((END - tSt) / 6)), ease: 'none' }, tSt); on(tl, thr[0], tSt + .2, .6); SHOW(tl, lb[0], tSt + .1);
    on(tl, hg, tHe - .2, .5); tl.to(hg, { scale: 1.18, svgOrigin: '500 330', duration: .3, yoyo: true, repeat: Math.max(1, Math.round((END - tHe) / .6)) * 2 - 1, ease: 'sine.inOut' }, tHe); on(tl, thr[1], tHe + .2, .6); SHOW(tl, lb[1], tHe + .1);
    on(tl, sp, tBi, .3); tl.fromTo(sp, { x: 80, y: -170 }, { x: 0, y: 0, duration: 1.2, ease: 'power2.out', immediateRender: false }, tBi); on(tl, thr[2], tBi + .6, .6); SHOW(tl, lb[2], tBi + .1);
    tl.to(sp, { rotation: 20, svgOrigin: '830 330', duration: .25, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tBi + 1.6);
    tl.to(lb, { opacity: 0, duration: .6 }, tCa - .2); SHOW(tl, lCa, AT(['安安静静', 1]) - .3);
  };

  // ── 托着世界的人：一个人双手举着一个地球，累得直哆嗦、冒汗；手一松，地球往下一沉、裂开几道缝，赶紧又顶上去
  A.world6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFe = OPT(AT, s, 'feel', t0 + 2.4), tFa = OPT(AT, s, 'fall', tFe + 1.6), tHo = OPT(AT, s, 'hold', tFa + 1.8), END = tHo + 6;
    ground(svg, 220, 780, GY, { a: .34 });
    const G = globeG(svg, 500, 108, 68), cr = mk('g', { opacity: 0 }, svg); [[470, 70], [520, 96], [494, 132]].forEach(([x, y]) => crackP(cr, x, y, 4, 10));
    const me = person(svg, { x: 500, y: GY, h: 176, op: 0 }); me.face(tl, 0, 'worry', .01); me.pose(tl, 0, 'up', .01, { head: -6 });
    on(tl, G, tE - .3, .7); me.show(tl, tE - .2); me.breathe(tl, tE, END); spin(tl, G, 68, tE, END);
    me.shakeBody(tl, tE + .3, 2.4, .35); me.sweat(tl, tFe + .2); me.face(tl, tFe + .2, 'tired');
    me.pose(tl, tFa, 'reachUp', .5, { a1: 120, e1: 40, a2: 112, e2: 46 }); tl.to(G, { y: 34, duration: .5, ease: 'power2.in' }, tFa); on(tl, cr, tFa + .4, .2); tl.to(cr, { y: 34, duration: .01 }, tFa);
    me.face(tl, tFa + .4, 'shout'); me.pose(tl, tFa + .9, 'up', .4, { head: -6 }); tl.to([G, cr], { y: 0, duration: .4, ease: 'power2.out' }, tFa + .9); me.shakeBody(tl, tFa + 1.3, 3, .6); me.face(tl, tFa + 1.4, 'tired');
    me.sweat(tl, tHo + .3); me.to(tl, tHo + .2, .8, { lean: 4 });
  };

  // ── 托着世界的是那位行而不息的神：一大片光把地球接过去、托在里头（不画手）；人放下手来，坐到地上歇一口气；地球照样慢慢转，一点没塌
  A.world6b = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDo = OPT(AT, s, 'down', t0 + 5.4), tQu = OPT(AT, s, 'quiet', tDo + 1.8), tFi = OPT(AT, s, 'fine', tQu + 1.4), END = tFi + 6;
    ground(svg, 220, 780, GY, { a: .34 });
    const lt = glow(svg, 500, 100, 190, { a: .85, rays: 14 });
    const G = globeG(svg, 500, 108, 68);
    const me = person(svg, { x: 500, y: GY, h: 176, op: 0 }); me.face(tl, 0, 'tired', .01); me.pose(tl, 0, 'up', .01, { head: -6 });
    const puff = mk('g', { opacity: 0 }, svg); P(puff, 'M560,268 q10,-8 20,0 t20,0', { c: 'rgba(242,227,194,.6)', w: 2 });
    on(tl, G, tE - .3, .6); me.show(tl, tE - .2); me.breathe(tl, tE, END); spin(tl, G, 68, tE, END); me.shakeBody(tl, tE + .1, 1, .3);
    tl.to(lt, { opacity: 1, duration: 1.6, ease: 'sine.inOut' }, t0 + .2); tl.to(G, { y: -22, duration: 1.6, ease: 'sine.inOut' }, t0 + .8); me.face(tl, t0 + 1.2, 'wow'); me.to(tl, t0 + 1, .6, { head: -14 });
    me.pose(tl, tDo, 'relax', .9); me.face(tl, tDo + .5, 'content'); me.walk(tl, tDo + .9, 340, 1.2); me.turn(tl, tDo + 2.2, 1);
    me.pose(tl, tQu, 'sitFloor', .9); me.face(tl, tQu + .6, 'content');
    tl.fromTo(puff, { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: 20, y: -16, duration: .8, immediateRender: false }, tFi + .3); tl.to(puff, { opacity: 0, duration: .6 }, tFi + 1.1);
    tl.to(lt, { scale: 1.05, svgOrigin: '500 100', duration: 2, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tFi);
  };

  // ════════ 天上的飞鸟 ════════
  // ── 几只鸟从天上飞过；不种（一袋种子打叉）、不收（一片麦子打叉）、不积蓄在仓里（谷仓打叉）；上面一团光，一粒粒食物落下来，一只麻雀落地啄食
  A.birds6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 320), GY = 296, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBi = OPT(AT, s, 'birds', t0 + .8), tNs = OPT(AT, s, 'nosow', tBi + 1.6), tNr = OPT(AT, s, 'noreap', tNs + .8), tNb = OPT(AT, s, 'nobarn', tNr + .8),
      tFe = OPT(AT, s, 'feed', tNb + 1.8), tSp = OPT(AT, s, 'sparrow', tFe + 2.4), tHe = OPT(AT, s, 'heart', tSp + 1.6), END = tHe + 6;
    ground(svg, 60, 940, GY, { a: .34 });
    const bs = [[150, 96, 2], [250, 62, 1.7], [70, 58, 1.5]].map(([x, y, k]) => birdV(svg, x, y, k));
    const sk = sackG(svg, 190, GY, .9), wh = [0, 1, 2, 3].map(i => wheatG(svg, 440 + i * 26, GY, 64)), bn = barnG(svg, 760, GY, 1);
    const xs = [xx(svg, 190, 250, 70), xx(svg, 480, 250, 70), xx(svg, 760, 236, 70)];
    const lt = glow(svg, 600, 30, 46, { a: .9, rays: 10 });
    const seeds = [0, 1, 2, 3, 4].map(i => mk('circle', { cx: 560 + i * 22, cy: 70, r: 3.4, fill: '#e8c27a', opacity: 0 }, svg));
    const sp = sparrowG(svg, 620, GY, 1.3, -1);
    const lHe = L(svg, 620, 180, '神都放在心上', GOLD, 26);
    on(tl, bs, tE - .3, .6); bs.forEach((b, i) => { tl.to(b, { x: 560 - i * 40, y: 16 * (i - 1), duration: 9, ease: 'none' }, tE - .3); flap(tl, b, tE - .3 + i * .1, tE + 9); });
    on(tl, sk, tNs - .3, .4); popIn(tl, xs[0], tNs + .2); on(tl, wh, tNr - .3, .4); popIn(tl, xs[1], tNr + .2); on(tl, bn, tNb - .3, .4); popIn(tl, xs[2], tNb + .3);
    tl.to([sk, ...wh, bn, ...xs], { opacity: .25, duration: .6 }, tFe);
    on(tl, lt, tFe, .8); seeds.forEach((c, i) => { tl.to(c, { opacity: 1, duration: .2 }, tFe + .6 + i * .3); tl.to(c, { attr: { cy: GY - 3, cx: 590 + i * 14 }, duration: 1.4, ease: 'power1.in' }, tFe + .6 + i * .3); });
    on(tl, sp, tFe + 1.2, .3); tl.fromTo(sp, { x: 160, y: -200 }, { x: 0, y: 0, duration: 1.2, ease: 'power2.out', immediateRender: false }, tFe + 1.2);
    tl.to(sp, { rotation: -24, svgOrigin: `620 ${GY}`, duration: .22, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tSp);
    seeds.forEach((c, i) => tl.to(c, { opacity: 0, duration: .2 }, tSp + .3 + i * .45));
    SHOW(tl, lHe, tHe + .1); hearts(tl, svg, 640, 230, tHe + .4, 2);
  };

  // ════════ 浪子的父亲 ════════
  // ── 父亲家里什么都有（父亲只画成门口的一团光）：房子、田地、仆人、一直在身边的大儿子；路的尽头只剩一个空空的虚线人影——那个把家产花光的小儿子，少了他好像也不少
  A.prodigal6 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAl = OPT(AT, s, 'all', t0 + 2.6), tHs = OPT(AT, s, 'house', tAl + 1), tFd = OPT(AT, s, 'fields', tHs + .6), tSv = OPT(AT, s, 'servants', tFd + .6),
      tEl = OPT(AT, s, 'elder', tSv + 1), tYo = OPT(AT, s, 'younger', tEl + 2.4), tLe = OPT(AT, s, 'less', tYo + 3.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const hs = house(svg, 170, GY, 180, 140, { op: 0 }), lt = glow(svg, 170, GY - 50, 62, { a: .9, rays: 10 });
    const wh = [0, 1, 2, 3, 4, 5].map(i => wheatG(svg, 400 + i * 30, GY, 60));
    const sv = [[600, 'carry'], [670, 'give']].map(([x, p]) => { const q = person(svg, { x, y: GY, h: 118, op: 0, f: -1 }); q.pose(tl, 0, p, .01); q.face(tl, 0, 'content', .01); return q; });
    const el2 = person(svg, { x: 300, y: GY, h: 172, op: 0 }); el2.face(tl, 0, 'neutral', .01);
    const ghost = person(svg, { x: 880, y: GY, h: 150, op: 0, f: 1 }); ghost.face(tl, 0, 'neutral', .01);
    const road = P(svg, `M240,${GY - 2} Q600,${GY - 8} 960,${GY - 4}`, { c: 'rgba(205,191,163,.45)', w: 2, dash: '8 10', op: 0 });
    const cs = [0, 1, 2].map(i => coinG(svg, 900 + i * 16, GY - 80 - i * 10, 9));
    const lLe = L(svg, 800, 120, '少了一个不少', SOFT, 26);
    on(tl, lt, tE - .3, .9); on(tl, road, tE - .2, .6); tl.to(lt, { scale: 1.06, svgOrigin: `170 ${GY - 50}`, duration: 1.6, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tE + .6);
    tl.to(hs.g, { opacity: 1, duration: .6 }, tHs - .2); on(tl, wh, tFd - .2, .6); sv.forEach((q, i) => { q.show(tl, tSv - .1 + i * .15); q.breathe(tl, tSv, tLe + 6); });
    el2.show(tl, tEl); el2.breathe(tl, tEl, tLe + 6); el2.face(tl, tEl + .4, 'content');
    ghost.fade(tl, tYo + .2, .28, .8); cs.forEach((c, i) => { on(tl, c, tYo + .6 + i * .2, .2); tl.to(c, { y: 70 + i * 4, x: 30 + i * 10, duration: .8, ease: 'power2.in' }, tYo + .7 + i * .2); fadeOut(tl, c, tYo + 1.6 + i * .2, .4); });
    SHOW(tl, lLe, tLe + .1);
  };

  // ── 小儿子还在老远：路的那头，小儿子低着头一步一步往回走；门口那团光看见了他，亮起来，冒出心来；光一路跑过去，把他整个裹住；一颗颗心冒出来
  A.prodigal6b = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 320), GY = 292, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSa = OPT(AT, s, 'saw', t0 + 1.4), tMe = OPT(AT, s, 'mercy', tSa + 1.2), tRa = OPT(AT, s, 'ran', tMe + 1.2), tKi = OPT(AT, s, 'kiss', tRa + 2.4), END = tKi + 8;
    ground(svg, 40, 960, GY, { a: .34 });
    const hs = house(svg, 110, GY, 130, 110, { op: 0 }), road = P(svg, `M180,${GY - 2} Q560,${GY - 8} 960,${GY - 4}`, { c: 'rgba(205,191,163,.45)', w: 2, dash: '8 10', op: 0 });
    const ltW = mk('g', {}, svg), lt = glow(ltW, 160, GY - 46, 54, { a: .92, rays: 10 });   // 外面套一层：外层管走，里层管放大（放大中心一直是光自己的中心）
    const son = person(svg, { x: 930, y: GY, h: 150, op: 0, f: -1 }); son.face(tl, 0, 'sad', .01); son.pose(tl, 0, 'bow', .01, { lean: 14, head: 16 });
    const look = P(svg, `M214,${GY - 60} L780,${GY - 90}`, { c: 'rgba(255,226,160,.6)', w: 2, dash: '4 8', op: 0 });
    on(tl, [hs.g, road], tE - .3, .6); on(tl, lt, tE - .3, .8); son.show(tl, tE - .2); son.breathe(tl, tE, END);
    son.walk(tl, tE, 790, Math.max(1.5, tRa + .6 - tE), { stride: 40 });
    tl.to(lt, { scale: 1.25, svgOrigin: `160 ${GY - 46}`, duration: .6 }, tSa); drawOn(tl, look, tSa + .2, .8);
    hearts(tl, svg, 160, GY - 100, tMe + .1, 3); tl.to(lt, { scale: 1.12, svgOrigin: `160 ${GY - 46}`, duration: .4, yoyo: true, repeat: 3 }, tMe + .3);
    fadeOut(tl, look, tRa, .3); tl.to(ltW, { x: 626, y: -14, duration: 1.2, ease: 'power2.inOut' }, tRa); tl.to(lt, { scale: 2.1, svgOrigin: `160 ${GY - 46}`, duration: .8, ease: 'sine.out' }, tRa + 1.1);
    son.face(tl, tRa + .9, 'wow'); son.pose(tl, tRa + 1.2, 'kneel', .6); son.face(tl, tRa + 1.8, 'cry');
    [0, 1, 2].forEach(i => hearts(tl, svg, 760 + i * 30, GY - 150 + i * 10, tKi + .1 + i * .7, 2)); son.face(tl, tKi + 1.6, 'content');
  };
})();
