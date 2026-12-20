// 本人录制 · 第二十三讲（卷一第十六章下）：逐句换背景。c001 … 是 self25_data.js 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self25.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画；
// 天使、神明的画也不用（神话题材的画一幅都不用：讲那幅壁画的地方只用书房、学堂和《金翅雀》这样的画）。
window.SHOT_PLAN = `
c001:niagara c002:wave c003:g_school c004:study c005:bible c006:snowstorm c007:ninth c008:study c009:ninth c010:g_rome
c011:wave c012:g_school c013:tavern c017:schoolmistress c018:vanitas c019:philosopher c020:games c021:money c022:portrait c023:bible
c024:ninth c025:snowstorm c026:wave c027:sea c028:niagara c029:cradle c030:cassatt c032:cradle c034:prayer c035:g_school
c036:money c037:schoolmistress c038:games c040:sea c041:ninth c042:samuel c043:g_rome c044:cicero c046:g_school c047:money
c048:cicero c049:station c051:rainy c052:avenue c054:g_milan c056:portrait c057:niagara c058:wave c060:snowstorm c061:station
c062:cicero c063:rainy c066:schoolmistress c067:ninth c068:g_rome c069:money c070:vanitas c071:station c072:rainy c073:samuel
c074:study c076:g_rome c077:tavern c078:goldfinch c079:tavern c080:g_school c081:schoolmistress c082:portrait c083:station c084:rainy
c085:vanitas c086:hands c087:tavern c088:snowstorm c092:study c093:tavern c094:ninth c096:philosopher c098:moses c100:hands
c102:tavern c103:dawn c104:sunbeams c105:bible c106:dawn c107:sunrise c108:study c109:schoolmistress c110:portrait c111:station
c112:philosopher c114:rainy c115:study c116:sunbeams c117:dawn c118:vanitas c120:pears c121:vanitas c122:milkmaid c123:games
c124:station c125:pears c126:study c127:bible c128:grace c129:wanderer c130:tavern c132:niagara c133:sea c134:g_school
c135:solomon c136:goldfinch c137:tavern c138:solomon c139:grace c140:schoolmistress c141:babel c142:portrait c143:dawn c145:study
c146:hands c148:philosopher c150:sunbeams c151:sunrise c152:money c153:dawn c154:g_rome c155:schoolmistress c156:vanitas c157:fankuan
c159:money c160:gleaners c161:games c162:harvest c163:samuel c164:sunbeams c165:bible c166:niagara c167:vanitas c168:portrait
c169:philosopher c170:avenue c171:cicero c172:wanderer
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
