// 第十六讲（卷一第十一章 · 听凭他，由他做去，他还没有受洗礼）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13.js（window.FIG13H）、fig16.js（window.FIG16H）、fig17.js（window.FIG17H）的画法；
// 挂到 window.ANIMS 上，场景表 self18_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊：只画成光（glow）。“神弯下腰来找人”“神的保护”“在神的手里”都画成光；
// 十字架只画空的十字架（教堂屋顶上那一个）。圣经和历史里的人（莫尼卡、奥古斯丁和他的父亲、君士坦丁、安波罗修、耶利米看见的窑匠）照常画成人。
// 例子都是真实的事（圣经、历史、日常生活），不用神话。字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面。
// 这一讲新画的小东西（教堂、盐罐、鱼、汤碗、石板、泥团、塑像、陶轮、罐子、风浪、吊瓶、血滴、绷带、光罩、弯路……）导出成 window.FIG18H。
(function () {
  const { mk, text, SHOW, GOLD, grad } = window.AH;
  const { person, baby, pen, ground, glow, bubble, POP, UNPOP, sparkle, hearts, rgba, WARM, base, OPT, desk, chair, label, house, rain } = window.FIG;
  const { hide, fadeOut, lab, X, OK, QM, table, mover, crown, sprout, candle, heartG } = window.FIG13H;
  const { bedG, quiltG, winMoon, ballG, screenG, sofaG, ladderG, steam, tEnter, P, on, drawOn, heartGold, heartStone, rodG } = window.FIG16H;
  const { calendarG, basinG, staffG, cloudG, wavesG, pulse, arrowP, held, popIn, sw, bookG, openBookG, scrollG, blobG, ringP, purseG, masksG } = window.FIG17H;
  const A = window.ANIMS;
  const COOL = '#c9d6ea', BADL = '#f0b4a0', LIGHT = '#f2e3c2', SOFT = '#b5aa96', GREEN = '#9fd39a', WOOD = '#bfae92', STONE = '#9aa3a6', SAND = '#d9c9a8';
  const WATER = '#a9cdea', CLAY = '#c9926a', BLOOD = '#e06a5a', SEA = '#9fb8d6';

  // ── 小东西 ──
  // 教堂：山墙、拱门、两扇小窗，屋顶上一个空的十字架；门里有暖光。返回 { g, door }（门的中心 x、门高）
  const churchG = (par, cx, gy, w = 220, h = 150) => {
    const g = mk('g', { opacity: 0 }, par), x0 = cx - w / 2, x1 = cx + w / 2, top = gy - h, peak = top - w * .3, dw = w * .22, dh = h * .58, dt = gy - dh;
    mk('path', { d: `M${x0},${gy} L${x0},${top} L${cx},${peak} L${x1},${top} L${x1},${gy} Z`, fill: 'rgba(16,15,14,.62)', stroke: SAND, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    mk('path', { d: `M${cx - dw / 2},${gy} L${cx - dw / 2},${dt + dw / 2} A${dw / 2},${dw / 2} 0 0 1 ${cx + dw / 2},${dt + dw / 2} L${cx + dw / 2},${gy} Z`, fill: 'rgba(255,226,160,.3)', stroke: '#f3d38c', 'stroke-width': 2.2 }, g);
    glow(g, cx, gy - dh * .42, dw * .9, { a: .55, op: 1 });
    [-1, 1].forEach(k => { const wx = cx + k * w * .3, wy = top + h * .18;
      mk('path', { d: `M${wx - 10},${wy + 34} L${wx - 10},${wy + 10} A10,10 0 0 1 ${wx + 10},${wy + 10} L${wx + 10},${wy + 34} Z`, fill: 'rgba(255,226,160,.22)', stroke: '#e8c27a', 'stroke-width': 1.8 }, g); });
    P(g, `M${cx},${peak} L${cx},${peak - 34} M${cx - 11},${peak - 24} L${cx + 11},${peak - 24}`, { c: '#f3d38c', w: 3 });   // 空的十字架
    return { g, cx, gy, dw, dh, peak }; };
  // 额头上画的一个小十字（两笔金线）
  const crossMk = (par, x, y, s = 7) => { const g = mk('g', { opacity: 0 }, par); P(g, `M${x},${y - s} L${x},${y + s} M${x - s * .7},${y - s * .25} L${x + s * .7},${y - s * .25}`, { c: '#f3d38c', w: 2.6 }); g._o = `${x} ${y}`; return g; };
  // 盐罐（中心 (x, y)）
  const saltG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 12 * s},${y + 18 * s} L${x - 14 * s},${y - 6 * s} Q${x},${y - 22 * s} ${x + 14 * s},${y - 6 * s} L${x + 12 * s},${y + 18 * s} Z`, fill: 'rgba(240,240,236,.16)', stroke: '#eceae2', 'stroke-width': 2 }, g);
    [[-5, -11], [0, -14], [5, -11]].forEach(([dx, dy]) => mk('circle', { cx: x + dx * s, cy: y + dy * s, r: 1.5 * s, fill: '#eceae2' }, g)); g._o = `${x} ${y}`; return g; };
  // 撒下来的几粒盐（从 (x, y0) 落到 y1）
  const grains = (tl, par, x, y0, y1, t, n = 7) => { for (let i = 0; i < n; i++) { const c = mk('circle', { cx: x + ((i * 7) % 5 - 2) * 4, cy: y0, r: 2, fill: '#f4f2ea', opacity: 0 }, par);
    tl.fromTo(c, { opacity: 0, attr: { cy: y0 } }, { opacity: 1, attr: { cy: y1 }, duration: .45, ease: 'power1.in', immediateRender: false }, t + i * .08); tl.to(c, { opacity: 0, duration: .25 }, t + i * .08 + .45); } };
  // 一条鱼（中心 (x, y)）
  const fishG = (par, x, y, s = 1, c = COOL) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 30 * s},${y} Q${x - 6 * s},${y - 16 * s} ${x + 18 * s},${y} Q${x - 6 * s},${y + 16 * s} ${x - 30 * s},${y} Z M${x + 18 * s},${y} L${x + 32 * s},${y - 10 * s} L${x + 32 * s},${y + 10 * s} Z`, fill: rgba(c, .14), stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g);
    mk('circle', { cx: x - 20 * s, cy: y - 3 * s, r: 2.2 * s, fill: c }, g); g._o = `${x} ${y}`; return g; };
  // 一碗汤（碗口中心 (x, y)）
  const bowlG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 30 * s},${y} Q${x},${y + 34 * s} ${x + 30 * s},${y} Z`, fill: 'rgba(230,200,150,.22)', stroke: SAND, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x - 10 * s},${y + 20 * s} L${x + 10 * s},${y + 20 * s}`, { c: SAND, w: 2 }); g._o = `${x} ${y}`; return g; };
  // 端在手里的碗（原点在碗底，跟着小臂转）
  const bowlH = par => { const g = held(mk('g', {}, par)); mk('path', { d: 'M-20,-14 Q0,10 20,-14 Z', fill: 'rgba(230,200,150,.25)', stroke: SAND, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g); return g; };
  // 泥团（底边中心 x、台面 gy）
  const lumpD = (x, gy, s = 1) => `M${x - 32 * s},${gy} Q${x - 40 * s},${gy - 32 * s} ${x - 10 * s},${gy - 42 * s} Q${x + 18 * s},${gy - 50 * s} ${x + 32 * s},${gy - 24 * s} Q${x + 40 * s},${gy - 6 * s} ${x + 32 * s},${gy} Z`;
  const lumpG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par); mk('path', { d: lumpD(x, gy, s), fill: rgba(CLAY, .35), stroke: CLAY, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g); g._o = `${x} ${gy - 20 * s}`; return g; };
  // 塑像：石座上的半身像（底边中心 x、地面 gy）；crack 是裂纹（一开始藏着）
  const statueG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - 30 * s},${gy} L${x - 30 * s},${gy - 46 * s} L${x + 30 * s},${gy - 46 * s} L${x + 30 * s},${gy} Z`, { c: '#c3cacd', w: 2.4, fill: 'rgba(170,178,182,.24)' });
    mk('path', { d: `M${x - 26 * s},${gy - 46 * s} Q${x - 26 * s},${gy - 74 * s} ${x},${gy - 78 * s} Q${x + 26 * s},${gy - 74 * s} ${x + 26 * s},${gy - 46 * s} Z`, fill: 'rgba(236,230,216,.34)', stroke: '#f1ebdd', 'stroke-width': 2.4 }, g);
    mk('circle', { cx: x, cy: gy - 94 * s, r: 17 * s, fill: 'rgba(236,230,216,.34)', stroke: '#f1ebdd', 'stroke-width': 2.4 }, g);
    const crack = P(g, `M${x - 4 * s},${gy - 110 * s} l6,12 l-8,10 l10,14 l-6,16 l8,18 l-4,14`, { c: BADL, w: 3.2 }); gsap.set(crack, { opacity: 0 });
    g._o = `${x} ${gy - 60 * s}`; return { g, crack }; };
  // 罐子：k = 0 是泥团，k = 1 是罐子（两条路径数字个数一样，好补间）；y 是转盘面
  const potD = (x, y, k, tall = 1) => { const L = (a, b) => (a + (b - a) * k).toFixed(1);
    return `M${L(x - 30, x - 22)},${y} C${L(x - 38, x - 42)},${L(y - 20, y - 26 * tall)} ${L(x - 26, x - 12)},${L(y - 40, y - 56 * tall)} ${L(x - 12, x - 14)},${L(y - 44, y - 84 * tall)} L${L(x + 12, x + 14)},${L(y - 44, y - 84 * tall)} C${L(x + 26, x + 12)},${L(y - 40, y - 56 * tall)} ${L(x + 38, x + 42)},${L(y - 20, y - 26 * tall)} ${L(x + 30, x + 22)},${y} Z`; };
  const potG = (par, x, y, k = 0, tall = 1) => { const p = mk('path', { d: potD(x, y, k, tall), fill: rgba(CLAY, .35), stroke: CLAY, 'stroke-width': 2.4, 'stroke-linejoin': 'round', opacity: 0 }, par);
    const st = { k }; p._set = (tl, t, k2, d = 1.4, t2 = tall) => tl.to(st, { k: k2, duration: d, ease: 'power2.inOut', onUpdate: () => p.setAttribute('d', potD(x, y, st.k, t2)) }, t); p._o = `${x} ${y}`; return p; };
  // 陶轮：一个转盘（中心 x、台面 y、地面 gy）；spin 是转盘上的一道记号
  const wheelG = (par, x, y, gy) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x},${y + 8} L${x},${gy} M${x - 44},${gy} L${x + 44},${gy}`, { c: WOOD, w: 3.4 });
    mk('ellipse', { cx: x, cy: y + 4, rx: 64, ry: 12, fill: 'rgba(191,174,146,.18)', stroke: WOOD, 'stroke-width': 2.6 }, g);
    const spin = P(g, `M${x - 44},${y + 4} L${x - 20},${y + 10}`, { c: SAND, w: 2.2 }); return { g, spin }; };
  const spinIt = (tl, spin, x, t0, t1) => tl.fromTo(spin, { scaleX: 1, svgOrigin: `${x} 0` }, { scaleX: -1, svgOrigin: `${x} 0`, duration: .5, repeat: Math.max(1, Math.round((t1 - t0) / .5)) - 1, yoyo: true, ease: 'sine.inOut', immediateRender: false }, t0);
  // 风浪：几道浪（x0–x1，水面 y），用 bob 让它一起一伏
  const seaG = (par, x0, x1, y, n = 3, c = SEA) => { const g = mk('g', { opacity: 0 }, par), ws = [], k = 7, W = (x1 - x0) / k;
    for (let i = 0; i < n; i++) { let d = `M${x0},${y + i * 18}`; for (let j = 0; j < k; j++) d += ` q${W / 4},${-16 + i * 4} ${W / 2},0 t${W / 2},0`; ws.push(P(g, d, { c, w: 2.8 - i * .5 })); }
    return { g, ws }; };
  const bob = (tl, ws, t0, t1, amp = 7) => ws.forEach((w, i) => { const n = Math.max(1, Math.round((t1 - t0) / 1.2));
    tl.fromTo(w, { x: 0, y: 0 }, { x: -14 - i * 6, y: amp * (i % 2 ? 1 : -1), duration: (t1 - t0) / n, yoyo: true, repeat: n - 1, ease: 'sine.inOut', immediateRender: false }, t0); });
  // 吊瓶（输液架：底边 x、地面 gy）
  const ivG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x},${gy} L${x},${gy - 196} M${x - 20},${gy} L${x + 20},${gy} M${x},${gy - 196} L${x + 26},${gy - 196}`, { c: STONE, w: 2.6 });
    mk('rect', { x: x + 16, y: gy - 192, width: 20, height: 34, rx: 5, fill: 'rgba(169,205,234,.22)', stroke: WATER, 'stroke-width': 2 }, g);
    P(g, `M${x + 26},${gy - 158} Q${x + 34},${gy - 110} ${x + 76},${gy - 104}`, { c: WATER, w: 1.6 }); return g; };
  // 一滴血 / 一块绷带（中心 (x, y)）
  const dropG = (par, x, y, c = BLOOD) => { const g = mk('g', { opacity: 0 }, par); mk('path', { d: `M${x},${y - 9} Q${x + 7},${y + 2} ${x},${y + 6} Q${x - 7},${y + 2} ${x},${y - 9} Z`, fill: c }, g); g._o = `${x} ${y}`; return g; };
  const bandG = (par, x, y, a = 0) => { const g = mk('g', { opacity: 0 }, par); mk('rect', { x: x - 14, y: y - 6, width: 28, height: 12, rx: 4, fill: 'rgba(246,231,196,.85)', stroke: '#f6e7c4', 'stroke-width': 1.4, transform: `rotate(${a} ${x} ${y})` }, g); g._o = `${x} ${y}`; return g; };
  // 光罩（神的保护，只画成光）：中心 x、地面 gy、半径 r
  const domeG = (par, x, gy, r) => { const g = mk('g', { opacity: 0 }, par);
    glow(g, x, gy - r * .45, r * .95, { a: .42, op: 1 });
    P(g, `M${x - r},${gy} A${r},${r * .92} 0 0 1 ${x + r},${gy}`, { c: GOLD, w: 2.6, dash: '6 8' }); return g; };
  // 一条弯弯曲曲的路（经过 pts），画出来用 drawOn
  const roadP = (par, pts, o = {}) => { let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) { const [x, y] = pts[i], [px, py] = pts[i - 1]; d += ` Q${(px + x) / 2},${(py + y) / 2 + (i % 2 ? -(o.bend ?? 34) : (o.bend ?? 34))} ${x},${y}`; }
    const e = pen(par, d, { c: o.c || SAND, w: o.w || 3 }); hide(e); return e; };
  // 石板（上面一道道粉笔印：old 是以前的，later 是以后的）
  const slateG = (par, x, y, w = 220, h = 130) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 6, fill: 'rgba(28,32,34,.92)', stroke: WOOD, 'stroke-width': 5 }, g);
    const old = [0, 1, 2, 3].map(i => P(g, `M${x - w / 2 + 22 + i * 24},${y - 34} l16,40`, { c: '#e9e3d6', w: 3 }));
    const later = [0, 1, 2].map(i => P(g, `M${x + 14 + i * 24},${y - 34} l16,40`, { c: BADL, w: 3 })); hide(...later);
    return { g, old, later }; };
  // 一圈光从上往下照（神只画成光）：光源 (x, y)、照到地面 gy、底宽 w
  // 光柱：上头亮、往下渐渐淡（渐变），落地的地方一小片暖光；顶边中心 (xt, yt)，底边 xb0..xb1、高 yb
  let BMN = 0;
  const beamQ = (par, xt, yt, xb0, xb1, yb, a = .1, tw = 18) => { const svg = par.ownerSVGElement || par, defs = svg.querySelector('defs'), id = 'bm' + (svg._uid || 0) + '_' + (++BMN), xc = (xb0 + xb1) / 2, hw = (xb1 - xb0) / 2;
    const g = mk('g', { opacity: 0 }, par), fill = grad(defs, id, 'linearGradient', { x1: xt, y1: yt, x2: xt, y2: yb }, [[0, '#fff1c8', Math.min(.6, a * 3.2)], [.5, '#ffe6ac', a * 1.1], [1, '#ffe2a0', a * .35]]);
    mk('path', { d: `M${xt - tw},${yt} L${xb0},${yb} L${xb1},${yb} L${xt + tw},${yt} Z`, fill }, g);
    mk('ellipse', { cx: xc, cy: yb, rx: hw * .9, ry: 9, fill: grad(defs, id + 'p', 'radialGradient', { cx: xc, cy: yb, r: hw * .9 }, [[0, '#ffe2a0', Math.min(.5, a * 3)], [1, '#ffe2a0', 0]]) }, g); return g; };
  const beamG = (par, x, y, gy, w = 180, a = .1) => beamQ(par, x, y, x - w / 2, x + w / 2, gy, a);
  // 绳子：一头拴在 (x0, y0)；tight 拉直到 (x1, y1)，slack 松开、垂下来到 (x2, y2)（两条，交叉淡化）
  const ropeG = (par, x0, y0, x1, y1, x2, y2) => { const tight = P(par, `M${x0},${y0} L${x1},${y1}`, { c: '#d9b87c', w: 3, op: 0 });
    const slack = P(par, `M${x0},${y0} Q${(x0 + x2) / 2},${Math.max(y0, y2) + 70} ${x2},${y2}`, { c: '#d9b87c', w: 3, op: 0 }); return { tight, slack }; };
  // 一道大浪（底边中心 x、地面 gy、高 h）：浪头朝左卷过来；g._o 在底边中心（好从下往上长出来）
  const waveG = (par, x, gy, h = 150) => { const g = mk('g', { opacity: 0 }, par), X = d => (x - d).toFixed(1);
    mk('path', { d: `M${X(-74)},${gy} C${X(-64)},${gy - h * .55} ${X(-30)},${gy - h} ${X(22)},${gy - h} C${X(56)},${gy - h} ${X(70)},${gy - h * .76} ${X(52)},${gy - h * .6} C${X(36)},${gy - h * .48} ${X(18)},${gy - h * .58} ${X(14)},${gy - h * .42} C${X(10)},${gy - h * .22} ${X(40)},${gy - h * .1} ${X(70)},${gy} Z`, fill: rgba(SEA, .22), stroke: SEA, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
    P(g, `M${X(-40)},${gy - h * .3} q-14,-10 -28,0 M${X(-20)},${gy - h * .62} q-12,-8 -24,0`, { c: '#cfe0f0', w: 1.8 }); g._o = `${x} ${gy}`; return g; };
  // 给 popIn 一个缩放中心（问号、叉这些字）
  const at_ = (e, x, y) => { e._o = `${x} ${y}`; return e; };
  // 一个带框的小画面（故事里的一格）：中心 (x, y)、宽高 w、h
  const panelG = (par, x, y, w, h) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 10, fill: 'rgba(12,12,16,.55)', stroke: 'rgba(217,201,168,.55)', 'stroke-width': 2 }, g); return g; };

  // ════════ 开头 ════════
  // ── 上一次（第十章）：一团光造出树和花（神是万物的创造者）；一团黑影（罪）不是光造的，可是光画一圈把它围住（逃不出神的管理）；
  //    右边：一个孩子玩球、听故事、想看戏（球、书、面具一样样冒出来）；最后他跪下祷告，上面一点光
  A.recap10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNo = OPT(AT, s, 'notsin', t0 + 1.6), tMa = OPT(AT, s, 'manage', tNo + 3), tPl = OPT(AT, s, 'play', tMa + 5), tSt = OPT(AT, s, 'story', tPl + 1.5), tSh = OPT(AT, s, 'show', tSt + 1.2), tPr = OPT(AT, s, 'pray', tSh + 1.4);
    ground(svg, 40, 460, GY, { a: .34 }); ground(svg, 540, 960, GY, { a: .34 });
    const div = P(svg, `M500,70 L500,${GY}`, { c: '#8f8270', w: 1.6, op: 0 });
    const lt = glow(svg, 250, 110, 70, { a: .85, rays: 12 });
    const plants = [[120, 46], [170, 34], [330, 40], [380, 52]].map(([x, h]) => sprout(svg, x, GY, h, { op: 0 }));
    const lCr = lab(svg, 250, 404, '神是万物的创造者', { s: 24, c: GOLD });
    const bl = blobG(svg, 250, 270, .7), lSin = lab(svg, 250, 277, '罪', { s: 22, c: '#d8d0c0' }), xNo = X(svg, 330, 236, 40);
    const lNo = lab(svg, 250, 404, '却不是罪的创造者', { s: 24, c: BADL }), ring = ringP(svg, 250, 270, 74, 46, { c: GOLD, w: 3 }), lMa = lab(svg, 250, 404, '连罪，也逃不出神的管理', { s: 24, c: GOLD });
    const kid = person(svg, { x: 730, y: GY, h: 150, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'smile', .01);
    const ball = ballG(svg, 13), bm = mover(ball, 640, GY - 13);
    const bk = openBookG(svg, 730, 150, .8), wv = wavesG(svg, 772, 150, 1, 3), mk2 = masksG(svg, 850, 150, 1);
    const lPl = lab(svg, 630, 404, '贪玩', { s: 24, c: SOFT }), lSt = lab(svg, 730, 404, '爱听故事', { s: 24, c: SOFT }), lSh = lab(svg, 850, 404, '爱看戏', { s: 24, c: SOFT });
    const lt2 = glow(svg, 730, 96, 56, { a: .7 }), lPr = lab(svg, 730, 60, '他没有骂人，他祷告', { s: 24, c: GOLD });
    on(tl, [div, lt], tE - .4, .8); kid.show(tl, tE - .2); kid.breathe(tl, tE, tPr + 6);
    plants.forEach((p, i) => on(tl, p, t0 + i * .15, .6)); SHOW(tl, lCr, t0 + .2); sparkle(tl, svg, 250, 110, t0 + .4, { r: 30 });
    on(tl, bl.g, tNo, .6); on(tl, lSin, tNo, .6); fadeOut(tl, lCr, tNo - .2, .3); SHOW(tl, lNo, tNo + .2); popIn(tl, xNo, tNo + .4, .4);
    fadeOut(tl, [lNo, xNo], tMa - .3, .3); drawOn(tl, ring, tMa, 1); SHOW(tl, lMa, tMa + .3);
    bl.m.to(tl, tMa + .6, .5, { x: 300 }, 'power2.out'); bl.m.to(tl, tMa + 1.1, .6, { x: 250 }, 'back.out(2)');   // 往外冲，被光弹回来
    on(tl, ball, tPl, .4); bm.to(tl, tPl, .4, { y: GY - 60 }, 'power2.out'); bm.to(tl, tPl + .4, .4, { y: GY - 13 }, 'power2.in'); bm.to(tl, tPl + .8, .4, { y: GY - 50 }, 'power2.out'); bm.to(tl, tPl + 1.2, .4, { y: GY - 13 }, 'power2.in');
    kid.hop(tl, tPl + .1, 12, 2); kid.face(tl, tPl, 'happy'); SHOW(tl, lPl, tPl + .1);
    popIn(tl, bk, tSt, .4); on(tl, wv.g, tSt + .2, .3); pulse(tl, wv.ws, tSt + .3, 3); kid.face(tl, tSt, 'wow'); SHOW(tl, lSt, tSt + .1);
    popIn(tl, mk2, tSh, .4); kid.to(tl, tSh, .4, { head: -10 }); SHOW(tl, lSh, tSh + .1);
    fadeOut(tl, [bk, wv.g, mk2, ball, lPl, lSt, lSh], tPr - .2, .5);
    kid.pose(tl, tPr, 'kneelPray', .7); kid.face(tl, tPr + .2, 'content'); on(tl, lt2, tPr + .4, .9); SHOW(tl, lPr, tPr + .5);
  };

  // ── 今天：三格小画——① 小孩胃痛发高烧躺在床上，母亲守着；他喊“我要受洗！”；② 病一下子好了，跳下床，洗礼的水盆被搬走了；
  //    ③ 日历翻过二十多年；④ 已经当了主教的奥古斯丁回头看，打一个问号
  A.story11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tFe = OPT(AT, s, 'fever', t0 + 3), tAs = OPT(AT, s, 'ask', tFe + 2.3), tWe = OPT(AT, s, 'well', tAs + 2.2), tSt = OPT(AT, s, 'stop', tWe + 2.2), tYe = OPT(AT, s, 'years', tSt + 2), tYr = OPT(AT, s, 'yrs', tYe + 1), tLa = OPT(AT, s, 'later', tYe + 2.8), tWh = OPT(AT, s, 'why', tLa + 5);
    // ① 病床（左边一格）
    const p1 = panelG(svg, 190, 205, 330, 290), BT = 270, B0 = 52;
    const bed = bedG(svg, B0, B0 + 250, BT, BT + 70);
    const kid = person(svg, { x: B0 + 120, y: BT - 6, h: 124, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'lie', .01); kid.face(tl, 0, 'sad', .01);
    const qu = quiltG(svg, B0 + 80, B0 + 244, BT + 2);
    const mom = person(svg, { x: 300, y: BT + 70, h: 170, op: 0, dress: true, veil: true, f: -1 }); mom.face(tl, 0, 'worry', .01);
    const lFe = lab(svg, 190, 100, '胃痛 · 发高烧', { s: 24, c: BADL }), bA = bubble(svg, 150, 104, 170, 50, 120, 200, { t: '我要受洗！', s: 22, c: WARM, tc: WARM });
    // ② 病好了（中间一格）
    const p2 = panelG(svg, 500, 205, 250, 290);
    const kid2 = person(svg, { x: 470, y: 330, h: 124, op: 0, kind: 'child', hair: true }); kid2.face(tl, 0, 'happy', .01);
    const bas = basinG(svg, 570, 330), bm = mover(bas, 0, 0), lSt = lab(svg, 500, 392, '洗礼停了下来', { s: 22, c: SOFT });
    // ③ 二十多年 → 主教（右边一格）
    const p3 = panelG(svg, 810, 205, 330, 290);
    const cal = calendarG(svg, 720, 210, 6), lYe = lab(svg, 720, 300, '二十多年', { s: 24, c: SOFT });
    const bp = person(svg, { x: 870, y: 330, h: 196, op: 0, mitre: true, f: -1 }); bp.face(tl, 0, 'neutral', .01);
    const lLa = lab(svg, 810, 392, '几十年以后 · 当了主教', { s: 22, c: GOLD }), q = QM(svg, 900, 100, 60);
    on(tl, p1, tE - .4, .6); on(tl, [bed, qu], tE - .3, .6); kid.show(tl, tE - .3); mom.show(tl, tE - .2); kid.breathe(tl, tE, tWh + 4); mom.breathe(tl, tE, tWh + 4);
    kid.face(tl, t0, 'cry'); kid.shakeBody(tl, t0 + .2, 1.4, .5, 6);
    steam(tl, svg, 130, BT - 60, tFe, 2); kid.sweat(tl, tFe + .2, 1.6); SHOW(tl, lFe, tFe + .1); mom.pose(tl, tFe + .2, { a1: 70, e1: 30, lean: 10 }, .5); mom.tears(tl, tFe + .6, 1.6);
    fadeOut(tl, lFe, tAs - .3, .3); POP(tl, bA, tAs); kid.talk(tl, tAs, 1.2); mom.nod(tl, tAs + .6, 2, 6);
    UNPOP(tl, bA, tWe - .2); on(tl, p2, tWe - .3, .6); kid2.show(tl, tWe); kid2.hop(tl, tWe + .4, 14, 2); kid2.pose(tl, tWe + .3, 'up', .5); on(tl, bas, tWe, .6); sparkle(tl, svg, 470, 170, tWe + .4, { r: 24 });
    mom.face(tl, tWe, 'smile'); kid.face(tl, tWe, 'smile');
    bm.to(tl, tSt, .9, { x: 50 }, 'power2.inOut'); tl.to(bas, { opacity: .3, duration: .9 }, tSt); kid2.pose(tl, tSt + .2, 'relax', .5); SHOW(tl, lSt, tSt + .4);
    on(tl, p3, tYe - .3, .6); on(tl, cal.g, tYe, .5); SHOW(tl, lYe, tYr);
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .35, ease: 'power2.in' }, tYe + .5 + i * .38));
    bp.show(tl, tLa); SHOW(tl, lLa, tLa + .3); bp.breathe(tl, tLa, tWh + 4); bp.to(tl, tLa + 1, .6, { head: 10 }); bp.face(tl, tLa + 1.2, 'sad');
    on(tl, q, tWh, .5); tl.fromTo(q, { scale: .6, svgOrigin: '900 80' }, { scale: 1, svgOrigin: '900 80', duration: .5, ease: 'back.out(2)', immediateRender: false }, tWh);
  };

  // ── 两个奥古斯丁：左边，病得快死、跪着求洗礼的小孩子；右边，几十年后的主教回头看（中间一支箭头“几十年”）；
  //    小时候他喊“我要受洗！”，当时的大人举手说“等一等”，水盆被挪开；后来主教问：等一等，真的比较好吗？
  A.two11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBi = OPT(AT, s, 'bishop', t0 + 5), tWa = OPT(AT, s, 'want', tBi + 5), tWt = OPT(AT, s, 'wait', tWa + 2.3), tAs = OPT(AT, s, 'ask', tWt + 2);
    ground(svg, 40, 960, GY, { a: .34 });
    const kid = person(svg, { x: 230, y: GY, h: 140, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'kneelPray', .01); kid.face(tl, 0, 'sad', .01);
    const bas = basinG(svg, 120, GY), bm = mover(bas, 0, 0);
    const l1 = lab(svg, 200, 404, '小时候：求着要受洗', { s: 24, c: WARM });
    const bp = person(svg, { x: 800, y: GY, h: 210, op: 0, mitre: true, f: -1 }); bp.face(tl, 0, 'neutral', .01);
    const st = staffG(bp.root, 190); bp.hold(st, 1, 0, 0);
    const l2 = lab(svg, 800, 404, '几十年后：当了主教', { s: 24, c: GOLD });
    const ar = arrowP(svg, 360, 200, 640, 200, { c: SOFT, w: 2.4 }), lAr = lab(svg, 500, 186, '几十年', { s: 24, c: SOFT });
    const bW = bubble(svg, 250, 120, 170, 52, 236, 230, { t: '我要受洗！', s: 22, c: WARM, tc: WARM });
    const ad = person(svg, { x: 370, y: GY, h: 196, op: 0, f: -1 }); ad.face(tl, 0, 'neutral', .01);
    const bT = bubble(svg, 430, 110, 150, 52, 380, 168, { t: '等一等', s: 22, c: COOL, tc: COOL });
    const th = bubble(svg, 690, 90, 120, 90, 770, 150, { kind: 'think' }), q = QM(th.inner, 690, 108, 56, GOLD); gsap.set(q, { opacity: 1 });
    kid.show(tl, tE - .3); on(tl, bas, tE - .3, .6); kid.breathe(tl, tE, tAs + 8); kid.face(tl, t0, 'cry'); SHOW(tl, l1, OPT(AT, s, 'beg', t0 + 1.8));
    drawOn(tl, ar, tBi - .2, .9); SHOW(tl, lAr, tBi + .3); bp.show(tl, tBi); SHOW(tl, l2, tBi + .3); bp.breathe(tl, tBi, tAs + 8); bp.to(tl, tBi + .8, .6, { head: 8 });
    POP(tl, bW, tWa); kid.pose(tl, tWa, 'kneelUp', .5); kid.talk(tl, tWa + .1, 1.2);
    UNPOP(tl, bW, tWt - .2); fadeOut(tl, [ar, lAr], tWt - .5, .4); ad.show(tl, tWt - .3); ad.pose(tl, tWt, { a1: 92, e1: -6 }, .5); POP(tl, bT, tWt + .2); ad.talk(tl, tWt + .2, .9);
    bm.to(tl, tWt + .9, .9, { x: -60 }); tl.to(bas, { opacity: .3, duration: .9 }, tWt + .9); kid.pose(tl, tWt + 1, 'kneel', .5); kid.face(tl, tWt + 1, 'sad');
    UNPOP(tl, bT, tAs - .2); POP(tl, th, tAs); bp.face(tl, tAs, 'worry'); bp.gesture(tl, tAs + .2, 1.6, .5);
  };

  // ════════ 第一句 ════════
  // ── 人是骄傲的：一个人抱着胳膊、下巴抬得高高的，爬上梯子想够着上面的光——梯子太短，够不着（✗）；
  //    神却是谦卑的：那团光自己降下来，照到这个人身上（神只画成光），他跪下
  A.stoop11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHu = OPT(AT, s, 'humble', t0 + 1.4), tCl = OPT(AT, s, 'climb', tHu + 1.9), tBe = OPT(AT, s, 'bend', tCl + 2.5);
    ground(svg, 40, 960, GY, { a: .34 });
    const lt = glow(svg, 640, 78, 62, { a: .9, rays: 14 }), lm = mover(lt, 0, 0);
    const lad = ladderG(svg, 360, GY - 200, GY, 64, 6);
    const man = person(svg, { x: 250, y: GY, h: 196, op: 0 }); man.pose(tl, 0, 'cross', .01, { head: -14 }); man.face(tl, 0, 'frown', .01);
    const l1 = lab(svg, 250, 410, '人是骄傲的', { s: 24, c: BADL }), l2 = lab(svg, 640, 168, '神却是谦卑的', { s: 24, c: GOLD });
    const xC = X(svg, 470, 150, 44), l3 = lab(svg, 470, 410, '不是人爬上去找神', { s: 24, c: SOFT });
    const beam = beamQ(svg, 490, 208, 240, 440, GY, .12), l4 = lab(svg, 640, 410, '是神弯下腰来找人', { s: 24, c: GOLD });
    on(tl, lt, tE - .4, .8); man.show(tl, tE - .3); man.breathe(tl, tE, tBe + 5); SHOW(tl, l1, t0 + .2);
    SHOW(tl, l2, tHu + .1); tl.to(lt, { opacity: .7, duration: .5, yoyo: true, repeat: 1 }, tHu);
    on(tl, lad, tCl - .4, .5); man.walk(tl, tCl - .3, 340, .8); man.pose(tl, tCl + .5, 'reachUp', .5); man.to(tl, tCl + .5, .8, { y: GY - 120 }, 'power2.out'); man.face(tl, tCl + .8, 'worry');
    popIn(tl, xC, tCl + 1.3, .4); SHOW(tl, l3, tCl + .2);
    man.to(tl, tBe - .6, .5, { y: GY }, 'power2.in'); man.pose(tl, tBe - .6, 'relax', .4); fadeOut(tl, [lad, xC, l2, l1], tBe - .6, .4); fadeOut(tl, l3, tBe - .3, .3);
    lm.to(tl, tBe, 1.6, { x: -150, y: 90 }, 'sine.inOut'); tl.to(beam, { opacity: 1, duration: 1 }, tBe + 1.1);
    man.pose(tl, tBe + 1.2, 'kneelUp', .7); man.face(tl, tBe + 1.3, 'wow'); SHOW(tl, l4, tBe + .2); sparkle(tl, svg, 360, 220, tBe + 1.8, { r: 26 });
  };

  // ── 早就听过：小孩坐在教堂门口，门里传出声音（一圈圈的弧线）；可是他转身走了——一条弯弯曲曲的长路；
  //    走到三十多岁，在路的那一头，他跪在光里（神只画成光）
  A.heard11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNo = OPT(AT, s, 'notyet', t0 + 2), tRo = OPT(AT, s, 'road', tNo + 4), tBa = OPT(AT, s, 'back', tRo + 2.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const ch = churchG(svg, 140, GY, 170, 130), wv = wavesG(svg, 196, GY - 50, 1, 3, LIGHT);
    const kid = person(svg, { x: 262, y: GY, h: 120, op: 0, kind: 'child', hair: true, f: -1 }); kid.pose(tl, 0, 'sitFloor', .01); kid.face(tl, 0, 'smile', .01);
    const l1 = lab(svg, 200, 410, '早就听过了', { s: 24, c: GOLD }), l2 = lab(svg, 200, 410, '听过了，不等于信了', { s: 24, c: SOFT });
    const road = roadP(svg, [[300, GY], [450, GY - 6], [600, GY], [760, GY - 6], [880, GY]], { bend: 26 });
    const yo = person(svg, { x: 300, y: GY, h: 190, op: 0, hair: true }); yo.face(tl, 0, 'blank', .01);
    const l3 = lab(svg, 590, 410, '很长很长的弯路', { s: 24, c: SOFT });
    const lt = glow(svg, 790, 150, 74, { a: .8, rays: 12 }), l4 = lab(svg, 790, 60, '三十多岁，才真正回到神面前', { s: 24, c: GOLD });
    on(tl, ch.g, tE - .4, .7); kid.show(tl, tE - .3); kid.breathe(tl, tE, tRo);
    on(tl, wv.g, t0 - .2, .3); pulse(tl, wv.ws, t0, 4); SHOW(tl, l1, t0 + .2);
    kid.pose(tl, tNo, 'stand', .5); kid.turn(tl, tNo + .4, 1); kid.face(tl, tNo + .5, 'blank'); fadeOut(tl, l1, tNo - .2, .3); SHOW(tl, l2, tNo + .2);
    kid.fade(tl, tRo - .4, 0, .5); yo.show(tl, tRo - .3); drawOn(tl, road, tRo - .2, 1.6); fadeOut(tl, l2, tRo - .3, .3); SHOW(tl, l3, tRo + .3);
    yo.walk(tl, tRo + .2, 780, Math.max(2, tBa - tRo + .6), { amp: .8 }); yo.breathe(tl, tRo, tBa + 6);
    on(tl, lt, tBa - .2, .9); yo.pose(tl, tBa + .9, 'kneelUp', .7); yo.face(tl, tBa + 1, 'content'); SHOW(tl, l4, tBa + .3); sparkle(tl, svg, 790, 230, tBa + 1.5, { r: 24 });
  };

  // ── 在教会里长大的人：小孩子在教堂里听讲（从小就听过）→ 长大了，拿着手机走开 → 中间一支长长的箭头“很多年” → 跪在光里（真的信）
  A.church11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGa = OPT(AT, s, 'gap', t0 + 4.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const ch = churchG(svg, 150, GY, 180, 136);
    const kid = person(svg, { x: 270, y: GY, h: 118, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'smile', .01);
    const l1 = lab(svg, 210, 404, '从小就听过', { s: 24, c: GOLD });
    const yo = person(svg, { x: 420, y: GY, h: 188, op: 0, hair: true }); yo.face(tl, 0, 'blank', .01);
    const ph = screenG(yo.root, 0, 0, 16, 26); yo.hold(ph, 1, 0, -6, 0, 1); yo.pose(tl, 0, { a1: 40, e1: 110 }, .01);
    const ar = arrowP(svg, 530, 200, 770, 200, { c: SOFT, w: 2.4 }), lGa = lab(svg, 650, 186, '可能隔着很多年', { s: 24, c: SOFT });
    const lt = glow(svg, 850, 140, 70, { a: .8, rays: 12 });
    const ad = person(svg, { x: 850, y: GY, h: 196, op: 0 }); ad.pose(tl, 0, 'kneelPray', .01); ad.face(tl, 0, 'content', .01);
    const l2 = lab(svg, 850, 404, '真的信', { s: 24, c: GOLD });
    on(tl, ch.g, tE - .4, .7); kid.show(tl, tE - .3); kid.breathe(tl, tE, tGa + 4); kid.nod(tl, t0, 2, 6); SHOW(tl, l1, t0 + .2);
    yo.show(tl, t0 + 1.4); on(tl, ph, t0 + 1.4, .4); yo.walk(tl, t0 + 1.8, 470, 1.2, { amp: .7 }); yo.breathe(tl, t0 + 1.4, tGa + 4);
    drawOn(tl, ar, tGa - .3, 1.1); SHOW(tl, lGa, tGa + .2);
    on(tl, lt, tGa + .9, .8); ad.show(tl, tGa + 1.2); SHOW(tl, l2, tGa + 1.5); sparkle(tl, svg, 850, 200, tGa + 2, { r: 22 });
  };

  // ════════ 第二句 ════════
  // ── 望教者的仪式：莫尼卡抱着刚生下来的孩子走到教堂门口，门口的长老在孩子额头上画十字、往嘴里放一点盐（右上角放大的一格）；
  //    这不是洗礼（旁边的水盆是空着的，没有用）
  A.salt11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCr = OPT(AT, s, 'cross', t0 + 3), tSa = OPT(AT, s, 'salt', tCr + 2.2), tNo = OPT(AT, s, 'notbap', tSa + 2.4), tCa = OPT(AT, s, 'cat', tNo + 1.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const ch = churchG(svg, 820, GY, 230, 160);
    const mom = person(svg, { x: 120, y: GY, h: 200, op: 0, dress: true, veil: true }); mom.pose(tl, 0, 'cradle', .01); mom.face(tl, 0, 'smile', .01);
    const bb = baby(mom.root, { r: 13 }); mom.hold(bb, 'e1', 0, -11, 0, 1); bb.face(tl, 0, 'sleep', .01);
    const pr = person(svg, { x: 740, y: GY, h: 206, op: 0, beard: true, f: -1 }); pr.face(tl, 0, 'smile', .01);
    // 放大的一格：孩子的脸
    const zm = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 300, cy: 120, r: 76, fill: 'rgba(12,12,16,.72)', stroke: 'rgba(217,201,168,.6)', 'stroke-width': 2 }, zm);
    mk('circle', { cx: 300, cy: 128, r: 44, fill: 'rgba(20,18,24,.92)', stroke: LIGHT, 'stroke-width': 3 }, zm);
    P(zm, 'M282,120 q6,5 12,0 M306,120 q6,5 12,0 M290,86 q6,-10 16,-5', { c: LIGHT, w: 2.6 });
    const mA = P(zm, 'M291,143 q9,8 18,0', { c: LIGHT, w: 2.6 }), mB = P(zm, 'M295,144 q5,-5 10,0 q-5,5 -10,0', { c: LIGHT, w: 2.4, op: 0 });
    const cm = crossMk(zm, 300, 101, 9), sg = saltG(zm, 362, 70, .8);
    const lCr = lab(svg, 300, 230, '额头上画十字', { s: 22, c: GOLD }), lSa = lab(svg, 300, 230, '嘴里放一点盐', { s: 22, c: LIGHT });
    const lNo = lab(svg, 500, 412, '这不是洗礼', { s: 24, c: COOL }), lCa = lab(svg, 500, 412, '这是接纳“望教者”的仪式', { s: 24, c: GOLD });
    on(tl, ch.g, tE - .4, .7); mom.show(tl, tE - .3); bb.show(tl, tE - .3); pr.show(tl, tE - .2); mom.breathe(tl, tE, tCa + 8); pr.breathe(tl, tE, tCa + 8);
    mom.walk(tl, t0, 600, 2.4, { amp: .7 });
    on(tl, zm, tCr - .3, .5); pr.pose(tl, tCr, { a1: 80, e1: 30 }, .4); pr.pose(tl, tCr + 1, 'relax', .4); popIn(tl, cm, tCr + .3, .5); SHOW(tl, lCr, tCr + .2);
    popIn(tl, sg, tSa - .2, .4); grains(tl, zm, 352, 84, 140, tSa + .2, 6); sw(tl, mA, mB, tSa + .6, .3); fadeOut(tl, lCr, tSa - .3, .3); SHOW(tl, lSa, tSa + .2);
    sw(tl, mB, mA, tSa + 2, .3); SHOW(tl, lNo, tNo + .1); fadeOut(tl, lNo, tCa - .2, .3); SHOW(tl, lCa, tCa + .1);
  };

  // ── 盐能调味、也能防腐：桌上一碗汤（撒一点盐，冒热气，尝一口很满意）；一条鱼抹上盐，挂起来放很久也不坏
  A.saltuse11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKe = OPT(AT, s, 'keep', t0 + 1.2);
    ground(svg, 40, 960, GY, { a: .34 });
    const tb = table(svg, 260, 740, GY - 110, GY); hide(tb);
    const bw = bowlG(svg, 380, GY - 128), fs = fishG(svg, 640, GY - 128, 1.1), sg = saltG(svg, 510, GY - 128, 1);
    const ck = person(svg, { x: 170, y: GY, h: 200, op: 0 }); ck.face(tl, 0, 'neutral', .01);
    const l1 = lab(svg, 380, 200, '调味', { s: 26, c: GOLD }), l2 = lab(svg, 640, 200, '防腐', { s: 26, c: COOL });
    const cal = calendarG(svg, 830, 250, 4);
    on(tl, tb, tE - .4, .6); popIn(tl, bw, tE - .3, .5); popIn(tl, fs, tE - .2, .5); popIn(tl, sg, tE - .1, .5); ck.show(tl, tE - .3); ck.breathe(tl, tE, tKe + 6);
    grains(tl, svg, 380, GY - 170, GY - 132, t0, 6); steam(tl, svg, 380, GY - 140, t0 + .4, 1.6); ck.pose(tl, t0 + .4, { a1: 70, e1: 60 }, .4); ck.face(tl, t0 + .7, 'happy'); SHOW(tl, l1, t0 + .1);
    grains(tl, svg, 640, GY - 170, GY - 130, tKe, 7); SHOW(tl, l2, tKe + .1); on(tl, cal.g, tKe + .3, .4);
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .3, ease: 'power2.in' }, tKe + .6 + i * .3)); sparkle(tl, svg, 640, GY - 128, tKe + 1.8, { r: 22 });
  };

  // ── 站在教会的门口：教堂的门开着，里面是暖光；一个孩子走到门口，脚尖碰着门槛（虚线）——还没有进去，可是已经在门口了
  A.door11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNi = OPT(AT, s, 'notin', t0 + 2), tDo = OPT(AT, s, 'door', tNi + 1.3);
    ground(svg, 40, 960, GY, { a: .34 });
    const ch = churchG(svg, 600, GY, 300, 210), th = P(svg, `M${600 - 40},${GY + 6} L${600 + 40},${GY + 6}`, { c: GOLD, w: 2.4, dash: '5 6', op: 0 });
    const kid = person(svg, { x: 200, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'smile', .01);
    const l1 = lab(svg, 600, 410, '教会的门口', { s: 24, c: SOFT }), l2 = lab(svg, 330, 260, '还没有进门', { s: 24, c: COOL }), l3 = lab(svg, 330, 260, '可是已经在门口了', { s: 24, c: GOLD });
    on(tl, ch.g, tE - .4, .7); kid.show(tl, tE - .3); kid.breathe(tl, tE, tDo + 5);
    kid.walk(tl, tE + .2, 520, Math.max(1.4, t0 - tE + 1)); SHOW(tl, l1, t0 + .2); on(tl, th, t0 + .4, .5);
    SHOW(tl, l2, tNi + .1); kid.face(tl, tNi, 'wow');
    fadeOut(tl, l2, tDo - .2, .3); SHOW(tl, l3, tDo + .1); kid.pose(tl, tDo + .2, 'reach', .6); kid.face(tl, tDo + .3, 'happy'); sparkle(tl, svg, 560, 260, tDo + .6, { r: 20 });
  };

  // ── 神的应许：上面一团光（神只画成光），光里垂下一卷书卷（应许）；光先照到父母身上（给我们），再照到怀里的婴儿（也给我们的儿女）；
  //    长老用水为婴儿施洗（几滴水从手里落下）
  A.promise11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tUs = OPT(AT, s, 'us', t0 + 2.3), tKi = OPT(AT, s, 'kids', tUs + 1.1);
    ground(svg, 40, 960, GY, { a: .34 });
    const lt = glow(svg, 330, 74, 58, { a: .85, rays: 12 }), lPr = lab(svg, 470, 82, '神的应许', { s: 26, c: GOLD });
    const dad = person(svg, { x: 300, y: GY, h: 210, op: 0 }); dad.face(tl, 0, 'smile', .01);
    const mom = person(svg, { x: 400, y: GY, h: 196, op: 0, dress: true, veil: true }); mom.pose(tl, 0, 'cradle', .01); mom.face(tl, 0, 'smile', .01);
    const bb = baby(mom.root, { r: 12 }); mom.hold(bb, 'e1', 0, -10, 0, 1); bb.face(tl, 0, 'content', .01);
    const pr = person(svg, { x: 560, y: GY, h: 206, op: 0, beard: true, f: -1 }); pr.face(tl, 0, 'smile', .01);
    const bas = basinG(svg, 660, GY);
    const bm1 = beamQ(svg, 330, 100, 230, 500, GY, .1);
    const l1 = lab(svg, 300, 412, '给我们', { s: 24, c: GOLD }), l2 = lab(svg, 520, 412, '也给我们的儿女', { s: 24, c: GOLD });
    on(tl, lt, tE - .4, .8); dad.show(tl, tE - .3); mom.show(tl, tE - .3); pr.show(tl, tE - .2); on(tl, bas, tE - .2, .6);
    [dad, mom, pr].forEach(p => p.breathe(tl, tE, tKi + 5));
    SHOW(tl, lPr, t0 + .1); sparkle(tl, svg, 330, 74, t0 + .3, { r: 30 });
    on(tl, bm1, tUs - .2, .8); dad.face(tl, tUs, 'content'); mom.face(tl, tUs, 'content'); SHOW(tl, l1, tUs + .1);
    pr.pose(tl, tKi, { a1: 96, e1: 20 }, .5); const [hx, hy] = pr.handAt(1), [bx, by] = mom.handAt(1);
    const drops = [0, 1, 2].map(i => mk('circle', { cx: hx - 4 + i * 4, cy: hy + 6, r: 3, fill: WATER, opacity: 0 }, svg));
    drops.forEach((d, i) => { tl.fromTo(d, { opacity: 0, attr: { cy: hy + 6 } }, { opacity: 1, attr: { cy: by - 8 }, duration: .5, ease: 'power1.in', immediateRender: false }, tKi + .5 + i * .2); tl.to(d, { opacity: 0, duration: .2 }, tKi + 1 + i * .2); });
    SHOW(tl, l2, tKi + .1); sparkle(tl, svg, bx, by - 30, tKi + 1, { r: 20 });
  };


  // ════════ 第三句 ════════
  // ── 胃痛发高烧：孩子躺在床上冒热气、出汗，母亲守在旁边；烛火暗下去（差一点死了）；他撑起身子，求母亲、也求教会（右边的教堂亮起来）给他施洗
  A.fever11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s), TOP = GY - 96;
    const t0 = AT(s.at), tNe = OPT(AT, s, 'near', t0 + 2.6), tDi = OPT(AT, s, 'did', tNe + 2.5), tAs = OPT(AT, s, 'ask', tDi + 1.3), tBa = OPT(AT, s, 'bap', tAs + 2.6);
    const win = winMoon(svg, 110, 120, 120, 96), bed = bedG(svg, 150, 430, TOP, GY);
    const kid = person(svg, { x: 282, y: TOP - 6, h: 140, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'lie', .01); kid.face(tl, 0, 'sad', .01);
    const qu = quiltG(svg, 240, 422, TOP + 2);
    const mom = person(svg, { x: 560, y: GY, h: 206, op: 0, dress: true, veil: true, f: -1 }); mom.face(tl, 0, 'worry', .01);
    const cdl = candle(tl, svg, 470, GY - 120, tE, tBa + 4), stand = P(svg, `M452,${GY} L452,${GY - 120} L488,${GY - 120} L488,${GY}`, { c: WOOD, w: 2.6, op: 0 });
    const ch = churchG(svg, 840, GY, 190, 130);
    const lNe = lab(svg, 290, 160, '差一点死了', { s: 24, c: BADL }), bA = bubble(svg, 300, 150, 200, 54, 250, 236, { t: '给我施洗吧！', s: 22, c: WARM, tc: WARM });
    const lAs = lab(svg, 700, 412, '求母亲，也求教会', { s: 24, c: WARM }), bas = basinG(svg, 660, GY);
    on(tl, [win, bed, stand], tE - .4, .7); kid.show(tl, tE - .3); on(tl, qu, tE - .3, .6); mom.show(tl, tE - .2); on(tl, cdl, tE - .2, .6);
    kid.breathe(tl, tE, tBa + 4); mom.breathe(tl, tE, tBa + 4);
    kid.face(tl, t0 + .1, 'cry'); kid.shakeBody(tl, t0 + .3, 1.6, .5, 6); steam(tl, svg, 230, TOP - 70, t0 + .3, 2); kid.sweat(tl, t0 + .5, 1.6); mom.pose(tl, t0 + .4, { a1: 70, e1: 30, lean: 10 }, .5);
    tl.to(cdl, { opacity: .3, duration: .8 }, tNe); kid.face(tl, tNe, 'sleep'); SHOW(tl, lNe, tNe + .2); mom.face(tl, tNe + .2, 'cry'); mom.tears(tl, tNe + .3, 2);
    fadeOut(tl, lNe, tDi - .3, .3); tl.to(cdl, { opacity: 1, duration: .6 }, tDi); kid.pose(tl, tDi, { lean: -30, a1: 70, e1: 20, a2: 40, e2: 30 }, .6); kid.face(tl, tDi + .2, 'sad');
    POP(tl, bA, tAs); kid.talk(tl, tAs, 1.4); on(tl, ch.g, tAs + .3, .7); SHOW(tl, lAs, tAs + .5); mom.nod(tl, tAs + .8, 2, 6);
    on(tl, bas, tBa, .6); UNPOP(tl, bA, tBa + 1.2); mom.face(tl, tBa, 'worry');
  };

  // ── 两个母亲：左边是莫尼卡（生了他的身体），右边是教会（门里的光）；孩子站在中间，两条线连过去
  A.twomothers11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMi = OPT(AT, s, 'mine', tE + 1), tAl = OPT(AT, s, 'all', tMi + 1.6), tBo = OPT(AT, s, 'body', t0 + 1.2), tCh = OPT(AT, s, 'church', tBo + 2.1);
    ground(svg, 40, 960, GY, { a: .34 });
    const mom = person(svg, { x: 250, y: GY, h: 206, op: 0, dress: true, veil: true }); mom.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 480, y: GY, h: 128, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'smile', .01);
    const ch = churchG(svg, 760, GY, 240, 160), dg = glow(svg, 760, GY - 39, 46, { a: .8 });
    const a1 = pen(svg, `M450,240 Q360,170 290,196`, { c: WARM, w: 2.4 }), a2 = pen(svg, `M510,240 Q610,160 700,206`, { c: GOLD, w: 2.4 }); hide(a1, a2);
    const lTw = lab(svg, 490, 72, '他有两个母亲', { s: 28, c: GOLD });
    const l1 = lab(svg, 250, 412, '生了他的身体', { s: 24, c: WARM }), l2 = lab(svg, 760, 412, '教会', { s: 26, c: GOLD });
    mom.show(tl, tE - .4); kid.show(tl, tE - .3); on(tl, ch.g, tE - .3, .7); mom.breathe(tl, tE, tCh + 5); kid.breathe(tl, tE, tCh + 5);
    mom.face(tl, tMi, 'happy'); mom.nod(tl, tMi + .1, 1, 6); hearts(tl, svg, 270, 150, tMi + .3, 1, { c: '#f0a8a8' });   // “向我的母亲”
    kid.turn(tl, tAl, 1); on(tl, dg, tAl + .2, .7); tl.to(dg, { opacity: .45, duration: .6, yoyo: true, repeat: 1 }, tAl + 1.1);   // “向我们全体的母亲、你的教会”：门里的光亮起来
    kid.turn(tl, tBo - .2, -1);
    SHOW(tl, lTw, t0 + .1); drawOn(tl, a1, t0 + .3, .7); drawOn(tl, a2, t0 + .5, .7);
    mom.pose(tl, tBo, { a1: 70, e1: 20, a2: 50, e2: 30 }, .5); mom.face(tl, tBo, 'happy'); hearts(tl, svg, 360, 214, tBo + .3, 2, { c: '#f0a8a8' }); SHOW(tl, l1, tBo + .1);
    kid.turn(tl, tCh, 1); kid.face(tl, tCh + .2, 'happy'); sparkle(tl, svg, 760, GY - 70, tCh + .3, { r: 26 }); SHOW(tl, l2, tCh + .1);
  };

  // ── 小孩子的信心：病床上的孩子心里想着洗礼的水盆；胸口一颗小小的金心亮起来（多大的热情和信心）；
  //    上面一团光照下来（神都看见了，神只画成光），又在床的四周画一圈光（你是我的守护者）
  A.faith11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 392, tE = tEnter(AT, s), TOP = GY - 96;
    const t0 = AT(s.at), tZe = OPT(AT, s, 'zeal', t0 + 2.5), tSa = OPT(AT, s, 'saw', tZe + 2.9), tKe = OPT(AT, s, 'keeper', tSa + 2.7);
    const bed = bedG(svg, 330, 610, TOP, GY), kid = person(svg, { x: 462, y: TOP - 6, h: 140, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'lie', .01); kid.face(tl, 0, 'sad', .01);
    const qu = quiltG(svg, 420, 602, TOP + 2);
    const th = bubble(svg, 200, 170, 200, 130, 360, 270, { kind: 'think' }), bs = basinG(th.inner, 200, 220); gsap.set(bs, { opacity: 1 });
    const [cx, cy] = kid.chestAt(), hg = heartGold(svg, cx + 6, cy - 34, 13); hg._o = `${cx + 6} ${cy - 34}`;
    const lZe = lab(svg, 835, 300, '多大的热情和多大的信心', { s: 24, c: GOLD });
    const lt = glow(svg, 470, 74, 60, { a: .85, rays: 12 }), beam = beamQ(svg, 470, 104, 340, 600, TOP, .1);
    const lSa = lab(svg, 800, 120, '神都看见了', { s: 26, c: GOLD });
    const ring = ringP(svg, 470, TOP + 6, 196, 74, { c: GOLD, w: 2.6 }), lKe = lab(svg, 800, 170, '“你是我的守护者”', { s: 24, c: WARM });
    on(tl, [bed, qu], tE - .4, .6); kid.show(tl, tE - .3); kid.breathe(tl, tE, tKe + 8);
    POP(tl, th, t0); kid.face(tl, t0 + .2, 'worry');
    popIn(tl, hg, tZe, .6); tl.to(hg, { scale: 1.25, svgOrigin: hg._o, duration: .5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tZe + .7); SHOW(tl, lZe, tZe + .2);
    UNPOP(tl, th, tSa - .4); on(tl, lt, tSa - .2, .8); on(tl, beam, tSa + .2, .9); SHOW(tl, lSa, tSa + .2); kid.face(tl, tSa + .5, 'content');
    drawOn(tl, ring, tKe, 1.2); SHOW(tl, lKe, tKe + .2); sparkle(tl, svg, 470, TOP - 60, tKe + 1, { r: 24 });
  };

  // ════════ 第四句 ════════
  // ── 母亲急坏了：在床边走来走去、流泪，又跪下祷告；然后两格小画——① 她生过我一次（抱着刚生下来的婴儿：身体）；
  //    ② 她想再“生”我一次（孩子跪在光里：永远的生命，神只画成光）
  A.twobirth11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s), TOP = GY - 96;
    const t0 = AT(s.at), tBo = OPT(AT, s, 'body', t0 + 1.8), tAg = OPT(AT, s, 'again', tBo + 1.1), tLi = OPT(AT, s, 'life', tAg + 2.6);
    const g1 = mk('g', {}, svg);
    const bed = bedG(g1, 300, 580, TOP, GY), kid = person(g1, { x: 432, y: TOP - 6, h: 140, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'lie', .01); kid.face(tl, 0, 'sleep', .01);
    const qu = quiltG(g1, 390, 572, TOP + 2);
    const mom = person(g1, { x: 700, y: GY, h: 206, op: 0, dress: true, veil: true, f: -1 }); mom.face(tl, 0, 'worry', .01);
    on(tl, [bed, qu], tE - .4, .6); kid.show(tl, tE - .4); mom.show(tl, tE - .3); kid.breathe(tl, tE, t0); mom.breathe(tl, tE, t0);
    mom.pose(tl, tE + .2, 'pray', .5); mom.shakeBody(tl, tE + .4, 1.4, .4, 4); mom.walk(tl, tE + 2, 800, 1.1); mom.walk(tl, tE + 3.2, 660, 1.2); mom.tears(tl, tE + .8, 2.4);
    mom.pose(tl, tE + 4.6, 'kneelPray', .7); mom.face(tl, tE + 4.8, 'sad');
    fadeOut(tl, g1, t0 - .7, .6);
    const p1 = panelG(svg, 270, 200, 380, 300), p2 = panelG(svg, 730, 200, 380, 300);
    const m1 = person(svg, { x: 270, y: 330, h: 190, op: 0, dress: true, veil: true }); m1.pose(tl, 0, 'cradle', .01); m1.face(tl, 0, 'content', .01);
    const b1 = baby(m1.root, { r: 13 }); m1.hold(b1, 'e1', 0, -11, 0, 1); b1.face(tl, 0, 'sleep', .01);
    const l1 = lab(svg, 270, 92, '她生过我一次', { s: 24, c: WARM }), l2 = lab(svg, 270, 392, '生的是身体', { s: 24, c: SOFT });
    const lt = glow(svg, 730, 174, 50, { a: .8, rays: 12 });
    const k2 = person(svg, { x: 730, y: 330, h: 130, op: 0, kind: 'child', hair: true }); k2.pose(tl, 0, 'kneelUp', .01); k2.face(tl, 0, 'content', .01);
    const l3 = lab(svg, 730, 92, '她想再“生”我一次', { s: 24, c: GOLD }), l4 = lab(svg, 730, 392, '生的是永远的生命', { s: 24, c: GOLD });
    on(tl, p1, t0 - .3, .5); m1.show(tl, t0 - .1); SHOW(tl, l1, t0 + .1); m1.breathe(tl, t0, tLi + 5);
    SHOW(tl, l2, tBo + .1); hearts(tl, svg, 300, 200, tBo + .2, 2, { c: '#f0a8a8' });
    on(tl, p2, tAg - .3, .5); k2.show(tl, tAg - .1); on(tl, lt, tAg + .2, .9); SHOW(tl, l3, tAg + .1); k2.breathe(tl, tAg, tLi + 5);
    SHOW(tl, l4, tLi + .1); sparkle(tl, svg, 730, 190, tLi + .3, { r: 30 });
  };

  // ── 天下的母亲：左边，今天医院里，妈妈坐在吊着瓶子的病床边发愁；右边，莫尼卡跪在孩子床边——
  //    床上方一道心跳的线（身体），孩子胸口上方一点光（灵魂），她抬头祷告
  A.hospital11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s), TOP = GY - 96;
    const t0 = AT(s.at), tMo = OPT(AT, s, 'mon', t0 + 3.6), tBo = OPT(AT, s, 'body', tMo + 1.3), tSo = OPT(AT, s, 'soul', tBo + 1.7);
    const dv = P(svg, `M500,70 L500,${GY}`, { c: '#8f8270', w: 1.6, op: 0 });
    const iv = ivG(svg, 64, GY), bed1 = bedG(svg, 90, 350, TOP, GY);
    const k1 = person(svg, { x: 220, y: TOP - 6, h: 130, op: 0, kind: 'child', hair: true }); k1.pose(tl, 0, 'lie', .01); k1.face(tl, 0, 'sleep', .01);
    const q1 = quiltG(svg, 175, 342, TOP + 2);
    const m1 = person(svg, { x: 430, y: GY, h: 196, op: 0, dress: true, hair: true, f: -1 }); m1.pose(tl, 0, 'sit', .01, { a1: 40, e1: 100, head: 14 }); m1.face(tl, 0, 'worry', .01);
    const c1 = chair(svg, m1, 430, GY, -1); hide(c1);
    const l0 = lab(svg, 250, 70, '孩子生病，妈妈都会急', { s: 24, c: SOFT });
    const bed2 = bedG(svg, 560, 820, TOP, GY), k2 = person(svg, { x: 692, y: TOP - 6, h: 130, op: 0, kind: 'child', hair: true }); k2.pose(tl, 0, 'lie', .01); k2.face(tl, 0, 'sleep', .01);
    const q2 = quiltG(svg, 645, 812, TOP + 2);
    const mo = person(svg, { x: 905, y: GY, h: 200, op: 0, dress: true, veil: true, f: -1 }); mo.pose(tl, 0, 'kneelPray', .01); mo.face(tl, 0, 'worry', .01);
    const lMo = lab(svg, 872, 412, '莫尼卡', { s: 22, c: WARM });
    const ecg = pen(svg, `M590,180 L640,180 L652,160 L664,204 L676,170 L686,180 L760,180`, { c: GREEN, w: 2.4 }); hide(ecg);
    const lBo = lab(svg, 690, 110, '不只是孩子的身体', { s: 24, c: SOFT });
    const [sx, sy] = k2.chestAt(), so = glow(svg, sx, sy - 60, 34, { a: .9 }), lSo = lab(svg, 690, 110, '更是孩子的灵魂', { s: 24, c: GOLD });
    on(tl, [dv, iv, bed1, q1, c1], tE - .4, .6); k1.show(tl, tE - .4); m1.show(tl, tE - .3); k1.breathe(tl, tE, tSo + 5); m1.breathe(tl, tE, tSo + 5);
    SHOW(tl, l0, t0 + .3); m1.shakeBody(tl, t0 + .6, 1.2, .3, 3);
    on(tl, [bed2, q2], tMo - .4, .6); k2.show(tl, tMo - .4); mo.show(tl, tMo - .3); SHOW(tl, lMo, tMo + .1); k2.breathe(tl, tMo, tSo + 5); mo.breathe(tl, tMo, tSo + 5);
    drawOn(tl, ecg, tBo, 1); SHOW(tl, lBo, tBo + .1);
    fadeOut(tl, [lBo, ecg], tSo - .3, .3); on(tl, so, tSo, .8); SHOW(tl, lSo, tSo + .1); mo.pose(tl, tSo + .3, 'kneelUp', .7); mo.face(tl, tSo + .4, 'content');
  };

  // ════════ 第五句 ════════
  // ── 病一下子好了：孩子跳下床，洗礼的水盆被搬到一边（问号）；两个大人商量：“这孩子还要活下去”“免不了还要犯罪”
  //    “受洗以后再犯罪，罪更重”“不如等一等”；日历翻过去，孩子长大，再走到水盆前受洗——“一次洗干净”
  A.delay11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s), TOP = GY - 96;
    const t0 = AT(s.at), tSt = OPT(AT, s, 'stop', t0 + 1.9), tWh = OPT(AT, s, 'why', tSt + 1.6), tLv = OPT(AT, s, 'live', tWh + 4.3), tSi = OPT(AT, s, 'sin', tLv + 2), tWo = OPT(AT, s, 'worse', tSi + 2.5), tWa = OPT(AT, s, 'wait', tWo + 3), tGr = OPT(AT, s, 'grow', tWa + 1.4), tOn = OPT(AT, s, 'once', tGr + 4.8);
    ground(svg, 40, 960, GY, { a: .34 });
    const bed = bedG(svg, 60, 320, TOP, GY), qu = quiltG(svg, 145, 312, TOP + 2);
    const kid = person(svg, { x: 380, y: GY, h: 132, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'happy', .01);
    const bas = basinG(svg, 470, GY), bm = mover(bas, 0, 0), lSt = lab(svg, 470, 412, '洗礼也停了', { s: 22, c: SOFT }), q = QM(svg, 520, 210, 56);
    const man = person(svg, { x: 680, y: GY, h: 208, op: 0, beard: true }); man.face(tl, 0, 'neutral', .01);
    const wom = person(svg, { x: 840, y: GY, h: 196, op: 0, dress: true, veil: true, f: -1 }); wom.face(tl, 0, 'neutral', .01);
    const B = (t, c = LIGHT) => bubble(svg, 640, 96, 320, 56, 668, 164, { t, s: 22, c, tc: c });
    const b1 = B('这孩子还要活下去'), b2 = B('就免不了还要犯罪', BADL), b3 = B('受洗以后再犯罪，罪更重', BADL);
    const b4 = bubble(svg, 840, 116, 200, 56, 832, 178, { t: '不如等一等', s: 22, c: COOL, tc: COOL });
    const yo = person(svg, { x: 400, y: GY, h: 196, op: 0, hair: true }); yo.face(tl, 0, 'neutral', .01);
    const cal = calendarG(svg, 190, 210, 6), lGr = lab(svg, 190, 300, '等他长大', { s: 24, c: SOFT }), lOn = lab(svg, 640, 412, '再受洗，一次洗干净', { s: 24, c: COOL });
    on(tl, [bed, qu], tE - .4, .6); on(tl, bas, tE - .3, .6); kid.show(tl, tE - .3); kid.breathe(tl, tE, tGr);
    kid.hop(tl, t0 + .3, 16, 2); kid.pose(tl, t0 + .3, 'up', .5); sparkle(tl, svg, 380, GY - 160, t0 + .5, { r: 22 }); kid.pose(tl, t0 + 1.5, 'relax', .5);
    bm.to(tl, tSt, .9, { x: 90 }); tl.to(bas, { opacity: .3, duration: .9 }, tSt); SHOW(tl, lSt, tSt + .3);
    popIn(tl, q, tWh, .5); fadeOut(tl, q, tLv - .8, .4);
    man.show(tl, tLv - .7); wom.show(tl, tLv - .6); man.breathe(tl, tLv - .7, tGr + 1.2); wom.breathe(tl, tLv - .6, tGr + 1.2);
    POP(tl, b1, tLv); man.talk(tl, tLv, 1.4); man.gesture(tl, tLv + .2, 1.2, .5);
    UNPOP(tl, b1, tSi - .3); POP(tl, b2, tSi); man.talk(tl, tSi, 1.2); man.face(tl, tSi + 1.3, 'worry');
    UNPOP(tl, b2, tWo - .3); POP(tl, b3, tWo); man.talk(tl, tWo, 1.6); wom.nod(tl, tWo + .8, 2, 6);
    UNPOP(tl, b3, tWa - .3); POP(tl, b4, tWa); wom.talk(tl, tWa, 1); wom.pose(tl, tWa, { a1: 92, e1: -6 }, .5);
    UNPOP(tl, b4, tGr + 1.1); fadeOut(tl, [bed, qu, lSt], tGr - .3, .5); man.fade(tl, tGr + 1.2, 0, .6); wom.fade(tl, tGr + 1.2, 0, .6);
    kid.fade(tl, tGr, 0, .6); yo.show(tl, tGr + .2); yo.breathe(tl, tGr, tOn + 4); on(tl, cal.g, tGr, .5); SHOW(tl, lGr, tGr + .2);
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .35, ease: 'power2.in' }, tGr + .6 + i * .5));
    yo.walk(tl, tOn - 1.2, 500, 1.1); tl.to(bas, { opacity: 1, duration: .5 }, tOn - .6); yo.pose(tl, tOn, 'kneel', .6); SHOW(tl, lOn, tOn + .1); sparkle(tl, svg, 560, GY - 90, tOn + .5, { r: 22 });
  };

  // ── 君士坦丁大帝：戴着王冠，日历一页页翻过去；快要死的时候躺在床上，主教用水为他施洗
  A.constantine11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s), TOP = GY - 96;
    const t0 = AT(s.at), tDy = OPT(AT, s, 'dying', t0 + 1.9);
    ground(svg, 40, 960, GY, { a: .34 });
    const em = person(svg, { x: 200, y: GY, h: 224, op: 0, beard: true }); em.pose(tl, 0, { a1: 18, e1: 30, a2: -14, e2: 30, head: -8 }, .01); em.face(tl, 0, 'neutral', .01); crown(em.headG, 0, -em.HR * .78, .64, { op: 1 });
    const cal = calendarG(svg, 380, 200, 6), lEm = lab(svg, 220, 412, '君士坦丁大帝', { s: 24, c: GOLD });
    const bed = bedG(svg, 520, 800, TOP, GY), em2 = person(svg, { x: 652, y: TOP - 6, h: 186, op: 0, beard: true }); em2.pose(tl, 0, 'lie', .01); em2.face(tl, 0, 'tired', .01); crown(em2.headG, 0, -em2.HR * .78, .58, { op: 1 });
    const qu = quiltG(svg, 615, 792, TOP + 2);
    const bp = person(svg, { x: 880, y: GY, h: 206, op: 0, mitre: true, f: -1 }); bp.face(tl, 0, 'neutral', .01);
    const lDy = lab(svg, 680, 412, '快要死的时候，才受洗', { s: 24, c: SOFT });
    em.show(tl, tE - .3); em.breathe(tl, tE, tDy + 4); on(tl, cal.g, tE - .1, .5);
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .3, ease: 'power2.in' }, tE + .4 + i * .42));
    SHOW(tl, lEm, t0 + .1);
    on(tl, [bed, qu], tDy - .4, .6); em2.show(tl, tDy - .3); em.fade(tl, tDy - .3, .35, .6); bp.show(tl, tDy - .1); SHOW(tl, lDy, tDy + .2); bp.breathe(tl, tDy, tDy + 6);
    bp.pose(tl, tDy + .6, { a1: 100, e1: 24 }, .5); const [hx, hy] = bp.handAt(1);
    [0, 1, 2].forEach(i => { const d = mk('circle', { cx: hx - 4 + i * 4, cy: hy + 6, r: 3, fill: WATER, opacity: 0 }, svg);
      tl.fromTo(d, { opacity: 0, attr: { cy: hy + 6 } }, { opacity: 1, attr: { cy: TOP - 30 }, duration: .5, ease: 'power1.in', immediateRender: false }, tDy + 1.1 + i * .2); tl.to(d, { opacity: 0, duration: .2 }, tDy + 1.6 + i * .2); });
  };

  // ── 一个误会：石板上一道道粉笔印（以前的罪），洗礼一擦就干净了；可是后来又添了几道（以后的罪）——“那怎么办？”
  A.slate11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAf = OPT(AT, s, 'after', t0 + 2.7);
    ground(svg, 40, 960, GY, { a: .34 });
    const sl = slateG(svg, 520, 200, 280, 150), stand = P(svg, `M430,275 L410,${GY} M610,275 L630,${GY}`, { c: WOOD, w: 3, op: 0 });
    const man = person(svg, { x: 260, y: GY, h: 206, op: 0 }); man.face(tl, 0, 'neutral', .01);
    const wave = mk('path', { d: 'M380,140 Q420,120 460,140 T540,140 L540,260 L380,260 Z', fill: 'rgba(169,205,234,.35)', opacity: 0 }, svg), wm = mover(wave, 0, 0);
    const l1 = lab(svg, 520, 412, '好像只能洗掉以前的罪', { s: 24, c: COOL }), l2 = lab(svg, 520, 412, '以后的罪，就没办法了？', { s: 24, c: BADL }), q = QM(svg, 760, 150, 60);
    on(tl, [sl.g, stand], tE - .4, .6); man.show(tl, tE - .3); man.breathe(tl, tE, tAf + 4); man.pose(tl, tE + .3, 'point', .5);
    on(tl, wave, t0, .3); wm.to(tl, t0, 1.2, { x: 120 }, 'power1.inOut'); tl.to(wave, { opacity: 0, duration: .4 }, t0 + 1.2); fadeOut(tl, sl.old, t0 + .3, .9); SHOW(tl, l1, t0 + .2); man.face(tl, t0 + 1, 'smile');
    fadeOut(tl, l1, tAf - .3, .3); sl.later.forEach((m, i) => on(tl, m, tAf + i * .25, .3)); SHOW(tl, l2, tAf + .1); man.face(tl, tAf + .4, 'worry'); man.pose(tl, tAf + .2, 'shrug', .5); popIn(tl, q, tAf + .6, .4);
  };

  // ── 受洗以后又跌倒：一个人走着走着被石头绊倒（身上沾了一块黑）；上面一团光（不是就没有希望了）；
  //    他跪下认罪，光照下来，黑块洗掉了，他站起来接着走
  A.fallrise11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'hope', t0 + 2.8), tCo = OPT(AT, s, 'confess', tHo + 3.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const stone = mk('path', { d: `M470,${GY} Q476,${GY - 18} 494,${GY - 18} Q510,${GY - 16} 512,${GY} Z`, fill: 'rgba(154,163,166,.4)', stroke: STONE, 'stroke-width': 2 }, svg); hide(stone);
    const man = person(svg, { x: 180, y: GY, h: 206, op: 0 }); man.face(tl, 0, 'smile', .01);
    const lFa = lab(svg, 500, 412, '受洗以后，又跌倒了', { s: 24, c: SOFT });
    const lt = glow(svg, 560, 80, 58, { a: .85, rays: 12 }), lHo = lab(svg, 760, 120, '不是就没有希望了', { s: 26, c: GOLD });
    const beam = beamQ(svg, 560, 110, 450, 640, GY, .1);
    const lCo = lab(svg, 760, 170, '认罪 → 赦免、洗净', { s: 24, c: WARM });
    on(tl, stone, tE - .4, .5); man.show(tl, tE - .3); man.breathe(tl, tE, tCo + 8);
    man.walk(tl, tE, 460, 1.6); man.pose(tl, tE + 1.6, { lean: 34, a1: 70, e1: 10, a2: 60, e2: 10 }, .25); man.pose(tl, tE + 1.85, 'kneel1', .35); man.face(tl, tE + 1.8, 'sad');
    const [cx, cy] = man.chestAt(), sm = blobG(svg, cx + 6, cy, .3); on(tl, sm.g, tE + 2, .4); SHOW(tl, lFa, tE + 2.1);
    on(tl, lt, tHo - .2, .9); SHOW(tl, lHo, tHo + .1); man.to(tl, tHo + .4, .6, { head: -14 }); man.face(tl, tHo + .5, 'look');
    man.pose(tl, tCo, 'kneelPray', .6); man.face(tl, tCo + .2, 'sad'); on(tl, beam, tCo + .3, .9); SHOW(tl, lCo, tCo + .3);
    fadeOut(tl, sm.g, tCo + 1.4, 1); sparkle(tl, svg, cx + 6, cy, tCo + 2, { r: 22 }); man.face(tl, tCo + 2.4, 'content');
    man.pose(tl, tCo + 4, 'stand', .7); man.face(tl, tCo + 4.4, 'smile'); man.walk(tl, tCo + 5.2, 720, 2.2);
  };

  // ════════ 第六句 ════════
  // ── 全家都信了，只有父亲没有信：一家人（母亲、孩子、祖母、仆人）头顶上各有一点光，父亲抱着胳膊站在一边、转过身去；
  //    母亲把手放在孩子肩上，跪下一起祷告；右上方一团大光（天上的父亲，神只画成光），母亲牵着孩子走过去
  A.family11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDa = OPT(AT, s, 'dad', t0 + 1.3), tMo = OPT(AT, s, 'mom', tDa + 3.5), tWa = OPT(AT, s, 'want', tMo + 3), tLe = OPT(AT, s, 'lead', tWa + 9);
    ground(svg, 40, 960, GY, { a: .34 });
    const hs = house(svg, 330, GY, 520, 230, { op: 0, rh: 70 });
    const gm = person(svg, { x: 140, y: GY, h: 190, op: 0, dress: true, veil: '#cfc6b6', c: '#cfc6b6' }); gm.face(tl, 0, 'smile', .01);
    const sv = person(svg, { x: 220, y: GY, h: 200, op: 0, c: '#cfc6b6' }); sv.face(tl, 0, 'smile', .01);
    const mom = person(svg, { x: 320, y: GY, h: 204, op: 0, dress: true, veil: true }); mom.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 400, y: GY, h: 126, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'smile', .01);
    const dad = person(svg, { x: 540, y: GY, h: 214, op: 0, beard: true, f: -1 }); dad.face(tl, 0, 'neutral', .01);
    const lights = [[140, 150], [220, 140], [320, 136], [400, 214]].map(([x, y]) => glow(svg, x, y, 18, { a: .9 }));
    const l1 = lab(svg, 300, 60, '全家都信了', { s: 26, c: GOLD }), l2 = lab(svg, 560, 412, '只有父亲没有信', { s: 24, c: SOFT });
    const l3 = lab(svg, 330, 412, '母亲在孩子身边，影响更大', { s: 24, c: WARM });
    const big = glow(svg, 840, 120, 84, { a: .85, rays: 14 }), l4 = lab(svg, 852, 250, '天上的父亲', { s: 26, c: GOLD });
    on(tl, hs.g, tE - .4, .7); [gm, sv, mom, kid, dad].forEach((p, i) => { p.show(tl, tE - .3 + i * .08); p.breathe(tl, tE, tLe + 6); });
    lights.forEach((g, i) => on(tl, g, t0 + i * .15, .6)); SHOW(tl, l1, t0 + .1);
    dad.pose(tl, tDa, 'cross', .5); dad.turn(tl, tDa + .4, 1); dad.face(tl, tDa + .5, 'frown'); SHOW(tl, l2, tDa + .2);
    fadeOut(tl, l1, tMo - .3, .3); fadeOut(tl, l2, tMo - .3, .3); mom.walk(tl, tMo, 370, .7); mom.pose(tl, tMo + .7, { a1: 46, e1: 30 }, .5); SHOW(tl, l3, tMo + .2); kid.face(tl, tMo + .8, 'happy');
    mom.pose(tl, tWa, 'kneelPray', .7); kid.pose(tl, tWa + .2, 'pray', .6); kid.face(tl, tWa + .3, 'content'); on(tl, big, tWa + .6, 1.2); SHOW(tl, l4, OPT(AT, s, 'heaven', tLe + 1.6));
    fadeOut(tl, [l3, ...lights.slice(0, 2)], tLe - .4, .5); mom.pose(tl, tLe - .4, 'stand', .5); kid.pose(tl, tLe - .3, 'relax', .5);
    mom.walk(tl, tLe + .2, 670, 2.4, { amp: .8 }); kid.walk(tl, tLe + .2, 740, 2.4, { amp: .8 }); fadeOut(tl, lights.slice(2), tLe + .2, .4);
    sparkle(tl, svg, 742, 214, tLe + 2.8, { r: 26 });
  };

  // ── 莫尼卡服侍不信的丈夫：丈夫坐在桌边，抱着胳膊、皱着眉；莫尼卡没有看不起他，端来一碗热汤，轻轻放下；上面一点光（也是服侍神）
  A.serve11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSe = OPT(AT, s, 'serve', t0 + 3.9), tGo = OPT(AT, s, 'god', tSe + 5.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const tb = table(svg, 420, 620, GY - 100, GY); hide(tb);
    const dad = person(svg, { x: 690, y: GY, h: 210, op: 0, beard: true, f: -1 }); dad.pose(tl, 0, 'sit', .01, { a1: 14, e1: 96, a2: 20, e2: 86 }); dad.face(tl, 0, 'frown', .01);
    const ch = chair(svg, dad, 690, GY, -1); hide(ch);
    const mo = person(svg, { x: 250, y: GY, h: 204, op: 0, dress: true, veil: true }); mo.face(tl, 0, 'smile', .01);
    const bw = bowlH(mo.root); mo.hold(bw, 1, 4, -4, 0, 1); gsap.set(bw, { opacity: 0 });
    const bw2 = bowlG(svg, 560, GY - 116, .8);
    const l1 = lab(svg, 300, 412, '没有看不起丈夫', { s: 24, c: WARM }), l2 = lab(svg, 520, 120, '更好地服侍丈夫', { s: 24, c: GOLD });
    const lt = glow(svg, 360, 76, 54, { a: .8, rays: 10 }), l3 = lab(svg, 520, 120, '也是服侍神', { s: 26, c: GOLD });
    on(tl, [tb, ch], tE - .4, .6); dad.show(tl, tE - .3); mo.show(tl, tE - .2); dad.breathe(tl, tE, tGo + 5); mo.breathe(tl, tE, tGo + 5);
    mo.face(tl, t0 + .2, 'content'); mo.nod(tl, t0 + .5, 1, 6); SHOW(tl, l1, OPT(AT, s, 'look', t0 + 1.8));
    on(tl, bw, tSe - .5, .4); mo.pose(tl, tSe - .5, 'carry', .5); mo.walk(tl, tSe, 470, 1.4); mo.pose(tl, tSe + 1.5, 'give', .5);
    tl.to(bw, { opacity: 0, duration: .3 }, tSe + 2); popIn(tl, bw2, tSe + 2, .4); steam(tl, svg, 560, GY - 124, tSe + 2.3, 2); mo.pose(tl, tSe + 2.4, 'relax', .5); SHOW(tl, l2, tSe + .2);
    dad.to(tl, tSe + 2.6, .5, { head: 10 }); dad.face(tl, tSe + 3, 'neutral');
    fadeOut(tl, l2, tGo - .3, .3); on(tl, lt, tGo - .1, .9); SHOW(tl, l3, tGo + .1); mo.face(tl, tGo + .3, 'happy');
  };

  // ── 奥古斯丁的父亲：年老、病了，坐在床边；去世前不久，一道光照下来，他抬起头、合手祷告——真的信了主
  A.patricius11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBe = OPT(AT, s, 'believe', t0 + 3);
    ground(svg, 40, 960, GY, { a: .34 });
    const pa = person(svg, { x: 500, y: GY, h: 210, op: 0, beard: true }); pa.pose(tl, 0, 'sit', .01, { a1: 20, e1: 40, head: 22, lean: 8 }); pa.face(tl, 0, 'tired', .01);
    const ch = chair(svg, pa, 500, GY, 1); hide(ch);
    const cal = calendarG(svg, 300, 220, 4), l1 = lab(svg, 300, 320, '去世前不久', { s: 24, c: SOFT });
    const lt = glow(svg, 560, 76, 58, { a: .85, rays: 12 }), beam = beamQ(svg, 560, 106, 440, 640, GY, .1);
    const l2 = lab(svg, 760, 200, '真的信了主', { s: 28, c: GOLD });
    on(tl, ch, tE - .4, .5); pa.show(tl, tE - .3); pa.breathe(tl, tE, tBe + 5); on(tl, cal.g, t0, .4); SHOW(tl, l1, OPT(AT, s, 'late', t0 + 1.4));
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .3, ease: 'power2.in' }, t0 + .5 + i * .4));
    on(tl, lt, tBe - .4, .8); on(tl, beam, tBe - .1, .8); pa.pose(tl, tBe, { a1: 32, e1: 98, a2: 38, e2: 92, head: -14, lean: 0 }, .7); pa.face(tl, tBe + .3, 'content'); SHOW(tl, l2, tBe + .2); sparkle(tl, svg, 500, 200, tBe + .8, { r: 24 });
  };

  // ── 今天的家：妈妈信、爸爸不信；妈妈带孩子去教会，爸爸坐在沙发上看电视、不说话、不高兴；
  //    莫尼卡的路：不是吵（✗）、不是逼（✗），是在家里好好地活着（端上热饭），然后长久地祷告（夜里、窗外的月亮）
  A.home11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCh = OPT(AT, s, 'church', t0 + 2.1), tDa = OPT(AT, s, 'dad', tCh + 2), tNq = OPT(AT, s, 'noquar', tDa + 3), tNp = OPT(AT, s, 'nopush', tNq + 2.5), tLi = OPT(AT, s, 'live', tNp + 1), tPr = OPT(AT, s, 'pray', tLi + 2.2);
    ground(svg, 40, 960, GY, { a: .34 });
    const sofa = sofaG(svg, 560, 760, GY - 47, GY), tv = screenG(svg, 880, GY - 120, 90, 60, { lit: '#9fc6ff' }), tvs = P(svg, `M880,${GY - 90} L880,${GY} M850,${GY} L910,${GY}`, { c: STONE, w: 2.6, op: 0 });
    const dad = person(svg, { x: 660, y: GY, h: 210, op: 0, hair: true }); dad.pose(tl, 0, 'sit', .01, { a1: 20, e1: 60, head: 6 }); dad.face(tl, 0, 'neutral', .01);
    const mom = person(svg, { x: 200, y: GY, h: 200, op: 0, dress: true, hair: true }); mom.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 280, y: GY, h: 124, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'smile', .01);
    const ch = churchG(svg, 420, GY, 150, 110), cm = mover(ch.g, 0, 0);
    const lM = lab(svg, 240, 412, '妈妈信', { s: 24, c: GOLD }), lD = lab(svg, 660, 412, '爸爸不信', { s: 24, c: COOL }), lDa = lab(svg, 660, 150, '不说话，或者不高兴', { s: 22, c: COOL });
    const bQ = bubble(svg, 230, 110, 110, 64, 210, 168, { kind: 'shout', t: '吵', s: 28, c: BADL, tc: BADL }), xQ = X(svg, 230, 124, 70);
    const bP = bubble(svg, 380, 110, 110, 64, 230, 172, { kind: 'shout', t: '逼', s: 28, c: BADL, tc: BADL }), xP = X(svg, 380, 124, 70);
    const tb = table(svg, 340, 480, GY - 90, GY); hide(tb); const bw = bowlG(svg, 410, GY - 106, .8);
    const lLi = lab(svg, 300, 60, '在家里，好好地活着', { s: 26, c: GOLD });
    const win = winMoon(svg, 120, 110, 120, 96), lt = glow(svg, 200, 200, 44, { a: .7 }), lPr = lab(svg, 300, 60, '然后，长久地祷告', { s: 26, c: GOLD });
    on(tl, [sofa, tv, tvs], tE - .4, .6); dad.show(tl, tE - .3); mom.show(tl, tE - .3); kid.show(tl, tE - .2); [dad, mom, kid].forEach(p => p.breathe(tl, tE, tPr + 5));
    SHOW(tl, lM, t0 + .1); SHOW(tl, lD, t0 + .5); tl.to(tv._lit, { opacity: .4, duration: .3, yoyo: true, repeat: 7 }, t0);
    fadeOut(tl, [lM, lD], tCh - .3, .3); on(tl, ch.g, tCh - .2, .6); mom.walk(tl, tCh, 400, 1.4); kid.walk(tl, tCh, 450, 1.4); mom.fade(tl, tCh + 1.3, 0, .5); kid.fade(tl, tCh + 1.3, 0, .5);
    dad.face(tl, tDa, 'frown'); dad.to(tl, tDa, .4, { head: 14 }); SHOW(tl, lDa, tDa + .1);
    fadeOut(tl, ch.g, tNq - .6, .4); fadeOut(tl, lDa, tNq - .4, .3); mom.fade(tl, tNq - .5, 1, .5); kid.fade(tl, tNq - .5, 1, .5); mom.walk(tl, tNq - .5, 200, .01); kid.walk(tl, tNq - .5, 280, .01);
    POP(tl, bQ, tNq); popIn(tl, xQ, tNq + .5, .3);
    POP(tl, bP, tNp); popIn(tl, xP, tNp + .4, .3);
    fadeOut(tl, [bQ, xQ, bP, xP], tLi - .2, .4); on(tl, tb, tLi, .4); mom.walk(tl, tLi, 330, .8); popIn(tl, bw, tLi + .8, .4); steam(tl, svg, 410, GY - 114, tLi + 1, 1.6); SHOW(tl, lLi, tLi + .2); dad.turn(tl, tLi + 1.4, -1); dad.face(tl, tLi + 1.6, 'neutral');
    fadeOut(tl, lLi, tPr - .3, .3); on(tl, win, tPr - .2, .6); mom.walk(tl, tPr - .2, 200, .8); mom.pose(tl, tPr + .6, 'kneelPray', .7); mom.face(tl, tPr + .8, 'content'); on(tl, lt, tPr + 1, .9); SHOW(tl, lPr, tPr + .2);
  };

  // ════════ 第七句 ════════
  // ── 几十年后，当了主教的奥古斯丁跪着问神（神只画成光）：他想起小时候，洗礼的水盆被推到一边——“为什么推迟了？”“是不是为了我好？”；
  //    拴着罪（一团黑）的绳子一松，黑团就朝孩子滑过来——“把拴住罪的绳子放松一点？”；最后他低下头（问得很谦卑），光照在他身上
  A.rope11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGo = OPT(AT, s, 'good', t0 + 2.5), tLo = OPT(AT, s, 'loose', tGo + 1.6), tHu = OPT(AT, s, 'humble', tLo + 3.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const lt = glow(svg, 250, 78, 44, { a: .85, rays: 10 }), beam = beamG(svg, 250, 100, GY, 230, .1);
    const bp = person(svg, { x: 180, y: GY, h: 206, op: 0, mitre: true, beard: true }); bp.pose(tl, 0, 'kneelPray', .01); bp.face(tl, 0, 'neutral', .01);
    const [hx, hy] = bp.headAt();
    const th = bubble(svg, 700, 200, 420, 236, hx + 40, hy - 10, { kind: 'think', c: SOFT }), I = th.inner;
    const kid = person(I, { x: 570, y: 304, h: 100, kind: 'child', hair: true }); kid.face(tl, 0, 'smile', .01);
    const bas = basinG(I, 680, 304), bm = mover(bas, 0, 0), arr = arrowP(I, 684, 200, 804, 200, { c: COOL }), q = at_(QM(I, 850, 172, 44), 850, 157);
    const post = P(I, 'M880,304 L880,228', { c: WOOD, w: 4, op: 0 }), rp = ropeG(I, 880, 236, 818, 246, 716, 262);
    const bl = blobG(I, 800, 246, .75), lSin = lab(bl.g, 0, 12, '罪', { s: 36, c: '#d8d0c0' });
    const l1 = lab(svg, 700, 412, '洗礼，为什么推迟了？', { s: 24, c: COOL }), l2 = lab(svg, 700, 412, '是不是为了我好？', { s: 24, c: LIGHT }), l3 = lab(svg, 700, 412, '把拴住罪的绳子，放松一点？', { s: 24, c: BADL });
    on(tl, lt, tE - .4, .8); bp.show(tl, tE - .3); bp.breathe(tl, tE, tHu + 8);
    POP(tl, th, tE + .4); on(tl, bas, tE + .4, .5);
    bm.to(tl, t0 + .2, 1, { x: 120 }); tl.to(bas, { opacity: .35, duration: 1 }, t0 + .2); drawOn(tl, arr, t0 + .3, .8); popIn(tl, q, t0 + 1, .4); kid.face(tl, t0 + .6, 'sad'); SHOW(tl, l1, t0 + .3);
    fadeOut(tl, l1, tGo - .2, .3); SHOW(tl, l2, tGo + .1); kid.to(tl, tGo + .2, .5, { head: -12 }); kid.face(tl, tGo + .3, 'look');
    fadeOut(tl, [bas, arr, q, l2], tLo - .3, .4); on(tl, [post, bl.g, lSin, rp.tight], tLo + .1, .5); SHOW(tl, l3, tLo + .3);
    sw(tl, rp.tight, rp.slack, tLo + 1.6, .5); bl.m.to(tl, tLo + 1.6, 1.2, { x: 700, y: 262, sc: .9 }, 'power1.inOut'); kid.face(tl, tLo + 2, 'worry'); kid.to(tl, tLo + 2, .4, { head: 0, lean: -8 });
    UNPOP(tl, th, tHu - .3); fadeOut(tl, l3, tHu - .3, .3);
    bp.to(tl, tHu, .7, { head: 30, lean: 12 }); on(tl, beam, tHu + .4, 1); sparkle(tl, svg, 205, 210, tHu + 1.2, { r: 24 });
  };

  // ════════ 第八句 ════════
  // ── 奥古斯丁写这本书的时候（已经是主教，坐在桌边写），还到处听见别人说：“随他去吧，他还没有受洗呢。”——右边一个年轻人又玩又闹，
  //    身上一块块沾上黑（反正还没有受洗，做什么都没关系）；最右边一个水盆：“等受洗的时候，一起洗干净”（打一个问号）
  A.letgo11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSa = OPT(AT, s, 'say', t0 + 2.3), tMe = OPT(AT, s, 'mean', tSa + 3.6), tOn = OPT(AT, s, 'once', tMe + 4);
    ground(svg, 40, 960, GY, { a: .34 });
    const au = person(svg, { x: 120, y: GY, h: 200, op: 0, mitre: true, beard: true }); au.pose(tl, 0, 'sit', .01, { a1: 64, e1: 50, a2: 50, e2: 62, head: 14 }); au.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, au, 120, GY, 1); hide(ch); const top = GY - au.SH - 22, dk = desk(svg, 170, 280, top, GY); hide(dk);
    const bk = openBookG(svg, 226, top - 12, .7), lWr = lab(svg, 170, 150, '写这本书的时候', { s: 24, c: SOFT });
    const wo = person(svg, { x: 410, y: GY, h: 190, op: 0, dress: true, veil: true }); wo.face(tl, 0, 'neutral', .01);
    const man = person(svg, { x: 490, y: GY, h: 204, op: 0, beard: true }); man.face(tl, 0, 'neutral', .01);
    const wv = wavesG(svg, 360, 214, -1, 3, SOFT);
    const b1 = bubble(svg, 540, 92, 380, 58, 506, 158, { t: '随他去吧，他还没有受洗呢。', s: 22, c: LIGHT, tc: LIGHT });
    const yo = person(svg, { x: 790, y: GY, h: 194, op: 0, hair: true }); yo.face(tl, 0, 'grin', .01);
    const lMe = lab(svg, 620, 412, '反正还没有受洗，做什么都没关系', { s: 24, c: BADL });
    const bas = basinG(svg, 925, GY), arr = arrowP(svg, 846, 236, 900, 290, { c: COOL }), lOn = lab(svg, 620, 412, '等受洗的时候，一起洗干净', { s: 24, c: COOL }), q = at_(QM(svg, 930, 250, 44), 930, 235);
    on(tl, [ch, dk], tE - .4, .5); au.show(tl, tE - .3); on(tl, bk, tE - .2, .4); au.breathe(tl, tE, tOn + 5);
    [0, 1, 2, 3].forEach(i => au.to(tl, tE + .3 + i * .5, .25, { e1: i % 2 ? 50 : 64 })); SHOW(tl, lWr, tE + .9);
    wo.show(tl, t0 - .6); man.show(tl, t0 - .5); yo.show(tl, t0 - .4); [wo, man, yo].forEach(p => p.breathe(tl, t0, tOn + 5));
    man.talk(tl, t0, 1.6); wo.talk(tl, t0 + .4, 1); on(tl, wv.g, t0 + .3, .3); pulse(tl, wv.ws, t0 + .4, 3); au.to(tl, t0 + .6, .5, { head: -4 }); au.face(tl, t0 + .8, 'worry');
    fadeOut(tl, lWr, tSa - .3, .3); POP(tl, b1, tSa); man.pose(tl, tSa, 'point', .4); man.talk(tl, tSa, 2.4); wo.face(tl, tSa + .5, 'smile');
    yo.pose(tl, tSa + .3, 'up', .4); yo.face(tl, tSa + .3, 'laugh'); yo.hop(tl, tSa + .5, 14, 4);
    UNPOP(tl, b1, tMe - .4); man.pose(tl, tMe - .4, 'relax', .4); yo.pose(tl, tMe - .4, 'wave', .4); yo.face(tl, tMe, 'grin');
    const [cx, cy] = yo.chestAt();
    [[-8, -6], [10, 24], [-4, 52]].forEach(([dx, dy], i) => on(tl, blobG(svg, cx + dx, cy + dy, .34).g, tMe + .5 + i * .6, .4)); SHOW(tl, lMe, tMe + .2);
    fadeOut(tl, lMe, tOn - .3, .3); on(tl, bas, tOn - .2, .5); drawOn(tl, arr, tOn, .6); SHOW(tl, lOn, tOn + .1); popIn(tl, q, tOn + 2, .4); yo.face(tl, tOn + .6, 'smile');
  };

  // ── 今天换种说法：三个人三句话——妈妈说儿子“他还年轻，让他多玩几年”（儿子在颠球）；一个中年人耸耸肩“等我老了，再好好地信”（日历一页页翻）；
  //    一个年轻人抱着钱袋“先把这个机会抓住，以后我再悔改”
  A.later11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOl = OPT(AT, s, 'old', t0 + 2.7), tCh = OPT(AT, s, 'chance', tOl + 2.3);
    ground(svg, 40, 960, GY, { a: .34 });
    const mo = person(svg, { x: 110, y: GY, h: 196, op: 0, dress: true, hair: true }); mo.face(tl, 0, 'smile', .01);
    const so = person(svg, { x: 220, y: GY, h: 150, op: 0, hair: true }); so.face(tl, 0, 'happy', .01);
    const ball = ballG(svg, 12), bm = mover(ball, 266, GY - 12);
    const man = person(svg, { x: 470, y: GY, h: 206, op: 0, beard: true }); man.face(tl, 0, 'neutral', .01);
    const cal = calendarG(svg, 580, 250, 6);
    const yo = person(svg, { x: 820, y: GY, h: 200, op: 0, hair: true }); yo.face(tl, 0, 'neutral', .01);
    const F = { s: 22, font: 'LXGW WenKai', wt: 400, ls: '0.06em' };
    const B2 = (x, w, tx, ty, a, b) => { const g = bubble(svg, x, 96, w, 88, tx, ty, { c: LIGHT }); text(g.inner, x, 91, a, { ...F, c: LIGHT }); g.l2 = text(g.inner, x, 121, b, { ...F, c: LIGHT }); gsap.set(g.l2, { opacity: 0 }); return g; };
    const b1 = B2(150, 220, 124, 166, '他还年轻，', '让他多玩几年。'), b2 = B2(480, 210, 476, 160, '等我老了，', '再好好地信。'), b3 = B2(820, 250, 818, 164, '先把这个机会抓住，', '以后我再悔改。');
    mo.show(tl, tE - .3); so.show(tl, tE - .3); man.show(tl, tE - .2); yo.show(tl, tE - .1); [mo, so, man, yo].forEach(p => p.breathe(tl, tE, tCh + 5));
    on(tl, ball, tE, .4); const n = Math.max(2, Math.round((tCh + 4 - tE) / .8));
    for (let i = 0; i < n; i++) { bm.to(tl, tE + .2 + i * .8, .4, { y: GY - 64 }, 'power2.out'); bm.to(tl, tE + .6 + i * .8, .4, { y: GY - 12 }, 'power2.in'); }
    POP(tl, b1, t0); on(tl, b1.l2, OPT(AT, s, 'play', t0 + 1), .4); mo.talk(tl, t0, 1.6); mo.gesture(tl, t0 + .2, 1.4, .6); mo.face(tl, t0 + 1.8, 'smile');
    POP(tl, b2, tOl); on(tl, b2.l2, OPT(AT, s, 'old2', tOl + 1), .4); man.talk(tl, tOl, 1.6); man.pose(tl, tOl, 'shrug', .5); man.face(tl, tOl + 1.7, 'grin'); on(tl, cal.g, tOl + .2, .4);
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .3, ease: 'power2.in' }, tOl + .7 + i * .35));
    yo.pose(tl, tCh - .5, 'hug', .5); const [hx, hy] = yo.handAt(1), pu = purseG(svg, hx + 4, hy - 4, 1.3);
    POP(tl, b3, tCh); on(tl, b3.l2, OPT(AT, s, 'chance2', tCh + 1.4), .4); yo.talk(tl, tCh, 2); popIn(tl, pu, tCh + .3, .4); yo.face(tl, tCh + 2.1, 'grin');
  };

  // ════════ 第九句 ════════
  // ── 一个孩子在操场上跑，摔了一跤，膝盖流血，哭了；旁边的大人说：“反正还没有好……”“让他再摔几跤吧”“等伤口摔齐了，我们再一起上药？”——
  //    一个大叉：没有人会这样说；大人马上蹲下来给他贴上药（越早治越好）；最后一颗心上一道裂口：“那灵魂受了伤，为什么还要等？”
  A.knee11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s), KX = 420;
    const t0 = AT(s.at), tSa = OPT(AT, s, 'say', t0 + 4.8), tMo = OPT(AT, s, 'more', tSa + 1.1), tAl = OPT(AT, s, 'all', tMo + 1.7), tMe = OPT(AT, s, 'med', tAl + 1.5);
    const tNo = OPT(AT, s, 'no', tAl + 3.1), tFi = OPT(AT, s, 'fix', tNo + 1.5), tSo = OPT(AT, s, 'soul', tFi + 2.8);
    ground(svg, 40, 960, GY, { a: .34 });
    const slide = P(svg, `M830,${GY} L830,${GY - 150} M862,${GY} L862,${GY - 150} M830,${GY - 150} L862,${GY - 150} M830,${GY - 110} L862,${GY - 110} M830,${GY - 70} L862,${GY - 70} M830,${GY - 30} L862,${GY - 30} M862,${GY - 150} C904,${GY - 150} 908,${GY - 16} 958,${GY - 8}`, { c: WOOD, w: 3, op: 0 });
    const kid = person(svg, { x: 150, y: GY, h: 120, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'happy', .01);
    const ad = person(svg, { x: 680, y: GY, h: 204, op: 0, hair: true, f: -1 }); ad.face(tl, 0, 'neutral', .01);
    const dr = dropG(svg, KX + 24, GY - 32), lBl = lab(svg, 330, 412, '膝盖流血了', { s: 24, c: BADL });
    const B = t => bubble(svg, 640, 104, 300, 58, 646, 170, { t, s: 22, c: LIGHT, tc: LIGHT });
    const b1 = B('反正还没有好……'), b2 = B('让他再摔几跤吧'), b3 = bubble(svg, 640, 104, 320, 88, 646, 170, { c: LIGHT });
    const a3 = lab(b3.inner, 640, 98, '等伤口摔齐了，', { s: 22, c: LIGHT }), c3 = lab(b3.inner, 640, 128, '我们再一起上药？', { s: 22, c: LIGHT });
    const xx = at_(X(svg, 640, 146, 120), 640, 104), lNo = lab(svg, 640, 412, '没有人会这样说', { s: 24, c: GREEN });
    const bd = bandG(svg, KX + 24, GY - 24, -10), lFi = lab(svg, 600, 412, '身体受了伤，越早治越好', { s: 24, c: GREEN });
    const ht = heartG(svg, 320, 190, 40, { fill: 'rgba(235,150,130,.18)' }), crk = P(svg, 'M318,174 l9,11 l-9,10 l9,11 l-6,10', { c: BADL, w: 2.8, op: 0 }), q = at_(QM(svg, 410, 180, 50), 410, 162);
    const lSo = lab(svg, 600, 412, '那灵魂受了伤，为什么还要等？', { s: 24, c: COOL });
    on(tl, slide, tE - .4, .6); kid.show(tl, tE - .3); ad.show(tl, tE - .2); kid.breathe(tl, tE, tSo + 4); ad.breathe(tl, tE, tSo + 4);
    kid.walk(tl, tE + .3, 320, 1.4, { amp: 1.3 }); kid.walk(tl, tE + 1.9, 200, 1.2, { amp: 1.3 });   // 在操场上跑来跑去
    kid.walk(tl, t0, KX, 1.3, { amp: 1.4 }); kid.pose(tl, t0 + 1.3, { lean: 34, a1: 80, e1: 10, a2: 70, e2: 10 }, .2); kid.pose(tl, t0 + 1.5, 'kneel1', .3);
    kid.face(tl, t0 + 1.5, 'cry'); kid.tears(tl, t0 + 1.8, tFi + 1.2 - t0 - 1.8); popIn(tl, dr, t0 + 2.2, .3); SHOW(tl, lBl, t0 + 2.6);
    ad.walk(tl, tSa - 1.3, 580, 1); fadeOut(tl, lBl, tSa - .3, .3);
    POP(tl, b1, tSa); ad.talk(tl, tSa, 1); ad.pose(tl, tSa, 'shrug', .4);
    UNPOP(tl, b1, tMo - .25, .25); POP(tl, b2, tMo); ad.talk(tl, tMo, 1.2);
    UNPOP(tl, b2, tAl - .25, .25); POP(tl, b3, tAl); SHOW(tl, a3, tAl + .1); SHOW(tl, c3, tMe + .1); ad.talk(tl, tAl, tMe - tAl + 1.2);
    popIn(tl, xx, tNo, .4); ad.pose(tl, tNo, 'relax', .4); ad.face(tl, tNo + .2, 'sad'); SHOW(tl, lNo, tNo + .2);
    UNPOP(tl, b3, tFi - .4); fadeOut(tl, [xx, lNo], tFi - .4, .3);
    ad.walk(tl, tFi - .3, 520, .7); ad.pose(tl, tFi + .4, 'kneel', .5, { a1: 20, e1: 20, a2: 12, e2: 26, lean: 40, head: 14 }); ad.face(tl, tFi + .4, 'worry');
    popIn(tl, bd, tFi + 1.1, .3); fadeOut(tl, dr, tFi + 1.1, .3); kid.face(tl, tFi + 1.4, 'smile'); ad.face(tl, tFi + 1.5, 'smile'); SHOW(tl, lFi, tFi + .2);
    fadeOut(tl, lFi, tSo - .3, .3); on(tl, ht, tSo, .5); on(tl, crk, tSo + .4, .3); popIn(tl, q, tSo + .8, .4); SHOW(tl, lSo, tSo + .2);
  };

  // ════════ 第十句 ════════
  // ── 灵魂早一点得到医治：孩子心口亮起一点光；家人走过来围着他；一圈光罩住他们（神的保护，只画成光），外面乌云、下雨；
  //    孩子在光罩里平平安安地长大；“这样不是更好吗？”
  A.shelter11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFa = OPT(AT, s, 'fam', t0 + 2.5), tSa = OPT(AT, s, 'safe', tFa + 5.1), tGr = OPT(AT, s, 'grow', tSa + 1.4), tBe = OPT(AT, s, 'better', tGr + 1.8);
    ground(svg, 40, 960, GY, { a: .34 });
    const kid = person(svg, { x: 500, y: GY, h: 120, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const [cx, cy] = kid.chestAt(), hl = glow(svg, cx, cy, 30, { a: .95 }), lHe = lab(svg, 500, 412, '早一点得到医治', { s: 24, c: GOLD });
    const mo = person(svg, { x: 150, y: GY, h: 200, op: 0, dress: true, veil: true }); mo.face(tl, 0, 'smile', .01);
    const da = person(svg, { x: 850, y: GY, h: 210, op: 0, beard: true, f: -1 }); da.face(tl, 0, 'smile', .01);
    const lFa = lab(svg, 500, 412, '我的家人，一定会更用心', { s: 24, c: WARM });
    const dm = domeG(svg, 500, GY, 250), c1 = cloudG(svg, 140, 96, 1.1), c2 = cloudG(svg, 860, 96, 1.1), lSa = lab(svg, 500, 60, '在神的保护下', { s: 26, c: GOLD });
    const yo = person(svg, { x: 500, y: GY, h: 190, op: 0, hair: true }); yo.face(tl, 0, 'smile', .01);
    const lGr = lab(svg, 500, 412, '平平安安地长大', { s: 24, c: GOLD }), lBe = lab(svg, 500, 60, '这样不是更好吗？', { s: 26, c: GOLD });
    kid.show(tl, tE - .3); kid.breathe(tl, tE, tGr); mo.show(tl, tE - .2); da.show(tl, tE - .2); mo.breathe(tl, tE, tBe + 4); da.breathe(tl, tE, tBe + 4);
    on(tl, hl, t0 + .6, .8); sparkle(tl, svg, cx, cy, t0 + 1, { r: 22 }); kid.face(tl, t0 + .9, 'content'); SHOW(tl, lHe, t0 + 1.2);
    fadeOut(tl, lHe, tFa - .3, .3); mo.walk(tl, tFa, 400, 1.3); da.walk(tl, tFa, 600, 1.3); SHOW(tl, lFa, tFa + 1); kid.face(tl, tFa + 1.4, 'happy');
    mo.pose(tl, tFa + 1.5, { a1: 50, e1: 30 }, .5); da.pose(tl, tFa + 1.5, { a1: 50, e1: 30 }, .5);
    fadeOut(tl, lFa, tSa - .3, .3); on(tl, dm, tSa - .1, 1); on(tl, [c1, c2], tSa, .6); SHOW(tl, lSa, tSa + .2);
    rain(tl, svg, 60, 230, 130, 280, tSa + .3, tBe + 3 - tSa); rain(tl, svg, 770, 940, 130, 280, tSa + .3, tBe + 3 - tSa, { seed: 7 });
    kid.fade(tl, tGr, 0, .6); fadeOut(tl, hl, tGr, .5); yo.show(tl, tGr + .1, .8); yo.breathe(tl, tGr, tBe + 4); SHOW(tl, lGr, tGr + .2);
    fadeOut(tl, lSa, tBe - .3, .3); SHOW(tl, lBe, tBe + .1); hearts(tl, svg, 500, 170, tBe + .6, 3, { c: GOLD });
  };

  // ════════ 第十一句 ════════
  // ── 十几年的弯路：路的尽头站着一个人，回头看；一条弯弯曲曲的路从左边画过来，路边几块黑（走过的弯路）；他转回来，点点头（他很确定）；
  //    一条金色的箭头从起点直直地连到他脚下：早一点，比晚一点好
  A.early11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSu = OPT(AT, s, 'sure', t0 + 2.4), tEa = OPT(AT, s, 'early', tSu + 1.5);
    ground(svg, 40, 960, GY, { a: .34 });
    const rd = roadP(svg, [[80, 330], [200, 250], [320, 330], [440, 240], [560, 320], [680, 236], [800, 300], [880, 372]], { bend: 46, c: SAND, w: 3.4 });
    const st = mk('circle', { cx: 80, cy: 330, r: 7, fill: SAND, opacity: 0 }, svg);
    const marks = [[262, 270], [500, 262], [738, 254]].map(([x, y]) => at_(X(svg, x, y + 9, 26), x, y));   // 走错的地方：路边一个个小红叉
    const man = person(svg, { x: 900, y: GY, h: 206, op: 0, hair: true }); man.face(tl, 0, 'neutral', .01);
    const lRd = lab(svg, 470, 412, '十几年的弯路', { s: 24, c: SOFT });
    const ar = arrowP(svg, 88, 336, 866, 372, { c: GOLD, w: 3 }), lEa = lab(svg, 470, 150, '早一点，比晚一点好', { s: 28, c: GOLD });
    man.show(tl, tE - .3); man.breathe(tl, tE, tEa + 4); on(tl, st, tE - .2, .4); man.turn(tl, tE + .2, -1);   // 回头看来时的路
    drawOn(tl, rd, t0, 1.8); marks.forEach((m, i) => popIn(tl, m, t0 + .5 + i * .45, .35)); SHOW(tl, lRd, t0 + .3); man.face(tl, t0 + .6, 'sad');
    man.turn(tl, tSu, 1); man.face(tl, tSu + .2, 'content'); man.nod(tl, tSu + .4, 2, 8);
    fadeOut(tl, lRd, tEa - .3, .3); drawOn(tl, ar, tEa, 1); SHOW(tl, lEa, tEa + .2); sparkle(tl, svg, 880, 300, tEa + 1, { r: 22 });
  };

  // ── 让小孩子到我这里来（耶稣不画成人，只画成光）：右边一团光；母亲带着三个孩子在左边，一个门徒张开手臂挡在中间；
  //    “不要禁止他们”——门徒放下手臂、退到一边，孩子们跑到光里，每人头上落下一点光
  A.kids11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSt = OPT(AT, s, 'stop', t0 + 1.7);
    ground(svg, 40, 960, GY, { a: .34 });
    const lt = glow(svg, 800, 120, 62, { a: .9, rays: 14 }), beam = beamG(svg, 800, 150, GY, 300, .09);
    const mo = person(svg, { x: 90, y: GY, h: 196, op: 0, dress: true, veil: true }); mo.face(tl, 0, 'smile', .01);
    const KH = [104, 118, 96], ks = [170, 240, 310].map((x, i) => { const k = person(svg, { x, y: GY, h: KH[i], op: 0, kind: 'child', hair: true }); k.face(tl, 0, 'happy', .01); return k; });
    const di = person(svg, { x: 520, y: GY, h: 206, op: 0, beard: true, f: -1 }); di.face(tl, 0, 'frown', .01);
    const dots = ks.map((k, i) => glow(svg, 620 + i * 80, GY - KH[i] - 22, 16, { a: .9 }));
    on(tl, [lt, beam], tE - .4, .8); mo.show(tl, tE - .3); ks.forEach((k, i) => k.show(tl, tE - .3 + i * .08)); di.show(tl, tE - .2);
    [mo, di, ...ks].forEach(p => p.breathe(tl, tE, tSt + 6)); di.pose(tl, tE + .2, 'open', .5); ks.forEach((k, i) => k.face(tl, tE + .6 + i * .1, 'sad'));
    tl.to(lt, { scale: 1.15, svgOrigin: '800 120', duration: .6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t0); di.turn(tl, t0 + .2, 1); di.face(tl, t0 + .4, 'wow');
    di.pose(tl, tSt, 'relax', .4); di.walk(tl, tSt + .2, 940, 1.2); di.turn(tl, tSt + 1.5, -1); di.face(tl, tSt + 1.6, 'smile');
    ks.forEach((k, i) => { k.walk(tl, tSt + .5 + i * .15, 620 + i * 80, 1.8, { amp: 1.3 }); k.face(tl, tSt + .6, 'happy'); });
    mo.walk(tl, tSt + 1, 480, 1.8); dots.forEach((g, i) => on(tl, g, tSt + 2.6 + i * .2, .6)); sparkle(tl, svg, 700, 240, tSt + 2.8, { r: 30 });
  };

  // ════════ 第十二句 ════════
  // ── 母亲早就看出来：这个孩子长大以后，会遭遇很大的风波（她心里想的画面：长大的儿子站在海里，乌云、大浪）；
  //    与其让塑好的像被糟蹋（塑像在浪里裂开）→ 不如先让一团泥去经历风浪（泥团在浪里起伏）→ 等风浪过去了 → 再来塑造（泥团长成罐子）
  A.clay11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSm = OPT(AT, s, 'storm', t0 + 3.6), tSt = OPT(AT, s, 'statue', tSm + 3.4), tLu = OPT(AT, s, 'lump', tSt + 3.7), tPa = OPT(AT, s, 'pass', tLu + 3.3), tSh = OPT(AT, s, 'shape', tPa + 1.5);
    ground(svg, 40, 330, GY, { a: .34 });
    const mo = person(svg, { x: 110, y: GY, h: 200, op: 0, dress: true, veil: true }); mo.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 210, y: GY, h: 110, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'happy', .01);
    const [hx, hy] = mo.headAt();
    const th = bubble(svg, 650, 196, 500, 262, hx + 60, hy - 40, { kind: 'think', c: SOFT }), I = th.inner;
    const yo = person(I, { x: 650, y: 300, h: 130, hair: true }); yo.face(tl, 0, 'neutral', .01);
    const stt = statueG(I, 650, 268, 1.2), pot = potG(I, 650, 268, 0, 1.1);
    const sea = seaG(I, 430, 870, 270, 3), c1 = cloudG(I, 540, 110, .9), c2 = cloudG(I, 770, 102, 1);
    const L = (t, c) => lab(svg, 650, 412, t, { s: 24, c });
    const lSm = L('很大的风波', COOL), lSt = L('塑造好的像，被糟蹋', BADL), lLu = L('先让一团泥去经历风浪', '#e0b48c'), lPa = L('等风浪过去了', LIGHT), lSh = L('再来塑造', GOLD);
    mo.show(tl, tE - .3); kid.show(tl, tE - .2); mo.breathe(tl, tE, tSh + 3); kid.breathe(tl, tE, tSh + 3); kid.hop(tl, tE + .6, 10, 2);
    mo.face(tl, t0 + .2, 'worry'); mo.to(tl, t0 + .3, .5, { head: -8 }); POP(tl, th, t0 + .5);
    on(tl, [c1, c2], tSm - .1, .6); on(tl, sea.g, tSm, .6); bob(tl, sea.ws, tSm, tPa + .4, 8); yo.face(tl, tSm + .3, 'worry'); yo.shakeBody(tl, tSm + .6, 1.6, .5); SHOW(tl, lSm, tSm + .2);
    yo.fade(tl, tSt - .3, 0, .4); fadeOut(tl, lSm, tSt - .3, .3); on(tl, stt.g, tSt, .5); SHOW(tl, lSt, tSt + .3);
    tl.to(stt.g, { x: 5, duration: .08, yoyo: true, repeat: 7 }, tSt + 1.4); tl.to(stt.crack, { opacity: 1, duration: .25 }, tSt + 1.9); tl.to(stt.g, { rotation: 7, svgOrigin: '650 268', duration: .6, ease: 'power2.in' }, tSt + 2.3);   // 裂了、歪下去
    fadeOut(tl, [stt.g, lSt], tLu - .3, .4); on(tl, pot, tLu + .1, .5); SHOW(tl, lLu, tLu + .3); tl.to(pot, { y: -8, duration: .6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tLu + .6);
    fadeOut(tl, lLu, tPa - .3, .3); fadeOut(tl, [sea.g, c1, c2], tPa, 1); SHOW(tl, lPa, tPa + .2);
    fadeOut(tl, lPa, tSh - .3, .3); pot._set(tl, tSh, 1, 1.2); SHOW(tl, lSh, tSh + .2); sparkle(tl, svg, 650, 210, tSh + 1.1, { r: 22 }); mo.face(tl, tSh + .4, 'content');
  };

  // ── 那团泥最后是在谁的手上被塑造的？陶轮上一团泥，一个问号；莫尼卡走过去伸手，又退回来，跪下祷告（不是在母亲的手里）；
  //    上面一团光照下来（神只画成光，不画手），陶轮转起来，泥自己长成一个罐子（是在神的手里）
  A.potter11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMo = OPT(AT, s, 'mom', t0 + 2.9), tGo = OPT(AT, s, 'god', tMo + 1.5);
    ground(svg, 40, 960, GY, { a: .34 });
    const wh = wheelG(svg, 560, 300, GY), pot = potG(svg, 560, 300, 0, 1.2);
    const mo = person(svg, { x: 300, y: GY, h: 200, op: 0, dress: true, veil: true }); mo.face(tl, 0, 'neutral', .01);
    const q = at_(QM(svg, 560, 220, 60), 560, 199), lMo = lab(svg, 240, 412, '不是在母亲的手里', { s: 24, c: SOFT });
    const lt = glow(svg, 560, 86, 54, { a: .9, rays: 12 }), beam = beamG(svg, 560, 116, 300, 170, .12), lGo = lab(svg, 770, 412, '是在神的手里', { s: 26, c: GOLD });
    on(tl, wh.g, tE - .4, .6); on(tl, pot, tE - .3, .6); mo.show(tl, tE - .3); mo.breathe(tl, tE, tGo + 4);
    tl.to(pot, { scale: 1.08, svgOrigin: '560 300', duration: .35, yoyo: true, repeat: 1 }, t0 - 1.1);   // “那团泥”
    popIn(tl, q, t0 + .6, .4); mo.face(tl, t0 + .8, 'look');
    mo.walk(tl, tMo - 1, 420, .8); mo.pose(tl, tMo - .2, 'reach', .4); fadeOut(tl, q, tMo, .3); SHOW(tl, lMo, tMo + .2);
    mo.pose(tl, tMo + .5, 'relax', .3); mo.to(tl, tMo + .6, .5, { x: 370 }); mo.pose(tl, tGo - .1, 'kneelPray', .6); mo.face(tl, tGo + .2, 'content');
    on(tl, lt, tGo - .3, .8); on(tl, beam, tGo, .8); spinIt(tl, wh.spin, 560, tGo + .1, tGo + 1.9); pot._set(tl, tGo + .2, 1, 1.5); SHOW(tl, lGo, tGo + .2); sparkle(tl, svg, 560, 170, tGo + 1.6, { r: 24 });
  };

  // ── 耶利米在窑匠的家里看见的（窑匠是人，照常画）：窑匠坐在陶轮前，泥在他手里长成器皿；做坏了，歪下去塌了；他又把这泥另做成一个更高的器皿
  A.jeremiah11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMa = OPT(AT, s, 'marred', t0 + 2.7), tAg = OPT(AT, s, 'again', tMa + 2.1);
    ground(svg, 40, 960, GY, { a: .34 });
    const po = person(svg, { x: 405, y: GY, h: 204, op: 0, beard: true }); po.pose(tl, 0, 'sit', .01, { a1: 40, e1: 40, a2: 34, e2: 46, lean: 10 }); po.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, po, 405, GY, 1); hide(ch);
    const wh = wheelG(svg, 530, 300, GY), pot = potG(svg, 530, 300, 0, 1);
    const je = person(svg, { x: 800, y: GY, h: 206, op: 0, beard: true, f: -1 }); je.face(tl, 0, 'neutral', .01);
    const lJe = lab(svg, 800, 412, '耶利米', { s: 22, c: WARM }), lMa = lab(svg, 530, 140, '做坏了', { s: 26, c: BADL }), lAg = lab(svg, 530, 140, '另做别的器皿', { s: 26, c: GOLD });
    on(tl, [ch, wh.g], tE - .4, .6); on(tl, pot, tE - .3, .6); po.show(tl, tE - .3); je.show(tl, tE - .2); po.breathe(tl, tE, tAg + 6); je.breathe(tl, tE, tAg + 6); SHOW(tl, lJe, tE + .6);
    spinIt(tl, wh.spin, 530, t0, tAg + 3.5); po.pose(tl, t0, 'sit', .5, { a1: 64, e1: 30, a2: 58, e2: 36, lean: 12, head: 12 }); pot._set(tl, t0 + .3, 1, 1.8);
    pot._set(tl, tMa + .1, .25, .5); tl.to(pot, { rotation: -14, svgOrigin: '530 300', duration: .5, ease: 'power2.in' }, tMa + .1);   // 歪下去、塌了
    SHOW(tl, lMa, tMa + .2); po.face(tl, tMa + .3, 'sad'); je.face(tl, tMa + .3, 'wow');
    tl.to(pot, { rotation: 0, svgOrigin: '530 300', duration: .4 }, tAg - .2); pot._set(tl, tAg - .2, 0, .4);   // 揉回一团泥
    fadeOut(tl, lMa, tAg - .3, .3); pot._set(tl, tAg + .3, 1, 2, 1.35); SHOW(tl, lAg, tAg + .2); po.face(tl, tAg + .5, 'content');
    sparkle(tl, svg, 530, 210, tAg + 2.4, { r: 24 }); je.nod(tl, tAg + 2.6, 2, 6); po.face(tl, tAg + 2.5, 'smile');
  };

  // ── 奥古斯丁这团泥（左边一团泥、一个年轻人），后来真的经历了很多风浪：三道大浪一道道长起来、打过来——放纵、骄傲、走向异端；
  //    可是三十二岁那年在米兰，他跪下，米兰的主教安波罗修用水为他施洗；最后一圈光围着他（那位窑匠一直没有放下这团泥；神只画成光）
  A.storms11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLu = OPT(AT, s, 'lust', t0 + 2.7), tPr = OPT(AT, s, 'pride', tLu + .8), tHe = OPT(AT, s, 'heresy', tPr + .8), tMi = OPT(AT, s, 'milan', tHe + 1.6), tAm = OPT(AT, s, 'amb', tMi + 3.9), tKe = OPT(AT, s, 'keep', tAm + 4.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const lu = lumpG(svg, 110, GY, .8);
    const yo = person(svg, { x: 220, y: GY, h: 196, op: 0, hair: true }); yo.face(tl, 0, 'neutral', .01);
    const W = [[420, '放纵'], [590, '骄傲'], [760, '走向异端']].map(([x, t], i) => ({ w: waveG(svg, x, GY, 150 + i * 20), l: lab(svg, x, GY - 176 - i * 20, t, { s: 26, c: BADL }) }));
    const am = person(svg, { x: 620, y: GY, h: 210, op: 0, mitre: true, beard: true, f: -1 }); am.face(tl, 0, 'content', .01);
    const lMi = lab(svg, 500, 64, '三十二岁，在米兰受洗', { s: 26, c: COOL }), lAm = lab(svg, 650, 412, '米兰的主教安波罗修', { s: 24, c: WARM });
    const ring = ringP(svg, 505, GY - 74, 92, 96, { c: GOLD, w: 3 }), lt = glow(svg, 505, 142, 40, { a: .85, rays: 12 }), lKe = lab(svg, 500, 52, '那位窑匠，一直没有放下这团泥', { s: 26, c: GOLD });
    on(tl, lu, tE - .4, .5); yo.show(tl, tE - .3); yo.breathe(tl, tE, tKe + 5); yo.face(tl, tE + .3, 'smile');
    W.forEach(({ w }, i) => tl.fromTo(w, { opacity: 0, scaleY: .3, svgOrigin: w._o }, { opacity: 1, scaleY: 1, svgOrigin: w._o, duration: .8, ease: 'power2.out', immediateRender: false }, t0 + .2 + i * .25));
    [tLu, tPr, tHe].forEach((t, i) => { SHOW(tl, W[i].l, t + .05, .5); tl.to(W[i].w, { x: -26, duration: .25, yoyo: true, repeat: 1, ease: 'power2.out' }, t); yo.to(tl, t + .1, .25, { lean: -12 - i * 4 }); yo.to(tl, t + .35, .3, { lean: -4 }); });
    yo.face(tl, tLu + .1, 'worry'); yo.face(tl, tPr + .1, 'frown'); yo.face(tl, tHe + .1, 'sad');
    fadeOut(tl, [...W.map(o => o.w), ...W.map(o => o.l), lu], tMi - .4, .6);
    yo.walk(tl, tMi - .3, 500, 1); yo.pose(tl, tMi + .8, 'kneelPray', .6); yo.face(tl, tMi + 1, 'content');
    am.show(tl, tMi + .2); am.breathe(tl, tMi, tKe + 5); SHOW(tl, lMi, tMi + .6);
    am.pose(tl, tMi + 1.6, { a1: 104, e1: 26 }, .5); const [hx, hy] = am.handAt(1);
    [0, 1, 2, 3].forEach(i => { const d = mk('circle', { cx: hx - 6 + i * 4, cy: hy + 6, r: 3, fill: WATER, opacity: 0 }, svg);
      tl.fromTo(d, { opacity: 0, attr: { cy: hy + 6 } }, { opacity: 1, attr: { cy: hy + 46 }, duration: .5, ease: 'power1.in', immediateRender: false }, tMi + 2.2 + i * .2); tl.to(d, { opacity: 0, duration: .2 }, tMi + 2.7 + i * .2); });
    SHOW(tl, lAm, tAm + .5); am.pose(tl, tAm + 1.5, 'relax', .5);
    fadeOut(tl, lMi, tKe - .3, .3); fadeOut(tl, lAm, tKe - 1.2, .3); am.walk(tl, tKe - 1, 730, .9); am.turn(tl, tKe, -1); drawOn(tl, ring, tKe, 1.2); on(tl, lt, tKe + .2, .9); SHOW(tl, lKe, tKe + .4); yo.pose(tl, tKe + .6, 'kneelUp', .7);
  };

  // ════════ 留一个问题 ════════
  // ── 夜里，一个人坐在桌边，蜡烛点着；心里想到几件该做的事（一本圣经、一颗心、一个洗礼的水盆）；
  //    他把这些推到一边：“等一等再说”，日历又翻过去几页
  A.wait11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSa = OPT(AT, s, 'say', t0 + 4.9);
    ground(svg, 40, 960, GY, { a: .34 });
    const me = person(svg, { x: 260, y: GY, h: 204, op: 0, hair: true }); me.pose(tl, 0, 'sit', .01, { a1: 40, e1: 80, a2: 30, e2: 90, head: 10 }); me.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, me, 260, GY, 1); hide(ch); const top = GY - me.SH - 22, dk = desk(svg, 310, 430, top, GY); hide(dk);
    const cdl = candle(tl, svg, 400, top, tE, tSa + 3), win = winMoon(svg, 110, 110, 120, 96);
    const [hx, hy] = me.headAt();
    const th = bubble(svg, 660, 170, 380, 190, hx + 40, hy - 30, { kind: 'think', c: SOFT }), I = th.inner;
    const bs = basinG(I, 760, 214); bs._o = '760 180';
    const items = [openBookG(I, 560, 172, .9), heartG(I, 660, 174, 22), bs];
    const b1 = bubble(svg, 470, 110, 220, 60, 300, 192, { t: '等一等再说', s: 26, c: BADL, tc: BADL }), cal = calendarG(svg, 820, 300, 3);
    on(tl, [ch, dk, win], tE - .4, .6); on(tl, cdl, tE - .3, .5); me.show(tl, tE - .3); me.breathe(tl, tE, tSa + 3);
    me.pose(tl, t0, 'sit', .5, { a1: 28, e1: 142, a2: 16, e2: 88, head: 6 }); me.face(tl, t0 + .2, 'look'); POP(tl, th, t0 + .3);
    items.forEach((g, i) => popIn(tl, g, t0 + .9 + i * .6, .4));
    UNPOP(tl, th, tSa - .3); me.pose(tl, tSa - .3, 'sit', .4, { a1: 70, e1: 10, a2: 30, e2: 60, head: 4 }); me.face(tl, tSa - .1, 'neutral');
    POP(tl, b1, tSa + .1); me.talk(tl, tSa + .1, 1); on(tl, cal.g, tSa + .3, .3);
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .25, ease: 'power2.in' }, tSa + .5 + i * .3));
  };

  // ════════ 下一次 ════════
  // ── 第十二章预告：小时候他不爱读书（坐在桌边打哈欠）；大人拿着棍子逼他，他就读；大人一走，他就去玩球；
  //    逼他的人用心也不对（大人心里想的是钱袋）；“但我的天主，你却使之有益于我”——一道光落在书上，他回到桌边坐下来读
  A.next12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPu = OPT(AT, s, 'push', t0 + 1.7), tNp = OPT(AT, s, 'nopush', tPu + 2.2), tWr = OPT(AT, s, 'wrong', tNp + 2), tGo = OPT(AT, s, 'good', tWr + 3.5);
    ground(svg, 40, 960, GY, { a: .34 });
    const SIT = { a1: 40, e1: 70, a2: 34, e2: 76, head: 10 };
    const kid = person(svg, { x: 300, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, SIT); kid.face(tl, 0, 'tired', .01);
    const ch = chair(svg, kid, 300, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 330, 440, top, GY); hide(dk);
    const bk = openBookG(svg, 384, top - 12, .7);
    const ad = person(svg, { x: 560, y: GY, h: 206, op: 0, beard: true, f: -1 }); ad.face(tl, 0, 'frown', .01);
    const rod = rodG(ad.root, 100); ad.hold(rod, 1, 0, 0, -4, 1); hide(rod);
    const ball = ballG(svg, 12), bm = mover(ball, 150, GY - 12);
    const lPu = lab(svg, 400, 412, '逼他，他就读', { s: 24, c: SOFT }), lNp = lab(svg, 400, 412, '不逼，他就不读', { s: 24, c: SOFT });
    const th = bubble(svg, 780, 110, 210, 120, 890, 186, { kind: 'think', c: SOFT }), pu = purseG(th.inner, 780, 112, 1.4); gsap.set(pu, { opacity: 1 });
    const lWr = lab(svg, 640, 412, '逼他的人，用心也不对', { s: 24, c: BADL });
    const lt = glow(svg, 384, 90, 46, { a: .85, rays: 10 }), beam = beamG(svg, 384, 116, top - 10, 120, .14), lGo = lab(svg, 660, 60, '但我的天主，你却使之有益于我', { s: 24, c: GOLD });
    on(tl, [ch, dk], tE - .4, .5); on(tl, bk, tE - .3, .4); kid.show(tl, tE - .3); ad.show(tl, tE - .2); kid.breathe(tl, tE, tGo + 6); ad.breathe(tl, tE, tGo + 6);
    kid.face(tl, t0 + .2, 'yawn'); kid.to(tl, t0 + .3, .5, { head: 22 }); kid.face(tl, t0 + 1.2, 'tired');
    on(tl, rod, tPu - .3, .3); ad.pose(tl, tPu, 'point', .4); ad.face(tl, tPu, 'angry'); kid.to(tl, tPu + .4, .3, { head: 8 }); kid.face(tl, tPu + .5, 'worry'); SHOW(tl, lPu, tPu + .3);
    fadeOut(tl, lPu, tNp - .3, .3); fadeOut(tl, rod, tNp - .2, .3); ad.pose(tl, tNp - .2, 'relax', .3); ad.walk(tl, tNp, 900, 1.4); ad.fade(tl, tNp + 1, 0, .5);
    kid.pose(tl, tNp + .6, 'stand', .4); kid.walk(tl, tNp + 1, 190, .9); on(tl, ball, tNp + 1, .3); kid.face(tl, tNp + 1.2, 'happy'); SHOW(tl, lNp, tNp + .3);
    [0, 1, 2].forEach(i => { bm.to(tl, tNp + 1.9 + i * .8, .4, { y: GY - 70 }, 'power2.out'); bm.to(tl, tNp + 2.3 + i * .8, .4, { y: GY - 12 }, 'power2.in'); });
    fadeOut(tl, lNp, tWr - .3, .3); ad.turn(tl, tWr - .6, -1); ad.fade(tl, tWr - .5, 1, .5); POP(tl, th, tWr + .1); SHOW(tl, lWr, tWr + .2); ad.face(tl, tWr + .3, 'grin');
    UNPOP(tl, th, tGo - .4); fadeOut(tl, lWr, tGo - .4, .3); ad.fade(tl, tGo - .3, 0, .5);
    on(tl, lt, tGo - .2, .8); on(tl, beam, tGo + .1, .8); SHOW(tl, lGo, tGo + .3); sparkle(tl, svg, 384, top - 20, tGo + 1, { r: 22 });
    fadeOut(tl, ball, tGo + .4, .4); kid.walk(tl, tGo + .6, 300, .9); kid.pose(tl, tGo + 1.7, 'sit', .5, { ...SIT, head: 14 }); kid.face(tl, tGo + 2.1, 'content');
  };

  window.FIG18H = { churchG, crossMk, saltG, grains, fishG, bowlG, bowlH, lumpG, statueG, potG, wheelG, spinIt, seaG, bob, ivG, dropG, bandG, domeG, roadP, slateG, beamG, ropeG, waveG, panelG, at_ };
})();
