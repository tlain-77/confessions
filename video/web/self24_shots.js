// 本人录制 · 第二十二讲（卷一第十六章上）：逐句换背景。c001 … 是 self24_data.js 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self24.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画；
// 天使、神明的画也不用（神话题材的画一幅都不用：讲优庇特的地方只用学校、书房的画）。
window.SHOT_PLAN = `
c001:hands c003:g_school c004:bible c005:niagara c006:avenue c007:wave c008:niagara c009:study c012:wave c014:ninth
c015:g_school c017:g_rome c019:station c021:niagara c022:rainy c023:wave c024:snowstorm c025:sea c027:rain c028:station
c032:g_school c033:schoolmistress c034:games c035:bible c036:snowstorm c037:wave c039:games c040:station c042:tavern c044:geographer
c047:rainy c050:niagara c051:moses c053:bible c055:study c056:sunbeams c057:wanderer c058:port c059:burning c061:sunrise
c062:niagara c064:g_hippo c065:station c066:g_school c067:rainy c068:vanitas c069:solomon c070:sunset c071:niagara c072:ninth
c073:sea c074:pears c075:ninth c076:snowstorm c077:g_hippo c078:port c079:ninth c080:wave c081:snowstorm c083:sea
c084:port c085:snowstorm c086:dawn c087:temeraire c089:sunrise c090:sunbeams c091:balticcross c092:g_school c094:rain c097:schoolmistress
c098:g_school c100:games c101:vanitas c104:awaken c107:tavern c108:station c110:rainy c111:schoolmistress c112:pitcher c113:bible
c116:rainy c117:g_school c120:cicero c121:g_rome c122:cicero c124:g_school c125:babel c126:philosopher c127:fankuan c129:calvin c130:cafe
c131:babel c132:cicero c133:dawn c134:sunbeams c135:sunrise c136:bible c137:dawn c138:grace c139:vanitas c140:g_hippo
c142:awaken c144:tavern c145:money c147:bible c148:vanitas c151:money c152:sunbeams c153:grace c154:niagara c156:wave
c157:babel c158:dawn c159:philosopher c161:g_school c163:tavern c164:sunset
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
