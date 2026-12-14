// 第三讲（视频03：翻开第一页）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13/16/17/20.js（FIG13H … FIG20H）和 fig7.js（FIG7H）的画法；
// 挂到 window.ANIMS 上，self3_ax.js 里的旁白卡用 { anim: '名字', s: {at, 各步的时刻…} }（aside.js）。
// 神只画成光；比喻里代表神的那一方（债主、电话那头）也只画成光。例子都是真实的事：日常生活、圣经里的事、奥古斯丁自己写下的事。
// 字（小标签、卡片上的话）都等说到的时候才出来。
(function () {
  const { mk, text } = window.AH;
  const { person, ground, bubble, POP, UNPOP, sparkle, base, OPT, desk, chair, house, zzz, hearts, haha } = window.FIG;
  const { fadeOut, crown, heartG, X, OK } = window.FIG13H;
  const { tEnter, P, on, bedG, quiltG, heartGold, heartEmpty } = window.FIG16H;
  const { coinG, clockG, held, calendarG, openBookG, podiumG, cloudG, arrowP } = window.FIG17H;
  const { L, phoneH, bookH, scrollH } = window.FIG20H;
  const { drawOn, bub, qm, xx, ok, glowW, pulse, arcs, send, bottleG, jagP } = window.FIG7H;
  const A = window.ANIMS;
  const GOLDT = '#f3d38c', SOFTT = '#cdbfa3', COOLT = '#b9c6da', REDT = '#e0685a', DUSTC = '#9a8f80', INKT = '#e8dcc4';

  // ── 小零件 ──
  const starD = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ',' + (y + q * Math.sin(a)).toFixed(1); } return d + 'Z'; };
  // 盖章：斜着的红框 + 字；stampIn 让它从大到小“砸”下来
  const stamp = (svg, x, y, t, o = {}) => { const s = o.s || 28, w = t.length * s * 1.16 + 28, g = mk('g', { opacity: 0 }, svg), r = mk('g', { transform: `rotate(${o.rot ?? -10} ${x} ${y})` }, g);
    mk('rect', { x: x - w / 2, y: y - s * .86, width: w, height: s * 1.72, rx: 8, fill: 'rgba(224,104,90,.14)', stroke: REDT, 'stroke-width': 3 }, r);
    text(r, x, y + s * .36, t, { s, c: REDT, font: 'Noto Serif SC', wt: 700, ls: '0.12em' }); g._o = `${x} ${y}`; return g; };
  // 人身上（person.root 里）的小东西：按自己的中心弹出来（svgOrigin 是整张图的坐标，套在人身上会偏）
  const popC = (tl, g, t, d = .5) => tl.fromTo(g, { opacity: 0, scale: .5, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, transformOrigin: '50% 50%', duration: d, ease: 'back.out(2)', immediateRender: false }, t);
  const stampIn = (tl, g, t) => tl.fromTo(g, { opacity: 0, scale: 1.9, svgOrigin: g._o }, { opacity: 1, scale: 1, svgOrigin: g._o, duration: .26, ease: 'power3.in', immediateRender: false }, t);
  // 小图标（中心 (x, y)，二十来个单位大）
  const IC = {
    case: (g, x, y, c = GOLDT) => { mk('rect', { x: x - 11, y: y - 5, width: 22, height: 15, rx: 2, fill: 'rgba(242,211,140,.14)', stroke: c, 'stroke-width': 1.8 }, g); P(g, `M${x - 4},${y - 5} L${x - 4},${y - 9} L${x + 4},${y - 9} L${x + 4},${y - 5} M${x - 11},${y + 2} L${x + 11},${y + 2}`, { c, w: 1.5 }); },
    star: (g, x, y, c = GOLDT) => mk('path', { d: starD(x, y, 11), fill: 'rgba(242,211,140,.25)', stroke: c, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, g),
    school: (g, x, y, c = GOLDT) => P(g, `M${x - 11},${y + 10} L${x - 11},${y - 1} L${x},${y - 8} L${x + 11},${y - 1} L${x + 11},${y + 10} Z M${x - 3},${y + 10} L${x - 3},${y + 4} L${x + 3},${y + 4} L${x + 3},${y + 10} M${x},${y - 8} L${x},${y - 15} L${x + 7},${y - 13} L${x},${y - 11}`, { c, w: 1.6 }),
    cap: (g, x, y, c = GOLDT) => P(g, `M${x - 14},${y - 3} L${x},${y - 9} L${x + 14},${y - 3} L${x},${y + 3} Z M${x - 8},${y} L${x - 8},${y + 7} Q${x},${y + 12} ${x + 8},${y + 7} L${x + 8},${y} M${x + 14},${y - 3} L${x + 14},${y + 7}`, { c, w: 1.7, fill: 'rgba(242,211,140,.16)' }),
    rings: (g, x, y, c = GOLDT) => { mk('circle', { cx: x - 5, cy: y + 3, r: 7, fill: 'none', stroke: c, 'stroke-width': 1.9 }, g); mk('circle', { cx: x + 5, cy: y + 3, r: 7, fill: 'none', stroke: c, 'stroke-width': 1.9 }, g); mk('path', { d: `M${x + 2},${y - 8} l3,-4 l3,4 l-3,3 Z`, fill: 'rgba(207,224,255,.7)', stroke: '#cfe0ff', 'stroke-width': 1.1 }, g); },
    home: (g, x, y, c = GOLDT) => P(g, `M${x - 12},${y + 10} L${x - 12},${y - 1} L${x},${y - 11} L${x + 12},${y - 1} L${x + 12},${y + 10} Z M${x - 3},${y + 10} L${x - 3},${y + 3} L${x + 3},${y + 3} L${x + 3},${y + 10}`, { c, w: 1.6, fill: 'rgba(242,211,140,.14)' }),
    book: (g, x, y, c = GOLDT) => { mk('rect', { x: x - 10, y: y - 13, width: 20, height: 26, rx: 2, fill: 'rgba(242,211,140,.16)', stroke: c, 'stroke-width': 1.8 }, g); P(g, `M${x - 6},${y - 13} L${x - 6},${y + 13} M${x - 2},${y - 5} L${x + 6},${y - 5} M${x - 2},${y + 1} L${x + 6},${y + 1}`, { c, w: 1.3 }); },
  };
  // 小卡片：圆角框 + 字（可带一个小图标），_o 在中心
  const chip = (svg, x, y, t, o = {}) => { const s = o.s || 20, iw = o.icon ? 30 : 0, w = o.w || t.length * s * 1.1 + 30 + iw, h = o.h || s * 1.9, c = o.c || SOFTT, g = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: h / 2.4, fill: o.fill || 'rgba(14,16,24,.9)', stroke: o.bc || c, 'stroke-width': 2 }, g);
    if (o.icon) o.icon(g, x - w / 2 + 25, y);
    text(g, x + iw / 2, y + s * .36, t, { s, c, font: 'LXGW WenKai', wt: 400, ls: '0.06em' }); g._o = `${x} ${y}`; g._w = w; return g; };
  // 拍手：从 t0 到 t1，两只手一合一开
  const clap = (tl, p, t0, t1, k = .3) => { for (let t = t0; t < t1 - k; t += k) { p.to(tl, t, k * .45, { a1: 44, e1: 98, a2: 46, e2: 92 }); p.to(tl, t + k * .5, k * .45, { a1: 54, e1: 50, a2: 52, e2: 56 }); } };
  // 一棵树：树干 + 三团树冠（solid：树干涂实，能挡住树后面的人）
  const treeG = (par, x, gy, s = 1, o = {}) => { const g = mk('g', { opacity: 0 }, par), tw = (o.solid ? 15 : 9) * s;
    mk('path', { d: `M${x - tw},${gy} Q${x - tw * .6},${gy - 70 * s} ${x - tw * .8},${gy - 122 * s} L${x + tw * .8},${gy - 122 * s} Q${x + tw * .6},${gy - 70 * s} ${x + tw},${gy} Z`, fill: o.solid ? 'rgb(44,37,32)' : 'rgba(160,136,104,.12)', stroke: '#a08868', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x - 4 * s},${gy - 110 * s} L${x - 40 * s},${gy - 150 * s} M${x + 4 * s},${gy - 116 * s} L${x + 36 * s},${gy - 156 * s}`, { c: '#a08868', w: 3 });
    // 树冠：先描三团的外边（粗线），再用不透明的深绿把里面盖上——只剩一整团的外轮廓，里面不露交叉的线
    const E = [[-50, -170, 58, 42], [30, -180, 62, 46], [-8, -214, 56, 40]];
    E.forEach(([dx, dy, rx, ry]) => mk('ellipse', { cx: x + dx * s, cy: gy + dy * s, rx: rx * s, ry: ry * s, fill: 'none', stroke: o.c || '#8fbf8a', 'stroke-width': 4.4 }, g));
    E.forEach(([dx, dy, rx, ry]) => mk('ellipse', { cx: x + dx * s, cy: gy + dy * s, rx: rx * s, ry: ry * s, fill: o.fill || 'rgb(36,54,37)' }, g));
    [[-62, -176, 1], [-30, -200, -1], [18, -222, 1], [44, -186, -1], [6, -160, 1], [-14, -238, -1]].forEach(([dx, dy, k]) => P(g, `M${x + dx * s},${gy + dy * s} q${8 * s},${-7 * s * k} ${16 * s},0`, { c: 'rgba(143,191,138,.4)', w: 1.8 }));
    g._o = `${x} ${gy}`; return g; };
  // 画出来的大叉（两笔，圆头），中心 (x, y)、半径 r；drawX 一笔一笔画上去
  const crossX = (svg, x, y, r = 50, c = REDT) => { const g = mk('g', { opacity: 0 }, svg);
    g._p = [P(g, `M${x - r},${y - r} L${x + r},${y + r}`, { c, w: 9 }), P(g, `M${x + r},${y - r} L${x - r},${y + r}`, { c, w: 9 })]; g._o = `${x} ${y}`; return g; };
  const drawX = (tl, g, t) => { tl.set(g, { opacity: 1 }, t); g._p.forEach((p, i) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', 1); gsap.set(p, { strokeDashoffset: 1.01 }); tl.to(p, { strokeDashoffset: 0, duration: .22, ease: 'power2.in' }, t + i * .2); }); };
  // 酒瓶（底中心 x, gy）：圆肩长颈、一张标签
  const wineG = (par, x, gy, c = '#8fbf8a') => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 10},${gy} L${x - 10},${gy - 30} Q${x - 10},${gy - 40} ${x - 4},${gy - 44} L${x - 4},${gy - 58} L${x + 4},${gy - 58} L${x + 4},${gy - 44} Q${x + 10},${gy - 40} ${x + 10},${gy - 30} L${x + 10},${gy} Z`, fill: 'rgba(80,120,80,.45)', stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g);
    mk('rect', { x: x - 7, y: gy - 24, width: 14, height: 12, rx: 1.5, fill: 'rgba(242,227,194,.55)', stroke: 'none' }, g);
    mk('rect', { x: x - 5, y: gy - 62, width: 10, height: 5, rx: 1, fill: 'rgba(160,120,80,.7)', stroke: 'none' }, g); g._o = `${x} ${gy - 30}`; return g; };
  const fruit = (par, x, y, r = 7) => mk('circle', { cx: x, cy: y, r, fill: 'rgba(229,140,106,.6)', stroke: '#e58c6a', 'stroke-width': 1.8 }, par);
  // 蛇：盘在树枝上，头朝右
  const snakeG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - 70 * s},${y + 14 * s} q${18 * s},${-20 * s} ${36 * s},0 t${36 * s},0 t${28 * s},${-8 * s}`, { c: '#9fd39a', w: 5 * s });
    mk('ellipse', { cx: x + 34 * s, cy: y + 4 * s, rx: 10 * s, ry: 6.5 * s, fill: 'rgba(159,211,154,.55)', stroke: '#9fd39a', 'stroke-width': 2 }, g);
    mk('circle', { cx: x + 37 * s, cy: y + 2 * s, r: 1.8 * s, fill: '#1a1a1a' }, g);
    g._tg = P(g, `M${x + 44 * s},${y + 6 * s} l${8 * s},0 l${4 * s},${-3 * s} m${-4 * s},${3 * s} l${4 * s},${3 * s}`, { c: REDT, w: 1.6 }); g._o = `${x} ${y}`; return g; };
  // 宝座（人坐在 x，朝 f 那边；靠背在身后）
  const throneG = (par, p, x, gy, f = -1) => { const g = mk('g', { opacity: 0 }, par), H = p.H, sy = gy - p.SH, bx = x - f * H * .13, bx2 = bx - f * 30, fx = x + f * H * .16, top = sy - H * .56;
    mk('path', { d: `M${bx},${sy} L${bx},${top + 12} Q${bx},${top} ${(bx + bx2) / 2},${top - 10} Q${bx2},${top} ${bx2},${top + 12} L${bx2},${gy}`, fill: 'rgba(242,211,140,.1)', stroke: GOLDT, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    P(g, `M${fx},${sy} L${bx},${sy} M${fx},${sy} L${fx},${gy} M${bx},${sy} L${bx},${gy}`, { c: GOLDT, w: 3.4 });
    mk('circle', { cx: (bx + bx2) / 2, cy: top - 18, r: 6, fill: 'rgba(242,211,140,.4)', stroke: GOLDT, 'stroke-width': 2 }, g); return g; };
  // 一串光点：从 (x0, y0) 飘到 (x1, y1)（先横后落，像吹过去的一口气）
  const breathFlow = (tl, svg, x0, y0, x1, y1, t, d = 1.6, n = 9, c = '#fff1c8') => { for (let i = 0; i < n; i++) {
    const e = mk('circle', { cx: x0, cy: y0, r: 3.4 - (i % 3) * .7, fill: c, opacity: 0 }, svg), t1 = t + i * d / n * .9;
    tl.fromTo(e, { opacity: 0, x: 0, y: 0 }, { opacity: .95, duration: .2, immediateRender: false }, t1);
    tl.to(e, { x: x1 - x0 + ((i % 3) - 1) * 6, duration: d * .8, ease: 'sine.inOut' }, t1); tl.to(e, { y: y1 - y0 + ((i % 2) - .5) * 6, duration: d * .8, ease: 'power1.in' }, t1);
    tl.to(e, { opacity: 0, duration: .25 }, t1 + d * .8 - .1); } };

  // ════════ 靠说话吃饭的人：给皇帝写颂词 ════════
  // ── 宫里：右边皇帝坐在宝座上；中间奥古斯丁捧着稿子念：“陛下英明，陛下伟大！”皇帝点头；
  //    气泡上“砸”下一个红章：谎话；他自己冒汗；左边的朝臣一边鼓掌一边笑——心里都知道是谎话
  A.podium3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTa = OPT(AT, s, 'talk', t0 + 1.8), tEm = OPT(AT, s, 'emp', tTa + 3.8), tPr = OPT(AT, s, 'praise', tEm + 2.1), tLi = OPT(AT, s, 'lie', tPr + 2.1),
      tLw = OPT(AT, s, 'liar', tLi + 1.6), tCl = OPT(AT, s, 'clap', tLw + 1.3), tKn = OPT(AT, s, 'know', tCl + .6), END = tKn + 1.8;
    ground(svg, 40, 960, GY, { a: .3 });
    // 宫殿：上面一道横梁、几根柱子（很淡），宝座前一条红地毯
    const pal = mk('g', { opacity: 0 }, svg);
    P(pal, 'M30,28 L970,28 M30,40 L970,40', { c: 'rgba(242,211,140,.22)', w: 2 });
    [64, 384, 664, 944].forEach(x => { mk('rect', { x: x - 11, y: 40, width: 22, height: GY - 40, fill: 'rgba(242,211,140,.035)', stroke: 'rgba(242,211,140,.16)', 'stroke-width': 1.6 }, pal);
      P(pal, `M${x - 17},46 L${x + 17},46 M${x - 17},${GY - 6} L${x + 17},${GY - 6}`, { c: 'rgba(242,211,140,.2)', w: 2 }); });
    mk('path', { d: `M452,${GY} L900,${GY} L914,${GY + 13} L438,${GY + 13} Z`, fill: 'rgba(170,64,56,.3)', stroke: 'rgba(224,104,90,.42)', 'stroke-width': 1.4 }, pal);
    const em = person(svg, { x: 820, y: GY, h: 166, f: -1, op: 0 }); em.pose(tl, 0, 'sit', .01, { a1: 30, e1: 44, a2: 20, e2: 50 }); em.face(tl, 0, 'content', .01);
    const thr = throneG(svg, em, 820, GY, -1); svg.appendChild(em.outer);
    gsap.set(crown(em.headG, 0, -em.HR * .8, em.HR / 25), { opacity: 1 });
    const lEm = L(svg, 820, GY + 32, '皇帝', GOLDT, 22);
    const cs = [[96, 146], [176, 138, { dress: true }], [256, 152]].map(([x, h, o]) => { const p = person(svg, { x, y: GY, h, op: 0, ...(o || {}) }); p.face(tl, 0, 'neutral', .01); return p; });
    const au = person(svg, { x: 520, y: GY, h: 172, beard: true, op: 0 }); au.pose(tl, 0, 'stand', .01, { a1: 58, e1: 56, a2: 46, e2: 64 }); au.face(tl, 0, 'neutral', .01);
    const sc = scrollH(au.root, 50, 34); au.hold(sc, 1, 14, -8);
    const ar = arcs(svg, 550, GY - 150, 1, 3, 12, '#e2d6bd');
    const lTa = L(svg, 520, GY + 32, '靠说话吃饭', SOFTT, 22);
    const b1 = bub(svg, 600, 84, 300, 560, 176, '陛下英明，陛下伟大！', { s: 24, c: GOLDT });
    const stp = stamp(svg, 716, 70, '谎话', { s: 28, rot: -12 });
    const thk = bubble(svg, 176, 98, 200, 56, 176, 176, { kind: 'think', t: '知道是谎话', s: 22, c: COOLT });

    on(tl, pal, tE - .4, .8); cs.forEach((p, i) => { p.show(tl, tE - .2 + i * .12); p.breathe(tl, tE, END); });
    au.show(tl, tE - .25); on(tl, sc, tE - .1, .3); au.breathe(tl, tE, END);
    au.talk(tl, tTa, Math.max(1, tEm - tTa - .4)); send(tl, ar, tTa + .1, 3, .8); on(tl, lTa, tTa + .3, .5);
    on(tl, thr, tEm - .2, .6); em.show(tl, tEm - .1); em.breathe(tl, tEm, END); on(tl, lEm, tEm + .3, .5); fadeOut(tl, lTa, tEm + .2, .4);
    au.face(tl, tEm + .3, 'smile');
    au.pose(tl, tPr - .25, 'stand', .4, { a1: 58, e1: 56, a2: 132, e2: 12, head: -6 }); POP(tl, b1, tPr); au.talk(tl, tPr, 1.4, 'talk', 'grin');
    em.face(tl, tPr + .5, 'happy'); em.nod(tl, tPr + .6, 2, 8);
    au.pose(tl, tLi, 'stand', .5, { a1: 58, e1: 56, a2: 46, e2: 64, head: 0 }); au.face(tl, tLi + .3, 'worry');
    stampIn(tl, stp, tLw); au.sweat(tl, tLw + .3);
    cs.forEach((p, i) => { p.face(tl, tCl - .1 + i * .08, 'grin'); clap(tl, p, tCl + i * .07, END); });
    POP(tl, thk, tKn + .1);
  };

  // ════════ 小孩子学说话：第一句话全是爸妈教的 ════════
  // ── 妈妈蹲着教“妈—妈”，小孩跟着说“妈…妈！”；爸爸一遍一遍地教“爸—爸”，小孩又学会了“爸…爸！”。
  //    右边：修辞学教授奥古斯丁，到了光面前跪下来，像小孩一样学着说：“耶和华…本为大……”
  A.baby3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFi = OPT(AT, s, 'first', t0 + 3.2), tPa = OPT(AT, s, 'parents', tFi + 3.4), tAu = OPT(AT, s, 'aug', tPa + 2.4), tPf = OPT(AT, s, 'prof', tAu + 3.2), tLe = OPT(AT, s, 'learn', tPf + 1.9), END = tLe + 3.2;
    ground(svg, 40, 960, GY, { a: .3 });
    const FAM = mk('g', {}, svg);
    const mom = person(FAM, { x: 300, y: GY, h: 174, dress: true, op: 0 }); mom.pose(tl, 0, 'squat', .01, { a1: 62, e1: 30, a2: 52, e2: 40 }); mom.face(tl, 0, 'smile', .01);
    const kid = person(FAM, { x: 446, y: GY, h: 92, kind: 'child', hair: true, f: -1, op: 0 }); kid.pose(tl, 0, 'stand', .01, { a1: 30, e1: 20, a2: 24, e2: 20 }); kid.face(tl, 0, 'look', .01);
    const dad = person(FAM, { x: 596, y: GY, h: 184, f: -1, op: 0 }); dad.pose(tl, 0, 'squat', .01, { a1: 58, e1: 30, a2: 48, e2: 40 }); dad.face(tl, 0, 'smile', .01);
    const bM = bub(FAM, 290, 132, 124, 312, 200, '妈—妈', { s: 24 }), bK1 = bub(FAM, 452, 196, 134, 442, 250, '妈…妈！', { s: 22, c: GOLDT });
    const bD = bub(FAM, 610, 126, 124, 588, 194, '爸—爸', { s: 24 }), bK2 = bub(FAM, 452, 196, 134, 456, 250, '爸…爸！', { s: 22, c: GOLDT });
    // 右边：奥古斯丁（修辞学教授）
    const lt = glowW(svg, 890, 74, 42, { a: .85, rays: 10 });
    const au = person(svg, { x: 730, y: GY, h: 176, beard: true, op: 0 }); au.pose(tl, 0, 'stand', .01, { a1: 58, e1: 56, a2: 10, e2: 14 }); au.face(tl, 0, 'neutral', .01);
    const sc = scrollH(au.root, 50, 34); au.hold(sc, 1, 14, -8);
    const lPf = L(svg, 730, GY + 32, '修辞学教授', SOFTT, 22);
    const bA = bub(svg, 716, 148, 232, 738, 210, '耶和华…本为大……', { s: 22, c: GOLDT });

    [mom, kid, dad].forEach((p, i) => { p.show(tl, tE - .25 + i * .12); p.breathe(tl, tE, END); });
    // 妈妈教，小孩学会了第一个词
    POP(tl, bM, tFi - .1); mom.talk(tl, tFi - .1, 1);
    POP(tl, bK1, tFi + 1.3); kid.talk(tl, tFi + 1.3, .8); kid.hop(tl, tFi + 1.4, 6, 1); mom.face(tl, tFi + 1.6, 'happy'); hearts(tl, FAM, 360, 190, tFi + 1.8, 2);
    UNPOP(tl, bM, tPa - .7, .3); UNPOP(tl, bK1, tPa - .5, .3); kid.turn(tl, tPa - .4, 1);
    // 爸爸一遍一遍地教
    POP(tl, bD, tPa - .1); dad.talk(tl, tPa - .1, .8); UNPOP(tl, bD, tPa + .75, .2); POP(tl, bD, tPa + 1.0); dad.talk(tl, tPa + 1.0, .8);
    POP(tl, bK2, tPa + 1.7); kid.talk(tl, tPa + 1.7, .7); kid.hop(tl, tPa + 1.8, 6, 1); dad.face(tl, tPa + 2, 'happy');
    UNPOP(tl, bD, tAu - .1, .3); UNPOP(tl, bK2, tAu - .1, .3); tl.to(FAM, { opacity: .3, x: -170, scale: .8, svgOrigin: `446 ${GY}`, duration: .9, ease: 'power2.inOut' }, tAu - .2);
    // 奥古斯丁：修辞学教授 → 跪在光面前，从头学说话
    au.show(tl, tAu - .1); on(tl, sc, tAu, .3); au.breathe(tl, tAu, END); on(tl, lPf, tPf + .45, .5);
    on(tl, lt, tLe + .4, .8); fadeOut(tl, sc, tLe + .3, .3); au.pose(tl, tLe + .5, 'kneelUp', .6, { a1: 120, e1: 30, a2: 110, e2: 34, head: -14 }); au.face(tl, tLe + .7, 'content');
    POP(tl, bA, tLe + 1.6); au.talk(tl, tLe + 1.6, 1.3, 'talk', 'content'); pulse(tl, lt, tLe + 1.4, 1.08, 2, .7);
  };

  // ════════ 看见落日，会脱口而出：太美了 ════════
  // ── 海边落日（慢慢往下沉，海面上一道倒影）。左边的人张开手：“太美了！”——落日并不需要夸赞；
  //    右边的人看着同一个落日，一点反应都没有：标出“有毛病的”，一圈虚线圈住他
  A.sunset3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 352, HY = 236, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWo = OPT(AT, s, 'wow', t0 + 5), tNe = OPT(AT, s, 'need', tWo + 1.1), tNo = OPT(AT, s, 'none', tNe + 2.5), tSi = OPT(AT, s, 'sick', tNo + 3.1), tYo = OPT(AT, s, 'you', tSi + .7), END = tYo + 1.6;
    const cid = 'sun3c' + Math.random().toString(36).slice(2, 8), cp = mk('clipPath', { id: cid }, svg.querySelector('defs') || svg); mk('rect', { x: 0, y: 0, width: 1000, height: HY }, cp);
    const sunGl = glowW(svg, 500, HY - 10, 170, { a: .7, c0: '#ffe2b0', c1: '#f4a86a' });
    const sunC = mk('g', { 'clip-path': `url(#${cid})` }, svg);   // 裁剪挂在不动的外层上，里面的太阳往下沉
    const sun = mk('circle', { cx: 500, cy: HY - 26, r: 58, fill: 'rgba(246,178,107,.95)', stroke: '#ffd9a0', 'stroke-width': 2, opacity: 0 }, sunC);
    const sea = mk('g', { opacity: 0 }, svg);
    P(sea, `M40,${HY} L960,${HY}`, { c: 'rgba(242,211,140,.6)', w: 2 });
    const refl = []; for (let i = 0; i < 6; i++) { const y = HY + 14 + i * 13, w = 170 - i * 22; refl.push(P(sea, `M${500 - w / 2},${y} L${500 + w / 2},${y}`, { c: 'rgba(244,168,106,.7)', w: 2.6 - i * .25 })); }
    [[124, 262, 90], [402, 290, 64], [626, 268, 80], [900, 296, 80], [520, 312, 60]].forEach(([x, y, w]) => P(sea, `M${x - w / 2},${y} q${w / 4},-5 ${w / 2},0 t${w / 2},0`, { c: 'rgba(143,184,216,.45)', w: 1.6 }));
    // 沙滩：一道起伏的岸线，下面一层淡淡的沙色
    mk('path', { d: `M40,${GY - 30} q60,-9 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t80,0 L960,${GY} L40,${GY} Z`, fill: 'rgba(214,186,140,.07)', stroke: 'rgba(214,186,140,.32)', 'stroke-width': 1.6 }, sea);
    ground(svg, 40, 960, GY, { a: .3 });
    // 几只海鸥，慢慢往右飞
    const gulls = [[86, 150, 1], [122, 132, .8], [880, 104, .9]].map(([x, y, k]) => { const g = mk('g', { opacity: 0 }, svg);
      P(g, `M${x - 11 * k},${y - 3 * k} q${5 * k},${-7 * k} ${11 * k},${3 * k} q${6 * k},${-10 * k} ${11 * k},${-3 * k}`, { c: 'rgba(226,214,189,.75)', w: 1.8 }); g._o = `${x} ${y}`; return g; });
    const a = person(svg, { x: 250, y: GY, h: 168, op: 0 }); a.face(tl, 0, 'content', .01);
    const b = person(svg, { x: 756, y: GY, h: 166, f: -1, op: 0 }); b.pose(tl, 0, 'stand', .01, { a1: 6, e1: 6, a2: -4, e2: 6 }); b.face(tl, 0, 'blank', .01);
    const bA = bub(svg, 290, 110, 150, 268, 172, '太美了！', { s: 28, c: GOLDT });
    const lNe = L(svg, 500, 128, '不需要你夸赞', SOFTT, 22);
    const bB = bub(svg, 740, 120, 96, 752, 176, '……', { s: 24, c: COOLT });
    const lSi = L(svg, 756, 74, '有毛病的', REDT, 26);
    const ring = P(svg, `M756,${GY - 196} a62,104 0 1,0 0.1,0`, { c: REDT, w: 2.4, dash: '7 7', op: 0 });

    on(tl, [sea, sunGl], tE - .3, .9); on(tl, sun, tE - .2, .8); tl.to(sun, { y: 52, duration: END - tE + .5, ease: 'none' }, tE);
    gulls.forEach((g, i) => { on(tl, g, tE + .4 + i * .3, .6); tl.to(g, { x: 56, duration: END - tE, ease: 'none' }, tE);
      tl.to(g, { scaleY: .55, svgOrigin: g._o, duration: .35, yoyo: true, repeat: Math.round((END - tE) / .7) * 2 - 1, ease: 'sine.inOut' }, tE + i * .2); });
    refl.forEach((r, i) => tl.to(r, { opacity: .35, duration: .7 + (i % 3) * .2, yoyo: true, repeat: Math.max(1, Math.round((END - tE) / 1.6)) | 1, ease: 'sine.inOut' }, tE + i * .15));
    a.show(tl, tE - .2); a.breathe(tl, tE, END);
    a.pose(tl, tWo - .35, 'open', .4); a.face(tl, tWo - .25, 'wow'); POP(tl, bA, tWo - .05); sparkle(tl, svg, 500, HY - 60, tWo + .2, { r: 44 });
    UNPOP(tl, bA, tNe + .6, .35); a.pose(tl, tNe + .6, 'stand', .5); a.face(tl, tNe + .7, 'content'); on(tl, lNe, tNe + 1.0, .5);
    fadeOut(tl, lNe, tNo - .1, .4); b.show(tl, tNo - .1); b.breathe(tl, tNo, END); POP(tl, bB, tNo + 1.4); tl.to(sunGl, { opacity: .55, duration: 1 }, tNo + .4);
    UNPOP(tl, bB, tSi - .3, .3); on(tl, lSi, tSi + .05, .4); tl.fromTo(ring, { opacity: 0, scale: .85, svgOrigin: '756 260' }, { opacity: 1, scale: 1, svgOrigin: '756 260', duration: .5, ease: 'back.out(2)', immediateRender: false }, tYo);
  };

  // ════════ 自我介绍：我在哪上班、什么职位、孩子在哪个学校 ════════
  // ── 两个人见面，左边的人介绍自己：气泡里一张一张冒出卡片；说到“这些是我们的大”，气泡鼓起来，人也挺起胸。
  //    右边的奥古斯丁手里也有一摞卡片：他弯下腰，把它们放在地上，空着手站起来
  A.intro3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWk = OPT(AT, s, 'work', t0 + 4.2), tPo = OPT(AT, s, 'post', tWk + 1.2), tKd = OPT(AT, s, 'kid', tPo + 1), tBg = OPT(AT, s, 'big', tKd + 4.1), tAu = OPT(AT, s, 'aug', tBg + 2.2), tDn = OPT(AT, s, 'down', tAu + 1.7), END = tDn + 1;
    ground(svg, 40, 960, GY, { a: .3 });
    const LG = mk('g', {}, svg);
    const a = person(LG, { x: 140, y: GY, h: 170, op: 0 }); a.face(tl, 0, 'smile', .01);
    const b = person(LG, { x: 476, y: GY, h: 162, f: -1, dress: true, op: 0 }); b.face(tl, 0, 'neutral', .01);
    const bb = bubble(LG, 300, 110, 300, 140, 172, 196, { c: SOFTT }); bb._o = '172 196';
    const cards = [[66, '我在哪上班', IC.case], [110, '什么职位', IC.star], [154, '孩子在哪个学校', IC.school]].map(([y, t, ic]) => chip(bb.inner, 300, y, t, { icon: ic, s: 20, w: 236, c: INKT, bc: 'rgba(205,191,163,.6)' }));
    const lBg = L(LG, 300, GY + 32, '我们的“大”', GOLDT, 24);
    // 奥古斯丁和他的一摞卡片（不写字，只画图标）
    const au = person(svg, { x: 790, y: GY, h: 172, f: -1, beard: true, op: 0 }); au.pose(tl, 0, 'stand', .01, { a1: 28, e1: 58, a2: 22, e2: 62 }); au.face(tl, 0, 'neutral', .01);
    const stack = held(mk('g', { opacity: 0 }, au.root));
    [[-7, 8], [-3.5, 4], [0, 0]].forEach(([dx, dy]) => mk('rect', { x: dx - 22, y: dy - 14, width: 44, height: 28, rx: 5, fill: 'rgb(16,18,26)', stroke: SOFTT, 'stroke-width': 1.6 }, stack));
    IC.star(stack, 0, 0, GOLDT);
    au.hold(stack, 1, 14, 2);
    const pile = mk('g', { opacity: 0 }, svg);
    [IC.case, IC.star, IC.school].forEach((ic, i) => { const x = 690 + i * 40; mk('rect', { x: x - 20, y: GY - 14, width: 40, height: 12, rx: 3, fill: 'rgba(14,16,24,.95)', stroke: SOFTT, 'stroke-width': 1.6 }, pile); });

    a.show(tl, tE - .25); b.show(tl, tE - .15); a.breathe(tl, tE, END); b.breathe(tl, tE, END);
    au.show(tl, tE); on(tl, stack, tE + .1, .3); au.breathe(tl, tE, END);
    POP(tl, bb, tWk - .5); a.talk(tl, tWk - .4, tKd + 1.4 - tWk);
    [tWk, tPo, tKd].forEach((t, i) => POP(tl, cards[i], t + .05, .45));
    // 这些是我们的大：气泡鼓起来，人挺起胸
    tl.to(bb, { scale: 1.08, svgOrigin: bb._o, duration: .6, ease: 'back.out(2)' }, tBg + .2);
    a.pose(tl, tBg + .2, 'stand', .5, { a1: 26, e1: 120, a2: 20, e2: 124, lean: -6, head: -10 }); a.face(tl, tBg + .3, 'grin'); on(tl, lBg, tBg + 1.5, .5);
    // 奥古斯丁把这些放下了
    tl.to(LG, { opacity: .3, duration: .7 }, tAu);
    au.pose(tl, tAu + .3, 'bow', .7, { a1: 40, e1: 20, a2: 30, e2: 20, lean: 40, head: 20 });
    fadeOut(tl, stack, tAu + 1.0, .25); on(tl, pile, tAu + .95, .3);
    au.pose(tl, tAu + 1.4, 'open', .7); au.face(tl, tAu + 1.6, 'content');
    sparkle(tl, svg, 790, GY - 196, tDn + .1, { r: 26 });
  };

  // ════════ 老家最要好的朋友，突然病死了 ════════
  // ── 老家的房子前两个小孩抛球玩（中间冒出心）；一转眼长成了两个年轻人；
  //    朋友躺在病床上，奥古斯丁跑到床边跪下——朋友不在了，床空了；他捂着脸哭。上面一本打开的书：卷四
  A.friend3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'home', t0 + 1), tFr = OPT(AT, s, 'friend', tHo + .5), tGr = OPT(AT, s, 'grow', tFr + 1.9), tDi = OPT(AT, s, 'died', tGr + 1.7),
      tBk = OPT(AT, s, 'book', tDi + 2.5), tB4 = OPT(AT, s, 'b4', tBk + .5), tBr = OPT(AT, s, 'breath', tBk + 2), END = tBr + 2.4;
    ground(svg, 40, 960, GY, { a: .3 });
    const hm = house(svg, 110, GY, 120, 96, { op: 0 }), lHo = L(svg, 110, GY + 32, '老家', SOFTT, 22);
    const k1 = person(svg, { x: 290, y: GY, h: 96, kind: 'child', hair: true, op: 0 }), k2 = person(svg, { x: 420, y: GY, h: 92, kind: 'child', f: -1, op: 0 });
    [k1, k2].forEach(k => { k.pose(tl, 0, 'stand', .01, { a1: 64, e1: 24, a2: 40, e2: 30 }); k.face(tl, 0, 'laugh', .01); });
    const ball = mk('circle', { cx: 312, cy: 276, r: 9, fill: 'rgba(235,162,124,.55)', stroke: '#eba27c', 'stroke-width': 2, opacity: 0 }, svg);
    const y1 = person(svg, { x: 300, y: GY, h: 168, op: 0 }), y2 = person(svg, { x: 392, y: GY, h: 164, f: -1, op: 0 });
    y1.face(tl, 0, 'smile', .01); y2.face(tl, 0, 'smile', .01); y2.pose(tl, 0, 'stand', .01, { a1: 70, e1: 30 });
    const BX0 = 560, BX1 = 800, TOP = GY - 92, bed = bedG(svg, BX0, BX1, TOP, GY);
    const sick = person(svg, { x: 692, y: TOP - 6, h: 150, op: 0 }); sick.pose(tl, 0, 'lie', .01); sick.face(tl, 0, 'tired', .01);
    const qu = quiltG(svg, BX0 + 92, BX1 - 8, TOP + 2);
    const bgl = glowW(svg, 870, 96, 64, { a: .45 }), bk = openBookG(svg, 870, 96, 1.25), lB4 = L(svg, 870, 150, '卷四', GOLDT, 24);

    on(tl, hm.g, tE - .3, .6); on(tl, lHo, tHo + .15, .4);
    k1.show(tl, tE - .2); k2.show(tl, tE - .1); k1.breathe(tl, tE, tGr); k2.breathe(tl, tE, tGr);
    on(tl, ball, tE + .2, .3); const nB = Math.max(2, Math.floor((tGr - tE - .4) / .7));
    tl.to(ball, { x: 86, duration: .7, ease: 'none', yoyo: true, repeat: nB - 1 }, tE + .3); tl.to(ball, { y: -46, duration: .35, ease: 'sine.out', yoyo: true, repeat: 2 * nB - 1 }, tE + .3);
    hearts(tl, svg, 355, 226, tFr + .4, 3);
    // 一起长大
    tl.to([k1.outer, k2.outer, ball], { opacity: 0, duration: .6 }, tGr - .1); y1.show(tl, tGr, .8); y2.show(tl, tGr + .1, .8);
    y1.talk(tl, tGr + .8, .8); y2.talk(tl, tGr + 1.4, .7, 'talk', 'laugh');
    // 病了，死了
    on(tl, bed, tDi - .3, .5); y2.fade(tl, tDi, 0, .5); sick.show(tl, tDi + .1, .6); on(tl, qu, tDi + .1, .6);
    y1.face(tl, tDi + .2, 'worry'); y1.walk(tl, tDi + .3, 516, 1.1, { stride: 50 }); y1.pose(tl, tDi + 1.4, 'kneel', .4, { a1: 64, e1: 30, a2: 40, e2: 40, head: 12 });
    tl.to([sick.outer, qu], { opacity: 0, duration: 1.2 }, tDi + 1.5);
    y1.face(tl, tDi + 1.7, 'cry'); y1.tears(tl, tDi + 1.9, END - tDi - 2);
    // 卷四
    on(tl, bgl, tBk + .1, .8); POP(tl, bk, tBk + .2); on(tl, lB4, tB4 + .15, .4);
    // 喘不过气：捂着脸，肩膀抖
    y1.pose(tl, tBr, 'kneel', .5, { a1: 34, e1: 146, a2: 30, e2: 150, head: 18, lean: 8 }); y1.shakeBody(tl, tBr + .4, 1.8, .8);
    tl.to(bgl, { opacity: .25, duration: 1 }, tBr + .2);
  };

  // ════════ 伊甸园：你们便如神 → 人想当神没当成 → 老、病、死 ════════
  // ── 树下的亚当和夏娃，树枝上的蛇：“你们便如神”；两人头上浮出虚线的王冠，夏娃摘下果子（骄傲）；
  //    右上一张经文卡：你吃的日子必定死。虚线王冠裂开掉下来。
  //    园子淡下去：一个人变老（拄拐）、生病（咳嗽）、死（一块墓碑）——身体是一份证据：人并不是神；
  //    最后一个老人想挺直腰，腰上一道闪电，只好弯下去
  A.eden3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSn = OPT(AT, s, 'snake', t0 + 2.6), tAs = OPT(AT, s, 'asgod', tSn + 1.6), tWa = OPT(AT, s, 'want', tAs + 1.9), tPd = OPT(AT, s, 'pride', tWa + 1.4),
      tRe = OPT(AT, s, 'result', tPd + 1.3), tDi = OPT(AT, s, 'die', tRe + 1.2), tFa = OPT(AT, s, 'failed', tDi + 4.5), tOl = OPT(AT, s, 'old', tFa + 2),
      tLa = OPT(AT, s, 'lao', tOl + 1.3), tBi = OPT(AT, s, 'bing', tLa + .8), tPf = OPT(AT, s, 'proof', tBi + 2.6), tNg = OPT(AT, s, 'notgod', tPf + 1.4), tAg = OPT(AT, s, 'aged', tNg + 2.9), tBk = OPT(AT, s, 'back', tAg + .9), END = tBk + 2.3;
    ground(svg, 40, 960, GY, { a: .3 });
    const G1 = mk('g', {}, svg);
    const tr = treeG(G1, 450, GY, 1.05);
    [[410, 176], [470, 196], [438, 132], [382, 150], [492, 150]].forEach(([x, y]) => fruit(tr, x, y));
    const ad = person(G1, { x: 316, y: GY, h: 170, op: 0 }), ev = person(G1, { x: 582, y: GY, h: 160, dress: true, f: -1, op: 0 });
    ad.face(tl, 0, 'neutral', .01); ev.face(tl, 0, 'neutral', .01);
    const ff = fruit(G1, 544, 176, 8); gsap.set(ff, { opacity: 0 });
    const sn = snakeG(G1, 502, 212, .95);
    const bS = bub(G1, 650, 112, 168, 540, 204, '你们便如神', { s: 24, c: '#cfe8c8' });
    const gc = [[316, GY - 182], [582, GY - 172]].map(([x, y]) => { const g = crown(G1, x, y, .78); g.querySelector('path').setAttribute('stroke-dasharray', '5 4'); return g; });
    const lPd = L(G1, 450, 52, '骄傲', REDT, 28);
    const vc = chip(svg, 838, 92, '你吃的日子必定死', { s: 24, c: GOLDT, bc: 'rgba(242,211,140,.7)', h: 50 }), vcL = L(svg, 838, 140, '创世记 2:17', SOFTT, 18);
    // 老、病、死
    const pz = person(svg, { x: 640, y: GY, h: 170, op: 0 }); pz.face(tl, 0, 'neutral', .01);
    const cane = mk('path', { d: 'M0,-4 L4,64 M0,-4 q-8,-10 -16,-2', stroke: '#d9cfbd', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }, pz.root); pz.hold(cane, 1, 0, 0);
    const stone = mk('g', { opacity: 0 }, svg); mk('path', { d: `M610,${GY} L610,${GY - 64} Q640,${GY - 92} 670,${GY - 64} L670,${GY} Z`, fill: 'rgba(130,140,142,.25)', stroke: '#a9b0b2', 'stroke-width': 2.4 }, stone);
    P(stone, `M640,${GY - 70} L640,${GY - 44} M630,${GY - 60} L650,${GY - 60}`, { c: '#a9b0b2', w: 2 });
    const cL = [['老', 560], ['病', 640], ['死', 720]].map(([t, x]) => chip(svg, x, 62, t, { s: 24, c: INKT, w: 56, h: 46 }));
    const lPf = L(svg, 640, 116, '一份证据', SOFTT, 22), lNg = L(svg, 640, 166, '人并不是神', GOLDT, 28);
    // 腰间盘：老人想挺直腰
    const old = person(svg, { x: 640, y: GY, h: 166, op: 0, beard: true, c: '#d9cfbd' }); old.pose(tl, 0, 'stand', .01, { curv: 10, lean: 8, a1: 40, e1: 8 }); old.face(tl, 0, 'neutral', .01);
    const cane2 = mk('path', { d: 'M0,-4 L4,64 M0,-4 q-8,-10 -16,-2', stroke: '#d9cfbd', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, old.root); old.hold(cane2, 1, 0, 0);
    const z1 = jagP(svg, 612, 248, 590, 282, REDT), z2 = jagP(svg, 618, 236, 588, 230, REDT);

    on(tl, tr, tE - .3, .7); ad.show(tl, tE - .2); ev.show(tl, tE - .1); ad.breathe(tl, tE, tOl + 1); ev.breathe(tl, tE, tOl + 1);
    // 蛇：你们便如神
    on(tl, sn, tSn, .5); drawOn(tl, sn.querySelector('path'), tSn, .8); tl.to(sn._tg, { opacity: 0, duration: .12, yoyo: true, repeat: 7 }, tSn + .9);
    POP(tl, bS, tAs - .05); ev.face(tl, tAs + .2, 'wow'); ad.face(tl, tAs + .3, 'look');
    // 人想当神：虚线王冠，摘果子
    gc.forEach((g, i) => POP(tl, g, tWa + .2 + i * .15)); ev.pose(tl, tWa, 'reachUp', .5, { a1: 140, e1: 8 }); on(tl, ff, tWa - .2, .3);
    tl.to(ff, { x: 2, y: 4, duration: .3 }, tWa + .5); ev.pose(tl, tWa + .8, 'give', .5); tl.to(ff, { x: -20, y: 58, duration: .5, ease: 'power2.inOut' }, tWa + .8);
    UNPOP(tl, bS, tPd - .3, .3); on(tl, lPd, tPd + .45, .5); ad.face(tl, tPd + .2, 'smile'); ev.face(tl, tPd + .3, 'grin');
    // 可结果呢：吃了；蛇走了
    fadeOut(tl, ff, tRe + .2, .4); fadeOut(tl, sn, tRe + .2, .6); ad.face(tl, tRe + .6, 'worry'); ev.face(tl, tRe + .7, 'worry'); ev.pose(tl, tRe + .2, 'stand', .5);
    POP(tl, vc, tDi - .05); on(tl, vcL, tDi + .3, .4);
    // 想当神没当成：王冠裂开、掉下来
    gc.forEach((g, i) => { tl.to(g, { rotation: i ? 22 : -22, svgOrigin: g._o, y: 70, opacity: 0, duration: .9, ease: 'power2.in' }, tFa + .3 + i * .1); });
    ad.face(tl, tFa + .4, 'sad'); ev.face(tl, tFa + .5, 'sad'); fadeOut(tl, lPd, tFa + .2, .4);
    // 老、病、死
    tl.to(G1, { opacity: .14, x: -150, duration: .9, ease: 'power2.inOut' }, tOl); tl.to([vc, vcL], { opacity: 0, duration: .6 }, tOl);
    pz.show(tl, tOl + .1); pz.breathe(tl, tOl, tBi + 1);
    POP(tl, cL[0], tLa + .15); pz.pose(tl, tLa + .1, 'stand', .6, { curv: 16, lean: 14, head: 6, a1: 40, e1: 8 }); pz.face(tl, tLa + .2, 'tired'); on(tl, cane, tLa + .2, .4);
    POP(tl, cL[1], tBi + .15); pz.shakeBody(tl, tBi + .1, .8, 1.2); pz.sweat(tl, tBi + .1, 1);
    POP(tl, cL[2], tBi + .6); tl.to(pz.outer, { opacity: 0, duration: .8 }, tBi + .9); on(tl, stone, tBi + 1.0, .8);
    on(tl, lPf, tPf + .05, .5); on(tl, lNg, tNg + .05, .6); sparkle(tl, svg, 640, 158, tNg + .3, { r: 34 });
    // 等到了老年：腰间盘替你服了
    tl.to([stone, lPf, ...cL], { opacity: 0, duration: .6 }, tAg - .3); tl.to(lNg, { opacity: .5, duration: .6 }, tAg - .3);
    old.show(tl, tAg - .1); old.pose(tl, tAg + .3, 'stand', .6, { curv: 0, lean: -4, head: -8, a1: 40, e1: 8 }); old.face(tl, tAg + .4, 'grin');
    [z1, z2].forEach((z, i) => { tl.to(z, { opacity: 1, duration: .08, yoyo: true, repeat: 5 }, tBk + .7 + i * .12); });
    old.face(tl, tBk + .75, 'cry'); old.pose(tl, tBk + .8, 'stand', .5, { curv: 22, lean: 34, head: 14, a1: 40, e1: 8 }, 'power3.out'); old.sweat(tl, tBk + 1);
  };

  // ════════ 犯了罪就躲：亚当躲到树后；欠债的人不会去敲债主的门 ════════
  // ── 左：园子里有光，亚当慌忙跑到树后面，探出头偷看。
  //    右：债主的家（债主只画成门里、窗里透出来的光）；欠了一屁股债的人攥着一沓欠条，从门口蹑手蹑脚溜走。
  //    想象里另一个他（淡蓝的虚影，从他身上走出来）回到门口敲门：“我想来夸夸你！”——画一个大叉：不会的
  A.debtor3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHi = OPT(AT, s, 'hide', t0 + 3.2), tTr = OPT(AT, s, 'tree', tHi + 2), tDb = OPT(AT, s, 'debt', tTr + 2.2), tDo = OPT(AT, s, 'door', tDb + 2.7), tCr = OPT(AT, s, 'cred', tDo + 1.9), tPr = OPT(AT, s, 'praise', tDo + 3), END = tPr + 1.9;
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = glowW(svg, 430, 76, 40, { a: .8, rays: 10 });
    const ad = person(svg, { x: 340, y: GY, h: 166, f: -1, op: 0 }); ad.face(tl, 0, 'worry', .01);
    const tr = treeG(svg, 186, GY, 1.25, { solid: true });   // 树画在亚当后面：树干挡住他，树冠高过他的头
    const lHi = L(svg, 186, GY + 32, '躲', SOFTT, 24);
    // 右：债主的家。门在正面左边，窗在右边；屋里的光从门缝、窗里透出来
    const hs = mk('g', { opacity: 0 }, svg);
    mk('path', { d: `M800,${GY} L800,${GY - 150} L880,${GY - 214} L960,${GY - 150} L960,${GY} Z`, fill: 'rgba(16,15,14,.75)', stroke: '#d9c9a8', 'stroke-width': 3, 'stroke-linejoin': 'round' }, hs);
    mk('rect', { x: 818, y: GY - 98, width: 48, height: 98, rx: 3, fill: 'rgba(255,226,160,.16)', stroke: '#e2c98c', 'stroke-width': 2.4 }, hs);
    mk('circle', { cx: 856, cy: GY - 48, r: 3.2, fill: '#e2c98c' }, hs);
    mk('rect', { x: 892, y: GY - 124, width: 46, height: 42, rx: 3, fill: 'rgba(255,226,160,.22)', stroke: '#e2c98c', 'stroke-width': 2.2 }, hs);
    P(hs, `M915,${GY - 124} L915,${GY - 82} M892,${GY - 103} L938,${GY - 103}`, { c: '#e2c98c', w: 1.6 });
    const dgl = glowW(svg, 842, GY - 50, 62, { a: .5 }), wgl = glowW(svg, 915, GY - 103, 46, { a: .5 });
    const lCr = L(svg, 880, GY + 32, '债主', SOFTT, 22);
    // 欠债的人（手里一沓欠条）
    const db = person(svg, { x: 776, y: GY, h: 164, f: -1, op: 0 }); db.pose(tl, 0, 'stand', .01, { a1: 30, e1: 40 }); db.face(tl, 0, 'worry', .01);
    const ious = held(mk('g', { opacity: 0 }, db.root));
    [[-4, -6, -14], [2, 0, 8], [-2, 6, -24]].forEach(([x, y, r]) => { const g = mk('g', { transform: `rotate(${r} ${x} ${y})` }, ious);
      mk('rect', { x: x - 12, y: y - 15, width: 24, height: 30, rx: 2, fill: 'rgba(242,227,194,.85)', stroke: '#d9c9a8', 'stroke-width': 1.4 }, g); P(g, `M${x - 7},${y - 6} L${x + 7},${y - 6} M${x - 7},${y + 1} L${x + 5},${y + 1} M${x - 7},${y + 8} L${x + 6},${y + 8}`, { c: REDT, w: 1.4 }); });
    db.hold(ious, 1, 8, 4);
    const lDb = L(svg, 600, GY + 32, '欠了一屁股债', SOFTT, 22);
    // 想象里的他（淡蓝虚影）：从他身上走出来，回到门口
    const gh = person(svg, { x: 600, y: GY, h: 164, f: -1, op: 0, c: '#b9c6da' }); gh.face(tl, 0, 'grin', .01);
    const knock = arcs(svg, 812, GY - 112, 1, 2, 10, '#b9c6da');
    const bG = bub(svg, 680, 110, 210, 772, 184, '我想来夸夸你！', { s: 22, c: '#cfe0ff' });
    const cx = crossX(svg, 736, 168, 70);

    on(tl, tr, tE - .3, .7); ad.show(tl, tE - .2); ad.breathe(tl, tE, tDb);
    on(tl, lt, t0 + 1, .8); pulse(tl, lt, t0 + 1.8, 1.08, 2, .7); ad.turn(tl, t0 + 1.2, 1); ad.face(tl, t0 + 1.3, 'wow');
    // 躲到树后面，探出头
    ad.walk(tl, tHi, 190, .8, { stride: 70, ease: 'power2.in' }); ad.pose(tl, tHi + .8, 'tense', .3); on(tl, lHi, tHi + .2, .4);
    ad.to(tl, tTr + .2, .6, { x: 206, lean: 12, head: 10 }); ad.turn(tl, tTr + .1, 1); ad.sweat(tl, tTr + .8, 1.2);
    tl.to([tr, ad.outer, lt, lHi], { opacity: .22, duration: .7 }, tDb - .2);
    // 欠债的人：攥着欠条，从债主门口溜走
    on(tl, hs, tDb - .3, .6); on(tl, [dgl, wgl], tDb, .8); db.show(tl, tDb - .1); on(tl, ious, tDb + .2, .3); on(tl, lDb, tDb + .5, .4);
    const tW1 = tDb + .5, tW2 = Math.min(tDo - .9, tDb + 2.3);
    db.walk(tl, tW1, 600, tW2 - tW1, { stride: 26, ease: 'sine.inOut' }); db.sweat(tl, tW1 + .4, 1.2); fadeOut(tl, lDb, tW2 + .2, .3);
    // 想象：另一个他回到门口去敲门
    gh.fade(tl, tW2 + .05, .55, .4); gh.turn(tl, tW2 + .1, 1); gh.walk(tl, tW2 + .3, 772, Math.max(.8, tDo - tW2 - .2), { stride: 40 });
    const tK = Math.max(tDo + .1, tW2 + 1.2); gh.pose(tl, tK - .25, 'stand', .25, { a1: 84, e1: 40 });
    for (let i = 0; i < 3; i++) { gh.to(tl, tK + i * .3, .12, { e1: 8 }); gh.to(tl, tK + .14 + i * .3, .12, { e1: 40 }); }
    send(tl, knock, tK, 3, .3); on(tl, lCr, tCr + .05, .4); pulse(tl, dgl, tK + .2, 1.1, 1, .45);
    POP(tl, bG, tPr - .05); gh.pose(tl, tPr - .1, 'open', .4); gh.talk(tl, tPr, 1.1, 'talk', 'grin');
    // 不会的
    drawX(tl, cx, tPr + 1.25); tl.to([gh.outer, bG], { opacity: .25, duration: .5 }, tPr + 1.6); db.turn(tl, tPr + 1.3, 1); db.face(tl, tPr + 1.4, 'frown');
  };

  // ════════ 睡着的人是被叫醒的 ════════
  // ── 夜里床上的人睡着（zzz）；窗外的光照进来，把他叫醒：他睁眼、自己起床；上面三张卡：被叫醒 → 睁眼 → 起床。
  //    再回到赖床：闹钟响个不停，“马上马上，再等一会儿……”；日历一页页翻过去（十几年）；他想起来，又倒回去：起不来
  A.wake3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, TOP = GY - 92, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSl = OPT(AT, s, 'sleep', t0 + 2.1), tWo = OPT(AT, s, 'woken', tSl + 3.9), tEy = OPT(AT, s, 'eyes', tWo + 1.5), tUp = OPT(AT, s, 'up', tEy + 2.5), tAf = OPT(AT, s, 'after', tUp + 2.2),
      tSz = OPT(AT, s, 'snooze', tAf + 6.6), tYr = OPT(AT, s, 'years', tSz + 3.4), tCa = OPT(AT, s, 'cant', tYr + 2.9), tCa2 = OPT(AT, s, 'cant2', tCa + 1.2), END = tCa2 + 1.6;
    ground(svg, 40, 960, GY, { a: .3 });
    const win = mk('g', { opacity: 0 }, svg); mk('rect', { x: 92, y: 84, width: 112, height: 126, rx: 4, fill: 'rgba(20,26,40,.8)', stroke: '#c9b48c', 'stroke-width': 2.6 }, win);
    P(win, 'M148,84 L148,210 M92,147 L204,147', { c: '#c9b48c', w: 2 });
    const wl = glowW(svg, 148, 147, 90, { a: .9, rays: 12 });
    const beam = mk('path', { d: `M204,100 L430,206 L430,262 L204,206 Z`, fill: 'rgba(255,236,190,.16)', opacity: 0 }, svg);
    const bed = bedG(svg, 300, 580, TOP, GY);
    const sl = person(svg, { x: 415, y: TOP - 6, h: 160, op: 0 }); sl.pose(tl, 0, 'lie', .01); sl.face(tl, 0, 'sleep', .01);
    const qu = quiltG(svg, 392, 572, TOP + 2);
    const up = person(svg, { x: 640, y: GY, h: 164, op: 0 }); up.face(tl, 0, 'look', .01);
    const cA = [['被叫醒', 420], ['睁眼', 560], ['起床', 690]].map(([t, x], i) => chip(svg, x, 56, t, { s: 22, c: i ? INKT : GOLDT, bc: i ? 'rgba(205,191,163,.6)' : GOLDT }));
    const aA = P(svg, 'M478,56 L512,56 M504,50 L512,56 L504,62 M606,56 L640,56 M632,50 L640,56 L632,62', { c: SOFTT, w: 2, op: 0 });
    // 赖床：闹钟、日历
    const ns = mk('g', { opacity: 0 }, svg); desk(ns, 620, 680, GY - 70, GY);
    const ck = clockG(svg, 650, GY - 98, 22), ring = arcs(svg, 676, GY - 104, 1, 2, 10, '#eba27c'), ring2 = arcs(svg, 624, GY - 104, -1, 2, 10, '#eba27c');
    const bZ = bub(svg, 500, 146, 318, 372, 224, '马上马上，再等一会儿……', { s: 22, c: COOLT });
    const cal = calendarG(svg, 836, 146, 6), lYr = L(svg, 836, 226, '十几年', SOFTT, 22); cal.g._o = cal.o;
    const lCa = L(svg, 470, 182, '起不来', REDT, 26);

    on(tl, [win, bed, qu], tE - .3, .6); sl.show(tl, tE - .2); sl.breathe(tl, tE, END);
    zzz(tl, svg, 360, 214, tSl, tWo - tSl);
    // 被叫醒
    on(tl, wl, tWo - .2, .8); on(tl, beam, tWo, .8); sparkle(tl, svg, 350, 226, tWo + .5, { r: 22 }); sl.face(tl, tWo + .6, 'wow');
    sl.face(tl, tEy + .1, 'look');
    // 自己起的床
    sl.to(tl, tUp - .45, .45, { lean: -52, head: -8 }, 'power2.out'); tl.to(sl.outer, { opacity: 0, duration: .35 }, tUp + .05); up.show(tl, tUp + .15, .45); up.pose(tl, tUp + .5, 'up', .6); up.face(tl, tUp + .6, 'happy'); up.breathe(tl, tUp, tSz);
    tl.to(qu, { opacity: .5, duration: .4 }, tUp);
    POP(tl, cA[0], tAf + .4); on(tl, aA, tAf + .8, .4); POP(tl, cA[1], tAf + .9); POP(tl, cA[2], tAf + 1.3);
    // 赖床
    tl.to([...cA, aA, beam, up.outer], { opacity: 0, duration: .6 }, tSz - .4); tl.to(wl, { opacity: .2, duration: .8 }, tSz - .4);
    const s2 = person(svg, { x: 415, y: TOP - 6, h: 160, op: 0 }); s2.pose(tl, 0, 'lie', .01); s2.face(tl, 0, 'tired', .01); svg.insertBefore(s2.outer, qu);
    s2.show(tl, tSz - .2, .5); tl.to(qu, { opacity: 1, duration: .4 }, tSz - .2); s2.breathe(tl, tSz, END);
    on(tl, [ns, ck.g], tSz - .2, .4); tl.to(ck.g, { rotation: 7, svgOrigin: '650 252', duration: .06, yoyo: true, repeat: 41, ease: 'none' }, tSz + .1);
    send(tl, ring, tSz + .1, 4, .6); send(tl, ring2, tSz + .3, 4, .6);
    POP(tl, bZ, tSz + .2); s2.talk(tl, tSz + .3, 1.6, 'talk', 'sleep');
    // 十几年
    UNPOP(tl, bZ, tYr - .1, .3); POP(tl, cal.g, tYr + .1); on(tl, lYr, tYr + .6, .4);
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .3, ease: 'power2.in' }, tYr + .7 + i * .32));
    // 起不来
    for (let i = 0; i < 2; i++) { s2.to(tl, tCa + .2 + i * 1.1, .45, { lean: -62, head: -6 }, 'power2.out'); s2.to(tl, tCa + .65 + i * 1.1, .4, { lean: -90, head: 0 }, 'power2.in'); }
    s2.face(tl, tCa + .2, 'tired'); on(tl, lCa, tCa2 + .05, .4);
  };

  // ════════ 口味变了：以前甜的没意思了，以前没意思的变甜了 ════════
  // ── 光照进一个人的心里（心变成金色）。左边桌上一颗糖：以前甜——现在没意思（糖变灰）；
  //    右边架子上一本圣经：以前没意思——现在甜了（书亮起来）。
  //    花园里的奥古斯丁：以前生怕失去的东西（钱、名声、心爱的人、前程）他紧紧抱着，现在一样样高高兴兴地扔掉
  A.taste3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSw = OPT(AT, s, 'sweet', t0 + 2.7), tMe = OPT(AT, s, 'meh', tSw + 1.5), tBl = OPT(AT, s, 'bland', tMe + 1.6), tNw = OPT(AT, s, 'now', tBl + 1.8), tGa = OPT(AT, s, 'garden', tNw + 2.4),
      tFe = OPT(AT, s, 'feared', tGa + 3.8), tTo = OPT(AT, s, 'toss', tFe + 2.9), tJo = OPT(AT, s, 'joy', tTo + 1.9), tNb = OPT(AT, s, 'nobody', tJo + 2.1), tRe = OPT(AT, s, 'really', tNb + 1.4), END = tRe + 1.4;
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = glowW(svg, 500, 58, 38, { a: .85, rays: 10 });
    const G1 = mk('g', {}, svg);
    const me = person(G1, { x: 500, y: GY, h: 168, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const ht = heartG(me.root, 4, -118, 9, { fill: 'rgba(242,211,140,.5)', c: GOLDT });
    const ray = P(G1, `M500,96 L504,${GY - 118}`, { c: 'rgba(255,241,200,.75)', w: 2.4, dash: '6 6', op: 0 });
    // 左：桌上的糖
    const tb = mk('g', { opacity: 0 }, G1); desk(tb, 250, 350, GY - 76, GY);
    const candy = mk('g', {}, tb); mk('ellipse', { cx: 300, cy: GY - 92, rx: 20, ry: 13, fill: 'rgba(235,162,124,.6)', stroke: '#eba27c', 'stroke-width': 2 }, candy);
    P(candy, `M280,${GY - 92} L266,${GY - 102} L266,${GY - 82} Z M320,${GY - 92} L334,${GY - 102} L334,${GY - 82} Z`, { c: '#eba27c', w: 2, fill: 'rgba(235,162,124,.35)' });
    const cS1 = chip(G1, 300, 174, '甜', { s: 26, c: GOLDT, bc: GOLDT, w: 64, h: 48 }), cS2 = chip(G1, 300, 174, '没意思', { s: 22, c: '#9a9a9a', bc: 'rgba(154,154,154,.6)' });
    // 右：架子上的圣经
    const pd = podiumG(G1, 666, 734, GY - 96, GY), bib = openBookG(G1, 700, GY - 110, 1.05), bgl = glowW(G1, 700, GY - 112, 56, { a: .7, rays: 0 });
    const cB1 = chip(G1, 700, 174, '没意思', { s: 22, c: '#9a9a9a', bc: 'rgba(154,154,154,.6)' }), cB2 = chip(G1, 700, 174, '甜', { s: 26, c: GOLDT, bc: GOLDT, w: 64, h: 48 });

    on(tl, lt, tE - .3, .8); on(tl, [tb, pd], tE - .3, .6); on(tl, bib, tE - .2, .5); tl.to(bib, { opacity: .45, duration: .01 }, tE + .4);
    me.show(tl, tE - .2); me.breathe(tl, tE, tGa + .5);
    drawOn(tl, ray, t0 + .7, .8); on(tl, ray, t0 + .7, .1); popC(tl, ht, t0 + 1.4); tl.to(ht, { scale: 1.25, transformOrigin: '50% 50%', duration: .35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, t0 + 1.9); fadeOut(tl, ray, t0 + 2.4, .5);
    // 糖：甜 → 没意思
    me.turn(tl, tSw - .2, -1); me.pose(tl, tSw + .1, 'reach', .5); POP(tl, cS1, tSw + .85); sparkle(tl, G1, 300, GY - 96, tSw + .6, { r: 24 }); me.face(tl, tSw + .5, 'happy');
    UNPOP(tl, cS1, tMe + .5, .3); tl.to(candy, { opacity: .35, duration: .6 }, tMe + .4); POP(tl, cS2, tMe + .85); me.face(tl, tMe + .5, 'blank'); me.pose(tl, tMe + .6, 'stand', .5);
    // 圣经：没意思 → 甜
    me.turn(tl, tBl - .1, 1); POP(tl, cB1, tBl + .8);
    UNPOP(tl, cB1, tNw + .2, .3); tl.to(bib, { opacity: 1, duration: .4 }, tNw); on(tl, bgl, tNw, .6); POP(tl, cB2, tNw + .45); sparkle(tl, G1, 700, GY - 116, tNw + .5, { r: 30 });
    me.pose(tl, tNw + .1, 'reach', .5); me.face(tl, tNw + .3, 'happy');
    // 花园那个下午
    tl.to(G1, { opacity: 0, duration: .7 }, tGa - .1); tl.to(lt, { opacity: .55, duration: .7 }, tGa);
    const G2 = mk('g', {}, svg);
    const tr = treeG(G2, 190, GY, 1.05);
    const au = person(G2, { x: 380, y: GY, h: 170, beard: true, op: 0 }); au.face(tl, 0, 'neutral', .01);
    const things = [
      g => { [[-10, 8], [8, 8], [-1, -6]].forEach(([dx, dy]) => gsap.set(coinG(g, dx, dy, 10), { opacity: 1 })); },
      g => gsap.set(crown(g, 0, 10, .8), { opacity: 1 }),
      g => gsap.set(heartG(g, 0, 0, 13, { fill: 'rgba(229,140,150,.45)', c: '#e58c96' }), { opacity: 1 }),
      g => { mk('rect', { x: -24, y: -15, width: 48, height: 30, fill: 'rgba(242,227,194,.5)', stroke: '#f1e8d6', 'stroke-width': 2 }, g); P(g, 'M-14,-6 L14,-6 M-14,1 L10,1 M-14,8 L12,8', { c: 'rgba(120,90,60,.8)', w: 1.6 });
        [-1, 1].forEach(k => mk('rect', { x: k * 24 - 5, y: -19, width: 10, height: 38, rx: 5, fill: 'rgba(191,174,146,.7)', stroke: '#bfae92', 'stroke-width': 2 }, g)); },
    ];
    const POS = [[446, 262], [452, 186], [334, 176], [314, 254]];
    const TH = things.map((f, i) => { const g = mk('g', { opacity: 0 }, G2); const c = mk('g', { transform: `translate(${POS[i][0]},${POS[i][1]})` }, g); f(c); g._o = POS[i].join(' '); return g; });
    const lNb = L(G2, 380, GY + 32, '没人逼他', SOFTT, 22);
    on(tl, tr, tGa, .7); au.show(tl, tGa + .1); au.breathe(tl, tGa, END);
    TH.forEach((g, i) => { POP(tl, g, tFe + .2 + i * .3); tl.to(g, { y: -5, duration: .8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tFe + .7 + i * .3); });
    au.pose(tl, tFe + .3, 'hug', .6); au.face(tl, tFe + .4, 'worry');
    // 扔掉，倒成了高兴的事
    au.face(tl, tTo + .1, 'smile');
    TH.forEach((g, i) => { const t = tTo + .25 + i * .42; au.to(tl, t - .12, .16, { a1: 40, e1: 60 }); au.to(tl, t + .04, .2, { a1: 150, e1: 10 }, 'power2.out');
      tl.to(g, { x: 760 + i * 50 - POS[i][0], duration: .9, ease: 'power1.out' }, t); tl.to(g, { y: -90 - i * 12, duration: .45, ease: 'sine.out' }, t); tl.to(g, { y: 40, duration: .45, ease: 'sine.in' }, t + .45); tl.to(g, { opacity: 0, duration: .3 }, t + .7); });
    au.pose(tl, tTo + 2.1, 'open', .5); au.face(tl, tJo + .2, 'laugh'); au.hop(tl, tJo + .4, 10, 2); sparkle(tl, G2, 380, GY - 190, tJo + .5, { r: 28 });
    on(tl, lNb, tNb + .15, .5);
    au.pose(tl, tRe + .1, 'up', .7); au.face(tl, tRe + .2, 'content'); pulse(tl, lt, tRe + .2, 1.1, 1, .7);
  };

  // ════════ 米兰的那一天：爬到了帝国的中心，却羡慕一个喝醉的乞丐 ════════
  // ── 左下小镇的房子，一条坡路通到右上帝国的宫殿；三十多岁的奥古斯丁拿着给皇帝写的稿子一路走上去：他做到了。
  //    然后是米兰街头：他攥着稿子、冒着汗，墙根坐着一个喝醉的乞丐，拿着酒瓶哈哈大笑；他心里一个问号。
  //    日历翻过十几年，一本打开的书亮起来：他明白了，写成了一句话
  A.beggar3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMi = OPT(AT, s, 'milan', t0 + 2.5), tAg = OPT(AT, s, 'age', tMi + 1.4), tCe = OPT(AT, s, 'center', tAg + 1), tWr = OPT(AT, s, 'write', tCe + .9), tTo = OPT(AT, s, 'town', tWr + 1.6), tMa = OPT(AT, s, 'made', tTo + 2.4),
      tEn = OPT(AT, s, 'envy', tMa + 1.4), tDr = OPT(AT, s, 'drunk', tEn + 2), tWh = OPT(AT, s, 'why', tDr + 1.4), tLa = OPT(AT, s, 'later', tWh + 2.1), tWo = OPT(AT, s, 'wrote', tLa + 2.5), END = tWo + 1.1;
    ground(svg, 40, 960, GY, { a: .3 });
    const G1 = mk('g', {}, svg);
    const hm = house(G1, 96, GY, 90, 72, { op: 0 }); const lTo = L(G1, 96, GY + 32, '小镇', SOFTT, 22);
    const X0 = 150, X1 = 730, Y1 = 152, yAt = x => GY - (x - X0) * (GY - Y1) / (X1 - X0);
    const road = mk('g', { opacity: 0 }, G1); P(road, `M${X0},${GY} L${X1},${Y1} L760,${Y1}`, { c: '#bfae92', w: 3 });
    for (let x = X0 + 40; x < X1; x += 60) P(road, `M${x},${yAt(x) + 8} L${x + 14},${yAt(x + 14) + 8}`, { c: 'rgba(191,174,146,.5)', w: 2 });
    const pal = mk('g', { opacity: 0 }, G1);
    mk('path', { d: `M740,${Y1} L960,${Y1} M748,${Y1} L748,${Y1 - 64} M792,${Y1} L792,${Y1 - 64} M836,${Y1} L836,${Y1 - 64} M880,${Y1} L880,${Y1 - 64} M924,${Y1} L924,${Y1 - 64} M736,${Y1 - 64} L964,${Y1 - 64} L850,${Y1 - 108} Z`, fill: 'rgba(242,211,140,.08)', stroke: GOLDT, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, pal);
    const pgl = glowW(G1, 850, Y1 - 60, 110, { a: .4 });
    const lMi = L(G1, 850, 30, '米兰', GOLDT, 24), lCe = L(G1, 850, Y1 + 34, '帝国的中心', GOLDT, 22), lAg = L(G1, 420, 330, '30多岁', SOFTT, 22);
    const au = person(G1, { x: 190, y: yAt(190), h: 132, beard: true, op: 0 }); au.face(tl, 0, 'neutral', .01);
    const sc = scrollH(au.root, 40, 28); au.hold(sc, 1, 12, -6);
    // 米兰街头
    const G2 = mk('g', {}, svg);
    const wall = mk('g', { opacity: 0 }, G2); P(wall, `M60,${GY} L60,${GY - 150} L420,${GY - 150} L420,${GY}`, { c: 'rgba(191,174,146,.6)', w: 2.4 });
    // 砖：每排从墙左边砌到右边，错缝的那几排两头是半块砖（都在墙里面）
    for (let r = 0; r < 4; r++) { const off = (r % 2) * 30; for (let x0 = 64 - off; x0 < 416; x0 += 60) { const a = Math.max(64, x0), b = Math.min(416, x0 + 52); if (b - a < 12) continue;
      mk('rect', { x: a, y: GY - 146 + r * 36, width: b - a, height: 30, rx: 2, fill: 'rgba(191,174,146,.05)', stroke: 'rgba(191,174,146,.25)', 'stroke-width': 1.2 }, wall); } }
    const bg = person(G2, { x: 250, y: GY, h: 150, op: 0, beard: true, c: '#d9cfbd' }); bg.pose(tl, 0, 'sitFloor', .01, { a1: 80, e1: 70, a2: 40, e2: 60, head: -6 }); bg.face(tl, 0, 'laugh', .01);
    const bt = held(mk('g', { opacity: 0 }, bg.root)); gsap.set(wineG(bt, 0, 22), { opacity: 1 }); bg.hold(bt, 1, 0, -6, -30);
    const lDr = L(G2, 250, GY + 32, '喝醉的乞丐', SOFTT, 22);
    const a2 = person(G2, { x: 640, y: GY, h: 170, beard: true, f: -1, op: 0 }); a2.pose(tl, 0, 'stand', .01, { a1: 40, e1: 70 }); a2.face(tl, 0, 'worry', .01);
    const sc2 = scrollH(a2.root, 46, 30); a2.hold(sc2, 1, 10, -6);
    const th = bubble(G2, 600, 110, 150, 84, 630, 174, { kind: 'think', c: COOLT }); th._o = '630 174';
    const fc = mk('g', {}, th.inner); mk('circle', { cx: 600, cy: 110, r: 22, fill: 'rgba(217,207,189,.15)', stroke: '#d9cfbd', 'stroke-width': 2.4 }, fc);
    P(fc, 'M589,104 q4,-4 8,0 M603,104 q4,-4 8,0 M588,116 Q600,130 612,116', { c: '#d9cfbd', w: 2 });
    const q = qm(svg, 676, 150, 52);
    const cal = calendarG(svg, 860, 150, 5), lLa = L(svg, 860, 230, '十几年后', SOFTT, 22); cal.g._o = cal.o;
    const bk = openBookG(svg, 860, 290, 1.1), bkg = glowW(svg, 860, 290, 60, { a: .6 });

    on(tl, [hm.g, road], tE - .3, .6); on(tl, [pal, pgl], tE - .1, .8); au.show(tl, tE - .1); au.breathe(tl, tE, tEn);
    on(tl, lMi, tMi + .1, .5); on(tl, lAg, tAg + .1, .5); on(tl, lCe, tCe + .1, .5); pulse(tl, pgl, tCe + .2, 1.12, 1, .6);
    on(tl, sc, tWr + .1, .4); au.pose(tl, tWr, 'stand', .4, { a1: 50, e1: 50 }); on(tl, lTo, tTo + .25, .4);
    // 一路走上去（沿坡）
    const W0 = tAg - .3, WD = tMa - .2 - W0, xs = 190, xe = 700;
    au.set(tl, W0, { stride: (xe - xs) / Math.round((xe - xs) / 42) }); au.to(tl, W0, WD, { x: xe, y: yAt(xe), ph: au.cur.ph + Math.round((xe - xs) / 42) * Math.PI }, 'none');
    au.to(tl, W0, .35, { walk: 1 }, 'sine.out'); au.to(tl, W0 + WD - .35, .35, { walk: 0 }, 'sine.in');
    au.face(tl, tMa + .1, 'happy'); au.pose(tl, tMa + .1, 'stand', .5, { a1: 50, e1: 50, a2: 140, e2: 10 }); sparkle(tl, G1, 700, Y1 - 150, tMa + .3, { r: 30 });
    // 米兰街头：羡慕一个喝醉的乞丐
    tl.to(G1, { opacity: 0, duration: .7 }, tEn - .2);
    on(tl, wall, tEn, .6); bg.show(tl, tEn + .1); on(tl, bt, tEn + .2, .3); bg.breathe(tl, tEn, END); a2.show(tl, tEn + .2); on(tl, sc2, tEn + .3, .3); a2.breathe(tl, tEn, END);
    haha(tl, G2, 280, GY - 160, tEn + .6, END - tEn - 1, { c: '#e2d6bd' }); for (let t = tEn + .5; t < END - .6; t += 1.1) bg.to(tl, t, .3, { head: -16, lean: -6 }), bg.to(tl, t + .4, .4, { head: -4, lean: 0 });
    a2.sweat(tl, tEn + .8, 1.4); POP(tl, th, tEn + 1.0); on(tl, lDr, tDr + .1, .5);
    UNPOP(tl, th, tWh + .6, .3); POP(tl, q, tWh + 1.3); a2.face(tl, tWh + 1.2, 'look');
    // 十几年后他明白了：写成了一句话
    POP(tl, cal.g, tLa); on(tl, lLa, tLa + .2, .4); cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .28, ease: 'power2.in' }, tLa + .4 + i * .26));
    fadeOut(tl, q, tLa + 1.2, .4); a2.face(tl, tLa + 1.3, 'content');
    on(tl, bkg, tWo - .2, .6); POP(tl, bk, tWo - .1);
  };

  // ── 第二批零件 ──
  const heartD = (x, y, s) => `M${x},${y + s * .9} C${x - s * 1.4},${y - s * .1} ${x - s * .9},${y - s * 1.2} ${x},${y - s * .45} C${x + s * .9},${y - s * 1.2} ${x + s * 1.4},${y - s * .1} ${x},${y + s * .9} Z`;
  IC.coin = (g, x, y, c = GOLDT) => { mk('circle', { cx: x, cy: y, r: 10, fill: 'rgba(242,211,140,.22)', stroke: c, 'stroke-width': 1.8 }, g); mk('circle', { cx: x, cy: y, r: 5.5, fill: 'none', stroke: c, 'stroke-width': 1.2 }, g); };
  IC.heart = (g, x, y) => mk('path', { d: heartD(x, y + 1, 10), fill: 'rgba(229,140,150,.35)', stroke: '#e58c96', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, g);
  IC.thumb = (g, x, y, c = GOLDT) => P(g, `M${x - 10},${y + 9} L${x - 10},${y - 1} L${x - 5},${y - 1} L${x - 5},${y + 9} Z M${x - 5},${y - 1} L${x - 1},${y - 10} Q${x + 3},${y - 12} ${x + 3},${y - 6} L${x + 2},${y - 2} L${x + 9},${y - 2} Q${x + 11},${y} ${x + 10},${y + 3} L${x + 8},${y + 9} L${x - 5},${y + 9}`, { c, w: 1.6, fill: 'rgba(242,211,140,.16)' });
  // 一块积木（中心 x, y）：图标 + 字
  const block = (par, x, y, t, icon, w = 172, h = 34) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 6, fill: 'rgb(24,23,30)', stroke: 'rgba(205,191,163,.8)', 'stroke-width': 1.8 }, g);
    if (icon) icon(g, x - w / 2 + 22, y);
    text(g, x + 13, y + 7, t, { s: 20, c: INKT, font: 'LXGW WenKai', wt: 400, ls: '0.04em' }); g._o = `${x} ${y}`; return g; };
  // 齿轮（中心 x, y）
  const gearG = (par, x, y, r, n = 8, c = '#bfae92') => { const g = mk('g', {}, par); let d = '';
    for (let i = 0; i < n * 2; i++) { const a0 = i / (n * 2) * Math.PI * 2, a1 = (i + 1) / (n * 2) * Math.PI * 2, R = i % 2 ? r : r * 1.3;
      d += (i ? ' L' : 'M') + (x + R * Math.cos(a0)).toFixed(1) + ',' + (y + R * Math.sin(a0)).toFixed(1) + ' L' + (x + R * Math.cos(a1)).toFixed(1) + ',' + (y + R * Math.sin(a1)).toFixed(1); }
    mk('path', { d: d + ' Z', fill: 'rgba(191,174,146,.12)', stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g);
    mk('circle', { cx: x, cy: y, r: r * .36, fill: 'rgb(18,17,22)', stroke: c, 'stroke-width': 1.8 }, g); g._o = `${x} ${y}`; return g; };
  // 金色的小偶像（底座中心 x, gy）：举着两只手的小人站在台子上
  const idolG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 15 * s, y: gy - 8 * s, width: 30 * s, height: 8 * s, rx: 1.5, fill: 'rgba(242,211,140,.35)', stroke: GOLDT, 'stroke-width': 1.6 }, g);
    mk('path', { d: `M${x - 9 * s},${gy - 8 * s} L${x - 6 * s},${gy - 30 * s} Q${x},${gy - 34 * s} ${x + 6 * s},${gy - 30 * s} L${x + 9 * s},${gy - 8 * s} Z`, fill: 'rgba(242,211,140,.5)', stroke: GOLDT, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, g);
    mk('circle', { cx: x, cy: gy - 39 * s, r: 6.5 * s, fill: 'rgba(242,211,140,.5)', stroke: GOLDT, 'stroke-width': 1.6 }, g);
    P(g, `M${x - 6 * s},${gy - 27 * s} L${x - 13 * s},${gy - 38 * s} M${x + 6 * s},${gy - 27 * s} L${x + 13 * s},${gy - 38 * s}`, { c: GOLDT, w: 1.8 });
    g._o = `${x} ${gy - 20 * s}`; return g; };
  // 放大的手机（中心 x, y）：号码栏、键盘、拨号键；num 是号码栏里的字（先藏着）
  const phoneBig = (par, x, y, num = '？？？') => { const g = mk('g', { opacity: 0 }, par), w = 124, h = 214;
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 16, fill: 'rgba(14,16,24,.96)', stroke: '#cfd8e8', 'stroke-width': 2.6 }, g);
    const lit = mk('rect', { x: x - w / 2 + 8, y: y - h / 2 + 16, width: w - 16, height: h - 32, rx: 6, fill: 'rgba(159,198,255,.08)' }, g);
    mk('rect', { x: x - 44, y: y - h / 2 + 26, width: 88, height: 30, rx: 5, fill: 'rgba(0,0,0,.35)', stroke: 'rgba(207,216,232,.4)', 'stroke-width': 1.2 }, g);
    const nm = text(g, x, y - h / 2 + 48, num, { s: 20, c: '#e8a090', font: 'LXGW WenKai', wt: 400, ls: '0.12em' }); nm.setAttribute('opacity', 0);
    const keys = mk('g', {}, g);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) mk('circle', { cx: x - 30 + c * 30, cy: y - 22 + r * 27, r: 10, fill: 'rgba(207,216,232,.08)', stroke: 'rgba(207,216,232,.45)', 'stroke-width': 1.2 }, keys);
    mk('circle', { cx: x, cy: y + h / 2 - 24, r: 12, fill: 'rgba(159,211,154,.45)', stroke: '#9fd39a', 'stroke-width': 1.6 }, g);
    g._o = `${x} ${y}`; return { g, lit, nm, keys, x, y, w, h }; };
  // 服务铃（底边中心 x, gy）
  const bellG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x - 26},${gy - 5} Q${x - 26},${gy - 34} ${x},${gy - 36} Q${x + 26},${gy - 34} ${x + 26},${gy - 5} Z`, fill: 'rgba(242,211,140,.3)', stroke: GOLDT, 'stroke-width': 2.2 }, g);
    mk('rect', { x: x - 32, y: gy - 6, width: 64, height: 6, rx: 2, fill: 'rgba(242,211,140,.4)', stroke: GOLDT, 'stroke-width': 1.6 }, g);
    mk('rect', { x: x - 3, y: gy - 45, width: 6, height: 9, rx: 1.5, fill: GOLDT }, g); g._o = `${x} ${gy - 20}`; return g; };
  // 祷告卡：字里的“我”单独是一个 tspan（g._me），后面可以变成金色
  const cardMe = (par, x, y, t, w = 330, h = 44) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 10, fill: 'rgba(14,16,24,.92)', stroke: 'rgba(205,191,163,.6)', 'stroke-width': 1.8 }, g);
    const e = text(g, x, y + 7, '', { s: 20, c: INKT, font: 'LXGW WenKai', wt: 400, ls: '0.05em' }); g._me = [];
    t.split(/(我)/).forEach(seg => { if (!seg) return; const sp = mk('tspan', {}, e); sp.textContent = seg; if (seg === '我') g._me.push(sp); });
    g._o = `${x} ${y}`; return g; };
  // 带箭头的线（虚线 dash 可选），整组先藏着
  const arrowG = (par, x0, y0, x1, y1, o = {}) => { const g = mk('g', { opacity: 0 }, par), a = Math.atan2(y1 - y0, x1 - x0), k = o.k || 12, c = o.c || GOLDT, w = o.w || 2.6;
    P(g, `M${x0},${y0} L${x1},${y1}`, { c, w, dash: o.dash });
    P(g, `M${(x1 - k * Math.cos(a - .5)).toFixed(1)},${(y1 - k * Math.sin(a - .5)).toFixed(1)} L${x1},${y1} L${(x1 - k * Math.cos(a + .5)).toFixed(1)},${(y1 - k * Math.sin(a + .5)).toFixed(1)}`, { c, w });
    return g; };
  // 一个人的“虚影”：所有线条变成点线（尘土做的人）
  const dotted = (p, dash = '3 4') => p.outer.querySelectorAll('path,circle,ellipse,line').forEach(e => e.setAttribute('stroke-dasharray', dash));

  // ════════ 我们也在跑：一层层垒起来的好东西，压上整颗心就撑不住——像把整栋房子压在一把椅子上 ════════
  // ── 左：一个人跑过来；钱、成绩、职位、一段感情、孩子的出息、别人的认可一块块垒起来（都是好东西）；
  //    他把一颗大大的心放到最上面——摇晃、裂开。右：一栋房子从天上落到一把椅子上，椅子被压扁、裂了；
  //    房子挪走，椅子好好的，有人坐上去（✓）——椅子没毛病，只是用错了
  A.chair3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMo = OPT(AT, s, 'money', t0 + 3.6), tGr = OPT(AT, s, 'grade', tMo + .7), tPo = OPT(AT, s, 'post', tGr + .8), tLo = OPT(AT, s, 'love', tPo + 1.1),
      tKi = OPT(AT, s, 'kid', tLo + 1.2), tAp = OPT(AT, s, 'approv', tKi + 1), tGd = OPT(AT, s, 'good', tAp + 1.2), tHt = OPT(AT, s, 'heart', tGd + 3),
      tCr = OPT(AT, s, 'crack', tHt + 3.2), tHo = OPT(AT, s, 'house', tCr + 1.6), tPr = OPT(AT, s, 'press', tHo + 1.4), tFi = OPT(AT, s, 'fine', tPr + 1.6), tWr = OPT(AT, s, 'wrong', tFi + 1.4), END = tWr + 1.2;
    ground(svg, 40, 960, GY, { a: .3 });
    const SX = 350, ST = mk('g', {}, svg);
    const IT = [['钱', IC.coin], ['成绩', IC.star], ['职位', IC.case], ['一段感情', IC.heart], ['孩子的出息', IC.cap], ['别人的认可', IC.thumb]];
    const BL = IT.map(([t, ic], i) => block(ST, SX, GY - 18 - i * 36, t, ic));
    const cracks = [[SX - 72, GY - 30, SX - 26, GY - 52], [SX + 18, GY - 104, SX + 72, GY - 124], [SX - 66, GY - 176, SX - 16, GY - 198], [SX + 28, GY - 162, SX + 70, GY - 140]].map(([a, b, c, d]) => jagP(ST, a, b, c, d, REDT));
    const hTop = heartG(ST, SX, GY - 243, 30, { fill: 'rgba(242,211,140,.45)', c: GOLDT, w: 3 });
    const lGd = L(svg, SX, 64, '都是好东西', GOLDT, 22);
    const p = person(svg, { x: 40, y: GY, h: 166, op: 0 }); p.face(tl, 0, 'neutral', .01);
    const hHeld = held(mk('g', { opacity: 0 }, p.root)); gsap.set(heartG(hHeld, 0, 0, 22, { fill: 'rgba(242,211,140,.45)', c: GOLDT, w: 3 }), { opacity: 1 }); p.hold(hHeld, 1, 16, -6);
    // 右：椅子（先按一个坐着的人量好尺寸）、从天上落下来的房子
    const CX = 770, si = person(svg, { x: CX, y: GY, h: 158, op: 0 }); si.pose(tl, 0, 'sit', .01, { a1: 30, e1: 40, a2: 24, e2: 46 }); si.face(tl, 0, 'smile', .01);
    const chG = mk('g', { opacity: 0 }, svg); chair(chG, si, CX, GY, 1, { w: 3.6, op: 1 }); svg.appendChild(si.outer);
    const lx = CX - si.H * .08, rx = CX + si.H * .11, SEAT = GY - si.SH;
    const chCr = [jagP(chG, lx - 4, SEAT + 6, lx + 6, GY - 8, REDT), jagP(chG, rx - 4, SEAT + 6, rx + 6, GY - 8, REDT)];
    const HS = house(svg, CX + 4, SEAT, 210, 92, { op: 0 });
    mk('rect', { x: CX - 70, y: SEAT - 56, width: 34, height: 56, rx: 2, fill: 'rgba(242,211,140,.08)', stroke: '#d9c9a8', 'stroke-width': 2.2 }, HS.g);
    mk('rect', { x: CX + 10, y: SEAT - 66, width: 56, height: 36, rx: 2, fill: 'rgba(255,226,160,.16)', stroke: '#d9c9a8', 'stroke-width': 2.2 }, HS.g);
    P(HS.g, `M${CX + 38},${SEAT - 66} L${CX + 38},${SEAT - 30} M${CX + 10},${SEAT - 48} L${CX + 66},${SEAT - 48}`, { c: '#d9c9a8', w: 1.6 });
    const puffs = [0, 1, 2, 3, 4, 5].map(i => mk('circle', { cx: CX - 70 + i * 28, cy: GY - 6, r: 7, fill: 'rgba(191,174,146,.35)', opacity: 0 }, svg));
    const okC = ok(svg, CX + 84, 168, 46);
    const lWr = L(svg, 560, 80, '用错了', REDT, 30);

    // 我们也在跑
    p.show(tl, t0 - .1); p.walk(tl, t0, 200, 1.3, { stride: 66 }); p.breathe(tl, t0 + 1.4, END);
    // 一块块垒起来
    [tMo, tGr, tPo, tLo, tKi, tAp].forEach((t, i) => tl.fromTo(BL[i], { opacity: 0, y: -46 }, { opacity: 1, y: 0, duration: .32, ease: 'power2.in', immediateRender: false }, t + .05));
    p.face(tl, tMo + .4, 'smile'); on(tl, lGd, tGd + .55, .5); p.nod(tl, tGd + .6, 2, 6);
    // 整颗心放上去
    p.pose(tl, tHt, 'carry', .4); popC(tl, hHeld, tHt + .1); p.face(tl, tHt + .1, 'happy');
    p.walk(tl, tHt + .5, 248, .8, { stride: 40 }); p.pose(tl, tHt + 1.35, 'reachUp', .45);
    tl.to(hHeld, { opacity: 0, duration: .15 }, tHt + 1.85); tl.fromTo(hTop, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: .3, ease: 'power2.in', immediateRender: false }, tHt + 1.8);
    p.pose(tl, tHt + 2.3, 'stand', .5); p.face(tl, tHt + 2.4, 'content');
    // 撑不住：摇晃、裂开
    fadeOut(tl, lGd, tCr - .2, .3); tl.to(ST, { rotation: 2.4, svgOrigin: `${SX} ${GY}`, duration: .11, yoyo: true, repeat: 9, ease: 'sine.inOut' }, tCr + .05);
    cracks.forEach((c, i) => drawOn(tl, c, tCr + .15 + i * .14, .25));
    tl.to(hTop, { y: 8, rotation: -10, svgOrigin: `${SX} ${GY - 243}`, duration: .5, ease: 'power2.in' }, tCr + .6);
    p.face(tl, tCr + .1, 'worry'); p.to(tl, tCr + .1, .3, { lean: -8 }); p.sweat(tl, tCr + .3, 1.2);
    // 房子压在椅子上
    tl.to([ST, p.outer], { opacity: .4, duration: .6 }, tHo - .1);
    gsap.set(HS.g, { y: -360 }); on(tl, chG, tHo - .1, .5);
    tl.to(HS.g, { opacity: 1, duration: .4 }, tHo + .1); tl.to(HS.g, { y: -130, duration: Math.max(.6, tPr - tHo - .2), ease: 'sine.out' }, tHo + .1);
    tl.to(HS.g, { y: 0, duration: .3, ease: 'power3.in' }, tPr);
    tl.to(chG, { scaleY: .7, svgOrigin: `${CX} ${GY}`, duration: .12, ease: 'power2.out' }, tPr + .3); tl.to(HS.g, { y: si.SH * .3, duration: .12, ease: 'power2.out' }, tPr + .3);
    chCr.forEach((c, i) => drawOn(tl, c, tPr + .32 + i * .08, .2));
    puffs.forEach((c, i) => tl.fromTo(c, { opacity: .8, scale: .5, svgOrigin: `${CX - 70 + i * 28} ${GY - 6}` }, { opacity: 0, scale: 1.8, x: (i - 2.5) * 10, y: -14, duration: .8, ease: 'power2.out', immediateRender: false }, tPr + .34));
    tl.to(HS.g, { x: 3, duration: .05, yoyo: true, repeat: 5 }, tPr + .44);
    // 椅子没毛病：房子挪走，有人坐上去
    tl.to(HS.g, { y: -380, opacity: 0, duration: .7, ease: 'power2.in' }, tFi);
    tl.to(chG, { scaleY: 1, svgOrigin: `${CX} ${GY}`, duration: .45, ease: 'back.out(2.4)' }, tFi + .15); tl.to(chCr, { opacity: 0, duration: .3 }, tFi + .15);
    si.show(tl, tFi + .55, .5); si.breathe(tl, tFi + .6, END); POP(tl, okC, tFi + .85);
    // 只是你用错了
    on(tl, lWr, tWr + .1, .4);
  };

  // ════════ 人心就像一座建造偶像的工厂：流水线全年无休 ════════
  // ── 左边一座工厂（墙上一颗心、两个齿轮在转、烟囱冒烟），传送带通到右边；先出来金色的小偶像：
  //    右边的人接过一个——不管用了，裂开、扔到一边；马上又出来一个新的。再出来的是：考上大学、找到工作、
  //    结了婚、买了房子、孩子上了好学校……都从传送带的尽头掉进一堆里。流水线全年无休
  A.factory3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFa = OPT(AT, s, 'factory', t0 + 1.8), tNo = OPT(AT, s, 'now', tFa + 3.7), tMk = OPT(AT, s, 'make', tNo + 5), tBr = OPT(AT, s, 'broke', tMk + 3.8), tNw = OPT(AT, s, 'nw', tBr + 2),
      tUn = OPT(AT, s, 'uni', tNw + 3.6), tJb = OPT(AT, s, 'job', tUn + 1.45), tWd = OPT(AT, s, 'wed', tJb + 1.4), tHs = OPT(AT, s, 'house', tWd + 1.15), tKd = OPT(AT, s, 'kid', tHs + 2), tLn = OPT(AT, s, 'line', tKd + 2.4), tNr = OPT(AT, s, 'norest', tLn + 1), END = tNr + 1.2;
    ground(svg, 40, 960, GY, { a: .3 });
    // 工厂
    const FT = GY - 150, fac = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: 210, y: 112, width: 26, height: FT - 112 + 20, fill: 'rgb(26,24,24)', stroke: '#bfae92', 'stroke-width': 2.4 }, fac);
    mk('path', { d: `M46,${GY} L46,${FT - 38} L98,${FT} L98,${FT - 38} L150,${FT} L150,${FT - 38} L202,${FT} L202,${FT - 38} L254,${FT} L254,${GY} Z`, fill: 'rgb(26,24,24)', stroke: '#bfae92', 'stroke-width': 3, 'stroke-linejoin': 'round' }, fac);
    gsap.set(heartG(fac, 150, GY - 96, 19, { fill: 'rgba(229,140,150,.35)', c: '#e58c96', w: 2.6 }), { opacity: 1 });
    mk('rect', { x: 230, y: GY - 120, width: 24, height: 50, fill: 'rgba(255,226,160,.12)', stroke: '#bfae92', 'stroke-width': 2 }, fac);
    const g1 = gearG(fac, 82, GY - 40, 15, 8), g2 = gearG(fac, 114, GY - 30, 10, 6);
    const lHe = L(svg, 150, 82, '人心', '#e58c96', 24), lFa = L(svg, 150, GY + 32, '建造偶像的工厂', SOFTT, 22);
    // 传送带
    const BT = GY - 70, belt = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: 254, y: BT, width: 556, height: 14, rx: 7, fill: 'rgba(191,174,146,.08)', stroke: '#bfae92', 'stroke-width': 2.2 }, belt);
    const bTop = P(belt, `M262,${BT + 1} L802,${BT + 1}`, { c: 'rgba(242,211,140,.55)', w: 2.2, dash: '10 9' });
    for (let x = 270; x < 810; x += 54) mk('circle', { cx: x, cy: BT + 7, r: 4, fill: 'none', stroke: 'rgba(191,174,146,.7)', 'stroke-width': 1.4 }, belt);
    P(belt, `M300,${BT + 14} L292,${GY} M540,${BT + 14} L540,${GY} M790,${BT + 14} L798,${GY}`, { c: '#bfae92', w: 2.4 });
    // 尽头那一堆
    const pile = mk('path', { d: `M760,${GY} Q790,${GY - 26} 812,${GY - 30} Q840,${GY - 28} 866,${GY} Z`, fill: 'rgba(242,211,140,.1)', stroke: 'rgba(242,211,140,.45)', 'stroke-width': 1.8, opacity: 0 }, svg);
    let pk = .35; gsap.set(pile, { scale: pk, svgOrigin: `812 ${GY}` });
    const grow = t => { pk = Math.min(1, pk + .13); on(tl, pile, t, .3); tl.to(pile, { scale: pk, svgOrigin: `812 ${GY}`, duration: .3 }, t); };
    // 右边的人
    const p = person(svg, { x: 878, y: GY, h: 164, f: -1, op: 0 }); p.face(tl, 0, 'look', .01);
    const HX = 838, HYb = GY - 92;   // 拿在手里时偶像底座的位置
    const lNr = L(svg, 540, 84, '全年无休', REDT, 30); lNr._o = '540 74';

    const V = 175, X0 = 268, XE = 800;
    // 偶像：从门口出来，沿着传送带走到尽头
    const mkIdol = (t, take) => { const g = idolG(svg, X0, BT); const tA = t + (XE - X0 - 16) / V;
      on(tl, g, t, .25); tl.to(g, { x: XE - X0 - 16, duration: tA - t, ease: 'none' }, t);
      if (!take) { tl.to(g, { y: GY - BT - 8, opacity: 0, duration: .45, ease: 'power2.in' }, tA); grow(tA + .35); }
      return { g, tA }; };
    const drop = (g, t) => { tl.to(g, { x: 812 - X0, y: GY - BT - 10, opacity: 0, duration: .45, ease: 'power2.in' }, t); grow(t + .35); };

    on(tl, fac, tE - .3, .7); on(tl, belt, tE - .1, .6); on(tl, lHe, t0 + .3, .5); on(tl, lFa, tFa + .5, .5);
    p.show(tl, tE + .2); p.breathe(tl, tE, END);
    // 齿轮、烟、传送带一直在动（说到“流水线全年无休”转得更快）
    const k1 = Math.max(1, tLn - tE);
    tl.to(g1, { rotation: 140 * k1 / 2, svgOrigin: g1._o, duration: k1, ease: 'none' }, tE); tl.to(g2, { rotation: -200 * k1 / 2, svgOrigin: g2._o, duration: k1, ease: 'none' }, tE);
    tl.to(g1, { rotation: '+=' + 330 * (END - tLn + .5) / 2, svgOrigin: g1._o, duration: END - tLn + .5, ease: 'none' }, tLn); tl.to(g2, { rotation: '-=' + 480 * (END - tLn + .5) / 2, svgOrigin: g2._o, duration: END - tLn + .5, ease: 'none' }, tLn);
    tl.fromTo(bTop, { strokeDashoffset: 0 }, { strokeDashoffset: -(END - tE) * V, duration: END - tE + .5, ease: 'none', immediateRender: false }, tE);
    for (let t = tE, i = 0; t < END; t += t < tLn ? .85 : .45, i++) { const c = mk('circle', { cx: 223, cy: 110, r: 8, fill: 'rgba(200,196,190,.32)', opacity: 0 }, svg);
      tl.fromTo(c, { opacity: .6, scale: .6, x: 0, y: 0, svgOrigin: '223 110' }, { opacity: 0, scale: 2.4, x: 18 + (i % 3) * 8, y: -64, duration: 2.1, ease: 'sine.out', immediateRender: false }, t); }
    // 不停地在创造偶像
    const I1 = mkIdol(tMk + .3, true); mkIdol(tMk + 1.5, false);
    tl.to(I1.g, { x: HX - X0, y: HYb - BT, duration: .35, ease: 'power2.out' }, I1.tA); p.pose(tl, I1.tA - .2, 'carry', .35, { a1: 50, e1: 46 }); p.face(tl, I1.tA + .1, 'happy');
    // 不管用了：裂开、扔掉
    const ic1 = jagP(svg, HX - 4, HYb - 40, HX + 6, HYb - 10, REDT), ic2 = jagP(svg, HX + 6, HYb - 30, HX - 6, HYb - 14, REDT);
    drawOn(tl, ic1, tBr + .5, .2); drawOn(tl, ic2, tBr + .62, .2); p.face(tl, tBr + .6, 'frown');
    drop(I1.g, tBr + 1.2); tl.to([ic1, ic2], { opacity: 0, duration: .3 }, tBr + 1.2); p.pose(tl, tBr + 1.2, 'stand', .4);
    // 马上又一个新的
    const I2 = mkIdol(tNw + .9, true); tl.to(I2.g, { x: HX - X0, y: HYb - BT, duration: .35, ease: 'power2.out' }, I2.tA);
    p.pose(tl, I2.tA - .2, 'carry', .35, { a1: 50, e1: 46 }); p.face(tl, I2.tA + .1, 'smile');
    drop(I2.g, Math.max(I2.tA + .9, tWd)); p.pose(tl, Math.max(I2.tA + .9, tWd), 'stand', .4); p.face(tl, Math.max(I2.tA + 1, tWd + .1), 'look');
    // 考上大学、找到工作、结了婚、买了房子、孩子上了好学校……
    [[tUn, '考上大学', IC.cap], [tJb, '找到工作', IC.case], [tWd, '结了婚', IC.rings], [tHs, '买了房子', IC.home], [tKd, '孩子上好学校', IC.school]].forEach(([t, txt, ic]) => {
      const c = chip(svg, 0, 0, txt, { icon: ic, s: 18, c: INKT, bc: 'rgba(242,211,140,.6)' }), w = c._w, x0 = X0 + w / 2, xe = XE - w / 2, tS = t + .1, tA = tS + (xe - x0) / V;
      c.setAttribute('transform', `translate(${x0},${BT - 21})`); const w2 = mk('g', {}, svg); w2.appendChild(c);
      on(tl, c, tS, .25); tl.to(w2, { x: xe - x0, duration: tA - tS, ease: 'none' }, tS);
      tl.to(w2, { x: xe - x0 + 26, y: GY - BT - 6, opacity: 0, duration: .5, ease: 'power2.in' }, tA); grow(tA + .4); });
    // 流水线全年无休
    on(tl, lNr, tNr + .1, .4); pulse(tl, lNr, tNr + .5, 1.06, 1, .4);
    p.face(tl, tLn + .3, 'tired'); p.sweat(tl, tLn + .5, 1.4); p.pose(tl, tNr + .2, 'bow', .6, { lean: 14, head: 12 });
  };

  // ════════ 奥古斯丁的不安：不是回头，而是换一样东西抓 ════════
  // ── 左边远处一团光（他背对着光）；奥古斯丁朝右，一样一样伸手去抓：摩尼教、情人、名声、哲学、修辞学——
  //    抓到手里，又扔下，脚边越堆越多。一道虚线箭头指回光那边：回头——打叉；他又伸手去抓下一样（？）
  A.grab3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tYr = OPT(AT, s, 'yrs', t0 + 1.4), tWh = OPT(AT, s, 'what', tYr + 1.5), tMa = OPT(AT, s, 'mani', tWh + 1.9), tLv = OPT(AT, s, 'lover', tMa + 1.6), tFm = OPT(AT, s, 'fame', tLv + 2.9),
      tPh = OPT(AT, s, 'philo', tFm + .5), tRh = OPT(AT, s, 'rhet', tPh + 1.3), tRs = OPT(AT, s, 'restless', tRh + 1.7), tNb = OPT(AT, s, 'notback', tRs + 1.6), tGb = OPT(AT, s, 'grab', tNb + 1.9), END = tGb + 2.3;
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = glowW(svg, 110, 128, 54, { a: .75, rays: 10 });
    const au = person(svg, { x: 330, y: GY, h: 172, beard: true, op: 0 }); au.face(tl, 0, 'worry', .01);
    const lYr = L(svg, 330, GY + 32, '30多年', SOFTT, 22);
    const HX = 394, HY = GY - 126;
    const IT = [[tMa, '摩尼教', 560, 92, 122], [tLv, '情人', 760, 70, 128], [tFm, '名声', 884, 150, 104], [tPh, '哲学', 620, 198, 96], [tRh, '修辞学', 800, 238, 88]];
    const PILE = [[384, GY - 13], [462, GY - 13], [540, GY - 13], [420, GY - 40], [500, GY - 40]];
    const CH = IT.map(([t, txt, x, y]) => chip(svg, x, y, txt, { s: 22, c: INKT, bc: 'rgba(242,211,140,.7)' }));
    const back = arrowG(svg, 286, GY - 200, 168, GY - 200, { c: COOLT, dash: '8 7' }), lBk = L(svg, 228, GY - 240, '回头', COOLT, 22), bX = crossX(svg, 228, GY - 200, 18);
    const nq = chip(svg, 716, 120, '？', { s: 26, c: GOLDT, bc: GOLDT, w: 64, h: 50 });

    on(tl, lt, tE - .3, .8); au.show(tl, tE - .2); au.breathe(tl, tE, END);
    on(tl, lYr, tYr + .5, .4); au.face(tl, tWh + .2, 'look'); au.to(tl, tWh + .2, .5, { head: -10 });
    IT.forEach(([t, txt, x, y, a1], i) => {
      const tn = i < 4 ? IT[i + 1][0] : tRs + .4;
      POP(tl, CH[i], t + .05); au.pose(tl, t + .2, 'reach', .28, { a1, e1: 6, lean: 12, head: -6 }); au.face(tl, t + .25, i % 2 ? 'look' : 'wow');
      tl.to(CH[i], { x: HX - x, y: HY - y, scale: .72, svgOrigin: `${x} ${y}`, duration: .3, ease: 'power2.in' }, t + .4);
      if (tn - t > 1.2) au.pose(tl, t + .8, 'stand', .35, { a1: 40, e1: 60, lean: 2, head: 0 });
      tl.to(CH[i], { x: PILE[i][0] - x, y: PILE[i][1] - y, opacity: .5, duration: .35, ease: 'power2.in' }, Math.max(t + .8, tn - .1)); });
    au.face(tl, tRs + .3, 'worry'); au.sweat(tl, tRs + .4, 1.2);
    // 本能的反应不是回头
    on(tl, back, tNb + .6, .4); on(tl, lBk, tNb + .75, .4); drawX(tl, bX, tNb + 1.2);
    // 而是换一样东西抓
    POP(tl, nq, tGb + .3); au.pose(tl, tGb + .5, 'reach', .35, { a1: 112, e1: 6, lean: 16, head: -8 }); au.face(tl, tGb + .55, 'wow');
    tl.to(lt, { opacity: .45, duration: .8 }, tGb + .4);
  };

  // 打电话那两段共用：左边的人拿着手机，中间是放大的手机，右边远处一团光（电话那头只画成光）
  const phoneScene = (tl, svg, GY) => {
    const lt = glowW(svg, 868, 168, 50, { a: .8, rays: 10 });
    const p = person(svg, { x: 250, y: GY, h: 170, op: 0 }); p.pose(tl, 0, 'stand', .01, { a1: 40, e1: 96, head: 8 }); p.face(tl, 0, 'neutral', .01);
    const ph = phoneH(p.root); p.hold(ph, 1, 6, -4);
    const PB = phoneBig(svg, 520, 214);
    const zoom = mk('g', { opacity: 0 }, svg); P(zoom, `M290,${GY - 128} L458,${214 - 92} M290,${GY - 112} L458,${214 + 92}`, { c: 'rgba(207,216,232,.25)', w: 1.4, dash: '4 6' });
    return { lt, p, ph, PB, zoom };
  };
  // ════════ 打电话：没有他的号码；想问他要号码，得先联系上他 ════════
  A.callA3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNn = OPT(AT, s, 'nonum', t0 + 1.8), tAs = OPT(AT, s, 'ask', tNn + 2.4), tFi = OPT(AT, s, 'first', tAs + 2.5), END = tFi + 1.5;
    ground(svg, 40, 960, GY, { a: .3 });
    const { lt, p, ph, PB, zoom } = phoneScene(tl, svg, GY);
    const line = P(svg, 'M590,196 L824,170', { c: 'rgba(207,216,232,.5)', w: 2, dash: '7 8', op: 0 }), q = qm(svg, 708, 168, 40);
    const cA = chip(svg, 470, 44, '问他要号码', { s: 20, c: INKT }), cB = chip(svg, 760, 44, '先联系上他', { s: 20, c: INKT });
    const lp1 = arrowG(svg, 546, 34, 680, 34, { c: SOFTT, w: 2.2, k: 10 }), lp2 = arrowG(svg, 680, 56, 546, 56, { c: SOFTT, w: 2.2, k: 10 });

    on(tl, lt, tE - .3, .8); p.show(tl, tE - .2); on(tl, ph, tE, .3); p.breathe(tl, tE, END); on(tl, [PB.g, zoom], tE + .1, .6);
    // 按键：一个个亮一下
    PB.keys.querySelectorAll('circle').forEach((k, i) => { if (i % 3 === 1 || i > 8) return; tl.to(k, { fill: 'rgba(207,216,232,.5)', duration: .1, yoyo: true, repeat: 1 }, t0 + .4 + i * .16); });
    // 没有他的号码
    tl.to(PB.nm, { opacity: 1, duration: .3 }, tNn + .2); p.face(tl, tNn + .3, 'worry'); on(tl, line, tNn + .4, .5); POP(tl, q, tNn + 1);
    // 想问他要号码……得先联系上他：绕回来了
    POP(tl, cA, tAs + .05); POP(tl, cB, tFi + .05); on(tl, lp1, tFi + .5, .3); on(tl, lp2, tFi + .8, .3);
    [cA, cB].forEach((c, i) => tl.to(c, { x: 4, duration: .06, yoyo: true, repeat: 5 }, tFi + 1.1 + i * .1)); p.face(tl, tFi + .6, 'frown'); p.sweat(tl, tFi + .8, 1);
  };

  // ════════ 祷告的对象：是不是他自己想象出来的那一位 ════════
  // ── 一个人跪着恳切地祷告、流泪；左上一朵想的云：一个虚线的空光圈，里面站着的其实是一个小小的他自己——
  //    “想象出来的那一位”。右边一张张祷告卡：保守我的工作、别让我在别人面前丢脸、让什么什么人认可我、
  //    成全我的计划、把我不舒服的事先挪走；每张后面一个 ✓（单拎起来都不算错）；连起来看，卡上的“我”全亮了；
  //    卡片退下，五个“我”绕着他转：宇宙的中心还是我；旁边一个服务铃：高级助理。最后那朵云又出来，一个问号：在喊谁？
  A.pray3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTe = OPT(AT, s, 'tears', t0 + 3.5), tIm = OPT(AT, s, 'imag', tTe + 1.3), tI2 = OPT(AT, s, 'imag2', tIm + 1.8), tMe = OPT(AT, s, 'me', tI2 + 4.1),
      tP1 = OPT(AT, s, 'p1', tMe + 3.9), tP2 = OPT(AT, s, 'p2', tP1 + 1.7), tP3 = OPT(AT, s, 'p3', tP2 + 3.4), tP4 = OPT(AT, s, 'p4', tP3 + 2.5), tP5 = OPT(AT, s, 'p5', tP4 + 3.2),
      tOk = OPT(AT, s, 'ok', tP5 + 2.7), tAl = OPT(AT, s, 'all', tOk + 2.6), tSv = OPT(AT, s, 'serve', tAl + 2.7), tCe = OPT(AT, s, 'center', tSv + 1.9), tAs = OPT(AT, s, 'asst', tCe + 1.6),
      tA2 = OPT(AT, s, 'asst2', tAs + 1.2), tWo = OPT(AT, s, 'who', tA2 + 1.2), tW2 = OPT(AT, s, 'who2', tWo + 2.2), END = tW2 + 1.5;
    ground(svg, 40, 960, GY, { a: .3 });
    const MX = 420, me = person(svg, { x: MX, y: GY, h: 172, op: 0 }); me.pose(tl, 0, 'kneelPray', .01); me.face(tl, 0, 'worry', .01);
    // 想的云：虚线的空光圈，里面是小小的他自己
    const mkThink = () => { const th = bubble(svg, 210, 104, 236, 132, MX - 10, GY - 150, { kind: 'think', c: COOLT });
      mk('circle', { cx: 210, cy: 98, r: 44, fill: 'rgba(242,227,194,.05)', stroke: 'rgba(242,227,194,.55)', 'stroke-width': 2, 'stroke-dasharray': '5 6' }, th.inner);
      const mini = person(th.inner, { x: 210, y: 134, h: 62, c: '#d9cfbd' }); mini.pose(tl, 0, 'stand', .01, { a1: 20, e1: 20, a2: 14, e2: 20 }); mini.face(tl, 0, 'content', .01); th._o = `${MX - 10} ${GY - 150}`; return th; };
    const th1 = mkThink(), th2 = mkThink();
    const lIm = L(svg, 210, 200, '想象出来的那一位', COOLT, 22);
    const say = arcs(svg, MX + 24, GY - 132, 1, 2, 12, '#e2d6bd');
    // 祷告卡
    const PR = ['保守我的工作', '别让我在别人面前丢脸', '让什么什么人认可我', '成全我的计划', '把我不舒服的事先挪走'];
    const CY = [52, 108, 164, 220, 276], CX = 752;
    const cards = PR.map((t, i) => cardMe(svg, CX, CY[i], t, 330, 44)), ticks = CY.map(y => ok(svg, 940, y + 10, 30));
    // 宇宙的中心：几圈轨道，五个“我”绕着他转
    const ORB = { cx: MX, cy: GY - 82, rx: 230, ry: 50 }, orbit = mk('g', { opacity: 0 }, svg);
    mk('ellipse', { cx: ORB.cx, cy: ORB.cy, rx: ORB.rx, ry: ORB.ry, fill: 'none', stroke: 'rgba(242,211,140,.45)', 'stroke-width': 1.6, 'stroke-dasharray': '6 8' }, orbit);
    mk('ellipse', { cx: ORB.cx, cy: ORB.cy - 10, rx: ORB.rx * 1.45, ry: ORB.ry * 1.9, fill: 'none', stroke: 'rgba(242,211,140,.18)', 'stroke-width': 1.2, 'stroke-dasharray': '4 9' }, orbit);
    [[90, 60], [170, 150], [300, 40], [560, 52], [700, 120], [880, 70], [930, 210], [70, 230], [640, 210], [820, 280]].forEach(([x, y], i) => mk('circle', { cx: x, cy: y, r: 1.6 + (i % 3) * .6, fill: '#f6ead0' }, orbit));
    const ph = { a: -Math.PI / 2 }, toks = [0, 1, 2, 3, 4].map(() => { const g = mk('g', { opacity: 0 }, svg), inn = mk('g', {}, g);
      mk('circle', { cx: 0, cy: 0, r: 17, fill: 'rgba(30,26,20,.95)', stroke: GOLDT, 'stroke-width': 2 }, inn); text(inn, 0, 7, '我', { s: 19, c: GOLDT, font: 'LXGW WenKai', wt: 400, ls: '0' }); g._in = inn; return g; });
    const place = () => toks.forEach((g, i) => { const a = ph.a + i * Math.PI * 2 / 5, sn = Math.sin(a);
      g.setAttribute('transform', `translate(${(ORB.cx + ORB.rx * Math.cos(a)).toFixed(1)},${(ORB.cy + ORB.ry * sn).toFixed(1)})`); g._in.setAttribute('opacity', (.5 + .5 * (sn + 1) / 2).toFixed(2)); });
    place();
    const lCe = L(svg, MX, 64, '宇宙的中心还是我', GOLDT, 26);
    const stand = mk('g', { opacity: 0 }, svg); desk(stand, 770, 850, GY - 62, GY); const bell = bellG(svg, 810, GY - 62);
    const ding = arcs(svg, 840, GY - 100, 1, 2, 10, GOLDT), lAs = L(svg, 810, GY - 136, '高级助理', GOLDT, 24);
    const q = qm(svg, 370, 74, 56);

    me.show(tl, tE - .2); me.breathe(tl, tE, END);
    send(tl, say, t0 + .4, 3, .7); me.talk(tl, t0 + .3, 2.2, 'talk', 'worry');
    me.face(tl, tTe + .1, 'cry'); me.tears(tl, tTe + .2, tMe - tTe);
    // 他祷告的对象：他自己想象出来的那一位
    POP(tl, th1, tIm + .2); on(tl, lIm, tI2 + .5, .5);
    UNPOP(tl, th1, tMe + .2, .4); fadeOut(tl, lIm, tMe + .2, .4); me.face(tl, tMe + .3, 'worry');
    // 我自己的祷告：一张张卡
    [tP1, tP2, tP3, tP4, tP5].forEach((t, i) => { POP(tl, cards[i], t + .15); send(tl, say, t, 1, .6); me.talk(tl, t, 1.2, 'talk', 'worry'); });
    // 单拎起来都不算错
    ticks.forEach((k, i) => POP(tl, k, tOk + .4 + i * .14));
    // 连起来一起看：“我”全亮了
    cards.forEach((c, i) => { tl.to(c._me, { fill: '#f7c75c', duration: .35 }, tAl + .3 + i * .12); tl.set(c._me, { attr: { stroke: '#f7c75c', 'stroke-width': .8 } }, tAl + .3 + i * .12); tl.to(c, { scale: 1.04, svgOrigin: c._o, duration: .25, yoyo: true, repeat: 1 }, tAl + .3 + i * .12); });
    // 宇宙的中心还是我
    tl.to([...ticks, ...cards], { opacity: 0, duration: .5 }, tSv + .2);
    on(tl, orbit, tSv + .4, .7); toks.forEach((g, i) => on(tl, g, tSv + .6 + i * .12, .4));
    tl.to(ph, { a: ph.a + Math.PI * 2 * 1.15, duration: END - tSv, ease: 'none', onUpdate: place }, tSv + .4);
    me.face(tl, tSv + .5, 'content'); on(tl, lCe, tCe + .3, .5);
    // 请来的高级助理：服务铃“叮”
    on(tl, [stand, bell], tAs + .1, .4); tl.to(bell, { y: 3, duration: .08, yoyo: true, repeat: 3 }, tAs + .6); send(tl, ding, tAs + .6, 2, .5); on(tl, lAs, tA2 + .1, .4);
    // 那我喊的神哪，究竟是在喊谁
    tl.to([orbit, ...toks], { opacity: .25, duration: .6 }, tWo + .1); tl.to(lCe, { opacity: 0, duration: .5 }, tWo + .1); POP(tl, th2, tWo + .3); POP(tl, q, tW2 + .2); me.face(tl, tW2, 'look');
  };

  // ════════ 回到打电话：不是我找到了号码，是电话自己响了——我的呼求其实是回拨 ════════
  A.callB3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNf = OPT(AT, s, 'notfound', t0 + 2.7), tRi = OPT(AT, s, 'ring', tNf + 3.1), tFi = OPT(AT, s, 'first', tRi + 1.9), tBa = OPT(AT, s, 'back', tFi + 2.7), tCb = OPT(AT, s, 'cb', tBa + 1.9), END = tCb + 1;
    ground(svg, 40, 960, GY, { a: .3 });
    const { lt, p, ph, PB, zoom } = phoneScene(tl, svg, GY);
    const cF = chip(svg, 470, 44, '找到号码', { s: 20, c: INKT }), cX = crossX(svg, 470, 44, 22);
    // 来电：屏幕上一个小小的光
    const inc = mk('g', { opacity: 0 }, PB.g); const ig = glowW(inc, PB.x, PB.y - 52, 22, { a: .9, rays: 8 }); gsap.set(ig, { opacity: 1 });
    const beam = P(svg, `M826,172 L596,196`, { c: 'rgba(255,236,190,.85)', w: 2.6, op: 0 });
    const lFi = L(svg, 712, 150, '祂先打过来了', GOLDT, 22);
    const ring1 = arcs(svg, 590, 150, 1, 2, 12, GOLDT), ring2 = arcs(svg, 450, 150, -1, 2, 12, GOLDT);
    const cbA = mk('g', { opacity: 0 }, svg); P(cbA, 'M596,232 Q720,262 836,206', { c: COOLT, w: 2.4, dash: '7 6' }); P(cbA, 'M822,204 L837,205 L830,218', { c: COOLT, w: 2.4 });
    const lCb = L(svg, 720, 286, '回拨', COOLT, 26);

    on(tl, lt, tE - .3, .8); p.show(tl, tE - .2); on(tl, ph, tE, .3); p.breathe(tl, tE, END); on(tl, [PB.g, zoom], tE + .1, .6); p.face(tl, tE, 'look');
    // 并不是我最终找到了号码
    POP(tl, cF, tNf + 1.6); drawX(tl, cX, tNf + 2.2);
    // 而是电话自己响了
    tl.to(PB.g, { rotation: 4, svgOrigin: PB.g._o, duration: .07, yoyo: true, repeat: 15, ease: 'sine.inOut' }, tRi + .4); send(tl, ring1, tRi + .4, 3, .45); send(tl, ring2, tRi + .5, 3, .45);
    on(tl, inc, tRi + .5, .3); tl.to(PB.lit, { fill: 'rgba(255,226,160,.22)', duration: .3 }, tRi + .5); drawOn(tl, beam, tRi + .3, .5); p.face(tl, tRi + .6, 'wow');
    tl.to([cF, cX], { opacity: 0, duration: .4 }, tRi + .3);
    // 祂先打过来了
    on(tl, lFi, tFi + .2, .4); pulse(tl, lt, tFi + .3, 1.12, 1, .5);
    // 我的呼求其实是回拨：接起来，回话
    p.pose(tl, tBa, 'stand', .5, { a1: 26, e1: 150, head: 4 }); p.face(tl, tBa + .3, 'content'); p.talk(tl, tBa + .6, 1.6, 'talk', 'content');
    on(tl, cbA, tCb + .05, .4); on(tl, lCb, tCb + .15, .4);
  };

  // ════════ 花园的那个下午：出路是从外面来的 ════════
  // ── 无花果树下，奥古斯丁抱着膝坐着哭：“为什么不是现在？”出路是哪来的？——
  //    不是他一咬牙下定决心（一个攥着拳头的虚影，打叉）；是墙外传来一个声音：“拿着读吧，拿着读吧！”
  //    然后是一句写在纸上的经文：他拿起书读，书上有光。箭头从墙外、从上面指向他：都是从外面来的
  A.garden3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAs = OPT(AT, s, 'ask', t0 + 2.3), tCr = OPT(AT, s, 'cry', tAs + .9), tWy = OPT(AT, s, 'way', tCr + 1.8), tNw = OPT(AT, s, 'notwill', tWy + 1.2), tVo = OPT(AT, s, 'voice', tNw + 2.9),
      tTo = OPT(AT, s, 'tolle', tVo + 2.5), tVe = OPT(AT, s, 'verse', tTo + 2.3), tOu = OPT(AT, s, 'outside', tVe + 3), END = tOu + 1.7;
    ground(svg, 40, 960, GY, { a: .3 });
    const tr = treeG(svg, 160, GY, 1.1);
    const au = person(svg, { x: 290, y: GY, h: 170, beard: true, op: 0 }); au.pose(tl, 0, 'hugKnees', .01); au.face(tl, 0, 'sad', .01);
    const bk = bookH(au.root, .5); au.hold(bk, 1, 10, -6);
    const bQ = bub(svg, 450, 136, 224, 312, 236, '为什么不是现在？', { s: 22, c: COOLT });
    const q = qm(svg, 392, 176, 44);
    const gh = person(svg, { x: 430, y: GY, h: 170, beard: true, f: -1, op: 0, c: '#b9c6da' }); gh.pose(tl, 0, 'stand', .01, { a1: 40, e1: 132, a2: 36, e2: 136, head: -6 }); gh.face(tl, 0, 'angry', .01);
    const gX = crossX(svg, 430, 240, 56);
    // 墙
    const WX0 = 640, WX1 = 950, WT = GY - 140, wall = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: WX0, y: WT, width: WX1 - WX0, height: GY - WT, fill: 'rgb(26,24,24)', stroke: 'rgba(191,174,146,.7)', 'stroke-width': 2.4 }, wall);
    for (let r = 0; r < 4; r++) { const off = (r % 2) * 32; for (let x0 = WX0 + 4 - off; x0 < WX1 - 4; x0 += 64) { const a = Math.max(WX0 + 4, x0), b = Math.min(WX1 - 4, x0 + 56); if (b - a < 14) continue;
      mk('rect', { x: a, y: WT + 4 + r * 34, width: b - a, height: 28, rx: 2, fill: 'rgba(191,174,146,.05)', stroke: 'rgba(191,174,146,.25)', 'stroke-width': 1.2 }, wall); } }
    const lW = L(svg, 795, GY + 32, '墙外', SOFTT, 22);
    const vo = arcs(svg, 650, WT - 22, -1, 3, 14, '#cfe8c8');
    const bT = bub(svg, 770, 76, 270, 700, WT - 6, '拿着读吧，拿着读吧！', { s: 22, c: '#cfe8c8' });
    const bgl = glowW(svg, 330, GY - 96, 46, { a: .7, rays: 0 }), lRm = L(svg, 380, 196, '罗马书 13:13–14', SOFTT, 18);
    const a1 = arrowG(svg, 630, GY - 110, 372, GY - 110, { c: GOLDT, dash: '8 7' }), lOu = L(svg, 500, 70, '都是从外面来的', GOLDT, 26);

    on(tl, tr, tE - .3, .7); au.show(tl, tE - .2); au.breathe(tl, tE, END);
    // 他哭着问：为什么不是现在？
    au.face(tl, tAs, 'cry'); au.tears(tl, tAs + .1, tVo - tAs); au.shakeBody(tl, tAs + .3, 1.2, .6);
    POP(tl, bQ, tCr + .05); UNPOP(tl, bQ, tWy - .1, .3);
    // 出路是哪来的？
    POP(tl, q, tWy + .3); UNPOP(tl, q, tNw + .1, .3);
    // 不是一咬牙下定决心
    gh.fade(tl, tNw + .2, .6, .4); for (let i = 0; i < 2; i++) { gh.to(tl, tNw + .6 + i * .5, .15, { e1: 150, a1: 60 }); gh.to(tl, tNw + .8 + i * .5, .15, { e1: 132, a1: 40 }); }
    drawX(tl, gX, tNw + 1.5); tl.to([gh.outer, gX], { opacity: 0, duration: .5 }, tVo - .4);
    // 墙外传来一个声音
    on(tl, wall, tVo - .1, .6); on(tl, lW, tVo + .3, .4); send(tl, vo, tVo + .5, 4, .6); au.face(tl, tVo + .4, 'look'); au.to(tl, tVo + .4, .5, { head: -8 });
    POP(tl, bT, tTo + .05); send(tl, vo, tTo + .1, 3, .6);
    // 一句写在纸上的经文：拿起书来读
    UNPOP(tl, bT, tVe - .2, .3); au.pose(tl, tVe, 'sitFloor', .6, { a1: 54, e1: 58, a2: 46, e2: 64, head: 12 }); on(tl, bk, tVe + .3, .3); on(tl, bgl, tVe + .6, .8); au.face(tl, tVe + .6, 'content');
    on(tl, lRm, tVe + .9, .4);
    // 都是从外面来的
    on(tl, a1, tOu + .1, .4); on(tl, lOu, tOu + .3, .5); pulse(tl, bgl, tOu + .4, 1.12, 1, .5);
  };

  // ════════ 神用尘土造人，把气吹进他的鼻孔里，他就活了——信心也是吹进来的 ════════
  // ── 上面一团光。左：地上一个尘土做的人（点线），一串光点从上面飘进他的鼻孔——他活了，坐起来、站起来。
  //    右：一个现代人胸口一颗空心，使劲儿挤，挤不出来（打叉）；光吹进来，心变成金色——一个死的东西活了
  A.breath3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDu = OPT(AT, s, 'dust', t0 + 2.3), tBl = OPT(AT, s, 'blow', tDu + 2.1), tAl = OPT(AT, s, 'alive', tBl + 2.2), tSa = OPT(AT, s, 'same', tAl + 1.3), tS2 = OPT(AT, s, 'same2', tSa + 2.6),
      tSq = OPT(AT, s, 'squeeze', tS2 + 2.1), tBw = OPT(AT, s, 'blown', tSq + 2.9), tDe = OPT(AT, s, 'dead', tBw + 2), END = tDe + 2.5;
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = glowW(svg, 500, 64, 48, { a: .85, rays: 12 });
    // 左：尘土做的人 → 活人
    const DX = 230, H1 = 160, HX = DX + H1 * .417;
    const mound = mk('path', { d: `M${DX - 110},${GY} Q${DX - 30},${GY - 16} ${DX + 40},${GY - 12} Q${DX + 110},${GY - 10} ${HX + 40},${GY} Z`, fill: 'rgba(154,143,128,.16)', stroke: 'rgba(154,143,128,.4)', 'stroke-width': 1.4, opacity: 0 }, svg);
    const motes = []; for (let i = 0; i < 22; i++) motes.push(mk('circle', { cx: DX - 100 + (i * 37) % 220, cy: GY - 4 - (i * 13) % 12, r: 1.6 + (i % 3) * .5, fill: '#b8ab98', opacity: 0 }, svg));
    const dp = person(svg, { x: DX, y: GY - 6, h: H1, f: -1, op: 0, c: DUSTC }); dp.pose(tl, 0, 'lie', .01); dp.face(tl, 0, 'sleep', .01); dotted(dp);
    const lp = person(svg, { x: DX, y: GY - 6, h: H1, f: -1, op: 0 }); lp.pose(tl, 0, 'lie', .01); lp.face(tl, 0, 'sleep', .01);
    const lDu = L(svg, DX + 10, GY + 32, '尘土', SOFTT, 22);
    const lSa = L(svg, 500, 160, '同一个画面', SOFTT, 24);
    const lGn = L(svg, DX, 150, '创世记 2:7', SOFTT, 20); on(tl, lGn, tE + .4, .6); tl.to(lGn, { opacity: 0, duration: .5 }, tSa - .4);   // 经文出处可以先出
    // 右：现代人，胸口一颗空心
    const MX = 760, mp = person(svg, { x: MX, y: GY, h: 168, f: -1, op: 0 }); mp.face(tl, 0, 'neutral', .01);
    const hE = heartEmpty(mp.root, 4, -118, 13), hG = heartGold(mp.root, 4, -118, 13); gsap.set(hE, { opacity: 0 });
    const sX = crossX(svg, MX + 56, GY - 160, 18), lAl = L(svg, MX, 92, '活了', GOLDT, 28);

    on(tl, lt, tE - .3, .8);
    // 神用尘土造人
    on(tl, mound, tDu - .2, .6); motes.forEach((m, i) => { tl.fromTo(m, { opacity: 0 }, { opacity: .9, duration: .3, immediateRender: false }, tDu + i * .03); tl.to(m, { x: (HX - 20 - DX) * .3 + (i % 5) * 6 - 12, y: -6 - (i % 4) * 4, opacity: 0, duration: 1.1, ease: 'power1.in' }, tDu + .4 + i * .02); });
    dp.show(tl, tDu + .5, .9); on(tl, lDu, tDu + .4, .4);
    // 把气吹进他的鼻孔里
    pulse(tl, lt, tBl, 1.12, 1, .5); breathFlow(tl, svg, 494, 96, HX + 10, GY - 22, tBl + .2, 1.7, 12);
    // 他就活了：坐起来，站起来
    tl.to(dp.outer, { opacity: 0, duration: .5 }, tAl - .1); lp.show(tl, tAl - .1, .5); fadeOut(tl, [mound, lDu], tAl + .2, .5);
    lp.face(tl, tAl + .2, 'wow'); lp.to(tl, tAl + .45, .45, { lean: -40, head: -6 }, 'power2.out'); lp.pose(tl, tAl + .95, 'stand', .7); lp.face(tl, tAl + 1.3, 'happy');
    lp.turn(tl, tAl + 1.7, 1); sparkle(tl, svg, DX + 6, GY - 160, tAl + 1.5, { r: 26 }); lp.breathe(tl, tAl + 1.7, END);
    // 同一个画面
    on(tl, lSa, tS2 + .1, .5); mp.show(tl, tSa + .4); on(tl, hE, tSa + .6, .4); mp.breathe(tl, tSa + .6, END); tl.to(lp.outer, { opacity: .45, duration: .6 }, tSq - .1);
    // 信心不是我使劲儿挤出来的
    fadeOut(tl, lSa, tSq - .2, .4); mp.pose(tl, tSq + .1, 'stand', .4, { a1: 30, e1: 128, a2: 26, e2: 134, head: 10, lean: 6 }); mp.face(tl, tSq + .2, 'worry');
    mp.shakeBody(tl, tSq + .4, 1.6, 1); mp.sweat(tl, tSq + .6, 1.4); tl.to(hE, { scale: .88, transformOrigin: '50% 50%', duration: .2, yoyo: true, repeat: 5 }, tSq + .5); drawX(tl, sX, tSq + 1.3);
    // 而是吹进来的
    fadeOut(tl, sX, tBw - .1, .3); mp.pose(tl, tBw, 'stand', .5); mp.face(tl, tBw + .2, 'look');
    breathFlow(tl, svg, 506, 96, MX - 4, GY - 118, tBw + .1, 1.6, 12); popC(tl, hG, tBw + 1.4, .5); tl.to(hE, { opacity: 0, duration: .3 }, tBw + 1.4); sparkle(tl, svg, MX - 4, GY - 120, tBw + 1.5, { r: 24 });
    mp.face(tl, tBw + 1.5, 'happy');
    // 一个死的东西活了
    mp.pose(tl, tDe + .3, 'up', .6); mp.face(tl, tDe + .4, 'laugh'); on(tl, lAl, tDe + 1.25, .4); tl.to(lp.outer, { opacity: 1, duration: .5 }, tDe + .3); lp.pose(tl, tDe + .4, 'up', .6);
  };

  // ════════ 神用的办法很平常：没有异象、没有打雷，就是一个人站在讲台上，一个主日接着一个主日把圣经讲明白 ════════
  // ── 左上：异象、雷电，都打叉。安波罗修（主教帽）站在讲台后，讲台上一本打开的圣经；日历一页页翻（主日）；
  //    台下长凳上坐着几个人，最右边是奥古斯丁：他头上想的是几颗星（在给口才打分）——修辞学教授
  A.ambrose3 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNv = OPT(AT, s, 'novision', t0 + 2.4), tNt = OPT(AT, s, 'nothunder', tNv + 1), tPu = OPT(AT, s, 'pulpit', tNt + 1.4), tSu = OPT(AT, s, 'sundays', tPu + 2.2), tCl = OPT(AT, s, 'clear', tSu + 1.9),
      tBe = OPT(AT, s, 'below', tCl + 1.8), tMi = OPT(AT, s, 'mind', tBe + 2.8), tPf = OPT(AT, s, 'prof', tMi + 2.8), END = tPf + 1.6;
    ground(svg, 40, 960, GY, { a: .3 });
    // 米兰的教堂：很淡的两道拱、三根柱子（一开头就在，画面不空）
    const bas = mk('g', { opacity: 0 }, svg);
    P(bas, `M60,${GY} L60,170 Q280,40 500,170 L500,${GY} M500,170 Q720,40 940,170 L940,${GY}`, { c: 'rgba(242,211,140,.15)', w: 2.2 });
    [60, 500, 940].forEach(x => P(bas, `M${x - 13},176 L${x + 13},176 M${x - 13},${GY - 6} L${x + 13},${GY - 6}`, { c: 'rgba(242,211,140,.13)', w: 2 }));
    on(tl, bas, tE + .1, .9);
    // 异象、雷电（都没有）
    const vis = chip(svg, 150, 64, '异象', { s: 22, c: COOLT, bc: 'rgba(185,198,218,.7)', icon: IC.star }); vis.querySelector('rect').setAttribute('stroke-dasharray', '6 5');
    const vX = crossX(svg, 150, 64, 26);
    const cl = cloudG(svg, 330, 58, 1.1), bolt = jagP(svg, 328, 76, 312, 132, '#f3d38c'), tX = crossX(svg, 324, 84, 30);
    // 讲台、安波罗修、圣经
    const am = person(svg, { x: 300, y: GY, h: 176, mitre: true, op: 0 }); am.pose(tl, 0, 'stand', .01, { a1: 50, e1: 50, a2: 36, e2: 60 }); am.face(tl, 0, 'content', .01);
    const pod = mk('g', { opacity: 0 }, svg); mk('path', { d: `M326,${GY} L332,${GY - 98} L402,${GY - 98} L408,${GY} Z`, fill: 'rgb(30,27,24)', stroke: '#d9c9a8', 'stroke-width': 3, 'stroke-linejoin': 'round' }, pod);
    P(pod, `M322,${GY - 98} L412,${GY - 98}`, { c: '#d9c9a8', w: 3.4 });
    const bib = openBookG(svg, 367, GY - 112, .78), bgl = glowW(svg, 367, GY - 114, 40, { a: .6, rays: 0 });
    const talk = arcs(svg, 340, GY - 150, 1, 3, 14, '#e2d6bd');
    const lPu = L(svg, 360, GY + 32, '讲台', SOFTT, 22);
    const cal = calendarG(svg, 150, 156, 6), lSu = L(svg, 150, 236, '主日', GOLDT, 24); cal.g._o = cal.o;
    // 台下：长凳上的人，最右边是奥古斯丁
    const bench = mk('g', { opacity: 0 }, svg), aud = [];
    [[560, 150, {}], [640, 144, { dress: true }], [720, 150, {}], [850, 160, { beard: true }]].forEach(([x, h, o]) => { const q = person(svg, { x, y: GY, h, f: -1, op: 0, ...o }); q.pose(tl, 0, 'sit', .01, { a1: 20, e1: 50, a2: 14, e2: 56 }); q.face(tl, 0, 'content', .01); aud.push(q); });
    const SH = aud[0].SH; desk(bench, 536, 878, GY - SH, GY, { w: 3 }); svg.insertBefore(bench, aud[0].outer);
    const au = aud[3]; const th = bubble(svg, 840, 108, 170, 82, 846, GY - 176, { kind: 'think', c: COOLT }); th._o = `846 ${GY - 176}`;
    [800, 830, 860, 890].forEach((x, i) => mk('path', { d: starD(x - 15, 108, 12), fill: i < 3 ? 'rgba(242,211,140,.5)' : 'none', stroke: GOLDT, 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, th.inner));
    const lPf = L(svg, 850, GY + 32, '修辞学教授', SOFTT, 22);

    // 没有异象，没有天上打雷
    POP(tl, vis, tNv - .05); drawX(tl, vX, tNv + .45);
    on(tl, cl, tNt - .1, .4); drawOn(tl, bolt, tNt + .1, .2); tl.to(bolt, { opacity: .2, duration: .06, yoyo: true, repeat: 3 }, tNt + .35); drawX(tl, tX, tNt + .7);
    tl.to([vis, vX, cl, bolt, tX], { opacity: 0, duration: .5 }, tPu - .1);
    // 就是一个人站在讲台上
    am.show(tl, tPu - .1); on(tl, [pod, bib], tPu, .5); am.breathe(tl, tPu, END); on(tl, lPu, tPu + .9, .4);
    am.talk(tl, tPu + .6, 1.4, 'talk', 'content'); send(tl, talk, tPu + .6, 2, .7);
    // 一个主日接着一个主日
    POP(tl, cal.g, tSu); on(tl, lSu, tSu + .35, .4); fadeOut(tl, lPu, tSu, .3);
    cal.pages.forEach((pg, i) => tl.to(pg, { scaleY: 0, svgOrigin: cal.o, opacity: 0, duration: .3, ease: 'power2.in' }, tSu + .5 + i * .36));
    // 把圣经讲明白
    on(tl, bgl, tCl, .6); am.pose(tl, tCl, 'stand', .4, { a1: 70, e1: 30, a2: 36, e2: 60 }); am.talk(tl, tCl + .2, 1.6, 'talk', 'content'); send(tl, talk, tCl + .2, 3, .6);
    // 台下坐着一个……修辞学教授
    on(tl, bench, tBe - .2, .5); aud.forEach((q, i) => { q.show(tl, tBe - .1 + i * .12); q.breathe(tl, tBe, END); });
    au.pose(tl, tMi, 'sit', .5, { a1: 26, e1: 146, a2: 14, e2: 56, head: 6 }); au.face(tl, tMi + .2, 'look'); POP(tl, th, tMi + .4);
    on(tl, lPf, tPf + .2, .4); am.talk(tl, tMi + .3, 2.4, 'talk', 'content'); send(tl, talk, tMi + .3, 3, .7);
  };
  // 给别的讲（fig2.js …）复用的小零件
  window.FIG3H = { starD, stamp, popC, stampIn, IC, chip, clap, treeG, crossX, drawX, wineG, fruit, snakeG, throneG, breathFlow, heartD, block, gearG, idolG, phoneBig, bellG, cardMe, arrowG, dotted };
})();
