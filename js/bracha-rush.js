function brachaRush(){
  const ROUNDS=10,SECS=12;let mode='rishona',g,timer;
  const stop=()=>clearTimeout(timer);cleanup=()=>{stop();document.removeEventListener('keydown',keys)};
  const keys=e=>{if(/^[1-6]$/.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!e.altKey)app.querySelectorAll('.choices button:not(:disabled)')[e.key-1]?.click()};
  document.addEventListener('keydown',keys);
  const set=()=>mode==='rishona'?RISHONA:ACHARONA,key=()=>mode==='rishona'?'b':'a';
  const plate=f=>`<div class="plate">${svg('0 0 200 170',f.s,'',f.n)}</div>`;
  const frame=(food,body)=>show(`<div class="game bracha"><div class="stage">${food}</div><div class="panel">${body}</div></div>`);
  function intro(){
    stop();const b=store.get('bracha.best',{});
    frame(plate(BRACHA_FOODS[0]),`<h1>Bracha Rush</h1><p class="lead">Ten foods land on your plate. You have ${SECS} seconds for each.</p>
    <fieldset><legend>Which brachos?</legend><label><input type="radio" name="m" id="m1" value="rishona" ${mode==='rishona'?'checked':''}><span><b>Before eating</b>Hamotzi to Shehakol${b.rishona!=null?`. Best ${b.rishona}`:''}</span></label><label><input type="radio" name="m" id="m2" value="acharona" ${mode==='acharona'?'checked':''}><span><b>After eating</b>Birkas Hamazon to Borei Nefashos${b.acharona!=null?`. Best ${b.acharona}`:''}</span></label></fieldset>
    <div class="btns"><button class="btn" id="go">Start</button></div>
    <p class="small">Follows common Ashkenazi practice. After-brachos assume you ate or drank a full shiur, and each food is eaten on its own. For a real question, ask your rav.</p>`);
    $('#go').onclick=()=>{mode=$('input[name=m]:checked').value;start()};
  }
  function start(){
    /* one food for every bracha, then fill up at random */
    const k=key(),pool=shuffle(BRACHA_FOODS),first=Object.keys(set()).map(b=>pool.find(f=>f[k]===b));
    g={foods:shuffle([...first,...pool.filter(f=>!first.includes(f)).slice(0,ROUNDS-first.length)]),i:0,right:0,run:0,top:0,missed:[]};ask();
  }
  const head=()=>`<p class="step">Food ${g.i+1} of ${ROUNDS}<span>${g.run>1?`${g.run} in a row`:`${g.right} right`}</span></p>`;
  const choices=(f,pick)=>`<div class="choices">${Object.entries(set()).map(([id,n])=>`<button data-b="${id}" ${pick!==undefined?`disabled class="${id===f[key()]?'yes':id===pick?'no':''}"`:''}>${n}</button>`).join('')}</div>`;
  function ask(){
    const f=g.foods[g.i];
    frame(plate(f),`${head()}<div class="clock"><i style="animation-duration:${SECS}s"></i></div><h1 class="q">${f.n}</h1><p>${mode==='rishona'?'Which bracha comes first?':'You finished. Which bracha now?'}</p>${choices(f)}`);
    app.querySelectorAll('.choices button').forEach(b=>b.onclick=()=>answer(b.dataset.b));
    stop();timer=setTimeout(()=>answer(null),SECS*1000);
  }
  function answer(pick){
    stop();const f=g.foods[g.i],ok=pick===f[key()];
    if(ok){g.right++;g.run++;g.top=Math.max(g.top,g.run)}else{g.run=0;g.missed.push(f)}
    const why=mode==='rishona'?f.w:{bm:'Bread is followed by Birkas Hamazon.',mic:'Grain foods that are not bread are followed by Al Hamichyah.',gfn:'Wine and grape juice are followed by Al Hagafen.',pri:'It is a fruit of the seven species.',bn:'It is not bread, grain, wine or a fruit of the seven species.'}[f.a];
    frame(plate(f),`${head()}<h1 class="q" role="status">${ok?'Right':pick?'Not quite':'Time ran out'}: ${set()[f[key()]]}</h1><p class="lead">${why}</p>${choices(f,pick)}<div class="btns"><button class="btn" id="next">${g.i===ROUNDS-1?'See my score':'Next food'}</button></div>`);
    $('#next').focus({preventScroll:true});$('#next').onclick=()=>{g.i++;g.i<ROUNDS?ask():finish()};
  }
  function finish(){
    const b=store.get('bracha.best',{});b[mode]=Math.max(g.right,b[mode]||0);store.set('bracha.best',b);
    const line=g.right===10?'A clean plate':g.right>=7?'Almost a clean plate':g.right>=4?'Halfway through the buffet':'Back for seconds';
    frame(plate(g.foods.at(-1)),`<h1>${line}</h1><p class="pts">${g.right}<small> of 10</small></p><p class="status">Longest run ${g.top}. Best score ${b[mode]}</p>
    ${g.missed.length?`<h2>Worth another look</h2><ul class="missed">${g.missed.map(f=>`<li>${svg('0 0 200 170',f.s)}<span>${f.n}</span><b>${set()[f[key()]]}</b></li>`).join('')}</ul>`:''}
    <div class="btns"><button class="btn" id="go">Play again</button><button class="btn alt" id="mode">Change brachos</button><button class="btn alt" id="share">Copy my result</button></div>`);
    $('#go').onclick=start;$('#mode').onclick=intro;$('#share').onclick=e=>copy(e.target,`Bracha Rush (${mode==='rishona'?'before':'after'} eating): ${g.right}/10`);
  }
  intro();
}
