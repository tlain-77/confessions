// 第二十讲（卷一第十四章 · 识字出于自由的好奇心）里每一个例子的火柴人动画（一）：开头、通读后的总览、第一句到第四句。
// 第五句到第八句在 fig22b.js，第九句和收尾在 fig22c.js；这一讲新画的小东西（猪、猪槽、果树、石版、空十字架、油灯、杯子、钥匙、音符……）导出成 window.FIG22H。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13.js（window.FIG13H）、fig16.js（window.FIG16H）、fig17.js（window.FIG17H）、fig18.js（window.FIG18H）、
// fig20.js（window.FIG20H）、fig21.js（window.FIG21H）的画法；挂到 window.ANIMS 上，场景表 self22_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊、眼睛：只画成光（glow）；十字架只画空的十字架。
// 浪子的比喻只画浪子自己（父亲不画）；荷马的史诗只当成书里的故事（画在书卷、画框里），书里的神明不画。
// 圣经和历史里的人（奥古斯丁、莫妮卡、荷马、加尔文）和比方里的人照常画成人。例子都是真实的事（圣经、历史、日常生活）。
// 字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, haha, rgba, base, OPT, desk, chair, house, rain } = window.FIG;
  const { hide, fadeOut, X, OK, QM, heartG, bibleG } = window.FIG13H;
  const { rodG, tEnter, P, on, drawOn } = window.FIG16H;
  const { scrollG, podiumG, arrowP, held, popIn } = window.FIG17H;
  const { beamG, panelG, at_ } = window.FIG18H;
  const { shipG, wallsG, chalkG, L, rnd, COOL, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND, CLAY, SIT, READ, WRITE20 } = window.FIG20H;
  const { combG, slateH, LT, rockG } = window.FIG21H;
  const A = window.ANIMS;
  const HONEY = '#f0c060', PINK = '#e8b4a8', GALL = '#86a868', GRAYN = '#8a8478';

  // ── 这一讲新画的小东西 ──
  // 撒下来的一层粉（苦胆）：从 (x, y0) 一带落到 y1，n 粒，从 t 起 d 秒里陆续落下，落下以后留在那里
  //   o.w：出口的宽；o.sp：落下时往两边散开多远；o.off：整体往左右偏多少
  const sprinkle = (tl, par, x, y0, y1, t, d = 1.2, o = {}) => { const n = o.n || 16, w = o.w || 12, sp = o.sp || 0, off = o.off || 0, c = o.c || GALL;
    for (let i = 0; i < n; i++) { const dot = mk('circle', { cx: (x + (rnd(i, 3) - .5) * w).toFixed(1), cy: y0, r: (1.8 + rnd(i, 5) * 1.6).toFixed(1), fill: c, opacity: 0 }, par);
      const t1 = t + d * i / n; tl.set(dot, { opacity: .95 }, t1);
      tl.fromTo(dot, { x: 0, y: 0 }, { x: off + (rnd(i, 9) - .5) * 2 * sp, y: y1 - y0 + (rnd(i, 7) - .5) * 10, duration: .55, ease: 'power1.in', immediateRender: false }, t1); } };
  // 拿在手里的小瓶子（原点在手上；瓶口朝下拿着：hold 时 rot 给 180）
  const shakerH = par => { const g = held(mk('g', { opacity: 0 }, par));
    mk('rect', { x: -10, y: -38, width: 20, height: 30, rx: 5, fill: rgba(GALL, .45), stroke: GALL, 'stroke-width': 2.2 }, g);
    mk('rect', { x: -11, y: -46, width: 22, height: 9, rx: 3, fill: 'rgba(160,164,154,.75)', stroke: '#a0a49a', 'stroke-width': 1.6 }, g); return g; };
  // 一张写满字的纸（中心 (x, y)）
  const pageG = (par, x, y, w, h, lines, s = 16) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 3, fill: 'rgba(246,239,224,.92)', stroke: LIGHT, 'stroke-width': 1.4 }, g);
    lines.forEach((t, i) => text(g, x, y - h / 2 + s + 6 + i * (s + 7), t, { s, c: 'rgba(52,44,36,.92)', font: 'Cormorant Garamond', wt: 500, ls: '0.1em' }));
    g._o = `${x} ${y}`; return g; };
  // 一卷故事书（中心 (x, y)）：奶白的纸、两头木轴，纸上几个深色的字母（看得清是哪一种文字）
  const storyG = (par, x, y, w, h, t, s = 24) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, fill: 'rgba(246,239,224,.92)', stroke: LIGHT, 'stroke-width': 1.6 }, g);
    [-1, 1].forEach(k => mk('rect', { x: x + k * w / 2 - 6, y: y - h / 2 - 6, width: 12, height: h + 12, rx: 6, fill: 'rgba(191,174,146,.9)', stroke: WOOD, 'stroke-width': 2 }, g));
    text(g, x, y + s * .36, t, { s, c: 'rgba(52,44,36,.95)', font: 'Cormorant Garamond', wt: 600, ls: '0.14em' }); g._o = `${x} ${y}`; return g; };
  // 音符（中心 (x, y)）
  const noteG = (par, x, y, s = 1, c = GOLD) => { const g = mk('g', { opacity: 0 }, par);
    mk('ellipse', { cx: x, cy: y, rx: 7 * s, ry: 5 * s, fill: c, transform: `rotate(-20 ${x} ${y})` }, g);
    P(g, `M${x + 6 * s},${y - 2 * s} L${x + 6 * s},${y - 28 * s} Q${x + 14 * s},${y - 22 * s} ${x + 17 * s},${y - 13 * s}`, { c, w: 2.4 });
    g._o = `${x} ${y}`; return g; };
  // 一叠单词卡（中心 (x, y)）
  const cardsW = (par, x, y, n = 5) => { const g = mk('g', { opacity: 0 }, par);
    for (let i = 0; i < n; i++) { const cx = x + (i - (n - 1) / 2) * 14, cy = y - i * 5, c = mk('g', { transform: `rotate(${(i - 2) * 6} ${cx} ${cy})` }, g);
      mk('rect', { x: cx - 26, y: cy - 16, width: 52, height: 32, rx: 3, fill: 'rgba(246,239,224,.9)', stroke: LIGHT, 'stroke-width': 1.4 }, c);
      P(c, `M${cx - 16},${cy - 2} q4,-6 8,0 t8,0 t8,0 t8,0`, { c: 'rgba(60,50,40,.8)', w: 1.6 }); P(c, `M${cx - 12},${cy + 8} l24,0`, { c: 'rgba(60,50,40,.5)', w: 1.2 }); }
    g._o = `${x} ${y}`; return g; };
  // 一张考卷（中心 (x, y)）：几行字，右边一个个红叉
  const examG = (par, x, y) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 38, y: y - 50, width: 76, height: 100, rx: 3, fill: 'rgba(246,239,224,.9)', stroke: LIGHT, 'stroke-width': 1.4 }, g);
    for (let i = 0; i < 6; i++) P(g, `M${x - 28},${y - 34 + i * 14} L${x + (i % 2 ? 6 : 14)},${y - 34 + i * 14}`, { c: 'rgba(60,50,40,.7)', w: 1.6 });
    const xs = [0, 2, 3, 5].map(i => P(g, `M${x + 20},${y - 39 + i * 14} l8,8 m0,-8 l-8,8`, { c: '#c0392b', w: 2.4 }));
    g._o = `${x} ${y}`; g.xs = xs; return g; };
  // 一颗包着纸的糖（中心 (x, y)）
  const candyG = (par, x, y, c = HONEY, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('ellipse', { cx: x, cy: y, rx: 18 * s, ry: 12 * s, fill: rgba(c, .7), stroke: c, 'stroke-width': 2 }, g);
    P(g, `M${x - 18 * s},${y} l-12,-9 l0,18 Z M${x + 18 * s},${y} l12,-9 l0,18 Z`, { c, w: 1.8 }); g._o = `${x} ${y}`; return g; };
  // 钥匙（中心 (x, y)）
  const keyG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('circle', { cx: x - 22 * s, cy: y, r: 12 * s, fill: rgba(GOLD, .25), stroke: '#f3d38c', 'stroke-width': 2.6 }, g);
    P(g, `M${x - 10 * s},${y} L${x + 28 * s},${y} M${x + 18 * s},${y} l0,${10 * s} M${x + 26 * s},${y} l0,${8 * s}`, { c: '#f3d38c', w: 2.8 }); g._o = `${x} ${y}`; return g; };
  // 七弦琴（拿在手里：原点在手上）
  const lyreH = par => { const g = held(mk('g', {}, par));
    P(g, 'M-12,0 Q-26,-22 -14,-48 M12,0 Q26,-22 14,-48 M-17,-42 L17,-42 M-12,0 L12,0', { c: HONEY, w: 2.6 });
    P(g, 'M-6,-1 L-6,-42 M0,-1 L0,-42 M6,-1 L6,-42', { c: 'rgba(243,211,140,.7)', w: 1.2 }); return g; };
  // 猪（脚底中心 x、地面 gy；f 是朝向）
  const pigG = (par, x, gy, s = 1, f = 1) => { const g = mk('g', { opacity: 0 }, par), k = s, by = gy - 30 * k, hx = x + f * 40 * k, hy = by - 6 * k;
    P(g, `M${x - 24 * k},${by + 14 * k} l0,${16 * k} M${x - 10 * k},${by + 18 * k} l0,${12 * k} M${x + 12 * k},${by + 18 * k} l0,${12 * k} M${x + 26 * k},${by + 14 * k} l0,${16 * k}`, { c: PINK, w: 3 });
    mk('ellipse', { cx: x, cy: by, rx: 38 * k, ry: 22 * k, fill: 'rgba(60,40,40,.6)', stroke: PINK, 'stroke-width': 2.4 }, g);
    P(g, `M${x - f * 38 * k},${by - 4 * k} q${-f * 12 * k},${-4 * k} ${-f * 8 * k},${-14 * k} q${f * 6 * k},${-2 * k} ${f * 2 * k},${6 * k}`, { c: PINK, w: 2 });
    mk('circle', { cx: hx, cy: hy, r: 16 * k, fill: 'rgba(60,40,40,.65)', stroke: PINK, 'stroke-width': 2.4 }, g);
    P(g, `M${hx - f * 2 * k},${hy - 14 * k} l${-f * 8 * k},${-10 * k} l${f * 12 * k},${3 * k}`, { c: PINK, w: 2.2 });
    mk('ellipse', { cx: hx + f * 14 * k, cy: hy + 4 * k, rx: 6 * k, ry: 7.5 * k, fill: rgba(PINK, .35), stroke: PINK, 'stroke-width': 2 }, g);
    [-2.2, 2.2].forEach(d => mk('circle', { cx: hx + f * 14 * k + d * k * .9, cy: hy + 4 * k, r: 1.4 * k, fill: PINK }, g));
    mk('circle', { cx: hx + f * 4 * k, cy: hy - 4 * k, r: 2 * k, fill: PINK }, g);
    g._o = `${x} ${by}`; return g; };
  // 猪槽（底边中心 x、地面 gy）：里面是豆荚
  const troughG = (par, x, gy, w = 110) => { const g = mk('g', { opacity: 0 }, par);
    for (let i = 0; i < 6; i++) P(g, `M${x - w / 2 + 14 + i * (w - 28) / 5},${gy - 24} q5,-11 13,-5`, { c: '#b8c47a', w: 2.6 });
    mk('path', { d: `M${x - w / 2},${gy - 26} L${x - w / 2 + 10},${gy} L${x + w / 2 - 10},${gy} L${x + w / 2},${gy - 26} Z`, fill: 'rgba(80,66,50,.65)', stroke: WOOD, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
    return g; };
  // 木栅栏（x0–x1，地面 gy，高 h）
  const fenceG = (par, x0, x1, gy, h = 60) => { const g = mk('g', { opacity: 0 }, par); let d = `M${x0},${gy - h * .4} L${x1},${gy - h * .4} M${x0},${gy - h * .8} L${x1},${gy - h * .8}`;
    for (let x = x0; x <= x1 + 1; x += 34) d += ` M${x},${gy} L${x},${gy - h}`; P(g, d, { c: WOOD, w: 2.6 }); return g; };
  // 远处的家（底边中心 x、地面 gy）：lit(tl, t) 让窗子亮起来
  const homeG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par), gl = glow(g, x, gy - 34 * s, 74 * s, { a: .55 });
    house(g, x, gy, 96 * s, 62 * s, { c: SAND });
    const ws = [-26, 8].map(dx => mk('rect', { x: x + dx * s, y: gy - 46 * s, width: 18 * s, height: 16 * s, rx: 2, fill: 'rgba(255,214,140,.15)', stroke: SAND, 'stroke-width': 1.6 }, g));
    P(g, `M${x - 7 * s},${gy} L${x - 7 * s},${gy - 24 * s} L${x + 5 * s},${gy - 24 * s} L${x + 5 * s},${gy}`, { c: SAND, w: 1.8 });
    g.lit = (tl, t) => { tl.to(ws, { attr: { fill: 'rgba(255,214,140,.92)' }, duration: .8 }, t); tl.to(gl, { opacity: 1, duration: 1.2 }, t); };
    g._o = `${x} ${gy - 34 * s}`; return g; };
  // 一棵小果树（底边中心 x、地面 gy、高 h）：shoots 是要剪掉的乱枝；fruits 是后来结的果子（先藏着）
  const treeG = (par, x, gy, h = 190) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x},${gy} Q${x - 6},${gy - h * .5} ${x},${gy - h + 20}`, { c: WOOD, w: 6 });
    const tips = [[-1, .5], [1, .58], [-1, .72], [1, .8], [0, .95]].map(([d, u]) => { const y0 = gy - h * u, ex = x + d * h * .3, ey = y0 - h * .14 - (d ? 0 : h * .05);
      P(g, `M${x},${y0} Q${x + d * h * .12},${y0 - h * .12} ${ex},${ey}`, { c: WOOD, w: 3.4 }); return [ex, ey]; });
    const leaves = mk('g', {}, g);
    tips.forEach(([ex, ey], i) => [[0, 0], [-12, 8], [12, 6]].forEach(([dx, dy], j) => mk('ellipse', { cx: ex + dx, cy: ey + dy, rx: 13, ry: 8, transform: `rotate(${(i * 37 + j * 50) % 180} ${ex + dx} ${ey + dy})`, fill: rgba(GREEN, .28), stroke: GREEN, 'stroke-width': 1.6 }, leaves)));
    const shoots = [[-1, .2, .26], [1, .3, .22], [-1, .38, .2], [1, .14, .18]].map(([d, u, Lk]) => { const y0 = gy - h * u;
      return P(g, `M${x},${y0} q${d * h * Lk * .5},${h * Lk * .1} ${d * h * Lk},${-h * Lk * .25}`, { c: '#a89878', w: 2.6 }); });
    const fruits = tips.map(([ex, ey], i) => { const fx = ex + (i % 2 ? 6 : -6), fy = ey + 16, f = mk('circle', { cx: fx, cy: fy, r: 9, fill: rgba(HONEY, .7), stroke: HONEY, 'stroke-width': 1.8, opacity: 0 }, g); f._o = `${fx} ${fy}`; return f; });
    return { g, shoots, fruits, leaves }; };
  // 两块石版（律法；中心 (x, y)）
  const tabletsG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    [-1, 1].forEach(k => { const cx = x + k * 23 * s;
      mk('path', { d: `M${cx - 21 * s},${y + 32 * s} L${cx - 21 * s},${y - 16 * s} Q${cx - 21 * s},${y - 38 * s} ${cx},${y - 38 * s} Q${cx + 21 * s},${y - 38 * s} ${cx + 21 * s},${y - 16 * s} L${cx + 21 * s},${y + 32 * s} Z`, fill: 'rgba(120,128,130,.4)', stroke: STONE, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
      for (let i = 0; i < 4; i++) P(g, `M${cx - 12 * s},${y - 14 * s + i * 11 * s} L${cx + 12 * s},${y - 14 * s + i * 11 * s}`, { c: 'rgba(225,225,214,.6)', w: 1.6 }); });
    g._o = `${x} ${y}`; return g; };
  // 空的十字架（底边中心 x、地面 gy、高 h），后面一团光
  const crossG = (par, x, gy, h = 120) => { const g = mk('g', { opacity: 0 }, par);
    gsap.set(glow(g, x, gy - h * .62, h * .8, { a: .7, rays: 12 }), { opacity: 1 });
    P(g, `M${x},${gy} L${x},${gy - h} M${x - h * .32},${gy - h * .7} L${x + h * .32},${gy - h * .7}`, { c: '#f3d38c', w: 6 });
    g._o = `${x} ${gy - h * .6}`; return g; };
  // 油灯（中心 (x, y)）：flame 是火苗，gl 是灯光（先暗着）
  const lampG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par), fx = x + 28 * s, fy = y - 12 * s, gl = glow(g, fx, fy - 8 * s, 90 * s, { a: .6 });
    mk('path', { d: `M${x - 28 * s},${y - 4 * s} Q${x - 24 * s},${y + 14 * s} ${x},${y + 14 * s} Q${x + 22 * s},${y + 14 * s} ${x + 34 * s},${y - 8 * s} L${x + 20 * s},${y - 6 * s} Q${x},${y - 12 * s} ${x - 28 * s},${y - 4 * s} Z`, fill: rgba(CLAY, .45), stroke: CLAY, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
    const flame = mk('path', { d: `M${fx},${fy - 20 * s} Q${fx + 9 * s},${fy - 6 * s} ${fx},${fy} Q${fx - 9 * s},${fy - 6 * s} ${fx},${fy - 20 * s} Z`, fill: '#ffd88a', stroke: '#ffe9b8', 'stroke-width': 1.2 }, g);
    g.flame = flame; g.gl = gl; g._o = `${x} ${y}`; g.fl = [fx, fy]; return g; };
  // 杯子（拿在手里：原点在手上）：lq 是杯里的东西
  const cupH = (par, liq = 'rgba(110,70,50,.88)', c = '#cfdbe6') => { const g = held(mk('g', { opacity: 0 }, par));
    mk('path', { d: 'M-15,-34 Q-15,-12 0,-10 Q15,-12 15,-34 Z', fill: 'rgba(200,210,220,.08)', stroke: c, 'stroke-width': 2.2 }, g);
    const lq = mk('path', { d: 'M-13,-28 Q-12,-13 0,-12 Q12,-13 13,-28 Z', fill: liq }, g);
    P(g, 'M0,-10 L0,2 M-9,3 L9,3', { c, w: 2.2 }); g.lq = lq; return g; };
  // 放大镜（拿在手里：原点在手上）
  const magH = par => { const g = held(mk('g', {}, par)); mk('circle', { cx: 0, cy: -28, r: 15, fill: 'rgba(200,220,240,.14)', stroke: '#cfdbe6', 'stroke-width': 2.6 }, g); P(g, 'M0,-13 L0,6', { c: WOOD, w: 4 }); return g; };
  // 蝴蝶（中心 (x, y)）：W 是翅膀（flap 扇动）
  const flyG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par), W = mk('g', {}, g);
    [-1, 1].forEach(k => { mk('ellipse', { cx: x + k * 10 * s, cy: y - 6 * s, rx: 10 * s, ry: 8 * s, fill: 'rgba(240,180,60,.5)', stroke: HONEY, 'stroke-width': 1.6 }, W);
      mk('ellipse', { cx: x + k * 8 * s, cy: y + 7 * s, rx: 7 * s, ry: 6 * s, fill: 'rgba(240,160,120,.45)', stroke: '#f0b48c', 'stroke-width': 1.4 }, W); });
    P(g, `M${x},${y - 12 * s} L${x},${y + 12 * s} M${x},${y - 12 * s} l-5,-8 M${x},${y - 12 * s} l5,-8`, { c: '#e8d8b8', w: 2 });
    g.W = W; g._o = `${x} ${y}`; g.flap = (tl, t, d) => tl.to(W, { scaleX: .35, svgOrigin: `${x} ${y}`, duration: .16, yoyo: true, repeat: Math.max(1, Math.round(d / .32)) * 2 - 1, ease: 'sine.inOut' }, t); return g; };
  // 教室（小图标，中心 (x, y)）：一块黑板、三张小桌子
  const classG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 46 * s, y: y - 40 * s, width: 92 * s, height: 44 * s, rx: 3, fill: 'rgba(30,48,40,.75)', stroke: WOOD, 'stroke-width': 2.2 }, g);
    P(g, `M${x - 34 * s},${y - 26 * s} l${30 * s},0 M${x - 34 * s},${y - 14 * s} l${46 * s},0`, { c: 'rgba(240,240,230,.7)', w: 1.6 });
    [-1, 0, 1].forEach(k => P(g, `M${x + k * 32 * s - 12 * s},${y + 22 * s} l${24 * s},0 M${x + k * 32 * s - 9 * s},${y + 22 * s} l0,${12 * s} M${x + k * 32 * s + 9 * s},${y + 22 * s} l0,${12 * s}`, { c: WOOD, w: 2 }));
    g._o = `${x} ${y}`; return g; };
  // 说话的气泡，里面是一道波浪线（不写字）
  const sayB = (svg, x, y, tx, ty, c = LIGHT, w = 90) => { const b = bubble(svg, x, y, w, 46, tx, ty, { c });
    P(b.inner, `M${x - w * .32},${y} q${w * .053},-7 ${w * .107},0 t${w * .107},0 t${w * .107},0 t${w * .107},0 t${w * .107},0 t${w * .107},0`, { c, w: 2 }); return b; };
  // 带纸箱（拿在手里：原点在手上）
  const boxH = par => { const g = held(mk('g', { opacity: 0 }, par));
    mk('rect', { x: -26, y: -38, width: 52, height: 34, rx: 2, fill: 'rgba(191,174,146,.35)', stroke: WOOD, 'stroke-width': 2.2 }, g);
    P(g, 'M-8,-38 q-4,-16 4,-24 M2,-38 q8,-14 16,-16', { c: GREEN, w: 2.2 }); mk('rect', { x: -20, y: -50, width: 14, height: 13, fill: 'rgba(246,239,224,.75)', stroke: LIGHT, 'stroke-width': 1.2 }, g); return g; };
  // 饼干罐（底边中心 x、桌面 gy）
  const cookieJar = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par);
    [[-14, -14], [8, -12], [-4, -28], [16, -30]].forEach(([dx, dy]) => mk('circle', { cx: x + dx, cy: gy + dy, r: 9, fill: 'rgba(214,160,100,.6)', stroke: '#e3b57a', 'stroke-width': 1.6 }, g));
    mk('path', { d: `M${x - 30},${gy} L${x - 34},${gy - 50} Q${x},${gy - 60} ${x + 34},${gy - 50} L${x + 30},${gy} Z`, fill: 'rgba(200,220,240,.08)', stroke: '#cfdbe6', 'stroke-width': 2.4 }, g);
    mk('rect', { x: x - 26, y: gy - 66, width: 52, height: 10, rx: 4, fill: 'rgba(191,174,146,.5)', stroke: WOOD, 'stroke-width': 2 }, g);
    g._o = `${x} ${gy - 30}`; return g; };
  // 荆棘丛（底边中心 x、地面 gy）
  const thornG = (par, x, gy, w = 90) => { const g = mk('g', { opacity: 0 }, par); let d = `M${x - w / 2},${gy}`;
    for (let i = 0; i < 8; i++) d += ` L${x - w / 2 + (i + .5) * w / 8},${gy - 26 - (i % 3) * 10} L${x - w / 2 + (i + 1) * w / 8},${gy - 4}`;
    P(g, d, { c: '#8a9a6a', w: 2.2 }); return g; };
  // 戒尺（不拿在手里：中心 (x, y)，倾斜 a 度）
  const rulerG = (par, x, y, a = -20, Lw = 90) => { const g = mk('g', { opacity: 0 }, par), r = mk('g', { transform: `rotate(${a} ${x} ${y})` }, g);
    mk('rect', { x: x - Lw / 2, y: y - 6, width: Lw, height: 12, rx: 2, fill: 'rgba(191,174,146,.55)', stroke: WOOD, 'stroke-width': 2 }, r);
    for (let i = 1; i < 7; i++) P(r, `M${x - Lw / 2 + i * Lw / 7},${y - 6} l0,5`, { c: 'rgba(60,50,40,.7)', w: 1.2 }); g._o = `${x} ${y}`; return g; };

  // ════════ 开头 ════════
  // ── 上一次（第十三章）：奥古斯丁站在左边，上面一团光照下来，胸口亮了，喊出“不是如此！”；
  //    右边两级台子：小时候，故事书卷放在高的那级、认字写字的石板放在低的那级；说到“认字写字要好得多”，两样换过来（石板上去、打勾）；
  //    然后一个小孩跑过来抱着书卷（爱编出来的故事），台子摇晃、打叉（爱的次序乱了）
  A.recap20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSh = OPT(AT, s, 'shout', t0 + 2.2), tNo = OPT(AT, s, 'no', tSh + 2.4), tBa = OPT(AT, s, 'basic', tNo + 3), tBe = OPT(AT, s, 'better', tBa + 2.4),
      tLo = OPT(AT, s, 'loved', tBe + 3.2), tOr = OPT(AT, s, 'order', tLo + 3.4);
    ground(svg, 60, 940, GY, { a: .3 });
    const au = person(svg, { x: 190, y: GY, h: 190, op: 0, hair: true }); au.face(tl, 0, 'neutral', .01);
    const lt = LT(svg, 190, 58, 36, 12), bm = beamG(svg, 190, 80, GY, 150, .12), [cx, cy] = au.chestAt(), hg = glow(svg, cx, cy, 24, { a: .95 });
    const sh = bubble(svg, 350, 112, 196, 74, 240, 170, { kind: 'shout', c: GOLD, t: '不是如此！', s: 30 });
    const pd = podiumG(svg, 560, 700, 250, GY), pd2 = podiumG(svg, 700, 840, 312, GY);
    const sc = mk('g', {}, svg), sl = mk('g', {}, svg);
    gsap.set(scrollG(sc, 630, 222, 92, 58), { opacity: 1 }); gsap.set(chalkG(sl, 770, 284, ['A B C'], { w: 104, h: 52, s: 20 }), { opacity: 1 }); hide(sc, sl);
    const ok = at_(OK(svg, 630, 160, 44), 630, 146), l1 = L(svg, 700, 410, '认字、写字，好得多', GOLD, 22);
    const kid = person(svg, { x: 940, y: GY, h: 120, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'happy', .01);
    const l2 = L(svg, 860, 120, '爱的次序乱了', BADL, 24), xx = at_(X(svg, 930, 190, 40), 930, 176);
    au.show(tl, tE - .3); au.breathe(tl, tE, tOr + 6); on(tl, [pd, pd2], tE - .4, .6); on(tl, [sc, sl], tE - .2, .6);
    // 请神的真理在心里大声地喊：光照下来，胸口亮了
    on(tl, lt, tSh - .2, .8); on(tl, bm, tSh + .2, .8); on(tl, hg, tSh + .9, .6); au.to(tl, tSh + .3, .5, { head: -12 }); au.face(tl, tSh + .5, 'content');
    // “不是如此，不是如此”
    au.pose(tl, tNo - .1, 'open', .4); au.face(tl, tNo, 'shout'); POP(tl, sh, tNo + .05, .5); tl.to(sh, { scale: 1.06, svgOrigin: '240 170', duration: .3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tNo + 1.3);
    // 小时候学的认字、写字（石板亮一下），比故事要好得多：两样换位置
    UNPOP(tl, sh, tBa - .3); au.pose(tl, tBa, 'point', .5); au.face(tl, tBa + .2, 'neutral'); sparkle(tl, svg, 770, 270, tBa + .4, { r: 24 });
    tl.to(sl, { x: -140, y: -62, duration: 1, ease: 'power2.inOut' }, tBe + .2); tl.to(sc, { x: 140, y: 62, duration: 1, ease: 'power2.inOut' }, tBe + .2);
    popIn(tl, ok, tBe + 1.2, .4); SHOW(tl, l1, tBe + .3); au.face(tl, tBe + .3, 'smile'); au.pose(tl, tBe + 1, 'relax', .5);
    // 他小时候爱编出来的故事：一个小孩跑过来抱着书卷，心一颗颗冒出来
    kid.show(tl, tLo - .3); kid.breathe(tl, tLo, tOr + 6); kid.walk(tl, tLo, 880, .8); kid.pose(tl, tLo + .9, 'reach', .4); hearts(tl, svg, 846, 214, tLo + 1, 3, { s: 10 });
    // 是因为爱的次序乱了：台子摇晃、打叉
    SHOW(tl, l2, tOr + .2); popIn(tl, xx, tOr + .5, .4); kid.face(tl, tOr + .5, 'worry'); au.face(tl, tOr + .3, 'sad');
    tl.to([pd, pd2, sc, sl], { rotation: 2.5, svgOrigin: `700 ${GY}`, duration: .35, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tOr + .4);
  };

  // ── 今天读第十四章：右边一卷“第十四章”；说到“回到第十三章开头”时左边出来一卷“第十三章”，一道箭头从右指回左；
  //    中间一个孩子拿起希腊文的石板皱眉（问号：我为什么这么讨厌希腊文？）；说到“找到了一个答案”，问号换成一把发光的钥匙，孩子笑了
  A.today20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBa = OPT(AT, s, 'back', t0 + 1.6), tWh = OPT(AT, s, 'why', tBa + 3.2), tFo = OPT(AT, s, 'found', tWh + 2.6);
    ground(svg, 100, 900, GY, { a: .3 });
    const s14 = scrollG(svg, 820, 170, 110, 70), l14 = L(svg, 820, 250, '第十四章', GOLD, 26);
    const s13 = scrollG(svg, 180, 170, 110, 70), l13 = L(svg, 180, 250, '第十三章', SOFT, 26), ar = arrowP(svg, 740, 128, 262, 128, { c: SOFT });
    const kid = person(svg, { x: 500, y: GY, h: 140, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const sla = slateH(kid.root, 'Α Β Γ'); kid.hold(sla, 1, 4, 26);
    const qm = at_(QM(svg, 572, 214, 56), 572, 194), kg = glow(svg, 572, 204, 40, { a: .8 }), key = keyG(svg, 572, 204, 1.2);
    const lF = L(svg, 500, 410, '找到了一个答案', GOLD, 22);
    on(tl, s14, tE - .4, .6); kid.show(tl, tE - .3); kid.breathe(tl, tE, tFo + 6); SHOW(tl, l14, t0 + .4);
    // 回到第十三章开头的那个问题
    on(tl, s13, tBa, .6); drawOn(tl, ar, tBa + .4, .7); SHOW(tl, l13, tBa + .6);
    // 我为什么这么讨厌希腊文：拿起石板，皱眉，问号
    on(tl, sla, tWh - .2, .4); kid.pose(tl, tWh, READ, .5); kid.face(tl, tWh + .3, 'frown'); popIn(tl, qm, tWh + .6, .45);
    // 这一次他找到了一个答案
    fadeOut(tl, qm, tFo, .3); on(tl, kg, tFo + .1, .6); popIn(tl, key, tFo + .2, .5); kid.face(tl, tFo + .4, 'happy'); kid.hop(tl, tFo + .6, 8, 1); SHOW(tl, lF, tFo + .3);
  };

  // ════════ 通读以后 ════════
  // ── 这一章分两半：左格“前一半”——奶妈逗孩子笑（心、哈哈），比老师拿棍子吓孩子好（老师那边打叉、奶妈那边打勾）；
  //    右格“最后一句”——一个人背着光走开，乌云下雨（威吓和辛酸），一道光照到他身上，他转身走回光那里（被拉回来）
  A.halves20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTw = OPT(AT, s, 'two', t0 + 1.4), tH1 = OPT(AT, s, 'half1', tTw + 1.4), tLo = OPT(AT, s, 'love', tH1 + .8), tLa = OPT(AT, s, 'laugh', tLo + 1.2), tFe = OPT(AT, s, 'fear', tLa + 1.2),
      tLs = OPT(AT, s, 'last', tFe + 3), tBi = OPT(AT, s, 'bitter', tLs + 1.4), tBk = OPT(AT, s, 'back', tBi + 2);
    const pa = panelG(svg, 255, 222, 470, 336), pb = panelG(svg, 745, 222, 470, 336);
    const l1 = L(svg, 255, 82, '前一半', SOFT, 22), l2 = L(svg, 745, 82, '最后一句', GOLD, 22);
    const gl = P(svg, `M40,${GY} L470,${GY} M530,${GY} L960,${GY}`, { c: 'rgba(181,170,150,.35)', w: 2, op: 0 });
    const nu = person(svg, { x: 110, y: GY, h: 150, op: 0, dress: true, veil: '#d9c9a8' }); nu.face(tl, 0, 'smile', .01);
    const k1 = person(svg, { x: 190, y: GY, h: 90, op: 0, kind: 'child', hair: true, f: -1 }); k1.face(tl, 0, 'happy', .01);
    const te = person(svg, { x: 420, y: GY, h: 160, op: 0, f: -1, beard: true }); te.face(tl, 0, 'angry', .01); const rod = rodG(te.root, 80); te.hold(rod, 1, 0, 0, -30, 1); hide(rod);
    const k2 = person(svg, { x: 340, y: GY, h: 90, op: 0, kind: 'child', hair: true }); k2.face(tl, 0, 'worry', .01);
    const xx = at_(X(svg, 380, 160, 46), 380, 144), ok = at_(OK(svg, 150, 160, 46), 150, 144);
    const lt = LT(svg, 900, 116, 34, 12), man = person(svg, { x: 800, y: GY, h: 150, op: 0, hair: true, f: -1 }); man.face(tl, 0, 'neutral', .01);
    const cl = mk('g', { opacity: 0 }, svg); [[-30, 6, 26], [0, -6, 32], [32, 6, 24]].forEach(([dx, dy, r]) => mk('ellipse', { cx: 640 + dx, cy: 150 + dy, rx: r, ry: r * .62, fill: 'rgba(60,64,80,.6)', stroke: '#7d8296', 'stroke-width': 1.8 }, cl));
    const ray = P(svg, 'M880,136 Q770,170 676,250', { c: 'rgba(255,236,190,.75)', w: 3, op: 0 });
    on(tl, [pa, pb, gl], tE - .4, .6); on(tl, lt, tE - .2, .8); man.show(tl, tE - .2); man.breathe(tl, tE, tBk + 6);
    nu.show(tl, tE - .2); k1.show(tl, tE - .1); [nu, k1].forEach(p => p.breathe(tl, tE, tBk + 6)); SHOW(tl, l1, tH1);
    // 在爱里学、在笑声里学 nu.pose(tl, tLo + .1, 'hug', .5); hearts(tl, svg, 150, 220, tLo + .3, 3, { s: 9 });
    nu.talk(tl, tLa, 1.2, 'talkh', 'laugh'); k1.face(tl, tLa + .1, 'laugh'); haha(tl, svg, 178, 236, tLa + .2, 1.4, { c: '#f3d38c' }); k1.hop(tl, tLa + .3, 8, 2);
    // 比在恐吓中学要好得多：老师举起棍子，孩子发抖；老师那边打叉，奶妈那边打勾
    te.show(tl, tFe - .4); k2.show(tl, tFe - .3); on(tl, rod, tFe - .3, .3); [te, k2].forEach(p => p.breathe(tl, tFe, tBk + 6));
    te.pose(tl, tFe, { a1: 150, e1: 20 }, .4); k2.shakeBody(tl, tFe + .2, 1, .8); k2.face(tl, tFe + .2, 'cry');
    popIn(tl, xx, tFe + 1.2, .4); popIn(tl, ok, tFe + 1.5, .4);
    // 最后一句却说：这个人背着光走开
    SHOW(tl, l2, tLs); man.walk(tl, tLs + .2, 650, 1.4);
    // 神也会用威吓和辛酸：乌云、下雨，他缩着身子发抖
    on(tl, cl, tBi, .6); const rg = rain(tl, svg, 590, 700, 176, 300, tBi + .3, Math.max(1.2, tBk - tBi), { n: 22 }); man.face(tl, tBi + .4, 'worry'); man.pose(tl, tBi + .5, 'tense', .4); man.shakeBody(tl, tBi + .6, .8, .6);
    // 把人拉回来：一道光照到他身上，云散了，他转身走回光那里
    drawOn(tl, ray, tBk - .1, .6); fadeOut(tl, [cl, rg], tBk + .2, .6); man.pose(tl, tBk + .1, 'relax', .3); man.walk(tl, tBk + .4, 830, 1.6); man.face(tl, tBk + .8, 'content'); fadeOut(tl, ray, tBk + 2, .6);
  };

  // ════════ 第一句 ════════
  // ── 他再问一次：左边一卷拉丁文的故事、右边一卷希腊文的故事（两卷都闪一下：都是故事）；
  //    孩子走向拉丁文那卷，心一颗颗冒出来（这么热爱），头上一个大问号；又走向希腊文那卷，抱着胳膊、皱眉、打叉（这么恨）
  A.why20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAl = OPT(AT, s, 'also', t0 + 1.2), tLo = OPT(AT, s, 'love', tAl + 2.2), tHa = OPT(AT, s, 'hate', tLo + 2.6);
    ground(svg, 100, 900, GY, { a: .3 });
    const gLa = storyG(svg, 220, 200, 136, 76, 'A B C', 28), gGr = storyG(svg, 780, 200, 136, 76, 'Α Β Γ', 28);
    const lA = L(svg, 500, 92, '也是故事', SOFT, 24), lL = L(svg, 220, 288, '拉丁文的故事：这么热爱', GOLD, 22), lG = L(svg, 780, 288, '希腊文的故事：这么恨', BADL, 22);
    const kid = person(svg, { x: 500, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const qm = at_(QM(svg, 500, 150, 70), 500, 126), xx = at_(X(svg, 850, 150, 46), 850, 134);
    on(tl, [gLa, gGr], tE - .4, .6); kid.show(tl, tE - .3); kid.breathe(tl, tE, tHa + 6);
    // 希腊文写的也是故事啊：两卷都闪一下
    kid.pose(tl, tAl, 'shrug', .5); kid.face(tl, tAl + .2, 'look'); sparkle(tl, svg, 220, 190, tAl + .3, { r: 26 }); sparkle(tl, svg, 780, 190, tAl + .5, { r: 26 }); SHOW(tl, lA, tAl + .4);
    // 为什么拉丁文的故事我这么热爱：问号；走到左边，心冒出来
    fadeOut(tl, lA, tLo - .1, .4); popIn(tl, qm, tLo + .1, .45); kid.pose(tl, tLo + .2, 'relax', .3); kid.walk(tl, tLo + .4, 390, .9); kid.pose(tl, tLo + 1.3, 'reach', .4); kid.face(tl, tLo + .5, 'happy'); hearts(tl, svg, 250, 140, tLo + .8, 3, { s: 11 }); SHOW(tl, lL, tLo + .5);
    // 希腊文的故事我就这么恨：走到右边，抱着胳膊、皱眉、打叉
    kid.pose(tl, tHa - .1, 'relax', .3); kid.walk(tl, tHa + .1, 610, 1); kid.pose(tl, tHa + 1.1, 'cross', .4); kid.face(tl, tHa + .5, 'angry'); popIn(tl, xx, tHa + 1, .4); SHOW(tl, lG, tHa + .5);
  };

  // ════════ 第二句 ════════
  // ── 荷马：一个留胡子的老诗人坐在石头上，拿着七弦琴讲故事，三个人坐在地上听；书卷《奥德赛》；
  //    右上一个画框（书里的故事）：城墙、海上的船（特洛伊战争和战后的故事）；“很好”：听的人往前倾，心冒出来；
  //    最后右下小奥古斯丁抱着胳膊、皱眉（就是讨厌他）
  A.homer20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOd = OPT(AT, s, 'ody', t0 + 2.2), tWa = OPT(AT, s, 'war', tOd + 1.6), tAs = OPT(AT, s, 'ask', tWa + 3.6), tGo = OPT(AT, s, 'good', tAs + 1.6), tSt = OPT(AT, s, 'story', tGo + .8), tHa = OPT(AT, s, 'hate', tSt + 2.2);
    ground(svg, 60, 940, GY, { a: .3 });
    const rk = rockG(svg, 200, GY, 110, .225 * 170);
    const ho = person(svg, { x: 214, y: GY, h: 170, op: 0, beard: true }); ho.pose(tl, 0, 'sit', .01, { a1: 46, e1: 64, a2: 34, e2: 74 }); ho.face(tl, 0, 'smile', .01);
    const ly = lyreH(ho.root); ho.hold(ly, 1, 4, -2);
    const ls = [390, 465, 540].map((x, i) => { const p = person(svg, { x, y: GY, h: 130 - i * 10, op: 0, kind: i === 2 ? 'child' : 'adult', hair: i !== 1, dress: i === 1, f: -1 }); p.pose(tl, 0, 'sitFloor', .01); p.face(tl, 0, 'neutral', .01); return p; });
    const sc = scrollG(svg, 214, 118, 120, 62), lO = L(svg, 214, 70, '《奥德赛》', GOLD, 24), lN = L(svg, 214, 410, '荷马', LIGHT, 24);
    const fr = panelG(svg, 800, 150, 260, 176), wl = wallsG(svg, 748, 204, 112, 52), sp = shipG(svg, 866, 196, .55);
    const wv = P(svg, 'M818,206 q12,-7 24,0 t24,0 t24,0 t24,0', { c: '#9fb8d6', w: 2, op: 0 });
    const lW = L(svg, 800, 266, '特洛伊战争和战后的故事', SOFT, 20), lG = L(svg, 465, 250, '很会讲故事', GOLD, 24);
    const kid = person(svg, { x: 860, y: GY, h: 100, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'frown', .01);
    const xx = at_(X(svg, 920, 300, 34), 920, 288), lH = L(svg, 860, 410, '小时候的奥古斯丁', SOFT, 20);
    on(tl, rk.g, tE - .4, .5); ho.show(tl, tE - .3); ho.breathe(tl, tE, tHa + 6); ls.forEach((p, i) => { p.show(tl, tE - .2 + i * .1); p.breathe(tl, tE, tHa + 6); }); SHOW(tl, lN, t0 + .3);
    // 他写了《奥德赛》
    on(tl, sc, tOd - .1, .5); SHOW(tl, lO, tOd + .2); ho.talk(tl, tOd + .2, 1.4);
    // 特洛伊战争和战后的故事：画框里城墙、海上的船
    on(tl, fr, tWa - .2, .5); on(tl, wl, tWa + .2, .5); on(tl, [sp, wv], tWa + .6, .5); tl.fromTo(sp, { x: -18 }, { x: 18, duration: 3.2, ease: 'sine.inOut', immediateRender: false }, tWa + .6); SHOW(tl, lW, tWa + .4);
    ho.gesture(tl, tWa + .2, 2.6, .7); ho.talk(tl, tWa + .4, 2.2);
    // 荷马写得好不好？很好：听的人往前倾，心冒出来
    ls.forEach((p, i) => p.face(tl, tAs + .2 + i * .1, 'look'));
    ls.forEach((p, i) => { p.face(tl, tGo + .1 + i * .1, 'happy'); p.to(tl, tGo + .1, .5, { lean: 10 }); }); hearts(tl, svg, 500, 300, tGo + .3, 3, { s: 10 }); sparkle(tl, svg, 214, 118, tGo + .2, { r: 26 }); SHOW(tl, lG, tSt + .2);
    // 小时候的奥古斯丁就是讨厌他
    kid.show(tl, tHa - .3); kid.breathe(tl, tHa, tHa + 6); kid.pose(tl, tHa + .2, 'cross', .4); kid.face(tl, tHa + .3, 'angry'); popIn(tl, xx, tHa + .8, .4); SHOW(tl, lH, tHa + .4);
  };

  // ════════ 第三句 ════════
  // ── 反过来想：中间一条虚线像镜子；左边，大人推着拉丁的孩子读希腊文（Α Β Γ）；右边，大人推着希腊的孩子读拉丁文（A B C）；两个孩子都皱眉、要哭；
  //    “问题不在故事好不好”：上方一卷故事，打勾；“两件事”：第一，外国文字（两块石板闪一下）；第二，被逼着读（两个大人又推一下）
  A.both20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGr = OPT(AT, s, 'greek', t0 + 1.4), tSa = OPT(AT, s, 'same', tGr + 3.6), tNo = OPT(AT, s, 'not', tSa + 2), tTw = OPT(AT, s, 'two', tNo + 1.8), tOn = OPT(AT, s, 'one', tTw + 1.2), tFo = OPT(AT, s, 'forced', tOn + 1.4);
    ground(svg, 60, 940, GY, { a: .3 });
    const mid = P(svg, `M500,240 L500,${GY}`, { c: 'rgba(200,192,176,.5)', w: 2, dash: '8 8', op: 0 });
    const pair = (x, f, letters) => { const ad = person(svg, { x: x - f * 74, y: GY, h: 170, op: 0, hair: true, f }); ad.face(tl, 0, 'frown', .01); ad.pose(tl, 0, { a1: 66, e1: 14 }, .01);
      const kd = person(svg, { x, y: GY, h: 104, op: 0, kind: 'child', hair: true, f }); kd.face(tl, 0, 'neutral', .01); kd.pose(tl, 0, READ, .01);
      const sl = slateH(kd.root, letters); kd.hold(sl, 1, 4, 24); if (f < 0) sl.firstChild.setAttribute('transform', 'scale(-1,1)'); return { ad, kd, sl }; };   // 朝左的孩子：石板上的字翻回来
    const Lf = pair(340, 1, 'Α Β Γ'), Rt = pair(660, -1, 'A B C');
    const lL = L(svg, 290, 150, '奥古斯丁读荷马', SOFT, 22), lR = L(svg, 710, 150, '希腊的孩子被迫读味吉尔', SOFT, 22), lS = L(svg, 500, 410, '一样讨厌', BADL, 22);
    const sc = scrollG(svg, 500, 62, 90, 52), ok = at_(OK(svg, 560, 62, 36), 560, 50), lN = L(svg, 500, 112, '不在故事好不好', GOLD, 20);
    const t1 = L(svg, 500, 190, '第一：国外的文字', GOLD, 22), t2 = L(svg, 500, 226, '第二：被逼着读', GOLD, 22);
    on(tl, mid, tE - .4, .6); [Lf, Rt].forEach(({ ad, kd }) => { ad.breathe(tl, tE, tFo + 6); kd.breathe(tl, tE, tFo + 6); });
    Lf.ad.show(tl, tE - .3); Lf.kd.show(tl, tE - .3); on(tl, Lf.sl, tE - .3, .4); SHOW(tl, lL, t0 + .3); Lf.kd.face(tl, t0 + .2, 'frown');
    // 希腊的孩子被逼着读拉丁文的味吉尔（镜子那一边）
    Rt.ad.show(tl, tGr - .3); Rt.kd.show(tl, tGr - .2); on(tl, Rt.sl, tGr - .2, .4); SHOW(tl, lR, tGr + .4); Rt.kd.face(tl, tGr + .4, 'frown');
    [Lf, Rt].forEach(({ ad }) => ad.to(tl, tGr + .7, .5, { a1: 80, e1: 4, lean: 8 }));
    // 大概也一样讨厌吧
    [Lf, Rt].forEach(({ kd }) => { kd.face(tl, tSa + .1, 'cry'); kd.shakeBody(tl, tSa + .2, .8, .6); }); SHOW(tl, lS, tSa + .2);
    // 问题不在故事好不好：上方一卷故事，打勾
    on(tl, sc, tNo, .5); popIn(tl, ok, tNo + .5, .4); SHOW(tl, lN, tNo + .3); [Lf, Rt].forEach(({ kd }) => kd.face(tl, tNo + .2, 'worry'));
    // 两件事：第一，国外的文字（两块石板闪一下）；第二，被逼着读（两个大人又推一下）
    [Lf, Rt].forEach(({ kd }) => kd.to(tl, tTw + .1, .4, { head: -8 }));
    SHOW(tl, t1, tOn + .1); [Lf, Rt].forEach(({ kd }, i) => { const [hx, hy] = kd.handAt(1); sparkle(tl, svg, hx + (i ? -6 : 6), hy - 26, tOn + .3 + i * .15, { r: 22 }); });
    SHOW(tl, t2, tFo + .1); [Lf, Rt].forEach(({ ad }) => { ad.to(tl, tFo + .2, .3, { lean: 16 }); ad.to(tl, tFo + .55, .3, { lean: 6 }); ad.to(tl, tFo + .9, .3, { lean: 16 }); ad.to(tl, tFo + 1.25, .4, { lean: 8 }); });
  };

  // ════════ 第四句 ════════
  // ── 读外国的文字，真的很苦：孩子坐在桌边看一页外国字，皱眉、冒汗；桌上一块蜂巢（故事本来是甜的，闪光、滴蜜，孩子笑了）；
  //    上面一个小瓶子歪过来，撒下一层绿色的苦胆粉，蜂巢蒙上一层绿；孩子尝一口，苦得皱成一团
  A.gall20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHa = OPT(AT, s, 'hard', t0 + 1.2), tSw = OPT(AT, s, 'sweet', tHa + 1.4), tGa = OPT(AT, s, 'gall', tSw + 1.6);
    ground(svg, 100, 900, GY, { a: .3 });
    const kid = person(svg, { x: 290, y: GY, h: 176, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, READ); kid.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, kid, 290, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 322, 640, top, GY); hide(dk);
    const pg = pageG(svg, 398, top - 40, 100, 76, ['Α Β Γ Δ', 'Ε Ζ Η Θ', 'Ι Κ Λ Μ'], 15);
    const cm = combG(svg, 560, top - 32, 1.1), gv = mk('ellipse', { cx: 560, cy: top - 34, rx: 50, ry: 38, fill: rgba(GALL, .5), opacity: 0 }, svg);
    const shk = mk('g', { opacity: 0 }, svg), sk = mk('g', { transform: 'translate(580,150)' }, shk);
    mk('rect', { x: -12, y: -40, width: 24, height: 36, rx: 5, fill: rgba(GALL, .45), stroke: GALL, 'stroke-width': 2.2 }, sk); mk('rect', { x: -13, y: -48, width: 26, height: 9, rx: 3, fill: 'rgba(160,164,154,.75)', stroke: '#a0a49a', 'stroke-width': 1.6 }, sk);
    const l1 = L(svg, 300, 170, '真的很苦', BADL, 24), l2 = L(svg, 690, 240, '本来是甜的', GOLD, 22), l3 = L(svg, 720, 150, '一层苦胆', GALL, 24);
    on(tl, [ch, dk], tE - .4, .5); on(tl, pg, tE - .3, .5); kid.show(tl, tE - .3); kid.breathe(tl, tE, tGa + 6);
    // 读外国的文字，真的很苦：皱眉、冒汗
    kid.face(tl, t0 + .3, 'frown'); kid.face(tl, tHa + .1, 'worry'); kid.sweat(tl, tHa + .2, 1.4); SHOW(tl, l1, tHa + .2);
    // 故事本来是甜的：蜂巢出来，闪光，滴蜜
    on(tl, cm, tSw - .1, .5); sparkle(tl, svg, 560, top - 40, tSw + .3, { r: 26 }); tl.fromTo(cm.drip, { y: 0 }, { y: 10, duration: .8, ease: 'power2.in', immediateRender: false }, tSw + .4); SHOW(tl, l2, tSw + .2); kid.face(tl, tSw + .3, 'happy');
    // 可是上面撒了一层苦胆：瓶子歪过来，绿粉落下，蜂巢蒙上一层绿；孩子尝一口，苦得皱眉
    on(tl, shk, tGa - .2, .4); tl.to(shk, { rotation: -150, svgOrigin: '580 128', duration: .5, ease: 'power2.inOut' }, tGa + .1);
    tl.to(shk, { y: 5, duration: .12, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tGa + .6);
    sprinkle(tl, svg, 568, 154, top - 52, tGa + .55, 1.1, { n: 20, w: 8, sp: 30, off: -8 }); on(tl, gv, tGa + .9, 1); SHOW(tl, l3, tGa + .3);
    fadeOut(tl, shk, tGa + 1.8, .5); kid.pose(tl, tGa + 1.6, { ...READ, a1: 84, e1: 24 }, .4); kid.pose(tl, tGa + 2.1, { ...READ, a1: 40, e1: 150, head: -4 }, .4);
    kid.face(tl, tGa + 2.5, 'tired'); kid.shakeBody(tl, tGa + 2.5, .7, .7);
  };

  // ── 学英语：一个学生戴着耳机，跟着英文歌点头（金色音符飘出来）；学到后来，摘下耳机，音符变灰掉下去；
  //    “不是歌不好听”：一个大音符重新亮起（打勾）；背单词：桌上一叠单词卡；考试：一张打满红叉的卷子；最后一颗金色的糖变成绿色的（甜的变苦了）
  A.english20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tEn = OPT(AT, s, 'eng', t0 + 1.6), tSo = OPT(AT, s, 'song', tEn + 2.6), tNs = OPT(AT, s, 'notsong', tSo + 2.2), tWo = OPT(AT, s, 'words', tNs + 1.6), tEx = OPT(AT, s, 'exam', tWo + 1), tBi = OPT(AT, s, 'bitter', tEx + 1);
    ground(svg, 100, 900, GY, { a: .3 });
    const st = person(svg, { x: 330, y: GY, h: 196, op: 0, hair: true }); st.pose(tl, 0, 'sit', .01, SIT); st.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, st, 330, GY, 1); hide(ch); const top = GY - st.SH - 22, dk = desk(svg, 372, 660, top, GY); hide(dk);
    const hp = mk('g', { opacity: 0 }, st.headG), HR = st.HR;
    P(hp, `M${-HR * 1.08},${HR * .1} Q0,${-HR * 2.05} ${HR * 1.08},${HR * .1}`, { c: COOL, w: 3 }); [-1, 1].forEach(k => mk('ellipse', { cx: k * HR * 1.05, cy: HR * .15, rx: HR * .3, ry: HR * .45, fill: rgba(COOL, .55), stroke: COOL, 'stroke-width': 2 }, hp));
    const NP = [[420, 170], [462, 128], [506, 176], [452, 214]];
    const ng = NP.map(([x, y]) => noteG(svg, x, y, 1, GOLD)), nd = NP.map(([x, y]) => noteG(svg, x, y, 1, GRAYN));
    const big = noteG(svg, 560, 150, 1.4, GOLD), okN = at_(OK(svg, 604, 132, 34), 604, 120);
    const cw = cardsW(svg, 470, top - 22), ex = examG(svg, 600, top - 52);
    const cd = candyG(svg, 790, 160, HONEY, 1.3), cd2 = candyG(svg, 790, 160, GALL, 1.3);
    const l1 = L(svg, 470, 80, '学英语', SOFT, 22), l2 = L(svg, 470, 80, '连英文歌都不想听了', BADL, 22), l3 = L(svg, 470, 410, '背单词', SOFT, 22), l4 = L(svg, 600, 410, '考试', SOFT, 22), l5 = L(svg, 790, 230, '甜的变成苦的', GALL, 22);
    on(tl, [ch, dk], tE - .4, .5); st.show(tl, tE - .3); st.breathe(tl, tE, tBi + 6);
    // 学英语的时候：戴上耳机，跟着歌点头，金色音符飘出来
    on(tl, hp, tEn - .2, .4); st.face(tl, tEn + .1, 'happy'); st.nod(tl, tEn + .3, 4, 8, .25); SHOW(tl, l1, tEn + .2);
    ng.forEach((n, i) => tl.fromTo(n, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .6, immediateRender: false }, tEn + .3 + i * .25));
    // 学到后来，连英文歌都不想听了：摘下耳机，音符变灰掉下去
    fadeOut(tl, [hp, l1], tSo, .4); st.face(tl, tSo + .1, 'tired'); st.to(tl, tSo + .2, .5, { head: 14 });
    ng.forEach((n, i) => fadeOut(tl, n, tSo + .1 + i * .08, .3)); nd.forEach((n, i) => { tl.fromTo(n, { opacity: 0 }, { opacity: 1, duration: .15, immediateRender: false }, tSo + .1 + i * .08); tl.to(n, { y: 120, opacity: 0, duration: 1.2, ease: 'power2.in' }, tSo + .25 + i * .1); }); SHOW(tl, l2, tSo + .2);
    // 不是歌不好听：一个大音符重新亮起，打勾
    popIn(tl, big, tNs + .1, .5); popIn(tl, okN, tNs + .5, .4); st.to(tl, tNs + .2, .4, { head: 0 }); st.face(tl, tNs + .3, 'neutral');
    // 是背单词、考试：一叠单词卡、一张打满红叉的卷子
    fadeOut(tl, [big, okN, l2], tWo - .2, .4); popIn(tl, cw, tWo + .05, .5); SHOW(tl, l3, tWo + .1); st.face(tl, tWo + .3, 'worry'); st.pose(tl, tWo + .2, { ...SIT, head: 18 }, .5);
    popIn(tl, ex, tEx + .05, .5); SHOW(tl, l4, tEx + .1); st.sweat(tl, tEx + .3, 1.2); st.face(tl, tEx + .3, 'tired');
    // 把甜的东西变成苦的了：金色的糖变成绿色的
    popIn(tl, cd, tBi - .4, .4); on(tl, cd2, tBi + .4, .8); fadeOut(tl, cd, tBi + .5, .8); SHOW(tl, l5, OPT(AT, s, 'bl', tBi + 2.1) + .1);
  };

  // ── 信仰也可能被我们弄苦：一间屋子，墙上的架子上一本圣经；父亲指着，孩子坐在桌边抄经文（纸一张张叠起来：抄十遍）；
  //    孩子扭来扭去，父亲生气；窗外一个球在跳，门上挂了锁（不许出去玩）；屋子淡去，孩子长大了，再看到圣经，想的气泡里是戒尺和那叠纸（挨罚），皱眉
  A.copy20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'home', t0 + 2), tCo = OPT(AT, s, 'copy', tHo + 1.6), tSi = OPT(AT, s, 'sit', tCo + 1.6), tNp = OPT(AT, s, 'noplay', tSi + 1.4),
      tGr = OPT(AT, s, 'grown', tNp + 1.6), tBi = OPT(AT, s, 'bible', tGr + 1.2), tPu = OPT(AT, s, 'punish', tBi + 1);
    ground(svg, 60, 940, GY, { a: .3 });
    const room = mk('g', { opacity: 0 }, svg);
    P(room, `M90,${GY} L90,96 L760,96 L760,${GY}`, { c: 'rgba(217,201,168,.55)', w: 2.6 });
    P(room, 'M210,186 L330,186', { c: WOOD, w: 3 });                                            // 架子
    mk('rect', { x: 540, y: 128, width: 96, height: 82, rx: 3, fill: 'rgba(120,160,200,.12)', stroke: SAND, 'stroke-width': 2.4 }, room); P(room, 'M588,128 L588,210 M540,169 L636,169', { c: SAND, w: 1.8 });   // 窗
    mk('rect', { x: 672, y: GY - 150, width: 64, height: 150, rx: 2, fill: 'rgba(60,46,34,.5)', stroke: WOOD, 'stroke-width': 2.4 }, room); mk('circle', { cx: 724, cy: GY - 74, r: 3.4, fill: WOOD }, room);   // 门
    const bib = bibleG(svg, 270, 170, .55), bgl = glow(svg, 270, 166, 34, { a: .45 });
    const ball = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 612, cy: 196, r: 10, fill: 'rgba(240,160,120,.6)', stroke: '#f0b48c', 'stroke-width': 2 }, ball);
    const lock = mk('g', { opacity: 0 }, svg); mk('rect', { x: 694, y: GY - 84, width: 22, height: 18, rx: 3, fill: 'rgba(160,164,154,.6)', stroke: '#c8ccc4', 'stroke-width': 2 }, lock); P(lock, `M698,${GY - 84} q7,-14 14,0`, { c: '#c8ccc4', w: 2.4 }); lock._o = `705 ${GY - 76}`;
    const pa = person(svg, { x: 170, y: GY, h: 190, op: 0, hair: true }); pa.face(tl, 0, 'neutral', .01);
    const kid = person(svg, { x: 340, y: GY, h: 120, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, WRITE20); kid.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, kid, 340, GY, 1); hide(ch); const top = GY - kid.SH - 18, dk = desk(svg, 370, 490, top, GY); hide(dk);
    const pages = [0, 1, 2, 3, 4, 5].map(i => mk('rect', { x: 420 + (i % 2) * 3, y: top - 7 - i * 6, width: 48, height: 6, rx: 1, fill: 'rgba(246,239,224,.88)', stroke: LIGHT, 'stroke-width': 1, opacity: 0 }, svg));
    const lC = L(svg, 445, 270, '抄十遍经文', SOFT, 22), lN = L(svg, 600, 240, '不许出去玩', BADL, 22);
    const man = person(svg, { x: 470, y: GY, h: 190, op: 0, hair: true, f: 1 }); man.face(tl, 0, 'neutral', .01);
    const bigB = bibleG(svg, 610, 250, .9), th = bubble(svg, 300, 120, 200, 110, 440, 210, { kind: 'think', c: BADL });
    const rl = mk('g', { transform: 'rotate(-24 270 120)' }, th.inner); mk('rect', { x: 226, y: 113, width: 88, height: 13, rx: 2, fill: 'rgba(191,174,146,.6)', stroke: WOOD, 'stroke-width': 2 }, rl);
    [0, 1, 2].forEach(i => mk('rect', { x: 330 + i * 3, y: 118 - i * 7, width: 40, height: 6, rx: 1, fill: 'rgba(246,239,224,.85)' }, th.inner));
    const lP = L(svg, 300, 226, '体罚', BADL, 24);
    on(tl, room, tE - .4, .6); on(tl, [bib, bgl], tE - .2, .6);
    // 有的家里：父亲和孩子出来
    pa.show(tl, tHo - .3); kid.show(tl, tHo - .2); on(tl, [ch, dk], tHo - .3, .5); [pa, kid].forEach(p => p.breathe(tl, tHo, tGr + 1));
    // 孩子不听话，就罚他抄十遍经文：父亲指着；纸一张张叠起来
    pa.pose(tl, tCo - .6, 'point', .4); pa.face(tl, tCo - .5, 'angry'); kid.face(tl, tCo, 'sad'); kid.gesture(tl, tCo + .2, 2.2, .5, 3);
    pages.forEach((p, i) => on(tl, p, tCo + .3 + i * .3, .2)); SHOW(tl, lC, tCo + .2);
    // 不好好坐着：孩子扭来扭去，父亲更生气
    kid.shakeBody(tl, tSi + .1, .9, .9); pa.pose(tl, tSi + .2, { a1: 120, e1: 10 }, .3); pa.pose(tl, tSi + .7, 'point', .3);
    // 就不允许他出去玩：窗外一个球在跳，门上挂了锁
    on(tl, ball, tNp - .2, .3); tl.fromTo(ball, { y: 0 }, { y: -26, duration: .3, yoyo: true, repeat: 5, ease: 'sine.out', immediateRender: false }, tNp); popIn(tl, lock, tNp + .4, .4); SHOW(tl, lN, tNp + .3); kid.face(tl, tNp + .3, 'cry');
    // 孩子长大以后：屋子淡去，一个大人站在那里
    fadeOut(tl, [room, ball, lock, lC, lN, ch, dk, ...pages, bib, bgl], tGr - .2, .8); pa.fade(tl, tGr - .2, 0, .8); kid.fade(tl, tGr - .2, 0, .8);
    man.show(tl, tGr + .2); man.breathe(tl, tGr + .2, tPu + 6);
    // 一想到圣经：一本圣经出现在他面前
    popIn(tl, bigB, tBi + .1, .5); man.face(tl, tBi + .3, 'look');
    // 想到的就是体罚：想的气泡里是戒尺和那叠纸；他皱眉往后缩
    POP(tl, th, tPu + .05, .5); SHOW(tl, lP, tPu + .3); man.face(tl, tPu + .3, 'frown'); man.to(tl, tPu + .4, .5, { lean: -8 }); man.pose(tl, tPu + .4, 'tense', .5);
  };

  // ── 圣经本来是甜的：桌上一本圣经发着暖光，旁边一块蜂巢滴着蜜；说到“是我们在上面撒了一层苦胆”，
  //    一个人拿着小瓶子走过来往上撒绿粉，暖光暗下去，蜂巢、圣经蒙上一层绿
  A.honey20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWe = OPT(AT, s, 'we', t0 + 2);
    ground(svg, 100, 900, GY, { a: .3 });
    const tb = desk(svg, 330, 648, 352, GY); hide(tb);
    const bg = glow(svg, 480, 300, 92, { a: .55, rays: 8 }), bib = bibleG(svg, 430, 326, .85), cm = combG(svg, 548, 316, 1);
    const gv = mk('ellipse', { cx: 490, cy: 326, rx: 120, ry: 32, fill: rgba(GALL, .45), opacity: 0 }, svg);
    const man = person(svg, { x: 880, y: GY, h: 200, op: 0, hair: true, f: -1 }); man.face(tl, 0, 'neutral', .01);
    const sh = shakerH(man.root); man.hold(sh, 1, 0, 0); sh.st.rot = 150; sh.draw();   // 瓶口朝下、往前歪
    on(tl, tb, tE - .4, .5); on(tl, [bg, bib, cm], tE - .3, .6); sparkle(tl, svg, 490, 288, t0 + .4, { r: 30 }); tl.fromTo(cm.drip, { y: 0 }, { y: 10, duration: .9, ease: 'power2.in', immediateRender: false }, t0 + .6);
    // 是我们在上面撒了一层苦胆：一个人拿着小瓶子走到桌边，俯身把瓶子举到圣经、蜂巢上面往下撒
    man.show(tl, tWe - .8); on(tl, sh, tWe - .8, .3); man.walk(tl, tWe - .7, 664, 1.1); man.pose(tl, tWe + .45, { a1: 130, e1: -10, lean: 12 }, .45);
    const [hx, hy] = man.handAt(1), mx = hx - 21, my = hy + 36;
    [0, 1, 2, 3].forEach(i => { man.to(tl, tWe + .95 + i * .3, .15, { a1: 124 }); man.to(tl, tWe + 1.1 + i * .3, .15, { a1: 130 }); });
    sprinkle(tl, svg, mx, my + 4, 300, tWe + .95, 1.3, { n: 30, w: 8, sp: 64, off: -66 });
    on(tl, gv, tWe + 1.3, 1.2); tl.to([bg, bib.firstChild], { opacity: .22, duration: 1.2 }, tWe + 1.3); man.face(tl, tWe + .6, 'blank');
  };

  window.FIG22H = { sprinkle, shakerH, pageG, storyG, noteG, cardsW, examG, candyG, keyG, lyreH, pigG, troughG, fenceG, homeG, treeG, tabletsG, crossG, lampG, cupH, magH, flyG, classG, sayB, boxH, cookieJar, thornG, rulerG, HONEY, PINK, GALL, GRAYN };
})();
