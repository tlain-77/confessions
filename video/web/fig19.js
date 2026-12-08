// 第十七讲（卷一第十二章 · 但我的天主，你却使之有益于我）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13.js（window.FIG13H）、fig16.js（window.FIG16H）、fig17.js（window.FIG17H）、fig18.js（window.FIG18H）的画法；
// 挂到 window.ANIMS 上，场景表 self19_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊：只画成光（glow）。“神在他们上面”“神改变我们的心”“在神手里”都画成光；
// 十字架只画空的十字架（教堂屋顶上那一个）。圣经和历史里的人（奥古斯丁、约瑟和他的哥哥们）和比方里的人照常画成人。
// 例子都是真实的事（圣经、历史、日常生活、讲的人自己的经历），不用神话。字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面。
(function () {
  const { mk, text, SHOW, GOLD, grad } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, rgba, base, OPT, desk, chair, house, WARM, zzz } = window.FIG;
  const { hide, fadeOut, lab, X, OK, QM, mover, crown, sprout, weed, heartG } = window.FIG13H;
  const { bedG, quiltG, winMoon, ballG, screenG, steam, tEnter, P, on, drawOn, heartGold, heartStone, heartEmpty, rodG, crowdG, whack, strike, schoolG, sofaG } = window.FIG16H;
  const { coinG, clockG, pyramidG, scrollG, openBookG, wheatG, sackG, blobG, scaleG, calendarG, basinG, staffG, chainG, wavesG, pulse, podiumG, arrowP, held, popIn, purseG, bookG } = window.FIG17H;
  const { churchG, bandG, beamG, panelG, seaG, bob, at_, domeG, slateG } = window.FIG18H;
  const A = window.ANIMS;
  const COOL = '#c9d6ea', BADL = '#f0b4a0', LIGHT = '#f2e3c2', SOFT = '#b5aa96', GREEN = '#9fd39a', WOOD = '#bfae92', STONE = '#9aa3a6', SAND = '#d9c9a8';
  const SIT = { a1: 40, e1: 70, a2: 34, e2: 76, head: 10 };            // 坐在桌边，手放在桌上
  const WRITE = { a1: 52, e1: 58, a2: 40, e2: 70, head: 18 };          // 低头写字

  // ── 小东西 ──
  // 作业纸（中心 (x, y)）：几道横线；ink 是写上去的字（一开始藏着，用 drawOn 写出来）
  const sheetG = (par, x, y, w = 70, h = 46) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 3, fill: 'rgba(240,232,214,.16)', stroke: '#e9e1cf', 'stroke-width': 1.8 }, g);
    [0, 1, 2].forEach(i => P(g, `M${x - w / 2 + 8},${y - h / 2 + 12 + i * 11} L${x + w / 2 - 8},${y - h / 2 + 12 + i * 11}`, { c: 'rgba(233,225,207,.35)', w: 1.2 }));
    const ink = [0, 1].map(i => P(g, `M${x - w / 2 + 10},${y - h / 2 + 10 + i * 11} q5,-5 9,0 t9,0 t9,0`, { c: '#f3d38c', w: 1.8 })); ink.forEach(e => gsap.set(e, { opacity: 0 }));
    return { g, ink }; };
  // 橡皮（中心 (x, y)）
  const eraserG = (par, x, y) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 11, y: y - 6, width: 22, height: 12, rx: 3, fill: 'rgba(240,180,160,.45)', stroke: BADL, 'stroke-width': 1.8 }, g);
    P(g, `M${x + 2},${y - 6} L${x + 2},${y + 6}`, { c: BADL, w: 1.2 }); return g; };
  // 脚印（一对小椭圆，(x, y) 是后面那一只）
  const stepsG = (par, x, y, n = 3, dx = -34) => { const out = [];
    for (let i = 0; i < n; i++) { const g = mk('g', { opacity: 0 }, par), cx = x + i * dx, cy = y + (i % 2 ? 6 : -6);
      mk('ellipse', { cx, cy, rx: 7, ry: 4, fill: 'rgba(217,201,168,.55)' }, g); mk('circle', { cx: cx - (dx < 0 ? 9 : -9), cy, r: 2.6, fill: 'rgba(217,201,168,.55)' }, g); out.push(g); }
    return out; };
  // 门（门框底边中心 x、地面 gy）：door 是门板（开门时 scaleX 收起来）
  const doorG = (par, x, gy, w = 64, h = 150) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - w / 2},${gy} L${x - w / 2},${gy - h} L${x + w / 2},${gy - h} L${x + w / 2},${gy}`, { c: WOOD, w: 3 });
    const door = mk('g', {}, g); mk('rect', { x: x - w / 2 + 3, y: gy - h + 3, width: w - 6, height: h - 3, fill: 'rgba(120,96,70,.35)', stroke: WOOD, 'stroke-width': 2 }, door);
    mk('circle', { cx: x + w / 2 - 12, cy: gy - h / 2, r: 3, fill: SAND }, door); return { g, door, o: `${x - w / 2} ${gy}` }; };
  // 钢琴（侧面的立式琴：左下角 x、地面 gy）
  const pianoG = (par, x, gy, w = 120, h = 110) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x, y: gy - h, width: w, height: h, rx: 4, fill: 'rgba(30,24,20,.75)', stroke: WOOD, 'stroke-width': 2.6 }, g);
    mk('rect', { x: x - 14, y: gy - h * .52, width: w + 14, height: 12, fill: 'rgba(240,232,214,.85)', stroke: WOOD, 'stroke-width': 1.6 }, g);
    for (let i = 0; i < 9; i++) P(g, `M${x - 10 + i * (w + 8) / 9},${gy - h * .52} L${x - 10 + i * (w + 8) / 9},${gy - h * .52 + 7}`, { c: '#1a1612', w: 3 });
    P(g, `M${x + 10},${gy} L${x + 10},${gy - 14} M${x + w - 10},${gy} L${x + w - 10},${gy - 14}`, { c: WOOD, w: 2 }); return { g, kx: x + w * .4, ky: gy - h * .52 }; };
  // 一个音符（中心 (x, y)）
  const noteG = (par, x, y, c = GOLD) => { const g = mk('g', { opacity: 0 }, par);
    mk('ellipse', { cx: x, cy: y, rx: 6, ry: 4.5, fill: c, transform: `rotate(-20 ${x} ${y})` }, g); P(g, `M${x + 5},${y - 2} L${x + 5},${y - 26} q8,4 10,12`, { c, w: 2 }); g._o = `${x} ${y}`; return g; };
  // 大坑（中心 x、坑口 y、宽 w、深 d）：坑口是一圈椭圆，坑里是黑的
  const pitG = (par, x, y, w = 260, d = 120) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - w / 2},${y} C${x - w / 2 + 10},${y + d} ${x + w / 2 - 10},${y + d} ${x + w / 2},${y} Z`, fill: 'rgba(4,4,6,.92)', stroke: 'rgba(160,140,110,.55)', 'stroke-width': 2 }, g);
    mk('ellipse', { cx: x, cy: y, rx: w / 2, ry: 16, fill: 'rgba(6,6,8,.96)', stroke: SAND, 'stroke-width': 2.6 }, g); return g; };
  // 学校大门（两根柱子一道拱：底边中心 x、地面 gy）
  const gateG = (par, x, gy, w = 120, h = 110) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - w / 2},${gy} L${x - w / 2},${gy - h} M${x + w / 2},${gy} L${x + w / 2},${gy - h} M${x - w / 2 - 10},${gy - h} L${x + w / 2 + 10},${gy - h} M${x - w / 2},${gy - h} Q${x},${gy - h - 34} ${x + w / 2},${gy - h}`, { c: SAND, w: 3 });
    P(g, `M${x - w / 2 - 8},${gy} L${x - w / 2 + 8},${gy} M${x + w / 2 - 8},${gy} L${x + w / 2 + 8},${gy}`, { c: SAND, w: 3 }); return g; };
  // 写字楼（底边中心 x、地面 gy）：一格格窗
  const officeG = (par, x, gy, w = 90, h = 150) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: gy - h, width: w, height: h, fill: 'rgba(20,22,28,.7)', stroke: COOL, 'stroke-width': 2.4 }, g);
    const nc = Math.max(1, Math.floor((w - 10) / 24)), nr = Math.max(1, Math.floor((h - 10) / 26)), x0 = x - (nc * 24 - 10) / 2;
    for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) mk('rect', { x: x0 + c * 24, y: gy - h + 12 + r * 26, width: 14, height: 14, fill: (r + c) % 3 ? 'rgba(255,226,160,.28)' : 'rgba(201,214,234,.12)' }, g);
    return g; };
  // 奖杯（中心 (x, y)）
  const cupG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - 18 * s},${y - 24 * s} L${x + 18 * s},${y - 24 * s} Q${x + 18 * s},${y + 4 * s} ${x},${y + 6 * s} Q${x - 18 * s},${y + 4 * s} ${x - 18 * s},${y - 24 * s} Z M${x - 18 * s},${y - 18 * s} q-12,0 -10,10 q2,8 12,6 M${x + 18 * s},${y - 18 * s} q12,0 10,10 q-2,8 -12,6 M${x},${y + 6 * s} L${x},${y + 16 * s} M${x - 12 * s},${y + 18 * s} L${x + 12 * s},${y + 18 * s}`, { c: GOLD, w: 2.4, fill: 'rgba(243,211,140,.18)' });
    g._o = `${x} ${y}`; return g; };
  // 一辆小汽车（侧面：底边中心 x、地面 gy）
  const carG = (par, x, gy, s = 1, c = COOL) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 60 * s},${gy - 14 * s} L${x - 56 * s},${gy - 34 * s} L${x - 30 * s},${gy - 36 * s} L${x - 16 * s},${gy - 56 * s} L${x + 24 * s},${gy - 56 * s} L${x + 40 * s},${gy - 36 * s} L${x + 60 * s},${gy - 32 * s} L${x + 62 * s},${gy - 14 * s} Z`, fill: rgba(c, .16), stroke: c, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
    [-34, 36].forEach(dx => mk('circle', { cx: x + dx * s, cy: gy - 12 * s, r: 12 * s, fill: 'rgba(12,12,14,.9)', stroke: c, 'stroke-width': 2.4 }, g));
    P(g, `M${x - 12 * s},${gy - 52 * s} L${x - 22 * s},${gy - 37 * s} L${x + 34 * s},${gy - 37 * s} L${x + 22 * s},${gy - 52 * s} Z`, { c, w: 1.6 }); return g; };
  // 底座（“建立在……之上”：底边中心 x、地面 gy、宽 w、高 h；wob 摇晃用）
  const plinthG = (par, x, gy, w = 130, h = 34, c = SAND) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: gy - h, width: w, height: h, rx: 4, fill: rgba(c, .16), stroke: c, 'stroke-width': 2.4 }, g); g._o = `${x} ${gy}`; return g; };
  // 笔记本电脑（键盘底边中心 x、桌面 y）：屏幕上一条往上走的线（line，用 drawOn 画出来）
  const laptopG = (par, x, y) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 34, y: y - 52, width: 68, height: 44, rx: 3, fill: 'rgba(30,36,46,.85)', stroke: COOL, 'stroke-width': 2 }, g);
    P(g, `M${x - 42},${y} L${x + 42},${y} L${x + 36},${y - 7} L${x - 36},${y - 7} Z`, { c: COOL, w: 2, fill: 'rgba(201,214,234,.12)' });
    const line = P(g, `M${x - 26},${y - 16} L${x - 12},${y - 24} L${x},${y - 20} L${x + 12},${y - 34} L${x + 26},${y - 44}`, { c: GREEN, w: 2.2 }); hide(line); return { g, line }; };
  // 一个人头（大的、侧面）和头发（数头发用）：中心 (x, y)、半径 r；hairs 是一根根头发
  const headG = (par, x, y, r = 70) => { const g = mk('g', { opacity: 0 }, par);
    mk('circle', { cx: x, cy: y, r, fill: 'rgba(20,18,16,.6)', stroke: LIGHT, 'stroke-width': 3 }, g);
    mk('circle', { cx: x + r * .42, cy: y - r * .05, r: 4, fill: LIGHT }, g); P(g, `M${x + r * .3},${y + r * .4} q${r * .12},${r * .08} ${r * .26},0`, { c: LIGHT, w: 2.4 });
    const hairs = []; for (let i = 0; i < 26; i++) { const a = (-160 + i * 5.6) * Math.PI / 180, x0 = x + Math.cos(a) * r, y0 = y + Math.sin(a) * r, x1 = x + Math.cos(a) * (r + 18 + (i % 3) * 5), y1 = y + Math.sin(a) * (r + 18 + (i % 3) * 5);
      hairs.push(P(g, `M${x0.toFixed(1)},${y0.toFixed(1)} Q${((x0 + x1) / 2 + 4).toFixed(1)},${((y0 + y1) / 2 - 3).toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`, { c: SAND, w: 1.6 })); }
    return { g, hairs }; };
  // 一叠排好次序的格子（中心 x、第一格 y0、每格高 dh）：返回 { rows, ys }，每格是一个 g（里面画东西），可以用 mover 换位置
  const rowG = (par, x, y, w = 220, h = 46) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 8, fill: 'rgba(16,15,14,.6)', stroke: 'rgba(217,201,168,.55)', 'stroke-width': 2 }, g); return g; };
  // 会变的数字（数头发、存款）：text 元素，用 count 让它从 a 数到 b
  const countT = (par, x, y, o = {}) => { const e = text(par, x, y, '', { s: o.s || 30, c: o.c || GOLD, font: 'Cormorant Garamond', wt: 500 }); gsap.set(e, { opacity: 0 }); return e; };
  const count = (tl, e, t, d, a, b, fmt = v => Math.round(v).toLocaleString('en-US')) => { const st = { v: a };
    tl.fromTo(st, { v: a }, { v: b, duration: d, ease: 'power1.in', immediateRender: false, onUpdate: () => { e.textContent = fmt(st.v); } }, t);
    tl.call(() => { e.textContent = fmt(a); }, null, Math.max(0, t - .01)); };
  // 一圈光从上往下照到人身上（神只画成光）
  const godLight = (par, x, y, gy, r = 52, w = 180) => ({ lt: glow(par, x, y, r, { a: .85, rays: 12 }), bm: beamG(par, x, y + r * .5, gy, w, .11) });
  // 一道斜的光（从光源 (xt, yt) 照到 (xb, yb)，落地宽 wb）：上头亮、往下渐渐淡
  let RN = 0;
  const rayG = (par, xt, yt, xb, yb, wb = 80, a = .12) => { const svg = par.ownerSVGElement || par, defs = svg.querySelector('defs'), id = 'ry19_' + (svg._uid || 0) + '_' + (++RN);
    const g = mk('g', { opacity: 0 }, par), fill = grad(defs, id, 'linearGradient', { x1: xt, y1: yt, x2: xb, y2: yb }, [[0, '#fff1c8', Math.min(.6, a * 3.2)], [.55, '#ffe6ac', a * 1.1], [1, '#ffe2a0', a * .3]]);
    const an = Math.atan2(yb - yt, xb - xt), nx = -Math.sin(an), ny = Math.cos(an);
    mk('path', { d: `M${(xt + nx * 10).toFixed(1)},${(yt + ny * 10).toFixed(1)} L${(xb + nx * wb / 2).toFixed(1)},${(yb + ny * wb / 2).toFixed(1)} L${(xb - nx * wb / 2).toFixed(1)},${(yb - ny * wb / 2).toFixed(1)} L${(xt - nx * 10).toFixed(1)},${(yt - ny * 10).toFixed(1)} Z`, fill }, g); return g; };
  // 扫帚（拿在手里：握的那头在原点，沿 +x 伸出去，跟着小臂转）
  const broomG = (par, L = 120) => { const g = held(mk('g', {}, par)); P(g, `M0,0 L${L},0`, { c: WOOD, w: 3.4 });
    P(g, `M${L},0 l22,-12 M${L},0 l24,-4 M${L},0 l24,4 M${L},0 l22,12`, { c: SAND, w: 2.4 }); return g; };
  // 一块大石头（背在身上：中心 (x, y)）
  const stoneG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 40 * s},${y + 22 * s} Q${x - 52 * s},${y - 10 * s} ${x - 22 * s},${y - 28 * s} Q${x + 10 * s},${y - 40 * s} ${x + 36 * s},${y - 18 * s} Q${x + 54 * s},${y + 6 * s} ${x + 34 * s},${y + 26 * s} Z`, fill: 'rgba(120,126,128,.55)', stroke: STONE, 'stroke-width': 2.4 }, g); g._o = `${x} ${y}`; return g; };
  // 一圈刺（失序的心受的苦：中心 (x, y)、半径 r）
  const thornG = (par, x, y, r = 60) => { const g = mk('g', { opacity: 0 }, par); let d = '';
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, b = (i + .5) / 18 * Math.PI * 2; d += `${i ? ' L' : 'M'}${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)} L${(x + (r + 14) * Math.cos(b)).toFixed(1)},${(y + (r + 14) * Math.sin(b)).toFixed(1)}`; }
    P(g, d + ' Z', { c: '#a08868', w: 2.2 }); g._o = `${x} ${y}`; return g; };
  // 咬人的嘴（锯齿，一张一合：中心 (x, y)）
  const biteG = (par, x, y, w = 70) => { const g = mk('g', { opacity: 0 }, par), up = mk('g', {}, g), dn = mk('g', {}, g); let du = `M${x - w / 2},${y - 4}`, dd = `M${x - w / 2},${y + 4}`;
    for (let i = 0; i < 6; i++) { du += ` l${w / 12},12 l${w / 12},-12`; dd += ` l${w / 12},-12 l${w / 12},12`; }
    P(up, du, { c: '#9fd39a', w: 2.6 }); P(dn, dd, { c: '#9fd39a', w: 2.6 }); g.up = up; g.dn = dn; g._o = `${x} ${y}`; return g; };
  const chomp = (tl, b, t, n = 3) => { for (let i = 0; i < n; i++) { tl.to(b.up, { y: 10, duration: .14, yoyo: true, repeat: 1, ease: 'power2.in' }, t + i * .5); tl.to(b.dn, { y: -10, duration: .14, yoyo: true, repeat: 1, ease: 'power2.in' }, t + i * .5); } };
  // 一排格子（次序）：每格中心 (x, y)，里面画东西
  const slotG = (par, x, y, w = 200, h = 50) => { const g = mk('g', {}, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 10, fill: 'rgba(16,15,14,.55)', stroke: 'rgba(217,201,168,.5)', 'stroke-width': 2 }, g); return g; };
  // 一家人（两大一小的小人头像，中心 (x, y)）
  // 扫地：手臂来回摆（扫帚跟着小臂转）
  const sweep = (tl, p, t, d, hz = 1.2, A1 = [12, 34], E1 = [24, 10]) => { const n = Math.max(1, Math.round(d * hz));
    for (let i = 0; i < n; i++) { p.to(tl, t + i / hz, .5 / hz, { a1: A1[1], e1: E1[1] }, 'sine.inOut'); p.to(tl, t + (i + .5) / hz, .5 / hz, { a1: A1[0], e1: E1[0] }, 'sine.inOut'); } };
  // 扔东西：东西 e 从原处沿弧线飞到 (dx, dy) 的位置（相对），落下去就没了
  const toss = (tl, e, t, dx, dy, d = .9, up = 70) => { tl.set(e, { opacity: 1 }, t);
    tl.fromTo(e, { x: 0 }, { x: dx, duration: d, ease: 'none', immediateRender: false }, t);
    tl.fromTo(e, { y: 0 }, { y: -up, duration: d * .4, ease: 'power2.out', immediateRender: false }, t); tl.to(e, { y: dy, duration: d * .6, ease: 'power2.in' }, t + d * .4);
    tl.to(e, { opacity: 0, duration: .2 }, t + d - .05); };
  const familyG = (par, x, y) => { const g = mk('g', {}, par);
    [[-22, 0, 10], [0, -2, 11], [20, 6, 7]].forEach(([dx, dy, r]) => { mk('circle', { cx: x + dx, cy: y - 10 + dy, r, fill: 'none', stroke: LIGHT, 'stroke-width': 2 }, g); P(g, `M${x + dx - r},${y + 16 + dy * .4} Q${x + dx},${y + 2 + dy} ${x + dx + r},${y + 16 + dy * .4}`, { c: LIGHT, w: 2 }); }); return g; };

  // ════════ 开头 ════════
  // ── 上一次（第十一章）：左边一格，小孩发高烧躺在床上（母亲守着），喊“我要受洗！”；病一好跳下床，洗礼的水盆被挪走了；
  //    右边一格：一个人胳膊受了伤——没有人说“让他再受些伤”（✗），马上包上绷带；一颗受了伤的心，也贴上绷带：越早医治越好
  A.recap11 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAs = OPT(AT, s, 'ask', t0 + 3.4), tWe = OPT(AT, s, 'well', tAs + 1.8), tWh = OPT(AT, s, 'why', tWe + 2.3), tHu = OPT(AT, s, 'hurt', tWh + 3.7), tMr = OPT(AT, s, 'more', tHu + 2.6), tSo = OPT(AT, s, 'soul', tMr + 2.2), tEa = OPT(AT, s, 'early', tSo + 1.6);
    const p1 = panelG(svg, 255, 210, 430, 300), p2 = panelG(svg, 745, 210, 430, 300);
    const BT = GY - 70, bed = bedG(svg, 90, 290, BT, GY), qu = quiltG(svg, 150, 290, BT); hide(bed, qu);
    const kid = person(svg, { x: 120, y: BT, h: 120, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'lie', .01); kid.face(tl, 0, 'sad', .01);
    const mom = person(svg, { x: 360, y: GY, h: 190, op: 0, dress: true, veil: true, f: -1 }); mom.face(tl, 0, 'worry', .01);
    const bA = bubble(svg, 170, 116, 170, 50, 136, 210, { t: '我要受洗！', s: 22, c: LIGHT, tc: LIGHT });
    const bas = basinG(svg, 420, GY), bm = mover(bas, 0, 0), lSt = lab(svg, 255, 404, '病一好，洗礼就推迟了', { s: 22, c: SOFT });
    const lWh = lab(svg, 255, 92, '为什么要等？', { s: 24, c: COOL });
    const man = person(svg, { x: 640, y: GY, h: 200, op: 0 }); man.face(tl, 0, 'neutral', .01);
    const cut = P(svg, 'M688,232 l14,10', { c: '#e06a5a', w: 4, op: 0 }), bd = at_(bandG(svg, 694, 238, 30), 694, 238);
    const bN = bubble(svg, 820, 110, 230, 54, 790, 170, { t: '让他再受些伤？', s: 22, c: BADL, tc: BADL }), xN = at_(X(svg, 930, 120, 44), 930, 104);
    const ht = heartG(svg, 830, 280, 34), hc = P(svg, 'M828,262 l8,10 l-8,9 l8,10', { c: BADL, w: 2.6, op: 0 }), hb = at_(bandG(svg, 830, 282, -20), 830, 282);
    const lEa = lab(svg, 745, 404, '越早医治越好', { s: 24, c: GOLD });
    on(tl, [p1, p2], tE - .4, .6); on(tl, [bed, qu], tE - .3, .5); kid.show(tl, tE - .3); mom.show(tl, tE - .2); man.show(tl, tE - .1);
    [kid, mom, man].forEach(p => p.breathe(tl, tE, tEa + 6));
    kid.face(tl, t0, 'cry'); kid.sweat(tl, t0 + .3, 1.6); mom.pose(tl, t0 + .3, { a1: 60, e1: 30, lean: 10 }, .5);
    POP(tl, bA, tAs); kid.talk(tl, tAs, 1); mom.nod(tl, tAs + .4, 2, 6);
    UNPOP(tl, bA, tWe - .2); fadeOut(tl, qu, tWe - .2, .3); kid.pose(tl, tWe, 'stand', .5); kid.to(tl, tWe, .5, { x: 200, y: GY }); kid.face(tl, tWe + .2, 'happy'); kid.hop(tl, tWe + .6, 12, 2);
    mom.face(tl, tWe + .2, 'smile'); on(tl, bas, tWe - .3, .4); bm.to(tl, tWe + .8, .9, { x: 60 }, 'power2.inOut'); tl.to(bas, { opacity: .3, duration: .9 }, tWe + .8); SHOW(tl, lSt, tWe + .3);
    SHOW(tl, lWh, tWh + .3); kid.face(tl, tWh + .4, 'look');
    man.pose(tl, tHu, { a1: 54, e1: 70 }, .4); on(tl, cut, tHu + .1, .3); man.face(tl, tHu + .2, 'cry'); POP(tl, bN, tMr); popIn(tl, xN, tMr + 1.3, .4);
    UNPOP(tl, bN, tSo - .5); fadeOut(tl, xN, tSo - .5, .3); popIn(tl, bd, tSo - .3, .4); man.face(tl, tSo, 'smile');
    on(tl, ht, tSo + .1, .5); on(tl, hc, tSo + .3, .3); popIn(tl, hb, tEa, .4); fadeOut(tl, hc, tEa + .2, .4); SHOW(tl, lEa, tEa + .1); sparkle(tl, svg, 830, 280, tEa + .5, { r: 22 });
  };

  // ── 今天（第十二章）：小时候的他不爱读书（坐在桌边，把书推开）；大人拿着棍子逼他读；大人心里想的是钱袋（用心不对）；
  //    “但我的天主，你却使之有益于我”——一道光落在书上，书亮起来，他安静地读
  A.today12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKi = OPT(AT, s, 'kid', t0 + 5.6), tPu = OPT(AT, s, 'push', tKi + 1.9), tMo = OPT(AT, s, 'motive', tPu + 1.6), tGo = OPT(AT, s, 'god', tMo + 4.5);
    ground(svg, 40, 960, GY, { a: .34 });
    const kid = person(svg, { x: 330, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, SIT); kid.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, kid, 330, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 360, 470, top, GY); hide(dk);
    const bk = openBookG(svg, 414, top - 12, .7), bkm = mover(bk, 0, 0);
    const ad = person(svg, { x: 590, y: GY, h: 206, op: 0, beard: true, f: -1 }); ad.face(tl, 0, 'neutral', .01);
    const rod = rodG(ad.root, 100); ad.hold(rod, 1, 0, 0, -4, 1); hide(rod);
    const l1 = lab(svg, 330, 412, '不爱读书', { s: 24, c: SOFT }), l2 = lab(svg, 600, 412, '大人逼着他读', { s: 24, c: SOFT });
    const th = bubble(svg, 790, 110, 200, 116, 640, 168, { kind: 'think', c: SOFT }), pu = purseG(th.inner, 790, 112, 1.4); gsap.set(pu, { opacity: 1 });
    const l3 = lab(svg, 790, 412, '用心也不对', { s: 24, c: BADL });
    const lt = glow(svg, 414, 80, 46, { a: .85, rays: 10 }), beam = beamG(svg, 414, 104, top - 10, 120, .14);
    on(tl, [ch, dk], tE - .4, .5); on(tl, bk, tE - .3, .4); kid.show(tl, tE - .3); ad.show(tl, tE - .2); kid.breathe(tl, tE, tGo + 6); ad.breathe(tl, tE, tGo + 6);
    kid.face(tl, tKi + .1, 'frown'); kid.pose(tl, tKi + .2, { a1: 70, e1: 10 }, .4); bkm.to(tl, tKi + .4, .4, { x: 40 }, 'power2.out'); kid.to(tl, tKi + .7, .4, { head: -6 }); SHOW(tl, l1, tKi + .6);
    on(tl, rod, tPu - .3, .3); ad.pose(tl, tPu, 'point', .4); ad.face(tl, tPu, 'angry'); bkm.to(tl, tPu + .5, .4, { x: 0 }); kid.pose(tl, tPu + .5, SIT, .4); kid.face(tl, tPu + .6, 'worry'); SHOW(tl, l2, tPu + .2);
    POP(tl, th, tMo + .3); ad.face(tl, tMo + .4, 'grin'); SHOW(tl, l3, tMo + .8);
    UNPOP(tl, th, tGo - .4); fadeOut(tl, [l1, l2, l3], tGo - .4, .3); fadeOut(tl, rod, tGo - .3, .3); ad.pose(tl, tGo - .3, 'relax', .4); ad.fade(tl, tGo, .35, .6);
    on(tl, lt, tGo, .8); on(tl, beam, tGo + .2, .8); kid.to(tl, tGo + .6, .5, { head: 18 }); kid.face(tl, tGo + .8, 'content'); sparkle(tl, svg, 414, top - 24, tGo + 1, { r: 24 });
  };

  // ── 三方在做事：左边孩子不想读书（把书推开）；中间大人逼他读书，心里想的是钱袋（用心不对）；
  //    上面一团光（神在他们上面），两道光分别照到孩子和大人身上——把两方的错都拿来用（两边的 ✗ 上冒出一点光）
  A.three12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKi = OPT(AT, s, 'kid', t0 + 4.4), tAd = OPT(AT, s, 'adult', tKi + 2.1), tWr = OPT(AT, s, 'wrong', tAd + 1.6), tGo = OPT(AT, s, 'god', tWr + 1.4), tBo = OPT(AT, s, 'both', tGo + 1.9);
    ground(svg, 40, 960, GY, { a: .34 });
    const kid = person(svg, { x: 260, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const dk = desk(svg, 300, 390, 318, GY); hide(dk); const bk = openBookG(svg, 340, 306, .6), bkm = mover(bk, 0, 0);
    const ad = person(svg, { x: 700, y: GY, h: 206, op: 0, beard: true, f: -1 }); ad.face(tl, 0, 'neutral', .01);
    const rod = rodG(ad.root, 100); ad.hold(rod, 1, 0, 0, -4, 1); hide(rod);
    const th = bubble(svg, 830, 150, 150, 96, 730, 196, { kind: 'think', c: SOFT }), pu = purseG(th.inner, 830, 152, 1.1); gsap.set(pu, { opacity: 1 });
    const lK = lab(svg, 260, 412, '孩子：不想读书', { s: 24, c: SOFT }), lA = lab(svg, 690, 412, '大人：逼他读书', { s: 24, c: SOFT }), lW = lab(svg, 830, 238, '用心不对', { s: 22, c: BADL });
    const xK = at_(X(svg, 200, 236, 40), 200, 222), xA = at_(X(svg, 610, 160, 40), 610, 146);
    const lt = glow(svg, 480, 78, 56, { a: .88, rays: 14 }), lG = lab(svg, 480, 30, '神在他们上面', { s: 24, c: GOLD });
    const r1 = arrowP(svg, 450, 112, 290, 230, { c: GOLD, w: 2.6 }), r2 = arrowP(svg, 512, 112, 660, 176, { c: GOLD, w: 2.6 }), lB = lab(svg, 480, 300, '把两方的错，都拿来用', { s: 24, c: GOLD });
    kid.show(tl, tE - .3); on(tl, [dk, bk], tE - .3, .4); ad.show(tl, tE - .2); kid.breathe(tl, tE, tBo + 6); ad.breathe(tl, tE, tBo + 6);
    kid.face(tl, tKi, 'frown'); kid.pose(tl, tKi + .1, { a1: 76, e1: 6 }, .4); bkm.to(tl, tKi + .3, .5, { x: 40 }, 'power2.out'); SHOW(tl, lK, tKi + .2); popIn(tl, xK, tKi + .8, .4);
    on(tl, rod, tAd - .3, .3); ad.pose(tl, tAd, 'point', .4); ad.face(tl, tAd, 'angry'); SHOW(tl, lA, tAd + .2);
    POP(tl, th, tWr); SHOW(tl, lW, tWr + .3); popIn(tl, xA, tWr + .6, .4);
    on(tl, lt, tGo, .8); SHOW(tl, lG, tGo + .2); sparkle(tl, svg, 480, 78, tGo + .5, { r: 30 });
    drawOn(tl, r1, tBo, .7); drawOn(tl, r2, tBo + .2, .7); SHOW(tl, lB, tBo + .3);
    sparkle(tl, svg, 200, 222, tBo + .9, { r: 22 }); sparkle(tl, svg, 610, 146, tBo + 1.1, { r: 22 }); tl.to([xK, xA], { opacity: .25, duration: .6 }, tBo + 1);
    kid.face(tl, tBo + 1.2, 'look'); ad.face(tl, tBo + 1.3, 'neutral');
  };

  // ════════ 第一句 ════════
  // ── 旁人对我青年时代的担心过于童年：一条时间线——左边小孩（童年）头上一小朵云；右边十六岁的少年头上一大片乌云、风浪；
  //    父母站在中间，越来越担心；最后小孩头上也冒出一个问号（童年也不是没有问题）
  A.worry12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tYo = OPT(AT, s, 'young', t0 + 6.6), tMo = OPT(AT, s, 'more', tYo + 2.3), tTe = OPT(AT, s, 'teen', tMo + 2.7), tSi = OPT(AT, s, 'sixteen', tTe + 5.5), tCh = OPT(AT, s, 'child', tSi + 6);
    ground(svg, 40, 960, GY, { a: .34 });
    const kid = person(svg, { x: 220, y: GY, h: 120, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'smile', .01);
    const teen = person(svg, { x: 760, y: GY, h: 186, op: 0, hair: true }); teen.face(tl, 0, 'grin', .01);
    const mom = person(svg, { x: 470, y: GY, h: 190, op: 0, dress: true, veil: true }); mom.face(tl, 0, 'neutral', .01);
    const dad = person(svg, { x: 530, y: GY, h: 204, op: 0, beard: true, f: -1 }); dad.face(tl, 0, 'neutral', .01);
    const th = bubble(svg, 400, 120, 170, 90, 460, 186, { kind: 'think', c: SOFT }), sea = seaG(th.inner, 340, 460, 120, 2); gsap.set(sea.g, { opacity: 1 });
    const c1 = mk('g', { opacity: 0 }, svg); mk('ellipse', { cx: 220, cy: 196, rx: 34, ry: 14, fill: 'rgba(201,214,234,.16)', stroke: COOL, 'stroke-width': 2 }, c1);
    const c2 = mk('g', { opacity: 0 }, svg); mk('path', { d: 'M680,170 q-6,-34 34,-36 q14,-30 54,-18 q30,-16 50,12 q36,4 26,38 Z', fill: 'rgba(60,66,80,.55)', stroke: COOL, 'stroke-width': 2.4 }, c2);
    const rn = [0, 1, 2, 3, 4].map(i => P(svg, `M${700 + i * 26},180 l-8,22`, { c: COOL, w: 2, op: 0 }));
    const lC = lab(svg, 220, 160, '童年', { s: 24, c: SOFT }), lY = lab(svg, 760, 104, '青年时代', { s: 24, c: COOL });
    const lM = lab(svg, 500, 412, '担心他的青年时代，比童年更多', { s: 24, c: WARM });
    const l16 = lab(svg, 880, 300, '十六岁', { s: 24, c: BADL }), q = at_(QM(svg, 286, 250, 44), 286, 234), lQ = lab(svg, 220, 412, '童年也不是没有问题', { s: 24, c: GOLD });
    mom.show(tl, tE - .3); dad.show(tl, tE - .2); [mom, dad].forEach(p => p.breathe(tl, tE, tCh + 6));
    POP(tl, th, t0 + .4); bob(tl, sea.ws, t0 + .6, t0 + 5.6, 5); mom.face(tl, t0 + .6, 'worry');
    UNPOP(tl, th, tYo - .3); kid.show(tl, tYo - .4); teen.show(tl, tYo - .2); kid.breathe(tl, tYo, tCh + 6); teen.breathe(tl, tYo, tCh + 6);
    on(tl, c2, tYo, .6); rn.forEach((r, i) => on(tl, r, tYo + .3 + i * .1, .3)); SHOW(tl, lY, tYo + 1.2); dad.turn(tl, tYo + .3, 1); dad.face(tl, tYo + .4, 'worry'); mom.face(tl, tYo + .4, 'worry');
    on(tl, c1, tMo, .5); SHOW(tl, lC, tMo + 1); SHOW(tl, lM, tMo + 1.2); mom.pose(tl, tMo + .5, 'face', .6); dad.pose(tl, tMo + .4, 'think', .5);
    teen.pose(tl, tTe, 'shrug', .5); teen.face(tl, tTe + .2, 'grin'); tl.to(c2, { scale: 1.18, svgOrigin: '760 150', duration: 1.2 }, tTe + .3);
    SHOW(tl, l16, tSi + .2); teen.hop(tl, tSi + .4, 10, 2);
    fadeOut(tl, lM, tCh - .3, .3); mom.pose(tl, tCh, 'relax', .5); dad.pose(tl, tCh, 'relax', .5); dad.turn(tl, tCh + .2, -1); popIn(tl, q, tCh + .4, .4); SHOW(tl, lQ, tCh + .3); kid.face(tl, tCh + .6, 'look');
  };

  // ════════ 第二句 ════════
  // ── 他很老实：小奥古斯丁坐在桌边，书推得远远的（我不喜欢读书）；老师拿着棍子走过来，他只好读（这对我是好的 ✓）；
  //    老师一转身，他就趴在桌上不读了（不逼，我就不读）
  A.honest12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDi = OPT(AT, s, 'dislike', t0 + .9), tPu = OPT(AT, s, 'push', t0 + 5.8), tGo = OPT(AT, s, 'good', tPu + 2), tNo = OPT(AT, s, 'not', tGo + 2.3), tNp = OPT(AT, s, 'nopush', tNo + 2.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const kid = person(svg, { x: 380, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, { a1: 20, e1: 40, a2: 14, e2: 50 }); kid.face(tl, 0, 'frown', .01);
    const ch = chair(svg, kid, 380, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 410, 520, top, GY); hide(dk);
    const bk = openBookG(svg, 500, top - 12, .7), bkm = mover(bk, 0, 0);
    const te = person(svg, { x: 760, y: GY, h: 206, op: 0, beard: true, f: -1 }); te.face(tl, 0, 'neutral', .01);
    const rod = rodG(te.root, 100); te.hold(rod, 1, 0, 0, -4, 1); hide(rod);
    const l1 = lab(svg, 380, 150, '我不喜欢读书', { s: 24, c: SOFT }), ok = at_(OK(svg, 560, 200, 40), 560, 186), l2 = lab(svg, 640, 412, '这对我是好的', { s: 24, c: GREEN });
    const l3 = lab(svg, 420, 412, '不逼，我就不读', { s: 24, c: BADL });
    on(tl, [ch, dk], tE - .4, .5); on(tl, bk, tE - .3, .4); kid.show(tl, tE - .3); te.show(tl, tE - .2); kid.breathe(tl, tE, tNo + 6); te.breathe(tl, tE, tNo + 6);
    bkm.to(tl, t0 + .3, .5, { x: 40 }, 'power2.out'); kid.pose(tl, t0 + .2, { a1: 74, e1: 8, a2: 14, e2: 50 }, .4); kid.to(tl, t0 + .5, .4, { head: -10 }); SHOW(tl, l1, tDi + .2);
    on(tl, rod, tPu - .3, .3); te.walk(tl, tPu, 620, .9); te.pose(tl, tPu + 1, 'point', .4); te.face(tl, tPu + .9, 'angry');
    bkm.to(tl, tPu + 1.2, .4, { x: 0 }); kid.pose(tl, tPu + 1.2, SIT, .4); kid.face(tl, tPu + 1.3, 'worry'); fadeOut(tl, l1, tPu + 1, .3);
    popIn(tl, ok, tGo + .2, .4); SHOW(tl, l2, tGo + .1);
    fadeOut(tl, [ok, l2], tNo - .3, .3); te.pose(tl, tNo - .3, 'relax', .3); te.turn(tl, tNo - .2, 1); te.walk(tl, tNo, 860, 1); fadeOut(tl, rod, tNo, .3);
    kid.to(tl, tNo + 1, .6, { head: 34, lean: 18 }); kid.face(tl, tNo + 1.1, 'sleep'); SHOW(tl, l3, tNp);
  };

  // ── 这个孩子我们都认识：作业摊在桌上；妈妈一走出门，他就玩橡皮、玩手机；听到脚步声（门口的脚印），赶紧低头写两个字；妈妈探头进来
  A.homework12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDe = OPT(AT, s, 'desk', t0 + 2.8), tAw = OPT(AT, s, 'away', tDe + 1.5), tPl = OPT(AT, s, 'play', tAw + 1), tPh = OPT(AT, s, 'phone', tPl + 1.8), tSt = OPT(AT, s, 'steps', tPh + 2.2), tWr = OPT(AT, s, 'write', tSt + 1.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const kid = person(svg, { x: 330, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, WRITE); kid.face(tl, 0, 'tired', .01);
    const ch = chair(svg, kid, 330, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 360, 480, top, GY); hide(dk);
    const sh = sheetG(svg, 412, top - 22, 64, 40), er = eraserG(svg, 462, top - 7), erm = mover(er, 0, 0);
    const ph = screenG(kid.root, 0, 0, 22, 34); kid.hold(ph, 1, 2, -6); gsap.set(ph, { opacity: 0 });
    const dr = doorG(svg, 820, GY), mom = person(svg, { x: 640, y: GY, h: 196, op: 0, dress: true, hair: true, f: -1 }); mom.face(tl, 0, 'neutral', .01);
    const st = stepsG(svg, 900, GY + 10, 3, -30);
    const l1 = lab(svg, 420, 412, '作业摊在桌上', { s: 24, c: SOFT }), l2 = lab(svg, 330, 150, '玩橡皮', { s: 24, c: WARM }), l3 = lab(svg, 330, 150, '玩手机', { s: 24, c: COOL });
    const l4 = lab(svg, 820, 200, '脚步声', { s: 24, c: SOFT }), l5 = lab(svg, 420, 412, '赶紧低头写两个字', { s: 24, c: GOLD });
    on(tl, [ch, dk], tE - .4, .5); on(tl, sh.g, tE - .3, .4); on(tl, er, tE - .3, .4); on(tl, dr.g, tE - .3, .5); kid.show(tl, tE - .3); mom.show(tl, tE - .2);
    kid.breathe(tl, tE, tWr + 6); mom.breathe(tl, tE, tAw + 1); mom.pose(tl, tE, 'cross', .01);
    SHOW(tl, l1, tDe); kid.face(tl, tDe + .2, 'tired');
    fadeOut(tl, l1, tAw - .2, .3); mom.pose(tl, tAw - .2, 'relax', .3); mom.turn(tl, tAw - .1, 1); mom.walk(tl, tAw, 820, 1.2); mom.fade(tl, tAw + 1, 0, .4);
    tl.to(dr.door, { scaleX: .15, svgOrigin: dr.o, duration: .4 }, tAw + .7); tl.to(dr.door, { scaleX: 1, svgOrigin: dr.o, duration: .4 }, tAw + 1.4);
    kid.to(tl, tPl, .4, { head: -4 }); kid.face(tl, tPl, 'grin'); kid.pose(tl, tPl, { a1: 64, e1: 30, a2: 30, e2: 70 }, .3);
    [0, 1, 2].forEach(i => { erm.to(tl, tPl + .2 + i * .5, .25, { x: -10, y: -24 }, 'power2.out'); erm.to(tl, tPl + .45 + i * .5, .25, { x: -4, y: 0 }, 'power2.in'); }); SHOW(tl, l2, tPl + .1);
    fadeOut(tl, l2, tPh - .2, .3); on(tl, ph, tPh, .3); kid.pose(tl, tPh, { a1: 40, e1: 110, a2: 30, e2: 70, head: 14 }, .4); kid.face(tl, tPh + .2, 'laugh'); SHOW(tl, l3, tPh + .1);
    st.forEach((g, i) => on(tl, g, tSt + i * .25, .2)); SHOW(tl, l4, tSt + .1); kid.face(tl, tSt + .3, 'wow'); kid.to(tl, tSt + .3, .2, { head: -14 });
    fadeOut(tl, [l3, ph], tWr - .1, .2); kid.pose(tl, tWr, WRITE, .25); kid.face(tl, tWr + .1, 'worry'); sh.ink.forEach((e, i) => { tl.set(e, { opacity: 1 }, tWr + .3 + i * .4); drawOn(tl, e, tWr + .3 + i * .4, .5); });
    SHOW(tl, l5, tWr + .2); fadeOut(tl, [l4, ...st], tWr + .6, .4);
    tl.to(dr.door, { scaleX: .15, svgOrigin: dr.o, duration: .4 }, tWr + 1); mom.to(tl, tWr + 1, .01, { x: 806 }); mom.turn(tl, tWr + 1, -1, .01); mom.fade(tl, tWr + 1.1, 1, .4); mom.face(tl, tWr + 1.3, 'smile');
  };

  // ── 幸好小时候爸妈逼我练琴：左边一格，小孩坐在琴前哭，妈妈在旁边指着琴；又抱着一卷古诗背；当时恨得不得了（头上冒气）；
  //    右边一格：长大了，坐在琴前弹得很开心（音符飘起来），回头对爸妈笑——现在很感谢（一颗心）
  A.piano12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPi = OPT(AT, s, 'piano', t0 + 3.4), tPo = OPT(AT, s, 'poem', tPi + 2.4), tHa = OPT(AT, s, 'hate', tPo + 2.3), tTh = OPT(AT, s, 'thank', tHa + 2.5);
    const p1 = panelG(svg, 255, 210, 430, 300), p2 = panelG(svg, 745, 210, 430, 300);
    const pn = pianoG(svg, 210, GY, 110, 110), kid = person(svg, { x: 170, y: GY, h: 120, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, { a1: 60, e1: 30, a2: 50, e2: 34 }); kid.face(tl, 0, 'cry', .01);
    const ch = chair(svg, kid, 170, GY, 1); hide(ch);
    const mom = person(svg, { x: 400, y: GY, h: 192, op: 0, dress: true, hair: true, f: -1 }); mom.face(tl, 0, 'neutral', .01);
    const sc = scrollG(svg, 130, 170, 60, 40), l1 = lab(svg, 255, 404, '练了几年钢琴', { s: 22, c: SOFT }), l2 = lab(svg, 255, 404, '背了几十首古诗', { s: 22, c: SOFT }), l3 = lab(svg, 255, 92, '当时恨得不得了', { s: 22, c: BADL });
    const pn2 = pianoG(svg, 700, GY, 110, 110), me = person(svg, { x: 660, y: GY, h: 190, op: 0, hair: true }); me.pose(tl, 0, 'sit', .01, { a1: 60, e1: 30, a2: 50, e2: 34 }); me.face(tl, 0, 'smile', .01);
    const ch2 = chair(svg, me, 660, GY, 1); hide(ch2);
    const notes = [[760, 190], [800, 160], [840, 196], [880, 150]].map(([x, y]) => noteG(svg, x, y));
    const pa = person(svg, { x: 900, y: GY, h: 180, op: 0, dress: true, hair: true, f: -1 }); pa.face(tl, 0, 'smile', .01);
    const l4 = lab(svg, 745, 404, '现在很感谢', { s: 24, c: GOLD });
    on(tl, [p1, p2], tE - .4, .6); on(tl, [pn.g, ch], tE - .3, .5); kid.show(tl, tE - .3); mom.show(tl, tE - .2); [kid, mom].forEach(p => p.breathe(tl, tE, tTh + 6));
    mom.pose(tl, tPi - .6, 'point', .4); mom.face(tl, tPi - .5, 'frown'); kid.tears(tl, tPi, 2.4); SHOW(tl, l1, tPi);
    [0, 1, 2, 3].forEach(i => kid.to(tl, tPi - .4 + i * .45, .2, { e1: i % 2 ? 30 : 46 }));
    fadeOut(tl, l1, tPo - .3, .3); on(tl, sc, tPo, .4); kid.face(tl, tPo + .2, 'sad'); kid.talk(tl, tPo + .3, 1.6); SHOW(tl, l2, tPo + .1);
    kid.face(tl, tHa, 'angry'); steam(tl, svg, 170, GY - 140, tHa + .1, 1.8); SHOW(tl, l3, tHa + .2);
    on(tl, [pn2.g, ch2], tTh - .6, .5); me.show(tl, tTh - .5); pa.show(tl, tTh - .4); [me, pa].forEach(p => p.breathe(tl, tTh, tTh + 8));
    [0, 1, 2, 3, 4, 5].forEach(i => me.to(tl, tTh + i * .4, .2, { e1: i % 2 ? 30 : 44, e2: i % 2 ? 40 : 30 }));
    notes.forEach((n, i) => { popIn(tl, n, tTh + .2 + i * .35, .4); tl.to(n, { y: -16, duration: 1.4, ease: 'sine.out' }, tTh + .2 + i * .35); });
    SHOW(tl, l4, tTh + .2); me.to(tl, tTh + 1.8, .5, { head: -8 }); me.face(tl, tTh + 2, 'happy'); hearts(tl, svg, 850, 230, tTh + 2.2, 2, { c: GOLD }); pa.face(tl, tTh + 2.3, 'happy');
  };

  // ════════ 第三句 ════════
  // ── 不情愿地做，也做不好：两个孩子都在读书（事情本身是好的 ✓）；左边的孩子不情愿，托着腮，书上的字母飞到他头上又掉下来（也做不好 ✗）；
  //    神不只看做了什么（光照在两本书上，两个 ✓），也看是怎么做的（光照进心里：左边一颗灰的石头心，右边一颗金的心）
  A.willing12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGd = OPT(AT, s, 'itself', t0 + 2.6), tUn = OPT(AT, s, 'unwill', tGd + 1.7), tNw = OPT(AT, s, 'notwell', tUn + 1.9), tWh = OPT(AT, s, 'what', tNw + 1.4), tHo = OPT(AT, s, 'how', tWh + 3.3);
    ground(svg, 40, 960, GY, { a: .34 });
    const mkKid = x => { const k = person(svg, { x, y: GY, h: 130, op: 0, kind: 'child', hair: true }); k.pose(tl, 0, 'sit', .01, SIT); k.face(tl, 0, 'neutral', .01);
      const ch = chair(svg, k, x, GY, 1), top = GY - k.SH - 22, dk = desk(svg, x + 30, x + 140, top, GY); hide(ch, dk);
      return { k, ch, dk, top, bx: x + 84, bk: openBookG(svg, x + 84, top - 12, .7) }; };
    const L = mkKid(150), R = mkKid(620);
    const lt = glow(svg, 480, 70, 46, { a: .85, rays: 12 });
    const rL = rayG(svg, 480, 92, L.bx, L.top - 14, 70, .12), rR = rayG(svg, 480, 92, R.bx, R.top - 14, 70, .12);
    const okT = at_(OK(svg, 480, 150, 40), 480, 136), lGd = lab(svg, 480, 196, '事情本身是好的', { s: 24, c: GREEN });
    const lUn = lab(svg, 205, 412, '不情愿地做', { s: 24, c: BADL }), lNw = lab(svg, 210, 150, '也做不好', { s: 24, c: BADL }), xL = at_(X(svg, 320, 214, 40), 320, 200);
    const okL = at_(OK(svg, L.bx, L.top - 50, 36), L.bx, L.top - 62), okR = at_(OK(svg, R.bx, R.top - 50, 36), R.bx, R.top - 62);
    const lWh = lab(svg, 480, 196, '做了什么', { s: 24, c: GOLD }), lHo = lab(svg, 480, 196, '怎么做的', { s: 24, c: GOLD });
    const lets = ['A', 'B', 'C', 'D'].map((c, i) => { const e = text(svg, L.bx - 12 + i * 8, L.top - 20, c, { s: 22, c: LIGHT, font: 'Cormorant Garamond', wt: 600 }); gsap.set(e, { opacity: 0 }); return e; });
    on(tl, [L.ch, L.dk, R.ch, R.dk], tE - .4, .5); on(tl, [L.bk, R.bk], tE - .3, .4); L.k.show(tl, tE - .3); R.k.show(tl, tE - .2);
    [L.k, R.k].forEach(k => { k.breathe(tl, tE, tHo + 6); k.to(tl, tE + .3, .5, { head: 16 }); });
    popIn(tl, okT, tGd, .4); SHOW(tl, lGd, tGd + .1);
    L.k.pose(tl, tUn, { a1: 40, e1: 130, a2: 34, e2: 76, head: 2, lean: 8 }, .5); L.k.face(tl, tUn + .1, 'frown'); SHOW(tl, lUn, tUn + .3); R.k.face(tl, tUn + .3, 'content');
    lets.forEach((e, i) => { const t = tNw + i * .3; tl.set(e, { opacity: 1 }, t);
      tl.fromTo(e, { x: 0, y: 0 }, { x: -62 + i * 4, y: -56, duration: .5, ease: 'power2.out', immediateRender: false }, t);
      tl.to(e, { x: -90 + i * 12, y: 64, opacity: 0, duration: .7, ease: 'power2.in' }, t + .5); });
    L.k.shakeBody(tl, tNw + .6, .8, .3); popIn(tl, xL, tNw + 1, .4); SHOW(tl, lNw, tNw + .2);
    fadeOut(tl, [okT, lGd], tWh - .3, .3); on(tl, lt, tWh, .7); on(tl, [rL, rR], tWh + .3, .7); popIn(tl, okL, tWh + .9, .4); popIn(tl, okR, tWh + 1.1, .4); SHOW(tl, lWh, OPT(AT, s, 'whatW', tWh + .5));
    const [hx1, hy1] = L.k.chestAt(), [hx2, hy2] = R.k.chestAt();
    const hL = heartStone(svg, hx1, hy1, 15), hR = heartGold(svg, hx2, hy2, 15), cL = rayG(svg, 480, 92, hx1, hy1, 50, .14), cR = rayG(svg, 480, 92, hx2, hy2, 50, .14);
    fadeOut(tl, [okL, okR, lWh, lNw, xL], tHo - .3, .3); tl.to([rL, rR], { opacity: .3, duration: .4 }, tHo - .3);
    on(tl, [cL, cR], tHo, .6); popIn(tl, hL, tHo + .4, .5); popIn(tl, hR, tHo + .6, .5); SHOW(tl, lHo, tHo + .3); sparkle(tl, svg, hx2, hy2, tHo + 1.1, { r: 20 });
    R.k.face(tl, tHo + .8, 'smile'); L.k.face(tl, tHo + .8, 'tired');
  };

  // ── 教会里也常有这样的事：中间一座教堂（屋顶上是空的十字架）；左边一个人慢吞吞地去聚会，两个邻居在后面指指点点（不来会被人说）；
  //    右边一个人一个人扫地（没人做），咬着牙、冒汗；做是做了（✓），可是两个人的心都飘走了（心不在那里）
  A.church12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMe = OPT(AT, s, 'meet', t0 + 3.6), tSa = OPT(AT, s, 'said', tMe + 1.7), tSe = OPT(AT, s, 'serve', tSa + 3.2), tNo = OPT(AT, s, 'none', tSe + 1.4), tTe = OPT(AT, s, 'teeth', tNo + 1.8), tDo = OPT(AT, s, 'done', tTe + 1.8), tHe = OPT(AT, s, 'heart', tDo + 1.5);
    ground(svg, 40, 960, GY, { a: .34 });
    const C = churchG(svg, 520, GY, 200, 140);
    const n1 = person(svg, { x: 60, y: GY, h: 180, op: 0, dress: true, hair: true }); n1.face(tl, 0, 'neutral', .01);
    const n2 = person(svg, { x: 120, y: GY, h: 190, op: 0, beard: true, f: -1 }); n2.face(tl, 0, 'neutral', .01);
    const a = person(svg, { x: 230, y: GY, h: 196, op: 0 }); a.face(tl, 0, 'tired', .01);
    const b = person(svg, { x: 820, y: GY, h: 196, op: 0, hair: true, f: -1 }); b.face(tl, 0, 'neutral', .01);
    const br = broomG(b.root, 100); b.hold(br, 1, 0, 0, 0, 1); b.pose(tl, 0, { a1: 16, e1: 24, a2: 10, e2: 30, lean: 10 }, .01);
    const lSa = lab(svg, 110, 150, '不来会被人说', { s: 24, c: BADL }), lNo = lab(svg, 820, 130, '没人做', { s: 24, c: SOFT }), lTe = lab(svg, 800, 412, '只能咬着牙做了', { s: 24, c: BADL });
    const okA = at_(OK(svg, 440, 160, 36), 440, 148), okB = at_(OK(svg, 860, 160, 36), 860, 148), lDo = lab(svg, 520, 412, '做是做了', { s: 24, c: GREEN });
    const lHe = lab(svg, 520, 60, '可是心不在那里', { s: 26, c: WARM });
    on(tl, C.g, tE - .4, .6); [n1, n2, a, b].forEach((p, i) => { p.show(tl, tE - .3 + i * .08); p.breathe(tl, tE, tHe + 6); });
    n1.to(tl, tE, .01, { f: 1 });
    a.walk(tl, tMe, 400, 1.6, { amp: .6 }); a.to(tl, tMe + .2, .5, { head: 10 });
    a.turn(tl, tSa, -1); n2.pose(tl, tSa + .1, 'point', .4); n2.talk(tl, tSa + .2, 1.6); n1.face(tl, tSa + .3, 'frown'); n1.talk(tl, tSa + .8, 1.2); SHOW(tl, lSa, tSa + .3);
    a.turn(tl, tSa + 1.6, 1); a.walk(tl, tSa + 1.9, 446, .8, { amp: .5 }); n2.pose(tl, tSa + 2, 'relax', .4);
    sweep(tl, b, tSe, tDo - tSe + .8, 1.1); SHOW(tl, lNo, tNo + .1);
    b.face(tl, tTe, 'squeeze'); b.sweat(tl, tTe + .2, 1.8); SHOW(tl, lTe, tTe + .2);
    fadeOut(tl, lNo, tDo - .2, .3); popIn(tl, okA, tDo, .4); popIn(tl, okB, tDo + .2, .4); SHOW(tl, lDo, tDo + .1);
    const [ax, ay] = a.chestAt(), [bx, by] = b.chestAt(), hA = heartG(svg, ax, ay, 13), hB = heartG(svg, bx, by, 13);
    fadeOut(tl, [okA, okB, lSa, lTe], tHe - .2, .3);
    [[hA, -300, -180], [hB, 110, -200]].forEach(([h, dx, dy], i) => { popIn(tl, h, tHe + i * .2, .4); tl.to(h, { x: dx, y: dy, duration: 2.2, ease: 'sine.in' }, tHe + .5 + i * .2); tl.to(h, { opacity: 0, duration: .6 }, tHe + 2.1 + i * .2); });
    SHOW(tl, lHe, tHe + .3); a.face(tl, tHe + .4, 'blank'); b.face(tl, tHe + .5, 'blank');
  };

  // ── 需要的不只是有人在旁边监督，更需要神来改变我们的心：一个人在扫地，心是一块灰石头；旁边一个人抱着胳膊监督、指指点点；
  //    光从上面照下来，照到心上——石头心变成金色的心；他笑了，扫得起劲；监督的人放下胳膊、点点头走开了（叫我们乐意）
  A.change12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWa = OPT(AT, s, 'watch', t0 + 2.2), tCh = OPT(AT, s, 'change', tWa + 1.8), tGl = OPT(AT, s, 'glad', tCh + 2.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const w = person(svg, { x: 400, y: GY, h: 196, op: 0 }); w.face(tl, 0, 'tired', .01); const br = broomG(w.root, 100); w.hold(br, 1, 0, 0, 0, 1);
    w.pose(tl, 0, { a1: 16, e1: 24, a2: 10, e2: 30, lean: 10, head: 8 }, .01);
    const sv = person(svg, { x: 640, y: GY, h: 204, op: 0, beard: true, f: -1 }); sv.face(tl, 0, 'frown', .01); sv.pose(tl, 0, 'cross', .01);
    const [cx, cy] = w.chestAt(), hS = heartStone(svg, cx, cy, 17), hG = heartGold(svg, cx, cy, 17);
    const lt = glow(svg, 400, 70, 46, { a: .85, rays: 12 }), bm = rayG(svg, 400, 92, cx, cy, 70, .15);
    const lWa = lab(svg, 690, 412, '有人在旁边监督', { s: 24, c: SOFT }), lCh = lab(svg, 300, 412, '神来改变我们的心', { s: 24, c: GOLD }), lGl = lab(svg, 300, 412, '叫我们乐意', { s: 26, c: GOLD });
    w.show(tl, tE - .3); sv.show(tl, tE - .2); w.breathe(tl, tE, tGl + 6); sv.breathe(tl, tE, tGl + 6);
    sweep(tl, w, tE + .2, tGl - tE, .7, [14, 24], [24, 16]);
    sv.pose(tl, tWa + .3, 'point', .4); sv.talk(tl, tWa + .4, 1.4); popIn(tl, hS, tWa + .5, .5); SHOW(tl, lWa, tWa + 1); sv.pose(tl, tWa + 2, 'cross', .4);
    on(tl, lt, tCh, .7); on(tl, bm, tCh + .3, .7); SHOW(tl, lCh, tCh + .6); fadeOut(tl, hS, tCh + 1.2, .5); popIn(tl, hG, tCh + 1.3, .6); sparkle(tl, svg, cx, cy, tCh + 1.6, { r: 22 });
    fadeOut(tl, lCh, tGl - .3, .3); SHOW(tl, lGl, tGl + .1); w.face(tl, tGl, 'smile'); w.to(tl, tGl, .4, { head: 0 }); sweep(tl, w, tGl + .4, 4, 1.6, [8, 40], [26, 6]);
    sv.pose(tl, tGl + .5, 'relax', .4); sv.face(tl, tGl + .5, 'smile'); sv.nod(tl, tGl + .8, 1, 8); sv.turn(tl, tGl + 1.6, 1); sv.walk(tl, tGl + 1.8, 900, 1.6); sv.fade(tl, tGl + 3, 0, .5);
    tl.to(bm, { opacity: .45, duration: .6 }, tGl + 1);
  };

  // ════════ 第四句 ════════
  // ── 整章的中心：左边孩子坐在桌边不想读（✗ 孩子做得不好）；右边大人拿着棍子（✗ 他们也没有做得很好）；
  //    上面一团光（但我的天主，你却使之有益于我）——光照到两边：可是神做得好（✓）
  A.center12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNw = OPT(AT, s, 'notwell', t0 + 2.1), tGo = OPT(AT, s, 'god', tNw + 4.3), tCe = OPT(AT, s, 'center', tGo + 3.5), tKi = OPT(AT, s, 'kid', tCe + 2.7), tAd = OPT(AT, s, 'adult', tKi + 1.5), tGw = OPT(AT, s, 'godwell', tAd + 1.9);
    ground(svg, 40, 960, GY, { a: .34 });
    const kid = person(svg, { x: 190, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, SIT); kid.face(tl, 0, 'frown', .01);
    const ch = chair(svg, kid, 190, GY, 1), top = GY - kid.SH - 22, dk = desk(svg, 220, 330, top, GY); hide(ch, dk); const bk = openBookG(svg, 290, top - 12, .7), bkm = mover(bk, 0, 0);
    const ad = person(svg, { x: 790, y: GY, h: 206, op: 0, beard: true, f: -1 }); ad.face(tl, 0, 'angry', .01);
    const rod = rodG(ad.root, 100); ad.hold(rod, 1, 0, 0, -4, 1);
    const lt = glow(svg, 500, 100, 54, { a: .9, rays: 14 });
    const rK = rayG(svg, 500, 124, 250, top - 30, 130, .12), rA = rayG(svg, 500, 124, 770, 236, 130, .12);
    const xA = at_(X(svg, 860, 150, 40), 860, 136), xK = at_(X(svg, 120, 232, 40), 120, 218), okG = at_(OK(svg, 590, 66, 44), 590, 50);
    const lNw = lab(svg, 770, 412, '他们也没有做得很好', { s: 24, c: BADL }), lAd = lab(svg, 770, 412, '大人也做得不好', { s: 24, c: BADL });
    const lQ = lab(svg, 500, 214, '但我的天主，你却使之有益于我', { s: 24, c: GOLD }), lCe = lab(svg, 500, 252, '整章的中心', { s: 24, c: WARM });
    const lKi = lab(svg, 230, 412, '孩子做得不好', { s: 24, c: BADL }), lGw = lab(svg, 500, 214, '可是神做得好', { s: 28, c: GOLD });
    on(tl, [ch, dk], tE - .4, .5); on(tl, bk, tE - .3, .4); kid.show(tl, tE - .3); ad.show(tl, tE - .2); kid.breathe(tl, tE, tGw + 6); ad.breathe(tl, tE, tGw + 6);
    ad.pose(tl, t0 + .3, 'point', .4); ad.talk(tl, t0 + .5, 1.4, 'talkf');
    popIn(tl, xA, tNw + .3, .4); SHOW(tl, lNw, tNw + .2);
    on(tl, lt, tGo, .8); SHOW(tl, lQ, tGo + .3); kid.face(tl, tGo + .4, 'look'); ad.pose(tl, tGo, 'relax', .5);
    tl.to(lt, { scale: 1.2, svgOrigin: '500 100', duration: .8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tCe); SHOW(tl, lCe, tCe + .3);
    kid.face(tl, tKi, 'frown'); bkm.to(tl, tKi + .1, .4, { x: 34 }, 'power2.out'); kid.pose(tl, tKi + .1, { a1: 74, e1: 8 }, .4); popIn(tl, xK, tKi + .4, .4); SHOW(tl, lKi, tKi + .2);
    fadeOut(tl, lNw, tAd - .2, .3); SHOW(tl, lAd, tAd + .1); tl.to(xA, { scale: 1.3, svgOrigin: '860 136', duration: .25, yoyo: true, repeat: 1 }, tAd + .2);
    fadeOut(tl, [lQ, lCe], tGw - .3, .3); SHOW(tl, lGw, tGw + .1); on(tl, [rK, rA], tGw + .2, .8); popIn(tl, okG, tGw + .7, .45); sparkle(tl, svg, 500, 100, tGw + .8, { r: 30 });
    tl.to([xK, xA], { opacity: .25, duration: .6 }, tGw + 1); kid.face(tl, tGw + 1, 'content'); bkm.to(tl, tGw + 1.2, .5, { x: 0 }); kid.pose(tl, tGw + 1.2, SIT, .5); ad.face(tl, tGw + 1.2, 'neutral');
  };

  // ════════ 第五句 ════════
  // ── 欲望像一个大坑：父亲站在坑边（为的是什么？）；为了钱（一袋钱）、为了出名（一顶冠冕）；他把钱和冠冕往坑里扔，掉下去就没了——怎么填都填不满
  A.pit12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 300, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMo = OPT(AT, s, 'money', t0 + 3.6), tFa = OPT(AT, s, 'fame', tMo + 1.2), tPi = OPT(AT, s, 'pit', tFa + 1.1), tFi = OPT(AT, s, 'fill', tPi + 2.1);
    ground(svg, 40, 960, GY, { a: .34 });
    const dad = person(svg, { x: 330, y: GY, h: 196, op: 0, beard: true }); dad.face(tl, 0, 'neutral', .01);
    const q = at_(QM(svg, 400, 104, 50), 400, 86);
    const pu = purseG(svg, 230, 120, 1.3), cr = at_(crown(svg, 430, 134, 1.1), 430, 118);
    const pit = pitG(svg, 680, GY, 320, 110);
    const lMo = lab(svg, 230, 62, '为了钱', { s: 24, c: GOLD }), lFa = lab(svg, 430, 62, '为了出名', { s: 24, c: GOLD });
    const lPi = lab(svg, 680, 200, '欲望像一个大坑', { s: 26, c: BADL }), lFi = lab(svg, 680, 200, '怎么填都填不满', { s: 26, c: BADL });
    dad.show(tl, tE - .3); dad.breathe(tl, tE, tFi + 6); popIn(tl, q, t0 + 1.4, .4); dad.pose(tl, t0 + 1.4, 'think', .5);
    popIn(tl, pu, tMo, .45); SHOW(tl, lMo, tMo + .1); dad.face(tl, tMo + .2, 'grin'); fadeOut(tl, q, tMo, .3);
    popIn(tl, cr, tFa, .45); SHOW(tl, lFa, tFa + .1); dad.pose(tl, tFa, 'relax', .4);
    on(tl, pit, tPi - .2, .6); SHOW(tl, lPi, tPi + .4); dad.face(tl, tPi + .3, 'look');
    // 往坑里扔：先扔钱袋和冠冕，再一把一把扔钱
    const coins = [0, 1, 2, 3, 4, 5].map(i => coinG(svg, 360, 196, 9));
    const T = [tFi - .9, tFi + .1, tFi + .8, tFi + 1.4, tFi + 2, tFi + 2.6, tFi + 3.2, tFi + 3.8];
    T.forEach((t, i) => { dad.pose(tl, t - .3, { a1: 120, e1: 34, lean: -4 }, .25); dad.pose(tl, t, 'give', .25); });
    toss(tl, pu, T[0] + .1, 450, 200, 1); toss(tl, cr, T[1] + .1, 250, 190, 1);
    coins.forEach((c, i) => toss(tl, c, T[2 + i] + .1, 300 + (i % 3) * 30, 120, .8, 60));
    fadeOut(tl, [lMo, lFa], tFi - .3, .3); fadeOut(tl, lPi, tFi - .2, .3); SHOW(tl, lFi, tFi + .1);
    dad.face(tl, tFi + 2.2, 'worry'); dad.to(tl, tFi + 2.4, .5, { head: 16 });
  };

  // ── 他们心里想的：父亲一个大大的想象泡泡——孩子书读好了（小孩捧着书）→ 当个演说家（站在台上，台下一群人）→ 当个官（身上一条金带子）→
  //    家里发达了（房子变大、钱）；父亲脸上有光（笑、身边闪闪发亮）；下面真实的孩子小小的，心是暗的，打着问号——没有人想过
  A.dream12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRe = OPT(AT, s, 'read', t0 + 1.6), tOr = OPT(AT, s, 'orator', tRe + 1.5), tOf = OPT(AT, s, 'official', tOr + 1.8), tRi = OPT(AT, s, 'rich', tOf + 1), tFa = OPT(AT, s, 'face', tRi + 1.7), tSo = OPT(AT, s, 'soul', tFa + 1.4), tNo = OPT(AT, s, 'none', tSo + 1.5);
    ground(svg, 40, 960, GY, { a: .34 });
    const dad = person(svg, { x: 100, y: GY, h: 200, op: 0, beard: true }); dad.face(tl, 0, 'neutral', .01);
    const kid = person(svg, { x: 200, y: GY, h: 112, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const th = bubble(svg, 610, 158, 640, 268, 160, 196, { kind: 'think', c: SOFT }), IN = th.inner, IG = 262;
    const k2 = person(IN, { x: 350, y: IG, h: 92, op: 0, kind: 'child', hair: true }); k2.pose(tl, 0, 'carry', .01); k2.face(tl, 0, 'smile', .01); const b2 = openBookG(IN, 372, 212, .42);
    const pd = podiumG(IN, 470, 560, 222, IG), man = person(IN, { x: 515, y: 222, h: 112, op: 0, hair: true }); man.face(tl, 0, 'smile', .01);
    const cw = crowdG(IN, 580, 680, IG, 4);
    const sash = P(IN, `M${506},${150} L${524},${196}`, { c: GOLD, w: 5, op: 0 });
    const hs = house(IN, 800, IG, 80, 60, { op: 0 }), cs = [0, 1, 2].map(i => coinG(IN, 872 + i * 10, IG - 8 - i * 12, 9));
    const lRe = lab(IN, 360, 92, '书读好了', { s: 22, c: LIGHT }), lOr = lab(IN, 530, 92, '演说家', { s: 22, c: LIGHT }), lOf = lab(IN, 620, 170, '当个官', { s: 22, c: GOLD }), lRi = lab(IN, 810, 92, '家里就发达了', { s: 22, c: LIGHT });
    const lFa = lab(svg, 110, 136, '脸上也有光', { s: 22, c: GOLD });
    const ht = heartG(svg, 204, GY - 64, 10, { fill: 'rgba(80,70,64,.5)', c: '#8a8070' }), q = at_(QM(svg, 236, 238, 40), 236, 224);
    const lSo = lab(svg, 330, 412, '这个孩子的灵魂怎么样？', { s: 24, c: COOL }), lNo = lab(svg, 640, 330, '没有人想过', { s: 26, c: BADL });
    dad.show(tl, tE - .3); kid.show(tl, tE - .2); dad.breathe(tl, tE, tNo + 6); kid.breathe(tl, tE, tNo + 6);
    POP(tl, th, t0 + .2); dad.pose(tl, t0 + .2, 'think', .5); dad.face(tl, t0 + .4, 'grin');
    k2.show(tl, tRe); on(tl, b2, tRe + .1, .4); SHOW(tl, lRe, tRe + .2);
    on(tl, pd, tOr - .1, .4); man.show(tl, tOr); on(tl, cw, tOr + .2, .5); man.gesture(tl, tOr + .4, 2.4, 1); man.talk(tl, tOr + .4, 2.2); SHOW(tl, lOr, tOr + .3);
    on(tl, sash, tOf + .1, .4); SHOW(tl, lOf, tOf + .2); man.pose(tl, tOf + .3, 'wave', .4);
    tl.to(hs.g, { opacity: 1, duration: .4 }, tRi); hs.to(tl, tRi + .2, 1.2, { w: 140, h: 100, rh: 46 }, 'back.out(1.4)'); cs.forEach((c, i) => popIn(tl, c, tRi + .5 + i * .2, .35)); SHOW(tl, lRi, tRi + .2);
    dad.face(tl, tFa, 'happy'); sparkle(tl, svg, 112, 186, tFa + .1, { r: 30 }); sparkle(tl, svg, 112, 186, tFa + .8, { r: 38 }); SHOW(tl, lFa, tFa + .2);
    popIn(tl, ht, tSo, .4); popIn(tl, q, tSo + .3, .4); SHOW(tl, lSo, tSo + .2); kid.face(tl, tSo + .3, 'sad'); kid.to(tl, tSo + .4, .5, { head: -10 });
    SHOW(tl, lNo, tNo + .1); tl.to(ht, { opacity: .35, duration: .8 }, tNo + .3); kid.to(tl, tNo + .5, .5, { head: 12 });
  };

  // ── 今天很多父母：妈妈站在写作业的孩子后面，心里一串：好大学（校门）→ 好工作（写字楼）→ 赚钱（一摞钱）→ 有面子（小汽车）；
  //    这些本身不全是坏事；可是如果读书只是为了这些，孩子心里也冒出同样的泡泡：人活着，就是为了钱和面子
  A.modern12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCo = OPT(AT, s, 'college', t0 + 4.2), tJo = OPT(AT, s, 'job', tCo + 1.5), tMn = OPT(AT, s, 'money', tJo + 1.4), tFa = OPT(AT, s, 'face', tMn + .7), tNb = OPT(AT, s, 'notbad', tFa + 1.2), tOn = OPT(AT, s, 'only', tNb + 2.4), tLe = OPT(AT, s, 'learn', tOn + 3), tLi = OPT(AT, s, 'live', tLe + 1.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const kid = person(svg, { x: 230, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, WRITE); kid.face(tl, 0, 'tired', .01);
    const ch = chair(svg, kid, 230, GY, 1), top = GY - kid.SH - 22, dk = desk(svg, 260, 370, top, GY); hide(ch, dk); const bk = openBookG(svg, 320, top - 12, .7);
    const mom = person(svg, { x: 110, y: GY, h: 192, op: 0, dress: true, hair: true }); mom.face(tl, 0, 'neutral', .01);
    const th = bubble(svg, 680, 140, 520, 200, 160, 176, { kind: 'think', c: SOFT });
    const gate = gateG(svg, 470, 180, 80, 70), off = officeG(svg, 610, 186, 64, 112), cn = mk('g', { opacity: 0 }, svg), car = carG(svg, 880, 186, .78);
    [0, 1, 2, 3].forEach(i => mk('ellipse', { cx: 748, cy: 176 - i * 10, rx: 24, ry: 7, fill: rgba(GOLD, .35), stroke: '#f3d38c', 'stroke-width': 1.8 }, cn));
    const ar = [[514, 150, 566, 150], [650, 150, 712, 150], [784, 150, 828, 150]].map(([a, b, c, d]) => arrowP(svg, a, b, c, d, { c: SOFT, w: 2.2, s: 9 }));
    const lCo = lab(svg, 470, 216, '好大学', { s: 22, c: LIGHT }), lJo = lab(svg, 610, 216, '好工作', { s: 22, c: LIGHT }), lMn = lab(svg, 748, 216, '赚钱', { s: 22, c: GOLD }), lFa = lab(svg, 880, 216, '有面子', { s: 22, c: LIGHT });
    const lNb = lab(svg, 690, 284, '这些本身不全是坏事', { s: 24, c: SOFT }), lOn = lab(svg, 690, 284, '如果读书只是为了这些', { s: 24, c: WARM });
    const kb = bubble(svg, 474, 288, 150, 80, 252, 256, { kind: 'think', c: SOFT }), kc = coinG(kb.inner, 446, 290, 13), kcar = carG(kb.inner, 508, 312, .42);
    gsap.set([kc, kcar], { opacity: 1 });
    const lLi = lab(svg, 640, 412, '人活着，就是为了钱和面子', { s: 26, c: BADL }), up = arrowP(svg, 330, top - 30, 440, 236, { c: WARM, w: 2.4 });
    on(tl, [ch, dk], tE - .4, .5); on(tl, bk, tE - .3, .4); kid.show(tl, tE - .3); mom.show(tl, tE - .2); kid.breathe(tl, tE, tLi + 6); mom.breathe(tl, tE, tLi + 6);
    mom.pose(tl, t0 + .3, 'point', .4); mom.face(tl, t0 + .4, 'frown'); POP(tl, th, t0 + 1.8); mom.pose(tl, t0 + 2, 'cross', .4);
    on(tl, gate, tCo, .4); SHOW(tl, lCo, tCo + .1); drawOn(tl, ar[0], tCo + .7, .4);
    on(tl, off, tJo, .4); SHOW(tl, lJo, tJo + .1); drawOn(tl, ar[1], tJo + .7, .4);
    on(tl, cn, tMn, .4); SHOW(tl, lMn, tMn + .05); drawOn(tl, ar[2], tMn + .3, .3);
    on(tl, car, tFa, .4); SHOW(tl, lFa, tFa + .1); mom.face(tl, tFa + .3, 'smile');
    SHOW(tl, lNb, tNb + .2);
    fadeOut(tl, lNb, tOn - .3, .3); SHOW(tl, lOn, tOn + .2); drawOn(tl, up, tOn + .4, .6);
    POP(tl, kb, tLe + .2); kid.to(tl, tLe + .2, .4, { head: 0 }); kid.face(tl, tLe + .3, 'blank');
    fadeOut(tl, [lOn, up], tLi - .3, .3); SHOW(tl, lLi, tLi + .1); tl.to([kc, kcar], { scale: 1.15, svgOrigin: '474 300', duration: .4, yoyo: true, repeat: 1 }, tLi + .4);
  };

  // ════════ 第六句 ════════
  // ── 神连我们有几根头发都知道：一个大大的头，头发一根一根亮起来，旁边的数字一直往上数；上面一团光；
  //    连这么小的事（一根头发亮成金色）都在神手里；一个孩子读书的事（孩子坐在桌边），当然也在神手里（一圈光把他围起来）
  A.hair12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSm = OPT(AT, s, 'small', t0 + 2.5), tKi = OPT(AT, s, 'kid', tSm + 2.8), tHa = OPT(AT, s, 'hand', tKi + 2.4);
    const hd = headG(svg, 340, 236, 84), ct = countT(svg, 660, 262, { s: 44 }), lt = glow(svg, 660, 84, 46, { a: .86, rays: 12 });
    const lSm = lab(svg, 480, 404, '连这么小的事，都在神手里', { s: 24, c: GOLD });
    const kid = person(svg, { x: 400, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, SIT); kid.face(tl, 0, 'content', .01);
    const ch = chair(svg, kid, 400, GY, 1), top = GY - kid.SH - 22, dk = desk(svg, 430, 540, top, GY); hide(ch, dk); const bk = openBookG(svg, 490, top - 12, .7);
    const dm = domeG(svg, 460, GY, 190), bm = rayG(svg, 660, 108, 470, GY - 150, 150, .12), lHa = lab(svg, 480, 404, '一个孩子读书的事，当然也在神手里', { s: 24, c: GOLD });
    on(tl, hd.g, tE - .4, .6); on(tl, lt, tE - .2, .8); gsap.set(ct, { opacity: 0 }); on(tl, ct, t0 + .2, .3);
    hd.hairs.forEach((h, i) => tl.to(h, { stroke: GOLD, duration: .2 }, t0 + .3 + i * .07));
    count(tl, ct, t0 + .3, 2.1, 0, 100000);
    const one = hd.hairs[13]; tl.to(one, { stroke: '#fff1c8', strokeWidth: 3.6, duration: .3 }, tSm + .2);
    sparkle(tl, svg, 344, 128, tSm + .4, { r: 22 }); SHOW(tl, lSm, tSm + .2);
    fadeOut(tl, [hd.g, ct, lSm], tKi - .3, .4); on(tl, [ch, dk], tKi, .5); on(tl, bk, tKi + .1, .4); kid.show(tl, tKi); kid.breathe(tl, tKi, tHa + 6); kid.to(tl, tKi + .4, .5, { head: 16 });
    on(tl, bm, tHa, .7); on(tl, dm, tHa + .2, .9); SHOW(tl, lHa, tKi + .2); sparkle(tl, svg, 460, GY - 170, tHa + .8, { r: 26 });
  };

  // ── 神用了两种错：左边一格（第一种：逼他读书的人的错）——大人心里想着钱袋（用心不对 ✗），光照到孩子身上，孩子在小板上写字（学会了读书写字）；
  //    右边一格（第二种：他自己偷懒的错）——孩子把书丢在地上去玩球，老师的棍子打下来（挨了打）；上面一团光，两边都照到：用大人的错来成全孩子，用孩子的错来管教孩子
  A.twoerr12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tF1 = OPT(AT, s, 'first', t0 + 3.2), tMo = OPT(AT, s, 'motive', tF1 + 3.7), tGa = OPT(AT, s, 'gain', tMo + 1.6), tLe = OPT(AT, s, 'learn', tGa + 2.6),
      tS2 = OPT(AT, s, 'second', tLe + 3.2), tDi = OPT(AT, s, 'disc', tS2 + 3.5), tBe = OPT(AT, s, 'beat', tDi + 2), tBo = OPT(AT, s, 'both', tBe + 1.5), tUs = OPT(AT, s, 'use', tBo + 2.4), tPe = OPT(AT, s, 'perfect', tUs + 1.8), tTr = OPT(AT, s, 'train', tPe + 2.6);
    const p1 = panelG(svg, 255, 216, 430, 290), p2 = panelG(svg, 745, 216, 430, 290);
    const A1 = person(svg, { x: 100, y: GY, h: 180, op: 0, beard: true }); A1.face(tl, 0, 'neutral', .01); const r1 = rodG(A1.root, 90); A1.hold(r1, 1, 0, 0, -4, 1); A1.pose(tl, 0, { a1: 24, e1: 112 }, .01);
    const K1 = person(svg, { x: 290, y: GY, h: 120, op: 0, kind: 'child', hair: true }); K1.pose(tl, 0, 'sit', .01, WRITE); K1.face(tl, 0, 'tired', .01);
    const c1 = chair(svg, K1, 290, GY, 1), top = GY - K1.SH - 22, d1 = desk(svg, 318, 430, top, GY); hide(c1, d1); const sh = sheetG(svg, 386, top - 22, 64, 40);
    const th = bubble(svg, 204, 118, 110, 66, 128, 176, { kind: 'think', c: SOFT }), pu = purseG(th.inner, 204, 120, .85); gsap.set(pu, { opacity: 1 });
    const xMo = at_(X(svg, 286, 104, 36), 286, 92);
    const K2 = person(svg, { x: 640, y: GY, h: 120, op: 0, kind: 'child', hair: true }); K2.face(tl, 0, 'neutral', .01);
    const bk2 = bookG(svg, 586, GY - 9, 38, 18), ball = ballG(svg, 13), bm = mover(ball, 700, GY - 13);
    const T2 = person(svg, { x: 900, y: GY, h: 196, op: 0, beard: true, f: -1 }); T2.face(tl, 0, 'neutral', .01); const r2 = rodG(T2.root, 100); T2.hold(r2, 1, 0, 0, -4, 1); T2.pose(tl, 0, { a1: 24, e1: 112 }, .01);
    const lt = glow(svg, 500, 40, 30, { a: .88, rays: 10 }), g1 = rayG(svg, 500, 56, 300, GY - 100, 90, .13), g2 = rayG(svg, 500, 56, 650, GY - 100, 90, .13);
    const l1 = lab(svg, 255, 100, '第一种：逼他读书的人的错', { s: 22, c: LIGHT }), l2 = lab(svg, 745, 100, '第二种：他自己偷懒的错', { s: 22, c: LIGHT });
    const lMo = lab(svg, 255, 400, '他们的用心不对', { s: 24, c: BADL }), lLe = lab(svg, 255, 400, '孩子真的学会了读书写字', { s: 24, c: GREEN }), lBe = lab(svg, 745, 400, '他挨了打', { s: 24, c: BADL });
    const lUs = lab(svg, 500, 400, '神两样都用', { s: 26, c: GOLD }), lPe = lab(svg, 255, 400, '用大人的错，来成全孩子', { s: 24, c: GOLD }), lTr = lab(svg, 745, 400, '用孩子的错，来管教孩子', { s: 24, c: GOLD });
    const xA = at_(X(svg, 56, 150, 36), 56, 138), xK = at_(X(svg, 590, 214, 36), 590, 202);
    on(tl, [p1, p2], tE - .4, .6); on(tl, [c1, d1], tE - .3, .4); on(tl, sh.g, tE - .3, .4); [A1, K1, K2, T2].forEach((p, i) => { p.show(tl, tE - .3 + i * .06); p.breathe(tl, tE, tTr + 6); });
    on(tl, ball, tE - .2, .3);
    A1.pose(tl, tF1 + .2, 'point', .4); A1.face(tl, tF1 + .2, 'frown'); SHOW(tl, l1, tF1 + .2);
    POP(tl, th, tMo); popIn(tl, xMo, tMo + .6, .4); SHOW(tl, lMo, tMo + .2); A1.face(tl, tMo + .3, 'grin');
    on(tl, lt, tGa - .2, .6); on(tl, g1, tGa + .1, .7); K1.face(tl, tGa + .3, 'look');
    sh.ink.forEach((e, i) => { tl.set(e, { opacity: 1 }, tLe + i * .5); drawOn(tl, e, tLe + i * .5, .5); }); fadeOut(tl, lMo, tLe - .2, .3); SHOW(tl, lLe, tLe + .2); K1.face(tl, tLe + .6, 'smile'); sparkle(tl, svg, 386, top - 50, tLe + 1, { r: 20 });
    SHOW(tl, l2, tS2 + .2); on(tl, bk2, tS2 + .1, .3); K2.face(tl, tS2 + .3, 'grin'); K2.pose(tl, tS2 + .3, { a1: 70, e1: 20, a2: 40, e2: 30 }, .4);
    const nb = Math.max(2, Math.round((tBe - .9 - tS2) / .7)); for (let i = 0; i < nb; i++) { bm.to(tl, tS2 + .4 + i * .7, .35, { y: GY - 70 }, 'power2.out'); bm.to(tl, tS2 + .75 + i * .7, .35, { y: GY - 13 }, 'power2.in'); }
    on(tl, g2, tDi + .2, .7); T2.walk(tl, tDi, 740, 1); T2.face(tl, tDi + .3, 'frown'); K2.face(tl, tDi + 1, 'worry');
    strike(tl, svg, T2, K2, tBe + .3); SHOW(tl, lBe, tBe + .2); K2.tears(tl, tBe + .4, 1.6);
    popIn(tl, xA, tBo + .2, .4); popIn(tl, xK, tBo + 1.2, .4);
    fadeOut(tl, [lLe, lBe], tUs - .3, .3); SHOW(tl, lUs, tUs + .1); tl.to(lt, { scale: 1.3, svgOrigin: '500 40', duration: .7, yoyo: true, repeat: 1 }, tUs); tl.to([g1, g2], { opacity: 1, duration: .3 }, tUs);
    fadeOut(tl, lUs, tPe - .3, .3); SHOW(tl, lPe, tPe + .1); sparkle(tl, svg, 300, GY - 110, tPe + .5, { r: 22 }); tl.to([xA, xMo], { opacity: .3, duration: .5 }, tPe + .3);
    SHOW(tl, lTr, tTr + .1); K2.face(tl, tTr + .4, 'neutral'); K2.pose(tl, tTr + .5, 'squat', .5); tl.to(bk2, { opacity: 0, duration: .3 }, tTr + 1); tl.to(xK, { opacity: .3, duration: .5 }, tTr + .3);
  };

  // ── 他承认：“确应受惩罚”。前面几章，他抱怨大人和老师（指着他们，气得冒烟）；到了这里，他低下头、手放在胸口——我挨打，也是我应得的
  A.admit12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tQu = OPT(AT, s, 'quote', t0 + 1.2), tCo = OPT(AT, s, 'complain', tQu + 4.3), tAd = OPT(AT, s, 'admit', tCo + 2.2), tDe = OPT(AT, s, 'deserve', tAd + 2.2);
    ground(svg, 40, 960, GY, { a: .34 });
    const kid = person(svg, { x: 320, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const te = person(svg, { x: 610, y: GY, h: 206, op: 0, beard: true, f: -1 }); te.face(tl, 0, 'neutral', .01); const rod = rodG(te.root, 100); te.hold(rod, 1, 0, 0, -4, 1); te.pose(tl, 0, { a1: 24, e1: 112 }, .01);
    const m1 = person(svg, { x: 740, y: GY, h: 190, op: 0, dress: true, veil: true, f: -1 }); m1.face(tl, 0, 'neutral', .01);
    const m2 = person(svg, { x: 850, y: GY, h: 204, op: 0, beard: true, f: -1 }); m2.face(tl, 0, 'neutral', .01);
    const lQ = lab(svg, 480, 70, '“确应受惩罚”', { s: 28, c: GOLD }), lCo = lab(svg, 730, 412, '抱怨过大人和老师', { s: 24, c: BADL }), lDe = lab(svg, 330, 412, '我挨打，也是我应得的', { s: 26, c: LIGHT });
    kid.show(tl, tE - .3); [te, m1, m2].forEach((p, i) => p.show(tl, tE - .2 + i * .08)); [kid, te, m1, m2].forEach(p => p.breathe(tl, tE, tDe + 6));
    SHOW(tl, lQ, tQu); kid.face(tl, tQu + .3, 'look');
    kid.pose(tl, tCo, 'point', .35); kid.face(tl, tCo + .1, 'angry'); kid.talk(tl, tCo + .2, 1.6, 'talkf'); steam(tl, svg, 330, GY - 150, tCo + .3, 1.6); SHOW(tl, lCo, tCo + .2);
    te.face(tl, tCo + .5, 'frown'); m1.face(tl, tCo + .6, 'worry'); m2.face(tl, tCo + .6, 'frown');
    fadeOut(tl, lCo, tAd - .2, .3); kid.pose(tl, tAd, { a1: 32, e1: 118, a2: 10, e2: 20, head: 18 }, .6); kid.face(tl, tAd + .2, 'sad');
    SHOW(tl, lDe, tDe); kid.nod(tl, tDe + .4, 1, 8); te.face(tl, tDe + .6, 'neutral'); m1.face(tl, tDe + .6, 'content'); m2.face(tl, tDe + .6, 'neutral');
  };

  // ════════ 第七句 ════════
  // ── 那些人心里没有为我着想，神却用他们来造就我：三个大人背对着孩子（各想各的钱袋）；光照到孩子身上，孩子长成了少年。
  //    约瑟：哥哥们把穿彩衣的约瑟卖给商人（钱递过去，绳子牵走）——不是为了他以后打算；后来在埃及（金字塔、粮袋），约瑟对下拜的哥哥们说：
  //    从前你们的意思是要害我，但神的意思原是好的（上面一团光），要保全许多人的性命（一群人领到粮食）
  A.joseph12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTh = OPT(AT, s, 'those', t0 + 2.7), tNo = OPT(AT, s, 'notfor', tTh + 1.1), tUs = OPT(AT, s, 'use', tNo + 1.9), tJo = OPT(AT, s, 'joseph', tUs + 3.1),
      tSo = OPT(AT, s, 'sold', tJo + 1.8), tNf = OPT(AT, s, 'notfor2', tSo + 1.8), tLa = OPT(AT, s, 'later', tNf + 2.6), tHa = OPT(AT, s, 'harm', tLa + 1.9), tGo = OPT(AT, s, 'good', tHa + 2.9), tSa = OPT(AT, s, 'save', tGo + 2.4);
    ground(svg, 40, 960, GY, { a: .34 });
    // 第一部分
    const kid = person(svg, { x: 300, y: GY, h: 120, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const yo = person(svg, { x: 300, y: GY, h: 190, op: 0, hair: true }); yo.face(tl, 0, 'content', .01);
    const ads = [620, 720, 820].map((x, i) => { const p = person(svg, { x, y: GY, h: 196 + (i % 2) * 8, op: 0, beard: i !== 1, dress: i === 1, hair: i === 1 }); p.face(tl, 0, 'neutral', .01); return p; });
    const pus = [620, 720, 820].map((x, i) => at_(purseG(svg, x + 24, GY - 236 - (i % 2) * 8, .8), x + 24, GY - 236));
    const lt1 = glow(svg, 300, 70, 44, { a: .85, rays: 12 }), b1 = beamG(svg, 300, 96, GY, 170, .12);
    const lNo = lab(svg, 720, 412, '心里根本没有为我着想', { s: 24, c: BADL }), lUs = lab(svg, 300, 412, '神却用他们来造就我', { s: 24, c: GOLD });
    kid.show(tl, tE - .3); ads.forEach((p, i) => { p.show(tl, tE - .2 + i * .08); p.breathe(tl, tE, tJo); }); kid.breathe(tl, tE, tUs + 1);
    ads.forEach((p, i) => popIn(tl, pus[i], tTh + .2 + i * .15, .4)); kid.face(tl, tTh + .3, 'look');
    ads.forEach((p, i) => p.face(tl, tNo + .1 + i * .1, 'grin')); SHOW(tl, lNo, tNo + .2); kid.face(tl, tNo + .5, 'sad');
    on(tl, lt1, tUs - .2, .7); on(tl, b1, tUs, .7); SHOW(tl, lUs, tUs + .2); kid.fade(tl, tUs + .8, 0, .6); yo.show(tl, tUs + .8, .8); yo.breathe(tl, tUs + .8, tJo); sparkle(tl, svg, 300, GY - 120, tUs + 1.2, { r: 26 });
    const P1 = [lt1, b1, lNo, lUs, ...pus]; fadeOut(tl, P1, tJo - .4, .4); ads.forEach(p => p.fade(tl, tJo - .4, 0, .4)); yo.fade(tl, tJo - .4, 0, .4);
    // 约瑟被卖
    const jo = person(svg, { x: 470, y: GY, h: 186, op: 0, hair: true, dress: '#e0b48c' }); jo.face(tl, 0, 'neutral', .01);
    const brs = [170, 250, 330].map((x, i) => { const p = person(svg, { x, y: GY, h: 196 + (i % 2) * 10, op: 0, beard: true }); p.face(tl, 0, 'frown', .01); return p; });
    const tr = person(svg, { x: 820, y: GY, h: 200, op: 0, beard: true, f: -1 }); tr.face(tl, 0, 'neutral', .01);
    const coins = [0, 1, 2].map(i => coinG(svg, 780 - i * 6, GY - 118 - i * 4, 8)), rope = P(svg, 'M486,262 Q640,300 790,262', { c: '#d9b87c', w: 2.6, op: 0 });
    const lSo = lab(svg, 480, 412, '约瑟的哥哥们卖他', { s: 24, c: BADL }), lNf = lab(svg, 260, 120, '不是为了他以后打算', { s: 24, c: BADL });
    jo.show(tl, tJo); brs.forEach((p, i) => p.show(tl, tJo + .1 + i * .06)); [jo, ...brs].forEach(p => p.breathe(tl, tJo, tLa));
    tr.show(tl, tSo - .2); tr.breathe(tl, tSo, tLa); tr.pose(tl, tSo + .2, 'give', .4); brs[2].pose(tl, tSo + .3, 'reach', .4);
    coins.forEach((c, i) => { popIn(tl, c, tSo + .4 + i * .1, .3); tl.to(c, { x: -420 + i * 6, y: 10, duration: .7, ease: 'power2.inOut' }, tSo + .8 + i * .1); });
    on(tl, rope, tSo + 1, .3); jo.face(tl, tSo + .6, 'cry'); SHOW(tl, lSo, tSo + .2); tr.pose(tl, tSo + 1.4, 'relax', .3);
    tr.turn(tl, tSo + 1.6, 1); tr.walk(tl, tSo + 1.8, 960, 2.2); jo.walk(tl, tSo + 2, 640, 2, { amp: .6 }); tl.to(rope, { x: 150, duration: 2, ease: 'sine.inOut' }, tSo + 2);
    const xNf = at_(X(svg, 250, 150, 36), 250, 138); popIn(tl, xNf, tNf + .3, .4); SHOW(tl, lNf, tNf + .2); brs[2].pose(tl, tNf, 'relax', .4); brs.forEach((p, i) => p.face(tl, tNf + .2 + i * .1, 'grin'));
    // 埃及
    const out1 = [rope, lSo, lNf, xNf, ...coins]; fadeOut(tl, out1, tLa - .4, .4); jo.fade(tl, tLa - .4, 0, .4); tr.fade(tl, tLa - .5, 0, .3); brs.forEach(p => p.fade(tl, tLa - .4, 0, .4));
    const py = pyramidG(svg, 840, GY, 220, 150), sk = [600, 650, 700].map((x, i) => at_(sackG(svg, x, GY, .9 + (i % 2) * .15), x, GY));
    const J = person(svg, { x: 540, y: GY, h: 196, op: 0, hair: true, dress: '#f3d38c', f: -1 }); J.face(tl, 0, 'neutral', .01);
    const [nx, ny] = J.at(J.geom(J.cur).neck), ch = chainG(svg, nx, ny + 22);
    const B = [190, 270, 350].map((x, i) => { const p = person(svg, { x: x - 160, y: GY, h: 196 + (i % 2) * 10, op: 0, beard: true }); p.face(tl, 0, 'worry', .01); return p; });
    const lt2 = glow(svg, 470, 70, 46, { a: .88, rays: 12 });
    const lHa = lab(svg, 470, 412, '从前你们的意思是要害我', { s: 24, c: LIGHT }), lGo = lab(svg, 470, 412, '但神的意思原是好的', { s: 26, c: GOLD }), lSa = lab(svg, 470, 412, '要保全许多人的性命', { s: 26, c: GOLD });
    const cr = crowdG(svg, 600, 760, GY - 2, 4);
    on(tl, py, tLa - .1, .6); sk.forEach((g, i) => on(tl, g, tLa + i * .1, .4)); J.show(tl, tLa); on(tl, ch, tLa + .1, .4); J.breathe(tl, tLa, tSa + 6);
    B.forEach((p, i) => { p.show(tl, tLa + .1 + i * .08); p.walk(tl, tLa + .2, 190 + i * 80, 1.4); p.breathe(tl, tLa + 1.6, tSa + 6); p.pose(tl, tLa + 1.6 + i * .1, 'bow', .5); });
    J.talk(tl, tHa, 2.4); J.gesture(tl, tHa, 2.4, .7); SHOW(tl, lHa, tHa + .1);
    fadeOut(tl, lHa, tGo - .2, .3); on(tl, lt2, tGo - .1, .8); SHOW(tl, lGo, tGo + .1); J.pose(tl, tGo + .3, 'open', .5); J.face(tl, tGo + .4, 'smile');
    B.forEach((p, i) => { p.pose(tl, tGo + 1 + i * .1, 'stand', .5); p.face(tl, tGo + 1.2 + i * .1, 'cry'); });
    fadeOut(tl, lGo, tSa - .2, .3); SHOW(tl, lSa, tSa + .1); on(tl, cr, tSa + .2, .6); sk.forEach((g, i) => tl.to(g, { scale: 1.12, duration: .3, yoyo: true, repeat: 1 }, tSa + .4 + i * .15));
    B.forEach((p, i) => p.face(tl, tSa + .8 + i * .1, 'smile')); sparkle(tl, svg, 470, 70, tSa + .6, { r: 30 });
  };

  // ════════ 讲的人自己的见证 ════════
  // （讲的人自己：用不分男女的小人；不画任何露骨的东西，只画对话框；神只画成光）
  // ── 28岁以前：一个人站到一块写着“情感与欲望”的底座上，底座摇摇晃晃；夜里坐在沙发上抱着手机，一个个对话框冒出来（在网上寻找安慰）；
  //    心是暗的（动机不纯）；对面一个看不清的灰影子（对方的动机我不清楚）；他低下头；后来窗外透进一点光；
  //    一颗心一次又一次填满又漏空（一次又一次的失望），空心越撑越大（加大你的欲望）
  A.phone12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAg = OPT(AT, s, 'age', t0 + 1.4), tVa = OPT(AT, s, 'value', tAg + 1.4), tFe = OPT(AT, s, 'feel', tVa + 2.4), tCr = OPT(AT, s, 'crazy', tFe + 2.4), tNe = OPT(AT, s, 'net', tCr + 2.8),
      tIm = OPT(AT, s, 'impure', tNe + 1.8), tOt = OPT(AT, s, 'other', tIm + 3), tDe = OPT(AT, s, 'deserve', tOt + 2.4), tLa = OPT(AT, s, 'later', tDe + 3.9), tPe = OPT(AT, s, 'peace', tLa + 3.2), tAgn = OPT(AT, s, 'again', tPe + 3.7), tMo = OPT(AT, s, 'more', tAgn + 2.3);
    ground(svg, 40, 960, GY, { a: .34 });
    const me = person(svg, { x: 260, y: GY, h: 190, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const pl = plinthG(svg, 260, GY, 170, 36, '#e0a08c'), plT = text(svg, 260, GY - 11, '情感与欲望', { s: 20, c: BADL, font: 'LXGW WenKai' }); gsap.set(plT, { opacity: 0 });
    const lAg = lab(svg, 260, 112, '28岁以前', { s: 26, c: SOFT });
    const win = winMoon(svg, 110, 120, 130, 110), so = sofaG(svg, 176, 330, GY - me.SH, GY), lt = glow(svg, 110, 120, 44, { a: .7, rays: 8 });
    const ph = screenG(me.root, 0, 0, 22, 36); me.hold(ph, 1, 4, -8);
    const bub = [[392, 238], [436, 198], [376, 168], [458, 152], [410, 124], [476, 232]].map(([x, y], i) => { const g = mk('g', { opacity: 0 }, svg), c = i % 2 ? COOL : BADL;
      mk('rect', { x: x - 24, y: y - 13, width: 48, height: 26, rx: 10, fill: rgba(c, .2), stroke: c, 'stroke-width': 1.8 }, g);
      [0, 1, 2].forEach(k => mk('circle', { cx: x - 10 + k * 10, cy: y, r: 2.4, fill: c }, g)); g._o = `${x} ${y}`; return g; });
    const oth = person(svg, { x: 830, y: GY, h: 186, op: 0, f: -1, c: '#8f9096' }); oth.face(tl, 0, 'blank', .01); const ph2 = screenG(oth.root, 0, 0, 22, 36); oth.hold(ph2, 1, 4, -8);
    const q = at_(QM(svg, 838, 150, 44), 838, 134), dl = P(svg, 'M336,262 Q580,200 800,262', { c: SOFT, w: 2, dash: '5 7', op: 0 });
    const lPe = lab(svg, 620, 60, '不能给你带来真正的安宁', { s: 26, c: COOL });
    const hE = heartEmpty(svg, 640, 236, 40), hF = heartGold(svg, 640, 236, 40);
    const lAgn = lab(svg, 640, 344, '一次又一次的失望', { s: 24, c: BADL }), lMo = lab(svg, 640, 344, '加大你的欲望', { s: 24, c: BADL });
    me.show(tl, tE - .3); me.breathe(tl, tE, tMo + 6);
    SHOW(tl, lAg, tAg + .2);
    on(tl, pl, tVa, .5); me.to(tl, tVa, .6, { y: GY - 36 }, 'power2.out'); me.face(tl, tVa + .4, 'grin'); SHOW(tl, plT, tFe);
    tl.to([pl, plT], { rotation: 2.4, svgOrigin: `260 ${GY}`, duration: .35, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tFe + .3); me.shakeBody(tl, tFe + .3, 2, .5);
    fadeOut(tl, lAg, tCr - .3, .3); me.to(tl, tCr, .5, { y: GY }, 'power2.in'); fadeOut(tl, [pl, plT], tCr + .2, .5); on(tl, [win, so], tCr + .3, .6);
    me.pose(tl, tCr + .6, 'sit', .6, { a1: 44, e1: 104, a2: 30, e2: 96, head: 16 }); me.face(tl, tCr + .7, 'look'); on(tl, ph, tCr + .9, .3);
    bub.forEach((g, i) => popIn(tl, g, tNe + i * .4, .35)); tl.fromTo(ph._lit, { opacity: .5 }, { opacity: 1, duration: .25, yoyo: true, repeat: 7, immediateRender: false }, tNe);
    const [hx, hy] = me.chestAt(), hD = heartG(svg, hx, hy, 12, { fill: 'rgba(60,40,40,.75)', c: '#8a6a60' });
    popIn(tl, hD, tIm + .4, .45); me.face(tl, tIm + .3, 'blank');
    oth.fade(tl, tOt, .5, .6); popIn(tl, q, tOt + .4, .4); on(tl, dl, tOt + .3, .5);
    me.to(tl, tDe, .6, { head: 28 }); me.face(tl, tDe + .2, 'sad'); fadeOut(tl, [...bub, q, dl], tDe + .2, .5); tl.to(ph._lit, { opacity: .12, duration: .6 }, tDe + .3); oth.fade(tl, tDe + .5, 0, .6);
    on(tl, lt, tLa + .2, 1.2); me.to(tl, tLa + .7, .6, { head: -8 }); me.face(tl, tLa + .8, 'look');
    SHOW(tl, lPe, tPe + .2);
    on(tl, hE, tAgn - .2, .4); SHOW(tl, lAgn, tAgn + .2);
    [0, 1, 2].forEach(i => { const t = tAgn + .1 + i * .75; tl.fromTo(hF, { opacity: 0, scale: .3, svgOrigin: '640 236' }, { opacity: 1, scale: 1, svgOrigin: '640 236', duration: .3, immediateRender: false }, t);
      tl.to(hF, { opacity: 0, scale: .2, svgOrigin: '640 236', duration: .35 }, t + .38); tl.fromTo(ph._lit, { opacity: .12 }, { opacity: 1, duration: .2, yoyo: true, repeat: 1, immediateRender: false }, t); });
    fadeOut(tl, lAgn, tMo - .2, .3); SHOW(tl, lMo, tMo + .1); tl.to(hE, { scale: 1.6, svgOrigin: '640 236', duration: 1.4, ease: 'power1.inOut' }, tMo + .1); me.face(tl, tMo + .3, 'tired');
  };

  // ── 后来又把人生的价值建立在钱上：站到一摞钱上；用钱来衡量人的价值（天平：一边钱、一边一个人，钱那边重）；
  //    看别人只看存款数目、身份、职位（头上挂着牌子），指指点点（论断人）；坐到电脑前学赚钱（屏幕上的线往上走、一摞书）——用心不纯，心是暗的，低下头
  A.money12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMn = OPT(AT, s, 'money', t0 + 3.6), tMe = OPT(AT, s, 'measure', tMn + 2), tDp = OPT(AT, s, 'deposit', tMe + 2.4), tId = OPT(AT, s, 'status', tDp + 1.8), tJo = OPT(AT, s, 'post', tId + .9),
      tJu = OPT(AT, s, 'judge', tJo + .6), tLe = OPT(AT, s, 'learn', tJu + 1.4), tIm = OPT(AT, s, 'impure', tLe + 2.6), tDe = OPT(AT, s, 'deserve', tIm + 1.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const me = person(svg, { x: 200, y: GY, h: 190, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const pl = mk('g', { opacity: 0 }, svg); for (let i = 0; i < 4; i++) mk('rect', { x: 130, y: GY - 11 - i * 11, width: 140, height: 11, rx: 5, fill: rgba(GOLD, .3), stroke: '#f3d38c', 'stroke-width': 1.6 }, pl);
    const lMn = lab(svg, 200, 104, '建立在钱上', { s: 24, c: GOLD });
    const sc = scaleG(svg, 410, 150, 120), scC = coinG(sc.beam, 350, 186, 10), scP = mk('g', {}, sc.beam); gsap.set(scC, { opacity: 1 });
    mk('circle', { cx: 470, cy: 178, r: 7, fill: 'none', stroke: LIGHT, 'stroke-width': 2 }, scP); P(scP, 'M460,194 Q470,184 480,194', { c: LIGHT, w: 2 });
    const ppl = [[540, { dress: true, hair: true }], [690, { beard: true }], [840, { hair: true }]].map(([x, o]) => { const p = person(svg, { x, y: GY, h: 190, op: 0, f: -1, ...o }); p.face(tl, 0, 'neutral', .01); return p; });
    const tag = (x, t) => { const g = mk('g', { opacity: 0 }, svg), w = 28 + t.length * 20; mk('rect', { x: x - w / 2, y: 118, width: w, height: 34, rx: 6, fill: 'rgba(243,211,140,.16)', stroke: '#f3d38c', 'stroke-width': 1.8 }, g);
      text(g, x, 142, t, { s: 20, c: GOLD, font: 'LXGW WenKai' }); P(g, `M${x},152 L${x},168`, { c: '#f3d38c', w: 1.6 }); g._o = `${x} 135`; return g; };
    const tg = [tag(540, '存款数目'), tag(690, '身份'), tag(840, '职位')];
    const okJ = at_(OK(svg, 690, 100, 34), 690, 88), xJ1 = at_(X(svg, 540, 100, 34), 540, 88), xJ2 = at_(X(svg, 840, 100, 34), 840, 88), lJu = lab(svg, 690, 412, '论断人', { s: 24, c: BADL });
    const ch = chair(svg, me, 350, GY, 1); hide(ch); const top = GY - me.SH - 30, dk = desk(svg, 380, 540, top, GY); hide(dk); const lp = laptopG(svg, 446, top);
    const bks = [0, 1, 2].map(i => bookG(svg, 512, top - 7 - i * 13, 46, 12, i % 2 ? '#c9d6ea' : '#d9c9a8'));
    const lLe = lab(svg, 450, 412, '努力学习赚钱的知识', { s: 24, c: SOFT }), lIm = lab(svg, 450, 412, '用心不纯', { s: 26, c: BADL });
    me.show(tl, tE - .3); me.breathe(tl, tE, tDe + 6);
    on(tl, pl, tMn - .3, .5); me.to(tl, tMn - .3, .6, { y: GY - 44 }, 'power2.out'); SHOW(tl, lMn, tMn + .2); me.face(tl, tMn + .3, 'grin');
    on(tl, sc.g, tMe, .5); tl.to(sc.beam, { rotation: -12, svgOrigin: sc.o, duration: .8, ease: 'back.out(1.6)' }, tMe + .5); me.pose(tl, tMe + .2, 'point', .4);
    fadeOut(tl, [sc.g, lMn], tDp - .5, .4); me.pose(tl, tDp - .4, 'cross', .4);
    ppl.forEach((p, i) => { p.show(tl, tDp - .6 + i * .1); p.breathe(tl, tDp, tLe); });
    popIn(tl, tg[0], tDp + .2, .4); popIn(tl, tg[1], tId, .4); popIn(tl, tg[2], tJo, .4);
    me.pose(tl, tJu - .2, 'point', .3); popIn(tl, okJ, tJu, .35); popIn(tl, xJ1, tJu + .15, .35); popIn(tl, xJ2, tJu + .3, .35); SHOW(tl, lJu, tJu + .1);
    ppl[0].face(tl, tJu + .3, 'sad'); ppl[2].face(tl, tJu + .4, 'sad'); ppl[1].face(tl, tJu + .4, 'smile');
    fadeOut(tl, [...tg, okJ, xJ1, xJ2, lJu], tLe - .4, .4); ppl.forEach(p => p.fade(tl, tLe - .4, 0, .4)); fadeOut(tl, pl, tLe - .2, .4);
    me.pose(tl, tLe - .4, 'relax', .3); me.to(tl, tLe - .3, .4, { y: GY }, 'power2.in'); me.walk(tl, tLe + .1, 350, .9);
    on(tl, [ch, dk], tLe + .2, .5); on(tl, lp.g, tLe + .4, .4); bks.forEach((b, i) => on(tl, b, tLe + .5 + i * .1, .3));
    me.pose(tl, tLe + 1, 'sit', .5, { a1: 52, e1: 58, a2: 40, e2: 64, head: 14 }); SHOW(tl, lLe, tLe + .2); drawOn(tl, lp.line, tLe + 1.4, 1);
    const [hx, hy] = me.chestAt(), hD = heartG(svg, hx, hy, 12, { fill: 'rgba(60,40,40,.75)', c: '#8a6a60' });
    fadeOut(tl, lLe, tIm - .2, .3); SHOW(tl, lIm, tIm + .1); popIn(tl, hD, tIm + .3, .4);
    me.to(tl, tDe, .6, { head: 30 }); me.face(tl, tDe + .1, 'sad'); tl.to(lp.line, { opacity: .3, duration: .6 }, tDe + .3);
  };

  // ── 转机：关注的赚钱博主（屏幕里一位女士在讲）提到了神的名字（她的话里有一小团光）、提到了真理（一本书）；
  //    一团大光从上面照下来（神借着她让我找到了那位赐安息的主），这个人站起来走到光里，跪下来，安安静静——感谢主
  A.rest12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNa = OPT(AT, s, 'name', t0 + 3.3), tTr = OPT(AT, s, 'truth', tNa + 1.7), tFo = OPT(AT, s, 'found', tTr + 1.6), tRe = OPT(AT, s, 'rest', tFo + 2), tTh = OPT(AT, s, 'thanks', tRe + 1.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const me = person(svg, { x: 220, y: GY, h: 190, op: 0 }); me.pose(tl, 0, 'sit', .01, { a1: 52, e1: 58, a2: 40, e2: 64, head: 6 }); me.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, me, 220, GY, 1); hide(ch); const top = GY - me.SH - 30, dk = desk(svg, 250, 380, top, GY); hide(dk); const lp = laptopG(svg, 316, top);
    const scr = screenG(svg, 660, 196, 300, 200, { lit: '#9fc6ff' }), bl = person(svg, { x: 612, y: 286, h: 120, op: 0, dress: true, hair: true }); bl.face(tl, 0, 'smile', .01);
    const bb = bubble(svg, 730, 146, 124, 76, 640, 186, { c: LIGHT }), sg = glow(bb.inner, 730, 146, 22, { a: .9, rays: 8, op: 1 }), sb = openBookG(bb.inner, 730, 148, .5);
    const lNa = lab(svg, 660, 334, '提到了神的名字', { s: 24, c: GOLD }), lTr = lab(svg, 660, 334, '提到了真理', { s: 24, c: GOLD });
    const lt = glow(svg, 470, 66, 54, { a: .9, rays: 14 }), bm = beamG(svg, 470, 94, GY, 230, .13);
    const lRe = lab(svg, 470, 412, '那位赐安息的主', { s: 26, c: GOLD }), lTh = lab(svg, 690, 300, '感谢主', { s: 28, c: GOLD });
    on(tl, [ch, dk], tE - .4, .5); on(tl, lp.g, tE - .3, .4); drawOn(tl, lp.line, tE - .3, .05); me.show(tl, tE - .3); me.breathe(tl, tE, tTh + 6);
    on(tl, scr, t0 + .2, .5); bl.show(tl, t0 + .4); bl.breathe(tl, t0 + .4, tFo + 1); bl.gesture(tl, t0 + .8, Math.max(1, tFo - t0 - .8), .8); bl.talk(tl, t0 + .8, Math.max(1, tFo - t0 - 1));
    me.to(tl, t0 + .5, .5, { head: 0 }); me.face(tl, t0 + .6, 'look');
    POP(tl, bb, tNa); SHOW(tl, lNa, tNa + .3); me.face(tl, tNa + .4, 'wow');
    tl.to(sg, { opacity: .2, duration: .4 }, tTr); on(tl, sb, tTr + .1, .4); fadeOut(tl, lNa, tTr - .2, .3); SHOW(tl, lTr, tTr + .2);
    on(tl, lt, tFo - .1, .8); on(tl, bm, tFo + .2, .8); fadeOut(tl, [scr, bb, lTr, lp.g, lp.line, ch, dk], tFo + .3, .5); bl.fade(tl, tFo + .3, 0, .5);
    me.pose(tl, tFo + .4, 'stand', .5); me.face(tl, tFo + .5, 'look'); me.walk(tl, tFo + 1, 450, 1.2);
    me.pose(tl, tRe, 'kneelPray', .7); me.face(tl, tRe + .3, 'content'); SHOW(tl, lRe, tRe + .2);
    SHOW(tl, lTh, tTh + .1); me.pose(tl, tTh + .3, 'kneelUp', .7); me.face(tl, tTh + .4, 'happy'); sparkle(tl, svg, 470, 66, tTh + .4, { r: 34 }); hearts(tl, svg, 456, GY - 170, tTh + .8, 2, { c: GOLD });
  };

  // ════════ 第八句 ════════
  // 次序的格子：右边一列四格，从上到下就是次序；四样东西：一团光（爱神）、家人、工作、钱。
  // init 是一开始从上到下的次序；dx 是一开始往右偏多少（enter 时滑进来）；place(tl, t, 新次序, d) 把它们挪到新的格子里
  const stack19 = (svg, init = 'LFWC', dx0 = 36, SX = 690, YS = [100, 168, 236, 304]) => {
    const box = mk('g', { opacity: 0 }, svg); YS.forEach(y => slotG(box, SX, y, 250, 56));
    const T = (g, t, c) => text(g, 24, 8, t, { s: 22, c, font: 'LXGW WenKai' });
    const item = (key, draw) => { const g = mk('g', {}, svg), m = mover(g, SX + dx0, YS[init.indexOf(key)]), inn = mk('g', { opacity: 0 }, g); draw(inn); return { g, m, inn }; };
    const L = item('L', g => { glow(g, -66, 0, 18, { a: .95, rays: 8, op: 1 }); T(g, '爱神', GOLD); }),
      F = item('F', g => { familyG(g, -66, 4); T(g, '家人', LIGHT); }),
      W = item('W', g => { const lp = laptopG(g, -66, 16); gsap.set(lp.g, { opacity: 1, scale: .6, transformOrigin: '50% 100%' }); T(g, '工作', COOL); }),
      C = item('C', g => { [[-80, 6], [-66, -2], [-52, 6]].forEach(([x, y]) => gsap.set(coinG(g, x, y, 9), { opacity: 1 })); T(g, '钱', GOLD); });
    const enter = (tl, it, t, o = 1) => { tl.fromTo(it.inn, { opacity: 0 }, { opacity: o, duration: .45, immediateRender: false }, t); it.m.to(tl, t, .5, { x: SX }, 'power2.out'); };
    const place = (tl, t, ord, d = 1) => ord.forEach((it, k) => { const dx = it === L ? 74 : it === C ? -64 : (k % 2 ? 34 : -30);
      it.m.to(tl, t, d * .3, { x: SX + dx }, 'power2.out'); it.m.to(tl, t + d * .3, d * .45, { y: YS[k] }, 'power2.inOut'); it.m.to(tl, t + d * .75, d * .25, { x: SX }, 'power2.in'); });
    return { box, L, F, W, C, enter, place, SX, YS };
  };
  const darkHeart = (par, x, y, s) => heartG(par, x, y, s, { fill: 'rgba(60,40,40,.8)', c: '#8a6a60' });

  // ── 失了次序的心：右边四个格子排着次序——最上面一团光（爱神在先），下面家人、工作、钱（爱别的在后）；人心里一颗心亮着，金线连到最上面那一格；
  //    后来格子乱了：钱跳到最上面，光掉到最底下、暗下去（现在次序乱了）；心变暗，红线连到钱上，他伸手去够（爱错了地方）；
  //    一圈刺慢慢收紧，围住这颗心（它本身已经是一种惩罚）
  A.order12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFi = OPT(AT, s, 'first', t0 + 7), tAf = OPT(AT, s, 'after', tFi + 1.2), tMe = OPT(AT, s, 'mess', tAf + 2), tWr = OPT(AT, s, 'wrong', tMe + 1.6),
      tNl = OPT(AT, s, 'notlater', tWr + 1.6), tIt = OPT(AT, s, 'itself', tNl + 5.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const me = person(svg, { x: 250, y: GY, h: 200, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const [hx, hy] = me.chestAt(), hG = heartGold(svg, hx, hy, 15), hD = darkHeart(svg, hx, hy, 15), th = thornG(svg, hx, hy, 26);
    const S = stack19(svg), { L, F, W, C } = S, sX = S.SX - 162;
    const tF = text(svg, sX, S.YS[0] + 9, '先', { s: 26, c: GOLD, font: 'LXGW WenKai' }), tA = text(svg, sX, S.YS[3] + 9, '后', { s: 26, c: SOFT, font: 'LXGW WenKai' }); gsap.set([tF, tA], { opacity: 0 });
    const ar = P(svg, `M${sX},${S.YS[0] + 22} L${sX},${S.YS[3] - 22} M${sX - 7},${S.YS[3] - 30} L${sX},${S.YS[3] - 22} L${sX + 7},${S.YS[3] - 30}`, { c: SOFT, w: 2 }); hide(ar);
    const lnD = `M${hx + 20},${hy - 4} Q${hx + 150},${S.YS[0] - 30} ${S.SX - 128},${S.YS[0]}`, ln = P(svg, lnD, { c: GOLD, w: 2.2, dash: '5 6' }), lnB = P(svg, lnD, { c: BADL, w: 2.4, dash: '5 6' }); hide(ln, lnB);
    const l0 = lab(svg, 250, 412, '失了次序的心', { s: 24, c: SOFT }), lMe = lab(svg, 690, 404, '次序乱了', { s: 24, c: BADL }), lWr = lab(svg, 250, 412, '爱错了地方', { s: 24, c: BADL }),
      lIt = lab(svg, 250, 412, '它本身已经是一种惩罚', { s: 24, c: BADL });
    me.show(tl, tE - .3); me.breathe(tl, tE, tIt + 6); on(tl, S.box, tE - .2, .5);
    SHOW(tl, l0, t0 + .2); me.face(tl, t0 + .3, 'look');
    fadeOut(tl, l0, tFi - .2, .3); S.enter(tl, L, tFi); on(tl, tF, tFi + .2, .4); on(tl, hG, tFi + .2, .4); drawOn(tl, ln, tFi + .3, .6); me.face(tl, tFi + .4, 'content');
    S.enter(tl, F, tAf); S.enter(tl, W, tAf + .2); S.enter(tl, C, tAf + .4); drawOn(tl, ar, tAf + .3, .6); on(tl, tA, tAf + .6, .4);
    fadeOut(tl, ln, tMe, .3); S.place(tl, tMe + .1, [C, W, F, L], 1.1); tl.to(L.inn, { opacity: .35, duration: .6 }, tMe + .7); tl.to(hG, { opacity: .5, duration: .4 }, tMe + .3);
    SHOW(tl, lMe, tMe + .3); me.face(tl, tMe + .3, 'worry');
    fadeOut(tl, hG, tWr, .4); on(tl, hD, tWr, .4); drawOn(tl, lnB, tWr + .1, .6); SHOW(tl, lWr, tWr + .2); me.face(tl, tWr + .3, 'blank'); me.pose(tl, tWr + .2, 'reach', .5);
    me.pose(tl, tNl, 'relax', .5); me.face(tl, tNl + .2, 'look'); fadeOut(tl, lMe, tNl, .3);
    fadeOut(tl, lWr, tIt - .2, .3); tl.fromTo(th, { opacity: 0, scale: 1.9, svgOrigin: th._o }, { opacity: 1, scale: 1, svgOrigin: th._o, duration: 1.1, ease: 'power2.in', immediateRender: false }, tIt);
    SHOW(tl, lIt, tIt + .3); me.face(tl, tIt + 1, 'cry'); me.shakeBody(tl, tIt + 1.1, 1.2, .45);
  };

  // ── 嫉妒的人：邻居家开回来一辆新车，还举着奖杯（别人一有好事），他在一旁抱着胳膊皱眉；夜里躺在床上睁着眼，翻来覆去，
  //    脑子里还是那辆车（他就睡不着）；屋里只有他一个（没有人罚他）；胸口一张绿色的锯齿嘴一下一下地咬（是嫉妒在咬他）
  A.envy12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGd = OPT(AT, s, 'good', t0 + 1.6), tSl = OPT(AT, s, 'sleep', tGd + 1.7), tNo = OPT(AT, s, 'nobody', tSl + 1.8), tBi = OPT(AT, s, 'bite', tNo + 1.1);
    ground(svg, 40, 960, GY, { a: .34 });
    const me = person(svg, { x: 300, y: GY, h: 196, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const nb = person(svg, { x: 610, y: GY, h: 196, op: 0, f: -1, hair: true }); nb.face(tl, 0, 'neutral', .01);
    const car = carG(svg, 800, GY, 1.1), cup = cupG(nb.root, 0, -16, 1); nb.hold(cup, 1, 0, 0);
    const BT = GY - 66, bed = bedG(svg, 150, 470, BT, GY), qu = quiltG(svg, 250, 470, BT), win = winMoon(svg, 770, 130, 150, 120); hide(bed, qu);
    const ml = person(svg, { x: 250, y: BT, h: 190, op: 0 }); ml.pose(tl, 0, 'lie', .01); ml.face(tl, 0, 'worry', .01);
    const th = bubble(svg, 560, 128, 180, 100, 330, 236, { kind: 'think', c: SOFT }), car2 = carG(th.inner, 560, 160, .62); gsap.set(car2, { opacity: 1 });
    const [cx, cy] = ml.chestAt(), bite = biteG(svg, cx, cy - 8, 52);
    const lEn = lab(svg, 300, 412, '嫉妒的人', { s: 24, c: GREEN }), lGd = lab(svg, 700, 412, '别人一有好事', { s: 24, c: GOLD }), lSl = lab(svg, 310, 412, '睡不着', { s: 24, c: SOFT }),
      lNo = lab(svg, 560, 136, '没有人罚他', { s: 24, c: SOFT }), lBi = lab(svg, 310, 412, '是嫉妒在咬他', { s: 24, c: GREEN });
    me.show(tl, tE - .3); nb.show(tl, tE - .2); me.breathe(tl, tE, tSl); nb.breathe(tl, tE, tSl); SHOW(tl, lEn, t0 + .4);
    tl.fromTo(car, { opacity: 0, x: 140 }, { opacity: 1, x: 0, duration: .9, ease: 'power2.out', immediateRender: false }, tGd); SHOW(tl, lGd, tGd + .1);
    nb.pose(tl, tGd + .3, 'wave', .4); on(tl, cup, tGd + .4, .3); sparkle(tl, svg, 598, 142, tGd + .6, { r: 24 }); nb.face(tl, tGd + .3, 'happy');
    me.face(tl, tGd + .5, 'frown'); me.pose(tl, tGd + .6, 'cross', .4);
    fadeOut(tl, [car, cup, lEn, lGd], tSl - .4, .35); nb.fade(tl, tSl - .4, 0, .35); me.fade(tl, tSl - .4, 0, .35);
    on(tl, [bed, qu, win], tSl - .3, .5); ml.show(tl, tSl - .2); ml.breathe(tl, tSl, tBi + 6); SHOW(tl, lSl, tSl + .3);
    for (let i = 0; i < 5; i++) ml.to(tl, tSl + .4 + i * .7, .35, { lean: i % 2 ? -90 : -80 }, 'sine.inOut');
    POP(tl, th, tSl + .5); UNPOP(tl, th, tNo - .1); SHOW(tl, lNo, tNo + .2);
    fadeOut(tl, [lSl, lNo], tBi - .2, .3); popIn(tl, bite, tBi + .1, .35); chomp(tl, bite, tBi + .4, 4); SHOW(tl, lBi, tBi + .2);
    ml.face(tl, tBi + .3, 'cry'); ml.shakeBody(tl, tBi + .4, 1.8, .4);
  };

  // ── 贪心的人：身边一堆钱袋，数字从 0 涨到 1,000,000（赚了一百万）；远处虚线画的一座更高的钱山，写着 10,000,000（想要一千万），
  //    他伸手走过去，钱山往后退，怎么也够不着（永远都不满足）；没有别人（没有人惩罚他）；胸口一颗空心越撑越大，他捂着肚子（是贪心在饿他）
  A.greed12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMi = OPT(AT, s, 'million', t0 + 1.4), tTe = OPT(AT, s, 'ten', tMi + 1.6), tNe = OPT(AT, s, 'never', tTe + 1.5), tNo = OPT(AT, s, 'nobody', tNe + 2.4), tHu = OPT(AT, s, 'hungry', tNo + 1.4);
    ground(svg, 40, 960, GY, { a: .34 });
    const me = person(svg, { x: 260, y: GY, h: 196, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const sk = [[112, GY], [162, GY], [137, GY - 46]].map(([x, y]) => sackG(svg, x, y, .9)), n1 = countT(svg, 137, 262, { s: 30 });
    const gh = mk('g', { opacity: 0 }, svg), ghm = mover(gh, 0, 0);
    mk('path', { d: `M640,${GY} L690,${GY - 110} L730,${GY - 150} L770,${GY - 200} L810,${GY - 150} L850,${GY - 110} L900,${GY} Z`, fill: rgba(GOLD, .06), stroke: '#f3d38c', 'stroke-width': 2, 'stroke-dasharray': '7 7' }, gh);
    [[720, GY - 40], [770, GY - 80], [820, GY - 40], [770, GY - 130]].forEach(([x, y]) => mk('circle', { cx: x, cy: y, r: 14, fill: 'none', stroke: 'rgba(243,211,140,.5)', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, gh));
    text(gh, 770, GY - 222, '10,000,000', { s: 30, c: GOLD, font: 'Cormorant Garamond', wt: 500 });
    const lNe = lab(svg, 770, 412, '永远都不满足', { s: 24, c: BADL }), lNo = lab(svg, 480, 112, '没有人惩罚他', { s: 24, c: SOFT }), lHu = lab(svg, 480, 412, '是贪心在饿他', { s: 24, c: BADL });
    me.show(tl, tE - .3); me.breathe(tl, tE, tHu + 6);
    sk.forEach((g, i) => popIn(tl, g, tMi + i * .15, .4)); tl.set(n1, { opacity: 1 }, tMi); count(tl, n1, tMi, 1.3, 0, 1e6); me.face(tl, tMi + .4, 'happy');
    on(tl, gh, tTe, .6); me.face(tl, tTe + .3, 'look'); me.pose(tl, tTe + .4, 'reach', .5);
    me.walk(tl, tNe, 480, 2); ghm.to(tl, tNe + .2, 2.2, { x: 150 }, 'power1.inOut'); tl.to(gh, { opacity: .55, duration: 2 }, tNe + .2); me.pose(tl, tNe + 2.1, 'reach', .4); SHOW(tl, lNe, tNe + .3);
    tl.to(n1, { opacity: .35, duration: .6 }, tNe + .6); SHOW(tl, lNo, tNo + .1); me.face(tl, tNo + .2, 'worry');
    const [hx, hy] = me.chestAt(), hE = heartEmpty(svg, hx, hy + 6, 14);
    fadeOut(tl, lNo, tHu - .2, .3); popIn(tl, hE, tHu, .4); tl.to(hE, { scale: 2.1, svgOrigin: hE._o, duration: 1.6, ease: 'power1.inOut' }, tHu + .4);
    me.pose(tl, tHu + .1, 'hug', .5); me.face(tl, tHu + .2, 'tired'); SHOW(tl, lHu, tHu + .2);
  };

  // ── 爱生气的人：同事随口一句话（气泡里一道曲线），他脸一沉，头上冒烟；太阳从左边走到右边落下去、月亮出来（他气一整天），他还在冒烟；
  //    同事早就高高兴兴地走了；他背上压着一块大石头，自己背着（生气是拿别人的错误来惩罚自己）
  A.anger12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWo = OPT(AT, s, 'word', t0 + 1.9), tDa = OPT(AT, s, 'day', tWo + 1.3), tSo = OPT(AT, s, 'some', tDa + 1.6), tSe = OPT(AT, s, 'self', tSo + .9);
    ground(svg, 40, 960, GY, { a: .34 });
    const me = person(svg, { x: 330, y: GY, h: 196, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const co = person(svg, { x: 600, y: GY, h: 196, op: 0, f: -1, hair: true }); co.face(tl, 0, 'neutral', .01);
    const bW = bubble(svg, 650, 150, 120, 56, 618, 196, { c: LIGHT }); P(bW.inner, 'M612,150 q8,-10 16,0 t16,0 t16,0 t16,0', { c: LIGHT, w: 2.4 });
    const sun = mk('g', { opacity: 0 }, svg), sm = mover(sun, 120, 160); mk('circle', { cx: 0, cy: 0, r: 18, fill: 'rgba(255,214,140,.4)', stroke: '#ffd890', 'stroke-width': 2.4 }, sun);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; P(sun, `M${(26 * Math.cos(a)).toFixed(1)},${(26 * Math.sin(a)).toFixed(1)} L${(35 * Math.cos(a)).toFixed(1)},${(35 * Math.sin(a)).toFixed(1)}`, { c: '#ffd890', w: 2.2 }); }
    const moon = mk('path', { d: 'M866,92 A20,20 0 1 0 866,132 A15,15 0 1 1 866,92 Z', fill: 'rgba(255,236,190,.5)', stroke: '#ffe7b0', 'stroke-width': 1.8, opacity: 0 }, svg);
    const [mx, my] = me.headAt(), st = stoneG(svg, 312, GY - 142, .8);
    const lWo = lab(svg, 640, 412, '别人一句话', { s: 24, c: LIGHT }), lDa = lab(svg, 330, 412, '他气一整天', { s: 24, c: BADL }), lSe = lab(svg, 480, 412, '拿别人的错误来惩罚自己', { s: 24, c: BADL });
    me.show(tl, tE - .3); co.show(tl, tE - .2); me.breathe(tl, tE, tSe + 6); co.breathe(tl, tE, tDa);
    co.talk(tl, tWo, 1); POP(tl, bW, tWo + .1); SHOW(tl, lWo, tWo + .2); me.face(tl, tWo + .6, 'angry'); me.pose(tl, tWo + .7, 'cross', .4); steam(tl, svg, mx, my - 34, tWo + .8, 1.4);
    UNPOP(tl, bW, tDa - .2); fadeOut(tl, lWo, tDa - .2, .3); co.face(tl, tDa, 'smile'); co.turn(tl, tDa + .1, 1); co.walk(tl, tDa + .3, 990, 2.4);
    on(tl, sun, tDa - .3, .4); sm.to(tl, tDa, 2.6, { x: 860 }, 'none'); sm.to(tl, tDa, 1.3, { y: 64 }, 'sine.out'); sm.to(tl, tDa + 1.3, 1.3, { y: 170 }, 'sine.in');
    fadeOut(tl, sun, tDa + 2.3, .4); on(tl, moon, tDa + 2.4, .6); steam(tl, svg, mx, my - 34, tDa + .2, 2.8); SHOW(tl, lDa, tDa + .2);
    me.face(tl, tSo, 'tired'); fadeOut(tl, lDa, tSe - .2, .3);
    me.pose(tl, tSe + .1, { lean: 22, head: 12, a1: 34, e1: 50, a2: 26, e2: 56 }, .6); popIn(tl, st, tSe + .3, .45); me.face(tl, tSe + .5, 'sad'); SHOW(tl, lSe, tSe + .5);
    me.shakeBody(tl, tSe + 1, 1.4, .3);
  };

  // ── “任凭”：上面一团光；一个人转过身，背着光往右走，走向一堆他想要的东西（钱、奖杯、手机）（神的审判有时候就是任凭）；
  //    他把东西都抱到怀里（让人得到他想要的）；一圈圈绳子缠上来，把他捆住，他挣不开（然后被他自己想要的捆住）
  A.giveover12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRp = OPT(AT, s, 'renping', t0 + 1.8), tGe = OPT(AT, s, 'get', tRp + 2), tBo = OPT(AT, s, 'bound', tGe + 2.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const lt = glow(svg, 200, 90, 50, { a: .88, rays: 12 }), bm = beamG(svg, 200, 116, GY, 190, .11);
    const me = person(svg, { x: 232, y: GY, h: 196, op: 0, f: -1 }); me.face(tl, 0, 'look', .01);
    const cn = mk('g', { opacity: 0 }, svg); [[690, GY - 8], [706, GY - 8], [698, GY - 20], [722, GY - 8]].forEach(([x, y]) => gsap.set(coinG(cn, x, y, 9), { opacity: 1 }));
    const cp = cupG(svg, 770, GY - 26, 1.1), ph = screenG(svg, 850, GY - 34, 30, 50);
    const XF = 620, ropes = [GY - 150, GY - 118, GY - 86].map((y, i) => P(svg, `M${XF - 34},${y} a34,11 ${-8 + i * 6} 1 0 68,0 a34,11 ${-8 + i * 6} 1 0 -68,0`, { c: '#d9b87c', w: 2.8 })); hide(...ropes);
    const lRp = lab(svg, 300, 412, '任凭', { s: 26, c: SOFT }), lGe = lab(svg, 640, 412, '得到他想要的', { s: 24, c: GOLD }), lBo = lab(svg, 640, 412, '被他自己想要的捆住', { s: 24, c: BADL });
    on(tl, lt, tE - .4, .8); on(tl, bm, tE - .2, .8); me.show(tl, tE - .3); me.breathe(tl, tE, tBo + 6); on(tl, [cn, cp, ph], tE - .1, .5);
    me.turn(tl, t0 + .2, 1); me.face(tl, t0 + .3, 'grin'); me.walk(tl, t0 + .5, XF, 2.2); tl.to(bm, { opacity: .45, duration: 1.4 }, t0 + 1); SHOW(tl, lRp, tRp + .1);
    fadeOut(tl, lRp, tGe - .2, .3); me.pose(tl, tGe, 'carry', .5); SHOW(tl, lGe, tGe + .3);
    tl.to(cn, { x: XF + 26 - 706, y: -108, duration: .6, ease: 'power2.inOut' }, tGe + .2); tl.to(cp, { x: XF + 30 - 770, y: GY - 150 - (GY - 26), duration: .6, ease: 'power2.inOut' }, tGe + .35);
    tl.to(ph, { x: XF + 34 - 850, y: GY - 124 - (GY - 34), duration: .6, ease: 'power2.inOut' }, tGe + .5); me.face(tl, tGe + .6, 'happy');
    fadeOut(tl, lGe, tBo - .2, .3); ropes.forEach((r, i) => drawOn(tl, r, tBo + .2 + i * .35, .6)); SHOW(tl, lBo, tBo + .3);
    me.face(tl, tBo + .8, 'cry'); me.shakeBody(tl, tBo + 1, 1.6, .6); tl.to([cn, cp, ph], { opacity: .55, duration: .8 }, tBo + 1.2);
  };

  // ── 出路：还是那一列格子，次序是乱的（钱在最上面，光在最底下、暗着），人心是暗的、围着刺（心既然是因为次序乱了才受苦）；
  //    一道箭头从最底下指到最上面（出路）；光升回最上面、亮起来，钱、工作、家人回到下面（出路就是让次序回来）；心又亮了，刺掉下去（爱神在先）
  A.reorder12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBe = OPT(AT, s, 'because', t0 + 2.4), tWa = OPT(AT, s, 'way', tBe + 4), tGo = OPT(AT, s, 'god', tWa + 2.6);
    ground(svg, 40, 960, GY, { a: .34 });
    const me = person(svg, { x: 250, y: GY, h: 200, op: 0 }); me.face(tl, 0, 'sad', .01);
    const [hx, hy] = me.chestAt(), hD = darkHeart(svg, hx, hy, 15), hG = heartGold(svg, hx, hy, 15), th = thornG(svg, hx, hy, 26);
    const S = stack19(svg, 'CWFL', 0), { L, F, W, C } = S, ax = S.SX + 150;
    const ar = arrowP(svg, ax, S.YS[3], ax, S.YS[0], { c: GOLD, w: 2.6 }), lOut = lab(svg, ax, S.YS[0] - 34, '出路', { s: 24, c: GOLD });
    const ln = P(svg, `M${hx + 20},${hy - 4} Q${hx + 150},${S.YS[0] - 30} ${S.SX - 128},${S.YS[0]}`, { c: GOLD, w: 2.2, dash: '5 6' }); hide(ln);
    const lBe = lab(svg, 250, 412, '次序乱了才受苦', { s: 24, c: BADL }), lWa = lab(svg, 690, 404, '让次序回来', { s: 24, c: GOLD }), lGo = lab(svg, 250, 412, '爱神在先', { s: 26, c: GOLD });
    me.show(tl, tE - .3); me.breathe(tl, tE, tGo + 6); on(tl, S.box, tE - .3, .5); [C, W, F].forEach(it => S.enter(tl, it, tE - .2)); S.enter(tl, L, tE - .2, .35);
    on(tl, [hD, th], tE - .2, .5);
    drawOn(tl, ar, t0 + 1.3, .7); SHOW(tl, lOut, t0 + 1.6);
    tl.to(th, { scale: 1.12, svgOrigin: th._o, duration: .25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tBe + .3); me.face(tl, tBe + .3, 'cry'); me.shakeBody(tl, tBe + .4, 1.2, .4); SHOW(tl, lBe, tBe + 1);
    S.place(tl, tWa + .2, [L, F, W, C], 1.3); tl.to(L.inn, { opacity: 1, duration: .6 }, Math.max(tWa + .9, tGo - .1)); sparkle(tl, svg, S.SX - 66, S.YS[0], tWa + 1.4, { r: 24 }); SHOW(tl, lWa, tWa + .8); fadeOut(tl, [ar, lOut], tWa + .2, .4);
    fadeOut(tl, lBe, tGo - .2, .3); fadeOut(tl, hD, tGo, .4); on(tl, hG, tGo, .4); tl.to(th, { y: 140, opacity: 0, duration: .8, ease: 'power2.in' }, tGo + .1);
    drawOn(tl, ln, tGo + .2, .6); SHOW(tl, lGo, tGo + .1); me.face(tl, tGo + .3, 'content'); sparkle(tl, svg, hx, hy, tGo + .4, { r: 22 });
  };

  // ════════ 收尾 ════════
  // ── 留一个问题：讲的人（不分男女的小人）托着下巴想（是我自己在想的）；身边浮出几件正在做的事：洗碗、电脑上的工作、读书（我现在做的事情里面）；
  //    其中洗碗那一件灰蒙蒙的，他看着叹气（哪一件是不情愿做的）；他跪下来祷告，上面一团光（我能不能求神）；
  //    那件事亮起来、旁边一颗金色的心，他站起来笑了（把它变成我乐意做的）
  A.wish12 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMi = OPT(AT, s, 'mine', t0 + 1.8), tWh = OPT(AT, s, 'which', tMi + 1.8), tUn = OPT(AT, s, 'unwill', tWh + 1.7), tAs = OPT(AT, s, 'ask', tUn + 2.4), tGl = OPT(AT, s, 'glad', tAs + 1.2);
    ground(svg, 40, 960, GY, { a: .34 });
    const me = person(svg, { x: 300, y: GY, h: 196, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const card = (x, y, draw) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 62, y: y - 46, width: 124, height: 92, rx: 10, fill: 'rgba(16,15,14,.6)', stroke: 'rgba(217,201,168,.55)', 'stroke-width': 2 }, g); draw(g, x, y); g._o = `${x} ${y}`; return g; };
    const dish = card(570, 140, (g, x, y) => { mk('ellipse', { cx: x, cy: y + 14, rx: 38, ry: 12, fill: 'rgba(242,227,194,.12)', stroke: LIGHT, 'stroke-width': 2.2 }, g); mk('ellipse', { cx: x, cy: y + 12, rx: 18, ry: 5, fill: 'none', stroke: LIGHT, 'stroke-width': 1.4 }, g);
      [[-22, -12, 6], [-6, -22, 4], [12, -14, 7], [26, -26, 3]].forEach(([dx, dy, r]) => mk('circle', { cx: x + dx, cy: y + dy, r, fill: 'none', stroke: COOL, 'stroke-width': 1.4 }, g)); });
    const work = card(725, 140, (g, x, y) => { const lp = laptopG(g, x, y + 30); gsap.set(lp.g, { opacity: 1 }); });
    const read = card(880, 140, (g, x, y) => { gsap.set(openBookG(g, x, y + 4, .75), { opacity: 1 }); });
    const fog = mk('rect', { x: 508, y: 94, width: 124, height: 92, rx: 10, fill: 'rgba(40,42,48,.62)', opacity: 0 }, svg);
    const q = at_(QM(svg, 300, 120, 54), 300, 104), lt = glow(svg, 300, 72, 46, { a: .88, rays: 12 }), bm = beamG(svg, 300, 98, GY, 170, .11), hg = heartGold(svg, 624, 96, 12);
    const lUn = lab(svg, 570, 216, '不情愿做', { s: 22, c: BADL }), lGl = lab(svg, 570, 216, '乐意做', { s: 24, c: GOLD });
    me.show(tl, tE - .3); me.breathe(tl, tE, tGl + 6); popIn(tl, q, t0 + .4, .4);
    me.pose(tl, tMi, 'think', .5); me.face(tl, tMi + .2, 'look');
    [dish, work, read].forEach((g, i) => popIn(tl, g, tWh + .2 + i * .25, .45)); fadeOut(tl, q, tWh + .2, .3);
    on(tl, fog, tUn + .3, .5); tl.to(dish, { x: 4, duration: .1, yoyo: true, repeat: 5 }, tUn + .4); me.pose(tl, tUn + .2, 'relax', .4); me.face(tl, tUn + .3, 'tired'); SHOW(tl, lUn, tUn + .6);
    me.pose(tl, tAs, 'kneelPray', .7); me.face(tl, tAs + .3, 'content'); on(tl, lt, tAs + .3, .8); on(tl, bm, tAs + .5, .8);
    fadeOut(tl, fog, tGl + .2, .6); fadeOut(tl, lUn, tGl + .6, .3); SHOW(tl, lGl, tGl + 1); popIn(tl, hg, tGl + .8, .4); sparkle(tl, svg, 570, 140, tGl + .9, { r: 30 });
    me.pose(tl, tGl + .7, 'stand', .6); me.face(tl, tGl + 1, 'happy');
  };

  // ════════ 下一次 ════════
  // ── 第十三章：小奥古斯丁坐在桌边，一本封面写着 ΑΒΓ 的希腊文书，他皱眉推开（很讨厌读希腊文）；换成一本故事书，他读得笑了（却很爱读拉丁文的故事）；
  //    书上方浮出书里的故事：一顶王冠、一颗裂开的心、一艘开走的船（读到迦太基女王狄多……）——不画死；他哭了（哭得很伤心）；
  //    他身后一团光，他背对着光，一点也不回头；一滴眼泪上打个 ✗（从来没有为自己离开神流过一滴眼泪）；最后两本小书（分两次来讲）
  A.next13 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGr = OPT(AT, s, 'greek', t0 + 4.4), tLa = OPT(AT, s, 'latin', tGr + 1.6), tDi = OPT(AT, s, 'dido', tLa + 2.8), tCr = OPT(AT, s, 'cry', tDi + 4.2),
      tNe = OPT(AT, s, 'never', tCr + 1.6), tTe = OPT(AT, s, 'tear', tNe + 2.6), tTw = OPT(AT, s, 'two', tTe + 2);
    ground(svg, 40, 960, GY, { a: .34 });
    const lt = glow(svg, 150, 110, 50, { a: .85, rays: 12 });
    const kid = person(svg, { x: 470, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, SIT); kid.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, kid, 470, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 500, 650, top, GY); hide(dk);
    const gk = mk('g', { opacity: 0 }, svg), gkm = mover(gk, 0, 0); gsap.set(bookG(gk, 572, top - 22, 40, 44, COOL), { opacity: 1 }); text(gk, 575, top - 16, 'ΑΒΓ', { s: 15, c: COOL, font: 'Cormorant Garamond', wt: 600 });
    const sb = openBookG(svg, 572, top - 12, .62);
    const th = bubble(svg, 720, 116, 230, 116, 600, top - 40, { kind: 'think', c: SOFT });
    gsap.set(crown(th.inner, 650, 126, .75), { opacity: 1 }); const hb = heartG(th.inner, 714, 120, 14, { op: 1 }); P(th.inner, 'M714,108 l-5,8 l6,6 l-4,9', { c: '#1a1612', w: 2.6 });
    const sh = mk('g', {}, th.inner), shm = mover(sh, 778, 130); P(sh, 'M-20,0 L20,0 L13,9 L-13,9 Z', { c: '#a9cdea', w: 2, fill: 'rgba(169,205,234,.2)' }); P(sh, 'M0,0 L0,-26 M0,-24 L15,-6 L0,-6', { c: '#a9cdea', w: 1.8 });
    const drop = mk('path', { d: 'M380,206 Q394,226 380,236 Q366,226 380,206 Z', fill: 'rgba(169,205,234,.3)', stroke: '#a9cdea', 'stroke-width': 2 }, svg); gsap.set(drop, { opacity: 0 }); const xD = at_(X(svg, 380, 236, 40), 380, 222);
    const bk1 = bookG(svg, 830, GY - 28, 40, 54, SAND), bk2 = bookG(svg, 890, GY - 28, 40, 54, COOL);
    const l0 = lab(svg, 500, 40, '下一次 · 第十三章', { s: 26, c: GOLD }), lGr = lab(svg, 470, 412, '讨厌读希腊文', { s: 24, c: COOL }), lLa = lab(svg, 470, 412, '爱读拉丁文的故事', { s: 24, c: GOLD }),
      lDi = lab(svg, 720, 210, '迦太基女王狄多', { s: 22, c: SOFT }), lCr = lab(svg, 470, 412, '哭得很伤心', { s: 24, c: COOL }), lNe = lab(svg, 150, 216, '离开神', { s: 24, c: SOFT });
    on(tl, [ch, dk], tE - .4, .5); on(tl, gk, tE - .3, .4); kid.show(tl, tE - .3); kid.breathe(tl, tE, tTw + 6); SHOW(tl, l0, t0 + .3);
    kid.face(tl, tGr, 'frown'); kid.pose(tl, tGr + .1, { a1: 76, e1: 6 }, .4); gkm.to(tl, tGr + .3, .5, { x: 60 }, 'power2.out'); tl.to(gk, { opacity: .35, duration: .4 }, tGr + .6); SHOW(tl, lGr, tGr + .3);
    fadeOut(tl, [gk, lGr], tLa - .2, .3); on(tl, sb, tLa + .1, .4); kid.pose(tl, tLa + .1, WRITE, .5); kid.face(tl, tLa + .4, 'happy'); SHOW(tl, lLa, tLa + .4);
    fadeOut(tl, lLa, tDi - .2, .3); POP(tl, th, tDi + .2); SHOW(tl, lDi, tDi + .8); shm.to(tl, tDi + 1.4, 2, { x: 812 }, 'sine.in'); tl.to(sh, { opacity: 0, duration: .8 }, tDi + 2.6);
    tl.to(hb, { scale: 1.15, svgOrigin: '714 120', duration: .3, yoyo: true, repeat: 3 }, tDi + 1.6); kid.face(tl, tDi + 1, 'sad');
    kid.face(tl, tCr, 'cry'); kid.tears(tl, tCr + .1, 2.4); SHOW(tl, lCr, tCr + .2);
    UNPOP(tl, th, tNe - .1); fadeOut(tl, [lDi, lCr], tNe - .1, .3); on(tl, lt, tNe, .9); SHOW(tl, lNe, tNe + 1.8); kid.face(tl, tNe + .3, 'neutral');
    on(tl, drop, tTe, .4); popIn(tl, xD, tTe + .5, .35);
    fadeOut(tl, [drop, xD, lNe], tTw - .2, .4); popIn(tl, bk1, tTw + 1.4, .4); popIn(tl, bk2, tTw + 1.7, .4);
  };
})();
