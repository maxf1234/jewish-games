/* The train: one window for every question, and a passenger gets on for each right answer */
const face=i=>`<circle cx="0" cy="4" r="13" fill="#f6c59b"/><path d="M-13 2q0-15 13-15t13 15q-6-7-13-7t-13 7z" fill="${['#6b3b22','#2b1230','#c9662b'][i%3]}" stroke-width="3"/>${i%2?'':'<path d="M-9-10q9-8 18 0z" fill="#fff" stroke-width="3"/>'}<circle cx="-5" cy="4" r="1.8" fill="#2b1230" stroke="none"/><circle cx="5" cy="4" r="1.8" fill="#2b1230" stroke="none"/><path d="M-4 10q4 4 8 0" fill="none" stroke-width="2.5"/>`;
function train(sign,marks,total){
  const W='stroke="#2b1230" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',per=Math.ceil(total/2);
  const wheel=(x,y,r=17)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${W}/><circle cx="${x}" cy="${y}" r="4" fill="#2b1230"/>`;
  const win=(i,x,y)=>{const m=marks[i];return `<g transform="translate(${x} ${y})"><rect x="-20" y="-24" width="40" height="46" rx="8" fill="${m===undefined?'#bdefff':m?'#ffe48a':'#8f7a95'}" ${W} stroke-width="4"/>${m?`<g ${W} stroke-width="3">${face(i)}</g>`:''}</g>`};
  const carriage=(x,y,c,from,n)=>`<path d="M${x} ${y}h286v104H${x}z" fill="${c}" ${W}/><path d="M${x-8} ${y}h302" ${W} stroke-width="11"/><path d="M${x} ${y+78}h286" stroke="#2b1230" stroke-width="4"/>${[...Array(n)].map((_,i)=>win(from+i,x+143+(i-(n-1)/2)*(n>4?54:62),y+42)).join('')}${[46,92,194,240].map(d=>wheel(x+d,y+110)).join('')}`;
  const engine=(x,y)=>`<path d="M${x} ${y+104}V${y-26}h96v52h110q22 0 22 22v56z" fill="#e8412f" ${W}/><path d="M${x-10} ${y-26}h116" ${W} stroke-width="11"/><rect x="${x+20}" y="${y-8}" width="54" height="48" rx="6" fill="#bdefff" ${W}/><path d="M${x+150} ${y+26}v-40h-10l-6-20h52l-6 20h-10v40z" fill="#2b1230" ${W}/><circle cx="${x+226}" cy="${y+52}" r="11" fill="#ffd23f" ${W}/><path d="M${x+110} ${y+50}h80" stroke="#ffd23f" stroke-width="8" stroke-linecap="round"/><path d="M${x+228} ${y+82}l34 30h-34z" fill="#ffd23f" ${W}/>${wheel(x+46,y+100,27)}${wheel(x+124,y+110)}${wheel(x+180,y+110)}<g fill="#fff" ${W}><circle cx="${x+150}" cy="${y-64}" r="20"/><circle cx="${x+116}" cy="${y-92}" r="26"/><circle cx="${x+70}" cy="${y-112}" r="18"/></g>`;
  const rail=y=>`<path d="M-900 ${y+9}h2500" stroke="#8a4b2a" stroke-width="16" stroke-dasharray="16 18"/><path d="M-900 ${y}h2500" ${W}/>`;
  const size=Math.min(46,560/Math.max(8,sign.length));
  return svg('0 0 680 620',`<circle cx="590" cy="80" r="44" fill="#ffd23f"/><path d="M-160 350Q90 90 250 220T470 190T840 350V400H-160z" fill="#ffc2d1"/><path d="M-900 360H-160Q120 250 330 300T840 350H1600v300H-900z" fill="#f2c14e"/><path d="M-900 450H-160Q190 370 380 420T840 440H1600v900H-900z" fill="#e59a4a"/>
   <path d="M150 150v-90M460 150v-90" ${W} stroke-width="9"/><rect x="90" y="34" width="430" height="84" rx="12" fill="#2f5fd0" ${W}/><rect x="101" y="45" width="408" height="62" rx="7" fill="none" stroke="#fff" stroke-width="3"/><text x="305" y="${76+size*.35}" text-anchor="middle" font-family="Lilita One,Arial Black,sans-serif" font-size="${size}" fill="#fff">${sign}</text>
   ${rail(368)}${engine(384,240)}<path d="M330 330h60" ${W} stroke-width="8"/>${carriage(46,240,'#17a398',0,per)}
   ${rail(568)}${carriage(28,440,'#7a3fa0',per,total-per)}<path d="M314 530h32" ${W} stroke-width="8"/><path d="M346 544V476l24-30h270l24 30v68z" fill="#8a4b2a" ${W}/><g fill="#2b1230"><circle cx="410" cy="452" r="22"/><circle cx="452" cy="440" r="26"/><circle cx="500" cy="448" r="24"/><circle cx="548" cy="440" r="26"/><circle cx="598" cy="452" r="22"/></g><path d="M346 476h318v68H346z" fill="#ff8b2b" ${W}/><text x="505" y="526" text-anchor="middle" font-family="Lilita One,Arial Black,sans-serif" font-size="36" fill="#2b1230">Chumash line</text>${[392,438,572,618].map(x=>wheel(x,550)).join('')}`,'',`A train. ${marks.filter(Boolean).length} passengers on board`);
}
SHOPS.station=svg('0 0 360 500',`<path d="M26 500V214h308v286z" fill="#ff8fae" ${O}/><path d="M290 214h44v286h-44z" fill="#e8688d"/><path d="M26 500V214h308v286z" fill="none" ${O}/><path d="M8 216L60 130h240l52 86z" fill="#2f5fd0" ${O}/><path d="M118 130V74h124v56z" fill="#fff4e3" ${O}/><path d="M106 76l74-52 74 52z" fill="#e8412f" ${O}/><circle cx="180" cy="100" r="19" fill="#ffd23f" ${O} stroke-width="4"/><path d="M180 90v10l7 5" fill="none" ${O} stroke-width="3.5"/>${sign(234,'Parsha Express','#ffd23f','#2b1230').replace('font-size="38"','font-size="35"')}
 <path d="M50 500V326h120v174z" fill="#7a3fa0" ${O}/><path d="M110 326v174" ${O}/><path d="M66 344h28v56H66zM126 344h28v56h-28z" fill="#ffe48a" ${O} stroke-width="4"/>
 <path d="M190 500V392q0-54 64-54t64 54v108z" fill="#2b1230" ${O}/><path d="M204 484v-66q0-48 50-48t50 48v66z" fill="#17a398" ${O}/><path d="M218 440v-20q0-28 36-28t36 28v20z" fill="#bdefff" ${O} stroke-width="4"/><circle cx="254" cy="462" r="11" fill="#ffd23f" ${O} stroke-width="4"/><path d="M196 484h116l8 16H188z" fill="#e8412f" ${O}/>`);
function thisParsha(){const d=new Date(),p=parshaFor(civil(d.getFullYear(),d.getMonth(),d.getDate()),inIsrael(userZone()));return{nums:p.nums,name:p.nums.map(pname).join(' and '),key:(p.shabbos?+p.shabbos:0)+':'+p.nums.join()}}
function parshaExpress(){
  cleanup=null;const now=thisParsha();let g;
  const frame=(sign,marks,n,body)=>show(`<div class="game train"><div class="stage">${train(sign,marks,n)}</div><div class="panel">${body}</div></div>`);
  function intro(){
    const w=store.get('parsha.week',{}),mine=w.key===now.key?w:null,b=store.get('parsha.best',{});
    frame(now.nums.map(pname).join(' – '),[true,true,true],7,`<h1>Parsha Express</h1><p class="lead">Every right answer gets a passenger on the train. No clock, so take your time.</p>
    <div class="tracks"><button id="week"><b>This week: ${now.name}</b><span>${mine?`You got ${mine.right} of ${mine.of}. Ride again`:'Seven questions, ready for the Shabbos table'}</span></button>
    <button id="who"><b>Who said it?</b><span>${b.who!=null?`Best ${b.who} of 10`:'Ten famous lines. Name the speaker'}</span></button></div>
    <h2>Pick a sefer</h2><div class="chips">${['All five',...SEFARIM.map(s=>s[0])].map(s=>`<button data-s="${s}">${s}</button>`).join('')}</div>
    <p class="small">This week’s parsha follows ${inIsrael(userZone())?'the calendar in Eretz Yisrael':'the calendar outside Eretz Yisrael'}. Quotes are our own translations. Always check them inside.</p>`);
    $('#week').onclick=()=>start('week');$('#who').onclick=()=>start('who');
    app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>start(b.dataset.s));
  }
  function start(mode){
    const qs=mode==='week'?weekRound(now.nums):mode==='who'?quoteRound():mixRound(mode==='All five'?'':mode);
    g={mode,qs,marks:[],picks:[],sign:mode==='week'?now.nums.map(pname).join(' – '):mode==='who'?'Who said it?':mode==='All five'?'All five sefarim':'Sefer '+mode};ask();
  }
  const head=()=>`<p class="step">Question ${Math.min(g.picks.length+1,g.qs.length)} of ${g.qs.length}<span>${g.marks.filter(Boolean).length} on board</span></p>`;
  const words=q=>q.said?`<p class="lead">${q.q}</p><h1 class="q" tabindex="-1">${q.said}</h1>`:`<h1 class="q" tabindex="-1">${q.q}</h1>`;
  function ask(){const q=g.qs[g.picks.length];
    frame(g.sign,g.marks,g.qs.length,`${head()}${words(q)}<div class="opts">${q.options.map((o,i)=>`<button data-i="${i}">${o}</button>`).join('')}</div>`);
    $('h1').focus({preventScroll:true});scrollTo(0,0);
    app.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>answer(+b.dataset.i))}
  function answer(i){const q=g.qs[g.picks.length],ok=q.options[i]===q.right,h=head();g.marks.push(ok);g.picks.push(q.options[i]);
    const last=g.picks.length===g.qs.length;
    frame(g.sign,g.marks,g.qs.length,`${h}${words(q)}<div class="opts done">${q.options.map((o,k)=>`<button disabled class="${o===q.right?'yes':k===i?'no':''}">${o}</button>`).join('')}</div><p class="lead" role="status"><b>${ok?'All aboard.':'Missed that one.'}</b> ${q.where}</p><div class="btns"><button class="btn" id="next">${last?'Arrive':'Next question'}</button></div>`);
    $('#next').focus({preventScroll:true});$('#next').scrollIntoView({block:'nearest'});$('#next').onclick=()=>last?finish():ask()}
  function finish(){const n=g.marks.filter(Boolean).length,of=g.qs.length;
    if(g.mode==='week'){const w=store.get('parsha.week',{});store.set('parsha.week',{key:now.key,of,right:w.key===now.key?Math.max(n,w.right):n})}
    else{const b=store.get('parsha.best',{}),k=g.mode==='who'?'who':g.mode;b[k]=Math.max(n,b[k]||0);store.set('parsha.best',b)}
    const miss=g.qs.map((q,i)=>[q,i]).filter(([,i])=>!g.marks[i]);
    frame(g.sign,g.marks,of,`<h1 tabindex="-1">${n===of?'A full train':n>=of*.7?'Nearly full':n>=of*.4?'Plenty of seats left':'A quiet ride'}</h1><p class="pts">${n}<small> of ${of}</small></p>
    ${miss.length?`<h2>Look these up</h2><ul class="lookup">${miss.map(([q])=>`<li>${q.said||q.q}<b>${q.right}</b><small>${q.where}</small></li>`).join('')}</ul>`:''}
    <div class="btns"><button class="btn" id="go">Ride again</button><button class="btn alt" id="menu">Other trains</button><button class="btn alt" id="share">Copy my result</button></div>`);
    $('h1').focus({preventScroll:true});scrollTo(0,0);$('#go').onclick=()=>start(g.mode);$('#menu').onclick=intro;
    $('#share').onclick=e=>copy(e.target,`Parsha Express, ${g.sign}: ${n}/${of}\n${g.marks.map(m=>m?'🟨':'⬜').join('')}`)}
  intro();
}
