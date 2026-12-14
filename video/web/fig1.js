// 第一讲开头（视频01：开头与这本书不好读）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13/16/17/20.js（FIG13H … FIG20H）和 fig7.js（FIG7H）的画法；
// 挂到 window.ANIMS 上，self1_ax.js 里的旁白卡用 { anim: '名字', s: {at, 各步的时刻…} }（aside.js）。
// 神只画成光。例子都是真实的事（日常生活、奥古斯丁自己写下的事），不用神话。字（小标签、气泡里的话）都等说到的时候才出来。
(function () {
  const { mk, text } = window.AH;
  const { person, baby, ground, bubble, POP, UNPOP, sparkle, base, OPT, desk, chair } = window.FIG;
  const { fadeOut, crown, heartG, lab } = window.FIG13H;
  const { tEnter, P, on, sofaG } = window.FIG16H;
  const { coinG, clockG, held, calendarG, openBookG } = window.FIG17H;
  const { L, phoneH, bookH } = window.FIG20H;
  const { drawOn, bub, qm, glowW, pulse } = window.FIG7H;
  const A = window.ANIMS;
  const GOLDT = '#f3d38c', SOFTT = '#cdbfa3';
  // 五角星（中心 (x, y)，外半径 r）
  const starD = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ',' + (y + q * Math.sin(a)).toFixed(1); } return d + 'Z'; };
  // 一样东西 + 底下的小字，放在一个组里（_o 是中心，弹出来、飘走都用它）
  const item = (svg, x, y, word, draw) => { const g = mk('g', { opacity: 0 }, svg); draw(g, x, y); if (word) gsap.set(text(g, x, y + 46, word, { s: 20, c: SOFTT, font: 'LXGW WenKai', wt: 400 }), { opacity: 1 }); g._o = `${x} ${y}`; return g; };

  // ════════ 我们日常的祷告：“从下周一开始”“等我把这个视频看完再说” ════════
  // ── 一个人跪在小桌前，桌上一本打开的圣经，上头一团光：“主啊，让我好好读经，”——“……从下周一开始。”（日历：下周一）；
  //    他站起来走到沙发上坐下，拿起手机：“主啊，别让我再刷手机了，”——“……等我把这个视频看完再说。”
  //    手机里的视频（旁边放大的一块屏）：进度条走完一条，又接着下一条；墙上的钟一圈一圈地转
  A.pray1 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 352, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBi = OPT(AT, s, 'bible', t0 + 3), tMo = OPT(AT, s, 'monday', tBi + 1.1), tPh = OPT(AT, s, 'phone', tMo + 2.2), tVi = OPT(AT, s, 'video', tPh + 1.6), END = tVi + 3.2;
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = glowW(svg, 420, 58, 34, { a: .85, rays: 10 });
    const dk = mk('g', { opacity: 0 }, svg); desk(dk, 210, 340, GY - 74, GY);
    const bk = openBookG(svg, 275, GY - 88, 1);
    const me = person(svg, { x: 150, y: GY, h: 170, op: 0 }); me.pose(tl, 0, 'kneelPray', .01); me.face(tl, 0, 'content', .01);
    const so = sofaG(svg, 570, 770, GY - me.SH, GY); svg.appendChild(me.outer);   // 沙发画在人后面
    const cal = calendarG(svg, 440, 196, 3), calL = L(svg, 440, 262, '下周一', GOLDT, 22); cal.g._o = cal.o;
    const ck = clockG(svg, 950, 56, 24);
    const ph = phoneH(me.root); me.hold(ph, 1, 6, -4);
    // 放大的手机屏：一个视频，进度条
    const scr = mk('g', { opacity: 0 }, svg); scr._o = '880 196';
    mk('rect', { x: 806, y: 148, width: 148, height: 96, rx: 10, fill: 'rgba(20,24,36,.95)', stroke: '#9fb0d4', 'stroke-width': 2 }, scr);
    mk('path', { d: 'M868,176 L868,206 L894,191 Z', fill: 'rgba(207,224,255,.85)' }, scr);
    mk('rect', { x: 818, y: 224, width: 124, height: 5, rx: 2.5, fill: 'rgba(159,176,212,.3)' }, scr);
    const bar = mk('rect', { x: 818, y: 224, width: 124, height: 5, rx: 2.5, fill: '#eba27c' }, scr); gsap.set(bar, { scaleX: 0, svgOrigin: '818 226' });
    const link = P(svg, 'M716,240 L806,226', { c: 'rgba(159,176,212,.55)', w: 1.6, dash: '4 5', op: 0 });
    const b1 = bub(svg, 170, 112, 292, 158, 208, '主啊，让我好好读经，', { s: 24 }), b2 = bub(svg, 170, 112, 268, 158, 208, '……从下周一开始。', { s: 24, c: GOLDT });
    const b3 = bub(svg, 712, 96, 344, 664, 206, '主啊，别让我再刷手机了，', { s: 24 }), b4 = bub(svg, 712, 96, 394, 664, 206, '……等我把这个视频看完再说。', { s: 24, c: GOLDT });

    me.show(tl, tE - .2); me.breathe(tl, tE, END); on(tl, [dk, bk, so], tE - .3, .6); on(tl, lt, tE, .8); on(tl, ck.g, tE + .2, .6);
    pulse(tl, lt, tE + 1, 1.08, 2, .8);
    POP(tl, b1, tBi); me.talk(tl, tBi, 1.1);
    UNPOP(tl, b1, tMo - .15, .3); POP(tl, b2, tMo + .05); POP(tl, cal.g, tMo + .2); on(tl, calL, tMo + .4, .4); me.face(tl, tMo + .2, 'smile');
    // 站起来，走到沙发那边坐下
    me.pose(tl, tMo + .7, 'stand', .45); tl.to(bk, { opacity: .35, duration: .5 }, tMo + .8); UNPOP(tl, b2, tPh - .5, .35);
    me.walk(tl, tMo + 1.05, 660, Math.max(.9, tPh + .35 - (tMo + 1.05)), { stride: 58 });
    fadeOut(tl, [cal.g, calL], tPh - .3, .5);
    me.pose(tl, tPh + .4, 'sit', .45, { a1: 70, e1: 70, head: 16 }); on(tl, ph, tPh + .55, .3); tl.to(ph._lit, { opacity: 1, duration: .2 }, tPh + .8);
    tl.to(lt, { opacity: .45, duration: .8 }, tPh + .3);
    POP(tl, scr, tPh + .9); on(tl, link, tPh + 1, .4); POP(tl, b3, tPh + .45);
    UNPOP(tl, b3, tVi - .2, .3); POP(tl, b4, tVi); me.face(tl, tVi + .3, 'happy');
    // 一个视频看完，又接着下一个；钟一圈一圈地转
    for (let k = 0, t = tVi + .2; t < END - .2; k++, t += 1.25) { tl.set(bar, { scaleX: 0 }, t); tl.to(bar, { scaleX: 1, duration: 1.1, ease: 'none' }, t); }
    tl.to(ck.hand, { rotation: 720, svgOrigin: ck.o, duration: END - tVi, ease: 'none' }, tVi + .2);
  };

  // ════════ 每个阶段都在追：年少、二十多岁、老了 ════════
  // ── 一个小孩往前走，前头飘着他追的东西（成绩、快乐、爱情、别人的夸赞），走近一点，它们又往前飘一点；
  //    走着走着长成了大人，前头换成了金钱、面子、爱情；再走就老了，拄着拐杖，前头的东西都散了，头上一个问号；
  //    “这一切好像都在变化”：地上一条虚线箭头，三个阶段的人影淡淡地留在路上
  A.chase1 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 340, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGr = OPT(AT, s, 'grade', t0 + 3.6), tFu = OPT(AT, s, 'fun', tGr + 1.1), tLo = OPT(AT, s, 'love', tFu + .8), tPr = OPT(AT, s, 'praise', tLo + .7),
      tAd = OPT(AT, s, 'adult', tPr + 1.4), tMn = OPT(AT, s, 'money', tAd + 3.3), tFa = OPT(AT, s, 'face', tMn + 1.1), tL2 = OPT(AT, s, 'love2', tFa + 1.1),
      tOl = OPT(AT, s, 'old', tL2 + .8), tLs = OPT(AT, s, 'lost', tOl + .8), tCh = OPT(AT, s, 'change', tLs + 2.4), END = tCh + 2;
    ground(svg, 40, 960, GY, { a: .3 });
    const kid = person(svg, { x: 90, y: GY, h: 118, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'smile', .01);
    const man = person(svg, { x: 330, y: GY, h: 172, op: 0 }); man.face(tl, 0, 'neutral', .01);
    const old = person(svg, { x: 600, y: GY, h: 162, op: 0, beard: true, c: '#d9cfbd' }); old.pose(tl, 0, 'stand', .01, { curv: 16, lean: 14, head: 6, a1: 40, e1: 8 }); old.face(tl, 0, 'tired', .01);
    const cane = mk('path', { d: 'M0,-4 L4,64 M0,-4 q-8,-10 -16,-2', stroke: '#d9cfbd', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, old.root); old.hold(cane, 1, 0, 0);
    // 三个阶段的小字（地面下面）
    const sl = [[210, '年少', t0], [465, '二十多岁', tAd], [690, '老了', tOl]].map(([x, w, t]) => { const e = L(svg, x, GY + 34, w, GOLDT, 22); on(tl, e, t + .1, .5); return e; });
    // 追的东西
    const paper = (g, x, y) => { mk('rect', { x: x - 17, y: y - 22, width: 34, height: 42, rx: 3, fill: 'rgba(246,239,224,.16)', stroke: '#f1e8d6', 'stroke-width': 2 }, g); gsap.set(text(g, x, y + 5, '100', { s: 15, c: '#eba27c', font: 'Noto Serif SC', wt: 700 }), { opacity: 1 }); };
    const balloon = (g, x, y) => { mk('ellipse', { cx: x, cy: y - 6, rx: 16, ry: 20, fill: 'rgba(235,162,124,.35)', stroke: '#eba27c', 'stroke-width': 2 }, g); P(g, `M${x},${y + 14} q-6,10 0,18 t0,16`, { c: '#cdbfa3', w: 1.4 }); };
    const heart = (g, x, y) => { gsap.set(heartG(g, x, y, 12, { fill: 'rgba(229,140,150,.45)', c: '#e58c96' }), { opacity: 1 }); };
    const star = (g, x, y) => { mk('path', { d: starD(x, y, 18), fill: 'rgba(242,211,140,.35)', stroke: GOLDT, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g); };
    const coins = (g, x, y) => { [[-10, 8], [8, 8], [-1, -6]].forEach(([dx, dy]) => gsap.set(coinG(g, x + dx, y + dy, 10), { opacity: 1 })); };
    const crn = (g, x, y) => { gsap.set(crown(g, x, y + 6, .8), { opacity: 1 }); };
    const kidI = [[370, 190, '成绩', paper, tGr], [440, 146, '快乐', balloon, tFu], [510, 192, '爱情', heart, tLo], [580, 144, '夸赞', star, tPr]].map(([x, y, w, f, t]) => ({ g: item(svg, x, y, w, f), t }));
    const manI = [[610, 194, '金钱', coins, tMn], [690, 146, '面子', crn, tFa], [770, 194, '爱情', heart, tL2]].map(([x, y, w, f, t]) => ({ g: item(svg, x, y, w, f), t }));
    const fly = (list, tEnd) => list.forEach(({ g, t }, i) => {
      POP(tl, g, t); tl.to(g, { x: 90, duration: Math.max(1.2, tEnd - t), ease: 'sine.inOut' }, t + .5);
      tl.to(g, { y: -7, duration: .9, yoyo: true, repeat: Math.max(1, Math.round((tEnd - t) / .9)) | 1, ease: 'sine.inOut' }, t + .3 + i * .2);
      tl.to(g, { opacity: 0, y: -40, duration: .7, ease: 'power2.in' }, tEnd + i * .08);
    });
    fly(kidI, tAd - .2); fly(manI, tOl);
    // 走：小孩 → 大人 → 老人
    kid.show(tl, tE - .2); kid.walk(tl, t0 + .3, 330, tAd - t0 - .3, { ease: 'none', stride: 30 }); kid.face(tl, tGr + .2, 'happy');
    tl.to(kid.outer, { opacity: 0, duration: .6 }, tAd - .2); man.show(tl, tAd - .3, .6);
    man.walk(tl, tAd + .1, 600, tOl - tAd - .1, { ease: 'none', stride: 46 }); man.face(tl, tMn + .2, 'tense'); man.face(tl, tL2 + .3, 'worry');
    tl.to(man.outer, { opacity: 0, duration: .6 }, tOl - .1); old.show(tl, tOl - .2, .6);
    const DW = Math.max(1.4, Math.min(2.4, tCh - tOl - .6)); old.walk(tl, tOl + .3, 690, DW, { ease: 'power1.out', stride: 20 });
    const q = qm(svg, 712, GY - 196, 54); POP(tl, q, tLs + .3); old.face(tl, tLs + .2, 'look');
    old.turn(tl, tOl + .4 + DW, -1); old.turn(tl, Math.max(tOl + 1.2 + DW, tCh + .3), 1);
    // 这一切都在变：三个阶段的人影留在路上，一条虚线箭头
    const arr = P(svg, `M140,${GY + 12} L760,${GY + 12} M748,${GY + 5} L760,${GY + 12} L748,${GY + 19}`, { c: 'rgba(226,189,118,.6)', w: 2, dash: '7 7', op: 0 });
    kid.to(tl, tCh - .3, .01, { x: 210 }); man.to(tl, tCh - .3, .01, { x: 465 });
    tl.to([kid.outer, man.outer], { opacity: .26, duration: .8 }, tCh); on(tl, arr, tCh + .2, .8); fadeOut(tl, q, tCh + .2, .5);
  };

  // ════════ 写传记：一般人把自己画得完美；奥古斯丁把自己的错都写出来 ════════
  // ── 左边一个人在画架前给自己画像：画上添了王冠、闪光（美化），“完美的人”；画上一块污点，他一抹，缩成一个小点（“小问题”）。
  //    右边奥古斯丁坐在桌前写书，头上一格一格亮出他自己写下的事：骗了母亲（母亲在岸边，船夜里开走了）、
  //    小时候偷梨（梨树下的小孩）、没结婚就和一个女人生了孩子。
  //    然后左边换成几个普通人，头上也是同样的几格——这就是我们普通人
  A.bio1 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 352, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPr = OPT(AT, s, 'pretty', t0 + 2.8), tPe = OPT(AT, s, 'perfect', tPr + 1.7), tSm = OPT(AT, s, 'small', tPe + 1.9), tAu = OPT(AT, s, 'aug', tSm + 2.2),
      tMo = OPT(AT, s, 'mom', tAu + 2.9), tSt = OPT(AT, s, 'steal', tMo + 1.4), tCh = OPT(AT, s, 'child', tSt + 1.7), tWh = OPT(AT, s, 'why', tCh + 2), tUs = OPT(AT, s, 'us', tWh + 1.8),
      tSa = OPT(AT, s, 'same', tUs + 2.1), END = tSa + 2;
    ground(svg, 40, 960, GY, { a: .3 });
    // ── 左：画自己
    const LG = mk('g', {}, svg); gsap.set(LG, { x: 180 });   // 先放在中间，奥古斯丁出来时挪到左边
    const ea = mk('g', { opacity: 0 }, LG); P(ea, `M262,${GY} L284,262 M338,${GY} L316,262 M300,${GY} L300,266`, { c: '#a08868', w: 3 });
    mk('rect', { x: 240, y: 112, width: 120, height: 150, rx: 3, fill: 'rgba(246,239,224,.1)', stroke: '#e2d6bd', 'stroke-width': 2.4 }, ea);
    const fr = mk('rect', { x: 236, y: 108, width: 128, height: 158, rx: 4, fill: 'none', stroke: GOLDT, 'stroke-width': 3, opacity: 0 }, LG);
    const por = mk('g', {}, LG); P(por, 'M280,168 a20,20 0 1,0 40,0 a20,20 0 1,0 -40,0', { c: '#e2d6bd', w: 2.2 }); P(por, 'M262,240 Q300,194 338,240', { c: '#e2d6bd', w: 2.2 });
    const smile = P(LG, 'M292,172 Q300,180 308,172', { c: GOLDT, w: 2, op: 0 });
    const cr = crown(LG, 300, 140, .55);
    const blot = mk('ellipse', { cx: 324, cy: 222, rx: 15, ry: 12, fill: '#3a2f2a', stroke: '#806a5a', 'stroke-width': 1.6, opacity: 0 }, LG); blot._o = '324 222';
    const pa = person(LG, { x: 150, y: GY, h: 166, op: 0 }); pa.pose(tl, 0, 'stand', .01, { a1: 70, e1: 40 }); pa.face(tl, 0, 'smile', .01);
    const br = held(mk('g', { opacity: 0 }, pa.root)); P(br, 'M0,0 L16,-22', { c: '#c9a46a', w: 2.6 }); P(br, 'M16,-22 L20,-28', { c: '#eba27c', w: 3.4 }); pa.hold(br, 1, 2, -2);
    const lP = L(LG, 428, 170, '完美的人', GOLDT, 22), lS = L(LG, 426, 240, '小问题', SOFTT, 20), lSk = P(LG, 'M342,224 L388,234', { c: 'rgba(205,191,163,.6)', w: 1.4, op: 0 });
    // ── 右：奥古斯丁写下自己的错
    const au = person(svg, { x: 640, y: GY, h: 168, op: 0, beard: true }); au.pose(tl, 0, 'sit', .01, { a1: 74, e1: 64, head: 14 }); au.face(tl, 0, 'neutral', .01);
    const ach = mk('g', { opacity: 0 }, svg); chair(ach, au, 640, GY, 1);
    const adk = mk('g', { opacity: 0 }, svg); desk(adk, 700, 860, GY - 76, GY);
    const abk = openBookG(svg, 780, GY - 90, 1.1);
    const bglow = glowW(svg, 780, GY - 92, 40, { a: .6, rays: 0 });
    const ql = held(mk('g', { opacity: 0 }, au.root)); P(ql, 'M0,0 L12,-30', { c: '#f1e8d6', w: 2 }); mk('path', { d: 'M6,-15 Q18,-27 12,-31 Q3,-24 6,-15 Z', fill: 'rgba(241,232,214,.3)', stroke: '#f1e8d6', 'stroke-width': 1.3 }, ql); au.hold(ql, 1, 2, -2);
    // 一格一格的小画：k = 0 骗母亲（岸边、夜里开走的船）/ 1 偷梨 / 2 没结婚生的孩子
    const panel = (par, k, cx, cy, live) => {
      const g = mk('g', { opacity: 0 }, par); g._o = `${cx} ${cy}`;
      mk('rect', { x: cx - 66, y: cy - 50, width: 132, height: 100, rx: 8, fill: 'rgba(14,16,24,.92)', stroke: 'rgba(226,189,118,.7)', 'stroke-width': 2 }, g);
      const gy = cy + 38;
      if (k === 0) {
        mk('circle', { cx: cx + 44, cy: cy - 30, r: 6, fill: '#f1e8d6', opacity: .85 }, g);
        P(g, `M${cx - 4},${gy - 2} q8,-4 16,0 t16,0 t16,0 t16,0`, { c: '#8fb8d8', w: 1.6 });
        const m = person(g, { x: cx - 36, y: gy, h: 50, dress: true, veil: true, op: 1 }); m.pose(tl, 0, 'up', .01); m.face(tl, 0, 'sad', .01);
        const bt = mk('g', {}, g); P(bt, `M${cx + 6},${gy - 6} L${cx + 34},${gy - 6} L${cx + 28},${gy + 1} L${cx + 12},${gy + 1} Z M${cx + 20},${gy - 6} L${cx + 20},${gy - 36} L${cx + 34},${gy - 12} Z`, { c: '#e2d6bd', w: 1.6 });
        if (live) tl.fromTo(bt, { x: -10 }, { x: 14, duration: 4, ease: 'sine.inOut', immediateRender: false }, live);
      } else if (k === 1) {
        P(g, `M${cx + 22},${gy} L${cx + 22},${gy - 38}`, { c: '#a08868', w: 3 });
        mk('ellipse', { cx: cx + 22, cy: gy - 54, rx: 32, ry: 22, fill: 'rgba(110,150,100,.3)', stroke: '#8fbf8a', 'stroke-width': 1.8 }, g);
        [[8, -52], [34, -60], [26, -44]].forEach(([dx, dy]) => mk('path', { d: `M${cx + dx},${gy + dy - 6} Q${cx + dx + 5},${gy + dy + 4} ${cx + dx},${gy + dy + 5} Q${cx + dx - 5},${gy + dy + 4} ${cx + dx},${gy + dy - 6} Z`, fill: '#d9c46a' }, g));
        const c = person(g, { x: cx - 26, y: gy, h: 42, kind: 'child', op: 1 }); c.pose(tl, 0, 'reachUp', .01); c.face(tl, 0, 'grin', .01);
      } else {
        const w = person(g, { x: cx - 18, y: gy, h: 52, dress: true, op: 1 }); w.pose(tl, 0, 'cradle', .01); w.face(tl, 0, 'smile', .01);
        const b = baby(w.root, { r: 4 }); w.hold(b, 'e1', 0, -3.4, 0, 1);
        const m = person(g, { x: cx + 28, y: gy, h: 56, f: -1, op: 1 }); m.face(tl, 0, 'neutral', .01);
      }
      return g;
    };
    const PX = [575, 725, 875], pans = PX.map((x, k) => panel(svg, k, x, 100, k === 0 ? tMo + .3 : 0));
    const pl = [['欺骗母亲', tMo], ['偷东西', tSt], ['未婚生孩子', tCh]].map(([w, t], k) => { const e = L(svg, PX[k], 172, w, SOFTT, 20); on(tl, e, t + .3, .4); return e; });
    // ── 左边换成几个普通人，头上也是同样的几格
    const US = [[120, 158, {}], [220, 150, { dress: true }], [320, 164, {}]].map(([x, h, o]) => { const p = person(svg, { x, y: GY, h, op: 0, ...o }); p.face(tl, 0, 'worry', .01); return p; });
    const minis = US.map((p, k) => { const x = [120, 220, 320][k], y = [102, 88, 102][k], w = mk('g', { transform: `translate(${x},${y}) scale(.55) translate(${-PX[k]},${-100})` }, svg); return panel(w, k, PX[k], 100, 0); });
    const uL = L(svg, 220, GY + 32, '我们普通的人', GOLDT, 22);

    // 时间轴
    on(tl, ea, tE - .3, .6); pa.show(tl, tE - .2); on(tl, br, tE, .3); pa.breathe(tl, tE, tAu);
    drawOn(tl, por, t0 + .3, 1); for (let t = t0 + .4; t < tAu - .6; t += 1.6) pa.to(tl, t, .4, { e1: 70 }), pa.to(tl, t + .5, .5, { e1: 40 });
    POP(tl, cr, tPr + .1); on(tl, smile, tPr + .3, .4); sparkle(tl, svg, 300, 150, tPr + .5, { r: 30 }); on(tl, fr, tPr + .6, .6); pa.face(tl, tPr + .3, 'happy');
    on(tl, lP, tPe + .1, .5);
    POP(tl, blot, tSm + .1); pa.face(tl, tSm + .2, 'wow'); pa.to(tl, tSm + .6, .3, { a1: 84, e1: 20 }); tl.to(blot, { scale: .18, svgOrigin: blot._o, duration: .6, ease: 'power2.inOut' }, tSm + .8); pa.face(tl, tSm + 1.1, 'grin'); on(tl, [lS, lSk], tSm + .7, .4);
    tl.to(LG, { x: 0, opacity: .28, duration: .8, ease: 'power2.inOut' }, tAu - .2);
    au.show(tl, tAu - .2); on(tl, [ach, adk, abk, ql], tAu - .3, .6); au.breathe(tl, tAu, END);
    for (let t = tAu + .4; t < END - .5; t += 1.2) au.to(tl, t, .35, { e1: 74 }), au.to(tl, t + .45, .4, { e1: 60 });
    pans.forEach((g, k) => POP(tl, g, [tMo, tSt, tCh][k] + .05)); au.face(tl, tMo + .2, 'sad');
    on(tl, bglow, tWh + .2, .8); pulse(tl, bglow, tWh + .9, 1.15, 1, .6);
    tl.to(LG, { opacity: 0, duration: .5 }, tUs - .3); US.forEach((p, k) => p.show(tl, tUs + k * .15)); on(tl, uL, tUs + .5, .5);
    minis.forEach((g, k) => POP(tl, g, tSa + .1 + k * .2)); US.forEach((p, k) => p.face(tl, tSa + .2 + k * .2, 'sad'));
  };

  // ════════ 翻开第一页就合上：很多人，也包括我 ════════
  // ── 三个人坐着读书，头上冒问号（全是奇怪的问题），一个接一个把书合上；右边“我”也合上了，
  //    手托着下巴想：“不先做一个自我介绍吗？”
  A.close1 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 350, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMe = OPT(AT, s, 'me', t0 + 2.8), tTh = OPT(AT, s, 'think', tMe + 1.6), tIn = OPT(AT, s, 'intro', tTh + 1.1), END = tIn + 2.4;
    ground(svg, 40, 960, GY, { a: .3 });
    const READ = { a1: 62, e1: 86, a2: 54, e2: 98, head: 12 }, LAP = { a1: 30, e1: 56, a2: 24, e2: 60, head: 2 };
    const ppl = [[150, 150, {}], [300, 146, { dress: true }], [450, 154, {}], [730, 160, {}]].map(([x, h, o], i) => {
      const ch = mk('g', { opacity: 0 }, svg); const p = person(svg, { x, y: GY, h, op: 0, ...o }); chair(ch, p, x, GY, 1);
      p.pose(tl, 0, 'sit', .01, READ); p.face(tl, 0, 'neutral', .01);
      const ob = bookH(p.root, .5); p.hold(ob, 1, 8, -6);
      const cb = held(mk('g', { opacity: 0 }, p.root)); mk('rect', { x: -12, y: -16, width: 24, height: 30, rx: 2, fill: 'rgba(110,60,50,.75)', stroke: '#e2d6bd', 'stroke-width': 1.8 }, cb); p.hold(cb, 1, 6, -2);
      return { p, ch, ob, cb, x, h };
    });
    const qs = ppl.map(({ x, h }) => qm(svg, x + 16, GY - h * .66 - 64, 40));
    const lM = L(svg, 300, GY + 32, '很多人', SOFTT, 22), lI = L(svg, 730, GY + 32, '我', GOLDT, 24);
    const th = bubble(svg, 560, 104, 340, 74, 712, 200, { kind: 'think', t: '不先做一个自我介绍吗？', s: 26, c: '#b9c6da' });
    const close = ({ p, ob, cb }, t) => {
      tl.to(ob.firstChild, { scaleX: .15, svgOrigin: '0 0', duration: .22, ease: 'power2.in' }, t); fadeOut(tl, ob, t + .18, .1); on(tl, cb, t + .16, .12);
      p.pose(tl, t + .3, 'sit', .5, LAP); p.face(tl, t + .3, 'tired');
    };
    ppl.forEach(({ p, ch, ob }, i) => { on(tl, ch, tE - .3, .6); p.show(tl, tE - .2); on(tl, ob, tE, .3); p.breathe(tl, tE, END); });
    qs.forEach((q, i) => { POP(tl, q, tE + .3 + i * .35); tl.to(q, { y: -6, duration: .7, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tE + .9 + i * .35); });
    ppl.slice(0, 3).forEach((o, i) => { const t = t0 + .5 + i * .5; close(o, t); fadeOut(tl, qs[i], t + .1, .4); });
    on(tl, lM, t0 + .6, .5);
    close(ppl[3], tMe + .2); fadeOut(tl, qs[3], tMe + .3, .4); on(tl, lI, tMe + .3, .5);
    const me = ppl[3].p; me.pose(tl, tTh + .1, 'sit', .5, { a1: 30, e1: 56, a2: 150, e2: 150, head: -10 }); me.face(tl, tTh + .2, 'look');
    POP(tl, th, tIn);
  };
})();
