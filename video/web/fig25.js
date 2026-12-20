// 第二十三讲（卷一第十六章下 · 迷人的酒）里每一个例子的火柴人动画（一）：开头、通读后的两层、第九句到第十一句——
// 上一次、今天的问题、两层意思、往地狱里流的河、父亲把孩子推进激流、缠脚、出人头地、今天的学费、大磨石、广场上的学校、
// 香烟广告（医生担保）、窄门、奥古斯丁在米兰、浪喊广告词、今天的浪声、代价、商场里的喇叭。
// 规矩同 fig24.js：神（包括耶稣、圣灵）只画成光，十字架只画空的十字架；神话里的神不画（优庇特只画成一道雷、牌子上的字），
// 墙上那幅画只画画框、一座塔、一道雷和金色的雨点，不画人；历史上的人和比方里的人照常画成人；字都等说到的时候才出来。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, sparkle, rgba, base, OPT, chair, desk } = window.FIG;
  const { X, QM, heartG } = window.FIG13H;
  const { tEnter, P, on, crowdG, schoolG } = window.FIG16H;
  const { scrollG, openBookG, coinG, popIn, podiumG } = window.FIG17H;
  const { seaG, bob, panelG, at_ } = window.FIG18H;
  const { L, BADL, LIGHT, SOFT, GREEN, WOOD, STONE } = window.FIG20H;
  const { LT } = window.FIG21H;
  const { tagG } = window.FIG23BH;
  const { G0 } = window.FIG23CH;
  const { swimmer, riverG, signG } = window.FIG24H;
  const { boltP, bang, HEARTC, BOLTC, REDC } = window.FIG24BH;
  const A = window.ANIMS;
  const WINE = 'rgba(140,20,44,.85)', HELL = '#b06060', WINEC = '#e08090', COAT = '#eef2f6';

  // ── 这一讲新画的小东西（fig25b.js、fig25c.js 也用：window.FIG25H）──
  // 一只精致的金杯（中心 (x, y)）：g.wine 是杯里的酒（先藏着）；o.plain 不要花纹；o.fill 酒的颜色
  const gobletG = (par, x, y, s = 1, o = {}) => { const g = mk('g', { opacity: 0 }, par);
    const wine = mk('path', { d: `M${x - 44 * s},${y - 50 * s} Q${x},${y - 56 * s} ${x + 44 * s},${y - 50 * s} Q${x + 40 * s},${y + 6 * s} ${x},${y + 10 * s} Q${x - 40 * s},${y + 6 * s} ${x - 44 * s},${y - 50 * s} Z`, fill: o.fill || WINE, opacity: 0 }, g);
    P(g, `M${x - 52 * s},${y - 70 * s} Q${x - 50 * s},${y + 14 * s} ${x},${y + 16 * s} Q${x + 50 * s},${y + 14 * s} ${x + 52 * s},${y - 70 * s} M${x},${y + 16 * s} L${x},${y + 60 * s} M${x - 36 * s},${y + 66 * s} Q${x},${y + 54 * s} ${x + 36 * s},${y + 66 * s} Z`, { c: o.c || GOLD, w: 3 });
    if (!o.plain) { P(g, `M${x - 48 * s},${y - 62 * s} q${12 * s},${-10 * s} ${24 * s},0 t${24 * s},0 t${24 * s},0 t${24 * s},0`, { c: '#f3d38c', w: 1.6 }); [-26, 0, 26].forEach(dx => mk('circle', { cx: x + dx * s, cy: y - 22 * s, r: 4 * s, fill: '#ffe2a0' }, g)); }
    g.wine = wine; g.bot = `${x} ${y + 10 * s}`; g._o = `${x} ${y}`; return g; };
  // 书卷上写着字（中心 (x, y)）
  const scrollT = (par, x, y, t, o = {}) => { const g = G0(par, x, y), n = [...t].length, sz = o.s || 20, w = o.w || Math.max(110, n * sz + 44), h = o.h || 56;
    gsap.set(scrollG(g, x, y, w, h), { opacity: 1 }); mk('rect', { x: x - (n * sz + 16) / 2, y: y - sz * .78, width: n * sz + 16, height: sz * 1.56, rx: 4, fill: 'rgba(14,13,16,.86)' }, g);
    text(g, x, y + sz * .36, t, { s: sz, c: o.c || LIGHT }); return g; };
  // 字牌（中心 (x, y)），颜色 c
  const cardT = (par, x, y, t, c = REDC, s = 28) => { const g = G0(par, x, y), n = [...t].length, w = n * s + 34, h = s + 28;
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 6, fill: 'rgba(20,16,20,.85)', stroke: c, 'stroke-width': 2.4 }, g); text(g, x, y + s * .36, t, { s, c }); return g; };
  // 红色的印章（中心 (x, y)）
  const sealG = (par, x, y, t, s = 1, c = '#e07060') => { const g = G0(par, x, y), n = [...t].length, w = (n * 30 + 28) * s, h = 54 * s;
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 7, fill: 'rgba(170,40,30,.3)', stroke: c, 'stroke-width': 3.4 }, g);
    mk('rect', { x: x - w / 2 + 5, y: y - h / 2 + 5, width: w - 10, height: h - 10, rx: 4, fill: 'none', stroke: c, 'stroke-width': 1.2 }, g); text(g, x, y + 11 * s, t, { s: 30 * s, c }); return g; };
  // 广场边上的廊子（柱子 + 横梁 + 三角山墙）
  const porchG = (par, x0, x1, top, gy, n = 5) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x0 - 16},${top} L${(x0 + x1) / 2},${top - 46} L${x1 + 16},${top} Z`, fill: 'rgba(200,190,170,.1)', stroke: STONE, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x0 - 16},${top} L${x1 + 16},${top} M${x0 - 10},${top + 12} L${x1 + 10},${top + 12} M${x0 - 24},${gy} L${x1 + 24},${gy}`, { c: STONE, w: 2.4 });
    for (let i = 0; i < n; i++) { const x = x0 + i * (x1 - x0) / (n - 1); P(g, `M${x - 7},${top + 12} L${x - 7},${gy - 6} M${x + 7},${top + 12} L${x + 7},${gy - 6} M${x - 12},${top + 14} L${x + 12},${top + 14} M${x - 12},${gy - 6} L${x + 12},${gy - 6}`, { c: STONE, w: 2 }); }
    return g; };
  // 大磨石（中心 (x, y)，半径 r）
  const millG = (par, x, y, r = 40) => { const g = G0(par, x, y);
    mk('circle', { cx: x, cy: y, r, fill: 'rgba(150,140,130,.45)', stroke: '#c0b8ac', 'stroke-width': 3 }, g); mk('circle', { cx: x, cy: y, r: r * .22, fill: 'rgba(14,13,16,.95)', stroke: '#c0b8ac', 'stroke-width': 2 }, g);
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; P(g, `M${(x + Math.cos(a) * r * .34).toFixed(1)},${(y + Math.sin(a) * r * .34).toFixed(1)} L${(x + Math.cos(a + .3) * r * .9).toFixed(1)},${(y + Math.sin(a + .3) * r * .9).toFixed(1)}`, { c: 'rgba(192,184,172,.6)', w: 1.4 }); }
    return g; };
  // 天平：柱顶 (x, y)，臂长 w，底座在 gy；返回 { g, beam, pl, pr, tilt(tl, t, deg, d) }（deg < 0：左边往下）
  const scaleG = (par, x, y, w = 140, gy = 380) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x},${y} L${x},${gy} M${x - 54},${gy} L${x + 54},${gy}`, { c: WOOD, w: 4 }); mk('circle', { cx: x, cy: y, r: 6, fill: GOLD }, g);
    const beam = P(g, `M${x - w},${y} L${x + w},${y}`, { c: GOLD, w: 4 });
    const pan = px => { const p = mk('g', {}, g); P(p, `M${px},${y} L${px - 42},${y + 72} M${px},${y} L${px + 42},${y + 72}`, { c: 'rgba(226,189,118,.6)', w: 1.5 });
      mk('path', { d: `M${px - 50},${y + 72} Q${px},${y + 98} ${px + 50},${y + 72} Z`, fill: 'rgba(226,189,118,.18)', stroke: GOLD, 'stroke-width': 2.4 }, p); return p; };
    const pl = pan(x - w), pr = pan(x + w);
    const tilt = (tl, t, deg, d = .9) => { const dy = w * Math.sin(deg * Math.PI / 180); tl.to(beam, { rotation: deg, svgOrigin: `${x} ${y}`, duration: d, ease: 'power2.inOut' }, t);
      tl.to(pl, { y: -dy, duration: d, ease: 'power2.inOut' }, t); tl.to(pr, { y: dy, duration: d, ease: 'power2.inOut' }, t); };
    return { g, beam, pl, pr, tilt }; };
  // 一块大岩石（底边中心 (x, gy)）
  const rockG = (par, x, gy, w = 170, h = 120) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - w / 2},${gy} L${x - w * .42},${gy - h * .6} L${x - w * .2},${gy - h} L${x + w * .1},${gy - h * .92} L${x + w * .36},${gy - h * .62} L${x + w / 2},${gy} Z`, fill: 'rgba(120,110,100,.5)', stroke: '#a89c8c', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x - w * .2},${gy - h} L${x - w * .1},${gy - h * .5} L${x + w * .2},${gy - h * .3}`, { c: 'rgba(168,156,140,.6)', w: 1.6 }); return g; };
  // 浪花（中心 (x, y)）
  const splashG = (par, x, y, s = 1, c = '#cfe2f2') => { const g = G0(par, x, y);
    for (let k = -3; k <= 3; k++) { const a = -Math.PI / 2 + k * .34; P(g, `M${(x + Math.cos(a) * 14 * s).toFixed(1)},${(y + Math.sin(a) * 14 * s).toFixed(1)} L${(x + Math.cos(a) * 48 * s).toFixed(1)},${(y + Math.sin(a) * 48 * s).toFixed(1)}`, { c, w: 2.4 }); }
    [[-34, -40], [28, -50], [-8, -64], [44, -30], [-48, -20]].forEach(([dx, dy]) => mk('circle', { cx: x + dx * s, cy: y + dy * s, r: 3.4 * s, fill: c }, g)); return g; };
  // 喇叭（嘴在 (x, y)，f = 1 朝右）
  const hornG = (par, x, y, f = 1, c = '#e8c07a') => { const g = G0(par, x, y);
    mk('path', { d: `M${x},${y - 8} L${x + 14 * f},${y - 8} L${x + 40 * f},${y - 24} L${x + 40 * f},${y + 24} L${x + 14 * f},${y + 8} L${x},${y + 8} Z`, fill: rgba(c, .2), stroke: c, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
    [0, 1, 2].forEach(i => P(g, `M${x + (50 + i * 12) * f},${y - 14 - i * 6} Q${x + (58 + i * 12) * f},${y} ${x + (50 + i * 12) * f},${y + 14 + i * 6}`, { c, w: 2 })); return g; };
  // 店面（底边中心 (x, gy)，招牌上写 t）
  const shopG = (par, x, gy, w, h, t, c = SOFT) => { const g = mk('g', { opacity: 0 }, par), n = [...t].length, sz = Math.min(20, (w - 18) / n);
    mk('rect', { x: x - w / 2, y: gy - h, width: w, height: h, rx: 3, fill: 'rgba(30,28,36,.6)', stroke: c, 'stroke-width': 2.2 }, g);
    mk('rect', { x: x - w * .2, y: gy - h * .52, width: w * .4, height: h * .52, fill: 'rgba(14,13,16,.75)', stroke: c, 'stroke-width': 1.8 }, g);
    mk('rect', { x: x - w / 2 + 6, y: gy - h + 8, width: w - 12, height: sz + 14, rx: 3, fill: 'rgba(110,30,26,.85)', stroke: GOLD, 'stroke-width': 1.6 }, g); g._t = text(g, x, gy - h + 15 + sz * .86, t, { s: sz, c: '#ffe2a0' }); return g; };
  // 台阶（左下角 (x0, gy)，n 级）
  const stairsG = (par, x0, gy, n = 5, sw = 44, sh = 30, c = SOFT) => { let d = `M${x0},${gy}`; for (let i = 0; i < n; i++) d += ` l0,${-sh} l${sw},0`; const g = mk('g', { opacity: 0 }, par); P(g, d + ` l0,${n * sh}`, { c, w: 2.6 }); return g; };
  // 地球（中心 (x, y)）
  const globeG = (par, x, y, r = 34) => { const g = G0(par, x, y);
    mk('circle', { cx: x, cy: y, r, fill: 'rgba(120,170,210,.25)', stroke: '#9fc6e8', 'stroke-width': 2.4 }, g);
    P(g, `M${x - r},${y} L${x + r},${y} M${x},${y - r} Q${x - r * .8},${y} ${x},${y + r} M${x},${y - r} Q${x + r * .8},${y} ${x},${y + r} M${x - r * .86},${y - r * .5} Q${x},${y - r * .35} ${x + r * .86},${y - r * .5} M${x - r * .86},${y + r * .5} Q${x},${y + r * .35} ${x + r * .86},${y + r * .5}`, { c: 'rgba(159,198,232,.7)', w: 1.4 });
    P(g, `M${x - r * .5},${y - r * .3} q${r * .2},${-r * .3} ${r * .4},${-r * .1} q${r * .1},${r * .3} ${-r * .1},${r * .5} Z M${x + r * .2},${y + r * .1} q${r * .3},${-r * .1} ${r * .4},${r * .2} q${-r * .1},${r * .3} ${-r * .35},${r * .2} Z`, { c: '#9fd39a', w: 1.6, fill: 'rgba(159,211,154,.35)' }); return g; };
  // 往右下落进黑暗的深渊（右端）：x0..x1 的一片暗红
  const abyssG = (par, x0, x1, y0, y1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x0},${y0} Q${(x0 + x1) / 2},${y0 - 10} ${x1},${y0 - 30} L${x1},${y1} L${x0 + 40},${y1} Z`, fill: 'rgba(40,8,10,.85)', stroke: '#8a3a3a', 'stroke-width': 2 }, g);
    [0, 1, 2, 3].forEach(i => P(g, `M${x0 + 50 + i * (x1 - x0 - 70) / 3},${y1 - 4} q-8,-20 4,-34 q-2,14 8,22`, { c: 'rgba(224,110,80,.55)', w: 2 })); return g; };
  window.FIG25H = { gobletG, scrollT, cardT, sealG, porchG, millG, scaleG, rockG, splashG, hornG, shopG, stairsG, globeG, abyssG, WINE, HELL, WINEC, COAT };

  // ════════ 开头 ════════
  // ── 上一次（第十六章的前八句）：三格——①一条往右流的洪流（习俗的洪流）；②打开的课本，上面一道雷（只画雷，不画神），旁边一个人身上冒出“借口”；
  //    ③荷马的书卷，下面一张红色的“罪恶”牌子褪成灰色（不再成为罪恶）
  A.recap23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s), PY = 330;
    const t0 = AT(s.at), tCr = OPT(AT, s, 'cry', t0 + 1.4), tBk = OPT(AT, s, 'book', tCr + 2), tTh = OPT(AT, s, 'thunder', tBk + 1.6), tEx = OPT(AT, s, 'excuse', tTh + 2), tHo = OPT(AT, s, 'homer', tEx + 2), tSi = OPT(AT, s, 'sin', tHo + 2.2), tZ = tSi + 8;
    const XS = [170, 500, 830], pans = XS.map(x => panelG(svg, x, 216, 300, 300)), lT = L(svg, 500, 40, '上一次 · 第十六章的前八句', GOLD, 22);
    const rv = riverG(svg, 40, 300, 250, 3), l1 = L(svg, 170, 130, '习俗的洪流', LIGHT, 22);
    const bk = openBookG(svg, 460, 250, 1.6), bt = boltP(svg, 470, 140, 1.5, BOLTC, 3.4), l2 = L(svg, 460, 310, '课本', LIGHT, 18);
    const pp = person(svg, { x: 600, y: PY, h: 110, op: 0, hair: true }); pp.face(tl, 0, 'neutral', .01); const tg = tagG(svg, 590, 156, '借口', BADL);
    const hm = scrollT(svg, 830, 130, '荷马', { s: 20 }), sn = cardT(svg, 830, 240, '罪恶', REDC, 30), sg = cardT(svg, 830, 240, '罪恶', '#8a8478', 30), l3 = L(svg, 830, 320, '不再成为罪恶', SOFT, 18);
    pans.forEach((p, i) => on(tl, p, tE - .4 + i * .1, .5)); SHOW(tl, lT, t0 + .2); on(tl, rv.g, tE - .2, .5); rv.flow(tl, tE, tZ); popIn(tl, bk, tE, .5);
    // 奥古斯丁喊：“人世间习俗的洪流真可怕！”
    SHOW(tl, l1, tCr); tl.to(rv.ws, { y: -8, duration: .45, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tCr + .2);
    // 当时的课本里，众神之王优庇特又打雷、又犯奸淫
    SHOW(tl, l2, tBk); on(tl, bt, tTh, .2); tl.to(bt, { opacity: .3, duration: .12, yoyo: true, repeat: 3 }, tTh + .25); sparkle(tl, svg, 470, 170, tTh + .1, { r: 22, c: '#ffe9b0' });
    // 人犯罪的时候，就有了借口
    pp.show(tl, tEx - .5); pp.breathe(tl, tEx, tZ); popIn(tl, tg, tEx, .45); pp.face(tl, tEx + .3, 'grin'); pp.pose(tl, tEx + .3, 'shrug', .5);
    // 荷马把神写成无恶不作的人
    popIn(tl, hm, tHo, .5);
    // 使罪恶不再成为罪恶
    tl.set(sg, { opacity: 0 }, 0); popIn(tl, sn, tSi + .3, .4); tl.to(sn, { opacity: 0, duration: 1.2 }, tSi + 1.0); tl.to(sg, { opacity: .8, duration: 1.2 }, tSi + 1.0); SHOW(tl, l3, tSi + .85);
  };

  // ── 今天的问题：右边一条暗红的洪流；先是“这股洪流有多可怕？”；然后岸上一个孩子，身后出现一个看不清的大人（灰影）——“是谁？”；
  //    大人一推，孩子掉进激流里
  A.today23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 300, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSc = OPT(AT, s, 'scary', t0 + 1), tWh = OPT(AT, s, 'who', tSc + 3), tPu = OPT(AT, s, 'push', tWh + 1), tZ = tPu + 8;
    ground(svg, 40, 520, GY, { a: .3 });
    const rv = riverG(svg, 500, 980, GY + 22, 4, HELL), rvF = mk('rect', { x: 500, y: GY + 14, width: 480, height: 86, fill: 'rgba(90,20,20,.35)', opacity: 0 }, svg);
    const l1 = L(svg, 740, 110, '这股洪流有多可怕？', LIGHT, 24);
    const kd = person(svg, { x: 440, y: GY, h: 80, op: 0, kind: 'child', hair: true }); kd.face(tl, 0, 'neutral', .01);
    const sh = person(svg, { x: 330, y: GY, h: 150, op: 0, c: '#7a6f8a' }); sh.face(tl, 0, 'blank', .01);
    const qm = at_(QM(svg, 250, 150, 80, GOLD), 250, 126), l2 = L(svg, 250, 70, '是谁？', GOLD, 28);
    const sw = swimmer(svg, 600, GY + 34, 80, { kind: 'child' });
    on(tl, [rv.g, rvF], tE - .4, .6); rv.flow(tl, tE, tZ); kd.show(tl, tE - .2); kd.breathe(tl, tE, tPu);
    // 上一次，他问的是：这股洪流有多可怕？
    SHOW(tl, l1, tSc); tl.to(rv.ws, { y: -7, duration: .45, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tSc + .2); kd.face(tl, tSc + .5, 'worry');
    // 今天他问的是：是谁，
    sh.show(tl, tWh - .4, 1); POP(tl, qm, tWh); SHOW(tl, l2, tWh + .1);
    // 把孩子丢进这股洪流里去的？
    sh.pose(tl, tPu, 'reach', .35); kd.face(tl, tPu, 'wow'); kd.to(tl, tPu + .2, .45, { x: 540, y: GY + 26 }, 'power2.in'); kd.fade(tl, tPu + .45, 0, .2);
    sw.p.show(tl, tPu + .6, .3); sw.p.face(tl, tPu + .6, 'cry', .1); sw.p.pose(tl, tPu + .6, 'up', .4); sw.p.to(tl, tPu + 1, Math.max(1, tZ - tPu - 1), { x: 820 }, 'none');
  };

  // ── 两层意思 + 最后一句：三格——①大人交了学费，把孩子往暗红的河里送，盖上“大事”的章；②一只金杯：杯子没有罪（不打叉），杯里的酒打叉；
  //    ③奥古斯丁转过身，面向右上方的光，手按在胸口：就是我自己
  A.layers23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s), PY = 330;
    const t0 = AT(s.at), tWh = OPT(AT, s, 'who', t0 + 2), tAd = OPT(AT, s, 'adults', tWh + 2.2), tFe = OPT(AT, s, 'fee', tAd + .8), tBg = OPT(AT, s, 'big', tFe + 1), tSp = OPT(AT, s, 'split', tBg + 1.6),
      tCu = OPT(AT, s, 'cup', tSp + 1.8), tWi = OPT(AT, s, 'wine', tCu + 1.2), tTu = OPT(AT, s, 'turn', tWi + 1.6), tMe = OPT(AT, s, 'me', tTu + 2), tZ = tMe + 8;
    const XS = [170, 500, 830], pans = XS.map(x => panelG(svg, x, 216, 300, 300));
    const h1 = L(svg, 170, 96, '前一层', GOLD, 22), h2 = L(svg, 500, 96, '后一层', GOLD, 22), h3 = L(svg, 830, 96, '最后一句', GOLD, 22);
    const rv = riverG(svg, 30, 310, PY + 20, 2, HELL);
    const da = person(svg, { x: 110, y: PY, h: 120, op: 0, hair: true }), kd = person(svg, { x: 180, y: PY, h: 70, op: 0, kind: 'child', hair: true }); [da, kd].forEach(p => p.face(tl, 0, 'neutral', .01));
    const cs = [0, 1, 2].map(i => coinG(svg, 150 + i * 7, PY - 100 - i * 8, 8)), sl = sealG(svg, 236, 160, '大事', .8), lA = L(svg, 110, 150, '大人', LIGHT, 18);
    const gb = gobletG(svg, 500, 232, 1.1), ok = L(svg, 420, 340, '杯子', LIGHT, 18), bad = L(svg, 586, 340, '酒', WINEC, 20), xx = at_(X(svg, 586, 212, 40), 586, 200);
    const lt = LT(svg, 920, 150, 30, 12), au = person(svg, { x: 790, y: PY, h: 130, op: 0, hair: true, beard: true, f: -1 }); au.face(tl, 0, 'neutral', .01); const l3 = L(svg, 820, 372, '就是我自己', LIGHT, 18);
    pans.forEach((p, i) => on(tl, p, tE - .4 + i * .1, .5)); on(tl, rv.g, tE - .2, .5); bob(tl, rv.ws, tE, tZ, 4); da.show(tl, tE); kd.show(tl, tE + .1); da.breathe(tl, tE, tZ); kd.breathe(tl, tE, tZ);
    popIn(tl, gb, tE + .1, .5); au.show(tl, tE + .2); au.breathe(tl, tE, tZ);
    // 前一层，他问：是谁把孩子丢进这河里？是大人，还交了学费，还当成一件大事来办
    SHOW(tl, h1, tWh); kd.face(tl, tWh + .3, 'worry'); SHOW(tl, lA, tAd); da.to(tl, tAd + .1, .4, { head: -8 });
    da.pose(tl, tFe, 'give', .4); cs.forEach((c, i) => { on(tl, c, tFe + i * .12, .2); tl.to(c, { x: 60, y: 70, opacity: 0, duration: .7, ease: 'power1.in' }, tFe + .4 + i * .12); });
    popIn(tl, sl, tBg + 1.3, .45); tl.to(sl, { rotation: -8, svgOrigin: '236 160', duration: .3 }, tBg + 1.4); kd.to(tl, tBg + .5, .6, { x: 240 }, 'power1.inOut');
    // 后一层，他是把两样东西分开：有罪的不是杯子，是杯子里的酒
    SHOW(tl, h2, tSp); SHOW(tl, ok, tCu); sparkle(tl, svg, 500, 190, tCu + .2, { r: 26, c: '#ffe9b0' });
    on(tl, gb.wine, tWi, .7); SHOW(tl, bad, tWi + .2); POP(tl, xx, tWi + .5);
    // 最后一句，他转过来对神说：当年喝得最起劲的，就是我自己
    SHOW(tl, h3, tTu); on(tl, lt, tTu, .8); au.turn(tl, tTu + .3, 1); au.to(tl, tTu + .6, .5, { head: -10 });
    au.pose(tl, tMe, 'stand', .5, { a1: 34, e1: 118, head: 12 }); au.face(tl, tMe + .2, 'sad'); SHOW(tl, l3, tMe + .4);
  };

  // ════════ 第九句 · 地狱的河流 ════════
  // ── 往地狱里流的河：一条河从左往右流，右端落进一片暗红的深渊；几个小小的人头被冲着往右漂；
  //    然后左岸一个孩子——“自己掉下去”打叉；一个大人拿着钱袋从后面伸手
  A.hellriver23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 250, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHe = OPT(AT, s, 'hell', t0 + .4), tSw = OPT(AT, s, 'sweep', tHe + 2.6), tPa = OPT(AT, s, 'pain', tSw + 2.4), tNs = OPT(AT, s, 'notself', tPa + 1.4), tAd = OPT(AT, s, 'adult', tNs + 1.6), tZ = tAd + 8;
    ground(svg, 30, 330, GY, { a: .3 });
    const rv = riverG(svg, 300, 800, GY + 40, 4), ab = abyssG(svg, 790, 990, GY + 20, 400), lH = L(svg, 600, 120, '往地狱里流的河', BADL, 24);
    const heads = [0, 1, 2].map(i => swimmer(svg, 360 + i * 120, GY + 52, 60 + (i % 2) * 14, { kind: i === 1 ? 'child' : undefined }));
    const kd = person(svg, { x: 200, y: GY, h: 80, op: 0, kind: 'child', hair: true }); kd.face(tl, 0, 'neutral', .01);
    const fl = cardT(svg, 340, 110, '自己掉下去', SOFT, 18), fx = at_(X(svg, 340, 124, 52), 340, 106), da = person(svg, { x: 110, y: GY, h: 150, op: 0, hair: true }); da.face(tl, 0, 'neutral', .01);
    const bag = mk('g', { opacity: 0 }, da.root); mk('path', { d: 'M-20,-6 Q-26,26 0,28 Q26,26 20,-6 Q12,-14 0,-11 Q-12,-14 -20,-6 Z', fill: rgba(GOLD, .35), stroke: GOLD, 'stroke-width': 2.2 }, bag); text(bag, 0, 18, '学费', { s: 13, c: '#ffe2a0' });
    const lA = L(svg, 160, 330, '大人带着学费', LIGHT, 20), sw = swimmer(svg, 330, GY + 52, 70, { kind: 'child' });
    on(tl, rv.g, tE - .4, .6); rv.flow(tl, tE, tZ); kd.show(tl, tE - .2); kd.breathe(tl, tE, tZ);
    // 地狱的河流，就是一条往地狱里流的河
    on(tl, ab, tHe, .8); SHOW(tl, lH, tHe + .2);
    // 这股习俗的洪流，最终就是把人冲到地狱里去的
    heads.forEach((h, i) => { h.p.show(tl, tSw - .2 + i * .25, .4); h.p.face(tl, tSw + i * .25, 'worry', .1); h.p.pose(tl, tSw + i * .25, 'up', .4); h.p.to(tl, tSw + .3 + i * .25, 3.2 - i * .4, { x: 880 }, 'power1.in'); h.p.fade(tl, tSw + 2.9, 0, .5); });
    // 他叫得最痛心的是：孩子不是自己掉下去的
    kd.face(tl, tPa + .3, 'sad'); popIn(tl, fl, tNs - .2, .4); POP(tl, fx, tNs + .4);
    // 是大人带着学费，亲手把孩子丢进去的
    tl.to([fl, fx], { opacity: 0, duration: .4 }, tAd - .2); da.show(tl, tAd - .3, .8); da.breathe(tl, tAd, tZ); da.hold(bag, 2, 0, 0); on(tl, bag, tAd, .3); SHOW(tl, lA, tAd + .2);
    da.pose(tl, tAd + .9, 'reach', .4); kd.face(tl, tAd + 1, 'wow'); kd.to(tl, tAd + 1.1, .6, { x: 300, y: GY + 30 }, 'power2.in'); kd.fade(tl, tAd + 1.6, 0, .3);
    sw.p.show(tl, tAd + 1.7, .3); sw.p.face(tl, tAd + 1.7, 'cry', .1); sw.p.pose(tl, tAd + 1.8, 'up', .4); sw.p.to(tl, tAd + 2, Math.max(1, tZ - tAd - 2), { x: 700 }, 'none');
  };

  // ── 一个父亲牵着孩子走到河边，先把钱交给岸上坐在桌子后面的人（桌上一块“学费”的牌子），然后把孩子推进激流里，
  //    还很满意：头上冒出“这下我的儿子有前途了”
  A.father23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDa = OPT(AT, s, 'dad', t0 + 1.4), tWa = OPT(AT, s, 'walk', tDa + .8), tPa = OPT(AT, s, 'pay', tWa + 2.2), tPu = OPT(AT, s, 'push', tPa + 1.6), tHa = OPT(AT, s, 'happy', tPu + 1.8), tFu = OPT(AT, s, 'future', tHa + 1), tZ = tFu + 8;
    ground(svg, 20, 660, GY, { a: .3 });
    const rv = riverG(svg, 640, 990, GY + 16, 4, HELL), rvF = mk('rect', { x: 640, y: GY + 8, width: 350, height: 90, fill: 'rgba(90,20,20,.35)', opacity: 0 }, svg);
    const dk = desk(svg, 330, 410, GY - 70, GY, { op: 0 }), tc = person(svg, { x: 440, y: GY, h: 140, op: 0, f: -1, beard: true }); tc.face(tl, 0, 'neutral', .01);
    const pr = signG(svg, 370, GY - 96, '学费', GOLD, 18);
    const da = person(svg, { x: 80, y: GY, h: 150, op: 0, hair: true }), kd = person(svg, { x: 140, y: GY, h: 84, op: 0, kind: 'child', hair: true }); [da, kd].forEach(p => p.face(tl, 0, 'neutral', .01));
    const cs = [0, 1, 2].map(i => coinG(svg, 0, 0, 8)), sw = swimmer(svg, 700, GY + 30, 84, { kind: 'child' });
    const bb = bubble(svg, 560, 96, 270, 60, 560, 168, { c: LIGHT, t: '这下我的儿子有前途了', s: 20 });
    on(tl, [rv.g, rvF], tE - .4, .6); rv.flow(tl, tE, tZ); on(tl, dk, tE - .2, .5); tc.show(tl, tE - .2); tc.breathe(tl, tE, tZ); popIn(tl, pr, tE, .4);
    // 一个父亲，牵着孩子的手走到河边
    da.show(tl, tDa - .3); kd.show(tl, tDa - .2); da.breathe(tl, tDa, tWa); da.pose(tl, tWa - .2, 'stand', .4, { a1: 30, e1: 10 });
    const dW = Math.max(1.4, tPa - tWa - .3); da.walk(tl, tWa, 210, dW, { ease: 'none' }); kd.walk(tl, tWa, 160, dW, { ease: 'none', stride: 40 });
    // 先把钱交给岸上的人
    da.pose(tl, tPa, 'give', .4); cs.forEach((c, i) => { tl.set(c, { x: 270, y: GY - 92 - i * 6 }, tPa); on(tl, c, tPa + .1 + i * .1, .15); tl.to(c, { x: 400, y: GY - 76 - i * 6, duration: .7, ease: 'power1.inOut' }, tPa + .25 + i * .1); tl.to(c, { opacity: 0, duration: .2 }, tPa + 1.1); });
    tc.pose(tl, tPa + .3, 'reach', .4); tc.face(tl, tPa + .6, 'smile'); tc.pose(tl, tPa + 1.2, 'stand', .5);
    // 然后把孩子推进激流里（交完钱，牵着孩子走到河边）
    const tW2 = Math.min(tPa + 1.1, tPu - 1.2), dW2 = Math.max(.8, tPu - .15 - tW2); da.pose(tl, tW2, 'stand', .3); da.walk(tl, tW2, 540, dW2, { ease: 'none' }); kd.walk(tl, tW2, 610, dW2, { ease: 'none', stride: 40 }); da.pose(tl, tPu, 'reach', .3); kd.face(tl, tPu, 'wow');
    kd.to(tl, tPu + .15, .45, { x: 690, y: GY + 30 }, 'power2.in'); kd.fade(tl, tPu + .45, 0, .15);
    sw.p.show(tl, tPu + .55, .3); sw.p.face(tl, tPu + .55, 'cry', .1); sw.p.pose(tl, tPu + .6, 'up', .4); sw.p.to(tl, tPu + 1, Math.max(1, tZ - tPu - 1), { x: 930 }, 'none');
    // 他还很满意地说：这下我的儿子有前途了
    da.pose(tl, tHa, 'stand', .5); da.face(tl, tHa + .2, 'happy'); da.nod(tl, tHa + .4, 2, 8); POP(tl, bb, tFu - .1);
  };

  // ── 缠脚：左边女孩坐在小凳上，右边一个放大的圆框里，一只小脚被长布一圈一圈裹紧、脚趾被折弯（红色的“！”）；
  //    夜里（月亮出来）女孩整夜地哭；缠脚的是最爱她的妈妈，妈妈心里也疼（碎了的心），想着“不缠，将来嫁不出去”；
  //    最后右边一位传教士和一位中国的基督徒举着“不缠足”的牌子，布解开了，女孩站起来笑了
  A.footbind23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tYr = OPT(AT, s, 'years', t0 + .2), tGi = OPT(AT, s, 'girl', tYr + 1), tWr = OPT(AT, s, 'wrap', tGi + 2.4), tBe = OPT(AT, s, 'bend', tWr + 2), tCr = OPT(AT, s, 'cry', tBe + 2),
      tWh = OPT(AT, s, 'who', tCr + 1.8), tMo = OPT(AT, s, 'mom', tWh + 1), tHu = OPT(AT, s, 'hurt', tMo + 1.8), tMa = OPT(AT, s, 'marry', tHu + 1.4), tMi = OPT(AT, s, 'mission', tMa + 2.4), tSt = OPT(AT, s, 'stop', tMi + 2), tZ = tSt + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const lY = L(svg, 200, 50, '一百多年前', SOFT, 22);
    const gl = person(svg, { x: 240, y: GY, h: 96, op: 0, kind: 'child', dress: true }); gl.face(tl, 0, 'neutral', .01); gl.pose(tl, 0, 'sit', .01, { l2: 70, k2: -20 });
    const st = chair(svg, gl, 240, GY, 1, { op: 0 }); svg.appendChild(gl.outer);
    // 放大的圆框：一只脚（脚尖朝右）和裹脚布
    const FX = 520, FY = 190, zm = mk('g', { opacity: 0 }, svg); mk('circle', { cx: FX, cy: FY, r: 96, fill: 'rgba(14,13,16,.75)', stroke: SOFT, 'stroke-width': 2 }, zm);
    const lnk = P(svg, `M300,${GY - 50} L${FX - 92},${FY + 30}`, { c: 'rgba(181,170,150,.45)', w: 1.4, op: 0 });
    const foot = P(zm, `M${FX - 70},${FY - 34} L${FX - 66},${FY + 10} Q${FX - 64},${FY + 34} ${FX - 30},${FY + 34} L${FX + 50},${FY + 30} Q${FX + 72},${FY + 26} ${FX + 70},${FY + 12} Q${FX + 66},${FY + 2} ${FX + 40},${FY} L${FX - 30},${FY - 8} L${FX - 34},${FY - 34}`, { c: '#f0dcc4', w: 3 });
    const toes = P(zm, `M${FX + 42},${FY + 2} L${FX + 30},${FY + 28} M${FX + 26},${FY - 2} L${FX + 14},${FY + 28}`, { c: '#f0dcc4', w: 2 });
    const cloth = mk('g', {}, zm), bands = [[-40, -30, -20, 36], [-24, -12, -4, 36], [-6, -6, 14, 34], [12, -2, 32, 32], [30, 0, 50, 30], [46, 2, 64, 24]].map(([a, b, c, d]) => P(cloth, `M${FX + a},${FY + b} L${FX + c},${FY + d}`, { c: '#f6f0e4', w: 9, op: 0 }));
    const tail = P(zm, `M${FX - 40},${FY - 30} Q${FX - 80},${FY - 60} ${FX - 60},${FY - 84}`, { c: '#f6f0e4', w: 6, op: 0 });
    const ex = bang(svg, FX + 96, FY - 70, REDC, 40);
    const moon = mk('g', { opacity: 0 }, svg); mk('path', { d: 'M90,70 a30,30 0 1,0 30,42 a24,24 0 1,1 -30,-42 Z', fill: 'rgba(240,225,170,.75)' }, moon); const night = mk('rect', { x: 0, y: 0, width: 1000, height: 420, fill: 'rgba(6,8,20,.35)', opacity: 0 }, svg);
    const mo = person(svg, { x: 150, y: GY, h: 150, op: 0, dress: true, f: 1 }); mo.face(tl, 0, 'neutral', .01); const lM = L(svg, 150, 196, '最爱她的妈妈', LIGHT, 18);
    const bh = { h: heartG(svg, 110, 150, 16, { c: HEARTC, fill: 'rgba(224,160,160,.35)' }), crack: P(svg, 'M110,142 l-5,7 l7,6 l-5,8', { c: HEARTC, w: 2, op: 0 }) };
    const th = bubble(svg, 330, 92, 200, 56, 190, 180, { c: SOFT, kind: 'think', t: '不缠，嫁不出去', s: 19 });
    const ms = [person(svg, { x: 790, y: GY, h: 150, op: 0, beard: true, f: -1 }), person(svg, { x: 880, y: GY, h: 146, op: 0, hair: true, f: -1 })]; ms.forEach(p => p.face(tl, 0, 'smile', .01));
    const ban = mk('g', { opacity: 0 }, svg); P(ban, `M760,${GY - 200} L760,${GY - 120} M910,${GY - 200} L910,${GY - 120}`, { c: WOOD, w: 3 });
    mk('rect', { x: 760, y: GY - 210, width: 150, height: 50, rx: 4, fill: 'rgba(110,30,26,.85)', stroke: GOLD, 'stroke-width': 2 }, ban); text(ban, 835, GY - 176, '不缠足', { s: 26, c: '#ffe2a0' });
    on(tl, st, tE - .4, .5); gl.show(tl, tE - .3); gl.breathe(tl, tE, tZ); SHOW(tl, lY, tYr);
    // 很多地方的女孩子，五六岁就要缠脚
    on(tl, [zm, lnk], tGi + .4, .6); gl.face(tl, tGi + .6, 'worry');
    // 脚用长布一层一层地裹紧
    bands.forEach((b, i) => tl.to(b, { opacity: .95, duration: .2 }, tWr + i * .28)); on(tl, tail, tWr, .3); tl.to(foot, { scaleX: .86, svgOrigin: `${FX - 66} ${FY}`, duration: 1.4 }, tWr + .2);
    // 脚骨被硬生生地折弯
    tl.to(toes, { rotation: 40, svgOrigin: `${FX + 30} ${FY + 4}`, duration: .5 }, tBe); popIn(tl, ex, tBe + .2, .35); tl.to(ex, { scale: 1.2, svgOrigin: ex._o, duration: .25, yoyo: true, repeat: 3 }, tBe + .6); gl.face(tl, tBe + .2, 'cry');
    // 孩子疼得整夜地哭
    on(tl, [moon, night], tCr - .2, .8); gl.tears(tl, tCr, 3); gl.pose(tl, tCr, 'sit', .5, { l2: 70, k2: -20, a1: 34, e1: 146, a2: 30, e2: 150, head: 18 });
    // 给她缠脚的，常常就是她最爱的妈妈
    tl.to([moon, night], { opacity: 0, duration: .8 }, tWh); mo.show(tl, tWh + .1); mo.breathe(tl, tWh, tZ); mo.pose(tl, tWh + .3, 'kneel1', .5); SHOW(tl, lM, tMo);
    // 妈妈心里也疼
    on(tl, bh.h, tHu, .4); on(tl, bh.crack, tHu + .4, .3); mo.face(tl, tHu + .2, 'sad'); mo.tears(tl, tHu + .5, 1.6);
    // 可是她想：不缠，将来就嫁不出去
    POP(tl, th, tMa - .1); tl.to(th, { opacity: 0, duration: .5 }, tMi - .2);
    // 那时候，有一些传教士和中国的基督徒，带头劝大家不要再给女儿缠脚
    ms.forEach((p, i) => { p.show(tl, tMi + i * .25); p.breathe(tl, tMi, tZ); }); popIn(tl, ban, tSt, .5); ms[0].pose(tl, tSt + .2, 'open', .5);
    tl.to([...bands, tail], { opacity: 0, duration: .8 }, tSt + .8); tl.to(toes, { rotation: 0, svgOrigin: `${FX + 30} ${FY + 4}`, duration: .6 }, tSt + 1); tl.to(foot, { scaleX: 1, svgOrigin: `${FX - 66} ${FY}`, duration: .6 }, tSt + 1);
    gl.pose(tl, tSt + 1.4, 'stand', .6); gl.face(tl, tSt + 1.6, 'smile'); mo.pose(tl, tSt + 1.4, 'stand', .6); mo.face(tl, tSt + 1.8, 'smile'); tl.to([bh.h, bh.crack], { opacity: 0, duration: .5 }, tSt + 1.4);
  };

  // ── 第九章说过：大人送他上学，为了日后能出人头地——父母牵着小奥古斯丁走向学校，学校旁边升起一级一级的台阶，顶上一颗金星
  A.school23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSe = OPT(AT, s, 'send', t0 + 1), tUp = OPT(AT, s, 'up', tSe + 1.4), tZ = tUp + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const sc = schoolG(svg, 560, GY, 230, 170), lS = L(svg, 560, 160, '学校', LIGHT, 18), stp = stairsG(svg, 720, GY, 5, 44, 34, GOLD), star = G0(svg, 950, 170);
    mk('path', { d: 'M950,150 l6,14 l15,1 l-11,10 l4,15 l-14,-8 l-14,8 l4,-15 l-11,-10 l15,-1 Z', fill: 'rgba(255,226,160,.7)', stroke: GOLD, 'stroke-width': 1.6 }, star); const lU = L(svg, 840, 120, '出人头地', GOLD, 24);
    const pa = person(svg, { x: 90, y: GY, h: 150, op: 0, beard: true }), ma = person(svg, { x: 150, y: GY, h: 142, op: 0, dress: true }), au = person(svg, { x: 210, y: GY, h: 84, op: 0, kind: 'child', hair: true });
    [pa, ma, au].forEach(p => p.face(tl, 0, 'smile', .01));
    on(tl, sc, tE - .4, .6); [pa, ma, au].forEach((p, i) => { p.show(tl, tE - .3 + i * .1); });
    // 大人送他上学
    [pa, ma].forEach((p, i) => p.walk(tl, tSe, 300 + i * 60, 1.6, { ease: 'none' })); au.walk(tl, tSe, 420, 1.8, { ease: 'none', stride: 40 }); pa.breathe(tl, tSe + 1.6, tZ); ma.breathe(tl, tSe + 1.6, tZ);
    au.breathe(tl, tSe + 1.8, tZ); SHOW(tl, lS, tSe + .2);
    // 是“为了日后能够出人头地”
    on(tl, stp, tUp - .2, .6); POP(tl, star, tUp + .4); SHOW(tl, lU, tUp + .2); sparkle(tl, svg, 950, 170, tUp + .8, { r: 24, c: '#ffe9b0' }); pa.pose(tl, tUp + .3, 'point', .5); pa.turn(tl, tUp + .2, 1);
  };

  // ── 今天的学费：上面三家店（补习班、兴趣班、名校），一位家长捧着钱；然后问：“除了分数，还教什么？”；
  //    后半：一个孩子踩着弯腰的同学往上爬，顶上一个奖杯；“只要能赢”——孩子身上罩上一层暗影，打叉
  A.tuition23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tK1 = OPT(AT, s, 'k1', t0 + 1.4), tK2 = OPT(AT, s, 'k2', tK1 + .7), tK3 = OPT(AT, s, 'k3', tK2 + .7), tNb = OPT(AT, s, 'notbad', tK3 + 1), tBf = OPT(AT, s, 'before', tNb + 1.6),
      tWt = OPT(AT, s, 'what', tBf + 1.8), tSp = OPT(AT, s, 'step', tWt + 2.6), tWi = OPT(AT, s, 'win', tSp + 1.6), tAn = OPT(AT, s, 'any', tWi + 1), tZ = tAn + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const sh = [['补习班', 520, tK1], ['兴趣班', 690, tK2], ['名校', 860, tK3]].map(([t, x, tt]) => [shopG(svg, x, GY, 150, 170, t, SOFT), tt]);
    const pa = person(svg, { x: 200, y: GY, h: 150, op: 0, hair: true }); pa.face(tl, 0, 'neutral', .01); const cs = [0, 1, 2].map(i => coinG(svg, 262 + i * 4, GY - 104 - i * 7, 8));
    const ok = L(svg, 690, 120, '本身不是坏事', GREEN, 20), bb = bubble(svg, 300, 96, 300, 62, 230, 196, { c: GOLD, kind: 'think', t: '除了分数，还教什么？', s: 21 });
    const g2 = mk('g', { opacity: 0 }, svg), bent = [0, 1, 2].map(i => person(g2, { x: 380 + i * 110, y: GY, h: 90, op: 1, kind: 'child', hair: i !== 1, dress: i === 1, f: 1 }));
    bent.forEach((p, i) => { p.face(tl, 0, 'sad', .01); p.pose(tl, 0, 'bow', .01, { lean: 70 + i * 0, head: 30 }); });
    const cl = person(svg, { x: 330, y: GY, h: 92, op: 0, kind: 'child', hair: true }); cl.face(tl, 0, 'grin', .01);
    const cup = G0(svg, 760, 150); mk('path', { d: 'M738,132 L782,132 Q780,168 760,170 Q740,168 738,132 Z M760,170 L760,184 M746,188 L774,188', fill: 'rgba(226,189,118,.35)', stroke: GOLD, 'stroke-width': 2.4 }, cup);
    const lW = L(svg, 760, 104, '只要能赢', GOLD, 22), dk = glow(svg, 640, GY - 160, 130, { a: .75, c0: '#5a1020', c1: '#3a0c18' }), xx = at_(X(svg, 880, 250, 56), 880, 232), lA = L(svg, 600, 410, '把别人当成往上爬的台阶', BADL, 18);
    pa.show(tl, tE - .3); pa.breathe(tl, tE, tSp); cs.forEach(c => on(tl, c, tE, .3)); pa.pose(tl, tE, 'carry', .01);
    // 今天，我们也交学费：补习班、兴趣班、名校
    sh.forEach(([g, tt]) => popIn(tl, g, tt - .1, .45));
    // 这些本身不是坏事
    SHOW(tl, ok, tNb);
    // 可是交钱之前，我们有没有问过：这里除了分数，还会教给孩子什么？
    pa.face(tl, tBf + .2, 'worry'); pa.pose(tl, tBf + .2, 'think', .5); tl.to(ok, { opacity: 0, duration: .5 }, tWt - .4); POP(tl, bb, tWt - .2);
    // 会不会教他，把别人当成往上爬的台阶？
    tl.to([...sh.map(x => x[0]), ...cs, bb], { opacity: 0, duration: .6 }, tSp - .7); pa.fade(tl, tSp - .7, 0, .6);
    on(tl, g2, tSp - .3, .6); cl.show(tl, tSp - .2); SHOW(tl, lA, tSp + .2);
    [0, 1, 2].forEach(i => cl.to(tl, tSp + .5 + i * .45, .42, { x: 385 + i * 110, y: GY - 46 - i * 4 }, 'power1.inOut'));
    // 只要能赢，做什么都可以？
    popIn(tl, cup, tWi - .1, .45); SHOW(tl, lW, tWi); cl.to(tl, tWi + .3, .5, { x: 700, y: GY - 60 }, 'power2.out'); cl.pose(tl, tWi + .8, 'up', .4);
    on(tl, dk, tAn, .8); cl.face(tl, tAn + .2, 'grin'); POP(tl, xx, tAn + .6);
  };

  // ── 大磨石：左边一个小孩子（身边一团光）；中间一块大磨石沉进深海（冒着泡）；然后右边一架天平：一边是一颗小小的心，一边是大磨石——心那一边沉下去
  A.millstone23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s), SEA = 250;
    const t0 = AT(s.at), tSt = OPT(AT, s, 'stone', t0 + 2.4), tSe = OPT(AT, s, 'sea', tSt + 1.6), tWa = OPT(AT, s, 'water', tSe + 1.6), tHv = OPT(AT, s, 'heavy', tWa + 3.4), tZ = tHv + 8;
    const sea = seaG(svg, 170, 580, SEA, 4, '#7fa6cc'), deep = mk('rect', { x: 170, y: SEA - 6, width: 410, height: 170, fill: 'rgba(20,40,70,.45)', opacity: 0 }, svg); ground(svg, 30, 170, SEA - 10, { a: .35 });
    const kd = person(svg, { x: 96, y: SEA - 10, h: 76, op: 0, kind: 'child', hair: true }); kd.face(tl, 0, 'content', .01); const kg = glow(svg, 96, SEA - 50, 56, { a: .4 });
    const ms = millG(svg, 380, 140, 46), bubs = [0, 1, 2, 3].map(i => mk('circle', { cx: 366 + (i % 2) * 22, cy: 330, r: 4 + i % 2 * 2, fill: 'none', stroke: '#cfe2f2', 'stroke-width': 1.6, opacity: 0 }, svg));
    const lS = L(svg, 380, 70, '大磨石', LIGHT, 20), lD = L(svg, 380, 412, '沉在深海里', SOFT, 18);
    const sc = scaleG(svg, 790, 170, 120, 400), hh = heartG(sc.pl, 670, 230, 18, { c: HEARTC, fill: 'rgba(224,160,160,.55)', op: 1 }), m2 = millG(sc.pr, 910, 222, 26); gsap.set(m2, { opacity: 1 });
    const lt = LT(svg, 790, 70, 30, 12), lH = L(svg, 790, 30, '一个孩子的心', GOLD, 22);
    on(tl, [sea.g, deep], tE - .4, .6); bob(tl, sea.ws, tE, tZ, 5); kd.show(tl, tE - .2); kd.breathe(tl, tE, tZ); on(tl, kg, tE, .8);
    // 倒不如把大石磨拴到这个人的颈项上
    popIn(tl, ms, tSt - .2, .5); SHOW(tl, lS, tSt);
    // 沉在深海里
    tl.to(ms, { y: 220, rotation: 30, svgOrigin: '380 140', duration: 1.6, ease: 'power2.in' }, tSe); tl.to(ms, { opacity: .25, duration: .8 }, tSe + 1.2); SHOW(tl, lD, tSe + .3);
    bubs.forEach((b, i) => { tl.fromTo(b, { opacity: 0, y: 0 }, { opacity: .8, y: -60, duration: .9, ease: 'none', immediateRender: false }, tSe + .8 + i * .3); tl.to(b, { opacity: 0, duration: .2 }, tSe + 1.7 + i * .3); });
    // 你注意，耶稣也用了水的比方
    tl.to(sea.ws, { opacity: .5, duration: .4, yoyo: true, repeat: 3 }, tWa);
    // 在耶稣眼里，一个孩子的心，有这么重
    on(tl, sc.g, tHv - 1.2, .6); on(tl, lt, tHv - 1, .8); SHOW(tl, lH, tHv); sc.tilt(tl, tHv + .5, -14, 1.2); sparkle(tl, svg, 670, 260, tHv + 1.4, { r: 24, c: '#ffd0d8' });
  };

  // ════════ 第十句 · 列为大事 ════════
  // ── 广场边上的廊子：廊子底下老师和几个孩子；前面人来人往；家长交学费，右上角“法律”的书卷也送来薪水；最后一个大红章“担保”盖在上面
  A.forum23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBg = OPT(AT, s, 'big', t0 + 1.6), tMk = OPT(AT, s, 'market', tBg + .8), tPo = OPT(AT, s, 'porch', tMk + 2), tPe = OPT(AT, s, 'people', tPo + 2.6), tFe = OPT(AT, s, 'fee', tPe + 1.6),
      tSa = OPT(AT, s, 'salary', tFe + 2), tLa = OPT(AT, s, 'law', tSa + 1.6), tSo = OPT(AT, s, 'society', tLa + 1.6), tSe = OPT(AT, s, 'seal', tSo + 1.2), tZ = tSe + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const lO = L(svg, 160, 60, '不是偷偷摸摸', SOFT, 20), lB = L(svg, 160, 96, '是大事', GOLD, 24);
    const po = porchG(svg, 360, 680, 150, GY - 60, 5), tc = person(svg, { x: 430, y: GY - 60, h: 130, op: 0, beard: true }); tc.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, tc, 430, GY - 60, 1, { op: 0 }); svg.appendChild(tc.outer); tc.pose(tl, 0, 'sit', .01);
    const kids = [0, 1, 2].map(i => person(svg, { x: 530 + i * 50, y: GY - 60, h: 70, op: 0, kind: 'child', hair: i !== 1, dress: i === 1, f: -1 })); kids.forEach(k => { k.face(tl, 0, 'neutral', .01); k.pose(tl, 0, 'sitFloor', .01); });
    const step = mk('rect', { x: 330, y: GY - 60, width: 380, height: 60, fill: 'rgba(154,163,166,.12)', stroke: STONE, 'stroke-width': 1.6, opacity: 0 }, svg);
    const pas = [0, 1, 2].map(i => person(svg, { x: -40 - i * 70, y: GY + 0, h: 130 + (i % 2) * 10, op: 0, hair: i % 2 === 0, dress: i === 1 })); pas.forEach(p => p.face(tl, 0, 'neutral', .01));
    const lP = L(svg, 520, 60, '在市场上公开地进行', LIGHT, 20);
    const pa = person(svg, { x: 200, y: GY, h: 140, op: 0, hair: true }); pa.face(tl, 0, 'neutral', .01); const cs = [0, 1].map(i => coinG(svg, 0, 0, 8));
    const lw = scrollT(svg, 860, 120, '法律', { s: 20 }), cs2 = [0, 1, 2].map(() => coinG(svg, 0, 0, 8)), lSa = L(svg, 860, 190, '国家另外发薪水', LIGHT, 17);
    const sl = sealG(svg, 520, 62, '担保', 1.1), lSo = L(svg, 160, 80, '整个社会', GOLD, 24);
    on(tl, [po, step], tE - .4, .6); tc.show(tl, tE - .3); on(tl, ch, tE - .3, .5); kids.forEach((k, i) => k.show(tl, tE - .2 + i * .1)); tc.breathe(tl, tE, tZ); tc.talk(tl, tE + .3, Math.max(1, tFe - tE - .4));
    // 这还不是偷偷摸摸的事。这是大事，
    SHOW(tl, lO, t0 + .2); SHOW(tl, lB, tBg);
    // 在市场上公开地进行
    SHOW(tl, lP, tMk);
    // 当时罗马的学校，常常就开在广场边上的廊子底下
    tl.to(po, { opacity: 1, duration: .2 }, tPo); sparkle(tl, svg, 520, 120, tPo + .3, { r: 20, c: '#ffe9b0' });
    // 人来人往，大家都能看得见
    pas.forEach((p, i) => { p.show(tl, tPe - .2 + i * .3, .4); p.walk(tl, tPe + i * .3, 1080, 4.4, { ease: 'none' }); p.to(tl, tPe + 1.6 + i * .3, .4, { head: -12 }); });
    // 老师除了收学生家里交的学费
    pa.show(tl, tFe - .4); pa.breathe(tl, tFe, tZ); pa.pose(tl, tFe + .1, 'give', .4); cs.forEach((c, i) => { tl.set(c, { x: 260, y: GY - 92 - i * 7 }, tFe); on(tl, c, tFe + .2 + i * .12, .15); tl.to(c, { x: 410, y: GY - 150 - i * 7, duration: .8 }, tFe + .35 + i * .12); tl.to(c, { opacity: 0, duration: .2 }, tFe + 1.3); });
    tc.face(tl, tFe + .8, 'smile');
    // 国家还会另外给他们发薪水
    SHOW(tl, lSa, tSa); cs2.forEach((c, i) => { tl.set(c, { x: 830, y: 150 + i * 4 }, tSa); on(tl, c, tSa + .2 + i * .14, .15); tl.to(c, { x: 450, y: 200 + i * 6, duration: 1, ease: 'power1.inOut' }, tSa + .3 + i * .14); tl.to(c, { opacity: 0, duration: .2 }, tSa + 1.5); });
    // 这是写进法律里的
    popIn(tl, lw, tLa + .8, .45); tl.to(lw, { scale: 1.12, svgOrigin: lw._o, duration: .3, yoyo: true, repeat: 1 }, tLa + 1.3);
    // 也就是说：整个社会，都在替这件事做担保
    SHOW(tl, lSo, tSo); tl.to([lO, lB, lP], { opacity: 0, duration: .5 }, tSo); POP(tl, sl, tSe + 1.3, .5); tl.to(sl, { rotation: -6, svgOrigin: sl._o, duration: .25 }, tSe + 1.4);
  };

  // ── 香烟广告：墙上一张海报，画着一位穿白大褂的医生，手里一支冒烟的香烟，海报上写着那句广告词；
  //    海报下面一个人看着，头上冒出“有害吗？”，很快就缩回去了，他也点上一支；最后后面一群人都点头，一个问号也没有
  A.camel23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAd = OPT(AT, s, 'ad', t0 + .4), tDc = OPT(AT, s, 'doc', tAd + 2), tTx = OPT(AT, s, 'text', tDc + 1.6), tTr = OPT(AT, s, 'trust', tTx + 3.4), tDb = OPT(AT, s, 'doubt', tTr + 1.6), tAl = OPT(AT, s, 'all', tDb + 2.4), tNo = OPT(AT, s, 'none', tAl + 1.4), tZ = tNo + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const pst = mk('g', { opacity: 0 }, svg); mk('rect', { x: 150, y: 40, width: 380, height: 290, rx: 4, fill: 'rgba(60,48,32,.7)', stroke: GOLD, 'stroke-width': 3 }, pst); const lY = L(svg, 340, 24, '美国 · 大约八十年前', SOFT, 16);
    const coat = mk('path', { d: 'M226,170 L270,166 L286,290 L210,290 Z', fill: 'rgba(238,242,246,.85)', stroke: COAT, 'stroke-width': 2, opacity: 0 }, svg);
    const dc = person(svg, { x: 248, y: 300, h: 160, op: 0, hair: true }); dc.face(tl, 0, 'smile', .01);
    const cig = mk('g', { opacity: 0 }, dc.root); P(cig, 'M0,0 L22,-4', { c: '#f6f0e4', w: 4 }); P(cig, 'M22,-4 L26,-5', { c: '#e07050', w: 4 }); const smoke = P(cig, 'M26,-8 q-6,-12 2,-22 q8,-10 0,-22', { c: 'rgba(220,220,220,.6)', w: 2 });
    dc.hold(cig, 1, 0, 0, -10);
    const t1 = L(svg, 410, 140, '抽骆驼牌香烟的医生，', LIGHT, 19), t2 = L(svg, 410, 172, '比抽别的牌子的都多', LIGHT, 19), sl = sealG(svg, 410, 250, '医生担保', .7);
    const vw = person(svg, { x: 680, y: GY, h: 150, op: 0, hair: true, f: -1 }); vw.face(tl, 0, 'neutral', .01); const qb = bubble(svg, 760, 120, 140, 52, 700, 200, { c: BADL, t: '有害吗？', s: 22 });
    const cig2 = mk('g', { opacity: 0 }, vw.root); P(cig2, 'M0,0 L-20,-4', { c: '#f6f0e4', w: 4 }); P(cig2, 'M-20,-4 L-24,-5', { c: '#e07050', w: 4 }); vw.hold(cig2, 1, 0, 0, 0);
    const cw = crowdG(svg, 780, 960, 300, 4), lN = L(svg, 820, 100, '越没有人去问', SOFT, 20);
    on(tl, pst, tE - .4, .6); vw.show(tl, tE - .2); vw.breathe(tl, tE, tZ);
    SHOW(tl, lY, tAd);
    // 一位穿白大褂的医生
    on(tl, coat, tDc - .2, .5); dc.show(tl, tDc - .3); on(tl, cig, tDc + .3, .3); dc.pose(tl, tDc + .2, 'stand', .5, { a1: 60, e1: 100 }); tl.to(smoke, { opacity: .2, duration: .8, yoyo: true, repeat: 7 }, tDc + .6);
    // 旁边写着：“抽骆驼牌香烟的医生，比抽别的牌子的都多。”
    SHOW(tl, t1, tTx); SHOW(tl, t2, tTx + 1.2);
    // 连医生都为它担保
    POP(tl, sl, tTr); tl.to(sl, { rotation: -6, svgOrigin: sl._o, duration: .25 }, tTr + .1); vw.to(tl, tTr + .2, .5, { head: -10 });
    // 谁还会去怀疑吸烟有害健康呢？
    POP(tl, qb, tDb - .2); tl.to(qb, { opacity: 0, scale: .4, svgOrigin: '760 120', duration: .6, ease: 'power2.in' }, tDb + 1.4); vw.face(tl, tDb + 1.6, 'content'); on(tl, cig2, tDb + 1.8, .3); vw.pose(tl, tDb + 1.8, 'stand', .5, { a1: 70, e1: 110 });
    // 越是大家都看重的事，越没有人去问
    on(tl, cw, tAl, .6); SHOW(tl, lN, tNo);
  };

  // ── 窄门：左边一扇很宽的门，一条大路往下通进黑暗，一群人走进去；右边一扇窄门，门后一团光，一条小路
  A.narrow23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWi = OPT(AT, s, 'wide', t0 + 1.6), tRo = OPT(AT, s, 'road', tWi + 1.4), tMa = OPT(AT, s, 'many', tRo + 1), tZ = tMa + 8;
    ground(svg, 40, 960, GY, { a: .25 });
    const wg = mk('g', { opacity: 0 }, svg); P(wg, `M150,${GY} L150,${GY - 200} M460,${GY} L460,${GY - 200} M130,${GY - 200} L480,${GY - 200}`, { c: SOFT, w: 5 });
    const rd = mk('path', { d: `M150,${GY} L460,${GY} L560,420 L40,420 Z`, fill: 'rgba(60,20,24,.5)', opacity: 0 }, svg), dk = glow(svg, 305, 420, 170, { a: .8, c0: '#3a0c12', c1: '#2a080c' });
    const ng = mk('g', { opacity: 0 }, svg); P(ng, `M760,${GY} L760,${GY - 200} M800,${GY} L800,${GY - 200} M750,${GY - 200} L810,${GY - 200}`, { c: GOLD, w: 5 }); const lt = glow(svg, 780, GY - 110, 80, { a: .7 });
    const path2 = P(svg, `M780,${GY} L770,410 L790,420`, { c: 'rgba(226,189,118,.6)', w: 2, op: 0 });
    const lW = L(svg, 305, 110, '那门是宽的', SOFT, 20), lR = L(svg, 305, 410, '路是大的', SOFT, 18), lM = L(svg, 305, 76, '进去的人也多', SOFT, 18);
    const cw = [0, 1, 2, 3, 4].map(i => person(svg, { x: 40 + i * 50, y: GY, h: 110 + (i % 3) * 8, op: 0, hair: i % 2 === 0, dress: i === 3 })); cw.forEach(p => p.face(tl, 0, 'neutral', .01));
    const one = person(svg, { x: 880, y: GY, h: 120, op: 0, hair: true, f: -1 }); one.face(tl, 0, 'content', .01);
    on(tl, [wg, ng], tE - .4, .6); on(tl, lt, tE, .8); one.show(tl, tE); one.breathe(tl, tE, tZ);
    // 因为引到死亡，那门是宽的
    SHOW(tl, lW, tWi); on(tl, [rd, dk], tWi + .2, .8);
    // 路是大的
    SHOW(tl, lR, tRo);
    // 进去的人也多
    SHOW(tl, lM, tMa); cw.forEach((p, i) => { p.show(tl, tMa - .4 + i * .15, .4); p.walk(tl, tMa + i * .2, 260 + i * 36, 2.4, { ease: 'none' }); p.fade(tl, tMa + 2.4 + i * .2, .35, .8); });
    one.walk(tl, tMa + .6, 800, 2, { ease: 'none' }); one.fade(tl, tMa + 2.6, .6, .8);
  };

  // ── 奥古斯丁在米兰：他（三十岁）走到一座写着“米兰”的城门前，城里一张教授的椅子（牌子“修辞学教授”、红章“公家的职位”）；
  //    后半：画面下方一条河，他站在岸上，家长把钱交给他，孩子们在河里——“指指点点”的手打叉
  A.milan23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSe = OPT(AT, s, 'seat', t0 + 1.4), tTh = OPT(AT, s, 'thirty', tSe + 1.4), tMi = OPT(AT, s, 'milan', tTh + .8), tPr = OPT(AT, s, 'prof', tMi + 1.2), tPu = OPT(AT, s, 'public', tPr + 1.6),
      tNp = OPT(AT, s, 'notpoint', tPu + 2), tSf = OPT(AT, s, 'self', tNp + 2.4), tBa = OPT(AT, s, 'bank', tSf + .6), tZ = tBa + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const gate = mk('g', { opacity: 0 }, svg); P(gate, `M520,${GY} L520,${GY - 170} L680,${GY - 170} L680,${GY} M546,${GY} L546,${GY - 110} Q600,${GY - 160} 654,${GY - 110} L654,${GY} M500,${GY - 170} L700,${GY - 170} M510,${GY - 190} L690,${GY - 190} L690,${GY - 170} M510,${GY - 190} L510,${GY - 170}`, { c: STONE, w: 2.6 });
    const lMi = L(svg, 600, GY - 196, '米兰', GOLD, 24), lTh = L(svg, 200, 70, '三十岁', SOFT, 22);
    const au = person(svg, { x: 120, y: GY, h: 150, op: 0, hair: true }); au.face(tl, 0, 'neutral', .01);
    const ch = P(svg, `M800,${GY} L800,${GY - 60} L860,${GY - 60} L860,${GY} M806,${GY - 60} L806,${GY - 140}`, { c: WOOD, w: 3, op: 0 }), pl = cardT(svg, 870, 70, '修辞学教授', GOLD, 20), sl = sealG(svg, 870, 128, '公家的职位', .62);
    const rv = riverG(svg, 380, 980, 370, 2, HELL), kds = [0, 1].map(i => swimmer(svg, 560 + i * 150, 372, 64, { kind: 'child' }));
    const pa = person(svg, { x: 210, y: GY, h: 140, op: 0, hair: true }); pa.face(tl, 0, 'neutral', .01); const cs = [0, 1].map(() => coinG(svg, 0, 0, 8));
    const ptr = cardT(svg, 330, 140, '站在岸上指指点点', SOFT, 18), px = at_(X(svg, 330, 152, 56), 330, 134), lBa = L(svg, 330, 210, '他自己也收过钱', LIGHT, 20);
    on(tl, gate, tE - .4, .6); au.show(tl, tE - .3); au.breathe(tl, tE, tZ);
    // 有意思的是，后来奥古斯丁自己，也坐上了这样的位置
    au.face(tl, tSe, 'smile');
    // 三十岁那年，他被派到了米兰
    SHOW(tl, lTh, tTh); au.walk(tl, tMi - .4, 440, 1.6, { ease: 'none' }); SHOW(tl, lMi, tMi);
    // 当城里的修辞学教授
    on(tl, ch, tPr - .3, .5); popIn(tl, pl, tPr, .45); au.walk(tl, tPr + .2, 740, 1.4, { ease: 'none' }); au.turn(tl, tPr + 1.7, -1);
    // 那是一个公家的职位
    POP(tl, sl, tPu); tl.to(sl, { rotation: -6, svgOrigin: sl._o, duration: .25 }, tPu + .1);
    // 所以，他写这一句，不是站在岸上指指点点
    tl.to([gate, lMi, lTh, ch, pl, sl], { opacity: 0, duration: .6 }, tNp - .8); au.walk(tl, tNp - .6, 470, 1.2, { ease: 'none' }); au.turn(tl, tNp + .7, 1);
    on(tl, rv.g, tNp - .4, .6); rv.flow(tl, tNp, tZ); kds.forEach((k, i) => { k.p.show(tl, tNp + i * .2, .4); k.p.face(tl, tNp + i * .2, 'worry', .1); k.p.pose(tl, tNp + i * .2, 'up', .4); });
    popIn(tl, ptr, tNp + .2, .4); au.pose(tl, tNp + .4, 'point', .4); POP(tl, px, tNp + 1); au.pose(tl, tNp + 1.4, 'stand', .4);
    // 他自己，就曾经站在那条河的岸上收过钱
    tl.to([ptr, px], { opacity: 0, duration: .4 }, tSf); pa.show(tl, tBa - .3); pa.breathe(tl, tBa, tZ); au.turn(tl, tBa - .2, -1); pa.pose(tl, tBa + .2, 'give', .4); au.pose(tl, tBa + .3, 'reach', .4);
    cs.forEach((c, i) => { tl.set(c, { x: 270, y: GY - 92 - i * 7 }, tBa); on(tl, c, tBa + .3 + i * .12, .15); tl.to(c, { x: 410, y: GY - 88 - i * 7, duration: .6 }, tBa + .45 + i * .12); });
    SHOW(tl, lBa, tBa + .2); au.face(tl, tBa + .8, 'sad');
  };

  // ════════ 第十一句 · 浪在喊 ════════
  // ── 浪冲到岩石上：中间一块大岩石，下面的浪一次次打上来，溅起浪花，旁边几道声波；浪里冒出喊声：“来这里吧！”“学问”“口才”
  A.waves23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s), GY = 330;
    const t0 = AT(s.at), tRo = OPT(AT, s, 'rock', t0 + .2), tLo = OPT(AT, s, 'loud', tRo + 1.4), tWh = OPT(AT, s, 'what', tLo + 2), tAd = OPT(AT, s, 'ad', tWh + 1.4), tCo = OPT(AT, s, 'come', tAd + 1),
      tLe = OPT(AT, s, 'learn', tCo + 1.8), tSp = OPT(AT, s, 'speak', tLe + 1.4), tZ = tSp + 8;
    const sea = seaG(svg, 40, 960, GY, 4, '#8fb4d8'), rk = rockG(svg, 500, GY + 10, 210, 150);
    const sp = [splashG(svg, 420, GY - 40, 1.1), splashG(svg, 590, GY - 60, 1.2), splashG(svg, 500, GY - 120, 1)];
    const snd = [0, 1, 2].map(i => P(svg, `M${640 + i * 18},${GY - 150 - i * 10} q14,${30 + i * 10} 0,${60 + i * 20}`, { c: LIGHT, w: 2.4, op: 0 }));
    const lQ = L(svg, 200, 70, '这浪在喊什么？', SOFT, 20);
    const b1 = bubble(svg, 250, 170, 190, 64, 360, 280, { c: GOLD, t: '来这里吧！', s: 26 }), b2 = bubble(svg, 790, 110, 150, 56, 680, 230, { c: LIGHT, t: '学问', s: 24 }), b3 = bubble(svg, 820, 210, 220, 56, 690, 280, { c: LIGHT, t: '说服别人的口才', s: 20 });
    on(tl, [sea.g, rk], tE - .4, .6); bob(tl, sea.ws, tE, tZ, 8);
    // 洪水冲到岩石上，哗哗地响，声音很大
    sp.forEach((g, i) => { [0, 1.6, 3.2].forEach(k => { tl.fromTo(g, { opacity: 0, scale: .4, svgOrigin: g._o }, { opacity: 1, scale: 1.1, duration: .35, ease: 'power2.out', immediateRender: false }, tRo + i * .35 + k); tl.to(g, { opacity: 0, duration: .5 }, tRo + i * .35 + k + .4); }); });
    snd.forEach((e, i) => { tl.to(e, { opacity: 1, duration: .25, yoyo: true, repeat: 5 }, tLo + i * .15); });
    // 这浪在喊什么呢？在喊广告词：“来这里吧！”
    SHOW(tl, lQ, tWh); POP(tl, b1, tCo - .1); tl.to(b1, { scale: 1.08, svgOrigin: '250 170', duration: .3, yoyo: true, repeat: 3 }, tCo + .6);
    // 这里能学到学问，这里能学到如何说服别人，表达自己的口才
    POP(tl, b2, tLe); POP(tl, b3, tSp);
  };

  // ── 今天的浪声：左边一位家长牵着孩子，右边的浪一道一道涌过来，每道浪上一块牌子（三句话），家长越来越慌（冒汗）；
  //    然后一块广告牌：“你来，我们培养你的孩子；你不来，我们培养你孩子的对手”——家长的孩子和对面一个捧着书的孩子对望
  A.slogans23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tS1 = OPT(AT, s, 's1', t0 + 1.4), tS2 = OPT(AT, s, 's2', tS1 + 2.2), tS3 = OPT(AT, s, 's3', tS2 + 2), tA2 = OPT(AT, s, 'ad2', tS3 + 2.6), tYo = OPT(AT, s, 'you', tA2 + 1.6), tRi = OPT(AT, s, 'rival', tYo + 2.2), tZ = tRi + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const sea = seaG(svg, 540, 980, GY - 10, 4, '#8fb4d8');
    const pa = person(svg, { x: 160, y: GY, h: 150, op: 0, hair: true }), kd = person(svg, { x: 230, y: GY, h: 84, op: 0, kind: 'child', hair: true }); [pa, kd].forEach(p => p.face(tl, 0, 'neutral', .01));
    const SL = [['不要让孩子输在起跑线上', tS1], ['别人家的孩子都会了', tS2], ['现在不学，将来就来不及了', tS3]].map(([t, tt], i) => [signG(svg, 720, 110 + i * 70, t, i === 2 ? BADL : LIGHT, 20), tt]);
    const bd = mk('g', { opacity: 0 }, svg); mk('rect', { x: 560, y: 60, width: 400, height: 140, rx: 6, fill: 'rgba(40,30,24,.9)', stroke: GOLD, 'stroke-width': 2.6 }, bd); text(bd, 760, 92, '补习班', { s: 18, c: SOFT });
    const y1 = L(svg, 760, 136, '你来，我们培养你的孩子；', LIGHT, 20), y2 = L(svg, 760, 176, '你不来，我们培养你孩子的对手。', BADL, 20);
    const rv = person(svg, { x: 700, y: GY, h: 84, op: 0, kind: 'child', hair: true, f: -1 }); rv.face(tl, 0, 'grin', .01); const rb = openBookG(svg, 652, GY - 56, .6);
    pa.show(tl, tE - .3); kd.show(tl, tE - .2); pa.breathe(tl, tE, tZ); kd.breathe(tl, tE, tZ); on(tl, sea.g, tE - .4, .6); bob(tl, sea.ws, tE, tZ, 8);
    // 今天也有这样的浪声：三句话一道一道涌过来
    SL.forEach(([g, tt], i) => { tl.fromTo(g, { opacity: 0, x: 160 }, { opacity: 1, x: 0, duration: .7, ease: 'power2.out', immediateRender: false }, tt - .1); });
    pa.face(tl, tS2 + .3, 'worry'); pa.sweat(tl, tS2 + .6, 1.2); pa.sweat(tl, tS3 + .6, 1.4); pa.pose(tl, tS3 + .2, 'tense', .4); kd.face(tl, tS3 + .3, 'worry');
    // 还有一个补习班的广告，说得更直接
    tl.to([...SL.map(x => x[0]), sea.g], { opacity: 0, duration: .5 }, tA2 - .3); popIn(tl, bd, tA2, .5);
    // 你来，我们培养你的孩子；你不来，我们培养你孩子的对手
    SHOW(tl, y1, tYo); SHOW(tl, y2, tRi); rv.show(tl, tRi + .3); on(tl, rb, tRi + .5, .3); rv.pose(tl, tRi + .5, 'carry', .4); kd.face(tl, tRi + .8, 'sad'); pa.sweat(tl, tRi + .9, 1.4);
  };

  // ── 代价：奥古斯丁站在讲台上口若悬河（声波），台下的人喝采；然后一张价签“代价？”；
  //    后半：一个人捧着一个地球（赚得全世界），他胸口那团光却暗了下去（赔上自己的生命）
  A.cost23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNt = OPT(AT, s, 'nottrue', t0 + 1.4), tAu = OPT(AT, s, 'aug', tNt + 1.6), tBe = OPT(AT, s, 'best', tAu + 2.4), tCo = OPT(AT, s, 'cost', tBe + 2), tWo = OPT(AT, s, 'world', tCo + 2.2), tLi = OPT(AT, s, 'life', tWo + 1.6), tZ = tLi + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const lN = L(svg, 500, 50, '不全是假的', SOFT, 20);
    const pd = podiumG(svg, 160, 300, GY - 50, GY), au = person(svg, { x: 230, y: GY - 50, h: 140, op: 0, hair: true }); au.face(tl, 0, 'talk', .01);
    const wv = [0, 1, 2].map(i => P(svg, `M${300 + i * 16},${180 - i * 8} q12,${26 + i * 8} 0,${52 + i * 16}`, { c: GOLD, w: 2.2, op: 0 }));
    const cw = crowdG(svg, 380, 600, 330, 5), lB = L(svg, 230, 120, '口才最好的一个', GOLD, 20);
    const pt = G0(svg, 500, 190); mk('path', { d: 'M440,170 L540,170 L566,190 L540,210 L440,210 Z', fill: 'rgba(110,30,26,.85)', stroke: REDC, 'stroke-width': 2.2 }, pt); mk('circle', { cx: 548, cy: 190, r: 4, fill: '#14121a' }, pt); text(pt, 488, 198, '代价？', { s: 20, c: '#ffd8cc' });
    const mn = person(svg, { x: 800, y: GY, h: 150, op: 0, hair: true, f: -1 }); mn.face(tl, 0, 'neutral', .01); const gl = glow(svg, 800, GY - 100, 40, { a: .8 }), gb = globeG(svg, 750, GY - 120, 36);
    const lW = L(svg, 800, 120, '赚得全世界', GOLD, 20), lL = L(svg, 800, 410, '赔上自己的生命', BADL, 18);
    on(tl, pd, tE - .4, .5); au.show(tl, tE - .3); au.breathe(tl, tE, tZ); on(tl, cw, tE - .2, .5); au.talk(tl, tE, Math.max(1, tCo - tE - .5));
    wv.forEach((e, i) => tl.to(e, { opacity: 1, duration: .3, yoyo: true, repeat: 9 }, tE + i * .2));
    // 这些话，声音很大，而且不全是假的
    SHOW(tl, lN, tNt);
    // 在奥古斯丁那个年代，孩子们确实学会了口才；他自己就是口才里学得最好的一个
    au.pose(tl, tAu, 'open', .5); SHOW(tl, lB, tBe); sparkle(tl, svg, 230, 150, tBe + .3, { r: 26, c: '#ffe9b0' }); tl.to(cw, { y: -6, duration: .2, yoyo: true, repeat: 5 }, tBe + .2);
    // 问题是：付出的代价是什么？
    popIn(tl, pt, tCo, .45); au.face(tl, tCo + .3, 'neutral'); au.pose(tl, tCo + .3, 'stand', .5);
    // 人就是赚得全世界
    mn.show(tl, tWo - .5); mn.breathe(tl, tWo, tZ); on(tl, gl, tWo - .3, .6); popIn(tl, gb, tWo, .5); mn.pose(tl, tWo + .1, 'carry', .5); mn.face(tl, tWo + .3, 'grin'); SHOW(tl, lW, tWo + .2);
    // 赔上自己的生命，有什么益处呢？
    tl.to(gl, { opacity: 0, duration: 1.4 }, tLi + .2); mn.fade(tl, tLi + .4, .55, 1.2); mn.face(tl, tLi + .6, 'blank'); SHOW(tl, lL, tLi + .3);
  };

  // ── 商场里的喇叭：后面一排店面（招牌上写“打折”），几个喇叭喊着“打折！”；两个人并排走，一个在说话（气泡里的字淡淡的），另一个侧着耳朵、听不清；
  //    后半：左边一张嘴（会说话的嘴），右边一颗心，上面一团光照下来（能听见神说话的心）
  A.mall23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMa = OPT(AT, s, 'mall', t0 + 2.4), tSa = OPT(AT, s, 'sale', tMa + 1.4), tFr = OPT(AT, s, 'friend', tSa + 1.6), tCa = OPT(AT, s, 'cant', tFr + 1.2), tMo = OPT(AT, s, 'mouth', tCa + 2.4), tHe = OPT(AT, s, 'heart', tMo + 1.4), tZ = tHe + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const shops = [160, 360, 560, 760].map((x, i) => shopG(svg, x + 40, GY - 90, 170, 150, '打折', SOFT)); shops.forEach(g => tl.set(g._t, { opacity: 0 }, 0));
    const hs = [[120, 100, 1], [500, 80, 1], [880, 100, -1]].map(([x, y, f]) => hornG(svg, x, y, f, GOLD));
    const sb = [[220, 60], [600, 50], [800, 160]].map(([x, y]) => bubble(svg, x, y, 110, 46, x - 30, y + 46, { c: BADL, t: '打折！', s: 20 }));
    const a = person(svg, { x: 400, y: GY, h: 146, op: 0, hair: true }), b = person(svg, { x: 520, y: GY, h: 150, op: 0, hair: true, f: -1 }); [a, b].forEach(p => p.face(tl, 0, 'neutral', .01));
    const tb = bubble(svg, 300, 220, 130, 46, 380, 270, { c: 'rgba(242,227,194,.35)', t: '……', s: 22 }), qm = at_(QM(svg, 590, 240, 48, SOFT), 590, 224);
    const g2 = mk('g', { opacity: 0 }, svg), mouth = mk('path', { d: 'M180,230 Q260,190 340,230 Q260,290 180,230 Z M190,231 Q260,250 330,231', fill: 'rgba(224,128,128,.3)', stroke: '#e08888', 'stroke-width': 3 }, g2);
    const lMo = L(svg, 260, 320, '一张会说话的嘴', SOFT, 20), hh = heartG(svg, 700, 236, 40, { c: HEARTC, fill: 'rgba(224,160,160,.4)' }), lt = LT(svg, 700, 80, 34, 12), ray = mk('path', { d: 'M680,100 L640,200 L760,200 L720,100 Z', fill: 'rgba(255,233,176,.16)', opacity: 0 }, svg);
    const lHe = L(svg, 700, 330, '一颗能听见神说话的心', GOLD, 22);
    shops.forEach((g, i) => tl.to(g, { opacity: .6, duration: .5 }, tE - .4 + i * .1)); a.show(tl, tE - .2); b.show(tl, tE - .1); a.breathe(tl, tE, tZ); b.breathe(tl, tE, tZ);
    // 浪声太大的时候，别的声音就听不见了；就好像走在热闹的商场里
    a.walk(tl, tMa - .4, 430, 1, { ease: 'none' }); b.walk(tl, tMa - .4, 540, 1, { ease: 'none' });
    // 到处都有喇叭在喊打折
    hs.forEach((h, i) => popIn(tl, h, tSa - .2 + i * .15, .4)); sb.forEach((g, i) => { POP(tl, g, tSa + 1.25 + i * .25); tl.to(g, { scale: 1.1, svgOrigin: g._o, duration: .25, yoyo: true, repeat: 5 }, tSa + 1.8 + i * .25); }); shops.forEach((g, i) => tl.to(g._t, { opacity: 1, duration: .4 }, tSa + 1.3 + i * .1));
    // 身边的人跟你说话，你都听不清
    a.turn(tl, tFr - .2, 1); a.talk(tl, tFr, 2); POP(tl, tb, tFr + .2); b.to(tl, tCa, .4, { head: 14, lean: -8 }); b.face(tl, tCa + .1, 'worry'); POP(tl, qm, tCa + .3);
    // 孩子要的，不是一张会说话的嘴，更是要一颗能听见神说话的心
    tl.to([...shops, ...hs, ...sb, tb, qm], { opacity: 0, duration: .6 }, tMo - .8); a.fade(tl, tMo - .8, 0, .6); b.fade(tl, tMo - .8, 0, .6);
    on(tl, g2, tMo - .2, .5); SHOW(tl, lMo, tMo + .1);
    on(tl, hh, tHe - .1, .5); on(tl, [lt, ray], tHe + .2, .8); SHOW(tl, lHe, tHe + .3); tl.to(g2, { opacity: .4, duration: .6 }, tHe + .3); sparkle(tl, svg, 700, 236, tHe + 1, { r: 30, c: '#ffe9b0' });
  };
})();
