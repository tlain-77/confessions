// 第二十一讲（卷一第十五章 · 全心全意握住你的手）里每一个例子的火柴人动画（一）：开头、通读后的总览、第一句前半（俯听、第一个祈求）。
// 第一句后半（第二到第五个祈求）在 fig23b.js，第二到第四句和收尾在 fig23c.js；这一讲新画的小东西（圣殿柱子、葡萄树、剪刀、重担、轭……）导出成 window.FIG23H。
// 用 fig.js（window.FIG）、anim.js（window.AH）、fig13/16/17/18/20/21/22.js 的画法；挂到 window.ANIMS 上，场景表 self23_lec.js 里用 anim: '名字'。
// 按改革宗教义，神（包括耶稣、圣灵）不画成人，也不画成手、鸽子、羔羊、眼睛：只画成光（glow）；十字架只画空的十字架。
// “耶稣伸手拉住彼得”只画一道光把彼得拉上来；“神搀着我的手”只画光裹住人的手。
// 圣经和历史里的人（奥古斯丁、哈拿、以利、扫罗、撒母耳、大卫、拿单……）和比方里的人照常画成人。例子都是真实的事（圣经、历史、日常生活）。
// 字（说明的小字、气泡里的话）都等说到的时候才出来；每一段从这一场开始（enter）就有画面。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, hearts, haha, rgba, base, OPT, chair, rain } = window.FIG;
  const { hide, fadeOut, X, OK, QM, heartG, crown } = window.FIG13H;
  const { rodG, tEnter, P, on, drawOn } = window.FIG16H;
  const { scrollG, arrowP, held, popIn, cloudG } = window.FIG17H;
  const { panelG, at_ } = window.FIG18H;
  const { L, rnd, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND, SIT, READ, tearG, abacusG } = window.FIG20H;
  const { LT } = window.FIG21H;
  const { cupH } = window.FIG22H;
  const A = window.ANIMS;
  const GRAPE = '#a58bd0', LEAF = '#8fbf8a', SACK = '#b39a78', DIMC = 'rgba(181,170,150,.35)';

  // ── 这一讲新画的小东西 ──
  // 圣殿：几根柱子加门楣（gy 是地面）
  const pillarsG = (par, x, gy, w = 260, h = 210, n = 3) => { const g = mk('g', { opacity: 0 }, par);
    for (let i = 0; i < n; i++) { const cx = x - w / 2 + 18 + i * (w - 36) / (n - 1);
      mk('rect', { x: cx - 12, y: gy - h + 22, width: 24, height: h - 22, fill: 'rgba(217,201,168,.10)', stroke: STONE, 'stroke-width': 2 }, g);
      P(g, `M${cx - 5},${gy - h + 30} L${cx - 5},${gy - 6} M${cx + 5},${gy - h + 30} L${cx + 5},${gy - 6}`, { c: 'rgba(200,190,170,.35)', w: 1.2 }); }
    mk('path', { d: `M${x - w / 2 - 14},${gy - h + 22} L${x},${gy - h - 26} L${x + w / 2 + 14},${gy - h + 22} Z`, fill: 'rgba(217,201,168,.10)', stroke: STONE, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, g);
    return g; };
  // 葡萄树：架子 + 主干；branches 是能剪掉的长枝（各自一个 g），stubs 是剪剩的短枝，grapes 是第二年结的一串串葡萄
  const vineG = (par, x, gy, s = 1) => { const g = mk('g', { opacity: 0 }, par), Y = gy - 150 * s;
    P(g, `M${x - 120 * s},${gy} L${x - 120 * s},${Y - 20 * s} M${x + 120 * s},${gy} L${x + 120 * s},${Y - 20 * s} M${x - 130 * s},${Y} L${x + 130 * s},${Y}`, { c: WOOD, w: 3 });
    P(g, `M${x},${gy} C${x - 8 * s},${gy - 50 * s} ${x + 10 * s},${gy - 100 * s} ${x},${Y}`, { c: '#8a6a4a', w: 6 });
    const branches = [], stubs = [], grapes = [], leaves = [];
    [[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(([d, k]) => {
      const bg = mk('g', {}, g), y0 = Y - k * 34 * s, x1 = x + d * (150 + k * 20) * s, y1 = y0 - (30 + k * 26) * s;
      P(bg, `M${x + d * 34 * s},${y0} Q${x + d * 90 * s},${y0 - 40 * s} ${x1},${y1} Q${x1 + d * 30 * s},${y1 - 8 * s} ${x1 + d * 50 * s},${y1 + 22 * s}`, { c: '#8a6a4a', w: 3 });
      for (let j = 0; j < 4; j++) { const lx = x + d * (60 + j * 34) * s, ly = y0 - (12 + j * 10 + k * 8) * s;
        mk('ellipse', { cx: lx, cy: ly, rx: 11 * s, ry: 6 * s, transform: `rotate(${d * (20 + j * 12)} ${lx} ${ly})`, fill: rgba(LEAF, .35), stroke: LEAF, 'stroke-width': 1.4 }, bg); }
      branches.push(bg);
      stubs.push(P(g, `M${x},${y0 + 4 * s} L${x + d * 34 * s},${y0}`, { c: '#8a6a4a', w: 4 }));
      // 第二年：从短枝上长出新枝，挂上葡萄
      const ng = mk('g', { opacity: 0 }, g), nx = x + d * 92 * s, ny = y0 - 18 * s;
      P(ng, `M${x + d * 34 * s},${y0} Q${x + d * 70 * s},${y0 - 22 * s} ${nx},${ny}`, { c: '#8a6a4a', w: 3 });
      [[0, 0], [-14, 12], [14, 12]].forEach(([lx, ly]) => mk('ellipse', { cx: nx + d * lx * s * .6 + d * 8, cy: ny - 8 * s + ly * .2, rx: 12 * s, ry: 7 * s, fill: rgba(LEAF, .4), stroke: LEAF, 'stroke-width': 1.4 }, ng));
      leaves.push(ng);
      const gr = mk('g', { opacity: 0 }, g), cx = nx - d * 6 * s, cy = ny + 16 * s;
      [[0, 0], [-7, 0], [7, 0], [-3.5, 7], [3.5, 7], [0, 14], [-7, 14], [7, 14], [0, 21]].forEach(([dx, dy]) => mk('circle', { cx: cx + dx * s * 1.2, cy: cy + dy * s * 1.2, r: 5 * s, fill: rgba(GRAPE, .75), stroke: GRAPE, 'stroke-width': 1 }, gr));
      gr._o = `${cx} ${cy}`; grapes.push(gr); });
    return { g, branches, stubs, leaves, grapes }; };
  // 剪刀（拿在手里，原点在手上）
  const shearsH = par => { const g = held(mk('g', { opacity: 0 }, par));
    P(g, 'M0,0 L22,-26 M0,0 L28,-18', { c: '#c9ccd2', w: 3 });
    mk('circle', { cx: -6, cy: 6, r: 6, fill: 'none', stroke: '#c96a4a', 'stroke-width': 2.4 }, g); mk('circle', { cx: 4, cy: 9, r: 6, fill: 'none', stroke: '#c96a4a', 'stroke-width': 2.4 }, g); return g; };
  // 背在背上的重担（原点在手上，往后背）
  const sackH = (par, s = 1) => { const g = held(mk('g', { opacity: 0 }, par));
    mk('path', { d: `M${-8 * s},${-10 * s} Q${-70 * s},${-30 * s} ${-64 * s},${-90 * s} Q${-40 * s},${-120 * s} ${-4 * s},${-96 * s} Q${10 * s},${-50 * s} ${-8 * s},${-10 * s} Z`, fill: rgba(SACK, .35), stroke: SACK, 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
    P(g, `M${-30 * s},${-104 * s} L${-22 * s},${-92 * s} M${-46 * s},${-60 * s} L${-30 * s},${-56 * s}`, { c: SACK, w: 2 }); return g; };
  // 轭：搁在肩上的一根弯木头（画在 headG 下面一点）
  const yokeG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - 46 * s},${y + 6 * s} Q${x},${y - 14 * s} ${x + 46 * s},${y + 6 * s}`, { c: '#c9a46a', w: 6 * s });
    P(g, `M${x - 30 * s},${y + 2 * s} L${x - 30 * s},${y + 18 * s} M${x + 30 * s},${y + 2 * s} L${x + 30 * s},${y + 18 * s}`, { c: '#c9a46a', w: 2.4 * s }); return g; };
  // 小圆框里的一个回忆（中心 (x, y)，半径 r）：draw(g) 往里面画东西
  const memB = (par, x, y, r, draw) => { const g = mk('g', { opacity: 0 }, par);
    mk('circle', { cx: x, cy: y, r, fill: 'rgba(14,13,16,.78)', stroke: SOFT, 'stroke-width': 2 }, g); draw(g, x, y); g._o = `${x} ${y}`; return g; };
  // 一个人头上的小王冠（跟着头动）
  const crownOn = (p, s = .6) => crown(p.headG, 0, -p.HR * .78, s, { op: 1 });
  // 嘴唇在动（不出声）：头边上几道很淡的短弧
  const mumble = (par, x, y) => { const g = mk('g', { opacity: 0 }, par);
    [0, 1, 2].forEach(i => P(g, `M${x + 6 + i * 7},${y - 6 - i * 2} Q${x + 10 + i * 7},${y} ${x + 6 + i * 7},${y + 6 + i * 2}`, { c: 'rgba(242,227,194,.45)', w: 1.6 })); return g; };
  window.FIG23H = { pillarsG, vineG, shearsH, sackH, yokeG, memB, crownOn, mumble, GRAPE, LEAF, SACK, DIMC };

  // ════════ 开头 ════════
  // ── 上一次 · 第十四章：左格奶妈逗孩子笑（拉丁文），右格老师拿棍子（希腊文）；
  //    然后换成：一个人躺着喝“安逸的毒药”，一片云洒下苦雨（有益的辛酸），他放下杯子，起身走向光
  A.recap21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLa = OPT(AT, s, 'latin', t0 + 2), tGr = OPT(AT, s, 'greek', tLa + 2.6), tQ = OPT(AT, s, 'quote', tGr + 2.6),
      tLw = OPT(AT, s, 'law', tQ + 4), tBk = OPT(AT, s, 'back', tLw + 3);
    const g1 = mk('g', {}, svg);
    const pa = panelG(g1, 255, 210, 470, 320), pb = panelG(g1, 745, 210, 470, 320);
    const gl = P(g1, `M40,${GY} L470,${GY} M530,${GY} L960,${GY}`, { c: DIMC, w: 2, op: 0 });
    const nu = person(g1, { x: 170, y: GY, h: 150, op: 0, dress: true, veil: '#d9c9a8' }); nu.face(tl, 0, 'smile', .01);
    const k1 = person(g1, { x: 300, y: GY, h: 92, op: 0, kind: 'child', hair: true, f: -1 }); k1.face(tl, 0, 'neutral', .01);
    const te = person(g1, { x: 860, y: GY, h: 160, op: 0, f: -1, beard: true }); te.face(tl, 0, 'angry', .01);
    const rod = rodG(te.root, 80); te.hold(rod, 1, 0, 0, -30, 1); hide(rod);
    const k2 = person(g1, { x: 700, y: GY, h: 92, op: 0, kind: 'child', hair: true }); k2.face(tl, 0, 'neutral', .01);
    const l1 = L(g1, 255, 84, '拉丁文 · 笑声里', GOLD, 24), l2 = L(g1, 745, 84, '希腊文 · 威吓下', SOFT, 24);
    const ok = at_(OK(g1, 400, 150, 40), 400, 136), xx = at_(X(g1, 600, 150, 40), 600, 136);
    on(tl, [pa, pb, gl], tE - .4, .6); nu.show(tl, tE - .3); k1.show(tl, tE - .2); te.show(tl, tE - .2); k2.show(tl, tE - .1);
    [nu, k1, te, k2].forEach(p => p.breathe(tl, tE, tLw + .5));
    // 拉丁文：在奶妈的笑声里
    SHOW(tl, l1, tLa); nu.talk(tl, tLa + .1, 1.4, 'talkh', 'laugh'); k1.face(tl, tLa + .2, 'laugh'); haha(tl, g1, 280, 250, tLa + .3, 1.4, { c: '#f3d38c' }); k1.hop(tl, tLa + .5, 8, 2);
    hearts(tl, g1, 230, 230, tLa + .9, 2, { s: 8 });
    // 希腊文：威吓和责罚
    SHOW(tl, l2, tGr); on(tl, rod, tGr + .1, .3); te.pose(tl, tGr + .2, { a1: 150, e1: 20, a2: -4, e2: 10, lean: -4, head: -4 }, .4); k2.face(tl, tGr + .3, 'worry'); k2.pose(tl, tGr + .3, 'tense', .4);
    te.pose(tl, tGr + 1.0, { a1: 70, e1: 10, a2: -4, e2: 10, lean: 6, head: 6 }, .25); k2.face(tl, tGr + 1.1, 'cry');
    // 识字出于自由的好奇心：左边打勾，右边打叉
    popIn(tl, ok, tQ + .2, .45); popIn(tl, xx, tQ + .5, .45);
    // 换一幅：安逸的毒药、有益的辛酸
    fadeOut(tl, g1, tLw - .1, .5);
    const g2 = mk('g', { opacity: 0 }, svg); on(tl, g2, tLw + .2, .6);
    P(g2, `M90,${GY} L910,${GY}`, { c: DIMC, w: 2 });
    P(g2, `M150,${GY} L150,${GY - 46} M150,${GY - 46} L330,${GY - 46} M330,${GY - 46} L330,${GY} M150,${GY - 46} L150,${GY - 86} Q150,${GY - 96} 162,${GY - 96}`, { c: '#9a7a5a', w: 4 });
    const man = person(g2, { x: 250, y: GY, h: 150, op: 0, hair: true }); man.pose(tl, 0, 'sit', .01); man.pose(tl, 0, SIT, .01); man.face(tl, 0, 'smile', .01);
    const cup = cupH(man.root, 'rgba(90,110,70,.9)'); man.hold(cup, 1, 0, 0, 0, 1);
    const lP = L(g2, 250, 150, '安逸的毒药', BADL, 22), lt = LT(g2, 830, 96, 36, 12), lB = L(g2, 520, 64, '有益的辛酸', SOFT, 22);
    const cl = cloudG(g2, 300, 120, 1), lR = L(g2, 800, 330, '回到神这里', GOLD, 22);
    man.show(tl, tLw + .3); on(tl, cup, tLw + .3, .4); man.breathe(tl, tLw + .3, tBk + 5); on(tl, lt, tLw + .5, .8); SHOW(tl, lP, Math.max(tLw + .7, tBk + .5));
    man.pose(tl, tLw + .9, { a1: 70, e1: 120, a2: 30, e2: 60 }, .5);
    // 苦雨落在他身上；他放下杯子、站起来、走向光
    on(tl, cl, tLw + 1.4, .6); SHOW(tl, lB, tLw + 1.6); const rn = rain(tl, g2, 240, 360, 140, GY - 120, tLw + 1.8, Math.max(2.2, tBk + .6 - tLw - 1.8), { n: 18 }); man.face(tl, tLw + 2.0, 'frown');
    fadeOut(tl, cup, tBk - .4, .3); man.pose(tl, tBk - .3, 'stand', .5); man.face(tl, tBk, 'neutral');
    man.walk(tl, tBk + .3, 640, 1.8); man.face(tl, tBk + 1.6, 'smile'); man.pose(tl, tBk + 2.2, 'reachUp', .6); fadeOut(tl, [cl, rn], tBk + .6, .8); SHOW(tl, lR, tBk + 1.8);
  };

  // ── 今天 · 第十五章：奥古斯丁坐着回想（说话、读书、挨打、为狄多流泪四个小圆框），讲到这里停下来，跪下向光祷告；
  //    最后旁边多跪下一个今天的人（我们也跟着学）
  A.today21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSh = OPT(AT, s, 'short', t0 + 1), tPr = OPT(AT, s, 'prayer', tSh + 1.2), tRe = OPT(AT, s, 'recall', tPr + 2), tSt = OPT(AT, s, 'stop', tRe + 5),
      tPy = OPT(AT, s, 'pray', tSt + 1), tUs = OPT(AT, s, 'us', tPy + 2);
    ground(svg, 80, 920, GY, { a: .3 });
    const au = person(svg, { x: 330, y: GY, h: 170, op: 0, beard: true, mitre: true }); au.pose(tl, 0, 'sit', .01); au.pose(tl, 0, { a1: 30, e1: 110, a2: 24, e2: 100, head: 14 }, .01); au.face(tl, 0, 'think', .01);
    const ch = chair(svg, au, 330, GY, 1);
    const sc = scrollG(svg, 820, 150, 110, 70), l15 = L(svg, 820, 230, '第十五章 · 很短', GOLD, 24), lP = L(svg, 820, 262, '整章是一段祷告', SOFT, 20);
    const M = [[150, 120, 'say'], [270, 70, 'book'], [400, 70, 'rod'], [520, 120, 'tear']].map(([x, y, k]) => memB(svg, x, y, 38, (g, cx, cy) => {
      if (k === 'say') { text(g, cx, cy + 8, '啊', { s: 26, c: LIGHT }); P(g, `M${cx - 22},${cy + 18} Q${cx - 30},${cy + 26} ${cx - 34},${cy + 22}`, { c: LIGHT, w: 1.6 }); }
      if (k === 'book') { P(g, `M${cx - 22},${cy - 12} L${cx},${cy - 6} L${cx + 22},${cy - 12} L${cx + 22},${cy + 16} L${cx},${cy + 22} L${cx - 22},${cy + 16} Z M${cx},${cy - 6} L${cx},${cy + 22}`, { c: '#d9c9a8', w: 2 }); }
      if (k === 'rod') { P(g, `M${cx - 20},${cy + 18} L${cx + 18},${cy - 20}`, { c: '#a0845c', w: 4 }); P(g, `M${cx + 8},${cy + 6} l6,6 M${cx - 4},${cy - 8} l-6,-6`, { c: BADL, w: 2 }); }
      if (k === 'tear') { tearG(g, cx, cy, 14).setAttribute('opacity', 1); }
    }));
    const lt = LT(svg, 690, 100, 36, 12), lU = L(svg, 640, 410, '我们今天也可以跟着学', GOLD, 22);
    const us = person(svg, { x: 520, y: GY, h: 150, op: 0, hair: true }); us.face(tl, 0, 'neutral', .01);
    on(tl, sc, tE - .4, .6); au.show(tl, tE - .3); au.breathe(tl, tE, tUs + 6); SHOW(tl, l15, tSh); SHOW(tl, lP, tPr);
    // 前面几章一直在回想
    M.forEach((m, i) => popIn(tl, m, tRe + .3 + i * .9, .45));
    au.face(tl, tRe + .5, 'smile'); au.face(tl, tRe + 2.3, 'worry'); au.face(tl, tRe + 3.2, 'sad');
    // 讲到这里，他停下来：回忆收起来，跪下，向光祷告
    M.forEach((m, i) => fadeOut(tl, m, tSt + i * .1, .4)); fadeOut(tl, [sc, l15, lP], tSt, .5); fadeOut(tl, ch, tSt + .2, .4);
    au.pose(tl, tSt + .3, 'stand', .5); au.face(tl, tSt + .3, 'neutral');
    on(tl, lt, tPy - .2, .8); au.pose(tl, tPy, 'kneelPray', .7); au.face(tl, tPy + .3, 'smile');
    // 我们今天也可以跟着学
    us.show(tl, tUs - .1); us.breathe(tl, tUs, tUs + 8); us.pose(tl, tUs + .5, 'kneelPray', .7); SHOW(tl, lU, tUs + .6);
  };

  // ════════ 通读以后 ════════
  // ── 这段祷告分两半：左格为自己的心求（跪着的人、胸前一颗心发光），右格为学到的东西求（书、笔、算盘举起来献上）
  A.halves21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTw = OPT(AT, s, 'two', t0 + .8), tH = OPT(AT, s, 'heart', tTw + 1.6), tLn = OPT(AT, s, 'learn', tH + 2.4);
    const pa = panelG(svg, 255, 210, 470, 320), pb = panelG(svg, 745, 210, 470, 320);
    const gl = P(svg, `M40,${GY} L470,${GY} M530,${GY} L960,${GY}`, { c: DIMC, w: 2, op: 0 });
    const l1 = L(svg, 255, 84, '前一半 · 为自己的心', GOLD, 22), l2 = L(svg, 745, 84, '后一半 · 为学到的东西', GOLD, 22);
    const lt1 = LT(svg, 400, 130, 26, 10), lt2 = LT(svg, 890, 130, 26, 10);
    const p1 = person(svg, { x: 220, y: GY, h: 150, op: 0, beard: true }); p1.face(tl, 0, 'neutral', .01);
    const hg = heartG(svg, 236, GY - 104, 16, { op: 0 }), hgl = glow(svg, 236, GY - 102, 22, { a: .7 });
    const p2 = person(svg, { x: 700, y: GY, h: 150, op: 0, beard: true }); p2.face(tl, 0, 'neutral', .01);
    const bk = mk('g', { opacity: 0 }, svg);
    P(bk, 'M770,250 L792,258 L814,250 L814,280 L792,288 L770,280 Z M792,258 L792,288', { c: '#d9c9a8', w: 2 });
    P(bk, 'M836,236 L852,292', { c: GOLD, w: 3 }); P(bk, 'M846,288 L852,300 L856,288', { c: GOLD, w: 2 });
    const ab = abacusG(svg, 880, 264, .5);
    on(tl, [pa, pb, gl], tE - .4, .6); p1.show(tl, tE - .3); p2.show(tl, tE - .2); [p1, p2].forEach(p => p.breathe(tl, tE, tLn + 6));
    SHOW(tl, l1, tH); on(tl, lt1, tH + .1, .7); p1.pose(tl, tH + .2, 'kneelPray', .7); on(tl, hg, tH + .7, .5); on(tl, hgl, tH + .9, .8);
    SHOW(tl, l2, tLn); on(tl, lt2, tLn + .1, .7); p2.pose(tl, tLn + .2, 'kneel', .6); on(tl, bk, tLn + .5, .4); on(tl, ab, tLn + .7, .4);
    p2.pose(tl, tLn + 1.1, { a1: 150, e1: 20, a2: 150, e2: 20, head: -10 }, .6); tl.to([bk, ab], { y: -26, duration: .6, ease: 'power1.out' }, tLn + 1.1);
    sparkle(tl, svg, 860, 230, tLn + 1.6);
  };

  // ════════ 第一句 · 俯听 ════════
  // ── 哈拿在圣殿里祷告：只动嘴唇、不出声；祭司以利坐在门柱旁，以为她喝醉了（气泡）；可是上面的光亮起来，照到她身上
  A.hannah21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTp = OPT(AT, s, 'temple', t0 + 1.5), tLi = OPT(AT, s, 'lips', tTp + 2), tEl = OPT(AT, s, 'eli', tLi + 2.2), tHe = OPT(AT, s, 'hear', tEl + 3);
    ground(svg, 60, 940, GY, { a: .3 });
    const tp = pillarsG(svg, 560, GY, 520, 250, 4), lN = L(svg, 420, 410, '哈拿', GOLD, 22), lT = L(svg, 560, 96, '圣殿', SOFT, 20);
    const ha = person(svg, { x: 460, y: GY, h: 150, op: 0, dress: true, veil: '#cdb8d8' }); ha.face(tl, 0, 'sad', .01);
    const el2 = person(svg, { x: 820, y: GY, h: 160, op: 0, f: -1, beard: true }); el2.pose(tl, 0, 'sit', .01); el2.pose(tl, 0, SIT, .01); el2.face(tl, 0, 'neutral', .01);
    const ch = chair(svg, el2, 820, GY, -1);
    const lE = L(svg, 820, 410, '祭司以利', SOFT, 20), mu = mumble(svg, 488, GY - 132);
    const bE = bubble(svg, 700, 150, 170, 60, 790, 214, { c: SOFT, t: '喝醉了吧？', s: 24 });
    const lt = LT(svg, 330, 80, 34, 12), beam = P(svg, `M330,96 L440,${GY - 160}`, { c: 'rgba(255,236,190,.6)', w: 10, op: 0 });
    const lH = L(svg, 230, 200, '人听不见，', SOFT, 22), lH2 = L(svg, 230, 232, '神却听见了', GOLD, 24);
    on(tl, tp, tE - .4, .7); ha.show(tl, tE - .3); el2.show(tl, tE - .2); on(tl, ch, tE - .2, .5); [ha, el2].forEach(p => p.breathe(tl, tE, tHe + 6));
    SHOW(tl, lN, Math.min(t0 + 2.2, tTp)); SHOW(tl, lT, tTp); ha.pose(tl, tTp + .2, 'kneelPray', .7);
    // 只动嘴唇，不出声音
    on(tl, mu, tLi + .2, .3); tl.to(mu, { opacity: .2, duration: .25, yoyo: true, repeat: 7 }, tLi + .5);
    // 以利以为她喝醉了
    SHOW(tl, lE, tEl); el2.face(tl, tEl + .2, 'frown'); el2.pose(tl, tEl + .3, { a1: 60, e1: 100, a2: 34, e2: 76, head: 4 }, .5); POP(tl, bE, tEl + .6);
    // 人听不见，神却听见了
    UNPOP(tl, bE, tHe - .3); on(tl, lt, tHe, .8); on(tl, beam, tHe + .4, .7); tl.to(beam, { opacity: .25, duration: .9, yoyo: true, repeat: 3 }, tHe + 1.2);
    SHOW(tl, lH, tHe + .2); SHOW(tl, lH2, tHe + .9); ha.face(tl, tHe + 1.2, 'smile');
  };

  // ════════ 第一句 · 第一个祈求 ════════
  // ── 同样被管教（一片云下着雨），左边的人跪下、往光那里走，越来越近；右边的人生气、灰心，转身走进暗处
  A.twoways21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tNe = OPT(AT, s, 'near', t0 + 1.8), tAw = OPT(AT, s, 'away', tNe + 2.4), tWa = OPT(AT, s, 'want', tAw + 2.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const lt = LT(svg, 150, 90, 38, 12), cl = cloudG(svg, 500, 110, 1.2), lS = L(svg, 500, 60, '同样被管教', SOFT, 22);
    const a = person(svg, { x: 440, y: GY, h: 150, op: 0, hair: true }); a.face(tl, 0, 'worry', .01);
    const b = person(svg, { x: 580, y: GY, h: 150, op: 0, hair: true, f: -1 }); b.face(tl, 0, 'worry', .01);
    const lN = L(svg, 260, 410, '越来越靠近神', GOLD, 22), lA = L(svg, 800, 410, '生气、灰心，走开', BADL, 22);
    const dark = mk('rect', { x: 760, y: 40, width: 240, height: 360, fill: 'rgba(0,0,0,.35)', opacity: 0 }, svg), ok = at_(OK(svg, 300, 200, 42), 300, 184);
    on(tl, cl, tE - .4, .6); on(tl, lt, tE - .3, .8); a.show(tl, tE - .3); b.show(tl, tE - .2); [a, b].forEach(p => p.breathe(tl, tE, tWa + 6));
    SHOW(tl, lS, t0 + .2); const rn = rain(tl, svg, 400, 620, 150, GY - 150, t0 + .3, Math.max(2, tWa - t0), { n: 26 });
    // 有的人越来越靠近神
    a.turn(tl, tNe, -1); a.walk(tl, tNe + .2, 250, 1.8); a.face(tl, tNe + 1.2, 'neutral'); a.pose(tl, tNe + 2.1, 'kneelPray', .7); a.face(tl, tNe + 2.6, 'smile'); SHOW(tl, lN, tNe + .8);
    tl.to(lt, { scale: 1.25, svgOrigin: '150 90', duration: 1.2 }, tNe + 2.2);
    // 有的人生气、灰心，转身走开
    b.face(tl, tAw, 'angry'); b.pose(tl, tAw + .2, { a1: -20, e1: 40, a2: -20, e2: 40, lean: 4, head: 6 }, .4); b.turn(tl, tAw + .7, 1); b.walk(tl, tAw + .9, 860, 2); b.face(tl, tAw + 2, 'sad');
    on(tl, dark, tAw + 1.2, 1); SHOW(tl, lA, tAw + .6);
    // 他求的是前一种
    popIn(tl, ok, tWa + .2, .45); fadeOut(tl, [cl, rn], tWa + .2, .8);
  };

  // ── 扫罗和大卫：左格扫罗（王冠）被撒母耳责备，指着百姓找理由，后来认错也还在乎百姓的眼光；
  //    右格大卫被拿单指出罪，马上跪下：“我得罪耶和华了！”光照在他身上。最后扫罗越走越远，大卫回到光那里
  A.sauldavid21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tDi = OPT(AT, s, 'disobey', t0 + 1.6), tEx = OPT(AT, s, 'excuse', tDi + 2.6), tFa = OPT(AT, s, 'face', tEx + 3), tDa = OPT(AT, s, 'david', tFa + 3),
      tNa = OPT(AT, s, 'nathan', tDa + 2.4), tCo = OPT(AT, s, 'confess', tNa + 2), tRs = OPT(AT, s, 'result', tCo + 2.6);
    const pa = panelG(svg, 255, 210, 470, 320), pb = panelG(svg, 745, 210, 470, 320);
    const gl = P(svg, `M40,${GY} L470,${GY} M530,${GY} L960,${GY}`, { c: DIMC, w: 2, op: 0 });
    const lS = L(svg, 255, 84, '扫罗 · 撒母耳', SOFT, 22), lD = L(svg, 745, 84, '大卫 · 拿单', SOFT, 22);
    const sa = person(svg, { x: 200, y: GY, h: 160, op: 0, beard: true }); sa.face(tl, 0, 'neutral', .01); crownOn(sa);
    const sm = person(svg, { x: 400, y: GY, h: 150, op: 0, beard: true, f: -1 }); sm.face(tl, 0, 'frown', .01);
    const crowd = mk('g', { opacity: 0 }, svg); [[70, .8], [100, .75], [128, .8]].forEach(([x, k]) => { const c2 = person(crowd, { x, y: GY, h: 110 * k, op: 1, hair: true }); c2.face(tl, 0, 'neutral', .01); });
    const bS = bubble(svg, 170, 150, 230, 58, 200, 206, { c: BADL, t: '是百姓要这样做的！', s: 20 }), lF = L(svg, 100, 258, '面子', BADL, 22);
    const da = person(svg, { x: 690, y: GY, h: 160, op: 0, beard: true }); da.face(tl, 0, 'neutral', .01); crownOn(da);
    const na = person(svg, { x: 880, y: GY, h: 150, op: 0, beard: true, f: -1 }); na.face(tl, 0, 'frown', .01);
    const bD = bubble(svg, 700, 150, 240, 58, 690, 236, { c: GOLD, t: '我得罪耶和华了！', s: 22 }), lt = LT(svg, 610, 118, 28, 10);
    const lA = L(svg, 255, 410, '越走越远', BADL, 22), lB = L(svg, 745, 410, '回到神面前', GOLD, 22);
    on(tl, [pa, pb, gl], tE - .4, .6); sa.show(tl, tE - .3); sm.show(tl, tE - .3); da.show(tl, tE - .2); na.show(tl, tE - .2); [sa, sm, da, na].forEach(p => p.breathe(tl, tE, tRs + 6));
    SHOW(tl, lS, tDi); SHOW(tl, lD, tDa);
    // 扫罗违背命令，撒母耳责备他；他指着百姓找理由
    sm.pose(tl, tDi + .4, 'point', .5); sm.talk(tl, tDi + .5, 1.6);
    on(tl, crowd, tEx - .2, .5); sa.face(tl, tEx, 'worry'); sa.pose(tl, tEx + .2, { a1: -10, e1: 10, a2: 120, e2: 10, lean: -4, head: -6 }, .5); sa.turn(tl, tEx + .1, -1); POP(tl, bS, tEx + .4);
    // 后来认了错，最在乎的还是在百姓面前的面子
    UNPOP(tl, bS, tFa - .2); sa.turn(tl, tFa, 1); sa.pose(tl, tFa + .1, 'stand', .4); sa.face(tl, tFa + .3, 'neutral'); sa.pose(tl, tFa + 1, { a1: 10, e1: 10, a2: 10, e2: 10, lean: -6, head: -12 }, .5); SHOW(tl, lF, tFa + .4);
    // 拿单指出大卫的罪；大卫马上跪下认罪，光照在他身上
    na.pose(tl, tNa + .2, 'point', .5); na.talk(tl, tNa + .3, 1.4); da.face(tl, tNa + .8, 'sad');
    da.pose(tl, tCo - .1, 'kneelPray', .6); POP(tl, bD, tCo + .2); on(tl, lt, tCo + .6, .8);
    // 一个越走越远，一个回到了神面前
    UNPOP(tl, bD, tRs - .2); sa.turn(tl, tRs, -1); sa.walk(tl, tRs + .2, 90, 2.2); sa.fade(tl, tRs + 1.6, .35, .8); fadeOut(tl, [lF, crowd], tRs, .5); SHOW(tl, lA, tRs + .4);
    tl.to(lt, { scale: 1.4, svgOrigin: '610 118', duration: 1 }, tRs + .4); da.face(tl, tRs + .8, 'smile'); SHOW(tl, lB, tRs + .9);
  };

  // ── 修剪葡萄树：园丁拿剪刀把长枝一截一截剪掉（看起来很狠），日历翻到第二年，新枝长出来，挂满葡萄
  A.prune21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCu = OPT(AT, s, 'cut', t0 + 1.4), tHa = OPT(AT, s, 'harsh', tCu + 3), tNx = OPT(AT, s, 'next', tHa + 1.6);
    ground(svg, 80, 920, GY, { a: .3 });
    const v = vineG(svg, 560, GY, 1.05), ga = person(svg, { x: 300, y: GY, h: 160, op: 0, hair: true }); ga.face(tl, 0, 'neutral', .01);
    const sh = shearsH(ga.root); ga.hold(sh, 1, 0, 0, 0, 1);
    const lH = L(svg, 300, 120, '看起来很狠', BADL, 22), lY = L(svg, 800, 96, '第二年', GOLD, 24), lM = L(svg, 560, 410, '果子更多', GOLD, 22);
    on(tl, v.g, tE - .4, .7); ga.show(tl, tE - .3); ga.breathe(tl, tE, tNx + 6); on(tl, sh, tE - .2, .4);
    // 一截一截剪掉
    ga.walk(tl, tCu, 380, .8); ga.pose(tl, tCu + .8, { a1: 110, e1: 20, a2: 20, e2: 40, lean: 6, head: -6 }, .4);
    v.branches.forEach((b, i) => { const tc = tCu + 1.1 + i * .6; tl.to(sh, { rotation: 18, duration: .12, yoyo: true, repeat: 1 }, tc);
      tl.to(b, { y: 120, rotation: (i % 2 ? 1 : -1) * 20, opacity: 0, svgOrigin: '560 230', duration: .8, ease: 'power1.in' }, tc + .1); });
    SHOW(tl, lH, tHa); ga.face(tl, tHa + .2, 'neutral');
    // 第二年：新枝、满树葡萄
    ga.walk(tl, tNx - .4, 260, .8); ga.pose(tl, tNx + .4, 'stand', .4); SHOW(tl, lY, tNx);
    v.leaves.forEach((g, i) => on(tl, g, tNx + .4 + i * .2, .6)); v.grapes.forEach((g, i) => popIn(tl, g, tNx + 1.2 + i * .25, .5));
    SHOW(tl, lM, tNx + 1.6); ga.face(tl, tNx + 1.4, 'happy'); ga.pose(tl, tNx + 1.5, 'open', .5);
  };

  // ── 神的约束不是重担：一个人弯着腰背着一大袋重担；光出来，重担落下，肩上换成一副轻轻的轭；他直起腰，坐在树下歇息
  A.yoke21 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tYk = OPT(AT, s, 'yoke', t0 + 2.4), tRs = OPT(AT, s, 'rest', tYk + 2.4), tEz = OPT(AT, s, 'easy', tRs + 2);
    ground(svg, 80, 920, GY, { a: .3 });
    const man = person(svg, { x: 300, y: GY, h: 160, op: 0, hair: true }); man.face(tl, 0, 'tired', .01);
    man.pose(tl, 0, { a1: -40, e1: 120, a2: -30, e2: 110, lean: 22, head: 10 }, .01);
    const sk = sackH(man.root, 1.1); man.hold(sk, 1, 0, 0, 0, 1);
    const lt = LT(svg, 760, 90, 38, 12), lN = L(svg, 300, 120, '重担', BADL, 22), lE = L(svg, 640, 410, '我的轭是容易的，担子是轻省的', GOLD, 22);
    const tr = mk('g', { opacity: 0 }, svg); P(tr, `M780,${GY} C770,${GY - 70} 790,${GY - 110} 780,${GY - 150}`, { c: '#8a6a4a', w: 7 });
    [[740, GY - 170, 50], [820, GY - 176, 48], [780, GY - 210, 54]].forEach(([x, y, r]) => mk('circle', { cx: x, cy: y, r, fill: rgba(LEAF, .22), stroke: LEAF, 'stroke-width': 1.6 }, tr));
    man.show(tl, tE - .3); on(tl, sk, tE - .3, .4); man.breathe(tl, tE, tEz + 6); SHOW(tl, lN, t0 + .3); man.walk(tl, t0 + .2, 360, 2.2);
    // 光出来：重担落下，肩上一副轻轻的轭
    on(tl, lt, tYk - .3, .8); tl.to(sk, { y: 60, rotation: -30, opacity: 0, duration: .7, ease: 'power1.in' }, tYk + .2); fadeOut(tl, lN, tYk + .2, .4);
    man.pose(tl, tYk + .4, 'stand', .7); man.face(tl, tYk + .7, 'neutral');
    const yk = yokeG(man.root, 0, -man.H * .74, 1); on(tl, yk, tYk + .9, .6);
    // 心里得享安息：走到树下坐下来
    on(tl, tr, tRs - .4, .7); man.walk(tl, tRs, 712, 1.6); man.pose(tl, tRs + 1.7, 'relax', .7, { lean: -6, head: -6 }); man.face(tl, tRs + 2, 'smile');
    SHOW(tl, lE, tEz + .2); sparkle(tl, svg, 700, GY - 150, tEz + .6);
  };
})();
