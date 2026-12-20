// 第二十二讲（卷一第十六章上 · 人世间习俗的洪流真可怕）里每一个例子的火柴人动画（二）：第三句到第六句——
// 洪流几时枯竭（今天换了样子）、夏娃的子孙与十字架宝筏、课本里的优庇特、虚幻的雷声与今天的借口。
// 规矩同 fig24.js：神（包括耶稣、圣灵）只画成光，十字架只画空的十字架；神话里的神（优庇特）不画，只画课本、书页上的字和小记号（雷、王冠、碎了的心）。
// 圣经和历史里的人（夏娃、约翰·牛顿、威伯福斯）和比方里的人照常画成人；字都等说到的时候才出来；每一段从这一场开始就有画面。
(function () {
  const { mk, text, SHOW, GOLD, DRAW, grad } = window.AH;
  const { person, ground, bubble, POP, UNPOP, sparkle, haha, base, OPT, chair, desk, house, pen, DROP } = window.FIG;
  const { X, OK, QM, heartG, crown } = window.FIG13H;
  const { tEnter, P, on, crowdG, schoolG, rodG, screenG } = window.FIG16H;
  const { scrollG, bookG, openBookG, coinG, held, popIn, scaleG } = window.FIG17H;
  const { seaG, bob, panelG, at_ } = window.FIG18H;
  const { L, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND, tvG, phoneH, shipG } = window.FIG20H;
  const { LT } = window.FIG21H;
  const { treeG, crossG, homeG } = window.FIG22H;
  const { tagG, rayP } = window.FIG23BH;
  const { G0, carI, padI } = window.FIG23CH;
  const { swimmer, riverG, bigWaveG, shackleG, signG, pplI, RIVER } = window.FIG24H;
  const A = window.ANIMS;
  const HEARTC = '#e0a0a0', BOLTC = '#f3d38c', REDC = '#e0a08c';

  // ── 这一段新画的小东西 ──
  // 一台小电视（中心 (x, y)）
  const tvI = (par, x, y, s = 1) => { const g = G0(par, x, y);
    mk('rect', { x: x - 30 * s, y: y - 22 * s, width: 60 * s, height: 42 * s, rx: 4, fill: 'rgba(10,12,18,.9)', stroke: '#9fc6e8', 'stroke-width': 2 }, g);
    mk('rect', { x: x - 25 * s, y: y - 17 * s, width: 50 * s, height: 32 * s, rx: 2, fill: 'rgba(159,198,255,.25)' }, g);
    P(g, `M${x - 8 * s},${y - 22 * s} L${x - 18 * s},${y - 36 * s} M${x + 8 * s},${y - 22 * s} L${x + 18 * s},${y - 36 * s} M${x - 14 * s},${y + 20 * s} L${x - 20 * s},${y + 30 * s} M${x + 14 * s},${y + 20 * s} L${x + 20 * s},${y + 30 * s}`, { c: '#9fc6e8', w: 2 }); return g; };
  // 一道雷（上端 (x, y)，s 倍；先藏着）
  const boltP = (par, x, y, s = 1, c = BOLTC, w = 3) => P(par, `M${x},${y} l${-12 * s},${30 * s} l${14 * s},0 l${-12 * s},${34 * s}`, { c, w, op: 0 });
  // 碎了的心：{ h, crack }（都先藏着）
  const brokenHeart = (par, x, y, s = 12) => ({ h: heartG(par, x, y, s, { c: HEARTC, fill: 'rgba(224,160,160,.3)' }),
    crack: P(par, `M${x},${y - s * .5} l${-s * .3},${s * .45} l${s * .45},${s * .4} l${-s * .3},${s * .5}`, { c: HEARTC, w: 2, op: 0 }) });
  // 拿在手里的小东西（原点在手上）：一个果子 / 一个游戏手柄 / 一张纸
  const fruitH = par => { const g = held(mk('g', { opacity: 0 }, par)); mk('circle', { cx: 0, cy: -4, r: 7, fill: 'rgba(224,120,100,.6)', stroke: '#ec9a86', 'stroke-width': 1.8 }, g); P(g, 'M0,-11 l2,-5', { c: '#9fd39a', w: 1.6 }); return g; };
  const padH = par => { const g = held(mk('g', { opacity: 0 }, par)); gsap.set(padI(g, 0, -4, .5), { opacity: 1 }); return g; };
  const paperH = par => { const g = held(mk('g', { opacity: 0 }, par)); mk('rect', { x: -16, y: -40, width: 32, height: 42, rx: 2, fill: 'rgba(246,239,224,.16)', stroke: LIGHT, 'stroke-width': 1.8 }, g);
    [0, 1, 2].forEach(i => P(g, `M-10,${-32 + i * 9} L10,${-32 + i * 9}`, { c: 'rgba(217,201,168,.6)', w: 1.2 })); return g; };
  // 心里不安的“！”（中心 (x, y)）
  const bang = (par, x, y, c = BADL, sz = 44) => { const e = text(par, x, y, '！', { s: sz, c }); gsap.set(e, { opacity: 0 }); e._o = `${x} ${y - 12}`; return e; };
  // 来回摇（e 有 _o）：从 t0 到 t1，幅度 a 度，半个来回 per 秒
  const rock = (tl, e, t0, t1, a = 4, per = 1.2) => { const n = Math.max(1, Math.floor((t1 - t0) / per));
    tl.fromTo(e, { rotation: -a, svgOrigin: e._o }, { rotation: a, svgOrigin: e._o, duration: per, yoyo: true, repeat: n - 1, ease: 'sine.inOut', immediateRender: false }, t0); };
  // 浮在水上一上一下（从 t 到 t1）
  const floatY = (tl, e, t, t1, a = 7, per = .9) => { const n = Math.max(2, Math.round((t1 - t) / per)); tl.fromTo(e, { y: 0 }, { y: -a, duration: per, yoyo: true, repeat: n - 1, ease: 'sine.inOut', immediateRender: false }, t); };

  // ════════ 第三句 · 你几时才会枯竭 ════════
  // ── 奥古斯丁站在河边，看着一条往右流的河，问：什么时候才会干？年份牌“一千六百年前”；他淡出，换成今天一个拿着手机的孩子站在同一个地方；
  //    河还在流，只是河水换了颜色（换了样子）
  A.dry22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, WY = 250, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWh = OPT(AT, s, 'when', t0 + .6), tYr = OPT(AT, s, 'years', tWh + 2.2), tTo = OPT(AT, s, 'today', tYr + 2.6), tSh = OPT(AT, s, 'shape', tTo + 1.6);
    ground(svg, 30, 320, GY, { a: .3 });
    const rv = riverG(svg, 300, 980, WY, 3), rv2 = riverG(svg, 300, 980, WY, 3, '#c6a0e0');
    const au = person(svg, { x: 170, y: GY, h: 160, op: 0, hair: true, beard: true }); au.face(tl, 0, 'neutral', .01);
    const kid = person(svg, { x: 170, y: GY, h: 116, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01); const ph = phoneH(kid.root); kid.hold(ph, 1, 0, 0);
    const bQ = bubble(svg, 380, 96, 250, 52, 220, 200, { c: LIGHT, t: '什么时候才会干？', s: 20 });
    const yA = tagG(svg, 660, 120, '一千六百年前', SOFT), yB = tagG(svg, 660, 120, '今天', GOLD), lF = L(svg, 640, 390, '洪流还在流，只是换了样子', GOLD, 22);
    on(tl, rv.g, tE - .4, .6); rv.flow(tl, tE, tSh + .4); au.show(tl, tE - .3); au.breathe(tl, tE, tTo + 1); au.pose(tl, t0, 'think', .5);
    // 这股洪流，什么时候才会干？
    POP(tl, bQ, tWh); au.face(tl, tWh + .1, 'worry'); UNPOP(tl, bQ, tYr - .2);
    // 一千六百年前
    on(tl, yA, tYr, .4); au.face(tl, tYr + .4, 'neutral');
    // 今天：同一个地方，换成一个拿着手机的孩子；洪流还在流
    tl.to(yA, { opacity: 0, duration: .3 }, tTo); on(tl, yB, tTo + .1, .4); au.fade(tl, tTo, 0, .6);
    kid.pose(tl, tTo + .2, { a1: 30, e1: 120, head: 14 }, .01); kid.show(tl, tTo + .3); kid.breathe(tl, tTo + .3, tSh + 8); on(tl, ph, tTo + .3, .5); kid.face(tl, tTo + .4, 'look');
    // 只是换了样子：河水换了颜色
    tl.to([rv.g, rv.arrows], { opacity: 0, duration: 1 }, tSh); on(tl, rv2.g, tSh, 1); rv2.flow(tl, tSh, tSh + 8); SHOW(tl, lF, tSh + .3);
  };

  // ── 换了样子：河上一样一样浮起来——那时候，一卷“神话”的书；今天，一部刷不完的手机、一块“成功就等于有钱”的牌子、“只要我喜欢”“有什么不可以”两块牌子
  A.forms22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), WY = 300, tE = tEnter(AT, s), root = svg.ownerSVGElement || svg;
    const t0 = AT(s.at), tMy = OPT(AT, s, 'myth', t0 + .3), tTo = OPT(AT, s, 'today', tMy + 1.6), tVi = OPT(AT, s, 'video', tTo + .8), tMo = OPT(AT, s, 'money', tVi + 2), tLk = OPT(AT, s, 'like', tMo + 1.8), tLk2 = OPT(AT, s, 'like2', tLk + 1.2), tZ = tLk2 + 8;
    const rv = riverG(svg, 20, 980, WY, 3), XS = [150, 380, 610, 840];
    const it1 = G0(svg, XS[0], 230); gsap.set(scrollG(it1, XS[0], 230, 116, 70), { opacity: 1 }); text(it1, XS[0], 238, '神话', { s: 24, c: '#e0c8e0' });
    const it2 = G0(svg, XS[1], 215); gsap.set(screenG(it2, XS[1], 215, 76, 128), { opacity: 1 });
    const id = 'fd24_' + (root._uid || 0), cp = mk('clipPath', { id }, root.querySelector('defs')); mk('rect', { x: XS[1] - 34, y: 156, width: 68, height: 118 }, cp);
    const tiles = mk('g', {}, mk('g', { 'clip-path': `url(#${id})` }, it2)), TC = ['rgba(240,160,160,.45)', 'rgba(159,198,255,.45)', 'rgba(243,211,140,.45)', 'rgba(198,160,224,.45)'];
    for (let i = 0; i < 8; i++) { mk('rect', { x: XS[1] - 28, y: 160 + i * 38, width: 56, height: 32, rx: 3, fill: TC[i % 4] }, tiles); mk('path', { d: `M${XS[1] - 5},${170 + i * 38} l11,6 l-11,6 Z`, fill: 'rgba(255,255,255,.65)' }, tiles); }
    const it3 = G0(svg, XS[2], 215); gsap.set(tagG(it3, XS[2], 196, '成功就等于有钱', BOLTC), { opacity: 1 }); [0, 1, 2].forEach(i => gsap.set(coinG(it3, XS[2] - 24 + i * 24, 246, 11), { opacity: 1 }));
    const sg1 = signG(svg, XS[3], 190, '只要我喜欢', '#e8a0a0', 20), sg2 = signG(svg, XS[3], 244, '有什么不可以', '#e8a0a0', 20);
    const lT = L(svg, XS[0], 140, '那时候', SOFT, 22), lN = L(svg, 610, 110, '今天', GOLD, 24), lV = L(svg, XS[1], 384, '刷不完的短视频', LIGHT, 20);
    on(tl, rv.g, tE - .4, .6); rv.flow(tl, tE, tZ);
    // 那时候：课本里的神话
    SHOW(tl, lT, t0); popIn(tl, it1, tMy, .5); floatY(tl, it1, tMy + .5, tZ);
    // 今天：刷不完的短视频
    SHOW(tl, lN, tTo); popIn(tl, it2, tVi, .5); floatY(tl, it2, tVi + .5, tZ); SHOW(tl, lV, tVi + .3);
    { const n = Math.max(2, Math.round((tZ - tVi) / 1.4)); tl.fromTo(tiles, { y: 0 }, { y: -152, duration: 1.4, ease: 'none', repeat: n - 1, immediateRender: false }, tVi + .4); }
    // 成功就等于有钱
    popIn(tl, it3, tMo, .5); floatY(tl, it3, tMo + .5, tZ);
    // 只要我喜欢，有什么不可以
    popIn(tl, sg1, tLk, .45); popIn(tl, sg2, tLk2, .45); floatY(tl, sg1, tLk + .5, tZ); floatY(tl, sg2, tLk2 + .5, tZ);
  };

  // ── 比：左右两家，两个人站在门口；中间先比电视，再比车，再比孩子上的学校（一小一大两座学校）；比的东西换了，两个人胸口那颗“比”的心一直在
  A.compare22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTv = OPT(AT, s, 'tv', t0 + .8), tCa = OPT(AT, s, 'car', tTv + 1.8), tSc = OPT(AT, s, 'school', tCa + 1.8), tCh = OPT(AT, s, 'changed', tSc + 2.6), tHe = OPT(AT, s, 'heart', tCh + 1.2), tRv = OPT(AT, s, 'river', tHe + 8);
    ground(svg, 30, 970, GY, { a: .3 });
    const hA = house(svg, 100, GY, 130, 92, { rh: 46, op: 0 }).g, hB = house(svg, 900, GY, 130, 92, { rh: 46, op: 0 }).g;
    const pA = person(svg, { x: 230, y: GY, h: 150, op: 0, hair: true }), pB = person(svg, { x: 770, y: GY, h: 146, op: 0, dress: true, f: -1 }); [pA, pB].forEach(p => p.face(tl, 0, 'neutral', .01));
    const kA = person(svg, { x: 300, y: GY, h: 80, op: 0, kind: 'child', hair: true }), kB = person(svg, { x: 700, y: GY, h: 80, op: 0, kind: 'child', dress: true, f: -1 }); [kA, kB].forEach(p => p.face(tl, 0, 'neutral', .01));
    const tv = [tvI(svg, 400, 280, 1), tvI(svg, 600, 270, 1.4)], cr = [carI(svg, 400, 300, 1.1), carI(svg, 600, 296, 1.5)], sc = [schoolG(svg, 410, 330, 100, 70), schoolG(svg, 590, 330, 140, 100)];
    const lab = ['比谁家有电视', '比谁家有车', '比谁家的孩子上了哪一所学校'].map(t => L(svg, 500, 100, t, LIGHT, 22)), lC = L(svg, 500, 100, '比的东西换了', SOFT, 22);
    const hs = [pA, pB].map(p => { const [x, y] = p.chestAt(); const g = heartG(svg, x, y - 2, 17, { c: HEARTC, fill: 'rgba(224,160,160,.6)' }); text(g, x, y + 3, '比', { s: 16, c: '#fff0e8' }); return g; });
    const lH = L(svg, 500, 150, '那颗要比的心，一点都没有变', GOLD, 22), lR = L(svg, 500, 150, '水换了，河还是那条河', GOLD, 22);
    on(tl, [hA, hB], tE - .4, .6); [pA, pB].forEach((p, i) => { p.show(tl, tE - .3 + i * .1); p.breathe(tl, tE, tRv + 8); });
    // 比谁家有电视
    SHOW(tl, lab[0], tTv); tv.forEach((e, i) => popIn(tl, e, tTv + .3 + i * .4, .45)); pB.pose(tl, tTv + 1, 'point', .4); pB.face(tl, tTv + 1, 'grin'); pA.pose(tl, tTv + 1.2, 'cross', .4); pA.face(tl, tTv + 1.2, 'frown');
    // 比谁家有车
    tl.to([lab[0], ...tv], { opacity: 0, duration: .3 }, tCa - .1); SHOW(tl, lab[1], tCa); cr.forEach((e, i) => popIn(tl, e, tCa + .3 + i * .4, .45));
    pB.pose(tl, tCa + 1, 'cross', .4); pB.face(tl, tCa + 1, 'frown'); pA.pose(tl, tCa + 1.2, 'point', .4); pA.face(tl, tCa + 1.2, 'grin');
    // 比谁家的孩子上了哪一所学校
    tl.to([lab[1], ...cr], { opacity: 0, duration: .3 }, tSc - .1); SHOW(tl, lab[2], tSc); [kA, kB].forEach((k, i) => { k.show(tl, tSc + .2 + i * .1); k.breathe(tl, tSc, tRv + 8); });
    sc.forEach((e, i) => on(tl, e, tSc + .6 + i * .4, .5)); pA.pose(tl, tSc + 1.4, 'stand', .4); pB.pose(tl, tSc + 1.4, 'point', .4); pB.face(tl, tSc + 1.4, 'grin'); pA.face(tl, tSc + 1.6, 'worry');
    // 比的东西换了，那颗要比的心一点都没有变
    tl.to(lab[2], { opacity: 0, duration: .3 }, tCh - .1); SHOW(tl, lC, tCh); hs.forEach((h, i) => popIn(tl, h, tHe + i * .2, .45)); SHOW(tl, lH, tHe + .3);
    hs.forEach((h, i) => tl.to(h, { scale: 1.25, svgOrigin: h._o, duration: .45, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tHe + 1 + i * .2));
    // 水换了，河还是那条河
    tl.to(lH, { opacity: 0, duration: .4 }, tRv - .3); SHOW(tl, lR, tRv);
  };

  // ════════ 第四句 · 夏娃的子孙 · 十字架宝筏 ════════
  // ── 夏娃的子孙：左边一棵树；右边一排大大小小的人（所有人）；夏娃伸手摘下果子；从树下流出一条河，把人都带着往右，流进一片望不到边的暗海
  A.eve22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAl = OPT(AT, s, 'all', t0 + .4), tFr = OPT(AT, s, 'fruit', tAl + 1.8), tFl = OPT(AT, s, 'flow', tFr + 1.6), tWh = OPT(AT, s, 'where', tFl + 1.6), tSe = OPT(AT, s, 'sea', tWh + 1.2), tEd = OPT(AT, s, 'edge', tSe + 1.6);
    ground(svg, 20, 330, GY, { a: .3 });
    const tre = treeG(svg, 100, GY, 180); gsap.set(tre.fruits.slice(1), { opacity: 0 });
    const eve = person(svg, { x: 196, y: GY, h: 140, op: 0, dress: true, hair: true, f: -1 }); eve.face(tl, 0, 'neutral', .01); const fr = fruitH(eve.root); eve.hold(fr, 1, 0, 0);
    const pp = mk('g', { opacity: 0 }, svg); for (let i = 0; i < 14; i++) pplI(pp, 360 + (i % 7) * 46 + (i > 6 ? 23 : 0), GY - 4 - (i > 6 ? 40 : 0), i % 3 ? SOFT : LIGHT);
    const rp = pen(svg, `M120,${GY + 20} C260,${GY + 36} 380,${GY + 16} 520,${GY + 34} S800,${GY + 46} 1000,${GY + 34}`, { c: RIVER, w: 5, go: 0 });
    const root = svg.ownerSVGElement || svg, seaF = mk('rect', { x: 520, y: GY - 6, width: 480, height: 130, fill: grad(root.querySelector('defs'), 'ev24_' + (root._uid || 0), 'linearGradient', { x1: 520, y1: 0, x2: 680, y2: 0 }, [[0, '#14203a', 0], [1, '#14203a', .85]]), opacity: 0 }, svg), sea = seaG(svg, 560, 1000, GY - 6, 4, '#7d95b8');
    const lA = L(svg, 520, 90, '夏娃的子孙，就是所有人', LIGHT, 22), lS = L(svg, 780, 236, '无涯的苦海', BADL, 26), lW = L(svg, 780, 276, '一片望不到边的苦海', SOFT, 20);
    on(tl, tre.g, tE - .4, .6); eve.show(tl, tE - .3); eve.breathe(tl, tE, tEd + 8);
    // 夏娃的子孙，就是所有人
    on(tl, pp, tAl, .6); SHOW(tl, lA, tAl + .2);
    // 从夏娃吃了那个果子开始
    eve.pose(tl, tFr, 'reachUp', .5); tl.to(tre.fruits[0], { opacity: 0, duration: .3 }, tFr + .6); on(tl, fr, tFr + .6, .3); eve.pose(tl, tFr + .9, { a1: 40, e1: 120, head: 10 }, .5);
    // 这股洪流就开始流了，把人都带着往右
    DRAW(tl, rp, tFl, 2); tl.to(pp, { x: 140, y: 26, duration: 3, ease: 'power1.in' }, tFl + .8); tl.to(lA, { opacity: 0, duration: .4 }, tFl + .6);
    // 流进无涯的苦海：一片望不到边的苦海
    on(tl, [seaF, sea.g], tWh, 1); bob(tl, sea.ws, tWh, tEd + 10, 6); tl.to(pp, { opacity: .35, duration: 1.2 }, tSe); SHOW(tl, lS, tSe); SHOW(tl, lW, tEd);
  };

  // ── 十字架宝筏：左岸一个人，右岸远远一个亮着灯的家（家乡），中间是海；他跳下去游，游不过去，往下沉；
  //    上面一道光（基督只画成光），光里落下一块木筏，上面立着一个空的十字架；他爬上去，木筏托着他漂到对岸
  A.crossraft22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), WY = 300, BY = WY - 30, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRa = OPT(AT, s, 'raft', t0 + .8), tSh = OPT(AT, s, 'shore', tRa + 3), tHo = OPT(AT, s, 'home', tSh + 1.4), tSw = OPT(AT, s, 'swim', tHo + 2.4),
      tCh = OPT(AT, s, 'christ', tSw + 1.4), tWo = OPT(AT, s, 'wood', tCh + 1), tCa = OPT(AT, s, 'carry', tWo + 3);
    const banks = P(svg, `M0,${BY} L120,${BY} L150,${WY + 12} M1000,${BY} L880,${BY} L850,${WY + 12}`, { c: SAND, w: 3, op: 0 });
    const sea = seaG(svg, 150, 850, WY, 3, RIVER), hm = homeG(svg, 940, BY, .9);
    const me = person(svg, { x: 70, y: BY, h: 130, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const sw = swimmer(svg, 200, WY + 4, 130), lt = LT(svg, 500, 64, 34, 12);
    const raft = mk('g', { opacity: 0 }, svg); mk('rect', { x: 150, y: WY - 8, width: 150, height: 14, rx: 4, fill: 'rgba(138,106,74,.6)', stroke: WOOD, 'stroke-width': 2.4 }, raft);
    gsap.set(crossG(raft, 262, WY - 8, 120), { opacity: 1 }); const rider = person(raft, { x: 200, y: WY - 8, h: 110, op: 0, hair: true }); rider.face(tl, 0, 'content', .01);
    const ray = rayP(svg, 500, 80, 240, WY - 80, 5, .4);
    const lR = L(svg, 500, 400, '十字架宝筏', GOLD, 24), lS = L(svg, 330, 170, '自己游不过去', BADL, 22), lC = L(svg, 500, 400, '除非被基督的十字架托着', GOLD, 22);
    on(tl, [banks, sea.g], tE - .4, .6); on(tl, hm, tE - .2, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tSw + 1); bob(tl, sea.ws, tE, tCa + 10, 7);
    // 十字架宝筏：奥古斯丁常用的比方
    SHOW(tl, lR, tRa);
    // 站在海的这一边，望见了对岸的家乡
    me.pose(tl, tSh, 'open', .5); me.face(tl, tSh + .2, 'look'); hm.lit(tl, tHo); me.pose(tl, tHo + .2, 'point', .4); me.face(tl, tHo + .4, 'smile');
    // 中间隔着大海，自己游不过去：跳下去游，往下沉
    me.walk(tl, tSw - .7, 130, .5); me.fade(tl, tSw - .15, 0, .3); sw.p.show(tl, tSw - .1); sw.p.breathe(tl, tSw, tCa + 8); sw.p.face(tl, tSw + .2, 'worry');
    for (let i = 0; i < 4; i++) { const t = tSw + .3 + i * .5; sw.p.pose(tl, t, { a1: 150, e1: 20, a2: 30, e2: 40, lean: 14 }, .25); sw.p.pose(tl, t + .25, { a1: 30, e1: 40, a2: 150, e2: 20, lean: 14 }, .25); }
    sw.p.to(tl, tSw + .3, 2, { x: 250 }, 'none'); sw.p.to(tl, tSw + 2.3, 1, { x: 225, jump: -40 }); sw.p.pose(tl, tSw + 2.3, { a1: 160, e1: 10, a2: 150, e2: 20 }, .4); SHOW(tl, lS, tSw + .3); tl.to(lR, { opacity: 0, duration: .4 }, tSw);
    // 基督来了：一道光
    on(tl, lt, tCh, .8);
    // 给了我们一块木头，就是祂的十字架
    on(tl, ray, tWo, .5); tl.fromTo(raft, { opacity: 0, y: -170 }, { opacity: 1, y: 0, duration: 1.4, ease: 'power2.out', immediateRender: false }, tWo + .2); tl.to(ray, { opacity: 0, duration: .6 }, tWo + 1.8);
    tl.to(lS, { opacity: 0, duration: .4 }, tWo + 1); sw.p.fade(tl, tWo + 1.5, 0, .4); rider.pose(tl, tWo + 1.5, { a1: 80, e1: 30, a2: 60, e2: 30 }, .01); rider.show(tl, tWo + 1.6);
    // 没有人能渡过这片世界的海，除非被基督的十字架托着：漂到对岸
    SHOW(tl, lC, tCa); tl.to(raft, { x: 540, duration: 3.4, ease: 'sine.inOut' }, tCa + .2); tl.to(raft, { y: -6, duration: .85, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tCa + .2);
    rider.pose(tl, tCa + 3.6, 'open', .5); rider.face(tl, tCa + 3.7, 'happy');
  };

  // ── 救生艇：风浪里一个人在水里挣扎，被拉上一条橙色的救生艇；艇不会沉，可是浪还是打过来——他湿了、晕了、害怕；最后整条艇被冲得摇摇晃晃
  A.lifeboat22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), WY = 290, BX = 480, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNe = OPT(AT, s, 'noteasy', t0 + .3), tWa = OPT(AT, s, 'waves', tNe + 1.8), tSa = OPT(AT, s, 'saved', tWa + 2.4), tNs = OPT(AT, s, 'nosink', tSa + 1.6),
      tWe = OPT(AT, s, 'wet', tNs + 1.8), tDz = OPT(AT, s, 'dizzy', tWe + .8), tCh = OPT(AT, s, 'christian', tDz + 1.4), tSk = OPT(AT, s, 'shake', tCh + 1.6);
    const sea = seaG(svg, 0, 1000, WY, 4, RIVER), sw = swimmer(svg, 700, WY + 4, 120);
    const bt = mk('g', { opacity: 0 }, svg); bt._o = `${BX} ${WY}`;
    const man = person(bt, { x: BX, y: WY - 6, h: 120, op: 0, hair: true }); man.face(tl, 0, 'worry', .01);
    mk('path', { d: `M${BX - 120},${WY - 36} L${BX + 120},${WY - 36} Q${BX + 108},${WY + 10} ${BX + 76},${WY + 14} L${BX - 76},${WY + 14} Q${BX - 108},${WY + 10} ${BX - 120},${WY - 36} Z`, fill: 'rgba(214,110,58,.62)', stroke: '#f0a070', 'stroke-width': 3, 'stroke-linejoin': 'round' }, bt);
    P(bt, `M${BX - 112},${WY - 22} L${BX + 112},${WY - 22}`, { c: '#ffd0a8', w: 2 }); [-80, 0, 80].forEach(dx => mk('circle', { cx: BX + dx, cy: WY - 6, r: 6, fill: 'none', stroke: '#ffd0a8', 'stroke-width': 1.8 }, bt));
    const wv = bigWaveG(svg, 170, WY + 30, 180, 210), wv2 = bigWaveG(svg, 170, WY + 30, 200, 220);
    const drops = mk('g', { opacity: 0 }, svg); for (let i = 0; i < 10; i++) mk('path', { d: DROP(BX - 70 + i * 15, WY - 150 + (i % 3) * 14, 4), fill: 'rgba(180,210,240,.7)' }, drops);
    const lN = L(svg, 500, 60, '不易渡过', GOLD, 26), lS = L(svg, 480, 396, '这艘船不会沉', GREEN, 22), lC = L(svg, 500, 60, '基督徒也是这样', GOLD, 24);
    on(tl, sea.g, tE - .4, .6); on(tl, bt, tE - .3, .6); bob(tl, sea.ws, tE, tSk + 8, 8); rock(tl, bt, tE, tSk - .2, 3, 1.2);
    sw.p.show(tl, tE - .2); sw.p.breathe(tl, tE, tSa + 1); sw.p.face(tl, tE, 'worry'); sw.p.pose(tl, tE, { a1: 160, e1: 10, a2: 150, e2: 20 }, .4);
    // 他说的是“不易渡过”
    SHOW(tl, lN, tNe);
    // 上了船，不等于海上就没有浪了
    on(tl, wv, tWa, .5); tl.fromTo(wv, { x: 0 }, { x: 320, duration: 2, ease: 'power1.in', immediateRender: false }, tWa); tl.to(wv, { opacity: 0, duration: .5 }, tWa + 1.7);
    // 一个人被救上了救生艇
    sw.p.to(tl, tSa, .8, { x: 600 }); sw.p.fade(tl, tSa + .7, 0, .3); man.to(tl, tSa + .7, .01, { jump: -30 }); man.show(tl, tSa + .8, .5); man.to(tl, tSa + .9, .6, { jump: 0 });
    // 他得救了，这艘船不会沉
    SHOW(tl, lS, tNs); man.face(tl, tNs + .2, 'neutral');
    // 浪还是会打过来：他还是会湿、会晕、会害怕
    on(tl, wv2, tWe - .9, .4); tl.fromTo(wv2, { x: 0 }, { x: 300, duration: 1.4, ease: 'power1.in', immediateRender: false }, tWe - .9); tl.to(wv2, { opacity: 0, duration: .4 }, tWe + .3);
    on(tl, drops, tWe, .2); tl.to(drops, { y: 90, duration: .9, ease: 'power1.in' }, tWe); tl.to(drops, { opacity: 0, duration: .3 }, tWe + .7); man.face(tl, tWe, 'blank');
    man.face(tl, tDz, 'tired'); man.to(tl, tDz, .6, { head: 18, lean: 6 }); man.to(tl, tDz + .6, .6, { head: -14, lean: -6 }); man.face(tl, tDz + 1.2, 'worry'); man.pose(tl, tDz + 1.2, 'tense', .4);
    // 基督徒也是这样：还是会被冲得摇摇晃晃
    tl.to(lN, { opacity: 0, duration: .3 }, tCh - .2); SHOW(tl, lC, tCh); rock(tl, bt, tSk, tSk + 4, 9, .55);
  };

  // ── 约翰·牛顿：一艘船（甲板上一副锁链：贩卖黑奴）；大风暴，船快沉了，他跪下来向光呼求；船没有沉，他开始信主；
  //    可是他还是当了好几年贩奴船的船长（“大家都这样”的牌子拉着船）；很多年后，他拿着一张纸公开反对奴隶交易，年轻的威伯福斯站在他旁边
  A.newton22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), WY = 300, SX = 330, DY = WY - 36, GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSl = OPT(AT, s, 'sailor', t0 + 2.2), tSt = OPT(AT, s, 'storm', tSl + 2), tCr = OPT(AT, s, 'cry', tSt + 1.6), tNs = OPT(AT, s, 'nosink', tCr + 1.6),
      tCp = OPT(AT, s, 'captain', tNs + 2.6), tPu = OPT(AT, s, 'pull', tCp + 2.2), tOp = OPT(AT, s, 'oppose', tPu + 2.6), tWb = OPT(AT, s, 'wilber', tOp + 1.6);
    const sky = mk('rect', { x: 0, y: 0, width: 1000, height: WY, fill: 'rgba(8,10,18,.6)', opacity: 0 }, svg);
    const sea = seaG(svg, 0, 1000, WY, 3, RIVER), sh = mk('g', { opacity: 0 }, svg); sh._o = `${SX} ${WY}`; gsap.set(shipG(sh, SX, WY, 2.6, 0), { opacity: 1 });
    const nw = person(sh, { x: SX - 60, y: DY, h: 100, op: 0, hair: true }); nw.face(tl, 0, 'neutral', .01);
    const ch = shackleG(sh, SX + 72, DY - 22, .9), tgC = tagG(sh, SX - 60, DY - 132, '船长', BADL);
    const bolt = boltP(svg, 660, 40, 2.4, '#fff0b0', 4), lt = LT(svg, 140, 70, 30, 12), ray = rayP(svg, 146, 84, SX - 60, DY - 70, 4, .45), wv = bigWaveG(svg, 640, WY + 30, 200, 220);
    const lN = L(svg, SX, 60, '写《奇异恩典》的约翰·牛顿', LIGHT, 20), lS = L(svg, SX, 92, '贩卖黑奴的水手', BADL, 18);
    const sg = signG(svg, 780, 170, '大家都这样', SOFT, 20), pull = P(svg, `M${SX + 124},${WY - 40} Q600,${WY - 70} 700,190`, { c: SOFT, w: 2.4, dash: '8 6', op: 0 });
    const gd = ground(svg, 450, 950, GY, { a: .3, op: 0 }), old = person(svg, { x: 640, y: GY, h: 150, op: 0, hair: true }); old.face(tl, 0, 'neutral', .01); const pa = paperH(old.root); old.hold(pa, 1, 0, 0);
    const ch2 = shackleG(svg, 700, 150, 1), xs = at_(X(svg, 700, 164, 54), 700, 146), wb = person(svg, { x: 820, y: GY, h: 126, op: 0, hair: true, f: -1 }); wb.face(tl, 0, 'neutral', .01);
    const lO = L(svg, 640, 410, '公开地反对奴隶交易', GOLD, 22), lW = L(svg, 830, 220, '年轻的威伯福斯', LIGHT, 20);
    on(tl, sea.g, tE - .4, .6); on(tl, sh, tE - .3, .6); nw.show(tl, tE - .2); nw.breathe(tl, tE, tOp + 1); bob(tl, sea.ws, tE, tOp + 2, 5); rock(tl, sh, tE, tSt, 2, 1.4);
    // 写《奇异恩典》的约翰·牛顿
    SHOW(tl, lN, t0 + .2);
    // 年轻的时候是贩卖黑奴的水手
    popIn(tl, ch, tSl, .4); SHOW(tl, lS, tSl + .2);
    // 大西洋里遇到了大风暴，眼看就要沉了
    on(tl, sky, tSt - .2, .6); tl.to([lN, lS], { opacity: 0, duration: .4 }, tSt); on(tl, bolt, tSt + .2, .1); tl.to(bolt, { opacity: .1, duration: .15, yoyo: true, repeat: 3 }, tSt + .35); tl.to(bolt, { opacity: 0, duration: .3 }, tSt + 1.3);
    on(tl, wv, tSt + .3, .4); tl.fromTo(wv, { x: 0 }, { x: -220, duration: 1.6, ease: 'power1.in', immediateRender: false }, tSt + .3); tl.to(wv, { opacity: 0, duration: .4 }, tSt + 1.6);
    rock(tl, sh, tSt, tNs, 11, .6); nw.face(tl, tSt + .4, 'wow'); nw.pose(tl, tSt + .4, 'tense', .3);
    // 他第一次真心向神呼求
    nw.pose(tl, tCr, 'kneelPray', .6); nw.face(tl, tCr + .2, 'sad'); on(tl, lt, tCr + .2, .8); on(tl, ray, tCr + .6, .6);
    // 船没有沉，他开始信主
    tl.to(sky, { opacity: 0, duration: 1 }, tNs); tl.to(sh, { rotation: 0, svgOrigin: sh._o, duration: .8 }, tNs); tl.to(ray, { opacity: 0, duration: .6 }, tNs + 1.6); nw.face(tl, tNs + .4, 'content'); nw.pose(tl, tNs + 1.2, 'stand', .6);
    // 信主之后，他还是做了好几年贩卖奴隶的船长
    popIn(tl, tgC, tCp, .45); tl.to(ch, { scale: 1.3, svgOrigin: ch._o, duration: .4, yoyo: true, repeat: 1 }, tCp + .6); nw.face(tl, tCp + .3, 'neutral');
    // 那股“大家都这样”的洪流，还是在拉着他
    popIn(tl, sg, tPu, .45); on(tl, pull, tPu + .3, .4); tl.to(sh, { x: 60, duration: 2, ease: 'sine.inOut' }, tPu + .4);
    // 又过了很多年，公开地反对奴隶交易
    tl.to([sh, sea.g, sg, pull, lt], { opacity: 0, duration: .8 }, tOp - .4); on(tl, gd, tOp, .5); old.show(tl, tOp + .2); old.breathe(tl, tOp, tWb + 8); on(tl, pa, tOp + .4, .3); old.pose(tl, tOp + .4, { a1: 70, e1: 60 }, .4);
    popIn(tl, ch2, tOp + .6, .4); popIn(tl, xs, tOp + 1, .4); SHOW(tl, lO, tOp + .4);
    // 前面讲的那位威伯福斯，年轻的时候，就得到了他的鼓励
    wb.show(tl, tWb); wb.breathe(tl, tWb, tWb + 8); SHOW(tl, lW, tWb + .2); old.pose(tl, tWb + .5, 'reach', .5); old.face(tl, tWb + .6, 'smile'); wb.nod(tl, tWb + 1, 2); wb.face(tl, tWb + 1, 'content');
  };

  // ── 我已经胜了世界：海中一块大石头上立着一个空的十字架（发光）；浪从两边打过来，十字架不动；
  //    十字架的道理：左岸一个人指着笑（愚拙），右岸一个人跪下来，身上有光（神的大能）
  A.overcome22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), WY = 300, SY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTr = OPT(AT, s, 'trouble', t0 + .6), tCh = OPT(AT, s, 'cheer', tTr + 1.8), tWo = OPT(AT, s, 'world', tCh + 1.4), tCo = OPT(AT, s, 'cor', tWo + 2), tFo = OPT(AT, s, 'fool', tCo + 2), tPw = OPT(AT, s, 'power', tFo + 1.6);
    const banks = P(svg, `M0,${SY} L210,${SY} L250,${WY + 24} M1000,${SY} L790,${SY} L750,${WY + 24}`, { c: SAND, w: 3, op: 0 }), sea = seaG(svg, 240, 760, WY, 3, RIVER);
    const rk = P(svg, `M420,${WY + 30} Q430,${WY - 24} 470,${WY - 36} L530,${WY - 36} Q570,${WY - 24} 580,${WY + 30} Z`, { c: STONE, w: 3, fill: 'rgba(120,120,128,.35)', op: 0 }), cr = crossG(svg, 500, WY - 36, 160);
    const wvL = bigWaveG(svg, 300, WY + 30, 150, 170), wvR = bigWaveG(svg, 700, WY + 30, 150, 170); gsap.set(wvR, { scaleX: -1, svgOrigin: `700 ${WY}` });
    const scoff = person(svg, { x: 130, y: SY, h: 124, op: 0, hair: true }), kn = person(svg, { x: 870, y: SY, h: 124, op: 0, dress: true, f: -1 }); [scoff, kn].forEach(p => p.face(tl, 0, 'neutral', .01));
    const ray = rayP(svg, 520, 140, 860, SY - 70, 4, .4), lW = L(svg, 500, 56, '我已经胜了世界', GOLD, 26), lF = L(svg, 130, 372, '愚拙', BADL, 22), lP = L(svg, 870, 372, '神的大能', GOLD, 22);
    on(tl, [banks, sea.g], tE - .4, .6); on(tl, [rk, cr], tE - .2, .8); bob(tl, sea.ws, tE, tPw + 8, 7);
    // 这世上，你们有苦难：浪从两边打过来
    [wvL, wvR].forEach((w, i) => { on(tl, w, tTr + i * .6, .4); tl.fromTo(w, { x: 0 }, { x: i ? -110 : 110, duration: 1.2, ease: 'power1.in', immediateRender: false }, tTr + i * .6); tl.to(w, { opacity: 0, duration: .4 }, tTr + i * .6 + 1); });
    // 但你们可以放心，我已经胜了世界
    tl.to(cr, { scale: 1.1, svgOrigin: cr._o, duration: .6, yoyo: true, repeat: 1 }, tCh + .2); SHOW(tl, lW, tWo); sparkle(tl, svg, 500, WY - 140, tWo + .3, { r: 40 });
    // 十字架的道理：在那灭亡的人为愚拙，在我们得救的人却为神的大能
    [scoff, kn].forEach((p, i) => { p.show(tl, tCo + i * .2); p.breathe(tl, tCo, tPw + 8); });
    scoff.pose(tl, tFo, 'point', .4); scoff.face(tl, tFo + .1, 'laugh'); haha(tl, svg, 170, 170, tFo + .2, 1.6); SHOW(tl, lF, tFo + .3);
    kn.pose(tl, tPw, 'kneelPray', .6); kn.face(tl, tPw + .2, 'content'); on(tl, ray, tPw + .4, .6); SHOW(tl, lP, tPw + .3);
  };

  // ════════ 第五句 · 课本里的优庇特 ════════
  // ── 在你那里：一条河（这股洪流）上漂着一本打开的大课本；书页上只有字和小记号——“优庇特”“众神之王”、一个小王冠、一道雷；
  //    雷一闪，劈向一个小小的人形记号（谁犯了错就劈谁）；后来书页上冒出一颗碎了的心（勾引别人的妻子），旁边一个红色的问号
  A.jupiter22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), WY = 340, BX = 500, BY = 210, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRv = OPT(AT, s, 'river', t0 + .8), tSc = OPT(AT, s, 'school', tRv + 1.2), tKg = OPT(AT, s, 'king', tSc + 1.6), tTh = OPT(AT, s, 'thunder', tKg + 2.6),
      tSt = OPT(AT, s, 'strike', tTh + 1.4), tBu = OPT(AT, s, 'but', tSt + 2), tWf = OPT(AT, s, 'wife', tBu + 1.4), tZ = tWf + 8;
    const rv = riverG(svg, 20, 980, WY, 3), bk = mk('g', { opacity: 0 }, svg); bk._o = `${BX} ${BY}`; gsap.set(openBookG(bk, BX, BY, 3.6), { opacity: 1 });
    const kg = mk('g', { opacity: 0 }, bk); text(kg, BX - 72, BY + 2, '优庇特', { s: 26, c: '#e0c8e0' }); text(kg, BX - 72, BY + 36, '众神之王', { s: 18, c: SOFT });
    const cw = crown(bk, BX - 72, BY - 34, .9), bolt = boltP(bk, BX + 50, BY - 62, 1.3, BOLTC, 3.4), man = mk('g', { opacity: 0 }, bk); pplI(man, BX + 100, BY + 44, SOFT);
    const bh = brokenHeart(bk, BX + 92, BY + 18, 22), qm = at_(QM(svg, 700, 190, 44, REDC), 700, 176);
    const lY = L(svg, 500, 60, '在你那里', GOLD, 24), lS = L(svg, 500, 400, '当时学校里的课本', LIGHT, 20);
    on(tl, rv.g, tE - .4, .6); SHOW(tl, lY, t0);
    // 就是在这股洪流里
    rv.flow(tl, tRv, tZ);
    // 在当时学校里的课本里
    popIn(tl, bk, tSc, .6); SHOW(tl, lS, tSc + .3); floatY(tl, bk, tSc + .6, tZ, 8, 1);
    // 优庇特，是罗马神话里面的众神之王
    on(tl, kg, tKg, .6); popIn(tl, cw, tKg + .5, .4);
    // 他手里拿着雷霆
    on(tl, bolt, tTh, .4);
    // 谁犯了错，他就打雷劈谁
    on(tl, man, tSt, .3); tl.to(bolt, { scale: 1.25, svgOrigin: `${BX + 44} ${BY - 30}`, duration: .15, yoyo: true, repeat: 3 }, tSt + .5); sparkle(tl, bk, BX + 100, BY + 34, tSt + .7, { r: 26, c: '#fff0b0' });
    tl.to(man, { x: 4, duration: .06, yoyo: true, repeat: 7 }, tSt + .7);
    // 可是这位众神之王，一次又一次地去勾引别人的妻子
    tl.to(man, { opacity: 0, duration: .4 }, tBu); on(tl, bh.h, tWf, .4); on(tl, bh.crack, tWf + .5, .3); popIn(tl, qm, tWf + 1.2, .4);
  };

  // ── 课堂：左边老师（手里一根戒尺）站在黑板前，黑板上只有一道雷和一颗碎了的心；四个七八岁的孩子坐着，一句一句跟着背；
  //    背得好的孩子，老师点头（✓）；背不出来的孩子挨了一下；最后上面一行字：这就是当时最好的教育
  A.class22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKi = OPT(AT, s, 'kids', t0 + .8), tTe = OPT(AT, s, 'teacher', tKi + 1.8), tRe = OPT(AT, s, 'recite', tTe + 1), tTh = OPT(AT, s, 'thunder', tRe + 1.2), tWf = OPT(AT, s, 'wife', tTh + 1.2),
      tPr = OPT(AT, s, 'praise', tWf + 1.8), tBe = OPT(AT, s, 'beat', tPr + 1.4), tBs = OPT(AT, s, 'best', tBe + 1.6);
    const bd = mk('g', { opacity: 0 }, svg); mk('rect', { x: 40, y: 110, width: 210, height: 130, rx: 4, fill: 'rgba(28,48,40,.88)', stroke: WOOD, 'stroke-width': 3 }, bd);
    const bolt = boltP(svg, 100, 130, 1.4, BOLTC, 3), bh = brokenHeart(svg, 190, 172, 20);
    const tch = person(svg, { x: 300, y: GY, h: 160, op: 0, hair: true }); tch.face(tl, 0, 'neutral', .01); const rod = rodG(tch.root, 64); gsap.set(rod, { opacity: 0 }); tch.hold(rod, 1, 0, 0, -70);
    const XS = [470, 580, 690, 800], kids = XS.map((x, i) => { const k = person(svg, { x, y: GY, h: 88 + (i % 2) * 6, op: 0, kind: 'child', hair: i !== 2, dress: i === 2, f: -1 }); k.face(tl, 0, 'neutral', .01); return k; });
    const chs = kids.map((k, i) => chair(svg, k, XS[i], GY, -1, { op: 0 })); kids.forEach(k => { svg.appendChild(k.outer); k.pose(tl, 0, 'sit', .01); });
    const ok = at_(OK(svg, XS[1], 236, 36), XS[1], 224), lK = L(svg, 640, 150, '七八岁的孩子', SOFT, 20), lB = L(svg, 600, 70, '这就是当时最好的教育', GOLD, 24);
    on(tl, bd, tE - .4, .6); tch.show(tl, tE - .3); tch.breathe(tl, tE, tBs + 8); on(tl, rod, tE - .2, .4);
    // 一班七八岁的孩子，坐在教室里
    on(tl, chs, tKi - .1, .4); kids.forEach((k, i) => { k.show(tl, tKi + i * .12); k.breathe(tl, tKi, tBs + 8); }); SHOW(tl, lK, tKi + .3);
    // 老师领着大家，一句一句地背
    tch.pose(tl, tTe, 'point', .4); tch.face(tl, tTe, 'talk'); tl.to(lK, { opacity: 0, duration: .4 }, tRe);
    kids.forEach((k, i) => k.talk(tl, tRe + .1 + i * .05, Math.max(1.5, tPr - tRe - .4), 'talk', 'neutral'));
    // 众神之王怎么打雷，又怎样去勾引别人的妻子
    on(tl, bolt, tTh, .4); on(tl, bh.h, tWf, .4); on(tl, bh.crack, tWf + .4, .3);
    // 背得好，老师夸
    tch.nod(tl, tPr, 2); tch.face(tl, tPr, 'smile'); popIn(tl, ok, tPr + .2, .4); kids[1].face(tl, tPr + .3, 'happy');
    // 背不出来就会挨打
    tl.to(ok, { opacity: 0, duration: .3 }, tBe - .2); tch.face(tl, tBe, 'angry'); tch.walk(tl, tBe, 400, .5); tch.pose(tl, tBe + .5, { a1: 170, e1: 10 }, .3); tch.pose(tl, tBe + .85, { a1: 80, e1: 10 }, .15);
    sparkle(tl, svg, 446, GY - 70, tBe + 1, { r: 24, c: '#ffd6b0' }); kids[0].face(tl, tBe + 1, 'cry'); kids[0].tears(tl, tBe + 1.1, 2.4); kids[0].to(tl, tBe + 1, .3, { lean: -8 });
    // 这就是当时最好的教育
    SHOW(tl, lB, tBs);
  };

  // ── 今天的“课本”：一个孩子坐在地上，拿着游戏手柄看电视（动画片、游戏）；屏幕里一个角色（普通的火柴人），头上冒出“最酷的那个角色”；
  //    旁边弹出“最会骗人”“最会报复”两张牌；孩子站起来，学他的样子
  A.cartoon22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, TX = 640, TY = 190, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCt = OPT(AT, s, 'cartoon', t0 + 2), tGa = OPT(AT, s, 'game', tCt + 1), tCo = OPT(AT, s, 'cool', tGa + 1), tLi = OPT(AT, s, 'lie', tCo + 1.4), tRv = OPT(AT, s, 'revenge', tLi + 1.2);
    ground(svg, 60, 940, GY, { a: .3 });
    const tv = tvG(svg, TX, TY, 360, 230), hero = person(tv.scr, { x: TX - 50, y: TY + 104, h: 150, op: 0, hair: true }); hero.face(tl, 0, 'grin', .01);
    const kid = person(svg, { x: 240, y: GY, h: 96, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01); kid.pose(tl, 0, 'sitFloor', .01); const pd = padH(kid.root); kid.hold(pd, 1, 0, 0);
    const tgA = tagG(svg, 300, 120, '动画片', SOFT), tgG = tagG(svg, 300, 170, '游戏', SOFT), tgC = tagG(svg, TX - 50, TY - 84, '最酷的那个角色', GOLD), tgL = tagG(svg, TX + 102, TY - 8, '最会骗人', BADL), tgR = tagG(svg, TX + 102, TY + 48, '最会报复', BADL);
    on(tl, [tv.g, tv.lit], tE - .4, .6); kid.show(tl, tE - .3); kid.breathe(tl, tE, tRv + 8); hero.show(tl, tE); hero.breathe(tl, tE, tRv + 8);
    // 很多动画片、很多游戏里
    popIn(tl, tgA, tCt, .4); popIn(tl, tgG, tGa, .4); on(tl, pd, tGa + .2, .3);
    // 最酷的那个角色
    popIn(tl, tgC, tCo, .45); hero.pose(tl, tCo + .2, 'up', .4); hero.hop(tl, tCo + .3, 8, 1); kid.face(tl, tCo + .4, 'wow');
    // 常常是最会骗人、最会报复的那一个
    popIn(tl, tgL, tLi, .4); hero.pose(tl, tLi + .1, 'cross', .4); hero.face(tl, tLi + .1, 'grin');
    popIn(tl, tgR, tRv, .4); hero.pose(tl, tRv + .1, 'point', .3); hero.face(tl, tRv + .1, 'angry');
    // 孩子跟着学
    kid.pose(tl, tRv + 1, 'stand', .5); kid.pose(tl, tRv + 1.6, 'point', .3); kid.face(tl, tRv + 1.6, 'grin');
  };

  // ════════ 第六句 · 虚幻的雷声 · 借口 ════════
  // ── 矛盾：上面一块牌子“一个神”；左格“审判官”（一道雷、一架天平），右格“犯奸淫的人”（一颗碎了的心）；中间一个等号，一道红线划过去：矛盾
  A.both22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tJu = OPT(AT, s, 'judge', t0 + 1), tAd = OPT(AT, s, 'adult', tJu + 2.6), tCo = OPT(AT, s, 'contra', tAd + 1.6);
    const tg = tagG(svg, 500, 60, '一个神', SOFT), pans = [270, 730].map(x => panelG(svg, x, 230, 300, 220));
    const ar = [P(svg, 'M450,80 L330,116', { c: SOFT, w: 2, op: 0 }), P(svg, 'M550,80 L670,116', { c: SOFT, w: 2, op: 0 })];
    const bolt = boltP(svg, 220, 140, 1.6, BOLTC, 3.4), sc = scaleG(svg, 320, 166, 90), bh = brokenHeart(svg, 730, 210, 40);
    const l1 = L(svg, 270, 320, '用雷霆惩罚罪恶的审判官', LIGHT, 18), l2 = L(svg, 730, 320, '犯奸淫的人', LIGHT, 20);
    const eq = P(svg, 'M478,226 L522,226 M478,244 L522,244', { c: SOFT, w: 4, op: 0 }), sl = P(svg, 'M514,206 L486,264', { c: REDC, w: 4, op: 0 }), lC = L(svg, 500, 396, '这两样放在一起，是矛盾的', GOLD, 22);
    pans.forEach((p, i) => on(tl, p, tE - .4 + i * .1, .5)); on(tl, tg, t0, .4);
    // 用雷霆惩罚罪恶的审判官
    on(tl, ar[0], tJu, .4); on(tl, bolt, tJu + .2, .4); on(tl, sc.g, tJu + .4, .5); tl.to(sc.beam, { rotation: 8, svgOrigin: sc.o, duration: .5, yoyo: true, repeat: 1 }, tJu + .9); SHOW(tl, l1, tJu + .3);
    // 又是犯奸淫的人
    on(tl, ar[1], tAd, .4); on(tl, bh.h, tAd + .2, .4); on(tl, bh.crack, tAd + .6, .3); SHOW(tl, l2, tAd + .3);
    // 这两样放在一起，是矛盾的
    on(tl, eq, tCo - .2, .3); on(tl, sl, tCo + .3, .2); sparkle(tl, svg, 500, 235, tCo + .3, { r: 30, c: '#ffc8b0' }); SHOW(tl, lC, tCo + .3);
  };

  // ── 虚幻的雷声，真正的罪：左边一张纸上用虚线画的雷（编出来的），后来纸揉成一团；右边一个人背着家走开（门口的妻子伤心，一颗碎了的心）——罪是真的；
  //    他头上贴着“借口”的牌子，气泡：“连众神之王都这样”“我又算得了什么呢？”
  A.fakethunder22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPh = OPT(AT, s, 'phrase', t0 + 1.4), tMa = OPT(AT, s, 'made', tPh + 2.4), tRe = OPT(AT, s, 'real', tMa + 1.2), tFa = OPT(AT, s, 'fake', tRe + 1.6), tEx = OPT(AT, s, 'excuse', tFa + 1.4),
      tSa = OPT(AT, s, 'say', tEx + 2), tSa2 = OPT(AT, s, 'say2', tSa + 2.2);
    ground(svg, 380, 980, GY, { a: .3 });
    const pg = mk('g', { opacity: 0 }, svg); pg._o = '190 220'; mk('rect', { x: 100, y: 110, width: 180, height: 220, rx: 4, fill: 'rgba(246,239,224,.12)', stroke: LIGHT, 'stroke-width': 2 }, pg);
    const fb = P(pg, 'M200,140 L170,215 L205,215 L175,300', { c: BOLTC, w: 4, dash: '10 8' });
    const hs = house(svg, 880, GY, 150, 110, { rh: 50, op: 0 }).g, wife = person(svg, { x: 860, y: GY, h: 140, op: 0, dress: true, hair: true, f: -1 }); wife.face(tl, 0, 'neutral', .01);
    const man = person(svg, { x: 760, y: GY, h: 156, op: 0, hair: true, f: -1 }); man.face(tl, 0, 'neutral', .01);
    const bh = brokenHeart(svg, 860, 196, 16), tg = tagG(svg, 650, 176, '借口', BADL);
    const l1 = L(svg, 190, 362, '虚幻的雷声', SOFT, 20), l3 = L(svg, 190, 394, '雷声是编出来的', SOFT, 18), l2 = L(svg, 730, 60, '真正的奸淫', BADL, 20), l4 = L(svg, 730, 92, '人犯的罪是真的', BADL, 20);
    const b1 = bubble(svg, 330, 92, 280, 52, 590, 214, { c: BADL, t: '连众神之王都这样', s: 20 }), b2 = bubble(svg, 330, 92, 280, 52, 590, 214, { c: BADL, t: '我又算得了什么呢？', s: 20 });
    on(tl, pg, tE - .4, .6); on(tl, hs, tE - .3, .6); wife.show(tl, tE - .2); wife.breathe(tl, tE, tSa2 + 8); man.show(tl, tE - .2); man.breathe(tl, tE, tSa2 + 8);
    // “虚幻的雷声”，引出了“真正的奸淫”
    SHOW(tl, l1, tPh); man.walk(tl, tPh + .6, 610, 2.2); wife.face(tl, tPh + 1, 'sad'); wife.pose(tl, tPh + 1, 'reach', .5); SHOW(tl, l2, tPh + 1.2);
    // 雷声是编出来的
    SHOW(tl, l3, tMa); tl.to(fb, { opacity: .3, duration: .4, yoyo: true, repeat: 3 }, tMa + .2);
    // 可是人犯的罪是真的
    on(tl, bh.h, tRe, .4); on(tl, bh.crack, tRe + .4, .3); SHOW(tl, l4, tRe + .2); wife.tears(tl, tRe + .3, 3);
    // 神话里的神是假的：纸揉成一团
    tl.to(pg, { scale: .3, rotation: 40, opacity: .4, svgOrigin: pg._o, duration: .8, ease: 'power2.in' }, tFa + .2); tl.to([l1, l3], { opacity: 0, duration: .4 }, tFa + .2);
    // 可是人拿它当做借口，是真的
    popIn(tl, tg, tEx, .45); man.face(tl, tEx + .3, 'grin');
    // 连众神之王都这样，我一个凡人，又算得了什么呢？
    POP(tl, b1, tSa); man.talk(tl, tSa, 1.4, 'talk', 'grin'); man.pose(tl, tSa, 'shrug', .4); UNPOP(tl, b1, tSa2 - .25); POP(tl, b2, tSa2); man.talk(tl, tSa2, 1.4, 'talk', 'grin');
  };

  // ── 今天的借口：左边一本写着“优庇特”的书，打叉（今天不读了）；中间一个人，头上一块“借口”的牌子；
  //    气泡一个接一个：“明星都这样。”（几颗星）“电影里的主角，也是为了真爱才离开家的。”（一卷胶片）“大家都这样，凭什么这么说我？”（一群人）
  A.excuses22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSm = OPT(AT, s, 'same', t0 + 2.4), tSt = OPT(AT, s, 'star', tSm + 1.4), tMv = OPT(AT, s, 'movie', tSt + 1.4), tAl = OPT(AT, s, 'all', tMv + 3);
    ground(svg, 60, 940, GY, { a: .3 });
    const bk = bookG(svg, 150, 250, 74, 100, '#c8a0c8'); text(bk, 154, 256, '优庇特', { s: 16, c: '#e0c8e0' }); const xb = at_(X(svg, 150, 264, 46), 150, 248);
    const me = person(svg, { x: 470, y: GY, h: 160, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01); const tg = tagG(svg, 470, 170, '借口', BADL);
    const b1 = bubble(svg, 720, 100, 200, 54, 516, 236, { c: BADL, t: '明星都这样。', s: 20 }), b2 = bubble(svg, 720, 100, 400, 54, 516, 236, { c: BADL, t: '电影里的主角，也是为了真爱才离开家的。', s: 18 }),
      b3 = bubble(svg, 720, 100, 330, 54, 516, 236, { c: BADL, t: '大家都这样，凭什么这么说我？', s: 19 });
    const stars = mk('g', { opacity: 0 }, svg); [[640, 196], [720, 178], [800, 196]].forEach(([x, y]) => text(stars, x, y, '★', { s: 26, c: BOLTC }));
    const film = mk('g', { opacity: 0 }, svg); mk('rect', { x: 650, y: 170, width: 140, height: 50, rx: 3, fill: 'rgba(20,20,26,.85)', stroke: SOFT, 'stroke-width': 2 }, film);
    for (let i = 0; i < 6; i++) [174, 210].forEach(y => mk('rect', { x: 658 + i * 22, y, width: 10, height: 6, fill: SOFT }, film));
    const cw = crowdG(svg, 640, 900, 330, 6);
    on(tl, bk, tE - .4, .5); me.show(tl, tE - .3); me.breathe(tl, tE, tAl + 8);
    // 今天的人，不读优庇特了
    popIn(tl, xb, t0 + .8, .4); tl.to(bk, { opacity: .35, duration: .5 }, t0 + 1.2);
    // 可是借口的样子还是没有变
    popIn(tl, tg, tSm, .45); me.face(tl, tSm + .2, 'grin');
    // “明星都这样。”
    POP(tl, b1, tSt); on(tl, stars, tSt + .3, .4); me.pose(tl, tSt, 'shrug', .4);
    // “电影里的主角，也是为了真爱才离开家的。”
    UNPOP(tl, b1, tMv - .25); tl.to(stars, { opacity: 0, duration: .3 }, tMv - .25); POP(tl, b2, tMv); on(tl, film, tMv + .3, .4); me.pose(tl, tMv, 'open', .4);
    // “大家都这样，凭什么这么说我？”
    UNPOP(tl, b2, tAl - .25); tl.to(film, { opacity: 0, duration: .3 }, tAl - .25); POP(tl, b3, tAl); on(tl, cw, tAl + .3, .5); me.pose(tl, tAl, 'cross', .4); me.face(tl, tAl, 'frown');
  };

  // ── 抄作业：一张长桌，一个孩子侧着身子偷看同桌的本子在抄；老师从后面走过来，按住他（被抓了），他头上一个“！”；
  //    孩子：“我们班一半的人都抄了。”；他心里想的是一颗暗暗的心（本来就想做）；右上一个金框（体面的榜样），框里几个小人影
  A.copy22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCa = OPT(AT, s, 'caught', t0 + 1.2), tHa = OPT(AT, s, 'half', tCa + 1.6), tHe = OPT(AT, s, 'heart', tHa + 2), tMo = OPT(AT, s, 'model', tHe + 1.6);
    const dk = desk(svg, 380, 640, GY - 66, GY, { op: 0 });
    const kid = person(svg, { x: 430, y: GY, h: 96, op: 0, kind: 'child', hair: true }), nb = person(svg, { x: 590, y: GY, h: 92, op: 0, kind: 'child', dress: true, f: -1 }); [kid, nb].forEach(p => p.face(tl, 0, 'neutral', .01));
    const chs = [chair(svg, kid, 430, GY, 1, { op: 0 }), chair(svg, nb, 590, GY, -1, { op: 0 })]; [kid, nb].forEach(p => { svg.appendChild(p.outer); p.pose(tl, 0, 'sit', .01); });
    const bks = [470, 530].map(x => mk('rect', { x: x - 20, y: GY - 76, width: 40, height: 10, rx: 2, fill: 'rgba(246,239,224,.3)', stroke: LIGHT, 'stroke-width': 1.6, opacity: 0 }, svg));
    const tch = person(svg, { x: 90, y: GY, h: 160, op: 0, hair: true }); tch.face(tl, 0, 'frown', .01);
    const bg = bang(svg, 440, 250), b1 = bubble(svg, 250, 100, 290, 54, 410, 250, { c: BADL, t: '我们班一半的人都抄了。', s: 20 });
    const th = bubble(svg, 560, 170, 100, 80, 460, 262, { c: SOFT, kind: 'think' }), hk = heartG(svg, 560, 172, 18, { c: '#8a7a92', fill: 'rgba(60,40,70,.75)' });
    const fr = mk('g', { opacity: 0 }, svg); fr._o = '820 140'; mk('rect', { x: 740, y: 80, width: 160, height: 120, rx: 4, fill: 'rgba(40,32,20,.5)', stroke: GOLD, 'stroke-width': 4 }, fr); mk('rect', { x: 750, y: 90, width: 140, height: 100, rx: 2, fill: 'none', stroke: 'rgba(243,211,140,.6)', 'stroke-width': 1.6 }, fr);
    [780, 820, 860].forEach(x => pplI(fr, x, 150, BOLTC)); const lM = L(svg, 820, 230, '体面的榜样', GOLD, 20);
    on(tl, [dk, ...chs], tE - .4, .5); [kid, nb].forEach((p, i) => { p.show(tl, tE - .3 + i * .1); p.breathe(tl, tE, tMo + 8); }); on(tl, bks, tE - .2, .4);
    // 偷看同桌的本子在抄
    kid.to(tl, t0, .5, { lean: 14, head: 12 }); kid.gesture(tl, t0 + .5, Math.max(.8, tCa - t0 - .6), .6);
    // 一个孩子抄作业被抓了
    tch.show(tl, tCa - 1); tch.breathe(tl, tCa - 1, tMo + 8); tch.walk(tl, tCa - .9, 350, 1); tch.pose(tl, tCa + .2, 'reach', .4); popIn(tl, bg, tCa + .3, .35); kid.to(tl, tCa + .3, .3, { lean: 0, head: 0 }); kid.face(tl, tCa + .3, 'wow');
    // “我们班一半的人都抄了。”
    tl.to(bg, { opacity: 0, duration: .3 }, tHa - .2); POP(tl, b1, tHa); kid.talk(tl, tHa, 1.4, 'talk', 'worry'); tch.face(tl, tHa + .6, 'angry');
    // 人心里本来就想做的事
    UNPOP(tl, b1, tHe - .2); POP(tl, th, tHe); on(tl, hk, tHe + .3, .4); tl.to(hk, { scale: 1.2, svgOrigin: hk._o, duration: .4, yoyo: true, repeat: 3 }, tHe + .7);
    // 最喜欢替它找一个体面的榜样
    popIn(tl, fr, tMo, .5); SHOW(tl, lM, tMo + .3); kid.pose(tl, tMo + .4, 'sit', .4, { a1: 140, e1: 10 }); kid.face(tl, tMo + .4, 'grin');
  };

  // ── 雅各书：上面一团光（真正的神）；一个人举着“借口”的牌子往上递，光不收，牌子消失、打叉；他说“是神试探我”，也打叉；
  //    然后他胸口伸出一根线（自己的私欲），线那头是一个挂着诱饵的钩子，把他一步步往前拉
  A.james22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tJa = OPT(AT, s, 'james', t0 + 2), tNg = OPT(AT, s, 'notgod', tJa + 1.2), tCn = OPT(AT, s, 'cannot', tNg + 1.6), tOw = OPT(AT, s, 'own', tCn + 3), tLu = OPT(AT, s, 'lure', tOw + 1.4);
    ground(svg, 60, 940, GY, { a: .3 });
    const lt = LT(svg, 300, 70, 36, 12), me = person(svg, { x: 330, y: GY, h: 160, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const tg = held(tagG(me.root, 0, -12, '借口', BADL)); me.hold(tg, 1, 0, 0);
    const xT = at_(X(svg, 330, 160, 44), 330, 146), b1 = bubble(svg, 540, 120, 220, 52, 380, 214, { c: LIGHT, t: '是神试探我', s: 20 }), xB = at_(X(svg, 610, 130, 48), 610, 114);
    const hook = mk('g', { opacity: 0 }, svg); P(hook, 'M780,0 L780,200 q0,24 -16,24 q-14,0 -14,-14', { c: STONE, w: 2.4 }); gsap.set(coinG(hook, 764, 240, 12), { opacity: 1 });
    const rope = P(svg, 'M342,282 Q560,310 752,240', { c: '#d9b87c', w: 2.4, op: 0 }), lO = L(svg, 560, 404, '被自己的私欲牵引诱惑', GOLD, 22);
    me.show(tl, tE - .3); me.breathe(tl, tE, tLu + 8);
    // 真正的神，不会给我们这种借口
    on(tl, lt, tE, .8); on(tl, tg, t0 + .2, .3); me.pose(tl, t0 + .3, { a1: 160, e1: 20 }, .5); me.face(tl, t0 + .5, 'grin');
    tl.to(tg, { opacity: 0, duration: .5 }, t0 + 1.4); popIn(tl, xT, t0 + 1.4, .35); me.pose(tl, t0 + 1.7, 'stand', .4); me.face(tl, t0 + 1.8, 'worry');
    // 不可说：我是被神试探
    tl.to(xT, { opacity: 0, duration: .3 }, tNg - .3); POP(tl, b1, tNg); me.talk(tl, tNg, 1, 'talk', 'neutral'); me.pose(tl, tNg, 'pointUp', .4);
    // 因为神不能被恶试探，他也不试探人
    popIn(tl, xB, tCn, .4); UNPOP(tl, b1, tCn + 1.6); tl.to(xB, { opacity: 0, duration: .3 }, tCn + 1.6); me.pose(tl, tCn + 1.6, 'stand', .4);
    // 各人被试探，乃是被自己的私欲牵引诱惑的
    on(tl, hook, tOw - .4, .5); on(tl, rope, tOw, .5); me.face(tl, tOw + .3, 'look'); me.pose(tl, tOw + .4, 'reach', .4);
    me.walk(tl, tLu, 480, 2.4, { stride: 18 }); tl.to(rope, { attr: { d: 'M492,282 Q630,300 752,240' }, duration: 2.4, ease: 'power2.inOut' }, tLu); SHOW(tl, lO, tLu + .2);
  };

  // ── 罗马书：路边立着一块警告牌（神判定这样行事的人是当死的）；一个人看了一眼，还是往右边的暗处走；走到暗处回头招手，叫后面两个人也来，还拍手叫好
  A.romans1_22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKn = OPT(AT, s, 'know', t0 + 1.4), tDo = OPT(AT, s, 'do', tKn + 2.6), tOt = OPT(AT, s, 'others', tDo + 1.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const dark = mk('rect', { x: 650, y: 30, width: 350, height: 380, fill: 'rgba(0,0,0,.5)', opacity: 0 }, svg);
    const sg = mk('g', { opacity: 0 }, svg); sg._o = `440 ${GY}`; P(sg, `M440,${GY} L440,${GY - 120}`, { c: WOOD, w: 4 });
    mk('path', { d: `M440,${GY - 226} L512,${GY - 116} L368,${GY - 116} Z`, fill: 'rgba(224,160,140,.2)', stroke: REDC, 'stroke-width': 3, 'stroke-linejoin': 'round' }, sg); text(sg, 440, GY - 130, '！', { s: 40, c: REDC });
    const lK = L(svg, 440, 110, '神判定这样行事的人是当死的', BADL, 18), lO = L(svg, 500, 410, '还喜欢别人去行', BADL, 22);
    const ld = person(svg, { x: 270, y: GY, h: 150, op: 0, hair: true }), fs = [80, 160].map((x, i) => person(svg, { x, y: GY, h: 140 - i * 6, op: 0, hair: i === 0, dress: i === 1 })); [ld, ...fs].forEach(p => p.face(tl, 0, 'neutral', .01));
    on(tl, dark, tE - .4, .6); [ld, ...fs].forEach((p, i) => { p.show(tl, tE - .3 + i * .1); p.breathe(tl, tE, tOt + 8); });
    // 他们虽然知道神判定这样行事的人是当死的
    popIn(tl, sg, tKn, .5); SHOW(tl, lK, tKn + .3); ld.pose(tl, tKn + .4, 'think', .5); ld.face(tl, tKn + .5, 'look'); ld.nod(tl, tKn + 1.4, 1);
    // 然而他们不但自己去行
    ld.pose(tl, tDo, 'stand', .3); ld.face(tl, tDo, 'grin'); ld.walk(tl, tDo + .1, 740, 2);
    // 还喜欢别人去行：回头招手，后面的人也跟着来，他拍手叫好
    ld.turn(tl, tOt, -1); ld.pose(tl, tOt + .1, 'wave', .3); ld.waveHand(tl, tOt + .3, 1.4); SHOW(tl, lO, tOt + .2);
    fs.forEach((p, i) => { p.face(tl, tOt + .5, 'smile'); p.walk(tl, tOt + .6 + i * .2, 640 + i * 56, 2.6); });
    for (let k = 0; k < 4; k++) { const t = tOt + 2.2 + k * .36; ld.pose(tl, t, { a1: 70, e1: 100, a2: 70, e2: 100 }, .16); ld.pose(tl, t + .18, { a1: 60, e1: 130, a2: 60, e2: 130 }, .16); }
  };

  window.FIG24BH = { tvI, boltP, brokenHeart, fruitH, padH, paperH, bang, rock, floatY, HEARTC, BOLTC, REDC };
})();
