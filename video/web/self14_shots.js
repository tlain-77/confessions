// 本人录制 · 第十二讲（卷一第七章下）：逐句换背景。c001 … 是讲稿 tts/s17.json 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self14.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。不用画着父神形象的画；讲婴儿嫉妒、有罪的地方不用圣婴的画。
window.SHOT_PLAN = `
c001:dawn c004:cradle c006:v_child c007:sunrise c008:cassatt
c009:bible c010:dehooch c012:milkmaid c013:v_child c015:breakfast c016:sunrise c017:melencolia c019:hands c020:sunset c021:bible c022:study
c023:dehooch c025:cassatt c027:cradle c028:v_youth c029:harvest c030:melencolia c033:isle c035:rain c036:v_child c037:cradle c039:breakfast c040:cassatt
c042:milkmaid c043:dehooch c044:prayer c046:milkmaid c047:bible c049:harvest c050:brioche c052:narcissus c053:bible c054:babel c055:sunrise c056:g_school c057:monk
c058:v_youth c060:v_child c062:avenue c064:g_school c065:v_man c066:narcissus c067:cradle c068:oldman c070:lightworld c071:prodigal c073:prodigal c075:prodigal c076:lightworld
c077:cassatt c078:sunrise c079:breakfast c080:cradle c081:dehooch c082:starry c083:cassatt c084:hands c085:sunrise c086:rain c087:bible c088:calvin c089:melencolia c090:cradle c091:v_child
c092:angelus c093:bible c095:prayer c096:portrait c097:carpaccio c099:cassatt c100:starry c101:geographer c102:cradle c103:fankuan
c104:melencolia c105:monk c106:portrait c108:hands c109:monk c110:starry
c111:prayer c112:bible c114:hands c115:melencolia c117:gleaners c119:oldman c120:portrait c121:sea c122:snowstorm c123:avenue c124:v_child c127:lightworld c128:paulprison c129:lightworld
c130:starry c132:calvin c133:bible c134:sunset c135:shepherd c136:dawn
c137:v_old c138:sunset c140:portrait c141:monk c142:hands c143:bible c144:snowstorm c145:bedroom c146:avenue c147:sea c148:dawn c149:v_man c150:monk c151:lightworld
c152:sunrise c153:cradle c154:cassatt c155:prayer c156:lightworld c157:study c158:dehooch c159:g_school c160:philosopher c161:bible c162:dawn
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
