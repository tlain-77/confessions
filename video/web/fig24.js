// 第二十二讲（卷一第十六章上 · 人世间习俗的洪流真可怕）里每一个例子的火柴人动画（一）：开头、通读后的总览、第一句、第二句。
// 第三到第六句在 fig24b.js，第七、第八句和收尾在 fig24c.js；这一讲新画的小东西（水里的人、河流、模子、彩礼牌……）导出成 window.FIG24H。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13/16/17/18/20/21/22/23 的画法；挂到 window.ANIMS 上，场景表 self24_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊、眼睛：只画成光（glow）；十字架只画空的十字架。
// 神话里的神（优庇特）不画：只画课本、书卷上的字和小记号（雷、碎了的心）。“空中掌权者的首领”也不画成人形：只画一股暗暗的风。
// 圣经和历史里的人（奥古斯丁、保罗、威伯福斯……）和比方里的人照常画成人。例子都是真实的事（圣经、历史、日常生活、阿希的从众实验）。
// 字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, rgba, base, OPT, chair, desk, house } = window.FIG;
  const { fadeOut, X, OK, QM, heartG } = window.FIG13H;
  const { tEnter, P, on, crowdG, schoolG } = window.FIG16H;
  const { scrollG, bookG, openBookG, coinG, arrowP, held, popIn, podiumG } = window.FIG17H;
  const { seaG, bob, panelG, at_, waveG } = window.FIG18H;
  const { L, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND, SEA, WATER } = window.FIG20H;
  const { LT } = window.FIG21H;
  const { cupH, treeG, sayB } = window.FIG22H;
  const { DIMC } = window.FIG23H;
  const { tagG, boatG, rayP } = window.FIG23BH;
  const { speakI, writeI, readI, countI, carI, litRoad, offerTo } = window.FIG23CH;
  const A = window.ANIMS;
  const RIVER = '#8fb4d8', DARKW = 'rgba(40,36,52,.75)', SHADOW = '#6a5f7a';

  // ── 这一讲新画的小东西 ──
  // 水里的人：只露出水面以上（clip），wy 是水面；返回 { p, g }，p.to(... { jump: -n }) 往下沉
  let SWN = 0;
  const swimmer = (svg, x, wy, h = 130, o = {}) => { const root = svg.ownerSVGElement || svg, id = 'sw24_' + (root._uid || 0) + '_' + (++SWN), cp = mk('clipPath', { id }, root.querySelector('defs'));
    mk('rect', { x: 0, y: -400, width: 1000, height: wy + 400 }, cp);
    const g = mk('g', { 'clip-path': `url(#${id})` }, svg), p = person(g, { x, y: wy + h * .55, h, op: 0, hair: o.hair ?? true, kind: o.kind, f: o.f ?? 1, dress: o.dress }); return { p, g }; };
  // 一条往右流的河：几道波浪线 + 往右漂的小箭头（流动的样子）；返回 { g, ws, flow(tl, t0, t1) }
  const riverG = (par, x0, x1, y, n = 3, c = RIVER) => { const s = seaG(par, x0, x1, y, n, c), arrows = mk('g', { opacity: 0 }, par);
    for (let i = 0; i < 6; i++) { const ax = x0 + 40 + i * (x1 - x0 - 80) / 5, ay = y + 14 + (i % 2) * 16; P(arrows, `M${ax},${ay} l26,0 m-8,-6 l8,6 l-8,6`, { c: rgba(c, .7), w: 1.8 }); }
    const flow = (tl, t0, t1, dx = 60) => { const n = Math.max(1, Math.round((t1 - t0) / 1.6)); tl.to(arrows, { opacity: 1, duration: .5 }, t0);
      tl.fromTo(arrows, { x: 0 }, { x: dx, duration: (t1 - t0) / n, ease: 'none', repeat: n - 1, immediateRender: false }, t0); bob(tl, s.ws, t0, t1, 5); };
    return { g: s.g, ws: s.ws, arrows, flow }; };
  // 一道大浪（浪头往右卷）：底边中心 (x, gy)
  const bigWaveG = (par, x, gy, h = 180, w = 200) => { const g = mk('g', { opacity: 0 }, par), X = k => (x + w * k).toFixed(1), Y = k => (gy - h * k).toFixed(1);
    mk('path', { d: `M${X(-.5)},${gy} C${X(-.42)},${Y(.55)} ${X(-.2)},${Y(1)} ${X(.12)},${Y(1)} C${X(.36)},${Y(1)} ${X(.5)},${Y(.86)} ${X(.42)},${Y(.7)} C${X(.36)},${Y(.62)} ${X(.24)},${Y(.66)} ${X(.22)},${Y(.74)} C${X(.3)},${Y(.5)} ${X(.42)},${Y(.24)} ${X(.5)},${gy} Z`, fill: 'rgba(30,44,64,.94)', stroke: RIVER, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    for (let i = 0; i < 3; i++) P(g, `M${X(-.36 + i * .1)},${Y(.24 + i * .2)} q${(w * .1).toFixed(1)},${(-h * .07).toFixed(1)} ${(w * .2).toFixed(1)},${(-h * .02).toFixed(1)}`, { c: 'rgba(205,228,246,.55)', w: 1.6 });
    g._o = `${x} ${gy}`; return g; };
  // 手铐链子（中心 (x, y)）
  const shackleG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    [-1, 1].forEach(k => mk('ellipse', { cx: x + k * 22 * s, cy: y, rx: 10 * s, ry: 13 * s, fill: 'none', stroke: STONE, 'stroke-width': 3 }, g));
    for (let i = -1; i <= 1; i++) mk('ellipse', { cx: x + i * 8 * s, cy: y + 2 * s, rx: 5 * s, ry: 3.4 * s, fill: 'none', stroke: STONE, 'stroke-width': 2 }, g);
    g._o = `${x} ${y}`; return g; };
  // 断开的链子：两半各自往外飞
  const breakChain = (tl, e, t) => { tl.to(e, { scale: 1.2, svgOrigin: e._o, duration: .2, yoyo: true, repeat: 1 }, t); tl.to(e, { opacity: 0, y: 30, duration: .6 }, t + .45); };
  // 价钱牌（红纸）：中心 (x, y)
  const priceG = (par, x, y, t, c = '#e8a0a0') => { const g = mk('g', { opacity: 0 }, par), w = Math.max(90, [...t].length * 22 + 30);
    mk('rect', { x: x - w / 2, y: y - 22, width: w, height: 44, rx: 6, fill: 'rgba(150,40,40,.35)', stroke: c, 'stroke-width': 2 }, g); text(g, x, y + 8, t, { s: 22, c: '#ffe0d0' }); g._o = `${x} ${y}`; return g; };
  // 模子（一个往下压的框，里面是一个一样的人形）：中心 x，底 y
  const moldG = (par, x, y, w = 420, h = 200) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h, width: w, height: h, rx: 8, fill: 'rgba(90,96,110,.28)', stroke: '#9aa4b4', 'stroke-width': 3 }, g);
    for (let i = 0; i < 5; i++) { const cx = x - w / 2 + w * (i + .5) / 5; mk('circle', { cx, cy: y - h + 48, r: 14, fill: 'rgba(20,22,28,.9)', stroke: '#9aa4b4', 'stroke-width': 1.6 }, g); P(g, `M${cx},${y - h + 62} L${cx},${y - 40} M${cx - 18},${y - h + 90} L${cx + 18},${y - h + 90}`, { c: '#9aa4b4', w: 1.6 }); }
    text(g, x, y - h + 24, '模子', { s: 18, c: '#c0c8d4' }); g._o = `${x} ${y}`; return g; };
  // 一股暗暗的风（不是人形）：从 (x, y) 往右推
  const darkWindG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('ellipse', { cx: x, cy: y, rx: 90 * s, ry: 70 * s, fill: 'rgba(30,26,40,.55)' }, g);
    for (let i = 0; i < 4; i++) P(g, `M${x - 60 * s},${y - 40 * s + i * 26 * s} q${50 * s},${-18 * s} ${100 * s},0 t${100 * s},0`, { c: rgba(SHADOW, .8), w: 2.4 });
    g._o = `${x} ${y}`; return g; };
  // 一张卡片上的线（阿希实验）：中心 (x, y)，lines = [[长度, 字], ...]
  const lineCard = (par, x, y, lines, w = 200, h = 130) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 6, fill: 'rgba(240,236,226,.10)', stroke: LIGHT, 'stroke-width': 2 }, g);
    const n = lines.length, out = []; lines.forEach(([len, t], i) => { const lx = x - w / 2 + w * (i + .5) / n;
      out.push(P(g, `M${lx},${y + h / 2 - 26} L${lx},${y + h / 2 - 26 - len}`, { c: '#f2e6cc', w: 4 })); if (t) text(g, lx, y + h / 2 - 6, t, { s: 16, c: SOFT }); });
    g.lines = out; return g; };
  // 小小的“人”记号（统计用）：中心 (x, y)
  const pplI = (par, x, y, c = SOFT) => { const g = mk('g', {}, par); mk('circle', { cx: x, cy: y - 14, r: 7, fill: 'none', stroke: c, 'stroke-width': 2 }, g); P(g, `M${x - 12},${y + 12} Q${x},${y - 10} ${x + 12},${y + 12}`, { c, w: 2 }); return g; };
  // 一个“大家都这样”的标语框
  const signG = (par, x, y, t, c = SOFT, s = 20) => { const g = mk('g', { opacity: 0 }, par), w = [...t].length * s + 34;
    mk('rect', { x: x - w / 2, y: y - s, width: w, height: s * 2, rx: s, fill: 'rgba(14,13,16,.75)', stroke: c, 'stroke-width': 1.6 }, g); text(g, x, y + s * .36, t, { s, c }); g._o = `${x} ${y}`; return g; };

  // ════════ 开头 ════════
  // ── 上一次 · 第十五章：奥古斯丁跪着向光伸手（握住神的手：一道光接住他的手）；说话、书写、阅读、计算四样飞向光；右边一条有灯的路（稳妥的道路）
  A.recap22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'hold', t0 + 1.6), tSk = OPT(AT, s, 'skills', tHo + 2.4), tRd = OPT(AT, s, 'road', tSk + 2.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const au = person(svg, { x: 230, y: GY, h: 160, op: 0, hair: true, beard: true }); au.face(tl, 0, 'neutral', .01); au.pose(tl, 0, 'kneelPray', .01);
    const lt = LT(svg, 470, 70, 36, 12), lH = L(svg, 230, 110, '全心全意握住你的手', GOLD, 22);
    const ics = [speakI(svg, 420, 230, .8), writeI(svg, 500, 230, .8), readI(svg, 580, 230, .9), countI(svg, 660, 230, .9)], lS = L(svg, 540, 300, '说话、书写、阅读、计算', LIGHT, 20);
    const lr = litRoad(svg, 640, GY, 940, GY - 110, 3), lR = L(svg, 830, 170, '稳妥的道路', GOLD, 22);
    au.show(tl, tE - .3); au.breathe(tl, tE, tRd + 6); on(tl, lt, tE - .2, .8);
    // 握住神的手
    au.pose(tl, tHo, 'kneelUp', .6); au.pose(tl, tHo + .6, { a1: 150, e1: 6, a2: 40, e2: 60, head: -14 }, .5); const [hx, hy] = au.handAt(1), ray = rayP(svg, 458, 84, hx, hy, 7, .75);
    on(tl, ray, tHo + 1, .6); SHOW(tl, lH, tHo + .4); au.face(tl, tHo + .8, 'content');
    // 四样本事都拿来服事神
    ics.forEach((e, i) => popIn(tl, e, tSk + i * .3, .4)); SHOW(tl, lS, tSk + .3); ics.forEach((e, i) => offerTo(tl, e, 470, 74, tSk + 1.6 + i * .25, 1.2));
    // 稳妥的道路
    on(tl, lr.road, tRd, .6); lr.lamps.forEach((g, i) => on(tl, g, tRd + .3 + i * .25, .4)); SHOW(tl, lR, tRd + .5);
  };

  // ── 今天 · 第十六章：左上一条有灯的路（稳妥的路）；下面一条路上，孩子们往右走，前面是一道大浪；奥古斯丁站在左边，伸开手喊
  A.today22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKi = OPT(AT, s, 'kids', t0 + 1.8), tCr = OPT(AT, s, 'cry', tKi + 2.6);
    ground(svg, 60, 700, GY, { a: .3 });
    const lr = litRoad(svg, 230, 215, 580, 165, 3), lS = L(svg, 405, 242, '稳妥的道路', GOLD, 20);
    const au = person(svg, { x: 120, y: GY, h: 160, op: 0, hair: true, beard: true }); au.face(tl, 0, 'neutral', .01);
    const kids = [0, 1, 2].map(i => { const k = person(svg, { x: 300 + i * 56, y: GY, h: 84 + (i % 2) * 8, op: 0, kind: 'child', hair: i !== 1, dress: i === 1 }); k.face(tl, 0, 'smile', .01); return k; });
    const wv = bigWaveG(svg, 860, GY + 4, 200, 220), sea = seaG(svg, 700, 980, GY + 4, 2, RIVER);
    const lC = L(svg, 560, 50, '人世间习俗的洪流真可怕！', GOLD, 28);
    on(tl, [lr.road, ...lr.lamps], tE - .4, .6); SHOW(tl, lS, tE - .2); au.show(tl, tE - .3); au.breathe(tl, tE, tCr + 6); on(tl, sea.g, tE - .3, .6);
    au.turn(tl, t0 + .2, 1); au.pose(tl, t0 + .4, 'think', .6);
    // 当年的孩子们走的是什么路
    kids.forEach((k, i) => { k.show(tl, tKi - .3 + i * .15); k.breathe(tl, tKi, tCr + 6); k.walk(tl, tKi + .2, 520 + i * 56, 2.4); });
    on(tl, wv, tKi + .6, .8); tl.fromTo(wv, { scale: .6 }, { scale: 1, svgOrigin: `860 ${GY}`, duration: 2.2, ease: 'power1.in', immediateRender: false }, tKi + .6); bob(tl, sea.ws, tKi, tCr + 8, 6);
    // 他喊：洪流真可怕
    au.face(tl, tCr, 'shout'); au.pose(tl, tCr, { a1: 70, e1: 10, a2: 60, e2: 20, lean: 6, head: -4 }, .4); SHOW(tl, lC, tCr + .2);
    kids.forEach((k, i) => { k.face(tl, tCr + .4 + i * .1, 'worry'); k.pose(tl, tCr + .4 + i * .1, 'tense', .3); });
    tl.to(wv, { x: -30, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 3 }, tCr + .6);
  };

  // ── 两层：左格一个孩子在洪水里站不住（“大家都这样”的浪一道道推过来）；右格一本打开的课本，书页上一道雷、一颗碎了的心；
  //    一个人指着书说“书上都这样”，旁边一张“借口”的牌子
  A.halves22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tF = OPT(AT, s, 'flood', t0 + 1.2), tSt = OPT(AT, s, 'stop', tF + 1.6), tGo = OPT(AT, s, 'gods', tSt + 1.6), tEx = OPT(AT, s, 'excuse', tGo + 2);
    const pans = [260, 740].map(x => panelG(svg, x, 200, 440, 330)), GY = 320;
    const P1 = mk('g', {}, svg), sea = seaG(P1, 60, 460, GY - 10, 3, RIVER), kid = swimmer(P1, 230, GY - 14, 96, { kind: 'child' });
    const sg = signG(P1, 260, 90, '大家都这样', SOFT, 20), l1 = L(P1, 260, 390, '孩子根本挡不住', LIGHT, 20);
    const P2 = mk('g', {}, svg), bk = openBookG(P2, 640, 200, 1.4), bolt = P(P2, 'M598,170 L586,196 L600,196 L588,224', { c: '#f3d38c', w: 3, op: 0 }), bh = heartG(P2, 680, 196, 9, { c: '#e0a0a0', fill: 'rgba(224,160,160,.3)' });
    const crack = P(P2, 'M680,184 l-4,8 l6,6 l-4,10', { c: '#e0a0a0', w: 2, op: 0 }), man = person(P2, { x: 850, y: GY, h: 130, op: 0, hair: true, f: -1 }); man.face(tl, 0, 'neutral', .01);
    const bS = bubble(P2, 800, 90, 190, 50, 840, 172, { c: BADL, t: '书上都这样', s: 18 }), tg = tagG(P2, 640, 300, '借口', BADL), l2 = L(P2, 740, 390, '课本里的神做尽了坏事', LIGHT, 20);
    pans.forEach((p, i) => on(tl, p, tE - .4 + i * .1, .5)); on(tl, sea.g, tE - .3, .5); kid.p.show(tl, tE - .2); kid.p.breathe(tl, tE, tEx + 6); bob(tl, sea.ws, tE, tEx + 8, 6);
    // 前一层：大家都这样，孩子挡不住
    popIn(tl, sg, tF, .45); kid.p.face(tl, tF + .3, 'worry'); kid.p.pose(tl, tF + .3, { a1: 150, e1: 20, a2: 140, e2: 30 }, .4);
    kid.p.to(tl, tSt, 2.4, { x: 380 }, 'sine.in'); kid.p.to(tl, tSt, .5, { lean: 14 }); SHOW(tl, l1, tSt + .3);
    // 后一层：课本里的神，人犯罪时就有了借口
    popIn(tl, bk, tGo - .2, .5); on(tl, bolt, tGo + .4, .4); on(tl, bh, tGo + .8, .4); on(tl, crack, tGo + 1.1, .3); SHOW(tl, l2, tGo + .3);
    man.show(tl, tGo + .6); man.breathe(tl, tGo + .6, tEx + 6); man.pose(tl, tEx - .2, 'point', .4); man.face(tl, tEx, 'grin'); POP(tl, bS, tEx); popIn(tl, tg, tEx + .6, .45);
  };

  // ════════ 第一句 · 习俗 ════════
  // ── 习俗：一排人一个跟一个照着做（都弯腰鞠一样的躬）；最后一个孩子举手问“为什么？”，没有人回头，气泡里只有“……”
  A.custom22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAl = OPT(AT, s, 'all', t0 + .8), tWh = OPT(AT, s, 'why', tAl + 2.2);
    ground(svg, 60, 940, GY, { a: .3 });
    const row = [0, 1, 2, 3, 4].map(i => { const p = person(svg, { x: 160 + i * 130, y: GY, h: 150 - (i % 2) * 8, op: 0, hair: i % 2 === 0, dress: i % 2 === 1 }); p.face(tl, 0, 'neutral', .01); return p; });
    const kid = person(svg, { x: 850, y: GY, h: 90, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'look', .01);
    const sg = signG(svg, 420, 80, '大家都这样做', SOFT, 22), bW = bubble(svg, 800, 170, 140, 52, 842, 268, { c: LIGHT, t: '为什么？', s: 20 }), bN = sayB(svg, 400, 170, 360, 216, SOFT, 80);
    const lQ = L(svg, 500, 410, '从来没有人问为什么', SOFT, 20);
    row.forEach((p, i) => { p.show(tl, tE - .3 + i * .08); p.breathe(tl, tE, tWh + 6); }); kid.show(tl, tE - .1); kid.breathe(tl, tE, tWh + 6);
    // 一个跟一个，照着做
    popIn(tl, sg, tAl, .45); row.forEach((p, i) => { p.pose(tl, tAl + .3 + i * .25, 'bow', .4); p.pose(tl, tAl + 1.2 + i * .25, 'stand', .4); });
    // 孩子问为什么，没有人回答
    kid.pose(tl, tWh, { a1: 160, e1: 10 }, .4); POP(tl, bW, tWh + .2); row.forEach((p, i) => p.pose(tl, tWh + .6 + i * .15, 'bow', .4)); POP(tl, bN, tWh + 1.6);
    UNPOP(tl, bW, tWh + 2.4); kid.pose(tl, tWh + 2.4, 'stand', .4); kid.face(tl, tWh + 2.4, 'worry'); SHOW(tl, lQ, tWh + .8);
  };

  // ── 洪流：地上一座房子、一棵树、一辆车；一道大浪从左边冲过来，三样东西一起被冲走（转着漂出画面）
  A.flood22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAs = OPT(AT, s, 'ask', t0 + 1.4), tSw = OPT(AT, s, 'sweep', tAs + 1.4);
    ground(svg, 60, 940, GY, { a: .3 });
    const hs = house(svg, 450, GY, 150, 100, { rh: 50, op: 0 }).g, tre = treeG(svg, 640, GY, 160), tr = tre.g, cr = carI(svg, 800, GY - 22, 1.3); gsap.set(tre.fruits, { opacity: 0 });
    const wv = bigWaveG(svg, 140, GY + 4, 220, 240), sea = seaG(svg, 0, 1000, GY + 2, 3, RIVER), lA = L(svg, 500, 80, '不跟你商量', BADL, 26), lS = L(svg, 500, 400, '房子、树、车子，一起冲走', LIGHT, 20);
    gsap.set(sea.g, { y: 60 }); on(tl, [hs, tr, cr], tE - .4, .6); on(tl, wv, tE - .2, .6);
    // 洪水来了
    tl.to(wv, { x: 120, duration: 1.4, ease: 'power1.in' }, t0); tl.to(sea.g, { opacity: 1, y: 0, duration: 1.2 }, t0 + .6); bob(tl, sea.ws, t0 + .6, tSw + 8, 6);
    SHOW(tl, lA, tAs);
    // 一起冲走
    tl.to(wv, { x: 1000, duration: 2.8, ease: 'power1.in' }, tSw); tl.to(wv, { opacity: 0, duration: .4 }, tSw + 2.6); [[hs, 450, GY - 50, 30], [tr, 640, GY - 80, 70], [cr, 800, GY - 22, 120]].forEach(([e, x, y, r], i) => {
      tl.to(e, { x: 300 + i * 40, y: -20 - i * 10, rotation: r, svgOrigin: `${x} ${y}`, duration: 2.2, ease: 'power1.in' }, tSw + .3 + i * .2); tl.to(e, { opacity: 0, duration: .6 }, tSw + 2 + i * .2); });
    SHOW(tl, lS, tSw + .6);
  };

  // ── 河里游泳：顺着水漂，脸上很轻松（往右漂）；转过身来往回游，两只手拼命划，还是被冲着往后退
  A.swim22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), WY = 250, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDr = OPT(AT, s, 'drift', t0 + 1.4), tEa = OPT(AT, s, 'easy', tDr + 1.2), tTu = OPT(AT, s, 'turn', tEa + 1.6), tSt = OPT(AT, s, 'strong', tTu + 1.6),
      tCu = OPT(AT, s, 'custom', tSt + 1.8), tSp = OPT(AT, s, 'stop', tCu + 1.4);
    const rv = riverG(svg, 40, 960, WY, 3), sw = swimmer(svg, 200, WY + 4, 170);
    const l1 = L(svg, 300, 120, '顺着水漂：感觉不到水在流', GREEN, 22), l2 = L(svg, 700, 120, '往回游：才知道这股水有多大的力气', BADL, 22), lC = L(svg, 500, 390, '习俗也是这样', GOLD, 24);
    on(tl, rv.g, tE - .4, .6); sw.p.show(tl, tE - .3); sw.p.breathe(tl, tE, tSp + 8); rv.flow(tl, tE, tSp + 10);
    sw.p.pose(tl, t0, { a1: 60, e1: 30, a2: 50, e2: 30, lean: 10 }, .5); sw.p.face(tl, t0 + .2, 'neutral');
    // 顺着水漂，很轻松
    sw.p.to(tl, tDr, Math.max(2.4, tTu - tDr - .2), { x: 560 }, 'none'); sw.p.face(tl, tEa, 'content'); SHOW(tl, l1, tEa + .2);
    // 转过身来往回游：拼命划，还是往后退
    sw.p.turn(tl, tTu, -1); sw.p.face(tl, tTu + .3, 'worry');
    const strokes = Math.max(3, Math.round((tCu + 3 - tTu) / .6)); for (let i = 0; i < strokes; i++) { const t = tTu + .4 + i * .6; sw.p.pose(tl, t, { a1: 150, e1: 20, a2: 30, e2: 40, lean: -14 }, .3); sw.p.pose(tl, t + .3, { a1: 30, e1: 40, a2: 150, e2: 20, lean: -14 }, .3); }
    sw.p.to(tl, tTu + .4, strokes * .6, { x: 700 }, 'none'); sw.p.sweat(tl, tSt, 2.4); SHOW(tl, l2, tSt + .2);
    // 习俗也是这样：想停下来，才知道它有多可怕
    SHOW(tl, lC, tCu + .2);
  };

  // ── 彩礼：一家三口在中间，右边一个小柱状图越来越高（这些年越要越高）；两边的亲戚邻居看着，小声说话；
  //    “别人家二十万”和“你家两万”两张牌；“是不是女儿有什么问题？”；最后爸爸叹口气，牌子换成二十万
  A.bride22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHi = OPT(AT, s, 'high', t0 + 1.4), tBr = OPT(AT, s, 'bride', tHi - 1), tNw = OPT(AT, s, 'notwant', tHi + 1.6), tWa = OPT(AT, s, 'watch', tNw + 1.6), tOt = OPT(AT, s, 'others', tWa + 1.4),
      tAs = OPT(AT, s, 'ask', tOt + 2), tFo = OPT(AT, s, 'follow', tAs + 2), tNo = OPT(AT, s, 'nobody', tFo + 1.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const da = person(svg, { x: 430, y: GY, h: 160, op: 0, hair: true }), mo = person(svg, { x: 500, y: GY, h: 150, op: 0, dress: true }), gi = person(svg, { x: 570, y: GY, h: 140, op: 0, dress: true, hair: true });
    [da, mo, gi].forEach(p => p.face(tl, 0, 'neutral', .01));
    const lP = L(svg, 500, 60, '彩礼', GOLD, 26), bars = [0, 1, 2, 3, 4].map(i => mk('rect', { x: 790 + i * 26, y: 200, width: 18, height: 0, fill: 'rgba(232,160,160,.35)', stroke: '#e8a0a0', 'stroke-width': 1.6 }, svg)), axis = P(svg, 'M780,200 L930,200 M780,200 L780,90', { c: STONE, w: 1.6, op: 0 });
    const lH = L(svg, 860, 230, '越要越高', SOFT, 18);
    const nbs = [[110, 1], [190, 1], [820, -1], [890, -1]].map(([x, f], i) => { const p = person(svg, { x, y: GY, h: 132 + (i % 2) * 10, op: 0, hair: i % 2 === 0, dress: i % 2 === 1, f }); p.face(tl, 0, 'neutral', .01); return p; });
    const pO = priceG(svg, 230, 150, '别人家：二十万'), pM = priceG(svg, 500, 150, '我家：两万', '#c9b48c'), pM2 = priceG(svg, 500, 150, '我家：二十万');
    const bA = bubble(svg, 760, 90, 260, 54, 826, 230, { c: BADL, t: '是不是女儿有什么问题？', s: 18 }), lN = L(svg, 500, 410, '没有人喜欢这个规矩，可是谁也不敢第一个停下来', GOLD, 20);
    [da, mo, gi].forEach((p, i) => { p.show(tl, tE - .3 + i * .1); p.breathe(tl, tE, tNo + 8); }); SHOW(tl, lP, tBr);
    // 这些年越要越高
    on(tl, axis, tHi - .2, .4); bars.forEach((b, i) => tl.to(b, { attr: { y: 200 - (20 + i * 22), height: 20 + i * 22 }, duration: .4 }, tHi + i * .25)); SHOW(tl, lH, tHi + .8);
    // 本来不想要那么多
    popIn(tl, pM, tNw, .45); da.pose(tl, tNw + .2, 'shrug', .4); mo.face(tl, tNw + .3, 'smile');
    // 亲戚邻居都在看
    tl.to([...bars, axis, lH], { opacity: 0, duration: .5 }, tWa - .3); nbs.forEach((p, i) => { p.show(tl, tWa + i * .15); p.breathe(tl, tWa, tNo + 8); p.face(tl, tWa + .4, 'frown'); });
    // 别人家都要二十万，你家只要两万
    popIn(tl, pO, tOt, .45); nbs[0].talk(tl, tOt + .2, 1.4, 'talk', 'frown'); nbs[1].pose(tl, tOt + .4, 'cross', .4);
    // 是不是女儿有什么问题？
    POP(tl, bA, tAs); nbs[2].talk(tl, tAs + .1, 1.4, 'talk', 'frown'); gi.face(tl, tAs + .4, 'sad'); gi.pose(tl, tAs + .4, { lean: 6, head: 14 }, .5); da.face(tl, tAs + .4, 'worry'); mo.face(tl, tAs + .5, 'worry');
    // 最后也只好跟着要
    UNPOP(tl, bA, tFo - .2); tl.to(pM, { opacity: 0, duration: .3 }, tFo); popIn(tl, pM2, tFo + .2, .45); da.pose(tl, tFo, { lean: 8, head: 16, a1: 10, a2: 10 }, .6); da.face(tl, tFo + .2, 'sad');
    // 没有人喜欢这个规矩
    SHOW(tl, lN, tNo + .2); nbs.forEach((p, i) => p.face(tl, tNo + .4 + i * .1, 'worry'));
  };

  // ── 那个时代的洪流：家家户户的爸爸妈妈牵着孩子往学校走，孩子手里拿着书卷（上面写着“神话故事”）；大人们点头，觉得这样很好
  A.myths22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSc = OPT(AT, s, 'school', t0 + 1.4), tMy = OPT(AT, s, 'myth', tSc + 2), tSe = OPT(AT, s, 'send', tMy + .8), tNo = OPT(AT, s, 'nobody', tSe + 2);
    ground(svg, 60, 940, GY, { a: .3 });
    const sc = schoolG(svg, 800, GY, 240, 170), lT = L(svg, 800, 120, '学校', SOFT, 22), lM = L(svg, 800, 410, '人人都读、人人都背：神话故事', LIGHT, 20);
    const fam = [[90, 0], [250, 1]].map(([x, k]) => { const pa = person(svg, { x, y: GY, h: 150, op: 0, hair: k === 0, dress: k === 1 }), ch = person(svg, { x: x + 54, y: GY, h: 86, op: 0, kind: 'child', hair: true });
      pa.face(tl, 0, 'smile', .01); ch.face(tl, 0, 'neutral', .01); const sr = scrollG(ch.root, 0, 0, 34, 24); held(sr); ch.hold(sr, 1, 0, 0); return { pa, ch, sr }; });
    const tag = mk('g', { opacity: 0 }, svg); mk('rect', { x: 460, y: 150, width: 120, height: 36, rx: 6, fill: 'rgba(14,13,16,.8)', stroke: '#c8a0c8', 'stroke-width': 1.6 }, tag); text(tag, 520, 174, '神话故事', { s: 18, c: '#e0c8e0' });
    const lN = L(svg, 360, 80, '没有人觉得有什么不对', SOFT, 22);
    on(tl, sc, tE - .4, .6); SHOW(tl, lT, tSc); fam.forEach(({ pa, ch }, i) => { pa.show(tl, tE - .2 + i * .1); ch.show(tl, tE - .1 + i * .1); [pa, ch].forEach(p => p.breathe(tl, tE, tNo + 6)); });
    // 学校里人人都读的神话故事
    SHOW(tl, lM, tMy + .1); popIn(tl, tag, tMy + .2, .4); fam.forEach(({ sr }, i) => on(tl, sr, tMy + .4 + i * .2, .3));
    // 家家都把孩子送去读
    fam.forEach(({ pa, ch }, i) => { pa.walk(tl, tSe + i * .3, 440 + i * 140, 2.2); ch.walk(tl, tSe + i * .3, 494 + i * 140, 2.2); });
    // 没有人觉得有什么不对
    fam.forEach(({ pa }, i) => { pa.nod(tl, tNo + .3 + i * .2, 2); pa.face(tl, tNo + .2, 'happy'); }); SHOW(tl, lN, tNo + .2);
  };

  // ── 以弗所书：一队人顺着一条带箭头的路往右走（随从今世的风俗）；后面一团暗暗的风在推（不画成人形）
  A.eph22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCo = OPT(AT, s, 'course', t0 + 1.2), tPo = OPT(AT, s, 'power', tCo + 2), tDe = OPT(AT, s, 'deeper', tPo + 2.6), tPu = OPT(AT, s, 'push', tDe + 1.4);
    ground(svg, 60, 940, GY, { a: .3 });
    const ppl = [0, 1, 2, 3, 4].map(i => { const p = person(svg, { x: 300 + i * 90, y: GY, h: 130 - (i % 2) * 8, op: 0, hair: i % 2 === 0, dress: i % 2 === 1 }); p.face(tl, 0, 'blank', .01); return p; });
    const arrows = mk('g', { opacity: 0 }, svg); for (let i = 0; i < 5; i++) P(arrows, `M${260 + i * 130},${GY + 22} l40,0 m-10,-7 l10,7 l-10,7`, { c: SOFT, w: 2 });
    const dw = darkWindG(svg, 150, GY - 110, 1.1), l1 = L(svg, 600, 80, '随从今世的风俗', LIGHT, 24), l2 = L(svg, 210, 120, '背后还有一股属灵的力量在推', BADL, 20);
    ppl.forEach((p, i) => { p.show(tl, tE - .3 + i * .08); p.breathe(tl, tE, tPu + 6); }); on(tl, arrows, tE - .2, .5);
    // 随从今世的风俗
    SHOW(tl, l1, tCo + .2); ppl.forEach((p, i) => p.walk(tl, tCo + .2, 420 + i * 90, Math.max(2, tDe - tCo), { stride: 26 }));
    tl.fromTo(arrows, { x: 0 }, { x: 40, duration: 1, ease: 'none', repeat: 5, immediateRender: false }, tCo);
    // 空中掌权者的首领：只画一团暗暗的风
    on(tl, dw, tPo, .8); tl.to(dw, { x: 40, duration: 1.2, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tPo + .6);
    // 后面还有一股属灵的力量在推
    SHOW(tl, l2, tPu); ppl.forEach((p, i) => { p.to(tl, tPu + .2 + i * .1, .4, { lean: 12 }); p.walk(tl, tPu + .6, 520 + i * 90, 1.6, { stride: 26 }); });
  };

  // ════════ 第二句 · 谁能抗御你 ════════
  // ── 一个孩子挡不住：孩子站在中间，上面三格——上哪所学校、读哪本课本、大人看重什么——都是大人定的（挂着锁），孩子够不着
  A.child22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSc = OPT(AT, s, 'school', t0 + 1.2), tBk = OPT(AT, s, 'book', tSc + 1), tAd = OPT(AT, s, 'adults', tBk + 1);
    ground(svg, 200, 800, GY, { a: .3 });
    const kid = person(svg, { x: 500, y: GY, h: 96, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const XS = [300, 500, 700], boxes = XS.map(x => panelG(svg, x, 150, 150, 120)), lk = XS.map(x => { const g = mk('g', { opacity: 0 }, svg);
      mk('rect', { x: x + 44, y: 186, width: 22, height: 18, rx: 3, fill: 'rgba(150,140,120,.4)', stroke: STONE, 'stroke-width': 1.6 }, g); P(g, `M${x + 48},${186} q7,-14 14,0`, { c: STONE, w: 1.8 }); return g; });
    const ic = [schoolG(svg, 300, 180, 80, 60), bookG(svg, 500, 150, 40, 52, '#c8a0c8'), mk('g', { opacity: 0 }, svg)];
    [[680, 1], [720, 0]].forEach(([x, d]) => { mk('circle', { cx: x, cy: 124, r: 9, fill: 'none', stroke: LIGHT, 'stroke-width': 2 }, ic[2]); P(ic[2], `M${x - 13},${172} Q${x},${132} ${x + 13},${172}`, { c: LIGHT, w: 2 }); });
    const ls = ['上哪所学校', '读哪本课本', '大人看重什么'].map((t, i) => L(svg, XS[i], 236, t, LIGHT, 18)), lK = L(svg, 500, 410, '一个孩子挡不住', GOLD, 22);
    kid.show(tl, tE - .3); kid.breathe(tl, tE, tAd + 6); kid.face(tl, t0 + .2, 'look');
    [tSc, tBk, tAd].forEach((t, i) => { on(tl, boxes[i], t - .2, .4); on(tl, ic[i], t, .4); SHOW(tl, ls[i], t + .1); popIn(tl, lk[i], t + .5, .3); });
    kid.pose(tl, tAd + .6, { a1: 150, e1: 10 }, .4); kid.hop(tl, tAd + .8, 6, 2); kid.pose(tl, tAd + 2, 'shrug', .4); kid.face(tl, tAd + 2, 'worry'); SHOW(tl, lK, tAd + 1.6);
  };

  // ── 大人也挡不住：一排背着书包的孩子往“补习班”走；妈妈说“别人家的孩子都在学”，把自家孩子也送进去；爸爸挠头“就我们不这样，会不会太奇怪？”
  A.adults22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLe = OPT(AT, s, 'learn', t0 + 1.2), tBe = OPT(AT, s, 'behind', tLe + 1.4), tSt = OPT(AT, s, 'strange', tBe + 1.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const hs = house(svg, 840, GY, 180, 130, { rh: 50, op: 0 }).g, sg = mk('g', { opacity: 0 }, svg); mk('rect', { x: 780, y: 214, width: 120, height: 34, rx: 4, fill: 'rgba(14,13,16,.85)', stroke: GOLD, 'stroke-width': 1.6 }, sg); text(sg, 840, 237, '补习班', { s: 18, c: GOLD });
    const line = [0, 1, 2].map(i => { const k = person(svg, { x: 470 + i * 60, y: GY, h: 84, op: 0, kind: 'child', hair: i !== 1, dress: i === 1 }); k.face(tl, 0, 'tired', .01); return k; });
    const mo = person(svg, { x: 150, y: GY, h: 150, op: 0, dress: true }), da = person(svg, { x: 90, y: GY, h: 160, op: 0, hair: true }), me = person(svg, { x: 220, y: GY, h: 86, op: 0, kind: 'child', hair: true });
    [mo, da, me].forEach(p => p.face(tl, 0, 'neutral', .01));
    const bL = bubble(svg, 250, 80, 270, 52, 160, 214, { c: LIGHT, t: '别人家的孩子都在学', s: 18 }), bB = bubble(svg, 250, 80, 230, 52, 160, 214, { c: LIGHT, t: '不就落后了吗？', s: 18 }),
      bS = bubble(svg, 330, 150, 330, 52, 104, 204, { c: SOFT, t: '就我们不这样，会不会太奇怪？', s: 18 });
    on(tl, [hs, sg], tE - .4, .6); [mo, da, me, ...line].forEach((p, i) => { p.show(tl, tE - .3 + i * .06); p.breathe(tl, tE, tSt + 6); });
    line.forEach((k, i) => k.walk(tl, t0, 640 + i * 60, 2.4));
    // 别人家的孩子都在学
    POP(tl, bL, tLe); mo.talk(tl, tLe + .1, 1.2, 'talk', 'worry'); mo.pose(tl, tLe + .2, 'point', .4);
    // 不就落后了吗：把自家孩子也送进队里
    UNPOP(tl, bL, tBe - .1); POP(tl, bB, tBe); mo.pose(tl, tBe + .4, 'give', .4); me.face(tl, tBe + .6, 'tired'); me.walk(tl, tBe + .8, 520, 1.8); line.forEach((k, i) => k.walk(tl, tBe + .8, 760 + i * 40, 1.8));
    // 会不会太奇怪
    UNPOP(tl, bB, tSt - .1); POP(tl, bS, tSt); da.pose(tl, tSt + .1, { a1: 150, e1: 130, head: 8 }, .4); da.face(tl, tSt + .2, 'worry');
  };

  // ── 饭桌上：一桌人都举杯敬酒；中间一个人摆手说“我不喝”；左右的人都转过头来：“不给面子是不是？”，他额头冒汗
  A.toast22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTo = OPT(AT, s, 'toast', t0 + 1), tNo = OPT(AT, s, 'no', tTo + 1.6), tFa = OPT(AT, s, 'face', tNo + 1.4), tLo = OPT(AT, s, 'look', tFa + 1.6);
    const XS = [200, 330, 500, 670, 800], tb = desk(svg, 150, 850, GY - 80, GY, { op: 0 });
    const ppl = XS.map((x, i) => { const p = person(svg, { x, y: GY, h: 150 + (i % 2) * 8, op: 0, hair: i !== 3, dress: i === 3, f: i < 2 ? 1 : i > 2 ? -1 : 1 }); p.face(tl, 0, 'smile', .01); return p; });
    const cups = ppl.map((p, i) => { if (i === 2) return null; const c = cupH(p.root, 'rgba(240,200,120,.85)'); p.hold(c, 1, 0, 0, 0, 1); return c; }).filter(Boolean);
    const bN = bubble(svg, 500, 90, 120, 50, 512, 210, { c: LIGHT, t: '我不喝', s: 20 }), bF = bubble(svg, 300, 90, 260, 54, 334, 212, { c: BADL, t: '不给面子是不是？', s: 20 }), lL = L(svg, 500, 410, '一桌人都看着你', BADL, 22);
    on(tl, tb, tE - .4, .5); ppl.forEach((p, i) => { p.show(tl, tE - .3 + i * .06); p.breathe(tl, tE, tLo + 6); }); on(tl, cups, tE, .4);
    // 大家都在敬酒
    ppl.forEach((p, i) => { if (i !== 2) p.pose(tl, tTo + i * .1, { a1: 92, e1: 34 }, .4); }); ppl.forEach((p, i) => { if (i !== 2) p.face(tl, tTo + .2, 'happy'); });
    // 你说你不喝
    ppl[2].pose(tl, tNo, { a1: 70, e1: 100 }, .3); POP(tl, bN, tNo + .1); ppl[2].face(tl, tNo + .1, 'smile');
    for (let k = 0; k < 3; k++) ppl[2].to(tl, tNo + .4 + k * .3, .15, { e1: k % 2 ? 100 : 70 });
    // 不给面子是不是
    UNPOP(tl, bN, tFa - .2); ppl.forEach((p, i) => { if (i !== 2) { p.face(tl, tFa + .1, 'frown'); p.turn(tl, tFa + .1, i < 2 ? 1 : -1); } }); POP(tl, bF, tFa + .1); ppl[1].talk(tl, tFa + .2, 1.2, 'talkf', 'frown');
    // 一桌人都看着你
    ppl[2].face(tl, tLo, 'worry'); ppl[2].sweat(tl, tLo + .2, 2.6); ppl[2].pose(tl, tLo, 'tense', .4); SHOW(tl, lL, tLo + .3);
  };

  // ── 阿希的从众实验：两张卡片（一条线；三条长短不同的线 A B C，B 一样长）；一排坐着的人，前五个一个接一个说“C”（错的）；
  //    最后一个真正被测的人皱眉、冒汗，最后也说了“C”；四个小人里有三个亮起来：四个人就有三个，至少跟着错了一次
  A.asch22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCa = OPT(AT, s, 'cards', t0 + 1.4), tWh = OPT(AT, s, 'which', tCa + 1.4), tEa = OPT(AT, s, 'easy', tWh + 1.4), tWr = OPT(AT, s, 'wrong', tEa + 1.6),
      tFo = OPT(AT, s, 'follow', tWr + 3.4), tTh = OPT(AT, s, 'three', tFo + 2);
    const c1 = lineCard(svg, 330, 90, [[70, '']], 120, 130), c2 = lineCard(svg, 560, 90, [[46, 'A'], [70, 'B'], [92, 'C']], 220, 130), lY = L(svg, 120, 60, '一九五一年 · 阿希的实验', SOFT, 18);
    const XS = [180, 290, 400, 510, 620, 760], ppl = XS.map((x, i) => { const p = person(svg, { x, y: GY, h: 140, op: 0, hair: i % 2 === 0 || i === 5, dress: i % 2 === 1 && i !== 5 }); p.face(tl, 0, 'neutral', .01); return p; });
    const chs = ppl.map((p, i) => chair(svg, p, XS[i], GY, 1, { op: 0 })); ppl.forEach(p => { svg.appendChild(p.outer); p.pose(tl, 0, 'sit', .01); });
    const says = XS.slice(0, 5).map((x, i) => { const b = bubble(svg, x, 200, 56, 44, x + 8, 252, { c: BADL, t: 'C', s: 22 }); return b; }), mine = bubble(svg, 760, 200, 56, 44, 768, 252, { c: BADL, t: 'C', s: 22 });
    const ok = at_(OK(svg, 560, 196, 34), 560, 184), qm = at_(QM(svg, 820, 196, 40), 820, 182), st = mk('g', { opacity: 0 }, svg), stp = [0, 1, 2, 3].map(i => pplI(st, 425 + i * 50, 100, SOFT));
    const lT = L(svg, 500, 170, '四个人就有三个，至少跟着错了一次', GOLD, 22), lE = L(svg, 560, 196, '一眼就看得出来', GREEN, 18);
    on(tl, chs, tE - .4, .5); ppl.forEach((p, i) => { p.show(tl, tE - .3 + i * .05); p.breathe(tl, tE, tTh + 6); }); SHOW(tl, lY, t0 + 2.4);
    // 两张卡片
    popIn(tl, c1, tCa, .4); popIn(tl, c2, tCa + .4, .4);
    // 哪一条一样长？一眼就看得出来（B）
    ppl[5].face(tl, tWh, 'look'); tl.to(c2.lines[1], { attr: { stroke: '#9fd39a' }, duration: .4 }, tEa); SHOW(tl, lE, tEa + .2);
    // 前面的人一个接一个说同一个错的答案
    tl.to(lE, { opacity: 0, duration: .3 }, tWr - .2); const dt = Math.max(.45, Math.min(.7, (tFo - tWr - .4) / 5));
    says.forEach((b, i) => { POP(tl, b, tWr + i * dt); ppl[i].talk(tl, tWr + i * dt, .4, 'talk', 'neutral'); }); tl.to(c2.lines[2], { attr: { stroke: '#e0a08c' }, duration: .3 }, tWr + .2);
    ppl[5].face(tl, tWr + 2 * dt, 'worry'); popIn(tl, qm, tWr + 3 * dt, .35); ppl[5].sweat(tl, tWr + 3 * dt, 2.4); ppl[5].to(tl, tWr + 4 * dt, .4, { lean: 6, head: 10 });
    // 至少有一次跟着大家说了错的答案
    fadeOut(tl, qm, tFo - .2, .3); POP(tl, mine, tFo); ppl[5].talk(tl, tFo, .4, 'talk', 'sad');
    // 四个人就有三个
    tl.to([...says.map(b => b.g || b), mine.g || mine, c1, c2, lY], { opacity: 0, duration: .5 }, tTh - .4); on(tl, st, tTh - .1, .3);
    stp.forEach((g, i) => { if (i < 3) tl.to(g.querySelectorAll('circle,path'), { attr: { stroke: '#f3d38c' }, duration: .3 }, tTh + .3 + i * .25); }); SHOW(tl, lT, tTh + .4);
  };

  // ── 不可随众行恶 / 不要效法这个世界：一群人往右边一片暗处走，一个人停下来；一个大模子压下来，人都被压成一模一样的灰影子；
  //    停下来的那个人心里亮着一道光（神来更新他的心），模子压不下去
  A.mold22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRo = OPT(AT, s, 'romans', t0 + 2), tMo = OPT(AT, s, 'mold', tRo + 2.4), tSq = OPT(AT, s, 'squeeze', tMo + 1.8), tRe = OPT(AT, s, 'renew', tSq + 2.4);
    ground(svg, 60, 940, GY, { a: .3 });
    const dark = mk('rect', { x: 760, y: 40, width: 240, height: 360, fill: 'rgba(0,0,0,.45)', opacity: 0 }, svg);
    const crowd = [0, 1, 2, 3].map(i => { const p = person(svg, { x: 300 + i * 80, y: GY, h: 140, op: 0, hair: i % 2 === 0, dress: i % 2 === 1 }); p.face(tl, 0, 'blank', .01); return p; });
    const me = person(svg, { x: 200, y: GY, h: 150, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const md = moldG(svg, 560, 0, 440, 210), lE = L(svg, 300, 70, '不可随众行恶', GOLD, 24), lR = L(svg, 640, 410, '不要效法这个世界', LIGHT, 22), lS = L(svg, 640, 410, '不要让周围的世界，把你挤进它的模子里', LIGHT, 20);
    const lt = LT(svg, 150, 60, 30, 12), hg = heartG(svg, 200, GY - 96, 8, { c: '#f3d38c', fill: 'rgba(243,211,140,.5)' }), ray = rayP(svg, 156, 74, 200, GY - 100, 6, .7), lN = L(svg, 350, 160, '神来更新我们的心', GOLD, 20);
    on(tl, dark, tE - .4, .6); [me, ...crowd].forEach((p, i) => { p.show(tl, tE - .3 + i * .06); p.breathe(tl, tE, tRe + 8); });
    // 不可随众行恶：大家往暗处走，他停下来
    crowd.forEach((p, i) => p.walk(tl, t0 + .2, 470 + i * 80, 2.2, { stride: 26 })); me.walk(tl, t0 + .2, 260, .8); me.pose(tl, t0 + 1.2, 'cross', .4); SHOW(tl, lE, t0 + .6);
    // 不要效法这个世界：一个模子压下来
    SHOW(tl, lR, tRo + .2); on(tl, md, tMo - .2, .4); tl.fromTo(md, { y: -60 }, { y: GY + 4 - 0, duration: 1.2, ease: 'power2.in', immediateRender: false }, tMo);
    crowd.forEach((p, i) => { p.fade(tl, tMo + 1.1, .25, .4); p.face(tl, tMo + 1.1, 'blank'); });
    // 把你挤进它的模子里
    tl.to(lR, { opacity: 0, duration: .3 }, tSq - .2); SHOW(tl, lS, tSq); tl.to(md, { x: -200, duration: 1, ease: 'power1.inOut' }, tSq + .3); me.pose(tl, tSq + .4, 'tense', .4); me.face(tl, tSq + .4, 'worry');
    // 靠的是神来更新我们的心
    on(tl, lt, tRe - .3, .6); on(tl, ray, tRe, .6); on(tl, hg, tRe + .4, .5); tl.to(hg, { scale: 1.3, svgOrigin: `200 ${GY - 96}`, duration: .5, yoyo: true, repeat: 3 }, tRe + .8);
    tl.to(md, { x: 0, y: -240, opacity: 0, duration: 1.2, ease: 'power2.in' }, tRe + .6); me.pose(tl, tRe + .6, 'stand', .5); me.face(tl, tRe + .8, 'content'); SHOW(tl, lN, tRe + .5);
  };

  // ── 威伯福斯：左边一艘贩奴船（锁链）和一袋袋钱（合法的生意，发了大财）；中间一个个子不高的议员站在议会里提案；
  //    “提案 → 否决 ✗”一次又一次，年份牌往上跳；旁边有人笑他、指着他；二十年后，一八〇七年，通过了，锁链断开
  A.wilber22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLe = OPT(AT, s, 'legal', t0 + 1.4), tRi = OPT(AT, s, 'rich', tLe + 1.4), tWi = OPT(AT, s, 'wilber', tRi + 1.6), tBe = OPT(AT, s, 'believe', tWi + 1.4),
      tRs = OPT(AT, s, 'resolve', tBe + 1.2), tAg = OPT(AT, s, 'again', tRs + 1.6), tMo = OPT(AT, s, 'mock', tAg + 2.6), tTw = OPT(AT, s, 'twenty', tMo + 1.8), tPa = OPT(AT, s, 'passed', tTw + 1.6);
    const sea = seaG(svg, 20, 330, GY - 4, 2, RIVER), sh = mk('g', { opacity: 0 }, svg); const shp = window.FIG20H.shipG(sh, 170, GY - 10, 1.8, 0); gsap.set(shp, { opacity: 1 });
    const ch = shackleG(svg, 112, GY - 58, 1), bags = [0, 1, 2].map(i => { const g = coinG(svg, 260 + i * 22, GY - 140 - (i % 2) * 14, 10); return g; });
    const lS = L(svg, 170, 100, '贩卖黑奴：合法的生意', SOFT, 20), lR = L(svg, 170, 130, '很多人发了大财', BADL, 18);
    const benches = mk('g', { opacity: 0 }, svg); [0, 1].forEach(r => P(benches, `M${690 + r * 20},${GY - 40 - r * 50} L${950 - r * 20},${GY - 40 - r * 50}`, { c: WOOD, w: 3 }));
    const mps = crowdG(svg, 700, 940, GY - 46, 5), mps2 = crowdG(svg, 720, 930, GY - 96, 4);
    const wb = person(svg, { x: 540, y: GY, h: 128, op: 0, hair: true }); wb.face(tl, 0, 'neutral', .01);
    const lW = L(svg, 540, 200, '威伯福斯 · 国会议员', LIGHT, 20), lt = LT(svg, 540, 60, 26, 10), yr = ['1791', '1796', '1798', '1799', '1787 — 1807'].map((y, i) => tagG(svg, i < 4 ? 860 : 820, 70, y, SOFT));
    const xs = [0, 1, 2, 3].map(i => at_(X(svg, 760 + i * 40, 140, 34), 760 + i * 40, 128)), haha = mk('g', { opacity: 0 }, svg); text(haha, 730, 200, '哈哈', { s: 20, c: BADL }); text(haha, 880, 190, '嘘——', { s: 20, c: BADL });
    const y07 = tagG(svg, 860, 70, '1807', GOLD), okk = at_(OK(svg, 640, 130, 44), 640, 116), lP = L(svg, 500, 410, '坚持了二十年：英国禁止了奴隶贸易', GOLD, 22);
    on(tl, [sea.g, sh], tE - .4, .6); on(tl, ch, tE - .2, .4); bob(tl, sea.ws, tE, tPa + 8, 4);
    // 合法的生意，很多人发了大财
    SHOW(tl, lS, tLe); bags.forEach((g, i) => popIn(tl, g, tRi + i * .2, .35)); SHOW(tl, lR, tRi + .2);
    // 一位国会议员：威伯福斯
    on(tl, [benches, mps, mps2], tWi - .3, .6); wb.show(tl, tWi - .2); wb.breathe(tl, tWi, tPa + 8); SHOW(tl, lW, tWi + .2);
    // 信主以后，下定决心
    on(tl, lt, tBe, .6); wb.face(tl, tBe + .3, 'content'); wb.pose(tl, tRs, 'cross', .4); wb.nod(tl, tRs + .4, 1);
    // 一次又一次提案，一次又一次失败
    const dt = Math.max(.7, Math.min(1.1, (tMo - tAg) / 4)); yr.slice(0, 4).forEach((g, i) => { on(tl, g, tAg + i * dt, .2); if (i) tl.to(yr[i - 1], { opacity: 0, duration: .2 }, tAg + i * dt); wb.pose(tl, tAg + i * dt, 'point', .3); popIn(tl, xs[i], tAg + i * dt + .4, .3); wb.pose(tl, tAg + i * dt + .5, 'stand', .3); });
    // 被人嘲笑，被人威胁
    on(tl, haha, tMo, .4); wb.face(tl, tMo + .2, 'sad'); tl.to(haha, { opacity: 0, duration: .4 }, tMo + 1.8);
    // 坚持了二十年
    tl.to(yr[3], { opacity: 0, duration: .2 }, tTw); on(tl, yr[4], tTw, .2); tl.to(yr[4], { opacity: 0, duration: .2 }, tPa - .2); wb.pose(tl, tTw, 'point', .3);
    // 一八〇七年：通过，锁链断开
    tl.to(xs, { opacity: 0, duration: .3 }, tPa - .2); on(tl, y07, tPa, .3); popIn(tl, okk, tPa + .3, .45); breakChain(tl, ch, tPa + .5); wb.pose(tl, tPa + .4, 'up', .5); wb.face(tl, tPa + .4, 'happy'); SHOW(tl, lP, tPa + .6);
  };

  window.FIG24H = { swimmer, riverG, bigWaveG, shackleG, breakChain, priceG, moldG, darkWindG, lineCard, pplI, signG, RIVER, DARKW, SHADOW };
})();
