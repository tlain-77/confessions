// 本人录制 · 第九讲（卷一第六章中）：逐句换背景。c001 … 是讲稿 tts/s14.json 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self11.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画（不然那一句会悄悄沿用上一幅）。按改革宗教义，不用画着耶稣、父神或圣灵（鸽子）形象的画。
window.SHOT_PLAN = `
c001:cradle c002:prodigal c003:dawn c004:birth c005:milkmaid c006:cassatt c007:study c008:v_child c009:philosopher
c011:portrait c012:cradle c014:breakfast c017:dehooch c019:v_old c020:empyrean c021:letter c022:starry c024:monk c026:angelus c027:wanderer
c029:cassatt c032:cradle c035:g_monica c038:birth c043:cassatt c048:isle c051:rainy c053:sunbeams c056:paulprison c057:prayer
c060:v_child c064:bible c067:tavern c072:dehooch c077:snowstorm c081:sea c083:rain c086:flock c087:brioche c089:hands
c090:g_school c093:pears c100:v_youth c102:avenue c105:balticcross c107:v_man c108:oldman c111:sunset
c114:empyrean c115:study c122:geographer c124:abbey c126:sunbeams c128:melencolia c130:letter c133:cassatt
c136:starry c139:philosopher c141:athens c144:bible c147:prayer c149:sunbeams c151:monk c154:moses
c155:angelus c157:starry c160:dawn c162:melencolia c165:ladder c168:sunrise c174:isle
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
