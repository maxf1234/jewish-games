const SCREENS={'top-shelf':topShelf,'arba-minim':arbaMinim,'bracha-rush':brachaRush,'kiddush-food':kiddushQuiz,'run-the-town':runTown,'parsha-express':parshaExpress,'moving-day':movingDay,'party-night':partyNight};
document.getElementById('logo').textContent=document.getElementById('site').textContent=SITE.name;
document.getElementById('tag').textContent=SITE.tagline;
document.getElementById('nav').innerHTML=GAMES.filter(g=>g.id).map(g=>`<a href="#${g.id}">${g.name}</a>`).join('');
let wasClosed=null;
/* For the site owner: opening the site at #preview skips the Shabbos closing until the tab is closed */
let preview=false;try{preview=sessionStorage.getItem('shpiel.preview')==='1'}catch{}
function shut(c){
  const t=new Date(c.until).toLocaleString(undefined,{weekday:'long',hour:'numeric',minute:'2-digit'});
  const flame=(x,y)=>`<circle cx="${x}" cy="${y}" r="46" fill="#ffd23f" opacity=".18"/><path d="M${x} ${y-34}q22 28 14 44-14 14-28 0-8-16 14-44z" fill="#ff8b2b" ${O}/><path d="M${x} ${y-8}q9 12 5 19-5 5-10 0-4-7 5-19z" fill="#ffe48a"/>`;
  show(`<div class="closed">${svg('0 0 420 300',`${[130,290].map(x=>`<path d="M${x-13} 210V96h26v114z" fill="#fff" ${O}/><path d="M${x-26} 206h52l-12 26h-6v22h24v16h-64v-16h24v-22h-6z" fill="#ffd23f" ${O}/>${flame(x,72)}`).join('')}<path d="M20 270h380v26H20z" fill="#fff" ${O}/>`)}
  <h1>${c.name==='Shabbos'?'Good Shabbos':c.name==='Yom Kippur'?'Gmar chasimah tovah':'Good Yom Tov'}</h1><p>The street is closed. We open again ${t}, and your streak is safe.</p></div>`);
}
function route(){
  let id=location.hash.slice(1);
  if(id==='preview'){preview=true;try{sessionStorage.setItem('shpiel.preview','1')}catch{}}
  cleanup?.();cleanup=null;
  const c=preview?null:closedNow(),g=GAMES.find(x=>x.id&&x.id===id);wasClosed=!!c;
  document.body.classList.toggle('shut',!!c);
  document.title=c||!g?SITE.name:`${g.name} | ${SITE.name}`;
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  c?shut(c):/^join(-[a-z]{4})?$/i.test(id)?partyJoin(id.slice(5).toUpperCase()):g?SCREENS[id]():street();scrollTo(0,0);
  const nav=document.getElementById('nav'),on=nav.querySelector('[aria-current]');if(on)nav.scrollLeft=on.offsetLeft-nav.offsetLeft-(nav.clientWidth-on.offsetWidth)/2;
}
addEventListener('hashchange',route);route();
const recheck=()=>{if(!preview&&!!closedNow()!==wasClosed)route()};
setInterval(recheck,30000);document.addEventListener('visibilitychange',recheck);
