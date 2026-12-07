// 本人录制 · 第十五讲（卷一第十章）：逐句换背景。c001 … 是讲稿 tts/s20.json 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self17.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画。
window.SHOT_PLAN = `
c001:schoolmistress c002:g_school c003:prayer c004:games c005:study c006:empyrean c007:v_child c008:angelus
c009:bible c010:sunbeams c011:schoolmistress c012:cicero c013:games c014:g_rome c015:hands c016:cassatt c017:dawn c018:study
c019:sunbeams c020:monk c021:starry c022:philosopher c023:melencolia c024:harvest c025:expulsion c026:geographer c027:empyrean c028:sunrise c029:anslo
c030:wanderer c031:beggar c032:rainy c033:sunbeams c034:empire c035:gleaners c036:sierra c037:dawn c038:avenue
c039:eternity c040:oldman c041:athens c042:anslo c043:grace c044:study c045:monk c046:sunrise c047:grace c048:vanitas c049:beggar c050:bible
c051:schoolmistress c052:v_child c053:money c054:tavern c055:hands c056:g_school c057:cafe c058:philosopher c059:anslo c060:athens c061:fools
c062:mother c063:cassatt c064:study c065:dehooch c066:breakfast c067:v_child c068:games
c069:cicero c070:study c071:schoolmistress c072:money c073:vanitas c074:philosopher c075:g_school c076:g_hippo c077:study c078:sunbeams
c079:moses c080:sierra c081:dawn c082:v_youth c083:hands
c084:games c085:v_child c086:mother c087:games c088:pollice c089:games c090:pollice c091:tavern c092:g_rome c093:melencolia c094:pollice
c095:bible c096:vanitas c097:games c098:cafe c099:fools c100:bible c101:station c102:rainy c103:wanderer c104:angelus c105:eternity
c106:g_rome c107:pollice c108:empire c109:money c110:schoolmistress c111:fools c112:cafe c113:empire c114:vanitas c115:money c116:sunbeams
c117:hands c118:grace c119:prayer c120:angelus c121:games c122:grace c123:prayer c124:angelus c125:sunrise c126:wanderer
c127:bible c128:philosopher c129:oldman c130:athens c131:sunbeams c132:empyrean c133:dawn c134:prayer
c135:g_hippo c136:v_youth c137:monica_l c138:study c139:mother
c140:sunset c141:starry c142:dawn c143:cassatt c144:games c145:hands c146:rainy c147:prayer c148:doctor c149:cradle c150:awaken c151:sunset
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
