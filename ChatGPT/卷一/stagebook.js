// 编排前景时保留同一人物和道具；背景另按 shots.js 的停顿和焦点移动。
window.bookPlan={entries:[],mix:[],art:{}};
const bg=(i,art)=>{
  if(!FOCUS[art])throw Error('画作未找到 '+art+' @ '+i);
  bookPlan.art[i]=art;
};
function putScene(first,last,art,kind,rows,run){
  const start=when(first), end=last+1===align.length?total-6.2:when(last+1);
  if(!(first<=last && last<align.length && end>start))throw Error('场景范围 '+first+'–'+last);
  bg(first,art);
  const slot=reel.length;
  if(run)reel.push({start,end:end-start,i:first,title:'',bg:art,run});
  bookPlan.entries.push({first,last,kind,rows,slot});
}
window.stageScene=(a,b,art,run)=>putScene(a,b,art,'sequence',[],run);
const cardType=kind=>(a,b,art,...rows)=>putScene(a,b,art,kind,rows);
const words=cardType('words'), verse=cardType('verse'), paired=cardType('paired');
const book=cardType('book'),question=cardType('question');
const together=(...args)=>bookPlan.mix.push(args);
