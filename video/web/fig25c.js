// 第二十三讲（卷一第十六章下 · 迷人的酒）里每一个例子的火柴人动画（三）：第十五句、第十六句和收尾——
// 杯子和酒、今天的杯子、带走埃及人的金银器皿、班扬《天路历程》、倒酒的老师自己先醉了、瞎子领瞎子、不喝便打、清醒的法官、
// 家里清醒的大人、哥林多后书十章五节、转过身来对神说话、抱怨和忏悔、在神面前回想、欠债还清了、大人夸的、《伤仲永》、
// 今天夸孩子什么、人看外貌神看内心、三句话、留一个问题、下一讲。
// 规矩同 fig25.js：神只画成光（十字架只画空的）；不画耶稣；第十七章的那位“女神”不画，只画一卷写着“发怒的话”的纸。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, sparkle, rgba, base, OPT, chair, desk } = window.FIG;
  const { X, OK, QM, heartG, sprout, hide } = window.FIG13H;
  const { rodG, crowdG, strike, tEnter, P, on } = window.FIG16H;
  const { coinG, pyramidG, cloudG, openBookG, popIn, podiumG, held } = window.FIG17H;
  const { at_ } = window.FIG18H;
  const { L, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND } = window.FIG20H;
  const { LT } = window.FIG21H;
  const { crossG, treeG } = window.FIG22H;
  const { sackH } = window.FIG23H;
  const { tagG } = window.FIG23BH;
  const { G0 } = window.FIG23CH;
  const { swimmer, riverG, signG } = window.FIG24H;
  const { tvI, HEARTC } = window.FIG24BH;
  const { gobletG, scrollT, cardT, sealG, WINEC } = window.FIG25H;
  const A = window.ANIMS;
  const ROD_REST = { a1: 24, e1: 112 }, CHEST = { a1: 34, e1: 118, head: 12 }, POISON = 'rgba(96,150,70,.85)', GOODW = 'rgba(240,200,110,.85)';

  // ── 这一段新画的小东西 ──
  // 音符（中心 (x, y)）
  const noteG = (par, x, y, c = GOLD, s = 1) => { const g = G0(par, x, y);
    mk('ellipse', { cx: x - 6 * s, cy: y + 10 * s, rx: 7 * s, ry: 5 * s, fill: c, transform: `rotate(-20 ${x - 6 * s} ${y + 10 * s})` }, g); P(g, `M${x + 1 * s},${y + 9 * s} L${x + 1 * s},${y - 16 * s} q8,4 10,12`, { c, w: 2 }); return g; };
  // 醉了：头上转的小圈（中心 (x, y)）
  const swirlG = (par, x, y, c = '#d9b0c0') => { const g = G0(par, x, y);
    P(g, `M${x - 22},${y} q0,-10 10,-10 q10,0 10,10 q0,8 -8,8 q-6,0 -6,-6 M${x + 8},${y - 8} q0,-9 9,-9 q9,0 9,9 q0,7 -7,7`, { c, w: 2 }); return g; };
  // 酒瓶（拿在手里，原点在手上，瓶口朝前）
  const bottleH = par => { const g = held(mk('g', { opacity: 0 }, par));
    mk('path', { d: 'M-8,6 L-8,-24 Q-8,-32 -3,-36 L-3,-48 L3,-48 L3,-36 Q8,-32 8,-24 L8,6 Z', fill: 'rgba(120,30,50,.7)', stroke: '#d9a0b0', 'stroke-width': 2 }, g); return g; };
  // 盲人的手杖（拿在手里，往前下方）
  const caneH = par => { const g = held(mk('g', { opacity: 0 }, par)); P(g, 'M0,0 L0,86', { c: '#e6e0d4', w: 2.6 }); return g; };
  // 一卷书（拿在手里）
  const scrollH2 = (par, t) => { const g = held(mk('g', { opacity: 0 }, par));
    mk('rect', { x: -26, y: -34, width: 52, height: 36, rx: 3, fill: 'rgba(242,227,194,.9)', stroke: WOOD, 'stroke-width': 2 }, g); P(g, 'M-26,-34 L-26,2 M26,-34 L26,2', { c: WOOD, w: 4 });
    if (t) text(g, 0, -11, t, { s: 11, c: '#3a2a20' }); return g; };
  // 金器（拿在手里：一只金碗）
  const bowlH = par => { const g = held(mk('g', { opacity: 0 }, par));
    mk('path', { d: 'M-20,-20 Q-18,4 0,6 Q18,4 20,-20 Z', fill: 'rgba(226,189,118,.55)', stroke: '#f3d38c', 'stroke-width': 2.2 }, g); P(g, 'M-8,6 L-10,12 L10,12 L8,6', { c: '#f3d38c', w: 2 }); return g; };
  // 一本打开的书（拿在手里）
  const bookH2 = (par, s = .55) => { const g = held(mk('g', { opacity: 0 }, par)); gsap.set(openBookG(g, 0, -10, s), { opacity: 1 }); return g; };
  // 一座房子的轮廓（x0..x1，地面 gy，墙高 h）
  const houseG = (par, x0, x1, gy, h) => { const g = mk('g', { opacity: 0 }, par), m = (x0 + x1) / 2;
    P(g, `M${x0},${gy} L${x0},${gy - h} L${m},${gy - h - 80} L${x1},${gy - h} L${x1},${gy} M${x0 - 16},${gy - h + 6} L${m},${gy - h - 90} L${x1 + 16},${gy - h + 6}`, { c: WOOD, w: 3 });
    mk('rect', { x: m - 26, y: gy - h - 46, width: 52, height: 30, rx: 3, fill: 'rgba(255,214,140,.25)', stroke: WOOD, 'stroke-width': 2 }, g); return g; };
  // 法官的桌子（中心 x，地面 gy）和后面空着的高背椅
  const benchG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - 36},${gy} L${x - 36},${gy - 160} Q${x},${gy - 180} ${x + 36},${gy - 160} L${x + 36},${gy} M${x - 36},${gy - 80} L${x + 36},${gy - 80}`, { c: STONE, w: 2.6 });
    mk('rect', { x: x - 90, y: gy - 110, width: 180, height: 110, rx: 4, fill: 'rgba(60,52,44,.88)', stroke: WOOD, 'stroke-width': 3 }, g); P(g, `M${x - 100},${gy - 110} L${x + 100},${gy - 110}`, { c: WOOD, w: 4 });
    P(g, `M${x + 40},${gy - 122} l26,-10 m-13,5 l6,16`, { c: GOLD, w: 3.4 }); return g; };
  // 一座城堡（中心 x，地面 gy）：返回 { g, parts[] }（每块都能单独掉下来）
  const fortG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par), parts = [];
    const blk = (x0, y0, w, h) => { const b = mk('g', {}, g); mk('rect', { x: x0, y: y0, width: w, height: h, fill: 'rgba(120,110,100,.35)', stroke: STONE, 'stroke-width': 2.4 }, b);
      for (let i = 0; i < Math.floor(w / 22); i++) mk('rect', { x: x0 + 4 + i * 22, y: y0 - 12, width: 12, height: 12, fill: 'rgba(120,110,100,.35)', stroke: STONE, 'stroke-width': 2 }, b); b._o = `${x0 + w / 2} ${y0 + h / 2}`; parts.push(b); return b; };
    blk(x - 170, gy - 200, 80, 200); blk(x - 90, gy - 120, 180, 120); blk(x + 90, gy - 200, 80, 200); blk(x - 40, gy - 260, 80, 140); return { g, parts }; };

  // ════════ 第十五句 · 迷人的酒 ════════
  // ── 杯子和酒：左边奥古斯丁和一卷“文字”（✓ 不怪它）；中间一只金杯（贵重、精致的容器），杯里慢慢倒满暗红的酒（迷人的酒）；
  //    右边一只水晶杯，里面是绿色的毒药；“杯子没有罪”；一个孩子走过来伸手——因为杯子太好看了
  A.vessel23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNw = OPT(AT, s, 'notword', t0 + 1.4), tVe = OPT(AT, s, 'vessel', tNw + 2), tWi = OPT(AT, s, 'wine', tVe + 2.4), tCr = OPT(AT, s, 'crystal', tWi + 2), tPo = OPT(AT, s, 'poison', tCr + 1.4),
      tNs = OPT(AT, s, 'nosin', tPo + 1.4), tDr = OPT(AT, s, 'drink', tNs + 1.2), tPr = OPT(AT, s, 'pretty', tDr + 1.4), tZ = tPr + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const au = person(svg, { x: 110, y: GY, h: 160, op: 0, hair: true, beard: true }); au.face(tl, 0, 'neutral', .01);
    const sc = scrollT(svg, 250, 110, '文字', { s: 22 }), ok1 = at_(OK(svg, 320, 124, 40), 320, 110);
    const gb = gobletG(svg, 430, GY - 86, 1.3), lV = L(svg, 430, 60, '贵重、精致的容器', GOLD, 20), lW = L(svg, 430, 98, '迷人的酒', WINEC, 22);
    const cr = gobletG(svg, 720, GY - 72, 1.08, { plain: true, c: '#cfe3f0', fill: POISON }), lC = L(svg, 720, 112, '水晶杯', '#cfe3f0', 20), lP = L(svg, 720, 150, '毒药', '#a8d890', 22);
    const lN = L(svg, 720, 60, '杯子没有罪', GREEN, 20), ok2 = at_(OK(svg, 810, 214, 40), 810, 200), lPr = L(svg, 720, 410, '杯子太好看了', LIGHT, 18);
    const kd = person(svg, { x: 960, y: GY, h: 88, op: 0, kind: 'child', hair: true, f: -1 }); kd.face(tl, 0, 'wow', .01);
    au.show(tl, tE - .3); au.breathe(tl, tE, tZ);
    // 奥古斯丁很公道：我不怪这些文字
    popIn(tl, sc, tNw + .7, .45); au.pose(tl, tNw, 'open', .5); POP(tl, ok1, tNw + 1.1);
    // 文字本身，是贵重、精致的容器
    popIn(tl, gb, tVe - .1, .5); SHOW(tl, lV, tVe + .1); sparkle(tl, svg, 430, GY - 170, tVe + .4, { r: 26, c: '#ffe9b0' });
    // 我怪的，是装在里面的那杯“迷人的酒”
    tl.fromTo(gb.wine, { opacity: 1, scaleY: 0, svgOrigin: gb.bot }, { opacity: 1, scaleY: 1, svgOrigin: gb.bot, duration: 1.4, ease: 'power1.out', immediateRender: false }, tWi - .2); SHOW(tl, lW, tWi + .1); au.pose(tl, tWi + .2, 'point', .4); au.face(tl, tWi + .3, 'frown');
    // 就好像一个很漂亮的水晶杯，里面倒的却是毒药
    popIn(tl, cr, tCr - .1, .5); SHOW(tl, lC, tCr + .1); sparkle(tl, svg, 700, GY - 140, tCr + .3, { r: 22, c: '#e8f4ff' });
    tl.fromTo(cr.wine, { opacity: 1, scaleY: 0, svgOrigin: cr.bot }, { opacity: 1, scaleY: 1, svgOrigin: cr.bot, duration: 1.2, ease: 'power1.out', immediateRender: false }, tPo - .1); SHOW(tl, lP, tPo + .1);
    // 杯子没有罪
    SHOW(tl, lN, tNs); POP(tl, ok2, tNs + .2); au.pose(tl, tNs, 'stand', .5); au.face(tl, tNs + .2, 'neutral');
    // 可是孩子会喝下去
    kd.show(tl, tDr - .4); kd.breathe(tl, tDr, tZ); kd.walk(tl, tDr - .2, 820, 1, { ease: 'none' }); kd.pose(tl, tDr + .9, 'reach', .5);
    // 常常是因为杯子太好看了
    SHOW(tl, lPr, tPr); sparkle(tl, svg, 740, GY - 120, tPr + .2, { r: 28, c: '#e8f4ff' }); sparkle(tl, svg, 690, GY - 90, tPr + .6, { r: 20, c: '#ffe9b0' }); kd.face(tl, tPr + .3, 'happy');
  };

  // ── 今天的杯子：一部动画、一首歌、一本小说——三只精致的杯子；左边一个人走过来问：杯子里装的是什么？（每只杯子里一个“？”）
  A.cups23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAn = OPT(AT, s, 'cartoon', t0 + .8), tSo = OPT(AT, s, 'song', tAn + 1.4), tNo = OPT(AT, s, 'novel', tSo + 1.2), tCu = OPT(AT, s, 'cups', tNo + 1.6), tAs = OPT(AT, s, 'ask', tCu + 1.4), tWh = OPT(AT, s, 'what', tAs + 1.2), tZ = tWh + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const X3 = [330, 580, 830], cups = X3.map(x => gobletG(svg, x, GY - 66, 1)), qs = X3.map(x => at_(QM(svg, x, GY - 104, 40, GOLD), x, GY - 118));
    const tv = tvI(svg, 330, 140, 1.6), ns = [0, 1, 2].map(i => noteG(svg, 548 + i * 30, 128 + (i % 2) * 18, GOLD, 1.2)), bk = openBookG(svg, 830, 140, 1.1);
    const lA = L(svg, 330, 216, '画面精美的动画', LIGHT, 18), lS = L(svg, 580, 216, '好听的歌', LIGHT, 18), lN = L(svg, 830, 216, '写得很好的小说', LIGHT, 18), lC = L(svg, 580, 48, '都是精致的杯子', GOLD, 24);
    const me = person(svg, { x: 120, y: GY, h: 150, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01); const lW = L(svg, 120, 410, '装的是什么？', LIGHT, 18);
    me.show(tl, tE - .3); me.breathe(tl, tE, tZ); cups.forEach((c, i) => popIn(tl, c, tE - .2 + i * .1, .5));
    // 今天也一样：一部画面精美的动画，一首好听的歌，一本写得很好的小说
    popIn(tl, tv, tAn, .45); SHOW(tl, lA, tAn + .2); ns.forEach((n, i) => popIn(tl, n, tSo + i * .12, .4)); SHOW(tl, lS, tSo + .2); popIn(tl, bk, tNo, .45); SHOW(tl, lN, tNo + .2);
    // 都是精致的杯子
    SHOW(tl, lC, tCu); X3.forEach((x, i) => sparkle(tl, svg, x + 20, GY - 140, tCu + .2 + i * .2, { r: 20, c: '#ffe9b0' }));
    // 我们要问的，是杯子里装的是什么
    me.pose(tl, tAs, 'point', .5); me.face(tl, tAs + .1, 'look'); qs.forEach((q, i) => POP(tl, q, tWh + i * .15)); SHOW(tl, lW, tWh + .2);
  };

  // ── 带走埃及人的金银器皿：左上《论基督教教导》；右边一座金字塔；三个以色列人捧着金碗从金字塔那边走出来；
  //    最后一个人把金碗举起来，献给上面的光（服事神）
  A.egypt23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNa = OPT(AT, s, 'notagainst', t0 + .6), tBo = OPT(AT, s, 'book', tNa + 2.4), tEx = OPT(AT, s, 'exodus', tBo + 2), tGo = OPT(AT, s, 'gold', tEx + 1.6), tTa = OPT(AT, s, 'take', tGo + 1.6), tSe = OPT(AT, s, 'serve', tTa + 2.4), tZ = tSe + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const au = person(svg, { x: 110, y: GY, h: 160, op: 0, hair: true, beard: true }); au.face(tl, 0, 'content', .01); const ab = bookH2(au.root); au.hold(ab, 1, 0, -4);
    const lNa = L(svg, 200, 120, '不是反对文学', GREEN, 20), ok1 = at_(OK(svg, 300, 134, 36), 300, 120), sc = scrollT(svg, 250, 54, '《论基督教教导》', { s: 18 });
    const py = pyramidG(svg, 860, GY, 200, 130), lEx = L(svg, 600, 120, '以色列人出埃及', LIGHT, 20), lGo = L(svg, 600, 410, '金银器皿', GOLD, 18);
    const ppl = [0, 1, 2].map(i => { const p = person(svg, { x: 760 + i * 70, y: GY, h: 132 - i * 6, op: 0, hair: i !== 1, dress: i === 1, beard: i === 2, f: -1 }); p.face(tl, 0, 'content', .01); p.pose(tl, 0, 'carry', .01);
      const b = bowlH(p.root); p.hold(b, 1, 0, -6); return [p, b]; });
    const lt = LT(svg, 510, 64, 34, 12), lTa = L(svg, 230, 180, '好的东西拿过来', LIGHT, 18), lSe = L(svg, 510, 140, '服事神', GOLD, 22);
    au.show(tl, tE - .3); au.breathe(tl, tE, tZ); on(tl, ab, tE - .2, .5);
    // 奥古斯丁不是反对文学，也不是叫基督徒不要读书
    SHOW(tl, lNa, tNa); POP(tl, ok1, tNa + .4);
    // 他后来写过一本书，叫《论基督教教导》
    popIn(tl, sc, tBo, .45);
    // 以色列人出埃及的时候，带走了埃及人的金银器皿
    popIn(tl, py, tEx - .3, .5); SHOW(tl, lEx, tEx); ppl.forEach(([p, b], i) => { p.show(tl, tEx + i * .25); on(tl, b, tEx + i * .25, .5); p.walk(tl, tEx + .3 + i * .25, 420 + i * 90, 2.4, { ease: 'none' }); p.breathe(tl, tEx + 3, tZ); });
    SHOW(tl, lGo, tGo); ppl.forEach(([p], i) => sparkle(tl, svg, 400 + i * 90, GY - 110, tGo + .2 + i * .2, { r: 18, c: '#ffe2a0' }));
    // 基督徒也可以把从外邦里学到的好的东西拿过来
    tl.to([lNa, ok1, lEx], { opacity: 0, duration: .4 }, tTa - .3); SHOW(tl, lTa, tTa); au.pose(tl, tTa, 'open', .5);
    // 用来服事神
    on(tl, lt, tSe - .3, .8); ppl.forEach(([p], i) => { p.pose(tl, tSe + i * .15, 'up', .6); p.to(tl, tSe + i * .15, .6, { head: -14 }); }); SHOW(tl, lSe, tSe + .3);
  };

  // ── 同样精致的杯子，可以盛一杯好酒：左边金杯里倒满金色的光；右边一个画框（书里的故事）：一个背着重担的人走到一座小山上空的十字架前，
  //    重担掉下来滚走了（《天路历程》）
  A.bunyan23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGd = OPT(AT, s, 'good', t0 + 1), tBu = OPT(AT, s, 'bunyan', tGd + 1.4), tBk = OPT(AT, s, 'book', tBu + 1.4), tSt = OPT(AT, s, 'story', tBk + 1.6), tGo = OPT(AT, s, 'gospel', tSt + 2.4), tZ = tGo + 8;
    ground(svg, 40, 500, GY, { a: .3 });
    const gb = gobletG(svg, 170, GY - 86, 1.3, { fill: GOODW }), gg = glow(svg, 170, GY - 150, 70, { a: .7 }), lS = L(svg, 170, 60, '同样精致的杯子', LIGHT, 20), lG = L(svg, 170, 98, '一杯好酒', GOLD, 22);
    const bn = person(svg, { x: 360, y: GY, h: 150, op: 0, hair: true }); bn.face(tl, 0, 'content', .01); const lB = L(svg, 360, 410, '班扬', LIGHT, 18), bk = scrollT(svg, 360, 150, '《天路历程》', { s: 18 });
    const fr = mk('rect', { x: 520, y: 40, width: 440, height: 360, rx: 8, fill: 'rgba(242,227,194,.05)', stroke: 'rgba(226,189,118,.55)', 'stroke-width': 2.4, opacity: 0 }, svg), lF = L(svg, 740, 30, '引人入胜的故事', LIGHT, 18);
    const hill = mk('path', { d: 'M540,372 L700,372 Q790,372 850,300 Q880,270 940,268 L940,372', fill: 'rgba(159,211,154,.1)', stroke: 'rgba(159,211,154,.5)', 'stroke-width': 2, opacity: 0 }, svg);
    const cx = crossG(svg, 900, 268, 110), pg = person(svg, { x: 580, y: 372, h: 96, op: 0, hair: true }); pg.face(tl, 0, 'tired', .01); const sk = sackH(pg.root, .42); pg.hold(sk, 1, 0, 0, 0, 1);
    const rollS = mk('g', { opacity: 0 }, svg); mk('ellipse', { cx: 0, cy: 0, rx: 16, ry: 13, fill: 'rgba(150,120,90,.75)', stroke: '#bfae92', 'stroke-width': 2 }, rollS); const lGo = L(svg, 740, 120, '传的却是福音', GOLD, 22);
    popIn(tl, gb, tE - .3, .5); bn.show(tl, tE - .2); bn.breathe(tl, tE, tZ);
    // 同样精致的杯子，可以盛一杯好酒
    SHOW(tl, lS, t0); tl.fromTo(gb.wine, { opacity: 1, scaleY: 0, svgOrigin: gb.bot }, { opacity: 1, scaleY: 1, svgOrigin: gb.bot, duration: 1.2, ease: 'power1.out', immediateRender: false }, tGd - .2); on(tl, gg, tGd + .2, .8); SHOW(tl, lG, tGd + .1);
    // 英国的班扬，写了一本《天路历程》
    SHOW(tl, lB, tBu); bn.pose(tl, tBu + .1, 'open', .5); popIn(tl, bk, tBk, .45); bn.face(tl, tBk + .2, 'happy');
    // 用的就是一个引人入胜的故事
    on(tl, [fr, hill], tSt - .2, .6); SHOW(tl, lF, tSt); pg.show(tl, tSt + .1); on(tl, sk, tSt + .1, .5); pg.walk(tl, tSt + .4, 700, Math.max(1.6, tGo - tSt - .4), { ease: 'none', stride: 30 });
    // 传的却是福音：到了十字架前，重担掉下来滚走了
    popIn(tl, cx, tGo - .2, .6); pg.to(tl, tGo + .1, 1, { x: 790, y: 330 }); tl.to(sk, { opacity: 0, duration: .2 }, tGo + 1.1);
    tl.fromTo(rollS, { opacity: 1, x: 770, y: 290 }, { opacity: 1, x: 640, y: 358, rotation: -360, duration: 1.4, ease: 'power1.in', immediateRender: false }, tGo + 1.1); tl.to(rollS, { opacity: 0, duration: .5 }, tGo + 3);
    pg.pose(tl, tGo + 1.3, 'up', .6); pg.face(tl, tGo + 1.3, 'happy'); SHOW(tl, lGo, tGo + .4);
  };

  // ── 倒酒的老师自己先醉了：老师拿着酒瓶往桌上的杯子里倒，身子摇来摇去，头上转着小圈；
  //    他们不一定是故意的——右边一条河，河里一个小孩：他们自己也是在这条河里长大的
  A.drunk23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDr = OPT(AT, s, 'drunk', t0 + 3), tNm = OPT(AT, s, 'notmean', tDr + 2), tRi = OPT(AT, s, 'river', tNm + 2), tZ = tRi + 8;
    ground(svg, 40, 560, GY, { a: .3 });
    const tc = person(svg, { x: 190, y: GY, h: 160, op: 0, beard: true }); tc.face(tl, 0, 'content', .01); const bt = bottleH(tc.root); tc.hold(bt, 1, 0, 0, 100, 1);
    const tb = desk(svg, 280, 360, GY - 70, GY, { op: 0 }), gb = gobletG(svg, 320, GY - 112, .5), kd = person(svg, { x: 450, y: GY, h: 90, op: 0, kind: 'child', hair: true, f: -1 }); kd.face(tl, 0, 'neutral', .01);
    const sw = [swirlG(svg, 180, GY - 196), swirlG(svg, 214, GY - 210)], lD = L(svg, 260, 60, '倒酒的老师自己先醉了', WINEC, 20), lN = L(svg, 260, 100, '不一定是故意害孩子', LIGHT, 18);
    const rv = riverG(svg, 600, 960, 300, 3), swc = swimmer(svg, 780, 306, 80, { kind: 'child' }), lR = L(svg, 780, 200, '也是在这条河里长大的', LIGHT, 18);
    tc.show(tl, tE - .3); tc.breathe(tl, tE, tZ); on(tl, tb, tE - .3, .5); popIn(tl, gb, tE - .2, .5); kd.show(tl, tE - .1); kd.breathe(tl, tE, tZ);
    // 再看后半句：“被沉醉的博士先生们斟在器中要我们喝”
    on(tl, bt, t0, .4); tc.pose(tl, t0 + .2, { a1: 96, e1: 10 }, .6); tl.fromTo(gb.wine, { opacity: 1, scaleY: 0, svgOrigin: gb.bot }, { opacity: 1, scaleY: 1, svgOrigin: gb.bot, duration: 1.6, immediateRender: false }, t0 + .8);
    // 倒酒的老师自己先醉了
    SHOW(tl, lD, tDr); sw.forEach((w, i) => popIn(tl, w, tDr + .2 + i * .2, .4)); tc.face(tl, tDr + .2, 'grin'); for (let i = 0; i < 6; i++) tc.to(tl, tDr + .3 + i * .7, .7, { lean: i % 2 ? -7 : 7 }, 'sine.inOut');
    sw.forEach((w, i) => tl.to(w, { rotation: 360, svgOrigin: w._o, duration: 2.4, repeat: 2, ease: 'none' }, tDr + .5 + i * .2)); kd.face(tl, tDr + .6, 'worry');
    // 他们不一定是故意害孩子
    SHOW(tl, lN, tNm); tc.pose(tl, tNm + .2, 'stand', .6);
    // 他们自己，也是在这条河里长大的
    on(tl, rv.g, tRi - .4, .6); rv.flow(tl, tRi - .4, tZ); swc.p.show(tl, tRi); swc.p.face(tl, tRi, 'worry'); SHOW(tl, lR, tRi + .3);
  };

  // ── 瞎子领瞎子：两个闭着眼的人，前面的拄着手杖，后面的搭着他的肩，一起往前走——前面是一个坑；两个人一起掉进坑里
  A.blind23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 340, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBl = OPT(AT, s, 'blind', t0 + .6), tPi = OPT(AT, s, 'pit', tBl + 1.8), tZ = tPi + 8;
    ground(svg, 40, 620, GY, { a: .3 }); ground(svg, 830, 960, GY, { a: .3 });
    const pit = mk('path', { d: `M620,${GY} Q640,${GY + 76} 725,${GY + 78} Q810,${GY + 76} 830,${GY} Z`, fill: 'rgba(6,6,10,.95)', stroke: 'rgba(181,170,150,.5)', 'stroke-width': 2, opacity: 0 }, svg);
    const a = person(svg, { x: 330, y: GY, h: 140, op: 0, hair: true }), b = person(svg, { x: 250, y: GY, h: 140, op: 0, beard: true }); [a, b].forEach(p => p.face(tl, 0, 'sleep', .01));
    const cn = caneH(a.root); a.hold(cn, 1, 0, 0, -26); const lB = L(svg, 300, 60, '若是瞎子领瞎子', LIGHT, 22), lP = L(svg, 725, 140, '两个人都要掉进坑里', BADL, 22);
    on(tl, pit, tE - .4, .5); a.show(tl, tE - .3); b.show(tl, tE - .2); on(tl, cn, tE - .2, .4); a.pose(tl, tE, { a1: 60, e1: 10 }, .5); b.pose(tl, tE, { a1: 80, e1: 6 }, .5);
    // 若是瞎子领瞎子
    SHOW(tl, lB, tBl); a.walk(tl, tBl, 560, Math.max(1.6, tPi - tBl), { ease: 'none', stride: 30 }); b.walk(tl, tBl, 480, Math.max(1.6, tPi - tBl), { ease: 'none', stride: 30 });
    // 两个人都要掉进坑里
    a.walk(tl, tPi, 700, 1, { ease: 'none', stride: 30 }); b.walk(tl, tPi, 640, 1.2, { ease: 'none', stride: 30 }); a.face(tl, tPi + .9, 'wow'); b.face(tl, tPi + 1.1, 'wow');
    tl.to(a.outer, { y: 110, opacity: 0, duration: .8, ease: 'power2.in' }, tPi + 1); tl.to(b.outer, { y: 110, opacity: 0, duration: .8, ease: 'power2.in' }, tPi + 1.3); SHOW(tl, lP, tPi + .6);
  };

  // ── 不喝便打：孩子坐在桌前读书，老师拿着教鞭站在后面；孩子读得倦怠，打哈欠；老师打下去
  A.beat23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCh = OPT(AT, s, 'ch9', t0 + 1.4), tLa = OPT(AT, s, 'lazy', tCh + 1.4), tPu = OPT(AT, s, 'punish', tLa + 1.8), tZ = tPu + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const K = person(svg, { x: 440, y: GY, h: 120, op: 0, kind: 'child', hair: true, f: -1 }); K.face(tl, 0, 'neutral', .01); const ch = chair(svg, K, 440, GY, -1, { op: 0 }); svg.appendChild(K.outer); K.pose(tl, 0, 'sit', .01, { a1: 70, e1: 30, a2: 64, e2: 36 });
    const dk = desk(svg, 250, 360, GY - 72, GY, { op: 0 }), bk = openBookG(svg, 320, GY - 84, .9);
    const T = person(svg, { x: 620, y: GY, h: 170, op: 0, beard: true, f: -1 }); T.face(tl, 0, 'frown', .01); const rod = rodG(T.root, 110); T.hold(rod, 1, 0, 0, -4, 1); hide(rod); T.pose(tl, 0, ROD_REST, .01);
    const lB = L(svg, 500, 60, '不喝便打', BADL, 26), sc = scrollT(svg, 150, 70, '第九章', { s: 20 }), lL = L(svg, 300, 150, '读得倦怠', SOFT, 20), lP = L(svg, 300, 190, '便受责打', BADL, 20);
    on(tl, [ch, dk], tE - .4, .5); K.show(tl, tE - .3); K.breathe(tl, tE, tZ); popIn(tl, bk, tE - .2, .5); T.show(tl, tE - .2); on(tl, rod, tE - .2, .4); T.breathe(tl, tE, tZ);
    // 然后是：“不喝便打”
    SHOW(tl, lB, t0);
    // 第九章我们读过
    popIn(tl, sc, tCh, .45);
    // 他小时候“如果读得倦怠
    SHOW(tl, lL, tLa); K.face(tl, tLa + .1, 'yawn'); K.to(tl, tLa + .3, .8, { head: 22 }); K.face(tl, tLa + 1.2, 'tired');
    // 便受责打”
    SHOW(tl, lP, tPu); K.turn(tl, tPu + .1, 1); K.to(tl, tPu + .1, .3, { head: 0 }); strike(tl, svg, T, K, tPu + 1); K.tears(tl, tPu + 1.3, 3);
  };

  // ── 不许向一个清醒的法官申诉：孩子手里被塞了一杯酒，他想找一个清醒的大人评评理——法官的桌子后面是空的；
  //    左边老师醉了（头上转圈），右边父母也醉了，还在笑；孩子哭了；今天的孩子，也需要一个清醒的法官
  A.judge23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFo = OPT(AT, s, 'forced', t0 + 2.4), tFi = OPT(AT, s, 'find', tFo + 1.4), tNo = OPT(AT, s, 'none', tFi + 2), tTe = OPT(AT, s, 'teacher', tNo + .8), tPa = OPT(AT, s, 'parents', tTe + .8),
      tLa = OPT(AT, s, 'laugh', tPa + 2), tTo = OPT(AT, s, 'today', tLa + 3), tZ = tTo + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const bc = benchG(svg, 500, GY), lJ = L(svg, 500, 50, '清醒的法官', GOLD, 22), qm = at_(QM(svg, 500, 214, 56), 500, 196), lNo = L(svg, 500, 410, '找不到', SOFT, 18);
    const kd = person(svg, { x: 330, y: GY, h: 88, op: 0, kind: 'child', hair: true }); kd.face(tl, 0, 'sad', .01); const cu = held(mk('g', { opacity: 0 }, kd.root)); gsap.set(gobletG(cu, 0, -12, .28), { opacity: 1 }); kd.hold(cu, 1, 0, 0);
    const tc = person(svg, { x: 170, y: GY, h: 160, op: 0, beard: true }); tc.face(tl, 0, 'grin', .01); const sw1 = swirlG(svg, 170, GY - 190), lT = L(svg, 170, 410, '老师醉了', WINEC, 18);
    const pa = [person(svg, { x: 760, y: GY, h: 156, op: 0, beard: true, f: -1 }), person(svg, { x: 850, y: GY, h: 148, op: 0, dress: true, f: -1 })]; pa.forEach(p => p.face(tl, 0, 'grin', .01));
    const sw2 = swirlG(svg, 805, GY - 196), lP = L(svg, 805, 410, '父母也醉了', WINEC, 18), lTo = L(svg, 500, 90, '今天的孩子，也需要', LIGHT, 18), cg = glow(svg, 500, GY - 140, 70, { a: .6 });
    on(tl, bc, tE - .4, .5); kd.show(tl, tE - .3); kd.breathe(tl, tE, tZ); tc.show(tl, tE - .2); tc.breathe(tl, tE, tZ);
    // 最后是：“不许向一个清醒的法官申诉”
    SHOW(tl, lJ, t0 + .4);
    // 孩子被逼着喝
    on(tl, cu, tFo - .2, .4); kd.pose(tl, tFo, { a1: 70, e1: 60 }, .5); tc.pose(tl, tFo, 'point', .4); kd.face(tl, tFo + .2, 'worry');
    // 找一个清醒的大人评评理
    kd.walk(tl, tFi, 384, .8, { ease: 'none' }); kd.to(tl, tFi + .9, .4, { head: -16 });
    // 找不到
    POP(tl, qm, tNo); SHOW(tl, lNo, tNo + .2); kd.face(tl, tNo + .2, 'sad');
    // 老师醉了，父母也醉了
    popIn(tl, sw1, tTe, .4); SHOW(tl, lT, tTe + .1); tl.to(sw1, { rotation: 360, svgOrigin: sw1._o, duration: 2.4, repeat: 3, ease: 'none' }, tTe + .4); tc.pose(tl, tTe, 'stand', .4);
    pa.forEach((p, i) => { p.show(tl, tPa - .3 + i * .15); p.breathe(tl, tPa, tZ); }); popIn(tl, sw2, tPa + .3, .4); SHOW(tl, lP, tPa + .4); tl.to(sw2, { rotation: 360, svgOrigin: sw2._o, duration: 2.4, repeat: 3, ease: 'none' }, tPa + .6);
    // 第九章我们读过，他挨了打，父母还在笑
    pa.forEach(p => { p.face(tl, tLa, 'laugh'); p.nod(tl, tLa + .2, 3, 6); }); kd.turn(tl, tLa, 1); kd.face(tl, tLa + .2, 'cry'); kd.tears(tl, tLa + .4, 3);
    // 今天的孩子，也需要一个清醒的法官
    tl.to([qm, lNo], { opacity: 0, duration: .5 }, tTo - .2); SHOW(tl, lTo, tTo); on(tl, cg, tTo + .3, 1);
  };

  // ── 家里有一个清醒的大人：孩子背着书包回家，头上一个接一个冒出“老师说……”“书上说……”“网上说……”；
  //    家里的大人坐下来，陪他一起看：这句话说得真好（✓）；可是这件事，他做得不对（✗）
  A.sober23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'home', t0 + 2.4), tNe = OPT(AT, s, 'net', tHo + 2.4), tAd = OPT(AT, s, 'adult', tNe + 1.2), tSi = OPT(AT, s, 'sit', tAd + 1.6), tGd = OPT(AT, s, 'good', tSi + 2.2), tWr = OPT(AT, s, 'wrong', tGd + 1.6), tZ = tWr + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const hs = houseG(svg, 380, 920, GY, 190), lNa = L(svg, 200, 60, '不是什么都不让孩子碰', SOFT, 18);
    const kd = person(svg, { x: 150, y: GY, h: 90, op: 0, kind: 'child', hair: true }); kd.face(tl, 0, 'neutral', .01);
    const bs = [['老师说……', 560, 120], ['书上说……', 700, 80], ['网上说……', 840, 120]].map(([t, x, y]) => bubble(svg, x, y, 130, 44, 560, 280, { c: LIGHT, t, s: 18 }));
    const ad = person(svg, { x: 820, y: GY, h: 156, op: 0, hair: true, f: -1 }); ad.face(tl, 0, 'content', .01); const ag = glow(svg, 820, GY - 140, 46, { a: .5 });
    const bk = openBookG(svg, 650, GY - 26, .8), t1 = tagG(svg, 520, 200, '这句话说得真好', GREEN), ok1 = at_(OK(svg, 430, 214, 34), 430, 200), t2 = tagG(svg, 780, 200, '这件事，他做得不对', BADL), x1 = at_(X(svg, 670, 214, 34), 670, 200);
    kd.show(tl, tE - .3); kd.breathe(tl, tE, tZ);
    // 这不是说，什么都不让孩子碰
    SHOW(tl, lNa, t0 + .3);
    // 而是孩子回家说：“老师说……”“书上说……”
    on(tl, hs, tHo - .4, .6); kd.walk(tl, tHo - .3, 560, 1.4, { ease: 'none' }); kd.face(tl, tHo + 1, 'talk'); POP(tl, bs[0], tHo + 2.15); POP(tl, bs[1], tHo + 3.05); kd.talk(tl, tHo + 1, 2.4);
    // “网上说……”的时候
    POP(tl, bs[2], tNe);
    // 家里有一个清醒的大人
    ad.show(tl, tAd - .2); ad.breathe(tl, tAd, tSi); on(tl, ag, tAd + .1, .8);
    // 愿意坐下来，陪他一起分辨
    tl.to([...bs, ag, lNa], { opacity: 0, duration: .5 }, tSi - .2); ad.walk(tl, tSi - .1, 720, 1, { ease: 'none' }); ad.pose(tl, tSi + .9, 'sitFloor', .6); kd.pose(tl, tSi + 1, 'sitFloor', .6); kd.face(tl, tSi + 1, 'neutral'); popIn(tl, bk, tSi + 1.3, .45); ad.pose(tl, tSi + 1.8, 'sitFloor', .4, { a1: 70, e1: 20 });
    // 这句话说得真好
    popIn(tl, t1, tGd, .45); POP(tl, ok1, tGd + .3); kd.face(tl, tGd + .3, 'smile');
    // 可是这件事，他做得不对
    popIn(tl, t2, tWr, .45); POP(tl, x1, tWr + .3); kd.nod(tl, tWr + .6, 2, 6);
  };

  // ── 将各样的计谋、自高之事一概攻破，又将人所有的心意夺回，使他都顺服：一座城堡上挂着“计谋”“自高之事”；
  //    城堡一块块塌下来；四处乱飞的小箭头（心意）一个个掉头，飞向上面的光；一个人在光下跪下
  A.cor10_23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPl = OPT(AT, s, 'plans', t0 + 1.4), tPr = OPT(AT, s, 'proud', tPl + 1.4), tBr = OPT(AT, s, 'break', tPr + 2.4), tBa = OPT(AT, s, 'back', tBr + 1.4), tOb = OPT(AT, s, 'obey', tBa + 2), tZ = tOb + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const ft = fortG(svg, 360, GY), lPl = tagG(svg, 230, 150, '计谋', BADL), lPr = tagG(svg, 400, 90, '自高之事', BADL), lt = LT(svg, 800, 80, 38, 14);
    const arr = [0, 1, 2, 3, 4].map(i => { const x = 560 + (i % 3) * 60, y = 180 + i * 30; const e = P(svg, `M${x},${y} l26,${i % 2 ? -8 : 8} m-10,-6 l10,${i % 2 ? -2 : 6} l-8,8`, { c: SOFT, w: 2.2, op: 0 }); e._o = `${x} ${y}`; return e; });
    const lB = L(svg, 360, 410, '一概攻破了', GOLD, 18), lBa = L(svg, 680, 410, '心意夺回', GOLD, 18), me = person(svg, { x: 800, y: GY, h: 140, op: 0, hair: true }); me.face(tl, 0, 'content', .01);
    on(tl, ft.g, tE - .4, .6); on(tl, lt, tE - .2, .8); arr.forEach((e, i) => { on(tl, e, tE + i * .1, .4); tl.to(e, { x: (i % 2 ? 1 : -1) * 18, y: (i % 3 - 1) * 14, duration: 1, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tE + .5 + i * .1); });
    // 将各样的计谋，各样拦阻人认识神的那些自高之事
    popIn(tl, lPl, tPl, .45); popIn(tl, lPr, tPr, .45);
    // 一概攻破了
    tl.to([lPl, lPr], { opacity: 0, y: 60, rotation: 20, duration: .8, ease: 'power2.in' }, tBr + .1); ft.parts.forEach((b, i) => tl.to(b, { y: 120 + i * 10, rotation: (i % 2 ? 1 : -1) * (14 + i * 6), svgOrigin: b._o, opacity: .15, duration: 1.1, ease: 'power2.in' }, tBr + .2 + i * .12)); SHOW(tl, lB, tBr + .3);
    // 又将人所有的心意夺回
    arr.forEach((e, i) => tl.to(e, { x: 800 - e._o.split(' ')[0] * 1 - 30 + i * 12, y: 120 - e._o.split(' ')[1] * 1 + i * 6, stroke: GOLD, duration: 1.4, ease: 'power2.inOut' }, tBa + i * .15)); SHOW(tl, lBa, tBa + .3);
    // 使他都顺服
    me.show(tl, tOb - .4); me.pose(tl, tOb, 'kneelPray', .8); me.face(tl, tOb + .2, 'content');
  };

  // ════════ 第十六句 · 在你面前 ════════
  // ── 他转过身来，对神说话：奥古斯丁先面朝左边那几张牌（老师、大人、整个社会），然后转身朝右边的光；
  //    一个虚线框把他自己也框进去（没有把自己摘出去）；他怀里抱着一本书，爱不释手，书边上转着小圈（陶醉）
  A.turn23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBl = OPT(AT, s, 'blame', t0 + 1.8), tNo = OPT(AT, s, 'notout', tBl + 3), tMe = OPT(AT, s, 'me', tNo + 1.8), tDr = OPT(AT, s, 'drunk', tMe + 2), tZ = tDr + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const au = person(svg, { x: 470, y: GY, h: 170, op: 0, hair: true, beard: true, f: -1 }); au.face(tl, 0, 'neutral', .01); const bk = bookH2(au.root, .6); au.hold(bk, 1, 4, -2);
    const tg = [['老师', 150, 130], ['大人', 150, 200], ['整个社会', 170, 270]].map(([t, x, y]) => tagG(svg, x, y, t, SOFT)), lt = LT(svg, 840, 90, 40, 14);
    const box = mk('rect', { x: 60, y: 90, width: 520, height: 300, rx: 14, fill: 'none', stroke: GOLD, 'stroke-width': 2, 'stroke-dasharray': '9 7', opacity: 0 }, svg), lN = L(svg, 320, 70, '没有把自己摘出去', GOLD, 20);
    const sw = swirlG(svg, 560, 220, '#e8c890'), lM = L(svg, 760, 300, '读得爱不释手', LIGHT, 18), lD = L(svg, 760, 334, '陶醉在里面', WINEC, 18);
    au.show(tl, tE - .3); au.breathe(tl, tE, tZ); au.pose(tl, tE, 'point', .5);
    // 讲到这里，他转过身来，对神说话
    au.pose(tl, t0, 'stand', .4); au.turn(tl, t0 + .3, 1); on(tl, lt, t0 + .3, .8); au.to(tl, t0 + .6, .6, { head: -10 });
    // 他刚刚怪罪完老师，怪罪完大人，怪罪完整个社会
    [1.15, 2.5, 3.45].forEach((d, i) => { popIn(tl, tg[i], tBl + d, .4); sparkle(tl, svg, 150 + (i > 1 ? 20 : 0), [130, 200, 270][i], tBl + d + .1, { r: 18, c: '#ffd8cc' }); });
    // 可是他没有把自己摘出去
    on(tl, box, tNo, .6); SHOW(tl, lN, tNo + .1); au.pose(tl, tNo + .3, 'stand', .5, CHEST); au.face(tl, tNo + .4, 'sad');
    // 他说：其实我自己读得也爱不释手
    on(tl, bk, tMe, .4); au.pose(tl, tMe, 'carry', .5); au.face(tl, tMe + .3, 'content'); SHOW(tl, lM, tMe + .2);
    // 很可怜地陶醉在里面
    popIn(tl, sw, tDr, .4); tl.to(sw, { rotation: 360, svgOrigin: sw._o, duration: 2.6, repeat: 2, ease: 'none' }, tDr + .3); SHOW(tl, lD, tDr + .2);
  };

  // ── 抱怨和忏悔：左边一个人指着别人（三个小人），说“都是别人害的”；右边一个人跪在光下，手按胸口，说“别人有错，我也有份”
  A.complain23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCo = OPT(AT, s, 'complain', t0 + 2), tCf = OPT(AT, s, 'confess', tCo + 2.4), tZ = tCf + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const dv = P(svg, `M500,40 L500,${GY + 20}`, { c: 'rgba(181,170,150,.35)', w: 1.6, op: 0 });
    const ot = [0, 1, 2].map(i => person(svg, { x: 70 + i * 50, y: GY, h: 100, op: 0, hair: i !== 1, dress: i === 1 })); ot.forEach(p => p.face(tl, 0, 'neutral', .01));
    const cp = person(svg, { x: 340, y: GY, h: 160, op: 0, hair: true, f: -1 }); cp.face(tl, 0, 'neutral', .01);
    const b1 = bubble(svg, 290, 110, 200, 52, 330, 200, { c: BADL, t: '都是别人害的', s: 22 }), l1 = L(svg, 250, 410, '抱怨', BADL, 22);
    const cf = person(svg, { x: 700, y: GY, h: 160, op: 0, hair: true }); cf.face(tl, 0, 'neutral', .01); const lt = LT(svg, 860, 90, 34, 12);
    const b2 = bubble(svg, 720, 110, 300, 52, 700, 236, { c: GOLD, t: '别人有错，我也有份', s: 22 }), l2 = L(svg, 750, 410, '忏悔', GOLD, 22);
    on(tl, dv, tE - .4, .5); cp.show(tl, tE - .3); cp.breathe(tl, tE, tZ); cf.show(tl, tE - .2); cf.breathe(tl, tE, tZ); on(tl, lt, tE, .8);
    // 这就是忏悔和抱怨的分别。抱怨，就是说“都是别人害的”
    ot.forEach((p, i) => p.show(tl, tCo - .3 + i * .1)); SHOW(tl, l1, tCo); cp.pose(tl, tCo + .1, 'point', .4); cp.face(tl, tCo + .2, 'angry'); POP(tl, b1, tCo + .5); cp.talk(tl, tCo + .5, 1.6);
    // 忏悔，是说“别人有错，我也有份”
    SHOW(tl, l2, tCf); cf.pose(tl, tCf + .1, 'kneel', .7); cf.pose(tl, tCf + .8, 'kneel', .5, CHEST); cf.face(tl, tCf + .5, 'sad'); POP(tl, b2, tCf + .6); cf.talk(tl, tCf + .7, 2);
  };

  // ── 在神面前回想：奥古斯丁坐着，头上一个想的泡泡，里面是几件暗红的往事；“怎么能毫无顾虑？”——上面的光照下来，
  //    往事上盖了一个金色的“赦免”，泡泡也亮了；“不定罪了”
  A.forgive23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'how', t0 + 3), tBe = OPT(AT, s, 'before', tHo + 2.4), tFo = OPT(AT, s, 'forgiven', tBe + 1.4), tRo = OPT(AT, s, 'rom', tFo + 1.4), tZ = tRo + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const au = person(svg, { x: 300, y: GY, h: 160, op: 0, hair: true, beard: true }); au.face(tl, 0, 'neutral', .01); const ch = chair(svg, au, 300, GY, 1, { op: 0 }); svg.appendChild(au.outer); au.pose(tl, 0, 'sit', .01);
    const th = bubble(svg, 600, 160, 320, 150, 360, 200, { c: SOFT, kind: 'think' }), fs = [0, 1, 2].map(i => { const g = G0(svg, 520 + i * 80, 160); mk('rect', { x: 496 + i * 80, y: 140, width: 48, height: 36, rx: 3, fill: 'rgba(60,14,22,.85)', stroke: '#d07070', 'stroke-width': 2 }, g); return g; });
    const lQ = L(svg, 600, 40, '毫无顾虑地回想过去', LIGHT, 20), qm = at_(QM(svg, 160, 150, 60), 160, 130), lt = LT(svg, 600, 30, 30, 12), lB = L(svg, 160, 60, '在神面前', GOLD, 20);
    const sl = sealG(svg, 600, 160, '赦免', 1, GOLD), lR = L(svg, 600, 300, '在基督耶稣里的就不定罪了', GOLD, 20);
    on(tl, ch, tE - .4, .5); au.show(tl, tE - .3); au.breathe(tl, tE, tZ); POP(tl, th, tE); fs.forEach((f, i) => popIn(tl, f, tE + .2 + i * .15, .4));
    // 你注意他用的是：“在你面前，我毫无顾虑的回想过去”
    SHOW(tl, lQ, t0 + 2.65); au.face(tl, t0 + 2.7, 'content');
    // 一个人回想自己的罪，怎么能毫无顾虑？
    POP(tl, qm, tHo);
    // 因为他是在神面前回想
    tl.to(lQ, { opacity: 0, duration: .4 }, tBe - .3); on(tl, lt, tBe, .8); SHOW(tl, lB, tBe + .2); au.to(tl, tBe + .3, .6, { head: -12 }); tl.to(qm, { opacity: 0, duration: .4 }, tBe);
    // 而神已经赦免他了
    tl.fromTo(sl, { opacity: 0, scale: 2.2, svgOrigin: '600 160' }, { opacity: 1, scale: 1, svgOrigin: '600 160', duration: .45, ease: 'power3.in', immediateRender: false }, tFo); tl.to(fs, { opacity: .25, duration: .6 }, tFo + .4); au.face(tl, tFo + .4, 'smile');
    // 罗马书说：“如今，那些在基督耶稣里的就不定罪了。”
    SHOW(tl, lR, tRo + 2.4);
  };

  // ── 欠债还清了：一个人背着一长卷红色的账单（欠债），压弯了腰；账单上盖了一个“已还清”；他直起身来，平平静静地坐下，
  //    给两个人讲从前欠债的故事——账单上的数还是那么大（债不轻），可是已经还清了
  A.debt23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPa = OPT(AT, s, 'paid', t0 + 1.6), tCa = OPT(AT, s, 'calm', tPa + 1.8), tNl = OPT(AT, s, 'notlight', tCa + 3), tCl = OPT(AT, s, 'cleared', tNl + 1.6), tZ = tCl + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const ma = person(svg, { x: 260, y: GY, h: 160, op: 0, hair: true }); ma.face(tl, 0, 'tired', .01);
    const bill = G0(svg, 470, 200); mk('rect', { x: 400, y: 70, width: 140, height: 220, rx: 4, fill: 'rgba(242,227,194,.9)', stroke: WOOD, 'stroke-width': 2 }, bill); text(bill, 470, 100, '欠债', { s: 20, c: '#8a2020' });
    [0, 1, 2, 3, 4, 5].forEach(i => { P(bill, `M414,${124 + i * 26} L496,${124 + i * 26}`, { c: 'rgba(120,90,70,.5)', w: 1.4 }); mk('rect', { x: 500, y: 117 + i * 26, width: 14 + (i * 9) % 24, height: 9, rx: 2, fill: 'rgba(170,40,40,.75)' }, bill); });
    const sl = sealG(svg, 470, 200, '已还清', 1, '#9fd39a'), lD = L(svg, 470, 40, '欠债的人', BADL, 20);
    const ls = [person(svg, { x: 760, y: GY, h: 120, op: 0, hair: true, f: -1 }), person(svg, { x: 850, y: GY, h: 112, op: 0, dress: true, f: -1 })]; ls.forEach(p => { p.face(tl, 0, 'neutral', .01); p.pose(tl, 0, 'sitFloor', .01); });
    const lC = L(svg, 760, 120, '平平静静地讲出从前的故事', LIGHT, 18), lN = L(svg, 470, 330, '不是因为那些债不重', SOFT, 18), lCl = L(svg, 470, 410, '是因为已经还清了', GOLD, 20);
    ma.show(tl, tE - .3); ma.breathe(tl, tE, tZ); ma.pose(tl, tE, 'bow', .6);
    // 就像一个欠债的人
    popIn(tl, bill, t0 - .2, .5); SHOW(tl, lD, t0);
    // 债已经被人还清了
    tl.fromTo(sl, { opacity: 0, scale: 2.2, svgOrigin: '470 200' }, { opacity: 1, scale: 1, svgOrigin: '470 200', duration: .45, ease: 'power3.in', immediateRender: false }, tPa); ma.pose(tl, tPa + .5, 'stand', .8); ma.face(tl, tPa + .6, 'smile');
    // 他就可以平平静静地讲出从前欠债的故事
    ls.forEach((p, i) => { p.show(tl, tCa - .3 + i * .15); p.breathe(tl, tCa, tZ); }); ma.walk(tl, tCa, 640, 1.2, { ease: 'none' }); ma.pose(tl, tCa + 1.2, 'sitFloor', .6); ma.face(tl, tCa + 1.3, 'content'); ma.talk(tl, tCa + 1.6, 2.4); SHOW(tl, lC, tCa + .4);
    // 不是因为那些债不重
    SHOW(tl, lN, tNl); tl.to(bill, { scale: 1.06, svgOrigin: '470 200', duration: .4, yoyo: true, repeat: 1 }, tNl + .2);
    // 是因为已经还清了
    SHOW(tl, lCl, tCl); sparkle(tl, svg, 470, 200, tCl + .2, { r: 34, c: '#d8f0c8' });
  };

  // ── 大人夸的：小奥古斯丁站在台上，捧着书卷背得很好；台下的大人拍手、叫好，说“这孩子将来不得了”；
  //    可是他手边就是那杯暗红的酒——大人夸的，恰恰是正在伤害他的那样东西
  A.praise23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRe = OPT(AT, s, 'recite', t0 + 4), tPr = OPT(AT, s, 'praise', tRe + 1.6), tGr = OPT(AT, s, 'great', tPr + 1), tHa = OPT(AT, s, 'harm', tGr + 2.4), tZ = tHa + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const pd = podiumG(svg, 280, 460, GY - 50, GY), kd = person(svg, { x: 370, y: GY - 50, h: 96, op: 0, kind: 'child', hair: true }); kd.face(tl, 0, 'happy', .01); const sc = scrollH2(kd.root); kd.hold(sc, 1, 0, 0);
    const ad = [person(svg, { x: 650, y: GY, h: 150, op: 0, beard: true, f: -1 }), person(svg, { x: 760, y: GY, h: 144, op: 0, dress: true, f: -1 }), person(svg, { x: 870, y: GY, h: 154, op: 0, hair: true, f: -1 })]; ad.forEach(p => p.face(tl, 0, 'smile', .01));
    const lI = L(svg, 200, 60, '有点讽刺', SOFT, 20), lR = L(svg, 370, 410, '读得投入、背得很好', LIGHT, 18), cl = [[640, 170], [760, 150], [880, 166]].map(([x, y]) => { const e = L(svg, x, y, '好！', GOLD, 22); return e; });
    const bb = bubble(svg, 760, 70, 260, 52, 720, 186, { c: GOLD, t: '这孩子将来不得了！', s: 21 }), gb = gobletG(svg, 306, GY - 50 - 40, .6), lH = L(svg, 250, 210, '正在伤害他的', BADL, 18), dg = glow(svg, 330, GY - 110, 90, { a: .5, c0: '#a02030', c1: '#601020' });
    on(tl, pd, tE - .4, .5); kd.show(tl, tE - .3); on(tl, sc, tE - .3, .4); kd.breathe(tl, tE, tZ); kd.pose(tl, tE, 'carry', .5); ad.forEach((p, i) => { p.show(tl, tE - .2 + i * .1); p.breathe(tl, tE, tZ); });
    // 最后半句有点讽刺
    SHOW(tl, lI, t0 + .2);
    // 正因为他读得投入、背得很好
    SHOW(tl, lR, tRe); kd.talk(tl, tRe, 2); kd.nod(tl, tRe + .3, 2, 5);
    // 大人就夸他：这孩子将来不得了
    ad.forEach((p, i) => { p.pose(tl, tPr + i * .1, 'open', .4); p.face(tl, tPr + i * .1, 'laugh'); SHOW(tl, cl[i], tPr + .2 + i * .15); }); POP(tl, bb, tGr); kd.face(tl, tGr + .3, 'grin');
    // 大人夸的，恰恰是正在伤害他的那样东西
    tl.to([...cl, bb], { opacity: 0, duration: .5 }, tHa - .4); popIn(tl, gb, tHa - .2, .5); gsap.set(gb.wine, { opacity: 1 }); on(tl, dg, tHa + .2, 1); SHOW(tl, lH, tHa + .3); ad.forEach(p => p.pose(tl, tHa, 'stand', .5));
  };

  // ── 《伤仲永》：左上书卷“王安石《伤仲永》”；五岁的方仲永写诗；乡里的人说“神童！”，请他父亲去做客，还送钱；
  //    父亲天天带着他四处拜访，书合上了（✗）；到了二十岁，他站在一群普通人中间，跟别人没有什么两样
  A.zhongyong23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tEs = OPT(AT, s, 'essay', t0 + 1), tBo = OPT(AT, s, 'boy', tEs + 1.4), tPo = OPT(AT, s, 'poem', tBo + 1.6), tPd = OPT(AT, s, 'prodigy', tPo + 1.4), tMo = OPT(AT, s, 'money', tPd + 3.6),
      tTo = OPT(AT, s, 'tour', tMo + 1.4), tNb = OPT(AT, s, 'nobook', tTo + 3), tTw = OPT(AT, s, 'twenty', tNb + 1.6), tOr = OPT(AT, s, 'ordinary', tTw + 1.2), tZ = tOr + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const sw = scrollT(svg, 150, 54, '王安石', { s: 20 }), se = scrollT(svg, 320, 54, '《伤仲永》', { s: 20 });
    const fa = person(svg, { x: 160, y: GY, h: 160, op: 0, beard: true }); fa.face(tl, 0, 'neutral', .01);
    const kd = person(svg, { x: 290, y: GY, h: 80, op: 0, kind: 'child', hair: true }); kd.face(tl, 0, 'content', .01); const ppr = scrollH2(kd.root, '诗'); kd.hold(ppr, 1, 0, 0);
    const lB = L(svg, 290, 410, '方仲永', LIGHT, 18), lP = L(svg, 290, 200, '五岁就会作诗', GOLD, 18);
    const vs = [person(svg, { x: 600, y: GY, h: 150, op: 0, beard: true, f: -1 }), person(svg, { x: 690, y: GY, h: 144, op: 0, dress: true, f: -1 })]; vs.forEach(p => p.face(tl, 0, 'wow', .01));
    const bb = bubble(svg, 650, 120, 120, 50, 620, 210, { c: GOLD, t: '神童！', s: 24 }), cs = [0, 1, 2].map(i => coinG(svg, 560 - i * 10, 280 + i * 8, 9));
    const hs = [820, 920].map(x => { const g = mk('g', { opacity: 0 }, svg); P(g, `M${x - 40},${GY} L${x - 40},${GY - 70} L${x},${GY - 110} L${x + 40},${GY - 70} L${x + 40},${GY}`, { c: WOOD, w: 2.6 }); return g; });
    const bk = openBookG(svg, 160, 150, .9), bx = at_(X(svg, 160, 166, 50), 160, 150), lNb = L(svg, 160, 214, '不让他好好读书', BADL, 18);
    const lTw = L(svg, 500, 60, '到了二十岁', LIGHT, 20), gr = person(svg, { x: 500, y: GY, h: 150, op: 0, hair: true }); gr.face(tl, 0, 'blank', .01);
    const ord = [380, 440, 560, 620].map((x, i) => { const p = person(svg, { x, y: GY, h: 140 + (i % 2) * 8, op: 0, hair: i % 2 === 0, beard: i === 3, f: i < 2 ? 1 : -1 }); p.face(tl, 0, 'neutral', .01); return p; }), lO = L(svg, 500, 410, '跟普通人没有什么两样', SOFT, 18);
    popIn(tl, sw, tE - .3, .45);
    // 写过一篇《伤仲永》
    popIn(tl, se, tEs, .45);
    // 有一个孩子叫方仲永
    kd.show(tl, tBo - .3); kd.breathe(tl, tBo, tTo); SHOW(tl, lB, tBo); fa.show(tl, tBo - .1); fa.breathe(tl, tBo, tTo);
    // 五岁时就会作诗
    on(tl, ppr, tPo - .1, .4); kd.pose(tl, tPo, 'carry', .5); SHOW(tl, lP, tPo + .1); sparkle(tl, svg, 320, GY - 70, tPo + .4, { r: 20, c: '#ffe9b0' });
    // 乡里的人都说他是神童，常常请他父亲到他家里去做客
    vs.forEach((p, i) => { p.show(tl, tPd - .3 + i * .15); p.breathe(tl, tPd, tTo); }); POP(tl, bb, tPd + .2); vs[0].pose(tl, tPd + .6, 'wave', .5);
    // 还送钱给他们
    tl.to(bb, { opacity: 0, duration: .4 }, tMo - .2); cs.forEach((c, i) => { tl.fromTo(c, { opacity: 0, x: 0 }, { opacity: 1, x: -340 + i * 16, y: -20 - i * 6, duration: .8, ease: 'power1.inOut', immediateRender: false }, tMo + i * .2); }); fa.face(tl, tMo + .8, 'grin'); vs[0].pose(tl, tMo, 'give', .5);
    // 父亲觉得这样很划算，天天带着他去四处拜访
    tl.to(cs, { opacity: 0, duration: .4 }, tTo - .2); hs.forEach((h, i) => on(tl, h, tTo - .2 + i * .1, .5)); vs.forEach(p => p.fade(tl, tTo, 0, .5)); tl.to([lB, lP], { opacity: 0, duration: .4 }, tTo);
    fa.walk(tl, tTo + .2, 760, 2.4, { ease: 'none' }); kd.walk(tl, tTo + .2, 860, 2.4, { ease: 'none' });
    // 却不让他好好读书
    popIn(tl, bk, tNb - .2, .45); POP(tl, bx, tNb + .2); SHOW(tl, lNb, tNb + .3);
    // 到了二十岁，他就跟普通人没有什么两样了
    tl.to([bk, bx, lNb, sw, se, ...hs], { opacity: 0, duration: .5 }, tTw - .3); fa.fade(tl, tTw - .3, 0, .5); kd.fade(tl, tTw - .3, 0, .5); tl.to(ppr, { opacity: 0, duration: .3 }, tTw - .3);
    SHOW(tl, lTw, tTw); gr.show(tl, tTw + .2); gr.breathe(tl, tTw + .5, tZ); ord.forEach((p, i) => { p.show(tl, tOr - .2 + i * .12); p.breathe(tl, tOr, tZ); }); SHOW(tl, lO, tOr + .3);
  };

  // ── 今天夸孩子什么：左边一个孩子抬头看大人的脸色说话，大人说“这个孩子将来有出息”；右边一个孩子跟同学换东西，
  //    拿小的换大的，大人说“真聪明”；最后中间一棵小苗，朝着那两句夸奖弯过去长
  A.praisetoday23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFa = OPT(AT, s, 'faces', t0 + 1), tP1 = OPT(AT, s, 'praise1', tFa + 2), tCa = OPT(AT, s, 'calc', tP1 + 2.4), tTr = OPT(AT, s, 'trade', tCa + 1), tP2 = OPT(AT, s, 'praise2', tTr + 2.4), tGr = OPT(AT, s, 'grow', tP2 + 2.4), tZ = tGr + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const dv = P(svg, `M500,40 L500,${GY + 20}`, { c: 'rgba(181,170,150,.3)', w: 1.4, op: 0 });
    const a1 = person(svg, { x: 120, y: GY, h: 160, op: 0, beard: true }), k1 = person(svg, { x: 230, y: GY, h: 84, op: 0, kind: 'child', hair: true, f: -1 }); a1.face(tl, 0, 'frown', .01); k1.face(tl, 0, 'neutral', .01);
    const lF = L(svg, 250, 410, '很会看大人脸色说话', LIGHT, 18), b1 = bubble(svg, 200, 70, 240, 50, 130, 196, { c: GOLD, t: '将来有出息', s: 22 });
    const k2 = person(svg, { x: 640, y: GY, h: 84, op: 0, kind: 'child', hair: true }), k3 = person(svg, { x: 740, y: GY, h: 80, op: 0, kind: 'child', dress: true, f: -1 }); k2.face(tl, 0, 'neutral', .01); k3.face(tl, 0, 'neutral', .01);
    const sm = mk('rect', { x: 0, y: 0, width: 12, height: 12, rx: 2, fill: 'rgba(159,198,232,.6)', stroke: '#9fc6e8', 'stroke-width': 1.6, opacity: 0 }, svg), bg = mk('rect', { x: 0, y: 0, width: 26, height: 22, rx: 3, fill: 'rgba(226,189,118,.6)', stroke: GOLD, 'stroke-width': 1.8, opacity: 0 }, svg);
    gsap.set(sm, { x: 664, y: GY - 50 }); gsap.set(bg, { x: 704, y: GY - 56 });
    const a2 = person(svg, { x: 880, y: GY, h: 156, op: 0, hair: true, f: -1 }); a2.face(tl, 0, 'smile', .01); const lC = L(svg, 690, 410, '很会算计，从来不吃亏', LIGHT, 18), b2 = bubble(svg, 820, 70, 150, 50, 870, 200, { c: GOLD, t: '真聪明', s: 22 });
    const sp = sprout(svg, 500, GY, 30, { op: 0 }), lG = L(svg, 500, 160, '夸什么，就往哪里长', GOLD, 20);
    on(tl, dv, tE - .4, .5); a1.show(tl, tE - .3); k1.show(tl, tE - .2); a1.breathe(tl, tE, tZ); k1.breathe(tl, tE, tZ);
    // 一个孩子很会看大人脸色说话
    SHOW(tl, lF, tFa); k1.to(tl, tFa + .2, .5, { head: -18 }); k1.face(tl, tFa + .4, 'look'); k1.face(tl, tFa + 1, 'grin'); k1.talk(tl, tFa + 1, 1.4); a1.face(tl, tFa + 1.6, 'smile');
    // 大人夸他“这个孩子将来有出息”
    POP(tl, b1, tP1); a1.pose(tl, tP1, 'open', .4);
    // 一个孩子很会算计，跟同学换东西从来不吃亏
    k2.show(tl, tCa - .3); k3.show(tl, tCa - .2); a2.show(tl, tCa - .1); [k2, k3, a2].forEach(p => p.breathe(tl, tCa, tZ)); SHOW(tl, lC, tCa + .2); on(tl, [sm, bg], tTr - .2, .4); k2.pose(tl, tTr, 'give', .4); k3.pose(tl, tTr, 'give', .4);
    tl.to(sm, { x: 708, duration: .8, ease: 'power1.inOut' }, tTr + .4); tl.to(bg, { x: 652, duration: .8, ease: 'power1.inOut' }, tTr + .4); k2.face(tl, tTr + 1.2, 'grin'); k3.face(tl, tTr + 1.3, 'sad');
    // 大人夸他“真聪明”
    POP(tl, b2, tP2); a2.pose(tl, tP2, 'point', .4);
    // 我们夸孩子什么，孩子就会往哪里长
    tl.to(dv, { opacity: 0, duration: .4 }, tGr - .6); on(tl, sp, tGr - .4, .4); tl.fromTo(sp, { scale: .4, svgOrigin: `500 ${GY}` }, { scale: 3.2, rotation: 10, svgOrigin: `500 ${GY}`, duration: 2.4, ease: 'power1.out', immediateRender: false }, tGr - .2); SHOW(tl, lG, tGr + .2);
  };

  // ── 人是看外貌，耶和华是看内心；你要保守你的心：中间一个人，左边两个人看着他（看外貌：他身外一圈亮晶晶的虚线）；
  //    上面的光照到他心里（一颗心亮起来）；心外面围上一圈护着；最后从心里流出一道活水，旁边长出一棵树（一生的果效）
  A.heart23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOu = OPT(AT, s, 'outer', t0 + .8), tLo = OPT(AT, s, 'lord', tOu + 1.2), tPr = OPT(AT, s, 'prov', tLo + 1.6), tKe = OPT(AT, s, 'keep', tPr + .8), tSp = OPT(AT, s, 'spring', tKe + 2.4), tZ = tSp + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const me = person(svg, { x: 430, y: GY, h: 180, op: 0, hair: true }); me.face(tl, 0, 'content', .01);
    const os = [person(svg, { x: 140, y: GY, h: 150, op: 0, beard: true }), person(svg, { x: 230, y: GY, h: 140, op: 0, dress: true })]; os.forEach(p => p.face(tl, 0, 'look', .01));
    const out = mk('rect', { x: 370, y: GY - 196, width: 120, height: 200, rx: 50, fill: 'none', stroke: '#e8f0ff', 'stroke-width': 2, 'stroke-dasharray': '4 8', opacity: 0 }, svg), lO = L(svg, 185, 120, '人是看外貌', LIGHT, 20);
    const lt = LT(svg, 720, 70, 34, 12), ray = P(svg, `M700,96 L448,${GY - 118}`, { c: 'rgba(255,226,160,.6)', w: 3, op: 0 }), hg = heartG(svg, 436, GY - 120, 14, { c: HEARTC, fill: 'rgba(224,160,160,.35)' }), hl = glow(svg, 436, GY - 118, 40, { a: .9 });
    const lL = L(svg, 720, 150, '耶和华是看内心', GOLD, 20), ring = mk('circle', { cx: 436, cy: GY - 118, r: 30, fill: 'none', stroke: GOLD, 'stroke-width': 2.4, opacity: 0 }, svg), lK = L(svg, 720, 200, '保守你的心', GOLD, 20);
    const st = P(svg, `M446,${GY - 110} Q560,${GY - 60} 620,${GY - 6} L800,${GY - 4}`, { c: '#9fc6e8', w: 4, op: 0 }), tr = treeG(svg, 830, GY, 170); gsap.set(tr.shoots, { opacity: 0 }); const lS = L(svg, 650, 250, '一生的果效由心发出', GOLD, 20);
    me.show(tl, tE - .3); me.breathe(tl, tE, tZ);
    // 人是看外貌
    os.forEach((p, i) => { p.show(tl, tOu - .3 + i * .1); p.breathe(tl, tOu, tZ); }); on(tl, out, tOu, .6); SHOW(tl, lO, tOu + .1);
    // 耶和华是看内心
    on(tl, lt, tLo - .3, .8); on(tl, ray, tLo, .6); on(tl, hg, tLo + .3, .5); on(tl, hl, tLo + .4, .8); SHOW(tl, lL, tLo + .2); tl.to(out, { opacity: .25, duration: .6 }, tLo + .3);
    // 你要保守你的心，胜过保守一切
    tl.fromTo(ring, { opacity: 0, scale: 1.8, svgOrigin: `436 ${GY - 118}` }, { opacity: 1, scale: 1, svgOrigin: `436 ${GY - 118}`, duration: .6, immediateRender: false }, tKe); SHOW(tl, lK, tKe + .2); me.pose(tl, tKe + .1, 'stand', .5, CHEST);
    // 因为一生的果效是由心发出
    tl.fromTo(st, { opacity: 1, strokeDasharray: 500, strokeDashoffset: 500 }, { opacity: 1, strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut', immediateRender: false }, tSp); on(tl, tr.g, tSp + 1, .8); tr.fruits.forEach((f, i) => popIn(tl, f, tSp + 1.8 + i * .15, .35)); SHOW(tl, lS, tSp + .3);
  };

  // ════════ 收尾 ════════
  // ── 三句话：三块板（一、二、三）。一：一条河，大人把孩子往河里推；学费、大事、律法；一块“停”的牌子，“通向哪里？”
  //    二：一只精致的杯子（✓ 没有罪）里面是迷人的酒；文字、故事、艺术都可以用；要分辨；一个清醒的大人陪着孩子。
  //    三：奥古斯丁跪着，手边一只倒空了的杯子（喝得最起劲）；上面的光，“赦免”
  A.end23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tTh = OPT(AT, s, 'three', t0 + .8), tOn = OPT(AT, s, 'one', tTh + 1.4), tAd = OPT(AT, s, 'adults', tOn + 2), tFe = OPT(AT, s, 'fee', tAd + 1.4), tBi = OPT(AT, s, 'big', tFe + .8), tLa = OPT(AT, s, 'law', tBi + .8),
      tSt = OPT(AT, s, 'stop', tLa + 2), tWh = OPT(AT, s, 'where', tSt + 3), tCu = OPT(AT, s, 'cup', tWh + 1.4), tWi = OPT(AT, s, 'wine', tCu + 1.4), tUs = OPT(AT, s, 'use', tWi + 2), tTe = OPT(AT, s, 'tell', tUs + 1.4), tJu = OPT(AT, s, 'judge', tTe + 1.6),
      tAu = OPT(AT, s, 'aug', tJu + 1.6), tDr = OPT(AT, s, 'drank', tAu + 1.6), tRe = OPT(AT, s, 'recall', tDr + 2), tFo = OPT(AT, s, 'forgiven', tRe + 2), tZ = tFo + 8;
    const PX = [170, 500, 830], pans = PX.map(x => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 155, y: 34, width: 310, height: 372, rx: 10, fill: 'rgba(242,227,194,.035)', stroke: 'rgba(226,189,118,.4)', 'stroke-width': 1.6 }, g); return g; });
    const nums = PX.map((x, i) => { const g = G0(svg, x, 62); mk('circle', { cx: x, cy: 62, r: 18, fill: 'rgba(226,189,118,.18)', stroke: GOLD, 'stroke-width': 2 }, g); text(g, x, 70, '一二三'[i], { s: 20, c: GOLD }); return g; });
    const lT = L(svg, 500, 24, '第十六章 · 三句话', LIGHT, 18);
    // 一
    const rv = riverG(svg, 150, 312, 336, 2), bank = P(svg, 'M28,320 L150,320', { c: 'rgba(217,201,168,.5)', w: 2, op: 0 }), ad = person(svg, { x: 60, y: 320, h: 110, op: 0, beard: true }), kd = person(svg, { x: 118, y: 320, h: 60, op: 0, kind: 'child', hair: true }); ad.face(tl, 0, 'smile', .01); kd.face(tl, 0, 'worry', .01);
    const tg1 = [['学费', 230, 110], ['大事', 230, 150], ['律法', 230, 190]].map(([t, x, y]) => tagG(svg, x, y, t, BADL)), sg = signG(svg, 90, 120, '停', '#e07060', 24), q1 = at_(QM(svg, 90, 200, 44, GOLD), 90, 186);
    // 二
    const gb = gobletG(svg, 500, 250, .9), ok2 = at_(OK(svg, 570, 200, 34), 570, 186), lW = L(svg, 500, 120, '迷人的酒', WINEC, 18);
    const us = [['文字', 410, 330], ['故事', 500, 330], ['艺术', 590, 330]].map(([t, x, y]) => cardT(svg, x, y, t, LIGHT, 16)), mg = at_(QM(svg, 500, 170, 36, '#cfe3f0'), 500, 160);
    const sa = person(svg, { x: 610, y: 300, h: 70, op: 0, hair: true, f: -1 }), sk = person(svg, { x: 580, y: 300, h: 40, op: 0, kind: 'child', hair: true, f: -1 }); sa.face(tl, 0, 'content', .01); sk.face(tl, 0, 'neutral', .01); const sag = glow(svg, 610, 250, 30, { a: .6 });
    // 三
    const au = person(svg, { x: 800, y: 370, h: 140, op: 0, hair: true, beard: true }); au.face(tl, 0, 'sad', .01); const eg = gobletG(svg, 890, 330, .45, { plain: true, c: '#d9b0c0' }), lt = LT(svg, 830, 120, 30, 12), sl = sealG(svg, 830, 190, '赦免', .8, GOLD);
    const lD = L(svg, 830, 400, '喝得最起劲', WINEC, 16);
    // 第十六章读完了
    SHOW(tl, lT, tE); pans.forEach((p, i) => on(tl, p, tE + .1 + i * .1, .5));
    // 我想把它说成三句话
    nums.forEach((n, i) => popIn(tl, n, tTh + i * .2, .4));
    // 第一句：把孩子丢进洪流的，常常是最爱他们的大人
    on(tl, [rv.g, bank], tOn, .5); rv.flow(tl, tOn, tWh + 2); ad.show(tl, tOn + .2); kd.show(tl, tOn + .3); ad.breathe(tl, tOn, tZ); kd.breathe(tl, tOn, tZ); ad.pose(tl, tAd, 'give', .5); kd.to(tl, tAd + .3, .7, { x: 214, y: 352 }); kd.face(tl, tAd + .5, 'cry');
    // 交了学费，成了大事，还有国家的律法撑腰
    popIn(tl, tg1[0], tFe, .4); popIn(tl, tg1[1], tBi, .4); popIn(tl, tg1[2], tLa, .4);
    // 越是大家都看重的路，越要停下来问一问，它通向哪里？
    popIn(tl, sg, tSt + .8, .45); POP(tl, q1, tWh);
    // 有罪的不是精致的杯子，是杯子里迷人的酒
    popIn(tl, gb, tCu - .2, .5); POP(tl, ok2, tCu + .3); tl.fromTo(gb.wine, { opacity: 1, scaleY: 0, svgOrigin: gb.bot }, { opacity: 1, scaleY: 1, svgOrigin: gb.bot, duration: 1, immediateRender: false }, tWi - .1); SHOW(tl, lW, tWi + .1);
    // 文字、故事、艺术都可以拿来用
    us.forEach((u, i) => popIn(tl, u, tUs - 1.4 + i * .7, .4));
    // 可是要分辨里面盛的是什么
    POP(tl, mg, tTe);
    // 孩子需要一个清醒的大人
    tl.to(us, { opacity: .3, duration: .4 }, tJu - .2); sa.show(tl, tJu); sk.show(tl, tJu + .1); on(tl, sag, tJu + .3, .6);
    // 奥古斯丁不只怪老师，也承认自己喝得最起劲
    au.show(tl, tAu); au.breathe(tl, tAu, tZ); au.pose(tl, tAu + .2, 'kneel', .6); popIn(tl, eg, tDr, .45); SHOW(tl, lD, tDr + .2); au.pose(tl, tDr + .4, 'kneel', .4, CHEST);
    // 他能毫无顾虑地回想过去，是因为在神面前，他已经被赦免了
    on(tl, lt, tRe, .8); au.to(tl, tRe + .3, .6, { head: -12 }); tl.fromTo(sl, { opacity: 0, scale: 2, svgOrigin: '830 190' }, { opacity: 1, scale: 1, svgOrigin: '830 190', duration: .45, ease: 'power3.in', immediateRender: false }, tFo); au.face(tl, tFo + .3, 'content');
  };

  // ── 留一个问题：一个人站着想；头上一个“？”；他身边冒出一张“有出息”的牌子，牌子后面一条小路往远离光的那边去
  A.ask23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMe = OPT(AT, s, 'me', t0 + 1.2), tPr = OPT(AT, s, 'praise', tMe + 1.4), tAw = OPT(AT, s, 'away', tPr + 2.4), tZ = tAw + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = LT(svg, 160, 90, 36, 12), me = person(svg, { x: 420, y: GY, h: 170, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const qm = at_(QM(svg, 470, 170, 60, GOLD), 470, 150), tg = tagG(svg, 600, 170, '有出息', GOLD);
    const road = P(svg, `M470,${GY - 2} Q680,${GY - 30} 940,${GY - 120}`, { c: SAND, w: 3, op: 0 }), dk = (() => { const df = mk('defs', {}, svg), gr = mk('radialGradient', { id: 'askdk25' }, df); [[0, .75], [55, .55], [100, 0]].forEach(([o, a]) => mk('stop', { offset: o + '%', 'stop-color': '#03040a', 'stop-opacity': a }, gr)); return mk('ellipse', { cx: 860, cy: 220, rx: 230, ry: 210, fill: 'url(#askdk25)', opacity: 0 }, svg); })(), lA = L(svg, 760, 120, '带离神？', SOFT, 22);
    on(tl, lt, tE - .3, .8); me.show(tl, tE - .3); me.breathe(tl, tE, tZ);
    // 最后还是留一个问题
    POP(tl, qm, t0 + .2);
    // 是我自己在想的
    me.pose(tl, tMe, 'think', .5); me.face(tl, tMe + .2, 'look');
    // 别人夸我“有出息”的那些地方
    popIn(tl, tg, tPr, .45); [0, 1, 2].forEach(i => sparkle(tl, svg, 560 + i * 50, 140 + (i % 2) * 40, tPr + .3 + i * .25, { r: 16, c: '#ffe9b0' }));
    // 有没有哪一样，其实是在把我带离神？
    on(tl, dk, tAw - .2, .8); tl.fromTo(road, { opacity: 1, strokeDasharray: 520, strokeDashoffset: 520 }, { opacity: 1, strokeDashoffset: 0, duration: 1.4, ease: 'power1.inOut', immediateRender: false }, tAw); tl.to(tg, { x: 200, y: 120, duration: 1.6, ease: 'power1.inOut' }, tAw + .3);
    SHOW(tl, lA, tAw + .6); me.turn(tl, tAw + 1.4, -1); me.to(tl, tAw + 1.6, .6, { head: -10 });
  };

  // ── 下一讲（第十七章）：左上书卷“第十七章”；一个少年站在台上念一卷“发怒的话”（不画女神）；台下满堂喝采；
  //    然后喝采声化成一团团云烟散掉；少年转身望向光：这一切不是云烟吗？
  A.next23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCo = OPT(AT, s, 'contest', t0 + 2), tAn = OPT(AT, s, 'angry', tCo + 2), tBe = OPT(AT, s, 'best', tAn + 2.4), tSm = OPT(AT, s, 'smoke', tBe + 3), tZ = tSm + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const sc = scrollT(svg, 150, 60, '第十七章', { s: 20 }), lC = L(svg, 360, 60, '一次作文比赛', LIGHT, 20), pd = podiumG(svg, 260, 440, GY - 60, GY);
    const yg = person(svg, { x: 350, y: GY - 60, h: 120, op: 0, kind: 'child', hair: true }); yg.face(tl, 0, 'neutral', .01); const pp = scrollH2(yg.root); yg.hold(pp, 1, 0, 0);
    const ang = cardT(svg, 350, 130, '发怒的话', '#e07060', 22), cr = crowdG(svg, 560, 940, 340, 7), cl = [[600, 200], [700, 170], [800, 196], [900, 172]].map(([x, y]) => L(svg, x, y, '好！', GOLD, 22));
    const lB = L(svg, 750, 120, '写得最好，满堂喝采', GOLD, 20), cds = [0, 1, 2, 3].map(i => cloudG(svg, 600 + i * 100, 180 + (i % 2) * 30, .9, 'rgba(160,164,180,.45)'));
    const lt = LT(svg, 860, 70, 32, 12), lS = L(svg, 650, 250, '这一切不是云烟吗？', LIGHT, 22);
    popIn(tl, sc, tE - .3, .45); on(tl, pd, tE - .2, .5); yg.show(tl, tE - .1); yg.breathe(tl, tE, tZ);
    // 奥古斯丁会讲到一次作文比赛
    SHOW(tl, lC, tCo);
    // 老师叫他替一位女神写一篇发怒的话
    popIn(tl, ang, tAn, .45); on(tl, pp, tAn + .2, .4); yg.pose(tl, tAn + .2, 'carry', .5); yg.talk(tl, tAn + .6, 2); yg.face(tl, tAn + .6, 'angry');
    // 他写得最好，满堂喝采
    on(tl, cr, tBe - .2, .5); cl.forEach((c, i) => SHOW(tl, c, tBe + .3 + i * .2)); SHOW(tl, lB, tBe + .2); yg.face(tl, tBe + .6, 'grin');
    // 可是他回头问神：“这一切不是云烟吗？”
    tl.to([...cl, lB, ang, cr], { opacity: 0, duration: 1.2 }, tSm); cds.forEach((c, i) => { tl.fromTo(c, { opacity: 0, y: 0 }, { opacity: 1, y: -30, duration: 1.2, immediateRender: false }, tSm + i * .15); tl.to(c, { opacity: 0, y: -80, duration: 1.6 }, tSm + 2 + i * .15); });
    on(tl, lt, tSm + .4, .8); yg.turn(tl, tSm + .6, 1); yg.to(tl, tSm + .8, .6, { head: -14 }); yg.face(tl, tSm + .9, 'sad'); SHOW(tl, lS, tSm + 1);
  };
})();
