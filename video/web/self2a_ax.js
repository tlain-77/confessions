// 本人录制 · 奥古斯丁这个人：自己加的话（旁白卡）、配画、衬底
window.ASIDES = tl => { const D = window.EP2, P = (p, n) => atP(D, p, n);
  const PAINT = {
    birth: '安东尼奥·维瓦里尼《圣奥古斯丁的诞生》 1440—1450', pears: '梵高《葡萄、柠檬、梨和苹果》 1887', dido: '透纳《狄多建造迦太基》 1815',
    cicero: '切萨雷·马卡里《西塞罗斥责喀提林》 1880年代', heretics: '韦尔戈斯工坊《圣奥古斯丁与异端辩论》 15世纪', sea: '艾瓦佐夫斯基《月夜》 1850',
    ninth: '艾瓦佐夫斯基《九级浪》 1850', sermon: '韦尔戈斯工坊《奥古斯丁与莫妮卡听安波罗修讲道》 15世纪', conversion: '菲利普·德·尚帕涅《圣奥古斯丁的归信》 17世纪',
    vesting: '佚名《安波罗修为奥古斯丁披上白衣》 16世纪初', monica: '阿里·谢弗《圣奥古斯丁与圣莫妮卡》 1846', portrait: '菲利普·德·尚帕涅《圣奥古斯丁》 约1645' };

  // 衬底的画：改成逐句换镜头，见 self2a_shots.js
  const CP = k => window.SHOT_CAPS[k], DT = (k, i) => window.FOCUS[k][3][i];
  const al = (src, at, o = {}) => ({ src, at, cap: CP(src), ...o });   // 卡片里说到这句换这幅画

  // 画面上的字等说到了再出现（原来有的跟着整张卡一起出来，比声音早）
  syncText(tl, D, [
    { sel: '.mc1 .mp-s', p: '也就是今天的阿尔及利亚' },
    { txt: '咬了两口', p: '咬了两口' },
    { txt: '揪着不放', p: '他揪着不放的不是梨' },
    { sel: '.mc2 .mp-t', p: '那个城市叫迦太基' },
    { sel: '.mn-lab', p: '黑暗的力量' },
    { sel: '.bi-r', p: '现在劝也没用' },
    { sel: '.bg-col.c1 .bg-st', p: '已经到手' },
    { sel: '.bg-col.c2 .bg-who', p: '我们费这么大的劲' },
    { sel: '.bg-col.c2 .bg-how', p: '背着这么重的野心' },
    { sel: '.bg-col.c2 .bg-st', p: '可我们的还没到' },
    { sel: '.mr-c.b .ob', p: '却成了障碍' },
    { sel: '.mc5 .mp-t', p: '被送回了非洲' },
    { sel: '.meter .mt-a', p: '他是为了听口才去的' },
    { sel: '.meter .mt-n', p: '同行他想听听' },
    { sel: '.meter .mt-b', p: '至于他讲的内容' },
    { sel: '.ev.e3 span', p: '读书祷告' },
    // 第二轮：原来跟着整句话一开头就出来、比说到这几个字早一秒左右的
    { sel: '.mc1 .mp-tag', p: '罗马帝国' },
    { sel: '.fr-col.c1 .fr-r', p: '绝对不会去' },
    { sel: '.yp-t > .split', p: '你自己' },
    { sel: '.mc2 .mp-s', p: '北非最大的城市' },
    { sel: '.ci-bk.b2 .cb-l', p: '他妈信的那本书' },
    { sel: '#s17 .sea-age b', p: '去罗马发展' },
    { sel: '.mc3 .mp-s', p: '去了意大利' },
    { sel: '.bg-col.c1 .bg-how', p: '讨了几个钱' },
    { sel: '.mr-c.a span', p: '年纪太小' },
    { sel: '.hr.h4', p: '她的名字' },
    { sel: '.ev.e4 span', p: '他就这么被抓上去了' },
    { sel: '.ev.e5 span', p: '一直到去世' },
    { sel: '.ev.e6', p: '一直到去世', d: 0.3 },
    { sel: '.mo-ic', p: '莫妮卡为这个儿子' },
    { sel: '.mr-c.b', p: '而那个跟随着' },
  ]);

  makeAsides(tl, D, [
    // 母亲莫妮卡
    { a: P('母亲叫莫妮卡') - 0.3, b: P('这个孩子从小就聪明') - 0.35, k: '母 亲',
      img: { src: 'birth', fit: 'frame', side: 'r', box: [560, 720], pos: '50% 52%', cap: PAINT.birth, kb: [1.5, 0, 1, 1.36, 0, -1] ,
        alts: [al('monica_s', P('是个基督徒')), al('monica_l', P('这位母亲'))] },
      lines: [{ t: '莫妮卡', at: P('母亲叫莫妮卡') + 0.4, cls: 'big gold' }, { t: '一个基督徒', at: P('是个基督徒'), cls: 'kai' }, { t: '这位母亲，后面要反复提到', at: P('这位母亲'), cls: 'sm' }] },
    // 修辞是什么
    { a: P('修辞说白了') - 0.2, b: P('他长大后去当了') - 0.3, k: '修 辞 · R H E T O R I C A', cls: 'rh',
      lines: [{ t: '说白了，就是教人怎么讲话、怎么写文章——', at: P('修辞说白了'), cls: 'kai' }, { t: '说服别人', at: P('说服别人'), cls: 'big gold' }],
      html: `<div class="rh-row"><div class="rh-m"><svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="104" pathLength="1"/></svg><b>演讲</b></div><i>＋</i><div class="rh-m"><svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="104" pathLength="1"/></svg><b>写作</b></div><i>＋</i><div class="rh-m"><svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="104" pathLength="1"/></svg><b>辩论</b></div></div>`,
      foot: { t: '合在一起，就是当年最体面的一门学问', at: P('合在一起') },
      fx: (tl, sec, { IN }) => {
        const ms = sec.querySelectorAll('.rh-m'), ps = sec.querySelectorAll('.rh-row > i'), at = [P('演讲'), P('写作'), P('辩论')];
        tl.set([...ms, ...ps], { opacity: 0 }, 0);
        ms.forEach((m, i) => { tl.fromTo(m, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.6)', immediateRender: false }, at[i] - 0.15);
          tl.fromTo(m.querySelector('circle'), { strokeDashoffset: 1.01 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', immediateRender: false }, at[i] - 0.15); });
        ps.forEach((p, i) => IN(p, at[i + 1] - 0.3, { d: 0.4, y: 0, blur: 4 }));
        tl.to(ms, { boxShadow: '0 0 60px rgba(243,213,148,.45)', duration: 0.8, stagger: 0.12 }, P('合在一起') - 0.2);
      } },
    // ── 例子的火柴人动画（fig2.js）：一张卡一段，说到哪一步画到哪一步
    { a: P('他长大后去当了律师') - 0.2, b: P('第一件事就是他跟一帮朋友') - 0.2, k: '全 家 的 指 望', kAt: P('他长大后去当了律师') + 0.2, anim: 'town2', w: 1560,
      s: { at: '他长大后去当了律师', off: '当官', rise: '出人头地', exam: '标准的小镇做题家', dad: '他爸为了供他读书', coins: '到处凑钱', age: '16岁那年', cut: '钱断了', stop: '他只好停学一年',
           home: '而且在家呆了一年', boy: '一个16岁的男孩聪明', smart: ['聪明', 1], energy: '精力旺盛', idle: '在家又闲了一年', what: '会出什么事', guess: '我想你大概能猜到' } },
    { a: P('第一件事就是他跟一帮朋友') - 0.2, b: P('这个人当了主教之后') - 0.45, k: '半 夜 偷 梨', kAt: P('半夜去偷了邻居家的梨') + 0.4, anim: 'pears2', w: 1560,
      s: { at: '第一件事就是他跟一帮朋友', night: '半夜去偷了邻居家的梨', steal: '就这事儿偷梨', bad: '那个梨也不好吃', said: '他自己说的', better: '他家里有更好的', bite2: '咬了两口', pigs: '剩下的就给喂猪了' } },
    { a: P('这个人当了主教之后') - 0.45, b: P('可是往下读') - 0.2, k: '当 了 主 教 之 后', kAt: P('这个人当了主教之后') + 0.8, anim: 'bishop2', w: 1560,
      s: { at: '这个人当了主教之后', book: '在忏悔录里拿了', half: '大半卷', analyze: '来分析这个梨', reader: '我第一次读到这里', worth: '至于吗', kid: '你小时候没干过这事儿吗', flower: '还能分析出什么花' } },
    { a: P('可是往下读') - 0.2, b: P('他还查出来一条') - 0.2, k: '到 底 图 什 么', kAt: P('到底是图什么') + 0.3, anim: 'why2', w: 1560,
      s: { at: '可是往下读', notpear: '他揪着不放的不是梨', scary: '挺吓人的问题', what: '到底是图什么', hungry: '他不饿', taste: ['梨也不好吃', 1], why: '那他究竟为什么要偷', friends: '为什么要跟他的朋友',
           concl: '他最后的结论是', notallowed: '我图这事儿不让干', breach: '我喜欢的就是犯规本身', breach2: '犯规本身' } },
    { a: P('他还查出来一条') - 0.2, b: P('也许只是因为不许') - 0.2, k: '一 帮 朋 友', kAt: P('是因为那帮朋友在') + 0.5, anim: 'gang2', w: 1560,
      s: { at: '他还查出来一条', alone: '只要是我一个人', never: '我是绝对不会去的', friends: '是因为那帮朋友在', go: '走干一票', shame: '你不去的话就多丢人了', coward: '你不去多怂啊',
           fit: '就是不合群', wry: '读到这里就苦笑', pear: '你也想起你自己是否有个梨', did: '那些你做了', notwant: '其实你并不想做的事' } },
    // 也许只是因为…… / 景区里的“禁止抚摸”
    { a: P('也许只是因为不许') - 0.2, b: P('这个梨我也想到一个') - 0.15, k: '你 自 己 的 梨', cls: 'pear',
      img: { src: 'pears', fit: 'frame', side: 'l', box: [760, 630], pos: '50% 50%', cap: PAINT.pears },
      html: `<div class="pr-g g1"><em>也许只是因为——</em><b>不许</b><b>刺激</b><b>大家都在做</b></div>
             <div class="pr-g g2"><em>景区里写着：</em><div class="pr-sign"><span class="no"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42"/><path d="M20 80 L80 20"/></svg><i>✋</i></span><span>禁止抚摸</span></div><b class="kai">我偏要伸手去摸一摸</b><small>好像摸了，就怎么怎么样了一样</small></div>`,
      fx: (tl, sec, { IN }) => {
        const g1 = sec.querySelector('.g1'), g2 = sec.querySelector('.g2'), w1 = g1.querySelectorAll('b');
        tl.set([g1.querySelector('em'), ...w1, ...g2.children], { opacity: 0 }, 0);
        IN(g1.querySelector('em'), P('也许只是因为不许'), { d: 0.6, y: 10 });
        [P('也许只是因为不许') + 0.8, P('也许只是因为刺激') + 0.8, P('大家都在做') - 0.1].forEach((t, i) => { IN(w1[i], t, { d: 0.6 }); if (i) tl.to(w1[i - 1], { opacity: 0.32, duration: 0.5 }, t); });
        tl.to(g1, { opacity: 0, y: -30, filter: 'blur(8px)', duration: 0.6 }, P('这个梨我也想到一个') - 0.2);
        const [e, sg, b, sm] = g2.children;
        IN(e, P('就是我在景区的时候'), { d: 0.6, y: 10 });
        tl.fromTo(sg, { opacity: 0, scale: 0.85, rotation: -4 }, { opacity: 1, scale: 1, rotation: -2, duration: 0.6, ease: 'back.out(2)', immediateRender: false }, P('禁止抚摸') - 0.2);
        IN(b, P('那么我就要去伸手'), { d: 0.7 }); tl.fromTo(sg, { x: 0 }, { x: 8, duration: 0.07, repeat: 5, yoyo: true, immediateRender: false }, P('伸手去摸一摸'));
        IN(sm, P('好像摸的这些东西'), { d: 0.7, y: 10 });
      } },
    { a: P('这个梨我也想到一个') - 0.15, b: P('到了17岁那年') - 0.4, k: '禁 止 抚 摸', kAt: P('禁止抚摸') + 0.2, anim: 'touch2', w: 1560,
      s: { at: '这个梨我也想到一个', scenic: '就是我在景区的时候', notouch: '禁止抚摸', reach: '那么我就要去伸手去摸一摸', touch: '伸手去摸一摸', asif: '好像摸的这些东西', how: '我就怎么怎么样' } },
    // 迦太基
    { a: P('那个城市叫迦太基') - 0.2, b: P('他后来回忆那段日子') - 0.3, k: '十 七 岁 · 公 元 371 年',
      img: { src: 'dido', fit: 'cover', side: 'l', pos: '60% 50%', cap: PAINT.dido, kb: [1.16, 3, 0, 1.02, -2, 0] ,
        alts: [al('carthage2', P('是小镇青年')), al('station', P('就像我第一次进入北京'))] },
      lines: [{ t: '迦太基', at: P('那个城市叫迦太基') + 0.4, cls: 'big gold' }, { t: '北非最大的城市', at: P('那个城市叫迦太基') + 1.1, cls: 'sm' }, { t: '小镇青年，第一次进大城市', at: P('是小镇青年'), cls: 'kai' }],
      foot: { t: '就像我第一次进北京、第一次进杭州', at: P('就像我第一次进入北京') } },
    { a: P('他很快和一个女人住在了一起') - 0.2, b: P('19岁') - 0.2, k: '一 个 女 人', kAt: P('他很快和一个女人住在了一起') + 0.9, anim: 'woman2', w: 1560,
      s: { at: '他很快和一个女人住在了一起', nowed: '没有结婚', years: '那个女人跟了他十几年', son: '给他生了一个儿子', book: '在整本忏悔录里', noname: '没有她的名字', end: '这段关系的结局也很难看', later: '待会儿你就会看到' } },
    { a: P('19岁') - 0.2, b: P('我也找了三句话') - 0.1, k: '十 九 岁 · 读 西 塞 罗', kAt: P('他读西塞罗的一本书') + 0.5, anim: 'cicero2', w: 1560,
      s: { at: '19岁', read: '他读西塞罗的一本书', open: '突然开窍了', money: '人活着不能只是为了赚钱出名', wis: '要追求智慧', go: '挺好他就去追寻智慧了', bible: '他首先翻了翻圣经',
           mom: '就是他妈信的那本书', shut: '翻了几页就合上了', why: '为什么他嫌文笔不好', cmp: '跟西塞罗一比', tu: '太土了' } },
    // 西塞罗 vs 圣经
    { a: P('我也找了三句话') - 0.1, b: P('当然他后面进了摩尼教') - 0.3, k: '文 笔 对 比', cls: 'cic',
      img: { src: 'cicero', fit: 'cover', side: 'c', pos: '50% 50%', cap: PAINT.cicero, kb: [1.0, 0, 0, 1.1, -2, 0] ,
        alts: [al('cicero', P('这些学问滋养少年'), { f: DT('cicero', 0), z: 1.4 }), al('athens', P('我们人人都想要幸福')), al('bible', P('我们再对比圣经')), al('sierra', P('神说要有光')), al('eternity', P('耶稣哭了')), al('prayer', P('虚心的人有福了')), al('paulathens', P('弟兄们从前我'))] },
      cols: [{ h: '西 塞 罗', cls: 'l', at: P('西塞罗的三句话'), lines: [
        { t: '喀提林，你到底还要滥用我们的耐心到什么时候？……你那脱了缰的狂妄，要放肆到哪一步才算完？', at: P('喀提林') },
        { t: '《反喀提林》', at: P('喀提林') + 0.6, cls: 'src' },
        { t: '这些学问，滋养少年，愉悦老年；顺境时增光，逆境时给人避难和安慰……陪我们过夜，陪我们远行，陪我们下乡。', at: P('这些学问滋养少年') },
        { t: '《为诗人阿尔奇亚辩护》', at: P('这些学问滋养少年') + 0.6, cls: 'src' },
        { t: '我们人人都想要幸福。', at: P('我们人人都想要幸福') },
        { t: '《荷尔顿西乌斯》', at: P('我们人人都想要幸福') + 0.5, cls: 'src' }] },
       { h: '圣 经', cls: 'r', at: P('我们再对比圣经'), lines: [
        { t: '神说：“要有光”，就有了光。', at: P('神说要有光') },
        { t: '耶稣哭了。', at: P('耶稣哭了') },
        { t: '虚心的人有福了！因为天国是他们的。', at: P('虚心的人有福了') },
        { t: '弟兄们，从前我到你们那里去，并没有用高言大智……我说的话、讲的道，不是用智慧委婉的言语，乃是用圣灵和大能的明证。', at: P('弟兄们从前我') },
        { t: '哥林多前书 2:1, 4', at: P('不是用智慧委婉的言语'), cls: 'src' }] }],
      // 画先亮着（压暗层 0.45），开始念西塞罗那三句时慢慢压暗。原来压暗层一开始就是 1，到这时先一下跳回 0.45 再变暗——画面一帧之内突然亮一下
      fx: (tl, sec) => { const sh = sec.querySelector('.ax-shade'); tl.set(sh, { opacity: 0.45 }, 0); tl.to(sh, { opacity: 1, duration: 1.2 }, P('西塞罗的三句话') - 0.6); } },
    { a: P('当然他后面进了摩尼教') - 0.3, b: P('今天倒没有人信什么摩尼教了') - 0.2, k: '摩 尼 教', kAt: P('当然他后面进了摩尼教') + 1.0, anim: 'mani2', w: 1560,
      s: { at: '当然他后面进了摩尼教', nine: '一呆就是9年', draw: '摩尼教吸引他的地方有不少', one: '有一条特别值得说', sin: '它告诉你你犯罪', notyou: '不是你在犯罪', dark: '而是你里面的一股黑暗的力量',
           inno: '你本人是无辜的', comfy: '后来他承认这个说法让他很舒服', wrong: '因为做错了事', noadmit: '不用承认', thing: '是我里面那个东西干的' } },
    { a: P('今天倒没有人信什么摩尼教了') - 0.2, b: P('我还听过鬼灭之刃') - 0.05, k: '换 了 一 个 词', kAt: P('只是换了一个词儿') + 0.3, anim: 'blame2', w: 1560,
      s: { at: '今天倒没有人信什么摩尼教了', daily: '但我们这句话天天都在说', word: '只是换了一个词儿', p1: '不是我的问题', f1: '是我的原生家庭不好', p2: '不是我脾气差', f2: '是我最近压力大',
           p3: '不是我不接近神', f3: '是我最近的状态不太好' } },
    // “是我这双手偷的”：只画一个普通的火柴人
    { a: P('我还听过鬼灭之刃') - 0.05, b: P('那这些年他妈在干什么') - 0.3, k: '是 我 这 双 手 偷 的', kAt: P('是我这双手偷的') + 0.2, anim: 'hands2', w: 1560,
      s: { at: '我还听过鬼灭之刃', stole: '当时他是偷了一个东西', notme: '却说这东西不是我偷的', hands: '是我这双手偷的', absurd: '多荒谬啊' } },
    { a: P('那这些年他妈在干什么') - 0.3, b: P('最后有点招架不住了') - 0.55, k: '哭 · 祷 告', kAt: P('哭祷告') + 0.2, anim: 'monica2', w: 1560,
      s: { at: '那这些年他妈在干什么', cry: '哭祷告', years: '莫妮卡为这个儿子哭了很多年', bish: '他去找过一位主教', ask: '求人家劝劝他的儿子', wise: '那位主教很有见识', noUse: '说现在劝也没用',
           pray: '你就为他祷告就好了', stay: '莫妮卡不走', beg: '继续哭着求主教' } },
    { a: P('奥古斯丁准备去罗马发展') - 0.45, b: P('那天晚上莫妮卡') - 0.2, k: '二 十 九 岁 · 海 边', kAt: P('奥古斯丁准备去罗马发展') - 0.25, anim: 'harbor2', w: 1560,
      s: { at: '奥古斯丁准备去罗马发展', no: '他妈不同意', chase: '一路追到海边', pull: '要么把他拉回去', go: '要么就跟着他一起走', how: '那他怎么办', lie: '他就骗他妈说', friend: '我船上有个朋友',
           chapel: '你先去旁边的小教堂歇一晚', next: '第二天他妈就起来', sailed: '船已经开了', age: '快30岁的人了', fooled: '把亲妈骗了', night: '半夜溜出去的' } },
    // 那天晚上
    { a: P('那天晚上莫妮卡') - 0.2, b: P('很多年以后') - 0.3, k: '那 天 晚 上',
      img: { src: 'sea', fit: 'cover', side: 'l', pos: '55% 60%', cap: PAINT.sea, kb: [1.12, 2, 1, 1.0, -1, -1] ,
        alts: [al('hands', P('哭着求着神')), al('sea', P('神没有答应'), { f: DT('sea', 0), z: 1.35 })] },
      lines: [{ t: '莫妮卡在岸边', at: P('那天晚上莫妮卡') + 0.6, cls: 'kai' }, { t: '哭着求神：别让他走', at: P('哭着求着神'), cls: 'big' }, { t: '神没有答应。', at: P('神没有答应'), cls: 'big gold' }] },
    // 两年之后，横渡地中海
    { a: P('两年之后') - 0.2, b: P('不过说归说') - 0.2, k: '两 年 之 后',
      img: { src: 'ninth', fit: 'cover', side: 'r', pos: '50% 55%', cap: PAINT.ninth, kb: [1.15, -2, 1, 1.02, 2, -1] ,
        alts: [al('g_arrival', P('到了米兰')), al('monica_s', P('每次有人听说中国式母亲'))] },
      lines: [{ t: '莫妮卡自己坐船', at: P('莫妮卡自己坐船'), cls: 'kai' }, { t: '横渡地中海', at: P('横渡地中海'), cls: 'big gold' }, { t: '一直追到米兰', at: P('到了米兰'), cls: 'sm' }],
      foot: { t: '“中国式母亲”？——你是没见过北非的。', at: P('每次有人听说中国式母亲') + 0.4 } },
    // ── 第三批例子的火柴人动画（fig2.js）
    { a: P('到了30岁') - 0.2, b: P('那他自己快乐吗') - 0.2, k: '三 十 岁 · 米 兰', kAt: P('在米兰的修辞学教授') + 0.3, anim: 'prof2', w: 1560,
      s: { at: '到了30岁', pos: '在米兰的修辞学教授', emp: '米兰当时是给皇帝住的地方', off: '这个教职是官方任命的', job: '工作之一就是给重大场合', ode: '写颂词', sp: '做演讲',
        town: '你想想一个北非的小城', cen: '30岁他就在帝国的中心', dad: '他把到处借钱也', day: '一定是想看到这一天的来临' } },
    { a: P('那他自己快乐吗') - 0.2, b: P('这像不像我们的现在') - 0.2, k: '歌 颂 皇 帝 的 演 讲', kAt: P('就是有一天他想去发表') + 1.2, anim: 'speech2', w: 1560,
      s: { at: '那他自己快乐吗', rec: '他自己记了一件事情', go: '就是有一天他想去发表', anx: '他心里很焦虑', flat: '稿子上写的都是吹捧他的话', lie: '里面有很多谎话', clap: '而且台下鼓掌的人也知道' } },
    // 这像不像我们的现在
    { a: P('这像不像我们的现在') - 0.2, b: P('他就这么一路') - 0.3, k: '今 天',
      img: { src: 'pollice', fit: 'cover', side: 'c', pos: '50% 50%', cap: CP('pollice'), kb: [1.0, 0, 0, 1.1, 0, -1],
        alts: [al('rainy', P('我们也说了很多谎话')), al('station', P('而听我们话的人'))] },
      lines: [{ t: '这像不像我们的现在？', at: P('这像不像我们的现在'), cls: 'big' }, { t: '我们也说了很多谎话，', at: P('我们也说了很多谎话'), cls: 'kai' }, { t: '听的人，也知道那是谎话。', at: P('而听我们话的人'), cls: 'kai gold' }] },
    // 米兰街头的乞丐（火柴人动画）
    { a: P('他就这么一路焦虑着') - 0.2, b: P('这更像是我们周一早上的地铁') - 0.1, k: '米 兰 街 头 的 乞 丐', kAt: P('看到一个乞丐') + 0.4, anim: 'beggar2', w: 1560,
      s: { at: '他就这么一路焦虑着', st: '走过米兰的一条街', beg: '看到一个乞丐', coin: '那个乞丐大概是讨了几个钱', drink: '喝了点酒', joke: '正乐呵呵地跟别人开玩笑', sad: '奥古斯丁一下子就难受了',
        fr: '他对他朋友说', eff: '我们费这么大的劲', amb: '背着这么重的野心往上爬', joy: '图的不就是一个快乐吗', got: '人家花几个小钱就已经到手了', not: '可我们的还没到', nev: '可能永远也不会到了',
        hon: '他还补了一句特别诚实', fake1: '乞丐的快乐不是真的', fake2: '可我追求的这个比他的还假', me: '每当我读到这段的时候', yr: '哪怕是1600年前的事' } },
    // 地铁
    { a: P('这更像是我们周一早上的地铁') - 0.1, b: P('差不多同时') - 0.3, k: '一 千 六 百 年 后', cls: 'metro2',
      html: '<div class="mt2"><div class="mt2-car"></div><i></i><i></i><i></i><i></i></div>',
      lines: [{ t: '周一早上的地铁', at: P('周一早上') - 0.1, cls: 'kai' }, { t: '小学 · 初中 · 高中 · 大学 · 工作 · 加班', at: P('是我们上小学'), cls: 'sm' }],
      foot: { t: '我们所图的，不就是快乐吗？', at: P('我们所图的不就是快乐吗') },
      fx: (tl, sec) => {
        const cars = sec.querySelectorAll('.mt2-car'), st = sec.querySelectorAll('.mt2 i'), t0 = P('这更像是我们周一早上的地铁');
        tl.set([...cars, ...st], { opacity: 0 }, 0);
        cars.forEach(c => { const t = t0 + 0.3; tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.6, immediateRender: false }, t); tl.fromTo(c, { x: 1950 }, { x: -2850, duration: 8.5, ease: 'sine.inOut', immediateRender: false }, t); tl.to(c, { opacity: 0, duration: 0.6 }, t + 7.9); });
        st.forEach((s, i) => { const t = t0 + 0.8 + i * 0.5; tl.fromTo(s, { opacity: 0, x: 1900 }, { opacity: 0.55, x: -600, duration: 3.2, ease: 'sine.in', immediateRender: false }, t); tl.to(s, { opacity: 0, duration: 0.5 }, t + 2.7); });
      } },
    // 婚事 / 等不到两年（火柴人动画）
    { a: P('差不多同时他妈到了米兰') - 0.2, b: P('奥古斯丁写到这里') - 0.2, k: '婚 事', kAt: P('开始张罗他的婚事') + 0.6, anim: 'sent2', w: 1560,
      s: { at: '差不多同时他妈到了米兰', mar: '开始张罗他的婚事', up: '要往上走', found: '找到了一户好人家的女儿', young: '就是年纪太小', two: '还要等两年才能过门',
        woman: '而那个跟随着他十几年的女人', obst: '却成了障碍', sent: '送回了非洲', son: '儿子却留下来' } },
    { a: P('然后他下一句说的是什么') - 0.2, b: P('这时候他已经常去听米兰的主教讲道了') - 0.2, k: '等 不 到 两 年', kAt: P('他写道我可等不到两年') + 0.8, anim: 'again2', w: 1560,
      s: { at: '然后他下一句说的是什么', wait: '他写道我可等不到两年', another: '我要再找一个', excuse: '他没有给自己任何借口', wrote: '就这么写了下来' } },
    // 他去听安波罗修讲道
    { a: P('这时候他已经常去听米兰的主教讲道了') - 0.2, b: P('奥古斯丁这小子') - 0.3, k: '米 兰 · 主 教',
      img: { src: 'sermon', fit: 'frame', side: 'r', box: [600, 790], pos: '50% 40%', cap: PAINT.sermon, kb: [1.18, 0, -3, 1.05, 0, 2] ,
        alts: [al('sermon', P('这位主教是安布罗修'), { f: DT('sermon', 0), z: 1.4 }), al('dewitte', P('是当时很有名的讲道人'))] },
      lines: [{ t: '他常去听主教讲道', at: P('这时候他已经常去听米兰的主教讲道了') + 1.6, cls: 'kai' }, { t: '安波罗修', at: P('这位主教是安布罗修') + 0.3, cls: 'big gold' }, { t: '当时最有名的讲道人', at: P('是当时很有名的讲道人'), cls: 'sm' }] },
    // 去听名嘴 / 但不要现在（赖床）/ 老乡串门 / 无花果树下（火柴人动画）
    { a: P('奥古斯丁这小子') - 0.3, b: P('可是他动不了') - 0.2, k: '去 听 名 嘴', kAt: P('同行他想听听') + 0.5, anim: 'ambrose2', w: 1560,
      s: { at: '奥古斯丁这小子', motive: '一开始动机很不纯', eloq: '他是为了听口才去的', peer: '同行他想听听', level: '这个名嘴到底是什么水平', content: '至于他讲的内容倒无所谓',
        listen: '结果口才听着听着', inside: '内容也听进去了', barrier: '慢慢的他理智上的障碍', demol: '一个个拆除掉', true: '他承认基督教是真的' } },
    { a: P('可是他动不了') - 0.2, b: P('31岁那年') - 0.2, k: '但 不 要 现 在', kAt: P('但不要现在') + 0.2, anim: 'bed2', w: 1560,
      s: { at: '可是他动不了', notnow: '但不要现在', state: '他形容那种状态', bed: '就像早上赖床', know: '你知道该起了', agree: '你也完全同意应该起', soon: '马上马上再等一会儿',
        notsoon: '可这个马上一点都不马上', drag: '这个一会儿又拖的', long: '特别特别长', knowall: '道理我们都懂', cant: '但是就是做不到', c4: '公元四世纪的版本', aug: '就是奥古斯丁写的' } },
    { a: P('31岁那年') - 0.2, b: P('他到了院子里') - 0.2, k: '三 十 一 岁 · 串 门', kAt: P('有个非洲的老乡来串门') + 0.6, anim: 'visit2', w: 1560,
      s: { at: '31岁那年', visit: '有个非洲的老乡来串门', egypt: '聊起埃及', antony: '有一个修士叫安东尼', offic: '他又聊起自己认识的两位宫廷的官员', read: '读了安东尼的传记',
        quit: '就当场把官辞了', follow: '跟随基督去了', left: '客人都走了之后', broke: '奥古斯丁有点绷不住了', shout: '他冲着他的朋友大喊', what: '我们这是怎么了',
        unl: '那些没读过书的人起来把天国夺走了', learned: '而我们这些有学问的', mud: '还在泥潭里打滚' } },
    { a: P('他到了院子里') - 0.2, b: P('拿着读吧') - 0.5, k: '无 花 果 树 下', kAt: P('再到了一棵无花果树下哭') + 0.8, anim: 'garden2', w: 1560,
      s: { at: '他到了院子里', tree: '再到了一棵无花果树下哭', howlong: '还要多久', tmr: '明天吗', again: '怎么又是明天', now: '为什么不能是现在呢', note: '你注意他这回开始问',
        nownot: '为什么不是现在了', just: '就在这个时候', voice: '隔壁有个小孩子的声音', sing: '像唱歌一样' } },
    // 拿着，读吧
    { a: P('拿着读吧') - 0.5, b: P('罗马书') - 0.4, k: '隔 壁 孩 子 的 声 音',
      img: { src: 'conversion', fit: 'cover', side: 'r', pos: '35% 40%', cap: PAINT.conversion, kb: [1.14, 2, 0, 1.02, -1, 0] ,
        alts: [al('conversion', P('儿童游戏'), { f: DT('conversion', 0), z: 1.4 }), al('tolle', P('他又站起来'))] },
      lines: [{ t: '“拿着，读吧！', at: P('拿着读吧'), cls: 'big gold' }, { t: '拿着，读吧！”', at: P('拿着读吧', 1), cls: 'big' }, { t: '哪个儿童游戏里，都没有这句词', at: P('儿童游戏') - 0.1, cls: 'sm', dim: P('他又站起来') }, { t: '他回去拿起保罗书信，翻开——', at: P('他又站起来'), cls: 'kai' }] },
    // 一道光（火柴人动画）
    { a: P('我不想再往下读了') - 0.3, b: P('后来的事我就说快一点') - 0.2, k: '一 道 光', kAt: P('好像有一道光') + 0.3, anim: 'read2', w: 1560,
      s: { at: '我不想再往下读了', noneed: '我也不需要了', beam: '好像有一道光', heart: '安稳的照在他的心里', hes: '把所有的犹豫都', blown: '吹散了', aft: '注意这个下午', ch1: '你会发现开头那句话' } },
    // 受洗
    { a: P('他辞去了教职') - 0.2, b: P('然后他准备回非洲') - 0.2, k: '387 年 · 复 活 节', kAt: P('复活节') - 0.25,
      img: { src: 'vesting', fit: 'frame', side: 'l', box: [820, 486], pos: '50% 50%', cap: PAINT.vesting ,
        alts: [al('g_baptism', P('安布罗修给他施洗')), al('vesting', P('那年他32岁'), { f: DT('vesting', 0), z: 1.4 })] },
      lines: [{ t: '辞去教职', at: P('他辞去了教职'), cls: 'sm' }, { t: '安波罗修为他施洗', at: P('安布罗修给他施洗'), cls: 'gold' }, { t: '那年，他三十二岁', at: P('那年他32岁'), cls: 'kai' }] },
    // 罗马的港口 / 希波（火柴人动画）
    { a: P('然后他准备回非洲') - 0.2, b: P('回到非洲他打算找个安静的地方') - 0.2, k: '罗 马 的 港 口', kAt: P('走到罗马的港口') + 0.5, anim: 'ostia2', w: 1560,
      s: { at: '然后他准备回非洲', port: '走到罗马的港口', wait: '等船到的时候', sick: '他的母亲莫妮卡病倒了', died: '去世的时候对儿子说', noth: '我在这个世界上已经没有什么可留恋的了',
        live: '我以前想多活几年', one: '我只盼望一件事', see: '就是死前能看到你信主', more: '神所给我的比我求的还要多' } },
    { a: P('回到非洲他打算找个安静的地方') - 0.2, b: P('一直到去世') - 0.2, k: '希 波', kAt: P('后来他去了一趟希波') + 0.5, anim: 'hippo2', w: 1560,
      s: { at: '回到非洲他打算找个安静的地方', read: '跟几位朋友一起读书', pray: '祷告写东西', avoid: '他甚至故意不去那些缺主教的城市', fame: '因为那些年头有点名气的信徒',
        grab: '真的会被当场按住', hippo: '后来他去了一趟希波', safe: '他想希波有主教很安全', but: '但是没想到那天', old: '老主教在台上说', need: '我们教会需要一位牧师',
        turn: '全场的人都回过头来', saw: '看到了奥古斯丁', up: '他就这么被抓上去了', ord: '当场按立', cry: '他哭了', comf: '旁边还有人安慰他', sad: '别难过啊',
        lower: '牧师比主教要低一级', soon: '你早晚是能当主教的', smallpos: '人家还以为他是嫌职位小', years: '几年之后', bish: '他成了希波的主教' } },
  ]); };
