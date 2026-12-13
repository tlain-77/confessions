// 第九讲（卷一第六章中 · 我的幼年早已死去，而我还活着）里每一个例子的火柴人动画。
// 火柴人、婴儿和各种画法都用 fig.js（window.FIG）和 anim.js（window.AH）的；挂到 window.ANIMS 上，场景表 self11_lec.js 里用 anim: '名字'。
// 神不画成人：只画成光（glow）。比方里的人（父亲、建筑师、法官）照常画成人。
(function () {
  const { mk, text, DRAW, SHOW, GOLD, PAPER, CORAL, WATER } = window.AH;
  const { person, baby, stroke, pen, shown, ground, glow, bubble, POP, UNPOP, POPT, hearts, zzz, haha, sparkle, label, HEART, BOTTLE, rgba, SKY, DIM, WARM, ROSE,
    base, OPT, house, junk, desk, chair, page, thread, padlock } = window.FIG;
  const A = window.ANIMS;
  const hide = (...els) => gsap.set(els, { opacity: 0 });
  const fadeIn = (tl, e, t, d = .7, o = 1) => tl.to(e, { opacity: o, duration: d }, t);
  const fadeOut = (tl, e, t, d = .6) => tl.to(e, { opacity: 0, duration: d }, t);
  // 小摇篮（篮子 + 两条腿），中心 x、地面 gy
  const crib = (par, x, gy, w = 170, o = {}) => stroke(par, `M${x - w / 2},${gy - 96} Q${x},${gy - 34} ${x + w / 2},${gy - 96} M${x - w / 2 - 8},${gy - 96} L${x + w / 2 + 8},${gy - 96} M${x - w * .32},${gy - 62} L${x - w * .42},${gy} M${x + w * .32},${gy - 62} L${x + w * .42},${gy}`, { c: o.c || '#cdbfa3', w: 3 });
  // 箭头（细线 + 尖），先画出来再说
  const arrow = (par, x0, y0, x1, y1, bend, o = {}) => {
    const g = thread(par, x0, y0, x1, y1, bend, { c: o.c || GOLD, w: o.w || 2.6 });
    const cx2 = x1 - bend, cy2 = (y0 + 2 * y1) / 3, L = 14;                       // 末端的方向 = 第二个控制点 → 终点
    const a = (x1 - cx2 || y1 - cy2) ? Math.atan2(y1 - cy2, x1 - cx2) : Math.atan2(y1 - y0, x1 - x0);
    const head = mk('path', { d: `M${x1 - L * Math.cos(a - .45)},${y1 - L * Math.sin(a - .45)} L${x1},${y1} L${x1 - L * Math.cos(a + .45)},${y1 - L * Math.sin(a + .45)}`, fill: 'none', stroke: o.c || GOLD, 'stroke-width': 2.6, 'stroke-linecap': 'round', opacity: 0 }, par);
    return { g, head };
  };
  const drawArrow = (tl, ar, t, d = .7) => { DRAW(tl, ar.g, t, d); tl.to(ar.head, { opacity: 1, duration: .2 }, t + d * .9); };
  const X = (par, x, y, s = 40) => { const e = label(par, x, y, '✗', { s, c: '#e0a08c', font: 'Noto Serif SC', wt: 700 }); gsap.set(e, { opacity: 0 }); return e; };
  const OK = (par, x, y, s = 40) => { const e = label(par, x, y, '✓', { s, c: '#9fd39a', font: 'Noto Serif SC', wt: 700 }); gsap.set(e, { opacity: 0 }); return e; };
  // 一排小星星（夜空），会一闪一闪
  const stars = (tl, par, pts, t0, t1) => pts.map(([x, y, r], i) => { const s = mk('circle', { cx: x, cy: y, r, fill: '#fff4d6', opacity: 0 }, par);
    tl.to(s, { opacity: .9, duration: .6 }, t0 + i * .06); const n = Math.max(1, Math.floor((t1 - t0) / 1.4));
    tl.to(s, { opacity: .35, duration: .7, yoyo: true, repeat: 2 * n - 1, ease: 'sine.inOut' }, t0 + .7 + (i % 5) * .23); return s; });

  // ── 通读之后：前一半像一个父亲在观察自己的孩子（俯在摇篮边看，心里冒出小爱心）；后一半像一个人站在夜里，抬头问天（星星、月亮、一个问号飘上去）
  A.twohalves = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 430), GY = 370;
    const t0 = AT(s.at), tNight = OPT(AT, s, 'night', t0 + 3.2), tAsk = OPT(AT, s, 'ask', tNight + 1.6);
    ground(svg, 40, 460, GY, { a: .38 }); ground(svg, 540, 960, GY, { a: .38 });
    const div = stroke(svg, `M500,60 L500,${GY}`, { c: '#8f8270', w: 1.6, op: .5 });
    // 左：摇篮、婴儿、父亲
    const cr = crib(svg, 210, GY, 160); hide(cr);
    const bb = baby(svg, { x: 182, y: GY - 92, r: 15, rot: 0, face: 'content', op: 0 });
    const fa = person(svg, { x: 360, y: GY, h: 220, f: -1, op: 0 }); fa.face(tl, 0, 'smile', .01);
    const l1 = label(svg, 250, GY + 44, '像一个父亲，在观察自己的孩子', { s: 26, c: WARM });
    // 右：夜空、月亮、抬头的人
    const sky = mk('g', { opacity: 0 }, svg);
    mk('path', { d: 'M890,70 a26,26 0 1 0 22,40 a20,20 0 1 1 -22,-40 Z', fill: 'rgba(255,240,200,.25)', stroke: '#f6e3b4', 'stroke-width': 2 }, sky);
    const man = person(svg, { x: 720, y: GY, h: 220, op: 0 }); man.face(tl, 0, 'neutral', .01);
    const q = label(svg, 790, 150, '？', { s: 44, c: GOLD, font: 'Noto Serif SC', wt: 700 });
    const l2 = label(svg, 750, GY + 44, '像一个人站在夜里，抬头问天', { s: 26, c: '#c9d6ea' });
    hide(l1, l2, q, div);
    // 前一半
    tl.to([cr, div], { opacity: 1, duration: .6 }, t0 - .2); bb.show(tl, t0, .7); fa.show(tl, t0 + .1, .8); fa.breathe(tl, t0, tAsk + 5);
    fa.pose(tl, t0 + .5, { a1: 34, e1: 50, a2: 24, e2: 58, lean: 22, head: 24 }, .8); SHOW(tl, l1, t0 + .6);
    bb.flail(tl, t0 + 1.2, 1.6, .6); bb.face(tl, t0 + 1.3, 'laugh'); hearts(tl, svg, 280, GY - 200, t0 + 1.4, 2, { s: 10 });
    // 后一半
    tl.to(sky, { opacity: 1, duration: .8 }, tNight - .3);
    stars(tl, svg, [[580, 80, 2.4], [640, 140, 1.8], [700, 60, 2.2], [770, 110, 1.6], [830, 50, 2], [940, 160, 1.8], [610, 200, 1.6], [880, 210, 2]], tNight - .2, tAsk + 6);
    man.show(tl, tNight, .8); man.breathe(tl, tNight, tAsk + 6); SHOW(tl, l2, tNight + .5);
    man.to(tl, tAsk - .3, .8, { head: -34 }); man.pose(tl, tAsk - .2, { a1: 58, e1: 30, a2: -10, e2: 14, head: -34 }, .8); man.face(tl, tAsk, 'look');
    tl.fromTo(q, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .8, ease: 'power2.out', immediateRender: false }, tAsk + .2);
    tl.to(q, { y: -16, duration: 1.6, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tAsk + 1);
  };

  // ── 婴儿会笑：先是睡着笑（Z），后来醒着也笑 → 熬了几个星期的夜的大人（一个个月亮）俯下身，孩子第一次对着他笑，大人一下子亮了：都值了
  // → 之前只会接受（灰箭头：奶瓶给他）→ 现在会对给他东西的人笑（金箭头：笑回去）
  A.firstsmile = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 500), GY = 420;
    const t0 = AT(s.at), tAwake = OPT(AT, s, 'awake', t0 + 2), tFirst = OPT(AT, s, 'first', tAwake + 3), tNights = OPT(AT, s, 'nights', tFirst + 2), tWorth = OPT(AT, s, 'worth', tNights + 2),
      tResp = OPT(AT, s, 'resp', tWorth + 2), tTake = OPT(AT, s, 'take', tResp + 2), tSmile = OPT(AT, s, 'smile', tTake + 2);
    ground(svg, 40, 960, GY, { a: .38 });
    const cr = crib(svg, 340, GY, 200); hide(cr);
    const bb = baby(svg, { x: 306, y: GY - 98, r: 20, rot: 0, face: 'sleep', op: 0 });
    const pa = person(svg, { x: 540, y: GY, h: 240, f: -1, op: 0, dress: true }); pa.face(tl, 0, 'tired', .01);
    const moons = [0, 1, 2, 3, 4].map(i => mk('path', { d: `M${450 + i * 58},${96} a19,19 0 1 0 16,29 a15,15 0 1 1 -16,-29 Z`, fill: 'rgba(255,240,200,.32)', stroke: '#f2e2b8', 'stroke-width': 2.4, opacity: 0 }, svg));
    const lNights = label(svg, 566, 60, '几个星期熬的夜', { s: 26, c: '#c9d6ea' }), lWorth = label(svg, 566, 170, '都值了', { s: 36, c: GOLD });
    const lResp = label(svg, 300, 210, '第一次“回应”', { s: 28, c: GOLD });
    const lTake = label(svg, 500, GY + 42, '以前：只会接受', { s: 26, c: '#b5aa96' }), lBack = label(svg, 500, GY + 42, '现在：会对给他东西的人笑', { s: 28, c: GOLD });
    const bot = BOTTLE(svg); gsap.set(bot, { x: 470, y: 250, scale: .9, opacity: 0 });
    const love = mk('path', { d: HEART(0, 0, 11), fill: 'rgba(232,140,120,.7)', stroke: CORAL, 'stroke-width': 2, opacity: 0 }, svg);
    hide(lNights, lWorth, lTake, lBack, lResp);
    tl.to(cr, { opacity: 1, duration: .6 }, t0 - .3); bb.show(tl, t0 - .1, .7);
    // 睡着笑
    zzz(tl, svg, 280, GY - 150, t0 + .2, tAwake - t0);
    // 醒着也笑
    bb.face(tl, tAwake, 'laugh'); bb.flail(tl, tAwake + .1, 1.4, .7);
    // 熬夜的大人：一个个月亮
    pa.show(tl, tFirst - .8, .8); pa.breathe(tl, tFirst - .8, tSmile + 5);
    moons.forEach((m, i) => tl.fromTo(m, { opacity: 0, scale: .6, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: .35, ease: 'back.out(2)', immediateRender: false }, tNights + i * .2)); SHOW(tl, lNights, tNights);
    pa.face(tl, tNights + .2, 'yawn'); pa.face(tl, tNights + 1.2, 'tired');
    // 第一次对着你笑 → 都值了
    pa.pose(tl, tFirst - .2, { a1: 30, e1: 40, a2: 20, e2: 50, lean: 24, head: 24 }, .7);
    bb.face(tl, tFirst + .4, 'happy'); bb.to(tl, tFirst + .3, .5, { head: -20 });
    sparkle(tl, svg, 380, GY - 160, tWorth - .1, { r: 30 }); pa.face(tl, tWorth, 'happy');
    tl.to(moons, { opacity: 0, scale: .6, transformOrigin: '50% 50%', duration: .5, stagger: .05 }, tWorth); tl.to(lNights, { opacity: 0, duration: .4 }, tWorth); SHOW(tl, lWorth, tWorth + .1);
    hearts(tl, svg, 470, GY - 250, tWorth + .2, 3, { s: 12 });
    // 回应
    tl.to(lWorth, { opacity: 0, duration: .4 }, tResp - .2); SHOW(tl, lResp, tResp);
    // 以前只会接受：奶瓶递过去
    tl.to(lResp, { opacity: 0, duration: .4 }, tTake - .3);
    tl.to(bot, { opacity: 1, duration: .3 }, tTake); tl.to(bot, { x: 360, y: GY - 120, rotation: -60, duration: .9, ease: 'power2.inOut' }, tTake + .2); SHOW(tl, lTake, tTake + .2);
    bb.face(tl, tTake + 1, 'suck');
    // 现在会笑回去：一颗小心飞回大人那里
    tl.to(bot, { opacity: 0, duration: .4 }, tSmile - .2); bb.face(tl, tSmile, 'laugh'); bb.flail(tl, tSmile, 1.6, .8);
    tl.to(lTake, { opacity: 0, duration: .4 }, tSmile); SHOW(tl, lBack, tSmile + .2);
    tl.fromTo(love, { opacity: 0, x: 320, y: GY - 130, scale: .6 }, { opacity: 1, scale: 1.2, duration: .3, immediateRender: false }, tSmile + .2);
    tl.to(love, { x: 470, y: GY - 230, duration: .9, ease: 'sine.inOut' }, tSmile + .4); tl.to(love, { opacity: 0, scale: 2, duration: .4 }, tSmile + 1.3);
    pa.face(tl, tSmile + 1.2, 'laugh'); sparkle(tl, svg, 470, GY - 230, tSmile + 1.3, { r: 26 }); hearts(tl, svg, 500, GY - 260, tSmile + 1.4, 2, { s: 10 });
  };

  // ── 第十四句：他用了两个办法——① 听别人的见证（父母在左边讲“你小时候先是睡着笑……”）② 看别的孩子（右边摇篮里别的婴儿也在笑）
  A.twoways = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 410;
    const t0 = AT(s.at), tTold = OPT(AT, s, 'told', t0 + 1.2), tWhy = OPT(AT, s, 'why', tTold + 2.5), tSee = OPT(AT, s, 'see', tWhy + 1.2), tHear = OPT(AT, s, 'hear', tSee + 4), tLook = OPT(AT, s, 'look', tHear + 1.8);
    ground(svg, 40, 960, GY, { a: .38 });
    const aug = person(svg, { x: 500, y: GY, h: 236, op: 0, mitre: true, beard: true }); aug.face(tl, 0, 'neutral', .01);
    const dad = person(svg, { x: 120, y: GY, h: 226, op: 0, beard: true }), mom = person(svg, { x: 220, y: GY, h: 212, op: 0, dress: true, veil: true });
    dad.face(tl, 0, 'smile', .01); mom.face(tl, 0, 'talkh', .01);
    const tell = bubble(svg, 250, 90, 330, 70, 230, 168, { t: '你小时候，先是睡着笑', s: 26, c: WARM });
    const cr = crib(svg, 820, GY, 170); hide(cr);
    const other = baby(svg, { x: 792, y: GY - 94, r: 16, rot: 0, face: 'sleep', op: 0 });
    const q = label(svg, 540, 150, '？', { s: 40, c: GOLD, font: 'Noto Serif SC', wt: 700 });
    const l1 = label(svg, 170, GY + 44, '① 听别人的见证', { s: 28, c: GOLD }), l2 = label(svg, 820, GY + 44, '② 看别的孩子', { s: 28, c: GOLD });
    hide(q, l1, l2);
    aug.show(tl, t0, .8); aug.breathe(tl, t0, tLook + 5);
    // 别人告诉我的
    dad.show(tl, tTold - .3, .7); mom.show(tl, tTold - .2, .7); POP(tl, tell, tTold + .2); mom.talk(tl, tTold + .2, 2.2, 'talkh', 'smile'); mom.gesture(tl, tTold + .2, 2, .6);
    aug.turn(tl, tTold, -1); aug.to(tl, tTold + .3, .5, { head: 10 }); aug.nod(tl, tTold + 1.2, 2, 8);
    // 为什么相信？
    POPT(tl, q, tWhy); aug.face(tl, tWhy, 'look'); tl.to(q, { opacity: 0, duration: .4 }, tSee + .3);
    // 看见别的婴儿也这样
    UNPOP(tl, tell, tSee); tl.to(cr, { opacity: 1, duration: .5 }, tSee - .2); other.show(tl, tSee, .6); aug.turn(tl, tSee, 1); aug.to(tl, tSee + .2, .5, { head: 14 });
    zzz(tl, svg, 770, GY - 140, tSee + .3, 1.6); other.face(tl, tSee + 1.8, 'laugh'); other.flail(tl, tSee + 1.8, 1.4, .6); aug.face(tl, tSee + 2, 'smile'); aug.nod(tl, tSee + 2.2, 2, 8);
    // 两个办法
    SHOW(tl, l1, tHear); tl.to(tell, { opacity: .55, scale: .9, svgOrigin: '230 168', duration: .5 }, tHear); dad.pose(tl, tHear + .1, 'wave', .4); dad.waveHand(tl, tHear + .4, 1.2, .8);
    SHOW(tl, l2, tLook); other.face(tl, tLook + .1, 'happy'); sparkle(tl, svg, 820, GY - 150, tLook + .2, { r: 26 });
  };

  // ── 我们相信自己的生日：蛋糕上点着蜡烛 → 父母说“你是那天生的” → 出生证明上这么写（盖着章）→ 自己一点都不记得（想的泡泡里只有问号）
  // → 凭着信心接受：点点头，吹蜡烛
  A.birthday = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 400;
    const t0 = AT(s.at), tPar = OPT(AT, s, 'parents', t0 + 1.4), tPaper = OPT(AT, s, 'paper', tPar + 1.6), tNone = OPT(AT, s, 'none', tPaper + 2.2), tFaith = OPT(AT, s, 'faith', tNone + 2.6);
    ground(svg, 40, 960, GY, { a: .38 });
    const me = person(svg, { x: 430, y: GY, h: 230, op: 0 }); me.face(tl, 0, 'smile', .01);
    // 蛋糕（小桌上）
    const tb = desk(svg, 520, 640, GY - 80, GY); hide(tb);
    const cake = mk('g', { opacity: 0 }, svg);
    mk('path', { d: `M532,${GY - 80} L532,${GY - 126} Q580,${GY - 140} 628,${GY - 126} L628,${GY - 80} Z`, fill: 'rgba(246,225,200,.18)', stroke: '#f0dcc0', 'stroke-width': 2.4 }, cake);
    mk('path', { d: `M532,${GY - 106} q12,10 24,0 q12,10 24,0 q12,10 24,0 q12,10 24,0`, fill: 'none', stroke: '#e8b4a0', 'stroke-width': 2 }, cake);
    const flames = [556, 580, 604].map(x => { mk('path', { d: `M${x},${GY - 132} L${x},${GY - 154}`, stroke: '#cdbfa3', 'stroke-width': 2.4 }, cake); return mk('path', { d: `M${x},${GY - 170} q6,8 0,14 q-6,-6 0,-14 Z`, fill: '#ffd98a', opacity: .95 }, cake); });
    const mom = person(svg, { x: 180, y: GY, h: 212, op: 0, dress: true, veil: true }); mom.face(tl, 0, 'talkh', .01);
    const say = bubble(svg, 240, 96, 250, 66, 200, 168, { t: '你是那天生的！', s: 28, c: WARM });
    const cert = page(svg, 810, 220, 220, 230, '出生证明', ['姓名 ……', '生于 ……'], { s: 22, lh: 40, ts: 24 });
    const stamp = mk('circle', { cx: 860, cy: 300, r: 22, fill: 'rgba(200,60,50,.25)', stroke: '#d9654f', 'stroke-width': 2.4, opacity: 0 }, svg);
    const th = bubble(svg, 470, 70, 120, 80, 452, 150, { kind: 'think', t: '？', s: 40, c: '#c9d6ea' });
    const lFaith = label(svg, 500, GY + 40, '连生日，都是凭着信心接受的', { s: 28, c: GOLD });
    hide(lFaith);
    tl.to([tb, cake], { opacity: 1, duration: .6 }, t0 - .2); me.show(tl, t0, .8); me.breathe(tl, t0, tFaith + 5);
    flames.forEach((f, i) => tl.to(f, { scaleY: .8, transformOrigin: '50% 100%', duration: .25 + i * .04, yoyo: true, repeat: 2 * Math.round((tFaith - t0 + 2) / .5) - 1, ease: 'sine.inOut' }, t0));
    // 父母这么说
    mom.show(tl, tPar - .3, .7); POP(tl, say, tPar); mom.talk(tl, tPar, 1.6, 'talkh', 'smile'); me.turn(tl, tPar, -1); me.nod(tl, tPar + .8, 2, 7);
    // 出生证明上这么写
    tl.to(cert.g, { opacity: 1, duration: .6 }, tPaper); tl.fromTo(stamp, { opacity: 0, scale: 1.6, svgOrigin: '860 300' }, { opacity: 1, scale: 1, duration: .35, ease: 'back.out(2)', immediateRender: false }, tPaper + .7);
    me.turn(tl, tPaper + .1, 1);
    // 自己一点都不记得
    UNPOP(tl, say, tNone - .2); POP(tl, th, tNone); me.face(tl, tNone, 'worry'); me.to(tl, tNone, .5, { head: -10 });
    // 凭着信心接受：点头、吹蜡烛
    UNPOP(tl, th, tFaith); me.face(tl, tFaith, 'smile'); me.nod(tl, tFaith + .2, 2, 8); SHOW(tl, lFaith, tFaith);
    me.pose(tl, tFaith + 1.2, { lean: 14, head: 10, a1: 20, e1: 30 }, .4); tl.to(flames, { opacity: 0, duration: .25 }, tFaith + 1.6);
    hearts(tl, svg, 580, GY - 200, tFaith + 1.7, 2, { s: 10, c: GOLD });
  };

  // ── 碰到一堵墙：孩子坐在一个透明的罩子里，心里有一团光（他的意愿）→ 外面的人：一个用眼睛看，一个侧着耳朵听 →
  // 看的、听的都碰在墙上弹回去（✗），进不来
  A.wall = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 400;
    const t0 = AT(s.at), tIn = OPT(AT, s, 'inside', t0 + 1.5), tOut = OPT(AT, s, 'outside', tIn + 1.4), tCant = OPT(AT, s, 'cant', tOut + 2), tEyes = OPT(AT, s, 'eyes', tCant + 2);
    ground(svg, 40, 960, GY, { a: .38 });
    const dome = pen(svg, `M370,${GY} L370,240 Q370,110 500,110 Q630,110 630,240 L630,${GY}`, { c: '#b9c6da', w: 3, go: .3 });
    const kid = person(svg, { x: 500, y: GY, h: 150, kind: 'child', hair: true, op: 0, look: 0 }); kid.pose(tl, 0, 'sitFloor', .01); kid.face(tl, 0, 'neutral', .01);
    const will = glow(svg, 500, 272, 46, { a: .95, c0: '#fff1c8', c1: '#ffd98a' });
    const lIn = label(svg, 500, 170, '意愿：在我身内', { s: 24, c: GOLD });
    const eye = person(svg, { x: 170, y: GY, h: 226, op: 0 }), ear = person(svg, { x: 830, y: GY, h: 226, f: -1, op: 0 });
    eye.face(tl, 0, 'look', .01); ear.face(tl, 0, 'neutral', .01);
    const lOut = label(svg, 500, GY + 40, '别人：在我身外', { s: 26, c: '#c9d6ea' });
    const beam = pen(svg, `M200,${GY - 196} L366,${GY - 152}`, { c: '#dfe9f6', w: 3.6, go: .5 });
    const waves = [0, 1, 2].map(i => pen(svg, `M${780 - i * 22},${GY - 210} q-14,22 0,44`, { c: '#dfe9f6', w: 3, go: .5 }));
    const x1 = X(svg, 366, GY - 160, 36), x2 = X(svg, 636, GY - 176, 36);
    const lCant = label(svg, 500, 70, '进不来', { s: 30, c: '#e0b4a4' });
    hide(lIn, lOut, lCant); gsap.set([will], { opacity: 0 });
    DRAW(tl, dome, t0 - .2, 1.2); kid.show(tl, t0, .8); kid.breathe(tl, t0, tEyes + 5);
    // 意愿在我身内
    tl.to(will, { opacity: 1, duration: .8 }, tIn); SHOW(tl, lIn, tIn + .2); kid.face(tl, tIn + .2, 'smile');
    tl.to(will, { scale: 1.12, svgOrigin: '500 272', duration: .9, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tIn + .8);
    // 别人在我身外
    eye.show(tl, tOut, .7); ear.show(tl, tOut + .15, .7); SHOW(tl, lOut, tOut + .3); eye.breathe(tl, tOut, tEyes + 5); ear.breathe(tl, tOut, tEyes + 5);
    // 看：目光碰到墙弹回去
    DRAW(tl, beam, tCant, .5); tl.to(beam, { opacity: 0, duration: .5 }, tCant + 1.6); POPT(tl, x1, tCant + .5); sparkle(tl, svg, 368, GY - 150, tCant + .5, { r: 18, c: '#c9d6ea' });
    eye.pose(tl, tCant + .6, 'shrug', .4); eye.face(tl, tCant + .6, 'worry');
    // 听：侧着耳朵，声音也进不去
    ear.pose(tl, tEyes - .2, { a2: 150, e2: 150, head: -10, lean: 6 }, .4);
    waves.forEach((w, i) => { DRAW(tl, w, tEyes + i * .18, .3); tl.to(w, { x: -96, opacity: 0, duration: .6 }, tEyes + .3 + i * .18); });
    POPT(tl, x2, tEyes + .7); ear.face(tl, tEyes + .8, 'worry'); SHOW(tl, lCant, tEyes + .9); kid.face(tl, tEyes + 1, 'worry');
  };

  // ── 心里有一件事，说了半天，对方还是不懂（问号）→ 越说越急（冒汗、气泡一个接一个）→ 干脆不说了（转过身，心里那团光暗下去）
  A.notunderstood = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 430), GY = 380;
    const t0 = AT(s.at), tThing = OPT(AT, s, 'thing', t0 + 1.4), tTalk = OPT(AT, s, 'talk', tThing + 1.2), tBlank = OPT(AT, s, 'blank', tTalk + 1), tFast = OPT(AT, s, 'fast', tBlank + 1.4), tQuit = OPT(AT, s, 'quit', tFast + 1.4);
    ground(svg, 60, 940, GY, { a: .38 });
    const me = person(svg, { x: 380, y: GY, h: 230, op: 0 }), you = person(svg, { x: 640, y: GY, h: 230, f: -1, op: 0 });
    me.face(tl, 0, 'neutral', .01); you.face(tl, 0, 'neutral', .01);
    const heart = glow(svg, 388, GY - 150, 30, { a: .9, c0: '#fff1c8', c1: '#ffd98a' });
    const lThing = label(svg, 230, 170, '心里有一件事', { s: 26, c: GOLD });
    const scr = (n) => Array.from({ length: n }, (_, i) => `M${-60 + i * 30},${(i % 2) * 6 - 3} q8,-10 16,0 t16,0`).join(' ');
    const bubs = [[470, 96, 200, 64], [420, 60, 160, 54], [540, 50, 150, 50]].map(([x, y, w, h], i) => { const b = bubble(svg, x, y, w, h, 410, 170, { c: '#cdbfa3' });
      mk('path', { d: scr(4), transform: `translate(${x},${y})`, fill: 'none', stroke: '#cdbfa3', 'stroke-width': 2, 'stroke-linecap': 'round' }, b.inner); return b; });
    const q = label(svg, 680, 130, '？', { s: 46, c: '#c9d6ea', font: 'Noto Serif SC', wt: 700 });
    const lQuit = label(svg, 380, GY + 40, '……干脆不说了', { s: 26, c: '#b9c6da' });
    hide(lThing, q, lQuit); gsap.set(heart, { opacity: 0 });
    me.show(tl, t0, .8); you.show(tl, t0 + .2, .8); me.breathe(tl, t0, tQuit + 5); you.breathe(tl, t0, tQuit + 5);
    tl.to(heart, { opacity: 1, duration: .6 }, tThing); SHOW(tl, lThing, tThing);
    // 说了半天
    POP(tl, bubs[0], tTalk); me.talk(tl, tTalk, tQuit - tTalk - .3, 'talk', 'worry'); me.gesture(tl, tTalk, tFast - tTalk, .6);
    // 对方还是不懂
    POPT(tl, q, tBlank); you.face(tl, tBlank, 'blank'); you.pose(tl, tBlank + .2, 'shrug', .4);
    // 越说越急
    POP(tl, bubs[1], tFast); POP(tl, bubs[2], tFast + .5); me.gesture(tl, tFast, tQuit - tFast, 1.3, 3); me.sweat(tl, tFast + .2, 1.6); me.face(tl, tFast + .2, 'talkf');
    tl.to(lThing, { opacity: 0, duration: .4 }, tFast);
    // 干脆不说了
    bubs.forEach((b, i) => UNPOP(tl, b, tQuit + i * .08)); tl.to(q, { opacity: 0, duration: .4 }, tQuit);
    me.face(tl, tQuit + .2, 'sad'); me.pose(tl, tQuit + .2, 'stand', .5, { head: 18 }); me.turn(tl, tQuit + .6, -1);
    tl.to(heart, { opacity: .3, duration: .8 }, tQuit + .5); SHOW(tl, lQuit, tQuit + .4); you.pose(tl, tQuit + .3, 'stand', .5);
  };

  // ── 有一位是能进来的：中间一个人，胸口一颗暗暗的心 → 别人看他：目光停在脸上（人是看外貌）→ 上面的光照下来，一直照进心里，心亮了（耶和华是看内心）
  // → 他舌头上还没说出口的话（一个灰灰的小气泡），光也知道：气泡被光接住
  A.seenheart = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380;
    const t0 = AT(s.at), tFace = OPT(AT, s, 'face', t0 + 2.4), tIn = OPT(AT, s, 'inner', tFace + 1.4), tTongue = OPT(AT, s, 'tongue', tIn + 2.8);
    ground(svg, 60, 940, GY, { a: .38 });
    const LX = 820, LY = 80;
    const light = glow(svg, LX, LY, 100, { rays: 12, a: .9 });
    const me = person(svg, { x: 520, y: GY, h: 236, op: 0, look: 0 }); me.face(tl, 0, 'neutral', .01);
    const hp = mk('path', { d: HEART(520, GY - 150, 13), fill: 'rgba(232,180,160,.12)', stroke: '#c9a49a', 'stroke-width': 2.2, opacity: 0 }, svg);
    const other = person(svg, { x: 200, y: GY, h: 226, op: 0 }); other.face(tl, 0, 'look', .01);
    const gaze = pen(svg, `M232,${GY - 200} L500,${GY - 212}`, { c: '#c9d6ea', w: 2.2, go: .3 });
    const beam = mk('path', { d: `M${LX - 20},${LY + 20} L${LX + 6},${LY + 40} L528,${GY - 140} L512,${GY - 160} Z`, fill: 'rgba(255,236,190,.3)', opacity: 0 }, svg);
    const lFace = label(svg, 300, 120, '人是看外貌', { s: 26, c: '#c9d6ea' }), lIn = label(svg, 700, GY - 30, '耶和华是看内心', { s: 28, c: GOLD });
    const words = bubble(svg, 640, 190, 110, 52, 548, 236, { t: '……', s: 26, c: '#9f9585' });
    const lTongue = label(svg, 700, 300, '没说出口的话，祂都知道', { s: 24, c: GOLD });
    hide(lFace, lIn, lTongue);
    tl.to(light, { opacity: .8, duration: 1 }, t0 - .2); tl.to(light._rays, { rotation: 20, svgOrigin: `${LX} ${LY}`, duration: 14, ease: 'none' }, t0);
    me.show(tl, t0, .8); me.breathe(tl, t0, tTongue + 5); tl.to(hp, { opacity: 1, duration: .6 }, t0 + .3);
    // 人是看外貌
    other.show(tl, tFace - .4, .7); DRAW(tl, gaze, tFace, .5); SHOW(tl, lFace, tFace + .2); other.breathe(tl, tFace, tTongue + 5);
    tl.to(gaze, { opacity: .25, duration: .6 }, tIn);
    // 耶和华是看内心：光一直照进心里
    tl.to(beam, { opacity: 1, duration: .8 }, tIn); tl.to(hp, { fill: 'rgba(255,214,150,.6)', stroke: GOLD, duration: .8 }, tIn + .4); sparkle(tl, svg, 520, GY - 150, tIn + .9, { r: 24 });
    SHOW(tl, lIn, tIn + .3); me.face(tl, tIn + .5, 'look'); me.to(tl, tIn + .4, .6, { head: -14 });
    // 舌头上的话
    POP(tl, words, tTongue); tl.to(words, { x: 140, y: -100, scale: .4, svgOrigin: '548 236', opacity: 0, duration: 1.2, ease: 'power2.in' }, tTongue + 1); tl.to(light, { scale: 1.1, svgOrigin: `${LX} ${LY}`, duration: .4, yoyo: true, repeat: 1 }, tTongue + 2);
    SHOW(tl, lTongue, tTongue + .6); me.face(tl, tTongue + 1.5, 'smile');
  };

  // ── 婴儿说不出来，只能哭（声波）；我们在神面前，有时候也只能叹息（跪着，一缕“唉……”）→ 都飘到光那里，光亮起来：神听得懂
  A.sigh = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 380), GY = 340;
    const t0 = AT(s.at), tWe = OPT(AT, s, 'we', t0 + 1.8), tHear = OPT(AT, s, 'hear', tWe + 2.6);
    ground(svg, 60, 940, GY, { a: .38 });
    const LX = 500, LY = 60;
    const light = glow(svg, LX, LY, 90, { rays: 10, a: .85 });
    const bb = baby(svg, { x: 220, y: GY - 26, r: 22, rot: 0, face: 'cry', op: 0 });
    const cries = [0, 1, 2].map(i => pen(svg, `M${290 + i * 16},${GY - 70 - i * 6} q14,-16 0,-32`, { c: '#a9cdea', w: 2.2, go: .3 }));
    const me = person(svg, { x: 740, y: GY, h: 220, f: -1, op: 0 }); me.pose(tl, 0, 'kneelPray', .01); me.face(tl, 0, 'sad', .01);
    const sighT = label(svg, 650, 170, '唉……', { s: 30, c: '#b9c6da' });
    const wisp = pen(svg, `M700,${GY - 150} C660,200 620,160 560,110`, { c: '#b9c6da', w: 2.2, go: .3 });
    const cwisp = pen(svg, `M320,${GY - 90} C360,200 420,150 450,110`, { c: '#a9cdea', w: 2.2, go: .3 });
    const lHear = label(svg, 500, GY + 34, '可是神听得懂', { s: 30, c: GOLD });
    hide(sighT, lHear);
    tl.to(light, { opacity: .6, duration: 1 }, t0 - .2);
    bb.show(tl, t0, .6); bb.tears(tl, t0 + .2, tHear - t0 + 1); bb.flail(tl, t0 + .2, tHear - t0, .7);
    cries.forEach((c, i) => { const n = Math.max(1, Math.floor((tHear - t0) / 1.2)); DRAW(tl, c, t0 + .3 + i * .2, .4); tl.to(c, { opacity: .2, duration: .6, yoyo: true, repeat: 2 * n - 1 }, t0 + .9 + i * .2); });
    me.show(tl, tWe - .3, .7); me.breathe(tl, tWe, tHear + 5); SHOW(tl, sighT, tWe + .2); me.to(tl, tWe + .2, .6, { head: 24 });
    // 飘到光那里，光亮了
    DRAW(tl, wisp, tHear - .4, 1); DRAW(tl, cwisp, tHear - .3, 1); tl.to(light, { opacity: 1, scale: 1.12, svgOrigin: `${LX} ${LY}`, duration: .8 }, tHear + .4);
    SHOW(tl, lHear, tHear + .3); bb.face(tl, tHear + 1, 'content'); me.face(tl, tHear + 1, 'look'); me.to(tl, tHear + 1, .6, { head: -16 });
    hearts(tl, svg, 500, 160, tHear + 1.2, 2, { s: 10, c: GOLD });
  };

  // ── 婴儿想让人明白（架子上一只球）：就比画（指来指去）、就叫（“啊！啊！”）、用尽各种办法（蹦、蹬腿）→ 大人猜错了：递奶瓶（摇头）、递拨浪鼓（摇头）→ 可是不行
  A.gesture = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 400;
    const t0 = AT(s.at), tDraw = OPT(AT, s, 'draw', t0 + 1.2), tYell = OPT(AT, s, 'yell', tDraw + .9), tAll = OPT(AT, s, 'all', tYell + .9), tNo = OPT(AT, s, 'no', tAll + 1.6);
    ground(svg, 40, 960, GY, { a: .38 });
    const shelf = stroke(svg, `M800,220 L940,220 M812,220 L812,${GY} M928,220 L928,${GY}`, { c: '#bfae92', w: 3 }); hide(shelf);
    const ball = mk('circle', { cx: 870, cy: 196, r: 22, fill: 'rgba(232,180,160,.25)', stroke: '#e8b4a0', 'stroke-width': 2.4, opacity: 0 }, svg);
    const want = bubble(svg, 230, 120, 120, 80, 300, 300, { kind: 'think' }); mk('circle', { cx: 230, cy: 120, r: 16, fill: 'rgba(232,180,160,.25)', stroke: '#e8b4a0', 'stroke-width': 2.2 }, want.inner);
    const kid = person(svg, { x: 330, y: GY, h: 140, kind: 'child', hair: true, op: 0 }); kid.pose(tl, 0, 'sitFloor', .01); kid.face(tl, 0, 'talk', .01);
    const ad = person(svg, { x: 600, y: GY, h: 236, f: -1, op: 0, dress: true }); ad.face(tl, 0, 'smile', .01);
    const ah = bubble(svg, 250, 210, 150, 64, 320, 296, { t: '啊！啊！', s: 30, kind: 'shout', c: '#f0c2b2' });
    const bot = BOTTLE(svg); gsap.set(bot, { x: 520, y: 300, scale: .8, opacity: 0 });
    const rattle = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 0, cy: -16, r: 12, fill: 'rgba(200,214,234,.25)', stroke: '#c9d6ea', 'stroke-width': 2.2 }, rattle); mk('path', { d: 'M0,-4 L0,22', stroke: '#c9d6ea', 'stroke-width': 3, 'stroke-linecap': 'round' }, rattle); gsap.set(rattle, { x: 520, y: 300 });
    const nod = label(svg, 330, 190, '不是这个！', { s: 26, c: '#e0b4a4' }), q = label(svg, 640, 120, '？', { s: 44, c: '#c9d6ea', font: 'Noto Serif SC', wt: 700 });
    hide(nod, q);
    tl.to([shelf, ball], { opacity: 1, duration: .6 }, t0 - .2); kid.show(tl, t0, .7); ad.show(tl, t0 + .2, .7); ad.breathe(tl, t0, tNo + 5); POP(tl, want, t0 + .4);
    // 比画
    kid.pose(tl, tDraw, 'sitFloor', .3, { a1: 120, e1: 0, a2: 60, e2: 40, lean: 6 }); kid.gesture(tl, tDraw, tNo - tDraw + .8, 1.2, 2.6); kid.face(tl, tDraw, 'talkf');
    // 叫
    POP(tl, ah, tYell); kid.hop(tl, tYell + .2, 6, 3, .16);
    // 各种办法；大人猜错：奶瓶、拨浪鼓
    UNPOP(tl, ah, tAll + .6); kid.face(tl, tAll, 'shout');
    ad.pose(tl, tAll - .3, 'kneel1', .5, { a1: 70, e1: 10 }); tl.to(bot, { opacity: 1, duration: .3 }, tAll); tl.to(bot, { x: 440, duration: .6 }, tAll);
    SHOW(tl, nod, tAll + .7); kid.to(tl, tAll + .7, .2, { f: -1 }); kid.to(tl, tAll + .9, .2, { f: 1 }); tl.to(bot, { opacity: 0, duration: .3 }, tAll + 1.2);
    tl.to(rattle, { opacity: 1, duration: .3 }, tAll + 1.3); tl.to(rattle, { x: 440, duration: .5 }, tAll + 1.3); kid.to(tl, tAll + 1.9, .2, { f: -1 }); kid.to(tl, tAll + 2.1, .2, { f: 1 });
    // 可是不行
    tl.to([rattle, nod], { opacity: 0, duration: .4 }, tNo); POPT(tl, q, tNo); ad.face(tl, tNo, 'worry'); ad.pose(tl, tNo + .2, 'shrug', .5, { fk: 1, hy: ad.SH, l1: 90, k1: -90, l2: 0, k2: -90 });
    kid.face(tl, tNo + .3, 'cry'); kid.tears(tl, tNo + .4, 2.4);
  };

  // ── 第二个原因你一定见过：桌上一把刀、一壶冒着热气的水；孩子踮着脚伸手去抓 → 大人当然不给（把刀拿走、把壶推开）
  // → “我要！你不给！”→ 恼怒（跺脚、冒火）→ 大人走来走去（行动自由），孩子一屁股坐在地上 → 躺下蹬腿大哭：用哭来“报复”
  A.knife = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 420;
    const t0 = AT(s.at), tKnife = OPT(AT, s, 'knife', t0 + 1.4), tKettle = OPT(AT, s, 'kettle', tKnife + 1.6), tNo = OPT(AT, s, 'nogive', tKettle + 1.4), tWant = OPT(AT, s, 'want', tNo + 2.2),
      tAngry = OPT(AT, s, 'angry', tWant + 1.6), tFree = OPT(AT, s, 'free', tAngry + 3.4), tCry = OPT(AT, s, 'cry', tFree + 3.6);
    ground(svg, 40, 960, GY, { a: .38 });
    const tb = desk(svg, 620, 860, GY - 120, GY); hide(tb);
    const knife = mk('g', { opacity: 0 }, svg);
    mk('path', { d: 'M0,0 L56,-4 Q66,0 56,6 L0,6 Z', fill: 'rgba(220,228,240,.25)', stroke: '#dfe6f2', 'stroke-width': 2 }, knife); mk('path', { d: 'M0,0 L-26,0 L-26,6 L0,6', fill: 'rgba(160,120,90,.4)', stroke: '#bfae92', 'stroke-width': 2 }, knife);
    gsap.set(knife, { x: 660, y: GY - 130 });
    const kettle = mk('g', { opacity: 0 }, svg);
    mk('path', { d: 'M-34,0 Q-40,-50 0,-54 Q40,-50 34,0 Z M34,-30 L58,-46', fill: 'rgba(205,191,163,.16)', stroke: '#cdbfa3', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, kettle);
    mk('path', { d: 'M-20,-54 Q0,-70 20,-54', fill: 'none', stroke: '#cdbfa3', 'stroke-width': 2.4 }, kettle);
    gsap.set(kettle, { x: 800, y: GY - 120 });
    const steam = [0, 1, 2].map(i => pen(svg, `M${852 + i * 10},${GY - 170} q-10,-16 0,-32 q10,-16 0,-32`, { c: '#dfe6f2', w: 2, go: .3 }));
    const kid = person(svg, { x: 470, y: GY, h: 150, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'smile', .01);
    const ad = person(svg, { x: 200, y: GY, h: 238, op: 0 }); ad.face(tl, 0, 'neutral', .01);
    const want = bubble(svg, 850, 100, 230, 72, 752, 238, { t: '我要！你不给！', s: 28, kind: 'shout', c: '#f0c2b2' });
    const wah = bubble(svg, 250, 170, 200, 88, 380, 352, { t: '哇——！', s: 38, kind: 'shout', c: '#e0a08c', tc: '#f0b4a0' });
    const fumes = [0, 1].map(i => pen(svg, `M${732 + i * 18},${GY - 160} q-6,-12 0,-22 q6,-10 0,-20`, { c: '#e0a08c', w: 2.6, go: .4 }));
    const lFree = label(svg, 700, 70, '大人：想去哪里就去哪里', { s: 26, c: '#c9d6ea' }), lRev = label(svg, 200, GY + 40, '用哭来“报复”', { s: 30, c: '#e0b4a4' });
    hide(lFree, lRev);
    tl.to([tb, knife, kettle], { opacity: 1, duration: .6 }, t0 - .2); steam.forEach((p, i) => { DRAW(tl, p, t0 + i * .3, .8); tl.to(p, { opacity: .3, duration: .8, yoyo: true, repeat: 2 * Math.round((tCry - t0 + 4) / 1.6) - 1, ease: 'sine.inOut' }, t0 + 1 + i * .3); });
    kid.show(tl, t0, .7); ad.show(tl, t0 + .1, .7); kid.breathe(tl, t0, tCry + 5); ad.breathe(tl, t0, tCry + 5);
    // 伸手抓刀
    kid.walk(tl, tKnife - .6, 600, .7, { stride: 30 }); kid.pose(tl, tKnife + .1, 'reachUp', .4, { a1: 120, e1: 4, hy: -8 }); kid.face(tl, tKnife, 'wow'); sparkle(tl, svg, 700, GY - 128, tKnife + .4, { r: 18 });
    // 摸水壶
    kid.walk(tl, tKettle - .2, 740, .6, { stride: 30 }); kid.pose(tl, tKettle + .4, 'reachUp', .4, { a1: 110, e1: 6 });
    // 大人当然不给：把刀拿走、壶推开
    ad.walk(tl, tNo - .6, 560, .8, { stride: 60 }); ad.pose(tl, tNo + .2, 'reach', .3, { a1: 80 });
    tl.to(knife, { x: 520, y: GY - 296, rotation: -20, transformOrigin: '50% 50%', duration: .6 }, tNo + .4); tl.to(kettle, { x: 830, duration: .5 }, tNo + .4); steam.forEach(p => tl.to(p, { x: 30, duration: .5 }, tNo + .4));
    ad.pose(tl, tNo + .4, { a1: 160, e1: 10, a2: -10, e2: 14 }, .5); ad.face(tl, tNo + .5, 'frown');
    kid.pose(tl, tNo + .5, 'stand', .4); kid.turn(tl, tNo + .7, -1); kid.face(tl, tNo + .7, 'frown');
    // 我要！你不给！
    POP(tl, want, tWant); kid.face(tl, tWant, 'shout'); kid.hop(tl, tWant + .2, 8, 3, .14);
    // 恼怒：跺脚、冒火
    fumes.forEach((f, i) => { DRAW(tl, f, tAngry + i * .15, .4); tl.to(f, { opacity: 0, y: -16, duration: .6 }, tAngry + 1.2 + i * .15); });
    kid.face(tl, tAngry, 'angry'); kid.pose(tl, tAngry, { a1: 30, e1: 90, a2: -30, e2: 90, head: -6 }, .3); kid.shakeBody(tl, tAngry + .2, 1.4, 1.2);
    // 大人想去哪里就去哪里；孩子一屁股坐在地上
    UNPOP(tl, want, tFree - .3); tl.to(knife, { opacity: 0, duration: .4 }, tFree);
    kid.pose(tl, tFree - .3, 'stand', .3); kid.walk(tl, tFree - .1, 420, 1.1, { stride: 34 }); kid.pose(tl, tFree + 1.1, 'sitFloor', .4); kid.face(tl, tFree + 1.2, 'sad');
    ad.pose(tl, tFree - .2, 'stand', .4); ad.walk(tl, tFree + .2, 880, 1.2, { stride: 60 }); ad.walk(tl, tFree + 1.6, 640, 1, { stride: 60 }); SHOW(tl, lFree, tFree + .2);
    // 躺下蹬腿大哭：用哭来报复
    tl.to(lFree, { opacity: 0, duration: .4 }, tCry - .2);
    kid.pose(tl, tCry, 'lie', .5); kid.face(tl, tCry + .2, 'cry'); kid.tears(tl, tCry + .3, 4);
    tl.to(kid.st, { l1: 70, l2: 30, duration: .18, yoyo: true, repeat: 2 * Math.round(4 / .36) - 1, ease: 'sine.inOut', onUpdate: kid.draw }, tCry + .5);
    POP(tl, wah, tCry + .4); tl.to(wah, { scale: 1.08, svgOrigin: '420 330', duration: .2, yoyo: true, repeat: 9 }, tCry + 1);
    ad.turn(tl, tCry + .4, -1); ad.pose(tl, tCry + .6, 'face', .4); ad.face(tl, tCry + .6, 'worry'); SHOW(tl, lRev, tCry + .8);
  };

  // ── 先知约拿：右边尼尼微城（城墙、塔楼）→ 他想的是城被火烧（想的泡泡里城在冒火）→ 神没有照他的意思：泡泡破了（✗），城好好的
  // → 大发脾气（跺脚、挥拳）→ 坐在城外的小棚子底下生闷气（抱着胳膊、头上一小片乌云）→ “我发怒以至于死，都合乎理！”
  // → 旁边浮出一个躺在地上打滚的孩子的影子：一个大先知，像个打滚的孩子
  A.jonah = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 420;
    const t0 = AT(s.at), tWho = OPT(AT, s, 'who', t0), tCity = OPT(AT, s, 'city', tWho + 1.6), tAngry = OPT(AT, s, 'angry', tCity + 1.2), tSit = OPT(AT, s, 'sit', tAngry + 1.2), tSay = OPT(AT, s, 'say', tSit + 1.4), tKid = OPT(AT, s, 'kid', tSay + 3.6), tOk = OPT(AT, s, 'ok', tSay + 1.6);
    ground(svg, 40, 960, GY, { a: .38 });
    const city = pen(svg, `M600,${GY} L600,${GY - 120} L640,${GY - 120} L640,${GY - 170} L670,${GY - 190} L700,${GY - 170} L700,${GY - 120} L760,${GY - 120} L760,${GY - 200} L800,${GY - 230} L840,${GY - 200} L840,${GY - 120} L900,${GY - 120} L900,${GY - 160} L930,${GY - 160} L930,${GY}`, { c: '#cdbfa3', w: 2.8, go: .25 });
    const wins = mk('g', { opacity: 0 }, svg); [[620, 340], [680, 280], [790, 260], [810, 330], [870, 340], [915, 300]].forEach(([x, y]) => mk('rect', { x, y, width: 10, height: 16, fill: 'rgba(255,217,138,.6)' }, wins));
    const lCity = label(svg, 765, GY + 40, '尼尼微城', { s: 26, c: '#cdbfa3' });
    const booth = stroke(svg, `M150,${GY} L170,${GY - 150} L330,${GY - 160} L350,${GY} M170,${GY - 150} L330,${GY - 160} M200,${GY - 156} q30,-30 60,-6 q30,-26 60,-8`, { c: '#a9c3a0', w: 2.8 }); hide(booth);
    const jo = person(svg, { x: 420, y: GY, h: 232, op: 0, beard: true }); jo.face(tl, 0, 'neutral', .01);
    const th = bubble(svg, 580, 84, 220, 120, 452, 170, { kind: 'think' });
    mk('path', { d: 'M520,124 L520,84 L544,84 L544,68 L566,56 L588,68 L588,84 L630,84 L630,124 Z', fill: 'none', stroke: '#cdbfa3', 'stroke-width': 2.2 }, th.inner);
    const fire = mk('path', { d: 'M526,82 q10,-30 20,-8 q8,-34 22,-4 q12,-26 18,6 q10,-18 20,10 q8,-14 16,4', fill: 'rgba(255,150,100,.25)', stroke: '#ff9a6a', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, th.inner);
    const xT = X(svg, 580, 106, 60);
    const cloud = mk('path', { d: 'M260,120 q-6,-24 18,-26 q8,-18 28,-8 q20,-8 26,12 q20,4 12,22 Z', fill: 'rgba(120,130,150,.35)', stroke: '#8f98a8', 'stroke-width': 2, opacity: 0 }, svg);
    const say = bubble(svg, 520, 110, 330, 92, 300, 236, { c: '#e0a08c' });
    const s1 = label(say.inner, 520, 102, '我发怒以至于死，', { s: 28, c: '#f0c2b2' }), s2 = label(say.inner, 520, 140, '都合乎理！', { s: 28, c: '#f0c2b2' });
    const ghost = person(svg, { x: 470, y: GY, h: 120, kind: 'child', hair: true, op: 0, c: '#b9c6da' }); ghost.pose(tl, 0, 'lie', .01); ghost.face(tl, 0, 'cry', .01);
    const lKid = label(svg, 470, GY + 40, '一个大先知，像个打滚的孩子', { s: 26, c: '#e0b4a4' });
    hide(lCity, lKid);
    DRAW(tl, city, t0 - .3, 1.4); tl.to(wins, { opacity: 1, duration: .6 }, t0 + .8); SHOW(tl, lCity, tCity + .3); jo.show(tl, tWho, .8); jo.breathe(tl, tWho, tKid + 5);
    // 想的是：城被火烧 → 神没有照他的意思
    POP(tl, th, tCity - .2); jo.face(tl, tCity, 'frown'); jo.pose(tl, tCity, 'point', .4);
    tl.fromTo(fire, { opacity: 0 }, { opacity: 1, duration: .3, yoyo: true, repeat: 3, immediateRender: false }, tCity + .2);
    POPT(tl, xT, tAngry - .3); UNPOP(tl, th, tAngry + .4); tl.to(xT, { opacity: 0, duration: .3 }, tAngry + .5);
    // 大发脾气
    jo.face(tl, tAngry, 'shout'); jo.pose(tl, tAngry, { a1: 150, e1: 60, a2: 140, e2: 70, head: -10 }, .3); jo.shakeBody(tl, tAngry + .2, 1, 1.2); jo.hop(tl, tAngry + .3, 10, 2, .14);
    // 坐在城外生闷气
    tl.to(booth, { opacity: 1, duration: .6 }, tSit - .4); jo.walk(tl, tSit - .3, 260, .8, { stride: 60 }); jo.turn(tl, tSit + .5, 1); jo.pose(tl, tSit + .6, 'sitFloor', .5);
    jo.pose(tl, tSit + 1.1, 'sitFloor', .3, { a1: 12, e1: 92, a2: 18, e2: 84, head: 8 }); jo.face(tl, tSit + .8, 'frown'); tl.to(cloud, { opacity: 1, duration: .6 }, tSit + 1);
    tl.to(cloud, { x: 8, duration: 1.2, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tSit + 1.6);
    // 我发怒以至于死，都合乎理！
    gsap.set(s2, { opacity: 0 }); POP(tl, say, tSay); tl.to(s2, { opacity: 1, duration: .3 }, tOk - .1); jo.talk(tl, tSay, 2.4, 'talkf', 'frown');
    // 像一个躺在地上打滚的孩子
    UNPOP(tl, say, tKid - .3); tl.fromTo(ghost.outer, { opacity: 0 }, { opacity: .6, duration: .8, immediateRender: false }, tKid);
    tl.to(ghost.st, { l1: 70, l2: 30, duration: .18, yoyo: true, repeat: 15, ease: 'sine.inOut', onUpdate: ghost.draw }, tKid + .3);
    SHOW(tl, lKid, tKid + .3);
  };

  // ── 我们有时候也是这样：跪着向光祷告（想的泡泡里是他要的那样东西）→ 神没有照我的意思成就（钟走了一圈，泡泡空了）
  // → 起来，把圣经合上推开 → 背过身去、抱着胳膊不祷告了 → 冷战：他和光之间飘起冰花
  A.coldwar = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 400;
    const t0 = AT(s.at), tPray = OPT(AT, s, 'pray', t0 + 1.2), tNo = OPT(AT, s, 'no', tPray + .9), tBook = OPT(AT, s, 'book', tNo + 2), tStop = OPT(AT, s, 'stop', tBook + 1), tCold = OPT(AT, s, 'cold', tStop + .9);
    ground(svg, 40, 960, GY, { a: .38 });
    const LX = 820, LY = 90;
    const light = glow(svg, LX, LY, 110, { rays: 12, a: .9 });
    const me = person(svg, { x: 450, y: GY, h: 230, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const stand = stroke(svg, `M560,${GY} L580,${GY - 80} M600,${GY} L580,${GY - 80}`, { c: '#bfae92', w: 2.6 }); hide(stand);
    const bookL = mk('path', { d: `M580,${GY - 84} L540,${GY - 96} L540,${GY - 126} L580,${GY - 114} Z`, fill: 'rgba(246,239,224,.15)', stroke: '#f6efe0', 'stroke-width': 2.2, opacity: 0 }, svg);
    const bookR = mk('path', { d: `M580,${GY - 84} L620,${GY - 96} L620,${GY - 126} L580,${GY - 114} Z`, fill: 'rgba(246,239,224,.15)', stroke: '#f6efe0', 'stroke-width': 2.2, opacity: 0 }, svg);
    const wish = bubble(svg, 330, 110, 140, 90, 420, 190, { kind: 'think' }); mk('path', { d: HEART(330, 108, 15), fill: 'rgba(232,180,160,.3)', stroke: ROSE, 'stroke-width': 2 }, wish.inner);
    const clock = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 180, cy: 140, r: 30, fill: 'none', stroke: '#cdbfa3', 'stroke-width': 2.4 }, clock);
    const hand = mk('path', { d: 'M180,140 L180,118', stroke: '#cdbfa3', 'stroke-width': 2.6, 'stroke-linecap': 'round' }, clock);
    const ice = [[610, 160], [660, 230], [700, 140], [640, 300], [720, 270], [580, 240]].map(([x, y]) => { const g = mk('g', { opacity: 0 }, svg);
      [0, 60, 120].forEach(a => mk('path', { d: `M${x - 12 * Math.cos(a * Math.PI / 180)},${y - 12 * Math.sin(a * Math.PI / 180)} L${x + 12 * Math.cos(a * Math.PI / 180)},${y + 12 * Math.sin(a * Math.PI / 180)}`, stroke: '#cfe3f6', 'stroke-width': 2, 'stroke-linecap': 'round' }, g)); return g; });
    const lCold = label(svg, 660, GY + 40, '跟神冷战', { s: 30, c: '#cfe3f6' });
    hide(lCold);
    tl.to(light, { opacity: .85, duration: 1 }, t0 - .2); tl.to(light._rays, { rotation: 20, svgOrigin: `${LX} ${LY}`, duration: 16, ease: 'none' }, t0);
    tl.to([stand, bookL, bookR], { opacity: 1, duration: .6 }, t0); me.show(tl, t0, .8); me.breathe(tl, t0, tCold + 5);
    // 祷告了
    me.pose(tl, tPray - .2, 'kneelPray', .6); me.to(tl, tPray, .5, { head: -8 }); POP(tl, wish, tPray + .3);
    // 没有照我的意思：钟转了一圈，泡泡空了
    tl.to(clock, { opacity: 1, duration: .4 }, tNo); tl.to(hand, { rotation: 360, svgOrigin: '180 140', duration: 1.4, ease: 'none' }, tNo + .2);
    tl.to(wish.inner, { opacity: 0, duration: .6 }, tNo + 1.2); UNPOP(tl, wish, tNo + 1.6); me.face(tl, tNo + 1.2, 'frown'); tl.to(clock, { opacity: 0, duration: .4 }, tNo + 1.8);
    // 不读经了：起来，把书合上推开
    me.pose(tl, tBook - .3, 'stand', .5); me.pose(tl, tBook + .2, 'reach', .3, { a1: 70 });
    tl.to(bookL, { attr: { d: `M580,${GY - 84} L620,${GY - 96} L620,${GY - 126} L580,${GY - 114} Z` }, duration: .35 }, tBook + .4); tl.to([bookL, bookR], { x: 40, opacity: .5, duration: .4 }, tBook + .8);
    // 不祷告了：背过身去，抱着胳膊
    me.turn(tl, tStop, -1); me.pose(tl, tStop + .2, 'cross', .4); me.face(tl, tStop + .3, 'angry');
    // 冷战：冰花
    ice.forEach((g, i) => { tl.fromTo(g, { opacity: 0, y: -10 }, { opacity: .9, y: 0, duration: .5, immediateRender: false }, tCold + i * .15); tl.to(g, { rotation: 60, svgOrigin: `${[610, 660, 700, 640, 720, 580][i]} ${[160, 230, 140, 300, 270, 240][i]}`, duration: 4, ease: 'none' }, tCold + i * .15); });
    SHOW(tl, lCold, tCold + .3);
  };

  // ── 谁有儿子求饼，反给他石头呢？儿子伸手要饼 → 父亲手里一块石头（✗，划掉）→ 换成饼递过去；求鱼 → 一条蛇（✗）→ 换成鱼
  // → 尚且知道拿好东西给儿女：孩子抱着饼和鱼，父亲摸摸他的头，小爱心
  A.bread = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 330), GY = 300;
    const t0 = AT(s.at), tAsk = OPT(AT, s, 'ask', t0 + .2), tStone = OPT(AT, s, 'stone', tAsk + 1.4), tFish = OPT(AT, s, 'fish', tStone + 1.4), tSnake = OPT(AT, s, 'snake', tFish + .8), tGood = OPT(AT, s, 'good', tSnake + 2.4);
    ground(svg, 60, 940, GY, { a: .38 });
    const son = person(svg, { x: 360, y: GY, h: 150, kind: 'child', hair: true, op: 0 }); son.face(tl, 0, 'smile', .01);
    const dad = person(svg, { x: 600, y: GY, h: 240, f: -1, op: 0, beard: true }); dad.face(tl, 0, 'smile', .01);
    const ask1 = bubble(svg, 250, 62, 170, 62, 350, 140, { t: '我要饼。', s: 28, c: WARM }), ask2 = bubble(svg, 250, 62, 170, 62, 350, 140, { t: '我要鱼。', s: 28, c: WARM });
    const item = (d, fill, c) => { const g = mk('g', { opacity: 0 }, svg); mk('path', { d, fill, stroke: c, 'stroke-width': 2.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g); return g; };
    const stone = item('M-22,6 Q-26,-14 -4,-18 Q20,-20 24,0 Q24,16 2,16 Q-20,18 -22,6 Z', 'rgba(150,150,150,.35)', '#a9a9a9');
    const bread = item('M-30,8 Q-32,-18 0,-20 Q32,-18 30,8 Z M-16,-8 l6,-8 M0,-10 l6,-8 M14,-8 l6,-8', 'rgba(222,180,120,.35)', '#e0b98a');
    const snake = item('M-34,6 q10,-20 22,0 q12,20 24,0 q10,-16 20,-6 l6,-2 M38,-2 l8,-4 M38,-2 l8,2', 'none', '#9fc39a');
    const fish = item('M-28,0 C-14,-16 14,-16 26,0 C14,16 -14,16 -28,0 Z M-28,0 L-40,-12 L-38,0 L-40,12 Z', 'rgba(169,205,234,.3)', '#a9cdea');
    [stone, bread, snake, fish].forEach(g => gsap.set(g, { x: 520, y: GY - 170, scale: 1.4 }));
    const x1 = X(svg, 520, GY - 210, 44), x2 = X(svg, 520, GY - 210, 44);
    son.show(tl, t0 - .2, .7); dad.show(tl, t0, .7); son.breathe(tl, t0, tGood + 5); dad.breathe(tl, t0, tGood + 5);
    // 求饼 → 石头？✗ → 饼
    POP(tl, ask1, tAsk); son.pose(tl, tAsk + .1, 'reach', .4, { a1: 80 }); dad.pose(tl, tAsk + .2, 'give', .4);
    tl.to(stone, { opacity: 1, duration: .3 }, tStone); POPT(tl, x1, tStone + .5); tl.to([stone, x1], { opacity: 0, duration: .3 }, tStone + 1.1); dad.face(tl, tStone + .2, 'frown'); dad.to(tl, tStone + .3, .2, { f: 1 }); dad.to(tl, tStone + .5, .2, { f: -1 });
    tl.to(bread, { opacity: 1, duration: .3 }, tStone + 1.2); dad.face(tl, tStone + 1.2, 'smile'); tl.to(bread, { x: 420, y: GY - 120, duration: .6 }, tStone + 1.4); UNPOP(tl, ask1, tStone + 1.2);
    son.face(tl, tStone + 1.9, 'laugh'); son.pose(tl, tStone + 1.9, 'carry', .4);
    // 求鱼 → 蛇？✗ → 鱼
    POP(tl, ask2, tFish); son.pose(tl, tFish + .1, 'reach', .3, { a1: 80 }); tl.to(bread, { x: 380, y: GY - 60, scale: .8, duration: .4 }, Math.max(tFish, tStone + 2));
    tl.to(snake, { opacity: 1, duration: .3 }, tSnake); POPT(tl, x2, tSnake + .4); tl.to(snake, { x: 532, duration: .2, yoyo: true, repeat: 3 }, tSnake + .2); tl.to([snake, x2], { opacity: 0, duration: .3 }, tSnake + 1);
    tl.to(fish, { opacity: 1, duration: .3 }, tSnake + 1.1); tl.to(fish, { x: 430, y: GY - 112, duration: .6 }, tSnake + 1.3); UNPOP(tl, ask2, tSnake + 1.1);
    son.face(tl, tSnake + 1.8, 'laugh'); son.pose(tl, tSnake + 1.8, 'carry', .4);
    // 好东西给儿女
    dad.pose(tl, tGood, 'reach', .4, { a1: 60, e1: 30, lean: 12, head: 14 }); dad.face(tl, tGood, 'happy'); hearts(tl, svg, 470, GY - 230, tGood + .5, 3, { s: 11 });
  };

  // ── 大人讲你小时候，挑着讲、往好的方向讲：奶奶说“你小时候可乖了！”，记忆里的照片带着美颜（光晕、星星、滑块拉满）
  // → 可是一个正在闹脾气的小孩不会修图：地上打滚、大哭 → 你看着他，想的泡泡里浮出当年的自己，一模一样
  A.beauty = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 480), GY = 430;
    const t0 = AT(s.at), tGood = OPT(AT, s, 'good', t0 + 1.4), tSaid = OPT(AT, s, 'said', tGood + 1.4), tFilter = OPT(AT, s, 'filter', tSaid + 2.4), tKid = OPT(AT, s, 'kid', tFilter + 2.2),
      tRaw = OPT(AT, s, 'raw', tKid + 1.4), tSelf = OPT(AT, s, 'self', tRaw + 1.6);
    ground(svg, 40, 960, GY, { a: .38 });
    const gran = person(svg, { x: 140, y: GY, h: 212, op: 0, dress: true, veil: true }); gran.pose(tl, 0, 'stand', .01, { lean: 8, head: 6 }); gran.face(tl, 0, 'talkh', .01);
    const say = bubble(svg, 250, 92, 290, 64, 170, 200, { t: '你小时候可乖了！', s: 28, c: WARM });
    // 记忆里的照片（美颜）
    const ph = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: 270, y: 150, width: 170, height: 140, rx: 6, fill: 'rgba(30,26,20,.85)', stroke: '#e6d6b0', 'stroke-width': 2.4 }, ph);
    const halo = glow(ph, 355, 220, 60, { a: .9, c0: '#fff1c8', c1: '#ffd98a' }); gsap.set(halo, { opacity: 0 });
    const angel = baby(ph, { x: 345, y: 232, r: 18, rot: 0, face: 'content' });
    const slider = mk('g', { opacity: 0 }, svg); mk('path', { d: 'M290,312 L420,312', stroke: '#8f8270', 'stroke-width': 3, 'stroke-linecap': 'round' }, slider);
    const knob = mk('circle', { cx: 290, cy: 312, r: 7, fill: GOLD }, slider); label(slider, 355, 340, '美颜', { s: 20, c: GOLD });
    // 闹脾气的孩子、看着他的你
    const kid = person(svg, { x: 760, y: GY, h: 130, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'angry', .01);
    const wah = bubble(svg, 860, 210, 150, 70, 790, 350, { t: '哇——！', s: 32, kind: 'shout', c: '#e0a08c', tc: '#f0b4a0' });
    const you = person(svg, { x: 580, y: GY, h: 236, op: 0 }); you.face(tl, 0, 'neutral', .01);
    const th = bubble(svg, 600, 90, 150, 100, 590, 176, { kind: 'think' });
    const mini = person(th.inner, { x: 600, y: 120, h: 56, kind: 'child', hair: true, c: '#c9d6ea' }); mini.pose(tl, 0, 'lie', .01); mini.face(tl, 0, 'cry', .01);
    const lRaw = label(svg, 760, GY + 40, '不会修图', { s: 28, c: '#e0b4a4' }), lSelf = label(svg, 600, 30, '当年的自己', { s: 26, c: GOLD });
    hide(lRaw, lSelf);
    gran.show(tl, t0, .8); gran.breathe(tl, t0, tSelf + 5);
    // 挑着讲：你小时候可乖了
    POP(tl, say, tSaid); gran.talk(tl, tSaid, 2, 'talkh', 'happy');
    tl.to(ph, { opacity: 1, duration: .6 }, tGood);
    // 美颜：光晕、星星、滑块拉满
    tl.to(slider, { opacity: 1, duration: .4 }, tFilter); tl.to(knob, { attr: { cx: 420 }, duration: .9, ease: 'power2.inOut' }, tFilter + .2);
    tl.to(halo, { opacity: 1, duration: .8 }, tFilter + .3); sparkle(tl, svg, 300, 170, tFilter + .6, { r: 18 }); sparkle(tl, svg, 410, 270, tFilter + .9, { r: 16 }); angel.face(tl, tFilter + .5, 'laugh');
    // 闹脾气的小孩：不会修图
    you.show(tl, tKid - .4, .7); you.breathe(tl, tKid, tSelf + 5); kid.show(tl, tKid - .2, .6);
    kid.pose(tl, tKid + .2, 'lie', .4); kid.face(tl, tKid + .3, 'cry'); kid.tears(tl, tKid + .4, 4);
    tl.to(kid.st, { l1: 70, l2: 30, duration: .18, yoyo: true, repeat: 2 * Math.round(4.4 / .36) - 1, ease: 'sine.inOut', onUpdate: kid.draw }, tKid + .5);
    POP(tl, wah, tKid + .4); SHOW(tl, lRaw, tRaw); you.turn(tl, tKid + .2, 1); you.face(tl, tKid + .4, 'worry');
    // 看见了当年的自己
    UNPOP(tl, say, tSelf - .4); POP(tl, th, tSelf); SHOW(tl, lSelf, tSelf + .2); you.face(tl, tSelf + .3, 'wow');
    tl.to(mini.st, { l1: 70, l2: 30, duration: .18, yoyo: true, repeat: 11, ease: 'sine.inOut', onUpdate: mini.draw }, tSelf + .3);
  };

  // ── 那个吃奶、会笑、会哭着报复的婴儿，已经不在了（变成虚线、淡去）→ 写这本书的人还活着（桌前写字，暖光）
  // → 一辈子都在跟自己告别：小学的我（背着书包）挥挥手走了，二十岁的我挥挥手走了 → 可是“我”还在
  A.farewell = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 400;
    const t0 = AT(s.at), tGone = OPT(AT, s, 'gone', t0 + 2.4), tAlive = OPT(AT, s, 'alive', tGone + 1), tBye = OPT(AT, s, 'bye', tAlive + 2.6), tBaby = OPT(AT, s, 'baby', tBye + 2.4),
      tSchool = OPT(AT, s, 'school', tBaby + 1.3), tTwenty = OPT(AT, s, 'twenty', tSchool + 1.3), tStill = OPT(AT, s, 'still', tTwenty + 2);
    ground(svg, 40, 960, GY, { a: .38 });
    const bb = baby(svg, { x: 130, y: GY - 22, r: 20, rot: 0, face: 'laugh', op: 0 });
    const kid = person(svg, { x: 300, y: GY, h: 150, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'smile', .01);
    const bag = mk('rect', { x: -12, y: -20, width: 24, height: 30, rx: 5, fill: 'rgba(169,205,234,.3)', stroke: '#a9cdea', 'stroke-width': 2 }, kid.outer); gsap.set(bag, { x: 284, y: GY - 82 });
    const yo = person(svg, { x: 470, y: GY, h: 226, op: 0, hair: true }); yo.face(tl, 0, 'smile', .01);
    const now = person(svg, { x: 760, y: GY, h: 236, op: 0, f: -1, beard: true }); now.pose(tl, 0, 'sit', .01, { a1: 60, e1: 50, a2: 40, e2: 60 }); now.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, now, 760, GY, -1); hide(ch);
    const dk = desk(svg, 610, 700, GY - now.SH - 22, GY); hide(dk);
    const warm = glow(svg, 720, GY - 150, 120, { a: .5, c0: '#ffe9c4', c1: '#f6c98e' }); svg.insertBefore(warm, now.outer);
    const lGone = label(svg, 130, GY + 40, '已经不在了', { s: 24, c: '#9f9585' }), lAlive = label(svg, 740, GY + 40, '写这本书的人，还活着', { s: 26, c: GOLD });
    const lBye = label(svg, 400, 70, '一辈子，都在跟自己告别', { s: 28, c: '#c9d6ea' }), lStill = label(svg, 740, 80, '可是“我”还在', { s: 32, c: GOLD });
    hide(lGone, lAlive, lBye, lStill);
    // 婴儿：吃奶、会笑、会哭
    bb.show(tl, t0, .7); bb.flail(tl, t0 + .3, 1.4, .6); bb.face(tl, t0 + 1.2, 'cry');
    // 不在了
    tl.to(bb.outer || [], { opacity: .25, duration: .8 }, tGone); SHOW(tl, lGone, tGone);
    // 写书的人还活着
    tl.to([ch, dk], { opacity: 1, duration: .6 }, tAlive - .2); now.show(tl, tAlive, .8); tl.to(warm, { opacity: 1, duration: .8 }, tAlive + .2); now.breathe(tl, tAlive, tStill + 5);
    now.gesture(tl, tAlive + .6, tStill - tAlive + 3, .3, 1.4); SHOW(tl, lAlive, tAlive + .3);
    // 一辈子都在跟自己告别
    SHOW(tl, lBye, tBye); tl.to(lGone, { opacity: 0, duration: .4 }, tBye);
    tl.to(bb.outer || [], { opacity: 0, duration: .6 }, tBaby);
    kid.show(tl, tBaby + .2, .5); kid.pose(tl, tSchool - .2, 'wave', .3); kid.waveHand(tl, tSchool, .9, .9); kid.fade(tl, tSchool + .8, 0, .5);
    yo.show(tl, tSchool + .3, .5); yo.pose(tl, tTwenty - .2, 'wave', .3); yo.waveHand(tl, tTwenty, .9, .9); yo.fade(tl, tTwenty + .8, 0, .5);
    // 可是我还在
    tl.to(lBye, { opacity: 0, duration: .4 }, tStill - .2); now.to(tl, tStill, .5, { head: -10 }); now.face(tl, tStill + .2, 'smile'); SHOW(tl, lStill, tStill + .1); tl.to(warm, { scale: 1.2, svgOrigin: `720 ${GY - 150}`, duration: .8 }, tStill);
  };

  // ── 婴儿的我、少年的我、现在的我、老了的我：同一个位置一个换一个（上一个淡出，下一个淡入）→ 上面的光一直有一条金线连着他，从来没断
  // → 可是有一样没有换：我是属于祂的（金线亮起来）
  A.belong = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 430), GY = 380;
    const t0 = AT(s.at), tNow = OPT(AT, s, 'now', t0 + 2), tOld = OPT(AT, s, 'old', tNow + 1), tSwap = OPT(AT, s, 'swap', tOld + 1.5), tSame = OPT(AT, s, 'same', tSwap + 1.5), tHis = OPT(AT, s, 'his', tSame + 1.6);
    ground(svg, 200, 800, GY, { a: .38 });
    const LX = 500, LY = 60;
    const light = glow(svg, LX, LY, 90, { rays: 10, a: .85 });
    const line = mk('path', { d: `M${LX},${LY + 30} L${LX},${GY - 120}`, stroke: GOLD, 'stroke-width': 2.4, opacity: 0, 'stroke-dasharray': '6 6' }, svg);
    const bb = baby(svg, { x: 470, y: GY - 22, r: 20, rot: 0, face: 'content', op: 0 });
    const teen = person(svg, { x: 500, y: GY, h: 180, kind: 'child', hair: true, op: 0, look: 0 }); teen.face(tl, 0, 'smile', .01);
    const man = person(svg, { x: 500, y: GY, h: 236, op: 0, look: 0 }); man.face(tl, 0, 'smile', .01);
    const old = person(svg, { x: 500, y: GY, h: 216, op: 0, look: 0, beard: true }); old.pose(tl, 0, 'stand', .01, { lean: 10, head: 10, a1: 30, e1: 20 }); old.face(tl, 0, 'smile', .01);
    const cane = stroke(svg, `M548,${GY - 96} L560,${GY}`, { c: '#bfae92', w: 3 }); hide(cane);
    const L = ['婴儿的我', '少年的我', '现在的我', '老了的我'].map(t => { const e = label(svg, 500, GY + 40, t, { s: 26, c: '#c9d6ea' }); gsap.set(e, { opacity: 0 }); return e; });
    const lHis = label(svg, 760, 150, '我是属于祂的', { s: 32, c: GOLD });
    hide(lHis);
    tl.to(light, { opacity: .8, duration: 1 }, t0 - .2); tl.to(line, { opacity: .9, duration: .8 }, t0);
    const T = [t0, t0 + 1.1, tNow, tOld], figs = [bb, teen, man, old];
    figs.forEach((f, i) => { tl.to(f.outer, { opacity: 1, duration: .5 }, T[i]); SHOW(tl, L[i], T[i]); if (i < 3) { tl.to(f.outer, { opacity: 0, duration: .5 }, T[i + 1] - .1); tl.to(L[i], { opacity: 0, duration: .4 }, T[i + 1] - .1); } });
    tl.to(cane, { opacity: 1, duration: .5 }, tOld);
    // 换了一个又一个：再快快地换一遍
    // 有一样没有换：金线
    tl.to(line, { attr: { 'stroke-dasharray': '1 0' }, duration: .4 }, tSame); tl.to(line, { 'stroke-width': 4, duration: .6, yoyo: true, repeat: 3 }, tSame + .2);
    SHOW(tl, lHis, tHis); tl.to(light, { opacity: 1, scale: 1.15, svgOrigin: `${LX} ${LY}`, duration: .8 }, tHis); hearts(tl, svg, 500, GY - 240, tHis + .3, 2, { s: 10, c: GOLD });
    old.face(tl, tHis + .2, 'happy'); old.to(tl, tHis + .2, .6, { head: -12 });
  };

  // ── 翻小时候的照片：一个人坐着翻相册（一页一页）→ 一张照片浮起来，照片里一个笑着的小孩 → 又熟悉、又陌生
  // → 他是你，可他已经不在了：照片里的小孩慢慢褪成虚线
  A.album = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 390;
    const t0 = AT(s.at), tLook = OPT(AT, s, 'look', t0 + 2), tStrange = OPT(AT, s, 'strange', tLook + 1.4), tGone = OPT(AT, s, 'gone', tStrange + 1.6);
    ground(svg, 60, 940, GY, { a: .38 });
    const me = person(svg, { x: 330, y: GY, h: 236, op: 0 }); me.pose(tl, 0, 'sit', .01, { a1: 50, e1: 60, a2: 40, e2: 70, head: 18 }); me.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, me, 330, GY, 1); hide(ch);
    const book = mk('g', { opacity: 0 }, svg); mk('path', { d: `M380,${GY - 118} L430,${GY - 128} L480,${GY - 118} L480,${GY - 104} L430,${GY - 114} L380,${GY - 104} Z`, fill: 'rgba(246,239,224,.15)', stroke: '#f6efe0', 'stroke-width': 2 }, book);
    const leaf = mk('path', { d: `M430,${GY - 128} L470,${GY - 120} L470,${GY - 106} L430,${GY - 114} Z`, fill: 'rgba(246,239,224,.25)', stroke: '#f6efe0', 'stroke-width': 1.6 }, book);
    const pic = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: 560, y: 110, width: 220, height: 190, rx: 6, fill: 'rgba(40,34,26,.9)', stroke: '#e6d6b0', 'stroke-width': 2.6 }, pic);
    const kid = person(pic, { x: 670, y: 270, h: 120, kind: 'child', hair: true, look: 0 }); kid.pose(tl, 0, 'wave', .01); kid.face(tl, 0, 'laugh', .01);
    const l1 = label(svg, 520, 90, '熟悉', { s: 28, c: WARM }), l2 = label(svg, 820, 90, '陌生', { s: 28, c: '#b9c6da' });
    const lGone = label(svg, 670, 340, '他是你，可他已经不在了', { s: 26, c: GOLD });
    hide(l1, l2, lGone);
    tl.to([ch, book], { opacity: 1, duration: .6 }, t0 - .2); me.show(tl, t0, .8); me.breathe(tl, t0, tGone + 5);
    // 一页一页翻
    [0, 1, 2].forEach(i => tl.fromTo(leaf, { scaleX: 1, transformOrigin: '0% 50%' }, { scaleX: -1, duration: .45, ease: 'sine.inOut', immediateRender: false }, t0 + .4 + i * .55));
    // 照片浮起来
    tl.fromTo(pic, { opacity: 0, y: 60, scale: .6, transformOrigin: '30% 100%' }, { opacity: 1, y: 0, scale: 1, duration: .9, ease: 'power2.out', immediateRender: false }, tLook - .2);
    me.to(tl, tLook, .6, { head: -4 }); me.face(tl, tLook + .3, 'smile'); kid.waveHand(tl, tLook + .4, 1.6, .7);
    // 又熟悉又陌生
    SHOW(tl, l1, tStrange); SHOW(tl, l2, tStrange + .5); me.face(tl, tStrange + .6, 'worry');
    // 已经不在了：照片里的孩子褪去
    tl.to(kid.outer, { opacity: .18, duration: 1.6 }, tGone); SHOW(tl, lGone, tGone + .2); me.face(tl, tGone + .6, 'sad'); tl.to([l1, l2], { opacity: .4, duration: .6 }, tGone);
  };

  // ── 建筑师：脑子里有一张图纸（想的泡泡里一张蓝图）→ 手里展开蓝图 → 房子一笔一笔盖起来 → 十几年（房子旧了、裂了）→ 拆掉了（散成碎片、淡去）
  // → 图纸还在建筑师手里，亮着 → 图纸在神手里，一张都没丢：图纸升进上面的光里
  A.blueprint = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 480), GY = 430;
    const t0 = AT(s.at), tPlan = OPT(AT, s, 'plan', t0 + 1.4), tBuild = OPT(AT, s, 'build', tPlan + 1.6), tYears = OPT(AT, s, 'years', tBuild + 1.2), tDown = OPT(AT, s, 'down', tYears + 1.2),
      tKeep = OPT(AT, s, 'keep', tDown + 1), tGod = OPT(AT, s, 'god', tKeep + 3.2);
    ground(svg, 40, 960, GY, { a: .38 });
    const arc = person(svg, { x: 200, y: GY, h: 236, op: 0 }); arc.face(tl, 0, 'smile', .01);
    const hat = mk('path', { d: 'M-24,0 Q-24,-26 0,-28 Q24,-26 24,0 Z M-30,0 L30,0', fill: 'rgba(255,217,138,.25)', stroke: '#ffd98a', 'stroke-width': 2.4 }, arc.outer); gsap.set(hat, { x: 200, y: GY - 222 });
    const th = bubble(svg, 300, 100, 150, 96, 230, 170, { kind: 'think' });
    const plan = (par, x, y, w, h, c = '#9fc3ea') => { const g = mk('g', {}, par); mk('rect', { x, y, width: w, height: h, rx: 3, fill: 'rgba(60,110,170,.35)', stroke: c, 'stroke-width': 2 }, g);
      mk('path', { d: `M${x + w * .2},${y + h * .82} L${x + w * .2},${y + h * .45} L${x + w * .5},${y + h * .2} L${x + w * .8},${y + h * .45} L${x + w * .8},${y + h * .82} Z M${x + w * .42},${y + h * .82} L${x + w * .42},${y + h * .6} L${x + w * .58},${y + h * .6} L${x + w * .58},${y + h * .82}`, fill: 'none', stroke: c, 'stroke-width': 1.6 }, g); return g; };
    plan(th.inner, 262, 76, 76, 50);
    const bp = plan(svg, 250, GY - 176, 86, 60); gsap.set(bp, { opacity: 0 });
    const hs = house(svg, 680, GY, 260, 200, { rh: 80, op: 0 });
    const outline = pen(svg, `M550,${GY} L550,${GY - 200} L680,${GY - 280} L810,${GY - 200} L810,${GY}`, { c: '#d9c9a8', w: 3, go: .3 });
    const cracks = pen(svg, `M600,${GY - 170} l14,30 l-10,20 l16,26 M760,${GY - 120} l-12,26 l10,18`, { c: '#9f9585', w: 2.4, go: .2 });
    const lYears = label(svg, 680, GY - 320, '十几年', { s: 28, c: '#cdbfa3' });
    const bits = [[600, GY - 210], [660, GY - 260], [720, GY - 240], [780, GY - 180], [620, GY - 120], [740, GY - 90]].map(([x, y], i) => { const g = mk('path', { d: `M${x},${y} l${20 + i * 3},${-6} l-6,${16} Z`, fill: 'none', stroke: '#cdbfa3', 'stroke-width': 2, opacity: 0 }, svg); return g; });
    const LX = 360, LY = 70;
    const light = glow(svg, LX, LY, 90, { rays: 10, a: .85 });
    const lKeep = label(svg, 200, GY + 40, '图纸还在', { s: 28, c: GOLD }), lGod = label(svg, 560, 70, '图纸在神手里，一张都没丢', { s: 28, c: GOLD });
    hide(lYears, lKeep, lGod);
    arc.show(tl, t0, .8); arc.breathe(tl, t0, tGod + 5);
    // 脑子里有一张图纸 → 手里展开
    POP(tl, th, tPlan); UNPOP(tl, th, tBuild - .2); arc.pose(tl, tBuild - .3, 'carry', .4); tl.fromTo(bp, { opacity: 0, scaleX: .1, transformOrigin: '0% 50%' }, { opacity: 1, scaleX: 1, duration: .6, immediateRender: false }, tBuild - .2);
    // 盖起来
    DRAW(tl, outline, tBuild - .2, .5); tl.to(hs.g, { opacity: 1, duration: .4 }, tBuild + .25); tl.to(outline, { opacity: 0, duration: .4 }, tBuild + .5); sparkle(tl, svg, 680, GY - 290, tBuild + .4, { r: 22 });
    // 十几年：旧了、裂了
    SHOW(tl, lYears, tYears - .1); DRAW(tl, cracks, tYears, .6); tl.to(hs.g, { opacity: .55, duration: .6 }, tYears + .1);
    // 拆掉了
    tl.to([hs.g, cracks, lYears], { opacity: 0, duration: .6 }, tDown); bits.forEach((b, i) => { tl.to(b, { opacity: 1, duration: .1 }, tDown + i * .05); tl.to(b, { y: GY - [GY - 210, GY - 260, GY - 240, GY - 180, GY - 120, GY - 90][i] - 10, rotation: 90, transformOrigin: '50% 50%', duration: .7, ease: 'power2.in' }, tDown + .1 + i * .05); tl.to(b, { opacity: 0, duration: .6 }, tDown + 1.4); });
    // 图纸还在
    tl.to(bp, { scale: 1.15, transformOrigin: '50% 50%', duration: .5, yoyo: true, repeat: 1 }, tKeep); SHOW(tl, lKeep, tKeep + .2); arc.face(tl, tKeep, 'happy');
    // 在神手里：图纸升进光里
    tl.to(light, { opacity: .9, duration: .8 }, tGod - .4); tl.to(bp, { x: LX - 290, y: LY - (GY - 176) - 20, scale: .7, duration: 1.2, ease: 'power2.inOut' }, tGod); arc.pose(tl, tGod, 'up', .6); arc.face(tl, tGod + .3, 'look');
    SHOW(tl, lGod, tGod + .6); tl.to(light, { scale: 1.15, svgOrigin: `${LX} ${LY}`, duration: .6, yoyo: true, repeat: 1 }, tGod + 1.2);
  };

  // ── 一个怀孕的妈妈：肚子里一个蜷着的小生命 → “他会踢我”（肚子鼓一下）→ “他会翻身”（小人在里面转一圈）→ 一放音乐（音符飘过来）他就动
  // → 母腹里的那个小生命，已经在活着了（心跳一闪一闪）
  A.womb = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 410;
    const t0 = AT(s.at), tKick = OPT(AT, s, 'kick', t0 + 1.6), tTurn = OPT(AT, s, 'turn', tKick + .9), tMusic = OPT(AT, s, 'music', tTurn + .9), tMove = OPT(AT, s, 'move', tMusic + .9), tAlive = OPT(AT, s, 'alive', tMove + 1.2);
    ground(svg, 60, 940, GY, { a: .38 });
    const mom = person(svg, { x: 420, y: GY, h: 236, op: 0, dress: true, hair: true }); mom.pose(tl, 0, 'stand', .01, { a1: 46, e1: 70, lean: -4 }); mom.face(tl, 0, 'smile', .01);
    const BX = 462, BY = GY - 128;
    const belly = mk('ellipse', { cx: BX, cy: BY, rx: 40, ry: 46, fill: 'rgba(14,13,16,.92)', stroke: PAPER, 'stroke-width': 3, opacity: 0 }, svg);
    const inner = mk('g', { opacity: 0 }, svg);
    const bb = baby(inner, { x: BX - 6, y: BY + 6, r: 11, rot: 70, face: 'sleep' });
    const beat = mk('path', { d: HEART(BX + 14, BY - 14, 6), fill: 'rgba(232,140,120,.6)', stroke: CORAL, 'stroke-width': 1.4, opacity: 0 }, svg);
    const bump = mk('path', { d: `M${BX + 30},${BY + 8} q12,-6 10,-20`, fill: 'none', stroke: PAPER, 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0 }, svg);
    const b1 = bubble(svg, 250, 110, 170, 60, 400, 180, { t: '他会踢我！', s: 28, c: WARM }), b2 = bubble(svg, 250, 110, 170, 60, 400, 180, { t: '他会翻身！', s: 28, c: WARM });
    const phone = mk('g', { opacity: 0 }, svg); mk('rect', { x: 690, y: GY - 150, width: 50, height: 80, rx: 8, fill: 'rgba(20,24,30,.9)', stroke: '#c9d6ea', 'stroke-width': 2.2 }, phone); mk('circle', { cx: 715, cy: GY - 106, r: 12, fill: 'none', stroke: '#c9d6ea', 'stroke-width': 2 }, phone);
    const notes = [0, 1, 2, 3].map(i => { const e = label(svg, 680 - i * 4, GY - 160 - i * 8, i % 2 ? '♫' : '♪', { s: 30, c: GOLD, font: 'Noto Serif SC' }); gsap.set(e, { opacity: 0 }); return e; });
    const lAlive = label(svg, 460, GY + 40, '母腹里的小生命，已经在活着了', { s: 28, c: GOLD });
    hide(lAlive);
    mom.show(tl, t0, .8); mom.breathe(tl, t0, tAlive + 5); tl.to(belly, { opacity: 1, duration: .6 }, t0 + .2); tl.to(inner, { opacity: 1, duration: .8 }, t0 + .6);
    // 他会踢我
    POP(tl, b1, tKick); mom.face(tl, tKick + .2, 'wow'); tl.to(bump, { opacity: 1, duration: .1, yoyo: true, repeat: 3 }, tKick + .3); tl.to(belly, { attr: { rx: 46 }, duration: .12, yoyo: true, repeat: 3 }, tKick + .3);
    bb.to(tl, tKick + .3, .15, { kick: 1 }); bb.to(tl, tKick + .7, .2, { kick: 0 }); mom.face(tl, tKick + .8, 'laugh');
    // 他会翻身
    UNPOP(tl, b1, tTurn - .1); POP(tl, b2, tTurn); bb.to(tl, tTurn + .2, 1, { rot: 250 }, 'sine.inOut');
    // 一放音乐，他就动
    UNPOP(tl, b2, tMusic - .1); tl.to(phone, { opacity: 1, duration: .4 }, tMusic - .2);
    notes.forEach((n, i) => { tl.fromTo(n, { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: -60 - i * 30, y: -10 + (i % 2) * 20, duration: .6, immediateRender: false }, tMusic + i * .25); tl.to(n, { x: -170 - i * 10, y: 40, opacity: 0, duration: .8 }, tMusic + .6 + i * .25); });
    bb.flail(tl, tMove, 2, 1); mom.face(tl, tMove, 'happy'); mom.to(tl, tMove, .5, { head: 20 });
    // 已经在活着了：心跳
    tl.to(beat, { opacity: 1, duration: .3 }, tAlive); tl.to(beat, { scale: 1.4, transformOrigin: '50% 50%', duration: .25, yoyo: true, repeat: 9, ease: 'sine.inOut' }, tAlive + .2); SHOW(tl, lAlive, tAlive + .2);
  };

  // ── 在母腹以前呢？时间线往回推：现在 ← 幼年 ← 母腹 ← ？（一个模模糊糊的“另一个人”，在别的地方）
  // → 有些哲学家说：灵魂出生以前就在别处 → 奥古斯丁是在问（一个大问号），不是下结论
  A.before = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 400;
    const t0 = AT(s.at), tWomb = OPT(AT, s, 'womb', t0 + 1.4), tOther = OPT(AT, s, 'other', tWomb + 1.6), tPhilo = OPT(AT, s, 'philo', tOther + 3.4), tAsk = OPT(AT, s, 'ask', tPhilo + 5), tIdea = OPT(AT, s, 'idea', tPhilo + 1.4);
    ground(svg, 40, 960, GY, { a: .38 });
    const arrowL = pen(svg, `M900,${GY + 22} L80,${GY + 22} M80,${GY + 22} l14,-8 M80,${GY + 22} l14,8`, { c: '#9f9585', w: 2.2, go: .2 });
    const now = person(svg, { x: 860, y: GY, h: 230, f: -1, op: 0, mitre: true, beard: true }); now.face(tl, 0, 'look', .01);
    const kid = person(svg, { x: 650, y: GY, h: 150, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'smile', .01);
    const womb = mk('g', { opacity: 0 }, svg); mk('ellipse', { cx: 450, cy: GY - 70, rx: 46, ry: 54, fill: 'rgba(232,180,160,.1)', stroke: '#e8b4a0', 'stroke-width': 2.4 }, womb);
    baby(womb, { x: 444, y: GY - 64, r: 12, rot: 70, face: 'sleep' });
    const ghost = person(svg, { x: 200, y: GY, h: 220, op: 0, c: '#8f98a8' }); ghost.face(tl, 0, 'blank', .01);
    const place = pen(svg, `M120,${GY} L120,${GY - 120} L170,${GY - 160} L220,${GY - 120} L220,${GY} M140,${GY - 120} L200,${GY - 120}`, { c: '#6f7888', w: 2, go: .2 });
    const q1 = label(svg, 200, 120, '？', { s: 60, c: '#b9c6da', font: 'Noto Serif SC', wt: 700 });
    const lab = (x, t) => { const e = label(svg, x, GY + 56, t, { s: 22, c: '#b5aa96' }); gsap.set(e, { opacity: 0 }); return e; };
    const L = [lab(860, '现在'), lab(650, '幼年'), lab(450, '母腹'), lab(200, '更早？')];
    const lOther = label(svg, 200, 70, '曾是另一个人？', { s: 26, c: '#b9c6da' });
    const phil = person(svg, { x: 380, y: GY, h: 220, op: 0, beard: true, c: '#cdbfa3' }); phil.face(tl, 0, 'talk', .01);
    const pb = bubble(svg, 470, 116, 340, 70, 392, 178, { t: '灵魂出生以前，就在别处。', s: 24, c: '#cdbfa3' });
    const big = label(svg, 760, 150, '？', { s: 110, c: GOLD, font: 'Noto Serif SC', wt: 700 }), lAsk = label(svg, 600, 34, '他是在问，不是下结论', { s: 28, c: GOLD });
    hide(q1, lOther, big, lAsk);
    // 往回推
    now.show(tl, t0 - .2, .7); SHOW(tl, L[0], t0); DRAW(tl, arrowL, t0, 2.4);
    kid.show(tl, t0 + .5, .6); SHOW(tl, L[1], t0 + .5); tl.to(womb, { opacity: 1, duration: .6 }, tWomb - .3); SHOW(tl, L[2], tWomb - .2);
    POPT(tl, q1, tWomb + .6); SHOW(tl, L[3], tWomb + .6);
    // 曾是另一个人吗？
    tl.to(q1, { opacity: 0, duration: .4 }, tOther); DRAW(tl, place, tOther, .8); tl.fromTo(ghost.outer, { opacity: 0 }, { opacity: .55, duration: .9, immediateRender: false }, tOther + .3); SHOW(tl, lOther, tOther + .4);
    tl.to(ghost.outer, { opacity: .3, duration: 1.2, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tOther + 1.4);
    // 有些哲学家认为
    tl.to(womb, { opacity: .35, duration: .5 }, tPhilo - .3); phil.show(tl, tPhilo, .7); POP(tl, pb, tIdea); phil.talk(tl, tPhilo + .4, 2.4, 'talk', 'neutral'); phil.gesture(tl, tPhilo + .4, 2.4, .6);
    // 他是在问
    UNPOP(tl, pb, tAsk - .3); phil.fade(tl, tAsk - .3, 0, .6); tl.to(womb, { opacity: 1, duration: .6 }, tAsk - .1); POPT(tl, big, tAsk); SHOW(tl, lAsk, tAsk + .3); now.pose(tl, tAsk, 'shrug', .4); now.face(tl, tAsk + .2, 'look');
  };

  // ── 在你出生以前：不是在某个地方当着另一个人（那个模糊的人 ✗，淡去）→ 是在神的心意里：光里一颗小小的心，心里一个蜷着的小人
  // → 被祂认识（光亮一下，一圈小星光）→ 被祂爱着（爱心一颗颗飘出来）
  A.known = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370;
    const t0 = AT(s.at), tNot = OPT(AT, s, 'not', t0 + 1.2), tHeart = OPT(AT, s, 'heart', tNot + 2.2), tKnow = OPT(AT, s, 'know', tHeart + 1.4), tLove = OPT(AT, s, 'love', tKnow + 1);
    const ghost = person(svg, { x: 220, y: GY, h: 220, op: 0, c: '#8f98a8' }); ghost.face(tl, 0, 'blank', .01);
    const xx = X(svg, 220, 130, 60);
    const LX = 620, LY = 200;
    const light = glow(svg, LX, LY, 170, { rays: 14, a: .95 });
    const hp = mk('path', { d: HEART(LX, LY - 4, 40), fill: 'rgba(255,220,170,.25)', stroke: GOLD, 'stroke-width': 2.6, opacity: 0 }, svg);
    const seed = mk('g', { opacity: 0 }, svg); baby(seed, { x: LX - 6, y: LY + 2, r: 11, rot: 70, face: 'sleep' });
    const lHeart = label(svg, LX, GY + 20, '在神的心意里', { s: 30, c: GOLD }), lKnow = label(svg, LX - 200, 80, '被祂认识', { s: 28, c: WARM }), lLove = label(svg, LX + 200, 80, '被祂爱着', { s: 28, c: ROSE });
    hide(lHeart, lKnow, lLove);
    tl.fromTo(ghost.outer, { opacity: 0 }, { opacity: .5, duration: .7, immediateRender: false }, t0);
    POPT(tl, xx, tNot); tl.to([ghost.outer, xx], { opacity: 0, duration: .7 }, tNot + 1.2);
    tl.to(light, { opacity: .45, duration: 1 }, tNot + .9); tl.to(light, { opacity: .95, duration: .8 }, tHeart - .3); tl.to(light._rays, { rotation: 24, svgOrigin: `${LX} ${LY}`, duration: 16, ease: 'none' }, tNot + .9);
    tl.to(hp, { opacity: 1, duration: .7 }, tHeart); tl.to(seed, { opacity: 1, duration: .8 }, tHeart + .3); SHOW(tl, lHeart, tHeart + .2);
    sparkle(tl, svg, LX, LY, tKnow, { r: 60 }); SHOW(tl, lKnow, tKnow); tl.to(light, { scale: 1.12, svgOrigin: `${LX} ${LY}`, duration: .4, yoyo: true, repeat: 1 }, tKnow);
    hearts(tl, svg, LX, LY - 60, tLove, 4, { s: 12 }); SHOW(tl, lLove, tLove);
    tl.to(hp, { scale: 1.08, transformOrigin: '50% 50%', duration: .5, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tLove + .3);
  };

  // ── 没有一人能答复我：中间一个人问“我出生以前，在哪里？”→ 父母摊手（✗）→ 一摞书（经验）摇摇头（✗）→ 记忆：想的泡泡是空的（✗）
  // → 只有神说了我们才知道：光里一本打开的书 → 神没有说的，我们就不知道：光旁边一个封着的盒子（挂着锁）
  A.noanswer = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 420;
    const t0 = AT(s.at), tPar = OPT(AT, s, 'parents', t0 + 3), tExp = OPT(AT, s, 'exp', tPar + 1), tMem = OPT(AT, s, 'memory', tExp + 1),
      tNoP = OPT(AT, s, 'noP', tMem + 2), tNoE = OPT(AT, s, 'noE', tNoP + 1.2), tNoM = OPT(AT, s, 'noM', tNoE + 1.2), tGod = OPT(AT, s, 'god', tNoM + 1.6), tNot = OPT(AT, s, 'not', tGod + 1.8);
    ground(svg, 40, 960, GY, { a: .38 });
    const me = person(svg, { x: 500, y: GY, h: 230, op: 0, look: 0 }); me.face(tl, 0, 'look', .01);
    const ask = bubble(svg, 500, 110, 300, 66, 500, 182, { t: '我出生以前，在哪里？', s: 26, c: WARM });
    const dad = person(svg, { x: 120, y: GY, h: 220, op: 0, beard: true, look: 0 }), mom = person(svg, { x: 200, y: GY, h: 206, op: 0, dress: true, veil: true, look: 0 });
    dad.face(tl, 0, 'worry', .01); mom.face(tl, 0, 'worry', .01);
    const books = mk('g', { opacity: 0 }, svg); [0, 1, 2, 3].forEach(i => mk('rect', { x: 300 + (i % 2) * 6, y: GY - 26 - i * 22, width: 70, height: 20, rx: 2, fill: 'rgba(205,191,163,.15)', stroke: '#cdbfa3', 'stroke-width': 2 }, books));
    const mem = bubble(svg, 760, 230, 150, 100, 560, 250, { kind: 'think' });
    const xs = [X(svg, 160, 150, 44), X(svg, 336, 290, 44), X(svg, 760, 230, 44)];
    const lab = (x, y, t) => { const e = label(svg, x, y, t, { s: 22, c: '#b5aa96' }); gsap.set(e, { opacity: 0 }); return e; };
    const L = [lab(160, GY + 36, '父母'), lab(336, GY + 36, '经验'), lab(760, 310, '记忆')];
    const LX = 820, LY = 90;
    const light = glow(svg, LX, LY, 100, { rays: 10, a: .9 });
    const open = mk('g', { opacity: 0 }, svg); mk('path', { d: `M${LX},${LY + 34} L${LX - 40},${LY + 22} L${LX - 40},${LY - 8} L${LX},${LY + 4} L${LX + 40},${LY - 8} L${LX + 40},${LY + 22} Z M${LX},${LY + 4} L${LX},${LY + 34}`, fill: 'rgba(246,239,224,.2)', stroke: '#f6efe0', 'stroke-width': 2.2 }, open);
    const box = mk('g', { opacity: 0 }, svg); mk('rect', { x: 900, y: LY + 70, width: 60, height: 50, rx: 4, fill: 'rgba(30,26,20,.9)', stroke: '#9f9585', 'stroke-width': 2.2 }, box);
    const lock = padlock(svg, 930, LY + 70);
    const lGod = label(svg, 640, 40, '神说了，我们才知道', { s: 26, c: GOLD }), lNot = label(svg, 900, LY + 146, '神没说的，就不知道', { s: 20, c: '#cdbfa3' });
    hide(lGod, lNot);
    me.show(tl, t0, .8); me.breathe(tl, t0, tNot + 5); POP(tl, ask, t0 + .5);
    // 父母、经验、记忆：都答不上来
    // 引的那句里一样一样说到：父母、别人的经验、记忆
    dad.show(tl, tPar - .1, .6); mom.show(tl, tPar, .6); SHOW(tl, L[0], tPar); dad.breathe(tl, tPar, tNot + 5); mom.breathe(tl, tPar, tNot + 5);
    tl.to(books, { opacity: 1, duration: .5 }, tExp - .1); SHOW(tl, L[1], tExp);
    POP(tl, mem, tMem - .1); SHOW(tl, L[2], tMem);
    // 一样一样都答不上来
    dad.pose(tl, tNoP, 'shrug', .4); mom.pose(tl, tNoP + .1, 'shrug', .4); POPT(tl, xs[0], tNoP + .3);
    tl.to(books, { x: 6, duration: .1, yoyo: true, repeat: 5 }, tNoE); POPT(tl, xs[1], tNoE + .3);
    POPT(tl, xs[2], tNoM + .3); me.face(tl, tNoM + .3, 'worry');
    // 只有神说了，我们才知道
    UNPOP(tl, ask, tGod - .3); tl.to(light, { opacity: .9, duration: .8 }, tGod - .3); tl.to(open, { opacity: 1, duration: .6 }, tGod); SHOW(tl, lGod, tGod + .2); me.to(tl, tGod + .2, .6, { head: -16 }); me.face(tl, tGod + .4, 'look');
    // 神没有说的：封着的盒子
    tl.to(box, { opacity: 1, duration: .5 }, tNot); tl.to(lock, { opacity: 1, duration: .5 }, tNot + .2); SHOW(tl, lNot, tNot + .7);
  };

  // ── 一粒尘土，问这么大的问题：一个很小很小的人站在地上，头顶一个比他大好多的问号，上面是一大片光
  // → 神会不会笑我？（他缩一下，冒汗）→ 可是他马上说：照着我所明白的来赞美——问号缩小、化成一颗颗金星，他举起手来
  A.dust = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const t0 = AT(s.at), tLaugh = OPT(AT, s, 'laugh', t0 + 1.6), tDust = OPT(AT, s, 'dust', tLaugh + 1.2), tBig = OPT(AT, s, 'big', tDust + 1), tBut = OPT(AT, s, 'but', tBig + 1.2), tPraise = OPT(AT, s, 'praise', tBut + 2.4);
    ground(svg, 100, 900, GY, { a: .38 });
    const LX = 500, LY = 40;
    const light = glow(svg, LX, LY, 260, { rays: 16, a: .9 });
    const me = person(svg, { x: 500, y: GY, h: 84, op: 0, look: 0 }); me.face(tl, 0, 'look', .01);
    const q = label(svg, 500, 290, '？', { s: 190, c: '#c9d6ea', font: 'Noto Serif SC', wt: 700 });
    const lDust = label(svg, 600, GY + 36, '一粒尘土', { s: 24, c: '#b5aa96' });
    const th = bubble(svg, 290, 250, 210, 64, 482, 330, { t: '神会不会笑我？', s: 24, c: '#c9d6ea' });
    const lPraise = label(svg, 500, GY + 36, '照着所明白的，先赞美', { s: 28, c: GOLD });
    hide(q, lDust, lPraise);
    tl.to(light, { opacity: .85, duration: 1 }, t0 - .2); tl.to(light._rays, { rotation: 20, svgOrigin: `${LX} ${LY}`, duration: 16, ease: 'none' }, t0); me.show(tl, t0, .7); me.breathe(tl, t0, tPraise + 5);
    POP(tl, th, tLaugh); me.face(tl, tLaugh, 'worry'); me.sweat(tl, tLaugh + .3, 1.4); me.to(tl, tLaugh + .2, .3, { hy: 4 });
    SHOW(tl, lDust, tDust); tl.fromTo(q, { opacity: 0, scale: .3, transformOrigin: '50% 80%' }, { opacity: .9, scale: 1, duration: .8, ease: 'back.out(1.6)', immediateRender: false }, tBig);
    // 照着所明白的来赞美：问号化成金星
    UNPOP(tl, th, tBut); tl.to(q, { scale: .2, opacity: 0, transformOrigin: '50% 80%', duration: .8, ease: 'power2.in' }, tBut + .2);
    [0, 1, 2, 3, 4].forEach(i => sparkle(tl, svg, 420 + i * 40, 260 - (i % 2) * 40, tBut + .9 + i * .12, { r: 14, c: '#ffe3a0' }));
    me.pose(tl, tPraise - .3, 'up', .5); me.face(tl, tPraise - .2, 'happy'); me.to(tl, tPraise - .3, .3, { hy: 0 }); tl.to(lDust, { opacity: 0, duration: .4 }, tPraise - .4); SHOW(tl, lPraise, tPraise);
    hearts(tl, svg, 500, GY - 80, tPraise + .3, 3, { s: 9, c: GOLD, rise: 160 });
  };

  // ── 两种危险和第三条路，三格：① 拿锤子把砂锅砸了（问到底），问不到就转身走了（✗）② 坐着，头上的开关一关，闭上眼（✗）
  // ③ 拿着一个问号走到光那里，跪下，然后举起手来赞美；旁边一格格涨上去：明白多少，就赞美多少（✓）
  A.threeways = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 490), GY = 420;
    const t0 = AT(s.at), tPot = OPT(AT, s, 'pot', t0 + 1.4), tLeave = OPT(AT, s, 'leave', tPot + 1.4), tOff = OPT(AT, s, 'off', tLeave + 1.4), tThird = OPT(AT, s, 'third', tOff + 3.6),
      tAsk = OPT(AT, s, 'ask', tThird + 1.2), tPraise = OPT(AT, s, 'praise', tAsk + 2.4), tMuch = OPT(AT, s, 'much', tPraise + .8),
      tOne = OPT(AT, s, 'one', t0), tOffW = OPT(AT, s, 'offw', tOff - .3), tThirdW = OPT(AT, s, 'thirdw', tThird);
    [[40, 300], [366, 634], [700, 960]].forEach(([a, b]) => ground(svg, a, b, GY, { a: .38 }));
    stroke(svg, `M333,80 L333,${GY}`, { c: '#8f8270', w: 1.4, op: .4 }); stroke(svg, `M667,80 L667,${GY}`, { c: '#8f8270', w: 1.4, op: .4 });
    const head = (x, t, c) => { const e = label(svg, x, 60, t, { s: 26, c }); gsap.set(e, { opacity: 0 }); return e; };
    const H1 = head(170, '① 非要知道', '#e0b4a4'), H2 = head(500, '② 什么都不问', '#b9c6da'), H3 = head(834, '③ 第三条路', GOLD);
    // ① 砸砂锅
    const p1 = person(svg, { x: 120, y: GY, h: 200, op: 0 }); p1.face(tl, 0, 'frown', .01);
    const pot = mk('g', { opacity: 0 }, svg); mk('path', { d: `M200,${GY} Q178,${GY - 46} 210,${GY - 60} L250,${GY - 60} Q282,${GY - 46} 260,${GY} Z M204,${GY - 60} L256,${GY - 60} M222,${GY - 70} L238,${GY - 70}`, fill: 'rgba(160,120,90,.25)', stroke: '#bfa08a', 'stroke-width': 2.4 }, pot);
    const shards = [[205, GY - 20], [230, GY - 50], [252, GY - 24], [222, GY - 6]].map(([x, y]) => mk('path', { d: `M${x},${y} l14,-4 l-4,12 Z`, fill: 'none', stroke: '#bfa08a', 'stroke-width': 2, opacity: 0 }, svg));
    const hammer = mk('g', { opacity: 0 }, p1.root); mk('path', { d: 'M0,0 L0,-48 M-12,-48 L14,-48 L14,-60 L-12,-60 Z', fill: 'rgba(160,160,160,.3)', stroke: '#cdbfa3', 'stroke-width': 2.6 }, hammer);
    p1.hold(hammer, 1, 0, 0, 0);   // 拿在手里的东西要放在人自己的组里（手的坐标是人身上的）
    const x1 = X(svg, 170, 110, 44);
    // ② 开关一关
    const p2 = person(svg, { x: 500, y: GY, h: 200, op: 0, look: 0 }); p2.pose(tl, 0, 'sitFloor', .01, { a1: 20, e1: 40, a2: -20, e2: 40 }); p2.face(tl, 0, 'neutral', .01);
    const sw = mk('g', { opacity: 0 }, svg); mk('rect', { x: 480, y: GY - 210, width: 40, height: 22, rx: 11, fill: 'rgba(30,30,36,.9)', stroke: '#b9c6da', 'stroke-width': 2 }, sw);
    const swk = mk('circle', { cx: 509, cy: GY - 199, r: 8, fill: '#9fd39a' }, sw);
    const x2 = X(svg, 500, 110, 44);
    // ③ 带着问题来，跪下，赞美
    const LX = 900, LY = 120;
    const light = glow(svg, LX, LY, 80, { rays: 10, a: .9 });
    const p3 = person(svg, { x: 730, y: GY, h: 200, op: 0 }); p3.face(tl, 0, 'look', .01);
    const qm = label(p3.root, 0, 0, '？', { s: 34, c: '#c9d6ea', font: 'Noto Serif SC', wt: 700 }); p3.hold(qm, 1, 0, -8, 0);
    const bars = [0, 1, 2, 3].map(i => mk('rect', { x: 930, y: GY - 30 - i * 34, width: 22, height: 28, rx: 3, fill: 'rgba(226,189,118,.5)', stroke: GOLD, 'stroke-width': 1.6, opacity: 0 }, svg));
    const lMuch = label(svg, 834, GY + 40, '明白多少，就赞美多少', { s: 24, c: GOLD });
    const ok = OK(svg, 834, 110, 44);
    hide(H1, H2, H3, lMuch, qm);
    // ①
    SHOW(tl, H1, tOne); p1.show(tl, t0, .6); tl.to(pot, { opacity: 1, duration: .4 }, t0 + .2); p1.breathe(tl, t0, tMuch + 5);
    p1.walk(tl, tPot - .6, 170, .5, { stride: 40 }); tl.to(hammer, { opacity: 1, duration: .2 }, tPot - .1); p1.pose(tl, tPot, { a1: 170, e1: 10 }, .25); p1.pose(tl, tPot + .3, { a1: 70, e1: 10 }, .15, {}, 'power3.in');
    p1.pose(tl, tPot + .6, { a1: 170, e1: 10 }, .2); p1.pose(tl, tPot + .85, { a1: 70, e1: 10 }, .15, {}, 'power3.in');
    tl.to(pot, { opacity: 0, duration: .1 }, tPot + 1); shards.forEach((sh, i) => { tl.to(sh, { opacity: 1, duration: .05 }, tPot + 1); tl.to(sh, { x: (i - 1.5) * 26, y: -14 + (i % 2) * 18, rotation: 120, transformOrigin: '50% 50%', duration: .5, ease: 'power2.out' }, tPot + 1); });
    tl.to(hammer, { opacity: 0, duration: .3 }, tLeave); p1.face(tl, tLeave, 'angry'); p1.walk(tl, tLeave + .2, 40, 1, { stride: 40 }); p1.fade(tl, tLeave + .8, .25, .5); POPT(tl, x1, tLeave + .6);
    // ②
    SHOW(tl, H2, tOffW); p2.show(tl, tOff - .2, .6); tl.to(sw, { opacity: 1, duration: .4 }, tOff + .1); tl.to(swk, { attr: { cx: 491 }, fill: '#e0a08c', duration: .3 }, tOff + .7);
    p2.face(tl, tOff + .9, 'sleep'); zzz(tl, svg, 540, GY - 230, tOff + 1, 2.4); POPT(tl, x2, tOff + 1.4); p2.breathe(tl, tOff, tMuch + 5);
    // ③
    SHOW(tl, H3, tThirdW); tl.to(light, { opacity: .9, duration: .8 }, tThird); p3.show(tl, tThird, .6); p3.breathe(tl, tThird, tMuch + 5);
    tl.to(qm, { opacity: 1, duration: .3 }, tAsk - .2); p3.pose(tl, tAsk - .2, 'give', .3); p3.walk(tl, tAsk, 800, .9, { stride: 40 }); p3.pose(tl, tAsk + 1, 'kneelUp', .6, { a1: 100, e1: 10 });
    tl.to(qm, { opacity: 0, duration: .5 }, tPraise - .2); p3.pose(tl, tPraise, 'kneelUp', .4); p3.face(tl, tPraise, 'happy'); POPT(tl, ok, tPraise + .2);
    bars.forEach((b, i) => tl.fromTo(b, { opacity: 0, scaleY: .2, transformOrigin: '50% 100%' }, { opacity: 1, scaleY: 1, duration: .3, immediateRender: false }, tMuch + i * .25)); SHOW(tl, lMuch, tMuch);
    hearts(tl, svg, 820, GY - 200, tMuch + .4, 2, { s: 9, c: GOLD });
  };

  // ── 我心里那个“大人不听我的，我就哭”的孩子：一个大人，胸口里看得见一个小孩在哭闹 → 现在还在吗？
  // → 生闷气（抱着胳膊，小孩哭得更凶）→ 还是相信祂的“不”里也有祂的爱：光照下来，他放下胳膊、跪下；心里的小孩安静下来，睡着了，小爱心
  A.innerchild = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 430), GY = 390;
    const t0 = AT(s.at), tKid = OPT(AT, s, 'kid', t0 + 3.4), tStill = OPT(AT, s, 'still', tKid + 2), tSulk = OPT(AT, s, 'sulk', tStill + 1.4), tTrust = OPT(AT, s, 'trust', tSulk + 1), tLove = OPT(AT, s, 'love', tTrust + 1.4);
    ground(svg, 140, 860, GY, { a: .38 });
    const me = person(svg, { x: 500, y: GY, h: 300, op: 0, look: 0 }); me.face(tl, 0, 'neutral', .01);
    const CX = 500, CY = GY - 172;
    const win = mk('ellipse', { cx: CX, cy: CY, rx: 46, ry: 52, fill: 'rgba(14,13,16,.9)', stroke: '#b9c6da', 'stroke-width': 2, opacity: 0 }, svg);
    const kid = person(svg, { x: CX, y: CY + 40, h: 78, kind: 'child', hair: true, c: '#f0c2b2', op: 0, look: 0 }); kid.pose(tl, 0, 'stand', .01, { a1: 40, e1: 80, a2: -40, e2: 80 }); kid.face(tl, 0, 'cry', .01);
    const q = label(svg, 680, 170, '现在还在吗？', { s: 28, c: '#c9d6ea' });
    const cloud = mk('path', { d: 'M440,70 q-6,-24 18,-26 q8,-18 28,-8 q20,-8 26,12 q20,4 12,22 Z', fill: 'rgba(120,130,150,.35)', stroke: '#8f98a8', 'stroke-width': 2, opacity: 0 }, svg);
    const LX = 790, LY = 80;
    const light = glow(svg, LX, LY, 110, { rays: 12, a: .9 });
    const beam = mk('path', { d: `M${LX - 30},${LY + 20} L${LX},${LY + 50} L${CX + 24},${CY + 16} L${CX - 4},${CY - 20} Z`, fill: 'rgba(255,236,190,.26)', opacity: 0 }, svg);
    const lLove = label(svg, 500, GY + 34, '“不”里，也有祂的爱', { s: 30, c: GOLD });
    const lHead = label(svg, 260, 64, '最后，留一个问题', { s: 32, c: '#cdbfa3' });
    hide(q, lLove, lHead);
    // 最后留一个问题：先是一个人站着，低头看自己 → 胸口那扇“窗”打开，里面一个哭闹的小孩
    me.show(tl, t0, .8); me.breathe(tl, t0, tLove + 5); SHOW(tl, lHead, t0 + .2); me.to(tl, t0 + 1.2, .6, { head: 12 });
    tl.to(win, { opacity: 1, duration: .6 }, tKid + .2); tl.to(kid.outer, { opacity: 1, duration: .6 }, tKid + .4); me.to(tl, tKid + 1.6, .5, { head: 0 });
    kid.shakeBody(tl, tKid + .6, tTrust - tKid, 1.2); kid.tears(tl, tKid + .6, tTrust - tKid);
    SHOW(tl, q, tStill); tl.to(lHead, { opacity: 0, duration: .5 }, tStill - .2);
    // 生闷气
    me.pose(tl, tSulk - .2, 'crossF', .5); me.face(tl, tSulk, 'frown'); tl.to(cloud, { opacity: 1, duration: .5 }, tSulk); kid.gesture(tl, tSulk, tTrust - tSulk + .4, 1.4, 3);
    // 相信祂的“不”里也有祂的爱
    tl.to([q, cloud], { opacity: 0, duration: .5 }, tTrust); tl.to(light, { opacity: .95, duration: .8 }, tTrust - .2); tl.to(beam, { opacity: 1, duration: .8 }, tTrust + .2);
    me.pose(tl, tTrust + .3, 'kneelUp', .7, { a1: 120, e1: 12, a2: 110, e2: 16, head: -18 }); me.face(tl, tTrust + .5, 'look');
    tl.to(win, { attr: { cy: CY + 66 }, duration: .7 }, tTrust + .3); tl.to(kid.outer, { y: 66, duration: .7 }, tTrust + .3); tl.to(beam, { y: 40, duration: .7 }, tTrust + .3);
    kid.face(tl, tLove, 'sleep'); kid.pose(tl, tLove, 'stand', .5, { a1: 20, e1: 90, a2: 20, e2: 90 }); SHOW(tl, lLove, tLove + .2); me.face(tl, tLove + .3, 'happy');
    hearts(tl, svg, CX, CY - 10, tLove + .4, 3, { s: 9 });
  };
})();
