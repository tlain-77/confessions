// 第二十三讲（卷一第十六章下 · 迷人的酒）里每一个例子的火柴人动画（二）：第十二句到第十四句——
// 铁伦提乌斯的戏和墙上的画、老师们说“一定要读”、今天的说法（剧和歌）、邪僻的事不摆在眼前、年轻人的推理、约瑟、效法神、
// “这样比较记得住”、学英语的孩子、忘不掉的歌和恐怖片、梦里的画面、眼睛是身上的灯。
// 规矩同 fig25.js：神只画成光；神话里的神和那幅画里的人都不画——画框里只有一座铜塔、一道雷和金色的雨点；
// 年轻人心里的“神”画成一个放大的虚线人影（人造的神 = 放大了的自己）；“侵犯”不画出来，只画一颗碎了的心和“罪”字。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, sparkle, rgba, base, OPT, chair, desk } = window.FIG;
  const { X, QM, heartG } = window.FIG13H;
  const { tEnter, P, on, crowdG } = window.FIG16H;
  const { openBookG, popIn, podiumG } = window.FIG17H;
  const { panelG, at_ } = window.FIG18H;
  const { L, BADL, LIGHT, SOFT, GREEN, WOOD, STONE } = window.FIG20H;
  const { LT } = window.FIG21H;
  const { tagG } = window.FIG23BH;
  const { G0 } = window.FIG23CH;
  const { signG } = window.FIG24H;
  const { tvI, boltP, brokenHeart, bang, HEARTC, BOLTC, REDC } = window.FIG24BH;
  const { gobletG, scrollT, cardT, sealG, WINEC } = window.FIG25H;
  const A = window.ANIMS;
  const GHOST = '#c9b8e6', BRONZE = '#c89a6a', DARKF = 'rgba(60,14,22,.85)';

  // ── 这一段新画的小东西 ──
  // 虚线的人影（人造的神 = 放大了的自己）
  const ghost = (par, x, gy, h, o = {}) => { const p = person(par, { x, y: gy, h, op: 0, ...o });
    p.outer.querySelectorAll('path,circle,ellipse').forEach(e => { const c = e.getAttribute('stroke'); if (c && c !== 'none') { e.setAttribute('stroke', GHOST); e.setAttribute('stroke-dasharray', '7 5'); } }); return p; };
  // 墙上的画（中心 (x, y)，宽 w、高 h）：只有画框、一座铜塔、一道雷、金色的雨点（先藏着：g.tower、g.bolt、g.rain[]）
  const frameG = (par, x, y, w = 200, h = 150) => { const g = G0(par, x, y);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 3, fill: 'rgba(30,26,20,.85)', stroke: GOLD, 'stroke-width': 4 }, g);
    mk('rect', { x: x - w / 2 + 8, y: y - h / 2 + 8, width: w - 16, height: h - 16, rx: 2, fill: 'none', stroke: 'rgba(226,189,118,.5)', 'stroke-width': 1.2 }, g);
    const tw = mk('g', { opacity: 0 }, g), tx = x - w * .16, ty = y + h / 2 - 12;
    mk('path', { d: `M${tx - 26},${ty} L${tx - 22},${ty - h * .62} L${tx + 22},${ty - h * .62} L${tx + 26},${ty} Z`, fill: 'rgba(200,154,106,.28)', stroke: BRONZE, 'stroke-width': 2.4 }, tw);
    P(tw, `M${tx - 26},${ty - h * .62} L${tx - 26},${ty - h * .7} L${tx - 16},${ty - h * .7} L${tx - 16},${ty - h * .64} L${tx - 5},${ty - h * .64} L${tx - 5},${ty - h * .7} L${tx + 5},${ty - h * .7} L${tx + 5},${ty - h * .64} L${tx + 16},${ty - h * .64} L${tx + 16},${ty - h * .7} L${tx + 26},${ty - h * .7} L${tx + 26},${ty - h * .62}`, { c: BRONZE, w: 2 });
    mk('rect', { x: tx - 7, y: ty - h * .4, width: 14, height: 18, rx: 7, fill: 'rgba(14,13,16,.9)', stroke: BRONZE, 'stroke-width': 1.6 }, tw);
    const bolt = boltP(g, x + w * .26, y - h / 2 + 14, 1.1, BOLTC, 3);
    const rain = []; for (let i = 0; i < 12; i++) rain.push(mk('circle', { cx: x + w * .02 + (i % 4) * 16 + (i % 3) * 3, cy: y - h * .22 + Math.floor(i / 4) * 22, r: 3, fill: '#f3d38c', opacity: 0 }, g));
    g.tower = tw; g.bolt = bolt; g.rain = rain; return g; };
  // 喜剧面具（中心 (x, y)）
  const maskG = (par, x, y, s = 1) => { const g = G0(par, x, y);
    mk('path', { d: `M${x - 30 * s},${y - 26 * s} Q${x},${y - 36 * s} ${x + 30 * s},${y - 26 * s} Q${x + 34 * s},${y + 14 * s} ${x},${y + 34 * s} Q${x - 34 * s},${y + 14 * s} ${x - 30 * s},${y - 26 * s} Z`, fill: 'rgba(242,227,194,.14)', stroke: LIGHT, 'stroke-width': 2.4 }, g);
    P(g, `M${x - 18 * s},${y - 8 * s} q6,-8 12,0 M${x + 6 * s},${y - 8 * s} q6,-8 12,0 M${x - 16 * s},${y + 10 * s} Q${x},${y + 26 * s} ${x + 16 * s},${y + 10 * s}`, { c: LIGHT, w: 2.2 }); return g; };
  // 音符（中心 (x, y)）
  const noteG = (par, x, y, c = GOLD, s = 1) => { const g = G0(par, x, y);
    mk('ellipse', { cx: x - 6 * s, cy: y + 10 * s, rx: 7 * s, ry: 5 * s, fill: c, transform: `rotate(-20 ${x - 6 * s} ${y + 10 * s})` }, g); P(g, `M${x + 1 * s},${y + 9 * s} L${x + 1 * s},${y - 16 * s} q8,4 10,12`, { c, w: 2 }); return g; };
  // 一张床（床头在左，床面高 gy - 34）
  const bedG = (par, x0, x1, gy) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x0},${gy} L${x0},${gy - 74} M${x0},${gy - 34} L${x1},${gy - 34} L${x1},${gy} M${x0},${gy - 46} L${x1},${gy - 46}`, { c: WOOD, w: 3 });
    mk('rect', { x: x0 + 6, y: gy - 60, width: 44, height: 14, rx: 6, fill: 'rgba(242,227,194,.2)', stroke: LIGHT, 'stroke-width': 1.6 }, g); return g; };
  // 一个暗红的画面（小框，中心 (x, y)）
  const darkF = (par, x, y, w = 54, h = 40) => { const g = G0(par, x, y);
    mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 3, fill: DARKF, stroke: '#d07070', 'stroke-width': 2 }, g);
    P(g, `M${x - w / 2 + 6},${y + h / 2 - 8} l${w * .25},${-h * .4} l${w * .2},${h * .22} l${w * .3},${-h * .36}`, { c: 'rgba(224,128,128,.7)', w: 1.8 }); return g; };
  // 锁（中心 (x, y)）
  const lockG = (par, x, y, s = 1) => { const g = G0(par, x, y);
    P(g, `M${x - 10 * s},${y - 4 * s} L${x - 10 * s},${y - 14 * s} Q${x - 10 * s},${y - 26 * s} ${x},${y - 26 * s} Q${x + 10 * s},${y - 26 * s} ${x + 10 * s},${y - 14 * s} L${x + 10 * s},${y - 4 * s}`, { c: GOLD, w: 2.6 });
    mk('rect', { x: x - 16 * s, y: y - 4 * s, width: 32 * s, height: 26 * s, rx: 4, fill: 'rgba(226,189,118,.35)', stroke: GOLD, 'stroke-width': 2.2 }, g); mk('circle', { cx: x, cy: y + 8 * s, r: 3 * s, fill: '#14121a' }, g); return g; };
  // 一根温度计样子的“刻度”（底在 (x, y)，高 h）：返回 { g, bar }，bar 往上长
  const meterG = (par, x, y, h, t, c = '#e07060') => { const g = mk('g', { opacity: 0 }, par);
    mk('rect', { x: x - 10, y: y - h, width: 20, height: h, rx: 10, fill: 'rgba(14,13,16,.8)', stroke: SOFT, 'stroke-width': 2 }, g); mk('circle', { cx: x, cy: y + 6, r: 15, fill: rgba(c, .8), stroke: SOFT, 'stroke-width': 2 }, g);
    const bar = mk('rect', { x: x - 5, y: y - h + 6, width: 10, height: h - 6, rx: 5, fill: c }, g); gsap.set(bar, { scaleY: .12, svgOrigin: `${x} ${y}` }); text(g, x, y + 46, t, { s: 18, c: LIGHT }); return { g, bar, o: `${x} ${y}` }; };

  let shN = 0; const shade = (par, x, y, r) => { const svg = par.ownerSVGElement || par, id = 'shd25_' + (++shN) + '_' + Math.round(x), df = mk('defs', {}, svg), gr = mk('radialGradient', { id }, df);
    mk('stop', { offset: '0%', 'stop-color': '#020308', 'stop-opacity': .9 }, gr); mk('stop', { offset: '60%', 'stop-color': '#020308', 'stop-opacity': .7 }, gr); mk('stop', { offset: '100%', 'stop-color': '#020308', 'stop-opacity': 0 }, gr);
    return mk('circle', { cx: x, cy: y, r, fill: `url(#${id})`, opacity: 0 }, par); };

  // ════════ 第十二句 · 墙上的画 ════════
  // ── 铁伦提乌斯和他的戏：左边书卷“铁伦提乌斯”、一张喜剧面具、一卷《太监》；右边一面墙上一幅画（只画铜塔、雷、金雨点），
  //    一个年轻人抬头看；他给自己壮胆（挺胸、得意），最后一颗碎了的心和红色的“罪”字
  A.terence23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCo = OPT(AT, s, 'comic', t0 + .8), tPl = OPT(AT, s, 'play', tCo + 1.6), tYo = OPT(AT, s, 'young', tPl + 1), tWa = OPT(AT, s, 'wall', tYo + 1.2), tPr = OPT(AT, s, 'princess', tWa + 2),
      tTo = OPT(AT, s, 'tower', tPr + 1.6), tRa = OPT(AT, s, 'rain', tTo + 2), tBo = OPT(AT, s, 'bold', tRa + 3), tHa = OPT(AT, s, 'harm', tBo + 1.4), tZ = tHa + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const nm = scrollT(svg, 160, 70, '铁伦提乌斯', { s: 20 }), mk1 = maskG(svg, 110, 170, 1.1), lC = L(svg, 160, 236, '古罗马的喜剧作家', LIGHT, 18), pl = scrollT(svg, 210, 170, '《太监》', { s: 18 });
    const wall = mk('rect', { x: 560, y: 40, width: 380, height: 300, fill: 'rgba(80,70,60,.14)', stroke: 'rgba(181,170,150,.35)', 'stroke-width': 1.6, opacity: 0 }, svg);
    const fr = frameG(svg, 750, 160, 220, 160), lP = L(svg, 750, 268, '希腊神话', SOFT, 18);
    const yg = person(svg, { x: 470, y: GY, h: 150, op: 0, hair: true }); yg.face(tl, 0, 'neutral', .01);
    const tg = tagG(svg, 400, 170, '壮胆', BADL), bh = brokenHeart(svg, 880, 300, 26), sn = cardT(svg, 880, 380, '罪', '#e07060', 28);
    popIn(tl, mk1, tE - .3, .45); popIn(tl, nm, tE + 1.7, .5);
    // 是古罗马的喜剧作家，他有一部戏，叫《太监》
    SHOW(tl, lC, tCo + .1); popIn(tl, pl, tPl, .45);
    // 剧里有一个年轻人，在一户人家的墙上看见一幅画
    yg.show(tl, tYo - .2); yg.breathe(tl, tYo, tZ); on(tl, wall, tWa - .3, .5); popIn(tl, fr, tWa, .5); yg.walk(tl, tWa + .1, 560, 1, { ease: 'none' }); yg.face(tl, tWa + 1, 'look'); yg.to(tl, tWa + 1.1, .5, { head: -16 });
    // 画的是希腊神话里的公主达那埃：她被父亲关在一座铜塔里
    SHOW(tl, lP, tPr); on(tl, fr.tower, tTo, .6);
    // 众神之王优庇特化成一阵金雨，落在她的怀里
    on(tl, fr.bolt, tRa - .2, .2); tl.to(fr.bolt, { opacity: .3, duration: .12, yoyo: true, repeat: 3 }, tRa); fr.rain.forEach((r, i) => { tl.fromTo(r, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: .5, ease: 'power1.in', immediateRender: false }, tRa + .3 + i * .1); });
    // 这位年轻人看了这幅画，就给自己壮胆
    yg.turn(tl, tBo - .2, -1); yg.to(tl, tBo, .5, { head: -12 }); yg.pose(tl, tBo, 'open', .5); yg.face(tl, tBo + .2, 'grin'); popIn(tl, tg, tBo + .3, .45);
    // 去侵犯了一个女孩子
    on(tl, bh.h, tHa, .4); on(tl, bh.crack, tHa + .4, .3); popIn(tl, sn, tHa + .6, .4); yg.pose(tl, tHa + .2, 'stand', .5);
  };

  // ── 老师们说“这一段一定要读”：左边老师站在讲台边，指着板上的三个金色字牌“金雨”“怀中”“天宫”，下面坐着几个孩子；
  //    右边奥古斯丁：“真的吗？”——三个字牌飞进一本普通的书里（这几个词，别的书里也学得到），墙上那幅画打叉
  A.teachers23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMu = OPT(AT, s, 'must', t0 + .8), tWo = OPT(AT, s, 'words', tMu + 2), tPr = OPT(AT, s, 'pretty', tWo + 1.6), tRe = OPT(AT, s, 'really', tPr + 2), tLe = OPT(AT, s, 'learn', tRe + 1.2), tZ = tLe + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const bd = mk('rect', { x: 230, y: 60, width: 330, height: 130, rx: 4, fill: 'rgba(30,40,34,.75)', stroke: WOOD, 'stroke-width': 3, opacity: 0 }, svg);
    const fr = frameG(svg, 300, 125, 100, 80); gsap.set([fr.tower, fr.bolt], { opacity: 1 }); fr.rain.forEach(r => gsap.set(r, { opacity: 1 }));
    const W = [['金雨', 420, 100, tWo + 1.55], ['怀中', 500, 100, tPr], ['天宫', 460, 156, tPr + .5]].map(([t, x, y, tt]) => [cardT(svg, x, y, t, GOLD, 22), tt, x, y]);
    const tc = person(svg, { x: 170, y: GY, h: 150, op: 0, beard: true }); tc.face(tl, 0, 'talk', .01);
    const kids = [0, 1, 2].map(i => person(svg, { x: 300 + i * 70, y: GY, h: 70, op: 0, kind: 'child', hair: i !== 1, dress: i === 1, f: -1 })); kids.forEach(k => { k.face(tl, 0, 'neutral', .01); k.pose(tl, 0, 'sitFloor', .01); });
    const bb = bubble(svg, 150, 110, 150, 50, 160, 200, { c: LIGHT, t: '一定要读！', s: 22 });
    const au = person(svg, { x: 800, y: GY, h: 150, op: 0, hair: true, beard: true, f: -1 }); au.face(tl, 0, 'neutral', .01); const qm = at_(QM(svg, 860, 160, 70, GOLD), 860, 140);
    const bk = openBookG(svg, 690, 280, 1.4), fx = at_(X(svg, 300, 140, 60), 300, 120);
    on(tl, bd, tE - .4, .5); popIn(tl, fr, tE - .2, .5); tc.show(tl, tE - .3); tc.breathe(tl, tE, tZ); kids.forEach((k, i) => k.show(tl, tE - .2 + i * .1));
    // 当时的老师说：这段一定要读
    POP(tl, bb, tMu - .1); tc.pose(tl, tMu, 'point', .4); tc.talk(tl, tMu, 1.6); tl.to(bb, { opacity: 0, duration: .4 }, tWo + 1.4);
    // 不读的话，孩子们怎么会学到“金雨”？“怀中”“天宫”这些漂亮的词？
    W.forEach(([g, tt]) => { popIn(tl, g, tt, .45); sparkle(tl, svg, g._o.split(' ')[0] * 1, g._o.split(' ')[1] * 1, tt + .3, { r: 16, c: '#ffe9b0' }); }); kids.forEach((k, i) => k.to(tl, tWo + .3 + i * .1, .5, { head: -14 }));
    // 奥古斯丁说：真的吗？
    au.show(tl, tRe - .5); au.breathe(tl, tRe, tZ); POP(tl, qm, tRe); au.pose(tl, tRe + .1, 'shrug', .5);
    // 不读这一段，这几个词就学不会吗？
    popIn(tl, bk, tLe - .2, .45); W.forEach(([g, , x, y], i) => { tl.to(g, { x: 690 - x, y: 262 - y, scale: .6, svgOrigin: g._o, duration: .8, ease: 'power2.inOut' }, tLe + .2 + i * .2); }); POP(tl, fx, tLe + .9); au.pose(tl, tLe + 1, 'point', .4);
  };

  // ── 今天的说法：左边一台电视（屏幕上有一块红色的“！”），电视里飞出几个英文字母牌；中间一串音符（先是暗红，后来变金、跳起来）；
  //    右边一只金杯，杯沿上几张小字牌（几个漂亮的词）；最后杯子倾过来，整杯酒都流光了
  A.tvsong23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tSh = OPT(AT, s, 'show', t0 + 1), tLi = OPT(AT, s, 'lines', tSh + 2), tEn = OPT(AT, s, 'eng', tLi + 1), tSo = OPT(AT, s, 'song', tEn + 1.6), tTu = OPT(AT, s, 'tune', tSo + 2), tWo = OPT(AT, s, 'words', tTu + 1.6), tDr = OPT(AT, s, 'drink', tWo + 1.2), tZ = tDr + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const tv = tvI(svg, 180, 190, 2.6), ex = bang(svg, 180, 206, REDC, 44), ws = ['A', 'B', 'C'].map((t, i) => cardT(svg, 120 + i * 60, 110, t, LIGHT, 22)), lL = L(svg, 180, 330, '台词写得好', LIGHT, 18), lE = L(svg, 180, 360, '可以学英语', LIGHT, 18);
    const ns = [0, 1, 2, 3].map(i => noteG(svg, 420 + i * 44, 170 + (i % 2) * 26, '#c07080', 1.3)), ns2 = [0, 1, 2, 3].map(i => noteG(svg, 420 + i * 44, 170 + (i % 2) * 26, GOLD, 1.3));
    const lS = L(svg, 486, 300, '歌词露骨', BADL, 18), lT = L(svg, 486, 330, '旋律好听', GOLD, 18);
    const gb = gobletG(svg, 800, 220, 1.2), wc = ['金雨', '天宫'].map((t, i) => cardT(svg, 752 + i * 96, 118, t, GOLD, 16)), lW = L(svg, 800, 360, '把整杯酒都喝了下去', WINEC, 20);
    popIn(tl, tv, tE - .3, .5); popIn(tl, gb, tE - .1, .5); gsap.set(gb.wine, { opacity: 1 });
    // 这部剧虽然有些镜头不太好
    popIn(tl, ex, tSh, .4);
    // 但是台词写得好，可以学英语
    SHOW(tl, lL, tLi); ws.forEach((w, i) => { tl.fromTo(w, { opacity: 0, x: 60 - i * 60, y: 70 }, { opacity: 1, x: 0, y: 0, duration: .6, ease: 'power2.out', immediateRender: false }, tEn + i * .2); }); SHOW(tl, lE, tEn + .2);
    // 这首歌的歌词是露骨了一点
    ns.forEach((n, i) => popIn(tl, n, tSo + i * .15, .4)); SHOW(tl, lS, tSo + .3);
    // 可是旋律好听啊
    tl.to(ns, { opacity: 0, duration: .6 }, tTu); ns2.forEach((n, i) => { popIn(tl, n, tTu + .1 + i * .12, .4); tl.to(n, { y: -12, duration: .35, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tTu + .6 + i * .1); }); SHOW(tl, lT, tTu + .3);
    // 为了几个漂亮的词
    wc.forEach((w, i) => popIn(tl, w, tWo + i * .2, .4));
    // 把整杯酒都喝了下去
    tl.to(gb, { rotation: -32, svgOrigin: '800 286', duration: .8, ease: 'power2.inOut' }, tDr); tl.to(gb.wine, { scaleY: 0, svgOrigin: gb.bot, duration: 1.6, ease: 'power1.in' }, tDr + .5); tl.to(wc, { opacity: 0, y: 30, duration: .8 }, tDr + .4);
    tl.to(gb, { rotation: 0, svgOrigin: '800 286', duration: .6 }, tDr + 2.3); SHOW(tl, lW, tDr + .3);
  };

  // ── 邪僻的事，我都不摆在我面前：一个人坐在桌前，面前一块冒着暗红光的屏幕；他伸手把屏幕推开、扣下，转身打开一本书，书上有光
  A.eyes23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tVe = OPT(AT, s, 'verse', t0 + .4), tNo = OPT(AT, s, 'not', tVe + 1.4), tZ = tNo + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const me = person(svg, { x: 430, y: GY, h: 150, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01); const ch = chair(svg, me, 430, GY, 1, { op: 0 }); svg.appendChild(me.outer); me.pose(tl, 0, 'sit', .01);
    const dk = desk(svg, 470, 640, GY - 66, GY, { op: 0 }), sc = darkF(svg, 580, GY - 104, 110, 72), rg = glow(svg, 580, GY - 104, 90, { a: .5, c0: '#a02030', c1: '#601020' });
    const bk = openBookG(svg, 560, GY - 84, 1.1), lt = LT(svg, 560, 170, 26, 10);
    on(tl, [ch, dk], tE - .4, .5); me.show(tl, tE - .3); me.breathe(tl, tE, tZ); popIn(tl, sc, tE - .2, .5); on(tl, rg, tE, .8); me.face(tl, tE + .3, 'look');
    // 邪僻的事，
    me.to(tl, tVe, .5, { head: 6 });
    // 我都不摆在我面前
    me.pose(tl, tNo, 'sit', .4, { a1: 80, e1: 10 }); me.face(tl, tNo, 'frown'); tl.to(sc, { x: 120, rotation: 70, svgOrigin: '580 300', opacity: .25, duration: .8, ease: 'power2.in' }, tNo + .3); tl.to(rg, { opacity: 0, duration: .6 }, tNo + .3);
    me.pose(tl, tNo + 1.2, 'sit', .5, { a1: 64, e1: 40, head: 10 }); popIn(tl, bk, tNo + 1.3, .45); on(tl, lt, tNo + 1.6, .8); me.face(tl, tNo + 1.7, 'content');
  };

  // ════════ 第十三句 · 年轻人的推理 ════════
  // ── 年轻人的推理：他身上挂着“借口”；头上一个想的泡泡，里面是“众神之王”的牌子、一道雷、一个在震的屋顶（天宫）；
  //    “都这样做” → “我也这样做”；“我已经干了，真觉自豪”——他抱着胳膊、仰着头，很得意；“羞愧”打叉
  A.logic23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tAl = OPT(AT, s, 'alive', t0 + 1.4), tTh = OPT(AT, s, 'ponder', tAl + 2.4), tTd = OPT(AT, s, 'thunder', tTh + 1.4), tAll = OPT(AT, s, 'all', tTd + 2.6), tMe = OPT(AT, s, 'me', tAll + .8),
      tWo = OPT(AT, s, 'worst', tMe + 2.4), tPr = OPT(AT, s, 'proud', tWo + 1.4), tNs = OPT(AT, s, 'noshame', tPr + 2.4), tSm = OPT(AT, s, 'smug', tNs + 1.6), tZ = tSm + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const yg = person(svg, { x: 300, y: GY, h: 160, op: 0, hair: true }); yg.face(tl, 0, 'neutral', .01); const tg = tagG(svg, 180, 210, '借口', BADL);
    const th = bubble(svg, 640, 130, 420, 190, 380, 236, { c: SOFT, kind: 'think' });
    const pq = cardT(svg, 560, 100, '众神之王', GOLD, 22), bt = boltP(svg, 660, 70, 1.4, BOLTC, 3.4);
    const roof = mk('g', { opacity: 0 }, svg); P(roof, 'M700,190 L760,150 L820,190 Z M712,190 L712,214 M808,190 L808,214 M700,214 L820,214', { c: STONE, w: 2.4 }); const lR = L(svg, 760, 244, '天宫震动', SOFT, 16);
    const lA = L(svg, 560, 160, '都这样做', LIGHT, 20), arr = P(svg, 'M470,190 Q420,230 380,250 m4,-14 l-4,14 l14,2', { c: GOLD, w: 2.6, op: 0 }), lM = L(svg, 180, 120, '凭什么不这样做？', BADL, 22);
    const lP = L(svg, 300, 60, '我已经干了，真觉自豪', GOLD, 22), sh = tagG(svg, 470, 300, '羞愧', SOFT), sx = at_(X(svg, 470, 310, 44), 470, 296);
    yg.show(tl, tE - .3); yg.breathe(tl, tE, tZ);
    // 上一次讲的那个借口，现在活生生地摆在了我们面前
    popIn(tl, tg, tE + 1.0, .45); sparkle(tl, svg, 180, 210, tAl, { r: 20, c: '#ffd8cc' });
    // 这个年轻人就是这样想的
    POP(tl, th, tTh - .1); yg.pose(tl, tTh, 'think', .5); yg.face(tl, tTh + .2, 'look');
    // 能打雷、能让天宫震动的众神之王
    on(tl, bt, tTd + .25, .2); tl.to(bt, { opacity: .3, duration: .12, yoyo: true, repeat: 3 }, tTd + .45); on(tl, roof, tTd + 1.2, .3); SHOW(tl, lR, tTd + 1.4);
    tl.to(roof, { x: 4, duration: .06, yoyo: true, repeat: 15 }, tTd + 1.9); popIn(tl, pq, tTd + 2.75, .45);
    // 都这样做；我一个凡人，凭什么不这样做？
    SHOW(tl, lA, tAll); on(tl, arr, tMe + .6, .4); SHOW(tl, lM, tMe + 1.0); yg.pose(tl, tMe + .2, 'shrug', .5); yg.face(tl, tMe + .3, 'grin');
    // 最后一句最可怕：“我已经干了，真觉得自豪。”
    tl.to([th, pq, bt, roof, lR, lA, arr, lM], { opacity: 0, duration: .6 }, tWo); SHOW(tl, lP, tPr);
    yg.pose(tl, tPr + .2, 'crossF', .5); yg.to(tl, tPr + .2, .5, { head: -14 }); yg.face(tl, tPr + .4, 'laugh');
    // 做了坏事，不但不羞愧，还得意得很
    popIn(tl, sh, tNs, .4); POP(tl, sx, tNs + .5); sparkle(tl, svg, 300, 200, tSm, { r: 30, c: '#ffd8cc' }); yg.nod(tl, tSm + .2, 2, 8);
  };

  // ── 约瑟：中间一条分隔线。左边：年轻人头上一个放大的虚线人影（他心里的“神”，拿着雷）——“我也做”；
  //    右边：约瑟在埃及（远处一座金字塔），主人的妻子伸手拉他，他转身就走，头上有光——“我怎能作这大恶，得罪神呢？”；
  //    最后两颗心：左边心里是虚线人影，右边心里是光
  A.joseph23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLe = OPT(AT, s, 'learn', t0 + 2.2), tWr = OPT(AT, s, 'wrong', tLe + 2), tCo = OPT(AT, s, 'compare', tWr + 1.6), tSl = OPT(AT, s, 'slave', tCo + 1.8), tTe = OPT(AT, s, 'tempt', tSl + 1.4), tSa = OPT(AT, s, 'say', tTe + 1.8),
      tBo = OPT(AT, s, 'both', tSa + 3), tOn = OPT(AT, s, 'one', tBo + 2.4), tTw = OPT(AT, s, 'two', tOn + 2.4), tDi = OPT(AT, s, 'diff', tTw + 2.4), tGo = OPT(AT, s, 'god', tDi + 1), tZ = tGo + 8;
    ground(svg, 30, 970, GY, { a: .3 });
    const dv = P(svg, `M500,40 L500,${GY + 20}`, { c: 'rgba(181,170,150,.35)', w: 1.6, op: 0 });
    const gh = ghost(svg, 240, GY, 260, { hair: true }), gb = boltP(svg, 340, 100, 1.2, BOLTC, 3), yg = person(svg, { x: 250, y: GY, h: 140, op: 0, hair: true }); yg.face(tl, 0, 'neutral', .01);
    const lLe = L(svg, 250, 40, '人会学他所敬拜的神', LIGHT, 20), gx = at_(X(svg, 160, 170, 70), 160, 150), t1 = tagG(svg, 400, 220, '我也做', BADL);
    const py = mk('path', { d: 'M905,' + GY + ' L945,' + (GY - 64) + ' L985,' + GY + ' Z', fill: 'rgba(217,201,168,.12)', stroke: '#d9c9a8', 'stroke-width': 2, opacity: 0 }, svg);
    const jo = person(svg, { x: 760, y: GY, h: 150, op: 0, hair: true, f: -1 }); jo.face(tl, 0, 'neutral', .01); const lJ = L(svg, 760, 190, '约瑟', LIGHT, 20), lS = L(svg, 760, 410, '在埃及做奴隶', SOFT, 16);
    const wf = person(svg, { x: 620, y: GY, h: 144, op: 0, dress: true }); wf.face(tl, 0, 'smile', .01);
    const lt = LT(svg, 840, 90, 30, 12), bb = bubble(svg, 700, 70, 330, 54, 780, 150, { c: GOLD, t: '我怎能作这大恶，得罪神呢？', s: 19 }), t2 = tagG(svg, 850, 172, '我怎能做', GREEN);
    const h1 = heartG(svg, 250, 210, 56, { c: HEARTC, fill: 'rgba(224,160,160,.15)' }), g1 = ghost(svg, 250, 236, 60, {}), h2 = heartG(svg, 750, 210, 56, { c: HEARTC, fill: 'rgba(224,160,160,.15)' }), g2 = glow(svg, 750, 200, 40, { a: .9 });
    const lG = L(svg, 500, 40, '心中的神是谁？', GOLD, 24);
    on(tl, dv, tE - .4, .5); yg.show(tl, tE - .3); yg.breathe(tl, tE, tZ);
    // 其实，这个年轻人的推理，有一半是对的：人本来就会学他所敬拜的神
    gh.show(tl, tLe - .4, .8); gh.fade(tl, tLe + .4, .6, .4); on(tl, gb, tLe, .3); SHOW(tl, lLe, tLe + .1); yg.pose(tl, tLe + .4, 'up', .5); yg.to(tl, tLe + .4, .5, { head: -14 });
    // 错的，是他敬拜的那一位
    POP(tl, gx, tWr);
    // 你拿他跟旧约里的约瑟比一比。约瑟在埃及做奴隶
    on(tl, py, tCo - .2, .5); jo.show(tl, tCo); jo.breathe(tl, tCo, tZ); SHOW(tl, lJ, tCo + 1.55); SHOW(tl, lS, tSl);
    // 主人的妻子天天勾引他
    wf.show(tl, tTe - .2); wf.breathe(tl, tTe, tZ); wf.pose(tl, tTe + .3, 'reach', .5);
    // 约瑟说：“我怎能作这大恶，得罪神呢？”
    jo.turn(tl, tSa - .2, 1); on(tl, lt, tSa, .8); POP(tl, bb, tSa + .1); jo.walk(tl, tSa + .4, 850, 1.6, { ease: 'none' }); tl.to(lJ, { opacity: 0, duration: .4 }, tSa + .4); wf.face(tl, tSa + .8, 'frown'); wf.pose(tl, tSa + 1.2, 'stand', .5);
    // 两个人，都是从“神”想到“我”。一个说：神都这样做，我为什么不做？一个说：神是圣洁的，我怎么能做？
    tl.to([bb, lLe], { opacity: 0, duration: .5 }, tBo - .2); wf.fade(tl, tBo, 0, .6); jo.turn(tl, tBo, -1); popIn(tl, t1, tOn, .45); yg.pose(tl, tOn + .1, 'shrug', .5); yg.face(tl, tOn + .2, 'grin'); popIn(tl, t2, tTw, .45); jo.face(tl, tTw + .2, 'content');
    // 差别在哪里？就是在他心中的神是谁？
    tl.to([gh.outer, gb, gx, yg.outer, wf.outer, jo.outer, t1, t2, lJ, lS, py], { opacity: 0, duration: .6 }, tDi - .1);
    on(tl, h1, tDi + .3, .5); on(tl, h2, tDi + .4, .5); g1.show(tl, tDi + .6, .6); g1.fade(tl, tDi + 1.2, .8, .3); on(tl, g2, tDi + .7, .8); SHOW(tl, lG, tGo);
  };

  // ── 效法神（以弗所书、彼得前书）：左上一团光，从光里一路往下有一串发光的脚印；一个孩子踩着脚印往光那里走；最后孩子身上也亮了（圣洁）
  A.imitate23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tEp = OPT(AT, s, 'eph', t0 + .4), tCh = OPT(AT, s, 'child', tEp + 1.4), tPe = OPT(AT, s, 'pet', tCh + 2.2), tHo = OPT(AT, s, 'holy', tPe + 4), tZ = tHo + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = LT(svg, 820, 90, 40, 14), fp = [0, 1, 2, 3, 4, 5].map(i => { const x = 300 + i * 80, y = GY - 6 - (i % 2) * 10; const e = mk('ellipse', { cx: x, cy: y, rx: 12, ry: 5, fill: 'rgba(255,226,160,.6)', opacity: 0 }, svg); return e; });
    const kd = person(svg, { x: 220, y: GY, h: 90, op: 0, kind: 'child', hair: true }); kd.face(tl, 0, 'content', .01); const kg = glow(svg, 220, GY - 50, 60, { a: .7 });
    const lE = L(svg, 360, 80, '效法神', GOLD, 26), lC = L(svg, 360, 120, '好像蒙慈爱的儿女', LIGHT, 20), lH = L(svg, 600, 200, '你们要圣洁', GOLD, 24);
    on(tl, lt, tE - .4, .8); kd.show(tl, tE - .3); kd.breathe(tl, tE, tZ);
    // 所以，你们该效法神
    SHOW(tl, lE, tEp); fp.forEach((f, i) => on(tl, f, tEp + .2 + i * .15, .3));
    // 好像蒙慈爱的儿女一样
    SHOW(tl, lC, tCh); kd.face(tl, tCh + .2, 'happy'); kd.walk(tl, tCh + .4, 560, Math.max(1.2, Math.min(3, tPe - tCh - .2)), { ease: 'none', stride: 40 });
    // 那召你们的既是圣洁，你们在所行的一切事上也要圣洁
    kd.walk(tl, tPe + .4, 700, 2, { ease: 'none', stride: 40 }); tl.to(fp, { opacity: .25, duration: 1 }, tPe + .4);
    // 你们要圣洁，因为我是圣洁的
    SHOW(tl, lH, tHo); tl.set(kg, { x: 480 }, tHo); on(tl, kg, tHo + .2, .8); kd.pose(tl, tHo + .2, 'up', .6); kd.to(tl, tHo + .2, .6, { head: -18 });
  };

  // ════════ 第十四句 · 记得住的是什么 ════════
  // ── “这样比较记得住”：左边老师拿着一幅小画（雷、金雨点），旁边孩子；老师的话“比较容易记得住”；右边奥古斯丁“不对”；
  //    下面一根“记性”的刻度不动，一根“胆子”的刻度一下子升满，孩子的影子越来越大
  A.memory23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tEa = OPT(AT, s, 'easy', t0 + .8), tNo = OPT(AT, s, 'no', tEa + 2.4), tNb = OPT(AT, s, 'notbetter', tNo + 1.6), tBo = OPT(AT, s, 'bold', tNb + 2.4), tBr = OPT(AT, s, 'braver', tBo + 2.2), tZ = tBr + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const tc = person(svg, { x: 120, y: GY, h: 150, op: 0, beard: true }); tc.face(tl, 0, 'talk', .01); const fr = frameG(svg, 220, 150, 90, 70); gsap.set([fr.tower, fr.bolt], { opacity: 1 }); fr.rain.forEach(r => gsap.set(r, { opacity: 1 }));
    const kd = person(svg, { x: 300, y: GY, h: 84, op: 0, kind: 'child', hair: true, f: -1 }); kd.face(tl, 0, 'neutral', .01);
    const shd = mk('ellipse', { cx: 330, cy: GY + 4, rx: 30, ry: 6, fill: 'rgba(60,14,22,.6)', opacity: 0 }, svg), sil = person(svg, { x: 360, y: GY, h: 84, op: 0, kind: 'child', c: '#9a4a54' });
    const bb = bubble(svg, 140, 60, 260, 50, 130, 196, { c: LIGHT, t: '比较容易记得住', s: 22 });
    const au = person(svg, { x: 860, y: GY, h: 150, op: 0, hair: true, beard: true, f: -1 }); au.face(tl, 0, 'neutral', .01); const nb = bubble(svg, 860, 140, 110, 50, 850, 200, { c: GOLD, t: '不对', s: 24 });
    const m1 = meterG(svg, 560, 300, 160, '记性', '#9fc6e8'), m2 = meterG(svg, 680, 300, 160, '胆子', '#e07060');
    tc.show(tl, tE - .3); tc.breathe(tl, tE, tZ); popIn(tl, fr, tE - .2, .5); kd.show(tl, tE - .2); kd.breathe(tl, tE, tZ); tc.pose(tl, tE, 'point', .5);
    // 老师们说：用这样的故事，孩子们比较容易记得住
    POP(tl, bb, tEa - .1); tc.talk(tl, tEa, 2);
    // 奥古斯丁说：不对
    au.show(tl, tNo - .4); au.breathe(tl, tNo, tZ); POP(tl, nb, tNo + .8); au.pose(tl, tNo + .8, 'point', .4);
    // 这些词，并没有因为故事下流就更好记
    on(tl, m1.g, tNb - .2, .5); tl.to(m1.bar, { scaleY: .2, svgOrigin: m1.o, duration: .5, yoyo: true, repeat: 1 }, tNb + .4);
    // 倒是这些词句，让人做起下流的事来，胆子更大了
    on(tl, m2.g, tBr - .25, .5); tl.to(m2.bar, { scaleY: 1, svgOrigin: m2.o, duration: 1.8, ease: 'power1.in' }, tBr + .2); kd.face(tl, tBo + .6, 'grin');
    on(tl, shd, tBr - .2, .4); sil.show(tl, tBr, .6); sil.fade(tl, tBr + .6, .7, .1); tl.to(sil.outer, { scale: 1.9, svgOrigin: `360 ${GY}`, duration: 1.6, ease: 'power1.out' }, tBr + .1); tl.to(shd, { attr: { rx: 70 }, duration: 1.6 }, tBr + .1);
  };

  // ── 学英语的孩子：孩子坐在地上看电视，电视里飞出几个英文单词牌，飞到一半就淡掉了；
  //    几个暗红的小画面却一直飞进他的脑袋里，最后脑袋上挂上一把锁（画面进来了，就很难出去了）
  A.english23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tKi = OPT(AT, s, 'kids', t0 + .6), tWo = OPT(AT, s, 'words', tKi + 2.4), tPi = OPT(AT, s, 'imgs', tWo + 2), tSt = OPT(AT, s, 'stuck', tPi + 2), tZ = tSt + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const tv = tvI(svg, 760, 250, 3), kd = person(svg, { x: 330, y: GY, h: 96, op: 0, kind: 'child', hair: true }); kd.face(tl, 0, 'look', .01); kd.pose(tl, 0, 'sitFloor', .01);
    const ws = ['apple', 'book', 'hello'].map((t, i) => cardT(svg, 640 - i * 10, 160 + i * 34, t, LIGHT, 18)), lW = L(svg, 520, 80, '最后能记住几个单词？', LIGHT, 20);
    const fs = [0, 1, 2, 3].map(i => darkF(svg, 700, 250, 48, 34)), lP = L(svg, 520, 80, '留在心里的，是那些画面', BADL, 20), lk = lockG(svg, 330, 250, 1.1), lS = L(svg, 330, 410, '很难出去了', SOFT, 18);
    const hd = glow(svg, 330, 300, 46, { a: .6, c0: '#a02030', c1: '#601020' }); const lE = L(svg, 520, 40, '为了“学英语”', SOFT, 18);
    popIn(tl, tv, tE - .3, .5); kd.show(tl, tE - .2); kd.breathe(tl, tE, tZ);
    // 那些为了“学英语”去看这种剧的孩子
    SHOW(tl, lE, tKi);
    // 最后能记住几个单词？
    SHOW(tl, lW, tWo); ws.forEach((w, i) => { tl.fromTo(w, { opacity: 0, x: 0 }, { opacity: 1, x: -120, duration: .7, immediateRender: false }, tWo + .2 + i * .3); tl.to(w, { opacity: i === 0 ? .5 : 0, x: -200, duration: .8 }, tWo + .9 + i * .3); });
    // 真正留在心里的，是那些画面
    tl.to(lW, { opacity: 0, duration: .4 }, tPi - .3); SHOW(tl, lP, tPi); fs.forEach((f, i) => { tl.fromTo(f, { opacity: 0, x: 0, y: 0, scale: 1 }, { opacity: 1, x: -370, y: 50 - i * 6, scale: .5, svgOrigin: '700 250', duration: .9, ease: 'power1.in', immediateRender: false }, tPi + .3 + i * .35); tl.to(f, { opacity: 0, duration: .2 }, tPi + 1.2 + i * .35); });
    on(tl, hd, tPi + .8, .8); kd.face(tl, tPi + .6, 'blank');
    // 画面进来了，就很难出去了
    popIn(tl, lk, tSt, .45); SHOW(tl, lS, tSt + .2); kd.face(tl, tSt + .4, 'worry');
  };

  // ── 忘不掉的歌和恐怖片：左边一个人头上绕着几个音符，旁边日历一页一页翻（第一天、第二天、第三天）；
  //    右边一张床，一个人躺着；灯一关（右半边暗下来），一个暗红的画面从黑暗里跳出来，他一下子坐起来
  A.earworm23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOn = OPT(AT, s, 'once', t0 + .8), tDa = OPT(AT, s, 'days', tOn + 1.2), tHo = OPT(AT, s, 'horror', tDa + 2), tYe = OPT(AT, s, 'years', tHo + 1), tLi = OPT(AT, s, 'light', tYe + 1.4), tJu = OPT(AT, s, 'jump', tLi + 1.4), tZ = tJu + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const dv = P(svg, `M500,40 L500,${GY + 20}`, { c: 'rgba(181,170,150,.3)', w: 1.4, op: 0 });
    const me = person(svg, { x: 200, y: GY, h: 150, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const ns = [0, 1, 2].map(i => noteG(svg, 200 + 60 * Math.cos(i * 2.1), 200 + 22 * Math.sin(i * 2.1), GOLD, 1.2));
    const cal = [1, 2, 3].map((d, i) => { const g = G0(svg, 380, 160); mk('rect', { x: 340, y: 120, width: 80, height: 84, rx: 4, fill: 'rgba(242,227,194,.92)', stroke: WOOD, 'stroke-width': 2 }, g); mk('rect', { x: 340, y: 120, width: 80, height: 20, rx: 4, fill: 'rgba(190,60,50,.9)' }, g); text(g, 380, 186, '第' + '一二三'[i] + '天', { s: 18, c: '#3a2a20' }); return g; });
    const bd = bedG(svg, 620, 900, GY), sl = person(svg, { x: 700, y: GY - 46, h: 140, op: 0, hair: true }); sl.face(tl, 0, 'sleep', .01); sl.pose(tl, 0, 'lie', .01);
    const lamp = mk('g', { opacity: 0 }, svg); P(lamp, `M930,${GY} L930,${GY - 120} M910,${GY - 120} L950,${GY - 120} L940,${GY - 150} L920,${GY - 150} Z`, { c: GOLD, w: 2.4 }); const lg = glow(svg, 930, GY - 130, 60, { a: .6 });
    const dark = mk('rect', { x: 502, y: 20, width: 498, height: 400, fill: 'rgba(4,6,14,.72)', opacity: 0 }, svg), jf = darkF(svg, 780, 150, 110, 80), lH = L(svg, 760, 50, '看完了很多年', SOFT, 18);
    on(tl, dv, tE - .4, .5); me.show(tl, tE - .3); me.breathe(tl, tE, tZ); on(tl, bd, tE - .2, .5); sl.show(tl, tE - .1); on(tl, [lamp, lg], tE, .6);
    // 就像有的歌，你只听过它一遍
    ns.forEach((n, i) => popIn(tl, n, tOn + i * .15, .4));
    // 好几天脑子都在转
    ns.forEach((n, i) => { tl.to(n, { x: 60 * (Math.cos(i * 2.1 + 1.6) - Math.cos(i * 2.1)), y: 22 * (Math.sin(i * 2.1 + 1.6) - Math.sin(i * 2.1)), duration: .8, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tDa); }); me.face(tl, tDa + .3, 'tired');
    cal.forEach((c, i) => { popIn(tl, c, tDa + i * .7, .3); if (i < 2) tl.to(c, { opacity: 0, y: -20, duration: .3 }, tDa + .6 + i * .7); });
    // 有的恐怖片，看完了很多年
    SHOW(tl, lH, tYe);
    // 晚上灯一关
    tl.to(lg, { opacity: 0, duration: .2 }, tLi); on(tl, dark, tLi, .3); tl.to(lH, { opacity: 0, duration: .3 }, tLi);
    // 那个画面还是会跳出来
    tl.fromTo(jf, { opacity: 0, scale: .3, svgOrigin: '780 150' }, { opacity: 1, scale: 1.1, svgOrigin: '780 150', duration: .35, ease: 'back.out(3)', immediateRender: false }, tJu); sl.face(tl, tJu + .2, 'wow'); sl.pose(tl, tJu + .2, 'sitFloor', .4);
  };

  // ── 梦里的画面（卷十）：左上一卷“卷十”；奥古斯丁（年纪大了，有胡子）躺在床上睡着；头上一个想的泡泡，几个暗红的小画面慢慢飘进泡泡里；他在梦里皱起眉
  A.dreams23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 370, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'honest', t0 + .8), tYo = OPT(AT, s, 'young', tHo + 1.6), tMe = OPT(AT, s, 'memory', tYo + .6), tYe = OPT(AT, s, 'years', tMe + 1.4), tDr = OPT(AT, s, 'dream', tYe + 1), tZ = tDr + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const sc = scrollT(svg, 150, 70, '卷十', { s: 22 }), bd = bedG(svg, 300, 640, GY), au = person(svg, { x: 380, y: GY - 46, h: 150, op: 0, hair: true, beard: true }); au.face(tl, 0, 'sleep', .01); au.pose(tl, 0, 'lie', .01);
    const th = bubble(svg, 620, 120, 300, 150, 372, 286, { c: SOFT, kind: 'think' }), fs = [0, 1, 2].map(i => darkF(svg, 560 + i * 60, 120 + (i % 2) * 16, 50, 36));
    const lY = L(svg, 830, 260, '年轻时的画面', BADL, 18), lA = L(svg, 830, 300, '过了很多年', SOFT, 18);
    popIn(tl, sc, tE - .3, .5); on(tl, bd, tE - .3, .5); au.show(tl, tE - .2); au.breathe(tl, tE, tZ);
    // 奥古斯丁会很坦白地说：年轻时在记忆里的那些画面
    sparkle(tl, svg, 150, 70, tHo, { r: 22, c: '#ffe9b0' }); SHOW(tl, lY, tMe);
    // 过了很多年
    SHOW(tl, lA, tYe);
    // 还会在梦里找上他
    POP(tl, th, tDr - .3); fs.forEach((f, i) => { tl.fromTo(f, { opacity: 0, x: 200, y: 60 }, { opacity: 1, x: 0, y: 0, duration: 1.2, ease: 'sine.out', immediateRender: false }, tDr + i * .4); }); au.face(tl, tDr + .6, 'frown'); au.to(tl, tDr + .8, .3, { head: 8 }); au.to(tl, tDr + 1.4, .3, { head: -4 });
  };

  // ── 眼睛就是身上的灯：上面中间一盏灯；左边一个人眼睛亮着，全身慢慢亮起来（全身就光明）；右边一个人眼睛昏花，全身暗下去（全身就黑暗）
  A.lamp23 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCl = OPT(AT, s, 'clear', t0 + 1.4), tBr = OPT(AT, s, 'bright', tCl + 1.6), tDi = OPT(AT, s, 'blurry', tBr + 1.2), tDa = OPT(AT, s, 'dark', tDi + 1.4), tZ = tDa + 8;
    ground(svg, 40, 960, GY, { a: .3 });
    const lamp = mk('g', { opacity: 0 }, svg); mk('path', { d: 'M470,90 Q500,40 530,90 Q520,110 500,110 Q480,110 470,90 Z', fill: 'rgba(226,189,118,.35)', stroke: GOLD, 'stroke-width': 2.4 }, lamp); P(lamp, 'M500,52 q-6,-12 0,-22 q6,10 0,22', { c: '#ffd27a', w: 2.4 }); const lg = glow(svg, 500, 60, 40, { a: .7 });
    const a = person(svg, { x: 280, y: GY, h: 170, op: 0, hair: true }), b = person(svg, { x: 720, y: GY, h: 170, op: 0, hair: true, f: -1 }); a.face(tl, 0, 'content', .01); b.face(tl, 0, 'neutral', .01);
    const ae = glow(svg, 280 + 6, GY - 152, 18, { a: 1 }), ab = glow(svg, 280, GY - 90, 110, { a: .75 }), bd = shade(svg, 720, GY - 90, 130);
    const l1 = L(svg, 280, 60, '眼睛若了亮', GOLD, 20), l2 = L(svg, 280, 410, '全身就光明', GOLD, 20), l3 = L(svg, 720, 60, '眼睛若昏花', SOFT, 20), l4 = L(svg, 720, 410, '全身就黑暗', SOFT, 20);
    popIn(tl, lamp, tE - .3, .5); on(tl, lg, tE - .2, .8); a.show(tl, tE - .2); b.show(tl, tE - .1); a.breathe(tl, tE, tZ); b.breathe(tl, tE, tZ);
    // 你的眼睛若了亮
    on(tl, ae, tCl, .5); SHOW(tl, l1, tCl + .1); a.face(tl, tCl + .2, 'look');
    // 全身就光明
    on(tl, ab, tBr, 1.2); SHOW(tl, l2, tBr + .2); a.face(tl, tBr + .4, 'happy'); a.pose(tl, tBr + .3, 'open', .6);
    // 你的眼睛若昏花
    SHOW(tl, l3, tDi + .1); b.face(tl, tDi + .2, 'tired');
    // 全身就黑暗
    on(tl, bd, tDa, 1.2); b.fade(tl, tDa + .2, .5, 1.2); SHOW(tl, l4, tDa + .2); b.pose(tl, tDa + .3, 'bow', .6);
  };
})();
