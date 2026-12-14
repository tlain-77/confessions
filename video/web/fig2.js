// 第二讲（视频02：奥古斯丁这个人，和他为什么这样写）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13/16/17/20/22.js、fig7.js（FIG7H）和 fig3.js（FIG3H）的画法；
// 挂到 window.ANIMS 上，self2a_ax.js / self2b_ax.js 里的旁白卡用 { anim: '名字', s: {at, 各步的时刻…} }（aside.js）。
// 神只画成光。例子都是真实的事：奥古斯丁自己在《忏悔录》里写下的事、日常生活里的事。
// 字（小标签、卡片上的话）都等说到的时候才出来。
(function () {
  const { mk, text } = window.AH;
  const { person, ground, bubble, POP, UNPOP, sparkle, base, OPT, desk, chair, house, zzz, hearts, haha } = window.FIG;
  const { fadeOut, crown, heartG, X, OK } = window.FIG13H;
  const { tEnter, P, on } = window.FIG16H;
  const { coinG, held, calendarG, openBookG } = window.FIG17H;
  const { L, bookH, SIT, READ } = window.FIG20H;
  const { pigG, troughG, fenceG, magH } = window.FIG22H;
  const { drawOn, bub, qm, xx, ok, glowW, pulse, jagP } = window.FIG7H;
  const { starD, stamp, popC, stampIn, IC, chip, treeG, crossX, drawX, arrowG } = window.FIG3H;
  const A = window.ANIMS;
  const GOLDT = '#f3d38c', SOFTT = '#cdbfa3', COOLT = '#b9c6da', REDT = '#e0685a', INKT = '#e8dcc4', PEARC = '#d8c860';

  // ── 小零件 ──
  // 梨（中心 x, y，大小 r）：上窄下圆，一根梗、一片叶
  const pearD = (x, y, r) => `M${x},${y - r * 1.2} C${x + r * .42},${y - r * 1.18} ${x + r * .34},${y - r * .42} ${x + r * .72},${y + r * .06} C${x + r * 1.08},${y + r * .56} ${x + r * .68},${y + r * 1.02} ${x},${y + r * 1.02} C${x - r * .68},${y + r * 1.02} ${x - r * 1.08},${y + r * .56} ${x - r * .72},${y + r * .06} C${x - r * .34},${y - r * .42} ${x - r * .42},${y - r * 1.18} ${x},${y - r * 1.2} Z`;
  const pearG = (par, x, y, r = 12, o = {}) => { const g = mk('g', { opacity: o.op ?? 0 }, par), b = mk('g', {}, g);
    mk('path', { d: pearD(x, y, r), fill: o.fill || 'rgba(206,190,92,.5)', stroke: o.c || PEARC, 'stroke-width': o.w || 1.8, 'stroke-linejoin': 'round' }, b);
    P(b, `M${x},${y - r * 1.15} q${r * .08},${-r * .4} ${r * .3},${-r * .55}`, { c: '#a08868', w: Math.max(1.4, r * .14) });
    mk('ellipse', { cx: x + r * .5, cy: y - r * 1.5, rx: r * .4, ry: r * .17, transform: `rotate(-28 ${x + r * .5} ${y - r * 1.5})`, fill: 'rgba(143,191,138,.55)', stroke: '#8fbf8a', 'stroke-width': 1.1 }, b);
    g._b = b; g._x = x; g._y = y; g._r = r; g._o = `${x} ${y}`; return g; };
  // 咬一口：换成一只右边被咬掉 n 口的梨（遮罩挖掉，缺口边上露一圈浅色的果肉）
  const bite = (tl, g, t, n = 1, side = 1) => { const svg = g.ownerSVGElement, { _x: x, _y: y, _r: r } = g, id = 'pb' + (window.__pb = (window.__pb || 0) + 1);
    const m = mk('mask', { id, maskUnits: 'userSpaceOnUse', x: x - r * 3, y: y - r * 3, width: r * 6, height: r * 6 }, svg);
    mk('rect', { x: x - r * 3, y: y - r * 3, width: r * 6, height: r * 6, fill: '#fff' }, m);
    const B = [[.9 * side, -.3, .42], [.98 * side, .36, .4]].slice(0, n); B.forEach(([dx, dy, k]) => mk('circle', { cx: x + dx * r, cy: y + dy * r, r: k * r, fill: '#000' }, m));
    const cp = mk('clipPath', { id: id + 'c' }, svg); mk('path', { d: pearD(x, y, r) }, cp);
    const v = mk('g', { opacity: 0 }, g), body = g._b.cloneNode(true); body.setAttribute('mask', `url(#${id})`); v.appendChild(body);
    const fl = mk('g', { 'clip-path': `url(#${id}c)` }, v);
    B.forEach(([dx, dy, k]) => mk('circle', { cx: x + dx * r, cy: y + dy * r, r: k * r + 1.6, fill: 'none', stroke: 'rgba(250,240,205,.85)', 'stroke-width': 2.6 }, fl));
    tl.set(g._cur || g._b, { opacity: 0 }, t); tl.set(v, { opacity: 1 }, t); g._cur = v; return v; };
  // 夜空：月牙 + 几颗星（twinkle 让星星一闪一闪）
  const nightG = (par, mx, my) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${mx},${my - 22} A22,22 0 1 0 ${mx},${my + 22} A17,17 0 1 1 ${mx},${my - 22} Z`, fill: 'rgba(255,236,190,.55)', stroke: '#ffe7b0', 'stroke-width': 1.8 }, g);
    g._st = [[230, 44], [340, 98], [470, 36], [570, 104], [900, 40], [968, 112], [52, 150], [640, 56]].map(([x, y], i) => mk('path', { d: starD(x, y, i % 3 ? 4 : 6), fill: '#f2e6c4', opacity: .75 }, g)); return g; };
  const twinkle = (tl, g, t0, t1) => g._st.forEach((s, i) => { const d = .8 + (i % 3) * .3, n = Math.max(1, Math.floor((t1 - t0) / d) - 1); tl.to(s, { opacity: .2, duration: d, yoyo: true, repeat: n, ease: 'sine.inOut' }, t0 + i * .21); });
  // 石墙（x0–x1，墙顶 top，地面 gy）：涂实，挡住墙后面的东西
  const wallG = (par, x0, x1, top, gy) => { const g = mk('g', { opacity: 0 }, par), rh = (gy - top) / 4;
    mk('rect', { x: x0, y: top, width: x1 - x0, height: gy - top, fill: 'rgb(44,40,36)', stroke: '#a89878', 'stroke-width': 2.6 }, g);
    let d = ''; for (let i = 1; i < 4; i++) d += `M${x0},${top + i * rh} L${x1},${top + i * rh} `;
    for (let i = 0; i < 4; i++) for (let x = x0 + (i % 2 ? 30 : 60); x < x1 - 8; x += 60) d += `M${x},${top + i * rh} L${x},${top + (i + 1) * rh} `;
    P(g, d, { c: 'rgba(168,152,120,.42)', w: 1.6 });
    mk('rect', { x: x0 - 6, y: top - 9, width: x1 - x0 + 12, height: 10, rx: 2, fill: 'rgb(56,50,44)', stroke: '#a89878', 'stroke-width': 2 }, g); return g; };
  // 墙那边的梨树：树（fig3 的 treeG）+ 一树的梨；返回 { g, pears }
  const PEARS = [[-78, -160], [-62, -196], [-40, -150], [0, -168], [44, -160], [74, -178], [-24, -206], [22, -222]];
  const pearTree = (par, x, gy, s = 1.1) => { const g = treeG(par, x, gy, s), pears = PEARS.map(([dx, dy]) => pearG(g, x + dx * s, gy + dy * s, 9, { op: 1 })); return { g, pears }; };
  // 一个往上的台阶（左下角 x0, y0 起，n 级，每级宽 w、高 h）
  const stairsG = (par, x0, y0, n, w, h, c = SOFTT) => { let d = `M${x0 - 30},${y0} L${x0},${y0}`; for (let i = 0; i < n; i++) d += ` l0,${-h} l${w},0`; return P(par, d, { c, w: 3, op: 0 }); };
  // 罐子（底边中心 x、地面 gy）：里面一堆钱
  const jarG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 16},${gy - 50} L${x + 16},${gy - 50} L${x + 14},${gy - 42} Q${x + 30},${gy - 30} ${x + 24},${gy - 8} Q${x + 20},${gy} ${x},${gy} Q${x - 20},${gy} ${x - 24},${gy - 8} Q${x - 30},${gy - 30} ${x - 14},${gy - 42} Z`, fill: 'rgba(160,120,90,.3)', stroke: '#c8a080', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
    const cs = mk('g', {}, g); [[-9, -10], [6, -10], [-2, -20], [10, -22], [-12, -22]].forEach(([dx, dy]) => gsap.set(coinG(cs, x + dx, gy + dy, 6), { opacity: 1 })); g._cs = cs; g._o = `${x} ${gy}`; return g; };
  // 一枚钱从 (x0, y0) 抛到 (x1, y1)（拱起 hgt）
  const toss = (tl, par, x0, y0, x1, y1, t, d = .6, hgt = 60, r = 7) => { const c = coinG(par, x0, y0, r);
    tl.set(c, { opacity: 1 }, t); tl.to(c, { x: x1 - x0, duration: d, ease: 'none' }, t);
    tl.to(c, { y: Math.min(0, y1 - y0) - hgt, duration: d * .45, ease: 'sine.out' }, t); tl.to(c, { y: y1 - y0, duration: d * .55, ease: 'sine.in' }, t + d * .45);
    tl.set(c, { opacity: 0 }, t + d + .02); return c; };
  // 把一个东西（已经画好、opacity 0）从 (0,0) 抛到 (dx, dy)
  const lob = (tl, g, t, dx, dy, d = .6, hgt = 60, keep = false) => { tl.set(g, { opacity: 1 }, t); tl.to(g, { x: dx, duration: d, ease: 'none' }, t);
    tl.to(g, { y: Math.min(0, dy) - hgt, duration: d * .45, ease: 'sine.out' }, t); tl.to(g, { y: dy, duration: d * .55, ease: 'sine.in' }, t + d * .45);
    if (!keep) tl.to(g, { opacity: 0, duration: .2 }, t + d); };
  // 鼎（底中心 x、底 gy）：三条腿、两只耳、一圈纹饰
  const dingG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par), C = '#c9a86a', top = gy - 150 * s;
    P(g, `M${x - 48 * s},${gy - 60 * s} L${x - 58 * s},${gy} M${x + 48 * s},${gy - 60 * s} L${x + 58 * s},${gy} M${x},${gy - 56 * s} L${x},${gy - 2}`, { c: C, w: 7 * s });
    mk('path', { d: `M${x - 74 * s},${top + 30 * s} L${x + 74 * s},${top + 30 * s} Q${x + 72 * s},${gy - 60 * s} ${x},${gy - 54 * s} Q${x - 72 * s},${gy - 60 * s} ${x - 74 * s},${top + 30 * s} Z`, fill: 'rgba(120,96,60,.55)', stroke: C, 'stroke-width': 3.4, 'stroke-linejoin': 'round' }, g);
    mk('rect', { x: x - 82 * s, y: top + 21 * s, width: 164 * s, height: 11 * s, rx: 3, fill: 'rgba(150,120,70,.6)', stroke: C, 'stroke-width': 2.6 }, g);
    P(g, `M${x - 58 * s},${top + 21 * s} L${x - 58 * s},${top} L${x - 36 * s},${top} L${x - 36 * s},${top + 21 * s} M${x + 36 * s},${top + 21 * s} L${x + 36 * s},${top} L${x + 58 * s},${top} L${x + 58 * s},${top + 21 * s}`, { c: C, w: 4.4 * s });
    let d = `M${x - 62 * s},${top + 50 * s} L${x + 62 * s},${top + 50 * s}`; for (let i = -3; i < 3; i++) d += ` M${x + i * 18 * s},${top + 64 * s} q${4.5 * s},${-9 * s} ${9 * s},0 q${4.5 * s},${9 * s} ${9 * s},0`;
    P(g, d, { c: 'rgba(201,168,106,.6)', w: 2 }); g._o = `${x} ${top + 60 * s}`; return g; };
  // 隔离的绳子：两根立柱 + 一根垂下来的红绳
  const ropeBar = (par, x0, x1, gy, h = 60) => { const g = mk('g', { opacity: 0 }, par);
    [x0, x1].forEach(x => { mk('rect', { x: x - 4, y: gy - h, width: 8, height: h, rx: 2, fill: 'rgba(201,168,106,.45)', stroke: '#c9a86a', 'stroke-width': 1.8 }, g); mk('circle', { cx: x, cy: gy - h - 5, r: 6, fill: 'rgba(201,168,106,.6)', stroke: '#c9a86a', 'stroke-width': 1.6 }, g); });
    P(g, `M${x0},${gy - h + 6} Q${(x0 + x1) / 2},${gy - h + 36} ${x1},${gy - h + 6}`, { c: '#c0504a', w: 4 }); return g; };
  // 一只手掌（中心 x, y）
  const palm = (g, x, y, c, k = 1) => P(g, `M${x - 9 * k},${y + 12 * k} L${x - 9 * k},${y - 2 * k} M${x - 9 * k},${y - 2 * k} L${x - 9 * k},${y - 13 * k} M${x - 3 * k},${y - 2 * k} L${x - 3 * k},${y - 17 * k} M${x + 3 * k},${y - 2 * k} L${x + 3 * k},${y - 17 * k} M${x + 9 * k},${y - 1 * k} L${x + 9 * k},${y - 13 * k} M${x - 9 * k},${y + 4 * k} L${x - 16 * k},${y - 4 * k} M${x - 9 * k},${y + 12 * k} Q${x},${y + 18 * k} ${x + 9 * k},${y + 12 * k} L${x + 9 * k},${y - 1 * k}`, { c, w: 3 * k });
  // 告示牌（牌子中心 x, y；立柱到地面 gy）：一只被划掉的手 + 一行字
  const signG = (par, x, y, gy, t) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x},${y + 34} L${x},${gy}`, { c: '#a89878', w: 5 });
    mk('rect', { x: x - 104, y: y - 40, width: 208, height: 80, rx: 6, fill: 'rgba(236,228,206,.92)', stroke: '#a89878', 'stroke-width': 2.4 }, g);
    palm(g, x - 66, y - 2, '#6a5a48', .9); mk('circle', { cx: x - 66, cy: y - 2, r: 24, fill: 'none', stroke: REDT, 'stroke-width': 4 }, g); P(g, `M${x - 83},${y - 19} L${x - 49},${y + 15}`, { c: REDT, w: 4 });
    text(g, x + 30, y + 9, t, { s: 24, c: '#7a2e26', font: 'Noto Serif SC', wt: 700, ls: '0.04em' }); g._o = `${x} ${y}`; return g; };
  // 禁止通行的圆牌（中心 x, y；立柱到地面 gy）
  const noG = (par, x, y, gy, r = 34) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x},${y + r} L${x},${gy}`, { c: '#a89878', w: 5 });
    mk('circle', { cx: x, cy: y, r, fill: 'rgba(224,104,90,.85)', stroke: '#f2d0c8', 'stroke-width': 3 }, g);
    mk('rect', { x: x - r * .64, y: y - r * .16, width: r * 1.28, height: r * .32, rx: 3, fill: '#f6ece0' }, g); g._o = `${x} ${y}`; return g; };
  const EAT = { a1: 70, e1: 135, head: 4 };   // 把手里的东西送到嘴边
  const think = (svg, x, y, w, h, tx, ty) => bubble(svg, x, y, w, h, tx, ty, { kind: 'think', c: COOLT });

  // ════════ 小镇做题家：全家的指望都在他身上；钱断了，停学在家 ════════
  // ── 左：小镇的家，门口一张书桌，十五六岁的奥古斯丁埋头做题（卷子越堆越高）；右上三级台阶：律师 → 当官 → 出人头地。
  //    他爸到处凑钱：到邻居家门口鞠躬，一枚枚钱飞进桌边的罐子；16 岁那年罐子见底、裂开——钱断了。
  //    书合上，日历翻过一年：停学在家；一个聪明、精力旺盛的男孩蹦来蹦去，日历又翻过一年，闷坐在门口——会出什么事？
  //    他朝右边看：墙那边一棵梨树（下一张卡接着用同一棵树）
  A.town2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLa = OPT(AT, s, 'law', t0 + 1.4), tOf = OPT(AT, s, 'off', tLa + .7), tRi = OPT(AT, s, 'rise', tOf + .8), tEx = OPT(AT, s, 'exam', tRi + 2.2),
      tDa = OPT(AT, s, 'dad', tEx + 1.7), tCo = OPT(AT, s, 'coins', tDa + 1.8), tSx = OPT(AT, s, 'age', tCo + 2), tCu = OPT(AT, s, 'cut', tSx + 1.1), tSt = OPT(AT, s, 'stop', tCu + 1),
      tHo = OPT(AT, s, 'home', tSt + 1.8), tBo = OPT(AT, s, 'boy', tHo + 1.7), tSm = OPT(AT, s, 'smart', tBo + 2), tEn = OPT(AT, s, 'energy', tSm + .5), tId = OPT(AT, s, 'idle', tEn + .9),
      tWh = OPT(AT, s, 'what', tId + 1.3), tGu = OPT(AT, s, 'guess', tWh + 1), END = tGu + 2;
    ground(svg, 40, 960, GY, { a: .3 });
    // 家
    const HS = house(svg, 120, GY, 170, 104, { op: 0 });
    mk('rect', { x: 92, y: GY - 62, width: 30, height: 62, rx: 2, fill: 'rgba(242,211,140,.08)', stroke: '#d9c9a8', 'stroke-width': 2 }, HS.g);
    mk('rect', { x: 140, y: GY - 76, width: 34, height: 28, rx: 2, fill: 'rgba(255,214,140,.2)', stroke: '#d9c9a8', 'stroke-width': 2 }, HS.g);
    // 书桌、椅子、卷子、书
    const boy = person(svg, { x: 290, y: GY, h: 150, op: 0 }); boy.pose(tl, 0, 'sit', .01, SIT); boy.face(tl, 0, 'neutral', .01);
    const top = GY - boy.SH - boy.H * .16, ch = chair(svg, boy, 290, GY, 1), dk = desk(svg, 330, 450, top, GY); gsap.set([ch, dk], { opacity: 0 }); svg.appendChild(boy.outer);
    const papers = [0, 1, 2, 3, 4, 5].map(i => mk('rect', { x: 404 + (i % 2) * 3, y: top - 5 - i * 5, width: 40, height: 4.5, rx: 1, fill: 'rgba(246,239,224,.75)', stroke: '#e8dcc4', 'stroke-width': .8, opacity: 0 }, svg));
    const bkO = mk('g', { opacity: 0 }, svg); mk('path', { d: `M370,${top - 3} L352,${top - 11} L352,${top - 1} L370,${top + 1} L388,${top - 1} L388,${top - 11} Z`, fill: 'rgba(246,239,224,.2)', stroke: '#f6e7c4', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, bkO);
    const bkC = mk('rect', { x: 356, y: top - 7, width: 28, height: 6, rx: 1.5, fill: 'rgba(160,136,104,.5)', stroke: '#c8b090', 'stroke-width': 1.6, opacity: 0 }, svg);
    // 台阶：律师 → 当官 → 出人头地
    const stp = stairsG(svg, 600, GY - 8, 3, 112, 62);
    const cL = chip(svg, 656, GY - 98, '律师', { icon: IC.case, c: SOFTT }), cO = chip(svg, 768, GY - 160, '当官', { c: SOFTT }), cR = chip(svg, 872, GY - 230, '出人头地', { icon: IC.star, c: GOLDT });
    const lEx = chip(svg, 290, 104, '小镇做题家', { icon: IC.book, c: GOLDT, s: 22 });
    // 他爸、邻居家、罐子
    const dad = person(svg, { x: 640, y: GY, h: 172, beard: true, f: -1, op: 0 }); dad.face(tl, 0, 'neutral', .01);
    const NB = house(svg, 880, GY, 150, 96, { op: 0 }); mk('rect', { x: 846, y: GY - 58, width: 28, height: 58, rx: 2, fill: 'rgba(242,211,140,.08)', stroke: '#d9c9a8', 'stroke-width': 2 }, NB.g);
    const jar = jarG(svg, 520, GY), jCr = jagP(svg, 510, GY - 44, 528, GY - 8, REDT);
    const l16 = L(svg, 470, 150, '16 岁', GOLDT, 26), lCu = L(svg, 560, 206, '钱断了', REDT, 26);
    // 日历
    const cal = calendarG(svg, 700, 132, 2), lSt = L(svg, 700, 214, '停学一年', SOFTT, 22), lId = L(svg, 700, 214, '又闲了一年', SOFTT, 22), lEn = L(svg, 330, 120, '精力旺盛', GOLDT, 24);
    const q = qm(svg, 236, 150, 48);
    // 墙那边的梨树
    const far = mk('g', { opacity: 0 }, svg), PT = pearTree(far, 800, GY, 1); gsap.set(PT.g, { opacity: 1 }); gsap.set(wallG(far, 660, 990, GY - 92, GY), { opacity: 1 });

    // 全家的指望：埋头做题，台阶一级一级
    on(tl, [HS.g, ch, dk], tE, .6); boy.show(tl, tE, .6); on(tl, bkO, tE + .2, .4);
    boy.gesture(tl, tE + .5, tEx - tE + 1, .25, 3);
    papers.forEach((p, i) => tl.fromTo(p, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: .25, immediateRender: false }, t0 + .4 + i * ((tEx + .6 - t0) / 6)));
    drawOn(tl, stp, t0 + .2, 1);
    POP(tl, cL, tLa); POP(tl, cO, tOf); POP(tl, cR, tRi); sparkle(tl, svg, 900, GY - 262, tRi + .3, { r: 28 });
    POP(tl, lEx, tEx + .1); boy.breathe(tl, tE, END);
    // 他爸到处凑钱
    tl.to([stp, cL, cO, cR], { opacity: 0, duration: .5 }, tDa - .3); fadeOut(tl, lEx, tDa - .3, .4);
    dad.show(tl, tDa, .6); dad.walk(tl, tDa, 600, .9, { stride: 50 }); on(tl, jar, tDa + .3, .4); on(tl, NB.g, tDa + .5, .6); dad.breathe(tl, tDa, END);
    dad.turn(tl, tCo - .1, 1); dad.walk(tl, tCo + .1, 780, 1, { stride: 60 }); dad.pose(tl, tCo + 1.15, 'bow', .4); dad.pose(tl, tCo + 2.2, 'stand', .4);
    toss(tl, svg, 846, GY - 40, 520, GY - 34, tCo + 1.4, .7, 50); toss(tl, svg, 846, GY - 40, 516, GY - 34, tCo + 1.9, .7, 60);
    on(tl, l16, tSx + .2, .4);
    // 钱断了：罐子见底、裂开；他爸摊手
    tl.to(jar, { rotation: 4, svgOrigin: jar._o, duration: .08, yoyo: true, repeat: 5 }, tCu); tl.to(jar._cs, { opacity: 0, duration: .35 }, tCu + .1); drawOn(tl, jCr, tCu + .2, .25);
    on(tl, lCu, tCu + .3, .4); dad.turn(tl, tCu, -1); dad.pose(tl, tCu + .2, 'shrug', .4); dad.face(tl, tCu + .2, 'worry'); boy.face(tl, tCu + .4, 'sad');
    // 停学一年
    tl.to([dad.outer, NB.g, jar, jCr, l16, lCu], { opacity: 0, duration: .5 }, tSt - .1);
    tl.set(bkO, { opacity: 0 }, tSt + .2); tl.set(bkC, { opacity: 1 }, tSt + .2);
    POP(tl, cal.g, tSt + .3); on(tl, lSt, tSt + .5, .4);
    // 在家呆着：站起来，走到家门口
    boy.pose(tl, tHo, 'stand', .5); boy.walk(tl, tHo + .4, 232, 1, { stride: 46 }); tl.to([ch, dk, bkC, ...papers], { opacity: 0, duration: .6 }, tHo + .3);
    // 聪明、精力旺盛
    boy.face(tl, tBo, 'smile'); sparkle(tl, svg, 252, GY - 168, tSm, { r: 22 });
    on(tl, lEn, tEn, .4); boy.pose(tl, tEn, 'up', .35); boy.face(tl, tEn, 'laugh'); boy.hop(tl, tEn + .1, 16, 2, .2);
    // 又闲了一年
    cal.pages.slice(0, 1).forEach(pg => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .3, ease: 'power2.in' }, tId + .2));
    fadeOut(tl, lSt, tId + .1, .3); on(tl, lId, tId + .4, .4); fadeOut(tl, lEn, tId, .4);
    boy.pose(tl, tId + .3, 'sitFloor', .6, { a1: 30, e1: 150, head: 10 }); boy.face(tl, tId + .5, 'tired');
    // 会出什么事？——他朝墙那边看
    POP(tl, q, tWh + .1); boy.face(tl, tWh + .3, 'look');
    tl.to([cal.g, lId], { opacity: 0, duration: .5 }, tGu - .3); on(tl, far, tGu, .9); UNPOP(tl, q, tGu + .6); boy.to(tl, tGu + .3, .5, { head: -14 });
  };

  // ════════ 半夜偷梨：梨不好吃、家里有更好的；咬两口，剩下的喂猪 ════════
  // ── 夜里（月牙、星星），墙那边邻居家的梨树。三个半大的孩子猫着腰溜过来；高个子踮脚去够，摇一摇，梨掉下来。
  //    “就这事儿：偷梨”（盖章）。他咬一口——不好吃（《忏悔录》2.4.9）；想的云里：家里有更好的梨。
  //    又咬了一口，就扔了：左边猪圈里的猪拱着吃
  A.pears2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNi = OPT(AT, s, 'night', t0 + 2.6), tSt = OPT(AT, s, 'steal', tNi + 2.8), tBa = OPT(AT, s, 'bad', tSt + 2.3), tSa = OPT(AT, s, 'said', tBa + 1.1),
      tBe = OPT(AT, s, 'better', tSa + 1.2), tBi = OPT(AT, s, 'bite2', tBe + 3.4), tPi = OPT(AT, s, 'pigs', tBi + .8), END = tPi + 2.4;
    ground(svg, 20, 980, GY, { a: .3 });
    const sky = nightG(svg, 110, 72), PT = pearTree(svg, 800, GY, 1), wall = wallG(svg, 660, 990, GY - 92, GY);
    // 掉下来的梨（画在墙前面）
    const FALL = [[0, 652, 506], [1, 640, 426], [2, 664, 600]].map(([i, x1, x2]) => { const [dx, dy] = PEARS[i], x = 800 + dx, y = GY + dy; return { i, g: pearG(svg, x, y, 9), dx: x1 - x, dy: GY - 9 - y, rx: x2 - x }; });
    // 三个孩子
    const kA = person(svg, { x: 170, y: GY, h: 148, op: 0 }), kB = person(svg, { x: 250, y: GY, h: 162, op: 0 }), kC = person(svg, { x: 80, y: GY, h: 142, op: 0 });
    [kA, kB, kC].forEach(k => k.face(tl, 0, 'grin', .01));
    const pA = pearG(held(mk('g', {}, kA.root)), 0, 0, 12, { op: 1 }), hA = pA.parentNode; gsap.set(hA, { opacity: 0 }); kA.hold(hA, 1, 14, -4);
    const pC = pearG(held(mk('g', {}, kC.root)), 0, 0, 12, { op: 1 }), hC = pC.parentNode; gsap.set(hC, { opacity: 0 }); kC.hold(hC, 1, 14, -4);
    const pB = pearG(held(mk('g', {}, kB.root)), 0, 0, 12, { op: 1 }), hB = pB.parentNode; gsap.set(hB, { opacity: 0 }); kB.hold(hB, 1, 14, -4);
    const lNb = L(svg, 800, 40, '邻居家的梨', SOFTT, 22), stp = stamp(svg, 300, 86, '偷梨', { s: 30 });
    const lBad = L(svg, 470, 150, '不好吃', REDT, 24), lSrc = L(svg, 300, 140, '《忏悔录》2.4.9', SOFTT, 18);
    // 想的云：家里有更好的
    const thk = think(svg, 250, 104, 230, 100, 420, 196), inn = mk('g', { opacity: 0 }, svg);
    IC.home(inn, 180, 108); [214, 246, 278, 312].forEach((x, i) => pearG(inn, x, 112 - (i % 2) * 6, 10, { op: 1, fill: 'rgba(240,200,90,.7)', c: '#f3d38c' }));
    // 猪圈
    const pen = mk('g', { opacity: 0 }, svg); [fenceG(pen, 24, 250, GY, 52), troughG(pen, 140, GY, 100), pigG(pen, 76, GY, .78, 1), pigG(pen, 206, GY, .78, -1)].forEach(g => gsap.set(g, { opacity: 1 }));
    const pigs = [...pen.children].slice(2);
    const thr = [pearG(svg, 450, GY - 96, 9), pearG(svg, 372, GY - 92, 9), pearG(svg, 594, GY - 104, 9)];

    // 半夜，三个人溜过来
    on(tl, [sky, PT.g, wall], tE, .8); twinkle(tl, sky, tE + .5, END);
    [[kA, 470, 0], [kB, 630, .1], [kC, 390, .2]].forEach(([k, x, dl]) => { k.show(tl, t0 - .1 + dl, .6); k.to(tl, t0 + dl, .3, { lean: 12 }); k.walk(tl, t0 + dl, x, 2.2, { stride: 44 }); k.to(tl, t0 + dl + 2.2, .3, { lean: 0 }); k.breathe(tl, t0 + 2.6, END); });
    // 摇梨
    on(tl, lNb, tNi + .4, .5); kB.pose(tl, tNi + .2, 'reachUp', .5, { lean: 8 }); kB.hop(tl, tNi + .6, 10, 2, .2);
    tl.to(PT.g, { rotation: 1.6, svgOrigin: `800 ${GY}`, duration: .12, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tNi + .7);
    FALL.forEach(({ i, g, dx, dy, rx }, j) => { const t = tNi + 1 + j * .25; tl.set(PT.pears[i], { opacity: 0 }, t); lob(tl, g, t, dx, dy, .55, 10, true); tl.to(g, { x: rx, rotation: -200, svgOrigin: g._o, duration: .6, ease: 'power2.out' }, t + .56); });
    kB.pose(tl, tNi + 1.6, 'stand', .4); fadeOut(tl, lNb, tSt - .3, .4);
    [kA, kC, kB].forEach((k, j) => { const t = tNi + 1.9 + j * .2; k.pose(tl, t, 'squat', .35); k.pose(tl, t + .5, 'stand', .4, { a1: 30, e1: 70 }); tl.to(FALL[j].g, { opacity: 0, duration: .15 }, t + .4); popC(tl, [hA, hC, hB][j], t + .45, .3); });
    // 就这事儿：偷梨
    stampIn(tl, stp, tSt + .1);
    // 不好吃
    kA.pose(tl, tBa, 'stand', .4, EAT); bite(tl, pA, tBa + .45, 1, -1); kA.face(tl, tBa + .6, 'frown'); on(tl, lBad, tBa + .6, .4);
    on(tl, lSrc, tSa, .5); kC.pose(tl, tSa, 'stand', .4, EAT); bite(tl, pC, tSa + .45, 1, -1); kC.face(tl, tSa + .6, 'frown');
    // 家里有更好的
    tl.to([stp, lSrc], { opacity: 0, duration: .4 }, tBe - .3); fadeOut(tl, lBad, tBe - .3, .4); kA.pose(tl, tBe - .2, 'stand', .4, { a1: 30, e1: 70 });
    POP(tl, thk, tBe + .1); on(tl, inn, tBe + .35, .5); kA.face(tl, tBe + .2, 'look');
    // 咬了两口
    tl.to([thk, inn], { opacity: 0, duration: .4 }, tBi - .5); kA.pose(tl, tBi - .2, 'stand', .35, EAT); bite(tl, pA, tBi + .2, 2, -1); kA.face(tl, tBi + .3, 'frown');
    kB.pose(tl, tBi, 'stand', .35, EAT); bite(tl, pB, tBi + .4, 1, -1);
    // 剩下的喂猪
    on(tl, pen, tPi - .2, .5);
    [[kA, hA, 0], [kC, hC, 1], [kB, hB, 2]].forEach(([k, h, j]) => { const t = tPi + .3 + j * .28; k.turn(tl, t - .25, -1); k.pose(tl, t, 'give', .3); tl.set(h, { opacity: 0 }, t + .15);
      const g = thr[j], [x0, y0] = [[450, GY - 96], [372, GY - 92], [594, GY - 104]][j]; lob(tl, g, t + .15, 140 - x0 + (j - 1) * 16, GY - 30 - y0, .7, 50); bite(tl, g, t + .1, 2); });
    pigs.forEach((g, i) => tl.to(g, { rotation: i ? -5 : 5, svgOrigin: g._o, duration: .18, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tPi + 1.1 + i * .1));
    [kA, kC, kB].forEach(k => { k.face(tl, tPi + .6, 'neutral'); k.pose(tl, tPi + 1.5, 'stand', .5); });
  };

  // ════════ 当了主教之后，拿大半卷篇幅分析这个梨——至于吗？ ════════
  // ── 左：戴主教帽的奥古斯丁坐在桌前（一盏灯），右上一本打开的《忏悔录》，下面一条进度：大半卷。
  //    桌上放着那只梨，他拿放大镜凑近了看（几条虚线标注）。右边一个今天的读者捧着书：“至于吗？”“小时候谁没干过？”摊手——还能分析出什么花来？
  A.bishop2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBk = OPT(AT, s, 'book', t0 + 1.8), tHa = OPT(AT, s, 'half', tBk + 1.6), tAn = OPT(AT, s, 'analyze', tHa + 1.5), tRd = OPT(AT, s, 'reader', tAn + 1.7),
      tWo = OPT(AT, s, 'worth', tRd + 1.9), tKi = OPT(AT, s, 'kid', tWo + .7), tFl = OPT(AT, s, 'flower', tKi + 2.2), END = tFl + 2.4;
    ground(svg, 40, 960, GY, { a: .3 });
    const bp = person(svg, { x: 200, y: GY, h: 172, beard: true, mitre: true, op: 0 }); bp.pose(tl, 0, 'sit', .01, SIT); bp.face(tl, 0, 'neutral', .01);
    const top = GY - bp.SH - bp.H * .16, ch = chair(svg, bp, 200, GY, 1), dk = desk(svg, 244, 440, top, GY); gsap.set([ch, dk], { opacity: 0 }); svg.appendChild(bp.outer);
    const lamp = mk('g', { opacity: 0 }, svg); P(lamp, `M418,${top - 2} L418,${top - 34} M406,${top - 2} L430,${top - 2}`, { c: '#c9a86a', w: 2.6 }); mk('path', { d: `M406,${top - 34} L430,${top - 34} L424,${top - 50} L412,${top - 50} Z`, fill: 'rgba(255,214,140,.5)', stroke: '#f3d38c', 'stroke-width': 1.8 }, lamp);
    const lg = glowW(svg, 418, top - 40, 54, { a: .45, op: 1 }); gsap.set(lg.W, { opacity: 0 });
    const lBi = L(svg, 200, 118, '主教', GOLDT, 22);
    const bk = openBookG(svg, 740, 120, 1.7), lBk = L(svg, 740, 194, '《忏悔录》卷二', GOLDT, 22);
    const bar = mk('g', { opacity: 0 }, svg); mk('rect', { x: 640, y: 214, width: 200, height: 14, rx: 7, fill: 'rgba(255,255,255,.05)', stroke: SOFTT, 'stroke-width': 1.6 }, bar);
    const fill = mk('rect', { x: 642, y: 216, width: 0, height: 10, rx: 5, fill: 'rgba(243,211,140,.75)' }, bar), lHa = L(svg, 890, 228, '大半卷', GOLDT, 22);
    const pear = pearG(svg, 340, top - 13, 12), notes = mk('g', { opacity: 0 }, svg);
    [[-44, -50], [0, -64], [44, -50]].forEach(([dx, dy]) => { P(notes, `M${340 + dx * .35},${top - 28 + dy * .25} L${340 + dx},${top - 28 + dy}`, { c: 'rgba(205,191,163,.8)', w: 1.6, dash: '3 4' }); mk('circle', { cx: 340 + dx, cy: top - 28 + dy, r: 3.5, fill: SOFTT }, notes); });
    const mg = magH(bp.root); gsap.set(mg, { opacity: 0 }); bp.hold(mg, 1, 8, -2);
    const rd = person(svg, { x: 820, y: GY, h: 164, f: -1, op: 0 }); rd.face(tl, 0, 'neutral', .01); const rb = bookH(rd.root, .5); rd.hold(rb, 1, 10, -6);
    const b1 = bub(svg, 790, 88, 170, 812, 170, '至于吗？', { s: 26, c: INKT }), b2 = bub(svg, 770, 88, 260, 806, 170, '小时候谁没干过？', { s: 24, c: INKT });
    const q = qm(svg, 340, 150, 50);

    // 当了主教
    on(tl, [ch, dk, lamp], tE, .6); bp.show(tl, tE, .6); on(tl, lg.W, tE + .3, .8); bp.breathe(tl, tE, END); on(tl, lBi, t0 + .7, .4);
    bp.gesture(tl, t0 + .4, tAn - t0 - .4, .3, 3);
    // 《忏悔录》里拿了大半卷
    fadeOut(tl, lBi, tBk - .2, .4); POP(tl, bk, tBk + .1); on(tl, lBk, tBk + .5, .4); on(tl, bar, tBk + .7, .4);
    tl.to(fill, { attr: { width: 140 }, duration: 1.3, ease: 'power1.inOut' }, tHa - .1); on(tl, lHa, tHa + .2, .4);
    // 来分析这个梨：拿放大镜凑近了看
    POP(tl, pear, tAn + .3); bp.pose(tl, tAn + .2, 'sit', .5, { a1: 84, e1: 40, a2: 34, e2: 76, lean: 12, head: 16 }); popC(tl, mg, tAn + .5); bp.face(tl, tAn + .4, 'look');
    on(tl, notes, tAn + 1, .6); tl.to([bk, lBk, bar, lHa], { opacity: .3, duration: .5 }, tAn + .2);
    // 今天的读者：至于吗？
    tl.to([bk, lBk, bar, lHa], { opacity: 0, duration: .5 }, tRd - .4);
    rd.show(tl, tRd, .6); rd.pose(tl, tRd, 'stand', .01, READ); popC(tl, rb, tRd + .2); rd.breathe(tl, tRd, END); rd.face(tl, tRd + 1, 'frown');
    POP(tl, b1, tWo); rd.face(tl, tWo, 'talk'); rd.pose(tl, tWo + .2, 'shrug', .4); tl.set(rb, { opacity: 0 }, tWo + .2);
    UNPOP(tl, b1, tKi - .05); POP(tl, b2, tKi + .1); rd.face(tl, tKi + .1, 'talkh'); rd.pose(tl, tKi + .2, 'open', .4);
    // 还能分析出什么花来？
    UNPOP(tl, b2, tFl - .1); rd.pose(tl, tFl, 'shrug', .4); rd.face(tl, tFl + .1, 'grin'); POP(tl, q, tFl + .3); tl.to(notes, { opacity: .35, duration: .4 }, tFl);
  };

  // ════════ 他揪着不放的不是梨：到底图什么？——图的就是“不让干”，喜欢的就是犯规本身 ════════
  // ── 左上一本打开的书（往下读）。少年拿着梨站在中间；一只大梨被打叉：不是梨。大问号：图什么？
  //    右边一条条划掉：饿了？✗  好吃？✗  跟朋友一起？……  结论：右边立起一块“禁止”的圆牌（不让干）；
  //    地上一道红白的线，他咧嘴一笑跨过去——“犯规本身”
  A.why2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNo = OPT(AT, s, 'notpear', t0 + 2.4), tQu = OPT(AT, s, 'scary', tNo + 2.6), tWh = OPT(AT, s, 'what', tQu + 2.5), tHu = OPT(AT, s, 'hungry', tWh + 1.8),
      tTa = OPT(AT, s, 'taste', tHu + .9), tWy = OPT(AT, s, 'why', tTa + 1.2), tFr = OPT(AT, s, 'friends', tWy + 1.9), tCo = OPT(AT, s, 'concl', tFr + 2.3), tNa = OPT(AT, s, 'notallowed', tCo + 1.8),
      tBr = OPT(AT, s, 'breach', tNa + 1.9), tBr2 = OPT(AT, s, 'breach2', tBr + 1.2), END = tBr2 + 1.4;
    ground(svg, 40, 960, GY, { a: .3 });
    const bk = openBookG(svg, 120, 92, 1.3), arr = arrowG(svg, 186, 70, 186, 130, { c: SOFTT, w: 2.4 }); gsap.set(arr, { opacity: 0 });
    const kid = person(svg, { x: 330, y: GY, h: 150, op: 0 }); kid.face(tl, 0, 'neutral', .01);
    const ph = pearG(held(mk('g', {}, kid.root)), 0, 0, 10, { op: 1 }), hP = ph.parentNode; gsap.set(hP, { opacity: 0 }); kid.hold(hP, 1, 14, -4);
    const big = pearG(svg, 560, 180, 34), bX = crossX(svg, 560, 176, 54), lNo = L(svg, 560, 290, '不是梨', REDT, 26);
    const q = qm(svg, 560, 190, 80), lWh = L(svg, 560, 70, '图什么？', GOLDT, 34);
    const c1 = chip(svg, 820, 128, '饿了？', { c: SOFTT }), x1 = xx(svg, 904, 140, 30), c2 = chip(svg, 820, 196, '好吃？', { c: SOFTT }), x2 = xx(svg, 904, 208, 30);
    const c3 = chip(svg, 820, 264, '跟朋友一起去？', { c: SOFTT });
    const sg = noG(svg, 870, 170, GY, 38), lNa = L(svg, 870, 104, '不让干', REDT, 28);
    // 一道矮矮的拦绳（红白相间）
    const tape = mk('g', { opacity: 0 }, svg); [566, 674].forEach(x => mk('rect', { x: x - 4, y: GY - 44, width: 8, height: 44, rx: 2, fill: 'rgba(201,168,106,.45)', stroke: '#c9a86a', 'stroke-width': 1.6 }, tape));
    for (let i = 0; i < 6; i++) mk('rect', { x: 570 + i * 17, y: GY - 40, width: 17, height: 7, fill: i % 2 ? '#f2ece0' : REDT }, tape);
    const lBr = L(svg, 480, 76, '犯规本身', REDT, 34), rg = glowW(svg, 480, 66, 90, { a: .35, op: 1 }); gsap.set(rg.W, { opacity: 0 });

    // 往下读
    POP(tl, bk, tE + .1); on(tl, arr, t0 + .2, .3); tl.fromTo(arr, { y: -12 }, { y: 16, duration: .9, repeat: 1, ease: 'sine.inOut', immediateRender: false }, t0 + .3);
    kid.show(tl, tE + .2, .6); popC(tl, hP, tE + .5); kid.pose(tl, tE + .2, 'stand', .01, { a1: 30, e1: 70 }); kid.breathe(tl, tE, END);
    // 不是梨
    POP(tl, big, tNo); drawX(tl, bX, tNo + .7); on(tl, lNo, tNo + .8, .4); tl.to([bk, arr], { opacity: 0, duration: .5 }, tNo + .2);
    // 挺吓人的问题：图什么？
    tl.to([big, bX, lNo], { opacity: 0, duration: .4 }, tQu - .2); POP(tl, q, tQu + .1); kid.face(tl, tQu + .2, 'worry');
    on(tl, lWh, tWh + .1, .4); pulse(tl, q, tWh + .2, 1.12, 1, .4);
    // 饿了？不饿。好吃？不好吃。
    POP(tl, c1, tHu); POP(tl, x1, tHu + .5); POP(tl, c2, tTa); POP(tl, x2, tTa + .5);
    kid.pose(tl, tTa + .2, 'stand', .4, { a1: 20, e1: 40 }); tl.to(hP, { opacity: .45, duration: .4 }, tTa + .4);
    pulse(tl, q, tWy + .2, 1.12, 1, .4); POP(tl, c3, tFr + .2);
    // 结论
    tl.to([c1, x1, c2, x2, c3, q, lWh], { opacity: 0, duration: .5 }, tCo); kid.face(tl, tCo + .3, 'neutral');
    POP(tl, sg, tNa); kid.face(tl, tNa + .3, 'look'); kid.to(tl, tNa + .3, .4, { head: -8 }); on(tl, lNa, tNa + 1, .4); tl.to(hP, { opacity: 0, duration: .3 }, tNa);
    on(tl, tape, tNa + 1.3, .4);
    // 犯规本身：咧嘴一笑，跨过去
    kid.face(tl, tBr + .1, 'grin'); kid.walk(tl, tBr + .3, 740, 1.4, { stride: 64 }); kid.hop(tl, tBr + .92, 30, 1, .22); kid.pose(tl, tBr + 1.5, 'up', .4); kid.face(tl, tBr + 1.5, 'laugh');
    on(tl, lBr, tBr2, .4); on(tl, rg.W, tBr2 + .1, .6);
  };

  // ════════ 一个人绝对不去——是因为那帮朋友在：“走，干一票！”“你不去多怂啊！” ════════
  // ── 夜里同一堵墙、同一棵梨树。他一个人站着（脚下一圈光）：要去那边？✗——抱着手不去。
  //    两个朋友过来：“走，干一票！”指着梨树；另一个笑他：“你不去多丢人！”“你不去多怂啊！”——他们俩圈在一起，他在圈外（不合群），低着头走进圈里。
  //    场景暗下去，今天的读者捧着书苦笑（一滴汗）；想的云里一只梨和一个问号：你也有一个梨吗——那些你其实并不想做的事
  A.gang2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAl = OPT(AT, s, 'alone', t0 + 1.6), tNe = OPT(AT, s, 'never', tAl + 1.4), tFr = OPT(AT, s, 'friends', tNe + 1.4), tGo = OPT(AT, s, 'go', tFr + 3.2),
      tSh = OPT(AT, s, 'shame', tGo + 1.2), tCw = OPT(AT, s, 'coward', tSh + 2.1), tFi = OPT(AT, s, 'fit', tCw + 2.5), tWr = OPT(AT, s, 'wry', tFi + 1.8), tPe = OPT(AT, s, 'pear', tWr + 3),
      tDo = OPT(AT, s, 'did', tPe + 3.1), tNw = OPT(AT, s, 'notwant', tDo + 1.1), END = tNw + 2.2;
    const S = mk('g', {}, svg); ground(S, 20, 980, GY, { a: .3 });
    const sky = nightG(S, 110, 72), PT = pearTree(S, 800, GY, 1), wall = wallG(S, 660, 990, GY - 92, GY);
    const me = person(S, { x: 400, y: GY, h: 150, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const ring = mk('ellipse', { cx: 400, cy: GY - 2, rx: 70, ry: 14, fill: 'rgba(242,227,194,.08)', stroke: 'rgba(242,227,194,.6)', 'stroke-width': 2, 'stroke-dasharray': '6 6', opacity: 0 }, S);
    const lAl = L(S, 400, 160, '我一个人', SOFTT, 22), ar = arrowG(S, 446, 250, 640, 196, { c: SOFTT, w: 2.4, dash: '7 7' }); gsap.set(ar, { opacity: 0 }); const aX = crossX(S, 548, 222, 20);
    const f1 = person(S, { x: 70, y: GY, h: 162, op: 0 }), f2 = person(S, { x: 20, y: GY, h: 146, op: 0 }); [f1, f2].forEach(f => f.face(tl, 0, 'grin', .01));
    const g1 = bub(S, 230, 92, 220, 236, 182, '走，干一票！', { s: 24, c: INKT }), g2 = bub(S, 200, 92, 260, 166, 196, '你不去多丢人！', { s: 24, c: INKT }), g3 = bub(S, 200, 92, 260, 166, 196, '你不去多怂啊！', { s: 24, c: INKT });
    const gang = mk('ellipse', { cx: 230, cy: GY - 2, rx: 140, ry: 18, fill: 'rgba(242,211,140,.08)', stroke: 'rgba(242,211,140,.6)', 'stroke-width': 2, 'stroke-dasharray': '6 6', opacity: 0 }, S);
    const lFi = L(S, 420, 386, '不合群', COOLT, 22);
    // 今天的读者
    const rd = person(svg, { x: 520, y: GY, h: 168, op: 0 }); rd.face(tl, 0, 'neutral', .01); const rb = bookH(rd.root, .5); rd.hold(rb, 1, 10, -6);
    const thk = think(svg, 690, 110, 170, 110, 560, 172), inn = mk('g', { opacity: 0 }, svg), ip = pearG(inn, 660, 118, 22, { op: 1 }); const iq = qm(inn, 726, 128, 40); gsap.set(iq, { opacity: 1 });
    const lNw = L(svg, 690, 210, '其实并不想做的事', COOLT, 20);

    // 一个人：绝对不会去
    on(tl, [sky, PT.g, wall], tE, .8); twinkle(tl, sky, tE + .5, tWr); me.show(tl, tE + .1, .6); me.breathe(tl, tE, END);
    on(tl, ring, tAl, .5); on(tl, lAl, tAl + .3, .4);
    on(tl, ar, tNe, .3); drawX(tl, aX, tNe + .6); me.pose(tl, tNe + .3, 'cross', .45); me.face(tl, tNe + .3, 'frown');
    me.to(tl, tNe + .5, .16, { head: -8 }); me.to(tl, tNe + .66, .16, { head: 8 }); me.to(tl, tNe + .82, .16, { head: -8 }); me.to(tl, tNe + .98, .16, { head: 0 });
    // 那帮朋友来了
    tl.to([ring, lAl, ar, aX], { opacity: 0, duration: .5 }, tFr);
    [[f1, 230], [f2, 150]].forEach(([f, x], j) => { f.show(tl, tFr + j * .15, .6); f.walk(tl, tFr + j * .15, x, 1.4, { stride: 56 }); f.breathe(tl, tFr + 1.6, END); });
    // 走，干一票
    POP(tl, g1, tGo); f1.pose(tl, tGo + .1, 'point', .4); f1.face(tl, tGo + .1, 'talkh'); f1.face(tl, tGo + 1, 'grin');
    // 你不去多丢人 / 多怂啊
    UNPOP(tl, g1, tSh - .1); POP(tl, g2, tSh + .1); f2.face(tl, tSh + .1, 'laugh'); f2.pose(tl, tSh + .2, 'point', .4); haha(tl, S, 120, GY - 170, tSh + .3, tFi - tSh - .4, { c: '#e2d6bd' });
    me.face(tl, tSh + .6, 'worry'); me.sweat(tl, tSh + .9, 1.4);
    UNPOP(tl, g2, tCw - .1); POP(tl, g3, tCw + .1); f1.pose(tl, tCw + .2, 'cross', .4);
    // 不合群：他们俩圈在一起，他在圈外——低着头走进去
    UNPOP(tl, g3, tFi - .1); on(tl, gang, tFi, .5); on(tl, lFi, tFi + .2, .4); f2.pose(tl, tFi, 'stand', .4); f1.pose(tl, tFi, 'wave', .4); f1.face(tl, tFi, 'smile');
    me.pose(tl, tFi + .6, 'stand', .4); me.face(tl, tFi + .6, 'sad'); me.to(tl, tFi + .6, .4, { head: 14 }); me.turn(tl, tFi + .7, -1); me.walk(tl, tFi + .9, 330, .9, { stride: 40 }); fadeOut(tl, lFi, tFi + 1.4, .4);
    // 今天的读者苦笑
    tl.to(S, { opacity: .16, duration: .7 }, tWr - .2);
    rd.show(tl, tWr, .6); rd.pose(tl, tWr, 'stand', .01, READ); popC(tl, rb, tWr + .15); rd.breathe(tl, tWr, END); rd.face(tl, tWr + .5, 'worry'); rd.face(tl, tWr + 1.2, 'smile'); rd.sweat(tl, tWr + 1.3, 1.4);
    // 你自己的梨
    POP(tl, thk, tPe + .1); on(tl, inn, tPe + .4, .5); rd.face(tl, tPe + .3, 'look'); rd.to(tl, tPe + .3, .5, { head: -10 });
    // 那些你做了、其实并不想做的事
    bite(tl, ip, tDo + .3, 1); on(tl, lNw, tNw + .2, .5); rd.face(tl, tNw, 'sad');
  };

  // ════════ 我在景区：写着“禁止抚摸”，我偏要伸手去摸一摸 ════════
  // ── 远处几道山的轮廓。一个古鼎放在石台上，前面拉着红绳；旁边一块告示牌：禁止抚摸（划掉的手）。
  //    “我”走过来，看了看牌子，咧嘴一笑，隔着绳子伸手一摸——鼎上被摸的地方亮起来。
  //    想的云里一样一样冒出来：钱、爱情、好运……好像摸了就怎么怎么样了一样
  A.touch2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSc = OPT(AT, s, 'scenic', t0 + 2), tNo = OPT(AT, s, 'notouch', tSc + 2.4), tRe = OPT(AT, s, 'reach', tNo + 1.6), tTo = OPT(AT, s, 'touch', tRe + .8),
      tAs = OPT(AT, s, 'asif', tTo + 1.2), tHw = OPT(AT, s, 'how', tAs + 1.4), END = tHw + 1.8;
    ground(svg, 40, 960, GY, { a: .3 });
    const mt = P(svg, 'M40,236 L150,150 L230,206 L330,120 L450,226 M560,226 L690,128 L790,190 L880,138 L980,236', { c: 'rgba(185,198,218,.22)', w: 2.4, op: 0 });
    const me = person(svg, { x: 160, y: GY, h: 160, op: 0 }); me.face(tl, 0, 'smile', .01);
    const th0 = think(svg, 160, 96, 110, 80, 166, 170), i0 = pearG(svg, 160, 98, 16);
    const plinth = mk('g', { opacity: 0 }, svg); mk('rect', { x: 560, y: GY - 30, width: 170, height: 30, rx: 3, fill: 'rgba(120,110,100,.45)', stroke: '#a89878', 'stroke-width': 2.4 }, plinth);
    const dg = dingG(svg, 645, GY - 30, .9), rp = ropeBar(svg, 532, 760, GY, 64);
    const sg = signG(svg, 870, 150, GY, '禁止抚摸');
    const shine = mk('g', { opacity: 0 }, svg); mk('ellipse', { cx: 584, cy: GY - 128, rx: 16, ry: 7, fill: 'rgba(255,236,170,.75)' }, shine);
    const th = think(svg, 300, 104, 260, 104, 466, 186), ics = [IC.coin, IC.heart, IC.star].map((f, i) => { const x = 232 + i * 64, g = mk('g', { opacity: 0 }, svg), k = mk('g', { transform: `translate(${x} 104) scale(1.7) translate(${-x} -104)` }, g); f(k, x, 104); g._o = `${x} 104`; return g; });
    const iq = qm(svg, 428, 124, 44);

    // 我也想到一个
    me.show(tl, tE + .1, .6); me.breathe(tl, tE, END); POP(tl, th0, t0 + .4); on(tl, i0, t0 + .6, .4);
    // 景区
    tl.to([th0, i0], { opacity: 0, duration: .4 }, tSc - .2); drawOn(tl, mt, tSc, 1.4); on(tl, [plinth, dg], tSc + .3, .6); on(tl, rp, tSc + .6, .5);
    me.walk(tl, tSc + .4, 492, 1.6, { stride: 58 });
    // 禁止抚摸
    POP(tl, sg, tNo - .1); me.face(tl, tNo + .3, 'look'); me.to(tl, tNo + .3, .4, { head: -6 });
    // 我偏要伸手去摸一摸
    me.face(tl, tRe + .1, 'grin'); me.pose(tl, tTo - .1, 'reach', .45, { lean: 14 });
    on(tl, shine, tTo + .4, .4); sparkle(tl, svg, 584, GY - 130, tTo + .45, { r: 24 }); tl.to(sg, { rotation: 4, svgOrigin: `870 ${GY}`, duration: .08, yoyo: true, repeat: 5 }, tTo + .4);
    me.pose(tl, tTo + 1.1, 'stand', .5); me.face(tl, tTo + 1.1, 'happy');
    // 好像摸了就怎么怎么样
    POP(tl, th, tAs + .2); ics.forEach((g, i) => popC(tl, g, tAs + .5 + i * .45)); POP(tl, iq, tHw + .3); me.face(tl, tHw, 'content');
  };

  // ── 第二批零件 ──
  // 一半亮一半暗的圆（摩尼教：光明和黑暗两股力量）
  const dualIC = (g, x, y, r = 11) => { mk('path', { d: `M${x},${y - r} A${r},${r} 0 0 1 ${x},${y + r} Z`, fill: 'rgba(243,211,140,.75)' }, g);
    mk('path', { d: `M${x},${y - r} A${r},${r} 0 0 0 ${x},${y + r} Z`, fill: 'rgba(70,52,96,.95)' }, g); mk('circle', { cx: x, cy: y, r, fill: 'none', stroke: SOFTT, 'stroke-width': 1.6 }, g); };
  // 一团黑雾（中心 x, y）
  const blobD = (x, y, r, k = 0) => { let d = ''; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2, q = r * (1 + .2 * Math.sin(i * 2.3 + k)); d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ',' + (y + q * Math.sin(a)).toFixed(1); } return d + 'Z'; };
  const darkG = (par, x, y, r) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: blobD(x, y, r * 1.45, 1), fill: 'rgba(110,80,150,.22)' }, g); mk('path', { d: blobD(x, y, r, 0), fill: 'rgba(36,22,54,.92)', stroke: '#9a7ab8', 'stroke-width': 2, 'stroke-linejoin': 'round' }, g); g._o = `${x} ${y}`; return g; };
  // 小桌上的花瓶（底中心 x、地面 gy）：_v 是瓶子
  const vaseG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - 32},${gy - 60} L${x + 32},${gy - 60} M${x - 24},${gy - 60} L${x - 28},${gy} M${x + 24},${gy - 60} L${x + 28},${gy}`, { c: '#bfae92', w: 3 });
    const v = mk('g', {}, g); mk('path', { d: `M${x - 8},${gy - 104} L${x + 8},${gy - 104} L${x + 6},${gy - 96} Q${x + 21},${gy - 84} ${x + 14},${gy - 62} L${x - 14},${gy - 62} Q${x - 21},${gy - 84} ${x - 6},${gy - 96} Z`, fill: 'rgba(143,170,200,.35)', stroke: '#9fc6e6', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, v);
    P(v, `M${x - 13},${gy - 80} Q${x},${gy - 74} ${x + 13},${gy - 80}`, { c: 'rgba(159,198,230,.6)', w: 1.6 }); g._v = v; return g; };
  // 讲经台（底中心 x、地面 gy）：斜面上放一本书
  const lecternG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x},${gy} L${x},${gy - 84} M${x - 24},${gy} L${x + 24},${gy}`, { c: '#bfae92', w: 3.4 });
    mk('path', { d: `M${x - 34},${gy - 84} L${x + 34},${gy - 96} L${x + 36},${gy - 88} L${x - 32},${gy - 76} Z`, fill: 'rgba(160,136,104,.35)', stroke: '#bfae92', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g); return g; };
  // 一本合着的书（中心 x, y）
  const closedBook = (par, x, y, c = '#f6e7c4', t = '') => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 22, y: y - 14, width: 44, height: 28, rx: 3, fill: 'rgba(160,136,104,.45)', stroke: c, 'stroke-width': 2 }, g); P(g, `M${x - 17},${y - 14} L${x - 17},${y + 14}`, { c, w: 1.6 });
    if (t) text(g, x + 3, y + 6, t, { s: 14, c, font: 'Noto Serif SC', wt: 700 }); g._o = `${x} ${y}`; return g; };
  // 夜幕：盖住整张图的一层深蓝 + 月牙（在最上面）
  const nightCover = (svg, mx, my) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: -20, y: -20, width: 1040, height: 440, rx: 24, fill: 'rgba(6,8,22,.62)' }, g);
    mk('path', { d: `M${mx},${my - 20} A20,20 0 1 0 ${mx},${my + 20} A15,15 0 1 1 ${mx},${my - 20} Z`, fill: 'rgba(255,236,190,.6)', stroke: '#ffe7b0', 'stroke-width': 1.8 }, g); return g; };
  // 一根手指指向（从 x0,y0 到 x1,y1 的虚线箭头，画上去）
  const pointTo = (svg, x0, y0, x1, y1, c = SOFTT) => { const g = arrowG(svg, x0, y0, x1, y1, { c, w: 2.4, dash: '6 6' }); gsap.set(g, { opacity: 0 }); return g; };

  // ════════ 他很快和一个女人住在了一起：十几年，一个儿子；整本《忏悔录》里没有她的名字 ════════
  // ── 迦太基的小屋前，他和一个女人一起走过来；上面一对戒指被划掉：没有结婚。日历一页页翻过去（十几年），两人中间多了一个儿子。
  //    右边一本打开的《忏悔录》；她头顶一张空着的名牌（只有一个问号），人也淡下去——没有她的名字。
  //    最后两人中间裂开一道缝，他俩背过身去，儿子跟着他：结局很难看
  A.woman2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNw = OPT(AT, s, 'nowed', t0 + 2.4), tYr = OPT(AT, s, 'years', tNw + 1.2), tSn = OPT(AT, s, 'son', tYr + 1.9), tBk = OPT(AT, s, 'book', tSn + 1.5),
      tNn = OPT(AT, s, 'noname', tBk + 1.6), tEn = OPT(AT, s, 'end', tNn + 1.3), tLa = OPT(AT, s, 'later', tEn + 2.2), END = tLa + 2;
    ground(svg, 40, 960, GY, { a: .3 });
    const HS = house(svg, 150, GY, 190, 112, { op: 0 }); mk('rect', { x: 120, y: GY - 64, width: 30, height: 64, rx: 2, fill: 'rgba(242,211,140,.08)', stroke: '#d9c9a8', 'stroke-width': 2 }, HS.g);
    mk('rect', { x: 172, y: GY - 82, width: 36, height: 30, rx: 2, fill: 'rgba(255,214,140,.22)', stroke: '#d9c9a8', 'stroke-width': 2 }, HS.g);
    const au = person(svg, { x: 300, y: GY, h: 164, op: 0 }), wo = person(svg, { x: 230, y: GY, h: 150, dress: true, op: 0 }); au.face(tl, 0, 'smile', .01); wo.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 398, y: GY, h: 84, kind: 'child', op: 0 }); kid.face(tl, 0, 'smile', .01);
    const rg = mk('g', { opacity: 0 }, svg); IC.rings(mk('g', { transform: 'translate(400 92) scale(2.2) translate(-400 -92)' }, rg), 400, 92); rg._o = '400 92';
    const rX = crossX(svg, 400, 96, 34), lNw = L(svg, 400, 156, '没有结婚', SOFTT, 22);
    const cal = calendarG(svg, 660, 128, 6), lYr = L(svg, 660, 210, '十几年', SOFTT, 22);
    const bk = openBookG(svg, 790, 120, 1.7), lBk = L(svg, 790, 196, '《忏悔录》', GOLDT, 24), lNn = L(svg, 790, 236, '没有她的名字', COOLT, 22);
    const tag = mk('g', { opacity: 0 }, svg); mk('rect', { x: 316, y: 132, width: 88, height: 36, rx: 8, fill: 'rgba(14,16,24,.8)', stroke: COOLT, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, tag);
    text(tag, 360, 158, '？', { s: 24, c: COOLT, font: 'Noto Serif SC', wt: 700 }); tag._o = '360 150';
    const crk = jagP(svg, 404, 150, 396, GY - 4, REDT);

    // 住在了一起
    on(tl, HS.g, tE, .6); au.show(tl, tE + .1, .6); wo.show(tl, tE + .1, .6); au.breathe(tl, tE, END); wo.breathe(tl, tE, END);
    au.walk(tl, t0 + .1, 440, 1.6, { stride: 56 }); wo.walk(tl, t0 + .2, 360, 1.5, { stride: 50 }); au.turn(tl, t0 + 1.9, -1); au.pose(tl, t0 + 1.9, 'stand', .4, { a1: 30, e1: 30 });
    // 没有结婚
    POP(tl, rg, tNw - .1); drawX(tl, rX, tNw + .4); on(tl, lNw, tNw + .5, .4);
    // 十几年
    tl.to([rg, rX, lNw], { opacity: 0, duration: .4 }, tYr - .2); POP(tl, cal.g, tYr + .1); on(tl, lYr, tYr + .9, .4);
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .26, ease: 'power2.in' }, tYr + .4 + i * .28));
    // 一个儿子
    kid.show(tl, tSn + .3, .6, { y: 10 }); hearts(tl, svg, 398, GY - 120, tSn + .6, 2, { s: 12 }); wo.face(tl, tSn + .4, 'happy'); au.face(tl, tSn + .4, 'happy');
    // 整本《忏悔录》里没有她的名字
    tl.to([cal.g, lYr], { opacity: 0, duration: .4 }, tBk - .2); POP(tl, bk, tBk + .1); on(tl, lBk, tBk + .4, .4);
    POP(tl, tag, tNn + .1); on(tl, lNn, tNn + .3, .4); tl.to(wo.outer, { opacity: .55, duration: .8 }, tNn + .5); wo.face(tl, tNn + .4, 'neutral');
    // 结局很难看：中间裂开，各自背过身去；儿子跟着他
    tl.to([bk, lBk, lNn], { opacity: .25, duration: .5 }, tEn); fadeOut(tl, tag, tEn, .4);
    kid.walk(tl, tEn - .1, 476, .7, { stride: 26 }); kid.face(tl, tEn, 'sad'); drawOn(tl, crk, tEn + .5, .4); wo.turn(tl, tEn + .8, -1); wo.face(tl, tEn + .8, 'sad'); au.face(tl, tEn + .8, 'frown');
    wo.walk(tl, tEn + 1.3, 300, 1.1, { stride: 40 });
  };

  // ════════ 19 岁读西塞罗，开窍了：要追求智慧；翻开圣经，嫌它太土 ════════
  // ── 他捧着西塞罗的书卷读（《荷尔顿西乌斯》），头上一下亮了；左边“赚钱”“出名”被划掉，右边一团光：智慧。他朝光走过去；
  //    讲经台上一本圣经（远处他妈妈跪着祷告——是她信的书），他翻了几页就合上，皱眉；举起西塞罗的书卷一比——“太土了”
  A.cicero2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRd = OPT(AT, s, 'read', t0 + .7), tOp = OPT(AT, s, 'open', tRd + 1.7), tMo = OPT(AT, s, 'money', tOp + 1.2), tWi = OPT(AT, s, 'wis', tMo + 2.9),
      tGo = OPT(AT, s, 'go', tWi + 1.3), tBi = OPT(AT, s, 'bible', tGo + 3.8), tMm = OPT(AT, s, 'mom', tBi + 1.8), tSh = OPT(AT, s, 'shut', tMm + 2), tWy = OPT(AT, s, 'why', tSh + 1.7),
      tCm = OPT(AT, s, 'cmp', tWy + 2.4), tTu = OPT(AT, s, 'tu', tCm + 1.1), END = tTu + 1.4;
    ground(svg, 40, 960, GY, { a: .3 });
    const au = person(svg, { x: 250, y: GY, h: 164, op: 0 }); au.face(tl, 0, 'neutral', .01); au.pose(tl, 0, 'stand', .01, READ);
    const sc = window.FIG20H.scrollH(au.root, 46, 30); au.hold(sc, 1, 12, -6);
    const l19 = L(svg, 250, 104, '19 岁', GOLDT, 26), lCi = L(svg, 250, 140, '西塞罗《荷尔顿西乌斯》', SOFTT, 18);
    const hg = glowW(svg, 250, GY - 150, 56, { a: .7, rays: 10, op: 1 }); gsap.set(hg.W, { opacity: 0 });
    const cM = chip(svg, 470, 118, '赚钱', { icon: IC.coin }), cF = chip(svg, 470, 182, '出名', { icon: IC.star }), xM = crossX(svg, 470, 118, 26), xF = crossX(svg, 470, 182, 26);
    const wl = glowW(svg, 860, 110, 66, { a: .85, rays: 12, op: 1 }); gsap.set(wl.W, { opacity: 0 }); const lWi = L(svg, 860, 206, '智慧', GOLDT, 28);
    const lec = lecternG(svg, 700, GY), cb = closedBook(svg, 700, GY - 104, '#f6e7c4', '圣经'), ob = openBookG(svg, 700, GY - 106, 1.1);
    const mom = person(svg, { x: 900, y: GY, h: 140, dress: true, f: -1, op: 0 }); mom.pose(tl, 0, 'kneelPray', .01); mom.face(tl, 0, 'content', .01);
    const ml = glowW(svg, 900, 150, 40, { a: .5, op: 1 }); gsap.set(ml.W, { opacity: 0 });
    const lWy = L(svg, 560, 80, '文笔不好？', COOLT, 24), lTu = L(svg, 700, 168, '太土了', REDT, 28);

    // 19 岁，读西塞罗
    au.show(tl, tE + .1, .6); popC(tl, sc, tE + .3); au.breathe(tl, tE, END); on(tl, l19, t0 + .1, .4); on(tl, lCi, tRd + .5, .5);
    // 开窍了
    on(tl, hg.W, tOp, .3); tl.to(hg.W, { opacity: .25, duration: 1.2 }, tOp + .6); sparkle(tl, svg, 250, GY - 176, tOp + .1, { r: 34 }); au.face(tl, tOp, 'wow'); au.pose(tl, tOp + .1, 'stand', .4, { a1: 40, e1: 100, head: -6 });
    // 不能只为赚钱出名，要追求智慧
    tl.to([l19, lCi], { opacity: 0, duration: .4 }, tMo - .2); POP(tl, cM, tMo + .3); POP(tl, cF, tMo + .9); drawX(tl, xM, tMo + 1.7); drawX(tl, xF, tMo + 2.1); au.face(tl, tMo + .4, 'frown');
    on(tl, wl.W, tWi, .8); on(tl, lWi, tWi + .3, .4); au.face(tl, tWi + .2, 'smile'); au.to(tl, tWi + .2, .4, { head: -8 });
    // 去追寻智慧
    tl.to([cM, cF, xM, xF, hg.W], { opacity: 0, duration: .5 }, tGo); au.pose(tl, tGo, 'stand', .4, { a1: 22, e1: 40, a2: 8, e2: 6 }); au.walk(tl, tGo + .2, 540, 1.6, { stride: 60 });
    // 先翻了翻圣经（远处，他妈妈信的书）
    on(tl, lec, tBi - .4, .5); on(tl, cb, tBi - .3, .4); tl.to([wl.W, lWi], { opacity: .3, duration: .6 }, tBi);
    au.walk(tl, tBi + .1, 596, .6, { stride: 40 }); au.pose(tl, tBi + .5, 'stand', .4, { a2: 84, e2: 4, a1: -16, e1: 18, lean: 8 }); tl.set(cb, { opacity: 0 }, tBi + .9); tl.set(ob, { opacity: 1 }, tBi + .9);
    tl.fromTo(ob, { scaleX: .2, svgOrigin: `700 ${GY - 106}` }, { scaleX: 1, svgOrigin: `700 ${GY - 106}`, duration: .35, immediateRender: false }, tBi + .9);
    mom.show(tl, tMm + .1, .8); on(tl, ml.W, tMm + .4, .8); au.face(tl, tMm, 'neutral');
    // 翻了几页就合上了
    [0, 1, 2].forEach(i => tl.fromTo(ob, { scaleX: 1 }, { scaleX: -1, svgOrigin: `700 ${GY - 106}`, duration: .18, yoyo: true, repeat: 1, immediateRender: false }, tSh - .9 + i * .3));
    tl.set(ob, { opacity: 0 }, tSh + .3); tl.set(cb, { opacity: 1 }, tSh + .3); au.pose(tl, tSh + .3, 'stand', .4, { a1: 22, e1: 40, a2: 8, e2: 6 }); au.face(tl, tSh + .4, 'frown');
    // 文笔不好？——跟西塞罗一比，太土了
    on(tl, lWy, tWy + .2, .4); au.turn(tl, tWy + .3, -1);
    au.pose(tl, tCm, 'up', .45); sparkle(tl, svg, 560, GY - 200, tCm + .4, { r: 26 }); au.face(tl, tCm + .2, 'smile');
    fadeOut(tl, lWy, tTu - .2, .3); on(tl, lTu, tTu + .1, .4); au.turn(tl, tTu + .2, 1); au.pose(tl, tTu + .2, 'stand', .4, { a2: 84, e2: 4, a1: -16, e1: 18 }); au.face(tl, tTu + .2, 'grin');
  };

  // ════════ 摩尼教：不是你在犯罪，是你里面一股黑暗的力量——你本人是无辜的 ════════
  // ── 上面“摩尼教”（一半亮一半暗的圆），右边日历翻过 9 年。他一抬手把桌上的花瓶碰倒、摔裂了；
  //    他身上一圈虚线（不是“你”），胸口里冒出一团黑雾：黑暗的力量。他摊开手——“你本人：无辜”，舒舒服服地往后一靠；
  //    朋友过来指着碎花瓶，他摇头：“不是我干的！”，再指指自己胸口那团黑雾：“是我里面那个东西干的”
  A.mani2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNi = OPT(AT, s, 'nine', t0 + 2.6), tDr = OPT(AT, s, 'draw', tNi + 1.5), tOn = OPT(AT, s, 'one', tDr + 2.5), tSi = OPT(AT, s, 'sin', tOn + 1.6),
      tNy = OPT(AT, s, 'notyou', tSi + 2.3), tDk = OPT(AT, s, 'dark', tNy + 1.4), tIn = OPT(AT, s, 'inno', tDk + 3.3), tCo = OPT(AT, s, 'comfy', tIn + 1.9), tWr = OPT(AT, s, 'wrong', tCo + 3),
      tNa = OPT(AT, s, 'noadmit', tWr + 1.1), tTh = OPT(AT, s, 'thing', tNa + 1.7), END = tTh + 2;
    ground(svg, 40, 960, GY, { a: .3 });
    const cMa = chip(svg, 500, 52, '摩尼教', { icon: dualIC, c: SOFTT, s: 22 });
    const cal = calendarG(svg, 840, 128, 5), l9 = L(svg, 840, 210, '9 年', GOLDT, 26);
    const au = person(svg, { x: 360, y: GY, h: 164, op: 0 }); au.face(tl, 0, 'neutral', .01);
    const va = vaseG(svg, 500, GY), shard = mk('g', { opacity: 0 }, svg);
    [[466, -6], [488, -4], [512, -7], [530, -3]].forEach(([x, dy], i) => mk('path', { d: `M${x},${GY + dy} l${8 + i % 2 * 4},-8 l6,8 Z`, fill: 'rgba(143,170,200,.35)', stroke: '#9fc6e6', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, shard));
    const ring = mk('ellipse', { cx: 360, cy: GY - 84, rx: 58, ry: 98, fill: 'none', stroke: 'rgba(242,227,194,.55)', 'stroke-width': 2, 'stroke-dasharray': '7 7', opacity: 0 }, svg);
    const lNy = L(svg, 360, 122, '不是“你”', COOLT, 22), dk = darkG(svg, 362, GY - 96, 20), lDk = L(svg, 470, GY - 150, '黑暗的力量', '#b9a0d0', 22);
    const lIn = L(svg, 360, 122, '你本人：无辜', GOLDT, 22);
    const fr = person(svg, { x: 720, y: GY, h: 158, f: -1, op: 0 }); fr.face(tl, 0, 'frown', .01);
    const b1 = bub(svg, 250, 100, 210, 330, 176, '不是我干的！', { s: 24, c: INKT }), b2 = bub(svg, 250, 100, 300, 330, 176, '是我里面那个东西干的', { s: 22, c: INKT });

    // 进了摩尼教，一呆 9 年
    POP(tl, cMa, t0 + .2); au.show(tl, tE + .1, .6); au.breathe(tl, tE, END);
    POP(tl, cal.g, tNi); on(tl, l9, tNi + .3, .4); cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .24, ease: 'power2.in' }, tNi + .4 + i * .26));
    au.face(tl, tDr, 'smile'); au.nod(tl, tDr + .3, 2, 6);
    // 花瓶碰倒、摔裂
    tl.to([cal.g, l9], { opacity: 0, duration: .4 }, tOn); on(tl, va, tOn + .3, .4);
    au.pose(tl, tSi + .1, 'reach', .3, { lean: 6 }); tl.to(va._v, { rotation: 80, svgOrigin: `514 ${GY - 62}`, duration: .35, ease: 'power2.in' }, tSi + .4);
    tl.to(va._v, { y: 58, duration: .28, ease: 'power2.in' }, tSi + .62); tl.set(va._v, { opacity: 0 }, tSi + .92); tl.set(shard, { opacity: 1 }, tSi + .92);
    tl.fromTo(shard, { y: -6 }, { y: 0, duration: .2, ease: 'bounce.out', immediateRender: false }, tSi + .92); au.face(tl, tSi + .6, 'wow'); au.pose(tl, tSi + .8, 'stand', .4);
    // 不是你，是你里面一股黑暗的力量
    on(tl, ring, tNy, .4); on(tl, lNy, tNy + .2, .4);
    POP(tl, dk, tDk + .5); on(tl, lDk, tDk + .8, .4); tl.to(dk, { scale: 1.18, svgOrigin: dk._o, duration: .6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tDk + 1);
    // 你本人是无辜的——这说法让他很舒服
    fadeOut(tl, lNy, tIn - .2, .3); on(tl, lIn, tIn + .1, .4); au.pose(tl, tIn, 'open', .4); au.face(tl, tIn + .1, 'smile');
    au.pose(tl, tCo + .2, 'relax', .6, { lean: -8, head: -6 }); au.face(tl, tCo + .2, 'content'); sparkle(tl, svg, 300, GY - 190, tCo + .6, { r: 24 });
    // 做错了事，不用承认：是我里面那个东西干的
    tl.to([ring, lIn, lDk], { opacity: 0, duration: .4 }, tWr - .2); fr.show(tl, tWr, .5); fr.walk(tl, tWr, 620, .9, { stride: 48 }); fr.pose(tl, tWr + 1, 'point', .4, { a1: 50, e1: 10 });
    POP(tl, b1, tNa + .1); au.pose(tl, tNa, 'stand', .4); au.face(tl, tNa + .1, 'talkf');
    au.to(tl, tNa + .4, .16, { head: -8 }); au.to(tl, tNa + .56, .16, { head: 8 }); au.to(tl, tNa + .72, .16, { head: 0 });
    UNPOP(tl, b1, tTh - .1); POP(tl, b2, tTh + .1); au.pose(tl, tTh + .1, 'stand', .4, { a1: 30, e1: 120 }); au.face(tl, tTh + .2, 'grin');
    tl.to(dk, { scale: 1.35, svgOrigin: dk._o, duration: .4, yoyo: true, repeat: 1 }, tTh + .4); fr.face(tl, tTh + .8, 'angry');
  };

  // ════════ 今天没人信摩尼教了，这句话我们天天都在说：只是换了个词 ════════
  // ── 左上“摩尼教”被划掉；一个今天的人出来，一句一句往外推：右边三行——“不是我的问题”→ 原生家庭；“不是我脾气差”→ 压力大；
  //    “不是我不接近神”→ 状态不好。每说一句他就耸耸肩、指向旁边
  A.blame2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDa = OPT(AT, s, 'daily', t0 + 2.3), tWd = OPT(AT, s, 'word', tDa + 2.9), tP1 = OPT(AT, s, 'p1', tWd + 1.8), tF1 = OPT(AT, s, 'f1', tP1 + 1.2),
      tP2 = OPT(AT, s, 'p2', tF1 + 1.8), tF2 = OPT(AT, s, 'f2', tP2 + 1.2), tP3 = OPT(AT, s, 'p3', tF2 + 2), tF3 = OPT(AT, s, 'f3', tP3 + 1.6), END = tF3 + 2.2;
    ground(svg, 40, 960, GY, { a: .3 });
    const cMa = chip(svg, 190, 56, '摩尼教', { icon: dualIC, c: SOFTT, s: 22 }), xMa = crossX(svg, 190, 56, 30), lWd = L(svg, 190, 112, '换了一个词', SOFTT, 20);
    const me = person(svg, { x: 200, y: GY, h: 164, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const wIC = (g, x, y, c = REDT) => P(g, `M${x - 11},${y + 10} L${x - 7},${y - 5} L${x + 7},${y - 5} L${x + 11},${y + 10} Z M${x - 4},${y - 5} Q${x},${y - 13} ${x + 4},${y - 5}`, { c, w: 1.8, fill: 'rgba(224,104,90,.15)' });
    const bIC = (g, x, y, c = REDT) => { mk('rect', { x: x - 12, y: y - 7, width: 22, height: 14, rx: 2, fill: 'none', stroke: c, 'stroke-width': 1.8 }, g); mk('rect', { x: x + 10, y: y - 3, width: 3, height: 6, fill: c }, g); mk('rect', { x: x - 10, y: y - 5, width: 5, height: 10, fill: c }, g); };
    const hIC = (g, x, y) => IC.home(g, x, y, REDT);
    const ROWS = [['不是我的问题', '原生家庭', hIC], ['不是我脾气差', '压力大', wIC], ['不是我不接近神', '状态不好', bIC]];
    const R = ROWS.map(([a, b, ic], i) => { const y = 124 + i * 78; return { a: chip(svg, 560, y, a, { c: COOLT, s: 22 }), ar: arrowG(svg, 676, y, 726, y, { c: SOFTT, w: 2.4 }), b: chip(svg, 832, y, b, { icon: ic, c: REDT, bc: REDT, s: 22 }) }; });
    R.forEach(r => gsap.set(r.ar, { opacity: 0 }));
    // 摩尼教没人信了
    POP(tl, cMa, tE + .2); drawX(tl, xMa, t0 + 1); me.show(tl, tE + .1, .6); me.breathe(tl, tE, END); me.to(tl, t0 + .3, .4, { head: -14 }); me.face(tl, t0 + 1.1, 'neutral');
    me.to(tl, tDa, .4, { head: 0 }); me.face(tl, tDa + .3, 'smile');
    on(tl, lWd, tWd + .2, .4);
    // 一句一句往外推
    [[tP1, tF1], [tP2, tF2], [tP3, tF3]].forEach(([tp, tf], i) => { const r = R[i]; POP(tl, r.a, tp + .05); me.face(tl, tp + .05, 'talk'); me.pose(tl, tp + .1, 'shrug', .35);
      on(tl, r.ar, tf - .1, .3); POP(tl, r.b, tf + .1); me.pose(tl, tf + .1, 'point', .35, { a1: 100, e1: 10 }); me.face(tl, tf + .3, 'grin'); me.pose(tl, tf + 1, 'stand', .4); });
    tl.to([cMa, xMa, lWd], { opacity: .3, duration: .5 }, tP1);
  };

  // ════════ “不是我偷的，是我这双手偷的”——多荒谬啊 ════════
  // ── 一个水果摊。一个人走过去，顺手拿了一个苹果就走；被叫住，他摇头：“不是我偷的！”
  //    再把两只手举起来（手上亮起来）：“是我这双手偷的！”——上面一行字：多荒谬啊
  A.hands2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSt = OPT(AT, s, 'stole', t0 + 3.6), tNm = OPT(AT, s, 'notme', tSt + 2), tHd = OPT(AT, s, 'hands', tNm + 2.4), tAb = OPT(AT, s, 'absurd', tHd + 2.1), END = tAb + 1.6;
    ground(svg, 40, 960, GY, { a: .3 });
    const st = mk('g', { opacity: 0 }, svg); P(st, `M640,${GY} L640,${GY - 70} M820,${GY} L820,${GY - 70} M620,${GY - 70} L840,${GY - 70} M640,${GY - 70} L640,${GY - 190} M820,${GY - 70} L820,${GY - 190}`, { c: '#bfae92', w: 3.2 });
    mk('path', { d: `M610,${GY - 190} L850,${GY - 190} L830,${GY - 160} L630,${GY - 160} Z`, fill: 'rgba(224,104,90,.25)', stroke: '#e8b4a8', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, st);
    const AP = [[668, 0], [694, 0], [720, 0], [746, 0], [772, 0], [681, -20], [707, -20], [733, -20], [759, -20]].map(([x, dy]) => { const c = mk('circle', { cx: x, cy: GY - 82 + dy, r: 11, fill: 'rgba(214,90,80,.55)', stroke: '#e88a80', 'stroke-width': 1.8 }, st); return c; });
    const own = person(svg, { x: 880, y: GY, h: 156, f: -1, op: 0 }); own.face(tl, 0, 'neutral', .01);
    const th = person(svg, { x: 420, y: GY, h: 160, op: 0 }); th.face(tl, 0, 'neutral', .01);
    const apH = held(mk('g', { opacity: 0 }, th.root)); mk('circle', { cx: 0, cy: 0, r: 11, fill: 'rgba(214,90,80,.55)', stroke: '#e88a80', 'stroke-width': 1.8 }, apH); th.hold(apH, 1, 10, -2);
    const b1 = bub(svg, 330, 92, 230, 410, 178, '不是我偷的！', { s: 24, c: INKT }), b2 = bub(svg, 330, 92, 290, 410, 178, '是我这双手偷的！', { s: 24, c: INKT });
    const hg = [glowW(svg, 0, 0, 30, { a: .7, op: 1 }), glowW(svg, 0, 0, 30, { a: .7, op: 1 })]; hg.forEach(g => gsap.set(g.W, { opacity: 0 }));
    const lAb = L(svg, 500, 300 - 236, '多荒谬啊', REDT, 30), q = qm(svg, 640, 140, 54);

    on(tl, st, tE, .6); own.show(tl, tE + .1, .6); own.breathe(tl, tE, END); th.show(tl, tE + .2, .6); th.breathe(tl, tE, END);
    th.walk(tl, t0 + .4, 600, 1.6, { stride: 58 });
    // 偷了一个东西
    th.pose(tl, tSt, 'reach', .35); tl.set(AP[8], { opacity: 0 }, tSt + .35); popC(tl, apH, tSt + .35, .2); th.pose(tl, tSt + .7, 'stand', .35, { a1: 20, e1: 60 });
    th.turn(tl, tSt + 1, -1); th.walk(tl, tSt + 1.1, 470, .9, { stride: 50 }); own.face(tl, tSt + .8, 'angry'); own.pose(tl, tSt + .9, 'point', .4);
    // 不是我偷的
    th.turn(tl, tNm - .2, 1); POP(tl, b1, tNm + .1); th.face(tl, tNm + .1, 'talkf');
    th.to(tl, tNm + .5, .16, { head: -8 }); th.to(tl, tNm + .66, .16, { head: 8 }); th.to(tl, tNm + .82, .16, { head: -8 }); th.to(tl, tNm + .98, .16, { head: 0 });
    // 是我这双手偷的：两只手举起来，亮了
    UNPOP(tl, b1, tHd - .1); POP(tl, b2, tHd + .1); th.pose(tl, tHd, 'up', .4, { a1: 150, e1: 20, a2: 210, e2: -20 }); tl.to(apH, { opacity: 0, duration: .2 }, tHd);
    th.face(tl, tHd + .2, 'grin');
    const hp = [[490, GY - 160], [450, GY - 160]]; hg.forEach((g, i) => { gsap.set(g.W, { x: hp[i][0], y: hp[i][1] }); tl.to(g.W, { opacity: 1, duration: .4 }, tHd + .4); });
    // 多荒谬啊
    on(tl, lAb, tAb, .4); POP(tl, q, tAb + .3); own.face(tl, tAb + .2, 'frown'); own.pose(tl, tAb + .2, 'shrug', .4);
  };

  // ════════ 这些年他妈在干什么：哭、祷告；去求主教——“现在劝也没用，你就为他祷告吧”；她不走，继续哭着求 ════════
  // ── 左上一团光。莫妮卡跪着祷告、流泪，日历一页页翻（很多年）。右边来了一位主教（主教帽），她起身过去求他：“求您劝劝我儿子”；
  //    主教点头，又摇头：“现在劝也没用，他听不进去”，指指上面的光：“你就为他祷告吧”。她不走，跪下来哭着求，主教直冒汗
  A.monica2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCr = OPT(AT, s, 'cry', t0 + 2.2), tYr = OPT(AT, s, 'years', tCr + 1.9), tBi = OPT(AT, s, 'bish', tYr + 2.9), tAs = OPT(AT, s, 'ask', tBi + 1.7),
      tWi = OPT(AT, s, 'wise', tAs + 2), tNu = OPT(AT, s, 'noUse', tWi + 1.9), tPr = OPT(AT, s, 'pray', tNu + 3.1), tSt = OPT(AT, s, 'stay', tPr + 2), tBg = OPT(AT, s, 'beg', tSt + .9), END = tBg + 1.8;
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = glowW(svg, 120, 70, 50, { a: .8, rays: 10, op: 1 }); gsap.set(lt.W, { opacity: 0 });
    const mo = person(svg, { x: 220, y: GY, h: 150, dress: true, op: 0 }); mo.pose(tl, 0, 'kneelPray', .01); mo.face(tl, 0, 'sad', .01);
    const cal = calendarG(svg, 430, 120, 6), lYr = L(svg, 430, 202, '很多年', SOFTT, 22);
    const bp = person(svg, { x: 780, y: GY, h: 172, beard: true, mitre: true, f: -1, op: 0 }); bp.face(tl, 0, 'neutral', .01);
    const b1 = bub(svg, 470, 92, 250, 560, 186, '求您劝劝我儿子', { s: 22, c: INKT }), b2 = bub(svg, 730, 86, 330, 770, 168, '现在劝也没用，他听不进去', { s: 22, c: INKT }), b3 = bub(svg, 730, 86, 260, 770, 168, '你就为他祷告吧', { s: 22, c: GOLDT });
    const ln = pointTo(svg, 720, 120, 170, 78, GOLDT);

    // 哭、祷告，很多年
    on(tl, lt.W, tE, 1); mo.show(tl, tE + .1, .7); mo.breathe(tl, tE, END); mo.face(tl, tCr, 'cry'); mo.tears(tl, tCr + .2, tBi - tCr - .2);
    POP(tl, cal.g, tYr); on(tl, lYr, tYr + 1, .4); cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .26, ease: 'power2.in' }, tYr + .3 + i * .3));
    // 去找主教
    tl.to([cal.g, lYr], { opacity: 0, duration: .4 }, tBi - .2); bp.show(tl, tBi, .6); bp.breathe(tl, tBi, END);
    mo.pose(tl, tBi + .2, 'stand', .5); mo.face(tl, tBi + .3, 'worry'); mo.walk(tl, tBi + .6, 560, 1.2, { stride: 50 });
    POP(tl, b1, tAs + .1); mo.pose(tl, tAs, 'pray', .4); mo.face(tl, tAs + .1, 'talk');
    // 主教很有见识：现在劝也没用
    UNPOP(tl, b1, tWi - .1); bp.nod(tl, tWi + .2, 2, 8); bp.face(tl, tWi, 'content');
    POP(tl, b2, tNu + .1); bp.face(tl, tNu + .1, 'talk'); bp.to(tl, tNu + .5, .18, { head: -8 }); bp.to(tl, tNu + .68, .18, { head: 8 }); bp.to(tl, tNu + .86, .18, { head: 0 }); mo.face(tl, tNu + .4, 'sad');
    // 你就为他祷告吧
    UNPOP(tl, b2, tPr - .1); POP(tl, b3, tPr + .1); bp.pose(tl, tPr + .1, 'pointUp', .45); bp.face(tl, tPr + .2, 'smile'); on(tl, ln, tPr + .5, .4); pulse(tl, lt, tPr + .6, 1.12, 1, .4);
    // 她不走，跪下来哭着求；主教招架不住
    UNPOP(tl, b3, tSt); fadeOut(tl, ln, tSt, .4); mo.face(tl, tSt + .1, 'cry'); mo.to(tl, tSt + .2, .2, { head: -8 }); mo.to(tl, tSt + .4, .2, { head: 8 }); mo.to(tl, tSt + .6, .2, { head: 0 });
    mo.pose(tl, tBg, 'kneelPray', .5); mo.tears(tl, tBg + .3, END - tBg - .3); bp.pose(tl, tBg + .5, 'stand', .4, { lean: -8 }); bp.face(tl, tBg + .6, 'worry'); bp.sweat(tl, tBg + .8, 1.2);
  };

  // ════════ 29 岁去罗马：他妈追到海边——他骗她去小教堂歇一晚，半夜坐船走了 ════════
  // ── 左边海边的小教堂（空十字架），右边海上一条船。他提着包往码头走（“去罗马”）；他妈妈追过来，拉住他、又指指船（要么拉回去，要么一起走）。
  //    他想了想（问号），撒谎：“船上有个朋友”“你先去小教堂歇一晚”；她进了小教堂。天黑了，他上船，船开走了。
  //    天亮了，她跑到岸边——船早没了。上面一行一行：快 30 岁的人了、半夜溜走
  A.harbor2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNo = OPT(AT, s, 'no', t0 + 2), tCh = OPT(AT, s, 'chase', tNo + 1.3), tPu = OPT(AT, s, 'pull', tCh + 1.5), tGo = OPT(AT, s, 'go', tPu + 1.1),
      tHw = OPT(AT, s, 'how', tGo + 1.5), tLi = OPT(AT, s, 'lie', tHw + 1.3), tFr = OPT(AT, s, 'friend', tLi + 1.4), tCp = OPT(AT, s, 'chapel', tFr + 1.8), tNx = OPT(AT, s, 'next', tCp + 3.1),
      tSa = OPT(AT, s, 'sailed', tNx + 2), tAg = OPT(AT, s, 'age', tSa + 1.4), tFo = OPT(AT, s, 'fooled', tAg + 3.8), tNi = OPT(AT, s, 'night', tFo + 1.7), END = tNi + 1.6;
    ground(svg, 30, 590, GY, { a: .3 });
    const { seaG, bob, churchG } = window.FIG18H, { shipG } = window.FIG20H;
    const sea = seaG(svg, 590, 990, GY - 6, 3), ch = churchG(svg, 120, GY, 150, 104).g, ship = shipG(svg, 790, GY - 8, 1.5);
    const lRo = L(svg, 790, 96, '去罗马', SOFTT, 22), arR = arrowG(svg, 700, 120, 900, 120, { c: SOFTT, w: 2.4, dash: '6 6' }); gsap.set(arR, { opacity: 0 });
    const au = person(svg, { x: 330, y: GY, h: 162, op: 0 }); au.face(tl, 0, 'neutral', .01);
    const bag = held(mk('g', {}, au.root)); mk('rect', { x: -11, y: -6, width: 22, height: 18, rx: 4, fill: 'rgba(160,136,104,.45)', stroke: '#c8b090', 'stroke-width': 1.8 }, bag); au.hold(bag, 2, 0, 8);
    const mo = person(svg, { x: 262, y: GY, h: 150, dress: true, op: 0 }); mo.face(tl, 0, 'worry', .01);
    const q = qm(svg, 520, 150, 44);
    const b1 = bub(svg, 600, 92, 230, 530, 178, '船上有个朋友', { s: 22, c: INKT }), b2 = bub(svg, 600, 92, 290, 530, 178, '你先去小教堂歇一晚', { s: 22, c: INKT });
    const nc = nightCover(svg, 930, 66);
    const cA = chip(svg, 330, 62, '快 30 岁的人了', { c: SOFTT }), cB = chip(svg, 330, 120, '半夜溜走', { c: REDT, bc: REDT });

    // 去罗马
    on(tl, [sea.g, ch, ship], tE, .7); bob(tl, sea.ws, tE, END); tl.to(ship, { y: 4, duration: 1.1, yoyo: true, repeat: Math.max(1, Math.floor((tSa - tE) / 1.1)), ease: 'sine.inOut' }, tE);
    au.show(tl, tE + .1, .6); au.breathe(tl, tE, END); au.walk(tl, t0 + .1, 500, 1.5, { stride: 56 }); on(tl, arR, t0 + .4, .4); on(tl, lRo, t0 + .6, .4);
    // 他妈不同意，追到海边
    tl.to([arR, lRo], { opacity: 0, duration: .4 }, tNo); mo.show(tl, tNo, .6); mo.breathe(tl, tNo, END); mo.pose(tl, tNo + .1, 'open', .4); mo.face(tl, tNo + .2, 'worry');
    au.turn(tl, tNo + .4, -1); mo.walk(tl, tCh + .1, 430, 1.2, { stride: 62 });
    // 要么拉回去，要么一起走
    mo.pose(tl, tPu, 'reach', .35); au.to(tl, tPu + .3, .3, { x: 486 }); mo.to(tl, tPu + .3, .3, { x: 420 }); au.face(tl, tPu + .2, 'worry');
    mo.pose(tl, tGo, 'point', .4, { a1: 100, e1: 10 }); mo.face(tl, tGo + .1, 'talk');
    // 他怎么办？——撒谎
    POP(tl, q, tHw + .1); mo.pose(tl, tHw, 'stand', .4); UNPOP(tl, q, tLi + .1);
    au.face(tl, tLi + .2, 'talkh'); POP(tl, b1, tFr + .1); au.pose(tl, tFr + .1, 'open', .4);
    UNPOP(tl, b1, tCp - .1); POP(tl, b2, tCp + .1); au.pose(tl, tCp + .1, 'point', .4, { a1: 100, e1: 10 });
    // 她进了小教堂；天黑，他上船，船开走
    UNPOP(tl, b2, tCp + 1.6); mo.turn(tl, tCp + 1.2, -1); mo.face(tl, tCp + 1.2, 'content'); mo.walk(tl, tCp + 1.4, 130, 1.4, { stride: 56 }); tl.to(mo.outer, { opacity: 0, duration: .4 }, tCp + 2.6);
    on(tl, nc, tCp + 2.4, .6); au.turn(tl, tCp + 2.4, 1); au.walk(tl, tCp + 2.6, 720, .9, { stride: 50 }); tl.to(au.outer, { opacity: 0, duration: .3 }, tCp + 3.3);
    tl.to(ship, { x: 150, scale: .55, svgOrigin: `${790} ${GY - 8}`, duration: 2.2, ease: 'power1.in' }, tCp + 3.4);
    // 第二天：船已经开了
    tl.to(nc, { opacity: 0, duration: .7 }, tNx); mo.show(tl, tNx + .2, .5); mo.turn(tl, tNx + .2, 1, .01); mo.face(tl, tNx + .2, 'neutral'); mo.walk(tl, tNx + .4, 520, 1.6, { stride: 62 });
    tl.to(ship, { opacity: 0, duration: .8 }, tSa); mo.face(tl, tSa + .2, 'wow'); mo.pose(tl, tSa + .2, 'reach', .4); mo.face(tl, tSa + 1.2, 'cry'); mo.tears(tl, tSa + 1.4, END - tSa - 1.4);
    // 快 30 岁的人了……半夜溜走
    POP(tl, cA, tAg + .1); POP(tl, cB, tNi + .1);
  };
  // ════════════════ 第三批（self2a 后半：30 岁的米兰 → 希波） ════════════════
  // 宫殿门面：底座、n 根柱子、横梁、三角楣（x0..x1，地面 gy，柱高 h）
  const palaceG = (par, x0, x1, gy, h = 150, n = 4) => { const g = mk('g', { opacity: 0 }, par), w = x1 - x0, cx = (x0 + x1) / 2, top = gy - h;
    mk('rect', { x: x0 - 18, y: gy - 9, width: w + 36, height: 9, fill: 'rgba(30,26,22,.6)', stroke: SOFTT, 'stroke-width': 2 }, g);
    for (let i = 0; i < n; i++) { const x = x0 + 16 + i * (w - 32) / (n - 1);
      mk('rect', { x: x - 9, y: top + 16, width: 18, height: h - 25, fill: 'rgba(205,191,163,.07)', stroke: SOFTT, 'stroke-width': 2 }, g);
      P(g, `M${x - 13},${top + 16} L${x + 13},${top + 16} M${x - 13},${gy - 9} L${x + 13},${gy - 9}`, { c: SOFTT, w: 2.2 }); }
    mk('rect', { x: x0 - 10, y: top, width: w + 20, height: 16, fill: 'rgba(30,26,22,.7)', stroke: SOFTT, 'stroke-width': 2.2 }, g);
    mk('path', { d: `M${x0 - 20},${top} L${cx},${top - w * .2} L${x1 + 20},${top} Z`, fill: 'rgba(30,26,22,.7)', stroke: SOFTT, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
    g._peak = top - w * .2; g._top = top; return g; };
  // 手里拿的一张稿子
  const paperH = (par, w = 28, h = 36) => { const g = held(mk('g', { opacity: 0 }, par));
    mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 2, fill: 'rgba(246,231,196,.16)', stroke: '#e8dcc4', 'stroke-width': 1.6 }, g);
    for (let i = 0; i < 4; i++) P(g, `M${-w / 2 + 5},${-h / 2 + 8 + i * 7} L${w / 2 - (i === 3 ? 11 : 5)},${-h / 2 + 8 + i * 7}`, { c: 'rgba(232,220,196,.6)', w: 1.2 });
    return g; };
  // 一支鹅毛笔（拿在手 1 上）
  const quillOn = p => { const q = mk('path', { d: 'M0,0 L16,-26 Q22,-40 14,-46 Q8,-34 2,-26', fill: 'rgba(241,232,214,.25)', stroke: '#f1e8d6', 'stroke-width': 2, opacity: 0 }, p.root); p.hold(q, 1); return q; };
  // 坐着写字：手一下一下地动
  const scribble = (tl, p, t, d, b = SIT) => { const n = Math.max(1, Math.floor(d / .36)); for (let k = 0; k < n; k++) { p.to(tl, t + k * .36, .18, { a1: b.a1 + 5, e1: b.e1 - 10 }, 'sine.inOut'); p.to(tl, t + k * .36 + .18, .18, { a1: b.a1, e1: b.e1 }, 'sine.inOut'); } };
  // 鼓掌
  const clap = (tl, p, t, d) => { const n = Math.max(1, Math.floor(d / .3)); for (let k = 0; k < n; k++) { p.to(tl, t + k * .3, .14, { a1: 76, e1: 66, a2: 68, e2: 74 }, 'sine.in'); p.to(tl, t + k * .3 + .14, .16, { a1: 56, e1: 34, a2: 48, e2: 40 }, 'sine.out'); } };
  // 一个音符（底下圆头中心 x, y）
  const noteG = (par, x, y, s = 1, c = GOLDT) => { const g = mk('g', { opacity: 0 }, par);
    mk('ellipse', { cx: x, cy: y, rx: 7 * s, ry: 5 * s, transform: `rotate(-20 ${x} ${y})`, fill: c }, g);
    P(g, `M${x + 6 * s},${y - 2 * s} L${x + 6 * s},${y - 30 * s} Q${x + 14 * s},${y - 24 * s} ${x + 18 * s},${y - 14 * s}`, { c, w: 2.2 }); g._o = `${x} ${y}`; return g; };
  // 床（x0..x1，地面 gy，床面高 h；床头在左边，hr 为真就在右边）
  const bedG = (par, x0, x1, gy, h = 46, hr = false) => { const g = mk('g', { opacity: 0 }, par), top = gy - h, xh = hr ? x1 : x0, xf = hr ? x0 : x1, px = hr ? x1 - 52 : x0 + 6;
    P(g, `M${xh},${gy} L${xh},${top - 52} M${xf},${gy} L${xf},${top - 14}`, { c: '#bfae92', w: 3.2 });
    mk('rect', { x: x0, y: top, width: x1 - x0, height: 16, rx: 5, fill: 'rgba(191,174,146,.22)', stroke: '#bfae92', 'stroke-width': 2.4 }, g);
    mk('rect', { x: px, y: top - 13, width: 46, height: 13, rx: 6, fill: 'rgba(232,220,196,.22)', stroke: '#e8dcc4', 'stroke-width': 1.8 }, g);
    g._top = top; return g; };
  // 闹钟（中心 x, y）：g.hm 分针、g.hh 时针
  const clockG = (par, x, y, r = 24) => { const g = mk('g', { opacity: 0 }, par);
    mk('circle', { cx: x, cy: y, r, fill: 'rgba(20,20,26,.75)', stroke: '#e8dcc4', 'stroke-width': 2.4 }, g);
    P(g, `M${x - r * .95},${y - r * .55} Q${x - r * .9},${y - r * 1.1} ${x - r * .35},${y - r * 1.05} M${x + r * .95},${y - r * .55} Q${x + r * .9},${y - r * 1.1} ${x + r * .35},${y - r * 1.05} M${x - r * .55},${y + r * .85} l-6,9 M${x + r * .55},${y + r * .85} l6,9`, { c: '#e8dcc4', w: 2.2 });
    g.hm = P(g, `M${x},${y} L${x},${y - r * .78}`, { c: GOLDT, w: 2.2 }); g.hh = P(g, `M${x},${y} L${x + r * .45},${y}`, { c: '#e8dcc4', w: 3 });
    g._o = `${x} ${y}`; return g; };
  // 窗户（中心 x, y）：里面一轮会升起来的太阳 g.sun、天色 g.sky
  const windowG = (par, x, y, w = 110, h = 90) => { const g = mk('g', { opacity: 0 }, par), id = 'wc' + (window.__wc = (window.__wc || 0) + 1);
    const cp = mk('clipPath', { id }, g); mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h }, cp);
    g.sky = mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, fill: 'rgba(28,34,60,.7)' }, g);
    const inner = mk('g', { 'clip-path': `url(#${id})` }, g); g.sun = mk('circle', { cx: x + w * .18, cy: y + h * .62, r: 15, fill: 'rgba(255,214,140,.9)' }, inner);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, fill: 'none', stroke: '#bfae92', 'stroke-width': 3 }, g);
    P(g, `M${x},${y - h / 2} L${x},${y + h / 2} M${x - w / 2},${y} L${x + w / 2},${y}`, { c: '#bfae92', w: 2.4 }); g._y = y; g._h = h; return g; };
  // 一团灰雾（“犹豫”）
  const fogG = (par, x, y, r, k = 0) => { const g = mk('g', { opacity: 0 }, par), j = .12 * Math.sin(k * 1.7);
    [[-.62, .18, .58], [0, -.16, .74], [.6, .12, .56], [-.1, .3, .62]].forEach(([dx, dy, q], i) => mk('circle', { cx: x + (dx + (i % 2 ? j : -j)) * r, cy: y + dy * r, r: q * r, fill: 'rgba(214,214,226,.20)', stroke: 'rgba(232,232,242,.38)', 'stroke-width': 1.2 }, g));
    g._o = `${x} ${y}`; return g; };
  // 往左上的台阶（底在 x0，往左一级级升高）
  const stairsL = (par, x0, y0, n, w, h, c = SOFTT) => { let d = `M${x0 + 30},${y0} L${x0},${y0}`; for (let i = 0; i < n; i++) d += ` l0,${-h} l${-w},0`; return P(par, d, { c, w: 3, op: 0 }); };
  // 一块砖（中心 x, y）
  const brickG = (par, x, y, w = 42, h = 26) => { const g = mk('g', { opacity: 0 }, par); mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 3, fill: 'rgba(160,120,90,.35)', stroke: '#c8a080', 'stroke-width': 2 }, g);
    text(g, x, y + 6, '?', { s: 16, c: '#e8cfae', font: 'Noto Serif SC', wt: 700 }); g._o = `${x} ${y}`; return g; };
  // 一扇光的门（“天国”：拱门里满是光）
  const gateG = (par, x, gy, w = 110, h = 170) => { const g = mk('g', { opacity: 0 }, par);
    const lt = glowW(g, x, gy - h * .45, w * .75, { a: .8, rays: 0, op: 1 });
    mk('path', { d: `M${x - w / 2},${gy} L${x - w / 2},${gy - h + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w / 2},${gy - h + w / 2} L${x + w / 2},${gy}`, fill: 'rgba(255,226,160,.12)', stroke: GOLDT, 'stroke-width': 3 }, g); g.lt = lt; return g; };
  // 主教冠（单独的一个，中心底边 x, y）
  const mitreG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 13 * s},${y} L${x - 10 * s},${y - 24 * s} Q${x},${y - 38 * s} ${x + 10 * s},${y - 24 * s} L${x + 13 * s},${y} Z`, fill: 'rgba(243,211,140,.15)', stroke: GOLDT, 'stroke-width': 2.2, 'stroke-dasharray': '4 3' }, g); g._o = `${x} ${y}`; return g; };

  // ════════ 30 岁：米兰的修辞学教授——北非小城凑钱读书的孩子，坐到了帝国的中心 ════════
  // ── 右边一座宫殿（米兰，皇帝住的地方：楣上一顶金冠，柱子中间站着戴冠的皇帝）；左边奥古斯丁：30 岁 · 修辞学教授，盖一个“官方任命”的章；
  //    坐到桌前写颂词、站起来演讲；一下子压暗——左边一个北非小城、一个拿着书的孩子，家里凑的几枚钱，一条金色虚线一直通到宫殿；
  //    亮回来：帝国的中心，他在给皇帝写稿子；他爸（淡淡的，像回忆）弯着腰跟人借钱，最后抬头望着宫殿笑了
  A.prof2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPo = OPT(AT, s, 'pos', t0 + 2.7), tEm = OPT(AT, s, 'emp', tPo + 2.2), tOf = OPT(AT, s, 'off', tEm + 2.7), tJb = OPT(AT, s, 'job', tOf + 2.8),
      tOd = OPT(AT, s, 'ode', tJb + 3), tSp = OPT(AT, s, 'sp', tJb + 4.5), tTw = OPT(AT, s, 'town', tSp + 1.4), tCe = OPT(AT, s, 'cen', tTw + 5.2), tDa = OPT(AT, s, 'dad', tCe + 4),
      tDy = OPT(AT, s, 'day', tDa + 2), END = tDy + 3;
    ground(svg, 30, 970, GY, { a: .3 });
    const PL = mk('g', {}, svg), pal = palaceG(PL, 630, 930, GY, 156), cr = crown(PL, 780, pal._top - 8, .7);
    const emp = person(PL, { x: 780, y: GY - 9, h: 128, op: 0 }); emp.face(tl, 0, 'content', .01);
    const eh = emp.headAt(), ecr = crown(PL, eh[0], eh[1] - emp.HR * .78, .42);
    const lMi = L(svg, 780, 54, '米兰', GOLDT, 30), lEm = L(svg, 780, 90, '皇帝住的地方', SOFTT, 20), lCe = L(svg, 780, 388, '帝国的中心', GOLDT, 22);
    const au = person(svg, { x: 400, y: GY, h: 164, op: 0 }); au.face(tl, 0, 'neutral', .01);
    const l30 = L(svg, 220, 92, '30 岁', GOLDT, 32), cPr = chip(svg, 220, 146, '修辞学教授', { icon: IC.cap, c: GOLDT, s: 22 }), stp = stamp(svg, 220, 226, '官方任命', { s: 24 });
    const DS = mk('g', {}, svg), top = GY - au.SH - au.H * .16, ch = chair(DS, au, 400, GY, 1, { op: 0 }), dk = desk(DS, 446, 560, top, GY, { op: 0 });
    const sheet = mk('g', { opacity: 0 }, DS); mk('rect', { x: 486, y: top - 46, width: 46, height: 42, rx: 2, fill: 'rgba(246,231,196,.12)', stroke: '#e8dcc4', 'stroke-width': 1.6 }, sheet);
    const lines = [0, 1, 2, 3].map(i => P(DS, `M492,${top - 36 + i * 8} L${i === 3 ? 512 : 526},${top - 36 + i * 8}`, { c: INKT, w: 1.4, op: 0 }));
    const cOd = chip(svg, 509, top - 84, '颂词', { c: GOLDT, s: 22 });
    svg.appendChild(au.outer); const qu = quillOn(au);
    const hA = au.headAt(), arcs = [0, 1, 2].map(i => P(svg, `M${hA[0] + 30 + i * 13},${hA[1] - 12 - i * 6} Q${hA[0] + 40 + i * 15},${hA[1] + 4} ${hA[0] + 30 + i * 13},${hA[1] + 20 + i * 6}`, { c: SOFTT, w: 2.2, op: 0 }));
    // 回忆：北非小城、读书的孩子、他爸借钱
    const TW = mk('g', { opacity: 0 }, svg); house(TW, 110, GY, 120, 74, { op: 1 }); const lTw = L(svg, 110, 196, '北非小城', SOFTT, 20);
    const kid = person(svg, { x: 210, y: GY, h: 96, kind: 'child', op: 0 }); kid.face(tl, 0, 'smile', .01); const kb = bookH(kid.root, .4); kid.hold(kb, 1, 8, -4);
    const road = arrowG(svg, 170, 150, 612, 138, { c: GOLDT, w: 2.4, dash: '7 7' }); gsap.set(road, { opacity: 0 });
    const dad = person(svg, { x: 240, y: GY, h: 158, beard: true, op: 0 }); dad.face(tl, 0, 'worry', .01);
    const nb = person(svg, { x: 322, y: GY, h: 150, f: -1, op: 0 }); nb.face(tl, 0, 'neutral', .01);
    const lBo = L(svg, 282, 112, '到处借钱', SOFTT, 22);

    // 30 岁：米兰的修辞学教授
    au.show(tl, tE + .1, .6); au.breathe(tl, tE, END); on(tl, l30, t0 + .2, .4); au.face(tl, t0 + .3, 'smile');
    POP(tl, cPr, tPo + .4); au.pose(tl, tPo + .5, 'open', .4); on(tl, pal, tPo + .9, .8); on(tl, lMi, tPo + 1.1, .4);
    // 米兰：皇帝住的地方
    on(tl, cr, tEm + .1, .5); emp.show(tl, tEm + .4, .6); on(tl, ecr, tEm + .6, .4); on(tl, lEm, tEm + .7, .4); au.pose(tl, tEm + .4, 'stand', .4);
    // 官方任命
    stampIn(tl, stp, tOf + .5); au.face(tl, tOf + .6, 'grin');
    // 给皇帝和官员写颂词
    tl.to([l30, cPr, stp], { opacity: .3, duration: .5 }, tJb);
    on(tl, [ch, dk, sheet], tJb + .1, .5); au.pose(tl, tJb + .3, 'sit', .5, SIT); tl.set(qu, { opacity: 1 }, tJb + .55); au.face(tl, tJb + .5, 'neutral');
    lines.forEach((l, i) => drawOn(tl, l, tJb + 1 + i * .55, .5)); scribble(tl, au, tJb + 1, tSp - tJb - 1.3);
    POP(tl, cOd, tOd + .1); emp.face(tl, tOd + .2, 'happy');
    // 做演讲
    tl.to(qu, { opacity: 0, duration: .2 }, tSp - .1); au.pose(tl, tSp - .1, 'open', .45); au.face(tl, tSp, 'talk');
    arcs.forEach((a, i) => { on(tl, a, tSp + .3 + i * .15, .2); tl.to(a, { opacity: 0, duration: .4 }, tSp + 1.1 + i * .1); });
    // 一个北非小城凑了钱去读书的孩子（压暗，像回忆）
    tl.to([PL, DS, cOd, lMi, lEm, au.outer], { opacity: .16, duration: .6 }, tTw); tl.to([l30, cPr, stp], { opacity: 0, duration: .5 }, tTw); au.face(tl, tTw + .2, 'neutral');
    on(tl, TW, tTw + .3, .6); on(tl, lTw, tTw + .6, .4); kid.show(tl, tTw + .8, .5); tl.set(kb, { opacity: 1 }, tTw + .8); kid.breathe(tl, tTw + .8, tCe + 1);
    toss(tl, svg, 128, GY - 46, 206, GY - 60, tTw + 1.6, .6, 44); toss(tl, svg, 128, GY - 46, 210, GY - 58, tTw + 2.1, .6, 50);
    kid.face(tl, tTw + 2.4, 'happy'); kid.hop(tl, tTw + 2.5, 8, 1, .2); on(tl, road, tTw + 3, .8);
    // 30 岁：在帝国的中心给皇帝写稿子
    tl.to([PL, DS, cOd, lMi, au.outer], { opacity: 1, duration: .6 }, tCe); on(tl, lCe, tCe + .5, .4); kid.fade(tl, tCe + .1, 0, .5);
    au.pose(tl, tCe + .2, 'sit', .5, SIT); tl.set(qu, { opacity: 1 }, tCe + .6); au.face(tl, tCe + .3, 'neutral'); scribble(tl, au, tCe + .8, tDa - tCe - .6);
    // 他爸到处借钱——一定是想看到这一天
    dad.show(tl, tDa, .6); dad.fade(tl, tDa + .6, .8, .3); nb.show(tl, tDa + .1, .6); on(tl, lBo, tDa + .5, .4); dad.pose(tl, tDa + .3, 'bow', .45);
    nb.pose(tl, tDa + .8, 'give', .4); toss(tl, svg, 296, GY - 98, 266, GY - 92, tDa + 1.1, .45, 22);
    nb.fade(tl, tDy, 0, .5); fadeOut(tl, lBo, tDy, .4); dad.pose(tl, tDy + .1, 'stand', .5); dad.to(tl, tDy + .4, .5, { head: -14 }); dad.face(tl, tDy + .4, 'content');
    sparkle(tl, svg, 780, 150, tDy + .7, { r: 34 }); hearts(tl, svg, 256, GY - 186, tDy + 1, 2);
  };

  // ════════ 歌颂皇帝的演讲：稿子上全是吹捧的话，很多是谎话——台下鼓掌的人也知道 ════════
  // ── 奥古斯丁头上一个问号（他快乐吗？）；右上一本《忏悔录》6.6.9（他自己记下的）；他拿着稿子走上讲台，冒汗、心怦怦跳；
  //    稿子放大到右上：一行行字、几颗金星（吹捧），盖一个红章“谎话”；台下三个人拍着手，头上一个想法泡泡：都知道是假的
  A.speech2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRc = OPT(AT, s, 'rec', t0 + 1.8), tGo = OPT(AT, s, 'go', tRc + 2.3), tAx = OPT(AT, s, 'anx', tGo + 4.3), tFl = OPT(AT, s, 'flat', tAx + 2.3),
      tLi = OPT(AT, s, 'lie', tFl + 3.8), tCl = OPT(AT, s, 'clap', tLi + 1.5), END = tCl + 3.4;
    ground(svg, 30, 970, GY, { a: .3 });
    const cols = mk('g', { opacity: 0 }, svg); [70, 150].forEach(x => { mk('rect', { x: x - 9, y: GY - 196, width: 18, height: 188, fill: 'rgba(205,191,163,.06)', stroke: SOFTT, 'stroke-width': 1.8 }, cols); P(cols, `M${x - 13},${GY - 196} L${x + 13},${GY - 196}`, { c: SOFTT, w: 2 }); });
    const au = person(svg, { x: 290, y: GY, h: 164, op: 0 }); au.face(tl, 0, 'neutral', .01); const pp = paperH(au.root); au.hold(pp, 1, 8, -6);
    const q = qm(svg, 290, 148, 46);
    const bk = openBookG(svg, 830, 104, 1.2), lBk = L(svg, 830, 166, '《忏悔录》6.6.9', GOLDT, 20);
    const lec = lecternG(svg, 520, GY), cSp = chip(svg, 470, 54, '歌颂皇帝的演讲', { c: GOLDT, s: 22 });
    const PN = mk('g', { opacity: 0 }, svg); mk('rect', { x: 690, y: 34, width: 260, height: 156, rx: 6, fill: 'rgba(246,231,196,.07)', stroke: '#e8dcc4', 'stroke-width': 2 }, PN);
    const wl = [0, 1, 2, 3, 4].map(i => { const y = 64 + i * 25, x0 = 712, x1 = i === 4 ? 846 : 926; let d = `M${x0},${y}`; for (let x = x0; x < x1; x += 12) d += ' q3,-6 6,0 q3,6 6,0'; return P(PN, d, { c: 'rgba(232,220,196,.75)', w: 1.6, op: 0 }); });
    const sts = [[934, 62], [700, 114], [930, 140]].map(([x, y]) => { const g = mk('path', { d: starD(x, y, 10), fill: 'rgba(243,211,140,.6)', stroke: GOLDT, 'stroke-width': 1.4, opacity: 0 }, PN); g._o = `${x} ${y}`; return g; });
    const cFl = chip(svg, 610, 112, '吹捧', { c: GOLDT, s: 22 }), stp = stamp(svg, 820, 112, '谎话', { s: 34, rot: -12 });
    const aud = [660, 760, 860].map((x, i) => { const p = person(svg, { x, y: GY, h: 116 + (i % 2) * 8, f: -1, op: 0 }); p.face(tl, 0, 'neutral', .01); return p; });
    const thk = bub(svg, 770, 110, 240, 770, 206, '都知道是假的', { s: 22, c: COOLT, kind: 'think' });

    // 他自己快乐吗？
    au.show(tl, tE + .1, .6); popC(tl, pp, tE + .3); au.breathe(tl, tE, END); POP(tl, q, t0 + .2); au.face(tl, t0 + .3, 'neutral'); au.to(tl, t0 + .3, .4, { head: 8 });
    // 他自己记下的一件事
    UNPOP(tl, q, tRc); POP(tl, bk, tRc + .2); on(tl, lBk, tRc + .6, .4);
    // 有一天去发表歌颂皇帝的演讲
    tl.to([bk, lBk], { opacity: 0, duration: .5 }, tGo + .6); on(tl, [cols, lec], tGo, .6); POP(tl, cSp, tGo + 1.3);
    au.to(tl, tGo + .2, .3, { head: 0 }); au.walk(tl, tGo + .4, 440, 1.3, { stride: 50 }); au.pose(tl, tGo + 1.8, 'stand', .4, { a1: 50, e1: 70 });
    // 心里很焦虑
    const cA = au.chestAt(), hrt = heartG(svg, cA[0] + 4, cA[1] + 2, 9, { fill: 'rgba(224,104,90,.55)', c: REDT });
    au.face(tl, tAx, 'worry'); au.sweat(tl, tAx + .3, 1.6); on(tl, hrt, tAx + .2, .2); pulse(tl, hrt, tAx + .3, 1.45, 5, .16); tl.to(hrt, { opacity: 0, duration: .4 }, tLi + 1);
    // 稿子上写的都是吹捧的话
    on(tl, PN, tFl, .5); wl.forEach((w, i) => drawOn(tl, w, tFl + .2 + i * .25, .35)); sts.forEach((g, i) => popC(tl, g, tFl + 1 + i * .25)); POP(tl, cFl, tFl + 1.3);
    au.to(tl, tFl + .4, .3, { head: 12 });
    // 很多谎话
    stampIn(tl, stp, tLi + .2); au.face(tl, tLi + .3, 'sad'); au.sweat(tl, tLi + .6, 1.2);
    // 台下鼓掌的人也知道
    tl.to([PN, stp, cFl], { opacity: 0, duration: .5 }, tCl + .2); aud.forEach((p, i) => { p.show(tl, tCl + .1 + i * .12, .5); p.face(tl, tCl + .3, 'smile'); clap(tl, p, tCl + .5 + i * .08, 2.6); });
    POP(tl, thk, tCl + 1.2); aud.forEach((p, i) => p.face(tl, tCl + 1.3 + i * .1, 'grin')); au.face(tl, tCl + 1.4, 'frown');
  };

  // ════════ 米兰街头的乞丐：讨了几个钱、喝了点酒，乐呵呵的——“我们费这么大劲往上爬，图的不就是快乐？” ════════
  // ── 一条街（远处一排淡淡的房子）：奥古斯丁和朋友愁眉苦脸地走过来；街边坐着个乞丐，路人扔两个钱到碗里，他端起杯子喝一口，跟旁边的人哈哈大笑；
  //    奥古斯丁停下来、难受，转身跟朋友说话；街景淡去：左边一道往上的台阶，他抱着一大箱“野心”一级级往上爬，台阶顶上一颗心（快乐）；
  //    乞丐头上也冒出一颗小心——花几个小钱就到手了；他还在半道，顶上那颗心越飘越远；乞丐的心是虚的，他那颗心裂开——更假；
  //    最后压暗：一个今天的读者捧着书叹气（1600 年前）
  A.beggar2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSt = OPT(AT, s, 'st', t0 + 2), tBg = OPT(AT, s, 'beg', tSt + 1.5), tCo = OPT(AT, s, 'coin', tBg + 1.5), tDr = OPT(AT, s, 'drink', tCo + 2.4),
      tJk = OPT(AT, s, 'joke', tDr + 1), tSd = OPT(AT, s, 'sad', tJk + 2.1), tFr = OPT(AT, s, 'fr', tSd + 2.6), tEf = OPT(AT, s, 'eff', tFr + 3.5), tAm = OPT(AT, s, 'amb', tEf + 1.5),
      tJy = OPT(AT, s, 'joy', tAm + 2.2), tGt = OPT(AT, s, 'got', tJy + 2), tNo = OPT(AT, s, 'not', tGt + 2.9), tNv = OPT(AT, s, 'nev', tNo + 1.5), tHo = OPT(AT, s, 'hon', tNv + 2.2),
      tF1 = OPT(AT, s, 'fake1', tHo + 3.2), tF2 = OPT(AT, s, 'fake2', tF1 + 2.2), tMe = OPT(AT, s, 'me', tF2 + 3.4), tYr = OPT(AT, s, 'yr', tMe + 2.3), END = tYr + 2.6;
    ground(svg, 30, 970, GY, { a: .3 });
    const ST = mk('g', { opacity: 0 }, svg); [[90, 120, 96], [240, 110, 120], [790, 120, 104], [930, 100, 86]].forEach(([x, w, h]) => gsap.set(house(ST, x, GY, w, h, { op: 1 }).g, { opacity: .3 }));
    // 台阶 + 顶上的心（第二幕）
    const sx = 420, SW = 52, SH = 22, stp = stairsL(svg, sx, GY, 6, SW, SH), stx = stairsL(svg, sx - 6 * SW, GY - 6 * SH, 2, SW, SH, 'rgba(205,191,163,.5)'); stx.setAttribute('stroke-dasharray', '6 6');
    const HT = mk('g', {}, svg), hTop = heartG(HT, 66, 132, 20, { fill: 'rgba(243,211,140,.4)', c: GOLDT }), lJy = L(HT, 66, 92, '快乐', GOLDT, 24), crk2 = jagP(HT, 60, 114, 72, 150, REDT); gsap.set(crk2, { opacity: 0 });
    const au2 = person(svg, { x: sx, y: GY, h: 116, op: 0 }); au2.face(tl, 0, 'tired', .01);
    const au = person(svg, { x: 120, y: GY, h: 164, op: 0 }); au.face(tl, 0, 'worry', .01);
    const fr = person(svg, { x: 40, y: GY, h: 158, op: 0 }); fr.face(tl, 0, 'neutral', .01);
    const bowl = mk('g', { opacity: 0 }, svg); mk('path', { d: `M548,${GY - 13} Q562,${GY + 3} 576,${GY - 13} Z`, fill: 'rgba(160,136,104,.4)', stroke: '#bfae92', 'stroke-width': 2 }, bowl);
    const bg = person(svg, { x: 650, y: GY, h: 150, f: -1, beard: true, op: 0 }); bg.pose(tl, 0, 'sitFloor', .01); bg.face(tl, 0, 'neutral', .01);
    const cup = held(mk('g', { opacity: 0 }, bg.root)); mk('path', { d: 'M-7,-9 L7,-9 L5,8 L-5,8 Z', fill: 'rgba(160,120,90,.45)', stroke: '#c8a080', 'stroke-width': 1.8 }, cup); bg.hold(cup, 1, 2, -6);
    const pp = person(svg, { x: 950, y: GY, h: 156, f: -1, op: 0 }); pp.face(tl, 0, 'neutral', .01);
    const jk = person(svg, { x: 790, y: GY, h: 154, f: -1, op: 0 }); jk.face(tl, 0, 'smile', .01);
    const b1 = bub(svg, 200, 96, 140, 150, 176, '你看……', { s: 24, c: INKT });
    const box = held(mk('g', { opacity: 0 }, au2.root)); mk('rect', { x: -21, y: -19, width: 42, height: 36, rx: 4, fill: 'rgba(160,120,90,.5)', stroke: '#c8a080', 'stroke-width': 2 }, box);
    text(box, 0, 5, '野心', { s: 14, c: '#f0dcc0', font: 'LXGW WenKai', wt: 400 }); au2.hold(box, 1, 4, -12);
    const hBg = heartG(svg, 640, 168, 12, { fill: 'rgba(235,150,130,.35)' }), lCh = L(svg, 500, 318, '几个小钱', SOFTT, 20);
    const crk1 = jagP(svg, 634, 156, 646, 180, REDT); gsap.set(crk1, { opacity: 0 });
    const lF1 = L(svg, 640, 128, '不是真的', REDT, 22), lF2 = L(svg, 160, 74, '更假', REDT, 26);
    const rd = person(svg, { x: 790, y: GY, h: 164, op: 0 }); rd.face(tl, 0, 'neutral', .01); const rb = bookH(rd.root, .5); rd.hold(rb, 1, 10, -6);
    const lYr = L(svg, 790, 120, '1600 年前', GOLDT, 26);

    // 一路焦虑着，走过米兰的一条街
    on(tl, ST, tE, .7); au.show(tl, tE + .1, .6); fr.show(tl, tE + .2, .6); au.breathe(tl, tE, END); fr.breathe(tl, tE, tEf + .5);
    au.walk(tl, t0 + .2, 330, 2.6, { stride: 56 }); fr.walk(tl, t0 + .3, 250, 2.6, { stride: 56 }); fr.face(tl, t0 + .4, 'worry');
    // 看到一个乞丐：讨了几个钱
    bg.show(tl, tBg - .2, .6); on(tl, bowl, tBg - .1, .5); bg.breathe(tl, tBg, END);
    pp.show(tl, tCo - .5, .5); pp.walk(tl, tCo - .4, 700, 1, { stride: 60 }); pp.pose(tl, tCo + .6, 'give', .3);
    toss(tl, svg, 680, GY - 96, 562, GY - 12, tCo + .8, .55, 26); toss(tl, svg, 680, GY - 96, 566, GY - 12, tCo + 1.2, .55, 30);
    bg.face(tl, tCo + 1.4, 'happy'); pp.walk(tl, tCo + 1.6, 990, 1.1, { stride: 60 }); pp.fade(tl, tCo + 2.3, 0, .4);
    // 喝了点酒，跟人开玩笑
    tl.set(cup, { opacity: 1 }, tDr); bg.pose(tl, tDr, 'sitFloor', .4, { ...EAT }); bg.pose(tl, tDr + 1.1, 'sitFloor', .4, { a1: 40, e1: 60 });
    jk.show(tl, tJk - .1, .5); jk.breathe(tl, tJk, tEf + .5); bg.face(tl, tJk + .2, 'laugh'); jk.face(tl, tJk + .3, 'laugh'); haha(tl, svg, 700, 190, tJk + .3, 1.8); jk.hop(tl, tJk + .5, 6, 2, .2);
    // 奥古斯丁一下子就难受了
    au.face(tl, tSd, 'sad'); au.to(tl, tSd + .1, .5, { head: 14 }); fr.face(tl, tSd + .3, 'sad');
    au.turn(tl, tFr + .1, -1); au.to(tl, tFr + .1, .4, { head: 0 }); au.face(tl, tFr + .3, 'talk'); POP(tl, b1, tFr + 2.2);
    // 费这么大劲，背着这么重的野心往上爬
    UNPOP(tl, b1, tEf + .2); fadeOut(tl, ST, tEf, .6); fr.fade(tl, tEf, 0, .5); jk.fade(tl, tEf, 0, .5); au.fade(tl, tEf, 0, .5); bg.face(tl, tEf, 'content');
    drawOn(tl, stp, tEf + .1, .9); au2.pose(tl, 0, 'carry', .01, { lean: 12 }); au2.show(tl, tEf + .3, .5); popC(tl, box, tEf + .4); au2.breathe(tl, tEf, tMe + 1); au2.turn(tl, tEf + .3, -1, .01); au2.sweat(tl, tEf + .8, 1.4);
    [1, 2, 3].forEach((i, k) => { const t = tAm + .1 + k * .7; au2.walk(tl, t, sx - (i - .5) * SW, .6, { stride: 34 }); au2.to(tl, t, .6, { y: GY - i * SH }); });
    // 图的不就是一个快乐吗
    on(tl, hTop, tJy, .5); pulse(tl, hTop, tJy + .4, 1.15, 2, .3); on(tl, lJy, tJy + .5, .4); au2.to(tl, tJy + .3, .4, { head: -16 });
    // 人家花几个小钱就到手了
    POP(tl, hBg, tGt + .3); on(tl, lCh, tGt + .9, .4); sparkle(tl, svg, 562, GY - 22, tGt + .5, { r: 20 }); bg.face(tl, tGt + .3, 'happy');
    // 我们的还没到——可能永远也不会到
    au2.walk(tl, tNo + .3, sx - 3.5 * SW, .6, { stride: 34 }); au2.to(tl, tNo + .3, .6, { y: GY - 4 * SH }); au2.face(tl, tNo + .4, 'worry');
    on(tl, stx, tNv, .6); tl.to(HT, { y: -50, duration: 1.4, ease: 'sine.inOut' }, tNv + .2); tl.to([hTop, lJy], { opacity: .45, duration: 1.4 }, tNv + .2); au2.face(tl, tNv + .8, 'sad');
    // 乞丐的快乐不是真的，可我追求的比他的还假
    au2.face(tl, tHo + .2, 'neutral'); au2.to(tl, tHo + .2, .4, { head: 6 });
    hBg.firstChild.setAttribute('stroke-dasharray', '4 4'); tl.to(hBg, { opacity: .5, duration: .5 }, tF1 + .2); on(tl, crk1, tF1 + .4, .3); on(tl, lF1, tF1 + .5, .4);
    on(tl, crk2, tF2 + 1.2, .3); on(tl, lF2, tF2 + 1.4, .4); au2.face(tl, tF2 + 1.3, 'cry');
    // 每当我读到这段——哪怕是 1600 年前的事
    tl.to([stp, stx, HT, lF2, hBg, crk1, lF1, lCh, bowl, au2.outer, bg.outer], { opacity: .16, duration: .6 }, tMe);
    rd.show(tl, tMe + .3, .6); popC(tl, rb, tMe + .4); rd.pose(tl, tMe + .3, 'stand', .01, READ); rd.breathe(tl, tMe + .3, END); rd.face(tl, tMe + .8, 'sad');
    on(tl, lYr, tYr + .2, .4); rd.to(tl, tYr + .4, .5, { head: 4 });
  };

  // ════════ 他妈到了米兰，张罗婚事：一户好人家的女儿，还要等两年——跟了他十几年的女人成了障碍，被送回了非洲 ════════
  // ── 左边一片海、一条小船；奥古斯丁站在中间，身边是跟了他十几年的女人和他们的儿子；他妈从右边走来，拿着一张单子（婚事），往上一指；
  //    右边一座大房子（好人家）和一个小姑娘（年纪太小），日历翻两页（等两年）；那个女人被一圈红虚线框住（障碍），转身走向小船、船开走；
  //    儿子留下来，拉着他的手
  A.sent2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMa = OPT(AT, s, 'mar', t0 + 2.5), tUp = OPT(AT, s, 'up', tMa + 1.7), tFd = OPT(AT, s, 'found', tUp + 1.5), tYg = OPT(AT, s, 'young', tFd + 2.8),
      tTw = OPT(AT, s, 'two', tYg + 1.1), tWo = OPT(AT, s, 'woman', tTw + 1.8), tOb = OPT(AT, s, 'obst', tWo + 2.5), tSe = OPT(AT, s, 'sent', tOb + 2.1), tSo = OPT(AT, s, 'son', tSe + 1.1), END = tSo + 1.8;
    const { seaG, bob } = window.FIG18H, { shipG } = window.FIG20H;
    ground(svg, 196, 970, GY, { a: .3 }); const sea = seaG(svg, 10, 196, GY - 6, 3), ship = shipG(svg, 96, GY - 8, 1.05);
    const wo = person(svg, { x: 312, y: GY, h: 150, dress: true, op: 0 }); wo.face(tl, 0, 'neutral', .01);
    const so = person(svg, { x: 368, y: GY, h: 92, kind: 'child', op: 0 }); so.face(tl, 0, 'neutral', .01);
    const au = person(svg, { x: 430, y: GY, h: 164, op: 0 }); au.face(tl, 0, 'neutral', .01);
    const mo = person(svg, { x: 960, y: GY, h: 150, dress: true, f: -1, op: 0 }); mo.face(tl, 0, 'neutral', .01); const lst = paperH(mo.root); mo.hold(lst, 1, 8, -6);
    const lMl = L(svg, 600, 66, '到了米兰', SOFTT, 22), cMa = chip(svg, 600, 120, '婚事', { icon: IC.rings, c: GOLDT, s: 22 });
    const arU = arrowG(svg, 680, 176, 680, 96, { c: GOLDT, w: 3 }); gsap.set(arU, { opacity: 0 }); const lUp = L(svg, 732, 140, '往上走', GOLDT, 22);
    const HS = house(svg, 860, GY, 190, 120, { op: 0 }); mk('rect', { x: 846, y: GY - 62, width: 28, height: 62, rx: 2, fill: 'rgba(242,211,140,.08)', stroke: '#d9c9a8', 'stroke-width': 2 }, HS.g);
    const lHs = L(svg, 860, 388, '好人家', GOLDT, 22);
    const gi = person(svg, { x: 742, y: GY, h: 84, kind: 'child', dress: true, f: -1, op: 0 }); gi.face(tl, 0, 'smile', .01);
    const cYg = chip(svg, 742, 236, '年纪太小', { c: COOLT, s: 20 }), cal = calendarG(svg, 930, 62, 2), lTw = L(svg, 930, 136, '等两年', SOFTT, 20);
    const l10 = L(svg, 312, 150, '跟了他十几年', SOFTT, 20), box = mk('rect', { x: 262, y: 170, width: 100, height: 188, rx: 18, fill: 'none', stroke: REDT, 'stroke-width': 2.4, 'stroke-dasharray': '8 6', opacity: 0 }, svg);
    const lOb = L(svg, 312, 150, '障碍', REDT, 26), arA = arrowG(svg, 250, 210, 150, 210, { c: SOFTT, w: 2.4, dash: '6 6' }); gsap.set(arA, { opacity: 0 }); const lAf = L(svg, 120, 186, '送回非洲', SOFTT, 22);

    // 差不多同时，他妈到了米兰
    on(tl, [sea.g, ship], tE, .6); bob(tl, sea.ws, tE, END); [wo, so, au].forEach((p, i) => { p.show(tl, tE + .1 + i * .1, .6); p.breathe(tl, tE, END); });
    mo.show(tl, t0, .5); mo.breathe(tl, t0, END); mo.walk(tl, t0 + .1, 590, 1.8, { stride: 62 }); on(tl, lMl, t0 + 1.1, .4); au.turn(tl, t0 + 1.2, 1); au.face(tl, t0 + 1.4, 'smile');
    // 张罗婚事：要往上走
    popC(tl, lst, tMa); mo.pose(tl, tMa + .1, 'stand', .4, { a1: 70, e1: 40 }); mo.face(tl, tMa + .2, 'talk'); POP(tl, cMa, tMa + .5);
    on(tl, arU, tUp + .1, .4); on(tl, lUp, tUp + .3, .4); mo.pose(tl, tUp + .1, 'pointUp', .4);
    // 一户好人家的女儿：年纪太小，还要等两年
    tl.to([lMl, arU, lUp], { opacity: 0, duration: .4 }, tFd); on(tl, HS.g, tFd + .1, .7); on(tl, lHs, tFd + .5, .4); gi.show(tl, tFd + .5, .5); gi.breathe(tl, tFd + .5, END);
    mo.pose(tl, tFd + .2, 'point', .4, { a1: 100, e1: 10 }); mo.turn(tl, tFd + .1, 1); mo.face(tl, tFd + .3, 'happy');
    POP(tl, cYg, tYg + .4); on(tl, cal.g, tTw + .1, .4); on(tl, lTw, tTw + .4, .4); cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .26 }, tTw + .7 + i * .45));
    // 跟了他十几年的女人，成了障碍
    mo.pose(tl, tWo, 'stand', .4); mo.turn(tl, tWo + .1, -1); wo.face(tl, tWo + .2, 'sad'); wo.to(tl, tWo + .2, .4, { head: 10 }); on(tl, l10, tWo + .9, .4);
    fadeOut(tl, l10, tOb - .1, .3); on(tl, box, tOb + .1, .4); on(tl, lOb, tOb + .3, .4); mo.pose(tl, tOb + .2, 'point', .4, { a1: 96, e1: 8 }); au.face(tl, tOb + .4, 'worry');
    // 她被送回了非洲，儿子却留下来
    tl.to([box, lOb], { opacity: 0, duration: .4 }, tSe - .4); wo.walk(tl, tSe - .3, 196, 1.3, { stride: 54 }); wo.face(tl, tSe, 'cry'); on(tl, arA, tSe + .1, .4); on(tl, lAf, tSe + .3, .4);
    wo.fade(tl, tSe + 1, 0, .4); tl.to(ship, { x: -130, opacity: 0, duration: 1.8, ease: 'power1.in' }, tSe + 1.2); mo.pose(tl, tSe, 'stand', .4);
    so.turn(tl, tSe - .2, -1); so.face(tl, tSe, 'cry'); so.turn(tl, tSo, 1); so.to(tl, tSo + .2, .4, { x: 392 }); so.pose(tl, tSo + .4, 'stand', .4, { a1: 120, e1: 20 }); au.face(tl, tSo + .3, 'sad');
  };

  // ════════ 他写下的下一句：“我可等不到两年，我要再找一个。”——没给自己找任何借口，就这么写了下来 ════════
  // ── 奥古斯丁坐在桌前写字；右上一本打开的《忏悔录》6.15.25，旁边一个问号（下一句是什么？）；日历两页打上叉（等不到两年）；
  //    一颗虚线的心（再找一个）；一个“借口”的牌子打上叉；笔接着一行行写下去
  A.again2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tW2 = OPT(AT, s, 'wait', t0 + 2), tAn = OPT(AT, s, 'another', tW2 + 2.3), tEx = OPT(AT, s, 'excuse', tAn + 1.9), tWr = OPT(AT, s, 'wrote', tEx + 1.6), END = tWr + 1.4;
    ground(svg, 40, 960, GY, { a: .3 });
    const au = person(svg, { x: 250, y: GY, h: 164, op: 0 }); au.pose(tl, 0, 'sit', .01, SIT); au.face(tl, 0, 'neutral', .01);
    const top = GY - au.SH - au.H * .16, ch = chair(svg, au, 250, GY, 1, { op: 0 }), dk = desk(svg, 296, 420, top, GY, { op: 0 });
    const sheet = mk('g', { opacity: 0 }, svg); mk('rect', { x: 340, y: top - 50, width: 52, height: 46, rx: 2, fill: 'rgba(246,231,196,.12)', stroke: '#e8dcc4', 'stroke-width': 1.6 }, sheet);
    const lines = [0, 1, 2, 3, 4].map(i => P(svg, `M346,${top - 41 + i * 8} L${i === 4 ? 366 : 386},${top - 41 + i * 8}`, { c: INKT, w: 1.4, op: 0 }));
    svg.appendChild(au.outer); const qu = quillOn(au);
    const bk = openBookG(svg, 800, 96, 1.25), lBk = L(svg, 800, 160, '《忏悔录》6.15.25', GOLDT, 20), q = qm(svg, 900, 90, 44);
    const cal = calendarG(svg, 560, 120, 2), lTw = L(svg, 560, 200, '两年', SOFTT, 22), xC = crossX(svg, 560, 128, 44);
    const ht = heartG(svg, 720, 262, 18, { fill: 'rgba(224,104,90,.12)', c: REDT }); ht.firstChild.setAttribute('stroke-dasharray', '5 4'); const lAn = L(svg, 720, 318, '再找一个', REDT, 22);
    const cEx = chip(svg, 560, 286, '借口', { c: COOLT, s: 22 }), xE = crossX(svg, 560, 286, 30);

    // 下一句说的是什么？
    on(tl, [ch, dk, sheet], tE, .5); au.show(tl, tE + .1, .6); tl.set(qu, { opacity: 1 }, tE + .3); au.breathe(tl, tE, END);
    POP(tl, bk, t0 + .1); on(tl, lBk, t0 + .4, .4); POP(tl, q, t0 + .6); scribble(tl, au, t0 + .3, END - t0 - .5);
    drawOn(tl, lines[0], t0 + .5, .5); drawOn(tl, lines[1], t0 + 1.2, .5);
    // 我可等不到两年
    UNPOP(tl, q, tW2); POP(tl, cal.g, tW2 + .1); on(tl, lTw, tW2 + .3, .4); drawX(tl, xC, tW2 + 1.1); drawOn(tl, lines[2], tW2 + .4, .5); au.face(tl, tW2 + .2, 'frown');
    // 我要再找一个
    POP(tl, ht, tAn + .2); on(tl, lAn, tAn + .5, .4); drawOn(tl, lines[3], tAn + .3, .5);
    // 没有给自己任何借口
    POP(tl, cEx, tEx + .6); drawX(tl, xE, tEx + 1.1); au.face(tl, tEx + .3, 'neutral');
    // 就这么写了下来
    drawOn(tl, lines[4], tWr + .1, .5); sparkle(tl, svg, 366, top - 30, tWr + .6, { r: 22 });
  };

  // ════════ 去听安波罗修讲道：一开始只是同行去听“名嘴”的口才——听着听着，内容也听进去了；障碍一块块拆掉，他承认是真的 ════════
  // ── 右边主教安波罗修站在讲台后面讲道；左边奥古斯丁抱着胳膊、一脸“我来看看你什么水平”（动机不纯）；一圈圈声波飘过来（口才），
  //    他心里打分（几颗星）；讲的内容（一本书）他一摆手不在乎——听着听着，几道虚线从书连到他头上，他愣住了；
  //    中间垒起一堵问号砖墙（理智上的障碍），一块块掉下来；他点头：是真的
  A.ambrose2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMo = OPT(AT, s, 'motive', t0 + 1.6), tEl = OPT(AT, s, 'eloq', tMo + 1.5), tPe = OPT(AT, s, 'peer', tEl + 3.3), tLv = OPT(AT, s, 'level', tPe + 1.5),
      tCn = OPT(AT, s, 'content', tLv + 2.2), tLs = OPT(AT, s, 'listen', tCn + 1.9), tIn = OPT(AT, s, 'inside', tLs + 2.1), tBa = OPT(AT, s, 'barrier', tIn + 1.4), tDm = OPT(AT, s, 'demol', tBa + 2),
      tTr = OPT(AT, s, 'true', tDm + 1.1), END = tTr + 2.4;
    ground(svg, 40, 960, GY, { a: .3 });
    const am = person(svg, { x: 840, y: GY, h: 172, f: -1, beard: true, mitre: true, op: 0 }); am.face(tl, 0, 'talk', .01);
    const lec = lecternG(svg, 770, GY); svg.appendChild(lec);
    const au = person(svg, { x: 90, y: GY, h: 164, op: 0 }); au.face(tl, 0, 'neutral', .01);
    const lAm = L(svg, 840, 118, '安波罗修', GOLDT, 22);
    const cMo = chip(svg, 230, 96, '动机不纯', { c: REDT, bc: REDT, s: 22 }), cEl = chip(svg, 520, 150, '听口才', { c: COOLT, s: 22 }), lPe = L(svg, 520, 86, '同 行', GOLDT, 26);
    const hA = am.headAt(), waves = [0, 1, 2, 3, 4, 5].map(i => P(svg, `M${hA[0] - 34 - (i % 3) * 16},${hA[1] - 14 - (i % 3) * 6} Q${hA[0] - 44 - (i % 3) * 18},${hA[1] + 4} ${hA[0] - 34 - (i % 3) * 16},${hA[1] + 22 + (i % 3) * 6}`, { c: SOFTT, w: 2.2, op: 0 }));
    const th = bub(svg, 300, 92, 190, 250, 170, '', { s: 22, c: COOLT, kind: 'think' }), sts = [0, 1, 2, 3].map(i => { const x = 250 + i * 34, g = mk('path', { d: starD(x, 92, 11), fill: i < 3 ? 'rgba(243,211,140,.7)' : 'none', stroke: GOLDT, 'stroke-width': 1.6 }, th.inner); return g; });
    const bk = closedBook(svg, 690, 168, '#f6e7c4', ''), lCn = L(svg, 690, 214, '内容', SOFTT, 20);
    const flow = [0, 1, 2].map(i => { const g = arrowG(svg, 660, 160 + i * 10, 300, 188 + i * 8, { c: GOLDT, w: 2, dash: '5 7' }); gsap.set(g, { opacity: 0 }); return g; });
    const BR = [[452, 337], [496, 337], [474, 309], [452, 281], [496, 281]].map(([x, y]) => brickG(svg, x, y)), lBa = L(svg, 474, 244, '理智上的障碍', SOFTT, 20);
    const cTr = chip(svg, 240, 110, '是真的', { c: GOLDT, s: 24 });

    // 奥古斯丁这小子：去听名嘴讲道
    am.show(tl, tE, .6); on(tl, lec, tE, .5); am.breathe(tl, tE, END); am.gesture(tl, tE + .3, END - tE - .6, .6, 1.4); on(tl, lAm, tE + .4, .4);
    au.show(tl, tE + .1, .6); au.breathe(tl, tE, END); au.walk(tl, t0, 230, 1.3, { stride: 56 });
    // 动机很不纯
    au.pose(tl, tMo, 'cross', .45); au.face(tl, tMo + .1, 'grin'); POP(tl, cMo, tMo + .6); fadeOut(tl, lAm, tMo, .4);
    // 为了听口才去的
    waves.forEach((w, i) => { const t = tEl + .2 + i * .45; tl.fromTo(w, { opacity: 0, x: 0 }, { opacity: .9, x: -60, duration: .5, immediateRender: false }, t); tl.to(w, { opacity: 0, x: -120, duration: .5 }, t + .5); });
    POP(tl, cEl, tEl + 1); on(tl, lPe, tPe + .2, .4);
    // 这个名嘴到底是什么水平（心里打分）
    fadeOut(tl, cMo, tPe, .3); POP(tl, th, tLv + .2); sts.forEach((g, i) => tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: .2, immediateRender: false }, tLv + .6 + i * .25)); au.nod(tl, tLv + .7, 1, 6);
    // 内容倒无所谓
    UNPOP(tl, th, tCn); fadeOut(tl, [cEl, lPe], tCn, .3); POP(tl, bk, tCn + .2); on(tl, lCn, tCn + .5, .4); tl.to(bk, { opacity: .5, duration: .3 }, tCn + 1);
    au.pose(tl, tCn + .5, 'stand', .3, { a1: 70, e1: 10 }); au.pose(tl, tCn + 1, 'cross', .4); au.face(tl, tCn + .5, 'neutral');
    // 听着听着，内容也听进去了
    tl.to(bk, { opacity: 1, duration: .4 }, tLs + .6); flow.forEach((f, i) => on(tl, f, tIn + .1 + i * .2, .4)); au.pose(tl, tIn + .2, 'stand', .4); au.face(tl, tIn + .3, 'wow'); au.to(tl, tIn + .3, .4, { head: -8 });
    // 理智上的障碍一个个拆除掉
    tl.to(flow, { opacity: 0, duration: .4 }, tBa); BR.forEach((b, i) => popC(tl, b, tBa + .2 + i * .14)); on(tl, lBa, tBa + .7, .4); au.face(tl, tBa + .3, 'neutral'); au.to(tl, tBa + .3, .4, { head: 0 });
    BR.slice().reverse().forEach((b, i) => tl.to(b, { y: 40, rotation: i % 2 ? 26 : -26, svgOrigin: b._o, opacity: 0, duration: .45, ease: 'power2.in' }, tDm + .1 + i * .22)); fadeOut(tl, lBa, tDm + 1, .4);
    // 他承认基督教是真的
    au.nod(tl, tTr + .2, 2, 9); au.face(tl, tTr + .2, 'content'); POP(tl, cTr, tTr + .5); am.face(tl, tTr + .3, 'smile');
  };

  // ════════ 动不了；“但不要现在”——就像早上赖床：马上马上，再等一会儿 ════════
  // ── 先：他想往右边的光走，脚上一条锁链拴在桩子上，往前挣、挣不动（动不了）；上面一句“……但不要现在”；
  //    然后：一张床、一个人躺着盖着被子，窗外太阳一点点升起来，床头闹钟响；他睁眼（该起了）、点头（同意）、
  //    一个泡泡“马上马上……再等一会儿”，又睡了；闹钟的针转了一圈又一圈；他想坐起来、又倒回去（做不到）；最后一本《忏悔录》8.5.12
  A.bed2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNn = OPT(AT, s, 'notnow', t0 + 1.4), tSt = OPT(AT, s, 'state', tNn + 3.3), tBd = OPT(AT, s, 'bed', tSt + 1.6), tKn = OPT(AT, s, 'know', tBd + 1.7),
      tAg = OPT(AT, s, 'agree', tKn + 1.4), tMs = OPT(AT, s, 'soon', tAg + 3.1), tNs = OPT(AT, s, 'notsoon', tMs + 2.2), tDr = OPT(AT, s, 'drag', tNs + 1.8), tLg = OPT(AT, s, 'long', tDr + 1.6),
      tKw = OPT(AT, s, 'knowall', tLg + 1.5), tCt = OPT(AT, s, 'cant', tKw + 1.5), tC4 = OPT(AT, s, 'c4', tCt + 2), tAu = OPT(AT, s, 'aug', tC4 + 1.4), END = tAu + 2;
    ground(svg, 40, 960, GY, { a: .3 });
    // 第一幕：锁链
    const C1 = mk('g', {}, svg), lt = glowW(C1, 860, 130, 60, { a: .85, rays: 10, op: 1 }); gsap.set(lt.W, { opacity: 0 });
    const stake = mk('g', { opacity: 0 }, C1); P(stake, `M250,${GY} L250,${GY - 46} M240,${GY - 46} L260,${GY - 46}`, { c: '#bfae92', w: 4 });
    const chain = mk('g', { opacity: 0 }, C1); for (let i = 0; i < 9; i++) mk('ellipse', { cx: 258 + i * 14, cy: GY - 40 + i * 4.2, rx: 8, ry: 4.5, transform: `rotate(${i % 2 ? 20 : -14} ${258 + i * 14} ${GY - 40 + i * 4.2})`, fill: 'none', stroke: '#c8c8d0', 'stroke-width': 2 }, chain);
    const au = person(C1, { x: 400, y: GY, h: 164, op: 0 }); au.face(tl, 0, 'worry', .01);
    const lSt = L(svg, 400, 140, '动不了', REDT, 26), lNn = L(svg, 520, 66, '“……但不要现在。”', GOLDT, 28);
    // 第二幕：赖床
    const C2 = mk('g', { opacity: 0 }, svg), win = windowG(C2, 770, 150, 120, 96); gsap.set(win, { opacity: 1 });
    const bed = bedG(C2, 280, 500, GY, 46); gsap.set(bed, { opacity: 1 }); const top = bed._top;
    const sl = person(C2, { x: 382, y: top, h: 150 }); sl.pose(tl, 0, 'lie', .01); sl.face(tl, 0, 'sleep', .01);
    const blanket = mk('path', { d: `M368,${top + 4} Q372,${top - 24} 402,${top - 22} L486,${top - 14} Q496,${top - 10} 494,${top + 4} Z`, fill: 'rgba(110,130,175,.5)', stroke: COOLT, 'stroke-width': 2, 'stroke-linejoin': 'round' }, C2);
    P(C2, `M540,${GY} L540,${GY - 50} M600,${GY} L600,${GY - 50} M532,${GY - 50} L608,${GY - 50}`, { c: '#bfae92', w: 3 }); const ck = clockG(C2, 570, GY - 78, 22); gsap.set(ck, { opacity: 1 });
    const rings = [0, 1].map(i => P(C2, `M${570 - 34 - i * 10},${GY - 96 - i * 6} q-6,12 0,24 M${570 + 34 + i * 10},${GY - 96 - i * 6} q6,12 0,24`, { c: GOLDT, w: 2, op: 0 }));
    const cKn = chip(svg, 570, 216, '该起了', { c: GOLDT, s: 22 }), cAg = chip(svg, 400, 110, '完全同意', { c: COOLT, s: 22 }), cKw = chip(svg, 400, 110, '道理都懂', { c: COOLT, s: 22 });
    const bS = bub(svg, 300, 150, 300, 318, 262, '马上马上……再等一会儿', { s: 22, c: INKT });
    const cCt = chip(svg, 400, 170, '做不到', { c: REDT, bc: REDT, s: 24 }), lC4 = L(svg, 520, 66, '公元 4 世纪', GOLDT, 28);
    const bk = openBookG(svg, 860, 284, .95), lBk = L(svg, 860, 340, '《忏悔录》8.5.12', GOLDT, 18);

    // 可是他动不了
    on(tl, [stake, chain], tE, .5); au.show(tl, tE + .1, .6); au.breathe(tl, tE, tSt + 1); on(tl, lt.W, tE + .2, .8);
    au.pose(tl, t0, 'reach', .45, { lean: 16 }); au.face(tl, t0 + .1, 'worry'); au.shakeBody(tl, t0 + .4, 1.6, 1.2, 6); on(tl, lSt, t0 + .4, .4);
    tl.to(chain, { x: 4, duration: .12, yoyo: true, repeat: 9 }, t0 + .4);
    // 但不要现在
    on(tl, lNn, tNn + .1, .5); au.pose(tl, tNn + .6, 'stand', .5); au.face(tl, tNn + .7, 'sad');
    // 他形容那种状态：就像早上赖床
    tl.to([C1, lSt], { opacity: 0, duration: .6 }, tSt); tl.to(lNn, { opacity: .35, duration: .6 }, tSt); on(tl, C2, tSt + .3, .7);
    tl.to(win.sun, { attr: { cy: win._y + win._h * .08 }, duration: 6, ease: 'sine.out' }, tBd); tl.to(win.sky, { attr: { fill: 'rgba(110,140,190,.55)' }, duration: 4 }, tBd); zzz(tl, svg, 330, top - 50, tSt + .6, tKn - tSt - .6);
    // 你知道该起了
    tl.to(ck, { rotation: 9, svgOrigin: ck._o, duration: .06, yoyo: true, repeat: 17 }, tKn - .2); rings.forEach((r, i) => { on(tl, r, tKn - .1 + i * .1, .1); tl.to(r, { opacity: 0, duration: .3 }, tKn + 1); });
    sl.face(tl, tKn + .1, 'tired'); POP(tl, cKn, tKn + .4);
    // 完全同意应该起
    sl.nod(tl, tAg + .3, 2, 8); POP(tl, cAg, tAg + .9); fadeOut(tl, cKn, tAg + .6, .3);
    // 马上马上，再等一会儿
    UNPOP(tl, cAg, tMs - .2); POP(tl, bS, tMs + .1); sl.face(tl, tMs + .1, 'talkh'); sl.face(tl, tMs + 1.8, 'sleep'); UNPOP(tl, bS, tNs + .2); zzz(tl, svg, 330, top - 50, tMs + 2, tKw - tMs - 2);
    // 这个马上一点都不马上；一会儿又拖得特别特别长
    tl.to(ck.hm, { rotation: 720, svgOrigin: ck._o, duration: 2.2, ease: 'none' }, tNs + .2); tl.to(ck.hh, { rotation: 60, svgOrigin: ck._o, duration: 2.2, ease: 'none' }, tNs + .2);
    tl.to(ck.hm, { rotation: 720 + 1440, svgOrigin: ck._o, duration: 2.6, ease: 'none' }, tDr + .2); tl.to(ck.hh, { rotation: 60 + 120, svgOrigin: ck._o, duration: 2.6, ease: 'none' }, tDr + .2);
    tl.to(win.sun, { attr: { cy: win._y - win._h * .3 }, duration: 3, ease: 'sine.inOut' }, tDr);
    // 道理我们都懂，但是就是做不到
    POP(tl, cKw, tKw + .2); sl.face(tl, tKw + .3, 'tired');
    UNPOP(tl, cKw, tCt); sl.pose(tl, tCt + .1, 'sitFloor', .5); sl.face(tl, tCt + .2, 'worry'); sl.pose(tl, tCt + .9, 'lie', .5); sl.face(tl, tCt + 1.2, 'sleep'); POP(tl, cCt, tCt + .9);
    // 公元四世纪的版本——奥古斯丁写的
    fadeOut(tl, lNn, tC4 - .3, .3); on(tl, lC4, tC4 + .1, .4); POP(tl, bk, tAu + .1); on(tl, lBk, tAu + .4, .4);
  };

  // ════════ 31 岁：一个非洲老乡来串门，讲埃及的修士安东尼、两个读了《安东尼传》当场辞官的宫廷官员——“我们这是怎么了？” ════════
  // ── 奥古斯丁和朋友坐着；老乡从右边进来坐下，一边说一边比划，头上一个大泡泡讲故事：埃及（金字塔）、修士安东尼、两个宫廷官员读《安东尼传》、
  //    “官”字打叉、两人走向光；客人走了，奥古斯丁站起来绷不住了，冲朋友大喊；右边一扇光的门（天国），两个没读过书的人走进去；
  //    他们两个头上顶着学士帽（有学问的），脚下一摊泥（泥潭），越陷越深
  A.visit2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tVi = OPT(AT, s, 'visit', t0 + 1.4), tEg = OPT(AT, s, 'egypt', tVi + 2.5), tAn = OPT(AT, s, 'antony', tEg + 1), tOf = OPT(AT, s, 'offic', tAn + 2.3),
      tRd = OPT(AT, s, 'read', tOf + 3), tQu = OPT(AT, s, 'quit', tRd + 1.6), tFo = OPT(AT, s, 'follow', tQu + 2.3), tLe = OPT(AT, s, 'left', tFo + 1.8), tBr = OPT(AT, s, 'broke', tLe + 1.4),
      tSh = OPT(AT, s, 'shout', tBr + 1.6), tWh = OPT(AT, s, 'what', tSh + 3.5), tUn = OPT(AT, s, 'unl', tWh + 1.1), tLr = OPT(AT, s, 'learned', tUn + 3.8), tMu = OPT(AT, s, 'mud', tLr + 1.9), END = tMu + 1.9;
    ground(svg, 40, 960, GY, { a: .3 });
    const au = person(svg, { x: 170, y: GY, h: 164, op: 0 }); au.pose(tl, 0, 'sit', .01); au.face(tl, 0, 'neutral', .01);
    const al = person(svg, { x: 290, y: GY, h: 158, op: 0 }); al.pose(tl, 0, 'sit', .01); al.face(tl, 0, 'neutral', .01);
    const po = person(svg, { x: 950, y: GY, h: 160, f: -1, op: 0 }); po.face(tl, 0, 'smile', .01);
    const chs = [chair(svg, au, 170, GY, 1, { op: 0 }), chair(svg, al, 290, GY, 1, { op: 0 }), chair(svg, po, 720, GY, -1, { op: 0 })]; [au, al, po].forEach(p => svg.appendChild(p.outer));
    const l31 = L(svg, 230, 92, '31 岁', GOLDT, 30), lVi = L(svg, 830, 120, '非洲老乡', SOFTT, 22);
    // 故事泡泡
    const SB = bubble(svg, 490, 118, 400, 170, 690, 196, { c: INKT }), SI = SB.inner;
    const E1 = mk('g', { opacity: 0 }, SI); mk('path', { d: 'M340,180 L392,96 L444,180 Z M392,96 L404,180', fill: 'rgba(214,190,140,.25)', stroke: '#d8c28e', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, E1);
    const lEg = L(SI, 392, 70, '埃及', SOFTT, 22);
    const mk1 = person(SI, { x: 520, y: 182, h: 84, beard: true, op: 0 }); mk1.face(tl, 0, 'content', .01); const lAn = L(SI, 560, 82, '修士 · 安东尼', GOLDT, 22);
    const E2 = mk('g', { opacity: 0 }, SI); [328, 352].forEach(x => { mk('rect', { x: x - 5, y: 112, width: 10, height: 68, fill: 'none', stroke: SOFTT, 'stroke-width': 1.8 }, E2); }); P(E2, 'M318,112 L362,112 L340,96 Z', { c: SOFTT, w: 1.8 });
    const of1 = person(SI, { x: 420, y: 182, h: 78, op: 0 }), of2 = person(SI, { x: 470, y: 182, h: 78, op: 0 }); [of1, of2].forEach(p => p.face(tl, 0, 'neutral', .01));
    const lOf = L(SI, 470, 70, '两位宫廷官员', SOFTT, 22), b1 = bookH(of1.root, .32); of1.hold(b1, 1, 6, -4);
    const lBi = L(SI, 600, 122, '《安东尼传》', GOLDT, 20), cOf = chip(SI, 600, 158, '官职', { c: SOFTT, s: 18 }), xOf = crossX(SI, 600, 158, 22);
    const sl = glowW(SI, 640, 100, 34, { a: .85, rays: 8, op: 1 }); gsap.set(sl.W, { opacity: 0 });
    // 天国的门、泥潭
    const gate = gateG(svg, 830, GY, 110, 176), lHv = L(svg, 830, 150, '天国', GOLDT, 24);
    const un = [0, 1].map(i => { const p = person(svg, { x: 560 + i * 60, y: GY, h: 150 - i * 6, op: 0 }); p.face(tl, 0, 'happy', .01); return p; });
    const caps = [au, al].map((p, i) => { const g = mk('g', { opacity: 0 }, svg); IC.cap(g, [170, 290][i], [174, 180][i], GOLDT); return g; });
    const lLr = L(svg, 236, 92, '有学问的', GOLDT, 24);
    const mud = mk('path', { d: `M60,${GY + 2} Q90,${GY - 16} 160,${GY - 14} Q240,${GY - 20} 320,${GY - 12} Q380,${GY - 8} 400,${GY + 2} Z`, fill: 'rgba(96,74,52,.75)', stroke: '#8a6a4a', 'stroke-width': 2, opacity: 0 }, svg);
    const lMu = L(svg, 230, 392, '泥潭', REDT, 24);

    // 31 岁那年，有个非洲的老乡来串门
    on(tl, chs.slice(0, 2), tE, .5); au.show(tl, tE + .1, .6); al.show(tl, tE + .2, .6); au.breathe(tl, tE, END); al.breathe(tl, tE, END); on(tl, l31, t0 + .2, .4);
    po.show(tl, tVi - .2, .5); po.walk(tl, tVi - .1, 720, 1.4, { stride: 60 }); on(tl, lVi, tVi + .6, .4); on(tl, chs[2], tVi + .6, .4); po.pose(tl, tVi + 1.4, 'sit', .4); po.breathe(tl, tVi, tLe + 1);
    au.face(tl, tVi + .4, 'smile'); al.face(tl, tVi + .5, 'smile'); fadeOut(tl, [l31, lVi], tEg - .2, .4);
    // 聊起埃及：一个修士叫安东尼
    POP(tl, SB, tEg); on(tl, E1, tEg + .3, .4); on(tl, lEg, tEg + .4, .4); po.face(tl, tEg, 'talk'); po.gesture(tl, tEg + .2, tLe - tEg - .6, .5, 1.6);
    mk1.show(tl, tAn + .2, .5); on(tl, lAn, tAn + .5, .4);
    // 两位宫廷的官员，读了《安东尼传》
    tl.to([E1, lEg, mk1.outer, lAn], { opacity: 0, duration: .4 }, tOf); on(tl, E2, tOf + .3, .4); of1.show(tl, tOf + .4, .4); of2.show(tl, tOf + .5, .4); on(tl, lOf, tOf + .7, .4);
    popC(tl, b1, tRd + .1); of1.pose(tl, tRd + .1, 'stand', .4, READ); of2.to(tl, tRd + .2, .4, { head: 14 }); on(tl, lBi, tRd + .4, .4); fadeOut(tl, lOf, tRd, .3);
    // 当场把官辞了，跟随基督去了
    POP(tl, cOf, tQu + .1); drawX(tl, xOf, tQu + .6); of1.face(tl, tQu + .4, 'happy'); of2.face(tl, tQu + .5, 'happy');
    fadeOut(tl, [lBi, cOf, xOf, E2], tFo, .4); on(tl, sl.W, tFo + .1, .6); of1.walk(tl, tFo + .3, 600, 1.2, { stride: 30 }); of2.walk(tl, tFo + .4, 630, 1.2, { stride: 30 });
    of1.fade(tl, tFo + 1.1, 0, .5); of2.fade(tl, tFo + 1.2, 0, .5);
    // 客人走了，奥古斯丁绷不住了
    UNPOP(tl, SB, tLe); po.pose(tl, tLe + .1, 'stand', .4); po.walk(tl, tLe + .5, 980, 1.2, { stride: 60 }); po.fade(tl, tLe + 1.4, 0, .4); fadeOut(tl, chs[2], tLe + .6, .4);
    au.face(tl, tBr, 'worry'); au.pose(tl, tBr + .2, 'stand', .5); fadeOut(tl, chs[0], tBr + .3, .4); au.shakeBody(tl, tBr + .6, 1, .8, 6);
    // 冲着朋友大喊：我们这是怎么了？
    au.pose(tl, tSh + .1, 'open', .4); au.face(tl, tSh + .1, 'shout'); al.face(tl, tSh + .3, 'wow'); al.pose(tl, tSh + .5, 'stand', .5); fadeOut(tl, chs[1], tSh + .6, .4);
    const bW = bub(svg, 250, 110, 300, 200, 176, '我们这是怎么了？！', { s: 24, c: INKT, kind: 'shout' }); POP(tl, bW, tWh); au.shakeBody(tl, tWh, 1.2, 1, 7);
    // 那些没读过书的人起来把天国夺走了
    UNPOP(tl, bW, tUn); on(tl, gate, tUn + .1, .6); on(tl, lHv, tUn + 1.6, .4); un.forEach((p, i) => { p.show(tl, tUn + .3 + i * .15, .5); p.walk(tl, tUn + .7 + i * .3, 822, 1.6, { stride: 54 }); p.fade(tl, tUn + 2.1 + i * .3, 0, .5); });
    pulse(tl, gate.lt, tUn + 2.4, 1.12, 1, .4); au.face(tl, tUn + .6, 'sad'); al.face(tl, tUn + .7, 'sad');
    // 而我们这些有学问的，还在泥潭里打滚
    caps.forEach((g, i) => popC(tl, g, tLr + .2 + i * .15)); on(tl, lLr, tLr + .4, .4); au.pose(tl, tLr, 'stand', .4);
    on(tl, mud, tMu, .5); on(tl, lMu, tMu + .4, .4); fadeOut(tl, lLr, tMu, .3);
    [au, al].forEach((p, i) => { p.pose(tl, tMu + .2, 'squat', .6, { a1: 120, e1: 30, a2: 140, e2: 20 }); p.face(tl, tMu + .3, 'cry'); p.shakeBody(tl, tMu + .6, 1.4, 1, 6); });
    tl.to(caps, { y: 40, duration: .6 }, tMu + .2);
  };

  // ════════ 无花果树下：“还要多久？明天吗？为什么不能是现在？”——隔壁一个孩子的声音，像唱歌一样 ════════
  // ── 一个院子：一棵无花果树，右边一道墙，墙那边一座房子；奥古斯丁走进来，在树下抱着膝盖哭；一个个泡泡：还要多久？明天吗？
  //    怎么又是明天？为什么不能是现在？上面一行：“但不要现在”打叉 → “为什么不是现在？”；墙那边飘过来一串音符，他抬起头
  A.garden2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFg = OPT(AT, s, 'tree', t0 + 1.6), tHl = OPT(AT, s, 'howlong', tFg + 2.5), tTm = OPT(AT, s, 'tmr', tHl + 1.1), tAg = OPT(AT, s, 'again', tTm + .9),
      tNw = OPT(AT, s, 'now', tAg + .9), tNt = OPT(AT, s, 'note', tNw + 1.8), tNo2 = OPT(AT, s, 'nownot', tNt + 2.7), tJt = OPT(AT, s, 'just', tNo2 + 1.9), tVo = OPT(AT, s, 'voice', tJt + 1.3),
      tSi = OPT(AT, s, 'sing', tVo + 1.9), END = tSi + 2.8;
    ground(svg, 30, 970, GY, { a: .3 });
    const HS = house(svg, 905, GY, 150, 170, { op: 0 }), wall = wallG(svg, 790, 1000, GY - 112, GY), tree = treeG(svg, 600, GY, 1.35), lFg = L(svg, 600, 392, '无花果树', SOFTT, 20);
    const au = person(svg, { x: 90, y: GY, h: 164, op: 0 }); au.face(tl, 0, 'sad', .01);
    const BB = [['还要多久？', tHl], ['明天吗？', tTm], ['怎么又是明天？', tAg], ['为什么不能是现在？', tNw]].map(([t], i) => bub(svg, 300, 110, t.length * 25 + 60, 444, 236, t, { s: 24, c: INKT }));
    const cA = chip(svg, 200, 168, '但不要现在', { c: COOLT, s: 22 }), xA = crossX(svg, 200, 168, 28), arA = arrowG(svg, 200, 194, 200, 234, { c: GOLDT, w: 2.6 }); gsap.set(arA, { opacity: 0 });
    const cB = chip(svg, 200, 264, '为什么不是现在？', { c: GOLDT, bc: GOLDT, s: 22 });
    const notes = [0, 1, 2, 3, 4, 5, 6].map(i => noteG(svg, 860 - (i % 3) * 18, 214 - (i % 2) * 20, .9 + (i % 3) * .12));
    const lVo = L(svg, 880, 108, '隔壁孩子的声音', SOFTT, 20);

    // 他到了院子里，到了一棵无花果树下哭
    on(tl, [HS.g, wall, tree], tE, .7); au.show(tl, tE + .1, .6); au.breathe(tl, tE, END); au.walk(tl, t0 + .1, 470, 2, { stride: 58 });
    on(tl, lFg, tFg + .4, .4); au.pose(tl, tFg + .5, 'hugKnees', .7); au.face(tl, tFg + .6, 'cry'); au.tears(tl, tFg + .9, tVo - tFg - .6); au.shakeBody(tl, tFg + 1.2, 1.4, .5, 4);
    // 一边哭一边问：还要多久？明天吗？怎么又是明天？为什么不能是现在？
    const TT = [tHl, tTm, tAg, tNw]; BB.forEach((b, i) => { POP(tl, b, TT[i] + .05, .4); UNPOP(tl, b, (TT[i + 1] ?? tNw + 1.8) - .05, .3); });
    au.to(tl, tHl, .4, { head: 4 }); au.to(tl, tNw, .4, { head: -4 });
    // 你注意，他这回开始问：为什么不是现在了
    POP(tl, cA, tNt + .5); drawX(tl, xA, tNo2 - .2); on(tl, arA, tNo2 + .1, .4); POP(tl, cB, tNo2 + .4);
    // 就在这个时候，隔壁有个小孩子的声音，像唱歌一样
    notes.forEach((n, i) => { const t = tVo + .1 + i * .55; tl.fromTo(n, { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: -60, y: -18, duration: .7, ease: 'sine.out', immediateRender: false }, t); tl.to(n, { opacity: 0, x: -150, y: -40, duration: .9, ease: 'sine.in' }, t + .7); });
    on(tl, lVo, tVo + .5, .4); au.pose(tl, tVo + .3, 'sitFloor', .6); au.face(tl, tVo + .4, 'wow'); au.to(tl, tVo + .5, .5, { head: -10 });
    tl.to([cA, xA, arA, cB], { opacity: .3, duration: .5 }, tJt);
  };

  // ════════ 读完那一句：“我不想再往下读了，也不需要了”——一道光安稳地照进心里，犹豫都吹散了 ════════
  // ── 还是那棵无花果树下：他坐在地上捧着书；把书放低（不读了），脸上平静下来；右上方一道光斜斜地照到他胸口，心口亮起来；
  //    身边几团灰雾（犹豫）被吹散；左上“这个下午”，一本打开的书：卷一 · 开头那句话
  A.read2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNd = OPT(AT, s, 'noneed', t0 + 1.6), tLt = OPT(AT, s, 'beam', tNd + 3.1), tHt = OPT(AT, s, 'heart', tLt + 1.4), tHs = OPT(AT, s, 'hes', tHt + 1.7),
      tBl = OPT(AT, s, 'blown', tHs + 1.8), tAf = OPT(AT, s, 'aft', tBl + 1.2), tCh = OPT(AT, s, 'ch1', tAf + 2.2), END = tCh + 3.4;
    ground(svg, 30, 970, GY, { a: .3 });
    const tree = treeG(svg, 600, GY, 1.35);
    const beam = mk('path', { d: 'M0,0', fill: 'rgba(255,226,160,.16)', opacity: 0 }, svg);
    const src = glowW(svg, 250, 26, 70, { a: .9, rays: 12, op: 1 }); gsap.set(src.W, { opacity: 0 });
    const au = person(svg, { x: 470, y: GY, h: 164, op: 0 }); au.pose(tl, 0, 'sitFloor', .01, { a1: 54, e1: 80, a2: 46, e2: 86, head: 18 }); au.face(tl, 0, 'neutral', .01);
    const bk = bookH(au.root, .5); au.hold(bk, 1, 10, -6);
    const FG = [[392, 236, 34, 0], [556, 226, 30, 2], [420, 176, 28, 4], [548, 292, 28, 1]].map(([x, y, r, k]) => fogG(svg, x, y, r, k)), lHs = L(svg, 476, 200, '犹豫', SOFTT, 24);
    const lAf = L(svg, 840, 66, '这个下午', GOLDT, 28), ob = openBookG(svg, 840, 170, 1.3), og = glowW(svg, 840, 168, 60, { a: .5, op: 1 }); gsap.set(og.W, { opacity: 0 });
    const lCh = L(svg, 840, 236, '卷一 · 开头那句话', GOLDT, 22);

    // 我不想再往下读了，我也不需要了
    on(tl, tree, tE, .6); au.show(tl, tE + .1, .6); popC(tl, bk, tE + .2); au.breathe(tl, tE, END);
    au.pose(tl, t0 + .2, 'sitFloor', .8, { a1: 26, e1: 56, a2: 20, e2: 60, head: 0 }); au.face(tl, t0 + .5, 'neutral'); au.face(tl, tNd + .2, 'content');
    // 好像有一道光，安稳地照在他的心里
    on(tl, src.W, tLt, .8); tl.fromTo(beam, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'sine.inOut', immediateRender: false }, tLt + .2);
    const cH = au.chestAt(); beam.setAttribute('d', `M222,0 L282,0 L${(cH[0] + 16).toFixed(1)},${(cH[1] + 10).toFixed(1)} L${(cH[0] - 8).toFixed(1)},${(cH[1] - 16).toFixed(1)} Z`);
    const hg = glowW(svg, cH[0], cH[1], 34, { a: .8, op: 1 }), hh = heartG(svg, cH[0], cH[1] + 2, 9, { fill: 'rgba(243,211,140,.75)', c: GOLDT }); gsap.set(hg.W, { opacity: 0 });
    on(tl, hg.W, tHt + .1, .8); on(tl, hh, tHt + .3, .5); au.to(tl, tHt + .2, .6, { head: -10 });
    // 把所有的犹豫都吹散了
    FG.forEach((f, i) => tl.fromTo(f, { opacity: 0, scale: .6, svgOrigin: f._o }, { opacity: 1, scale: 1, svgOrigin: f._o, duration: .5, immediateRender: false }, tHs + i * .15)); on(tl, lHs, tHs + .5, .4);
    FG.forEach((f, i) => tl.to(f, { x: -120 - i * 30, y: -20 - i * 6, opacity: 0, duration: 1.3, ease: 'sine.in' }, tBl + i * .12)); fadeOut(tl, lHs, tBl + .3, .5); sparkle(tl, svg, cH[0], cH[1], tBl + .6, { r: 30 });
    // 注意这个下午：卷一开头那句话
    on(tl, lAf, tAf + .2, .5); POP(tl, ob, tCh + .2); on(tl, og.W, tCh + .3, .8); on(tl, lCh, tCh + 1, .4);
  };

  // ════════ 罗马的港口：等船的时候，莫妮卡病倒了——“神所给我的，比我求的还要多” ════════
  // ── 母子俩拿着行李走到海边（回非洲），远处海平线上一条小船；她晃了一下，病倒了：躺在床上，他跪在床边；
  //    上方亮起一团光（神只画成光）；她一句一句说（泡泡），最后一句时光亮起来，他哭了
  A.ostia2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPo = OPT(AT, s, 'port', t0 + 2.4), tWa = OPT(AT, s, 'wait', tPo + 1.3), tIl = OPT(AT, s, 'sick', tWa + 1.4), tDi = OPT(AT, s, 'died', tIl + 2.3),
      tNo = OPT(AT, s, 'noth', tDi + 4.1), tLv = OPT(AT, s, 'live', tNo + 2.8), tOn = OPT(AT, s, 'one', tLv + 1.5), tSe = OPT(AT, s, 'see', tOn + 1.6), tMr = OPT(AT, s, 'more', tSe + 2.4), END = tMr + 2.7;
    const { seaG, bob } = window.FIG18H, { shipG } = window.FIG20H;
    ground(svg, 30, 600, GY, { a: .3 }); const sea = seaG(svg, 600, 990, GY - 6, 3), ship = shipG(svg, 900, GY - 30, .5); ship.setAttribute('opacity', 0);
    const au = person(svg, { x: 120, y: GY, h: 164, op: 0 }); au.face(tl, 0, 'neutral', .01);
    const bag = held(mk('g', {}, au.root)); mk('rect', { x: -11, y: -6, width: 22, height: 18, rx: 4, fill: 'rgba(160,136,104,.45)', stroke: '#c8b090', 'stroke-width': 1.8 }, bag); au.hold(bag, 2, 0, 8);
    const mo = person(svg, { x: 50, y: GY, h: 150, dress: true, op: 0 }); mo.face(tl, 0, 'smile', .01);
    const lAf = L(svg, 640, 84, '回非洲', SOFTT, 22), arA = arrowG(svg, 560, 110, 720, 110, { c: SOFTT, w: 2.4, dash: '6 6' }); gsap.set(arA, { opacity: 0 });
    const lPo = L(svg, 300, 70, '罗马的港口', GOLDT, 28);
    const bed = bedG(svg, 120, 340, GY, 44, true), mo2 = person(svg, { x: 250, y: bed._top, h: 150, dress: true, f: -1, op: 0 }); mo2.pose(tl, 0, 'lie', .01); mo2.face(tl, 0, 'tired', .01);
    const lt = glowW(svg, 600, 96, 62, { a: .8, rays: 10, op: 1 }); gsap.set(lt.W, { opacity: 0 });
    const hd = mo2.headAt();
    const BB = [['这世上，我已没有什么可留恋的了', INKT], ['我以前想多活几年', INKT], ['我只盼望一件事——', INKT], ['死前能看到你信主', INKT], ['神所给我的，比我求的还要多', GOLDT]]
      .map(([t, c]) => bub(svg, 236, 118, Math.max(220, t.length * 24 + 50), hd[0] + 2, hd[1] - 16, t, { s: 22, c }));

    // 准备回非洲，走到罗马的港口
    on(tl, sea.g, tE, .6); bob(tl, sea.ws, tE, END); au.show(tl, tE + .1, .6); mo.show(tl, tE + .2, .6); au.breathe(tl, tE, END); mo.breathe(tl, tE, tIl + 1.2);
    on(tl, arA, t0 + .3, .4); on(tl, lAf, t0 + .5, .4); au.walk(tl, t0 + .2, 430, 2.4, { stride: 58 }); mo.walk(tl, t0 + .3, 360, 2.4, { stride: 56 });
    on(tl, lPo, tPo + .2, .5); fadeOut(tl, [arA, lAf], tPo + .2, .4);
    // 等船到的时候
    tl.to(ship, { opacity: .55, duration: .8 }, tWa + .2); au.to(tl, tWa + .3, .4, { head: -6 }); mo.face(tl, tWa + .3, 'content');
    // 他的母亲莫妮卡病倒了
    mo.face(tl, tIl, 'tired'); mo.shakeBody(tl, tIl + .2, .8, .6, 3); mo.pose(tl, tIl + .5, 'bow', .5); au.turn(tl, tIl + .4, -1); au.face(tl, tIl + .5, 'wow');
    mo.fade(tl, tIl + 1.2, 0, .5); on(tl, bed, tIl + 1.3, .6); mo2.show(tl, tIl + 1.5, .6); mo2.breathe(tl, tIl + 1.5, END); fadeOut(tl, lPo, tIl + 1, .4);
    au.walk(tl, tIl + 1.3, 394, 1, { stride: 50 }); au.pose(tl, tIl + 2.3, 'kneel', .5); au.face(tl, tIl + 2.4, 'worry');
    // 去世的时候，对儿子说
    on(tl, lt.W, tDi + .2, 1.2); mo2.face(tl, tDi + .4, 'content'); mo2.to(tl, tDi + .4, .5, { head: -8 });
    // 一句一句
    const TT = [tNo, tLv, tOn, tSe, tMr]; BB.forEach((b, i) => { POP(tl, b, TT[i] + .05, .4); if (i < 4) UNPOP(tl, b, TT[i + 1] - .05, .3); });
    mo2.face(tl, tNo + .1, 'talk'); mo2.face(tl, tSe + 1.6, 'content'); au.face(tl, tSe + .4, 'cry'); au.tears(tl, tSe + .6, END - tSe - .6);
    pulse(tl, lt, tMr + .4, 1.2, 2, .4); sparkle(tl, svg, 600, 96, tMr + .5, { r: 40 }); mo2.face(tl, tMr + .3, 'smile');
  };

  // ════════ 希波：想找个安静地方读书祷告，故意躲着缺主教的城市——还是被当场“抓上去”按立了，他哭了 ════════
  // ── 第一幕：回到非洲，一间屋子里三个人：一个读书、一个跪着祷告、一个在桌前写；右边一张小地图：三个城，中间那个缺主教（虚线主教冠），
  //    一条路绕开它走；有点名气的信徒，被两个人当场按住，头上一顶虚线主教冠；
  //    第二幕：一座有空十字架的教堂（希波），他走过去，心想：有主教，很安全；进了教堂：老主教在台上说“我们教会需要一位牧师”，
  //    台下的人全都回过头来看他；几个人把他拉到前面，他跪下，老主教的手按在他头上（按立），他哭了；旁边的人安慰他：“别难过啊……”；
  //    几年之后，他头上戴上了主教冠：希波主教
  A.hippo2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRd = OPT(AT, s, 'read', t0 + 2.8), tPr = OPT(AT, s, 'pray', tRd + 1.7), tAv = OPT(AT, s, 'avoid', tPr + 1.6), tFa = OPT(AT, s, 'fame', tAv + 3.2),
      tGr = OPT(AT, s, 'grab', tFa + 2.5), tHp = OPT(AT, s, 'hippo', tGr + 2.5), tSf = OPT(AT, s, 'safe', tHp + 2.6), tBu = OPT(AT, s, 'but', tSf + 2.9), tOl = OPT(AT, s, 'old', tBu + 1.6),
      tNe = OPT(AT, s, 'need', tOl + 1.7), tTu = OPT(AT, s, 'turn', tNe + 2.5), tSa = OPT(AT, s, 'saw', tTu + 1.5), tUp = OPT(AT, s, 'up', tSa + 1.3), tOr = OPT(AT, s, 'ord', tUp + 1.5),
      tCr = OPT(AT, s, 'cry', tOr + 1.1), tCo = OPT(AT, s, 'comf', tCr + 1.3), tSd = OPT(AT, s, 'sad', tCo + 1.4), tLo = OPT(AT, s, 'lower', tSd + 1.3), tSo = OPT(AT, s, 'soon', tLo + 2.2),
      tTh = OPT(AT, s, 'smallpos', tSo + 1.9), tYe = OPT(AT, s, 'years', tTh + 3), tBi = OPT(AT, s, 'bish', tYe + .8), END = tBi + 2;
    const { churchG } = window.FIG18H;
    ground(svg, 30, 970, GY, { a: .3 });
    // ── 第一幕
    const S1 = mk('g', {}, svg), lAf = L(S1, 250, 52, '回到非洲', GOLDT, 26), HS = house(S1, 250, GY, 430, 176, { op: 0, rh: 60 });
    const r1 = person(S1, { x: 120, y: GY, h: 150, op: 0 }); r1.pose(tl, 0, 'sit', .01, READ); r1.face(tl, 0, 'content', .01); const ch1 = chair(S1, r1, 120, GY, 1, { op: 0 }); S1.appendChild(r1.outer);
    const rb = bookH(r1.root, .45); r1.hold(rb, 1, 10, -6);
    const r2 = person(S1, { x: 240, y: GY, h: 150, op: 0 }); r2.pose(tl, 0, 'kneelPray', .01); r2.face(tl, 0, 'content', .01);
    const r3 = person(S1, { x: 340, y: GY, h: 150, op: 0 }); r3.pose(tl, 0, 'sit', .01, SIT); r3.face(tl, 0, 'neutral', .01);
    const tp3 = GY - r3.SH - r3.H * .16, ch3 = chair(S1, r3, 340, GY, 1, { op: 0 }), dk3 = desk(S1, 382, 452, tp3, GY, { op: 0 }); S1.appendChild(r3.outer); const qu = quillOn(r3);
    const lR = [['读书', 120], ['祷告', 240], ['写东西', 360]].map(([t, x]) => L(S1, x, 200, t, SOFTT, 22));
    const MP = mk('g', { opacity: 0 }, S1); [560, 700, 840].forEach(x => house(MP, x, 150, 64, 40, { op: 1 })); const mt = mitreG(MP, 700, 84, 1.1); gsap.set(mt, { opacity: 1 });
    const lNo = L(MP, 700, 182, '缺主教', REDT, 20), road = P(MP, 'M520,218 C600,224 640,286 700,286 C760,286 800,224 880,218', { c: GOLDT, w: 2.6, op: 0 }),
      roadH = P(MP, 'M864,208 L880,218 L866,230', { c: GOLDT, w: 2.6, op: 0 }), lDet = L(MP, 700, 318, '绕着走', SOFTT, 20);
    const g1 = person(S1, { x: 720, y: GY, h: 150, op: 0 }); g1.face(tl, 0, 'neutral', .01);
    const g2 = person(S1, { x: 600, y: GY, h: 150, op: 0 }), g3 = person(S1, { x: 840, y: GY, h: 150, f: -1, op: 0 }); [g2, g3].forEach(p => p.face(tl, 0, 'grin', .01));
    const cFa = chip(S1, 720, 120, '有点名气', { icon: IC.star, c: GOLDT, s: 20 }), mt2 = mitreG(S1, 720, 186, 1.1), lGr = L(S1, 720, 70, '当场按住', REDT, 24);
    // ── 第二幕
    const S2 = mk('g', { opacity: 0 }, svg), chG = churchG(S2, 560, GY, 210, 134).g; gsap.set(chG, { opacity: 1 }); const lHp = L(S2, 760, 120, '希波', GOLDT, 30);
    const au = person(S2, { x: 70, y: GY, h: 164, op: 0 }); au.face(tl, 0, 'neutral', .01); const cSf = chip(S2, 260, 110, '有主教，很安全', { c: COOLT, s: 22 });
    const S3 = mk('g', { opacity: 0 }, svg);
    const apse = mk('g', {}, S3); mk('path', { d: `M780,${GY} L780,${GY - 170} A90,90 0 0 1 960,${GY - 170} L960,${GY}`, fill: 'rgba(255,226,160,.05)', stroke: SOFTT, 'stroke-width': 2.6 }, apse);
    P(apse, `M870,${GY - 300} L870,${GY - 266} M858,${GY - 290} L882,${GY - 290}`, { c: GOLDT, w: 3 });
    const vb = person(S3, { x: 880, y: GY, h: 172, f: -1, beard: true, mitre: true }); vb.face(tl, 0, 'talk', .01);
    const cg = [330, 410, 490].map((x, i) => { const p = person(S3, { x, y: GY, h: 150 + (i % 2) * 8 }); p.face(tl, 0, 'neutral', .01); return p; });
    const a2 = person(S3, { x: 150, y: GY, h: 164, mitre: true }); a2.face(tl, 0, 'neutral', .01); gsap.set(a2.mitre, { opacity: 0 });
    const bN = bub(svg, 640, 78, 330, 850, 170, '我们教会需要一位牧师', { s: 22, c: INKT });
    const ex = cg.map((p, i) => { const g = mk('g', { opacity: 0 }, svg); text(g, [330, 410, 490][i], 168, '!', { s: 34, c: GOLDT, font: 'Noto Serif SC', wt: 700 }); g._o = `${[330, 410, 490][i]} 160`; return g; });
    const BC = [['别难过啊', tSd], ['牧师比主教低一级', tLo], ['你早晚能当主教的', tSo]].map(([t]) => bub(svg, 470, 92, t.length * 24 + 60, 620, 190, t, { s: 22, c: INKT }));
    const lTh = L(svg, 250, 110, '人家以为：他嫌职位小', SOFTT, 22), lBi = L(svg, 640, 96, '希波主教', GOLDT, 32);

    // 回到非洲：找个安静的地方，跟几位朋友读书、祷告、写东西
    on(tl, [HS.g, ch1, ch3, dk3], tE, .6); on(tl, lAf, t0 + .2, .4); [r1, r2, r3].forEach((p, i) => { p.show(tl, tE + .1 + i * .12, .6); p.breathe(tl, tE, tHp + .5); }); popC(tl, rb, tE + .3); tl.set(qu, { opacity: 1 }, tE + .4);
    on(tl, lR[0], tRd + .6, .4); on(tl, lR[1], tPr + .1, .4); on(tl, lR[2], tPr + .8, .4); scribble(tl, r3, tPr + .6, 3);
    // 故意不去那些缺主教的城市
    on(tl, MP, tAv + .1, .6); on(tl, lNo, tAv + 1, .4); drawOn(tl, road, tAv + 1.4, 1.4); on(tl, lDet, tAv + 1.8, .4); on(tl, roadH, tAv + 2.7, .25); r1.face(tl, tAv + .5, 'smile');
    // 有点名气的信徒，真的会被当场按住
    fadeOut(tl, MP, tFa - .1, .4); g1.show(tl, tFa + .1, .5); POP(tl, cFa, tFa + .8); g1.breathe(tl, tFa, tHp + .5); g1.face(tl, tFa + .5, 'smile');
    g2.show(tl, tGr - .3, .4); g3.show(tl, tGr - .2, .4); g2.walk(tl, tGr, 672, .6, { stride: 40 }); g3.walk(tl, tGr + .05, 768, .6, { stride: 40 });
    g2.pose(tl, tGr + .6, 'reach', .3); g3.pose(tl, tGr + .65, 'reach', .3); g1.face(tl, tGr + .6, 'wow'); g1.sweat(tl, tGr + .8, 1.2); g1.shakeBody(tl, tGr + .7, .9, .8, 6);
    fadeOut(tl, cFa, tGr + .2, .3); popC(tl, mt2, tGr + .9); on(tl, lGr, tGr + .5, .4);
    // 后来他去了一趟希波：有主教，很安全
    tl.to(S1, { opacity: 0, duration: .6 }, tHp - .1); on(tl, S2, tHp + .1, .6); on(tl, lHp, tHp + .7, .4); au.show(tl, tHp + .2, .5); au.breathe(tl, tHp, tBu + .5);
    au.walk(tl, tHp + .3, 330, 2, { stride: 58 }); POP(tl, cSf, tSf + .6); au.face(tl, tSf + .5, 'smile'); au.pose(tl, tSf + .6, 'relax', .4);
    // 但是没想到那天：进了教堂，老主教在台上说
    tl.to(S2, { opacity: 0, duration: .5 }, tBu + .3); on(tl, S3, tBu + .6, .6); [a2, ...cg, vb].forEach(p => p.breathe(tl, tBu + .6, END));
    vb.gesture(tl, tOl + .2, tNe - tOl + 1.8, .5, 1.5); POP(tl, bN, tNe + .1);
    // 全场的人都回过头来，看到了奥古斯丁
    UNPOP(tl, bN, tTu + .4); cg.forEach((p, i) => { p.turn(tl, tTu + .1 + i * .18, -1); p.face(tl, tTu + .3 + i * .18, 'wow'); });
    ex.forEach((g, i) => POP(tl, g, tSa + i * .1, .35)); a2.face(tl, tSa + .2, 'wow'); a2.sweat(tl, tSa + .5, 1.2); vb.face(tl, tSa + .3, 'smile');
    // 他就这么被抓上去了：当场按立
    tl.to(ex, { opacity: 0, duration: .3 }, tUp); cg.forEach((p, i) => p.walk(tl, tUp + .05, [206, 250, 290][i], .6, { stride: 40 }));
    a2.walk(tl, tUp + .75, 700, 1.4, { stride: 56 }); a2.face(tl, tUp + .8, 'worry'); cg.forEach((p, i) => { p.walk(tl, tUp + .8 + i * .05, [600, 560, 520][i], 1.3, { stride: 56 }); p.face(tl, tUp + .9, 'happy'); });
    cg[0].pose(tl, tUp + 1.2, 'reach', .3); vb.walk(tl, tUp + 1.4, 790, .6, { stride: 40 });
    a2.pose(tl, tOr, 'kneel', .5); vb.pose(tl, tOr + .3, 'stand', .5, { a1: 78, e1: 18 }); cg[0].pose(tl, tOr, 'stand', .4); sparkle(tl, svg, 704, GY - 150, tOr + .6, { r: 30 });
    // 他哭了
    a2.face(tl, tCr, 'cry'); a2.tears(tl, tCr + .2, tTh - tCr + 1.5); a2.shakeBody(tl, tCr + .3, 1.2, .5, 4);
    // 旁边还有人安慰他：别难过啊，牧师比主教低一级，你早晚是能当主教的
    vb.pose(tl, tCo - .2, 'stand', .5); cg[0].walk(tl, tCo + .1, 640, .5, { stride: 30 }); cg[0].pose(tl, tCo + .6, 'stand', .4, { a1: 70, e1: 30 }); cg[0].face(tl, tCo + .6, 'smile');
    BC.forEach((b, i) => { const T = [tSd, tLo, tSo][i]; POP(tl, b, T + .05, .4); UNPOP(tl, b, i < 2 ? [tLo, tSo][i] - .05 : tTh - .1, .3); });
    cg[0].face(tl, tSd + .1, 'talk'); cg[0].gesture(tl, tLo, tTh - tLo - .2, .4, 1.5);
    // 人家还以为他是嫌职位小
    on(tl, lTh, tTh + .2, .5); a2.face(tl, tTh + 1, 'worry'); a2.sweat(tl, tTh + 1.2, 1.2);
    // 几年之后，他成了希波的主教
    fadeOut(tl, lTh, tYe - .2, .3); cg.forEach(p => p.fade(tl, tYe, 0, .5)); vb.fade(tl, tYe, 0, .5);
    a2.pose(tl, tYe + .3, 'stand', .6); a2.face(tl, tYe + .4, 'content'); tl.fromTo(a2.mitre, { opacity: 0 }, { opacity: 1, duration: .6, immediateRender: false }, tBi);
    sparkle(tl, svg, 700, GY - 170, tBi + .2, { r: 36 }); on(tl, lBi, tBi + .3, .5);
  };

  // ══════════════════════════ 视频02 后半（self2b：他为什么这样写）══════════════════════════
  // 说话的声波：头旁边三道弧（dir = 1 朝右，-1 朝左）
  const sayArcs = (svg, p, dir = 1, c = SOFTT) => { const [hx, hy] = p.headAt();
    return [0, 1, 2].map(i => P(svg, `M${hx + dir * (30 + i * 13)},${hy - 12 - i * 6} Q${hx + dir * (40 + i * 15)},${hy + 4} ${hx + dir * (30 + i * 13)},${hy + 20 + i * 6}`, { c, w: 2.2, op: 0 })); };
  const say = (tl, arcs, t, d = 1.1) => arcs.forEach((a, i) => { on(tl, a, t + i * .15, .2); tl.to(a, { opacity: 0, duration: .4 }, t + d + i * .1); });
  // 兔子（脚底中心 x、地面 gy）：朝右
  const rabbitG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par), c = '#e8dcc4';
    mk('ellipse', { cx: x, cy: gy - 12 * s, rx: 15 * s, ry: 10 * s, fill: 'rgba(232,220,196,.25)', stroke: c, 'stroke-width': 2 }, g);
    mk('circle', { cx: x + 15 * s, cy: gy - 22 * s, r: 7 * s, fill: 'rgba(232,220,196,.25)', stroke: c, 'stroke-width': 2 }, g);
    P(g, `M${x + 13 * s},${gy - 28 * s} q-4,${-14 * s} 0,${-20 * s} M${x + 18 * s},${gy - 28 * s} q2,${-14 * s} 7,${-18 * s}`, { c, w: 2 });
    mk('circle', { cx: x - 15 * s, cy: gy - 15 * s, r: 3.5 * s, fill: c }, g); g._o = `${x} ${gy}`; return g; };
  // 一张纸 / 一块板（左上 x, y，宽 w、高 h）
  const sheetG = (par, x, y, w, h, o = {}) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x, y, width: w, height: h, rx: o.rx ?? 6, fill: o.fill || 'rgba(246,231,196,.07)', stroke: o.c || '#e8dcc4', 'stroke-width': o.w || 2 }, g); g._o = `${x + w / 2} ${y + h / 2}`; return g; };
  // 一个打钩的单子项：✓ + 字（中心 x, y）
  const tick = (par, x, y, t, c = INKT, sz = 22) => L(par, x, y, '✓　' + t, c, sz);
  // 一本竖着的书脊（底边中心 x、地面 gy）
  const spineG = (par, x, gy, w = 26, h = 104, c = SOFTT) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: gy - h, width: w, height: h, rx: 3, fill: 'rgba(205,191,163,.12)', stroke: c, 'stroke-width': 2 }, g);
    P(g, `M${x - w / 2 + 4},${gy - h + 16} L${x + w / 2 - 4},${gy - h + 16} M${x - w / 2 + 4},${gy - 16} L${x + w / 2 - 4},${gy - 16}`, { c, w: 1.6 }); g._o = `${x} ${gy - h / 2}`; return g; };
  // 朋友圈的一条：头像、两行字、一颗心（中心 x, y）
  const postG = (par, x, y) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 62, y: y - 26, width: 124, height: 52, rx: 8, fill: 'rgba(185,198,218,.1)', stroke: COOLT, 'stroke-width': 1.8 }, g);
    mk('circle', { cx: x - 40, cy: y - 6, r: 10, fill: 'rgba(243,211,140,.35)', stroke: GOLDT, 'stroke-width': 1.6 }, g);
    P(g, `M${x - 22},${y - 10} L${x + 46},${y - 10} M${x - 22},${y + 4} L${x + 30},${y + 4}`, { c: COOLT, w: 2 });
    gsap.set(heartG(g, x + 44, y + 13, 5, { fill: 'rgba(224,104,90,.7)', c: REDT }), { opacity: 1 }); g._o = `${x} ${y}`; return g; };
  // 罐子（底边中心 x、地面 gy，宽 w、高 h）：罐身 + 盖子；g._lb 是贴标签的位置
  const jar2 = (par, x, gy, w = 120, h = 104) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: gy - h, width: w, height: h, rx: 14, fill: 'rgba(160,136,104,.16)', stroke: '#c8b090', 'stroke-width': 2.4 }, g);
    mk('rect', { x: x - w / 2 + 10, y: gy - h - 14, width: w - 20, height: 14, rx: 4, fill: 'rgba(160,136,104,.28)', stroke: '#c8b090', 'stroke-width': 2 }, g);
    g._lb = [x, gy - h / 2]; g._o = `${x} ${gy - h / 2}`; return g; };
  // 贴在罐子上的好听名字（金色小签，中心 x, y）
  const stickerG = (par, x, y, t, sz = 18) => { const g = mk('g', { opacity: 0 }, par), w = t.length * sz + 18;
    mk('rect', { x: x - w / 2, y: y - sz * .9, width: w, height: sz * 1.8, rx: 5, fill: 'rgb(74,62,40)', stroke: GOLDT, 'stroke-width': 1.8 }, g);
    text(g, x, y + sz * .36, t, { s: sz, c: GOLDT, font: 'Noto Serif SC', wt: 600 }); g._o = `${x} ${y}`; return g; };
  // 包装：罐子上一横一竖两道丝带 + 顶上一个蝴蝶结
  const ribbonG = (par, x, gy, w = 120, h = 104) => { const g = mk('g', { opacity: 0 }, par), c = '#e0a08c', top = gy - h - 14;
    P(g, `M${x - w / 2},${gy - h * .78} L${x + w / 2},${gy - h * .78} M${x + w * .34},${top} L${x + w * .34},${gy}`, { c, w: 4 });
    P(g, `M${x + w * .34},${top} q-18,-16 -22,-2 q4,10 22,2 q18,-16 22,-2 q-4,10 -22,2`, { c, w: 2.6 }); g._o = `${x} ${gy - h / 2}`; return g; };
  // 画框（左上 x, y，宽 w、高 h）
  const frameG = (par, x, y, w, h) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 8, y: y - 8, width: w + 16, height: h + 16, rx: 4, fill: 'none', stroke: '#c8a86a', 'stroke-width': 4 }, g);
    mk('rect', { x, y, width: w, height: h, rx: 2, fill: 'rgba(205,191,163,.05)', stroke: 'rgba(200,168,106,.5)', 'stroke-width': 1.6 }, g);
    g._o = `${x + w / 2} ${y + h / 2}`; return g; };

  // ════════ 你是希波教会的一个普通会友：新来的主教名气大、口才好，可传言也多；按立的时候，一位老主教站出来反对 ════════
  // ── 左边希波的教堂，“你”站在会友中间；讲台后面新来的主教（“名气很大”“口才极好”，说起话来一圈声波）；
  //    两个会友凑过来咬耳朵，一句一句的传言（以前信摩尼教 / 信了九年 / 在迦太基过得很乱 / 还有个儿子）；
  //    按立做主教：他头上戴上主教冠；右边一位白胡子的老主教走进来，指着他：“这人底子不干净！”
  A.rumor2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s), { churchG } = window.FIG18H;
    const t0 = AT(s.at), tMe = OPT(AT, s, 'mem', t0 + 2.2), tNw = OPT(AT, s, 'new', tMe + 2.5), tEl = OPT(AT, s, 'elo', tNw + 2.2), tRu = OPT(AT, s, 'rum', tEl + 1.7),
      tMa = OPT(AT, s, 'mani', tRu + 2.3), tNi = OPT(AT, s, 'nine', tMa + 2.8), tCa = OPT(AT, s, 'carth', tNi + 2.7), tSo = OPT(AT, s, 'son', tCa + 2.4), tOr = OPT(AT, s, 'ord', tSo + 2.1),
      tOl = OPT(AT, s, 'old', tOr + 2), tDi = OPT(AT, s, 'dirty', tOl + 3.3), END = tDi + 2;
    ground(svg, 30, 970, GY, { a: .3 });
    const chG = churchG(svg, 120, GY, 170, 118).g, lHp = L(svg, 120, 64, '希波教会', GOLDT, 26);
    const you = person(svg, { x: 330, y: GY, h: 150, op: 0 }); you.face(tl, 0, 'neutral', .01); const lYou = L(svg, 330, 390, '你', GOLDT, 24);
    const wa = person(svg, { x: 250, y: GY, h: 144, op: 0 }), wb = person(svg, { x: 412, y: GY, h: 140, f: -1, dress: true, op: 0 }); [wa, wb].forEach(p => p.face(tl, 0, 'neutral', .01));
    const lec = lecternG(svg, 646, GY), bp = person(svg, { x: 712, y: GY, h: 166, f: -1, mitre: true, op: 0 }); bp.face(tl, 0, 'content', .01); gsap.set(bp.mitre, { opacity: 0 });
    const arcs = sayArcs(svg, bp, -1), cFa = chip(svg, 712, 62, '名气很大', { icon: IC.star, c: GOLDT, s: 22 }), cEl = chip(svg, 712, 110, '口才极好', { c: GOLDT, s: 22 });
    const hA = wa.headAt(), hB = wb.headAt();
    const B1 = bub(svg, 300, 96, 240, hA[0] + 10, hA[1] - 18, '听说以前信摩尼教', { s: 22, c: INKT }), c9 = chip(svg, 486, 96, '信了九年', { c: GOLDT, s: 20 });
    const B2 = bub(svg, 352, 96, 274, hB[0] - 10, hB[1] - 18, '听说在迦太基过得很乱', { s: 22, c: INKT }), B3 = bub(svg, 300, 96, 210, hA[0] + 10, hA[1] - 18, '听说还有个儿子', { s: 22, c: INKT });
    const lOr = L(svg, 712, 120, '按立做主教', GOLDT, 24);
    const ob = person(svg, { x: 990, y: GY, h: 164, f: -1, beard: true, mitre: true, op: 0 }); ob.face(tl, 0, 'frown', .01);
    const lOl = L(svg, 870, 140, '资历很深的老主教', SOFTT, 20);
    const B4 = bub(svg, 800, 70, 260, 856, 170, '这人底子不干净！', { s: 24, c: '#f0a090' });

    // 把自己放到希波教会一个普通会友的位置上
    on(tl, chG, tE, .7); on(tl, lHp, t0 + 1, .4); you.show(tl, tE + .1, .6); you.breathe(tl, tE, END); wa.show(tl, tE + .2, .6); wb.show(tl, tE + .3, .6);
    wa.breathe(tl, tE, END); wb.breathe(tl, tE, END); on(tl, lYou, tMe + .2, .4); you.face(tl, tMe + .3, 'look');
    // 新来的主教：名气特别大，口才也特别好
    on(tl, lec, tNw, .5); bp.show(tl, tNw + .1, .6); bp.breathe(tl, tNw, END); POP(tl, cFa, tNw + .8); [you, wa, wb].forEach((p, i) => p.face(tl, tNw + .9 + i * .1, 'smile'));
    POP(tl, cEl, tEl + .3); bp.pose(tl, tEl + .2, 'open', .4); bp.face(tl, tEl + .3, 'talk'); say(tl, arcs, tEl + .4, 1.2); bp.face(tl, tEl + 1.8, 'content'); bp.pose(tl, tEl + 1.8, 'stand', .5);
    // 关于他的传言也比较多：两边的会友凑过来咬耳朵
    wa.to(tl, tRu + .2, .5, { lean: 10, head: 12 }); wb.to(tl, tRu + .3, .5, { lean: 10, head: 12 }); you.face(tl, tRu + .5, 'neutral'); [wa, wb].forEach(p => p.face(tl, tRu + .4, 'grin'));
    POP(tl, B1, tMa + .2); you.turn(tl, tMa + .2, -1); you.face(tl, tMa + .5, 'wow'); POP(tl, c9, tNi + .3);
    UNPOP(tl, [B1, c9], tCa - .4); POP(tl, B2, tCa + .1); you.turn(tl, tCa, 1); you.face(tl, tCa + .4, 'worry');
    UNPOP(tl, B2, tSo); POP(tl, B3, tSo + .5); you.turn(tl, tSo + .3, -1); you.face(tl, tSo + .8, 'wow');
    // 按立做主教的时候
    UNPOP(tl, B3, tOr); UNPOP(tl, [cFa, cEl], tOr); wa.to(tl, tOr, .5, { lean: 0, head: 0 }); wb.to(tl, tOr, .5, { lean: 0, head: 0 }); you.turn(tl, tOr + .1, 1); [you, wa, wb].forEach(p => p.face(tl, tOr + .2, 'neutral'));
    tl.fromTo(bp.mitre, { opacity: 0 }, { opacity: 1, duration: .6, immediateRender: false }, tOr + .5); sparkle(tl, svg, 712, 150, tOr + .7, { r: 30 }); on(tl, lOr, tOr + .6, .4);
    // 资历很深的老主教站出来反对
    fadeOut(tl, lOr, tOl, .4); ob.show(tl, tOl + .1, .5); ob.walk(tl, tOl + .2, 878, 1.2, { stride: 44 }); on(tl, lOl, tOl + 1.6, .4);
    ob.pose(tl, tOl + 2, 'point', .4); ob.face(tl, tOl + 2, 'angry'); bp.turn(tl, tOl + 1.2, 1); bp.face(tl, tOl + 1.4, 'worry');
    // 说这人底子不干净
    fadeOut(tl, lOl, tDi, .3); POP(tl, B4, tDi + .1); ob.shakeBody(tl, tDi + .2, .8, .6); bp.face(tl, tDi + .6, 'sad'); bp.sweat(tl, tDi + .8, 1.2);
    [you, wa, wb].forEach((p, i) => p.face(tl, tDi + .4 + i * .1, 'wow'));
  };

  // ════════ 换了你会怎么办？今天的标准做法：写一份声明（写给大家看）；奥古斯丁写了十三卷——写给神，第二人称“你” ════════
  // ── 第一幕：一个人坐在桌前写声明；右边一张大纸：“声　明”，一行行写上（年少时走过一段弯路 / 迅速回到神的恩典 / 今后全心投入事奉），
  //    底下“以前…… → 现在……”；纸下三个人仰头看
  //    第二幕：奥古斯丁坐在桌前写，桌边的书一卷卷摞到十三卷；下面那三个人打叉（不是写给会众的）；上面一团光（神），光里一个“你”；
  //    右边一张单子，一项项打钩：偷梨、那个女人、“不要现在”、骗母亲的那一晚；两个人冒问号——别人不知道的事，他自己往外说
  A.decl2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSd = OPT(AT, s, 'std', t0 + 2.1), tTo = OPT(AT, s, 'tone', tSd + 3.2), tW1 = OPT(AT, s, 'wr1', tTo + 4.4), tW2 = OPT(AT, s, 'wr2', tW1 + 2.9), tW3 = OPT(AT, s, 'wr3', tW2 + 2.5),
      tWa = OPT(AT, s, 'was', tW3 + 5), tNo = OPT(AT, s, 'now', tWa + 1.6), tBk = OPT(AT, s, 'b13', tNo + 2.4), tNc = OPT(AT, s, 'notc', tBk + 2.2), tGo = OPT(AT, s, 'god', tNc + 2.1),
      tYo = OPT(AT, s, 'you', tGo + 2.7), tPe = OPT(AT, s, 'pear', tYo + 1.9), tWo = OPT(AT, s, 'wom', tPe + 1.4), tNy = OPT(AT, s, 'notyet', tWo + 3), tLi = OPT(AT, s, 'lie', tNy + 2.1),
      tUn = OPT(AT, s, 'unk', tLi + 2.5), tOu = OPT(AT, s, 'out', tUn + 1.2), END = tOu + 2.5;
    ground(svg, 30, 970, GY, { a: .3 });
    // 第一幕：写声明
    const S1 = mk('g', {}, svg);
    const wr = person(S1, { x: 120, y: GY, h: 150, op: 0 }); wr.pose(tl, 0, 'sit', .01, SIT); wr.face(tl, 0, 'neutral', .01);
    const top = GY - wr.SH - wr.H * .16, ch1 = chair(S1, wr, 120, GY, 1, { op: 0 }), dk1 = desk(S1, 160, 290, top, GY, { op: 0 }); S1.appendChild(wr.outer); const q1 = quillOn(wr);
    const PN = sheetG(S1, 420, 16, 440, 200), lDe = L(S1, 640, 58, '声　明', GOLDT, 30);
    const DL = [['年少时走过一段弯路……', 98], ['迅速回到神的恩典……', 132], ['今后全心投入事奉……', 166]].map(([t, y]) => L(S1, 640, y, t, INKT, 22));
    const lWa = L(S1, 556, 204, '以前……', SOFTT, 22), arW = arrowG(S1, 602, 197, 672, 197, { c: SOFTT, w: 2.2 }); gsap.set(arW, { opacity: 0 }); const lNo = L(S1, 726, 204, '现在……', GOLDT, 22);
    const cTo = chip(S1, 290, 96, '言辞恳切', { c: COOLT, s: 22 });
    const rd = [560, 640, 720].map((x, i) => { const p = person(svg, { x, y: GY, h: 112 + (i % 2) * 6, f: i === 2 ? -1 : 1, op: 0 }); p.face(tl, 0, 'neutral', .01); return p; });
    const xRd = crossX(svg, 640, 290, 62);
    // 第二幕：十三卷，写给神
    const S2 = mk('g', { opacity: 0 }, svg);
    const au = person(S2, { x: 120, y: GY, h: 156, op: 0 }); au.pose(tl, 0, 'sit', .01, SIT); au.face(tl, 0, 'neutral', .01);
    const top2 = GY - au.SH - au.H * .16; gsap.set(chair(S2, au, 120, GY, 1, { op: 0 }), { opacity: 1 }); gsap.set(desk(S2, 160, 290, top2, GY, { op: 0 }), { opacity: 1 }); S2.appendChild(au.outer); const q2 = quillOn(au);
    const BK = Array.from({ length: 13 }, (_, i) => { const b = mk('rect', { x: 316 + (i % 2) * 4, y: GY - 9 * (i + 1), width: 54, height: 8, rx: 2, fill: i % 3 ? 'rgba(205,191,163,.2)' : 'rgba(243,211,140,.28)', stroke: i % 3 ? SOFTT : GOLDT, 'stroke-width': 1.4, opacity: 0 }, svg); return b; });
    const l13 = L(svg, 345, GY - 136, '十三卷', GOLDT, 24);
    const lt = glowW(svg, 560, 70, 54, { a: .85, rays: 10, op: 1 }); gsap.set(lt.W, { opacity: 0 }); const lYo = L(svg, 560, 84, '你', '#fff3cf', 40);
    (lYo.tagName === 'text' ? [lYo] : [...lYo.querySelectorAll('text')]).forEach(e => { e.setAttribute('stroke', 'rgba(24,16,4,.9)'); e.setAttribute('stroke-width', '8'); e.setAttribute('stroke-linejoin', 'round'); e.setAttribute('paint-order', 'stroke'); });
    const TK = [['偷梨', 128], ['那个女人', 170], ['“不要现在”', 212], ['骗母亲的那一晚', 254]].map(([t, y]) => tick(svg, 836, y, t));
    const ot = [560, 650].map(x => { const p = person(svg, { x, y: GY, h: 128, f: -1, op: 0 }); p.face(tl, 0, 'neutral', .01); return p; }), qs = [560, 650].map(x => qm(svg, x, 186, 34));
    const arcs = sayArcs(svg, au, 1, GOLDT);

    // 今天的标准做法：写一份声明
    on(tl, [ch1, dk1], tE, .6); wr.show(tl, tE + .1, .6); wr.breathe(tl, tE, tBk); wr.face(tl, t0 + .3, 'worry'); wr.to(tl, t0 + .3, .4, { head: 8 });
    tl.set(q1, { opacity: 1 }, tSd + .3); wr.face(tl, tSd + .3, 'neutral'); on(tl, PN, tSd + .6, .6); on(tl, lDe, tSd + 2.2, .4); scribble(tl, wr, tSd + .5, tNo - tSd + 1);
    rd.forEach((p, i) => { p.show(tl, tSd + 1 + i * .15, .6); p.breathe(tl, tSd + 1, tGo + 1); p.to(tl, tSd + 1.6, .5, { head: -12 }); });
    // 言辞恳切一点，该认真的认真一点
    POP(tl, cTo, tTo + .3); wr.face(tl, tTo + .3, 'worry'); UNPOP(tl, cTo, tW1 - .3);
    // 年少时走过一段弯路 / 迅速回到神的恩典 / 今后全心投入事奉
    on(tl, DL[0], tW1 + 1.9, .5); on(tl, DL[1], tW3 + .5, .5); on(tl, DL[2], tW3 + 1.7, .5); wr.face(tl, tW3 + 1.4, 'content');
    // 我以前怎么怎么样，那么现在我怎么怎么样
    on(tl, lWa, tWa + .3, .4); on(tl, arW, tNo + .2, .3); on(tl, lNo, tNo + .5, .4); rd.forEach((p, i) => { p.face(tl, tNo + .8 + i * .1, 'smile'); p.nod(tl, tNo + 1 + i * .1, 1, 8); });
    // 奥古斯丁写了十三卷
    fadeOut(tl, S1, tBk - .2, .5); tl.set(q1, { opacity: 0 }, tBk + .3); rd.forEach(p => p.face(tl, tBk, 'neutral'));
    on(tl, S2, tBk, .5); au.show(tl, tBk + .1, .5); au.breathe(tl, tBk, END); tl.set(q2, { opacity: 1 }, tBk + .4); scribble(tl, au, tBk + .5, tOu - tBk - .8);
    BK.forEach((b, i) => tl.fromTo(b, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: .22, ease: 'power2.out', immediateRender: false }, tBk + .3 + i * .09)); on(tl, l13, tBk + 1, .4);
    // 这个不是给会众写的
    drawX(tl, xRd, tNc + .9); rd.forEach(p => p.fade(tl, tGo + .2, 0, .6)); tl.to(xRd, { opacity: 0, duration: .5 }, tGo + .3);
    // 是写给神的：全书从头到尾用的是第二人称“你”
    on(tl, lt.W, tGo + .5, 1); au.to(tl, tGo + .6, .5, { head: -10 }); au.face(tl, tGo + .7, 'content'); on(tl, lYo, tYo + .8, .5); sparkle(tl, svg, 622, 30, tYo + .9, { r: 22 });
    // 偷梨、那个女人、“不要现在”、骗母亲的那一晚：都写进去了
    on(tl, TK[0], tPe + .2, .4); on(tl, TK[1], tWo + .3, .4); on(tl, TK[2], tNy + .1, .4); on(tl, TK[3], tLi + .5, .4); au.face(tl, tPe + .3, 'sad');
    // 别人不知道的事，他自己却往外说
    ot.forEach((p, i) => { p.show(tl, tUn + i * .12, .5); p.breathe(tl, tUn, END); }); qs.forEach((q, i) => POP(tl, q, tUn + .5 + i * .12));
    au.to(tl, tOu, .4, { head: 0 }); au.face(tl, tOu + .1, 'talk'); say(tl, arcs, tOu + .2, 1.4); UNPOP(tl, qs, tOu + .9); ot.forEach((p, i) => p.face(tl, tOu + .7 + i * .1, 'wow'));
  };

  // ════════ 为什么对着神写，不对着读者写？对着人写，再诚实也忍不住管理形象；对着神写，祂本来就知道，只能说实话 ════════
  // ── 中间一道虚线分开。左边：一个人坐着写，头上三只大眼睛盯着（对着人写）；他回头看、冒汗，纸上划掉一行（这句怎么说好听一点？），
  //    想一想（那件事要不要提？）。右边：上面一团光（对着神写），一个人坐着写；左边的眼睛和泡泡都暗下去（没有意义）；
  //    “祂本来就知道”；右边的人一行行写下去：说实话——唯一能做的
  A.face2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s), { eyeG } = window.FIG17H;
    const t0 = AT(s.at), tRd = OPT(AT, s, 'rd', t0 + 2.6), tPp = OPT(AT, s, 'ppl', tRd + 3.4), tIm = OPT(AT, s, 'img', tPp + 2.8), tNi = OPT(AT, s, 'nice', tIm + 2.8), tMn = OPT(AT, s, 'men', tNi + 2.5),
      tGw = OPT(AT, s, 'godw', tMn + 2.2), tMo = OPT(AT, s, 'moot', tGw + 1.3), tKn = OPT(AT, s, 'know', tMo + 1.7), tTr = OPT(AT, s, 'tru', tKn + 1.6), tOn = OPT(AT, s, 'only', tTr + 2.4), tT2 = OPT(AT, s, 'tru2', tOn + 2.1), END = tT2 + 2.3;
    ground(svg, 30, 970, GY, { a: .3 });
    const mid = P(svg, `M500,30 L500,${GY + 6}`, { c: 'rgba(205,191,163,.35)', w: 2, op: 0, dash: '6 8' });
    // 左：对着人写
    const wa = person(svg, { x: 130, y: GY, h: 150, op: 0 }); wa.pose(tl, 0, 'sit', .01, SIT); wa.face(tl, 0, 'neutral', .01);
    const tA = GY - wa.SH - wa.H * .16, chA = chair(svg, wa, 130, GY, 1, { op: 0 }), dkA = desk(svg, 170, 300, tA, GY, { op: 0 }); svg.appendChild(wa.outer); const qa = quillOn(wa);
    const EY = [[90, 118], [250, 96], [410, 118]].map(([x, y]) => eyeG(svg, x, y, .8)), lPp = L(svg, 250, 40, '对着人写', SOFTT, 26);
    const lIm = L(svg, 250, 186, '忍不住管理形象', INKT, 22);
    const pa = mk('rect', { x: 192, y: tA - 46, width: 80, height: 42, rx: 2, fill: 'rgba(246,231,196,.1)', stroke: '#e8dcc4', 'stroke-width': 1.6, opacity: 0 }, svg), lnA = P(svg, `M198,${tA - 30} L262,${tA - 30}`, { c: INKT, w: 1.8, op: 0 }), xA = P(svg, `M192,${tA - 36} L266,${tA - 24}`, { c: REDT, w: 2.4, op: 0 });
    const BN = bub(svg, 240, 180, 290, 150, 236, '这句怎么说好听一点？', { s: 22, c: INKT }), BM = bub(svg, 240, 180, 240, 150, 236, '那件事要不要提？', { s: 22, c: COOLT, kind: 'think' });
    // 右：对着神写
    const lt = glowW(svg, 760, 70, 52, { a: .85, rays: 10, op: 1 }); gsap.set(lt.W, { opacity: 0 }); const lGw = L(svg, 760, 150, '对着神写', GOLDT, 26);
    const wb = person(svg, { x: 640, y: GY, h: 150, op: 0 }); wb.pose(tl, 0, 'sit', .01, SIT); wb.face(tl, 0, 'neutral', .01);
    const tB = GY - wb.SH - wb.H * .16, chB = chair(svg, wb, 640, GY, 1, { op: 0 }), dkB = desk(svg, 680, 810, tB, GY, { op: 0 }); svg.appendChild(wb.outer); const qb = quillOn(wb);
    const pb = mk('rect', { x: 698, y: tB - 46, width: 84, height: 42, rx: 2, fill: 'rgba(246,231,196,.1)', stroke: '#e8dcc4', 'stroke-width': 1.6, opacity: 0 }, svg), lnB = [0, 1, 2].map(i => P(svg, `M704,${tB - 34 + i * 8} L${i === 2 ? 744 : 772},${tB - 34 + i * 8}`, { c: INKT, w: 1.6, op: 0 }));
    const lKn = L(svg, 760, 192, '祂本来就知道', INKT, 22), cTr = chip(svg, 900, 250, '说实话', { c: GOLDT, s: 24 }), lOn = L(svg, 900, 300, '唯一能做的', SOFTT, 18);

    // 他为什么对着神写，不对着我们读者写
    on(tl, mid, tE, .6); on(tl, [chA, dkA, chB, dkB, pa, pb], tE, .6); wa.show(tl, tE + .1, .6); wb.show(tl, tE + .2, .6); wa.breathe(tl, tE, END); wb.breathe(tl, tE, END);
    tl.set([qa, qb], { opacity: 1 }, tE + .4); scribble(tl, wa, t0 + .4, tIm - t0); wb.to(tl, t0 + .4, .4, { head: 8 }); wb.face(tl, t0 + .6, 'neutral');
    // 我们对着人写
    EY.forEach((e, i) => POP(tl, e, tPp + .1 + i * .15)); on(tl, lPp, tPp + .2, .4); wa.face(tl, tPp + .6, 'worry');
    // 再诚实，也忍不住会管理自己的形象
    wa.to(tl, tIm + .3, .4, { head: -14 }); wa.sweat(tl, tIm + .8, 1.4); on(tl, lIm, tIm + 1.8, .4); wa.to(tl, tIm + 1.6, .4, { head: 0 });
    // 这句话怎么说好听一点：划掉重写
    fadeOut(tl, lIm, tNi, .3); POP(tl, BN, tNi + .2); drawOn(tl, lnA, tNi + .4, .4); drawOn(tl, xA, tNi + 1.2, .3); scribble(tl, wa, tNi + 1.6, 1);
    // 那件事我要不要提
    UNPOP(tl, BN, tMn); POP(tl, BM, tMn + .1); wa.face(tl, tMn + .2, 'look'); wa.to(tl, tMn + .2, .4, { head: 10 });
    // 如果是对着神写：这些完全没有意义
    on(tl, lt.W, tGw + .2, 1); on(tl, lGw, tGw + .5, .4); wb.to(tl, tGw + .4, .5, { head: -10 }); wb.face(tl, tGw + .6, 'content');
    tl.to([...EY, BM, lPp, xA, lnA], { opacity: .18, duration: .7 }, tMo + .2); wa.fade(tl, tMo + .2, .4, .7);
    // 因为祂本来就知道
    on(tl, lKn, tKn + .3, .4);
    // 你能做的，就是说实话；唯一能做的，就是说实话
    wb.to(tl, tTr, .4, { head: 6 }); lnB.forEach((l, i) => drawOn(tl, l, tTr + .2 + i * .5, .45)); scribble(tl, wb, tTr + .2, tT2 - tTr + 1.2); POP(tl, cTr, tTr + 1.3);
    on(tl, lOn, tOn + .8, .4); sparkle(tl, svg, 900, 250, tT2 + .9, { r: 30 }); tl.to(lt.W, { scale: 1.12, svgOrigin: '760 70', duration: .8, yoyo: true, repeat: 1 }, tT2 + .6);
  };

  // ════════ 很多见证是“以前很糟 → 信了主 → 现在好了”；可卷十写的是“现在的我”：一个当了主教的人，还在一样一样地查自己 ════════
  // ── 第一幕：左边一个灰溜溜的人（以前很糟），一道箭头（信了主），右边一个笑的人（现在好了）——前后对比
  //    第二幕：一排十本书：前九本是信主的经历，第十本亮起来：现在的我；戴主教冠的奥古斯丁拿起放大镜照自己
  //    第三幕：三小格，一样一样查——吃（桌上的面包，吃得很香，停下来：太享受了？）、听（教会里的诗歌，音符飘：歌词？旋律？）、
  //    好奇（他在野外走，一只狗追一只兔子跑过，他忍不住停下来回头看）
  //    第四幕：被人夸（几个人鼓掌，他笑：喜欢被人夸，戒不掉）；他摆手不要夸，头上却冒出一顶小王冠（得意）——为“不爱虚荣”而虚荣；
  //    手里一封公开的书信；最后他跪下：连谦卑都想让人夸
  A.ten2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s), { table } = window.FIG13H, { dogG, breadG } = window.FIG20H, { magH } = window.FIG22H, { letterG } = window.FIG21H;
    const t0 = AT(s.at), tBa = OPT(AT, s, 'bad', t0 + 2.2), tBe = OPT(AT, s, 'bel', tBa + 1.1), tGd = OPT(AT, s, 'good', tBe + 1.8), tCl = OPT(AT, s, 'clean', tGd + 1.3), tNs = OPT(AT, s, 'notst', tCl + 2.7),
      tN9 = OPT(AT, s, 'nine', tNs + 1.9), tTn = OPT(AT, s, 'ten', tN9 + 3.3), tMe = OPT(AT, s, 'me', tTn + 2.1), tBs = OPT(AT, s, 'bish', tMe + 1.6), tFi = OPT(AT, s, 'fight', tBs + 1.8),
      tEa = OPT(AT, s, 'each', tFi + 2), tEt = OPT(AT, s, 'eat', tEa + 1.7), tEj = OPT(AT, s, 'enjoy', tEt + 1.5), tHe = OPT(AT, s, 'hear', tEj + 1.6), tSg = OPT(AT, s, 'song', tHe + 1.6),
      tLy = OPT(AT, s, 'lyr', tSg + 1.7), tMl = OPT(AT, s, 'mel', tLy + 2.3), tCu = OPT(AT, s, 'cur', tMl + 1.5), tFd = OPT(AT, s, 'field', tCu + 1.8), tDg = OPT(AT, s, 'dog', tFd + 1.7),
      tSt = OPT(AT, s, 'stop', tDg + 1.7), tBt = OPT(AT, s, 'best', tSt + 2.9), tPr = OPT(AT, s, 'praise', tBt + 1.2), tLk = OPT(AT, s, 'like', tPr + 1.6), tQt = OPT(AT, s, 'quit', tLk + 2.5),
      tWs = OPT(AT, s, 'worse', tQt + 1.8), tPd = OPT(AT, s, 'proud', tWs + 1.4), tVa = OPT(AT, s, 'vain', tPd + 2.8), tPb = OPT(AT, s, 'pub', tVa + 4.7), tLt = OPT(AT, s, 'letter', tPb + 1),
      tHu = OPT(AT, s, 'humb', tLt + 3.2), END = tHu + 2.8;
    ground(svg, 30, 970, GY, { a: .3 });
    // 第一幕：见证的前后对比
    const S0 = mk('g', {}, svg);
    const pA = person(S0, { x: 200, y: GY, h: 150, op: 0 }); pA.pose(tl, 0, 'bow', .01); pA.face(tl, 0, 'sad', .01);
    const pB = person(S0, { x: 800, y: GY, h: 156, op: 0 }); pB.face(tl, 0, 'happy', .01);
    const lBa = L(S0, 200, 140, '以前很糟', SOFTT, 24), lGd = L(S0, 800, 130, '现在好了', GOLDT, 24), lBe = L(S0, 500, 222, '信了主', GOLDT, 24), lCl = L(S0, 500, 70, '前后对比', SOFTT, 26);
    const arB = arrowG(S0, 300, 256, 700, 256, { c: GOLDT, w: 2.6, dash: '8 8' }); gsap.set(arB, { opacity: 0 });
    // 第二幕：十卷书
    const S1 = mk('g', {}, svg), SP = Array.from({ length: 10 }, (_, i) => spineG(S1, 300 + i * 40, GY, 30, 104, i === 9 ? GOLDT : SOFTT));
    const l19 = L(S1, 480, GY - 126, '卷一 — 卷九', SOFTT, 22), lCv = L(S1, 480, GY - 160, '信主的经历', SOFTT, 22), l10 = L(S1, 660, GY - 126, '卷十', GOLDT, 24), lMe = L(S1, 660, GY - 160, '现在的我', GOLDT, 24);
    const au = person(svg, { x: 500, y: GY, h: 160, mitre: true, op: 0 }); au.face(tl, 0, 'neutral', .01); const mg = magH(au.root); gsap.set(mg, { opacity: 0 }); au.hold(mg, 1, 4, -8);
    const lEa = L(svg, 500, 60, '一样一样地查', GOLDT, 26), hA = au.headAt();
    // 第三幕：吃 / 听 / 好奇（三小格）
    const C1 = mk('g', { opacity: 0 }, svg), C2 = mk('g', { opacity: 0 }, svg), C3 = mk('g', { opacity: 0 }, svg);
    const tb = table(C1, 120, 260, GY - 62, GY, { op: 1 }), br = breadG(C1, 176, GY - 70, .9); gsap.set(br, { opacity: 1 });
    const e1 = person(C1, { x: 70, y: GY, h: 128, mitre: true }); e1.face(tl, 0, 'neutral', .01); const lE = L(C1, 170, 60, '吃', GOLDT, 28);
    const qE = qm(svg, 70, 160, 30), cEj = chip(svg, 190, 110, '太享受了？', { c: COOLT, s: 20 });
    const arch = P(C2, `M390,${GY} L390,${GY - 130} A110,90 0 0 1 610,${GY - 130} L610,${GY}`, { c: 'rgba(205,191,163,.45)', w: 2.2 });
    const e2 = person(C2, { x: 500, y: GY, h: 128, mitre: true }); e2.face(tl, 0, 'neutral', .01); const lH = L(C2, 500, 60, '听', GOLDT, 28);
    const NT = [[420, 196], [452, 166], [552, 180], [586, 152]].map(([x, y]) => noteG(svg, x, y, .8)), cLy = chip(svg, 430, 110, '歌词？', { c: COOLT, s: 20 }), cMl = chip(svg, 570, 110, '旋律？', { c: COOLT, s: 20 });
    const grass = P(C3, Array.from({ length: 9 }, (_, i) => `M${680 + i * 34},${GY} l-4,-12 M${684 + i * 34},${GY} l4,-14`).join(' '), { c: 'rgba(143,191,138,.6)', w: 2 });
    const e3 = person(C3, { x: 940, y: GY, h: 128, f: -1, mitre: true }); e3.face(tl, 0, 'neutral', .01); const lC = L(C3, 820, 60, '好奇', GOLDT, 28);
    const rab = rabbitG(svg, 680, GY, .9), dog = dogG(svg, 630, GY, .7), cSt = chip(svg, 820, 110, '忍不住停下来看', { c: COOLT, s: 20 });
    // 第四幕：被人夸
    const cp = [[300, 1], [380, 1], [700, -1]].map(([x, f]) => { const p = person(svg, { x, y: GY, h: 128, f, op: 0 }); p.face(tl, 0, 'smile', .01); return p; });
    const lPr = L(svg, 500, 60, '被人夸', GOLDT, 26), cLk = chip(svg, 330, 120, '喜欢被人夸', { icon: IC.heart, c: GOLDT, s: 22 }), cQt = chip(svg, 680, 120, '戒不掉', { c: REDT, bc: REDT, s: 22 });
    const lNc = L(svg, 300, 150, '不在乎别人夸', COOLT, 22), cPd = chip(svg, 700, 150, '得意', { c: GOLDT, s: 22 }), crn = crown(svg, hA[0], hA[1] - au.HR - 46, .5);
    const lVa = L(svg, 500, 106, '为“不爱虚荣”而虚荣', REDT, 26), lt = letterG(svg, 590, 250, 1.1), lLt = L(svg, 700, 236, '公开的书信', SOFTT, 22);
    const lHu = L(svg, 500, 106, '我连谦卑都想让人夸', GOLDT, 28);

    // 很多见证：以前很糟 → 信了主 → 现在好了
    pA.show(tl, tE + .1, .6); pA.breathe(tl, tE, tNs + 1); on(tl, lBa, tBa + .3, .4); on(tl, arB, tBe + .4, .6); on(tl, lBe, tBe + .7, .4);
    pB.show(tl, tGd, .5); pB.breathe(tl, tGd, tNs + 1); on(tl, lGd, tGd + .2, .4); sparkle(tl, svg, 800, 220, tGd + .3, { r: 30 }); pB.hop(tl, tGd + .4, 10, 1, .25); on(tl, lCl, tCl + .2, .4);
    // 但《忏悔录》不是这个结构：信主的经历写到第九卷就结束了
    fadeOut(tl, S0, tNs, .6); SP.slice(0, 9).forEach((b, i) => popC(tl, b, tNs + .8 + i * .1)); on(tl, lCv, tN9 + .6, .4); on(tl, l19, tN9 + 1.6, .4);
    // 第十卷：现在的我
    popC(tl, SP[9], tTn + .5); tl.to(SP[9], { scale: 1.08, svgOrigin: `660 ${GY - 52}`, duration: .5, yoyo: true, repeat: 1 }, tTn + 1.1); on(tl, l10, tTn + .6, .4); on(tl, lMe, tMe + .5, .4);
    // 已经当上了主教的我，还在跟什么较劲；一样一样地查
    tl.to(S1, { opacity: .16, duration: .6 }, tBs); au.show(tl, tBs + .1, .6); au.breathe(tl, tBs, tEt); popC(tl, mg, tFi + .2); au.pose(tl, tFi + .2, 'stand', .5, { a1: 50, e1: 70 });
    au.face(tl, tFi + .4, 'look'); au.to(tl, tFi + .6, .5, { head: 14 }); on(tl, lEa, tEa + .3, .4); au.to(tl, tEa + .6, .5, { head: -6 });
    // 吃：是不是吃得太享受了
    fadeOut(tl, [S1, lEa], tEt - .2, .4); au.fade(tl, tEt - .2, 0, .4); on(tl, C1, tEt, .5); on(tl, lE, tEt + .3, .3); e1.breathe(tl, tEt, END);
    e1.pose(tl, tEt + .5, 'reach', .4); e1.pose(tl, tEt + 1, 'face', .4); e1.face(tl, tEt + 1.1, 'happy'); e1.nod(tl, tEt + 1.2, 2, 6);
    e1.pose(tl, tEj, 'stand', .4); e1.face(tl, tEj + .2, 'look'); POP(tl, qE, tEj + .3); POP(tl, cEj, tEj + .6);
    // 听：在教会听诗歌，是被歌词打动，还是被旋律打动
    tl.to([C1, qE, cEj], { opacity: .3, duration: .5 }, tHe); on(tl, C2, tHe + .1, .5); on(tl, lH, tHe + .3, .3); e2.breathe(tl, tHe, END);
    NT.forEach((n, i) => { popC(tl, n, tSg + .2 + i * .25); tl.to(n, { y: -16, duration: 1.6, yoyo: true, repeat: 2, ease: 'sine.inOut' }, tSg + .5 + i * .25); });
    e2.face(tl, tSg + .4, 'content'); e2.gesture(tl, tSg + .6, tMl - tSg + .6, .6); POP(tl, cLy, tLy + 1); POP(tl, cMl, tMl + .6); e2.face(tl, tLy + 1, 'look');
    // 好奇：走在野外，看见狗追兔子，还是忍不住停下来看
    tl.to([C2, ...NT, cLy, cMl], { opacity: .3, duration: .5 }, tCu); on(tl, C3, tCu + .1, .5); on(tl, lC, tCu + .9, .3);
    e3.walk(tl, tFd, 860, 1.6, { stride: 40 }); e3.breathe(tl, tFd + 1.6, END);
    on(tl, [rab, dog], tDg, .2); tl.to(rab, { x: 300, duration: 2, ease: 'none' }, tDg); tl.to(dog, { x: 300, duration: 2.1, ease: 'none' }, tDg + .1);
    tl.to(rab, { y: -10, duration: .18, yoyo: true, repeat: 9, ease: 'sine.out' }, tDg); tl.to([rab, dog], { opacity: 0, duration: .3 }, tDg + 1.9);
    e3.turn(tl, tSt, 1); e3.face(tl, tSt + .1, 'wow'); e3.to(tl, tSt + .3, .4, { head: -6 }); POP(tl, cSt, tSt + 1.2); e3.face(tl, tSt + 1.4, 'smile');
    // 最绝的是：被人夸
    tl.to([C1, C2, C3, qE, cEj, ...NT, cLy, cMl, cSt], { opacity: 0, duration: .5 }, tBt); au.show(tl, tPr, .5); au.breathe(tl, tPr, END); tl.set(mg, { opacity: 0 }, tPr); au.pose(tl, tPr, 'stand', .01);
    au.face(tl, tPr, 'neutral'); au.to(tl, tPr, .01, { head: 0 }); on(tl, lPr, tPr + .7, .4);
    cp.forEach((p, i) => { p.show(tl, tPr + .2 + i * .1, .5); p.breathe(tl, tPr, tWs + 1); clap(tl, p, tPr + .6 + i * .1, tWs - tPr - .4); });
    // 我还是喜欢被人夸，这个我戒不掉
    au.face(tl, tLk + .3, 'happy'); au.blush(tl, tLk + .5, .6); hearts(tl, svg, 500, 170, tLk + .6, 3, { s: 13 }); POP(tl, cLk, tLk + 1.2); POP(tl, cQt, tQt + .6);
    // 更麻烦的是：要是因为不在乎别人夸而得意
    UNPOP(tl, [cLk, cQt], tWs); fadeOut(tl, lPr, tWs, .4); cp.forEach(p => p.fade(tl, tWs + .2, 0, .6));
    au.pose(tl, tPd + .4, 'open', .4, { a1: 70, e1: 40 }); au.face(tl, tPd + .5, 'neutral'); on(tl, lNc, tPd + 1, .4);
    au.pose(tl, tPd + 1.9, 'stand', .4); au.face(tl, tPd + 2, 'grin'); POP(tl, cPd, tPd + 2.1); popC(tl, crn, tPd + 2.2);
    // 那就是在“不爱虚荣”这件事上虚荣
    on(tl, lVa, tVa + 2.6, .5); tl.to(crn, { y: -6, duration: .5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tVa + 1);
    // 一位主教，在公开的书信上这样写
    UNPOP(tl, [cPd], tPb); fadeOut(tl, [lNc, lVa], tPb, .4); popC(tl, lt, tLt + .3); on(tl, lLt, tLt + 1.3, .4); au.pose(tl, tLt + .3, 'give', .5); au.face(tl, tLt + .4, 'neutral');
    // 我发现我连谦卑都想让人夸
    fadeOut(tl, [lt, lLt, crn], tHu, .5); au.pose(tl, tHu + .2, 'kneelPray', .7); au.face(tl, tHu + .5, 'sad'); on(tl, lHu, tHu + 1, .5);
  };

  // ════════ 一个诊断：睡前刷手机到一点，放下的那一秒，心是空的；卷不动、躺不平、朋友圈人人都比你好——焦虑、内耗；
  //          于是想办法：换工作、健身、旅行、断舍离、下一个冥想软件、还充了年费——你找错地方了 ════════
  // ── 第一幕：夜里，床上躺着一个人举着手机，屏幕的光照着脸；床头闹钟“01:00”；放下手机，胸口一颗空心；他翻来覆去（卷不动 / 躺不平）；
  //    手机又亮：一条条朋友圈飘出来，人人都比你好；焦虑、内耗
  //    第二幕：他站起来想办法，身边一样一样冒出来：换工作、健身（举起手）、旅行（一只箱子）、断舍离、冥想软件（一部手机），一枚钱投进去（年费）；
  //    这些都暗下去——找错地方了；上面亮起一团光（他的诊断只有一句话：等第一章读到）
  A.anx2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s), { heartEmpty } = window.FIG16H;
    const t0 = AT(s.at), tEr = OPT(AT, s, 'era', t0 + 2.3), tUr = OPT(AT, s, 'unrest', tEr + 1.5), tPh = OPT(AT, s, 'phone', tUr + 1.7), tDn = OPT(AT, s, 'down', tPh + 2.2), tEm = OPT(AT, s, 'empty', tDn + 1.4),
      tRo = OPT(AT, s, 'roll', tEm + 1.3), tFl = OPT(AT, s, 'flat', tRo + 1.5), tMo = OPT(AT, s, 'moments', tFl + 1.2), tAx = OPT(AT, s, 'anx', tMo + 2.6), tDr = OPT(AT, s, 'drain', tAx + 1.5),
      tFx = OPT(AT, s, 'fix', tDr + 1), tJb = OPT(AT, s, 'job', tFx + 1.5), tGy = OPT(AT, s, 'gym', tJb + 1.5), tTr = OPT(AT, s, 'trip', tGy + .8), tDc = OPT(AT, s, 'decl', tTr + 1),
      tAp = OPT(AT, s, 'app', tDc + 1), tFe = OPT(AT, s, 'fee', tAp + 1.4), tNu = OPT(AT, s, 'notuse', tFe + 1.9), tAu = OPT(AT, s, 'aug', tNu + 1.7), tWr = OPT(AT, s, 'wrong', tAu + 1.4),
      tOn = OPT(AT, s, 'one', tWr + 1.4), END = tOn + 3.5;
    ground(svg, 30, 970, GY, { a: .3 });
    // 第一幕：夜里
    const S1 = mk('g', { opacity: 0 }, svg), sky = nightG(S1, 900, 60); gsap.set(sky, { opacity: 1 });
    const bed = bedG(S1, 110, 400, GY, 46); gsap.set(bed, { opacity: 1 }); const top = bed._top;
    const sl = person(S1, { x: 214, y: top, h: 150 }); sl.pose(tl, 0, 'lie', .01); sl.face(tl, 0, 'blank', .01);
    mk('path', { d: `M200,${top + 4} Q204,${top - 24} 234,${top - 22} L318,${top - 14} Q328,${top - 10} 326,${top + 4} Z`, fill: 'rgba(110,130,175,.5)', stroke: COOLT, 'stroke-width': 2, 'stroke-linejoin': 'round' }, S1);
    const hd = sl.headAt(), ph = mk('g', { opacity: 0 }, S1), phX = hd[0] + 26, phY = hd[1] - 64;
    const scr = mk('circle', { cx: phX, cy: phY + 30, r: 46, fill: 'rgba(150,190,255,.16)' }, ph);
    mk('rect', { x: phX - 13, y: phY - 22, width: 26, height: 44, rx: 5, fill: 'rgba(150,190,255,.45)', stroke: '#cfe0f6', 'stroke-width': 2 }, ph);
    P(ph, `M${hd[0] + 8},${hd[1] - 8} L${phX - 4},${phY + 18}`, { c: '#e8dcc4', w: 3 });
    P(S1, `M440,${GY} L440,${GY - 50} M500,${GY} L500,${GY - 50} M432,${GY - 50} L508,${GY - 50}`, { c: '#bfae92', w: 3 }); const ck = clockG(S1, 470, GY - 78, 22); gsap.set(ck, { opacity: 1 });
    const l01 = L(svg, 470, GY - 120, '01:00', GOLDT, 24), cs = sl.chestAt(), hE = heartEmpty(svg, cs[0], cs[1] - 24, 13), lEm = L(svg, 300, 150, '心是空的', INKT, 24);
    const cRo = chip(svg, 700, 96, '卷又卷不动', { c: COOLT, s: 22 }), cFl = chip(svg, 700, 146, '躺又躺不平', { c: COOLT, s: 22 });
    const PO = [[610, 210], [760, 236], [900, 206]].map(([x, y]) => postG(svg, x, y)), lMo = L(svg, 760, 290, '朋友圈里人人都比你好', SOFTT, 20);
    const cAx = chip(svg, 600, 40, '焦虑', { c: REDT, bc: REDT, s: 22 }), cDr = chip(svg, 740, 40, '内耗', { c: REDT, bc: REDT, s: 22 });
    // 第二幕：想办法
    const pp = person(svg, { x: 150, y: GY, h: 156, op: 0 }); pp.face(tl, 0, 'neutral', .01); const lFx = L(svg, 150, 132, '想办法', GOLDT, 24);
    const cs2 = pp.chestAt(), hE2 = heartEmpty(svg, cs2[0], cs2[1], 12);
    const IT = [['换工作', 360, 86, IC.case], ['健身', 500, 70], ['旅行', 640, 86], ['断舍离', 780, 70], ['冥想软件', 900, 140]].map(([t, x, y, icon]) => chip(svg, x, y, t, { icon, c: SOFTT, s: 22 }));
    const suit = mk('g', { opacity: 0 }, svg); mk('rect', { x: 196, y: GY - 44, width: 40, height: 44, rx: 6, fill: 'rgba(160,136,104,.3)', stroke: '#c8b090', 'stroke-width': 2 }, suit); P(suit, `M208,${GY - 44} l0,-8 l16,0 l0,8`, { c: '#c8b090', w: 2 }); suit._o = `216 ${GY - 22}`;
    const box = mk('g', { opacity: 0 }, svg); mk('rect', { x: 252, y: GY - 40, width: 52, height: 40, rx: 3, fill: 'rgba(205,191,163,.14)', stroke: SOFTT, 'stroke-width': 2 }, box); P(box, `M252,${GY - 40} l-12,-14 M304,${GY - 40} l12,-14`, { c: SOFTT, w: 2 }); box._o = `278 ${GY - 20}`;
    const app = mk('g', { opacity: 0 }, svg); mk('rect', { x: 880, y: 186, width: 40, height: 70, rx: 7, fill: 'rgba(150,190,255,.14)', stroke: '#cfe0f6', 'stroke-width': 2 }, app);
    mk('circle', { cx: 900, cy: 221, r: 11, fill: 'none', stroke: '#9fd39a', 'stroke-width': 2 }, app); app._o = '900 221';
    const cFe = chip(svg, 900, 290, '年费', { icon: IC.coin, c: GOLDT, s: 20 });
    const lWr = L(svg, 560, 210, '你找错地方了', GOLDT, 30), lt = glowW(svg, 560, 60, 50, { a: .85, rays: 10, op: 1 }); gsap.set(lt.W, { opacity: 0 });

    // 我们在这个时代，不缺不安：睡前刷手机到一点
    on(tl, S1, tE, .7); twinkle(tl, sky, tE, tFx); on(tl, ph, tEr + .2, .5); sl.face(tl, tEr + .3, 'neutral'); tl.to(scr, { opacity: .5, duration: .4, yoyo: true, repeat: 5 }, tUr);
    on(tl, l01, tPh + 1.2, .4); sl.face(tl, tPh + .5, 'tired');
    // 放下的那一秒：心是空的
    fadeOut(tl, ph, tDn + .3, .5); sl.face(tl, tDn + .6, 'blank'); on(tl, hE, tEm + .1, .4); on(tl, lEm, tEm + .2, .4); pulse(tl, hE, tEm + .5, 1.4, 4, .12);
    // 工作上卷又卷不动，躺又躺不平
    POP(tl, cRo, tRo + .5); sl.shakeBody(tl, tRo + .4, 1, .6); POP(tl, cFl, tFl + .1); sl.face(tl, tFl + .2, 'worry'); sl.shakeBody(tl, tFl + .3, .9, .7);
    // 朋友圈里人人都过得比你好
    fadeOut(tl, [lEm], tMo, .3); on(tl, ph, tMo + .1, .4); PO.forEach((p, i) => popC(tl, p, tMo + .4 + i * .25)); on(tl, lMo, tMo + 1.4, .4); sl.face(tl, tMo + .8, 'sad');
    // 我们管这个叫焦虑，叫内耗
    POP(tl, cAx, tAx + .8); POP(tl, cDr, tDr + .2); sl.sweat(tl, tAx + 1, 1.4);
    // 然后我们会想办法
    tl.to([S1, hE, l01, cRo, cFl, ...PO, lMo, cAx, cDr], { opacity: 0, duration: .6 }, tFx - .1);
    pp.show(tl, tFx + .2, .6); pp.breathe(tl, tFx, END); on(tl, hE2, tFx + .4, .4); on(tl, lFx, tFx + .5, .4); pp.face(tl, tFx + .5, 'look');
    // 换工作、健身、旅行、断舍离、下一个冥想软件、还充了年费
    fadeOut(tl, lFx, tJb, .3); POP(tl, IT[0], tJb + .4); pp.face(tl, tJb + .4, 'smile');
    POP(tl, IT[1], tGy + .05); pp.pose(tl, tGy + .05, 'up', .25); pp.pose(tl, tGy + .4, 'stand', .25);
    POP(tl, IT[2], tTr + .05); popC(tl, suit, tTr + .1);
    POP(tl, IT[3], tDc + .2); popC(tl, box, tDc + .25);
    POP(tl, IT[4], tAp + .5); popC(tl, app, tAp + .6); pp.pose(tl, tAp + .6, 'point', .4); pp.face(tl, tAp + .7, 'content');
    toss(tl, svg, 190, GY - 110, 900, 220, tFe + .2, .7, 70); POP(tl, cFe, tFe + .5); pp.pose(tl, tFe + 1, 'stand', .4);
    // 不是说这些没有用，可奥古斯丁会告诉你：你找错地方了
    pp.face(tl, tNu + .3, 'neutral'); tl.to([...IT, suit, box, app, cFe], { opacity: .22, duration: .8 }, tAu + .2); pulse(tl, hE2, tAu + .6, 1.2, 3, .14);
    on(tl, lWr, tWr + .3, .5); pp.face(tl, tWr + .4, 'sad');
    // 他的诊断只有一句话（第一章会读到）：上面亮起一团光
    fadeOut(tl, [lWr, ...IT, suit, box, app, cFe], tOn + .4, .5); on(tl, lt.W, tOn + .6, 1.2); pp.to(tl, tOn + .8, .6, { head: -12 }); pp.face(tl, tOn + 1, 'look');
  };

  // ════════ 一面镜子：读着读着，“原来奥古斯丁是这样一个人”掉过来成了“原来我是这样一个人”；我给自己的毛病起的好听名字 ════════
  // ── 第一幕：左边一个人捧着书读；右边一个画框，框里是奥古斯丁：偷东西、同居、甩锅、骗母亲、嘴上说要改、身体却很诚实（一项项小牌子）；
  //    画框一翻——框里成了捧着书的他自己：原来我是这样一个人
  //    第二幕：一排五个罐子，先露出难听的名字（骄傲、嫉妒、控制欲、贪心、躲着神），他一个个贴上好听的金签（坚持原则、追求公平、
  //    我这是在关心你、正常需要、最近状态不好）；列完了，他笑不出来，心里不安宁，眼前一团雾；最后给罐子一个个扎上丝带：换包装
  A.mirror2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOd = OPT(AT, s, 'odd', t0 + 1.9), tLk = OPT(AT, s, 'look', tOd + 2.3), tAu = OPT(AT, s, 'aug', tLk + 2), tSt = OPT(AT, s, 'steal', tAu + 2.2), tLv = OPT(AT, s, 'live', tSt + .8),
      tBl = OPT(AT, s, 'blame', tLv + 1), tLi = OPT(AT, s, 'lie', tBl + .7), tSa = OPT(AT, s, 'say', tLi + .7), tBo = OPT(AT, s, 'body', tSa + 1), tFl = OPT(AT, s, 'flip', tBo + 1.6),
      tMe = OPT(AT, s, 'me', tFl + 3.2), tLs = OPT(AT, s, 'list', tMe + 2.4), tNm = OPT(AT, s, 'names', tLs + 2.3), tRd = OPT(AT, s, 'read', tNm + 2.9),
      tP = ['p1', 'p2', 'p3', 'p4', 'p5'].map((k, i) => OPT(AT, s, k, tRd + 2.4 + i * 3.1)), tN = ['n1', 'n2', 'n3', 'n4', 'n5'].map((k, i) => OPT(AT, s, k, tP[i] + 1)),
      tDo = OPT(AT, s, 'done', tN[4] + 1.3), tNl = OPT(AT, s, 'nolaugh', tDo + 1.3), tPc = OPT(AT, s, 'peace', tNl + 2.6), tBd = OPT(AT, s, 'blind', tPc + 1.9), tWp = OPT(AT, s, 'wrap', tBd + 2.8),
      END = tWp + 2.8;
    ground(svg, 30, 970, GY, { a: .3 });
    // 第一幕：读书的人 + 画框
    const rd = person(svg, { x: 150, y: GY, h: 156, op: 0 }); rd.face(tl, 0, 'neutral', .01); const bk = bookH(rd.root, .5); rd.hold(bk, 1, 10, -6);
    const lMi = L(svg, 500, 40, '一面镜子', GOLDT, 28);
    const FR = frameG(svg, 470, 70, 250, 260), IN1 = mk('g', { opacity: 0 }, svg), IN2 = mk('g', { opacity: 0 }, svg);
    const fa = person(IN1, { x: 570, y: 322, h: 118 }); fa.face(tl, 0, 'grin', .01); const pr = pearG(IN1, 618, 240, 9);
    const fw = person(IN1, { x: 660, y: 322, h: 108, dress: true, f: -1, op: 0 }); fw.face(tl, 0, 'neutral', .01);
    const fm = person(IN2, { x: 600, y: 322, h: 124, f: -1 }); fm.face(tl, 0, 'neutral', .01); const bk2 = bookH(fm.root, .45); fm.hold(bk2, 1, 10, -6); gsap.set(bk2, { opacity: 1 });
    const CH = [['偷东西', 88], ['同居', 130], ['甩锅', 172], ['骗母亲', 214], ['嘴上说要改', 256], ['身体却很诚实', 298]].map(([t, y]) => chip(svg, 860, y, t, { c: SOFTT, s: 20 }));
    const hr = rd.headAt(), T1 = bub(svg, 300, 100, 290, hr[0] + 16, hr[1] - 20, '原来奥古斯丁是这样一个人', { s: 20, c: INKT, kind: 'think' }), T2 = bub(svg, 300, 100, 250, hr[0] + 16, hr[1] - 20, '原来我是这样一个人……', { s: 20, c: GOLDT, kind: 'think' });
    // 第二幕：五个罐子
    const XJ = [260, 410, 560, 710, 860], JR = XJ.map(x => jar2(svg, x, GY, 128, 100));
    const BAD = ['骄傲', '嫉妒', '控制欲', '贪心', '躲着神'].map((t, i) => L(svg, XJ[i], GY - 42, t, REDT, 24));
    const NICE = ['坚持原则', '追求公平', '我这是在关心你', '正常需要', '最近状态不好'].map((t, i) => stickerG(svg, XJ[i], GY - 50, t, 17));
    const RB = XJ.map(x => ribbonG(svg, x, GY, 128, 100)); NICE.forEach(n => svg.appendChild(n)); const lNm = L(svg, 560, 60, '给自己的毛病起的好听名字', GOLDT, 26), lPk = L(svg, 560, 212, '换包装', GOLDT, 26);
    const rp = paperH(rd.root, 24, 30); rd.hold(rp, 1, 8, -6);
    
    // 再一样是一面镜子；这本书有一个很奇怪的效果
    rd.show(tl, tE + .1, .6); rd.breathe(tl, tE, END); popC(tl, bk, tE + .3); rd.to(tl, tE + .4, .4, { head: 12 }); on(tl, lMi, t0 + .5, .4); rd.face(tl, tOd + .3, 'look');
    // 你开始看他：原来奥古斯丁是这样的一个人
    on(tl, FR, tLk, .6); on(tl, IN1, tLk + .2, .6); rd.to(tl, tLk + .3, .4, { head: 0 }); POP(tl, T1, tAu + .2); rd.face(tl, tAu + .4, 'smile');
    // 偷东西、同居、甩锅、骗他妈，嘴上说要改，身体却诚实得很
    POP(tl, CH[0], tSt + .1); popC(tl, pr, tSt + .1); fa.pose(tl, tSt, 'reach', .3);
    POP(tl, CH[1], tLv + .1); fw.show(tl, tLv, .4); fa.pose(tl, tLv + .1, 'stand', .3);
    POP(tl, CH[2], tBl + .1); fa.turn(tl, tBl, -1); fa.pose(tl, tBl + .1, 'point', .3);
    POP(tl, CH[3], tLi + .2); fa.turn(tl, tLi + .1, 1); fa.pose(tl, tLi + .2, 'stand', .3); fw.fade(tl, tLi + .2, 0, .4);
    POP(tl, CH[4], tSa + .2); fa.pose(tl, tSa + .2, 'up', .3); fa.face(tl, tSa + .2, 'talk');
    POP(tl, CH[5], tBo + .3); fa.pose(tl, tBo + .4, 'reach', .3); fa.face(tl, tBo + .4, 'grin');
    // 看着看着，方向就掉过来了：原来我是这样的一个人
    UNPOP(tl, [T1, ...CH], tFl); tl.to(FR, { scaleX: 0, svgOrigin: '595 200', duration: .45, ease: 'power2.in' }, tFl + .4); tl.to(IN1, { opacity: 0, duration: .3 }, tFl + .5);
    tl.to(FR, { scaleX: 1, svgOrigin: '595 200', duration: .45, ease: 'power2.out' }, tFl + .85); on(tl, IN2, tFl + 1, .5);
    rd.face(tl, tFl + 1.4, 'wow'); POP(tl, T2, tMe + .1); rd.face(tl, tMe + .6, 'sad'); fm.face(tl, tMe + .6, 'sad');
    // 我在读的时候自己列过一个单子：给自己的毛病起的好听名字
    UNPOP(tl, T2, tLs); tl.to([FR, IN2, lMi], { opacity: 0, duration: .5 }, tLs); tl.set(bk, { opacity: 0 }, tLs + .3); popC(tl, rp, tLs + .4); rd.face(tl, tLs + .4, 'neutral'); rd.walk(tl, tLs + .3, 110, .6, { stride: 30 });
    JR.forEach((j, i) => popC(tl, j, tLs + .8 + i * .12)); on(tl, lNm, tNm + 1.6, .5);
    // 骄傲——坚持原则；嫉妒——追求公平；控制欲——我这是在关心你；贪心——正常需要；躲着神——最近状态不好
    BAD.forEach((b, i) => { on(tl, b, tP[i] + .1, .3); popC(tl, NICE[i], tN[i] + .2); tl.to(b, { opacity: 0, duration: .2 }, tN[i] + .5); rd.pose(tl, tN[i], 'point', .3); rd.pose(tl, tN[i] + .8, 'stand', .3); });
    rd.face(tl, tN[0] + .3, 'smile');
    const ch = rd.chestAt(), h2 = rd.headAt(), hJ = heartG(svg, ch[0] + 2, ch[1] + 2, 9, { fill: 'rgba(224,104,90,.5)', c: REDT }), fg = fogG(svg, h2[0], h2[1], 34);
    // 列完之后，我自己都有点笑不出来
    fadeOut(tl, lNm, tDo, .4); rd.face(tl, tDo + .2, 'grin'); rd.face(tl, tNl + .4, 'blank');
    // 难怪我心里不得安宁
    on(tl, hJ, tPc + .3, .3); pulse(tl, hJ, tPc + .5, 1.4, 5, .16); rd.shakeBody(tl, tPc + .5, .9, .5); rd.face(tl, tPc + .6, 'worry');
    // 我连自己是什么样子的都没看清
    on(tl, fg, tBd + .4, .8); fadeOut(tl, hJ, tBd + .6, .5);
    // 每天给这些东西换包装
    fadeOut(tl, fg, tWp, .5); RB.forEach((r, i) => popC(tl, r, tWp + .3 + i * .22)); on(tl, lPk, tWp + 1.5, .4); rd.face(tl, tWp + .4, 'neutral');
  };

  // ════════ 回头看自己的过去：美化 / 不敢碰 / 一地碎片；奥古斯丁当着神的面从头到尾过一遍——神一直都在；当时看是偶然，回头看是带领 ════════
  // ── 第一幕：一个人回头看：一张镶花边、闪着光的旧照片（美化）；一只捆死的箱子，他别过脸去（不敢碰）；一地碎片，想串也串不起来
  //    第二幕：上面一团光（当着神的面）；一条路从左画到右，他从头走到尾；光往路上洒下三道（神一直都在）；
  //    路上三站：岸边的夜里，母亲跪着哭，一条船开走了（当时看：没蒙应允的祷告；回头看：成全了她一直在求的）；
  //    喝醉的乞丐；讲台上的主教，台下一个人抱着听口才的心态；“当时看是偶然”；一道金线把三站串起来：回头看是带领
  // 字的深色描边：线条从字后面穿过时，字周围留一圈暗边，不被线条划花
  const halo = (...els) => els.flat().forEach(el => (el.tagName === 'text' ? [el] : [...el.querySelectorAll('text')]).forEach(e => { e.setAttribute('stroke', 'rgba(8,10,14,.92)'); e.setAttribute('stroke-width', '7'); e.setAttribute('stroke-linejoin', 'round'); e.setAttribute('paint-order', 'stroke'); }));
  A.back2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s), { shardsG } = window.FIG17H, { shipG } = window.FIG20H, { seaG, bob } = window.FIG18H, { cupH } = window.FIG22H;
    const t0 = AT(s.at), tHw = OPT(AT, s, 'how', t0 + 2.6), tPt = OPT(AT, s, 'pretty', tHw + 2.3), tAv = OPT(AT, s, 'avoid', tPt + 2.8), tSh = OPT(AT, s, 'shards', tAv + 3.7), tCt = OPT(AT, s, 'cant', tSh + 3.2),
      tFa = OPT(AT, s, 'face', tCt + 2.1), tWh = OPT(AT, s, 'whole', tFa + 1.9), tTh = OPT(AT, s, 'there', tWh + 5.2), tSo = OPT(AT, s, 'shore', tTh + 1.7), tUa = OPT(AT, s, 'unans', tSo + 3.1),
      tSn = OPT(AT, s, 'son', tUa + 4.6), tLa = OPT(AT, s, 'later', tSn + 2.6), tFu = OPT(AT, s, 'full', tLa + 4.4), tBg = OPT(AT, s, 'beg', tFu + 3), tAm = OPT(AT, s, 'amb', tBg + 1.5),
      tCh = OPT(AT, s, 'chance', tAm + 4.4), tLd = OPT(AT, s, 'lead', tCh + 1.6), END = tLd + 2.6;
    ground(svg, 30, 970, GY, { a: .3 });
    // 第一幕：三种看法
    const pp = person(svg, { x: 680, y: GY, h: 156, op: 0 }); pp.face(tl, 0, 'neutral', .01);
    const ph = mk('g', { opacity: 0 }, svg); mk('rect', { x: 92, y: 96, width: 116, height: 86, rx: 3, fill: 'rgba(224,150,150,.18)', stroke: '#e0b090', 'stroke-width': 3 }, ph);
    P(ph, 'M104,170 L132,136 L150,154 L170,128 L196,170', { c: '#e8c8a0', w: 2.2 }); mk('circle', { cx: 180, cy: 116, r: 7, fill: 'rgba(243,211,140,.6)' }, ph); ph._o = '150 139';
    const lPt = L(svg, 150, 226, '美化', GOLDT, 24);
    const bx = mk('g', { opacity: 0 }, svg); mk('rect', { x: 266, y: GY - 66, width: 96, height: 66, rx: 4, fill: 'rgba(120,110,100,.3)', stroke: '#a89878', 'stroke-width': 2.4 }, bx);
    P(bx, `M266,${GY - 66} L362,${GY} M362,${GY - 66} L266,${GY}`, { c: '#8a7c68', w: 4 }); bx._o = `314 ${GY - 33}`; const lAv = L(svg, 314, 250, '不敢碰', SOFTT, 24);
    const sh = [shardsG(svg, 430, GY), shardsG(svg, 500, GY), shardsG(svg, 560, GY)], lSh = L(svg, 495, 250, '一地碎片', SOFTT, 24);
    const sLn = P(svg, `M424,${GY - 6} Q460,${GY - 40} 496,${GY - 6} Q530,${GY - 40} 556,${GY - 6}`, { c: SOFTT, w: 2, op: 0, dash: '5 6' }), lCt = L(svg, 495, 196, '串不起来', SOFTT, 22);
    // 第二幕：路、光、三站
    const lt = glowW(svg, 500, 56, 48, { a: .85, rays: 10, op: 1 }); gsap.set(lt.W, { opacity: 0 }); const lTh = L(svg, 666, 62, '神一直都在', GOLDT, 24);
    const road = P(svg, `M60,${GY - 2} L940,${GY - 2}`, { c: GOLDT, w: 3, op: 0 });
    const beams = [230, 500, 760].map(x => P(svg, `M500,90 L${x},${GY - 130}`, { c: 'rgba(255,236,190,.35)', w: 2, op: 0, dash: '4 8' }));
    // 第一站：岸边的夜里
    const st1 = mk('g', { opacity: 0 }, svg), sea = seaG(st1, 250, 340, GY - 36, 2); gsap.set(sea.g, { opacity: 1 });
    const mo = person(st1, { x: 190, y: GY, h: 104, dress: true }); mo.pose(tl, 0, 'kneelPray', .01); mo.face(tl, 0, 'cry', .01);
    const ship = shipG(svg, 300, GY - 58, .32);
    const lSo = L(svg, 230, 226, '岸边哭的那一晚', SOFTT, 20), lUa = L(svg, 230, 194, '当时看：没蒙应允的祷告', SOFTT, 20), lFu = L(svg, 230, 162, '回头看：成全了她一直在求的', GOLDT, 20);
    // 第二站：喝醉的乞丐；第三站：讲台上的主教
    const bg = person(svg, { x: 500, y: GY, h: 104, op: 0 }); bg.face(tl, 0, 'happy', .01); const cup = cupH(bg.root); bg.hold(cup, 1, 6, -4); const lBg = L(svg, 500, 226, '喝醉的乞丐', SOFTT, 20);
    const lec = lecternG(svg, 790, GY), bs = person(svg, { x: 830, y: GY, h: 116, f: -1, mitre: true, op: 0 }); bs.face(tl, 0, 'talk', .01);
    const yg = person(svg, { x: 720, y: GY, h: 104, op: 0 }); yg.face(tl, 0, 'neutral', .01); const lAm = L(svg, 764, 186, '抱着听口才的心态', SOFTT, 20); halo(lTh, lSo, lUa, lFu, lBg, lAm);
    const lCh = L(svg, 220, 48, '当时看是偶然', SOFTT, 24), lLd = L(svg, 780, 48, '回头看是带领', GOLDT, 26), qs = [230, 500, 770].map(x => qm(svg, x, 236, 26));
    const thread = P(svg, `M230,${GY - 40} C330,${GY - 120} 400,${GY - 120} 500,${GY - 40} C600,${GY - 120} 680,${GY - 120} 770,${GY - 40} C800,${GY - 200} 880,${GY - 200} 914,${GY - 76}`, { c: GOLDT, w: 3, op: 0 });

    // 他教人怎么回头看自己的过去
    pp.show(tl, tE + .1, .6); pp.breathe(tl, tE, END); pp.turn(tl, tHw + .2, -1); pp.face(tl, tHw + .3, 'look');
    // 要么美化：那时候有多好多好
    popC(tl, ph, tPt + .2); on(tl, lPt, tPt + .3, .4); sparkle(tl, svg, 150, 139, tPt + .6, { r: 26 }); pp.face(tl, tPt + 1, 'smile');
    // 要么不敢碰：有些事情不愿意想
    popC(tl, bx, tAv + .2); on(tl, lAv, tAv + .4, .4); pp.turn(tl, tAv + 1.4, 1); pp.pose(tl, tAv + 1.4, 'open', .4, { a1: 40, e1: 40 }); pp.face(tl, tAv + 1.5, 'worry');
    // 要么就是一地碎片：这一件那一件，串都串不起来
    pp.pose(tl, tSh, 'stand', .4); pp.turn(tl, tSh + .1, -1); sh.forEach((x, i) => on(tl, x.g, tSh + .3 + i * .12, .3)); on(tl, lSh, tSh + .9, .4);
    drawOn(tl, sLn, tCt + .1, .8); on(tl, lCt, tCt + .6, .4); tl.to(sLn, { opacity: 0, duration: .25, yoyo: true, repeat: 3 }, tCt + 1.1); pp.face(tl, tCt + .8, 'sad');
    // 奥古斯丁是当着神的面，把过去从头到尾过了一遍
    tl.to([ph, lPt, bx, lAv, ...sh.map(x => x.g), lSh, sLn, lCt], { opacity: 0, duration: .6 }, tFa); on(tl, lt.W, tFa + .8, 1.2);
    pp.fade(tl, tFa + .1, 0, .5); pp.set(tl, tWh, { x: 60, f: 1 }); pp.fade(tl, tWh + .1, 1, .4);
    drawOn(tl, road, tWh + .2, 2); pp.walk(tl, tWh + .2, 930, 2.6, { stride: 56 }); pp.face(tl, tWh + .3, 'neutral');
    // 过完之后，他发现一件事：神一直都在
    pp.turn(tl, tTh - .9, -1); beams.forEach((b, i) => drawOn(tl, b, tTh + .1 + i * .15, .6)); on(tl, lTh, tTh + .2, .5);
    // 还记得他妈在岸边哭的那天晚上吗
    fadeOut(tl, lTh, tSo, .4); on(tl, st1, tSo + .2, .6); bob(tl, sea.ws, tSo, END); tl.to(ship, { opacity: .8, duration: .5 }, tSo + .4); mo.tears(tl, tSo + .8, tLa - tSo); on(tl, lSo, tSo + 1.6, .4);
    // 当时看那是一个没蒙应允的祷告；一个儿子骗了他的母亲
    on(tl, lUa, tUa + 1.7, .4); tl.to(ship, { x: 60, opacity: 0, duration: 2.4, ease: 'power1.in' }, tSn + .2);
    // 十几年后回头看：没有照她当时求的做，是为了成全她一直在求的
    pp.face(tl, tLa + .3, 'look'); tl.to(lt.W, { scale: 1.1, svgOrigin: '500 56', duration: .7, yoyo: true, repeat: 1 }, tLa + .4); on(tl, lFu, tFu + 1.4, .5); mo.face(tl, tFu + .9, 'content'); sparkle(tl, svg, 200, 290, tFu + 1, { r: 24 });
    // 那个喝醉的乞丐
    bg.show(tl, tBg, .5); popC(tl, cup, tBg + .1); bg.breathe(tl, tBg, END); bg.to(tl, tBg + .3, .5, { lean: 6 }); bg.to(tl, tBg + .8, .5, { lean: -4 }); on(tl, lBg, tBg + .6, .4);
    // 那位抱着听听口才的心态去听的主教
    on(tl, lec, tAm, .4); bs.show(tl, tAm + .1, .5); yg.show(tl, tAm + .2, .5); bs.breathe(tl, tAm, END); yg.breathe(tl, tAm, END); bs.pose(tl, tAm + .4, 'open', .4); bs.gesture(tl, tAm + .8, 2.4, .5);
    yg.to(tl, tAm + 1, .5, { head: -8 }); yg.face(tl, tAm + 1.2, 'content'); on(tl, lAm, tAm + 1.6, .4);
    // 都是这样：当时看是偶然
    fadeOut(tl, [lSo, lBg, lAm], tCh, .3); on(tl, lCh, tCh + .2, .4); qs.forEach((q, i) => POP(tl, q, tCh + .3 + i * .15));
    // 回头看是带领
    UNPOP(tl, qs, tLd); drawOn(tl, thread, tLd, 1); on(tl, lLd, tLd + .2, .5); pp.face(tl, tLd + .6, 'smile'); [230, 500, 770].forEach((x, i) => sparkle(tl, svg, x, GY - 60, tLd + .3 + i * .25, { r: 22 }));
  };

  // ════════ 马丁·路德的九十五条，第一条：主耶稣说“你们应当悔改”，意思是信徒一生都要悔改；路德是奥古斯丁修会的修士；
  //          加尔文写《基督教要义》，圣经以外引得最多的就是奥古斯丁；“唯独恩典”不是在书房里推出来的，是这个人用半辈子撞出来的 ════════
  // ── 第一幕：路德坐在桌前写；右边一张大纸：“九十五条”，“第一条”，一行行：主耶稣说：/“你们应当悔改。”/ 意思是：信徒一生都要悔改；
  //    他头上一块牌子：奥古斯丁修会的修士
  //    第二幕：加尔文（有胡子）坐在桌前写一本厚书《基督教要义》；右边一卷卷书（奥古斯丁）里一张张小签飞进那本书：圣经以外引得最多
  //    第三幕：上面“唯独恩典”；左边一间书房，一个人托着下巴想——打叉；右边一条坑坑洼洼的路，一个人一路撞墙、摔倒、爬起来，走到光那里
  A.luther2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s), { openBookG } = window.FIG17H;
    const t0 = AT(s.at), tL9 = OPT(AT, s, 'l95', t0 + 1.2), tFi = OPT(AT, s, 'first', tL9 + 3), tLo = OPT(AT, s, 'lord', tFi + 1.9), tRp = OPT(AT, s, 'rep', tLo + 1.4), tMn = OPT(AT, s, 'mean', tRp + 1.6),
      tLf = OPT(AT, s, 'life', tMn + .6), tMk = OPT(AT, s, 'monk', tLf + 1.9), tFr = OPT(AT, s, 'fr', tMk + 2.4), tCv = OPT(AT, s, 'calv', tFr + 1.7), tCt = OPT(AT, s, 'cite', tCv + 2.8),
      tAg = OPT(AT, s, 'ago', tCt + 2), tSo = OPT(AT, s, 'sola', tAg + 1.7), tSt = OPT(AT, s, 'study', tSo + 3.3), tCr = OPT(AT, s, 'crash', tSt + 2.8), tOu = OPT(AT, s, 'ours', tCr + 3.3), END = tOu + 4.5;
    ground(svg, 30, 970, GY, { a: .3 });
    // 第一幕：路德
    const S1 = mk('g', {}, svg);
    const lu = person(S1, { x: 120, y: GY, h: 152, op: 0 }); lu.pose(tl, 0, 'sit', .01, SIT); lu.face(tl, 0, 'neutral', .01);
    const top = GY - lu.SH - lu.H * .16, ch1 = chair(S1, lu, 120, GY, 1, { op: 0 }), dk1 = desk(S1, 160, 290, top, GY, { op: 0 }); S1.appendChild(lu.outer); const q1 = quillOn(lu);
    const lLu = L(S1, 150, 104, '马丁·路德', GOLDT, 26), cMk = chip(S1, 170, 150, '奥古斯丁修会的修士', { c: SOFTT, s: 20 });
    const PN = sheetG(S1, 400, 20, 500, 290), l95 = L(S1, 650, 66, '九十五条', GOLDT, 30), lF1 = L(S1, 650, 112, '第一条', SOFTT, 22);
    const TH = [['主耶稣说：', 160, INKT, 24], ['“你们应当悔改。”', 206, GOLDT, 28], ['意思是：信徒一生都要悔改', 262, INKT, 24]].map(([t, y, c, z]) => L(S1, 650, y, t, c, z));
    // 第二幕：加尔文
    const S2 = mk('g', { opacity: 0 }, svg);
    const cv = person(S2, { x: 120, y: GY, h: 152, beard: true }); cv.pose(tl, 0, 'sit', .01, SIT); cv.face(tl, 0, 'neutral', .01);
    const top2 = GY - cv.SH - cv.H * .16; chair(S2, cv, 120, GY, 1, { op: 1 }); desk(S2, 160, 290, top2, GY, { op: 1 }); S2.appendChild(cv.outer); const q2 = quillOn(cv); gsap.set(q2, { opacity: 1 });
    const lCv = L(S2, 150, 104, '加尔文', GOLDT, 26), ib = openBookG(svg, 500, 200, 1.6), lIb = L(svg, 500, 100, '《基督教要义》', GOLDT, 26);
    const scr = mk('g', { opacity: 0 }, svg); [0, 1, 2].forEach(i => mk('rect', { x: 800 + i * 12, y: 170 + i * 26, width: 110, height: 22, rx: 10, fill: 'rgba(205,191,163,.16)', stroke: SOFTT, 'stroke-width': 1.8 }, scr));
    const lAg = L(svg, 866, 140, '奥古斯丁', GOLDT, 26), lCt = L(svg, 500, 300, '圣经以外引得最多', INKT, 24);
    const tags = Array.from({ length: 8 }, (_, i) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: 846, y: 196 + (i % 3) * 22, width: 26, height: 14, rx: 3, fill: 'rgba(243,211,140,.5)', stroke: GOLDT, 'stroke-width': 1.2 }, g); return g; });
    // 第三幕：唯独恩典
    const lSo = L(svg, 500, 52, '唯独恩典', GOLDT, 34);
    const S3 = mk('g', { opacity: 0 }, svg), st = person(S3, { x: 110, y: GY, h: 140 }); st.pose(tl, 0, 'sit', .01, SIT); st.face(tl, 0, 'neutral', .01);
    const top3 = GY - st.SH - st.H * .16; chair(S3, st, 110, GY, 1, { op: 1 }); desk(S3, 148, 268, top3, GY, { op: 1 }); S3.appendChild(st.outer);
    [0, 1, 2, 3].forEach(i => mk('rect', { x: 200 + (i % 2) * 3, y: top3 - 10 - i * 9, width: 50, height: 8, rx: 2, fill: 'rgba(205,191,163,.2)', stroke: SOFTT, 'stroke-width': 1.3 }, S3));
    const xSt = crossX(svg, 180, 250, 70);
    const RD = mk('g', { opacity: 0 }, svg); P(RD, `M380,${GY} L460,${GY - 6} L520,${GY + 2} L600,${GY - 8} L680,${GY} L760,${GY - 6} L840,${GY}`, { c: '#a89878', w: 2.4 });
    const wl = [[540, 76], [720, 90]].map(([x, h]) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 12, y: GY - h, width: 24, height: h, fill: 'rgb(44,40,36)', stroke: '#a89878', 'stroke-width': 2.2 }, g); return g; });
    const au = person(svg, { x: 400, y: GY, h: 128, op: 0 }); au.face(tl, 0, 'neutral', .01);
    const lt = glowW(svg, 900, 200, 44, { a: .85, rays: 10, op: 1 }); gsap.set(lt.W, { opacity: 0 }); const lCr = L(svg, 560, 116, '用半辈子撞出来的', INKT, 24);
    const bump = (t, x) => { au.face(tl, t, 'wow'); au.shakeBody(tl, t, .5, .8); sparkle(tl, svg, x, GY - 90, t, { r: 18 }); };

    // 再多说一句：马丁·路德的九十五条
    on(tl, [ch1, dk1], tE, .5); lu.show(tl, tE + .1, .5); lu.breathe(tl, tE, tCv); on(tl, lLu, tL9 + .2, .4); tl.set(q1, { opacity: 1 }, tL9 + .4); scribble(tl, lu, tL9 + .5, tMk - tL9);
    on(tl, PN, tL9 + .6, .5); on(tl, l95, tL9 + 1.3, .4);
    // 第一条：主耶稣说“你们应当悔改”，意思是信徒一生都要悔改
    on(tl, lF1, tFi + .2, .4); on(tl, TH[0], tLo + .1, .4); on(tl, TH[1], tRp + .1, .5); on(tl, TH[2], tLf + .1, .5); sparkle(tl, svg, 650, 206, tRp + .5, { r: 30 });
    // 路德自己就是奥古斯丁修会出来的修士
    lu.face(tl, tMk + .2, 'content'); lu.to(tl, tMk + .2, .4, { head: -8 }); tl.to(PN, { opacity: .4, duration: .5 }, tMk + .3); POP(tl, cMk, tFr + .9);
    // 加尔文写《基督教要义》
    fadeOut(tl, S1, tCv - .2, .5); on(tl, S2, tCv, .5); cv.breathe(tl, tCv, tSo); on(tl, lCv, tCv + .3, .4); scribble(tl, cv, tCv + .4, tSo - tCv - .6); POP(tl, ib, tCv + .8); on(tl, lIb, tCv + 1.2, .4);
    // 圣经以外引用最多的人，就是奥古斯丁
    popC(tl, scr, tCt + .2); tags.forEach((g, i) => { const t = tCt + .5 + i * .3; tl.set(g, { opacity: 1 }, t); tl.to(g, { x: -400 + (i % 4) * 28, y: (i % 2) * 14 - 30, duration: .6, ease: 'power2.inOut' }, t); tl.to(g, { opacity: .6, duration: .3 }, t + .5); });
    on(tl, lCt, tCt + 1.6, .4); on(tl, lAg, tAg + .3, .4); cv.face(tl, tAg + .3, 'smile');
    // 我们今天说“唯独恩典”这四个字
    tl.to([S2, ib, lIb, scr, ...tags, lAg, lCt], { opacity: 0, duration: .6 }, tSo - .1); on(tl, lSo, tSo + 1.2, .6); sparkle(tl, svg, 500, 52, tSo + 1.4, { r: 40 });
    // 不是在谁的书房里推出来的
    on(tl, S3, tSt, .5); st.breathe(tl, tSt, END); st.pose(tl, tSt + .4, 'think', .5); st.face(tl, tSt + .5, 'look'); drawX(tl, xSt, tSt + 1.8);
    // 正是这个人用半辈子撞出来的
    on(tl, [RD, ...wl], tCr, .5); au.show(tl, tCr + .1, .4); au.breathe(tl, tCr, END); on(tl, lt.W, tCr + .3, .8); on(tl, lCr, tCr + 1.5, .4);
    const over = (t, x1) => { au.to(tl, t, .3, { y: GY - 92 }, 'power2.out'); au.to(tl, t, .6, { x: x1 }, 'none'); au.to(tl, t + .3, .3, { y: GY }, 'power2.in'); };
    au.walk(tl, tCr + .2, 518, .9, { stride: 40 }); bump(tCr + 1.1, 536); au.pose(tl, tCr + 1.5, 'kneel', .4); au.face(tl, tCr + 1.6, 'sad'); au.pose(tl, tCr + 2.1, 'stand', .4); au.face(tl, tCr + 2.3, 'neutral');
    over(tCr + 2.5, 580); au.walk(tl, tCr + 3.2, 698, .8, { stride: 40 }); bump(tCr + 4, 716); au.pose(tl, tCr + 4.4, 'kneel', .4); au.face(tl, tCr + 4.5, 'sad');
    au.pose(tl, tCr + 5, 'stand', .4); au.face(tl, tCr + 5.2, 'neutral'); over(tCr + 5.4, 760); au.walk(tl, tCr + 6.1, 870, 1, { stride: 44 });
    au.face(tl, tCr + 7, 'content'); au.pose(tl, tCr + 7.2, 'up', .5); sparkle(tl, svg, 900, 200, tCr + 7.3, { r: 34 });
    // 所以读这本书，也是在看我们自己所信的，是从哪儿来的
    tl.to(lt.W, { scale: 1.15, svgOrigin: '900 200', duration: .8, yoyo: true, repeat: 1 }, tOu + .5);
  };
})();
