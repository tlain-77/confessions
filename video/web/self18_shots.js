// 本人录制 · 第十六讲（卷一第十一章）：逐句换背景。c001 … 是讲稿 tts/s21.json 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self18.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画。
window.SHOT_PLAN = `
c001:ninth c002:empyrean c003:games c004:hands c005:doctor c006:cradle c007:sunrise c008:avenue c009:g_hippo c010:monica_s c011:monica_l
c012:bible c013:empyrean c014:birth c015:doctor c016:cradle c017:sunrise c018:dehooch c019:prayer c020:tavern c021:pitcher c022:sunbeams c023:ninth c024:v_child c025:g_hippo c026:study
c027:empyrean c028:v_child c029:sunbeams c030:dawn c031:babel c032:sunbeams c033:grace c034:schoolmistress c035:bible c036:v_youth c037:dewitte
c038:birth c039:prayer c040:cradle c041:dewitte c042:dehooch c043:gleaners c044:brioche c045:choir c046:cassatt c047:sermon c048:v_child c049:study
c050:doctor c051:bedroom c052:prayer c053:dewitte c054:cassatt c055:study c056:calvin c057:doctor c058:samuel c059:sunbeams c060:hands
c061:cradle c062:mother c063:monica_s c064:birth c065:paulprison c066:doctor c067:monica_l
c068:sunrise c069:games c070:g_school c071:avenue c072:rome c073:empire c074:vanitas c075:dewitte c076:g_baptism c077:bible c078:prodigal c079:grace c080:sunbeams c081:fools c082:bible c083:dawn
c084:monica_s c085:dehooch c086:prayer c087:cassatt c088:sunbeams c089:monica_l c090:empyrean c091:bible c092:sunrise c093:breakfast c094:milkmaid c095:letter c096:oldman c097:siesta c098:angelus c099:prayer
c100:g_hippo c101:study c102:melencolia c103:hands c104:sunbeams
c105:tavern c106:fools c107:study c108:vanitas c109:cafe c110:money
c111:doctor c112:pitcher c113:sunbeams c114:games c115:g_school c116:doctor c117:rainy c118:sunrise c119:dawn c120:bible
c121:cradle c122:cassatt c123:sunbeams
c124:dawn c125:empyrean c126:wanderer c127:v_child
c128:ninth c129:monica_l c130:snowstorm c131:zurbaran c132:temeraire c133:cassatt c134:sunbeams c135:zurbaran c136:hands c137:empyrean c138:pitcher c139:zurbaran c140:snowstorm c141:g_baptism c142:sunrise
c143:study c144:empyrean c145:doctor c146:monica_l c147:hands c148:melencolia c149:g_school c150:schoolmistress c151:sunbeams c152:sunset
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
