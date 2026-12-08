// 第十八讲（卷一第十三章上 · 只知哭狄多，而不知哭自己）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13.js（window.FIG13H）、fig16.js（window.FIG16H）、fig17.js（window.FIG17H）、fig18.js（window.FIG18H）的画法；
// 挂到 window.ANIMS 上，场景表 self20_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊：只画成光（glow）。“从神那里拉走”“离开神”“在神面前忧愁”都画成光；
// 圣经和历史里的人（奥古斯丁、味吉尔、以色列人）和比方里的人照常画成人。
// 《埃涅依斯》只当成奥古斯丁读的那本书里的故事来画（画在一卷书的框里），书里的神明不画。
// 例子都是真实的事（圣经、历史、日常生活），不用神话。字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面。
(function () {
  const { mk, text, SHOW, GOLD, grad } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, haha, zzz, rgba, base, OPT, desk, chair, DROP, WARM, pen } = window.FIG;
  const { hide, fadeOut, lab, X, OK, QM, mover, crown, heartG, bibleG } = window.FIG13H;
  const { schoolG, screenG, sofaG, fireG, flicker, crowdG, heartGold, heartStone, heartEmpty, tEnter, P, on, drawOn, steam, winMoon } = window.FIG16H;
  const { purseG, coinG, scrollG, bookG, openBookG, scaleG, wheatG, sackG, chainG, cloudG, wavesG, pulse, podiumG, arrowP, held, popIn, sw } = window.FIG17H;
  const { seaG, bob, dropG, beamG, ropeG, panelG, slateG, lumpG, bowlG, roadP, at_ } = window.FIG18H;
  const A = window.ANIMS;
  const COOL = '#c9d6ea', BADL = '#f0b4a0', LIGHT = '#f2e3c2', SOFT = '#b5aa96', GREEN = '#9fd39a', WOOD = '#bfae92', STONE = '#9aa3a6', SAND = '#d9c9a8';
  const WATER = '#a9cdea', CLAY = '#c9926a', SEA = '#9fb8d6', DARK = 'rgba(8,8,10,.92)';
  const SIT = { a1: 40, e1: 70, a2: 34, e2: 76, head: 10 };            // 坐在桌边，手放在桌上
  const READ = { a1: 54, e1: 80, a2: 46, e2: 86, head: 18 };           // 两手捧着书，低头看

  // ── 小东西 ──
  // 一滴眼泪（中心 (x, y)、大小 r）：fill 为 false 时只画一个空的轮廓（“一滴也没有”）
  const tearG = (par, x, y, r = 12, o = {}) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: DROP(x, y, r), fill: o.fill === false ? 'none' : rgba(o.c || WATER, .55), stroke: o.c || WATER, 'stroke-width': 2.2, 'stroke-dasharray': o.fill === false ? '5 5' : 'none' }, g); g._o = `${x} ${y}`; return g; };
  // 落下：e 从原处往下掉 dy，掉完淡掉
  const fall = (tl, e, t, dy, d = .7) => { tl.set(e, { opacity: 1, y: 0 }, t); tl.to(e, { y: dy, duration: d, ease: 'power2.in' }, t); tl.to(e, { opacity: 0, duration: .2 }, t + d - .05); };
  // 一条船（侧面：船底中心 (x, y)）：heads 是船上几个人头
  const shipG = (par, x, y, s = 1, n = 3) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 46 * s},${y - 14 * s} L${x + 46 * s},${y - 14 * s} L${x + 34 * s},${y} L${x - 34 * s},${y} Z`, fill: 'rgba(191,174,146,.3)', stroke: WOOD, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x},${y - 14 * s} L${x},${y - 70 * s}`, { c: WOOD, w: 2.4 });
    mk('path', { d: `M${x + 2 * s},${y - 66 * s} Q${x + 30 * s},${y - 44 * s} ${x + 2 * s},${y - 20 * s} Z`, fill: 'rgba(242,227,194,.22)', stroke: LIGHT, 'stroke-width': 2 }, g);
    for (let i = 0; i < n; i++) mk('circle', { cx: x - 30 * s + i * 13 * s, cy: y - 22 * s, r: 5 * s, fill: 'rgba(10,10,14,.8)', stroke: LIGHT, 'stroke-width': 1.8 }, g);
    g._o = `${x} ${y}`; return g; };
  // 城墙和塔楼（特洛伊城：底边中心 x、地面 gy）
  const wallsG = (par, x, gy, w = 200, h = 90) => { const g = mk('g', { opacity: 0 }, par), x0 = x - w / 2, x1 = x + w / 2;
    let d = `M${x0},${gy} L${x0},${gy - h - 30} L${x0 + 34},${gy - h - 30} L${x0 + 34},${gy - h}`;
    for (let k = x0 + 34; k < x1 - 34; k += 16) d += ` L${k + 8},${gy - h} L${k + 8},${gy - h - 10} L${k + 16},${gy - h - 10} L${k + 16},${gy - h}`;
    d += ` L${x1 - 34},${gy - h} L${x1 - 34},${gy - h - 30} L${x1},${gy - h - 30} L${x1},${gy} Z`;
    mk('path', { d, fill: 'rgba(30,26,22,.7)', stroke: SAND, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
    mk('path', { d: `M${x - 20},${gy} L${x - 20},${gy - 40} A20,20 0 0 1 ${x + 20},${gy - 40} L${x + 20},${gy} Z`, fill: 'rgba(8,8,10,.9)', stroke: SAND, 'stroke-width': 2 }, g);
    return g; };
  // 木马（底边中心 x、地面 gy）
  const horseG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 40 * s, y: gy - 62 * s, width: 70 * s, height: 30 * s, rx: 8 * s, fill: 'rgba(191,150,100,.3)', stroke: '#c9a46a', 'stroke-width': 2.4 }, g);
    P(g, `M${x + 24 * s},${gy - 58 * s} L${x + 38 * s},${gy - 92 * s} L${x + 54 * s},${gy - 86 * s} L${x + 50 * s},${gy - 74 * s} L${x + 32 * s},${gy - 56 * s} M${x - 30 * s},${gy - 32 * s} L${x - 30 * s},${gy - 12 * s} M${x + 20 * s},${gy - 32 * s} L${x + 20 * s},${gy - 12 * s} M${x - 40 * s},${gy - 58 * s} q-12,8 -10,22`, { c: '#c9a46a', w: 2.4 });
    P(g, `M${x - 48 * s},${gy - 12 * s} L${x + 38 * s},${gy - 12 * s}`, { c: WOOD, w: 2.6 });
    [-34, 26].forEach(dx => mk('circle', { cx: x + dx * s, cy: gy - 6 * s, r: 6 * s, fill: DARK, stroke: WOOD, 'stroke-width': 2 }, g));
    g._o = `${x} ${gy}`; return g; };
  // 一把剑（剑柄在 (x, y)，往 rot 的方向伸出）
  const swordG = (par, x, y, L = 70, rot = 0) => { const g = mk('g', { opacity: 0, transform: `rotate(${rot} ${x} ${y})` }, par);
    P(g, `M${x},${y} L${x + L},${y} M${x + 8},${y - 9} L${x + 8},${y + 9}`, { c: '#dfe6ee', w: 3 }); P(g, `M${x - 12},${y} L${x},${y}`, { c: '#c9a46a', w: 4 }); g._o = `${x} ${y}`; return g; };
  // 一面写着字的小石板（中心 (x, y)）：字用 chalk 写
  const chalkG = (par, x, y, lines, o = {}) => { const g = mk('g', { opacity: 0 }, par), w = o.w || 150, h = o.h || 100;
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 6, fill: 'rgba(22,32,28,.88)', stroke: WOOD, 'stroke-width': 3 }, g);
    const ts = lines.map((t, i) => { const e = text(g, x, y - h / 2 + (i + 1) * h / (lines.length + 1) + 8, t, { s: o.s || 24, c: '#e8eee6', font: o.font || 'Cormorant Garamond', wt: 500, ls: '0.12em' }); if (o.hideText) gsap.set(e, { opacity: 0 }); return e; });
    g._o = `${x} ${y}`; g.ts = ts; return g; };
  // 算盘（中心 (x, y)）
  const abacusG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par), w = 90 * s, h = 60 * s;
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 4, fill: 'rgba(30,24,20,.6)', stroke: WOOD, 'stroke-width': 2.4 }, g);
    for (let r = 0; r < 4; r++) { const yy = y - h / 2 + (r + 1) * h / 5; P(g, `M${x - w / 2},${yy} L${x + w / 2},${yy}`, { c: 'rgba(191,174,146,.6)', w: 1.4 });
      for (let k = 0; k < 4; k++) mk('circle', { cx: x - w / 2 + 12 * s + k * 9 * s + (r % 2) * 20 * s, cy: yy, r: 3.6 * s, fill: '#d9b87c' }, g); }
    g._o = `${x} ${y}`; return g; };
  // 一卷长长的诗（竖着展开：上端中心 (x, y)，长 L）
  const longScrollG = (par, x, y, w = 70, L = 150) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y, width: w, height: L, fill: 'rgba(242,227,194,.14)', stroke: LIGHT, 'stroke-width': 2 }, g);
    for (let i = 0; i < Math.floor((L - 16) / 12); i++) P(g, `M${x - w / 2 + 9},${y + 14 + i * 12} L${x + w / 2 - 9 - (i % 3) * 8},${y + 14 + i * 12}`, { c: 'rgba(242,227,194,.5)', w: 1.4 });
    mk('rect', { x: x - w / 2 - 6, y: y - 6, width: w + 12, height: 10, rx: 5, fill: 'rgba(191,174,146,.5)', stroke: WOOD, 'stroke-width': 2 }, g);
    mk('rect', { x: x - w / 2 - 6, y: y + L - 4, width: w + 12, height: 10, rx: 5, fill: 'rgba(191,174,146,.5)', stroke: WOOD, 'stroke-width': 2 }, g);
    g._o = `${x} ${y}`; return g; };
  // 一个往右走的弯曲小路径上的点（二次贝塞尔）：沿路走用
  const bez = (p0, p1, p2, u) => [(1 - u) * (1 - u) * p0[0] + 2 * (1 - u) * u * p1[0] + u * u * p2[0], (1 - u) * (1 - u) * p0[1] + 2 * (1 - u) * u * p1[1] + u * u * p2[1]];
  const along = (tl, g, t, d, p0, p1, p2, ease = 'sine.inOut') => { const st = { u: 0 }, [ox, oy] = g._o.split(' ').map(Number);
    tl.fromTo(st, { u: 0 }, { u: 1, duration: d, ease, immediateRender: false, onUpdate: () => { const [x, y] = bez(p0, p1, p2, st.u); gsap.set(g, { x: x - ox, y: y - oy }); } }, t); };
  // 一簇香菜（碗口中心 (x, y)）
  const herbG = (par, x, y) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 34},${y} Q${x},${y + 34} ${x + 34},${y} Z`, fill: 'rgba(230,200,150,.2)', stroke: SAND, 'stroke-width': 2.2 }, g);
    [[-16, -10], [0, -16], [15, -9], [-6, -4], [9, -2]].forEach(([dx, dy]) => { const cx = x + dx, cy = y + dy;
      mk('path', { d: `M${cx},${cy + 8} q-9,-6 -6,-14 q6,-2 8,6 q2,-9 9,-8 q2,8 -6,13 Z`, fill: 'rgba(159,211,154,.4)', stroke: GREEN, 'stroke-width': 1.6 }, g); });
    g._o = `${x} ${y}`; return g; };
  // 电视（屏幕中心 (x, y)，宽高 w、h；下面一个座）：scr 是屏幕里的东西（裁在屏幕里），lit 是屏幕的光
  let TVN = 0;
  const tvG = (par, x, y, w = 220, h = 140) => { const svg = par.ownerSVGElement || par, defs = svg.querySelector('defs'), id = 'tv20_' + (svg._uid || 0) + '_' + (++TVN);
    const cp = mk('clipPath', { id }, defs); mk('rect', { x: x - w / 2 + 6, y: y - h / 2 + 6, width: w - 12, height: h - 12, rx: 4 }, cp);
    const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 8, fill: 'rgba(10,12,18,.92)', stroke: COOL, 'stroke-width': 2.6 }, g);
    const lit = mk('rect', { x: x - w / 2 + 6, y: y - h / 2 + 6, width: w - 12, height: h - 12, rx: 4, fill: 'rgba(159,198,255,.16)', opacity: 0 }, g);
    P(g, `M${x - 26},${y + h / 2} L${x - 36},${y + h / 2 + 22} M${x + 26},${y + h / 2} L${x + 36},${y + h / 2 + 22} M${x - 50},${y + h / 2 + 22} L${x + 50},${y + h / 2 + 22}`, { c: COOL, w: 2.4 });
    const scr = mk('g', { 'clip-path': `url(#${id})` }, g); return { g, lit, scr }; };
  // 一只狗（侧面：脚底中心 x、地面 gy）；lie() 让它趴下
  const dogG = (par, x, gy, s = 1, c = SAND) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - 26 * s},${gy - 30 * s} Q${x},${gy - 38 * s} ${x + 22 * s},${gy - 30 * s} M${x - 22 * s},${gy - 30 * s} L${x - 26 * s},${gy} M${x - 12 * s},${gy - 30 * s} L${x - 10 * s},${gy} M${x + 12 * s},${gy - 30 * s} L${x + 10 * s},${gy} M${x + 20 * s},${gy - 30 * s} L${x + 24 * s},${gy} M${x - 26 * s},${gy - 30 * s} q-12,-4 -14,-16`, { c, w: 3 * s });
    mk('circle', { cx: x + 30 * s, cy: gy - 40 * s, r: 9 * s, fill: DARK, stroke: c, 'stroke-width': 3 * s }, g);
    P(g, `M${x + 26 * s},${gy - 48 * s} l-4,-8 l8,4`, { c, w: 2.4 * s }); g._o = `${x} ${gy}`; return g; };
  // 风：一道弯弯的线（用 drawOn 画出来，再往右飘走）
  const windP = (par, x, y, L = 300, amp = 18) => P(par, `M${x},${y} C${x + L * .3},${y - amp} ${x + L * .5},${y + amp} ${x + L * .7},${y} S${x + L * .95},${y - amp} ${x + L},${y - amp * .4}`, { c: 'rgba(201,214,234,.7)', w: 2.4, op: 0 });
  // 一片随风飘的叶子 / 一缕轻烟（中心 (x, y)）
  const leafG = (par, x, y, c = GREEN) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 10},${y} Q${x},${y - 10} ${x + 10},${y} Q${x},${y + 10} ${x - 10},${y} Z`, fill: rgba(c, .3), stroke: c, 'stroke-width': 1.8 }, g); g._o = `${x} ${y}`; return g; };
  // 一块砖（中心 (x, y)，上面写字）
  const brickG = (par, x, y, t, w = 96, h = 40) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 3, fill: 'rgba(201,146,106,.22)', stroke: CLAY, 'stroke-width': 2.2 }, g);
    text(g, x, y + 8, t, { s: 22, c: '#f2dcc6', font: 'LXGW WenKai', wt: 400, ls: '0.1em' }); g._o = `${x} ${y}`; return g; };
  // 一面立着的镜子（底边中心 x、地面 gy）：inner 是镜子里的东西（裁在镜面里）
  let MRN = 0;
  const mirrorG = (par, x, gy, w = 120, h = 200) => { const svg = par.ownerSVGElement || par, defs = svg.querySelector('defs'), id = 'mr20_' + (svg._uid || 0) + '_' + (++MRN), cy = gy - 30 - h / 2;
    const cp = mk('clipPath', { id }, defs); mk('ellipse', { cx: x, cy, rx: w / 2 - 6, ry: h / 2 - 6 }, cp);
    const g = mk('g', { opacity: 0 }, par);
    mk('ellipse', { cx: x, cy, rx: w / 2, ry: h / 2, fill: 'rgba(160,180,200,.12)', stroke: '#d9b87c', 'stroke-width': 3.4 }, g);
    P(g, `M${x},${cy + h / 2} L${x},${gy} M${x - 30},${gy} L${x + 30},${gy}`, { c: '#d9b87c', w: 3 });
    const inner = mk('g', { 'clip-path': `url(#${id})` }, g); return { g, inner, cy }; };
  // 金牛犊（站在台座上：底边中心 x、地面 gy）
  const calfG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par), top = gy - 40 * s;
    mk('rect', { x: x - 50 * s, y: top, width: 100 * s, height: 40 * s, rx: 3, fill: 'rgba(170,150,110,.2)', stroke: SAND, 'stroke-width': 2.4 }, g);
    mk('path', { d: `M${x - 34 * s},${top - 28 * s} Q${x - 30 * s},${top - 50 * s} ${x},${top - 48 * s} Q${x + 24 * s},${top - 48 * s} ${x + 30 * s},${top - 36 * s} L${x + 30 * s},${top - 26 * s} Q${x},${top - 20 * s} ${x - 34 * s},${top - 28 * s} Z`, fill: 'rgba(243,211,140,.35)', stroke: GOLD, 'stroke-width': 2.6 }, g);
    P(g, `M${x - 28 * s},${top - 26 * s} L${x - 30 * s},${top} M${x - 14 * s},${top - 24 * s} L${x - 12 * s},${top} M${x + 12 * s},${top - 24 * s} L${x + 12 * s},${top} M${x + 26 * s},${top - 26 * s} L${x + 28 * s},${top}`, { c: GOLD, w: 3 });
    mk('circle', { cx: x + 38 * s, cy: top - 48 * s, r: 11 * s, fill: 'rgba(243,211,140,.35)', stroke: GOLD, 'stroke-width': 2.6 }, g);
    P(g, `M${x + 32 * s},${top - 58 * s} q-4,-10 -12,-10 M${x + 44 * s},${top - 58 * s} q4,-10 12,-10`, { c: GOLD, w: 2.4 });
    g._o = `${x} ${top - 30 * s}`; return g; };
  // 戒指（中心 (x, y)、半径 r）：两半（L、R），裂开时各自往两边挪
  const ringG = (par, x, y, r = 34) => { const g = mk('g', { opacity: 0 }, par), L = mk('g', {}, g), R = mk('g', {}, g);
    P(L, `M${x},${y - r} A${r},${r} 0 0 0 ${x},${y + r}`, { c: GOLD, w: 6 }); P(R, `M${x},${y - r} A${r},${r} 0 0 1 ${x},${y + r}`, { c: GOLD, w: 6 });
    mk('path', { d: `M${x - 9},${y - r - 4} L${x},${y - r - 16} L${x + 9},${y - r - 4} Z`, fill: 'rgba(201,214,234,.5)', stroke: COOL, 'stroke-width': 2 }, R);
    g.L = L; g.R = R; g._o = `${x} ${y}`; return g; };
  // 一个人头的侧影（想法：中心 (x, y)，半径 r）
  const headSideG = (par, x, y, r = 56) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - r * .2},${y + r * 1.1} L${x - r * .2},${y + r * .7} Q${x - r * 1.05},${y + r * .4} ${x - r},${y - r * .25} Q${x - r * .8},${y - r * 1.05} ${x},${y - r} Q${x + r * .9},${y - r * .9} ${x + r * .9},${y - r * .1} L${x + r * 1.12},${y + r * .22} L${x + r * .88},${y + r * .32} L${x + r * .9},${y + r * .6} Q${x + r * .6},${y + r * .8} ${x + r * .3},${y + r * .7} L${x + r * .3},${y + r * 1.1}`, fill: 'rgba(16,15,14,.55)', stroke: LIGHT, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
    g._o = `${x} ${y}`; return g; };
  // 一块面包（中心 (x, y)）
  const breadG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 30 * s},${y + 10 * s} Q${x - 34 * s},${y - 14 * s} ${x},${y - 16 * s} Q${x + 34 * s},${y - 14 * s} ${x + 30 * s},${y + 10 * s} Z`, fill: 'rgba(217,170,110,.35)', stroke: '#e3b57a', 'stroke-width': 2.4 }, g);
    P(g, `M${x - 14 * s},${y - 8 * s} l6,10 M${x},${y - 10 * s} l6,10 M${x + 14 * s},${y - 8 * s} l6,10`, { c: '#e3b57a', w: 1.8 }); g._o = `${x} ${y}`; return g; };
  // 一道裂纹（从 (x, y) 往下，n 折）
  const crackP = (par, x, y, n = 5, step = 14, c = BADL) => { let d = `M${x},${y}`; for (let i = 0; i < n; i++) d += ` l${i % 2 ? -7 : 8},${step}`;
    return mk('path', { d, fill: 'none', stroke: c, 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, opacity: 0 }, par); };   // 能描出来（drawOn）
  // 一行文字标签（小字、等说到时出来）：lab 的简写
  const L = (svg, x, y, t, c = SOFT, s = 24) => lab(svg, x, y, t, { s, c });
  // 场景开始时一起亮出来
  const enter = (tl, els, t, d = .6) => on(tl, els, t - .4, d);

  // ════════ 开头 ════════
  // ── 上一次（第十二章）：左边小奥古斯丁坐在桌边，把书推开（不爱读书）；大人拿着棍子逼他读；大人心里想的是钱袋和桂冠（钱和名声）；
  //    “但我的天主，你却使之有益于我”——一道光落在书上，他安静地读。右边一颗心，外面缠上一圈刺：失了次序的心，就是它自己的惩罚
  A.recap12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKi = OPT(AT, s, 'kid', t0 + 2.2), tPu = OPT(AT, s, 'push', tKi + 1.8), tMo = OPT(AT, s, 'motive', tPu + 1.8), tMn = OPT(AT, s, 'money', tMo + 2.2),
      tGo = OPT(AT, s, 'god', tMn + 2.8), tFa = OPT(AT, s, 'famous', tGo + 4.4), tHe = OPT(AT, s, 'heart', tFa + 7.6), tDo = OPT(AT, s, 'done', tHe + 2);
    ground(svg, 40, 640, GY, { a: .34 });
    const kid = person(svg, { x: 190, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, SIT); kid.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, kid, 190, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 220, 330, top, GY); hide(dk);
    const bk = openBookG(svg, 276, top - 12, .7), bkm = mover(bk, 0, 0);
    const ad = person(svg, { x: 440, y: GY, h: 206, op: 0, beard: true, f: -1 }); ad.face(tl, 0, 'neutral', .01);
    const rod = window.FIG16H.rodG(ad.root, 100); ad.hold(rod, 1, 0, 0, -4, 1); hide(rod);
    const th = bubble(svg, 560, 100, 190, 100, 470, 170, { kind: 'think', c: SOFT }), pu = purseG(th.inner, 530, 104, 1.2), cr = crown(th.inner, 596, 104, .9, { op: 1 }); gsap.set(pu, { opacity: 1 });
    const l1 = L(svg, 190, 412, '不爱读书'), l2 = L(svg, 440, 412, '大人逼着他读'), l3 = L(svg, 560, 176, '钱和名声', BADL);
    const lt = glow(svg, 276, 60, 46, { a: .85, rays: 10 }), beam = beamG(svg, 276, 84, top - 10, 120, .14);
    const ht = heartG(svg, 830, 200, 62), thorn = mk('g', { opacity: 0 }, svg); let dd = '';
    for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, b = (i + .5) / 20 * Math.PI * 2; dd += `${i ? ' L' : 'M'}${(830 + 96 * Math.cos(a)).toFixed(1)},${(210 + 90 * Math.sin(a)).toFixed(1)} L${(830 + 112 * Math.cos(b)).toFixed(1)},${(210 + 106 * Math.sin(b)).toFixed(1)}`; }
    P(thorn, dd + ' Z', { c: '#a08868', w: 2.4 }); at_(thorn, 830, 210);
    const arr = [0, 1, 2].map(i => arrowP(svg, 790 + i * 30, 150 + i * 20, 860 - i * 24, 250 - i * 10, { c: BADL, w: 2 })); hide(...arr);
    on(tl, [ch, dk], tE - .4, .5); on(tl, bk, tE - .3, .4); kid.show(tl, tE - .3); ad.show(tl, tE - .2); kid.breathe(tl, tE, tDo + 6); ad.breathe(tl, tE, tDo + 6);
    kid.face(tl, tKi + .1, 'frown'); kid.pose(tl, tKi + .2, { a1: 70, e1: 10 }, .4); bkm.to(tl, tKi + .4, .4, { x: 40 }, 'power2.out'); kid.to(tl, tKi + .7, .4, { head: -6 }); SHOW(tl, l1, tKi + .4);
    on(tl, rod, tPu - .3, .3); ad.pose(tl, tPu, 'point', .4); ad.face(tl, tPu, 'angry'); bkm.to(tl, tPu + .6, .4, { x: 0 }); kid.pose(tl, tPu + .6, SIT, .4); kid.face(tl, tPu + .7, 'worry'); SHOW(tl, l2, tPu + .2);
    POP(tl, th, tMo + .2); ad.face(tl, tMo + .4, 'grin'); SHOW(tl, l3, tMn + .2);
    UNPOP(tl, th, tGo - .4); fadeOut(tl, [l1, l2, l3], tGo - .4, .3); fadeOut(tl, rod, tGo - .3, .3); ad.pose(tl, tGo - .3, 'relax', .4); ad.fade(tl, tGo, .3, .6);
    on(tl, lt, tGo, .8); on(tl, beam, tGo + .2, .8); kid.to(tl, tGo + .6, .5, { head: 18 }); kid.face(tl, tGo + .8, 'content'); sparkle(tl, svg, 276, top - 24, tGo + 1, { r: 24 });
    on(tl, ht, tFa + .3, .7); tl.to(ht, { scale: 1.06, svgOrigin: '830 200', duration: .8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tFa + 1);
    arr.forEach((a, i) => drawOn(tl, a, tHe + .2 + i * .25, .5)); popIn(tl, thorn, tHe + .9, .6);
    tl.to(thorn, { scale: .9, svgOrigin: '830 210', duration: .5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tDo); tl.to(ht, { opacity: .55, duration: 1 }, tDo);
  };

  // ── 今天（第十三章）：一个孩子在中间；左边一本希腊文的书（他讨厌），右边一卷故事（他喜欢），他哭了；
  //    下面一条二十格的长条（第十三章二十句）：分成两半，今天先读前十一格
  A.today13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 300, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHa = OPT(AT, s, 'hate', t0 + 4), tLi = OPT(AT, s, 'like', tHa + 2.2), tCr = OPT(AT, s, 'cry', tLi + 1.7), tTw = OPT(AT, s, 'two', tCr + 1.4), tFi = OPT(AT, s, 'first', tTw + 2.9);
    ground(svg, 180, 820, GY, { a: .3 });
    const kid = person(svg, { x: 500, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const gk = chalkG(svg, 300, 200, ['Α Β Γ Δ'], { w: 150, h: 70, s: 28 }), sc = scrollG(svg, 700, 200, 96, 62);
    const l1 = L(svg, 300, 120, '讨厌什么书'), l2 = L(svg, 700, 120, '喜欢什么书'), l3 = L(svg, 500, 120, '为什么而哭', COOL);
    const x1 = at_(X(svg, 360, 180, 34), 360, 168);
    const segs = []; for (let i = 0; i < 20; i++) { const r = mk('rect', { x: 230 + i * 27, y: 340, width: 23, height: 22, rx: 3, fill: 'rgba(217,201,168,.12)', stroke: 'rgba(217,201,168,.5)', 'stroke-width': 1.6, opacity: 0 }, svg); segs.push(r); }
    const cut = P(svg, 'M527,330 L527,372', { c: LIGHT, w: 2.4, op: 0 }), l4 = L(svg, 500, 408, '分两次讲'), l5 = L(svg, 375, 408, '今天：前十一句', GOLD);
    kid.show(tl, tE - .3); on(tl, [gk, sc], tE - .2, .5); kid.breathe(tl, tE, tFi + 6);
    kid.turn(tl, tHa, -1); kid.face(tl, tHa + .2, 'frown'); kid.pose(tl, tHa + .3, { a1: 60, e1: 10 }, .4); popIn(tl, x1, tHa + .6, .4); SHOW(tl, l1, tHa + .2);
    kid.pose(tl, tLi, 'relax', .3); kid.turn(tl, tLi + .1, 1); kid.face(tl, tLi + .3, 'happy'); hearts(tl, svg, 700, 150, tLi + .5, 3, { s: 10 }); SHOW(tl, l2, tLi + .2);
    kid.face(tl, tCr, 'cry'); kid.tears(tl, tCr + .2, 2); kid.to(tl, tCr + .1, .4, { head: 14 }); SHOW(tl, l3, tCr + .2);
    segs.forEach((r, i) => tl.to(r, { opacity: 1, duration: .25 }, tTw + i * .05)); on(tl, cut, tTw + 1.2, .4); SHOW(tl, l4, tTw + 1);
    segs.slice(0, 11).forEach((r, i) => tl.to(r, { attr: { fill: 'rgba(243,211,140,.42)', stroke: GOLD }, duration: .3 }, tFi + i * .08)); fadeOut(tl, l4, tFi - .2, .3); SHOW(tl, l5, tFi + .2);
    kid.face(tl, tFi + .3, 'look'); kid.to(tl, tFi + .3, .4, { head: 0 });
  };

  // ── 他读的那个故事：先是罗马诗人味吉尔在一卷长诗上写字（《埃涅依斯》）；然后这卷书展开成一幅“故事图”——
  //    右边特洛伊城，木马进城，一把火烧了；埃涅阿斯带着几个人坐船逃出来，在海上漂，漂到左下的迦太基；
  //    迦太基的女王狄多爱上了他（心）；一支箭头指向左上的意大利，船又开走了；狄多跪下哭，旁边一把剑，她慢慢淡下去（不画血）。
  //    书里的神明不画（“神明命令他离开”只画成指向意大利的箭头）
  A.aeneid13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tPo = OPT(AT, s, 'poet', t0 + 3), tEp = OPT(AT, s, 'epic', tPo + 2.5), tHe = OPT(AT, s, 'hero', tEp + 4), tTr = OPT(AT, s, 'troy', tHe + 4.6), tFi = OPT(AT, s, 'fire', tTr + 2.6),
      tFl = OPT(AT, s, 'flee', tFi + 2.4), tSe = OPT(AT, s, 'sea', tFl + 2.3), tCa = OPT(AT, s, 'carthage', tSe + 2), tDi = OPT(AT, s, 'dido', tCa + 1.7), tLo = OPT(AT, s, 'love', tDi + 2),
      tOr = OPT(AT, s, 'order', tLo + 1.3), tIt = OPT(AT, s, 'italy', tOr + 3.5), tGo = OPT(AT, s, 'go', tIt + 2), tGr = OPT(AT, s, 'grief', tGo + 1.3), tSw = OPT(AT, s, 'sword', tGr + 1.5);
    // 一、诗人和他的长诗
    const vg = person(svg, { x: 360, y: 370, h: 200, op: 0 }); vg.face(tl, 0, 'content', .01); vg.pose(tl, 0, { a1: 58, e1: 40, a2: 30, e2: 60, head: 14 }, .01);
    const ls = longScrollG(svg, 560, 120, 140, 230), quill = P(svg, 'M470,240 l40,-46', { c: LIGHT, w: 2.4, op: 0 });
    const lP = L(svg, 360, 140, '罗马诗人 味吉尔', LIGHT, 26), lE = text(svg, 560, 104, '《埃涅依斯》', { s: 28, c: GOLD, font: 'LXGW WenKai', wt: 400, ls: '0.08em' }); gsap.set(lE, { opacity: 0 });
    vg.show(tl, tE - .3); on(tl, ls, tE - .2, .6); vg.breathe(tl, tE, tHe + 1);
    SHOW(tl, lP, tPo + .2); vg.gesture(tl, tPo + .4, 2.6, .6); SHOW(tl, lE, OPT(AT, s, 'name', tEp + 2.9) + .1);
    // 二、展开成故事图
    fadeOut(tl, [lP, ls, quill], tHe - .3, .5); vg.fade(tl, tHe - .3, 0, .5); tl.to(lE, { y: -60, scale: .8, svgOrigin: '560 104', duration: .7, ease: 'power2.inOut' }, tHe - .2);
    const fr = panelG(svg, 500, 222, 940, 360); tl.to(fr, { opacity: 1, duration: .6 }, tHe - .3);
    const sea = seaG(svg, 330, 790, 312, 3, SEA); tl.to(sea.g, { opacity: .9, duration: .8 }, tHe);
    bob(tl, sea.ws, tHe + .4, tSw + 2, 5);
    const troy = wallsG(svg, 830, 300, 180, 80), lT = L(svg, 830, 330, '特洛伊', SAND, 22);
    const aen = person(svg, { x: 740, y: 300, h: 110, op: 0, hair: true }); aen.face(tl, 0, 'neutral', .01); const acr = crown(aen.root, 0, -aen.H * .95, .45, { op: 1 }); hide(acr);
    on(tl, troy, tHe + .2, .6); aen.show(tl, tHe + .5); SHOW(tl, lT, OPT(AT, s, 'troyw', tHe + 2) + .1); on(tl, acr, tHe + 1.4, .4); aen.breathe(tl, tHe, tFl + 1);
    const hs = horseG(svg, 650, 300, .8), hm = mover(hs, 0, 0), lH = L(svg, 640, 166, '木马计', SAND, 22);
    const tHo = OPT(AT, s, 'horse', tTr + 1.9); on(tl, hs, tTr, .5); SHOW(tl, lH, tHo + .1); hm.to(tl, tTr + .8, 1.4, { x: 170 }, 'power1.inOut'); tl.to(hs, { opacity: 0, duration: .4 }, Math.max(tTr + 2, tHo + 1.1));
    aen.walk(tl, tTr + .3, 700, .8);
    const fire = fireG(svg, 830, 220, 9, 180, 90); on(tl, fire.g, tFi, .5); flicker(tl, fire, tFi, tSw + 2); aen.face(tl, tFi + .2, 'wow');
    const sh = shipG(svg, 700, 318, .8); on(tl, sh, tFl - .2, .4); aen.fade(tl, tFl + .2, 0, .4);
    along(tl, sh, tFl + .4, tCa - tFl, [700, 318], [560, 350], [400, 330]);
    tl.to(sh, { rotation: 4, svgOrigin: '700 318', duration: .6, yoyo: true, repeat: Math.max(1, Math.round((tCa - tSe) / .6)), ease: 'sine.inOut' }, tSe);
    const lS = L(svg, 560, 386, '在海上漂流', COOL, 22); SHOW(tl, lS, tSe + .2);
    const cart = schoolG(svg, 190, 322, 150, 110), lC = L(svg, 190, 350, '迦太基（北非）', SAND, 22); on(tl, cart, tCa - .3, .6); SHOW(tl, lC, OPT(AT, s, 'cname', tCa + 1.5) + .1); fadeOut(tl, lS, tCa, .4);
    const dido = person(svg, { x: 300, y: 320, h: 120, op: 0, dress: true, f: 1 }); dido.face(tl, 0, 'neutral', .01); const dcr = crown(dido.root, 0, -dido.H * .95, .5, { op: 1 });
    const aen2 = person(svg, { x: 380, y: 320, h: 116, op: 0, hair: true, f: -1 }); aen2.face(tl, 0, 'neutral', .01);
    dido.show(tl, tDi - .2); aen2.show(tl, tDi); const lD = L(svg, 300, 170, '女王 狄多', LIGHT, 22); SHOW(tl, lD, tDi + .3); dido.breathe(tl, tDi, tSw + 2); aen2.breathe(tl, tDi, tGo + 1);
    dido.face(tl, tLo, 'smile'); hearts(tl, svg, 340, 200, tLo + .2, 3, { s: 10 });
    const it = mk('g', { opacity: 0 }, svg); P(it, 'M200,110 L230,80 L260,110 L260,140 L200,140 Z', { c: SAND, w: 2.2, fill: 'rgba(217,201,168,.12)' });
    const ar = arrowP(svg, 420, 280, 270, 120, { c: GOLD, w: 2.6 }); const lI = L(svg, 230, 62, '去意大利', GOLD, 22);
    drawOn(tl, ar, tOr + .3, 1); aen2.turn(tl, tOr + .6, 1); aen2.face(tl, tOr + .6, 'look'); on(tl, it, tIt - .2, .5); SHOW(tl, lI, tIt + .1);
    aen2.walk(tl, tGo, 420, .6); aen2.fade(tl, tGo + .5, 0, .4);
    tl.to(sh, { scaleX: -1, svgOrigin: '700 318', duration: .01 }, tGo + .6); along(tl, sh, tGo + .7, 2.2, [400, 330], [360, 200], [270, 150], 'power1.in'); tl.to(sh, { opacity: 0, duration: .5 }, tGo + 2.6);
    dido.pose(tl, tGo + .3, 'reach', .5); dido.face(tl, tGo + .4, 'sad');
    dido.pose(tl, tGr, 'kneel', .7); dido.face(tl, tGr + .2, 'cry'); dido.tears(tl, tGr + .4, 1.6); fadeOut(tl, [lD, lI], tGr, .4);
    const sw = swordG(svg, 262, 318, 60, -10); on(tl, sw, tSw - .1, .4); sparkle(tl, svg, 300, 312, tSw + .1, { r: 16, c: '#dfe6ee' });
    dido.fade(tl, tSw + .4, .3, 1.4); tl.to(dcr, { opacity: .4, duration: 1 }, tSw + .4);
  };

  // ── 这部诗是罗马学校里的必读课文：文法先生站着念一卷诗，几个学生坐在长凳上听；小奥古斯丁读到这里，哭了
  A.class13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKi = OPT(AT, s, 'kid', t0 + 3.9), tCr = OPT(AT, s, 'cry', tKi + 1.8);
    ground(svg, 60, 940, GY, { a: .34 });
    const sch = schoolG(svg, 500, GY, 760, 300);
    const te = person(svg, { x: 250, y: GY, h: 206, op: 0, beard: true }); te.face(tl, 0, 'talk', .01); te.pose(tl, 0, { a1: 70, e1: 40, a2: 60, e2: 46, head: 8 }, .01);
    const sc = scrollG(svg, 330, 226, 70, 46);
    const bench = P(svg, 'M450,330 L900,330 M470,330 L470,380 M880,330 L880,380', { c: WOOD, w: 3, op: 0 });
    const kids = [520, 640, 780].map((x, i) => { const k = person(svg, { x, y: GY, h: 128, op: 0, kind: 'child', hair: i === 1, f: -1 }); k.pose(tl, 0, 'sit', .01, { a1: 30, e1: 60, a2: 24, e2: 66 }); k.face(tl, 0, 'neutral', .01); return k; });
    const aug = kids[1], lA = L(svg, 640, 176, '小奥古斯丁', LIGHT), lB = L(svg, 290, 150, '必读课文', SAND);
    tl.to(sch, { opacity: .35, duration: .6 }, tE - .4); te.show(tl, tE - .3); on(tl, [sc, bench], tE - .3, .5); kids.forEach((k, i) => { k.show(tl, tE - .2 + i * .1); k.breathe(tl, tE, tCr + 6); }); te.breathe(tl, tE, tCr + 6);
    te.talk(tl, t0 + .3, 3); SHOW(tl, lB, OPT(AT, s, 'must', t0 + 2.6) + .1);
    SHOW(tl, lA, tKi + .2); aug.to(tl, tKi + .2, .5, { lean: 10, head: 14 }); aug.face(tl, tKi + .4, 'sad'); kids[0].face(tl, tKi + .6, 'tired'); kids[2].face(tl, tKi + .8, 'yawn');
    aug.face(tl, tCr, 'cry'); aug.tears(tl, tCr + .1, 2.2); aug.pose(tl, tCr + .2, { a1: 40, e1: 130, a2: 34, e2: 136, head: 20 }, .5);
  };

  // ════════ 通读之后 ════════
  // ── 两种眼泪：左边一本打开的书，书里一个小小的狄多（戴王冠）；一滴大眼泪落在书上（为书里的狄多流了泪）；
  //    右边一个人，胸口一点暗下去的光（他的灵魂），旁边一滴只有虚线轮廓的眼泪——从来没有落下来（一滴也没有）
  A.tears13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDi = OPT(AT, s, 'dido', t0 + 1.8), tSo = OPT(AT, s, 'soul', tDi + 2.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const bk = openBookG(svg, 270, 300, 2.2), dd = person(svg, { x: 270, y: 318, h: 64, op: 0, dress: true }); dd.face(tl, 0, 'sad', .01); const dcr = crown(dd.root, 0, -dd.H * .95, .3, { op: 1 });
    const t1 = tearG(svg, 270, 90, 22), t2 = tearG(svg, 730, 90, 22, { fill: false });
    const sp = mk('g', { opacity: 0 }, svg); [-1, 1].forEach(k => P(sp, `M${270 + k * 12},282 q${k * 14},-16 ${k * 30},-10`, { c: WATER, w: 2.4 }));
    const man = person(svg, { x: 730, y: GY, h: 200, op: 0, hair: true }); man.face(tl, 0, 'neutral', .01);
    const soul = glow(svg, 730, 262, 22, { a: .9 }), x2 = at_(X(svg, 790, 104, 34), 790, 92);
    const l1 = L(svg, 270, 412, '为书里的狄多：流了泪', WATER), l2 = L(svg, 730, 412, '为自己的灵魂：一滴也没有', BADL);
    on(tl, bk, tE - .4, .6); dd.show(tl, tE - .3); man.show(tl, tE - .2); on(tl, soul, tE - .2, .6); man.breathe(tl, tE, tSo + 6);
    popIn(tl, t1, t0, .5); popIn(tl, t2, t0 + .4, .5);
    tl.to(t1, { y: 190, duration: .8, ease: 'power2.in' }, tDi + .2); tl.to(t1, { opacity: 0, duration: .2 }, tDi + .95); popIn(tl, sp, tDi + .95, .3); tl.to(sp, { opacity: 0, duration: .6 }, tDi + 1.6);
    SHOW(tl, l1, tDi + .3); dd.face(tl, tDi + .4, 'cry');
    tl.to(soul, { opacity: .25, duration: 1.6 }, tSo); man.face(tl, tSo + .2, 'blank'); popIn(tl, x2, tSo + .6, .4); SHOW(tl, l2, tSo + .3);
  };

  // ════════ 第一句 ════════
  // ── 他小时候很讨厌希腊文：小孩坐在桌边，石板上写着希腊字母，他皱着眉把石板推开；为什么？一个问号；
  //    右边长大了的奥古斯丁（在写《忏悔录》）耸耸肩：直到今天，我还是不明白
  A.greek13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWh = OPT(AT, s, 'why', t0 + 2.4), tTo = OPT(AT, s, 'today', tWh + 1.1), tDo = OPT(AT, s, 'done', tTo + 1.4);
    ground(svg, 60, 940, GY, { a: .34 });
    const kid = person(svg, { x: 220, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, SIT); kid.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, kid, 220, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 250, 400, top, GY); hide(dk);
    const sl = chalkG(svg, 330, top - 44, ['Α Β Γ Δ'], { w: 130, h: 64, s: 26 }), slm = mover(sl, 0, 0), lG = L(svg, 330, top - 92, '希腊文', COOL);
    const q = at_(QM(svg, 200, 190, 52), 200, 176);
    const aug = person(svg, { x: 760, y: GY, h: 210, op: 0, beard: true, f: -1 }); aug.face(tl, 0, 'neutral', .01);
    const dk2 = desk(svg, 560, 690, GY - 80, GY); hide(dk2); const bk2 = bookG(svg, 640, GY - 96, 46, 30);
    const lT = L(svg, 760, 120, '直到今天', LIGHT), lD = L(svg, 760, 412, '我还是不明白', GOLD);
    on(tl, [ch, dk, sl], tE - .4, .5); kid.show(tl, tE - .3); SHOW(tl, lG, OPT(AT, s, 'greek', t0 + 1.9)); kid.breathe(tl, tE, tDo + 6);
    kid.face(tl, t0 + .3, 'frown'); kid.pose(tl, t0 + .5, { a1: 70, e1: 10 }, .4); slm.to(tl, t0 + .7, .5, { x: 50 }, 'power2.out'); kid.to(tl, t0 + .9, .4, { head: -10 });
    popIn(tl, q, tWh + .1, .4); kid.face(tl, tWh + .2, 'look');
    on(tl, [dk2, bk2], tTo - .3, .5); aug.show(tl, tTo - .2); SHOW(tl, lT, tTo + .1); aug.breathe(tl, tTo, tDo + 6);
    aug.pose(tl, tDo - .2, 'shrug', .5); aug.face(tl, tDo, 'look'); SHOW(tl, lD, tDo); tl.to(q, { x: 475, y: -20, duration: 1, ease: 'power2.inOut' }, tDo + .2);
  };

  // ── 当时的罗马帝国：一长条地图，中间一道虚线——西边说拉丁语（LATINA），东边说希腊语（ΕΛΛΗΝΙΚΗ）；
  //    有学问的人都读希腊文：荷马的诗（一把竖琴和一卷诗）、柏拉图的书（ΠΛΑΤΩΝ）、新约圣经的原文；
  //    奥古斯丁站在西边，拿起希腊文的书冒汗，最后捧着一本拉丁文的圣经
  A.langs13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 390, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLe = OPT(AT, s, 'learned', t0 + 4), tHo = OPT(AT, s, 'homer', tLe + 3.2), tPl = OPT(AT, s, 'plato', tHo + 1.6), tNt = OPT(AT, s, 'nt', tPl + 1.3),
      tAu = OPT(AT, s, 'aug', tNt + 3.5), tBa = OPT(AT, s, 'bad', tAu + 2.5), tLa = OPT(AT, s, 'latin', tBa + .7), tDo = OPT(AT, s, 'done', tLa + 1.5);
    const map = mk('g', { opacity: 0 }, svg);
    mk('ellipse', { cx: 500, cy: 100, rx: 440, ry: 64, fill: 'rgba(159,184,214,.08)', stroke: 'rgba(217,201,168,.55)', 'stroke-width': 2 }, map);
    P(map, 'M500,30 L500,170', { c: 'rgba(217,201,168,.6)', w: 2 }); gsap.set(map.lastChild, { attr: { 'stroke-dasharray': '6 6' } });
    const lW = text(svg, 290, 92, 'LATINA', { s: 34, c: LIGHT, font: 'Cormorant Garamond', wt: 500, ls: '0.3em' }), lE = text(svg, 720, 92, 'ΕΛΛΗΝΙΚΗ', { s: 34, c: COOL, font: 'Noto Serif SC', wt: 400, ls: '0.2em' }); hide(lW, lE);
    const lW2 = L(svg, 290, 132, '西边：说拉丁语', SAND, 22), lE2 = L(svg, 720, 132, '有学问的人都读希腊文', COOL, 22);
    const sch = person(svg, { x: 920, y: GY, h: 170, op: 0, beard: true, f: -1 }); sch.face(tl, 0, 'content', .01); sch.pose(tl, 0, READ, .01);
    const lyre = mk('g', { opacity: 0 }, svg); P(lyre, 'M495,330 Q475,270 501,250 M545,330 Q565,270 539,250 M495,262 L545,262 M491,330 L549,330 M507,262 L507,330 M520,262 L520,330 M533,262 L533,330', { c: GOLD, w: 2.4 }); at_(lyre, 520, 290);
    const gH = text(svg, 520, 360, 'ΟΜΗΡΟΣ', { s: 20, c: COOL, font: 'Noto Serif SC', wt: 400, ls: '0.14em' }), lH = L(svg, 520, 232, '荷马的诗', LIGHT, 22);
    const sP = scrollG(svg, 650, 300, 80, 52), gP = text(svg, 650, 360, 'ΠΛΑΤΩΝ', { s: 20, c: COOL, font: 'Noto Serif SC', wt: 400, ls: '0.14em' }), lP = L(svg, 650, 254, '柏拉图的书', LIGHT, 22);
    const bN = bookG(svg, 780, 296, 48, 62, GOLD), gN = text(svg, 780, 360, 'ΚΑΙΝΗ', { s: 20, c: COOL, font: 'Noto Serif SC', wt: 400, ls: '0.14em' }), lN = L(svg, 780, 246, '新约的原文', LIGHT, 22); hide(gH, gP, gN);
    const aug = person(svg, { x: 260, y: GY, h: 200, op: 0, beard: true }); aug.face(tl, 0, 'neutral', .01);
    const gs = scrollG(svg, 350, 250, 60, 40), bib = bibleG(svg, 340, 270, 1, {}); hide(bib);
    const lB = L(svg, 130, 214, '希腊文不太好', BADL, 22), lL = L(svg, 290, 412, '读拉丁文的圣经', GOLD, 24);
    on(tl, map, tE - .4, .7); SHOW(tl, lW, t0 + .4); SHOW(tl, lW2, t0 + 1.4);
    SHOW(tl, lE, tLe); SHOW(tl, lE2, tLe + .4); sch.show(tl, tLe + .2); sch.breathe(tl, tLe, tDo + 6);
    popIn(tl, lyre, tHo, .5); SHOW(tl, gH, tHo + .3); SHOW(tl, lH, tHo + .2);
    popIn(tl, sP, tPl, .5); SHOW(tl, gP, tPl + .3); SHOW(tl, lP, tPl + .2);
    popIn(tl, bN, tNt, .5); SHOW(tl, gN, tNt + .3); SHOW(tl, lN, tNt + .2);
    aug.show(tl, tAu - .2); aug.breathe(tl, tAu, tDo + 6); on(tl, gs, tAu + .4, .4); aug.pose(tl, tAu + .4, { a1: 60, e1: 30, a2: 10, e2: 20 }, .4);
    aug.face(tl, tBa - .3, 'worry'); aug.sweat(tl, tBa, 1.2); SHOW(tl, lB, tBa + .3);
    fadeOut(tl, gs, tLa, .4); fadeOut(tl, lB, tLa + 1.3, .4); popIn(tl, bib, tLa + .3, .5); aug.pose(tl, tLa + .2, { a1: 48, e1: 60, a2: 40, e2: 64, head: 14 }, .5); aug.face(tl, tLa + .5, 'content'); SHOW(tl, lL, tDo - .4);
  };

  // ── 喜欢和讨厌，说不清为什么：两个人坐在桌边，中间一碗香菜；一个人吃得很开心（喜欢），一个人皱眉把碗推开（讨厌）；两个人都耸耸肩：说不清为什么
  A.taste13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHa = OPT(AT, s, 'hate', t0 + 2), tLi = OPT(AT, s, 'like', tHa + .76), tWh = OPT(AT, s, 'why', t0 + 3.7);
    ground(svg, 120, 880, GY, { a: .34 });
    const a = person(svg, { x: 330, y: GY, h: 190, op: 0, hair: true }); a.pose(tl, 0, 'sit', .01, SIT); a.face(tl, 0, 'neutral', .01);
    const b = person(svg, { x: 670, y: GY, h: 194, op: 0, f: -1, dress: true }); b.pose(tl, 0, 'sit', .01, SIT); b.face(tl, 0, 'neutral', .01);
    const ca = chair(svg, a, 330, GY, 1), cb = chair(svg, b, 670, GY, -1); hide(ca, cb); const top = GY - a.SH - 30, tb = desk(svg, 400, 600, top, GY); hide(tb);
    const hb = herbG(svg, 500, top - 16), hm = mover(hb, 0, 0);
    const l1 = L(svg, 330, 140, '喜欢', GREEN, 26), l2 = L(svg, 670, 140, '讨厌', BADL, 26), q = at_(QM(svg, 500, 130, 56), 500, 112), l3 = L(svg, 500, 412, '说不清楚为什么', GOLD);
    on(tl, [ca, cb, tb], tE - .4, .5); on(tl, hb, tE - .3, .5); a.show(tl, tE - .3); b.show(tl, tE - .2); a.breathe(tl, tE, tWh + 6); b.breathe(tl, tE, tWh + 6);
    // 讨厌：右边的人皱眉，把碗推开；喜欢：左边的人接过来，吃得很开心（跟着说“讨厌和喜欢”的先后）
    b.face(tl, tHa - .1, 'frown'); b.pose(tl, tHa, { a1: 66, e1: 8, a2: 34, e2: 76 }, .4); hm.to(tl, tHa + .2, .5, { x: -50 }, 'power2.out'); SHOW(tl, l2, tHa + .1);
    a.pose(tl, tLi - .1, { a1: 62, e1: 30, a2: 34, e2: 76, head: 4 }, .4); a.face(tl, tLi + .1, 'happy'); hearts(tl, svg, 392, 204, tLi + .4, 2, { s: 9 }); SHOW(tl, l1, tLi + .1);
    a.pose(tl, tWh, 'shrug', .5); b.pose(tl, tWh + .1, 'shrug', .5); a.face(tl, tWh + .2, 'look'); b.face(tl, tWh + .2, 'look'); popIn(tl, q, tWh + .3, .4); SHOW(tl, l3, tWh + .2);
  };

  // ════════ 第二句 ════════
  // ── 当时学校分两段：左边一格是启蒙老师（小孩子认字、写字、算术：石板上 A B C，一个算盘）；右边一格是文法先生（大一点的孩子读诗、读故事）；
  //    他爱的是哪一种？左边打一个叉，那个孩子打哈欠（又难又闷）；右边冒出心（诗、故事、文学）
  A.stages13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOn = OPT(AT, s, 'one', t0 + 1.6), tWr = OPT(AT, s, 'write', tOn + 1.9), tMa = OPT(AT, s, 'math', tWr + 1.4), tTw = OPT(AT, s, 'two', tMa + 1.5), tLi = OPT(AT, s, 'lit', tTw + 2.3),
      tFo = OPT(AT, s, 'fond', tLi + 1.6), tWh = OPT(AT, s, 'which', tFo + 3.2), tNA = OPT(AT, s, 'notA', tWh + 1.6), tDu = OPT(AT, s, 'dull', tNA + 4.5), tLB = OPT(AT, s, 'loveB', tDu + 2.6), tPo = OPT(AT, s, 'poem', tLB + 3.2);
    const p1 = panelG(svg, 255, 200, 440, 330), p2 = panelG(svg, 745, 200, 440, 330);
    const l1 = L(svg, 255, 66, '第一段：启蒙老师', LIGHT, 24), l2 = L(svg, 745, 66, '第二段：文法先生', LIGHT, 24);
    const t1 = person(svg, { x: 110, y: GY, h: 180, op: 0, dress: true }); t1.face(tl, 0, 'talk', .01); t1.pose(tl, 0, 'point', .01);
    const k1 = person(svg, { x: 360, y: GY, h: 112, op: 0, kind: 'child', f: -1 }); k1.face(tl, 0, 'neutral', .01);
    const sl = chalkG(svg, 230, 170, ['A  B  C'], { w: 130, h: 64, s: 26, hideText: true }), ab = abacusG(svg, 250, 290, .9);
    const w1 = L(svg, 230, 116, '认字', SAND, 22), w2 = L(svg, 300, 116, '写字', SAND, 22), w3 = L(svg, 250, 340, '算术', SAND, 22);
    const t2 = person(svg, { x: 600, y: GY, h: 190, op: 0, beard: true }); t2.face(tl, 0, 'talk', .01); t2.pose(tl, 0, READ, .01);
    const sc = scrollG(svg, 650, 220, 64, 42), lyre = mk('g', { opacity: 0 }, svg); P(lyre, 'M760,180 Q746,140 764,126 M796,180 Q810,140 792,126 M764,134 L792,134 M758,180 L798,180 M770,134 L770,180 M778,134 L778,180 M786,134 L786,180', { c: GOLD, w: 2.2 }); at_(lyre, 778, 154);
    const k2 = person(svg, { x: 880, y: GY, h: 140, op: 0, kind: 'child', hair: true, f: -1 }); k2.face(tl, 0, 'neutral', .01);
    const ar = arrowP(svg, 478, 200, 522, 200, { c: SAND, w: 2.4 }), xA = at_(X(svg, 420, 110, 46), 420, 94), q = at_(QM(svg, 500, 300, 50), 500, 284);
    const lD = L(svg, 255, 392, '又难又闷', BADL, 24), lP = L(svg, 745, 392, '诗 · 故事 · 文学', GOLD, 24);
    on(tl, [p1, p2], tE - .4, .6); [t1, k1, t2, k2].forEach((p, i) => { p.show(tl, tE - .3 + i * .1); p.breathe(tl, tE, tPo + 6); });
    SHOW(tl, l1, tOn - .2); on(tl, sl, tOn, .4); SHOW(tl, sl.ts[0], tOn + .3); SHOW(tl, w1, OPT(AT, s, 'rzw', tOn + 1.5) + .05); t1.talk(tl, tOn, 2);
    SHOW(tl, w2, tWr + .1); k1.pose(tl, tWr, { a1: 70, e1: 20 }, .4); popIn(tl, ab, tMa, .5); SHOW(tl, w3, tMa + .2);
    drawOn(tl, ar, tTw - .3, .5); SHOW(tl, l2, tTw); on(tl, sc, tTw + .2, .4); t2.talk(tl, tTw + .3, 2.5); popIn(tl, lyre, tLi, .5);
    k2.face(tl, tFo, 'happy'); hearts(tl, svg, 880, 170, tFo + .3, 2, { s: 9 }); popIn(tl, q, tWh, .4); fadeOut(tl, q, tNA - .3, .3);
    popIn(tl, xA, tNA + .1, .4); k1.face(tl, tDu, 'yawn'); zzz(tl, svg, 380, 210, tDu + .3, 2.2, { s: 26 }); SHOW(tl, lD, OPT(AT, s, 'dullw', tDu + 1.3) + .05); tl.to(p1, { opacity: .55, duration: .8 }, tDu + .5);
    hearts(tl, svg, 745, 120, tLB + .2, 3, { s: 11 }); k2.hop(tl, tLB + .4, 10, 1); sparkle(tl, svg, 778, 154, tLB + .5, { r: 20 }); SHOW(tl, lP, tPo + .1);
  };

  // ── 就像一个孩子：桌上摊着单词表（打哈欠），又是算术题（托着头发呆）；他从桌子底下抽出一本小说，读得眉开眼笑
  A.novel13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMa = OPT(AT, s, 'math', t0 + 2.2), tNo = OPT(AT, s, 'novel', tMa + 1.2);
    ground(svg, 120, 880, GY, { a: .34 });
    const kid = person(svg, { x: 380, y: GY, h: 140, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, SIT); kid.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, kid, 380, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 410, 690, top, GY); hide(dk);
    const w = chalkG(svg, 515, top - 40, ['apple', 'tiger'], { w: 110, h: 70, s: 18 }), m = chalkG(svg, 630, top - 40, ['7 × 8 = ?'], { w: 110, h: 50, s: 20 }); gsap.set(m, { opacity: 0 });
    const nv = bookG(svg, 470, GY - 20, 52, 34, GOLD), nm = mover(nv, 0, 0);
    const l1 = L(svg, 515, 150, '背单词', SOFT), l2 = L(svg, 630, 150, '做算术', SOFT), l3 = L(svg, 380, 412, '很爱看小说', GOLD);
    on(tl, [ch, dk, w], tE - .4, .5); kid.show(tl, tE - .3); kid.breathe(tl, tE, tNo + 6);
    kid.face(tl, t0 + .5, 'yawn'); SHOW(tl, l1, t0 + .5);
    on(tl, m, tMa - .2, .4); SHOW(tl, l2, tMa); kid.pose(tl, tMa + .1, { a1: 40, e1: 140, a2: 34, e2: 76, head: 18 }, .4); kid.face(tl, tMa + .2, 'tired');
    on(tl, nv, tNo - .1, .3); nm.to(tl, tNo, .6, { x: -40, y: -62 }, 'power2.out'); kid.pose(tl, tNo + .1, READ, .4); kid.face(tl, tNo + .5, 'happy'); hearts(tl, svg, 360, 196, tNo + .7, 3, { s: 9 }); SHOW(tl, l3, tNo + .3);
  };

  // ════════ 第三句 ════════
  // ── 为什么孩子讨厌有用的、喜欢没用的：左边有用的（书、算盘），右边没用的（球、故事书）；他转身背对有用的，奔向没用的；
  //    一根暗暗的绳子从那堆东西拴到他身上（随着罪）；那堆东西化成烟散掉（人生的虚空）
  A.useful13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tUf = OPT(AT, s, 'useful', t0 + 1.3), tUl = OPT(AT, s, 'useless', tUf + 3), tSi = OPT(AT, s, 'sin', tUl + 1.7), tVa = OPT(AT, s, 'vain', tSi + 2.3);
    ground(svg, 60, 940, GY, { a: .34 });
    const kid = person(svg, { x: 500, y: GY, h: 140, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const bk = bookG(svg, 190, 330, 54, 70), ab = abacusG(svg, 290, 330, 1), ball = mk('g', { opacity: 0 }, svg);
    mk('circle', { cx: 720, cy: 350, r: 26, fill: 'rgba(240,180,160,.25)', stroke: BADL, 'stroke-width': 2.4 }, ball); P(ball, 'M696,342 Q720,360 744,342', { c: BADL, w: 2 });
    const st = scrollG(svg, 820, 330, 76, 50), pile = [ball, st];
    const l1 = L(svg, 240, 250, '有用的', GREEN), l2 = L(svg, 770, 250, '没用的', BADL), l3 = L(svg, 640, 150, '罪', BADL, 28), l4 = L(svg, 770, 412, '虚空', COOL, 26);
    const rope = P(svg, 'M520,300 Q620,260 720,330', { c: '#8a7a6a', w: 3, op: 0 });
    on(tl, [bk, ab, ball, st], tE - .4, .5); kid.show(tl, tE - .3); kid.breathe(tl, tE, tVa + 6);
    kid.turn(tl, tUf, -1); kid.face(tl, tUf + .2, 'frown'); kid.pose(tl, tUf + .3, { a1: 60, e1: 10 }, .4); SHOW(tl, l1, OPT(AT, s, 'ufw', tUf + 1.4) + .05);
    kid.pose(tl, tUl, 'relax', .3); kid.turn(tl, tUl + .1, 1); kid.walk(tl, tUl + .3, 600, .8); kid.face(tl, tUl + .5, 'happy'); SHOW(tl, l2, tUl + .2);
    drawOn(tl, rope, tSi, .8); SHOW(tl, l3, tSi + .3); kid.face(tl, tSi + .6, 'blank');
    pile.forEach((e, i) => { tl.to(e, { y: -50, opacity: 0, duration: 1.4, ease: 'sine.in' }, tVa + .2 + i * .2); }); fadeOut(tl, rope, tVa + .4, .8);
    [0, 1, 2].forEach(i => { const sm = P(svg, `M${730 + i * 40},330 q-10,-20 0,-40 t0,-40`, { c: 'rgba(201,214,234,.5)', w: 2, op: 0 }); tl.fromTo(sm, { opacity: 0, y: 0 }, { opacity: .8, y: -30, duration: .8, immediateRender: false }, tVa + .3 + i * .2); tl.to(sm, { opacity: 0, y: -70, duration: .8 }, tVa + 1.1 + i * .2); });
    SHOW(tl, l4, tVa + .4); kid.face(tl, tVa + 1, 'sad');
  };

  // ── 血气，一阵去而不返的风：一个人站着（会软弱、会朽败）；一阵风从左吹到右，吹过去就不回来了；
  //    这个人自己也只是一阵风，却偏偏追着几片随风飘走的叶子跑；伸手一抓，叶子就没了
  A.wind13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWi = OPT(AT, s, 'wind', t0 + 2.9), tGo = OPT(AT, s, 'gone', tWi + 2.3), tOn = OPT(AT, s, 'one', tGo + 2), tCh = OPT(AT, s, 'chase', tOn + 2.7), tVa = OPT(AT, s, 'vanish', tCh + 1.9), tDo = OPT(AT, s, 'done', tVa + 2);
    ground(svg, 60, 940, GY, { a: .34 });
    const man = person(svg, { x: 260, y: GY, h: 200, op: 0 }); man.face(tl, 0, 'neutral', .01);
    const l1 = L(svg, 260, 150, '会软弱、会朽败', SOFT), l2 = L(svg, 640, 412, '去而不返', COOL), l3 = L(svg, 560, 120, '偏偏又爱追风', GOLD);
    const ws = [0, 1, 2].map(i => windP(svg, 60, 200 + i * 40, 360, 16 + i * 4));
    const lv = [0, 1, 2, 3].map(i => leafG(svg, 560 + i * 70, 260 - (i % 2) * 40, i % 2 ? SAND : GREEN));
    man.show(tl, tE - .3); man.breathe(tl, tE, tDo + 6); SHOW(tl, l1, t0 + .6); man.pose(tl, t0 + .8, { a1: 10, e1: 20, a2: -6, e2: 20, lean: 6, head: 10 }, .8); man.face(tl, t0 + .9, 'tired');
    ws.forEach((w, i) => { drawOn(tl, w, tWi + i * .2, .9); tl.to(w, { x: 640, opacity: 0, duration: 2.2, ease: 'power1.in' }, tWi + 1 + i * .2); });
    man.to(tl, tWi + .4, .5, { lean: -6 }); SHOW(tl, l2, tGo + .1); man.face(tl, tGo + .2, 'look'); man.to(tl, tGo + .4, .5, { lean: 0, head: 0 });
    man.fade(tl, tOn + .1, .55, .8);
    lv.forEach((e, i) => { on(tl, e, tOn + .4 + i * .15, .5); tl.to(e, { x: 120, y: -30 + (i % 2) * 40, rotation: 40, svgOrigin: e._o, duration: 3.6, ease: 'sine.inOut' }, tOn + .8 + i * .1); });
    man.walk(tl, tCh, 520, 1.4); man.face(tl, tCh + .2, 'happy'); SHOW(tl, l3, tCh + .2);
    man.pose(tl, tVa, 'reach', .4); lv.forEach((e, i) => tl.to(e, { opacity: 0, scale: .3, svgOrigin: e._o, duration: .5 }, tVa + .3 + i * .25)); man.face(tl, tVa + 1.2, 'sad');
    man.pose(tl, tDo, 'relax', .6);
  };

  // ════════ 第四句 ════════
  // ── 现在回头看：长大了的奥古斯丁坐在桌边读书、写书，身边的书一本本摞起来；这摞书底下垫着的，是小时候那几块砖（认字、写字）；
  //    右边一杆秤：一边是这几块砖，一边是那卷埃涅阿斯的流浪故事——砖那边沉下去（好得多、可靠得多）
  A.basics13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRe = OPT(AT, s, 'read', t0 + 2.1), tWr = OPT(AT, s, 'write', tRe + 1.2), tWh = OPT(AT, s, 'what', tWr + 1), tBa = OPT(AT, s, 'basics', tWh + 1.2),
      tSt = OPT(AT, s, 'story', tBa + 6), tBe = OPT(AT, s, 'better', tSt + 3.5), tRl = OPT(AT, s, 'reliable', tBe + 1.3);
    ground(svg, 60, 940, GY, { a: .34 });
    const aug = person(svg, { x: 150, y: GY - 0, h: 190, op: 0, beard: true }); aug.pose(tl, 0, 'sit', .01, SIT); aug.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, aug, 150, GY, 1); hide(ch); const top = GY - aug.SH - 30, dk = desk(svg, 190, 350, top, GY); hide(dk);
    const bk = openBookG(svg, 240, top - 12, .7), pen = P(svg, `M262,${top - 10} l22,-30`, { c: LIGHT, w: 2.4, op: 0 });
    const stack = [0, 1, 2].map(i => bookG(svg, 320, top - 14 - i * 22, 64, 20, [GOLD, SAND, COOL][i]));
    const br = [brickG(svg, 180, GY + 20, '认字', 90, 34), brickG(svg, 280, GY + 20, '写字', 90, 34)];
    const q = at_(QM(svg, 150, 150, 50), 150, 134), lB = L(svg, 432, 382, '小时候枯燥的功课', GOLD, 22);
    const sc = scaleG(svg, 720, 150, 260), pL = mk('g', {}, sc.beam), pR = mk('g', {}, sc.beam);
    const b1 = brickG(pL, 590, 176, '认字', 70, 26), b2 = brickG(pL, 590, 150, '写字', 70, 26), stS = scrollG(pR, 850, 168, 60, 38);
    const lS = L(svg, 850, 280, '埃涅阿斯的流浪故事', SOFT, 20), lG = L(svg, 590, 290, '好得多', GREEN, 24), lR = L(svg, 590, 320, '也可靠得多', GREEN, 22), ok = at_(OK(svg, 590, 100, 40), 590, 86);
    on(tl, [ch, dk, bk], tE - .4, .5); aug.show(tl, tE - .3); aug.breathe(tl, tE, tRl + 6);
    aug.pose(tl, tRe, READ, .5); aug.face(tl, tRe + .2, 'content'); aug.pose(tl, tWr, WRITE20, .4); on(tl, pen, tWr, .3);
    stack.forEach((b, i) => popIn(tl, b, tWr + .3 + i * .3, .4)); popIn(tl, q, tWh, .4); fadeOut(tl, q, tBa, .4);
    const tRz = OPT(AT, s, 'rz', tBa + 2.8); br.forEach((b, i) => popIn(tl, b, tRz + .05 + i * .78, .5)); SHOW(tl, lB, tRz - .4); sparkle(tl, svg, 230, GY + 20, tRz + 1.3, { r: 26 });
    on(tl, sc.g, tSt - .4, .5); on(tl, [b1, b2, stS], tSt, .5); SHOW(tl, lS, OPT(AT, s, 'aen', tSt + 1.4) + .05);
    tl.to(sc.beam, { rotation: -10, svgOrigin: sc.o, duration: 1.1, ease: 'back.out(1.6)' }, tBe); SHOW(tl, lG, tBe + .2);
    popIn(tl, ok, tRl, .4); SHOW(tl, lR, tRl + .1);
  };
  const WRITE20 = { a1: 52, e1: 58, a2: 40, e2: 70, head: 18 };          // 低头写字

  // ── “不知哪一个埃涅阿斯”：一卷故事里一个小人（埃涅阿斯），长大了的奥古斯丁不屑地一摆手；那个小人变成虚线（编出来的）；
  //    右边一个小孩捧着一卷长得拖到地上的诗在背，满头大汗——为什么要背得滚瓜烂熟？
  A.whoever13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTo = OPT(AT, s, 'tone', t0 + 3.2), tMa = OPT(AT, s, 'made', tTo + 2), tRe = OPT(AT, s, 'recite', tMa + 1.6), tDo = OPT(AT, s, 'done', tRe + 2.4);
    ground(svg, 60, 940, GY, { a: .34 });
    const fr = panelG(svg, 260, 210, 260, 230), ae = person(svg, { x: 260, y: 300, h: 130, op: 0, hair: true }); ae.face(tl, 0, 'neutral', .01);
    const lA = L(svg, 260, 120, '埃涅阿斯', LIGHT, 22), lM = L(svg, 260, 350, '编出来的人物', BADL, 22);
    const aug = person(svg, { x: 470, y: GY, h: 200, op: 0, beard: true, f: -1 }); aug.face(tl, 0, 'neutral', .01);
    const kid = person(svg, { x: 760, y: GY, h: 130, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'neutral', .01); kid.pose(tl, 0, READ, .01);
    const ls = longScrollG(svg, 700, 250, 60, 120), q = at_(QM(svg, 840, 200, 46), 840, 186), lR = L(svg, 862, 412, '背得滚瓜烂熟？', GOLD, 24);
    on(tl, fr, tE - .4, .5); ae.show(tl, tE - .3); SHOW(tl, lA, OPT(AT, s, 'aename', tE + 2) + .05); aug.show(tl, tE - .2); kid.show(tl, tE - .1); on(tl, ls, tE - .1, .5); [aug, kid, ae].forEach(p => p.breathe(tl, tE, tDo + 6));
    aug.face(tl, tTo, 'frown'); aug.pose(tl, tTo + .1, { a1: 70, e1: 50, a2: -4, e2: 10, head: -6 }, .4); aug.waveHand(tl, tTo + .5, 1.2, .8);
    ae.fade(tl, tMa, .3, .8); tl.to(fr, { opacity: .5, duration: .8 }, tMa); SHOW(tl, lM, tMa + .2);
    kid.talk(tl, tRe, 2.4); kid.sweat(tl, tRe + .3, 1.6); kid.face(tl, tRe + .2, 'worry'); popIn(tl, q, tRe + 1, .4); SHOW(tl, lR, OPT(AT, s, 'gun', tRe + 1.5) + .05);
    tl.to(ls, { scaleY: 1.35, svgOrigin: '700 250', duration: 1.4, ease: 'power1.inOut' }, tRe + .2);
  };

  // ── 小时候学的、今天还用得上的：一个人在街上——看手机上的字（认字），在菜摊前数零钱（算术），在单子上签名（写字）
  A.still13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBa = OPT(AT, s, 'basic', t0 + 3.7), tRe = OPT(AT, s, 'read', tBa + 2.3), tMa = OPT(AT, s, 'math', tRe + .8), tWr = OPT(AT, s, 'write', tMa + .8);
    ground(svg, 40, 960, GY, { a: .34 });
    const p1 = panelG(svg, 175, 200, 300, 330), p2 = panelG(svg, 500, 200, 300, 330), p3 = panelG(svg, 825, 200, 300, 330);
    const a = person(svg, { x: 150, y: 350, h: 170, op: 0, hair: true }); a.face(tl, 0, 'neutral', .01);
    const ph = held(mk('g', { opacity: 0 }, a.root)); mk('rect', { x: -10, y: -34, width: 22, height: 36, rx: 4, fill: 'rgba(14,16,24,.9)', stroke: COOL, 'stroke-width': 2 }, ph); mk('rect', { x: -7, y: -30, width: 16, height: 28, rx: 2, fill: 'rgba(159,198,255,.3)' }, ph); a.hold(ph, 1, 0, 0, 0);
    const b = person(svg, { x: 450, y: 350, h: 170, op: 0, dress: true }); b.face(tl, 0, 'neutral', .01);
    const stall = P(svg, 'M520,290 L630,290 M530,290 L530,350 M620,290 L620,350', { c: WOOD, w: 3, op: 0 }), veg = [0, 1, 2].map(i => mk('circle', { cx: 545 + i * 30, cy: 280, r: 10, fill: 'rgba(159,211,154,.4)', stroke: GREEN, 'stroke-width': 2, opacity: 0 }, svg));
    const cs = [0, 1, 2].map(i => coinG(svg, 500 + i * 14, 300, 7));
    const c = person(svg, { x: 790, y: 350, h: 170, op: 0, beard: true }); c.face(tl, 0, 'neutral', .01);
    const form = mk('g', { opacity: 0 }, svg); mk('rect', { x: 830, y: 250, width: 70, height: 50, rx: 3, fill: 'rgba(240,232,214,.14)', stroke: '#e9e1cf', 'stroke-width': 1.8 }, form);
    const sig = P(svg, 'M842,288 q8,-12 14,0 t14,-4 t12,2', { c: GOLD, w: 2, op: 0 }); const ft = desk(svg, 820, 910, 300, 350); hide(ft);
    const lb = L(svg, 500, 17, '最基本的', GOLD, 24), l1 = L(svg, 175, 400, '认字', LIGHT), l2 = L(svg, 500, 400, '算术', LIGHT), l3 = L(svg, 825, 400, '写字', LIGHT);
    on(tl, [p1, p2, p3, stall, ft], tE - .4, .5); veg.forEach(v => on(tl, v, tE - .3, .5)); [a, b, c].forEach((p, i) => { p.show(tl, tE - .3 + i * .1); p.breathe(tl, tE, tWr + 6); });
    SHOW(tl, lb, OPT(AT, s, 'basicw', tBa + 1.2) + .05);
    on(tl, ph, tRe - .2, .3); a.pose(tl, tRe - .2, { a1: 64, e1: 70, head: 16 }, .4); a.face(tl, tRe, 'content'); SHOW(tl, l1, tRe);
    cs.forEach((e, i) => popIn(tl, e, tMa + i * .15, .3)); b.pose(tl, tMa, { a1: 50, e1: 50, head: 14 }, .4); b.nod(tl, tMa + .3, 2, 6); SHOW(tl, l2, tMa + .1);
    on(tl, form, tWr - .2, .3); c.pose(tl, tWr - .1, { a1: 56, e1: 50, head: 16 }, .4); drawOn(tl, sig, tWr + .2, .8); SHOW(tl, l3, tWr + .1);
  };

  // ════════ 第五句 ════════
  // ── 两种眼泪（重点）：左上一团光（神）；小奥古斯丁坐着读狄多的故事，哭了；一根暗绳从书上拉着他，把他一点一点从光那边拉开；
  //    他胸口那一点光（灵魂）越来越暗；他为书里的人一直哭，却没有为这个流一滴泪
  A.pull13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCr = OPT(AT, s, 'cry', t0 + 1.7), tPu = OPT(AT, s, 'pull', tCr + 3.1), tDi = OPT(AT, s, 'die', tPu + 4.5), tNo = OPT(AT, s, 'none', tDi + 2.9), tWo = OPT(AT, s, 'woman', tNo + 2.1), tSo = OPT(AT, s, 'soul', tWo + 2.3);
    ground(svg, 40, 960, GY, { a: .34 });
    const lt = glow(svg, 140, 90, 60, { a: .9, rays: 12 }), bm = beamG(svg, 140, 130, GY, 200, .12);
    const kid = person(svg, { x: 360, y: GY, h: 140, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sitFloor', .01, { a1: 54, e1: 80, a2: 46, e2: 86, head: 18 }); kid.face(tl, 0, 'neutral', .01);
    const bk = openBookG(svg, 420, 316, .75), bm2 = mover(bk, 0, 0), dd = person(svg, { x: 420, y: 322, h: 28, op: 0, dress: true }); dd.face(tl, 0, 'sad', .01);
    const soul = glow(svg, 360, 300, 18, { a: .95 }), sm = mover(soul, 0, 0);
    const rope = P(svg, 'M440,312 Q600,350 760,330', { c: '#7a6a5a', w: 3, op: 0 });
    const l1 = L(svg, 420, 230, '为狄多哭', WATER), l2 = L(svg, 600, 150, '从神那里拉走', BADL), l3 = L(svg, 600, 412, '灵魂一点一点地死去', BADL, 22), l4 = L(svg, 760, 230, '一滴眼泪都没有', BADL, 22);
    const l5 = L(svg, 722, 236, '编出来的女人', SOFT, 22), l6 = L(svg, 572, 236, '真实的灵魂', GOLD, 22);
    on(tl, [lt, bm], tE - .4, .7); on(tl, bk, tE - .3, .5); dd.show(tl, tE - .2); kid.show(tl, tE - .3); on(tl, soul, tE - .2, .5); kid.breathe(tl, tE, tSo + 6);
    kid.face(tl, tCr, 'cry'); kid.tears(tl, tCr + .2, 2.4); SHOW(tl, l1, tCr + .2);
    drawOn(tl, rope, tPu, .8); SHOW(tl, l2, OPT(AT, s, 'pullw', tPu + 1.3) + .05);
    [kid, dd].forEach(p => p.to(tl, tPu + .6, 4.2, { x: p.cur.x + 260 }, 'power1.inOut')); bm2.to(tl, tPu + .6, 4.2, { x: 260 }, 'power1.inOut'); sm.to(tl, tPu + .6, 4.2, { x: 260 }, 'power1.inOut');
    tl.to(rope, { x: 260, duration: 4.2, ease: 'power1.inOut' }, tPu + .6); tl.to(bm, { opacity: .5, duration: 3 }, tPu + 1.4);
    kid.tears(tl, tPu + .8, 2.4);
    tl.to(soul, { opacity: .2, duration: 3.2 }, tDi); SHOW(tl, l3, tDi + .2);
    kid.face(tl, tNo, 'blank'); SHOW(tl, l4, tNo + .2);
    fadeOut(tl, [l1, l2, l4], tWo - .2, .4); tl.to(dd.outer, { opacity: .45, duration: .6 }, tWo); SHOW(tl, l5, tWo + .2);   // 前面的字先收掉，这两句对着书和孩子各放一个
    sparkle(tl, svg, 620, 300, tSo + .2, { r: 18, c: '#ffe6ac' }); SHOW(tl, l6, tSo + .3);
  };

  // ── 今天也一样：一个人坐在沙发上看电视剧——男女主角分手（一颗心裂成两半），他哭得稀里哗啦（一盒纸巾）；
  //    看电影：一只狗趴下不动了，他难过一整晚（窗外的月亮）；可是电视一关，远处一点光——为自己离开神，哭过一次吗？
  A.tv13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTv = OPT(AT, s, 'tv', t0 + 1.2), tBr = OPT(AT, s, 'breakup', tTv + 1.5), tSo = OPT(AT, s, 'sob', tBr + 2), tMo = OPT(AT, s, 'movie', tSo + 1.6), tDo = OPT(AT, s, 'dog', tMo + .8),
      tNi = OPT(AT, s, 'night', tDo + 1.3), tBu = OPT(AT, s, 'but', tNi + 2.3), tEv = OPT(AT, s, 'ever', tBu + 2.2);
    ground(svg, 40, 960, GY, { a: .34 });
    const so = sofaG(svg, 170, 360, 320, GY); hide(so);
    const v = person(svg, { x: 270, y: GY, h: 186, op: 0, hair: true }); v.pose(tl, 0, 'sit', .01, { a1: 20, e1: 40, a2: 14, e2: 46 }); v.face(tl, 0, 'neutral', .01);
    const tv = tvG(svg, 700, 220, 300, 180);
    const m1 = person(tv.scr, { x: 660, y: 290, h: 90, op: 0, hair: true }), w1 = person(tv.scr, { x: 740, y: 290, h: 86, op: 0, dress: true, f: -1 }); m1.face(tl, 0, 'smile', .01); w1.face(tl, 0, 'smile', .01);
    const hL = mk('path', { d: 'M700,186 C690,170 668,176 672,194 C676,206 692,212 700,222 Z', fill: 'rgba(240,140,140,.4)', stroke: '#f08c8c', 'stroke-width': 2, opacity: 0 }, tv.scr);
    const hR = mk('path', { d: 'M700,186 C710,170 732,176 728,194 C724,206 708,212 700,222 Z', fill: 'rgba(240,140,140,.4)', stroke: '#f08c8c', 'stroke-width': 2, opacity: 0 }, tv.scr);
    const dog = dogG(tv.scr, 700, 290, 1.3);
    const box = mk('g', { opacity: 0 }, svg); mk('rect', { x: 120, y: 300, width: 44, height: 24, rx: 3, fill: 'rgba(240,240,236,.2)', stroke: '#eceae2', 'stroke-width': 2 }, box); P(box, 'M136,300 q6,-14 12,0', { c: '#eceae2', w: 2 });
    const moon = winMoon ? winMoon(svg, 470, 90) : null; if (moon) hide(moon);
    const lt = glow(svg, 80, 80, 34, { a: .7, rays: 8 }), q = at_(QM(svg, 330, 150, 50), 330, 134);
    const l1 = L(svg, 700, 100, '电视剧', COOL, 22), l2 = L(svg, 886, 262, '分手', BADL, 22), l3 = L(svg, 270, 412, '哭得稀里哗啦', WATER, 22), l4 = L(svg, 700, 100, '电影', COOL, 22), l5 = L(svg, 270, 412, '难过一整晚', SOFT, 22), l6 = L(svg, 600, 412, '为自己离开神，哭过吗？', GOLD, 24);
    on(tl, [so, tv.g], tE - .4, .5); v.show(tl, tE - .3); v.breathe(tl, tE, tEv + 6);
    tl.to(tv.lit, { opacity: 1, duration: .4 }, tTv - .2); m1.show(tl, tTv); w1.show(tl, tTv + .1); on(tl, [hL, hR], tTv + .4, .4); SHOW(tl, l1, tTv + .1);
    m1.walk(tl, tBr + .2, 600, 1); w1.walk(tl, tBr + .2, 800, 1); tl.to(hL, { x: -20, rotation: -14, svgOrigin: '700 222', duration: .8 }, tBr + .2); tl.to(hR, { x: 20, rotation: 14, svgOrigin: '700 222', duration: .8 }, tBr + .2);
    SHOW(tl, l2, OPT(AT, s, 'brw', tBr + 1.4) + .05); v.face(tl, tBr + .5, 'sad');
    v.face(tl, tSo, 'cry'); v.tears(tl, tSo + .1, 1.6); on(tl, box, tSo, .4); v.pose(tl, tSo + .3, { a1: 40, e1: 130, a2: 14, e2: 46, head: 10 }, .4);
    fadeOut(tl, [l1, l2, l3], tMo - .3, .3); m1.fade(tl, tMo - .3, 0, .3); w1.fade(tl, tMo - .3, 0, .3); fadeOut(tl, [hL, hR], tMo - .3, .3);
    tl.to(tv.lit, { attr: { fill: 'rgba(255,226,160,.12)' }, duration: .4 }, tMo - .2); SHOW(tl, l4, tMo); on(tl, dog, tMo + .1, .4); v.pose(tl, tMo, { a1: 20, e1: 40, a2: 14, e2: 46 }, .4);
    tl.to(dog, { scaleY: .55, svgOrigin: '700 290', duration: .8 }, tDo + .2); v.face(tl, tDo + .4, 'sad');
    if (moon) on(tl, moon, tNi - .2, .5); v.face(tl, tNi + .2, 'tired'); SHOW(tl, l5, tNi + .1);
    tl.to(tv.lit, { opacity: 0, duration: .5 }, tBu - .1); fadeOut(tl, [dog, l4, l5], tBu - .1, .4); on(tl, lt, tBu + .3, .8); v.face(tl, tBu + .4, 'look'); v.turn(tl, tBu + .6, -1);
    popIn(tl, q, tEv, .4); SHOW(tl, l6, tEv + .1);
  };

  // ════════ 第六句以后用的小道具 ════════
  // 固定的“随机数”（每次打开页面都一样：分段渲染时各段画面接得上）
  const rnd = (i, k = 0) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  // 玻璃罐（底边中心 x、地面 gy）：level(tl, t, k, d) 让罐里的水涨到 k（0–1）；mouth 是罐口中心
  const jarG = (par, x, gy, w = 86, h = 118) => { const g = mk('g', { opacity: 0 }, par), top = gy - h;
    const water = mk('rect', { x: x - w / 2 + 5, y: top + 8, width: w - 10, height: h - 13, rx: 9, fill: rgba(WATER, .42) }, g);
    gsap.set(water, { scaleY: 0, svgOrigin: `${x} ${gy - 5}` });
    mk('path', { d: `M${x - w / 2},${top} L${x - w / 2},${gy - 14} Q${x - w / 2},${gy} ${x - w / 2 + 14},${gy} L${x + w / 2 - 14},${gy} Q${x + w / 2},${gy} ${x + w / 2},${gy - 14} L${x + w / 2},${top}`, fill: 'rgba(200,220,240,.07)', stroke: '#cfdbe6', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x - w / 2 - 7},${top} L${x + w / 2 + 7},${top}`, { c: '#cfdbe6', w: 2.6 });
    g.level = (tl, t, k, d = .8) => tl.to(water, { scaleY: k, svgOrigin: `${x} ${gy - 5}`, duration: d, ease: 'sine.inOut' }, t);
    g._o = `${x} ${gy - h / 2}`; g.mouth = [x, top]; return g; };
  // 地下凿出来的池子（地面 gy、中心 x）：wall 描线出来；water 是池里的水（level 让它涨落）；cracks 是池壁、池底的裂缝
  const cisternG = (par, x, gy, w = 160, dh = 78) => { const g = mk('g', { opacity: 0 }, par), b = gy + dh;
    const water = mk('path', { d: `M${x - w / 2 + 4},${gy + 6} L${x + w / 2 - 4},${gy + 6} L${x + w / 2 - 11},${b - 3} L${x - w / 2 + 11},${b - 3} Z`, fill: rgba(WATER, .42) }, g);
    gsap.set(water, { scaleY: 0, svgOrigin: `${x} ${b - 3}` });
    const wall = pen(g, `M${x - w / 2 - 22},${gy} L${x - w / 2},${gy} L${x - w / 2 + 8},${b} L${x + w / 2 - 8},${b} L${x + w / 2},${gy} L${x + w / 2 + 22},${gy}`, { c: STONE, w: 4.6, go: .15 });
    const cracks = [crackP(g, x - w / 2 + 3, gy + 12, 4, 15), crackP(g, x + w / 2 - 4, gy + 8, 4, 16), crackP(g, x - 24, b, 2, 11), crackP(g, x + 30, b, 2, 10)];
    const level = (tl, t, k, d = .8) => tl.to(water, { scaleY: k, svgOrigin: `${x} ${b - 3}`, duration: d, ease: 'sine.inOut' }, t);
    return { g, wall, water, cracks, b, level }; };
  // 一支烟（拿在手里：原点在手上）；_sm 是冒的烟
  const cigH = par => { const g = held(mk('g', { opacity: 0 }, par));
    P(g, 'M-2,0 L17,-5', { c: '#ece6da', w: 3.4 }); mk('circle', { cx: 18, cy: -5, r: 2.4, fill: '#f0a050' }, g);
    g._sm = P(g, 'M20,-10 q-6,-9 0,-18 q6,-9 0,-18', { c: 'rgba(210,210,214,.6)', w: 1.8 }); return g; };
  // 拿在手里的东西：一本打开的书 / 一卷书 / 一部手机 / 一把镐（原点在手上）
  const bookH = (par, s = .55) => { const g = held(mk('g', { opacity: 0 }, par)); gsap.set(openBookG(g, 0, 0, s), { opacity: 1 }); return g; };
  const scrollH = (par, w = 44, h = 30) => { const g = held(mk('g', { opacity: 0 }, par)); gsap.set(scrollG(g, 0, 0, w, h), { opacity: 1 }); return g; };
  const phoneH = par => { const g = held(mk('g', { opacity: 0 }, par)), sc = screenG(g, 0, -12, 20, 34); gsap.set(sc, { opacity: 1 }); g._lit = sc._lit; return g; };
  const pickH = par => { const g = held(mk('g', { opacity: 0 }, par));
    P(g, 'M0,6 L0,-50', { c: WOOD, w: 3.4 }); P(g, 'M-20,-42 Q0,-58 20,-42', { c: STONE, w: 4.2 }); return g; };
  // 一个人的“尘土点”（站着的人形：脚底中心 (x, gy)、身高 h）
  const dustPts = (x, gy, h) => { const pts = [], hr = h * .085, hy = gy - h + hr;
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; pts.push([x + hr * Math.cos(a), hy + hr * Math.sin(a)]); }
    for (let i = 0; i < 6; i++) pts.push([x, hy + hr + 4 + i * h * .075]);
    const hip = gy - h * .46, sh = hy + hr + h * .07;
    for (let i = 1; i <= 3; i++) { pts.push([x - i * h * .03, hip + i * h * .15]); pts.push([x + i * h * .03, hip + i * h * .15]); }
    for (let i = 1; i <= 3; i++) { pts.push([x - i * h * .05, sh + i * h * .07]); pts.push([x + i * h * .05, sh + i * h * .07]); }
    return pts; };

  // ════════ 第六句 ════════
  // ── 我可怜，却不知道自己可怜：一个人哼着歌、笑嘻嘻地走着；“我可怜”——他胸口有一团暗、一道裂纹（其实病得很重）；
  //    “却不知道自己可怜”——他竖起大拇指，蹦了一下：自己一点也不知道
  A.unaware13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPi = OPT(AT, s, 'pity', t0 + 3.3), tUn = OPT(AT, s, 'unaware', tPi + 1);
    ground(svg, 60, 940, GY, { a: .34 });
    const man = person(svg, { x: 250, y: GY, h: 210, op: 0, hair: true }); man.face(tl, 0, 'smile', .01);
    man.show(tl, tE - .3); man.breathe(tl, tE, tUn + 6); man.walk(tl, tE, 480, 2.2);
    const [cx, cy] = man.chestAt();
    const shade = glow(svg, cx, cy + 4, 40, { c0: '#22161a', c1: '#1c1216', a: .9 }), cr = crackP(svg, cx + 1, cy - 26, 5, 11);
    const q = at_(QM(svg, 480, 118, 56), 480, 100);
    const notes = [0, 1].map(i => text(svg, 560 + i * 34, 168 - i * 24, '♪', { s: 30, c: SOFT, font: 'Noto Serif SC', wt: 400, ls: 0 })); hide(...notes);
    const l1 = L(svg, 300, 250, '我可怜', BADL, 26), l2 = L(svg, 740, 220, '却不知道自己可怜', GOLD, 24);
    notes.forEach((n, i) => { SHOW(tl, n, tE + .5 + i * .45); tl.to(n, { y: -30, opacity: 0, duration: 1.1 }, tE + 1.5 + i * .45); });
    popIn(tl, q, t0 + .3, .4); fadeOut(tl, q, tPi - .25, .3);
    on(tl, shade, tPi, .7); drawOn(tl, cr, tPi + .1, .7); SHOW(tl, l1, tPi + .1);
    man.pose(tl, tUn, { a1: 100, e1: 70 }, .4); man.face(tl, tUn + .1, 'grin'); man.hop(tl, tUn + .45, 8, 1); SHOW(tl, l2, tUn + .2);
  };

  // ── 三个称呼：上面一团光（神）；三格——一颗心被光照亮（心灵的光明），光走了，心是黑的；一碗面包（灵魂的食粮），碗空了，人饿着；
  //    一个人头里亮着想法（精神思想的力量），想法灭了，头是空的；不爱这样一位神，三格都暗下去（就是死亡）
  A.names13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tLi = OPT(AT, s, 'light', t0 + 4), tDa = OPT(AT, s, 'dark', tLi + 1.7), tFo = OPT(AT, s, 'food', tDa + 2.5), tHu = OPT(AT, s, 'hungry', tFo + 2.8),
      tPo = OPT(AT, s, 'power', tHu + 1.8), tEm = OPT(AT, s, 'empty', tPo + 3.4), tDe = OPT(AT, s, 'death', tEm + 1.6);
    const lt = glow(svg, 500, 46, 44, { a: .9, rays: 12 });
    const ps = [180, 500, 820].map(x => panelG(svg, x, 240, 290, 270));
    const rays = [180, 500, 820].map(x => arrowP(svg, 500 + (x - 500) * .2, 80, x, 128, { c: GOLD, w: 2 }));
    const hg = heartGold(svg, 180, 236, 46), hd = heartStone(svg, 180, 236, 46);
    const bw = bowlG(svg, 500, 238, 1.6), br = breadG(svg, 500, 222, 1), thin = person(svg, { x: 590, y: 360, h: 120, op: 0 }); thin.face(tl, 0, 'tired', .01);
    const hd2 = headSideG(svg, 820, 240, 60), sp = [0, 1, 2].map(i => glow(svg, 806 + (i - 1) * 22, 220 - (i % 2) * 14, 12, { a: .9 }));
    const lA = L(svg, 180, 396, '心灵的光明', GOLD, 22), lA2 = L(svg, 180, 396, '没有神，心是黑的', BADL, 22);
    const lB = L(svg, 500, 396, '灵魂的食粮', GOLD, 22), lB2 = L(svg, 500, 396, '没有神，灵魂是饿的', BADL, 22);
    const lC = L(svg, 820, 396, '精神思想的力量', GOLD, 22), lC2 = L(svg, 820, 396, '没有神，思想是空的', BADL, 22), lD = L(svg, 245, 66, '不爱这样的一位神，', BADL, 24), lD2 = L(svg, 755, 66, '就是死亡', BADL, 24);   // 分在光的两边，不压框线
    on(tl, lt, tE - .4, .7); on(tl, ps, tE - .3, .6); on(tl, [bw, hd2], tE - .2, .5); tl.to(hd, { opacity: .55, duration: .5 }, tE - .2);   // 三格一开始都有东西：灰的心、空碗、空的头
    drawOn(tl, rays[0], tLi - .2, .5); tl.to(hd, { opacity: 0, duration: .5 }, tLi); on(tl, hg, tLi, .6); SHOW(tl, lA, tLi + .2); sparkle(tl, svg, 180, 236, tLi + .5, { r: 26 });
    tl.to(rays[0], { opacity: 0, duration: .5 }, tDa); tl.to(hg, { opacity: 0, duration: .8 }, tDa); on(tl, hd, tDa + .2, .8); fadeOut(tl, lA, tDa, .3); SHOW(tl, lA2, tDa + .3);
    drawOn(tl, rays[1], tFo - .2, .5); popIn(tl, br, tFo, .5); SHOW(tl, lB, tFo + .1);
    tl.to(rays[1], { opacity: 0, duration: .5 }, tHu - 1.1); tl.to(br, { opacity: 0, y: -20, duration: .6 }, tHu - 1.1); fadeOut(tl, lB, tHu - 1.2, .3); SHOW(tl, lB2, tHu - 1);
    thin.show(tl, tHu - .3); thin.pose(tl, tHu, { a1: 50, e1: 60, lean: 10, head: 14 }, .5);
    drawOn(tl, rays[2], tPo - .2, .5); sp.forEach((g, i) => on(tl, g, tPo + .6 + i * .2, .4)); SHOW(tl, lC, tPo + .7);
    tl.to(rays[2], { opacity: 0, duration: .5 }, tEm - .9); sp.forEach((g, i) => tl.to(g, { opacity: 0, duration: .5 }, tEm - .8 + i * .15)); fadeOut(tl, lC, tEm - .9, .3); SHOW(tl, lC2, tEm - .7);
    tl.to([...ps, bw, hd2, hd], { opacity: .35, duration: 1.2 }, tDe + .2); tl.to(lt, { opacity: .5, duration: 1.2 }, tDe + .2); thin.fade(tl, tDe + .2, .3, 1.2); SHOW(tl, lD, tDe + .3); SHOW(tl, lD2, tDe + 1.6);
  };

  // ── 老底嘉的教会：一个人站在镜子前，身边一袋袋钱（我是富足、已经发了财、一样都不缺）；一道光照下来，镜子里照出的
  //    却是一个衣衫破烂、闭着眼睛、垂着手的人（困苦、可怜、贫穷、瞎眼、赤身）
  A.laodicea13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRi = OPT(AT, s, 'rich', t0 + 4), tWe = OPT(AT, s, 'wealth', tRi + 1.4), tLa = OPT(AT, s, 'lack', tWe + 1.3), tKn = OPT(AT, s, 'know', tLa + 1.1),
      tPo = OPT(AT, s, 'poor', tKn + 3.1), tKu = OPT(AT, s, 'kun', tPo - 1), tNa = OPT(AT, s, 'naked', tPo + 2.5);
    ground(svg, 60, 940, GY, { a: .34 });
    const sacks = [0, 1, 2].map(i => sackG(svg, 140 + i * 60, GY, .9 - i * .1)); const cs = [0, 1, 2, 3].map(i => coinG(svg, 190 + i * 26, GY - 70 - (i % 2) * 14, 9));
    const man = person(svg, { x: 330, y: GY, h: 210, op: 0, beard: true }); man.face(tl, 0, 'grin', .01); const mc = crown(man.root, 0, -man.H * .95, .55, { op: 1 });
    const mr = mirrorG(svg, 640, GY, 160, 250), ref = person(mr.inner, { x: 640, y: GY - 34, h: 186, op: 0, f: -1, beard: true }); ref.face(tl, 0, 'grin', .01);
    const rc = crown(ref.root, 0, -ref.H * .95, .5, { op: 1 }), rags = mk('g', { opacity: 0 }, mr.inner);
    P(rags, `M612,${GY - 140} l10,18 l-6,14 l12,16 M664,${GY - 136} l-8,16 l8,12 l-10,18 M626,${GY - 92} l8,10 l-4,12 M656,${GY - 90} l-6,12 l6,10`, { c: SOFT, w: 2 });
    const lt = glow(svg, 640, 30, 40, { a: .85, rays: 10 }), bm = beamG(svg, 640, 60, GY, 220, .12);
    const l1 = L(svg, 330, 130, '我是富足', GOLD, 24), l2 = L(svg, 200, 262, '已经发了财', GOLD, 22), ok = at_(OK(svg, 440, 150, 36), 440, 136), l3 = L(svg, 330, 412, '一样都不缺', GOLD, 22);
    const words = ['困苦', '可怜', '贫穷', '瞎眼', '赤身'].map((w, i) => L(svg, 850, 90 + i * 56, w, BADL, 26));
    on(tl, sacks, tE - .4, .5); man.show(tl, tE - .3); on(tl, mr.g, tE - .3, .6); ref.show(tl, tE - .2); man.breathe(tl, tE, tNa + 6); ref.breathe(tl, tE, tNa + 6);
    man.turn(tl, tE + .2, 1); SHOW(tl, l1, tRi + .1); man.pose(tl, tRi + .2, { a1: 30, e1: 120, a2: 26, e2: 124, head: -8 }, .5); ref.pose(tl, tRi + .2, { a1: 30, e1: 120, a2: 26, e2: 124, head: -8 }, .5);
    cs.forEach((c, i) => popIn(tl, c, tWe + i * .15, .35)); SHOW(tl, l2, tWe + .4); popIn(tl, ok, tLa + .1, .4); SHOW(tl, l3, tLa + .1);
    on(tl, lt, tKn - .2, .6); on(tl, bm, tKn, .6); fadeOut(tl, [l1, l2, l3, ok], tKn, .4);
    ref.pose(tl, tKn + .4, { a1: 6, e1: 10, a2: -6, e2: 10, lean: 8, head: 18 }, .8); ref.face(tl, tKn + .5, 'sleep'); tl.to(rc, { opacity: 0, duration: .6 }, tKn + .4); on(tl, rags, tKn + .6, .6);
    man.face(tl, tKn + 1, 'wow'); man.pose(tl, tKn + 1, 'relax', .5);
    [tKu, tPo, tPo + .84, tPo + 1.62, tNa].forEach((t, i) => SHOW(tl, words[i], t + .05));
    tl.to(sacks.concat(cs), { opacity: .25, duration: 1 }, tNa + .2); tl.to(mc, { opacity: .3, duration: 1 }, tNa + .2);
  };

  // ════════ 第七句 ════════
  // ── 走上歪路，四周都是掌声：左上一团光，一条小路通向光；他却转身拐上一条往右下去的弯路；路后面站满了人，一起喊“好啊！好啊！”；
  //    走错路的不止他一个：又有两个人跟上来
  A.cheer13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 372, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLv = OPT(AT, s, 'leave', t0 + 1.15), tOd = OPT(AT, s, 'odd', t0 + 3.6), tCl = OPT(AT, s, 'clap', tOd + 3.1), tHa = OPT(AT, s, 'hao', tCl + 1.5),
      tAl = OPT(AT, s, 'alone', tCl + 3), tCw = OPT(AT, s, 'crowd', tAl + 3.1);
    const lt = glow(svg, 120, 78, 46, { a: .9, rays: 12 });
    const r1 = roadP(svg, [[300, GY], [236, 250], [156, 132]], { bend: 18, c: 'rgba(243,211,140,.55)', w: 3 });
    const r2 = roadP(svg, [[300, GY + 2], [450, GY + 6], [600, GY + 12], [750, GY + 18], [910, GY + 26]], { bend: 7, c: 'rgba(181,170,150,.62)', w: 3 });
    const dk = glow(svg, 900, 380, 170, { c0: '#0c0a0c', c1: '#0c0a0c', a: .75 });
    const cA = crowdG(svg, 430, 650, 300, 5), cB = crowdG(svg, 680, 920, 306, 5);
    const man = person(svg, { x: 300, y: GY, h: 150, op: 0, f: -1 }); man.face(tl, 0, 'neutral', .01);
    const f2 = [0, 1].map(i => { const p = person(svg, { x: 290 - i * 16, y: GY, h: 140 - i * 6, op: 0, hair: i === 0 }); p.face(tl, 0, 'grin', .01); return p; });
    const l1 = L(svg, 470, 414, '歪路', BADL, 24), l2 = L(svg, 862, 236, '掌声', GOLD, 24);
    on(tl, lt, tE - .4, .7); drawOn(tl, r1, tE - .4, 1); drawOn(tl, r2, tE - .3, 1.2); on(tl, dk, tE - .3, .8);
    man.show(tl, tE - .3); man.breathe(tl, tE, tCw + 6);
    man.walk(tl, tLv, 500, 2.4); man.to(tl, tLv + .25, 2.15, { y: GY + 8 }, 'sine.inOut'); man.face(tl, tLv + .3, 'content');
    SHOW(tl, l1, tOd + 1.8);
    on(tl, cA, tCl - .3, .5); on(tl, cB, tCl - .15, .5);
    [cA, cB].forEach((c, i) => tl.to(c, { y: -5, duration: .22, yoyo: true, repeat: 9, ease: 'sine.inOut' }, tHa + i * .1));
    haha(tl, svg, 520, 228, tHa, 1.2, { words: ['好啊！'], c: GOLD, s: 26 }); haha(tl, svg, 690, 222, tHa + .45, 1.2, { words: ['好啊！'], c: GOLD, s: 26 }); SHOW(tl, l2, tCl + .8);
    man.face(tl, tHa + .2, 'grin'); man.walk(tl, tHa + .6, 700, 2.2); man.to(tl, tHa + .6, 2.2, { y: GY + 15 }, 'sine.inOut');
    f2.forEach((p, i) => { p.show(tl, tAl + i * .35); p.breathe(tl, tAl, tCw + 6); p.walk(tl, tAl + .35 + i * .35, 560 - i * 70, 2.6); p.to(tl, tAl + .35 + i * .35, 2.6, { y: GY + 10 - i * 2 }, 'sine.inOut'); });
    haha(tl, svg, 640, 228, tCw + 1.9, 1.7, { words: ['好啊！', '好啊！'], c: GOLD, s: 24 });
    [cA, cB].forEach((c, i) => tl.to(c, { y: -5, duration: .22, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tCw + 1.9 + i * .1));
  };

  // ════════ 第八句 ════════
  // ── “淫乱”是旧约的说法：左上一团光（神），一根金线把光、一枚戒指、一个人连在一起（立约，像婚约）；人转身走向一堆钱和王冠，
  //    心飘过去（去爱别的东西）；戒指裂成两半（对婚姻的不忠）
  A.ring13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLe = OPT(AT, s, 'leave', t0 + 2.4), tUn = OPT(AT, s, 'unfaithful', tLe + 2.4);
    ground(svg, 60, 940, GY, { a: .32 });
    const lt = glow(svg, 190, 110, 50, { a: .9, rays: 12 });
    const man = person(svg, { x: 450, y: GY, h: 200, op: 0, f: -1 }); man.face(tl, 0, 'content', .01);
    const tieA = pen(svg, 'M234,134 Q296,150 322,182', { c: GOLD, w: 2.4, go: .3 }), tieB = pen(svg, 'M358,214 Q392,238 428,252', { c: GOLD, w: 2.4, go: .3 }); hide(tieA, tieB);
    const rg = ringG(svg, 340, 198, 26);
    const pile = mk('g', { opacity: 0 }, svg); [0, 1, 2, 3, 4].forEach(i => gsap.set(coinG(pile, 790 + (i % 3) * 22 - 22, GY - 9 - Math.floor(i / 3) * 16 - (i % 2) * 4, 10), { opacity: 1 }));
    crown(pile, 870, GY - 4, .7, { op: 1 }); gsap.set(sackG(pile, 720, GY, .8), { opacity: 1 });
    const l1 = L(svg, 560, 150, '离开神', BADL, 24), l2 = L(svg, 790, 300, '别的东西', SOFT, 24), l3 = L(svg, 340, 284, '婚姻的不忠', BADL, 24);
    on(tl, lt, tE - .4, .7); man.show(tl, tE - .3); man.breathe(tl, tE, tUn + 4);
    drawOn(tl, tieA, t0 + .2, .7); popIn(tl, rg, t0 + .6, .5); drawOn(tl, tieB, t0 + .9, .6); man.face(tl, t0 + .8, 'smile');
    // 人离开神，去爱别的东西
    tl.to(tieB, { opacity: 0, duration: .5 }, tLe + .2); SHOW(tl, l1, tLe + .2); man.walk(tl, tLe + .1, 660, 1.8); man.face(tl, tLe + .3, 'neutral');
    on(tl, pile, tLe + .5, .6); sparkle(tl, svg, 800, GY - 40, tLe + .9, { r: 26, c: '#f3d38c' });
    hearts(tl, svg, 690, GY - 170, tLe + .9, 3, { c: '#eba27c', s: 10 }); SHOW(tl, l2, tLe + 1.3); man.face(tl, tLe + 1.2, 'grin');
    // 就像对婚姻的不忠：戒指裂开
    tl.to(tieA, { opacity: 0, duration: .6 }, tUn + .1);
    tl.to(rg.L, { x: -26, y: 10, rotation: -24, svgOrigin: '340 198', duration: .9, ease: 'power2.out' }, tUn + .3);
    tl.to(rg.R, { x: 26, y: 14, rotation: 26, svgOrigin: '340 198', duration: .9, ease: 'power2.out' }, tUn + .3);
    fadeOut(tl, l1, tUn, .3); SHOW(tl, l3, tUn + .75);
  };

  // ── 世上的友谊，常常是一起离开神：一伙人背着光往右走；他跟了几步，停下来回头看光；那伙人回头冲他喊“好啊！好啊！”，
  //    接着指着他笑；他脸红了，低下头（丢脸），转身跟了上去
  A.friends13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTo = OPT(AT, s, 'together', t0 + 2.55), tCh = OPT(AT, s, 'cheer', t0 + 5.5), tSh = OPT(AT, s, 'shame', tCh + 2.8);
    ground(svg, 60, 940, GY, { a: .32 });
    const lt = glow(svg, 110, 90, 46, { a: .9, rays: 12 });
    const gang = [0, 1, 2].map(i => { const p = person(svg, { x: 340 + i * 64, y: GY, h: 176 - (i % 2) * 8, op: 0, hair: i === 1 }); p.face(tl, 0, 'grin', .01); return p; });
    const me = person(svg, { x: 250, y: GY, h: 170, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const l1 = L(svg, 660, 150, '一起离开神', BADL, 24), l2 = L(svg, 420, 160, '丢脸', BADL, 26);
    on(tl, lt, tE - .4, .7); gang.forEach((p, i) => p.show(tl, tE - .3 + i * .1)); me.show(tl, tE - .2); [...gang, me].forEach(p => p.breathe(tl, tE, tSh + 4));
    // 一起离开神：一伙人往右走，离光越来越远；他也跟了几步
    gang.forEach((p, i) => p.walk(tl, tTo + i * .08, 620 + i * 64, 2.2)); me.walk(tl, tTo + .3, 420, 1.6); SHOW(tl, l1, tTo + .1);
    // 那些“好啊！好啊！”：他们回过头来冲他喊；他回头看光，犹豫
    gang.forEach((p, i) => { p.turn(tl, tCh - .9 + i * .08, -1); p.pose(tl, tCh - .8 + i * .08, 'wave', .4); p.waveHand(tl, tCh - .5 + i * .08, 1.6); });
    haha(tl, svg, 690, 170, tCh - .7, 1.2, { words: ['好啊！'], c: GOLD, s: 26 });
    me.turn(tl, tCh - .4, -1); me.face(tl, tCh - .3, 'worry'); fadeOut(tl, l1, tCh - 1.25, .3);
    // 不跟大家一起，是丢脸的事：他们指着他笑；他脸红了，低下头，转身跟上去
    gang.forEach((p, i) => { p.pose(tl, tSh + i * .1, 'point', .4); p.face(tl, tSh + .1, 'laugh'); });
    haha(tl, svg, 650, 186, tSh + .3, 1.6, { c: WARM, s: 26 });
    me.blush(tl, tSh + 1.4, .5); me.face(tl, tSh + 1.4, 'sad'); me.pose(tl, tSh + 1.5, { head: 20, a1: 4, e1: 8, a2: -4, e2: 8 }, .5); SHOW(tl, l2, tSh + 1.6);
    me.walk(tl, tSh + 2.2, 520, 1.2);
  };

  // ── 旧约的先知常说：左边一位先知拿着书卷在讲；以色列人转身离开光，走到金牛犊前面跪下（拜偶像，就是“行淫”）；
  //    一颗颗心从他们胸口飞向金牛犊（心离开了神，去爱别的东西）
  A.calf13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tId = OPT(AT, s, 'idol', t0 + 2), tAd = OPT(AT, s, 'adultery', tId + 2.5), tMe = OPT(AT, s, 'mean', tAd + 1.4), tHe = OPT(AT, s, 'heart', tMe + 2.9);
    ground(svg, 40, 960, GY, { a: .32 });
    const lt = glow(svg, 230, 80, 46, { a: .9, rays: 12 });
    const pr = person(svg, { x: 96, y: GY, h: 190, op: 0, beard: true }); pr.face(tl, 0, 'neutral', .01);
    const sc = scrollH(pr.root); gsap.set(sc, { opacity: 1 }); pr.hold(sc, 2, 10, -4);
    const cf = calfG(svg, 830, GY, 1.25);
    const ppl = [0, 1, 2].map(i => { const p = person(svg, { x: 380 + i * 62, y: GY, h: 168 - (i % 2) * 10, op: 0, f: -1, hair: i === 1, dress: i === 1 }); p.face(tl, 0, 'content', .01); return p; });
    const l1 = L(svg, 600, 150, '拜偶像', BADL, 24), l2 = L(svg, 600, 150, '＝ 行淫', BADL, 28), l3 = L(svg, 520, 150, '心离开了神', BADL, 24), l4 = L(svg, 830, 196, '去爱别的东西', SOFT, 22);
    on(tl, lt, tE - .4, .7); pr.show(tl, tE - .3); ppl.forEach((p, i) => p.show(tl, tE - .2 + i * .1));
    [pr, ...ppl].forEach(p => p.breathe(tl, tE, tHe + 5));
    pr.talk(tl, t0 + .1, 1.6); pr.pose(tl, t0 + .1, { a1: 60, e1: 20 }, .5);
    // 以色列人离开神去拜偶像
    on(tl, cf, tId - .2, .6); sparkle(tl, svg, 850, GY - 80, tId + .3, { r: 30, c: '#f3d38c' });
    ppl.forEach((p, i) => { p.walk(tl, tId + .8 + i * .1, 560 + i * 62, 1.2); p.face(tl, tId + .9, 'grin'); p.pose(tl, tId + 2.1 + i * .1, 'kneelPray', .6); });
    SHOW(tl, l1, tId + 1.6);
    // 就是行淫
    pr.pose(tl, tAd + .2, 'point', .4); pr.talk(tl, tAd + .2, 1.2); fadeOut(tl, l1, tAd + .5, .3); SHOW(tl, l2, tAd + .85);
    // 心离开了神，去爱别的东西
    pr.fade(tl, tMe + .2, .35, .8); fadeOut(tl, l2, tHe - .3, .3); SHOW(tl, l3, tHe + .1);
    ppl.forEach((p, i) => { const [hx, hy] = p.chestAt(), h = heartG(svg, hx, hy, 9, { fill: 'rgba(235,150,130,.4)' }), t1 = tHe + .9 + i * .25;
      tl.set(h, { opacity: 1 }, t1); along(tl, h, t1, 1.2, [hx, hy], [(hx + 830) / 2, hy - 110], [830, GY - 110]); tl.to(h, { opacity: 0, duration: .3 }, t1 + 1.15); });
    SHOW(tl, l4, tHe + 1.3);
  };

  // ── 以不随波逐浪为可耻（中学的例子）：右边是学校；几个同学从学校那边一起走过来；
  //    大家都在抽烟——他摆手不抽——他们指着他笑；大家都在抄作业——他不抄——“装！”；大家都在说一个同学的坏话——
  //    他不说——他们转过来盯着他（下一个就是你），他冒汗；不是那件事有多好（他耸耸肩），是不跟着做太丢脸（他脸红，低着头走进人群）
  A.peer13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSm = OPT(AT, s, 'smoke', t0 + 1.2), tLa = OPT(AT, s, 'laugh', tSm + 1.2), tCo = OPT(AT, s, 'copy', tLa + 2.3), tFa = OPT(AT, s, 'fake', tCo + 1.6),
      tGo = OPT(AT, s, 'gossip', tFa + 2.6), tNe = OPT(AT, s, 'next', tGo + 2.5), tNg = OPT(AT, s, 'notgood', tNe + 2.8), tSh = OPT(AT, s, 'shame', tNg + 3.8);
    ground(svg, 40, 960, GY, { a: .32 });
    const sch = schoolG(svg, 860, GY, 180, 150);
    const you = person(svg, { x: 220, y: GY, h: 160, op: 0, hair: true }); you.face(tl, 0, 'neutral', .01);
    const cl = [0, 1, 2].map(i => { const p = person(svg, { x: 590 + i * 66, y: GY, h: 160 - (i % 2) * 8, op: 0, f: -1, hair: i === 2, dress: i === 2 }); p.face(tl, 0, 'grin', .01); return p; });
    const cigs = cl.map(p => { const c = cigH(p.root); p.hold(c, 1, 0, 0); return c; });
    const nbs = cl.map(p => { const b = bookH(p.root, .42); p.hold(b, 1, 6, -4); return b; });
    const vic = person(svg, { x: 690, y: GY, h: 150, op: 0, f: -1 }); vic.face(tl, 0, 'sad', .01);
    const bub = bubble(svg, 290, 140, 92, 64, 372, 212, { t: '装！', s: 30, c: SOFT });
    const lC = L(svg, 450, 140, '抽烟', SOFT, 24), lH = L(svg, 450, 140, '抄作业', SOFT, 24), lG = L(svg, 600, 140, '说坏话', SOFT, 24);
    on(tl, sch, tE - .4, .6); you.show(tl, tE - .3); cl.forEach((p, i) => p.show(tl, tE - .2 + i * .1)); [you, ...cl].forEach(p => p.breathe(tl, tE, tSh + 4));
    // 随波逐浪：几个同学一起从学校那边走过来
    cl.forEach((p, i) => p.walk(tl, tE + .5 + i * .12, 380 + i * 66, 2.4));
    // 大家都在抽烟，你不抽，就有人笑你
    cl.forEach((p, i) => { on(tl, cigs[i], tSm + .2 + i * .1, .4); p.pose(tl, tSm + .2 + i * .1, { a1: 40, e1: 116, head: -4 }, .5); tl.to(cigs[i]._sm, { opacity: .15, duration: .45, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tSm + .7); });
    SHOW(tl, lC, tSm + .6);
    you.pose(tl, tLa, { a1: 76, e1: -6 }, .35); you.face(tl, tLa, 'frown');
    cl.forEach((p, i) => { p.pose(tl, tLa + 1.2 + i * .08, 'point', .4); p.face(tl, tLa + 1.2, 'laugh'); }); haha(tl, svg, 460, 170, tLa + 1.3, 1.4, { c: WARM, s: 26 });
    // 大家都在抄作业，你不抄，就有人说你装
    fadeOut(tl, cigs, tCo - .3, .3); fadeOut(tl, lC, tCo - .3, .3); you.pose(tl, tCo - .2, 'relax', .4); you.face(tl, tCo, 'neutral');
    cl.forEach((p, i) => { p.face(tl, tCo, 'neutral'); on(tl, nbs[i], tCo + .1 + i * .1, .4); p.pose(tl, tCo + .1 + i * .1, READ, .5); });
    SHOW(tl, lH, tCo + .9); you.pose(tl, tFa + .1, 'cross', .5);
    cl[0].pose(tl, tFa + 1.6, 'point', .4); cl[0].face(tl, tFa + 1.7, 'talk'); POP(tl, bub, tFa + 1.95, .45); UNPOP(tl, bub, tGo + .7, .35);
    // 大家都在说一个同学的坏话，你不说，下一个被说的就是你
    fadeOut(tl, nbs, tGo - .3, .3); fadeOut(tl, lH, tGo - .3, .3); you.pose(tl, tGo - .2, 'relax', .4);
    vic.show(tl, tGo - .1); cl.forEach((p, i) => { p.turn(tl, tGo + .1 + i * .06, 1); p.pose(tl, tGo + .3 + i * .06, i === 1 ? 'point' : { a1: 34, e1: 110, head: 6 }, .4); p.face(tl, tGo + .3, 'grin'); p.talk(tl, tGo + .5, 1.6, 'talkh', 'grin'); });
    SHOW(tl, lG, tGo + 2.1);
    vic.fade(tl, tNe + .7, 0, .5); fadeOut(tl, lG, tNe + 1.4, .3);
    cl.forEach((p, i) => { p.turn(tl, tNe + .9 + i * .06, -1); p.pose(tl, tNe + 1, 'relax', .4); }); cl[1].pose(tl, tNe + 1.7, 'point', .4); cl.forEach(p => p.face(tl, tNe + 1.8, 'look'));
    you.face(tl, tNe + 1.4, 'worry'); you.sweat(tl, tNe + 1.6, 1.4);
    // 不是因为这件事有多好，是因为不跟着做，太丢脸了
    you.pose(tl, tNg + .2, 'shrug', .5); you.face(tl, tNg + .2, 'frown'); cl.forEach(p => p.face(tl, tNg + .3, 'grin'));
    you.blush(tl, tSh + .3, .5); you.face(tl, tSh + .3, 'sad'); you.pose(tl, tSh + .4, { a1: 4, e1: 8, a2: -4, e2: 8, head: 18 }, .5); you.walk(tl, tSh + .9, 320, 1.2);
  };

  // ── 诗篇第一篇：左边三个小场面——几个人凑在一起出坏主意（恶人的计谋）、两个人站在一条路上（罪人的道路）、
  //    两个人坐在长凳上讥笑（亵慢人的座位），说到一个就打一个叉；右边一个人坐在光里读书卷（喜爱耶和华的律法），
  //    太阳落下去、月亮升起来（昼夜思想），他身边亮起一圈光（这人便为有福）
  A.ps1_13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWa = OPT(AT, s, 'walk', t0 + 1.9), tSt = OPT(AT, s, 'stand', tWa + 1.9), tSi = OPT(AT, s, 'sit', tSt + 1.9), tLa = OPT(AT, s, 'law', tSi + 2.3),
      tNi = OPT(AT, s, 'night', tLa + 2.6), tBl = OPT(AT, s, 'bless', tNi + 1.1);
    ground(svg, 40, 960, GY, { a: .32 });
    const a = [0, 1].map(i => { const p = person(svg, { x: 110 + i * 70, y: GY, h: 118, op: 0, f: i ? -1 : 1, beard: i === 1 }); p.face(tl, 0, 'grin', .01); p.pose(tl, 0, { lean: 10, head: 10, a1: 30, e1: 80 }, .01); return p; });
    const road = P(svg, `M262,${GY - 2} Q330,${GY - 8} 412,${GY - 2}`, { c: SAND, w: 4, op: 0 });
    const b = [0, 1].map(i => { const p = person(svg, { x: 306 + i * 62, y: GY - 4, h: 118, op: 0, f: i ? -1 : 1, hair: i === 0 }); p.face(tl, 0, 'neutral', .01); p.pose(tl, 0, 'cross', .01); return p; });
    const c = [0, 1].map(i => { const p = person(svg, { x: 498 + i * 64, y: GY, h: 118, op: 0, f: i ? -1 : 1 }); p.pose(tl, 0, 'sit', .01, { a1: 20, e1: 60, a2: 16, e2: 64 }); p.face(tl, 0, 'grin', .01); return p; });
    const bench = P(svg, `M472,${GY - c[0].SH} L590,${GY - c[0].SH} M480,${GY - c[0].SH} L480,${GY} M582,${GY - c[0].SH} L582,${GY}`, { c: WOOD, w: 3, op: 0 });
    const xs = [145, 337, 530].map(x => at_(X(svg, x, 222, 54), x, 204));
    const la = [['恶人的计谋', 145], ['罪人的道路', 337], ['亵慢人的座位', 530]].map(([t, x]) => L(svg, x, 412, t, SOFT, 20));
    const bm = person(svg, { x: 820, y: GY, h: 160, op: 0, beard: true }); bm.pose(tl, 0, 'sitFloor', .01, READ); bm.face(tl, 0, 'content', .01);
    const sc = scrollH(bm.root, 50, 32); gsap.set(sc, { opacity: 1 }); bm.hold(sc, 1, 6, -6);
    const lt = glow(svg, 820, 86, 44, { a: .9, rays: 12 }), bmb = beamG(svg, 820, 110, GY, 170, .12);
    const sun = glow(svg, 680, 150, 26, { c0: '#ffd9a0', c1: '#f2a860', a: .9 }), moon = mk('g', { opacity: 0 }, svg);
    mk('path', { d: 'M944,96 A18,18 0 1 0 944,132 A13,13 0 1 1 944,96 Z', fill: 'rgba(255,236,190,.55)', stroke: '#ffe7b0', 'stroke-width': 1.6 }, moon);
    const lL = L(svg, 820, 412, '耶和华的律法', GOLD, 22), lN = L(svg, 700, 56, '昼夜', LIGHT, 22), lB = L(svg, 940, 230, '有福', GOLD, 28);
    bm.show(tl, tE - .3); bm.breathe(tl, tE, tBl + 6); tl.to(lt, { opacity: .45, duration: .7 }, tE - .3);
    // 不从恶人的计谋 / 不站罪人的道路 / 不坐亵慢人的座位
    a.forEach((p, i) => { p.show(tl, tWa - .3 + i * .1); p.breathe(tl, tWa, tBl + 4); p.talk(tl, tWa + .2 + i * .5, .9, 'talkh', 'grin'); }); SHOW(tl, la[0], tWa + .6); popIn(tl, xs[0], tWa + 1.4, .4);
    on(tl, road, tSt - .3, .4); b.forEach((p, i) => { p.show(tl, tSt - .25 + i * .1); p.breathe(tl, tSt, tBl + 4); }); SHOW(tl, la[1], tSt + .6); popIn(tl, xs[1], tSt + 1.2, .4);
    on(tl, bench, tSi - .3, .4); c.forEach((p, i) => { p.show(tl, tSi - .25 + i * .1); p.breathe(tl, tSi, tBl + 4); p.face(tl, tSi + .6, 'laugh'); }); haha(tl, svg, 530, 250, tSi + .6, 1.4, { c: WARM, s: 24 });
    SHOW(tl, la[2], tSi + .6); popIn(tl, xs[2], tSi + 1.5, .4);
    // 惟喜爱耶和华的律法：光亮起来，照在读书卷的人身上
    tl.to(lt, { opacity: 1, duration: .8 }, tLa); on(tl, bmb, tLa + .2, .8); SHOW(tl, lL, tLa + 1.2); bm.nod(tl, tLa + .6, 2, 6, .3);
    tl.to([...a.map(p => p.outer), ...b.map(p => p.outer), ...c.map(p => p.outer), road, bench, ...xs, ...la], { opacity: .3, duration: .8 }, tLa + .3);
    // 昼夜思想：太阳落下，月亮升起
    on(tl, sun, tNi - .4, .4); tl.to(sun, { x: -60, y: 170, opacity: 0, duration: 1.4, ease: 'sine.in' }, tNi); on(tl, moon, tNi + .7, .8); SHOW(tl, lN, tNi + .1);
    // 这人便为有福
    sparkle(tl, svg, 820, GY - 70, tBl + .9, { r: 44 }); sparkle(tl, svg, 820, GY - 70, tBl + 1.4, { r: 60 }); bm.face(tl, tBl + .9, 'happy'); SHOW(tl, lB, tBl + 1.1);
  };

  // ════════ 第九句 ════════
  // ── 眼泪放错了地方：中间一个少年捧着书；左边一个罐子写着“该哭的”，上面只有一滴虚线的泪（他不哭）；右边一个罐子写着“狄多”，
  //    他哭了，一滴滴眼泪都飞进右边的罐子，罐子越来越满；一个箭头指着右边的罐子：放错了地方
  A.misplaced13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDi = OPT(AT, s, 'dido', t0 + 2.9), tWr = OPT(AT, s, 'wrong', tDi + 3.3);
    ground(svg, 60, 940, GY, { a: .32 });
    const jl = jarG(svg, 210, GY), jr = jarG(svg, 790, GY);
    const yo = person(svg, { x: 500, y: GY, h: 190, op: 0, hair: true }); yo.pose(tl, 0, READ, .01); yo.face(tl, 0, 'neutral', .01);
    const bk = bookH(yo.root, .6); gsap.set(bk, { opacity: 1 }); yo.hold(bk, 1, 6, -6);
    const ghost = tearG(svg, 210, 196, 16, { fill: false, c: SOFT });
    const lL = L(svg, 210, 412, '该哭的', GOLD, 24), lR = L(svg, 790, 412, '狄多', BADL, 24), lW = L(svg, 640, 150, '放错了地方', BADL, 26);
    const arr = arrowP(svg, 560, 210, 740, 250, { c: BADL, w: 2.6 });
    on(tl, [jl, jr], tE - .4, .6); yo.show(tl, tE - .3); yo.breathe(tl, tE, tWr + 6);
    // 这些真正该哭的事，我不哭
    yo.turn(tl, t0 + .9, -1); SHOW(tl, lL, t0 + .9); popIn(tl, ghost, t0 + 1.2, .5); yo.face(tl, t0 + 1.9, 'blank'); yo.turn(tl, t0 + 2, 1);
    // 我哭的是狄多死了
    SHOW(tl, lR, tDi + .9); yo.face(tl, tDi + .3, 'cry'); yo.tears(tl, tDi + .4, 2.8);
    const [ex, ey] = yo.headAt();
    [0, 1, 2, 3].forEach(i => { const t1 = tDi + .5 + i * .6, d = tearG(svg, ex + 10, ey + 6, 8);
      tl.set(d, { opacity: 1 }, t1); along(tl, d, t1, .8, [ex + 10, ey + 6], [(ex + 790) / 2, ey - 70], [790, GY - 120], 'sine.in'); tl.to(d, { opacity: 0, duration: .15 }, t1 + .75);
      jr.level(tl, t1 + .8, .15 + i * .15, .4); });
    // 他把自己的眼泪放错了地方
    drawOn(tl, arr, tWr + .7, .6); SHOW(tl, lW, tWr + 1.3); popIn(tl, at_(X(svg, 790, 222, 40), 790, 208), tWr + 1.6, .4);
    tl.to(ghost, { opacity: .55, duration: .3, yoyo: true, repeat: 3 }, tWr + 1.8);
  };

  // ── 两种忧愁：两个人都在哭（哀恸的人）；上面一团光淡淡地亮起来（必得安慰）；
  //    左边的人转向光、跪下（依着神的意思忧愁），眼泪里懊悔，站起来举起手、身上有光（以致得救）；
  //    右边的人背过身去，一个人往黑暗里走，越走越暗（世俗的忧愁是叫人死）
  A.sorrow13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCo = OPT(AT, s, 'comfort', tE + 2.5), tGo = OPT(AT, s, 'godly', t0 + 3.5), tRe = OPT(AT, s, 'repent', tGo + 2), tSa = OPT(AT, s, 'saved', tRe + 2.9),
      tWo = OPT(AT, s, 'world', tSa + 1.4);
    ground(svg, 60, 940, GY, { a: .32 });
    const lt = glow(svg, 330, 64, 44, { a: .9, rays: 12 }), bm = beamG(svg, 330, 90, GY, 190, .13), aura = glow(svg, 330, GY - 90, 90, { a: .5 });
    const dk = glow(svg, 860, 330, 190, { c0: '#08070a', c1: '#08070a', a: .85 });
    const lf = person(svg, { x: 330, y: GY, h: 180, op: 0 }), rf = person(svg, { x: 670, y: GY, h: 180, op: 0, f: -1, hair: true });
    [lf, rf].forEach(p => { p.face(tl, 0, 'cry', .01); p.pose(tl, 0, { a1: 30, e1: 130, a2: 26, e2: 136, head: 18, lean: 6 }, .01); });
    const l0 = L(svg, 500, 150, '两种忧愁', SOFT, 26), l1 = L(svg, 330, 412, '依着神的意思忧愁', GOLD, 22), l2 = L(svg, 330, 150, '以致得救', GOLD, 26),
      l3 = L(svg, 700, 412, '世俗的忧愁', SOFT, 22), l4 = L(svg, 800, 170, '叫人死', BADL, 26);
    lf.show(tl, tE - .3); rf.show(tl, tE - .2); lf.breathe(tl, tE, tWo + 6); rf.breathe(tl, tE, tWo + 6); lf.tears(tl, tE, 2.4); rf.tears(tl, tE + .3, 2.4);
    // 因为他们必得安慰：光淡淡地亮起来
    tl.to(lt, { opacity: .45, duration: 1 }, tCo);
    SHOW(tl, l0, t0 + 2.2);
    // 依着神的意思忧愁：左边的人转向光，跪下
    fadeOut(tl, l0, tGo - .3, .3); tl.to(lt, { opacity: 1, duration: .8 }, tGo); on(tl, bm, tGo + .2, .8);
    lf.pose(tl, tGo + .1, 'kneelPray', .8); lf.face(tl, tGo + .3, 'sad'); SHOW(tl, l1, tGo + .3);
    // 就生出没有后悔的懊悔来
    lf.tears(tl, tRe + .2, 2.2); lf.pose(tl, tRe + .3, { head: 26 }, .6);
    // 以致得救：站起来，举起手，身上有光
    lf.pose(tl, tSa, 'up', .8); lf.face(tl, tSa + .2, 'happy'); on(tl, aura, tSa + .2, .8); sparkle(tl, svg, 330, GY - 150, tSa + .4, { r: 40 }); SHOW(tl, l2, tSa + .4);
    // 但世俗的忧愁是叫人死：右边的人背过身，往黑暗里走
    on(tl, dk, tWo - .2, 1); SHOW(tl, l3, tWo + .3);
    rf.walk(tl, tWo + .4, 830, 2.4, { stride: 26 }); rf.pose(tl, tWo + .5, { a1: 6, e1: 10, a2: -6, e2: 10, head: 24, lean: 14 }, .8); rf.face(tl, tWo + .5, 'tired');
    rf.fade(tl, tWo + 1.6, .18, 1.6); SHOW(tl, l4, tWo + 1.8);
  };

  // ════════ 第十句 ════════
  // ── 一团泥土只会钻入泥土：一个人背着光走去追地上亮闪闪的小东西（钱、王冠），一伸手，那些东西都灰了（最不值得的东西）；
  //    他自己变成了一团泥；一堆尘土聚成一个人（人本来是尘土造的），光照着他；又散回尘土（仍要归于尘土）；
  //    离开神的人就像一团泥，往泥里钻，越钻越低（地下一层层的土）
  A.dust13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 300, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCh = OPT(AT, s, 'cheap', t0 + 2.4), tCl = OPT(AT, s, 'clay', tCh + 3), tMa = OPT(AT, s, 'made', tCl + 3), tDu = OPT(AT, s, 'dust', tMa + 3.4),
      tBa = OPT(AT, s, 'back', tDu + 1.4), tLu = OPT(AT, s, 'lump', tBa + 2), tDi = OPT(AT, s, 'dig', tLu + 2.8), tLo = OPT(AT, s, 'low', tDi + 1.5);
    const lt = glow(svg, 380, 58, 42, { a: .9, rays: 12 }), bmb = beamG(svg, 380, 82, GY, 150, .1);
    const lump2 = lumpG(svg, 720, GY, 1.1);
    const soil = mk('g', { opacity: 0 }, svg); [0, 1, 2].forEach(i => mk('rect', { x: 20, y: GY + i * 40, width: 960, height: 40, fill: `rgba(120,92,70,${.16 + i * .09})` }, soil));
    P(soil, `M20,${GY + 40} Q300,${GY + 34} 560,${GY + 42} T980,${GY + 38} M20,${GY + 80} Q260,${GY + 86} 520,${GY + 78} T980,${GY + 82}`, { c: 'rgba(160,130,100,.35)', w: 1.6 });
    ground(svg, 20, 980, GY, { a: .4 });
    const man = person(svg, { x: 380, y: GY, h: 150, op: 0 }); man.face(tl, 0, 'neutral', .01);
    const tr = mk('g', { opacity: 0 }, svg); [0, 1, 2].forEach(i => gsap.set(coinG(tr, 700 + i * 30, GY - 10 - (i % 2) * 8, 10), { opacity: 1 })); crown(tr, 812, GY - 4, .6, { op: 1 });
    const lump1 = lumpG(svg, 600, GY, 1.2);
    const P2 = person(svg, { x: 380, y: GY, h: 150, op: 0, c: '#d8b896' });
    const tgt = dustPts(380, GY, 150), dots = tgt.map((p, i) => { const d = mk('circle', { cx: 0, cy: 0, r: 3.2, fill: rgba(CLAY, .85), opacity: 0 }, svg); d._s = [250 + rnd(i, 1) * 260, GY - 2 - rnd(i, 2) * 5]; gsap.set(d, { attr: { cx: d._s[0], cy: d._s[1] } }); return d; });
    const l1 = L(svg, 760, 220, '最不值得的东西', SOFT, 22), l2 = L(svg, 600, 206, '一团泥土', CLAY, 24), l3 = L(svg, 226, 190, '尘土造的', CLAY, 24),
      l4 = L(svg, 660, 140, '你本是尘土', LIGHT, 26), l5 = L(svg, 660, 186, '仍要归于尘土', LIGHT, 26), l6 = L(svg, 720, 200, '离开神的人', BADL, 24), l7 = L(svg, 890, 372, '越钻越低', BADL, 24);
    const arr = arrowP(svg, 820, GY + 12, 820, GY + 96, { c: BADL, w: 2.6 });
    on(tl, lt, tE - .4, .7); on(tl, soil, tE - .4, .6); man.show(tl, tE - .3); man.breathe(tl, tE, tCl + 1); on(tl, tr, tE - .2, .5);
    // 离开了神，去追的
    man.walk(tl, t0 + .4, 600, 1.8); sparkle(tl, svg, 750, GY - 30, t0 + 1.1, { r: 30, c: '#f3d38c' });
    // 是受造物中最不值得的东西
    man.pose(tl, tCh + .1, 'reach', .5); man.face(tl, tCh + .2, 'grin'); tl.to(tr, { opacity: .3, duration: .8 }, tCh + 1.1); SHOW(tl, l1, tCh + 1.2); man.face(tl, tCh + 1.5, 'worry');
    // 我这一团泥土只会钻入泥土：他变成了一团泥
    fadeOut(tl, [tr, l1], tCl - .2, .5); man.fade(tl, tCl, 0, .7); on(tl, lump1, tCl + .1, .7); SHOW(tl, l2, tCl + .4);
    // 人本来是尘土造的：一堆尘土聚成一个人，光照着他
    fadeOut(tl, [lump1, l2], tMa - .3, .5); on(tl, bmb, tMa, .8);
    dots.forEach((d, i) => { tl.to(d, { opacity: 1, duration: .3 }, tMa - .1 + i * .01); tl.to(d, { attr: { cx: tgt[i][0], cy: tgt[i][1] }, duration: 1.1, ease: 'power2.inOut' }, tMa + .2 + rnd(i, 3) * .3); });
    P2.show(tl, tMa + 1.4, .6); tl.to(dots, { opacity: 0, duration: .5 }, tMa + 1.6); SHOW(tl, l3, tMa + 1.1); P2.breathe(tl, tMa + 1.4, tBa + 2);
    // 你本是尘土，仍要归于尘土：人又散回尘土
    SHOW(tl, l4, tDu + .1); SHOW(tl, l5, tBa + .5);
    tl.to(dots, { opacity: 1, duration: .3 }, tBa + .4); P2.fade(tl, tBa + .5, 0, .5);
    dots.forEach((d, i) => tl.to(d, { attr: { cx: d._s[0], cy: d._s[1] }, duration: .9, ease: 'power2.in' }, tBa + .7 + rnd(i, 4) * .3));
    tl.to(dots, { opacity: 0, duration: .5 }, tBa + 2); tl.to(bmb, { opacity: 0, duration: .6 }, tBa + 1.6);
    // 一个离开神的人，就像一团泥，只会往泥里钻，越钻越低
    fadeOut(tl, [l3, l4, l5], tLu - .2, .4); on(tl, lump2, tLu + .2, .6); SHOW(tl, l6, tLu + .3);
    tl.to(lump2, { y: 44, duration: 1.2, ease: 'sine.inOut' }, tDi + .1); tl.to(lump2, { y: 100, duration: 1.2, ease: 'sine.inOut' }, tLo);
    drawOn(tl, arr, tLo + .1, .6); SHOW(tl, l7, tLo + .2);
  };

  // ── 耶利米书 2:13：左边光下一道活水从石头里流出来，流成一汪水（活水的源泉）；一个人本来站在泉边，转身离开（离弃）；
  //    在右边地上拿镐凿池子；池子里刚积了水就裂开，水从裂缝漏光了（破裂不能存水的池子）
  A.cistern13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 300, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTw = OPT(AT, s, 'two', t0 + 1.7), tSp = OPT(AT, s, 'spring', tTw + 2.8), tDg = OPT(AT, s, 'dig', tSp + 3.3), tCr = OPT(AT, s, 'crack', tDg + 2);
    const soil = mk('g', { opacity: 0 }, svg); [0, 1].forEach(i => mk('rect', { x: 20, y: GY + i * 60, width: 960, height: 60, fill: `rgba(120,92,70,${.14 + i * .1})` }, soil));
    ground(svg, 20, 980, GY, { a: .4 });
    const lt = glow(svg, 150, 64, 44, { a: .92, rays: 12 });
    const rock = mk('g', { opacity: 0 }, svg);
    P(rock, `M96,${GY} Q100,${GY - 70} 150,${GY - 84} Q206,${GY - 80} 214,${GY} Z`, { c: STONE, w: 2.6, fill: 'rgba(150,156,158,.2)' });
    const pool = mk('ellipse', { cx: 240, cy: GY + 2, rx: 70, ry: 9, fill: rgba(WATER, .4), stroke: WATER, 'stroke-width': 2, opacity: 0 }, svg);
    const flows = [0, 1, 2].map(i => mk('path', { d: `M${176 + i * 6},${GY - 70 + i * 4} Q${206 + i * 4},${GY - 60} ${210 + i * 6},${GY - 30} T${236 + i * 8},${GY - 2}`, fill: 'none', stroke: i === 1 ? '#d8ecfb' : WATER, 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-dasharray': '10 9', opacity: 0 }, svg));
    const man = person(svg, { x: 360, y: GY, h: 150, op: 0, f: -1 }); man.face(tl, 0, 'content', .01);
    const pk = pickH(man.root); man.hold(pk, 1, 0, 0, 90, 1);
    const ci = cisternG(svg, 760, GY, 170, 80);
    const drips = [0, 1, 2].map(i => tearG(svg, 736 + i * 26, ci.b + 6, 6));
    const l0 = L(svg, 520, 120, '两件恶事', BADL, 26), l1 = L(svg, 200, 350, '活水的源泉', GOLD, 24), l2 = L(svg, 470, 350, '离弃', BADL, 24),
      l3 = L(svg, 900, 250, '凿出池子', SOFT, 22), l4 = L(svg, 900, 290, '破裂', BADL, 24), l5 = L(svg, 600, 410, '不能存水', BADL, 24);
    on(tl, [soil, rock], tE - .4, .6); on(tl, lt, tE - .4, .7); on(tl, pool, tE - .3, .6); on(tl, flows, tE - .3, .6);
    flows.forEach((f, i) => tl.fromTo(f, { strokeDashoffset: 0 }, { strokeDashoffset: -19 * 24, duration: tCr + 3 - tE, ease: 'none', immediateRender: false }, tE - .3));
    man.show(tl, tE - .2); man.breathe(tl, tE, tCr + 4);
    // 我的百姓做了两件恶事
    SHOW(tl, l0, tTw + 1.3);
    // 就是离弃我这活水的源泉
    man.walk(tl, tSp + .5, 610, 1.8); man.face(tl, tSp + .6, 'neutral'); SHOW(tl, l2, tSp + .7); SHOW(tl, l1, tSp + 1.8);
    // 为自己凿出池子：拿起镐，一下一下地凿
    on(tl, pk, tDg - .1, .3); on(tl, ci.g, tDg, .1); drawOn(tl, ci.wall, tDg + .2, 1.6);
    [0, 1, 2].forEach(i => { const t1 = tDg + .1 + i * .6; man.pose(tl, t1, { a1: 168, e1: 6, lean: -4 }, .25); man.pose(tl, t1 + .3, { a1: 70, e1: 8, lean: 16 }, .2); });
    man.pose(tl, tDg + 2, 'relax', .4); fadeOut(tl, pk, tDg + 2, .3); SHOW(tl, l3, tDg + .7);
    // 是破裂不能存水的池子：水刚积起来，池子就裂了，水都漏光
    ci.level(tl, tCr - .3, .75, .6); man.face(tl, tCr, 'smile');
    ci.cracks.forEach((c, i) => drawOn(tl, c, tCr + .5 + i * .12, .4)); SHOW(tl, l4, tCr + .55); man.face(tl, tCr + .7, 'wow');
    ci.level(tl, tCr + .9, 0, 1.4); drips.forEach((d, i) => fall(tl, d, tCr + 1 + i * .35, 30, .6));
    SHOW(tl, l5, tCr + 1.1); man.face(tl, tCr + 1.6, 'sad');
  };

  // ── 不能读使我伤心的书，我便伤心：一个孩子坐在桌边读书，读得掉眼泪；大人走过来把书拿走；孩子哭得更厉害（伤心什么？）——
  //    想的还是那本让他伤心的书（他爱的是那种伤心的感觉）。今天：一个人坐在沙发上看手机里的伤心剧，明明知道会难过，还是要看；
  //    手机被拿走，屏幕黑了，他更难过
  A.forbid13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSa = OPT(AT, s, 'sad', t0 + 1.9), tWh = OPT(AT, s, 'what', tSa + 1.2), tBo = OPT(AT, s, 'book', tWh + 1.1), tFe = OPT(AT, s, 'feel', tBo + 4.3),
      tTo = OPT(AT, s, 'today', tFe + 2.2), tKn = OPT(AT, s, 'know', tTo + 2.2), tSt = OPT(AT, s, 'still', tKn + 1.5), tSp = OPT(AT, s, 'stop', tSt + 1.3), tWo = OPT(AT, s, 'worse', tSp + 1);
    ground(svg, 60, 940, GY, { a: .32 });
    // 从前：孩子、桌子、书
    const kid = person(svg, { x: 330, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, READ); kid.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, kid, 330, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 360, 500, top, GY); hide(dk);
    const kb = bookH(kid.root, .5); gsap.set(kb, { opacity: 1 }); kid.hold(kb, 1, 4, -4);
    const ad = person(svg, { x: 940, y: GY, h: 200, op: 0, f: -1, dress: true, hair: true }); ad.face(tl, 0, 'frown', .01);
    const ab = bookH(ad.root, .55); ad.hold(ab, 1, 4, -6);
    const q = at_(QM(svg, 330, 170, 48), 330, 154);
    const th = bubble(svg, 200, 120, 150, 92, 300, 200, { kind: 'think', c: SOFT }), tb = openBookG(th.inner, 200, 124, .6), tt = tearG(th.inner, 236, 96, 8);
    gsap.set([tb, tt], { opacity: 1 }); const th2 = heartG(th.inner, 200, 124, 22, { fill: 'rgba(160,180,210,.3)', c: COOL }), tt2 = tearG(th.inner, 224, 110, 7);
    const lF = L(svg, 200, 200, '伤心的感觉', COOL, 22);
    // 今天：沙发上的人、手机
    const sofa = sofaG(svg, 360, 560, GY - 46, GY);
    const vw = person(svg, { x: 470, y: GY, h: 180, op: 0 }); vw.pose(tl, 0, 'sit', .01, { a1: 54, e1: 96, a2: 46, e2: 100, head: 14 }); vw.face(tl, 0, 'neutral', .01);
    const ph = phoneH(vw.root); vw.hold(ph, 1, 6, -4);
    const lW = L(svg, 700, 200, '更难过', BADL, 26), lS = L(svg, 700, 150, '不让看', SOFT, 24);
    // 从前：边读边掉眼泪
    on(tl, [ch, dk], tE - .4, .5); kid.show(tl, tE - .3); kid.breathe(tl, tE, tTo + 1); kid.face(tl, tE + 3.5, 'sad'); kid.tears(tl, tE + 5.8, 1.6);
    // 大人不让他看这些故事：大人走过来，把书拿走
    ad.show(tl, t0 - .2); ad.breathe(tl, t0, tTo + 1); ad.walk(tl, t0, 620, 1.2);
    ad.pose(tl, t0 + 1.2, 'reach', .35); tl.to(kb, { opacity: 0, duration: .2 }, t0 + 1.5); tl.to(ab, { opacity: 1, duration: .2 }, t0 + 1.5); ad.pose(tl, t0 + 1.7, { a1: 150, e1: 20 }, .4);
    ad.walk(tl, tSa + .4, 860, 1.6); ad.fade(tl, tSa + 1.4, 0, .6);
    // 他就伤心：哭得更厉害；伤心什么？
    kid.face(tl, tSa, 'cry'); kid.tears(tl, tSa + .1, 2.6); kid.pose(tl, tSa + .1, { a1: 80, e1: 6, a2: 70, e2: 10, head: 0 }, .4);
    popIn(tl, q, tWh, .4); fadeOut(tl, q, tBo - .1, .3);
    // 伤心不能读那些让他伤心的书：心里想的还是那本书
    POP(tl, th, tBo + .2); kid.pose(tl, tBo + .2, { a1: 20, e1: 40, a2: 16, e2: 44, head: 20 }, .5);
    // 就是那种伤心的感觉
    tl.to([tb, tt], { opacity: 0, duration: .4 }, tFe + .6); tl.to([th2, tt2], { opacity: 1, duration: .5 }, tFe + .8); SHOW(tl, lF, tFe + .9);
    // 今天我们也有这样的时候：沙发上看手机
    fadeOut(tl, [ch, dk, lF], tTo - .3, .5); UNPOP(tl, th, tTo - .3); kid.fade(tl, tTo - .3, 0, .5);
    on(tl, sofa, tTo, .6); vw.show(tl, tTo + .1); vw.breathe(tl, tTo, tWo + 4); on(tl, ph, tTo + .3, .4);
    // 明明知道看完会难过，还是要看
    vw.face(tl, tKn + .3, 'sad'); tl.to(ph._lit, { attr: { fill: 'rgba(159,198,255,.55)' }, duration: .5 }, tKn);
    vw.pose(tl, tSt + .1, { head: 22, lean: 6 }, .5); vw.tears(tl, tSt + .3, 1.2);
    // 不让看：手机被拿走
    tl.to(ph, { opacity: 0, x: 40, duration: .5 }, tSp + .1); SHOW(tl, lS, tSp + .1); vw.pose(tl, tSp + .3, { a1: 40, e1: 50, a2: 30, e2: 54, head: 6, lean: 0 }, .4); vw.face(tl, tSp + .3, 'wow');
    // 就更难过
    vw.face(tl, tWo + .1, 'cry'); vw.pose(tl, tWo + .2, 'face', .5); vw.tears(tl, tWo + .3, 2); SHOW(tl, lW, tWo + .2);
  };

  // ════════ 第十一句 ════════
  // ── 故事排在读书写字前面：两级台子，高的那级放“故事”（书卷），矮的那级放“读书写字”（石板）；他在旁边点头。
  //    今天也一样：台子上换成“故事 / 真实”“情绪 / 真理”，最后是一部手机高高在上，身边的人在下面
  A.rank13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHi = OPT(AT, s, 'higher', t0 + 3.1), tVa = OPT(AT, s, 'value', tHi + 2.7), tTo = OPT(AT, s, 'today', tVa + 1.1), tTr = OPT(AT, s, 'truth', tTo + 2.1),
      tFe = OPT(AT, s, 'feel', tTr + 2.7), tSc = OPT(AT, s, 'screen', tFe + 2.5);
    ground(svg, 60, 940, GY, { a: .32 });
    const pd1 = podiumG(svg, 300, 450, 236, GY), pd2 = podiumG(svg, 450, 600, 306, GY);
    const sc = scrollG(svg, 210, GY - 30, 80, 52), sl = slateG(svg, 690, GY - 50, 120, 76); gsap.set(sl.later, { opacity: 0 });
    const yo = person(svg, { x: 830, y: GY, h: 180, op: 0, f: -1, hair: true }); yo.face(tl, 0, 'neutral', .01);
    const lS = L(svg, 210, 296, '编出来的故事', GOLD, 22), lK = L(svg, 690, 270, '读书写字', SOFT, 22), lH = L(svg, 375, 140, '更高级', GOLD, 24);
    const W = [['故事', 375, 220, GOLD], ['真实', 525, 290, SOFT], ['情绪', 375, 220, GOLD], ['真理', 525, 290, SOFT]].map(([t, x, y, c]) => L(svg, x, y, t, c, 34));
    const ph = screenG(svg, 375, 196, 36, 58, { lit: '#9fc6ff' }); gsap.set(ph._lit, { attr: { fill: 'rgba(159,198,255,.55)' } });
    const fam = [0, 1].map(i => { const p = person(svg, { x: 500 + i * 46, y: 306, h: 70 - i * 18, op: 0, f: -1, kind: i ? 'child' : 'adult', hair: true }); p.face(tl, 0, 'sad', .01); return p; });
    const lP = L(svg, 375, 136, '屏幕里的人', GOLD, 22), lQ = L(svg, 560, 196, '身边的人', SOFT, 22);
    on(tl, [pd1, pd2], tE - .4, .6); yo.show(tl, tE - .3); yo.breathe(tl, tE, tSc + 5);
    // 这些编出来的故事，比读书写字的知识更高级、更有价值
    on(tl, sc, t0 + .2, .5); SHOW(tl, lS, t0 + 1.8); on(tl, sl.g, tHi + .1, .5); SHOW(tl, lK, tHi + .3);
    tl.to(sc, { x: 165, y: -176, duration: .8, ease: 'power2.inOut' }, tHi + 1.7); fadeOut(tl, lS, tHi + 1.5, .3);
    tl.to(sl.g, { x: -165, y: -48, duration: .8, ease: 'power2.inOut' }, tHi + 1.9); fadeOut(tl, lK, tHi + 1.7, .3); SHOW(tl, lH, tHi + 2.3);
    yo.pose(tl, tHi + 1.9, 'point', .4); yo.face(tl, tHi + 2, 'smile');
    sparkle(tl, svg, 375, 190, tVa + .1, { r: 34, c: '#f3d38c' }); yo.nod(tl, tVa + .2, 2, 8, .25);
    // 今天我们也常常这样：故事比真实要紧
    fadeOut(tl, [sc, sl.g, lH], tTo + .6, .5); yo.pose(tl, tTo + .6, 'relax', .4);
    SHOW(tl, W[0], tTr + .55); SHOW(tl, W[1], tTr + 1.35);
    // 情绪比真理要紧
    fadeOut(tl, [W[0], W[1]], tFe - .4, .3); SHOW(tl, W[2], tFe); SHOW(tl, W[3], tFe + 1);
    // 屏幕里的人比身边的人要紧
    fadeOut(tl, [W[2], W[3]], tSc - .4, .3); popIn(tl, at_(ph, 375, 196), tSc, .5); SHOW(tl, lP, tSc + .5);
    fam.forEach((p, i) => { p.show(tl, tSc + 1.1 + i * .1); p.breathe(tl, tSc + 1, tSc + 6); }); SHOW(tl, lQ, tSc + 1.45);
    yo.face(tl, tSc + .4, 'look'); yo.pose(tl, tSc + .5, { a1: 40, e1: 100, head: -10 }, .5);
  };

  // ════════ 收尾 ════════
  // ── 留一个问题：一个人坐在桌边，窗外有月亮；他托着下巴想；一滴虚线的眼泪旁边一个问号（上一次流泪是为了什么）；
  //    他起身走到一边，跪下；上面一团柔和的光；一滴眼泪落下来（为自己的罪流泪）
  A.ask13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMi = OPT(AT, s, 'mine', t0 + 1.4), tLa = OPT(AT, s, 'last', tMi + 1.9), tSi = OPT(AT, s, 'sin', tLa + 2.6);
    ground(svg, 60, 940, GY, { a: .32 });
    const win = winMoon(svg, 760, 170, 150, 130);
    const man = person(svg, { x: 420, y: GY, h: 180, op: 0 }); man.pose(tl, 0, 'sit', .01, SIT); man.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, man, 420, GY, 1); hide(ch); const top = GY - man.SH - 26, dk = desk(svg, 450, 600, top, GY); hide(dk);
    const bk = bookG(svg, 560, top - 12, 46, 18);
    const [hx, hy] = man.headAt(), tq = tearG(svg, hx + 58, hy - 40, 14, { fill: false, c: COOL }), qm = at_(QM(svg, hx + 96, hy - 26, 40), hx + 96, hy - 40);
    const lt = glow(svg, 290, 60, 40, { a: .75, rays: 10 }), bm = beamG(svg, 290, 86, GY, 160, .1);
    on(tl, [win, ch, dk, bk], tE - .4, .6); man.show(tl, tE - .3); man.breathe(tl, tE, tSi + 6);
    // 是我自己在想的：托着下巴想
    man.pose(tl, tMi, { a1: 28, e1: 142, a2: 30, e2: 70, head: 6 }, .6); man.face(tl, tMi + .2, 'look');
    // 你上一次流泪，是为了什么？
    popIn(tl, tq, tLa + .9, .5); popIn(tl, qm, tLa + 1.3, .4);
    // 我有没有为自己的罪流过眼泪？——起身，走到一边跪下；光照着他；一滴眼泪落下来
    fadeOut(tl, [tq, qm], tSi, .4); man.pose(tl, tSi + .1, 'stand', .5); man.walk(tl, tSi + .5, 290, .9); man.pose(tl, tSi + 1.4, 'kneelPray', .6); man.face(tl, tSi + 1.4, 'sad');
    on(tl, lt, tSi + .5, 1); on(tl, bm, tSi + .8, 1);
    man.tears(tl, tSi + 1.8, 1.4);
  };

  // ── 下一讲：四格——第十三章二十句，前十一句读过了，第十二到二十句亮起来；奥古斯丁心里有光，“不是如此！”；
  //    一位教文学的老师被问住了（几个问号）；石板上“1 + 1 = 2，2 + 2 = 4”，旁边烧起特洛伊城的大火
  A.next13b = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tRa = OPT(AT, s, 'range', t0 + 3.1), tTr = OPT(AT, s, 'truth', tRa + 2.7), tNo = OPT(AT, s, 'no', tTr + 4.5), tTe = OPT(AT, s, 'teachers', tNo + 2.4),
      tSu = OPT(AT, s, 'sums', tTe + 7), tFi = OPT(AT, s, 'fire', tSu + 2.4);
    const X0 = [133, 378, 622, 867], GY = 372;
    const ps = X0.map(x => panelG(svg, x, 212, 226, 330));
    // 第一格：二十个小格子（二十句）
    const cells = []; for (let i = 0; i < 20; i++) { const r = Math.floor(i / 5), c = i % 5, x = X0[0] - 92 + c * 38, y = 120 + r * 34;
      cells.push(mk('rect', { x, y, width: 30, height: 26, rx: 4, fill: i < 11 ? rgba(GOLD, .2) : 'rgba(0,0,0,0)', stroke: i < 11 ? SOFT : 'rgba(181,170,150,.5)', 'stroke-width': 1.8, 'stroke-dasharray': i < 11 ? 'none' : '4 4', opacity: 0 }, svg)); }
    const lA = L(svg, X0[0], 92, '第十三章', SOFT, 22), lB = L(svg, X0[0], 300, '第十二句～第二十句', GOLD, 19);
    // 第二格：心里有光，“不是如此！”
    const au = person(svg, { x: X0[1], y: GY, h: 150, op: 0, hair: true }); au.face(tl, 0, 'neutral', .01);
    const lt = glow(svg, X0[1], 92, 34, { a: .9, rays: 10 }), bm = beamG(svg, X0[1], 112, GY, 120, .12), [cx, cy] = au.chestAt(), hg = glow(svg, cx, cy, 26, { a: .9 });
    const sh = bubble(svg, X0[1], 150, 176, 66, X0[1] + 20, 214, { kind: 'shout', t: '不是如此！', s: 28, c: GOLD, tc: '#f3d38c' });
    // 第三格：教文学的老师被问住
    const te = person(svg, { x: X0[2] + 20, y: GY, h: 160, op: 0, f: -1, beard: true }); te.face(tl, 0, 'neutral', .01);
    const tb = bookH(te.root, .5); gsap.set(tb, { opacity: 1 }); te.hold(tb, 1, 6, -6);
    const qs = [0, 1, 2].map(i => at_(QM(svg, X0[2] - 70 + i * 44, 140 - (i % 2) * 22, 40), X0[2] - 70 + i * 44, 126 - (i % 2) * 22));
    // 第四格：石板上的算术，特洛伊城的大火
    const cb = chalkG(svg, X0[3], 150, ['1 + 1 = 2', '2 + 2 = 4'], { w: 190, h: 120, s: 28, hideText: true });
    const fi = fireG(svg, X0[3], GY, 6, 170, 92), lF = L(svg, X0[3], 262, '特洛伊城', BADL, 22);
    // 第一格
    on(tl, ps[0], tE - .4, .5); on(tl, cells.slice(0, 11), tE - .3, .5); on(tl, cells.slice(11), tE - .2, .5); SHOW(tl, lA, t0 + 1);
    cells.slice(11).forEach((c, i) => tl.to(c, { attr: { fill: rgba(GOLD, .5), stroke: GOLD, 'stroke-dasharray': 'none' }, duration: .25 }, tRa + .4 + i * .14)); SHOW(tl, lB, tRa + .4);
    // 第二格
    on(tl, ps[1], tTr - .4, .5); au.show(tl, tTr - .3); au.breathe(tl, tTr, tFi + 12); on(tl, lt, tTr, .6); on(tl, bm, tTr + 1, .8); on(tl, hg, tTr + 2.8, .6);
    au.pose(tl, tTr + 1.2, { head: -16 }, .5); au.face(tl, tTr + 1.2, 'look');
    POP(tl, sh, tNo, .45); au.face(tl, tNo, 'wow'); tl.to(sh, { scale: 1.08, svgOrigin: `${X0[1] + 20} 214`, duration: .2, yoyo: true, repeat: 1 }, tNo + 1.1);
    // 第三格
    on(tl, ps[2], tTe - .4, .5); te.show(tl, tTe - .3); te.breathe(tl, tTe, tFi + 12); te.talk(tl, tTe + .4, 1.4, 'talk', 'neutral');
    qs.forEach((g, i) => popIn(tl, g, tTe + 2.7 + i * .3, .4)); te.face(tl, tTe + 3, 'worry'); te.pose(tl, tTe + 3, 'shrug', .5);
    // 第四格
    on(tl, ps[3], tSu - 2.4, .5); on(tl, cb, tSu - 2.2, .5); SHOW(tl, cb.ts[0], tSu); SHOW(tl, cb.ts[1], tSu + 1);
    on(tl, fi.g, tFi + .4, .8); flicker(tl, fi, tFi + .4, tFi + 12); SHOW(tl, lF, tFi + .6);
  };
  window.FIG20H = { tearG, fall, shipG, wallsG, horseG, swordG, chalkG, abacusG, longScrollG, bez, along, herbG, tvG, dogG, windP, leafG, brickG, mirrorG, calfG, ringG, headSideG, breadG, crackP, L, enter, jarG, cisternG, cigH, bookH, scrollH, phoneH, pickH, rnd, COOL, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND, WATER, CLAY, SEA, DARK, SIT, READ, WRITE20 };
})();
