/* Party Night. The host's browser runs the game. With server.js running, players join on phones;
   without it, teams play around one screen. */
SHOPS.party=svg('0 0 360 500',`<path d="M26 500V170h308v330z" fill="#7a3fa0" ${O}/><path d="M290 170h44v330h-44z" fill="#5f2d80"/><path d="M26 500V170h308v330z" fill="none" ${O}/><path d="M12 172h336" ${O} stroke-width="14"/>
 <path d="M70 172V96h220v76z" fill="#ff8fae" ${O}/><path d="M180 96V60" ${O}/><circle cx="180" cy="40" r="26" fill="#bdefff" ${O}/><path d="M155 34h50M158 50h44M172 16q-10 24 0 48M190 16q10 24 0 48" fill="none" ${O} stroke-width="3"/><path d="M96 144l26-26v44zM238 118q22 6 22 22t-22 22z" fill="#ffd23f" ${O} stroke-width="4"/><path d="M150 150v-34l44-8v34" fill="none" ${O}/><circle cx="142" cy="150" r="9" fill="#2b1230"/><circle cx="186" cy="142" r="9" fill="#2b1230"/>
 ${sign(200,'Party Night','#ffd23f','#2b1230')}<path d="M36 274q36 34 72 0 36 34 72 0 36 34 72 0 36 34 72 0" fill="none" ${O} stroke-width="4"/>${[72,144,216,288].map((x,i)=>`<circle cx="${x}" cy="296" r="11" fill="${['#e8412f','#ffd23f','#17a398','#ff8b2b'][i]}" ${O} stroke-width="4"/>`).join('')}
 <path d="M108 500V338h144v162z" fill="#e8412f" ${O}/><path d="M180 338v162" ${O}/><circle cx="168" cy="424" r="5" fill="#ffd23f"/><circle cx="192" cy="424" r="5" fill="#ffd23f"/><path d="M48 366h40v56H48zM272 366h40v56h-40z" fill="#ffe48a" ${O}/>`);
