// 第二十一讲（卷一第十五章）的火柴人动画（二）：第一句后半——第二到第五个祈求（讲腻了、吗哪、夫妻、尝到更甜的、查默斯、
// 旧享乐扯衣服、卷九的甘甜、玩泥饼的孩子、握着爸爸的手、神搀着我的手、彼得、所罗门、马拉松）。
// 画法和规矩同 fig23.js（神只画成光；耶稣拉住彼得只画一道光把他拉上来；神搀着手只画光裹住人的手）。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, rgba, base, OPT, chair, desk } = window.FIG;
  const { fadeOut, X, QM, heartG } = window.FIG13H;
  const { tEnter, P, on } = window.FIG16H;
  const { podiumG, held, popIn } = window.FIG17H;
  const { seaG, bob, at_ } = window.FIG18H;
  const { L, rnd, BADL, LIGHT, SOFT, WOOD, STONE, SAND, SEA } = window.FIG20H;
  const { LT } = window.FIG21H;
  const { crownOn } = window.FIG23H;
  const A = window.ANIMS;
  // 偶像（小金像，站在底座上）：底边 (x, gy)
  const idolG = (par, x, gy, s = 1, c = '#f2d38c') => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 15 * s, y: gy - 8 * s, width: 30 * s, height: 8 * s, rx: 1.5, fill: 'rgba(242,211,140,.35)', stroke: c, 'stroke-width': 1.6 }, g);
    mk('path', { d: `M${x - 9 * s},${gy - 8 * s} L${x - 6 * s},${gy - 30 * s} Q${x},${gy - 34 * s} ${x + 6 * s},${gy - 30 * s} L${x + 9 * s},${gy - 8 * s} Z`, fill: 'rgba(242,211,140,.5)', stroke: c, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, g);
    mk('circle', { cx: x, cy: gy - 39 * s, r: 6.5 * s, fill: 'rgba(242,211,140,.5)', stroke: c, 'stroke-width': 1.6 }, g);
    P(g, `M${x - 6 * s},${gy - 27 * s} L${x - 13 * s},${gy - 38 * s} M${x + 6 * s},${gy - 27 * s} L${x + 13 * s},${gy - 38 * s}`, { c, w: 1.8 });
    g._o = `${x} ${gy - 20 * s}`; return g; };
  const MUD = '#8a6e50', HONEYC = '#f0c060', SHADEC = '#8a7a92';

  // 一张小“年份”牌：中心 (x, y)，字 t
  const tagG = (par, x, y, t, c = SOFT) => { const g = mk('g', { opacity: 0 }, par), w = Math.max(116, [...t].length * 21 + 36);
    mk('rect', { x: x - w / 2, y: y - 20, width: w, height: 40, rx: 6, fill: 'rgba(14,13,16,.8)', stroke: c, 'stroke-width': 1.8 }, g); text(g, x, y + 7, t, { s: 20, c }); return g; };
  // 几张牌在同一个位置依次换（每张停 dt 秒），最后一张留着
  const tagsSeq = (tl, par, x, y, ts, t0, dt = .5, c = SOFT) => ts.map((t, i) => { const g = tagG(par, x, y, t, c); on(tl, g, t0 + i * dt, .15); if (i < ts.length - 1) tl.to(g, { opacity: 0, duration: .15 }, t0 + (i + 1) * dt); return g; });
  // 一滴蜜（甘甜）：中心 (x, y)
  const honeyG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x},${y - 16 * s} Q${x + 12 * s},${y} ${x},${y + 10 * s} Q${x - 12 * s},${y} ${x},${y - 16 * s} Z`, fill: rgba(HONEYC, .8), stroke: HONEYC, 'stroke-width': 1.6 }, g); g._o = `${x} ${y}`; return g; };
  // 暗暗的一团（旧的爱）：中心 (x, y)
  const blobD = (par, x, y, r = 24) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - r},${y} Q${x - r},${y - r * 1.1} ${x},${y - r} Q${x + r * 1.2},${y - r * .9} ${x + r},${y + r * .1} Q${x + r * .8},${y + r} ${x - r * .1},${y + r * .9} Q${x - r * 1.1},${y + r * .8} ${x - r},${y} Z`, fill: 'rgba(60,52,66,.8)', stroke: '#8a7a92', 'stroke-width': 2 }, g); g._o = `${x} ${y}`; return g; };
  // 一颗暗色的糖（享乐）：中心 (x, y)
  const candyD = (par, x = 0, y = -4) => { const g = mk('g', {}, par);
    mk('circle', { cx: x, cy: y, r: 9, fill: 'rgba(110,80,120,.85)', stroke: '#9a86a8', 'stroke-width': 1.6 }, g);
    P(g, `M${x - 9},${y} L${x - 16},${y - 5} L${x - 16},${y + 5} Z M${x + 9},${y} L${x + 16},${y - 5} L${x + 16},${y + 5} Z`, { c: '#9a86a8', w: 1.4, fill: 'rgba(110,80,120,.6)' }); return g; };
  // 小渔船（船身中心 (x, y)）
  const boatG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 70 * s},${y - 10 * s} L${x + 70 * s},${y - 10 * s} L${x + 50 * s},${y + 14 * s} L${x - 50 * s},${y + 14 * s} Z`, fill: 'rgba(138,106,74,.4)', stroke: WOOD, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x},${y - 10 * s} L${x},${y - 90 * s}`, { c: WOOD, w: 3 }); return g; };
  // 一道光（从 (x0, y0) 弯弯地照到 (x1, y1)）
  const rayP = (par, x0, y0, x1, y1, w = 8, a = .7) => P(par, `M${x0},${y0} Q${((x0 + x1) / 2 + (y1 - y0) * .12).toFixed(1)},${((y0 + y1) / 2 - Math.abs(x1 - x0) * .08).toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`, { c: `rgba(255,236,190,${a})`, w, op: 0 });

  // ════════ 第二个祈求 · 讲腻了 ════════
  // ── 刚信主：一个人讲神怎么救了他，讲着讲着流下眼泪，听的人也感动；牌子换成“十年、二十年”：同样的事讲得平平淡淡，听的人打哈欠
  A.weary21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTe = OPT(AT, s, 'tears', t0 + 2), tYr = OPT(AT, s, 'years', tTe + 2.4), tFl = OPT(AT, s, 'flat', tYr + 2);
    ground(svg, 80, 920, GY, { a: .3 });
    const sp = person(svg, { x: 380, y: GY, h: 160, op: 0, hair: true }); sp.face(tl, 0, 'happy', .01);
    const ls = [600, 700, 800].map((x, i) => { const p = person(svg, { x, y: GY, h: 130 + (i % 2) * 10, op: 0, hair: i !== 1, f: -1, dress: i === 1 }); p.face(tl, 0, 'neutral', .01); return p; });
    const tg1 = tagG(svg, 200, 90, '刚信主', GOLD), tg2 = tagG(svg, 200, 90, '十年、二十年', SOFT), lF = L(svg, 600, 120, '讲得平平淡淡', SOFT, 24);
    const zz = mk('g', { opacity: 0 }, svg); text(zz, 840, GY - 160, '哈——', { s: 20, c: SOFT });
    on(tl, tg1, tE - .3, .5); sp.show(tl, tE - .3); ls.forEach((p, i) => p.show(tl, tE - .2 + i * .1)); [sp, ...ls].forEach(p => p.breathe(tl, tE, tFl + 6));
    sp.talk(tl, t0 + .2, Math.max(1.5, tYr - t0 - .6), 'talkh', 'happy'); sp.gesture(tl, t0 + .4, Math.max(1.2, tYr - t0 - 1), .8);
    // 眼泪都会流下来，听的人也感动
    sp.tears(tl, tTe + .2, 1.8); ls.forEach((p, i) => p.face(tl, tTe + .4 + i * .2, 'sad')); ls[1].nod(tl, tTe + .8, 2);
    // 十年、二十年以后：讲得平平淡淡，听的人打哈欠
    fadeOut(tl, tg1, tYr, .3); on(tl, tg2, tYr + .2, .4); sp.face(tl, tYr + .3, 'neutral'); sp.pose(tl, tYr + .3, 'relax', .5);
    sp.talk(tl, tFl, 2, 'talk', 'neutral'); ls.forEach((p, i) => p.face(tl, tFl + .3 + i * .2, i === 2 ? 'sleep' : 'tired')); on(tl, zz, tFl + .8, .4); SHOW(tl, lF, tFl + .5);
  };

  // ── 旷野里的吗哪：帐篷，早上天上落下白白的吗哪，人们欢喜地拾；日子一天天过（第 2 天 … 第 40 天），他们皱着眉抱怨
  A.manna21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFa = OPT(AT, s, 'fall', t0 + 1.5), tMi = OPT(AT, s, 'miracle', tFa + 2), tWh = OPT(AT, s, 'while', tMi + 1.6), tCo = OPT(AT, s, 'complain', tWh + 1.6), tSe = OPT(AT, s, 'seen', tCo + 4);
    ground(svg, 60, 940, GY, { a: .3, c: SAND });
    const tents = mk('g', { opacity: 0 }, svg); [[140, 90], [250, 70], [860, 84]].forEach(([x, w]) => mk('path', { d: `M${x - w / 2},${GY} L${x},${GY - w * .9} L${x + w / 2},${GY} Z M${x},${GY - w * .9} L${x},${GY}`, fill: 'rgba(200,180,140,.14)', stroke: SAND, 'stroke-width': 2 }, tents));
    const ppl = [420, 540, 660].map((x, i) => { const p = person(svg, { x, y: GY, h: 140 + (i % 2) * 12, op: 0, hair: i !== 1, dress: i === 1, veil: i === 1 ? '#d9c9a8' : 0, f: i === 2 ? -1 : 1 }); p.face(tl, 0, 'neutral', .01); return p; });
    const flakes = mk('g', {}, svg), F = [];
    for (let i = 0; i < 34; i++) { const x = 330 + rnd(i, 3) * 440, y = GY - 4 - rnd(i, 5) * 6; F.push(mk('ellipse', { cx: x.toFixed(1), cy: (y - 300).toFixed(1), rx: 4, ry: 2.6, fill: '#f6f0e0', opacity: 0 }, flakes)); }
    const lM = L(svg, 540, 80, '每天早上 · 吗哪', GOLD, 24);
    const bC = bubble(svg, 420, 150, 330, 76, 440, 232, { c: BADL, t: '除这吗哪以外，什么都没有！', s: 20 }), lS = L(svg, 540, 410, '天天都有的神迹，也会被看腻', SOFT, 22);
    on(tl, tents, tE - .4, .6); ppl.forEach((p, i) => p.show(tl, tE - .3 + i * .1)); ppl.forEach(p => p.breathe(tl, tE, tSe + 6));
    // 天上降下吗哪
    SHOW(tl, lM, tFa); F.forEach((f, i) => { const t1 = tFa + .2 + (i % 12) * .12; tl.set(f, { opacity: .95 }, t1); tl.to(f, { y: 300, duration: 1.2, ease: 'power1.in' }, t1); });
    ppl.forEach((p, i) => { p.face(tl, tMi + i * .15, 'happy'); p.pose(tl, tMi + .2 + i * .15, 'squat', .5); p.pose(tl, tMi + 1.2 + i * .15, 'stand', .5); });
    sparkle(tl, svg, 540, 300, tMi + .3);
    // 吃了一阵子：日子一天天过
    tagsSeq(tl, svg, 860, 140, ['第 2 天', '第 9 天', '第 20 天', '第 40 天'], tWh, .45);
    ppl.forEach((p, i) => p.face(tl, tCo + i * .2, 'frown')); ppl[0].pose(tl, tCo + .2, 'shrug', .5); POP(tl, bC, tCo + .4); ppl[2].pose(tl, tCo + .6, 'cross', .4);
    UNPOP(tl, bC, tSe - .2); SHOW(tl, lS, tSe + .2);
  };

  // ── 夫妻：刚结婚，“我爱你”和小心心；二十年后：丈夫坐在桌边低头看手机，妻子端菜上来，一句谢谢也没有；“习惯了”
  A.couple21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLo = OPT(AT, s, 'love', t0 + 1.4), tTw = OPT(AT, s, 'twenty', tLo + 2), tTh = OPT(AT, s, 'thanks', tTw + 1.4), tHa = OPT(AT, s, 'habit', tTh + 2.4);
    ground(svg, 80, 920, GY, { a: .3 });
    const hu = person(svg, { x: 420, y: GY, h: 160, op: 0, hair: true }); hu.face(tl, 0, 'happy', .01);
    const top = GY - hu.SH - hu.H * .16, ch = chair(svg, hu, 420, GY, 1, { op: 0 }), dk = desk(svg, 466, 600, top, GY, { op: 0 }); svg.appendChild(hu.outer);
    const wi = person(svg, { x: 580, y: GY, h: 150, op: 0, dress: true, hair: true, f: -1 }); wi.face(tl, 0, 'happy', .01);
    const tg1 = tagG(svg, 500, 80, '刚结婚', GOLD), tg2 = tagG(svg, 500, 80, '二十年后', SOFT);
    const bL = bubble(svg, 330, 170, 150, 54, 400, 222, { c: GOLD, t: '我爱你', s: 24 });
    const ph = held(mk('g', { opacity: 0 }, hu.root)); mk('rect', { x: -8, y: -12, width: 16, height: 24, rx: 3, fill: 'rgba(120,180,220,.4)', stroke: '#9ccbe8', 'stroke-width': 1.6 }, ph); hu.hold(ph, 1, 0, 0);
    const dish = held(mk('g', { opacity: 0 }, wi.root)); mk('ellipse', { cx: 0, cy: -4, rx: 18, ry: 5, fill: 'rgba(242,227,194,.2)', stroke: LIGHT, 'stroke-width': 1.6 }, dish); wi.hold(dish, 1, 0, 0);
    const qm = at_(QM(svg, 690, 170, 40), 690, 156), lH = L(svg, 500, 410, '不是不爱了，是习惯了', SOFT, 22);
    on(tl, tg1, tE - .3, .5); hu.show(tl, tE - .3); wi.show(tl, tE - .2); [hu, wi].forEach(p => p.breathe(tl, tE, tHa + 6));
    // 天天说“我爱你”
    POP(tl, bL, tLo + .1); hu.pose(tl, tLo, 'give', .5); hearts(tl, svg, 500, 220, tLo + .4, 3, { s: 9 }); wi.hop(tl, tLo + .6, 6, 1);
    // 二十年后：他坐下低头看手机，她端菜上来
    UNPOP(tl, bL, tTw - .2); fadeOut(tl, tg1, tTw, .3); on(tl, tg2, tTw + .2, .4);
    wi.walk(tl, tTw, 690, .8); on(tl, [ch, dk], tTw + .3, .5); hu.pose(tl, tTw + .5, 'sit', .6); hu.pose(tl, tTw + 1.1, { a1: 60, e1: 80, a2: 50, e2: 86, head: 18 }, .5); on(tl, ph, tTw + 1.1, .3); hu.face(tl, tTw + 1.1, 'neutral');
    wi.turn(tl, tTh - .9, -1); on(tl, dish, tTh - .7, .3); wi.pose(tl, tTh - .6, 'give', .5); wi.walk(tl, tTh - .4, 640, .5); wi.face(tl, tTh + .4, 'neutral');
    popIn(tl, qm, tTh + 1.2, .45); wi.face(tl, tTh + 1.4, 'sad');
    SHOW(tl, lH, tHa + .2);
  };

  // ════════ 第三个祈求 · 尝到你的甜 ════════
  // ── 一个人手里攥着一颗暗色的糖（享乐）：咬紧牙往外推，推开又拿回来；光那边飘来一滴蜜，他尝了，笑了，手一松，那颗糖掉在地上
  A.sweeter21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSw = OPT(AT, s, 'sweet', t0 + 2), tGr = OPT(AT, s, 'grit', tSw + 3), tBe = OPT(AT, s, 'better', tGr + 2.4);
    ground(svg, 80, 920, GY, { a: .3 });
    const man = person(svg, { x: 360, y: GY, h: 170, op: 0, hair: true }); man.face(tl, 0, 'neutral', .01);
    const cd = held(mk('g', { opacity: 0 }, man.root)); candyD(cd); man.hold(cd, 1, 0, 0);
    const lP = L(svg, 360, 120, '种种佚乐', BADL, 22), lt = LT(svg, 760, 100, 38, 12), hn = honeyG(svg, 700, 150, 1.4);
    const lG = L(svg, 360, 410, '咬紧牙关', SOFT, 22), lS = L(svg, 600, 410, '尝到了更好的，才放得下差的', GOLD, 22), xx = at_(X(svg, 470, 170, 36), 470, 158);
    const HOLD = { a1: 50, e1: 100, a2: 10, e2: 10, head: 10, lean: 0 }, PUSH = { a1: 20, e1: 0, a2: 10, e2: 10, lean: -10, head: -10 };
    man.show(tl, tE - .3); on(tl, cd, tE - .2, .3); man.breathe(tl, tE, tBe + 6); SHOW(tl, lP, t0 + .3);
    man.pose(tl, t0 + .2, HOLD, .5); man.face(tl, t0 + .4, 'smile');
    // 让我尝到你的甜
    on(tl, lt, tSw, .8);
    // 人不是靠咬紧牙关离开罪的：推开、又拿回来
    SHOW(tl, lG, tGr); man.face(tl, tGr + .1, 'angry');
    [0, 1].forEach(k => { man.pose(tl, tGr + .3 + k * 1.2, PUSH, .4); man.pose(tl, tGr + .9 + k * 1.2, HOLD, .4); });
    popIn(tl, xx, tGr + 1.9, .4); man.face(tl, tGr + 2.1, 'sad');
    // 尝到了更好的：蜜从光那里飘过来，他尝了，手一松
    fadeOut(tl, xx, tBe - .2, .3); popIn(tl, hn, tBe, .5); tl.to(hn, { x: -326, y: 80, duration: 1.2, ease: 'power1.inOut' }, tBe + .4);
    man.pose(tl, tBe + 1.3, { ...HOLD, a2: 120, e2: 120, head: 0 }, .4); fadeOut(tl, hn, tBe + 1.7, .3); man.face(tl, tBe + 1.8, 'happy'); sparkle(tl, svg, 400, GY - 150, tBe + 1.8);
    man.pose(tl, tBe + 2.2, { a1: 10, e1: 10, a2: 10, e2: 10, head: -4, lean: 0 }, .4);
    const [hx, hy] = man.handAt(1), fall = mk('g', { opacity: 0 }, svg); candyD(fall, hx, hy - 4);
    tl.set(cd, { opacity: 0 }, tBe + 2.6); tl.set(fall, { opacity: 1 }, tBe + 2.6); tl.to(fall, { y: GY - hy - 6, duration: .5, ease: 'power2.in' }, tBe + 2.6);
    fadeOut(tl, lG, tBe + .2, .4); SHOW(tl, lS, tBe + 2.8);
  };

  // ── 查默斯《新爱的驱逐力》：讲台上一位苏格兰牧师；右边一颗大心，里面一团暗的（旧的爱）；一团光进来、越长越大，把暗的那团挤出去
  A.chalmers21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSe = OPT(AT, s, 'sermon', t0 + 2), tOl = OPT(AT, s, 'old', tSe + 2.4), tBi = OPT(AT, s, 'bigger', tOl + 2.4);
    ground(svg, 80, 920, GY, { a: .3 });
    const pr = person(svg, { x: 312, y: GY, h: 170, op: 0, hair: true }); pr.face(tl, 0, 'neutral', .01);
    const pod = podiumG(svg, 270, 360, GY - 96, GY);
    const lN = L(svg, 260, 96, '查默斯 · 十九世纪苏格兰', SOFT, 20), lT = L(svg, 260, 132, '《新爱的驱逐力》', GOLD, 24);
    const hrt = heartG(svg, 690, 230, 110, { op: 0, fill: 'rgba(235,150,130,.08)' }), old = blobD(svg, 690, 236, 44), lO = L(svg, 690, 76, '旧的爱', BADL, 22);
    const nl = glow(svg, 690, 236, 14, { a: .9 }), lB = L(svg, 690, 410, '更大的爱住进来', GOLD, 22);
    pr.show(tl, tE - .3); on(tl, pod, tE - .4, .5); pr.breathe(tl, tE, tBi + 6); SHOW(tl, lN, t0 + .3);
    SHOW(tl, lT, tSe); pr.talk(tl, tSe + .2, 2.4, 'talkh', 'neutral'); pr.gesture(tl, tSe + .4, 2, .9);
    // 旧的爱在心里
    on(tl, hrt, tOl - .2, .6); popIn(tl, old, tOl + .2, .5); SHOW(tl, lO, tOl + .4); pr.pose(tl, tOl + .3, 'point', .5);
    // 更大的爱住进来，把旧的挤出去
    on(tl, nl, tBi, .5); tl.to(nl, { scale: 5.5, svgOrigin: '690 236', duration: 1.8, ease: 'power1.inOut' }, tBi + .3);
    tl.to(old, { x: 250, y: -40, scale: .6, svgOrigin: '690 236', duration: 1.5, ease: 'power1.in' }, tBi + .6); fadeOut(tl, old, tBi + 1.7, .5); fadeOut(tl, lO, tBi + .6, .4);
    SHOW(tl, lB, tBi + 1.2); pr.face(tl, tBi + 1.2, 'smile'); pr.pose(tl, tBi + 1.2, 'stand', .5);
  };

  // ── 卷八：奥古斯丁往光那里走，身后三个暗暗的小影子扯住他，小声问：“你真的要丢下我们吗？”他走不动
  A.tug21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCa = OPT(AT, s, 'cant', t0 + 2), tB8 = OPT(AT, s, 'book8', tCa + 1.6), tPu = OPT(AT, s, 'pull', tB8 + 1.4), tWh = OPT(AT, s, 'whisper', tPu + 1.8);
    ground(svg, 80, 920, GY, { a: .3 });
    const au = person(svg, { x: 420, y: GY, h: 170, op: 0, hair: true }); au.face(tl, 0, 'worry', .01);
    const lt = LT(svg, 840, 100, 38, 12), lY = L(svg, 420, 60, '好多年', SOFT, 22), lB = L(svg, 640, 410, '卷八', SOFT, 20);
    const sh = [0, 1, 2].map(i => { const p = person(svg, { x: 430 - i * 50, y: GY, h: 92 - i * 6, op: 0, kind: 'child', c: SHADEC }); p.face(tl, 0, 'smile', .01); return p; });
    const bW = bubble(svg, 300, 150, 280, 58, 380, 272, { c: '#a898b2', t: '你真的要丢下我们吗？', s: 20 });
    au.show(tl, tE - .3); au.breathe(tl, tE, tWh + 6); on(tl, lt, tE - .2, .8); SHOW(tl, lY, OPT(AT, s, 'years', t0 + .2));
    // 想走，可是走不了
    au.pose(tl, t0 + .4, 'reach', .6); au.walk(tl, t0 + .6, 500, 1.2);
    sh.forEach((p, i) => { p.show(tl, tCa - .4 + i * .15); p.breathe(tl, tCa, tWh + 6); p.pose(tl, tCa - .2 + i * .1, 'reach', .4); });
    tl.to(au.outer, { x: -26, duration: .5, ease: 'power2.out' }, tCa + .3); au.face(tl, tCa + .3, 'sad'); SHOW(tl, lB, tB8);
    // 在后面扯着他
    tl.to(au.outer, { x: -32, duration: .2, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tPu + .3); sh.forEach((p, i) => p.hop(tl, tPu + .2 + i * .15, 4, 1));
    POP(tl, bW, tWh + .1); sh.forEach((p, i) => p.face(tl, tWh + .2 + i * .1, 'smile'));
  };

  // ── 卷九：后来神改变了他。暗的影子一个个松手、散去；光照进他胸口的心里；他笑了，丢掉反倒高兴
  A.book9_21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSu = OPT(AT, s, 'sudden', t0 + 2), tGl = OPT(AT, s, 'glad', tSu + 3), tEn = OPT(AT, s, 'into', tGl + 2.4), tGa = OPT(AT, s, 'gave', tEn + 3);
    ground(svg, 80, 920, GY, { a: .3 });
    const au = person(svg, { x: 500, y: GY, h: 170, op: 0, hair: true }); au.face(tl, 0, 'worry', .01);
    const sh = [[440, 1], [570, -1], [390, 1]].map(([x, f], i) => { const p = person(svg, { x, y: GY, h: 86 - i * 4, op: 0, kind: 'child', c: SHADEC, f }); p.face(tl, 0, 'smile', .01); return p; });
    const lt = LT(svg, 780, 70, 34, 12), lB9 = L(svg, 180, 96, '卷九', SOFT, 20);
    const lS = L(svg, 500, 410, '丢掉了，反倒高兴', GOLD, 22), lG = L(svg, 800, 150, '真正的甘甜', GOLD, 22);
    au.show(tl, tE - .3); sh.forEach((p, i) => p.show(tl, tE - .2 + i * .1)); [au, ...sh].forEach(p => p.breathe(tl, tE, tGa + 6)); SHOW(tl, lB9, t0 + .2);
    sh.forEach(p => p.pose(tl, t0 + .2, 'reach', .4));
    // 忽然之间：丢掉那些享乐竟然变得那么甜
    on(tl, lt, tSu - .2, .7); au.face(tl, tSu + .5, 'neutral'); au.pose(tl, tSu + .5, 'up', .6);
    const [cx, cy] = au.chestAt(), beam = rayP(svg, 766, 84, cx, cy, 9, .65), hg = heartG(svg, cx, cy, 15, { op: 0, fill: 'rgba(240,192,96,.35)', c: HONEYC });
    on(tl, beam, tSu + .3, .6);
    // 从前怕失去的，现在丢掉了，反倒高兴：影子松手散去
    sh.forEach((p, i) => { p.pose(tl, tGl + i * .2, 'stand', .3); p.walk(tl, tGl + .2 + i * .2, i === 1 ? 900 : 80, 1.4); p.fade(tl, tGl + .9 + i * .2, 0, .6); });
    au.face(tl, tGl + .5, 'happy'); SHOW(tl, lS, tGl + .6);
    // 神把它们赶出去，自己住进来
    on(tl, hg, tEn, .6); tl.to(hg, { scale: 1.25, svgOrigin: `${cx} ${cy}`, duration: .5, yoyo: true, repeat: 3 }, tEn + .4); SHOW(tl, lG, tEn + .6); sparkle(tl, svg, cx + 30, cy - 30, tEn + .8);
    au.pose(tl, tGa, 'pray', .7); au.face(tl, tGa + .4, 'smile');
  };

  // ── 路易斯：贫民窟的水沟边，一个孩子蹲着做泥饼；有人拿来一张海边的画（海浪、太阳），请他去度假；孩子想象不出（问号），接着玩泥巴
  A.mudpie21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWk = OPT(AT, s, 'weak', t0 + 1.4), tSl = OPT(AT, s, 'slum', tWk + 3), tMu = OPT(AT, s, 'mud', tSl + 1.6), tSe = OPT(AT, s, 'sea', tMu + 2), tCa = OPT(AT, s, 'cant', tSe + 1.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const sl = mk('g', { opacity: 0 }, svg); [[110, 120, 90], [230, 100, 80]].forEach(([x, w, h]) => { mk('path', { d: `M${x - w / 2},${GY} L${x - w / 2},${GY - h} L${x + w / 2 + 6},${GY - h - 12} L${x + w / 2},${GY} Z`, fill: 'rgba(120,110,100,.14)', stroke: '#8a8278', 'stroke-width': 2 }, sl); P(sl, `M${x - 14},${GY} L${x - 14},${GY - 40} L${x + 12},${GY - 40} L${x + 12},${GY}`, { c: '#8a8278', w: 1.6 }); });
    P(sl, `M300,${GY + 2} Q420,${GY + 10} 560,${GY + 2}`, { c: 'rgba(110,100,80,.8)', w: 4 });
    const kid = person(svg, { x: 400, y: GY, h: 96, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'happy', .01); kid.pose(tl, 0, 'squat', .01);
    const pies = [0, 1, 2].map(i => { const g = mk('g', { opacity: 0 }, svg), x = 444 + i * 30; mk('ellipse', { cx: x, cy: GY - 6, rx: 12, ry: 6, fill: 'rgba(138,110,80,.8)', stroke: MUD, 'stroke-width': 1.4 }, g); g._o = `${x} ${GY - 6}`; return g; });
    const ad = person(svg, { x: 700, y: GY, h: 160, op: 0, hair: true, f: -1 }); ad.face(tl, 0, 'smile', .01);
    const card = held(mk('g', { opacity: 0 }, ad.root)); mk('rect', { x: -104, y: -40, width: 88, height: 60, rx: 4, fill: 'rgba(120,180,220,.2)', stroke: '#9ccbe8', 'stroke-width': 2 }, card);
    mk('circle', { cx: -38, cy: -24, r: 8, fill: 'rgba(240,192,96,.8)' }, card); P(card, 'M-98,4 q10,-8 20,0 t20,0 t20,0 t18,0', { c: '#9ccbe8', w: 2 }); ad.hold(card, 1, 0, 0);
    const lL = L(svg, 500, 80, '路易斯：欲望不是太强，是太弱', SOFT, 20), lMu = L(svg, 440, 410, '泥巴做的饼', SOFT, 20), lSe = L(svg, 720, 410, '去海边度假', GOLD, 20), qm = at_(QM(svg, 430, GY - 130, 50), 430, GY - 146);
    on(tl, sl, tE - .4, .6); kid.show(tl, tE - .3); kid.breathe(tl, tE, tCa + 6); SHOW(tl, lL, tWk);
    // 贫民窟的孩子，在水沟边做泥饼
    const PAT = { a1: 70, e1: 90, a2: 60, e2: 80, head: 20 };
    kid.pose(tl, tMu + .1, PAT, .4); pies.forEach((g, i) => popIn(tl, g, tMu + .2 + i * .5, .4)); tl.to(kid.outer, { y: -3, duration: .2, yoyo: true, repeat: 5 }, tMu + .3); SHOW(tl, lMu, tMu + .4);
    // 有人请他去海边度假
    ad.show(tl, tSe - .5); ad.breathe(tl, tSe, tCa + 6); ad.walk(tl, tSe - .3, 570, .8); on(tl, card, tSe + .4, .4); ad.pose(tl, tSe + .5, 'give', .5); ad.talk(tl, tSe + .6, 1.2, 'talk', 'smile'); SHOW(tl, lSe, tSe + .8);
    // 他想象不出：问号，接着玩泥巴
    kid.face(tl, tCa, 'neutral'); kid.pose(tl, tCa, { head: -10 }, .3); popIn(tl, qm, tCa + .2, .4); fadeOut(tl, qm, tCa + 1.6, .3);
    kid.face(tl, tCa + 1.8, 'happy'); kid.pose(tl, tCa + 1.8, PAT, .3); tl.to(kid.outer, { y: -3, duration: .2, yoyo: true, repeat: 5 }, tCa + 1.9); ad.face(tl, tCa + 2, 'sad');
  };

  // ════════ 第四个祈求 · 握住你的手 ════════
  // ── 人很多的地方：一个小孩子紧紧握着爸爸的手，左看右看，怕走丢了
  A.handkid21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGr = OPT(AT, s, 'grip', t0 + 1.4), tLo = OPT(AT, s, 'lost', tGr + 2), tAs = OPT(AT, s, 'ask', tLo + 1.8);
    ground(svg, 60, 940, GY, { a: .3 });
    const cr = [[120, 1], [210, 1], [760, -1], [850, -1], [920, -1]].map(([x, f], i) => { const p = person(svg, { x, y: GY, h: 140 + (i % 3) * 10, op: 0, hair: i % 2 === 0, dress: i === 3, f, c: 'rgba(200,190,170,.5)' }); p.face(tl, 0, 'neutral', .01); return p; });
    const da = person(svg, { x: 450, y: GY, h: 170, op: 0, hair: true }); da.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 520, y: GY, h: 92, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'worry', .01);
    // 两只手要碰在一起：先定爸爸的手，再找孩子手臂抬多高、站在哪里
    const DP = { a1: 34, e1: 8 }; da.pose(tl, tGr, DP, .4); const hd = da.handAt(1);
    let best = { d: 1e9, a: 60, hx: 0 }; for (let a = 10; a <= 150; a += 2) { const h = kid.handAt(1, { ...kid.cur, a1: a, e1: 4 }), d = Math.abs(h[1] - hd[1]); if (d < best.d) best = { d, a, hx: h[0] }; }
    kid.set(tl, 0, { x: kid.cur.x + hd[0] - best.hx }); kid.pose(tl, tGr, { a1: best.a, e1: 4 }, .4);
    const ring = glow(svg, hd[0], hd[1], 12, { a: .55 }), lG = L(svg, 500, 96, '紧紧握着爸爸的手', GOLD, 22), lL = L(svg, 500, 410, '怕走丢了', SOFT, 22);
    cr.forEach((p, i) => p.show(tl, tE - .4 + i * .05)); da.show(tl, tE - .3); kid.show(tl, tE - .2); [da, kid, ...cr].forEach(p => p.breathe(tl, tE, tAs + 6));
    // 人来人往
    cr.forEach((p, i) => { const x0 = p.cur.x, dx = (i % 2 ? -1 : 1) * 46; p.walk(tl, t0 + i * .3, x0 + dx, 1.2); p.walk(tl, t0 + 2.4 + i * .3, x0, 1.2); });
    // 紧紧握着
    on(tl, ring, tGr + .4, .4); SHOW(tl, lG, tGr + .3);
    // 左看右看，怕走丢了
    [0, 1, 2].forEach(k => { kid.pose(tl, tLo + k * .7, { head: 16 }, .3); kid.pose(tl, tLo + .35 + k * .7, { head: -12 }, .3); }); kid.pose(tl, tLo + 2.1, { head: 0 }, .3); SHOW(tl, lL, tLo + .4);
    da.face(tl, tAs, 'smile'); kid.face(tl, tAs + .3, 'smile');
  };

  // ── 诗篇七十三篇：一个人向光伸手，光照下来，裹住他的手；他脚下一滑往后倒，光仍裹着他的手，把他稳住、拉直
  A.holdhand21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNo = OPT(AT, s, 'notonly', t0 + 3), tLs = OPT(AT, s, 'loosen', tNo + 3), tNv = OPT(AT, s, 'never', tLs + 1.6);
    ground(svg, 80, 920, GY, { a: .3 });
    const lt = LT(svg, 720, 80, 38, 12), man = person(svg, { x: 500, y: GY, h: 170, op: 0, hair: true }); man.face(tl, 0, 'neutral', .01);
    const UP = { a1: 122, e1: 4, a2: -4, e2: 8, head: -14, lean: 0 };
    man.pose(tl, t0 + .3, UP, .6); const [hx, hy] = man.handAt(1);
    const ray = rayP(svg, 708, 98, hx, hy, 8, .7), ring = glow(svg, hx, hy, 16, { a: .9 });
    const lP = L(svg, 290, 96, '是神搀着我的手', GOLD, 24), lM = L(svg, 290, 410, '我的手会松开', SOFT, 22), lN = L(svg, 720, 410, '神的手不会', GOLD, 22);
    on(tl, lt, tE - .3, .8); man.show(tl, tE - .3); man.breathe(tl, tE, tNv + 6); SHOW(tl, lP, tNo + .3);
    on(tl, ray, t0 + .8, .7); on(tl, ring, t0 + 1.2, .5);
    // 不只是我握着神的手，更是神搀着我的手
    tl.to(ring, { scale: 1.5, svgOrigin: `${hx} ${hy}`, duration: .6, yoyo: true, repeat: 1 }, tNo + .3); man.face(tl, tNo + .4, 'smile');
    // 我的手会松开：脚下一滑，往后倒；光还裹着他的手
    man.face(tl, tLs, 'worry'); man.pose(tl, tLs + .2, { ...UP, a1: 112, lean: -16, head: 14 }, .35); const [sx, sy] = man.handAt(1);
    tl.to(ring, { x: sx - hx, y: sy - hy, duration: .35 }, tLs + .2); tl.to(ring, { scale: 1.45, svgOrigin: `${hx} ${hy}`, duration: .3 }, tLs + .5); SHOW(tl, lM, tLs + .3);
    // 神的手不会：把他稳稳地拉直
    man.pose(tl, tNv + .2, UP, .6); tl.to(ring, { x: 0, y: 0, scale: 1, svgOrigin: `${hx} ${hy}`, duration: .6 }, tNv + .2); man.face(tl, tNv + .6, 'happy'); SHOW(tl, lN, tNv + .4);
  };

  // ── 彼得在海面上走向光（耶稣只画成光）：风浪大起来，他害怕、往下沉，喊“主啊，救我！”；一道光立刻伸下来，把他拉上来
  A.peter21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 320, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWi = OPT(AT, s, 'wind', t0 + 2), tSi = OPT(AT, s, 'sink', tWi + 1.6), tCr = OPT(AT, s, 'cry', tSi + 1.2), tGr = OPT(AT, s, 'grab', tCr + 2), tFa = OPT(AT, s, 'faith', tGr + 2.4);
    const bt = boatG(svg, 150, GY, 1), lt = LT(svg, 820, 170, 42, 12);
    // 彼得放在一个只露出海面以上的组里：往下沉时，海面以下就看不见了
    const cid = 'pk' + svg._uid, cp = mk('clipPath', { id: cid }, svg.querySelector('defs')); mk('rect', { x: 0, y: -400, width: 1000, height: GY + 410 }, cp);
    const pg = mk('g', { 'clip-path': `url(#${cid})` }, svg), pe = person(pg, { x: 210, y: GY, h: 150, op: 0, hair: true, beard: true }); pe.face(tl, 0, 'happy', .01);
    const sea = seaG(svg, 40, 960, GY + 8, 3, SEA);
    const wind = mk('g', { opacity: 0 }, svg); [0, 1, 2].forEach(i => P(wind, `M${400 + i * 50},${90 + i * 36} q40,-14 80,0 t80,0`, { c: 'rgba(200,210,220,.7)', w: 2 }));
    const big = mk('g', { opacity: 0 }, svg); [0, 1].forEach(i => P(big, `M${380 + i * 150},${GY + 6} q30,-40 60,0 t60,0`, { c: SEA, w: 3 }));
    const bC = bubble(svg, 400, 110, 220, 58, 520, 196, { kind: 'shout', c: GOLD, t: '主啊，救我！', s: 24 });
    const lW = L(svg, 300, 60, '风浪很大', SOFT, 22), lG = L(svg, 560, 410, '他的信心松了，那道光没有松', GOLD, 22);
    on(tl, [bt, sea.g], tE - .4, .6); on(tl, lt, tE - .3, .8); pe.show(tl, tE - .3); pe.breathe(tl, tE, tFa + 6); bob(tl, sea.ws, tE, tFa + 6, 5);
    // 走向光
    pe.walk(tl, t0 + .2, 560, 2.2); pe.pose(tl, t0 + 2.4, 'reach', .5);
    // 风浪很大，害怕
    on(tl, [wind, big], tWi, .5); SHOW(tl, lW, tWi + .2); pe.face(tl, tWi + .4, 'worry'); pe.pose(tl, tWi + .5, 'tense', .4);
    // 往下沉
    pe.to(tl, tSi + .1, 1.4, { jump: -66 }, 'power1.in'); pe.face(tl, tSi + .3, 'cry'); pe.pose(tl, tSi + .4, { a1: 150, e1: 16, a2: 140, e2: 26, head: -14 }, .4);
    const [h1x, h1y] = pe.handAt(1), ray1 = rayP(svg, 806, 184, h1x, h1y, 10, .8);
    // 主啊，救我
    POP(tl, bC, tCr + .1);
    // 光立刻伸下来，把他拉上来
    UNPOP(tl, bC, tGr - .2); on(tl, ray1, tGr, .35);
    pe.to(tl, tGr + .4, 1, { jump: 0 }, 'power2.out'); pe.pose(tl, tGr + .4, 'reach', .8); const [h2x, h2y] = pe.handAt(1), ray2 = rayP(svg, 806, 184, h2x, h2y, 10, .8);
    tl.to(ray1, { opacity: 0, duration: .8 }, tGr + .5); on(tl, ray2, tGr + .5, .8); pe.face(tl, tGr + 1.2, 'smile');
    fadeOut(tl, [wind, big, lW], tGr + .8, .6); SHOW(tl, lG, tFa + .2);
  };

  // ════════ 第五个祈求 · 一辈子 ════════
  // ── 所罗门：年轻的时候（王冠）跪下求智慧，光亮起来（神喜悦）；到了年老，他转身走向两个偶像，背对着光
  A.solomon21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWs = OPT(AT, s, 'wisdom', t0 + 1.2), tPl = OPT(AT, s, 'pleased', tWs + 1.4), tOl = OPT(AT, s, 'old', tPl + 1.4), tTu = OPT(AT, s, 'turned', tOl + 1.4);
    ground(svg, 80, 920, GY, { a: .3 });
    const so = person(svg, { x: 460, y: GY, h: 165, op: 0, hair: true, f: -1 }); so.face(tl, 0, 'neutral', .01); crownOn(so, .58);
    const lt = LT(svg, 220, 96, 38, 12), tg1 = tagG(svg, 780, 80, '年轻的时候', GOLD), tg2 = tagG(svg, 780, 80, '年老', SOFT);
    const lW = L(svg, 300, 410, '求智慧', GOLD, 22), lO = L(svg, 720, 410, '心被引去随从别的神', BADL, 22);
    const id1 = idolG(svg, 770, GY, 1.9), id2 = idolG(svg, 870, GY, 1.6);
    so.show(tl, tE - .3); so.breathe(tl, tE, tTu + 6); on(tl, lt, tE - .2, .8); on(tl, tg1, tE - .2, .5);
    so.pose(tl, tWs, 'kneelPray', .7); SHOW(tl, lW, tWs + .3);
    tl.to(lt, { scale: 1.35, svgOrigin: '220 96', duration: .8 }, tPl); sparkle(tl, svg, 300, 160, tPl + .2); so.face(tl, tPl + .3, 'smile');
    // 到了年老：站起来，慢慢转身走向偶像，背对着光
    fadeOut(tl, tg1, tOl, .3); on(tl, tg2, tOl + .2, .4); so.pose(tl, tOl + .3, 'stand', .7); so.pose(tl, tOl + 1, { lean: 8, head: 10 }, .5); so.face(tl, tOl + .5, 'tired');
    on(tl, [id1, id2], tTu - .3, .5); so.walk(tl, tTu, 650, 1.6); so.pose(tl, tTu + 1.7, 'bow', .6); tl.to(lt, { scale: .7, opacity: .4, svgOrigin: '220 96', duration: 1 }, tTu + .6); SHOW(tl, lO, tTu + .8);
  };

  // ── 马拉松：一个人沿着路跑过一个个公里牌（5、10、20、30、40）；到了最后几公里，他累得弯腰，还是一步一步跑到终点线
  A.marathon21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLa = OPT(AT, s, 'last', t0 + 3);
    ground(svg, 40, 960, GY, { a: .3 });
    const marks = [[180, '5'], [330, '10'], [480, '20'], [630, '30'], [780, '40']].map(([x, t]) => { const g = mk('g', { opacity: 0 }, svg); P(g, `M${x},${GY} L${x},${GY - 60}`, { c: STONE, w: 2.4 }); mk('rect', { x: x - 22, y: GY - 84, width: 44, height: 26, rx: 3, fill: 'rgba(14,13,16,.8)', stroke: STONE, 'stroke-width': 1.6 }, g); text(g, x, GY - 65, t, { s: 16, c: LIGHT }); return g; });
    const fin = mk('g', { opacity: 0 }, svg); P(fin, `M890,${GY} L890,${GY - 150} M950,${GY} L950,${GY - 150}`, { c: STONE, w: 3 }); P(fin, `M890,${GY - 110} L950,${GY - 110}`, { c: GOLD, w: 3, dash: '6 5' });
    const ru = person(svg, { x: 80, y: GY, h: 150, op: 0, hair: true }); ru.face(tl, 0, 'happy', .01);
    const lS = L(svg, 300, 96, '跑一场马拉松', SOFT, 22), lL = L(svg, 720, 96, '最后那几公里，最难', GOLD, 22);
    marks.forEach((m, i) => on(tl, m, tE - .4 + i * .08, .5)); on(tl, fin, tE - .3, .5); ru.show(tl, tE - .3); ru.breathe(tl, tE, tLa + 8); SHOW(tl, lS, t0 + .2);
    const dur = Math.max(2.6, tLa - t0 - .2); ru.pose(tl, t0, { a1: 50, e1: 90, a2: -40, e2: 90, lean: 10 }, .3); ru.walk(tl, t0 + .1, 700, dur, { stride: 66, amp: 1.3 });
    // 最后几公里：弯着腰，一步一步
    ru.face(tl, tLa, 'tired'); ru.pose(tl, tLa + .1, { a1: 20, e1: 60, a2: -20, e2: 60, lean: 24, head: 16 }, .5); SHOW(tl, lL, tLa + .3);
    ru.walk(tl, tLa + .4, 920, 3.2, { stride: 30 }); ru.face(tl, tLa + 3.6, 'happy'); ru.pose(tl, tLa + 3.7, 'up', .5); sparkle(tl, svg, 920, GY - 170, tLa + 3.8);
  };
  window.FIG23BH = { idolG, tagG, tagsSeq, honeyG, blobD, candyD, boatG, rayP, MUD, HONEYC, SHADEC };
})();
