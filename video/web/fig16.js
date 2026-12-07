// 第十四讲（卷一第九章 · 求你保佑我在学校中不受夏楚）里每一个例子的火柴人动画。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13.js（window.FIG13H）的画法；挂到 window.ANIMS 上，场景表 self16_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成鸽子、羔羊：只画成光（glow）。比方和圣经故事里的人（孩子、老师、父母、亚当、坡旅甲）照常画成人。
// 字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面，不空等。
// 这一讲新画的小东西（教鞭、床、窗外的月亮、球、火、手机、沙发、梯子、石头路、罗马式的学堂、骰子……）导出成 window.FIG16H，后面几讲也用。
(function () {
  const { mk, text, DRAW, SHOW, GOLD } = window.AH;
  const { person, pen, ground, glow, bubble, POP, UNPOP, hearts, sparkle, label, rgba, WARM, base, OPT, haha, desk, chair } = window.FIG;
  const { hide, fadeOut, lab, X, OK, QM, table, mover, heartG } = window.FIG13H;
  const A = window.ANIMS;
  const COOL = '#c9d6ea', BADL = '#f0b4a0', LIGHT = '#f2e3c2', SOFT = '#b5aa96', GREEN = '#9fd39a', RED = '#e0705c', WOOD = '#bfae92', STONE = '#9aa3a6';
  const drawOn = (tl, e, t, d = .6) => { tl.set(e, { opacity: 1 }, t); DRAW(tl, e, t, d); };
  const on = (tl, els, t, d = .6) => tl.to(els, { opacity: 1, duration: d }, t);
  const g0 = (par, x = 0, y = 0) => mk('g', { opacity: 0, transform: `translate(${x},${y})` }, par);
  const tEnter = (AT, s) => Math.min(AT(s.at), OPT(AT, s, 'enter', AT(s.at)));   // 这一场开始的时刻：画面从这时就有东西
  const P = (par, d, o = {}) => mk('path', { d, fill: o.fill || 'none', stroke: o.c || WOOD, 'stroke-width': o.w || 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(o.dash ? { 'stroke-dasharray': o.dash } : {}), opacity: o.op ?? 1 }, par);

  // ── 小东西 ──
  // 教鞭：握的那头在原点，沿 +x 伸出去（hold(…, 1, 0, 0, 角度, 1) 跟着小臂转）
  const ROD_REST = { a1: 24, e1: 112 };   // 教鞭竖着拿在手里（不指着孩子）
  // 拿在手里、要跟着小臂转的东西：person.hold 只会转带 .st/.draw 的元素
  const held = g => { g.st = { x: 0, y: 0, rot: 0 }; g.draw = () => g.setAttribute('transform', `translate(${g.st.x.toFixed(1)},${g.st.y.toFixed(1)}) rotate(${(g.st.rot || 0).toFixed(1)})`); return g; };
  const rodG = (par, L = 120) => { const g = held(mk('g', {}, par)); P(g, `M0,0 L${L},0`, { c: '#d9b87c', w: 4.2 }); return g; };
  // 床（侧面）：床头在左；top 是床面高度。枕头放在床头边
  const bedG = (par, x0, x1, top, gy) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x0},${gy} L${x0},${top - 70} M${x0},${top} L${x1},${top} M${x1},${gy} L${x1},${top - 26} M${x0},${top + 20} L${x1},${top + 20}`, { w: 3.4 });
    mk('rect', { x: x0 + 10, y: top - 26, width: 76, height: 24, rx: 12, fill: 'rgba(242,227,194,.12)', stroke: LIGHT, 'stroke-width': 2 }, g);
    return g; };
  // 被子：盖住从胸口到脚
  const quiltG = (par, x0, x1, top) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x0},${top} Q${x0 + 10},${top - 38} ${x0 + 60},${top - 40} L${x1 - 30},${top - 34} Q${x1},${top - 30} ${x1},${top} Z`, fill: 'rgba(30,30,44,.96)', stroke: '#a9b6cc', 'stroke-width': 2.4 }, g);
    P(g, `M${x0 + 80},${top - 30} Q${x0 + 140},${top - 18} ${x0 + 200},${top - 32}`, { c: '#7d889c', w: 1.6 });
    return g; };
  // 合起来的两只手（躺着的时候放在被子上）
  const prayHands = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0, transform: `translate(${x},${y}) scale(${s})` }, par);
    mk('path', { d: 'M0,0 C-7,-6 -8,-22 -2,-34 Q0,-37 2,-34 C8,-22 7,-6 0,0 Z M0,-34 L0,-2', fill: 'rgba(241,232,214,.25)', stroke: LIGHT, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g); return g; };
  // 窗户，窗外一弯月亮几颗星
  const winMoon = (par, x, y, w = 140, h = 120) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 4, fill: 'rgba(16,20,36,.75)', stroke: WOOD, 'stroke-width': 2.6 }, g);
    const mx = x + w * .18, my = y - h * .2;
    mk('path', { d: `M${mx},${my - 16} A16,16 0 1 0 ${mx},${my + 16} A12,12 0 1 1 ${mx},${my - 16} Z`, fill: 'rgba(255,236,190,.55)', stroke: '#ffe7b0', 'stroke-width': 1.6 }, g);
    [[-.3, -.25], [-.1, .2], [.3, .28], [-.35, .3]].forEach(([dx, dy]) => mk('circle', { cx: x + dx * w, cy: y + dy * h, r: 1.8, fill: '#f6edd8' }, g));
    P(g, `M${x},${y - h / 2} L${x},${y + h / 2} M${x - w / 2},${y} L${x + w / 2},${y}`, { c: '#8f8270', w: 2 });
    return g; };
  // 球（中心在原点，用 mover 移动、转）
  const ballG = (par, r = 16) => { const g = mk('g', { opacity: 0 }, par);
    mk('circle', { cx: 0, cy: 0, r, fill: 'rgba(240,180,140,.32)', stroke: '#f0b48c', 'stroke-width': 2.4 }, g);
    P(g, `M${-r},0 Q0,${-r * .6} ${r},0 M0,${-r} Q${r * .5},0 0,${r}`, { c: '#f0b48c', w: 1.8 }); return g; };
  // 火：一排火苗（底边在 gy），flicker 让它一直跳
  const flameD = (x, y, w, h) => `M${x},${y - h} C${x + w * .5},${y - h * .55} ${x + w * .65},${y - h * .2} ${x + w * .45},${y} Q${x},${y + h * .12} ${x - w * .45},${y} C${x - w * .65},${y - h * .2} ${x - w * .5},${y - h * .55} ${x},${y - h} Z`;
  const fireG = (par, x, gy, n = 7, W = 200, H = 120) => { const g = mk('g', { opacity: 0 }, par), fl = [];
    for (let i = 0; i < n; i++) { const fx = x - W / 2 + W * (i + .5) / n, fh = H * (.55 + .45 * Math.sin(i * 1.7 + 1) ** 2);
      fl.push(mk('path', { d: flameD(fx, gy, W / n * 1.6, fh), fill: i % 2 ? 'rgba(240,150,70,.32)' : 'rgba(250,205,110,.28)', stroke: i % 2 ? '#f0a050' : '#f6c870', 'stroke-width': 2 }, g)); }
    return { g, fl }; };
  const flicker = (tl, F, t0, t1) => F.fl.forEach((p, i) => tl.to(p, { scaleY: 1.2, scaleX: .88, transformOrigin: '50% 100%', duration: .2 + (i % 3) * .06, yoyo: true, repeat: Math.max(1, Math.round((t1 - t0) / .5)) * 2 - 1, ease: 'sine.inOut' }, t0 + i * .05));
  // 手机 / 游戏机：一块发亮的屏（中心 (x, y)）
  const screenG = (par, x, y, w = 44, h = 70, o = {}) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 6, fill: 'rgba(14,16,24,.9)', stroke: o.c || '#cfd8e8', 'stroke-width': 2.2 }, g);
    const lit = mk('rect', { x: x - w / 2 + 4, y: y - h / 2 + 5, width: w - 8, height: h - 10, rx: 3, fill: rgba(o.lit || '#9fc6ff', .25) }, g);
    g._lit = lit; return g; };
  // 沙发（侧面，朝右坐）
  const sofaG = (par, x0, x1, seat, gy) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x0},${gy} L${x0},${seat - 70} Q${x0},${seat - 84} ${x0 + 16},${seat - 84} L${x0 + 30},${seat - 84} L${x0 + 30},${seat} L${x1},${seat} L${x1},${seat - 22} Q${x1 + 14},${seat - 26} ${x1 + 14},${seat - 10} L${x1 + 14},${gy}`, fill: 'rgba(160,120,100,.16)', stroke: '#c8a890', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x0},${seat + 20} L${x1 + 14},${seat + 20}`, { c: '#c8a890', w: 2.4 }); return g; };
  // 梯子：两根竖杆、n 根横档，从 y0（顶）到 y1（地）
  const ladderG = (par, x, y0, y1, w = 70, n = 5) => { const g = mk('g', { opacity: 0 }, par);
    let d = `M${x - w / 2},${y1} L${x - w / 2},${y0} M${x + w / 2},${y1} L${x + w / 2},${y0}`;
    for (let i = 1; i <= n; i++) { const y = y1 - (y1 - y0) * i / (n + .3); d += ` M${x - w / 2},${y} L${x + w / 2},${y}`; }
    P(g, d, { w: 3.6 }); return g; };
  const rungY = (y0, y1, n, i) => y1 - (y1 - y0) * i / (n + .3);
  // 石头路：一条地面上铺着大大小小的石头
  const stonesG = (par, x0, x1, y, seed = 3) => { const g = mk('g', { opacity: 0 }, par); let k = seed;
    for (let x = x0; x < x1; ) { k = (k * 9301 + 49297) % 233280; const r = 9 + (k % 13), h = r * (.5 + (k % 5) / 12);
      mk('ellipse', { cx: x + r, cy: y - h * .55, rx: r, ry: h, fill: 'rgba(154,163,166,.2)', stroke: STONE, 'stroke-width': 2 }, g); x += r * 2 + 4 + (k % 7); }
    return g; };
  // 罗马式的学堂：三角楣、四根柱子、台阶（中心 cx，地面 gy）
  const schoolG = (par, cx, gy, w = 260, h = 190) => { const g = mk('g', { opacity: 0 }, par), x0 = cx - w / 2, x1 = cx + w / 2, top = gy - h;
    P(g, `M${x0 - 16},${gy} L${x1 + 16},${gy} M${x0 - 8},${gy - 10} L${x1 + 8},${gy - 10} M${x0},${gy - 20} L${x1},${gy - 20} M${x0 - 10},${top + 30} L${x1 + 10},${top + 30} L${cx},${top - 30} Z M${x0 - 10},${top + 42} L${x1 + 10},${top + 42}`, { c: '#d9c9a8', w: 3 });
    [0, 1, 2, 3].forEach(i => { const x = x0 + 20 + i * (w - 40) / 3; P(g, `M${x - 9},${gy - 20} L${x - 9},${top + 42} M${x + 9},${gy - 20} L${x + 9},${top + 42}`, { c: '#d9c9a8', w: 2.4 }); });
    return g; };
  // 骰子
  const diceG = (par, x, y, s = 24) => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - s / 2, y: y - s / 2, width: s, height: s, rx: 4, fill: 'rgba(241,232,214,.18)', stroke: LIGHT, 'stroke-width': 2 }, g);
    [[-.25, -.25], [0, 0], [.25, .25]].forEach(([dx, dy]) => mk('circle', { cx: x + dx * s, cy: y + dy * s, r: s * .08, fill: LIGHT }, g)); return g; };
  // 心：空的（虚线）、金的（发光）、石头的（灰、有裂纹）
  const heartEmpty = (par, x, y, s) => { const g = heartG(par, x, y, s, { fill: 'rgba(0,0,0,0)', c: '#c8c0b0' }); g.firstChild.setAttribute('stroke-dasharray', '7 7'); return g; };
  const heartGold = (par, x, y, s) => heartG(par, x, y, s, { fill: rgba(GOLD, .42), c: '#f3d38c', w: 2.8 });
  const heartStone = (par, x, y, s) => { const g = heartG(par, x, y, s, { fill: 'rgba(130,140,142,.5)', c: STONE, w: 2.6 });
    P(g, `M${x - s * .2},${y - s * .3} L${x + s * .05},${y + s * .05} L${x - s * .1},${y + s * .35} M${x + s * .05},${y + s * .05} L${x + s * .35},${y - s * .05}`, { c: '#6f7679', w: 2 }); return g; };
  // 一小群观众（头和肩），从 x0 到 x1
  const crowdG = (par, x0, x1, y, n = 7) => { const g = mk('g', { opacity: 0 }, par);
    for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * (i + .5) / n, yy = y + (i % 2) * 8;
      mk('circle', { cx: x, cy: yy - 34, r: 11, fill: 'rgba(8,8,12,.6)', stroke: SOFT, 'stroke-width': 2 }, g); P(g, `M${x - 20},${yy} Q${x},${yy - 26} ${x + 20},${yy}`, { c: SOFT, w: 2 }); }
    return g; };
  // 一道“打”的闪光（手心挨打的那一下）
  const whack = (tl, par, x, y, t) => { sparkle(tl, par, x, y, t, { r: 30, c: '#ffd6b0' });
    const w = label(par, x + 34, y - 26, '啪', { s: 30, c: '#ffcf9e', font: 'Noto Serif SC', wt: 700 }); gsap.set(w, { opacity: 0 });
    tl.fromTo(w, { opacity: 0, scale: .5, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1.1, duration: .18, ease: 'back.out(3)', immediateRender: false }, t); tl.to(w, { opacity: 0, duration: .5 }, t + .6); };
  // 打手心：老师 T 拿教鞭（已经 hold 在手上），孩子 K 伸出手；在 t 这一下打下去
  const strike = (tl, svg, T, K, t, o = {}) => {
    K.pose(tl, t - .7, o.kidPose || { a1: 74, e1: -6 }, .35); const hp = K.handAt(1);
    const sh = T.at(T.geom(T.cur).sh), aim = Math.atan2((hp[0] - sh[0]) / (T.cur.f || 1), hp[1] - sh[1]) * 180 / Math.PI;
    T.pose(tl, t - .45, { a1: 168, e1: 18 }, .3); T.pose(tl, t - .08, { a1: aim, e1: 0 }, .1, {}, 'power3.in');
    whack(tl, svg, hp[0], hp[1], t); K.face(tl, t, 'cry', .1); K.shakeBody(tl, t, .6, 1.2, 8);
    K.pose(tl, t + .25, { a1: 30, e1: 120, a2: 26, e2: 118, head: 12 }, .3);   // 缩回来捂着手
    T.pose(tl, t + .5, o.teacherAfter || ROD_REST, .5); return hp; };
  // 涨红的脸、头顶冒气
  const steam = (tl, par, x, y, t, d = 2) => { for (let i = 0; i < Math.max(2, Math.round(d / .45)); i++) { const p = P(par, `M${x + (i % 2 ? 10 : -10)},${y} q-8,-12 0,-24 q8,-12 0,-24`, { c: '#e8e0d0', w: 2.2, op: 0 });
      tl.fromTo(p, { opacity: 0, y: 4 }, { opacity: .8, y: -10, duration: .3, immediateRender: false }, t + i * .45); tl.to(p, { opacity: 0, y: -30, duration: .5 }, t + i * .45 + .3); } };
  const showAll = (tl, ps, t, gap = .12) => ps.forEach((p, i) => p.show(tl, t + i * gap, .6));

  // ════════ 开头 ════════
  // ── 上一次（第八章）：妈妈指着苹果叫出名字，孩子记下来；孩子用表情和动作表达要求、保留、拒绝、逃避；最后一条小船开进风浪
  A.recap8 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPt = OPT(AT, s, 'point', t0 + 1.5), tNm = OPT(AT, s, 'name', tPt + 1.2), tRm = OPT(AT, s, 'remember', tNm + 1.4), tEx = OPT(AT, s, 'express', tRm + 1.6), tSo = OPT(AT, s, 'society', tEx + 4);
    ground(svg, 120, 880, GY, { a: .34 });
    const mom = person(svg, { x: 260, y: GY, h: 220, op: 0, dress: true, veil: true }); mom.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 420, y: GY, h: 130, op: 0, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'look', .01);
    table(svg, 520, 640, GY - 80, GY, { op: .8 });
    const ap = mk('g', { opacity: 0 }, svg); mk('circle', { cx: 580, cy: GY - 98, r: 17, fill: 'rgba(224,112,92,.5)', stroke: '#f0a090', 'stroke-width': 2.2 }, ap); P(ap, `M580,${GY - 114} q3,-10 9,-12`, { c: GREEN, w: 2 });
    const bA = bubble(svg, 300, 110, 130, 54, 285, 150, { t: '苹果', s: 26, c: WARM, tc: WARM });
    const bK = bubble(svg, 470, 190, 110, 48, 432, 236, { t: '苹果', s: 22, c: GOLD, tc: GOLD });
    const lEx = lab(svg, 500, 60, '要求 · 保留 · 拒绝 · 逃避', { s: 26, c: LIGHT });
    const sea = mk('g', { opacity: 0 }, svg); [0, 1, 2].forEach(i => P(sea, `M640,${GY - 6 - i * 16} q30,-14 60,0 t60,0 t60,0 t60,0`, { c: '#8fb8d8', w: 2.4 - i * .4 }));
    const boat = mk('g', { opacity: 0 }, svg), bm = mover(boat, 700, GY - 40); P(boat, 'M-40,0 L40,0 L30,16 L-30,16 Z M0,0 L0,-60 L30,-8 L0,-8', { c: LIGHT, w: 2.2, fill: 'rgba(242,227,194,.1)' });
    const lSo = lab(svg, 760, 120, '翻复动荡的社会', { s: 26, c: '#a9cdea' });
    mom.show(tl, tE - .4); kid.show(tl, tE - .2); on(tl, ap, tE, .5); mom.breathe(tl, tE, tSo + 6); kid.breathe(tl, tE, tSo + 6);
    mom.pose(tl, tPt, { a1: 96, e1: 2, head: 6 }, .5); POP(tl, bA, tNm); mom.talk(tl, tNm, 1);
    UNPOP(tl, bA, tRm - .2); kid.nod(tl, tRm, 2, 8); POP(tl, bK, tRm + .3); kid.talk(tl, tRm + .3, .8, 'talkh'); sparkle(tl, svg, 420, GY - 150, tRm + .2);
    UNPOP(tl, bK, tEx - .2); mom.pose(tl, tEx - .2, 'relax', .5); SHOW(tl, lEx, tEx);
    kid.pose(tl, tEx, 'up', .4); kid.face(tl, tEx, 'talk'); kid.pose(tl, tEx + 1, 'cross', .4); kid.face(tl, tEx + 1, 'frown');
    kid.turn(tl, tEx + 2, 1); kid.face(tl, tEx + 2, 'angry'); kid.walk(tl, tEx + 2.8, 200, .8); kid.face(tl, tEx + 3, 'worry');
    tl.to([mom.outer, kid.outer, ap], { opacity: .3, duration: .8 }, tSo - .2); fadeOut(tl, lEx, tSo - .3, .3);
    on(tl, sea, tSo, .6); on(tl, boat, tSo + .1, .6); SHOW(tl, lSo, tSo + .4);
    tl.to(bm.st, { r: 9, duration: .7, yoyo: true, repeat: 7, ease: 'sine.inOut', onUpdate: bm.draw }, tSo + .2); bm.to(tl, tSo + .2, 5, { x: 820, y: GY - 46 }, 'sine.inOut');
  };

  // ── 今天：风浪来了——一个孩子背着书包，被大人领到一座罗马式的学堂门口，天上压下乌云
  A.school9 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tW = OPT(AT, s, 'wave', t0 + 1.5), tS = OPT(AT, s, 'school', tW + 1.6);
    ground(svg, 80, 920, GY, { a: .34 });
    const sch = schoolG(svg, 720, GY); const ttl = lab(svg, 720, GY - 236, '学 堂', { s: 26, c: LIGHT });
    const dad = person(svg, { x: 150, y: GY, h: 220, op: 0, beard: true }); const kid = person(svg, { x: 220, y: GY, h: 128, op: 0, kind: 'child', hair: true });
    const bag = mk('g', {}, kid.root); mk('rect', { x: -12, y: -14, width: 24, height: 28, rx: 5, fill: 'rgba(160,120,90,.4)', stroke: '#c8a890', 'stroke-width': 2 }, bag); kid.hold(bag, 'e2', -10, -6);
    const clouds = mk('g', { opacity: 0 }, svg); [[640, 70, 60], [720, 56, 74], [810, 72, 58], [560, 84, 46]].forEach(([x, y, r]) => mk('ellipse', { cx: x, cy: y, rx: r, ry: r * .55, fill: 'rgba(60,64,80,.5)', stroke: '#8a90a4', 'stroke-width': 2 }, clouds));
    const bolt = P(svg, 'M760,104 L742,146 L760,146 L738,196', { c: '#ffe7a0', w: 3, op: 0 });
    dad.show(tl, tE - .4); kid.show(tl, tE - .3); on(tl, sch, tE - .2, .8); kid.face(tl, 0, 'smile', .01); dad.face(tl, 0, 'neutral', .01);
    dad.pose(tl, tE, { a1: 60, e1: 20 }, .5); dad.breathe(tl, tE, tS + 6);
    on(tl, clouds, tW, 1); tl.to(clouds, { x: -30, duration: 4, ease: 'sine.inOut' }, tW); tl.to(bolt, { opacity: 1, duration: .08, yoyo: true, repeat: 3 }, tW + .8);
    kid.face(tl, tW + .5, 'worry'); SHOW(tl, ttl, tS - .2);
    dad.walk(tl, tS, 470, 2.2); kid.walk(tl, tS, 540, 2.2); kid.face(tl, tS + 2.3, 'sad'); kid.turn(tl, tS + 2.6, -1);
  };

  // ════════ 第一句 ════════
  // ── 老照片：照片里的孩子在笑；照片往左移开，原来拍完这张，他刚挨了一顿骂
  A.photo = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSm = OPT(AT, s, 'smile', t0 + 1.4), tSc = OPT(AT, s, 'scold', tSm + 2), tCr = OPT(AT, s, 'cry', tSc + 1.4);
    const ph = mk('g', { opacity: 0 }, svg), pm = mover(ph, 500, 210);
    mk('rect', { x: -130, y: -150, width: 260, height: 300, rx: 4, fill: 'rgba(242,227,194,.1)', stroke: '#e8dcc4', 'stroke-width': 3 }, ph);
    mk('rect', { x: -110, y: -130, width: 220, height: 220, fill: 'rgba(14,13,16,.8)', stroke: '#b5aa96', 'stroke-width': 1.6 }, ph);
    const kidP = person(ph, { x: 0, y: 80, h: 150, kind: 'child', hair: true }); kidP.face(tl, 0, 'laugh', .01); kidP.pose(tl, 0, { a1: 150, e1: 30, a2: -10, e2: 20 }, .01);
    text(ph, 0, 130, '1990', { s: 22, c: SOFT, font: 'Cormorant Garamond' });
    const lSm = lab(svg, 500, 400, '照片里的孩子，都在笑', { s: 26, c: WARM });
    const right = mk('g', { opacity: 0 }, svg);
    ground(right, 520, 960, GY, { a: .3 });
    const ad = person(right, { x: 620, y: GY, h: 220, beard: true }); ad.face(tl, 0, 'shout', .01);
    const kid = person(right, { x: 820, y: GY, h: 130, kind: 'child', hair: true, f: -1 }); kid.face(tl, 0, 'sad', .01);
    const sh = bubble(right, 690, 90, 150, 60, 640, 128, { t: '还哭！', s: 26, c: BADL, tc: BADL, kind: 'shout' });
    const lSc = lab(svg, 740, 400, '拍完这张照片……', { s: 26, c: SOFT });
    on(tl, ph, tE - .4, .7); SHOW(tl, lSm, tSm); pm.to(tl, tSm + .2, .5, { sc: 1.04 }, 'sine.inOut'); pm.to(tl, tSm + .7, .5, { sc: 1 }, 'sine.inOut');
    fadeOut(tl, lSm, tSc - .3, .3); pm.to(tl, tSc, .9, { x: 210, sc: .78 }); SHOW(tl, lSc, tSc + .3);
    on(tl, right, tSc + .4, .6); ad.pose(tl, tSc + .5, { a1: 96, e1: 0, lean: 8 }, .3); ad.gesture(tl, tSc + .7, 2.4, .6); POP(tl, sh, tCr - .3); ad.talk(tl, tCr - .3, 1.6, 'talkf');
    kid.face(tl, tCr, 'cry'); kid.tears(tl, tCr + .1, 3); kid.pose(tl, tCr, 'face', .4); kid.shakeBody(tl, tCr + .2, 2, .7);
  };

  // ════════ 第二句 ════════
  // ── 那个时代：一个演说家站在讲台上，台下的人鼓掌；他背后立着一架梯子——会演讲，就是往上爬的梯子
  A.rostra = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tL = OPT(AT, s, 'ladder', t0 + 2);
    ground(svg, 100, 900, GY, { a: .34 });
    const pod = mk('g', { opacity: 0 }, svg); P(pod, `M300,${GY} L300,${GY - 70} L460,${GY - 70} L460,${GY} M290,${GY - 70} L470,${GY - 70}`, { c: '#d9c9a8', w: 3 });
    const orator = person(svg, { x: 380, y: GY - 70, h: 200, op: 0, beard: true }); orator.face(tl, 0, 'talk', .01);
    const cr = crowdG(svg, 120, 280, GY + 4, 4), cr2 = crowdG(svg, 480, 640, GY + 4, 4);
    const lad = ladderG(svg, 760, 40, GY, 80, 6); const tags = ['演讲', '官职', '钱财', '名声'].map((t, i) => lab(svg, 880, rungY(40, GY, 6, 1 + i * 1.5) + 8, t, { s: 22, c: GOLD }));
    orator.show(tl, tE - .4); on(tl, [pod, cr, cr2], tE - .3, .6); orator.breathe(tl, tE, tL + 6);
    orator.pose(tl, t0, { a1: 120, e1: -10, a2: 20, e2: 40 }, .5); orator.gesture(tl, t0 + .3, 3, .9); orator.talk(tl, t0 + .2, 3);
    haha(tl, svg, 200, GY - 70, t0 + 1, 2.2, { words: ['好', '妙'], s: 24, c: GOLD });
    on(tl, lad, tL, .8); tags.forEach((g, i) => SHOW(tl, g, tL + .4 + i * .45));
    orator.turn(tl, tL + .2, 1); orator.pose(tl, tL + .3, 'pointUp', .5); orator.face(tl, tL + .3, 'smile');
  };

  // ── 往上爬的梯子：好好读书 → 考个好大学 → 找个好工作 → 出人头地；爬到最高一格，心口那里是空的
  A.ladder9 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 440), GY = 410, tE = tEnter(AT, s), N = 4, X0 = 420, Y0 = 70;
    const t0 = AT(s.at), tR = [t0, OPT(AT, s, 'r2', t0 + 1.4), 0, 0]; tR[2] = OPT(AT, s, 'r3', tR[1] + 1.4); tR[3] = OPT(AT, s, 'r4', tR[2] + 1.4);
    const tTop = OPT(AT, s, 'top', tR[3] + 2.5), tEm = OPT(AT, s, 'empty', tTop + 2);
    ground(svg, 150, 850, GY, { a: .34 });
    const lad = ladderG(svg, X0, Y0, GY, 76, N);
    const plat = P(svg, `M${X0 - 60},${Y0} L${X0 + 120},${Y0}`, { c: '#d9c9a8', w: 3.4, op: 0 });
    const tags = ['好好读书', '考个好大学', '找个好工作', '出人头地'].map((t, i) => lab(svg, X0 + 190, rungY(Y0, GY, N, i + 1) + 8, t, { s: 24, c: i === 3 ? GOLD : WARM }));
    const p = person(svg, { x: X0 - 70, y: GY, h: 150, op: 0, hair: true }); p.face(tl, 0, 'smile', .01);
    on(tl, [lad, plat], tE - .4, .7); p.show(tl, tE - .3); p.breathe(tl, tE, t0);
    p.walk(tl, t0 - .2, X0, .6);
    for (let i = 0; i < N; i++) {
      const t = Math.max(tR[i], t0 + i * .9), y = rungY(Y0, GY, N, i + 1) + 2;
      SHOW(tl, tags[i], t); p.pose(tl, t, i % 2 ? { a1: 150, e1: 10, a2: 120, e2: 30, l1: 70, k1: -80, fk: 1 } : { a1: 120, e1: 30, a2: 150, e2: 10, l2: 70, k2: -80, fk: 1 }, .35);
      p.to(tl, t + .1, .7, { y: i === N - 1 ? Y0 : y });
    }
    const tT = Math.max(tTop, tR[3] + 1);
    p.pose(tl, tT - .4, 'stand', .4); p.to(tl, tT - .3, .5, { x: X0 + 50 }); p.pose(tl, tT + .2, 'up', .5); p.face(tl, tT + .2, 'laugh'); sparkle(tl, svg, X0 + 50, Y0 - 175, tT + .4, { r: 30 });
    const ch = p.chestAt({ ...p.cur, x: X0 + 50, y: Y0 }); const hE = heartEmpty(svg, ch[0], ch[1] + 4, 13), lEm = lab(svg, X0 - 200, Y0 + 40, '心里还是空的', { s: 24, c: SOFT });
    p.pose(tl, tEm - .3, { a1: 30, e1: 110, a2: 26, e2: 106, head: 14 }, .5); p.face(tl, tEm - .2, 'sad'); on(tl, hE, tEm, .6); SHOW(tl, lEm, tEm + .2);
    tl.to(hE, { scale: 1.25, svgOrigin: hE._o, duration: .5, yoyo: true, repeat: 3 }, tEm + .3);
  };

  // ════════ 第三句 ════════
  // ── 老师拿着棍子；孩子背书，背不出来，伸出手心挨打；头上一个问号：为什么要背这些？
  A.cane = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRe = OPT(AT, s, 'recite', t0 + 1.6), tSit = OPT(AT, s, 'sit', tRe + 2.4), tWhy = OPT(AT, s, 'why', tSit + 1.6), tPalm = OPT(AT, s, 'palm', tWhy + 2.6);
    ground(svg, 120, 880, GY, { a: .34 });
    const T = person(svg, { x: 415, y: GY, h: 230, op: 0, beard: true }); T.face(tl, 0, 'frown', .01);
    const rod = rodG(T.root, 130); T.hold(rod, 1, 0, 0, -4, 1);
    const K = person(svg, { x: 620, y: GY, h: 130, op: 0, kind: 'child', hair: true, f: -1 }); K.pose(tl, 0, 'sit', .01); K.face(tl, 0, 'neutral', .01);
    const dk = desk(svg, 470, 560, GY - 62, GY); hide(dk); const chK = chair(svg, K, 620, GY, -1); hide(chK);
    const tab = mk('g', { opacity: 0 }, svg); mk('rect', { x: 476, y: GY - 76, width: 70, height: 12, rx: 2, fill: 'rgba(200,170,120,.4)', stroke: '#d9c9a8', 'stroke-width': 1.6 }, tab);
    const bR = bubble(svg, 700, 150, 190, 54, 640, 196, { t: '我……我……', s: 24, c: WARM, tc: WARM });
    const q = QM(svg, 640, 120, 66), lWhy = lab(svg, 690, 64, '为什么要背这些？', { s: 24, c: COOL });
    const lPalm = lab(svg, 500, GY + 32, '背不出来，手心就要挨打', { s: 24, c: BADL });
    T.show(tl, tE - .4); on(tl, rod, tE - .4, .7); K.show(tl, tE - .3); on(tl, [dk, tab, chK], tE - .3, .6); T.breathe(tl, tE, tPalm + 5); K.breathe(tl, tE, tPalm + 5);
    T.pose(tl, 0, ROD_REST, .01);
    POP(tl, bR, tRe); K.talk(tl, tRe, 1.2); K.face(tl, tRe + 1.2, 'worry'); K.sweat(tl, tRe + 1.3, 1.5);
    UNPOP(tl, bR, tSit); on(tl, q, tWhy, .5); SHOW(tl, lWhy, tWhy + .3);
    fadeOut(tl, [q, lWhy], tPalm - 1, .4); K.pose(tl, tPalm - 1.1, 'stand', .4);
    strike(tl, svg, T, K, tPalm + .3); SHOW(tl, lPalm, tPalm + .6);
  };

  // ════════ 第四句 ════════
  // ── 一条难走的石头路：爷爷被人推着走过；爷爷推着爸爸走；爸爸再推着儿子走——没有人停下来问一句
  A.stonepath = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 360, tE = tEnter(AT, s);
    const t0 = AT(s.at), t1 = OPT(AT, s, 'g1', t0 + 1.8), t2 = OPT(AT, s, 'g2', t1 + 3.2), t3 = OPT(AT, s, 'g3', t2 + 3.2), tAsk = OPT(AT, s, 'ask', t3 + 3.4), tQ = OPT(AT, s, 'quest', tAsk + 1.6);
    const path = stonesG(svg, 40, 960, GY + 8);
    // 四个人：推爷爷的人（看不清是谁）、爷爷、爸爸、儿子；每一段，前一个推着后一个往前走
    const H = [[210, { c: '#8f8a80' }], [205, { beard: true }], [200, { hair: true }], [130, { kind: 'child', hair: true }]];
    const X = [[60, 240], [120, 300], [360, 560], [620, 820]];   // 各人走的起点、终点（每一段，被推的人从前一个人前面一步出发）
    const ppl = H.map(([h, o], k) => person(svg, { x: X[k][0], y: GY - 6, h, op: 0, ...o }));
    // 名字写在脚下，不跟前后的人叠在一起
    const names = ['', '爷爷', '爸爸', '儿子'].map((n, k) => { if (!n) return null; const e = text(ppl[k].root, 0, 42, n, { s: 22, c: WARM, font: 'LXGW WenKai', wt: 400 }); gsap.set(e, { opacity: 0 }); return e; });
    const PUSH = { a1: 84, e1: 8, a2: 74, e2: 14, lean: 12 }, PUSH_LOW = { a1: 52, e1: 12, a2: 46, e2: 16, lean: 14 },   // 推孩子的时候手往下
          PUSHED = { a1: 20, e1: 30, a2: -10, e2: 30, lean: 8, head: 10 };
    ppl.forEach((p, k) => p.face(tl, 0, k ? 'worry' : 'frown', .01));
    const ts = [t1, t2, t3];
    on(tl, path, tE - .4, .8); ppl[0].show(tl, tE - .4); ppl[1].show(tl, tE - .3);
    ts.forEach((t, k) => {
      const pu = ppl[k], pd = ppl[k + 1], d = Math.max(2, Math.min(3.2, (ts[k + 1] || tAsk) - t - .3));
      if (k) pd.show(tl, t - .5);
      pu.pose(tl, t - .3, pd.H < 160 ? PUSH_LOW : PUSH, .3); pu.face(tl, t - .3, 'frown'); pd.pose(tl, t - .3, PUSHED, .3); pd.face(tl, t - .3, 'worry');
      const x1 = X[k + 1][1];   // 被推的人走到这一段的终点，推的人跟在后面一步
      pd.walk(tl, t, x1, d); pu.walk(tl, t, x1 - 60, d);
      if (names[k + 1]) SHOW(tl, names[k + 1], t + .3);
      if (k === 0) tl.to(pu.outer, { opacity: 0, duration: .8 }, t + d + .1);
      else tl.to(pu.outer, { opacity: .25, duration: .8 }, t + d + .1);
    });
    if (s.came) { const b = bubble(svg, 560, 70, 340, 56, 700, 120, { t: '我小时候就是这么过来的', s: 22, c: WARM, tc: WARM }); POP(tl, b, AT(s.came)); UNPOP(tl, b, AT(s.came) + 2.6); }
    const q = QM(svg, 500, 120, 70), lQ = lab(svg, 500, 60, '这条路，一定要这么走吗？', { s: 26, c: GOLD });
    ppl[2].turn(tl, tAsk, -1); ppl[2].pose(tl, tAsk, 'shrug', .4); ppl[2].face(tl, tAsk, 'look'); on(tl, q, tAsk + .2, .5); SHOW(tl, lQ, tQ);
  };

  // ── 亚当在长满荆棘的地里流着汗干活；右边一个孩子伏在书桌上，书里也长出一根刺
  A.curse9 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTo = OPT(AT, s, 'toil', t0 + 2), tSin = OPT(AT, s, 'sin', tTo + 3), tL = OPT(AT, s, 'learn', tSin + 1.6), tPain = OPT(AT, s, 'pain', tL + 1.4);
    ground(svg, 60, 940, GY, { a: .34 });
    const light = glow(svg, 120, 70, 90, { rays: 8, a: .55, ray: .16 });
    const adam = person(svg, { x: 280, y: GY, h: 210, op: 0, beard: true }); adam.face(tl, 0, 'tired', .01);
    const hoe = held(mk('g', {}, adam.root)); P(hoe, 'M0,0 L120,0 M120,0 L120,26', { c: '#c8a878', w: 3.4 }); adam.hold(hoe, 1, 0, 0, 0, 1);
    const thorns = mk('g', { opacity: 0 }, svg); [360, 400, 440, 200, 160].forEach((x, i) => P(thorns, `M${x},${GY} L${x + (i % 2 ? 6 : -6)},${GY - 34} M${x - 2},${GY - 12} L${x - 12},${GY - 20} M${x + 2},${GY - 22} L${x + 12},${GY - 30}`, { c: '#b8a86a', w: 2.4 }));
    const lTo = lab(svg, 540, 120, '终身劳苦', { s: 24, c: SOFT });
    const K = person(svg, { x: 760, y: GY, h: 130, op: 0, kind: 'child', hair: true, f: -1 }); K.pose(tl, 0, 'sit', .01); K.face(tl, 0, 'sad', .01);
    const dk = desk(svg, 610, 700, GY - 62, GY); hide(dk); const chK = chair(svg, K, 760, GY, -1); hide(chK);
    const book = mk('g', { opacity: 0 }, svg); P(book, `M612,${GY - 66} L655,${GY - 74} L698,${GY - 66} M655,${GY - 74} L655,${GY - 64}`, { c: LIGHT, w: 2.2 });
    const thorn2 = P(svg, `M655,${GY - 74} L652,${GY - 108} M653,${GY - 86} L642,${GY - 96} M654,${GY - 98} L664,${GY - 106}`, { c: '#b8a86a', w: 2.4, op: 0 });
    const lSin = lab(svg, 500, 60, '罪进了世界', { s: 26, c: BADL }), lPain = lab(svg, 700, GY + 32, '连学习，也掺进了痛苦', { s: 24, c: WARM });
    on(tl, light, tE - .4, 1); adam.show(tl, tE - .3); on(tl, thorns, tE - .2, .7); adam.breathe(tl, tE, tPain + 5);
    const dig = (t, n) => { for (let i = 0; i < n; i++) { adam.pose(tl, t + i * .9, { a1: 150, e1: 20, lean: -4 }, .35); adam.pose(tl, t + i * .9 + .4, { a1: 70, e1: 10, lean: 16 }, .3, {}, 'power2.in'); } };
    dig(t0, Math.max(2, Math.round((tTo - t0) / .9) + 2)); SHOW(tl, lTo, tTo); adam.sweat(tl, tTo + .2, 2);
    fadeOut(tl, [lTo, light], tSin - .3, .4); SHOW(tl, lSin, tSin); tl.to([adam.outer, thorns], { opacity: .4, duration: .6 }, tL - .2);
    K.show(tl, tL - .4); on(tl, [dk, book, chK], tL - .3, .6); drawOn(tl, thorn2, tL + .4, .6);
    K.face(tl, tPain, 'cry'); K.tears(tl, tPain + .1, 3); SHOW(tl, lPain, tPain + .2); fadeOut(tl, lSin, tPain, .4);
  };

  // ── 岔路口：一个父亲牵着孩子，左边是一架越来越陡的梯子（出人头地），右边一条路通到光里（主的教训）
  A.tworoads = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tR1 = OPT(AT, s, 'r1', t0 + 1.5), tR2 = OPT(AT, s, 'r2', tR1 + 1.8);
    const dad = person(svg, { x: 470, y: GY, h: 210, op: 0, hair: true }), kid = person(svg, { x: 530, y: GY, h: 126, op: 0, kind: 'child', hair: true });
    dad.face(tl, 0, 'neutral', .01); kid.face(tl, 0, 'look', .01); dad.pose(tl, 0, { a2: 30, e2: 20 }, .01); kid.pose(tl, 0, { a1: 40, e1: 10 }, .01);
    const roadL = pen(svg, `M470,${GY + 6} Q330,${GY - 10} 250,${GY - 70} L180,${GY - 250}`, { c: '#cdbfa3', w: 3 }); hide(roadL);
    const lad = ladderG(svg, 200, 40, GY - 70, 54, 6);
    const trophy = mk('g', { opacity: 0 }, svg); P(trophy, 'M178,24 L222,24 Q222,58 200,62 Q178,58 178,24 Z M200,62 L200,76 M186,80 L214,80', { c: GOLD, w: 2.6, fill: rgba(GOLD, .2) });
    const roadR = pen(svg, `M530,${GY + 6} Q680,${GY - 6} 780,${GY - 60} L840,${GY - 150}`, { c: '#cdbfa3', w: 3 }); hide(roadR);
    const light = glow(svg, 850, 120, 100, { rays: 10, a: .65, ray: .2 });
    const l1 = lab(svg, 300, GY + 34, '“出人头地”的路', { s: 24, c: WARM }), l2 = lab(svg, 730, GY + 34, '“主的教训”的路', { s: 24, c: GOLD });
    const q = QM(svg, 500, 120, 60);
    dad.show(tl, tE - .4); kid.show(tl, tE - .3); drawOn(tl, roadL, tE - .2, .8); drawOn(tl, roadR, tE - .2, .8); dad.breathe(tl, tE, tR2 + 6);
    on(tl, [lad, trophy], tR1, .6); SHOW(tl, l1, tR1 + .2); dad.turn(tl, tR1, -1); dad.pose(tl, tR1 + .1, 'point', .4);
    on(tl, light, tR2, 1); SHOW(tl, l2, tR2 + .2); dad.turn(tl, tR2, 1); dad.pose(tl, tR2 + .1, 'point', .4); kid.face(tl, tR2 + .3, 'smile');
    on(tl, q, tR2 + 1.4, .5); dad.pose(tl, tR2 + 1.4, 'think', .5);
  };

  // ════════ 第五句 ════════
  // ── 孩子看见大人祷告：门后探出一个小脑袋，看妈妈跪着祷告；上面亮起光；孩子走过去，也跪下合起手
  A.watchpray = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tL = OPT(AT, s, 'learn', t0 + 1.6), tU = OPT(AT, s, 'unseen', tL + 1.2), tH = OPT(AT, s, 'hear', tU + 2), tHe = OPT(AT, s, 'help', tH + 1.2);
    ground(svg, 120, 880, GY, { a: .34 });
    const door = P(svg, `M300,${GY} L300,${GY - 220} L380,${GY - 220} L380,${GY}`, { c: WOOD, w: 3, op: 0 });
    const mom = person(svg, { x: 620, y: GY, h: 220, op: 0, dress: true, veil: true, f: 1 }); mom.pose(tl, 0, 'kneelPray', .01); mom.face(tl, 0, 'sleep', .01);
    const kid = person(svg, { x: 360, y: GY, h: 126, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'look', .01); kid.pose(tl, 0, { lean: 8 }, .01);
    const light = glow(svg, 720, 90, 110, { rays: 12, a: .7, ray: .2 });
    const tags = [['看不见', tU], ['听得见', tH], ['能帮助', tHe]].map(([t, at], i) => [lab(svg, 800, 220 + i * 40, t, { s: 24, c: GOLD }), at]);
    on(tl, door, tE - .4, .6); mom.show(tl, tE - .3); kid.show(tl, tE - .2); mom.breathe(tl, tE, tHe + 6);
    kid.walk(tl, t0, 420, .8); kid.face(tl, t0 + .6, 'wow');
    kid.walk(tl, tL, 540, 1.3); kid.pose(tl, tL + 1.4, 'kneelPray', .6); kid.face(tl, tL + 1.5, 'sleep');
    on(tl, light, tU - .2, 1.2); tags.forEach(([g, at]) => SHOW(tl, g, at));
    tl.to(light, { scale: 1.08, svgOrigin: '720 90', duration: 1.4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tH);
  };

  // ── 信心传下去：外祖母罗以 → 母亲友尼基 → 提摩太，一盏小灯从一双手传到下一双手；最后是一个跪着的人
  A.faithchain = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLo = OPT(AT, s, 'lois', t0), tEu = OPT(AT, s, 'eunice', tLo + 1.6), tTi = OPT(AT, s, 'tim', tEu + 1.8), tKn = OPT(AT, s, 'kneel', tTi + 3);
    ground(svg, 100, 900, GY, { a: .34 });
    const gm = person(svg, { x: 220, y: GY, h: 200, op: 0, dress: true, veil: true }), mo = person(svg, { x: 480, y: GY, h: 214, op: 0, dress: true, veil: true }), ti = person(svg, { x: 740, y: GY, h: 150, op: 0, kind: 'child', hair: true, f: -1 });
    gm.pose(tl, 0, { lean: 10, curv: 8, head: 8 }, .01); [gm, mo, ti].forEach(p => p.face(tl, 0, 'smile', .01));
    const lamp = mk('g', { opacity: 0 }, svg), lm = mover(lamp, 0, 0);
    mk('path', { d: 'M-16,0 Q0,12 16,0 L10,-6 L-10,-6 Z', fill: 'rgba(200,160,100,.4)', stroke: '#e0c08e', 'stroke-width': 2 }, lamp);
    const fl = mk('path', { d: 'M0,-26 C6,-18 7,-12 0,-6 C-7,-12 -6,-18 0,-26 Z', fill: 'rgba(255,220,140,.6)', stroke: '#ffe0a0', 'stroke-width': 1.6 }, lamp);
    tl.to(fl, { scaleY: 1.2, transformOrigin: '50% 100%', duration: .3, yoyo: true, repeat: 41, ease: 'sine.inOut' }, tE);
    const names = [[gm, '外祖母 · 罗以', tLo], [mo, '母亲 · 友尼基', tEu], [ti, '提摩太', tTi]].map(([p, n, t]) => [lab(svg, p.cur.x, GY + 42, n, { s: 22, c: WARM }), t]);
    showAll(tl, [gm, mo, ti], tE - .4); [gm, mo, ti].forEach(p => p.breathe(tl, tE, tKn + 6));
    names.forEach(([g, t]) => SHOW(tl, g, t));
    gm.pose(tl, tLo - .3, 'give', .5); const h0 = gm.handAt(1); lm.set(tl, 0, { x: h0[0] + 6, y: h0[1] - 2 }); on(tl, lamp, tLo, .5);
    mo.turn(tl, tEu - .6, -1); mo.pose(tl, tEu - .5, 'give', .4); const h1 = mo.handAt(1); lm.to(tl, tEu, .9, { x: h1[0] - 6, y: h1[1] - 2 });
    mo.turn(tl, tTi - .8, 1); const h1b = mo.handAt(1); lm.to(tl, tTi - .7, .4, { x: h1b[0] + 6, y: h1b[1] - 2 });
    ti.pose(tl, tTi - .3, 'give', .4); const h2 = ti.handAt(1); lm.to(tl, tTi, .9, { x: h2[0] - 6, y: h2[1] - 2 });
    const light = glow(svg, 480, 80, 90, { rays: 8, a: .5, ray: .16 }), lK = lab(svg, 500, 60, '先看见了一个跪着的人', { s: 26, c: GOLD });
    mo.pose(tl, tKn, 'kneelPray', .7); mo.face(tl, tKn + .3, 'sleep'); on(tl, light, tKn + .2, 1); SHOW(tl, lK, tKn + .4); ti.face(tl, tKn + .5, 'look');
  };

  // ── “一个伟大人物”：孩子张开双臂比划“很大很大”，想泡泡里只有一个大大的问号；后来一片光：神不是一个很大的身体
  A.bigperson = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tB = OPT(AT, s, 'big', t0 + 1.8), tSi = OPT(AT, s, 'sincere', tB + 2.4), tSp = OPT(AT, s, 'spirit', tSi + 3);
    ground(svg, 200, 800, GY, { a: .34 });
    const kid = person(svg, { x: 500, y: GY, h: 140, op: 0, kind: 'child', hair: true, look: 0 }); kid.face(tl, 0, 'look', .01);
    const th = bubble(svg, 500, 120, 300, 130, 520, 214, { kind: 'think' }); const q = text(th.inner, 500, 150, '？', { s: 86, c: COOL, font: 'Noto Serif SC', wt: 700 });
    const lB = lab(svg, 500, GY + 34, '“很大很大”', { s: 26, c: WARM }), lSi = lab(svg, 500, 30, '不完全，可是很真诚', { s: 24, c: SOFT });
    const light = glow(svg, 500, 150, 220, { rays: 14, a: .7, ray: .22 }), lSp = lab(svg, 500, 40, '神不是一个很大的身体', { s: 30, c: GOLD });
    kid.show(tl, tE - .4); kid.breathe(tl, tE, tSp + 6);
    POP(tl, th, t0 + .2); kid.pose(tl, tB - .3, 'open', .6); kid.face(tl, tB, 'wow'); SHOW(tl, lB, tB + .2);
    tl.to(q, { scale: 1.3, svgOrigin: '500 120', duration: .6, yoyo: true, repeat: 1 }, tB + .3); kid.hop(tl, tB + .6, 12, 2);
    SHOW(tl, lSi, tSi); kid.face(tl, tSi, 'smile');
    UNPOP(tl, th, tSp - .4); fadeOut(tl, [lSi, lB], tSp - .4, .4); on(tl, light, tSp, 1.4); SHOW(tl, lSp, tSp + .3); kid.pose(tl, tSp + .3, 'kneelPray', .8); kid.face(tl, tSp + .6, 'content');
  };

  // ════════ 第六句 ════════
  // ── 晚上躺在床上的小男孩，两只手合起来：“神啊，明天千万别让老师打我。”“求你让老师明天忘了检查作业。”
  A.bedpray = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 390, tE = tEnter(AT, s), TOP = GY - 96;
    const t0 = AT(s.at), tHd = OPT(AT, s, 'hands', t0 + 1.4), tP1 = OPT(AT, s, 'p1', tHd + 1.2), tP2 = OPT(AT, s, 'p2', tP1 + 2.6), tFe = OPT(AT, s, 'fervent', tP2 + 3);
    const win = winMoon(svg, 220, 150), bed = bedG(svg, 380, 660, TOP, GY);
    const kid = person(svg, { x: 512, y: TOP - 6, h: 140, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'lie', .01); kid.face(tl, 0, 'worry', .01);
    const quilt = quiltG(svg, 470, 652, TOP + 2), hands = prayHands(svg, 498, TOP - 30, 1.55);
    const b1 = bubble(svg, 520, 90, 400, 56, 470, 180, { t: '神啊，明天千万别让老师打我', s: 23, c: WARM, tc: WARM });
    const b2 = bubble(svg, 560, 90, 440, 56, 470, 180, { t: '求你让老师明天忘了检查作业', s: 23, c: WARM, tc: WARM });
    const glowW = glow(svg, 250, 130, 80, { a: .45 });
    on(tl, [win, bed], tE - .4, .7); kid.show(tl, tE - .3); on(tl, quilt, tE - .3, .6); kid.breathe(tl, tE, tFe + 6);
    on(tl, hands, tHd, .5); tl.to(hands, { y: -3, duration: .5, yoyo: true, repeat: 9, ease: 'sine.inOut' }, tHd + .5);
    POP(tl, b1, tP1); kid.talk(tl, tP1, 2); UNPOP(tl, b1, tP2 - .25); POP(tl, b2, tP2); kid.talk(tl, tP2, 2.2);
    UNPOP(tl, b2, tFe - .2); kid.talk(tl, tFe, 2.2); kid.face(tl, tFe + 2.3, 'sleep'); on(tl, glowW, tFe + .4, 1.4);
  };

  // ════════ 第七句 ════════
  // ── 祷告了，神没有答应：左边跪着祷告；中间第二天还是挨打；右边长大以后，他坐在桌前写书——这些本事，后来神都用上了
  A.noanswer = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tN = OPT(AT, s, 'next', t0 + 1.8), tSk = OPT(AT, s, 'skip', tN + 2.6), tNv = OPT(AT, s, 'never', tSk + 2), tU = OPT(AT, s, 'used', tNv + 2.4);
    ground(svg, 60, 940, GY, { a: .34 });
    const k1 = person(svg, { x: 150, y: GY, h: 120, op: 0, kind: 'child', hair: true }); k1.pose(tl, 0, 'kneelPray', .01); k1.face(tl, 0, 'sleep', .01);
    const lD1 = lab(svg, 150, GY + 32, '晚上', { s: 22, c: SOFT });
    const T = person(svg, { x: 300, y: GY, h: 200, op: 0, beard: true }); T.face(tl, 0, 'frown', .01); const rod = rodG(T.root, 110); T.hold(rod, 1, 0, 0, -4, 1); hide(rod); T.pose(tl, 0, ROD_REST, .01);
    const k2 = person(svg, { x: 470, y: GY, h: 120, op: 0, kind: 'child', hair: true, f: -1 }); k2.face(tl, 0, 'worry', .01);
    const lD2 = lab(svg, 400, GY + 32, '第二天', { s: 22, c: SOFT });
    const man = person(svg, { x: 800, y: GY, h: 210, op: 0, beard: true, f: -1 }); man.pose(tl, 0, 'sit', .01, { a1: 70, e1: 40, head: 16 }); man.face(tl, 0, 'smile', .01);
    const dk = desk(svg, 640, 740, GY - 92, GY); hide(dk); const chM = chair(svg, man, 800, GY, -1); hide(chM);
    const books = mk('g', { opacity: 0 }, svg); ['忏悔录', '上帝之城'].forEach((t, i) => { mk('rect', { x: 650 + i * 46, y: GY - 150, width: 38, height: 56, rx: 2, fill: 'rgba(200,170,120,.25)', stroke: '#d9c9a8', 'stroke-width': 1.8 }, books); });
    const scroll = P(svg, `M660,${GY - 96} L730,${GY - 96}`, { c: LIGHT, w: 2.4, op: 0 });
    const lTag = lab(svg, 720, 60, '这些本事，后来神都用上了', { s: 24, c: GOLD }), lNv = lab(svg, 400, 60, '每次都躲过去，就学不会读书写字', { s: 22, c: SOFT });
    const light = glow(svg, 720, 120, 110, { rays: 10, a: .6, ray: .18 });
    k1.show(tl, tE - .4); SHOW(tl, lD1, tE - .2); k1.breathe(tl, tE, tU + 6);
    T.show(tl, tN - .5); on(tl, rod, tN - .5, .4); k2.show(tl, tN - .4); SHOW(tl, lD2, tN - .2); T.breathe(tl, tN, tU + 6);
    strike(tl, svg, T, k2, tN + .9);
    SHOW(tl, lNv, tNv); fadeOut(tl, lNv, tU - .3, .3);
    man.show(tl, tSk); on(tl, [dk, chM], tSk, .6); on(tl, scroll, tSk + .2, .4); man.breathe(tl, tSk, tU + 6);
    for (let i = 0; i < 4; i++) man.pose(tl, tSk + .4 + i * .7, { a1: 66 + (i % 2) * 10, e1: 42 - (i % 2) * 12 }, .35);
    on(tl, books, tU, .6); on(tl, light, tU, 1.2); SHOW(tl, lTag, tU + .2);
  };

  // ── 晚饭桌上：孩子的手心红红的，眼泪汪汪；大人们哈哈大笑：“这算什么，我们小时候挨得比你多多了！”
  A.dinner = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTb = OPT(AT, s, 'table', t0 + 1.6), tJk = OPT(AT, s, 'joke', tTb + 1.4), tSy = OPT(AT, s, 'say', tJk + 1.6), tLa = OPT(AT, s, 'laugh', tSy + 2.6);
    ground(svg, 100, 900, GY, { a: .34 });
    table(svg, 330, 670, GY - 96, GY);
    const dishes = mk('g', { opacity: 0 }, svg); [400, 500, 600].forEach(x => P(dishes, `M${x - 26},${GY - 100} Q${x},${GY - 84} ${x + 26},${GY - 100}`, { c: LIGHT, w: 2.2 }));
    const dad = person(svg, { x: 270, y: GY, h: 210, op: 0, beard: true }); dad.pose(tl, 0, 'sit', .01); dad.face(tl, 0, 'smile', .01);
    const mom = person(svg, { x: 500, y: GY, h: 200, op: 0, dress: true, look: 0 }); mom.face(tl, 0, 'smile', .01);
    const kid = person(svg, { x: 730, y: GY, h: 120, op: 0, kind: 'child', hair: true, f: -1 }); kid.pose(tl, 0, 'sit', .01, { a1: 50, e1: 50 }); kid.face(tl, 0, 'sad', .01);
    const chD = chair(svg, dad, 270, GY, 1), chK = chair(svg, kid, 730, GY, -1); hide(chD, chK);
    const hp = kid.handAt(1); const red = mk('circle', { cx: hp[0], cy: hp[1], r: 9, fill: 'rgba(235,90,70,.75)', opacity: 0 }, svg);
    const bS = bubble(svg, 330, 80, 420, 60, 280, 140, { t: '这算什么，我们小时候挨得比你多多了！', s: 22, c: WARM, tc: WARM });
    const lJk = lab(svg, 760, 60, '当笑话讲', { s: 24, c: SOFT });
    kid.show(tl, tE - .4); on(tl, chK, tE - .4, .6); on(tl, red, tE - .2, .5); tl.to(red, { scale: 1.3, svgOrigin: `${hp[0]} ${hp[1]}`, duration: .5, yoyo: true, repeat: 5 }, tE); kid.tears(tl, t0 + .4, 3); kid.breathe(tl, tE, tLa + 6);
    dad.show(tl, tTb - .4); on(tl, chD, tTb - .4, .6); mom.show(tl, tTb - .3); on(tl, dishes, tTb - .2, .5); dad.breathe(tl, tTb, tLa + 6); mom.breathe(tl, tTb, tLa + 6);
    SHOW(tl, lJk, tJk); dad.talk(tl, tJk, 1.4, 'talkh'); dad.gesture(tl, tJk, 1.4, .6);
    POP(tl, bS, tSy); dad.talk(tl, tSy, 2.2, 'talkh'); UNPOP(tl, bS, tLa - .1);
    [dad, mom].forEach((p, i) => { p.face(tl, tLa + i * .1, 'laugh'); p.shakeBody(tl, tLa, 2.4, .8); p.pose(tl, tLa, { a1: 30, e1: 110, lean: -8, head: -10 }, .4); });
    haha(tl, svg, 270, 110, tLa, 2.4); haha(tl, svg, 520, 90, tLa + .2, 2.4);
    kid.face(tl, tLa + .4, 'cry'); kid.pose(tl, tLa + .4, { head: 16 }, .5);
  };

  // ── 先抱一抱他：同一道红印，在大人眼里是一个小点，在孩子眼里大得不得了；大人蹲下来抱住孩子
  A.hug9 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSm = OPT(AT, s, 'small', t0 + 1.2), tBg = OPT(AT, s, 'big', tSm + 1.6), tHg = OPT(AT, s, 'hug', tBg + 2.2);
    ground(svg, 150, 850, GY, { a: .34 });
    const ad = person(svg, { x: 380, y: GY, h: 220, op: 0, hair: true }), kid = person(svg, { x: 600, y: GY, h: 126, op: 0, kind: 'child', hair: true, f: -1 });
    ad.face(tl, 0, 'neutral', .01); kid.face(tl, 0, 'sad', .01);
    const tb = bubble(svg, 300, 110, 150, 100, 360, 170, { kind: 'think' }); mk('circle', { cx: 300, cy: 112, r: 4, fill: 'rgba(235,90,70,.8)' }, tb.inner);
    const kb = bubble(svg, 700, 110, 220, 150, 620, 250, { kind: 'think' }); mk('circle', { cx: 700, cy: 112, r: 46, fill: 'rgba(235,90,70,.6)', stroke: '#f09080', 'stroke-width': 2 }, kb.inner);
    const lSm = lab(svg, 300, 200, '小事', { s: 22, c: SOFT }), lBg = lab(svg, 875, 118, '天大的事', { s: 24, c: BADL });
    ad.show(tl, tE - .4); kid.show(tl, tE - .3); ad.breathe(tl, tE, tHg + 6); kid.breathe(tl, tE, tHg + 6); kid.tears(tl, t0, 2);
    POP(tl, tb, tSm); SHOW(tl, lSm, tSm + .2); POP(tl, kb, tBg); SHOW(tl, lBg, tBg + .2); ad.face(tl, tBg + .4, 'wow');
    UNPOP(tl, tb, tHg - .3); UNPOP(tl, kb, tHg - .3); fadeOut(tl, [lSm, lBg], tHg - .3, .3);
    ad.walk(tl, tHg - .2, 530, .8); ad.pose(tl, tHg + .6, 'kneel1', .6, { a1: 70, e1: 70, a2: 60, e2: 80, lean: 10, head: 8 });
    ad.face(tl, tHg + .6, 'smile'); kid.pose(tl, tHg + .8, 'hug', .5); kid.face(tl, tHg + 1.2, 'content'); hearts(tl, svg, 560, GY - 210, tHg + 1.4, 3);
  };

  // ════════ 第八句 ════════
  // ── 坡旅甲：官长指着他逼他咒骂基督；他平静地说“我服事祂八十六年……”；火起来了，他仰着脸，上面是光
  A.polycarp = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOf = OPT(AT, s, 'official', t0 + 2), tSy = OPT(AT, s, 'say', tOf + 2.4), tBu = OPT(AT, s, 'burn', tSy + 4), tLo = OPT(AT, s, 'love', tBu + 2);
    const tNm = OPT(AT, s, 'name', tE - .2), tNv = OPT(AT, s, 'never', tSy + 1.6);
    ground(svg, 100, 900, GY, { a: .34 });
    const pc = person(svg, { x: 560, y: GY, h: 210, op: 0, beard: true, f: -1 }); pc.pose(tl, 0, { lean: 6, curv: 6, head: 6 }, .01); pc.face(tl, 0, 'smile', .01);
    const of = person(svg, { x: 290, y: GY, h: 220, op: 0 }); of.face(tl, 0, 'angry', .01);
    const lN = lab(svg, 560, GY + 32, '坡旅甲（约 69—155）', { s: 22, c: WARM });
    const bO = bubble(svg, 270, 90, 200, 56, 300, 140, { t: '咒骂基督！', s: 24, c: BADL, tc: BADL, kind: 'shout' });
    const bP = bubble(svg, 640, 80, 380, 92, 580, 150, {});
    text(bP.inner, 640, 70, '我服事祂八十六年，', { s: 22, c: WARM }); const bP2 = text(bP.inner, 640, 104, '祂从来没有亏待过我', { s: 22, c: WARM }); gsap.set(bP2, { opacity: 0 });
    const fire = fireG(svg, 560, GY, 8, 220, 120), light = glow(svg, 560, 70, 120, { rays: 12, a: .75, ray: .22 });
    const lLo = lab(svg, 500, 30, '这种不怕，是从很大的爱里来的', { s: 26, c: GOLD });
    pc.show(tl, tE - .4); SHOW(tl, lN, tNm); pc.breathe(tl, tE, tLo + 6);
    of.show(tl, tOf - .4); of.pose(tl, tOf, { a1: 92, e1: 0, lean: 6 }, .35); POP(tl, bO, tOf + .2); of.talk(tl, tOf + .2, 1.4, 'talkf'); of.breathe(tl, tOf, tLo + 6);
    UNPOP(tl, bO, tSy - .3); POP(tl, bP, tSy); SHOW(tl, bP2, tNv); pc.talk(tl, tSy, 2.6); pc.pose(tl, tSy, { a1: 30, e1: 70, a2: 26, e2: 74 }, .5);
    UNPOP(tl, bP, tBu - .3); of.fade(tl, tBu - .3, .35, .6); fadeOut(tl, lN, tBu - .3, .3);
    on(tl, fire.g, tBu, .8); flicker(tl, fire, tBu, tLo + 6); pc.pose(tl, tBu + .3, 'pray', .6); pc.to(tl, tBu + .3, .6, { head: -20 }); pc.face(tl, tBu + .5, 'content');
    on(tl, light, tBu + .6, 1.4); SHOW(tl, lLo, tLo); tl.to(fire.g, { opacity: .45, duration: 1.2 }, tLo + .4);
  };

  // ── 另一种“不怕”：大人抱着胳膊笑，孩子捂着手心哭——疼不在自己身上
  A.notmypain = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNm = OPT(AT, s, 'notme', t0 + 2.4);
    ground(svg, 150, 850, GY, { a: .34 });
    const ad = person(svg, { x: 380, y: GY, h: 220, op: 0, beard: true }); ad.pose(tl, 0, 'cross', .01); ad.face(tl, 0, 'laugh', .01);
    const kid = person(svg, { x: 600, y: GY, h: 126, op: 0, kind: 'child', hair: true, f: -1 }); kid.pose(tl, 0, { a1: 30, e1: 120, a2: 26, e2: 118, head: 12 }, .01); kid.face(tl, 0, 'cry', .01);
    const kc = kid.handAt(1); const zap = P(svg, `M${kc[0] - 6},${kc[1] - 40} L${kc[0] + 8},${kc[1] - 24} L${kc[0] - 4},${kc[1] - 20} L${kc[0] + 10},${kc[1] - 2}`, { c: '#ffd36b', w: 3, op: 0 });
    const lNm = lab(svg, 500, 60, '疼，不在自己身上', { s: 26, c: SOFT });
    ad.show(tl, tE - .4); kid.show(tl, tE - .3); ad.breathe(tl, tE, tNm + 6); kid.tears(tl, tE, 4); kid.shakeBody(tl, tE, 3, .6);
    haha(tl, svg, 400, GY - 250, t0, 2); ad.shakeBody(tl, t0, 2, .6);
    tl.to(zap, { opacity: 1, duration: .12, yoyo: true, repeat: 7 }, t0 + .5); SHOW(tl, lNm, tNm);
  };

  // ── 同样一张平静的脸：两个人一样平静；胸口里一颗金色发光的心（爱神爱到不怕死），一颗灰色的石头心（麻木）
  A.twohearts = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tH = OPT(AT, s, 'hearts', t0 + 1.6), tL = OPT(AT, s, 'love', tH + 1.6), tN = OPT(AT, s, 'numb', tL + 2);
    ground(svg, 150, 850, GY, { a: .34 });
    const a = person(svg, { x: 330, y: GY, h: 230, op: 0, look: 0 }), b = person(svg, { x: 670, y: GY, h: 230, op: 0, look: 0 });
    [a, b].forEach(p => p.face(tl, 0, 'neutral', .01));
    const ca = a.chestAt(), cb = b.chestAt();
    const hg = heartGold(svg, ca[0], ca[1], 18), hs = heartStone(svg, cb[0], cb[1], 18), gl = glow(svg, ca[0], ca[1], 70, { rays: 8, a: .6, ray: .2 });
    const lL = lab(svg, 330, GY + 34, '爱神爱到不怕死', { s: 24, c: GOLD }), lN = lab(svg, 670, GY + 34, '麻木', { s: 24, c: COOL });
    const lT = lab(svg, 500, 50, '同样一张平静的脸', { s: 26, c: SOFT });
    a.show(tl, tE - .4); b.show(tl, tE - .3); a.breathe(tl, tE, tN + 6); b.breathe(tl, tE, tN + 6); SHOW(tl, lT, t0);
    on(tl, [hg, hs], tH, .6); tl.to([hg, hs], { scale: 1.2, svgOrigin: (i, e) => e._o, duration: .4, yoyo: true, repeat: 1 }, tH + .2);
    on(tl, gl, tL, 1); SHOW(tl, lL, tL + .2); tl.to(hg, { scale: 1.15, svgOrigin: hg._o, duration: .6, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tL + .4);
    SHOW(tl, lN, tN); tl.to(b.outer, { opacity: .65, duration: .8 }, tN + .3);
  };

  // ════════ 第九句 ════════
  // ── 祷告完了就跑出去玩：孩子跪在床边“神啊，明天别让我挨打”，一跳起来抱着球跑出去；桌上的作业本空空的
  A.ballrun = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPr = OPT(AT, s, 'pray', t0 + 1.4), tRu = OPT(AT, s, 'run', tPr + 2.4), tBl = OPT(AT, s, 'blank', tRu + 2), tAk = OPT(AT, s, 'ask', tPr + 1.4);
    ground(svg, 80, 920, GY, { a: .34 });
    const bed = bedG(svg, 120, 340, GY - 70, GY);
    const kid = person(svg, { x: 380, y: GY, h: 126, op: 0, kind: 'child', hair: true, f: -1 }); kid.pose(tl, 0, 'kneelPray', .01); kid.face(tl, 0, 'sleep', .01);
    const b = bubble(svg, 380, 120, 330, 56, 380, 190, { t: '神啊，明天让我别挨打', s: 23, c: WARM, tc: WARM });
    const ball = ballG(svg, 15), bm = mover(ball, 470, GY - 15);
    const dk = desk(svg, 600, 720, GY - 70, GY); hide(dk);
    const nb = mk('g', { opacity: 0 }, svg); mk('rect', { x: 620, y: GY - 84, width: 80, height: 12, rx: 2, fill: 'rgba(241,232,214,.14)', stroke: LIGHT, 'stroke-width': 1.6 }, nb);
    const page = mk('g', { opacity: 0 }, svg); mk('rect', { x: 560, y: 120, width: 200, height: 150, rx: 4, fill: 'rgba(14,13,16,.85)', stroke: LIGHT, 'stroke-width': 2 }, page);
    [0, 1, 2, 3].forEach(i => P(page, `M580,${160 + i * 28} L740,${160 + i * 28}`, { c: '#6f6658', w: 1.6 })); text(page, 660, 146, '作业', { s: 20, c: SOFT });
    const lBl = lab(svg, 660, 96, '一个字没动', { s: 24, c: BADL });
    on(tl, [bed, ball, dk, nb], tE - .4, .6); kid.show(tl, tE - .3); kid.breathe(tl, tE, tBl + 6);
    POP(tl, b, tAk); kid.talk(tl, tAk, 1.6); UNPOP(tl, b, tRu - .2);
    kid.pose(tl, tRu, 'stand', .3); kid.face(tl, tRu, 'laugh'); kid.hop(tl, tRu + .1, 16, 1); kid.walk(tl, tRu + .5, 900, 1.6, { amp: 1.2 });
    bm.to(tl, tRu + .4, .3, { y: GY - 60 }); bm.to(tl, tRu + .7, 1.4, { x: 960, r: 540 }, 'power1.in'); tl.to(ball, { opacity: 0, duration: .3 }, tRu + 2);
    on(tl, page, tBl - .2, .6); SHOW(tl, lBl, tBl + .2); tl.to(page, { scale: 1.06, svgOrigin: '660 195', duration: .4, yoyo: true, repeat: 1 }, tBl + .3);
  };

  // ── 祷告不是开关：按一下“咔嗒”，可是作业不会自己写好；祷告和顺服在一起——跪下祷告，站起来去写
  A.noswitch = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tPr = OPT(AT, s, 'press', t0 + 1.2), tCo = OPT(AT, s, 'conseq', tPr + 1), tTo = OPT(AT, s, 'together', tCo + 2);
    const sw = mk('g', { opacity: 0 }, svg); mk('rect', { x: 200, y: 110, width: 120, height: 180, rx: 12, fill: 'rgba(241,232,214,.08)', stroke: LIGHT, 'stroke-width': 2.6 }, sw);
    const knob = mk('rect', { x: 236, y: 150, width: 48, height: 50, rx: 6, fill: 'rgba(241,232,214,.25)', stroke: LIGHT, 'stroke-width': 2 }, sw); text(sw, 260, 330, '祷告', { s: 26, c: WARM });
    const x = X(svg, 260, 250, 100), lCo = lab(svg, 260, 60, '按一下，就不用承担后果？', { s: 24, c: SOFT });
    ground(svg, 450, 950, GY, { a: .34 });
    const kid = person(svg, { x: 560, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'kneelPray', .01); kid.face(tl, 0, 'sleep', .01);
    const dk = desk(svg, 760, 870, GY - 70, GY); hide(dk);
    const lTo = lab(svg, 700, 60, '祷告 · 顺服', { s: 28, c: GOLD }), link = pen(svg, `M560,${GY - 160} Q680,${GY - 230} 800,${GY - 160}`, { c: GOLD, w: 2.6 }); hide(link);
    on(tl, sw, tE - .4, .6);
    tl.to(knob, { attr: { y: 200 }, duration: .15, ease: 'power3.in' }, tPr); sparkle(tl, svg, 260, 200, tPr + .1, { r: 22 });
    SHOW(tl, lCo, tCo); on(tl, x, tCo + .5, .3); tl.fromTo(x, { scale: 1.6 }, { scale: 1, svgOrigin: '260 230', duration: .3, immediateRender: false }, tCo + .5);
    tl.to([sw, x, lCo], { opacity: .25, duration: .5 }, tTo - .4);
    kid.show(tl, tTo - .4); on(tl, dk, tTo - .4, .5); SHOW(tl, lTo, tTo); kid.breathe(tl, tTo, tTo + 8);
    kid.pose(tl, tTo + 1.2, 'stand', .4); kid.face(tl, tTo + 1.2, 'smile'); kid.walk(tl, tTo + 1.6, 720, 1.4); kid.pose(tl, tTo + 3.1, { a1: 70, e1: 30 }, .3); drawOn(tl, link, tTo + .6, 1);
    for (let i = 0; i < 4; i++) kid.pose(tl, tTo + 3.5 + i * .5, { a1: 66 + (i % 2) * 12, e1: 34 - (i % 2) * 12 }, .25);
  };

  // ════════ 第十句 ════════
  // ── 我不笨：孩子头上亮着“记性 · 悟性”；一个球滚过来，眼睛跟着走了；罚他的大人，背后也藏着一副骰子
  A.notdumb = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tG = OPT(AT, s, 'gift', t0 + 1.4), tPl = OPT(AT, s, 'play', tG + 2.4), tSh = OPT(AT, s, 'sharp', tPl + 2.4), tAl = OPT(AT, s, 'alsoplay', tSh + 1.4);
    ground(svg, 120, 880, GY, { a: .34 });
    const kid = person(svg, { x: 420, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.pose(tl, 0, 'sit', .01); kid.face(tl, 0, 'smile', .01);
    const dk = desk(svg, 470, 570, GY - 62, GY); hide(dk); const chK = chair(svg, kid, 420, GY, 1); hide(chK);
    const lG = lab(svg, 420, 140, '记性 · 悟性', { s: 24, c: GOLD });
    const ball = ballG(svg, 14), bm = mover(ball, 980, GY - 14);
    const ad = person(svg, { x: 760, y: GY, h: 220, op: 0, beard: true, f: -1 }); ad.face(tl, 0, 'frown', .01);
    const rod = rodG(ad.root, 110); ad.hold(rod, 1, 0, 0, -4, 1); hide(rod);
    const diceO = mk('g', {}, ad.root), dice = diceG(diceO, 0, 0, 22); ad.hold(diceO, 2, 6, 0);
    const lAl = lab(svg, 760, 60, '罚我玩的人，自己也在玩', { s: 24, c: SOFT });
    kid.show(tl, tE - .4); on(tl, [dk, chK], tE - .3, .5); kid.breathe(tl, tE, tAl + 6);
    sparkle(tl, svg, 420, GY - 170, tG, { r: 30 }); SHOW(tl, lG, tG + .1);
    on(tl, ball, tPl - .4, .3); bm.to(tl, tPl - .4, 1.6, { x: 640, r: -360 }, 'power2.out'); kid.face(tl, tPl, 'wow'); kid.turn(tl, tPl + .2, 1);
    kid.pose(tl, tPl + 1.2, 'stand', .3); kid.face(tl, tPl + 1.2, 'laugh'); kid.walk(tl, tPl + 1.4, 600, .8); bm.to(tl, tPl + 2.2, .8, { x: 700, y: GY - 60, r: -540 }, 'power1.out'); bm.to(tl, tPl + 3, .5, { y: GY - 14 }, 'power2.in');
    fadeOut(tl, lG, tSh - .3, .3);
    ad.show(tl, tSh - .4); on(tl, rod, tSh - .4, .4); ad.breathe(tl, tSh, tAl + 6); ad.pose(tl, tSh, { a1: 120, e1: 20, a2: -40, e2: 20 }, .4); ad.talk(tl, tSh + .1, 1.2, 'talkf');
    kid.face(tl, tSh + .2, 'worry'); on(tl, dice, tAl, .3); tl.fromTo(dice, { scale: 1.8 }, { scale: 1, duration: .3, svgOrigin: '0 0', immediateRender: false }, tAl); SHOW(tl, lAl, tAl + .2);
    tl.to(dice, { rotation: 360, transformOrigin: '50% 50%', duration: .6, repeat: 2 }, tAl + .4);
  };

  // ════════ 第十一句 ════════
  // ── 大人的游戏：一个大人伸手抓四样东西（名、利、地位、面子）；头上挂起一块牌子：正经事
  A.adultgame = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLi = OPT(AT, s, 'li', t0 + 1), tPo = OPT(AT, s, 'pos', tLi + 1), tFa = OPT(AT, s, 'face', tPo + 1), tGm = OPT(AT, s, 'game', tFa + 1.4), tSe = OPT(AT, s, 'serious', tGm + 3);
    ground(svg, 120, 880, GY, { a: .34 });
    const ad = person(svg, { x: 500, y: GY, h: 220, op: 0, hair: true, look: 0 }); ad.face(tl, 0, 'grin', .01);
    const items = [[260, 150, '名', 'trophy'], [400, 90, '利', 'coin'], [600, 90, '地位', 'chair'], [740, 150, '面子', 'mask']].map(([x, y, n, k]) => {
      const g = mk('g', { opacity: 0 }, svg);
      if (k === 'trophy') P(g, `M${x - 22},${y - 22} L${x + 22},${y - 22} Q${x + 22},${y + 10} ${x},${y + 14} Q${x - 22},${y + 10} ${x - 22},${y - 22} Z M${x},${y + 14} L${x},${y + 26} M${x - 14},${y + 30} L${x + 14},${y + 30}`, { c: GOLD, w: 2.4, fill: rgba(GOLD, .2) });
      if (k === 'coin') { [0, 1, 2].forEach(i => mk('ellipse', { cx: x, cy: y + 18 - i * 12, rx: 24, ry: 8, fill: rgba(GOLD, .25), stroke: GOLD, 'stroke-width': 2 }, g)); }
      if (k === 'chair') P(g, `M${x - 20},${y + 30} L${x - 20},${y} L${x + 20},${y} L${x + 20},${y + 30} M${x - 20},${y} L${x - 22},${y - 34} Q${x},${y - 46} ${x + 22},${y - 34} L${x + 20},${y}`, { c: GOLD, w: 2.4, fill: rgba(GOLD, .14) });
      if (k === 'mask') P(g, `M${x - 26},${y - 14} Q${x},${y - 26} ${x + 26},${y - 14} Q${x + 24},${y + 18} ${x},${y + 22} Q${x - 24},${y + 18} ${x - 26},${y - 14} Z M${x - 12},${y - 4} l6,0 M${x + 6},${y - 4} l6,0 M${x - 8},${y + 8} Q${x},${y + 13} ${x + 8},${y + 8}`, { c: GOLD, w: 2.2, fill: rgba(GOLD, .12) });
      const t = text(g, x, y + 64, n, { s: 24, c: WARM }); return g; });
    const ts = [t0, tLi, tPo, tFa], arm = [[-150, 30], [150, -30], [-150, 10], [150, 10]];
    const sign = mk('g', { opacity: 0 }, svg), sm = mover(sign, 500, -60); P(sign, 'M-40,-60 L0,-90 L40,-60', { c: '#d9c9a8', w: 2 }); mk('rect', { x: -70, y: -60, width: 140, height: 56, rx: 6, fill: 'rgba(14,13,16,.9)', stroke: '#d9c9a8', 'stroke-width': 2.4 }, sign); text(sign, 0, -22, '正经事', { s: 28, c: GOLD });
    const lGm = lab(svg, 500, GY + 34, '这些都是大人的游戏', { s: 24, c: SOFT });
    ad.show(tl, tE - .4); ad.breathe(tl, tE, tSe + 6);
    items.forEach((g, i) => { on(tl, g, ts[i], .5); tl.fromTo(g, { y: -10 }, { y: 0, duration: .5, immediateRender: false }, ts[i]);
      ad.turn(tl, ts[i], i < 2 ? -1 : 1, .2); ad.pose(tl, ts[i], i === 1 || i === 2 ? 'reachUp' : { a1: 112, e1: 0, a2: 40, e2: 40, head: -10 }, .35); });
    ad.pose(tl, tGm, 'up', .5); ad.face(tl, tGm, 'laugh'); SHOW(tl, lGm, tGm + .2); items.forEach((g, i) => tl.to(g, { y: -8, duration: .4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, tGm + i * .1));
    on(tl, sign, tSe - .3, .2); sm.to(tl, tSe - .3, .6, { y: 120 }, 'bounce.out'); ad.pose(tl, tSe, 'stand', .5); ad.face(tl, tSe, 'smile');
  };

  // ── 盯着屏幕的父子：爸爸坐在沙发上盯着股票，一会儿红一会儿绿，脸也一会儿红一会儿白；一抬头看见儿子在玩游戏，吼一声“就知道玩！”
  // 两个人都在盯着一块屏幕；后来上面亮起光——有一位看出来了，也可怜我们
  A.screens = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSt = OPT(AT, s, 'stock', t0 + 1.2), tRg = OPT(AT, s, 'rg', tSt + 1.4), tFc = OPT(AT, s, 'face', tRg + 1.4), tLk = OPT(AT, s, 'look', tFc + 2), tSh = OPT(AT, s, 'shout', tLk + 1.2), tBo = OPT(AT, s, 'both', tSh + 1.6), tSe = OPT(AT, s, 'seen', tBo + 6);
    ground(svg, 100, 900, GY, { a: .34 });
    const sofa = sofaG(svg, 150, 380, GY - 47, GY);
    const dad = person(svg, { x: 260, y: GY, h: 210, op: 0, hair: true }); dad.pose(tl, 0, 'sit', .01, { a1: 50, e1: 80, head: 18 }); dad.face(tl, 0, 'neutral', .01);
    const ph = screenG(dad.root, 0, 0, 30, 46); dad.hold(ph, 1, 8, -10);
    const chart = mk('g', { opacity: 0 }, svg); mk('rect', { x: 120, y: 60, width: 260, height: 130, rx: 8, fill: 'rgba(14,16,24,.92)', stroke: '#cfd8e8', 'stroke-width': 2 }, chart);
    const cu = P(chart, 'M140,160 L180,130 L210,145 L250,100 L290,120 L330,80 L360,90', { c: RED, w: 3 }), cd = P(chart, 'M140,90 L180,110 L210,100 L250,140 L290,130 L330,165 L360,170', { c: GREEN, w: 3, op: 0 });
    const kid = person(svg, { x: 700, y: GY, h: 120, op: 0, kind: 'child', hair: true, f: -1 }); kid.pose(tl, 0, 'sitFloor', .01, { a1: 60, e1: 60, a2: 50, e2: 70, head: 16 }); kid.face(tl, 0, 'grin', .01);
    const gm = screenG(kid.root, 0, 0, 44, 28, { lit: '#ffd09f' }); kid.hold(gm, 1, 6, -6);
    const sh = bubble(svg, 380, 80, 220, 64, 300, 150, { t: '就知道玩！', s: 28, c: BADL, tc: BADL, kind: 'shout' });
    const lBo = lab(svg, 500, GY + 34, '两个人，都在盯着一块屏幕', { s: 24, c: WARM });
    const light = glow(svg, 500, 40, 160, { rays: 12, a: .6, ray: .2 });
    on(tl, sofa, tE - .4, .6); dad.show(tl, tE - .3); on(tl, ph, tE - .3, .4); kid.show(tl, tE - .2); on(tl, gm, tE - .2, .4); dad.breathe(tl, tE, tSe + 6); kid.breathe(tl, tE, tSe + 6);
    tl.to(gm._lit, { opacity: .4, duration: .3, yoyo: true, repeat: 41 }, tE);
    on(tl, chart, tSt, .5);
    for (let i = 0; i < 6; i++) { const t = tRg + i * .7; tl.to(cu, { opacity: i % 2 ? 1 : 0, duration: .15 }, t); tl.to(cd, { opacity: i % 2 ? 0 : 1, duration: .15 }, t); }
    dad.face(tl, tFc, 'wow'); dad.blush(tl, tFc + .1, .3); tl.to(dad._bl, { opacity: 0, duration: .3, yoyo: true, repeat: 5 }, tFc + .6); dad.face(tl, tFc + 1, 'worry'); dad.sweat(tl, tFc + .8, 1.2);
    tl.to(chart, { opacity: 0, duration: .4 }, tLk - .3);
    dad.to(tl, tLk, .4, { head: -4 }); dad.face(tl, tLk, 'angry'); dad.pose(tl, tSh - .3, 'stand', .3); dad.pose(tl, tSh, { a1: 96, e1: 0, lean: 8 }, .25);
    POP(tl, sh, tSh); dad.talk(tl, tSh, 1.2, 'talkf'); kid.face(tl, tSh + .2, 'worry'); UNPOP(tl, sh, tBo - .2);
    dad.pose(tl, tBo - .2, 'sit', .4, { a1: 50, e1: 80, head: 18 }); dad.face(tl, tBo, 'neutral'); kid.face(tl, tBo, 'grin');
    SHOW(tl, lBo, tBo + .2); [ph, gm].forEach(g => tl.to(g, { scale: 1.4, svgOrigin: '0 0', duration: .4, yoyo: true, repeat: 3 }, tBo + .3));
    on(tl, light, tSe, 1.6); fadeOut(tl, lBo, tSe, .5);
  };

  // ════════ 第十二句 ════════
  // ── 玩具变大了，心没有换：小时候手里一个球；长大了手里一篇演讲稿，台下掌声；两个人心口是同一颗写着“赢”的心
  A.toys = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGr = OPT(AT, s, 'grow', t0 + 1.8), tSp = OPT(AT, s, 'speech', tGr + 1.4), tSa = OPT(AT, s, 'same', tSp + 2);
    ground(svg, 100, 900, GY, { a: .34 });
    const kid = person(svg, { x: 260, y: GY, h: 130, op: 0, kind: 'child', hair: true }); kid.face(tl, 0, 'laugh', .01); kid.pose(tl, 0, { a1: 80, e1: 20 }, .01);
    const ball = ballG(kid.root, 15); kid.hold(ball, 1, 10, -6);
    const man = person(svg, { x: 680, y: GY, h: 220, op: 0, beard: true }); man.face(tl, 0, 'grin', .01); man.pose(tl, 0, { a1: 80, e1: 20, a2: 140, e2: 10 }, .01);
    const sc = mk('g', {}, man.root); mk('rect', { x: -6, y: -40, width: 34, height: 48, rx: 3, fill: 'rgba(241,232,214,.2)', stroke: LIGHT, 'stroke-width': 2 }, sc); man.hold(sc, 1, 0, 0); hide(sc);
    const cr = crowdG(svg, 820, 960, GY + 4, 3);
    const arrow = pen(svg, `M360,${GY - 120} Q470,${GY - 170} 580,${GY - 120}`, { c: SOFT, w: 2.4 }); hide(arrow);
    const lGr = lab(svg, 470, GY - 180, '长大以后', { s: 22, c: SOFT });
    const kc = kid.chestAt(), mc = man.chestAt();
    const hk = heartG(svg, kc[0], kc[1], 14, { fill: rgba(GOLD, .25), c: GOLD }), hm = heartG(svg, mc[0], mc[1], 18, { fill: rgba(GOLD, .25), c: GOLD });
    const wk = lab(svg, kc[0], kc[1] + 7, '赢', { s: 14, c: '#fff1c8' }), wm = lab(svg, mc[0], mc[1] + 8, '赢', { s: 18, c: '#fff1c8' });
    const lSa = lab(svg, 500, GY + 34, '玩具变大了，心没有换', { s: 26, c: GOLD });
    kid.show(tl, tE - .4); on(tl, ball, tE - .4, .5); kid.breathe(tl, tE, tSa + 6); kid.hop(tl, t0 + .3, 12, 2);
    drawOn(tl, arrow, tGr, .8); SHOW(tl, lGr, tGr + .2);
    man.show(tl, tSp - .3); on(tl, sc, tSp - .3, .5); on(tl, cr, tSp, .5); man.breathe(tl, tSp, tSa + 6); man.gesture(tl, tSp + .2, 2.2, .7); man.talk(tl, tSp + .2, 2);
    haha(tl, svg, 890, GY - 70, tSp + .6, 2, { words: ['好', '妙'], s: 22, c: GOLD });
    on(tl, [hk, hm, wk, wm], tSa, .5); SHOW(tl, lSa, tSa + .2); tl.to([hk, hm], { scale: 1.25, svgOrigin: (i, e) => e._o, duration: .4, yoyo: true, repeat: 3 }, tSa + .3);
  };

  // ── 把心交给神：一个人抱着越来越大的玩具盒子，放下；捧出一颗心，心往上升进光里，变成暖暖的金色
  A.giveheart = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBi = OPT(AT, s, 'bigger', t0 + 1.2), tHe = OPT(AT, s, 'heart', tBi + 2), tGv = OPT(AT, s, 'give', tHe + 2.4);
    ground(svg, 150, 850, GY, { a: .34 });
    const p = person(svg, { x: 420, y: GY, h: 220, op: 0, hair: true }); p.face(tl, 0, 'smile', .01); p.pose(tl, 0, 'carry', .01);
    const box = mk('g', { opacity: 0 }, svg), bx = mover(box, p.handAt(1)[0] + 10, p.handAt(1)[1] - 20);
    mk('rect', { x: -40, y: -40, width: 80, height: 60, rx: 4, fill: 'rgba(200,170,120,.2)', stroke: '#d9c9a8', 'stroke-width': 2.4 }, box); P(box, 'M-40,-20 L40,-20 M0,-40 L0,20', { c: '#d9c9a8', w: 2 });
    const lBi = lab(svg, 500, 60, '不是换一个更大的玩具', { s: 24, c: SOFT });
    const light = glow(svg, 640, 80, 120, { rays: 12, a: .7, ray: .2 });
    const hrt = heartG(svg, 0, 0, 20, { fill: 'rgba(180,170,160,.3)', c: '#c8bfb0' }), hm = mover(hrt, 0, 0);
    const lHe = lab(svg, 420, GY + 34, '只想赢、只想被人夸的心', { s: 24, c: WARM }), lGv = lab(svg, 640, 210, '交给神', { s: 28, c: GOLD });
    p.show(tl, tE - .4); on(tl, box, tE - .4, .5); p.breathe(tl, tE, tGv + 6);
    bx.to(tl, tBi, .6, { sc: 1.5 }); bx.to(tl, tBi + .8, .6, { sc: 2.1 }); SHOW(tl, lBi, tBi); p.sweat(tl, tBi + 1, 1.2);
    p.pose(tl, tHe - .6, { a1: 30, e1: 30, a2: 20, e2: 30 }, .4); bx.to(tl, tHe - .6, .5, { x: 590, y: GY - 42 }, 'power2.in'); tl.to(box, { opacity: .3, duration: .4 }, tHe - .2); fadeOut(tl, lBi, tHe - .3, .3);
    p.pose(tl, tHe, 'give', .5); const hp = p.handAt(1); hm.set(tl, 0, { x: hp[0] + 8, y: hp[1] - 16 }); on(tl, hrt, tHe + .2, .5); SHOW(tl, lHe, tHe + .3);
    p.turn(tl, tGv - .5, 1); p.pose(tl, tGv - .3, 'up', .5); on(tl, light, tGv - .4, 1); hm.to(tl, tGv, 1.6, { x: 640, y: 110 }, 'sine.inOut'); fadeOut(tl, lHe, tGv, .4);
    tl.to(hrt.firstChild, { attr: { fill: rgba(GOLD, .55), stroke: '#ffe2a0' }, duration: .8 }, tGv + 1.2); SHOW(tl, lGv, tGv + 1.4); p.face(tl, tGv + .4, 'content');
  };

  // ════════ 第十三、十四句 ════════
  // ── 打人的老师：左边课堂里打了孩子；他转身走进办公室，跟同事为一点小事争起来，争输了，脸涨得通红，头上冒气，说不出话
  A.teacherfight = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHit = OPT(AT, s, 'hit', t0 + 1.8), tOf = OPT(AT, s, 'office', tHit + 1.4), tAr = OPT(AT, s, 'argue', tOf + 1.6), tLo = OPT(AT, s, 'lose', tAr + 2.2), tRe = OPT(AT, s, 'red', tLo + 1), tSp = OPT(AT, s, 'speechless', tRe + 1.4), tBg = OPT(AT, s, 'bigger', tSp + 3);
    ground(svg, 40, 960, GY, { a: .34 }); P(svg, `M500,${GY} L500,${GY - 250}`, { c: '#6f6658', w: 2, dash: '6 8' });
    const lC = lab(svg, 250, 40, '课 堂', { s: 22, c: SOFT }), lO = lab(svg, 750, 40, '办 公 室', { s: 22, c: SOFT });
    const T = person(svg, { x: 200, y: GY, h: 220, op: 0, beard: true }); T.face(tl, 0, 'frown', .01); const rod = rodG(T.root, 110); T.hold(rod, 1, 0, 0, -4, 1); T.pose(tl, 0, ROD_REST, .01);
    const K = person(svg, { x: 380, y: GY, h: 120, op: 0, kind: 'child', hair: true, f: -1 }); K.face(tl, 0, 'worry', .01);
    const C = person(svg, { x: 860, y: GY, h: 220, op: 0, hair: true, f: -1 }); C.face(tl, 0, 'neutral', .01);
    const b1 = bubble(svg, 650, 100, 120, 54, 680, 150, { t: '……！', s: 26, c: BADL, tc: BADL, kind: 'shout' }), b2 = bubble(svg, 850, 90, 120, 54, 850, 140, { t: '……！', s: 26, c: COOL, tc: COOL, kind: 'shout' });
    const lLo = lab(svg, 740, GY + 34, '争输了', { s: 24, c: SOFT });
    const lBg = lab(svg, 500, GY + 34, '比我打球输了的时候，嫉恨还要大', { s: 24, c: BADL });
    T.show(tl, tE - .4); on(tl, rod, tE - .4, .4); K.show(tl, tE - .3); SHOW(tl, lC, tE - .2); T.breathe(tl, tE, tBg + 6);
    strike(tl, svg, T, K, tHit + .2);
    SHOW(tl, lO, tOf - .3); C.show(tl, tOf - .3); C.breathe(tl, tOf, tBg + 6); tl.to(rod, { opacity: 0, duration: .3 }, tOf); T.face(tl, tOf, 'neutral');
    T.walk(tl, tOf, 680, Math.min(1.8, Math.max(1, tAr - tOf - .1))); K.fade(tl, tOf + .4, .35);
    T.pose(tl, tAr, { a1: 96, e1: 0, lean: 6 }, .3); T.face(tl, tAr, 'talkf'); C.pose(tl, tAr + .3, { a1: 96, e1: 0, lean: 6 }, .3);
    POP(tl, b1, tAr); T.talk(tl, tAr, 1.2, 'talkf'); POP(tl, b2, tAr + .6); C.talk(tl, tAr + .6, 1.2, 'talkf'); T.gesture(tl, tAr, 1.6, .9); C.gesture(tl, tAr + .4, 1.6, .9);
    UNPOP(tl, b1, tLo - .2); C.face(tl, tLo, 'grin'); C.pose(tl, tLo, 'cross', .4); SHOW(tl, lLo, tLo); T.pose(tl, tLo, { a1: 10, e1: 30, a2: -6, e2: 30, head: 6 }, .4);
    UNPOP(tl, b2, tRe - .2); T.face(tl, tRe, 'angry'); T.blush(tl, tRe, .3); steam(tl, svg, 690, GY - 260, tRe + .2, 3); T.shakeBody(tl, tRe + .2, 2.4, .7);
    T.face(tl, tSp, 'frown'); fadeOut(tl, lLo, tBg - .3, .3); SHOW(tl, lBg, tBg);
  };

  // ── 打人的和挨打的，心是一样的：老师和孩子胸口里是同一颗皱巴巴的心；嫉妒比语言还早；长大以后学会了藏——这位老师没藏住
  A.samehearts = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tEa = OPT(AT, s, 'early', t0 + 2.4), tHi = OPT(AT, s, 'hide', tEa + 2.4), tNo = OPT(AT, s, 'notHide', tHi + 1.6);
    ground(svg, 150, 850, GY, { a: .34 });
    const T = person(svg, { x: 360, y: GY, h: 220, op: 0, beard: true }), K = person(svg, { x: 640, y: GY, h: 126, op: 0, kind: 'child', hair: true, f: -1 });
    T.face(tl, 0, 'frown', .01); K.face(tl, 0, 'frown', .01);
    const ct = T.chestAt(), ck = K.chestAt(), JC = '#a8b890';
    const hT = heartG(svg, ct[0], ct[1], 18, { fill: 'rgba(150,170,120,.35)', c: JC }), hK = heartG(svg, ck[0], ck[1], 12, { fill: 'rgba(150,170,120,.35)', c: JC });
    const lT = lab(svg, 500, 50, '打人的和挨打的，心是一样的', { s: 26, c: WARM }), lEa = lab(svg, 500, GY + 34, '嫉妒，比语言还早', { s: 24, c: SOFT });
    const lHi = lab(svg, 300, GY + 34, '学会了藏', { s: 24, c: SOFT }), lNo = lab(svg, 360, 100, '没藏住', { s: 26, c: BADL });
    T.show(tl, tE - .4); K.show(tl, tE - .3); T.breathe(tl, tE, tNo + 6); K.breathe(tl, tE, tNo + 6);
    on(tl, [hT, hK], t0 + .2, .6); SHOW(tl, lT, t0); tl.to([hT, hK], { scale: 1.2, svgOrigin: (i, e) => e._o, duration: .4, yoyo: true, repeat: 3 }, t0 + .4);
    SHOW(tl, lEa, tEa); fadeOut(tl, lEa, tHi - .3, .3);
    T.pose(tl, tHi, { a1: 40, e1: 110, a2: 30, e2: 116 }, .5); tl.to(hT, { opacity: .15, duration: .5 }, tHi + .2); SHOW(tl, lHi, tHi + .2); T.face(tl, tHi + .2, 'smile');
    fadeOut(tl, lHi, tNo - .2, .3); T.pose(tl, tNo, { a1: 96, e1: 0, a2: -20, e2: 20, lean: 6 }, .3); T.face(tl, tNo, 'angry'); T.blush(tl, tNo, .3);
    tl.to(hT, { opacity: 1, scale: 1.5, svgOrigin: hT._o, duration: .4 }, tNo); tl.to(hT.firstChild, { attr: { fill: 'rgba(230,110,90,.5)', stroke: '#f09080' }, duration: .4 }, tNo); SHOW(tl, lNo, tNo + .2); steam(tl, svg, 370, GY - 260, tNo + .3, 2.4);
  };

  // ── 论断人：一个人伸出手指指着别人，另外三根手指正指着自己
  A.finger = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBk = OPT(AT, s, 'back', t0 + 2.6), tSm = OPT(AT, s, 'same', tBk + 1.6);
    ground(svg, 150, 850, GY, { a: .34 });
    const a = person(svg, { x: 330, y: GY, h: 220, op: 0, hair: true }), b = person(svg, { x: 700, y: GY, h: 220, op: 0, f: -1 });
    a.face(tl, 0, 'angry', .01); b.face(tl, 0, 'worry', .01);
    a.pose(tl, t0, 'point', .4); const hp = a.handAt(1), ch = a.chestAt();
    const arO = pen(svg, `M${hp[0] + 12},${hp[1]} L${hp[0] + 200},${hp[1]}`, { c: BADL, w: 2.8 }); hide(arO);
    const tipO = P(svg, `M${hp[0] + 188},${hp[1] - 9} L${hp[0] + 202},${hp[1]} L${hp[0] + 188},${hp[1] + 9}`, { c: BADL, w: 2.8, op: 0 });
    const arB = [0, 1, 2].map(i => { const e = pen(svg, `M${hp[0]},${hp[1] + 8 + i * 6} C${hp[0] + 10},${hp[1] + 70 + i * 26} ${ch[0] + 60},${ch[1] + 80 + i * 20} ${ch[0] + 14},${ch[1] + 10 + i * 8}`, { c: GOLD, w: 2.4 }); hide(e); return e; });
    const lBk = lab(svg, 330, 60, '自己所行却和别人一样', { s: 24, c: GOLD });
    a.show(tl, tE - .4); b.show(tl, tE - .3); a.breathe(tl, tE, tBk + 6); b.breathe(tl, tE, tBk + 6);
    drawOn(tl, arO, t0 + .5, .5); on(tl, tipO, t0 + .9, .2); a.talk(tl, t0 + .4, 1.6, 'talkf'); b.pose(tl, t0 + .6, { a1: 30, e1: 100, a2: 26, e2: 104 }, .4);
    arB.forEach((e, i) => drawOn(tl, e, tBk + i * .2, .7)); SHOW(tl, lBk, tSm); a.face(tl, tBk + .9, 'wow'); a.pose(tl, tBk + .9, { a1: 40, e1: 110, a2: 30, e2: 116 }, .5);
  };

  // ── 都需要神的怜悯：孩子、大人、学生、老师站成一排（老师放下了教鞭），光从上面照下来，他们都抬起头
  A.mercyall = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTe = OPT(AT, s, 'teacher', t0 + 1.2), tSa = OPT(AT, s, 'same', tTe + 1.2), tMe = OPT(AT, s, 'mercy', tSa + 1.4);
    const tAd = OPT(AT, s, 'adult', t0 + .6), tKd = OPT(AT, s, 'kid', tAd + .6);
    ground(svg, 100, 900, GY, { a: .34 });
    const ps = [person(svg, { x: 200, y: GY, h: 126, op: 0, kind: 'child', hair: true }), person(svg, { x: 380, y: GY, h: 210, op: 0, dress: true }),
      person(svg, { x: 600, y: GY, h: 140, op: 0, kind: 'child', hair: true, f: -1 }), person(svg, { x: 790, y: GY, h: 220, op: 0, beard: true, f: -1 })];
    ps.forEach(p => p.face(tl, 0, 'neutral', .01));
    const rod = rodG(ps[3].root, 100); ps[3].hold(rod, 1, 0, 0, -4, 1);
    const tags = [['孩子', 200, tKd], ['大人', 380, tAd], ['学生', 600, tTe], ['老师', 790, tTe + .4]].map(([n, x, t]) => [lab(svg, x, GY + 32, n, { s: 22, c: WARM }), t]);
    const light = glow(svg, 500, 40, 200, { rays: 16, a: .7, ray: .22 }), lMe = lab(svg, 590, 205, '都需要神的怜悯', { s: 28, c: GOLD });   // 放在大人和老师中间，不碰任何人的头
    showAll(tl, ps.slice(0, 2), tE - .4); ps.forEach(p => p.breathe(tl, tE, tMe + 6)); tags.forEach(([g, t]) => SHOW(tl, g, t));
    ps[2].show(tl, tTe - .4); ps[3].show(tl, tTe - .3); on(tl, rod, tTe - .3, .4);
    tl.to(rod, { opacity: 0, duration: .4 }, tSa); ps[3].pose(tl, tSa, 'relax', .5);
    on(tl, light, tMe - .2, 1.4); SHOW(tl, lMe, tMe); ps.forEach((p, i) => { p.face(tl, tMe + .2 + i * .1, 'look'); p.to(tl, tMe + .2 + i * .1, .6, { head: -18 }); });
  };

  // ════════ 收尾 ════════
  // ── 我当成“正经事”的那件事：一个人吃力地扛着一个写着“正经事”的大箱子；镜头拉远——在一大间屋子的光里，它只是地上一块小积木
  A.bigtoy = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tEy = OPT(AT, s, 'eyes', t0 + 2.4), tTo = OPT(AT, s, 'toy', tEy + 1.4), tSe = OPT(AT, s, 'serious', t0 + 1.2);
    const W = mk('g', {}, svg), wm = mover(W, 0, 0);
    ground(W, 150, 850, GY, { a: .34 });
    const p = person(W, { x: 470, y: GY, h: 220, op: 0, hair: true }); p.face(tl, 0, 'tired', .01); p.pose(tl, 0, 'up', .01, { lean: -4 });
    const box = mk('g', { opacity: 0 }, W); mk('rect', { x: 400, y: GY - 330, width: 150, height: 90, rx: 4, fill: 'rgba(200,170,120,.2)', stroke: '#d9c9a8', 'stroke-width': 2.6 }, box); const boxT = text(box, 475, GY - 274, '正经事', { s: 28, c: GOLD }); gsap.set(boxT, { opacity: 0 });
    const toys = mk('g', { opacity: 0 }, W);
    [[120, GY - 18, 'ball'], [800, GY - 22, 'top'], [880, GY - 16, 'block']].forEach(([x, y, k]) => {
      if (k === 'ball') { mk('circle', { cx: x, cy: y, r: 18, fill: 'rgba(240,180,140,.3)', stroke: '#f0b48c', 'stroke-width': 2.4 }, toys); }
      if (k === 'top') P(toys, `M${x - 22},${y - 10} L${x + 22},${y - 10} L${x},${y + 20} Z M${x},${y - 10} L${x},${y - 24}`, { c: '#a9cdea', w: 2.4, fill: 'rgba(169,205,234,.2)' });
      if (k === 'block') mk('rect', { x: x - 18, y: y - 18, width: 36, height: 36, rx: 3, fill: 'rgba(159,211,154,.2)', stroke: GREEN, 'stroke-width': 2.4 }, toys); });
    const light = glow(svg, 500, 30, 220, { rays: 14, a: .55, ray: .18 });
    const lEy = lab(svg, 215, 240, '在神眼里——', { s: 26, c: SOFT }), q = QM(svg, 760, 140, 70), lTo = lab(svg, 500, 400, '会不会是一个大一点的玩具？', { s: 26, c: GOLD });
    p.show(tl, tE - .4); on(tl, box, tE - .4, .5); p.breathe(tl, tE, tTo + 6); p.sweat(tl, t0 + .5, 1.5); p.shakeBody(tl, t0, 2, .4); SHOW(tl, boxT, tSe + .4);
    on(tl, light, tEy, 1.2); SHOW(tl, lEy, tEy); wm.to(tl, tEy + .2, 1.6, { sc: .42, x: 290, y: 175 }, 'power2.inOut'); on(tl, toys, tEy + .8, .8);
    on(tl, q, tTo, .5); SHOW(tl, lTo, tTo + .2);
  };

  // ── 下一次（第十章）：光里造出万物（太阳、星星、树、鸟、鱼）；有一块黑影不是神造的——罪；可它还是在神管理的圈子里
  A.next10 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tMa = OPT(AT, s, 'made', t0 + 3), tNs = OPT(AT, s, 'notsin', tMa + 1.6), tRu = OPT(AT, s, 'rule', tNs + 1.6);
    const light = glow(svg, 500, 200, 150, { rays: 14, a: .7, ray: .2 });
    const ring = pen(svg, 'M500,40 A320,180 0 1 1 499,40', { c: GOLD, w: 2.4 }); hide(ring);
    const mkT = (x, y, draw) => { const g = mk('g', { opacity: 0 }, svg); draw(g, x, y); g._o = `${x} ${y}`; return g; };
    const things = [
      mkT(300, 120, (g, x, y) => { mk('circle', { cx: x, cy: y, r: 20, fill: 'rgba(255,220,140,.35)', stroke: '#ffd890', 'stroke-width': 2.4 }, g); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; P(g, `M${x + 28 * Math.cos(a)},${y + 28 * Math.sin(a)} L${x + 38 * Math.cos(a)},${y + 38 * Math.sin(a)}`, { c: '#ffd890', w: 2.2 }); } }),
      mkT(700, 110, (g, x, y) => { [[0, 0, 12], [-40, 30, 7], [36, 26, 8]].forEach(([dx, dy, r]) => P(g, `M${x + dx},${y + dy - r} L${x + dx + r * .3},${y + dy - r * .3} L${x + dx + r},${y + dy} L${x + dx + r * .3},${y + dy + r * .3} L${x + dx},${y + dy + r} L${x + dx - r * .3},${y + dy + r * .3} L${x + dx - r},${y + dy} L${x + dx - r * .3},${y + dy - r * .3} Z`, { c: '#f6edd8', w: 1.8, fill: 'rgba(246,237,216,.25)' })); }),
      mkT(270, 300, (g, x, y) => { P(g, `M${x},${y + 40} L${x},${y}`, { c: '#a89478', w: 4 }); mk('circle', { cx: x, cy: y - 14, r: 26, fill: 'rgba(159,211,154,.25)', stroke: GREEN, 'stroke-width': 2.2 }, g); }),
      mkT(745, 278, (g, x, y) => P(g, `M${x - 26},${y} Q${x - 13},${y - 14} ${x},${y} Q${x + 13},${y - 14} ${x + 26},${y}`, { c: LIGHT, w: 2.6 })),
      mkT(500, 350, (g, x, y) => P(g, `M${x - 28},${y} Q${x},${y - 18} ${x + 22},${y} Q${x},${y + 18} ${x - 28},${y} Z M${x + 22},${y} L${x + 36},${y - 10} L${x + 36},${y + 10} Z`, { c: '#a9cdea', w: 2.2, fill: 'rgba(169,205,234,.2)' })),
    ];
    const lMa = lab(svg, 500, 410, '神造了万物', { s: 26, c: GOLD });
    const blot = mk('path', { d: 'M640,220 q20,-30 50,-10 q30,10 18,40 q-6,30 -40,24 q-36,-2 -28,-54 Z', fill: 'rgba(20,18,24,.9)', stroke: '#6f6a78', 'stroke-width': 2, opacity: 0 }, svg);
    const xx = X(svg, 672, 262, 56), lNs = lab(svg, 660, 330, '罪，不是神造的', { s: 22, c: BADL }), lRu = lab(svg, 500, 16, '对于罪恶，你仅仅是管理者', { s: 24, c: WARM }), q = QM(svg, 860, 220, 60);
    on(tl, light, tE - .4, 1.2);
    things.forEach((g, i) => tl.fromTo(g, { opacity: 0, scale: .4, svgOrigin: g._o }, { opacity: 1, scale: 1, svgOrigin: g._o, duration: .5, ease: 'back.out(2)', immediateRender: false }, Math.min(tMa, t0 + 1) - .2 + i * .25));
    SHOW(tl, lMa, tMa); on(tl, blot, tNs, .5); on(tl, xx, tNs + .3, .3); SHOW(tl, lNs, tNs + .4); fadeOut(tl, lMa, tNs, .3);
    drawOn(tl, ring, tRu, 1.4); SHOW(tl, lRu, tRu + .3); on(tl, q, tRu + 1.2, .5);
  };

  window.FIG16H = { rodG, bedG, quiltG, prayHands, winMoon, ballG, fireG, flicker, screenG, sofaG, ladderG, rungY, stonesG, schoolG, diceG, heartEmpty, heartGold, heartStone, crowdG, whack, strike, steam, showAll, flameD, tEnter, P, g0, on, drawOn };
})();
