/* Run the Town: one decision a week, from after Sukkos until Pesach. */
function runTown(){
  cleanup=null;let t,phase,last=null,fresh='';
  const good=x=>x&&typeof x==='object'&&Array.isArray(x.t?.built)&&Array.isArray(x.t?.seen)&&!x.t.over&&['event','result'].includes(x.phase)&&EVENTS[x.t.event];
  const save=()=>store.set('town.game',t.over?null:{t,phase,last});
  const money=n=>`${n<0?'−':''}$${Math.abs(n)}k`;
  const meters=()=>`<div class="meters"><div class="cash"><span>Budget</span><b>${money(t.m)}</b><small>+${money(income(t))} a week</small></div>${Object.entries(METERS).map(([k,n])=>`<div><span>${n}</span><b>${t[k]}</b><i class="bar ${t[k]<20?'low':''}"><i style="width:${t[k]}%"></i></i></div>`).join('')}</div>`;
  const frame=body=>{show(`<div class="game townhall"><div class="stage">${townMap(t,fresh)}</div><div class="panel">${body}</div></div>`);fresh=''};
  const top=()=>`<p class="step">Week ${t.week} of ${TOWN_WEEKS}<span>${t.f} families</span></p>${meters()}`;
  const NAMES={m:'Budget',...METERS,f:'Families'};
  const chips=e=>`<p class="deltas">${Object.entries(e).filter(([,v])=>v).map(([k,v])=>`<span class="${v>0?'up':'down'}">${NAMES[k]} ${v>0?'+':'−'}${k==='m'?'$':''}${Math.abs(v)}${k==='m'?'k':''}</span>`).join('')}</p>`;
  function intro(){
    const s=store.get('town.game',null),best=store.get('town.best',0),ok=good(s);
    t=ok?s.t:{...newTown(),built:['bakery','park']};
    frame(`<h1>Run the Town</h1><p class="lead">You are in charge from after Sukkos until Pesach. Everybody has your number.</p>
    <ul class="rules"><li><b>One decision a week.</b> There is rarely a perfect answer.</li><li><b>Put up buildings</b> when you can afford them. Each one changes the town.</li><li><b>Four things to watch.</b> If peace, learning or parking hits zero, or you end a week in debt, you are done.</li></ul>
    ${best?`<p class="status">Best town: ${best} points</p>`:''}<div class="btns">${ok?`<button class="btn" id="on">Carry on, week ${t.week}</button>`:''}<button class="btn ${ok?'alt':''}" id="go">${ok?'Start a new town':'Take the job'}</button></div>`);
    $('#on')?.addEventListener('click',()=>{phase=s.phase;last=s.last;phase==='event'?ask():result()});
    $('#go').onclick=()=>{t=newTown();next()};
  }
  function next(){drawEvent(t);phase='event';last=null;save();ask()}
  function ask(){const e=EVENTS[t.event];
    frame(`${top()}<h1 class="q" tabindex="-1">${e.t}</h1><p class="lead">${e.q}</p><div class="opts">${e.o.map((o,i)=>`<button data-i="${i}"><span>${o[0]}</span><small>${o[2].m?o[2].m<0?`Costs ${money(-o[2].m)}. `:`Brings in ${money(o[2].m)}. `:''}${touches(o[2])}</small>${t.m+(o[2].m||0)+income(t)<0?'<small class="warn"><b>This would leave the town in debt.</b></small>':''}</button>`).join('')}</div>`);
    $('h1').focus({preventScroll:true});scrollTo(0,0);
    app.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{last=+b.dataset.i;apply(t,e.o[last][2]);phase='result';save();result()});
  }
  /* Says which meters move, never which way */
  const touches=e=>{const n=Object.keys(e).filter(k=>k!=='m').map(k=>NAMES[k].toLowerCase());return n.length?`Affects ${n.join(' and ').replace(/ and (?=.* and )/g,', ')}`:''};
  function result(){const o=EVENTS[t.event].o[last];
    const left=Object.keys(BUILDINGS).filter(b=>!t.built.includes(b));
    const debt=t.m+income(t)<0;
    frame(`${top()}<p>You chose: ${o[0]}</p><h1 class="q" tabindex="-1">${o[1]}</h1>${chips(o[2])}
    ${debt?'<p class="status warn">This week’s income will not cover the debt. The bank would like a word.</p>':''}
    <div class="btns"><button class="btn" id="next">${t.week===TOWN_WEEKS?'Finish the year':'Next week'}</button></div>
    ${left.length?`<h2>Build something</h2><div class="builds">${left.map(b=>{const x=BUILDINGS[b],can=canBuild(t,b);return `<button data-b="${b}" ${can?'':'disabled'}>${svg('-62 -124 124 130',b==='eruv'?`<path d="M-44 0v-90M44 0v-90" ${Q} stroke-width="7"/><path d="M-44-88q44 20 88 0" fill="none" ${Q} stroke-width="3"/>`:TOWN_ART[b])}<span><b>${x.name}</b>${x.text}</span><em>${money(x.cost)}</em></button>`}).join('')}</div>`:''}`);
    $('h1').focus({preventScroll:true});scrollTo(0,0);
    $('#next').onclick=()=>{endWeek(t);save();t.over?finish():next()};
    app.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const y=scrollY;if(buildIt(t,b.dataset.b)){fresh=b.dataset.b;save();result();scrollTo(0,y)}});
  }
  function finish(){
    const win=t.over==='win',s=win?townScore(t):0,best=Math.max(s,store.get('town.best',0));store.set('town.best',best);
    const end={m:['The town is broke','The bank has taken the good folding chairs. The bad ones were not wanted.'],p:['The town split in two','Half of them moved eleven feet away and started their own. They already have a sign.'],l:['The seforim are gathering dust','Someone used a Gemara to prop open a window. The rabbi has asked to see you.'],k:['Total gridlock','Nobody can get in, nobody can get out, and everyone is honking in the same key.']}[t.over]
      ||(s>=340?['They want you back','People have started saying “just like our town” about other towns.']:s>=290?['A town to be proud of','The lights are on, the learning is loud and most people found parking.']:s>=230?['Still standing','Nobody named a street after you. Nobody blamed you either.']:['You made it to Pesach','Barely. You will be spending Yom Tov at your in-laws.']);
    frame(`<h1 tabindex="-1">${end[0]}</h1><p class="lead">${end[1]}</p>${win?`<p class="pts">${s}<small> points</small></p>`:`<p class="status">You lasted ${t.week} of ${TOWN_WEEKS} weeks.</p>`}${meters()}
    <p class="status">${t.f} families, ${t.built.length} of ${Object.keys(BUILDINGS).length} buildings${best?`. Best town: ${best} points`:''}</p>${win?'<p class="small">Score is families, plus 10 for each building, plus the average of peace, learning and parking.</p>':''}
    <div class="btns"><button class="btn" id="go">Run another town</button><button class="btn alt" id="share">Copy my result</button></div>`);
    $('h1').focus({preventScroll:true});scrollTo(0,0);$('#go').onclick=()=>{t=newTown();next()};
    $('#share').onclick=e=>copy(e.target,`Run the Town: ${win?`${s} points`:`lasted ${t.week} of ${TOWN_WEEKS} weeks`}. ${end[0]}.\n${t.f} families, ${t.built.length} buildings`);
  }
  intro();
}
