/* Every game on the site. type, ages and topics drive the filters. */
const GAMES=[
 {id:'top-shelf',art:'seforim',name:'Top Shelf',type:'Daily',ages:['Teens','Adults'],topics:['Torah','Culture','Israel'],color:'blue',text:'Everyone gets the same six questions today. Any right answer scores, but the rare ones are up on the top shelf.',cta:'Play today’s six',
  status(){const d=store.get('shelf.day',{}),n=liveStreak(store.get('shelf.streak',{last:0,count:0}));return d.day===dayKey()?`Done today: ${d.total} of 600. ${n} day streak`:n?`${n} day streak`:'New every day'}},
 {id:'arba-minim',art:'sukkah',name:'Arba Minim',type:'Daily',ages:['Teens','Adults'],topics:['Torah','Culture','Israel'],color:'teal',text:'Sixteen words, four kinds. Work out what goes with what before you run out of mistakes.',cta:'Play today’s puzzle',
  status(){const n=liveStreak(store.get('arba.streak',{last:0,count:0}));return n?`${n} day streak`:'New every day'}},
 {id:'bracha-rush',art:'bakery',name:'Bracha Rush',type:'Learn',ages:['Kids','Teens','Adults'],topics:['Torah','Food'],color:'yellow',text:'Ten foods, one clock. Pick the right bracha before it runs out, or switch to the after-brachos for a harder round.',cta:'Start a round',
  status(){const b=store.get('bracha.best',{});return b.rishona!=null?`Best: ${b.rishona} of 10`:'Two levels'}},
 {id:'parsha-express',art:'station',name:'Parsha Express',type:'Learn',ages:['Kids','Teens','Adults'],topics:['Torah'],color:'rose',text:'Ride through the Chumash. Play this week’s parsha, pick a sefer, or work out who said it.',cta:'All aboard',
  status(){const w=store.get('parsha.week',{}),n=thisParsha();return w.key===n.key?`${n.name}: ${w.right} of ${w.of}`:`This week: ${n.name}`}},
 {id:'kiddush-food',art:'shul',name:'Kiddush Quiz',type:'Personality',ages:['Teens','Adults'],topics:['Food','Culture'],color:'purple',text:'Are you a cholent or a seltzer? Seven questions about how you behave in shul, and one honest answer.',cta:'Find out',
  status(){const f=FOODS[store.get('kiddush.food','')];return f?`You are ${f.name.toLowerCase()}`:'Not at all educational'}},
 {id:'run-the-town',art:'town',name:'Run the Town',type:'City',ages:['Teens','Adults'],topics:['Culture'],color:'orange',text:'You are in charge of a growing frum town until Pesach. Parking, simchas, fundraising, and everyone has your number.',cta:'Take the job',
  status(){const b=store.get('town.best',0),g=store.get('town.game',null);return g?.t?.week?`Town in progress, week ${g.t.week}`:b?`Best town: ${b} points`:'About ten minutes'}},
 {id:'moving-day',art:'moving',name:'Moving Day',type:'Personality',ages:['Teens','Adults'],topics:['Culture'],color:'sky2',text:'Pack a truck, one box at a time, and it drives you to the community you belong in. It may not be the one you live in.',cta:'Pack the truck',
  status(){const t=TOWNS.find(x=>x.id===store.get('move.town',''));return t?`You live in ${t.n}`:`${TOWNS.length} real towns`}},
 {id:'party-night',art:'party',name:'Party Night',type:'Party',ages:['Kids','Teens','Adults'],topics:['Torah','Culture','Food'],color:'soon',text:'One person hosts and the whole room plays, in teams or on phones. For classrooms, simchas and Shabbatons.',cta:'Host a party',
  status(){return sess.get('party.host')?'You have a party open':'2 to 60 players'}}
];
const FILTER={type:'All',age:'',topic:''};
function street(){
  const types=['All',...new Set(GAMES.map(g=>g.type))],uniq=k=>[...new Set(GAMES.flatMap(g=>g[k]))];
  const sel=(id,label,any,list)=>`<label for="${id}">${label}<select id="${id}"><option value="">${any}</option>${list.map(x=>`<option ${FILTER[id]===x?'selected':''}>${x}</option>`).join('')}</select></label>`;
  const s=SITE.sponsor;
  show(`<section class="town">
    <div class="intro"><h1>Pick a door and play</h1><p>Jewish games for the smart, the competitive and the kugel crowd.</p></div>
    ${svg('0 0 1400 420',`<circle cx="1130" cy="110" r="62" fill="#ffd23f"/><g fill="#fff"><path d="M120 120q6-40 46-34 22-36 60-10 44-6 44 44z"/></g><path d="M0 420V260h70v-40h80v-50l45-36 45 36v90h90v-70h110v50h70v-90q50-60 100 0v90h110V190h90v60h80v-70l50-40 50 40v90h90v-60h100v-60h80v60h70v-80h70v290z" fill="#ff8fae"/><path d="M0 420V330h120v-50h90v60h160v-70h90v80h200v-60h80v-40h100v90h170v-70h110v60h140v-50h140v140z" fill="#f86f95"/>`,'sky')}
    <div class="shops">${GAMES.filter(g=>g.id).map(g=>`<a href="#${g.id}" class="shop" data-name="${g.name}" aria-label="Play ${g.name}">${SHOPS[g.art]}</a>`).join('')}${GAMES.some(g=>!g.id)?`<div class="shop lot" data-name="lot">${SHOPS.lot}</div>`:''}</div>
    ${svg('0 0 1200 160',person({x:60,hat:'fedora',coat:'#2b1230',beard:true})+person({x:170,y:32,s:.8,coat:'#ffd23f',arm:'up'})+person({x:690,skirt:true,coat:'#7a3fa0',hat:'none',arm:'wave'})+person({x:1010,y:32,s:.8,skirt:true,coat:'#17a398',hat:'none',hair:'#c9662b',style:'pony'}),'crowd')}
  </section>
  <aside class="sponsor" aria-label="Sponsor"><p>${s?`Brought to you by <a href="${esc(s.url)}" rel="sponsored noopener" target="_blank"><b>${esc(s.name)}</b></a>. ${esc(s.line)}`:'<b>This billboard is empty.</b> A sponsor’s name goes here.'}</p></aside>
  <section class="finder" aria-label="Find a game"><div class="chips">${types.map(t=>`<button aria-pressed="${t===FILTER.type}">${t}</button>`).join('')}</div><div class="picks">${sel('age','Who is playing','Anyone',uniq('ages'))}${sel('topic','Topic','Anything',uniq('topics'))}</div></section>
  <section class="menu" aria-live="polite"></section>`);
  function draw(){
    const on=GAMES.filter(g=>(FILTER.type==='All'||g.type===FILTER.type)&&(!FILTER.age||g.ages.includes(FILTER.age))&&(!FILTER.topic||g.topics.includes(FILTER.topic)));
    $('.menu').innerHTML=on.map(g=>`<article class="${g.color}"><h2>${g.name}</h2><p class="kind-of">${g.type}. ${g.ages.length===3?'All ages':g.ages.join(' and ')}</p><p>${g.text}</p>${g.id?`<p class="status">${g.status()}</p><a class="btn" href="#${g.id}">${g.cta}</a>`:'<p class="status">Opening soon</p>'}</article>`).join('')||'<div class="none"><p>No shop sells that yet. Try fewer filters.</p></div>';
    app.querySelectorAll('.shop').forEach(e=>e.classList.toggle('off',e.dataset.name==='lot'?!on.some(g=>!g.id):!on.some(g=>g.name===e.dataset.name)));
  }
  app.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{FILTER.type=b.textContent;app.querySelectorAll('.chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  for(const k of['age','topic'])$('#'+k).onchange=e=>{FILTER[k]=e.target.value;draw()};
  draw();
}
