// 第十五讲（卷一第十章 · 对于罪恶，你仅仅是管理者）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13.js（window.FIG13H）、fig16.js（window.FIG16H）的画法；挂到 window.ANIMS 上，场景表 self17_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊：只画成光（glow）。“神的手掌心”“神的管理”都画成一圈光；云柱火柱也只是一道光。
// 圣经和历史里的人（约瑟和他的哥哥们、摩西、阿利比乌斯、莫尼卡、奥古斯丁）和比方里的人照常画成人。例子都是真实的事（圣经、历史、日常生活），不用神话。
// 字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面，不空等。
// 这一讲新画的小东西（钱袋、钟、金字塔、竞技场、戏台、面具、书卷、麦子、监牢的栏杆、粮袋、花瓶、天平、日历、洗礼的水盆……）导出成 window.FIG17H。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, pen, ground, glow, bubble, POP, UNPOP, sparkle, hearts, rgba, WARM, base, OPT, haha, desk, chair } = window.FIG;
  const { hide, fadeOut, lab, X, OK, QM, table, mover, crown, sprout, candle, heartG } = window.FIG13H;
  const { rodG, screenG, sofaG, schoolG, ballG, crowdG, winMoon, bedG, quiltG, diceG, strike, whack, steam, tEnter, P, g0, on, drawOn, heartGold, heartStone } = window.FIG16H;
  const A = window.ANIMS;
  const COOL = '#c9d6ea', BADL = '#f0b4a0', LIGHT = '#f2e3c2', SOFT = '#b5aa96', GREEN = '#9fd39a', WOOD = '#bfae92', STONE = '#9aa3a6', SAND = '#d9c9a8';
  const DARK = 'rgba(20,18,24,.92)', INKL = '#6f6a78';
  const ROD_REST = { a1: 24, e1: 112 };   // 教鞭竖着拿在手里
  // 拿在手里、要跟着小臂转的东西：person.hold 只会转带 .st/.draw 的元素
  const held = g => { g.st = { x: 0, y: 0, rot: 0 }; g.draw = () => g.setAttribute('transform', `translate(${g.st.x.toFixed(1)},${g.st.y.toFixed(1)}) rotate(${(g.st.rot || 0).toFixed(1)})`); return g; };
  const popIn = (tl, g, t, d = .5) => { gsap.set(g, { opacity: 0 }); tl.fromTo(g, { opacity: 0, scale: .4, svgOrigin: g._o }, { opacity: 1, scale: 1, svgOrigin: g._o, duration: d, ease: 'back.out(2)', immediateRender: false }, t); };
  const sw = (tl, from, to, t, d = .5) => { if (from) fadeOut(tl, from, t, d); if (to) on(tl, to, t + d * .6, d); };   // 一组淡出、另一组淡入（交叉淡化）

  // ── 小东西 ──
  // 钱袋（中心 (x, y)）
  const purseG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 14 * s},${y - 12 * s} Q${x - 24 * s},${y + 16 * s} ${x},${y + 18 * s} Q${x + 24 * s},${y + 16 * s} ${x + 14 * s},${y - 12 * s} Q${x},${y - 18 * s} ${x - 14 * s},${y - 12 * s} Z`, fill: rgba(GOLD, .28), stroke: '#e8c27a', 'stroke-width': 2.2 }, g);
    P(g, `M${x - 12 * s},${y - 14 * s} L${x - 4 * s},${y - 22 * s} M${x + 12 * s},${y - 14 * s} L${x + 4 * s},${y - 22 * s}`, { c: '#e8c27a', w: 2 });
    text(g, x, y + 8 * s, '¤', { s: 16 * s, c: '#fff1c8', font: 'Cormorant Garamond', ls: 0 }); g._o = `${x} ${y}`; return g; };
  // 一枚钱币
  const coinG = (par, x, y, r = 8) => { const g = mk('g', { opacity: 0 }, par); mk('circle', { cx: x, cy: y, r, fill: rgba(GOLD, .4), stroke: '#f3d38c', 'stroke-width': 1.8 }, g); g._o = `${x} ${y}`; return g; };
  // 钟：返回 { g, hand }（hand 绕钟心转）
  const clockG = (par, x, y, r = 32) => { const g = mk('g', { opacity: 0 }, par);
    mk('circle', { cx: x, cy: y, r, fill: 'rgba(242,227,194,.08)', stroke: LIGHT, 'stroke-width': 2.4 }, g);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; P(g, `M${x + r * .78 * Math.cos(a)},${y + r * .78 * Math.sin(a)} L${x + r * .9 * Math.cos(a)},${y + r * .9 * Math.sin(a)}`, { c: SOFT, w: 1.6 }); }
    P(g, `M${x},${y} L${x},${y - r * .5}`, { c: LIGHT, w: 2.6 });
    const hand = P(g, `M${x},${y} L${x + r * .7},${y}`, { c: BADL, w: 2.2 }); g._o = `${x} ${y}`; return { g, hand, o: `${x} ${y}` }; };
  // 金字塔（底边中心 x、地面 gy）
  const pyramidG = (par, x, gy, w = 220, h = 150) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - w / 2},${gy} L${x},${gy - h} L${x + w / 2},${gy} M${x},${gy - h} L${x + w * .14},${gy}`, { c: SAND, w: 2.6, fill: 'rgba(217,201,168,.08)' });
    for (let i = 1; i < 5; i++) { const y = gy - h * i / 5, hw = w / 2 * (1 - i / 5); P(g, `M${x - hw},${y} L${x + hw},${y}`, { c: 'rgba(217,201,168,.45)', w: 1.2 }); }
    return g; };
  // 竞技场：两层拱门（x0–x1，地面 gy）
  const arenaG = (par, x0, x1, gy, h = 200) => { const g = mk('g', { opacity: 0 }, par), n = Math.round((x1 - x0) / 56), w = (x1 - x0) / n;
    P(g, `M${x0},${gy} L${x0},${gy - h} L${x1},${gy - h} L${x1},${gy} M${x0},${gy - h / 2} L${x1},${gy - h / 2} M${x0 - 6},${gy - h} L${x1 + 6},${gy - h}`, { c: SAND, w: 2.6 });
    for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const ax = x0 + w * (i + .5), yb = gy - k * h / 2, ah = h / 2 - 16;
      mk('path', { d: `M${ax - w * .32},${yb} L${ax - w * .32},${yb - ah * .55} A${w * .32},${w * .32} 0 0 1 ${ax + w * .32},${yb - ah * .55} L${ax + w * .32},${yb}`, fill: 'rgba(10,10,14,.55)', stroke: 'rgba(217,201,168,.7)', 'stroke-width': 1.8 }, g); }
    return g; };
  // 戏台：台面、两边的幕布（cx 中心、gy 地面）
  const stageG = (par, cx, gy, w = 260, h = 200) => { const g = mk('g', { opacity: 0 }, par), x0 = cx - w / 2, x1 = cx + w / 2, top = gy - h;
    P(g, `M${x0 - 10},${gy - 40} L${x1 + 10},${gy - 40} M${x0},${gy - 40} L${x0},${gy} M${x1},${gy - 40} L${x1},${gy} M${x0 - 10},${top} L${x1 + 10},${top}`, { c: SAND, w: 3 });
    mk('path', { d: `M${x0},${top} Q${x0 + 40},${top + 70} ${x0 + 16},${gy - 40} L${x0},${gy - 40} Z`, fill: 'rgba(200,90,80,.3)', stroke: '#d98a7a', 'stroke-width': 2 }, g);
    mk('path', { d: `M${x1},${top} Q${x1 - 40},${top + 70} ${x1 - 16},${gy - 40} L${x1},${gy - 40} Z`, fill: 'rgba(200,90,80,.3)', stroke: '#d98a7a', 'stroke-width': 2 }, g);
    mk('path', { d: `M${x0},${top} Q${cx},${top + 34} ${x1},${top}`, fill: 'rgba(200,90,80,.2)', stroke: '#d98a7a', 'stroke-width': 2 }, g);
    return g; };
  // 一对面具（喜、悲）
  const masksG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    [[-16, 1], [16, -1]].forEach(([dx, k]) => { const cx = x + dx * s;
      mk('ellipse', { cx, cy: y, rx: 15 * s, ry: 19 * s, fill: 'rgba(242,227,194,.16)', stroke: LIGHT, 'stroke-width': 2 }, g);
      P(g, `M${cx - 8 * s},${y - 5 * s} l5,0 M${cx + 3 * s},${y - 5 * s} l5,0 M${cx - 7 * s},${y + 7 * s} Q${cx},${y + (7 + 6 * k) * s} ${cx + 7 * s},${y + 7 * s}`, { c: LIGHT, w: 1.8 }); });
    g._o = `${x} ${y}`; return g; };
  // 书卷（中心 (x, y)，横着展开）
  const scrollG = (par, x, y, w = 70, h = 46) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, fill: 'rgba(242,227,194,.16)', stroke: LIGHT, 'stroke-width': 2 }, g);
    [-1, 1].forEach(k => mk('rect', { x: x + k * w / 2 - 5, y: y - h / 2 - 5, width: 10, height: h + 10, rx: 5, fill: 'rgba(191,174,146,.4)', stroke: WOOD, 'stroke-width': 2 }, g));
    for (let i = 0; i < 3; i++) P(g, `M${x - w / 2 + 10},${y - h / 2 + 12 + i * 11} L${x + w / 2 - 10 - (i % 2) * 12},${y - h / 2 + 12 + i * 11}`, { c: 'rgba(242,227,194,.6)', w: 1.6 });
    g._o = `${x} ${y}`; return g; };
  // 一本合着的书（中心 (x, y)）
  const bookG = (par, x, y, w = 40, h = 52, c = '#d9c9a8') => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 3, fill: rgba(c, .22), stroke: c, 'stroke-width': 2.2 }, g);
    P(g, `M${x - w / 2 + 6},${y - h / 2} L${x - w / 2 + 6},${y + h / 2}`, { c, w: 1.6 }); g._o = `${x} ${y}`; return g; };
  // 打开的书（中心 (x, y)）
  const openBookG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x},${y - 16 * s} Q${x - 20 * s},${y - 24 * s} ${x - 40 * s},${y - 18 * s} L${x - 40 * s},${y + 18 * s} Q${x - 20 * s},${y + 12 * s} ${x},${y + 20 * s} Q${x + 20 * s},${y + 12 * s} ${x + 40 * s},${y + 18 * s} L${x + 40 * s},${y - 18 * s} Q${x + 20 * s},${y - 24 * s} ${x},${y - 16 * s} Z M${x},${y - 16 * s} L${x},${y + 20 * s}`,
      fill: 'rgba(246,239,224,.14)', stroke: '#f6e7c4', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g); g._o = `${x} ${y}`; return g; };
  // 麦子：好的（金色、挺直）/ 枯的（褐色、垂下来）
  const wheatG = (par, x, gy, h = 70, dry = false) => { const g = mk('g', { opacity: 0 }, par), c = dry ? '#a08868' : '#e8c27a';
    const tip = dry ? [x + 26, gy - h * .72] : [x + 4, gy - h];
    P(g, dry ? `M${x},${gy} Q${x + 4},${gy - h * .8} ${tip[0]},${tip[1]}` : `M${x},${gy} L${tip[0]},${tip[1]}`, { c, w: 2.4 });
    for (let i = 0; i < 4; i++) { const f = .55 + i * .12, px = x + (tip[0] - x) * f, py = gy + (tip[1] - gy) * f;
      mk('ellipse', { cx: px, cy: py, rx: 3.4, ry: 7, fill: rgba(c, .4), stroke: c, 'stroke-width': 1.4, transform: `rotate(${dry ? 60 : -18} ${px} ${py})` }, g); }
    return g; };
  // 监牢的栏杆（中心 x，地面 gy）
  const barsG = (par, x, gy, w = 150, h = 240) => { const g = mk('g', { opacity: 0 }, par);
    let d = `M${x - w / 2},${gy - h} L${x + w / 2},${gy - h} M${x - w / 2},${gy - h * .52} L${x + w / 2},${gy - h * .52}`;
    for (let i = 0; i <= 5; i++) { const bx = x - w / 2 + w * i / 5; d += ` M${bx},${gy} L${bx},${gy - h}`; }
    P(g, d, { c: STONE, w: 3.4 }); return g; };
  // 粮袋（底边中心 x、地面 gy）
  const sackG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 18 * s},${gy} Q${x - 26 * s},${gy - 30 * s} ${x - 12 * s},${gy - 44 * s} L${x - 6 * s},${gy - 52 * s} L${x + 6 * s},${gy - 52 * s} L${x + 12 * s},${gy - 44 * s} Q${x + 26 * s},${gy - 30 * s} ${x + 18 * s},${gy} Z`, fill: 'rgba(217,201,168,.22)', stroke: SAND, 'stroke-width': 2.2 }, g);
    P(g, `M${x - 10 * s},${gy - 44 * s} L${x + 10 * s},${gy - 44 * s}`, { c: SAND, w: 1.8 }); g._o = `${x} ${gy}`; return g; };
  // 花瓶（中心在原点，用 mover 移动）/ 摔碎的两半（地上 (x, gy)）
  const VASE = 'M-7,-19 L7,-19 L5,-13 Q15,-6 13,4 Q11,14 6,19 L-6,19 Q-11,14 -13,4 Q-15,-6 -5,-13 Z';
  const vaseG = par => { const g = mk('g', { opacity: 0 }, par); mk('path', { d: VASE, fill: rgba(GOLD, .32), stroke: '#f3d38c', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g); P(g, 'M-12,0 Q0,5 12,0', { c: '#f3d38c', w: 1.4 }); return g; };
  const shardsG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par), S = { fill: rgba(GOLD, .22), stroke: '#c8a86a', 'stroke-width': 2, 'stroke-linejoin': 'round' };
    const a = mk('path', { d: `M${x - 30},${gy} L${x - 26},${gy - 14} L${x - 16},${gy - 20} L${x - 12},${gy - 8} L${x - 6},${gy} Z`, ...S }, g);
    const b = mk('path', { d: `M${x + 2},${gy} L${x + 8},${gy - 12} L${x + 20},${gy - 16} L${x + 26},${gy - 4} L${x + 30},${gy} Z`, ...S }, g);
    const c = mk('path', { d: `M${x - 8},${gy} L${x - 4},${gy - 7} L${x + 2},${gy - 5} L${x},${gy} Z`, ...S }, g); return { g, a, b, c }; };
  // 一团黑影（罪）：中心在原点
  const blobG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par), m = mover(g, x, y, 0, s);
    const p = mk('path', { d: 'M-34,-6 Q-30,-34 0,-30 Q30,-36 36,-4 Q42,26 8,30 Q-28,34 -34,-6 Z', fill: DARK, stroke: INKL, 'stroke-width': 2.2 }, g); return { g, m, p }; };
  // 一圈光（神的管理）：椭圆，画出来
  const ringP = (par, cx, cy, rx, ry, o = {}) => { const e = pen(par, `M${cx + rx},${cy} A${rx},${ry} 0 1 1 ${cx + rx - .1},${cy - 1}`, { c: o.c || GOLD, w: o.w || 3 }); hide(e); return e; };
  // 眼睛
  const eyeG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 30 * s},${y} Q${x},${y - 24 * s} ${x + 30 * s},${y} Q${x},${y + 24 * s} ${x - 30 * s},${y} Z`, fill: 'rgba(201,214,234,.1)', stroke: COOL, 'stroke-width': 2.2 }, g);
    mk('circle', { cx: x, cy: y, r: 9 * s, fill: rgba(GOLD, .45), stroke: '#f3d38c', 'stroke-width': 1.6 }, g); g._o = `${x} ${y}`; return g; };
  // 天平：返回 { g, beam }（beam 绕支点转）
  const scaleG = (par, x, y, w = 130) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x},${y} L${x},${y + 110} M${x - 34},${y + 110} L${x + 34},${y + 110}`, { c: SAND, w: 3 });
    const beam = mk('g', {}, g); P(beam, `M${x - w / 2},${y} L${x + w / 2},${y}`, { c: SAND, w: 3 });
    [-1, 1].forEach(k => { const px = x + k * w / 2; P(beam, `M${px},${y} L${px - 18},${y + 40} M${px},${y} L${px + 18},${y + 40} M${px - 24},${y + 40} Q${px},${y + 54} ${px + 24},${y + 40} Z`, { c: SAND, w: 2, fill: 'rgba(217,201,168,.12)' }); });
    mk('circle', { cx: x, cy: y, r: 4, fill: SAND }, g); return { g, beam, o: `${x} ${y}` }; };
  // 日历：一叠纸，上面一张翻过去（返回 { g, pages }）
  const calendarG = (par, x, y, n = 4) => { const g = mk('g', { opacity: 0 }, par), pages = [];
    mk('rect', { x: x - 34, y: y - 30, width: 68, height: 70, rx: 4, fill: 'rgba(242,227,194,.12)', stroke: LIGHT, 'stroke-width': 2 }, g);
    P(g, `M${x - 20},${y - 36} L${x - 20},${y - 24} M${x + 20},${y - 36} L${x + 20},${y - 24}`, { c: LIGHT, w: 2.4 });
    for (let i = 0; i < n; i++) { const pg = mk('g', {}, g); mk('rect', { x: x - 30, y: y - 18, width: 60, height: 54, rx: 2, fill: 'rgba(30,28,34,.95)', stroke: SOFT, 'stroke-width': 1.4 }, pg);
      P(pg, `M${x - 18},${y - 2} L${x + 18},${y - 2} M${x - 18},${y + 10} L${x + 10},${y + 10} M${x - 18},${y + 22} L${x + 14},${y + 22}`, { c: 'rgba(181,170,150,.6)', w: 1.4 }); pages.unshift(pg); }
    return { g, pages, o: `${x} ${y - 18}` }; };
  // 洗礼的水盆（底边中心 x、地面 gy）
  // 石头洗礼池：台阶底座 + 粗柱 + 深圆的池子，池口一圈水面（不要画成细脚高脚杯）
  const basinG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par), ST = '#cdbfa4', SF = 'rgba(118,108,96,.55)';
    mk('path', { d: `M${x - 28},${gy} L${x - 22},${gy - 8} L${x + 22},${gy - 8} L${x + 28},${gy} Z`, fill: SF, stroke: ST, 'stroke-width': 2 }, g);
    mk('path', { d: `M${x - 11},${gy - 8} L${x - 8},${gy - 42} L${x + 8},${gy - 42} L${x + 11},${gy - 8} Z`, fill: SF, stroke: ST, 'stroke-width': 2 }, g);
    mk('path', { d: `M${x - 40},${gy - 72} C${x - 40},${gy - 50} ${x - 22},${gy - 42} ${x},${gy - 42} C${x + 22},${gy - 42} ${x + 40},${gy - 50} ${x + 40},${gy - 72} Z`, fill: SF, stroke: ST, 'stroke-width': 2.2 }, g);
    mk('ellipse', { cx: x, cy: gy - 72, rx: 40, ry: 7, fill: 'rgba(160,205,235,.45)', stroke: '#b9dcf2', 'stroke-width': 2 }, g);
    P(g, `M${x - 22},${gy - 72} q6,-3 12,0 t12,0 M${x + 6},${gy - 70} q5,-2.5 10,0`, { c: '#e2f1fb', w: 1.4 });
    P(g, `M${x - 30},${gy - 62} C${x - 26},${gy - 52} ${x - 16},${gy - 47} ${x - 6},${gy - 46}`, { c: 'rgba(255,240,215,.35)', w: 1.6 }); return g; };
  // 手杖（握的那头在原点，往下伸）
  const staffG = (par, L = 170) => { const g = held(mk('g', {}, par)); P(g, `M0,${-L * .35} L0,${L * .65} M0,${-L * .35} q-10,-14 4,-22`, { c: '#d9b87c', w: 4 }); return g; };
  // 金链子：挂在脖子上（中心 (x, y) 是链子最低处）
  const chainG = (par, x, y) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - 15},${y - 22} Q${x - 10},${y} ${x},${y} Q${x + 10},${y} ${x + 15},${y - 22}`, { c: '#f3d38c', w: 2.4, dash: '3 3' });
    mk('circle', { cx: x, cy: y + 5, r: 5, fill: rgba(GOLD, .5), stroke: '#f3d38c', 'stroke-width': 1.6 }, g); g._o = `${x} ${y}`; return g; };
  // 一片乌云
  const cloudG = (par, x, y, s = 1, c = 'rgba(60,64,80,.55)') => { const g = mk('g', { opacity: 0 }, par);
    [[-30, 6, 26], [0, -6, 32], [32, 6, 24]].forEach(([dx, dy, r]) => mk('ellipse', { cx: x + dx * s, cy: y + dy * s, rx: r * s, ry: r * s * .62, fill: c, stroke: '#7d8296', 'stroke-width': 1.8 }, g)); g._o = `${x} ${y}`; return g; };
  // 手机里的一张张短视频卡片（在 par 里，从 y0 往上滚）
  const cardsG = (par, x, y0, w, h, n = 7) => { const g = mk('g', {}, par), cards = [];
    const cs = ['#f0b48c', '#9fc6ff', '#c8e6a0', '#f3d38c', '#d8a8e8', '#a9e4dc', '#f0a8a8'];
    for (let i = 0; i < n; i++) { const c = mk('g', { transform: `translate(0,${i * (h + 8)})` }, g);
      mk('rect', { x: x - w / 2, y: y0, width: w, height: h, rx: 6, fill: rgba(cs[i % cs.length], .22), stroke: cs[i % cs.length], 'stroke-width': 1.6 }, c);
      mk('path', { d: `M${x - 8},${y0 + h / 2 - 10} L${x + 10},${y0 + h / 2} L${x - 8},${y0 + h / 2 + 10} Z`, fill: rgba(cs[i % cs.length], .7) }, c); cards.push(c); }
    return { g, cards }; };
  // 声音：一圈圈弧线（从 (x, y) 往 dir 方向）
  const wavesG = (par, x, y, dir = 1, n = 3, c = LIGHT) => { const g = mk('g', { opacity: 0 }, par), ws = [];
    for (let i = 0; i < n; i++) { const r = 16 + i * 14; ws.push(P(g, `M${x + dir * r * .5},${y - r} Q${x + dir * r * 1.2},${y} ${x + dir * r * .5},${y + r}`, { c, w: 2.2 })); } return { g, ws }; };
  const pulse = (tl, ws, t, n = 3) => ws.forEach((w, i) => tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: .25, yoyo: true, repeat: n * 2 - 1, immediateRender: false }, t + i * .15));
  // 一个人站在台子上（讲台 / 讲坛）：x0–x1，台面 top
  const podiumG = (par, x0, x1, top, gy) => { const g = mk('g', { opacity: 0 }, par); P(g, `M${x0},${gy} L${x0},${top} L${x1},${top} L${x1},${gy} M${x0 - 8},${top} L${x1 + 8},${top}`, { c: SAND, w: 3, fill: 'rgba(217,201,168,.06)' }); return g; };
  // 箭头：从 (x0, y0) 到 (x1, y1)
  const arrowP = (par, x0, y0, x1, y1, o = {}) => { const a = Math.atan2(y1 - y0, x1 - x0), s = o.s || 12;
    const e = pen(par, `M${x0},${y0} L${x1},${y1} M${x1 - s * Math.cos(a - .5)},${y1 - s * Math.sin(a - .5)} L${x1},${y1} L${x1 - s * Math.cos(a + .5)},${y1 - s * Math.sin(a + .5)}`, { c: o.c || GOLD, w: o.w || 2.6 }); hide(e); return e; };

  // ════════ 开头 ════════
  // ── 上一次（第九章）：背着书包进学堂，背不出来挨打；跪下求神（神只画成光），神没有答应，大人在旁边笑；
  //    大人的“正经事”和孩子的游戏；那个打他的老师跟同事吵架吵输了，比孩子打球输了还气
  A.recap9 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tB = OPT(AT, s, 'beat', t0 + 1.6), tPr = OPT(AT, s, 'pray', tB + 2), tNo = OPT(AT, s, 'no', tPr + 2), tLa = OPT(AT, s, 'laugh', tNo + 1),
      tGa = OPT(AT, s, 'game', tLa + 2), tKi = OPT(AT, s, 'kid', tGa + 1.8), tFi = OPT(AT, s, 'fight', tKi + 2), tAn = OPT(AT, s, 'angry', tFi + 2.4);
    ground(svg, 60, 940, GY, { a: .34 });
    // 第一幕
    const A1 = mk('g', {}, svg);
    const sch = schoolG(A1, 830, GY, 190, 150);
    const T = person(A1, { x: 660, y: GY, h: 226, op: 0, beard: true, f: -1 }); T.face(tl, 0, 'frown', .01); T.pose(tl, 0, ROD_REST, .01);
    const rod = rodG(T.root, 116); T.hold(rod, 1, 0, 0, -4, 1);
    const K = person(A1, { x: 170, y: GY, h: 126, op: 0, kind: 'child', hair: true }); K.face(tl, 0, 'smile', .01);
    const bag = mk('g', {}, K.root); mk('rect', { x: -12, y: -14, width: 24, height: 28, rx: 5, fill: 'rgba(160,120,90,.4)', stroke: '#c8a890', 'stroke-width': 2 }, bag); K.hold(bag, 'e2', -10, -6);
    const lt = glow(A1, 290, 84, 70, { a: .6 });
    const bP = bubble(A1, 300, 196, 230, 54, 430, 262, { t: '保佑我别挨打', s: 24, c: WARM, tc: WARM });
    const lNo = lab(A1, 290, 146, '神没有答应', { s: 22, c: SOFT });
    const ad = [[70, { beard: true, c: '#c9c0b0' }], [150, { dress: true, veil: true, c: '#c9c0b0' }]].map(([x, o]) => person(A1, { x, y: GY, h: 206, op: 0, ...o }));
    on(tl, sch, tE - .4, .7); K.show(tl, tE - .3); T.show(tl, tE - .2); on(tl, rod, tE - .2, .6); K.breathe(tl, tE, tGa); T.breathe(tl, tE, tGa);
    K.walk(tl, Math.max(tE + .2, t0 - .2), 465, 1.6); K.face(tl, t0 + 1.5, 'worry');
    strike(tl, svg, T, K, Math.max(tB + .5, t0 + 2));
    K.turn(tl, tPr - .4, -1); K.pose(tl, tPr - .2, 'kneelPray', .5); K.face(tl, tPr, 'sad'); on(tl, lt, tPr, 1); POP(tl, bP, tPr + .3); K.talk(tl, tPr + .3, 1.2, 'talkh');
    UNPOP(tl, bP, tNo - .25); SHOW(tl, lNo, tNo); K.face(tl, tNo + .2, 'cry'); K.tears(tl, tNo + .3, 1.6);
    ad.forEach((p, i) => { p.face(tl, 0, 'laugh', .01); p.show(tl, tLa - .1 + i * .15); p.pose(tl, tLa + .2, { a1: 30, e1: 120, a2: -20, e2: 40, lean: -6 }, .4); p.shakeBody(tl, tLa + .4, 1.6, .6, 6); });
    T.face(tl, tLa + .2, 'grin'); haha(tl, A1, 110, GY - 250, tLa + .3, 1.8, { words: ['哈', '哈'], s: 24, c: SOFT });
    // 第二幕：大人的“正经事”（钱袋、契约）；孩子的游戏，挨打
    const A2 = g0(svg);
    table(A2, 150, 330, GY - 84, GY);
    const m1 = person(A2, { x: 100, y: GY, h: 214, beard: true }), m2 = person(A2, { x: 380, y: GY, h: 214, f: -1, hair: true });
    m1.pose(tl, 0, { a1: 72, e1: 30 }, .01); m2.pose(tl, 0, { a1: 68, e1: 30 }, .01); m1.face(tl, 0, 'talk', .01); m2.face(tl, 0, 'smile', .01);
    const pu = purseG(A2, 205, GY - 104), sc = scrollG(A2, 275, GY - 102, 54, 30);
    const lGa = lab(A2, 240, 70, '大人的游戏，叫“正经事”', { s: 24, c: GOLD });
    const K2 = person(A2, { x: 620, y: GY, h: 126, kind: 'child', hair: true }); K2.face(tl, 0, 'happy', .01);
    const ball = ballG(A2, 14), bm = mover(ball, 690, GY - 14);
    const T2 = person(A2, { x: 860, y: GY, h: 222, beard: true, f: -1 }); T2.face(tl, 0, 'frown', .01); T2.pose(tl, 0, ROD_REST, .01);
    const rod2 = rodG(T2.root, 110); T2.hold(rod2, 1, 0, 0, -4, 1);
    const lKi = lab(A2, 740, 70, '孩子的游戏，就要挨打', { s: 24, c: BADL });
    fadeOut(tl, A1, tGa - .5, .5); on(tl, A2, tGa - .1, .5); on(tl, [pu, sc, ball], tGa, .4); SHOW(tl, lGa, tGa + .2);
    m1.gesture(tl, tGa + .2, 2, .6); m1.talk(tl, tGa + .2, 1.6); m2.nod(tl, tGa + .8, 2, 6);
    tl.to(bm.st, { y: GY - 70, duration: .3, yoyo: true, repeat: 5, ease: 'sine.out', onUpdate: bm.draw }, tGa + .2); K2.hop(tl, tGa + .3, 10, 3);
    SHOW(tl, lKi, tKi); strike(tl, svg, T2, K2, tKi + .7);
    // 第三幕：老师跟同事吵架吵输了，气得冒烟——比孩子打球输了还气
    const A3 = g0(svg);
    const T3 = person(A3, { x: 300, y: GY, h: 226, beard: true }), C3 = person(A3, { x: 470, y: GY, h: 222, f: -1, c: '#a9a294' });
    T3.face(tl, 0, 'angry', .01); C3.face(tl, 0, 'talkf', .01);
    const sh1 = bubble(A3, 220, 96, 110, 54, 290, 140, { t: '你……', s: 24, c: BADL, tc: BADL, kind: 'shout' });
    const sh2 = bubble(A3, 560, 96, 160, 54, 480, 140, { t: '你说错了！', s: 24, c: COOL, tc: COOL, kind: 'shout' });
    const K3 = person(A3, { x: 800, y: GY, h: 124, kind: 'child', hair: true, f: -1 }); K3.face(tl, 0, 'sad', .01); K3.pose(tl, 0, { a1: 30, e1: 70, head: 12 }, .01);
    const ball3 = ballG(K3.root, 12); K3.hold(ball3, 1, 4, 0); gsap.set(ball3, { opacity: 1 });
    const lL1 = lab(A3, 385, 410, '吵架吵输了', { s: 22, c: BADL }), lGt = lab(A3, 640, 300, '＞', { s: 40, c: GOLD }), lL2 = lab(A3, 800, 410, '打球输了', { s: 22, c: SOFT });
    fadeOut(tl, A2, tFi - .5, .5); on(tl, A3, tFi - .1, .5);
    T3.pose(tl, tFi, { a1: 96, e1: 0, lean: 6 }, .3); C3.pose(tl, tFi + .1, { a1: 100, e1: -4, lean: 8 }, .3);
    POP(tl, sh1, tFi + .2); T3.talk(tl, tFi + .2, .8, 'talkf'); POP(tl, sh2, tFi + .9); C3.talk(tl, tFi + .9, 1.2, 'talkf'); UNPOP(tl, sh1, tFi + 1.4);
    T3.pose(tl, tAn - .3, { a1: 20, e1: 60, a2: 16, e2: 64, head: 8 }, .3); UNPOP(tl, sh2, tAn - .2); SHOW(tl, lL1, tAn - .1);
    steam(tl, A3, 300, GY - 250, tAn, 2.4); T3.shakeBody(tl, tAn, 1.6, 1, 7); T3.blush(tl, tAn, .4);
    SHOW(tl, lGt, tAn + .8); SHOW(tl, lL2, tAn + 1.1); K3.nod(tl, tAn + 1.2, 1, 6);
  };

  // ════════ 第一句 ════════
  // ── 光里造出万物，光是万物的管理者，也是创造者；可是罪（一团黑影）不是光造的——光只是围住它、管着它
  A.tworoles = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 392, tE = tEnter(AT, s), CX = 400, CY = 190;
    const t0 = AT(s.at), tAll = OPT(AT, s, 'all', t0 + 2), tMg = OPT(AT, s, 'mgr', tAll + 1.1), tCr = OPT(AT, s, 'cre', tMg + .9), tSin = OPT(AT, s, 'sin', tCr + 1.6), tOn = OPT(AT, s, 'only', tSin + 1.4);
    ground(svg, 40, 220, GY, { a: .3 });
    const light = glow(svg, CX, CY, 100, { rays: 12, a: .75, ray: .22 });
    const au = person(svg, { x: 110, y: GY, h: 168, op: 0 }); au.pose(tl, 0, 'kneelPray', .01); au.face(tl, 0, 'sad', .01);
    const mkT = (x, y, draw) => { const g = mk('g', { opacity: 0 }, svg); draw(g, x, y); g._o = `${x} ${y}`; return g; };
    const things = [
      mkT(CX - 150, CY - 96, (g, x, y) => { mk('circle', { cx: x, cy: y, r: 18, fill: 'rgba(255,220,140,.35)', stroke: '#ffd890', 'stroke-width': 2.2 }, g); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; P(g, `M${x + 25 * Math.cos(a)},${y + 25 * Math.sin(a)} L${x + 34 * Math.cos(a)},${y + 34 * Math.sin(a)}`, { c: '#ffd890', w: 2 }); } }),
      mkT(CX + 150, CY - 100, (g, x, y) => { [[0, 0, 11], [-34, 26, 7], [30, 22, 8]].forEach(([dx, dy, r]) => P(g, `M${x + dx},${y + dy - r} L${x + dx + r * .3},${y + dy - r * .3} L${x + dx + r},${y + dy} L${x + dx + r * .3},${y + dy + r * .3} L${x + dx},${y + dy + r} L${x + dx - r * .3},${y + dy + r * .3} L${x + dx - r},${y + dy} L${x + dx - r * .3},${y + dy - r * .3} Z`, { c: '#f6edd8', w: 1.6, fill: 'rgba(246,237,216,.25)' })); }),
      mkT(CX - 165, CY + 70, (g, x, y) => { P(g, `M${x},${y + 44} L${x},${y}`, { c: '#a89478', w: 4 }); mk('circle', { cx: x, cy: y - 12, r: 26, fill: 'rgba(159,211,154,.25)', stroke: GREEN, 'stroke-width': 2.2 }, g); }),
      mkT(CX + 170, CY + 50, (g, x, y) => P(g, `M${x - 24},${y} Q${x - 12},${y - 13} ${x},${y} Q${x + 12},${y - 13} ${x + 24},${y}`, { c: LIGHT, w: 2.6 })),
      mkT(CX + 10, CY + 150, (g, x, y) => P(g, `M${x - 26},${y} Q${x},${y - 17} ${x + 20},${y} Q${x},${y + 17} ${x - 26},${y} Z M${x + 20},${y} L${x + 33},${y - 10} L${x + 33},${y + 10} Z`, { c: '#a9cdea', w: 2.2, fill: 'rgba(169,205,234,.2)' })),
    ];
    const ring1 = ringP(svg, CX, CY + 18, 230, 172, { w: 2.4 });
    const lMg = lab(svg, CX - 76, 412, '管理者', { s: 26, c: GOLD }), lCr = lab(svg, CX + 76, 412, '创造者', { s: 26, c: GOLD });
    const SX = 800, SY = 196, bl = blobG(svg, SX, SY, 1.3);
    const dash = P(svg, `M${CX + 120},${CY - 6} L${SX - 70},${SY - 4}`, { c: GOLD, w: 2.2, dash: '8 9', op: 0 });
    const xx = X(svg, (CX + SX) / 2 + 30, CY + 10, 48);
    const ring2 = ringP(svg, SX, SY, 92, 82, { w: 3.2 });
    const lOn = lab(svg, SX, 330, '只是管理者', { s: 28, c: GOLD });
    on(tl, light, tE - .4, 1.2); au.show(tl, tE - .3); au.breathe(tl, tE, tOn + 6); tl.to(light, { scale: 1.06, svgOrigin: `${CX} ${CY}`, duration: 1.6, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tE + 1);
    things.forEach((g, i) => popIn(tl, g, Math.min(tAll, t0 + 1.5) + i * .22));
    drawOn(tl, ring1, tMg - .3, 1.2); SHOW(tl, lMg, tMg); SHOW(tl, lCr, tCr);
    au.to(tl, tAll, .6, { head: -10 }); au.face(tl, tAll, 'content');
    on(tl, bl.g, tSin, .6); bl.m.set(tl, tSin, { sc: .6 }); bl.m.to(tl, tSin, .7, { sc: 1.3 }, 'back.out(1.6)');
    tl.to(bl.m.st, { r: 6, duration: .9, yoyo: true, repeat: 5, ease: 'sine.inOut', onUpdate: bl.m.draw }, tSin + .7);
    on(tl, dash, tSin + .4, .6); on(tl, xx, tSin + 1, .3);
    drawOn(tl, ring2, tOn - .1, 1); SHOW(tl, lOn, tOn + .2); tl.to(bl.m.st, { sc: 1.1, duration: .6, onUpdate: bl.m.draw }, tOn + .6);
  };

  // ── 神造的都是好的（树、花、金色的花瓶都在光里）；罪不是神造的一样东西——是人的意志离开了光，把好东西摔碎了
  A.turnaway = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNm = OPT(AT, s, 'notmade', t0 + 2.2), tWi = OPT(AT, s, 'will', tNm + 2), tAw = OPT(AT, s, 'away', tWi + 1.4), tBr = OPT(AT, s, 'broke', tAw + 1.2);
    const shade = mk('ellipse', { cx: 790, cy: 250, rx: 300, ry: 170, opacity: 0,                                   // 离开光的那一边暗下来（画在最底下；边缘是柔的）
      fill: window.AH.grad(svg.querySelector('defs'), 'tws' + svg._uid, 'radialGradient', { gradientUnits: 'objectBoundingBox', cx: .5, cy: .5, r: .5 }, [[0, '#000', .6], [.5, '#000', .42], [1, '#000', 0]]) }, svg);
    ground(svg, 60, 940, GY, { a: .34 });
    const light = glow(svg, 190, 150, 120, { rays: 12, a: .75, ray: .2 });
    const tree = g0(svg); P(tree, `M330,${GY} L330,${GY - 90}`, { c: '#a89478', w: 5 }); mk('circle', { cx: 330, cy: GY - 122, r: 44, fill: 'rgba(159,211,154,.22)', stroke: GREEN, 'stroke-width': 2.4 }, tree);
    [[316, -132], [346, -112], [326, -100]].forEach(([x, dy]) => mk('circle', { cx: x, cy: GY + dy, r: 5, fill: 'rgba(240,160,120,.6)', stroke: '#f0a090', 'stroke-width': 1.4 }, tree));
    const flw = g0(svg); [90, 130, 250].forEach(x => { P(flw, `M${x},${GY} L${x},${GY - 30}`, { c: GREEN, w: 2 }); mk('circle', { cx: x, cy: GY - 34, r: 6, fill: 'rgba(243,211,140,.5)', stroke: '#f3d38c', 'stroke-width': 1.6 }, flw); });
    const lGd = lab(svg, 200, 60, '都是好的', { s: 26, c: GOLD });
    const p = person(svg, { x: 520, y: GY, h: 214, op: 0, f: -1 }); p.face(tl, 0, 'smile', .01); p.pose(tl, 0, { a1: 58, e1: 44, a2: 20, e2: 30 }, .01);
    const vs = vaseG(p.root); p.hold(vs, 1, 0, -18);
    const box = g0(svg); mk('rect', { x: 720, y: 120, width: 120, height: 100, rx: 8, fill: 'rgba(20,18,24,.4)', stroke: SOFT, 'stroke-width': 2, 'stroke-dasharray': '7 7' }, box);
    text(box, 780, 182, '罪', { s: 34, c: SOFT, font: 'Noto Serif SC' });
    const xx = X(svg, 780, 196, 90), lNm = lab(svg, 780, 256, '不是神造的“东西”', { s: 22, c: BADL });
    const will = arrowP(svg, 560, GY - 150, 680, GY - 150, { c: BADL, w: 3 }), lWi = lab(svg, 620, GY - 170, '意志', { s: 24, c: BADL });
    const lBr = lab(svg, 760, 410, '把好东西弄坏了', { s: 24, c: BADL });
    on(tl, light, tE - .4, 1.2); on(tl, [tree, flw], tE - .3, .7); p.show(tl, tE - .2); on(tl, vs, tE - .2, .5); p.breathe(tl, tE, tBr + 5);
    SHOW(tl, lGd, t0 + 1); sparkle(tl, svg, 330, GY - 150, t0 + 1.1, { r: 22 });
    on(tl, box, tNm, .5); on(tl, xx, tNm + 1, .3); SHOW(tl, lNm, tNm + .4);
    fadeOut(tl, [box, xx, lNm], tWi - .3, .3); drawOn(tl, will, tWi, .6); SHOW(tl, lWi, tWi + .2);
    fadeOut(tl, [will, lWi], tAw - .1, .3); p.face(tl, tAw, 'neutral'); p.walk(tl, tAw, 760, 1.6); on(tl, shade, tAw + .3, 1.2); tl.to(p.outer, { opacity: .72, duration: 1.2 }, tAw + .4);
    // 摔碎：花瓶从手里掉下来，落地碎成几片
    const tB = Math.max(tBr, tAw + 1.7), hp = p.handAt(1), vF = vaseG(svg), vm = mover(vF, hp[0], hp[1] - 18), sh = shardsG(svg, hp[0], GY);
    tl.set(vs, { opacity: 0 }, tB); tl.set(vF, { opacity: 1 }, tB); vm.to(tl, tB, .45, { y: GY - 18, r: 80 }, 'power2.in'); tl.set(vF, { opacity: 0 }, tB + .45);
    tl.set(sh.g, { opacity: 1 }, tB + .45); tl.fromTo(sh.a, { x: 14 }, { x: 0, duration: .3, immediateRender: false }, tB + .45); tl.fromTo(sh.b, { x: -14 }, { x: 0, duration: .3, immediateRender: false }, tB + .45);
    sparkle(tl, svg, hp[0], GY - 10, tB + .45, { r: 22, c: '#d8c8a8' }); p.face(tl, tB + .5, 'worry'); p.pose(tl, tB + .4, { a1: 30, e1: 20, a2: 10, e2: 20, head: 18 }, .4); SHOW(tl, lBr, tB + .3);
  };

  // ── 神不是罪的创造者，却是罪的管理者：一团黑影在一圈光里（神的手掌心）；往外冲，被弹回来；伸得再远也有界限；
  //    天平落下来（审判）；最后黑影缩小，那里长出一棵金色的苗（把人的恶，拿来成就祂的好）
  A.bounds10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s), CX = 500, CY = 236, RX = 330, RY = 158;
    const t0 = AT(s.at), tPa = OPT(AT, s, 'palm', t0 + 1.8), tFa = OPT(AT, s, 'far', tPa + 2.4), tLi = OPT(AT, s, 'limit', tFa + 1.4), tRe = OPT(AT, s, 'result', tLi + 1),
      tJu = OPT(AT, s, 'judge', tRe + 1.4), tGo = OPT(AT, s, 'good', tJu + 1.6), tMk = OPT(AT, s, 'make', tGo + 1.4);
    const light = glow(svg, CX, 44, 76, { rays: 10, a: .6, ray: .2 });
    const fill = mk('ellipse', { cx: CX, cy: CY, rx: RX, ry: RY, fill: rgba(GOLD, .06), opacity: 0 }, svg);
    const ring = ringP(svg, CX, CY, RX, RY, { w: 3.2 });
    const bl = blobG(svg, CX - 40, CY + 16, 1);
    const xb = CX - RX + 80, tend = pen(svg, `M${CX - 110},${CY + 16} Q${CX - 170},${CY - 10} ${xb + 8},${CY + 16}`, { c: INKL, w: 9 }); hide(tend);
    const bar = pen(svg, `M${xb},${CY - 40} L${xb},${CY + 70}`, { c: GOLD, w: 4 }); hide(bar);
    const lLi = lab(svg, xb + 4, CY - 56, '界限', { s: 24, c: GOLD });
    const sc = scaleG(svg, CX + 200, CY - 40, 120), lJu = lab(svg, CX + 200, CY + 104, '审判', { s: 24, c: GOLD });
    const lEv = lab(svg, CX, CY - 52, '人的恶', { s: 22, c: SOFT }), lGd = lab(svg, CX, CY - 64, '成就祂的好', { s: 26, c: GOLD });
    const spr = sprout(svg, CX, CY + 60, 74, { op: 0, c: '#f3d38c' }), gl2 = glow(svg, CX, CY + 20, 70, { a: .5 });
    on(tl, light, tE - .4, 1); on(tl, bl.g, tE - .3, .6); tl.to(bl.m.st, { r: 5, duration: 1, yoyo: true, repeat: 9, ease: 'sine.inOut', onUpdate: bl.m.draw }, tE);
    drawOn(tl, ring, t0, 1.4); on(tl, fill, t0 + .4, 1);
    // 往外冲，撞到光圈弹回来
    bl.m.to(tl, tPa + .2, .55, { x: CX + RX - 48 }, 'power2.in'); sparkle(tl, svg, CX + RX - 6, CY + 16, tPa + .75, { r: 26 });
    tl.to(fill, { attr: { fill: rgba(GOLD, .2) }, duration: .15, yoyo: true, repeat: 1 }, tPa + .72); bl.m.to(tl, tPa + .78, .7, { x: CX + 40 }, 'back.out(1.4)');
    // 伸得再远，也有界限
    bl.m.to(tl, tFa - .2, .5, { x: CX - 70 }); drawOn(tl, tend, tFa + .3, 1); drawOn(tl, bar, tLi - .1, .4); SHOW(tl, lLi, tLi + .1);
    sparkle(tl, svg, xb, CY + 16, tLi, { r: 18 }); fadeOut(tl, tend, tRe - .2, .4);
    // 后果：天平落下来
    on(tl, sc.g, tRe, .5); tl.to(sc.beam, { rotation: 14, svgOrigin: sc.o, duration: .7, ease: 'back.out(2)' }, tJu + .1); SHOW(tl, lJu, tJu + .2);
    // 恶 → 好
    fadeOut(tl, [bar, lLi], tGo - .3, .4); bl.m.to(tl, tGo - .2, .6, { x: CX, y: CY + 20 }); SHOW(tl, lEv, tGo + .1);
    fadeOut(tl, lEv, tMk - .2, .3); bl.m.to(tl, tMk, 1, { sc: .3 }); tl.to(bl.g, { opacity: 0, duration: .6 }, tMk + .5);
    on(tl, gl2, tMk + .2, .8); tl.fromTo(spr, { opacity: 0, scale: .2, svgOrigin: `${CX} ${CY + 60}` }, { opacity: 1, scale: 1, svgOrigin: `${CX} ${CY + 60}`, duration: 1, ease: 'back.out(1.6)', immediateRender: false }, tMk + .3);
    SHOW(tl, lGd, tMk + .5); sparkle(tl, svg, CX, CY - 10, tMk + 1, { r: 30 });
  };

  // ── 约瑟（一）：哥哥们抱着胳膊、嫉妒地看着穿彩衣的约瑟；把他推给米甸商人，拿了钱，约瑟被带往埃及；
  //    哥哥们头上一片乌云（这是他们的罪）；上面的光没有叫他们恨（虚线上一个 ✗）
  A.joseph1 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSe = OPT(AT, s, 'sell', t0 + 1.6), tSi = OPT(AT, s, 'sin', tSe + 2.2), tNh = OPT(AT, s, 'nothate', tSi + 1.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const jo = person(svg, { x: 470, y: GY, h: 188, op: 0, hair: true, dress: '#e8b070', c: '#f1e4cc' }); jo.face(tl, 0, 'smile', .01);
    const br = [620, 720, 820].map((x, i) => person(svg, { x, y: GY, h: 222 - i * 5, op: 0, beard: true, f: -1, c: ['#d8cfc0', '#cdc4b4', '#c4bba9'][i] }));
    const tr = person(svg, { x: 110, y: GY, h: 214, op: 0, beard: true, c: '#c9b79a' });
    const pu = purseG(svg, 0, 0, .8), pm = mover(pu, 160, GY - 130);
    const eg = g0(svg); P(eg, 'M150,70 L60,70 M74,58 L60,70 L74,82', { c: SAND, w: 2.6 }); text(eg, 110, 56, '埃及', { s: 22, c: SAND, font: 'LXGW WenKai', wt: 400 });
    const cl = cloudG(svg, 720, 96, 1.5), lSi = lab(svg, 720, 50, '哥哥们的罪', { s: 24, c: BADL });
    const lt = glow(svg, 470, 40, 46, { a: .55 });
    const dash = P(svg, 'M500,58 L640,120', { c: GOLD, w: 2, dash: '6 8', op: 0 });
    const xx = X(svg, 568, 104, 40), lNh = lab(svg, 470, 410, '神没有叫他们去恨约瑟', { s: 22, c: GOLD });
    jo.show(tl, tE - .4); br.forEach((b, i) => { b.show(tl, tE - .3 + i * .1); b.face(tl, 0, 'frown', .01); b.breathe(tl, tE, tNh + 5); }); jo.breathe(tl, tE, tNh + 5);
    br.forEach((b, i) => { b.pose(tl, t0 + i * .15, 'cross', .4); b.face(tl, t0 + .3, 'angry'); }); jo.face(tl, t0 + .8, 'worry');
    // 卖掉：商人来了，钱袋给哥哥，约瑟被推过去、带走
    tr.show(tl, tSe - .3); tr.pose(tl, tSe, { a1: 70, e1: 20 }, .4); on(tl, pu, tSe + .1, .3);
    br[0].pose(tl, tSe, { a1: 84, e1: 8, a2: 74, e2: 14, lean: 12 }, .3); br[0].walk(tl, tSe + .2, 520, .8); jo.walk(tl, tSe + .2, 260, 1); jo.turn(tl, tSe + 1.2, 1);
    jo.pose(tl, tSe + .3, { a1: 26, e1: 104, a2: 22, e2: 108, head: 12 }, .4); jo.face(tl, tSe + .3, 'cry');
    pm.to(tl, tSe + .9, .7, { x: 470, y: GY - 150 }, 'sine.inOut'); tl.to(pu, { opacity: 0, duration: .3 }, tSe + 1.6); br[0].pose(tl, tSe + 1.5, { a1: 70, e1: 60 }, .3);
    on(tl, eg, tSe + .6, .5); tr.walk(tl, tSe + 1.7, 40, 1.4); jo.walk(tl, tSe + 1.8, 120, 1.4); tl.to([tr.outer, jo.outer], { opacity: .35, duration: .8 }, tSe + 2.6);
    on(tl, cl, tSi, .6); SHOW(tl, lSi, tSi + .2); tl.to(cl, { x: 10, duration: 1.6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tSi + .6);
    on(tl, lt, tNh - .2, .8); on(tl, dash, tNh + .2, .6); on(tl, xx, tNh + .8, .3); SHOW(tl, lNh, tNh + .4);
  };

  // ── 约瑟（二）：上面一直有光（神管理这件罪）；监牢的栏杆 → 当了宰相（金链子）→ 七年饥荒（麦子枯了）→
  //    哥哥们来买粮、跪下 → 约瑟张开手对他们说话
  A.joseph2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSu = OPT(AT, s, 'suffer', t0 + 1.8), tRu = OPT(AT, s, 'ruler', tSu + 2.4), tFa = OPT(AT, s, 'famine', tRu + 1.4), tBo = OPT(AT, s, 'bow', tFa + 1.6), tSa = OPT(AT, s, 'say', tBo + 2.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const light = glow(svg, 720, 50, 74, { rays: 10, a: .6, ray: .2 });
    const JX = 620, jo = person(svg, { x: JX, y: GY, h: 198, op: 0, hair: true, dress: '#e8b070', c: '#f1e4cc', f: -1 }); jo.face(tl, 0, 'sad', .01);
    const bars = barsG(svg, JX, GY, 150, 236), lSu = lab(svg, 400, 150, '受了很多苦', { s: 24, c: SOFT });
    const dais = podiumG(svg, JX - 80, JX + 80, GY - 30, GY), lRu = lab(svg, JX, 112, '宰相', { s: 30, c: GOLD });
    const sacks = [790, 840, 890, 815, 865].map((x, i) => sackG(svg, x, i < 3 ? GY : GY - 46, i < 3 ? 1 : .9));
    const dry = [100, 150, 200, 250].map((x, i) => wheatG(svg, x, GY, 64 + (i % 2) * 10, true));
    const sun = g0(svg); mk('circle', { cx: 170, cy: 110, r: 24, fill: 'rgba(240,160,90,.3)', stroke: '#f0a050', 'stroke-width': 2.2 }, sun);
    const crack = P(svg, `M90,${GY + 6} l20,8 l16,-6 l22,10 M170,${GY + 4} l14,10 l24,-4`, { c: '#8a7a64', w: 1.6, op: 0 });
    const lFa = lab(svg, 170, 60, '七年饥荒', { s: 26, c: BADL });
    const br = [-60, -130, -200].map((x, i) => person(svg, { x, y: GY, h: 216 - i * 4, op: 0, beard: true, c: ['#d8cfc0', '#cdc4b4', '#c4bba9'][i] }));
    on(tl, light, tE - .4, 1.2); jo.show(tl, tE - .3); jo.breathe(tl, tE, tSa + 5); tl.to(light, { scale: 1.08, svgOrigin: '720 50', duration: 1.5, yoyo: true, repeat: 9, ease: 'sine.inOut' }, tE + 1);
    // 受苦：栏杆
    on(tl, bars, tSu, .6); jo.pose(tl, tSu, { a1: 26, e1: 104, a2: 22, e2: 108, head: 16 }, .5); SHOW(tl, lSu, tSu + .3); jo.face(tl, tSu + .2, 'cry');
    // 宰相：栏杆不见了，站上台子，挂上金链子
    fadeOut(tl, [bars, lSu], tRu - .3, .4); on(tl, dais, tRu - .1, .4); jo.to(tl, tRu, .6, { y: GY - 30 }); jo.pose(tl, tRu, 'stand', .5); jo.face(tl, tRu + .2, 'content');
    const ch = jo.chestAt({ ...jo.cur, y: GY - 30 }), chn = chainG(svg, ch[0], ch[1] - 6); popIn(tl, chn, tRu + .5); SHOW(tl, lRu, tRu + .4); sparkle(tl, svg, ch[0], ch[1], tRu + .7, { r: 20 });
    sacks.forEach((g, i) => popIn(tl, g, tRu + .8 + i * .12, .4));
    // 饥荒
    on(tl, sun, tFa, .5); dry.forEach((g, i) => on(tl, g, tFa + .1 + i * .1, .5)); on(tl, crack, tFa + .3, .5); SHOW(tl, lFa, tFa + .2);
    // 哥哥们来买粮，跪在约瑟面前
    fadeOut(tl, [lFa, sun, crack, ...dry], tBo + 1.2, .6);
    br.forEach((b, i) => { b.face(tl, 0, 'worry', .01); b.show(tl, tBo - .2 + i * .1); b.walk(tl, tBo, [430, 350, 270][i], 1.6); b.pose(tl, tBo + 1.8 + i * .15, { ...{ fk: 1, hy: b.SH, l1: 0, k1: -90, l2: 0, k2: -90 }, a1: 40, e1: 30, a2: 30, e2: 30, lean: 34, head: 24 }, .5); });
    jo.face(tl, tBo + 2, 'wow');
    // 约瑟对他们说
    jo.pose(tl, tSa, 'open', .6); jo.face(tl, tSa + .2, 'smile'); jo.talk(tl, tSa + .3, 2.4); jo.tears(tl, tSa + .5, 2);
  };

  // ── 安慰：别人对你做的恶（扔过来的石头）、你自己犯过的罪（心口一块石头）——都在一圈光里，没有逃出神的管理
  A.comfort10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 372, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOw = OPT(AT, s, 'own', t0 + 1.4), tNo = OPT(AT, s, 'none', tOw + 1.4);
    ground(svg, 80, 920, GY, { a: .34 });
    const light = glow(svg, 480, 30, 60, { rays: 10, a: .55, ray: .2 });
    const me = person(svg, { x: 590, y: GY, h: 210, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const ot = person(svg, { x: 320, y: GY, h: 216, op: 0, beard: true, c: '#a9a294' }); ot.face(tl, 0, 'angry', .01);
    const stone = mk('g', { opacity: 0 }, svg), sm = mover(stone, 360, GY - 150); mk('ellipse', { cx: 0, cy: 0, rx: 11, ry: 8, fill: 'rgba(130,140,142,.6)', stroke: STONE, 'stroke-width': 2 }, stone);
    const lOt = lab(svg, 300, 136, '别人对你做的恶', { s: 22, c: BADL });
    const chp = me.chestAt(), hs = heartStone(svg, chp[0], chp[1] + 4, 22), lOw = lab(svg, 700, 150, '你自己犯过的罪', { s: 22, c: SOFT });
    const ring = ringP(svg, 470, 236, 400, 180, { w: 3 }), wash = mk('ellipse', { cx: 470, cy: 236, rx: 400, ry: 180, fill: rgba(GOLD, .07), opacity: 0 }, svg);   // 圈要把两个标签都圈在里面
    const lNo = lab(svg, 470, 394, '都没有逃出神的管理', { s: 24, c: GOLD });
    on(tl, light, tE - .4, 1); me.show(tl, tE - .3); me.breathe(tl, tE, tNo + 5);
    ot.show(tl, t0 - .3); ot.pose(tl, t0, { a1: 150, e1: 30, lean: -6 }, .3); ot.pose(tl, t0 + .35, { a1: 80, e1: 0, lean: 10 }, .18);
    tl.set(stone, { opacity: 1 }, t0 + .45); sm.to(tl, t0 + .45, .45, { x: 560, y: GY - 150, r: 200 }, 'none'); tl.to(stone, { opacity: 0, duration: .2 }, t0 + .9);
    sparkle(tl, svg, 566, GY - 150, t0 + .9, { r: 18, c: '#ffd6b0' }); me.shakeBody(tl, t0 + .9, .6, 1.2, 8); me.face(tl, t0 + .9, 'cry'); SHOW(tl, lOt, t0 + .3);
    me.face(tl, tOw, 'sad'); me.to(tl, tOw, .5, { head: 22 }); on(tl, hs, tOw + .2, .5); SHOW(tl, lOw, tOw + .3); ot.face(tl, tOw, 'frown');
    drawOn(tl, ring, tNo - .1, 1.4); on(tl, wash, tNo + .3, 1); SHOW(tl, lNo, tNo + .4);
    me.to(tl, tNo + .6, .7, { head: -12 }); me.face(tl, tNo + .8, 'content'); tl.to(light, { scale: 1.3, svgOrigin: '480 30', duration: 1.2 }, tNo + .3);
  };

  // ════════ 第二句 ════════
  // ── 上一章他批评了大人（读书为了钱、自己也爱玩、笑孩子挨打）；可是他没有想“他们都那样……”（想法上打个 ✗），他跪下认罪
  A.noexcuse10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 368, tE = tEnter(AT, s);
    const t0 = AT(s.at), t1 = OPT(AT, s, 'f1', t0 + 1.6), t2 = OPT(AT, s, 'f2', t1 + 2), t3 = OPT(AT, s, 'f3', t2 + 1.4), tEx = OPT(AT, s, 'excuse', t3 + 2.2), tSi = OPT(AT, s, 'sin', tEx + 3);
    ground(svg, 40, 960, GY, { a: .34 });
    const ad = [[110, { beard: true }], [270, { hair: true }], [430, { dress: true, veil: true }]].map(([x, o]) => person(svg, { x, y: GY, h: 206, op: 0, c: '#d2c9b9', ...o }));
    const K = person(svg, { x: 760, y: GY, h: 130, op: 0, kind: 'child', hair: true, f: -1 }); K.face(tl, 0, 'neutral', .01);
    const bk = openBookG(svg, 110, 118, .75), coins = [[78, 82], [110, 70], [142, 84]].map(([x, y]) => coinG(svg, x, y, 7));
    const d1 = diceG(svg, 0, 0, 24), d2 = diceG(svg, 0, 0, 24), m1 = mover(d1, 252, 76, -140), m2 = mover(d2, 290, 84, -140);   // 骰子抛起来再落下（用 mover：位置、转角都写在 transform 上）
    const L = ['读书的目的不对', '自己也爱玩', '笑孩子挨打'].map((t, i) => lab(svg, [110, 270, 430][i], 404, t, { s: 20, c: BADL }));
    const th = bubble(svg, 760, 118, 270, 62, 772, 216, { t: '他们都那样……', s: 24, c: SOFT, tc: SOFT, kind: 'think' });
    const xx = X(svg, 760, 142, 84), lSi = lab(svg, 760, 404, '我不听，就是在犯罪', { s: 22, c: GOLD });
    ad.forEach((p, i) => { p.face(tl, 0, 'neutral', .01); p.show(tl, tE - .4 + i * .12); p.breathe(tl, tE, tSi + 5); }); K.show(tl, tE - .1); K.breathe(tl, tE, tSi + 5);
    K.to(tl, t0 + .3, .5, { head: 8 }); K.face(tl, t0 + .3, 'frown');
    ad[0].pose(tl, t1, { a1: 66, e1: 56 }, .4); on(tl, bk, t1, .4); coins.forEach((c, i) => popIn(tl, c, t1 + .4 + i * .15, .4)); ad[0].face(tl, t1 + .3, 'grin'); SHOW(tl, L[0], t1 + .2);
    ad[1].pose(tl, t2, { a1: 100, e1: -20 }, .25); ad[1].face(tl, t2, 'laugh'); on(tl, [d1, d2], t2 + .2, .2);
    m1.to(tl, t2 + .2, .7, { y: 120, r: 0 }, 'bounce.out'); m2.to(tl, t2 + .28, .7, { y: 128, r: 0 }, 'bounce.out');
    SHOW(tl, L[1], t2 + .2); ad[1].pose(tl, t2 + .8, { a1: 30, e1: 40 }, .4);
    ad[2].face(tl, t3, 'laugh'); ad[2].pose(tl, t3, { a1: 30, e1: 120, a2: -20, e2: 40, lean: -6 }, .4); ad[2].shakeBody(tl, t3 + .2, 1.6, .6, 6); haha(tl, svg, 450, GY - 250, t3 + .2, 1.6, { words: ['哈', '哈'], s: 22, c: SOFT }); SHOW(tl, L[2], t3 + .2);
    POP(tl, th, tEx); K.face(tl, tEx, 'look'); K.pose(tl, tEx, 'shrug', .4);
    const tX = Math.max(tEx + .5, Math.min(tEx + 1.2, tSi - 1.2)); on(tl, xx, tX, .3); K.pose(tl, tX, 'stand', .4);   // ✗ 要停够一秒多
    UNPOP(tl, th, tSi - .15); fadeOut(tl, xx, tSi - .15, .3); tl.to(ad.map(p => p.outer), { opacity: .35, duration: .6 }, tSi);
    K.pose(tl, tSi, 'kneelPray', .6); K.face(tl, tSi + .2, 'sad'); SHOW(tl, lSi, tSi + .4);
  };

  // ── “老师自己上课都迟到，凭什么说我？”“爸爸自己都玩手机，凭什么不让我玩？”——两个理由上都打个 ✗
  A.whyme10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLa = OPT(AT, s, 'late', t0 + 1.4), tW1 = OPT(AT, s, 'why1', tLa + 1.8), tPh = OPT(AT, s, 'phone', tW1 + 1.2), tW2 = OPT(AT, s, 'why2', tPh + 1.6), tRe = OPT(AT, s, 'reject', tW2 + 1.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const dv = P(svg, `M500,${GY - 250} L500,${GY}`, { c: 'rgba(181,170,150,.3)', w: 1.6, dash: '6 8', op: 0 });
    const T = person(svg, { x: 40, y: GY, h: 220, op: 0, beard: true }); T.face(tl, 0, 'worry', .01);
    const ck = clockG(svg, 250, 84, 30);
    const K1 = person(svg, { x: 410, y: GY, h: 126, op: 0, kind: 'child', hair: true, f: -1 }); K1.face(tl, 0, 'neutral', .01);
    const b1 = bubble(svg, 360, 164, 190, 52, 402, 240, { t: '凭什么说我？', s: 24, c: BADL, tc: BADL });
    const sofa = sofaG(svg, 560, 760, GY - 47, GY);
    const D = person(svg, { x: 660, y: GY, h: 210, op: 0, hair: true }); D.pose(tl, 0, 'sit', .01, { a1: 50, e1: 80, head: 18 }); D.face(tl, 0, 'neutral', .01);
    const ph = screenG(D.root, 0, 0, 30, 46); D.hold(ph, 1, 8, -10);
    const K2 = person(svg, { x: 890, y: GY, h: 126, op: 0, kind: 'child', hair: true, f: -1 }); K2.face(tl, 0, 'neutral', .01);
    const b2 = bubble(svg, 815, 164, 236, 52, 882, 240, { t: '凭什么不让我玩？', s: 24, c: BADL, tc: BADL });
    const x1 = X(svg, 360, 180, 66), x2 = X(svg, 815, 180, 66), lRe = lab(svg, 500, 60, '不接受这个理由', { s: 26, c: GOLD });
    K1.show(tl, tE - .4); K2.show(tl, tE - .3); on(tl, dv, tE - .4, .6); K1.breathe(tl, tE, tRe + 5); K2.breathe(tl, tE, tRe + 5);
    T.show(tl, tLa - .3); T.walk(tl, tLa - .2, 220, 1.3); on(tl, ck.g, tLa, .4); tl.to(ck.hand, { rotation: 300, svgOrigin: ck.o, duration: 1.4, ease: 'power1.inOut' }, tLa + .2); T.sweat(tl, tLa + .9, 1.4);
    K1.pose(tl, tW1 - .3, 'cross', .4); K1.face(tl, tW1 - .2, 'frown'); POP(tl, b1, tW1); K1.talk(tl, tW1, 1.1, 'talkf');
    on(tl, sofa, tPh - .4, .5); D.show(tl, tPh - .3); on(tl, ph, tPh - .3, .4); tl.to(ph._lit, { opacity: .4, duration: .3, yoyo: true, repeat: 13 }, tPh); D.face(tl, tPh + .3, 'grin');
    K2.pose(tl, tW2 - .3, 'cross', .4); K2.face(tl, tW2 - .2, 'frown'); POP(tl, b2, tW2); K2.talk(tl, tW2, 1.3, 'talkf');
    on(tl, [x1, x2], tRe + .3, .3); SHOW(tl, lRe, tRe + .1); tl.to([b1, b2], { opacity: .45, duration: .5 }, tRe + .6);
  };

  // ── 父母和老师都不完全（打哈欠、发脾气、皱眉，胸口一道裂纹）；可是光照下来，经过他们的手，到了孩子身上；妈妈牵着孩子往前走
  A.imperfect10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHa = OPT(AT, s, 'hands', t0 + 1.8), tMa = OPT(AT, s, 'manage', tHa + 2.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const LX = 420, LY = 40, light = glow(svg, LX, LY, 66, { rays: 10, a: .6, ray: .2 });
    const dad = person(svg, { x: 190, y: GY, h: 218, op: 0, beard: true }), mom = person(svg, { x: 340, y: GY, h: 206, op: 0, dress: true, veil: true }), te = person(svg, { x: 500, y: GY, h: 214, op: 0, hair: true });
    const P3 = [dad, mom, te], K = person(svg, { x: 760, y: GY, h: 122, op: 0, kind: 'child', hair: true, f: -1 }); K.face(tl, 0, 'neutral', .01);
    const cr = P3.map(p => { const c = p.chestAt(); return P(svg, `M${c[0] - 4},${c[1] - 14} l7,7 l-6,6 l8,8`, { c: '#8a8292', w: 2.2, op: 0 }); });
    P3.forEach(p => p.pose(tl, tHa, { a1: 62, e1: 18 }, .5));
    const kc = K.chestAt(), beams = P3.map(p => { const h = p.handAt(1); const e = pen(svg, `M${LX},${LY + 30} L${h[0]},${h[1]}`, { c: GOLD, w: 2 }); hide(e); return e; });
    const links = P3.map(p => { const h = p.handAt(1); return P(svg, `M${h[0] + 6},${h[1]} Q${(h[0] + kc[0]) / 2},${h[1] - 50} ${kc[0] - 10},${kc[1]}`, { c: GOLD, w: 2, dash: '6 7', op: 0 }); });
    const lHa = lab(svg, 420, 412, '借着不完全的人的手', { s: 24, c: GOLD });
    P3.forEach((p, i) => { p.face(tl, 0, 'neutral', .01); p.show(tl, tE - .4 + i * .1); p.breathe(tl, tE, tMa + 5); }); K.show(tl, tE - .1); K.breathe(tl, tE, tMa + 5);
    dad.face(tl, t0, 'yawn'); mom.face(tl, t0 + .2, 'angry'); te.face(tl, t0 + .4, 'frown'); te.pose(tl, t0 + .3, 'cross', .4); cr.forEach((c, i) => on(tl, c, t0 + .3 + i * .2, .4));
    on(tl, light, tHa - .3, 1); beams.forEach((b, i) => drawOn(tl, b, tHa + .2 + i * .2, .6)); links.forEach((l, i) => on(tl, l, tHa + .8 + i * .2, .5));
    P3.forEach(p => p.face(tl, tHa + .5, 'content')); K.face(tl, tHa + 1.2, 'smile'); SHOW(tl, lHa, tHa + .4); sparkle(tl, svg, kc[0], kc[1] - 30, tHa + 1.4, { r: 20 });
    fadeOut(tl, [...beams, ...links], tMa - .2, .4); mom.walk(tl, tMa, 690, 1); mom.pose(tl, tMa + 1, { a1: 40, e1: 10 }, .4); K.pose(tl, tMa + 1, { a1: 40, e1: 10 }, .4);
    K.turn(tl, tMa + 1.5, 1); mom.walk(tl, tMa + 1.6, 780, 1.2); K.walk(tl, tMa + 1.6, 850, 1.2);
  };

  // ── 大人叫他读书，他跑去玩了：爸爸指着桌上的书，孩子跳起来追着球跑掉
  A.runplay10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRd = OPT(AT, s, 'read', t0 + 2), tRn = OPT(AT, s, 'run', tRd + 1.2);
    ground(svg, 60, 940, GY, { a: .34 });
    const dad = person(svg, { x: 230, y: GY, h: 222, op: 0, beard: true }); dad.face(tl, 0, 'neutral', .01);
    const K = person(svg, { x: 470, y: GY, h: 126, op: 0, kind: 'child', hair: true, f: -1 }); K.pose(tl, 0, 'sit', .01); K.face(tl, 0, 'neutral', .01);
    const dk = desk(svg, 320, 410, GY - 62, GY); hide(dk); const chK = chair(svg, K, 470, GY, -1); hide(chK);
    const bk = openBookG(svg, 365, GY - 78, .55);
    const bR = bubble(svg, 300, 96, 150, 54, 260, 140, { t: '去读书！', s: 26, c: WARM, tc: WARM });
    const ball = ballG(svg, 14), bm = mover(ball, 700, GY - 14);
    dad.show(tl, tE - .4); K.show(tl, tE - .3); on(tl, [dk, chK, bk], tE - .3, .6); dad.breathe(tl, tE, tRn + 4); K.breathe(tl, tE, tRn + 4);
    K.face(tl, t0 + .5, 'yawn'); K.to(tl, t0 + .5, .5, { head: 12 });
    dad.pose(tl, tRd, { a1: 70, e1: 10, lean: 6 }, .4); POP(tl, bR, tRd + .1); dad.talk(tl, tRd + .1, 1);
    on(tl, ball, tRn - .3, .4); K.face(tl, tRn - .2, 'grin'); K.pose(tl, tRn, 'stand', .3); K.hop(tl, tRn + .1, 12, 1); K.walk(tl, tRn + .4, 660, .9);
    UNPOP(tl, bR, tRn + .3); dad.face(tl, tRn + .4, 'angry'); dad.pose(tl, tRn + .4, { a1: 30, e1: 120, a2: 26, e2: 116 }, .4);
    bm.to(tl, tRn + 1.2, .9, { x: 930, r: 420 }, 'power1.out'); K.walk(tl, tRn + 1.3, 860, 1.1); tl.to(bm.st, { y: GY - 50, duration: .22, yoyo: true, repeat: 3, ease: 'sine.out', onUpdate: bm.draw }, tRn + 1.2);
  };

  // ════════ 第三句 ════════
  // ── 学了什么：读书、写字、演讲、修辞（一个个图标）；后来他做了主教，每个礼拜讲道，书一本本摞起来；其中一本发光——《忏悔录》，
  //    是用小时候挨着打学来的本事写成的（左上角回想挨打的那一下）
  A.skills10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tR = OPT(AT, s, 'read', t0 + .8), tW = OPT(AT, s, 'write', tR + .8), tS = OPT(AT, s, 'speech', tW + .8), tH = OPT(AT, s, 'rhet', tS + .8),
      tBi = OPT(AT, s, 'bishop', tH + 1.4), tPr = OPT(AT, s, 'preach', tBi + 1.6), tBk = OPT(AT, s, 'books', tPr + 1.4), tCf = OPT(AT, s, 'conf', tBk + 2), tBe = OPT(AT, s, 'beaten', tCf + 1.8);
    ground(svg, 40, 960, GY, { a: .34 });
    // 第一幕：小奥古斯丁和四样本事
    const S1 = mk('g', {}, svg);
    const au = person(S1, { x: 110, y: GY, h: 128, op: 0, kind: 'child', hair: true }); au.face(tl, 0, 'smile', .01);
    const XS = [290, 470, 650, 830], IY = 150;
    const ic = [openBookG(S1, XS[0], IY, 1)];
    { const g = mk('g', { opacity: 0 }, S1); mk('rect', { x: XS[1] - 36, y: IY - 28, width: 72, height: 56, rx: 4, fill: 'rgba(191,174,146,.18)', stroke: WOOD, 'stroke-width': 2.2 }, g);
      g._w = P(g, `M${XS[1] - 24},${IY - 8} q6,-8 12,0 t12,0 t12,0 M${XS[1] - 24},${IY + 10} q6,-8 12,0 t12,0`, { c: LIGHT, w: 1.8 }); P(g, `M${XS[1] + 20},${IY + 30} L${XS[1] + 46},${IY - 20}`, { c: '#d9b87c', w: 3 }); g._o = `${XS[1]} ${IY}`; ic.push(g); }
    { const g = mk('g', { opacity: 0 }, S1); const sp = person(g, { x: XS[2] - 14, y: IY + 46, h: 100 }); sp.face(tl, 0, 'talk', .01); sp.pose(tl, 0, { a1: 120, e1: -10 }, .01);
      P(g, `M${XS[2] - 40},${IY + 46} L${XS[2] + 12},${IY + 46} L${XS[2] + 12},${IY + 10} L${XS[2] - 40},${IY + 10}`, { c: SAND, w: 2.2 }); const wv = wavesG(g, XS[2] + 18, IY - 24, 1, 3); gsap.set(wv.g, { opacity: 1 }); g._wv = wv; g._sp = sp; g._o = `${XS[2]} ${IY}`; ic.push(g); }
    { const g = scrollG(S1, XS[3], IY, 76, 50); ic.push(g); }
    const L1 = ['读书', '写字', '演讲', '修辞'].map((t, i) => lab(S1, XS[i], IY + 76, t, { s: 26, c: GOLD }));
    au.show(tl, tE - .4); au.breathe(tl, tE, tBi);
    [tR, tW, tS, tH].forEach((t, i) => { popIn(tl, ic[i], t - .1); SHOW(tl, L1[i], t); });
    au.pose(tl, tR, { a1: 70, e1: 40 }, .4); au.face(tl, tW, 'happy');
    ic[2]._sp.talk(tl, tS, 1.2); pulse(tl, ic[2]._wv.ws, tS + .1, 2); sparkle(tl, S1, XS[3] + 30, IY - 30, tH + .3, { r: 18 });
    // 第二幕：主教讲道，书摞起来，《忏悔录》
    const S2 = g0(svg);
    const pul = podiumG(S2, 250, 410, GY - 58, GY);
    const bi = person(S2, { x: 330, y: GY - 58, h: 206, mitre: true }); bi.face(tl, 0, 'smile', .01); gsap.set(bi.mitre, { opacity: 0 });
    const crd = crowdG(S2, 480, 770, GY + 4, 6); gsap.set(crd, { opacity: 1 });
    const wv2 = wavesG(S2, 420, GY - 200, 1, 3); gsap.set(wv2.g, { opacity: 1 }); wv2.ws.forEach(w => gsap.set(w, { opacity: 0 }));
    const BX = 880, books = [0, 1, 2, 3, 4, 5].map(i => { const g = mk('g', { opacity: 0 }, S2), y = GY - 14 - i * 25, c = ['#d9c9a8', '#c9b48e', '#e0c8a0', '#bfae92', '#d8c090', '#cdb898'][i];
      mk('rect', { x: BX - 44 + (i % 2) * 6, y: y - 11, width: 88, height: 22, rx: 3, fill: rgba(c, .22), stroke: c, 'stroke-width': 2 }, g); P(g, `M${BX - 30 + (i % 2) * 6},${y - 11} L${BX - 30 + (i % 2) * 6},${y + 11}`, { c, w: 1.4 }); g._o = `${BX} ${y}`; return g; });
    const cf = g0(svg), cm = mover(cf, BX, GY - 14 - 6 * 25);
    glow(cf, 0, 0, 70, { a: .55, op: 1 }); mk('rect', { x: -44, y: -12, width: 88, height: 24, rx: 3, fill: rgba(GOLD, .3), stroke: '#f3d38c', 'stroke-width': 2.4 }, cf);
    const lCf = lab(svg, 690, 118, '《忏悔录》', { s: 30, c: GOLD });
    sw(tl, S1, S2, tBi - .4, .6); tl.fromTo(bi.mitre, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: .7, ease: 'bounce.out', immediateRender: false }, tBi + .3);
    bi.breathe(tl, tBi, tBe + 6); bi.pose(tl, tPr, { a1: 120, e1: -10, a2: 30, e2: 40 }, .4); bi.gesture(tl, tPr + .3, 3.4, .8); bi.talk(tl, tPr + .2, 3); pulse(tl, wv2.ws, tPr + .3, 3);
    books.forEach((g, i) => popIn(tl, g, tBk + i * .3, .4));
    on(tl, cf, tCf - .2, .5); cm.to(tl, tCf, 1, { x: 690, y: 170, sc: 1.5 }, 'power2.inOut'); SHOW(tl, lCf, tCf + .6); sparkle(tl, svg, 690, 170, tCf + 1, { r: 30 });
    // 回想：小时候挨打（左上角一个小框）
    const fb = g0(svg); mk('rect', { x: 30, y: 26, width: 210, height: 150, rx: 10, fill: 'rgba(10,10,14,.8)', stroke: SOFT, 'stroke-width': 1.6, 'stroke-dasharray': '5 5' }, fb);
    const fT = person(fb, { x: 90, y: 160, h: 100, beard: true }), fK = person(fb, { x: 176, y: 160, h: 62, kind: 'child', hair: true, f: -1 });
    fT.face(tl, 0, 'frown', .01); fT.pose(tl, 0, ROD_REST, .01); fK.face(tl, 0, 'worry', .01); const frod = rodG(fT.root, 54); fT.hold(frod, 1, 0, 0, -4, 1);
    const arr = arrowP(svg, 250, 110, 600, 160, { c: SOFT, w: 2 }), lBe = lab(svg, 135, 206, '挨着打学来的本事', { s: 20, c: SOFT });
    on(tl, fb, tBe - .2, .5); strike(tl, svg, fT, fK, tBe + .8); drawOn(tl, arr, tBe + 1.3, .7); SHOW(tl, lBe, tBe + .4);
  };

  // ── 摩西：在埃及学了一切的学问（金字塔、书卷），埃及人要他做王子（王冠）；后来一道光柱（只是光），摩西拿着杖，带着百姓出埃及
  A.moses10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPr = OPT(AT, s, 'prince', t0 + 3.4), tUs = OPT(AT, s, 'used', tPr + 2.4), tLe = OPT(AT, s, 'lead', tUs + 1);
    ground(svg, 40, 960, GY, { a: .34 });
    const pyr = pyramidG(svg, 140, GY, 230, 156), pyr2 = pyramidG(svg, 248, GY, 128, 84);   // 小金字塔挪到老师左边（原来老师站在它的线上）
    const te = person(svg, { x: 330, y: GY, h: 214, op: 0, beard: true, c: '#d9c9a8' }); te.face(tl, 0, 'talk', .01);
    const mo = person(svg, { x: 470, y: GY, h: 208, op: 0, hair: true, f: -1 }); mo.face(tl, 0, 'neutral', .01);
    const sc0 = scrollG(svg, 400, GY - 120, 50, 34), scs = [[400, 110], [480, 80], [560, 116]].map(([x, y]) => scrollG(svg, x, y, 56, 36));
    const hd = mo.headAt(), cw = crown(svg, hd[0], hd[1] - mo.HR * .85, .8), lPr = lab(svg, 610, 170, '埃及的王子', { s: 24, c: GOLD });
    const pil = g0(svg); mk('rect', { x: 832, y: 30, width: 56, height: GY - 30, rx: 28, fill: 'rgba(255,236,190,.16)' }, pil); glow(pil, 860, 120, 90, { rays: 10, a: .6, ray: .2, op: 1 }); glow(pil, 860, 280, 70, { a: .35, op: 1 });
    const stf = staffG(mo.root, 170); hide(stf);
    const ppl = [[300, 190, {}], [240, 120, { kind: 'child', hair: true }], [180, 196, { dress: true, veil: true }], [120, 184, { beard: true }], [60, 118, { kind: 'child', hair: true }]]
      .map(([x, h, o]) => person(svg, { x: x - 120, y: GY, h, op: 0, c: '#cfc6b6', ...o }));
    const lLe = lab(svg, 560, 60, '出埃及', { s: 28, c: GOLD });
    on(tl, [pyr, pyr2], tE - .4, .8); te.show(tl, tE - .3); mo.show(tl, tE - .2); on(tl, sc0, tE - .2, .5); te.breathe(tl, tE, tUs); mo.breathe(tl, tE, tLe + 6);
    te.pose(tl, t0, { a1: 80, e1: 10 }, .4); te.talk(tl, t0, 2.4); mo.nod(tl, t0 + .6, 2, 6);
    scs.forEach((g, i) => popIn(tl, g, t0 + .4 + i * .3, .5));
    popIn(tl, cw, tPr + .2, .6); SHOW(tl, lPr, tPr + .4); mo.face(tl, tPr + .3, 'content'); sparkle(tl, svg, hd[0], hd[1] - 50, tPr + .6, { r: 20 });
    fadeOut(tl, [cw, lPr, sc0, ...scs], tUs - .3, .5); te.fade(tl, tUs - .2, 0, .6); fadeOut(tl, [pyr, pyr2], tUs, 1);
    on(tl, pil, tUs, 1.2); tl.to(pil, { scaleY: 1.03, svgOrigin: `860 ${GY}`, duration: 1.4, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tUs + 1.2);
    mo.turn(tl, tUs + .3, 1); mo.face(tl, tUs + .5, 'wow'); mo.pose(tl, tUs + .6, { a1: 30, e1: 30 }, .4); on(tl, stf, tUs + .7, .5); mo.hold(stf, 1, 0, 0);
    ppl.forEach((p, i) => { p.show(tl, tLe - .2 + i * .1); p.walk(tl, tLe + .2 + i * .12, p.cur.x + 300, 2.4); p.face(tl, tLe, 'content'); });
    mo.face(tl, tLe + .2, 'content'); mo.walk(tl, tLe + .2, 660, 2.4); SHOW(tl, lLe, tLe + .3);
  };

  // ════════ 第四句 ════════
  // ── 他老实承认：不是找到了更好的事（扔下书去玩球，挠挠头）。有的孩子不听，是因为父母要他做错事
  //    （爸爸接电话：“就说爸爸出门了”；孩子：“我不能说谎”✓）——可是奥古斯丁说，我不是这样的 ✗
  A.notbetter10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'honest', t0 + 3), tSo = OPT(AT, s, 'some', tHo + 1.2), tWr = OPT(AT, s, 'wrong', tSo + 2), tRi = OPT(AT, s, 'right', tWr + 1.4), tNm = OPT(AT, s, 'notme', tRi + 1.2);
    ground(svg, 40, 960, GY, { a: .34 });
    const au = person(svg, { x: 150, y: GY, h: 126, op: 0, kind: 'child', hair: true }); au.face(tl, 0, 'neutral', .01); au.pose(tl, 0, { a1: 50, e1: 50 }, .01);
    const hb = bookG(au.root, 0, 0, 22, 28); au.hold(hb, 1, 6, -4);
    const gb = bookG(svg, 196, GY - 11, 34, 22), ball = ballG(svg, 13), bm = mover(ball, 290, GY - 13);
    const lHo = lab(svg, 200, 196, '很老实', { s: 24, c: GOLD });
    const dv = P(svg, `M420,${GY - 250} L420,${GY}`, { c: 'rgba(181,170,150,.3)', w: 1.6, dash: '6 8', op: 0 });
    const D = person(svg, { x: 590, y: GY, h: 218, op: 0, hair: true }); D.face(tl, 0, 'neutral', .01); D.pose(tl, 0, { a1: 40, e1: 130 }, .01);
    const ph = screenG(D.root, 0, 0, 24, 38); D.hold(ph, 1, 4, -8);
    const K2 = person(svg, { x: 790, y: GY, h: 128, op: 0, kind: 'child', hair: true, f: -1 }); K2.face(tl, 0, 'neutral', .01);
    const bW = bubble(svg, 610, 96, 262, 54, 606, 148, { t: '就说爸爸出门了', s: 24, c: BADL, tc: BADL });
    const bR = bubble(svg, 820, 168, 196, 54, 796, 236, { t: '我不能说谎', s: 24, c: GREEN, tc: GREEN });
    const ok = OK(svg, 900, 300, 46), lRi = lab(svg, 690, 410, '他选了对的', { s: 22, c: GREEN });
    const xx = X(svg, 300, 220, 58), lNm = lab(svg, 210, 410, '我不是这样的', { s: 24, c: BADL });
    au.show(tl, tE - .4); on(tl, [hb, ball], tE - .4, .5); au.breathe(tl, tE, tNm + 5);
    au.to(tl, t0 + .6, .4, { head: 14 }); au.face(tl, t0 + .7, 'grin'); tl.set(hb, { opacity: 0 }, t0 + 1.2); on(tl, gb, t0 + 1.2, .2);
    au.pose(tl, t0 + 1.2, { a1: 10, e1: 10 }, .3); au.walk(tl, t0 + 1.5, 250, .7); au.face(tl, t0 + 2.3, 'happy');
    tl.to(bm.st, { y: GY - 64, duration: .3, yoyo: true, repeat: 3, ease: 'sine.out', onUpdate: bm.draw }, t0 + 2.3);
    au.turn(tl, tHo - .3, -1); au.pose(tl, tHo, { a1: 150, e1: 130, head: 6 }, .4); au.face(tl, tHo, 'smile'); au.blush(tl, tHo + .2, .4); SHOW(tl, lHo, tHo + .2); au.nod(tl, tHo + .6, 1, 6);
    on(tl, dv, tSo - .3, .5); D.show(tl, tSo - .2); on(tl, ph, tSo - .2, .4); K2.show(tl, tSo - .1); D.breathe(tl, tSo, tNm + 5); K2.breathe(tl, tSo, tNm + 5);
    tl.to(ph._lit, { opacity: .3, duration: .2, yoyo: true, repeat: 7 }, tSo + .2); au.pose(tl, tSo, { a1: 20, e1: 20 }, .4);
    // 这一段念得快：爸爸的话早一点出来（“有时候……”时），孩子在“父母要他做错事”时摇头说不，“他选了对的”打勾，右边多停一会儿再暗下去
    const tW = Math.min(tSo + .9, tWr - 1.2), tK = Math.max(tW + 1.4, tWr + .2);
    D.turn(tl, tW - .4, 1); D.face(tl, tW - .1, 'grin'); POP(tl, bW, tW); D.talk(tl, tW, 1.1, 'talkh'); K2.face(tl, tW + .6, 'worry');
    UNPOP(tl, bW, tK - .1); K2.shakeBody(tl, tK, .8, .8, 4); K2.face(tl, tK + .1, 'frown'); POP(tl, bR, tK + .2); K2.talk(tl, tK + .2, 1, 'talk');
    on(tl, ok, Math.max(tRi, tK + .8), .3); SHOW(tl, lRi, Math.max(tRi + .1, tK + .9)); K2.face(tl, Math.max(tRi + .4, tK + 1.2), 'content');
    tl.to([D.outer, K2.outer, bR, ok, lRi, dv], { opacity: .25, duration: .6 }, Math.max(tNm + .9, tRi + 2));
    au.turn(tl, tNm, 1); au.face(tl, tNm, 'grin'); au.hop(tl, tNm + .2, 10, 2); tl.to(bm.st, { y: GY - 70, duration: .28, yoyo: true, repeat: 5, ease: 'sine.out', onUpdate: bm.draw }, tNm + .2);
    on(tl, xx, tNm + .7, .3); SHOW(tl, lNm, tNm + .5);
  };

  // ── 那是为什么？玩球；打架打赢了的得意；坐在地上听老人讲编出来的故事（耳朵痒、心热）；后来眼睛也好奇了：戏台、竞技场
  A.four10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFi = OPT(AT, s, 'fight', t0 + 1.2), tSt = OPT(AT, s, 'story', tFi + 2.2), tEa = OPT(AT, s, 'ear', tSt + 1.6), tEy = OPT(AT, s, 'eye', tEa + 2.2), tSh = OPT(AT, s, 'show', tEy + 1.6), tAr = OPT(AT, s, 'arena', tSh + 1.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const TX = [150, 370, 590, 820], tags = ['玩儿', '打赢的得意', '听故事', '看大人的戏'].map((t, i) => lab(svg, TX[i], 44, t, { s: 24, c: i === 3 ? COOL : WARM }));
    const K = person(svg, { x: 330, y: GY, h: 130, op: 0, kind: 'child', hair: true }); K.face(tl, 0, 'neutral', .01);
    const ball = ballG(svg, 14), bm = mover(ball, 400, GY - 14);
    const K2 = person(svg, { x: 470, y: GY, h: 124, op: 0, kind: 'child', c: '#cfc6b6', f: -1 }); K2.face(tl, 0, 'angry', .01);
    const P2 = g0(svg);
    P(P2, `M612,${GY} L618,${GY - 47} L668,${GY - 47} L674,${GY}`, { c: WOOD, w: 3 });
    const old = person(P2, { x: 640, y: GY, h: 210, beard: true, f: -1 }); old.pose(tl, 0, 'sit', .01, { a1: 60, e1: 30, head: 4 }); old.face(tl, 0, 'talk', .01);
    const bS = bubble(svg, 560, 130, 220, 100, 612, 196);
    P(bS.inner, 'M488,150 L548,150 L538,166 L498,166 Z M518,150 L518,104 L546,140 L518,140', { c: LIGHT, w: 2, fill: 'rgba(242,227,194,.12)' });
    P(bS.inner, 'M592,112 l4,10 l10,1 l-8,7 l3,10 l-9,-6 l-9,6 l3,-10 l-8,-7 l10,-1 Z', { c: '#f3d38c', w: 1.6, fill: rgba(GOLD, .3) });
    P(bS.inner, 'M626,150 q8,-12 16,0 t16,0', { c: '#a9cdea', w: 2 });
    const stg = stageG(svg, 640, GY, 210, 180), msk = masksG(svg, 640, GY - 100, 1.1), are = arenaG(svg, 780, 960, GY, 150);
    const eye = eyeG(svg, 330, 170, 1);
    K.show(tl, tE - .4); K.breathe(tl, tE, tAr + 5);
    // 玩球
    on(tl, ball, t0 - .2, .4); SHOW(tl, tags[0], t0); K.face(tl, t0, 'happy'); K.hop(tl, t0 + .1, 12, 2); tl.to(bm.st, { y: GY - 70, duration: .28, yoyo: true, repeat: 3, ease: 'sine.out', onUpdate: bm.draw }, t0 + .1);
    // 打赢了
    K2.show(tl, tFi - .3); SHOW(tl, tags[1], tFi); K.pose(tl, tFi, { a1: 84, e1: 10, a2: 70, e2: 20, lean: 10 }, .3); K2.pose(tl, tFi, { a1: 84, e1: 10, a2: 70, e2: 20, lean: 10 }, .3);
    K.shakeBody(tl, tFi + .2, .8, 1, 7); K2.shakeBody(tl, tFi + .2, .8, 1, 7);
    K2.pose(tl, tFi + 1, 'lie', .5); K2.to(tl, tFi + 1, .5, { x: 520 }); K2.face(tl, tFi + 1, 'cry');
    K.pose(tl, tFi + 1.1, 'up', .4); K.face(tl, tFi + 1.1, 'grin'); K.to(tl, tFi + 1.2, .4, { head: -18 }); sparkle(tl, svg, 330, GY - 170, tFi + 1.3, { r: 26 });
    // 听故事：耳朵痒、心热
    fadeOut(tl, ball, tSt - .4, .4); K2.fade(tl, tSt - .4, 0, .4);
    on(tl, P2, tSt - .2, .6); SHOW(tl, tags[2], tSt); old.gesture(tl, tSt + .2, 3.6, .7); old.talk(tl, tSt + .2, 3.4); POP(tl, bS, tSt + .4);
    K.pose(tl, tSt - .2, 'stand', .3); K.to(tl, tSt - .2, .3, { head: 0 }); K.walk(tl, tSt, 440, .8); K.pose(tl, tSt + .9, 'sitFloor', .5, { a1: 30, e1: 60, a2: 20, e2: 60, head: -6 }); K.face(tl, tSt + 1, 'wow');
    const kh = K.headAt({ ...K.cur }), kc = K.chestAt({ ...K.cur });
    const itch = wavesG(svg, kh[0] - 20, kh[1], -1, 3, '#f0b48c'), hrt = heartG(svg, kc[0] + 2, kc[1] + 2, 12, { fill: 'rgba(235,110,90,.5)', c: '#f08a70' });
    tl.set(itch.g, { opacity: 1 }, tEa); itch.ws.forEach(w => gsap.set(w, { opacity: 0 })); pulse(tl, itch.ws, tEa, 4); on(tl, hrt, tEa + .3, .4);
    tl.to(hrt, { scale: 1.35, svgOrigin: hrt._o, duration: .3, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tEa + .5); K.face(tl, tEa + .2, 'happy');
    // 眼睛也好奇了：戏台、竞技场
    UNPOP(tl, bS, tEy - .4); fadeOut(tl, [P2, hrt], tEy - .3, .5);
    K.pose(tl, tEy - .2, 'stand', .4); K.to(tl, tEy - .2, .4, { head: 0 }); popIn(tl, eye, tEy + .1); K.face(tl, tEy + .2, 'look');
    tl.to(eye, { scale: 1.2, svgOrigin: eye._o, duration: .4, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tEy + .7);
    on(tl, stg, tSh - .2, .6); on(tl, msk, tSh, .6); on(tl, are, tAr - .1, .7);
    SHOW(tl, tags[3], tSh); K.face(tl, tSh + .2, 'wow'); K.to(tl, tSh + .2, .5, { lean: 8 }); K.walk(tl, tAr + .2, 420, .8); K.face(tl, tAr + .4, 'wow');
  };

  // ── 阿利比乌斯（卷六第八章）：被同学一左一右硬拉进竞技场；闭着眼睛不看；全场一声欢呼，他一睁眼，就再也离不开了
  A.alypius10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDr = OPT(AT, s, 'drag', t0 + 1.4), tSh = OPT(AT, s, 'shut', tDr + 2), tRo = OPT(AT, s, 'roar', tSh + 1.4), tOp = OPT(AT, s, 'open', tRo + 1), tSt = OPT(AT, s, 'stuck', tOp + .8);
    ground(svg, 40, 960, GY, { a: .34 });
    const are = arenaG(svg, 560, 960, GY, 210);
    const crd = crowdG(svg, 600, 940, GY - 112, 7), crd2 = crowdG(svg, 620, 920, GY - 6, 6);
    const al = person(svg, { x: 170, y: GY, h: 206, op: 0, hair: true }); al.face(tl, 0, 'neutral', .01);
    const f1 = person(svg, { x: 80, y: GY, h: 210, op: 0, c: '#cfc6b6', beard: true }), f2 = person(svg, { x: 270, y: GY, h: 210, op: 0, c: '#cfc6b6', f: -1 });
    const lAl = lab(svg, 170, 410, '阿利比乌斯', { s: 22, c: WARM });
    const lSt = lab(svg, 560, 60, '再也离不开了', { s: 26, c: BADL });
    const lines = [0, 1, 2].map(i => P(svg, `M${446},${GY - 182 + i * 8} Q${600},${GY - 216 + i * 14} ${740 + i * 50},${GY - 150 + i * 18}`, { c: BADL, w: 2, dash: '5 6', op: 0 }));
    on(tl, [are, crd, crd2], tE - .4, .8); al.show(tl, tE - .3); f1.show(tl, tE - .2); f2.show(tl, tE - .1); [al, f1, f2].forEach(p => p.breathe(tl, tE, tSt + 5));
    f1.face(tl, 0, 'grin', .01); f2.face(tl, 0, 'grin', .01); SHOW(tl, lAl, t0 + .2);
    // 硬拉进去
    f2.turn(tl, tDr - .3, 1); f1.pose(tl, tDr, { a1: 70, e1: 10 }, .3); f2.pose(tl, tDr, { a1: -60, e1: -10 }, .3); al.pose(tl, tDr, { a1: 40, e1: 10, a2: -40, e2: 10, lean: -12 }, .3); al.face(tl, tDr, 'worry');
    fadeOut(tl, lAl, tDr, .3); [f1, al, f2].forEach((p, i) => p.walk(tl, tDr + .3, [330, 420, 505][i], 1.4, { amp: .8 }));   // 停在看台前面（不叠在看台的线上）
    // 闭着眼睛
    al.pose(tl, tSh - .2, { a1: 10, e1: 10, a2: -6, e2: 10, lean: 0, head: 16 }, .4); al.face(tl, tSh, 'sleep'); f1.pose(tl, tSh, 'relax', .4); f2.pose(tl, tSh, 'relax', .4);
    f2.walk(tl, tSh + .1, 620, 1.3, { amp: .8 }); f2.fade(tl, tSh + .5, 0, .9);   // 右边那个同学先进去找座位（不挡阿利比乌斯看场子的视线）
    // 一声欢呼
    tl.to([crd, crd2], { y: -10, duration: .18, yoyo: true, repeat: 5, ease: 'sine.out' }, tRo); haha(tl, svg, 780, GY - 200, tRo, 1.8, { words: ['哇——', '好！'], s: 26, c: GOLD });
    f1.pose(tl, tRo, 'up', .3); f1.face(tl, tRo, 'laugh'); al.shakeBody(tl, tRo, .5, .8, 8);
    // 睁眼 → 离不开
    al.face(tl, tOp, 'wow'); al.to(tl, tOp, .3, { head: -8 }); al.turn(tl, tOp + .2, 1); sparkle(tl, svg, 560, GY - 190, tOp + .2, { r: 20 });
    al.to(tl, tSt, .6, { lean: 14 }); al.pose(tl, tSt, { a1: 60, e1: 40, a2: 50, e2: 50 }, .5); al.face(tl, tSt + .4, 'grin'); lines.forEach((l, i) => on(tl, l, tSt + .3 + i * .15, .5)); SHOW(tl, lSt, tSt + .4);
  };

  // ── 打架赢了的得意：操场上两个孩子扭在一起，赢的那个站起来拍拍土、下巴抬得高高的，好像全世界都在看他；
  //    大人也一样：会议上、网上吵，吵赢了，下巴也抬得一样高
  A.proud10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWr = OPT(AT, s, 'wrestle', t0 + 2), tSt = OPT(AT, s, 'stand', tWr + 1.4), tDu = OPT(AT, s, 'dust', tSt + 1.2), tCh = OPT(AT, s, 'chin', tDu + 1.2), tWo = OPT(AT, s, 'world', tCh + 1.4),
      tAd = OPT(AT, s, 'adults', tWo + 1.8), tMe = OPT(AT, s, 'meet', tAd + 2.4), tNe = OPT(AT, s, 'net', tMe + 1), tWi = OPT(AT, s, 'win', tNe + 1.2), tSa = OPT(AT, s, 'same', tWi + 1);
    ground(svg, 40, 960, GY, { a: .34 });
    const PG = mk('g', {}, svg);
    const swing = mk('g', { opacity: 0 }, PG); P(swing, `M80,${GY} L110,${GY - 170} L170,${GY - 170} L200,${GY} M140,${GY - 170} L140,${GY - 80} M124,${GY - 80} L156,${GY - 80}`, { c: WOOD, w: 3 });
    const A1 = person(PG, { x: 440, y: GY, h: 128, op: 0, kind: 'child', hair: true }), B1 = person(PG, { x: 530, y: GY, h: 126, op: 0, kind: 'child', c: '#cfc6b6', f: -1 });
    A1.face(tl, 0, 'angry', .01); B1.face(tl, 0, 'angry', .01);
    const eyes = [[300, 90], [380, 60], [600, 64], [680, 96], [250, 170], [730, 176], [470, 40]].map(([x, y]) => eyeG(PG, x, y, .5));
    const dust = [0, 1, 2, 3].map(i => mk('circle', { cx: 0, cy: 0, r: 5 + i % 2 * 2, fill: 'rgba(205,191,163,.35)', opacity: 0 }, PG));
    // 大人：会议桌、网上
    const AG = g0(svg);
    table(AG, 260, 520, GY - 86, GY);
    const m1 = person(AG, { x: 220, y: GY, h: 214, beard: true }), m2 = person(AG, { x: 560, y: GY, h: 210, f: -1, hair: true });
    m1.face(tl, 0, 'talkf', .01); m2.face(tl, 0, 'talkf', .01);
    const sA = bubble(AG, 180, 96, 120, 52, 228, 140, { t: '不对！', s: 24, c: BADL, tc: BADL, kind: 'shout' }), sB = bubble(AG, 620, 96, 120, 52, 566, 140, { t: '你错了！', s: 22, c: COOL, tc: COOL, kind: 'shout' });
    const scr = screenG(AG, 820, 210, 170, 230, { lit: '#9fc6ff' });
    const chats = [0, 1, 2, 3].map(i => { const g = mk('g', { opacity: 0 }, AG), y = 130 + i * 46, left = i % 2 === 0, x = left ? 770 : 870;
      mk('rect', { x: x - 44, y: y - 14, width: 88, height: 30, rx: 10, fill: left ? 'rgba(240,180,160,.22)' : 'rgba(160,200,240,.22)', stroke: left ? BADL : COOL, 'stroke-width': 1.6 }, g);
      P(g, `M${x - 30},${y} L${x + 18},${y}`, { c: left ? BADL : COOL, w: 2 }); return g; });
    const lSa = lab(svg, 500, 412, '那种得意，是一样的', { s: 24, c: GOLD });
    on(tl, swing, tE - .4, .6); A1.show(tl, tE - .3); B1.show(tl, tE - .2); A1.breathe(tl, tE, tAd); B1.breathe(tl, tE, tAd);
    // 扭在一起
    A1.walk(tl, tWr - .4, 470, .4); B1.walk(tl, tWr - .4, 505, .4);
    A1.pose(tl, tWr, { a1: 80, e1: 30, a2: 60, e2: 40, lean: 16 }, .3); B1.pose(tl, tWr, { a1: 80, e1: 30, a2: 60, e2: 40, lean: 16 }, .3);
    A1.shakeBody(tl, tWr + .2, 1.2, 1.2, 7); B1.shakeBody(tl, tWr + .2, 1.2, 1.2, 7);
    // 赢的站起来，输的倒在地上
    B1.pose(tl, tSt, 'lie', .5); B1.to(tl, tSt, .5, { x: 600 }); B1.face(tl, tSt, 'cry');
    A1.pose(tl, tSt + .2, 'stand', .4); A1.face(tl, tSt + .3, 'smile');
    A1.pose(tl, tDu, { a1: 30, e1: 70, a2: 20, e2: 70, lean: 6 }, .25);
    for (let k = 0; k < 3; k++) { A1.to(tl, tDu + .3 + k * .32, .14, { e1: 40, e2: 40 }); A1.to(tl, tDu + .44 + k * .32, .14, { e1: 70, e2: 70 }); }
    dust.forEach((d, i) => { const x0 = 470 + (i - 1.5) * 16, y0 = GY - 60; tl.fromTo(d, { attr: { cx: x0, cy: y0 }, opacity: .8 }, { attr: { cx: x0 + (i - 1.5) * 24, cy: y0 - 30 }, opacity: 0, duration: .8, immediateRender: false }, tDu + .3 + i * .15); });
    A1.pose(tl, tCh, { a1: 20, e1: 100, a2: 16, e2: 104, lean: -6 }, .4); A1.to(tl, tCh, .5, { head: -26 }); A1.face(tl, tCh + .1, 'content');
    eyes.forEach((e, i) => popIn(tl, e, tWo + i * .1, .4)); sparkle(tl, svg, 470, GY - 160, tWo + .3, { r: 26 });
    // 大人
    sw(tl, PG, AG, tAd - .3, .6);
    m1.pose(tl, tMe, { a1: 96, e1: 0, lean: 8 }, .3); m2.pose(tl, tMe + .1, { a1: 100, e1: -4, lean: 8 }, .3);
    POP(tl, sA, tMe); m1.talk(tl, tMe, 1, 'talkf'); POP(tl, sB, tMe + .5); m2.talk(tl, tMe + .5, 1, 'talkf');
    on(tl, scr, tNe - .2, .5); chats.forEach((c, i) => tl.fromTo(c, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .3, immediateRender: false }, tNe + i * .25));
    UNPOP(tl, sA, tWi - .2); UNPOP(tl, sB, tWi - .2); m2.pose(tl, tWi, 'shrug', .4); m2.face(tl, tWi, 'sad');
    m1.pose(tl, tWi, { a1: 20, e1: 100, a2: 16, e2: 104, lean: -6 }, .4); m1.to(tl, tWi, .5, { head: -26 }); m1.face(tl, tWi + .1, 'content'); sparkle(tl, svg, 220, GY - 230, tWi + .3, { r: 24 });
    SHOW(tl, lSa, tSa + .2);
  };

  // ── 手机里的短视频一个接一个，越刷越快，窗外天黑了，眼睛越看越饿；想放下，手又举起来——停不下来了
  A.scroll10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSh = OPT(AT, s, 'short', t0 + 2), tNx = OPT(AT, s, 'next', tSh + 1.2), tSw = OPT(AT, s, 'swipe', tNx + 1.2), tHu = OPT(AT, s, 'hungry', tSw + 1.4), tNb = OPT(AT, s, 'notbetter', tHu + 1.6), tCa = OPT(AT, s, 'cant', tNb + 1.6);
    ground(svg, 60, 560, GY, { a: .34 });
    const win = winMoon(svg, 150, 110, 130, 100), sun = g0(svg); mk('circle', { cx: 150, cy: 110, r: 26, fill: 'rgba(255,220,140,.3)', stroke: '#ffd890', 'stroke-width': 2 }, sun); mk('rect', { x: 85, y: 60, width: 130, height: 100, rx: 4, fill: 'none', stroke: WOOD, 'stroke-width': 2.6 }, sun);
    const sofa = sofaG(svg, 250, 470, GY - 47, GY);
    const D = person(svg, { x: 360, y: GY, h: 210, op: 0, hair: true }); D.pose(tl, 0, 'sit', .01, { a1: 50, e1: 80, head: 18 }); D.face(tl, 0, 'smile', .01);
    const ph = screenG(D.root, 0, 0, 30, 46); D.hold(ph, 1, 8, -10);
    const PX = 760, PY = 210, PW = 170, PH = 300;
    const frame = g0(svg); mk('rect', { x: PX - PW / 2, y: PY - PH / 2, width: PW, height: PH, rx: 18, fill: 'rgba(14,16,24,.95)', stroke: '#cfd8e8', 'stroke-width': 2.6 }, frame);
    const cid = 'clp' + svg._uid + '_17', cp = mk('clipPath', { id: cid }, svg.querySelector('defs')); mk('rect', { x: PX - PW / 2 + 10, y: PY - PH / 2 + 14, width: PW - 20, height: PH - 28, rx: 8 }, cp);
    const view = mk('g', { 'clip-path': `url(#${cid})` }, frame), CH = 112, cards = cardsG(view, PX, PY - PH / 2 + 18, PW - 34, CH, 17);   // 最后滚到第 13 张，下面还要有卡片（刷不完）
    const fing = mk('g', { opacity: 0 }, svg), fm = mover(fing, PX + 40, PY + 90); mk('path', { d: 'M0,0 L0,-34 Q0,-42 7,-42 Q14,-42 14,-34 L14,-8 Q26,-10 28,0 L28,24 Q20,40 4,40 Q-10,36 -12,18 Z', fill: 'rgba(241,232,214,.18)', stroke: LIGHT, 'stroke-width': 2 }, fing);
    const ck = clockG(svg, 560, 70, 26);
    on(tl, [sun, sofa], tE - .4, .6); D.show(tl, tE - .3); on(tl, ph, tE - .3, .4); D.breathe(tl, tE, tCa + 5);
    tl.to(ph._lit, { opacity: .35, duration: .25, yoyo: true, repeat: 61 }, tE);
    on(tl, frame, tSh - .2, .6); D.face(tl, tSh, 'grin');
    // 一个接一个，越刷越快
    let t = tNx, k = 0; const step = CH + 8;
    [1, 1, .8, .6, .45, .35, .3, .25, .22, .2, .2].forEach((d, i) => { if (k >= 12) return; k++; tl.to(cards.g, { y: -k * step, duration: Math.min(.35, d * .6), ease: 'power2.inOut' }, t); t += d; });
    on(tl, fing, tNx - .1, .3); for (let i = 0; i < 8; i++) { fm.to(tl, tNx + i * .7, .25, { y: PY + 30 }, 'power2.out'); fm.set(tl, tNx + i * .7 + .3, { y: PY + 90 }); }
    // 天黑了，钟转
    fadeOut(tl, sun, tSw, .8); on(tl, win, tSw + .2, 1); on(tl, ck.g, tSw, .4); tl.to(ck.hand, { rotation: 720, svgOrigin: ck.o, duration: 3, ease: 'none' }, tSw + .2);
    D.face(tl, tSw + .4, 'wow');
    // 眼睛越看越饿
    D.face(tl, tHu, 'tired'); D.to(tl, tHu, .5, { head: 26, lean: 8 });
    // 想放下，手又举起来
    D.pose(tl, tCa, { a1: 12, e1: 20, head: 6 }, .5); D.face(tl, tCa, 'neutral'); D.pose(tl, tCa + .9, { a1: 50, e1: 80, head: 22 }, .3); D.face(tl, tCa + 1, 'tired');
    tl.to(cards.g, { y: -13 * step, duration: .3 }, tCa + 1.2);
  };

  // ════════ 第五句 ════════
  // ── 古罗马的有钱人：出一大笔钱（钱币飞过去）办一场表演，全城的人来看，记住他的名字（戴上月桂冠）；
  //    他想着儿子将来也这么风光（想法泡泡）；可是儿子溜去看戏，他宁愿打儿子一顿
  A.sponsor10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSh = OPT(AT, s, 'show', t0 + 1.6), tCi = OPT(AT, s, 'city', tSh + 1.2), tNa = OPT(AT, s, 'name', tCi + 2), tFa = OPT(AT, s, 'fame', tNa + 1.6),
      tSo = OPT(AT, s, 'son', tFa + 1.6), tGl = OPT(AT, s, 'glory', tSo + 1.6), tSn = OPT(AT, s, 'sneak', tGl + 2.4), tBe = OPT(AT, s, 'beat', tSn + 2.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const rich = person(svg, { x: 140, y: GY, h: 226, op: 0, beard: true, dress: '#e8d8b8' }); rich.face(tl, 0, 'smile', .01);
    const pu = purseG(rich.root, 0, 0, .8); rich.hold(pu, 1, 8, 0);
    const coins = [0, 1, 2, 3, 4].map(i => { const g = coinG(svg, 0, 0, 7); return { g, m: mover(g, 190, GY - 120) }; });
    const stg = stageG(svg, 640, GY, 280, 210), act = [600, 680].map((x, i) => person(svg, { x, y: GY - 40, h: 120, op: 0, f: i ? -1 : 1, c: '#e8c8a0', dress: i ? '#d98a7a' : false }));
    const crd = crowdG(svg, 430, 860, GY + 6, 8);
    const hd = rich.headAt(), HR = rich.HR, laurel = mk('g', { opacity: 0 }, rich.headG);   // 月桂冠画在头上（跟着头转）
    [-1, 1].forEach(k => { P(laurel, `M0,${-HR * .2} Q${k * HR * 1.4},${-HR * .6} ${k * HR * .6},${-HR * 1.5}`, { c: GREEN, w: 2.4 });
      for (let i = 0; i < 4; i++) { const f = .2 + i * .22, lx = k * HR * (1.25 - Math.abs(f - .5) * 1.2), ly = -HR * (.25 + f * 1.15); mk('ellipse', { cx: lx, cy: ly, rx: 6, ry: 3, fill: 'rgba(159,211,154,.4)', stroke: GREEN, 'stroke-width': 1.2, transform: `rotate(${k * 40} ${lx} ${ly})` }, laurel); } });
    const lFa = lab(svg, 140, 96, '声望 ↑', { s: 26, c: GOLD });
    const son = person(svg, { x: 250, y: GY, h: 124, op: 0, kind: 'child', hair: true }); son.face(tl, 0, 'smile', .01);
    const th = bubble(svg, 330, 112, 230, 120, 200, 168, { kind: 'think' });
    P(th.inner, `M260,140 L400,140 M270,140 L270,160 M390,140 L390,160`, { c: SAND, w: 2.4 });
    const tp = person(th.inner, { x: 330, y: 140, h: 76, hair: true }); tp.pose(tl, 0, 'up', .01); tp.face(tl, 0, 'laugh', .01);
    [[290, 88], [372, 84], [330, 70]].forEach(([x, y]) => P(th.inner, `M${x},${y - 6} L${x + 2},${y - 2} L${x + 6},${y} L${x + 2},${y + 2} L${x},${y + 6} L${x - 2},${y + 2} L${x - 6},${y} L${x - 2},${y - 2} Z`, { c: '#f3d38c', w: 1.4, fill: rgba(GOLD, .4) }));
    const rod = rodG(rich.root, 110); rich.hold(rod, 2, 0, 0, -4, 2); hide(rod);
    rich.show(tl, tE - .4); on(tl, pu, tE - .4, .5); rich.breathe(tl, tE, tBe + 5);
    // 出钱办戏
    rich.pose(tl, t0, { a1: 70, e1: 20 }, .4); coins.forEach((c, i) => { tl.set(c.g, { opacity: 1 }, t0 + .4 + i * .25); c.m.to(tl, t0 + .4 + i * .25, .8, { x: 600 + i * 12, y: GY - 60, r: 360 }, 'power1.inOut'); tl.to(c.g, { opacity: 0, duration: .2 }, t0 + 1.2 + i * .25); });
    on(tl, stg, tSh - .2, .7); act.forEach((p, i) => { p.show(tl, tSh + .2 + i * .1); p.pose(tl, tSh + .5, i ? 'open' : 'up', .4); p.hop(tl, tSh + .8 + i * .2, 10, 3); p.face(tl, tSh + .5, 'laugh'); });
    on(tl, crd, tCi, .6); tl.to(crd, { y: -8, duration: .2, yoyo: true, repeat: 7, ease: 'sine.out' }, tNa); haha(tl, svg, 640, GY - 120, tNa, 1.8, { words: ['好！', '好！'], s: 24, c: GOLD });
    rich.pose(tl, tFa, { a1: 20, e1: 100, a2: 16, e2: 104, lean: -6 }, .4); rich.to(tl, tFa, .5, { head: -20 }); rich.face(tl, tFa + .1, 'content'); on(tl, laurel, tFa + .2, .5); SHOW(tl, lFa, tFa + .3); sparkle(tl, svg, hd[0], hd[1] - 40, tFa + .5, { r: 22 });
    // 儿子；将来也这么风光
    fadeOut(tl, lFa, tSo - .2, .3); son.show(tl, tSo - .1); son.breathe(tl, tSo, tBe + 5); rich.to(tl, tSo + .2, .4, { head: 10 }); rich.face(tl, tSo + .3, 'smile');
    POP(tl, th, tGl); sparkle(tl, th.inner, 330, 90, tGl + .5, { r: 16 }); UNPOP(tl, th, tSn - .2);
    // 溜去看戏 → 挨打
    son.face(tl, tSn, 'grin'); son.walk(tl, tSn, 470, 1.4); son.to(tl, tSn + 1.4, .4, { lean: 8 }); fadeOut(tl, laurel, tSn, .4);
    rich.face(tl, tSn + 1, 'angry'); rich.to(tl, tSn + 1, .3, { head: 0, lean: 0 }); rich.pose(tl, tBe - 1.4, ROD_REST, .3); on(tl, rod, tBe - 1.3, .3);
    rich.walk(tl, tBe - 1.2, 300, .7); son.turn(tl, tBe - .6, -1); son.face(tl, tBe - .5, 'worry'); son.to(tl, tBe - .6, .3, { lean: 0 });
    strike(tl, svg, rich, son, tBe + .3);
  };

  // ── 今天：父母想着孩子将来当明星，被很多人看见（想法泡泡里聚光灯、闪光灯）；可是孩子现在多看一会儿电视，就要挨打
  A.tvstar10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSe = OPT(AT, s, 'seen', t0 + 1.8), tTv = OPT(AT, s, 'tv', tSe + 1.2), tHi = OPT(AT, s, 'hit', tTv + 2);
    ground(svg, 40, 960, GY, { a: .34 });
    const dad = person(svg, { x: 120, y: GY, h: 220, op: 0, beard: true }), mom = person(svg, { x: 210, y: GY, h: 206, op: 0, dress: true, veil: true });
    const th = bubble(svg, 360, 116, 300, 150, 230, 190, { kind: 'think' });
    P(th.inner, 'M270,170 L450,170', { c: SAND, w: 2.6 });
    [[220, 40, 330, 170], [500, 40, 390, 170]].forEach(([x0, y0, x1, y1]) => mk('path', { d: `M${x0},${y0} L${x1 - 30},${y1} L${x1 + 30},${y1} Z`, fill: 'rgba(255,236,190,.14)' }, th.inner));
    const star = person(th.inner, { x: 360, y: 170, h: 80, kind: 'child', hair: true }); star.pose(tl, 0, 'up', .01); star.face(tl, 0, 'laugh', .01);
    const eyes = [[262, 120], [458, 120], [300, 70], [420, 66]].map(([x, y]) => eyeG(th.inner, x, y, .4));
    const sofa = sofaG(svg, 520, 680, GY - 30, GY), tv = screenG(svg, 860, GY - 110, 130, 86, { lit: '#9fc6ff' });
    P(svg, `M860,${GY - 67} L860,${GY} M826,${GY} L894,${GY}`, { c: WOOD, w: 3, op: 0 }).classList.add('tvst');
    const kid = person(svg, { x: 600, y: GY, h: 124, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sitFloor', .01, { a1: 30, e1: 40, head: -4 }); kid.face(tl, 0, 'grin', .01);
    const tvst = svg.querySelector('.tvst');
    const rod = rodG(dad.root, 110); dad.hold(rod, 1, 0, 0, -4, 1); hide(rod);
    dad.show(tl, tE - .4); mom.show(tl, tE - .3); dad.breathe(tl, tE, tHi + 4); mom.breathe(tl, tE, tHi + 4); dad.face(tl, 0, 'smile', .01); mom.face(tl, 0, 'smile', .01);
    POP(tl, th, t0); dad.face(tl, t0 + .3, 'happy'); mom.pose(tl, t0 + .3, { a1: 30, e1: 120, a2: 20, e2: 120 }, .4);
    eyes.forEach((e, i) => popIn(tl, e, tSe + i * .12, .4)); [0, 1, 2].forEach(i => sparkle(tl, th.inner, [290, 430, 360][i], [150, 150, 60][i], tSe + .3 + i * .25, { r: 14 }));
    UNPOP(tl, th, tTv - .2); on(tl, [sofa, tv, tvst], tTv - .2, .5); kid.show(tl, tTv - .1); kid.breathe(tl, tTv, tHi + 4); tl.to(tv._lit, { opacity: .4, duration: .3, yoyo: true, repeat: 13 }, tTv);
    dad.face(tl, tTv + .5, 'angry'); dad.pose(tl, tTv + .4, ROD_REST, .3); on(tl, rod, tTv + .5, .3); dad.walk(tl, tTv + .7, 420, 1.1); mom.face(tl, tTv + .6, 'worry');
    kid.pose(tl, tHi - .7, 'stand', .3); kid.turn(tl, tHi - .5, -1); kid.face(tl, tHi - .4, 'worry');
    strike(tl, svg, dad, kid, tHi + .4);
  };

  // ════════ 第六句 ════════
  // ── 这一切乱糟糟的：贪玩的孩子、爱笑的父母、嫉妒的老师、爱面子的有钱人；他没有说“你看他们多可笑”（✗），
  //    他说：请你用慈爱的心看看——一片温暖的光罩住所有的人
  A.lookall10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 372, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKi = OPT(AT, s, 'kid', t0 + 1.4), tPa = OPT(AT, s, 'parents', tKi + 1), tTe = OPT(AT, s, 'teacher', tPa + 1), tRi = OPT(AT, s, 'rich', tTe + 1), tMo = OPT(AT, s, 'mock', tRi + 1.6), tLo = OPT(AT, s, 'love', tMo + 2);
    const wash = mk('ellipse', { cx: 500, cy: 200, rx: 430, ry: 196, opacity: 0,   // 慈爱的光：整个落在画面里面（边缘是柔的，不会被画框切出直边）
      fill: window.AH.grad(svg.querySelector('defs'), 'law' + svg._uid, 'radialGradient', { gradientUnits: 'objectBoundingBox', cx: .5, cy: .42, r: .5 }, [[0, '#fff3cf', .34], [.45, '#ffe2a0', .17], [1, '#ffe2a0', 0]]) }, svg);
    ground(svg, 40, 960, GY, { a: .34 });
    const kid = person(svg, { x: 110, y: GY, h: 122, op: 0, kind: 'child', hair: true }), ball = ballG(svg, 12), bm = mover(ball, 160, GY - 12);
    const pa = [[250, { beard: true }], [330, { dress: true, veil: true }]].map(([x, o]) => person(svg, { x, y: GY, h: 210, op: 0, ...o }));
    const te = person(svg, { x: 540, y: GY, h: 216, op: 0, hair: true }), cw = crown(svg, 630, GY - 82, .8), ped = P(svg, `M610,${GY} L616,${GY - 80} L644,${GY - 80} L650,${GY}`, { c: SAND, w: 2.4, op: 0 });
    const ri = person(svg, { x: 820, y: GY, h: 224, op: 0, beard: true, dress: '#e8d8b8', f: -1 }), pu = purseG(ri.root, 0, 0, .7); ri.hold(pu, 1, 6, 0);
    const G = [[kid, ball], [...pa], [te, cw, ped], [ri, pu]], X0 = [110, 290, 570, 820];
    const L = ['贪玩的孩子', '爱笑的父母', '嫉妒的老师', '爱面子的有钱人'].map((t, i) => lab(svg, X0[i], 404, t, { s: 20, c: WARM }));
    const mb = bubble(svg, 500, 80, 250, 56, 500, 130, { t: '你看他们多可笑', s: 24, c: SOFT, tc: SOFT }), xx = X(svg, 500, 100, 70);
    const outs = g => g.map(e => e.outer || e);
    kid.face(tl, 0, 'grin', .01); pa.forEach(p => p.face(tl, 0, 'laugh', .01)); te.face(tl, 0, 'frown', .01); te.pose(tl, 0, 'cross', .01); ri.face(tl, 0, 'content', .01); ri.pose(tl, 0, { a1: 20, e1: 100, a2: 16, e2: 104, lean: -6, head: -16 }, .01);
    // 一开始就是暗的（不先亮一下再暗），念到哪一种人，哪一组亮起来
    G.forEach((g, i) => g.forEach(e => e.fade ? e.fade(tl, tE - .4 + i * .1, .38, .6) : tl.to(e, { opacity: .38, duration: .6 }, tE - .4 + i * .1)));
    [tKi, tPa, tTe, tRi].forEach((t, i) => { tl.to(outs(G[i]), { opacity: 1, duration: .4 }, t); SHOW(tl, L[i], t + .1); });
    kid.hop(tl, tKi + .1, 10, 2); tl.to(bm.st, { y: GY - 60, duration: .26, yoyo: true, repeat: 3, ease: 'sine.out', onUpdate: bm.draw }, tKi + .1);
    pa.forEach(p => p.shakeBody(tl, tPa + .2, 1.2, .6, 6)); haha(tl, svg, 290, GY - 240, tPa + .2, 1.4, { words: ['哈', '哈'], s: 22, c: SOFT });
    te.to(tl, tTe + .1, .4, { head: 12 }); te.face(tl, tTe + .2, 'angry'); sparkle(tl, svg, 630, GY - 110, tTe + .3, { r: 14 });
    ri.to(tl, tRi + .1, .4, { head: -24 }); sparkle(tl, svg, 820, GY - 230, tRi + .3, { r: 16 });
    POP(tl, mb, tMo); on(tl, xx, tMo + 1.2, .3); UNPOP(tl, mb, tLo - .3); fadeOut(tl, xx, tLo - .3, .3);
    on(tl, wash, tLo, 1.6); [kid, ...pa, te, ri].forEach((p, i) => p.face(tl, tLo + .8 + i * .1, 'content')); te.pose(tl, tLo + .8, 'relax', .6);
    hearts(tl, svg, 500, 150, tLo + 1, 3, { c: '#f3c08c', s: 12 });
  };

  // ── 罗马书十章：得救 ← 求告 ← 信 ← 听见 ← 传道，从右往左一节一节接上
  A.chain10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 356, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBe = OPT(AT, s, 'believe', t0 + 3), tHe = OPT(AT, s, 'hear', tBe + 2), tPr = OPT(AT, s, 'preach', tHe + 1.8);
    ground(svg, 40, 960, GY, { a: .3 });
    const NX = [880, 690, 500, 310, 120];
    const lt = glow(svg, NX[0], 200, 90, { rays: 10, a: .6, ray: .2 });
    const sav = person(svg, { x: NX[0], y: GY, h: 170, op: 0 }); sav.pose(tl, 0, 'up', .01); sav.face(tl, 0, 'happy', .01);
    const cal = person(svg, { x: NX[1], y: GY, h: 170, op: 0, f: 1 }); cal.pose(tl, 0, 'kneelUp', .01); cal.face(tl, 0, 'talk', .01);
    const hb = heartGold(svg, NX[2], 250, 30);
    const hea = person(svg, { x: NX[3], y: GY, h: 170, op: 0, f: -1 }); hea.pose(tl, 0, { a1: 150, e1: 150, a2: 10, e2: 20 }, .01); hea.face(tl, 0, 'look', .01);
    const pre = person(svg, { x: NX[4], y: GY, h: 176, op: 0, beard: true }); pre.pose(tl, 0, { a1: 70, e1: 40, a2: 110, e2: -10 }, .01); pre.face(tl, 0, 'talk', .01);
    const bk = openBookG(svg, NX[4] + 30, GY - 104, .5), wv = wavesG(svg, NX[4] + 60, GY - 150, 1, 3);
    const L = ['得救', '求告', '信', '听见', '传道'].map((t, i) => lab(svg, NX[i], 396, t, { s: 26, c: i ? WARM : GOLD }));
    const ar = [0, 1, 2, 3].map(i => arrowP(svg, NX[i + 1] + 58, 200, NX[i] - 58, 200, { c: GOLD, w: 2.4 }));
    const tCa = OPT(AT, s, 'call', tE + .2), tSa = OPT(AT, s, 'save', tCa + 1);   // 标签等念到那两个词再出来
    on(tl, lt, tE - .4, 1); sav.show(tl, tE - .3); cal.show(tl, tE - .2); SHOW(tl, L[1], tCa); SHOW(tl, L[0], tSa); sav.breathe(tl, tE, tPr + 6); cal.breathe(tl, tE, tPr + 6);
    drawOn(tl, ar[0], tSa - .2, .6); cal.talk(tl, t0 + .2, 1.4);
    popIn(tl, hb, tBe); SHOW(tl, L[2], tBe + .1); drawOn(tl, ar[1], tBe + .5, .6); sparkle(tl, svg, NX[2], 230, tBe + .4, { r: 18 });
    hea.show(tl, tHe - .1); SHOW(tl, L[3], tHe + .1); drawOn(tl, ar[2], tHe + .5, .6); hea.nod(tl, tHe + .6, 2, 6);
    pre.show(tl, tPr - .1); on(tl, [bk, wv.g], tPr, .4); SHOW(tl, L[4], tPr + .1); pre.talk(tl, tPr + .2, 2); pulse(tl, wv.ws, tPr + .3, 3); drawOn(tl, ar[3], tPr + .5, .6);
  };

  // ── 有效的呼召：光先一圈一圈地呼召（① 神先呼召），那个人才转过身来，跪下求告（② 人求告）
  A.call10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s), LX = 200, LY = 130;
    const t0 = AT(s.at), tSe = OPT(AT, s, 'seek', t0 + 2), tFi = OPT(AT, s, 'first', tSe + 1.6);
    ground(svg, 330, 960, GY, { a: .34 });
    const light = glow(svg, LX, LY, 100, { rays: 12, a: .7, ray: .2 });
    const rings = [0, 1, 2, 3, 4, 5].map(() => mk('circle', { cx: LX, cy: LY, r: 60, fill: 'none', stroke: '#f3d38c', 'stroke-width': 2.4, opacity: 0 }, svg));
    const p = person(svg, { x: 700, y: GY, h: 212, op: 0 }); p.face(tl, 0, 'neutral', .01);
    const bP = bubble(svg, 560, 150, 120, 54, 640, 196, { t: '主啊', s: 26, c: WARM, tc: WARM });
    const l2 = lab(svg, 700, 412, '② 人求告', { s: 24, c: WARM }), l1 = lab(svg, LX + 30, 300, '① 神先呼召', { s: 26, c: GOLD });
    on(tl, light, tE - .4, 1); p.show(tl, tE - .3); p.breathe(tl, tE, tFi + 5);
    const T1 = tFi + 3; for (let t = tE, i = 0; t < T1; t += .9, i++) { const c = rings[i % rings.length];
      tl.fromTo(c, { attr: { r: 60 }, opacity: .85 }, { attr: { r: 620 }, opacity: 0, duration: 2.6, ease: 'none', immediateRender: false }, t); }
    p.to(tl, tE + .8, .5, { head: 10 }); p.face(tl, tE + 1, 'look');
    p.turn(tl, tSe - .4, -1); p.face(tl, tSe - .2, 'wow'); p.pose(tl, tSe, 'kneelUp', .6); POP(tl, bP, tSe + .4); p.talk(tl, tSe + .4, 1); SHOW(tl, l2, tSe + .3);
    SHOW(tl, l1, tFi + .1); tl.to(light, { scale: 1.2, svgOrigin: `${LX} ${LY}`, duration: .8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tFi); p.face(tl, tFi + .6, 'content');
  };

  // ── 主教奥古斯丁在桌前写字，想起从前的自己（想法泡泡里：年轻人背着光走开）；母亲莫尼卡跪着流泪祷告，日历一页页翻过去；后面几卷会读到
  A.monica10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOn = OPT(AT, s, 'once', t0 + 1.6), tMo = OPT(AT, s, 'mom', tOn + 2.6), tTe = OPT(AT, s, 'tears', tMo + 1.4), tLa = OPT(AT, s, 'later', tTe + 2.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const au = person(svg, { x: 130, y: GY, h: 212, op: 0, mitre: true }); au.pose(tl, 0, 'sit', .01, { a1: 60, e1: 30, a2: 52, e2: 40, head: 20, lean: 6 }); au.face(tl, 0, 'neutral', .01);
    const dk = desk(svg, 170, 280, GY - 72, GY); hide(dk); const ch = chair(svg, au, 130, GY, 1); hide(ch);
    const paper = mk('rect', { x: 200, y: GY - 80, width: 50, height: 8, fill: 'rgba(242,227,194,.4)', opacity: 0 }, svg);
    const th = bubble(svg, 560, 146, 420, 200, 236, 196, { kind: 'think' });
    const yl = glow(th.inner, 420, 140, 52, { a: .6, op: 1 });
    const yo = person(th.inner, { x: 460, y: 222, h: 96, hair: true }); yo.face(tl, 0, 'neutral', .01);
    const lOn = lab(svg, 590, 298, '尚未向你呼吁', { s: 24, c: SOFT });   // 放在想象泡泡下面（原来压在泡泡的边上）
    const mo = person(svg, { x: 860, y: GY, h: 204, op: 0, dress: true, veil: true, f: -1 }); mo.pose(tl, 0, 'kneelPray', .01); mo.face(tl, 0, 'sad', .01);
    const lMo = lab(svg, 926, 412, '莫尼卡', { s: 24, c: WARM });   // 跪着的裙摆比地面低一点，名字挪到脚后面
    const cal = calendarG(svg, 710, 318, 6), lTe = lab(svg, 710, 412, '很多年', { s: 22, c: SOFT });
    const books = [0, 1, 2].map(i => bookG(svg, 380 + i * 34, GY - 28, 30, 56, ['#d9c9a8', '#c9b48e', '#e0c8a0'][i])), lLa = lab(svg, 414, 300, '后面几卷', { s: 22, c: GOLD });
    au.show(tl, tE - .4); on(tl, [dk, ch, paper], tE - .4, .6); au.breathe(tl, tE, tLa + 5);
    au.gesture(tl, tE, 2, .4);
    POP(tl, th, t0); au.to(tl, t0, .5, { head: -6 }); au.face(tl, t0 + .2, 'sad');
    yo.walk(tl, t0 + .6, 700, 3.4); yo.face(tl, t0 + .8, 'blank'); tl.to(yo.outer, { opacity: .55, duration: 2 }, t0 + 1.6); SHOW(tl, lOn, tOn + .2);
    UNPOP(tl, th, tMo - .3); fadeOut(tl, lOn, tMo + .5, .4); au.face(tl, tMo, 'neutral');   // 标签多停一会儿（念到“尚未向你呼吁”才出来）
    mo.show(tl, tMo - .1); SHOW(tl, lMo, tMo + .2); mo.breathe(tl, tMo, tLa + 5);
    mo.tears(tl, tTe, 3.4); mo.face(tl, tTe, 'cry'); on(tl, cal.g, tTe + .2, .4); SHOW(tl, lTe, OPT(AT, s, 'years', tTe + .6));
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .35, ease: 'power2.in' }, tTe + .7 + i * .45));
    books.forEach((b, i) => popIn(tl, b, tLa + i * .2, .4)); SHOW(tl, lLa, tLa + .3); sparkle(tl, svg, 414, GY - 70, tLa + .8, { r: 20 });
  };

  // ════════ 收尾 ════════
  // ── 我身边那个还没有向神呼吁的人（朋友在一旁看手机）；我有多久没有为他祷告了？——跪下，日历翻过去，一个问号
  A.prayfor10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'howlong', t0 + 2.6);
    ground(svg, 60, 940, GY, { a: .34 });
    const me = person(svg, { x: 330, y: GY, h: 212, op: 0 }), fr = person(svg, { x: 600, y: GY, h: 214, op: 0, hair: true, f: -1 });
    const ph = screenG(fr.root, 0, 0, 24, 38); fr.hold(ph, 1, 4, -8);
    const ring = P(svg, `M690,${GY - 100} A100,128 0 1 1 689.9,${GY - 101}`, { c: SOFT, w: 2, dash: '7 8', op: 0 });
    const lt = glow(svg, 330, 60, 60, { a: .5 });
    const cal = calendarG(svg, 170, 200, 5), q = QM(svg, 470, 150, 64);
    me.face(tl, 0, 'smile', .01); fr.face(tl, 0, 'smile', .01);
    me.show(tl, tE - .4); fr.show(tl, tE - .3); on(tl, ph, tE - .3, .4); me.breathe(tl, tE, tHo + 5); fr.breathe(tl, tE, tHo + 5);
    me.talk(tl, tE + .2, 1.2); fr.nod(tl, tE + .4, 2, 6);
    fr.pose(tl, t0, { a1: 40, e1: 130, head: 16 }, .5); fr.face(tl, t0 + .2, 'neutral'); fr.turn(tl, t0 + .3, 1); on(tl, ring, t0 + .3, .6); tl.to(ph._lit, { opacity: .35, duration: .3, yoyo: true, repeat: 9 }, t0 + .4);
    me.to(tl, t0 + .4, .4, { head: 8 }); me.face(tl, t0 + .6, 'worry');
    me.pose(tl, tHo, 'kneelPray', .7); me.face(tl, tHo + .3, 'sad'); on(tl, lt, tHo + .4, 1); on(tl, cal.g, tHo + .2, .4);
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .35, ease: 'power2.in' }, tHo + .6 + i * .4));
    on(tl, q, tHo + 1.4, .5);
  };

  // ── 下一次（第十一章）：小奥古斯丁胃痛发高烧躺在床上，母亲守在旁边；烛火快灭了；他求母亲让他受洗（水盆）；
  //    病突然好了，烛火又亮起来；洗礼推迟了（水盆挪开）；为什么？
  A.next11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 390, tE = tEnter(AT, s), TOP = GY - 96;
    const t0 = AT(s.at), tFe = OPT(AT, s, 'fever', t0 + 3), tNe = OPT(AT, s, 'near', tFe + 1.6), tAs = OPT(AT, s, 'ask', tNe + 1.6), tWe = OPT(AT, s, 'well', tAs + 2.4), tDe = OPT(AT, s, 'delay', tWe + 1.6), tWh = OPT(AT, s, 'why', tDe + 2);
    const win = winMoon(svg, 150, 130, 130, 100), bed = bedG(svg, 300, 580, TOP, GY);
    const kid = person(svg, { x: 432, y: TOP - 6, h: 140, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'lie', .01); kid.face(tl, 0, 'sad', .01);
    const quilt = quiltG(svg, 390, 572, TOP + 2);
    const mom = person(svg, { x: 700, y: GY, h: 210, op: 0, dress: true, veil: true, f: -1 }); mom.face(tl, 0, 'worry', .01);
    const cdl = candle(tl, svg, 640, GY - 120, tE, tWh + 6), stand = P(svg, `M620,${GY} L620,${GY - 120} L660,${GY - 120} L660,${GY}`, { c: WOOD, w: 2.6, op: 0 });
    const lFe = lab(svg, 440, 150, '胃痛 · 发高烧', { s: 24, c: BADL }), lNe = lab(svg, 440, 150, '差一点就死了', { s: 24, c: SOFT });
    const bA = bubble(svg, 300, 160, 190, 54, 360, 236, { t: '我要受洗！', s: 24, c: WARM, tc: WARM });
    const bas = basinG(svg, 820, GY), bm = mover(bas, 0, 0), lDe = lab(svg, 820, 412, '洗礼推迟了', { s: 22, c: SOFT }), q = QM(svg, 520, 140, 76);
    on(tl, [win, bed, stand], tE - .4, .7); kid.show(tl, tE - .3); on(tl, quilt, tE - .3, .6); mom.show(tl, tE - .2); on(tl, cdl, tE - .2, .6); kid.breathe(tl, tE, tWh + 6); mom.breathe(tl, tE, tWh + 6);
    kid.face(tl, t0, 'cry'); kid.shakeBody(tl, t0 + .3, 1.6, .5, 6);
    steam(tl, svg, 360, TOP - 70, tFe, 2); kid.sweat(tl, tFe + .2, 1.6); SHOW(tl, lFe, tFe + .2); mom.pose(tl, tFe + .3, { a1: 70, e1: 30, lean: 10 }, .5);
    fadeOut(tl, lFe, tNe - .3, .3); tl.to(cdl, { opacity: .3, duration: .8 }, tNe); kid.face(tl, tNe, 'sleep'); SHOW(tl, lNe, tNe + .2); mom.face(tl, tNe + .2, 'cry'); mom.tears(tl, tNe + .3, 1.6);
    fadeOut(tl, lNe, tAs - .3, .3); kid.face(tl, tAs, 'talk'); POP(tl, bA, tAs + .1); kid.talk(tl, tAs + .1, 1.2); mom.nod(tl, tAs + .6, 2, 6); mom.face(tl, tAs + .6, 'worry');
    on(tl, bas, tAs + 1, .6);
    UNPOP(tl, bA, tWe - .2); tl.to(cdl, { opacity: 1, duration: .6 }, tWe); kid.pose(tl, tWe, { ...{ lean: -30 }, a1: 60, e1: 30, a2: 40, e2: 30 }, .6); kid.face(tl, tWe + .2, 'happy'); mom.face(tl, tWe + .3, 'smile'); sparkle(tl, svg, 440, TOP - 60, tWe + .4, { r: 22 });
    bm.to(tl, tDe, .9, { x: 90 }, 'power2.inOut'); tl.to(bas, { opacity: .35, duration: .9 }, tDe); SHOW(tl, lDe, tDe + .5);
    on(tl, q, tWh, .5); tl.fromTo(q, { scale: .6, svgOrigin: '520 120' }, { scale: 1, svgOrigin: '520 120', duration: .5, ease: 'back.out(2)', immediateRender: false }, tWh);
  };

  window.FIG17H = { purseG, coinG, clockG, pyramidG, arenaG, stageG, masksG, scrollG, bookG, openBookG, wheatG, barsG, sackG, vaseG, shardsG, blobG, ringP, eyeG, scaleG, calendarG, basinG, staffG, chainG, cloudG, cardsG, wavesG, pulse, podiumG, arrowP, held, popIn, sw };
})();