const PFOOD=['cholent','kugel','sushi','rugelach','seltzer','herring','kichel','yerushalmi'];
const pfood=i=>svg('0 0 200 170',FOOD_ART[PFOOD[i%8]]);
const sess={get(k){try{return JSON.parse(sessionStorage.getItem('shpiel.'+k))}catch{return null}},set(k,v){try{v?sessionStorage.setItem('shpiel.'+k,JSON.stringify(v)):sessionStorage.removeItem('shpiel.'+k)}catch{}}};
async function partyPost(path,data){
  let r;try{r=await fetch('party/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})}catch{throw new Error('No connection. Check the internet and try again.')}
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Something went wrong');return j;
}
/* A live connection that comes back by itself. Only a clear no from the server (403 or 404) counts as over. */
function partyStream(who,{message,open,trouble,over}){
  let es,wait,done=false;
  const start=()=>{es=new EventSource('party/listen?'+new URLSearchParams(who));es.onopen=()=>open?.();es.onmessage=e=>message(JSON.parse(e.data));
    es.onerror=()=>{if(done)return;trouble?.();if(es.readyState===2){clearTimeout(wait);wait=setTimeout(check,1200)}}};
  const check=async()=>{const r=await fetch('party/here',{method:'POST',body:JSON.stringify(who)}).catch(()=>null);if(done)return;if(r&&(r.status===403||r.status===404)){done=true;over()}else start()};
  /* free hosts put a site to sleep when nothing arrives for a while, which would end the party */
  const awake=setInterval(()=>fetch('party/ping').catch(()=>{}),4*60e3);
  start();return{close(){done=true;clearTimeout(wait);clearInterval(awake);es.close()}};
}
const partyServer=()=>location.protocol.startsWith('http')?fetch('party/ping').then(r=>r.json()).then(j=>j.party===true).catch(()=>false):Promise.resolve(false);
const optionTiles=(c,cls=()=>'',tag='div')=>c.options.map((o,i)=>`<${tag} class="opt o${i} ${cls(i)}" data-i="${i}"><b>${'ABCD'[i]}</b><span>${esc(o)}</span></${tag}>`).join('');

function partyNight(){
  const SECS=25;let g=null,es=null,timer=null,sending=Promise.resolve(),live=true,online=false;
  cleanup=()=>{live=false;clearInterval(timer);es?.close()};
  const keep=()=>sess.set('party.host',g);
  const frame=(body,cls='')=>show(`<div class="party ${cls}">${body}</div>`);
  const ranked=()=>[...g.players].sort((a,b)=>b.score-a.score);
  const rank=p=>1+g.players.filter(x=>x.score>p.score).length;
  const cur=()=>g.deck[g.n];
  /* What phones may see. The answer is only included once it is revealed. */
  function tell(){
    if(g.mode!=='phones')return;const c=cur(),shown=g.phase==='reveal'||g.phase==='end';
    const state={phase:g.phase,n:g.n,of:g.deck.length,...(c&&g.phase!=='end'?{q:c.q,said:c.said,options:c.options,vote:c.vote}:{}),...(shown&&g.res?{right:g.res.right}:{})};
    const each=Object.fromEntries(g.players.map(p=>[p.id,{score:p.score,rank:rank(p),of:g.players.length,food:p.food,got:shown?g.res?.points[p.id]:undefined}]));
    const msg={code:g.code,key:g.key,state,each};
    sending=sending.then(()=>partyPost('host',msg)).catch(e=>lost(e.message));
  }
  function lost(m){if(live&&!$('.oops'))$('.party')?.insertAdjacentHTML('afterbegin',`<p class="oops" role="alert">${esc(m)}</p>`)}
  function connect(){
    es=partyStream({code:g.code,key:g.key},{open:()=>$('.oops')?.remove(),trouble:()=>lost('Connection dropped. Trying again.'),
      over:()=>{$('.oops')?.remove();lost('This party has closed. Open Party Night again to start a new one.');sess.set('party.host',null)},
      message:m=>{const p=g.players.find(x=>x.id===m.id);
      const add=x=>g.players.push({id:x.id,name:x.name,food:g.players.length%8,score:0,on:x.on??false});
      if(m.type==='players'){for(const x of m.players){const have=g.players.find(y=>y.id===x.id);have?have.on=x.on:add(x)}g.players=g.players.filter(y=>m.players.some(x=>x.id===y.id))}
      else if(m.type==='join'&&!p)add(m);
      else if(m.type==='on'&&p){p.on=true;tell()}
      else if(m.type==='off'&&p)p.on=false;
      else if(m.type==='answer'&&p&&g.phase==='ask'&&m.round===g.n&&!g.answers[p.id]&&Number.isInteger(m.i)&&m.i>=0&&m.i<cur().options.length)g.answers[p.id]={i:m.i,ms:Date.now()-g.asked};
      else return;
      keep();if(g.phase==='lobby')lobby();else if(g.phase==='ask'){count();allIn()}}});
  }
  async function intro(){
    const old=sess.get('party.host');
    frame(`<div class="setup"><h1>Party Night</h1><p class="lead">One big screen, one host, and a room full of people who are sure they know the answer.</p>
      ${old?`<div class="btns"><button class="btn" id="resume">Carry on with your party${old.code?` (${old.code})`:''}</button></div>`:''}
      <form id="f"><fieldset><legend>How are you playing?</legend>
      <label><input type="radio" name="m" id="m-phones" value="phones" disabled><span><b>Everyone joins on a phone</b><em id="why">Checking for the party server</em></span></label>
      <label><input type="radio" name="m" id="m-teams" value="teams" checked><span><b>Teams around one screen</b>No phones needed. The host marks who got it right</span></label></fieldset>
      <div id="teams" class="teams"></div>
      <fieldset class="topics"><legend>Topics</legend>${Object.entries(PARTY_TOPICS).map(([k,n])=>`<label><input type="checkbox" name="t" id="t-${k}" value="${k}" checked><span>${n}</span></label>`).join('')}</fieldset>
      <fieldset class="topics"><legend>Questions</legend>${[5,10,15].map(n=>`<label><input type="radio" name="n" id="n-${n}" value="${n}" ${n===10?'checked':''}><span>${n}</span></label>`).join('')}</fieldset>
      <div id="voteopt" hidden><fieldset><label><input type="checkbox" id="votes" checked><span><b>Mix in “most likely to” votes</b>Friendly ones, about the players. Needs at least three people</span></label></fieldset></div>
      <p id="msg" role="alert"></p><div class="btns"><button class="btn">Open the party</button><a class="btn alt" href="#join">Join someone else’s</a></div></form></div>`);
    let names=['Team Cholent','Team Kugel','Team Sushi'];
    const teams=()=>{$('#teams').innerHTML=`<p><b>Teams</b></p>${names.map((n,i)=>`<div>${pfood(i)}<input id="team-${i}" aria-label="Team ${i+1} name" maxlength="18" value="${esc(n)}"></div>`).join('')}<div class="btns">${names.length<6?'<button type="button" class="btn alt" id="more">Add a team</button>':''}${names.length>2?'<button type="button" class="btn alt" id="less">Remove one</button>':''}</div>`;
      app.querySelectorAll('#teams input').forEach((x,i)=>x.oninput=()=>names[i]=x.value);
      $('#more')?.addEventListener('click',()=>{names.push('Team '+['Cholent','Kugel','Sushi','Rugelach','Seltzer','Herring'][names.length]);teams()});$('#less')?.addEventListener('click',()=>{names.pop();teams()})};teams();
    const sync=()=>{const ph=$('#m-phones').checked;$('#teams').hidden=ph;$('#voteopt').hidden=!ph};
    app.querySelectorAll('[name=m]').forEach(x=>x.onchange=sync);
    $('#resume')?.addEventListener('click',()=>{g=old;if(g.mode==='phones')connect();draw()});
    $('#f').onsubmit=async e=>{e.preventDefault();const topics=[...app.querySelectorAll('[name=t]:checked')].map(x=>x.value);
      if(!topics.length)return $('#msg').textContent='Pick at least one topic.';
      const mode=$('[name=m]:checked').value,deck=partyDeck(topics,+$('[name=n]:checked').value);
      g={mode,topics,deck,n:-1,phase:'lobby',answers:{},res:null,votes:$('#votes').checked,players:[]};
      if(mode==='teams'){g.players=names.map((n,i)=>({id:'t'+i,name:n.trim()||'Team '+(i+1),food:i,score:0,on:true}));return next()}
      try{Object.assign(g,await partyPost('create',{}))}catch(err){if($('#msg'))$('#msg').textContent=err.message;return}
      if(!live)return;keep();connect();lobby()};
    online=await partyServer();if(!live||g||!$('#why'))return;
    if(online){$('#m-phones').disabled=false;$('#m-phones').checked=true;$('#why').textContent='Up to 60 players. They scan a code and pick a name';sync()}
    else $('#why').textContent='Not available here. It works once the site is running with its party server';
  }
  const draw=()=>({lobby,ask,reveal,end:finish})[g.phase]();
  function lobby(){
    const url=location.origin+location.pathname+'#join-'+g.code,qr=qrcode(0,'M');qr.addData(url);qr.make();const n=qr.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))d+=`M${x+3} ${y+3}h1v1h-1z`;
    frame(`<div class="lobby"><div class="ticket"><svg viewBox="0 0 ${n+6} ${n+6}" role="img" aria-label="QR code to join" shape-rendering="crispEdges"><path d="M0 0h${n+6}v${n+6}H0z" fill="#fff"/><path d="${d}" fill="#000"/></svg><div><p>Scan it, or go to <b>${esc(location.host)}</b>, open Party Night and type</p><p class="code">${g.code}</p></div></div>
      <h1>${g.players.length?`${g.players.length} ${g.players.length===1?'person is':'people are'} here`:'Waiting for the first guest'}</h1><ul class="guests">${g.players.map(p=>`<li><button data-kick="${p.id}" class="${p.on?'':'away'}" aria-label="Remove ${esc(p.name)}" title="Tap to remove">${pfood(p.food)}${esc(p.name)}</button></li>`).join('')}</ul>
      ${g.players.length?'<p>Wrong name on the list? Tap it to remove it.</p>':''}<div class="btns"><button class="btn" id="go" ${g.players.length?'':'disabled'}>Start the party</button><button class="btn alt" id="quit">Cancel</button></div></div>`);
    app.querySelectorAll('[data-kick]').forEach(b=>b.onclick=()=>{const id=b.dataset.kick;g.players=g.players.filter(p=>p.id!==id);keep();partyPost('host',{code:g.code,key:g.key,kick:id}).catch(e=>lost(e.message));lobby()});
    $('#go').onclick=next;$('#quit').onclick=quit;
  }
  function quit(){clearInterval(timer);es?.close();es=null;if(g?.mode==='phones')partyPost('host',{code:g.code,key:g.key,end:true}).catch(()=>{});g=null;sess.set('party.host',null);intro()}
  function next(){
    g.n++;g.answers={};g.res=null;
    if(g.n>=g.deck.length){g.n=g.deck.length-1;g.phase='end';keep();tell();return finish()}
    if(g.mode==='phones'&&g.votes&&g.n%4===3&&g.players.length>2)g.deck[g.n]=voteCard(g.players.map(p=>p.name));
    g.phase='ask';g.asked=Date.now();keep();tell();ask();
  }
  const head=right=>`<div class="bar-top"><span>Question ${g.n+1} of ${g.deck.length}</span><span>${right}</span></div>`;
  const question=c=>`<div class="bigq">${c.art?svg('0 0 200 170',BRACHA_FOODS.find(f=>f.n===c.art).s):''}<div>${c.said?`<p>${esc(c.q)}</p><h1>${esc(c.said)}</h1>`:`<h1>${esc(c.q)}</h1>`}${c.vote?'<p>Points for agreeing with the room.</p>':''}</div></div>`;
  function ask(){
    const c=cur(),ph=g.mode==='phones',left=Math.max(0,SECS*1000-(Date.now()-g.asked));
    frame(`${head(ph?`<b id="count"></b>${g.code}`:'')}${ph?`<div class="clock"><i style="animation-duration:${SECS}s;animation-delay:-${SECS-left/1000}s"></i></div>`:''}${question(c)}<div class="opts4">${optionTiles(c)}</div>
      <div class="btns"><button class="btn" id="show">Show the answer</button></div>`,'on');
    $('#show').onclick=reveal0;scrollTo(0,0);clearInterval(timer);
    if(ph){count();timer=setInterval(()=>{if(Date.now()-g.asked>=SECS*1000)reveal0()},250)}
  }
  function count(){const e=$('#count');if(e)e.textContent=`${Object.keys(g.answers).length} of ${g.players.filter(p=>p.on||g.answers[p.id]).length} answered. `}
  function allIn(){const on=g.players.filter(p=>p.on);if(on.length&&on.every(p=>g.answers[p.id]))reveal0()}
  function reveal0(){
    clearInterval(timer);if(g.phase!=='ask')return;g.phase='reveal';
    if(g.mode==='phones'){g.res=scoreCard(cur(),g.answers,SECS*1000);for(const p of g.players)p.score+=g.res.points[p.id]||0}
    else g.res={right:[cur().right],points:{}};
    keep();tell();reveal();
  }
  function reveal(){
    const c=cur(),ph=g.mode==='phones',last=g.n===g.deck.length-1;
    frame(`${head(ph?g.code:'')}${question(c)}<div class="opts4">${c.options.map((o,i)=>`<div class="opt o${i} ${g.res.right.includes(i)?'yes':'dim'}"><b>${'ABCD'[i]}</b><span>${esc(o)}</span>${ph?`<em>${g.res.counts[i]}</em>`:''}</div>`).join('')}</div>${c.where?`<p class="where">${esc(c.where)}</p>`:''}
      ${ph?`<ol class="board">${ranked().slice(0,5).map(p=>`<li>${pfood(p.food)}<span>${esc(p.name)}</span><small>${g.res.points[p.id]?'+'+g.res.points[p.id]:''}</small><b>${p.score}</b></li>`).join('')}</ol>`
      :`<h2>Who got it right?</h2><div class="who">${g.players.map(p=>`<button data-t="${p.id}" aria-pressed="${!!g.res.points[p.id]}">${pfood(p.food)}<span>${esc(p.name)}</span><b>${p.score}</b></button>`).join('')}</div>`}
      <div class="btns"><button class="btn" id="next">${last?'See who won':'Next question'}</button></div>`,'on');
    scrollTo(0,0);
    app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const p=g.players.find(x=>x.id===b.dataset.t),on=!g.res.points[p.id];g.res.points[p.id]=on?100:0;p.score+=on?100:-100;b.setAttribute('aria-pressed',on);b.querySelector('b').textContent=p.score;keep()});
    $('#next').onclick=next;
  }
  function finish(){
    clearInterval(timer);const r=ranked(),top=r.slice(0,3),win=r.filter(p=>p.score===r[0]?.score);
    const steps=[top[1],top[0],top[2]].filter(Boolean);
    frame(`<h1>${!r.length?'Everybody left':win.length>1?'It is a tie':`${esc(r[0].name)} ${g.mode==='teams'?'win':'wins'}`}</h1><p class="lead">${win.length>1?`${win.map(p=>esc(p.name)).join(' and ')}. Settle it over kugel.`:'Everybody else says it was the timer.'}</p>
      <div class="podium">${steps.map(p=>{const k=Math.min(3,rank(p));return `<div class="p${k}">${pfood(p.food)}<span>${esc(p.name)}</span><b>${p.score}</b><i>${k}</i></div>`}).join('')}</div>
      ${r.length>3?`<ol class="board" start="4">${r.slice(3,10).map(p=>`<li>${pfood(p.food)}<span>${esc(p.name)}</span><b>${p.score}</b></li>`).join('')}</ol>`:''}
      <div class="btns"><button class="btn" id="again">Same people, new questions</button><button class="btn alt" id="quit">End the party</button></div>`,'on end');
    scrollTo(0,0);$('#quit').onclick=quit;
    $('#again').onclick=()=>{g.deck=partyDeck(g.topics,g.deck.length);g.n=-1;for(const p of g.players)p.score=0;next()};
  }
  intro();
}

