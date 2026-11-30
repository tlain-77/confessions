// 本人录制 · 第十讲（卷一第六章下）：逐句换背景。c001 … 是讲稿 tts/s15.json 里的句子；
// 没写的句子沿用上一幅，但镜头推近到画上别的地方。名画铺满的那几场，背景层不放（self12.js 里按场景时间排除）。
// 只用 img/focus.js 里有推近位置、img/blur、img/soft 里有底图的画（不然那一句会悄悄沿用上一幅）。不用画着父神形象的画。
window.SHOT_PLAN = `
c001:cradle c004:v_child c007:philosopher c009:dawn c011:prayer c013:sunrise
c014:bible c017:study c021:starry c024:melencolia c027:geographer
c031:study c032:prayer c035:portrait c037:cassatt c040:dawn c041:milkmaid c044:rebuke c046:lazarus c048:bible
c051:augchild c053:v_child c055:birth c057:nativity c061:harvest c063:hands c064:shepherd c066:paulathens
c067:angler c069:mill c072:sea c073:lightworld
c074:philosopher c076:pears c079:abbey c082:moses c083:lightworld c085:calvin c087:angler
c089:fankuan c091:dawn c097:fankuan c101:starry c103:sunset c104:fankuan
c106:v_old c109:prayer c111:oldman c113:oak c114:sunrise
c115:moonsea c117:sea c120:lightworld c122:dawn c124:bedroom c126:restflight
c128:geographer c131:philosopher c132:melencolia c134:athens
c136:study c140:moses c141:gleaners c145:harvest c147:lightworld
c150:abbey c153:study c156:cassatt c159:geographer c161:paulprison c165:shepherd c168:nativity c170:cradle c172:prayer
c174:dawn c178:monk c180:cradle
`;
window.SHOTS = tl => runShots(tl, window.EPD, window.SHOT_PLAN, { prefer: true, gap: 4, long: 6 });
