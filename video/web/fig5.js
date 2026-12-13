// 第三讲（卷一第三章 · 瓶即使破碎，你并不散溢）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13/16/17/18/20.js（FIG13H … FIG20H）的画法；挂到 window.ANIMS 上，场景表 self5_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊：只画成光（glow）。“托住”画成底下的一团光托着，不画手。
// 例子都是真实的事（生活里的事、圣经和历史里的人），不用神话。字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始就有画面。
// 注意：时刻的名字不能用 lec.js 认得的条目类型（q、t、v、pic、think、stars、tri、fig、ill、n、k……），否则会被当成别的条目。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, haha, rgba, base, OPT, house, HEART, padlock } = window.FIG;
  const { fadeOut, X } = window.FIG13H;
  const { tEnter, P, on } = window.FIG16H;
  const { held, popIn, staffG } = window.FIG17H;
  const { churchG, at_, potG } = window.FIG18H;
  const { L, COOL, BADL, LIGHT, SOFT, WOOD, STONE, SAND, CLAY } = window.FIG20H;
  const A = window.ANIMS;
  const ROSE = window.FIG.ROSE || '#e8a3b0';

  // ── 小东西 ──
  const n1 = v => Math.round(v * 10) / 10;
  // 带字的气泡（说出来的话）
  const bub = (svg, x, y, w, tx, ty, t, o = {}) => { const h = o.h || 54, s = o.s || 25, b = bubble(svg, x, y, w, h, tx, ty, { c: o.c || LIGHT, kind: o.kind });
    text(b.inner, x, y + s * .36, t, { s, c: o.tc || o.c || LIGHT, font: 'LXGW WenKai', wt: 400, ls: '0.06em' }); return b; };
  // 一笔一笔画出来的线（pathLength=1，用 draw 画）
  const DP = (par, d, o = {}) => { const p = P(par, d, { ...o, op: 0 }); p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', 1); gsap.set(p, { strokeDashoffset: 1.01 }); return p; };
  const draw = (tl, p, t, d = .6) => { tl.set(p, { opacity: 1 }, t); tl.to(p, { strokeDashoffset: 0, duration: d, ease: 'power2.inOut' }, t); };
  // 打叉（✗ 从小弹出来）
  const xx = (svg, x, y, s = 56) => at_(X(svg, x, y, s), x, y - s * .3);
  // 裂纹：从 (x, y) 往下拐几下
  const crackD = (x, y, k = 1, s = 1) => `M${x},${y} l${6 * k * s},${14 * s} l${-8 * k * s},${12 * s} l${7 * k * s},${13 * s} l${-5 * k * s},${10 * s}`;
  // 一间小屋（底边中心 x、地面 gy、宽 w、高 h）
  const roomG = (par, x, gy, w = 170, h = 130, o = {}) => { const g = mk('g', { opacity: 0 }, par), x0 = x - w / 2, top = gy - h;
    mk('path', { d: `M${x0},${gy} L${x0},${top} L${x0 + w},${top} L${x0 + w},${gy}`, fill: o.fill || 'rgba(20,18,16,.55)', stroke: o.c || SAND, 'stroke-width': 2.8, 'stroke-linejoin': 'round' }, g);
    if (o.bed !== false) P(g, `M${x0 + 10},${gy - 20} L${x0 + w * .4},${gy - 20} M${x0 + 10},${gy - 34} L${x0 + 10},${gy} M${x0 + w * .4},${gy - 20} L${x0 + w * .4},${gy}`, { c: WOOD, w: 2.4 });
    return g; };
  // 一块画（画框里一样东西）：kind 'air' 风、'sun' 光、'sea' 海、'god' 柔光
  const cardG = (par, x, y, kind, w = 130, h = 96) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 4, fill: 'rgba(242,227,194,.08)', stroke: '#d9c9a8', 'stroke-width': 2.4 }, g);
    if (kind === 'air') for (let i = 0; i < 3; i++) P(g, `M${x - 44},${y - 22 + i * 20} q22,-12 44,0 t44,0`, { c: COOL, w: 2.2, op: .9 });
    if (kind === 'sun') { glow(g, x, y, 40, { a: .9, rays: 10, op: 1 }); }
    if (kind === 'sea') for (let i = 0; i < 3; i++) P(g, `M${x - 50},${y - 14 + i * 16} q12,-8 25,0 t25,0 t25,0 t25,0`, { c: '#7fb0d0', w: 2.2, op: .9 });
    g._o = `${x} ${y}`; return g; };
  // 一尊像（石头的颜色）：底座 + 一个人形的轮廓
  const statueG = (par, x, gy, s = 1, c = STONE) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 30 * s, y: gy - 22 * s, width: 60 * s, height: 22 * s, fill: rgba(c, .22), stroke: c, 'stroke-width': 2.4 }, g);
    mk('path', { d: `M${x - 20 * s},${gy - 22 * s} L${x - 14 * s},${gy - 86 * s} Q${x},${gy - 96 * s} ${x + 14 * s},${gy - 86 * s} L${x + 20 * s},${gy - 22 * s} Z`, fill: rgba(c, .3), stroke: c, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g);
    mk('circle', { cx: x, cy: gy - 106 * s, r: 15 * s, fill: rgba(c, .3), stroke: c, 'stroke-width': 2.4 }, g);
    g._o = `${x} ${gy}`; return g; };
  // 跳动的心（胸口那里一颗小心，一下一下地跳）
  const beat = (tl, h, t0, t1, per = .9) => { for (let t = t0; t < t1; t += per) tl.fromTo(h, { scale: 1 }, { scale: 1.22, svgOrigin: h._o, duration: .14, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, t); };
  // 碎片（三角形的小片）
  const shardD = (x, y, s = 1, k = 0) => { const a = [[0, -9, 8, 6, -7, 5], [-6, -6, 9, -2, -2, 8], [-8, 2, 4, -8, 6, 7]][k % 3].map(v => v * s);
    return `M${x + a[0]},${y + a[1]} L${x + a[2]},${y + a[3]} L${x + a[4]},${y + a[5]} Z`; };

  // ════════ 上一讲 ════════
  // ── 我这一秒还活着，就是因为祂这一秒还在托着我：一个人站着，胸口一颗小心一下一下地跳；
  //    说到“祂这一秒还托着我”，他脚底下亮起一团光，把他轻轻托起来（神只画成光，不画手）
  A.alive5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'hold', t0 + 2);
    const gr = ground(svg, 260, 740, GY, { a: .34 });
    const cush = glow(svg, 500, GY + 4, 170, { a: .8 }), top = glow(svg, 500, 40, 110, { a: .55, rays: 12 });
    const me = person(svg, { x: 500, y: GY, h: 210, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const [cx, cy] = me.chestAt();
    const hb = at_(mk('path', { d: HEART(cx + 6, cy - 4, 9), fill: rgba(ROSE, .55), stroke: ROSE, 'stroke-width': 1.6, opacity: 0 }, svg), cx + 6, cy - 4);
    const lA = L(svg, 225, 200, '这一秒，还活着', LIGHT, 26), lB = L(svg, 785, 200, '这一秒，祂还托着我', GOLD, 26);   // 两句分在左右，不压在光上
    me.show(tl, tE - .3); me.breathe(tl, tE, tHo + 6); on(tl, hb, tE, .4); beat(tl, hb, tE + .3, tHo + 5);
    SHOW(tl, lA, t0 + .2);
    on(tl, cush, tHo, 1.1); on(tl, top, tHo + .2, 1.2); tl.to(top._rays, { rotation: 16, svgOrigin: '500 40', duration: 12, ease: 'none' }, tHo);
    tl.to(gr, { opacity: .12, duration: 1 }, tHo + .2); me.to(tl, tHo + .3, 1.4, { y: GY - 12 }, 'sine.inOut'); me.face(tl, tHo + .5, 'content');
    SHOW(tl, lB, tHo + .4);
  };

  // ════════ 开始之前 ════════
  // ── 人想事情总得借着一个画面：一个人想事情，脑子里冒出一幅画；奥古斯丁把三幅画（空气、光、海）一幅一幅拿来试（放大镜一幅一幅地照过去），
  //    试到它们露馅：每一幅画上裂开一道缝，冒出一个问号
  A.test5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPi = OPT(AT, s, 'img', t0 + 1.6), tTr = OPT(AT, s, 'try', tPi + 4.5), tLk = OPT(AT, s, 'leak', tTr + 3.5);
    ground(svg, 60, 940, GY, { a: .32 });
    const me = person(svg, { x: 150, y: GY, h: 190, op: 0 }); me.face(tl, 0, 'neutral', .01); me.pose(tl, 0, 'think', .01);
    const th = bubble(svg, 250, 110, 170, 112, 186, 186, { kind: 'think', c: SOFT }), thc = cardG(th.inner, 250, 110, 'sun', 100, 72); gsap.set(thc, { opacity: 1 });
    const au = person(svg, { x: 880, y: GY, h: 200, op: 0, beard: true, f: -1 }); au.face(tl, 0, 'neutral', .01);
    const XS = [440, 600, 760], cards = ['air', 'sun', 'sea'].map((k, i) => cardG(svg, XS[i], 200, k));
    const names = ['空气', '光', '海'].map((w, i) => L(svg, XS[i], 278, w, SOFT, 22));
    const lens = held(mk('g', { opacity: 0 }, svg)); mk('circle', { cx: 0, cy: 0, r: 34, fill: 'rgba(201,214,234,.08)', stroke: LIGHT, 'stroke-width': 3 }, lens); P(lens, 'M24,24 L52,52', { c: WOOD, w: 6 });
    const cracks = XS.map((x, i) => DP(svg, crackD(x - 10 + i * 6, 156, i % 2 ? -1 : 1, 1.1), { c: BADL, w: 2.6 }));
    const qs = XS.map(x => at_(L(svg, x + 52, 150, '？', LIGHT, 40), x + 52, 140));
    me.show(tl, tE - .3); me.breathe(tl, tE, tLk + 6); au.show(tl, tE - .2); au.breathe(tl, tE, tLk + 6);
    cards.forEach((c, i) => on(tl, c, tE - .2 + i * .15, .7)); names.forEach((n, i) => SHOW(tl, n, tE + i * .15));
    POP(tl, th, tPi);
    UNPOP(tl, th, tTr - .4); au.pose(tl, tTr - .3, 'point', .5); au.face(tl, tTr, 'look');
    lens.st.x = XS[0] + 60; lens.st.y = 150; lens.draw(); on(tl, lens, tTr, .4);
    XS.forEach((x, i) => { tl.to(lens.st, { x, y: 196, duration: .7, ease: 'power2.inOut', onUpdate: lens.draw }, tTr + .2 + i * 1.05); });
    XS.forEach((x, i) => { draw(tl, cracks[i], tLk + i * .45, .5); tl.to(cards[i], { opacity: .55, duration: .5 }, tLk + i * .45 + .3); popIn(tl, qs[i], tLk + i * .45 + .4); });
    tl.to(lens, { opacity: 0, duration: .4 }, tLk + .2); au.pose(tl, tLk + .4, 'stand', .6); au.nod(tl, tLk + 1.4, 2, 8);
  };

  // ── 脑子里的画面用久了，会悄悄地变成一尊偶像：一个人想着一幅柔和的画；时钟转了很多圈；画慢慢变成一尊灰色的石像，他对着它弯下腰去
  A.idolmind5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLo = OPT(AT, s, 'long', t0 + 1.4), tId = OPT(AT, s, 'idol', tLo + 2.6);
    ground(svg, 120, 880, GY, { a: .32 });
    const me = person(svg, { x: 330, y: GY, h: 200, op: 0 }); me.face(tl, 0, 'content', .01);
    const th = bubble(svg, 620, 160, 270, 190, 380, 196, { kind: 'think', c: SOFT });
    const soft = cardG(th.inner, 620, 150, 'sun', 150, 108); gsap.set(soft, { opacity: 1 });
    const st = statueG(th.inner, 620, 238, .95);
    const ck = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 160, cy: 110, r: 34, fill: 'rgba(20,20,24,.5)', stroke: SAND, 'stroke-width': 2.6 }, ck);
    const hand = P(ck, 'M160,110 L160,84', { c: LIGHT, w: 3 }), hand2 = P(ck, 'M160,110 L178,110', { c: SAND, w: 3 });
    const lId = L(svg, 620, 40, '一尊偶像', BADL, 28);
    me.show(tl, tE - .3); me.breathe(tl, tE, tId + 6); POP(tl, th, tE + .1);
    on(tl, ck, tLo - .2, .5); tl.to(hand, { rotation: 1440, svgOrigin: '160 110', duration: tId - tLo + .6, ease: 'none' }, tLo); tl.to(hand2, { rotation: 120, svgOrigin: '160 110', duration: tId - tLo + .6, ease: 'none' }, tLo);
    tl.to(soft, { opacity: 0, duration: 1.6, ease: 'sine.inOut' }, tLo + .6); tl.to(st, { opacity: 1, duration: 1.8, ease: 'sine.inOut' }, tLo + .9);
    fadeOut(tl, ck, tId + .4, .6); SHOW(tl, lId, tId + .2);
    me.pose(tl, tId + .3, 'bow', .9); me.face(tl, tId + .3, 'blank');
  };

  // ── 第二条诫命：不只是在外面给神造像（左边一个人拿锤子凿一块石头，凿出一尊像），也包括在心里给神造像（右边一个人想着一尊像）；两尊都打叉
  A.carve5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOu = OPT(AT, s, 'out', t0 + 5), tIn = OPT(AT, s, 'in', tOu + 3.5);
    ground(svg, 60, 460, GY, { a: .32 }); ground(svg, 540, 940, GY, { a: .32 }); P(svg, 'M500,90 L500,370', { c: '#6f6658', w: 1.6, op: .6 });
    const cv = person(svg, { x: 170, y: GY, h: 190, op: 0 }); cv.face(tl, 0, 'neutral', .01);
    const ham = held(mk('g', {}, cv.root)); P(ham, 'M0,0 L0,-34', { c: WOOD, w: 4 }); mk('rect', { x: -12, y: -46, width: 24, height: 14, rx: 2, fill: rgba(STONE, .4), stroke: STONE, 'stroke-width': 2 }, ham); cv.hold(ham, 1, 0, 0, 70);
    const block = mk('rect', { x: 268, y: GY - 120, width: 68, height: 120, rx: 4, fill: rgba(STONE, .25), stroke: STONE, 'stroke-width': 2.6, opacity: 0 }, svg);
    const st1 = statueG(svg, 302, GY, 1.05);
    const chips = [0, 1, 2, 3, 4].map(i => mk('path', { d: shardD(282, GY - 80, .8, i), fill: rgba(STONE, .5), stroke: STONE, 'stroke-width': 1, opacity: 0 }, svg));
    const th = person(svg, { x: 640, y: GY, h: 190, op: 0 }); th.face(tl, 0, 'content', .01); th.pose(tl, 0, 'think', .01);
    const tb = bubble(svg, 820, 160, 190, 170, 690, 196, { kind: 'think', c: SOFT }), st2 = statueG(tb.inner, 820, 230, .8); gsap.set(st2, { opacity: 1 });
    const lO = L(svg, 250, 52, '在外面造像', SOFT, 26), lI = L(svg, 750, 52, '在心里造像', SOFT, 26), x1 = xx(svg, 302, 160, 64), x2 = xx(svg, 820, 140, 64);
    cv.show(tl, tE - .3); cv.breathe(tl, tE, tIn + 6); on(tl, block, tE - .2, .6); th.show(tl, tE - .1); th.breathe(tl, tE, tIn + 6);
    // 凿：手臂一下一下地挥，石屑飞出来；石头变成一尊像
    for (let i = 0; i < 4; i++) { cv.to(tl, tOu - 1.2 + i * .45, .18, { a1: 120, e1: 40 }, 'power2.out'); cv.to(tl, tOu - 1.02 + i * .45, .2, { a1: 70, e1: 20 }, 'power2.in');
      tl.fromTo(chips[i], { opacity: 1, x: 0, y: 0 }, { opacity: 0, x: -30 + i * 14, y: -40 + i * 6, rotation: 90, svgOrigin: '282 280', duration: .6, ease: 'power2.out', immediateRender: false }, tOu - .98 + i * .45); }
    tl.to(block, { opacity: 0, duration: .8 }, tOu + .4); tl.to(st1, { opacity: 1, duration: .9 }, tOu + .5); SHOW(tl, lO, tOu + .2);
    POP(tl, tb, tIn - .2); SHOW(tl, lI, tIn + .2);
    popIn(tl, x1, tIn + 1.6); popIn(tl, x2, tIn + 1.9);
  };

  // ════════ 第二句 ════════
  // ── 陪着你把错误的想法走到底，让你自己撞上墙：奥古斯丁和“你”站在路口；他没说“你错了”（这句话打了叉）；
  //    两个人一起沿着路往前走，前面是一堵墙；“你”撞上了墙，愣住，明白过来；奥古斯丁在旁边点头
  A.walk5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNo = OPT(AT, s, 'not', t0 + 1.9), tWa = OPT(AT, s, 'walk', tNo + 2.2), tHi = OPT(AT, s, 'hit', tWa + 3);
    ground(svg, 60, 940, GY, { a: .3 });
    const road = DP(svg, `M110,${GY} L780,${GY}`, { c: SAND, w: 3, dash: '1' });
    const wall = mk('g', { opacity: 0 }, svg); mk('rect', { x: 790, y: GY - 230, width: 70, height: 230, fill: 'rgba(80,60,50,.35)', stroke: '#b89480', 'stroke-width': 2.6 }, wall);
    for (let r = 1; r < 8; r++) P(wall, `M790,${GY - r * 29} L860,${GY - r * 29}`, { c: '#b89480', w: 1.6, op: .7 });
    for (let r = 0; r < 8; r++) P(wall, `M${r % 2 ? 812 : 836},${GY - r * 29} L${r % 2 ? 812 : 836},${GY - (r + 1) * 29}`, { c: '#b89480', w: 1.6, op: .7 });
    const au = person(svg, { x: 150, y: GY, h: 196, op: 0, beard: true }); au.face(tl, 0, 'content', .01);
    const you = person(svg, { x: 240, y: GY, h: 186, op: 0 }); you.face(tl, 0, 'neutral', .01);
    const b = bub(svg, 160, 120, 150, 150, 186, '你错了'), xb = xx(svg, 160, 120, 60);
    const lW = L(svg, 640, 60, '撞上墙', BADL, 28), ex = at_(L(svg, 700, 116, '！', LIGHT, 50), 700, 100);
    au.show(tl, tE - .3); you.show(tl, tE - .2); au.breathe(tl, tE, tWa); you.breathe(tl, tE, tWa);
    POP(tl, b, AT('你错了') - .4); popIn(tl, xb, AT('你错了') + .4); UNPOP(tl, b, tWa - .5); tl.to(xb, { opacity: 0, duration: .4 }, tWa - .5);
    draw(tl, road, tWa - .3, 1); on(tl, wall, tWa + .4, .8);
    au.walk(tl, tWa, 600, tHi - tWa); you.walk(tl, tWa, 752, tHi - tWa); au.face(tl, tWa, 'smile');
    you.shakeBody(tl, tHi, .5, 1.6, 7); you.to(tl, tHi, .25, { lean: -14, head: -10 }, 'power2.out'); you.to(tl, tHi + .3, .5, { lean: 0, head: 0 }); you.face(tl, tHi, 'wow');
    sparkle(tl, svg, 776, GY - 150, tHi + .05, { n: 5, r: 34 }); SHOW(tl, lW, tHi + .1);
    popIn(tl, ex, tHi + 1); you.face(tl, tHi + 1, 'look'); you.turn(tl, tHi + 1.4, -1); au.nod(tl, tHi + 1.6, 2, 9); au.breathe(tl, tHi, tHi + 8); you.breathe(tl, tHi + 1, tHi + 8);
  };

  // ════════ 第四句 ════════
  // ── 人这只瓶子是会碎的：左边一只瓦罐，每说一样就多一道裂纹；右边一个人：会生病（发抖、冒汗）→ 会变老（弯腰，拄拐）→ 会失败（手里的纸打了叉，掉在地上）→ 彻底垮掉（倒在地上）
  A.fragile5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSi = OPT(AT, s, 'sick', t0 + 2.6), tOl = OPT(AT, s, 'old', tSi + 1), tFa = OPT(AT, s, 'fail', tOl + 1), tFl = OPT(AT, s, 'fall', tFa + 1);
    ground(svg, 80, 920, GY, { a: .32 });
    const jar = potG(svg, 230, GY, 0, 1.3);
    const cr = [[214, GY - 118, 1], [246, GY - 96, -1], [224, GY - 70, 1], [204, GY - 112, -1]].map(([x, y, k]) => DP(svg, crackD(x, y, k, 1.2), { c: '#3a2a22', w: 2.6 }));
    const me = person(svg, { x: 600, y: GY, h: 200, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const cane = staffG(me.root, 150); gsap.set(cane, { opacity: 0 }); me.hold(cane, 1, 2, 4, 0);
    const paper = held(mk('g', { opacity: 0 }, me.root)); mk('rect', { x: -2, y: -30, width: 34, height: 40, rx: 2, fill: 'rgba(242,227,194,.2)', stroke: LIGHT, 'stroke-width': 2 }, paper); text(paper, 15, -2, '✗', { s: 26, c: BADL, font: 'Noto Serif SC', wt: 700 });
    me.hold(paper, 2, 0, 0, 0);
    const labs = ['会生病', '会变老', '会失败', '彻底垮掉'].map((w, i) => L(svg, 600, 56, w, i === 3 ? BADL : SOFT, 28));
    on(tl, jar, tE - .3, .7); me.show(tl, tE - .2); me.breathe(tl, tE, tSi);
    const T = [tSi, tOl, tFa, tFl];
    T.forEach((t, i) => { draw(tl, cr[i], t, .4); SHOW(tl, labs[i], t); if (i) fadeOut(tl, labs[i - 1], t - .05, .3); });
    me.face(tl, tSi, 'tired'); me.sweat(tl, tSi, 1); me.shakeBody(tl, tSi, .8, .8, 8);
    me.pose(tl, tOl, { a1: 30, e1: 40, lean: 16, head: 14, curv: 10 }, .6); on(tl, cane, tOl, .4); me.face(tl, tOl + .1, 'worry');
    on(tl, paper, tFa - .3, .3); me.face(tl, tFa, 'sad');
    fadeOut(tl, cane, tFl, .3); me.pose(tl, tFl, 'lie', .8); me.face(tl, tFl + .3, 'sleep'); tl.to(paper, { opacity: 0, duration: .4 }, tFl);
    tl.to(jar, { opacity: .6, duration: .6 }, tFl + .4);
  };

  // ── 我们的身体会碎、计划会碎、家也会碎：三小段（一个人身上裂开、手里的计划撕成两半、一间屋子裂开，屋里两个人各走一边）；
  //    可是上面那团光没有跟着碎，也没有洒掉
  A.broken5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPl = OPT(AT, s, 'plan', t0 + 1.8), tHm = OPT(AT, s, 'home', tPl + 1.8), tGo = OPT(AT, s, 'god', tHm + 2.8), tSp = OPT(AT, s, 'spill', tGo + 2.4);
    ground(svg, 60, 940, GY, { a: .3 });
    const big = glow(svg, 500, 70, 150, { a: .85, rays: 14 });
    const p1 = person(svg, { x: 170, y: GY, h: 180, op: 0 }); p1.face(tl, 0, 'neutral', .01);
    const c1 = [[150, GY - 150, 1], [184, GY - 120, -1], [166, GY - 70, 1]].map(([x, y, k]) => DP(svg, crackD(x, y, k, 1), { c: BADL, w: 2.4 }));
    const p2 = person(svg, { x: 440, y: GY, h: 180, op: 0 }); p2.face(tl, 0, 'content', .01); p2.pose(tl, 0, 'give', .01);
    const pl = held(mk('g', { opacity: 0 }, p2.root));
    const plan = [0, 1].map(k => { const g = mk('g', {}, pl); mk('path', { d: k ? 'M24,-44 L50,-44 L50,6 L24,6 L28,-18 Z' : 'M-2,-44 L24,-44 L28,-18 L24,6 L-2,6 Z', fill: 'rgba(242,227,194,.2)', stroke: LIGHT, 'stroke-width': 2 }, g);
      P(g, k ? 'M30,-32 L44,-32 M30,-20 L44,-20 M30,-8 L42,-8' : 'M6,-32 L20,-32 M6,-20 L20,-20 M6,-8 L18,-8', { c: 'rgba(242,227,194,.75)', w: 1.6 }); return g; });
    p2.hold(pl, 1, -4, 0, 0);
    const hs = house(svg, 790, GY, 220, 150, { op: 0, rh: 60 });
    const pa = person(svg, { x: 760, y: GY, h: 120, op: 0 }), pb = person(svg, { x: 822, y: GY, h: 112, op: 0, dress: true, f: -1 }); pa.face(tl, 0, 'content', .01); pb.face(tl, 0, 'content', .01);
    const c3 = DP(svg, `M792,${GY - 206} l-10,30 l14,26 l-12,30 l10,28 l-8,34 l6,40 l-4,18`, { c: BADL, w: 3 });
    const labs = [L(svg, 170, 132, '身体', SOFT, 24), L(svg, 450, 132, '计划', SOFT, 24), L(svg, 790, 132, '家', SOFT, 24)];
    const lG = L(svg, 772, 76, '神没有跟着碎', GOLD, 26);   // 放在光的右边，不压在光上
    p1.show(tl, tE - .3); p2.show(tl, tE - .2); on(tl, pl, tE - .2, .5); tl.to(hs, { opacity: 1, duration: .7 }, tE - .1); pa.show(tl, tE); pb.show(tl, tE + .1);
    [p1, p2, pa, pb].forEach(p => p.breathe(tl, tE, tSp + 5));
    SHOW(tl, labs[0], t0 + .1); c1.forEach((c, i) => draw(tl, c, t0 + .4 + i * .3, .4)); p1.face(tl, t0 + .5, 'sad'); p1.to(tl, t0 + .6, .6, { head: 14, lean: 6 });
    SHOW(tl, labs[1], tPl); tl.to(plan[0], { x: -12, y: 26, rotation: -26, transformOrigin: '50% 100%', duration: .8, ease: 'power2.in' }, tPl + .3); tl.to(plan[1], { x: 16, y: 34, rotation: 30, transformOrigin: '50% 100%', duration: .8, ease: 'power2.in' }, tPl + .3);
    tl.to(pl, { opacity: 0, duration: .6 }, tPl + 1.1); p2.face(tl, tPl + .3, 'wow'); p2.pose(tl, tPl + 1.2, 'stand', .6); p2.face(tl, tPl + 1.2, 'sad');
    SHOW(tl, labs[2], tHm); draw(tl, c3, tHm + .2, .7); pa.face(tl, tHm + .5, 'sad'); pb.face(tl, tHm + .5, 'sad'); pa.turn(tl, tHm + .8, -1); pb.turn(tl, tHm + .8, 1);
    pa.walk(tl, tHm + 1, 726, .9); pb.walk(tl, tHm + 1, 858, .9);
    on(tl, big, tGo, 1.2); tl.to(big._rays, { rotation: 18, svgOrigin: '500 70', duration: 14, ease: 'none' }, tGo); SHOW(tl, lG, tGo + .5);
    tl.fromTo(big._disc, { scale: 1 }, { scale: 1.08, svgOrigin: '500 70', duration: 1.6, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, tSp);
  };

  // ── 你可以碎，神不会碎：一个人抱着膝盖坐着，胸口一颗裂开的心；裂纹爬满他全身；旁边一团光，安安稳稳；说到“托住你的那位也不会松手”，光挪到他底下，把他托住
  A.comfort5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tYo = OPT(AT, s, 'you', t0 + 3.9), tGo = OPT(AT, s, 'god', tYo + 1), tHo = OPT(AT, s, 'hold', tGo + 3);
    const gr = ground(svg, 140, 860, GY, { a: .32 });
    const lt = glow(svg, 720, 170, 120, { a: .9, rays: 12 });
    const me = person(svg, { x: 380, y: GY, h: 200, op: 0 }); me.pose(tl, 0, 'hugKnees', .01); me.face(tl, 0, 'sad', .01);
    const [cx, cy] = me.chestAt({ ...me.st, ...window.FIG.POSE.hugKnees(me) });
    const hb = mk('g', { opacity: 0 }, svg); mk('path', { d: HEART(cx + 16, cy - 10, 14), fill: rgba(ROSE, .45), stroke: ROSE, 'stroke-width': 1.8 }, hb); P(hb, `M${cx + 16},${cy - 16} l-4,8 l6,6 l-4,8`, { c: '#3a2024', w: 2 });
    const cr = [[cx - 34, cy - 60, 1], [cx + 22, cy - 30, -1], [cx - 10, cy + 20, 1], [cx + 40, cy + 30, -1]].map(([x, y, k]) => DP(svg, crackD(x, y, k, 1), { c: BADL, w: 2.2 }));
    const lY = L(svg, 360, 52, '你可以碎', BADL, 28), lG = L(svg, 720, 52, '神不会碎', GOLD, 28), lH = L(svg, 655, 330, '也不会松手', GOLD, 24);   // 光挪到人底下以后，字放在右边，不压在光上
    me.show(tl, tE - .3); on(tl, hb, tE, .5); me.breathe(tl, tE, tHo + 8);
    SHOW(tl, lY, tYo); cr.forEach((c, i) => draw(tl, c, tYo + .1 + i * .25, .4)); me.shakeBody(tl, tYo + .2, .8, .6, 6);
    on(tl, lt, tGo, 1); tl.to(lt._rays, { rotation: 20, svgOrigin: '720 170', duration: 14, ease: 'none' }, tGo); SHOW(tl, lG, tGo + .1);
    tl.to(lt, { x: -340, y: 186, duration: 1.8, ease: 'power2.inOut' }, tHo); tl.to(gr, { opacity: .1, duration: 1 }, tHo + .4);
    me.to(tl, tHo + .9, 1.4, { y: GY - 14 }, 'sine.inOut'); me.face(tl, tHo + 1.2, 'content'); tl.to(cr, { opacity: .35, duration: 1.2 }, tHo + 1.2); SHOW(tl, lH, tHo + .8);
  };

  // ── 即使你碎成一地，托着你的那一位也绝不会松手：一个人身上掉下一小块；接着整个人碎成一地；底下一团光亮起来，把碎片一起托起来
  A.held5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 330, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPc = OPT(AT, s, 'piece', t0 + 2), tFl = OPT(AT, s, 'floor', tPc + 4.4), tHo = OPT(AT, s, 'hold', tFl + 1.6);
    const gr = ground(svg, 220, 780, GY, { a: .32 });
    const lt = glow(svg, 500, GY + 6, 190, { a: .85 });
    const me = person(svg, { x: 500, y: GY, h: 200, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const [sx, sy] = me.chestAt();
    const pc = mk('path', { d: shardD(sx - 16, sy - 6, 1.2, 0), fill: rgba(CLAY, .5), stroke: LIGHT, 'stroke-width': 1.6, opacity: 0 }, svg);
    const shards = Array.from({ length: 11 }, (_, i) => { const k = i - 5, x = 500 + k * 15, y = GY - 60 - ((i * 37) % 90);
      const e = mk('path', { d: shardD(x, y, 1.3, i), fill: rgba(i % 3 ? LIGHT : CLAY, .45), stroke: LIGHT, 'stroke-width': 1.6, opacity: 0 }, svg); e._x = x; e._y = y; e._tx = 500 + k * 30; return e; });
    const pile = mk('g', {}, svg); shards.forEach(e => pile.appendChild(e));
    const lH = L(svg, 500, 52, '绝不会松手', GOLD, 28);
    me.show(tl, tE - .3); me.breathe(tl, tE, tHo + 6);
    me.face(tl, tPc, 'worry'); tl.fromTo(pc, { opacity: 1, x: 0, y: 0 }, { opacity: 1, x: -16, y: GY - sy - 8, rotation: 140, svgOrigin: `${sx - 16} ${sy - 6}`, duration: 1, ease: 'power2.in', immediateRender: false }, tPc + .3);
    // “碎成一地”：人蜷下去（不让人消失），碎片撒了一地；光从底下来，把人和碎片一起托起来
    me.pose(tl, tFl, 'hugKnees', .6); me.face(tl, tFl + .2, 'sad'); tl.to(pc, { opacity: 0, duration: .3 }, tFl);
    shards.forEach((e, i) => tl.fromTo(e, { opacity: 1, x: 0, y: 0 }, { opacity: 1, x: e._tx - e._x, y: GY - 8 - e._y - (i % 3) * 4, rotation: (i % 2 ? 1 : -1) * (60 + i * 20), svgOrigin: `${e._x} ${e._y}`, duration: .7 + (i % 4) * .08, ease: 'bounce.out', immediateRender: false }, tFl + .05));
    on(tl, lt, tHo, 1.2); tl.to(gr, { opacity: .1, duration: 1 }, tHo + .2); tl.to(pile, { y: -26, duration: 1.6, ease: 'sine.inOut' }, tHo + .5); me.to(tl, tHo + .5, 1.6, { y: GY - 26 }, 'sine.inOut'); me.face(tl, tHo + .8, 'content'); SHOW(tl, lH, AT('绝不会松手') - .4);
    tl.fromTo(lt._disc, { scale: 1 }, { scale: 1.08, svgOrigin: `500 ${GY + 6}`, duration: 1.8, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, tHo + 1.4);
  };

  // ════════ 第五句 ════════
  // ── “收敛”不是收敛脾气（左边一个人发脾气、冒着气，又压下去——打叉），是收拢、聚集（右边散了一地的小光点，一点一点聚到一起）
  A.temper5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 340, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTe = OPT(AT, s, 'temper', t0 + 5.6), tGa = OPT(AT, s, 'gather', tTe + 3.2);
    ground(svg, 80, 440, GY, { a: .32 }); ground(svg, 560, 920, GY, { a: .32 }); P(svg, 'M500,80 L500,350', { c: '#6f6658', w: 1.6, op: .6 });
    const an = person(svg, { x: 260, y: GY, h: 190, op: 0 }); an.face(tl, 0, 'neutral', .01);
    const steam = [0, 1, 2].map(i => mk('path', { d: `M${236 + i * 22},${GY - 214} q-8,-14 0,-26 q8,-12 0,-24`, fill: 'none', stroke: '#e0a08c', 'stroke-width': 2.6, 'stroke-linecap': 'round', opacity: 0 }, svg));
    const xT = xx(svg, 260, 120, 64);
    const dots = Array.from({ length: 12 }, (_, i) => { const a = i * 2.39, r = 60 + (i * 29) % 110, x = 740 + r * Math.cos(a) * 1.25, y = 200 + r * Math.sin(a) * .7;
      const c = mk('circle', { cx: n1(x), cy: n1(y), r: 7, fill: rgba(GOLD, .7), opacity: 0 }, svg); c._dx = n1(740 + 18 * Math.cos(i * .52) - x); c._dy = n1(200 + 18 * Math.sin(i * .52) - y); return c; });
    const core = glow(svg, 740, 200, 70, { a: .8 });
    const lT = L(svg, 260, 52, '收敛脾气', SOFT, 26), lG = L(svg, 740, 52, '收拢、聚集', GOLD, 26);
    an.show(tl, tE - .3); an.breathe(tl, tE, tGa + 6); on(tl, dots, tE - .2, .8);
    SHOW(tl, lT, tTe); an.face(tl, tTe, 'angry'); an.pose(tl, tTe, 'tense', .4); steam.forEach((e, i) => tl.fromTo(e, { opacity: 0, y: 6 }, { opacity: .9, y: -10, duration: .6, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, tTe + .1 + i * .15));
    an.face(tl, tTe + 1.1, 'neutral'); an.pose(tl, tTe + 1.1, 'stand', .6); popIn(tl, xT, tTe + 1.5);
    SHOW(tl, lG, tGa); dots.forEach((d, i) => tl.to(d, { x: d._dx, y: d._dy, duration: 1.4, ease: 'power2.inOut' }, tGa + .1 + i * .04)); on(tl, core, tGa + 1, 1);
  };

  // ── 支离放失：一个人一会儿往名声那里跑（左边领奖台上一只奖杯），一会儿往情欲那里跑（右边一颗心），一会儿往哲学那里跑（中间架子上一摞书）；
  //    最后整个人被扯成好几个影子，四分五裂
  A.scatter5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tFm = OPT(AT, s, 'fame', t0 + 3.6), tLu = OPT(AT, s, 'lust', tFm + 2), tPh = OPT(AT, s, 'phil', tLu + 2), tSp = OPT(AT, s, 'split', tPh + 2.4);
    ground(svg, 60, 940, GY, { a: .32 });
    const fame = mk('g', { opacity: 0 }, svg); mk('rect', { x: 90, y: GY - 50, width: 100, height: 50, fill: 'rgba(40,34,26,.6)', stroke: SAND, 'stroke-width': 2.4 }, fame);
    mk('path', { d: `M122,${GY - 104} L158,${GY - 104} Q158,${GY - 72} 140,${GY - 68} L140,${GY - 56} L152,${GY - 50} L128,${GY - 50} L140,${GY - 56} L140,${GY - 68} Q122,${GY - 72} 122,${GY - 104} Z`, fill: rgba(GOLD, .35), stroke: '#f3d38c', 'stroke-width': 2.2 }, fame);
    const lust = mk('path', { d: HEART(860, GY - 110, 30), fill: rgba(ROSE, .35), stroke: ROSE, 'stroke-width': 2.6, opacity: 0 }, svg);
    const phil = mk('g', { opacity: 0 }, svg); P(phil, `M440,150 L560,150`, { c: WOOD, w: 4 });
    [[452, 26, COOL], [480, 22, SAND], [504, 30, '#b8a0c8'], [536, 22, COOL]].forEach(([x, w, c]) => mk('rect', { x, y: 150 - 60, width: w - 4, height: 60, rx: 2, fill: rgba(c, .3), stroke: c, 'stroke-width': 2 }, phil));
    const lb = [L(svg, 140, GY - 130, '名声', GOLD, 24), L(svg, 860, GY - 166, '情欲', ROSE, 24), L(svg, 500, 64, '哲学', COOL, 24)];
    const me = person(svg, { x: 500, y: GY, h: 190, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const gh = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([dx, dy], i) => { const g = person(svg, { x: 500, y: GY, h: 190, op: 0, c: i % 2 ? '#c9b89a' : '#d8cbb0' }); g.face(tl, 0, 'worry', .01); g._d = [dx, dy]; return g; });
    on(tl, fame, tE - .3, .6); on(tl, lust, tE - .2, .6); on(tl, phil, tE - .1, .6); me.show(tl, tE - .2); me.breathe(tl, tE, tFm);
    SHOW(tl, lb[0], tFm); me.face(tl, tFm, 'happy'); me.walk(tl, tFm + .1, 250, 1.2); me.pose(tl, tFm + 1.3, 'reach', .4);
    SHOW(tl, lb[1], tLu); me.turn(tl, tLu, 1); me.walk(tl, tLu + .2, 770, 1.4); me.pose(tl, tLu + 1.6, 'reach', .4);
    SHOW(tl, lb[2], tPh); me.turn(tl, tPh, -1); me.walk(tl, tPh + .2, 520, 1); me.pose(tl, tPh + 1.2, 'reachUp', .4);
    me.face(tl, tSp - .3, 'worry'); me.fade(tl, tSp + .2, 0, .5);
    gh.forEach((g, i) => { g.set(tl, tSp, { x: 520 }); tl.to(g.outer, { opacity: .7, duration: .35 }, tSp); g.to(tl, tSp, 1.4, { x: 520 + g._d[0] * (150 + i * 20), y: GY + Math.min(0, g._d[1]) * 30, rot: g._d[0] * 16, lean: g._d[0] * 10 }, 'power2.out');
      g.pose(tl, tSp, i % 2 ? 'reach' : 'reachUp', .6); tl.to(g.outer, { opacity: .35, duration: 1.2 }, tSp + 1.2); });
  };

  // ════════ 第八句 ════════
  // ── 大的分得多，小的分得少？上面两团光：左边大、右边小。一对一对地换：大象/麻雀 → 大教会/小团契 → 大教堂/出租屋 → 有名的牧师/坐在最后一排的弟兄姊妹；
  //    中间一个人先听得笑起来，后来就笑不出来了
  A.share5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLa = OPT(AT, s, 'laugh', t0 + 2.8), tCh = OPT(AT, s, 'church', tLa + 4.5), tCa = OPT(AT, s, 'cath', tCh + 4.4), tPa = OPT(AT, s, 'pastor', tCa + 3);
    ground(svg, 60, 940, GY, { a: .3 });
    const gL = glow(svg, 250, 80, 120, { a: .8, rays: 12 }), gR = glow(svg, 750, 120, 36, { a: .8 });
    const view = person(svg, { x: 500, y: GY, h: 130, op: 0 }); view.face(tl, 0, 'neutral', .01);
    // 大象、麻雀
    const ele = mk('g', { opacity: 0 }, svg); mk('path', { d: `M150,${GY} L150,${GY - 70} Q140,${GY - 150} 220,${GY - 166} Q300,${GY - 176} 340,${GY - 140} Q372,${GY - 110} 372,${GY - 60} L372,${GY} M330,${GY} L330,${GY - 50} M190,${GY} L190,${GY - 56} M372,${GY - 100} Q400,${GY - 70} 392,${GY - 20}`, fill: 'rgba(160,160,170,.18)', stroke: '#b9b6b0', 'stroke-width': 3, 'stroke-linejoin': 'round' }, ele);
    mk('circle', { cx: 342, cy: GY - 132, r: 4, fill: '#b9b6b0' }, ele); P(ele, `M318,${GY - 150} Q300,${GY - 110} 322,${GY - 96}`, { c: '#b9b6b0', w: 2.4 });
    const bird = mk('g', { opacity: 0 }, svg); mk('path', { d: `M726,${GY - 30} Q740,${GY - 52} 764,${GY - 40} L782,${GY - 46} L770,${GY - 34} Q760,${GY - 18} 738,${GY - 20} Z`, fill: rgba(SAND, .35), stroke: SAND, 'stroke-width': 2.2 }, bird);
    P(bird, `M742,${GY - 20} L740,${GY} M752,${GY - 20} L754,${GY}`, { c: SAND, w: 2 });
    // 大教会、小团契
    const big = churchG(svg, 250, GY, 300, 170).g; gsap.set(big, { opacity: 0 });   // churchG 返回 {g,…}，要拿 .g 这个元素来淡入淡出
    const crowd = [180, 220, 260, 300, 330].map((x, i) => { const p = person(svg, { x, y: GY, h: 70 + (i % 2) * 6, op: 0, f: 1 }); p.face(tl, 0, 'content', .01); return p; });
    const tbl = mk('g', { opacity: 0 }, svg); P(tbl, `M700,${GY - 40} L800,${GY - 40} M716,${GY - 40} L716,${GY} M784,${GY - 40} L784,${GY}`, { c: WOOD, w: 3 });
    const few = [680, 750, 820].map((x, i) => { const p = person(svg, { x, y: GY, h: 92, op: 0, f: i === 2 ? -1 : 1, dress: i === 1 }); p.pose(tl, 0, 'sit', .01); p.face(tl, 0, 'content', .01); return p; });
    // 大教堂、出租屋
    const cath = churchG(svg, 250, GY, 260, 240).g; gsap.set(cath, { opacity: 0 });
    const room = roomG(svg, 750, GY, 110, 90);
    // 有名的牧师、最后一排
    const spot = mk('path', { d: `M255,-10 L170,${GY} L340,${GY} Z`, fill: 'rgba(255,240,200,.1)', opacity: 0 }, svg);
    const pas = person(svg, { x: 255, y: GY, h: 190, op: 0 }); pas.face(tl, 0, 'smile', .01);
    const pul = mk('g', { opacity: 0 }, svg); mk('path', { d: `M205,${GY} L215,${GY - 96} L295,${GY - 96} L305,${GY}`, fill: 'rgba(40,32,26,.92)', stroke: WOOD, 'stroke-width': 2.6 }, pul);
    const rows = mk('g', { opacity: 0 }, svg); [640, 700, 760, 820].forEach(x => P(rows, `M${x - 18},${GY - 30} L${x + 18},${GY - 30} M${x - 16},${GY - 30} L${x - 16},${GY} M${x + 16},${GY - 30} L${x + 16},${GY} M${x + 16},${GY - 30} L${x + 18},${GY - 64}`, { c: WOOD, w: 2.2, op: .8 }));
    const last = person(svg, { x: 760, y: GY - 2, h: 96, op: 0, f: -1, dress: true }); last.pose(tl, 0, 'sit', .01); last.face(tl, 0, 'content', .01);
    const pairs = [['大象', '麻雀'], ['大教会', '小团契'], ['大教堂', '出租屋'], ['有名的牧师', '最后一排']].map(([a, b]) => [L(svg, 430, 44, a, LIGHT, 24), L(svg, 750, 30, b, LIGHT, 24)]);
    const T = [t0, tCh, tCa, tPa];
    on(tl, [gL, gR], tE - .3, .8); view.show(tl, tE - .2); view.breathe(tl, tE, tPa + 8);
    // 第一对
    on(tl, ele, tE - .2, .6); on(tl, bird, tE - .1, .6); SHOW(tl, pairs[0][0], t0 + .1); SHOW(tl, pairs[0][1], t0 + .4);
    view.face(tl, tLa, 'laugh'); haha(tl, svg, 560, GY - 150, tLa, 1.6); view.shakeBody(tl, tLa, 1.4, .6, 6);
    // 换下一对
    const out1 = [ele, bird, ...pairs[0]], t1 = tCh - .3;
    tl.to(out1, { opacity: 0, duration: .4 }, t1); tl.to(big, { opacity: 1, duration: .6 }, tCh); crowd.forEach((p, i) => p.show(tl, tCh + .1 + i * .06, .5)); on(tl, tbl, tCh + .2, .5); few.forEach((p, i) => p.show(tl, tCh + .3 + i * .08, .5));
    SHOW(tl, pairs[1][0], tCh + .1); SHOW(tl, pairs[1][1], tCh + .6); view.face(tl, tCh, 'neutral');
    tl.to([big, tbl, ...pairs[1]], { opacity: 0, duration: .4 }, tCa - .3); crowd.forEach(p => p.fade(tl, tCa - .3, 0, .4)); few.forEach(p => p.fade(tl, tCa - .3, 0, .4));
    tl.to(cath, { opacity: 1, duration: .6 }, tCa); on(tl, room, tCa + .2, .6); SHOW(tl, pairs[2][0], tCa + .1); SHOW(tl, pairs[2][1], tCa + .6); view.face(tl, tCa, 'worry');
    tl.to([cath, room, ...pairs[2]], { opacity: 0, duration: .4 }, tPa - .3);
    on(tl, [pul, spot], tPa, .6); pas.show(tl, tPa + .1, .5); pas.pose(tl, tPa + .3, 'open', .6); pas.gesture(tl, tPa + .6, 2.4, .8);
    on(tl, rows, tPa + .2, .6); last.show(tl, tPa + .3, .5); SHOW(tl, pairs[3][0], tPa + .1); SHOW(tl, pairs[3][1], tPa + .8); view.face(tl, tPa + .6, 'sad');
  };

  // ════════ 第九句 ════════
  // ── 你在家里祷告、在医院的走廊里祷告：神不是分了一小块在那里（一小块光，打叉）——在这儿，是整个地在（一大团光）
  A.pray5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tP1 = OPT(AT, s, 'piece1', t0 + 1.5), tHo = OPT(AT, s, 'hosp', tP1 + 2.8), tP2 = OPT(AT, s, 'piece2', tHo + 2.3), tW1 = OPT(AT, s, 'whole1', tP2 + 3.7), tW2 = OPT(AT, s, 'whole2', tW1 + 2.3);
    ground(svg, 60, 460, GY, { a: .3 }); ground(svg, 540, 940, GY, { a: .3 });
    const home = roomG(svg, 250, GY, 320, 220, { bed: false });
    const win = mk('g', { opacity: 0 }, svg); P(win, `M300,${GY - 170} L370,${GY - 170} L370,${GY - 110} L300,${GY - 110} Z M335,${GY - 170} L335,${GY - 110}`, { c: SAND, w: 2.2 });
    const me1 = person(svg, { x: 220, y: GY, h: 170, op: 0 }); me1.pose(tl, 0, 'kneelPray', .01); me1.face(tl, 0, 'content', .01);
    const hall = mk('g', { opacity: 0 }, svg); P(hall, `M560,${GY - 230} L700,${GY - 150} L800,${GY - 150} L940,${GY - 230} M560,${GY} L700,${GY - 70} L800,${GY - 70} L940,${GY} M700,${GY - 150} L700,${GY - 70} M800,${GY - 150} L800,${GY - 70}`, { c: '#9fb0c8', w: 2.2, op: .8 });
    P(hall, `M600,${GY - 180} L600,${GY - 40} L640,${GY - 60} L640,${GY - 170} M900,${GY - 180} L900,${GY - 40} L860,${GY - 60} L860,${GY - 170}`, { c: '#9fb0c8', w: 2, op: .7 });
    const bench = mk('g', { opacity: 0 }, svg); P(bench, `M690,${GY - 50} L830,${GY - 50} M700,${GY - 50} L700,${GY} M820,${GY - 50} L820,${GY}`, { c: WOOD, w: 3 });
    const me2 = person(svg, { x: 760, y: GY - 6, h: 160, op: 0, dress: true }); me2.pose(tl, 0, 'sit', .01, { a1: 40, e1: 96, a2: 44, e2: 90, head: 16 }); me2.face(tl, 0, 'sleep', .01);
    const s1 = glow(svg, 290, GY - 150, 30, { a: .85 }), s2 = glow(svg, 820, GY - 160, 30, { a: .85 }), x1 = xx(svg, 290, GY - 140, 50), x2 = xx(svg, 820, GY - 150, 50);
    const w1 = glow(svg, 250, GY - 110, 220, { a: .6, rays: 12 }), w2 = glow(svg, 750, GY - 110, 220, { a: .6, rays: 12 });
    const lH = L(svg, 250, 52, '家里', SOFT, 24), lHo = L(svg, 750, 52, '医院的走廊', SOFT, 24), lW1 = L(svg, 250, 410, '整个地在', GOLD, 26), lW2 = L(svg, 750, 410, '整个地在', GOLD, 26);
    on(tl, [home, win], tE - .3, .7); me1.show(tl, tE - .2); me1.breathe(tl, tE, tW2 + 6); SHOW(tl, lH, t0 + .1);
    on(tl, s1, tP1, .5); popIn(tl, x1, tP1 + .8); fadeOut(tl, [s1, x1], tP1 + 2.2, .5);
    on(tl, [hall, bench], tHo - .2, .7); me2.show(tl, tHo); me2.breathe(tl, tHo, tW2 + 6); SHOW(tl, lHo, tHo + .1);
    on(tl, s2, tP2, .5); popIn(tl, x2, tP2 + .8); fadeOut(tl, [s2, x2], tP2 + 2.2, .5);
    on(tl, w1, tW1, 1.2); tl.to(w1._rays, { rotation: 18, svgOrigin: `250 ${GY - 110}`, duration: 12, ease: 'none' }, tW1); SHOW(tl, lW1, tW1 + .2); me1.face(tl, tW1 + .4, 'smile');
    on(tl, w2, tW2, 1.2); tl.to(w2._rays, { rotation: -18, svgOrigin: `750 ${GY - 110}`, duration: 12, ease: 'none' }, tW2); SHOW(tl, lW2, tW2 + .2); me2.to(tl, tW2 + .4, .8, { head: -4 }); me2.face(tl, tW2 + .5, 'content');
  };

  // ── 没有办法把神请到自己家里锁起来（左边：一个人把光关进屋里、挂上锁——光从墙缝里、屋顶上照出来，锁不住；“专用神”打叉）；
  //    另一方面，神在你身边不是打了折扣的神、也不是分给你的一小份（右边：一小块光打叉）——你面对的，是完全的神（一大团光把他整个照着）
  A.lock5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOw = OPT(AT, s, 'own', t0 + 4.5), tLo = OPT(AT, s, 'lock', tOw + 4.9), tPr = OPT(AT, s, 'priv', tLo + 3.4), tOt = OPT(AT, s, 'other', tPr + 2.2),
      tDi = OPT(AT, s, 'disc', tOt + 4.2), tSm = OPT(AT, s, 'small', tDi + 2), tWh = OPT(AT, s, 'whole', tSm + 3);
    ground(svg, 60, 460, GY, { a: .3 }); ground(svg, 540, 940, GY, { a: .3 }); P(svg, 'M500,80 L500,390', { c: '#6f6658', w: 1.6, op: .6 });
    const inLt = glow(svg, 230, GY - 80, 150, { a: .85, rays: 14 });
    const hs = house(svg, 230, GY, 210, 150, { op: 0, rh: 62 });
    const lk = padlock(svg, 300, GY - 60);
    const me = person(svg, { x: 380, y: GY, h: 170, op: 0, f: -1 }); me.face(tl, 0, 'neutral', .01);
    const lL = L(svg, 230, 40, '锁在自己家里？', SOFT, 24), lP = L(svg, 230, 404, '自家的专用神', BADL, 24), xP = xx(svg, 340, 412, 44);
    const you = person(svg, { x: 720, y: GY, h: 180, op: 0 }); you.face(tl, 0, 'neutral', .01);
    const sm = glow(svg, 800, GY - 200, 30, { a: .85 }), xS = xx(svg, 800, GY - 190, 50), lD = L(svg, 720, 40, '打了折扣的神？', SOFT, 24), lS = L(svg, 720, 76, '分给你的一小份？', SOFT, 22);
    const full = glow(svg, 720, GY - 120, 230, { a: .6, rays: 14 }), lW = L(svg, 720, 404, '完全的神', GOLD, 28);
    on(tl, inLt, tE - .3, .8); tl.to(hs, { opacity: 1, duration: .7 }, tE - .3); me.show(tl, tE - .2); me.breathe(tl, tE, tWh + 6); you.show(tl, tE - .1); you.breathe(tl, tE, tWh + 6);
    tl.to(inLt._rays, { rotation: 22, svgOrigin: `230 ${GY - 80}`, duration: 26, ease: 'none' }, tE);
    // 关门、上锁
    me.pose(tl, tLo - .2, 'reach', .5); SHOW(tl, lL, AT('自己家里') - .4); tl.to(lk, { opacity: 1, duration: .4 }, tLo + .5); me.pose(tl, tLo + 1, 'stand', .5); me.face(tl, tLo + 1.1, 'smile');
    tl.to(inLt, { scale: 1.35, svgOrigin: `230 ${GY - 80}`, duration: 1.6, ease: 'sine.inOut' }, tLo + 1.4); me.face(tl, tLo + 2.2, 'wow');
    SHOW(tl, lP, tPr); popIn(tl, xP, tPr + .8);
    on(tl, sm, tDi, .5); SHOW(tl, lD, tDi); popIn(tl, xS, tDi + .9); SHOW(tl, lS, tSm);
    fadeOut(tl, [sm, xS, lD, lS], tWh - .4, .4); on(tl, full, tWh, 1.4); tl.to(full._rays, { rotation: 20, svgOrigin: `720 ${GY - 120}`, duration: 12, ease: 'none' }, tWh); SHOW(tl, lW, AT(['完全的神', 1]) - .4);
    you.face(tl, tWh + .5, 'content'); you.to(tl, tWh + .5, .8, { head: -6 });
  };

  // ── 神不是一块蛋糕：桌上一个蛋糕，人一多就切得越来越小，每人只分到一小块 → 打叉；神照顾你，就像只照顾你一个人：每个人头上都是一整团光
  A.cake5 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCk = OPT(AT, s, 'cake', t0 + 3.7), tMo = OPT(AT, s, 'more', tCk + 1.4), tLe = OPT(AT, s, 'less', tMo + .8), tCa = OPT(AT, s, 'care', tLe + 1.7), tOn = OPT(AT, s, 'one', tCa + 1.1);
    ground(svg, 60, 940, GY, { a: .3 });
    const tbl = mk('g', { opacity: 0 }, svg); P(tbl, `M400,${GY - 70} L600,${GY - 70} M420,${GY - 70} L420,${GY} M580,${GY - 70} L580,${GY}`, { c: WOOD, w: 3.2 });
    const cake = mk('g', { opacity: 0 }, svg); mk('path', { d: `M440,${GY - 110} L440,${GY - 76} Q500,${GY - 62} 560,${GY - 76} L560,${GY - 110}`, fill: 'rgba(242,214,170,.22)', stroke: '#f2d6aa', 'stroke-width': 2.4 }, cake);
    mk('ellipse', { cx: 500, cy: GY - 110, rx: 60, ry: 14, fill: 'rgba(255,236,206,.3)', stroke: '#f2d6aa', 'stroke-width': 2.4 }, cake);
    const cuts = [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return DP(svg, `M500,${GY - 110} L${n1(500 + 58 * Math.cos(a))},${n1(GY - 110 + 13 * Math.sin(a))}`, { c: '#b8946a', w: 2 }); });
    const XS = [160, 290, 710, 840], ppl = XS.map((x, i) => { const p = person(svg, { x, y: GY, h: 168 - (i % 2) * 10, op: 0, f: x < 500 ? 1 : -1, dress: i === 2, kind: i === 3 ? 'child' : 'adult' }); p.face(tl, 0, 'content', .01); return p; });
    const slices = XS.map(x => { const e = mk('path', { d: `M${x + (x < 500 ? 22 : -22)},${GY - 110} l12,-4 l-4,10 Z`, fill: 'rgba(255,236,206,.5)', stroke: '#f2d6aa', 'stroke-width': 1.4, opacity: 0 }, svg); return e; });
    const xC = xx(svg, 500, GY - 140, 70), lC = L(svg, 500, 40, '神不是一块蛋糕', BADL, 26);
    const lights = XS.map(x => glow(svg, x, GY - 230, 66, { a: .9, rays: 10 }));
    on(tl, [tbl, cake], tE - .3, .7); ppl[0].show(tl, tE - .2); ppl.forEach(p => p.breathe(tl, tE, tOn + 6));
    SHOW(tl, lC, tCk);
    ppl.slice(1).forEach((p, i) => p.show(tl, tMo - .1 + i * .2, .5));
    cuts.forEach((c, i) => draw(tl, c, tLe + i * .1, .3)); slices.forEach((e, i) => on(tl, e, tLe + .5 + i * .1, .3)); ppl.forEach((p, i) => p.face(tl, tLe + .7 + i * .1, 'sad'));
    popIn(tl, xC, tCa - .4); tl.to([cake, ...cuts, ...slices], { opacity: .25, duration: .6 }, tCa);
    lights.forEach((g, i) => { on(tl, g, tCa + .3 + i * .15, 1); tl.to(g._rays, { rotation: 18, svgOrigin: `${XS[i]} ${GY - 230}`, duration: 10, ease: 'none' }, tCa); });
    ppl.forEach((p, i) => { p.face(tl, tOn + i * .1, 'happy'); p.to(tl, tOn + i * .1, .7, { head: -10 }); });
  };
})();
