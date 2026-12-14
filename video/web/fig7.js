// 第五讲（卷一第四章下 · 我能说什么呢）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13/16/17/18/20/21/22.js（FIG13H … FIG22H）的画法；
// 挂到 window.ANIMS 上，场景表 self7_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊：只画成光（glow）。
// 比方里指神的那一位（好父亲、丈夫、医生、法官、牧人、有钱的父亲、主人、老师、爸爸、奶妈、妈妈）也只画成光；进耶路撒冷的耶稣也只画成光。
// 圣经里的人（约瑟和哥哥们、仆人、门徒、法利赛人）、奥古斯丁和莫尼加、生活里的人照常画成人。
// 例子都是真实的事（圣经、历史、日常生活），不用神话。字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面。
(function () {
  // 注意：时刻的名字不能用 lec.js 认得的条目类型（q、t、v、pic、pics、think、stars、tri、fig、ill、n、k、art、rows、cols、pdx……），否则会被当成别的条目
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, baby, ground, glow, bubble, POP, UNPOP, sparkle, hearts, rgba, base, OPT, desk, house, chair } = window.FIG;
  const { fadeOut, X, OK, QM, heartG, table } = window.FIG13H;
  const { tEnter, P, on, bedG, quiltG, crowdG, stonesG, steam, sofaG } = window.FIG16H;
  const { purseG, coinG, clockG, held, popIn, pyramidG, sackG, wheatG, scaleG, calendarG, barsG, podiumG, longScrollG, arrowP } = window.FIG17H;
  const { churchG, seaG, bob, at_ } = window.FIG18H;
  const { L, shipG, wallsG, leafG, crackP, phoneH, jarG, COOL, BADL, LIGHT, SOFT, GREEN, WOOD, SAND, SEA } = window.FIG20H;
  const { rockG, glassG } = window.FIG21H;
  const { candyG, examG, thornG, homeG, treeG, HONEY, PINK } = window.FIG22H;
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

  // 一把小刀（刀刃银色、木柄），中心 (x, y)
  const knifeG = (par, x, y) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 30},${y - 5} L${x + 18},${y - 5} L${x + 30},${y} L${x + 18},${y + 4} L${x - 30},${y + 4} Z`, fill: 'rgba(200,214,230,.25)', stroke: '#cfdbe6', 'stroke-width': 2 }, g);
    mk('rect', { x: x - 58, y: y - 6, width: 28, height: 12, rx: 4, fill: 'rgba(150,110,70,.5)', stroke: WOOD, 'stroke-width': 2 }, g); g._o = `${x} ${y}`; return g; };
  // 药瓶（底中心 x, gy；c 颜色）
  const bottleG = (par, x, gy, c = '#9fc6e8') => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 13, y: gy - 40, width: 26, height: 40, rx: 5, fill: rgba(c, .25), stroke: c, 'stroke-width': 2 }, g);
    mk('rect', { x: x - 8, y: gy - 50, width: 16, height: 10, rx: 2, fill: rgba(c, .5), stroke: c, 'stroke-width': 1.6 }, g);
    P(g, `M${x - 6},${gy - 20} L${x + 6},${gy - 20} M${x},${gy - 26} L${x},${gy - 14}`, { c: '#fff', w: 2 }); g._o = `${x} ${gy - 25}`; return g; };
  // 一张纸（中心 x, y；n 行字）
  const paperG = (par, x, y, w = 40, h = 52, n = 4, c = LIGHT) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 3, fill: 'rgba(242,227,194,.14)', stroke: c, 'stroke-width': 1.8 }, g);
    for (let i = 0; i < n; i++) P(g, `M${x - w / 2 + 7},${y - h / 2 + 11 + i * (h - 18) / Math.max(1, n - 1)} L${x + w / 2 - 7 - (i % 2) * 8},${y - h / 2 + 11 + i * (h - 18) / Math.max(1, n - 1)}`, { c: 'rgba(181,170,150,.7)', w: 1.4 });
    g._o = `${x} ${y}`; return g; };
  // 一道锯齿的“气话”（从 (x0, y0) 冲到 (x1, y1)），红色
  const jagP = (par, x0, y0, x1, y1, c = BADL) => { const n = 6, dx = (x1 - x0) / n, dy = (y1 - y0) / n; let d = `M${x0},${y0}`;
    for (let i = 1; i <= n; i++) d += ` L${n1(x0 + dx * i + (i % 2 ? -dy : dy) * .5)},${n1(y0 + dy * i + (i % 2 ? dx : -dx) * .5)}`; return P(par, d, { c, w: 3, op: 0 }); };
  // 生气的“气话”气泡：锯齿边，里面几个感叹号
  const angryB = (par, x, y, s = 1, t = '！！') => { const g = mk('g', { opacity: 0 }, par); let d = '';
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = (i % 2 ? 26 : 38) * s; d += (i ? ' L' : 'M') + n1(x + r * 1.4 * Math.cos(a)) + ',' + n1(y + r * Math.sin(a)); }
    mk('path', { d: d + ' Z', fill: 'rgba(224,110,100,.14)', stroke: BADL, 'stroke-width': 2.2 }, g); text(g, x, y + 9 * s, t, { s: 26 * s, c: BADL, wt: 700 }); g._o = `${x} ${y}`; return g; };
  // 手铐（两个小圈一根链子），中心 (x, y)
  const cuffG = (par, x, y) => { const g = mk('g', { opacity: 0 }, par);
    [-12, 12].forEach(k => mk('circle', { cx: x + k, cy: y, r: 7, fill: 'none', stroke: '#aab4c2', 'stroke-width': 2.4 }, g)); P(g, `M${x - 5},${y} L${x + 5},${y}`, { c: '#aab4c2', w: 2.4, dash: '2 2' }); g._o = `${x} ${y}`; return g; };
  // 外面套一层的光：外层 W 管走（x, y），里层 g 管放大（放大中心一直是光自己的中心）
  const glowW = (par, x, y, r, o) => { const W = mk('g', {}, par), g = glow(W, x, y, r, o); g.W = W; g._o = `${x} ${y}`; return g; };
  const pulse = (tl, g, t, k = 1.12, n = 1, d = .5) => tl.to(g, { scale: k, svgOrigin: g._o || `${g._c[0]} ${g._c[1]}`, duration: d, yoyo: true, repeat: n * 2 - 1, ease: 'sine.inOut' }, t);

  // ════════ 盖房子：工程天天在变，图纸就那一张 ════════
  // ── 左边一块板上钉着一张金线画的图纸（从头到尾不动）；右边工地：今天两个工人搭起脚手架，明天又拆了；今天挖地基，明天浇楼板，楼一层层起来；
  //    一个人天天路过来看（日历一页页翻），天天不一样——可是那张图纸，从头到尾就是那一张（亮一下，几道金色虚线连到楼上：盖的正是它）
  A.site7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 340, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSi = OPT(AT, s, 'site', t0 + 4.4), tUp = OPT(AT, s, 'up', tSi + 2), tDn = OPT(AT, s, 'down', tUp + 1.6), tDg = OPT(AT, s, 'dig', tDn + 1.8), tSl = OPT(AT, s, 'slab', tDg + 1.8),
      tVi = OPT(AT, s, 'visit', tSl + 1.6), tPl = OPT(AT, s, 'plan', tVi + 3), END = tPl + 6;
    ground(svg, 40, 960, GY, { a: .3 });
    const bd = mk('g', { opacity: 0 }, svg); P(bd, `M60,${GY} L80,210 M200,${GY} L180,210`, { c: WOOD, w: 3 }); mk('rect', { x: 40, y: 70, width: 180, height: 140, rx: 4, fill: 'rgba(40,60,96,.35)', stroke: '#9fb0c4', 'stroke-width': 2 }, bd);
    const bp = mk('g', { opacity: 0 }, svg); for (let i = 0; i < 6; i++) P(bp, `M${56 + i * 30},80 L${56 + i * 30},200`, { c: 'rgba(243,211,140,.2)', w: 1 }); for (let j = 0; j < 4; j++) P(bp, `M50,${90 + j * 34} L210,${90 + j * 34}`, { c: 'rgba(243,211,140,.2)', w: 1 });
    P(bp, 'M90,190 L90,120 L130,96 L170,120 L170,190 Z M90,150 L170,150 M110,190 L110,168 L126,168 L126,190', { c: '#f3d38c', w: 2.2 });
    const BX0 = 560, BX1 = 760, F = [GY - 70, GY - 140];
    const pit = mk('path', { d: `M520,${GY} L530,${GY + 30} L790,${GY + 30} L800,${GY}`, fill: 'rgba(30,24,18,.9)', stroke: '#8a7a64', 'stroke-width': 2, opacity: 0 }, svg);
    const slab = mk('rect', { x: BX0 - 10, y: GY - 8, width: BX1 - BX0 + 20, height: 10, fill: 'rgba(170,176,186,.35)', stroke: '#aab4c2', 'stroke-width': 2, opacity: 0 }, svg);
    const fl = F.map((y, i) => { const g = mk('g', { opacity: 0 }, svg); P(g, `M${BX0},${y + 70} L${BX0},${y} L${BX1},${y} L${BX1},${y + 70}`, { c: '#d9c9a8', w: 2.6 }); [0, 1, 2].forEach(k => mk('rect', { x: BX0 + 30 + k * 60, y: y + 18, width: 28, height: 26, fill: 'rgba(242,227,194,.08)', stroke: '#bfae92', 'stroke-width': 1.6 }, g)); return g; });
    const scf = mk('g', { opacity: 0 }, svg); [BX0 - 30, BX0 + 70, BX0 + 140, BX1 + 30].forEach(x => P(scf, `M${x},${GY} L${x},${GY - 170}`, { c: '#c9a87a', w: 2.2 })); [0, 1, 2, 3].forEach(j => P(scf, `M${BX0 - 40},${GY - 40 - j * 42} L${BX1 + 40},${GY - 40 - j * 42}`, { c: '#c9a87a', w: 2 }));
    const hat = (q) => { const h = mk('path', { d: 'M-12,0 Q-12,-13 0,-14 Q12,-13 12,0 Z M-15,0 L15,0', fill: 'rgba(255,200,90,.35)', stroke: '#ffc85a', 'stroke-width': 2 }, q.root); q.hold(h, 0, 0, 0, 0, 0); return h; };
    const wk = [[470, 1], [850, -1]].map(([x, f]) => { const q = person(svg, { x, y: GY, h: 124, op: 0, f }); q.face(tl, 0, 'content', .01); return q; });
    const vis = person(svg, { x: 300, y: GY, h: 150, op: 0 }); vis.face(tl, 0, 'look', .01);
    const cal = calendarG(svg, 930, 70, 4), ln = [0, 1, 2].map(i => P(svg, `M${200},${110 + i * 30} Q${380},${60 + i * 20} ${BX0 + 40 + i * 60},${F[1] + 10 + i * 20}`, { c: 'rgba(243,211,140,.6)', w: 1.6, dash: '4 6', op: 0 }));
    on(tl, [bd, bp], tE - .3, .7); tl.to(bp, { opacity: .75, duration: .1 }, tE + .5);
    wk.forEach((q, i) => { q.show(tl, tSi - .3 + i * .15); q.breathe(tl, tSi, END); }); 
    on(tl, scf, tUp, .8); tl.fromTo(scf, { scaleY: .1, svgOrigin: `660 ${GY}` }, { scaleY: 1, svgOrigin: `660 ${GY}`, duration: .9, ease: 'power2.out', immediateRender: false }, tUp); wk.forEach((q, i) => { q.pose(tl, tUp + i * .2, 'reachUp', .4); q.pose(tl, tUp + .8 + i * .2, 'relax', .4); });
    tl.to(scf, { opacity: 0, y: 20, duration: .7 }, tDn + .1); wk[0].pose(tl, tDn, 'carry', .4); wk[0].pose(tl, tDn + .8, 'relax', .4);
    on(tl, pit, tDg, .6); wk[0].walk(tl, tDg, 520, .6); wk[0].pose(tl, tDg + .6, 'squat', .4); wk[0].pose(tl, tDg + 1.1, 'stand', .3); wk[0].pose(tl, tDg + 1.4, 'squat', .3);
    fadeOut(tl, pit, tSl, .4); on(tl, slab, tSl, .4); on(tl, fl[0], tSl + .5, .6); on(tl, fl[1], tSl + 1.2, .6); wk[0].pose(tl, tSl, 'stand', .4); wk[0].walk(tl, tSl + .2, 470, .6);
    vis.show(tl, tVi - .3); vis.breathe(tl, tVi, END); on(tl, cal.g, tVi - .2, .4); cal.pages.forEach((pg, i) => tl.to(pg, { y: -26, opacity: 0, duration: .3 }, tVi + .3 + i * .45)); vis.to(tl, tVi + .2, .5, { head: -8 }); vis.face(tl, tVi + .4, 'wow');
    tl.to(bp, { opacity: 1, duration: .4 }, tPl); sparkle(tl, svg, 130, 140, tPl + .2, { r: 40 }); ln.forEach((p, i) => drawOn(tl, p, tPl + .5 + i * .2, .9)); vis.turn(tl, tPl + .2, -1);
  };

  // ════════ 爱而不偏：溺爱的爷爷和好父亲 ════════
  // ── 左边：爷爷把糖一颗一颗塞进孩子怀里（要什么给什么）；右边：孩子踮脚要桌上的一把刀，好父亲（只画成光）不给——刀被拿开、打叉，光把孩子裹住（我爱他）
  A.grandpa7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 336, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGp = OPT(AT, s, 'grandpa', t0 + 1.3), tGi = OPT(AT, s, 'give', tGp + 1.6), tLo = OPT(AT, s, 'love', tGi + 2.6), tNo = OPT(AT, s, 'cant', tLo + 1.4), END = tNo + 6;
    ground(svg, 40, 960, GY, { a: .3 }); const mid = P(svg, `M500,70 L500,${GY - 6}`, { c: 'rgba(242,227,194,.14)', w: 2, dash: '4 9', op: 0 });
    const gp = person(svg, { x: 150, y: GY, h: 178, op: 0, beard: true }); gp.face(tl, 0, 'smile', .01); gp.pose(tl, 0, 'relax', .01, { lean: 7, curv: 8 });
    const kd = person(svg, { x: 300, y: GY, h: 104, op: 0, kind: 'child', hair: true, f: -1 }); kd.face(tl, 0, 'happy', .01);
    const jar = jarG(svg, 64, GY, 56, 76);
    const PXY = [[284, -52], [300, -54], [316, -50], [290, -66], [308, -68], [298, -82], [282, -38], [318, -36]], pile = PXY.map(([x, y], i) => candyG(svg, x, GY + y, [HONEY, PINK, '#9fd39a', '#9fc6e8'][i % 4], .8));
    const gb = bub(svg, 210, 64, 230, 160, GY - 188, '要什么，给什么！', { s: 24 });
    const lt = glow(svg, 850, 118, 62, { a: .92, rays: 10 });
    const k2 = person(svg, { x: 610, y: GY, h: 104, op: 0, kind: 'child' }); k2.face(tl, 0, 'smile', .01);
    const tb = table(svg, 680, 790, GY - 74, GY, { op: 0 }), kn = knifeG(svg, 748, GY - 84), kx = xx(svg, 740, GY - 64, 58);
    const lG = L(svg, 210, 370, '溺爱的爷爷', SOFT, 24), lF = L(svg, 760, 370, '好父亲', GOLD, 24);
    on(tl, [mid, jar], tE - .3, .6); gp.show(tl, tE - .2); kd.show(tl, tE - .1); gp.breathe(tl, tE, END); kd.breathe(tl, tE, END);
    on(tl, [lt, tb, kn], tE - .2, .8); k2.show(tl, tE); k2.breathe(tl, tE, END); SHOW(tl, lF, t0 + .2);
    k2.pose(tl, tE + .6, 'reachUp', .6, { a1: 150, e1: 10 }); k2.face(tl, tE + .7, 'look');
    SHOW(tl, lG, tGp + .1); kd.pose(tl, tGp + .2, 'carry', .5); kd.face(tl, tGp + .3, 'grin');
    gp.pose(tl, tGi, 'give', .4); POP(tl, gb, tGi + .1); gp.talk(tl, tGi + .1, 1.6);
    pile.forEach((c, i) => { const [cx, cy] = PXY[i]; tl.fromTo(c, { opacity: 0, x: 196 - cx, y: -116 - cy }, { opacity: 1, x: 0, y: 0, duration: .45, ease: 'power2.out', immediateRender: false }, tGi + .2 + i * .28); });
    kd.hop(tl, tGi + 1.2, 6, 2); UNPOP(tl, gb, tLo - .3);
    pulse(tl, lt, tLo, 1.14, 2, .45); hearts(tl, svg, 760, 150, tLo + .2, 2);
    tl.to(kn, { x: 80, y: -50, opacity: 0, duration: .7, ease: 'power2.in' }, tNo + .1); popIn(tl, kx, tNo + .3); k2.face(tl, tNo + .2, 'sad'); k2.pose(tl, tNo + .3, 'relax', .5);
    tl.to(lt, { x: -150, y: 90, scale: 1.5, svgOrigin: '850 118', duration: 1.2, ease: 'power2.inOut' }, tNo + 1); k2.face(tl, tNo + 1.6, 'content'); fadeOut(tl, kx, tNo + 1.4, .5); hearts(tl, svg, 640, GY - 120, tNo + 1.8, 2);
  };

  // ════════ 嫉而不愤：丈夫看见妻子被人骗走 ════════
  // ── 丈夫只画成门口的一团光；妻子被一个拿着钱袋招手的骗子引着往前走——骗子身后是一道裂开的深沟（会毁了她）；光一下子挡到她前面，骗子往后退，她回过头来
  A.jealous7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 336, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLu = OPT(AT, s, 'lure', t0 + 1.2), tNc = OPT(AT, s, 'notconf', tLu + 2), tRu = OPT(AT, s, 'ruin', tNc + 2.2), tHe = OPT(AT, s, 'heart', tRu + 2.6), tLo = OPT(AT, s, 'love', tHe + 3.6), END = tLo + 6;
    ground(svg, 40, 820, GY, { a: .3 });
    const hs = house(svg, 120, GY, 150, 120, { op: 0 }), lt = glowW(svg, 210, GY - 70, 54, { a: .92, rays: 10 });
    const wf = person(svg, { x: 360, y: GY, h: 160, op: 0, dress: true, hair: true }); wf.face(tl, 0, 'neutral', .01);
    const cm = person(svg, { x: 700, y: GY, h: 168, op: 0, f: -1 }); cm.face(tl, 0, 'grin', .01);
    const bag = sackG(svg, 742, GY, .6);
    const pit = mk('g', { opacity: 0 }, svg); mk('path', { d: `M820,${GY} L846,${GY + 30} L870,${GY + 6} L900,${GY + 34} L930,${GY + 4} L960,${GY + 30} L980,${GY}`, fill: 'rgba(120,30,30,.35)', stroke: BADL, 'stroke-width': 2.4 }, pit);
    [[840, GY - 4], [900, GY - 2], [952, GY - 6]].forEach(([x, y]) => crackP(pit, x, y, 4, 12)); const pg = glow(pit, 900, GY + 10, 70, { a: .5, c0: '#ff9a8a', c1: '#c0504a' }); gsap.set(pg, { opacity: 1 });
    const lR = L(svg, 900, GY - 90, '会毁了她', BADL, 26), hg = heartG(svg, 400, GY - 112, 13, { fill: 'rgba(224,120,120,.35)', c: '#e89a9a' }); hg._o = `400 ${GY - 112}`;
    on(tl, hs.g, tE - .3, .6); on(tl, lt, tE - .3, .9); wf.show(tl, tE - .2); cm.show(tl, tE - .1); on(tl, bag, tE, .5); wf.breathe(tl, tE, END); cm.breathe(tl, tE, END);
    cm.pose(tl, t0 + .3, 'wave', .5); cm.waveHand(tl, t0 + .6, 3.4); wf.face(tl, tLu, 'look'); wf.walk(tl, tLu + .1, 520, 2.6, { stride: 50 });
    pulse(tl, lt, tNc + .2, 1.06, 2, .7);
    on(tl, pit, tRu, .8); SHOW(tl, lR, tRu + 1.3); cm.face(tl, tRu + .3, 'grin');
    tl.to(lt.W, { x: 400, y: -10, duration: 1, ease: 'power2.inOut' }, tRu + 1.2); tl.to(lt, { scale: 1.5, svgOrigin: lt._o, duration: .8 }, tRu + 1.6);
    cm.face(tl, tRu + 1.8, 'O'); cm.pose(tl, tRu + 1.8, 'tense', .4); cm.walk(tl, tRu + 2, 780, .8); wf.face(tl, tRu + 1.8, 'wow'); wf.turn(tl, tRu + 2.2, -1);
    fadeOut(tl, [lR], tHe - .2, .5); on(tl, hg, tHe + .2, .5); tl.to(hg, { x: 170, y: 40, scale: .8, svgOrigin: hg._o, duration: 1.4, ease: 'power2.inOut' }, tHe + 1);
    wf.face(tl, tHe + .6, 'content'); hearts(tl, svg, 580, 160, tLo + .1, 3); pulse(tl, lt, tLo + .2, 1.1, 1, .6);
  };

  // ════════ 悔而不怨：好医生换药 ════════
  // ── 病人躺在床上，床头柜上一瓶药、一张方子；病情变了（体温计一下升上去），医生（只画成光）把药换了，昨天的方子打叉；
  //    可光里那颗要把他治好的心，一直在、一点没变——一道金线连到病人身上，病人慢慢坐起来
  A.doctor7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, TOP = GY - 74, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDo = OPT(AT, s, 'doc', t0 + 1), tCh = OPT(AT, s, 'change', tDo + 1.8), tSw = OPT(AT, s, 'swap', tCh + 1.6), tSt = OPT(AT, s, 'stop', tSw + 1),
      tMi = OPT(AT, s, 'mind', tSt + 2.6), tHe = OPT(AT, s, 'heart', tMi + 2), tSa = OPT(AT, s, 'same', tHe + 2.2), END = tSa + 6;
    ground(svg, 60, 940, GY, { a: .3 });
    const bed = bedG(svg, 150, 450, TOP, GY), pt = person(svg, { x: 282, y: TOP - 6, h: 140, op: 0 }); pt.pose(tl, 0, 'lie', .01); pt.face(tl, 0, 'tired', .01);
    const qu = quiltG(svg, 236, 444, TOP + 2), tb = table(svg, 490, 610, GY - 78, GY, { op: 0 });
    const b1 = bottleG(svg, 520, GY - 78, '#9fc6e8'), b2 = bottleG(svg, 552, GY - 78, '#9fd39a'), rx = paperG(svg, 586, GY - 104, 34, 44, 3), rxX = xx(svg, 586, GY - 86, 44);
    const th = mk('g', { opacity: 0 }, svg); mk('rect', { x: 128, y: 60, width: 14, height: 110, rx: 7, fill: 'rgba(242,227,194,.08)', stroke: LIGHT, 'stroke-width': 2 }, th); mk('circle', { cx: 135, cy: 176, r: 12, fill: 'rgba(224,110,100,.5)', stroke: BADL, 'stroke-width': 2 }, th);
    const merc = mk('rect', { x: 132, y: 130, width: 6, height: 46, rx: 3, fill: '#e07a6a' }, th);
    const lt = glow(svg, 800, 120, 62, { a: .92, rays: 10 }), hg = heartG(svg, 800, 122, 15, { fill: 'rgba(243,211,140,.5)', c: '#f3d38c' }); hg._o = '800 122';
    const thr = P(svg, `M760,148 Q560,110 330,${TOP - 40}`, { c: 'rgba(255,226,160,.8)', w: 2.4, dash: '5 7', op: 0 }), q = qm(svg, 700, 70, 46);
    on(tl, [bed, qu, tb, b1, rx, th], tE - .3, .6); pt.show(tl, tE - .2); pt.breathe(tl, tE, END); on(tl, lt, tDo - .2, .8);
    tl.to(merc, { attr: { y: 74, height: 102 }, duration: 1, ease: 'power2.out' }, tCh + .2); pt.face(tl, tCh + .3, 'sad'); pt.shakeBody(tl, tCh + .4, 1.2, .4); pt.sweat(tl, tCh + .5);
    tl.to(b1, { x: 120, y: -30, opacity: 0, duration: .7, ease: 'power2.in' }, tSw + .1); on(tl, b2, tSw + .3, .1); tl.fromTo(b2, { x: 248, y: -200 }, { x: 0, y: 0, duration: .9, ease: 'power2.out', immediateRender: false }, tSw + .3);
    popIn(tl, rxX, tSt + .4);
    popIn(tl, q, tMi + .3); fadeOut(tl, q, tHe - .2, .4);
    on(tl, hg, tHe, .5); pulse(tl, hg, tHe + .4, 1.18, 6, .4); drawOn(tl, thr, tHe + .5, 1);
    tl.to(merc, { attr: { y: 130, height: 46 }, duration: 1.4, ease: 'power2.inOut' }, tSa); pt.face(tl, tSa + .3, 'content'); pt.pose(tl, tSa + .8, 'sit', .9); fadeOut(tl, rxX, tSa, .4);
  };

  // ════════ 蕴怒而仍安 ════════
  // ── 人的愤怒：一个人脸涨得通红、头上冒烟、浑身发抖，冲家里人吼；吼出去的话像锯齿一样，砸在对方心上裂开一道缝；吼完了，他自己捂着脸后悔
  //    右边：神的愤怒（只画成光），安安静静，一点不抖
  A.anger7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRe = OPT(AT, s, 'red', t0 + 1.6), tWo = OPT(AT, s, 'words', tRe + 1.4), tRg = OPT(AT, s, 'regret', tWo + 1.2), tCa = OPT(AT, s, 'calm', tRg + 1.6), END = tCa + 6;
    ground(svg, 60, 940, GY, { a: .3 }); const mid = P(svg, `M610,60 L610,${GY - 6}`, { c: 'rgba(242,227,194,.14)', w: 2, dash: '4 9', op: 0 });
    const mn = person(svg, { x: 200, y: GY, h: 180, op: 0 }); mn.face(tl, 0, 'frown', .01);
    const ot = person(svg, { x: 440, y: GY, h: 150, op: 0, dress: true, hair: true, f: -1 }); ot.face(tl, 0, 'neutral', .01);
    const red = glow(svg, 206, GY - 160, 44, { a: .6, c0: '#ff9a8a', c1: '#e0604a' });
    const ab = [angryB(svg, 320, 100, .9), angryB(svg, 360, 170, .7, '！')], jg = jagP(svg, 236, GY - 150, 420, GY - 118);
    const hg = heartG(svg, 440, GY - 104, 13, { fill: 'rgba(224,120,120,.35)', c: '#e89a9a' }), hc = mk('g', { opacity: 0 }, svg); crackP(hc, 440, GY - 108, 3, 12);
    const lt = glow(svg, 800, 150, 64, { a: .9, rays: 10 });
    const lH = L(svg, 300, 44, '人的愤怒', BADL, 26), lG = L(svg, 800, 44, '神的愤怒：安安静静', GOLD, 26);
    on(tl, mid, tE - .3, .6); mn.show(tl, tE - .2); ot.show(tl, tE - .1); mn.breathe(tl, tE, END); ot.breathe(tl, tE, END); on(tl, hg, tE, .5);
    SHOW(tl, lH, t0 + .1); mn.face(tl, t0 + .2, 'angry'); mn.pose(tl, t0 + .3, 'tense', .4); mn.shakeBody(tl, t0 + .4, tCa - t0 - .4, .7);
    on(tl, red, tRe, .5); steam(tl, svg, 206, GY - 196, tRe + .2, 2.4); mn.face(tl, tRe + .1, 'shout'); mn.pose(tl, tRe + .2, 'point', .3);
    POP(tl, ab[0], tWo); drawOn(tl, jg, tWo + .2, .35); POP(tl, ab[1], tWo + .5); ot.face(tl, tWo + .5, 'cry'); ot.pose(tl, tWo + .6, 'face', .4); on(tl, hc, tWo + .6, .2);
    UNPOP(tl, ab, tRg - .1); fadeOut(tl, [jg, red], tRg, .5); mn.face(tl, tRg + .2, 'sad'); mn.pose(tl, tRg + .3, 'face', .6);
    on(tl, lt, tCa - .4, 1); SHOW(tl, lG, tCa + .1); pulse(tl, lt, tCa + .8, 1.04, 2, 1);
  };

  // ════════ 法官宣判 ════════
  // ── 法官只画成审判席上方的一团光；左边先浮出“拍桌子”“骂人”的淡影子，一个个打叉；光里落下一行一行的判词，
  //    天平一边是一堆骂人的锯齿气泡（轻飘飘翘起来），一边是金色的判词（沉沉地压下去）——因为那是公义
  A.judge7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBa = OPT(AT, s, 'nobang', t0 + 2.6), tYe = OPT(AT, s, 'noyell', tBa + 1.2), tHv = OPT(AT, s, 'heavy', tYe + 1.4), tWe = OPT(AT, s, 'weigh', tHv + 1.6), tJu = OPT(AT, s, 'just', tWe + 2.4), END = tJu + 6;
    ground(svg, 60, 940, GY, { a: .3 });
    const pod = podiumG(svg, 600, 860, GY - 90, GY), lt = glow(svg, 730, 110, 60, { a: .92, rays: 12 });
    const gh1 = person(svg, { x: 150, y: GY, h: 150, op: 0, c: '#b9c6da' }); gh1.face(tl, 0, 'angry', .01); gh1.pose(tl, 0, 'tense', .01);
    const gt = table(svg, 190, 300, GY - 70, GY, { op: 0, c: '#b9c6da' }), gx1 = xx(svg, 210, GY - 120, 64);
    const gab = angryB(svg, 330, 120, .8), gx2 = xx(svg, 330, 150, 56);
    const scr = paperG(svg, 730, GY - 150, 90, 70, 4, '#f3d38c');
    const sc = scaleG(svg, 470, 150, 190), pl = angryB(sc.beam, 375, 172, .5, '！'), pr = mk('g', {}, sc.beam); text(pr, 565, 186, '判', { s: 34, c: '#f3d38c', wt: 700 });
    const lJ = L(svg, 470, 40, '公义', GOLD, 30);
    on(tl, [pod, lt], tE - .3, .8); pulse(tl, lt, tE + .8, 1.04, 3, 1);
    gh1.show(tl, tBa - .3, .5); on(tl, gt, tBa - .3, .4); gh1.pose(tl, tBa, { a1: 60, e1: 80, a2: 50, e2: 80 }, .2); gh1.pose(tl, tBa + .25, { a1: 40, e1: 40, a2: 30, e2: 40 }, .15); gh1.pose(tl, tBa + .45, { a1: 60, e1: 80, a2: 50, e2: 80 }, .15);
    popIn(tl, gx1, tBa + .7); POP(tl, gab, tYe); popIn(tl, gx2, tYe + .5);
    fadeOut(tl, [gt, gx1, gx2], tHv - .2, .5); gh1.fade(tl, tHv - .2, 0, .5); UNPOP(tl, gab, tHv - .2);
    on(tl, scr, tHv, .4); tl.fromTo(scr, { y: -60 }, { y: 0, duration: .8, ease: 'power2.out', immediateRender: false }, tHv);
    on(tl, [sc.g, pl], tWe - .3, .6); tl.to(sc.beam, { rotation: 18, svgOrigin: sc.o, duration: 1.2, ease: 'bounce.out' }, tWe + .3);
    tl.to(scr, { opacity: .3, duration: .6 }, tWe + .3); SHOW(tl, lJ, tJu + .1); pulse(tl, lt, tJu + .2, 1.1, 1, .6); sparkle(tl, svg, 565, 196, tJu + .3, { r: 26 });
  };

  // ════════ 我自己的见证：生气、冷战，失去了很多人 ════════
  // ── 我和三个最爱我的人站在一起；我一生气，脸红、发抖，转过身去冷战（中间结了一层冰）；锯齿一样的气话一句句甩过去，
  //    他们一个个难过、走远、淡掉；几年过去（日历一页页翻走），回想起来：脑子里那几件吵架的事——一个碗、一部手机、几个钱——小得可怜；
  //    那几个人淡淡的影子又回来了：哪一个比那些人更重要呢？
  A.temper7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 340, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAn = OPT(AT, s, 'angry', t0 + 2), tCo = OPT(AT, s, 'cold', tAn + .8), tTe = OPT(AT, s, 'temper', tCo + 1), tWo = OPT(AT, s, 'words', tTe + 3.4),
      tRg = OPT(AT, s, 'regret', tWo + 2.2), tLo = OPT(AT, s, 'lose', tRg + 1.8), tYe = OPT(AT, s, 'years', tLo + 2), tRc = OPT(AT, s, 'recall', tYe + 1.8), tWh = OPT(AT, s, 'why', tRc + 1.4), tWho = OPT(AT, s, 'who', tWh + 3), END = tWho + 6;
    ground(svg, 60, 940, GY, { a: .3 });
    const me = person(svg, { x: 300, y: GY, h: 172, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const LV = [[540, { dress: true, hair: true, h: 158 }], [640, { kind: 'child', hair: true, h: 104 }], [740, { beard: true, h: 166 }]].map(([x, o]) => { const q = person(svg, { x, y: GY, op: 0, f: -1, ...o }); q.face(tl, 0, 'smile', .01); return q; });
    const red = glow(svg, 306, GY - 152, 42, { a: .55, c0: '#ff9a8a', c1: '#e0604a' });
    const ice = mk('g', { opacity: 0 }, svg); P(ice, `M420,${GY - 190} L420,${GY}`, { c: '#bfe0f4', w: 3, dash: '6 6' }); [[420, GY - 160], [420, GY - 90], [420, GY - 30]].forEach(([x, y]) => P(ice, `M${x - 10},${y} L${x + 10},${y} M${x},${y - 10} L${x},${y + 10} M${x - 7},${y - 7} L${x + 7},${y + 7} M${x - 7},${y + 7} L${x + 7},${y - 7}`, { c: '#bfe0f4', w: 1.8 }));
    const ab = [angryB(svg, 470, 90, .8), angryB(svg, 600, 60, .7, '！'), angryB(svg, 700, 110, .75)];
    const cal = calendarG(svg, 880, 80, 4);
    const th = bubble(svg, 170, 84, 220, 100, 270, GY - 176, { c: LIGHT, kind: 'think' }), why = mk('g', {}, th.inner);
    const bw = mk('path', { d: 'M100,78 Q122,104 144,78 Z', fill: 'rgba(241,232,214,.15)', stroke: LIGHT, 'stroke-width': 2 }, why);
    mk('rect', { x: 160, y: 62, width: 20, height: 32, rx: 4, fill: 'rgba(60,64,80,.8)', stroke: '#c9d6ea', 'stroke-width': 2 }, why);
    [0, 1].forEach(i => gsap.set(coinG(why, 206 + i * 14, 86 - i * 6, 9), { opacity: 1 }));
    const qq = qm(svg, 300, 40, 46);
    me.show(tl, tE - .2); me.breathe(tl, tE, END); LV.forEach((q, i) => { q.show(tl, tE - .1 + i * .15); q.breathe(tl, tE, END); });
    me.face(tl, tAn, 'angry'); on(tl, red, tAn + .1, .4); me.shakeBody(tl, tAn + .1, 1.2, .6);
    me.turn(tl, tCo + .1, -1); me.pose(tl, tCo + .3, 'crossF', .4); me.face(tl, tCo + .3, 'frown'); on(tl, ice, tCo + .3, .6); LV.forEach((q, i) => q.face(tl, tCo + .5 + i * .1, 'worry'));
    me.turn(tl, tTe + .2, 1); fadeOut(tl, ice, tTe + .2, .4); me.pose(tl, tTe + .4, 'point', .3); me.face(tl, tTe + .4, 'shout');
    ab.forEach((b, i) => { POP(tl, b, tTe + .6 + i * .7); UNPOP(tl, b, tTe + 1.6 + i * .7); }); LV.forEach((q, i) => q.face(tl, tTe + 1 + i * .5, 'sad'));
    ab.forEach((b, i) => { POP(tl, b, tWo + i * .5); UNPOP(tl, b, tWo + 1 + i * .5); }); LV[1].tears(tl, tWo + .6, 2);
    fadeOut(tl, red, tRg - .2, .4); me.pose(tl, tRg, 'face', .6); me.face(tl, tRg + .1, 'cry');
    LV.forEach((q, i) => { q.turn(tl, tLo + i * .5, 1); q.walk(tl, tLo + .2 + i * .5, q === LV[0] ? 640 : q === LV[1] ? 760 : 880, 1.2); q.fade(tl, tLo + 1 + i * .5, .12, .8); });
    on(tl, cal.g, tYe - .2, .4); cal.pages.forEach((pg, i) => tl.to(pg, { y: -26, opacity: 0, duration: .3 }, tYe + .3 + i * .35)); me.pose(tl, tYe, 'relax', .6); me.face(tl, tYe + .2, 'look');
    POP(tl, th, tRc); fadeOut(tl, cal.g, tRc, .4); me.pose(tl, tRc, 'think', .5);
    tl.to(why, { scale: .55, svgOrigin: '170 84', duration: 1, ease: 'power2.inOut' }, tWho); popIn(tl, qq, tWho + .2);
    LV.forEach((q, i) => q.fade(tl, tWho + .4 + i * .2, .5, .8)); me.face(tl, tWho + .5, 'sad'); me.turn(tl, tWho + .6, 1);
  };

  // ════════ 约瑟：一路都是“计划之外” ════════
  // ── 哥哥们收了钱，把约瑟用链子拴着带走（远处是埃及的金字塔）；他坐牢、受冤枉——这一路是一条歪歪扭扭的红虚线；
  //    最后约瑟站在高台上，哥哥们跪在下面；一道暗红的箭头（你们的意思是要害我），上头的光里垂下一道金线，把这一路连成一条平平顺顺的线；
  //    右边一袋袋粮食、一群人——要保全许多人的性命
  A.joseph7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 340, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSo = OPT(AT, s, 'sold', t0 + 1.4), tJa = OPT(AT, s, 'jail', tSo + 2.6), tWr = OPT(AT, s, 'wrong', tJa + 1), tOf = OPT(AT, s, 'off', tWr + 1.2),
      tLa = OPT(AT, s, 'last', tOf + 2.2), tHa = OPT(AT, s, 'harm', tLa + 2), tGo = OPT(AT, s, 'good', tHa + 2.2), tSa = OPT(AT, s, 'save', tGo + 2.2), END = tSa + 6;
    ground(svg, 40, 960, GY, { a: .3 });
    const br = [[70, 150], [116, 142], [162, 146]].map(([x, h]) => { const q = person(svg, { x, y: GY, h, op: 0, beard: true }); q.face(tl, 0, 'frown', .01); return q; });
    const jo = person(svg, { x: 230, y: GY, h: 132, op: 0, f: -1 }); jo.face(tl, 0, 'worry', .01);
    const cs = [0, 1, 2].map(i => coinG(svg, 128 + i * 14, GY - 96 - i * 6, 9)), cf = cuffG(jo.root, 0, 0); jo.hold(cf, 1, 0, 0, 0);
    const py = pyramidG(svg, 920, GY, 90, 60), bars = barsG(svg, 420, GY, 130, 200), lW = L(svg, 420, GY - 230, '冤枉', BADL, 26);
    const zig = P(svg, `M200,${GY - 60} L260,${GY - 110} L300,${GY - 40} L350,${GY - 120} L400,${GY - 50} L460,${GY - 130} L520,${GY - 60} L580,${GY - 120} L640,${GY - 80}`, { c: BADL, w: 2.4, dash: '6 7', op: 0 });
    const pod = podiumG(svg, 640, 780, GY - 40, GY), lt = glow(svg, 500, 46, 44, { a: .92, rays: 10 });
    const gold = P(svg, `M500,90 Q300,120 200,${GY - 60} Q420,${GY - 170} 700,${GY - 200}`, { c: '#f3d38c', w: 3, op: 0 });
    const ha = arrowP(svg, 520, GY - 150, 640, GY - 190, { c: BADL, w: 2.6 });
    const sk = [840, 880, 920].map((x, i) => sackG(svg, x, GY, .8 - i * .05)), cr = crowdG(svg, 800, 960, GY - 2, 6);
    br.forEach((q, i) => { q.show(tl, tE - .2 + i * .1); q.breathe(tl, tE, END); }); jo.show(tl, tE); jo.breathe(tl, tE, END);
    cs.forEach((c, i) => { on(tl, c, tSo + i * .15, .2); tl.fromTo(c, { x: 260, y: -40 }, { x: 0, y: 0, duration: .6, ease: 'power2.out', immediateRender: false }, tSo + i * .15); }); br[1].pose(tl, tSo + .2, 'carry', .4);
    on(tl, [cf, py], tSo + .6, .4); jo.walk(tl, tSo + 1, 420, 1.4, { stride: 45 }); jo.face(tl, tSo + 1.2, 'sad'); fadeOut(tl, cs, tSo + 1.8, .4);
    on(tl, bars, tJa - .2, .5); jo.pose(tl, tJa, 'hugKnees', .6); SHOW(tl, lW, tWr + .1);
    drawOn(tl, zig, tOf, 1.4); fadeOut(tl, [lW], tOf + .2, .4);
    fadeOut(tl, [bars, cf], tLa - .3, .4); jo.pose(tl, tLa - .2, 'stand', .4); jo.to(tl, tLa, .9, { x: 700, y: GY - 40 }); jo.face(tl, tLa + .4, 'content'); on(tl, pod, tLa - .1, .5);
    br.forEach((q, i) => { q.walk(tl, tLa + .1, 480 + i * 50, 1.2); q.pose(tl, tLa + 1.4, 'kneel', .5); q.face(tl, tLa + 1.4, 'sad'); });
    jo.turn(tl, tLa + 1.2, -1); jo.pose(tl, tLa + 1.6, 'open', .6);
    on(tl, ha, tHa + .1, .5); fadeOut(tl, ha, tGo + .2, .5);
    on(tl, lt, tGo - .1, .7); tl.to(zig, { opacity: .25, duration: .6 }, tGo + .3); drawOn(tl, gold, tGo + .3, 1.4);
    sk.forEach((g, i) => popIn(tl, g, tSa + i * .2)); on(tl, cr, tSa + .5, .6); hearts(tl, svg, 880, GY - 140, tSa + 1, 3); br.forEach((q, i) => q.face(tl, tSa + .4 + i * .2, 'content'));
  };

  // ════════ 生病、失业、被人背叛：图纸里都被用上了 ════════
  // ── 三个小框：躺在床上发烧的人、抱着纸箱走出公司的人、背后藏着刀子跟你握手的朋友（不画伤人）；
  //    一张金线画的图纸从上面展开，三块像拼图一样嵌进图纸里；图纸卷起来，落进上面那团光里——一张都没丢
  A.allthings7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), tE = tEnter(AT, s);
    const t0 = AT(s.at), tJo = OPT(AT, s, 'job', t0 + 1.6), tBe = OPT(AT, s, 'betray', tJo + 1.6), tUs = OPT(AT, s, 'used', tBe + 2.8), tKe = OPT(AT, s, 'kept', tUs + 4.4), END = tKe + 6;
    const X0 = [180, 500, 820], fr = X0.map(x => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 140, y: 110, width: 280, height: 210, rx: 12, fill: 'rgba(242,227,194,.04)', stroke: 'rgba(242,227,194,.3)', 'stroke-width': 2 }, g); g._o = `${x} 215`; return g; });
    const GY = 300;
    const b = bedG(svg, 70, 290, GY - 50, GY), sick = person(svg, { x: 180, y: GY - 54, h: 100, op: 0 }); sick.pose(tl, 0, 'lie', .01); sick.face(tl, 0, 'sad', .01); gsap.set(b, { opacity: 0 });
    const ther = mk('g', { opacity: 0 }, svg); mk('rect', { x: 250, y: 150, width: 10, height: 60, rx: 5, fill: 'none', stroke: LIGHT, 'stroke-width': 1.8 }, ther); mk('rect', { x: 252, y: 160, width: 6, height: 50, rx: 3, fill: '#e07a6a' }, ther);
    const off = mk('g', { opacity: 0 }, svg); P(off, `M400,${GY} L400,150 L470,150 L470,${GY} M412,170 L428,170 M442,170 L458,170 M412,200 L428,200 M442,200 L458,200`, { c: '#9fb0c4', w: 2.4 });
    const jl = person(svg, { x: 520, y: GY, h: 118, op: 0 }); jl.face(tl, 0, 'sad', .01); jl.pose(tl, 0, 'carry', .01);
    const box = mk('rect', { x: -16, y: -14, width: 32, height: 26, rx: 2, fill: 'rgba(191,160,120,.3)', stroke: '#d8b88a', 'stroke-width': 2 }, jl.root); jl.hold(box, 1, 4, 0, 0, 0);
    const fa = person(svg, { x: 770, y: GY, h: 120, op: 0 }), fb = person(svg, { x: 870, y: GY, h: 120, op: 0, f: -1 }); fa.face(tl, 0, 'smile', .01); fb.face(tl, 0, 'grin', .01);
    const kf = knifeG(svg, 920, GY - 66); gsap.set(kf, { scale: .6, svgOrigin: `920 ${GY - 66}` });
    const lt = glow(svg, 500, 36, 40, { a: .92, rays: 10 });
    const bp = mk('g', { opacity: 0 }, svg); for (let i = 0; i < 9; i++) P(bp, `M${60 + i * 110},100 L${60 + i * 110},330`, { c: 'rgba(243,211,140,.22)', w: 1 }); for (let j = 0; j < 3; j++) P(bp, `M40,${110 + j * 105} L960,${110 + j * 105}`, { c: 'rgba(243,211,140,.22)', w: 1 });
    mk('rect', { x: 30, y: 96, width: 940, height: 240, rx: 6, fill: 'none', stroke: '#f3d38c', 'stroke-width': 2.4 }, bp);
    on(tl, fr[0], tE - .3, .5); on(tl, [b, ther], tE - .2, .5); sick.show(tl, tE - .1); sick.breathe(tl, tE, END); sick.shakeBody(tl, t0 + .3, 1.4, .3);
    on(tl, [fr[1], off], tJo - .3, .5); jl.show(tl, tJo - .2); jl.breathe(tl, tJo, END); jl.walk(tl, tJo + .2, 600, 1.4, { stride: 40 });
    on(tl, fr[2], tBe - .3, .5); fa.show(tl, tBe - .2); fb.show(tl, tBe - .2); fa.breathe(tl, tBe, END); fb.breathe(tl, tBe, END);
    fa.pose(tl, tBe + .2, 'give', .4); fb.pose(tl, tBe + .2, { a1: 70, e1: 10, a2: -150, e2: -60 }, .4); on(tl, kf, tBe + .7, .3); fa.face(tl, tBe + 1, 'happy');
    on(tl, lt, tUs - .4, .8); on(tl, bp, tUs, .9); tl.fromTo(bp, { scaleY: .2, svgOrigin: '500 100' }, { scaleY: 1, svgOrigin: '500 100', duration: .9, ease: 'power2.out', immediateRender: false }, tUs);
    fr.forEach((g, i) => { tl.to(g.firstChild, { attr: { stroke: '#f3d38c' }, duration: .5 }, tUs + 1 + i * .3); sparkle(tl, svg, X0[i], 215, tUs + 1.1 + i * .3, { r: 26 }); });
    const everything = [...fr, b, ther, off, kf, bp, sick.outer, jl.outer, fa.outer, fb.outer];
    tl.to(everything, { scale: .1, svgOrigin: '500 36', opacity: 0, duration: 1.4, ease: 'power2.in', stagger: .02 }, tKe + .2); pulse(tl, lt, tKe + 1.6, 1.2, 1, .5); sparkle(tl, svg, 500, 36, tKe + 1.7, { r: 34 });
  };

  // ════════ 奥古斯丁骗母亲的那一晚 ════════
  // ── 夜里的海边：莫尼加跪在岸边的小礼拜堂旁祷告（“让他别走”，一道细线升到上头的光里）；奥古斯丁上了船，船开走了，她哭；
  //    多年以后（星星转了几轮）：右边远处，奥古斯丁跪在一团光里——那一晚没有应允的祷告，成就了她一直求的“让他归主”，一道金线从她连到他
  A.monica7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPr = OPT(AT, s, 'pray', t0 + 3.8), tLe = OPT(AT, s, 'left', tPr + 2.6), tYe = OPT(AT, s, 'years', tLe + 1.8), tNo = OPT(AT, s, 'notyet', tYe + 1.8), tFu = OPT(AT, s, 'fulfil', tNo + 2.6), tHo = OPT(AT, s, 'home', tFu + 3.4), END = tHo + 6;
    const st = starsG(svg, 22, 40, 960, 20, 160, 9), moon = mk('path', { d: 'M150,46 a26,26 0 1 0 20,42 a20,20 0 1 1 -20,-42 Z', fill: 'rgba(240,230,190,.35)', stroke: '#efe3b8', 'stroke-width': 2, opacity: 0 }, svg);
    ground(svg, 30, 430, GY, { a: .34 }); const sea = seaG(svg, 440, 980, GY - 6, 3, SEA);
    const ch = churchG(svg, 110, GY, 120, 84), mo = person(svg, { x: 250, y: GY, h: 150, op: 0, dress: true, hair: true }); mo.face(tl, 0, 'worry', .01);
    const au = person(svg, { x: 370, y: GY, h: 160, op: 0 }); au.face(tl, 0, 'neutral', .01);
    const sh = shipG(svg, 560, GY - 10, .9, 2), lt = glow(svg, 470, 40, 40, { a: .9, rays: 10 });
    const pr = P(svg, `M262,${GY - 150} Q330,120 448,58`, { c: 'rgba(242,227,194,.5)', w: 1.8, dash: '3 6', op: 0 });
    const pb = bub(svg, 250, 120, 170, 254, GY - 160, '让他别走', { s: 23, kind: 'think' });
    const a2 = person(svg, { x: 880, y: GY, h: 140, op: 0, f: -1 }); a2.pose(tl, 0, 'kneelPray', .01); a2.face(tl, 0, 'content', .01);
    const ag = glow(svg, 880, GY - 70, 80, { a: .7, rays: 10 }), gold = P(svg, `M262,${GY - 150} Q560,30 860,${GY - 130}`, { c: '#f3d38c', w: 2.6, op: 0 });
    const hb = bub(svg, 700, 92, 170, 846, GY - 150, '让他归主', { s: 23, c: '#f3d38c' });
    on(tl, [st, moon, sea.g, ch.g], tE - .3, .8); twinkle(tl, st, tE + .5, END); bob(tl, sea.ws, tE, END); on(tl, sh, tE - .2, .6);
    mo.show(tl, tE - .2); mo.breathe(tl, tE, END); au.show(tl, tE - .1); au.breathe(tl, tE, tLe);
    au.walk(tl, t0 + 1, 540, 2, { stride: 45 }); au.fade(tl, t0 + 3, 0, .5); mo.pose(tl, t0 + 1.2, 'kneelPray', .7);
    on(tl, lt, tPr - .2, .7); POP(tl, pb, tPr + 1.4); drawOn(tl, pr, tPr + .3, 1); mo.face(tl, tPr + .2, 'cry');
    tl.to(sh, { x: 460, duration: 3.2, ease: 'power1.in' }, tLe); tl.to(sh, { opacity: 0, duration: .8 }, tLe + 2.6); mo.tears(tl, tLe + .3, 2.4);
    tl.to(moon, { x: 640, y: 10, duration: 3, ease: 'sine.inOut' }, tYe); tl.to(st, { rotation: 14, svgOrigin: '500 330', duration: 3, ease: 'sine.inOut' }, tYe);
    UNPOP(tl, pb, tNo + .2); tl.to(pr, { opacity: .2, duration: .8 }, tNo + .3);
    on(tl, ag, tFu - .2, .8); a2.show(tl, tFu); drawOn(tl, gold, tFu + .4, 1.6);
    POP(tl, hb, tHo); hearts(tl, svg, 880, GY - 170, tHo + .3, 3); mo.pose(tl, tHo + .4, 'open', .6); mo.face(tl, tHo + .4, 'content');
  };

  // ════════ 迷失的羊 ════════
  // ── 左边一群羊跟着一团光（牧人只画成光）；一只羊越走越远，卡在右边的荆棘里叫；光离开羊群，沿着山路一路找过去；
  //    找着了——那只羊被托进光里（扛在肩上），一起回到羊群，冒出一串心
  A.sheep7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 320, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHu = OPT(AT, s, 'hundred', t0 + 4.4), tLe = OPT(AT, s, 'leave', tHu + 2.6), tSe = OPT(AT, s, 'seek', tLe + 2.6), tFo = OPT(AT, s, 'found', tSe + 1.8), tHo = OPT(AT, s, 'home', tFo + .8), END = tHo + 6;
    ground(svg, 30, 970, GY, { a: .3 });
    const hill = P(svg, `M560,${GY} Q660,${GY - 70} 760,${GY - 40} Q850,${GY - 90} 970,${GY - 30}`, { c: 'rgba(205,191,163,.35)', w: 2 });
    const FL = [[70, .7], [110, .76], [150, .7], [190, .8], [230, .72], [90, .62], [130, .66], [170, .64], [210, .68], [250, .6], [270, .74]].map(([x, k], i) => sheepG(svg, x, GY - (i > 4 && i < 10 ? 26 : 0), k, i % 3 ? 1 : -1));
    const lost = sheepG(svg, 300, GY, .74, 1), th = thornG(svg, 860, GY - 40, 110);
    const lt = glowW(svg, 160, 150, 46, { a: .92, rays: 10 }), path = P(svg, `M210,170 Q420,120 560,200 Q700,250 830,200`, { c: 'rgba(255,226,160,.5)', w: 2, dash: '4 8', op: 0 });
    const bl = arcs(svg, 880, GY - 70, 1, 3, 12, SOFT), lN = L(svg, 160, 52, '九十九只', SOFT, 24);
    on(tl, [...FL, lost], tE - .3, .6); on(tl, lt, tE - .3, .8);
    tl.to(lost, { x: 540, y: -40, duration: 3, ease: 'sine.inOut' }, tHu - 1.2); on(tl, th, tHu + 1, .5); send(tl, bl, tHu + 1.8, 3, .6); SHOW(tl, lN, tLe + .1);
    drawOn(tl, path, tLe + .4, 1.2); tl.to(lt.W, { x: 400, y: 40, duration: 1.4, ease: 'power1.inOut' }, tSe - .6); tl.to(lt.W, { x: 680, y: 60, duration: 1.4, ease: 'power1.inOut' }, tSe + .8);
    sparkle(tl, svg, 850, GY - 60, tFo + .1, { r: 30 }); fadeOut(tl, th, tFo + .2, .5);
    tl.to(lost, { x: 540, y: -110, duration: .8, ease: 'power2.out' }, tFo + .3); tl.to(lt, { scale: 1.4, svgOrigin: lt._o, duration: .8 }, tFo + .3);
    tl.to([lt.W], { x: 120, y: 0, duration: 2.4, ease: 'power1.inOut' }, tHo + .8); tl.to(lost, { x: -20, y: -170, duration: 2.4, ease: 'power1.inOut' }, tHo + .8);
    hearts(tl, svg, 300, 90, tHo + 3.2, 3); tl.to(lost, { x: 20, y: 0, duration: .8, ease: 'power2.in' }, tHo + 3.4); tl.to(lt, { scale: 1, svgOrigin: lt._o, duration: .8 }, tHo + 3.4);
  };

  // ════════ 对我们来说丢了，对神来说从没离开过祂的眼睛 ════════
  // ── 一只羊掉在两边是石壁的山沟里，几条岔路都打着问号（不知道回家的路），它叫，远处的人听不见；
  //    上头一大片光亮起来，一道金色的目光一直落在它身上；然后整片山沟都缩小，被一大片柔和的光整个包住——跑得再远，也在祂手心里
  A.sheep7b = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLo = OPT(AT, s, 'lost', t0 + 1), tNw = OPT(AT, s, 'noway', tLo + 2.6), tCr = OPT(AT, s, 'cry', tNw + 2.4), tNo = OPT(AT, s, 'nobody', tCr + 1.6),
      tGo = OPT(AT, s, 'god', tNo + 1), tEy = OPT(AT, s, 'eye', tGo + 2.2), tFa = OPT(AT, s, 'far', tEy + 6), tPa = OPT(AT, s, 'palm', tFa + 2.4), END = tPa + 6;
    const W = mk('g', {}, svg);
    const big = mk('g', { transform: 'translate(0,95) scale(1,.5)' }, svg), BG = glow(big, 500, 190, 380, { a: .45 }); svg.insertBefore(big, W);
    mk('path', { d: `M260,${GY} L300,140 L360,120 L420,190 L440,${GY} Z`, fill: 'rgba(120,110,100,.18)', stroke: 'rgba(205,191,163,.5)', 'stroke-width': 2 }, W);
    mk('path', { d: `M740,${GY} L700,150 L640,130 L580,200 L560,${GY} Z`, fill: 'rgba(120,110,100,.18)', stroke: 'rgba(205,191,163,.5)', 'stroke-width': 2 }, W);
    P(W, `M80,${GY} L920,${GY}`, { c: 'rgba(205,191,163,.3)', w: 2 });
    const sp = sheepG(W, 500, GY, .9, -1); gsap.set(sp, { opacity: 0 });
    const ways = [P(W, `M470,${GY - 10} Q420,${GY - 60} 380,${GY - 110}`, { c: SOFT, w: 1.8, dash: '4 7', op: 0 }), P(W, `M530,${GY - 10} Q580,${GY - 70} 630,${GY - 120}`, { c: SOFT, w: 1.8, dash: '4 7', op: 0 }), P(W, `M500,${GY - 30} L500,${GY - 140}`, { c: SOFT, w: 1.8, dash: '4 7', op: 0 })];
    const qs = [qm(W, 372, GY - 140, 34), qm(W, 640, GY - 150, 34), qm(W, 500, GY - 170, 34)];
    const bl = arcs(W, 530, GY - 40, 1, 3, 12, SOFT, -30), far = [person(W, { x: 120, y: GY, h: 90, op: 0 }), person(W, { x: 880, y: GY, h: 90, op: 0, f: -1 })];
    const lt = glow(svg, 500, 40, 46, { a: .92, rays: 12 }), eye = P(svg, `M500,86 L500,${GY - 46}`, { c: '#f3d38c', w: 2.4, dash: '5 6', op: 0 });
    const lP = L(svg, 500, 368, '也在神的手掌心里', GOLD, 26);
    on(tl, sp, tE - .3, .6); far.forEach((q, i) => { q.show(tl, tE - .1 + i * .2); q.breathe(tl, tE, END); });
    ways.forEach((w, i) => drawOn(tl, w, tNw + i * .3, .6)); qs.forEach((q, i) => popIn(tl, q, tNw + .5 + i * .3));
    send(tl, bl, tCr, 4, .6); tl.to(sp, { rotation: -6, svgOrigin: `500 ${GY}`, duration: .3, yoyo: true, repeat: 5 }, tCr + .2);
    far.forEach((q, i) => { q.turn(tl, tNo + i * .2, i ? 1 : -1); q.walk(tl, tNo + .2 + i * .2, i ? 960 : 40, 1.4); q.fade(tl, tNo + 1.2, 0, .5); });
    fadeOut(tl, [...qs, ...ways], tGo, .6); on(tl, lt, tGo - .2, .8); drawOn(tl, eye, tGo + .6, .8); tl.to(sp, { rotation: -14, svgOrigin: `500 ${GY}`, duration: .5 }, tGo + .8);
    pulse(tl, lt, tEy + .2, 1.08, 2, .6);
    tl.to(W, { scale: .62, svgOrigin: `500 ${GY - 60}`, duration: 1.6, ease: 'power2.inOut' }, tFa); tl.to([lt, eye], { opacity: .5, duration: 1 }, tFa);
    on(tl, BG, tFa + .6, 1.6); SHOW(tl, lP, tPa + .1);
  };

  // ════════ 冰箱上的画 ════════
  // ── 很有钱的父亲（只画成光）家里：吊灯、墙上挂着三幅金框的名画；孩子举着一张歪歪扭扭的画跑进来——“爸爸，送给你！”
  //    父亲缺画吗？不缺（金框一闪）；可光一下亮起来、冒出心来，那张画飞到冰箱门上，被一颗磁铁按住；好多年过去，孩子长高了，画还贴在那儿
  A.fridge7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 340, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRi = OPT(AT, s, 'rich', t0 + 2.4), tRu = OPT(AT, s, 'runs', tRi + 1.8), tGi = OPT(AT, s, 'give', tRu + 3.2), tLa = OPT(AT, s, 'lack', tGi + 1.3), tNl = OPT(AT, s, 'notlack', tLa + 2),
      tGl = OPT(AT, s, 'glad', tNl + .7), tSt = OPT(AT, s, 'stick', tGl + 2), tYe = OPT(AT, s, 'years', tSt + 1.8), END = tYe + 6;
    ground(svg, 40, 960, GY, { a: .3 });
    const ch = mk('g', { opacity: 0 }, svg); P(ch, 'M500,0 L500,30 M440,60 Q500,90 560,60 M440,60 L440,48 M500,62 L500,48 M560,60 L560,48', { c: '#e8c27a', w: 2.2 }); [440, 500, 560].forEach(x => mk('circle', { cx: x, cy: 44, r: 4, fill: '#fff1c8' }, ch));
    const frames = [[150, 120], [290, 110], [430, 130]].map(([x, y], i) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 46, y: y - 36, width: 92, height: 72, rx: 3, fill: 'rgba(243,211,140,.08)', stroke: '#e8c27a', 'stroke-width': 3.4 }, g);
      P(g, i === 1 ? `M${x - 34},${y + 24} L${x - 8},${y - 10} L${x + 10},${y + 8} L${x + 34},${y - 18}` : `M${x - 30},${y + 20} Q${x},${y - 30} ${x + 30},${y + 20}`, { c: 'rgba(243,211,140,.7)', w: 2 }); return g; });
    const fr = mk('g', { opacity: 0 }, svg); mk('rect', { x: 760, y: GY - 210, width: 120, height: 210, rx: 10, fill: 'rgba(207,219,230,.08)', stroke: '#cfdbe6', 'stroke-width': 2.6 }, fr); P(fr, `M760,${GY - 130} L880,${GY - 130} M864,${GY - 190} L864,${GY - 150} M864,${GY - 110} L864,${GY - 60}`, { c: '#cfdbe6', w: 2.4 });
    const lt = glow(svg, 640, 150, 60, { a: .92, rays: 10 });
    const kid = person(svg, { x: 60, y: GY, h: 100, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'happy', .01);
    const dw = mk('g', { opacity: 0 }, svg), DX = 820, DY = GY - 172; mk('rect', { x: DX - 26, y: DY - 20, width: 52, height: 40, rx: 2, fill: 'rgba(250,250,240,.2)', stroke: LIGHT, 'stroke-width': 1.6 }, dw);
    P(dw, `M${DX - 18},${DY + 12} L${DX - 18},${DY - 2} L${DX - 8},${DY - 10} L${DX + 2},${DY - 2} L${DX + 2},${DY + 12}`, { c: '#9fc6e8', w: 1.8 }); mk('circle', { cx: DX + 13, cy: DY - 8, r: 5, fill: 'none', stroke: '#f3c060', 'stroke-width': 1.8 }, dw); P(dw, `M${DX - 22},${DY + 16} Q${DX},${DY + 8} ${DX + 22},${DY + 16}`, { c: '#9fd39a', w: 1.8 });
    const mg = mk('circle', { cx: DX, cy: DY - 22, r: 5, fill: '#e07a6a', opacity: 0 }, svg);
    const kb = bub(svg, 300, 196, 200, 380, GY - 118, '爸爸，送给你！', { s: 23 }), q = qm(svg, 290, 46, 44);
    const teen = person(svg, { x: 520, y: GY, h: 160, op: 0, hair: true }); teen.face(tl, 0, 'smile', .01);
    on(tl, [ch, ...frames, fr], tE - .3, .7); on(tl, lt, tRi - .2, .8);
    gsap.set(dw, { x: -(DX - 120), y: -(DY - (GY - 70)) }); on(tl, dw, tRu, .3); kid.show(tl, tRu - .2); kid.breathe(tl, tRu, END); kid.pose(tl, tRu, 'up', .3, { a2: 30 });
    tl.to(dw, { x: -(DX - 470), duration: 2, ease: 'power1.inOut' }, tRu + .2); kid.walk(tl, tRu + .2, 410, 2, { stride: 50 });
    POP(tl, kb, tGi); kid.talk(tl, tGi, 1.2); kid.pose(tl, tGi + .1, 'up', .3, { a1: 150, a2: 150 }); tl.to(dw, { y: -(DY - (GY - 130)), duration: .4 }, tGi + .1);
    popIn(tl, q, tLa + .2); UNPOP(tl, kb, tLa); frames.forEach((g, i) => sparkle(tl, svg, [150, 290, 430][i], [120, 110, 130][i], tNl + i * .15, { r: 22 })); fadeOut(tl, q, tNl + .3, .4);
    pulse(tl, lt, tGl, 1.2, 2, .4); hearts(tl, svg, 620, 90, tGl + .2, 3); kid.hop(tl, tGl + .3, 8, 2);
    tl.to(dw, { x: 0, y: 0, duration: 1, ease: 'power2.inOut' }, tSt + .2); on(tl, mg, tSt + 1.2, .2); kid.pose(tl, tSt + .2, 'relax', .5);
    kid.fade(tl, tYe + .2, 0, .8); teen.show(tl, tYe + .5, .8); teen.breathe(tl, tYe + .5, END); teen.to(tl, tYe + 1.2, .6, { head: -8 });
    tl.to(dw, { opacity: .7, duration: 2 }, tYe + .5); sparkle(tl, svg, DX, DY, tYe + 1.8, { r: 26 });
  };

  // ════════ 才干的比喻 ════════
  // ── 主人只画成左上方的一团光；钱从光里落到三个仆人面前（五个、两个、一个）；光走远了（暗下去）又回来：前两个面前的钱翻了一倍；
  //    第三个把他那一个埋在地里——挖出来还是那一个；“就当放给兑换银钱的人”：一道金色虚线从他那枚钱指到右边的钱桌，到那儿一枚变两枚——连本带利
  A.talents7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 320, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGi = OPT(AT, s, 'give', t0 + 4), tBa = OPT(AT, s, 'back', tGi + 2.4), tBu = OPT(AT, s, 'bury', tBa + 1.6), tSa = OPT(AT, s, 'said', tBu + 2.4),
      tBk = OPT(AT, s, 'bank', tSa + 1.4), tIn = OPT(AT, s, 'interest', tBk + 3.6), END = tIn + 6;
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = glow(svg, 130, 100, 54, { a: .92, rays: 10 });
    const SX = [330, 500, 670], sv = SX.map((x, i) => { const q = person(svg, { x, y: GY, h: 150 - i * 4, op: 0, f: i === 2 ? -1 : 1 }); q.face(tl, 0, 'neutral', .01); return q; });
    const stack = (x, n, y0 = GY - 8) => Array.from({ length: n }, (_, i) => coinG(svg, x + (i % 3) * 18 - 18, y0 - Math.floor(i / 3) * 14, 9));
    const c1 = stack(390, 5), c2 = stack(560, 2), c3 = stack(612, 1), d1 = stack(390, 5, GY - 36), d2 = stack(560, 2, GY - 22);
    const hole = mk('g', { opacity: 0 }, svg); mk('path', { d: `M720,${GY} Q750,${GY + 26} 780,${GY}`, fill: 'rgba(30,24,18,.9)', stroke: '#8a7a64', 'stroke-width': 2 }, hole); mk('path', { d: `M786,${GY} q16,-16 34,0 Z`, fill: 'rgba(120,96,70,.5)', stroke: '#a08a6a', 'stroke-width': 1.6 }, hole);
    const bank = mk('g', { opacity: 0 }, svg); table(bank, 840, 960, GY - 60, GY, { op: 1 }); [860, 890, 920].forEach((x, i) => { for (let k = 0; k < 2 + i; k++) gsap.set(coinG(bank, x + 10, GY - 68 - k * 8, 8), { opacity: 1 }); });
    const arr = P(svg, `M640,${GY - 20} Q760,${GY - 130} 880,${GY - 96}`, { c: '#f3d38c', w: 2.2, dash: '5 6', op: 0 }), gc = coinG(svg, 900, GY - 110, 10), gc2 = coinG(svg, 922, GY - 116, 10);
    const lI = L(svg, 900, GY - 150, '连本带利', GOLD, 24);
    on(tl, lt, tE - .3, .8); sv.forEach((q, i) => { q.show(tl, tE - .2 + i * .1); q.breathe(tl, tE, END); });
    [c1, c2, c3].forEach((cs, j) => cs.forEach((c, i) => { on(tl, c, tGi + j * .5 + i * .08, .2); tl.fromTo(c, { x: 130 - [390, 560, 612][j], y: -200 }, { x: 0, y: 0, duration: .7, ease: 'power2.in', immediateRender: false }, tGi + j * .5 + i * .08); }));
    tl.to(lt, { opacity: .15, duration: .5 }, Math.min(tGi + 2, tBa - .9)); tl.to(lt, { opacity: 1, duration: .6 }, tBa + .2);
    sv.forEach((q, i) => q.turn(tl, tBa, -1)); [d1, d2].forEach((cs, j) => cs.forEach((c, i) => popIn(tl, c, tBa + .5 + j * .3 + i * .06))); sv[0].face(tl, tBa + .6, 'happy'); sv[1].face(tl, tBa + .8, 'happy');
    on(tl, hole, tBu - .3, .4); sv[2].walk(tl, tBu - .4, 760, .6); tl.to(c3, { x: 136, y: 16, duration: .5 }, tBu); sv[2].pose(tl, tBu + .1, 'squat', .4); sv[2].face(tl, tBu + .2, 'worry');
    tl.to(c3, { y: -30, duration: .5 }, tBu + 1.3); sv[2].pose(tl, tBu + 1.3, 'give', .4);
    pulse(tl, lt, tSa + .1, 1.1, 1, .4);
    on(tl, bank, tBk - .2, .5); drawOn(tl, arr, tBk + .3, 1); on(tl, gc, tBk + 1.3, .3);
    popIn(tl, gc2, tIn + .2); SHOW(tl, lI, tIn + 1.2); sparkle(tl, svg, 912, GY - 112, tIn + .4, { r: 24 });
  };

  // ════════ 老师要作业 ════════
  // ── 学生在桌前写完作业，走过去交给老师（只画成光）；光旁边是一大摞白纸——老师不缺那几张纸；作业飞进光里，学生一下长高了（一道金色的箭头往上）
  A.homework7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTe = OPT(AT, s, 'teacher', t0 + 2.6), tPa = OPT(AT, s, 'paper', tTe + 3), tGr = OPT(AT, s, 'grow', tPa + 3), END = tGr + 6;
    ground(svg, 60, 940, GY, { a: .3 });
    const dk = desk(svg, 150, 300, GY - 66, GY, { op: 0 }), kid = person(svg, { x: 230, y: GY, h: 110, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'look', .01);
    const hw = paperG(kid.root, 0, 0, 30, 38, 3), lt = glow(svg, 760, 130, 60, { a: .92, rays: 10 });
    const pile = mk('g', { opacity: 0 }, svg); for (let i = 0; i < 12; i++) mk('rect', { x: 846 - (i % 2) * 3, y: GY - 12 - i * 9, width: 70, height: 8, rx: 1, fill: 'rgba(250,250,240,.12)', stroke: 'rgba(242,227,194,.6)', 'stroke-width': 1.2 }, pile);
    const tall = person(svg, { x: 600, y: GY, h: 158, op: 0, hair: true }); tall.face(tl, 0, 'content', .01);
    const up = arrowP(svg, 520, GY - 40, 520, GY - 170, { c: '#f3d38c', w: 3 });
    on(tl, dk, tE - .3, .5); kid.show(tl, tE - .2); kid.breathe(tl, tE, END); kid.pose(tl, tE, 'think', .4);
    on(tl, lt, tTe - .3, .8); kid.hold(hw, 1, 6, -6, 0, 0); on(tl, hw, tTe, .3); kid.walk(tl, tTe + .2, 600, 1.6, { stride: 45 }); kid.pose(tl, tTe + 1.9, 'give', .4); kid.face(tl, tTe + 1.9, 'smile');
    on(tl, pile, tPa, .6); sparkle(tl, svg, 880, GY - 70, tPa + .5, { r: 24 });
    fadeOut(tl, hw, tGr - .4, .4); pulse(tl, lt, tGr - .2, 1.16, 1, .4); sparkle(tl, svg, 760, 130, tGr - .1, { r: 30 });
    kid.fade(tl, tGr + .4, 0, .5); tall.show(tl, tGr + .5, .6); tall.breathe(tl, tGr + .5, END); on(tl, up, tGr + .5, .6); sparkle(tl, svg, 520, GY - 180, tGr + 1, { r: 24 });
  };

  // ════════ 神给你的每一样东西，盼望生出利息 ════════
  // ── 上头一团光，一样一样落到一个人手里：钟（时间）、一只有劲的胳膊（能力）、一颗跳动的心（健康）、一座小房子（一个家）、一个公文包（一份工作）；
  //    地上冒出三棵小苗，长出：一颗心（爱）、一盏灯（信心）、一份递给旁边人的礼物（对别人的好处）
  A.gifts7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 320), GY = 296, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTi = OPT(AT, s, 'time', t0 + 1.4), tHo = OPT(AT, s, 'hope', tTi + 4.6), tLo = OPT(AT, s, 'love', tHo + 3.2), tFa = OPT(AT, s, 'faith', tLo + 1.2), tGo = OPT(AT, s, 'good', tFa + 1.4), END = tGo + 6;
    ground(svg, 80, 920, GY, { a: .3 });
    const lt = glow(svg, 500, 34, 38, { a: .92, rays: 10 }), me = person(svg, { x: 500, y: GY, h: 150, op: 0 }); me.face(tl, 0, 'smile', .01);
    const GX = [[340, 120], [410, 84], [500, 70], [590, 84], [660, 120]];
    const ck = clockG(svg, 340, 120, 20), arm = mk('g', { opacity: 0 }, svg); P(arm, 'M392,96 Q404,70 420,78 Q430,90 418,98 L392,98', { c: LIGHT, w: 2.4 });
    const hh = heartG(svg, 500, 70, 12, { fill: 'rgba(224,120,120,.35)', c: '#e89a9a' }); hh._o = '500 70';
    const hm = mk('g', { opacity: 0 }, svg); P(hm, 'M574,96 L574,80 L590,68 L606,80 L606,96 Z', { c: '#d9c9a8', w: 2.2 });
    const bc = mk('g', { opacity: 0 }, svg); mk('rect', { x: 644, y: 110, width: 34, height: 24, rx: 3, fill: 'rgba(150,110,70,.3)', stroke: '#d8b88a', 'stroke-width': 2 }, bc); P(bc, 'M654,110 L654,104 L668,104 L668,110', { c: '#d8b88a', w: 2 });
    const gifts = [ck.g, arm, hh, hm, bc];
    const SP = [250, 500, 750].map(x => P(svg, `M${x},${GY} Q${x - 6},${GY - 30} ${x},${GY - 56}`, { c: '#9fd39a', w: 2.6, op: 0 }));
    const f1 = heartG(svg, 250, GY - 70, 14, { fill: 'rgba(224,120,120,.4)', c: '#e89a9a' }), f2 = mk('g', { opacity: 0 }, svg); mk('path', { d: `M750,${GY - 84} q-8,12 0,20 q8,-8 0,-20 Z`, fill: 'rgba(255,214,140,.6)', stroke: '#f3c060', 'stroke-width': 1.6 }, f2);
    const fg = glow(f2, 750, GY - 72, 26, { a: .7 }); gsap.set(fg, { opacity: 1 });
    const gb = mk('g', { opacity: 0 }, svg); mk('rect', { x: 486, y: GY - 84, width: 28, height: 24, rx: 2, fill: 'rgba(224,140,160,.25)', stroke: '#f4b6c8', 'stroke-width': 2 }, gb); P(gb, `M500,${GY - 84} L500,${GY - 60} M486,${GY - 74} L514,${GY - 74}`, { c: '#f4b6c8', w: 1.8 });
    const nb = person(svg, { x: 860, y: GY, h: 130, op: 0, f: -1, dress: true, hair: true }); nb.face(tl, 0, 'smile', .01);
    on(tl, lt, tE - .3, .8); me.show(tl, tE - .2); me.breathe(tl, tE, END); me.pose(tl, tE + .2, 'open', .6);
    gifts.forEach((g, i) => { on(tl, g, tTi + i * .55, .3); tl.fromTo(g, { x: 500 - GX[i][0], y: 34 - GX[i][1] }, { x: 0, y: 0, duration: .6, ease: 'power2.out', immediateRender: false }, tTi + i * .55); });
    tl.to(ck.hand, { rotation: 360, svgOrigin: ck.o, duration: 2, ease: 'none' }, tTi + .6); pulse(tl, hh, tTi + 1.6, 1.2, 3, .3);
    SP.forEach((p, i) => drawOn(tl, p, tHo + .4 + i * .3, .8)); me.pose(tl, tHo, 'relax', .5); me.face(tl, tHo + .2, 'look');
    f1._o = `250 ${GY - 70}`; popIn(tl, f1, tLo); on(tl, f2, tFa, .4); on(tl, gb, tGo - .2, .4); nb.show(tl, tGo); nb.breathe(tl, tGo, END);
    tl.to(gb, { x: 300, y: -30, duration: 1, ease: 'power2.inOut' }, tGo + .6); nb.pose(tl, tGo + 1.2, 'carry', .4); nb.face(tl, tGo + 1.4, 'happy'); hearts(tl, svg, 840, GY - 160, tGo + 1.6, 2);
  };

  // ════════ 父亲节的领带 ════════
  // ── 孩子拿着几个零钱到小摊上买了一条领带，捧着礼物盒跑到爸爸（只画成光）跟前；光把孩子整个裹住（抱着他说谢谢你）；
  //    可买领带的钱是哪儿来的？一道金色虚线倒回去：零钱原来是从光里给出来的（零花钱）
  A.tie7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBu = OPT(AT, s, 'buy', t0 + 2.2), tMo = OPT(AT, s, 'moved', tBu + 1.6), tWh = OPT(AT, s, 'where', tMo + 2.4), tMn = OPT(AT, s, 'money', tWh + 2.2), END = tMn + 6;
    ground(svg, 60, 940, GY, { a: .3 });
    const stall = mk('g', { opacity: 0 }, svg); P(stall, `M120,${GY} L120,${GY - 170} L300,${GY - 170} L300,${GY} M100,${GY - 170} L320,${GY - 170} L300,${GY - 200} L120,${GY - 200} Z`, { c: '#d9c9a8', w: 2.6 });
    const tieD = (x, y, k = 1, c = '#9fc6e8') => `M${x - 6 * k},${y} L${x + 6 * k},${y} L${x + 4 * k},${y + 8 * k} L${x + 9 * k},${y + 44 * k} L${x},${y + 54 * k} L${x - 9 * k},${y + 44 * k} L${x - 4 * k},${y + 8 * k} Z`;
    [160, 210, 260].forEach((x, i) => mk('path', { d: tieD(x, GY - 160, .9), fill: rgba(['#9fc6e8', '#e8a0a0', '#9fd39a'][i], .3), stroke: ['#9fc6e8', '#e8a0a0', '#9fd39a'][i], 'stroke-width': 2 }, stall));
    const kid = person(svg, { x: 400, y: GY, h: 104, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'happy', .01);
    const cs = [0, 1, 2].map(i => coinG(svg, 360 + i * 12, GY - 60, 8));
    const box = mk('g', { opacity: 0 }, svg); mk('rect', { x: 370, y: GY - 80, width: 40, height: 30, rx: 3, fill: 'rgba(224,140,160,.25)', stroke: '#f4b6c8', 'stroke-width': 2 }, box); P(box, `M390,${GY - 80} L390,${GY - 50} M370,${GY - 68} L410,${GY - 68}`, { c: '#f4b6c8', w: 1.8 });
    const lt = glowW(svg, 780, 150, 60, { a: .92, rays: 10 });
    const tb = bub(svg, 760, 64, 150, 660, 170, '谢谢你！', { s: 24, c: '#f3d38c' }), q = qm(svg, 470, 120, 44);
    // 倒回去看：左上角一个小框，光里落下几个零钱，掉进孩子的小钱包——零花钱
    const ins = mk('g', { opacity: 0 }, svg); mk('rect', { x: 40, y: 30, width: 280, height: 150, rx: 12, fill: 'rgba(242,227,194,.05)', stroke: 'rgba(243,211,140,.6)', 'stroke-width': 2, 'stroke-dasharray': '6 6' }, ins);
    const mg = glow(ins, 250, 80, 26, { a: .9, rays: 8 }), pu = purseG(ins, 110, 140, .8); gsap.set([mg, pu], { opacity: 1 });
    const ic = [0, 1, 2].map(i => coinG(ins, 100 + i * 12, 126, 8)), lM = L(svg, 180, 206, '零花钱', GOLD, 24);
    on(tl, [stall, lt], tE - .3, .7); kid.show(tl, tE - .2); kid.breathe(tl, tE, END); on(tl, cs, tE, .4);
    kid.walk(tl, t0 + .2, 340, 1, { stride: 40 }); tl.to(cs, { x: -150, y: -20, opacity: 0, duration: .6, stagger: .1 }, tBu); on(tl, box, tBu + .5, .4); kid.pose(tl, tBu + .4, 'carry', .4);
    kid.turn(tl, tBu + 1, 1); kid.walk(tl, tBu + 1.2, 600, 1.4, { stride: 45 }); tl.to(box, { x: 250, duration: 1.4, ease: 'power1.inOut' }, tBu + 1.2); kid.pose(tl, tMo - .4, 'give', .4); tl.to(box, { x: 290, y: -30, duration: .4 }, tMo - .4);
    tl.to(lt.W, { x: -150, y: 80, duration: 1, ease: 'power2.inOut' }, tMo); tl.to(lt, { scale: 1.5, svgOrigin: lt._o, duration: .8 }, tMo + .4); POP(tl, tb, tMo + 1.9); hearts(tl, svg, 640, 150, tMo + 1, 3); kid.face(tl, tMo + .8, 'content');
    UNPOP(tl, tb, tWh - .2); popIn(tl, q, tWh + .2);
    fadeOut(tl, [q, stall], tMn - .3, .4); on(tl, ins, tMn - .2, .5); SHOW(tl, lM, tMn + .3);
    ic.forEach((c, i) => { tl.to(c, { opacity: 1, duration: .2 }, tMn + .4 + i * .35); tl.fromTo(c, { x: 150 - i * 12, y: -46 }, { x: 0, y: 0, duration: .7, ease: 'power2.in', immediateRender: false }, tMn + .4 + i * .35); });
  };

  // ── 可是你看那个爸爸：明明知道钱是自己的，还把领带“系上”——那条领带挂在光的正中间，闪着光；邻居一个个走过来，
  //    光对他们说：“这是我儿子送的！”孩子在旁边不好意思地笑
  A.tie7b = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKn = OPT(AT, s, 'knows', t0 + 1.4), tWe = OPT(AT, s, 'wear', tKn + 2.6), tSa = OPT(AT, s, 'sayAt', tWe + 1.8), END = tSa + 6;
    ground(svg, 60, 940, GY, { a: .3 });
    const lt = glow(svg, 460, 140, 70, { a: .92, rays: 12 }), kid = person(svg, { x: 300, y: GY, h: 104, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'smile', .01);
    const tie = mk('path', { d: 'M454,170 L466,170 L464,178 L470,214 L460,226 L450,214 L456,178 Z', fill: 'rgba(159,198,232,.4)', stroke: '#9fc6e8', 'stroke-width': 2.2, opacity: 0 }, svg);
    const cs = [0, 1, 2].map(i => coinG(svg, 430 + i * 22, 106 - (i % 2) * 8, 8));
    const nb = [[700, { dress: true, hair: true }], [800, { beard: true }], [890, {}]].map(([x, o]) => { const q = person(svg, { x: 990, y: GY, h: 150, op: 0, f: -1, ...o }); q.face(tl, 0, 'smile', .01); q._x = x; return q; });
    const sb = bub(svg, 600, 56, 240, 500, 120, '这是我儿子送的！', { s: 24, c: '#f3d38c' });
    on(tl, lt, tE - .3, .8); kid.show(tl, tE - .2); kid.breathe(tl, tE, END); on(tl, tie, tE, .5);
    cs.forEach((c, i) => on(tl, c, tKn + i * .15, .3)); sparkle(tl, svg, 452, 100, tKn + .5, { r: 22 }); fadeOut(tl, cs, tWe - .2, .5);
    tl.to(tie, { y: 4, duration: .4, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tWe); sparkle(tl, svg, 460, 200, tWe + .3, { r: 26 }); pulse(tl, lt, tWe + .2, 1.1, 1, .4);
    nb.forEach((q, i) => { q.show(tl, tWe + .4 + i * .3, .4); q.walk(tl, tWe + .5 + i * .3, q._x, 1.4); q.breathe(tl, tWe + 2, END); });
    POP(tl, sb, tSa); kid.face(tl, tSa + .3, 'grin'); kid.blush(tl, tSa + .4); nb.forEach((q, i) => { q.face(tl, tSa + .6 + i * .2, 'happy'); q.nod(tl, tSa + 1 + i * .2, 2, 8); }); hearts(tl, svg, 320, GY - 140, tSa + 1.4, 2);
  };

  // ════════ 一千万两银子的债 ════════
  // ── 仆人戴着手铐，身后一座小山一样堆起来的钱袋（一千万两）；他拿出一枚钱去还，钱山一点没少；他跪下来求，主人（只画成光）动了慈心，
  //    手铐掉了，那座钱山化成金色的光点散了——立刻免了他的债
  A.ledger7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 340, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDe = OPT(AT, s, 'debt', t0 + 4), tNe = OPT(AT, s, 'never', tDe + 1.4), tKn = OPT(AT, s, 'kneel', tNe + 1.4), tMe = OPT(AT, s, 'mercy', tKn + 1.2), tFr = OPT(AT, s, 'free', tMe + 1.2), tFo = OPT(AT, s, 'forgive', tFr + 1.2), END = tFo + 6;
    ground(svg, 40, 960, GY, { a: .3 });
    const SK = [[90, 0], [140, 0], [190, 0], [240, 0], [115, 1], [165, 1], [215, 1], [140, 2], [190, 2], [165, 3]].map(([x, r]) => sackG(svg, x, GY - r * 46, .8));
    const lD = L(svg, 165, 120, '一千万两', BADL, 28);
    const sv = person(svg, { x: 400, y: GY, h: 160, op: 0 }); sv.face(tl, 0, 'worry', .01);
    const cf = cuffG(sv.root, 0, 0); sv.hold(cf, 1, 0, 0, 0); const one = coinG(svg, 440, GY - 90, 9);
    const lt = glow(svg, 780, 140, 64, { a: .92, rays: 12 });
    on(tl, lt, tE - .3, .8); sv.show(tl, tE - .2); sv.breathe(tl, tE, END); on(tl, cf, tE, .4);
    SK.forEach((g, i) => popIn(tl, g, tDe - .4 + i * .1)); SHOW(tl, lD, tDe + .2);
    sv.turn(tl, tNe, -1); on(tl, one, tNe + .2, .3); sv.pose(tl, tNe + .2, 'give', .4); tl.to(one, { x: -170, y: 0, duration: .7 }, tNe + .5); fadeOut(tl, one, tNe + 1.1, .3); sv.face(tl, tNe + .6, 'tired'); sv.sweat(tl, tNe + .7);
    sv.turn(tl, tKn - .3, 1); sv.pose(tl, tKn, 'kneelPray', .6); sv.face(tl, tKn + .2, 'cry');
    pulse(tl, lt, tMe, 1.15, 2, .4); hearts(tl, svg, 760, 80, tMe + .2, 3);
    tl.to(cf, { opacity: 0, duration: .5 }, tFr + .1); sparkle(tl, svg, 400, GY - 80, tFr + .2, { r: 26 });
    SK.forEach((g, i) => { tl.to(g, { opacity: 0, y: -30, duration: .6 }, tFo + .1 + i * .07); }); fadeOut(tl, lD, tFo, .4); [100, 170, 240].forEach((x, i) => sparkle(tl, svg, x, GY - 60 - i * 20, tFo + .4 + i * .2, { r: 24, c: '#f3d38c' }));
    sv.pose(tl, tFo + 1, 'open', .6); sv.face(tl, tFo + 1.1, 'happy');
  };

  // ════════ 我们免人的债要吃亏；神免人的债，一点不少 ════════
  // ── 左边：我手里一摞钱，借给朋友——“不用还了”——我那一摞真的矮了一截（－1万），我捂着心口；
  //    右边：一团光，四周一片金色的光点；一张欠条在光里化掉，光一点没变小
  A.loan7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLe = OPT(AT, s, 'lend', t0 + 3.6), tFg = OPT(AT, s, 'nopay', tLe + 1.6), tLs = OPT(AT, s, 'less', tFg + 1.2), tHu = OPT(AT, s, 'hurt', tLs + 3), tGo = OPT(AT, s, 'god', tHu + 3.2), tNl = OPT(AT, s, 'noless', tGo + 2), END = tNl + 6;
    ground(svg, 40, 960, GY, { a: .3 }); const mid = P(svg, `M560,60 L560,${GY - 6}`, { c: 'rgba(242,227,194,.14)', w: 2, dash: '4 9', op: 0 });
    const me = person(svg, { x: 180, y: GY, h: 160, op: 0 }); me.face(tl, 0, 'smile', .01);
    const fr = person(svg, { x: 400, y: GY, h: 156, op: 0, f: -1 }); fr.face(tl, 0, 'worry', .01);
    const stk = Array.from({ length: 8 }, (_, i) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: 230, y: GY - 12 - i * 10, width: 50, height: 9, rx: 2, fill: 'rgba(159,211,154,.25)', stroke: '#9fd39a', 'stroke-width': 1.6 }, g); return g; });
    const fb = bub(svg, 220, 70, 160, 196, GY - 166, '不用还了', { s: 24 }), lL = L(svg, 330, GY - 120, '－1万', BADL, 26), sh = heartG(svg, 170, GY - 110, 11, { fill: 'rgba(224,120,120,.35)', c: '#e89a9a' }), shc = mk('g', { opacity: 0 }, svg); crackP(shc, 170, GY - 112, 2, 9);
    const lt = glow(svg, 780, 150, 70, { a: .92, rays: 12 }), dots = starsG(svg, 16, 640, 920, 60, 260, 4);
    const iou = paperG(svg, 780, 150, 46, 56, 3, '#e8a0a0'), lN = L(svg, 780, 300, '一点不少', GOLD, 26);
    on(tl, mid, tE - .3, .6); me.show(tl, tE - .2); fr.show(tl, tE - .1); me.breathe(tl, tE, END); fr.breathe(tl, tE, END); stk.forEach((g, i) => on(tl, g, tE + i * .05, .3));
    stk.slice(4).forEach((g, i) => tl.to(g, { x: 120, y: 40 + i * 0, duration: .7, ease: 'power2.inOut' }, tLe + .2 + i * .1)); me.pose(tl, tLe, 'give', .4); fr.face(tl, tLe + .6, 'happy');
    POP(tl, fb, tFg); me.talk(tl, tFg, 1); me.pose(tl, tFg + .2, 'wave', .3); me.waveHand(tl, tFg + .3, .8);
    UNPOP(tl, fb, tLs); fadeOut(tl, stk.slice(4), tLs + .1, .5); SHOW(tl, lL, tLs + .2); me.pose(tl, tLs + .3, 'relax', .4);
    me.face(tl, tHu, 'sad'); me.pose(tl, tHu + .1, 'pray', .5); on(tl, sh, tHu + .2, .3); on(tl, shc, tHu + .5, .2);
    on(tl, [lt, dots], tGo - .3, .8); twinkle(tl, dots, tGo + .6, END); on(tl, iou, tGo + .4, .4); tl.to(iou, { opacity: 0, scale: .3, svgOrigin: '780 150', duration: 1.2 }, tGo + 1.2); sparkle(tl, svg, 780, 150, tGo + 1.6, { r: 30 });
    SHOW(tl, lN, tNl + .1); pulse(tl, lt, tNl + .2, 1.06, 2, .5);
  };

  // ════════ 拿勺子舀大海 ════════
  // ── 海边，一个人拿着一把小勺，一勺一勺往身边的小桶里舀，满头大汗；回头一看——海还是那个海（海平线一点没动），桶里才一点点
  A.spoon7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, HZ = 150, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSc = OPT(AT, s, 'scoop', t0 + 1.6), tSw = OPT(AT, s, 'sweat', tSc + 2), tLk = OPT(AT, s, 'look', tSw + 1), tSa = OPT(AT, s, 'same', tLk + 1.2), END = tSa + 6;
    P(svg, `M40,${HZ} L960,${HZ}`, { c: 'rgba(156,195,221,.6)', w: 2 }); const sea = seaG(svg, 60, 940, HZ + 24, 4, SEA); gsap.set(sea.g, { opacity: 1 });
    const shore = P(svg, `M40,${GY - 60} Q400,${GY - 80} 960,${GY - 66}`, { c: 'rgba(156,195,221,.45)', w: 2 }); ground(svg, 40, 960, GY, { a: .3, c: '#e0cca4' });
    const me = person(svg, { x: 380, y: GY, h: 150, op: 0, f: -1 }); me.face(tl, 0, 'smile', .01);
    const sp = mk('g', { opacity: 0 }, me.root); P(sp, 'M0,0 L22,0', { c: '#cfdbe6', w: 2.4 }); mk('ellipse', { cx: 28, cy: 0, rx: 7, ry: 4, fill: 'rgba(156,195,221,.4)', stroke: '#cfdbe6', 'stroke-width': 1.8 }, sp); me.hold(sp, 1, 0, 0, 0, 0);
    const bk = mk('g', { opacity: 0 }, svg); mk('path', { d: `M470,${GY} L466,${GY - 40} L510,${GY - 40} L506,${GY} Z`, fill: 'rgba(191,160,120,.2)', stroke: '#d8b88a', 'stroke-width': 2.2 }, bk);
    const wl = mk('rect', { x: 470, y: GY - 6, width: 36, height: 4, fill: 'rgba(120,170,210,.6)' }, bk);
    const drops = [0, 1, 2, 3].map(i => mk('circle', { cx: 330, cy: GY - 70, r: 3, fill: '#9fc6e8', opacity: 0 }, svg));
    const lS = L(svg, 500, 60, '海还是那个海', GOLD, 26);
    bob(tl, sea.ws, tE, END); me.show(tl, tE - .2); me.breathe(tl, tE, END); on(tl, [sp, bk], tE, .4);
    for (let k = 0; k < 4; k++) { const t = tSc + k * 1.1; me.pose(tl, t, 'squat', .35, { a1: 60, e1: 30 }); me.pose(tl, t + .45, 'stand', .35, { a1: 40, e1: 60 });
      tl.to(drops[k], { opacity: 1, duration: .1 }, t + .5); tl.fromTo(drops[k], { attr: { cx: 330, cy: GY - 70 } }, { attr: { cx: 488, cy: GY - 20 }, duration: .5, ease: 'power1.in', immediateRender: false }, t + .5); tl.to(drops[k], { opacity: 0, duration: .1 }, t + 1); }
    tl.to(wl, { attr: { y: GY - 9, height: 7 }, duration: 3.6 }, tSc + .5);
    me.face(tl, tSw, 'tired'); me.sweat(tl, tSw + .1, 2); me.shakeBody(tl, tSw + .2, .8, .3);
    me.pose(tl, tLk, 'relax', .4); me.turn(tl, tLk + .1, 1); me.face(tl, tLk + .3, 'wow'); me.to(tl, tLk + .4, .5, { head: -8 });
    SHOW(tl, lS, tSa + .1); sparkle(tl, svg, 700, HZ + 10, tSa + .3, { r: 28 });
  };

  // ════════ 真甜 ════════
  // ── 左边一个考砸了的学生，拿着打了红叉的卷子叹气（淡淡的，打个叉：不是这个）；右边一个人舀了一勺蜂蜜尝了一口——眼睛一亮，
  //    想说它有多好，冒出来的只有“……”，最后只说出两个字：“真甜！”
  A.taste7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tEx = OPT(AT, s, 'exam', t0 + 4), tTa = OPT(AT, s, 'taste', tEx + 4.2), tCa = OPT(AT, s, 'cant', tTa + 2), tSw = OPT(AT, s, 'sweet', tCa + 2.2), END = tSw + 6;
    ground(svg, 60, 940, GY, { a: .3 }); const mid = P(svg, `M450,60 L450,${GY - 6}`, { c: 'rgba(242,227,194,.14)', w: 2, dash: '4 9', op: 0 });
    const st = person(svg, { x: 220, y: GY, h: 150, op: 0, c: '#b9c6da' }); st.face(tl, 0, 'sad', .01);
    const ex = paperG(svg, 300, GY - 110, 44, 56, 4, '#b9c6da'), sc = mk('g', { opacity: 0 }, svg); text(sc, 300, GY - 120, '38', { s: 22, c: BADL, wt: 700 }); P(sc, `M284,${GY - 100} Q300,${GY - 92} 316,${GY - 104}`, { c: BADL, w: 2 });
    const sx = xx(svg, 240, 120, 80);
    const me = person(svg, { x: 680, y: GY, h: 160, op: 0 }); me.face(tl, 0, 'smile', .01);
    const jar = mk('g', { opacity: 0 }, svg); mk('path', { d: `M780,${GY} L776,${GY - 60} Q800,${GY - 72} 824,${GY - 60} L820,${GY} Z`, fill: 'rgba(240,190,90,.35)', stroke: '#f3c060', 'stroke-width': 2.2 }, jar); P(jar, `M774,${GY - 62} L826,${GY - 62}`, { c: '#d8b88a', w: 3 });
    const spn = mk('g', { opacity: 0 }, me.root); P(spn, 'M0,0 L20,0', { c: '#cfdbe6', w: 2.2 }); mk('ellipse', { cx: 25, cy: 0, rx: 6, ry: 3.6, fill: 'rgba(240,190,90,.7)', stroke: '#cfdbe6', 'stroke-width': 1.6 }, spn); me.hold(spn, 1, 0, 0, 0, 0);
    const b1 = bub(svg, 600, 70, 120, 664, GY - 170, '……', { s: 26 }), b2 = bub(svg, 600, 70, 140, 664, GY - 170, '真甜！', { s: 28, c: '#f3d38c' });
    on(tl, mid, tE - .3, .5); me.show(tl, tE - .2); me.breathe(tl, tE, END); on(tl, jar, tE, .5);
    st.show(tl, tEx - .3); st.breathe(tl, tEx, END); on(tl, [ex, sc], tEx, .4); st.pose(tl, tEx, 'carry', .4); st.to(tl, tEx + .3, .6, { head: 14 }); steam(tl, svg, 214, GY - 170, tEx + .6, 1.2); popIn(tl, sx, tEx + 2); tl.to([st.outer, ex, sc], { opacity: .3, duration: .6 }, tEx + 2.4);
    on(tl, spn, tTa - .4, .3); me.pose(tl, tTa - .2, { a1: 100, e1: 120 }, .5); me.face(tl, tTa + .4, 'wow'); sparkle(tl, svg, 690, GY - 150, tTa + .6, { r: 24 }); me.pose(tl, tTa + 1.2, 'open', .5);
    POP(tl, b1, tCa); me.face(tl, tCa + .1, 'O'); UNPOP(tl, b1, tSw - .2); POP(tl, b2, tSw); me.face(tl, tSw + .2, 'laugh'); hearts(tl, svg, 720, GY - 190, tSw + .4, 3); me.hop(tl, tSw + .5, 8, 2);
  };

  // ════════ 整天都在说话，最要紧的一句没说 ════════
  // ── 一个人从早说到晚（钟一圈圈转）：对同事说工作、对邻居说房子、看着电视说新闻、凑到耳边说八卦——气泡一个接一个；
  //    右边一团光一直在那儿，他和光之间那个气泡始终是空的
  A.chatter7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), TW = (s.tws || []).map(p => AT(p)), tNo = OPT(AT, s, 'none', (TW[3] || t0 + 6) + 2), END = tNo + 6;
    ground(svg, 40, 960, GY, { a: .3 });
    const ck = clockG(svg, 80, 70, 26);
    const me = person(svg, { x: 400, y: GY, h: 160, op: 0 }); me.face(tl, 0, 'talk', .01);
    const ot = [[200, {}], [270, { dress: true, hair: true }]].map(([x, o]) => { const q = person(svg, { x, y: GY, h: 140, op: 0, ...o }); q.face(tl, 0, 'smile', .01); return q; });
    const words = ['工作', '房子', '新闻', '八卦'], BX = [[250, 70], [370, 46], [490, 70], [300, 120]];
    const bs = words.map((w, i) => bub(svg, BX[i][0], BX[i][1], 110, 400, GY - 160, w, { s: 24 }));
    const lt = glow(svg, 800, 150, 60, { a: .9, rays: 10 }), eb = bub(svg, 640, 70, 120, 450, GY - 160, '', { s: 24, c: '#f3d38c' });
    const lN = L(svg, 640, 30, '一个字都没有说', GOLD, 24);
    on(tl, [ck.g, lt], tE - .3, .7); tl.to(ck.hand, { rotation: 1080, svgOrigin: ck.o, duration: Math.max(4, tNo - tE), ease: 'none' }, tE);
    me.show(tl, tE - .2); me.breathe(tl, tE, END); ot.forEach((q, i) => { q.show(tl, tE - .1 + i * .15); q.breathe(tl, tE, END); }); me.turn(tl, tE + .2, -1);
    bs.forEach((b, i) => { const t = TW[i] ?? t0 + 1 + i * 1.2; POP(tl, b, t); me.talk(tl, t, 1); me.gesture(tl, t, 1); });
    ot.forEach((q, i) => q.nod(tl, (TW[1] || t0 + 2) + i * .4, 2, 8));
    UNPOP(tl, bs, tNo - .2); me.turn(tl, tNo, 1); POP(tl, eb, tNo + .4); me.face(tl, tNo + .5, 'blank'); SHOW(tl, lN, tNo + 2); pulse(tl, lt, tNo + 1, 1.06, 2, .6);
  };

  // ════════ 跟谁都聊，就是不跟妈妈说话 ════════
  // ── 孩子低头看手机，跟同学、朋友、网上的陌生人聊个不停（气泡、手机上的小头像一个个冒出来）；妈妈（只画成光）在他背后，
  //    他从来不回头说一句——他和光之间，是一张闭着的嘴
  A.silent7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCl = OPT(AT, s, 'classmates', t0 + .6), tFr = OPT(AT, s, 'friends', tCl + 1.6), tNe = OPT(AT, s, 'net', tFr + 1.4), tNe2 = OPT(AT, s, 'nevermom', tNe + 2.6), tMa = OPT(AT, s, 'many', tNe2 + 2.4), tMu = OPT(AT, s, 'mute', tMa + 2.6), END = tMu + 6;
    ground(svg, 40, 960, GY, { a: .3 });
    const kid = person(svg, { x: 420, y: GY, h: 130, op: 0, hair: true, f: -1 }); kid.face(tl, 0, 'smile', .01); const ph = phoneH(kid.root); kid.hold(ph, 1, 6, -4);
    const cm = [[160, {}], [240, { dress: true, hair: true }]].map(([x, o]) => { const q = person(svg, { x, y: GY, h: 128, op: 0, kind: 'child', ...o }); q.face(tl, 0, 'happy', .01); return q; });
    const b1 = bub(svg, 290, 80, 100, 410, GY - 140, '哈哈', { s: 24 }), b2 = bub(svg, 180, 60, 110, 230, GY - 140, '真的？', { s: 22 });
    const av = [[350, 120], [390, 100], [430, 120], [470, 96]].map(([x, y]) => { const g = mk('g', { opacity: 0 }, svg); mk('circle', { cx: x, cy: y, r: 13, fill: 'rgba(159,198,232,.2)', stroke: '#9fc6e8', 'stroke-width': 1.8 }, g); mk('circle', { cx: x, cy: y - 3, r: 4, fill: '#9fc6e8' }, g); P(g, `M${x - 7},${y + 8} Q${x},${y + 1} ${x + 7},${y + 8}`, { c: '#9fc6e8', w: 1.6 }); g._o = `${x} ${y}`; return g; });
    const lt = glow(svg, 760, 160, 60, { a: .9, rays: 10 }), mute = mk('g', { opacity: 0 }, svg); P(mute, 'M600,150 L660,150', { c: '#f3d38c', w: 3 }); text(mute, 630, 136, '……', { s: 22, c: '#f3d38c' });
    const lM = L(svg, 760, 260, '妈妈', GOLD, 24);
    on(tl, lt, tE - .3, .8); kid.show(tl, tE - .2); kid.breathe(tl, tE, END); on(tl, ph, tE, .3); SHOW(tl, lM, tNe2 + 1);
    cm.forEach((q, i) => { q.show(tl, tCl - .2 + i * .15); q.breathe(tl, tCl, END); }); POP(tl, b1, tCl + .3); kid.talk(tl, tCl + .3, 1.2); POP(tl, b2, tFr); UNPOP(tl, [b1, b2], tNe - .2);
    av.forEach((g, i) => popIn(tl, g, tNe + i * .3)); kid.face(tl, tNe, 'grin'); kid.talk(tl, tNe + .2, 2);
    tl.to(lt, { scale: 1.08, svgOrigin: '760 160', duration: .8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tNe2); on(tl, mute, tNe2 + .4, .5);
    av.forEach((g, i) => sparkle(tl, svg, [350, 390, 430, 470][i], [120, 100, 120, 96][i], tMa + i * .2, { r: 14 }));
    kid.turn(tl, tMu, 1); kid.face(tl, tMu + .2, 'blank'); tl.to(mute, { scale: 1.3, svgOrigin: '630 150', duration: .5, yoyo: true, repeat: 1 }, tMu + .3); fadeOut(tl, av, tMu + .4, .6);
  };

  // ════════ 奶妈对婴儿说话（加尔文的比方） ════════
  // ── 摇篮里一个婴儿；一团光（神，比方里的奶妈）慢慢低下来，凑到摇篮边，一个字一个字、慢慢地“说”：乖——（字一个个出来，隔得很开）；婴儿笑了，伸手
  A.nurse7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSp = OPT(AT, s, 'speak', t0 + 3.4), tSi = OPT(AT, s, 'simple', tSp + 3.6), tSl = OPT(AT, s, 'slow', tSi + 1.8), tSt = OPT(AT, s, 'stoop', tSl + 1.4), END = tSt + 6;
    ground(svg, 120, 880, GY, { a: .3 });
    const cr = mk('g', { opacity: 0 }, svg); mk('path', { d: `M380,${GY - 90} Q500,${GY - 10} 620,${GY - 90}`, fill: 'rgba(242,227,194,.08)', stroke: '#d9c9a8', 'stroke-width': 3 }, cr); P(cr, `M400,${GY - 40} L380,${GY} M600,${GY - 40} L620,${GY} M360,${GY} Q500,${GY + 14} 640,${GY}`, { c: '#d9c9a8', w: 2.6 });
    const bb = baby(svg, { x: 470, y: GY - 74, r: 17, rot: 0, face: 'content', op: 0 });
    const lt = glowW(svg, 760, 90, 58, { a: .92, rays: 10 });
    const sb = bubble(svg, 620, 120, 220, 58, 690, 150, { c: '#f3d38c' }), syl = ['乖', '—', '宝', '宝'].map((c, i) => text(sb.inner, 560 + i * 40, 130, c, { s: 28, c: '#f3d38c', font: 'LXGW WenKai', wt: 400 }));
    syl.forEach(e => gsap.set(e, { opacity: 0 }));
    on(tl, cr, tE - .3, .6); bb.show(tl, tE - .2); on(tl, lt, tE - .2, .8);
    tl.to(lt.W, { x: -60, y: 50, duration: 1.6, ease: 'sine.inOut' }, tSp); POP(tl, sb, tSi); syl.forEach((e, i) => tl.to(e, { opacity: 1, duration: .4 }, tSi + .2 + i * .7));
    tl.to(lt.W, { x: -110, y: 110, duration: 1.4, ease: 'sine.inOut' }, tSt); tl.to(lt, { scale: .85, svgOrigin: lt._o, duration: 1.4 }, tSt);
    bb.face(tl, tSl + .4, 'happy'); bb.flail(tl, tSl + .6, 2, .6); hearts(tl, svg, 520, GY - 140, tSt + 1, 2);
  };

  // ════════ 小孩叫妈妈叫不准 ════════
  // ── 一个刚会说话的小孩，冲着一团光（比方里的妈妈）喊：“麻……麻！”（字歪歪扭扭）；旁边淡淡浮出一句“叫不准，以后别叫了”——打个叉：哪个妈妈会这样说？
  //    光高兴得一下亮起来，把孩子裹住，冒出心来
  A.mama7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSt = OPT(AT, s, 'stammer', t0 + 4.4), tCa = OPT(AT, s, 'call', tSt + 4.2), tWr = OPT(AT, s, 'wrong', tCa + 1.4), tWh = OPT(AT, s, 'which', tWr + 1.6), tSo = OPT(AT, s, 'stop', tWh + 1.4), END = tSo + 6;
    ground(svg, 80, 920, GY, { a: .3 });
    const kd = person(svg, { x: 380, y: GY, h: 92, op: 0, kind: 'child', hair: true }); kd.face(tl, 0, 'happy', .01);
    const lt = glowW(svg, 700, 150, 60, { a: .92, rays: 10 });
    const cb = bubble(svg, 300, 120, 170, 58, 370, GY - 96, { c: LIGHT }), cs = [['麻', -6], ['…', 4], ['麻', 8], ['！', -4]].map(([c, r], i) => { const e = text(cb.inner, 252 + i * 32, 132, c, { s: 30, c: LIGHT, font: 'LXGW WenKai', wt: 400 }); e.setAttribute('transform', `rotate(${r} ${252 + i * 32} 122)`); return e; });
    const gb = bub(svg, 680, 50, 260, 690, 110, '叫不准，以后别叫了', { s: 22, c: '#8a8f9c' }), gx = xx(svg, 680, 66, 70);
    kd.show(tl, tE - .2); kd.breathe(tl, tE, END); on(tl, lt, tE - .3, .8); kd.pose(tl, tE + .2, 'up', .5, { a1: 130, a2: 130 });
    POP(tl, cb, tSt); kd.talk(tl, tSt, 1.6); kd.hop(tl, tSt + .3, 6, 2); pulse(tl, lt, tSt + .6, 1.08, 1, .4);
    tl.to(cs, { rotation: '+=6', svgOrigin: '300 122', duration: .2, yoyo: true, repeat: 5 }, tCa); kd.talk(tl, tCa, 1.4);
    POP(tl, gb, tSo - .3); tl.to(gb, { opacity: .55, duration: .3 }, tSo + .1); popIn(tl, gx, tSo + .8); UNPOP(tl, gb, tSo + 1.3); fadeOut(tl, [gx, cb], tSo + 1.2, .4);
    tl.to(lt.W, { x: -250, y: 120, duration: 1, ease: 'power2.inOut' }, tSo + 1); tl.to(lt, { scale: 1.5, svgOrigin: lt._o, duration: .7 }, tSo + 1.3);
    kd.face(tl, tSo + 1.4, 'laugh'); hearts(tl, svg, 420, GY - 130, tSo + 1.6, 3);
  };

  // ════════ 若是他们闭口不说，这些石头必要呼叫起来 ════════
  // ── 进耶路撒冷的路（右边是城墙）；耶稣只画成路上的一团光，慢慢往城那边走；门徒们举着枝子大声赞美（音符、气泡）；
  //    两个法利赛人皱着眉，指着门徒：“管管他们！”；门徒的气泡收起来——路边的一块块石头亮起来，一圈圈声波往外冒
  A.stones7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 340, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPr = OPT(AT, s, 'praise', t0 + 2.4), tPh = OPT(AT, s, 'phar', tPr + 2), tSa = OPT(AT, s, 'said', tPh + 2.4), tSh = OPT(AT, s, 'shut', tSa + 1.2), tSt = OPT(AT, s, 'stonesCry', tSh + 1.6), END = tSt + 6;
    ground(svg, 30, 970, GY, { a: .3 });
    const wl = wallsG(svg, 880, GY, 180, 110), road = P(svg, `M40,${GY - 2} L960,${GY - 2}`, { c: 'rgba(205,191,163,.4)', w: 2, dash: '8 10', op: 0 });
    const lt = glowW(svg, 200, GY - 70, 46, { a: .92, rays: 10 });
    const ds = [[110, 150], [170, 140], [240, 146], [300, 138]].map(([x, h]) => { const q = person(svg, { x, y: GY, h, op: 0 }); q.face(tl, 0, 'happy', .01); return q; });
    const br = ds.map((q, i) => { const g = mk('g', { opacity: 0 }, q.root); P(g, 'M0,0 L0,-40 M0,-12 L-10,-22 M0,-22 L10,-32 M0,-30 L-8,-38', { c: '#9fd39a', w: 2.2 }); q.hold(g, 1, 0, 0, 0, 0); return g; });
    const nt = [[150, 140], [210, 120], [270, 136]].map(([x, y]) => { const g = mk('g', { opacity: 0 }, svg); text(g, x, y, '♪', { s: 30, c: '#f3d38c' }); g._o = `${x} ${y}`; return g; });
    const pb = bub(svg, 200, 54, 150, 180, GY - 160, '和散那！', { s: 24, c: '#f3d38c' });
    const ph = [[560, {}], [620, { beard: true }]].map(([x, o]) => { const q = person(svg, { x, y: GY, h: 160, op: 0, f: -1, ...o }); q.face(tl, 0, 'frown', .01); return q; });
    const hb = bub(svg, 620, 70, 180, 590, GY - 170, '管管他们！', { s: 24, c: '#e8a0a0' });
    const stn = stonesG(svg, 360, 760, GY, 5), sw = [[400, GY - 16], [520, GY - 14], [660, GY - 16]].map(([x, y]) => arcs(svg, x, y - 6, 1, 3, 10, '#f3d38c', -50));
    on(tl, [wl, road], tE - .3, .7); on(tl, lt, tE - .3, .8); ds.forEach((q, i) => { q.show(tl, tE - .2 + i * .1); q.breathe(tl, tE, END); }); on(tl, br, tE, .4);
    tl.to(lt.W, { x: 140, duration: Math.max(4, tSt - tE), ease: 'none' }, tE);
    POP(tl, pb, tPr); ds.forEach((q, i) => { q.pose(tl, tPr + i * .1, 'up', .4, { a2: 20 }); q.talk(tl, tPr + i * .1, 1.6); }); nt.forEach((g, i) => { popIn(tl, g, tPr + .3 + i * .3); tl.to(g, { y: -20, duration: 1.6 }, tPr + .3 + i * .3); });
    ph.forEach((q, i) => { q.show(tl, tPh - .3 + i * .15); q.breathe(tl, tPh, END); }); ph[0].pose(tl, tPh + .2, 'point', .4); POP(tl, hb, tPh + .4); ph[1].face(tl, tPh + .5, 'angry');
    UNPOP(tl, hb, tSa); pulse(tl, lt, tSa + .1, 1.12, 1, .4);
    UNPOP(tl, pb, tSh); fadeOut(tl, nt, tSh, .3); ds.forEach((q, i) => { q.pose(tl, tSh + i * .08, 'relax', .4); q.face(tl, tSh + .1, 'O'); });
    on(tl, stn, tE, .6); [400, 520, 660].forEach((x, i) => { const g = glow(svg, x, GY - 14, 34, { a: .7 }); on(tl, g, tSt + i * .2, .5); }); sw.forEach((g, i) => send(tl, g, tSt + .2 + i * .25, 4, .6)); sparkle(tl, svg, 520, GY - 20, tSt + .4, { r: 30 });
  };

  // ════════ 隔着玻璃讲标本，还是跪着说“我的天主” ════════
  // ── 左边：一个人拿着教鞭，对着玻璃柜里钉着的一只蝴蝶讲个不停（冷冰冰的，打个问号）；右边：奥古斯丁跪着，抬头看着光：“我的天主……”
  A.specimen7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGl = OPT(AT, s, 'glass', t0 + 4.2), tKn = OPT(AT, s, 'kneel', tGl + 2.6), tMy = OPT(AT, s, 'mygod', tKn + 2), END = tMy + 6;
    ground(svg, 40, 960, GY, { a: .3 }); const mid = P(svg, `M500,60 L500,${GY - 6}`, { c: 'rgba(242,227,194,.14)', w: 2, dash: '4 9', op: 0 });
    const lc = person(svg, { x: 120, y: GY, h: 160, op: 0 }); lc.face(tl, 0, 'talk', .01);
    const stick = mk('g', { opacity: 0 }, lc.root); P(stick, 'M0,0 L70,-20', { c: '#d8b88a', w: 2.4 }); lc.hold(stick, 1, 0, 0, 0, 0);
    const cs = mk('g', { opacity: 0 }, svg); mk('rect', { x: 260, y: 130, width: 170, height: 120, rx: 4, fill: 'rgba(191,224,244,.07)', stroke: '#bfe0f4', 'stroke-width': 2.4 }, cs); P(cs, `M270,140 L300,170 M290,140 L320,170`, { c: 'rgba(191,224,244,.5)', w: 1.6 }); P(cs, `M290,250 L280,${GY} M400,250 L410,${GY}`, { c: '#d9c9a8', w: 2.6 });
    const bf = bflyG(svg, 345, 190, 1.1), pin = mk('circle', { cx: 345, cy: 190, r: 3, fill: '#cfdbe6', opacity: 0 }, svg), q = qm(svg, 345, 100, 40);
    const au = person(svg, { x: 680, y: GY, h: 150, op: 0, beard: true }); au.pose(tl, 0, 'kneelUp', .01); au.face(tl, 0, 'content', .01);
    const lt = glow(svg, 860, 110, 62, { a: .92, rays: 12 }), ab = bub(svg, 700, 60, 160, 690, GY - 150, '我的天主……', { s: 23, c: '#f3d38c' });
    on(tl, mid, tE - .3, .5); lc.show(tl, tE - .2); lc.breathe(tl, tE, END); on(tl, [stick, cs, bf, pin], tE, .5); lc.pose(tl, tE + .2, 'point', .5); lc.talk(tl, tE + .3, 3);
    popIn(tl, q, tGl + .3); tl.to([cs, bf], { opacity: .55, duration: .6 }, tGl + .6);
    on(tl, lt, tKn - .3, .8); au.show(tl, tKn - .2); au.breathe(tl, tKn, END); au.to(tl, tKn + .4, .6, { head: -14 });
    POP(tl, ab, tMy); au.talk(tl, tMy, 1.6); hearts(tl, svg, 760, 110, tMy + .8, 3); pulse(tl, lt, tMy + .4, 1.1, 2, .5);
  };
  // 第六讲（fig8.js）也用这些画法
  window.FIG7H = { n1, drawOn, bub, arcs, send, qm, ok, xx, winG, sheepG, starsG, twinkle, knifeG, bottleG, paperG, jagP, angryB, cuffG, glowW, pulse };
})();
