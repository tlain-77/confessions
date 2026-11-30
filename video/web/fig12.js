// 第十讲（卷一第六章下 · 宁愿不理解而找到你）里每一个例子的火柴人动画。
// 火柴人、婴儿和各种画法都用 fig.js（window.FIG）和 anim.js（window.AH）的；挂到 window.ANIMS 上，场景表 self12_lec.js 里用 anim: '名字'。
// 神不画成人：只画成光（glow）。比方里的人（母亲、法官、学者、建房子的人）照常画成人。
(function () {
  const { mk, text, DRAW, SHOW, GOLD, PAPER } = window.AH;
  const { person, baby, stroke, pen, ground, glow, bubble, POP, UNPOP, POPT, hearts, zzz, sparkle, label, HEART, BOTTLE, DROP, rgba, WARM, ROSE,
    base, OPT, desk, chair, thread, flow } = window.FIG;
  const A = window.ANIMS;
  const hide = (...els) => gsap.set(els, { opacity: 0 });
  const fadeIn = (tl, e, t, d = .7, o = 1) => tl.to(e, { opacity: o, duration: d }, t);
  const fadeOut = (tl, e, t, d = .6) => tl.to(e, { opacity: 0, duration: d }, t);
  const lab = (par, x, y, t, o = {}) => { const e = label(par, x, y, t, { s: o.s || 24, c: o.c || '#b5aa96' }); gsap.set(e, { opacity: 0 }); return e; };
  const X = (par, x, y, s = 40) => { const e = label(par, x, y, '✗', { s, c: '#e0a08c', font: 'Noto Serif SC', wt: 700 }); gsap.set(e, { opacity: 0 }); return e; };
  const OK = (par, x, y, s = 40) => { const e = label(par, x, y, '✓', { s, c: '#9fd39a', font: 'Noto Serif SC', wt: 700 }); gsap.set(e, { opacity: 0 }); return e; };
  const QM = (par, x, y, s = 60, c = '#c9d6ea') => { const e = label(par, x, y, '？', { s, c, font: 'Noto Serif SC', wt: 700 }); gsap.set(e, { opacity: 0 }); return e; };
  // 小摇篮（篮子 + 两条腿），中心 x、地面 gy
  const crib = (par, x, gy, w = 170, o = {}) => stroke(par, `M${x - w / 2},${gy - 96} Q${x},${gy - 34} ${x + w / 2},${gy - 96} M${x - w / 2 - 8},${gy - 96} L${x + w / 2 + 8},${gy - 96} M${x - w * .32},${gy - 62} L${x - w * .42},${gy} M${x + w * .32},${gy - 62} L${x + w * .42},${gy}`, { c: o.c || '#cdbfa3', w: 3 });
  // 月牙 + 几颗星
  const moon = (par, x, y, r = 22) => { const g = mk('g', { opacity: 0 }, par); mk('path', { d: `M${x + r * .3},${y - r} A${r},${r} 0 1 0 ${x + r * .3},${y + r} A${r * .78},${r * .78} 0 1 1 ${x + r * .3},${y - r} Z`, fill: 'rgba(240,226,180,.75)' }, g);
    [[-70, 20, 2], [-40, -26, 1.6], [46, 30, 1.8], [-100, -10, 1.4]].forEach(([dx, dy, rr]) => mk('circle', { cx: x + dx, cy: y + dy, r: rr, fill: '#fff4d6', opacity: .8 }, g)); return g; };
  // 圆形小徽章（图标 + 下面一行字）
  const badge = (par, x, y, d, t, o = {}) => { const g = mk('g', { opacity: 0 }, par);
    mk('circle', { cx: x, cy: y, r: o.r || 32, fill: 'rgba(226,189,118,.12)', stroke: o.c || GOLD, 'stroke-width': 2.2 }, g);
    mk('path', { d, fill: 'none', stroke: o.ic || '#f2e3c2', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    if (t) text(g, x, y + (o.r || 32) + 30, t, { s: o.s || 21, c: o.tc || '#e8d9b8', font: 'LXGW WenKai', wt: 400 }); return g; };

  // ── 为记不得的事感谢神：左边一个人，头上一个个徽章冒出来（考上了、病好了、找到工作了），他举手感谢 → “记不得的事呢？”徽章暗下去，
  // 头上一个问号 → 右边夜里：母亲抱着婴儿喂奶、换尿布、半夜抱着走来走去（窗外月亮，钟三点）→ “一点都不记得”：左边那人的泡泡是空的
  // → “都真真实实地发生过” → 上面亮起光：在那些记不得的日子里，神都在
  A.unremembered = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 410;
    const t0 = AT(s.at), tExam = OPT(AT, s, 'exam', t0 + 2), tHeal = OPT(AT, s, 'heal', tExam + .9), tJob = OPT(AT, s, 'job', tHeal + .9), tAsk = OPT(AT, s, 'ask', tJob + 1.4),
      tFeed = OPT(AT, s, 'feed', tAsk + 3), tDiaper = OPT(AT, s, 'diaper', tFeed + 1), tNight = OPT(AT, s, 'night', tDiaper + 1.2), tNone = OPT(AT, s, 'none', tNight + 3),
      tReal = OPT(AT, s, 'real', tNone + 1.4), tGod = OPT(AT, s, 'god', tReal + 4);
    ground(svg, 30, 400, GY, { a: .38 }); ground(svg, 470, 970, GY, { a: .38 });
    const div = stroke(svg, `M440,90 L440,${GY}`, { c: '#8f8270', w: 1.4, op: .4 });
    const hL = lab(svg, 215, 40, '记得的事', { s: 26, c: WARM }), hR = lab(svg, 720, 40, '记不得的日子', { s: 26, c: '#c9d6ea' });
    // 左：我 + 三个徽章
    const me = person(svg, { x: 215, y: GY, h: 200, op: 0 }); me.face(tl, 0, 'smile', .01);
    const B = [badge(svg, 95, 112, 'M80,104 h30 v18 h-30 Z M88,122 l-4,10 M102,122 l4,10', '考上了'),
      badge(svg, 215, 112, 'M215,96 v32 M199,112 h32', '病好了', { ic: '#9fd39a' }),
      badge(svg, 335, 112, 'M318,106 h34 v22 h-34 Z M328,106 v-7 h14 v7', '找到工作了')];
    const myQ = bubble(svg, 330, 250, 130, 74, 248, 222, { kind: 'think' }); const qIn = label(myQ.inner, 330, 268, '？', { s: 46, c: '#c9d6ea', font: 'Noto Serif SC', wt: 700 });
    const lNone = lab(svg, 330, 316, '一点都不记得', { s: 22, c: '#c9d6ea' });
    // 右：夜里，母亲抱着婴儿
    const mo = moon(svg, 925, 92);
    const clock = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 520, cy: 110, r: 26, fill: 'rgba(20,20,26,.6)', stroke: '#cdbfa3', 'stroke-width': 2.2 }, clock);
    mk('path', { d: 'M520,110 L520,94 M520,110 L532,110', stroke: '#f2e3c2', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, clock); text(clock, 520, 158, '凌晨三点', { s: 19, c: '#b5aa96', font: 'LXGW WenKai', wt: 400 });
    const cr = crib(svg, 600, GY, 150); hide(cr);
    const mom = person(svg, { x: 760, y: GY, h: 220, dress: true, op: 0, f: -1 }); mom.face(tl, 0, 'smile', .01); mom.pose(tl, 0, 'cradle', .01);
    const bb = baby(mom.root, { x: 0, y: 0, r: 13, rot: 20, face: 'content' }); mom.hold(bb.outer, 'e1', 0, -11, 0, 1);
    const bottle = mk('g', { opacity: 0 }, mom.root); BOTTLE(mk('g', { transform: 'scale(.55)' }, bottle)); mom.hold(bottle, 2, 6, -6, -60);
    const diaper = mk('g', { opacity: 0 }, svg); mk('path', { d: 'M640,300 L700,300 L690,332 Q670,348 650,332 Z', fill: 'rgba(246,239,224,.25)', stroke: '#f6efe0', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, diaper);
    const L1 = lab(svg, 720, GY + 36, '有人喂你', { s: 23, c: '#e8d9b8' }), L2 = lab(svg, 720, GY + 36, '有人给你换尿布', { s: 23, c: '#e8d9b8' }), L3 = lab(svg, 720, GY + 36, '有人半夜抱着你走来走去', { s: 23, c: '#e8d9b8' });
    const lReal = lab(svg, 720, 150, '都真真实实地发生过', { s: 28, c: WARM });
    const LX = 720, LY = 30; const light = glow(svg, LX, LY, 150, { rays: 14, a: .9 });
    const lGod = lab(svg, 720, 118, '神都在', { s: 34, c: GOLD });
    hide(lReal);
    // 左边：记得的事
    SHOW(tl, hL, OPT(AT, s, 'mem', t0)); me.show(tl, t0, .7); me.breathe(tl, t0, tGod + 6);
    [tExam, tHeal, tJob].forEach((t, i) => { tl.fromTo(B[i], { opacity: 0, scale: .5, svgOrigin: `${[95, 215, 335][i]} 112` }, { opacity: 1, scale: 1, duration: .5, ease: 'back.out(2)', immediateRender: false }, t); });
    me.face(tl, tExam, 'happy'); me.pose(tl, tJob + .3, 'up', .5); hearts(tl, svg, 215, 170, tJob + .5, 2, { s: 9 });
    // 记不得的事呢？
    tl.to(B, { opacity: .28, duration: .6 }, tAsk); me.pose(tl, tAsk, 'stand', .5); me.face(tl, tAsk + .1, 'look'); POP(tl, myQ, tAsk + .3);
    // 右边：夜里
    SHOW(tl, hR, tAsk + .6); tl.to(mo, { opacity: 1, duration: .8 }, tAsk + .6); tl.to(cr, { opacity: 1, duration: .6 }, tAsk + .7); mom.show(tl, tAsk + .8, .8); mom.breathe(tl, tAsk + .8, tGod + 6);
    tl.to(bottle, { opacity: 1, duration: .4 }, tFeed); SHOW(tl, L1, tFeed + .1); bb.face && bb.face(tl, tFeed + .2, 'suck');
    tl.to(bottle, { opacity: 0, duration: .3 }, tDiaper - .2); tl.to(L1, { opacity: 0, duration: .3 }, tDiaper - .2);
    tl.fromTo(diaper, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: .5, immediateRender: false }, tDiaper); sparkle(tl, svg, 670, 318, tDiaper + .5, { r: 22 }); SHOW(tl, L2, tDiaper + .1);
    tl.to([diaper, L2], { opacity: 0, duration: .4 }, tNight - .3); bb.face && bb.face(tl, tDiaper + .3, 'content');
    tl.to(clock, { opacity: 1, duration: .5 }, tNight); SHOW(tl, L3, tNight + .1); mom.face(tl, tNight, 'tired');
    mom.walk(tl, tNight + .4, 880, 1.3, { stride: 40 }); mom.walk(tl, tNight + 1.9, 640, 1.6, { stride: 40 }); mom.walk(tl, tNight + 3.7, 780, 1.2, { stride: 40 }); mom.turn(tl, tNight + 5.1, -1);
    bb.face && bb.face(tl, tNight + 1, 'sleep');
    // 一点都不记得
    SHOW(tl, lNone, tNone); me.face(tl, tNone, 'blank'); tl.to(qIn, { opacity: .5, duration: .4 }, tNone);
    // 都真真实实地发生过
    SHOW(tl, lReal, tReal); tl.to(L3, { opacity: 0, duration: .4 }, tReal);
    // 神都在
    tl.to([lReal, hR], { opacity: 0, duration: .5 }, tGod - .3); tl.to(light, { opacity: .95, duration: 1 }, tGod - .3); tl.to(light._rays, { rotation: 20, svgOrigin: `${LX} ${LY}`, duration: 16, ease: 'none' }, tGod - .3);
    SHOW(tl, lGod, OPT(AT, s, 'godin', tGod + .2)); mom.face(tl, tGod + .4, 'smile'); hearts(tl, svg, 740, 180, tGod + .6, 3, { s: 10, c: GOLD });
  };

  // ── 妇女的见证：左边奶奶坐着讲，孩子坐在地上听，奶奶的泡泡里是摇篮里的小婴儿 → “听了她们的话，才相信”
  // → 右边法庭：高高的审判席，一个妇人在作证，法官摆摆手（✗ 不太看重）→ 奥古斯丁：我的过去就靠她们的证词（✓）
  // → 复活节的早晨：一座坟墓，石头滚开了，里面是空的，太阳刚出来；两个妇人走来往里看，转身跑去报信
  A.witness = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 410;
    const t0 = AT(s.at), tBel = OPT(AT, s, 'believe', t0 + 2.6), tCourt = OPT(AT, s, 'court', tBel + 2), tMine = OPT(AT, s, 'mine', tCourt + 3),
      tEaster = OPT(AT, s, 'easter', tMine + 3.4), tTomb = OPT(AT, s, 'tomb', tEaster + 1.6), tTell = OPT(AT, s, 'tell', tTomb + 1.8);
    ground(svg, 30, 420, GY, { a: .38 }); ground(svg, 470, 970, GY, { a: .38 });
    stroke(svg, `M445,90 L445,${GY}`, { c: '#8f8270', w: 1.4, op: .4 });
    // 左：奶奶和孩子
    const gm = person(svg, { x: 170, y: GY, h: 200, dress: true, veil: true, op: 0 }); gm.pose(tl, 0, 'sit', .01); gm.face(tl, 0, 'smile', .01);
    const ch = chair(svg, gm, 170, GY, 1); hide(ch);
    const kid = person(svg, { x: 330, y: GY, h: 125, kind: 'child', hair: true, op: 0, f: -1 }); kid.pose(tl, 0, 'sitFloor', .01); kid.face(tl, 0, 'look', .01);
    const say = bubble(svg, 230, 120, 190, 104, 196, 200);
    const scr = crib(say.inner, 230, 158, 92); const sb = baby(say.inner, { x: 214, y: 116, r: 10, rot: 0, face: 'content' });
    const lGm = lab(svg, 225, GY + 38, '妈妈、外婆、奶奶讲给我们听', { s: 22, c: '#e8d9b8' }), lBel = lab(svg, 225, GY + 38, '听了她们的话，才相信', { s: 22, c: WARM });
    // 右：法庭
    const court = mk('g', { opacity: 0 }, svg);
    const judge = person(court, { x: 870, y: GY - 60, h: 190, beard: true, f: -1 }); judge.face(tl, 0, 'frown', .01);
    mk('rect', { x: 790, y: GY - 120, width: 160, height: 120, fill: 'rgba(24,20,18,.95)', stroke: '#bfae92', 'stroke-width': 2.6 }, court);
    mk('path', { d: `M780,${GY - 120} L960,${GY - 120}`, stroke: '#cdbfa3', 'stroke-width': 3.2 }, court);
    const wit = person(court, { x: 620, y: GY, h: 200, dress: true, veil: true, f: 1 }); wit.face(tl, 0, 'talk', .01);
    const wsay = bubble(court, 560, 140, 170, 62, 610, 200, { t: '我看见了……', s: 24, c: '#e8d9b8' }); gsap.set(wsay, { opacity: 1 });
    const xW = X(svg, 650, 120, 50), okW = OK(svg, 650, 120, 50);
    const lCourt = lab(svg, 710, GY + 38, '古代：妇女的证词，不太被看重', { s: 22, c: '#c9d6ea' }), lMine = lab(svg, 710, GY + 38, '奥古斯丁：我的过去，就靠她们的证词', { s: 22, c: WARM });
    // 右：复活节的早晨
    const easter = mk('g', { opacity: 0 }, svg);
    const sun = glow(easter, 930, 90, 90, { rays: 10, a: .85, c0: '#fff0c8', c1: '#ffd9a0' }); gsap.set(sun, { opacity: 1 });
    mk('path', { d: `M700,${GY} L700,${GY - 120} Q790,${GY - 210} 880,${GY - 120} L880,${GY} Z`, fill: 'rgba(60,54,48,.7)', stroke: '#a9a090', 'stroke-width': 2.6 }, easter);
    mk('path', { d: `M760,${GY} L760,${GY - 70} Q790,${GY - 104} 820,${GY - 70} L820,${GY} Z`, fill: 'rgba(6,6,8,.95)', stroke: '#8f8270', 'stroke-width': 2 }, easter);
    const stone = mk('circle', { cx: 790, cy: GY - 46, r: 46, fill: 'rgba(90,84,76,.95)', stroke: '#bfb4a2', 'stroke-width': 2.6 }, easter);
    const lEaster = lab(svg, 710, GY + 38, '复活节的早晨', { s: 24, c: WARM }), lEmpty = lab(svg, 790, 150, '空的', { s: 26, c: '#f2e3c2' });
    const w1 = person(svg, { x: 500, y: GY, h: 196, dress: true, veil: true, op: 0 }), w2 = person(svg, { x: 440, y: GY, h: 188, dress: true, veil: true, op: 0 });
    w1.face(tl, 0, 'sad', .01); w2.face(tl, 0, 'sad', .01);
    const lTell = lab(svg, 710, GY + 38, '第一个去报信的，也是几个妇女', { s: 24, c: GOLD });
    // 左边
    gm.show(tl, t0 - .2, .7); tl.to(ch, { opacity: 1, duration: .6 }, t0 - .2); kid.show(tl, t0, .7); gm.breathe(tl, t0, tTell + 6); kid.breathe(tl, t0, tTell + 6);
    POP(tl, say, t0 + .5); gm.talk(tl, t0 + .5, 2.2, 'talkh', 'smile'); gm.gesture(tl, t0 + .5, 2.2, .5); SHOW(tl, lGm, OPT(AT, s, 'gml', t0 + .3));
    tl.to(lGm, { opacity: 0, duration: .4 }, tBel - .2); SHOW(tl, lBel, tBel); kid.face(tl, tBel, 'smile'); kid.nod(tl, tBel + .2, 2, 8);
    // 法庭
    tl.to(court, { opacity: 1, duration: .7 }, tCourt - .2); SHOW(tl, lCourt, OPT(AT, s, 'courtl', tCourt + .2)); judge.gesture(tl, tCourt + .9, 1.4, .8); POPT(tl, xW, tCourt + 1.2);
    tl.to([xW, lCourt], { opacity: 0, duration: .4 }, tMine - .2); POPT(tl, okW, tMine); SHOW(tl, lMine, tMine + .1); tl.to(lBel, { opacity: 0, duration: .4 }, tMine);
    // 复活节的早晨
    tl.to([court, okW, lMine], { opacity: 0, duration: .6 }, tEaster - .3); tl.to(easter, { opacity: 1, duration: .8 }, tEaster - .1); SHOW(tl, lEaster, tEaster + .2);
    tl.to(stone, { x: 120, rotation: 140, svgOrigin: `790 ${GY - 46}`, duration: 1.2, ease: 'power2.inOut' }, tEaster + .4);
    w1.show(tl, tTomb - .9, .6); w2.show(tl, tTomb - .8, .6); w1.walk(tl, tTomb - .8, 690, 1.1, { stride: 36 }); w2.walk(tl, tTomb - .7, 630, 1.1, { stride: 36 });
    w1.face(tl, tTomb + .3, 'wow'); w2.face(tl, tTomb + .4, 'wow'); SHOW(tl, lEmpty, tTomb + .3); tl.to(lEaster, { opacity: 0, duration: .4 }, tTell - .3);
    w1.face(tl, tTell, 'happy'); w2.face(tl, tTell, 'happy'); w1.walk(tl, tTell + .1, 470, .9, { stride: 46 }); w2.walk(tl, tTell + .2, 420, .9, { stride: 46 }); SHOW(tl, lTell, tTell + .3);
    w1.fade(tl, tTell + 1.1, .25, .5); w2.fade(tl, tTell + 1.2, .25, .5);
  };

  // ── 这样一个小生命：中间一个婴儿，四周一样样冒出来：会吃（奶瓶）、会笑、会哭（眼泪）、会生气、会想办法表达（比画、“啊！”）
  // → “从哪里来？”上面一个大问号，四周暗下去
  A.littlelife = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440);
    const t0 = AT(s.at), tEat = OPT(AT, s, 'eat', t0 + 2.2), tLaugh = OPT(AT, s, 'laugh', tEat + .7), tCry = OPT(AT, s, 'cry', tLaugh + .7), tAngry = OPT(AT, s, 'angry', tCry + .7),
      tExp = OPT(AT, s, 'express', tAngry + .8), tWhere = OPT(AT, s, 'where', tExp + 2.4);
    const CX = 500, CY = 250;
    const bg = mk('g', { opacity: 0 }, svg); const bb = baby(bg, { x: CX - 52, y: CY, r: 30, rot: 0, face: 'content' });
    const halo = mk('circle', { cx: CX, cy: CY, r: 92, fill: 'none', stroke: 'rgba(242,227,194,.35)', 'stroke-width': 2, 'stroke-dasharray': '4 8', opacity: 0 }, svg);
    const P = [[300, 120], [500, 76], [700, 120], [760, 300], [240, 300]];
    const icons = [
      g => { const b = mk('g', { transform: `translate(${P[0][0]},${P[0][1]}) scale(.62)` }, g); BOTTLE(b); },
      g => { mk('circle', { cx: P[1][0], cy: P[1][1], r: 18, fill: 'none', stroke: '#f2e3c2', 'stroke-width': 2.6 }, g); mk('path', { d: `M${P[1][0] - 9},${P[1][1] + 3} Q${P[1][0]},${P[1][1] + 13} ${P[1][0] + 9},${P[1][1] + 3}`, fill: 'none', stroke: '#f2e3c2', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, g);
        mk('circle', { cx: P[1][0] - 6, cy: P[1][1] - 5, r: 2.2, fill: '#f2e3c2' }, g); mk('circle', { cx: P[1][0] + 6, cy: P[1][1] - 5, r: 2.2, fill: '#f2e3c2' }, g); },
      g => { mk('path', { d: DROP(P[2][0], P[2][1] + 4, 12), fill: 'rgba(169,205,234,.35)', stroke: '#a9cdea', 'stroke-width': 2.4 }, g); },
      g => { const [x, y] = P[3]; mk('path', { d: `M${x - 16},${y - 10} q8,8 0,16 M${x + 16},${y - 10} q-8,8 0,16 M${x - 10},${y - 16} q8,6 16,0 M${x - 10},${y + 14} q8,-6 16,0`, fill: 'none', stroke: '#e0a08c', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, g); },
      g => { const [x, y] = P[4]; mk('path', { d: `M${x - 20},${y + 8} q10,-26 22,-8 M${x + 2},${y} l14,-14`, fill: 'none', stroke: '#f2e3c2', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, g); text(g, x + 22, y + 26, '啊！', { s: 20, c: '#f2e3c2', font: 'LXGW WenKai', wt: 400 }); },
    ];
    const names = ['会吃', '会笑', '会哭', '会生气', '会想办法表达自己'];
    const G = icons.map((f, i) => { const g = mk('g', { opacity: 0 }, svg); mk('circle', { cx: P[i][0], cy: P[i][1], r: 34, fill: 'rgba(20,18,24,.6)', stroke: 'rgba(226,189,118,.6)', 'stroke-width': 2 }, g); f(g);
      text(g, P[i][0], P[i][1] + 62, names[i], { s: 22, c: '#e8d9b8', font: 'LXGW WenKai', wt: 400 }); return g; });
    const lines = P.map(([x, y]) => { const dx = x - CX, dy = y - CY, L = Math.hypot(dx, dy); return pen(svg, `M${CX + dx / L * 96},${CY + dy / L * 96} L${x - dx / L * 38},${y - dy / L * 38}`, { c: 'rgba(226,189,118,.55)', w: 1.6, go: .1 }); });
    const q = QM(svg, CX, 100, 86, '#e8d9b8'); const lWhere = lab(svg, CX, 420, '这样一个小东西，从哪里来？', { s: 28, c: WARM });
    tl.to(bg, { opacity: 1, duration: .8 }, t0 - .2); tl.to(halo, { opacity: 1, duration: .8 }, t0); tl.to(halo, { rotation: 40, svgOrigin: `${CX} ${CY}`, duration: 14, ease: 'none' }, t0);
    const faceAt = ['suck', 'laugh', 'cry', 'angry', 'talk'];
    [tEat, tLaugh, tCry, tAngry, tExp].forEach((t, i) => {
      DRAW(tl, lines[i], t - .1, .4);
      tl.fromTo(G[i], { opacity: 0, scale: .5, svgOrigin: `${P[i][0]} ${P[i][1]}` }, { opacity: 1, scale: 1, duration: .5, ease: 'back.out(2)', immediateRender: false }, t);
      bb.face && bb.face(tl, t, faceAt[i]);
    });
    bb.face && bb.face(tl, tWhere - .2, 'content');
    tl.to([...G, ...lines], { opacity: .06, duration: .6 }, tWhere - .2); POPT(tl, q, tWhere + .2); SHOW(tl, lWhere, tWhere + .3);
  };

  // ── “白手起家”：一个人拍着胸口，旁边一块块砖垒成大楼，泡泡“全是我自己挣来的！”→ 那双“白手”，是谁给的？上面亮起光，
  // 他的两只手亮起来，金线从光里牵到手上 → 那颗会想办法的脑袋，是谁给的？头也亮起来，金线牵到头上；他抬头看光，愣住了
  A.selfmade = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 410;
    const t0 = AT(s.at), tSelf = OPT(AT, s, 'self', t0 + 1.6), tHands = OPT(AT, s, 'hands', tSelf + 3), tHead = OPT(AT, s, 'head', tHands + 1.8);
    ground(svg, 120, 900, GY, { a: .38 });
    const blocks = [0, 1, 2, 3, 4, 5, 6].map(i => mk('rect', { x: 630 + (i % 2) * 6, y: GY - 46 * (i + 1), width: 150, height: 42, rx: 3, fill: 'rgba(205,191,163,.12)', stroke: '#cdbfa3', 'stroke-width': 2.2, opacity: 0 }, svg));
    const wins = [0, 1, 2, 3, 4, 5, 6].map(i => mk('path', { d: `M${660 + (i % 2) * 6},${GY - 46 * (i + 1) + 14} h18 M${700 + (i % 2) * 6},${GY - 46 * (i + 1) + 14} h18 M${740 + (i % 2) * 6},${GY - 46 * (i + 1) + 14} h18`, stroke: 'rgba(255,226,160,.75)', 'stroke-width': 8, opacity: 0 }, svg));
    const man = person(svg, { x: 440, y: GY, h: 230, op: 0 }); man.face(tl, 0, 'grin', .01);
    const say = bubble(svg, 300, 110, 270, 70, 420, 178, { t: '全是我自己挣来的！', s: 27, c: WARM });
    const lSelf = lab(svg, 705, GY + 38, '白手起家', { s: 28, c: WARM });
    const LX = 300, LY = 46; const light = glow(svg, LX, LY, 120, { rays: 12, a: .92 });
    const OPEN = Object.assign({}, man.cur, window.FIG.POSE.open(man), { head: -10 });
    const h1 = man.handAt(1, OPEN), h2 = man.handAt(2, OPEN), hd = man.headAt(OPEN);
    const ring = (x, y, r) => mk('circle', { cx: x, cy: y, r, fill: 'rgba(255,226,160,.18)', stroke: GOLD, 'stroke-width': 2.4, opacity: 0 }, svg);
    const R1 = ring(h1[0], h1[1], 18), R2 = ring(h2[0], h2[1], 18), RH = ring(hd[0], hd[1], 30);
    const th1 = thread(svg, LX, LY + 50, h1[0], h1[1] - 14, 40), th2 = thread(svg, LX + 20, LY + 50, h2[0], h2[1] - 14, -60), thH = thread(svg, LX + 10, LY + 60, hd[0], hd[1] - 30, 20);
    const lHands = lab(svg, 450, GY + 38, '这双手，是谁给的？', { s: 26, c: GOLD }), lHead = lab(svg, 450, GY + 38, '这颗会想办法的脑袋，是谁给的？', { s: 26, c: GOLD });
    man.show(tl, t0, .7); man.breathe(tl, t0, tHead + 6);
    blocks.forEach((b, i) => { tl.fromTo(b, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: .35, ease: 'power2.in', immediateRender: false }, t0 + .2 + i * .3); tl.to(wins[i], { opacity: .8, duration: .3 }, t0 + .5 + i * .3); });
    SHOW(tl, lSelf, OPT(AT, s, 'selfl', t0 + 1)); man.pose(tl, t0 + .3, 'point', .5); man.pose(tl, tSelf - .3, { a1: 40, e1: 120, a2: -30, e2: 20, lean: -6, head: -6 }, .5);
    POP(tl, say, tSelf); man.talk(tl, tSelf, 1.8, 'talk', 'grin');
    // 这双手，是谁给的？
    man.pose(tl, tHands, 'open', .6, { head: -10 });
    UNPOP(tl, say, tHands - .3); tl.to(lSelf, { opacity: 0, duration: .4 }, tHands - .3); tl.to(light, { opacity: .95, duration: .8 }, tHands - .3);
    tl.to([R1, R2], { opacity: 1, duration: .5 }, tHands + .3); DRAW(tl, th1, tHands + .4, .8); DRAW(tl, th2, tHands + .5, .8); SHOW(tl, lHands, tHands + .2); man.face(tl, tHands + .2, 'wow');
    // 这颗脑袋，是谁给的？
    tl.to(lHands, { opacity: 0, duration: .4 }, tHead - .2); SHOW(tl, lHead, tHead); tl.to(RH, { opacity: 1, duration: .5 }, tHead + .1); DRAW(tl, thH, tHead + .2, .8);
    man.to(tl, tHead + .6, .6, { head: -22 }); man.face(tl, tHead + .8, 'look');
  };

  // ── 泉源：左上一座山，山里一眼发光的泉，泉水流成一条河，弯弯曲曲流到右下；岸边一个人捧水喝 → 泉源一断：光灭了，河一段段干掉，
  // 人站起来发愁 → 泉又亮了，河又流起来；人身上也亮起一层光：我们的生命，是从泉源一直流过来的
  // s.dry：只演“泉源不会因为河干了而干，河却会因为离开泉源而干”（河断开、离开泉源的那一截干掉）
  A.spring = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 410;
    const t0 = AT(s.at), tRiver = OPT(AT, s, 'river', t0 + 1.4), tFrom = OPT(AT, s, 'from', tRiver + 2.4), tCut = OPT(AT, s, 'cut', tFrom + 1.6), tUs = OPT(AT, s, 'us', tCut + 2.6);
    stroke(svg, `M20,${GY} L150,170 L210,210 L290,96 L370,230 L430,${GY}`, { c: '#8f98a8', w: 2.4, op: .75, fill: 'rgba(40,44,56,.4)' });
    ground(svg, 430, 980, GY, { a: .38 });
    const SX = 290, SY = 132; const light = glow(svg, SX, SY, 80, { rays: 9, a: .95 });
    const RV = `M${SX},${SY + 12} C312,240 280,300 420,336 S640,312 700,354 S850,388 990,378`;
    const riv = pen(svg, RV, { c: '#8fbbe0', w: 11, go: .3 }), rivP = mk('path', { d: RV, fill: 'none', stroke: 'none' }, svg);
    const dry = stroke(svg, RV, { c: '#7a6a55', w: 9, op: 0 }); dry.setAttribute('stroke-dasharray', '14 10');
    const f1 = flow(tl, svg, rivP, tRiver + .9, tCut + .2, { n: 10, c: '#e8f4ff', r: 4, speed: .32 });
    const f2 = flow(tl, svg, rivP, tUs + .2, tUs + 14, { n: 10, c: '#fff1c8', r: 4.2, speed: .32 });
    const man = person(svg, { x: 760, y: GY, h: 190, op: 0, f: -1 }); man.face(tl, 0, 'smile', .01);
    const lSpring = lab(svg, SX + 10, 56, '源泉', { s: 28, c: GOLD }), lRiver = lab(svg, 560, 300, '河里的水', { s: 24, c: '#c9d6ea' });
    const lCut = lab(svg, 600, GY + 38, '源泉一断，河就枯干了', { s: 26, c: '#e0b4a4' }), lUs = lab(svg, 600, GY + 38, '我们的生命：从源泉里一直流过来', { s: 26, c: GOLD });
    const aura = mk('ellipse', { cx: 760, cy: GY - 95, rx: 70, ry: 118, fill: 'rgba(255,226,160,.13)', stroke: 'rgba(255,226,160,.5)', 'stroke-width': 2, opacity: 0 }, svg);
    if (s.dry) {
      tl.to(light, { opacity: .95, duration: .1 }, t0 - .6); DRAW(tl, riv, t0 - .6, .05);
      const f3 = flow(tl, svg, rivP, t0 - .6, t0 + 30, { n: 10, c: '#fff1c8', r: 4.2, speed: .32 });
      const tBreak = OPT(AT, s, 'brk', t0 + 2.4);
      const gap = mk('rect', { x: 395, y: 300, width: 60, height: 70, fill: 'rgba(8,8,12,1)', opacity: 0 }, svg);
      const dryR = stroke(svg, `M450,338 S640,312 700,354 S850,388 990,378`, { c: '#7a6a55', w: 9, op: 0 }); dryR.setAttribute('stroke-dasharray', '14 10');
      const lA = lab(svg, SX + 10, 56, '源泉不会因河干了而干', { s: 26, c: GOLD }), lB = lab(svg, 700, 300, '离开了源泉，河就干枯', { s: 26, c: '#e0b4a4' });
      SHOW(tl, lA, t0 + .2); tl.to(gap, { opacity: 1, duration: .6 }, tBreak); tl.to(dryR, { opacity: .9, duration: 1.2 }, tBreak + .4); tl.to(f3, { opacity: .3, duration: 1 }, tBreak + .4); SHOW(tl, lB, tBreak + .6);
      return;
    }
    tl.to(light, { opacity: .95, duration: .9 }, t0 - .2); tl.to(light._rays, { rotation: 18, svgOrigin: `${SX} ${SY}`, duration: 16, ease: 'none' }, t0);
    DRAW(tl, riv, tRiver, 1.6); SHOW(tl, lRiver, tRiver + .8); man.show(tl, tRiver + .4, .7); man.breathe(tl, tRiver, tUs + 8);
    SHOW(tl, lSpring, tFrom); man.pose(tl, tFrom + .2, 'squat', .6); man.face(tl, tFrom + .6, 'happy');
    // 泉源一断
    tl.to(light, { opacity: .08, duration: .7 }, tCut); tl.to(riv, { opacity: .15, duration: 1.4 }, tCut + .3); tl.to(dry, { opacity: .85, duration: 1.4 }, tCut + .3); tl.to(f1, { opacity: 0, duration: .6 }, tCut + .1);
    SHOW(tl, lCut, tCut + .2); tl.to(lRiver, { opacity: 0, duration: .4 }, tCut); man.pose(tl, tCut + .8, 'stand', .5); man.face(tl, tCut + .9, 'worry');
    // 泉又亮了：我们的生命从泉源流过来
    tl.to(light, { opacity: .95, duration: .8 }, tUs - .3); tl.to(dry, { opacity: 0, duration: .8 }, tUs - .1); tl.to(riv, { opacity: 1, duration: .8 }, tUs - .1);
    tl.to(lCut, { opacity: 0, duration: .4 }, tUs - .3); SHOW(tl, lUs, tUs + .2); tl.to(aura, { opacity: 1, duration: .8 }, tUs + .6); man.face(tl, tUs + .5, 'smile'); man.pose(tl, tUs + .5, 'open', .6);
  };

  // ── 存在和活着：左边一块石头（存在 ✓，活着 ✗）；中间一个人（活着），旁边一只沙漏在流（一直在流走 → 总有一天会停下来）；
  // 右边一团光：在神那里，存在 = 活着（“我是自有永有的”）
  A.beinglife = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 390;
    const t0 = AT(s.at), tStone = OPT(AT, s, 'stone', t0 + 1.4), tNot = OPT(AT, s, 'notlive', tStone + 1), tMan = OPT(AT, s, 'man', tNot + 1), tFlow = OPT(AT, s, 'flow', tMan + .9),
      tStop = OPT(AT, s, 'stop', tFlow + 1.6), tGod = OPT(AT, s, 'god', tStop + 1.4), tOne = OPT(AT, s, 'one', tGod + 1.6);
    ground(svg, 40, 300, GY, { a: .38 }); ground(svg, 360, 640, GY, { a: .38 }); ground(svg, 700, 960, GY, { a: .38 });
    const rock = stroke(svg, `M110,${GY} Q98,${GY - 52} 150,${GY - 68} Q196,${GY - 82} 226,${GY - 58} Q256,${GY - 34} 244,${GY} Z`, { c: '#a9a9a9', w: 2.6, fill: 'rgba(150,150,150,.2)' }); hide(rock);
    const r1 = lab(svg, 172, 220, '存在 ✓', { s: 28, c: '#c9d6ea' }), r2 = lab(svg, 172, 262, '活着 ✗', { s: 28, c: '#e0a08c' });
    const man = person(svg, { x: 450, y: GY, h: 210, op: 0 }); man.face(tl, 0, 'smile', .01);
    const HX = 570, HY = 260;
    const hg = mk('g', { opacity: 0 }, svg); mk('path', { d: `M${HX - 30},${HY - 60} L${HX + 30},${HY - 60} L${HX},${HY} L${HX + 30},${HY + 60} L${HX - 30},${HY + 60} L${HX},${HY} Z`, fill: 'rgba(205,191,163,.08)', stroke: '#cdbfa3', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, hg);
    const sandT = mk('path', { d: `M${HX - 24},${HY - 54} L${HX + 24},${HY - 54} L${HX},${HY - 6} Z`, fill: 'rgba(226,189,118,.7)' }, hg);
    const sandB = mk('path', { d: `M${HX - 26},${HY + 56} L${HX + 26},${HY + 56} L${HX},${HY + 8} Z`, fill: 'rgba(226,189,118,.7)' }, hg);
    const stream = mk('path', { d: `M${HX},${HY - 6} L${HX},${HY + 52}`, stroke: 'rgba(226,189,118,.8)', 'stroke-width': 2, 'stroke-dasharray': '3 4', opacity: 0 }, hg);
    gsap.set(sandB, { scaleY: .08, transformOrigin: '50% 100%' });
    const m1 = lab(svg, 500, 120, '活着', { s: 28, c: '#9fd39a' }), m2 = lab(svg, 500, 120, '一直在流走', { s: 28, c: WARM }), m3 = lab(svg, 500, 120, '总有一天会停下来', { s: 28, c: '#e0b4a4' });
    const LX = 830, LY = 230; const light = glow(svg, LX, LY, 130, { rays: 12, a: .95 });
    const g1 = lab(svg, LX, 90, '在神那里：', { s: 26, c: '#e8d9b8' }), g2 = lab(svg, LX, GY + 2, '存在 ＝ 活着', { s: 32, c: GOLD });
    tl.to(rock, { opacity: 1, duration: .6 }, tStone - .3); SHOW(tl, r1, tStone); SHOW(tl, r2, tNot);
    man.show(tl, tMan - .2, .7); man.breathe(tl, tMan, tOne + 6); SHOW(tl, m1, tMan); tl.to(hg, { opacity: 1, duration: .6 }, tMan + .2);
    tl.to(m1, { opacity: 0, duration: .3 }, tFlow - .1); SHOW(tl, m2, OPT(AT, s, 'flowl', tFlow)); tl.to(stream, { opacity: 1, duration: .3 }, tFlow);
    tl.to(sandT, { scaleY: .08, transformOrigin: '50% 100%', duration: tStop - tFlow + .4, ease: 'none' }, tFlow); tl.to(sandB, { scaleY: 1, duration: tStop - tFlow + .4, ease: 'none' }, tFlow);
    tl.to(stream, { opacity: 0, duration: .3 }, tStop + .3); tl.to(m2, { opacity: 0, duration: .3 }, tStop - .1); SHOW(tl, m3, tStop); man.face(tl, tStop + .1, 'sad'); man.fade(tl, tStop + .4, .55, 1.2);
    tl.to(light, { opacity: .95, duration: 1 }, tGod - .3); tl.to(light._rays, { rotation: 20, svgOrigin: `${LX} ${LY}`, duration: 16, ease: 'none' }, tGod - .3); SHOW(tl, g1, tGod); SHOW(tl, g2, tOne);
    sparkle(tl, svg, LX, LY, tOne + .2, { r: 70 });
  };

  // ── 今天会变成昨天：左边一本日历，上面一页写着“今天”→ 撕下去，变成“昨天”飘到后面 → 一年以后：一摞旧页，写着“那年”；
  // 右边一团光，下面那块牌子一直是“今天”，不翻也不旧（神的今天，不会过去）
  A.today = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420);
    const t0 = AT(s.at), tMorning = OPT(AT, s, 'morning', t0 + 1.6), tTom = OPT(AT, s, 'tomorrow', tMorning + 1.2), tYear = OPT(AT, s, 'year', tTom + 1.1), tGod = OPT(AT, s, 'god', tYear + 1.6), tNever = OPT(AT, s, 'never', tGod + 1.4);
    const CX = 300, CY = 220, W = 180, H = 200;
    const pad = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: CX - W / 2, y: CY - H / 2, width: W, height: H, rx: 8, fill: 'rgba(20,18,22,.8)', stroke: '#bfae92', 'stroke-width': 2.4 }, pad);
    mk('rect', { x: CX - W / 2, y: CY - H / 2, width: W, height: 40, rx: 8, fill: 'rgba(200,90,70,.5)' }, pad);
    [-50, 0, 50].forEach(dx => mk('circle', { cx: CX + dx, cy: CY - H / 2, r: 6, fill: 'none', stroke: '#cdbfa3', 'stroke-width': 2.2 }, pad));
    const pg = (t, c) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: CX - W / 2 + 8, y: CY - H / 2 + 46, width: W - 16, height: H - 54, rx: 4, fill: 'rgba(246,239,224,.1)', stroke: 'rgba(246,239,224,.35)', 'stroke-width': 1.6 }, g);
      text(g, CX, CY + 42, t, { s: 46, c, font: 'Noto Serif SC', wt: 700 }); return g; };
    const pToday = pg('今天', '#f2e3c2'), pYest = pg('昨天', '#b5aa96'), pYear = pg('那些年', '#8f8270');
    const old = [0, 1, 2, 3].map(i => mk('rect', { x: 70 + i * 6, y: 300 - i * 8, width: 90, height: 64, rx: 3, fill: 'rgba(160,150,130,.12)', stroke: 'rgba(160,150,130,.5)', 'stroke-width': 1.4, opacity: 0, transform: `rotate(${-8 + i * 5} ${110 + i * 6} 330)` }, svg));
    const LX = 720, LY = 160; const light = glow(svg, LX, LY, 140, { rays: 12, a: .95 });
    const plaque = mk('g', { opacity: 0 }, svg); mk('rect', { x: LX - 80, y: 290, width: 160, height: 66, rx: 8, fill: 'rgba(40,32,18,.7)', stroke: GOLD, 'stroke-width': 2.4 }, plaque);
    text(plaque, LX, 336, '今天', { s: 40, c: GOLD, font: 'Noto Serif SC', wt: 700 });
    const lGod = lab(svg, LX, 400, '神的今天，不会过去', { s: 26, c: GOLD });
    tl.to(pad, { opacity: 1, duration: .6 }, t0 - .2); tl.to(pToday, { opacity: 1, duration: .5 }, t0);
    sparkle(tl, svg, CX, CY + 20, tMorning, { r: 40 });
    // 明天就成了昨天：这一页翻过去（往上卷、淡掉），露出下面一页“昨天”
    tl.to(pToday, { scaleY: .1, y: -60, opacity: 0, transformOrigin: `${CX}px ${CY - H / 2}px`, duration: .6, ease: 'power2.in' }, tTom); tl.to(pYest, { opacity: 1, duration: .4 }, tTom + .3);
    tl.to(pYest, { x: -170, y: 90, scale: .5, rotation: -8, transformOrigin: '50% 50%', opacity: .7, duration: .9, ease: 'power2.inOut' }, tYear - .2);
    old.forEach((o, i) => tl.to(o, { opacity: 1, duration: .3 }, tYear + .1 + i * .12)); tl.to(pYear, { opacity: 1, duration: .5 }, OPT(AT, s, 'yearl', tYear + .3));
    tl.to(light, { opacity: .95, duration: 1 }, tGod - .3); tl.to(light._rays, { rotation: 20, svgOrigin: `${LX} ${LY}`, duration: 16, ease: 'none' }, tGod - .3);
    tl.to(plaque, { opacity: 1, duration: .6 }, OPT(AT, s, 'plaquel', tGod)); SHOW(tl, lGod, tNever);
  };

  // ── 山顶和路：右边一座山，山顶一团光；山下一条弯弯曲曲的路，一个人沿路走，只看得见身边一小段（其余都在雾里）
  // → 转过一个弯，前面那段又看不见了 → 山顶的光亮起来，整条路都亮了：起点、终点、每一个弯 → 我们在路上，神在山顶
  A.mountain = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470);
    const t0 = AT(s.at), tRoad = OPT(AT, s, 'road', t0 + 1.2), tSee = OPT(AT, s, 'see', tRoad + 2), tTurn = OPT(AT, s, 'turn', tSee + 2), tAll = OPT(AT, s, 'all', tTurn + 2.4),
      tEnds = OPT(AT, s, 'ends', tAll + 1.4), tWe = OPT(AT, s, 'we', tEnds + 2);
    stroke(svg, 'M520,470 L660,200 L720,250 L800,92 L880,220 L940,190 L1000,470', { c: '#8f98a8', w: 2.4, op: .7, fill: 'rgba(40,44,56,.42)' });
    const LX = 800, LY = 80; const light = glow(svg, LX, LY, 120, { rays: 12, a: .92 });
    gsap.set(light, { opacity: .35 });
    // 路：一串控制点（三次曲线），走的时候按路径长度取点
    const RD = 'M30,450 C120,450 150,380 240,380 S350,440 430,420 S520,330 600,346 S700,410 760,380 S790,330 760,300';
    const dim = stroke(svg, RD, { c: '#cdbfa3', w: 7, op: .1 });
    const mid = 'rv' + Math.random().toString(36).slice(2, 8), defs = svg.querySelector('defs') || mk('defs', {}, svg);
    const fid = mid + 'f'; const filt = mk('filter', { id: fid, x: '-50%', y: '-50%', width: '200%', height: '200%' }, defs); mk('feGaussianBlur', { stdDeviation: 22 }, filt);
    const mask = mk('mask', { id: mid, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1000, height: 470 }, defs);
    const mc = mk('circle', { cx: 30, cy: 450, r: 0, fill: '#fff', filter: `url(#${fid})` }, mask);
    const lit = stroke(svg, RD, { c: '#f2e3c2', w: 7, op: 1 }); lit.setAttribute('mask', `url(#${mid})`);
    const L = lit.getTotalLength();
    const man = person(svg, { x: 30, y: 450, h: 64, op: 0 }); man.face(tl, 0, 'look', .01);
    const st = { p: 0 };
    const upd = () => { const pt = lit.getPointAtLength(st.p * L), pt2 = lit.getPointAtLength(Math.min(L, st.p * L + 2)); man.st.x = pt.x; man.st.y = pt.y; man.st.f = pt2.x >= pt.x ? 1 : -1;
      man.st.ph = st.p * 60; man.st.walk = st.p > 0 && st.p < .995 ? 1 : 0; man.draw(); mc.setAttribute('cx', pt.x.toFixed(1)); mc.setAttribute('cy', (pt.y - 20).toFixed(1)); };
    upd();
    const sees = lab(svg, 240, 292, '只看得见眼前这一段', { s: 24, c: '#c9d6ea' }), turn = lab(svg, 450, 300, '转过一个弯，前面又看不见了', { s: 24, c: '#c9d6ea' });
    const lStart = lab(svg, 48, 430, '起点', { s: 22, c: GOLD }), lEnd = lab(svg, 742, 284, '终点', { s: 22, c: GOLD });
    const bends = [[240, 380], [430, 420], [600, 346], [760, 380]].map(([x, y]) => { const c = mk('circle', { cx: x, cy: y, r: 7, fill: '#ffe3a0', opacity: 0 }, svg); return c; });
    const lWe = lab(svg, 280, 210, '我们在路上', { s: 30, c: '#e8d9b8' }), lGod = lab(svg, LX, 196, '神在山顶', { s: 30, c: GOLD });
    tl.to(light, { opacity: .5, duration: .8 }, t0 - .2);
    man.show(tl, tRoad - .3, .6); tl.to(mc, { attr: { r: 95 }, duration: .8 }, tRoad - .3);
    tl.to(st, { p: .62, duration: tAll - tRoad, ease: 'none', onUpdate: upd }, tRoad);
    SHOW(tl, sees, tSee); tl.to(sees, { opacity: 0, duration: .4 }, tTurn - .2); SHOW(tl, turn, tTurn); man.face(tl, tTurn + .2, 'worry');
    // 山顶的光：整条路都亮了
    tl.to(turn, { opacity: 0, duration: .4 }, tAll - .2); tl.to(light, { opacity: .95, duration: 1 }, tAll - .3); tl.to(light._rays, { rotation: 22, svgOrigin: `${LX} ${LY}`, duration: 16, ease: 'none' }, tAll - .3);
    tl.to(mc, { attr: { r: 1400 }, duration: 1.6, ease: 'power2.in' }, tAll); tl.to(dim, { opacity: 0, duration: 1 }, tAll + .6);
    SHOW(tl, lStart, tEnds); SHOW(tl, lEnd, tEnds + .4); bends.forEach((b, i) => tl.fromTo(b, { opacity: 0, scale: .2, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: .35, immediateRender: false }, tEnds + .7 + i * .25));
    man.face(tl, tEnds, 'look'); SHOW(tl, lWe, tWe); SHOW(tl, lGod, tWe + .8); man.face(tl, tWe + .8, 'smile');
  };

  // ── 我们都会过去：一排人（曾祖、祖父母、父母、我、孩子），上面一大团光（神的今天）→ 前面几代一个个淡进光里
  // → 将来的岁月也一样：我和孩子也一闪一闪 → 我低下头（伤感）→ 光更暖了，我抬头；脚下一道金色的弧把我托住
  A.generations = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 410;
    const t0 = AT(s.at), tFuture = OPT(AT, s, 'future', t0 + 4), tSad = OPT(AT, s, 'sad', tFuture + 1.4), tComf = OPT(AT, s, 'comfort', tSad + 2.2), tHold = OPT(AT, s, 'hold', tComf + 2.2);
    ground(svg, 40, 960, GY, { a: .38 });
    const LX = 500, LY = 60; const light = glow(svg, LX, LY, 170, { rays: 14, a: .9 });
    const P = [{ x: 110, h: 190, beard: true }, { x: 200, h: 182, dress: true, veil: true }, { x: 320, h: 200, beard: true }, { x: 410, h: 188, dress: true }, { x: 590, h: 205 }, { x: 690, h: 120, kind: 'child', hair: true }]
      .map(o => { const p = person(svg, { ...o, y: GY, op: 0 }); p.face(tl, 0, 'smile', .01); return p; });
    const lab1 = lab(svg, 260, GY + 38, '爷爷奶奶的爷爷奶奶……', { s: 22, c: '#b5aa96' }), lab2 = lab(svg, 640, GY + 38, '我们', { s: 22, c: '#e8d9b8' });
    const lSad = lab(svg, 640, 150, '我们都会过去', { s: 28, c: '#c9d6ea' });
    const arc = pen(svg, `M520,${GY + 4} Q590,${GY + 46} 660,${GY + 4}`, { c: GOLD, w: 5, go: .45 });
    const lHold = lab(svg, 500, 150, '我会过去；可那位托住我的，不会过去', { s: 28, c: GOLD });
    tl.to(light, { opacity: .8, duration: 1 }, t0 - .3); tl.to(light._rays, { rotation: 18, svgOrigin: `${LX} ${LY}`, duration: 18, ease: 'none' }, t0);
    P.forEach((p, i) => { p.show(tl, t0 - .2 + i * .15, .6); p.breathe(tl, t0, tHold + 6); });
    SHOW(tl, lab1, t0 + .6); SHOW(tl, lab2, t0 + .9);
    // 前几代一个个淡进光里（小光点往上飘）
    [0, 1, 2, 3].forEach(i => { const t = t0 + 1.2 + i * .7; P[i].fade(tl, t, .12, 1); sparkle(tl, svg, [110, 200, 320, 410][i], GY - 200, t + .3, { r: 20 }); });
    // 将来的岁月也一样
    tl.to([P[4].outer || P[4].root, P[5].outer || P[5].root], { opacity: .45, duration: .6, yoyo: true, repeat: 1 }, tFuture);
    P[4].face(tl, tSad, 'sad'); P[4].to(tl, tSad, .6, { head: 16 }); SHOW(tl, lSad, OPT(AT, s, 'pass', tSad + .1));
    tl.to(lSad, { opacity: 0, duration: .4 }, tComf - .2); tl.to(light, { opacity: 1, scale: 1.08, svgOrigin: `${LX} ${LY}`, duration: 1 }, tComf - .2);
    P[4].to(tl, tComf + .2, .6, { head: -14 }); P[4].face(tl, tComf + .3, 'look');
    DRAW(tl, arc, tHold - .1, .9); SHOW(tl, lHold, tHold + .3); P[4].face(tl, tHold + .6, 'smile'); hearts(tl, svg, 590, GY - 220, tHold + .8, 2, { s: 9, c: GOLD });
  };

  // ── 天地如外衣：一件大外衣铺满天空（上面绣着太阳、月亮、星星），慢慢旧了（颜色褪了、破了洞、边磨毛了）
  // → 卷起来，换上一件新的 → 上面那团光一直在那里，一点没变：惟有你永不改变
  A.garment = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440);
    const t0 = AT(s.at), tOld = OPT(AT, s, 'old', t0 + 2.4), tChange = OPT(AT, s, 'change', tOld + 3), tRemain = OPT(AT, s, 'remain', tChange + 2.6);
    const LX = 500, LY = 52; const light = glow(svg, LX, LY, 120, { rays: 12, a: .95 });
    const CLOTH = 'M120,130 Q300,110 500,128 Q700,110 880,130 L900,330 Q780,352 700,336 Q600,360 500,338 Q400,360 300,336 Q200,352 100,330 Z';
    const mkCloth = (fill, stc) => { const g = mk('g', { opacity: 0 }, svg); mk('path', { d: CLOTH, fill, stroke: stc, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
      mk('circle', { cx: 250, cy: 200, r: 26, fill: 'rgba(255,214,140,.55)', stroke: '#ffd68c', 'stroke-width': 2 }, g);
      mk('path', { d: 'M720,184 A30,30 0 1 0 742,238 A24,24 0 1 1 720,184 Z', fill: 'rgba(240,226,180,.6)' }, g);
      [[380, 180], [450, 250], [560, 200], [620, 270], [820, 280], [180, 290], [330, 290]].forEach(([x, y]) => mk('path', { d: `M${x},${y - 8} L${x + 2.5},${y - 2.5} L${x + 8},${y} L${x + 2.5},${y + 2.5} L${x},${y + 8} L${x - 2.5},${y + 2.5} L${x - 8},${y} L${x - 2.5},${y - 2.5} Z`, fill: '#fff4d6', opacity: .85 }, g));
      g._worn = mk('path', { d: CLOTH, fill: 'rgba(78,72,64,.72)', stroke: 'none', opacity: 0 }, g);
      return g; };
    const c1 = mkCloth('rgba(60,90,140,.55)', '#a9c4e8'), c2 = mkCloth('rgba(60,90,140,.55)', '#a9c4e8');
    const holes = [[300, 240, 22, 14], [610, 300, 16, 11], [770, 170, 14, 10], [440, 320, 18, 9]].map(([x, y, rx, ry]) => mk('ellipse', { cx: x, cy: y, rx, ry, fill: 'rgba(8,8,12,.95)', stroke: 'rgba(160,150,130,.6)', 'stroke-width': 1.6, opacity: 0 }, c1));
    const lOld = lab(svg, 500, 400, '天地都要如外衣渐渐旧了', { s: 28, c: '#c9d6ea' }), lChange = lab(svg, 500, 400, '你要将天地如里衣更换', { s: 28, c: '#c9d6ea' }), lRemain = lab(svg, 500, 400, '惟有你永不改变', { s: 32, c: GOLD });
    tl.to(light, { opacity: .95, duration: 1 }, t0 - .3); tl.to(light._rays, { rotation: 22, svgOrigin: `${LX} ${LY}`, duration: 18, ease: 'none' }, t0);
    tl.fromTo(c1, { opacity: 0, scaleY: .2, transformOrigin: '50% 0%' }, { opacity: 1, scaleY: 1, duration: 1, ease: 'power2.out', immediateRender: false }, t0);
    // 渐渐旧了
    SHOW(tl, lOld, tOld); tl.to(c1._worn, { opacity: 1, duration: 2.4 }, tOld);
    holes.forEach((h, i) => tl.to(h, { opacity: 1, duration: .5 }, tOld + .5 + i * .45));
    // 卷起来，换一件新的
    tl.to(lOld, { opacity: 0, duration: .4 }, tChange - .2); SHOW(tl, lChange, tChange);
    tl.to(c1, { scaleY: .05, transformOrigin: '50% 0%', opacity: 0, duration: .9, ease: 'power2.in' }, tChange + .1);
    tl.fromTo(c2, { opacity: 0, scaleY: .05, transformOrigin: '50% 0%' }, { opacity: 1, scaleY: 1, duration: 1, ease: 'power2.out', immediateRender: false }, tChange + 1);
    tl.to(lChange, { opacity: 0, duration: .4 }, tRemain - .2); SHOW(tl, lRemain, tRemain); sparkle(tl, svg, LX, LY, tRemain + .2, { r: 60 });
    tl.to(light, { scale: 1.1, svgOrigin: `${LX} ${LY}`, duration: .5, yoyo: true, repeat: 1 }, tRemain + .1);
  };

  // ── 担心明天：夜里，一个人坐在床边，满头大汗，盯着右边一扇门（门上写着“明天”，一个问号）→ 一大团光把他和那扇门都围起来：
  // 明天已经在神的今天里面了 → “不是走到明天才去想办法”（一个小光点往门口赶，✗）→ 门开了一条缝，里面早就亮着：祂已经在那里了
  // → 他安心了，躺下睡着
  A.tomorrow = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 410;
    const t0 = AT(s.at), tWorry = OPT(AT, s, 'worry', t0 + 1.8), tInside = OPT(AT, s, 'inside', tWorry + 1.2), tNot = OPT(AT, s, 'not', tInside + 1.8), tThere = OPT(AT, s, 'there', tNot + 2);
    ground(svg, 40, 960, GY, { a: .38 });
    const mo = moon(svg, 120, 80);
    const bed = stroke(svg, `M120,${GY - 60} L380,${GY - 60} M120,${GY - 60} L120,${GY} M380,${GY - 60} L380,${GY} M120,${GY - 100} L120,${GY - 60} M126,${GY - 66} Q150,${GY - 86} 186,${GY - 70}`, { c: '#bfae92', w: 3 }); hide(bed);
    const me = person(svg, { x: 340, y: GY, h: 210, op: 0, f: 1 }); me.pose(tl, 0, 'sit', .01); me.face(tl, 0, 'worry', .01);
    const DX = 760; const door = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: DX - 60, y: GY - 230, width: 120, height: 230, fill: 'rgba(8,8,12,.9)', stroke: '#cdbfa3', 'stroke-width': 2.6 }, door);
    const inLight = glow(door, DX, GY - 115, 110, { rays: 0, a: .95 });
    const leaf = mk('rect', { x: DX - 60, y: GY - 230, width: 120, height: 230, fill: 'rgba(60,48,36,.98)', stroke: '#cdbfa3', 'stroke-width': 2.6 }, door);
    const sign = text(door, DX, GY - 250, '明天', { s: 30, c: '#e8d9b8', font: 'LXGW WenKai', wt: 400 }); gsap.set(sign, { opacity: 0 });
    const knob = mk('circle', { cx: DX + 40, cy: GY - 110, r: 6, fill: '#cdbfa3' }, door);
    const q = QM(svg, DX, GY - 290, 54, '#c9d6ea');
    const dash = pen(svg, `M380,${GY - 180} Q560,${GY - 300} ${DX - 70},${GY - 180}`, { c: '#c9d6ea', w: 2, go: .1 }); dash.setAttribute('stroke-dasharray', '6 8');
    const big = glow(svg, 520, 220, 430, { rays: 0, a: .38 });
    const lInside = lab(svg, 520, 60, '你担心的明天，已经在神的今天里面了', { s: 27, c: GOLD });
    const dot = mk('circle', { cx: 420, cy: 200, r: 10, fill: '#ffe3a0', opacity: 0 }, svg); const xNot = X(svg, 600, 150, 44);
    const lNot = lab(svg, 560, GY + 38, '不是走到明天，才去想办法', { s: 24, c: '#e0b4a4' }), lThere = lab(svg, 600, GY + 38, '祂已经在那里了', { s: 28, c: GOLD });
    tl.to([mo, bed], { opacity: 1, duration: .7 }, t0 - .3); me.show(tl, t0 - .2, .7); me.breathe(tl, t0, tThere + 6);
    tl.to(door, { opacity: 1, duration: .6 }, t0 + .4); tl.to(sign, { opacity: 1, duration: .5 }, OPT(AT, s, 'signl', t0 + .4));
    POPT(tl, q, tWorry); DRAW(tl, dash, tWorry + .2, .8); me.sweat(tl, tWorry + .3, 1.6); me.to(tl, tWorry, .5, { head: 10 });
    tl.to(big, { opacity: 1, duration: 1.2 }, tInside - .2); SHOW(tl, lInside, tInside + .3);
    tl.to(dot, { opacity: 1, duration: .2 }, tNot); tl.to(dot, { attr: { cx: DX - 80, cy: 230 }, duration: 1.1, ease: 'power1.inOut' }, tNot + .1); POPT(tl, xNot, tNot + 1); tl.to(dot, { opacity: 0, duration: .3 }, tNot + 1.2); SHOW(tl, lNot, tNot + .2);
    // 门开了：里面早就亮着
    tl.to([lNot, xNot, q, dash], { opacity: 0, duration: .4 }, tThere - .3); tl.to(leaf, { scaleX: .18, transformOrigin: `${DX - 60}px ${GY - 115}px`, duration: .9, ease: 'power2.inOut' }, tThere - .1);
    SHOW(tl, lThere, tThere + .4); me.face(tl, tThere + .6, 'smile'); me.to(tl, tThere + .6, .5, { head: 0 });
    me.pose(tl, tThere + 2.2, 'sit', .8, { a1: 30, e1: 70, a2: 26, e2: 74, head: 16 }); me.face(tl, tThere + 2.6, 'sleep'); zzz(tl, svg, 380, GY - 230, tThere + 3, 3);
  };

  // ── 把神装进公式：一块黑板，一个人在上面写算式、画框，想把一小团光框起来 → 光越来越大，框裂开，光漫出黑板；
  // 他退后一步，愣住 → 跪下：深哉！
  A.formula = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 410;
    const t0 = AT(s.at), tBox = OPT(AT, s, 'box', t0 + 2.2), tMath = OPT(AT, s, 'math', tBox + 2.4), tDeep = OPT(AT, s, 'deep', tMath + 2);
    ground(svg, 40, 960, GY, { a: .38 });
    const board = mk('g', { opacity: 0 }, svg); mk('rect', { x: 340, y: 60, width: 600, height: 260, rx: 6, fill: 'rgba(30,52,40,.75)', stroke: '#8f8270', 'stroke-width': 4 }, board);
    const eq = ['神 = ？', 'x² + y² = …', '∑ ∫ …'].map((t, i) => { const e = text(svg, 450 + (i % 2) * 260, 120 + i * 60, t, { s: 30, c: 'rgba(240,240,232,.85)', font: 'LXGW WenKai', wt: 400 }); gsap.set(e, { opacity: 0 }); return e; });
    const GX = 720, GYc = 220; const light = glow(svg, GX, GYc, 40, { rays: 8, a: .95 });
    const box = pen(svg, `M${GX - 60},${GYc - 50} L${GX + 60},${GYc - 50} L${GX + 60},${GYc + 50} L${GX - 60},${GYc + 50} Z`, { c: '#f2e3c2', w: 3, go: .1 });
    const cracks = pen(svg, `M${GX - 60},${GYc - 10} l-14,-6 l-8,10 M${GX + 60},${GYc + 20} l16,4 l6,-12 M${GX},${GYc - 50} l-4,-16 l10,-8`, { c: '#f2e3c2', w: 2.2, go: .1 });
    const big = glow(svg, GX, GYc, 360, { rays: 14, a: .9 });
    const man = person(svg, { x: 270, y: GY, h: 220, op: 0, f: 1 }); man.face(tl, 0, 'neutral', .01);
    const lBox = lab(svg, 640, GY + 38, '好像神可以装进一个公式里', { s: 26, c: '#c9d6ea' }), lMath = lab(svg, 640, GY + 38, '可是神不是一道数学题', { s: 28, c: WARM }), lDeep = lab(svg, 640, GY + 38, '深哉！', { s: 34, c: GOLD });
    tl.to(board, { opacity: 1, duration: .6 }, t0 - .3); man.show(tl, t0 - .2, .7); man.breathe(tl, t0, tDeep + 6);
    man.pose(tl, t0 + .3, 'pointUp', .4); eq.forEach((e, i) => tl.to(e, { opacity: 1, duration: .5 }, t0 + .5 + i * .6)); man.gesture(tl, t0 + .5, 1.8, .5);
    tl.to(light, { opacity: .9, duration: .6 }, tBox - .5); DRAW(tl, box, tBox, 1); SHOW(tl, lBox, tBox + .2); man.face(tl, tBox + .4, 'grin');
    // 光越来越大，框裂了
    tl.to(lBox, { opacity: 0, duration: .4 }, tMath - .2); DRAW(tl, cracks, tMath, .4); tl.to(light, { scale: 3, svgOrigin: `${GX} ${GYc}`, opacity: .6, duration: 1, ease: 'power2.in' }, tMath);
    tl.to(big, { opacity: 1, duration: 1.2 }, tMath + .4); tl.to([box, cracks], { opacity: 0, duration: .6 }, tMath + .7); tl.to(eq, { opacity: .25, duration: .6 }, tMath + .5);
    SHOW(tl, lMath, tMath + .3); man.face(tl, tMath + .3, 'wow'); man.walk(tl, tMath + .5, 190, .8, { stride: 40 }); man.turn(tl, tMath + 1.4, 1);
    tl.to(lMath, { opacity: 0, duration: .4 }, tDeep - .2); man.pose(tl, tDeep, 'kneelUp', .8); man.face(tl, tDeep + .3, 'happy'); SHOW(tl, lDeep, tDeep + .3);
    tl.to(big._rays, { rotation: 20, svgOrigin: `${GX} ${GYc}`, duration: 14, ease: 'none' }, tMath + .4);
  };

  // ── 吗哪：旷野里几顶帐篷，两个人饿得没精神 → 上面亮起光，白白的小东西一片片飘下来，落满一地 → 他们走出帐篷，蹲下看：“这是什么？”
  // → 吗哪 = “这是什么” → 捡起来吃，活下来了 → 右上角太阳、月亮轮流转，数到四十年
  A.manna = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 410;
    const t0 = AT(s.at), tDown = OPT(AT, s, 'down', t0 + 2.6), tTents = OPT(AT, s, 'tents', tDown + 1.6), tGround = OPT(AT, s, 'ground', tTents + 1.6), tWhat = OPT(AT, s, 'what', tGround + 2.2),
      tName = OPT(AT, s, 'name', tWhat + 1.6), tEat = OPT(AT, s, 'eat', tName + 3), tForty = OPT(AT, s, 'forty', tEat + 1.8);
    stroke(svg, `M30,${GY} Q200,${GY - 18} 380,${GY - 4} Q600,${GY + 10} 760,${GY - 12} Q880,${GY - 20} 980,${GY}`, { c: '#c8a878', w: 2.4, op: .6 });
    const tent = (x, w = 150, h = 120) => stroke(svg, `M${x - w / 2},${GY} L${x},${GY - h} L${x + w / 2},${GY} M${x},${GY - h} L${x},${GY} M${x - 14},${GY} L${x},${GY - 50} L${x + 14},${GY}`, { c: '#cdbfa3', w: 2.6, fill: 'rgba(120,96,70,.25)' });
    const T = [tent(130), tent(860, 170, 130), tent(300, 120, 100)];
    const p1 = person(svg, { x: 210, y: GY, h: 200, op: 0, beard: true }), p2 = person(svg, { x: 760, y: GY, h: 190, dress: true, veil: true, op: 0, f: -1 });
    p1.pose(tl, 0, 'hugKnees', .01); p2.pose(tl, 0, 'hugKnees', .01); p1.face(tl, 0, 'sad', .01); p2.face(tl, 0, 'sad', .01);
    const LX = 500, LY = 36; const light = glow(svg, LX, LY, 130, { rays: 12, a: .9 });
    const flakes = Array.from({ length: 46 }, (_, i) => { const x = 60 + (i * 197) % 880, y0 = 40 + (i * 53) % 90; const c = mk('circle', { cx: x, cy: y0, r: 3 + (i % 3), fill: '#fbf6ea', opacity: 0 }, svg); return { c, x, y0, yl: GY - 4 - (i % 4) * 3 }; });
    const ask = bubble(svg, 500, 170, 190, 70, 560, 250, { t: '这是什么？', s: 30, c: '#e8d9b8' });
    const lName = lab(svg, 500, 96, '吗哪 ——“这是什么？”', { s: 30, c: GOLD });
    const lEat = lab(svg, 500, GY + 40, '不明白那是什么，可是吃了，活下来了', { s: 24, c: WARM });
    const cyc = mk('g', { opacity: 0 }, svg); const sunM = mk('circle', { cx: 910, cy: 70, r: 18, fill: 'rgba(255,214,140,.8)' }, cyc);
    const cnt = text(svg, 910, 128, '1 年', { s: 24, c: '#e8d9b8', font: 'LXGW WenKai', wt: 400 }); gsap.set(cnt, { opacity: 0 });
    tl.to(T, { opacity: 1, duration: .1 }, t0 - .5); p1.show(tl, t0 - .2, .7); p2.show(tl, t0, .7); p1.breathe(tl, t0, tForty + 6); p2.breathe(tl, t0, tForty + 6);
    tl.to(light, { opacity: .9, duration: .9 }, tDown - .3); tl.to(light._rays, { rotation: 20, svgOrigin: `${LX} ${LY}`, duration: 18, ease: 'none' }, tDown - .3);
    flakes.forEach((f, i) => { const t = tDown + (i % 12) * .14; tl.to(f.c, { opacity: .95, duration: .2 }, t); tl.to(f.c, { attr: { cy: f.yl }, duration: 1.6 + (i % 5) * .2, ease: 'power1.in' }, t); });
    // 走出帐篷
    p1.pose(tl, tTents, 'stand', .5); p2.pose(tl, tTents + .1, 'stand', .5); p1.face(tl, tTents + .3, 'look'); p2.face(tl, tTents + .4, 'look');
    p1.walk(tl, tTents + .5, 440, 1.2, { stride: 40 }); p2.walk(tl, tTents + .6, 590, 1.1, { stride: 40 });
    p1.pose(tl, tGround, 'squat', .5); p2.pose(tl, tGround + .2, 'squat', .5); p1.face(tl, tGround + .3, 'wow'); p2.face(tl, tGround + .4, 'wow');
    POP(tl, ask, tWhat); p2.talk(tl, tWhat, 1.4, 'talk', 'wow');
    UNPOP(tl, ask, tName - .2); SHOW(tl, lName, tName);
    // 吃了，活下来了
    p1.pose(tl, tEat, { a1: 120, e1: 150, a2: 20, e2: 30 }, .4); p2.pose(tl, tEat + .2, { a1: 120, e1: 150, a2: 20, e2: 30 }, .4); p1.face(tl, tEat + .3, 'happy'); p2.face(tl, tEat + .4, 'happy');
    SHOW(tl, lEat, tEat + .2); hearts(tl, svg, 510, GY - 200, tEat + .6, 2, { s: 9 });
    // 四十年
    tl.to(cyc, { opacity: 1, duration: .4 }, tForty); tl.to(cnt, { opacity: 1, duration: .3 }, tForty);
    const yr = { n: 1 }; tl.to(yr, { n: 40, duration: 2.4, ease: 'none', onUpdate: () => { cnt.textContent = Math.round(yr.n) + ' 年'; } }, tForty + .2);
    tl.to(sunM, { attr: { fill: 'rgba(240,226,180,.75)' }, duration: .3, yoyo: true, repeat: 7 }, tForty + .2);
  };

  // ── 不理解，却找到了：左边一个孩子，头上冒问号（妈妈每天上班做什么？为什么这样那样？）→ 他跑过去，扑进妈妈怀里，小爱心
  // → 右边一个学者坐在书桌前，书越堆越高，写了一本很厚的《母爱研究》，可是身边空空的，没有人抱过他 → 你宁愿做哪一个？
  A.childscholar = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 410;
    const t0 = AT(s.at), tWork = OPT(AT, s, 'work', t0 + 1.6), tWhy = OPT(AT, s, 'why', tWork + 1.8), tFind = OPT(AT, s, 'find', tWhy + 1.8), tHug = OPT(AT, s, 'hug', tFind + 1),
      tOther = OPT(AT, s, 'other', tHug + 1.8), tThesis = OPT(AT, s, 'thesis', tOther + 1.4), tNever = OPT(AT, s, 'never', tThesis + 1.4), tWhich = OPT(AT, s, 'which', tNever + 2);
    ground(svg, 30, 440, GY, { a: .38 }); ground(svg, 520, 970, GY, { a: .38 });
    stroke(svg, `M480,80 L480,${GY}`, { c: '#8f8270', w: 1.4, op: .4 });
    const mom = person(svg, { x: 330, y: GY, h: 215, dress: true, op: 0, f: -1 }); mom.face(tl, 0, 'smile', .01);
    const bag = mk('g', {}, mom.root); mk('path', { d: 'M-14,0 h28 v20 h-28 Z M-6,0 v-6 h12 v6', fill: 'rgba(205,191,163,.2)', stroke: '#cdbfa3', 'stroke-width': 2.2 }, bag); mom.hold(bag, 2, 0, 6, 0);
    const kid = person(svg, { x: 110, y: GY, h: 120, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'look', .01);
    const kb = bubble(svg, 150, 150, 150, 90, 120, 262, { kind: 'think' });
    const kq1 = text(kb.inner, 128, 166, '上班？', { s: 22, c: '#c9d6ea', font: 'LXGW WenKai', wt: 400 }); const kq2 = text(kb.inner, 188, 170, '？', { s: 36, c: '#c9d6ea', font: 'Noto Serif SC', wt: 700 }); gsap.set(kq2, { opacity: 0 });
    const lKid = lab(svg, 230, GY + 38, '不理解，却找到了', { s: 26, c: GOLD });
    // 右：学者
    const sch = person(svg, { x: 650, y: GY, h: 210, op: 0, beard: true }); sch.pose(tl, 0, 'sit', .01); sch.face(tl, 0, 'neutral', .01);
    const chr = chair(svg, sch, 650, GY, 1); hide(chr);
    const dk = desk(svg, 700, 900, GY - 110, GY); hide(dk);
    const books = Array.from({ length: 7 }, (_, i) => mk('rect', { x: 760 + (i % 2) * 8, y: GY - 136 - i * 24, width: 110, height: 22, rx: 2, fill: `rgba(${150 + i * 8},${120 + i * 6},${90},.3)`, stroke: '#cdbfa3', 'stroke-width': 1.8, opacity: 0 }, svg));
    const thesis = mk('g', { opacity: 0 }, svg); mk('rect', { x: 710, y: GY - 150, width: 44, height: 38, rx: 3, fill: 'rgba(120,40,40,.55)', stroke: '#e0b4a4', 'stroke-width': 2 }, thesis); text(thesis, 690, GY - 166, '《母爱研究》', { s: 20, c: '#e8d9b8', font: 'LXGW WenKai', wt: 400, a: 'end' });
    const spot = mk('ellipse', { cx: 700, cy: GY - 2, rx: 160, ry: 16, fill: 'rgba(160,170,190,.12)', opacity: 0 }, svg);
    const lSch = lab(svg, 745, GY + 38, '很理解，却没被抱过', { s: 26, c: '#8f98a8' });
    const lWhich = lab(svg, 500, 52, '你宁愿做哪一个？', { s: 30, c: WARM });
    mom.show(tl, t0 - .2, .7); kid.show(tl, t0, .7); mom.breathe(tl, t0, tWhich + 6); kid.breathe(tl, t0, tWhich + 6);
    POP(tl, kb, tWork); kid.face(tl, tWork, 'wow'); tl.to(kq2, { opacity: 1, duration: .3 }, tWhy); kid.pose(tl, tWhy, 'shrug', .4);
    // 找得到妈妈，扑进怀里
    UNPOP(tl, kb, tFind - .2); kid.face(tl, tFind, 'happy'); kid.pose(tl, tFind, 'stand', .3); kid.walk(tl, tFind + .1, 290, .8, { stride: 30 });
    tl.to(bag, { opacity: 0, duration: .3 }, tHug - .3); mom.pose(tl, tHug - .2, 'hug', .5); kid.pose(tl, tHug, 'hug', .4); kid.hop(tl, tHug, 10, 1, .2); mom.face(tl, tHug, 'happy');
    hearts(tl, svg, 300, GY - 220, tHug + .3, 3, { s: 10 }); SHOW(tl, lKid, tHug + .3);
    // 学者
    sch.show(tl, tOther - .3, .7); tl.to([chr, dk], { opacity: 1, duration: .6 }, tOther - .3); sch.breathe(tl, tOther, tWhich + 6);
    books.forEach((b, i) => tl.fromTo(b, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: .25, immediateRender: false }, tOther + .1 + i * .18));
    tl.to(thesis, { opacity: 1, duration: .5 }, tThesis); sch.pose(tl, tThesis, 'sit', .4, { a1: 70, e1: 40 }); sch.gesture(tl, tThesis, 1.4, .5);
    tl.to(spot, { opacity: 1, duration: .8 }, tNever); sch.face(tl, tNever + .2, 'sad'); SHOW(tl, lSch, tNever + .4);
    SHOW(tl, lWhich, tWhich);
  };

  // ── 是神找到了我们：夜里一片荒野（几丛荆棘），一个人提着一盏小灯东找西找（“我们找神？”）→ 灯灭了，他坐下来抱着膝盖
  // → 远处一团光沿着路过来，找到他、把他围起来 → 他抬起头，站起来
  A.found = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 410;
    const t0 = AT(s.at), tFound = OPT(AT, s, 'found', t0 + 2), tSeek = OPT(AT, s, 'seek', tFound + 2.6);
    ground(svg, 40, 960, GY, { a: .38 });
    const bush = (x, k = 1) => stroke(svg, `M${x},${GY} q-6,-40 -30,-56 M${x},${GY} q4,-50 18,-70 M${x},${GY} q14,-30 40,-40 M${x - 20},${GY - 40} l-10,-6 M${x + 10},${GY - 50} l10,-8`, { c: '#7a7266', w: 2.4, op: .8 * k });
    [120, 300, 860, 940].forEach(x => bush(x));
    const man = person(svg, { x: 380, y: GY, h: 200, op: 0 }); man.face(tl, 0, 'worry', .01);
    const lamp = mk('g', {}, man.root); mk('path', { d: 'M-8,0 h16 v18 h-16 Z M0,-10 v10', fill: 'rgba(255,214,140,.5)', stroke: '#e8d9b8', 'stroke-width': 2 }, lamp); man.hold(lamp, 1, 0, 6, 0);
    const lSeek = lab(svg, 500, 80, '我们找神？', { s: 28, c: '#c9d6ea' });
    const PATH = `M-40,240 C120,160 260,300 420,250 S640,200 700,300`;
    const road = stroke(svg, PATH, { c: 'rgba(255,226,160,.0)', w: 2 });
    const L = road.getTotalLength();
    const seeker = glow(svg, 0, 0, 90, { rays: 10, a: .95 });
    const st = { p: 0 }; const upd = () => { const pt = road.getPointAtLength(st.p * L); gsap.set(seeker, { x: pt.x, y: pt.y }); };
    upd();
    const lFound = lab(svg, 500, 80, '不是我们找到神，是神找到了我们', { s: 28, c: GOLD });
    man.show(tl, t0 - .2, .7); man.breathe(tl, t0, tSeek + 8);
    man.pose(tl, t0, { a1: 100, e1: 10 }, .4); man.walk(tl, t0 + .3, 560, 1.4, { stride: 36 }); man.walk(tl, t0 + 1.9, 470, 1, { stride: 36 }); SHOW(tl, lSeek, OPT(AT, s, 'seekl', t0 + .4));
    // 灯灭了，坐下来
    tl.to(lamp, { opacity: .2, duration: .5 }, tFound - .9); man.pose(tl, tFound - .6, 'hugKnees', .7); man.face(tl, tFound - .4, 'sad');
    tl.to(lSeek, { opacity: 0, duration: .4 }, tFound - .3);
    // 光找到他
    tl.to(seeker, { opacity: .95, duration: .5 }, tFound - .2); tl.to(st, { p: 1, duration: 2.2, ease: 'power1.inOut', onUpdate: upd }, tFound - .2);
    tl.to(seeker._rays, { rotation: 30, transformOrigin: '50% 50%', duration: 12, ease: 'none' }, tFound);
    SHOW(tl, lFound, tFound + .4); tl.to(seeker, { scale: 1.6, duration: 1, ease: 'power2.out' }, tFound + 2);
    man.face(tl, tFound + 2.1, 'look'); man.to(tl, tFound + 2.1, .6, { head: -18 });
    man.pose(tl, tSeek, 'stand', .7); man.face(tl, tSeek + .3, 'happy'); hearts(tl, svg, 470, GY - 230, tSeek + .5, 3, { s: 10, c: GOLD });
  };

  // ── 向聪明通达人就藏起来，向婴孩就显出来：左边两个学问人抱着厚书，仰头看，前面挡着一道帘子，光被藏起来了；
  // 右边一个小摇篮，光照进来，婴儿在光里笑
  A.revealed = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 410;
    const t0 = AT(s.at), tHide = OPT(AT, s, 'hide', t0 + 2), tShow = OPT(AT, s, 'show', tHide + 1.6), tBaby = OPT(AT, s, 'baby', tShow + 3);
    ground(svg, 40, 960, GY, { a: .38 });
    const w1 = person(svg, { x: 140, y: GY, h: 215, op: 0, beard: true }), w2 = person(svg, { x: 250, y: GY, h: 205, op: 0 });
    [w1, w2].forEach(p => { p.face(tl, 0, 'look', .01); const b = mk('g', {}, p.root); mk('rect', { x: -16, y: -10, width: 32, height: 22, rx: 2, fill: 'rgba(150,110,80,.35)', stroke: '#cdbfa3', 'stroke-width': 2 }, b); p.hold(b, 1, 6, 4, 0); p.pose(tl, 0, 'carry', .01); });
    const LX1 = 230, LY1 = 70; const l1 = glow(svg, LX1, LY1, 90, { rays: 8, a: .9 });
    const curtain = mk('path', { d: `M110,30 Q150,90 130,140 Q170,110 200,150 Q230,110 260,150 Q290,110 330,140 Q320,80 350,30 Z`, fill: 'rgba(70,40,40,.95)', stroke: '#a07a6a', 'stroke-width': 2.4, opacity: 0 }, svg);
    const lHide = lab(svg, 220, GY + 38, '向聪明通达人，就藏起来', { s: 24, c: '#c9d6ea' });
    const cr = crib(svg, 700, GY, 180); hide(cr);
    const bg = mk('g', { opacity: 0 }, svg); const bb = baby(bg, { x: 672, y: GY - 96, r: 17, rot: 0, face: 'content' });
    const LX2 = 700, LY2 = 80; const l2 = glow(svg, LX2, LY2, 130, { rays: 12, a: .95 });
    const beam = mk('path', { d: `M${LX2 - 40},${LY2 + 30} L${LX2 + 40},${LY2 + 30} L${LX2 + 110},${GY - 80} L${LX2 - 110},${GY - 80} Z`, fill: 'rgba(255,236,190,.16)', opacity: 0 }, svg);
    const lShow = lab(svg, 700, GY + 38, '向婴孩，就显出来', { s: 26, c: GOLD });
    w1.show(tl, t0 - .2, .7); w2.show(tl, t0, .7); w1.breathe(tl, t0, tBaby + 6); w2.breathe(tl, t0, tBaby + 6);
    tl.to(l1, { opacity: .8, duration: .8 }, t0); tl.to(cr, { opacity: 1, duration: .6 }, t0 + .3); tl.to(bg, { opacity: 1, duration: .6 }, t0 + .4);
    tl.fromTo(curtain, { opacity: 0, scaleY: .1, transformOrigin: '50% 0%' }, { opacity: 1, scaleY: 1, duration: .8, immediateRender: false }, tHide); tl.to(l1, { opacity: .15, duration: .8 }, tHide + .2);
    SHOW(tl, lHide, OPT(AT, s, 'hidel', tHide + .2)); w1.face(tl, tHide + .5, 'worry'); w2.face(tl, tHide + .6, 'frown');
    tl.to(l2, { opacity: .95, duration: .9 }, tShow - .2); tl.to(beam, { opacity: 1, duration: .8 }, tShow); tl.to(l2._rays, { rotation: 20, svgOrigin: `${LX2} ${LY2}`, duration: 14, ease: 'none' }, tShow);
    SHOW(tl, lShow, tShow + .3); bb.face && bb.face(tl, tShow + .5, 'laugh'); hearts(tl, svg, 690, GY - 150, tShow + .8, 3, { s: 9, c: GOLD });
    sparkle(tl, svg, 690, GY - 110, tBaby, { r: 40 });
  };
  // ── 隔着窗户看神的标本：一只玻璃展柜，里面一团光；一个人隔着玻璃拿着夹板记：属性……、多高？多宽？、教义……（一条条勾上）
  // → “准确地描述，并不意味着信靠”：玻璃挡着，光碰不到他 → 右边一个人跪下来，张开手，光从柜子里出来，落到他身上（交托）
  A.specimen = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 410;
    const t0 = AT(s.at), tAttr = OPT(AT, s, 'attrs', t0 + 2), tSize = OPT(AT, s, 'size', tAttr + 1.8), tDoct = OPT(AT, s, 'doct', tSize + 1.6), tBut = OPT(AT, s, 'but', tDoct + 1.8),
      tTrust = OPT(AT, s, 'trust', tBut + 4.4);
    ground(svg, 40, 960, GY, { a: .38 });
    const CX = 470, CY = 230;
    const stand = stroke(svg, `M${CX - 90},${GY} L${CX - 90},${CY + 80} L${CX + 90},${CY + 80} L${CX + 90},${GY} M${CX - 100},${CY + 80} L${CX + 100},${CY + 80}`, { c: '#bfae92', w: 3 }); hide(stand);
    const light = glow(svg, CX, CY + 10, 60, { rays: 8, a: .95 });
    const glass = mk('g', { opacity: 0 }, svg); mk('rect', { x: CX - 86, y: CY - 70, width: 172, height: 150, fill: 'rgba(170,200,230,.08)', stroke: '#c9d6ea', 'stroke-width': 2.4 }, glass);
    mk('path', { d: `M${CX - 70},${CY - 54} L${CX - 40},${CY - 54} M${CX - 70},${CY - 54} L${CX - 70},${CY - 24}`, stroke: 'rgba(255,255,255,.45)', 'stroke-width': 3, 'stroke-linecap': 'round' }, glass);
    const tag = mk('g', { opacity: 0 }, svg); mk('rect', { x: CX - 40, y: CY + 90, width: 80, height: 26, rx: 3, fill: 'rgba(20,18,22,.85)', stroke: '#bfae92', 'stroke-width': 1.6 }, tag);
    text(tag, CX, CY + 109, '标本', { s: 18, c: '#e8d9b8', font: 'LXGW WenKai', wt: 400 });
    const sch = person(svg, { x: 220, y: GY, h: 215, op: 0, f: 1, beard: true }); sch.face(tl, 0, 'look', .01); sch.pose(tl, 0, 'reach', .01, { a1: 60, e1: 70, a2: 40, e2: 80 });
    const clip = mk('g', {}, sch.root); mk('rect', { x: -14, y: -18, width: 28, height: 36, rx: 2, fill: 'rgba(246,239,224,.2)', stroke: '#f6efe0', 'stroke-width': 2 }, clip); sch.hold(clip, 2, 8, 0, 0);
    const notes = ['属性：……', '多高？多宽？', '教义：……'].map((t, i) => { const g = mk('g', { opacity: 0 }, svg); text(g, 150, 110 + i * 40, t, { s: 24, c: '#c9d6ea', font: 'LXGW WenKai', wt: 400, a: 'start' });
      const ck = label(g, 128, 110 + i * 40, '✓', { s: 24, c: '#9fd39a', font: 'Noto Serif SC', wt: 700 }); return g; });
    const lWin = lab(svg, 330, GY + 38, '隔着窗户，看神的“标本”', { s: 26, c: '#c9d6ea' });
    const lBut = lab(svg, 330, GY + 38, '描述得再准确，也不等于信靠', { s: 26, c: '#e0b4a4' });
    const kn = person(svg, { x: 790, y: GY, h: 205, op: 0, f: -1 }); kn.face(tl, 0, 'look', .01);
    const beam = mk('path', { d: `M${CX + 40},${CY - 20} Q${640},${CY - 140} ${780},${GY - 210}`, fill: 'none', stroke: 'rgba(255,226,160,.55)', 'stroke-width': 26, 'stroke-linecap': 'round', opacity: 0 }, svg);
    const aura = mk('ellipse', { cx: 790, cy: GY - 90, rx: 80, ry: 120, fill: 'rgba(255,226,160,.14)', stroke: 'rgba(255,226,160,.5)', 'stroke-width': 2, opacity: 0 }, svg);
    const lTrust = lab(svg, 790, GY + 38, '真正地信靠神', { s: 26, c: GOLD });
    tl.to([stand, glass], { opacity: 1, duration: .7 }, t0 - .3); tl.to(tag, { opacity: 1, duration: .5 }, OPT(AT, s, 'tagl', t0 - .3)); tl.to(light, { opacity: .9, duration: .8 }, t0 - .2); tl.to(light._rays, { rotation: 18, svgOrigin: `${CX} ${CY + 10}`, duration: 16, ease: 'none' }, t0);
    sch.show(tl, t0, .7); sch.breathe(tl, t0, tTrust + 8); SHOW(tl, lWin, OPT(AT, s, 'winl', t0 + .4));
    [tAttr, tSize, tDoct].forEach((t, i) => { tl.to(notes[i], { opacity: 1, duration: .4 }, t + .1); sch.gesture(tl, t, .9, .4); });
    // 描述得再准确，也不等于信靠：他还在玻璃外面
    tl.to(lWin, { opacity: 0, duration: .4 }, tBut - .2); SHOW(tl, lBut, tBut); sch.face(tl, tBut + .3, 'neutral'); tl.to(notes, { opacity: .45, duration: .6 }, tBut + .5);
    // 交托：右边一个人跪下来，光从柜子里出来落到他身上
    kn.show(tl, tTrust - 1.2, .7); kn.breathe(tl, tTrust - 1, tTrust + 8); kn.pose(tl, tTrust - .4, 'kneelUp', .8, { a1: 120, e1: 20, a2: 110, e2: 24 });
    tl.to(beam, { opacity: 1, duration: 1 }, tTrust); tl.to(aura, { opacity: 1, duration: .8 }, tTrust + .6); kn.face(tl, tTrust + .6, 'happy');
    tl.to(lBut, { opacity: 0, duration: .4 }, tTrust - .2); SHOW(tl, lTrust, OPT(AT, s, 'trustl', tTrust + .4)); hearts(tl, svg, 790, GY - 230, tTrust + 1, 3, { s: 10, c: GOLD });
  };
})();
