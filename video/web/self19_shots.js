// 本人录制 · 第十七讲（卷一第十二章）：逐句换背景。c001 … 是讲稿 tts/s22.json 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self19.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画。
window.SHOT_PLAN = `
c001:doctor c002:cradle c003:g_baptism c004:sunrise c005:g_school c006:schoolmistress c007:sunbeams c008:empyrean c009:bible
c010:study c011:v_youth c012:v_child c013:schoolmistress c014:g_school c015:money c016:cradle c017:dewitte c018:melencolia c019:sunbeams c020:bible
c021:v_youth c022:monica_s c023:v_youth c024:v_man c025:pears c026:v_child c027:games
c028:g_school c029:study c030:schoolmistress c031:games c033:dehooch c034:schoolmistress c035:study c036:choir c037:cassatt
c038:milkmaid c039:gleaners c040:sunbeams c041:dewitte c042:milkmaid c043:choir c044:melencolia c045:sunbeams c046:dawn
c047:g_school c048:schoolmistress c049:empyrean c050:sunbeams c051:grace
c052:money c053:cicero c054:money c055:cicero c056:vanitas c057:station c058:harvest c059:vanitas c060:fools
c061:g_school c062:bible c063:sunbeams c064:cradle c065:hands c066:schoolmistress c067:g_school c068:study c069:games c070:g_school c071:v_child c072:sunbeams c073:oldman c074:prayer
c075:dewitte c076:tavern c077:harvest c078:sunrise c079:wanderer c080:rainy c082:melencolia c083:dawn c084:snowstorm c085:money c086:vanitas c087:bible c088:sunbeams c089:sunrise
c090:melencolia c091:study c092:bible c093:babel c094:snowstorm c095:bedroom c097:money c099:tavern c101:fools c102:harvest c103:gleaners c104:babel c105:snowstorm c106:dawn c107:sunbeams c108:empyrean c109:siesta
c110:study c111:schoolmistress c112:sunbeams c113:g_school c114:sunrise c115:wanderer c116:gleaners c117:prayer c118:study c119:g_carthage c120:bible
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
