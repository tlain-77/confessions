// 第一讲开头（视频01：开头与这本书不好读）补的火柴人动画：开头那句祷告（但是先别急）、主教的书（这个毛病还想再留一阵）、
// 买的人多读完的少、翻开第一页。跟 fig1.js 同一套画法（fig.js 的 FIG、anim.js 的 AH、FIG3H/7H/13H/16H/17H/20H 的小零件）；
// 挂到 window.ANIMS 上，self1_ax.js 里的旁白卡用 { anim: '名字', s: {at, 各步的时刻…} }（aside.js）。
// 神只画成光。例子都是真实的事：奥古斯丁自己在《忏悔录》里写下的（卷八 7.17），和读这本书的人常有的经历。
// 字（小标签、气泡里的话、书页上的字）都等说到的时候才出来。
(function () {
  const { mk, text } = window.AH;
  const { person, ground, bubble, POP, UNPOP, sparkle, base, OPT, desk, chair } = window.FIG;
  const { fadeOut } = window.FIG13H;
  const { tEnter, P, on } = window.FIG16H;
  const { held, openBookG } = window.FIG17H;
  const { L, bookH, SIT, READ } = window.FIG20H;
  const { drawOn, bub, qm, ok, glowW, pulse } = window.FIG7H;
  const A = window.ANIMS;
  const GOLDT = '#f3d38c', SOFTT = '#cdbfa3', SICK = '#d9a3a8', INK = '#efe4cc', REDT = '#e07a6a', THINK = '#b9c6da';
  const f1 = v => (+v).toFixed(1);
  // 弹出来（从小到大）；小签（圆角框 + 一行字）——跟 fig3.js 里的一样，视频01的页面不载 fig3.js，所以这里自带一份
  const popC = (tl, g, t, d = .5) => tl.fromTo(g, { opacity: 0, scale: .5, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: d, ease: 'back.out(2)', immediateRender: false }, t);
  const chip = (svg, x, y, t, o = {}) => { const s = o.s || 20, w = o.w || t.length * s * 1.1 + 30, h = o.h || s * 1.9, c = o.c || SOFTT, g = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: h / 2.4, fill: o.fill || 'rgba(14,16,24,.9)', stroke: o.bc || c, 'stroke-width': 2 }, g);
    text(g, x, y + s * .36, t, { s, c, font: 'LXGW WenKai', wt: 400, ls: '0.06em' }); g._o = `${x} ${y}`; g._w = w; return g; };
  let NB = 0;

  // 一道光：从光团 (x0, y0) 照到 (x1, y1)，光团那头宽 w0、落下那头宽 w1；从光团那头长出来（scale，原点 _o）
  const beamG = (par, x0, y0, x1, y1, w0, w1, a = .5) => {
    const svg = par.ownerSVGElement || par, g = mk('g', { opacity: 0 }, par), dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, id = `bm1b_${svg._uid}_${++NB}`;
    const lg = mk('linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: x0, y1: y0, x2: x1, y2: y1 }, svg.querySelector('defs'));
    mk('stop', { offset: 0, 'stop-color': '#fff1c8', 'stop-opacity': a }, lg); mk('stop', { offset: 1, 'stop-color': '#fff1c8', 'stop-opacity': a * .14 }, lg);
    mk('path', { d: `M${f1(x0 + nx * w0)},${f1(y0 + ny * w0)} L${f1(x1 + nx * w1)},${f1(y1 + ny * w1)} L${f1(x1 - nx * w1)},${f1(y1 - ny * w1)} L${f1(x0 - nx * w0)},${f1(y0 - ny * w0)} Z`, fill: `url(#${id})` }, g);
    g._o = `${x0} ${y0}`; return g;
  };
  const beamIn = (tl, g, t, d = .7, k = 1) => tl.fromTo(g, { opacity: 0, scale: .12, svgOrigin: g._o }, { opacity: 1, scale: k, svgOrigin: g._o, duration: d, ease: 'power2.out', immediateRender: false }, t);
  // 一团歪歪扭扭的圆（中心 0,0）
  const wobD = (r, k = .2, fq = 3, ph = .7, n = 16) => {
    const pt = i => { const a = i / n * Math.PI * 2, q = r * (1 + k * Math.sin(fq * a + ph)); return [q * Math.cos(a), q * Math.sin(a)]; };
    let d = ''; for (let i = 0; i < n; i++) { const p = pt(i), q = pt(i + 1); if (!i) { const z = pt(-1); d += `M${f1((z[0] + p[0]) / 2)},${f1((z[1] + p[1]) / 2)}`; } d += ` Q${f1(p[0])},${f1(p[1])} ${f1((p[0] + q[0]) / 2)},${f1((p[1] + q[1]) / 2)}`; }
    return d + 'Z';
  };
  // “毛病”：一团暗色的东西，捧在手里（held，跟着手走；_b 是里面那一团，缩小、变淡都对它）
  const sickH = (par, r = 15) => { const g = held(mk('g', { opacity: 0 }, par)), b = mk('g', {}, g);
    mk('path', { d: wobD(r * 1.3, .16, 4, .3), fill: 'rgba(170,80,100,.2)' }, b);
    mk('path', { d: wobD(r), fill: 'rgba(38,20,30,.96)', stroke: SICK, 'stroke-width': 2 }, b);
    g._b = b; return g; };
  // 合着的书（拿在手里）
  const closedH = (par, w = 22, h = 28) => { const g = held(mk('g', { opacity: 0 }, par));
    mk('rect', { x: -w / 2, y: -h / 2 - 1, width: w, height: h, rx: 2, fill: 'rgba(110,60,50,.82)', stroke: '#e2d6bd', 'stroke-width': 1.8 }, g);
    mk('path', { d: `M${-w / 2 + 4},${-h / 2 + 5} L${w / 2 - 4},${-h / 2 + 5}`, stroke: 'rgba(243,211,140,.7)', 'stroke-width': 1.4 }, g); return g; };
  // 羽毛笔（拿在手里）
  const quillOn = p => { const q = mk('path', { d: 'M0,0 L11,-18 Q15,-28 10,-32 Q6,-24 1,-18', fill: 'rgba(241,232,214,.25)', stroke: '#f1e8d6', 'stroke-width': 2, opacity: 0 }, p.root); p.hold(q, 1); return q; };
  // 一行字（默认藏着）
  const T = (par, x, y, t, o = {}) => { const e = text(par, x, y, t, { s: o.s || 24, c: o.c || INK, font: o.font || 'LXGW WenKai', wt: o.wt || 400, ls: o.ls ?? '0.06em', a: o.a }); gsap.set(e, { opacity: 0 }); return e; };
  // 划掉（从左往右画一道）
  const strike = (svg, x0, x1, y, c = REDT) => P(svg, `M${x0},${y} L${x1},${y}`, { c, w: 3.2, op: 0 });

  // ════════ 开头那句祷告：“主啊，求你让我变得更好。——但是先别急，不要现在。” ════════
  // ── 左边一个十几岁的少年跪着祷告，右上一团光（神只画成光），一道光照下来：“主啊，求你让我变得更好。”
  //    “但是先别急，不要现在”：他抬起一只手挡住，那道光停在半路、收回去一些。
  //    右边两张小签：“我编的？”“段子手写的？”，各划掉；少年脚下：奥古斯丁 · 一千六百年前。
  //    “才十几岁”：头上一张小签；“原样写进书里”：右边桌前坐着戴主教帽的奥古斯丁在写书，少年那句话飞进他的书里；
  //    “公开发表的时候是四十三岁，是主教”：桌上摞起一叠印好的书，他头上一张“四十三岁”，一条虚线从“十几岁”连过去；脚下“主教”。
  A.notyet1 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNn = OPT(AT, s, 'notnow', t0 + 1.9), tMe = OPT(AT, s, 'notme', tNn + 3.3), tJk = OPT(AT, s, 'joke', tMe + 1.7), tAu = OPT(AT, s, 'aug', tJk + 1),
      tYr = OPT(AT, s, 'yrs', tAu + 1.7), tTn = OPT(AT, s, 'teen', tYr + 3.4), tBk = OPT(AT, s, 'book', tTn + 2.4), tPb = OPT(AT, s, 'pub', tBk + 1.7), tAg = OPT(AT, s, 'age', tPb + 1.3),
      tBi = OPT(AT, s, 'bish', tAg + 1), END = tBi + 1.2;
    ground(svg, 40, 960, GY, { a: .3 });
    const LX = 250, lt = glowW(svg, 520, 74, 40, { a: .85, rays: 10 });
    const bm = beamG(svg, 520, 74, LX + 34, GY - 76, 10, 30, .42);
    const yo = person(svg, { x: LX, y: GY, h: 150, op: 0 }); yo.pose(tl, 0, 'kneelPray', .01); yo.face(tl, 0, 'content', .01);
    const b1 = bub(svg, 200, 104, 330, LX + 6, 196, '主啊，求你让我变得更好。', { s: 24 }), b2 = bub(svg, 205, 104, 350, LX + 6, 196, '……但是先别急，不要现在。', { s: 24, c: GOLDT });
    // 不是我编的，也不是段子手写的
    const c1 = chip(svg, 800, 150, '我编的？', { s: 24 }), c2 = chip(svg, 800, 236, '段子手写的？', { s: 24 });
    const k1 = strike(svg, 800 - c1._w / 2 + 16, 800 + c1._w / 2 - 16, 150), k2 = strike(svg, 800 - c2._w / 2 + 16, 800 + c2._w / 2 - 16, 236);
    const lN = L(svg, LX - 34, GY + 32, '奥古斯丁', GOLDT, 24), lY = L(svg, LX + 96, GY + 32, '· 一千六百年前', SOFTT, 20);
    const cT = chip(svg, LX, 150, '十几岁', { s: 22, c: GOLDT });
    // 四十三岁，主教：桌前写书
    const BX = 870, bp = person(svg, { x: BX, y: GY, h: 168, f: -1, beard: true, mitre: true, op: 0 }); bp.pose(tl, 0, 'sit', .01, SIT); bp.face(tl, 0, 'content', .01);
    const top = GY - bp.SH - bp.H * .16, ch = mk('g', { opacity: 0 }, svg); chair(ch, bp, BX, GY, -1); const dk = mk('g', { opacity: 0 }, svg); desk(dk, 650, 826, top, GY); svg.appendChild(bp.outer);
    const qu = quillOn(bp), obk = openBookG(svg, 786, top - 13, 1);
    const stack = [0, 1, 2].map(i => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: 676, y: top - 11 - i * 11, width: 50, height: 10, rx: 2, fill: 'rgba(110,60,50,.85)', stroke: '#e2d6bd', 'stroke-width': 1.6 }, g); g._o = `701 ${top - 6 - i * 11}`; return g; });
    const fly = T(svg, LX + 10, 214, '……但是先别急，不要现在。', { s: 22, c: GOLDT });
    const c43 = chip(svg, BX, 120, '四十三岁', { s: 22, c: GOLDT }), lB = L(svg, BX, GY + 32, '主教', GOLDT, 24);
    const arc = P(svg, `M${LX + 62},146 Q${(LX + BX) / 2},70 ${BX - 72},118`, { c: 'rgba(243,211,140,.6)', w: 2.2, dash: '5 7', op: 0 });

    // 少年跪着祷告，光照下来
    yo.show(tl, tE - 1); yo.breathe(tl, tE - 1, END); on(tl, lt, tE - .9, .8); pulse(tl, lt, tE + .2, 1.07, 2, .8);
    POP(tl, b1, t0 - .1); yo.talk(tl, t0, 1.4); beamIn(tl, bm, t0 + .4, 1.1);
    // 但是先别急：抬手挡住，光停住、往回收
    UNPOP(tl, b1, tNn - .15, .3); POP(tl, b2, tNn + .05); yo.talk(tl, tNn + .1, 1.6);
    yo.pose(tl, tNn + .05, 'kneel', .4, { a1: 128, e1: 16, a2: 40, e2: 90, lean: -4, head: -6 }); yo.face(tl, tNn + .2, 'grin');
    tl.to(bm, { scale: .5, svgOrigin: bm._o, opacity: .55, duration: .7, ease: 'power2.inOut' }, tNn + .3);
    // 不是我编的，也不是段子手写的
    POP(tl, c1, tMe + .1); drawOn(tl, k1, tMe + .75, .35);
    POP(tl, c2, tJk + .1); drawOn(tl, k2, tJk + .7, .35);
    UNPOP(tl, b2, tAu - .3, .35); yo.pose(tl, tAu - .3, 'kneelPray', .5); yo.face(tl, tAu - .2, 'content');
    // 写它的人叫奥古斯丁，一千六百年前的人
    on(tl, lN, tAu + .3, .5); on(tl, lY, tYr + .2, .5);
    fadeOut(tl, [c1, c2, k1, k2], tYr + 1.2, .5);
    // 才十几岁
    popC(tl, cT, tTn - .1);
    // 原样写进书里：右边桌前，戴主教帽的奥古斯丁在写书；少年那句话飞进书里
    fadeOut(tl, [lN, lY], tBk - .9, .5); tl.to(lt, { opacity: .4, duration: .6 }, tBk - .8); tl.to(bm, { opacity: 0, duration: .6 }, tBk - .8);
    on(tl, [ch, dk], tBk - .7, .6); bp.show(tl, tBk - .6, .6); bp.breathe(tl, tBk - .6, END); on(tl, [qu, obk], tBk - .3, .5);
    bp.pose(tl, tBk - .2, 'sit', .4, { a1: 58, e1: 24, a2: 30, e2: 70, lean: 14, head: 22 }); bp.gesture(tl, tBk + .2, 3.2, .3, 3);
    tl.fromTo(fly, { opacity: 0, x: 0, y: 0, scale: 1 }, { opacity: 1, duration: .3, immediateRender: false }, tBk + .1);
    tl.to(fly, { x: 786 - (LX + 10), y: (top - 22) - 214, scale: .18, transformOrigin: '50% 50%', duration: 1.3, ease: 'power2.inOut' }, tBk + .45);
    tl.to(fly, { opacity: 0, duration: .25 }, tBk + 1.6); sparkle(tl, svg, 786, top - 20, tBk + 1.65, { r: 18 });
    // 公开发表：桌上摞起一叠书；四十三岁；主教
    stack.forEach((g, i) => popC(tl, g, tPb + .3 + i * .25, .4));
    popC(tl, c43, tAg); on(tl, arc, tAg + .2, .7); bp.face(tl, tAg + .3, 'smile');
    on(tl, lB, tBi + .3, .5); sparkle(tl, svg, BX - 4, GY - bp.SH - bp.H * .78, tBi + .2, { r: 22 });
  };

  // ════════ 主教的书：“主啊，请让我圣洁，但别太快”——这个毛病，我还想再留一阵 ════════
  // ── 第一幕：一个戴主教帽的人，上任没两年，把一本书举起来；对面几个人看着，吓一跳（这是什么概念？）。
  //    第二幕（书里写着）：一个年轻人跪着，右上一团光：“主啊，请让我圣洁，”——“……但别太快。”（抬手挡）；为什么？
  //    “我怕你答应得太快”：一道光一下子照过来；“一下子把我这个毛病都治好了”：他手里捧着一团暗色的东西（毛病），光照上去，它缩小、变淡；
  //    “而这个毛病，我还想再留一阵”：他转过身去，把它护在怀里，它又长回来；光收回去，在那儿等着。
  //    第三幕：右边一个今天的读者坐着捧书读，书里那一幕暗下去；“有点不对劲”；“这不就是我吗？”
  A.keep1 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBi = OPT(AT, s, 'bish', t0 + 2), tTw = OPT(AT, s, 'two', tBi + .9), tBk = OPT(AT, s, 'book', tTw + 1.2), tYo = OPT(AT, s, 'young', tBk + 2.4),
      tPr = OPT(AT, s, 'pray', tYo + 2.8), tSl = OPT(AT, s, 'slow', tPr + 1.1), tWh = OPT(AT, s, 'why', tSl + 1.7), tFa = OPT(AT, s, 'fast', tWh + 1.6), tF2 = OPT(AT, s, 'fast2', tFa + .9),
      tCu = OPT(AT, s, 'cure', tFa + 1.5), tSk = OPT(AT, s, 'sick', tCu + .9), tS2 = OPT(AT, s, 'sick2', tCu + 2), tKp = OPT(AT, s, 'keep', tS2 + 1), tRd = OPT(AT, s, 'read', tKp + 1.8),
      tOd = OPT(AT, s, 'odd', tRd + 2.3), tMe = OPT(AT, s, 'me', tOd + 1.5), END = tMe + 1.3;
    ground(svg, 40, 960, GY, { a: .3 });
    // 第一幕：一个主教，上任没两年，出了一本书
    const S1 = mk('g', {}, svg);
    const bp = person(S1, { x: 300, y: GY, h: 176, beard: true, mitre: true, op: 0 }); bp.pose(tl, 0, 'stand', .01); bp.face(tl, 0, 'content', .01);
    const bk = closedH(bp.root, 26, 34); bp.hold(bk, 1, 4, -8);
    const crowd = [[640, 132, {}], [740, 142, { dress: true }], [840, 128, {}]].map(([x, h, o]) => { const p = person(S1, { x, y: GY, h, f: -1, op: 0, ...o }); p.face(tl, 0, 'content', .01); return p; });
    const bangs = crowd.map((p, i) => T(S1, [640, 740, 840][i] - 4, GY - [132, 142, 128][i] - 22, '！', { s: 30, c: GOLDT, font: 'Noto Serif SC', wt: 700 }));
    const lBi = L(S1, 300, GY + 32, '主教', GOLDT, 24), cTw = chip(S1, 300, 92, '上任没两年', { s: 22, c: GOLDT });
    // 第二幕：书里写着——年轻的时候这样祷告
    const S2 = mk('g', {}, svg);
    const icon = openBookG(S2, 118, 52, .62), lIc = L(S2, 214, 60, '书里写着', SOFTT, 20);
    const YX = 330, lt = glowW(S2, 700, 80, 44, { a: .85, rays: 10 });
    const bm = beamG(S2, 700, 80, YX + 40, GY - 74, 12, 32, .5);
    const yo = person(S2, { x: YX, y: GY, h: 150, op: 0 }); yo.pose(tl, 0, 'kneelPray', .01); yo.face(tl, 0, 'content', .01);
    const sk = sickH(yo.root, 15); yo.hold(sk, 1, 10, -4);
    const lYo = L(S2, YX, GY + 32, '年轻的时候', SOFTT, 22);
    const b1 = bub(S2, 300, 112, 280, YX, 200, '主啊，请让我圣洁，', { s: 24 }), b2 = bub(S2, 300, 112, 230, YX, 200, '……但别太快。', { s: 24, c: GOLDT });
    const why = qm(S2, YX + 96, 178, 46), lFa = L(S2, 610, 214, '答应得太快', GOLDT, 22), lSk = L(S2, YX + 128, 296, '毛病', SICK, 22);
    const b3 = bub(S2, 250, 112, 330, YX - 10, 200, '……我还想再留一阵。', { s: 24, c: GOLDT });
    // 第三幕：今天的读者
    const RX = 860, rd = person(svg, { x: RX, y: GY, h: 154, f: -1, op: 0 }); rd.pose(tl, 0, 'sit', .01, READ); rd.face(tl, 0, 'content', .01);
    const rch = mk('g', { opacity: 0 }, svg); chair(rch, rd, RX, GY, -1); svg.appendChild(rd.outer);
    const rb = bookH(rd.root, .5); rd.hold(rb, 1, 10, -6);
    const rq = qm(svg, RX + 8, 150, 40), th = bubble(svg, 640, 94, 330, 74, RX - 40, 186, { kind: 'think', t: '这不就是我吗？', s: 26, c: THINK });

    // 第一幕
    bp.show(tl, tE - .1); bp.breathe(tl, tE, tYo); crowd.forEach((p, i) => { p.show(tl, tE + i * .12, .6); p.breathe(tl, tE, tYo); });
    on(tl, lBi, tBi + .35, .5); bp.gesture(tl, tBi, 1.6, .3, 2);
    popC(tl, cTw, tTw + .1);
    bp.pose(tl, tBk - .05, 'stand', .45, { a1: 150, e1: 16, a2: -6, e2: 10, head: -6 }); popC(tl, bk, tBk + .1);
    crowd.forEach((p, i) => { p.face(tl, tBk + .35 + i * .15, 'wow'); p.pose(tl, tBk + .35 + i * .15, 'stand', .35, { lean: -6, head: -8 }); popC(tl, bangs[i], tBk + .4 + i * .15, .4); });
    fadeOut(tl, S1, tYo - .45, .5);
    // 第二幕：年轻的时候
    popC(tl, icon, tYo + .1, .4); on(tl, lIc, tYo + .3, .4);
    yo.show(tl, tYo); yo.breathe(tl, tYo, END); on(tl, lt, tYo + .1, .8); pulse(tl, lt, tYo + .9, 1.07, 2, .8); on(tl, lYo, tYo + .6, .5);
    POP(tl, b1, tPr - .45); yo.talk(tl, tPr - .4, 1.3);
    UNPOP(tl, b1, tSl - .15, .3); POP(tl, b2, tSl + .05); yo.talk(tl, tSl + .1, 1);
    yo.pose(tl, tSl + .05, 'kneel', .4, { a1: 128, e1: 16, a2: 40, e2: 90, lean: -4, head: -6 }); yo.face(tl, tSl + .2, 'grin');
    // 为什么？
    UNPOP(tl, b2, tWh, .3); POP(tl, why, tWh + .15); yo.pose(tl, tWh + .1, 'kneelPray', .5); yo.face(tl, tWh + .2, 'content');
    // 我怕你答应得太快：光一下子照过来
    fadeOut(tl, why, tFa - .1, .3); fadeOut(tl, lYo, tFa, .4);
    beamIn(tl, bm, tFa + .2, .45); pulse(tl, lt, tFa + .2, 1.18, 1, .3); on(tl, lFa, tF2 + .1, .4);
    // 一下子把我这个毛病都治好了：他捧着一团暗色的东西；光照上去，它缩小、变淡
    yo.pose(tl, tCu, 'kneel', .4, { a1: 66, e1: 70, a2: 58, e2: 76, lean: 4, head: 14 }); popC(tl, sk, tCu + .25, .45); yo.face(tl, tCu + .3, 'worry');
    on(tl, lSk, tSk + .1, .4); fadeOut(tl, lFa, tSk, .4);
    tl.to(sk._b, { scale: .5, opacity: .45, transformOrigin: '50% 50%', duration: .9, ease: 'power2.in' }, tSk + .4);
    // 而这个毛病，我还想再留一阵：转过身，护在怀里，它又长回来；光收回去，在那儿等着
    yo.turn(tl, tS2, -1, .4); yo.pose(tl, tS2 + .05, 'kneel', .45, { a1: 46, e1: 80, a2: 52, e2: 74, lean: 18, head: 24 });
    tl.to(sk._b, { scale: 1, opacity: 1, transformOrigin: '50% 50%', duration: .6, ease: 'power2.out' }, tS2 + .3);
    tl.to(bm, { scale: .4, svgOrigin: bm._o, opacity: .45, duration: .9, ease: 'power2.inOut' }, tS2 + .4);
    fadeOut(tl, lSk, tKp - .2, .4); POP(tl, b3, tKp); yo.talk(tl, tKp + .1, 1.4); yo.face(tl, tKp + .1, 'grin');
    // 第三幕：今天的读者
    UNPOP(tl, b3, tRd - .25, .3); tl.to(S2, { opacity: .3, duration: .6 }, tRd - .15);
    on(tl, rch, tRd - .1, .5); rd.show(tl, tRd, .6); popC(tl, rb, tRd + .2); rd.breathe(tl, tRd, END);
    rd.face(tl, tOd - .7, 'frown'); POP(tl, rq, tOd - .5); tl.to(rq, { y: -5, duration: .5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tOd - .2);
    fadeOut(tl, rq, tMe - .2, .3); POP(tl, th, tMe); rd.face(tl, tMe + .1, 'wow'); tl.to(S2, { opacity: .7, duration: .6 }, tMe + .2);
  };

  // ════════ 这本书买的人多，真正读完的却很少 ════════
  // ── 一排六个人，一个接一个手里多了一本书（买的人多）；头上一条读书进度：只有一个人走到头（打钩），其他人刚开个头就停了；
  //    原因很简单：上头一本打开的书——“太不像一本自传了”
  A.buy1 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFw = OPT(AT, s, 'few', t0 + 1.9), tWy = OPT(AT, s, 'why', tFw + 2.1), tOp = OPT(AT, s, 'open', tWy + 1), tAu = OPT(AT, s, 'auto', tOp + 1.2), END = tAu + 1.6;
    ground(svg, 40, 960, GY, { a: .3 });
    const X = [150, 280, 410, 560, 690, 820], HH = [146, 140, 152, 138, 148, 142], PCT = [.08, 1, .05, .12, .03, .06];
    const ppl = X.map((x, i) => {
      const p = person(svg, { x, y: GY, h: HH[i], op: 0, f: i < 3 ? 1 : -1, dress: i === 1 || i === 4 }); p.face(tl, 0, 'content', .01);
      const b = closedH(p.root); p.hold(b, 1, 6, -2);
      const yb = GY - HH[i] - 30, bar = mk('g', { opacity: 0 }, svg);
      mk('rect', { x: x - 32, y: yb, width: 64, height: 8, rx: 4, fill: 'rgba(255,255,255,.06)', stroke: SOFTT, 'stroke-width': 1.2 }, bar);
      const fl = mk('rect', { x: x - 31, y: yb + 1, width: 62, height: 6, rx: 3, fill: PCT[i] === 1 ? 'rgba(243,211,140,.9)' : 'rgba(205,191,163,.7)' }, bar); gsap.set(fl, { scaleX: 0, svgOrigin: `${x - 31} ${yb + 4}` });
      return { p, b, bar, fl, x, yb };
    });
    const done = ok(svg, X[1], ppl[1].yb - 26, 30);
    const lBuy = L(svg, 485, GY + 32, '买的人多', GOLDT, 24), lFew = L(svg, 485, GY + 32, '读完的却很少', GOLDT, 24);
    const big = openBookG(svg, 420, 84, 1.5), cA = chip(svg, 650, 84, '太不像一本自传了', { s: 22, c: GOLDT });

    ppl.forEach(({ p }, i) => { p.show(tl, tE - .9 + i * .06, .6); p.breathe(tl, tE - .9, END); });
    ppl.forEach(({ p, b }, i) => { popC(tl, b, t0 + .1 + i * .18, .4); p.pose(tl, t0 + .05 + i * .18, 'stand', .35, { a1: 40, e1: 64, head: 10 }); });
    on(tl, lBuy, t0 + .4, .5);
    // 真正读完的却很少
    fadeOut(tl, lBuy, tFw - .15, .3); on(tl, lFew, tFw + .3, .5);
    ppl.forEach(({ bar, fl }, i) => { on(tl, bar, tFw + .05 + i * .06, .3); tl.to(fl, { scaleX: PCT[i], duration: PCT[i] === 1 ? 1.4 : .5, ease: 'power1.inOut' }, tFw + .35 + i * .06); });
    POP(tl, done, tFw + 1.8); ppl[1].p.face(tl, tFw + 1.8, 'smile');
    ppl.forEach(({ p }, i) => { if (i !== 1) { p.face(tl, tFw + 1 + i * .1, i % 2 ? 'tired' : 'sad'); p.pose(tl, tFw + 1 + i * .1, 'stand', .5, { a1: 8, e1: 18, head: 14 }); } });
    // 原因很简单：它的开头，太不像一本自传了
    tl.to(ppl.filter((o, i) => i !== 1).map(o => o.bar), { opacity: .35, duration: .5 }, tWy);
    POP(tl, big, tOp + .1); popC(tl, cA, tAu + .1);
  };

  // ════════ 你翻开第一页：以为会看到“我是出生在一个北非的小城”，结果第一句是“主，你是伟大的” ════════
  // ── 左边一个人坐着，翻开书；右边放大的第一页。他想：“我是出生在一个北非的小城……”
  //    结果第一页上：主，你是伟大的，你应受一切赞美。连着翻好几页：没有故事，没有人物；
  //    书页上只有一个小小的人跪着，对着一团光说话（神只画成光）；还问了一些奇怪的问题（问号）：
  //    我是先呼求你，还是先认识你？你充满天地——一个“天地”的框，光把它撑满、溢出去：那天地装得下你吗？
  A.page1 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTh = OPT(AT, s, 'think', t0 + 1.5), tTw = OPT(AT, s, 'town', tTh + 1.2), tFi = OPT(AT, s, 'first', tTw + 2.6), tGr = OPT(AT, s, 'great', tFi + 1.5),
      tPs = OPT(AT, s, 'praise', tGr + 1.4), tPg = OPT(AT, s, 'pages', tPs + 1.7), tNs = OPT(AT, s, 'nost', tPg + 1.2), tNp = OPT(AT, s, 'nop', tNs + 1), tTk = OPT(AT, s, 'talk', tNp + 1.1),
      tOd = OPT(AT, s, 'odd', tTk + 2.5), tQ1 = OPT(AT, s, 'q1', tOd + 2.8), tQ1b = OPT(AT, s, 'q1b', tQ1 + 1.4), tQ2 = OPT(AT, s, 'q2', tQ1b + 1.5), tQ3 = OPT(AT, s, 'q3', tQ2 + 1.1), END = tQ3 + 1.7;
    ground(svg, 40, 960, GY, { a: .3 });
    // 读的人
    const RX = 170, rd = person(svg, { x: RX, y: GY, h: 158, op: 0 }); rd.pose(tl, 0, 'sit', .01, READ); rd.face(tl, 0, 'content', .01);
    const rch = mk('g', { opacity: 0 }, svg); chair(rch, rd, RX, GY, 1); svg.appendChild(rd.outer);
    const cb = closedH(rd.root, 24, 30); rd.hold(cb, 1, 10, -6); const ob = bookH(rd.root, .5); rd.hold(ob, 1, 10, -6);
    const th = bubble(svg, 205, 90, 300, 80, RX + 10, 176, { kind: 'think', t: '我是出生在一个北非的小城……', s: 19, c: THINK });
    // 放大的第一页（翻页绕左边的书脊）
    const PX = 372, PY = 30, PW = 480, PH = 292, CX = PX + PW / 2, pg = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: PX, y: PY, width: PW, height: PH, rx: 6, fill: 'rgba(22,19,16,.94)', stroke: '#e9dcc0', 'stroke-width': 1.8 }, pg);
    mk('rect', { x: PX + 10, y: PY + 10, width: PW - 20, height: PH - 20, rx: 4, fill: 'none', stroke: 'rgba(233,220,192,.22)', 'stroke-width': 1 }, pg);
    const hd = T(pg, CX, PY + 40, '第 一 页', { s: 18, c: 'rgba(233,220,192,.6)', font: 'Noto Serif SC', wt: 500, ls: '0.2em' }); gsap.set(hd, { opacity: 1 });
    const q1 = T(pg, CX, PY + 122, '主，你是伟大的，', { s: 38, c: GOLDT, font: 'Noto Serif SC', wt: 700 }), q2 = T(pg, CX, PY + 182, '你应受一切赞美。', { s: 38, c: GOLDT, font: 'Noto Serif SC', wt: 700 });
    const lines = mk('g', { opacity: 0 }, pg); [300, 380, 340, 400, 260, 360].forEach((w, i) => mk('rect', { x: CX - w / 2, y: PY + 70 + i * 30, width: w, height: 7, rx: 3.5, fill: 'rgba(233,220,192,.16)' }, lines));
    // 没有故事，没有人物
    const cS = chip(svg, 928, 120, '没有故事', { s: 20 }), cP = chip(svg, 928, 176, '没有人物', { s: 20 });
    // 书页上：一个小小的人跪着，对着一团光说话
    const FX = PX + 130, sm = person(svg, { x: FX, y: PY + PH - 34, h: 84, op: 0 }); sm.pose(tl, 0, 'kneelUp', .01); sm.face(tl, 0, 'content', .01);
    const LXp = PX + 372, LYp = PY + 100, pl = glowW(svg, LXp, LYp, 28, { a: .9, rays: 8 });
    const talk = P(svg, `M${FX + 26},${PY + PH - 100} Q${FX + 150},${PY + 120} ${LXp - 40},${LYp + 18}`, { c: 'rgba(243,211,140,.75)', w: 3, dash: '2 9', op: 0 });
    const qs = [[FX - 46, PY + PH - 132], [FX + 52, PY + PH - 150], [FX + 6, PY + PH - 186]].map(([x, y]) => qm(svg, x, y, 30));
    const QX = PX + 150, w1 = T(svg, QX, PY + 66, '我是先呼求你，', { s: 26 }), w2 = T(svg, QX, PY + 104, '还是先认识你？', { s: 26 });
    const w3 = T(svg, QX, PY + 66, '你充满天地，', { s: 26 }), w4 = T(svg, QX, PY + 104, '那天地装得下你吗？', { s: 26, c: GOLDT });
    const box = mk('g', { opacity: 0 }, svg); mk('rect', { x: LXp - 74, y: LYp - 62, width: 148, height: 124, rx: 4, fill: 'none', stroke: SOFTT, 'stroke-width': 2, 'stroke-dasharray': '6 5' }, box);
    const lBox = L(svg, LXp, LYp + 88, '天地', SOFTT, 22);

    // 翻开第一页
    on(tl, rch, tE - .2, .5); rd.show(tl, tE - .1); rd.breathe(tl, tE, END); popC(tl, cb, tE + .1, .4);
    fadeOut(tl, cb, t0 + .5, .15); popC(tl, ob, t0 + .55, .35);
    tl.fromTo(pg, { opacity: 0, scale: .9, svgOrigin: `${CX} ${PY + PH / 2}` }, { opacity: 1, scale: 1, svgOrigin: `${CX} ${PY + PH / 2}`, duration: .6, ease: 'power2.out', immediateRender: false }, t0 + .75);
    // 你以为会看到：我是出生在一个北非的小城……
    rd.face(tl, tTh + .2, 'smile'); POP(tl, th, tTw - .1);
    // 结果第一句是：主，你是伟大的，你应受一切赞美
    UNPOP(tl, th, tFi - .1, .35); rd.face(tl, tFi + .2, 'blank');
    on(tl, q1, tGr, .6); on(tl, q2, tPs, .6); rd.face(tl, tPs + .4, 'wow');
    // 然后连着好几页：翻、翻、翻
    [0, .5, 1].forEach((k, i) => {
      const t = tPg + .15 + k;
      tl.to(pg, { scaleX: 0, svgOrigin: `${PX} ${PY + PH / 2}`, duration: .17, ease: 'power2.in' }, t);
      if (!i) { tl.set([q1, q2, hd], { opacity: 0 }, t + .17); tl.set(lines, { opacity: 1 }, t + .17); }
      tl.to(pg, { scaleX: 1, svgOrigin: `${PX} ${PY + PH / 2}`, duration: .17, ease: 'power2.out' }, t + .17);
    });
    rd.face(tl, tPg + .3, 'blank');
    popC(tl, cS, tNs + .1, .4); popC(tl, cP, tNp + .1, .4);
    // 就一个人在那儿和神对话
    tl.to(lines, { opacity: .25, duration: .5 }, tTk - .1);
    sm.show(tl, tTk + .1, .6); sm.breathe(tl, tTk, END); on(tl, pl, tTk + .2, .7); pulse(tl, pl, tTk + 1, 1.1, 2, .7); on(tl, talk, tTk + .7, .8);
    sm.talk(tl, tTk + .6, 1.6);
    // 还问了一些奇怪的问题
    qs.forEach((q, i) => POP(tl, q, tOd + .2 + i * .3)); rd.face(tl, tOd + .3, 'frown');
    fadeOut(tl, [cS, cP], tOd + .4, .4);
    // 我是先呼求你，还是先认识你？
    fadeOut(tl, qs, tQ1 - .3, .3); fadeOut(tl, talk, tQ1 - .3, .3);
    on(tl, w1, tQ1, .4); on(tl, w2, tQ1b, .4); sm.talk(tl, tQ1, 2.6);
    // 你充满天地：一个“天地”的框，光把它撑满；那天地装得下你吗？光溢出去
    fadeOut(tl, [w1, w2], tQ2 - .25, .25); on(tl, w3, tQ2, .4);
    on(tl, box, tQ2 + .2, .4); on(tl, lBox, tQ2 + .35, .4);
    tl.to(pl, { scale: 2.3, svgOrigin: `${LXp} ${LYp}`, duration: 1, ease: 'power2.out' }, tQ2 + .3);
    on(tl, w4, tQ3, .4); tl.to(pl, { scale: 3.6, svgOrigin: `${LXp} ${LYp}`, duration: 1.2, ease: 'power2.out' }, tQ3 + .1); rd.face(tl, tQ3 + .3, 'worry');
  };
})();
