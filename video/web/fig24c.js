// 第二十二讲（卷一第十六章上 · 人世间习俗的洪流真可怕）里每一个例子的火柴人动画（三）：第七句、第八句和收尾——
// 西塞罗的呐喊（把人身上的东西搬到神身上）、人造神的老办法（放大的自己、牛马画神、寺庙、偶像工厂、自己喜欢的神）、道成肉身、
// 罪换了好听的名字（换标签的瓶子）、人会变得像他所敬拜的、总结、留一个问题、下一讲。
// 规矩同 fig24.js：神（包括耶稣、圣灵）只画成光，十字架只画空的十字架；神话里的神和民间拜的神不画，只画书卷、牌匾上的字和小记号；
// “人造的神”只画成一个放大的虚线人影（就是放大了的自己）；偶像只画成一个没有脸的小石像。
// 历史上的人（奥古斯丁、西塞罗、加尔文、一位希腊哲学家）和比方里的人照常画成人；字都等说到的时候才出来；每一段从这一场开始就有画面。
(function () {
  const { mk, text, SHOW, GOLD } = window.AH;
  const { person, ground, glow, bubble, POP, UNPOP, sparkle, rgba, base, OPT, chair, desk, house, HEART } = window.FIG;
  const { X, QM, heartG } = window.FIG13H;
  const { tEnter, P, on, crowdG, schoolG } = window.FIG16H;
  const { scrollG, openBookG, coinG, held, popIn, podiumG } = window.FIG17H;
  const { seaG, bob, panelG, at_ } = window.FIG18H;
  const { L, BADL, LIGHT, SOFT, GREEN, WOOD, STONE, SAND, mirrorG } = window.FIG20H;
  const { LT } = window.FIG21H;
  const { treeG, crossG } = window.FIG22H;
  const { idolG, tagG, rayP } = window.FIG23BH;
  const { G0, carI } = window.FIG23CH;
  const { swimmer, priceG, signG, RIVER } = window.FIG24H;
  const { boltP, brokenHeart, bang, HEARTC, BOLTC, REDC } = window.FIG24BH;
  const A = window.ANIMS;
  const MUDC = 'rgba(110,84,60,.6)', GHOST = '#c9b8e6', PLUM = '#c8a0c8';

  // ── 这一段新画的小东西 ──
  // 虚线的人影（人造的神 = 放大了的自己）：和 person 一样用，只是线变成淡紫色的虚线
  const ghost = (par, x, gy, h, o = {}) => { const p = person(par, { x, y: gy, h, op: 0, ...o });
    p.outer.querySelectorAll('path,circle,ellipse').forEach(e => { const c = e.getAttribute('stroke'); if (c && c !== 'none') { e.setAttribute('stroke', GHOST); e.setAttribute('stroke-dasharray', '7 5'); } }); return p; };
  // 一匹马 / 一头牛（线条；底边中心 x、地面 gy）
  const beastG = (par, x, gy, s = 1, kind = 'horse', c = SAND) => { const g = mk('g', { opacity: 0 }, par), X_ = v => (x + v * s).toFixed(1), Y_ = v => (gy - v * s).toFixed(1), w = 2.6 * Math.max(.6, Math.min(1, s));
    P(g, `M${X_(-40)},${Y_(54)} Q${X_(-46)},${Y_(80)} ${X_(-20)},${Y_(82)} L${X_(24)},${Y_(82)} Q${X_(46)},${Y_(80)} ${X_(40)},${Y_(54)} Q${X_(0)},${Y_(46)} ${X_(-40)},${Y_(54)} Z`, { c, w, fill: rgba(c, .12) });
    P(g, `M${X_(-32)},${Y_(52)} L${X_(-34)},${Y_(0)} M${X_(-20)},${Y_(50)} L${X_(-18)},${Y_(0)} M${X_(22)},${Y_(50)} L${X_(20)},${Y_(0)} M${X_(34)},${Y_(52)} L${X_(36)},${Y_(0)}`, { c, w });
    if (kind === 'horse') { P(g, `M${X_(30)},${Y_(78)} L${X_(50)},${Y_(118)} L${X_(74)},${Y_(102)} L${X_(70)},${Y_(94)} L${X_(50)},${Y_(98)} L${X_(42)},${Y_(70)}`, { c, w, fill: rgba(c, .12) });
      P(g, `M${X_(34)},${Y_(88)} L${X_(28)},${Y_(84)} M${X_(40)},${Y_(100)} L${X_(32)},${Y_(98)} M${X_(46)},${Y_(112)} L${X_(38)},${Y_(110)} M${X_(-42)},${Y_(72)} Q${X_(-58)},${Y_(60)} ${X_(-54)},${Y_(36)}`, { c, w: w * .8 }); }
    else { P(g, `M${X_(36)},${Y_(76)} L${X_(64)},${Y_(72)} L${X_(70)},${Y_(52)} L${X_(54)},${Y_(46)} L${X_(40)},${Y_(58)}`, { c, w, fill: rgba(c, .12) });
      P(g, `M${X_(56)},${Y_(74)} Q${X_(50)},${Y_(90)} ${X_(62)},${Y_(94)} M${X_(64)},${Y_(73)} Q${X_(74)},${Y_(86)} ${X_(84)},${Y_(84)} M${X_(-42)},${Y_(72)} Q${X_(-50)},${Y_(50)} ${X_(-46)},${Y_(30)}`, { c, w: w * .8 }); }
    g._o = `${x} ${gy - 50 * s}`; return g; };
  // 画架（底边中心 x、地面 gy）：返回 { g, cx, cy }（画布中心）
  const easelG = (par, x, gy) => { const g = mk('g', { opacity: 0 }, par);
    P(g, `M${x - 34},${gy} L${x},${gy - 196} L${x + 34},${gy} M${x},${gy - 196} L${x},${gy - 60}`, { c: WOOD, w: 3 });
    mk('rect', { x: x - 52, y: gy - 196, width: 104, height: 84, rx: 3, fill: 'rgba(246,239,224,.1)', stroke: LIGHT, 'stroke-width': 2 }, g); return { g, cx: x, cy: gy - 154 }; };
  // 一个翘角的屋顶（寺庙），两根柱子落到地上
  const roofG = (par, x0, x1, y, gy) => { const g = mk('g', { opacity: 0 }, par);
    mk('path', { d: `M${x0},${y + 46} Q${x0 + 40},${y + 40} ${x0 + 70},${y + 14} L${x1 - 70},${y + 14} Q${x1 - 40},${y + 40} ${x1},${y + 46} Z`, fill: 'rgba(150,60,50,.28)', stroke: '#d08a70', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }, g);
    P(g, `M${x0 + 90},${y} L${x1 - 90},${y} M${x0 + 70},${y + 14} L${x0 + 90},${y} M${x1 - 70},${y + 14} L${x1 - 90},${y}`, { c: '#d08a70', w: 2.4 });
    P(g, `M${x0 + 50},${y + 44} L${x0 + 50},${gy} M${x1 - 50},${y + 44} L${x1 - 50},${gy}`, { c: '#b07060', w: 3 }); return g; };
  // 牌匾（只有字）：中心 (x, y)
  const plaqueG = (par, x, y, t, c = '#e8c07a') => { const g = G0(par, x, y), w = [...t].length * 24 + 40;
    mk('rect', { x: x - w / 2, y: y - 24, width: w, height: 48, rx: 4, fill: 'rgba(110,30,26,.85)', stroke: c, 'stroke-width': 2.4 }, g); text(g, x, y + 8, t, { s: 22, c }); return g; };
  // 瓶子（瓶口上沿 y0、瓶底 y1），里面装着暗色的东西
  const bottleG = (par, x, y0, y1, w = 84) => { const g = mk('g', { opacity: 0 }, par), b = y0 + 34;
    mk('rect', { x: x - w / 2 + 5, y: b + 44, width: w - 10, height: y1 - b - 49, rx: 7, fill: 'rgba(80,40,96,.72)' }, g);
    P(g, `M${x - 13},${y0} L${x - 13},${b} Q${x - w / 2},${b + 6} ${x - w / 2},${b + 24} L${x - w / 2},${y1 - 8} Q${x - w / 2},${y1} ${x - w / 2 + 8},${y1} L${x + w / 2 - 8},${y1} Q${x + w / 2},${y1} ${x + w / 2},${y1 - 8} L${x + w / 2},${b + 24} Q${x + w / 2},${b + 6} ${x + 13},${b} L${x + 13},${y0} Z`, { c: '#cfdbe6', w: 2.4, fill: 'rgba(200,220,240,.06)' });
    mk('rect', { x: x - 11, y: y0 - 14, width: 22, height: 16, rx: 3, fill: 'rgba(138,106,74,.6)', stroke: WOOD, 'stroke-width': 1.8 }, g); g._o = `${x} ${y1}`; return g; };
  // 标签：old 是原来的名字（红），new 是好听的名字（金）
  const plate = (par, x, y, t, kind) => { const g = mk('g', { opacity: 0 }, par), n = [...t].length, sz = n > 6 ? 14 : n > 4 ? 15 : 18, w = Math.max(70, n * sz + 22), old = kind === 'old';
    mk('rect', { x: x - w / 2, y: y - 18, width: w, height: 36, rx: 4, fill: old ? 'rgba(120,30,30,.92)' : 'rgba(70,56,24,.96)', stroke: old ? REDC : GOLD, 'stroke-width': old ? 1.8 : 2.4 }, g);
    text(g, x, y + sz * .36, t, { s: sz, c: old ? '#ffd8cc' : '#ffe9b0' }); g._o = `${x} ${y}`; return g; };
  // 一张字牌（中心 (x, y)）：dark 暗色、bright 亮色
  const card = (par, x, y, t, kind) => { const g = G0(par, x, y), dk = kind === 'dark';
    mk('rect', { x: x - 56, y: y - 44, width: 112, height: 88, rx: 8, fill: dk ? 'rgba(40,30,40,.9)' : 'rgba(90,72,30,.85)', stroke: dk ? '#a08898' : GOLD, 'stroke-width': 2.4 }, g);
    text(g, x, y + 16, t, { s: 44, c: dk ? '#c8b0c0' : '#ffe9b0' }); return g; };
  // 一只精致的金杯（中心 (x, y)）：g.wine 是杯里的酒（先藏着）
  const gobletG = (par, x, y, s = 1) => { const g = mk('g', { opacity: 0 }, par);
    const wine = mk('path', { d: `M${x - 44 * s},${y - 50 * s} Q${x},${y - 56 * s} ${x + 44 * s},${y - 50 * s} Q${x + 40 * s},${y + 6 * s} ${x},${y + 10 * s} Q${x - 40 * s},${y + 6 * s} ${x - 44 * s},${y - 50 * s} Z`, fill: 'rgba(140,20,44,.85)', opacity: 0 }, g);
    P(g, `M${x - 52 * s},${y - 70 * s} Q${x - 50 * s},${y + 14 * s} ${x},${y + 16 * s} Q${x + 50 * s},${y + 14 * s} ${x + 52 * s},${y - 70 * s} M${x},${y + 16 * s} L${x},${y + 60 * s} M${x - 36 * s},${y + 66 * s} Q${x},${y + 54 * s} ${x + 36 * s},${y + 66 * s} Z`, { c: GOLD, w: 3 });
    P(g, `M${x - 48 * s},${y - 62 * s} q${12 * s},${-10 * s} ${24 * s},0 t${24 * s},0 t${24 * s},0 t${24 * s},0`, { c: '#f3d38c', w: 1.6 }); [-26, 0, 26].forEach(dx => mk('circle', { cx: x + dx * s, cy: y - 22 * s, r: 4 * s, fill: '#ffe2a0' }, g));
    g.wine = wine; g._o = `${x} ${y}`; return g; };

  // ════════ 第七句 · 西塞罗的呐喊 ════════
  // ── 引号里的话：奥古斯丁（左）把一对单引号递给右边的西塞罗；西塞罗站在讲台上，台下孩子们捧着书卷学他的文章；
  //    他和两位老师脚下是同一片泥（出于同一泥沼）；最后西塞罗举起一根手指（连他都看出了问题）
  A.cicero22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCi = OPT(AT, s, 'cicero', t0 + 1.8), tMa = OPT(AT, s, 'master', tCi + 1.4), tNc = OPT(AT, s, 'notchr', tMa + 2.4), tMu = OPT(AT, s, 'mud', tNc + 2), tTr = OPT(AT, s, 'trad', tMu + 1.6), tSa = OPT(AT, s, 'saw', tTr + 2);
    ground(svg, 40, 960, GY, { a: .3 });
    const mud = mk('ellipse', { cx: 680, cy: GY + 4, rx: 200, ry: 20, fill: MUDC, opacity: 0 }, svg);
    const au = person(svg, { x: 90, y: GY, h: 150, op: 0, hair: true, beard: true }); au.face(tl, 0, 'neutral', .01);
    const pd = podiumG(svg, 530, 630, GY - 40, GY), ci = person(svg, { x: 580, y: GY - 40, h: 150, op: 0, hair: true, dress: true, f: -1 }); ci.face(tl, 0, 'neutral', .01);
    const tch = [720, 810].map((x, i) => { const p = person(svg, { x, y: GY, h: 144 - i * 6, op: 0, hair: true, beard: i === 0, dress: true, f: -1 }); p.face(tl, 0, 'neutral', .01); return p; });
    const kids = [260, 330, 400].map((x, i) => { const k = person(svg, { x, y: GY, h: 84, op: 0, kind: 'child', hair: i !== 1, dress: i === 1 }); k.face(tl, 0, 'neutral', .01); const sr = held(mk('g', { opacity: 0 }, k.root)); gsap.set(scrollG(sr, 0, -6, 30, 20), { opacity: 1 }); k.hold(sr, 1, 0, 0); return { k, sr }; });
    const qt = mk('g', { opacity: 0 }, svg); text(qt, 300, 150, '‘　’', { s: 64, c: GOLD }); qt._o = '300 130';
    const lC = L(svg, 580, 70, '西塞罗', GOLD, 24), lM = L(svg, 330, 210, '人人都要学的大师', LIGHT, 20), lN = L(svg, 580, 102, '他也不是基督徒', SOFT, 18);
    const lU = L(svg, 690, 412, '出于同一泥沼', SAND, 20), lT = L(svg, 690, 412, '都是从同一个传统里出来的人', SAND, 20), ex = bang(svg, 640, 196, GOLD, 40);
    au.show(tl, tE - .3); au.breathe(tl, tE, tSa + 8); on(tl, pd, tE - .2, .5); ci.show(tl, tE - .1); ci.breathe(tl, tE, tSa + 8);
    // 单引号的这句话，不是奥古斯丁说的，是西塞罗说的
    popIn(tl, qt, t0 + .2, .5); au.pose(tl, t0 + .4, 'point', .4); tl.to(qt, { x: 250, y: -20, duration: 1.2, ease: 'power2.inOut' }, tCi - .4); SHOW(tl, lC, tCi + .2); tl.to(qt, { opacity: 0, duration: .4 }, tCi + 1.2);
    // 西塞罗，是当时学校里人人都要学的大师
    au.pose(tl, tMa - .2, 'stand', .4); kids.forEach(({ k, sr }, i) => { k.show(tl, tMa + i * .12); k.breathe(tl, tMa, tSa + 8); on(tl, sr, tMa + .3 + i * .12, .3); });
    SHOW(tl, lM, tMa + .3); ci.pose(tl, tMa + .4, 'open', .5); ci.talk(tl, tMa + .6, 1.4, 'talk', 'neutral');
    // 他也不是基督徒
    SHOW(tl, lN, tNc);
    // 他跟那些老师“出于同一泥沼”：都是从同一个传统里出来的人
    tch.forEach((p, i) => { p.show(tl, tMu - .3 + i * .1); p.breathe(tl, tMu, tSa + 8); }); on(tl, mud, tMu, .8); SHOW(tl, lU, tMu + .3); tl.to(lU, { opacity: 0, duration: .3 }, tTr - .2); SHOW(tl, lT, tTr);
    // 连西塞罗都看出了问题
    ci.pose(tl, tSa, 'pointUp', .4); ci.face(tl, tSa + .1, 'wow'); popIn(tl, ex, tSa + .3, .4);
  };

  // ── 把人身上的东西搬到神身上：左下一个人，身旁冒出“嫉妒”“发怒”“好色”三张暗色的牌子；右上一块牌匾“荷马笔下的神”（只有字），
  //    三张牌子都飞上去贴在牌匾上；西塞罗站出来：他宁愿反过来——一道金色的虚线从牌匾流向人
  A.move22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tJe = OPT(AT, s, 'jealous', t0 + 1.4), tAn = OPT(AT, s, 'anger', tJe + .8), tLu = OPT(AT, s, 'lust', tAn + .8), tMv = OPT(AT, s, 'move', tLu + .8), tCi = OPT(AT, s, 'cicero', tMv + 1.6), tWi = OPT(AT, s, 'wish', tCi + 1);
    ground(svg, 40, 960, GY, { a: .3 });
    const man = person(svg, { x: 200, y: GY, h: 150, op: 0, hair: true }); man.face(tl, 0, 'neutral', .01);
    const pl = mk('g', { opacity: 0 }, svg), plR = mk('rect', { x: 560, y: 56, width: 280, height: 108, rx: 8, fill: 'rgba(40,34,48,.7)', stroke: PLUM, 'stroke-width': 2.4 }, pl); text(pl, 700, 94, '荷马笔下的神', { s: 24, c: '#e0c8e0' });
    const tags = ['嫉妒', '发怒', '好色'].map((t, i) => { const g = tagG(svg, 340, 150 + i * 52, t, BADL); g._o = `340 ${150 + i * 52}`; return g; });
    const ci = person(svg, { x: 830, y: GY, h: 146, op: 0, hair: true, dress: true, f: -1 }); ci.face(tl, 0, 'neutral', .01);
    const dash = P(svg, 'M640,176 Q420,206 240,236', { c: GOLD, w: 2.6, dash: '8 7', op: 0 }), lC = L(svg, 830, 210, '西塞罗', LIGHT, 20), lW = L(svg, 470, 312, '宁愿把神身上的东西，搬到我们身上来', GOLD, 18);
    man.show(tl, tE - .3); man.breathe(tl, tE, tWi + 8); on(tl, pl, tE - .2, .6);
    // 荷马把人身上的那些东西：嫉妒、发怒、好色
    [tJe, tAn, tLu].forEach((t, i) => popIn(tl, tags[i], t, .4)); man.face(tl, tJe, 'frown'); man.face(tl, tAn, 'angry'); man.face(tl, tLu, 'grin');
    // 都搬到了神身上
    tags.forEach((g, i) => tl.to(g, { x: 620 + i * 80 - 340, y: 136 - (150 + i * 52), scale: .6, svgOrigin: g._o, duration: 1.1, ease: 'power2.inOut' }, tMv + i * .15));
    tl.to(plR, { attr: { fill: 'rgba(80,36,48,.8)' }, duration: .6 }, tMv + 1.1); man.face(tl, tMv + .6, 'neutral');
    // 西塞罗说：我倒宁愿荷马把神身上的东西，搬到我们身上来
    ci.show(tl, tCi - .2); ci.breathe(tl, tCi, tWi + 8); SHOW(tl, lC, tCi); ci.pose(tl, tCi + .4, 'point', .4);
    on(tl, dash, tWi, .5); tl.fromTo(dash, { strokeDashoffset: 0 }, { strokeDashoffset: -60, duration: 1.2, ease: 'none', repeat: 5, immediateRender: false }, tWi); SHOW(tl, lW, tWi + .3); man.face(tl, tWi + .8, 'look');
  };

  // ── 庄重的老师：一位留胡子的老先生站在讲台后，手里拿着书卷给孩子们念“西塞罗的文章”（教了一辈子）；
  //    书卷里冒出一声“呐喊”，老先生把头扭开、两手捂住耳朵（不肯认真地听）
  A.deaf22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tTe = OPT(AT, s, 'teach', t0 + 1.4), tLi = OPT(AT, s, 'life', tTe + 1.6), tDe = OPT(AT, s, 'deaf', tLi + 1.2);
    ground(svg, 40, 960, GY, { a: .3 });
    const tch = person(svg, { x: 300, y: GY, h: 160, op: 0, hair: true, beard: true }); tch.face(tl, 0, 'frown', .01); const pd = podiumG(svg, 330, 410, GY - 80, GY);
    const sr = held(mk('g', { opacity: 0 }, tch.root)); gsap.set(scrollG(sr, 0, -10, 56, 36), { opacity: 1 }); tch.hold(sr, 1, 0, 0);
    const kids = [570, 660, 750, 840].map((x, i) => { const k = person(svg, { x, y: GY, h: 84 + (i % 2) * 6, op: 0, kind: 'child', hair: i !== 2, dress: i === 2, f: -1 }); k.face(tl, 0, 'neutral', .01); return k; });
    const lT = L(svg, 300, 64, '样子很庄重的老师', SOFT, 20), tg = tagG(svg, 520, 150, '西塞罗的文章', LIGHT), yl = tagG(svg, 520, 200, '一辈子', SOFT);
    const sh = bubble(svg, 560, 120, 190, 76, 390, 250, { c: GOLD, kind: 'shout', t: '呐喊', s: 26 }), lD = L(svg, 640, 410, '却不肯认真地听', BADL, 22);
    tch.show(tl, tE - .3); tch.breathe(tl, tE, tDe + 8); on(tl, pd, tE - .3, .5); kids.forEach((k, i) => { k.show(tl, tE - .2 + i * .08); k.breathe(tl, tE, tDe + 8); });
    // 那些样子很庄重的老师
    SHOW(tl, lT, t0 + .2); tch.to(tl, t0 + .2, .5, { head: -10 });
    // 教西塞罗的文章
    on(tl, sr, tTe - .2, .3); tch.pose(tl, tTe - .2, { a1: 70, e1: 70 }, .4); popIn(tl, tg, tTe + .2, .4); tch.talk(tl, tTe + .3, Math.max(1, tDe - tTe - .4), 'talk', 'frown');
    // 教了一辈子
    popIn(tl, yl, tLi, .4);
    // 却不肯认真地听西塞罗的这一声呐喊
    tl.to([tg, yl], { opacity: 0, duration: .3 }, tDe - .2); POP(tl, sh, tDe); tl.to(sr, { opacity: 0, duration: .3 }, tDe + .2); tch.turn(tl, tDe + .3, -1); tch.pose(tl, tDe + .4, { a1: 150, e1: 130, a2: 150, e2: 130, head: 8 }, .4); tch.face(tl, tDe + .4, 'angry'); SHOW(tl, lD, tDe + .5);
  };

  // ════════ 人造神的老办法 ════════
  // ── 照着自己的样子造一个神：一个人站着；旁边出现一个和他一样的虚线人影（照着自己的样子），慢慢放大到两倍多（只是把他自己放大）
  A.bigger22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tOl = OPT(AT, s, 'old', t0 + 1.2), tSe = OPT(AT, s, 'self', tOl + 1.6), tBg = OPT(AT, s, 'big', tSe + 1.8);
    ground(svg, 60, 940, GY, { a: .3 });
    const me = person(svg, { x: 300, y: GY, h: 140, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const gh = ghost(svg, 620, GY, 140, { hair: true }), lO = L(svg, 230, 70, '人造神的老办法', GOLD, 24), lS = L(svg, 300, 410, '照着自己的样子', LIGHT, 20), lB = L(svg, 660, 410, '只是把他自己放大', BADL, 20);
    me.show(tl, tE - .3); me.breathe(tl, tE, tBg + 8); me.pose(tl, t0 + .2, 'open', .5);
    // 这就是人造神的老办法
    SHOW(tl, lO, tOl);
    // 照着自己的样子造一个神
    gh.pose(tl, tSe, 'open', .01); gh.show(tl, tSe, .8); gh.breathe(tl, tSe, tBg + 8); SHOW(tl, lS, tSe + .3);
    // 只是把他自己放大
    gh.to(tl, tBg, 1.6, { sc: 2.3 }); SHOW(tl, lB, tBg + .4); me.pose(tl, tBg + .6, 'up', .5); gh.pose(tl, tBg + .6, 'up', .5); me.face(tl, tBg + .8, 'happy');
  };

  // ── 一位希腊哲学家（两千五百多年前）：如果牛和马也有手、也会画画——一匹马站在画架前，画布上画出来的“神”是一匹马的样子；
  //    一头牛站在另一个画架前，画出来的“神”是一头牛的样子（画布上只是动物的线条）
  A.xeno22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tGr = OPT(AT, s, 'greek', t0 + .8), tHa = OPT(AT, s, 'hands', tGr + 2.4), tHo = OPT(AT, s, 'horse', tHa + 2.4), tOx = OPT(AT, s, 'ox', tHo + 2.2);
    ground(svg, 40, 960, GY, { a: .3 });
    const ph = person(svg, { x: 100, y: GY, h: 150, op: 0, hair: true, beard: true, dress: true }); ph.face(tl, 0, 'neutral', .01);
    const yr = tagG(svg, 150, 76, '两千五百多年前', SOFT), lG = L(svg, 150, 128, '希腊的一位哲学家', LIGHT, 20);
    const ho = beastG(svg, 320, GY, 1.3, 'horse'), ox = beastG(svg, 650, GY, 1.3, 'ox', '#c9a27a'), e1 = easelG(svg, 470, GY), e2 = easelG(svg, 800, GY);
    const d1 = beastG(svg, e1.cx - 4, e1.cy + 34, .5, 'horse', GOLD), d2 = beastG(svg, e2.cx - 6, e2.cy + 34, .5, 'ox', GOLD);
    const br = [P(svg, 'M372,292 L418,236', { c: WOOD, w: 3, op: 0 }), P(svg, 'M702,292 L748,236', { c: WOOD, w: 3, op: 0 })];
    const lH = L(svg, 420, 410, '马画出来的神，一定像马', GOLD, 20), lO = L(svg, 760, 410, '牛画出来的神，一定像牛', GOLD, 20);
    ph.show(tl, tE - .3); ph.breathe(tl, tE, tOx + 8);
    // 两千五百多年前，希腊的一位哲学家说过
    popIn(tl, yr, t0 + .1, .4); SHOW(tl, lG, tGr); ph.pose(tl, tGr + .3, 'open', .5); ph.talk(tl, tGr + .4, 1.6, 'talk', 'neutral');
    // 如果牛和马也有手，也会画画
    on(tl, [ho, ox], tHa - .2, .6); on(tl, [e1.g, e2.g], tHa + .4, .5); on(tl, br, tHa + .9, .3);
    br.forEach((b, i) => tl.to(b, { rotation: 8, svgOrigin: i ? '702 292' : '372 292', duration: .3, yoyo: true, repeat: 5, ease: 'sine.inOut' }, (i ? tOx : tHo) - .4));
    // 那么马画出来的神，一定像马
    on(tl, d1, tHo, .9); SHOW(tl, lH, tHo + .3);
    // 牛画出来的神，一定像牛
    on(tl, d2, tOx, .9); SHOW(tl, lO, tOx + .3); ph.nod(tl, tOx + 1, 2);
  };

  // ── 寺庙：一个翘角屋顶下挂着三块牌匾——“财神爷”（铜钱）、“月老”（红线）、“送子娘娘”（襁褓）——只有字和小记号；
  //    一个人带着心愿（想发财、想结婚、想要孩子）走到每块牌匾下拜；最后他胸口一颗空心的心（心里缺什么），三条虚线从这颗心连到三块牌匾
  A.temple22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tRi = OPT(AT, s, 'rich', t0 + 1.6), tG1 = OPT(AT, s, 'god1', tRi + .8), tMa = OPT(AT, s, 'marry', tG1 + 1.2), tCh = OPT(AT, s, 'child', tMa + 1.8), tG3 = OPT(AT, s, 'god3', tCh + 1), tLa = OPT(AT, s, 'lack', tG3 + 1.8), tMk = OPT(AT, s, 'make', tLa + 1.4);
    ground(svg, 40, 960, GY, { a: .3 });
    const rf = roofG(svg, 300, 960, 64, GY), XS = [440, 630, 820], tP = [tG1, tMa + .9, tG3];
    const pls = ['财神爷', '月老', '送子娘娘'].map((t, i) => plaqueG(svg, XS[i], 150, t));
    const ic = [G0(svg, XS[0], 206), G0(svg, XS[1], 206), G0(svg, XS[2], 206)];
    mk('circle', { cx: XS[0], cy: 206, r: 14, fill: rgba(GOLD, .35), stroke: '#f3d38c', 'stroke-width': 2 }, ic[0]); mk('rect', { x: XS[0] - 5, y: 201, width: 10, height: 10, fill: 'rgba(14,13,16,.9)', stroke: '#f3d38c', 'stroke-width': 1.4 }, ic[0]);
    P(ic[1], `M${XS[1] - 34},210 q17,-18 34,0 t34,0`, { c: '#e06060', w: 2.6 }); [-34, 34].forEach(dx => mk('circle', { cx: XS[1] + dx, cy: 210, r: 4, fill: '#e06060' }, ic[1]));
    mk('ellipse', { cx: XS[2] + 4, cy: 210, rx: 20, ry: 10, fill: 'rgba(240,200,200,.25)', stroke: '#f0c0c0', 'stroke-width': 1.8 }, ic[2]); mk('circle', { cx: XS[2] - 18, cy: 206, r: 7, fill: 'rgba(14,13,16,.9)', stroke: '#f0c0c0', 'stroke-width': 1.8 }, ic[2]);
    const me = person(svg, { x: 170, y: GY, h: 140, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const wishes = ['想发财', '想结婚', '想要孩子'].map((t, i) => tagG(svg, [80, 300, 490][i], 262, t, LIGHT));
    const hk = heartG(svg, 780, GY - 96, 20, { c: HEARTC, fill: 'rgba(14,13,16,.85)' }); hk.firstChild.setAttribute('stroke-dasharray', '6 4'); hk.firstChild.setAttribute('stroke-width', '2.6');
    const lines = XS.map(x => P(svg, `M780,${GY - 100} L${x},176`, { c: SOFT, w: 1.8, dash: '6 6', op: 0 }));
    const lL = L(svg, 170, 250, '人心里缺什么', LIGHT, 20), lM = L(svg, 170, 282, '就会造一位管这方面事的神', GOLD, 18);
    on(tl, rf, tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tMk + 8);
    // 想发财，就拜财神爷；想结婚，就拜月老；想要孩子，就去求送子娘娘
    [tRi, tMa, tCh].forEach((t, i) => { on(tl, wishes[i], t, .3); tl.to(wishes[i], { opacity: 0, duration: .3 }, tP[i] + 1.4); });
    tP.forEach((t, i) => { popIn(tl, pls[i], t, .45); popIn(tl, ic[i], t + .3, .4); me.walk(tl, t + .1, XS[i] - 40, .9); me.pose(tl, t + 1.1, 'bow', .4); me.pose(tl, t + 1.7, 'pray', .4); });
    // 人心里缺什么，就会造一位管这方面事的神
    me.pose(tl, tLa - .2, 'stand', .4); me.turn(tl, tLa, -1); on(tl, hk, tLa + .2, .5); SHOW(tl, lL, tLa + .2); me.face(tl, tLa + .3, 'worry');
    lines.forEach((l, i) => on(tl, l, tMk + i * .25, .4)); SHOW(tl, lM, tMk + .2);
  };

  // ── 偶像工厂：左边加尔文（历史上的人）；中间一颗大大的心是一座工厂（上面一根烟囱冒烟、窗户亮着）；右边一条传送带，一个个小偶像不停地从心里运出来
  A.factory22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, BY = GY - 60, tE = tEnter(AT, s), root = svg.ownerSVGElement || svg;
    const t0 = AT(s.at), tFa = OPT(AT, s, 'factory', t0 + 1.6), tNv = OPT(AT, s, 'never', tFa + 2.4), tZ = tNv + 10;
    ground(svg, 40, 960, GY, { a: .3 });
    const cv = person(svg, { x: 100, y: GY, h: 150, op: 0, hair: true, beard: true }); cv.face(tl, 0, 'neutral', .01); const lC = L(svg, 100, 200, '加尔文', LIGHT, 20);
    const belt = mk('g', { opacity: 0 }, svg); P(belt, `M430,${BY} L990,${BY} M430,${BY + 16} L990,${BY + 16} M480,${BY + 16} L480,${GY} M940,${BY + 16} L940,${GY}`, { c: STONE, w: 2.4 });
    for (let i = 0; i < 12; i++) mk('circle', { cx: 450 + i * 46, cy: BY + 8, r: 5, fill: 'none', stroke: STONE, 'stroke-width': 1.6 }, belt);
    const id = 'fc24_' + (root._uid || 0), cp = mk('clipPath', { id }, root.querySelector('defs')); mk('rect', { x: 380, y: 0, width: 600, height: 420 }, cp);
    const items = mk('g', { opacity: 0, 'clip-path': `url(#${id})` }, svg), it = mk('g', {}, items); for (let i = 0; i < 9; i++) gsap.set(idolG(it, 420 + i * 80, BY, 1.1, '#d8c8a8'), { opacity: 1 });
    const hf = mk('g', { opacity: 0 }, svg); hf._o = '380 250';
    P(hf, 'M414,196 L414,126 L440,126 L440,214', { c: STONE, w: 2.6, fill: 'rgba(60,56,60,.9)' }); mk('path', { d: HEART(380, 250, 84), fill: 'rgba(58,40,50,.95)', stroke: HEARTC, 'stroke-width': 3 }, hf);
    [[350, 236], [392, 236], [371, 272]].forEach(([x, y]) => mk('rect', { x: x - 9, y: y - 9, width: 18, height: 18, rx: 2, fill: 'rgba(255,214,140,.75)', stroke: '#ffd88a', 'stroke-width': 1.4 }, hf));
    const smoke = [0, 1, 2].map(i => mk('circle', { cx: 427, cy: 118, r: 9 + i * 3, fill: 'rgba(190,190,200,.35)', opacity: 0 }, svg));
    const lF = L(svg, 640, 70, '人的心，是一座创造偶像的工厂', GOLD, 24), lN = L(svg, 700, 116, '从来不会停工', LIGHT, 20);
    cv.show(tl, tE - .3); cv.breathe(tl, tE, tZ); SHOW(tl, lC, t0 + .1); on(tl, [belt, hf], tE - .2, .6);
    // 人的心，是一座创造偶像的工厂
    SHOW(tl, lF, tFa); on(tl, items, tFa + .2, .4); cv.pose(tl, tFa, 'point', .4);
    { const n = Math.max(2, Math.round((tZ - tFa) / 1.3)); tl.fromTo(it, { x: 0 }, { x: 80, duration: 1.3, ease: 'none', repeat: n - 1, immediateRender: false }, tFa + .4); }
    smoke.forEach((c, i) => { const n = Math.max(2, Math.round((tZ - tFa) / 2.1)); tl.fromTo(c, { opacity: .7, y: 0, x: 0, scale: .6, svgOrigin: '427 118' }, { opacity: 0, y: -70, x: 24, scale: 1.4, svgOrigin: '427 118', duration: 2.1, ease: 'sine.out', repeat: n - 1, immediateRender: false }, tFa + .3 + i * .7); });
    // 从来不会停工
    SHOW(tl, lN, tNv); cv.pose(tl, tNv + .6, 'stand', .4); cv.nod(tl, tNv + .8, 2);
  };

  // ── 自己喜欢的神：一个人对着一块牌子（“自己喜欢的神”，只有字）说“只要我开心”；牌子一个接一个地回“好！”，一个“不”字被划掉（从来不说不）；
  //    最后牌子淡去，原地升起一个放大的虚线人影——就是他自己的样子
  A.mygod22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tLk = OPT(AT, s, 'like', t0 + .8), tHp = OPT(AT, s, 'happy', tLk + 1.8), tNv = OPT(AT, s, 'never', tHp + 1), tSf = OPT(AT, s, 'self', tNv + 4);
    ground(svg, 40, 960, GY, { a: .3 });
    const me = person(svg, { x: 260, y: GY, h: 150, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const sgn = mk('g', { opacity: 0 }, svg); P(sgn, `M640,${GY} L640,${GY - 110}`, { c: WOOD, w: 4 }); mk('rect', { x: 530, y: GY - 194, width: 220, height: 84, rx: 8, fill: 'rgba(40,34,48,.75)', stroke: PLUM, 'stroke-width': 2.4 }, sgn); text(sgn, 640, GY - 144, '自己喜欢的神', { s: 22, c: '#e0c8e0' });
    const bH = bubble(svg, 340, 110, 200, 52, 292, 216, { c: LIGHT, t: '只要我开心', s: 20 });
    const oks = [[810, 96], [880, 160], [810, 224]].map(([x, y]) => bubble(svg, x, y, 96, 46, 752, GY - 184, { c: GREEN, t: '好！', s: 20 }));
    const no = mk('g', { opacity: 0 }, svg); text(no, 890, 316, '不', { s: 42, c: REDC }); P(no, 'M860,308 L920,284', { c: REDC, w: 4 }); no._o = '890 300';
    const gh = ghost(svg, 640, GY, 150, { hair: true }), lS = L(svg, 640, 410, '放大了的自己', GOLD, 22);
    me.show(tl, tE - .3); me.breathe(tl, tE, tSf + 8);
    // 今天的人，也会造一个自己喜欢的神
    on(tl, sgn, tLk, .6); me.pose(tl, tLk + .3, 'point', .4); me.face(tl, tLk + .3, 'smile');
    // 一个只要我开心
    POP(tl, bH, tHp); me.talk(tl, tHp, 1.2, 'talk', 'happy');
    // 从来不说“不”的神
    UNPOP(tl, bH, tNv + .2); oks.forEach((b, i) => POP(tl, b, tNv + i * .5)); popIn(tl, no, tNv + 1.6, .4); me.face(tl, tNv + .6, 'laugh');
    // 这样的神，说到底，也只是一个放大了的自己
    tl.to([sgn, no, ...oks], { opacity: 0, duration: .6 }, tSf - .8); gh.show(tl, tSf - .2, .8); gh.to(tl, tSf, 1.4, { sc: 2 }); SHOW(tl, lS, tSf + .3); me.face(tl, tSf + .4, 'neutral');
  };

  // ════════ 西塞罗的心愿真的成了 · 道成肉身 ════════
  // ── 上面两卷书“荷马”“诗人”打叉；天上一团光（神自己做的）；光慢慢降到地上，落在一群人中间（道成了肉身，住在我们中间：只画成光）；
  //    四周闪着小光点（恩典和真理）；人们围过来，身上一个个亮起来（重新造回神的形像）
  A.incarn22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCa = OPT(AT, s, 'came', t0 + 2.6), tNo = OPT(AT, s, 'not', tCa + 1.4), tGo = OPT(AT, s, 'god', tNo + 2.4), tWo = OPT(AT, s, 'word', tGo + 1.6), tDw = OPT(AT, s, 'dwell', tWo + 1.4), tSo = OPT(AT, s, 'son', tDw + 3), tIm = OPT(AT, s, 'image', tSo + 2.4);
    ground(svg, 40, 960, GY, { a: .3 });
    const FX = [360, 430, 610, 680], auras = FX.map(x => glow(svg, x, GY - 80, 64, { a: .55 }));
    const ppl = [250, 330, 700, 780].map((x, i) => { const p = person(svg, { x, y: GY, h: 130 + (i % 2) * 10, op: 0, hair: i % 2 === 0, dress: i % 2 === 1, f: i < 2 ? 1 : -1 }); p.face(tl, 0, 'neutral', .01); return p; });
    const sc = ['荷马', '诗人'].map((t, i) => { const x = [220, 380][i], g = G0(svg, x, 130); gsap.set(scrollG(g, x, 130, 100, 60), { opacity: 1 }); mk('rect', { x: x - 30, y: 117, width: 60, height: 28, rx: 4, fill: 'rgba(14,13,16,.88)' }, g); text(g, x, 138, t, { s: 20, c: LIGHT }); return g; });
    const xs = [220, 380].map(x => at_(X(svg, x + 66, 140, 30), x + 66, 130)), lt = LT(svg, 700, 90, 44, 14);
    const lWi = L(svg, 300, 56, '西塞罗的心愿', LIGHT, 22), lCa = L(svg, 300, 56, '后来真的成了', GOLD, 22), lG = L(svg, 700, 176, '是神自己做的', GOLD, 24), lW = L(svg, 520, 410, '道成了肉身，住在我们中间', GOLD, 22), lI = L(svg, 520, 410, '重新造回神的形像', GOLD, 22);
    ppl.forEach((p, i) => { p.show(tl, tE - .3 + i * .08); p.breathe(tl, tE, tIm + 8); });
    // 西塞罗的心愿，把神的种种移在我们身上，后来真的成了
    SHOW(tl, lWi, t0 + .2); tl.to(lWi, { opacity: 0, duration: .3 }, tCa - .2); SHOW(tl, lCa, tCa);
    // 只是，不是荷马做的，也不是哪一个诗人做的
    sc.forEach((g, i) => { popIn(tl, g, tNo + i * .9, .45); popIn(tl, xs[i], tNo + .5 + i * .9, .35); });
    // 是神自己做的
    on(tl, lt, tGo - .2, .8); SHOW(tl, lG, tGo + .2); tl.to([...sc, ...xs, lCa], { opacity: 0, duration: .6 }, tGo + 1);
    // 道成了肉身，住在我们中间：光降到人中间（只画成光）
    tl.to(lG, { opacity: 0, duration: .4 }, tWo - .2); tl.to(lt, { x: -180, y: GY - 180, duration: 1.8, ease: 'power2.inOut' }, tWo); SHOW(tl, lW, tWo + .4);
    ppl.forEach((p, i) => p.face(tl, tWo + 1.4 + i * .1, 'wow'));
    // 充充满满地有恩典，有真理
    [[430, 250], [610, 240], [520, 196]].forEach(([x, y], i) => sparkle(tl, svg, x, y, tDw + .8 + i * .45, { r: 22 }));
    // 神的儿子成为人：人们围过来
    ppl.forEach((p, i) => { p.walk(tl, tSo + i * .1, FX[i], 1.2); p.face(tl, tSo + 1.3, 'content'); });
    // 为的是把我们重新造回神起初造人时的样子，就是神的形像
    tl.to(lW, { opacity: 0, duration: .4 }, tIm - .3); SHOW(tl, lI, tIm + .2); auras.forEach((a, i) => on(tl, a, tIm + i * .3, .8)); ppl.forEach((p, i) => p.pose(tl, tIm + .4 + i * .2, 'open', .5));
  };

  // ── 越来越像祂：右边一团光，一个人站在光下，身后暗暗的一团影子（败坏）慢慢散去，身上的光一层层加亮（渐渐更新）；
  //    左边：一个人和他放大的虚线人影（人造的神，越来越像人）
  A.likeus22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tEs = OPT(AT, s, 'escape', t0 + 1), tSh = OPT(AT, s, 'share', tEs + 3), tRe = OPT(AT, s, 'renew', tSh + 1.6), tMa = OPT(AT, s, 'man', tRe + 3.6), tGo = OPT(AT, s, 'god', tMa + 2);
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = LT(svg, 760, 70, 36, 12), au = glow(svg, 740, GY - 80, 96, { a: .75 }), dirt = mk('ellipse', { cx: 740, cy: GY - 76, rx: 66, ry: 96, fill: 'rgba(30,26,34,.8)', opacity: 0 }, svg);
    const me = person(svg, { x: 740, y: GY, h: 140, op: 0, hair: true, f: -1 }); me.face(tl, 0, 'sad', .01);
    const man = person(svg, { x: 180, y: GY, h: 110, op: 0, hair: true }); man.face(tl, 0, 'neutral', .01); const gh = ghost(svg, 320, GY, 110, { hair: true });
    const lM = L(svg, 260, 56, '人造的神，越来越像人', SOFT, 22), lG = L(svg, 700, 410, '真正的神，却要让人越来越像祂', GOLD, 22);
    on(tl, lt, tE - .4, .8); on(tl, dirt, tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tGo + 8); me.to(tl, t0, .5, { head: 12 });
    // 叫我们既脱离世上从情欲来的败坏
    tl.to(dirt, { opacity: 0, duration: 1.6 }, tEs + .4); me.face(tl, tEs + 1, 'neutral'); me.to(tl, tEs + 1, .5, { head: -8 });
    // 就得与神的性情有分
    tl.to(au, { opacity: .35, duration: .8 }, tSh);
    // 这新人在知识上渐渐更新，正如造他主的形像
    tl.to(au, { opacity: .65, duration: .8 }, tRe + .4); tl.to(au, { opacity: 1, duration: .8 }, tRe + 1.8); me.face(tl, tRe + .6, 'content'); me.pose(tl, tRe + 1.8, 'up', .6);
    // 人造的神，越来越像人
    man.show(tl, tMa - .3); man.breathe(tl, tMa, tGo + 8); gh.show(tl, tMa, .6); gh.breathe(tl, tMa, tGo + 8); gh.to(tl, tMa + .3, 1.2, { sc: 1.7 }); SHOW(tl, lM, tMa + .2);
    // 真正的神，却要让人越来越像祂
    SHOW(tl, lG, tGo + .2); sparkle(tl, svg, 740, GY - 170, tGo + .5, { r: 34 });
  };

  // ════════ 第八句 · 使罪恶不成为罪恶 ════════
  // ── 荷马的书：一本打开的书，书页上是坏事的小记号（雷、碎了的心、一枚钱）；“罪恶”两个字被划掉（使罪恶不成为罪恶）；
  //    一个人从桌上拿了别人的钱，头上一个红色的“！”（心里不安）；他回头看看那本书，“！”没了，抬头挺胸（学天上的神）；
  //    他身边一块“罪”的牌子，换成一块金色的“好听的名字”
  A.proud22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tHo = OPT(AT, s, 'homer', t0 + 1.8), tBd = OPT(AT, s, 'bad', tHo + 1), tNs = OPT(AT, s, 'notsin', tBd + 2.4), tUn = OPT(AT, s, 'uneasy', tNs + 1.6), tLe = OPT(AT, s, 'learn', tUn + 3.4), tNm = OPT(AT, s, 'name', tLe + 1.6);
    ground(svg, 380, 960, GY, { a: .3 });
    const bk = G0(svg, 220, 180); gsap.set(openBookG(bk, 220, 180, 2.4), { opacity: 1 }); const lH = L(svg, 220, 92, '荷马', LIGHT, 22);
    const bolt = boltP(svg, 190, 146, .9, BOLTC, 3), bh = brokenHeart(svg, 250, 168, 12), cn = coinG(svg, 252, 204, 9);
    const sin = mk('g', { opacity: 0 }, svg); text(sin, 220, 300, '罪恶', { s: 34, c: REDC }); const sl = P(svg, 'M176,290 L264,290', { c: REDC, w: 4, op: 0 }), lN = L(svg, 220, 346, '使罪恶不成为罪恶', BADL, 20);
    const dk = desk(svg, 760, 880, GY - 70, GY, { op: 0 }), pile = [0, 1, 2].map(i => coinG(svg, 800 + i * 20, GY - 80, 9));
    const me = person(svg, { x: 640, y: GY, h: 150, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const ch = held(mk('g', { opacity: 0 }, me.root)); mk('circle', { cx: 0, cy: -4, r: 8, fill: rgba(GOLD, .45), stroke: '#f3d38c', 'stroke-width': 1.8 }, ch); me.hold(ch, 1, 0, 0);
    const ex = bang(svg, 640, 200, REDC, 44), lU = L(svg, 640, 410, '本来心里就会不安', LIGHT, 20), bL = bubble(svg, 470, 120, 220, 50, 600, 212, { c: GOLD, t: '学天上的神', s: 20, kind: 'think' });
    const tS = tagG(svg, 790, 140, '罪', BADL), tN = tagG(svg, 790, 140, '好听的名字', GOLD), lM = L(svg, 640, 410, '罪换了一个好听的名字', GOLD, 22);
    on(tl, bk, tE - .4, .6); SHOW(tl, lH, tHo); on(tl, dk, tE - .3, .5); on(tl, pile, tE - .2, .4); me.show(tl, tE - .3); me.breathe(tl, tE, tNm + 8);
    // 他是把神写成了什么坏事都做的人
    on(tl, bolt, tBd, .3); on(tl, bh.h, tBd + .4, .3); on(tl, bh.crack, tBd + .6, .3); popIn(tl, cn, tBd + .8, .3);
    // 结果是什么？使罪恶不成为罪恶
    on(tl, sin, tNs - .1, .4); on(tl, sl, tNs + .6, .3); SHOW(tl, lN, tNs + .4);
    // 一个人做了坏事，本来心里就会不安
    me.walk(tl, tUn - .9, 720, .8); me.pose(tl, tUn - .1, 'reach', .3); tl.to(pile[2], { opacity: 0, duration: .2 }, tUn + .2); on(tl, ch, tUn + .2, .2); me.pose(tl, tUn + .4, 'stand', .4);
    popIn(tl, ex, tUn + .6, .35); tl.to(ex, { scale: 1.3, svgOrigin: ex._o, duration: .3, yoyo: true, repeat: 3 }, tUn + 1); me.face(tl, tUn + .6, 'worry'); SHOW(tl, lU, tUn + .4);
    // 可是现在，他不觉得自己在学坏人，反而觉得自己是在学天上的神
    me.turn(tl, tLe - 1.6, -1); me.face(tl, tLe - 1.4, 'look'); tl.to(ex, { opacity: 0, duration: .5 }, tLe - .4); POP(tl, bL, tLe); me.to(tl, tLe + .4, .5, { head: -16, lean: -6 }); me.face(tl, tLe + .4, 'grin');
    // 这就好像罪换了一个好听的名字
    tl.to(lU, { opacity: 0, duration: .3 }, tNm - .3); UNPOP(tl, bL, tNm - .2); on(tl, tS, tNm, .3); tl.to(tS, { opacity: 0, duration: .3 }, tNm + .9); popIn(tl, tN, tNm + 1, .45); sparkle(tl, svg, 790, 140, tNm + 1.2, { r: 30 }); SHOW(tl, lM, tNm + .3);
  };

  // ── 换标签：一排六个瓶子，里面装的都是一样的暗色的东西；每个瓶子先贴上原来的名字（红色），再被一张漂亮的金色标签盖住；
  //    瓶子里的东西一点都没变；最后一个人抬头挺胸地走过（理直气壮）
  A.rename22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 404, tE = tEnter(AT, s);
    const t0 = AT(s.at), T = []; let prev = t0 - 1.1; ['g1', 'n1', 'g2', 'n2', 'g3', 'n3', 'g4', 'n4', 'g5', 'n5', 'g6', 'n6'].forEach(k => { prev = OPT(AT, s, k, prev + 1.1); T.push(prev); });
    const tSw = OPT(AT, s, 'swap', prev + 1.4), tBo = OPT(AT, s, 'bold', tSw + 1);
    const OLD = ['贪心', '放纵', '报复', '拿回扣', '背后说人坏话', '婚外情'], NEW = ['上进', '浪漫', '讨个公道', '行规', '我只是实话实说', '遇见了真爱'], XS = [100, 260, 420, 580, 740, 900];
    const bots = XS.map(x => bottleG(svg, x, 104, 270)), olds = XS.map((x, i) => plate(svg, x, 214, OLD[i], 'old')), news = XS.map((x, i) => plate(svg, x, 214, NEW[i], 'new'));
    const lS = L(svg, 500, 50, '名字一换，人做起来就理直气壮了', GOLD, 22), me = person(svg, { x: -40, y: GY, h: 96, op: 0, hair: true }); me.face(tl, 0, 'grin', .01);
    bots.forEach((b, i) => on(tl, b, tE - .4 + i * .08, .5));
    for (let i = 0; i < 6; i++) { popIn(tl, olds[i], T[2 * i], .4); tl.fromTo(news[i], { opacity: 0, y: -36 }, { opacity: 1, y: 0, duration: .45, ease: 'back.out(1.6)', immediateRender: false }, T[2 * i + 1]); sparkle(tl, svg, XS[i] + 44, 196, T[2 * i + 1] + .3, { r: 18 }); }
    // 名字一换，人做起来就理直气壮了
    SHOW(tl, lS, tSw); me.to(tl, tBo - .5, .01, { lean: -8, head: -14 }); me.show(tl, tBo - .4); me.breathe(tl, tBo, tBo + 8); me.walk(tl, tBo, 520, 3.2);
  };

  // ── 以赛亚书：一卷书“以赛亚书”；红字“祸哉！”；三对字牌（恶／善、暗／光、苦／甜）一对对出来，出来就上下对调（称恶为善……）
  A.isaiah22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tWo = OPT(AT, s, 'woe', t0 + .8), tGd = OPT(AT, s, 'good', tWo + 1), tLt = OPT(AT, s, 'light', tGd + 2.2), tSw = OPT(AT, s, 'sweet', tLt + 2.4);
    const bk = G0(svg, 120, 72); gsap.set(scrollG(bk, 120, 72, 160, 60), { opacity: 1 }); mk('rect', { x: 70, y: 58, width: 100, height: 30, rx: 4, fill: 'rgba(14,13,16,.88)' }, bk); text(bk, 120, 80, '以赛亚书', { s: 21, c: LIGHT });
    const lW = L(svg, 500, 64, '祸哉！', REDC, 32), XS = [230, 500, 770], TS = [tGd, tLt, tSw];
    const cards = [['恶', '善'], ['暗', '光'], ['苦', '甜']].map(([a, b], i) => [card(svg, XS[i], 170, a, 'dark'), card(svg, XS[i], 300, b, 'bright')]);
    const arr = XS.map(x => P(svg, `M${x + 74},150 q22,85 0,170 m-8,-12 l8,12 l10,-10 M${x - 74},320 q-22,-85 0,-170 m-10,10 l10,-10 l8,12`, { c: SOFT, w: 2, op: 0 }));
    on(tl, bk, tE - .4, .5); SHOW(tl, lW, tWo);
    // 称恶为善，称善为恶；以暗为光，以光为暗；以苦为甜，以甜为苦
    cards.forEach(([a, b], i) => { const t = TS[i]; popIn(tl, a, t, .4); popIn(tl, b, t + .15, .4); on(tl, arr[i], t + .5, .3);
      tl.to(a, { keyframes: [{ x: -46, y: 65, duration: .45 }, { x: 0, y: 130, duration: .45 }], ease: 'sine.inOut' }, t + .7); tl.to(b, { keyframes: [{ x: 46, y: -65, duration: .45 }, { x: 0, y: -130, duration: .45 }], ease: 'sine.inOut' }, t + .7);
      tl.to(arr[i], { opacity: 0, duration: .4 }, t + 1.8); });
  };

  // ── 人会变得像他所敬拜的：右边台座上一个偶像（一个没有脸的小石像）；一个人跪在它前面拜；
  //    后来他也站成和偶像一样的姿势，变得灰灰的、僵住了，脚下也出现一个台座（造他的要和他一样）；偶像旁冒出“好色”“发怒”，他身旁也冒出一样的牌子
  A.become22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tBe = OPT(AT, s, 'become', t0 + 1.6), tPs = OPT(AT, s, 'psalm', tBe + 2.4), tSa = OPT(AT, s, 'same', tPs + 1.4), tTr = OPT(AT, s, 'trust', tSa + 1.8), tAn = OPT(AT, s, 'angry', tTr + 2);
    ground(svg, 40, 960, GY, { a: .3 });
    const idl = idolG(svg, 680, GY, 3.2, '#c8c0b0'), ped = mk('rect', { x: 352, y: GY - 22, width: 96, height: 22, rx: 2, fill: 'rgba(170,160,140,.3)', stroke: '#c8c0b0', 'stroke-width': 1.8, opacity: 0 }, svg);
    const me = person(svg, { x: 400, y: GY, h: 150, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01);
    const lB = L(svg, 500, 56, '人会变得像他所敬拜的', GOLD, 24), lS = L(svg, 540, 410, '造他的要和他一样', LIGHT, 20);
    const tI = ['好色', '发怒'].map((t, i) => tagG(svg, 830, 180 + i * 50, t, BADL)), tM = ['好色', '发怒'].map((t, i) => tagG(svg, 220, 180 + i * 50, t, BADL));
    on(tl, idl, tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tSa + .2);
    // 还有一件更深的事：人会变得像他所敬拜的
    me.pose(tl, t0 + .3, 'kneelPray', .6); SHOW(tl, lB, tBe);
    // 诗篇里讲到偶像，说：造他的要和他一样
    me.pose(tl, tSa - .4, 'stand', .5); me.to(tl, tSa + .2, .5, { jump: 22 }); on(tl, ped, tSa + .2, .4); me.pose(tl, tSa + .3, { a1: 140, e1: 0, a2: -140, e2: 0 }, .6); me.face(tl, tSa + .3, 'blank'); me.fade(tl, tSa + .6, .5, 1); SHOW(tl, lS, tSa + .2);
    // 凡靠他的也要如此
    tl.to(idl, { scale: 1.06, svgOrigin: idl._o, duration: .5, yoyo: true, repeat: 1 }, tTr);
    // 拜一个好色、发怒的神，人就会越来越好色，越来越发怒
    tI.forEach((g, i) => popIn(tl, g, tAn + i * .4, .4)); tM.forEach((g, i) => popIn(tl, g, tAn + 1.2 + i * .4, .4)); me.face(tl, tAn + 1.6, 'angry');
  };

  // ── 把钱当作神：一个人对着台座上的一枚大铜钱鞠躬；慢慢地，他抬头看四周——树、房子、车子头上都冒出价钱牌（¥？）；
  //    最后东西都淡去，一个孩子和一位老人走过来，他们头上也冒出价钱牌
  A.money22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tMo = OPT(AT, s, 'money', t0 + .8), tSl = OPT(AT, s, 'slowly', tMo + 1.6), tAl = OPT(AT, s, 'all', tSl + 1), tPe = OPT(AT, s, 'people', tAl + 2.4);
    ground(svg, 40, 960, GY, { a: .3 });
    const cn = mk('g', { opacity: 0 }, svg); mk('rect', { x: 110, y: GY - 30, width: 110, height: 30, rx: 2, fill: 'rgba(217,201,168,.2)', stroke: SAND, 'stroke-width': 2 }, cn);
    mk('circle', { cx: 165, cy: GY - 92, r: 56, fill: rgba(GOLD, .35), stroke: '#f3d38c', 'stroke-width': 3 }, cn); mk('rect', { x: 151, y: GY - 106, width: 28, height: 28, fill: 'rgba(14,13,16,.9)', stroke: '#f3d38c', 'stroke-width': 2 }, cn);
    const me = person(svg, { x: 330, y: GY, h: 150, op: 0, hair: true, f: -1 }); me.face(tl, 0, 'neutral', .01);
    const tre = treeG(svg, 560, GY, 150), hs = house(svg, 710, GY, 110, 80, { rh: 40, op: 0 }).g, cr = carI(svg, 860, GY - 20, 1.2); gsap.set(tre.fruits, { opacity: 0 });
    const kid = person(svg, { x: 600, y: GY, h: 84, op: 0, kind: 'child', hair: true, f: -1 }), old = person(svg, { x: 780, y: GY, h: 140, op: 0, hair: true, beard: true, f: -1 }); [kid, old].forEach(p => p.face(tl, 0, 'neutral', .01));
    const pt = [[560, 190], [710, 250], [860, 300]].map(([x, y]) => priceG(svg, x, y, '¥？')), pp = [[600, 250], [780, 196]].map(([x, y]) => priceG(svg, x, y, '¥？'));
    const lA = L(svg, 560, 60, '看什么都只看值多少钱', BADL, 22), lP = L(svg, 560, 60, '连看人，也只看这个人值多少钱', BADL, 22);
    on(tl, cn, tE - .4, .6); me.show(tl, tE - .3); me.breathe(tl, tE, tPe + 8); on(tl, [tre.g, hs, cr], tE - .2, .6);
    // 一个把钱当作神的人
    me.pose(tl, tMo, 'bow', .5); me.pose(tl, tMo + .9, 'pray', .4);
    // 慢慢地，看什么都只看值多少钱
    me.pose(tl, tSl, 'stand', .5); me.turn(tl, tSl + .5, 1); me.face(tl, tSl + .6, 'look'); SHOW(tl, lA, tAl); pt.forEach((g, i) => popIn(tl, g, tAl + .3 + i * .35, .4)); me.face(tl, tAl + 1.2, 'grin');
    // 连看人，也只看这个人值多少钱
    tl.to([tre.g, hs, cr, ...pt, lA], { opacity: 0, duration: .5 }, tPe - .5); SHOW(tl, lP, tPe); [kid, old].forEach((p, i) => { p.show(tl, tPe + i * .2); p.breathe(tl, tPe, tPe + 8); p.face(tl, tPe + .3, 'smile'); });
    pp.forEach((g, i) => popIn(tl, g, tPe + 1 + i * .4, .4)); kid.face(tl, tPe + 1.8, 'sad'); old.face(tl, tPe + 2, 'sad'); me.face(tl, tPe + 1, 'blank');
  };

  // ── 镜子里的荣光：左上一团光（主的荣光，只画成光）；中间一面镜子，镜子里映着光；右边一个人敞着脸看着镜子，
  //    镜子把光照到他身上，他身上的光一层一层加亮（荣上加荣）
  A.mirror22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tCo = OPT(AT, s, 'cor', t0 + .8), tMi = OPT(AT, s, 'mirror', tCo + 3.4), tCh = OPT(AT, s, 'change', tMi + 1.6), tGl = OPT(AT, s, 'glory', tCh + 1.2), tLo = OPT(AT, s, 'look', tGl + 3.4), tGr = OPT(AT, s, 'grow', tLo + 1.4);
    ground(svg, 40, 960, GY, { a: .3 });
    const lt = LT(svg, 160, 110, 44, 14), mr = mirrorG(svg, 470, GY, 130, 210), ref = glow(mr.inner, 470, mr.cy - 10, 70, { a: .9 });
    const au = glow(svg, 720, GY - 80, 100, { a: .75 }), me = person(svg, { x: 720, y: GY, h: 150, op: 0, hair: true, f: -1 }); me.face(tl, 0, 'neutral', .01);
    const ray = rayP(svg, 196, 124, 420, mr.cy - 30, 4, .45), ray2 = rayP(svg, 520, mr.cy - 10, 690, GY - 110, 4, .45);
    const lG = L(svg, 720, 60, '荣上加荣', GOLD, 24), lL = L(svg, 330, 410, '你常常看着谁，', GOLD, 20), lL2 = L(svg, 600, 410, '就会慢慢变成谁的样子', GOLD, 20);
    on(tl, lt, tE - .4, .8); me.show(tl, tE - .3); me.breathe(tl, tE, tGr + 8);
    // 我们众人既然敞着脸得以看见主的荣光
    on(tl, mr.g, tCo, .6); me.face(tl, tCo + .4, 'look'); me.to(tl, tCo + .4, .5, { head: -6 });
    // 好像从镜子里返照
    on(tl, ray, tMi - .2, .5); on(tl, ref, tMi, .8); on(tl, ray2, tMi + .6, .5);
    // 就变成了主的形状，荣上加荣
    tl.to(au, { opacity: .3, duration: .8 }, tCh); me.face(tl, tCh + .4, 'content'); tl.to(au, { opacity: .6, duration: .8 }, tGl); tl.to(au, { opacity: 1, duration: .8 }, tGl + 1.2); SHOW(tl, lG, tGl + .2);
    // 你常常看着谁，你就会慢慢变成谁的样子
    SHOW(tl, lL, tLo + .2); SHOW(tl, lL2, tGr + .1); me.pose(tl, tGr, 'open', .6); sparkle(tl, svg, 720, GY - 170, tGr + .4, { r: 30 });
  };

  // ════════ 收尾 ════════
  // ── 三格：①河里逆着游的人，最后胸口一颗被光点亮的心（习俗像洪流；要靠神更新我们的心）；
  //    ②一个人和他放大的虚线人影、一块“借口”牌（照着自己的样子造神、找借口），他抬头挺胸（换上好听的名字，理直气壮）；
  //    ③一个人对着光，身上慢慢亮起来，旁边一个空的十字架（人会变得像他所敬拜的；神在基督里真的这么做了）
  A.end22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tOn = OPT(AT, s, 'one', t0 + 2.4), tDr = OPT(AT, s, 'drift', tOn + 1.2), tAg = OPT(AT, s, 'against', tDr + 1.4), tKi = OPT(AT, s, 'kid', tAg + 1.6), tTe = OPT(AT, s, 'teeth', tKi + 1), tRn = OPT(AT, s, 'renew', tTe + 1.2),
      tTw = OPT(AT, s, 'two', tRn + 2), tMk = OPT(AT, s, 'make', tTw + 1), tEx = OPT(AT, s, 'excuse', tMk + 1.6), tNm = OPT(AT, s, 'name', tEx + 1.8), tBo = OPT(AT, s, 'bold', tNm + 1.6),
      tWo = OPT(AT, s, 'worship', tBo + 1.6), tCi = OPT(AT, s, 'cicero', tWo + 1.8), tCh = OPT(AT, s, 'christ', tCi + 2.4), tZ = tCh + 8;
    const XS = [170, 500, 830], pans = XS.map(x => panelG(svg, x, 200, 300, 330)), PY = 300;
    const T1 = L(svg, 170, 68, '第一句', GOLD, 20), T2 = L(svg, 500, 68, '第二句', GOLD, 20);
    // ① 洪流
    const sea = seaG(svg, 30, 310, 230, 3, RIVER), sw = swimmer(svg, 110, 234, 96), hg = heartG(sw.p.root, 0, -60, 9, { c: '#f3d38c', fill: rgba(GOLD, .55) }), lt1 = LT(svg, 250, 100, 22, 10), r1 = rayP(svg, 244, 110, 196, 170, 3, .45);
    const l11 = L(svg, 170, 312, '习俗像洪流', LIGHT, 18), l12 = L(svg, 170, 340, '要靠神更新我们的心', GOLD, 18);
    // ② 造神、借口、好听的名字
    const me2 = person(svg, { x: 430, y: PY - 20, h: 96, op: 0, hair: true }); me2.face(tl, 0, 'neutral', .01); const gh = ghost(svg, 540, PY - 20, 96, { hair: true }), tg = tagG(svg, 430, 130, '借口', BADL);
    const l21 = L(svg, 500, 312, '照着自己的样子造神', LIGHT, 18), l22 = L(svg, 500, 340, '罪换上了一个好听的名字', GOLD, 18);
    // ③ 变得像他所敬拜的
    const lt3 = LT(svg, 900, 96, 26, 10), au3 = glow(svg, 780, PY - 70, 70, { a: .7 }), me3 = person(svg, { x: 780, y: PY - 20, h: 100, op: 0, hair: true }); me3.face(tl, 0, 'neutral', .01); const cr3 = crossG(svg, 900, PY - 20, 100);
    const l31 = L(svg, 830, 312, '人会变得像他所敬拜的', LIGHT, 18), l32 = L(svg, 830, 340, '把神的种种移在我们身上', SOFT, 17), l33 = L(svg, 830, 340, '神在基督里真的这么做了', GOLD, 18);
    pans.forEach((p, i) => on(tl, p, tE - .4 + i * .1, .5)); on(tl, sea.g, tE - .2, .5); bob(tl, sea.ws, tE, tZ, 5); sw.p.show(tl, tE - .1); sw.p.breathe(tl, tE, tZ); sw.p.pose(tl, tE, { a1: 60, e1: 30, a2: 50, e2: 30, lean: 10 }, .3);
    me2.show(tl, tE); me2.breathe(tl, tE, tZ); me3.show(tl, tE + .1); me3.breathe(tl, tE, tZ);
    // 第一句：习俗像洪流，顺着漂的时候感觉不到，想逆着游才知道它有多大
    SHOW(tl, T1, tOn); SHOW(tl, l11, tOn + .3); sw.p.to(tl, tDr, Math.max(1, tAg - tDr - .2), { x: 220 }, 'none'); sw.p.face(tl, tDr + .2, 'content');
    sw.p.turn(tl, tAg, -1); sw.p.face(tl, tAg + .2, 'worry'); { const n = Math.max(3, Math.round((tRn - tAg) / .6)); for (let i = 0; i < n; i++) { const t = tAg + .3 + i * .6; sw.p.pose(tl, t, { a1: 150, e1: 20, a2: 30, e2: 40, lean: -14 }, .3); sw.p.pose(tl, t + .3, { a1: 30, e1: 40, a2: 150, e2: 20, lean: -14 }, .3); } sw.p.to(tl, tAg + .3, n * .6, { x: 250 }, 'none'); }
    // 孩子挡不住，靠咬牙也挡不住
    sw.p.face(tl, tTe, 'angry'); sw.p.sweat(tl, tTe + .2, 1.6);
    // 要靠神更新我们的心
    on(tl, lt1, tRn - .2, .6); on(tl, r1, tRn + .2, .4); on(tl, hg, tRn + .5, .5); sw.p.face(tl, tRn + .8, 'content'); SHOW(tl, l12, tRn + .3);
    // 第二句：人照着自己的样子造神
    SHOW(tl, T2, tTw); gh.show(tl, tMk, .6); gh.to(tl, tMk + .2, 1.2, { sc: 1.7 }); SHOW(tl, l21, tMk + .2);
    // 再拿神的样子给自己的罪找借口
    popIn(tl, tg, tEx, .4); me2.face(tl, tEx + .2, 'grin');
    // 罪一旦换上了一个好听的名字，人就会理直气壮地去做
    SHOW(tl, l22, tNm + .2); me2.to(tl, tBo, .5, { lean: -8, head: -14 }); me2.walk(tl, tBo + .3, 470, 1.2);
    // 人会变得像他所敬拜的
    SHOW(tl, l31, tWo + .2); on(tl, lt3, tWo, .6); me3.turn(tl, tWo + .2, 1); me3.face(tl, tWo + .4, 'look');
    // 西塞罗盼望把神的种种移在我们身上
    SHOW(tl, l32, tCi + .2);
    // 神在基督里真的这么做了
    tl.to(l32, { opacity: 0, duration: .3 }, tCh - .2); SHOW(tl, l33, tCh); on(tl, cr3, tCh + .2, .6); on(tl, au3, tCh + .6, .9); me3.face(tl, tCh + .8, 'content'); me3.pose(tl, tCh + 1, 'open', .5);
  };

  // ── 留一个问题：一个人坐在椅子上想事情；他想的那颗心旁边一个红色的“！”（心里不安）；旁边冒出“大家都这样”的牌子和一群人影，
  //    “！”慢慢没了（就安心了）；最后一个大问号
  A.ask22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), GY = 380, tE = tEnter(AT, s);
    const t0 = AT(s.at), tUn = OPT(AT, s, 'uneasy', t0 + 2.4), tAl = OPT(AT, s, 'all', tUn + 2.4), tCa = OPT(AT, s, 'calm', tAl + 1.6);
    ground(svg, 60, 940, GY, { a: .3 });
    const me = person(svg, { x: 300, y: GY, h: 150, op: 0, hair: true }); me.face(tl, 0, 'neutral', .01); const ch = chair(svg, me, 300, GY, 1, { op: 0 }); svg.appendChild(me.outer); me.pose(tl, 0, 'sit', .01);
    const th = bubble(svg, 430, 150, 150, 100, 330, 236, { c: SOFT, kind: 'think' }), hk = heartG(svg, 410, 152, 22, { c: HEARTC, fill: 'rgba(224,160,160,.45)' }), ex = bang(svg, 466, 168, REDC, 40);
    const sg = signG(svg, 760, 130, '大家都这样', SOFT, 22), cw = crowdG(svg, 620, 920, 330, 6), qm = at_(QM(svg, 590, 300, 90, GOLD), 590, 270);
    on(tl, ch, tE - .4, .5); me.show(tl, tE - .3); me.breathe(tl, tE, tCa + 8); me.pose(tl, t0 + .2, 'sit', .5, { a2: 100, e2: 140, head: 10 });
    // 有哪一件事，是我做的时候心里不安
    POP(tl, th, tUn - .2); on(tl, hk, tUn + .2, .4); popIn(tl, ex, tUn + .5, .35); tl.to(ex, { scale: 1.25, svgOrigin: ex._o, duration: .3, yoyo: true, repeat: 5 }, tUn + .9); me.face(tl, tUn + .3, 'worry');
    // 可是一想到“大家都这样”
    popIn(tl, sg, tAl, .45); on(tl, cw, tAl + .4, .6);
    // 就安心了？
    tl.to(ex, { opacity: 0, duration: .6 }, tCa); tl.to(hk.firstChild, { attr: { fill: 'rgba(200,190,180,.25)', stroke: '#c8c0b0' }, duration: .8 }, tCa); me.face(tl, tCa + .2, 'content'); popIn(tl, qm, tCa + .8, .5);
  };

  // ── 下一次（第十六章的后一半）：三格——①爸爸把钱交给学校，孩子被推进一条暗红的河（地狱的河流）；
  //    ②一个年轻人看着墙上的一幅画（画里只有一道雷和金色的雨点，不画神像），头上冒出“借口”；③一只精致的金杯（精致的文字），里面盛着暗红的酒（迷人的酒）
  A.next22 = function ({ tl, el, AT, s }) {
    const { svg } = base(el, 420), tE = tEnter(AT, s);
    const t0 = AT(s.at), tFe = OPT(AT, s, 'fee', t0 + 2.4), tRv = OPT(AT, s, 'river', tFe + 1.4), tYo = OPT(AT, s, 'young', tRv + 2), tPi = OPT(AT, s, 'picture', tYo + 1.4), tEx = OPT(AT, s, 'excuse', tPi + 2), tWd = OPT(AT, s, 'words', tEx + 1.4), tWi = OPT(AT, s, 'wine', tWd + 2), tZ = tWi + 8;
    const XS = [170, 500, 830], pans = XS.map(x => panelG(svg, x, 216, 300, 300)), PY = 300;
    const lN = L(svg, 500, 40, '下一次 · 第十六章的后一半', GOLD, 22);
    // ① 交学费，丢进地狱的河流
    const sc = schoolG(svg, 95, PY - 10, 90, 70), rv = seaG(svg, 30, 310, PY + 26, 2, '#b06060'), rvF = mk('rect', { x: 30, y: PY + 22, width: 280, height: 38, fill: 'rgba(90,20,20,.45)', opacity: 0 }, svg);
    const da = person(svg, { x: 210, y: PY, h: 100, op: 0, hair: true, f: -1 }), kd = person(svg, { x: 260, y: PY, h: 60, op: 0, kind: 'child', hair: true, f: -1 }); [da, kd].forEach(p => p.face(tl, 0, 'neutral', .01));
    const cs = [0, 1, 2].map(i => coinG(svg, 180 - i * 4, PY - 70 - i * 6, 7)), l1 = L(svg, 170, 352, '地狱的河流', BADL, 18), lF = L(svg, 170, 92, '大人们交了学费', LIGHT, 17);
    // ② 墙上的画
    const fr = mk('g', { opacity: 0 }, svg); mk('rect', { x: 480, y: 96, width: 140, height: 104, rx: 3, fill: 'rgba(30,26,20,.8)', stroke: GOLD, 'stroke-width': 3.4 }, fr);
    gsap.set(boltP(fr, 530, 108, 1.1, BOLTC, 3), { opacity: 1 }); for (let i = 0; i < 9; i++) mk('circle', { cx: 552 + (i % 3) * 18 + (i > 5 ? 6 : 0), cy: 130 + Math.floor(i / 3) * 18, r: 3, fill: '#f3d38c' }, fr);
    const yg = person(svg, { x: 430, y: PY, h: 110, op: 0, hair: true }); yg.face(tl, 0, 'neutral', .01); const tg = tagG(svg, 450, 240, '借口', BADL), l2 = L(svg, 500, 352, '墙上的一幅画', LIGHT, 18);
    // ③ 精致的文字，迷人的酒
    const gb = gobletG(svg, 830, 200, 1.2), l31 = L(svg, 830, 320, '精致的文字', GOLD, 18), l32 = L(svg, 830, 350, '迷人的酒', '#e08090', 20);
    pans.forEach((p, i) => on(tl, p, tE - .4 + i * .1, .5)); SHOW(tl, lN, t0 + .2); on(tl, sc, tE - .2, .5); da.show(tl, tE - .1); da.breathe(tl, tE, tZ); kd.show(tl, tE); kd.breathe(tl, tE, tRv + 1);
    // 大人们交了学费
    SHOW(tl, lF, tFe); cs.forEach((c, i) => { on(tl, c, tFe + .2 + i * .15, .2); tl.to(c, { x: -70 + i * 4, y: 30, duration: .8, ease: 'power1.in' }, tFe + .5 + i * .15); tl.to(c, { opacity: 0, duration: .2 }, tFe + 1.2 + i * .15); }); da.pose(tl, tFe + .2, 'give', .4);
    // 把孩子丢进了这条“地狱的河流”
    on(tl, [rv.g, rvF], tRv - .3, .5); bob(tl, rv.ws, tRv, tZ, 4); da.pose(tl, tRv + .2, 'reach', .3); kd.to(tl, tRv + .3, .6, { y: PY + 36 }, 'power2.in'); kd.fade(tl, tRv + .7, .3, .5); kd.face(tl, tRv + .4, 'cry'); SHOW(tl, l1, tRv + .3);
    // 一个年轻人，看见墙上的一幅优庇特的画
    yg.show(tl, tYo); yg.breathe(tl, tYo, tZ); on(tl, fr, tPi - .2, .5); yg.face(tl, tPi + .2, 'look'); yg.to(tl, tPi + .2, .5, { head: -14 }); SHOW(tl, l2, tPi + .3);
    // 就给自己的坏事找到了借口
    popIn(tl, tg, tEx, .45); yg.face(tl, tEx + .3, 'grin');
    // 有罪的不是那些精致的文字，是装在里面“迷人的酒”
    popIn(tl, gb, tWd, .5); SHOW(tl, l31, tWd + .3); on(tl, gb.wine, tWi, .8); SHOW(tl, l32, tWi + .3); sparkle(tl, svg, 830, 150, tWi + .6, { r: 26, c: '#ffc0c8' });
  };
})();
