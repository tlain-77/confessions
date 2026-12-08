// 本人录制 · 第十八讲（卷一第十三章上）：逐句换背景。c001 … 是 self20_data.js 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self20.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画；
// 讲到“耶稣也哭过”（路加福音十九章）那几句，用科尔《帝国的历程 · 鼎盛》这座城，不用画耶稣的画。
window.SHOT_PLAN = `
c001:g_school c002:schoolmistress c003:sunbeams c004:melencolia c005:study c006:bible c007:rome c008:empire
c010:burning c011:ninth c012:dido c013:carthage2 c014:isle c015:g_school c016:v_child
c017:study c018:athens c019:rome c020:snowstorm c021:letter c022:dido c023:eternity c024:fools c025:tavern c026:pollice
c027:isle c028:vanitas c029:schoolmistress c030:dawn c031:bible
c032:athens c033:schoolmistress c034:philosopher c035:paulathens c036:study c037:melencolia c038:sunbeams
c039:g_school c040:letter c041:schoolmistress c043:cicero c044:v_child
c045:snowstorm c047:games c048:vanitas c049:bible c050:oldman c051:sunset c052:wanderer
c053:study c054:letter c055:schoolmistress c056:sea c057:rome c058:g_school
c059:dido c060:carthage2 c061:isle c062:icarus c063:eternity c064:kiss c065:awaken c066:dawn c067:empire c069:sunbeams
c070:beggar c072:fools c073:starry c074:sunrise c075:grace c076:philosopher c077:vanitas c078:harvest c079:gleaners c080:sunbeams
c081:beggar c082:money
c083:fools c085:wanderer c086:pollice c088:games
c089:tavern c091:fools c092:pollice c093:calf c094:money c095:ninth c097:tavern c098:games c099:dawn c100:avenue
c101:dido c102:isle c103:eternity c104:awaken c105:prayer c106:sunbeams c107:sunrise c108:melencolia
c109:vanitas c110:money c111:gleaners c112:expulsion c114:niagara c115:letter c116:schoolmistress c117:melencolia c118:rainy c119:kiss
c120:study c121:g_school c122:narcissus c123:sunbeams
c124:bible c125:study c126:snowstorm c127:dido c128:pollice c130:philosopher c131:eternity c132:awaken c133:sunrise c134:sunbeams c135:burning
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
