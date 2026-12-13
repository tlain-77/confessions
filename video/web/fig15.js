// 第十三讲（卷一第八章 · 我开始学语了）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13.js（window.FIG13H）的画法；挂到 window.ANIMS 上，场景表 self15_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成鸽子、羔羊：只画成光（glow）。比方和圣经故事里的人（爸爸妈妈、孩子、乘客、亚当、门徒）照常画成人。
// 字（说明的小字、气泡里的话）都等说到的时候才出来。
(function () {
  const { mk, text, DRAW, SHOW, GOLD } = window.AH;
  const { person, baby, pen, ground, glow, bubble, POP, UNPOP, hearts, sparkle, label, rgba, WARM, base, OPT, haha, DROP, BOTTLE, desk } = window.FIG;
  const { stroke, hide, fadeOut, lab, X, OK, QM, table, tipD, mover } = window.FIG13H;
  const SHOWB = (tl, e, at, end) => { gsap.set(e, { opacity: 0 }); tl.fromTo(e, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: Math.max(.25, Math.min(.9, end - at)), ease: 'power2.out', immediateRender: false }, at); };   // 淡入在 end 之前做完（下一个标签紧跟着来的时候）
  const A = window.ANIMS;
  const COOL = '#c9d6ea', BADL = '#f0b4a0', LIGHT = '#f2e3c2', SOFT = '#b5aa96', GREEN = '#9fd39a', RED = '#e0705c';
  const drawOn = (tl, e, t, d = .6) => { tl.set(e, { opacity: 1 }, t); DRAW(tl, e, t, d); };
  const on = (tl, els, t, d = .6) => tl.to(els, { opacity: 1, duration: d }, t);
  const g0 = (par, x = 0, y = 0) => mk('g', { opacity: 0, transform: `translate(${x},${y})` }, par);
  const bigX = (par, x, y, r, c = '#e0a08c') => { const g = mk('g', { opacity: 0 }, par); mk('path', { d: `M${x - r},${y - r} L${x + r},${y + r} M${x + r},${y - r} L${x - r},${y + r}`, stroke: c, 'stroke-width': Math.max(4, r / 9), 'stroke-linecap': 'round' }, g); return g; };
  // 一个音符（♪），用来唱歌、说话的声音
  const note = (par, x, y, s = 34, c = LIGHT) => { const e = label(par, x, y, '♪', { s, c, font: 'Noto Serif SC', wt: 500 }); gsap.set(e, { opacity: 0 }); return e; };
  // 苹果
  const apple = (par, x, y, r = 22, o = {}) => { const g = mk('g', { opacity: o.op ?? 0 }, par);
    mk('path', { d: `M${x},${y - r * .7} C${x - r * 1.3},${y - r * 1.25} ${x - r * 1.35},${y + r * .9} ${x},${y + r * .95} C${x + r * 1.35},${y + r * .9} ${x + r * 1.3},${y - r * 1.25} ${x},${y - r * .7} Z`, fill: 'rgba(224,112,92,.55)', stroke: '#f0a090', 'stroke-width': 2.2 }, g);
    mk('path', { d: `M${x},${y - r * .7} Q${x + 2},${y - r * 1.2} ${x + r * .3},${y - r * 1.4} M${x + 2},${y - r * 1.05} Q${x + r * .6},${y - r * 1.5} ${x + r * .9},${y - r * 1.15} Q${x + r * .5},${y - r * .95} ${x + 2},${y - r * 1.05}`, fill: 'none', stroke: GREEN, 'stroke-width': 2 }, g);
    return g; };
  // 小鸟（侧面）
  const bird = (par, x, y, s = 1, o = {}) => { const g = mk('g', { opacity: o.op ?? 0, transform: `translate(${x},${y}) scale(${s})` }, par);
    mk('path', { d: 'M-16,2 Q-14,-14 2,-14 Q12,-14 16,-6 L24,-4 L16,0 Q12,10 -2,10 Q-10,10 -16,2 Z', fill: 'rgba(242,227,194,.25)', stroke: LIGHT, 'stroke-width': 2 }, g);
    mk('circle', { cx: 9, cy: -7, r: 1.8, fill: LIGHT }, g); mk('path', { d: 'M-12,-2 Q-4,-12 6,-4 M-2,10 L-4,18 M4,10 L4,18', fill: 'none', stroke: LIGHT, 'stroke-width': 1.8 }, g);
    return g; };
  // 树：一棵树冠（几团叶子），返回 { g, crown: [叶子团] }，叶子团的颜色可以换（四季）
  const tree = (par, x, gy, h = 200) => { const g = mk('g', { opacity: 0 }, par), crown = [];
    mk('path', { d: `M${x - 7},${gy} L${x - 4},${gy - h * .5} L${x - 26},${gy - h * .72} M${x - 4},${gy - h * .5} L${x + 4},${gy - h * .62} L${x + 30},${gy - h * .78} M${x + 7},${gy} L${x + 4},${gy - h * .62} L${x + 2},${gy - h * .85}`, fill: 'none', stroke: '#a89478', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    [[0, .88, .32], [-.3, .74, .26], [.32, .76, .27], [-.12, .62, .24], [.16, .58, .22]].forEach(([dx, dy, r]) => crown.push(mk('circle', { cx: x + dx * h, cy: gy - dy * h, r: r * h, fill: 'rgba(240,180,190,.32)', stroke: '#f0b4be', 'stroke-width': 2 }, g)));
    return { g, crown }; };
  // 小船：船身 + 帆（中心在 (0,0)，用 mover 移动、摇）
  const boatG = (par, s = 1) => { const g = mk('g', { opacity: 0 }, par), i = mk('g', { transform: `scale(${s})` }, g);
    mk('path', { d: 'M-70,0 L70,0 L52,26 L-52,26 Z', fill: 'rgba(205,191,163,.25)', stroke: '#d9c9a8', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, i);
    mk('path', { d: 'M0,0 L0,-110 M0,-104 L52,-12 L0,-12 M0,-96 L-38,-16 L0,-16', fill: 'rgba(242,227,194,.12)', stroke: LIGHT, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, i);
    return g; };
  // 一条浪（d 由振幅 a、相位 ph 算出），返回 { e, set(tl,t,d,a) }：浪越来越大
  const waveD = (x0, x1, y, a, ph, n = 6) => { let d = `M${x0},${y}`; const L = (x1 - x0) / n;
    for (let i = 0; i < n; i++) { const xa = x0 + i * L; d += ` Q${(xa + L * .25).toFixed(1)},${(y - a * (i % 2 ? -1 : 1) * Math.cos(ph)).toFixed(1)} ${(xa + L * .5).toFixed(1)},${y} T${(xa + L).toFixed(1)},${y}`; }
    return d; };

  // ── 翻开相册：一个人坐着翻开一本相册，指着一张照片（照片里是一个刚会说话的小孩，冒出一个小气泡）：“你看，这是我刚在学说话的时候。”
  A.album8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tP = OPT(AT, s, 'photo', t0 + 2.4);
    ground(svg, 150, 850, GY, { a: .34 });
    const p = person(svg, { x: 330, y: GY, h: 220, op: 0, hair: true }); p.face(tl, 0, 'smile', .01); p.pose(tl, 0, 'sit', .01, { a1: 46, e1: 70, a2: 40, e2: 76, head: 18 });
    const bk = g0(svg); mk('path', { d: `M420,250 L560,232 L700,250 L700,340 L560,322 L420,340 Z M560,232 L560,322`, fill: 'rgba(246,239,224,.1)', stroke: '#d9c9a8', 'stroke-width': 2.4 }, bk);
    const ph = g0(svg); mk('rect', { x: 590, y: 246, width: 90, height: 66, rx: 3, fill: 'rgba(14,13,16,.85)', stroke: LIGHT, 'stroke-width': 2 }, ph);
    const kidP = person(ph, { x: 626, y: 304, h: 46, kind: 'child', hair: true }); kidP.face(tl, 0, 'talkh', .01);
    const mini = bubble(ph, 662, 262, 34, 20, 640, 272, { t: '妈', s: 12, c: GOLD, tc: GOLD }); gsap.set(mini, { opacity: 1 });
    const [ox, oy] = [470, 268]; [0, 1].forEach(i => mk('rect', { x: ox + i * 46, y: oy + (i % 2) * 6, width: 38, height: 30, rx: 2, fill: 'rgba(242,227,194,.08)', stroke: '#8f8270', 'stroke-width': 1.6 }, bk));
    const say = bubble(svg, 310, 110, 370, 60, 350, 166, { t: '你看，这是我刚在学说话的时候', s: 22, c: WARM, tc: WARM });
    p.show(tl, tE - .4, .7); on(tl, bk, tE - .2, .6); on(tl, ph, t0 + .4, .6); p.breathe(tl, t0, tP + 6);
    p.pose(tl, tP - .3, { a1: 30, e1: 20, a2: 40, e2: 76, head: 10 }, .4); POP(tl, say, tP); p.talk(tl, tP, 1.6, 'talkh');
    tl.to(ph, { scale: 1.08, svgOrigin: '635 279', duration: .4, yoyo: true, repeat: 1 }, tP + .3);
  };

  // ── 开头：上一次（第七章）：一个乳母、两个婴儿，一个盯着另一个，脸是灰的 → “嫉妒比语言还早” → 上面亮起光：赞美神造的小小身体
  // → “何时何地你的仆人曾是无罪的？” → 这一段，撇开了（画面慢慢暗下去）
  A.recap7 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tJ = OPT(AT, s, 'jealous', t0 + 3), tP = OPT(AT, s, 'praise', tJ + 3), tAsk = OPT(AT, s, 'ask', tP + 4), tDrop = OPT(AT, s, 'drop', tAsk + 4);
    ground(svg, 150, 850, GY, { a: .34 });
    const nurse = person(svg, { x: 430, y: GY, h: 230, op: 0, dress: true, veil: true });
    nurse.pose(tl, 0, 'sit', .01, { a1: 40, e1: 100, a2: 30, e2: 96, l1: 90, k1: -90, l2: 84, k2: -86, head: 18 }); nurse.face(tl, 0, 'smile', .01);
    const b1 = baby(nurse.root, { r: 13, face: 'suck' }); nurse.hold(b1, 'e1', 0, -11, 0, 1);
    const b2 = baby(svg, { x: 640, y: GY - 70, r: 22, face: 'look', op: 0 });
    const ash = mk('circle', { cx: 640, cy: GY - 70, r: 22.5, fill: 'rgba(150,162,160,.62)', opacity: 0 }, svg);
    const st = pen(svg, `M626,${GY - 76} Q560,${GY - 150} 484,${GY - 138}`, { c: BADL, w: 2, go: .2 }); gsap.set(st._p || st, { strokeDasharray: '5 7' }); hide(st);
    const light = glow(svg, 520, 60, 120, { rays: 10, a: .7, ray: .2 });
    const lJ = lab(svg, 500, 80, '嫉妒，比语言还早', { s: 28, c: BADL }), lP = lab(svg, 500, GY + 34, '那么小的身体，什么都齐全', { s: 26, c: GOLD });
    const lAsk = lab(svg, 500, GY + 34, '何时何地，你的仆人曾是无罪的？', { s: 26, c: LIGHT }), lDrop = lab(svg, 500, GY + 34, '这一段，我们就撇开了吧', { s: 26, c: SOFT });
    nurse.show(tl, tE - .4, .7); b2.show(tl, tE - .2, .6); nurse.breathe(tl, t0, tDrop + 5);
    tl.to(ash, { opacity: 1, duration: 1 }, t0 + 1); b2.face(tl, t0 + 1.2, 'angry'); drawOn(tl, st, t0 + 1.4, .6);
    SHOW(tl, lJ, tJ); fadeOut(tl, [lJ, st], tP - .3, .3);
    tl.to(light, { opacity: 1, duration: 1.2 }, tP); tl.to(ash, { opacity: 0, duration: .8 }, tP + .2); b2.face(tl, tP + .3, 'content'); SHOW(tl, lP, OPT(AT, s, 'small', tP + .3));
    fadeOut(tl, lP, tAsk - .3, .3); SHOW(tl, lAsk, tAsk);
    fadeOut(tl, lAsk, tDrop - .3, .3); SHOW(tl, lDrop, tDrop); tl.to([nurse.outer, b2.outer], { opacity: .35, duration: 1.6 }, tDrop + .3);
  };

  // ── 维特根斯坦《哲学研究》：一本书翻开，第一页引的就是《忏悔录》第一卷第八章
  A.wittgen = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), cx = 500, cy = 220;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tBook = OPT(AT, s, 'book', t0 + 2.5), tOpen = OPT(AT, s, 'open', tBook + 2);
    const closed = g0(svg); mk('rect', { x: cx - 110, y: cy - 150, width: 220, height: 300, rx: 6, fill: 'rgba(40,34,30,.9)', stroke: '#d9c9a8', 'stroke-width': 2.6 }, closed);
    const ttl = g0(svg), nmg = g0(svg); text(ttl, cx, cy - 40, '哲学研究', { s: 38, c: GOLD, font: 'Noto Serif SC', wt: 500, ls: '0.2em' }); text(nmg, cx, cy + 20, '维特根斯坦', { s: 24, c: SOFT }); text(ttl, cx, cy + 110, '1953', { s: 22, c: SOFT, font: 'Cormorant Garamond' });
    const open = g0(svg);
    mk('path', { d: `M${cx},${cy - 140} Q${cx - 120},${cy - 160} ${cx - 280},${cy - 140} L${cx - 280},${cy + 150} Q${cx - 120},${cy + 130} ${cx},${cy + 150} Q${cx + 120},${cy + 130} ${cx + 280},${cy + 150} L${cx + 280},${cy - 140} Q${cx + 120},${cy - 160} ${cx},${cy - 140} Z M${cx},${cy - 140} L${cx},${cy + 150}`, fill: 'rgba(246,239,224,.1)', stroke: '#d9c9a8', 'stroke-width': 2.4 }, open);
    text(open, cx - 140, cy - 96, '§ 1', { s: 26, c: GOLD, font: 'Cormorant Garamond' });
    ['奥古斯丁《忏悔录》', '第一卷 · 第八章：', '“听到别人指称一件', '东西……我便记下来”'].forEach((t, i) => text(open, cx - 140, cy - 46 + i * 44, t, { s: 23, c: i < 2 ? SOFT : LIGHT }));
    [0, 1, 2, 3, 4, 5].forEach(i => mk('path', { d: `M${cx + 40},${cy - 90 + i * 40} L${cx + 240},${cy - 90 + i * 40}`, stroke: '#6f6658', 'stroke-width': 2 }, open));
    on(tl, closed, Math.min(tE - .4, tBook - .5), .7); on(tl, nmg, OPT(AT, s, 'name', tBook - 1), .5); on(tl, ttl, tBook, .5);
    tl.to([closed, nmg, ttl], { opacity: 0, duration: .5 }, tOpen); on(tl, open, tOpen + .2, .7);
  };

  // ── 第一个画面：一列火车。我是乘客，火车从“婴儿站”开出来，开到“童年站”
  A.train = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 330;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tFrom = OPT(AT, s, 'from', t0 + 2), tTo = OPT(AT, s, 'to', tFrom + 2.5), tMe = OPT(AT, s, 'me', tTo + 2);
    const track = pen(svg, `M40,${GY + 22} L960,${GY + 22}`, { c: '#8f8270', w: 2.4, go: .15 }); hide(track);
    const sleepers = mk('g', { opacity: 0 }, svg); for (let x = 50; x < 960; x += 34) mk('path', { d: `M${x},${GY + 18} L${x + 14},${GY + 30}`, stroke: '#6f6658', 'stroke-width': 2 }, sleepers);
    const post = (x, t) => { const g = g0(svg); mk('path', { d: `M${x},${GY + 18} L${x},${GY - 110}`, stroke: '#bfae92', 'stroke-width': 3 }, g);
      mk('rect', { x: x - 70, y: GY - 150, width: 140, height: 44, rx: 6, fill: 'rgba(14,13,16,.85)', stroke: '#d9c9a8', 'stroke-width': 2 }, g); const tx = g0(svg); text(tx, x, GY - 119, t, { s: 26, c: LIGHT }); return [g, tx]; };
    const [pA, nA] = post(140, '婴儿站'), [pB, nB] = post(820, '童年站');
    const car = mk('g', { opacity: 0 }, svg), cm = mover(car, 150, GY);
    mk('rect', { x: -110, y: -80, width: 220, height: 80, rx: 10, fill: 'rgba(205,191,163,.18)', stroke: '#d9c9a8', 'stroke-width': 2.6 }, car);
    [-74, -4].forEach(x => mk('rect', { x, y: -66, width: 56, height: 34, rx: 4, fill: 'rgba(242,227,194,.12)', stroke: '#bfae92', 'stroke-width': 2 }, car));
    [-70, 70].forEach(x => mk('circle', { cx: x, cy: 6, r: 14, fill: 'rgba(20,18,16,.9)', stroke: '#bfae92', 'stroke-width': 2.4 }, car));
    mk('circle', { cx: -46, cy: -53, r: 9, fill: 'none', stroke: LIGHT, 'stroke-width': 2.2 }, car); mk('path', { d: 'M-46,-44 L-46,-32 M-56,-36 L-36,-36', stroke: LIGHT, 'stroke-width': 2.2 }, car);   // 窗里的乘客（我）
    const smoke = mk('g', { opacity: 0 }, car); [[90, -96, 10], [110, -116, 14], [134, -138, 18]].forEach(([x, y, r]) => mk('circle', { cx: x, cy: y, r, fill: 'rgba(200,200,200,.14)', stroke: '#9a948a', 'stroke-width': 1.6 }, smoke));
    const lFrom = lab(svg, 500, 80, '火车从“婴儿站”开出来', { s: 26, c: WARM }), lMe = lab(svg, 500, 80, '是我离开了那里，到了这里', { s: 26, c: GOLD });
    on(tl, [track, sleepers, pA, pB], tE - .4, .6); on(tl, nA, OPT(AT, s, 'aName', tFrom + .5), .4); on(tl, nB, OPT(AT, s, 'bName', tTo + .5), .4); tl.to(car, { opacity: 1, duration: .6 }, tE - .2);
    SHOW(tl, lFrom, tFrom); on(tl, smoke, tFrom, .4);
    cm.to(tl, tFrom + .2, Math.max(1.6, tTo - tFrom + .8), { x: 790 }, 'power1.inOut');
    tl.to(smoke, { x: -30, duration: .8, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tFrom + .2);
    fadeOut(tl, lFrom, tMe - .3, .3); SHOW(tl, lMe, tMe);
  };

  // ── 第二个画面：我站着不动，季节一个一个走过来：春天（花）→ 夏天（绿叶、太阳）把春天换掉 → 是童年走到我身上，把幼年换掉
  A.seasons = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tSp = OPT(AT, s, 'spring', t0 + 2.5), tSu = OPT(AT, s, 'summer', tSp + 1.5), tSw = OPT(AT, s, 'swap', tSu + 1.5), tCh = OPT(AT, s, 'childhood', tSw + 2);
    ground(svg, 120, 880, GY, { a: .34 });
    const me = person(svg, { x: 330, y: GY, h: 210, op: 0 }); me.face(tl, 0, 'neutral', .01);
    const T = tree(svg, 640, GY, 230);
    const sun = glow(svg, 820, 90, 70, { rays: 8, a: .55, ray: .18, c0: '#fff3cf' });
    const lSp = lab(svg, 640, 60, '春天', { s: 30, c: '#f0b4be' }), lSu = lab(svg, 640, 60, '夏天', { s: 30, c: GREEN });
    const lSw = lab(svg, 500, GY + 34, '夏天把春天换掉了', { s: 26, c: WARM }), lCh = lab(svg, 500, GY + 34, '童年走到我身上，把幼年换掉了', { s: 26, c: GOLD });
    const stay = lab(svg, 330, GY + 34, '我站在原地不动', { s: 24, c: SOFT });
    me.show(tl, tE - .4, .7); on(tl, T.g, tE - .3, .7); SHOW(tl, stay, t0 + .3); me.breathe(tl, t0, tCh + 6);
    SHOW(tl, lSp, tSp - .2); tl.to(T.crown, { opacity: .55, duration: .5 }, tSp + .4);
    fadeOut(tl, [lSp, stay], tSu - .3, .3); SHOW(tl, lSu, tSu);
    tl.to(T.crown, { attr: { fill: 'rgba(159,211,154,.35)', stroke: GREEN }, opacity: 1, duration: 1.2 }, tSu); on(tl, sun, tSu, 1);
    SHOW(tl, lSw, tSw); fadeOut(tl, [lSw, lSu], tCh - .3, .3); SHOW(tl, lCh, tCh); me.face(tl, tCh + .2, 'look');
  };

  // ── 时间是什么？没有人问我，我倒清楚（点头、胸有成竹）；有人问我（一个人走过来问），要我说明，我就茫然了（问号、摊手）
  A.timeq = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tNo = OPT(AT, s, 'noask', t0 + 1.5), tAsk = OPT(AT, s, 'ask', tNo + 2.2), tLost = OPT(AT, s, 'lost', tAsk + 2);
    ground(svg, 120, 880, GY, { a: .34 });
    const me = person(svg, { x: 380, y: GY, h: 220, op: 0, beard: true }); me.face(tl, 0, 'content', .01);
    const other = person(svg, { x: 900, y: GY, h: 210, op: 0, f: -1, hair: true });
    const clock = g0(svg, 380, 110); mk('circle', { cx: 0, cy: 0, r: 40, fill: 'rgba(14,13,16,.7)', stroke: GOLD, 'stroke-width': 2.4 }, clock);
    const hand = mk('path', { d: 'M0,0 L0,-28 M0,0 L18,6', stroke: LIGHT, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, clock);
    const ask = bubble(svg, 760, 170, 230, 62, 712, 236, { t: '时间是什么？', s: 26, c: COOL, tc: COOL });
    const lNo = lab(svg, 380, GY + 34, '没有人问我，我倒清楚', { s: 26, c: WARM }), lLost = lab(svg, 500, GY + 34, '要我说明，我就茫然了', { s: 26, c: COOL });
    const q1 = QM(svg, 330, 200, 50), q2 = QM(svg, 440, 170, 40);
    me.show(tl, tE - .4, .7); on(tl, clock, tE - .2, .6); tl.to(hand, { rotation: 360, svgOrigin: '0 0', duration: 6, ease: 'none', repeat: 2 }, t0);
    SHOW(tl, lNo, tNo); me.nod(tl, tNo + .3, 2); me.breathe(tl, t0, tLost + 6);
    other.show(tl, tAsk - .9, .5); other.walk(tl, tAsk - .9, 640, .9); other.face(tl, tAsk, 'talk'); POP(tl, ask, tAsk); fadeOut(tl, lNo, tAsk - .3, .3);
    me.turn(tl, tAsk + .2, 1); me.face(tl, tLost, 'worry'); me.pose(tl, tLost, 'shrug', .5); tl.to([q1, q2], { opacity: 1, duration: .4, stagger: .25 }, tLost + .2); SHOW(tl, lLost, tLost + .1);
  };

  // ── 世界上并没有一个仓库叫“过去”，把我们的幼年存在那里、等我们哪天回去看：画一个仓库，门牌“过去”，里面放着婴儿的东西 → 整个画上一个叉、淡掉
  A.noarchive = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tName = OPT(AT, s, 'name', t0 + 1.8), tBack = OPT(AT, s, 'back', tName + 2), tNot = OPT(AT, s, 'not', tBack + 2.5);
    ground(svg, 120, 880, GY, { a: .34 });
    const wh = stroke(svg, `M330,${GY} L330,${GY - 190} L500,${GY - 270} L670,${GY - 190} L670,${GY} M440,${GY} L440,${GY - 120} L560,${GY - 120} L560,${GY}`, { c: '#bfae92', w: 3 }); hide(wh);
    const sign = g0(svg); mk('rect', { x: 430, y: GY - 230, width: 140, height: 46, rx: 6, fill: 'rgba(14,13,16,.85)', stroke: GOLD, 'stroke-width': 2 }, sign); text(sign, 500, GY - 198, '过 去', { s: 28, c: GOLD });
    const stuff = g0(svg); mk('path', { d: `M462,${GY - 18} Q500,${GY - 2} 538,${GY - 18} M458,${GY - 18} L542,${GY - 18}`, fill: 'none', stroke: SOFT, 'stroke-width': 2.4 }, stuff);   // 摇篮
    const b = baby(stuff, { x: 500, y: GY - 40, r: 14, face: 'sleep' });
    const kid = person(svg, { x: 860, y: GY, h: 190, op: 0, f: -1, hair: true });
    const big = bigX(svg, 500, GY - 130, 120);
    const lName = lab(svg, 500, 60, '一个叫“过去”的仓库？', { s: 26, c: WARM }), lBack = lab(svg, 500, 60, '等哪天我们回去看？', { s: 26, c: WARM }), lNot = lab(svg, 500, GY + 34, '没有这样的地方', { s: 26, c: BADL });
    on(tl, wh, tE - .3, .7); on(tl, stuff, t0, .6); SHOW(tl, lName, tName); on(tl, sign, tName, .5);
    fadeOut(tl, lName, tBack - .3, .3); SHOW(tl, lBack, tBack); kid.show(tl, tBack, .5); kid.walk(tl, tBack, 700, 1.2);
    fadeOut(tl, lBack, tNot - .3, .3); tl.to(big, { opacity: 1, duration: .4 }, tNot); SHOW(tl, lNot, tNot + .1); tl.to([wh, sign, stuff], { opacity: .25, duration: 1 }, tNot + .3); kid.face(tl, tNot + .2, 'sad');
  };

  // ── 唱一首诗歌：一个人唱，音符一个一个飘出来；唱到最后一个音的时候，第一句的那几个音已经散了，不在了
  A.hymn = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tLast = OPT(AT, s, 'last', t0 + 5), tFirst = OPT(AT, s, 'first', tLast + 2), tGone = OPT(AT, s, 'gone', tFirst + 3);
    ground(svg, 120, 880, GY, { a: .34 });
    const sg = person(svg, { x: 240, y: GY, h: 220, op: 0, hair: true }); sg.face(tl, 0, 'smile', .01);
    sg.show(tl, tE - .4, .7); sg.pose(tl, tE - .2, { a1: 20, e1: 120, a2: 26, e2: 116, head: -8 }, .5); sg.breathe(tl, t0, tGone + 5);
    const hx = 300, hy = GY - 190, N = 9, notes = [];
    const span = Math.max(3, tLast - t0);
    for (let i = 0; i < N; i++) {
      const x = 330 + i * 64, y = 140 + (i % 3) * 36 - (i === N - 1 ? 20 : 0), n = note(svg, x, y, i === N - 1 ? 46 : 36, i < 3 ? GOLD : LIGHT); notes.push(n);
      const t = t0 + i * span / (N - 1);
      tl.fromTo(n, { opacity: 0, x: hx - x, y: hy - y, scale: .4, transformOrigin: '50% 50%' }, { opacity: 1, x: 0, y: 0, scale: 1, duration: .7, ease: 'power2.out', immediateRender: false }, t);
      if (i < N - 1) sg.talk(tl, t, .5, 'talkh');
    }
    // 前面的音：唱过就散了（第一句的三个音在“最后一个音”之前已经淡掉）
    notes.slice(0, 6).forEach((n, i) => tl.to(n, { opacity: 0, y: -40, duration: 1.2, ease: 'sine.in' }, t0 + (i + 2.2) * span / (N - 1)));
    const lFirst = lab(svg, 500, GY + 34, '第一句的那几个音，去哪里了？', { s: 26, c: WARM }), lGone = lab(svg, 500, GY + 34, '它就是不在了', { s: 26, c: COOL });
    const ghost = [0, 1, 2].map(i => { const e = note(svg, 330 + i * 64, 140 + (i % 3) * 36, 36, 'rgba(242,227,194,.35)'); return e; });
    SHOW(tl, lFirst, tFirst); tl.to(ghost, { opacity: 1, duration: .5, stagger: .2 }, tFirst + .2); tl.to(ghost, { opacity: 0, duration: 1.4, stagger: .2 }, tFirst + 1.4);
    fadeOut(tl, lFirst, tGone - .3, .3); SHOW(tl, lGone, tGone);
  };

  // ── 诗篇五十六篇：我几次流离（一个人走过几段路）你都记数；眼泪一滴一滴落进皮袋（瓶子）；上面亮光里，一本册子一行一行记下来
  A.tearbook = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tCount = OPT(AT, s, 'count', t0 + 1.5), tBottle = OPT(AT, s, 'bottle', tCount + 1.8), tBook = OPT(AT, s, 'book', tBottle + 3);
    ground(svg, 100, 900, GY, { a: .34 });
    const p = person(svg, { x: 180, y: GY, h: 210, op: 0, beard: true }); p.face(tl, 0, 'sad', .01);
    const light = glow(svg, 700, 80, 110, { rays: 10, a: .65, ray: .2 });
    const bot = mk('g', { opacity: 0, transform: `translate(520,${GY - 36}) scale(1.6)` }, svg); BOTTLE(bot);
    const drops = [0, 1, 2, 3].map(i => mk('path', { d: DROP(520, GY - 150, 7), fill: 'rgba(201,214,234,.6)', stroke: COOL, 'stroke-width': 1.6, opacity: 0 }, svg));
    const bk = g0(svg); mk('rect', { x: 640, y: 150, width: 130, height: 170, rx: 5, fill: 'rgba(14,13,16,.85)', stroke: GOLD, 'stroke-width': 2.2 }, bk);
    const rows = [0, 1, 2, 3, 4].map(i => { const e = mk('path', { d: `M660,${186 + i * 26} L750,${186 + i * 26}`, stroke: LIGHT, 'stroke-width': 2.2, opacity: 0 }, bk); return e; });
    const lCount = lab(svg, 300, 120, '我几次流离，你都记数', { s: 24, c: WARM }), lBot = lab(svg, 520, GY + 34, '把我眼泪装在你的皮袋里', { s: 24, c: COOL }), lBook = lab(svg, 520, GY + 34, '这不都记在你册子上吗？', { s: 24, c: GOLD });
    p.show(tl, tE - .4, .7); p.walk(tl, tE - .2, 330, 2.4); on(tl, light, t0, 1); SHOW(tl, lCount, tCount);
    on(tl, bot, tBottle - .2, .5); SHOW(tl, lBot, tBottle);
    drops.forEach((d, i) => { const t = tBottle + .3 + i * .55; tl.fromTo(d, { opacity: 0, y: 0 }, { opacity: 1, y: 60, duration: .5, ease: 'power1.in', immediateRender: false }, t); tl.to(d, { opacity: 0, duration: .2 }, t + .5); });
    p.tears(tl, tBottle, 2.6);
    fadeOut(tl, lBot, tBook - .3, .3); on(tl, bk, tBook - .2, .5); rows.forEach((r, i) => drawOn(tl, r, tBook + .2 + i * .35, .3)); SHOW(tl, lBook, tBook + .1); fadeOut(tl, lCount, tBook, .4);
  };

  // ── 第一个词：爸爸在左边教“叫爸爸”，妈妈在右边教“叫妈妈”；孩子看看这个，又看看那个，突然冒出一声“妈——”→ 全家欢呼，赶紧拿手机录下来，发给爷爷奶奶
  A.firstword = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tMom = OPT(AT, s, 'mom', t0 + 2), tLook = OPT(AT, s, 'look', tMom + 2), tMa = OPT(AT, s, 'ma', tLook + 2), tCheer = OPT(AT, s, 'cheer', tMa + 1.5),
      tPhone = OPT(AT, s, 'phone', tCheer + 1.5), tSend = OPT(AT, s, 'send', tPhone + 1.8);
    ground(svg, 80, 920, GY, { a: .34 });
    const dad = person(svg, { x: 250, y: GY, h: 230, op: 0, beard: true }), mom = person(svg, { x: 750, y: GY, h: 220, op: 0, f: -1, hair: true, dress: true });
    dad.face(tl, 0, 'talkh', .01); mom.face(tl, 0, 'smile', .01);
    const b = baby(svg, { x: 500, y: GY - 100, r: 24, rot: 90, face: 'look', op: 0 });
    const bD = bubble(svg, 260, 140, 170, 58, 280, 196, { t: '叫爸爸', s: 26, c: WARM, tc: WARM }), bM = bubble(svg, 740, 140, 170, 58, 720, 196, { t: '叫妈妈', s: 26, c: '#f0b4be', tc: '#f0b4be' });
    const ma = bubble(svg, 500, 220, 130, 64, 500, GY - 132, { t: '妈——', s: 30, c: GOLD, tc: GOLD, kind: 'shout' });
    const phone = g0(svg); mk('rect', { x: -14, y: -24, width: 28, height: 48, rx: 5, fill: 'rgba(20,20,26,.9)', stroke: COOL, 'stroke-width': 2 }, phone); mk('circle', { cx: 6, cy: -14, r: 3, fill: RED }, phone);
    const send = g0(svg); [0, 1].forEach(i => { const gp = person(send, { x: 880 + i * 60, y: 160, h: 90, f: -1, hair: i === 1, beard: i === 0 }); }); mk('path', { d: 'M780,120 Q840,90 860,110', fill: 'none', stroke: COOL, 'stroke-width': 2, 'stroke-dasharray': '4 6' }, send);
    const lSend = lab(svg, 870, 228, '发给爷爷奶奶', { s: 22, c: SOFT });
    dad.show(tl, tE - .4, .7); mom.show(tl, tE - .3, .7); b.show(tl, tE - .3, .6); dad.breathe(tl, t0, tSend + 5); mom.breathe(tl, t0, tSend + 5);
    const tPa = OPT(AT, s, 'callpa', t0 + .1); dad.pose(tl, t0, 'point', .4); POP(tl, bD, tPa); dad.talk(tl, tPa, 1.6, 'talkh');
    const tMm = OPT(AT, s, 'callma', tMom + .1); mom.pose(tl, tMom, 'point', .4); POP(tl, bM, tMm); mom.talk(tl, tMm, 1.6, 'talkh');
    b.to(tl, tLook, .4, { head: -18 }); b.to(tl, tLook + .8, .4, { head: 18 }); b.to(tl, tLook + 1.6, .3, { head: 0 });
    UNPOP(tl, bD, tMa - .3); UNPOP(tl, bM, tMa - .3); b.face(tl, tMa, 'wow'); POP(tl, ma, tMa);
    dad.face(tl, tCheer, 'laugh'); mom.face(tl, tCheer, 'laugh'); dad.pose(tl, tCheer, 'up', .4); mom.pose(tl, tCheer, 'up', .4); dad.hop(tl, tCheer + .1, 12, 2); mom.hop(tl, tCheer + .2, 12, 2); b.face(tl, tCheer + .3, 'laugh');
    hearts(tl, svg, 500, GY - 150, tCheer + .2, 3);
    mom.pose(tl, tPhone, 'reach', .4); tl.set(phone, { attr: { transform: 'translate(640,240)' } }, tPhone); on(tl, phone, tPhone + .1, .3); UNPOP(tl, ma, tPhone + 1.2);
    on(tl, send, tSend, .6); SHOW(tl, lSend, tSend + .2);
  };

  // ── 阿爸！父！：一个人跪着，抬头向上面的光，气泡里结结巴巴的“阿……阿爸！”；字幕：是圣灵教我们叫的（圣灵不画成鸽子，只有光照下来）
  A.abba = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tAbba = OPT(AT, s, 'abba', t0 + 2), tSt = OPT(AT, s, 'stammer', tAbba + 4), tSp = OPT(AT, s, 'spirit', tSt + 2);
    ground(svg, 150, 850, GY, { a: .34 });
    const light = glow(svg, 620, 70, 130, { rays: 12, a: .7, ray: .22 });
    const p = person(svg, { x: 420, y: GY, h: 220, op: 0 }); p.face(tl, 0, 'look', .01); p.pose(tl, 0, 'kneelUp', .01);
    const beam = mk('path', { d: `M560,90 L380,${GY - 160} L470,${GY - 150} L640,100 Z`, fill: 'rgba(255,236,190,.1)', opacity: 0 }, svg);
    const b1 = bubble(svg, 300, 190, 170, 60, 390, 240, { t: '阿……', s: 28, c: LIGHT, tc: LIGHT }), b2 = bubble(svg, 300, 190, 200, 62, 390, 240, { t: '阿爸！父！', s: 28, c: GOLD, tc: GOLD });
    const lA = lab(svg, 500, GY + 34, '神的儿女学会的第一句话', { s: 24, c: WARM }), lSt = lab(svg, 500, GY + 34, '说得结结巴巴也不要紧', { s: 24, c: COOL }), lSp = lab(svg, 500, GY + 34, '是圣灵教我们叫的', { s: 24, c: GOLD });
    on(tl, light, tE - .4, 1); p.show(tl, tE - .3, .7); p.breathe(tl, t0, tSp + 6);
    SHOW(tl, lA, tAbba - .3); POP(tl, b1, tAbba); UNPOP(tl, b1, tAbba + 1.2); POP(tl, b2, tAbba + 1.4); p.face(tl, tAbba + 1.4, 'smile');
    fadeOut(tl, lA, tSt - .3, .3); SHOW(tl, lSt, tSt); fadeOut(tl, lSt, tSp - .3, .3); SHOW(tl, lSp, tSp); on(tl, beam, tSp, 1);
  };

  // ── 最早的记忆：一条年岁线（0、1、2、3、4 岁），3、4 岁那里亮起第一个记忆的小光点，之前一片模糊 → 话语像瓶子，把日子装起来；
  // 没有装进瓶子的水，流走了
  A.memory = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 330;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tAge = OPT(AT, s, 'age', t0 + 2.5), tBot = OPT(AT, s, 'bottle', tAge + 3), tFlow = OPT(AT, s, 'flow', tBot + 2.5);
    const axis = pen(svg, `M120,${GY} L880,${GY}`, { c: '#8f8270', w: 2, go: .2 }); hide(axis);
    const ticks = mk('g', { opacity: 0 }, svg); [0, 1, 2, 3, 4, 5].forEach(i => { const x = 140 + i * 140; mk('path', { d: `M${x},${GY - 8} L${x},${GY + 8}`, stroke: '#8f8270', 'stroke-width': 2 }, ticks); text(ticks, x, GY + 40, `${i} 岁`, { s: 22, c: SOFT }); });
    const fog = mk('rect', { x: 120, y: GY - 120, width: 450, height: 110, rx: 30, fill: 'rgba(160,160,170,.12)', opacity: 0 }, svg);
    const spark = glow(svg, 560, GY - 60, 34, { a: .9 }), spark2 = glow(svg, 700, GY - 70, 30, { a: .9 }), spark3 = glow(svg, 820, GY - 56, 30, { a: .9 });
    const lAge = lab(svg, 690, GY - 140, '最早的记忆：三四岁，学说话以后', { s: 24, c: GOLD }), lFog = lab(svg, 340, GY - 140, '想不起来了', { s: 22, c: SOFT });
    const bots = [520, 640, 760].map(x => { const g = mk('g', { opacity: 0, transform: `translate(${x},150) scale(1.3)` }, svg); BOTTLE(g); return g; });
    const lBot = lab(svg, 640, 72, '话语像瓶子，把日子装起来', { s: 24, c: GOLD });
    const water = pen(svg, `M300,110 C280,160 330,190 260,240 C200,280 280,300 220,${GY - 20}`, { c: COOL, w: 4, go: .3 }); hide(water);
    const lFlow = lab(svg, 300, 72, '没装进瓶子的水，流走了', { s: 24, c: COOL });
    tl.set(axis, { opacity: 1 }, tE - .4); DRAW(tl, axis, tE - .4, 1); on(tl, ticks, t0, .6);
    const tFg = OPT(AT, s, 'forget', tAge - .2); on(tl, fog, tFg - .2, .8); SHOW(tl, lFog, tFg); on(tl, [spark, spark2, spark3], tAge, .5); tl.to([spark, spark2, spark3], { opacity: .7, duration: .5, yoyo: true, repeat: 5 }, tAge + .5); SHOW(tl, lAge, tAge + .2);
    fadeOut(tl, [lAge, lFog], tBot - .3, .3); tl.to(bots, { opacity: 1, duration: .5, stagger: .25 }, tBot); SHOW(tl, lBot, tBot + .1);
    drawOn(tl, water, tFlow, 1.4); SHOW(tl, lFlow, tFlow + .2);
  };

  // ── 没有人给婴儿上语法课：左边一个三岁的孩子说得很溜（气泡一串一串）；右边一个大人捧着外语课本，学了十年还结结巴巴
  A.nogrammar = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tKid = OPT(AT, s, 'kid', t0 + 2.5), tAd = OPT(AT, s, 'adult', tKid + 2.5), tTen = OPT(AT, s, 'ten', tAd + 1.5);
    ground(svg, 60, 460, GY, { a: .34 }); ground(svg, 540, 940, GY, { a: .34 });
    const board = g0(svg); mk('rect', { x: 100, y: 90, width: 320, height: 150, rx: 6, fill: 'rgba(30,44,36,.85)', stroke: '#bfae92', 'stroke-width': 2.4 }, board); const bTx = g0(svg); text(bTx, 260, 150, '语法课', { s: 30, c: LIGHT }); text(bTx, 260, 200, '主语 · 谓语 · 宾语', { s: 22, c: SOFT });
    const noX = bigX(svg, 260, 165, 60);
    const kid = person(svg, { x: 260, y: GY, h: 150, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'talkh', .01);
    const kb = [bubble(svg, 190, 190, 150, 52, 240, 260, { t: '妈妈，我要', s: 22, c: WARM, tc: WARM }), bubble(svg, 330, 140, 170, 52, 280, 254, { t: '那个红的！', s: 22, c: WARM, tc: WARM })];
    const ad = person(svg, { x: 740, y: GY, h: 220, op: 0 }); ad.face(tl, 0, 'worry', .01); ad.pose(tl, 0, { a1: 30, e1: 110, a2: 30, e2: 110, head: 16 }, .01);
    const bookE = g0(svg); mk('rect', { x: 700, y: 236, width: 80, height: 56, rx: 3, fill: 'rgba(20,18,16,.85)', stroke: COOL, 'stroke-width': 2 }, bookE); text(bookE, 740, 272, 'ABC', { s: 20, c: COOL, font: 'Cormorant Garamond' });
    const ab = bubble(svg, 760, 130, 210, 56, 760, 196, { t: 'H… Hel… lo?', s: 24, c: COOL, tc: COOL, font: 'Cormorant Garamond' });
    const lKid = lab(svg, 260, GY + 34, '三岁：一口很流利的母语', { s: 24, c: WARM }), lTen = lab(svg, 740, GY + 34, '学了十年，还说不利索', { s: 24, c: COOL });
    const tG = OPT(AT, s, 'gram', t0 + .3); on(tl, board, tE - .4, .6); on(tl, bTx, tG, .5); tl.to(noX, { opacity: 1, duration: .4 }, tG + .9);
    kid.show(tl, tKid - .5, .6); fadeOut(tl, [board, bTx, noX], tKid - .4, .4); POP(tl, kb[0], tKid); POP(tl, kb[1], tKid + .9); kid.talk(tl, tKid, 2, 'talkh'); kid.hop(tl, tKid + .3, 8, 2); SHOW(tl, lKid, OPT(AT, s, 'fluent', tKid + .2));
    ad.show(tl, tAd - .4, .6); on(tl, bookE, tAd - .3, .5); POP(tl, ab, tAd + .3); ad.talk(tl, tAd + .3, 1.6, 'talk'); ad.sweat(tl, tTen, 1.6); SHOW(tl, lTen, tTen);
  };

  // ── 普遍恩典：上面一团光，光点落到下面几个不同的人身上：会说话的、会读书学习的、做手艺的（锤子）、写诗的 → 给了所有的人
  A.gifts = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tAll = OPT(AT, s, 'all', t0 + 2), tSp = OPT(AT, s, 'speak', tAll + 2), tLe = OPT(AT, s, 'learn', tSp + .8), tCr = OPT(AT, s, 'craft', tLe + .8), tPo = OPT(AT, s, 'poem', tCr + .8);
    ground(svg, 60, 940, GY, { a: .34 });
    const light = glow(svg, 500, 60, 120, { rays: 12, a: .7, ray: .2 });
    const X4 = [170, 390, 610, 830], ppl = X4.map((x, i) => person(svg, { x, y: GY, h: 190, op: 0, hair: i % 2 === 1, beard: i === 2, f: x < 500 ? 1 : -1 }));
    ppl.forEach(p => p.face(tl, 0, 'neutral', .01));
    const props = [
      bubble(svg, 230, 170, 120, 48, 196, 232, { t: '你好！', s: 22, c: WARM, tc: WARM }),
      (() => { const g = g0(svg); mk('rect', { x: 360, y: 250, width: 60, height: 40, rx: 3, fill: 'rgba(20,18,16,.85)', stroke: LIGHT, 'stroke-width': 2 }, g); mk('path', { d: 'M390,250 L390,290', stroke: LIGHT, 'stroke-width': 1.6 }, g); return g; })(),
      (() => { const g = g0(svg); mk('path', { d: 'M560,300 L600,250 M592,240 L612,262 L604,270 L584,248 Z', fill: 'rgba(205,191,163,.3)', stroke: '#d9c9a8', 'stroke-width': 2.4 }, g); return g; })(),
      (() => { const g = g0(svg); mk('path', { d: 'M760,300 L800,240 L806,246 L766,306 Z M760,300 L756,312 L766,306', fill: 'rgba(242,227,194,.3)', stroke: LIGHT, 'stroke-width': 2 }, g); text(g, 860, 226, '诗', { s: 26, c: GOLD }); return g; })(),
    ];
    const tags = ['会说话', '会学习', '会做手艺', '会写诗'].map((t, i) => lab(svg, X4[i], GY + 34, t, { s: 22, c: WARM }));
    const motes = X4.map(x => mk('circle', { cx: 500, cy: 80, r: 6, fill: '#fff1c8', opacity: 0 }, svg));
    const lAll = lab(svg, 500, 180, '神把好的礼物，给了所有的人', { s: 26, c: GOLD });
    on(tl, light, tE - .4, 1); ppl.forEach((p, i) => { p.show(tl, tE - .3 + i * .1, .6); p.breathe(tl, t0, tPo + 6); });
    SHOW(tl, lAll, tAll); motes.forEach((m, i) => { tl.fromTo(m, { opacity: 0, attr: { cx: 500, cy: 80 } }, { opacity: 1, attr: { cx: X4[i], cy: GY - 200 }, duration: 1, ease: 'power1.in', immediateRender: false }, tAll + .2 + i * .15); tl.to(m, { opacity: 0, duration: .4 }, tAll + 1.3 + i * .15); });
    fadeOut(tl, lAll, tSp - .4, .3);
    [tSp, tLe, tCr, tPo].forEach((t, i) => { if (i === 0) POP(tl, props[0], t); else on(tl, props[i], t, .4); SHOW(tl, tags[i], t); if (i) ppl[i].face(tl, t, 'smile'); });
    ppl[0].talk(tl, tSp, 1.2, 'talkh', 'smile'); ppl[2].gesture(tl, tCr, 1.2, 1);
  };

  // ── 窗外的小鸟：孩子指着窗外“啊！啊！”；妈妈拿水（不是）、拿玩具（不是）、拿饼干（还不是）；孩子急得大哭；妈妈往窗外一看，窗台上落着一只小鸟
  A.window = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tW = OPT(AT, s, 'water', t0 + 2), tT = OPT(AT, s, 'toy', tW + 1.4), tC = OPT(AT, s, 'cookie', tT + 1.4), tCry = OPT(AT, s, 'cry', tC + 1.6), tBird = OPT(AT, s, 'bird', tCry + 2);
    ground(svg, 80, 920, GY, { a: .34 });
    const win = stroke(svg, `M680,120 L880,120 L880,300 L680,300 Z M780,120 L780,300 M680,210 L880,210 M670,300 L890,300`, { c: '#bfae92', w: 3 }); hide(win);
    const bd = bird(svg, 820, 284, 1.2);
    const kid = person(svg, { x: 560, y: GY, h: 140, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'talk', .01);
    const mom = person(svg, { x: 260, y: GY, h: 220, op: 0, hair: true, dress: true }); mom.face(tl, 0, 'smile', .01);
    const aa = bubble(svg, 610, 170, 130, 56, 586, 236, { t: '啊！啊！', s: 24, c: WARM, tc: WARM });
    const items = [
      (() => { const g = g0(svg); mk('path', { d: 'M-10,-16 L10,-16 L8,16 L-8,16 Z', fill: 'rgba(201,214,234,.3)', stroke: COOL, 'stroke-width': 2 }, g); return g; })(),
      (() => { const g = g0(svg); mk('rect', { x: -14, y: -14, width: 28, height: 28, rx: 4, fill: 'rgba(240,180,160,.3)', stroke: BADL, 'stroke-width': 2 }, g); mk('circle', { cx: 0, cy: 0, r: 6, fill: 'none', stroke: BADL, 'stroke-width': 2 }, g); return g; })(),
      (() => { const g = g0(svg); mk('circle', { cx: 0, cy: 0, r: 15, fill: 'rgba(216,192,140,.35)', stroke: '#d8c08c', 'stroke-width': 2 }, g); [[-5, -4], [4, 3], [-2, 7]].forEach(([x, y]) => mk('circle', { cx: x, cy: y, r: 2, fill: '#8a6a40' }, g)); return g; })(),
    ];
    const no = [0, 1, 2].map(() => X(svg, 0, 0, 34)), names = ['水？', '玩具？', '饼干？'];
    const lBird = lab(svg, 500, 70, '原来是一只小鸟落在窗台上', { s: 26, c: GOLD });
    on(tl, win, tE - .4, .6); kid.show(tl, tE - .3, .6); mom.show(tl, tE - .3, .6); mom.breathe(tl, t0, tBird + 6);
    const tAh = OPT(AT, s, 'ah', t0 + .2); kid.pose(tl, t0, 'point', .4); kid.turn(tl, t0, 1, .01); POP(tl, aa, tAh); kid.talk(tl, tAh, 1.4, 'talk');
    [tW, tT, tC].forEach((t, i) => {
      const it = items[i], x = 430, y = GY - 120;
      mom.pose(tl, t - .1, 'give', .4); mom.walk(tl, t - .4, 340, .4);
      tl.set(it, { attr: { transform: `translate(${x},${y})` } }, t); on(tl, it, t, .3);
      const nm = lab(svg, x, y - 34, names[i], { s: 22, c: SOFT }); SHOW(tl, nm, t + .1);
      kid.face(tl, t + .5, 'angry'); tl.set(no[i], { attr: { x, y: y + 12 } }, t + .6); tl.to(no[i], { opacity: 1, duration: .3 }, t + .6);
      fadeOut(tl, [it, nm, no[i]], t + 1.1, .3);
    });
    UNPOP(tl, aa, tCry - .4); kid.face(tl, tCry, 'cry'); kid.tears(tl, tCry, 2); kid.shakeBody(tl, tCry, 2, .8); mom.face(tl, tCry, 'worry');
    mom.turn(tl, tBird - .2, 1); mom.pose(tl, tBird, 'point', .4); on(tl, bd, tBird, .5); tl.to(bd, { y: -6, duration: .25, yoyo: true, repeat: 7 }, tBird + .5); SHOW(tl, lBird, tBird + .1);
    mom.face(tl, tBird + .3, 'laugh'); kid.face(tl, tBird + .6, 'happy');
  };

  // ── 诗篇三十八篇：一个人心里一团乱线（很多话），说出来就变了样（别人听了皱眉、摊手）；最深的那一点说不出来 → 上面的光把那些叹息都接住了：人听不懂的，神都能听懂
  A.sighs = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tCh = OPT(AT, s, 'changed', t0 + 2), tDeep = OPT(AT, s, 'deep', tCh + 2), tV = OPT(AT, s, 'verse', tDeep + 2.4), tG = OPT(AT, s, 'god', tV + 4);
    ground(svg, 120, 880, GY, { a: .34 });
    const me = person(svg, { x: 360, y: GY, h: 220, op: 0 }); me.face(tl, 0, 'worry', .01);
    const other = person(svg, { x: 680, y: GY, h: 210, op: 0, f: -1, hair: true });
    const knot = pen(svg, 'M440,150 C412,118 486,100 468,144 C450,188 524,168 488,134 C462,108 414,162 458,172 C494,180 512,126 476,116', { c: BADL, w: 2.4, go: .2 }); hide(knot);
    const said = bubble(svg, 520, 170, 160, 56, 410, 214, { t: '我……就是……', s: 22, c: SOFT, tc: SOFT });
    const shrug = QM(svg, 690, 160, 44);
    const light = glow(svg, 560, 50, 100, { rays: 10, a: .7, ray: .2 });
    const sig = [0, 1, 2].map(i => mk('circle', { cx: 360, cy: 230, r: 5, fill: '#fff1c8', opacity: 0 }, svg));
    const lCh = lab(svg, 520, GY + 34, '心里有很多话，说出来就变了样', { s: 24, c: WARM }), lDeep = lab(svg, 520, GY + 34, '最深的那一点，怎么也说不出来', { s: 24, c: COOL }),
      lG = lab(svg, 520, GY + 34, '人听不懂的，神都能听懂', { s: 26, c: GOLD });
    me.show(tl, tE - .4, .7); other.show(tl, tE - .3, .7); drawOn(tl, knot, t0, 1.2); me.breathe(tl, t0, tG + 6);
    SHOW(tl, lCh, tCh); POP(tl, said, tCh + .2); me.talk(tl, tCh + .2, 1.2); other.face(tl, tCh + 1, 'frown'); other.pose(tl, tCh + 1.2, 'shrug', .4); tl.to(shrug, { opacity: 1, duration: .3 }, tCh + 1.3);
    fadeOut(tl, lCh, tDeep - .3, .3); SHOW(tl, lDeep, tDeep); UNPOP(tl, said, tDeep + .4); me.face(tl, tDeep + .3, 'sad');
    const lV = lab(svg, 560, 160, '“主啊，我的心愿都在你面前；我的叹息不向你隐瞒。”', { s: 22, c: LIGHT });
    on(tl, light, tV - .4, 1); fadeOut(tl, [other.outer, shrug], tV, .6); SHOW(tl, lV, tV + .2);
    sig.forEach((m, i) => { tl.fromTo(m, { opacity: 0, attr: { cx: 360, cy: 230 } }, { opacity: 1, attr: { cx: 540 + i * 14, cy: 70 }, duration: 1.6, ease: 'sine.inOut', immediateRender: false }, tV + .4 + i * .5); tl.to(m, { opacity: 0, duration: .4 }, tV + 2 + i * .5); });
    fadeOut(tl, lDeep, tG - .3, .3); SHOW(tl, lG, tG); me.face(tl, tG + .2, 'content'); tl.to(knot, { opacity: .3, duration: 1 }, tG);
  };

  // ── 苹果：妈妈拿起一个苹果，指着它说“苹果”；孩子看了看，记下来了（头顶亮一下）；过几天他想吃了，就指着说“果果！”
  A.apple = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tSay = OPT(AT, s, 'say', t0 + 1.4), tRem = OPT(AT, s, 'remember', tSay + 1.5), tLater = OPT(AT, s, 'later', tRem + 1.5), tGG = OPT(AT, s, 'guoguo', tLater + 1.5);
    ground(svg, 120, 880, GY, { a: .34 });
    const mom = person(svg, { x: 330, y: GY, h: 220, op: 0, hair: true, dress: true }); mom.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 600, y: GY, h: 130, kind: 'child', hair: true, op: 0, f: -1 }); kid.face(tl, 0, 'look', .01);
    const ap = apple(svg, 0, 0, 20); const am = mover(ap, 400, GY - 150);
    const bS = bubble(svg, 250, 140, 140, 56, 316, 196, { t: '苹果', s: 26, c: WARM, tc: WARM }), bG = bubble(svg, 700, 170, 140, 56, 620, 246, { t: '果果！', s: 26, c: GOLD, tc: GOLD });
    const tbl = table(svg, 700, 860, GY - 70, GY); hide(tbl);
    const lRem = lab(svg, 500, GY + 34, '孩子看了看，记下来了', { s: 24, c: WARM }), lLater = lab(svg, 500, 70, '过了几天……', { s: 24, c: SOFT });
    mom.show(tl, tE - .4, .7); kid.show(tl, tE - .3, .6); mom.pose(tl, tE - .2, 'give', .5); on(tl, ap, t0, .4); mom.breathe(tl, t0, tGG + 6);
    mom.pose(tl, tSay, 'point', .3); POP(tl, bS, tSay); mom.talk(tl, tSay, 1, 'talkh');
    SHOW(tl, lRem, tRem); sparkle(tl, svg, 600, GY - 160, tRem + .2); kid.nod(tl, tRem + .2, 2); UNPOP(tl, bS, tRem + .6);
    fadeOut(tl, lRem, tLater - .3, .3); SHOW(tl, lLater, tLater); on(tl, tbl, tLater, .5); am.to(tl, tLater, .01, { x: 780, y: GY - 92 }); mom.fade(tl, tLater, .25, .6);
    kid.turn(tl, tGG - .4, 1); kid.pose(tl, tGG - .2, 'point', .3); kid.face(tl, tGG, 'talkh'); POP(tl, bG, tGG); fadeOut(tl, lLater, tGG + .5, .3);
  };

  // ── “谢谢”指的是什么东西？“对不起”呢？“救命”呢？——三张词卡浮着，一个人伸手想指，却指不到任何东西（问号）
  A.nopoint = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tS = OPT(AT, s, 'sorry', t0 + 1.6), tH = OPT(AT, s, 'help', tS + 1.2), tC = OPT(AT, s, 'cant', tH + 1.4);
    ground(svg, 120, 880, GY, { a: .34 });
    const p = person(svg, { x: 220, y: GY, h: 210, op: 0 }); p.face(tl, 0, 'neutral', .01);
    const card = (x, y, t, c) => { const g = g0(svg); mk('rect', { x: x - 80, y: y - 30, width: 160, height: 60, rx: 10, fill: 'rgba(14,13,16,.8)', stroke: c, 'stroke-width': 2.2 }, g); text(g, x, y + 10, t, { s: 28, c }); return g; };
    const cs = [card(470, 150, '谢谢', GOLD), card(650, 210, '对不起', COOL), card(830, 150, '救命', BADL)];
    const qs = [QM(svg, 470, 250, 40), QM(svg, 650, 300, 40), QM(svg, 830, 250, 40)];
    const lC = lab(svg, 560, GY + 34, '没办法指着一样东西说：这就是“谢谢”', { s: 24, c: WARM });
    p.show(tl, tE - .4, .7); p.breathe(tl, t0, tC + 6);
    [t0, tS, tH].forEach((t, i) => { tl.fromTo(cs[i], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .5, immediateRender: false }, t); });
    p.pose(tl, t0 + .2, 'point', .4); [t0, tS, tH].forEach((t, i) => p.to(tl, t + .3, .4, { head: [-6, 4, -6][i] }));
    tl.to(qs, { opacity: 1, duration: .3, stagger: .2 }, tC); p.face(tl, tC, 'worry'); p.pose(tl, tC + .2, 'shrug', .4); SHOW(tl, lC, tC + .1);
  };

  // ── 话语像工具箱里的工具：箱子打开，锤子、钳子、锯子、螺丝刀一样一样出来 → 各有各的用处
  A.toolbox = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tHa = OPT(AT, s, 'hammer', t0 + 1.6), tPl = OPT(AT, s, 'pliers', tHa + .8), tSa = OPT(AT, s, 'saw', tPl + .8), tSc = OPT(AT, s, 'screw', tSa + .8), tUse = OPT(AT, s, 'use', tSc + 1.2);
    const box = g0(svg); mk('path', { d: `M330,${GY} L670,${GY} L670,${GY - 90} L330,${GY - 90} Z M470,${GY - 90} L470,${GY - 112} L530,${GY - 112} L530,${GY - 90}`, fill: 'rgba(205,191,163,.15)', stroke: '#d9c9a8', 'stroke-width': 2.8 }, box);
    const lid = mk('path', { d: `M330,${GY - 90} L670,${GY - 90}`, stroke: GOLD, 'stroke-width': 3, opacity: 0 }, svg);
    const tool = (x, d, name) => { const g = g0(svg); mk('path', { d, fill: 'rgba(242,227,194,.12)', stroke: LIGHT, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, g); text(g, x, 290, name, { s: 22, c: SOFT }); return g; };
    const T = [
      tool(220, 'M200,230 L200,150 M178,140 L222,140 L222,162 L178,162 Z', '锤子'),
      tool(410, 'M394,232 L404,180 L392,150 M426,232 L416,180 L428,150 M404,180 L416,180', '钳子'),
      tool(590, 'M548,190 L640,170 L644,190 L552,210 Z M552,196 l8,8 l8,-10 l8,8 l8,-10 l8,8 l8,-10 l8,8 l8,-10 l8,8', '锯子'),
      tool(780, 'M780,240 L780,196 M772,196 L788,196 L786,150 L774,150 Z M778,150 L778,128 L782,128 L782,150', '螺丝刀'),
    ];
    const lUse = lab(svg, 500, 80, '话语，各有各的用处', { s: 28, c: GOLD });
    on(tl, box, tE - .4, .6); tl.to(lid, { opacity: 1, duration: .3 }, t0); tl.to(lid, { rotation: -24, svgOrigin: `330 ${GY - 90}`, duration: .6 }, t0 + .3);
    [tHa, tPl, tSa, tSc].forEach((t, i) => tl.fromTo(T[i], { opacity: 0, y: 120 }, { opacity: 1, y: 0, duration: .6, ease: 'back.out(1.6)', immediateRender: false }, t));
    SHOW(tl, lUse, tUse);
    tl.to(T[0], { rotation: -18, svgOrigin: '200 230', duration: .22, yoyo: true, repeat: 3 }, tUse + .3);
  };

  // ── 起名字：上面一团光，左边亮、右边暗，写上“昼”“夜”（神称光为昼，称暗为夜）→ 野地的走兽、空中的飞鸟一个一个到那人（亚当）面前，他给它们起名字
  A.naming8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tN = OPT(AT, s, 'night', t0 + 1.6), tAd = OPT(AT, s, 'adam', tN + 3), tNm = OPT(AT, s, 'name', tAd + 3), tIm = OPT(AT, s, 'image', tNm + 4);
    const day = mk('rect', { x: 120, y: 40, width: 380, height: 120, rx: 14, fill: 'rgba(255,236,190,.18)', opacity: 0 }, svg), night = mk('rect', { x: 500, y: 40, width: 380, height: 120, rx: 14, fill: 'rgba(30,34,60,.6)', opacity: 0 }, svg);
    const light = glow(svg, 500, 100, 90, { a: .7 });
    const tD = lab(svg, 310, 112, '昼', { s: 40, c: GOLD }), tNi = lab(svg, 690, 112, '夜', { s: 40, c: COOL });
    ground(svg, 100, 900, GY, { a: .34 });
    const adam = person(svg, { x: 250, y: GY, h: 210, op: 0, beard: true }); adam.face(tl, 0, 'smile', .01);
    const animal = (i) => { const g = g0(svg); if (i === 0) { mk('path', { d: 'M-40,-20 Q-36,-46 0,-46 Q30,-46 36,-24 L52,-36 L50,-14 L40,-6 L40,20 M-34,-20 L-34,20 M-14,-10 L-14,20 M20,-10 L20,20', fill: 'rgba(216,192,140,.25)', stroke: '#d8c08c', 'stroke-width': 2.4 }, g); }
      else if (i === 1) { const b = bird(g, 0, -30, 1.4); gsap.set(b, { opacity: 1 }); }
      else { mk('path', { d: 'M-46,-10 Q-40,-40 -6,-40 Q24,-40 34,-22 Q46,-34 54,-20 Q48,-8 40,-10 L40,20 M-40,-10 L-40,20 M-20,-4 L-20,20 M20,-4 L20,20 M-46,-14 L-60,-30', fill: 'rgba(242,227,194,.15)', stroke: LIGHT, 'stroke-width': 2.4 }, g); }
      return g; };
    const an = [animal(0), animal(1), animal(2)], names = ['牛', '鸟', '马'];
    const nm = names.map((t, i) => lab(svg, 0, 0, `“${t}”`, { s: 24, c: GOLD }));
    const lAd = lab(svg, 560, GY + 34, '都带到那人的面前，看他叫什么', { s: 24, c: WARM }), lIm = lab(svg, 560, GY + 34, '人照着那位会说话的神的形像造的', { s: 24, c: GOLD });
    on(tl, light, tE - .4, .8); on(tl, day, t0, .6); SHOW(tl, tD, t0 + .2); on(tl, night, tN, .6); SHOW(tl, tNi, tN + .2);
    tl.to([day, night, light, tD, tNi], { opacity: .25, duration: .8 }, tAd - .6);
    adam.show(tl, tAd - .5, .7); adam.breathe(tl, tAd, tIm + 6); SHOW(tl, lAd, tAd);
    an.forEach((a, i) => { const t = tAd + .6 + i * Math.max(1.2, (tNm - tAd + 2) / 3), m = mover(a, 900, GY - 20);
      tl.set(a, { opacity: 1 }, t); m.to(tl, t, 1, { x: 470 + i * 140 }, 'power2.out');
      tl.set(nm[i], { attr: { x: 470 + i * 140, y: GY - 96 } }, t); SHOW(tl, nm[i], t + 1); adam.talk(tl, t + 1, .6, 'talkh'); });
    adam.pose(tl, tNm, 'point', .4); fadeOut(tl, lAd, tIm - .3, .3); SHOW(tl, lIm, tIm);
  };

  // ── 先听了很久才开口：一个婴儿，四周的话（小气泡）一个一个飘进他的耳朵——一个月、半年、一年多——然后他说出第一个词
  A.listenfirst = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 380;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tY = OPT(AT, s, 'year', t0 + 2), tF = OPT(AT, s, 'first', tY + 1.5);
    const b = baby(svg, { x: 500, y: GY - 60, r: 30, rot: 90, face: 'look', op: 0 });
    const W = ['宝宝', '吃饭啦', '睡觉', '爸爸', '妈妈', '真乖', '抱抱', '看！'];
    const words = W.map((w, i) => { const a = i / W.length * Math.PI * 2, x = 500 + Math.cos(a) * 330, y = 200 + Math.sin(a) * 120; const e = label(svg, x, y, w, { s: 24, c: SOFT }); gsap.set(e, { opacity: 0 }); return [e, x, y]; });
    const clock = lab(svg, 500, GY + 50, '', { s: 22, c: SOFT });
    const months = ['一个月', '半年', '一年多'].map(t => lab(svg, 500, GY + 50, t, { s: 24, c: WARM }));
    const first = bubble(svg, 620, 160, 120, 56, 540, GY - 110, { t: '妈！', s: 28, c: GOLD, tc: GOLD });
    b.show(tl, tE - .4, .6);
    const span = Math.max(2.5, tF - tE - .4);
    words.forEach(([e, x, y], i) => { const t = t0 + i * span / W.length; tl.fromTo(e, { opacity: 0, x: 0, y: 0 }, { opacity: 1, duration: .3, immediateRender: false }, t); tl.to(e, { x: 500 - x, y: GY - 70 - y, opacity: 0, scale: .3, duration: 1, ease: 'power1.in' }, t + .4); });
    months.forEach((m, i) => { const t = t0 + i * span / 3; SHOW(tl, m, t); if (i < 2) fadeOut(tl, m, t + span / 3 - .2, .2); });
    fadeOut(tl, months[2], tF - .1, .2); b.face(tl, tF, 'wow'); POP(tl, first, tF + .1);
  };

  // ── 你出过国就知道：一句话都听不懂（气泡里是看不懂的字），可是人家对你笑，你懂；皱眉头，你懂；朝你招招手，你知道是叫你过去
  A.abroad = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tSm = OPT(AT, s, 'smile', t0 + 2), tFr = OPT(AT, s, 'frown', tSm + 1.4), tBe = OPT(AT, s, 'beckon', tFr + 1.4);
    ground(svg, 120, 880, GY, { a: .34 });
    const me = person(svg, { x: 320, y: GY, h: 210, op: 0 }), loc = person(svg, { x: 680, y: GY, h: 220, op: 0, f: -1, beard: true });
    me.face(tl, 0, 'worry', .01); loc.face(tl, 0, 'talk', .01);
    const bub = bubble(svg, 720, 150, 200, 58, 690, 206, { t: '¿Qué tal? Ça va?', s: 22, c: SOFT, tc: SOFT, font: 'Cormorant Garamond' });
    const q = QM(svg, 320, 160, 40);
    const tags = ['笑：你懂', '皱眉头：你懂', '招招手：叫你过去'].map(t => lab(svg, 500, GY + 34, t, { s: 24, c: GOLD }));
    me.show(tl, tE - .4, .6); loc.show(tl, tE - .3, .6); POP(tl, bub, t0); loc.talk(tl, t0, 1.4); tl.to(q, { opacity: 1, duration: .3 }, t0 + .6); me.breathe(tl, t0, tBe + 6);
    UNPOP(tl, bub, tSm - .4); fadeOut(tl, q, tSm - .3, .3);
    loc.face(tl, tSm, 'laugh'); me.face(tl, tSm + .4, 'smile'); SHOW(tl, tags[0], tSm);
    fadeOut(tl, tags[0], tFr - .3, .3); loc.face(tl, tFr, 'frown'); me.face(tl, tFr + .4, 'worry'); SHOW(tl, tags[1], tFr);
    fadeOut(tl, tags[1], tBe - .3, .3); loc.face(tl, tBe, 'smile'); loc.pose(tl, tBe, 'wave', .4); loc.waveHand(tl, tBe + .3, 1.6); SHOW(tl, tags[2], OPT(AT, s, 'come', tBe)); me.walk(tl, tBe + 1, 470, 1);
  };

  // ── 四样，很像小孩子（2×2 四格）：要求（张开手要抱抱）、保留（玩具紧紧抱在怀里）、拒绝（一勺青菜送到嘴边，头一扭）、逃避（陌生人来了，躲到妈妈腿后面）
  A.four = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 520);
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tA = OPT(AT, s, 'ask', t0 + 1), tK = OPT(AT, s, 'keep', tA + 2), tR = OPT(AT, s, 'refuse', tK + 2), tF = OPT(AT, s, 'flee', tR + 2);
    const NM = []; const cell = (x, y, name) => { const g = g0(svg); mk('rect', { x: x - 230, y: y - 120, width: 460, height: 240, rx: 14, fill: 'rgba(14,13,16,.45)', stroke: '#6f6658', 'stroke-width': 1.6 }, g); const nm = g0(svg); text(nm, x - 180, y - 84, name, { s: 26, c: GOLD }); NM.push(nm); ground(g, x - 200, x + 200, y + 100, { a: .3 }); return g; };
    const C = [[260, 130, '要求'], [740, 130, '保留'], [260, 390, '拒绝'], [740, 390, '逃避']].map(([x, y, n]) => cell(x, y, n));
    // 要求：小孩张开两只手；大人弯腰
    const k1 = person(C[0], { x: 200, y: 230, h: 100, kind: 'child', hair: true }); k1.face(tl, 0, 'smile', .01);
    const a1 = person(C[0], { x: 330, y: 230, h: 170, f: -1, hair: true, dress: true }); a1.face(tl, 0, 'smile', .01);
    // 保留：小孩把玩具抱在怀里，另一个孩子伸手
    const k2 = person(C[1], { x: 700, y: 230, h: 100, kind: 'child' }); k2.face(tl, 0, 'frown', .01);
    const toy = mk('rect', { x: 690, y: 166, width: 20, height: 20, rx: 4, fill: 'rgba(240,180,160,.4)', stroke: BADL, 'stroke-width': 2 }, C[1]);
    const k2b = person(C[1], { x: 820, y: 230, h: 96, kind: 'child', f: -1, hair: true }); k2b.face(tl, 0, 'look', .01);
    // 拒绝：一勺青菜送到嘴边，头一扭
    const k3 = person(C[2], { x: 220, y: 490, h: 100, kind: 'child', hair: true }); k3.face(tl, 0, 'neutral', .01);
    const spoon = mk('g', {}, C[2]); mk('path', { d: 'M330,420 L262,436 M262,436 Q252,440 254,432 Q256,426 266,428 Z', fill: 'rgba(159,211,154,.5)', stroke: GREEN, 'stroke-width': 2.2 }, spoon); const sm = mover(spoon, 0, 0);
    // 逃避：陌生人来了，孩子躲到妈妈腿后面
    const mom4 = person(C[3], { x: 700, y: 490, h: 170, hair: true, dress: true }); mom4.face(tl, 0, 'smile', .01);
    const k4 = person(C[3], { x: 770, y: 490, h: 96, kind: 'child', f: -1 }); k4.face(tl, 0, 'neutral', .01);
    const str = person(C[3], { x: 900, y: 490, h: 176, f: -1, beard: true }); str.face(tl, 0, 'smile', .01); gsap.set(str.outer, { opacity: 0 });
    tl.to(C, { opacity: 1, duration: .5, stagger: .12 }, tE - .4); [['nask', tA], ['nkeep', tK], ['nrefuse', tR], ['nflee', tF]].forEach(([k, d], i) => on(tl, NM[i], OPT(AT, s, k, d - .8), .4));
    k1.pose(tl, tA, 'up', .4); k1.hop(tl, tA + .3, 6, 2); a1.pose(tl, tA + .5, 'reach', .5);
    k2.pose(tl, tK, 'hug', .4); k2b.pose(tl, tK + .3, 'reach', .4); k2.turn(tl, tK + .5, -1); k2.face(tl, tK + .4, 'angry');
    sm.to(tl, tR, .5, { x: -10 }); k3.to(tl, tR + .5, .25, { head: -24 }); k3.face(tl, tR + .5, 'frown'); k3.turn(tl, tR + .7, -1);
    str.show(tl, tF, .5); str.walk(tl, tF, 860, .8); k4.walk(tl, tF + .3, 690, .7); k4.face(tl, tF + .3, 'worry');
  };

  // ── 各民族：一排不同的人手拉手（从一本造出万族）→ 巴别塔：话变乱了，气泡里是各种看不懂的字，人散开 → 启示录：各国各族的人站在光前，一同赞美（羔羊不画，只画宝座前的光）
  A.nations = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 460), GY = 420;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tB = OPT(AT, s, 'babel', t0 + 3), tR = OPT(AT, s, 'rev', tB + 3.5), tP = OPT(AT, s, 'praise', tR + 4);
    ground(svg, 60, 940, GY, { a: .34 });
    const X7 = [200, 300, 400, 500, 600, 700, 800], ppl = X7.map((x, i) => person(svg, { x, y: GY, h: 150 + (i % 3) * 14, op: 0, hair: i % 2 === 0, beard: i === 3, dress: i === 1 || i === 5 }));
    ppl.forEach((p, i) => p.face(tl, 0, 'smile', .01));
    const tower = stroke(svg, `M440,${GY - 160} L560,${GY - 160} L552,${GY - 200} L448,${GY - 200} Z M452,${GY - 200} L548,${GY - 200} L540,${GY - 236} L460,${GY - 236} Z M464,${GY - 236} L536,${GY - 236} L528,${GY - 266} L472,${GY - 266} Z`, { c: '#bfae92', w: 2.4 }); hide(tower);
    const scr = ['שָׁלוֹם', 'Ἀγάπη', 'Pax', '你好', 'سلام', 'Hallo'].map((t, i) => { const x = 160 + i * 140; return bubble(svg, x, 130 + (i % 2) * 40, 112, 50, X7[Math.min(6, i + 1)], GY - 170, { t, s: 22, c: SOFT, tc: SOFT, font: 'Noto Serif SC' }); });
    const light = glow(svg, 500, 70, 120, { rays: 12, a: .75, ray: .22 });
    const lOne = lab(svg, 500, GY + 34, '从一本造出万族的人', { s: 24, c: WARM }), lB = lab(svg, 500, GY + 34, '巴别塔：口音被变乱了', { s: 24, c: BADL }), lP = lab(svg, 500, GY + 34, '各国、各族、各民、各方，一同赞美', { s: 24, c: GOLD });
    ppl.forEach((p, i) => { p.show(tl, tE - .4 + i * .06, .5); p.pose(tl, t0, { a1: 60, e1: 0, a2: 60, e2: 0 }, .5); p.breathe(tl, t0, tP + 6); });
    SHOW(tl, lOne, OPT(AT, s, 'one', t0 + .3));
    fadeOut(tl, lOne, tB - .3, .3); on(tl, tower, tB - .2, .6); SHOW(tl, lB, OPT(AT, s, 'confuse', tB));
    scr.forEach((b, i) => POP(tl, b, tB + .3 + i * .2)); ppl.forEach((p, i) => { p.pose(tl, tB + .4, 'shrug', .4); p.face(tl, tB + .4, i % 2 ? 'frown' : 'worry'); p.walk(tl, tB + 1.2, X7[i] + (i - 3) * 30, .8); });
    scr.forEach(b => UNPOP(tl, b, tR - .5)); fadeOut(tl, [tower, lB], tR - .4, .4);
    on(tl, light, tR, 1.2); ppl.forEach((p, i) => { p.walk(tl, tR + .2, X7[i], .8); p.turn(tl, tR + .2, 1); p.pose(tl, tR + 1, 'up', .6); p.face(tl, tR + 1, 'happy'); });
    SHOW(tl, lP, tP); [300, 500, 700].forEach((x, i) => { const n = note(svg, x, 200, 34, GOLD); tl.fromTo(n, { opacity: 0, y: 30 }, { opacity: 1, y: -10, duration: .8, immediateRender: false }, tP + .3 + i * .3); tl.to(n, { opacity: 0, y: -60, duration: 1 }, tP + 1.2 + i * .3); });
  };

  // ── 字的次序：词卡“狗 咬 人”→ 换一换“人 咬 狗”（就是新闻了）；“饭饭 吃”→ 慢慢会说“我 要 吃 饭”
  A.wordorder = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420);
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tN = OPT(AT, s, 'news', t0 + 1.6), tF = OPT(AT, s, 'fanfan', tN + 2.4), tW = OPT(AT, s, 'want', tF + 2);
    const tile = (t, c = LIGHT) => { const g = mk('g', { opacity: 0 }, svg); mk('rect', { x: -50, y: -34, width: 100, height: 68, rx: 10, fill: 'rgba(14,13,16,.85)', stroke: c, 'stroke-width': 2.4 }, g); text(g, 0, 12, t, { s: 34, c }); return g; };
    const [dog, bite, man] = [tile('狗', '#d8c08c'), tile('咬', BADL), tile('人', COOL)]; const md = mover(dog, 380, 130), mb = mover(bite, 500, 130), mm = mover(man, 620, 130);
    const lN1 = lab(svg, 500, 220, '不是新闻', { s: 24, c: SOFT }), lN2 = lab(svg, 500, 220, '就是新闻了！', { s: 26, c: GOLD });
    const ff = [tile('饭饭', '#e8c48a'), tile('吃', BADL)]; const mf1 = mover(ff[0], 440, 310), mf2 = mover(ff[1], 560, 310);
    const want = ['我', '要', '吃', '饭'].map(t => tile(t, GREEN)); const mw = want.map((w, i) => mover(w, 320 + i * 120, 310));
    on(tl, [dog, bite, man], tE - .3, .5); SHOW(tl, lN1, t0 + .4);
    fadeOut(tl, lN1, tN - .3, .3); md.to(tl, tN, .7, { x: 620, y: 130 }); mm.to(tl, tN, .7, { x: 380, y: 130 }); SHOW(tl, lN2, tN + .6);
    on(tl, ff, tF, .5);
    fadeOut(tl, ff, tW - .2, .3); want.forEach((w, i) => tl.fromTo(w, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .4, immediateRender: false }, tW + i * .2));
  };

  // ── 勉强鼓动唇舌：一个人学外语，舌头不听使唤，憋得满脸通红（脸上泛红、冒汗）
  A.tongue = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 400), GY = 360;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tR = OPT(AT, s, 'red', t0 + 1.6);
    ground(svg, 250, 750, GY, { a: .34 });
    const p = person(svg, { x: 500, y: GY, h: 230, op: 0 }); p.face(tl, 0, 'worry', .01);
    const b = bubble(svg, 650, 120, 200, 56, 560, 160, { t: 'Th… th… thank…', s: 22, c: COOL, tc: COOL, font: 'Cormorant Garamond' });
    const hd = p.headAt(), red = mk('circle', { cx: hd[0], cy: hd[1], r: p.HR * 1.02, fill: 'rgba(224,112,92,.45)', opacity: 0 }, svg);
    const lR = lab(svg, 500, GY + 34, '舌头不听使唤，憋得满脸通红', { s: 24, c: BADL });
    p.show(tl, tE - .4, .6); p.breathe(tl, t0, tR + 5); POP(tl, b, t0); p.talk(tl, t0, 2); p.shakeBody(tl, t0 + .5, 1.6, .5);
    tl.to(red, { opacity: 1, duration: 1 }, tR); p.sweat(tl, tR + .3, 1.5); SHOW(tl, lR, tR);
  };

  // ── 求主教导我们祷告：几个门徒围着，向前面的一团光（主不画成人）；一卷纸展开，写着“我们在天上的父……”→ 一遍一遍地念主祷文、读诗篇（纸翻了一页又一页）
  A.teachpray = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tAsk = OPT(AT, s, 'ask', t0 + 1.5), tTa = OPT(AT, s, 'taught', tAsk + 3), tAg = OPT(AT, s, 'again', tTa + 3);
    ground(svg, 100, 900, GY, { a: .34 });
    const light = glow(svg, 760, 180, 110, { rays: 10, a: .7, ray: .2 });
    const D = [240, 360, 480].map((x, i) => person(svg, { x, y: GY, h: 200 + (i % 2) * 14, op: 0, beard: i !== 1, hair: i === 1 }));
    D.forEach(p => p.face(tl, 0, 'look', .01));
    const ask = bubble(svg, 380, 150, 280, 60, 480, 214, { t: '求主教导我们祷告', s: 24, c: WARM, tc: WARM });
    const scroll = g0(svg); mk('rect', { x: 540, y: 250, width: 280, height: 120, rx: 6, fill: 'rgba(246,239,224,.12)', stroke: '#d9c9a8', 'stroke-width': 2.2 }, scroll);
    ['我们在天上的父，', '愿人都尊你的名为圣……'].forEach((t, i) => text(scroll, 680, 296 + i * 38, t, { s: 21, c: LIGHT }));
    const loops = lab(svg, 500, GY + 34, '一遍一遍地诵读主祷文，一遍一遍地读诗篇', { s: 24, c: GOLD });
    on(tl, light, tE - .4, 1); D.forEach((p, i) => { p.show(tl, tE - .3 + i * .1, .6); p.breathe(tl, t0, tAg + 6); });
    POP(tl, ask, tAsk); D[2].talk(tl, tAsk, 1.6); D[2].pose(tl, tAsk, 'open', .4);
    UNPOP(tl, ask, tTa - .3); on(tl, scroll, tTa, .6); D.forEach(p => p.pose(tl, tTa + .2, 'pray', .6));
    SHOW(tl, loops, tAg); tl.to(scroll, { opacity: .4, duration: .4, yoyo: true, repeat: 5 }, tAg + .3); D.forEach((p, i) => p.talk(tl, tAg + .2 + i * .15, 2.4));
  };

  // ── 从“我要”到“不要成就我的意思”：一个小孩，气泡一个接一个“我要！”“我要！”→ 一条长长的路 → 路的那头，一个大人跪在光前：“不要成就我的意思，只要成就你的意思”
  A.iwant = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tW = OPT(AT, s, 'want', t0 + 1.4), tD = OPT(AT, s, 'deep', tW + 2.4), tPa = OPT(AT, s, 'path', tD + 4);
    ground(svg, 60, 940, GY, { a: .34 });
    const kid = person(svg, { x: 170, y: GY, h: 130, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'talkf', .01);
    const ws = [0, 1, 2].map(i => bubble(svg, 150 + i * 70, 150 + (i % 2) * 40, 100, 50, 186, GY - 120, { t: '我要！', s: 24, c: BADL, tc: BADL, kind: i === 2 ? 'shout' : 'say' }));
    const road = pen(svg, `M230,${GY + 6} C380,${GY - 30} 560,${GY + 30} 700,${GY - 4}`, { c: '#8f8270', w: 2.4, go: .15 }); hide(road);
    const light = glow(svg, 840, 120, 100, { rays: 10, a: .7, ray: .2 });
    const ad = person(svg, { x: 780, y: GY, h: 220, op: 0, f: 1 }); ad.pose(tl, 0, 'kneelPray', .01); ad.face(tl, 0, 'sad', .01);
    const th = bubble(svg, 640, 200, 300, 60, 740, 250, { t: '不要成就我的意思……', s: 22, c: GOLD, tc: GOLD });
    const lW = lab(svg, 200, GY + 34, '用得最多的：“我要”', { s: 22, c: BADL }), lPa = lab(svg, 500, 70, '这一段路，比学说话要长得多', { s: 26, c: WARM });
    kid.show(tl, tE - .4, .6); kid.breathe(tl, t0, tPa + 6);
    ws.forEach((b, i) => { POP(tl, b, tW + i * .5); }); kid.talk(tl, tW, 1.6, 'talkf'); kid.hop(tl, tW + .4, 8, 2); SHOWB(tl, lW, tW + .2, tD - .3);
    ws.forEach(b => UNPOP(tl, b, tD - .4)); fadeOut(tl, lW, tD - .3, .3);
    drawOn(tl, road, tD, 1.4); on(tl, light, tD + .6, 1); ad.show(tl, tD + 1, .7); POP(tl, th, OPT(AT, s, 'notmine', tD + 1.6)); ad.breathe(tl, tD, tPa + 6);
    SHOW(tl, lPa, tPa);
  };

  // ── 小船从平静的港口开出去，开到大海上：浪一条比一条大，船越摇越厉害（翻复动荡，风浪很大的）
  A.boat = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), SEA = 330;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tH = OPT(AT, s, 'harbor', t0 + 1.4), tS = OPT(AT, s, 'sea', tH + 2);
    const pier = stroke(svg, `M60,${SEA - 10} L220,${SEA - 10} M80,${SEA - 10} L80,${SEA + 40} M140,${SEA - 10} L140,${SEA + 40} M200,${SEA - 10} L200,${SEA + 40}`, { c: '#bfae92', w: 3 }); hide(pier);
    const W = [0, 1, 2].map(i => { const e = mk('path', { d: waveD(40, 960, SEA + 10 + i * 34, 2, 0, 8), fill: 'none', stroke: i ? '#7f97b4' : COOL, 'stroke-width': 2.4, opacity: 0 }, svg); return e; });
    const bt = boatG(svg, 1); const bm = mover(bt, 250, SEA - 4);
    const lH = lab(svg, 200, 80, '平静的港口', { s: 24, c: WARM }), lS = lab(svg, 700, 80, '大海：风浪很大', { s: 26, c: COOL });
    on(tl, [pier, ...W], tE - .4, .6); tl.to(bt, { opacity: 1, duration: .6 }, tE - .3); SHOW(tl, lH, tH - .4);
    bm.to(tl, tH, Math.max(2, tS - tH + 1.6), { x: 700 }, 'power1.inOut');
    const st = { a: 2, ph: 0 };
    tl.to(st, { a: 26, ph: Math.PI * 10, duration: Math.max(3, tS - tH + 4), ease: 'power1.in', onUpdate: () => W.forEach((w, i) => w.setAttribute('d', waveD(40, 960, SEA + 10 + i * 34, st.a * (1 - i * .2), st.ph + i, 8))) }, tH);
    tl.to(bm.st, { r: 12, duration: .6, yoyo: true, repeat: 7, ease: 'sine.inOut', onUpdate: bm.draw }, tS);
    tl.to(bm.st, { y: SEA - 26, duration: .45, yoyo: true, repeat: 9, ease: 'sine.inOut', onUpdate: bm.draw }, tS);
    fadeOut(tl, lH, tS - .3, .3); SHOW(tl, lS, tS);
  };

  // ── 人和人之间的事，大多是用话做的：五个小场面一个接一个——讲道理、吵架、说谎、奉承、在背后议论人
  A.words = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const keys = ['reason', 'fight', 'lie', 'flatter', 'gossip'], names = ['讲道理', '吵架', '说谎', '奉承', '在背后议论人'];
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at); let tp = t0 + 1; const T = keys.map(k => (tp = OPT(AT, s, k, tp + 1.2)));
    ground(svg, 80, 920, GY, { a: .34 });
    const a = person(svg, { x: 380, y: GY, h: 210, op: 0 }), b = person(svg, { x: 620, y: GY, h: 210, op: 0, f: -1, hair: true }), c = person(svg, { x: 820, y: GY, h: 200, op: 0, f: -1, beard: true });
    const say = [
      bubble(svg, 300, 150, 190, 56, 400, 206, { t: '你听我说……', s: 22, c: WARM, tc: WARM }),
      bubble(svg, 700, 150, 170, 60, 640, 206, { t: '你才不对！', s: 22, c: BADL, tc: BADL, kind: 'shout' }),
      bubble(svg, 300, 150, 190, 56, 400, 206, { t: '不是我干的', s: 22, c: '#d8c08c', tc: '#d8c08c' }),
      bubble(svg, 300, 150, 200, 56, 400, 206, { t: '您真是了不起！', s: 22, c: '#f0b4be', tc: '#f0b4be' }),
      bubble(svg, 720, 150, 200, 56, 800, 206, { t: '（悄悄）你知道吗…', s: 20, c: SOFT, tc: SOFT }),
    ];
    const tags = names.map(n => lab(svg, 500, GY + 34, n, { s: 26, c: GOLD }));
    a.show(tl, tE - .4, .6); b.show(tl, tE - .3, .6); [a, b].forEach(p => p.breathe(tl, t0, T[4] + 6));
    T.forEach((t, i) => {
      if (i < 4) SHOWB(tl, tags[i], t, (T[i + 1] || t + 2) - .3); else SHOW(tl, tags[i], t); POP(tl, say[i], t + .1); if (i < 4) fadeOut(tl, tags[i], (T[i + 1] || t + 2) - .3, .3); if (i < 4) UNPOP(tl, say[i], (T[i + 1] || t + 2) - .4);
    });
    a.gesture(tl, T[0], 1.2); b.face(tl, T[1], 'angry'); a.face(tl, T[1], 'angry'); b.gesture(tl, T[1], 1.2, 1.4); a.face(tl, T[2], 'worry'); a.face(tl, T[3], 'grin'); a.pose(tl, T[3], 'bow', .4); b.face(tl, T[3], 'smile');
    c.show(tl, T[4] - .3, .5); b.turn(tl, T[4], 1); b.pose(tl, T[4], 'face', .4); a.pose(tl, T[4], 'stand', .4); a.face(tl, T[4], 'neutral'); b.face(tl, T[4], 'talk');
  };

  // ── 舌头是最小的：一点点火星落进树林，一棵、两棵、整片树林烧起来
  A.sparkfire = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tF = OPT(AT, s, 'fire', t0 + 2.4);
    ground(svg, 80, 920, GY, { a: .34 });
    const trees = [180, 270, 360, 450, 540, 630, 720, 810].map((x, i) => { const g = g0(svg); mk('path', { d: `M${x},${GY} L${x},${GY - 40} M${x - 34},${GY - 40} L${x},${GY - 150 - (i % 3) * 20} L${x + 34},${GY - 40} Z`, fill: 'rgba(120,160,120,.18)', stroke: '#8fae8a', 'stroke-width': 2.2 }, g); return g; });
    const spark = mk('circle', { cx: 120, cy: 120, r: 5, fill: '#ffd28a', opacity: 0 }, svg);
    const flames = [180, 270, 360, 450, 540, 630, 720, 810].map((x, i) => { const e = mk('path', { d: `M${x - 26},${GY - 30} Q${x - 30},${GY - 100} ${x},${GY - 150} Q${x + 30},${GY - 100} ${x + 26},${GY - 30} Z`, fill: 'rgba(240,140,80,.45)', stroke: '#f0a060', 'stroke-width': 2, opacity: 0 }, svg); return e; });
    const lS = lab(svg, 500, 70, '舌头在百体里也是最小的', { s: 24, c: WARM }), lF = lab(svg, 500, GY + 34, '最小的火能点着最大的森林', { s: 26, c: BADL });
    tl.to(trees, { opacity: 1, duration: .5, stagger: .06 }, tE - .4); SHOW(tl, lS, t0);
    tl.fromTo(spark, { opacity: 0, attr: { cx: 120, cy: 100 } }, { opacity: 1, attr: { cx: 180, cy: GY - 60 }, duration: 1.2, ease: 'power1.in', immediateRender: false }, tF - 1);
    flames.forEach((f, i) => { const t = tF + i * .25; tl.fromTo(f, { opacity: 0, scale: .3, transformOrigin: '50% 100%' }, { opacity: 1, scale: 1, duration: .5, immediateRender: false }, t); tl.to(f, { scaleY: 1.12, duration: .3, yoyo: true, repeat: 9, transformOrigin: '50% 100%' }, t + .5); });
    tl.to(trees, { opacity: .3, duration: 1.6, stagger: .25 }, tF + .3); SHOW(tl, lF, tF);
  };

  // ── 同一条舌头：小孩刚学会叫“妈妈”（心飘起来）→ 过不了几年：花瓶碎在地上，大一点的孩子背着手说“不是我”
  A.onetongue = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tM = OPT(AT, s, 'mama', t0 + 1.2), tL = OPT(AT, s, 'lie', tM + 2.4), tS = OPT(AT, s, 'school', tL + 3);
    ground(svg, 80, 920, GY, { a: .34 });
    const b = baby(svg, { x: 260, y: GY - 80, r: 26, rot: 90, face: 'smile', op: 0 });
    const ma = bubble(svg, 330, 200, 120, 56, 290, 270, { t: '妈妈', s: 26, c: '#f0b4be', tc: '#f0b4be' });
    const kid = person(svg, { x: 680, y: GY, h: 160, kind: 'child', hair: true, op: 0 }); kid.face(tl, 0, 'neutral', .01);
    const vase = g0(svg); mk('path', { d: `M560,${GY} L572,${GY - 8} L586,${GY} M594,${GY} L604,${GY - 12} L612,${GY - 2} M548,${GY - 4} L556,${GY - 14}`, fill: 'none', stroke: '#d8c08c', 'stroke-width': 2.4 }, vase);
    const lie = bubble(svg, 780, 170, 150, 56, 700, 236, { t: '不是我', s: 26, c: BADL, tc: BADL });
    const lM = lab(svg, 260, GY + 34, '刚学会叫“妈妈”', { s: 22, c: WARM }), lL = lab(svg, 680, GY + 34, '过不了几年，一下子就学会了说谎', { s: 22, c: BADL });
    const arrow = pen(svg, `M380,${GY - 120} L540,${GY - 120}`, { c: '#8f8270', w: 2, go: .2 }); hide(arrow); const tip = pen(svg, tipD([540, GY - 120, 0], 12), { c: '#8f8270', w: 2, go: .2 }); hide(tip);
    b.show(tl, tE - .4, .6); POP(tl, ma, tM); hearts(tl, svg, 260, GY - 140, tM + .2, 3); SHOW(tl, lM, tM + .1);
    drawOn(tl, arrow, tL - .8, .5); drawOn(tl, tip, tL - .3, .2);
    kid.show(tl, tL - .4, .6); on(tl, vase, tL - .3, .4); kid.pose(tl, tL, 'cross', .4); kid.face(tl, tL, 'grin'); POP(tl, lie, tL + .2); SHOW(tl, lL, tL + .1); kid.breathe(tl, tL, tS + 6);
  };

  // ── 叫风浪平静：小船在大浪里，门徒（人）吓坏了，眼看就要沉了 → 上面一道光（主不画成人）：“住了吧！静了吧！”→ 浪一下子平了，大大地平静
  A.calm = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), SEA = 330;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tSk = OPT(AT, s, 'sink', t0 + 2), tRb = OPT(AT, s, 'rebuke', tSk + 2), tC = OPT(AT, s, 'calm', tRb + 2.4);
    const W = [0, 1, 2].map(i => mk('path', { d: waveD(40, 960, SEA + 10 + i * 34, 24, i, 8), fill: 'none', stroke: i ? '#7f97b4' : COOL, 'stroke-width': 2.4, opacity: 0 }, svg));
    const bt = boatG(svg, 1.1); const bm = mover(bt, 500, SEA - 10);
    const sailors = [-30, 20].map((dx, i) => { const p = person(bt, { x: dx, y: -2, h: 70, beard: i === 0, hair: i === 1 }); p.face(tl, 0, 'worry', .01); return p; });
    const light = glow(svg, 500, 70, 120, { rays: 12, a: .8, ray: .24 });
    const word = bubble(svg, 500, 170, 260, 60, 500, 120, { t: '住了吧！静了吧！', s: 26, c: GOLD, tc: GOLD });
    const lSk = lab(svg, 500, 60, '眼看就要沉了', { s: 26, c: COOL }), lC = lab(svg, 500, 412, '风就止住，大大地平静了', { s: 26, c: GOLD });
    const st = { a: 24, ph: 0 };
    on(tl, W, tE - .4, .6); tl.to(bt, { opacity: 1, duration: .6 }, tE - .3);
    tl.to(st, { ph: Math.PI * 12, duration: Math.max(3, tRb - t0 + 1), ease: 'none', onUpdate: () => W.forEach((w, i) => w.setAttribute('d', waveD(40, 960, SEA + 10 + i * 34, st.a * (1 - i * .2), st.ph + i, 8))) }, tE - .3);
    tl.to(bm.st, { r: 14, duration: .5, yoyo: true, repeat: Math.max(3, Math.round((tRb - t0) / .5)), ease: 'sine.inOut', onUpdate: bm.draw }, t0);
    SHOW(tl, lSk, tSk); sailors.forEach(p => p.pose(tl, tSk, 'up', .4));
    fadeOut(tl, lSk, tRb - .3, .3); on(tl, light, tRb - .3, .8); POP(tl, word, OPT(AT, s, 'peace', tRb));
    tl.to(st, { a: 1.5, duration: 1.4, ease: 'power2.out', onUpdate: () => W.forEach((w, i) => w.setAttribute('d', waveD(40, 960, SEA + 10 + i * 34, st.a * (1 - i * .2), st.ph + i, 8))) }, tC);
    tl.to(bm.st, { r: 0, duration: 1, ease: 'power2.out', onUpdate: bm.draw }, tC); sailors.forEach(p => { p.pose(tl, tC + .4, 'stand', .5); p.face(tl, tC + .4, 'wow'); });
    UNPOP(tl, word, tC + 1.4); SHOW(tl, lC, tC + .2);
  };

  // ── 造就人的话：好话一块一块砖垒起来，墙越砌越高；污秽的话一出口，砖就掉下来
  A.buildup = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tB = OPT(AT, s, 'bad', t0 + 1.4), tG = OPT(AT, s, 'good', tB + 2.4), tBe = OPT(AT, s, 'benefit', tG + 2.4);
    ground(svg, 200, 800, GY, { a: .34 });
    const bad = g0(svg); mk('path', { d: `M300,${GY - 120} l30,-14 l30,14 M318,${GY - 126} l16,-22`, fill: 'none', stroke: BADL, 'stroke-width': 2.4 }, bad);
    const words = ['谢谢你', '辛苦了', '我为你祷告', '你做得好', '对不起'];
    const bricks = words.map((w, i) => { const g = mk('g', { opacity: 0 }, svg), x = 420 + (i % 2) * 60 + (i > 1 && i < 4 ? -30 : 0), y = GY - 40 - i * 46;
      mk('rect', { x: x - 80, y, width: 160, height: 40, rx: 4, fill: 'rgba(216,192,140,.22)', stroke: '#d8c08c', 'stroke-width': 2.2 }, g); text(g, x, y + 28, w, { s: 21, c: LIGHT }); return g; });
    const lB = lab(svg, 300, GY + 34, '污秽的言语一句不可出口', { s: 22, c: BADL }), lG = lab(svg, 640, GY + 34, '随事说造就人的好话', { s: 22, c: GOLD }), lBe = lab(svg, 500, 60, '叫听见的人得益处', { s: 26, c: GOLD });
    const sp = person(svg, { x: 240, y: GY, h: 200, op: 0 }); sp.face(tl, 0, 'talk', .01); sp.show(tl, tE - .3, .6); sp.breathe(tl, tE, tBe + 6); sp.talk(tl, tG, 2.4, 'talkh'); sp.face(tl, tG + 2.5, 'smile');
    on(tl, bad, tB, .5); SHOW(tl, lB, tB);
    bricks.forEach((b, i) => tl.fromTo(b, { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: .5, ease: 'bounce.out', immediateRender: false }, tG + i * .45)); SHOW(tl, lG, tG);
    SHOW(tl, lBe, tBe); sparkle(tl, svg, 450, GY - 260, tBe + .3);
  };

  // ── 最后一个问题：一架天平，左边“我要”，右边“谢谢”——我说得最多的，是哪一个？
  A.wantthanks = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tW = OPT(AT, s, 'want', t0 + 1.4), tT = OPT(AT, s, 'thanks', tW + 1.2);
    const post = stroke(svg, `M500,${GY} L500,${GY - 220} M440,${GY} L560,${GY}`, { c: '#bfae92', w: 3 }); hide(post);
    const beam = mk('g', { opacity: 0 }, svg), bmv = mover(beam, 500, GY - 220);
    mk('path', { d: 'M-220,0 L220,0 M-220,0 L-260,90 M-220,0 L-180,90 M220,0 L180,90 M220,0 L260,90 M-280,90 L-160,90 M160,90 L280,90', fill: 'none', stroke: '#d9c9a8', 'stroke-width': 2.6 }, beam);
    const w = label(beam, -220, 76, '我要', { s: 30, c: BADL }), t = label(beam, 220, 76, '谢谢', { s: 30, c: GOLD }); gsap.set([w, t], { opacity: 0 });
    const q = QM(svg, 500, 100, 50);
    on(tl, [post, beam], tE - .4, .6); tl.to(w, { opacity: 1, duration: .4 }, tW); bmv.to(tl, tW + .2, .8, { r: -8 }, 'sine.inOut');
    tl.to(t, { opacity: 1, duration: .4 }, tT); bmv.to(tl, tT + .2, .8, { r: 6 }, 'sine.inOut'); bmv.to(tl, tT + 1.2, 1.4, { r: 0 }, 'sine.inOut'); tl.to(q, { opacity: 1, duration: .4 }, tT + 1);
  };

  // ── 下一次（第九章）：孩子被送进学校，书读不好就挨打 → 他跪下祷告，求神让他别挨打 → 神没有答应（光没有变）→ 旁边的大人在笑
  A.nextschool = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 400;
    const tE = Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西，不空着
    const t0 = AT(s.at), tB = OPT(AT, s, 'beat', t0 + 1.6), tP = OPT(AT, s, 'pray', tB + 2), tN = OPT(AT, s, 'no', tP + 2), tL = OPT(AT, s, 'laugh', tN + 1.4);
    ground(svg, 80, 920, GY, { a: .34 });
    const dk = desk(svg, 300, 430, GY - 70, GY); hide(dk);
    const kid = person(svg, { x: 360, y: GY, h: 150, kind: 'child', op: 0 }); kid.face(tl, 0, 'worry', .01); kid.pose(tl, 0, 'sit', .01);
    const tch = person(svg, { x: 560, y: GY, h: 230, op: 0, f: -1, beard: true }); tch.face(tl, 0, 'frown', .01);
    const rod = mk('path', { d: 'M0,0 L-80,-70', stroke: '#bfae92', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0 }, svg);
    const light = glow(svg, 200, 70, 90, { a: .6 });
    const pray = bubble(svg, 200, 190, 220, 56, 300, 260, { t: '求你让我别挨打', s: 22, c: WARM, tc: WARM });
    const adults = [760, 860].map((x, i) => { const p = person(svg, { x, y: GY, h: 210, op: 0, f: -1, hair: i === 1, beard: i === 0 }); p.face(tl, 0, 'laugh', .01); return p; });
    const lB = lab(svg, 460, 70, '书读不好，就挨打', { s: 24, c: BADL }), lN = lab(svg, 460, 70, '神没有答应他', { s: 24, c: COOL }), lL = lab(svg, 760, GY + 34, '大人们在旁边笑', { s: 22, c: SOFT });
    on(tl, dk, tE - .4, .5); kid.show(tl, tE - .4, .6); tch.show(tl, tE - .3, .6);
    const h = tch.handAt(); tl.set(rod, { attr: { transform: `translate(${h[0]},${h[1]})` } }, tB); on(tl, rod, tB, .3); tch.pose(tl, tB, 'up', .3); tl.to(rod, { rotation: 40, svgOrigin: '0 0', duration: .2, yoyo: true, repeat: 3 }, tB + .3); kid.shakeBody(tl, tB + .3, 1, .8); kid.face(tl, tB + .3, 'cry'); SHOW(tl, lB, tB);
    fadeOut(tl, [lB, rod], tP - .3, .3); kid.pose(tl, tP, 'kneelPray', .6); kid.face(tl, tP, 'sad'); on(tl, light, tP, .8); POP(tl, pray, tP + .4);
    SHOW(tl, lN, tN); UNPOP(tl, pray, tN + .6);
    adults.forEach((p, i) => { p.show(tl, tL - .3 + i * .1, .5); p.shakeBody(tl, tL, 2.4); }); haha(tl, svg, 810, GY - 260, tL, 2.4); SHOW(tl, lL, tL);
  };
})();
