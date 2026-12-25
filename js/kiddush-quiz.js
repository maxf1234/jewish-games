function kiddushQuiz(){
  cleanup=null;let picks=[];
  const names=Object.keys(FOODS);
  const table=()=>`<div class="spread">${names.map(f=>svg('0 0 200 170',FOOD_ART[f])).join('')}</div>`;
  const frame=(art,body)=>show(`<div class="game quiz"><div class="stage">${art}</div><div class="panel">${body}</div></div>`);
  function intro(){picks=[];
    frame(table(),`<h1>Which kiddush food are you?</h1><p class="lead">Seven questions. Eight foods. One of them is petty about seating.</p><div class="btns"><button class="btn" id="go">Start the quiz</button></div><p class="small">Results are for entertainment and should not affect shidduchim.</p>`);
    $('#go').onclick=ask}
  function ask(){const i=picks.length,q=QUESTIONS[i];
    frame(table(),`<p class="step">Question ${i+1} of ${QUESTIONS.length}${i?'<button id="back">Back</button>':''}</p><h1 class="q" tabindex="-1">${q.q}</h1><div class="opts">${q.o.map((o,k)=>`<button data-k="${k}">${o[0]}</button>`).join('')}</div>`);
    $('h1').focus({preventScroll:true});
    app.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{picks.push(+b.dataset.k);picks.length<QUESTIONS.length?ask():result(scoreQuiz(picks))});
    $('#back')?.addEventListener('click',()=>{picks.pop();ask()})}
  function result(id){const f=FOODS[id];store.set('kiddush.food',id);
    frame(`<div class="hero-food" style="background:${f.c}">${svg('0 0 200 170',FOOD_ART[id],'',f.name)}</div>`,`<p class="step">You are</p><h1>${f.name}</h1><p class="lead"><b>${f.line}</b></p><p>${f.text}</p><p class="status">Sits well next to: ${FOODS[f.match].name}</p><div class="btns"><button class="btn" id="share">Copy my result</button><button class="btn alt" id="go">Take it again</button></div>
    <h2>Who else is at the table</h2><div class="others">${names.filter(n=>n!==id).map(n=>`<div>${svg('0 0 200 170',FOOD_ART[n])}${FOODS[n].name}</div>`).join('')}</div>`);
    $('h1').tabIndex=-1;$('h1').focus({preventScroll:true});
    $('#go').onclick=intro;$('#share').onclick=e=>copy(e.target,`I am ${f.name}. ${f.line}\nWhich kiddush food are you?`)}
  intro();
}
