// 本人录制 · 第十一讲（卷一第七章上）：逐句换背景。c001 … 是讲稿 tts/s16.json 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self13.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画（不然那一句会悄悄沿用上一幅）。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画；讲婴儿有罪的地方不用圣婴的画。
window.SHOT_PLAN = `
c001:dawn c004:sunrise c005:cassatt c007:v_child c009:dehooch c010:melencolia c011:bible
c012:bible c013:prayer c015:carpaccio c019:cradle c022:study c023:babel c024:v_child c025:philosopher c029:bible
c030:prayer c033:melencolia c035:paulprison c037:sunbeams c039:angelus c041:dawn c043:study c045:study c046:rain c048:sunset c051:moses c052:easter
c053:dehooch c054:melencolia c056:bible c059:harvest c060:study c061:sea c062:paulprison c063:calvin c064:sunbeams c065:cassatt c068:v_child c070:harvest c071:rain c072:gleaners
c073:portrait c076:v_child c077:cassatt c080:breakfast c081:narcissus c082:narcissus
c083:cradle c085:milkmaid c086:cassatt c088:study c090:breakfast c092:cradle c093:v_child
c094:study c096:cassatt c099:philosopher c102:gleaners c103:harvest c105:mill c107:hands c109:paulathens c110:flock c111:cassatt c114:g_school c116:prayer
c117:v_child c119:brioche c123:cradle c127:babel c128:luther_monk c129:kiss
c132:v_child c133:melencolia c135:sunrise c138:calvin c139:sunbeams c142:flock c143:cassatt c145:dawn c146:dehooch c148:sunbeams c149:sunrise c150:easter c151:sea c152:easter c153:v_youth
c155:dawn c157:bible c160:prayer c162:cradle c165:dawn
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