/* The phone side */
function partyJoin(code=''){
  let me=sess.get('party.me'),es=null,locked=sess.get('party.lock');cleanup=()=>es?.close();
  if(me&&code&&me.code!==code)me=null;
  const frame=(b,c='')=>show(`<div class="party phone ${c}">${b}</div>`);
  function form(note=''){
    frame(`<form id="f" class="setup"><h1>Join the party</h1><p class="lead">The code is on the big screen.</p><label for="code">Code</label><input id="code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="4" value="${esc(code)}"><label for="name">Your name</label><input id="name" autocomplete="off" maxlength="14"><p id="msg" role="alert">${esc(note)}</p><div class="btns"><button class="btn">Go in</button></div><p class="small">A nickname is fine. It is forgotten when the party ends.</p></form>`);
    $(code?'#name':'#code').focus({preventScroll:true});
    $('#f').onsubmit=async e=>{e.preventDefault();const b=$('#f .btn');b.disabled=true;try{me=await partyPost('join',{code:$('#code').value.trim(),name:$('#name').value});sess.set('party.me',me);sess.set('party.lock',locked=null);listen()}catch(err){if($('#msg'))$('#msg').textContent=err.message;b.disabled=false}};
  }
  const out=note=>{es?.close();me=null;sess.set('party.me',null);sess.set('party.lock',null);form(note)};
  function listen(){
    wait('You are in','Look at the big screen.');
    es=partyStream({code:me.code,id:me.id,key:me.key},{over:()=>out('That party is over.'),message:m=>{if(m.type==='gone')return out('The party is over. Thanks for playing.');if(m.type==='state')draw(m.state,m.me||{})}});
  }
  const wait=(t,s,x='',c='')=>frame(`<div class="note" role="status">${x}<h1>${esc(t)}</h1><p class="lead">${esc(s)}</p></div><p class="mine">${esc(me.name)}</p>`,c);
  const nth=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
  let drawn='';
  function draw(s,m){
    const sig=s.phase+s.n+(s.phase==='ask'?s.q+s.options:'')+(s.phase==='lobby'?'':m.score);if(sig===drawn&&s.phase==='ask')return;drawn=sig;
    const pic=pfood(m.food||0);
    if(s.phase==='lobby'){sess.set('party.lock',locked=null);return wait('You are in',`Look at the big screen. You are the ${PFOOD[m.food||0]==='yerushalmi'?'Yerushalmi kugel':PFOOD[m.food||0]}.`,pic)}
    if(s.phase==='ask'){const id=s.n+s.q;if(locked===id)return wait('Locked in','No changing your mind now.',pic);
      frame(`<div class="bar-top"><span>Question ${s.n+1} of ${s.of}</span><span>${m.score||0}</span></div><p class="lead">${s.said?esc(s.said):esc(s.q)}</p><div class="opts4">${optionTiles(s,()=>'','button')}</div><p id="msg" role="alert"></p>`,'on');scrollTo(0,0);
      app.querySelectorAll('.opt').forEach(b=>b.onclick=async()=>{app.querySelectorAll('.opt').forEach(x=>x.disabled=true);
        try{await partyPost('answer',{code:me.code,id:me.id,key:me.key,round:s.n,i:+b.dataset.i});sess.set('party.lock',locked=id);if(drawn===sig)wait('Locked in',`You said ${s.options[+b.dataset.i]}.`,pic)}
        catch(err){if($('#msg'))$('#msg').textContent=err.message;app.querySelectorAll('.opt').forEach(x=>x.disabled=false)}});return}
    if(s.phase==='reveal')return wait(m.got?`+${m.got}`:s.vote?'Not this time':m.got===0?'Not quite':'Too slow',`${s.right?.length&&!s.vote?`It was ${s.options[s.right[0]]}. `:''}You are ${nth(m.rank)} of ${m.of} with ${m.score}.`,pic,m.got?'good':'bad');
    if(s.phase==='end'){sess.set('party.lock',locked=null);wait(m.rank===1?'You won':`You came ${nth(m.rank)}`,`${m.score} points. ${m.rank===1?'Try to be humble about it.':'You were robbed.'}`,pic,m.rank===1?'good':'')}
  }
  me?listen():partyServer().then(ok=>{if($('.party'))return;ok?form():frame(`<div class="setup"><h1>Join the party</h1><p class="lead">Joining by phone is not available here yet. It needs the site’s party server.</p><div class="btns"><a class="btn" href="#party-night">Play around one screen</a></div></div>`)});
  if(!me)app.innerHTML='';
}
