// 本人录制 · 第十九讲（卷一第十三章下）：逐句换背景。c001 … 是 self21_data.js 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self21.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画。
// 讲“特洛伊城的大火”用透纳《上下议院大火》，只取火光；《埃涅依斯》里的神明、鬼魂都不配画。
window.SHOT_PLAN = `
c001:g_school c002:schoolmistress c003:dido c004:vanitas c005:study c006:sunbeams
c007:bible c008:dawn c010:wanderer c011:g_school c012:pollice c013:money c014:philosopher
c015:letter c016:study c017:melencolia c018:fools c019:burning
c020:cicero c021:schoolmistress c022:vanitas c023:bible
c024:sunrise c027:snowstorm c029:v_child c030:dawn c031:melencolia c032:sunbeams c033:awaken c034:narcissus c035:bible c036:study
c037:wanderer c038:letter c039:g_hippo c040:luther c041:bible c042:prayer c043:grace c044:tolle
c045:g_school c047:athens c049:fools c050:money c051:vanitas c052:sunbeams c053:sunrise
c054:philosopher c055:cicero c056:monk c057:luther_monk c058:sea c059:beggar c060:avenue
c061:carthage2 c063:dido c066:burning c067:eternity
c068:letter c069:schoolmistress c071:study c072:sunbeams c073:philosopher
c074:melencolia c076:oldman c077:athens c078:gleaners
c079:fools c080:vanitas c081:letter c082:calf c083:narcissus c084:starry c085:money
c086:calvin c087:athens c088:sunbeams
c089:burning c090:ninth c091:games c093:icarus c094:pollice c095:harvest c096:sunrise c097:dawn c098:sunbeams
c099:study c100:narcissus c101:g_school c102:harvest c103:melencolia c104:vanitas
c105:athens c106:schoolmistress c107:v_child c108:g_school c109:sunrise
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
