// 第六讲（卷一第五章上 · 你对我算什么）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13/16/17/20/21/22.js（FIG13H … FIG22H）和 fig7.js（FIG7H）的画法；
// 挂到 window.ANIMS 上，场景表 self8_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊：只画成光（glow）。
// 比方里指神的那一位（妈妈的怀抱、国王、医生、商场里喊孩子的妈妈、孤儿面前的那一位、牧人、过马路时的爸爸）也只画成光；
// 五旬节的圣灵画成从上头来的光和门徒头上的小火焰；比方里的阳光也是光。
// 例子都是真实的事（圣经、奥古斯丁的生平、日常生活），不用神话。字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面。
(function () {
  // 注意：时刻的名字不能用 lec.js 认得的条目类型（q、t、v、pic、pics、think、stars、tri、fig、ill、n、k、art、rows、cols、pdx、run、light……）
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, baby, ground, glow, POP, UNPOP, sparkle, hearts, rgba, base, OPT, desk, chair, house, zzz } = window.FIG;
  const { fadeOut, heartG, crown } = window.FIG13H;
  const { tEnter, P, on, bedG, crowdG, sofaG, heartEmpty, heartGold } = window.FIG16H;
  const { purseG, coinG, clockG, held, popIn, sackG, calendarG, cloudG, scrollG, podiumG, openBookG } = window.FIG17H;
  const { L, tvG, phoneH, wallsG, ringG, bookH, COOL, LIGHT, SOFT, WOOD, STONE } = window.FIG20H;
  const { pillG } = window.FIG21H;
  const { cupH } = window.FIG22H;
  const { drawOn, bub, arcs, send, qm, xx, sheepG, starsG, twinkle, paperG, jagP, glowW, pulse } = window.FIG7H;
  const A = window.ANIMS;

  // 心形（中心 (x, y)，大小 s：上面两瓣到 y - 1.3s，底尖在 y + .9s）
  const heartD = (x, y, s) => `M${x},${y + s * .9} C${x - s * 1.7},${y - s * .1} ${x - s * .95},${y - s * 1.3} ${x},${y - s * .42} C${x + s * .95},${y - s * 1.3} ${x + s * 1.7},${y - s * .1} ${x},${y + s * .9} Z`;
  let CID = 0;
  const clipD = (svg, d) => { const id = 'c8_' + (svg._uid || 0) + '_' + (++CID), cp = mk('clipPath', { id }, svg.querySelector('defs')); mk('path', { d }, cp); return id; };
  const noteG = (svg, x, y, c = '#f3d38c') => { const g = mk('g', { opacity: 0 }, svg); text(g, x, y, '♪', { s: 28, c }); g._o = `${x} ${y}`; return g; };
  // 左右轻轻摇（抱着孩子哄）
  const sway = (tl, q, t0, t1, a = 5, p = .55) => { let i = 0; for (let t = t0; t < t1 - .3; t += p, i++) q.to(tl, t, p, { lean: i % 2 ? -a : a }, 'sine.inOut'); q.to(tl, Math.max(t0, t1 - .2), .3, { lean: 0 }); };
  // 一颗颗小珍珠（白色小圆、淡淡一圈光）
  const pearlG = (par, x, y, r = 6) => { const g = mk('g', { opacity: 0 }, par); mk('circle', { cx: x, cy: y, r: r * 1.6, fill: 'rgba(255,246,220,.06)' }, g); mk('circle', { cx: x, cy: y, r, fill: '#f6efe0', stroke: '#fff8e6', 'stroke-width': 1.2 }, g); mk('circle', { cx: x - r * .35, cy: y - r * .35, r: r * .3, fill: '#ffffff' }, g); g._o = `${x} ${y}`; return g; };

  // ════════ 哄小婴儿睡觉：一到妈妈怀里就睡着了 ════════
  // ── 一个大人抱着婴儿摇、唱（音符），婴儿哭个不停；旁边一团光（比方里妈妈的怀抱）；大人把孩子送到光里——
  //    闻到那个味道（几缕淡淡的线），哭声小了，睡着了（zzz），光一呼一吸；“不是因为怀抱有多软”（软枕头打个叉）；心
  A.cradle8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRo = OPT(AT, s, 'rock', t0 + 2.3), tSi = OPT(AT, s, 'sing', tRo + 1.2), tCr = OPT(AT, s, 'cry', tSi + 1.8), tMo = OPT(AT, s, 'mom', tCr + 1.2),
      tSm = OPT(AT, s, 'smell', tMo + 2), tSl = OPT(AT, s, 'sleep', tSm + 2.4), tSo = OPT(AT, s, 'soft', tSl + 2.2), tKn = OPT(AT, s, 'know', tSo + 2.4), END = tKn + 4;
    ground(svg, 60, 940, GY, { a: .3 });
    const au = person(svg, { x: 290, y: GY, h: 172, op: 0 }); au.pose(tl, 0, 'cradle', .01); au.face(tl, 0, 'worry', .01);
    const bb = baby(au.root, { r: 13, face: 'cry' }); au.hold(bb, 'e1', 0, -11, 0, 1);
    const lt = glowW(svg, 790, 196, 72, { a: .92, rays: 10 });
    const nts = [[350, 136], [390, 112], [430, 128]].map(([x, y]) => noteG(svg, x, y));
    const cr = arcs(svg, 336, 190, 1, 3, 9, '#e8a0a0', -30);
    const sm = [0, 1, 2].map(i => P(svg, `M${770 - i * 8},${244 - i * 14} q-10,-8 -20,-4 q-10,4 -20,-4`, { c: 'rgba(255,226,160,.55)', w: 1.8, op: 0 }));
    const pil = mk('g', { opacity: 0 }, svg); mk('rect', { x: 870, y: 36, width: 84, height: 44, rx: 18, fill: 'rgba(242,227,194,.12)', stroke: '#d9c9a8', 'stroke-width': 2.2 }, pil); P(pil, 'M888,54 q24,8 48,0', { c: 'rgba(217,201,168,.6)', w: 1.6 }); pil._o = '912 58';
    const pX = xx(svg, 912, 58, 58);
    au.show(tl, tE - .2); au.breathe(tl, tE, END); on(tl, lt, tE - .3, .8);
    bb.flail(tl, tE + .2, Math.max(1, tMo + 1.5 - tE), .7); bb.tears(tl, Math.max(tE + .3, tCr - .3), Math.max(.8, tMo + 1.4 - tCr)); send(tl, cr, tE + .3, Math.max(2, Math.round((tMo - tE - .2) / .7)), .7);
    sway(tl, au, tRo, tMo);
    nts.forEach((g, i) => { popIn(tl, g, tSi + i * .45); tl.to(g, { y: -26, opacity: 0, duration: 1.2 }, tSi + i * .45 + .6); }); au.talk(tl, tSi, 1.8);
    au.face(tl, tCr, 'tired');
    au.walk(tl, tMo + .2, 600, 1.3, { stride: 46 });
    const tH = tMo + 1.6, e1 = au.elbowAt(1), w1 = au.handAt(1);   // 走到光跟前时，孩子在小臂上的位置
    const fb = baby(svg, { x: e1[0], y: e1[1] - 11, r: 13, rot: Math.atan2(w1[1] - e1[1], w1[0] - e1[0]) * 180 / Math.PI, face: 'cry', op: 0 });
    const cr2 = arcs(svg, 744, 186, -1, 2, 8, '#e8a0a0', 30); send(tl, cr2, tH + .5, Math.max(1, Math.round((tSm + .4 - tH - .5) / .7)), .7);
    tl.to(bb.outer, { opacity: 0, duration: .4 }, tH); fb.show(tl, tH, .4); fb.flail(tl, tH, 1.2, .5); fb.to(tl, tH + .2, 1.1, { x: 756, y: 210, rot: 18 }); tl.to(lt.W, { x: -16, y: 6, duration: 1.1, ease: 'sine.inOut' }, tH + .2);
    au.pose(tl, tH + .2, 'relax', .5); au.walk(tl, tH + .8, 470, 1.1, { stride: 46 }); au.face(tl, tH + .9, 'content');
    sm.forEach((p, i) => { drawOn(tl, p, tSm + i * .25, .7); tl.to(p, { opacity: 0, duration: .6 }, tSm + 1.8 + i * .2); });
    fb.face(tl, tSm + .5, 'content'); fb.face(tl, tSl + .2, 'sleep'); zzz(tl, svg, 784, 160, tSl + .5, Math.max(2, END - tSl - .8), { s: 26 });
    pulse(tl, lt, tSl + .2, 1.06, Math.max(1, Math.round((END - tSl) / 1.8)), .9);
    popIn(tl, pil, tSo + .1); popIn(tl, pX, tSo + 1.1); fadeOut(tl, [pil, pX], tKn - .1, .4);
    hearts(tl, svg, 756, 150, tKn + .3, 3);
  };

  // ════════ 奥古斯丁试过很多张床 ════════
  // ── 夜里五张床：名声（王冠）、学问（一摞书）、情人（心）、朋友（两个人）、哲学（卷轴）；说到哪张，他就躺上哪张，翻来覆去；
  //    “哪一张都睡不着”：五张床上头都打个叉，他睁着眼
  A.beds8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 306, tE = tEnter(AT, s);
    const t0 = AT(s.at), tw = (s.tws || []).map(AT), T = i => tw[i] ?? t0 + 2.4 + i * 1.3, tNo = OPT(AT, s, 'none', T(4) + 1.4), END = tNo + 4;
    const X0 = [110, 300, 490, 680, 870], NM = ['名声', '学问', '情人', '朋友', '哲学'], IY = GY - 118;
    const st = starsG(svg, 18, 30, 970, 10, 84, 5), moon = mk('path', { d: 'M486,22 a22,22 0 1 0 16,36 a17,17 0 1 1 -16,-36 Z', fill: 'rgba(240,230,190,.3)', stroke: '#efe3b8', 'stroke-width': 1.8, opacity: 0 }, svg);
    ground(svg, 20, 980, GY, { a: .28 });
    const beds = X0.map(x => bedG(svg, x - 78, x + 78, GY - 44, GY));
    const books = mk('g', { opacity: 0 }, svg); [[-24, 0, 48], [-20, -12, 44], [-26, -24, 52]].forEach(([dx, dy, w], i) => mk('rect', { x: X0[1] + dx, y: IY + dy, width: w, height: 11, rx: 2, fill: ['rgba(159,198,232,.25)', 'rgba(232,194,122,.25)', 'rgba(159,211,154,.25)'][i], stroke: ['#9fc6e8', '#e8c27a', '#9fd39a'][i], 'stroke-width': 1.8 }, books)); books._o = `${X0[1]} ${IY}`;
    const lov = heartG(svg, X0[2], IY - 4, 15, { fill: 'rgba(224,120,140,.35)', c: '#e89aaa' }); lov._o = `${X0[2]} ${IY - 4}`;
    const fr = mk('g', { opacity: 0 }, svg); [-15, 15].forEach(dx => { mk('circle', { cx: X0[3] + dx, cy: IY - 14, r: 8, fill: 'rgba(8,8,12,.6)', stroke: SOFT, 'stroke-width': 2 }, fr); P(fr, `M${X0[3] + dx - 14},${IY + 10} Q${X0[3] + dx},${IY - 8} ${X0[3] + dx + 14},${IY + 10}`, { c: SOFT, w: 2 }); }); fr._o = `${X0[3]} ${IY}`;
    const sc = scrollG(svg, X0[4], IY - 4, 58, 36); sc._o = `${X0[4]} ${IY - 4}`;
    const ic = [crown(svg, X0[0], IY + 12, .85), books, lov, fr, sc];
    const lb = X0.map((x, i) => L(svg, x, GY + 32, NM[i], SOFT, 22));
    const sl = X0.map(x => { const q = person(svg, { x: x - 4, y: GY - 46, h: 118, op: 0 }); q.pose(tl, 0, 'lie', .01); q.face(tl, 0, 'tired', .01); return q; });
    const xs = X0.map(x => xx(svg, x, IY - 8, 34));
    on(tl, [st, moon], tE - .3, .8); twinkle(tl, st, tE + .4, END); on(tl, beds, tE - .2, .6);
    X0.forEach((x, i) => { const ti = T(i), tn = i < 4 ? T(i + 1) : tNo;
      popIn(tl, ic[i], ti - .1); SHOW(tl, lb[i], ti);
      sl[i].show(tl, ti - .2, .4); sl[i].breathe(tl, ti, END); sl[i].shakeBody(tl, ti + .3, Math.max(.6, tn - ti - .5), .5, 3);
      if (i < 4) { sl[i].fade(tl, tn - .25, 0, .35); tl.to(beds[i], { opacity: .55, duration: .4 }, tn - .2); } });
    xs.forEach((g, i) => popIn(tl, g, tNo + .1 + i * .18)); sl[4].face(tl, tNo + .1, 'blank'); sl[4].sweat(tl, tNo + .5);
  };

  // ════════ 五旬节：门徒被圣灵充满，旁边的人以为他们喝醉了 ════════
  // ── 一间屋子里五个门徒；上头来了光（圣灵只画成光），一道道细光落到每人头上，头上一朵小火焰；门徒举手、高声说话；
  //    屋外两个人指着笑：“喝醉了吧！”
  A.pentecost8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 318, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFi = OPT(AT, s, 'filled', t0 + 1), tDr = OPT(AT, s, 'drunk', tFi + 2), END = tDr + 5;
    ground(svg, 20, 980, GY, { a: .3 });
    const hs = house(svg, 400, GY, 480, 168, { op: 0, rh: 56 });
    const lt = glowW(svg, 400, 36, 50, { a: .95, rays: 12 });
    const XS = [220, 310, 400, 490, 580], HS = [140, 148, 136, 150, 142];
    const ds = XS.map((x, i) => { const q = person(svg, { x, y: GY, h: HS[i], op: 0, f: i < 2 ? 1 : -1 }); q.face(tl, 0, 'content', .01); q.pose(tl, 0, 'pray', .01); return q; });   // 都聚集在一处祷告
    const fl = XS.map((x, i) => { const g = mk('g', { opacity: 0 }, svg), y = GY - HS[i] - 20; glow(g, x, y, 15, { a: .9, op: 1 });
      mk('path', { d: `M${x},${y - 13} C${x + 8},${y - 4} ${x + 7},${y + 6} ${x},${y + 8} C${x - 7},${y + 6} ${x - 8},${y - 4} ${x},${y - 13} Z`, fill: 'rgba(255,214,130,.55)', stroke: '#f3d38c', 'stroke-width': 1.6 }, g); g._o = `${x} ${y}`; return g; });
    const rays = XS.map((x, i) => P(svg, `M400,56 L${x},${GY - HS[i] - 36}`, { c: 'rgba(255,226,160,.45)', w: 1.6, dash: '3 6', op: 0 }));
    const by = [[790, 150, {}], [880, 158, { beard: true }]].map(([x, h, o]) => { const q = person(svg, { x, y: GY, h, op: 0, f: -1, ...o }); q.face(tl, 0, 'neutral', .01); return q; });
    const db = bub(svg, 840, 64, 170, 800, GY - 166, '喝醉了吧！', { s: 24, c: '#e8a0a0' });
    on(tl, hs.g, tE - .3, .7); ds.forEach((q, i) => { q.show(tl, tE - .2 + i * .08); q.breathe(tl, tE, END); });
    by.forEach((q, i) => { q.show(tl, tE + i * .1); q.breathe(tl, tE, END); });
    on(tl, lt, tFi - .4, .7); rays.forEach((p, i) => drawOn(tl, p, tFi - .1 + i * .08, .6)); fl.forEach((g, i) => popIn(tl, g, tFi + .4 + i * .1));
    ds.forEach((q, i) => { q.pose(tl, tFi + .5 + i * .06, 'up', .5); q.face(tl, tFi + .5, 'happy'); q.talk(tl, tFi + .7 + i * .1, Math.max(1.6, END - tFi - 1.2)); });
    fadeOut(tl, rays, tFi + 1.6, .6);
    by[0].face(tl, tDr + .2, 'laugh'); by[0].pose(tl, tDr + .3, 'point', .4); by[1].face(tl, tDr + .4, 'grin'); by[1].shakeBody(tl, tDr + .6, 1.2, .3); POP(tl, db, tDr + .6);
  };

  // ════════ 心里空，灌点东西进去，暂时满一下 ════════
  // ── 一个人指着自己旁边一颗空空的心（虚线）；酒瓶倒过来往里灌，心满了——一会儿又漏空了；
  //    “我要的那种满”：上头来了光，一道光落进心里，金色慢慢涨满，不再漏；他张开手
  A.fill8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 318, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPo = OPT(AT, s, 'pour', t0 + 4), tBr = OPT(AT, s, 'brief', tPo + 2.5), tYo = OPT(AT, s, 'you', tBr + 2.6), tHe = OPT(AT, s, 'heart', tYo + 1.6), END = tHe + 5;
    ground(svg, 60, 940, GY, { a: .3 });
    const me = person(svg, { x: 310, y: GY, h: 170, op: 0 }); me.face(tl, 0, 'sad', .01);
    const HX = 560, HY = 176, HS = 70, hd = heartD(HX, HY, HS), cid = clipD(svg, hd);
    const hOut = mk('path', { d: hd, fill: 'rgba(242,227,194,.04)', stroke: '#c8c0b0', 'stroke-width': 2.6, 'stroke-dasharray': '7 7', opacity: 0 }, svg);
    const liq = mk('g', { 'clip-path': `url(#${cid})` }, svg);
    const wine = mk('rect', { x: HX - 130, y: HY + 64, width: 260, height: 0, fill: 'rgba(160,50,70,.55)' }, liq), gold = mk('rect', { x: HX - 130, y: HY + 64, width: 260, height: 0, fill: rgba(GOLD, .5) }, liq);
    const hRim = mk('path', { d: hd, fill: 'none', stroke: '#f3d38c', 'stroke-width': 3, opacity: 0 }, svg);
    const BX = 720, BY = 96, bt = mk('g', { opacity: 0 }, svg);
    mk('path', { d: `M${BX - 6},${BY - 46} L${BX + 6},${BY - 46} L${BX + 6},${BY - 30} Q${BX + 16},${BY - 22} ${BX + 16},${BY - 6} L${BX + 16},${BY + 40} Q${BX + 16},${BY + 46} ${BX + 10},${BY + 46} L${BX - 10},${BY + 46} Q${BX - 16},${BY + 46} ${BX - 16},${BY + 40} L${BX - 16},${BY - 6} Q${BX - 16},${BY - 22} ${BX - 6},${BY - 30} Z`, fill: 'rgba(160,50,70,.3)', stroke: '#d7a0a8', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, bt);
    const stream = P(svg, `M${BX - 44},${BY + 14} Q${BX - 100},${BY + 22} ${HX + 26},${HY - 34}`, { c: 'rgba(200,80,100,.75)', w: 3, op: 0 });
    const lt = glowW(svg, HX, 38, 42, { a: .95, rays: 10 }), beam = P(svg, `M${HX},58 L${HX},${HY - 26}`, { c: 'rgba(255,226,160,.7)', w: 2.6, op: 0 });
    me.show(tl, tE - .2); me.breathe(tl, tE, END); on(tl, hOut, tE - .2, .6);
    me.pose(tl, t0 + .5, 'point', .5);
    on(tl, bt, tPo - .5, .4); tl.to(bt, { rotation: -112, svgOrigin: `${BX} ${BY}`, duration: .7, ease: 'power2.inOut' }, tPo - .1);
    drawOn(tl, stream, tPo + .5, .4); tl.to(wine, { attr: { y: HY - 62, height: 126 }, duration: 1.4, ease: 'power1.out' }, tPo + .7);
    fadeOut(tl, stream, tPo + 2, .3); tl.to(bt, { rotation: 0, svgOrigin: `${BX} ${BY}`, duration: .6 }, tPo + 2); me.face(tl, tPo + 1.4, 'happy'); me.pose(tl, tPo + 1.4, 'relax', .5);
    tl.to(wine, { attr: { y: HY + 64, height: 0 }, duration: 1.3, ease: 'power2.in' }, Math.max(tBr + .6, tPo + 2.4)); me.face(tl, Math.max(tBr + 1.4, tPo + 3), 'sad'); fadeOut(tl, bt, Math.max(tBr + 1.2, tPo + 2.8), .5);
    on(tl, lt, tYo - .3, .8); drawOn(tl, beam, tHe - .1, .5); tl.to(gold, { attr: { y: HY - 96, height: 160 }, duration: 1.6, ease: 'power1.out' }, tHe + .2);
    on(tl, hRim, tHe + .8, .6); fadeOut(tl, hOut, tHe + .8, .4); sparkle(tl, svg, HX, HY - 10, tHe + 1.6, { r: 40 }); me.face(tl, tHe + 1, 'happy'); me.pose(tl, tHe + 1, 'open', .6);
    pulse(tl, lt, tHe + 1.8, 1.08, 2, .6);
  };

  // ════════ 忘掉烦恼：刷手机、追剧、喝一杯、睡一觉，醒来烦恼还在 ════════
  // ── 沙发上一个人，头上一朵乌云（乱线）；刷手机、电视亮了、端起杯子、躺下睡（被子把乌云盖住）；醒过来，被子滑下去，乌云原样在那儿；
  //    “不是把烦恼盖起来”（盖住的样子打个叉）；“一样更大的东西进来”：光从右边进来，越来越大，乌云被挤得小小的
  A.worry8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 326, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPh = OPT(AT, s, 'phone', t0 + 6), tDa = OPT(AT, s, 'drama', tPh + .9), tDr = OPT(AT, s, 'drink', tDa + .8), tSl = OPT(AT, s, 'sleep', tDr + .8), tWa = OPT(AT, s, 'wake', tSl + 1),
      tSt = OPT(AT, s, 'still', tWa + 1.2), tCo = OPT(AT, s, 'cover', tSt + 4.6), tBi = OPT(AT, s, 'bigger', tCo + 2), tSm = OPT(AT, s, 'small', tBi + 2), END = tSm + 3;
    ground(svg, 40, 960, GY, { a: .3 });
    const me = person(svg, { x: 360, y: GY, h: 168, op: 0 }); me.pose(tl, 0, 'sit', .01); me.face(tl, 0, 'worry', .01);
    const so = sofaG(svg, 270, 470, GY - me.SH, GY);
    const cl = cloudG(svg, 370, 92, 1.3, 'rgba(60,64,80,.7)'); P(cl, 'M340,92 l10,-10 l8,14 l10,-14 l8,14 l10,-12 l8,10', { c: '#c3c8d6', w: 2 }); cl._o = '370 92';
    const cv = mk('path', { d: 'M310,108 Q300,60 330,52 Q370,40 410,52 Q442,62 432,108 Z', fill: 'rgba(120,130,170,.55)', stroke: '#9fb0d4', 'stroke-width': 2.2, opacity: 0 }, svg);
    const cvX = xx(svg, 370, 80, 70);
    const TVY = GY - 86, tv = tvG(svg, 760, TVY, 200, 128); const show = [0, 1].map(i => { const q = mk('g', {}, tv.scr); mk('circle', { cx: 730 + i * 60, cy: TVY - 22, r: 8, fill: 'none', stroke: '#cfe0ff', 'stroke-width': 2 }, q); P(q, `M${730 + i * 60},${TVY - 14} L${730 + i * 60},${TVY + 16} M${718 + i * 60},${TVY - 2} L${742 + i * 60},${TVY - 2}`, { c: '#cfe0ff', w: 2 }); return q; });
    gsap.set(show, { opacity: 0 });
    const ph = phoneH(me.root); me.hold(ph, 1, 6, -4); const cup = cupH(me.root); me.hold(cup, 2, 4, -2);
    const lt = glowW(svg, 980, 170, 46, { a: .95, rays: 10 });
    me.show(tl, tE - .2); me.breathe(tl, tE, END); on(tl, so, tE - .3, .6); on(tl, cl, tE, .7); on(tl, tv.g, tE, .6);
    tl.to(cl, { y: -6, duration: 1.2, yoyo: true, repeat: Math.max(1, Math.round((tPh - tE) / 1.2)) | 1, ease: 'sine.inOut' }, tE + .5);
    on(tl, ph, tPh - .2, .3); me.pose(tl, tPh - .3, 'sit', .4, { a1: 70, e1: 70, head: 16 }); tl.to(ph._lit || ph, { opacity: 1, duration: .2 }, tPh); tl.to(cl, { opacity: .55, duration: .4 }, tPh + .2);
    tl.to(tv.lit, { opacity: 1, duration: .3 }, tDa); show.forEach((q, i) => tl.to(q, { opacity: 1, duration: .3 }, tDa + .1 + i * .1)); show.forEach((q, i) => tl.to(q, { x: i ? -14 : 14, duration: .5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tDa + .4)); me.to(tl, tDa, .4, { head: 0 });
    on(tl, cup, tDr - .2, .3); me.pose(tl, tDr, 'sit', .4, { a1: 70, e1: 70, a2: 40, e2: 140, head: -6 });
    fadeOut(tl, [ph, cup], tSl - .2, .3); tl.to(tv.lit, { opacity: 0, duration: .3 }, tSl - .2); tl.to(show, { opacity: 0, duration: .3 }, tSl - .2);
    me.pose(tl, tSl, 'lie', .6); me.to(tl, tSl, .6, { x: 400, y: GY - me.SH - 4 }); me.face(tl, tSl + .3, 'sleep'); zzz(tl, svg, 300, 200, tSl + .5, Math.max(1, tWa - tSl - .4), { s: 22 });
    on(tl, cv, tSl + .2, .5); tl.to(cl, { opacity: .3, duration: .4 }, tSl + .2);
    me.to(tl, tWa, .6, { x: 360, y: GY }); me.pose(tl, tWa, 'sit', .6); me.face(tl, tWa + .3, 'tired'); tl.to(cv, { y: 40, opacity: 0, duration: .6 }, tWa + .2); tl.to(cl, { opacity: 1, duration: .5 }, tWa + .3);
    tl.to(cl, { scale: 1.12, svgOrigin: cl._o, duration: .5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tSt); me.face(tl, tSt + .2, 'sad');
    fadeOut(tl, tv.g, tCo - .3, .5); tl.set(cv, { y: 0 }, tCo - .1); tl.to(cv, { opacity: .7, duration: .4 }, tCo); popIn(tl, cvX, tCo + .7); fadeOut(tl, [cv, cvX], tBi - .3, .4);
    on(tl, lt, tBi - .4, .5); tl.to(lt.W, { x: -440, y: -20, duration: 1.4, ease: 'power2.inOut' }, tBi); tl.to(lt, { scale: 2.4, svgOrigin: lt._o, duration: 1.6, ease: 'power2.out' }, tBi + 1);
    tl.to(cl, { scale: .3, x: -90, y: -40, svgOrigin: cl._o, duration: 1.6, ease: 'power2.inOut' }, tBi + 1.1); me.face(tl, tBi + 1.6, 'content'); me.to(tl, tBi + 1.6, .6, { head: -10 });
  };

  // ════════ 牙疼疼了一整天，接到电话就顾不上了 ════════
  // ── 桌前一个人捂着腮帮（红色的疼），钟转了好几圈，桌上的活儿一点没动；桌上手机响：“孩子出事了！”——他一下站起来冲出去，
  //    还捂着脸（疼还在），可已经顾不上了。然后：一颗心，里头一大团乱麻；光进来，越来越大，乱麻还在，只是缩到了角上
  A.tooth8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 326, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAd = OPT(AT, s, 'allday', t0 + 1.2), tCa = OPT(AT, s, 'cant', tAd + 2), tCl = OPT(AT, s, 'call', tCa + 1.4), tKi = OPT(AT, s, 'kid', tCl + 1.8), tRu = OPT(AT, s, 'rush', tKi + 1.8),
      tSt = OPT(AT, s, 'still', tRu + 1.2), tFo = OPT(AT, s, 'forget', tSt + 2), tGo = OPT(AT, s, 'god', tFo + 1.8), tSm = OPT(AT, s, 'small', tGo + 4.6), END = tSm + 4;
    const gnd = ground(svg, 40, 960, GY, { a: .3 });
    const me = person(svg, { x: 300, y: GY, h: 168, op: 0 }); me.pose(tl, 0, 'sit', .01, { a1: 34, e1: 146, head: 12 }); me.face(tl, 0, 'tired', .01);
    const ch = mk('g', { opacity: 0 }, svg); chair(ch, me, 300, GY, 1);
    const dk = mk('g', { opacity: 0 }, svg); desk(dk, 380, 580, GY - 76, GY);
    const pp = paperG(svg, 450, GY - 104, 46, 54, 5), ppX = xx(svg, 450, GY - 112, 40);
    const pd = mk('g', { opacity: 0 }, svg); mk('rect', { x: 530, y: GY - 104, width: 18, height: 30, rx: 3, fill: 'rgba(20,24,32,.9)', stroke: COOL, 'stroke-width': 2 }, pd); pd._o = `539 ${GY - 89}`;
    const ring = arcs(svg, 552, GY - 110, 1, 3, 9, COOL, -40);
    const ck = clockG(svg, 760, 86, 30);
    const r = me.HR, pn = mk('g', { opacity: 0 }, me.headG); P(pn, `M${r * 1.2},${-r * .1} l${r * .38},${r * .22} l${-r * .3},${r * .26} l${r * .38},${r * .22} l${-r * .3},${r * .26}`, { c: '#ff7a6a', w: 2.4 });
    const door = mk('g', { opacity: 0 }, svg); mk('rect', { x: 56, y: GY - 152, width: 66, height: 152, rx: 3, fill: 'rgba(20,18,16,.6)', stroke: '#bfae92', 'stroke-width': 2.4 }, door); mk('circle', { cx: 110, cy: GY - 76, r: 3.5, fill: '#bfae92' }, door);
    const ph2 = phoneH(me.root); me.hold(ph2, 2, 4, -6);
    const kb = bub(svg, 560, 70, 200, 336, GY - 140, '孩子出事了！', { s: 24, c: '#e8a0a0' });
    me.show(tl, tE - .2); me.breathe(tl, tE, END); on(tl, [ch, dk, pd, door], tE - .3, .6); on(tl, pp, tE - .2, .5); on(tl, ck.g, tE, .5); on(tl, pn, tE, .4);
    tl.to(pn, { opacity: .45, duration: .45, yoyo: true, repeat: Math.max(1, Math.round((tCl - tE) / .45)) | 1, ease: 'sine.inOut' }, tE + .5);
    tl.to(ck.hand, { rotation: 720, svgOrigin: ck.o, duration: 1.8, ease: 'power1.inOut' }, tAd); me.shakeBody(tl, tAd + .3, .9, .25);
    popIn(tl, ppX, tCa + .3); fadeOut(tl, ppX, tCl - .2, .3); me.to(tl, tCa + .2, .6, { lean: 8, head: 20 });
    send(tl, ring, tCl, 3, .5); tl.to(pd, { rotation: 8, svgOrigin: pd._o, duration: .08, yoyo: true, repeat: 9 }, tCl);
    fadeOut(tl, pd, tCl + 1, .2); on(tl, ph2, tCl + 1, .2); me.pose(tl, tCl + .9, 'sit', .4, { a1: 34, e1: 146, a2: 30, e2: 150, head: 0, lean: 0 });
    POP(tl, kb, tKi + .5); me.face(tl, tKi + .6, 'wow'); me.to(tl, tKi + .6, .3, { lean: -8 });
    UNPOP(tl, kb, tRu); me.pose(tl, tRu - .4, 'stand', .4, { a1: 34, e1: 146, a2: 30, e2: 150 }); me.face(tl, tRu - .3, 'worry'); me.walk(tl, tRu, 130, 1.1, { stride: 64, amp: 1.3 });
    tl.to(pn, { opacity: 1, scale: 1.35, svgOrigin: `${r * 1.4} ${r * .4}`, duration: .3, yoyo: true, repeat: 3 }, tSt); tl.to(pn, { opacity: .3, duration: .6 }, tFo);
    me.pose(tl, tFo, 'stand', .4, { a2: 30, e2: 150 }); me.walk(tl, tFo + .5, 70, .7, { stride: 40 }); me.fade(tl, tFo + .7, 0, .5);
    fadeOut(tl, [ch, dk, pp, ck.g, gnd, door], tGo - .8, .6);
    // 后半：一颗心，里头一大团乱麻；光进来，乱麻缩到角上
    const HX = 500, HY = 186, hd = heartD(HX, HY, 74), hc = clipD(svg, hd);
    const hR = mk('path', { d: hd, fill: 'rgba(242,227,194,.04)', stroke: '#c8c0b0', 'stroke-width': 2.6, opacity: 0 }, svg);
    const inn = mk('g', { 'clip-path': `url(#${hc})` }, svg);
    let sd = 'M440,170'; for (let i = 0; i < 26; i++) sd += ` L${440 + ((i * 37) % 120)},${120 + ((i * 53) % 110)}`;
    const mess = mk('g', { opacity: 0 }, inn); mk('ellipse', { cx: HX, cy: HY - 4, rx: 96, ry: 76, fill: 'rgba(36,40,54,.88)' }, mess); P(mess, sd, { c: '#aab1c4', w: 2 }); mess._o = `${HX} ${HY}`;
    const inLt = glowW(inn, HX, 40, 40, { a: .95, rays: 10 });
    on(tl, hR, tGo - .3, .6); on(tl, mess, tGo - .2, .6); on(tl, inLt, tGo + .4, .5); tl.to(inLt.W, { y: 150, duration: 1.2, ease: 'power2.out' }, tGo + .5);
    tl.to(inLt, { scale: 2.6, svgOrigin: inLt._o, duration: 2, ease: 'power2.out' }, tGo + 1.6); tl.to(mess, { scale: .36, x: 40, y: 16, svgOrigin: mess._o, duration: 2, ease: 'power2.inOut' }, tGo + 1.7);
    tl.to(hR, { attr: { stroke: '#f3d38c' }, duration: .8 }, tSm); sparkle(tl, svg, HX, HY - 10, tSm + .3, { r: 40 });
  };

  // ════════ 重价的珠子 ════════
  // ── 商人背着小口袋找好珠子；右边小摊上一个盒子里一颗珠子亮着；他看见了——回头把房子、货、所有的都卖了（一枚枚钱飞进口袋），
  //    再把钱全给卖珠子的人，把那颗珠子高高捧起来；他从前手里那些不错的小珠子一颗颗浮出来，又都淡下去了
  A.pearl8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 316, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFi = OPT(AT, s, 'find', t0 + 3.6), tSe = OPT(AT, s, 'sell', tFi + 2.1), tBu = OPT(AT, s, 'buy', tSe + 2.6), tMa = OPT(AT, s, 'many', tBu + 1.6), tGo = OPT(AT, s, 'good', tMa + 2.8), tNo = OPT(AT, s, 'none', tGo + 1.4), END = tNo + 4;
    ground(svg, 30, 970, GY, { a: .3 });
    const mc = person(svg, { x: 300, y: GY, h: 160, op: 0, beard: true }); mc.face(tl, 0, 'look', .01);
    const pouch = held(mk('g', { opacity: 0 }, mc.root)); mk('path', { d: 'M-10,-8 Q0,-16 10,-8 L13,12 Q0,18 -13,12 Z', fill: 'rgba(191,160,120,.3)', stroke: '#d8b88a', 'stroke-width': 1.8 }, pouch); mc.hold(pouch, 2, 2, 8);
    const stall = mk('g', { opacity: 0 }, svg); desk(stall, 760, 900, GY - 70, GY); P(stall, `M745,${GY - 150} L915,${GY - 150} L900,${GY - 128} L760,${GY - 128} Z M760,${GY - 128} L760,${GY - 72} M900,${GY - 128} L900,${GY - 72}`, { c: '#d8b88a', w: 2.2 });
    const sel = person(svg, { x: 950, y: GY, h: 150, op: 0, f: -1 }); sel.face(tl, 0, 'smile', .01);
    const bx = mk('g', { opacity: 0 }, svg); mk('path', { d: `M806,${GY - 72} L854,${GY - 72} L850,${GY - 88} L810,${GY - 88} Z`, fill: 'rgba(120,70,60,.35)', stroke: '#c9a27a', 'stroke-width': 1.8 }, bx);
    const PX = 830, PY = GY - 100, PG = mk('g', { opacity: 0 }, svg); glow(PG, PX, PY, 26, { a: .9, rays: 6, op: 1 }); mk('circle', { cx: PX, cy: PY, r: 10, fill: '#fffaf0', stroke: '#fff3d6', 'stroke-width': 1.6 }, PG); mk('circle', { cx: PX - 3.5, cy: PY - 3.5, r: 3, fill: '#ffffff' }, PG); PG._o = `${PX} ${PY}`;
    const hs = house(svg, 110, GY, 120, 84, { op: 0, rh: 36 }), sk = sackG(svg, 220, GY, .8);
    const sold = [[110, GY - 130], [220, GY - 80]].map(([x, y]) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 18, y: y - 14, width: 36, height: 26, rx: 3, fill: 'rgba(224,120,120,.2)', stroke: '#e8a0a0', 'stroke-width': 1.8 }, g); text(g, x, y + 7, '卖', { s: 18, c: '#e8a0a0' }); g._o = `${x} ${y}`; return g; });
    const coins = [0, 1, 2, 3, 4, 5].map(i => coinG(svg, i < 3 ? 110 + i * 12 : 210 + (i - 3) * 12, i < 3 ? GY - 100 : GY - 60, 8));
    const pay = [0, 1, 2, 3].map(i => coinG(svg, 700, GY - 96, 8));
    const SPX = [480, 508, 536, 564, 592, 620], SPY = i => GY - 112 - (i % 2) * 9, sp = SPX.map((x, i) => pearlG(svg, x, SPY(i), 6));
    const tray = mk('g', { opacity: 0 }, svg); P(tray, `M462,${GY - 102} L638,${GY - 102} L626,${GY - 92} L474,${GY - 92} Z`, { c: '#c9a27a', w: 2, fill: 'rgba(120,96,70,.25)' });
    mc.show(tl, tE - .2); mc.breathe(tl, tE, END); on(tl, pouch, tE, .3); on(tl, [stall, bx], tE - .3, .6); on(tl, PG, tE - .2, .6); sel.show(tl, tE - .1); sel.breathe(tl, tE, END);
    mc.walk(tl, t0 + .2, 560, 2.6, { stride: 50 }); mc.to(tl, t0 + 1.2, .5, { head: -8 }); mc.to(tl, t0 + 2.2, .5, { head: 6 });
    sparkle(tl, svg, PX, PY, tFi + .1, { r: 30 }); pulse(tl, PG, tFi + .2, 1.15, 1, .4); mc.face(tl, tFi + .2, 'wow'); mc.pose(tl, tFi + .3, 'point', .4);
    mc.walk(tl, tSe, 330, 1.2, { stride: 54 }); mc.pose(tl, tSe + .2, 'relax', .4); mc.face(tl, tSe + .3, 'neutral'); on(tl, [hs.g, sk], tSe - .2, .5);
    sold.forEach((g, i) => popIn(tl, g, tSe + .5 + i * .3));
    coins.forEach((c, i) => { const t1 = tSe + .9 + i * .14; tl.to(c, { opacity: 1, duration: .15 }, t1); tl.to(c, { x: 330 + 14 - (i < 3 ? 110 + i * 12 : 210 + (i - 3) * 12), y: (GY - 76) - (i < 3 ? GY - 100 : GY - 60), duration: .5, ease: 'power1.in' }, t1 + .1); tl.to(c, { opacity: 0, duration: .1 }, t1 + .6); });
    fadeOut(tl, [hs.g, sk, ...sold], tSe + 2, .5);
    mc.walk(tl, tBu - .3, 700, 1, { stride: 54 }); mc.face(tl, tBu, 'happy');
    fadeOut(tl, pouch, tBu + .5, .4); pay.forEach((c, i) => { const t1 = tBu + .6 + i * .12; tl.to(c, { opacity: 1, duration: .1 }, t1); tl.to(c, { x: 230, y: -20, duration: .45, ease: 'power1.out' }, t1); tl.to(c, { opacity: 0, duration: .1 }, t1 + .45); });
    sel.face(tl, tBu + 1, 'happy'); tl.to(PG, { x: 700 - PX, y: (GY - 206) - PY, duration: .9, ease: 'power2.inOut' }, tBu + 1.1); mc.pose(tl, tBu + 1.2, 'up', .6); hearts(tl, svg, 700, GY - 236, tBu + 1.8, 3);
    on(tl, tray, tMa - .1, .4); sp.forEach((g, i) => popIn(tl, g, tMa + .1 + i * .12));
    sp.forEach((g, i) => sparkle(tl, svg, SPX[i], SPY(i), tGo + i * .1, { r: 10 }));
    sp.forEach((g, i) => tl.to(g, { opacity: .12, y: 8, duration: 1, ease: 'sine.inOut' }, tNo + .3 + i * .06)); tl.to(tray, { opacity: .3, duration: 1 }, tNo + .4);
    tl.to(PG, { scale: 1.35, svgOrigin: `${PX} ${PY}`, duration: .8, ease: 'sine.out' }, tNo + .6); sparkle(tl, svg, 700, GY - 206, tNo + 1, { r: 34 });
  };

  // ════════ 神是保险、装饰、工具 ════════
  // ── 三个框：①保险：架子上一个锁着的箱子，缝里透出一点光；人背对着它看手机——打雷下雨了，才跑过去打开；
  //    ②装饰：墙上挂着一个框，框里一小团光；婚礼上请下来举一举（心），过节挂上彩旗摆一摆，又收进柜子；
  //    ③工具：人举着那团光往高架子上一照，钱袋子就落到他手里
  A.views8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 296, tE = tEnter(AT, s);
    const t0 = AT(s.at), tIn = OPT(AT, s, 'ins', t0 + 7), tNu = OPT(AT, s, 'notuse', tIn + 2), tTr = OPT(AT, s, 'trouble', tNu + 1), tDe = OPT(AT, s, 'deco', tTr + 3.4), tWe = OPT(AT, s, 'wed', tDe + 1.2),
      tFe = OPT(AT, s, 'fest', tWe + 2.6), tTo = OPT(AT, s, 'tool', tFe + 4), tGe = OPT(AT, s, 'get', tTo + 1.4), END = tGe + 4;
    const XC = [180, 500, 820];
    const fr = XC.map(x => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 148, y: 62, width: 296, height: 248, rx: 12, fill: 'rgba(242,227,194,.03)', stroke: 'rgba(242,227,194,.24)', 'stroke-width': 2 }, g); P(g, `M${x - 134},${GY} L${x + 134},${GY}`, { c: 'rgba(205,191,163,.3)', w: 1.6 }); return g; });
    const lb = ['保险', '装饰', '工具'].map((t, i) => L(svg, XC[i], 44, t, '#f3d38c', 26));
    // ① 保险
    const shelf = P(svg, 'M52,154 L150,154', { c: WOOD, w: 3, op: 0 });
    const bx = mk('g', { opacity: 0 }, svg); mk('rect', { x: 68, y: 116, width: 64, height: 38, rx: 4, fill: 'rgba(120,96,70,.35)', stroke: '#c9a27a', 'stroke-width': 2 }, bx); mk('circle', { cx: 100, cy: 136, r: 5, fill: 'none', stroke: '#e8c27a', 'stroke-width': 2 }, bx);
    const lid = mk('path', { d: 'M66,116 L134,116 L134,106 L66,106 Z', fill: 'rgba(120,96,70,.45)', stroke: '#c9a27a', 'stroke-width': 2, opacity: 0 }, svg);
    const bl = glow(svg, 100, 112, 16, { a: .9 }), blBig = glowW(svg, 100, 108, 34, { a: .95, rays: 10 });
    const p1 = person(svg, { x: 230, y: GY, h: 120, op: 0 }); p1.face(tl, 0, 'smile', .01); const ph1 = phoneH(p1.root); p1.hold(ph1, 1, 6, -4); p1.pose(tl, 0, 'stand', .01, { a1: 70, e1: 70, head: 14 });
    const rc = cloudG(svg, 250, 92, .7, 'rgba(60,64,80,.75)'), bolt = jagP(svg, 236, 110, 214, 170), rn = P(svg, 'M226,112 l-6,14 M250,114 l-6,14 M274,112 l-6,14 M238,132 l-6,14 M262,132 l-6,14', { c: '#9fc6e8', w: 1.6, op: 0 });
    // ② 装饰
    const fx = 500, fy = 120, fm = mk('g', { opacity: 0 }, svg); mk('rect', { x: fx - 30, y: fy - 24, width: 60, height: 48, rx: 3, fill: 'rgba(40,34,26,.6)', stroke: '#d8b88a', 'stroke-width': 2.4 }, fm); glow(fm, fx, fy, 16, { a: .9, op: 1 }); fm._o = `${fx} ${fy}`;
    const gm = person(svg, { x: 450, y: GY, h: 130, op: 0 }), bd = person(svg, { x: 550, y: GY, h: 122, op: 0, f: -1, dress: true, veil: true }); gm.face(tl, 0, 'smile', .01); bd.face(tl, 0, 'smile', .01);
    const bt = mk('g', { opacity: 0 }, svg); P(bt, 'M372,82 Q500,112 628,82', { c: '#bfae92', w: 1.6 }); [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => { const x = 386 + i * 32, y = 86 + 24 * Math.sin(Math.PI * (i + .5) / 8) * .9; mk('path', { d: `M${x - 9},${y} L${x + 9},${y} L${x},${y + 16} Z`, fill: ['rgba(224,120,120,.5)', 'rgba(243,211,140,.5)', 'rgba(159,211,154,.5)', 'rgba(159,198,232,.5)'][i % 4], stroke: 'none' }, bt); });
    const cab = mk('g', { opacity: 0 }, svg); mk('rect', { x: 576, y: 200, width: 60, height: 96, rx: 3, fill: 'rgba(80,62,44,.4)', stroke: WOOD, 'stroke-width': 2.2 }, cab); P(cab, 'M606,206 L606,290 M598,246 L600,246 M612,246 L614,246', { c: WOOD, w: 1.8 });
    // ③ 工具
    const sh3 = P(svg, 'M828,120 L948,120', { c: WOOD, w: 3, op: 0 }), sk = sackG(svg, 900, 120, .62);
    const p3 = person(svg, { x: 760, y: GY, h: 126, op: 0 }); p3.face(tl, 0, 'grin', .01);
    const tlg = held(mk('g', { opacity: 0 }, p3.root)); glow(tlg, 0, 0, 18, { a: .95, op: 1 }); p3.hold(tlg, 1, 4, -4);
    const beam = P(svg, 'M800,170 L892,116', { c: 'rgba(255,226,160,.6)', w: 2.4, dash: '4 6', op: 0 });
    // 画面：先把三个框、三个人淡淡摆上
    on(tl, fr, tE - .3, .6); on(tl, [shelf, bx, sh3], tE, .5); on(tl, fm, tE, .5); tl.to(bl, { opacity: .45, duration: .6 }, tE);
    p1.show(tl, tE); p1.breathe(tl, tE, END); on(tl, ph1, tE, .3); p3.show(tl, tE + .1); p3.breathe(tl, tE, END); on(tl, sk, tE + .1, .5);
    SHOW(tl, lb[0], tIn + .1); pulse(tl, bl, tIn + .3, 1.2, 1, .4);
    p1.to(tl, tNu, .5, { head: 20 }); p1.face(tl, tNu + .1, 'grin');
    on(tl, rc, tTr - .2, .4); drawOn(tl, bolt, tTr + .1, .2); tl.to(bolt, { opacity: 0, duration: .3 }, tTr + .6); on(tl, rn, tTr + .2, .3); tl.to(rn, { y: 10, duration: .4, repeat: 4 }, tTr + .2);
    p1.face(tl, tTr + .2, 'wow'); fadeOut(tl, ph1, tTr + .3, .2); p1.walk(tl, tTr + .4, 150, .9, { stride: 36 }); p1.pose(tl, tTr + 1.3, 'reachUp', .4); p1.face(tl, tTr + 1.3, 'worry');
    on(tl, lid, tTr + 1.5, .1); tl.to(lid, { y: -12, rotation: -24, svgOrigin: '66 116', duration: .4 }, tTr + 1.6); on(tl, blBig, tTr + 1.7, .4); fadeOut(tl, rn, tTr + 2.2, .3); fadeOut(tl, rc, tTr + 2.4, .4);
    SHOW(tl, lb[1], tDe + .1); gm.show(tl, tWe - .2); bd.show(tl, tWe - .1); gm.breathe(tl, tWe, END); bd.breathe(tl, tWe, END);
    tl.to(fm, { y: -24, scale: 1.2, svgOrigin: fm._o, duration: .8, ease: 'power2.out' }, tWe + .3); hearts(tl, svg, 500, 160, tWe + .8, 2); gm.pose(tl, tWe + .3, 'up', .5, { a2: 10 }); bd.pose(tl, tWe + .3, 'up', .5, { a2: 10 });
    on(tl, bt, tFe - .2, .4); popIn(tl, bt, tFe - .2); gm.pose(tl, tFe + .2, 'relax', .4); bd.pose(tl, tFe + .2, 'relax', .4);
    on(tl, cab, tFe + 1.4, .4); tl.to(fm, { x: 106, y: 110, scale: .6, svgOrigin: fm._o, duration: 1, ease: 'power2.inOut' }, tFe + 1.8); tl.to(fm, { opacity: 0, duration: .4 }, tFe + 2.6); fadeOut(tl, bt, tFe + 2.4, .4);
    SHOW(tl, lb[2], tTo + .1); on(tl, tlg, tTo + .2, .3); p3.pose(tl, tTo + .2, 'pointUp', .4);
    drawOn(tl, beam, tGe + .1, .3); tl.to(sk, { x: -112, y: 116, duration: .9, ease: 'power2.in' }, tGe + .5); fadeOut(tl, beam, tGe + .9, .3); p3.face(tl, tGe + 1.2, 'laugh'); p3.hop(tl, tGe + 1.3, 6, 1);
  };

  // ════════ 心里憋着一件事，话到嘴边又咽下去了 ════════
  // ── 一个人胸口压着一块石头；日历一页页翻过去；朋友来了，他张嘴，一个空的气泡冒上来——又缩回去了；“说不出来”；
  //    后来：上头来了光（神的怜悯），一道光照到那块石头上，石头化开了；他抬起头，张开手：“你是我的神。”
  A.secret8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 316, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'hold', t0 + 2.4), tYe = OPT(AT, s, 'years', tHo + 1.6), tWa = OPT(AT, s, 'want', tYe + 1), tSw = OPT(AT, s, 'swallow', tWa + 1),
      tCa = OPT(AT, s, 'cant', tSw + 3), tAu = OPT(AT, s, 'aug', tCa + 2.6), tMe = OPT(AT, s, 'mercy', tAu + 12), tKn = OPT(AT, s, 'know', tMe + 2.2), tSp = OPT(AT, s, 'speak', tKn + 2.6), END = tSp + 4;
    ground(svg, 60, 940, GY, { a: .3 });
    const me = person(svg, { x: 330, y: GY, h: 168, op: 0 }); me.face(tl, 0, 'sad', .01); me.pose(tl, 0, 'relax', .01, { head: 10, lean: 4 });
    const sx = 338, sy = GY - 112, stn = mk('g', { opacity: 0 }, svg); mk('path', { d: `M${sx - 18},${sy + 8} L${sx - 14},${sy - 10} L${sx + 2},${sy - 15} L${sx + 17},${sy - 7} L${sx + 18},${sy + 9} L${sx + 4},${sy + 15} Z`, fill: 'rgba(130,140,142,.6)', stroke: STONE, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, stn); stn._o = `${sx} ${sy}`;
    const wt = P(svg, `M${sx - 10},${sy + 22} l0,12 M${sx},${sy + 24} l0,12 M${sx + 10},${sy + 22} l0,12`, { c: 'rgba(160,170,180,.5)', w: 1.6, op: 0 });
    const cal = calendarG(svg, 880, 74, 4);
    const fd = person(svg, { x: 640, y: GY, h: 162, op: 0, f: -1 }); fd.face(tl, 0, 'smile', .01);
    const sb = bub(svg, 470, 96, 120, 360, GY - 150, '……', { s: 26, c: LIGHT });
    const q = qm(svg, 404, 70, 50);
    const lt = glowW(svg, 760, 80, 50, { a: .95, rays: 12 }), beam = P(svg, `M740,96 L${sx + 14},${sy - 10}`, { c: 'rgba(255,226,160,.65)', w: 2.4, op: 0 });
    const yb = bub(svg, 520, 92, 190, 368, GY - 150, '你是我的神。', { s: 24, c: '#f3d38c' });
    me.show(tl, tE - .2); me.breathe(tl, tE, END);
    on(tl, stn, tHo - .2, .5); drawOn(tl, wt, tHo + .2, .4); me.to(tl, tHo + .2, .6, { lean: 10, head: 18 });
    on(tl, cal.g, tYe - .3, .4); cal.pages.forEach((pg, i) => tl.to(pg, { y: -26, opacity: 0, duration: .3 }, tYe + .2 + i * .3));
    fd.show(tl, tWa - .4); fd.breathe(tl, tWa, END); me.to(tl, tWa + .2, .5, { head: 0, lean: 2 }); me.face(tl, tWa + .2, 'worry');
    POP(tl, sb, tSw - .1); me.talk(tl, tSw - .1, .6); tl.to(sb, { scale: .1, svgOrigin: `360 ${GY - 150}`, opacity: 0, duration: .7, ease: 'power2.in' }, tSw + 1.1); me.nod(tl, tSw + 1.6, 1, 10); me.face(tl, tSw + 1.7, 'sad');
    me.shakeBody(tl, tCa + .2, .8, .3); fd.pose(tl, tCa + .6, 'shrug', .4); fd.walk(tl, tCa + 1.6, 980, 1.6, { stride: 50 }); fd.fade(tl, tCa + 2.8, 0, .4);
    popIn(tl, q, tAu + .2); tl.to(q, { opacity: .35, duration: .8 }, tAu + 3); tl.to(stn, { scale: 1.12, svgOrigin: stn._o, duration: .6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tAu + 5);
    fadeOut(tl, q, tMe - .4, .3); on(tl, lt, tMe - .3, .7); drawOn(tl, beam, tMe + .3, .5); tl.to(stn.firstChild, { attr: { fill: 'rgba(243,211,140,.6)', stroke: '#f3d38c' }, duration: .6 }, tMe + .7);
    tl.to(stn, { scale: .2, opacity: 0, svgOrigin: stn._o, duration: .7 }, tMe + 1.4); sparkle(tl, svg, sx, sy, tMe + 1.6, { r: 30 }); fadeOut(tl, [wt, beam], tMe + 1.5, .4);
    me.to(tl, tKn, .6, { lean: 0, head: -14 }); me.face(tl, tKn + .1, 'wow');
    POP(tl, yb, tSp + .3); me.talk(tl, tSp + .3, 1.4); me.pose(tl, tSp + .4, 'open', .6); me.face(tl, tSp + .5, 'happy'); pulse(tl, lt, tSp + .8, 1.1, 2, .5); hearts(tl, svg, 400, GY - 190, tSp + 1.2, 3);
  };

  // ════════ 国王对要饭的人说：你要爱我 ════════
  // ── 左边城门；国王只画成一团光，头上一顶小王冠，从城门里出来；路边坐着一个要饭的人，面前一个破碗；
  //    光说：“你要爱我。”——他愣住了（！），站起来，摊开手：“我……我一身破烂，什么都没有——”“你是国王，你要我的爱干什么？”
  A.king8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 326, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGa = OPT(AT, s, 'gate', t0 + 2.1), tBe = OPT(AT, s, 'beggar', tGa + 1.1), tLo = OPT(AT, s, 'love', tBe + 1.5), tSt = OPT(AT, s, 'stun', tLo + 1.5),
      tRa = OPT(AT, s, 'rags', tSt + 1.9), tKi = OPT(AT, s, 'king', tRa + 2.4), tWh = OPT(AT, s, 'why', tKi + 1.7), END = tWh + 4;
    ground(svg, 20, 980, GY, { a: .3 });
    const wl = wallsG(svg, 180, GY, 300, 150);
    const lt = glowW(svg, 180, GY - 84, 54, { a: .95, rays: 12 }), cr = crown(lt.W, 180, GY - 144, .9);
    const bg = person(svg, { x: 720, y: GY, h: 150, op: 0, f: -1, beard: true }); bg.pose(tl, 0, 'sitFloor', .01, { head: 14 }); bg.face(tl, 0, 'sad', .01);
    const bowl = mk('g', { opacity: 0 }, svg); mk('path', { d: `M606,${GY - 14} Q622,${GY + 2} 638,${GY - 14} Z`, fill: 'rgba(191,174,146,.3)', stroke: '#bfae92', 'stroke-width': 2 }, bowl); P(bowl, `M622,${GY - 14} l4,6`, { c: '#bfae92', w: 1.4 });
    const kb = bub(svg, 590, 92, 160, 500, GY - 122, '你要爱我。', { s: 26, c: '#f3d38c' });
    const b1 = bub(svg, 760, 64, 360, 728, GY - 170, '我……我一身破烂，什么都没有——', { s: 20, c: LIGHT });
    const b2 = bub(svg, 760, 64, 360, 728, GY - 170, '你是国王，你要我的爱干什么？', { s: 20, c: LIGHT });
    const ex = mk('g', { opacity: 0 }, svg); text(ex, 760, GY - 150, '！', { s: 40, c: '#f3d38c' }); ex._o = `760 ${GY - 160}`;
    on(tl, wl, tE - .3, .7); on(tl, lt, tE - .2, .8); on(tl, cr, tE, .6); bg.show(tl, tE - .1); bg.breathe(tl, tE, END); on(tl, bowl, tE, .4);
    tl.to(lt.W, { x: 270, duration: 2.4, ease: 'sine.inOut' }, tGa);
    bg.to(tl, tBe + .3, .5, { head: -4 });
    POP(tl, kb, tLo + .5); pulse(tl, lt, tLo + .6, 1.1, 1, .5);
    popIn(tl, ex, tSt + .1); bg.face(tl, tSt + .1, 'wow'); fadeOut(tl, ex, tSt + 1.4, .3);
    bg.pose(tl, tSt + .6, 'stand', .8); UNPOP(tl, kb, tRa - .3);
    POP(tl, b1, tRa); bg.talk(tl, tRa, 2.2); bg.pose(tl, tRa + .3, 'shrug', .5); bg.face(tl, tRa + .3, 'sad');
    UNPOP(tl, b1, tKi - .2); POP(tl, b2, tKi); bg.talk(tl, tKi, 2.2); bg.pose(tl, tWh, 'open', .5);
    pulse(tl, lt, tWh + .8, 1.12, 2, .5);
  };

  // ════════ 婚礼上的“我愿意” ════════
  // ── 台上新郎新娘，牧师拿着本子问：“你愿意爱他吗？”——健康、疾病、富足、贫穷（心、药片、一摞钱、空钱袋一个个冒出来）；
  //    “我愿意。”戒指；“感觉”：上头一条起起伏伏的线；“约”：一卷约书，金线把两个人连在一起；感觉一直起伏，约书拉一拉也撕不开
  A.vow8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 326, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSt = OPT(AT, s, 'stand', t0 + 1.2), tAs = OPT(AT, s, 'ask', tSt + 2.4), tSi = OPT(AT, s, 'sick', tAs + 2.8), tPo = OPT(AT, s, 'poor', tSi + 1.8), tYe = OPT(AT, s, 'yes', tPo + 2.1),
      tFe = OPT(AT, s, 'feel', tYe + 1.5), tCo = OPT(AT, s, 'covenant', tFe + 3.3), tUp = OPT(AT, s, 'up', tCo + 3.5), tTe = OPT(AT, s, 'tear', tUp + 1.6), END = tTe + 9;
    ground(svg, 40, 960, GY, { a: .3 });
    const PT = GY - 22, pd = podiumG(svg, 250, 760, PT, GY);
    const gr = person(svg, { x: 420, y: PT, h: 158, op: 0 }), br = person(svg, { x: 516, y: PT, h: 148, op: 0, f: -1, dress: true, veil: true });
    gr.face(tl, 0, 'smile', .01); br.face(tl, 0, 'smile', .01);
    const pa = person(svg, { x: 660, y: PT, h: 160, op: 0, f: -1, beard: true }); pa.face(tl, 0, 'neutral', .01); const bk = bookH(pa.root); pa.hold(bk, 1, 4, -2);
    const ab = bub(svg, 760, 64, 230, 670, PT - 186, '你愿意爱他吗？', { s: 23, c: LIGHT });
    const hh = heartG(svg, 330, 74, 13, { fill: 'rgba(224,120,140,.35)', c: '#e89aaa' }); hh._o = '330 74';
    const pl = pillG(svg, 392, 74, .45); pl._o = '392 74';
    const cs = mk('g', { opacity: 0 }, svg); [0, 1, 2].forEach(i => { mk('ellipse', { cx: 530, cy: 86 - i * 7, rx: 13, ry: 5, fill: rgba(GOLD, .4), stroke: '#f3d38c', 'stroke-width': 1.6 }, cs); }); cs._o = '530 76';
    const pu = purseG(svg, 594, 74, .7); pu._o = '594 74';
    const y1 = bub(svg, 330, 60, 130, 410, PT - 170, '我愿意。', { s: 23, c: '#f3d38c' }), y2 = bub(svg, 600, 60, 130, 524, PT - 160, '我愿意。', { s: 23, c: '#f3d38c' });
    const rg = ringG(svg, 468, PT - 84, 12); rg._o = `468 ${PT - 84}`;
    let wd = 'M300,40'; for (let x = 300; x <= 640; x += 10) wd += ` L${x},${40 + 14 * Math.sin((x - 300) / 34)}`;
    const wv = P(svg, wd, { c: '#e8a0b8', w: 2.4, op: 0 }), lf = L(svg, 250, 46, '感觉', '#e8a0b8', 22);
    const scr = scrollG(svg, 468, 100, 84, 46); scr._o = '468 100';
    const tie = P(svg, `M468,123 Q440,${PT - 100} 436,${PT - 88} M468,123 Q496,${PT - 100} 500,${PT - 88}`, { c: '#f3d38c', w: 2.2, op: 0 }), lc = L(svg, 560, 108, '约', '#f3d38c', 26);
    on(tl, pd, tE - .3, .6); [gr, br, pa].forEach((q, i) => { q.show(tl, tE - .2 + i * .1); q.breathe(tl, tE, END); }); on(tl, bk, tE, .4);
    gr.to(tl, tSt, .5, { head: -4 }); br.to(tl, tSt + .1, .5, { head: -4 });
    POP(tl, ab, tAs + .4); pa.talk(tl, tAs + .4, 1.6);
    popIn(tl, hh, tSi + .1); popIn(tl, pl, tSi + .8); popIn(tl, cs, tPo + .1); popIn(tl, pu, tPo + .8);
    UNPOP(tl, ab, tYe - .4); fadeOut(tl, [hh, pl, cs, pu], tYe - .3, .4);
    POP(tl, y1, tYe + .6); gr.talk(tl, tYe + .6, .9); POP(tl, y2, tYe + .9); br.talk(tl, tYe + .9, .9); gr.face(tl, tYe + 1.5, 'happy'); br.face(tl, tYe + 1.8, 'happy');
    popIn(tl, rg, tYe + 1.6); sparkle(tl, svg, 468, PT - 84, tYe + 1.7, { r: 20 }); gr.pose(tl, tYe + 1.5, 'give', .5); br.pose(tl, tYe + 1.5, 'give', .5);
    UNPOP(tl, y1, tFe - .2); UNPOP(tl, y2, tFe - .1);
    drawOn(tl, wv, tFe + .4, 1); SHOW(tl, lf, tFe + 1.4);
    popIn(tl, scr, tCo + .1); drawOn(tl, tie, tCo + .5, .8); SHOW(tl, lc, tCo + .4); pulse(tl, scr, tCo + 1.4, 1.08, 1, .4);
    tl.to(wv, { y: 18, duration: .45, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tUp); tl.to(wv, { opacity: .45, duration: .45, yoyo: true, repeat: 3 }, tUp + .2);
    tl.to(scr, { x: 6, duration: .07, yoyo: true, repeat: 9 }, tTe + .3); sparkle(tl, svg, 468, 100, tTe + 1.2, { r: 30 }); pulse(tl, scr, tTe + 1.3, 1.1, 1, .4);
  };

  // ════════ 植物躲开阳光；医生叫病人呼吸 ════════
  // ── 左：地面上有阳光（比方里的阳光，画成光），地下室黑黑的；一盆花自己挪到地下室去了；日历翻过几页，叶子发黄、耷拉下来；阳光照旧亮着
  //    右：一个病人一吸一呼（小气团）；旁边一团光（比方里的医生）：“你要呼吸！”；他憋住气——气团没了，脸憋紧，慢慢跪下去
  A.plant8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 220, GY2 = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHi = OPT(AT, s, 'hide', t0 + 2.2), tDa = OPT(AT, s, 'days', tHi + 1.5), tWi = OPT(AT, s, 'wither', tDa + .9), tRe = OPT(AT, s, 'revenge', tWi + 1.7), tLi = OPT(AT, s, 'life', tRe + 2),
      tDo = OPT(AT, s, 'doc', tLi + 4.4), tNs = OPT(AT, s, 'notself', tDo + 2.6), tNb = OPT(AT, s, 'nobreath', tNs + 2.6), tDn = OPT(AT, s, 'done', tNb + 2.4), END = tDn + 3;
    ground(svg, 20, 470, GY, { a: .34 });
    const sun = glowW(svg, 96, 70, 46, { a: .95, rays: 12 });
    const bs = mk('g', { opacity: 0 }, svg); mk('rect', { x: 240, y: GY + 4, width: 220, height: 130, fill: 'rgba(6,6,10,.78)', stroke: 'rgba(160,150,130,.4)', 'stroke-width': 2 }, bs); P(bs, `M240,${GY + 4} L262,${GY + 4} L262,${GY + 30} L284,${GY + 30} L284,${GY + 56} L306,${GY + 56} L306,${GY + 82}`, { c: 'rgba(205,191,163,.45)', w: 2 });
    const pl = mk('g', { opacity: 0 }, svg), PX = 170, top = mk('g', {}, pl);
    mk('path', { d: `M${PX - 16},${GY - 24} L${PX + 16},${GY - 24} L${PX + 12},${GY} L${PX - 12},${GY} Z`, fill: 'rgba(180,110,80,.35)', stroke: '#c98a6a', 'stroke-width': 2 }, pl); const stem = P(top, `M${PX},${GY - 24} L${PX},${GY - 74}`, { c: '#7fb87a', w: 2.4 });
    const lv = [[-1, GY - 40], [1, GY - 52], [-1, GY - 62], [1, GY - 72]].map(([k, y]) => { const p = mk('path', { d: `M${PX},${y} q${k * 14},-14 ${k * 26},-4 q${-k * 12},10 ${-k * 26},4 Z`, fill: 'rgba(159,211,154,.4)', stroke: '#9fd39a', 'stroke-width': 1.8 }, top); p._o = `${PX} ${y}`; p._k = k; return p; });
    const cal = calendarG(svg, 430, 40, 3);
    const dv = P(svg, `M494,20 L494,${GY2}`, { c: 'rgba(205,191,163,.2)', w: 1.6, dash: '5 8', op: 0 });
    const g2 = ground(svg, 520, 980, GY2, { a: .3, op: 0 });
    const pt = person(svg, { x: 700, y: GY2, h: 150, op: 0 }); pt.face(tl, 0, 'neutral', .01);
    const br = arcs(svg, 736, GY2 - 128, 1, 3, 8, '#cfe3f0', 0);
    const dl = glowW(svg, 890, 140, 52, { a: .95, rays: 10 });
    const db = bub(svg, 800, 56, 170, 868, 110, '你要呼吸！', { s: 24, c: '#f3d38c' });
    on(tl, [bs, pl], tE - .3, .6); on(tl, sun, tE - .3, .8); on(tl, [dv, g2], tDo - .8, .5); pt.show(tl, tDo - .7); pt.breathe(tl, tDo - .7, END); on(tl, dl, tDo - .5, .8);
    send(tl, br, tDo + .1, Math.max(2, Math.round((tNb - tDo - .1) / 1.4)), 1.2);
    tl.to(pl, { x: 120, y: 0, duration: .8, ease: 'sine.inOut' }, tHi); tl.to(pl, { x: 190, y: 130, duration: 1.1, ease: 'power1.in' }, tHi + .8);
    on(tl, cal.g, tDa - .3, .4); cal.pages.forEach((pg, i) => tl.to(pg, { y: -20, opacity: 0, duration: .3 }, tDa + .1 + i * .3));
    tl.to(stem, { attr: { stroke: '#a08e5c' }, duration: 1.2 }, tWi); tl.to(top, { rotation: 36, svgOrigin: `${PX} ${GY - 24}`, duration: 1.6, ease: 'power1.in' }, tWi + .2);
    lv.forEach((p, i) => { tl.to(p, { attr: { fill: 'rgba(150,120,70,.35)', stroke: '#a8895a' }, duration: 1.2 }, tWi + i * .1); tl.to(p, { rotation: p._k * 55, svgOrigin: p._o, duration: 1.2, ease: 'power1.in' }, tWi + .3 + i * .1); });
    pulse(tl, sun, tRe + .2, 1.08, 2, .6);
    POP(tl, db, tDo + 1.4); pulse(tl, dl, tDo + 1.4, 1.1, 1, .4); UNPOP(tl, db, tNs + .4); hearts(tl, svg, 820, 120, tNs + .6, 2);
    pt.face(tl, tNb + .2, 'squeeze'); pt.shakeBody(tl, tNb + .6, 1.6, .3); pt.sweat(tl, tNb + 1);
    pt.pose(tl, tDn + .2, 'kneel', .8); pt.face(tl, tDn + .4, 'tired');
  };

  // ════════ 孤儿站在一个陌生人面前问：你是我什么人？ ════════
  // ── 一个小孩抱着小包袱慢慢走过来，站在一团光面前（光是那一位），仰头问：“你是我什么人？”——又低下头，两手攥着（没有资格要答案）；
  //    再抬起头盼着；光慢慢凑近，暖暖地亮一亮
  A.orphan8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 316, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAs = OPT(AT, s, 'ask', t0 + 2.8), tNr = OPT(AT, s, 'noright', tAs + 2.1), tHo = OPT(AT, s, 'hope', tNr + 2), END = tHo + 4;
    ground(svg, 60, 940, GY, { a: .3 });
    const ch = person(svg, { x: 250, y: GY, h: 104, op: 0, kind: 'child', hair: true }); ch.face(tl, 0, 'sad', .01);
    const bd = held(mk('g', { opacity: 0 }, ch.root)); mk('path', { d: 'M-12,-6 Q0,-16 12,-6 L14,10 Q0,16 -14,10 Z', fill: 'rgba(191,174,146,.3)', stroke: '#cdbfa3', 'stroke-width': 1.8 }, bd); P(bd, 'M-4,-12 l4,-6 l4,6', { c: '#cdbfa3', w: 1.6 }); ch.hold(bd, 2, 0, 6);
    const lt = glowW(svg, 660, 170, 64, { a: .9, rays: 10 });
    const ab = bub(svg, 470, 90, 200, 450, GY - 118, '你是我什么人？', { s: 24, c: LIGHT });
    ch.show(tl, tE - .2); ch.breathe(tl, tE, END); on(tl, lt, tE - .3, .8); on(tl, bd, tE, .3);
    ch.walk(tl, t0 + .2, 440, 2, { stride: 30 }); ch.to(tl, t0 + 2.4, .5, { head: -14 });
    POP(tl, ab, tAs + .3); ch.talk(tl, tAs + .3, 1.4);
    UNPOP(tl, ab, tNr); ch.to(tl, tNr + .1, .6, { head: 18 }); ch.pose(tl, tNr + .1, 'pray', .6); ch.face(tl, tNr + .2, 'sad');
    ch.to(tl, tHo + .2, .7, { head: -12 }); ch.face(tl, tHo + .3, 'look'); tl.to(lt.W, { x: -70, y: 24, duration: 1.6, ease: 'sine.inOut' }, tHo + .4); pulse(tl, lt, tHo + 1.4, 1.1, 2, .6);
  };

  // ════════ 商场里走丢的孩子 ════════
  // ── 商场里一排店面、来来往往的人；一个小孩在人堆里哭；一个陌生人把他领到服务台——他还在哭；
  //    人群那头传来一个声音（一团光，比方里的妈妈）：“宝宝，妈妈在这里！”——他扭头就跑过去，扑进光里，不哭了
  A.lost8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 340, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCw = OPT(AT, s, 'crowd', t0 + 2.4), tSr = OPT(AT, s, 'stranger', tCw + 1.4), tDk = OPT(AT, s, 'desk', tSr + 2.3), tSv = OPT(AT, s, 'saved', tDk + 2.6), tSt = OPT(AT, s, 'still', tSv + 1.2),
      tVo = OPT(AT, s, 'voice', tSt + 1.4), tMa = OPT(AT, s, 'mama', tVo + 3.2), tSf = OPT(AT, s, 'safe', tMa + 1.3), tMe = OPT(AT, s, 'me', tSf + 8.8), END = tMe + 3;
    ground(svg, 20, 980, GY, { a: .3 });
    const shops = mk('g', { opacity: 0 }, svg); [[60, 230], [270, 450], [490, 670], [710, 880], [910, 990]].forEach(([a, b]) => { mk('rect', { x: a, y: 30, width: b - a, height: 128, fill: 'rgba(242,227,194,.03)', stroke: 'rgba(205,191,163,.22)', 'stroke-width': 1.6 }, shops); P(shops, `M${a - 6},54 L${b + 6},54`, { c: 'rgba(232,194,122,.35)', w: 3 }); mk('rect', { x: a + 14, y: 72, width: b - a - 28, height: 66, fill: 'rgba(159,198,232,.05)', stroke: 'rgba(159,198,232,.2)', 'stroke-width': 1.4 }, shops); });
    const c1 = crowdG(svg, 180, 900, 236, 9), c2 = crowdG(svg, 120, 860, 252, 8);
    const dk = mk('g', { opacity: 0 }, svg); mk('rect', { x: 70, y: GY - 74, width: 140, height: 74, rx: 4, fill: 'rgba(40,36,30,.6)', stroke: '#d8b88a', 'stroke-width': 2.2 }, dk);
    const ld = L(svg, 140, GY - 90, '服务台', '#d8b88a', 22);
    const kid = person(svg, { x: 520, y: GY, h: 100, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'cry', .01);
    const sg = person(svg, { x: 330, y: GY, h: 160, op: 0 }); sg.face(tl, 0, 'smile', .01);
    const lt = glowW(svg, 900, 200, 60, { a: .95, rays: 10 }), va = arcs(svg, 840, 206, -1, 3, 12, '#f3d38c', 0);
    const mb = bub(svg, 720, 76, 250, 860, 150, '宝宝，妈妈在这里！', { s: 24, c: '#f3d38c' });
    on(tl, shops, tE - .3, .6); tl.to([c1, c2], { opacity: .5, duration: .6 }, tE - .2); tl.to(c1, { x: 40, duration: Math.max(4, END - tE), ease: 'none' }, tE); tl.to(c2, { x: -40, duration: Math.max(4, END - tE), ease: 'none' }, tE);
    on(tl, dk, tE, .5); kid.show(tl, tE - .1); kid.breathe(tl, tE, END); kid.tears(tl, tE + .4, Math.max(1, tMa - tE)); kid.to(tl, tCw, .4, { head: 10 }); kid.shakeBody(tl, tCw + .2, 1.2, .3);
    sg.show(tl, tSr - .4); sg.breathe(tl, tSr, END); sg.walk(tl, tSr, 450, 1, { stride: 50 }); sg.pose(tl, tSr + 1, 'give', .4); kid.turn(tl, tSr + 1.2, -1);
    sg.walk(tl, tSr + 1.6, 250, 1.6, { stride: 50 }); kid.walk(tl, tSr + 1.7, 330, 1.6, { stride: 30 }); SHOW(tl, ld, tDk);
    sg.pose(tl, tSv, 'relax', .4); sg.face(tl, tSv, 'neutral'); kid.face(tl, tSt, 'cry'); kid.shakeBody(tl, tSt + .2, 1, .3);
    on(tl, lt, tVo - .2, .6); send(tl, va, tVo + .2, 4, .6); kid.turn(tl, tVo + .6, 1); kid.to(tl, tVo + .7, .4, { head: -10 });
    POP(tl, mb, tMa); kid.face(tl, tMa + .5, 'wow'); kid.walk(tl, tMa + .6, 820, 1.4, { stride: 40 }); UNPOP(tl, mb, tSf + 1.2);
    tl.to(lt.W, { x: -40, y: 70, duration: 1, ease: 'power2.inOut' }, tMa + 1.4); tl.to(lt, { scale: 1.45, svgOrigin: lt._o, duration: .8 }, tMa + 1.8);
    kid.face(tl, tSf, 'laugh'); kid.pose(tl, tSf, 'up', .5); hearts(tl, svg, 820, GY - 150, tSf + .3, 3);
    send(tl, va, tMe, 3, .6); pulse(tl, lt, tMe + .2, 1.1, 2, .5);
  };

  // ════════ 撒母耳：请说，仆人敬听 ════════
  // ── 夜里的圣殿：两根柱子、一盏还没熄的灯；小撒母耳睡在席子上，老以利睡在床上；一团光（神）呼唤：“撒母耳！”——
  //    他爬起来跑到以利那里（来回好几趟）；以利明白了，指指上头，教他；光又呼唤：“撒母耳啊！撒母耳啊！”他跪起来听
  A.samuel8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 340, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSl = OPT(AT, s, 'sleep', t0 + 4.4), tCa = OPT(AT, s, 'call', tSl + 2.1), tEl = OPT(AT, s, 'eli', tCa + 1.1), tRu = OPT(AT, s, 'runs', tEl + 3.8), tTe = OPT(AT, s, 'teach', tRu + 1.6),
      tAg = OPT(AT, s, 'again', tTe + 4.3), tSa = OPT(AT, s, 'sam', tAg + 1.3), tSp = OPT(AT, s, 'speak', tSa + 4.4), END = tSp + 9;
    ground(svg, 20, 980, GY, { a: .3 });
    const tp = mk('g', { opacity: 0 }, svg); [60, 940].forEach(x => P(tp, `M${x - 16},${GY} L${x - 16},${GY - 250} M${x + 16},${GY} L${x + 16},${GY - 250} M${x - 26},${GY - 250} L${x + 26},${GY - 250} M${x - 22},${GY - 262} L${x + 22},${GY - 262}`, { c: '#bfae92', w: 2.4 }));
    const lamp = mk('g', { opacity: 0 }, svg); P(lamp, `M170,${GY} L170,${GY - 120} M152,${GY} L188,${GY} M150,${GY - 120} L190,${GY - 120}`, { c: '#c9a27a', w: 2.6 });
    const fl = mk('path', { d: `M170,${GY - 142} C176,${GY - 134} 175,${GY - 126} 170,${GY - 123} C165,${GY - 126} 164,${GY - 134} 170,${GY - 142} Z`, fill: 'rgba(255,170,90,.75)', stroke: '#ffb070', 'stroke-width': 1.4 }, lamp);
    const mat = mk('g', { opacity: 0 }, svg); mk('rect', { x: 246, y: GY - 8, width: 170, height: 8, rx: 3, fill: 'rgba(191,174,146,.25)', stroke: '#bfae92', 'stroke-width': 1.6 }, mat);
    const sm = person(svg, { x: 340, y: GY - 10, h: 92, op: 0, kind: 'child', hair: true }); sm.pose(tl, 0, 'lie', .01); sm.face(tl, 0, 'sleep', .01);
    const bd = bedG(svg, 640, 860, GY - 48, GY); bd.setAttribute('transform', 'translate(1500,0) scale(-1,1)');   // 枕头在右边（以利头朝右）
    const el2 = person(svg, { x: 760, y: GY - 52, h: 120, op: 0, f: -1, beard: true, c: '#d9cfbd' }); el2.pose(tl, 0, 'lie', .01); el2.face(tl, 0, 'sleep', .01);
    const lt = glowW(svg, 330, 110, 46, { a: .95, rays: 10 });
    const c1 = bub(svg, 470, 64, 150, 370, 100, '撒母耳！', { s: 24, c: '#f3d38c' }), c2 = bub(svg, 545, 64, 296, 372, 100, '撒母耳啊！撒母耳啊！', { s: 24, c: '#f3d38c' });
    const ex = mk('g', { opacity: 0 }, svg); text(ex, 760, GY - 120, '！', { s: 36, c: '#f3d38c' }); ex._o = `760 ${GY - 130}`;
    on(tl, [tp, lamp, mat, bd], tE - .3, .7); sm.show(tl, tE - .2); el2.show(tl, tE - .1); sm.breathe(tl, tE, END); el2.breathe(tl, tE, END);
    tl.to(fl, { scaleY: 1.18, svgOrigin: `170 ${GY - 123}`, duration: .35, yoyo: true, repeat: Math.max(3, Math.round((END - tE) / .35)) | 1, ease: 'sine.inOut' }, tE);
    zzz(tl, svg, 300, GY - 44, tSl, Math.max(1, tCa - tSl - .2), { s: 20 });
    on(tl, lt, tCa - .3, .5); POP(tl, c1, tCa); UNPOP(tl, c1, tCa + 1.6); tl.to(lt, { opacity: .35, duration: .6 }, tCa + 1.8);
    sm.face(tl, tCa + .4, 'wow'); sm.to(tl, tCa + .5, .5, { y: GY }); sm.pose(tl, tCa + .5, 'stand', .5);
    sm.walk(tl, tEl, 600, 1.3, { stride: 32 }); sm.pose(tl, tEl + 1.4, 'point', .3); el2.face(tl, tEl + 1.5, 'neutral'); el2.nod(tl, tEl + 1.8, 1, 8); sm.walk(tl, tEl + 2.4, 340, 1.2, { stride: 32 });
    sm.walk(tl, tRu, 600, .8, { stride: 40 }); el2.nod(tl, tRu + 1, 1, 8); sm.walk(tl, tRu + 1.1, 540, .5, { stride: 40 });
    el2.face(tl, tTe + .1, 'wow'); popIn(tl, ex, tTe + .2); fadeOut(tl, ex, tTe + 1.4, .3); el2.pose(tl, tTe + .1, 'sitFloor', .6); el2.pose(tl, tTe + .8, 'sitFloor', .4, { a1: 130, e1: 8 }); el2.talk(tl, tTe + .6, 2.4); el2.pose(tl, tTe + 3.2, 'sitFloor', .5); sm.nod(tl, tTe + 1.4, 2, 8);
    sm.walk(tl, tTe + 3, 340, 1.2, { stride: 32 }); sm.face(tl, tTe + 3, 'content');
    tl.to(lt, { opacity: 1, duration: .5 }, tAg); send(tl, arcs(svg, 330, 140, 1, 3, 12, '#f3d38c', 90), tAg + .2, 3, .6);
    POP(tl, c2, tSa); sm.pose(tl, tSa + .4, 'kneelPray', .6); sm.to(tl, tSa + .8, .5, { head: -12 }); UNPOP(tl, c2, tSp - .3);
    sm.talk(tl, tSp, 1.6); pulse(tl, lt, tSp + .3, 1.12, 3, .6); sparkle(tl, svg, 330, 140, tSp + .5, { r: 30 });
  };

  // ════════ 读了好像没听见：字进了眼睛，没进心里 ════════
  // ── 一个人坐在桌前读打开的圣经，一行行小字飞进眼睛——掉下去了，胸口那颗心还是空的（虚线）；
  //    读以前先低头祷告，上头的光亮起来；读得慢；读到一句打动他的（金色的一行），就停下来——那一行飘进心里，心亮了；他抬头，一根金线连到光
  A.read8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 340), GY = 316, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBo = OPT(AT, s, 'book', t0 + 2.2), tSh = OPT(AT, s, 'shelf', tBo + 1.6), tRe = OPT(AT, s, 'read', tSh + 2.3), tEy = OPT(AT, s, 'eyes', tRe + 2), tHt = OPT(AT, s, 'heart', tEy + 2.3),
      tHe = OPT(AT, s, 'hear', tHt + 2.8), tPr = OPT(AT, s, 'pray', tHe + 5.6), tSl = OPT(AT, s, 'slow', tPr + 6.3), tSt = OPT(AT, s, 'stop', tSl + 2.3), tBa = OPT(AT, s, 'back', tSt + 2.6), END = tBa + 5;
    ground(svg, 60, 940, GY, { a: .3 });
    const me = person(svg, { x: 330, y: GY, h: 168, op: 0 }); me.pose(tl, 0, 'sit', .01, { a1: 60, e1: 40, a2: 50, e2: 50, head: 16 }); me.face(tl, 0, 'neutral', .01);
    const ch = mk('g', { opacity: 0 }, svg); chair(ch, me, 330, GY, 1);
    const dk = mk('g', { opacity: 0 }, svg); desk(dk, 390, 610, GY - 78, GY);
    const bk = openBookG(svg, 492, GY - 90, .9);
    const HX = 352, HY = GY - 96, hE = heartEmpty(svg, HX, HY, 13), hG = heartGold(svg, HX, HY, 13); hG._o = `${HX} ${HY}`;
    const ws = [0, 1, 2, 3, 4].map(i => { const g = mk('g', { opacity: 0 }, svg), x = 478 + (i % 2) * 8, y = GY - 108 - i * 3; P(g, `M${x},${y} l24,0 M${x},${y + 6} l18,0`, { c: '#efe3c4', w: 2.4 }); return g; });
    const lt = glowW(svg, 492, 46, 46, { a: .95, rays: 10 }), beam = P(svg, `M492,64 L492,${GY - 104}`, { c: 'rgba(255,226,160,.5)', w: 2.2, dash: '3 6', op: 0 });
    const gl = mk('g', { opacity: 0 }, svg); P(gl, `M478,${GY - 102} l30,0`, { c: '#f3d38c', w: 3 }); gl._o = `493 ${GY - 102}`;
    const up = P(svg, `M${HX},${HY - 8} C${HX + 30},${HY - 120} 440,70 474,52`, { c: '#f3d38c', w: 2.2, op: 0 });
    me.show(tl, tE - .2); me.breathe(tl, tE, END); on(tl, [ch, dk], tE - .3, .6); on(tl, bk, tE - .2, .5); on(tl, hE, tE + .2, .5);
    pulse(tl, bk, tBo + .2, 1.08, 1, .4);
    ws.forEach((g, i) => { const t1 = tRe + i * .45; tl.to(g, { opacity: 1, duration: .15 }, t1); tl.to(g, { x: -130, y: -36, duration: .7, ease: 'power1.inOut' }, t1 + .1); tl.to(g, { y: 40, opacity: 0, duration: .6, ease: 'power2.in' }, t1 + .85); tl.set(g, { x: 0, y: 0 }, t1 + 1.6); });
    ws.forEach((g, i) => { const t1 = tEy + .2 + i * .4; tl.to(g, { opacity: 1, duration: .15 }, t1); tl.to(g, { x: -130, y: -36, duration: .6 }, t1 + .1); tl.to(g, { y: 60, opacity: 0, duration: .6, ease: 'power2.in' }, t1 + .75); tl.set(g, { x: 0, y: 0 }, t1 + 1.5); });
    tl.to(hE, { opacity: .4, duration: .4, yoyo: true, repeat: 3 }, tHt);
    on(tl, lt, tHe - .2, .7); me.to(tl, tHe + .2, .5, { head: -6 });
    me.pose(tl, tPr, 'sit', .6, { a1: 32, e1: 98, a2: 38, e2: 92, head: 18 }); me.face(tl, tPr + .2, 'content'); drawOn(tl, beam, tPr + .6, .6); pulse(tl, lt, tPr + .8, 1.08, 2, .5);
    me.pose(tl, tSl, 'sit', .6, { a1: 60, e1: 40, a2: 50, e2: 50, head: 16 });
    [0, 1].forEach(i => { const g = ws[i], t1 = tSl + .3 + i * 1.1; tl.to(g, { opacity: 1, duration: .2 }, t1); tl.to(g, { x: -130, y: -36, duration: 1, ease: 'sine.inOut' }, t1 + .1); tl.to(g, { x: -154, y: 18, opacity: 0, duration: .8 }, t1 + 1.1); });
    on(tl, gl, tSt + .2, .3); sparkle(tl, svg, 493, GY - 102, tSt + .3, { r: 16 }); tl.to(gl, { x: HX - 493, y: HY - (GY - 102), scale: .6, svgOrigin: gl._o, duration: 1.2, ease: 'power2.inOut' }, tSt + .9); fadeOut(tl, gl, tSt + 2.1, .2);
    fadeOut(tl, hE, tSt + 2.1, .3); popIn(tl, hG, tSt + 2.1); fadeOut(tl, beam, tSt + 2.2, .4);
    me.pose(tl, tBa, 'sit', .6, { a1: 32, e1: 98, a2: 38, e2: 92, head: -14 }); drawOn(tl, up, tBa + .4, 1.2); pulse(tl, lt, tBa + 1.4, 1.12, 2, .5); hearts(tl, svg, 430, 110, tBa + 1.6, 2);
  };

  // ════════ 我的羊听我的声音 ════════
  // ── 一群羊；右边一团光（牧人只画成光）发出一圈圈声音；羊都抬起头、转过来；“我也认识他们”：每只羊身上亮一下；“他们也跟着我”：一只只跟过去
  A.voice8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 320), GY = 296, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKn = OPT(AT, s, 'know', t0 + 2.8), tFo = OPT(AT, s, 'follow', tKn + 1.4), END = tFo + 3.4;
    ground(svg, 30, 970, GY, { a: .3 });
    const POS = [[100, .8, 0], [190, .86, 0], [280, .8, 0], [370, .88, 0], [460, .82, 0], [145, .64, 22], [325, .66, 22], [505, .62, 22]], GYi = i => GY - POS[i][2], FF = i => i % 3 ? -1 : 1;
    const SH = POS.map(([x, k], i) => sheepG(svg, x, GYi(i), k, FF(i)));
    const lt = glowW(svg, 820, 170, 56, { a: .95, rays: 10 }), cl = arcs(svg, 760, 176, -1, 3, 12, '#f3d38c', 0);
    on(tl, SH, tE - .3, .6); on(tl, lt, tE - .3, .8);
    send(tl, cl, t0 + .2, 3, .6); SH.forEach((g, i) => { tl.to(g, { y: -8, duration: .2, yoyo: true, repeat: 1, ease: 'sine.out' }, t0 + .6 + i * .07); if (FF(i) < 0) tl.to(g, { scaleX: -1, svgOrigin: `${POS[i][0]} ${GYi(i)}`, duration: .35, ease: 'sine.inOut' }, t0 + .9 + i * .07); });
    SH.forEach((g, i) => sparkle(tl, svg, POS[i][0], GYi(i) - 74 * POS[i][1], tKn + .1 + i * .08, { r: 12 })); pulse(tl, lt, tKn + .2, 1.08, 1, .4);
    SH.forEach((g, i) => tl.to(g, { x: 280 - (i % 5) * 8, duration: 2.2, ease: 'sine.inOut' }, tFo + .1 + i * .09));
  };

  // ════════ 牧人在前面喊一声，羊就跟着跑 ════════
  // ── 草地上的羊各自低头吃草；前头一团光喊一声（一圈圈声音）——羊抬起头，一只接一只跑起来，蹦蹦跳跳跟上去，后面扬起小土团
  A.run8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 300), GY = 272, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCa = OPT(AT, s, 'call', t0 + 2), tRu = OPT(AT, s, 'dash', tCa + 2.2), END = tRu + 3;
    ground(svg, 20, 980, GY, { a: .3 });
    const gr = mk('g', { opacity: 0 }, svg); [80, 180, 260, 360, 450, 540].forEach(x => P(gr, `M${x},${GY} l-4,-10 M${x + 6},${GY} l2,-12 M${x + 12},${GY} l5,-9`, { c: 'rgba(159,211,154,.45)', w: 1.6 }));
    const POS = [[90, .64], [170, .7], [250, .6], [320, .68], [400, .62], [470, .66]];
    const SH = POS.map(([x, k]) => sheepG(svg, x, GY, k, 1));
    const lt = glowW(svg, 900, 150, 54, { a: .95, rays: 10 }), cl = arcs(svg, 842, 156, -1, 3, 12, '#f3d38c', 0);
    const dust = POS.map(([x]) => { const g = mk('g', { opacity: 0 }, svg); [0, 1, 2].forEach(j => mk('circle', { cx: x - 30 - j * 8, cy: GY - 4 - j * 3, r: 5 - j, fill: 'rgba(205,191,163,.35)' }, g)); return g; });
    on(tl, gr, tE - .3, .5); on(tl, SH, tE - .3, .6); on(tl, lt, tE - .3, .8);
    SH.forEach((g, i) => tl.to(g, { y: 3, duration: .6, yoyo: true, repeat: Math.max(1, Math.round((tCa - tE) / .6)) | 1, ease: 'sine.inOut' }, tE + i * .2));
    send(tl, cl, tCa, 3, .6); SH.forEach((g, i) => tl.to(g, { y: -8, duration: .2, yoyo: true, repeat: 1 }, tCa + .5 + i * .06));
    SH.forEach((g, i) => { const t1 = tRu + i * .12, dx = 330 + (5 - i) * 14; tl.to(g, { x: dx, duration: 1.8, ease: 'power1.inOut' }, t1); tl.to(g, { y: -12, duration: .18, yoyo: true, repeat: 7, ease: 'sine.out' }, t1); on(tl, dust[i], t1 + .2, .2); tl.to(dust[i], { x: dx * .6, opacity: 0, duration: 1.4 }, t1 + .4); });
    pulse(tl, lt, tRu + 1.6, 1.1, 1, .4);
  };

  // ════════ 孩子过马路：以为是自己拉着爸爸 ════════
  // ── 马路边一个小孩，身边一团光（比方里的爸爸）；斑马线、远处停下来的车；他把手举进光里，手边亮起一小圈金光——他得意地抬头；
  //    “其实是爸爸的大手”：那圈光一下子变大，把他整只手、小胳膊都包住；一起走过马路；半路他绊了一下、手松了——光还托着，掉不下去；到了对面，心
  A.road8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 360), GY = 320, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'hold', t0 + 1.9), tTh = OPT(AT, s, 'proud', tHo + 2.4), tTr = OPT(AT, s, 'truly', tTh + 2.4), tWh = OPT(AT, s, 'whole', tTr + 1.6), tLe = OPT(AT, s, 'let', tWh + 2), tSa = OPT(AT, s, 'safe', tLe + 2.1), END = tSa + 3;
    ground(svg, 20, 420, GY, { a: .3 }); ground(svg, 604, 980, GY, { a: .3 });
    const zb = mk('g', { opacity: 0 }, svg);   // 往远处去的一条马路（透视），脚下一道斑马线
    mk('path', { d: `M412,${GY + 30} L612,${GY + 30} L530,${GY - 140} L494,${GY - 140} Z`, fill: 'rgba(60,62,70,.4)', stroke: 'rgba(205,191,163,.35)', 'stroke-width': 1.8 }, zb);
    P(zb, `M512,${GY + 26} L512,${GY + 14} M512,${GY - 26} L512,${GY - 40} M512,${GY - 70} L512,${GY - 80} M512,${GY - 104} L512,${GY - 110}`, { c: 'rgba(243,211,140,.45)', w: 2 });
    for (let i = 0; i < 7; i++) { const x0 = 432 + i * 22; mk('path', { d: `M${x0},${GY + 8} L${x0 + 14},${GY + 8} L${x0 + 13 + (512 - x0) * .04},${GY - 6} L${x0 + 1 + (512 - x0) * .04},${GY - 6} Z`, fill: 'rgba(242,236,224,.42)' }, zb); }
    const tlg = mk('g', { opacity: 0 }, svg); P(tlg, `M740,${GY} L740,${GY - 120}`, { c: '#9aa1b4', w: 3 }); mk('rect', { x: 728, y: GY - 166, width: 24, height: 46, rx: 4, fill: 'rgba(16,18,24,.9)', stroke: '#9aa1b4', 'stroke-width': 2 }, tlg);
    const red = mk('circle', { cx: 740, cy: GY - 154, r: 6, fill: '#e07a6a' }, tlg), grn = mk('circle', { cx: 740, cy: GY - 132, r: 6, fill: 'rgba(120,200,130,.25)' }, tlg);
    const kid = person(svg, { x: 300, y: GY, h: 104, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'smile', .01);
    const lt = glowW(svg, 352, GY - 150, 44, { a: .95, rays: 10 });
    const hal = held(mk('g', { opacity: 0 }, kid.root)), halG = glow(hal, 0, 0, 16, { a: .95, op: 1 }); kid.hold(hal, 1, 0, 0);   // 放大里面那一团，不动 hal 自己的 transform
    on(tl, [zb, tlg], tE - .3, .6); tl.to(red, { attr: { fill: 'rgba(224,122,106,.25)' }, duration: .3 }, tWh); tl.to(grn, { attr: { fill: '#86d08f' }, duration: .3 }, tWh + .1);
    kid.show(tl, tE - .1); kid.breathe(tl, tE, END); on(tl, lt, tE - .2, .8);
    kid.pose(tl, tHo, 'stand', .5, { a1: 128, e1: 8, head: -12 }); on(tl, hal, tHo + .4, .4);
    kid.face(tl, tTh + .1, 'grin'); kid.to(tl, tTh + .2, .4, { head: -18 }); kid.nod(tl, tTh + .7, 1, 6);
    tl.to(lt.W, { x: -8, y: 64, duration: 1, ease: 'power2.inOut' }, tTr); tl.to(halG, { scale: 2.4, svgOrigin: '0 0', duration: .9, ease: 'power2.out' }, tTr + .6); sparkle(tl, svg, 340, GY - 92, tWh + .2, { r: 24 }); kid.face(tl, tWh, 'content');
    kid.walk(tl, tWh + .6, 670, Math.max(2.6, tSa - tWh - .6), { stride: 32 }); tl.to(lt.W, { x: 362, duration: Math.max(2.6, tSa - tWh - .6), ease: 'sine.inOut' }, tWh + .6);
    kid.to(tl, tLe + .1, .3, { lean: 14 }); kid.face(tl, tLe + .1, 'wow'); kid.to(tl, tLe + .6, .4, { lean: 0 }); pulse(tl, lt, tLe + .2, 1.12, 1, .35);
    kid.face(tl, tSa + .2, 'laugh'); hearts(tl, svg, 680, GY - 140, tSa + .3, 3);
  };
})();
