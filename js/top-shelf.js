/* Top Shelf: name an answer; the rarer it is, the higher the shelf. Two "reaches" let you gamble on a better one. */
function topShelf(){
  const SECS=30,ROUNDS=6;
  let g,timer,deadline;
  const stop=()=>clearInterval(timer);cleanup=stop;
  const color=['#e8412f','#ff8b2b','#17a398','#2f5fd0','#7a3fa0'];
  const total=()=>g.picks.reduce((n,p)=>n+(p?.pts||0),0);
  function filler(row){const w=[],c=['#e8412f','#2f5fd0','#ffd23f','#17a398','#7a3fa0','#fff','#ff8b2b'];for(let i=0;i<60;i++)w.push(`<i style="width:${10+(i*7+row*5)%9}px;height:${62+(i*11+row*17)%32}%;background:${c[(i*3+row*2)%7]}"></i>`);return w.join('')}
  function scene(){
    const last=g?.picks.at(-1),lvl=last?last.tier:0;
    return `<div class="case" aria-hidden="true">${[4,3,2,1,0].map(t=>`<div class="row"><div class="mine">${(g?.picks||[]).filter(p=>p&&p.tier===t).map(p=>`<b style="background:${color[t]}">${esc(p.name)}</b>`).join('')}</div><div class="books">${filler(t)}</div><span>${POINTS[t]}</span></div>`).join('')}
    <div class="ladder"></div><div class="climber" style="--lvl:${Math.max(0,lvl)}">${svg('0 0 90 160',person({coat:'#fff',arm:'up'}))}</div></div>`;
  }
  const frame=body=>show(`<div class="game shelf"><div class="stage">${scene()}</div><div class="panel">${body}</div></div>`);
  function intro(){
    stop();g=null;
    const d=store.get('shelf.day',{}),done=d.day===dayKey();
    frame(`<h1>Top Shelf</h1><p class="lead">Any right answer scores. The one nobody else thinks of scores 100.</p>
    <ul class="rules"><li><b>${SECS} seconds</b> to name one thing. Spell it however you spell it.</li><li><b>Obvious answers</b> sit on the bottom shelf for 10. Rare ones are higher up.</li><li><b>Two reaches a game.</b> Swap an answer for a new one, but you must keep what you grab.</li></ul>
    ${done?`<p class="status">You scored ${d.total} of 600 today. New questions after midnight.</p><div class="btns"><button class="btn" id="again">See today’s result</button><button class="btn alt" id="free">Play a practice game</button></div>`
    :`<div class="btns"><button class="btn" id="daily">Play today’s six</button><button class="btn alt" id="free">Practice first</button></div>`}
    <p class="small">Shelves are ranked by us for now, not by a live poll. Shabbos and Yom Tov never break a streak.</p>`);
    $('#daily')?.addEventListener('click',()=>start(true));$('#free').onclick=()=>start(false);
    $('#again')?.addEventListener('click',()=>{g={daily:true,picks:d.picks,qs:d.qs.map(q=>PROMPTS.find(p=>p.q===q)||PROMPTS[0]),reach:0};finish(true)});
  }
  function start(daily){g={daily,qs:shuffle(PROMPTS,daily?seeded(dayKey()):Math.random).slice(0,ROUNDS),picks:[],reach:2,used:[]};ask()}
  function ask(again){
    const p=g.qs[again?g.picks.length-1:g.picks.length],no=again?g.picks.length:g.picks.length+1;
    if(!again)g.used=[];
    frame(`<p class="step">Question ${no} of ${ROUNDS}<span>${total()} points</span></p><div class="clock"><i style="animation-duration:${SECS}s"></i></div>
    <h1 class="q">${p.q}</h1>${p.note?`<p>${p.note}</p>`:''}
    <form id="f"><label for="ans">${again?'Reach for a rarer one':'Your answer'}</label><div class="entry"><input id="ans" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" maxlength="50"><button class="btn">Shelve it</button></div></form><p id="msg" role="status" aria-live="polite"></p>`);
    $('#ans').focus({preventScroll:true});
    deadline=Date.now()+SECS*1000;stop();
    timer=setInterval(()=>{if(Date.now()>=deadline)land(p,null,again)},200);
    $('#f').onsubmit=e=>{e.preventDefault();const v=$('#ans').value.trim();if(!v)return;const a=findAnswer(p,v);
      if(!a){$('#msg').textContent=`“${v}” is not on our shelves. Try another.`;$('#ans').select();return}
      if(g.used.includes(a.name)){$('#msg').textContent=`You already took ${a.name}. Reach for something else.`;$('#ans').select();return}
      land(p,a,again)};
  }
  function land(p,a,again){
    stop();const pick=a?{name:a.name,tier:a.tier,pts:POINTS[a.tier]}:{name:'No answer',tier:-1,pts:0};
    if(again)g.picks[g.picks.length-1]=pick;else g.picks.push(pick);
    if(a)g.used.push(a.name);
    const last=g.picks.length===ROUNDS,can=g.reach>0&&a&&a.tier<4;
    const lines=['Everyone at the table said that one.','A solid, respectable answer.','Nice. That took a stretch.','Impressive. Most people never look up here.','Nobody else thought of that. Top shelf.'];
    frame(`<p class="step">Question ${g.picks.length} of ${ROUNDS}<span>${total()} points</span></p>
    <p class="pts" style="color:${a?color[a.tier]:'#2b1230'}">+${pick.pts}</p><h1 class="q">${a?esc(a.name):'Time ran out'}</h1><p class="lead">${a?`${SHELVES[a.tier]}. ${lines[a.tier]}`:'No book this round. On to the next.'}</p>
    <div class="btns"><button class="btn" id="next">${last?'See my shelf':'Next question'}</button>${can?`<button class="btn alt" id="reach">Reach again (${g.reach} left)</button>`:''}</div>${can?'<p class="small">Your new answer replaces this one, even if it is lower.</p>':''}`);
    $('#next').onclick=()=>last?finish():ask();$('#next').focus({preventScroll:true});
    $('#reach')?.addEventListener('click',()=>{g.reach--;ask(true)});
  }
  function finish(replay){
    stop();const t=total();
    let s=store.get('shelf.streak',{last:0,count:0});
    if(g.daily&&!replay){
      s={count:nextStreak(s.last,s.count),last:dayKey()};store.set('shelf.streak',s);
      store.set('shelf.day',{day:dayKey(),total:t,picks:g.picks,qs:g.qs.map(q=>q.q)});
    }
    const best=Math.max(t,store.get('shelf.best',0));store.set('shelf.best',best);
    const title=t>=480?'Rosh Yeshiva reach':t>=330?'Up the ladder':t>=180?'On your tiptoes':'Close to the floor';
    frame(`<h1>${title}</h1><p class="pts">${t}<small> of 600</small></p>
    <p class="status">${g.daily?`${s.count} day streak. `:'Practice game. '}Best score ${best}</p>
    <ol class="recap">${g.picks.map((p,i)=>{const rare=g.qs[i].list.filter(x=>x.tier===4),r=rare[(i*7+dayKey())%rare.length].name;return `<li><span>${g.qs[i].q}</span><b>${esc(p.name)}</b><em>${p.pts}</em>${p.tier<4?`<small>Top shelf had: ${r}</small>`:''}</li>`}).join('')}</ol>
    <div class="btns"><button class="btn" id="share">Copy my result</button><button class="btn alt" id="free">Play a practice game</button></div>`);
    const boxes=['⬜','🟥','🟧','🟩','🟦','🟪'];
    $('#share').onclick=e=>copy(e.target,`Top Shelf ${g.daily?new Date().toLocaleDateString(undefined,{month:'short',day:'numeric'}):'practice'}: ${t}/600\n${g.picks.map(p=>boxes[p.tier+1]).join('')}`);
    $('#free').onclick=()=>start(false);
  }
  intro();
}
