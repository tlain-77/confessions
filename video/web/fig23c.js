// 第二十一讲（卷一第十五章）的火柴人动画（三）：第二句到收尾——四样本事献给神、他真的这样做了、凯波尔、你会的本事、比撒列、马礼逊、
// 会说话的人和会算账的人、打碎玻璃（管教又赦免）、拿单、管教是要我们回来、稳妥的路、父母的难处、路边摊和家里的饭、游戏、
// 不是把书都烧掉（加尔文）、摩西和但以理、替孩子选路、三句话、留下的问题、下一讲预告。
// 画法和规矩同 fig23.js：神只画成光；“我的君王”“掌管万有的基督”都只画成光，不画人像；圣灵充满比撒列只画光照在他身上。
// 下一讲预告里的“神话”只画成书，不画任何神像。例子都是真实的（历史人物、生活里的事）。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, rgba, base, OPT, chair, desk, house, rain } = window.FIG;
  const { fadeOut, X, OK, QM, heartG, crown } = window.FIG13H;
  const { tEnter, P, on, ballG, fireG, flicker, screenG, crowdG } = window.FIG16H;
  const { podiumG, popIn, bookG, openBookG, coinG, pyramidG, cloudG, scrollG } = window.FIG17H;
  const { seaG, bob, at_, churchG, panelG } = window.FIG18H;
  const { L, rnd, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND, SEA, abacusG, chalkG, shipG, wallsG } = window.FIG20H;
  const { LT } = window.FIG21H;
  const { pigG, cupH, lampG } = window.FIG22H;
  const { crownOn } = window.FIG23H;
  const A = window.ANIMS;
  const DIMC = 'rgba(181,170,150,.4)', INKC = '#d9c9a8', MEAT = '#c98a6a', VEG = '#8fbf8a';

  // ── 这一批新画的小图标（都是 g，中心 (x, y)，带 _o 方便弹出） ──
  const G0 = (par, x, y) => { const g = mk('g', { opacity: 0 }, par); g._o = `${x} ${y}`; return g; };
  // 说话：一个气泡，里面三个点
  const speakI = (par, x, y, s = 1, c = LIGHT) => { const g = G0(par, x, y);
    P(g, `M${x - 30 * s},${y - 20 * s} L${x + 30 * s},${y - 20 * s} Q${x + 38 * s},${y - 20 * s} ${x + 38 * s},${y - 12 * s} L${x + 38 * s},${y + 8 * s} Q${x + 38 * s},${y + 16 * s} ${x + 30 * s},${y + 16 * s} L${x - 6 * s},${y + 16 * s} L${x - 18 * s},${y + 28 * s} L${x - 16 * s},${y + 16 * s} L${x - 30 * s},${y + 16 * s} Q${x - 38 * s},${y + 16 * s} ${x - 38 * s},${y + 8 * s} L${x - 38 * s},${y - 12 * s} Q${x - 38 * s},${y - 20 * s} ${x - 30 * s},${y - 20 * s} Z`, { c, w: 2.2, fill: 'rgba(242,227,194,.08)' });
    [-14, 0, 14].forEach(dx => mk('circle', { cx: x + dx * s, cy: y - 2 * s, r: 3 * s, fill: c }, g)); return g; };
  // 书写：一张纸 + 一支笔
  const writeI = (par, x, y, s = 1, c = LIGHT) => { const g = G0(par, x, y);
    mk('rect', { x: x - 24 * s, y: y - 30 * s, width: 44 * s, height: 58 * s, rx: 3, fill: 'rgba(246,239,224,.1)', stroke: c, 'stroke-width': 2 }, g);
    [0, 1, 2, 3].forEach(i => P(g, `M${x - 16 * s},${y - 18 * s + i * 11 * s} L${x + (i === 3 ? 0 : 12) * s},${y - 18 * s + i * 11 * s}`, { c: 'rgba(217,201,168,.6)', w: 1.4 }));
    P(g, `M${x + 30 * s},${y - 34 * s} L${x + 4 * s},${y + 18 * s} M${x + 4 * s},${y + 18 * s} l${-2 * s},${8 * s} l${7 * s},${-5 * s}`, { c: GOLD, w: 2.6 }); return g; };
  // 计算：小算盘（abacusG 加 _o）
  const countI = (par, x, y, s = 1) => { const g = abacusG(par, x, y, .7 * s); g._o = `${x} ${y}`; return g; };
  // 阅读：一本打开的书
  const readI = (par, x, y, s = 1) => openBookG(par, x, y, .9 * s);
  // 一口锅 + 热气
  const potI = (par, x, y, s = 1) => { const g = G0(par, x, y);
    P(g, `M${x - 26 * s},${y - 6 * s} L${x + 26 * s},${y - 6 * s} L${x + 22 * s},${y + 18 * s} L${x - 22 * s},${y + 18 * s} Z M${x - 34 * s},${y - 4 * s} L${x - 26 * s},${y - 4 * s} M${x + 26 * s},${y - 4 * s} L${x + 34 * s},${y - 4 * s}`, { c: STONE, w: 2.4, fill: 'rgba(200,190,170,.12)' });
    [-10, 4, 16].forEach((dx, i) => P(g, `M${x + dx * s},${y - 12 * s} q${-6 * s},${-8 * s} 0,${-16 * s} t0,${-14 * s}`, { c: 'rgba(230,230,240,.55)', w: 1.6 })); return g; };
  // 一辆小汽车
  const carI = (par, x, y, s = 1, c = '#9fc6e8') => { const g = G0(par, x, y);
    P(g, `M${x - 44 * s},${y + 8 * s} L${x - 44 * s},${y - 6 * s} L${x - 26 * s},${y - 8 * s} L${x - 14 * s},${y - 24 * s} L${x + 18 * s},${y - 24 * s} L${x + 30 * s},${y - 8 * s} L${x + 44 * s},${y - 4 * s} L${x + 44 * s},${y + 8 * s} Z M${x - 10 * s},${y - 20 * s} L${x - 18 * s},${y - 9 * s} M${x + 2 * s},${y - 20 * s} L${x + 2 * s},${y - 9 * s}`, { c, w: 2.4, fill: rgba(c, .14) });
    [-24, 24].forEach(dx => mk('circle', { cx: x + dx * s, cy: y + 9 * s, r: 8 * s, fill: 'rgba(14,13,16,.9)', stroke: c, 'stroke-width': 2 }, g)); return g; };
  // 一台笔记本电脑，屏上 </>
  const laptopI = (par, x, y, s = 1) => { const g = G0(par, x, y);
    mk('rect', { x: x - 30 * s, y: y - 30 * s, width: 60 * s, height: 40 * s, rx: 3, fill: 'rgba(30,40,60,.8)', stroke: '#9fc6e8', 'stroke-width': 2 }, g);
    P(g, `M${x - 40 * s},${y + 16 * s} L${x + 40 * s},${y + 16 * s} L${x + 32 * s},${y + 10 * s} L${x - 32 * s},${y + 10 * s} Z`, { c: '#9fc6e8', w: 2, fill: 'rgba(159,198,232,.12)' });
    text(g, x, y - 4 * s, '</>', { s: 16 * s, c: '#bfe0ff' }); return g; };
  // 一个小游戏手柄
  const padI = (par, x, y, s = 1) => { const g = G0(par, x, y);
    P(g, `M${x - 30 * s},${y - 12 * s} L${x + 30 * s},${y - 12 * s} Q${x + 44 * s},${y - 12 * s} ${x + 42 * s},${y + 6 * s} Q${x + 40 * s},${y + 22 * s} ${x + 26 * s},${y + 16 * s} L${x - 26 * s},${y + 16 * s} Q${x - 40 * s},${y + 22 * s} ${x - 42 * s},${y + 6 * s} Q${x - 44 * s},${y - 12 * s} ${x - 30 * s},${y - 12 * s} Z M${x - 24 * s},${y} l${12 * s},0 M${x - 18 * s},${y - 6 * s} l0,${12 * s}`, { c: '#c6a0e0', w: 2.2, fill: 'rgba(198,160,224,.12)' });
    [[18, -3], [26, 4]].forEach(([dx, dy]) => mk('circle', { cx: x + dx * s, cy: y + dy * s, r: 3.2 * s, fill: '#c6a0e0' }, g)); return g; };
  // 一颗宝石 / 一盏金灯台 / 一块刻花的木头
  const gemI = (par, x, y, s = 1) => { const g = G0(par, x, y);
    P(g, `M${x - 18 * s},${y - 6 * s} L${x - 8 * s},${y - 18 * s} L${x + 8 * s},${y - 18 * s} L${x + 18 * s},${y - 6 * s} L${x},${y + 18 * s} Z M${x - 18 * s},${y - 6 * s} L${x + 18 * s},${y - 6 * s} M${x - 8 * s},${y - 18 * s} L${x - 4 * s},${y - 6 * s} L${x},${y + 18 * s} L${x + 4 * s},${y - 6 * s} L${x + 8 * s},${y - 18 * s}`, { c: '#8fd6e0', w: 1.8, fill: 'rgba(143,214,224,.2)' }); return g; };
  const lampstandI = (par, x, y, s = 1) => { const g = G0(par, x, y);
    let d = `M${x},${y + 30 * s} L${x},${y - 26 * s} M${x - 16 * s},${y + 30 * s} L${x + 16 * s},${y + 30 * s}`;
    [12, 24, 36].forEach(r => { d += ` M${x - r * s},${y - 26 * s} Q${x - r * s},${y + (r * .5 - 8) * s} ${x},${y + (r * .5 - 4) * s} Q${x + r * s},${y + (r * .5 - 8) * s} ${x + r * s},${y - 26 * s}`; });
    P(g, d, { c: GOLD, w: 2.2 }); [-36, -24, -12, 0, 12, 24, 36].forEach(dx => mk('ellipse', { cx: x + dx * s, cy: y - 32 * s, rx: 2.6 * s, ry: 5 * s, fill: '#ffd98a' }, g)); return g; };
  const woodI = (par, x, y, s = 1) => { const g = G0(par, x, y);
    mk('rect', { x: x - 30 * s, y: y - 16 * s, width: 60 * s, height: 32 * s, rx: 4, fill: 'rgba(138,106,74,.3)', stroke: WOOD, 'stroke-width': 2.2 }, g);
    P(g, `M${x - 20 * s},${y} q10,-10 20,0 t20,0 M${x - 22 * s},${y + 9 * s} L${x + 22 * s},${y + 9 * s}`, { c: '#d8b88a', w: 1.6 }); return g; };
  // 一个瓶子（保健品）
  const pillB = (par, x, gy, c = '#e0b070') => { const g = G0(par, x, gy - 20);
    P(g, `M${x - 10},${gy} L${x - 10},${gy - 26} Q${x - 10},${gy - 32} ${x - 5},${gy - 34} L${x - 5},${gy - 40} L${x + 5},${gy - 40} L${x + 5},${gy - 34} Q${x + 10},${gy - 32} ${x + 10},${gy - 26} L${x + 10},${gy} Z`, { c, w: 2, fill: rgba(c, .22) });
    P(g, `M${x - 10},${gy - 18} L${x + 10},${gy - 18}`, { c, w: 1.4 }); return g; };
  // 一张病床（床头在左），病人躺着
  const sickbedG = (par, x0, x1, gy) => { const g = mk('g', { opacity: 0 }, par), top = gy - 48;
    P(g, `M${x0},${gy} L${x0},${top - 40} M${x1},${gy} L${x1},${top - 12} M${x0},${top} L${x1},${top}`, { c: STONE, w: 3 });
    mk('rect', { x: x0 + 6, y: top - 18, width: 40, height: 16, rx: 8, fill: 'rgba(242,227,194,.14)', stroke: LIGHT, 'stroke-width': 1.8 }, g);
    mk('circle', { cx: x0 + 28, cy: top - 24, r: 11, fill: 'rgba(14,13,16,.9)', stroke: LIGHT, 'stroke-width': 2.2 }, g);
    P(g, `M${x0 + 40},${top - 10} Q${(x0 + x1) / 2},${top - 26} ${x1 - 8},${top - 8}`, { c: 'rgba(200,214,234,.8)', w: 2.4, fill: 'rgba(200,214,234,.12)' }); return g; };
  // 一个格子（凯波尔的“一寸地”）：中心 (x, y)，里面画 icon，下面写字
  const tileG = (par, x, y, w, h, t) => { const g = mk('g', { opacity: 0 }, par);
    const fr = mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 8, fill: 'rgba(14,13,16,.55)', stroke: DIMC, 'stroke-width': 2 }, g);
    text(g, x, y + h / 2 - 12, t, { s: 18, c: SOFT }); g._fr = fr; g._o = `${x} ${y}`; return g; };
  // 一面墙上的身高刻度
  const growG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x},${gy} L${x},${gy - 190}`, { c: STONE, w: 2.4 }); [0, 1, 2, 3, 4, 5, 6].forEach(i => P(g, `M${x},${gy - 30 - i * 24} l${i % 2 ? 10 : 18},0`, { c: STONE, w: 1.6 })); return g; };
  // 一条有灯的路（从 (x0, y0) 到 (x1, y1)），灯一盏盏亮
  const litRoad = (par, x0, y0, x1, y1, n = 4) => { const road = P(par, `M${x0},${y0} Q${(x0 + x1) / 2},${Math.min(y0, y1) - 26} ${x1},${y1}`, { c: SAND, w: 3.4, op: 0 });
    const lamps = []; for (let i = 1; i <= n; i++) { const k = i / (n + 1), x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k - 26 * 4 * k * (1 - k); const g = mk('g', { opacity: 0 }, par);
      P(g, `M${x},${y} L${x},${y - 46}`, { c: STONE, w: 2 }); glow(g, x, y - 52, 22, { a: .8, op: 1 }); mk('circle', { cx: x, cy: y - 50, r: 4, fill: '#ffe2a0' }, g); lamps.push(g); }
    return { road, lamps }; };
  // 光一样的东西往光源飞过去（献上）：e 有 _o（"x y"），目标 (tx, ty)
  const offerTo = (tl, e, tx, ty, t, d = 1.2) => { const [ox, oy] = e._o.split(' ').map(Number);
    tl.to(e, { x: tx - ox, y: ty - oy, scale: .35, svgOrigin: e._o, duration: d, ease: 'power1.inOut' }, t); tl.to(e, { opacity: 0, duration: .4 }, t + d - .3); };

  // ════════ 第二句 · 说话、书写、阅读、计算 ════════
  // ── 奥古斯丁跪向光（君王只画成光）；四样本事一样样出来；“那时候为了出人头地”：一块金牌；“现在献给神”：四样一样样飞进光里
  A.four21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSp = OPT(AT, s, 'speak', t0 + 3), tWr = OPT(AT, s, 'write', tSp + .8), tRe = OPT(AT, s, 'read', tWr + .8), tCo = OPT(AT, s, 'count', tRe + .8), tBf = OPT(AT, s, 'before', tCo + 6), tOf = OPT(AT, s, 'offer', tBf + 2.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const lt = LT(svg, 840, 90, 40, 12), lK = L(svg, 840, 170, '我的君王', GOLD, 24);
    const au = person(svg, { x: 170, y: GY, h: 165, op: 0, hair: true }); au.face(tl, 0, 'neutral', .01);
    const XS = [320, 450, 580, 710], IY = 230, ic = [speakI(svg, XS[0], IY), writeI(svg, XS[1], IY), readI(svg, XS[2], IY), countI(svg, XS[3], IY)];
    const ll = ['说话', '书写', '阅读', '计算'].map((t, i) => L(svg, XS[i], IY + 66, t, LIGHT, 22));
    const med = G0(svg, 450, 120); P(med, 'M436,84 L450,108 L464,84', { c: '#c9a0a0', w: 3 }); mk('circle', { cx: 450, cy: 124, r: 18, fill: rgba(GOLD, .35), stroke: '#f3d38c', 'stroke-width': 2.4 }, med);
    const lB = L(svg, 450, 176, '那时候：为了出人头地', SOFT, 20), lO = L(svg, 450, 410, '现在：都献给神', GOLD, 22);
    au.show(tl, tE - .3); au.breathe(tl, tE, tOf + 8); on(tl, lt, tE - .2, .8);
    SHOW(tl, lK, t0 + .2); au.pose(tl, t0 + .3, 'kneelPray', .7); au.face(tl, t0 + .6, 'smile');
    [tSp, tWr, tRe, tCo].forEach((t, i) => { popIn(tl, ic[i], t, .5); SHOW(tl, ll[i], t + .1); });
    // 那时候学，是为了出人头地
    popIn(tl, med, tBf, .5); SHOW(tl, lB, tBf + .2); ic.forEach(e => tl.to(e, { opacity: .45, duration: .5 }, tBf + .2));
    // 现在，他把这些都献给神
    fadeOut(tl, [med, lB], tOf - .1, .4); fadeOut(tl, ll, tOf, .4); au.pose(tl, tOf, 'kneelUp', .6);
    ic.forEach((e, i) => { tl.to(e, { opacity: 1, duration: .3 }, tOf + i * .35); offerTo(tl, e, 840, 90, tOf + .2 + i * .35, 1.3); });
    tl.to(lt, { scale: 1.3, svgOrigin: '840 90', duration: .8, yoyo: true, repeat: 1 }, tOf + 1.4); SHOW(tl, lO, tOf + .6);
  };

  // ── 他真的这样做了：讲台上讲道（下面一群人）；桌上的书一本本叠高；灯下读圣经；最后一本《忏悔录》亮起来，飞向光
  A.augwork21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPr = OPT(AT, s, 'preach', t0 + 1.4), tBk = OPT(AT, s, 'books', tPr + 1.8), tSt = OPT(AT, s, 'study', tBk + 1.8), tCf = OPT(AT, s, 'conf', tSt + 2.4), tGi = OPT(AT, s, 'gift', tCf + 2);
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = LT(svg, 900, 70, 32, 12);
    const au = person(svg, { x: 208, y: GY, h: 160, op: 0, hair: true, beard: true, mitre: true }); au.face(tl, 0, 'smile', .01);
    const pod = podiumG(svg, 168, 250, GY - 92, GY), crw = crowdG(svg, 270, 470, GY, 6);
    const dk = desk(svg, 560, 700, GY - 74, GY, { op: 0 }), bks = [0, 1, 2, 3, 4].map(i => bookG(svg, 600 + (i % 2) * 6, GY - 88 - i * 14, 52, 12, i % 2 ? '#c9b48c' : INKC));
    const bib = openBookG(svg, 660, GY - 96, .8), lamp = lampG(svg, 700, GY - 86, .7);
    const conf = G0(svg, 800, 250); mk('rect', { x: 772, y: 214, width: 56, height: 72, rx: 4, fill: rgba(GOLD, .2), stroke: '#f3d38c', 'stroke-width': 2.4 }, conf); text(conf, 800, 246, '忏悔录', { s: 16, c: '#f6e7c4' }); glow(conf, 800, 250, 70, { a: .45, op: 1 });
    const l1 = L(svg, 230, 96, '说话：讲道', LIGHT, 22), l2 = L(svg, 520, 60, '书写：写书', LIGHT, 22), l3 = L(svg, 690, 100, '阅读：研究圣经', LIGHT, 22), l4 = L(svg, 800, 330, '献给神的“书写”', GOLD, 22);
    au.show(tl, tE - .3); on(tl, pod, tE - .4, .5); au.breathe(tl, tE, tGi + 6); svg.appendChild(pod);
    // 用说话来讲道
    on(tl, crw, tPr - .2, .5); SHOW(tl, l1, tPr); au.talk(tl, tPr + .1, 1.6, 'talkh', 'smile'); au.gesture(tl, tPr + .2, 1.5, .9);
    // 用书写写了很多书
    au.walk(tl, tBk - .5, 540, 1); on(tl, dk, tBk - .2, .4); SHOW(tl, l2, tBk + .2); bks.forEach((b, i) => popIn(tl, b, tBk + .3 + i * .3, .35)); au.pose(tl, tBk + .5, 'give', .4);
    // 用阅读来研究圣经
    popIn(tl, bib, tSt, .5); on(tl, lamp, tSt + .1, .5); SHOW(tl, l3, tSt + .2); au.pose(tl, tSt + .2, 'think', .5);
    // 《忏悔录》就是他献给神的“书写”
    popIn(tl, conf, tCf, .6); au.face(tl, tCf + .2, 'happy');
    on(tl, lt, tGi - .3, .7); SHOW(tl, l4, tGi); offerTo(tl, conf, 900, 70, tGi + .6, 1.4); fadeOut(tl, l4, tGi + 2.6, .5);
  };

  // ── 凯波尔：左边是他（荷兰的神学家）；右边人生的六块地：家庭、工作、学校、教会、艺术、国家……一块块出来；“这是我的”：光把每一格都照亮
  A.squareinch21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWh = OPT(AT, s, 'whole', t0 + 3), tIn = OPT(AT, s, 'inch', tWh + 2), tMi = OPT(AT, s, 'mine', tIn + 3);
    ground(svg, 60, 300, GY, { a: .3 });
    const ku = person(svg, { x: 150, y: GY, h: 165, op: 0, hair: true, beard: true }); ku.face(tl, 0, 'neutral', .01);
    const lN = L(svg, 160, 110, '凯波尔 · 荷兰', SOFT, 20), lY = L(svg, 160, 140, '一八八〇年', SOFT, 18);
    const T = [['家庭', 430, 150], ['工作', 610, 150], ['学校', 790, 150], ['教会', 430, 300], ['艺术', 610, 300], ['国家', 790, 300]].map(([t, x, y]) => tileG(svg, x, y, 160, 128, t));
    // 每格里的小图
    const IC = mk('g', {}, svg), ico = [];
    ico.push(house(IC, 430, 158, 70, 44, { c: SAND, op: 0 }).g);
    { const g = G0(IC, 610, 130); mk('rect', { x: 584, y: 118, width: 52, height: 36, rx: 4, fill: 'rgba(200,170,120,.18)', stroke: '#c8a87a', 'stroke-width': 2 }, g); P(g, 'M600,118 L600,110 L620,110 L620,118', { c: '#c8a87a', w: 2 }); ico.push(g); }
    { const g = chalkG(IC, 790, 130, ['A B C'], { w: 80, h: 46, s: 16 }); ico.push(g); }
    ico.push(churchG(IC, 430, 328, 56, 36).g);
    { const g = G0(IC, 610, 270); text(g, 610, 292, '♪ ♫', { s: 34, c: '#c6a0e0' }); ico.push(g); }
    { const g = G0(IC, 790, 270); P(g, 'M790,252 L790,300 M770,300 L810,300 M762,264 L818,264 M762,264 L752,284 L772,284 Z M818,264 L808,284 L828,284 Z', { c: SAND, w: 2 }); ico.push(g); }
    const lt = LT(svg, 610, 40, 40, 14), wash = glow(svg, 610, 226, 330, { a: .28 }), lM = L(svg, 610, 404, '“这是我的！”', GOLD, 26), lI = L(svg, 610, 404, '没有一寸地方', SOFT, 22);
    ku.show(tl, tE - .3); ku.breathe(tl, tE, tMi + 6); SHOW(tl, lN, t0 + .2); SHOW(tl, lY, t0 + .5); ku.talk(tl, t0 + .4, 1.6, 'talk', 'neutral'); ku.gesture(tl, t0 + .5, 1.4, .8);
    // 人生的整个领域
    T.forEach((g, i) => { popIn(tl, g, tWh + i * .25, .45); on(tl, ico[i], tWh + .15 + i * .25, .4); }); ku.pose(tl, tWh + .3, 'open', .5);
    // 没有一寸地方
    SHOW(tl, lI, tIn); T.forEach((g, i) => tl.to(g._fr, { attr: { stroke: 'rgba(242,227,194,.9)' }, duration: .2, yoyo: true, repeat: 1 }, tIn + .3 + i * .15));
    // 掌管万有的基督说“这是我的”：光照亮每一格
    fadeOut(tl, lI, tMi - .3, .3); on(tl, lt, tMi - .2, .6); on(tl, wash, tMi + .1, 1); T.forEach((g, i) => tl.to(g._fr, { attr: { stroke: '#f3d38c' }, duration: .5 }, tMi + .3 + i * .1));
    SHOW(tl, lM, tMi + .4); ku.face(tl, tMi + .5, 'smile');
  };

  // ── 你会的本事：六个小格子，一格一个人在做：做饭、开车、写程序、算账、教书、带孩子；“都可以拿来服事神”：每格都亮起来
  A.skills21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), K = ['cook', 'drive', 'code', 'acct', 'teach', 'kids'].map((k, i) => OPT(AT, s, k, t0 + .4 + i * .7)), tSv = OPT(AT, s, 'serve', K[5] + 1.2);
    const W = 280, H = 160, XS = [190, 500, 810], YS = [118, 300];
    const cells = [0, 1, 2, 3, 4, 5].map(i => { const x = XS[i % 3], y = YS[(i / 3) | 0], g = mk('g', { opacity: 0 }, svg); g._fr = mk('rect', { x: x - W / 2, y: y - H / 2, width: W, height: H, rx: 10, fill: 'rgba(12,12,16,.55)', stroke: DIMC, 'stroke-width': 2 }, g); g._x = x; g._y = y; g._gy = y + H / 2 - 18; return g; });
    const N = ['做饭', '开车', '写程序', '算账', '教书', '带孩子'], labs = cells.map((c, i) => L(svg, c._x + 70, c._y - H / 2 + 30, N[i], LIGHT, 20));
    const fig = (c, dx, o = {}) => { const p = person(c, { x: c._x + dx, y: c._gy, h: o.h || 92, op: 1, hair: o.hair ?? true, dress: o.dress, kind: o.kind, f: o.f || 1 }); p.face(tl, 0, o.face || 'smile', .01); return p; };
    // 做饭
    const c0 = cells[0], p0 = fig(c0, -60), pot = potI(c0, c0._x + 10, c0._gy - 52); gsap.set(pot, { opacity: 1 }); P(c0, `M${c0._x - 30},${c0._gy - 34} L${c0._x + 60},${c0._gy - 34} M${c0._x - 20},${c0._gy - 34} L${c0._x - 20},${c0._gy} M${c0._x + 50},${c0._gy - 34} L${c0._x + 50},${c0._gy}`, { c: '#bfae92', w: 2.4 });
    // 开车
    const c1 = cells[1], car = carI(c1, c1._x - 20, c1._gy - 12, 1.1); gsap.set(car, { opacity: 1 }); mk('circle', { cx: c1._x - 22, cy: c1._gy - 34, r: 8, fill: 'rgba(14,13,16,.9)', stroke: LIGHT, 'stroke-width': 2 }, car);
    P(c1, `M${c1._x - 110},${c1._gy} L${c1._x + 110},${c1._gy} M${c1._x - 90},${c1._gy + 8} l20,0 M${c1._x - 30},${c1._gy + 8} l20,0 M${c1._x + 30},${c1._gy + 8} l20,0`, { c: 'rgba(200,190,170,.5)', w: 1.6 });
    // 写程序
    const c2 = cells[2], p2 = fig(c2, -50); const lap = laptopI(c2, c2._x + 30, c2._gy - 50, .9); gsap.set(lap, { opacity: 1 }); P(c2, `M${c2._x - 10},${c2._gy - 34} L${c2._x + 80},${c2._gy - 34} M${c2._x + 70},${c2._gy - 34} L${c2._x + 70},${c2._gy}`, { c: '#bfae92', w: 2.4 });
    // 算账
    const c3 = cells[3], p3 = fig(c3, -50, { dress: true }); const ab = countI(c3, c3._x + 30, c3._gy - 54, .9); gsap.set(ab, { opacity: 1 }); P(c3, `M${c3._x - 20},${c3._gy - 30} L${c3._x + 80},${c3._gy - 30} M${c3._x + 70},${c3._gy - 30} L${c3._x + 70},${c3._gy}`, { c: '#bfae92', w: 2.4 });
    // 教书
    const c4 = cells[4], bd = chalkG(c4, c4._x + 30, c4._y - 6, ['1 + 1 = 2'], { w: 120, h: 64, s: 18 }); gsap.set(bd, { opacity: 1 }); const p4 = fig(c4, -70);
    // 带孩子
    const c5 = cells[5], p5 = fig(c5, -30, { dress: true }), k5 = fig(c5, 26, { kind: 'child', h: 54, f: -1 });
    const lt = LT(svg, 500, 20, 30, 12), lS = L(svg, 500, 404, '都可以拿来服事神', GOLD, 24);
    cells.forEach((c, i) => { popIn(tl, c, K[i] - .15, .45); SHOW(tl, labs[i], K[i]); });
    [p0, p2, p3, p4, p5, k5].forEach(p => p.breathe(tl, K[0], tSv + 6));
    p0.pose(tl, K[0] + .2, 'give', .4); p0.gesture(tl, K[0] + .4, 1.2, .5);
    tl.to(car, { x: 26, duration: 1.4, ease: 'sine.inOut' }, K[1] + .1);
    p2.pose(tl, K[2] + .1, { a1: 70, e1: 70, a2: 60, e2: 76 }, .4); p2.gesture(tl, K[2] + .3, 1, .4);
    p3.pose(tl, K[3] + .1, { a1: 66, e1: 70, a2: 56, e2: 76 }, .4); p3.nod(tl, K[3] + .4, 2);
    p4.pose(tl, K[4] + .1, 'point', .4); p4.talk(tl, K[4] + .2, 1.2, 'talkh', 'smile');
    p5.pose(tl, K[5] + .1, { a1: 40, e1: 10 }, .4); k5.pose(tl, K[5] + .1, { a1: 120, e1: 6 }, .4); k5.hop(tl, K[5] + .5, 5, 2);
    // 都可以拿来服事神
    on(tl, lt, tSv - .2, .6); cells.forEach((c, i) => tl.to(c._fr, { attr: { stroke: '#f3d38c' }, duration: .5 }, tSv + i * .12)); SHOW(tl, lS, tSv + .3);
    [p0, p2, p3, p4, p5].forEach((p, i) => p.face(tl, tSv + .4 + i * .1, 'happy'));
  };

  // ── 比撒列：右边是会幕（帐幕和一圈帘子）；工匠站在工作台边，光照在他身上（圣灵只画成光）；金灯台、宝石、刻花的木头一样样做出来，送进会幕
  A.bezalel21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNm = OPT(AT, s, 'name', t0 + 1.6), tSp = OPT(AT, s, 'spirit', tNm + 1.2), tMe = OPT(AT, s, 'metal', tSp + 1.4), tGe = OPT(AT, s, 'gem', tMe + 1.2), tWo = OPT(AT, s, 'wood', tGe + 1.2), tUs = OPT(AT, s, 'use', tWo + 1.8);
    ground(svg, 60, 940, GY, { a: .3, c: SAND });
    const tab = mk('g', { opacity: 0 }, svg);
    P(tab, `M600,${GY} L600,${GY - 70} L940,${GY - 70} L940,${GY} M600,${GY - 70} L600,${GY - 76}`, { c: '#d8c8a8', w: 2.2, fill: 'rgba(240,230,210,.06)' });
    for (let x = 620; x < 940; x += 34) P(tab, `M${x},${GY} L${x},${GY - 70}`, { c: 'rgba(216,200,168,.5)', w: 1.2 });
    P(tab, `M740,${GY - 70} L740,${GY - 150} L880,${GY - 150} L880,${GY - 70} M730,${GY - 150} L890,${GY - 150}`, { c: '#d8c8a8', w: 2.6, fill: 'rgba(240,230,210,.08)' });
    const lTb = L(svg, 770, 200, '会幕', SOFT, 22);
    const bz = person(svg, { x: 250, y: GY, h: 165, op: 0, hair: true, beard: true }); bz.face(tl, 0, 'neutral', .01);
    const bench = desk(svg, 300, 470, GY - 70, GY, { op: 0 });
    const hm = mk('g', { opacity: 0 }, bz.root); window.FIG17H.held(hm); P(hm, 'M0,0 L0,-26 M-9,-30 L9,-30 L9,-22 L-9,-22 Z', { c: STONE, w: 2.6, fill: 'rgba(200,190,170,.3)' }); bz.hold(hm, 1, 0, 0);
    const it = [lampstandI(svg, 330, GY - 112, .8), gemI(svg, 390, GY - 90, 1), woodI(svg, 440, GY - 88, .8)];
    const lN = L(svg, 250, 100, '工匠比撒列', GOLD, 24), ls = ['金银铜器', '刻宝石', '雕刻木头'].map((t, i) => L(svg, 345 + i * 95, 150, t, LIGHT, 18)), lU = L(svg, 500, 410, '手艺人的本事，神也要用', GOLD, 22);
    const sp = glow(svg, 250, GY - 110, 120, { a: .5 }), lt = LT(svg, 250, 30, 30, 12);
    on(tl, tab, tE - .4, .6); SHOW(tl, lTb, t0 + .2); bz.show(tl, tE - .3); on(tl, bench, tE - .3, .5); bz.breathe(tl, tE, tUs + 6);
    SHOW(tl, lN, tNm); bz.face(tl, tNm + .2, 'smile');
    // 用圣灵充满他（只画光照在他身上）
    on(tl, lt, tSp - .1, .5); on(tl, sp, tSp + .1, .8); bz.pose(tl, tSp + .2, 'up', .6); bz.face(tl, tSp + .3, 'happy');
    // 金银铜器、宝石、木头
    on(tl, hm, tMe - .2, .3); bz.pose(tl, tMe - .2, { a1: 100, e1: 60, a2: 20, e2: 30 }, .4);
    [tMe, tGe, tWo].forEach((t, i) => { popIn(tl, it[i], t + .2, .45); SHOW(tl, ls[i], t + .1); bz.pose(tl, t, { a1: 130, e1: 30 }, .15); bz.pose(tl, t + .15, { a1: 80, e1: 70 }, .15); bz.pose(tl, t + .35, { a1: 130, e1: 30 }, .15); bz.pose(tl, t + .5, { a1: 80, e1: 70 }, .15); });
    // 一个手艺人的本事，神也要用：做好的东西送进会幕
    fadeOut(tl, [hm, ...ls], tUs - .2, .4); it.forEach((e, i) => offerTo(tl, e, 810, GY - 110, tUs + i * .3, 1.2)); bz.pose(tl, tUs, 'give', .5); SHOW(tl, lU, tUs + .4);
  };

  // ── 马礼逊：船从海上来到广州（一八〇七年）；坐下学中文，纸上的字一个个出来；和同工一起把圣经翻完（一本发光的书）；又编了一部厚词典
  A.morrison21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCa = OPT(AT, s, 'came', t0 + 1.4), tLe = OPT(AT, s, 'learn', tCa + 1.6), tBi = OPT(AT, s, 'bible', tLe + 2.4), tDi = OPT(AT, s, 'dict', tBi + 2.4), tTh = OPT(AT, s, 'three', tDi + 2);
    const sea = seaG(svg, 30, 330, GY - 6, 3, SEA), sh = shipG(svg, 120, GY - 14, 1.3);
    ground(svg, 340, 960, GY, { a: .3 });
    const mo = person(svg, { x: 200, y: GY - 30, h: 150, op: 0, hair: true }); mo.face(tl, 0, 'neutral', .01);
    const lN = L(svg, 200, 90, '马礼逊 · 第一位来中国的新教宣教士', SOFT, 20), lC = L(svg, 520, 130, '广州 · 两百多年前', GOLD, 22);
    const dk = desk(svg, 540, 760, GY - 74, GY, { op: 0 }), tch = person(svg, { x: 820, y: GY, h: 150, op: 0, hair: true, f: -1 }); tch.face(tl, 0, 'smile', .01);
    const pg = mk('g', { opacity: 0 }, svg); mk('rect', { x: 584, y: GY - 128, width: 120, height: 52, rx: 3, fill: 'rgba(246,239,224,.9)', stroke: LIGHT, 'stroke-width': 1.4 }, pg);
    const chars = ['神', '爱', '世', '人'].map((c, i) => { const e = text(pg, 602 + i * 28, GY - 94, c, { s: 22, c: 'rgba(52,44,36,.95)' }); gsap.set(e, { opacity: 0 }); return e; });
    const yrs = L(svg, 650, 200, '很多年', SOFT, 20), co = person(svg, { x: 410, y: GY, h: 150, op: 0, hair: true }); co.face(tl, 0, 'smile', .01);
    const bib = G0(svg, 650, GY - 150); mk('rect', { x: 618, y: GY - 196, width: 64, height: 84, rx: 4, fill: rgba(GOLD, .18), stroke: '#f3d38c', 'stroke-width': 2.4 }, bib); text(bib, 650, GY - 160, '圣经', { s: 18, c: '#f6e7c4' }); text(bib, 650, GY - 136, '中文', { s: 14, c: '#f6e7c4' }); glow(bib, 650, GY - 154, 80, { a: .45, op: 1 });
    const dic = G0(svg, 760, GY - 120); mk('rect', { x: 724, y: GY - 150, width: 72, height: 60, rx: 4, fill: 'rgba(160,190,220,.2)', stroke: '#9ccbe8', 'stroke-width': 2.4 }, dic); P(dic, `M724,${GY - 140} L796,${GY - 140} M724,${GY - 100} L796,${GY - 100}`, { c: '#9ccbe8', w: 1.4 }); text(dic, 760, GY - 114, '英汉字典', { s: 13, c: '#d8ecff' });
    const lB = L(svg, 650, 70, '整本圣经翻成中文', GOLD, 22), lD = L(svg, 870, 140, '一部很大的英汉词典', LIGHT, 18), lT = L(svg, 600, 410, '说话、书写、阅读，都拿来为神服务', GOLD, 22);
    on(tl, [sea.g, sh], tE - .4, .6); bob(tl, sea.ws, tE, tCa + 3, 5); mo.show(tl, tE - .3); mo.breathe(tl, tE, tTh + 6); SHOW(tl, lN, t0 + .2);
    // 来到广州
    tl.to(sh, { x: 120, duration: 1.4, ease: 'sine.inOut' }, tCa - .4); tl.to(mo.outer, { x: 120, duration: 1.4, ease: 'sine.inOut' }, tCa - .4); SHOW(tl, lC, tCa + .3);
    tl.to(mo.outer, { y: 30, duration: .5 }, tCa + 1.1); mo.walk(tl, tCa + 1.2, 400, 1);
    // 花了很多年学中文
    fadeOut(tl, lC, tLe - .3, .3); on(tl, dk, tLe - .2, .4); tch.show(tl, tLe - .2); tch.breathe(tl, tLe, tTh + 6); mo.pose(tl, tLe, 'think', .4);
    on(tl, pg, tLe + .2, .4); chars.forEach((e, i) => SHOW(tl, e, tLe + .5 + i * .35, .5, { y: 2 })); tch.talk(tl, tLe + .3, 1.5, 'talkh', 'smile'); SHOW(tl, yrs, tLe + 1.2);
    // 和同工一起，把整本圣经翻成了中文
    co.show(tl, tBi - .4); co.breathe(tl, tBi, tTh + 6); fadeOut(tl, [yrs, pg], tBi, .4); popIn(tl, bib, tBi + .3, .6); SHOW(tl, lB, tBi + .4); mo.face(tl, tBi + .5, 'happy'); co.pose(tl, tBi + .5, 'open', .5);
    // 还编了一部很大的英汉词典
    popIn(tl, dic, tDi, .5); SHOW(tl, lD, tDi + .2);
    // 说话、书写、阅读，他都拿来为神服务了
    SHOW(tl, lT, tTh + .2); sparkle(tl, svg, 650, GY - 170, tTh + .4);
  };

  // ── 会说话的人：左边他在推销骗人的保健品（老人上当，打叉）；右边他在病床边陪病人、读一段圣经（打勾）。会算账的人：一分一分把钱分清楚，放进“教会”“穷人”两个盒子
  A.talker21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSc = OPT(AT, s, 'scam', t0 + 1.4), tVi = OPT(AT, s, 'visit', tSc + 2.4), tBi = OPT(AT, s, 'bible', tVi + 1.6), tAc = OPT(AT, s, 'acct', tBi + 2), tCh = OPT(AT, s, 'church', tAc + 1.6), tCl = OPT(AT, s, 'clear', tAc + 2.6);
    ground(svg, 40, 960, GY, { a: .3 });
    const P1 = mk('g', {}, svg), P2 = mk('g', {}, svg), P3 = mk('g', { opacity: 0 }, svg);
    const p1 = panelG(P1, 260, 230, 460, 320), p2 = panelG(P1, 740, 230, 460, 320);
    // 左：推销保健品
    const sa = person(P1, { x: 170, y: GY - 6, h: 140, op: 0, hair: true }); sa.face(tl, 0, 'smile', .01);
    const tb = mk('g', { opacity: 0 }, P1); P(tb, `M200,${GY - 60} L300,${GY - 60} M210,${GY - 60} L210,${GY - 6} M290,${GY - 60} L290,${GY - 6}`, { c: '#bfae92', w: 2.6 }); [222, 250, 278].forEach(x => { const b = pillB(tb, x, GY - 60); gsap.set(b, { opacity: 1 }); });
    const old = person(P1, { x: 380, y: GY - 6, h: 128, op: 0, hair: true, f: -1 }); old.face(tl, 0, 'neutral', .01); const cane = P(old.root, 'M-30,-60 L-34,0', { c: WOOD, w: 2.4, op: 0 });
    const bS = bubble(P1, 190, 120, 200, 52, 180, 160, { c: BADL, t: '包治百病！', s: 22 }), xS = at_(X(P1, 300, 130, 44), 300, 116);
    // 右：陪病人，读圣经
    const bed = sickbedG(P2, 610, 780, GY - 6), iv = window.FIG18H.ivG(P2, 600, GY - 6);
    const vi = person(P2, { x: 850, y: GY - 6, h: 140, op: 0, hair: true, f: -1 }); vi.face(tl, 0, 'smile', .01);
    const bk = openBookG(P2, 806, GY - 92, .55), bV = bubble(P2, 760, 130, 200, 52, 800, 172, { c: GOLD, t: '耶和华是我的牧者', s: 18 }), okV = at_(OK(P2, 880, 120, 44), 880, 106);
    const lA = L(svg, 260, 410, '推销骗人的保健品', BADL, 20), lB = L(svg, 740, 410, '到医院陪病人、读圣经', GOLD, 20);
    // 会算账的人
    const ac = person(P3, { x: 330, y: GY, h: 150, op: 0, hair: true, dress: true }); ac.face(tl, 0, 'neutral', .01);
    const tb3 = mk('g', {}, P3); P(tb3, `M380,${GY - 70} L620,${GY - 70} M396,${GY - 70} L396,${GY} M604,${GY - 70} L604,${GY}`, { c: '#bfae92', w: 3 });
    const ab = countI(P3, 440, GY - 100, .9), bxs = [['教会', 690], ['穷人', 830]].map(([t, x]) => { const g = mk('g', {}, P3); mk('rect', { x: x - 46, y: GY - 70, width: 92, height: 70, rx: 4, fill: 'rgba(200,170,120,.12)', stroke: '#c8a87a', 'stroke-width': 2.2 }, g); text(g, x, GY - 16, t, { s: 20, c: SAND }); return g; });
    const coins = [0, 1, 2, 3, 4, 5].map(i => coinG(P3, 520 + (i % 3) * 22, GY - 82, 8)), okA = at_(OK(P3, 760, 150, 44), 760, 136), lC = L(P3, 600, 410, '每一分钱都管得清清楚楚', GOLD, 22);
    on(tl, [p1, p2], tE - .4, .5); sa.show(tl, tE - .3); vi.show(tl, tE - .3); [sa, vi].forEach(p => p.breathe(tl, tE, tAc + 2));
    sa.talk(tl, t0 + .2, 1.2, 'talkh', 'smile'); vi.talk(tl, t0 + .3, 1.1, 'talkh', 'smile');
    // 推销骗人的保健品
    on(tl, tb, tSc - .2, .4); old.show(tl, tSc - .2); on(tl, cane, tSc - .2, .4); old.breathe(tl, tSc, tAc + 2); POP(tl, bS, tSc + .1); sa.talk(tl, tSc + .2, 1.6, 'talkh', 'smile'); sa.gesture(tl, tSc + .2, 1.6, 1);
    old.nod(tl, tSc + 1, 2); popIn(tl, xS, tSc + 1.8, .4); SHOW(tl, lA, tSc + .6);
    // 到医院里去陪病人说说话
    on(tl, [bed, iv], tVi - .3, .5); vi.pose(tl, tVi + .2, 'give', .5); vi.talk(tl, tVi + .3, 1.2, 'talk', 'smile');
    // 给他们读一段圣经
    popIn(tl, bk, tBi, .4); vi.pose(tl, tBi, { a1: 66, e1: 70, a2: 56, e2: 76 }, .4); POP(tl, bV, tBi + .3); popIn(tl, okV, tBi + 1.2, .4); SHOW(tl, lB, tBi + .5);
    // 会算账的人
    tl.to([P1, P2, lA, lB], { opacity: 0, duration: .5 }, tAc - .3); gsap.set(bxs, { opacity: 0 }); on(tl, P3, tAc, .5); bxs.forEach((g, i) => on(tl, g, tCh + i * .8, .4)); ac.show(tl, tAc); ac.breathe(tl, tAc, tCl + 6); on(tl, [ab, ...coins], tAc + .1, .4); ac.pose(tl, tAc + .4, { a1: 70, e1: 60, a2: 60, e2: 70 }, .4);
    coins.forEach((c, i) => tl.to(c, { x: (i % 2 ? 830 : 690) + ((i >> 1) - 1) * 20 - (520 + (i % 3) * 22), y: 28, duration: .5, ease: 'power1.inOut' }, Math.max(tAc + .8, tCh + 1.2) + i * .3));
    // 把每一分钱都管得清清楚楚
    popIn(tl, okA, tCl, .4); SHOW(tl, lC, tCl + .2); ac.face(tl, tCl + .2, 'smile');
  };

  // ════════ 第三句 · 管教，又赦免 ════════
  // ── 孩子踢球打碎邻居家的玻璃；爸爸带他去敲门道歉，他从存钱罐里拿零花钱赔；回到家，爸爸抱着他：“好了，这件事过去了。”
  A.window21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCr = OPT(AT, s, 'crash', t0 + 1.2), tKn = OPT(AT, s, 'knock', tCr + 1.8), tPa = OPT(AT, s, 'pay', tKn + 2), tHo = OPT(AT, s, 'home', tPa + 2.4), tOv = OPT(AT, s, 'over', tHo + 1.2), tW1 = OPT(AT, s, 'why1', tOv + 2), tW2 = OPT(AT, s, 'why2', tW1 + 2.4);
    ground(svg, 40, 960, GY, { a: .3 });
    const hs = house(svg, 790, GY, 240, 150, { rh: 70, op: 0 }).g, win = mk('g', { opacity: 0 }, svg); mk('rect', { x: 820, y: GY - 120, width: 64, height: 52, rx: 4, fill: 'rgba(38,58,84,.5)', stroke: SAND, 'stroke-width': 3.2 }, win); P(win, `M852,${GY - 120} L852,${GY - 68} M820,${GY - 98} L884,${GY - 98}`, { c: SAND, w: 2.4 });
    const crack = mk('g', { opacity: 0 }, svg); P(crack, `M852,${GY - 94} L838,${GY - 108} L846,${GY - 116} M852,${GY - 94} L866,${GY - 112} M852,${GY - 94} L870,${GY - 90} L878,${GY - 98} M852,${GY - 94} L842,${GY - 80}`, { c: '#e8f2ff', w: 1.8 });
    const shards = [0, 1, 2, 3].map(i => { const e = mk('path', { d: `M${846 + i * 6},${GY - 96} l5,-7 l4,8 Z`, fill: 'rgba(200,230,255,.5)', stroke: '#e8f2ff', 'stroke-width': 1, opacity: 0 }, svg); return e; });
    const pa = text(svg, 900, GY - 150, '啪！', { s: 26, c: '#f3d38c' }); gsap.set(pa, { opacity: 0 });
    const kid = person(svg, { x: 240, y: GY, h: 92, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'happy', .01);
    const dad = person(svg, { x: 90, y: GY, h: 170, op: 0, hair: true }); dad.face(tl, 0, 'neutral', .01);
    const nb = person(svg, { x: 745, y: GY, h: 150, op: 0, hair: true, f: -1 }); nb.face(tl, 0, 'frown', .01);
    const ball = ballG(svg, 12); gsap.set(ball, { x: 268, y: GY - 12 });
    const bO = bubble(svg, 300, 140, 250, 56, 262, 214, { c: GOLD, t: '好了，这件事过去了。', s: 20 }), bS = bubble(svg, 600, 196, 150, 50, 622, 272, { c: LIGHT, t: '对不起…', s: 20 });
    const l1 = L(svg, 280, 410, '管教：要他知道这件事不对', SOFT, 20), l2 = L(svg, 720, 410, '拥抱：要他知道，爸爸还是爱他', GOLD, 20);
    on(tl, [hs, win], tE - .4, .6); kid.show(tl, tE - .3); on(tl, ball, tE - .2, .3); kid.breathe(tl, tE, tW2 + 6);
    // 踢球
    kid.hop(tl, t0 + .1, 3, 1); tl.to(ball, { x: 846, duration: 1, ease: 'none' }, t0 + .3); tl.to(ball, { y: GY - 200, duration: .5, ease: 'power1.out' }, t0 + .3); tl.to(ball, { y: GY - 96, duration: .5, ease: 'power1.in' }, t0 + .8);
    // 打碎了邻居家的玻璃
    const tB = Math.max(t0 + 1.3, tCr); tl.set(ball, { opacity: 0 }, tB); on(tl, crack, tB, .1); shards.forEach((e, i) => { tl.set(e, { opacity: 1 }, tB); tl.to(e, { x: 10 + i * 8, y: 90, rotation: 120 + i * 40, svgOrigin: `${849 + i * 6} ${GY - 96}`, opacity: 0, duration: .8, ease: 'power1.in' }, tB + .05); });
    tl.set(pa, { opacity: 1 }, tB); tl.to(pa, { opacity: 0, duration: .5 }, tB + .8); kid.face(tl, tB + .1, 'worry'); kid.pose(tl, tB + .1, 'tense', .3);
    // 爸爸带着他去敲门道歉
    dad.show(tl, tKn - .9); dad.breathe(tl, tKn, tW2 + 6); dad.walk(tl, tKn - .8, 200, .7); kid.turn(tl, tKn - .3, 1);
    dad.walk(tl, tKn, 535, 1.6); kid.walk(tl, tKn, 620, 1.6); dad.pose(tl, tKn + 1.7, 'relax', .4); nb.show(tl, tKn + 1.5); nb.breathe(tl, tKn + 2, tW2 + 6);
    const tSo = tKn + 1.8, tP2 = Math.max(tPa, tSo + 1.6); kid.pose(tl, tSo, 'bow', .5); POP(tl, bS, tSo + .1);
    // 用自己攒的零花钱来赔
    UNPOP(tl, bS, tP2 - .3); kid.pose(tl, tP2 - .2, 'give', .5); const [gx, gy] = kid.handAt(1), pig = pigG(svg, gx + 2, gy + 12, .42, 1); on(tl, pig, tP2 - .1, .4);
    nb.pose(tl, tP2 + .4, { a1: 62, e1: 24 }, .4); const [rx, ry] = nb.handAt(1), cs = [0, 1, 2].map(i => coinG(svg, gx + 4 + i * 7, gy - 18, 7));
    cs.forEach((c, i) => { popIn(tl, c, tP2 + .4 + i * .2, .3); tl.to(c, { x: rx - gx - 4 - i * 7, y: ry - gy + 10 - i * 5, duration: .6, ease: 'power1.inOut' }, tP2 + 1 + i * .2); });
    nb.face(tl, tP2 + 1.5, 'smile'); nb.nod(tl, tP2 + 1.7, 2); fadeOut(tl, [...cs, pig], tP2 + 2.3, .4); kid.pose(tl, tP2 + 2.3, 'stand', .4); nb.pose(tl, tP2 + 2.3, 'relax', .4);
    // 回到家，爸爸抱着他
    const tH2 = Math.max(tHo, tP2 + 2.8); dad.turn(tl, tH2 - .3, -1); kid.turn(tl, tH2 - .3, -1); dad.walk(tl, tH2, 260, 1.4); kid.walk(tl, tH2, 320, 1.4); nb.fade(tl, tH2 + .2, 0, .6);
    dad.turn(tl, tH2 + 1.5, 1); dad.pose(tl, tH2 + 1.6, 'kneel', .5); dad.pose(tl, tH2 + 2.1, 'kneel', .5, { a1: 56, e1: 86, a2: 46, e2: 92, head: 10 }); kid.face(tl, tH2 + 2.2, 'cry');
    const tO2 = Math.max(tOv, tH2 + 2.4); POP(tl, bO, tO2 + .1); kid.face(tl, tO2 + 1.2, 'smile'); hearts(tl, svg, 290, GY - 150, tO2 + .8, 3, { s: 9 });
    UNPOP(tl, bO, Math.max(tW1 - .1, tO2 + 2)); SHOW(tl, l1, tW1); SHOW(tl, l2, tW2);
  };

  // ── 大卫认罪：他跪着，背上一袋重重的罪；拿单说“耶和华已经除掉你的罪，你必不至于死”，那袋罪掉下去不见了；可是一朵小雨云还在他头上（苦果）
  A.nathan21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSa = OPT(AT, s, 'said', t0 + 1.6), tRm = OPT(AT, s, 'removed', tSa + 1.2), tBu = OPT(AT, s, 'but', tRm + 2.6), tBo = OPT(AT, s, 'both', tBu + 2.4);
    ground(svg, 80, 920, GY, { a: .3 });
    const dv = person(svg, { x: 380, y: GY, h: 165, op: 0, hair: true, beard: true }); dv.face(tl, 0, 'sad', .01); crownOn(dv, .55);
    const na = person(svg, { x: 640, y: GY, h: 165, op: 0, hair: true, beard: true, f: -1 }); na.face(tl, 0, 'neutral', .01);
    const st = P(na.root, 'M-34,-150 L-30,0', { c: WOOD, w: 3, op: 0 });
    dv.pose(tl, 0, 'kneelPray', .01); const [cx, cy] = dv.chestAt();
    const sk = mk('g', { opacity: 0 }, svg); mk('path', { d: `M${cx - 14},${cy - 34} Q${cx - 70},${cy - 40} ${cx - 64},${cy + 10} Q${cx - 50},${cy + 40} ${cx - 16},${cy + 22} Z`, fill: 'rgba(60,52,66,.85)', stroke: '#8a7a92', 'stroke-width': 2.4 }, sk); text(sk, cx - 42, cy + 2, '罪', { s: 20, c: '#cbb8d8' });
    const lt = LT(svg, 380, 60, 34, 12), cl = cloudG(svg, 380, 120, .8);
    const bN = bubble(svg, 620, 110, 420, 66, 650, 196, { c: GOLD, t: '耶和华已除掉你的罪，你必不至于死。', s: 18 });
    const lF = L(svg, 200, 200, '赦免', GOLD, 26), lP = L(svg, 200, 250, '苦果', SOFT, 24), lB = L(svg, 500, 410, '管教和赦免，同时临到了他', GOLD, 22);
    dv.show(tl, tE - .3); on(tl, sk, tE - .2, .4); dv.breathe(tl, tE, tBo + 6); na.show(tl, tE - .2); on(tl, st, tE - .2, .4); na.breathe(tl, tE, tBo + 6);
    // 大卫认罪
    dv.nod(tl, t0 + .3, 2, 8); dv.face(tl, t0 + .2, 'cry');
    // 拿单对他说
    POP(tl, bN, tSa + .1); na.talk(tl, tSa + .2, 2, 'talk', 'neutral'); na.pose(tl, tSa + .2, 'give', .5);
    // 除掉你的罪：那袋罪掉下去，光照在他身上
    tl.to(sk, { y: 60, opacity: 0, duration: 1, ease: 'power1.in' }, tRm + .4); on(tl, lt, tRm + .6, .7); dv.face(tl, tRm + 1, 'neutral'); SHOW(tl, lF, OPT(AT, s, 'forgive', tRm + .8));
    // 可是还要承受苦果
    UNPOP(tl, bN, tBu - .2); popIn(tl, cl, tBu, .6); rain(tl, svg, 330, 430, 140, 250, tBu + .4, Math.max(2.6, tBo + 12 - tBu), { n: 22 }); dv.face(tl, tBu + .5, 'sad'); SHOW(tl, lP, tBu + .5);
    // 管教和赦免，同时临到了他
    SHOW(tl, lB, tBo + .2); dv.pose(tl, tBo + .4, 'kneelUp', .6); dv.face(tl, tBo + .8, 'neutral');
  };

  // ── 管教是要我们回来；赦免是让我们回得来：一个人往远处走，光照住他，他转过身（回来）；路上横着一道门，门打开（回得来），他走进光里
  A.love21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tL2 = OPT(AT, s, 'love2', t0 + 1.6), tBa = OPT(AT, s, 'back', tL2 + 1.6), tCa = OPT(AT, s, 'can', tBa + 1.8);
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = LT(svg, 860, 150, 44, 12), man = person(svg, { x: 360, y: GY, h: 150, op: 0, hair: true, f: -1 }); man.face(tl, 0, 'neutral', .01);
    const gate = mk('g', { opacity: 0 }, svg); P(gate, `M600,${GY} L600,${GY - 150} M720,${GY} L720,${GY - 150}`, { c: STONE, w: 4 });
    const dL = mk('rect', { x: 602, y: GY - 146, width: 58, height: 146, fill: 'rgba(120,100,80,.35)', stroke: '#a88a6a', 'stroke-width': 2 }, gate), dR = mk('rect', { x: 660, y: GY - 146, width: 58, height: 146, fill: 'rgba(120,100,80,.35)', stroke: '#a88a6a', 'stroke-width': 2 }, gate);
    const h1 = heartG(svg, 640, 90, 14, { op: 0 }), h2 = heartG(svg, 760, 90, 14, { op: 0 }), lL1 = L(svg, 640, 130, '管教', SOFT, 22), lL2 = L(svg, 760, 130, '赦免', GOLD, 22);
    const ray = P(svg, `M840,160 Q560,140 260,${GY - 110}`, { c: 'rgba(255,236,190,.55)', w: 7, op: 0 }), lB = L(svg, 260, 410, '管教：要我们回来', SOFT, 22), lC = L(svg, 700, 410, '赦免：让我们回得来', GOLD, 22);
    on(tl, lt, tE - .3, .8); on(tl, gate, tE - .3, .5); man.show(tl, tE - .3); man.breathe(tl, tE, tCa + 8);
    man.walk(tl, t0 - .2, 220, 2.2); popIn(tl, h1, t0 + .2, .5); SHOW(tl, lL1, t0 + .3); popIn(tl, h2, tL2, .5); SHOW(tl, lL2, tL2 + .1);
    // 管教是要我们回来
    on(tl, ray, tBa, .5); man.face(tl, tBa + .3, 'worry'); man.turn(tl, tBa + .6, 1); man.face(tl, tBa + .9, 'neutral'); SHOW(tl, lB, tBa + .4); fadeOut(tl, ray, tBa + 1.6, .6);
    // 赦免是让我们回得来：门打开，他走进光里
    tl.to(dL, { attr: { width: 8 }, duration: .7, ease: 'power2.inOut' }, tCa); tl.to(dR, { attr: { x: 710, width: 8 }, duration: .7, ease: 'power2.inOut' }, tCa); SHOW(tl, lC, tCa + .3);
    man.walk(tl, tCa + .6, 800, 2.4); man.face(tl, tCa + 2.2, 'happy'); sparkle(tl, svg, 820, GY - 150, tCa + 3);
  };

  // ════════ 第四句 · 稳妥的道路 ════════
  // ── 岔路口：孩子站在路口；下面那条路上一本暗暗的书，上面也有几颗亮点（有用的句子）；上面那条路上一本正经的书，同样的亮点；上面那条路一盏盏灯亮起来，大人牵着孩子走上去
  A.road21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAl = OPT(AT, s, 'also', t0 + 2.6), tSa = OPT(AT, s, 'safe', tAl + 2.4), tKi = OPT(AT, s, 'kids', tSa + 1.2), tWh = OPT(AT, s, 'why', tKi + 2);
    const up = P(svg, `M150,${GY} Q420,${GY - 120} 900,${GY - 150}`, { c: SAND, w: 3.2, op: 0 }), dn = P(svg, `M150,${GY} Q440,${GY + 10} 900,${GY - 10}`, { c: 'rgba(160,140,140,.8)', w: 3.2, op: 0 });
    const lamps = [0, 1, 2, 3].map(i => { const k = (i + 1) / 5, x = 150 + 750 * k, y = GY - 150 * k - 70 * 4 * k * (1 - k) * .5; const g = mk('g', { opacity: 0 }, svg); P(g, `M${x},${y} L${x},${y - 44}`, { c: STONE, w: 2 }); glow(g, x, y - 50, 20, { a: .8, op: 1 }); mk('circle', { cx: x, cy: y - 48, r: 4, fill: '#ffe2a0' }, g); return g; });
    const bad = bookG(svg, 560, GY - 30, 46, 58, '#8a7a92'), good = bookG(svg, 560, GY - 190, 46, 58, '#f3d38c');
    const spark = (x, y) => [0, 1, 2].map(i => { const e = mk('path', { d: `M${x - 22 + i * 22},${y - 44 - (i % 2) * 10} l3,-8 l3,8 l8,3 l-8,3 l-3,8 l-3,-8 l-8,-3 Z`, fill: '#fff1c8', opacity: 0 }, svg); return e; });
    const sB = spark(560, GY - 30), sG = spark(560, GY - 190);
    const lBd = L(svg, 680, GY - 20, '那些书', SOFT, 18), lGd = L(svg, 680, GY - 196, '正经的书', GOLD, 18), lS = L(svg, 360, 120, '稳妥的道路', GOLD, 22);
    const thorns = mk('g', { opacity: 0 }, svg); [700, 760, 820].forEach(x => P(thorns, `M${x},${GY - 4} l8,-22 l6,14 l8,-24 l6,30`, { c: '#9a7a88', w: 2 }));
    const kid = person(svg, { x: 150, y: GY, h: 92, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const par = person(svg, { x: 80, y: GY, h: 165, op: 0, hair: true, dress: true }); par.face(tl, 0, 'smile', .01);
    const qm = at_(QM(svg, 180, GY - 120, 34), 180, GY - 132), lW = L(svg, 500, 410, '既然好书里也学得到，何必走那条路？', SOFT, 20);
    on(tl, [up, dn], tE - .4, .6); on(tl, [bad, good], tE - .2, .5); kid.show(tl, tE - .3); kid.breathe(tl, tE, tWh + 6); popIn(tl, qm, tE + .2, .4);
    // 那些书里，也有不少有用的句子
    sB.forEach((e, i) => tl.to(e, { opacity: 1, duration: .3 }, t0 + .2 + i * .25)); SHOW(tl, lBd, t0 + .3);
    // 在正经的书里也找得到
    sG.forEach((e, i) => tl.to(e, { opacity: 1, duration: .3 }, tAl + .2 + i * .25)); SHOW(tl, lGd, OPT(AT, s, 'good', tAl + .3));
    // 那条路比较稳妥
    fadeOut(tl, qm, tSa - .2, .3); lamps.forEach((g, i) => on(tl, g, tSa + i * .2, .4)); SHOW(tl, lS, tSa + .3);
    // 是孩子们应该走的路
    par.show(tl, tKi - .3); par.breathe(tl, tKi, tWh + 6); par.pose(tl, tKi, { a1: 40, e1: 10 }, .4); kid.pose(tl, tKi, { a1: -30, e1: 6 }, .4);
    par.walk(tl, tKi + .4, 330, 2.2); kid.walk(tl, tKi + .4, 400, 2.2); tl.to([par.outer, kid.outer], { y: -60, duration: 2.2, ease: 'sine.inOut' }, tKi + .4); kid.face(tl, tKi + .6, 'happy');
    // 何必让孩子从会带坏他们的书里去学
    on(tl, thorns, tWh, .5); tl.to(bad, { opacity: .45, duration: .5 }, tWh); SHOW(tl, lW, tWh + .3);
  };

  // ── 今天的父母：一个大人、一个孩子；上面一样样冒出来：看什么（屏幕）、读什么（书）、玩什么（游戏手柄），每样旁边一个问号
  A.parents21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSe = OPT(AT, s, 'see', t0 + 2), tRe = OPT(AT, s, 'read', tSe + .9), tPl = OPT(AT, s, 'play', tRe + .9);
    ground(svg, 80, 920, GY, { a: .3 });
    const pa = person(svg, { x: 300, y: GY, h: 165, op: 0, hair: true }); pa.face(tl, 0, 'neutral', .01);
    const ki = person(svg, { x: 380, y: GY, h: 92, op: 0, kind: 'child', hair: true, f: -1 }); ki.face(tl, 0, 'smile', .01);
    const scr = screenG(svg, 560, 170, 64, 46, {}); scr._o = '560 170'; const bk = bookG(svg, 690, 170, 44, 56, INKC), pad = padI(svg, 820, 170, 1);
    const qs = [560, 690, 820].map(x => at_(QM(svg, x + 30, 120, 30), x + 30, 110)), ls = ['看什么', '读什么', '玩什么'].map((t, i) => L(svg, 560 + i * 130, 240, t, LIGHT, 22));
    pa.show(tl, tE - .3); ki.show(tl, tE - .2); [pa, ki].forEach(p => p.breathe(tl, tE, tPl + 6)); pa.pose(tl, t0 + .2, 'think', .6); pa.face(tl, t0 + .4, 'worry');
    [[scr, tSe], [bk, tRe], [pad, tPl]].forEach(([e, t], i) => { popIn(tl, e, t, .45); SHOW(tl, ls[i], t + .1); popIn(tl, qs[i], t + .3, .35); });
    ki.hop(tl, tPl + .4, 5, 2);
  };

  // ── 路边摊和家里的饭：左边路边摊（招牌、烟、苍蝇）；右边家里的桌子、一碗冒热气的饭（干干净净）；两边都有“营养”；孩子走到家里的桌子边，开开心心地吃
  A.food21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNu = OPT(AT, s, 'nutri', t0 + 1.6), tHo = OPT(AT, s, 'home', tNu + 1.8), tCl = OPT(AT, s, 'clean', tHo + 1.4), tWh = OPT(AT, s, 'why', tCl + 1.6);
    ground(svg, 40, 960, GY, { a: .3 });
    const st = mk('g', { opacity: 0 }, svg);
    P(st, `M90,${GY} L90,${GY - 150} M290,${GY} L290,${GY - 150} M70,${GY - 150} L310,${GY - 150} L290,${GY - 180} L90,${GY - 180} Z M100,${GY - 70} L280,${GY - 70}`, { c: '#c8a87a', w: 2.6, fill: 'rgba(200,170,120,.08)' });
    text(st, 190, GY - 158, '路边摊', { s: 18, c: SAND }); [140, 190, 240].forEach(x => P(st, `M${x - 12},${GY - 76} L${x + 12},${GY - 96}`, { c: MEAT, w: 4 }));
    const smoke = mk('g', { opacity: 0 }, svg); [150, 200, 250].forEach((x, i) => P(smoke, `M${x},${GY - 100} q-10,-14 0,-28 t0,-28`, { c: 'rgba(160,160,170,.6)', w: 2 }));
    const flies = [0, 1, 2].map(i => mk('circle', { cx: 160 + i * 40, cy: GY - 120 - (i % 2) * 14, r: 2.6, fill: '#bbb', opacity: 0 }, svg));
    const home = mk('g', { opacity: 0 }, svg); P(home, `M680,${GY - 70} L860,${GY - 70} M696,${GY - 70} L702,${GY} M844,${GY - 70} L838,${GY}`, { c: '#bfae92', w: 3 });
    mk('path', { d: `M705,${GY - 92} Q735,${GY - 66} 765,${GY - 92} Z`, fill: 'rgba(242,227,194,.2)', stroke: LIGHT, 'stroke-width': 2 }, home);
    const steam = mk('g', { opacity: 0 }, svg); [723, 735, 747].forEach(x => P(steam, `M${x},${GY - 98} q-5,-8 0,-16 t0,-16`, { c: 'rgba(240,240,250,.6)', w: 1.6 }));
    const homeGl = glow(svg, 735, GY - 90, 90, { a: .4 }), lHm = L(svg, 770, GY - 190, '家里做的饭', GOLD, 20);
    const n1 = L(svg, 190, 120, '营养 ✓', LIGHT, 20), n2 = L(svg, 770, 120, '营养 ✓', LIGHT, 20), lC = L(svg, 770, 410, '还干净得多', GOLD, 20), lW = L(svg, 420, 410, '那为什么不让孩子吃家里的饭呢？', SOFT, 20);
    const kid = person(svg, { x: 470, y: GY, h: 92, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, kid, 640, GY, 1, { op: 0 }); svg.appendChild(kid.outer);
    on(tl, st, tE - .4, .6); on(tl, smoke, tE - .3, .5); kid.show(tl, tE - .3); kid.breathe(tl, tE, tWh + 6);
    flies.forEach((f, i) => { tl.set(f, { opacity: .9 }, tE); tl.to(f, { x: 14 * (i % 2 ? 1 : -1), y: -10, duration: .5, yoyo: true, repeat: 15, ease: 'sine.inOut' }, tE + i * .2); });
    // 也许也有营养
    SHOW(tl, n1, tNu); kid.turn(tl, tNu - .1, -1);
    // 同样的营养，家里做的饭里也有
    on(tl, home, tHo - .3, .5); on(tl, steam, tHo, .5); SHOW(tl, lHm, tHo); SHOW(tl, n2, tHo + .4); kid.turn(tl, tHo + .2, 1);
    // 还干净得多
    on(tl, homeGl, tCl, .6); sparkle(tl, svg, 735, GY - 110, tCl + .2); SHOW(tl, lC, tCl + .3);
    // 那为什么不让孩子吃家里的饭呢
    SHOW(tl, lW, tWh); kid.walk(tl, tWh + .3, 640, 1.4); on(tl, ch, tWh + 1.2, .4); kid.pose(tl, tWh + 1.8, 'sit', .5); kid.face(tl, tWh + 2, 'happy'); kid.hop(tl, tWh + 2.4, 3, 2);
  };

  // ── 游戏：一个少年坐在屏幕前拿着手柄：“这个游戏里，也能学到东西！”大人点头（也许能）；旁边亮起一条更稳妥的路，路那头是书和地球仪，一个问号
  A.game21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMa = OPT(AT, s, 'maybe', t0 + 2.4), tSa = OPT(AT, s, 'safer', tMa + 1.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const tv = screenG(svg, 160, GY - 120, 130, 84, {}), te = person(svg, { x: 300, y: GY, h: 130, op: 0, hair: true, f: -1 }); te.face(tl, 0, 'happy', .01);
    const pad = padI(te.root, 0, 0, .55); window.FIG17H.held(pad); te.hold(pad, 1, 0, 0); const sofa = chair(svg, te, 300, GY, -1, { op: 0 }); svg.appendChild(te.outer);
    const ad = person(svg, { x: 470, y: GY, h: 165, op: 0, hair: true, f: -1 }); ad.face(tl, 0, 'neutral', .01);
    const bS = bubble(svg, 250, 110, 290, 56, 290, 196, { c: LIGHT, t: '这个游戏里，也能学到东西！', s: 20 }), okM = at_(OK(svg, 520, 150, 36), 520, 138), lM = L(svg, 560, 196, '也许能', SOFT, 20);
    const lr = litRoad(svg, 520, GY, 900, GY - 110, 3), bk = bookG(svg, 860, GY - 160, 40, 52, '#f3d38c');
    const gl = G0(svg, 920, GY - 160); mk('circle', { cx: 920, cy: GY - 168, r: 20, fill: 'rgba(120,180,220,.2)', stroke: '#9ccbe8', 'stroke-width': 2 }, gl); P(gl, `M900,${GY - 168} L940,${GY - 168} M920,${GY - 188} Q908,${GY - 168} 920,${GY - 148} M920,${GY - 188} Q932,${GY - 168} 920,${GY - 148} M920,${GY - 148} L920,${GY - 134} M906,${GY - 134} L934,${GY - 134}`, { c: '#9ccbe8', w: 1.6 });
    const qm = at_(QM(svg, 880, 110, 34), 880, 98), lS = L(svg, 700, 410, '同样的东西，有没有一条更稳妥的路？', GOLD, 20);
    on(tl, tv, tE - .4, .5); on(tl, sofa, tE - .4, .5); te.show(tl, tE - .3); on(tl, pad, tE - .2, .3); te.pose(tl, 0, 'sit', .01); te.pose(tl, .02, { a1: 60, e1: 80, a2: 50, e2: 86 }, .01); te.breathe(tl, tE, tSa + 6);
    ad.show(tl, tE - .2); ad.breathe(tl, tE, tSa + 6);
    // 有人会说
    POP(tl, bS, t0 + .1); te.talk(tl, t0 + .2, 1.6, 'talkh', 'happy');
    // 是的，也许能
    UNPOP(tl, bS, tMa - .2); ad.nod(tl, tMa, 2); popIn(tl, okM, tMa + .2, .4); SHOW(tl, lM, tMa + .3);
    // 有没有一条更稳妥的路
    on(tl, lr.road, tSa, .5); lr.lamps.forEach((g, i) => on(tl, g, tSa + .3 + i * .2, .4)); popIn(tl, bk, tSa + .9, .4); popIn(tl, gl, tSa + 1.1, .4); popIn(tl, qm, tSa + 1.4, .4); ad.pose(tl, tSa + .4, 'point', .5); SHOW(tl, lS, tSa + .6);
  };

  // ── 不是把书都烧掉：一堆书下面冒出火苗，一个大叉，火灭了；加尔文站在旁边，一道光照在书上：“真理不管出现在哪里，都是从神来的”
  A.burn21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCa = OPT(AT, s, 'calvin', t0 + 2.4), tTr = OPT(AT, s, 'truth', tCa + 1.6);
    ground(svg, 80, 920, GY, { a: .3 });
    const pile = mk('g', { opacity: 0 }, svg), BK = [[300, GY - 14, 90, 22, '#c9b48c'], [310, GY - 36, 80, 22, '#a8b8c8'], [296, GY - 58, 86, 22, '#c8a0a0'], [306, GY - 80, 70, 22, INKC]];
    BK.forEach(([x, y, w, h, c]) => { mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 3, fill: rgba(c, .22), stroke: c, 'stroke-width': 2 }, pile); });
    const lab = L(svg, 168, GY - 52, '不是基督徒写的书', SOFT, 18), fire = fireG(svg, 300, GY - 4, 6, 140, 70), xx = at_(X(svg, 300, GY - 40, 90), 300, GY - 70);
    const ca = person(svg, { x: 620, y: GY, h: 165, op: 0, hair: true, beard: true, f: -1 }); ca.face(tl, 0, 'neutral', .01);
    const lC = L(svg, 640, 120, '加尔文', SOFT, 22), lt = LT(svg, 460, 50, 30, 12), ray = P(svg, `M460,62 Q400,140 310,${GY - 96}`, { c: 'rgba(255,236,190,.6)', w: 7, op: 0 });
    const lT = L(svg, 520, 410, '真理不管出现在哪里，都是从神来的', GOLD, 22);
    on(tl, pile, tE - .4, .5); SHOW(tl, lab, tE - .2); ca.show(tl, tE - .3); ca.breathe(tl, tE, tTr + 6);
    // 把书都烧掉？
    on(tl, fire, t0 + .2, .5); flicker(tl, fire, t0 + .2, t0 + 1.6); popIn(tl, xx, t0 + 1, .5); tl.to(fire, { opacity: 0, duration: .5 }, t0 + 1.4); fadeOut(tl, xx, t0 + 2.2, .4);
    // 加尔文说
    SHOW(tl, lC, tCa); ca.talk(tl, tCa + .2, 1.4, 'talk', 'neutral'); ca.pose(tl, tCa + .2, 'point', .5);
    // 真理都是从神来的
    on(tl, lt, tTr - .2, .6); on(tl, ray, tTr + .1, .6); sparkle(tl, svg, 300, GY - 100, tTr + .5); SHOW(tl, lT, tTr + .3); ca.face(tl, tTr + .4, 'smile');
  };

  // ── 摩西在埃及学了一切的学问（金字塔、卷轴）；但以理和三个朋友在巴比伦王宫里读书，学得最好（金星）；王赐的酒肉端上来，他们摆手不吃，换成菜和水；地上画一条金线
  A.daniel21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDa = OPT(AT, s, 'daniel', t0 + 2.4), tLe = OPT(AT, s, 'learn', tDa + 2), tBe = OPT(AT, s, 'best', tLe + 1.6), tRf = OPT(AT, s, 'refuse', tBe + 2), tDf = OPT(AT, s, 'defile', tRf + 1.4), tLi = OPT(AT, s, 'line', tDf + 1.6);
    ground(svg, 40, 960, GY, { a: .3, c: SAND });
    // 摩西在埃及
    const S1 = mk('g', {}, svg), py = pyramidG(S1, 760, GY, 260, 170), mo = person(S1, { x: 420, y: GY, h: 150, op: 0, hair: true }); mo.face(tl, 0, 'neutral', .01);
    const sc = scrollG(S1, 500, GY - 110, 70, 46), lMo = L(S1, 420, 96, '摩西：学了埃及人一切的学问', SOFT, 20);
    // 但以理和三个朋友在巴比伦
    const S2 = mk('g', { opacity: 0 }, svg), wl = wallsG(S2, 820, GY, 240, 110);
    const fr = [180, 260, 340, 420].map((x, i) => { const p = person(S2, { x, y: GY, h: 140 + (i === 0 ? 8 : 0), op: 1, hair: true }); p.face(tl, 0, 'neutral', .01); return p; });
    const tabs = fr.map((p, i) => { const g = mk('g', { opacity: 0 }, S2), x = 200 + i * 80; mk('rect', { x: x - 12, y: GY - 120, width: 24, height: 30, rx: 3, fill: 'rgba(201,146,106,.3)', stroke: '#c9926a', 'stroke-width': 1.6 }, g); return g; });
    const stars = fr.map((p, i) => { const x = 180 + i * 80, e = mk('path', { d: `M${x},${GY - 186} l4,9 l10,1 l-8,6 l3,10 l-9,-5 l-9,5 l3,-10 l-8,-6 l10,-1 Z`, fill: '#ffd98a', opacity: 0 }, S2); e._o = `${x} ${GY - 180}`; return e; });
    const lDa = L(S2, 300, 96, '但以理和三个朋友 · 巴比伦', SOFT, 20), lBe = L(S2, 300, 130, '学得比谁都好', GOLD, 20);
    const sv = person(S2, { x: 760, y: GY, h: 150, op: 0, hair: true, f: -1 }); sv.face(tl, 0, 'smile', .01);
    const tray = mk('g', { opacity: 0 }, S2); P(tray, `M560,${GY - 96} L660,${GY - 96}`, { c: '#d8c8a8', w: 3 }); mk('ellipse', { cx: 590, cy: GY - 104, rx: 18, ry: 8, fill: rgba(MEAT, .6), stroke: MEAT, 'stroke-width': 1.6 }, tray);
    P(tray, `M630,${GY - 96} L626,${GY - 124} L646,${GY - 124} L642,${GY - 96} Z`, { c: '#c890a0', w: 2, fill: 'rgba(160,60,80,.45)' }); text(tray, 610, GY - 136, '王的酒和肉', { s: 16, c: '#e0b0b8' });
    const xT = at_(X(S2, 610, GY - 150, 48), 610, GY - 162);
    const veg = mk('g', { opacity: 0 }, S2); mk('path', { d: `M470,${GY - 98} Q495,${GY - 80} 520,${GY - 98} Z`, fill: 'rgba(143,191,138,.2)', stroke: VEG, 'stroke-width': 2 }, veg); [482, 495, 508].forEach(x => P(veg, `M${x},${GY - 98} q-4,-10 2,-16`, { c: VEG, w: 2 })); text(veg, 495, GY - 128, '菜和水', { s: 16, c: VEG });
    const line = P(svg, `M540,${GY + 6} L540,${GY - 210}`, { c: '#f3d38c', w: 3, dash: '8 6', op: 0 }), lL = L(svg, 300, 410, '学问可以学', LIGHT, 22), lR = L(svg, 760, 410, '心里要有一条线', GOLD, 22);
    on(tl, py, tE - .4, .6); mo.show(tl, tE - .3); mo.breathe(tl, tE, tDa + 1); popIn(tl, sc, t0 + .3, .5); SHOW(tl, lMo, t0 + .2); mo.pose(tl, t0 + .5, 'give', .5); mo.face(tl, t0 + .6, 'smile');
    // 但以理和他的三个朋友
    tl.to(S1, { opacity: 0, duration: .5 }, tDa - .3); on(tl, S2, tDa, .6); on(tl, wl, tDa, .6); SHOW(tl, lDa, tDa + .3); fr.forEach(p => p.breathe(tl, tDa, tLi + 6));
    // 在王宫里学巴比伦的文字和学问
    tabs.forEach((g, i) => on(tl, g, tLe + i * .15, .4)); fr.forEach((p, i) => p.pose(tl, tLe + i * .15, { a1: 60, e1: 80, a2: 50, e2: 86, head: 14 }, .4));
    // 学得比谁都好
    stars.forEach((e, i) => popIn(tl, e, tBe + i * .15, .4)); SHOW(tl, lBe, tBe + .2); fr.forEach((p, i) => p.face(tl, tBe + .3 + i * .1, 'smile'));
    // 王赐给他们的酒和肉，他们不肯吃
    sv.show(tl, tRf - .8); sv.breathe(tl, tRf, tLi + 6); on(tl, tray, tRf - .5, .4); sv.pose(tl, tRf - .5, 'give', .4); fr.forEach(p => p.pose(tl, tRf, 'stand', .3));
    fr[3].pose(tl, tRf + .2, { a1: 80, e1: 20 }, .4); fr[0].pose(tl, tRf + .3, { a1: 70, e1: 30 }, .4); fr.forEach((p, i) => p.face(tl, tRf + .2 + i * .1, 'neutral'));
    // 因为那会玷污他们
    popIn(tl, xT, tDf, .4); sv.face(tl, tDf + .3, 'worry'); on(tl, veg, tDf + .8, .4); fr.forEach((p, i) => p.face(tl, tDf + 1.1 + i * .1, 'smile'));
    // 学问可以学，心里要有一条线
    on(tl, line, tLi, .6); SHOW(tl, lL, tLi + .2); SHOW(tl, lR, tLi + .5);
  };

  // ── 替还在长大的孩子选一条稳妥的路：墙上的身高刻度，孩子一下下长高；大人牵着他，走上一条一盏盏灯亮起来的路
  A.choose21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGr = OPT(AT, s, 'grow', t0 + .6), tCh = OPT(AT, s, 'choose', tGr + 1.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const wall = growG(svg, 140, GY), kid = person(svg, { x: 190, y: GY, h: 70, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'smile', .01);
    const pa = person(svg, { x: 290, y: GY, h: 165, op: 0, hair: true, f: -1 }); pa.face(tl, 0, 'smile', .01);
    const lr = litRoad(svg, 330, GY, 900, GY - 120, 4), lt = LT(svg, 900, 120, 34, 12), lG = L(svg, 160, 110, '还在长大', SOFT, 20), lC = L(svg, 620, 410, '替他们选一条稳妥的路', GOLD, 22);
    on(tl, wall, tE - .4, .5); kid.show(tl, tE - .3); pa.show(tl, tE - .2); [kid, pa].forEach(p => p.breathe(tl, tE, tCh + 8)); on(tl, lt, tE - .2, .8);
    // 还在长大的孩子
    SHOW(tl, lG, tGr); [1.12, 1.24, 1.36].forEach((k, i) => tl.to(kid.st, { sc: k, duration: .35, onUpdate: kid.draw }, tGr + .2 + i * .45));
    // 选一条稳妥的路
    on(tl, lr.road, tCh - .2, .5); lr.lamps.forEach((g, i) => on(tl, g, tCh + i * .2, .4)); SHOW(tl, lC, tCh + .3);
    pa.turn(tl, tCh + .2, 1); pa.pose(tl, tCh + .3, { a1: 30, e1: 8 }, .4); pa.walk(tl, tCh + .7, 620, 3); kid.walk(tl, tCh + .7, 680, 3); tl.to([pa.outer, kid.outer], { y: -60, duration: 3, ease: 'sine.inOut' }, tCh + .7); kid.face(tl, tCh + 1, 'happy');
  };

  // ════════ 收尾 ════════
  // ── 三句话，三个小格子：一、雨里的人头上一道光，嘴边“讲不腻”；二、一滴蜜和一圈光裹着的手；三、四样本事飞向光，旁边一条有灯的路
  A.end21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tOn = OPT(AT, s, 'one', t0 + 1.4), tTw = OPT(AT, s, 'two', tOn + 6), tTh = OPT(AT, s, 'three', tTw + 6);
    const XS = [180, 500, 820], Y = 210, W = 290, H = 300, GY = 330;
    const pans = XS.map(x => window.FIG18H.panelG(svg, x, Y, W, H)), nums = ['一', '二', '三'].map((t, i) => L(svg, XS[i] - 118, Y - 120, t, GOLD, 26));
    // 一
    const P1 = mk('g', { opacity: 0 }, svg), m1 = person(P1, { x: 180, y: GY, h: 120, op: 1, hair: true }); m1.face(tl, 0, 'neutral', .01);
    const lt1 = LT(P1, 180, 100, 24, 10); gsap.set(lt1, { opacity: 1 }); const rn = rain(tl, P1, 90, 270, 110, 260, tOn + .3, Math.max(2.4, tTw - tOn), { n: 16 }); const l1 = L(P1, 180, 380, '受得了 · 讲不腻', LIGHT, 18);
    // 二
    const P2 = mk('g', { opacity: 0 }, svg), m2 = person(P2, { x: 480, y: GY, h: 120, op: 1, hair: true }); m2.face(tl, 0, 'smile', .01);
    m2.pose(tl, 0, { a1: 150, e1: 8, head: -10 }, .01); const [hx, hy] = m2.handAt(1); const r2 = glow(P2, hx, hy, 14, { a: .9, op: 1 }); const hn = mk('path', { d: `M560,140 Q570,154 560,164 Q550,154 560,140 Z`, fill: 'rgba(240,192,96,.8)', stroke: '#f0c060', 'stroke-width': 1.4 }, P2);
    const l2 = L(P2, 500, 380, '尝到更甜 · 神搀着手', LIGHT, 18);
    // 三
    const P3 = mk('g', { opacity: 0 }, svg), ic3 = [speakI(P3, 760, 150, .5), writeI(P3, 820, 150, .5), readI(P3, 880, 150, .55)], ab3 = countI(P3, 820, 210, .7);
    [...ic3, ab3].forEach(e => gsap.set(e, { opacity: 1 })); const rd = P(P3, `M700,${GY} Q820,${GY - 40} 940,${GY - 60}`, { c: SAND, w: 3 }); [760, 840, 910].forEach(x => { const yy = GY - 18 - (x - 700) * .16; P(P3, `M${x},${yy} L${x},${yy - 30}`, { c: STONE, w: 1.6 }); glow(P3, x, yy - 34, 12, { a: .8, op: 1 }); });
    const l3 = L(P3, 820, 380, '本事献给神 · 稳妥的路', LIGHT, 18);
    pans.forEach((p, i) => on(tl, p, tE - .4 + i * .1, .5));
    [[tOn, P1, nums[0]], [tTw, P2, nums[1]], [tTh, P3, nums[2]]].forEach(([t, g, n]) => { on(tl, g, t, .6); SHOW(tl, n, t + .1); });
    m1.breathe(tl, tOn, tTh + 8); m1.face(tl, tOn + 1.2, 'smile'); fadeOut(tl, rn, tTw + .1, .8); m2.breathe(tl, tTw, tTh + 8);
    tl.to(hn, { y: 30, opacity: 0, duration: 1.2 }, tTw + .8); sparkle(tl, P2, 520, 170, tTw + 1.8); tl.to(r2, { scale: 1.4, svgOrigin: `${hx} ${hy}`, duration: .5, yoyo: true, repeat: 1 }, tTw + 2.2);
    [l1, l2, l3].forEach((l, i) => SHOW(tl, l, [OPT(AT, s, 'oneL', tOn + .6), OPT(AT, s, 'twoL', tTw + .6), OPT(AT, s, 'threeL', tTh + .6)][i]));
  };

  // ── 留下的问题：一个人站在中间，身边一圈自己会的本事（锅、车、电脑、算盘、黑板、孩子）；一样样亮成金色，只剩一样还是灰的；问号；他把那一样捧起来，望向光
  A.ask21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSk = OPT(AT, s, 'skills', t0 + 1.4), tWh = OPT(AT, s, 'which', tSk + 1.6), tNo = OPT(AT, s, 'notyet', tWh + 1.4);
    ground(svg, 200, 800, GY, { a: .3 });
    const me = person(svg, { x: 500, y: GY, h: 165, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const pos = [[300, 300], [320, 170], [430, 90], [570, 90], [680, 170], [700, 300]];
    const ics = [potI(svg, ...pos[0], .8), carI(svg, ...pos[1], .7), laptopI(svg, ...pos[2], .7), countI(svg, ...pos[3], .8), (() => { const g = chalkG(svg, ...pos[4], ['1+1'], { w: 70, h: 44, s: 14 }); g._o = pos[4].join(' '); return g; })(), speakI(svg, ...pos[5], .7)];
    const rings = pos.map(([x, y]) => { const r = mk('circle', { cx: x, cy: y, r: 44, fill: 'none', stroke: DIMC, 'stroke-width': 2, opacity: 0 }, svg); return r; });
    const lt = LT(svg, 500, 20, 28, 12), qm = at_(QM(svg, 760, 260, 40), 760, 246), lQ = L(svg, 500, 410, '我会的本事里，哪一样还没有拿来服事神？', GOLD, 22);
    me.show(tl, tE - .3); me.breathe(tl, tE, tNo + 8); on(tl, lt, tE - .2, .7); me.pose(tl, t0 + .2, 'think', .6);
    // 我会的那些本事
    ics.forEach((e, i) => { popIn(tl, e, tSk + i * .2, .4); tl.to(rings[i], { opacity: 1, duration: .3 }, tSk + i * .2); });
    // 一样样亮成金色，只剩一样
    [0, 1, 2, 3, 4].forEach((i, k) => tl.to(rings[i], { attr: { stroke: '#f3d38c' }, duration: .3 }, tWh + k * .25)); tl.to(ics[5], { opacity: .5, duration: .4 }, tWh + .4);
    // 还没有拿来服事神
    popIn(tl, qm, tNo, .4); me.face(tl, tNo + .2, 'worry'); me.turn(tl, tNo + .3, 1); SHOW(tl, lQ, tNo + .4);
    tl.to(ics[5], { opacity: 1, duration: .4 }, tNo + 1.6); const [sx, sy] = pos[5], ry = P(svg, `M500,36 L${sx},${sy - 46}`, { c: 'rgba(255,236,190,.55)', w: 4, op: 0 }); on(tl, ry, tNo + 1.9, .5); tl.to(ry, { opacity: 0, duration: .8 }, tNo + 3.4); tl.to(rings[5], { attr: { stroke: '#f3d38c' }, duration: .4 }, tNo + 2.3); sparkle(tl, svg, sx, sy, tNo + 2.4); me.pose(tl, tNo + 1.6, 'up', .6); me.face(tl, tNo + 2.4, 'smile'); fadeOut(tl, qm, tNo + 1.6, .3);
  };

  // ── 下一讲：习俗的洪流里，一群孩子被水冲着走；水上漂着写着“神话”的书（不画神像）；一个孩子拿着书说“书上的神明也这样”；一只精致的金杯（文字），里面是迷人的酒
  A.next21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTo = OPT(AT, s, 'torrent', t0 + 1.4), tMy = OPT(AT, s, 'myths', tTo + 2), tEx = OPT(AT, s, 'excuse', tMy + 2.4), tWd = OPT(AT, s, 'words', tEx + 1.8), tWi = OPT(AT, s, 'wine', tWd + 1.6);
    const sea = seaG(svg, 20, 980, GY, 3, SEA), lab = L(svg, 500, 60, '第十六章 · 人世间习俗的洪流真可怕', GOLD, 24);
    const cid = 'nx' + svg._uid, cp = mk('clipPath', { id: cid }, svg.querySelector('defs')); mk('rect', { x: 0, y: -400, width: 1000, height: GY + 404 }, cp); const kg = mk('g', { 'clip-path': `url(#${cid})` }, svg);
    const kids = [160, 300, 440].map((x, i) => { const p = person(kg, { x, y: GY + 30, h: 70, op: 0, kind: 'child', hair: true }); p.face(tl, 0, 'worry', .01); return p; });
    const books = [0, 1, 2].map(i => { const x = 120 + i * 220, y = GY + 30, g = G0(svg, x, y); mk('rect', { x: x - 26, y: y - 16, width: 52, height: 32, rx: 3, fill: 'rgba(160,120,160,.25)', stroke: '#b89ac8', 'stroke-width': 2 }, g); text(g, x, y + 6, '神话', { s: 14, c: '#e0c8f0' }); return g; });
    const bE = bubble(svg, 330, 150, 230, 52, 310, 230, { c: BADL, t: '书上的神明也这样…', s: 18 }), lE = L(svg, 300, 108, '犯罪就有了借口', BADL, 20);
    const cup = G0(svg, 800, 200); P(cup, 'M770,160 L830,160 Q828,206 800,214 Q772,206 770,160 Z M800,214 L800,246 M780,250 L820,250', { c: '#f3d38c', w: 2.6, fill: rgba(GOLD, .16) });
    const wine = mk('path', { d: 'M774,170 L826,170 Q823,204 800,210 Q777,204 774,170 Z', fill: 'rgba(150,40,70,.75)', opacity: 0 }, svg);
    const lW = L(svg, 800, 120, '精致的文字', GOLD, 20), lV = L(svg, 800, 290, '里面装的“迷人的酒”', BADL, 20);
    on(tl, sea.g, tE - .4, .6); bob(tl, sea.ws, tE, tWi + 6, 6); SHOW(tl, lab, tE - .2);
    // 习俗的洪流
    kids.forEach((p, i) => { p.show(tl, tTo - .2 + i * .15); p.pose(tl, tTo + i * .15, 'up', .4); tl.to(p.outer, { x: 120, duration: 4, ease: 'sine.in' }, tTo + i * .15); tl.to(p.outer, { y: 6, duration: .5, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tTo + i * .15); });
    // 那些神话
    books.forEach((g, i) => { popIn(tl, g, tMy + i * .2, .4); tl.to(g, { x: 90, duration: 3, ease: 'none' }, tMy + .4 + i * .2); });
    // 就有了借口
    POP(tl, bE, tEx); SHOW(tl, lE, tEx + .3);
    // 有罪的不是精致的文字
    UNPOP(tl, bE, tWd - .2); fadeOut(tl, lE, tWd - .2, .3); popIn(tl, cup, tWd, .5); SHOW(tl, lW, tWd + .2);
    // 是装在里面的“迷人的酒”
    tl.to(wine, { opacity: 1, duration: .6 }, tWi); SHOW(tl, lV, tWi + .3);
  };
  window.FIG23CH = { G0, speakI, writeI, countI, readI, potI, carI, laptopI, padI, gemI, lampstandI, woodI, pillB, sickbedG, tileG, growG, litRoad, offerTo };
})();
