function movingDay(){
  let a={},step=0,busy=0,seen=0,picked=null,rank=[];
  const N=MOVE_QS.length,timers=[],later=(f,ms)=>timers.push(setTimeout(f,ms));
  cleanup=()=>timers.forEach(clearTimeout);
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const done=()=>MOVE_QS.slice(0,step).filter(q=>q.id in a);
  const boxes=()=>{const q=quilt(a);return MOVE_QS.map((x,i)=>x.id in a?q[i]:null).filter(x=>x!==null)};
  const yours=()=>quilt(a);
  function frame(){show(`<div class="game moving"><div class="stage"><div class="land"></div><div class="rig"></div><div class="post"></div></div><div class="panel"></div></div>`)}
  const panel=(html,focus='h1')=>{const p=$('.moving .panel');p.innerHTML=html;p.classList.remove('in');void p.offsetWidth;p.classList.add('in');const h=p.querySelector(focus);if(h){h.tabIndex=-1;h.focus({preventScroll:true})}if(innerWidth<821)scrollTo(0,0)};
  const rig=()=>$('.rig').innerHTML=truck(boxes());
  const look=(x=a,label)=>$('.land').innerHTML=scenery(x,label);
  /* Drive: the next street slides in from the right while the wheels turn */
  function drive(x,then,label){
    const land=$('.land'),st=$('.moving .stage');rig();
    if(calm){look(x,label);then();return}
    busy=1;land.innerHTML=land.innerHTML+scenery(x,label);st.classList.add('go');
    later(()=>{busy=0;st.classList.remove('go');look(x,label);then()},950);
  }
  function intro(){
    a={};step=0;seen=0;picked=null;frame();
    look({weather:3,window:'trees',home:'house',shuls:[1,3],people:3,food:3},'A moving truck on a quiet street with houses and two shuls');rig();
    const was=TOWNS.find(t=>t.id===store.get('move.town',''));
    panel(`<h1>Where should you actually live?</h1><p class="lead">Pack the truck, one box at a time. It stops in one of ${TOWNS.length} real communities in America, Britain and Australia.</p><p>${N} questions, then a road sign. No two towns have the same quilt.</p>${was?`<p class="status">Last time it stopped in ${esc(was.n)}</p>`:''}<div class="btns"><button class="btn" id="go">Start packing</button><button class="btn alt" id="all">See all ${TOWNS.length} towns</button></div><p class="small">For fun. Please visit for a Shabbos before you sell the house.</p>`);
    $('#go').onclick=()=>ask();$('#all').onclick=()=>list();
  }
  const tile=(q,art,cls='')=>`<div class="tiles ${cls}">${q.o.map((o,i)=>`<button data-i="${i}">${art(o,i)}<span>${o[1]}</span></button>`).join('')}</div>`;
  const win1=v=>`<svg class="art" viewBox="0 0 200 150" aria-hidden="true"><svg x="8" y="8" width="184" height="126" viewBox="0 230 700 300" preserveAspectRatio="xMidYMax slice"><path d="M0 0h700v700H0z" fill="#cfeefb"/>${VIEWS[v]}</svg><path d="M8 8h184v126H8zM100 8v126M8 70h184" fill="none" stroke="#2b1230" stroke-width="6"/><path d="M2 137h196" stroke="#2b1230" stroke-width="10" stroke-linecap="round"/></svg>`;
  const folk=n=>`<svg class="art" viewBox="0 0 200 110" aria-hidden="true">${[...Array([1,3,6,11,18][n-1])].map((_,i,l)=>{const per=Math.min(l.length,6),row=i/6|0;return person({x:100-per*15+(i%6)*30-8,y:l.length>11?row*22:l.length>6?12+row*24:28,s:.5,coat:['#2f5fd0','#e8412f','#17a398','#7a3fa0','#ffd23f'][(i*3)%5],skirt:i%2===1,hat:i%2?'none':'kippah',beard:i%4===2,style:['long','bob','pony'][(i>>1)%3]})}).join('')}</svg>`;
  const bus=i=>{const w=[0,54,96,120,120][i],k=[0,1,1,2,3][i];return`<svg class="art" viewBox="0 0 260 74" aria-hidden="true"><path d="M4 66h252" stroke="#2b1230" stroke-width="5" stroke-linecap="round"/>${k?[...Array(k)].map((_,j)=>{const W=k===1?w:w*(k===2?.92:.62),x=130-(W*k+8*(k-1))/2+j*(W+8);return`<path d="M${x} 58V20q0-8 8-8h${W-18}q8 0 10 14l2 32z" fill="${['#ffd23f','#ff8b2b','#ffe48a'][j]}" ${Q}/>${[...Array(Math.max(1,Math.floor((W-20)/20)))].map((_,m)=>`<path d="M${x+9+m*20} 22h12v13h-12z" fill="#fff" ${Q} stroke-width="3"/>`).join('')}<circle cx="${x+15}" cy="58" r="8" fill="#2b1230"/><circle cx="${x+W-14}" cy="58" r="8" fill="#2b1230"/>`}).join(''):`<path d="M130 64V22" ${Q} stroke-width="6"/><path d="M106 8h48v24h-48z" fill="#fff" ${Q}/><path d="M116 20h28" ${Q}/>`}</svg>`};
  const RIDE={walk:'<path d="M16 58V28q10 8 22 0l20 16q10 7 30 8 14 2 14 12H16z" fill="#e8412f"/><path d="M14 64h90" stroke="#fff" stroke-width="5"/><path d="M12 66h94M46 36l-7 7M55 43l-7 7"/>',subway:'<path d="M22 60V20q0-10 12-10h52q12 0 12 10v40z" fill="#2f5fd0"/><path d="M32 20h56v18H32z" fill="#bdefff"/><circle cx="36" cy="50" r="4" fill="#ffd23f"/><circle cx="84" cy="50" r="4" fill="#ffd23f"/><path d="M30 60l-8 10M90 60l8 10"/>',train:'<path d="M8 58V24h70q30 6 34 34z" fill="#17a398"/><path d="M18 32h16v12H18zM42 32h16v12H42zM66 32h16l12 12H66z" fill="#fff"/><path d="M4 66h112"/>',drive:'<path d="M10 56V40l18-4 12-20h36l16 20 18 4v16z" fill="#ffd23f"/><path d="M46 22h12v14H38zM64 22h10l10 14H64z" fill="#fff"/><circle cx="34" cy="58" r="9" fill="#2b1230"/><circle cx="86" cy="58" r="9" fill="#2b1230"/>',remote:'<path d="M28 12h64v38H28z" fill="#bdefff"/><path d="M14 60h92l-10-10H24z" fill="#fff"/><path d="M50 32q10 10 20 0" fill="none"/>'};
  const ride=v=>`<svg class="art" viewBox="0 0 120 74" aria-hidden="true"><g ${Q}>${RIDE[v]}</g></svg>`;
  const slider=(q,cls,words)=>`<div class="slide ${cls}"><output for="sl">${words(3)}</output><input type="range" id="sl" min="1" max="5" step="1" value="3" aria-label="${q.q}"><div class="btns"><button class="btn" id="ok">Pack it</button></div></div>`;
  const WIDGET={
    signs:q=>`<div class="arrows">${q.o.map((o,i)=>`<button data-i="${i}" class="a${i}"><b>${o[1]}</b><small>${o[2]}</small></button>`).join('')}</div>`,
    dial:q=>slider(q,'heat',v=>q.o[v-1][1]),
    price:q=>slider(q,'cash',v=>{const m=MONEY[a.road||'US'][v-1];return m[0].toUpperCase()+m.slice(1)}),
    doors:q=>tile(q,(o,i)=>`<svg class="art" viewBox="-62 -126 124 130" aria-hidden="true">${TOWN_ART.shul.replace('#17a398',QC[i])}</svg>`,'three')+'<div class="btns"><button class="btn" id="ok" disabled>Pack them</button></div>',
    crowd:q=>tile(q,o=>folk(o[0]),'wide'),
    homes:q=>tile(q,o=>`<svg class="art" viewBox="${o[0]==='highrise'?'-100 -202 200 206':o[0]==='bigyard'?'-104 -128 220 132':'-90 -128 180 132'}" aria-hidden="true">${HOMES[o[0]]}</svg>`),
    window:q=>tile(q,o=>win1(o[0]),'four'),
    plates:q=>`<div class="plates">${[1,2,3,4,5].map(i=>`<button data-n="${i}" aria-label="${q.o[i][1]}" aria-pressed="false"><svg class="art" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="35" fill="#fff" ${Q}/><g class="grub">${[`<path d="M18 28q22-16 44 0L40 62z" fill="#ffd23f" ${Q}/><circle cx="35" cy="34" r="4" fill="#e8412f"/><circle cx="44" cy="44" r="4" fill="#e8412f"/>`,`<path d="M18 38q22-26 44 0zM18 52h44q-4 10-22 10t-22-10z" fill="#c9772f" ${Q}/><path d="M16 45h48" stroke="#5bb04a" stroke-width="7" stroke-linecap="round"/>`,`<g ${Q} fill="#fff"><circle cx="30" cy="34" r="12"/><circle cx="50" cy="46" r="12"/></g><circle cx="30" cy="34" r="5" fill="#ff8b2b"/><circle cx="50" cy="46" r="5" fill="#5bb04a"/>`,`<path d="M20 34h40v24q-20 8-40 0z" fill="#e8412f" ${Q}/><path d="M26 34q-2-14 14-14t14 14z" fill="#ffe48a" ${Q}/>`,`<path d="M18 46q0-20 22-20t22 20z" fill="#ffb27a" ${Q}/><path d="M14 47h52" ${Q} stroke-width="7"/><path d="M28 36l4 6M40 32v8M52 36l-4 6" ${Q} stroke-width="3"/>`][i-1]}</g></svg></button>`).join('')}</div><output class="say">${q.o[0][1]}</output><div class="btns"><button class="btn" id="ok">Pack it</button></div>`,
    buses:q=>tile(q,(o,i)=>bus(i),'wide'),
    night:q=>`<div class="nite"><svg class="art" viewBox="0 0 400 60" aria-hidden="true"><circle cx="350" cy="30" r="20" fill="#ffe48a"/><circle cx="341" cy="24" r="17" fill="#2b1a4d"/>${[30,90,140,200,250,296].map((x,i)=>`<circle class="star" style="animation-delay:${i*.3}s" cx="${x}" cy="${14+i*23%34}" r="3" fill="#fff"/>`).join('')}</svg><div class="opts">${q.o.map((o,i)=>`<button data-i="${i}">${o[1]}</button>`).join('')}</div></div>`,
    keys:q=>tile(q,o=>ride(o[0])),
    stones:q=>`<div class="stones">${q.o.map((o,i)=>`<button data-i="${i}" class="s${i}">${o[1]}</button>`).join('')}</div>`
  };
  function ask(){
    const q=MOVE_QS[step];
    panel(`<p class="step">Box ${step+1} of ${N}<button id="back">${step?'Back':'Start over'}</button></p><h1 class="q">${q.q}</h1>${q.sub?`<p>${q.sub}</p>`:''}${WIDGET[q.k](q)}<button class="skip" id="skip">Doesn’t matter to me</button>`);
    const p=$('.panel'),each=(s,f)=>p.querySelectorAll(s).forEach(f);
    $('#back').onclick=()=>{if(busy)return;if(!step)return intro();step--;delete a[MOVE_QS[step].id];look();rig();ask()};
    $('#skip').onclick=()=>pack(null);
    if(q.k==='doors'){
      const on=new Set();each('[data-i]',b=>{b.setAttribute('aria-pressed',false);b.onclick=()=>{const v=q.o[b.dataset.i][0];on.has(v)?on.delete(v):on.size<q.max&&on.add(v);b.setAttribute('aria-pressed',on.has(v));$('#ok').disabled=!on.size;look({...a,shuls:[...on].sort()})}});
      $('#ok').onclick=()=>pack([...on].sort());
    }else if(q.k==='plates'){
      let n=0;each('[data-n]',b=>b.onclick=()=>{const v=+b.dataset.n;n=n===v?v-1:v;each('[data-n]',x=>x.setAttribute('aria-pressed',+x.dataset.n<=n));$('.say').textContent=q.o[n][1];look({...a,food:n})});
      $('#ok').onclick=()=>pack(n);
    }else if($('#sl')){
      const s=$('#sl'),set=()=>{const v=+s.value,t=q.k==='price'?MONEY[a.road||'US'][v-1]:q.o[v-1][1];$('output').textContent=t[0].toUpperCase()+t.slice(1);s.setAttribute('aria-valuetext',t);$('.slide').style.setProperty('--v',v);if(q.id==='weather')look({...a,weather:v})};
      s.oninput=set;set();$('#ok').onclick=()=>pack(+s.value);
    }else each('[data-i]',b=>b.onclick=()=>pack(q.o[b.dataset.i][0]));
  }
  function pack(v){
    if(busy)return;const q=MOVE_QS[step];
    a[q.id]=v;step++;
    drive(a,()=>{if(step<N)return ask();rank=moveRank(a,TOWNS);seen=0;clues()});
  }
  /* The last turn: signs from the closest towns, so near-identical neighbours can still be told apart */
  function clues(){
    const four=shuffle(rank.slice(seen,seen+4),seeded(seen+TOWNS.indexOf(rank[0].t)));
    panel(`<p class="step">Last turn<button id="back">Back</button></p><h1 class="q">Which sign makes you pull over?</h1><p>The truck is close. One of these is true of each town nearby.</p><div class="clues">${four.map((r,i)=>`<button data-i="${i}">${esc(r.t.clue)}</button>`).join('')}</div><button class="skip" id="skip">${seen<8?'None of these. Keep driving':'None of these. Just pick for me'}</button>`);
    $('#back').onclick=()=>{if(busy)return;step--;delete a[MOVE_QS[step].id];look();rig();ask()};
    $('.panel').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(!busy)arrive(four[b.dataset.i].t)});
    $('#skip').onclick=()=>{if(busy)return;if(seen>=8)return arrive(rank[0].t);seen+=4;drive(a,clues)};
  }
  function arrive(t){picked=t;store.set('move.town',t.id);rank=moveRank(a,TOWNS);drive(townAnswers(t),()=>town(t,true),`A street in ${t.n}`)}
  const flag={US:'America',UK:'Britain',AU:'Australia'};
  const yn=v=>v==='disputed'?'There is one. Ask your rav':v===true?'Yes':v===false?'No':'We couldn’t confirm';
  const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return''}};
  function town(t,mine){
    const ta=townAnswers(t),tq=quilt(ta),yq=yours(),same=MOVE_QS.filter((q,i)=>yq[i]>=0&&moveGap(q,a[q.id],t)<.01).length,of=yq.filter(n=>n>=0).length;
    const fit=mine?rank.find(r=>r.t===t):null,near=moveRank(ta,TOWNS).filter(r=>r.t!==t);
    const others=mine?rank.filter(r=>r.t!==t).slice(0,3):near.slice(0,3);
    const abroad=mine?rank.find(r=>r.t!==t&&r.t.c!==t.c&&!others.includes(r)):near.find(r=>r.t.c!==t.c&&!others.includes(r)),worst=(mine?rank:near).at(-1);
    const lab=(q,i)=>{const v=ta[q.id];return q.id==='shuls'?v.map(x=>['Chassidishe','Yeshivish','Chabad','Modern Orthodox','Sephardi','Traditional'][x]).join(', '):q.id==='budget'?MONEY[t.c][v-1]:q.o[tq[i]]?.[1]};
    const go=(r,why)=>r?`<li><button data-t="${r.t.id}">${quiltArt(quilt(townAnswers(r.t)))}<span><b>${esc(r.t.n)}</b><small>${why||esc(r.t.w)}</small></span></button></li>`:'';
    $('.post').innerHTML=townSign(t.n,t.w);$('.moving').classList.add('there');
    panel(`${mine?'<p class="step">Unpack. You live in</p>':'<p class="step">Visiting<button id="back">All towns</button></p>'}<h1>${esc(t.n)}</h1><p class="townof">${esc(t.w)}${t.c==='US'?'':', '+flag[t.c]}</p><p class="lead"><b>${esc(t.line)}</b></p>
      <ul class="known"><li>${esc(t.clue)}</li>${t.k.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>
      <dl class="facts">${t.pop?`<div><dt>How many</dt><dd>${esc(t.pop)}</dd></div>`:''}<div><dt>A family house, roughly</dt><dd>${MONEY[t.c][t.p-1]}</dd></div><div><dt>Eruv</dt><dd>${yn(t.e)}</dd></div><div><dt>Mikvah</dt><dd>${yn(t.mk)}</dd></div><div><dt>Lately</dt><dd>${{growing:'Growing',steady:'Holding steady',shrinking:'Getting smaller'}[t.tr]}</dd></div></dl>
      ${mine?`<div class="btns"><button class="btn" id="share">Copy my result</button><button class="btn alt" id="go">Pack again</button></div>`:''}
      <h2>${mine?'How the truck worked it out':'Its quilt'}</h2>${mine?`<p>${fit.fit>.995?'A perfect fit.':`${same} of your ${of} patches match exactly, and you are a ${Math.round(fit.fit*100)}% fit overall.`} Each patch is one answer.</p><div class="pair"><figure>${quiltArt(yq,'Your quilt')}<figcaption>Yours</figcaption></figure><figure>${quiltArt(tq,`The quilt of ${t.n}`)}<figcaption>${esc(t.n)}</figcaption></figure></div>`:`<p>Twelve patches, one for each question. No other town has this set.</p><div class="pair">${quiltArt(tq,`The quilt of ${t.n}`)}</div>`}
      <details><summary>Read the quilt</summary><ol class="legend">${MOVE_QS.map((q,i)=>`<li>${mine&&yq[i]>=0?`<i class="${moveGap(q,a[q.id],t)<.01?'y':'n'}">${moveGap(q,a[q.id],t)<.01?'Match':'Different'}</i>`:''}<svg viewBox="-2 -2 44 44" class="art" aria-hidden="true">${patch(tq[i],0,0)}</svg><span><small>${q.q}</small>${esc(lab(q,i)??'')}</span></li>`).join('')}</ol></details>
      <h2>${mine?'Other places to park':'If you like it here'}</h2><ul class="next">${others.map(r=>go(r)).join('')}${go(abroad,`Closest match in ${flag[abroad?.t.c]}`)}${go(worst,'Furthest from what you asked for')}</ul>
      <p class="small">${t.ok==='low'?'We found less about this town than most, so treat it gently. ':''}Prices and numbers are estimates.${t.src.length?` Sources: ${[...new Map(t.src.filter(u=>/^https?:/.test(u)).map(u=>[host(u),u])).entries()].map(([h,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(h)}</a>`).join(', ')}.`:''}</p>
      ${mine?`<div class="btns"><button class="btn alt" id="all">See all ${TOWNS.length} towns</button></div>`:'<div class="btns"><button class="btn" id="go">Find my town</button></div>'}`);
    $('#go').onclick=intro;if($('#all'))$('#all').onclick=()=>list();if($('#back'))$('#back').onclick=()=>list();
    if($('#share'))$('#share').onclick=e=>copy(e.target,`The truck stopped in ${t.n}, ${t.w}.\n${t.line}\nWhere should you actually live?`);
    app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>visit(TOWNS.find(x=>x.id===b.dataset.t)));
  }
  function visit(t){frame();look(townAnswers(t),`A street in ${t.n}`);rig();town(t,false);scrollTo(0,0)}
  let find='',land='';
  function list(){
    show(`<div class="atlas"><p class="step"><button id="home">Back to the truck</button></p><h1 tabindex="-1">All ${TOWNS.length} towns</h1><p>Every quilt is different. Tap one to visit.</p><div class="picks"><label for="find">Find a town<input id="find" type="search" value="${esc(find)}" autocomplete="off"></label><label for="land">Country<select id="land"><option value="">All three</option>${Object.entries(flag).map(([k,v])=>`<option value="${k}" ${k===land?'selected':''}>${v}</option>`).join('')}</select></label></div><p id="count" role="status"></p><ul class="next"></ul></div>`,'h1');scrollTo(0,0);
    const draw=()=>{const f=find.toLowerCase().trim(),on=TOWNS.filter(t=>(!land||t.c===land)&&(!f||(t.n+' '+t.w).toLowerCase().includes(f)));
      $('#count').textContent=on.length?`${on.length} ${on.length===1?'town':'towns'}`:'No town by that name yet. Try the state or the city.';
      $('.next').innerHTML=on.map(t=>`<li><button data-t="${t.id}">${quiltArt(quilt(townAnswers(t)))}<span><b>${esc(t.n)}</b><small>${esc(t.w)}</small></span></button></li>`).join('');
      app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>visit(TOWNS.find(x=>x.id===b.dataset.t)))};
    $('#find').oninput=e=>{find=e.target.value;draw()};$('#land').onchange=e=>{land=e.target.value;draw()};$('#home').onclick=intro;draw();
  }
  intro();
}
