// 本人录制 · 第二十讲（卷一第十四章）：逐句换背景。c001 … 是 self22_data.js 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self22.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画。
// 讲荷马、味吉尔只用学堂、雅典学院、透纳《狄多建造迦太基》这类画，史诗里的神明不配画；讲浪子不用画着父亲的《浪子回头》。
window.SHOT_PLAN = `
c001:g_school c002:sunbeams c003:bible c004:study c005:dawn c006:letter c007:athens c008:philosopher c009:g_carthage c010:melencolia
c011:g_school c012:games c013:cassatt c014:schoolmistress c015:moses c016:sunbeams c017:study c018:athens c019:g_school c020:letter
c021:dido c022:philosopher c023:sea c025:g_school c026:g_carthage c027:athens c028:melencolia c029:vanitas c031:brioche c032:cafe
c033:study c034:bible c035:grace c036:eternity c037:bible c038:g_school c041:melencolia c042:snowstorm c043:games c044:cassatt
c045:cradle c046:games c047:dehooch c048:breakfast c049:mother c050:schoolmistress c051:letter c052:cassatt c053:sunbeams c054:anslo
c056:prayer c057:angelus c058:portrait c059:monica_s c060:monica_l c061:bible c062:avenue c063:harvest c064:schoolmistress c065:butterfly
c066:athens c067:geographer c068:sunbeams c069:dawn c070:sunrise c071:moses c072:study c073:paulprison c074:fools c075:dido
c076:snowstorm c077:doctor c078:beggar c079:monk c080:tavern c081:wanderer c082:easter c083:harvest c084:balticcross c085:calvin
c086:balticcross c087:moses c088:sunbeams c089:dawn c090:sunrise c091:study c092:games c093:avenue c094:balticcross c095:philosopher
c096:dawn c097:hands c098:prayer c099:study c100:sunrise
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
