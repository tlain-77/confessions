// 本人录制 · 第十三讲（卷一第八章）：逐句换背景。c001 … 是讲稿 tts/s18.json 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self15.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画。
window.SHOT_PLAN = `
c001:dehooch c002:cradle c004:cassatt c005:david c006:monk
c007:schoolmistress c008:breakfast c010:v_child c011:philosopher c012:bible c013:v_child c016:cassatt c018:schoolmistress c019:letter c020:games c021:grace c022:games
c023:breakfast c024:mother c025:starry c027:v_child c028:philosopher c030:station c032:rain c034:harvest c036:v_youth c037:starry c038:study c039:portrait c041:sunset
c042:abbey c044:cradle c046:abbey c048:choir2 c051:sea c053:sunbeams c054:hands c056:bible c057:sunbeams
c058:cassatt c059:cicero c061:dehooch c062:breakfast c065:cassatt c067:prayer c068:hands c070:prodigal c071:grace c072:sunbeams
c073:v_child c074:cradle c075:mother c077:bedroom c079:dawn c081:zurbaran c082:niagara
c083:schoolmistress c084:philosopher c086:g_school c088:games c089:geographer c090:sierra c091:portrait c092:milkmaid c094:sierra c095:artofpainting c097:study c099:cradle
c101:dehooch c103:goldfinch c104:melencolia c105:oldman c107:hands c108:sunbeams
c109:schoolmistress c111:pears c113:letter c115:philosopher c117:rainy c119:mill c120:bible c121:sierra c122:cranach c124:butterfly c126:cradle c127:cradle c129:bible
c130:games c131:cafe c133:port c134:games c135:cassatt c136:breakfast c137:brioche c138:dehooch c139:games c140:athens c141:paulathens c142:angelus c143:babel c144:empyrean c145:choir
c146:schoolmistress c147:letter c149:g_rome c151:cicero c152:brioche c153:geographer c154:prayer c155:anslo c157:bible c158:grace c159:breakfast c160:hands c161:angelus c162:avenue
c163:games c164:rainy c165:ninth c166:port c167:snowstorm c168:tavern c170:burning c171:choir2 c173:pitcher c174:g_school c175:ninth c176:snowstorm c177:sea c178:bible c179:hands
c180:schoolmistress c181:sunset c182:sierra c183:grace c184:games c185:monk c186:starry c187:g_school c189:sunbeams c190:v_child
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
