// 本人录制 · 第二十一讲（卷一第十五章）：逐句换背景。c001 … 是 self23_data.js 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self23.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画
// （普洛克霍斯特《好牧人》、布洛赫《登山宝训》、《神责备亚当夏娃》这类都不用）；天使、神明的画也不用。
window.SHOT_PLAN = `
c001:schoolmistress c002:g_school c003:cassatt c004:snowstorm c005:prayer c006:g_school c007:angelus c008:hands c009:bible c010:prayer
c011:study c012:vanitas c013:avenue c014:hands c015:bible c016:angelus c017:prayer c018:sunbeams c019:david c020:hands
c021:samuel c022:prayer c023:sunbeams c024:melencolia c025:moses c026:snowstorm c027:avenue c028:dawn c029:david c030:fools
c031:eternity c032:sunrise c033:bible c034:harvest c035:pears c036:gleaners c037:angelus c038:harvest c039:melencolia c040:oldman
c041:anslo c042:sunset c043:brioche c044:starry c045:siesta c046:bedroom c047:letter c048:harvest c049:pears c050:tavern
c051:sunbeams c052:philosopher c053:dawn c054:sermon c055:sunrise c056:portrait c057:tavern c058:tolle c059:monica_s c060:sunbeams
c061:monica_l c062:hands c063:philosopher c064:beggar c065:grace c066:dawn c067:hands c068:rainy c070:prayer c072:hands
c073:sunrise c074:ninth c075:snowstorm c076:sea c077:dawn c078:avenue c079:prayer c080:oldman c081:wanderer c082:solomon
c083:sierra c084:study c085:portrait c086:g_school c087:schoolmistress c088:g_carthage c089:g_hippo c090:study c091:grace c092:money
c093:bible c094:sunrise c095:geographer c096:milkmaid c097:artofpainting c098:mill c099:port c100:fankuan c101:bible c102:doctor
c103:money c104:vanitas c105:monk c106:hands c107:bible c108:games c109:cassatt c110:cradle c111:david c112:rain
c113:eternity c114:sunbeams c115:dawn c116:study c117:athens c118:g_school c119:avenue c120:fools c121:dehooch c122:breakfast
c123:milkmaid c124:grace c125:games c126:avenue c127:schoolmistress c128:sunrise c129:philosopher c130:calvin c131:moses c132:babel
c133:study c134:avenue c135:bible c136:snowstorm c137:hands c138:g_school c139:philosopher c140:artofpainting c141:wave c142:g_school
c143:tavern c144:dawn
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
