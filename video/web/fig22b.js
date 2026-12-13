// 第二十讲（卷一第十四章）例子的火柴人动画（二）：第五句到第八句（被吓着读希腊文、奶妈逗着学拉丁文、学母语、在关系里学、信仰在家里传、申命记、自由的好奇心、爱里没有惧怕）。
// 画法、约定同 fig22.js：神只画成光；例子都是真实的事（圣经、历史、日常生活）；字都等说到的时候才出来。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, haha, rgba, base, OPT, desk, chair, house } = window.FIG;
  const { hide, fadeOut, X, OK, QM, mover, heartG, bibleG } = window.FIG13H;
  const { rodG, bedG, ballG, tEnter, P, on, drawOn, heartGold } = window.FIG16H;
  const { scrollG, bookG, openBookG, cloudG, wavesG, pulse, podiumG, arrowP, held, popIn } = window.FIG17H;
  const { beamG, panelG, roadP, at_ } = window.FIG18H;
  const { chalkG, breadG, along, L, rnd, COOL, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND, CLAY, SIT, READ, WRITE20 } = window.FIG20H;
  const { rulerH, slateH, LT, linkP } = window.FIG21H;
  const { pageG, sayB, classG, magH, flyG, rulerG, HONEY } = window.FIG22H;
  const A = window.ANIMS;
  const MOM = '#e8c8b0', NURSE = '#cdbfa3';

  // ── 这一部分用到的小东西 ──
  // 苹果（中心 (x, y)）
  const appleG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x},${y - 9 * s} C${x - 16 * s},${y - 18 * s} ${x - 20 * s},${y + 4 * s} ${x - 9 * s},${y + 13 * s} Q${x},${y + 17 * s} ${x + 9 * s},${y + 13 * s} C${x + 20 * s},${y + 4 * s} ${x + 16 * s},${y - 18 * s} ${x},${y - 9 * s} Z`, fill: 'rgba(224,120,100,.5)', stroke: '#e8907a', 'stroke-width': 2.2 }, g);
    P(g, `M${x},${y - 9 * s} q1,${-7 * s} ${4 * s},${-10 * s}`, { c: WOOD, w: 2 }); mk('ellipse', { cx: x + 8 * s, cy: y - 17 * s, rx: 6 * s, ry: 3 * s, fill: rgba(GREEN, .5), stroke: GREEN, 'stroke-width': 1.4, transform: `rotate(-24 ${x + 8 * s} ${y - 17 * s})` }, g);
    g._o = `${x} ${y}`; return g; };
  // 一个杯子（底边中心 x、桌面 gy）
  const mugG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 13 * s},${gy - 30 * s} L${x - 11 * s},${gy} L${x + 11 * s},${gy} L${x + 13 * s},${gy - 30 * s} Z`, fill: 'rgba(160,200,230,.25)', stroke: '#9fc6e6', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x + 12 * s},${gy - 24 * s} q${12 * s},${2 * s} ${10 * s},${10 * s} q${-1 * s},${6 * s} ${-10 * s},${6 * s}`, { c: '#9fc6e6', w: 2 }); g._o = `${x} ${gy - 15 * s}`; return g; };
  // 太阳（中心 (x, y)）/ 月亮
  const sunG = (par, x, y, r = 18) => { const g = mk('g', { opacity: 0 }, par);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; P(g, `M${(x + r * 1.35 * Math.cos(a)).toFixed(1)},${(y + r * 1.35 * Math.sin(a)).toFixed(1)} L${(x + r * 1.75 * Math.cos(a)).toFixed(1)},${(y + r * 1.75 * Math.sin(a)).toFixed(1)}`, { c: '#f3d38c', w: 2.2 }); }
    mk('circle', { cx: x, cy: y, r, fill: rgba(GOLD, .45), stroke: '#f3d38c', 'stroke-width': 2.2 }, g); g._o = `${x} ${y}`; return g; };
  const moonG = (par, x, y, r = 16) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x},${y - r} A${r},${r} 0 1 0 ${x},${y + r} A${r * .75},${r * .75} 0 1 1 ${x},${y - r} Z`, fill: 'rgba(255,236,190,.5)', stroke: '#ffe7b0', 'stroke-width': 1.6 }, g); g._o = `${x} ${y}`; return g; };
  // 一摞书（底边中心 x、地面/桌面 gy；n 本）
  const stackG = (par, x, gy, n = 3) => { const g = mk('g', { opacity: 0 }, par), cs = ['#d9c9a8', '#9fc6e6', '#e8b4a8', '#b8d8a0'];
    for (let i = 0; i < n; i++) mk('rect', { x: x - 26 + (i % 2) * 4, y: gy - 12 * (i + 1), width: 52, height: 11, rx: 2, fill: rgba(cs[i % 4], .3), stroke: cs[i % 4], 'stroke-width': 1.8 }, g);
    g._o = `${x} ${gy}`; return g; };
  // 球往上抛、落到 (x1, y1)
  const toss = (tl, b, x0, y0, x1, y1, hh, t, d) => along(tl, b, t, d, [x0, y0], [(x0 + x1) / 2, Math.min(y0, y1) - hh * 2], [x1, y1], 'none');
  // 左朝向的人拿着有字的东西：字翻回来
  const unflip = g => { g.firstChild.setAttribute('transform', 'scale(-1,1)'); return g; };

  // ════════ 第五句 ════════
  // ── 大人用恐吓和责罚逼着他读：孩子坐在桌边看一页希腊字，头上问号；一个大人在旁边喊（气泡）；满页的外国字（上面放大的一页），一个都不认识（问号越来越多）；
  //    老师走到桌边，举起戒尺“啪”地打在桌上，孩子发抖、冒汗；他学到的不只是希腊文：想的气泡里一本书在发抖——读书就是害怕
  A.scare20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFo = OPT(AT, s, 'force', t0 + 1.5), tPa = OPT(AT, s, 'page', tFo + 5.9), tNo = OPT(AT, s, 'none', tPa + 2.2), tTe = OPT(AT, s, 'teacher', tNo + 1.1),
      tRu = OPT(AT, s, 'ruler', tTe + 2), tNl = OPT(AT, s, 'notonly', tRu + 1.6), tFe = OPT(AT, s, 'fear', tNl + 4.2);
    ground(svg, 80, 920, GY, { a: .3 });
    const kid = person(svg, { x: 290, y: GY, h: 170, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01, READ); kid.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, kid, 290, GY, 1); hide(ch); const top = GY - kid.SH - 22, dk = desk(svg, 322, 560, top, GY); hide(dk);
    const pg = pageG(svg, 398, top - 38, 96, 70, ['Α Β Γ Δ', 'Ε Ζ Η Θ', 'Ι Κ Λ Μ'], 14);
    const big = pageG(svg, 540, 146, 260, 150, ['Α Β Γ Δ Ε Ζ Η', 'Θ Ι Κ Λ Μ Ν Ξ', 'Ο Π Ρ Σ Τ Υ Φ', 'Χ Ψ Ω Α Β Γ Δ'], 20);
    const qs = [[290, 236, 50], [238, 250, 34], [342, 226, 30], [210, 214, 26]].map(([x, y, z]) => at_(QM(svg, x, y, z), x, y - z * .36));
    const te = person(svg, { x: 820, y: GY, h: 200, op: 0, f: -1, beard: true }); te.face(tl, 0, 'angry', .01);
    const ru = rulerH(te.root); te.hold(ru, 1, 0, 0, 0, 1); hide(ru);
    const sh = bubble(svg, 700, 104, 104, 66, 792, 196, { kind: 'shout', c: BADL, t: '！', s: 40 });
    const l1 = L(svg, 820, 410, '恐吓和责罚', BADL, 22), l2 = L(svg, 540, 50, '满页的外国字', SOFT, 22), l3 = L(svg, 540, 110, '不只是希腊文', SOFT, 24);
    const th = bubble(svg, 170, 116, 176, 104, 262, 236, { kind: 'think', c: BADL });
    gsap.set(openBookG(th.inner, 170, 122, .8), { opacity: 1 }); P(th.inner, 'M118,100 l-9,-5 M118,122 l-11,0 M118,144 l-9,5 M222,100 l9,-5 M222,122 l11,0 M222,144 l9,5', { c: BADL, w: 2.2 });
    const l4 = L(svg, 440, 410, '读书，就是害怕', BADL, 24);
    on(tl, [ch, dk], tE - .4, .5); on(tl, pg, tE - .3, .5); kid.show(tl, tE - .3); kid.breathe(tl, tE, tFe + 6);
    // 一个字都不认识
    kid.face(tl, t0 + .2, 'blank'); popIn(tl, qs[0], t0 + .3, .45);
    // 大人用恐吓和责罚来逼着他读：大人出来，喊（气泡），指着书；孩子一缩
    te.show(tl, tFo - .4); te.breathe(tl, tFo, tFe + 6); POP(tl, sh, tFo + .1, .5); te.pose(tl, tFo + .1, 'point', .4); te.face(tl, tFo + .1, 'shout'); SHOW(tl, l1, tFo + .5);
    kid.shakeBody(tl, tFo + .3, .7, .8); kid.face(tl, tFo + .4, 'worry'); UNPOP(tl, sh, tFo + 2.4); te.face(tl, tFo + 2.4, 'angry'); te.pose(tl, tFo + 2.6, 'cross', .5);
    // 一个孩子看着满页的外国字：上面放大的一页
    popIn(tl, big, tPa + .1, .6); SHOW(tl, l2, tPa + .4); kid.face(tl, tPa + .3, 'blank');
    // 一个都不认识：问号越来越多
    qs.slice(1).forEach((q, i) => popIn(tl, q, tNo + .1 + i * .25, .4)); kid.face(tl, tNo + .3, 'worry');
    // 旁边站着一个老师：走到桌边
    fadeOut(tl, l1, tTe - .2, .4); te.pose(tl, tTe - .1, 'relax', .3); te.walk(tl, tTe + .1, 640, 1.2);
    // 手里拿着戒尺：举起来，“啪”地打在桌上；孩子发抖、冒汗
    on(tl, ru, tRu - .2, .3); te.pose(tl, tRu, { a1: 160, e1: 10 }, .45); te.pose(tl, tRu + .8, { a1: 30, e1: 30 }, .16, {}, 'power3.in');
    sparkle(tl, svg, 516, top - 4, tRu + .96, { r: 30, c: '#ffd6b0' }); kid.shakeBody(tl, tRu + .96, 1.2, 1.2); kid.sweat(tl, tRu + 1.1, 1.6); kid.face(tl, tRu + 1, 'cry');
    te.pose(tl, tRu + 1.6, { a1: 60, e1: 60 }, .5);
    // 他学到的不只是希腊文
    fadeOut(tl, [big, l2, ...qs], tNl - .2, .5); SHOW(tl, l3, tNl + .3); kid.face(tl, tNl + .4, 'worry');
    // 读书，就是害怕：想的气泡里一本书在发抖
    POP(tl, th, tFe + .05, .5); tl.to(th.inner, { x: 2, duration: .07, yoyo: true, repeat: 15, ease: 'sine.inOut' }, tFe + .6); SHOW(tl, l4, tFe + .4); kid.face(tl, tFe + .2, 'cry');
  };

  // ════════ 第六句 ════════
  // ── 拉丁文呢？他一开始也不会（问号），可是一点都不怕（戒尺打叉）；奶妈捂脸、张开手逗他（躲猫猫），他笑了；大人们说说笑笑；
  //    一起抛球玩；他自己留心听（大人的话一波波传过来）；就学会了：他自己的金色气泡冒出来
  A.nurse20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNp = OPT(AT, s, 'nope', t0 + 1.3), tNf = OPT(AT, s, 'nofear', tNp + 2.8), tTe = OPT(AT, s, 'tease', tNf + 2.7), tLa = OPT(AT, s, 'laugh', tTe + 2.2),
      tPl = OPT(AT, s, 'play', tLa + 2), tLi = OPT(AT, s, 'listen', tPl + 1.4), tLe = OPT(AT, s, 'learned', tLi + 1.5);
    ground(svg, 80, 920, GY, { a: .3 });
    const nu = person(svg, { x: 340, y: GY, h: 190, op: 0, dress: NURSE, veil: NURSE, c: '#e2d6c0' }); nu.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 480, y: GY, h: 100, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'neutral', .01);
    const fa = person(svg, { x: 680, y: GY, h: 196, op: 0, hair: true, f: -1 }); fa.face(tl, 0, 'smile', .01);
    const sl = chalkG(svg, 150, 122, ['A B C'], { w: 130, h: 64, s: 28 }), lL = L(svg, 150, 188, '拉丁文', SOFT, 22);
    const qm = at_(QM(svg, 492, 236, 50), 492, 218);
    const rd = rulerG(svg, 860, 116, -24, 100), xx = at_(X(svg, 860, 128, 56), 860, 108), lN = L(svg, 860, 186, '一点都不怕', GOLD, 22);
    const ball = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 520, cy: 300, r: 11, fill: 'rgba(240,180,140,.4)', stroke: '#f0b48c', 'stroke-width': 2.2 }, ball); P(ball, 'M509,300 Q520,294 531,300', { c: '#f0b48c', w: 1.6 }); ball._o = '520 300';
    const w1 = wavesG(svg, 372, 210, 1, 3, LIGHT), w2 = wavesG(svg, 648, 206, -1, 3, LIGHT); [w1, w2].forEach(w => w.ws.forEach(a => gsap.set(a, { opacity: 0 })));   // 波纹先藏着，由 pulse 一道道亮起来（不然组一亮就先整个闪一下）
    const say = sayB(svg, 560, 200, 492, 290, GOLD, 86), lE = L(svg, 560, 140, '就学会了', GOLD, 24);
    on(tl, sl, tE - .3, .5); nu.show(tl, tE - .3); kid.show(tl, tE - .2); [nu, kid].forEach(p => p.breathe(tl, tE, tLe + 6)); SHOW(tl, lL, t0 + .5);
    // 一开始他也不会
    popIn(tl, qm, tNp + .1, .45); kid.face(tl, tNp + .2, 'look');
    // 可是他学拉丁文一点都不怕，也没有受折磨：戒尺打叉
    on(tl, rd, tNf - .1, .4); popIn(tl, xx, tNf + .5, .4); SHOW(tl, lN, tNf + .4); kid.face(tl, tNf + .4, 'smile');
    // 奶妈逗他玩的时候：躲猫猫，捂脸，再张开手；孩子笑
    fadeOut(tl, qm, tTe - .2, .3); nu.pose(tl, tTe, 'face', .4); nu.pose(tl, tTe + 1, 'open', .35); nu.face(tl, tTe + 1, 'laugh');
    kid.face(tl, tTe + 1.1, 'laugh'); kid.hop(tl, tTe + 1.2, 8, 2); haha(tl, svg, 500, 240, tTe + 1.2, 1.1, { c: '#f3d38c' });
    // 大家说说笑笑的时候：又来一个大人，说着笑着
    fa.show(tl, tLa - .4); fa.breathe(tl, tLa, tLe + 6); nu.pose(tl, tLa, 'relax', .4); fa.talk(tl, tLa + .1, 1.3, 'talkh', 'laugh'); nu.talk(tl, tLa + .4, 1.1, 'talkh', 'laugh'); haha(tl, svg, 520, 170, tLa + .3, 1.6, { c: '#f3d38c' });
    // 一起玩游戏的时候：球抛过来抛过去
    on(tl, ball, tPl - .1, .2); fa.pose(tl, tPl - .2, 'give', .3); kid.pose(tl, tPl - .2, { a1: 70, e1: 20, a2: 60, e2: 24 }, .3);
    toss(tl, ball, 650, 290, 508, 318, 40, tPl, .7); toss(tl, ball, 508, 318, 650, 290, 40, tPl + .75, .7); kid.face(tl, tPl + .2, 'happy');
    // 他自己留心听：大人那边的话一波波传过来，孩子歪着头听
    fadeOut(tl, ball, tLi - .2, .3); [fa, kid].forEach(p => p.pose(tl, tLi - .2, 'relax', .3)); kid.to(tl, tLi, .4, { head: -12 }); kid.face(tl, tLi + .1, 'look');
    on(tl, [w1.g, w2.g], tLi, .2); pulse(tl, w1.ws, tLi + .1, 2); pulse(tl, w2.ws, tLi + .3, 2); nu.talk(tl, tLi, 1, 'talk', 'smile'); fa.talk(tl, tLi + .3, 1, 'talk', 'smile');
    // 就学会了：他自己说出来（金色的气泡），心冒出来
    fadeOut(tl, [w1.g, w2.g], tLe - .2, .3); kid.to(tl, tLe, .3, { head: 0 }); POP(tl, say, tLe + .1, .5); kid.talk(tl, tLe + .1, 1.2, 'talk', 'happy'); SHOW(tl, lE, tLe + .3);
    hearts(tl, svg, 420, 250, tLe + .6, 3, { s: 9 }); nu.face(tl, tLe + .4, 'happy'); fa.face(tl, tLe + .4, 'happy');
  };

  // ── 学母语：一个两岁的小孩站在中间（没有人拿着戒尺教他：戒尺打叉）；妈妈过来把他抱起来；奶奶弯着腰逗他，他咯咯笑；他就会说了（金色气泡、心）
  A.mother20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMt = OPT(AT, s, 'mt', t0 + 2), tNr = OPT(AT, s, 'noruler', t0 + 3.1), tTw = OPT(AT, s, 'two', tNr + 1.5), tMo = OPT(AT, s, 'mom', tTw + 3.3), tGm = OPT(AT, s, 'grandma', tMo + 1.1), tCa = OPT(AT, s, 'can', tGm + 1);
    ground(svg, 80, 920, GY, { a: .3 });
    const mo = person(svg, { x: 300, y: GY, h: 200, op: 0, dress: MOM, hair: true }); mo.face(tl, 0, 'smile', .01);
    // 抱在怀里的孩子（画在妈妈身上，跟着妈妈动）：坐在妈妈的小臂上
    const hk = person(mo.root, { x: 30, y: -mo.LEG * .93 - 26, h: 82, op: 0, kind: 'child', hair: true }); hk.pose(tl, 0, 'sit', .01, { a1: 60, e1: 40, a2: 40, e2: 60 }); hk.face(tl, 0, 'happy', .01);
    const kid = person(svg, { x: 470, y: GY, h: 84, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'neutral', .01);
    const gm = person(svg, { x: 560, y: GY, h: 180, op: 0, dress: '#b8b0a4', veil: '#b8b0a4', c: '#d8d0c4', f: -1 }); gm.face(tl, 0, 'smile', .01);
    const lM = L(svg, 470, 112, '学母语', GOLD, 26), rd = rulerG(svg, 640, 200, -24, 96), xx = at_(X(svg, 640, 214, 56), 640, 194), lT = L(svg, 470, 410, '两岁', SOFT, 22);
    const say = sayB(svg, 566, 150, 446, 206, GOLD, 90), lC = L(svg, 566, 96, '他就会了', GOLD, 24);
    kid.show(tl, tE - .3); kid.breathe(tl, tE, tMo + 1); kid.to(tl, tE, 1.2, { head: -8 }); SHOW(tl, lM, tMt + .3);
    // 没有人会拿着戒尺去教一个两岁的孩子说话：戒尺打叉
    on(tl, rd, tNr, .4); popIn(tl, xx, tNr + .7, .4); kid.face(tl, tNr + .3, 'look'); SHOW(tl, lT, tTw + 1); kid.hop(tl, tTw + .8, 6, 1);
    // 妈妈抱着他：妈妈走过来，把他抱起来
    fadeOut(tl, [rd, xx, lM], tMo - .9, .5); fadeOut(tl, lT, tMo - .5, .4); mo.show(tl, tMo - 1.2); mo.breathe(tl, tMo, tCa + 6); mo.walk(tl, tMo - 1.1, 400, .9);
    mo.pose(tl, tMo - .1, 'give', .3, { lean: 14 }); kid.fade(tl, tMo + .2, 0, .25); hk.show(tl, tMo + .2, .25); mo.pose(tl, tMo + .4, 'carry', .45, { a1: 50, e1: 60, head: 14 }); hk.face(tl, tMo + .5, 'happy');
    // 奶奶逗着他：奶奶弯着腰，在他面前挥挥手；他咯咯笑
    gm.show(tl, tGm - .5); gm.breathe(tl, tGm, tCa + 6); gm.pose(tl, tGm - .2, { a1: 100, e1: 26, a2: 14, e2: 20 }, .4, { lean: 16, head: 10 }); gm.gesture(tl, tGm + .1, 1.3, 1.2, 2.4);
    hk.face(tl, tGm + .3, 'laugh'); haha(tl, svg, 392, 150, tGm + .3, 1, { c: '#f3d38c' }); mo.face(tl, tGm + .3, 'happy');
    // 他就会了：自己说出来，心冒出来
    gm.pose(tl, tCa - .1, 'relax', .4); POP(tl, say, tCa + .05, .5); hk.talk(tl, tCa + .1, 1.2, 'talk', 'happy'); SHOW(tl, lC, tCa + .4); hearts(tl, svg, 500, 214, tCa + .6, 3, { s: 9 });
  };

  // ── 第八章：大人指着桌上的苹果说名字，孩子跟着说；然后孩子自己指着杯子，自己说出来（金色气泡）
  A.point20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPo = OPT(AT, s, 'point', t0 + 1.6), tNa = OPT(AT, s, 'name', tPo + 2.3), tSe = OPT(AT, s, 'self', tNa + 1.1);
    ground(svg, 80, 920, GY, { a: .3 });
    const ad = person(svg, { x: 250, y: GY, h: 200, op: 0, hair: true, dress: MOM }); ad.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 400, y: GY, h: 100, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const tb = desk(svg, 560, 820, 300, GY); hide(tb); const ap = appleG(svg, 620, 284, 1.2), mg = mugG(svg, 760, 300, 1.2);
    const l8 = L(svg, 150, 70, '第八章', SOFT, 22), b1 = sayB(svg, 270, 112, 262, 186, LIGHT, 90), b2 = sayB(svg, 460, 196, 412, 272, LIGHT, 76), lN = L(svg, 620, 220, '说出名字', GOLD, 22);
    const b3 = sayB(svg, 520, 186, 414, 272, GOLD, 90), lS = L(svg, 760, 220, '自己学会说话', GOLD, 22);
    on(tl, tb, tE - .4, .5); on(tl, [ap, mg], tE - .3, .5); ad.show(tl, tE - .3); kid.show(tl, tE - .2); [ad, kid].forEach(p => p.breathe(tl, tE, tSe + 6)); SHOW(tl, l8, t0 + .6);
    // 他是看着大人指的东西：大人指着苹果，孩子转过去看
    ad.pose(tl, tPo, 'point', .45); sparkle(tl, svg, 620, 280, tPo + .5, { r: 26 }); kid.to(tl, tPo + .3, .4, { head: -6 }); kid.face(tl, tPo + .4, 'look');
    // 说出名字：大人说，孩子跟着说
    POP(tl, b1, tNa - .1, .45); ad.talk(tl, tNa - .1, 1, 'talk', 'smile'); UNPOP(tl, b1, tNa + 1); POP(tl, b2, tNa + .6, .45); kid.talk(tl, tNa + .6, .8, 'talk', 'happy'); SHOW(tl, lN, tNa + .5);
    // 自己学会说话的：孩子自己指着杯子，说出来
    UNPOP(tl, b2, tSe - .1); ad.pose(tl, tSe, 'relax', .4); kid.pose(tl, tSe + .1, 'point', .4); sparkle(tl, svg, 760, 282, tSe + .5, { r: 24 }); POP(tl, b3, tSe + .7, .45); kid.talk(tl, tSe + .7, 1, 'talk', 'happy');
    SHOW(tl, lS, tSe + 1.3); ad.face(tl, tSe + .9, 'happy'); hearts(tl, svg, 330, 200, tSe + 1.4, 2, { s: 9 });
  };

  // ════════ 第七句 ════════
  // ── 没有人逼我（拿棍子的大人打叉）、没有人责罚我（戒尺打叉）；是我自己想把心里的意思说出来：胸口亮了一颗心，嘴边一个气泡；
  //    所以去学那些话：四周飘来一个个小气泡，聚到他的气泡里
  A.want20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNf = OPT(AT, s, 'noforce', t0 + 2), tNp = OPT(AT, s, 'nopunish', tNf + 1.2), tWa = OPT(AT, s, 'want', tNp + 1.6), tLe = OPT(AT, s, 'learn', tWa + 4);
    ground(svg, 80, 920, GY, { a: .3 });
    const kid = person(svg, { x: 500, y: GY, h: 150, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'neutral', .01);
    const gh = person(svg, { x: 220, y: GY, h: 190, op: 0, c: '#8a8478' }); gh.face(tl, 0, 'angry', .01); const rod = rodG(gh.root, 80); gh.hold(rod, 1, 0, 0, -30, 1); gh.pose(tl, 0, { a1: 150, e1: 20 }, .01);
    const x1 = at_(X(svg, 220, 168, 60), 220, 146), rd = rulerG(svg, 800, 230, -24, 100), x2 = at_(X(svg, 800, 242, 56), 800, 222);
    const l1 = L(svg, 220, 410, '没有人逼我', SOFT, 22), l2 = L(svg, 800, 410, '没有人责罚我', SOFT, 22);
    const [cx, cy] = kid.chestAt(), hg = glow(svg, cx, cy, 30, { a: .95 }), hh = heartGold(svg, cx, cy + 2, 9);
    const say = sayB(svg, 600, 196, 520, 262, GOLD, 100), lW = L(svg, 600, 130, '心里的意思', GOLD, 24);
    const bs = [[160, 120], [300, 80], [760, 90], [880, 150], [420, 60]].map(([x, y]) => { const b = sayB(svg, x, y, x + 6, y + 30, LIGHT, 54); b._o = `${x} ${y}`; return b; });
    kid.show(tl, tE - .3); kid.breathe(tl, tE, tLe + 6); kid.talk(tl, t0 + .2, 1, 'talk', 'neutral');
    // 没有人逼我
    gh.show(tl, tNf - .3); on(tl, rod, tNf - .3, .3); popIn(tl, x1, tNf + .4, .4); SHOW(tl, l1, tNf + .3); gh.fade(tl, tNf + 1, .35, .5); fadeOut(tl, rod, tNf + 1, .5);
    // 也没有人责罚我
    on(tl, rd, tNp - .1, .4); popIn(tl, x2, tNp + .4, .4); SHOW(tl, l2, tNp + .3); kid.face(tl, tNp + .4, 'smile');
    // 是我自己想把心里的意思说出来：胸口亮了，一颗心；嘴边冒出一个金色的气泡
    on(tl, hg, tWa, .6); popIn(tl, hh, tWa + .3, .5); kid.pose(tl, tWa + .2, { a1: 30, e1: 100, a2: 26, e2: 104 }, .5); kid.face(tl, tWa + .4, 'content');
    kid.pose(tl, tWa + 1.6, 'open', .5); POP(tl, say, tWa + 1.8, .5); kid.talk(tl, tWa + 1.8, 1.4, 'talk', 'happy'); SHOW(tl, lW, tWa + 2.4);
    // 所以去学的那些话：四周的小气泡飘过来，聚到他的气泡里
    fadeOut(tl, [x1, x2, rd, l1, l2], tLe - .4, .4); gh.fade(tl, tLe - .4, 0, .4);
    bs.forEach((b, i) => { POP(tl, b, tLe + i * .18, .35); tl.to(b, { x: 600 - +b._o.split(' ')[0], y: 196 - +b._o.split(' ')[1], scale: .4, svgOrigin: b._o, opacity: 0, duration: .8, ease: 'power2.in' }, tLe + .5 + i * .18); });
    tl.to(say, { scale: 1.12, svgOrigin: say._o, duration: .3, yoyo: true, repeat: 1 }, tLe + 1.4); hearts(tl, svg, 470, 240, tLe + 1.5, 2, { s: 9 });
  };

  // ── 不是从老师那里学的（讲台上的老师，灰色，打叉）；是从跟我说话的人那里学的：一家人围着孩子说话；他也说给他们听；
  //    在关系里学：三个人之间连上金线；有人跟你说话，你也想跟他说话：一来一回的气泡
  A.talk20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPe = OPT(AT, s, 'people', t0 + 2.7), tBa = OPT(AT, s, 'back', tPe + 3), tBe = OPT(AT, s, 'best', tBa + 2.6), tRe = OPT(AT, s, 'rel', tBe + 1.9), tYo = OPT(AT, s, 'you', tRe + 2.3), tHi = OPT(AT, s, 'him', tYo + 1.5);
    ground(svg, 60, 940, GY, { a: .3 });
    const pd = podiumG(svg, 120, 240, 300, GY), te = person(svg, { x: 180, y: 300, h: 160, op: 0, c: '#8a8478', beard: true }); te.face(tl, 0, 'neutral', .01);
    const xx = at_(X(svg, 180, 120, 60), 180, 98);
    const mo = person(svg, { x: 520, y: GY, h: 196, op: 0, dress: MOM, hair: true }); mo.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 640, y: GY, h: 104, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'neutral', .01);
    const fa = person(svg, { x: 770, y: GY, h: 204, op: 0, hair: true, f: -1 }); fa.face(tl, 0, 'smile', .01);
    const bM = sayB(svg, 520, 110, 540, 184, LIGHT, 84), bF = sayB(svg, 790, 104, 770, 178, LIGHT, 84), bK = sayB(svg, 650, 196, 636, 282, GOLD, 80);
    const k = kid.headAt(), m = mo.headAt(), f = fa.headAt(), ln1 = linkP(svg, [m[0] + 8, m[1] - 20], [k[0] - 4, k[1] - 16]), ln2 = linkP(svg, [k[0] + 4, k[1] - 16], [f[0] - 8, f[1] - 20]);
    on(tl, pd, tE - .4, .5); te.show(tl, tE - .3); te.breathe(tl, tE, tPe + 2); te.talk(tl, t0 + .1, 1.4, 'talk', 'neutral'); popIn(tl, xx, t0 + 1.9, .4);
    // 是从跟我说话的人那里学的：一家人围着孩子说话
    mo.show(tl, tPe - .5); kid.show(tl, tPe - .4); fa.show(tl, tPe - .3); [mo, kid, fa].forEach(p => p.breathe(tl, tPe, tHi + 6));
    fadeOut(tl, [pd, xx], tPe + .4, .6); te.fade(tl, tPe + .4, 0, .6);
    POP(tl, bM, tPe + .1, .45); mo.talk(tl, tPe + .1, 1.3, 'talk', 'smile'); POP(tl, bF, tPe + .9, .45); fa.talk(tl, tPe + .9, 1.3, 'talk', 'smile'); kid.face(tl, tPe + .4, 'look'); kid.turn(tl, tPe + 1.1, 1);
    // 我也把我的想法说给他们听
    UNPOP(tl, bM, tBa - .3); UNPOP(tl, bF, tBa - .2); POP(tl, bK, tBa + .1, .45); kid.talk(tl, tBa + .1, 1.4, 'talk', 'happy'); kid.pose(tl, tBa + .1, 'open', .4); mo.nod(tl, tBa + .6, 2, 8, .24); fa.nod(tl, tBa + .8, 2, 8, .24);
    // 学语言最好的方式，是在关系里学：三个人之间连上金线
    UNPOP(tl, bK, tBe); kid.pose(tl, tBe, 'relax', .4); mo.pose(tl, tBe + .2, 'hug', .5, { a1: 70, e1: 60 }); hearts(tl, svg, 640, 220, tBe + .4, 2, { s: 9 });
    drawOn(tl, ln1, tRe + .1, .6); drawOn(tl, ln2, tRe + .4, .6); tl.to([ln1, ln2], { opacity: .5, duration: .4, yoyo: true, repeat: 3 }, tRe + 1.2);
    // 有人跟你说话：妈妈说；你也想跟他说话：孩子回答
    mo.pose(tl, tYo - .3, 'relax', .3); kid.turn(tl, tYo - .3, -1); POP(tl, bM, tYo, .45); mo.talk(tl, tYo, 1.2, 'talk', 'smile');
    UNPOP(tl, bM, tHi - .1); POP(tl, bK, tHi + .1, .45); kid.talk(tl, tHi + .1, 1.2, 'talk', 'happy'); kid.hop(tl, tHi + .3, 6, 1); hearts(tl, svg, 590, 230, tHi + .8, 3, { s: 9 });
  };

  // ── 信仰也常常这样传下去：左边三个人一个一个把一盏小光递下去；不是因为上了一门课（教室打叉）；
  //    是因为身边有一个人：一个朋友走到他身边，常常跟他说话、听他说话；把神的话活给他看：朋友把饼分给坐在路边的穷人，看着的人胸口亮了
  A.faith20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCo = OPT(AT, s, 'course', t0 + 3.8), tOn = OPT(AT, s, 'one', tCo + 2), tTa = OPT(AT, s, 'talk', tOn + 2.4), tLi = OPT(AT, s, 'listen', tTa + 1.4), tLv = OPT(AT, s, 'live', tLi + 1.4);
    ground(svg, 60, 940, GY, { a: .3 });
    const row = [120, 210, 300].map((x, i) => { const p = person(svg, { x, y: GY, h: 150 - i * 14, op: 0, hair: i !== 1, dress: i === 1 ? MOM : false }); p.face(tl, 0, 'content', .01); p.pose(tl, 0, { a1: 60, e1: 30 }, .01); return p; });
    const orb = mk('g', { opacity: 0 }, svg); gsap.set(glow(orb, 0, 0, 22, { a: .95 }), { opacity: 1 }); mk('circle', { cx: 0, cy: 0, r: 5, fill: '#fff3cf' }, orb);
    const om = mover(orb, 0, 0), hands = row.map(p => p.handAt(1));
    const cl = classG(svg, 500, 110, 1.1), xx = at_(X(svg, 500, 110, 64), 500, 88);
    const fr = person(svg, { x: 470, y: GY, h: 190, op: 0, hair: true }); fr.face(tl, 0, 'smile', .01);
    const pe = person(svg, { x: 640, y: GY, h: 186, op: 0, hair: true, f: -1 }); pe.face(tl, 0, 'neutral', .01);
    const bF = sayB(svg, 520, 140, 490, 200, LIGHT, 84), bP = sayB(svg, 640, 130, 640, 196, LIGHT, 84);
    const poor = person(svg, { x: 270, y: GY, h: 170, op: 0, beard: true, c: '#cbbfa9' }); poor.pose(tl, 0, 'sitFloor', .01); poor.face(tl, 0, 'sad', .01);
    const br = breadG(svg, 352, 272, .8), [px, py] = pe.chestAt(), pg = glow(svg, px, py, 30, { a: .95 }), ph = heartGold(svg, px, py + 2, 9);
    const lL = L(svg, 700, 90, '把神的话活给他看', GOLD, 24);
    row.forEach((p, i) => { p.show(tl, tE - .3 + i * .1); p.breathe(tl, tE, tLv + 6); });
    // 信仰也常常是这样传下去的：一盏小光从第一个人手里传到第三个人手里
    om.set(tl, tE, { x: hands[0][0], y: hands[0][1] - 10 }); on(tl, orb, tE, .5);
    om.to(tl, t0 + .3, .9, { x: hands[1][0], y: hands[1][1] - 10 }); om.to(tl, t0 + 1.5, .9, { x: hands[2][0], y: hands[2][1] - 10 }); row.forEach((p, i) => p.face(tl, t0 + .4 + i * 1.1, 'happy'));
    // 不是因为上了一门课
    on(tl, cl, tCo - .1, .5); popIn(tl, xx, tCo + .8, .4);
    // 是因为身边有一个人：一个朋友走到他身边
    fadeOut(tl, [cl, xx, orb], tOn - .3, .5); row.forEach(p => p.fade(tl, tOn - .3, 0, .5)); pe.show(tl, tOn - .4); fr.show(tl, tOn - .2); [fr, pe].forEach(p => p.breathe(tl, tOn, tLv + 6)); fr.walk(tl, tOn - .2, 540, .9); fr.face(tl, tOn + .7, 'smile');
    // 常常跟他说话
    POP(tl, bF, tTa, .45); fr.talk(tl, tTa, 1.2, 'talk', 'smile'); fr.gesture(tl, tTa, 1.2, .6); pe.face(tl, tTa + .3, 'look');
    // 听他说话
    UNPOP(tl, bF, tLi - .2); POP(tl, bP, tLi, .45); pe.talk(tl, tLi, 1.2, 'talk', 'neutral'); fr.nod(tl, tLi + .2, 2, 8, .24);
    // 把神的话活给他看：朋友把饼递给坐在路边的穷人；看着的人胸口亮了
    UNPOP(tl, bP, tLv - .2); poor.show(tl, tLv - .6); fr.walk(tl, tLv - .3, 400, .9); fr.pose(tl, tLv + .6, 'give', .4, { lean: 16 }); on(tl, br, tLv + .7, .3);
    tl.to(br, { x: -26, y: 46, duration: .6, ease: 'power2.inOut' }, tLv + 1); poor.face(tl, tLv + 1.3, 'happy'); poor.pose(tl, tLv + 1.1, { a1: 70, e1: 20 }, .4); on(tl, pg, tLv + 1.2, .6); popIn(tl, ph, tLv + 1.4, .5); pe.face(tl, tLv + 1.4, 'content');
    SHOW(tl, lL, tLv + 1.6);
  };

  // ── 奥古斯丁自己也是这样：莫妮卡坐着，小奥古斯丁靠在她膝边；第十一章；她说话，气泡里是一团光（永生）；
  //    在哪里听到的？（问号）不是在课堂上（教室打叉），是在母亲的身边（心）
  A.monica20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCh = OPT(AT, s, 'ch11', t0 + 1.9), tHe = OPT(AT, s, 'heard', tCh + 1.6), tWh = OPT(AT, s, 'where', tHe + 3.1), tNc = OPT(AT, s, 'notclass', tWh + 1.4), tMo = OPT(AT, s, 'mother', tNc + 1.2);
    ground(svg, 60, 940, GY, { a: .3 });
    const mo = person(svg, { x: 400, y: GY, h: 200, op: 0, dress: '#d9c9a8', veil: '#d9c9a8' }); mo.pose(tl, 0, 'sit', .01, { a1: 40, e1: 60, a2: 30, e2: 70 }); mo.face(tl, 0, 'smile', .01);
    const bench = P(svg, `M${400 - 40},${GY - mo.SH} L${400 + 30},${GY - mo.SH} M${400 - 34},${GY - mo.SH} L${400 - 34},${GY} M${400 + 24},${GY - mo.SH} L${400 + 24},${GY}`, { c: WOOD, w: 3, op: 0 });
    const kid = person(svg, { x: 510, y: GY, h: 100, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'content', .01);
    const lC = L(svg, 150, 70, '第十一章', SOFT, 22), say = bubble(svg, 330, 120, 120, 76, 410, 186, { c: GOLD });
    gsap.set(glow(say.inner, 330, 120, 30, { a: .95, rays: 8 }), { opacity: 1 });
    const lH = L(svg, 330, 50, '从小就听到了永生', GOLD, 24), qm = at_(QM(svg, 700, 160, 64), 700, 136), cl = classG(svg, 820, 170, 1), xx = at_(X(svg, 820, 170, 64), 820, 148);
    const lM = L(svg, 450, 410, '母亲的身边', GOLD, 24);
    on(tl, bench, tE - .4, .5); mo.show(tl, tE - .3); kid.show(tl, tE - .2); [mo, kid].forEach(p => p.breathe(tl, tE, tMo + 6)); SHOW(tl, lC, tCh + .7);
    // 他说他从小就听到了永生：莫妮卡说话，气泡里一团光
    POP(tl, say, tHe + .1, .5); mo.talk(tl, tHe + .1, 1.8, 'talk', 'smile'); kid.face(tl, tHe + .3, 'look'); kid.to(tl, tHe + .3, .4, { head: -10 }); SHOW(tl, lH, tHe + 1.9);
    // 在哪里听到的？
    popIn(tl, qm, tWh + .2, .45);
    // 不是在课堂上
    fadeOut(tl, qm, tNc - .1, .3); on(tl, cl, tNc, .4); popIn(tl, xx, tNc + .5, .4);
    // 是在母亲的身边：心冒出来，莫妮卡搂着他
    fadeOut(tl, [cl, xx], tMo - .1, .4); mo.pose(tl, tMo, { a1: 70, e1: 40, a2: 60, e2: 50 }, .5); kid.to(tl, tMo, .5, { x: 486 }); kid.face(tl, tMo + .2, 'happy'); hearts(tl, svg, 460, 230, tMo + .3, 3, { s: 9 }); SHOW(tl, lM, tMo + .7);
  };

  // ── 申命记 6:6—7：四个小画面一字排开（先都暗着）：坐在家里（屋里，父母和孩子坐在桌边）、行在路上（一起走路）、躺下（孩子躺在床上，旁边坐着妈妈，窗外月亮）、
  //    起来（太阳升起，一起伸懒腰）；说到哪一个，哪一个亮起来；不是只在教室里（教室打叉）；一边过日子，一边谈：四个画面都亮着，气泡一闪一闪
  A.deut20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'home', t0 + 9.1), tRo = OPT(AT, s, 'road', tHo + 1.5), tLi = OPT(AT, s, 'lie', tRo + 1.3), tRi = OPT(AT, s, 'rise', tLi + .9), tNc = OPT(AT, s, 'notclass', tRi + 2),
      tHr = OPT(AT, s, 'homeroad', tNc + 1.6), tLf = OPT(AT, s, 'life', tHr + 2.6), tTa = OPT(AT, s, 'talk', tLf + 1.2);
    const XS = [130, 375, 625, 870], DIM = .3;
    const vg = XS.map(x => mk('g', { opacity: 0 }, svg));
    XS.forEach(x => ground(vg[XS.indexOf(x)], x - 110, x + 110, GY, { a: .35 }));
    // 1 坐在家里
    const g1 = vg[0]; P(g1, `M40,250 L130,192 L220,250 M52,246 L52,${GY} M208,246 L208,${GY}`, { c: SAND, w: 2.4 });
    const p1 = person(g1, { x: 86, y: GY, h: 120, hair: true, dress: MOM }); p1.pose(tl, 0, 'sit', .01, SIT); p1.face(tl, 0, 'smile', .01);
    const c1 = person(g1, { x: 176, y: GY, h: 76, kind: 'child', hair: true, f: -1 }); c1.pose(tl, 0, 'sit', .01, SIT); c1.face(tl, 0, 'happy', .01);
    desk(g1, 108, 152, GY - p1.SH - 14, GY);
    // 2 行在路上
    const g2 = vg[1]; P(g2, `M270,${GY} Q375,${GY - 16} 480,${GY}`, { c: SAND, w: 2.4, dash: '6 7' });
    const p2 = person(g2, { x: 330, y: GY, h: 130, hair: true }); p2.face(tl, 0, 'smile', .01); const c2 = person(g2, { x: 380, y: GY, h: 80, kind: 'child', hair: true }); c2.face(tl, 0, 'happy', .01);
    // 3 躺下
    const g3 = vg[2]; gsap.set(bedG(g3, 560, 690, GY - 36, GY), { opacity: 1 }); gsap.set(moonG(g3, 700, 220, 16), { opacity: 1 });
    const c3 = person(g3, { x: 620, y: GY - 40, h: 80, kind: 'child', hair: true }); c3.pose(tl, 0, 'lie', .01); c3.face(tl, 0, 'content', .01);
    const p3 = person(g3, { x: 716, y: GY, h: 120, dress: MOM, hair: true, f: -1 }); p3.pose(tl, 0, 'sit', .01, { a1: 40, e1: 60, a2: 30, e2: 70 }); p3.face(tl, 0, 'smile', .01);
    // 4 起来
    const g4 = vg[3]; const sun = sunG(g4, 870, 300, 18); gsap.set(sun, { opacity: 1, y: 40 });
    const p4 = person(g4, { x: 830, y: GY, h: 130, hair: true }); p4.face(tl, 0, 'content', .01); const c4 = person(g4, { x: 900, y: GY, h: 80, kind: 'child', hair: true, f: -1 }); c4.face(tl, 0, 'yawn', .01);
    const ls = [['坐在家里', tHo], ['行在路上', tRo], ['躺下', tLi], ['起来', tRi]].map(([t], i) => L(svg, XS[i], 412, t, GOLD, 22));
    const cl = classG(svg, 500, 96, .9), xx = at_(X(svg, 500, 96, 56), 500, 76);
    const bubs = [[130, 168, 112, 220], [375, 200, 352, 250], [625, 230, 640, 290], [870, 196, 846, 246]].map(([x, y, tx, ty]) => sayB(svg, x, y, tx, ty, GOLD, 56));
    // 一开始：四个画面都暗着
    vg.forEach((g, i) => tl.to(g, { opacity: DIM, duration: .8 }, tE - .3 + i * .15)); [p1, c1, p2, c2, c3, p3, p4, c4].forEach(p => p.breathe(tl, tE, tTa + 6));
    // 坐在家里、行在路上、躺下、起来：一个一个亮起来
    tl.to(vg[0], { opacity: 1, duration: .5 }, tHo); p1.talk(tl, tHo + .2, 1, 'talk', 'smile'); SHOW(tl, ls[0], tHo + .3);
    tl.to(vg[1], { opacity: 1, duration: .5 }, tRo); p2.walk(tl, tRo, 380, 1.4); c2.walk(tl, tRo, 430, 1.4); SHOW(tl, ls[1], tRo + .3);
    tl.to(vg[2], { opacity: 1, duration: .5 }, tLi); c3.face(tl, tLi + .3, 'sleep'); SHOW(tl, ls[2], tLi + .3);
    tl.to(vg[3], { opacity: 1, duration: .5 }, tRi); tl.to(sun, { y: -50, duration: 1.4, ease: 'power2.out' }, tRi); p4.pose(tl, tRi + .2, 'up', .6); c4.pose(tl, tRi + .3, 'up', .6); c4.face(tl, tRi + .6, 'happy'); SHOW(tl, ls[3], tRi + .3);
    // 不是只在教室里
    tl.to(vg, { opacity: .55, duration: .4 }, tNc - .1); on(tl, cl, tNc, .4); popIn(tl, xx, tNc + .6, .4);
    // 而是在家里、路上：前两个亮起来
    fadeOut(tl, [cl, xx], tHr - .2, .4); tl.to([vg[0], vg[1]], { opacity: 1, duration: .4 }, tHr); sparkle(tl, svg, 130, 230, tHr + .2, { r: 26 }); sparkle(tl, svg, 375, 236, tHr + .5, { r: 26 });
    // 一边过日子，一边谈：四个都亮，气泡一闪一闪
    tl.to(vg, { opacity: 1, duration: .5 }, tLf); bubs.forEach((b, i) => { POP(tl, b, tTa + i * .25, .4); tl.to(b, { opacity: .45, duration: .35, yoyo: true, repeat: 3 }, tTa + .7 + i * .25); });
  };

  // ════════ 第八句 ════════
  // ── 结论：左边一个孩子拿放大镜追着一只蝴蝶看（自由的好奇心），右边一个孩子被大人拽着去读书（被逼着勉强去做）；效果：左边一摞书、右边一本（打勾）；
  //    很早就有的道理（一卷古书）；今天的老师都知道：老师在黑板前，孩子们一个个举手（有了兴趣），书一本本叠上去（才能学好）
  A.curious20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFr = OPT(AT, s, 'free', t0 + 2.1), tFo = OPT(AT, s, 'forced', tFr + 1.7), tBe = OPT(AT, s, 'better', tFo + 2.8), tOl = OPT(AT, s, 'old', tBe + 1.9),
      tTo = OPT(AT, s, 'today', tOl + 2.9), tIn = OPT(AT, s, 'interest', tTo + 1.8), tLe = OPT(AT, s, 'learn', tIn + 1.1);
    const gd = ground(svg, 60, 940, GY, { a: .3 }), mid = P(svg, `M500,150 L500,${GY}`, { c: 'rgba(200,192,176,.5)', w: 2, dash: '8 8', op: 0 });
    const k1 = person(svg, { x: 230, y: GY, h: 130, op: 0, kind: 'child', hair: true }); k1.face(tl, 0, 'neutral', .01); const mg = magH(k1.root); k1.hold(mg, 1, 0, 0); hide(mg);
    const fly = flyG(svg, 340, 230, 1.1);
    const ad = person(svg, { x: 690, y: GY, h: 196, op: 0, hair: true, f: -1 }); ad.face(tl, 0, 'frown', .01);
    const k2 = person(svg, { x: 770, y: GY, h: 130, op: 0, kind: 'child', hair: true, f: -1 }); k2.face(tl, 0, 'neutral', .01);
    const bk = bookG(svg, 580, 330, 40, 52);
    const lF = L(svg, 250, 110, '自由的好奇心', GOLD, 24), lO = L(svg, 760, 110, '被逼着勉强去做', BADL, 22);
    const s1 = stackG(svg, 120, GY, 4), s2 = stackG(svg, 940, GY, 1), ok = at_(OK(svg, 120, 300, 44), 120, 286), lB = L(svg, 500, 120, '效果要好得多', GOLD, 24);
    const sc = scrollG(svg, 500, 190, 150, 90), lA = L(svg, 500, 286, '很早就有的道理', SOFT, 24);
    const te = person(svg, { x: 250, y: GY, h: 196, op: 0, hair: true, dress: MOM }); te.face(tl, 0, 'smile', .01);
    const bd = chalkG(svg, 140, 210, ['A B C', '1 2 3'], { w: 150, h: 100, s: 24 });
    const ks = [460, 590, 720].map((x, i) => { const p = person(svg, { x, y: GY, h: 120 - (i % 2) * 10, op: 0, kind: 'child', hair: true, f: -1 }); p.pose(tl, 0, 'sit', .01, SIT); p.face(tl, 0, 'neutral', .01); return p; });
    const chs = ks.map(p => { const c = chair(svg, p, p.cur.x, GY, -1); hide(c); return c; }), dks = ks.map(p => { const d = desk(svg, p.cur.x - 64, p.cur.x - 24, GY - p.SH - 18, GY); hide(d); return d; });
    const lI = L(svg, 590, 120, '有了兴趣', GOLD, 24), lL = L(svg, 590, 410, '才能学好', GOLD, 24), bks = ks.map(p => stackG(svg, p.cur.x - 44, GY - p.SH - 18, 3));
    on(tl, mid, tE - .3, .5); k1.show(tl, tE - .3); k2.show(tl, tE - .2); [k1, k2].forEach(p => p.breathe(tl, tE, tOl + 1));
    // 自由的好奇心：左边的孩子拿着放大镜追着蝴蝶看
    on(tl, fly, tFr - .4, .4); fly.flap(tl, tFr - .4, tBe - tFr + 2); along(tl, fly, tFr - .3, 2.4, [340, 230], [400, 150], [300, 180]);
    on(tl, mg, tFr, .3); k1.pose(tl, tFr, { a1: 100, e1: 30 }, .4); k1.face(tl, tFr + .2, 'wow'); k1.walk(tl, tFr + .6, 260, .8); k1.face(tl, tFr + 1.4, 'happy'); SHOW(tl, lF, tFr + 1.2);
    // 被逼着勉强去做：右边的大人拽着孩子去读书，孩子往后仰
    ad.show(tl, tFo - .4); ad.breathe(tl, tFo, tOl + 1); on(tl, bk, tFo - .3, .4); ad.pose(tl, tFo + .1, { a1: -50, e1: 0, lean: 8 }, .4);
    k2.pose(tl, tFo + .3, { a1: 110, e1: 0, lean: -14 }, .4); tl.to([ad.st, k2.st], { x: '-=14', duration: .5, yoyo: true, repeat: 3, ease: 'sine.inOut', onUpdate: () => { ad.draw(); k2.draw(); } }, tFo + .8); k2.face(tl, tFo + .6, 'sad'); k2.shakeBody(tl, tFo + .9, .8, .6); SHOW(tl, lO, tFo + 1.6);
    // 效果要好得多：左边一摞书，右边一本；左边打勾
    popIn(tl, s1, tBe + .1, .5); popIn(tl, s2, tBe + .3, .5); popIn(tl, ok, tBe + .7, .4); SHOW(tl, lB, tBe + 1);
    // 这是很早就有的教育道理：前面的画面淡去，一卷古书
    const g1 = [mid, mg, fly, bk, lF, lO, s1, s2, ok, lB]; fadeOut(tl, g1, tOl - .3, .5); [k1, k2, ad].forEach(p => p.fade(tl, tOl - .3, 0, .5));
    on(tl, sc, tOl + .1, .6); sparkle(tl, svg, 500, 180, tOl + .7, { r: 36 }); SHOW(tl, lA, tOl + 1.6);
    // 今天的老师都知道：老师在黑板前，孩子们坐着
    fadeOut(tl, [sc, lA], tTo - .3, .5); on(tl, bd, tTo - .1, .5); te.show(tl, tTo); on(tl, [...chs, ...dks], tTo, .5); ks.forEach((p, i) => p.show(tl, tTo + .1 + i * .1)); [te, ...ks].forEach(p => p.breathe(tl, tTo, tLe + 6));
    te.pose(tl, tTo + .4, 'point', .4); te.talk(tl, tTo + .4, 1.2, 'talk', 'smile');
    // 孩子有了兴趣：一个个举手
    ks.forEach((p, i) => { p.pose(tl, tIn + i * .2, { ...SIT, a1: 160, e1: 6 }, .35); p.face(tl, tIn + i * .2, 'wow'); sparkle(tl, svg, p.cur.x - 10, GY - p.H * .9, tIn + .2 + i * .2, { r: 20 }); }); SHOW(tl, lI, tIn + .5);
    // 才能学好：书一摞摞叠起来
    ks.forEach((p, i) => { p.pose(tl, tLe + i * .15, SIT, .4); p.face(tl, tLe + i * .15, 'happy'); popIn(tl, bks[i], tLe + .2 + i * .15, .4); }); SHOW(tl, lL, tLe + .5);
  };

  // ── 神对待祂的儿女也是这样：上面一团光；一个孩子缩在乌云下面发抖（惧怕）；爱既完全，光照下来，乌云散了；
  //    神要的不是一群因为害怕才服从的奴仆（灰色、弯着腰发抖，打叉），是一群因为爱才跟随祂的儿女（心冒出来，走到光里）
  A.love20 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 384, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPe = OPT(AT, s, 'perfect', t0 + 6), tCa = OPT(AT, s, 'cast', tPe + 1.6), tWa = OPT(AT, s, 'want', tCa + 2), tSl = OPT(AT, s, 'slaves', tWa + .8), tLo = OPT(AT, s, 'love', tSl + 3.2), tFo = OPT(AT, s, 'follow', tLo + 2.2);
    ground(svg, 60, 940, GY, { a: .3 });
    const lt = LT(svg, 500, 64, 40, 12), bm = beamG(svg, 500, 90, GY, 220, .12);
    const kid = person(svg, { x: 500, y: GY, h: 120, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'worry', .01); kid.pose(tl, 0, 'tense', .01);
    const cl = cloudG(svg, 500, 190, 1.3, 'rgba(50,54,70,.75)');
    const sl = [130, 220, 310].map(x => { const p = person(svg, { x, y: GY, h: 160, op: 0, c: '#8a8478' }); p.pose(tl, 0, 'bow', .01); p.face(tl, 0, 'worry', .01); return p; });
    const xx = at_(X(svg, 220, 150, 60), 220, 128), lS = L(svg, 220, 410, '因为害怕才服从的奴仆', SOFT, 22);
    const ch = [700, 790, 880].map((x, i) => { const p = person(svg, { x, y: GY, h: 116 - (i % 2) * 12, op: 0, kind: 'child', hair: true, f: -1 }); p.face(tl, 0, 'happy', .01); return p; });
    const lL = L(svg, 790, 410, '因为爱', GOLD, 24), lF = L(svg, 500, 410, '跟随祂的儿女', GOLD, 24);
    on(tl, lt, tE - .3, .8); kid.show(tl, tE - .2); kid.breathe(tl, tE, tFo + 6); on(tl, cl, tE, .6); kid.shakeBody(tl, t0 + .5, 2.4, .6);
    // 爱既完全：光照下来
    on(tl, bm, tPe - .1, .8); tl.to(lt, { scale: 1.2, svgOrigin: '500 64', duration: .8, yoyo: true, repeat: 1 }, tPe);
    // 就把惧怕除去：乌云散了，孩子抬起头笑了
    tl.to(cl, { opacity: 0, y: -30, scale: 1.3, svgOrigin: '500 190', duration: 1.2, ease: 'power2.out' }, tCa); kid.pose(tl, tCa + .3, 'up', .6, { head: -16 }); kid.face(tl, tCa + .4, 'happy');   // 抬头 -16° 并进举手的那一段（原来另起一段 0.5 秒的抬头，跟举手姿势里的 -22° 叠在一起，抬头那段先完，头再一帧跳到 -21°）
    // 神要的：孩子走到右边，跟别的孩子站在一起
    kid.pose(tl, tWa - .2, 'relax', .3); kid.walk(tl, tWa, 610, 1); kid.to(tl, tWa, .3, { head: 0 }); fadeOut(tl, bm, tWa, .6);
    // 不是一群因为害怕才服从的奴仆
    sl.forEach((p, i) => { p.show(tl, tSl + i * .12); p.breathe(tl, tSl, tFo + 6); p.shakeBody(tl, tSl + .5, 2.2, .6); }); popIn(tl, xx, tSl + 1.6, .4); SHOW(tl, lS, tSl + 2.4);
    // 是一群因为爱：右边的孩子们，心冒出来
    ch.forEach((p, i) => { p.show(tl, tLo - .3 + i * .1); p.breathe(tl, tLo, tFo + 6); }); hearts(tl, svg, 760, 250, tLo + .2, 3, { s: 10 }); kid.turn(tl, tLo, -1); kid.face(tl, tLo + .2, 'happy'); SHOW(tl, lL, tLo + .6);
    // 才跟随祂的儿女：一起走进光里
    fadeOut(tl, lL, tFo - .2, .3); on(tl, bm, tFo - .2, .6); [kid, ...ch].forEach((p, i) => { p.walk(tl, tFo + i * .1, 450 + i * 50, 1.6); p.face(tl, tFo + 1.8, 'content'); }); SHOW(tl, lF, tFo + 1);
    [kid, ...ch].forEach((p, i) => p.pose(tl, tFo + 2 + i * .1, 'up', .6));
  };
})();
