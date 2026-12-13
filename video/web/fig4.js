// 第二讲（卷一第二章 · 我请你来，可我本来就在你里面）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13/16/17/18/20/21/22.js（FIG13H … FIG22H）的画法；
// 挂到 window.ANIMS 上，场景表 self4_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊：只画成光（glow）。
// “祂把手伸进来托住”画成光从上面照进来、在底下托着；马槽里的婴孩只画成一团光；百夫长那段里耶稣只画成路上走来的一团光；
// 比方里指神的那一位（审判者、画家、作曲家、钟表匠、浇花的、唱歌的、“孩子被父亲抱在怀里”的父亲）也只画成光；“我在门外叩门”只画敲门的光和声音。十字架只画空的。
// 圣经和历史里的人（百夫长、所罗门、约拿、保罗、马利亚和约瑟、奥古斯丁）和比方里、生活里的人照常画成人。
// 例子都是真实的事（圣经、历史、日常生活），不用神话。字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面。
(function () {
  // 注意：时刻的名字不能用 lec.js 认得的条目类型（q、t、v、pic、think、stars、tri、fig、ill、n、k……），否则会被当成别的条目
  const { mk, text, SHOW, GOLD, line, DRAW } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, rgba, base, OPT, desk, chair } = window.FIG;
  const { hide, fadeOut, X, OK, QM, mover, crown } = window.FIG13H;
  const { bedG, crowdG, tEnter, P, on } = window.FIG16H;
  // 线一笔一笔画出来（P 画的线没有 pathLength，这里补上，才看得见“画”的过程，不是一下子冒出来）
  const drawOn = (tl, e, t, d = .6) => { const ps = e.tagName === 'path' ? [e] : [...e.querySelectorAll('path')];
    ps.forEach(p => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', 1); gsap.set(p, { strokeDashoffset: 1.01 }); });
    tl.set(e, { opacity: 1 }, t); ps.forEach(p => tl.to(p, { strokeDashoffset: 0, duration: d * 1.1, ease: 'power2.inOut' }, t)); };
  const { clockG, openBookG, cloudG, arrowP, held, popIn } = window.FIG17H;
  const { churchG, fishG, seaG, bob, bowlG, potG, beamG, panelG, at_ } = window.FIG18H;
  const { shipG, L, phoneH, bookH, abacusG, COOL, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND, WATER, CLAY, SEA, DARK, SIT, READ } = window.FIG20H;
  const { glassG } = window.FIG21H;
  const { troughG, sayB } = window.FIG22H;
  const A = window.ANIMS;

  // ── 小东西 ──
  // 带字的气泡（说出来的话）：中心 (x, y)、宽 w，尾巴指向 (tx, ty)；o.kind = 'think' 是想
  const bub = (svg, x, y, w, tx, ty, t, o = {}) => { const h = o.h || 54, s = o.s || 25, b = bubble(svg, x, y, w, h, tx, ty, { c: o.c || LIGHT, kind: o.kind });
    text(b.inner, x, y + s * .36, t, { s, c: o.tc || o.c || LIGHT, font: 'LXGW WenKai', wt: 400, ls: '0.06em' }); return b; };
  const n1 = v => Math.round(v * 10) / 10;
  // 喊话的声波（几道弧，从 (x, y) 往 dir 那边：1 右、-1 左）；rot 转个角度
  const arcs = (par, x, y, dir = 1, n = 3, r0 = 18, c = LIGHT, rot = 0) => { const g = mk('g', { opacity: 0 }, par);
    for (let i = 0; i < n; i++) { const r = r0 + i * 15, cx = n1(r * Math.cos(.7)), sy = n1(r * Math.sin(.7));
      P(g, `M${x + dir * cx},${y - sy} A${r},${r} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * cx},${y + sy}`, { c, w: 2.6, op: 1 - i * .2 }); }
    if (rot) g.setAttribute('transform', `rotate(${rot} ${x} ${y})`); g._o = `${x} ${y}`; return g; };
  // 声波一下一下往外送
  const send = (tl, g, t, n = 3, d = .7) => { for (let i = 0; i < n; i++) tl.fromTo(g, { opacity: 0, scale: .7, svgOrigin: g._o }, { opacity: 1, scale: 1.12, svgOrigin: g._o, duration: d * .5, ease: 'sine.out', immediateRender: false }, t + i * d).to(g, { opacity: 0, duration: d * .45 }, t + i * d + d * .5); };
  // 一间小出租屋（底边中心 x、地面 gy、宽 w、高 h）：一张小床、一扇门
  const roomG = (par, x, gy, w = 150, h = 120, o = {}) => { const g = mk('g', { opacity: 0 }, par), x0 = x - w / 2, top = gy - h;
    mk('path', { d: `M${x0},${gy} L${x0},${top} L${x0 + w},${top} L${x0 + w},${gy}`, fill: o.fill || 'rgba(20,18,16,.55)', stroke: o.c || SAND, 'stroke-width': 2.8, 'stroke-linejoin': 'round' }, g);
    if (o.bed !== false) P(g, `M${x0 + 10},${gy - 20} L${x0 + w * .4},${gy - 20} M${x0 + 10},${gy - 34} L${x0 + 10},${gy} M${x0 + w * .4},${gy - 20} L${x0 + w * .4},${gy}`, { c: WOOD, w: 2.4 });
    if (o.door !== false) P(g, `M${x0 + w - 36},${gy} L${x0 + w - 36},${gy - 64} L${x0 + w - 10},${gy - 64} L${x0 + w - 10},${gy}`, { c: SAND, w: 2.2 });
    g._o = `${x} ${gy}`; return g; };
  // 一个人头顶上冒出来的问号（popIn 用）
  const qm = (svg, x, y, s = 60) => at_(QM(svg, x, y, s), x, y - s * .3);
  // 拿在手里的一张字条（一句话）：inner 可以翻面（scaleX）
  const cardH = par => { const g = held(mk('g', { opacity: 0 }, par)), inner = mk('g', {}, g);
    mk('rect', { x: -2, y: -34, width: 40, height: 28, rx: 3, fill: 'rgba(242,227,194,.2)', stroke: LIGHT, 'stroke-width': 2 }, inner);
    P(inner, 'M5,-26 L31,-26 M5,-19 L28,-19 M5,-12 L24,-12', { c: 'rgba(242,227,194,.75)', w: 1.6 }); g.inner = inner; return g; };

  // ════════ 开头 ════════
  // ── 我求神到我这里来：一个人跪着求那团光“到我这里来”→ 可他本来就在一大片光里面（不在祂里面，他就淡没了）→ 那我到底在求什么？
  A.ask4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tIn = OPT(AT, s, 'inside', t0 + 2.8), tNo = OPT(AT, s, 'none', tIn + 1.4), tWh = OPT(AT, s, 'what', tNo + 2);
    ground(svg, 160, 840, GY, { a: .3 });
    const big = glow(svg, 470, 210, 330, { a: .42 }), lt = glow(svg, 770, 90, 56, { a: .9, rays: 12 });
    const me = person(svg, { x: 420, y: GY, h: 190, op: 0 }); me.pose(tl, 0, 'kneelPray', .01); me.face(tl, 0, 'neutral', .01);
    const b1 = bub(svg, 610, 150, 200, 470, 204, '到我这里来'), lIn = L(svg, 470, 46, '在祂里面', GOLD, 26), q = qm(svg, 392, 136, 66);
    on(tl, lt, tE - .4, .8); me.show(tl, tE - .3); me.breathe(tl, tE, tWh + 8);
    POP(tl, b1, t0 + .5); me.talk(tl, t0 + .5, 1.6);
    UNPOP(tl, b1, tIn - .3); on(tl, big, tIn, 1.2); tl.to(lt, { opacity: .35, duration: 1 }, tIn); SHOW(tl, lIn, tIn + .3); me.face(tl, tIn + .3, 'content');
    tl.to(big, { opacity: .1, duration: .6 }, tNo); me.fade(tl, tNo, .12, .6); tl.to(big, { opacity: 1, duration: .8 }, tNo + 1.3); me.fade(tl, tNo + 1.3, 1, .8);
    me.face(tl, tWh, 'worry'); me.to(tl, tWh, .5, { head: -6 }); popIn(tl, q, tWh + .2);
  };

  // ── 教会里的祷告：前面一个人举着手带着祷告，三句话一句一句冒出来；底下的人低着头。“我”也这样说了很多次，说得很顺口；
  //    可这几句话背后，心里其实有一张图（想的泡泡里：一个大圈是世界，里面一个小点是人，圈外一团很亮的光）
  A.church4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), t1 = OPT(AT, s, 'p1', t0 + 4.7), t2 = OPT(AT, s, 'p2', t1 + 4), t3 = OPT(AT, s, 'p3', t2 + 2.6), tMe = OPT(AT, s, 'me', t3 + 3.5),
      tSm = OPT(AT, s, 'smooth', tMe + 1.9), tPi = OPT(AT, s, 'img', tSm + 3.5);
    ground(svg, 60, 940, GY, { a: .34 });
    const ch = churchG(svg, 540, GY, 640, 170).g;   // churchG、wheelG、treeG、rockG 都返回 {g,…}，动画要用 .g
    const lead = person(svg, { x: 270, y: GY, h: 196, op: 0 }); lead.face(tl, 0, 'neutral', .01);
    const ppl = [480, 590, 700, 810].map((x, i) => { const p = person(svg, { x, y: GY, h: 172 - (i % 2) * 10, op: 0, f: -1, hair: i === 2, dress: i === 3 }); p.pose(tl, 0, 'pray', .01); p.face(tl, 0, 'content', .01); return p; });
    const me = ppl[1];
    const pr = ['到我们中间来', '降临在这个地方', '进到我心里'].map(w => bub(svg, 420, 66, 244, 300, 176, w));
    const sq = sayB(svg, 560, 118, 584, 196, LIGHT, 110), lSm = L(svg, 730, 124, '说起来也很顺口', SOFT, 24);
    const th = bubble(svg, 610, 92, 230, 128, 594, 192, { kind: 'think', c: SOFT });
    mk('circle', { cx: 588, cy: 96, r: 44, fill: 'rgba(201,214,234,.06)', stroke: SOFT, 'stroke-width': 2.2 }, th.inner); mk('circle', { cx: 594, cy: 104, r: 5, fill: LIGHT }, th.inner);
    glow(th.inner, 682, 64, 24, { a: .95, op: 1 });
    tl.to(ch, { opacity: .28, duration: .8 }, tE - .5); lead.show(tl, tE - .3); ppl.forEach((p, i) => { p.show(tl, tE - .2 + i * .1); p.breathe(tl, tE, tPi + 6); }); lead.breathe(tl, tE, tPi + 6);
    lead.pose(tl, t1 - .2, 'up', .6);
    [t1, t2, t3].forEach((t, i) => { POP(tl, pr[i], t + .3); lead.talk(tl, t + .3, 1.9); UNPOP(tl, pr[i], [t2, t3, tMe][i] - .3); });
    lead.pose(tl, tMe - .2, 'relax', .6);
    me.to(tl, tMe, .5, { head: 0 }); me.face(tl, tMe + .2, 'smile'); POP(tl, sq, tMe + .3); me.talk(tl, tMe + .3, 2.4, 'talk', 'smile'); SHOW(tl, lSm, tSm + .1);
    UNPOP(tl, sq, tPi - .3); fadeOut(tl, lSm, tPi - .3, .4); POP(tl, th, tPi + .2); me.face(tl, tPi + .3, 'look');
  };

  // ── 一个人怎么祷告：站着念教义（捧着书，说得很标准）→ 跪下来：神在哪儿（远处一点光）、离你多远（一条虚线）、
  //    得怎么喊才听得见（两手拢在嘴边喊）→ 这些比教义更诚实
  A.kneel4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDo = OPT(AT, s, 'doc', t0 + 7.2), tKn = OPT(AT, s, 'kneel', tDo + 2.9), tWh = OPT(AT, s, 'where', tKn + 2.5), tFa = OPT(AT, s, 'far', tWh + 1.6),
      tSh = OPT(AT, s, 'shout', tFa + 1.6), tHo = OPT(AT, s, 'honest', tSh + 3.3);
    ground(svg, 120, 900, GY, { a: .32 });
    const me = person(svg, { x: 300, y: GY, h: 200, op: 0 }); me.face(tl, 0, 'neutral', .01); me.pose(tl, 0, READ, .01);
    const bk = bookH(me.root); me.hold(bk, 1, 10, -8);
    const lDoc = L(svg, 300, 120, '嘴上背的教义', SOFT, 24);
    const lt = glow(svg, 860, 74, 34, { a: .9, rays: 10 }), lWh = L(svg, 860, 148, '神在哪儿', GOLD, 24);
    const dist = P(svg, 'M350,226 L826,90', { c: 'rgba(242,227,194,.55)', w: 2.2, dash: '6 9', op: 0 }), lFa = L(svg, 600, 128, '离你多远', SOFT, 24);
    const sw = arcs(svg, 366, 232, 1, 4, 20, LIGHT, -16), lSh = L(svg, 560, 290, '你得怎么喊祂才听得见', COOL, 24);
    const warm = glow(svg, 320, 300, 120, { a: .45 }), lHo = L(svg, 320, 132, '更诚实', GOLD, 28);
    me.show(tl, tE - .3); on(tl, bk, tE - .3, .5); me.breathe(tl, tE, tHo + 6);
    me.talk(tl, tDo + .2, 2.4); SHOW(tl, lDoc, tDo + .2);
    fadeOut(tl, [bk, lDoc], tKn - .1, .4); me.pose(tl, tKn, 'kneelPray', .8); me.face(tl, tKn + .3, 'content');
    on(tl, lt, tWh, .8); SHOW(tl, lWh, tWh + .2); me.to(tl, tWh + .1, .5, { head: -14 }); me.face(tl, tWh + .2, 'look');
    on(tl, dist, tFa, .7); SHOW(tl, lFa, tFa + .2);
    me.pose(tl, tSh, { a1: 66, e1: 128, a2: 60, e2: 134, head: -16 }, .4); me.face(tl, tSh + .1, 'shout'); send(tl, sw, tSh + .3, 3); SHOW(tl, lSh, tSh + .3);
    tl.to([dist, lWh, lFa, lSh], { opacity: .25, duration: .6 }, tHo - .2); me.pose(tl, tHo, 'kneelPray', .6); me.face(tl, tHo + .2, 'content');
    on(tl, warm, tHo + .1, 1); SHOW(tl, lHo, AT('更诚实') - .4);
  };

  // ── 住得很远的客人：远处一点光，一条长长的虚线路；平时各过各的（他背过身去）、有事了请祂来一趟（回头招手）；
  //    上班（桌上一台电脑）、吃饭（一碗饭）、刷手机——那是我自己的事；出了事（一个红感叹号），才拿起手机冲着远处喊：紧急电话
  A.guest4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFa = OPT(AT, s, 'far', t0 + 2.4), tEa = OPT(AT, s, 'each', tFa + 2), tCa = OPT(AT, s, 'call', tEa + 1.3), tWo = OPT(AT, s, 'work', tCa + 7.6),
      tEt = OPT(AT, s, 'eat', tWo + .5), tPh = OPT(AT, s, 'phone', tWo + 1), tTr = OPT(AT, s, 'trouble', tPh + 3), tSo = OPT(AT, s, 'sos', tTr + 1.8);
    ground(svg, 80, 920, GY, { a: .32 });
    const lt = glow(svg, 870, 86, 30, { a: .9, rays: 10 }), road = P(svg, 'M440,300 Q660,250 846,108', { c: 'rgba(242,227,194,.45)', w: 2, dash: '5 10', op: 0 }), lFa = L(svg, 860, 156, '住得很远', GOLD, 24);
    const me = person(svg, { x: 290, y: GY, h: 196, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, me, 290, GY, 1); hide(ch); const top = GY - me.SH - 26, dk = desk(svg, 336, 560, top, GY); hide(dk);
    const lap = P(svg, `M470,${top - 2} L536,${top - 2} L550,${top - 46}`, { c: COOL, w: 3, op: 0 }), bw = bowlG(svg, 404, top - 14, .8);
    const ph = phoneH(me.root); me.hold(ph, 1, 6, -4);
    const lW = L(svg, 512, top - 64, '上班', SOFT, 24), lE = L(svg, 404, top - 64, '吃饭', SOFT, 24), lP = L(svg, 250, 150, '刷手机', SOFT, 24);
    const bang = at_(text(svg, 170, 170, '！', { s: 72, c: BADL, wt: 700 }), 170, 146); hide(bang);
    const sw = arcs(svg, 330, 170, 1, 3, 18, BADL, -30), lS = L(svg, 640, 190, '紧急电话', BADL, 26);
    on(tl, lt, tE - .4, .8); on(tl, road, tE - .3, .8); me.show(tl, tE - .3); me.breathe(tl, tE, tSo + 6);
    SHOW(tl, lFa, tFa + .2); tl.to(lt, { scale: 1.25, svgOrigin: '870 86', duration: .6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tFa + .1);
    me.turn(tl, tEa, -1); tl.to(road, { opacity: .2, duration: .6 }, tEa + .1);
    me.turn(tl, tCa, 1); me.pose(tl, tCa + .2, 'wave', .4); me.waveHand(tl, tCa + .3, 1.2); me.face(tl, tCa + .3, 'smile'); me.pose(tl, tCa + 1.6, 'relax', .4);
    on(tl, [ch, dk], tWo - .6, .4); me.pose(tl, tWo - .5, 'sit', .5, SIT); on(tl, lap, tWo, .4); SHOW(tl, lW, tWo + .1); me.gesture(tl, tWo + .1, .8, .6, 3);
    on(tl, bw, tEt, .4); SHOW(tl, lE, tEt + .1);
    on(tl, ph, tPh, .4); me.pose(tl, tPh, { a1: 46, e1: 96, head: 24 }, .4); SHOW(tl, lP, tPh + .1); me.face(tl, tPh + .3, 'content');
    tl.to([lap, bw, lW, lE, lP], { opacity: .2, duration: .5 }, tTr); popIn(tl, bang, tTr + .1); me.pose(tl, tTr + .1, 'tense', .4); me.face(tl, tTr + .2, 'wow'); me.sweat(tl, tTr + .5);
    me.pose(tl, tSo, { a1: 40, e1: 150, head: -10 }, .4); me.face(tl, tSo + .2, 'shout'); send(tl, sw, tSo + .4, 3); SHOW(tl, lS, tSo + .5); tl.to(road, { opacity: 1, duration: .5 }, tSo + .3);
  };

  // ── 读起来累人也过瘾：两个人各拿着同一句话。左边那个人看一眼就丢开、走了（顺口就过去了）；
  //    右边奥古斯丁先是累得冒汗、又读得高兴，然后非要停下来，拿在手里翻来覆去地看
  A.turnover4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFu = OPT(AT, s, 'fun', t0 + 3.6), tPa = OPT(AT, s, 'pass', tFu + 1.8), tSt = OPT(AT, s, 'stop', tPa + 3.5), tTu = OPT(AT, s, 'turn', tSt + 2.4);
    ground(svg, 60, 940, GY, { a: .32 });
    const a = person(svg, { x: 280, y: GY, h: 190, op: 0 }), au = person(svg, { x: 690, y: GY, h: 200, op: 0, beard: true, f: -1 });
    [a, au].forEach(p => { p.face(tl, 0, 'neutral', .01); p.pose(tl, 0, { a1: 60, e1: 60, head: 12 }, .01); });
    const ca = cardH(a.root), cb = cardH(au.root); a.hold(ca, 1, 4, -6); au.hold(cb, 1, 4, -6);
    const lPa = L(svg, 220, 120, '一句顺口的话就过去了', SOFT, 24), lSt = L(svg, 700, 112, '非要停下来', GOLD, 24), lTu = L(svg, 700, 70, '翻来覆去地看', GOLD, 24);
    a.show(tl, tE - .3); au.show(tl, tE - .2); on(tl, [ca, cb], tE - .2, .4); a.breathe(tl, tE, tPa); au.breathe(tl, tE, tTu + 6);
    au.face(tl, t0 + .4, 'tired'); au.sweat(tl, t0 + .6, 1.4); au.face(tl, tFu + .2, 'happy'); sparkle(tl, svg, 640, 228, tFu + .4, { r: 18 });
    a.face(tl, tPa + .1, 'content'); a.pose(tl, tPa + .5, 'relax', .4); fadeOut(tl, ca, tPa + .5, .3); a.walk(tl, tPa + .8, 70, 2.2); a.fade(tl, tPa + 2.6, 0, .5); SHOW(tl, lPa, tPa + .3);
    au.face(tl, tSt, 'look'); au.pose(tl, tSt, { a1: 78, e1: 70, head: 16, lean: 6 }, .5); SHOW(tl, lSt, tSt + .2);
    tl.to(cb.inner, { scaleX: -1, svgOrigin: '18 -20', duration: .35, yoyo: true, repeat: 9, ease: 'sine.inOut' }, tTu + .1);
    au.to(tl, tTu + .1, .6, { head: 22 }); SHOW(tl, lTu, tTu + .2); fadeOut(tl, lPa, tTu, .5);
  };

  // ── 称呼叠了好几层：一个人跪着对着那团光说“我的天主”“我的主”“天主”，三个气泡一层叠一层；
  //    刚明白过来自己在跟谁说话（光一下子亮起来，他愣住），叫一声不够，要多叫几声（举起手，一声一声送出去）
  A.names4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tN1 = OPT(AT, s, 'n1', t0 + 1.6), tN2 = OPT(AT, s, 'n2', tN1 + 1.8), tLa = OPT(AT, s, 'layers', tN2 + 3), tRe = OPT(AT, s, 'real', tLa + 1.8), tMo = OPT(AT, s, 'more', tRe + 4);
    ground(svg, 160, 860, GY, { a: .3 });
    const lt = glow(svg, 800, 120, 48, { a: .9, rays: 12 });
    const me = person(svg, { x: 330, y: GY, h: 196, op: 0 }); me.pose(tl, 0, 'kneelPray', .01); me.face(tl, 0, 'neutral', .01);
    const bs = [['我的天主', 520, 196], ['我的主', 548, 140], ['天主', 576, 84]].map(([w, x, y]) => bub(svg, x, y, 150, 360, 220, w, { h: 48, s: 24 }));
    const lLa = L(svg, 720, 230, '叠了好几层', SOFT, 24), lRe = L(svg, 800, 210, '明白了在跟谁说话', GOLD, 24), sw = arcs(svg, 372, 214, 1, 3, 18, LIGHT, -20);
    on(tl, lt, tE - .4, .8); me.show(tl, tE - .3); me.breathe(tl, tE, tMo + 6);
    POP(tl, bs[0], tN1 + .1); me.talk(tl, tN1 + .1, 1.4); POP(tl, bs[1], tN2 + .1); POP(tl, bs[2], tN2 + .9); me.talk(tl, tN2 + .1, 1.8);
    SHOW(tl, lLa, tLa + .2); bs.forEach((b, i) => tl.to(b, { x: -8 * i, duration: .4, ease: 'power2.out' }, tLa + .1 + i * .1));
    fadeOut(tl, lLa, tRe - .3, .4); tl.to(lt, { scale: 1.6, svgOrigin: '800 120', duration: 1.2, ease: 'power2.out' }, tRe); me.face(tl, tRe + .3, 'wow'); me.to(tl, tRe + .2, .5, { head: -12 }); SHOW(tl, lRe, tRe + .6);
    me.pose(tl, tMo, 'kneelUp', .5); me.face(tl, tMo + .2, 'talkh'); send(tl, sw, tMo + .3, 3, .6);
    bs.forEach((b, i) => tl.to(b, { scale: 1.12, svgOrigin: b._o, duration: .25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tMo + .3 + i * .6));
  };

  // ════════ 第二句 ════════
  // ── 请一位贵客：打电话请人来家里吃饭，人家答应了（✓）；这才想起自己住的是十平米的出租屋；再一看这位客人——是太平洋（右边一大片海浪涌起来）
  A.pacific4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tYe = OPT(AT, s, 'yes', t0 + 4.9), tRo = OPT(AT, s, 'room', tYe + 3), tGu = OPT(AT, s, 'guest', tRo + 1.4), tSe = OPT(AT, s, 'sea', tGu + 1.4);
    ground(svg, 80, 940, GY, { a: .32 });
    const room = roomG(svg, 250, GY, 210, 150);
    const me = person(svg, { x: 220, y: GY, h: 128, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const ph = phoneH(me.root); me.hold(ph, 1, 4, -4);
    const b1 = bub(svg, 300, 120, 200, 236, 214, '到我家吃饭', { h: 48, s: 24 }), ok = at_(OK(svg, 296, 196, 36), 296, 184);
    const lRo = L(svg, 250, 410, '十平米的出租屋', SOFT, 24), lSe = L(svg, 700, 70, '太平洋', COOL, 30);
    const sea = seaG(svg, 440, 980, 210, 6, SEA), swell = mk('path', { d: 'M440,380 L440,250 Q560,170 700,214 T980,170 L980,380 Z', fill: 'rgba(159,184,214,.14)', opacity: 0 }, svg);
    on(tl, room, tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tSe + 6);
    on(tl, ph, t0 + .3, .3); me.pose(tl, t0 + .3, { a1: 40, e1: 150, head: -4 }, .4); POP(tl, b1, t0 + .6); me.talk(tl, t0 + .6, 2.4, 'talk', 'smile');
    UNPOP(tl, b1, tYe - .2); popIn(tl, ok, tYe + .2); me.face(tl, tYe + .3, 'happy');
    fadeOut(tl, ok, tRo - .4, .3); fadeOut(tl, ph, tRo - .3, .3); me.pose(tl, tRo - .3, 'relax', .4); me.face(tl, tRo + .1, 'wow'); SHOW(tl, lRo, tRo + .1);
    tl.to(room, { scaleX: .94, svgOrigin: `250 ${GY}`, duration: .3, yoyo: true, repeat: 1 }, tRo + .2);
    me.turn(tl, tGu, 1); me.face(tl, tGu + .2, 'look');
    on(tl, sea.g, tSe - .2, .8); on(tl, swell, tSe - .1, 1.2); bob(tl, sea.ws, tSe, tSe + 6); SHOW(tl, lSe, tSe + .6); me.face(tl, tSe + .5, 'wow'); me.sweat(tl, tSe + .9);
  };

  // ── 深圳的小出租屋：高楼中间一间很小的屋子，我在里面——不敢叫人来做客。一怕招待不好（小桌上一只碗）；
  //    二怕被嫌弃（乱、破：地上一堆杂物、墙上裂缝；有些角落见不得人：一块黑影）。奥古斯丁两种都怕
  A.shenzhen4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDa = OPT(AT, s, 'dare', t0 + 3), tF1 = OPT(AT, s, 'f1', tDa + 2.8), tF2 = OPT(AT, s, 'f2', tF1 + 6), tSm = OPT(AT, s, 'small', tF2 + 3),
      tMe = OPT(AT, s, 'mess', tSm + 5), tCo = OPT(AT, s, 'corner', tMe + 1.8), tBo = OPT(AT, s, 'both', tCo + 3);
    ground(svg, 60, 940, GY, { a: .32 });
    const city = mk('g', { opacity: 0 }, svg);
    [[110, 260], [170, 320], [236, 230], [690, 300], [760, 250], [830, 340], [890, 270]].forEach(([x, h], i) => { mk('rect', { x: x - 26, y: GY - h, width: 52, height: h, fill: 'rgba(40,44,56,.5)', stroke: 'rgba(201,214,234,.35)', 'stroke-width': 1.6 }, city);
      for (let k = 0; k < Math.floor(h / 40); k++) mk('rect', { x: x - 12 + (k % 2) * 12, y: GY - h + 14 + k * 38, width: 8, height: 10, fill: 'rgba(255,214,140,.35)' }, city); });
    const room = roomG(svg, 470, GY, 240, 170, { bed: false });
    const me = person(svg, { x: 430, y: GY, h: 140, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const tb = P(svg, `M480,${GY - 44} L540,${GY - 44} M486,${GY - 44} L486,${GY} M534,${GY - 44} L534,${GY}`, { c: WOOD, w: 2.6, op: 0 }), bw = bowlG(svg, 510, GY - 56, .6);
    const mess = mk('g', { opacity: 0 }, svg); P(mess, `M372,${GY} q10,-26 26,-12 q8,-20 22,-4 q12,-16 18,4 M560,${GY} q8,-20 22,-8 q10,-14 14,8`, { c: SOFT, w: 2.4 });
    const cracks = P(svg, `M400,${GY - 168} l8,16 l-7,14 l9,16 M552,${GY - 168} l-6,14 l8,12`, { c: BADL, w: 2.2, op: 0 }), dark = mk('path', { d: `M352,${GY - 168} L410,${GY - 168} Q380,${GY - 120} 352,${GY - 100} Z`, fill: 'rgba(0,0,0,.6)', opacity: 0 }, svg);
    const lDa = L(svg, 470, 150, '不敢叫人来做客', SOFT, 24), l1 = L(svg, 230, 96, '怕招待不好', COOL, 26), l2 = L(svg, 770, 96, '怕被嫌弃', BADL, 26);
    on(tl, city, tE - .5, .8); on(tl, room, tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tBo + 6);
    me.pose(tl, tDa, 'shrug', .4); me.face(tl, tDa + .1, 'worry'); me.shakeBody(tl, tDa + .2, 1, .5); SHOW(tl, lDa, tDa + .2); me.pose(tl, tDa + 1.6, 'relax', .4);
    fadeOut(tl, lDa, tF1 - .3, .3); on(tl, [tb, bw], tF1, .5); SHOW(tl, l1, tF1 + .2); me.face(tl, tF1 + .3, 'sad');
    on(tl, mess, tF2 + .2, .5); on(tl, cracks, tF2 + .4, .5); me.face(tl, tF2 + .4, 'worry');
    tl.to(bw, { scale: 1.3, svgOrigin: `510 ${GY - 56}`, duration: .3, yoyo: true, repeat: 3 }, tSm + .2); tl.to(room, { scaleX: .93, svgOrigin: `470 ${GY}`, duration: .5, yoyo: true, repeat: 1 }, tSm + .4);
    SHOW(tl, l2, OPT(AT, s, 'f2w', tMe - 2.6) + .2); tl.to([mess, cracks], { opacity: .4, duration: .25, yoyo: true, repeat: 3 }, tMe + .1); on(tl, dark, tCo, .8); me.blush(tl, tCo + .3);
    tl.to([l1, l2], { scale: 1.1, transformOrigin: '50% 50%', duration: .4, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tBo + .2);
  };

  // ── 求客人自己动手：一间又小、又破、又脏的屋子；奥古斯丁站在门口张开手请；光照进屋里——屋子扩建了（变大）、修好了（裂缝没了，屋顶扶正）、打扫干净了（灰点不见了）
  A.repair4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAs = OPT(AT, s, 'ask', t0 + 4.6), tBi = OPT(AT, s, 'big', tAs + 1.6), tFi = OPT(AT, s, 'fix', tBi + 1.7), tCl = OPT(AT, s, 'clean', tFi + 1.4);
    ground(svg, 80, 920, GY, { a: .32 });
    const hs = mk('g', { opacity: 0 }, svg), HX = 580, W0 = 170, H0 = 120;
    mk('rect', { x: HX - W0 / 2, y: GY - H0, width: W0, height: H0, fill: 'rgba(24,20,16,.6)', stroke: SAND, 'stroke-width': 2.8 }, hs);
    P(hs, `M${HX - 14},${GY} L${HX - 14},${GY - 58} L${HX + 14},${GY - 58} L${HX + 14},${GY}`, { c: SAND, w: 2.2 });
    const roof = P(hs, `M${HX - W0 / 2 - 14},${GY - H0} L${HX},${GY - H0 - 62} L${HX + W0 / 2 + 14},${GY - H0}`, { c: SAND, w: 3 }); gsap.set(roof, { rotation: -7, svgOrigin: `${HX - W0 / 2 - 14} ${GY - H0}` });
    const crack = P(hs, `M${HX + 40},${GY - H0 + 6} l-8,18 l9,14 l-7,18`, { c: BADL, w: 2.2 });
    const dust = mk('g', {}, hs); [[-60, -30], [-40, -80], [30, -96], [56, -40], [-20, -14], [64, -76]].forEach(([dx, dy]) => mk('circle', { cx: HX + dx, cy: GY + dy, r: 4, fill: 'rgba(150,140,120,.8)' }, dust));
    const au = person(svg, { x: 300, y: GY, h: 200, op: 0, beard: true }); au.face(tl, 0, 'neutral', .01);
    const lt = glow(svg, HX, 40, 50, { a: .9, rays: 10 }), inL = glow(svg, HX, GY - 60, 120, { a: .5 });
    const lB = L(svg, HX - 150, 70, '扩建', GOLD, 26), lF = L(svg, HX, 70, '修好', GOLD, 26), lC = L(svg, HX + 160, 70, '打扫干净', GOLD, 26);
    on(tl, hs, tE - .4, .6); au.show(tl, tE - .3); au.breathe(tl, tE, tCl + 6);
    au.pose(tl, t0 + .4, 'open', .6); au.face(tl, t0 + .5, 'smile');
    on(tl, lt, tAs, .6); tl.to(lt, { y: GY - 100, duration: 1.2, ease: 'power2.inOut' }, tAs + .3); on(tl, inL, tAs + 1, .8); au.pose(tl, tAs + .3, 'give', .5);
    tl.to(hs, { scale: 1.32, svgOrigin: `${HX} ${GY}`, duration: 1.1, ease: 'power2.inOut' }, tBi); SHOW(tl, lB, tBi + .1);
    tl.to(crack, { opacity: 0, duration: .5 }, tFi + .1); tl.to(roof, { rotation: 0, svgOrigin: `${HX - W0 / 2 - 14} ${GY - H0}`, duration: .6, ease: 'back.out(2)' }, tFi + .1); sparkle(tl, svg, HX + 50, GY - 150, tFi + .4, { r: 20 }); SHOW(tl, lF, tFi + .1);
    tl.to(dust.children, { opacity: 0, duration: .4, stagger: .08 }, tCl + .1); sparkle(tl, svg, HX - 60, GY - 60, tCl + .5, { r: 18 }); SHOW(tl, lC, tCl + .1); au.face(tl, tCl + .3, 'happy');
  };

  // ── 马槽：伯利恒的客店（亮着窗）——店主摇头：没有地方；约瑟和马利亚转身去了牲口棚；一团光从上面落进喂牲口的槽里（婴孩只画成光）；
  //    比出租屋还小、还脏；你那间不敢请人进来的屋子（左边换成那间出租屋），光照过去：神不嫌弃
  A.manger4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBe = OPT(AT, s, 'bethl', t0 + 4), tNo = OPT(AT, s, 'none', tBe + 2.6), tCa = OPT(AT, s, 'came', tNo + 3.2), tDi = OPT(AT, s, 'dirty', tCa + 2.1),
      tTr = OPT(AT, s, 'trough', tDi + 3.7), tRo = OPT(AT, s, 'room', tTr + 2.9), tOk = OPT(AT, s, 'ok', tRo + 3), tWo = OPT(AT, s, 'worse', tOk + 1);
    ground(svg, 60, 940, GY, { a: .32 });
    const inn = mk('g', { opacity: 0 }, svg);
    mk('path', { d: `M110,${GY} L110,${GY - 130} L200,${GY - 186} L290,${GY - 130} L290,${GY} Z`, fill: 'rgba(30,26,22,.6)', stroke: SAND, 'stroke-width': 2.8, 'stroke-linejoin': 'round' }, inn);
    [[134, GY - 112], [240, GY - 112]].forEach(([x, y]) => mk('rect', { x, y, width: 26, height: 22, rx: 2, fill: 'rgba(255,214,140,.75)', stroke: SAND, 'stroke-width': 1.6 }, inn));
    P(inn, `M184,${GY} L184,${GY - 62} L216,${GY - 62} L216,${GY}`, { c: SAND, w: 2.2 });
    const keep = person(svg, { x: 200, y: GY, h: 150, op: 0, beard: true }); keep.face(tl, 0, 'neutral', .01);
    const jo = person(svg, { x: 470, y: GY, h: 178, op: 0, beard: true, f: -1 }), ma = person(svg, { x: 400, y: GY, h: 160, op: 0, dress: true, veil: true, f: -1 });
    [jo, ma].forEach(p => p.face(tl, 0, 'neutral', .01)); const stf = window.FIG17H.staffG(jo.root, 170); jo.hold(stf, 1, 0, 0, -4, 1);
    const sta = mk('g', { opacity: 0 }, svg);
    mk('path', { d: `M630,${GY} L630,${GY - 150} L930,${GY - 196} L930,${GY}`, fill: 'rgba(24,20,16,.45)', stroke: WOOD, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, sta);
    P(sta, `M610,${GY - 146} L950,${GY - 198}`, { c: WOOD, w: 3.6 });
    const tr = troughG(svg, 790, GY, 124), baby = glow(svg, 790, GY - 36, 66, { a: .95, rays: 12 }), fall = glow(svg, 790, 30, 34, { a: .9 });
    const lNo = L(svg, 200, 110, '没有地方', BADL, 26), lDi = L(svg, 780, 110, '比出租屋还小、还脏', SOFT, 24), lTr = L(svg, 790, 412, '喂牲口的槽', SAND, 24);
    const room = roomG(svg, 200, GY, 170, 120), rl = glow(svg, 200, GY - 60, 90, { a: .6 }), beam = P(svg, `M736,${GY - 70} Q480,${GY - 230} 262,${GY - 90}`, { c: 'rgba(255,226,160,.75)', w: 3, dash: '2 10', op: 0 });
    const lOk = L(svg, 200, 200, '神不嫌弃', GOLD, 28);
    on(tl, inn, tE - .4, .6); keep.show(tl, tE - .3); jo.show(tl, tE - .2); ma.show(tl, tE - .1); [keep, jo, ma].forEach(p => p.breathe(tl, tE, tWo + 6));
    jo.walk(tl, tBe, 380, 1.4); ma.walk(tl, tBe, 310, 1.4); ma.face(tl, tBe + 1.2, 'tired');
    keep.face(tl, tNo, 'sad'); keep.shakeBody(tl, tNo + .1, .9, .5); keep.pose(tl, tNo + .1, 'shrug', .4); SHOW(tl, lNo, AT(['没有地方', 2]) - .4); jo.face(tl, tNo + .4, 'worry');
    on(tl, sta, tCa - .3, .6); on(tl, tr, tCa - .1, .5); jo.walk(tl, tCa, 890, 2.2); ma.walk(tl, tCa + .1, 700, 2); tl.to([inn, lNo], { opacity: .3, duration: .8 }, tCa + .4); keep.fade(tl, tCa + .4, .3, .8);
    on(tl, fall, tCa + .3, .5); tl.to(fall, { y: GY - 66, duration: 1.4, ease: 'power2.inOut' }, tCa + .5); on(tl, baby, tCa + 1.7, .8); tl.to(fall, { opacity: 0, duration: .5 }, tCa + 1.9);
    ma.pose(tl, tCa + 2.2, 'kneelPray', .7); ma.face(tl, tCa + 2.4, 'smile'); jo.turn(tl, tCa + 2.3, -1); jo.face(tl, tCa + 2.5, 'content');
    SHOW(tl, lDi, tDi + .2); SHOW(tl, lTr, tTr + .1); tl.to(tr, { scale: 1.08, svgOrigin: `790 ${GY}`, duration: .35, yoyo: true, repeat: 3 }, tTr + .1);
    fadeOut(tl, [inn, lNo, lDi], tRo - .3, .5); keep.fade(tl, tRo - .3, 0, .5); on(tl, room, tRo, .6);
    on(tl, beam, tOk, .6); on(tl, rl, tOk + .4, .8); SHOW(tl, lOk, tOk + .3); sparkle(tl, svg, 790, GY - 60, tWo + .2, { r: 22 });
  };

  // ════════ 第三句 ════════
  // ── 又问了一遍，多了“真的”：奥古斯丁先背对着光，心里打小算盘（想的泡泡里一个算盘）；然后转过身来，跪下，对着那团光问：“主、我的天主”
  A.turn4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCa = OPT(AT, s, 'calc', t0 + 5.4), tTu = OPT(AT, s, 'turn', tCa + 3.7), tAs = OPT(AT, s, 'ask', tTu + 2), tLo = OPT(AT, s, 'lord', tAs + 1.2);
    ground(svg, 160, 860, GY, { a: .3 });
    const lt = glow(svg, 820, 110, 52, { a: .9, rays: 12 });
    const au = person(svg, { x: 430, y: GY, h: 200, op: 0, beard: true, f: -1 }); au.face(tl, 0, 'neutral', .01); au.pose(tl, 0, 'think', .01);
    const th = bubble(svg, 250, 104, 210, 112, 392, 176, { kind: 'think', c: SOFT }), ab = abacusG(th.inner, 250, 104, 1.1); gsap.set(ab, { opacity: 1 });
    const lCa = L(svg, 250, 200, '心里打小算盘', SOFT, 24), b1 = bub(svg, 640, 150, 210, 500, 198, '主、我的天主');
    tl.to(lt, { opacity: .45, duration: .8 }, tE - .4); au.show(tl, tE - .3); au.breathe(tl, tE, tLo + 6);
    POP(tl, th, tCa + .2); SHOW(tl, lCa, AT('小算盘') - 1); au.face(tl, tCa + .3, 'frown'); tl.to(ab.querySelectorAll('circle'), { x: 10, duration: .25, yoyo: true, repeat: 5, stagger: .05 }, tCa + .8);
    UNPOP(tl, th, tTu - .2); fadeOut(tl, lCa, tTu - .2, .4); au.turn(tl, tTu, 1, .5); au.pose(tl, tTu + .4, 'kneelPray', .7); au.face(tl, tTu + .5, 'content'); tl.to(lt, { opacity: 1, duration: .8 }, tTu + .3);
    au.to(tl, tAs, .5, { head: -12 }); POP(tl, b1, tLo); au.talk(tl, tLo, 1.4, 'talk', 'content');
  };

  // ── 百夫长：右边一间屋，他的仆人躺在床上病了；百夫长（戴盔）站在门口；一团光从左边的路上走来（“我去你家吧”）；
  //    百夫长迎上去，低头、抬手：“我不敢当”
  const helm = p => { const r = p.HR, w = p.w;
    mk('path', { d: `M${-r * 1.06},${-r * .22} A${r * 1.08},${r * 1.08} 0 0 1 ${r * 1.06},${-r * .22} Z`, fill: 'rgba(217,184,124,.28)', stroke: '#d9b87c', 'stroke-width': w * .8, 'stroke-linejoin': 'round' }, p.headG);
    mk('path', { d: `M${-r * .9},${-r * .9} Q${-r * .1},${-r * 1.95} ${r * .8},${-r * 1.02}`, fill: 'none', stroke: '#e0907c', 'stroke-width': w * 1.7, 'stroke-linecap': 'round' }, p.headG); };
  A.centurion4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMa = OPT(AT, s, 'man', t0 + 2.7), tSi = OPT(AT, s, 'sick', tMa + 1), tGo = OPT(AT, s, 'go', tSi + 1.2), tSa = OPT(AT, s, 'say', tGo + 2.6), tDa = OPT(AT, s, 'dare', tSa + 2.2);
    ground(svg, 40, 960, GY, { a: .32 });
    const hs = mk('g', { opacity: 0 }, svg);
    mk('path', { d: `M680,${GY} L680,${GY - 156} L800,${GY - 214} L920,${GY - 156} L920,${GY} Z`, fill: 'rgba(24,20,16,.5)', stroke: SAND, 'stroke-width': 2.8, 'stroke-linejoin': 'round' }, hs);
    const bed = bedG(svg, 712, 890, GY - 44, GY), sv = person(svg, { x: 800, y: GY - 50, h: 124, op: 0 }); sv.pose(tl, 0, 'lie', .01); sv.face(tl, 0, 'tired', .01);
    const ce = person(svg, { x: 610, y: GY, h: 204, op: 0, f: -1 }); helm(ce); ce.face(tl, 0, 'neutral', .01);
    const road = P(svg, `M40,${GY - 6} L520,${GY - 6}`, { c: 'rgba(217,201,168,.4)', w: 2, dash: '8 10', op: 0 }), lt = glow(svg, 60, GY - 110, 60, { a: .9, rays: 12 });
    const lMa = L(svg, 610, 140, '百夫长', LIGHT, 24), lSi = L(svg, 800, 120, '仆人病了', COOL, 24), b1 = bub(svg, 400, 120, 190, 560, 186, '我不敢当');
    on(tl, hs, tE - .4, .6); on(tl, bed, tE - .4, .6); sv.show(tl, tE - .3); ce.show(tl, tE - .2); on(tl, road, tE - .2, .6); ce.breathe(tl, tE, tDa + 6); sv.breathe(tl, tE, tDa + 6);
    SHOW(tl, lMa, tMa + .1); SHOW(tl, lSi, tSi + .1); sv.face(tl, tSi + .2, 'sad'); ce.face(tl, tSi + .3, 'worry');
    on(tl, lt, tGo, .7); tl.to(lt, { x: 300, duration: 2.6, ease: 'sine.inOut' }, tGo + .2); fadeOut(tl, [lMa, lSi], tSa - .3, .4);
    ce.walk(tl, tSa, 560, .8); ce.pose(tl, tSa + .8, { a1: 92, e1: 10, a2: -4, e2: 10, lean: 14, head: 18 }, .6); ce.face(tl, tSa + .9, 'sad');
    POP(tl, b1, tDa); ce.talk(tl, tDa, 1.4, 'talk', 'sad'); tl.to(lt, { scale: 1.2, svgOrigin: `60 ${GY - 110}`, duration: .8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tDa + 1);
  };

  // ── 两个问题分开：左边一个小人举着一只小杯子去接一大团光——装不下：我小、我有限（✓ 有限不是罪）；
  //    右边一个人胸口一块黑——不配：我脏、我有罪，这个才需要赦免；靠想想不通（问号），只能靠恩典（光照下来，黑的洗掉了）
  A.limits4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFi = OPT(AT, s, 'fit', t0 + 4), tSm = OPT(AT, s, 'small', tFi + 1.6), tNs = OPT(AT, s, 'notsin', tSm + 2.2), tWo = OPT(AT, s, 'worthy', tNs + 9.8),
      tDi = OPT(AT, s, 'dirty', tWo + 1.5), tNe = OPT(AT, s, 'need', tDi + 4.4), tPl = OPT(AT, s, 'place', tNe + 8.6), tTh = OPT(AT, s, 'hard', tPl + 5.2), tGr = OPT(AT, s, 'grace', tTh + 1.6);
    ground(svg, 60, 460, GY, { a: .32 }); ground(svg, 540, 940, GY, { a: .32 });
    const div = P(svg, 'M500,60 L500,392', { c: 'rgba(242,227,194,.25)', w: 2, dash: '4 10', op: 0 });
    const big = glow(svg, 250, 110, 120, { a: .85, rays: 14 }), a = person(svg, { x: 250, y: GY, h: 150, op: 0 }); a.face(tl, 0, 'neutral', .01);
    const cup = held(mk('g', { opacity: 0 }, a.root)); mk('path', { d: 'M-12,-26 L-9,0 L9,0 L12,-26 Z', fill: 'rgba(201,214,234,.12)', stroke: COOL, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, cup); a.hold(cup, 1, 0, -2);
    const spill = mk('g', { opacity: 0 }, svg); [[-30, 0], [26, 6], [-14, 18], [40, 24]].forEach(([dx, dy]) => mk('circle', { cx: 300 + dx, cy: 200 + dy, r: 4, fill: 'rgba(255,238,196,.8)' }, spill));
    const b = person(svg, { x: 740, y: GY, h: 176, op: 0, f: -1 }); b.face(tl, 0, 'neutral', .01);
    const blot = mk('circle', { cx: 0, cy: 0, r: 15, fill: 'rgba(20,16,14,.95)', stroke: '#6f5a4c', 'stroke-width': 2, opacity: 0 }, svg);
    const lF = L(svg, 112, 262, '装不下', COOL, 28), lS = L(svg, 112, 304, '我小，我有限', SOFT, 24), ok = at_(OK(svg, 380, 300, 40), 380, 288), lN = L(svg, 380, 340, '有限不是罪', GREEN, 22);
    const lW = L(svg, 880, 70, '不配', BADL, 28), lD = L(svg, 880, 112, '我脏，我有罪', SOFT, 24), lNe = L(svg, 880, 154, '需要赦免', BADL, 22), q = qm(svg, 690, 150, 56);
    const beam = beamG(svg, 740, 40, GY, 170, .16), lG = L(svg, 600, 120, '只能靠恩典', GOLD, 26);
    on(tl, div, tE - .4, .5); on(tl, big, tE - .4, .8); a.show(tl, tE - .3); b.show(tl, tE - .2); a.breathe(tl, tE, tGr + 6); b.breathe(tl, tE, tGr + 6);
    a.pose(tl, tFi - .2, { a1: 150, e1: 10, head: -20 }, .5); on(tl, cup, tFi - .1, .3); SHOW(tl, lF, tFi + .1); on(tl, spill, tFi + .5, .4); tl.to(spill, { y: 60, opacity: 0, duration: 1.4, ease: 'power1.in' }, tFi + .9);
    SHOW(tl, lS, tSm + .1); a.face(tl, tSm + .2, 'content'); popIn(tl, ok, tNs + .1); SHOW(tl, lN, tNs + .2);
    const c0 = b.chestAt(); gsap.set(blot, { attr: { cx: c0[0], cy: c0[1] } });
    SHOW(tl, lW, tWo + .1); b.pose(tl, tWo, { a1: 10, e1: 20, a2: -6, e2: 20, head: 24 }, .6); b.face(tl, tWo + .2, 'sad'); on(tl, blot, tWo + .3, .6);
    SHOW(tl, lD, tDi + .1); tl.to(blot, { attr: { r: 22 }, duration: .6 }, tDi + .2); SHOW(tl, lNe, tNe + .1);
    tl.to(big, { scale: 1.5, svgOrigin: '250 110', duration: 1.4, ease: 'sine.inOut' }, tPl);
    popIn(tl, q, tTh + .1); b.face(tl, tTh + .2, 'worry');
    fadeOut(tl, q, tGr - .1, .3); on(tl, beam, tGr, .8); tl.to(blot, { opacity: 0, duration: 1.2 }, tGr + .4); b.pose(tl, tGr + .4, 'relax', .6); b.to(tl, tGr + .4, .6, { head: -14 }); b.face(tl, tGr + .6, 'content'); SHOW(tl, lG, tGr + .2);
  };

  // ════════ 第四句 ════════
  // ── 天地复载：镜头拉远（一个人一下子缩小）；天在上面盖着（一条弧和几颗星），地在下面托着（地面的弧）；很多人都在天地中间；
  //    可就连装着我们的天地，能装下你吗？——天外还有一大片光，比天地大得多
  A.heavens4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s), CX = 500, GY = 330;
    const t0 = AT(s.at), tWh = OPT(AT, s, 'what', t0 + 2.6), tSk = OPT(AT, s, 'sky', tWh + 3.7), tEa = OPT(AT, s, 'earth', tSk + 2.2), tAl = OPT(AT, s, 'all', tEa + 2.2), tYo = OPT(AT, s, 'you', tAl + 3.2);
    const out = glow(svg, CX, 210, 520, { a: .5 });
    const zoom = mk('g', {}, svg); gsap.set(zoom, { scale: 3.4, svgOrigin: `${CX} ${GY}` });
    const me = person(zoom, { x: CX, y: GY, h: 70, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const sky = P(svg, `M150,${GY} Q150,40 ${CX},40 Q850,40 850,${GY}`, { c: COOL, w: 3, op: 0 }), stars = mk('g', { opacity: 0 }, svg);
    [[300, 110], [420, 76], [620, 84], [720, 140], [520, 120]].forEach(([x, y]) => mk('path', { d: `M${x},${y - 7} L${x + 2},${y - 2} L${x + 7},${y} L${x + 2},${y + 2} L${x},${y + 7} L${x - 2},${y + 2} L${x - 7},${y} L${x - 2},${y - 2} Z`, fill: '#dfe6ee' }, stars));
    const earth = mk('path', { d: `M110,${GY} Q${CX},${GY + 110} 890,${GY}`, fill: 'rgba(120,104,80,.25)', stroke: SAND, 'stroke-width': 3, opacity: 0 }, svg);
    const ppl = [300, 380, 600, 700].map((x, i) => { const p = person(svg, { x, y: GY + 8 + (i % 2) * 4, h: 60 + (i % 2) * 8, op: 0, f: i < 2 ? 1 : -1, dress: i === 2, kind: i === 3 ? 'child' : 'adult' }); p.face(tl, 0, 'content', .01); return p; });
    const lSk = L(svg, CX, 30, '天在上面盖着', COOL, 24), lEa = L(svg, CX, 408, '地在下面托着', SAND, 24), q = qm(svg, 900, 80, 70);
    me.show(tl, tE - .3); me.breathe(tl, tE, tYo + 6);
    tl.to(zoom, { scale: 1, svgOrigin: `${CX} ${GY}`, duration: 1.8, ease: 'power2.inOut' }, t0 + .2);
    me.face(tl, tWh + .1, 'look'); me.to(tl, tWh + .1, .5, { head: -16 });
    drawOn(tl, sky, tSk, 1.2); on(tl, stars, tSk + .6, .6); SHOW(tl, lSk, tSk + .2);
    on(tl, earth, tEa, .8); SHOW(tl, lEa, tEa + .2);
    ppl.forEach((p, i) => { p.show(tl, tAl + i * .15); p.breathe(tl, tAl, tYo + 6); });
    on(tl, out, tYo, 1.6); tl.to(sky, { opacity: .55, duration: 1 }, tYo + .3); popIn(tl, q, tYo + .8);
  };

  // ── 画和画家：画架上一幅山水（天地）一笔一笔画出来；这个比方里的画家指的是造天地的神，所以不画人，只画成一团光，光里一道细细的光线连到画上；
  //    画是被造的，光是造它的那一位；画能把造它的画进画框里吗？——画框里冒出一小团光，打个叉
  A.painter4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMa = OPT(AT, s, 'made', t0 + 3.4), tM2 = OPT(AT, s, 'made2', tMa + 1.4), tPa = OPT(AT, s, 'painter', tM2 + 5.2), tFr = OPT(AT, s, 'frame', tPa + 1.6);
    ground(svg, 120, 880, GY, { a: .32 });
    const lt = glow(svg, 290, 190, 110, { a: .9, rays: 12 });
    const beam = P(svg, `M352,196 Q430,140 498,${GY - 196}`, { c: 'rgba(255,236,190,.75)', w: 2.4, dash: '6 8', op: 0 });
    const easel = P(svg, `M520,${GY} L580,${GY - 250} L640,${GY} M580,${GY - 250} L580,${GY}`, { c: WOOD, w: 3, op: 0 });
    const fr = mk('g', { opacity: 0 }, svg); mk('rect', { x: 470, y: GY - 260, width: 220, height: 160, fill: 'rgba(242,227,194,.07)', stroke: '#d9b87c', 'stroke-width': 4 }, fr);
    const scape = mk('g', { opacity: 0 }, svg); P(scape, `M480,${GY - 120} L530,${GY - 180} L570,${GY - 140} L610,${GY - 200} L680,${GY - 120}`, { c: GREEN, w: 2.6 });
    mk('circle', { cx: 640, cy: GY - 225, r: 14, fill: 'rgba(255,226,160,.8)' }, scape); P(scape, `M482,${GY - 112} Q580,${GY - 130} 678,${GY - 112}`, { c: WATER, w: 2 });
    const mini = glow(svg, 560, GY - 168, 30, { a: .95 }), x1 = at_(X(svg, 560, GY - 140, 60), 560, GY - 160);
    const lM = L(svg, 580, GY - 286, '被造的', SOFT, 24), lP = L(svg, 290, 64, '造它的', GOLD, 24);
    on(tl, lt, tE - .3, .8); tl.to(lt._rays, { rotation: 18, svgOrigin: '290 190', duration: 16, ease: 'none' }, tE); on(tl, [easel, fr], tE - .3, .6);
    on(tl, beam, tMa - .3, .5); drawOn(tl, scape, tMa + .2, 1.4); tl.to(beam, { opacity: .25, duration: .8 }, tMa + 1.8);
    SHOW(tl, lM, tM2 + .1); SHOW(tl, lP, tM2 + 1.4);
    on(tl, mini, tFr - .2, .5); popIn(tl, x1, tFr + .6);
  };

  // ── 所罗门献殿：建好的圣殿（柱子、门楣），光（云彩）充满了殿；所罗门站在殿前举起双手；天和天上的天（一层层的弧）；
  //    殿装不下、天地也装不下——光一直漫出去，漫过殿、漫过一层层的天
  A.solomon4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBu = OPT(AT, s, 'built', t0 + 3.5), tBe = OPT(AT, s, 'best', tBu + 1.8), tPr = OPT(AT, s, 'pray', tBe + 2), tHe = OPT(AT, s, 'heav', tPr + 5.6), tTe = OPT(AT, s, 'temple', tHe + 7.4), tSk = OPT(AT, s, 'sky', tTe + 1);
    ground(svg, 60, 940, GY, { a: .32 });
    const tp = mk('g', { opacity: 0 }, svg), TX = 320;
    mk('path', { d: `M${TX - 150},${GY - 170} L${TX},${GY - 230} L${TX + 150},${GY - 170} Z`, fill: 'rgba(217,184,124,.18)', stroke: '#d9b87c', 'stroke-width': 3, 'stroke-linejoin': 'round' }, tp);
    P(tp, `M${TX - 140},${GY - 160} L${TX + 140},${GY - 160} M${TX - 150},${GY} L${TX + 150},${GY}`, { c: '#d9b87c', w: 3 });
    [-110, -60, 60, 110].forEach(dx => mk('rect', { x: TX + dx - 9, y: GY - 160, width: 18, height: 160, fill: 'rgba(217,184,124,.14)', stroke: '#d9b87c', 'stroke-width': 2.2 }, tp));
    mk('path', { d: `M${TX - 26},${GY} L${TX - 26},${GY - 96} L${TX + 26},${GY - 96} L${TX + 26},${GY} Z`, fill: 'rgba(8,8,10,.7)', stroke: '#d9b87c', 'stroke-width': 2 }, tp);
    const glory = glow(svg, TX, GY - 110, 120, { a: .8 });
    const so = person(svg, { x: 590, y: GY, h: 200, op: 0, beard: true, f: -1 }); so.face(tl, 0, 'neutral', .01); crown(so.headG, 0, -so.HR * .8, .7, { op: 1 });
    const arcs3 = [0, 1, 2].map(i => P(svg, `M${80 - i * 20},${GY - 40} Q${500},${-40 - i * 70} ${920 + i * 20},${GY - 40}`, { c: COOL, w: 2.4 - i * .5, dash: i ? '6 8' : '', op: 0 }));
    const flood = glow(svg, 500, 170, 560, { a: .45 });
    const lBe = L(svg, TX, 46, '当时最好的殿', GOLD, 24), lT = L(svg, TX, 412, '殿装不下', GOLD, 24), lS = L(svg, 780, 70, '天地也装不下', COOL, 24);
    so.show(tl, tE - .3); so.breathe(tl, tE, tSk + 6); tl.to(tp, { opacity: .5, duration: .6 }, tE - .4);
    on(tl, tp, tBu, .8); on(tl, glory, tBu + .6, 1.2); SHOW(tl, lBe, tBe + .2);
    fadeOut(tl, lBe, tPr - .3, .4); so.pose(tl, tPr, 'up', .8); so.face(tl, tPr + .2, 'content');
    arcs3.forEach((a, i) => on(tl, a, tHe + i * .5, .8));
    tl.to(glory, { scale: 1.8, svgOrigin: `${TX} ${GY - 110}`, duration: 1.2, ease: 'sine.out' }, tTe); SHOW(tl, lT, tTe + .1);
    on(tl, flood, tSk, 1.6); SHOW(tl, lS, tSk + .2); so.to(tl, tSk + .2, .5, { head: -26 });
  };

  // ════════ 第五句 ════════
  // ── 我第一遍没看懂：坐在桌前读书，抓头；在笔记本上打了个问号；想的泡泡：是神装着万物（大圈装小点），怎么成了万物装着神（小圈里一团光）？
  //    后来想明白了（亮一下）：卡就卡在“容纳”两个字上
  A.notes4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNo = OPT(AT, s, 'note', t0 + 13.1), tRe = OPT(AT, s, 'rev', tNo + 3.4), tA = OPT(AT, s, 'a', tRe + 3.6), tB = OPT(AT, s, 'b', tA + 1.7),
      tGo = OPT(AT, s, 'got', tB + 2.6), tSt = OPT(AT, s, 'stuck', tGo + 1.4);
    ground(svg, 100, 900, GY, { a: .32 });
    const me = person(svg, { x: 260, y: GY, h: 196, op: 0 }); me.pose(tl, 0, 'sit', .01, READ); me.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, me, 260, GY, 1); hide(ch); const top = GY - me.SH - 26, dk = desk(svg, 300, 470, top, GY); hide(dk);
    const bk = openBookG(svg, 346, top - 12, .7), pad = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: 400, y: top - 14, width: 50, height: 12, rx: 2, fill: 'rgba(242,227,194,.2)', stroke: LIGHT, 'stroke-width': 1.8 }, pad);
    const qn = qm(svg, 426, top - 24, 40);
    const th = bubble(svg, 660, 150, 380, 190, 330, 190, { kind: 'think', c: SOFT });
    const A1 = mk('g', { opacity: 0 }, th.inner); glow(A1, 570, 150, 64, { a: .7, op: 1 }); [[548, 140], [586, 132], [566, 170], [596, 166]].forEach(([x, y]) => mk('circle', { cx: x, cy: y, r: 6, fill: SOFT }, A1));
    const B1 = mk('g', { opacity: 0 }, th.inner); mk('circle', { cx: 750, cy: 150, r: 30, fill: 'none', stroke: SOFT, 'stroke-width': 2.4 }, B1); glow(B1, 750, 150, 60, { a: .85, op: 1 });
    const lA = L(svg, 570, 232, '神装着万物', GOLD, 22), lB = L(svg, 750, 232, '万物装着神？', SOFT, 22), lSt = L(svg, 660, 60, '“容纳”', GOLD, 34);
    on(tl, [ch, dk, bk, pad], tE - .4, .5); me.show(tl, tE - .3); me.breathe(tl, tE, tSt + 6);
    me.face(tl, t0 + .6, 'worry'); me.pose(tl, t0 + 1, { a1: 150, e1: 120, head: 10 }, .5); me.shakeBody(tl, t0 + 1.4, 1.2, .4); me.pose(tl, t0 + 3, READ, .5);
    // 读到“离了你都不能存在”：手指着书一行一行看、点头；再抬头想“那是不是可以说……”
    me.pose(tl, t0 + 4.4, { a1: 62, e1: 28, head: 20 }, .5); me.nod(tl, t0 + 5.2, 2); me.pose(tl, t0 + 8.4, READ, .5);
    me.to(tl, t0 + 9.4, .6, { head: -8 }); me.face(tl, t0 + 9.6, 'look'); me.to(tl, t0 + 12.2, .5, { head: 16 }); me.face(tl, t0 + 12.2, 'worry');
    me.pose(tl, tNo, { a1: 70, e1: 40, head: 22 }, .4); popIn(tl, qn, tNo + .4);
    POP(tl, th, tRe + .1); me.to(tl, tRe + .1, .5, { head: -8 }); me.face(tl, tRe + .2, 'look');
    on(tl, A1, tA, .6); SHOW(tl, lA, tA + .1); on(tl, B1, tB, .6); SHOW(tl, lB, tB + .1);
    me.face(tl, tGo, 'happy'); sparkle(tl, svg, 290, 150, tGo + .2, { r: 22 });
    UNPOP(tl, th, tSt - .3); fadeOut(tl, [lA, lB], tSt - .3, .4); SHOW(tl, lSt, tSt + .3);
  };

  // ── 容器：一只杯子，水倒进去（杯子里容纳水）；一间屋子，几个人走进去（房间里容纳人）；容器在外面（轮廓亮一下），东西在里头（里面亮一下）；
  //    可这半句说的不是容器（两个都打叉）：每样东西里面都有你（一个人，里外都是光）
  A.vessel4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCu = OPT(AT, s, 'cup', t0 + 3.5), tRo = OPT(AT, s, 'room', tCu + 2), tOu = OPT(AT, s, 'out', tRo + 1.9), tIn = OPT(AT, s, 'in', tOu + 1.2), tNo = OPT(AT, s, 'not', tIn + 5.4), tHa = OPT(AT, s, 'has', tNo + 2.6);
    ground(svg, 80, 920, GY, { a: .32 });
    const cupO = P(svg, `M150,${GY - 150} L164,${GY} L256,${GY} L270,${GY - 150}`, { c: COOL, w: 3, op: 0 });
    const water = mk('path', { d: `M156,${GY - 70} L166,${GY - 3} L254,${GY - 3} L264,${GY - 70} Z`, fill: rgba(WATER, .4), opacity: 0 }, svg); gsap.set(water, { scaleY: 0, svgOrigin: `210 ${GY}` });
    const pour = P(svg, `M236,40 Q226,120 214,${GY - 80}`, { c: WATER, w: 4, op: 0 });
    const room = roomG(svg, 470, GY, 230, 170, { bed: false });
    const ppl = [420, 470, 520].map((x, i) => { const p = person(svg, { x: x + 300, y: GY, h: 90, op: 0, dress: i === 1, f: -1 }); p.face(tl, 0, 'smile', .01); return p; });
    const lC = L(svg, 210, 410, '杯子里容纳水', COOL, 22), lR = L(svg, 470, 410, '房间里容纳人', SAND, 22), lO = L(svg, 340, 70, '容器在外面', SOFT, 24), lI = L(svg, 340, 106, '东西在里头', SOFT, 24);
    const x1 = at_(X(svg, 210, GY - 160, 56), 210, GY - 180), x2 = at_(X(svg, 470, GY - 196, 56), 470, GY - 216);
    // “每样东西里面都有你”：右边一棵树、一个人、一块石头，各自里面亮着一点光，后面一大片柔光托着（神只画成光，不画成人）
    const tr = window.FIG22H.treeG(svg, 680, GY, 170).g, rk = window.FIG21H.rockG(svg, 905, GY, 110, 56).g, me = person(svg, { x: 795, y: GY, h: 150, op: 0 }); me.face(tl, 0, 'content', .01);
    const gl = [[680, GY - 118, 44], [795, GY - 94, 38], [905, GY - 26, 32]].map(([x, y, r]) => glow(svg, x, y, r, { a: .85 })), wide = glow(svg, 795, GY - 90, 220, { a: .3 });
    on(tl, [cupO, room], tE - .4, .6);
    on(tl, pour, tCu - .1, .3); tl.to(water, { scaleY: 1, svgOrigin: `210 ${GY}`, opacity: 1, duration: 1.2, ease: 'power1.out' }, tCu); tl.to(pour, { opacity: 0, duration: .4 }, tCu + 1.2); SHOW(tl, lC, tCu + .1);
    ppl.forEach((p, i) => { p.show(tl, tRo - .1 + i * .1, .4); p.walk(tl, tRo + i * .15, [420, 470, 520][i], 1.2); p.breathe(tl, tRo + 1.4, tHa + 6); }); SHOW(tl, lR, tRo + .2);
    tl.to([cupO, room], { opacity: .5, duration: .25, yoyo: true, repeat: 3 }, tOu + .1); SHOW(tl, lO, tOu + .1);
    tl.to(water, { opacity: .5, duration: .25, yoyo: true, repeat: 3 }, tIn + .1); ppl.forEach(p => p.hop(tl, tIn + .1)); SHOW(tl, lI, tIn + .1);
    popIn(tl, x1, tNo + .1); popIn(tl, x2, tNo + .3); tl.to([cupO, water, room, lO, lI, lC, lR], { opacity: .25, duration: .6 }, tNo + .6); ppl.forEach(p => p.fade(tl, tNo + .6, .25, .6));
    on(tl, tr, tHa - .5, .6); me.show(tl, tHa - .4, .6); on(tl, rk, tHa - .3, .6); me.breathe(tl, tHa, tHa + 8);
    gl.forEach((g, i) => on(tl, g, tHa + .3 + i * .45, .8)); on(tl, wide, tHa + 2, 1.4);
  };

  // ── 作曲家和曲子（火柴人版）：作曲家拿着笔，五线谱上一个一个音符冒出来，每个音符都牵着一根金线连到他头上（每个音符里都有作曲家的心思）；
  //    一道光从头扫到尾（整首曲子从头到尾都带着他的构思）；可作曲家没有被装进曲子里（一个框、一支箭头、一个叉）；
  //    曲子演完了，作曲家还在；他脑子里还有好多曲子（一串串小音符往上飘）；没有作曲家（他淡下去），这首曲子一个音也不会有（音符全没了）
  A.composer4 = function ({ tl, el, AT, s }) {
    // 作曲家在这个比方里指神，所以只画成光：光里牵出一根根金线连到每个音符上（“每个音符里都有他的心思”）
    const { svg } = base(el, 440), tE = tEnter(AT, s), X0 = 340, X1 = 960, Y0 = 150, G = 30, LX = 175, LY = 215;
    const t0 = AT(s.at), tNo = OPT(AT, s, 'notes', t0 + 2.6), tSw = OPT(AT, s, 'sweep', tNo + 3.7), tNi = OPT(AT, s, 'notin', tSw + 8.9), tSt = OPT(AT, s, 'still', tNi + 4.6),
      tMo = OPT(AT, s, 'more', tSt + 2.9), tNn = OPT(AT, s, 'none', tMo + 5.4), tEm = OPT(AT, s, 'empty', tNn + 1.6);
    const lt = glow(svg, LX, LY, 105, { a: .9, rays: 12 });
    const staff = mk('g', { opacity: 0 }, svg); [0, 1, 2, 3, 4].forEach(i => P(staff, `M${X0},${Y0 + i * G} L${X1},${Y0 + i * G}`, { c: 'rgba(242,227,194,.55)', w: 1.8 }));
    const lTi = L(svg, 650, 64, '一首交响乐', GOLD, 30), lNa = L(svg, LX, 82, '作曲家的心思', GOLD, 22);
    const mel = [2, 4, 3, 5, 4, 6, 5, 3, 4, 2, 3, 1];
    const notes = mel.map((q, i) => { const x = X0 + 46 + i * ((X1 - X0 - 92) / (mel.length - 1)), y = Y0 + 4 * G - q * G / 2, up = q < 4, g = mk('g', { opacity: 0 }, svg);
      mk('ellipse', { cx: x, cy: y, rx: 13, ry: 9, transform: `rotate(-22 ${x} ${y})`, fill: LIGHT }, g);
      P(g, up ? `M${x + 12},${y - 3} L${x + 12},${y - 66}` : `M${x - 12},${y + 3} L${x - 12},${y + 66}`, { c: LIGHT, w: 2.6 }); return { g, x, y }; });
    const threads = notes.map(({ x, y }, i) => P(svg, `M${LX + 22},${LY - 26} C${290 + i * 18},${40 - (i % 3) * 10} ${x - 50},${y - 110} ${x},${y - 12}`, { c: 'rgba(243,211,140,.55)', w: 1.3, op: 0 }));
    const sweep = mk('rect', { x: X0 - 80, y: Y0 - 70, width: 80, height: 4 * G + 140, fill: 'rgba(255,241,198,.32)', opacity: 0 }, svg);
    const frame = P(svg, `M${X0 - 24},${Y0 - 80} L${X1 + 16},${Y0 - 80} L${X1 + 16},${Y0 + 4 * G + 90} L${X0 - 24},${Y0 + 4 * G + 90} Z`, { c: 'rgba(242,227,194,.7)', w: 2.4, op: 0 });
    const arr = arrowP(svg, 250, 300, 330, 262, { c: LIGHT, w: 2.6 }), no = at_(X(svg, 292, 306, 54), 292, 288); hide(arr);
    on(tl, lt, tE - .3, .9); tl.to(lt._rays, { rotation: 24, svgOrigin: `${LX} ${LY}`, duration: 30, ease: 'none' }, tE); on(tl, staff, tE - .3, .6); SHOW(tl, lTi, t0 + .3);
    SHOW(tl, lNa, OPT(AT, s, 'name', tNo + 1.8) + .1);
    notes.forEach((n, i) => { tl.fromTo(n.g, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out', immediateRender: false }, tNo + .3 + i * .18); tl.to(threads[i], { opacity: 1, duration: .6 }, tNo + .5 + i * .18);
      tl.fromTo(lt._disc, { scale: 1, svgOrigin: `${LX} ${LY}` }, { scale: 1.08, svgOrigin: `${LX} ${LY}`, duration: .09, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, tNo + .3 + i * .18); });
    tl.set(sweep, { opacity: 1 }, tSw); tl.fromTo(sweep, { x: 0 }, { x: X1 - X0 + 100, duration: 2.6, ease: 'none', immediateRender: false }, tSw); tl.set(sweep, { opacity: 0 }, tSw + 2.6);
    notes.forEach(n => { const t = tSw + (n.x - X0 + 80) / (X1 - X0 + 100) * 2.6; tl.to(n.g, { scale: 1.25, svgOrigin: `${n.x} ${n.y}`, duration: .18, ease: 'power2.out' }, t); tl.to(n.g, { scale: 1, svgOrigin: `${n.x} ${n.y}`, duration: .35 }, t + .18); });
    fadeOut(tl, lNa, tNi - .3, .4); on(tl, frame, tNi, .7); drawOn(tl, arr, tNi + .6, .5); popIn(tl, no, tNi + 1.2);
    tl.to(notes.map(n => n.g), { opacity: .22, duration: .8, stagger: .04 }, tSt); tl.to(threads, { opacity: 0, duration: .8 }, tSt); fadeOut(tl, [frame, arr, no], tSt, .6);
    tl.to(lt, { opacity: 1, duration: .8 }, tSt + .3); tl.to(lt._disc, { scale: 1.18, svgOrigin: `${LX} ${LY}`, duration: 1.4, ease: 'sine.out' }, tSt + .3);
    for (let i = 0; i < 16; i++) { const g = mk('g', { opacity: 0 }, svg), x = LX - 30 + (i * 37) % 60, y = LY - 20, dx = ((i * 53) % 240) - 120, dy = -(40 + (i * 29) % 80);
      mk('ellipse', { cx: x, cy: y, rx: 7.5, ry: 5.2, transform: `rotate(-22 ${x} ${y})`, fill: GOLD }, g); P(g, `M${x + 6.5},${y - 2} L${x + 6.5},${y - 30}`, { c: GOLD, w: 1.8 });
      const d = tMo + .2 + i * .16; tl.fromTo(g, { opacity: 0, x: 0, y: 0 }, { opacity: .95, x: dx * .4, y: dy * .4, duration: .6, ease: 'power1.out', immediateRender: false }, d); tl.to(g, { x: dx, y: dy, opacity: 0, duration: 1.8, ease: 'power1.in' }, d + .6); }
    // “如果没有作曲家”是假设：光淡下去，音符跟着一个一个没了
    tl.to(lt, { opacity: .12, duration: 1 }, tNn); tl.to(lt._disc, { scale: .8, svgOrigin: `${LX} ${LY}`, duration: 1 }, tNn);
    tl.to(notes.map(n => n.g), { opacity: 0, duration: .6, stagger: .05 }, tEm); tl.to([staff, lTi], { opacity: .14, duration: 1 }, tEm + .2);
  };

  // ════════ 第六句 ════════
  // ── 保罗在雅典：亚略巴古的一块大石头，后面几根柱子；保罗站在石头上讲，几个哲学家（有的抱着胳膊）听；
  //    “我们生活、动作、存留都在乎他”——一大片柔光把所有人都包在里面
  A.athens4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLi = OPT(AT, s, 'live', t0 + 4.1);
    ground(svg, 60, 940, GY, { a: .32 });
    const cols = mk('g', { opacity: 0 }, svg); P(cols, `M560,${GY - 210} L900,${GY - 210} M570,${GY - 226} L890,${GY - 226} M600,${GY - 210} L600,${GY - 40} M680,${GY - 210} L680,${GY - 40} M760,${GY - 210} L760,${GY - 40} M840,${GY - 210} L840,${GY - 40}`, { c: 'rgba(217,201,168,.5)', w: 2.6 });
    const rock = mk('path', { d: `M120,${GY} Q150,${GY - 70} 230,${GY - 76} Q310,${GY - 80} 340,${GY} Z`, fill: 'rgba(154,163,166,.22)', stroke: STONE, 'stroke-width': 2.6, opacity: 0 }, svg);
    const pa = person(svg, { x: 240, y: GY - 76, h: 190, op: 0, beard: true }); pa.face(tl, 0, 'neutral', .01);
    const ph = [460, 560, 670, 790].map((x, i) => { const p = person(svg, { x, y: GY, h: 176 - (i % 2) * 10, op: 0, beard: i !== 2, f: -1 }); p.face(tl, 0, 'neutral', .01); if (i % 2) p.pose(tl, 0, 'cross', .01); return p; });
    const all = glow(svg, 500, 230, 470, { a: .45 }), lP = L(svg, 240, 70, '保罗在雅典', LIGHT, 24), lH = L(svg, 620, 120, '一群哲学家', SOFT, 22);
    on(tl, [cols, rock], tE - .4, .6); pa.show(tl, tE - .3); ph.forEach((p, i) => { p.show(tl, tE - .2 + i * .1); p.breathe(tl, tE, tLi + 6); }); pa.breathe(tl, tE, tLi + 6);
    SHOW(tl, lP, t0 + .3); SHOW(tl, lH, OPT(AT, s, 'phil', t0 + 2) + .1); pa.pose(tl, t0 + .4, 'point', .5); pa.talk(tl, t0 + .5, 3.4); pa.gesture(tl, t0 + .5, 3, .6);
    fadeOut(tl, [lP, lH], tLi + 1.6, .5); on(tl, all, tLi, 1.4); pa.pose(tl, tLi + .2, 'open', .6); ph.forEach((p, i) => { p.to(tl, tLi + .4 + i * .1, .5, { head: -12 }); p.face(tl, tLi + .5 + i * .1, 'look'); });
  };

  // ── 钟表匠的想法（不画钟表匠这个人：这个“神”只画成一团光）：一座大钟，钟面里一个小地球；光在钟旁边，把世界造好、上好发条（钥匙转几圈）；
  //    然后光走远了，撒手不管，钟自己在那转；奥古斯丁说不是这样的（远处那团光打个叉）；这一秒你坐在这儿听——底下一团光正托着你
  A.watch4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s), CX = 330, CY = 200, R = 130;
    const t0 = AT(s.at), tMa = OPT(AT, s, 'maker', t0 + 9.6), tMk = OPT(AT, s, 'make', tMa + 1.1), tWi = OPT(AT, s, 'wind', tMk + 1.3), tLe = OPT(AT, s, 'leave', tWi + 1.1),
      tSp = OPT(AT, s, 'spin', tLe + 1.8), tNo = OPT(AT, s, 'no', tSp + 2.8), tNw = OPT(AT, s, 'now', tNo + 1.9), tHo = OPT(AT, s, 'hold', tNw + 3.1);
    ground(svg, 60, 940, GY, { a: .32 });
    const ck = mk('g', { opacity: 0 }, svg); mk('circle', { cx: CX, cy: CY, r: R, fill: 'rgba(24,22,20,.6)', stroke: '#d9b87c', 'stroke-width': 4 }, ck);
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; P(ck, `M${n1(CX + (R - 14) * Math.cos(a))},${n1(CY + (R - 14) * Math.sin(a))} L${n1(CX + (R - 4) * Math.cos(a))},${n1(CY + (R - 4) * Math.sin(a))}`, { c: '#d9b87c', w: 2.4 }); }
    P(ck, `M${CX},${CY + R} L${CX - 40},${GY} M${CX},${CY + R} L${CX + 40},${GY}`, { c: WOOD, w: 3 });
    const globe = mk('g', { opacity: 0 }, svg); mk('circle', { cx: CX, cy: CY, r: 46, fill: 'rgba(110,150,200,.25)', stroke: COOL, 'stroke-width': 2.4 }, globe);
    P(globe, `M${CX - 30},${CY - 12} q16,-14 30,-4 q10,14 26,6 M${CX - 26},${CY + 20} q12,6 22,-2`, { c: GREEN, w: 2.2 });
    const hm = P(svg, `M${CX},${CY} L${CX},${CY - 92}`, { c: LIGHT, w: 4, op: 0 }), hh = P(svg, `M${CX},${CY} L${CX + 60},${CY}`, { c: LIGHT, w: 5, op: 0 });
    const key = mk('g', { opacity: 0 }, svg); P(key, `M${CX + R},${CY} L${CX + R + 30},${CY} M${CX + R + 30},${CY - 16} L${CX + R + 30},${CY + 16}`, { c: GOLD, w: 4 });
    const lt = glow(svg, CX + R + 70, CY - 40, 46, { a: .9, rays: 10 }), xx = at_(X(svg, 640, 236, 54), 640, 218);
    const lM = L(svg, 600, 70, '钟表匠', SOFT, 26), lL = L(svg, 640, 230, '撒手不管', SOFT, 24), lS = L(svg, CX, 410, '世界自己在那转', COOL, 22);
    const me = person(svg, { x: 680, y: GY, h: 160, op: 0 }); me.pose(tl, 0, 'sit', .01, SIT); me.face(tl, 0, 'content', .01); const ch = chair(svg, me, 680, GY, 1); hide(ch);
    const hold = glow(svg, 690, GY - 40, 130, { a: .6 }), lH = L(svg, 690, 150, '这一秒，神正托着你', GOLD, 26);
    on(tl, ck, tE - .4, .7); tl.to(lt, { opacity: .6, duration: .8 }, tE - .2);
    SHOW(tl, lM, tMa + .1); tl.to(lt, { opacity: 1, duration: .5 }, tMa); on(tl, globe, tMk, .8); on(tl, [hm, hh], tMk + .2, .5);
    on(tl, key, tWi - .2, .3); tl.to(key, { rotation: 360 * 3, svgOrigin: `${CX + R + 30} ${CY}`, duration: 1.4, ease: 'power1.inOut' }, tWi);
    tl.to(lt, { x: 880 - (CX + R + 70), y: 74 - (CY - 40), scale: .55, duration: 1.6, ease: 'power2.in' }, tLe); SHOW(tl, lL, tLe + .3); fadeOut(tl, lM, tLe, .4);
    tl.to(hm, { rotation: 360 * 4, svgOrigin: `${CX} ${CY}`, duration: Math.max(4, tNo - tSp + 1.5), ease: 'none' }, tSp); tl.to(hh, { rotation: 120, svgOrigin: `${CX} ${CY}`, duration: Math.max(4, tNo - tSp + 1.5), ease: 'none' }, tSp); SHOW(tl, lS, tSp + .1);
    // 打叉的是“撒手不管”这个想法（叉在字上，不在光上）；光又回来了，再移到听讲的人身上，化成托着他的光
    popIn(tl, xx, tNo + .2); tl.to(lt, { x: 0, y: 0, scale: 1, duration: 1.2, ease: 'power2.out' }, tNo + .4);
    tl.to([ck, globe, hm, hh, key, lS], { opacity: .3, duration: .8 }, tNw - .2); fadeOut(tl, [lL, xx], tNw - .2, .5); on(tl, ch, tNw - .1, .4); me.show(tl, tNw); me.breathe(tl, tNw, tHo + 8);
    tl.to(lt, { x: 690 - (CX + R + 70), y: 196 - (CY - 40), duration: 1, ease: 'power2.inOut' }, tHo - 1.1); tl.to(lt, { opacity: 0, duration: .8 }, tHo + .2);
    on(tl, hold, tHo, 1); SHOW(tl, lH, tHo + .3); tl.to(hold, { scale: 1.12, svgOrigin: `690 ${GY - 40}`, duration: .5, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tHo + 1);
  };

  // ── 活着当成默认值：天亮了，床上的人醒过来，伸个懒腰，起身就去忙（谁会觉得这要感谢？——一个问号）；
  //    奥古斯丁把它倒过来了：他跪在床边谢恩，一团光照着他；存在本身，每一秒都在发生的恩典（光一下一下地跳）
  A.wake4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s), TOP = GY - 70;
    const t0 = AT(s.at), tDi = OPT(AT, s, 'die', t0 + 3.4), tWa = OPT(AT, s, 'wake', tDi + 3.2), tTh = OPT(AT, s, 'thank', tWa + 2.1), tFl = OPT(AT, s, 'flip', tTh + 3.2),
      tEx = OPT(AT, s, 'exist', tFl + 2.2), tGr = OPT(AT, s, 'grace', tEx + 3);
    ground(svg, 60, 940, GY, { a: .32 });
    const win = mk('g', { opacity: 0 }, svg); mk('rect', { x: 120, y: 90, width: 150, height: 120, rx: 4, fill: 'rgba(16,20,36,.75)', stroke: WOOD, 'stroke-width': 2.6 }, win); P(win, 'M195,90 L195,210 M120,150 L270,150', { c: WOOD, w: 2 });
    const sun = mk('circle', { cx: 230, cy: 200, r: 18, fill: '#ffe2a0', opacity: 0 }, svg), skyW = mk('rect', { x: 122, y: 92, width: 146, height: 116, fill: 'rgba(255,214,150,.3)', opacity: 0 }, svg);
    const bed = bedG(svg, 380, 660, TOP, GY), me = person(svg, { x: 512, y: TOP - 6, h: 150, op: 0 }); me.pose(tl, 0, 'lie', .01); me.face(tl, 0, 'sleep', .01);
    const l1 = L(svg, 520, 80, '活着：默认值', SOFT, 24), l2 = L(svg, 520, 120, '死：意外', SOFT, 24), q = qm(svg, 780, 150, 64);
    const lt = glow(svg, 700, 150, 150, { a: .6, rays: 10 }), l3 = L(svg, 520, 60, '每一秒都在发生的恩典', GOLD, 26);
    on(tl, [win, bed], tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tGr + 6);
    SHOW(tl, l1, t0 + 1.4); SHOW(tl, l2, tDi + .2);
    fadeOut(tl, [l1, l2], tWa - .3, .4); on(tl, skyW, tWa, 1); tl.fromTo(sun, { opacity: 0, y: 0 }, { opacity: 1, y: -70, duration: 1.6, ease: 'sine.out', immediateRender: false }, tWa);
    me.face(tl, tWa + .5, 'yawn'); me.pose(tl, tWa + .8, 'stand', .8); me.to(tl, tWa + .8, .8, { x: 700, y: GY }); me.pose(tl, tWa + 1.7, 'up', .4); me.pose(tl, tWa + 2.2, 'relax', .4); me.face(tl, tWa + 2.2, 'neutral');
    me.walk(tl, tTh - .2, 780, .8); popIn(tl, q, tTh + .3);
    fadeOut(tl, q, tFl - .2, .3); me.walk(tl, tFl, 700, .7); me.pose(tl, tFl + .7, 'kneelPray', .7); me.face(tl, tFl + .9, 'content'); on(tl, lt, tFl + .8, 1);
    for (let i = 0; i < 6; i++) tl.to(lt, { scale: 1.12, svgOrigin: '700 150', duration: .3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, tEx + i);
    SHOW(tl, l3, tGr + .1);
  };

  // ── 托住（光的版本）：一个方框是世界；神不在框外远远地看着（框外一点光，打叉）；光从上面整片照进来，在底下托着：宇宙、地球、每一个人；
  //    光一收回去，它们就往下掉、淡掉——什么都不剩
  A.uphold4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), tE = tEnter(AT, s), X0 = 250, X1 = 750, Y0 = 24, Y1 = 410;
    const t0 = AT(s.at), tFa = OPT(AT, s, 'far', t0 + 2.8), tHa = OPT(AT, s, 'hand', tFa + 2.1), tI1 = OPT(AT, s, 'i1', tHa + 1.2), tI2 = OPT(AT, s, 'i2', tI1 + 1.2), tI3 = OPT(AT, s, 'i3', tI2 + 1),
      tAw = OPT(AT, s, 'away', tI3 + 1.8), tNo = OPT(AT, s, 'none', tAw + 1.4);
    const box = P(svg, `M${X0},${Y0} L${X1},${Y0} L${X1},${Y1} L${X0},${Y1} Z`, { c: 'rgba(242,227,194,.75)', w: 2.8, op: 0 }), lB = L(svg, X0 + 50, Y0 + 40, '世界', SOFT, 26);
    const far = glow(svg, 880, 90, 30, { a: .9, rays: 8 }), xx = at_(X(svg, 880, 108, 50), 880, 90);
    const pour = mk('path', { d: `M${X0 + 40},${Y0} L${X1 - 40},${Y0} L${X1 - 10},${Y1} L${X0 + 10},${Y1} Z`, fill: 'rgba(255,236,190,.12)', opacity: 0 }, svg);
    const bed = glow(svg, 500, 330, 250, { a: .7 }), cush = mk('ellipse', { cx: 500, cy: 330, rx: 210, ry: 34, fill: 'rgba(255,230,170,.35)', stroke: 'rgba(255,236,190,.8)', 'stroke-width': 2, opacity: 0 }, svg);
    const gal = mk('g', { opacity: 0 }, svg); for (let i = 0; i < 18; i++) { const a = i * .7, r = 6 + i * 2.4; mk('circle', { cx: n1(380 + r * Math.cos(a)), cy: n1(250 + r * Math.sin(a) * .6), r: 2.6, fill: '#dfe6ee' }, gal); }
    const earth = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 500, cy: 230, r: 40, fill: 'rgba(110,150,200,.3)', stroke: COOL, 'stroke-width': 2.4 }, earth); P(earth, 'M474,220 q14,-12 26,-3 q9,12 22,5 M478,246 q10,5 20,-2', { c: GREEN, w: 2 });
    const ppl = [590, 625, 660].map((x, i) => { const p = person(svg, { x, y: 300, h: 64 - i * 4, op: 0, dress: i === 1, kind: i === 2 ? 'child' : 'adult' }); p.face(tl, 0, 'content', .01); return p; });
    const lab3 = [['宇宙', 380, 180], ['地球', 500, 170], ['每一个人', 625, 210]].map(([w, x, y]) => L(svg, x, y, w, LIGHT, 24));
    on(tl, box, tE - .3, .8); SHOW(tl, lB, t0 + .4);
    on(tl, far, tFa, .6); popIn(tl, xx, tFa + .9);
    fadeOut(tl, [far, xx], tHa, .5); tl.fromTo(pour, { opacity: 0, scaleY: .2, svgOrigin: `500 ${Y0}` }, { opacity: 1, scaleY: 1, svgOrigin: `500 ${Y0}`, duration: 1.2, ease: 'power2.out', immediateRender: false }, tHa); on(tl, bed, tHa + .6, 1); on(tl, cush, tHa + .8, .8);
    [[gal, tI1], [earth, tI2]].forEach(([g, t]) => tl.fromTo(g, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: .8, ease: 'power2.out', immediateRender: false }, t));
    ppl.forEach((p, i) => { p.show(tl, tI3 + i * .12, .6, { y: -20 }); p.breathe(tl, tI3, tNo + 2); }); [tI1, tI2, tI3].forEach((t, i) => SHOW(tl, lab3[i], t + .2));
    tl.to([pour, cush], { opacity: 0, duration: .8 }, tAw); tl.to(bed, { opacity: 0, duration: 1 }, tAw + .1);
    [gal, earth].forEach((g, i) => tl.to(g, { y: 90 + i * 10, opacity: .3, duration: 1.1, ease: 'power2.in' }, tAw + .3 + i * .08));
    ppl.forEach((p, i) => { tl.to(p.outer, { y: 90, duration: 1.1, ease: 'power2.in' }, tAw + .45 + i * .06); p.fade(tl, tAw + .45, .3, 1.1); });
    tl.to([gal, earth, ...lab3], { opacity: 0, duration: .7 }, tNo); ppl.forEach(p => p.fade(tl, tNo, 0, .7)); tl.to([box, lB], { opacity: .25, duration: 1 }, tNo + .2);
  };

  // ════════ 第七句 ════════
  // ── 诗篇 139：一个人想躲开——往上升到天上（左上的云里），那里有光；往下到阴间躺下（右下一个黑坑），那里也有光
  A.ps139_4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), tE = tEnter(AT, s), GY = 300;
    const t0 = AT(s.at), tUp = OPT(AT, s, 'up', t0 + 5.5), tT1 = OPT(AT, s, 'there1', tUp + 1.9), tDn = OPT(AT, s, 'down', tT1 + 1), tT2 = OPT(AT, s, 'there2', tDn + 2.1);
    ground(svg, 360, 640, GY, { a: .3 });
    const cl = cloudG(svg, 200, 96, 1.4, 'rgba(201,214,234,.3)'), pit = mk('path', { d: 'M680,330 Q690,392 800,394 Q910,392 920,330 Z', fill: 'rgba(0,0,0,.65)', stroke: '#5c5650', 'stroke-width': 2.4, opacity: 0 }, svg);
    const me = person(svg, { x: 500, y: GY, h: 150, op: 0 }); me.face(tl, 0, 'worry', .01);
    const g1 = glow(svg, 200, 80, 90, { a: .85, rays: 10 }), g2 = glow(svg, 800, 352, 80, { a: .8 });
    const l1 = L(svg, 200, 190, '你在那里', GOLD, 24), l2 = L(svg, 800, 300, '你也在那里', GOLD, 24), lU = L(svg, 340, 60, '升到天上', COOL, 22), lD = L(svg, 640, 396, '在阴间下榻', SOFT, 22);
    on(tl, [cl, pit], tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tT2 + 6);
    // “我往哪里去躲避……我往哪里逃”：左看看、右看看，没处可躲
    me.face(tl, t0 + .8, 'worry'); me.turn(tl, t0 + 1.2, -1); me.turn(tl, t0 + 3.4, 1); me.to(tl, t0 + 3.8, .5, { head: -10 });
    me.turn(tl, t0 + .4, -1); me.shakeBody(tl, t0 + .6, 1.2, .4);
    me.pose(tl, tUp, 'reachUp', .4); me.to(tl, tUp + .2, 1.4, { x: 220, y: 128 }, 'power2.inOut'); SHOW(tl, lU, tUp + .2); on(tl, g1, tT1, .8); SHOW(tl, l1, tT1 + .2); me.face(tl, tT1 + .3, 'wow');
    me.turn(tl, tDn, 1); me.pose(tl, tDn, 'relax', .3); me.to(tl, tDn + .1, 1.4, { x: 790, y: 380 }, 'power2.inOut'); me.pose(tl, tDn + 1.4, 'lie', .5); SHOW(tl, lD, tDn + .3);
    on(tl, g2, tT2, .8); SHOW(tl, l2, tT2 + .2); me.face(tl, tT2 + .3, 'wow');
  };

  // ── 约拿：约拿上了船，往他施逃（船往右开）；被扔进海里，一条大鱼把他吞了——鱼肚子里也有光；
  //    一个跑了很多年的人，现在特别想回家（远处一间亮着窗的家）：这句话是个安慰——跑得再远，也在一大片光里
  A.jonah4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s), SY = 250;
    const t0 = AT(s.at), tFl = OPT(AT, s, 'flee', t0 + 3), tFi = OPT(AT, s, 'fish', tFl + 4), tTh = OPT(AT, s, 'there', tFi + 3.3), tMa = OPT(AT, s, 'many', tTh + 1.8),
      tHo = OPT(AT, s, 'home', tMa + 3.2), tCo = OPT(AT, s, 'comfort', tHo + 2.5), tFa = OPT(AT, s, 'far', tCo + 1.9);
    const sea = seaG(svg, 60, 940, SY, 4, SEA), sh = shipG(svg, 300, SY - 4, 1.3, 0), jo = person(svg, { x: 300, y: SY - 22, h: 70, op: 0, beard: true }); jo.face(tl, 0, 'worry', .01);
    const fish = fishG(svg, 640, 340, 4.4, COOL), inL = glow(svg, 600, 340, 50, { a: .9 }), lT = L(svg, 300, 90, '逃往他施', COOL, 24), lF = L(svg, 640, 412, '鱼肚子里', COOL, 22), lG = L(svg, 600, 280, '神也在那里', GOLD, 24);
    const sc2 = mk('g', { opacity: 0 }, svg); ground(sc2, 60, 940, 380, { a: .32, op: 1 });
    const road = P(sc2, 'M200,380 Q500,360 860,380', { c: 'rgba(217,201,168,.4)', w: 2, dash: '8 10' });
    const hm = window.FIG22H.homeG(svg, 150, 380, 1.3), tr = person(svg, { x: 760, y: 380, h: 170, op: 0, beard: true, f: 1 }); tr.face(tl, 0, 'tired', .01);
    const wide = glow(svg, 460, 230, 460, { a: .42 }), lH = L(svg, 760, 150, '特别想回家', SOFT, 24), lC = L(svg, 460, 80, '跑得再远，也没有跑出过祂的手掌心', GOLD, 26);
    on(tl, sea.g, tE - .4, .6); on(tl, sh, tE - .3, .5); jo.show(tl, tE - .3); bob(tl, sea.ws, tE, tMa + .5);
    SHOW(tl, lT, tFl + .1); tl.to(sh, { x: 240, duration: 3.2, ease: 'sine.inOut' }, tFl); jo.to(tl, tFl, 3.2, { x: 540 }, 'sine.inOut'); tl.to(sh, { rotation: 6, svgOrigin: `300 ${SY}`, duration: .5, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tFl + .6);
    jo.to(tl, tFi - .2, .9, { x: 600, y: 330 }, 'power2.in'); jo.pose(tl, tFi - .1, 'up', .3); on(tl, fish, tFi + .3, .5); tl.fromTo(fish, { x: 120 }, { x: 0, duration: 1, ease: 'power2.out', immediateRender: false }, tFi + .3);
    jo.fade(tl, tFi + .9, .35, .4); SHOW(tl, lF, tFi + .6); on(tl, inL, tTh, .8); SHOW(tl, lG, tTh + .2);
    fadeOut(tl, [sea.g, sh, fish, inL, lT, lF, lG], tMa - .2, .6); jo.fade(tl, tMa - .2, 0, .6);
    on(tl, sc2, tMa, .6); tr.show(tl, tMa + .1); tr.breathe(tl, tMa, tFa + 6); tr.walk(tl, tMa + .3, 620, 1.6); on(tl, hm, tMa + .5, .8);
    tr.turn(tl, tHo, -1); tr.face(tl, tHo + .2, 'sad'); SHOW(tl, lH, tHo + .2); hm.lit(tl, tHo + .4);
    fadeOut(tl, lH, tCo - .2, .3); on(tl, wide, tCo, 1.4); tr.face(tl, tCo + .4, 'content'); tr.walk(tl, tCo + .5, 420, 2.4); SHOW(tl, lC, tFa + .1);
  };

  // ════════ 第八句 ════════
  // ── 钉死：一块木板，钉上一张“不存在”，再钉一张“不存在”，第二张还加了“绝对”；一个修辞学教授抡着锤子——要把这个意思钉死
  A.nail4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTw = OPT(AT, s, 'twice', t0 + 2.2), tPr = OPT(AT, s, 'prof', tTw + 1.8), tNa = OPT(AT, s, 'nail', tPr + 5.4);
    ground(svg, 120, 880, GY, { a: .32 });
    const board = mk('rect', { x: 440, y: 70, width: 420, height: 230, rx: 6, fill: 'rgba(191,174,146,.16)', stroke: WOOD, 'stroke-width': 3, opacity: 0 }, svg);
    const card = (x, y, t, c = LIGHT) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - 80, y: y - 30, width: 160, height: 60, rx: 4, fill: 'rgba(242,227,194,.12)', stroke: c, 'stroke-width': 2 }, g);
      text(g, x, y + 10, t, { s: 28, c, font: 'LXGW WenKai', wt: 400 }); mk('circle', { cx: x, cy: y - 22, r: 4, fill: '#cfd6dc' }, g); g._o = `${x} ${y}`; return g; };
    const c1 = card(560, 130, '不存在'), c2 = card(740, 130, '不存在'), c3 = card(650, 236, '绝对', GOLD);
    const pr = person(svg, { x: 300, y: GY, h: 210, op: 0, beard: true }); pr.face(tl, 0, 'neutral', .01);
    const hm = held(mk('g', {}, pr.root)); P(hm, 'M0,0 L0,-46', { c: WOOD, w: 3.4 }); mk('rect', { x: -14, y: -58, width: 28, height: 14, rx: 2, fill: 'rgba(207,214,220,.4)', stroke: '#cfd6dc', 'stroke-width': 2.2 }, hm); pr.hold(hm, 1, 0, 0, 80);
    const lP = L(svg, 300, 120, '修辞学教授', LIGHT, 24), lN = L(svg, 650, 350, '把这个意思钉死', GOLD, 26);
    const hit = t => { pr.pose(tl, t - .25, { a1: 150, e1: 30 }, .2); pr.pose(tl, t, { a1: 78, e1: 4 }, .12); };
    on(tl, board, tE - .4, .6); pr.show(tl, tE - .3); pr.breathe(tl, tE, tNa + 6);
    popIn(tl, c1, t0 + .3); hit(t0 + .5); popIn(tl, c2, t0 + 1.2); hit(t0 + 1.4); popIn(tl, c3, tTw + .5); hit(tTw + .8); pr.face(tl, tTw + .9, 'grin');
    SHOW(tl, lP, tPr + .1); pr.talk(tl, tPr + .3, 3);
    [0, .5, 1].forEach((d, i) => { hit(tNa + .3 + d); tl.to([c1, c2, c3][i], { scale: 1.12, svgOrigin: [c1, c2, c3][i]._o, duration: .12, yoyo: true, repeat: 1 }, tNa + .3 + d); });
    sparkle(tl, svg, 650, 200, tNa + 1.5, { r: 26 }); SHOW(tl, lN, tNa + .3);
  };

  // ── 花和歌：左边一盆花，没人浇水，慢慢蔫下去——还能撑几天（花本身还在）；给它浇水的（比方里指神，只画成一小团光）给的只是水。
  //    右边一团光在“唱”，音符一个个飘出来；唱的一停，歌声当下就没有了（音符一下子全没了）
  A.flower4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWi = OPT(AT, s, 'wither', t0 + 7.8), tFl = OPT(AT, s, 'flower', tWi + .9), tDa = OPT(AT, s, 'days', tFl + 3.6), tSt = OPT(AT, s, 'still', tDa + 2.5),
      tWa = OPT(AT, s, 'water', tSt + 1.9), tYo = OPT(AT, s, 'you', tWa + 6.1), tSi = OPT(AT, s, 'sing', tYo + 3.8), tSp = OPT(AT, s, 'stop', tSi + 4.3), tGo = OPT(AT, s, 'gone', tSp + 5);
    ground(svg, 60, 940, GY, { a: .32 });
    const pot = potG(svg, 230, GY, 1, 1), fl = mk('g', { opacity: 0 }, svg); P(fl, `M230,${GY - 80} Q226,${GY - 130} 232,${GY - 170}`, { c: GREEN, w: 3 });
    [0, 72, 144, 216, 288].forEach(a => { const r = a * Math.PI / 180; mk('ellipse', { cx: n1(232 + 14 * Math.cos(r)), cy: n1(GY - 184 + 14 * Math.sin(r)), rx: 11, ry: 7, transform: `rotate(${a} ${n1(232 + 14 * Math.cos(r))} ${n1(GY - 184 + 14 * Math.sin(r))})`, fill: 'rgba(240,170,170,.5)', stroke: '#f0b4a0', 'stroke-width': 1.6 }, fl); });
    mk('circle', { cx: 232, cy: GY - 184, r: 7, fill: GOLD }, fl);
    const suns = [0, 1, 2].map(i => { const g = mk('g', { opacity: 0 }, svg); glow(g, 120 + i * 50, 120, 16, { a: .9, op: 1 }); return g; }), lD = L(svg, 170, 80, '还能撑几天', SOFT, 22), lS = L(svg, 230, 412, '花本身还在', SOFT, 22);
    // 这两个比方里，浇水的“园丁”和“唱歌的人”都是指神，所以都只画成光：一小团光往花上洒水；右边一团光“唱”出音符
    const wl = glow(svg, 330, 205, 30, { a: .9, rays: 8 });
    const drops = mk('g', { opacity: 0 }, svg); [0, 1, 2].forEach(i => mk('circle', { cx: 300 - i * 12, cy: 236 + i * 20, r: 3.2, fill: WATER }, drops)); const lW = L(svg, 340, 140, '给的只是水', COOL, 22);
    const SX = 720, SY = 190, sl = glow(svg, SX, SY, 72, { a: .9, rays: 12 });
    const ng = mk('g', {}, svg), notes = []; for (let i = 0; i < 10; i++) { const g = mk('g', { opacity: 0 }, ng), x = SX - 40 - (i % 3) * 18, y = SY - 10 - (i % 2) * 10;
      mk('ellipse', { cx: x, cy: y, rx: 8, ry: 5.6, transform: `rotate(-22 ${x} ${y})`, fill: GOLD }, g); P(g, `M${x + 7},${y - 2} L${x + 7},${y - 30}`, { c: GOLD, w: 1.8 }); notes.push(g); }
    const lG = L(svg, SX, 352, '当下就没有了', BADL, 26), lO = L(svg, SX, 312, '只在有人唱的时候才有', GOLD, 22);
    on(tl, pot, tE - .4, .5); on(tl, fl, tE - .4, .6); on(tl, sl, tE - .3, .9); tl.to(sl._rays, { rotation: 30, svgOrigin: `${SX} ${SY}`, duration: Math.max(4, tSp - tE), ease: 'none' }, tE);
    tl.to(fl, { rotation: 24, svgOrigin: `230 ${GY - 80}`, duration: Math.max(2, tSt - tWi), ease: 'sine.in' }, tWi); tl.to(fl.querySelectorAll('ellipse'), { opacity: .5, duration: 2 }, tWi + 1);
    suns.forEach((g, i) => on(tl, g, tDa + .2 + i * .4, .4)); SHOW(tl, lD, tDa + .2); SHOW(tl, lS, tSt + .2);
    on(tl, wl, tWa - .3, .6); on(tl, drops, tWa + .4, .3); tl.to(drops, { x: -10, y: 30, duration: .6, repeat: 3, ease: 'none' }, tWa + .4); tl.to(drops, { opacity: 0, duration: .3 }, tWa + 2.8); SHOW(tl, lW, tWa + .3);
    tl.to(fl, { rotation: 0, svgOrigin: `230 ${GY - 80}`, duration: 1.2, ease: 'power2.out' }, tWa + 1); tl.to(wl, { opacity: 0, duration: .8 }, tYo);
    tl.to(sl, { opacity: 1, duration: .6 }, tYo + .2);
    // 唱：光一下一下地亮，音符从光里一个一个飘出来；“唱的人一停”：光不再跳动、暗下去，音符一下子全没了
    const tEnd = Math.max(tSi + 2, tSp + .1), nb = Math.max(1, Math.round((tEnd - tSi) / .6));
    tl.to(sl._disc, { scale: 1.12, svgOrigin: `${SX} ${SY}`, duration: .3, yoyo: true, repeat: nb * 2 - 1, ease: 'sine.inOut' }, tSi);
    notes.forEach((g, i) => { const t = tSi + .2 + i * ((tEnd - tSi - .2) / notes.length); tl.fromTo(g, { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: -40 - i * 6, y: -40 - (i % 4) * 14, duration: 1.2, ease: 'power1.out', immediateRender: false }, t); });
    SHOW(tl, lO, OPT(AT, s, 'only', tSi + .8) + .2);
    tl.to(ng, { opacity: 0, duration: .08 }, tSp + .3); tl.to(sl, { opacity: .35, duration: .5 }, tSp + .3);   // 整组一起没（还在飘的音符也一起没） SHOW(tl, lG, tGo + .1);
  };

  // ── 从无里被叫出来：左边一个转盘上一块泥，转着转着捏成一个罐子——我们不是这样从一块原料里捏出来的（打叉）；
  //    右边一片空，光一说话（声波），一个人就从无里出来了；离开神，退回去的地方不是活得差一点（他淡一点），是“无”（没了）
  A.called4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMk = OPT(AT, s, 'make', t0 + 3.3), tCl = OPT(AT, s, 'clay', tMk + 3), tCa = OPT(AT, s, 'call', tCl + 3.5), tBa = OPT(AT, s, 'back', tCa + 9.3), tWo = OPT(AT, s, 'worse', tBa + 2.2), tNo = OPT(AT, s, 'nothing', tWo + 1.6);
    ground(svg, 60, 940, GY, { a: .32 });
    const wh = window.FIG18H.wheelG(svg, 250, GY - 110, GY).g, lump = window.FIG18H.lumpG(svg, 250, GY - 110, 1), pot = potG(svg, 250, GY - 110, 0, 1);
    const xx = at_(X(svg, 250, GY - 210, 60), 250, GY - 230), lC = L(svg, 250, 90, '一块原料', CLAY, 24);
    const lt = glow(svg, 720, 90, 50, { a: .9, rays: 12 }), sw = arcs(svg, 720, 130, 1, 3, 20, LIGHT, 90);
    const me = person(svg, { x: 720, y: GY, h: 190, op: 0 }); me.face(tl, 0, 'content', .01);
    const lK = L(svg, 720, 410, '从无里被叫出来', GOLD, 24), lW = L(svg, 560, 140, '不是活得差一点', SOFT, 22), lN = L(svg, 560, 184, '是“无”', BADL, 30);
    on(tl, wh, tE - .4, .6); on(tl, lump, tE - .3, .5); on(tl, lt, tE - .2, .8);
    SHOW(tl, lC, tCl + .1); tl.to(lump, { scaleX: .7, scaleY: 1.3, svgOrigin: `250 ${GY - 110}`, duration: 1.2, ease: 'sine.inOut' }, tCl + .2); tl.to(lump, { opacity: 0, duration: .4 }, tCl + 1.3); on(tl, pot, tCl + 1.3, .4);
    popIn(tl, xx, tCa - .1); tl.to([wh, pot, lC], { opacity: .3, duration: .6 }, tCa + .2);
    send(tl, sw, tCa, 3, .6); me.show(tl, tCa + .9, 1.2); sparkle(tl, svg, 720, GY - 100, tCa + 1, { r: 26 }); SHOW(tl, lK, tCa + 1.2); me.breathe(tl, tCa + 1, tNo + 6);
    me.walk(tl, tBa, 820, 1); me.face(tl, tBa + .2, 'worry'); SHOW(tl, lW, tWo + .1); me.fade(tl, tWo + .2, .5, .6);
    me.fade(tl, tNo, 0, 1); SHOW(tl, lN, tNo + .2);
  };

  // ════════ 第九句 ════════
  // ── 怀中（父亲只画成光）：世界那个圆是有边的（金线），整个圆在一大片光里；圆里一个孩子蜷在一团暖光的怀里——
  //    在怀里，可孩子不是那团光身上的一块肉（他身边一圈细线一亮一亮）；心安息了（胸口一颗心亮起来）；创造主是创造主，受造物是受造物
  A.bosom4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s), CX = 500, CY = 220, R = 170;
    const t0 = AT(s.at), tEd = OPT(AT, s, 'edge', t0 + 2.9), tPa = OPT(AT, s, 'part', tEd + 5.9), tHo = OPT(AT, s, 'hold', tPa + 2.5), tNo = OPT(AT, s, 'not', tHo + 5.4), tRe = OPT(AT, s, 'rest', tNo + 3), tLi = OPT(AT, s, 'line', tRe + 6.4);
    const sea = glow(svg, CX, CY, 500, { a: .4 }), rim = mk('circle', { cx: CX, cy: CY, r: R, fill: 'rgba(10,10,14,.35)', stroke: GOLD, 'stroke-width': 3, opacity: 0 }, svg);
    const arms = glow(svg, CX, CY + 30, 120, { a: .8 }), kid = person(svg, { x: CX - 6, y: CY + 84, h: 120, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'hugKnees', .01); kid.face(tl, 0, 'content', .01);
    const ring = mk('ellipse', { cx: CX - 4, cy: CY + 40, rx: 58, ry: 62, fill: 'none', stroke: LIGHT, 'stroke-width': 1.8, 'stroke-dasharray': '4 6', opacity: 0 }, svg);
    const hrt = mk('path', { d: window.FIG.HEART(CX + 6, CY + 34, 9), fill: 'rgba(240,170,170,.8)', opacity: 0 }, svg);
    const lE = L(svg, CX + R + 40, CY - R + 30, '有边的', GOLD, 24), lN = L(svg, CX, CY - 70, '不是一块肉', LIGHT, 24), lR = L(svg, CX, CY + 132, '安息在你怀中', GOLD, 24);
    const lC = L(svg, 150, 60, '创造主', GOLD, 28), lK = L(svg, CX, CY + R + 36, '受造物', SOFT, 26);
    on(tl, sea, tE - .4, 1); on(tl, rim, tE - .3, .8);
    tl.to(rim, { attr: { 'stroke-width': 6 }, duration: .4, yoyo: true, repeat: 1 }, tEd + .1); SHOW(tl, lE, AT(['有边的', 1]) - .4);
    fadeOut(tl, lE, tHo - .3, .4); on(tl, arms, tHo, 1); kid.show(tl, tHo + .2, .8); kid.breathe(tl, tHo, tLi + 8);
    on(tl, ring, tNo + .1, .5); tl.to(ring, { opacity: .3, duration: .4, yoyo: true, repeat: 3 }, tNo + .7); SHOW(tl, lN, AT('一块肉') - .7);
    fadeOut(tl, lN, tRe - .2, .3); on(tl, hrt, tRe + .2, .6); tl.to(hrt, { scale: 1.2, svgOrigin: `${CX + 6} ${CY + 34}`, duration: .5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tRe + .8); SHOW(tl, lR, AT('安息在你怀中') - .4); kid.face(tl, tRe + .3, 'sleep');
    tl.to(rim, { attr: { 'stroke-width': 5 }, duration: .6 }, tLi); SHOW(tl, lC, tLi + .2); SHOW(tl, lK, tLi + 1.1);
  };

  // ════════ 第十句 ════════
  // ── “是”：一个修辞学教授站在讲台后面，问号一个接一个；正着说一遍、反着说一遍（两个气泡来回换）；
  //    真的看见了（光亮起来，他愣住），就不辩了，低下头说：“是。”
  A.yes4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tQ = OPT(AT, s, 'qs', t0 + 3.9), tSt = OPT(AT, s, 'stop', tQ + 3.4), tSo = OPT(AT, s, 'so', tSt + 3.2), tPr = OPT(AT, s, 'prof', tSo + 2.5), tPo = OPT(AT, s, 'pro', tPr + 1.6),
      tCo = OPT(AT, s, 'con', tPo + 1.6), tSe = OPT(AT, s, 'see', tCo + 1.5), tQu = OPT(AT, s, 'quiet', tSe + 1.8), tYe = OPT(AT, s, 'yes', tQu + 1.7);
    ground(svg, 120, 880, GY, { a: .32 });
    const pod = mk('path', { d: `M330,${GY} L346,${GY - 120} L454,${GY - 120} L470,${GY} Z`, fill: 'rgba(191,174,146,.16)', stroke: WOOD, 'stroke-width': 2.6, opacity: 0 }, svg);
    const au = person(svg, { x: 330, y: GY, h: 210, op: 0, beard: true }); au.face(tl, 0, 'talk', .01);
    const qs = [[250, 150], [420, 110], [560, 160], [200, 90], [600, 90]].map(([x, y]) => qm(svg, x, y, 48));
    const lt = glow(svg, 780, 110, 70, { a: .95, rays: 12 });
    const bS = bub(svg, 560, 150, 230, 380, 200, '主，就是这样'), bP = bub(svg, 560, 120, 170, 380, 196, '正着说一遍', { c: GREEN }), bC = bub(svg, 560, 120, 170, 380, 196, '反着说一遍', { c: BADL });
    const bY = bub(svg, 520, 140, 110, 390, 206, '是', { c: GOLD, s: 34, h: 62 }), lP = L(svg, 330, 50, '修辞学教授', LIGHT, 24);
    on(tl, pod, tE - .4, .5); au.show(tl, tE - .3); au.breathe(tl, tE, tYe + 6);
    qs.forEach((q, i) => popIn(tl, q, tQ + i * .45)); au.gesture(tl, tQ, 3, .8); au.talk(tl, tQ, 3);
    fadeOut(tl, qs, tSt + .1, .5); au.pose(tl, tSt + .2, 'relax', .4); au.face(tl, tSt + .3, 'neutral');
    POP(tl, bS, tSo + .1); UNPOP(tl, bS, tPr - .3); SHOW(tl, lP, tPr + .1);
    au.pose(tl, tPo, 'point', .3); POP(tl, bP, tPo + .1); au.talk(tl, tPo + .1, 1.2); UNPOP(tl, bP, tCo - .1, .25);
    au.turn(tl, tCo, -1, .3); au.turn(tl, tCo + .6, 1, .3); POP(tl, bC, tCo + .1); au.talk(tl, tCo + .1, 1.2); UNPOP(tl, bC, tSe - .1, .25);
    on(tl, lt, tSe, .8); au.pose(tl, tSe + .1, 'relax', .4); au.face(tl, tSe + .2, 'wow'); au.to(tl, tSe + .2, .5, { head: -16 });
    fadeOut(tl, lP, tQu, .4); au.face(tl, tQu + .2, 'content');
    au.pose(tl, tYe - .2, 'bow', .6); POP(tl, bY, tYe + .1); tl.to(lt, { scale: 1.25, svgOrigin: '780 110', duration: .8, ease: 'sine.out' }, tYe + .2);
  };

  // ── 阿们：保罗坐着写信（一卷越写越长），讲道理讲到最深处，停下来，抬头举手：“愿荣耀归给他”“阿们”；
  //    右边奥古斯丁（读着保罗的信）也停下来：“确然如此”
  A.amen4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPa = OPT(AT, s, 'paul', t0 + 7.3), tHy = OPT(AT, s, 'hymn', tPa + 1.6), tDe = OPT(AT, s, 'deep', tHy + 4.8), tGl = OPT(AT, s, 'glory', tDe + 10),
      tRe = OPT(AT, s, 'reason', tGl + 3.1), tAm = OPT(AT, s, 'amen', tRe + 3.6), tAu = OPT(AT, s, 'aug', tAm + 2.2), tSu = OPT(AT, s, 'sure', tAu + 3.2);
    ground(svg, 60, 940, GY, { a: .32 });
    const pa = person(svg, { x: 220, y: GY, h: 190, op: 0, beard: true }); pa.pose(tl, 0, 'sit', .01, { a1: 54, e1: 70, a2: 40, e2: 80, head: 18 }); pa.face(tl, 0, 'content', .01);
    const ch = chair(svg, pa, 220, GY, 1); hide(ch); const top = GY - pa.SH - 24, dk = desk(svg, 262, 420, top, GY); hide(dk);
    const scr = mk('g', { opacity: 0 }, svg); mk('rect', { x: 290, y: top - 10, width: 110, height: 8, fill: 'rgba(242,227,194,.2)', stroke: LIGHT, 'stroke-width': 1.6 }, scr);
    const tail = mk('rect', { x: 400, y: top - 6, width: 4, height: 4, fill: 'rgba(242,227,194,.4)', stroke: LIGHT, 'stroke-width': 1.4 }, svg); gsap.set(tail, { opacity: 0 });
    const lP = L(svg, 220, 100, '保罗', LIGHT, 24), lH = L(svg, 330, 60, '一首赞美诗的结尾', GOLD, 24);
    const bG = bub(svg, 330, 120, 230, 236, 178, '愿荣耀归给他', { c: GOLD }), bA = bub(svg, 330, 120, 140, 236, 178, '阿们', { c: GOLD, s: 30 });
    const au = person(svg, { x: 760, y: GY, h: 196, op: 0, beard: true, f: -1 }); au.face(tl, 0, 'neutral', .01); const bk = bookH(au.root); au.hold(bk, 1, 10, -8); au.pose(tl, 0, READ, .01);
    const bS = bub(svg, 640, 120, 190, 740, 180, '确然如此', { c: GOLD }), lA = L(svg, 760, 100, '奥古斯丁', LIGHT, 24), lt = glow(svg, 500, 60, 60, { a: .85, rays: 10 });
    on(tl, [ch, dk, scr], tE - .4, .5); pa.show(tl, tE - .3); pa.breathe(tl, tE, tSu + 6); on(tl, tail, tE - .3, .4);
    tl.to(tail, { attr: { width: 160 }, duration: Math.max(3, tDe - t0), ease: 'none' }, t0); pa.gesture(tl, t0 + .2, Math.max(2, tDe - t0 - .4), .5, 2.4); SHOW(tl, lP, tPa + .1);
    SHOW(tl, lH, tHy + .2); fadeOut(tl, lP, tHy, .3);
    fadeOut(tl, lH, tGl - .4, .4); pa.pose(tl, tGl - .2, { a1: 150, e1: 10, a2: 140, e2: 14, head: -20 }, .6); pa.face(tl, tGl, 'happy'); on(tl, lt, tGl, .8); POP(tl, bG, tGl + .2); pa.talk(tl, tGl + .2, 1.8, 'talk', 'happy');
    UNPOP(tl, bG, tAm - .3); POP(tl, bA, tAm + .1); sparkle(tl, svg, 330, 90, tAm + .4, { r: 22 });
    au.show(tl, tAu - .2); on(tl, bk, tAu - .2, .4); au.breathe(tl, tAu, tSu + 6); SHOW(tl, lA, tAu + .1);
    fadeOut(tl, [bk, lA], tSu - .3, .3); au.pose(tl, tSu - .2, { a1: 150, e1: 10, a2: 140, e2: 14, head: -20 }, .5); au.face(tl, tSu, 'happy'); POP(tl, bS, tSu + .2);
  };

  // ── 想不明白的时候祷告，想明白了还是祷告：中间一团光；左边一个人跪着，头上几个问号；右边一个人跪着，头上一盏亮了的灯——两个都对着光
  const bulbG = (par, x, y) => { const g = mk('g', { opacity: 0 }, par); glow(g, x, y, 34, { a: .7, op: 1 });
    mk('path', { d: `M${x - 13},${y + 4} A16,16 0 1 1 ${x + 13},${y + 4} L${x + 7},${y + 16} L${x - 7},${y + 16} Z`, fill: 'rgba(255,236,190,.45)', stroke: '#ffe7b0', 'stroke-width': 2.2 }, g);
    P(g, `M${x - 7},${y + 22} L${x + 7},${y + 22} M${x - 5},${y + 27} L${x + 5},${y + 27}`, { c: '#ffe7b0', w: 2 }); g._o = `${x} ${y}`; return g; };
  A.pray2_4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tWi = OPT(AT, s, 'with', t0 + 4.2), tSo = OPT(AT, s, 'solved', tWi + 3.6), tSt = OPT(AT, s, 'still', tSo + 1.3), tA = OPT(AT, s, 'a', tSt + 1.9), tB = OPT(AT, s, 'b', tA + 3), tEn = OPT(AT, s, 'end', tB + 2.6);
    ground(svg, 100, 900, GY, { a: .32 });
    const lt = glow(svg, 500, 120, 70, { a: .9, rays: 12 });
    const p1 = person(svg, { x: 290, y: GY, h: 170, op: 0 }), p2 = person(svg, { x: 710, y: GY, h: 170, op: 0, f: -1 });
    [p1, p2].forEach(p => { p.pose(tl, 0, 'kneelPray', .01); p.face(tl, 0, 'content', .01); });
    const qs = [[250, 150], [300, 128], [340, 160]].map(([x, y]) => qm(svg, x, y, 40)), bb = bulbG(svg, 710, 150);
    const lA = L(svg, 290, 405, '想不明白的时候：祷告', SOFT, 22), lB = L(svg, 710, 405, '想明白了：还是祷告', GOLD, 22), bA = bub(svg, 585, 205, 120, 676, 228, '阿们', { c: GOLD, s: 28 });   // “阿们”是右边这个人说的（尾巴指着他，不指着光）
    on(tl, lt, tE - .4, .8); p1.show(tl, tE - .3); p1.breathe(tl, tE, tEn + 6);
    qs.forEach((q, i) => popIn(tl, q, tWi + .2 + i * .3)); p1.face(tl, tWi + .3, 'worry'); p1.talk(tl, tWi + 1, 1.6, 'talk', 'worry');
    p2.show(tl, tSo); p2.breathe(tl, tSo, tEn + 6); popIn(tl, bb, tSo + .4); p2.face(tl, tSo + .5, 'happy'); p2.talk(tl, tSt + .1, 1.6, 'talk', 'happy');
    SHOW(tl, lA, tA + .1); p1.talk(tl, tA + .2, 1.4, 'talk', 'worry'); SHOW(tl, lB, tB + .1); p2.talk(tl, tB + .2, 1.4, 'talk', 'happy');
    POP(tl, bA, tEn + 2.4); p2.talk(tl, tEn + 2.4, 1, 'talk', 'happy'); tl.to(lt, { scale: 1.25, svgOrigin: '500 120', duration: .8, ease: 'sine.out' }, tEn + 2.4);
  };

  // ════════ 第十一句 ════════
  // ── 呼求和距离：我在这儿（左），你在那儿（右边远处一团光），中间一条虚线；我喊一声，你过来；
  //    可要是我本来就在你里面（光涨开，把我整个包住，虚线没了）——我站在哪儿喊你？你又从哪儿过来？（他四处看，问号）
  A.call4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDi = OPT(AT, s, 'dist', t0 + 5.2), tHe = OPT(AT, s, 'here', tDi + 1.9), tSh = OPT(AT, s, 'shout', tHe + 1.8), tIn = OPT(AT, s, 'inside', tSh + 3),
      tWh = OPT(AT, s, 'where', tIn + 2.2), tFr = OPT(AT, s, 'from', tWh + 2);
    ground(svg, 100, 900, GY, { a: .32 });
    const me = person(svg, { x: 230, y: GY, h: 180, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const lt = glow(svg, 800, 130, 50, { a: .9, rays: 12 }), line1 = P(svg, 'M290,200 L750,140', { c: 'rgba(242,227,194,.55)', w: 2.2, dash: '6 9', op: 0 });
    const lD = L(svg, 520, 140, '一个距离', SOFT, 24), lH = L(svg, 230, 405, '我在这儿', LIGHT, 22), lT = L(svg, 800, 220, '你在那儿', GOLD, 22), sw = arcs(svg, 280, 214, 1, 3, 18, LIGHT, -8);
    const big = glow(svg, 300, 220, 420, { a: .5 }), q = qm(svg, 230, 150, 56), lW = L(svg, 420, 90, '我站在哪儿喊你？', LIGHT, 26), lF = L(svg, 420, 130, '你又从哪儿过来？', GOLD, 24);
    me.show(tl, tE - .3); on(tl, lt, tE - .3, .8); me.breathe(tl, tE, tFr + 6);
    on(tl, line1, tDi, .6); SHOW(tl, lD, tDi + .1); SHOW(tl, lH, tHe + .1); SHOW(tl, lT, tHe + 1);
    me.pose(tl, tSh, { a1: 66, e1: 128, a2: 60, e2: 134, head: -8 }, .3); me.face(tl, tSh + .1, 'shout'); send(tl, sw, tSh + .2, 2, .6); tl.to(lt, { x: -120, duration: 1, ease: 'sine.inOut' }, tSh + .9);
    me.pose(tl, tIn, 'relax', .4); me.face(tl, tIn + .1, 'neutral'); fadeOut(tl, [line1, lD, lH, lT], tIn, .5); tl.to(lt, { x: -500, y: 90, scale: 1.6, duration: 1.4, ease: 'power2.inOut' }, tIn + .1); on(tl, big, tIn + .3, 1.2);
    me.turn(tl, tWh + .2, -1); me.turn(tl, tWh + .9, 1); me.face(tl, tWh + .3, 'worry'); popIn(tl, q, tWh + .4); SHOW(tl, lW, tWh + .2); SHOW(tl, lF, tFr + .1);
  };

  // ── 两种同在：左边一大片光托着一切——星星、石头、细菌、信的人（跪着）和不信的人（抱着胳膊）；
  //    右边一间屋，窗里亮着：和好了，住在一起，有来往（屋里一个人和一团光坐在桌边，气泡来来往往）——神的儿女才有的
  A.twopres4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOn = OPT(AT, s, 'one', t0 + 3.9), tAl = OPT(AT, s, 'all', tOn + 7.6), tBo = OPT(AT, s, 'both', tAl + 2.5), tSt = OPT(AT, s, 'tiny', tBo + 3), tNe = OPT(AT, s, 'never', tSt + 10.9),
      tTw = OPT(AT, s, 'two', tNe + 4.3), tPe = OPT(AT, s, 'peace', tTw + 2.6), tDw = OPT(AT, s, 'dwell', tPe + 2.4), tTa = OPT(AT, s, 'talk', tDw + 1.8), tKi = OPT(AT, s, 'kids', tTa + 1.5);
    ground(svg, 40, 460, GY, { a: .32 }); ground(svg, 540, 960, GY, { a: .32 });
    const wide = glow(svg, 250, 250, 260, { a: .55 }), lO = L(svg, 250, 40, '托住万物的同在', GOLD, 26), lA = L(svg, 250, 80, '谁都有', SOFT, 22);
    const be = person(svg, { x: 180, y: GY, h: 140, op: 0 }), un = person(svg, { x: 320, y: GY, h: 146, op: 0, f: -1 }); be.pose(tl, 0, 'kneelPray', .01); un.pose(tl, 0, 'cross', .01); [be, un].forEach(p => p.face(tl, 0, 'neutral', .01));
    const lBo = L(svg, 250, 120, '信的人、不信的人都一样', SOFT, 22);
    const star = mk('path', { d: 'M110,150 L114,162 L126,164 L116,171 L120,183 L110,176 L100,183 L104,171 L94,164 L106,162 Z', fill: '#dfe6ee', opacity: 0 }, svg);
    const stone = mk('path', { d: `M380,${GY} Q378,${GY - 26} 404,${GY - 28} Q430,${GY - 26} 428,${GY} Z`, fill: 'rgba(154,163,166,.4)', stroke: STONE, 'stroke-width': 2, opacity: 0 }, svg);
    const bug = mk('g', { opacity: 0 }, svg); mk('ellipse', { cx: 400, cy: 170, rx: 14, ry: 8, fill: 'rgba(159,211,154,.3)', stroke: GREEN, 'stroke-width': 1.8 }, bug); P(bug, 'M386,170 l-8,-4 M386,172 l-8,4 M414,170 l8,-4 M414,172 l8,4', { c: GREEN, w: 1.4 });
    const hs = mk('g', { opacity: 0 }, svg); mk('path', { d: `M580,${GY} L580,${GY - 170} L750,${GY - 250} L920,${GY - 170} L920,${GY} Z`, fill: 'rgba(24,20,16,.5)', stroke: SAND, 'stroke-width': 2.8, 'stroke-linejoin': 'round' }, hs);
    const tb = P(svg, `M690,${GY - 50} L830,${GY - 50} M700,${GY - 50} L700,${GY} M820,${GY - 50} L820,${GY}`, { c: WOOD, w: 2.6, op: 0 });
    const ho = person(svg, { x: 650, y: GY, h: 140, op: 0 }); ho.pose(tl, 0, 'sit', .01, SIT); ho.face(tl, 0, 'content', .01); const hc = chair(svg, ho, 650, GY, 1); hide(hc);
    const gl = glow(svg, 860, GY - 90, 60, { a: .9 }), warm = glow(svg, 750, GY - 110, 170, { a: .4 }), gap = P(svg, `M700,${GY - 130} L820,${GY - 110}`, { c: 'rgba(242,227,194,.6)', w: 2.2, dash: '5 8', op: 0 });
    const s1 = sayB(svg, 700, 150, 660, 214, LIGHT, 80), s2 = sayB(svg, 840, 160, 860, 220, GOLD, 80);
    const lT = L(svg, 750, 40, '恩典的同在', GOLD, 26), lP = L(svg, 750, 80, '和好了', SOFT, 22), lD = L(svg, 750, 80, '住在一起', SOFT, 22), lK = L(svg, 750, 120, '神的儿女才有的', GOLD, 22);
    on(tl, wide, tE - .4, 1); on(tl, hs, tE - .3, .6); be.show(tl, tE - .3); un.show(tl, tE - .2); [be, un].forEach(p => p.breathe(tl, tE, tKi + 6));
    SHOW(tl, lO, tOn + .1); tl.to(wide, { scale: 1.15, svgOrigin: '250 250', duration: 1, ease: 'sine.out' }, tOn + .2); SHOW(tl, lA, AT('谁都有') - .4); SHOW(tl, lBo, tBo + .1);
    popIn(tl, at_(star, 110, 168), tSt + .1); popIn(tl, at_(stone, 404, GY - 14), tSt + .5); popIn(tl, at_(bug, 400, 170), tSt + .9);
    tl.to(wide, { opacity: .75, duration: .5, yoyo: true, repeat: 3 }, tNe + .2);
    SHOW(tl, lT, tTw + .1); on(tl, [tb, hc], tTw + .2, .4); ho.show(tl, tTw + .3); ho.breathe(tl, tTw, tKi + 6); on(tl, gl, tTw + .5, .8);
    on(tl, gap, tPe - .2, .3); tl.to(gap, { attr: { 'stroke-dasharray': '1 0' }, duration: .8 }, tPe + .2); SHOW(tl, lP, AT('和好了') - .4);
    fadeOut(tl, [lP, gap], tDw - .2, .3); SHOW(tl, lD, tDw + .1); on(tl, warm, tDw + .2, 1);
    POP(tl, s1, tTa + .1); ho.talk(tl, tTa + .1, 1, 'talk', 'content'); POP(tl, s2, tTa + .9); UNPOP(tl, s1, tTa + 1.5); UNPOP(tl, s2, tTa + 2.1); SHOW(tl, lK, tKi + .1); ho.face(tl, tKi + .3, 'happy');
  };

  // ── 你在我身内，我驰骛于身外：他身边一直有一团光（不是空间上的距离：虚线量出来是 0）；距离是在心里——他转过身，一直往外跑，追着钱、王冠；光一直在原地
  A.runout4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSp = OPT(AT, s, 'space', t0 + 2.1), tHe = OPT(AT, s, 'heart', tSp + 1.7), tAb = OPT(AT, s, 'absent', tHe + 1.6), tIn = OPT(AT, s, 'in', tAb + 2.8), tRu = OPT(AT, s, 'run', tIn + 2);
    ground(svg, 60, 940, GY, { a: .32 });
    const lt = glow(svg, 330, 230, 110, { a: .8 }), au = person(svg, { x: 330, y: GY, h: 196, op: 0, beard: true }); au.face(tl, 0, 'neutral', .01);
    const lS = L(svg, 330, 70, '不是空间上的距离', SOFT, 24), lH = L(svg, 330, 108, '是心里的距离', BADL, 24);
    const coins = [0, 1, 2].map(i => window.FIG17H.coinG(svg, 700 + i * 60, 190 - (i % 2) * 30, 15));
    const cr = crown(svg, 880, 140, 1); const lR = L(svg, 760, 80, '一直在往外跑', COOL, 24), lI = L(svg, 330, 300, '一直在他里面', GOLD, 22);
    on(tl, lt, tE - .4, .8); au.show(tl, tE - .3); au.breathe(tl, tE, tRu + 6);
    SHOW(tl, lS, tSp + .1); SHOW(tl, lH, tHe + .1); au.face(tl, tHe + .2, 'frown');
    au.turn(tl, tAb + .2, 1); coins.forEach((c, i) => popIn(tl, c, tAb + .4 + i * .2)); popIn(tl, cr, tAb + 1);
    SHOW(tl, lI, tIn + .1); tl.to(lt, { scale: 1.15, svgOrigin: '330 230', duration: .6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tIn + .2);
    au.face(tl, tRu, 'grin'); au.walk(tl, tRu + .1, 780, 2.2, { amp: 1.4 }); coins.forEach((c, i) => tl.to(c, { x: 120, duration: 2.2, ease: 'sine.in' }, tRu + .3 + i * .1)); tl.to(cr, { x: 60, duration: 2.2 }, tRu + .4); SHOW(tl, lR, tRu + .3);
  };

  // ── 黑屋子、窗帘、太阳（火柴人版）：外面大太阳；屋里拉着厚窗帘，一个人跪着求“太阳啊，求你到我的房间里来”；
  //    太阳从来没有走开过（窗帘边上透着光）；屋子黑是因为窗帘拉着（窗帘边亮一下）；该求的是把窗帘拉开——一拉开，光照进来，照在他身上
  A.curtain4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 480), GY = 440, tE = tEnter(AT, s), WX0 = 560, WX1 = 880, WY0 = 40, WY1 = 360;
    const t0 = AT(s.at), tSu = OPT(AT, s, 'sun', t0 + 2.9), tCl = OPT(AT, s, 'close', tSu + 1.4), tPr = OPT(AT, s, 'pray', tCl + 4.5), tNe = OPT(AT, s, 'never', tPr + 2.9), tWh = OPT(AT, s, 'why', tNe + 8.8), tOp = OPT(AT, s, 'open', tWh + 6.5);
    const svgD = svg.querySelector('defs'), cid = 'cw4_' + svg._uid; mk('rect', { x: WX0, y: WY0, width: WX1 - WX0, height: WY1 - WY0 }, mk('clipPath', { id: cid }, svgD));
    const room = glow(svg, 470, 300, 520, { a: .42 });
    const sky = mk('g', { 'clip-path': `url(#${cid})`, opacity: 0 }, svg); mk('rect', { x: WX0, y: WY0, width: WX1 - WX0, height: WY1 - WY0, fill: 'rgba(255,222,160,.55)' }, sky);
    const sun = glow(sky, 740, 160, 80, { a: 1, rays: 12, op: 1 });
    const beam = mk('path', { d: `M${WX0},${WY0 + 2} L180,${GY} L840,${GY} L${WX1},${WY1} L${WX1},${WY0 + 2} Z`, fill: 'rgba(255,236,190,.2)', opacity: 0 }, svg);
    ground(svg, 40, 960, GY, { a: .3 });
    const win = P(svg, `M${WX0},${WY0} L${WX1},${WY0} L${WX1},${WY1} L${WX0},${WY1} Z M720,${WY0} L720,${WY1} M${WX0},200 L${WX1},200`, { c: LIGHT, w: 3.2, op: 0 }), rod = P(svg, `M${WX0 - 30},${WY0 - 14} L${WX1 + 30},${WY0 - 14}`, { c: LIGHT, w: 3, op: 0 });
    const panel = (x0, x1) => { const g = mk('g', {}, svg); mk('rect', { x: x0, y: WY0 - 12, width: x1 - x0, height: WY1 - WY0 + 26, fill: 'rgba(52,36,30,.97)' }, g);
      for (let x = x0 + 16; x < x1 - 6; x += 22) P(g, `M${x},${WY0 - 10} L${x + 3},${WY1 + 12}`, { c: 'rgba(20,12,8,.7)', w: 3 });
      const edge = mk('rect', { x: x0, y: WY0 - 12, width: x1 - x0, height: WY1 - WY0 + 26, fill: 'none', stroke: BADL, 'stroke-width': 3, opacity: 0 }, g); g.edge = edge; return g; };
    const cL = panel(WX0 - 12, 722), cR = panel(718, WX1 + 12); gsap.set(cL, { scaleX: .15, svgOrigin: `${WX0 - 12} 0` }); gsap.set(cR, { scaleX: .15, svgOrigin: `${WX1 + 12} 0` }); hide(cL, cR);
    const leak = P(svg, `M${WX0 - 12},${WY0 - 12} L${WX0 - 12},${WY1 + 14} M${WX1 + 12},${WY0 - 12} L${WX1 + 12},${WY1 + 14} M720,${WY0 - 10} L720,${WY1 + 14}`, { c: '#fff1c6', w: 3, op: 0 });
    const me = person(svg, { x: 330, y: GY, h: 200, op: 0 }); me.pose(tl, 0, 'kneelPray', .01); me.face(tl, 0, 'neutral', .01);
    const b1 = bub(svg, 300, 110, 330, 330, 222, '太阳啊，求你到我的房间里来', { s: 24 });
    on(tl, [win, rod], tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tOp + 8); on(tl, [cL, cR], tE - .3, .5);
    on(tl, sky, tSu, 1.2); on(tl, room, tSu, 1.2);
    tl.to(cL, { scaleX: 1, svgOrigin: `${WX0 - 12} 0`, duration: 1.4, ease: 'power2.inOut' }, tCl); tl.to(cR, { scaleX: 1, svgOrigin: `${WX1 + 12} 0`, duration: 1.4, ease: 'power2.inOut' }, tCl);
    tl.to(room, { opacity: 0, duration: 1.2 }, tCl + .2); tl.to(leak, { opacity: .5, duration: 1 }, tCl + 1.2); me.face(tl, tCl + 1, 'sad');
    POP(tl, b1, tPr + .1); me.talk(tl, tPr + .1, 2.4, 'talk', 'sad');
    UNPOP(tl, b1, tNe - .2); tl.to(leak, { opacity: 1, duration: 1 }, tNe); tl.to(sun, { scale: 1.25, svgOrigin: '740 160', duration: 1.6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tNe);
    tl.to([cL.edge, cR.edge], { opacity: .9, duration: .5, yoyo: true, repeat: 1 }, tWh);
    tl.to(cL, { scaleX: .13, svgOrigin: `${WX0 - 12} 0`, duration: 1.6, ease: 'power2.inOut' }, tOp); tl.to(cR, { scaleX: .13, svgOrigin: `${WX1 + 12} 0`, duration: 1.6, ease: 'power2.inOut' }, tOp);
    tl.to(leak, { opacity: 0, duration: .8 }, tOp + .3); on(tl, beam, tOp + .4, 1.6); tl.to(room, { opacity: 1, duration: 1.6 }, tOp + .5);
    me.pose(tl, tOp + .8, 'kneelUp', .8); me.face(tl, tOp + 1, 'happy');
  };

  // ── 叩门：屋里一个人坐着；门外一团光，门被敲响（声波一下一下，门轻轻一震）；他听见了，起身去开门；门一开，光进到屋里来
  A.door4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s), DX = 600;
    const t0 = AT(s.at), tKn = OPT(AT, s, 'knock', t0 + 3.3), tHe = OPT(AT, s, 'hear', tKn + 2), tOp = OPT(AT, s, 'open', tHe + 1.8), tIn = OPT(AT, s, 'in', tOp + 1.2);
    ground(svg, 60, 940, GY, { a: .32 });
    const hs = mk('g', { opacity: 0 }, svg); P(hs, `M120,${GY} L120,${GY - 230} L${DX},${GY - 230} L${DX},${GY - 150} M${DX},${GY} L${DX},${GY - 6}`, { c: SAND, w: 3 });
    const door = mk('g', { opacity: 0 }, svg); mk('rect', { x: DX - 6, y: GY - 150, width: 12, height: 150, fill: 'rgba(191,174,146,.4)', stroke: WOOD, 'stroke-width': 2.4 }, door);
    const lt = glow(svg, DX + 120, GY - 90, 70, { a: .9, rays: 10 }), sw = arcs(svg, DX + 24, GY - 90, -1, 3, 16, GOLD), warm = glow(svg, 360, GY - 100, 260, { a: .5 });
    const me = person(svg, { x: 300, y: GY, h: 170, op: 0 }); me.pose(tl, 0, 'sit', .01, SIT); me.face(tl, 0, 'neutral', .01); const ch = chair(svg, me, 300, GY, 1); hide(ch);
    const lK = L(svg, DX + 120, 150, '叩门', GOLD, 24);
    on(tl, [hs, door, ch], tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tIn + 6); on(tl, lt, tE - .2, .8);
    for (let i = 0; i < 3; i++) { send(tl, sw, tKn + .2 + i * .8, 1, .6); tl.to(door, { x: -2, duration: .06, yoyo: true, repeat: 1 }, tKn + .25 + i * .8); } SHOW(tl, lK, AT('叩门') - .4);
    me.face(tl, tHe, 'look'); me.to(tl, tHe, .4, { head: -6 }); me.pose(tl, tHe + .5, 'stand', .5); fadeOut(tl, ch, tHe + .6, .4); me.walk(tl, tHe + .8, DX - 50, Math.max(.8, tOp - tHe - .6));
    me.pose(tl, tOp + .2, 'reach', .3); tl.to(door, { scaleX: .2, svgOrigin: `${DX} ${GY}`, x: -6, duration: .6, ease: 'power2.out' }, tOp + .3);
    tl.to(lt, { x: -330, duration: 1.4, ease: 'power2.inOut' }, tIn); on(tl, warm, tIn + .6, 1.2); me.turn(tl, tIn + .6, -1); me.pose(tl, tIn + .6, 'relax', .4); me.face(tl, tIn + .8, 'happy');
  };

  // ── 在恩典里转过身来：一个人背对着光站着（影子里）；光一直在；他转过身来、跪下——一道细细的光连到他胸口：你一直是我生命的源头
  A.turnback4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTu = OPT(AT, s, 'turn', t0 + 2), tSo = OPT(AT, s, 'source', tTu + 1), tBa = OPT(AT, s, 'back', tSo + 3);
    ground(svg, 120, 880, GY, { a: .32 });
    const lt = glow(svg, 760, 120, 66, { a: .95, rays: 12 }), shade = mk('ellipse', { cx: 360, cy: GY - 90, rx: 150, ry: 120, fill: 'rgba(0,0,0,.35)', opacity: 0 }, svg);
    const me = person(svg, { x: 380, y: GY, h: 190, op: 0, f: -1 }); me.face(tl, 0, 'neutral', .01); me.pose(tl, 0, 'relax', .01);
    const thread = P(svg, 'M720,140 Q560,140 420,250', { c: 'rgba(255,226,160,.85)', w: 2.6, op: 0 }), lS = L(svg, 600, 110, '生命的源头', GOLD, 24);
    on(tl, lt, tE - .4, .8); on(tl, shade, tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tBa + 6);
    tl.to(lt, { scale: 1.12, svgOrigin: '760 120', duration: .8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t0 + .2);
    me.turn(tl, tTu, 1, .6); fadeOut(tl, shade, tTu + .2, .8); me.pose(tl, tTu + .5, 'kneelPray', .8); me.face(tl, tTu + .7, 'content');
    drawOn(tl, thread, tSo + .1, .9); SHOW(tl, lS, AT('生命的源头') - .4);
  };

  // ════════ 第十二句 ════════
  // ── 跳出天地：天地（一条弧、一条地面），里面满是光；一个人到处找一个神不在的地方（问号）；他助跑、往上一跳——撞到天边弹回来：跳不出去；
  //    就算跳得出去，外面又是谁造的？（天外那一圈也亮了）
  A.jumpout4 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s), CX = 500, GY = 340;
    const t0 = AT(s.at), tPl = OPT(AT, s, 'place', t0 + 3.6), tFi = OPT(AT, s, 'fill', tPl + 3.8), tJu = OPT(AT, s, 'jump', tFi + 1.4), tCa = OPT(AT, s, 'can', tJu + 2), tNo = OPT(AT, s, 'no', tCa + 1.4), tEv = OPT(AT, s, 'even', tNo + 1.8), tWh = OPT(AT, s, 'who', tEv + 1.7);
    const sky = P(svg, `M190,${GY} Q190,70 ${CX},70 Q810,70 810,${GY}`, { c: COOL, w: 3, op: 0 }), earth = P(svg, `M150,${GY} L850,${GY}`, { c: SAND, w: 3, op: 0 });
    const inL = glow(svg, CX, 230, 300, { a: .5 }), out = glow(svg, CX, 210, 520, { a: .35 }), ring = P(svg, `M110,${GY} Q110,10 ${CX},10 Q890,10 890,${GY}`, { c: 'rgba(242,227,194,.4)', w: 2, dash: '6 10', op: 0 });
    const me = person(svg, { x: 400, y: GY, h: 130, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const q = qm(svg, 400, 170, 50), lF = L(svg, CX, 120, '神充满天地', GOLD, 26), lN = L(svg, 630, 178, '跳不出去', BADL, 26), lW = L(svg, CX, 400, '那外面又是谁造的？', LIGHT, 24);
    on(tl, [sky, earth], tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tWh + 6);
    me.turn(tl, tPl, -1); me.turn(tl, tPl + .7, 1); me.face(tl, tPl + .2, 'look'); popIn(tl, q, tPl + .5);
    fadeOut(tl, q, tFi - .2, .3); on(tl, inL, tFi, 1); SHOW(tl, lF, tFi + .2);
    fadeOut(tl, lF, tJu, .4); me.walk(tl, tJu, 600, 1); me.pose(tl, tJu + 1, 'reachUp', .2); me.to(tl, tJu + 1.05, .45, { x: 700, y: 150 }, 'power2.out'); me.to(tl, tJu + 1.5, .5, { x: 640, y: GY }, 'bounce.out');
    me.pose(tl, tJu + 2, 'relax', .3); me.face(tl, tJu + 2, 'wow'); tl.to(sky, { attr: { 'stroke-width': 6 }, duration: .15, yoyo: true, repeat: 1 }, tJu + 1.5);
    me.face(tl, tNo, 'tired'); SHOW(tl, lN, tNo + .1); me.shakeBody(tl, tNo + .2, .8, .5);
    fadeOut(tl, lN, tEv - .2, .3); on(tl, ring, tEv, .6); on(tl, out, tWh, 1.4); SHOW(tl, lW, tWh + .2); me.to(tl, tWh + .2, .5, { head: -16 }); me.face(tl, tWh + .3, 'look');
  };
})();
