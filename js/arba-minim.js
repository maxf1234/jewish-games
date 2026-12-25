/* Arba Minim: sort sixteen words into four kinds. */
function arbaMinim(){
  cleanup=null;const COL=['#ffd23f','#7fdcb0','#9cc4ff','#e0b0f5'],SQ=['🟨','🟩','🟦','🟪'];
  const today=Math.floor(Date.UTC(...((d)=>[d.getFullYear(),d.getMonth(),d.getDate()])(new Date()))/864e5);
  let g;
  const save=()=>{if(g.daily)store.set('arba.day',{day:dayKey(),g})};
  const frame=body=>show(`<div class="arba">${body}</div>`);
  function intro(){
    const s=store.get('arba.day',{}),mine=s.day===dayKey()?s.g:null;
    frame(`${svg('0 0 200 170',MINIM,'minim')}<h1>Arba Minim</h1><p class="lead">Sixteen words, four kinds. Find the four that belong together.</p><p>Some words look like they fit in two places. You can make four mistakes.</p><div class="btns"><button class="btn" id="go">${mine?mine.over?'See today’s result':'Carry on':'Play today’s puzzle'}</button><button class="btn alt" id="free">Play a random one</button></div>`);
    $('#go').onclick=()=>{g=mine||fresh(today%ARBA.length,true);board()};
    $('#free').onclick=()=>{let i;do i=Math.floor(Math.random()*ARBA.length);while(i===today%ARBA.length);g=fresh(i,false);board()};
  }
  const fresh=(i,daily)=>({i,daily,left:shuffle(ARBA[i].flatMap(x=>x[1])),sel:[],found:[],miss:0,log:[],over:false});
  const kind=w=>ARBA[g.i].findIndex(x=>x[1].includes(w));
  function board(msg=''){
    save();
    const st=store.get('arba.streak',{last:0,count:0});
    frame(`<div class="step"><h1>Arba Minim</h1><span aria-label="${4-g.miss} mistakes left">Mistakes left <i class="lives">${[0,1,2,3].map(i=>`<b class="${i<4-g.miss?'on':''}"></b>`).join('')}</i></span></div>
    <div class="grid">${g.found.map(k=>`<div class="kind" style="background:${COL[k]}"><b>${ARBA[g.i][k][0]}</b>${ARBA[g.i][k][1].join(', ')}</div>`).join('')}
    ${g.left.map(w=>`<button class="tile ${w.length>8?'long':''}" aria-pressed="${g.sel.includes(w)}">${w}</button>`).join('')}</div>
    <p id="msg" role="status">${msg}</p>
    ${g.over?`<p class="status">${g.miss<4?`Solved with ${g.miss} ${g.miss===1?'mistake':'mistakes'}.`:'Not this time.'} ${g.daily?`${st.count} day streak. A new puzzle comes after midnight.`:''}</p><div class="btns"><button class="btn" id="share">Copy my result</button><button class="btn alt" id="back">Play another</button></div>`
    :`<div class="btns"><button class="btn" id="try" ${g.sel.length===4?'':'disabled'}>Check these four</button><button class="btn alt" id="mix">Shuffle</button><button class="btn alt" id="clear">Clear</button></div>`}`);
    app.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{const w=b.textContent,on=g.sel.includes(w);if(!on&&g.sel.length===4)return;
      g.sel=on?g.sel.filter(x=>x!==w):[...g.sel,w];b.setAttribute('aria-pressed',!on);$('#try').disabled=g.sel.length!==4;$('#msg').textContent=''});
    if(g.over){$('#back').onclick=intro;$('#share').onclick=e=>copy(e.target,`Arba Minim${g.daily?' '+new Date().toLocaleDateString(undefined,{month:'short',day:'numeric'}):''}\n${g.log.map(r=>r.map(k=>SQ[k]).join('')).join('\n')}`);return}
    $('#mix').onclick=()=>{g.left=shuffle(g.left);board()};$('#clear').onclick=()=>{g.sel=[];board()};
    $('#try').onclick=check;
  }
  function check(){
    const ks=g.sel.map(kind),row=[...ks],id=[...g.sel].sort().join();
    if(g.tried?.includes(id))return $('#msg').textContent='You already tried those four.';
    (g.tried??=[]).push(id);g.log.push(row);
    if(ks.every(k=>k===ks[0])){g.found.push(ks[0]);g.left=g.left.filter(w=>!g.sel.includes(w));g.sel=[];
      if(!g.left.length){end();return board('That is all four kinds.')}return board('Yes. Those belong together.')}
    g.miss++;const near=ks.some(k=>ks.filter(x=>x===k).length===3);
    if(g.miss===4){g.found.push(...[0,1,2,3].filter(k=>!g.found.includes(k)));g.left=[];g.sel=[];end();return board('Out of guesses. Here is how they go.')}
    board(near?'So close. Three of those belong together.':'Not those four.');
  }
  function end(){g.over=true;if(g.daily){const s=store.get('arba.streak',{last:0,count:0});store.set('arba.streak',{count:nextStreak(s.last,s.count),last:dayKey()})}}
  intro();
}
