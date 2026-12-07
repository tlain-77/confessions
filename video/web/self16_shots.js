// 本人录制 · 第十四讲（卷一第九章）：逐句换背景。c001 … 是讲稿 tts/s19.json 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self16.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画。
window.SHOT_PLAN = `
c001:schoolmistress c002:cassatt c003:ninth c004:g_school c005:games
c006:study c007:v_child c008:cicero c009:g_school c010:gleaners c011:grace c012:hands c013:mother c014:pollice c015:pitcher c016:games c017:money c018:g_carthage c019:tavern c021:prayer c022:study
c024:v_child c027:breakfast c029:vanitas
c030:cicero c031:schoolmistress c032:cicero c033:rainy c034:station c035:study c036:philosopher c037:babel c039:vanitas c040:empire c041:bible c042:sunbeams
c043:g_school c045:schoolmistress c046:pitcher c048:oldman c049:eternity c050:rainy
c051:gleaners c052:harvest c054:dehooch c055:sierra c056:avenue c058:expulsion c059:cranach c061:melencolia c062:anslo c063:avenue
c064:grace c066:mother c067:prayer c069:hands c070:starry c071:v_child c072:empyrean c073:sunbeams
c074:hands c076:bedroom c078:starry c080:cassatt c081:goldfinch c082:dawn
c084:dehooch c085:beggar c086:sunrise c087:study c088:tavern c090:brioche c091:tavern c092:mother c093:pitcher c095:doctor c096:cassatt c098:v_child c099:awaken
c100:pollice c101:philosopher c102:athens c103:mother c104:wanderer c105:pollice c106:oldman c108:burning c109:tavern c111:fools c113:monk c115:angelus
c117:pitcher c118:philosopher c119:games c120:melencolia c122:vanitas c123:hands c124:angelus
c125:games c126:geographer c127:games c128:tavern
c129:money c131:empire c132:money c133:cafe c134:games c136:rainy c138:fools c139:sunbeams
c141:games c142:philosopher c143:games c144:g_carthage c145:cicero c146:g_rome c147:cicero c148:empire c149:games c150:vanitas c151:v_youth c152:dawn
c153:schoolmistress c154:tavern c155:g_school c157:tavern c159:awaken c160:cradle c161:tavern c162:cicero c163:study c164:empyrean
c165:study c166:sunrise c167:hands c168:angelus c169:games c170:monk c171:vanitas c172:starry c173:niagara c174:sunset
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
