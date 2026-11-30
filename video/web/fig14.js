// 第十二讲（卷一第七章下 · 何时何地你的仆人曾是无罪的）里每一个例子的火柴人动画。
// 火柴人、婴儿和各种画法都用 fig.js（window.FIG）、anim.js（window.AH）和 fig13.js 导出的画法（window.FIG13H）；挂到 window.ANIMS 上，场景表 self14_lec.js 里用 anim: '名字'。
// 神、耶稣不画成人：只画成光（glow）。比方和圣经故事里的人（乳母、父母、孩子、该隐、亚伯、拿单、大卫、浪子的父亲）照常画成人。
// 字（说明的小字、气泡里的话）都等说到的时候才出来。
(function () {
  const { mk, text, DRAW, SHOW, GOLD } = window.AH;
  const { person, baby, POSE, pen, ground, glow, bubble, POP, UNPOP, POPT, hearts, sparkle, label, rgba, WARM, base, OPT, chair, GIFT } = window.FIG;
  const { stroke, hide, fadeOut, lab, X, OK, QM, crown, heartG, violin, table, dish, tipD, mover } = window.FIG13H;
  const A = window.ANIMS;
  const ASH = 'rgba(150,162,160,.62)';                 // 面若死灰：盖在脸上的一层灰
  const BAD = '#e0a08c', BADL = '#f0b4a0', COOL = '#c9d6ea', LIGHT = '#f2e3c2';
  // 婴儿的脸慢慢变灰（盖一个灰圆）：(x, y) 是头的中心，r 是头的半径
  const ashOn = (par, x, y, r) => mk('circle', { cx: x, cy: y, r: r * 1.02, fill: ASH, opacity: 0 }, par);
  // 狠狠盯着的虚线（从 a 到 b）
  const stareL = (svg, a, b) => { const p = pen(svg, `M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${Math.min(a[1], b[1]) - 14} ${b[0]},${b[1]}`, { c: BAD, w: 2, go: .2 }); gsap.set(p._p, { strokeDasharray: '5 7' }); hide(p); return p; };
  const drawOn = (tl, e, t, d = .6) => { tl.set(e, { opacity: 1 }, t); DRAW(tl, e, t, d); };
  // 胸口开一个小圆窗：里面坐着一个婴儿（心里那个婴儿）。返回 { g, b, ash }，g 已经放在 (x, y)
  const chestBaby = (par, x, y, o = {}) => { const g = mk('g', { opacity: 0 }, par), r = o.r || 32;
    mk('circle', { cx: x, cy: y, r, fill: 'rgba(24,16,16,.9)', stroke: o.c || BAD, 'stroke-width': 2.2 }, g);
    const b = baby(g, { x, y: y + 4, r: r * .4, rot: 70, face: 'neutral' }); const ash = ashOn(g, x, y + 4, r * .4); return { g, b, ash }; };

  // ── 一个乳母喂两个孩子：乳母坐着，怀里一个在吃奶；旁边摇篮里另一个看着 → 还不会说话 → 脸色变得像死灰一样 → 眼睛狠狠地盯着
  A.nurse2 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tTwo = OPT(AT, s, 'two', t0 + 1.5), tWords = OPT(AT, s, 'nowords', tTwo + 3), tAsh = OPT(AT, s, 'ash', tWords + 1.4), tStare = OPT(AT, s, 'stare', tAsh + 1.6);
    ground(svg, 120, 880, GY, { a: .36 });
    const nurse = person(svg, { x: 360, y: GY, h: 250, op: 0, dress: true, veil: true });
    nurse.pose(tl, 0, 'sit', .01, { ...POSE.cradle(nurse), fk: 1, hy: nurse.TH, l1: 90, k1: -90, l2: 84, k2: -86, head: 24 }); nurse.face(tl, 0, 'smile', .01);
    const ch = chair(svg, nurse, 360, GY, 1); hide(ch);
    const b1 = baby(nurse.root, { r: 14, face: 'suck' }); nurse.hold(b1, 'e1', 0, -12, 0, 1);
    const cot = stroke(svg, `M560,${GY - 70} Q630,${GY - 22} 700,${GY - 70} M552,${GY - 70} L708,${GY - 70} M578,${GY - 44} L566,${GY} M682,${GY - 44} L694,${GY}`, { c: '#cdbfa3', w: 3 }); hide(cot);
    const b2 = baby(svg, { x: 612, y: GY - 86, r: 21, face: 'look', op: 0 }), pale = ashOn(svg, 612, GY - 86, 21);
    const st = stareL(svg, [600, GY - 92], [424, GY - 96]);
    const lTwo = lab(svg, 500, GY + 34, '一个乳母，喂两个孩子', { s: 24, c: WARM }), lWords = lab(svg, 630, 250, '还不会说话', { s: 24, c: COOL });
    const lAsh = lab(svg, 500, GY + 34, '脸色像死灰一样', { s: 24, c: '#b9c2c0' }), lStare = lab(svg, 500, GY + 34, '眼睛狠狠地盯着他', { s: 24, c: BADL });
    nurse.show(tl, t0 - .4, .7); tl.to([ch, cot], { opacity: 1, duration: .6 }, t0 - .4); b2.show(tl, t0 - .2, .6); nurse.breathe(tl, t0, tStare + 6);
    tl.to(nurse.st, { rot: 2.5, duration: 1.2, yoyo: true, repeat: 7, ease: 'sine.inOut', onUpdate: nurse.draw }, t0 + .3);
    SHOW(tl, lTwo, tTwo); SHOW(tl, lWords, tWords); b2.to(tl, tWords, .5, { head: -12 });
    fadeOut(tl, [lTwo, lWords], tAsh - .3, .3); tl.to(pale, { opacity: 1, duration: 1.4 }, tAsh); b2.face(tl, tAsh + .2, 'blank'); SHOW(tl, lAsh, tAsh + .1);
    fadeOut(tl, lAsh, tStare - .3, .3); b2.face(tl, tStare, 'angry'); drawOn(tl, st, tStare, .6); SHOW(tl, lStare, tStare + .1);
    tl.to(st, { opacity: .45, duration: .35, yoyo: true, repeat: 7 }, tStare + .8); b2.shakeBody(tl, tStare + .4, 2.4, .4);
  };

  // ── 该隐和亚伯：两座祭坛，上面是光（神只画成光）→ 亚伯的烟笔直升进光里；该隐的烟散开、上不去 → 该隐大大发怒，变了脸色（脸上一层灰）
  // → “罪就伏在门前”：门边伏着一团暗影，眼睛亮着 → “它必恋慕你，你却要制伏它” → 该隐没有制伏它：暗影扑上来
  A.cain = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 430;
    const t0 = AT(s.at), tEnter = Math.min(t0 - .5, OPT(AT, s, 'enter', t0 - .5)), tNot = OPT(AT, s, 'not', t0 + 2), tAngry = OPT(AT, s, 'angry', tNot + 2.4), tAsk = OPT(AT, s, 'ask', tAngry + 3),
      tDoor = OPT(AT, s, 'door', tAsk + 3.4), tRule = OPT(AT, s, 'rule', tDoor + 2), tFail = OPT(AT, s, 'fail', tRule + 2.6);
    ground(svg, 60, 940, GY, { a: .36 });
    const light = glow(svg, 560, 30, 120, { rays: 10, a: .7, ray: .2 });
    const altar = (x, c) => stroke(svg, `M${x - 46},${GY} L${x - 40},${GY - 56} L${x + 40},${GY - 56} L${x + 46},${GY} M${x - 40},${GY - 30} L${x + 40},${GY - 30}`, { c, w: 2.6 });
    const aC = altar(450, '#a89a86'), aA = altar(700, '#cdbfa3'); hide(aC, aA);
    const sheaf = stroke(svg, `M436,${GY - 56} L446,${GY - 92} M450,${GY - 56} L450,${GY - 96} M464,${GY - 56} L454,${GY - 92} M440,${GY - 74} L460,${GY - 74}`, { c: '#d8c88a', w: 2.4 }); hide(sheaf);
    const lamb = mk('g', { opacity: 0 }, svg); mk('ellipse', { cx: 700, cy: GY - 70, rx: 26, ry: 14, fill: 'rgba(246,239,224,.3)', stroke: '#f1e8d6', 'stroke-width': 2.2 }, lamb); mk('circle', { cx: 726, cy: GY - 78, r: 8, fill: 'rgba(246,239,224,.3)', stroke: '#f1e8d6', 'stroke-width': 2 }, lamb);
    const smokeA = pen(svg, `M700,${GY - 86} C690,${GY - 140} 712,${GY - 190} 600,${GY - 330}`, { c: LIGHT, w: 3, go: .4 }); hide(smokeA);
    const smokeC = pen(svg, `M452,${GY - 100} C446,${GY - 124} 470,${GY - 140} 504,${GY - 134} C536,${GY - 128} 552,${GY - 112} 586,${GY - 116}`, { c: '#8f8a84', w: 3, go: .2 });   // 该隐的烟：散开、往下沉，上不去 hide(smokeC);
    const cain = person(svg, { x: 330, y: GY, h: 240, op: 0, beard: true }); cain.face(tl, 0, 'neutral', .01);
    const abel = person(svg, { x: 820, y: GY, h: 228, op: 0, f: -1, hair: true }); abel.face(tl, 0, 'content', .01);
    const hd = cain.headAt(), pale = mk('circle', { cx: hd[0], cy: hd[1], r: cain.HR * 1.02, fill: ASH, opacity: 0 }, svg);
    const door = stroke(svg, `M70,${GY} L70,${GY - 200} L170,${GY - 200} L170,${GY}`, { c: '#8f8270', w: 3 }); hide(door);
    const beast = mk('g', { opacity: 0 }, svg), bm = mover(beast, 170, GY);
    mk('path', { d: 'M-62,0 Q-70,-44 -30,-58 Q4,-70 30,-50 Q52,-30 48,0 Z', fill: 'rgba(28,20,22,.92)', stroke: '#5a4448', 'stroke-width': 2 }, beast);
    [-20, -2].forEach(x => mk('ellipse', { cx: x, cy: -40, rx: 4.5, ry: 2.6, fill: '#e0a08c' }, beast));
    const lNot = lab(svg, 560, GY + 34, '神看中了亚伯的供物，没有看中该隐的', { s: 22, c: WARM }), lAngry = lab(svg, 330, 120, '大大地发怒，变了脸色', { s: 24, c: BADL });
    const ask = bubble(svg, 640, 150, 300, 66, 600, 90, { t: '你为什么发怒呢？', s: 26, c: LIGHT, tc: LIGHT });
    const lDoor = lab(svg, 170, 190, '罪就伏在门前', { s: 24, c: BADL }), lRule = lab(svg, 470, GY + 34, '它必恋慕你，你却要制伏它', { s: 24, c: GOLD }), lFail = lab(svg, 470, GY + 34, '该隐没有制伏它', { s: 24, c: BADL });
    tl.to([aC, aA, sheaf, lamb], { opacity: 1, duration: .7 }, tEnter - .2); cain.show(tl, tEnter - .2, .7); abel.show(tl, tEnter - .1, .7); tl.to(light, { opacity: 1, duration: 1.2 }, t0 - .4);
    cain.breathe(tl, tEnter, tFail + 6); abel.breathe(tl, tEnter, tFail + 6); abel.pose(tl, t0, 'kneelPray', .8);
    drawOn(tl, smokeA, tNot - .2, 1.6); drawOn(tl, smokeC, tNot, 1.4); SHOW(tl, lNot, tNot + .1);
    fadeOut(tl, lNot, tAngry - .3, .3); cain.face(tl, tAngry, 'angry'); cain.pose(tl, tAngry, 'tense', .4); tl.to(pale, { opacity: 1, duration: 1.2 }, tAngry + .2); SHOW(tl, lAngry, tAngry + .1);
    POP(tl, ask, tAsk); UNPOP(tl, ask, tDoor - .4); fadeOut(tl, lAngry, tDoor - .4, .3);
    tl.to(door, { opacity: 1, duration: .6 }, tDoor - .3); tl.to(beast, { opacity: 1, duration: 1 }, tDoor); SHOW(tl, lDoor, tDoor + .2); cain.turn(tl, tDoor + .3, -1);
    tl.to(beast, { scaleY: 1.06, transformOrigin: '50% 100%', duration: .8, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tDoor + .6);
    SHOW(tl, lRule, tRule); fadeOut(tl, lRule, tFail - .3, .3); SHOW(tl, lFail, tFail);
    bm.to(tl, tFail + .3, .9, { x: 270 }, 'power2.in'); tl.to(beast, { opacity: .55, duration: .9 }, tFail + .3);
  };

  // ── 嫉妒比语言还早：一条时间线，左边一个婴儿（还说不出话，气泡里只有“……”）可是脸已经灰了、眼睛盯着 → 右边长大一点的孩子才会说话
  A.beforewords = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 380;
    const t0 = AT(s.at), tCant = OPT(AT, s, 'cant', t0 + 1.6), tAlready = OPT(AT, s, 'already', tCant + 2.2);
    const axis = pen(svg, `M120,${GY + 30} L880,${GY + 32}`, { c: '#8f8270', w: 2, go: .2 }); hide(axis); const tip = pen(svg, tipD([880, GY + 32, .003], 14), { c: '#8f8270', w: 2, go: .2 }); hide(tip);
    const b = baby(svg, { x: 280, y: GY - 62, r: 24, rot: 70, face: 'look', op: 0 }), pale = ashOn(svg, 280, GY - 62, 24);
    const dots = bubble(svg, 330, 196, 110, 56, 296, 278, { t: '……', s: 28, c: '#b5aa96' });
    const kid = person(svg, { x: 690, y: GY + 20, h: 170, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'talk', .01);
    const say = bubble(svg, 760, 150, 180, 62, 706, 214, { t: '我嫉妒', s: 28, c: COOL });
    const mJ = lab(svg, 280, GY + 66, '嫉妒', { s: 26, c: BADL }), mL = lab(svg, 690, GY + 66, '语言', { s: 26, c: COOL });
    const lCant = lab(svg, 500, 60, '还说不出“我嫉妒”这三个字', { s: 26, c: COOL }), lAl = lab(svg, 500, 60, '他已经会嫉妒了', { s: 28, c: BADL });
    tl.set([axis, tip], { opacity: 1 }, t0 - .4); DRAW(tl, axis, t0 - .4, 1); DRAW(tl, tip, t0 + .5, .3);
    b.show(tl, t0 - .2, .6); SHOW(tl, mJ, t0 + .1); tl.to(pale, { opacity: 1, duration: 1 }, t0 + .2); b.face(tl, t0 + .4, 'angry');
    kid.show(tl, t0 + .6, .6); SHOW(tl, mL, t0 + .8);
    SHOW(tl, lCant, tCant); POP(tl, dots, tCant + .2); POP(tl, say, tCant + 1); kid.talk(tl, tCant + 1, 1.2, 'talk', 'neutral');
    fadeOut(tl, lCant, tAlready - .3, .3); SHOW(tl, lAl, tAlready); b.shakeBody(tl, tAlready + .2, 1.6, .5);
  };

  // ── 老二出生：母亲抱着刚出生的老二；老大突然很黏人（抱住妈妈的腿）→ 很爱哭 → 偷偷掐一下小婴儿 → 没有人教过他
  A.sibling = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tEnter = Math.min(t0 - .5, OPT(AT, s, 'enter', t0 - .5)), tCling = OPT(AT, s, 'cling', t0 + 2), tCry = OPT(AT, s, 'cry', tCling + 1), tPinch = OPT(AT, s, 'pinch', tCry + 1.2), tNo = OPT(AT, s, 'noteach', tPinch + 2);
    ground(svg, 160, 840, GY, { a: .36 });
    const mom = person(svg, { x: 440, y: GY, h: 250, op: 0, dress: true, veil: true }); mom.pose(tl, 0, 'cradle', .01); mom.face(tl, 0, 'smile', .01);
    const nb = baby(mom.root, { r: 14, face: 'sleep' }); mom.hold(nb, 'e1', 0, -12, 0, 1);
    const kid = person(svg, { x: 640, y: GY, h: 168, kind: 'child', hair: true, op: 0, f: -1 }); kid.face(tl, 0, 'look', .01);
    const lNew = lab(svg, 500, GY + 34, '老二出生了', { s: 24, c: WARM }), lCling = lab(svg, 500, GY + 34, '老大突然变得很黏人', { s: 24, c: COOL });
    const lCry = lab(svg, 500, GY + 34, '很爱哭', { s: 24, c: COOL }), lPinch = lab(svg, 500, GY + 34, '偷偷掐一下小婴儿', { s: 24, c: BADL }), lNo = lab(svg, 500, GY + 34, '没有人教过他', { s: 26, c: GOLD });
    const pinch = label(svg, 520, 250, '掐', { s: 26, c: BADL, wt: 700 }); gsap.set(pinch, { opacity: 0 });
    mom.show(tl, tEnter - .3, .7); kid.show(tl, tEnter - .2, .7); mom.breathe(tl, tEnter, tNo + 6); kid.breathe(tl, tEnter, tNo + 6); SHOW(tl, lNew, t0);
    tl.to(mom.st, { rot: 2.5, duration: 1.2, yoyo: true, repeat: 5, ease: 'sine.inOut', onUpdate: mom.draw }, t0 + .3);
    fadeOut(tl, lNew, tCling - .3, .3); kid.walk(tl, tCling - .2, 520, .7, { stride: 30 }); kid.pose(tl, tCling + .5, 'hug', .4); kid.face(tl, tCling + .5, 'worry'); SHOW(tl, lCling, tCling);
    fadeOut(tl, lCling, tCry - .2, .2); kid.face(tl, tCry, 'cry'); kid.tears(tl, tCry + .1, 1.6); SHOW(tl, lCry, tCry);
    fadeOut(tl, lCry, tPinch - .2, .2); kid.pose(tl, tPinch - .1, 'reachUp', .35, { a1: 120, e1: 10 }); kid.face(tl, tPinch, 'frown'); SHOW(tl, lPinch, tPinch);
    tl.fromTo(pinch, { opacity: 0, scale: .5, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1.15, duration: .2, immediateRender: false }, tPinch + .35); tl.to(pinch, { opacity: 0, duration: .5 }, tPinch + 1.1);
    nb.face(tl, tPinch + .4, 'shout'); nb.flail(tl, tPinch + .4, 1.6, 1, 3.4); mom.face(tl, tPinch + .5, 'wow'); kid.pose(tl, tPinch + .8, 'stand', .4); kid.face(tl, tPinch + 1, 'blank');
    fadeOut(tl, lPinch, tNo - .3, .3); SHOW(tl, lNo, tNo); mom.face(tl, tNo + .2, 'worry'); nb.face(tl, tNo + .4, 'sleep');
  };

  // ── 补救的办法：乳母在中间，两边各一个摇篮 → 分开喂（中间拉起一道帘子）→ 先哄这个（摇一摇，飘心）→ 再喂那个
  // → 大家都在想办法“补救” → 说明大家心里都知道：这不是一件好事
  A.remedy = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tSep = OPT(AT, s, 'sep', t0 + 2), tSoothe = OPT(AT, s, 'soothe', tSep + 1.2), tFeed = OPT(AT, s, 'feed', tSoothe + 1.2),
      tFix = OPT(AT, s, 'fix', tFeed + 2.2), tKnow = OPT(AT, s, 'know', tFix + 2.4);
    ground(svg, 100, 900, GY, { a: .36 });
    const cotD = x => `M${x - 70},${GY - 70} Q${x},${GY - 22} ${x + 70},${GY - 70} M${x - 78},${GY - 70} L${x + 78},${GY - 70} M${x - 52},${GY - 44} L${x - 64},${GY} M${x + 52},${GY - 44} L${x + 64},${GY}`;
    const c1 = stroke(svg, cotD(230), { c: '#cdbfa3', w: 3 }), c2 = stroke(svg, cotD(770), { c: '#cdbfa3', w: 3 }); hide(c1, c2);
    const bL = baby(svg, { x: 226, y: GY - 86, r: 20, face: 'angry', op: 0 }), bR = baby(svg, { x: 766, y: GY - 86, r: 20, face: 'shout', op: 0 });
    const nurse = person(svg, { x: 500, y: GY, h: 250, op: 0, dress: true, veil: true }); nurse.face(tl, 0, 'worry', .01);
    const cur = mk('g', { opacity: 0 }, svg); mk('path', { d: `M610,${GY - 250} L610,${GY - 10} M610,${GY - 250} Q626,${GY - 190} 610,${GY - 130} Q596,${GY - 70} 612,${GY - 10}`, fill: 'none', stroke: '#9fb0c8', 'stroke-width': 2.4 }, cur);
    const lSep = lab(svg, 500, GY + 34, '分开喂', { s: 26, c: COOL }), lS = lab(svg, 500, GY + 34, '先哄那个', { s: 26, c: COOL }), lF = lab(svg, 500, GY + 34, '再喂那个', { s: 26, c: COOL });
    const lFix = lab(svg, 500, 70, '大家都在想办法“补救”', { s: 26, c: WARM }), lKnow = lab(svg, 500, GY + 34, '这本身就说明：大家心里都知道，这不是一件好事', { s: 24, c: GOLD });
    tl.to([c1, c2], { opacity: 1, duration: .6 }, t0 - .4); bL.show(tl, t0 - .3, .6); bR.show(tl, t0 - .2, .6); nurse.show(tl, t0 - .3, .7); nurse.breathe(tl, t0, tKnow + 6);
    bL.flail(tl, t0, tSoothe - t0 + 1, .7, 3); bR.flail(tl, t0, tFeed - t0 + .6, 1, 3.4); bR.tears(tl, t0 + .2, 2);
    tl.to(cur, { opacity: 1, duration: .6 }, tSep - .2); SHOW(tl, lSep, tSep);
    fadeOut(tl, lSep, tSoothe - .2, .2); nurse.walk(tl, tSoothe - .4, 330, .7, { stride: 40 }); nurse.turn(tl, tSoothe + .2, -1); nurse.pose(tl, tSoothe + .3, 'reach', .4, { a1: 50, e1: 30, lean: 16 }); SHOW(tl, lS, tSoothe);
    bL.face(tl, tSoothe + .7, 'content'); hearts(tl, svg, 240, 300, tSoothe + .8, 2, { s: 10 });
    fadeOut(tl, lS, tFeed - .2, .2); nurse.pose(tl, tFeed - .3, 'stand', .3); nurse.walk(tl, tFeed - .1, 690, .9, { stride: 44 }); nurse.turn(tl, tFeed + .8, 1); nurse.pose(tl, tFeed + .9, 'reach', .4, { a1: 50, e1: 30, lean: 16 }); SHOW(tl, lF, tFeed);
    bR.face(tl, tFeed + 1.3, 'suck');
    fadeOut(tl, lF, tFix - .2, .3); SHOW(tl, lFix, tFix); nurse.pose(tl, tFix + .2, 'stand', .5); nurse.face(tl, tFix + .3, 'tired'); nurse.sweat(tl, tFix + .5, 1.4);
    SHOW(tl, lKnow, tKnow);
  };

  // ── 极端需要 / 丰满：中间一大罐奶，满满的（丰满，够两个吃）；右边那个孩子，碗是空的（极端需要）
  // → 嫉妒的那个，自己碗里是满的（并没有吃不饱）→ 可是他伸手把那个空碗推开 → 嫉妒：不是因为自己缺，是因为别人有
  A.plenty = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tNeed = OPT(AT, s, 'need', t0 + 2), tFull = OPT(AT, s, 'full', tNeed + 2.4), tHas = OPT(AT, s, 'has', tFull + 2.6), tPush = OPT(AT, s, 'push', tHas + 2), tWhy = OPT(AT, s, 'why', tPush + 2);
    ground(svg, 100, 900, GY, { a: .36 });
    const jar = mk('g', { opacity: 0 }, svg);
    mk('path', { d: `M450,${GY} L440,${GY - 150} Q440,${GY - 172} 470,${GY - 176} L530,${GY - 176} Q560,${GY - 172} 560,${GY - 150} L550,${GY} Z`, fill: 'rgba(246,239,224,.08)', stroke: '#e8d9b8', 'stroke-width': 2.6 }, jar);
    const milk = mk('path', { d: `M452,${GY - 4} L444,${GY - 140} L556,${GY - 140} L548,${GY - 4} Z`, fill: 'rgba(252,249,240,.78)' }, jar);
    const bowl = (x, full) => { const g = mk('g', { opacity: 0 }, svg); mk('path', { d: `M${x - 34},${GY - 34} Q${x},${GY + 4} ${x + 34},${GY - 34} Z`, fill: 'rgba(246,239,224,.06)', stroke: '#e8d9b8', 'stroke-width': 2.4 }, g);
      if (full) mk('path', { d: `M${x - 30},${GY - 32} Q${x},${GY - 26} ${x + 30},${GY - 32} Q${x},${GY - 6} ${x - 30},${GY - 32} Z`, fill: 'rgba(250,246,236,.6)' }, g); return g; };
    const bwL = bowl(270, true), bwR = bowl(730, false), bwRm = mover(bwR, 0, 0);
    const kL = baby(svg, { x: 210, y: GY - 70, r: 22, rot: 70, face: 'look', op: 0 }), kR = baby(svg, { x: 800, y: GY - 70, r: 22, rot: 70, face: 'worry', op: 0 });
    const lHas = lab(svg, 240, 230, '他并没有吃不饱', { s: 24, c: WARM }), lPush = lab(svg, 500, GY + 34, '他只是不想让另一个人也有', { s: 24, c: BADL });
    const lWhy = lab(svg, 500, 70, '嫉妒：不是因为自己缺，是因为别人有', { s: 28, c: BADL });
    tl.to([jar, bwL, bwR], { opacity: 1, duration: .6 }, t0 - .4); kL.show(tl, t0 - .3, .6); kR.show(tl, t0 - .2, .6);
    kR.flail(tl, tNeed + .2, 2, .8, 3); kR.face(tl, tNeed + .2, 'cry');
    tl.to(milk, { opacity: .85, duration: .5, yoyo: true, repeat: 3 }, tFull + .2); sparkle(tl, svg, 500, GY - 150, tFull + .3, { r: 40 });
    SHOW(tl, lHas, tHas); kL.face(tl, tHas + .2, 'suck');
    fadeOut(tl, lHas, tPush - .3, .3); kL.face(tl, tPush, 'angry'); kL.to(tl, tPush, .4, { a1: -100, a2: -90 }); bwRm.to(tl, tPush + .3, .6, { x: 120 }, 'power2.out'); SHOW(tl, lPush, tPush + .1);
    kR.face(tl, tPush + .8, 'cry'); kR.tears(tl, tPush + .9, 2.4);
    SHOW(tl, lWhy, tWhy);
  };

  // ── 大人也是这样：上面恩典的光，金点落在每个人身上（够所有的人）→ 他看见邻居的孩子考了一百分 → 同工被人夸（掌声）
  // → 他脸上笑着，胸口那个小窗里的婴儿脸灰了，狠狠地盯着
  A.adultenvy = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 430;
    const t0 = AT(s.at), tBless = OPT(AT, s, 'bless', t0 + 2.4), tKid = OPT(AT, s, 'kid', tBless + 1.4), tPraise = OPT(AT, s, 'praise', tKid + 1.6), tBaby = OPT(AT, s, 'baby', tPraise + 1.6);
    ground(svg, 80, 920, GY, { a: .36 });
    const light = glow(svg, 500, 10, 140, { rays: 10, a: .65, ray: .2 });
    const drops = mk('g', { opacity: 0 }, svg); for (let i = 0; i < 18; i++) mk('circle', { cx: 160 + i * 40, cy: 120 + (i % 3) * 26, r: 3, fill: GOLD }, drops);
    const me = person(svg, { x: 260, y: GY, h: 250, op: 0, hair: true }); me.face(tl, 0, 'smile', .01);
    const ch = me.chestAt(), win = chestBaby(svg, ch[0] + 4, ch[1] + 6);
    const nb = person(svg, { x: 620, y: GY, h: 240, op: 0, dress: true }), nk = person(svg, { x: 700, y: GY, h: 160, kind: 'child', hair: true, op: 0, f: -1 }); nb.face(tl, 0, 'happy', .01); nk.face(tl, 0, 'happy', .01);
    const paper = mk('g', { opacity: 0 }, svg); mk('rect', { x: 724, y: GY - 196, width: 74, height: 92, rx: 4, fill: 'rgba(246,239,224,.85)' }, paper); label(paper, 761, GY - 136, '100', { s: 30, c: '#c0392b', wt: 700 });
    const co = person(svg, { x: 820, y: GY, h: 236, op: 0, f: -1 }); co.face(tl, 0, 'happy', .01);
    const clap = mk('g', { opacity: 0 }, svg); [[760, 160], [880, 150], [820, 120]].forEach(([x, y]) => label(clap, x, y, '好！', { s: 22, c: GOLD }));
    const lAll = lab(svg, 500, GY + 34, '神的恩典是丰满的，够所有的人', { s: 24, c: GOLD }), lKid = lab(svg, 660, GY + 34, '别人的孩子考得好', { s: 24, c: COOL });
    const lPr = lab(svg, 660, GY + 34, '同工被夸', { s: 24, c: COOL }), lBaby = lab(svg, 300, 110, '心里那个婴儿，面若死灰？', { s: 26, c: BADL });
    const st = stareL(svg, [ch[0] + 14, ch[1] - 4], [600, GY - 200]);
    tl.to(light, { opacity: 1, duration: 1.2 }, t0 - .4); me.show(tl, t0 - .3, .7); me.breathe(tl, t0, tBaby + 6);
    tl.to(drops, { opacity: 1, duration: .6 }, t0); tl.fromTo(drops, { y: -30 }, { y: 0, duration: 1.4, ease: 'sine.out', immediateRender: false }, t0); SHOW(tl, lAll, OPT(AT, s, 'all', t0 + .2));
    fadeOut(tl, [lAll, drops], tBless - .3, .3); nb.show(tl, tBless - .2, .6); nk.show(tl, tBless - .1, .6); nb.breathe(tl, tBless, tBaby + 6);
    tl.to(paper, { opacity: 1, duration: .4 }, tKid); nk.pose(tl, tKid, 'up', .4); nk.hop(tl, tKid + .3, 10, 2, .16); SHOW(tl, lKid, tKid + .1); hearts(tl, svg, 660, 180, tKid + .4, 2, { s: 10 });
    fadeOut(tl, [lKid, paper], tPraise - .3, .3); nb.fade(tl, tPraise - .3, 0, .4); nk.fade(tl, tPraise - .3, 0, .4); co.show(tl, tPraise - .2, .6); tl.to(clap, { opacity: 1, duration: .4 }, tPraise + .1); co.pose(tl, tPraise, 'up', .4); SHOW(tl, lPr, tPraise + .1);
    tl.to(win.g, { opacity: 1, duration: .7 }, tBaby - .3); tl.to(win.ash, { opacity: 1, duration: 1.2 }, tBaby); win.b.face(tl, tBaby + .3, 'angry'); drawOn(tl, st, tBaby + .5, .6); SHOW(tl, lBaby, tBaby + .2);
    me.face(tl, tBaby + .4, 'grin'); tl.to(st, { opacity: .45, duration: .35, yoyo: true, repeat: 5 }, tBaby + 1.3);
  };

  // ── 大人睁一只眼闭一只眼：两个大人看着那个脸灰、盯着人的婴儿，耸耸肩（长大了自然就好了）
  // → 换成一个十岁的孩子：把弟弟从饭桌边推开，不让他吃饭 → 大人马上过来：“不可以！”（一定不会不管）
  A.shrug = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tGrow = OPT(AT, s, 'grow', t0 + 2.4), tTen = OPT(AT, s, 'ten', tGrow + 3), tPush = OPT(AT, s, 'push', tTen + 1.4), tStep = OPT(AT, s, 'step', tPush + 1.6);
    ground(svg, 60, 940, GY, { a: .36 });
    const a1 = person(svg, { x: 120, y: GY, h: 240, op: 0, dress: true }), a2 = person(svg, { x: 330, y: GY, h: 246, op: 0, f: -1, beard: true }); a1.face(tl, 0, 'smile', .01); a2.face(tl, 0, 'smile', .01);
    const b = baby(svg, { x: 226, y: GY - 76, r: 20, rot: 70, face: 'angry', op: 0 }), pale = ashOn(svg, 226, GY - 76, 20);
    const lGrow = lab(svg, 226, GY + 34, '长大了自然就好了', { s: 24, c: WARM });
    const tab = table(svg, 640, 920, GY - 96, GY); hide(tab); const bowl = dish(svg, 815, GY - 104);
    const big = person(svg, { x: 890, y: GY, h: 190, kind: 'child', hair: true, op: 0, f: -1 }), sm = person(svg, { x: 640, y: GY, h: 128, kind: 'child', op: 0 }); big.face(tl, 0, 'frown', .01); sm.face(tl, 0, 'look', .01);
    const lTen = lab(svg, 700, 110, '一个十岁的孩子，不让弟弟吃饭', { s: 24, c: BADL }), lStep = lab(svg, 700, GY + 34, '大人一定不会不管', { s: 24, c: GOLD });
    const no = bubble(svg, 600, 120, 150, 60, 556, 190, { t: '不可以！', s: 28, c: LIGHT });
    a1.show(tl, t0 - .4, .7); a2.show(tl, t0 - .3, .7); b.show(tl, t0 - .3, .6); gsap.set(pale, { opacity: 1 }); tl.fromTo(pale, { opacity: 0 }, { opacity: 1, duration: .6, immediateRender: false }, t0 - .3);
    a1.breathe(tl, t0, tStep + 6); a2.breathe(tl, t0, tStep + 6); b.shakeBody(tl, t0, 2, .4);
    a1.pose(tl, tGrow - .2, 'shrug', .5); a2.pose(tl, tGrow, 'shrug', .5); SHOW(tl, lGrow, tGrow + .1);
    tl.to(tab, { opacity: 1, duration: .6 }, tTen - .4); tl.to(bowl, { opacity: 1, duration: .6 }, tTen - .3); big.show(tl, tTen - .3, .6); sm.show(tl, tTen - .2, .6); SHOW(tl, lTen, tTen + .1);
    sm.walk(tl, tTen + .4, 760, .8, { stride: 24 }); big.pose(tl, tPush - .1, 'reach', .3, { a1: 84, e1: 4, lean: 12 }); big.to(tl, tPush, .3, { x: 830 }); sm.to(tl, tPush + .15, .5, { x: 660, lean: -14 }, 'power2.out'); sm.face(tl, tPush + .3, 'cry'); sm.tears(tl, tPush + .4, 2);
    a2.pose(tl, tStep - .5, 'stand', .3); a2.turn(tl, tStep - .4, 1); a2.walk(tl, tStep - .3, 530, .9, { stride: 44 }); a2.face(tl, tStep, 'frown'); a2.pose(tl, tStep + .5, 'point', .4); fadeOut(tl, lTen, tStep + .1, .3); POP(tl, no, tStep + .5); SHOW(tl, lStep, tStep + .2);
    big.face(tl, tStep + .9, 'wow'); big.pose(tl, tStep + .9, 'stand', .4);
  };

  // ── 不是消失了，是学会藏了：左边婴儿的嫉妒写在脸上（脸灰、盯着）→ 右边一个大人笑着跟人握手：“恭喜恭喜！”
  // → 他胸口的小窗里，那个婴儿还在狠狠地盯着
  A.hidden = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tFace = OPT(AT, s, 'face', t0 + 1.6), tSmile = OPT(AT, s, 'smile', tFace + 2), tCong = OPT(AT, s, 'cong', tSmile + 1.2), tStill = OPT(AT, s, 'still', tCong + 1.4);
    ground(svg, 80, 920, GY, { a: .36 }); stroke(svg, `M330,110 L330,${GY}`, { c: '#8f8270', w: 1.4, op: .35 });
    const b = baby(svg, { x: 190, y: GY - 88, r: 26, rot: 70, face: 'angry', op: 0 }), pale = ashOn(svg, 190, GY - 88, 26);
    const lFace = lab(svg, 190, GY + 34, '婴儿的嫉妒，写在脸上', { s: 24, c: BADL });
    const me = person(svg, { x: 560, y: GY, h: 250, op: 0, hair: true }), other = person(svg, { x: 760, y: GY, h: 244, op: 0, f: -1 }); me.face(tl, 0, 'neutral', .01); other.face(tl, 0, 'happy', .01);
    const trophy = mk('g', { opacity: 0 }, svg); mk('path', { d: `M${840},${GY - 200} L${880},${GY - 200} Q${878},${GY - 160} ${860},${GY - 150} L${860},${GY - 132} L${846},${GY - 128} L${874},${GY - 128}`, fill: rgba(GOLD, .3), stroke: GOLD, 'stroke-width': 2.4 }, trophy);
    const cong = bubble(svg, 520, 120, 200, 62, 556, 186, { t: '恭喜恭喜！', s: 28, c: LIGHT });
    const ch = me.chestAt(), win = chestBaby(svg, ch[0] + 4, ch[1] + 6); const st = stareL(svg, [ch[0] + 16, ch[1]], [744, GY - 200]);
    const lSmile = lab(svg, 660, GY + 34, '大人的嫉妒：脸上带着笑', { s: 24, c: WARM }), lStill = lab(svg, 660, GY + 34, '心里那个婴儿，还在狠狠地盯着', { s: 24, c: BADL });
    b.show(tl, t0 - .3, .6); tl.to(pale, { opacity: 1, duration: .8 }, t0); b.shakeBody(tl, t0, tSmile - t0, .4); SHOW(tl, lFace, tFace);
    me.show(tl, tSmile - .5, .6); other.show(tl, tSmile - .4, .6); tl.to(trophy, { opacity: 1, duration: .5 }, tSmile - .3); me.breathe(tl, tSmile, tStill + 6); other.breathe(tl, tSmile, tStill + 6);
    me.face(tl, tSmile, 'grin'); SHOW(tl, lSmile, tSmile + .1); other.pose(tl, tSmile, 'up', .4, { a2: -10 });
    me.pose(tl, tCong - .2, 'reach', .4, { a1: 80, e1: 4 }); POP(tl, cong, tCong); me.talk(tl, tCong, 1.2, 'talkh', 'grin');
    fadeOut(tl, lSmile, tStill - .3, .3); tl.to(win.g, { opacity: 1, duration: .6 }, tStill - .2); tl.to(win.ash, { opacity: 1, duration: 1 }, tStill); win.b.face(tl, tStill + .2, 'angry'); drawOn(tl, st, tStill + .4, .6); SHOW(tl, lStill, tStill + .1);
    tl.to(st, { opacity: .45, duration: .35, yoyo: true, repeat: 5 }, tStill + 1.1);
  };

  // ── 浪子的哥哥：一座房子，窗户亮着，飘出音乐（宰了肥牛犊，摆了筵席）→ 大儿子从田里回来，听见了，站住 → 生气，抱着手不肯进去
  // → 父亲没有骂他，是从屋里出来，张开手劝他进去
  A.elderson = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 430;
    const t0 = AT(s.at), tFeast = OPT(AT, s, 'feast', t0 + 2), tAngry = OPT(AT, s, 'angry', tFeast + 2), tEnough = OPT(AT, s, 'enough', tAngry + 3), tOut = OPT(AT, s, 'out', tEnough + 3);
    ground(svg, 60, 940, GY, { a: .36 });
    const house = mk('g', { opacity: 0 }, svg);
    mk('path', { d: `M140,${GY} L140,${GY - 170} L270,${GY - 250} L400,${GY - 170} L400,${GY} Z`, fill: 'rgba(205,191,163,.06)', stroke: '#8f8270', 'stroke-width': 2.4 }, house);
    const win1 = mk('rect', { x: 170, y: GY - 150, width: 56, height: 48, fill: 'rgba(255,214,140,.5)', stroke: '#cdbfa3', 'stroke-width': 2 }, house);
    const doorX = 300, doorP = mk('rect', { x: doorX, y: GY - 116, width: 56, height: 116, fill: 'rgba(255,214,140,.35)', stroke: '#cdbfa3', 'stroke-width': 2 }, house);
    const notes = mk('g', { opacity: 0 }, svg); [[210, GY - 196], [250, GY - 220], [300, GY - 200]].forEach(([x, y]) => label(notes, x, y, '♪', { s: 26, c: GOLD }));
    const ftab = table(svg, 150, 248, GY - 56, GY); hide(ftab); const feast = dish(svg, 199, GY - 64);
    const fa = person(svg, { x: 330, y: GY, h: 240, op: 0, beard: true }); fa.face(tl, 0, 'happy', .01);
    const yo = person(svg, { x: 270, y: GY, h: 228, op: 0, hair: true }); yo.face(tl, 0, 'content', .01);
    const el2 = person(svg, { x: 900, y: GY, h: 236, op: 0, f: -1, hair: true }); el2.face(tl, 0, 'neutral', .01);
    const lFeast = lab(svg, 270, 120, '弟弟回来了，宰了肥牛犊', { s: 24, c: WARM }), lAngry = lab(svg, 700, 120, '却生气，不肯进去', { s: 26, c: BADL });
    const lEnough = lab(svg, 500, GY + 34, '父亲的家业够两个儿子；父亲的爱，也够两个儿子', { s: 22, c: GOLD }), lOut = lab(svg, 560, GY + 34, '父亲没有骂他，是“出来劝他”', { s: 24, c: GOLD });
    tl.to(house, { opacity: 1, duration: .8 }, t0 - .4); fa.show(tl, t0 - .3, .7); yo.show(tl, t0 - .2, .7); fa.breathe(tl, t0, tOut + 6); yo.breathe(tl, t0, tOut + 6);
    fa.turn(tl, t0, -1); fa.pose(tl, t0 + .2, 'hug', .5); yo.pose(tl, t0 + .2, 'hug', .5); yo.turn(tl, t0, 1);
    tl.to(ftab, { opacity: 1, duration: .5 }, tFeast - .2); tl.to(feast, { opacity: 1, duration: .6 }, tFeast); tl.to(notes, { opacity: 1, duration: .6 }, tFeast + .2); tl.to(notes, { y: -14, duration: 1.2, yoyo: true, repeat: 7, ease: 'sine.inOut' }, tFeast + .2); SHOW(tl, lFeast, tFeast + .1);
    el2.show(tl, tFeast + .4, .6); el2.walk(tl, tFeast + .6, 720, 1.4, { stride: 44 }); el2.breathe(tl, tFeast + 2, tOut + 6);
    fadeOut(tl, lFeast, tAngry - .3, .3); el2.face(tl, tAngry, 'angry'); el2.pose(tl, tAngry + .1, 'cross', .5); el2.turn(tl, tAngry + .4, 1); SHOW(tl, lAngry, tAngry + .1);
    yo.fade(tl, tEnough - .4, 0, .5); fa.pose(tl, tEnough - .4, 'stand', .4); SHOW(tl, lEnough, tEnough);
    fadeOut(tl, lEnough, tOut - .3, .3); fa.turn(tl, tOut - .2, 1); fa.walk(tl, tOut, 600, 1.4, { stride: 44 }); fa.pose(tl, tOut + 1.5, 'open', .6); fa.face(tl, tOut + 1.5, 'smile'); fa.talk(tl, tOut + 1.8, 1.6, 'talk', 'smile'); SHOW(tl, lOut, tOut + .2);
    el2.turn(tl, tOut + 2.2, -1); el2.face(tl, tOut + 2.4, 'sad');
  };

  // ── 一个刚出生的婴儿：先放大看他的小手，五根手指，每一根都有小小的指甲 → 再看身体：心在跳（一下一下）、肺在呼吸（一鼓一缩）→ 全都在运作
  A.tinyhand = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const t0 = AT(s.at), tNail = OPT(AT, s, 'nail', t0 + 1.6), tHeart = OPT(AT, s, 'heart', tNail + 2.2), tLung = OPT(AT, s, 'lung', tHeart + 1), tWork = OPT(AT, s, 'work', tLung + 2.2);
    const hand = mk('g', { opacity: 0 }, svg), C = '#f0d6c0', CS = '#c9a68e';
    const F = [[244, 214, 222, 154], [266, 204, 258, 132], [290, 204, 294, 128], [312, 212, 328, 146], [330, 256, 370, 228]];
    const palm = 'M232,330 Q216,262 238,214 Q264,196 298,206 Q332,214 336,250 Q342,300 320,330 Z';
    // 先画一圈稍深的轮廓（手指 + 手掌），再在上面铺一层浅色：整只手是一块，里面没有接缝
    F.forEach(([x0, y0, x1, y1], i) => mk('path', { d: `M${x0},${y0} L${x1},${y1}`, stroke: CS, 'stroke-width': i === 4 ? 22 : 20.5, 'stroke-linecap': 'round', fill: 'none' }, hand));
    mk('path', { d: palm, fill: CS, stroke: CS, 'stroke-width': 4.5, 'stroke-linejoin': 'round' }, hand);
    F.forEach(([x0, y0, x1, y1], i) => mk('path', { d: `M${x0},${y0} L${x1},${y1}`, stroke: C, 'stroke-width': i === 4 ? 18 : 16.5, 'stroke-linecap': 'round', fill: 'none' }, hand));
    mk('path', { d: palm, fill: C }, hand);
    [['M252,262 Q282,276 316,264', .55], ['M246,292 Q276,302 308,292', .45], ['M300,226 Q298,250 312,272', .35]].forEach(([d, o]) => mk('path', { d, stroke: '#b98f76', 'stroke-width': 1.6, fill: 'none', opacity: o, 'stroke-linecap': 'round' }, hand));
    mk('path', { d: 'M220,338 Q276,316 334,338 L338,362 L216,362 Z', fill: 'rgba(205,191,163,.2)', stroke: '#cdbfa3', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, hand);   // 包被的边
    const nails = mk('g', { opacity: 0 }, svg); F.forEach(([x0, y0, x1, y1]) => { const a = Math.atan2(y1 - y0, x1 - x0), cx = x1 - Math.cos(a) * 3.5, cy = y1 - Math.sin(a) * 3.5, deg = a * 180 / Math.PI;
      mk('ellipse', { cx, cy, rx: 5.6, ry: 4.6, transform: `rotate(${deg.toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})`, fill: '#f9d3c6', stroke: '#d9917c', 'stroke-width': 1.3 }, nails);
      mk('circle', { cx: cx - Math.cos(a) * 1.2 - 1.2, cy: cy - Math.sin(a) * 1.2 - 1.2, r: 1.3, fill: '#fff8f2' }, nails); });
    const ring = mk('circle', { cx: 290, cy: 220, r: 150, fill: 'none', stroke: 'rgba(205,191,163,.35)', 'stroke-width': 2, opacity: 0 }, svg);
    const BR = 40, b = baby(svg, { x: 690, y: 214, r: BR, rot: 70, face: 'sleep', op: 0 });
    const inner = mk('g', { transform: `translate(690,214) rotate(70)` }, svg);   // 婴儿身子里面（跟婴儿同一个坐标：x 顺着身子往下）
    const lungs = mk('g', { opacity: 0 }, inner); [-1, 1].forEach(k => mk('ellipse', { cx: BR * 1.78, cy: k * BR * .46 - BR * .08, rx: BR * .46, ry: BR * .27, fill: 'rgba(200,220,240,.16)', stroke: '#c9d6ea', 'stroke-width': 1.6 }, lungs));
    const hg = mk('g', { transform: `translate(${BR * 1.62},${BR * .06}) rotate(-70)` }, inner), hrt = heartG(hg, 0, 0, 9, { fill: 'rgba(224,120,100,.6)', c: '#e07a64' });
    const lNail = lab(svg, 290, GY + 26, '每一根手指都有指甲', { s: 24, c: WARM }), lHeart = lab(svg, 720, GY + 26, '心在跳', { s: 24, c: '#f0b4a0' }), lLung = lab(svg, 720, GY + 26, '肺在呼吸', { s: 24, c: COOL }), lWork = lab(svg, 500, 50, '什么都不用他操心，全都在运作', { s: 26, c: GOLD });
    tl.to([hand, ring], { opacity: 1, duration: .8 }, t0 - .4); tl.to(hand, { rotation: -4, transformOrigin: '50% 90%', duration: 1.2, yoyo: true, repeat: 5, ease: 'sine.inOut' }, t0);
    tl.to(nails, { opacity: 1, duration: .6 }, tNail); SHOW(tl, lNail, tNail + .1); sparkle(tl, svg, 290, 150, tNail + .4, { r: 30 });
    b.show(tl, tHeart - .8, .6); fadeOut(tl, lNail, tHeart - .3, .3); tl.to(hrt, { opacity: 1, duration: .3 }, tHeart);
    tl.to(hrt, { scale: 1.3, transformOrigin: '50% 50%', duration: .16, yoyo: true, repeat: 2 * Math.round((tWork + 4 - tHeart) / .8) - 1, repeatDelay: .24 }, tHeart + .2); SHOW(tl, lHeart, tHeart + .1);
    fadeOut(tl, lHeart, tLung - .2, .2); tl.to(lungs, { opacity: 1, duration: .4 }, tLung); tl.to(lungs, { scaleX: 1.15, scaleY: 1.1, transformOrigin: '50% 50%', duration: 1.1, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tLung + .2); SHOW(tl, lLung, tLung + .1);
    SHOW(tl, lWork, tWork); b.face(tl, tWork + .4, 'content');
  };

  // ── 琴是师傅做的，锈不是：一把好琴（金色）→ 琴弦上冒出锈斑 → “琴：师傅做的 ✓”“锈：不是 ✗”
  A.rust = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const t0 = AT(s.at), tRust = OPT(AT, s, 'rust', t0 + 1.4);
    ground(svg, 90, 910, GY, { a: .36 });
    const mas = person(svg, { x: 250, y: GY, h: 236, beard: true, hair: true, op: 0 }); mas.face(tl, 0, 'smile', .01);
    const stand = stroke(svg, `M540,${GY - 112} L540,${GY - 6} M508,${GY - 2} L540,${GY - 30} L572,${GY - 2}`, { c: '#bfae92', w: 2.6 }); hide(stand);
    const shine = glow(svg, 540, GY - 220, 150, { a: .5 });
    const vg = mk('g', { opacity: 0 }, svg), vm = mover(vg, 540, GY - 200, -6), V = violin(vg, 1.45);
    // 锈：先是弦上几个小点，再在琴身上一块一块地长开
    const rs = [[-1, -124, 4], [2, -80, 4.6], [-2, -34, 5], [1, 16, 4.4], [-3, -150, 3.6], [3, 40, 4.8], [-28, 52, 12], [34, -50, 10], [-38, -70, 9], [24, 72, 13], [-14, 80, 8.5], [40, 20, 7]];
    const rust = rs.map(([x, y, r], i) => { const c = mk('circle', { cx: x, cy: y, r, fill: i < 6 ? '#c0703a' : 'rgba(160,84,40,.78)' }, vg); gsap.set(c, { opacity: 0, scale: .2, transformOrigin: '50% 50%' }); return c; });
    const lV = lab(svg, 250, 74, '琴：师傅做的', { s: 28, c: GOLD }), okV = OK(svg, 250, 116, 40);
    const lR = lab(svg, 800, 74, '锈：不是', { s: 28, c: BADL }), xR = X(svg, 800, 116, 40);
    mas.show(tl, t0 - .4, .6); mas.breathe(tl, t0, tRust + 5); tl.to(stand, { opacity: 1, duration: .5 }, t0 - .3); tl.to(vg, { opacity: 1, duration: .7 }, t0 - .2);
    mas.pose(tl, t0, { ...POSE.stand(mas), a1: 62, e1: 30, lean: 6, head: 8 }, .5); mas.face(tl, t0 + .4, 'happy');
    const tQin = OPT(AT, s, 'qin', t0 + .1); tl.to(shine, { opacity: 1, duration: .6 }, tQin); sparkle(tl, svg, 560, GY - 330, tQin + .4, { r: 36 }); SHOW(tl, lV, tQin); POPT(tl, okV, tQin + .4);
    tl.to(shine, { opacity: .25, duration: .6 }, tRust - .3);
    rust.forEach((c, i) => tl.to(c, { opacity: .92, scale: 1, duration: .5, ease: 'power2.out' }, tRust - .1 + i * .12));
    SHOW(tl, lR, tRust + .1); POPT(tl, xR, tRust + .5); mas.face(tl, tRust + .3, 'sad');
  };

  // ── 全然败坏：一个人的轮廓（金色，神造的）→ 暗色一点一点渗进头、心、手、脚：罪碰到了每一部分 ✓ → 可是轮廓还亮着：不是一文不值 ✗
  A.depravity = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tMis = OPT(AT, s, 'mis', t0 + 2), tEvery = OPT(AT, s, 'every', tMis + 2.4), tNot = OPT(AT, s, 'not', tEvery + 2.6);
    ground(svg, 220, 780, GY, { a: .36 });
    const aura = glow(svg, 500, GY - 150, 130, { a: .3 });
    const p = person(svg, { x: 500, y: GY, h: 300, op: 0, c: '#f2e3c2' }); p.face(tl, 0, 'neutral', .01); p.pose(tl, 0, 'open', .01);
    // 罪：一团一团暗红的污渍，渗到头、心、两只手、两只脚（盖在线上，线还看得见）
    const spotsXY = [[500, GY - 270, 34], [500, GY - 186, 38], [398, GY - 236, 30], [602, GY - 236, 30], [474, GY - 18, 28], [526, GY - 18, 28]];
    const spots = spotsXY.map(([x, y, r]) => glow(svg, x, y, r, { a: .85, c0: '#8a4640', c1: '#5a3034' }));
    const parts = [['头', 500, GY - 318], ['心', 556, GY - 186], ['手', 352, GY - 236], ['手', 648, GY - 236], ['脚', 420, GY - 18], ['脚', 580, GY - 18]].map(([t, x, y]) => lab(svg, x, y + 8, t, { s: 22, c: '#e0a08c' }));
    const lMis = lab(svg, 480, 52, '误会：人一点好都没有', { s: 24, c: COOL }), xM = X(svg, 650, 44, 34);
    const lEvery = lab(svg, 500, GY + 34, '罪碰到了人的每一部分', { s: 26, c: BADL }), okE = OK(svg, 694, GY + 28, 36);
    const lNot = lab(svg, 500, 52, '神造的，没有变得一文不值', { s: 26, c: GOLD });
    p.show(tl, t0 - .3, .8); tl.to(aura, { opacity: 1, duration: 1.2 }, t0); p.breathe(tl, t0, tNot + 6);
    SHOW(tl, lMis, tMis); POPT(tl, xM, tMis + .8);
    spots.forEach((g, i) => { tl.to(g, { opacity: 1, duration: .7 }, tEvery + i * .3); SHOW(tl, parts[i], tEvery + i * .3 + .1); });
    SHOW(tl, lEvery, tEvery + .1); POPT(tl, okE, tEvery + 2); p.face(tl, tEvery + .4, 'sad'); tl.to(aura, { opacity: .45, duration: 1 }, tEvery + .4);
    fadeOut(tl, [lMis, xM], tNot - .3, .3); parts.forEach(l => fadeOut(tl, l, tNot - .3, .3)); SHOW(tl, lNot, tNot); tl.to(aura, { opacity: 1, duration: 1.2 }, tNot + .2); sparkle(tl, svg, 500, GY - 150, tNot + .6, { r: 60 });
  };

  // ── 同一个婴儿身上：金光（神美好的作品）+ 胸口一小团暗（罪）→ 我们要同时看见这两样（两只眼睛一样的两个圈，分别圈住光和暗）
  A.both = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 390;
    const t0 = AT(s.at), tSin = OPT(AT, s, 'sin', t0 + 1.6), tBoth = OPT(AT, s, 'both', tSin + 1.6);
    const aura = glow(svg, 520, 256, 190, { a: .5 });
    const BR = 48, b = baby(svg, { x: 500, y: 190, r: BR, rot: 70, face: 'sleep', op: 0 });
    const inner = mk('g', { transform: 'translate(500,190) rotate(70)' }, svg), dk = glow(inner, BR * 1.75, BR * .05, 30, { a: .92, c0: '#8a4640', c1: '#5a3034' });
    const lWork = lab(svg, 200, 184, '神美好的作品', { s: 26, c: GOLD }), lkW = stroke(svg, 'M292,176 Q376,166 444,186', { c: GOLD, w: 1.8, op: .8 }); hide(lkW);
    const lSin = lab(svg, 800, 318, '也有罪', { s: 26, c: BADL }), lkS = stroke(svg, 'M752,310 Q650,314 560,276', { c: BAD, w: 1.8, op: .8 }); hide(lkS);
    const ringA = mk('circle', { cx: 520, cy: 262, r: 128, fill: 'none', stroke: GOLD, 'stroke-width': 2.2, 'stroke-dasharray': '7 7', opacity: 0 }, svg);
    const ringB = mk('circle', { cx: 526, cy: 270, r: 40, fill: 'none', stroke: BAD, 'stroke-width': 2.2, 'stroke-dasharray': '6 6', opacity: 0 }, svg);
    const lBoth = lab(svg, 500, GY + 44, '两样，都要看见', { s: 26, c: WARM });
    tl.to(aura, { opacity: 1, duration: 1.2 }, t0 - .4); b.show(tl, t0 - .3, .8); const tWork = OPT(AT, s, 'work', t0 + .2); SHOW(tl, lWork, tWork); tl.to(lkW, { opacity: 1, duration: .5 }, tWork + .2);
    tl.to(dk, { opacity: 1, duration: 1 }, tSin); SHOW(tl, lSin, tSin + .1); tl.to(lkS, { opacity: 1, duration: .5 }, tSin + .3);
    tl.to(ringA, { opacity: 1, duration: .5 }, tBoth); tl.to(ringB, { opacity: 1, duration: .5 }, tBoth + .3); SHOW(tl, lBoth, tBoth + .2);
    tl.to([ringA, ringB], { rotation: 30, transformOrigin: '50% 50%', duration: 6, ease: 'none' }, tBoth);
  };

  // ── “称谢”和“忏悔”是同一个词：中间一张卡 confiteri → 一分为二：左边“承认自己的罪”（暗红）、右边“称颂神”（金）→ 上面合成书名《忏悔录》
  A.confess = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 450), GY = 430;
    const t0 = AT(s.at), tTwo = OPT(AT, s, 'two', t0 + 2.4), tSin = OPT(AT, s, 'sin', tTwo + 1.2), tPraise = OPT(AT, s, 'praise', tSin + 1.2);
    const card = (x, y, w, t, c, fill, sz = 26) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: x - w / 2, y: y - 40, width: w, height: 80, rx: 12, fill, stroke: c, 'stroke-width': 2.2 }, g); label(g, x, y + sz * .36, t, { s: sz, c }); g._o = `${x} ${y}`; return g; };
    const cW = card(500, 122, 300, 'confiteri', LIGHT, 'rgba(40,34,26,.85)', 30), cZh = lab(svg, 500, 200, '“称谢”＝“忏悔”', { s: 24, c: WARM });
    const book = lab(svg, 500, 50, '《忏悔录》：两层意思', { s: 28, c: GOLD });
    const cA = card(330, 316, 240, '承认自己的罪', BADL, 'rgba(50,30,30,.85)'), cB = card(670, 316, 240, '称颂神', GOLD, 'rgba(40,34,20,.85)');
    const l1 = pen(svg, 'M444,164 Q392,226 350,274', { c: BAD, w: 2.4, go: .2 }), l2 = pen(svg, 'M556,164 Q608,226 650,274', { c: GOLD, w: 2.4, go: .3 }); hide(l1, l2);
    // 左边一个人跪着低头认罪；右边一个人举起手称颂（上面一团光：神）
    const pa = person(svg, { x: 112, y: GY, h: 170, op: 0 }), pb = person(svg, { x: 888, y: GY, h: 176, op: 0, f: -1, hair: true }); pa.face(tl, 0, 'sad', .01); pb.face(tl, 0, 'content', .01);
    const lightG = glow(svg, 820, 120, 90, { a: .55, rays: 8, ray: .16 });
    POP(tl, cW, t0); SHOW(tl, cZh, t0 + .8);
    fadeOut(tl, cZh, tTwo - .3, .3); SHOW(tl, book, tTwo);
    drawOn(tl, l1, tSin - .2, .5); POP(tl, cA, tSin); pa.show(tl, tSin - .1, .6); pa.pose(tl, tSin - .1, 'kneelPray', .01); pa.breathe(tl, tSin, tPraise + 6);
    drawOn(tl, l2, tPraise - .2, .5); POP(tl, cB, tPraise); pb.show(tl, tPraise - .1, .6); tl.to(lightG, { opacity: 1, duration: .8 }, tPraise); pb.pose(tl, tPraise + .2, 'reachUp', .6); pb.face(tl, tPraise + .4, 'happy'); pb.breathe(tl, tPraise, tPraise + 8);
  };

  // ── 人造不出婴儿：人能造飞机 ✓、能造电脑 ✓ → 可是从无到有造一个婴儿 ✗ → 就算神只造了一个婴儿，也已经是人做不到的事了（婴儿亮起来）
  A.cantmake = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const t0 = AT(s.at), tPc = OPT(AT, s, 'pc', t0 + 1), tBaby = OPT(AT, s, 'baby', tPc + 1.6), tGod = OPT(AT, s, 'god', tBaby + 3);
    ground(svg, 120, 880, GY, { a: .36 });
    const man = person(svg, { x: 180, y: GY, h: 240, op: 0, hair: true }); man.face(tl, 0, 'smile', .01);
    const plane = stroke(svg, 'M330,170 L470,170 M380,170 L350,120 M380,170 L350,220 M455,170 L440,145 M455,170 L440,195 M470,170 Q484,170 478,164', { c: '#c9d6ea', w: 3 }); hide(plane);
    const pc = mk('g', { opacity: 0 }, svg); mk('rect', { x: 560, y: 120, width: 110, height: 74, rx: 6, fill: 'rgba(200,220,240,.08)', stroke: '#c9d6ea', 'stroke-width': 2.6 }, pc); mk('path', { d: 'M600,194 L590,214 L640,214 L630,194', fill: 'none', stroke: '#c9d6ea', 'stroke-width': 2.4 }, pc);
    const ok1 = OK(svg, 400, 250, 36), ok2 = OK(svg, 615, 250, 36);
    const b = baby(svg, { x: 790, y: 300, r: 26, rot: 70, face: 'sleep', op: 0, c: '#8f8a84' }); const xB = X(svg, 790, 210, 40), lNone = lab(svg, 790, GY + 30, '从无到有，造一个婴儿', { s: 22, c: COOL });
    const aura = glow(svg, 790, 296, 90, { a: .6 }); const lGod = lab(svg, 500, 60, '就算神只造了一个婴儿，也已经是人做不到的事了', { s: 24, c: GOLD });
    man.show(tl, t0 - .3, .7); man.breathe(tl, t0, tGod + 6); man.pose(tl, t0, 'point', .4); tl.to(plane, { opacity: 1, duration: .6 }, t0 + .1); POPT(tl, ok1, t0 + .5);
    tl.to(pc, { opacity: 1, duration: .6 }, tPc); POPT(tl, ok2, tPc + .4);
    b.show(tl, tBaby - .2, .8); SHOW(tl, lNone, OPT(AT, s, 'none', tBaby + .2)); POPT(tl, xB, tBaby + 1.2); man.pose(tl, tBaby + 1, 'shrug', .5); man.face(tl, tBaby + 1, 'worry');
    tl.to(aura, { opacity: 1, duration: 1.2 }, tGod); SHOW(tl, lGod, tGod + .1); b.face(tl, tGod + .4, 'content');
  };

  // ── 都有神定的法则：一个小人从婴儿一节一节长大（身高刻度往上走）；旁边一条心跳线一下一下地跳 → 都有神定的法则（上面一道金线把它们连起来）
  A.laws = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const t0 = AT(s.at), tHeart = OPT(AT, s, 'heart', t0 + 1), tBone = OPT(AT, s, 'bone', tHeart + 1), tLaw = OPT(AT, s, 'law', tBone + 1.2);
    ground(svg, 50, 950, GY, { a: .32 });
    // 三格并排：怎么长（一个人从婴儿长到大人）｜心怎么跳（一颗心一下一下跳）｜骨头怎么长（一根骨头慢慢变长）
    const ppl = [[96, 46, 1], [156, 86, 1], [226, 132, 1], [306, 186, 0]].map(([x, h, k], i) => { const p = person(svg, { x, y: GY, h, op: 0, ...(k ? { kind: 'child' } : {}), hair: i % 2 === 0 }); p.face(tl, 0, 'smile', .01); return p; });
    const hrt = heartG(svg, 520, 236, 30, { fill: 'rgba(224,120,100,.42)', c: '#e07a64', w: 2.6 });
    const ecg = pen(svg, 'M430,334 L478,334 L492,312 L506,356 L520,292 L534,346 L546,334 L610,334', { c: '#e07a64', w: 2.2, go: .3 }); hide(ecg);
    const bone = mk('g', { opacity: 0 }, svg), BC = '#e9dfca';
    mk('rect', { x: 716, y: 262, width: 148, height: 18, rx: 6, fill: BC }, bone); [[716, 260], [716, 284], [864, 260], [864, 284]].forEach(([x, y]) => mk('circle', { cx: x, cy: y, r: 14, fill: BC }, bone));
    gsap.set(bone, { scaleX: .55, transformOrigin: '50% 50%' });
    const ruler = pen(svg, 'M700,330 L880,330 M700,322 L700,338 M880,322 L880,338', { c: '#cdbfa3', w: 1.8, go: .3 }); hide(ruler);
    const lHow = lab(svg, 200, GY + 32, '怎么长', { s: 24, c: WARM }), lHeart = lab(svg, 520, GY + 32, '心怎么跳', { s: 24, c: '#f0b4a0' }), lBone = lab(svg, 790, GY + 32, '骨头怎么长', { s: 24, c: WARM });
    const brace = pen(svg, 'M60,128 Q60,104 84,104 L916,104 Q940,104 940,128', { c: GOLD, w: 2, go: .3 }); hide(brace);
    const lLaw = lab(svg, 500, 70, '都有神定的法则', { s: 30, c: GOLD });
    ppl.forEach((p, i) => p.show(tl, t0 - .3 + i * .3, .5)); SHOW(tl, lHow, t0 + .1); ppl.forEach((p, i) => p.breathe(tl, t0 + i * .3, tLaw + 6));
    tl.to(hrt, { opacity: 1, duration: .4 }, tHeart - .2); SHOW(tl, lHeart, tHeart + .1); drawOn(tl, ecg, tHeart, 1);
    tl.to(hrt, { scale: 1.16, transformOrigin: '50% 50%', duration: .16, yoyo: true, repeat: 23, repeatDelay: .22 }, tHeart);
    tl.to(bone, { opacity: 1, duration: .4 }, tBone - .2); SHOW(tl, lBone, tBone + .1); tl.to(bone, { scaleX: 1, duration: 1.6, ease: 'sine.inOut' }, tBone + .1); drawOn(tl, ruler, tBone + .3, 1.2);
    drawOn(tl, brace, tLaw - .2, 1); SHOW(tl, lLaw, tLaw); sparkle(tl, svg, 500, 40, tLaw + .6, { r: 36 });
  };

  // ── 遗忘于幽隐之中：一条人生的路，从左到右亮着（童年、少年、成年）→ 最左边两段（母腹里、婴儿期）慢慢沉下去、变暗，想不起来
  // → 上面一道光照下来，照在那两段上：我们记不得的，神都记得
  A.forgotten = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), RY = 300;
    const t0 = AT(s.at), tSink = OPT(AT, s, 'sink', t0 + 1.6), tGod = OPT(AT, s, 'god', tSink + 3);
    const seg = (x0, x1, t, c) => { const g = mk('g', { opacity: 0 }, svg); mk('path', { d: `M${x0},${RY} L${x1},${RY}`, stroke: c, 'stroke-width': 10, 'stroke-linecap': 'round' }, g); g._l = label(g, (x0 + x1) / 2, RY + 46, t, { s: 22, c: '#cdbfa3' }); return g; };
    const S = [seg(130, 250, '母腹里', '#8f8a84'), seg(270, 390, '婴儿期', '#a8a29a'), seg(410, 560, '童年', '#d8c88a'), seg(580, 730, '少年', '#e0c890'), seg(750, 880, '现在', '#f2e3c2')];
    // 每一段上面站着那时候的自己：母腹里蜷着的胎儿、襁褓里的婴儿、小孩、少年、现在的大人（跟着那一段一起沉下去、一起被照亮）
    const womb = mk('ellipse', { cx: 190, cy: RY - 44, rx: 34, ry: 28, fill: 'rgba(224,150,140,.12)', stroke: '#c9a090', 'stroke-width': 1.6 }, S[0]);
    baby(S[0], { x: 182, y: RY - 52, r: 11, rot: 120, face: 'sleep' }); baby(S[1], { x: 316, y: RY - 50, r: 14, rot: 70, face: 'content' });
    [[S[2], 485, 84, { kind: 'child' }], [S[3], 655, 112, { hair: true }], [S[4], 815, 132, {}]].forEach(([g, x, h, o]) => { const p = person(g, { x, y: RY - 8, h, ...o }); p.face(tl, 0, 'smile', .01); });
    const sm = [mover(S[0]), mover(S[1])];
    const dark = glow(svg, 260, RY + 60, 170, { a: .9, c0: '#0c0a0e', c1: '#1c1820' });
    const light = glow(svg, 260, 60, 110, { rays: 9, a: .7, ray: .2 }), beam = mk('path', { d: `M230,70 L150,${RY + 90} L380,${RY + 90} L290,70 Z`, fill: 'rgba(255,236,190,.12)', opacity: 0 }, svg);
    const lSink = lab(svg, 260, 120, '沉到了黑暗里，想不起来了', { s: 24, c: COOL }), lGod = lab(svg, 600, 104, '我们记不得的，神都记得', { s: 26, c: GOLD });
    S.forEach((g, i) => tl.to(g, { opacity: 1, duration: .5 }, t0 - .4 + i * .2));
    gsap.set([S[0]._l, S[1]._l], { opacity: 0 }); SHOW(tl, S[1]._l, OPT(AT, s, 'inf', t0 + 1.5)); SHOW(tl, S[0]._l, OPT(AT, s, 'womb', t0 + 3));   // 婴儿期、母腹里：说到才出字
    tl.to(dark, { opacity: 1, duration: 1.6 }, tSink); sm.forEach((m, i) => m.to(tl, tSink + i * .2, 1.6, { y: 60 }, 'sine.inOut')); tl.to(S.slice(0, 2), { opacity: .35, duration: 1.6 }, tSink); SHOW(tl, lSink, tSink + .2);
    fadeOut(tl, lSink, tGod - .3, .3); tl.to(light, { opacity: 1, duration: 1.2 }, tGod); tl.to(beam, { opacity: 1, duration: 1.4 }, tGod + .3); tl.to(S.slice(0, 2), { opacity: 1, duration: 1.2 }, tGod + .6); tl.to(dark, { opacity: .3, duration: 1.2 }, tGod + .6); SHOW(tl, lGod, tGod + .2);
  };

  // ── 拿单来责备大卫：拿单指着他（“你就是那人！”）→ 大卫跪下 → 三个借口一个一个冒出来、一个一个被划掉
  // → 他往下挖（土里一层一层）→ 挖到根上：我从母腹里就有罪
  A.nathan = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 470), GY = 300;
    const t0 = AT(s.at), tE1 = OPT(AT, s, 'e1', t0 + 2.4), tE2 = OPT(AT, s, 'e2', tE1 + 1.4), tE3 = OPT(AT, s, 'e3', tE2 + 1.4), tDig = OPT(AT, s, 'dig', tE3 + 2), tRoot = OPT(AT, s, 'root', tDig + 2.4);
    const soil = mk('path', { d: `M120,${GY} L880,${GY} L880,460 L120,460 Z`, fill: 'rgba(106,80,64,.2)', opacity: 0 }, svg); ground(svg, 100, 900, GY, { a: .42, c: '#bfa07a' });
    const layers = [GY + 44, GY + 88, GY + 132].map(y => stroke(svg, `M140,${y} Q500,${y + 8} 860,${y}`, { c: 'rgba(191,160,122,.35)', w: 1.6 })); hide(...layers);
    const na = person(svg, { x: 250, y: GY, h: 200, op: 0, beard: true }); na.face(tl, 0, 'frown', .01);
    const da = person(svg, { x: 470, y: GY, h: 206, op: 0, f: -1, beard: true }); da.face(tl, 0, 'wow', .01);
    const nD = lab(svg, 470, GY + 30, '大卫', { s: 22, c: '#cdbfa3' }), nN = lab(svg, 250, GY + 30, '先知拿单', { s: 22, c: '#cdbfa3' });
    const ex = [['我一时糊涂', 650, 70], ['是她太美了', 720, 140], ['是环境的问题', 650, 210]].map(([t, x, y]) => { const g = bubble(svg, x, y, 190, 52, 520, 150, { t, s: 22, kind: 'think', c: '#b5aa96' }); const xx = X(svg, x + 96, y - 6, 34); return [g, xx]; });
    const shaft = mk('path', { d: `M470,${GY} L470,${GY + 6}`, stroke: '#cdbfa3', 'stroke-width': 3, 'stroke-dasharray': '6 6', opacity: 0 }, svg);
    const root = glow(svg, 470, GY + 112, 46, { a: .8, c0: '#9a4a40', c1: '#6a3434' });
    const rootL = pen(svg, `M470,${GY + 96} Q462,${GY + 108} 446,${GY + 114} Q434,${GY + 118} 428,${GY + 130} M470,${GY + 96} Q480,${GY + 110} 496,${GY + 116} Q508,${GY + 122} 512,${GY + 134} M470,${GY + 98} Q468,${GY + 118} 462,${GY + 136} M446,${GY + 114} Q440,${GY + 104} 430,${GY + 104} M496,${GY + 116} Q504,${GY + 106} 516,${GY + 108}`, { c: '#e0a08c', w: 2.4, go: .2 }); hide(rootL);
    const lRoot = lab(svg, 470, GY + 166, '我从母腹里就有罪', { s: 26, c: BADL }), lNot = lab(svg, 260, 60, '大卫没有说……', { s: 24, c: COOL }), lDig = lab(svg, 700, GY + 64, '一直往下挖，挖到了根上', { s: 22, c: WARM });
    tl.to(soil, { opacity: 1, duration: .6 }, t0 - .4); na.show(tl, t0 - .3, .7); da.show(tl, t0 - .2, .7); na.breathe(tl, t0, tRoot + 6);
    SHOW(tl, nD, OPT(AT, s, 'da', t0 + .2)); SHOW(tl, nN, OPT(AT, s, 'na', t0 + 1.6)); fadeOut(tl, [nD, nN], OPT(AT, s, 'dig', t0 + 9) - .5, .4);
    na.pose(tl, t0 + .2, 'point', .4); na.talk(tl, t0 + .4, 1.4, 'talkf', 'frown'); da.pose(tl, t0 + 1, 'kneel', .8); da.face(tl, t0 + 1.2, 'sad');
    SHOW(tl, lNot, tE1 - .2);
    const tFade = Math.max(tDig - .2, tE3 + 1.2);   // 第三个借口说完、划掉以后，三个一起淡出
    [tE1, tE2, tE3].forEach((tt, i) => { POP(tl, ex[i][0], tt); POPT(tl, ex[i][1], tt + .55); if (tt + .9 < tFade - .1) tl.to(ex[i][0], { opacity: .4, duration: .3 }, tt + .9); });
    fadeOut(tl, [lNot, ...ex.map(e => e[0]), ...ex.map(e => e[1])], tFade, .4); na.pose(tl, tDig - .3, 'stand', .5); na.face(tl, tDig, 'sad');
    tl.to(layers, { opacity: 1, duration: .6 }, tDig - .2); tl.to(shaft, { opacity: 1, duration: .3 }, tDig); tl.to(shaft, { attr: { d: `M470,${GY} L470,${GY + 96}` }, duration: 1.8, ease: 'power1.inOut' }, tDig + .1); SHOW(tl, lDig, tDig + .2);
    drawOn(tl, rootL, tRoot - .5, .8); tl.to(root, { opacity: 1, duration: .8 }, tRoot - .2); SHOW(tl, lRoot, tRoot); da.face(tl, tRoot + .3, 'cry'); da.tears(tl, tRoot + .5, 2.5);
  };

  // ── 两条路：往左是回到童年的纯洁（一间小房子）——路口横着一根栏杆 ✗ 回不去 → 往右是恩典：一条路往上通到光里，一个人走上去
  A.tworoads = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tBack = OPT(AT, s, 'back', t0 + 1.4), tNo = OPT(AT, s, 'no', tBack + 3), tGrace = OPT(AT, s, 'grace', tNo + 2.4);
    const roadL = stroke(svg, `M500,${GY} Q360,${GY - 60} 200,${GY - 110}`, { c: '#8f8270', w: 3 }), roadR = stroke(svg, `M500,${GY} Q640,${GY - 120} 760,${GY - 260}`, { c: '#cdbfa3', w: 3 }); hide(roadL, roadR);
    const hut = mk('g', { opacity: 0 }, svg); mk('path', { d: `M140,${GY - 100} L140,${GY - 170} L190,${GY - 210} L240,${GY - 170} L240,${GY - 100} Z`, fill: 'rgba(246,239,224,.06)', stroke: '#cdbfa3', 'stroke-width': 2.2 }, hut);
    const lHut = lab(svg, 190, GY - 228, '回到童年的纯洁', { s: 22, c: COOL });
    // 路上横着一道栏杆（两根桩子 + 一根红白相间的横杆）
    const bar = mk('g', { opacity: 0 }, svg); stroke(bar, `M322,${GY - 62} L321,${GY - 112} M358,${GY - 64} L359,${GY - 114}`, { c: '#cdbfa3', w: 3.4 });
    mk('path', { d: `M306,${GY - 100} L374,${GY - 104}`, stroke: '#f2e3c2', 'stroke-width': 9, 'stroke-linecap': 'round' }, bar); mk('path', { d: `M306,${GY - 100} L374,${GY - 104}`, stroke: '#d0604c', 'stroke-width': 9, 'stroke-dasharray': '10 10' }, bar);
    const xB = X(svg, 340, GY - 150, 40);
    const lNo = lab(svg, 260, 60, '回不去：那颗心本来就不单纯', { s: 24, c: BADL });
    const light = glow(svg, 790, 110, 110, { rays: 9, a: .7, ray: .2 }); const lGrace = lab(svg, 700, GY - 20, '恩典', { s: 30, c: GOLD });
    const p = person(svg, { x: 500, y: GY, h: 150, op: 0, hair: true }); p.face(tl, 0, 'neutral', .01);
    tl.to([roadL, roadR], { opacity: 1, duration: .6 }, t0 - .4); p.show(tl, t0 - .3, .6); p.breathe(tl, t0, tGrace + 6);
    tl.to(hut, { opacity: 1, duration: .6 }, tBack - .2); SHOW(tl, lHut, tBack); p.turn(tl, tBack + .2, -1); p.walk(tl, tBack + .4, 420, 1, { stride: 30 }); p.to(tl, tBack + .4, 1, { y: GY - 22 }, 'none');
    tl.to(bar, { opacity: 1, duration: .4 }, tNo - .2); POPT(tl, xB, tNo); SHOW(tl, lNo, OPT(AT, s, 'heart', tNo + .1)); p.face(tl, tNo + .3, 'sad');
    fadeOut(tl, lNo, tGrace - .3, .3); tl.to(light, { opacity: 1, duration: 1.2 }, tGrace); SHOW(tl, lGrace, OPT(AT, s, 'gw', tGrace + .2)); p.turn(tl, tGrace + .3, 1); p.face(tl, tGrace + .5, 'smile');
    [[500, GY, .6], [600, GY - 90, 1], [680, GY - 171, 1]].reduce((t, [x, y, d]) => { p.walk(tl, t, x, d, { stride: 30 }); p.to(tl, t, d, { y }, 'none'); return t + d; }, tGrace + .8);   // 顺着路走下来，再顺着右边那条路走上去
  };

  // ── 盼望建立在神的恩典和应许上：一位母亲跪着，怀里抱着一块空空的小毯子 → 上面一道很柔的光，光里一卷展开的应许（“这应许是给你们和你们的儿女”）
  // → 一盏小小的灯从她手边慢慢升进光里（大卫：我必往他那里去）
  A.promise = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const t0 = AT(s.at), tDavid = OPT(AT, s, 'david', t0 + 3), tGrace = OPT(AT, s, 'grace', tDavid + 4), tPromise = OPT(AT, s, 'promise', tGrace + 3);
    ground(svg, 200, 800, GY, { a: .36 });
    // 跪着的是大卫（孩子死了以后）：怀里一块空空的小毯子
    const mom = person(svg, { x: 400, y: GY, h: 240, op: 0, beard: true, hair: true }); mom.pose(tl, 0, 'kneel', .01, { a1: 34, e1: 80, a2: 40, e2: 70, head: 24 }); mom.face(tl, 0, 'sad', .01);
    const nm = lab(svg, 400, GY + 40, '大卫', { s: 22, c: '#cdbfa3' });
    const blanket = mk('path', { d: 'M-22,-8 Q0,-22 22,-8 Q14,10 -18,8 Z', fill: 'rgba(240,214,192,.22)', stroke: '#e8cdb8', 'stroke-width': 1.8, opacity: 0 }, mom.root); mom.hold(blanket, 1, 4, -4);
    const light = glow(svg, 620, 80, 130, { a: .6 });
    const lamp = mk('g', { opacity: 0 }, svg), lm = mover(lamp, 470, GY - 120); glow(lamp, 0, 0, 22, { a: .9, op: 1 }); mk('circle', { cx: 0, cy: 0, r: 5, fill: '#fff4d8' }, lamp);
    const lDavid = lab(svg, 560, GY + 40, '“我必往他那里去，他却不能回我这里来”', { s: 22, c: WARM });
    // 光里展开一卷应许
    const scroll = mk('g', { opacity: 0 }, svg); mk('rect', { x: 566, y: 58, width: 108, height: 62, rx: 3, fill: 'rgba(246,236,210,.9)', stroke: '#cdb68a', 'stroke-width': 1.6 }, scroll);
    [[562, 54, 66], [678, 54, 66]].forEach(([x, y, h]) => mk('rect', { x: x - 5, y, width: 10, height: h + 6, rx: 5, fill: '#d9c08a', stroke: '#b89a64', 'stroke-width': 1.2 }, scroll));
    [72, 84, 96, 108].forEach((y, i) => mk('path', { d: `M580,${y} L${660 - (i % 2) * 18},${y}`, stroke: '#a08c6a', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, scroll));
    const lGrace = lab(svg, 640, 220, '不是建立在孩子的纯洁上', { s: 22, c: COOL }), lGrace2 = lab(svg, 640, 260, '是建立在神的恩典和应许上', { s: 24, c: GOLD });
    const lPro = lab(svg, 560, GY + 40, '“这应许是给你们和你们的儿女”', { s: 24, c: GOLD });
    mom.show(tl, t0 - .3, .9); SHOW(tl, nm, t0 + .2); fadeOut(tl, nm, tDavid - .3, .3); tl.to(blanket, { opacity: 1, duration: .6 }, t0 - .2); mom.breathe(tl, t0, tPromise + 6); tl.to(light, { opacity: .8, duration: 1.6 }, t0 + .4);
    SHOW(tl, lDavid, tDavid); tl.to(lamp, { opacity: 1, duration: .8 }, tDavid + .3); lm.to(tl, tDavid + .6, 4, { x: 612, y: 96 }, 'sine.inOut'); tl.to(lamp, { opacity: 0, duration: 1.2 }, tDavid + 4.4); tl.to(light, { opacity: 1, duration: .6, yoyo: true, repeat: 1 }, tDavid + 4.4);   // 灯升进光里，融进去
    fadeOut(tl, lDavid, tGrace - .3, .3); SHOW(tl, lGrace, tGrace); SHOW(tl, lGrace2, tGrace + 1.2); mom.to(tl, tGrace + .4, 1.2, { head: -10 }); mom.face(tl, tGrace + .6, 'content');
    SHOW(tl, lPro, tPromise); tl.to(light, { opacity: 1, duration: 1 }, tPromise); tl.fromTo(scroll, { opacity: 0, scaleX: .2, transformOrigin: '50% 50%' }, { opacity: 1, scaleX: 1, duration: .9, ease: 'power2.out', immediateRender: false }, tPromise + .2); sparkle(tl, svg, 620, 70, tPromise + .9, { r: 40 });
  };

  // ── 被过去拖住：夜里一盏灯，一个人坐着，一张一张地翻一箱旧纸，翻了又翻（问号冒出来），睡不着
  A.dragged = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const t0 = AT(s.at), tFlip = OPT(AT, s, 'flip', t0 + 1.6), tSleep = OPT(AT, s, 'nosleep', tFlip + 2.6);
    ground(svg, 200, 800, GY, { a: .36 });
    const moon = mk('g', { opacity: 0 }, svg); mk('rect', { x: 700, y: 50, width: 120, height: 100, rx: 4, fill: 'rgba(20,24,40,.6)', stroke: '#8f8270', 'stroke-width': 2 }, moon);   // 窗外的夜：一扇窗、一弯月亮、几颗星
    mk('path', { d: 'M760,72 A28,28 0 0 0 760,128 A34,34 0 0 1 760,72 Z', fill: 'rgba(240,226,180,.85)' }, moon); mk('path', { d: 'M760,50 L760,150 M700,100 L820,100', stroke: '#8f8270', 'stroke-width': 1.6, opacity: .7 }, moon);
    [[790, 70], [804, 124], [722, 132]].forEach(([x, y]) => mk('circle', { cx: x, cy: y, r: 1.8, fill: '#f6efe0' }, moon));
    const desk2 = table(svg, 300, 600, GY - 90, GY); hide(desk2);
    const lampG = mk('g', { opacity: 0 }, svg); mk('path', { d: `M318,${GY - 90} L350,${GY - 90}`, stroke: '#bfae92', 'stroke-width': 4, 'stroke-linecap': 'round' }, lampG);   // 一盏台灯：底座、灯杆、灯罩
    mk('path', { d: `M334,${GY - 92} L326,${GY - 150} L356,${GY - 178}`, stroke: '#bfae92', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, lampG);
    mk('path', { d: `M346,${GY - 190} L382,${GY - 168} L368,${GY - 150} Z`, fill: 'rgba(205,170,110,.5)', stroke: '#cdb68a', 'stroke-width': 2 }, lampG);
    const lamp = glow(svg, 372, GY - 150, 96, { a: .5 });
    const box = mk('g', { opacity: 0 }, svg); mk('path', { d: `M520,${GY - 90} L520,${GY - 150} L600,${GY - 150} L600,${GY - 90} Z`, fill: 'rgba(120,96,70,.4)', stroke: '#bfae92', 'stroke-width': 2.2 }, box);
    const p = person(svg, { x: 430, y: GY, h: 230, op: 0, hair: true }); p.pose(tl, 0, 'sit', .01, { fk: 1, hy: p.TH, l1: 90, k1: -90, l2: 84, k2: -86, a1: 70, e1: 40, head: 18 }); p.face(tl, 0, 'worry', .01);
    const chr = chair(svg, p, 430, GY, 1); hide(chr);
    const pages = [0, 1, 2, 3].map(i => { const g = mk('rect', { x: 540, y: GY - 150, width: 34, height: 44, rx: 2, fill: 'rgba(246,239,224,.75)', opacity: 0 }, svg); return [g, mover(g)]; });
    const qs = [QM(svg, 400, 120, 40), QM(svg, 460, 96, 34), QM(svg, 520, 120, 40)];
    const lFlip = lab(svg, 500, GY + 40, '一遍一遍地翻，想把每一件事都弄清楚', { s: 22, c: COOL }), lSleep = lab(svg, 500, GY + 40, '弄不清楚，就睡不着', { s: 24, c: COOL });
    tl.to([moon, lamp, lampG, desk2, box, chr], { opacity: 1, duration: .8 }, t0 - .4); p.show(tl, t0 - .3, .7); p.breathe(tl, t0, tSleep + 6);
    SHOW(tl, lFlip, tFlip); pages.forEach(([g, m], i) => { const tt = tFlip + .2 + i * .7; tl.set(g, { opacity: 1 }, tt); m.to(tl, tt, .6, { x: -120, y: -30 - i * 8, r: -20 }, 'power2.out'); tl.to(g, { opacity: 0, duration: .3 }, tt + .55); });
    qs.forEach((q, i) => POPT(tl, q, tFlip + .6 + i * .6));
    fadeOut(tl, lFlip, tSleep - .3, .3); SHOW(tl, lSleep, tSleep); p.face(tl, tSleep, 'tired'); p.to(tl, tSleep + .3, 1.4, { head: 30 });
  };

  // ── 交给神，往前走：一个人背着一个箱子（记不起来的过去）→ 把箱子举起来，放进光里（交给神）→ 转身，往前走
  A.handover = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const t0 = AT(s.at), tConf = OPT(AT, s, 'confess', t0 + 1), tGive = OPT(AT, s, 'give', tConf + 1.6), tGo = OPT(AT, s, 'go', tGive + 1.6);
    ground(svg, 120, 880, GY, { a: .36 });
    const light = glow(svg, 430, 76, 110, { rays: 9, a: .7, ray: .2 });   // 神：只画成光，在他右上方
    const p = person(svg, { x: 280, y: GY, h: 230, op: 0, hair: true }); p.face(tl, 0, 'tired', .01);
    const box = mk('g', {}, p.root); mk('path', { d: 'M-26,-24 L26,-24 L26,22 L-26,22 Z', fill: 'rgba(120,96,70,.6)', stroke: '#bfae92', 'stroke-width': 2.2 }, box); p.hold(box, 1, 0, -6);
    // 能认的罪：从箱子里拿出来的两张暗红的小纸，一张一张飘进光里
    const notes = [0, 1].map(i => { const g = mk('rect', { x: -12, y: -9, width: 24, height: 18, rx: 2, fill: 'rgba(150,80,70,.85)', stroke: '#e0a08c', 'stroke-width': 1.2, opacity: 0 }, svg); return [g, mover(g, 318, GY - 130)]; });
    const lConf = lab(svg, 300, GY + 34, '能认的罪，认', { s: 24, c: WARM }), lGive = lab(svg, 300, GY + 34, '记不起来的，交给神', { s: 24, c: GOLD }), lGo = lab(svg, 660, GY + 34, '然后往前走', { s: 26, c: GOLD });
    p.show(tl, t0 - .3, .7); p.pose(tl, 0, 'carry', .01); p.breathe(tl, t0, tGo + 6); tl.to(light, { opacity: .6, duration: 1 }, t0);
    SHOW(tl, lConf, tConf); p.pose(tl, tConf + .1, { ...POSE.carry(p), head: 20 }, .4); p.face(tl, tConf + .2, 'sad');
    notes.forEach(([g, m], i) => { const tt = tConf + .2 + i * .5; tl.set(g, { opacity: 1 }, tt); m.to(tl, tt, 1.1, { x: 420, y: 96, r: 30 }, 'sine.inOut'); tl.to(g, { opacity: 0, duration: .4 }, tt + .8); });
    fadeOut(tl, lConf, tGive - .3, .3); SHOW(tl, lGive, tGive); p.pose(tl, tGive, { ...POSE.reachUp(p), a1: 120, e1: 6, a2: 112, e2: 10, head: -20, lean: -6 }, 1); tl.to(light, { opacity: 1, duration: 1 }, tGive + .4);
    tl.to(box, { opacity: 0, duration: 1 }, tGive + 1.1); sparkle(tl, svg, 400, 110, tGive + 1.2, { r: 40 }); p.face(tl, tGive + 1.2, 'content');
    fadeOut(tl, lGive, tGo - .3, .3); p.pose(tl, tGo - .2, 'stand', .5); p.face(tl, tGo, 'smile'); p.walk(tl, tGo + .2, 720, 2.6, { stride: 48 }); SHOW(tl, lGo, tGo + .3);
  };

  // ── 东离西有多远：一个人站在中间，身上几团暗（认过的罪）→ 两头标着“东”“西”，越拉越远 → 那几团暗一路飘到天边，看不见了
  A.eastwest = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380;
    const t0 = AT(s.at), tFar = OPT(AT, s, 'far', t0 + 1.6), tMoved = OPT(AT, s, 'moved', tFar + 2.4);
    // 地平线先只有中间一段；“东离西有多远”：东、西两头往外拉，地平线跟着越拉越长
    const hz0 = stroke(svg, `M360,${GY} Q500,${GY + 2} 640,${GY}`, { c: '#8f8270', w: 2 }); hide(hz0);
    const hzL = pen(svg, `M360,${GY} L60,${GY - 1}`, { c: '#8f8270', w: 2, go: .2 }), hzR = pen(svg, `M640,${GY} L940,${GY - 1}`, { c: '#8f8270', w: 2, go: .2 }); hide(hzL, hzR);
    const sun = glow(svg, 900, GY - 30, 60, { a: .6 }), dusk = glow(svg, 100, GY - 30, 60, { a: .4, c0: '#e0a08c', c1: '#b0705c' });
    const lE = lab(svg, 900, GY + 34, '东', { s: 28, c: GOLD }), lW = lab(svg, 100, GY + 34, '西', { s: 28, c: '#e0b4a4' });
    gsap.set([sun, lE], { x: -250 }); gsap.set([dusk, lW], { x: 250 });
    const arL = pen(svg, `M440,${GY - 60} L150,${GY - 60} M168,${GY - 70} L150,${GY - 60} L168,${GY - 50}`, { c: '#cdbfa3', w: 1.8, go: .2 }), arR = pen(svg, `M560,${GY - 60} L850,${GY - 60} M832,${GY - 70} L850,${GY - 60} L832,${GY - 50}`, { c: '#cdbfa3', w: 1.8, go: .2 }); hide(arL, arR);
    const p = person(svg, { x: 500, y: GY, h: 220, op: 0, hair: true }); p.face(tl, 0, 'sad', .01);
    const blobs = [[486, GY - 156, 20], [520, GY - 118, 22], [494, GY - 84, 18]].map(([x, y, r]) => { const g = mk('g', { opacity: 0 }, svg); glow(g, x, y, r, { a: .85, c0: '#8a4640', c1: '#5a3034', op: 1 }); return [g, mover(g)]; });
    const lFar = lab(svg, 500, 60, '东离西有多远', { s: 28, c: WARM }), lMoved = lab(svg, 500, 60, '他叫我们的过犯离我们也有多远', { s: 26, c: GOLD });
    tl.to(hz0, { opacity: 1, duration: .6 }, t0 - .4); tl.to([sun, dusk], { opacity: 1, duration: 1 }, t0 - .2); SHOW(tl, lE, t0); SHOW(tl, lW, t0 + .2); p.show(tl, t0 - .2, .7); p.breathe(tl, t0, tMoved + 6);
    blobs.forEach(([g], i) => tl.to(g, { opacity: 1, duration: .5 }, t0 + .3 + i * .2));
    SHOW(tl, lFar, tFar); tl.to([lE, sun, lW, dusk], { x: 0, duration: 2.6, ease: 'sine.inOut' }, tFar + .4); drawOn(tl, hzL, tFar + .4, 2.6); drawOn(tl, hzR, tFar + .4, 2.6); drawOn(tl, arL, tFar + 1, 2); drawOn(tl, arR, tFar + 1, 2);
    fadeOut(tl, [lFar, arL, arR], tMoved - .3, .3); SHOW(tl, lMoved, tMoved);
    blobs.forEach(([g, m], i) => { m.to(tl, tMoved + .2 + i * .3, 2.4, { x: i % 2 ? 380 : -380, y: 120 + i * 10 }, 'power1.in'); tl.to(g, { opacity: 0, duration: .8 }, tMoved + 1.8 + i * .3); });
    p.face(tl, tMoved + 1.4, 'happy'); p.pose(tl, tMoved + 1.4, 'open', .6);
  };


  // ── 忘记背后，努力面前的，向着标竿直跑：一个人往右跑，身后的脚印一个个淡掉 → 前面终点线在光里
  A.runner = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370;
    const t0 = AT(s.at), tAhead = OPT(AT, s, 'ahead', t0 + 1.6), tGoal = OPT(AT, s, 'goal', tAhead + 1.4);
    ground(svg, 60, 940, GY, { a: .36 });
    const light = glow(svg, 860, GY - 140, 100, { a: .6 }); const tape = stroke(svg, `M840,${GY - 120} L840,${GY} M880,${GY - 120} L880,${GY} M840,${GY - 100} Q860,${GY - 92} 880,${GY - 100}`, { c: GOLD, w: 3 }); hide(tape);
    const r = person(svg, { x: 160, y: GY, h: 200, op: 0, hair: true }); r.face(tl, 0, 'neutral', .01);
    const prints = Array.from({ length: 8 }, (_, i) => mk('ellipse', { cx: 180 + i * 60, cy: GY + 6, rx: 9, ry: 3, fill: 'rgba(205,191,163,.5)', opacity: 0 }, svg));
    const lBehind = lab(svg, 300, 90, '忘记背后', { s: 26, c: COOL }), lAhead = lab(svg, 600, 90, '努力面前的', { s: 26, c: WARM }), lGoal = lab(svg, 500, GY + 34, '向着标竿直跑', { s: 28, c: GOLD });
    r.show(tl, t0 - .3, .6); tl.to(tape, { opacity: 1, duration: .6 }, t0); tl.to(light, { opacity: 1, duration: 1 }, t0 + .2); SHOW(tl, lBehind, t0 + .1);
    const tEnd = tGoal + 2.2; r.pose(tl, t0 + .1, { ...POSE.stand(r), lean: 12, head: -4, a1: 30, e1: 70, a2: -30, e2: 70 }, .3); r.walk(tl, t0 + .3, 816, tEnd - t0 - .3, { stride: 96, amp: 1.5, ease: 'power1.inOut' }); r.face(tl, tAhead, 'smile');   // 往前跑：身子前倾、步子大
    prints.forEach((p, i) => { const tt = t0 + .3 + (tEnd - t0 - .3) * (i + 1) / 10; tl.to(p, { opacity: 1, duration: .2 }, tt); tl.to(p, { opacity: 0, duration: 1 }, tt + .6); });
    SHOW(tl, lAhead, tAhead); SHOW(tl, lGoal, tGoal); sparkle(tl, svg, 860, GY - 120, tEnd, { r: 40 }); r.pose(tl, tEnd, 'reachUp', .4); r.face(tl, tEnd, 'happy');
  };

  // ── 下一讲：学说话（大人指着一样东西，叫出它的名字，孩子就记下来）：大人指着一个苹果：“苹果。”→ 孩子跟着说：“苹……果！”→ 一本书：《哲学研究》
  A.naming = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const t0 = AT(s.at), tName = OPT(AT, s, 'name', t0 + 1), tRemember = OPT(AT, s, 'remember', tName + 1.4), tBook = OPT(AT, s, 'book', tRemember + 3);
    ground(svg, 120, 880, GY, { a: .36 });
    const ad = person(svg, { x: 360, y: GY, h: 240, op: 0, dress: true }), kid = person(svg, { x: 200, y: GY, h: 150, kind: 'child', hair: true, op: 0 });   // 孩子在大人旁边，一起看着桌上的苹果 ad.face(tl, 0, 'smile', .01); kid.face(tl, 0, 'look', .01);
    const tabl = table(svg, 520, 680, GY - 90, GY); hide(tabl);
    const apple = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 600, cy: GY - 112, r: 20, fill: 'rgba(200,80,70,.55)', stroke: '#e07a64', 'stroke-width': 2.4 }, apple); mk('path', { d: `M600,${GY - 132} q2,-10 10,-14`, stroke: '#9fd39a', 'stroke-width': 2.4, fill: 'none' }, apple);
    const say1 = bubble(svg, 430, 96, 140, 58, 374, 168, { t: '苹果。', s: 28, c: LIGHT }), say2 = bubble(svg, 150, 150, 160, 58, 196, 236, { t: '苹……果！', s: 26, c: COOL });
    const book = mk('g', { opacity: 0 }, svg); mk('rect', { x: 760, y: 120, width: 120, height: 150, rx: 6, fill: 'rgba(40,34,26,.85)', stroke: GOLD, 'stroke-width': 2.2 }, book); label(book, 820, 186, '哲学', { s: 24, c: GOLD }); label(book, 820, 220, '研究', { s: 24, c: GOLD });
    const lBook = lab(svg, 820, 300, '维特根斯坦', { s: 22, c: WARM });
    ad.show(tl, t0 - .3, .7); kid.show(tl, t0 - .2, .7); tl.to([tabl, apple], { opacity: 1, duration: .6 }, t0 - .2); ad.breathe(tl, t0, tBook + 6); kid.breathe(tl, t0, tBook + 6);
    ad.pose(tl, t0, { ...POSE.point(ad), a1: 76, e1: 4 }, .4); POP(tl, say1, tName); ad.talk(tl, tName, 1, 'talk', 'smile'); kid.face(tl, tName + .4, 'wow');
    POP(tl, say2, tRemember); kid.talk(tl, tRemember, 1.2, 'talk', 'happy'); sparkle(tl, svg, 200, 210, tRemember + 1, { r: 30 }); kid.hop(tl, tRemember + 1, 8, 1, .18);
    tl.to(book, { opacity: 1, duration: .8 }, tBook); SHOW(tl, lBook, tBook + .3);
  };
})();
