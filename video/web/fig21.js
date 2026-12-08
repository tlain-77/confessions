// 第十九讲（卷一第十三章下 · 不是如此，不是如此）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13.js（window.FIG13H）、fig16.js（window.FIG16H）、fig17.js（window.FIG17H）、
// fig18.js（window.FIG18H）、fig20.js（window.FIG20H）的画法；挂到 window.ANIMS 上，场景表 self21_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊、眼睛：只画成光（glow）。“神的真理在心里喊”“神的眼睛”“神的灵”都画成光；
// 十字架只画空的十字架。圣经和历史里的人（奥古斯丁、路德、加尔文、提摩太一家）和比方里的人照常画成人。
// 例子都是真实的事（圣经、历史、日常生活）；《埃涅依斯》只当成书里编出来的故事（画在书卷、框里），书里的神明、鬼魂都不画。
// 字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, zzz, rgba, base, OPT, desk, chair, DROP } = window.FIG;
  const { hide, fadeOut, X, OK, QM, mover, crown, heartG, bibleG } = window.FIG13H;
  const { schoolG, fireG, flicker, tEnter, P, on, drawOn, winMoon, rodG, heartGold } = window.FIG16H;
  const { scrollG, bookG, openBookG, scaleG, arrowP, held, popIn, podiumG } = window.FIG17H;
  const { beamG, panelG, lumpG, roadP, at_, churchG } = window.FIG18H;
  const { tearG, fall, horseG, chalkG, abacusG, tvG, brickG, L, bookH, scrollH, COOL, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND, WATER, CLAY, DARK, SIT, READ, WRITE20 } = window.FIG20H;
  const A = window.ANIMS;
  const RED = '#b4584e', HONEY = '#f0c060';

  // ── 小东西 ──
  // 裁剪：只露出 (x, y, w, h) 这一块（东西“陷进地里”、帘子后面的东西用）
  let CPN = 0;
  const clipG = (par, x, y, w, h) => { const svg = par.ownerSVGElement || par, id = 'cp21_' + (svg._uid || 0) + '_' + (++CPN);
    const cp = mk('clipPath', { id }, svg.querySelector('defs')); mk('rect', { x, y, width: w, height: h }, cp);
    return mk('g', { 'clip-path': `url(#${id})` }, par); };
  // 门帘（门框底边中心 x、地面 gy、宽 w、高 h）：两片帘子 cl、cr（open 时各自往两边收起来）；inner 是帘子后面的东西（先画，帘子盖在上面）
  const curtainG = (par, x, gy, w = 170, h = 210, o = {}) => {
    const x0 = x - w / 2, x1 = x + w / 2, top = gy - h, g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x0, y: top, width: w, height: h, fill: 'rgba(10,9,8,.9)' }, g);
    const inner = clipG(g, x0, top, w, h);
    const c = o.c || '#d08a78', fill = o.fill || 'rgba(140,46,44,.9)';
    const half = k => { const hg = mk('g', {}, g), hw = w / 2, xa = k < 0 ? x0 : x;
      mk('rect', { x: xa, y: top + 4, width: hw, height: h - 4, fill, stroke: c, 'stroke-width': 2 }, hg);
      for (let i = 1; i < 4; i++) P(hg, `M${xa + i * hw / 4},${top + 8} q${i % 2 ? 5 : -5},${h * .5} 0,${h - 12}`, { c: 'rgba(240,190,170,.32)', w: 1.6 });
      for (let i = 0; i < 6; i++) P(hg, `M${xa + 5 + i * (hw - 10) / 5},${gy - 1} l0,-9`, { c: GOLD, w: 2 });
      P(hg, `M${xa + 2},${gy - 12} L${xa + hw - 2},${gy - 12}`, { c: GOLD, w: 1.6 });
      return hg; };
    const cl = half(-1), cr = half(1);
    P(g, `M${x0 - 14},${gy} L${x0 - 14},${top - 8} M${x1 + 14},${gy} L${x1 + 14},${top - 8} M${x0 - 28},${top - 8} L${x1 + 28},${top - 8} M${x0 - 22},${top - 20} L${x1 + 22},${top - 20}`, { c: SAND, w: 3.4 });
    P(g, `M${x0 - 6},${top + 2} L${x1 + 6},${top + 2}`, { c: GOLD, w: 3 });
    const open = (tl, t, k = .16, d = .9) => { tl.to(cl, { scaleX: k, svgOrigin: `${x0} ${top}`, duration: d, ease: 'power2.inOut' }, t); tl.to(cr, { scaleX: k, svgOrigin: `${x1} ${top}`, duration: d, ease: 'power2.inOut' }, t); };
    const sway = (tl, t, n = 2) => tl.to([cl, cr], { scaleX: .97, svgOrigin: `${x} ${top}`, duration: .6, yoyo: true, repeat: n * 2 - 1, ease: 'sine.inOut' }, t);
    return { g, cl, cr, inner, open, sway, top, x0, x1 }; };
  // 一张网（上边中心 (x, y)、宽 w、高 h）：一道道往下收拢的绳子和几道横绳；_o 在上边中心（从上面落下来）
  const netG = (par, x, y, w = 150, h = 130) => { const g = mk('g', { opacity: 0 }, par); let d = '';
    for (let i = 0; i <= 8; i++) { const u = i / 8, xs = x - w / 2 + u * w, xe = x + (u - .5) * w * .62; d += `M${xs.toFixed(1)},${y} Q${(xs + (u - .5) * 18).toFixed(1)},${(y + h * .6).toFixed(1)} ${xe.toFixed(1)},${y + h} `; }
    for (let j = 1; j <= 4; j++) { const v = j / 4.4, yy = y + v * h, ww = w * (1 - v * .38); d += `M${(x - ww / 2).toFixed(1)},${yy.toFixed(1)} Q${x},${(yy + 12).toFixed(1)} ${(x + ww / 2).toFixed(1)},${yy.toFixed(1)} `; }
    P(g, d, { c: '#cbbfa6', w: 1.8 }); P(g, `M${x - w / 2 - 6},${y} L${x + w / 2 + 6},${y}`, { c: WOOD, w: 3.4 });
    g._o = `${x} ${y}`; return g; };
  // 药瓶（中心 (x, y)）：瓶上贴着说明（几行小字）
  const pillG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 22 * s, y: y - 28 * s, width: 44 * s, height: 62 * s, rx: 8 * s, fill: 'rgba(180,120,60,.4)', stroke: '#d9a66a', 'stroke-width': 2.4 }, g);
    mk('rect', { x: x - 15 * s, y: y - 42 * s, width: 30 * s, height: 14 * s, rx: 3 * s, fill: 'rgba(240,240,236,.55)', stroke: '#ece8e0', 'stroke-width': 2 }, g);
    mk('rect', { x: x - 18 * s, y: y - 14 * s, width: 36 * s, height: 34 * s, rx: 2, fill: 'rgba(246,239,224,.88)' }, g);
    [0, 1, 2, 3].forEach(i => P(g, `M${x - 13 * s},${y - 7 * s + i * 8 * s} L${x + (i % 2 ? 6 : 12) * s},${y - 7 * s + i * 8 * s}`, { c: 'rgba(60,50,40,.85)', w: 1.6 }));
    g._o = `${x} ${y}`; return g; };
  // 一块蜂巢（中心 (x, y)）：七个六角格，下面挂一滴蜜（drip）
  const combG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par), r = 14 * s;
    const hx = (cx, cy) => { let d = ''; for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i + Math.PI / 6; d += (i ? ' L' : 'M') + `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; } return d + ' Z'; };
    [[0, 0], [1, 0], [-1, 0], [.5, -1], [-.5, -1], [.5, 1], [-.5, 1]].forEach(([i, j]) => mk('path', { d: hx(x + i * r * Math.sqrt(3), y + j * r * 1.5), fill: 'rgba(240,180,60,.42)', stroke: HONEY, 'stroke-width': 2 }, g));
    const drip = mk('path', { d: DROP(x + 9 * s, y + 38 * s, 6 * s), fill: 'rgba(240,180,60,.8)', stroke: HONEY, 'stroke-width': 1.4 }, g);
    g._o = `${x} ${y}`; g.drip = drip; return g; };
  // 一杯水插着一根筷子（杯底中心 x、桌面 gy）：水面下那一截看起来折了（bent）；real 是“其实是直的”那条虚线
  const glassG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par), w = 74, h = 112, top = gy - h, wl = gy - 62;
    mk('path', { d: `M${x - w / 2},${top} L${x - w / 2 + 6},${gy} L${x + w / 2 - 6},${gy} L${x + w / 2},${top}`, fill: 'rgba(200,220,240,.06)', stroke: '#cfdbe6', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
    mk('path', { d: `M${x - w / 2 + 3},${wl} L${x - w / 2 + 6},${gy - 2} L${x + w / 2 - 6},${gy - 2} L${x + w / 2 - 3},${wl} Z`, fill: rgba(WATER, .3) }, g);
    P(g, `M${x - w / 2 + 3},${wl} L${x + w / 2 - 3},${wl}`, { c: WATER, w: 2 });
    const ax = x + 48, ay = top - 48, bx = x + 8, by = wl, k = (gy - 8 - by) / (by - ay);
    P(g, `M${ax},${ay} L${bx},${by}`, { c: '#e8c690', w: 4.6 });
    const bent = P(g, `M${bx},${by} L${x - 27},${gy - 30}`, { c: '#e8c690', w: 4.6 });
    const real = P(g, `M${bx},${by} L${(bx - (ax - bx) * k).toFixed(1)},${gy - 8}`, { c: GREEN, w: 2.6, dash: '6 6' }); hide(real);
    return { g, bent, real, bend: [x - 30, gy - 34], fix: [bx - (ax - bx) * k, gy - 8] }; };
  // 有柱子、有三角楣的大楼（市政厅：底边中心 x、地面 gy）
  const hallG = (par, x, gy, w = 200, h = 130) => { const g = mk('g', { opacity: 0 }, par), x0 = x - w / 2, x1 = x + w / 2, top = gy - h;
    mk('path', { d: `M${x0 - 12},${top} L${x},${top - 44} L${x1 + 12},${top} Z`, fill: 'rgba(30,28,26,.6)', stroke: SAND, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x0 - 12},${top} L${x1 + 12},${top} M${x0 - 6},${top + 10} L${x1 + 6},${top + 10} M${x0 - 16},${gy} L${x1 + 16},${gy} M${x0 - 8},${gy - 8} L${x1 + 8},${gy - 8}`, { c: SAND, w: 2.6 });
    for (let i = 0; i < 5; i++) { const cx = x0 + 14 + i * (w - 28) / 4; P(g, `M${cx - 6},${gy - 8} L${cx - 6},${top + 10} M${cx + 6},${gy - 8} L${cx + 6},${top + 10}`, { c: SAND, w: 2 }); }
    P(g, `M${x},${top - 44} L${x},${top - 74}`, { c: SAND, w: 2.2 }); mk('path', { d: `M${x},${top - 74} L${x + 26},${top - 67} L${x},${top - 60} Z`, fill: rgba(BADL, .5), stroke: BADL, 'stroke-width': 1.6 }, g);
    return g; };
  // 一封信（中心 (x, y)）：信封加一个红色的封蜡
  const letterG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 26 * s, y: y - 17 * s, width: 52 * s, height: 34 * s, rx: 3, fill: 'rgba(242,227,194,.85)', stroke: LIGHT, 'stroke-width': 1.8 }, g);
    P(g, `M${x - 26 * s},${y - 17 * s} L${x},${y + 3 * s} L${x + 26 * s},${y - 17 * s}`, { c: 'rgba(120,100,80,.8)', w: 1.6 });
    mk('circle', { cx: x, cy: y + 3 * s, r: 5 * s, fill: '#b4433a' }, g); g._o = `${x} ${y}`; return g; };
  // 一块小牌子（中心 (x, y)）：学历证书（卷起来系红绳）/ 头衔的桌牌 / 一串“高深的名词”的气泡
  const diplomaG = (par, x, y) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 34, y: y - 12, width: 68, height: 24, rx: 12, fill: 'rgba(242,227,194,.8)', stroke: LIGHT, 'stroke-width': 2 }, g);
    mk('ellipse', { cx: x + 34, cy: y, rx: 5, ry: 12, fill: 'rgba(210,190,150,.9)', stroke: LIGHT, 'stroke-width': 1.6 }, g);
    P(g, `M${x - 4},${y - 12} L${x - 4},${y + 12} M${x + 4},${y - 12} L${x + 4},${y + 12} M${x},${y + 12} l-8,14 M${x},${y + 12} l8,14`, { c: '#c0392b', w: 2.4 }); g._o = `${x} ${y}`; return g; };
  const plateG = (par, x, y) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 40},${y + 14} L${x - 32},${y - 14} L${x + 32},${y - 14} L${x + 40},${y + 14} Z`, fill: 'rgba(243,211,140,.3)', stroke: GOLD, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x - 20},${y} L${x + 20},${y}`, { c: '#fff1c8', w: 3 }); P(g, `M${x - 12},${y + 7} L${x + 12},${y + 7}`, { c: 'rgba(255,241,200,.6)', w: 1.6 }); g._o = `${x} ${y}`; return g; };
  const jargonG = (par, x, y) => { const g = bubble(par, x, y, 96, 52, x - 30, y + 46, { c: COOL });
    [0, 1].forEach(i => P(g.inner, `M${x - 32},${y - 8 + i * 15} q6,-7 12,0 t12,0 t12,0 t12,0 t12,0`, { c: COOL, w: 1.8 })); g._o = `${x} ${y}`; return g; };
  // 一个“空”的框（虚线方框：帘子后面什么也没有）
  const emptyG = (par, x, y, w = 70, h = 60) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 6, fill: 'none', stroke: 'rgba(200,192,176,.7)', 'stroke-width': 2, 'stroke-dasharray': '6 6' }, g); g._o = `${x} ${y}`; return g; };
  // 一块岩石（底边中心 x、地面 gy）：上面平，人可以站在上面（top 是石头顶面）
  const rockG = (par, x, gy, w = 170, h = 90) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - w / 2},${gy} L${x - w / 2 + 16},${gy - h * .6} L${x - w * .22},${gy - h} L${x + w * .25},${gy - h} L${x + w / 2 - 12},${gy - h * .55} L${x + w / 2},${gy} Z`, fill: 'rgba(120,124,126,.32)', stroke: STONE, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x - w * .1},${gy - h * .7} l14,18 M${x + w * .2},${gy - h * .4} l-10,16`, { c: 'rgba(154,163,166,.6)', w: 1.8 }); return { g, top: gy - h }; };
  // 一根戒尺（握的那头在原点）
  const rulerH = par => { const g = held(mk('g', {}, par)); mk('rect', { x: -4, y: -6, width: 96, height: 12, rx: 2, fill: 'rgba(191,174,146,.55)', stroke: WOOD, 'stroke-width': 2 }, g);
    for (let i = 1; i < 8; i++) P(g, `M${i * 12},${-6} l0,5`, { c: 'rgba(60,50,40,.7)', w: 1.2 }); return g; };
  // 一块写着字的牌（中心 (x, y)）：AENEAS 之类的拉丁字（hideText 时字先藏着，用 ts 一个一个亮出来）
  const SLATE = (par, x, y, lines, o = {}) => chalkG(par, x, y, lines, { w: 200, h: 84, s: 30, ...o });
  // 拿在手里的石板（原点在手上）：上面写着 A B C
  const slateH = (par, t = 'A B C') => { const g = held(mk('g', { opacity: 0 }, par)); gsap.set(chalkG(g, 0, -22, [t], { w: 74, h: 42, s: 17 }), { opacity: 1 }); return g; };
  // 场景里常用的“一团光”：在 (x, y)，半径 r；rays 道光线
  const LT = (svg, x, y, r = 40, rays = 10, a = .85) => glow(svg, x, y, r, { a, rays });
  // 两个人中间的一根线（约定：两个人头之间连一条金线）
  const linkP = (svg, a, b) => P(svg, `M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${Math.min(a[1], b[1]) - 40} ${b[0]},${b[1]}`, { c: GOLD, w: 2.2, dash: '5 6', op: 0 });

  // ════════ 开头 ════════
  // ── 上一次（第十三章前十一句）：小奥古斯丁站在中间；左边希腊文的石板、算盘（他皱眉推开），右边一卷故事（他喜欢）；
  //    他读故事读哭了（狄多）；左上一团光（神），一根暗绳从书卷那边拉着他，把他从光那边拉开；他身边一滴只有虚线的泪（没有为自己哭过）；
  //    最后他变成一团泥土，陷进地里（“我这一团泥土只会钻入泥土”）
  A.recap19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGr = OPT(AT, s, 'greek', t0 + 3), tBa = OPT(AT, s, 'basics', tGr + 1.2), tLa = OPT(AT, s, 'latin', tBa + 1.4), tDi = OPT(AT, s, 'dido', tLa + 2),
      tCr = OPT(AT, s, 'cry', tDi + 3), tPu = OPT(AT, s, 'pull', tCr + 2.4), tNo = OPT(AT, s, 'none', tPu + 1.2), tCl = OPT(AT, s, 'clay', tNo + 3.2);
    ground(svg, 60, 940, GY, { a: .32 });
    const kid = person(svg, { x: 470, y: GY, h: 130, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'neutral', .01);
    const gk = chalkG(svg, 230, 150, ['Α Β Γ Δ'], { w: 150, h: 64, s: 26 }), ab = abacusG(svg, 230, 262, 1.1);
    const x1 = at_(X(svg, 312, 140, 34), 312, 128), x2 = at_(X(svg, 290, 258, 34), 290, 246);
    const sc = scrollG(svg, 770, 200, 120, 76), cr = crown(svg, 770, 214, .55);
    const l1 = L(svg, 230, 104, '讨厌希腊文'), l2 = L(svg, 230, 318, '讨厌认字、算术'), l3 = L(svg, 770, 140, '爱拉丁文的故事', GOLD);
    const lt = LT(svg, 110, 70, 40, 10), rope = P(svg, 'M716,214 Q660,300 606,300', { c: 'rgba(90,70,60,.9)', w: 4, op: 0 });
    const tq = tearG(svg, 0, 0, 13, { fill: false, c: COOL }), qm = QM(svg, 0, 0, 34);
    const clip = clipG(svg, 0, 0, 1000, GY), lump = lumpG(clip, 640, GY, 1.3), l4 = L(svg, 680, 408, '一团泥土', CLAY);
    on(tl, [gk, ab, sc], tE - .4, .6); on(tl, cr, tE - .2, .5); kid.show(tl, tE - .3); kid.breathe(tl, tE, tCl + 4);
    // 讨厌希腊文、讨厌认字算术：皱眉，把石板、算盘推开
    kid.face(tl, tGr, 'frown'); kid.pose(tl, tGr + .1, { a1: 70, e1: 10 }, .4); popIn(tl, x1, tGr + .4, .4); SHOW(tl, l1, tGr + .2);
    popIn(tl, x2, tBa + .3, .4); SHOW(tl, l2, tBa + .2); kid.shakeBody(tl, tBa + .3, .5, .6);
    // 却很爱拉丁文的故事：转过身，高高兴兴走到书卷前
    kid.pose(tl, tLa - .1, 'relax', .3); kid.turn(tl, tLa, 1); kid.face(tl, tLa + .2, 'happy'); kid.walk(tl, tLa + .3, 600, 1.1); hearts(tl, svg, 770, 150, tLa + .8, 3, { s: 10 }); SHOW(tl, l3, tLa + .2);
    // 读到狄多为爱自杀，哭得很伤心
    kid.pose(tl, tDi, READ, .5); kid.face(tl, tDi + .3, 'sad'); tl.to(cr, { opacity: .45, duration: .8 }, tDi + 1.2);
    kid.face(tl, tCr, 'cry'); kid.tears(tl, tCr + .1, 2.4);
    // 这些故事正在把他从神那里拉走：左上一团光；一根暗绳从书卷拉着他，他往右滑开
    on(tl, lt, tPu - 1.2, .8); drawOn(tl, rope, tPu - .2, .6); kid.to(tl, tPu + .4, 1.4, { x: 680 }, 'sine.inOut'); tl.to(rope, { attr: { d: 'M716,214 Q702,300 686,300' }, duration: 1.4, ease: 'sine.inOut' }, tPu + .4);
    fadeOut(tl, [x1, x2, l1, l2], tPu, .5);
    // 他却没有为自己流过一滴眼泪：身边一滴虚线的泪，一个问号
    const [hx, hy] = kid.headAt({ ...kid.cur, x: 680 });
    gsap.set(tq, { x: hx - 56, y: hy - 30 }); gsap.set(qm, { x: hx - 92, y: hy - 18 });
    on(tl, tq, tNo + 1.4, .5); on(tl, qm, tNo + 1.8, .4);
    // 我这一团泥土只会钻入泥土：孩子淡下去，一团泥落到地上，慢慢陷进地里
    fadeOut(tl, [tq, qm, l3, rope], tCl - .2, .4); kid.fade(tl, tCl, 0, .6);
    gsap.set(lump, { x: 40 }); popIn(tl, lump, tCl + .3, .5); tl.to(lump, { y: 34, duration: 2.2, ease: 'sine.in' }, tCl + 1); SHOW(tl, l4, tCl + .6);
    tl.to(lt, { opacity: .55, duration: 1 }, tCl + .4);
  };

  // ── 今天（第十三章后半段）：上面二十个小格子（二十句），前十一格读过了（暗金），第十二到二十格亮起来；
  //    下面分成两半：左边小时候的他在哭；右边现在的他，上面一团光照下来，胸口亮了（神的真理在心里说话）
  A.halves19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRa = OPT(AT, s, 'range', t0 + 2.6), tH1 = OPT(AT, s, 'half1', tRa + 2.4), tH2 = OPT(AT, s, 'half2', tH1 + 2.4), tTr = OPT(AT, s, 'truth', tH2 + 1.6);
    const cells = []; for (let i = 0; i < 20; i++) cells.push(mk('rect', { x: 230 + i * 27, y: 34, width: 23, height: 22, rx: 3, fill: i < 11 ? rgba(GOLD, .16) : 'rgba(0,0,0,0)', stroke: i < 11 ? 'rgba(181,170,150,.7)' : 'rgba(181,170,150,.45)', 'stroke-width': 1.6, 'stroke-dasharray': i < 11 ? 'none' : '4 4', opacity: 0 }, svg));
    const lR = L(svg, 638, 92, '第十二句～第二十句', GOLD, 22);
    const pa = panelG(svg, 270, 250, 400, 250), pb = panelG(svg, 730, 250, 400, 250);
    const kid = person(svg, { x: 270, y: GY - 14, h: 120, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'sad', .01);
    const bk = openBookG(svg, 318, 300, .55);
    const man = person(svg, { x: 730, y: GY - 14, h: 180, op: 0, hair: true }); man.face(tl, 0, 'neutral', .01);
    const lt = LT(svg, 730, 150, 30, 10), bm = beamG(svg, 730, 168, GY - 14, 120, .12), [cx, cy] = man.chestAt(), hg = glow(svg, cx, cy, 24, { a: .9 });
    const l1 = L(svg, 270, 150, '小时候的他在哭', COOL, 22), l2 = L(svg, 730, 150, '现在的他', LIGHT, 22), l3 = L(svg, 730, 408, '神的真理在心里说话', GOLD, 22);
    on(tl, cells, tE - .4, .6);
    cells.slice(11).forEach((c, i) => tl.to(c, { attr: { fill: rgba(GOLD, .5), stroke: GOLD, 'stroke-dasharray': 'none' }, duration: .25 }, tRa + .3 + i * .12)); SHOW(tl, lR, tRa + .3);
    on(tl, pa, tH1 - .5, .5); kid.show(tl, tH1 - .3); on(tl, bk, tH1 - .2, .4); kid.breathe(tl, tH1, tTr + 6);
    kid.pose(tl, tH1, READ, .4); kid.face(tl, tH1 + .4, 'cry'); kid.tears(tl, tH1 + .5, 2.6); SHOW(tl, l1, tH1 + .3);
    on(tl, pb, tH2 - .5, .5); man.show(tl, tH2 - .3); man.breathe(tl, tH2, tTr + 6); SHOW(tl, l2, tH2 + .2); man.face(tl, tH2 + .3, 'look');
    on(tl, lt, tTr - .3, .6); on(tl, bm, tTr, .8); man.to(tl, tTr + .2, .5, { head: -14 }); on(tl, hg, tTr + .8, .7); man.face(tl, tTr + .9, 'content'); SHOW(tl, l3, tTr + .5);
    sparkle(tl, svg, cx, cy, tTr + 1.2, { r: 20 });
  };

  // ── 你听下来会发现：奥古斯丁（左）问了好几个问题（问号一个个冒出来）；右边几个人都举手（谁都答得出来）；
  //    问号变成对勾（答完了）；然后两级台子：书卷（故事）放在高的那级，石板（读书写字）放在矮的那级——摇摇晃晃（次序是乱的）
  A.questions19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMa = OPT(AT, s, 'many', t0 + 2.2), tEa = OPT(AT, s, 'easy', tMa + 2.4), tAl = OPT(AT, s, 'all', tEa + 1.6), tAf = OPT(AT, s, 'after', tAl + 2.2),
      tLo = OPT(AT, s, 'loved', tAf + 1.6), tOr = OPT(AT, s, 'order', tLo + 2);
    ground(svg, 60, 940, GY, { a: .32 });
    const au = person(svg, { x: 170, y: GY, h: 196, op: 0, hair: true }); au.face(tl, 0, 'neutral', .01);
    const qs = [0, 1, 2].map(i => at_(QM(svg, 290 + i * 70, 130 - (i % 2) * 30, 50), 290 + i * 70, 112 - (i % 2) * 30));
    const oks = [0, 1, 2].map(i => at_(OK(svg, 290 + i * 70, 130 - (i % 2) * 30, 46), 290 + i * 70, 114 - (i % 2) * 30));
    const xs = [560, 640, 720, 800], ppl = xs.map((x, i) => { const p = person(svg, { x, y: GY, h: i % 2 ? 120 : 160, op: 0, kind: i % 2 ? 'child' : 'adult', hair: i !== 2, dress: i === 2, f: -1 }); p.face(tl, 0, 'neutral', .01); return p; });
    const lE = L(svg, 360, 196, '问题都很简单', SOFT, 22);
    const pd = podiumG(svg, 600, 730, 250, GY), pd2 = podiumG(svg, 730, 860, 310, GY);
    const sc = scrollG(svg, 665, 222, 90, 56), sl = chalkG(svg, 800, 282, ['A B C'], { w: 100, h: 50, s: 20 });
    const xx = at_(X(svg, 730, 160, 50), 730, 142), lO = L(svg, 730, 410, '次序是乱的', BADL, 24);
    au.show(tl, tE - .3); au.breathe(tl, tE, tOr + 6); ppl.forEach((p, i) => { p.show(tl, tE - .2 + i * .1); p.breathe(tl, tE, tOr + 6); });
    // 问了好几个问题
    au.talk(tl, tMa, 2); au.gesture(tl, tMa, 2, .7); qs.forEach((q, i) => popIn(tl, q, tMa + .3 + i * .45, .4));
    SHOW(tl, lE, tEa + .2); au.face(tl, tEa + .3, 'smile');
    // 谁都答得出来：几个人都举手
    ppl.forEach((p, i) => { p.pose(tl, tAl + .2 + i * .15, 'pointUp', .4); p.face(tl, tAl + .3 + i * .15, 'happy'); });
    // 答完了：问号变对勾
    qs.forEach((q, i) => fadeOut(tl, q, tAf + i * .2, .3)); oks.forEach((o, i) => popIn(tl, o, tAf + .2 + i * .2, .4));
    ppl.forEach((p, i) => p.pose(tl, tAf + .4 + i * .1, 'relax', .5));
    // 我们小时候爱的东西，次序是乱的：众人退开，两级台子；故事放在上面，读书写字放在下面——摇晃
    fadeOut(tl, [...oks, lE], tLo - .3, .4); ppl.forEach((p, i) => p.fade(tl, tLo - .3 + i * .05, 0, .5));
    on(tl, [pd, pd2], tLo, .5); on(tl, sc, tLo + .4, .5); on(tl, sl, tLo + .6, .5); au.face(tl, tLo + .3, 'look');
    popIn(tl, xx, tOr + .2, .4); SHOW(tl, lO, tOr + .1); au.face(tl, tOr + .3, 'worry');
    tl.to([pd, pd2, sc, sl], { rotation: 3, svgOrigin: `730 ${GY}`, duration: .35, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tOr + .3);
  };

  // ════════ 第一句（第十二句） ════════
  // ── 他请神的真理在心里大声地喊：奥古斯丁站着，上面一团光照下来，胸口亮了；一个喊的气泡“不是这样！”，又一个更大的“不是这样！”
  A.shout19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 390, tE = tEnter(AT, s);
    const t0 = AT(s.at), tN1 = OPT(AT, s, 'no1', t0 + 3), tN2 = OPT(AT, s, 'no2', tN1 + .8);
    ground(svg, 200, 800, GY, { a: .3 });
    const au = person(svg, { x: 500, y: GY, h: 210, op: 0, hair: true }); au.face(tl, 0, 'neutral', .01);
    const lt = LT(svg, 500, 52, 38, 12), bm = beamG(svg, 500, 76, GY, 170, .12), [cx, cy] = au.chestAt(), hg = glow(svg, cx, cy, 30, { a: .95 });
    const b1 = bubble(svg, 290, 160, 210, 74, cx - 20, cy - 10, { kind: 'shout', t: '不是这样！', s: 30, c: GOLD, tc: '#f3d38c' });
    const b2 = bubble(svg, 720, 140, 250, 86, cx + 20, cy - 16, { kind: 'shout', t: '不是这样！', s: 36, c: GOLD, tc: '#f3d38c' });
    au.show(tl, tE - .3); on(tl, lt, tE - .3, .7); on(tl, bm, tE, .8); au.breathe(tl, tE, tN2 + 6);
    au.to(tl, t0 + .4, .6, { head: -12 }); au.face(tl, t0 + .5, 'look'); on(tl, hg, t0 + 1.2, .8); sparkle(tl, svg, cx, cy, t0 + 1.6, { r: 22 });
    POP(tl, b1, tN1, .45); au.face(tl, tN1, 'wow'); au.pose(tl, tN1 + .1, 'open', .4);
    POP(tl, b2, tN2, .45); tl.to(b2, { scale: 1.08, svgOrigin: `${cx + 20} ${cy - 16}`, duration: .2, yoyo: true, repeat: 1 }, tN2 + .6); au.face(tl, tN2 + 1, 'content');
    tl.to(hg, { scale: 1.25, svgOrigin: `${cx} ${cy}`, duration: .5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tN2 + .4);
  };

  // ── 纠正：一架天平，左盘一卷故事、右盘一块石板（读书写字）。小时候的他觉得故事更重要（左边沉下去）；
  //    现在一团光照到天平上，天平翻过来：石板那边沉下去（最基本的东西要好得多）
  A.correct19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMo = OPT(AT, s, 'more', t0 + 1.6), tNo = OPT(AT, s, 'now', tMo + 2), tBa = OPT(AT, s, 'basic', tNo + 3.2), tBe = OPT(AT, s, 'better', tBa + 3.4);
    ground(svg, 60, 940, GY, { a: .3 });
    const sc = scaleG(svg, 500, 170, 320); P(sc.g, `M500,280 L500,${GY} M440,${GY} L560,${GY}`, { c: SAND, w: 3 });
    const st = scrollG(sc.beam, 340, 196, 70, 44), sl = chalkG(sc.beam, 660, 194, ['A B C'], { w: 84, h: 44, s: 18 }); gsap.set([st, sl], { opacity: 1 });
    const kid = person(svg, { x: 170, y: GY, h: 128, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const man = person(svg, { x: 840, y: GY, h: 196, op: 0, hair: true, f: -1 }); man.face(tl, 0, 'neutral', .01);
    const lt = LT(svg, 500, 46, 34, 10), bm = beamG(svg, 500, 68, 170, 140, .12);
    const l1 = L(svg, 340, 300, '更重要？', SOFT, 24), l2 = L(svg, 660, 300, '最基本的', LIGHT, 24), l3 = L(svg, 660, 340, '要好得多', GOLD, 26);
    on(tl, sc.g, tE - .4, .6); kid.show(tl, tE - .3); kid.breathe(tl, tE, tNo + 1);
    // 小时候：故事比读书写字更重要——左边沉下去
    kid.face(tl, t0 + .3, 'happy'); kid.pose(tl, tMo - .3, 'point', .4);
    tl.to(sc.beam, { rotation: -12, svgOrigin: sc.o, duration: 1, ease: 'back.out(1.6)' }, tMo); SHOW(tl, l1, tMo + .3);
    // 现在：一团光照到天平上
    kid.fade(tl, tNo - .2, 0, .6); fadeOut(tl, l1, tNo, .4); man.show(tl, tNo); man.breathe(tl, tNo, tBe + 6);
    on(tl, lt, tNo + .3, .7); on(tl, bm, tNo + .6, .8); man.face(tl, tNo + .6, 'look');
    // 不对：最早学的最基本的东西——天平翻过来，石板那边沉下去
    tl.to(sc.beam, { rotation: 12, svgOrigin: sc.o, duration: 1.4, ease: 'power2.inOut' }, tBa + .2); SHOW(tl, l2, tBa + .6); man.nod(tl, tBa + 1.2, 2, 8);
    SHOW(tl, l3, tBe + .1); sparkle(tl, svg, 660, 206, tBe + .3, { r: 26 }); man.face(tl, tBe + .3, 'content');
  };

  // ── 纠正他的，不是自己的感觉：他头上一个想的气泡“我现在觉得……”，被划掉；右上一团光照下来，他胸口亮了，一个喊的气泡（真理在心里喊）
  A.feel19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFw = OPT(AT, s, 'feelw', t0 + 1.8), tSa = OPT(AT, s, 'said', t0 + 2.8), tNf = OPT(AT, s, 'notfeel', tSa + 3.4), tTr = OPT(AT, s, 'truth', tNf + 2.4);
    ground(svg, 120, 880, GY, { a: .3 });
    const au = person(svg, { x: 430, y: GY, h: 200, op: 0, hair: true }); au.face(tl, 0, 'neutral', .01);
    const th = bubble(svg, 220, 110, 230, 84, 380, 170, { kind: 'think', t: '我现在觉得……', s: 26, c: SOFT, tc: '#d8cfbd' });
    const xx = at_(X(svg, 220, 128, 70), 220, 104);
    const lt = LT(svg, 760, 64, 40, 12), bm = beamG(svg, 760, 90, GY, 150, .1), [cx, cy] = au.chestAt(), hg = glow(svg, cx, cy, 26, { a: .95 });
    const ray = P(svg, `M740,96 L${cx + 14},${cy - 6}`, { c: 'rgba(255,236,190,.55)', w: 6, op: 0 });
    const sh = bubble(svg, 620, 210, 120, 66, cx + 18, cy - 4, { kind: 'shout', t: '！', s: 40, c: GOLD, tc: '#f3d38c' });
    const l1 = L(svg, 220, 196, '不是自己的感觉', BADL, 24), l2 = L(svg, 760, 150, '是神的真理', GOLD, 26);
    au.show(tl, tE - .3); au.breathe(tl, tE, tTr + 6); on(tl, lt, tE - .2, .7); on(tl, bm, tE, .8);
    // 他没有说“我现在觉得”
    au.pose(tl, t0 + .4, 'think', .5); au.face(tl, t0 + .4, 'look'); POP(tl, th, tFw, .5); popIn(tl, xx, tFw + 1, .4);
    // 他说：请你的真理在我心中响亮地喊吧
    au.pose(tl, tSa, 'relax', .5); au.turn(tl, tSa + .2, 1); au.to(tl, tSa + .4, .5, { head: -12 }); drawOn(tl, ray, tSa + .6, .6); on(tl, hg, tSa + 1.1, .6);
    POP(tl, sh, tSa + 2, .45); au.face(tl, tSa + 2, 'wow');
    tl.to(th, { opacity: .35, duration: .6 }, tNf); SHOW(tl, l1, tNf + .2);
    SHOW(tl, l2, tTr + .1); au.face(tl, tTr + .3, 'content'); sparkle(tl, svg, cx, cy, tTr + .4, { r: 22 });
  };

  // ── 感觉会骗人：左边一格，一根筷子插在水杯里，看起来是折的——一道绿色虚线：其实是直的；
  //    右边一格，柏拉图的洞穴比喻：几个人被锁着，面朝洞壁坐着；后面一堆火，有人举着一个剪纸的鸟从火前经过，墙上一个大影子在动，他们指着影子当真；
  //    最后中间一本打开的圣经发出光，“不是如此！”
  A.cave19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tCa = OPT(AT, s, 'cave', t0 + 2.4), tWo = OPT(AT, s, 'word', tCa + 3), tSh = OPT(AT, s, 'shout', tWo + 2.4);
    const pa = panelG(svg, 200, 196, 330, 300), pb = panelG(svg, 640, 196, 500, 300);
    // 左格：水杯和筷子
    const gl = glassG(svg, 200, 318); P(gl.g, 'M90,318 L310,318', { c: WOOD, w: 3 });
    const xb = at_(X(svg, gl.bend[0] - 26, gl.bend[1] + 14, 30), gl.bend[0] - 26, gl.bend[1]), ok = at_(OK(svg, gl.fix[0] + 28, gl.fix[1] + 6, 30), gl.fix[0] + 28, gl.fix[1] - 8);
    // 右格：洞穴（左边洞壁，右边洞口有火光）
    const cave = mk('g', { opacity: 0 }, svg);
    mk('path', { d: 'M398,340 L398,92 Q420,58 470,56 L860,56 Q884,58 884,96', fill: 'none', stroke: STONE, 'stroke-width': 4, 'stroke-linecap': 'round' }, cave);
    mk('rect', { x: 404, y: 96, width: 78, height: 240, fill: 'rgba(120,112,100,.22)', stroke: 'rgba(154,163,166,.6)', 'stroke-width': 2 }, cave);
    P(cave, 'M390,340 L890,340', { c: STONE, w: 3 });
    const fire = fireG(svg, 840, 340, 6, 70, 70);
    const pr = [560, 625].map(x => { const p = person(svg, { x, y: 340, h: 110, op: 0, f: -1 }); p.pose(tl, 0, 'sitFloor', .01); p.face(tl, 0, 'look', .01); return p; });
    const chains = P(svg, 'M530,330 L660,330', { c: '#8f8a80', w: 3, dash: '4 3', op: 0 });
    const car = person(svg, { x: 790, y: 340, h: 120, op: 0, f: -1 }); car.face(tl, 0, 'neutral', .01);
    const bird = held(mk('g', { opacity: 0 }, car.root)); mk('path', { d: 'M-16,0 Q-6,-14 4,-4 Q14,-16 22,-2 Q8,4 -16,0 Z', fill: 'rgba(217,201,168,.6)', stroke: SAND, 'stroke-width': 1.6 }, bird); car.hold(bird, 1, 0, -8);
    const shG = mk('g', { opacity: 0 }, svg), shadow = mk('path', { d: 'M-48,0 Q-18,-42 12,-12 Q42,-48 66,-6 Q24,12 -48,0 Z', fill: 'rgba(4,4,6,.82)' }, shG), sm = mover(shG, 436, 206, 0, .62);
    const lC = L(svg, 640, 384, '洞穴比喻', SOFT, 22);
    // 中间：圣经的光
    const bb = bibleG(svg, 500, 300, 1.15), sh = bubble(svg, 500, 120, 220, 80, 500, 236, { kind: 'shout', t: '不是如此！', s: 34, c: GOLD, tc: '#f3d38c' });
    on(tl, [pa, gl.g], tE - .4, .6); on(tl, [pb, cave], tE - .3, .6);
    // 我们的感觉常常会骗我们：筷子看起来是折的；绿色虚线——其实是直的
    tl.to(gl.bent, { opacity: .5, duration: .4, yoyo: true, repeat: 3 }, t0 + .4); popIn(tl, xb, t0 + 1, .4); drawOn(tl, gl.real, t0 + 1.6, .6); popIn(tl, ok, t0 + 2.2, .4);
    // 洞穴比喻：被锁着的人面朝洞壁；火光、举着鸟的人；墙上的影子在动，他们当真
    on(tl, fire.g, tCa - .6, .5); flicker(tl, fire, tCa - .6, tSh + 4); pr.forEach((p, i) => p.show(tl, tCa - .5 + i * .1)); on(tl, chains, tCa - .3, .4);
    car.show(tl, tCa); on(tl, bird, tCa, .3); car.pose(tl, tCa, { a1: 150, e1: 10 }, .01); SHOW(tl, lC, tCa + 1.2);
    car.walk(tl, tCa + .4, 720, 2.4, { amp: .6 }); tl.to(shG, { opacity: 1, duration: .5 }, tCa + .4); sm.to(tl, tCa + .4, 2.4, { x: 450, y: 186 }, 'sine.inOut');
    tl.to(shadow, { scaleY: .6, svgOrigin: '0 0', duration: .3, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tCa + .4);
    pr[0].pose(tl, tCa + 1, { a1: 150, e1: 0 }, .4); pr[0].face(tl, tCa + 1, 'wow'); pr[1].face(tl, tCa + 1.3, 'happy');
    // 我们需要神的话：两格淡下去，中间一本圣经发出光；“不是如此！”
    tl.to([pa, pb, gl.g, xb, ok, cave, chains, shG, lC], { opacity: .25, duration: .6 }, tWo - .2); pr.forEach(p => p.fade(tl, tWo - .2, .25, .6)); car.fade(tl, tWo - .2, .25, .6); tl.to(fire.g, { opacity: .25, duration: .6 }, tWo - .2);
    popIn(tl, bb, tWo + .1, .7); sparkle(tl, svg, 500, 280, tWo + .7, { r: 30 });
    POP(tl, sh, tSh, .45); tl.to(sh, { scale: 1.08, svgOrigin: '500 236', duration: .2, yoyo: true, repeat: 1 }, tSh + .7);
  };

  // ── 希伯来书 4:12：左边一本打开的圣经发光（活泼、有功效）；光拉成一把两刃的光剑，往右伸过去，刺进一个人的胸口（刺入、剖开）；
  //    他胸口亮起来，露出一颗心，心上头两个小小的想法也被照亮了（心中的思念和主意都能明辨）
  A.sword19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 320, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLi = OPT(AT, s, 'live', t0 + 1), tPo = OPT(AT, s, 'power', tLi + 1.8), tSw = OPT(AT, s, 'sword', tPo + 1.2), tPi = OPT(AT, s, 'pierce', tSw + 3.4),
      tDv = OPT(AT, s, 'divide', tPi + 1), tJu = OPT(AT, s, 'judge', tDv + .8);
    ground(svg, 80, 920, GY, { a: .28 });
    const bb = bibleG(svg, 210, 220, 1.2), lt = LT(svg, 210, 196, 48, 12, .7);
    const man = person(svg, { x: 760, y: GY, h: 200, op: 0, f: -1, hair: true }); man.face(tl, 0, 'neutral', .01);
    const [cx, cy] = man.chestAt(), bgp = mk('g', {}, svg), blade = mk('path', { d: `M280,${cy} L${cx - 300},${cy - 9} L${cx - 290},${cy} L${cx - 300},${cy + 9} Z`, fill: 'rgba(255,236,190,.75)', stroke: '#fff1c8', 'stroke-width': 1.6, opacity: 0 }, bgp);
    const bm = mover(bgp, 0, 0), hg = glow(svg, cx, cy, 30, { a: .95 }), ht = heartG(svg, cx, cy - 2, 22, { fill: 'rgba(235,150,130,.3)' });
    const ln = P(svg, `M${cx},${cy - 30} L${cx},${cy + 26}`, { c: '#fff1c8', w: 2.4, op: 0 });
    const th = bubble(svg, cx - 20, 64, 120, 60, cx - 6, 110, { kind: 'think', c: SOFT }), d1 = mk('circle', { cx: cx - 44, cy: 64, r: 9, fill: rgba(SOFT, .5) }, th.inner), d2 = mk('circle', { cx: cx + 4, cy: 64, r: 9, fill: rgba(SOFT, .5) }, th.inner);
    on(tl, bb, tE - .4, .6); man.show(tl, tE - .3); man.breathe(tl, tE, tJu + 6);
    // 活泼的、有功效的：圣经亮起来，光往外放
    on(tl, lt, tLi, .6); sparkle(tl, svg, 210, 190, tLi + .3, { r: 30 }); tl.to(lt, { scale: 1.25, svgOrigin: '210 196', duration: .6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tPo);
    // 比一切两刃的剑还快：光拉成一把两刃的剑，飞快地伸出去
    tl.set(blade, { opacity: 1 }, tSw); tl.fromTo(blade, { scaleX: 0, svgOrigin: `280 ${cy}` }, { scaleX: 1, svgOrigin: `280 ${cy}`, duration: .5, ease: 'power3.out', immediateRender: false }, tSw);
    // 都能刺入、剖开：剑往前，刺进胸口；胸口亮了，一颗心露出来，中间一道光线
    bm.to(tl, tPi, .4, { x: 290 }, 'power3.in'); man.face(tl, tPi + .3, 'wow'); man.shakeBody(tl, tPi + .3, .4, .5); on(tl, hg, tPi + .35, .4);
    on(tl, ht, tDv, .4); drawOn(tl, ln, tDv + .1, .4); tl.to(blade, { opacity: 0, duration: .6 }, tDv + .3);
    // 连心中的思念和主意都能明辨：头上想的两个小点被照亮
    POP(tl, th, tJu, .45); tl.to([d1, d2], { attr: { fill: '#fff1c8' }, duration: .4, stagger: .3 }, tJu + .6); man.face(tl, tJu + 1, 'content'); man.to(tl, tJu + 1, .6, { head: 12 });
  };

  // ════════ 第二句（第十三句） ════════
  // ── 两样只能留一样：奥古斯丁一手拿着一卷故事、一手拿着一块石板（读书写字），上下掂量；故事那卷落下去、淡掉（宁可忘掉），石板举起来（不要忘掉读书写字）
  A.keep19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFo = OPT(AT, s, 'forget', t0 + 2), tKe = OPT(AT, s, 'keep', tFo + 1.8);
    ground(svg, 200, 800, GY, { a: .3 });
    const H1 = { a1: 72, e1: 24, a2: -58, e2: -24, head: 0 };
    const au = person(svg, { x: 500, y: GY, h: 210, op: 0, hair: true }); au.face(tl, 0, 'neutral', .01); au.pose(tl, 0, H1, .01);
    const sla = slateH(au.root); au.hold(sla, 1, 0, -6); const scr = scrollH(au.root, 60, 40); au.hold(scr, 2, 0, -8);
    const [sx, sy] = au.handAt(2), drop = scrollG(svg, sx, sy - 8, 60, 40);
    const l1 = L(svg, 300, 150, '忘掉那个故事', SOFT, 24), l2 = L(svg, 720, 120, '不要忘掉读书写字', GOLD, 26);
    au.show(tl, tE - .3); on(tl, [sla, scr], tE - .3, .6); au.breathe(tl, tE, tKe + 6);
    // 两样只能留一样：上下掂量
    au.face(tl, t0 + .2, 'look'); au.pose(tl, t0 + .3, { ...H1, a1: 84, a2: -46 }, .5); au.pose(tl, t0 + .9, { ...H1, a1: 62, a2: -70 }, .5); au.pose(tl, t0 + 1.5, H1, .4);
    // 宁可忘掉那个故事：故事那卷落下去，淡掉
    tl.set(scr, { opacity: 0 }, tFo + .2); tl.set(drop, { opacity: 1 }, tFo + .2); tl.to(drop, { y: GY - sy - 10, rotation: 30, svgOrigin: `${sx} ${sy}`, duration: .7, ease: 'power2.in' }, tFo + .2);
    tl.to(drop, { opacity: 0, duration: .9 }, tFo + 1); SHOW(tl, l1, tFo + .3); au.pose(tl, tFo + .2, { ...H1, a2: -20, e2: 10 }, .4);
    // 也不要忘掉读书写字：把石板举起来
    au.pose(tl, tKe, { ...H1, a1: 150, e1: 10, a2: -20, e2: 10, head: -10 }, .6); au.face(tl, tKe + .2, 'happy'); SHOW(tl, l2, tKe + .3);
    const [hx, hy] = au.handAt(1, { ...au.cur }); sparkle(tl, svg, hx, hy - 26, tKe + .7, { r: 26 });
  };

  // ── 为什么？因为读书写字：三格——他坐着读圣经（书上一点光）；他在桌边写字（一张纸上一行行写出来）；他戴着主教帽站在讲台后讲道，下面一群人在听
  A.bishop19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s), GY = 372;
    const t0 = AT(s.at), tRe = OPT(AT, s, 'read', t0 + 2.2), tWr = OPT(AT, s, 'write', tRe + 1.3), tPr = OPT(AT, s, 'preach', tWr + .9);
    const X0 = [180, 500, 820], ps = X0.map(x => panelG(svg, x, 212, 290, 330));
    const qm = at_(QM(svg, 500, 120, 70), 500, 96);
    // 第一格：读圣经
    const r = person(svg, { x: X0[0] - 30, y: GY, h: 170, op: 0, hair: true }); r.pose(tl, 0, 'sit', .01, READ); r.face(tl, 0, 'content', .01);
    const ch = chair(svg, r, X0[0] - 30, GY, 1); hide(ch); const bk = bookH(r.root, .5); gsap.set(bk, { opacity: 1 }); r.hold(bk, 1, 8, -6); hide(bk);
    const bl = glow(svg, X0[0] + 26, 220, 30, { a: .8 }), l1 = L(svg, X0[0], 92, '读圣经', GOLD, 24);
    // 第二格：写字
    const w = person(svg, { x: X0[1] - 60, y: GY, h: 170, op: 0, hair: true }); w.pose(tl, 0, 'sit', .01, WRITE20); w.face(tl, 0, 'look', .01);
    const ch2 = chair(svg, w, X0[1] - 60, GY, 1); hide(ch2); const top = GY - w.SH - 22, dk = desk(svg, X0[1] - 30, X0[1] + 100, top, GY); hide(dk);
    const ink = [0, 1, 2].map(i => P(svg, `M${X0[1] + 10},${top - 10 - i * 12} q6,-5 11,0 t11,0 t11,0 t11,0`, { c: '#f3d38c', w: 1.8, op: 0 }));
    const pg = mk('rect', { x: X0[1] + 2, y: top - 44, width: 66, height: 42, rx: 2, fill: 'rgba(242,227,194,.12)', stroke: LIGHT, 'stroke-width': 1.6, opacity: 0 }, svg);
    const l2 = L(svg, X0[1], 92, '书写', GOLD, 24);
    // 第三格：讲道
    const pr = person(svg, { x: X0[2] - 40, y: GY - 40, h: 150, op: 0, mitre: true }); pr.face(tl, 0, 'talk', .01);
    const pod = podiumG(svg, X0[2] - 70, X0[2] - 10, GY - 40, GY); const cr = mk('g', { opacity: 0 }, svg);
    [0, 1, 2].forEach(i => { const x = X0[2] + 20 + i * 36, y = GY - 4 + (i % 2) * 6; mk('circle', { cx: x, cy: y - 32, r: 10, fill: 'rgba(8,8,12,.6)', stroke: SOFT, 'stroke-width': 2 }, cr); P(cr, `M${x - 16},${y} Q${x},${y - 24} ${x + 16},${y}`, { c: SOFT, w: 2 }); });
    const l3 = L(svg, X0[2], 92, '讲道', GOLD, 24);
    on(tl, ps, tE - .4, .5); popIn(tl, qm, t0 + .1, .5); tl.to(qm, { opacity: 0, duration: .4 }, tRe - .3);
    on(tl, ch, tRe - .4, .4); r.show(tl, tRe - .3); on(tl, bk, tRe - .2, .4); on(tl, bl, tRe + .2, .6); SHOW(tl, l1, tRe + .1); r.breathe(tl, tRe, tPr + 6);
    on(tl, [ch2, dk, pg], tWr - .4, .4); w.show(tl, tWr - .3); ink.forEach((e, i) => drawOn(tl, e, tWr + .1 + i * .35, .35)); SHOW(tl, l2, tWr + .1); w.breathe(tl, tWr, tPr + 6);
    on(tl, [pod, cr], tPr - .4, .4); pr.show(tl, tPr - .3); pr.talk(tl, tPr + .1, 2.4); pr.gesture(tl, tPr + .1, 2.4, .8); SHOW(tl, l3, tPr + .1); pr.breathe(tl, tPr, tPr + 6);
  };

  // ── 一千多年以后，马丁·路德（1524 年）：他坐在桌边写信；信飞到右边的市政厅，几位议员接到信；中间盖起一所学校，孩子们抱着书走进去；
  //    最后一排人（老老少少）每人手里一本打开的圣经，书上一点光
  A.luther19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLu = OPT(AT, s, 'luther', t0 + 1.2), tLe = OPT(AT, s, 'letter', tLu + 2.6), tSc = OPT(AT, s, 'school', tLe + 2.6), tKi = OPT(AT, s, 'kids', tSc + 1.3),
      tWi = OPT(AT, s, 'wish', tKi + 1.8), tBi = OPT(AT, s, 'bible', tWi + 1.6);
    ground(svg, 40, 960, GY, { a: .32 });
    const lu = person(svg, { x: 120, y: GY, h: 176, op: 0, hair: true }); lu.pose(tl, 0, 'sit', .01, WRITE20); lu.face(tl, 0, 'look', .01);
    const ch = chair(svg, lu, 120, GY, 1); hide(ch); const top = GY - lu.SH - 22, dk = desk(svg, 150, 270, top, GY); hide(dk);
    const sh = mk('rect', { x: 186, y: top - 34, width: 56, height: 32, rx: 2, fill: 'rgba(242,227,194,.14)', stroke: LIGHT, 'stroke-width': 1.6, opacity: 0 }, svg);
    const ink = [0, 1].map(i => P(svg, `M${194},${top - 24 + i * 11} q5,-5 9,0 t9,0 t9,0 t9,0`, { c: '#f3d38c', w: 1.6, op: 0 }));
    const lL = L(svg, 150, 150, '马丁·路德', LIGHT, 24);
    const hall = hallG(svg, 840, GY, 190, 120), cs = [790, 840, 890].map((x, i) => { const p = person(svg, { x, y: GY, h: 116, op: 0, f: -1, beard: i !== 1, hair: i === 1 }); p.face(tl, 0, 'neutral', .01); return p; });
    const lH = L(svg, 840, 160, '各个城市的议员', SOFT, 22);
    const sc = schoolG(svg, 520, GY, 220, 150), lS = L(svg, 520, 196, '办学校', GOLD, 24);
    const kids = [0, 1, 2].map(i => { const k = person(svg, { x: 330 - i * 40, y: GY, h: 96, op: 0, kind: 'child', hair: i !== 1, dress: i === 1 }); k.face(tl, 0, 'happy', .01); const b = bookH(k.root, .32); gsap.set(b, { opacity: 1 }); k.hold(b, 1, 4, -4); return k; });
    const rowX = [380, 470, 560, 650, 740, 830], row = rowX.map((x, i) => { const p = person(svg, { x, y: GY, h: [150, 100, 160, 140, 96, 150][i], op: 0, kind: i === 1 || i === 4 ? 'child' : 'adult', hair: i % 2 === 0, dress: i === 3, beard: i === 5 });
      p.pose(tl, 0, READ, .01); p.face(tl, 0, 'content', .01); const b = bookH(p.root, .34); gsap.set(b, { opacity: 1 }); p.hold(b, 1, 6, -6); return p; });
    const glows = row.map(p => { const [hx, hy] = p.handAt(1); return glow(svg, hx + 8, hy - 14, 18, { a: .9 }); });
    const lB = L(svg, 610, 150, '每一个人都能自己读圣经', GOLD, 26);
    on(tl, [ch, dk, sh], tE - .4, .5); lu.show(tl, tE - .3); lu.breathe(tl, tE, tBi + 6);
    SHOW(tl, lL, tLu + .3); ink.forEach((e, i) => drawOn(tl, e, tLu + .6 + i * .5, .45));
    // 写信给各个城市的议员：信从桌上飞到市政厅
    on(tl, hall, tLe - .4, .6); cs.forEach((p, i) => p.show(tl, tLe - .3 + i * .1)); cs.forEach(p => p.breathe(tl, tLe, tSc + 4));
    const lg = mk('g', { opacity: 0 }, svg); const lt2 = letterG(lg, 0, 0, 1); gsap.set(lt2, { opacity: 1 });
    const lp = { u: 0 }, path = u => { const x = 214 + (800 - 214) * u, y = (top - 20) * (1 - u) * (1 - u) + 2 * (1 - u) * u * 40 + u * u * 240; return [x, y]; };
    tl.set(lg, { opacity: 1, x: 214, y: top - 20 }, tLe + .2);
    tl.to(lp, { u: 1, duration: 1.6, ease: 'sine.inOut', onUpdate: () => { const [x, y] = path(lp.u); gsap.set(lg, { x, y }); } }, tLe + .2);
    tl.to(lg, { opacity: 0, duration: .4 }, tLe + 1.9); cs[1].pose(tl, tLe + 1.6, 'reach', .4); cs[1].face(tl, tLe + 1.8, 'look'); SHOW(tl, lH, tLe + 1.2);
    // 请他们办学校：中间盖起一所学校
    tl.fromTo(sc, { opacity: 0, scaleY: .2, svgOrigin: `520 ${GY}` }, { opacity: 1, scaleY: 1, svgOrigin: `520 ${GY}`, duration: .8, ease: 'back.out(1.4)', immediateRender: false }, tSc);
    SHOW(tl, lS, tSc + .2); cs.forEach((p, i) => p.nod(tl, tSc + .6 + i * .1, 1, 8));
    // 让孩子们都能读书：几个孩子抱着书走进学校
    kids.forEach((k, i) => { k.show(tl, tKi - .2 + i * .1); k.walk(tl, tKi + .1 + i * .15, 470 - i * 34, 1.6); k.breathe(tl, tKi, tBi + 1); });
    // 他最大的心愿：路德站起来；每一个人都能自己读圣经——一排人，每人手里一本圣经，书上亮了
    lu.pose(tl, tWi, 'stand', .5); lu.face(tl, tWi + .2, 'smile'); lu.turn(tl, tWi + .3, 1);
    fadeOut(tl, [sc, lS, hall, lH], tBi - .5, .5); cs.forEach(p => p.fade(tl, tBi - .5, 0, .5)); kids.forEach(k => k.fade(tl, tBi - .5, 0, .5));
    row.forEach((p, i) => { p.show(tl, tBi - .2 + i * .12); p.breathe(tl, tBi, tBi + 8); on(tl, glows[i], tBi + .5 + i * .15, .5); }); SHOW(tl, lB, tBi + .4);
  };

  // ── 很多老一辈的中国信徒：一位老奶奶戴着头巾，坐在灯下，面前一本大字的圣经；她用手指着，一行行认（一行字变亮一行）
  A.elder19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBi = OPT(AT, s, 'bible', t0 + 2.2), tLe = OPT(AT, s, 'learn', tBi + 1.6);
    ground(svg, 140, 860, GY, { a: .3 });
    const gm = person(svg, { x: 380, y: GY, h: 170, op: 0, dress: true, veil: '#9aa3a6', c: '#e4ddd0' }); gm.pose(tl, 0, 'sit', .01, { ...SIT, head: 16 }); gm.face(tl, 0, 'content', .01);
    const ch = chair(svg, gm, 380, GY, 1); hide(ch); const top = GY - gm.SH - 22, dk = desk(svg, 410, 640, top, GY); hide(dk);
    const bk = openBookG(svg, 540, top - 20, 1.2), lines = [0, 1, 2].map(i => P(svg, `M${500},${top - 34 + i * 10} L${528},${top - 34 + i * 10} M${552},${top - 34 + i * 10} L${580},${top - 34 + i * 10}`, { c: 'rgba(242,227,194,.4)', w: 2.4, op: 0 }));
    const lamp = mk('g', { opacity: 0 }, svg); P(lamp, `M690,${top} L690,${top - 110} Q690,${top - 130} 660,${top - 128}`, { c: WOOD, w: 3 }); mk('path', { d: `M640,${top - 128} L680,${top - 128} L672,${top - 112} L648,${top - 112} Z`, fill: 'rgba(255,226,160,.35)', stroke: '#f3d38c', 'stroke-width': 2 }, lamp);
    const lg = glow(svg, 660, top - 100, 70, { a: .5 });
    const l1 = L(svg, 540, 150, '为了读圣经', GOLD, 24), l2 = L(svg, 540, 190, '学会认字', LIGHT, 24);
    on(tl, [ch, dk, lamp], tE - .4, .5); gm.show(tl, tE - .3); on(tl, bk, tE - .2, .5); on(tl, lg, tE, .8); on(tl, lines, tE, .5); gm.breathe(tl, tE, tLe + 6);
    // 为了读圣经：她伸手指着书
    SHOW(tl, l1, tBi + .2); gm.pose(tl, tBi, { a1: 76, e1: 20, a2: 34, e2: 76, head: 18 }, .6); gm.face(tl, tBi + .4, 'look');
    // 才学会认字：一行行亮起来（手指跟着往下移）
    lines.forEach((e, i) => { tl.to(e, { attr: { stroke: '#f3d38c' }, duration: .5 }, tLe + .2 + i * .7); gm.pose(tl, tLe + i * .7, { a1: 76 + i * 4, e1: 20 + i * 6, a2: 34, e2: 76, head: 18 + i * 2 }, .5); });
    SHOW(tl, l2, tLe + .3); gm.face(tl, tLe + 2.2, 'happy'); sparkle(tl, svg, 540, top - 30, tLe + 2.3, { r: 26 });
  };

  // ── 提摩太后书 3:15：一个孩子（提摩太）坐在外祖母和母亲中间，一起读一卷圣经（提摩太后书 1:5）；书卷上一点光，慢慢照亮孩子（得救的智慧）
  A.timothy19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 320), GY = 300, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSm = OPT(AT, s, 'small', t0 + 2), tWi = OPT(AT, s, 'wise', tSm + 4);
    ground(svg, 220, 780, GY, { a: .3 });
    const ma = person(svg, { x: 360, y: GY, h: 160, op: 0, dress: true, veil: '#d9c9a8' }); ma.pose(tl, 0, 'sit', .01, { a1: 46, e1: 70, a2: 30, e2: 80, head: 14 }); ma.face(tl, 0, 'smile', .01);
    const gm = person(svg, { x: 640, y: GY, h: 156, op: 0, dress: true, veil: '#9aa3a6', c: '#e4ddd0', f: -1 }); gm.pose(tl, 0, 'sit', .01, { a1: 40, e1: 70, a2: 30, e2: 80, head: 14 }); gm.face(tl, 0, 'smile', .01);
    const ti = person(svg, { x: 500, y: GY, h: 110, op: 0, kind: 'child', hair: true }); ti.pose(tl, 0, 'sitFloor', .01, READ); ti.face(tl, 0, 'look', .01);
    const sc = scrollG(svg, 540, GY - 60, 70, 44), sg = glow(svg, 540, GY - 64, 36, { a: .85 }), [hx, hy] = ti.headAt(), hg = glow(svg, hx, hy, 40, { a: .6 });
    ma.show(tl, tE - .3); gm.show(tl, tE - .2); ti.show(tl, tE - .2); on(tl, sc, tE - .2, .5); [ma, gm, ti].forEach(p => p.breathe(tl, tE, tWi + 6));
    on(tl, sg, tSm, .6); ti.face(tl, tSm + .3, 'content'); ma.pose(tl, tSm + .4, 'point', .5); ma.pose(tl, tSm + 1.4, { a1: 46, e1: 70, a2: 30, e2: 80, head: 14 }, .5);
    on(tl, hg, tWi + .2, .8); sparkle(tl, svg, hx, hy - 10, tWi + .6, { r: 26 }); ti.face(tl, tWi + .5, 'happy'); gm.nod(tl, tWi + .8, 2, 8);
  };

  // ── 认字很普通，却能让人自己翻开神的话：左边一块石板（A B C），一个人看了看；他走到右边的书架台前，自己把一本合着的圣经翻开——光从书里照出来
  A.open19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOp = OPT(AT, s, 'open', t0 + 2), tSe = OPT(AT, s, 'self', tOp + 1.5);
    ground(svg, 100, 900, GY, { a: .3 });
    const sl = chalkG(svg, 230, 220, ['A B C'], { w: 150, h: 76, s: 26 }), stand = P(svg, `M230,258 L230,${GY} M200,${GY} L260,${GY}`, { c: WOOD, w: 3, op: 0 });
    const lec = P(svg, `M720,${GY} L720,${GY - 110} M690,${GY} L750,${GY} M670,${GY - 110} L770,${GY - 130}`, { c: WOOD, w: 3.4, op: 0 });
    const cb = mk('g', { opacity: 0 }, svg); mk('rect', { x: 690, y: GY - 150, width: 64, height: 26, rx: 3, fill: 'rgba(120,60,50,.6)', stroke: '#d9a08c', 'stroke-width': 2, transform: `rotate(-11 722 ${GY - 137})` }, cb);
    const ob = openBookG(svg, 720, GY - 140, 1), lt = glow(svg, 720, GY - 150, 60, { a: .9, rays: 12 });
    const man = person(svg, { x: 330, y: GY, h: 190, op: 0, hair: true }); man.face(tl, 0, 'neutral', .01);
    on(tl, [sl, stand, lec, cb], tE - .4, .6); man.show(tl, tE - .3); man.breathe(tl, tE, tSe + 6);
    // 认字，看起来很普通
    man.turn(tl, t0 + .2, -1); man.face(tl, t0 + .4, 'blank'); man.pose(tl, t0 + .6, 'point', .4); man.pose(tl, t0 + 1.6, 'relax', .4);
    // 可是它能让一个人，自己翻开神的话
    man.turn(tl, tOp, 1); man.walk(tl, tOp + .2, 620, 1.4); man.face(tl, tOp + .6, 'look');
    man.pose(tl, tSe - .1, 'reach', .4); tl.to(cb, { opacity: 0, duration: .3 }, tSe + .3); popIn(tl, ob, tSe + .3, .5); on(tl, lt, tSe + .5, .8);
    man.face(tl, tSe + .8, 'wow'); man.face(tl, tSe + 1.8, 'content'); sparkle(tl, svg, 720, GY - 160, tSe + 1, { r: 30 });
  };

  // ════════ 第三句（第十四句） ════════
  // ── 文法学校的门帘：一道华丽的门帘（红底金穗）；一个路过的人看得发呆（神秘、高级），想往里看，帘子挡着；
  //    奥古斯丁走过来摇摇头，把帘子拉开——里面老师睡着了，手里拿着棍子，一个孩子在哭：帘子遮着的是毛病
  A.curtain19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMy = OPT(AT, s, 'myst', t0 + 2.4), tPr = OPT(AT, s, 'prec', tMy + 2), tOu = OPT(AT, s, 'out', tPr + 2), tNo = OPT(AT, s, 'no', tOu + 1.8), tIl = OPT(AT, s, 'ill', tNo + 1.8);
    ground(svg, 60, 940, GY, { a: .32 });
    const ct = curtainG(svg, 500, GY, 210, 240);
    const te = person(ct.inner, { x: 450, y: GY, h: 150, op: 0, beard: true }); te.pose(tl, 0, 'sit', .01, { a1: 30, e1: 60, a2: 20, e2: 70, head: 26 }); te.face(tl, 0, 'sleep', .01);
    const tch = chair(ct.inner, te, 450, GY, 1); const rod = rodG(te.root, 70); te.hold(rod, 1, 0, 0, 40, 1);
    const kid = person(ct.inner, { x: 560, y: GY, h: 92, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'cry', .01);
    const mess = mk('g', {}, ct.inner); [[520, 372, -20], [580, 376, 14]].forEach(([x, y, r]) => { const g = scrollG(mess, x, y, 40, 22); gsap.set(g, { opacity: 1, rotation: r, svgOrigin: `${x} ${y}` }); });
    const cracks = [P(ct.inner, `M420,${GY - 230} l10,22 l-8,20 l12,24`, { c: BADL, w: 2.2 }), P(ct.inner, `M590,${GY - 200} l-9,18 l10,18`, { c: BADL, w: 2.2 })];
    const pb = person(svg, { x: 200, y: GY, h: 180, op: 0, hair: true }); pb.face(tl, 0, 'neutral', .01);
    const au = person(svg, { x: 860, y: GY, h: 196, op: 0, hair: true, f: -1 }); au.face(tl, 0, 'neutral', .01);
    const l1 = L(svg, 500, 100, '神秘、高级', GOLD, 24), l2 = L(svg, 230, 150, '外人不能随便看', SOFT, 22), l3 = L(svg, 500, 412, '遮着里面的毛病', BADL, 24);
    on(tl, ct.g, tE - .4, .6); pb.show(tl, tE - .3); pb.breathe(tl, tE, tIl + 6); te.show(tl, tE); kid.show(tl, tE);
    // 看起来很神秘、很高级：路人看得发呆；帘子上的金穗闪一闪
    pb.face(tl, tMy, 'wow'); pb.pose(tl, tMy + .2, { a1: 30, e1: 20, a2: 20, e2: 20, head: -8 }, .5); sparkle(tl, svg, 430, GY - 30, tMy + .4, { r: 22 }); sparkle(tl, svg, 570, GY - 40, tMy + .8, { r: 22 }); SHOW(tl, l1, tMy + .2);
    // 好像里面的学问很珍贵
    sparkle(tl, svg, 500, GY - 250, tPr + .3, { r: 30 }); ct.sway(tl, tPr + .2, 2); pb.face(tl, tPr + .4, 'smile');
    // 外人不能随便看：他走近、踮脚想看，帘子挡着；退回去
    pb.walk(tl, tOu - .2, 330, .9); pb.to(tl, tOu + .7, .4, { lean: 14, head: 10 }); pb.face(tl, tOu + .9, 'worry'); SHOW(tl, l2, tOu + .2);
    pb.to(tl, tOu + 1.4, .4, { lean: 0, head: 0 });
    // 奥古斯丁说：不是这样——他走过来，摇摇头
    au.show(tl, tNo - .4); au.breathe(tl, tNo, tIl + 6); au.walk(tl, tNo - .2, 700, 1); au.face(tl, tNo + .5, 'frown');
    au.pose(tl, tNo + .4, { a1: 100, e1: 40 }, .3); au.waveHand(tl, tNo + .6, 1, 1); au.pose(tl, tNo + 1.7, 'relax', .3);
    // 那块帘子其实是遮着里面的毛病：他把帘子拉开——老师睡着，孩子在哭
    au.pose(tl, tIl - .2, 'reach', .4); ct.open(tl, tIl, .14, 1); fadeOut(tl, [l1, l2], tIl, .4); SHOW(tl, l3, tIl + .6);
    zzz(tl, svg, 470, GY - 170, tIl + .8, 3); kid.tears(tl, tIl + .8, 2.4); pb.face(tl, tIl + 1, 'wow'); pb.to(tl, tIl + 1, .4, { lean: -6 });
  };

  // ── 今天也有很多帘子：三道小门帘，上面各挂一样——一卷系红绳的证书（学历）、一块金色桌牌（头衔）、一个满是弯弯字的气泡（高深的名词）；
  //    帘子拉开：后面是一个虚线的空框（可能是空的）
  A.curtains19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDe = OPT(AT, s, 'degree', t0 + 1.8), tTi = OPT(AT, s, 'title', tDe + 1.2), tWo = OPT(AT, s, 'words', tTi + 1.2), tBe = OPT(AT, s, 'behind', tWo + 1.6), tEm = OPT(AT, s, 'empty', tBe + .9);
    ground(svg, 80, 920, GY, { a: .3 });
    const XS = [220, 500, 780], cts = XS.map(x => curtainG(svg, x, GY, 150, 180));
    const em = cts.map((c, i) => { const g = emptyG(c.inner, XS[i], GY - 90, 80, 90); gsap.set(g, { opacity: 1 }); return g; });
    const tops = [diplomaG(svg, XS[0], GY - 236), plateG(svg, XS[1], GY - 236), jargonG(svg, XS[2], GY - 246)];
    const labs = [L(svg, XS[0], 92, '漂亮的学历', GOLD, 22), L(svg, XS[1], 92, '好听的头衔', GOLD, 22), L(svg, XS[2], 92, '高深的名词', GOLD, 22)];
    const lE = L(svg, 500, 412, '可能是空的', BADL, 24);
    on(tl, cts.map(c => c.g), tE - .4, .6);
    [tDe, tTi, tWo].forEach((t, i) => { if (i < 2) popIn(tl, tops[i], t + .1, .5); else POP(tl, tops[i], t + .1, .5); SHOW(tl, labs[i], t + .2); sparkle(tl, svg, XS[i], GY - 236, t + .4, { r: 22 }); });
    cts.forEach((c, i) => c.open(tl, tBe + .1 + i * .2, .12, .9));
    em.forEach((g, i) => tl.to(g, { scale: 1.06, svgOrigin: `${XS[i]} ${GY - 90}`, duration: .3, yoyo: true, repeat: 1 }, tEm + .2 + i * .15)); SHOW(tl, lE, tEm + .1);
  };

  // ── 帘子挡得住人的眼睛：一道合着的帘子，一个人站在前面看，看不见（问号）；上面一团光照下来，光穿过帘子，帘子变得透亮——后面的东西都露出来了
  A.eyes19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGo = OPT(AT, s, 'god', t0 + 2);
    ground(svg, 140, 860, GY, { a: .3 });
    const ct = curtainG(svg, 560, GY, 190, 220);
    const inn = mk('g', {}, ct.inner); [[520, GY - 40, -12], [600, GY - 30, 18]].forEach(([x, y, r]) => { const g = scrollG(inn, x, y, 44, 24); gsap.set(g, { opacity: 1, rotation: r, svgOrigin: `${x} ${y}` }); });
    P(inn, `M500,${GY - 200} l10,22 l-8,20 l12,24 M620,${GY - 170} l-9,18 l10,18`, { c: BADL, w: 2.2 });
    const man = person(svg, { x: 300, y: GY, h: 180, op: 0, hair: true }); man.face(tl, 0, 'neutral', .01);
    const qm = at_(QM(svg, 360, 130, 46), 360, 112);
    const lt = LT(svg, 560, 40, 36, 12), bm = beamG(svg, 560, 62, GY, 230, .16);
    on(tl, ct.g, tE - .4, .6); man.show(tl, tE - .3); man.breathe(tl, tE, tGo + 6);
    man.to(tl, t0 + .3, .5, { lean: 10, head: 8 }); man.face(tl, t0 + .5, 'blank'); popIn(tl, qm, t0 + 1, .4);
    on(tl, lt, tGo - .2, .6); on(tl, bm, tGo + .1, .8); tl.to([ct.cl, ct.cr], { opacity: .22, duration: 1.2 }, tGo + .4); fadeOut(tl, qm, tGo + .3, .4);
    man.to(tl, tGo + .6, .4, { lean: 0, head: -6 }); man.face(tl, tGo + .8, 'wow');
  };

  // ════════ 第四句（第十五句） ════════
  // ── 那些老师们：右边三位老师冲着他嚷（喊的气泡）；他站得稳稳的（不怕）；为什么不怕？他转过身去，对着左上的一团光跪下来说话（对神说话）——
  //    老师们的气泡一个个缩小、淡掉
  A.noisy19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNs = OPT(AT, s, 'noisy', t0 + 1.2), tFe = OPT(AT, s, 'fear', tNs + 2.4), tWh = OPT(AT, s, 'why', tFe + 1.6), tNt = OPT(AT, s, 'not', tWh + 1.2), tGo = OPT(AT, s, 'god', tNt + 2);
    ground(svg, 60, 940, GY, { a: .32 });
    const au = person(svg, { x: 380, y: GY, h: 200, op: 0, hair: true }); au.face(tl, 0, 'neutral', .01);
    const XS = [650, 750, 850], ts = XS.map((x, i) => { const p = person(svg, { x, y: GY, h: 180 - i * 6, op: 0, f: -1, beard: i !== 1, hair: i === 1 }); p.face(tl, 0, 'angry', .01); return p; });
    const bs = XS.map((x, i) => bubble(svg, x - 40, 110 + (i % 2) * 34, 90, 58, x - 20, 200, { kind: 'shout', t: '！', s: 34, c: BADL, tc: '#f0b4a0' }));
    const qm = at_(QM(svg, 440, 120, 50), 440, 100);
    const lt = LT(svg, 140, 70, 40, 12), bm = beamG(svg, 140, 94, GY, 200, .12);
    const l1 = L(svg, 380, 150, '不怕', GOLD, 26), l2 = L(svg, 250, 410, '对神说话', GOLD, 26);
    au.show(tl, tE - .3); au.breathe(tl, tE, tGo + 6); ts.forEach((p, i) => { p.show(tl, tE - .2 + i * .1); p.breathe(tl, tE, tGo + 6); });
    // 你们不用过来吵着反对我了：老师们嚷起来
    ts.forEach((p, i) => { p.pose(tl, tNs + i * .2, 'point', .3); p.talk(tl, tNs + i * .2, 2.2, 'talkf', 'angry'); POP(tl, bs[i], tNs + .2 + i * .25, .4); });
    tl.to(bs, { scale: 1.08, svgOrigin: '700 200', duration: .25, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tNs + 1);
    // 我已经不怕你们了：站得稳稳的
    au.face(tl, tFe, 'content'); au.pose(tl, tFe + .1, 'cross', .5); SHOW(tl, l1, tFe + .3);
    popIn(tl, qm, tWh + .1, .4);
    // 因为我现在不是对你们说话，是对神说话：转过身，向着光跪下
    fadeOut(tl, [qm, l1], tNt, .4); au.pose(tl, tNt, 'relax', .4); au.turn(tl, tNt + .2, -1); on(tl, lt, tNt + .2, .7); on(tl, bm, tNt + .5, .8);
    au.walk(tl, tNt + .5, 250, 1.2); au.pose(tl, tGo, 'kneelPray', .7); au.face(tl, tGo + .2, 'content'); SHOW(tl, l2, tGo + .3);
    bs.forEach((b, i) => tl.to(b, { scale: .4, opacity: 0, svgOrigin: b._o, duration: .6 }, tGo + .4 + i * .2)); ts.forEach((p, i) => { p.pose(tl, tGo + .6 + i * .15, 'relax', .5); p.face(tl, tGo + .8, 'blank'); });
  };

  // ── 箴言 29:25：左边一个人被几个人指指点点，缩着身子发抖，一张网从上面落下来罩住他（惧怕人的，陷入网罗）；
  //    右边一块大石头，一团光照着，一个人站在石头上，稳稳的（倚靠耶和华的，必得安稳）
  A.snare19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 320, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFe = OPT(AT, s, 'fear', t0 + 1), tTr = OPT(AT, s, 'trust', tFe + 2.8);
    ground(svg, 40, 960, GY, { a: .3 });
    const m1 = person(svg, { x: 250, y: GY, h: 160, op: 0, hair: true }); m1.face(tl, 0, 'neutral', .01);
    const acc = [110, 390, 440].map((x, i) => { const p = person(svg, { x, y: GY, h: 140 + (i % 2) * 10, op: 0, f: x < 250 ? 1 : -1, hair: i === 1, beard: i === 2 }); p.face(tl, 0, 'neutral', .01); return p; });
    const net = netG(svg, 250, 40, 170, 150);
    const rk = rockG(svg, 760, GY, 220, 90), m2 = person(svg, { x: 760, y: rk.top, h: 150, op: 0, hair: true }); m2.face(tl, 0, 'content', .01);
    const lt = LT(svg, 760, 40, 34, 12), bm = beamG(svg, 760, 62, rk.top, 160, .14);
    m1.show(tl, tE - .3); acc.forEach((p, i) => p.show(tl, tE - .2 + i * .1)); on(tl, rk.g, tE - .3, .6); [m1, ...acc].forEach(p => p.breathe(tl, tE, tTr + 6));
    // 惧怕人的，陷入网罗
    acc.forEach((p, i) => { p.pose(tl, tFe + i * .15, 'point', .35); p.face(tl, tFe + i * .15, 'frown'); });
    m1.face(tl, tFe + .3, 'worry'); m1.pose(tl, tFe + .4, { a1: 30, e1: 120, a2: 26, e2: 124, head: 16, lean: 8 }, .5); m1.sweat(tl, tFe + .6, 1.6); m1.shakeBody(tl, tFe + .6, 1.2, .5);
    tl.fromTo(net, { opacity: 0, y: -60 }, { opacity: 1, y: 120, duration: .9, ease: 'bounce.out', immediateRender: false }, tFe + 1.2);
    // 惟有倚靠耶和华的，必得安稳
    on(tl, lt, tTr - .3, .6); on(tl, bm, tTr, .8); m2.show(tl, tTr + .1); m2.breathe(tl, tTr, tTr + 8); m2.to(tl, tTr + .6, .5, { head: -12 });
    sparkle(tl, svg, 760, rk.top - 80, tTr + 1, { r: 26 });
  };

  // ── 悔改的样子：两条路——一条往左上通到光那里（神的正路），一条往右下拐进暗处；他走在右边那条歪路上。
  //    一道光照到他身上（责备）；他低下头（接受），不为自己辩护（嘴边的“……”被划掉），跪下（甘心被责备）；然后站起来、转回来，沿着发金光的路走向光（爱神的路）
  A.repent19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAc = OPT(AT, s, 'accept', t0 + 1), tLo = OPT(AT, s, 'love', tAc + 3), tLk = OPT(AT, s, 'look', tLo + 2.2), tNd = OPT(AT, s, 'nodef', tLk + 1.8),
      tTk = OPT(AT, s, 'take', tNd + 1.4), tTu = OPT(AT, s, 'turn', tTk + 1.3), tRo = OPT(AT, s, 'road', tTu + 1.2);
    const good = P(svg, `M520,${GY} Q330,${GY - 6} 120,${GY - 28}`, { c: 'rgba(217,201,168,.5)', w: 4, op: 0 }), gold = P(svg, `M520,${GY} Q330,${GY - 6} 120,${GY - 28}`, { c: GOLD, w: 4, op: 0 });
    const bad = P(svg, `M520,${GY} Q700,${GY - 2} 940,${GY + 18}`, { c: 'rgba(120,110,100,.7)', w: 4, op: 0 });
    const fog = glow(svg, 930, GY - 10, 90, { c0: '#202024', c1: '#101014', a: .9 });
    const lt = LT(svg, 110, 70, 42, 12), bm = mk('path', { d: `M130,90 L680,${GY - 190} L700,${GY - 140} Z`, fill: 'rgba(255,236,190,.16)', opacity: 0 }, svg);
    const au = person(svg, { x: 760, y: GY + 4, h: 190, op: 0, hair: true }); au.face(tl, 0, 'neutral', .01);
    const sb = bubble(svg, 860, 150, 110, 60, 790, 210, { t: '……', s: 30, c: SOFT }), sx = at_(X(svg, 860, 168, 56), 860, 150);
    const l1 = L(svg, 700, 110, '不为自己辩护', LIGHT, 22), l2 = L(svg, 700, 110, '甘心被责备', LIGHT, 22), l3 = L(svg, 520, 110, '转回来', GOLD, 24), l4 = L(svg, 300, 410, '爱神的路', GOLD, 24);
    on(tl, [good, bad, fog, lt], tE - .4, .6); au.show(tl, tE - .3); au.breathe(tl, tE, tRo + 6);
    au.walk(tl, t0, 800, 1, { amp: .6 });
    // 接受走错路应得的责备：一道光照过来，他低下头
    on(tl, bm, tAc, .8); au.turn(tl, tAc + .4, -1); au.face(tl, tAc + .6, 'sad'); au.to(tl, tAc + .9, .6, { head: 18 });
    // 好叫我更爱神的正路
    tl.to(good, { opacity: 1, attr: { stroke: 'rgba(243,211,140,.75)' }, duration: .8 }, tLo + .2);
    // 不为自己辩护：嘴边的“……”被划掉
    POP(tl, sb, tNd - .2, .4); popIn(tl, sx, tNd + .4, .4); SHOW(tl, l1, tNd + .1); fadeOut(tl, [sb, sx, l1], tTk - .2, .4);
    // 甘心被责备：跪下
    au.pose(tl, tTk, 'kneel', .6); SHOW(tl, l2, tTk + .2);
    // 然后转回来：站起来，转身
    fadeOut(tl, l2, tTu - .2, .3); au.pose(tl, tTu, 'stand', .5); au.face(tl, tTu + .3, 'content'); au.to(tl, tTu + .3, .4, { head: -4 }); SHOW(tl, l3, tTu + .2);
    // 爱神的路：金色的路亮起来，他沿着路走向光
    drawOn(tl, gold, tRo, 1.2); SHOW(tl, l4, tRo + .3); au.walk(tl, tRo + .3, 360, 2.4); au.face(tl, tRo + .6, 'happy'); hearts(tl, svg, 300, 300, tRo + 2.4, 3, { s: 10 });
    tl.to(fog, { opacity: .4, duration: 1 }, tRo); fadeOut(tl, bm, tRo + .4, .8);
  };

  // ════════ 第五句（第十六句） ════════
  // ── 他向老师们提了一个问题：左边奥古斯丁问；中间一个小框——一条船从特洛伊开到迦太基（诗人说的）；这是真的吗？（问号）
  //    右边两位老师：一位耸耸肩“不知道。”；一位摇摇手“没有这回事儿。”
  A.ask19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tQ = OPT(AT, s, 'q', t0 + 2.4), tTr = OPT(AT, s, 'true', tQ + 2.8), tDu = OPT(AT, s, 'dunno', tTr + 1.2), tDw = OPT(AT, s, 'dunnow', tDu + 1.2),
      tNo = OPT(AT, s, 'none', tDw + 1), tNw = OPT(AT, s, 'nonew', tNo + 1.2);
    ground(svg, 60, 940, GY, { a: .32 });
    const au = person(svg, { x: 150, y: GY, h: 196, op: 0, hair: true }); au.face(tl, 0, 'neutral', .01);
    const fr = panelG(svg, 420, 150, 300, 170);
    const tw = mk('g', { opacity: 0 }, svg); P(tw, 'M520,190 L520,150 L536,150 L536,160 L548,160 L548,150 L564,150 L564,190', { c: SAND, w: 2.4 });
    const ct = mk('g', { opacity: 0 }, svg); P(ct, 'M282,190 L282,160 L300,146 L318,160 L318,190 Z', { c: SAND, w: 2.4 });
    const lT = L(svg, 542, 216, '特洛伊', SAND, 18), lC = L(svg, 300, 216, '迦太基', SAND, 18);
    const sh = mk('g', { opacity: 0 }, svg); P(sh, 'M-16,-6 L16,-6 L11,2 L-11,2 Z', { c: WOOD, w: 2.2, fill: 'rgba(191,174,146,.3)' }); P(sh, 'M0,-6 L0,-24 M1,-22 Q12,-16 1,-9', { c: LIGHT, w: 1.8 });
    const route = P(svg, 'M520,196 Q420,232 320,198', { c: 'rgba(201,214,234,.6)', w: 2, dash: '5 6', op: 0 });
    const qm = at_(QM(svg, 420, 112, 54), 420, 94);
    const t1 = person(svg, { x: 680, y: GY, h: 176, op: 0, f: -1, beard: true }); t1.face(tl, 0, 'neutral', .01);
    const t2 = person(svg, { x: 850, y: GY, h: 184, op: 0, f: -1, hair: true, beard: true }); t2.face(tl, 0, 'neutral', .01);
    const b1 = bubble(svg, 640, 130, 150, 64, 670, 196, { t: '不知道。', s: 28, c: SOFT }), b2 = bubble(svg, 820, 100, 230, 64, 840, 186, { t: '没有这回事儿。', s: 28, c: GOLD, tc: '#f3d38c' });
    au.show(tl, tE - .3); t1.show(tl, tE - .2); t2.show(tl, tE - .1); [au, t1, t2].forEach(p => p.breathe(tl, tE, tNw + 6));
    au.talk(tl, t0 + .4, 1.6); au.pose(tl, t0 + .4, 'open', .4);
    // 诗人说，埃涅阿斯曾经到过迦太基：小框里一条船从特洛伊开到迦太基
    on(tl, [fr, tw, ct], tQ - .3, .5); SHOW(tl, lC, tQ + 1.8); SHOW(tl, lT, tQ + .4); drawOn(tl, route, tQ + .6, 1);
    tl.set(sh, { opacity: 1, x: 520, y: 196 }, tQ + .6); const sp = { u: 0 };
    tl.to(sp, { u: 1, duration: 1.6, ease: 'sine.inOut', onUpdate: () => { const u = sp.u, x = (1 - u) * (1 - u) * 520 + 2 * (1 - u) * u * 420 + u * u * 320, y = (1 - u) * (1 - u) * 196 + 2 * (1 - u) * u * 232 + u * u * 198; gsap.set(sh, { x, y }); } }, tQ + .6);
    // 这是真的吗？
    popIn(tl, qm, tTr + .1, .4); au.pose(tl, tTr, 'shrug', .4); au.face(tl, tTr, 'look');
    // 学问差一些的会说：不知道——耸耸肩
    t1.pose(tl, tDu + .3, 'shrug', .5); t1.face(tl, tDu + .3, 'blank'); POP(tl, b1, tDw - .1, .4);
    // 明白一点的会说：没有这回事儿——摆摆手
    t2.pose(tl, tNo + .3, { a1: 100, e1: 40 }, .4); t2.waveHand(tl, tNw, 1.2, 1); t2.face(tl, tNo + .3, 'smile'); POP(tl, b2, tNw - .1, .4);
  };

  // ── 历史学家的说法：一条时间线——左边特洛伊战争（城墙和火），右边迦太基建城（几座房子），中间一道括号：好几百年；
  //    左边一个小人（埃涅阿斯）、右边一个戴王冠的小人（狄多），中间一条虚线连不上（✗）；下面一卷书：故事是编的；
  //    三个人捧着书卷在背、在哭（大家都知道是编的，可是大家都在背，都在为它哭）
  A.timeline19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWa = OPT(AT, s, 'war', t0 + 1.8), tMe = OPT(AT, s, 'meet', tWa + 3.2), tMa = OPT(AT, s, 'made', tMe + 2.6), tKn = OPT(AT, s, 'know', tMa + 1.4),
      tRe = OPT(AT, s, 'recite', tKn + 1.4), tCr = OPT(AT, s, 'cry', tRe + 1.2);
    const ax = arrowP(svg, 100, 170, 920, 170, { c: SOFT, w: 2.4 });
    const XA = 250, XB = 760;
    const tick = P(svg, `M${XA},158 L${XA},182 M${XB},158 L${XB},182`, { c: SOFT, w: 2.4, op: 0 });
    const troy = mk('g', { opacity: 0 }, svg); P(troy, `M${XA - 40},150 L${XA - 40},112 L${XA - 26},112 L${XA - 26},122 L${XA - 12},122 L${XA - 12},112 L${XA + 2},112 L${XA + 2},122 L${XA + 16},122 L${XA + 16},112 L${XA + 30},112 L${XA + 30},150 Z`, { c: SAND, w: 2.4, fill: 'rgba(30,26,22,.6)' });
    const fire = fireG(svg, XA - 5, 132, 4, 60, 40);
    const city = mk('g', { opacity: 0 }, svg); [[-34, 30], [0, 40], [34, 26]].forEach(([dx, h]) => P(city, `M${XB + dx - 14},150 L${XB + dx - 14},${150 - h} L${XB + dx},${150 - h - 14} L${XB + dx + 14},${150 - h} L${XB + dx + 14},150`, { c: SAND, w: 2.2, fill: 'rgba(30,26,22,.5)' }));
    const lA = L(svg, XA, 208, '特洛伊战争', SAND, 22), lB = L(svg, XB, 208, '迦太基建城', SAND, 22);
    const br = P(svg, `M${XA + 10},230 Q${XA + 10},244 ${XA + 40},244 L${(XA + XB) / 2 - 20},244 Q${(XA + XB) / 2},244 ${(XA + XB) / 2},258 Q${(XA + XB) / 2},244 ${(XA + XB) / 2 + 20},244 L${XB - 40},244 Q${XB - 10},244 ${XB - 10},230`, { c: GOLD, w: 2.4, op: 0 });
    const lY = L(svg, (XA + XB) / 2, 290, '好几百年', GOLD, 24);
    const ae = person(svg, { x: XA + 70, y: 150, h: 56, op: 0, hair: true }); ae.face(tl, 0, 'neutral', .01);
    const di = person(svg, { x: XB - 70, y: 150, h: 56, op: 0, dress: true, f: -1 }); di.face(tl, 0, 'neutral', .01); const dcr = crown(di.root, 0, -di.H * .95, .3, { op: 1 });
    const dl = P(svg, `M${XA + 90},118 L${XB - 90},118`, { c: BADL, w: 2.2, dash: '6 7', op: 0 }), xx = at_(X(svg, (XA + XB) / 2, 128, 40), (XA + XB) / 2, 114);
    const sc = scrollG(svg, 500, 340, 120, 60), lM = L(svg, 500, 408, '故事是编的', BADL, 22);
    const rd = [180, 300, 700, 820].map((x, i) => { const p = person(svg, { x, y: GY, h: 110 + (i % 2) * 12, op: 0, kind: i === 1 ? 'child' : 'adult', hair: i !== 2, dress: i === 2, f: x < 500 ? 1 : -1 }); p.face(tl, 0, 'neutral', .01);
      p.pose(tl, 0, READ, .01); const b = scrollH(p.root, 30, 20); gsap.set(b, { opacity: 1 }); p.hold(b, 1, 6, -4); return p; });
    drawOn(tl, ax, tE - .4, .8); on(tl, tick, tE - .2, .4);
    // 特洛伊战争比迦太基建城早了好几百年
    on(tl, troy, tWa - .2, .5); on(tl, fire.g, tWa, .4); flicker(tl, fire, tWa, tCr + 4); SHOW(tl, lA, tWa + .3);
    on(tl, city, tWa + 1.2, .5); SHOW(tl, lB, tWa + 1.4); drawOn(tl, br, tWa + 2, .8); SHOW(tl, lY, tWa + 2.4);
    // 埃涅阿斯根本不可能见到狄多
    ae.show(tl, tMe - .2); di.show(tl, tMe); drawOn(tl, dl, tMe + .6, .8); popIn(tl, xx, tMe + 1.4, .4); ae.face(tl, tMe + 1.4, 'blank'); di.face(tl, tMe + 1.4, 'blank');
    // 这个故事是编的
    popIn(tl, sc, tMa, .5); SHOW(tl, lM, tMa + .2); tl.to(sc, { opacity: .55, duration: .6 }, tMa + 1);
    // 大家都知道是编的，可是大家都在背，都在为它哭
    rd.forEach((p, i) => { p.show(tl, tKn - .2 + i * .1); p.breathe(tl, tKn, tCr + 6); p.nod(tl, tKn + .3 + i * .1, 1, 8); });
    rd.forEach((p, i) => p.talk(tl, tRe + .1 + i * .1, 1.4));
    rd.forEach((p, i) => { p.face(tl, tCr + .1 + i * .1, 'cry'); p.tears(tl, tCr + .2 + i * .1, 2); });
  };

  // ════════ 第六句（第十七句） ════════
  // ── 埃涅阿斯这个名字怎么写：上面一块大石板，一个字母一个字母写出 AENEAS；下面三个人（孩子、妇人、男人）各拿一块小石板，都写得出来；
  //    三个人头上连起一条金线（人和人之间约定好的符号）；✓ 真实的，✓ 有用的
  A.write19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAl = OPT(AT, s, 'all', t0 + 3), tSy = OPT(AT, s, 'sym', tAl + 2.4), tRe = OPT(AT, s, 'real', tSy + 2.4), tUs = OPT(AT, s, 'useful', tRe + 1.4);
    const bd = mk('rect', { x: 330, y: 40, width: 340, height: 96, rx: 8, fill: 'rgba(22,32,28,.9)', stroke: WOOD, 'stroke-width': 4, opacity: 0 }, svg);
    const lets = 'AENEAS'.split('').map((c, i) => { const e = text(svg, 380 + i * 48, 106, c, { s: 50, c: '#e8eee6', font: 'Cormorant Garamond', wt: 500 }); gsap.set(e, { opacity: 0 }); return e; });
    const XS = [260, 500, 740], ppl = XS.map((x, i) => { const p = person(svg, { x, y: GY, h: [110, 160, 176][i], op: 0, kind: i ? 'adult' : 'child', hair: i !== 1, dress: i === 1 }); p.face(tl, 0, 'neutral', .01); return p; });
    const sls = ppl.map(p => { const g = slateH(p.root, 'AENEAS'); p.hold(g, 1, 0, -6); return g; });
    const hs = ppl.map(p => { const [x, y] = p.headAt(); return [x, y - 40]; }), lk1 = linkP(svg, hs[0], hs[1]), lk2 = linkP(svg, hs[1], hs[2]);
    const lS = L(svg, 500, 176, '约定好的符号', GOLD, 24), ok1 = at_(OK(svg, 880, 250, 46), 880, 232), ok2 = at_(OK(svg, 880, 330, 46), 880, 312);
    const l1 = L(svg, 900, 210, '真实的', GREEN, 22), l2 = L(svg, 900, 290, '有用的', GREEN, 22);
    on(tl, bd, tE - .4, .5); ppl.forEach((p, i) => { p.show(tl, tE - .3 + i * .1); p.breathe(tl, tE, tUs + 6); });
    // 这个名字怎么写：大石板上一个字母一个字母写出来
    lets.forEach((e, i) => tl.fromTo(e, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: .3, immediateRender: false }, t0 + 1.2 + i * .22));
    // 读过书的人都会写：三个人举起石板
    ppl.forEach((p, i) => { p.pose(tl, tAl + i * .2, { a1: 120, e1: 20 }, .4); on(tl, sls[i], tAl + .1 + i * .2, .3); p.face(tl, tAl + .3 + i * .2, 'happy'); });
    // 人和人之间约定好的符号：头上连起金线
    drawOn(tl, lk1, tSy + .2, .6); drawOn(tl, lk2, tSy + .6, .6); SHOW(tl, lS, tSy + .3); ppl.forEach((p, i) => p.nod(tl, tSy + .8 + i * .1, 1, 8));
    popIn(tl, ok1, tRe + .3, .4); SHOW(tl, l1, tRe + .2); popIn(tl, ok2, tUs + .2, .4); SHOW(tl, l2, tUs + .1);
  };

  // ── 故事里的事是假的，写字是真的：左格一卷故事（船、戴王冠的人都画成虚线）——✗ 假的；右格一只手在石板上写 AENEAS——✓ 真的
  A.realfake19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), tE = tEnter(AT, s);
    const t0 = AT(s.at), tFa = OPT(AT, s, 'fake', t0 + 1.8), tWr = OPT(AT, s, 'write', tFa + 1.2), tTr = OPT(AT, s, 'true', tWr + 1.6);
    const pa = panelG(svg, 270, 190, 400, 300), pb = panelG(svg, 730, 190, 400, 300);
    const sc = mk('g', { opacity: 0 }, svg); gsap.set(scrollG(sc, 270, 180, 260, 170), { opacity: 1 });
    P(sc, 'M200,214 L260,214 L250,226 L210,226 Z M230,214 L230,170 M232,174 Q256,186 232,206', { c: SOFT, w: 2, dash: '5 5' });
    const dd = person(sc, { x: 320, y: 230, h: 70, op: 1, dress: true, f: -1, c: '#b5aa96' }); dd.face(tl, 0, 'neutral', .01); crown(dd.root, 0, -dd.H * .95, .34, { op: 1 });
    const xx = at_(X(svg, 270, 300, 54), 270, 282), lF = L(svg, 270, 360, '是假的', BADL, 24);
    const sl = mk('rect', { x: 600, y: 120, width: 260, height: 110, rx: 6, fill: 'rgba(22,32,28,.9)', stroke: WOOD, 'stroke-width': 4, opacity: 0 }, svg);
    const lets = 'AENEAS'.split('').map((c, i) => { const e = text(svg, 636 + i * 38, 192, c, { s: 40, c: '#e8eee6', font: 'Cormorant Garamond', wt: 500 }); gsap.set(e, { opacity: 0 }); return e; });
    const wr = person(svg, { x: 560, y: 330, h: 120, op: 0, hair: true }); wr.face(tl, 0, 'look', .01); wr.pose(tl, 0, { a1: 120, e1: 30 }, .01);
    const ok = at_(OK(svg, 730, 300, 54), 730, 282), lT = L(svg, 730, 360, '是真的', GREEN, 24);
    on(tl, [pa, pb], tE - .4, .5); on(tl, sc, tE - .3, .6); on(tl, sl, tE - .2, .5); wr.show(tl, tE - .2); wr.breathe(tl, tE, tTr + 6);
    popIn(tl, xx, tFa + .1, .4); SHOW(tl, lF, tFa + .2); tl.to(sc, { opacity: .5, duration: .6 }, tFa + .6);
    lets.forEach((e, i) => { tl.fromTo(e, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: .3, immediateRender: false }, tWr + .4 + i * .2); });
    wr.to(tl, tWr + .3, 1.4, { a1: 100, e1: 40 }, 'sine.inOut');
    popIn(tl, ok, tTr + .1, .4); SHOW(tl, lT, tTr + .2); wr.face(tl, tTr + .2, 'happy');
  };

  // ════════ 第七句（第十八句） ════════
  // ── 忘掉哪一样对生活危害更大：一架天平，左盘“忘掉读书写字”（一块字迹淡掉的石板），右盘“忘掉故事诗”（一卷淡掉的书）；
  //    天平往左边沉下去（危害更大）；旁边一个人点点头：只要有一点理智的人都知道
  A.forget19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tA = OPT(AT, s, 'a', t0 + 1.4), tB = OPT(AT, s, 'b', tA + 1.4), tWh = OPT(AT, s, 'which', tB + 2.4), tSa = OPT(AT, s, 'sane', tWh + 2.8), tKn = OPT(AT, s, 'know', tSa + 1.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const sc = scaleG(svg, 440, 150, 360); P(sc.g, `M440,260 L440,${GY} M380,${GY} L500,${GY}`, { c: SAND, w: 3 });
    const slg = mk('g', { opacity: 0 }, sc.beam), slt = chalkG(slg, 260, 174, ['A B C'], { w: 92, h: 48, s: 20 }); gsap.set(slt, { opacity: 1 });
    const scg = mk('g', { opacity: 0 }, sc.beam); gsap.set(scrollG(scg, 620, 176, 80, 48), { opacity: 1 });
    const lA = L(svg, 260, 112, '忘掉读书写字', LIGHT, 22), lB = L(svg, 620, 112, '忘掉故事诗', LIGHT, 22), lW = L(svg, 260, 290, '危害更大', BADL, 24);
    const man = person(svg, { x: 830, y: GY, h: 190, op: 0, f: -1, hair: true }); man.face(tl, 0, 'neutral', .01);
    const ok = at_(OK(svg, 180, 250, 46), 180, 232);
    on(tl, sc.g, tE - .4, .6); man.show(tl, tE - .3); man.breathe(tl, tE, tKn + 6);
    on(tl, slg, tA, .4); SHOW(tl, lA, tA + .2); tl.to(slt.ts, { opacity: .2, duration: .8 }, tA + .8);
    on(tl, scg, tB, .4); SHOW(tl, lB, tB + .2); tl.to(scg, { opacity: .5, duration: .8 }, tB + .9);
    man.face(tl, tWh, 'look'); man.pose(tl, tWh, 'think', .5);
    tl.to(sc.beam, { rotation: -14, svgOrigin: sc.o, duration: 1.2, ease: 'back.out(1.4)' }, tWh + .8); SHOW(tl, lW, tWh + 1.4);
    man.pose(tl, tSa, 'relax', .4); man.face(tl, tSa + .2, 'content'); man.nod(tl, tSa + .6, 2, 8);
    popIn(tl, ok, tKn + .2, .4);
  };

  // ── 你想一想：左格，一个人小时候读过的童话书淡掉了（忘了），他照样高高兴兴地过日子；
  //    右格，一个人忘了字怎么写、怎么认：石板上的字淡掉；他拿着一个药瓶，瓶上的说明看不懂——皱眉、冒汗、问号
  A.pill19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTa = OPT(AT, s, 'tale', t0 + 1), tFi = OPT(AT, s, 'fine', tTa + 2.4), tFo = OPT(AT, s, 'forgot', tFi + 1.6), tRe = OPT(AT, s, 'read', tFo + 1.6), tPi = OPT(AT, s, 'pill', tRe + 1);
    const pa = panelG(svg, 250, 212, 440, 330), pb = panelG(svg, 750, 212, 440, 330);
    P(svg, `M50,${GY - 12} L450,${GY - 12} M550,${GY - 12} L950,${GY - 12}`, { c: 'rgba(217,201,168,.35)', w: 2 });
    const a = person(svg, { x: 160, y: GY - 12, h: 170, op: 0, hair: true }); a.face(tl, 0, 'neutral', .01);
    const tb = bookG(svg, 280, 200, 50, 62, '#e0b8a0'), tbx = emptyG(svg, 280, 200, 56, 68);
    const b = person(svg, { x: 680, y: GY - 12, h: 176, op: 0, hair: true }); b.face(tl, 0, 'neutral', .01);
    const sl = chalkG(svg, 850, 130, ['A B C'], { w: 120, h: 56, s: 24 });
    const pl = pillG(svg, 790, 236, 1.1), qm = at_(QM(svg, 650, 110, 48), 650, 92), lP = L(svg, 750, 412, '药瓶上的说明看不懂', BADL, 22);
    on(tl, [pa, pb], tE - .4, .5); a.show(tl, tE - .3); b.show(tl, tE - .2); on(tl, sl, tE - .2, .5); [a, b].forEach(p => p.breathe(tl, tE, tPi + 6));
    // 一个忘掉小时候读过的童话：书淡成虚线
    on(tl, tb, tTa - .2, .4); a.face(tl, tTa + .2, 'look'); tl.to(tb, { opacity: 0, duration: 1 }, tTa + 1.2); on(tl, tbx, tTa + 1.4, .6);
    // 日子照常过：他高高兴兴地走
    a.face(tl, tFi, 'happy'); a.walk(tl, tFi + .1, 300, 1.4); a.waveHand(tl, tFi + 1.5, .8, .8); fadeOut(tl, tbx, tFi + .6, .5);
    // 忘了字怎么写、怎么认：石板上的字淡掉
    b.face(tl, tFo, 'look'); tl.to(sl.ts, { opacity: .12, duration: 1 }, tFo + .4); b.face(tl, tRe, 'worry'); popIn(tl, qm, tRe + .2, .4);
    // 连药瓶上的说明他也看不懂
    popIn(tl, pl, tPi, .5); b.pose(tl, tPi, { a1: 80, e1: 40 }, .4); b.to(tl, tPi + .3, .4, { lean: 8, head: 10 }); b.sweat(tl, tPi + .8, 1.8); SHOW(tl, lP, tPi + .4);
    tl.to(qm, { scale: 1.2, svgOrigin: '650 92', duration: .3, yoyo: true, repeat: 3 }, tPi + .6);
  };

  // ════════ 第八句（第十九句） ════════
  // ── 爱得“过于”：左边一颗心，两根爱的线——一根很粗，连到右上的一卷故事；一根很细，连到右下的石板（有用的知识）；
  //    “这是罪”：心上一道裂纹；“并没有说读故事书就是罪”：故事那卷旁边一个 ✓；“过于”：粗的那根闪一闪；爱的次序乱了
  A.order19a = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tMo = OPT(AT, s, 'more', t0 + 2.6), tSi = OPT(AT, s, 'sin', tMo + 1.6), tNt = OPT(AT, s, 'not', tSi + 1.2), tOv = OPT(AT, s, 'over', tNt + 3), tOr = OPT(AT, s, 'order', tOv + 1.6);
    const ht = heartG(svg, 250, 220, 70), ck = P(svg, 'M240,190 l12,18 l-10,16 l12,20', { c: BADL, w: 2.6, op: 0 });
    const sc = scrollG(svg, 740, 130, 120, 76), sl = chalkG(svg, 740, 320, ['A B C'], { w: 130, h: 64, s: 24 });
    const thick = P(svg, 'M320,200 Q520,130 670,130', { c: rgba(GOLD, .85), w: 3, op: 0 }), thin = P(svg, 'M320,240 Q520,320 668,320', { c: 'rgba(181,170,150,.8)', w: 3, op: 0 });
    const lS = L(svg, 740, 66, '编出来的故事', SOFT, 22), lU = L(svg, 740, 390, '有用的知识', SOFT, 22), lSin = L(svg, 250, 336, '这是罪', BADL, 26);
    const ok = at_(OK(svg, 830, 120, 44), 830, 104), lO = L(svg, 500, 120, '过于', GOLD, 28), lR = L(svg, 470, 400, '爱的次序乱了', BADL, 26);
    on(tl, ht, tE - .4, .6); on(tl, [sc, sl], tE - .3, .6); SHOW(tl, lS, t0 + 1.4);
    drawOn(tl, thick, t0 + 1, .8); drawOn(tl, thin, tMo, .8); SHOW(tl, lU, tMo + .6);
    tl.to(thick, { attr: { 'stroke-width': 10 }, duration: .8 }, tMo + .4); tl.to(ht, { scale: 1.06, svgOrigin: '250 220', duration: .4, yoyo: true, repeat: 3 }, tMo + .4);
    drawOn(tl, ck, tSi + .1, .5); SHOW(tl, lSin, tSi + .2);
    popIn(tl, ok, tNt + 1.2, .4);
    SHOW(tl, lO, tOv + .2); tl.to(thick, { opacity: .4, duration: .3, yoyo: true, repeat: 3 }, tOv + .3);
    tl.to(thick, { attr: { stroke: BADL }, duration: .6 }, tOr + .2); SHOW(tl, lR, tOr + .2);
  };

  // ── 失了次序的心：右边三级台阶——最高一级是光（神），中间一本书（真实），最下面一卷故事；左边一个人读故事、爱文学（✓、心）；
  //    可是故事那卷往上爬，爬过了书（胜过了爱真实），又爬到最上面（胜过了爱神）——台阶歪了，“次序就乱了”
  A.order19b = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHe = OPT(AT, s, 'heart', t0 + 1.6), tRe = OPT(AT, s, 'read', tHe + 2), tLo = OPT(AT, s, 'love', tRe + 1.2), tAb = OPT(AT, s, 'above', tLo + 1.6), tGo = OPT(AT, s, 'god', tAb + 2.2), tMe = OPT(AT, s, 'mess', tGo + 1.2);
    ground(svg, 60, 940, GY, { a: .3 });
    const st = mk('g', { opacity: 0 }, svg); P(st, `M520,${GY} L520,300 L660,300 L660,220 L800,220 L800,140 L940,140 L940,${GY}`, { c: SAND, w: 3, fill: 'rgba(217,201,168,.06)' });
    const lt = LT(svg, 870, 90, 34, 10), bk = bookG(svg, 730, 190, 44, 54, '#cfdbe6'), scg = mk('g', {}, svg), sc = scrollG(scg, 590, 274, 80, 48), sm = mover(scg, 0, 0);
    const per = person(svg, { x: 240, y: GY, h: 190, op: 0, hair: true }); per.face(tl, 0, 'neutral', .01);
    const ht = heartG(svg, 120, 140, 40), lH = L(svg, 120, 210, '失了次序的心', BADL, 22);
    const ok = at_(OK(svg, 380, 200, 44), 380, 184), lM = L(svg, 730, 412, '次序就乱了', BADL, 26);
    on(tl, st, tE - .4, .6); on(tl, [lt, bk, sc], tE - .3, .6); per.show(tl, tE - .3); per.breathe(tl, tE, tMe + 6);
    // 上一章的最后一句：失了次序的心
    popIn(tl, ht, tHe - .2, .5); SHOW(tl, lH, tHe + .2); tl.to(ht, { opacity: 0, duration: .5 }, tRe - .4); fadeOut(tl, lH, tRe - .4, .5);
    // 故事可以读，文学也可以爱
    per.pose(tl, tRe, 'point', .4); per.face(tl, tRe + .2, 'smile'); popIn(tl, ok, tRe + .4, .4); hearts(tl, svg, 590, 230, tLo + .3, 3, { s: 9 }); per.pose(tl, tLo + .4, 'relax', .4);
    // 可是如果爱它胜过了爱真实：书卷爬过书；胜过了爱神：爬到最上面
    sm.to(tl, tAb + .4, 1.2, { x: 140, y: -120 }, 'power2.inOut'); per.face(tl, tAb + .6, 'worry');
    sm.to(tl, tGo + .3, 1, { x: 196, y: -232 }, 'power2.inOut'); per.to(tl, tGo + .4, .6, { head: -14 });
    // 次序就乱了：台阶歪了
    tl.to([st, bk, scg], { rotation: 4, svgOrigin: `730 ${GY}`, duration: .4, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tMe + .1); SHOW(tl, lM, tMe + .2); fadeOut(tl, ok, tMe, .4);
  };

  // ── 加尔文说过：加尔文坐在桌边写书；上面一团光（神的灵是一切真理的源头），光线照到四样东西上——一本书（文学）、一个算盘（算术）、一个药瓶（医学）、一卷书（历史），
  //    每一样都亮一下（真理不管在哪里都不拒绝、不轻看）；他点头；最后一颗心，最粗的一根线连到光上（爱的次序）
  A.calvin19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSp = OPT(AT, s, 'spirit', t0 + 1.6), tWh = OPT(AT, s, 'where', tSp + 3.2), tRj = OPT(AT, s, 'reject', tWh + 1.8), tDe = OPT(AT, s, 'despise', tRj + 1.2),
      tFe = OPT(AT, s, 'fear', tDe + 1.4), tLe = OPT(AT, s, 'learn', tFe + 2), tCa = OPT(AT, s, 'care', tLe + 1.2), tOr = OPT(AT, s, 'order', tCa + .8);
    ground(svg, 60, 940, GY, { a: .3 });
    const ca = person(svg, { x: 150, y: GY, h: 180, op: 0, beard: true }); ca.pose(tl, 0, 'sit', .01, WRITE20); ca.face(tl, 0, 'look', .01);
    const ch = chair(svg, ca, 150, GY, 1); hide(ch); const top = GY - ca.SH - 22, dk = desk(svg, 180, 300, top, GY); hide(dk); const bk = bookG(svg, 250, top - 16, 40, 30, '#cfdbe6');
    const lC = L(svg, 180, 150, '加尔文', LIGHT, 24);
    const lt = LT(svg, 620, 60, 40, 14), lS = L(svg, 620, 140, '一切真理的源头', GOLD, 24);
    const IT = [[430, 270], [560, 300], [690, 300], [820, 270]], items = [openBookG(svg, 430, 270, .8), abacusG(svg, 560, 300, 1), pillG(svg, 690, 300, .9), scrollG(svg, 820, 270, 70, 44)];
    const rays = IT.map(([x, y]) => P(svg, `M620,84 L${x},${y - 40}`, { c: 'rgba(255,236,190,.45)', w: 3, op: 0 }));
    const ht = heartG(svg, 860, 120, 34), hl = P(svg, 'M836,104 Q740,60 664,62', { c: GOLD, w: 6, op: 0 }), lO = L(svg, 860, 190, '爱的次序', GOLD, 24);
    on(tl, [ch, dk, bk], tE - .4, .5); ca.show(tl, tE - .3); ca.breathe(tl, tE, tOr + 6); SHOW(tl, lC, t0 + .4);
    // 神的灵是一切真理的唯一源头（只画成光）
    on(tl, lt, tSp - .2, .8); SHOW(tl, lS, tSp + .6); ca.to(tl, tSp + .3, .5, { head: -10 }); ca.face(tl, tSp + .4, 'content');
    // 真理不管出现在哪里：光线照到四样东西上
    items.forEach((e, i) => { on(tl, e, tWh - .2 + i * .25, .4); drawOn(tl, rays[i], tWh + i * .25, .4); });
    // 不要拒绝、不要轻看：每一样都亮一下
    ca.nod(tl, tRj + .2, 2, 8); IT.forEach(([x, y], i) => sparkle(tl, svg, x, y - 10, tDe + .2 + i * .2, { r: 20 }));
    // 基督徒不用怕有好的文学，也不用怕学问
    ca.pose(tl, tFe, 'stand', .5); ca.pose(tl, tFe + .6, 'open', .5); ca.face(tl, tFe + .5, 'smile'); tl.to(items[0], { scale: 1.15, svgOrigin: '430 270', duration: .4, yoyo: true, repeat: 1 }, tFe + .8);
    tl.to(items[1], { scale: 1.15, svgOrigin: '560 300', duration: .4, yoyo: true, repeat: 1 }, tLe + .3);
    // 要小心的，是爱的次序：一颗心，最粗的一根线连到光上
    popIn(tl, ht, tCa + .1, .5); drawOn(tl, hl, tOr, .6); SHOW(tl, lO, tOr + .2); ca.pose(tl, tCa, 'relax', .5);
  };

  // ════════ 第九句（第二十句） ════════
  // ── 最后他说：左边一个孩子对着石板上的“1 + 1 = 2，2 + 2 = 4”打哈欠（最讨厌的口诀）；右边一个画框——木马肚子里探出几个士兵的头、
  //    特洛伊城烧起来；“亡妻的幽魂”不画，只画孩子吓得一哆嗦；最后他读得津津有味（心）
  A.sums19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSu = OPT(AT, s, 'sums', t0 + 1.4), tHa = OPT(AT, s, 'hate', tSu + 3.2), tHo = OPT(AT, s, 'horse', tHa + 2), tFi = OPT(AT, s, 'fire', tHo + 2.2), tGh = OPT(AT, s, 'ghost', tFi + 1.6), tYu = OPT(AT, s, 'yum', tGh + 1.6);
    ground(svg, 40, 960, GY, { a: .3 });
    const kid = person(svg, { x: 170, y: GY, h: 128, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, SIT); kid.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, kid, 170, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 200, 320, top, GY); hide(dk);
    const cb = chalkG(svg, 260, 150, ['1 + 1 = 2', '2 + 2 = 4'], { w: 200, h: 110, s: 28, hideText: true }), lH = L(svg, 260, 240, '最讨厌的口诀', BADL, 22);
    const fr = panelG(svg, 690, 210, 480, 320);
    const hs = horseG(svg, 600, 340, 1.1), heads = [0, 1, 2].map(i => { const c = mk('circle', { cx: 572 + i * 22, cy: 260, r: 7, fill: DARK, stroke: LIGHT, 'stroke-width': 1.8, opacity: 0 }, svg); return c; });
    const walls = mk('g', { opacity: 0 }, svg); P(walls, 'M760,340 L760,250 L780,250 L780,262 L800,262 L800,250 L820,250 L820,262 L840,262 L840,250 L860,250 L860,340 Z', { c: SAND, w: 2.6, fill: 'rgba(30,26,22,.6)' });
    const fire = fireG(svg, 810, 280, 6, 110, 70), cold = glow(svg, 690, 210, 200, { c0: '#9fb8d6', c1: '#5a6f8a', a: .35 });
    on(tl, [ch, dk, cb], tE - .4, .5); kid.show(tl, tE - .3); on(tl, fr, tE - .2, .5); kid.breathe(tl, tE, tYu + 6);
    // 一加一等于二，二加二等于四：最讨厌的口诀
    SHOW(tl, cb.ts[0], tSu + .2); SHOW(tl, cb.ts[1], tSu + 1.4); kid.face(tl, tHa, 'yawn'); kid.to(tl, tHa + .2, .5, { head: 22, lean: 8 }); zzz(tl, svg, 200, 200, tHa + .6, 2.4); SHOW(tl, lH, tHa + .2);
    // 可是木马肚子里藏着士兵
    on(tl, hs, tHo - .2, .5); heads.forEach((c, i) => popIn(tl, c, tHo + .8 + i * .25, .3)); kid.to(tl, tHo, .5, { head: -4, lean: 0 }); kid.face(tl, tHo + .2, 'wow'); kid.turn(tl, tHo + .2, 1);
    // 大火烧毁了特洛伊城
    on(tl, walls, tFi - .3, .4); on(tl, fire.g, tFi, .5); flicker(tl, fire, tFi, tYu + 5);
    // 亡妻的幽魂出来（不画）：画框一冷，孩子一哆嗦
    on(tl, cold, tGh, .5); tl.to(cold, { opacity: 0, duration: 1 }, tGh + 1.2); kid.shakeBody(tl, tGh + .2, .8, 1); kid.face(tl, tGh + .2, 'worry');
    // 这些我读得却津津有味
    kid.face(tl, tYu, 'happy'); kid.to(tl, tYu, .5, { lean: 10 }); hearts(tl, svg, 360, 220, tYu + .3, 3, { s: 11 });
  };

  // ── 跟我们小时候一样：左边孩子趴在桌上背乘法口诀（愁眉苦脸、冒汗）；右边孩子坐在地上看动画片（屏幕里一个球蹦来蹦去），
  //    一集接着一集（屏幕旁边一格一格的小框排出来），笑得前仰后合
  A.cartoon19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTa = OPT(AT, s, 'table', t0 + 1.4), tAg = OPT(AT, s, 'agony', tTa + 1.2), tTv = OPT(AT, s, 'tv', tAg + 1.2), tEp = OPT(AT, s, 'ep', tTv + 1);
    ground(svg, 40, 960, GY, { a: .3 });
    const k1 = person(svg, { x: 150, y: GY, h: 126, op: 0, kind: 'child', hair: true }); k1.pose(tl, 0, 'sit', .01, SIT); k1.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, k1, 150, GY, 1); hide(ch); const top = GY - k1.SH - 22, dk = desk(svg, 180, 320, top, GY); hide(dk);
    const tb = chalkG(svg, 250, 140, ['2 × 3 = 6', '3 × 3 = 9'], { w: 190, h: 100, s: 26 });
    const tv = tvG(svg, 760, 190, 240, 150), ball = mk('circle', { cx: 700, cy: 220, r: 14, fill: rgba(GOLD, .6), stroke: GOLD, 'stroke-width': 2 }, tv.scr);
    const k2 = person(svg, { x: 610, y: GY, h: 120, op: 0, kind: 'child', hair: true, f: 1 }); k2.pose(tl, 0, 'sitFloor', .01); k2.face(tl, 0, 'neutral', .01);
    const eps = [0, 1, 2, 3].map(i => mk('rect', { x: 900, y: 110 + i * 40, width: 44, height: 30, rx: 4, fill: 'rgba(159,198,255,.14)', stroke: COOL, 'stroke-width': 1.8, opacity: 0 }, svg));
    on(tl, [ch, dk, tb], tE - .4, .5); k1.show(tl, tE - .3); on(tl, tv.g, tE - .2, .5); k2.show(tl, tE - .2); [k1, k2].forEach(p => p.breathe(tl, tE, tEp + 6));
    // 背乘法口诀，要死要活
    k1.talk(tl, tTa, 1.2); k1.face(tl, tAg, 'cry'); k1.to(tl, tAg + .1, .5, { head: 24, lean: 10 }); k1.sweat(tl, tAg + .3, 1.6); k1.shakeBody(tl, tAg + .3, .8, .5);
    // 看动画片：屏幕亮了，一个球蹦来蹦去；孩子笑
    on(tl, tv.lit, tTv - .2, .4); tl.to(ball, { attr: { cy: 160 }, duration: .32, yoyo: true, repeat: 15, ease: 'sine.out' }, tTv); tl.to(ball, { attr: { cx: 820 }, duration: 2.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tTv);
    k2.face(tl, tTv + .3, 'laugh'); k2.shakeBody(tl, tTv + .6, 1, .4);
    // 一集接着一集
    eps.forEach((r, i) => tl.to(r, { opacity: 1, duration: .3 }, tEp + .2 + i * .4)); k2.face(tl, tEp + 1.6, 'happy');
  };

  // ── 不是在骂故事，是在问心被什么吸引：中间一颗心；左边真实的、有用的（石板、算盘）——心一靠近就打哈欠（无聊）；
  //    右边编出来的、刺激的（一卷闪闪发亮的故事）——心被吸过去（有滋味）
  A.drawn19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tAs = OPT(AT, s, 'ask', t0 + 1.8), tDu = OPT(AT, s, 'dull', tAs + 2.8), tFu = OPT(AT, s, 'fun', tDu + 3.4);
    const hg = mk('g', {}, svg), ht = heartG(hg, 500, 220, 60), hm = mover(hg, 0, 0);
    const sl = chalkG(svg, 190, 170, ['A B C'], { w: 130, h: 60, s: 24 }), ab = abacusG(svg, 190, 290, 1.2);
    const sc = scrollG(svg, 810, 220, 130, 82), lS = L(svg, 810, 330, '编出来的、刺激的', GOLD, 22), lD = L(svg, 190, 360, '真实的、有用的', SOFT, 22);
    const ok = at_(OK(svg, 860, 140, 40), 860, 124), qm = at_(QM(svg, 500, 120, 56), 500, 100);
    const pull = [0, 1, 2].map(i => P(svg, `M${600 + i * 30},${200 + i * 10} q12,-10 24,0`, { c: GOLD, w: 2.4, op: 0 }));
    on(tl, [sc], tE - .4, .6); on(tl, ht, tE - .3, .6); popIn(tl, ok, t0 + 1, .4);
    // 我的心，被什么吸引？
    popIn(tl, qm, tAs + 1.2, .4); tl.to(ht, { scale: 1.08, svgOrigin: '500 220', duration: .4, yoyo: true, repeat: 3 }, tAs + 1.3);
    // 真实的、有用的，我觉得无聊
    fadeOut(tl, [qm, ok], tDu - .2, .3); on(tl, [sl, ab], tDu, .5); SHOW(tl, lD, tDu + .3); hm.to(tl, tDu + .6, .8, { x: -80 }); zzz(tl, svg, 330, 160, tDu + 1.4, 2);
    hm.to(tl, tDu + 2.2, .6, { x: 0 });
    // 编出来的、刺激的，我觉得有滋味：心被吸过去
    sparkle(tl, svg, 810, 200, tFu + .2, { r: 30 }); SHOW(tl, lS, tFu + .3); pull.forEach((p, i) => drawOn(tl, p, tFu + .4 + i * .15, .3));
    hm.to(tl, tFu + .6, 1, { x: 150 }, 'back.out(1.6)'); hearts(tl, svg, 700, 170, tFu + 1.4, 3, { s: 10 });
  };

  // ── 口味可以被神改变：一个人坐在桌前，左手边一盘花花绿绿的糖（编出来的），右手边一块蜂巢（真实的）；他先伸手去拿糖；
  //    上面一团光照下来，他胸口亮了（神改变我们的口味）；他转向蜂巢，尝一口，眉开眼笑（比编出来的更甜）
  A.taste19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCh = OPT(AT, s, 'change', t0 + 1), tGo = OPT(AT, s, 'god', tCh + 1.6), tTa = OPT(AT, s, 'taste', tGo + 1.8), tSw = OPT(AT, s, 'sweet', tTa + 1.8);
    ground(svg, 100, 900, GY, { a: .3 });
    const man = person(svg, { x: 500, y: GY, h: 190, op: 0, hair: true, f: -1 }); man.pose(tl, 0, 'sit', .01, SIT); man.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, man, 500, GY, -1); hide(ch); const top = GY - man.SH - 22, dk = desk(svg, 240, 760, top, GY); hide(dk);
    const candy = mk('g', { opacity: 0 }, svg); mk('ellipse', { cx: 330, cy: top - 6, rx: 56, ry: 9, fill: 'rgba(217,201,168,.15)', stroke: SAND, 'stroke-width': 2 }, candy);
    [['#f0a0b0', 300], ['#9fd39a', 330], ['#c9d6ea', 360], ['#f3d38c', 316], ['#f0b4a0', 346]].forEach(([c, x], i) => { const y = top - 16 - (i > 2 ? 12 : 0);
      mk('ellipse', { cx: x, cy: y, rx: 10, ry: 7, fill: rgba(c, .7), stroke: c, 'stroke-width': 1.6 }, candy); P(candy, `M${x - 10},${y} l-7,-5 l0,10 Z M${x + 10},${y} l7,-5 l0,10 Z`, { c, w: 1.4 }); });
    const cm = combG(svg, 680, top - 30, 1.1), pl = mk('ellipse', { cx: 680, cy: top - 4, rx: 56, ry: 9, fill: 'rgba(217,201,168,.15)', stroke: SAND, 'stroke-width': 2, opacity: 0 }, svg);
    const lt = LT(svg, 500, 46, 36, 12), bm = beamG(svg, 500, 70, GY, 170, .12), [cx, cy] = man.chestAt(), hg = glow(svg, cx, cy, 26, { a: .95 });
    const lS = L(svg, 680, 150, '更甜', GOLD, 28);
    on(tl, [ch, dk, candy, pl], tE - .4, .5); on(tl, cm, tE - .3, .5); man.show(tl, tE - .3); man.breathe(tl, tE, tSw + 6);
    // 人的口味：他伸手去拿糖
    man.pose(tl, t0 + .2, { ...SIT, a1: 80, e1: 30 }, .5); man.face(tl, t0 + .3, 'happy');
    // 是可以被神改变的：一团光照下来，胸口亮了
    on(tl, lt, tCh, .6); on(tl, bm, tCh + .3, .8); on(tl, hg, tCh + 1, .6); man.pose(tl, tCh + .4, SIT, .5); man.face(tl, tCh + .6, 'wow');
    // 神能改变我们的口味：他转向蜂巢
    man.turn(tl, tGo + .4, 1); man.face(tl, tGo + .8, 'look');
    // 叫我们尝到真实的东西：尝一口
    man.pose(tl, tTa, { ...SIT, a1: 80, e1: 30 }, .4); man.pose(tl, tTa + .6, { ...SIT, a1: 40, e1: 150, head: -4 }, .5);
    tl.fromTo(cm.drip, { y: 0 }, { y: 18, duration: .8, ease: 'power2.in', immediateRender: false }, tTa + .4);
    // 比编出来的更甜
    man.face(tl, tSw, 'happy'); hearts(tl, svg, 620, 170, tSw + .3, 3, { s: 11 }); SHOW(tl, lS, tSw + .2); sparkle(tl, svg, 680, top - 40, tSw + .5, { r: 26 });
    tl.to(candy, { opacity: .45, duration: .8 }, tSw + .6);
  };

  // ════════ 收尾 ════════
  // ── 留一个问题：一个人坐在桌边，窗外有月亮；他托着下巴想；左边想的气泡里是一盘糖（有滋味的），右边想的气泡里是一块面包和一本圣经（真正有益的）；
  //    中间一个“=？”（是同一样吗）
  A.ask19b = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMi = OPT(AT, s, 'mine', t0 + 1.4), tTa = OPT(AT, s, 'tasty', tMi + 1.6), tGd = OPT(AT, s, 'good', tTa + 1.6), tSa = OPT(AT, s, 'same', tGd + 1.8);
    ground(svg, 100, 900, GY, { a: .3 });
    const win = winMoon(svg, 820, 250, 130, 110);
    const man = person(svg, { x: 470, y: GY, h: 180, op: 0, hair: true }); man.pose(tl, 0, 'sit', .01, SIT); man.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, man, 470, GY, 1); hide(ch); const top = GY - man.SH - 24, dk = desk(svg, 500, 660, top, GY); hide(dk);
    const b1 = bubble(svg, 250, 110, 200, 110, 420, 200, { kind: 'think', c: SOFT }), b2 = bubble(svg, 700, 100, 200, 110, 520, 190, { kind: 'think', c: GOLD });
    [['#f0a0b0', 220], ['#9fd39a', 250], ['#c9d6ea', 280]].forEach(([c, x]) => { mk('ellipse', { cx: x, cy: 112, rx: 12, ry: 8, fill: rgba(c, .7), stroke: c, 'stroke-width': 1.6 }, b1.inner); P(b1.inner, `M${x - 12},112 l-7,-5 l0,10 Z M${x + 12},112 l7,-5 l0,10 Z`, { c, w: 1.4 }); });
    gsap.set(breadOf(b2.inner, 666, 108), { opacity: 1 }); gsap.set(bibleG(b2.inner, 736, 108, .42, { op: 1 }), { opacity: 1 });
    const eq = text(svg, 475, 120, '=？', { s: 54, c: LIGHT, font: 'Noto Serif SC', wt: 700 }); gsap.set(eq, { opacity: 0 });
    on(tl, [win, ch, dk], tE - .4, .6); man.show(tl, tE - .3); man.breathe(tl, tE, tSa + 6);
    man.pose(tl, tMi, { a1: 28, e1: 142, a2: 30, e2: 70, head: 6 }, .6); man.face(tl, tMi + .2, 'look');
    POP(tl, b1, tTa + .2, .5); POP(tl, b2, tGd + .3, .5);
    tl.fromTo(eq, { opacity: 0, scale: .5, svgOrigin: '475 104' }, { opacity: 1, scale: 1, svgOrigin: '475 104', duration: .5, ease: 'back.out(2)', immediateRender: false }, tSa + .1); man.face(tl, tSa + .4, 'worry');
  };
  // 一块面包（想的气泡里用）
  function breadOf(par, x, y) { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 26},${y + 10} Q${x - 30},${y - 12} ${x},${y - 14} Q${x + 30},${y - 12} ${x + 26},${y + 10} Z`, fill: 'rgba(217,170,110,.35)', stroke: '#e3b57a', 'stroke-width': 2.2 }, g);
    P(g, `M${x - 12},${y - 6} l5,9 M${x},${y - 8} l5,9 M${x + 12},${y - 6} l5,9`, { c: '#e3b57a', w: 1.6 }); return g; }

  // ── 下一讲（第十四章）：四格——孩子皱眉看着希腊文的石板（问号）；奶妈逗着孩子笑，孩子学拉丁文（心）；老师拿着棍子瞪着孩子，孩子吓得发抖（希腊文）；
  //    孩子自己好奇地翻书（自由的好奇心）——旁边一把戒尺，上面一点光（神的律法，连戒尺也用）
  A.next19 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tWh = OPT(AT, s, 'why', t0 + 2.4), tLa = OPT(AT, s, 'latin', tWh + 2.6), tGr = OPT(AT, s, 'greek', tLa + 3.2), tFr = OPT(AT, s, 'free', tGr + 2.4), tRu = OPT(AT, s, 'ruler', tFr + 6);
    const X0 = [133, 378, 622, 867], GY = 372, ps = X0.map(x => panelG(svg, x, 212, 226, 330));
    // 第一格：讨厌希腊文
    const k1 = person(svg, { x: X0[0] - 40, y: GY, h: 110, op: 0, kind: 'child', hair: true }); k1.face(tl, 0, 'frown', .01);
    const g1 = chalkG(svg, X0[0] + 40, 200, ['Α Β Γ'], { w: 100, h: 50, s: 22 }), q1 = at_(QM(svg, X0[0] - 30, 140, 40), X0[0] - 30, 126);
    // 第二格：奶妈的笑声
    const nu = person(svg, { x: X0[1] + 40, y: GY, h: 160, op: 0, dress: true, veil: '#d9c9a8', f: -1 }); nu.face(tl, 0, 'smile', .01);
    const k2 = person(svg, { x: X0[1] - 40, y: GY, h: 96, op: 0, kind: 'child', hair: true }); k2.face(tl, 0, 'happy', .01);
    const l2 = L(svg, X0[1], 92, '拉丁文：笑声里', GOLD, 20);
    // 第三格：老师的威吓
    const te = person(svg, { x: X0[2] + 50, y: GY, h: 170, op: 0, f: -1, beard: true }); te.face(tl, 0, 'angry', .01); const rod = rodG(te.root, 90); te.hold(rod, 1, 0, 0, -30, 1); hide(rod);
    const k3 = person(svg, { x: X0[2] - 50, y: GY, h: 100, op: 0, kind: 'child', hair: true }); k3.face(tl, 0, 'worry', .01);
    const l3 = L(svg, X0[2], 92, '希腊文：威吓中', BADL, 20);
    // 第四格：自由的好奇心；连戒尺也用
    const k4 = person(svg, { x: X0[3] - 40, y: GY, h: 104, op: 0, kind: 'child', hair: true }); k4.pose(tl, 0, READ, .01); k4.face(tl, 0, 'happy', .01); const b4 = bookH(k4.root, .36); gsap.set(b4, { opacity: 1 }); k4.hold(b4, 1, 6, -6);
    const rl = mk('g', { opacity: 0, transform: `rotate(-30 ${X0[3] + 40} 230)` }, svg); mk('rect', { x: X0[3] + 4, y: 224, width: 80, height: 12, rx: 2, fill: 'rgba(191,174,146,.55)', stroke: WOOD, 'stroke-width': 2 }, rl);
    const lt = LT(svg, X0[3] + 40, 130, 26, 10), l4 = L(svg, X0[3], 92, '连戒尺也用', GOLD, 20);
    on(tl, ps[0], tE - .4, .5); on(tl, g1, tE - .3, .5); k1.show(tl, tE - .3); k1.breathe(tl, tE, tRu + 8);
    // 我为什么讨厌希腊文？
    k1.pose(tl, tWh, { a1: 60, e1: 10 }, .4); popIn(tl, q1, tWh + .4, .4);
    // 拉丁文，是在他奶妈的笑声里学会的
    on(tl, ps[1], tLa - .5, .5); nu.show(tl, tLa - .3); k2.show(tl, tLa - .2); [nu, k2].forEach(p => p.breathe(tl, tLa, tRu + 8));
    nu.talk(tl, tLa + .4, 1.8, 'talkh', 'laugh'); k2.face(tl, tLa + .6, 'laugh'); k2.hop(tl, tLa + .8, 10, 2); hearts(tl, svg, X0[1], 150, tLa + 1, 3, { s: 9 }); SHOW(tl, l2, tLa + .3);
    // 希腊文，是在老师的威吓中学会的
    on(tl, ps[2], tGr - .5, .5); te.show(tl, tGr - .4); k3.show(tl, tGr - .3); on(tl, rod, tGr - .3, .3); [te, k3].forEach(p => p.breathe(tl, tGr, tRu + 8));
    te.pose(tl, tGr + .2, { a1: 150, e1: 20 }, .4); k3.shakeBody(tl, tGr + .4, 1.2, .8); k3.face(tl, tGr + .4, 'cry'); SHOW(tl, l3, tGr + .3);
    // 识字出于自由的好奇心
    on(tl, ps[3], tFr - .5, .5); k4.show(tl, tFr - .3); k4.breathe(tl, tFr, tRu + 8); sparkle(tl, svg, X0[3] - 20, 250, tFr + .5, { r: 20 });
    // 可是神的律法，连戒尺也用
    on(tl, rl, tRu - .2, .5); on(tl, lt, tRu, .6); SHOW(tl, l4, tRu + .3);
  };

  window.FIG21H = { clipG, curtainG, netG, pillG, combG, glassG, hallG, letterG, diplomaG, plateG, jargonG, emptyG, rockG, rulerH, slateH, LT, linkP, breadOf };
})();
