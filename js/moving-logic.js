/* Moving Day: the questions and the matching. No drawing here, so it can be tested on its own.
   Every town answers the same twelve questions the player does. The player gets the closest town. */
const MOVE_MIX=['chassidish','yeshivish','chabad','modern','sephardi','traditional'];
/* k: which picture-widget to draw. f: the town's field. w: how much it counts. o: [value, label] */
const MOVE_QS=[
 {id:'road',k:'signs',f:'c',w:3,q:'The truck is packed. Which way?',o:[['US','America','Keep right'],['UK','Britain','Keep left, bring a coat'],['AU','Australia','Keep left, bring sunscreen']]},
 {id:'weather',k:'dial',f:'cl',w:1.6,q:'Set the thermostat outside',o:[[1,'Succos in a parka'],[2,'Mostly coat weather'],[3,'All four seasons, please'],[4,'Mild. A sweater at most'],[5,'Sweating by Shacharis']]},
 {id:'shuls',k:'doors',f:'m',w:3,max:3,q:'Which shuls should be in walking distance?',sub:'Pick up to 3',o:[[0,'A chassidishe shtiebel'],[1,'A yeshivish minyan'],[2,'A Chabad house'],[3,'A Modern Orthodox shul'],[4,'A Sephardi kehillah'],[5,'Somewhere relaxed about it all']]},
 {id:'people',k:'crowd',f:'s',w:2.2,q:'How many people should say good Shabbos to you?',o:[[1,'Just the minyan, if everyone shows up'],[2,'A few hundred. I’ll learn the names'],[3,'A few thousand'],[4,'Tens of thousands'],[5,'I want to need a side street']]},
 {id:'budget',k:'price',f:'p',w:1.8,q:'What can the house cost?',o:[[1],[2],[3],[4],[5]]},
 {id:'home',k:'homes',f:'h',w:1.3,q:'Where do the boxes get unpacked?',o:[['apartment','An apartment. Third floor'],['rowhouse','Attached. I’ll hear their zemiros'],['house','A house with a driveway'],['bigyard','Room for a serious sukkah'],['highrise','A tower with a Shabbos elevator']]},
 {id:'window',k:'window',f:'v',w:1.5,q:'Open the blinds. What’s out there?',o:[['beach','The beach'],['skyline','A skyline'],['mountains','Mountains'],['trees','Big old trees'],['river','A river or lake'],['desert','Desert and cactus'],['farmland','Fields. Possibly a cow'],['streets','The neighbours, mostly']]},
 {id:'food',k:'plates',f:'f',w:1.7,q:'How many kosher places to eat out?',o:[[0,'None. I own a crockpot'],[1,'One. It’s also the grocery'],[2,'A few'],[3,'Enough to have a favourite'],[4,'Enough to argue about'],[5,'I want to be overwhelmed']]},
 {id:'bus',k:'buses',f:'sc',w:1.5,q:'Which school bus stops outside?',o:[['none','None. It’s quiet'],['small','A minivan. It’s the whole school'],['dayschool','One bus, everyone’s on it'],['several','A few, all at 7:40'],['everything','So many that I can’t back out']]},
 {id:'night',k:'night',f:'pa',w:1.2,q:'It’s 11pm on a Tuesday. What do you hear?',o:[[1,'Crickets'],[2,'One sprinkler'],[3,'Somebody’s garbage cans'],['learn','Learning, through an open window'],[4,'A simcha letting out'],[5,'Honking. Someone’s double-parked']]},
 {id:'work',k:'keys',f:'co',w:1,q:'How do you get to work?',o:[['walk','I walk'],['subway','Subway or Tube'],['train','The commuter train'],['drive','I drive'],['remote','Down the stairs']]},
 {id:'stone',k:'stones',f:'a',w:1.3,q:'What’s carved on the shul’s cornerstone?',o:[[1,'Before 1876'],[2,'Around 1900'],[3,'Just after the war'],[4,'The eighties'],[5,'The cement is wet']]}
];
const NEAR={
 h:{apartment:{highrise:.35,rowhouse:.5},rowhouse:{house:.4,apartment:.5},house:{bigyard:.35,rowhouse:.4},bigyard:{house:.35},highrise:{apartment:.35}},
 v:{streets:{skyline:.5,trees:.6},skyline:{streets:.5,river:.6},trees:{farmland:.5,mountains:.6,river:.6,streets:.6},farmland:{trees:.5,mountains:.7},mountains:{trees:.6,desert:.6},river:{trees:.6,skyline:.6,beach:.6},beach:{river:.6},desert:{mountains:.6}},
 co:{walk:{remote:.6,subway:.6},subway:{train:.4,walk:.6},train:{subway:.4,drive:.6},drive:{train:.6,remote:.6},remote:{walk:.6,drive:.6}}
};
const SCHOOLS=['none','small','dayschool','several','everything'];
/* How far a town is from one answer: 0 is perfect, 1 is as wrong as it gets */
function moveGap(q,a,t){
  const v=t[q.f];
  if(q.id==='shuls'){
    const miss=a.reduce((n,i)=>n+(3-v[i])/3,0)/a.length,extra=v.filter((x,i)=>x===3&&!a.includes(i)).length;
    return Math.min(1,miss+extra*.2);
  }
  if(q.id==='night')return a==='learn'?(3-t.l)/3:Math.abs(a-v)/4;
  if(q.id==='bus')return Math.abs(SCHOOLS.indexOf(a)-SCHOOLS.indexOf(v))/4;
  if(q.id==='food')return Math.abs(a-v)/5;
  if(typeof a==='number')return Math.abs(a-v)/4;
  return a===v?0:NEAR[q.f]?.[v]?.[a]??1;
}
/* answers: {question id: value}. A missing answer means the player did not mind, and it is left out. */
function moveRank(answers,towns){
  const qs=MOVE_QS.filter(q=>answers[q.id]!=null&&(q.id!=='shuls'||answers.shuls.length)),all=qs.reduce((n,q)=>n+q.w,0)||1;
  /* squaring makes one badly wrong answer worse than several slightly wrong ones */
  return towns.map(t=>{const bad=qs.reduce((n,q)=>{const g=moveGap(q,answers[q.id],t);return n+q.w*(g*.5+g*g*.5)},0);return{t,fit:1-bad/all}}).sort((a,b)=>b.fit-a.fit);
}
/* What a town would say if it took the quiz */
function townAnswers(t){
  const a={};for(const q of MOVE_QS)a[q.id]=t[q.f];
  a.shuls=t.m.map((v,i)=>[v,i]).filter(x=>x[0]>0).sort((x,y)=>y[0]-x[0]||x[1]-y[1]).slice(0,3).filter((x,_,l)=>x[0]>=l[0][0]-1).map(x=>x[1]).sort();
  return a;
}
/* The quilt: one patch number per question, plus a second number for the shuls. */
function quilt(a){
  return MOVE_QS.map(q=>{const v=a[q.id];if(v==null||v.length===0)return -1;
    return q.id==='shuls'?v.reduce((n,i)=>n|1<<i,0)+100:q.o.findIndex(o=>o[0]===v)});
}
const MONEY={US:['under $300,000','$300,000 to $550,000','$550,000 to $900,000','$900,000 to $1.5 million','over $1.5 million'],UK:['under £225,000','£225,000 to £410,000','£410,000 to £675,000','£675,000 to £1.1 million','over £1.1 million'],AU:['under A$450,000','A$450,000 to A$830,000','A$830,000 to A$1.35 million','A$1.35 to A$2.25 million','over A$2.25 million']};
if(typeof module!=='undefined')module.exports={MOVE_QS,MOVE_MIX,moveRank,moveGap,townAnswers,quilt,MONEY,SCHOOLS};
