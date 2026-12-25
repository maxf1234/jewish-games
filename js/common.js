const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const store={
  get(k,d){try{return JSON.parse(localStorage.getItem('shpiel.'+k))??d}catch{return d}},
  set(k,v){try{localStorage.setItem('shpiel.'+k,JSON.stringify(v))}catch{}}
};
const dayKey=(d=new Date())=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
const daysAgo=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-n);return d};
/* Shabbos and Yom Tov never break a streak: days when the street is shut are skipped over */
function nextStreak(last,count){
  if(last===dayKey()) return count;
  for(let n=1;n<6;n++){const d=daysAgo(n);if(last===dayKey(d))return count+1;
    if(!holyDay(civil(d.getFullYear(),d.getMonth(),d.getDate()),inIsrael(userZone())))return 1}
  return 1;
}
function liveStreak(s){return s.last===dayKey()||nextStreak(s.last,s.count)>1?s.count:0}
/* Each screen may leave a clean-up function here, run when the visitor goes elsewhere */
let cleanup=null;
function show(html,focus){app.innerHTML=html;if(focus)app.querySelector(focus)?.focus({preventScroll:true})}
const $=s=>app.querySelector(s);
const link=()=>location.protocol.startsWith('http')&&!/claude/.test(location.hostname)?'\n'+location.origin+location.pathname:'';
async function copy(btn,text){
  const was=btn.textContent;
  try{await navigator.clipboard.writeText(text+link());btn.textContent='Copied. Paste it in the chat'}
  catch{const t=document.createElement('textarea');t.value=text+link();t.readOnly=true;t.className='copybox';t.setAttribute('aria-label','Result to copy');btn.after(t);t.select();btn.textContent='Copy the text below'}
  setTimeout(()=>btn.textContent=was,2600);
}
