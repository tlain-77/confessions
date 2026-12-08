// 第二十讲（卷一第十四章）例子的火柴人动画（三）：第九句到收尾（律法的压力、好奇心乱跑、浪子、有益的辛酸、诗篇、希伯来书、
// 加拉太书、加尔文、律法不能救人、戒尺管不住心、这一章的两半、留一个问题、下一章）。
// 画法、约定同 fig22.js：神只画成光（不画人形、不画手、不画鸽子）；十字架永远是空的；浪子的比喻里不画父亲；
// 例子都是真实的事（圣经、历史、日常生活）；字都等说到的时候才出来。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, rgba, base, OPT, desk, chair, rain } = window.FIG;
  const { hide, fadeOut, X, OK, QM, heartG } = window.FIG13H;
  const { rodG, bedG, sofaG, fireG, flicker, heartEmpty, heartGold, tEnter, P, on, drawOn } = window.FIG16H;
  const { purseG, scrollG, openBookG, barsG, sackG, chainG, cloudG, arrowP, held, popIn } = window.FIG17H;
  const { crossMk, beamG, ropeG, panelG, at_ } = window.FIG18H;
  const { fall, along, shipG, abacusG, mirrorG, crackP, bookH, scrollH, L, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND, SIT, READ, WRITE20 } = window.FIG20H;
  const { LT } = window.FIG21H;
  const { pigG, troughG, fenceG, homeG, treeG, tabletsG, crossG, lampG, cupH, magH, flyG, boxH, cookieJar, thornG, rulerG, sayB, GALL, GRAYN } = window.FIG22H;
  const A = window.ANIMS;
  const MOM = '#e8c8b0';

  // ── 这一部分用到的小东西 ──
  // 毒气：从 (x, y) 往上冒的几缕（颜色 c）
  const fumes = (tl, par, x, y, t, d = 2, c = GALL) => { for (let i = 0; i < Math.max(2, Math.round(d / .5)); i++) { const p = P(par, `M${x + (i % 2 ? 8 : -8)},${y} q-7,-11 0,-22 q7,-11 0,-22`, { c, w: 2.2, op: 0 });
      tl.fromTo(p, { opacity: 0, y: 4 }, { opacity: .85, y: -10, duration: .35, immediateRender: false }, t + i * .5); tl.to(p, { opacity: 0, y: -34, duration: .55 }, t + i * .5 + .35); } };
  // 剪枝的剪子（拿在手里：原点在手上）
  const shearsH = par => { const g = held(mk('g', {}, par));
    P(g, 'M0,0 L24,-9 M0,0 L24,5', { c: '#cfdbe6', w: 2.6 }); P(g, 'M0,0 L-13,-6 M0,0 L-13,7', { c: WOOD, w: 3.6 }); return g; };
  // 罪：几块暗斑（中心 (x, y)，大小 r）
  const spotsG = (par, x, y, r = 16, n = 4) => { const g = mk('g', { opacity: 0 }, par);
    [[-.55, -.5], [.5, -.2], [-.2, .5], [.6, .7], [0, -1.1]].slice(0, n).forEach(([dx, dy], i) => mk('ellipse', { cx: x + dx * r, cy: y + dy * r, rx: r * (.34 + (i % 2) * .12), ry: r * (.26 + (i % 3) * .06), fill: 'rgba(36,32,38,.88)', stroke: '#6f6a70', 'stroke-width': 1.2 }, g));
    g._o = `${x} ${y}`; return g; };
  // 鹅毛笔（中心 (x, y)）
  const quillG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 18 * s},${y + 20 * s} Q${x - 4 * s},${y - 8 * s} ${x + 20 * s},${y - 24 * s} Q${x + 8 * s},${y + 2 * s} ${x - 18 * s},${y + 20 * s} Z`, fill: 'rgba(242,227,194,.25)', stroke: LIGHT, 'stroke-width': 2 }, g);
    P(g, `M${x - 18 * s},${y + 20 * s} l-7,9`, { c: LIGHT, w: 2.2 }); g._o = `${x} ${y}`; return g; };
  // 抱着的纸箱（小一号；原点在手上，箱子在手上面一点，不挡脸）
  const boxS = (par, k = .6) => { const g = held(mk('g', { opacity: 0 }, par)), b = mk('g', { transform: `scale(${k})` }, g);
    mk('rect', { x: -26, y: -30, width: 52, height: 34, rx: 2, fill: 'rgba(191,174,146,.35)', stroke: WOOD, 'stroke-width': 2.2 }, b);
    P(b, 'M-8,-30 q-4,-16 4,-24 M2,-30 q8,-14 16,-16', { c: GREEN, w: 2.2 }); mk('rect', { x: -20, y: -42, width: 14, height: 13, fill: 'rgba(246,239,224,.75)', stroke: LIGHT, 'stroke-width': 1.2 }, b); return g; };
  // 被子：按宽度画（盖住从胸口到脚；花纹线不会伸到被子外面）
  const quilt2 = (par, x0, x1, top, hg = 38, sw = 2.4) => { const g = mk('g', { opacity: 0 }, par), w = x1 - x0;
    mk('path', { d: `M${x0},${top} Q${x0 + w * .06},${top - hg} ${x0 + w * .3},${top - hg - 2} L${x1 - w * .16},${top - hg + 4} Q${x1},${top - hg + 8} ${x1},${top} Z`, fill: 'rgba(30,30,44,.96)', stroke: '#a9b6cc', 'stroke-width': sw }, g);
    P(g, `M${x0 + w * .42},${top - hg + 10} Q${x0 + w * .62},${top - hg + 20} ${x1 - w * .1},${top - hg + 9}`, { c: '#7d889c', w: 1.4 });
    return g; };
  // 暗下去的心（中心 (x, y)）
  const heartDark = (par, x, y, s) => at_(heartG(par, x, y, s, { fill: 'rgba(70,66,70,.85)', c: GRAYN, w: 2.2 }), x, y);
  // 立在地上的一块牌子：两块石版（律法）
  const signG = (par, x, gy, s = .7) => { const g = mk('g', { opacity: 0 }, par), ty = gy - 120;
    P(g, `M${x},${gy} L${x},${ty + 30 * s}`, { c: WOOD, w: 4 }); gsap.set(tabletsG(g, x, ty, s), { opacity: 1 }); g._o = `${x} ${ty}`; g.ty = ty; return g; };
  // 让小孩子的手刚好握住大人的手：在 kid 的一只手的角度里找最近的那一个
  const holdHands = (tl, ad, ia, kid, ik) => { const [hx, hy] = ad.handAt(ia); let best = null;
    for (let a = -175; a <= 175; a += 3) for (let e = -40; e <= 60; e += 4) { const st = { ...kid.cur, ['a' + ik]: a, ['e' + ik]: e }, [x, y] = kid.handAt(ik, st), d = (x - hx) ** 2 + (y - hy) ** 2; if (!best || d < best.d) best = { d, a, e }; }
    kid.pose(tl, 0, { ['a' + ik]: best.a, ['e' + ik]: best.e }, .01); return best; };

  // ════════ 第九句 ════════
  // ── 他没有停在“自由最好”：奥古斯丁坐在桌边写，头上一行“自由最好”，又加了一个＋；神啊（神只画成光），你用你的法律（两块石版）：
  //    从老师的戒尺，一直到殉道者的酷刑（铁栏、锁链）；用压力约束好奇心的乱跑：一个孩子东跑西跑，跑到栅栏前停下
  A.notstop20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFr = OPT(AT, s, 'free', t0 + 2.1), tAd = OPT(AT, s, 'add', tFr + 1.3), tLa = OPT(AT, s, 'law', tAd + 1.5), tRu = OPT(AT, s, 'ruler', tLa + 2.8), tMa = OPT(AT, s, 'martyr', tRu + 1.7), tRn = OPT(AT, s, 'run', tMa + 2.3);
    ground(svg, 60, 940, GY, { a: .3 });
    const aug = person(svg, { x: 120, y: GY, h: 180, op: 0, beard: true }); aug.pose(tl, 0, 'sit', .01, WRITE20); aug.face(tl, 0, 'look', .01);
    const ch = chair(svg, aug, 120, GY, 1); hide(ch); const top = GY - aug.SH - 30, dk = desk(svg, 158, 306, top, GY); hide(dk);
    const bk = openBookG(svg, 214, top - 12, .7), pen = P(svg, `M236,${top - 10} l22,-30`, { c: LIGHT, w: 2.4, op: 0 });
    const lFr = L(svg, 200, 150, '“自由最好”', GOLD, 26), plus = at_(L(svg, 342, 164, '＋', GOLD, 42), 342, 150);
    const lt = LT(svg, 640, 62, 30, 10), tb = tabletsG(svg, 640, 150, .8), lLa = L(svg, 756, 158, '你的法律', GOLD, 24);
    const lk = P(svg, `M372,140 Q480,70 604,66`, { c: GOLD, w: 2.2, dash: '5 6', op: 0 });
    const rd = rulerG(svg, 500, 268, -18, 96), lRu = L(svg, 500, 318, '老师的戒尺', SOFT, 22);
    const bars = barsG(svg, 820, 300, 96, 112), chn = chainG(svg, 820, 262), lMa = L(svg, 820, 334, '殉道者的酷刑', SOFT, 22);
    const ar = arrowP(svg, 566, 262, 756, 252, { c: SOFT, w: 2.2 }), lk1 = P(svg, 'M618,186 L524,244', { c: GOLD, w: 2, dash: '5 6', op: 0 }), lk2 = P(svg, 'M664,186 L796,192', { c: GOLD, w: 2, dash: '5 6', op: 0 });
    const kid = person(svg, { x: 430, y: GY, h: 100, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'grin', .01);
    const trail = P(svg, `M380,${GY - 8} q25,-22 50,0 t50,0 t50,0 t50,0 t50,0 t50,0`, { c: SOFT, w: 2, dash: '4 7', op: 0 });
    const fc = fenceG(svg, 772, 860, GY, 72), fg = glow(svg, 816, GY - 40, 70, { a: .5 }), lk3 = P(svg, `M656,186 L806,${GY - 78}`, { c: GOLD, w: 2, dash: '5 6', op: 0 });
    const lRn = L(svg, 520, 300, '约束好奇心的乱跑', GOLD, 24);
    on(tl, [ch, dk, bk], tE - .4, .5); aug.show(tl, tE - .3); aug.breathe(tl, tE, tRn + 6); on(tl, pen, tE, .3);
    tl.to(pen, { x: 6, duration: .25, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tE + .2);
    // 自由最好
    SHOW(tl, lFr, tFr + .1); aug.face(tl, tFr, 'smile'); aug.nod(tl, tFr + .2, 1, 8);
    // 他马上加了一句：抬头，添上一个＋，又低头写
    aug.to(tl, tAd - .1, .4, { head: -6 }); popIn(tl, plus, tAd + .2, .45); aug.to(tl, tAd + .8, .4, { head: 18 }); aug.face(tl, tAd + .6, 'look');
    tl.to(pen, { x: 6, duration: .25, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tAd + 1);
    // 神啊，你用你的法律：一团光，光下面两块石版
    on(tl, lt, tLa - .4, .7); on(tl, lk, tLa - .1, .5); popIn(tl, tb, tLa + .3, .55); SHOW(tl, lLa, tLa + .6);
    // 从老师的戒尺……
    on(tl, lk1, tRu - .3, .4); on(tl, rd, tRu, .4); SHOW(tl, lRu, tRu + .4); tl.to(rd, { rotation: -12, svgOrigin: '546 253', duration: .16, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tRu + .4);
    // ……一直到殉道者的酷刑
    drawOn(tl, ar, tMa - .3, .6); on(tl, lk2, tMa - .1, .4); on(tl, [bars, chn], tMa, .5); SHOW(tl, lMa, tMa + .5);
    // 用压力来约束好奇心的乱跑：孩子东跑西跑，跑到栅栏前停住
    fadeOut(tl, [rd, lRu, ar, bars, chn, lMa, lk1, lk2], tRn - .6, .5);
    on(tl, fc, tRn - .3, .5); kid.show(tl, tRn - .4); kid.breathe(tl, tRn, tRn + 6); drawOn(tl, trail, tRn, 1.2); kid.walk(tl, tRn - .1, 730, 1.3, { amp: 1.4 }); kid.hop(tl, tRn + .2, 10, 2, .2);
    on(tl, lk3, tRn + .9, .4); on(tl, fg, tRn + 1.1, .6); kid.face(tl, tRn + 1.1, 'wow'); kid.to(tl, tRn + 1.25, .3, { x: 714 }); kid.pose(tl, tRn + 1.5, 'relax', .4); kid.face(tl, tRn + 1.9, 'smile');
    SHOW(tl, lRn, tRn + 1.3);
  };

  // ── 好奇心也会乱跑：孩子拿着放大镜朝光走，一只蝴蝶飞过，他转身追着跑，一头撞进荆棘（跑错了地方）；
  //    第十三章：他坐在地上读故事——船开走了，岸上起了火（狄多的故事；不画神祇），他读得哭了
  A.runoff20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRn = OPT(AT, s, 'run', t0 + 2), tWr = OPT(AT, s, 'wrong', tRn + 2.3), tCh = OPT(AT, s, 'ch13', tWr + 1.5), tDi = OPT(AT, s, 'dido', tCh + 1.5);
    ground(svg, 60, 940, GY, { a: .3 });
    const lt = LT(svg, 862, 96, 34, 10), way = P(svg, `M540,${GY - 3} L840,${GY - 3}`, { c: GOLD, w: 2.4, dash: '6 9', op: 0 });
    const kid = person(svg, { x: 500, y: GY, h: 112, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'smile', .01);
    const mg = magH(kid.root); kid.hold(mg, 1, 0, 0); kid.pose(tl, 0, 'stand', .01, { a1: 36, e1: 40 });
    const fly = flyG(svg, 650, 250, 1.1);
    const th = thornG(svg, 226, GY, 130), xx = at_(X(svg, 226, 236, 54), 226, 216), lWr = L(svg, 226, 168, '跑错了地方', BADL, 24);
    const l13 = L(svg, 110, 56, '第十三章', SOFT, 22);
    const pn = panelG(svg, 500, 176, 250, 150);
    P(pn, `M386,226 q14,-6 28,0 t28,0 t28,0 t28,0 t28,0`, { c: '#7fa7c8', w: 1.8 }); P(pn, 'M528,226 L612,226', { c: SAND, w: 2 });
    const sh = shipG(pn, 446, 222, .6, 3); gsap.set(sh, { opacity: 1 }); const fi = fireG(pn, 574, 224, 4, 48, 56); gsap.set(fi.g, { opacity: 1 });
    const lDi = L(svg, 500, 82, '狄多的故事', SOFT, 24);
    const sc = scrollH(kid.root, 40, 26); kid.hold(sc, 1, 4, -4);
    on(tl, [lt, way], tE - .4, .6); kid.show(tl, tE - .3); kid.breathe(tl, tE, tDi + 5);
    // 好奇心虽然好：拿着放大镜东看西看，朝光那边走
    kid.walk(tl, t0 + .2, 590, 1.2); kid.face(tl, t0 + .8, 'happy'); kid.to(tl, t0 + 1.4, .4, { head: -10 });
    // 人的好奇心也会乱跑：一只蝴蝶飞过，他转身追着跑
    on(tl, fly, tRn - .5, .4); fly.flap(tl, tRn - .5, 3.4); along(tl, fly, tRn - .2, 2.5, [650, 250], [420, 120], [240, 290]);
    kid.to(tl, tRn - .3, .3, { head: 0 }); kid.walk(tl, tRn, 304, 2.2, { amp: 1.3 }); kid.face(tl, tRn + .2, 'grin');
    // 跑错了地方：一头撞进荆棘里，坐在地上哭
    on(tl, th, tRn + 1, .5); kid.pose(tl, tWr - .2, 'sitFloor', .35); kid.face(tl, tWr, 'cry'); kid.shakeBody(tl, tWr + .1, .8, 1); popIn(tl, xx, tWr + .1, .45); SHOW(tl, lWr, tWr + .3);
    fadeOut(tl, fly, tWr + .2, .5);
    // 第十三章：坐在地上读故事
    SHOW(tl, l13, tCh + .1); fadeOut(tl, [xx, lWr], tCh - .1, .5); tl.to(th, { opacity: .4, duration: .6 }, tCh);
    tl.to(mg, { opacity: 0, duration: .3 }, tCh + .15); kid.turn(tl, tCh + .2, 1); kid.pose(tl, tCh + .3, 'sitFloor', .45, { a1: 66, e1: 46, a2: 58, e2: 52, head: 14 }); on(tl, sc, tCh + .6, .4); kid.face(tl, tCh + .5, 'look');
    // 他的好奇心跑到了狄多的故事里：船开走了，岸上起了火；他读得哭了
    on(tl, pn, tDi - .4, .6); flicker(tl, fi, tDi, tDi + 3.4); tl.to(sh, { x: -34, duration: 3, ease: 'sine.inOut' }, tDi); SHOW(tl, lDi, OPT(AT, s, 'dl', tDi + 1.6) + .15);
    kid.face(tl, tDi + .8, 'cry'); kid.tears(tl, tDi + 1, 2.4);
  };

  // ── 所以神也用压力（光，三道金线）：① 老师的戒尺（孩子坐在桌前，戒尺敲桌子）；② 生活里的苦难（乌云下大雨，背着粮袋走路的人）；
  //    ③ 殉道者所受的酷刑（铁栏里跪着祷告的人，手上锁链，心里亮着）
  A.pressure20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRu = OPT(AT, s, 'ruler', t0 + 2.1), tLi = OPT(AT, s, 'life', tRu + 1.3), tMa = OPT(AT, s, 'martyr', tLi + 1.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const lt = LT(svg, 500, 60, 34, 12), lks = [[196, 200], [500, 160], [804, 176]].map(([x, y]) => P(svg, `M${500 + (x - 500) * .1},92 L${x},${y}`, { c: GOLD, w: 2, dash: '5 7', op: 0 }));
    // ① 老师的戒尺
    const kid = person(svg, { x: 150, y: GY, h: 110, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, SIT); kid.face(tl, 0, 'worry', .01);
    const kc = chair(svg, kid, 150, GY, 1); hide(kc); const kt = GY - kid.SH - 22, kd = desk(svg, 178, 268, kt, GY); hide(kd);
    const rd = rulerG(svg, 236, kt - 34, -30, 84), l1 = L(svg, 196, 412, '老师的戒尺', SOFT, 22);
    // ② 生活里的苦难
    const man = person(svg, { x: 466, y: GY, h: 160, op: 0 }); man.pose(tl, 0, 'carry', .01, { lean: 20, head: 14, a1: 30, e1: 70, a2: 24, e2: 76 }); man.face(tl, 0, 'tired', .01);
    const sk = sackG(man.root, -16, -man.LEG + 4, 1); gsap.set(sk, { opacity: 1 });
    const cl = cloudG(svg, 506, 200, 1.15, 'rgba(50,54,70,.82)'), l2 = L(svg, 506, 412, '生活里的苦难', SOFT, 22);
    // ③ 殉道者所受的酷刑
    const mt = person(svg, { x: 800, y: GY, h: 160, op: 0, beard: true }); mt.pose(tl, 0, 'kneelPray', .01); mt.face(tl, 0, 'content', .01);
    const [hx, hy] = mt.handAt(1), chn = chainG(svg, hx, hy + 16), bars = barsG(svg, 804, GY, 150, 200);
    const [cx, cy] = mt.chestAt(), hg = at_(heartGold(svg, cx, cy, 10), cx, cy), mg = glow(svg, cx, cy, 46, { a: .6 }), l3 = L(svg, 804, 412, '殉道者所受的酷刑', SOFT, 22);
    on(tl, lt, tE - .4, .8);
    // 老师的戒尺：戒尺敲在桌上，孩子一哆嗦
    on(tl, lks[0], tRu - .3, .4); on(tl, [kc, kd], tRu - .3, .4); kid.show(tl, tRu - .3, .5); kid.breathe(tl, tRu, tMa + 4); on(tl, rd, tRu, .3);
    tl.to(rd, { rotation: -16, svgOrigin: `272 ${kt - 55}`, duration: .16, yoyo: true, repeat: 3, ease: 'power2.in' }, tRu + .3); sparkle(tl, svg, 206, kt - 8, tRu + .45, { r: 18 }); kid.shakeBody(tl, tRu + .4, .8, .8); SHOW(tl, l1, tRu + .3);
    // 生活里的苦难：乌云、大雨，背着粮袋的人慢慢走
    on(tl, lks[1], tLi - .3, .4); on(tl, cl, tLi - .25, .5); man.show(tl, tLi - .2, .5); man.breathe(tl, tLi, tMa + 4); rain(tl, svg, 440, 600, 222, 330, tLi, 4.4, { n: 22 }); man.walk(tl, tLi + .1, 536, 2.8, { amp: .7 }); SHOW(tl, l2, tLi + .4);
    // 甚至殉道者所受的酷刑：铁栏里跪着祷告，手上锁链；心里亮着
    on(tl, lks[2], tMa - .3, .4); mt.show(tl, tMa - .2, .5); mt.breathe(tl, tMa, tMa + 5); on(tl, [bars, chn], tMa - .1, .5); SHOW(tl, l3, tMa + .5);
    on(tl, mg, tMa + 1, .8); popIn(tl, hg, tMa + 1.1, .5);
  };

  // ── 有的人是在一场大病里（病床、点滴）、在一次失业里（抱着纸箱走出门）、在一段关系破裂的时候（背对背、中间一道裂缝），
  //    才第一次停下来问：我的心到底在哪里（走路的人停下，手按着胸口，一颗空的心，一个问号）
  A.stop20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tJo = OPT(AT, s, 'job', t0 + 2.5), tRe = OPT(AT, s, 'rel', tJo + 1.6), tSt = OPT(AT, s, 'stop', tRe + 2.1), tHe = OPT(AT, s, 'heart', tSt + 2.1), tWh = OPT(AT, s, 'where', tHe + 1);
    ground(svg, 60, 940, GY, { a: .3 });
    const PY = 108, PB = PY + 78, XS = [180, 500, 820], pn = XS.map(x => panelG(svg, x, PY, 250, 168));
    pn.forEach((g, i) => P(g, `M${XS[i] - 110},${PB} L${XS[i] + 110},${PB}`, { c: 'rgba(217,201,168,.3)', w: 1.6 }));
    // ① 一场大病
    const BT = PB - 34;
    P(pn[0], `M96,${PB} L96,${BT - 30} M96,${BT} L240,${BT} M240,${PB} L240,${BT - 12} M96,${BT + 14} L240,${BT + 14}`, { w: 2.6 });
    mk('rect', { x: 102, y: BT - 11, width: 36, height: 11, rx: 5.5, fill: 'rgba(242,227,194,.12)', stroke: LIGHT, 'stroke-width': 1.6 }, pn[0]);
    const sick = person(pn[0], { x: 170, y: BT - 7, h: 86 }); sick.pose(tl, 0, 'lie', .01); sick.face(tl, 0, 'tired', .01);
    gsap.set(quilt2(pn[0], 146, 236, BT + 1, 18, 2), { opacity: 1 });
    P(pn[0], `M266,${PB} L266,${PY - 52} M256,${PY - 52} L276,${PY - 52}`, { c: STONE, w: 2.4 });
    mk('rect', { x: 260, y: PY - 49, width: 12, height: 22, rx: 3, fill: 'rgba(169,205,234,.3)', stroke: '#a9cdea', 'stroke-width': 1.6 }, pn[0]);
    P(pn[0], `M266,${PY - 27} Q262,${PY + 8} 204,${BT - 14}`, { c: '#a9cdea', w: 1.4 });
    // ② 一次失业
    mk('rect', { x: 398, y: PY - 50, width: 42, height: PB - PY + 50, fill: 'rgba(30,30,40,.6)', stroke: SAND, 'stroke-width': 2 }, pn[1]);
    const job = person(pn[1], { x: 458, y: PB, h: 96 }); job.pose(tl, 0, 'carry', .01, { head: 14 }); job.face(tl, 0, 'sad', .01);
    const bx = boxS(job.root, .62); job.hold(bx, 1, 8, 2); gsap.set(bx, { opacity: 1 });
    // ③ 关系破裂
    const pa = person(pn[2], { x: 788, y: PB, h: 96, f: -1, hair: true }); pa.pose(tl, 0, 'cross', .01); pa.face(tl, 0, 'sad', .01);
    const pb = person(pn[2], { x: 852, y: PB, h: 96, f: 1 }); pb.face(tl, 0, 'frown', .01); pb.pose(tl, 0, 'relax', .01, { head: 10 });
    const ck = crackP(svg, 820, PY - 66, 9, 15, BADL);
    const ls = [['一场大病', 180], ['一次失业', 500], ['关系破裂', 820]].map(([t, x]) => L(svg, x, 214, t, SOFT, 22));
    // 停下来问的那个人
    const wk = person(svg, { x: 380, y: GY, h: 140, op: 0, hair: true }); wk.face(tl, 0, 'neutral', .01);
    on(tl, pn[0], tE - .3, .6); SHOW(tl, ls[0], OPT(AT, s, 'ill', t0 + 1.1));
    on(tl, pn[1], tJo - .3, .6); job.walk(tl, tJo, 540, 1.7); SHOW(tl, ls[1], tJo + .5);
    on(tl, pn[2], tRe - .3, .6); drawOn(tl, ck, tRe + .2, .7); SHOW(tl, ls[2], tRe + .7);
    // 才第一次停下来问：走路的人停下，手按着胸口
    wk.show(tl, tSt - 1.8); wk.breathe(tl, tSt, tWh + 4); wk.walk(tl, tSt - 1.7, 660, 1.6); tl.to([...pn, ck, ...ls], { opacity: .3, duration: .6 }, tSt - .2);
    wk.pose(tl, tSt + .1, 'stand', .4, { a1: 26, e1: 124, head: 12 }); wk.face(tl, tSt + .2, 'worry');
    const [cx, cy] = wk.chestAt(), he = at_(heartEmpty(svg, cx + 4, cy, 12), cx + 4, cy), lH = L(svg, cx + 84, cy - 6, '我的心', GOLD, 24), q = at_(QM(svg, 660, 196, 50), 660, 180);
    // 我的心到底在哪里
    popIn(tl, he, tHe, .5); SHOW(tl, lH, tHe + .2); popIn(tl, q, tWh, .45); wk.to(tl, tWh + .2, .4, { head: -10 });
  };

  // ── 就像那个浪子（路加福音十五章）：猪圈里坐在地上，饿得要吃猪槽里的豆荚；才醒悟过来（抬起头）；我要起来（站起来）；
  //    到我父亲那里去：远处的家亮起来，他转身往家走（父亲不画出来）
  A.prodigal20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 368, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHu = OPT(AT, s, 'hungry', t0 + 1.6), tWa = OPT(AT, s, 'wake', tHu + 2.4), tRi = OPT(AT, s, 'rise', tWa + 2.1), tGo = OPT(AT, s, 'go', tRi + 1.1);
    ground(svg, 40, 960, GY, { a: .3 });
    const fc = fenceG(svg, 50, 440, GY, 58), tr = troughG(svg, 232, GY, 110), pigs = [pigG(svg, 128, GY, .9, 1), pigG(svg, 336, GY, .9, -1)];
    const son = person(svg, { x: 480, y: GY, h: 170, op: 0, f: -1, c: '#cbbfa8' }); son.pose(tl, 0, 'sitFloor', .01, { head: 16, a1: 14, e1: 30, a2: 8, e2: 34 }); son.face(tl, 0, 'sad', .01);
    const home = homeG(svg, 880, GY, 1), path = P(svg, `M540,${GY - 3} L826,${GY - 3}`, { c: SAND, w: 2.4, dash: '8 8', op: 0 });
    const lHu = L(svg, 240, 196, '饿得要吃猪的食物', SOFT, 24), lWa = L(svg, 480, 132, '醒悟过来', GOLD, 26);
    on(tl, [fc, tr, ...pigs], tE - .4, .6); son.show(tl, tE - .3); son.breathe(tl, tE, tGo + 4);
    pigs.forEach((p, i) => tl.to(p, { y: 3, duration: .3, yoyo: true, repeat: 13, ease: 'sine.inOut' }, tE + i * .17));
    // 饿得要吃猪的食物：看着猪槽，伸手
    son.pose(tl, tHu - .2, 'sitFloor', .5, { a1: 74, e1: 8, a2: 8, e2: 34, head: 24 }); son.face(tl, tHu, 'worry'); SHOW(tl, lHu, tHu + .4);
    // 才醒悟过来：手缩回来，抬起头
    son.pose(tl, tWa - .1, 'sitFloor', .4, { a1: 14, e1: 30, a2: 8, e2: 34, head: -12 }); son.face(tl, tWa, 'wow'); sparkle(tl, svg, 492, 264, tWa + .1, { r: 26 }); SHOW(tl, lWa, tWa + .3);
    // 我要起来：站起来
    son.pose(tl, tRi - .1, 'stand', .6); son.face(tl, tRi + .3, 'smile'); fadeOut(tl, lHu, tRi, .5);
    // 到我父亲那里去：远处的家亮起来（不画父亲），他转身往家走
    on(tl, home, tGo - .5, .6); home.lit(tl, tGo); drawOn(tl, path, tGo - .2, 1); fadeOut(tl, lWa, tGo + .4, .5); son.walk(tl, tGo + .1, 690, 2);
  };

  // ── 你的法律渗入有益的辛酸：生病的孩子躺在床上，妈妈端来一碗苦药（冒着热气）；喝下去，苦得皱眉（辛酸）；
  //    可是病好了，坐起来笑（有益的）；有益在哪里？（问号）
  A.bitter20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 350, tE = tEnter(AT, s), TOP = GY - 90;
    const t0 = AT(s.at), tBi = OPT(AT, s, 'bitter', t0 + 3.1), tGo = OPT(AT, s, 'good', tBi + 2.3), tWh = OPT(AT, s, 'where', tGo + 2.5);
    ground(svg, 60, 940, GY, { a: .3 });
    const bed = bedG(svg, 440, 700, TOP, GY), kid = person(svg, { x: 540, y: TOP - 6, h: 120, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'lie', .01); kid.face(tl, 0, 'tired', .01);
    const qu = quilt2(svg, 516, 694, TOP + 2);
    const mo = person(svg, { x: 290, y: GY, h: 185, op: 0, hair: true, dress: MOM }); mo.face(tl, 0, 'smile', .01); mo.pose(tl, 0, 'stand', .01, { a1: 52, e1: 44 });
    const cup = cupH(mo.root); mo.hold(cup, 1, 0, 0); gsap.set(cup, { opacity: 1 });
    const kg = glow(svg, 520, TOP - 30, 90, { a: .5 }), lB = L(svg, 470, 112, '辛酸', GALL, 28), lG = L(svg, 640, 112, '有益的', GOLD, 28), q = at_(QM(svg, 556, 92, 50), 556, 76);
    on(tl, [bed, qu], tE - .4, .6); kid.show(tl, tE - .3); kid.breathe(tl, tE, tWh + 4); mo.show(tl, tE - .2); mo.breathe(tl, tE, tWh + 4);
    // 妈妈端着药走到床边
    mo.walk(tl, t0 + .3, 392, 1.1); mo.pose(tl, t0 + 1.4, 'give', .5, { lean: 10 }); steam(t0 + 1.9);
    function steam(t) { for (let i = 0; i < 4; i++) { const p = P(svg, `M${452 + (i % 2 ? 7 : -7)},214 q-6,-10 0,-20 q6,-10 0,-20`, { c: '#e8e0d0', w: 2, op: 0 });
      tl.fromTo(p, { opacity: 0, y: 4 }, { opacity: .75, y: -8, duration: .3, immediateRender: false }, t + i * .4); tl.to(p, { opacity: 0, y: -26, duration: .45 }, t + i * .4 + .3); } }
    // 你的法律有一种辛酸：喝下去，苦得皱眉
    tl.to(cup.st, { rot: 34, duration: .4, yoyo: true, repeat: 1, repeatDelay: .3, ease: 'sine.inOut', onUpdate: () => cup.draw() }, tBi - .5);
    kid.face(tl, tBi - .1, 'frown'); kid.shakeBody(tl, tBi, .7, 1); SHOW(tl, lB, OPT(AT, s, 'bl', tBi + 1.5) + .1);
    // 可是这种辛酸是有益的：病好了，坐起来笑
    mo.pose(tl, tGo - .6, 'stand', .5, { a1: 22, e1: 40 }); kid.pose(tl, tGo - .3, 'sitFloor', .7, { a1: 30, e1: 40, a2: 24, e2: 46 }); kid.face(tl, tGo + .2, 'happy');
    on(tl, kg, tGo, .8); sparkle(tl, svg, 540, TOP - 70, tGo + .4, { r: 26 }); SHOW(tl, lG, OPT(AT, s, 'gl', tGo + 1.2) + .3); mo.face(tl, tGo + .3, 'happy'); hearts(tl, svg, 450, 190, tGo + .8, 2, { s: 9 });
    // 有益在哪里？
    popIn(tl, q, tWh + .05, .45);
  };

  // ── 促使我们从离间你我的宴安鸩毒中，重新趋向到你身畔：一个人懒洋洋地靠在沙发上，手里一杯冒绿气的饮料（远处一团光）；
  //    舒舒服服；却能让我们离开神的毒药（杯子发出病恹恹的绿光）；拉出来：光里伸来一道金线，他放下杯子站起来；回到神身边：走向光，心里亮了
  A.poison20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCo = OPT(AT, s, 'comfy', t0 + 6.4), tAw = OPT(AT, s, 'away', tCo + 2.4), tPu = OPT(AT, s, 'pull', tAw + 2.4), tBa = OPT(AT, s, 'back', tPu + 1.1);
    ground(svg, 60, 940, GY, { a: .3 });
    const lt = LT(svg, 862, 70, 32, 10), sofa = sofaG(svg, 150, 350, GY - 40, GY);
    const man = person(svg, { x: 232, y: GY, h: 172, op: 0 }); man.pose(tl, 0, 'sit', .01, { lean: -16, head: -4, a1: 58, e1: 74, a2: 12, e2: 30 }); man.face(tl, 0, 'content', .01);
    const LQ = 'rgba(134,168,104,.92)', cup = cupH(man.root, LQ); man.hold(cup, 1, 0, 0); gsap.set(cup, { opacity: 1 });
    const [hx, hy] = man.handAt(1), cg = glow(svg, hx, hy - 22, 54, { a: .55, c0: '#e6f5c8', c1: '#9cc070' });
    const cf = cupH(svg, LQ); cf.st.x = hx; cf.st.y = hy; cf.draw();
    const lC = L(svg, 250, 136, '舒舒服服', SOFT, 26), lA = L(svg, 450, 252, '离开神的毒药', GALL, 26), lB = L(svg, 720, 150, '回到神的身边', GOLD, 26);
    const pull = P(svg, `M836,86 Q560,90 ${hx + 24},${hy - 50}`, { c: GOLD, w: 2.4, dash: '5 6', op: 0 });
    on(tl, sofa, tE - .4, .6); man.show(tl, tE - .3); man.breathe(tl, tE, tBa + 4); on(tl, lt, tE - .2, .8); tl.to(lt, { opacity: .45, duration: 1.2 }, t0 + 2.5);
    fumes(tl, svg, hx, hy - 38, t0 + .4, tAw - t0 + 1.4);
    // 慢慢地喝
    [t0 + 1.4, t0 + 4.2].forEach(t => { man.to(tl, t, .45, { a1: 84, e1: 96, head: -10 }); man.to(tl, t + 1, .45, { a1: 58, e1: 74, head: -4 }); });
    // 舒舒服服
    SHOW(tl, lC, OPT(AT, s, 'cl', tCo + 1.4) + .1); man.face(tl, tCo + .1, 'grin'); man.to(tl, tCo + .3, .6, { lean: -20 });
    { const [x2, y2] = man.handAt(1); cf.st.x = x2; cf.st.y = y2; cf.draw(); }   // 放下杯子时换成桌外的杯子：位置按后仰之后的手
    // 却能让我们离开神的毒药：杯子发出病恹恹的绿光
    on(tl, cg, tAw + .2, .8); SHOW(tl, lA, tAw + .8); man.face(tl, tAw + 1, 'tired');
    // 拉出来：光里伸来一道金线，他放下杯子站起来
    tl.to(lt, { opacity: 1, duration: .6 }, tPu - .5); drawOn(tl, pull, tPu - .3, .7); man.face(tl, tPu + .2, 'wow');
    tl.set(cup, { opacity: 0 }, tPu + .3); tl.set(cf, { opacity: 1 }, tPu + .3); tl.to(cf.st, { y: GY - 3, rot: 96, duration: .5, ease: 'power2.in', onUpdate: () => cf.draw() }, tPu + .3);
    fadeOut(tl, [cg, lC, lA], tPu + .4, .6); man.pose(tl, tPu + .5, 'stand', .6);
    // 回到神的身边：走向光，心里亮了
    fadeOut(tl, pull, tBa, .5); man.walk(tl, tPu + 1, 690, 1.3); man.face(tl, tBa + .2, 'happy');
    const hg = at_(heartGold(svg, 702, GY - 98, 10), 702, GY - 98); popIn(tl, hg, tPu + 2.3, .45); SHOW(tl, lB, tBa + .3); sparkle(tl, svg, 702, GY - 100, tPu + 2.4, { r: 24 });
  };

  // ════════ 第十句 ════════
  // ── 诗篇 119：我未受苦以先走迷了路（离开光，往荆棘那边走，绊倒在荆棘里），现在却遵守你的话（拿着神的话回到路上）；
  //    我受苦是与我有益（荆棘那里亮起一点光），为要使我学习你的律例（站在光下读）
  A.stray20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 304, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSt = OPT(AT, s, 'stray', t0 + 3.4), tKe = OPT(AT, s, 'keep', tSt + 1.2), tGo = OPT(AT, s, 'good', tKe + 2.7), tLe = OPT(AT, s, 'learn', tGo + 2.4);
    ground(svg, 60, 940, GY, { a: .3 });
    const lt = LT(svg, 800, 60, 30, 10), bm = beamG(svg, 800, 86, GY, 200, .1), way = P(svg, `M440,${GY - 3} L760,${GY - 3}`, { c: GOLD, w: 2.4, dash: '6 9', op: 0 });
    const th = thornG(svg, 200, GY, 130), tg = glow(svg, 200, GY - 30, 80, { a: .45 });
    const man = person(svg, { x: 470, y: GY, h: 140, op: 0, hair: true }); man.face(tl, 0, 'neutral', .01);
    const bk = bookH(man.root, .5); man.hold(bk, 1, 2, -4); const bg = glow(svg, 0, 0, 1);
    const l1 = L(svg, 210, 118, '走迷了路', SOFT, 24), l2 = L(svg, 560, 118, '遵守你的话', GOLD, 24), l3 = L(svg, 210, 118, '与我有益', GOLD, 24), l4 = L(svg, 680, 118, '学习你的律例', GOLD, 24);
    on(tl, [lt, way], tE - .4, .6); man.show(tl, tE - .3); man.breathe(tl, tE, tLe + 4); man.walk(tl, t0 + .3, 540, 1.4);
    // 我未受苦以先走迷了路：转身离开光，往荆棘那边走
    on(tl, th, tSt - 1.4, .5); man.walk(tl, tSt - 1.3, 262, 1.6); man.face(tl, tSt - 1.1, 'grin'); SHOW(tl, l1, tSt + .1);
    // 绊在荆棘里摔倒
    man.pose(tl, tSt + .35, 'kneel1', .3); man.face(tl, tSt + .4, 'cry'); man.shakeBody(tl, tSt + .5, .6, 1);
    // 现在却遵守你的话：站起来，拿着神的话，转身回到路上
    fadeOut(tl, l1, tKe + .7, .4); man.pose(tl, tKe, 'stand', .4, READ); on(tl, bk, tKe + .1, .4); man.face(tl, tKe + .2, 'content'); man.walk(tl, tKe + .4, 560, 1.8); SHOW(tl, l2, tKe + .6);
    // 我受苦是与我有益：荆棘那里亮起一点光
    on(tl, tg, tGo, .8); sparkle(tl, svg, 200, GY - 40, tGo + .2, { r: 30 }); SHOW(tl, l3, OPT(AT, s, 'gl', tGo + 1.3) + .1); tl.to(th, { opacity: .55, duration: .6 }, tGo + .2);
    // 为要使我学习你的律例：走到光下，低头读
    fadeOut(tl, l2, tLe - .5, .4); man.walk(tl, tLe - .4, 770, 1.4); on(tl, bm, tLe + .4, .9); SHOW(tl, l4, tLe + .3); man.face(tl, tLe + 1, 'happy');
    sparkle(tl, svg, 800, GY - 90, tLe + 1.3, { r: 22 }); void bg;
  };

  // ── 希伯来书 12:11：园丁修剪果树（乱枝一根根掉下来，树一抖）——当时不觉得快乐，反觉得愁苦（树上一片小乌云、下雨）；
  //    后来却结出平安的果子（雨停了，果子一个个长出来），就是义（果树亮起来）
  A.tree20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 316, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNo = OPT(AT, s, 'nojoy', t0 + 3.1), tSa = OPT(AT, s, 'sad', tNo + 2), tLa = OPT(AT, s, 'later', tSa + 1.4), tRi = OPT(AT, s, 'right', tLa + 4.4);
    ground(svg, 60, 940, GY, { a: .3 });
    const T = treeG(svg, 540, GY, 200), tg = glow(svg, 540, GY - 130, 130, { a: .5 });
    const gd = person(svg, { x: 440, y: GY, h: 160, op: 0, hair: true }); gd.face(tl, 0, 'smile', .01);
    const sh = shearsH(gd.root); gd.hold(sh, 1, 0, 0); gd.pose(tl, 0, 'stand', .01, { a1: 62, e1: 8 });
    const cl = cloudG(svg, 540, 70, .85, 'rgba(50,54,70,.8)');
    const l1 = L(svg, 790, 140, '不觉得快乐', SOFT, 24), l2 = L(svg, 790, 182, '反觉得愁苦', SOFT, 24), l3 = L(svg, 790, 140, '平安的果子', GOLD, 26), l4 = L(svg, 790, 186, '就是义', GOLD, 28);
    on(tl, T.g, tE - .4, .6); gd.show(tl, tE - .3); gd.breathe(tl, tE, tRi + 4);
    // 修剪：剪一下，掉一根乱枝，树一抖
    const cuts = [t0 + .9, t0 + 1.8, t0 + 2.7, tNo + .3];
    cuts.forEach((t, i) => { gd.to(tl, t - .25, .2, { a1: 70, e1: 16 }); gd.to(tl, t, .2, { a1: 62, e1: 8 }); fall(tl, T.shoots[i], t + .05, GY - 230 + i * 12, .6);
      tl.to(T.g, { rotation: i % 2 ? -2 : 2, svgOrigin: `540 ${GY}`, duration: .1, yoyo: true, repeat: 3, ease: 'sine.inOut' }, t + .05); });
    // 当时不觉得快乐：叶子垂下来
    SHOW(tl, l1, tNo + .2); tl.to(T.leaves, { y: 6, opacity: .55, duration: .8 }, tNo + .3); gd.walk(tl, tNo + .9, 380, .9); gd.pose(tl, tNo + 1.8, 'relax', .4);
    // 反觉得愁苦：树上一片小乌云，下雨
    on(tl, cl, tSa - .2, .5); const rn = rain(tl, svg, 490, 600, 84, 160, tSa, 2.4, { n: 14 }); SHOW(tl, l2, tSa + .2);
    // 后来：雨停了，叶子又挺起来；结出平安的果子
    fadeOut(tl, [cl, rn, l1, l2], tLa - .1, .6); tl.to(T.leaves, { y: 0, opacity: 1, duration: .8 }, tLa + .2); gd.face(tl, tLa + .4, 'happy');
    const tFr = OPT(AT, s, 'fruit', tLa + 2.5); T.fruits.forEach((f, i) => popIn(tl, f, tFr + i * .25, .45)); SHOW(tl, l3, tFr + .7);
    // 就是义：果树亮起来
    on(tl, tg, tRi - .2, .8); sparkle(tl, svg, 540, GY - 150, tRi + .2, { r: 30 }); SHOW(tl, l4, tRi + .2);
  };

  // ── 加拉太书 3:24：一位老“训蒙的师傅”（古时候带孩子上学的家仆）拄着杖、牵着孩子走路；引我们到基督那里（前面空的十字架，后面一团光）；
  //    到了跟前，师傅停下、退后一步，孩子自己走进光里；使我们因信称义（孩子心里亮了）
  A.tutor20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 326, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTu = OPT(AT, s, 'tutor', t0 + 3.9), tLe = OPT(AT, s, 'lead', tTu + 1.4), tFa = OPT(AT, s, 'faith', tLe + 2.1);
    ground(svg, 60, 940, GY, { a: .3 });
    const cr = crossG(svg, 856, GY, 128), road = P(svg, `M110,${GY - 3} L800,${GY - 3}`, { c: SAND, w: 2.4, dash: '8 8', op: 0 });
    const tu = person(svg, { x: 150, y: GY, h: 168, op: 0, beard: true, c: '#d8ccb8', st: { aw: 0 } }); tu.face(tl, 0, 'smile', .01); tu.pose(tl, 0, 'stand', .01, { a1: 14, e1: 6, a2: -8, e2: 34 });
    const bk = bookH(tu.root, .4); tu.hold(bk, 2, 2, 6); gsap.set(bk, { opacity: 1 });
    const kid = person(svg, { x: 200, y: GY, h: 118, op: 0, kind: 'child', hair: true, st: { aw: 0 } }); kid.face(tl, 0, 'smile', .01);
    holdHands(tl, tu, 1, kid, 2);
    const lT = L(svg, 300, 100, '训蒙的师傅', SOFT, 24), lF = L(svg, 760, 120, '因信称义', GOLD, 26);
    on(tl, [road, cr], tE - .4, .7); tl.to(cr, { opacity: .55, duration: .01 }, tE + .3); tu.show(tl, tE - .3); kid.show(tl, tE - .3); tu.breathe(tl, tE, tFa + 4); kid.breathe(tl, tE, tFa + 4);
    // 牵着孩子走
    tu.walk(tl, t0 + .4, 300, 3, { stride: 37.5 }); kid.walk(tl, t0 + .4, 350, 3, { stride: 37.5 });
    // 训蒙的师傅
    SHOW(tl, lT, tTu + .3); tu.nod(tl, tTu + .3, 1, 8);
    // 引我们到基督那里：十字架后面的光亮起来，接着走
    tl.to(cr, { opacity: 1, duration: .8 }, tLe); tu.walk(tl, tLe + .1, 560, 2, { stride: 37.2 }); kid.walk(tl, tLe + .1, 610, 2, { stride: 37.2 });
    // 使我们因信称义：师傅松手、退后一步；孩子自己走进光里，心里亮了
    tu.pose(tl, tFa - .3, 'stand', .4, { a1: 6, e1: 10, a2: -8, e2: 34 }); kid.pose(tl, tFa - .3, 'relax', .4); kid.set(tl, tFa - .3, { aw: 1 }); kid.walk(tl, tFa, 760, 1.4); tu.to(tl, tFa + .2, .6, { x: 536 }); tu.face(tl, tFa + .5, 'happy');
    const hg = at_(heartGold(svg, 768, GY - 60, 9), 768, GY - 60); popIn(tl, hg, tFa + 1.4, .5); SHOW(tl, lF, tFa + .4); kid.face(tl, tFa + 1.2, 'happy'); sparkle(tl, svg, 768, GY - 70, tFa + 1.5, { r: 22 });
  };

  // ── 加尔文讲律法的用处（《基督教要义》第二卷第七章，大意）：左边加尔文坐着写；右边三格——
  //    ① 镜子：人照镜子，镜子里看见自己身上的暗斑（罪）；② 缰绳：伸手去拿别人的钱袋，被腰上的绳子拉住；
  //    ③ 灯：信徒提着灯走路，脚前的路亮了，心里亮了（讨神的喜悦）
  A.calvin20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 344, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMi = OPT(AT, s, 'mirror', t0 + 3.5), tSi = OPT(AT, s, 'sin', tMi + 1.9), tRe = OPT(AT, s, 'rein', tSi + 2), tSt = OPT(AT, s, 'stop', tRe + 1.8), tLa = OPT(AT, s, 'lamp', tSt + 3.8), tPl = OPT(AT, s, 'please', tLa + 1.7);
    ground(svg, 30, 290, GY, { a: .3 });
    const cv = person(svg, { x: 84, y: GY, h: 170, op: 0, beard: true }); cv.pose(tl, 0, 'sit', .01, WRITE20); cv.face(tl, 0, 'look', .01);
    const ch = chair(svg, cv, 84, GY, 1); hide(ch); const top = GY - cv.SH - 30, dk = desk(svg, 120, 262, top, GY); hide(dk);
    const bk = openBookG(svg, 176, top - 12, .66), pen = P(svg, `M196,${top - 10} l20,-28`, { c: LIGHT, w: 2.4, op: 0 }), lC = L(svg, 150, 136, '加尔文', SOFT, 24);
    const PX = [414, 634, 854], pn = PX.map(x => panelG(svg, x, 208, 204, 364));
    pn.forEach((g, i) => P(g, `M${PX[i] - 88},${GY} L${PX[i] + 88},${GY}`, { c: 'rgba(217,201,168,.3)', w: 1.6 }));
    const lT = [['镜子', 0], ['缰绳', 1], ['灯', 2]].map(([t, i]) => L(svg, PX[i], 64, t, GOLD, 28)), lB = [['看见自己的罪', 0], ['阻拦人不去作恶', 1], ['讨神的喜悦', 2]].map(([t, i]) => L(svg, PX[i], 374, t, i === 1 ? SOFT : GOLD, 22));
    // ① 镜子
    const m = mirrorG(pn[0], 462, GY, 70, 130); gsap.set(m.g, { opacity: 1 });
    mk('circle', { cx: 466, cy: m.cy - 16, r: 14, fill: 'rgba(10,10,14,.5)', stroke: LIGHT, 'stroke-width': 2 }, m.inner);
    [459, 467].forEach(x => mk('circle', { cx: x - 4, cy: m.cy - 18, r: 1.8, fill: LIGHT }, m.inner)); P(m.inner, `M444,${m.cy + 34} Q466,${m.cy + 2} 488,${m.cy + 34}`, { c: LIGHT, w: 2 });
    const sp1 = spotsG(m.inner, 466, m.cy + 22, 14, 4);
    const p1 = person(pn[0], { x: 378, y: GY, h: 128, hair: true }); p1.face(tl, 0, 'neutral', .01);
    const [c1x, c1y] = p1.chestAt(), sp2 = spotsG(pn[0], c1x, c1y + 4, 12, 3);
    // ② 缰绳
    P(pn[1], `M566,${GY} L566,${GY - 78}`, { c: WOOD, w: 4 });
    const p2 = person(pn[1], { x: 622, y: GY, h: 126 }); p2.face(tl, 0, 'grin', .01);
    const pu = purseG(pn[1], 704, GY - 12, 1); gsap.set(pu, { opacity: 1 });
    const rp = ropeG(pn[1], 566, GY - 72, 622, GY - p2.LEG + 6, 622, GY - p2.LEG + 6), x2 = at_(X(svg, 700, GY - 56, 44), 700, GY - 70);
    // ③ 灯
    const p3 = person(pn[2], { x: 800, y: GY, h: 126, hair: true }); p3.face(tl, 0, 'neutral', .01); p3.pose(tl, 0, 'stand', .01, { a1: 64, e1: 24 });
    const lh = held(mk('g', {}, p3.root)), lp = lampG(lh, -2, -4, .55); gsap.set(lp, { opacity: 1 }); p3.hold(lh, 1, 0, 0);
    const lit = P(pn[2], `M836,${GY - 2} L930,${GY - 2}`, { c: GOLD, w: 2.6, dash: '6 7', op: 0 });
    on(tl, [ch, dk, bk], tE - .4, .5); cv.show(tl, tE - .3); cv.breathe(tl, tE, tPl + 4); on(tl, pen, tE, .3); SHOW(tl, lC, t0 + .4);
    tl.to(pen, { x: 6, duration: .25, yoyo: true, repeat: 9, ease: 'sine.inOut' }, tE + .3);
    // 律法像一面镜子，好叫我们看见自己的罪
    on(tl, pn[0], tMi - .4, .6); SHOW(tl, lT[0], tMi + .3); p1.face(tl, tMi + .4, 'look');
    on(tl, [sp1, sp2], tSi + .3, .7); p1.face(tl, tSi + .5, 'wow'); p1.pose(tl, tSi + .9, 'face', .5); SHOW(tl, lB[0], tSi + .6);
    // 像一条缰绳，拦阻人去作恶
    on(tl, pn[1], tRe - .4, .6); on(tl, rp.slack, tRe - .2, .5); SHOW(tl, lT[1], tRe + .3);
    p2.pose(tl, tSt - .7, 'reach', .45, { lean: 22 }); tl.to(rp.slack, { opacity: 0, duration: .2 }, tSt - .3); tl.to(rp.tight, { opacity: 1, duration: .2 }, tSt - .3);
    p2.shakeBody(tl, tSt - .2, .5, 1); p2.face(tl, tSt - .2, 'wow'); popIn(tl, x2, tSt + .1, .45); SHOW(tl, lB[1], tSt + .4); p2.pose(tl, tSt + .9, 'relax', .5); p2.face(tl, tSt + 1, 'sad');
    // 对信徒来说，它又像一盏灯：灯亮了，脚前的路亮了
    on(tl, pn[2], tLa - .5, .6); on(tl, lp.gl, tLa + .1, .7); SHOW(tl, lT[2], tLa + .3); on(tl, lit, tLa + .4, .5); p3.face(tl, tLa + .3, 'smile'); p3.walk(tl, tLa + .6, 850, 1.4);
    // 教我们怎样讨神的喜悦：心里亮了
    const hg = at_(heartGold(svg, 858, GY - 76, 8), 858, GY - 76); popIn(tl, hg, tPl + .2, .5); SHOW(tl, lB[2], tPl + .4); p3.face(tl, tPl + .3, 'happy'); sparkle(tl, svg, 858, GY - 80, tPl + .4, { r: 22 });
  };

  // ── 律法能把人带到基督面前（路边一块石版做的路牌，金箭头指着前面空的十字架；人顺着走过去），却不能替人得救（石版上打叉；
  //    人到了十字架前，心里才亮）；罗马书 3:20：没有一个因行律法能在神面前称义（一排人举着石版够不着上面的光，一个个打叉）；
  //    因为律法本是叫人知罪（石版一亮，照出各人身上的暗斑，人都低下头）
  A.notsave20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 308, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBr = OPT(AT, s, 'bring', t0 + 1.3), tCa = OPT(AT, s, 'cannot', tBr + 2.3), tRo = OPT(AT, s, 'rom', tCa + 1.8), tNo = OPT(AT, s, 'none', tRo + 3.2), tKn = OPT(AT, s, 'know', tNo + 4.8);
    ground(svg, 60, 940, GY, { a: .3 });
    const g1 = mk('g', {}, svg), sg = signG(g1, 300, GY, .62), ar = arrowP(g1, 344, 172, 744, 172, { c: GOLD, w: 2.6 }), cr = crossG(g1, 842, GY, 124);
    const wk = person(g1, { x: 150, y: GY, h: 136, op: 0, hair: true }); wk.face(tl, 0, 'neutral', .01);
    const x1 = at_(X(g1, 300, 118, 50), 300, 102), lB = L(g1, 560, 108, '把人带到基督面前', GOLD, 24), lC = L(g1, 300, 64, '却不能替人得救', BADL, 24), hg = at_(heartGold(g1, 700, GY - 92, 9), 700, GY - 92);
    on(tl, [sg, cr], tE - .4, .6); wk.show(tl, tE - .3); wk.breathe(tl, tE, tRo + 1);
    // 律法能把人带到基督面前
    drawOn(tl, ar, tBr - .1, .9); wk.walk(tl, tBr, 690, 2.8); SHOW(tl, lB, tBr + 1.2);
    // 却不能替人得救：石版上打叉；人到了十字架前，心里才亮
    popIn(tl, x1, tCa + .1, .45); SHOW(tl, lC, tCa + .3); wk.face(tl, tCa + .5, 'happy'); popIn(tl, hg, tCa + .9, .5);
    // 罗马书：没有一个因行律法能在神面前称义
    fadeOut(tl, g1, tRo - .2, .6);
    const g2 = mk('g', {}, svg), lt = LT(g2, 500, 46, 30, 10), XS = [200, 350, 500, 650, 800];
    const ps = XS.map((x, i) => { const p = person(g2, { x, y: GY, h: 118 - (i % 2) * 8, op: 0, hair: i % 2 === 0 }); p.face(tl, 0, 'worry', .01); p.pose(tl, 0, 'reachUp', .01, { a2: 20, e2: 30 });
      const th = held(mk('g', {}, p.root)), ti = mk('g', {}, th); gsap.set(tabletsG(ti, 0, -24, .34), { opacity: 1 }); p.hold(th, 1, 0, 0); p.ti = ti; return p; });
    on(tl, lt, tRo, .7); ps.forEach((p, i) => { p.show(tl, tRo + .2 + i * .12, .6); p.breathe(tl, tRo, tKn + 4); p.to(tl, tRo + 1 + i * .2, .5, { a1: 150 }); p.to(tl, tRo + 1.5 + i * .2, .5, { a1: 140 }); });
    // 没有一个因行律法能在神的面前称义：举着的石版上一个个打叉
    const xs = ps.map(p => { const [x, y] = p.handAt(1); return at_(X(g2, x, y - 13, 34), x, y - 25); });
    const lN = L(g2, 500, 96, '没有一个因行律法能在神的面前称义', SOFT, 22);   // “叫人知罪”是这一场最后几个字，标签来不及看清就换场了：不加标签，下面经文卡里有
    xs.forEach((x, i) => popIn(tl, x, tNo + .3 + i * .18, .4)); SHOW(tl, lN, tNo + .4); ps.forEach((p, i) => p.face(tl, tNo + .4 + i * .18, 'sad'));
    // 因为律法本是叫人知罪：把石版放下来读，石版一亮，照出各人身上的暗斑，人都低下头
    fadeOut(tl, [...xs, lN], tKn - .3, .5); ps.forEach((p, i) => { p.pose(tl, tKn - .2 + i * .06, 'stand', .6, { a1: 24, e1: 62, a2: 14, e2: 20, head: 12 }); tl.to(p.ti, { y: 24, duration: .6, ease: 'power2.inOut' }, tKn - .2 + i * .06); });   // 石版放到胸前，不挡脸
    const tgs = ps.map(p => { const [x, y] = p.handAt(1); return glow(g2, x, y - 2, 26, { a: .6 }); }), sps = ps.map(p => { const [x, y] = p.chestAt(); return heartDark(g2, x - 2, y + 4, 7); });
    on(tl, tgs, tKn + .4, .6); on(tl, sps, tKn + .7, .6);
    ps.forEach((p, i) => { p.to(tl, tKn + 1.1 + i * .08, .6, { head: 26 }); p.face(tl, tKn + 1, 'cry'); });
  };

  // ════════ 第十一句 ════════
  // ── 戒尺能管住一个孩子的手（孩子伸手去拿饼干，戒尺一敲，手缩回来），管不住他的心（心是暗的，一根虚线还连着饼干罐）；
  //    改变心的（上面一团光），是基督（光里一个空的十字架），是圣灵（光照下来，心亮了，孩子转身走开、笑了）
  A.hand20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHe = OPT(AT, s, 'heart', t0 + 2.9), tCh = OPT(AT, s, 'change', tHe + 1.6), tCr = OPT(AT, s, 'christ', tCh + 1), tSp = OPT(AT, s, 'spirit', tCr + 1);
    ground(svg, 60, 940, GY, { a: .3 });
    const top = GY - 92, tb = desk(svg, 540, 720, top, GY); hide(tb); const jar = cookieJar(svg, 626, top);
    const kid = person(svg, { x: 456, y: GY, h: 122, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'grin', .01);
    const rd = rulerG(svg, 566, top - 86, -34, 92), lHa = L(svg, 700, 150, '管住一个小孩子的手', SOFT, 22), lHe = L(svg, 300, 150, '管不住他的心', SOFT, 24);
    const lt = LT(svg, 456, 58, 32, 12), cm = crossMk(svg, 456, 58, 15), bm = beamG(svg, 456, 88, GY, 190, .12), lCr = L(svg, 300, 64, '是基督', GOLD, 26), lSp = L(svg, 300, 106, '是圣灵', GOLD, 26);
    on(tl, [tb, jar], tE - .4, .6); kid.show(tl, tE - .3); kid.breathe(tl, tE, tSp + 4);
    // 戒尺能管住一个孩子的手：伸手去拿，戒尺一敲，手缩回来
    kid.pose(tl, t0 + .2, 'reach', .5, { a1: 84, e1: 4, lean: 6 }); on(tl, rd, t0 + .7, .3);
    tl.to(rd, { rotation: -20, svgOrigin: `604 ${top - 112}`, duration: .16, yoyo: true, repeat: 1, ease: 'power2.in' }, t0 + 1.1); sparkle(tl, svg, 540, top - 30, t0 + 1.25, { r: 18 });
    kid.pose(tl, t0 + 1.3, 'stand', .3, { a1: 14, e1: 70 }); kid.face(tl, t0 + 1.3, 'frown'); kid.hop(tl, t0 + 1.3, 6, 1); SHOW(tl, lHa, OPT(AT, s, 'hand', t0 + 1.8) + .4);
    // 管不住他的心：心是暗的，一根虚线还连着饼干罐
    const [cx, cy] = kid.chestAt(), hd = heartDark(svg, cx, cy, 10), want = P(svg, `M${cx + 10},${cy} Q${(cx + 626) / 2},${cy - 60} 616,${top - 40}`, { c: GRAYN, w: 2, dash: '4 6', op: 0 });
    popIn(tl, hd, tHe, .5); on(tl, want, tHe + .3, .5); SHOW(tl, lHe, tHe + .3); kid.to(tl, tHe + .4, .4, { head: -8 }); kid.face(tl, tHe + .4, 'look');
    fadeOut(tl, [rd, lHa], tCh - .3, .5);
    // 改变心的：上面一团光；是基督：光里一个空的十字架
    on(tl, lt, tCh, .8); popIn(tl, cm, tCr + .05, .5); SHOW(tl, lCr, tCr + .2); fadeOut(tl, lHe, tCr - .3, .4);
    // 是圣灵：光照下来，心亮了，孩子转身走开，笑了
    on(tl, bm, tSp - .1, .6); const hg = at_(heartGold(svg, cx, cy, 10), cx, cy); popIn(tl, hg, tSp + .2, .5); fadeOut(tl, [hd, want], tSp + .2, .4); SHOW(tl, lSp, tSp + .2);
    kid.face(tl, tSp + .4, 'happy'); kid.turn(tl, tSp + .6, -1); kid.to(tl, tSp + .7, .5, { head: -14 });
  };

  // ── 这一章有两半：左边在恐惧里学（孩子在桌前发抖，头上一根棍子），右边在爱里学（孩子靠在妈妈身边读书，心冒出来）——
  //    在爱里学比在恐惧里学要更好（左边打叉、右边打勾）；可是在人还不会爱的时候（一个心是灰的人背着光走远），
  //    神用律法的辛酸（头上两块石版、下一阵小雨，他停下来、转身），把人带回来了（走回光那边，心亮了）
  A.end20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTw = OPT(AT, s, 'two', t0 + 1.1), tLo = OPT(AT, s, 'love', tTw + .9), tFe = OPT(AT, s, 'fear', tLo + 1.1), tNy = OPT(AT, s, 'notyet', tFe + 2.7), tLa = OPT(AT, s, 'law', tNy + 2.8), tBa = OPT(AT, s, 'back', tLa + 2);
    ground(svg, 60, 940, GY, { a: .3 });
    const g1 = mk('g', {}, svg), dv = P(g1, `M500,${GY} L500,80`, { c: SOFT, w: 2, dash: '5 7', op: 0 });
    // 右边：在爱里学
    const mo = person(g1, { x: 640, y: GY, h: 176, op: 0, hair: true, dress: MOM }); mo.face(tl, 0, 'smile', .01); mo.pose(tl, 0, 'stand', .01, { a1: 40, e1: 40, head: 16 });
    const ka = person(g1, { x: 720, y: GY, h: 110, op: 0, kind: 'child', hair: true }); ka.pose(tl, 0, 'stand', .01, READ); ka.face(tl, 0, 'happy', .01);
    const kb = bookH(ka.root, .45); ka.hold(kb, 1, 2, -4); gsap.set(kb, { opacity: 1 });
    const lL = L(g1, 720, 110, '在爱里学', GOLD, 26), ok = at_(OK(g1, 820, 190, 46), 820, 174);
    // 左边：在恐惧里学
    const kf = person(g1, { x: 250, y: GY, h: 110, op: 0, kind: 'child', hair: true }); kf.pose(tl, 0, 'sit', .01, SIT); kf.face(tl, 0, 'worry', .01);
    const kc = chair(g1, kf, 250, GY, 1); hide(kc); const kt = GY - kf.SH - 22, kd = desk(g1, 278, 370, kt, GY); hide(kd);
    const rod = rodG(g1, 90); rod.st.x = 330; rod.st.y = kt - 90; rod.st.rot = -40; rod.draw(); gsap.set(rod, { opacity: 0 });
    const lF = L(g1, 280, 110, '在恐惧里学', SOFT, 26), xf = at_(X(g1, 180, 190, 46), 180, 174);
    // 后半：还不会爱的人
    const g2 = mk('g', {}, svg), lt = LT(g2, 880, 80, 32, 10), way = P(g2, `M520,${GY - 3} L850,${GY - 3}`, { c: GOLD, w: 2.4, dash: '6 9', op: 0 });
    const wd = person(g2, { x: 520, y: GY, h: 150, op: 0, hair: true }); wd.face(tl, 0, 'neutral', .01);
    const tb = tabletsG(g2, 300, 120, .6), cl = cloudG(g2, 300, 176, .8, 'rgba(50,54,70,.7)'), lB = L(g2, 700, 150, '把人带回来了', GOLD, 26);
    on(tl, dv, tE - .3, .5); [mo, ka, kf].forEach(f => { f.fade(tl, tE - .2, .4, .6); f.breathe(tl, tE, tNy + 1); }); tl.to([kc, kd], { opacity: .4, duration: .6 }, tE - .2);
    // 在爱里学
    mo.fade(tl, tLo - .3, 1, .4); ka.fade(tl, tLo - .3, 1, .4); SHOW(tl, lL, tLo + .2); hearts(tl, g1, 680, 220, tLo + .6, 3, { s: 9 });
    // 比在恐惧里学
    tl.to([kc, kd], { opacity: 1, duration: .4 }, tFe - .3); kf.fade(tl, tFe - .3, 1, .4); on(tl, rod, tFe, .4); kf.shakeBody(tl, tFe + .3, 1.6, .8); SHOW(tl, lF, tFe + .2);
    tl.to(rod.st, { rot: -26, duration: .14, yoyo: true, repeat: 9, ease: 'sine.inOut', onUpdate: () => rod.draw() }, tFe + .3);
    // 要更好
    const tGd = OPT(AT, s, 'good', tFe + 1.8); popIn(tl, ok, tGd, .45); popIn(tl, xf, tGd + .2, .45);
    // 可是在人还不会爱的时候：一个心是灰的人背着光走远
    fadeOut(tl, g1, tNy - .3, .6); on(tl, [lt, way], tNy - .1, .7); wd.show(tl, tNy, .6); wd.breathe(tl, tNy, tBa + 4);
    const hc = at_(heartEmpty(svg, 0, 0, 10), 0, 0); wd.walk(tl, tNy + .3, 300, 2.2); wd.face(tl, tNy + .4, 'neutral');
    const [ex, ey] = wd.chestAt(); gsap.set(hc, { x: ex, y: ey }); tl.to(hc, { opacity: 1, duration: .5 }, tNy + 2.4);
    // 神用律法的辛酸：头上两块石版、下一阵小雨；他停下来，转身
    popIn(tl, tb, tLa - .1, .5); on(tl, cl, tLa + .2, .4); const rn = rain(tl, g2, 250, 350, 186, 260, tLa + .3, 1.8, { n: 12 }); wd.face(tl, tLa + .5, 'worry'); wd.shakeBody(tl, tLa + .6, .6, .6);
    wd.turn(tl, tLa + 1.3, 1); wd.to(tl, tLa + 1.4, .4, { head: -12 });
    // 把人带回来了：走回光那边，心亮了
    fadeOut(tl, [tb, cl, rn], tBa - .2, .5); tl.to(hc, { opacity: 0, duration: .3 }, tBa); wd.walk(tl, tBa, 600, 1.1); wd.face(tl, tBa + .3, 'happy');
    const hg = at_(heartGold(svg, 612, GY - 96, 10), 612, GY - 96); popIn(tl, hg, tBa + 1.1, .45); SHOW(tl, lB, tBa + .4); sparkle(tl, svg, 612, GY - 100, tBa + 1.2, { r: 24 });
  };

  // ════════ 收尾 ════════
  // ── 留一个问题：一个人朝着光慢慢走，停下来想：我跟随神，更多是因为怕（想的泡泡里一根发抖的棍子），还是因为爱（另一个泡泡里一颗金色的心）？
  A.ask20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 328, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMi = OPT(AT, s, 'mine', t0 + 1.4), tFo = OPT(AT, s, 'follow', tMi + 1.7), tFe = OPT(AT, s, 'fear', tFo + 1.3), tLo = OPT(AT, s, 'love', tFe + 1.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const lt = LT(svg, 860, 66, 32, 10), way = P(svg, `M300,${GY - 3} L840,${GY - 3}`, { c: GOLD, w: 2.4, dash: '6 9', op: 0 });
    const me = person(svg, { x: 330, y: GY, h: 150, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const b1 = bubble(svg, 290, 110, 130, 96, 410, 190, { kind: 'think' }), b2 = bubble(svg, 610, 110, 130, 96, 500, 190, { kind: 'think' });
    const rd = rulerG(b1.inner, 290, 112, -32, 70); gsap.set(rd, { opacity: 1 });
    const hg = heartGold(b2.inner, 610, 112, 22); gsap.set(hg, { opacity: 1 }); const q = at_(QM(svg, 450, 96, 50), 450, 80);
    on(tl, [lt, way], tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tLo + 4); me.walk(tl, t0 + .2, 400, 1.3);
    // 是我自己在想的
    me.pose(tl, tMi, 'think', .5); me.face(tl, tMi + .2, 'look');
    // 我跟随神：再往光那边走两步
    me.pose(tl, tFo - .3, 'stand', .4); me.walk(tl, tFo - .2, 456, 1); me.face(tl, tFo, 'smile');
    // 更多是因为怕？
    POP(tl, b1, tFe, .5); tl.to(rd, { rotation: 8, svgOrigin: '262 130', duration: .1, yoyo: true, repeat: 9, ease: 'sine.inOut' }, tFe + .4); me.face(tl, tFe + .2, 'worry'); me.turn(tl, tFe + .1, -1);
    // 还是因为爱？
    POP(tl, b2, tLo - .1, .5); me.turn(tl, tLo, 1); me.face(tl, tLo + .2, 'look'); popIn(tl, q, tLo + .25, .4); tl.to(hg, { scale: 1.15, svgOrigin: '610 112', duration: .5, yoyo: true, repeat: 1 }, tLo + .6);
  };

  // ── 下一次读第十五章（很短：一卷小小的书），整章就是一段祷告：奥古斯丁跪着向光祷告（神只画成光）；
  //    使我坚决爱你（心亮了），全心全意握住你的手（举起双手伸向光——不画神的手）；他还求神，把小时候学到的说话、书写、阅读、计算
  //    （四个小图一个个出来），都拿来服事神（四个小图飞进光里）
  A.next20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSh = OPT(AT, s, 'short', t0 + 1.6), tPr = OPT(AT, s, 'prayer', tSh + 1.2), tLo = OPT(AT, s, 'love', tPr + 3.7), tHo = OPT(AT, s, 'hold', tLo + 1.6), tMo = OPT(AT, s, 'more', tHo + 2), tFo = OPT(AT, s, 'four', tMo + 1),
      tS1 = OPT(AT, s, 'sp', tFo + 2.1), tS2 = OPT(AT, s, 'wr', tS1 + .6), tS3 = OPT(AT, s, 'rd', tS2 + .6), tS4 = OPT(AT, s, 'ca', tS3 + .6), tSe = OPT(AT, s, 'serve', tS4 + .8);
    ground(svg, 60, 940, GY, { a: .3 });
    const LX = 760, LY = 96, lt = LT(svg, LX, LY, 40, 12);
    const aug = person(svg, { x: 520, y: GY, h: 176, op: 0, beard: true }); aug.pose(tl, 0, 'kneelPray', .01); aug.face(tl, 0, 'content', .01);
    const l15 = L(svg, 150, 64, '第十五章', GOLD, 26), sc = scrollG(svg, 150, 118, 46, 30), lS = L(svg, 150, 166, '很短', SOFT, 22), lP = L(svg, 520, 150, '一段祷告', GOLD, 24);
    const pr = P(svg, `M546,196 Q640,150 ${LX - 30},${LY + 20}`, { c: GOLD, w: 2.2, dash: '5 6', op: 0 }), ag = glow(svg, 520, GY - 90, 90, { a: .45 });
    const [cx, cy] = aug.chestAt(), hg = at_(heartGold(svg, cx + 4, cy, 11), cx + 4, cy);
    const IX = [110, 210, 310, 410], IY = 262, icons = [sayB(svg, IX[0], IY - 8, IX[0] - 16, IY + 22, LIGHT, 70), quillG(svg, IX[1], IY, 1), openBookG(svg, IX[2], IY, .7), abacusG(svg, IX[3], IY, .8)];
    icons.forEach((g, i) => { g._o = `${IX[i]} ${IY}`; });
    const iL = ['说话', '书写', '阅读', '计算'].map((t, i) => L(svg, IX[i], IY + 60, t, SOFT, 22)), lSe = L(svg, LX, 196, '服事神', GOLD, 26);
    on(tl, lt, tE - .4, .8); aug.show(tl, tE - .3); aug.breathe(tl, tE, tSe + 5); SHOW(tl, l15, t0 + .6);
    // 这一章很短
    popIn(tl, sc, tSh + .1, .45); SHOW(tl, lS, tSh + .4);
    // 整章就是一段祷告
    on(tl, pr, tPr + .2, .6); on(tl, ag, tPr + .1, .8); SHOW(tl, lP, tPr + .5); aug.to(tl, tPr + .3, .5, { head: 6 });
    // 使我坚决爱你：心亮了
    fadeOut(tl, [sc, lS, l15], tLo - .6, .5); popIn(tl, hg, tLo + .2, .55); tl.to(hg, { scale: 1.2, svgOrigin: `${cx + 4} ${cy}`, duration: .45, yoyo: true, repeat: 1 }, tLo + .8);
    // 全心全意握住你的手：举起双手伸向光（不画神的手）
    fadeOut(tl, [lP, pr], tHo - .3, .4); aug.pose(tl, tHo, 'kneelUp', .6, { a1: 132, e1: 6, a2: 124, e2: 10 }); aug.face(tl, tHo + .2, 'happy');
    const [rx, ry] = aug.handAt(1), reach = P(svg, `M${rx + 8},${ry - 8} Q${(rx + LX) / 2},${Math.min(ry, LY) - 24} ${LX - 34},${LY + 8}`, { c: GOLD, w: 2.2, dash: '5 6', op: 0 });
    drawOn(tl, reach, tHo + .4, .6); sparkle(tl, svg, rx, ry, tHo + .5, { r: 20 }); tl.to(ag, { scale: 1.25, svgOrigin: `520 ${GY - 90}`, duration: .6, yoyo: true, repeat: 1 }, tHo + .3); tl.to(lt, { scale: 1.18, svgOrigin: `${LX} ${LY}`, duration: .6, yoyo: true, repeat: 1 }, tHo + .4);
    // 他还求神
    aug.pose(tl, tMo, 'kneelPray', .6); aug.face(tl, tMo + .2, 'content'); fadeOut(tl, reach, tMo + .1, .5);
    // 说话、书写、阅读、计算
    [tS1, tS2, tS3, tS4].forEach((t, i) => { if (i === 0) POP(tl, icons[0], t, .45); else popIn(tl, icons[i], t, .45); SHOW(tl, iL[i], t + .2); });
    // 都拿来服事神：四个小图飞进光里
    fadeOut(tl, iL, tSe + .9, .5); icons.forEach((g, i) => { along(tl, g, tSe + i * .18, 1.4, [IX[i], IY], [(IX[i] + LX) / 2, 120 - i * 10], [LX, LY]); tl.to(g, { opacity: 0, duration: .3 }, tSe + i * .18 + 1.2); });
    tl.to(lt, { scale: 1.3, svgOrigin: `${LX} ${LY}`, duration: .5, yoyo: true, repeat: 1 }, tSe + 1.3); sparkle(tl, svg, LX, LY, tSe + 1.4, { r: 40 }); SHOW(tl, lSe, tSe + .5); aug.face(tl, tSe + 1.2, 'happy');
  };
})();
