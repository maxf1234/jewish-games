/* Moving Day artwork. The scenery is drawn from the answers, so every town gets its own street. */
const QC=['#e8412f','#ffd23f','#2f5fd0','#17a398','#7a3fa0','#ff8b2b','#ff8fae','#5bb04a'];
/* Eight cloth patterns, drawn in a 40 by 40 square */
const CLOTH=[
 '<path d="M0 10h40M0 20h40M0 30h40" stroke="#fff" stroke-width="4"/>',
 '<g fill="#fff"><circle cx="11" cy="11" r="4.5"/><circle cx="29" cy="11" r="4.5"/><circle cx="20" cy="20" r="4.5"/><circle cx="11" cy="29" r="4.5"/><circle cx="29" cy="29" r="4.5"/></g>',
 '<path d="M0 0h20v20H0zM20 20h20v20H20z" fill="#fff" opacity=".75"/>',
 '<path d="M0 15l10-9 10 9 10-9 10 9M0 33l10-9 10 9 10-9 10 9" fill="none" stroke="#fff" stroke-width="4"/>',
 '<path d="M20 5l15 15-15 15L5 20z" fill="#fff"/><path d="M20 14l6 6-6 6-6-6z" fill="#2b1230"/>',
 '<path d="M0 40L40 0M-10 20L20-10M20 50L50 20" stroke="#fff" stroke-width="6"/>',
 '<path d="M20 5v30M5 20h30" stroke="#fff" stroke-width="7"/>',
 '<circle cx="20" cy="20" r="13" fill="none" stroke="#fff" stroke-width="5"/><circle cx="20" cy="20" r="4" fill="#fff"/>'];
function patch(n,x,y,s=40){
  if(n<0)return`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fff" stroke="#2b1230" stroke-width="2.5" stroke-dasharray="5 4"/>`;
  let body;
  if(n>=100){const on=[0,1,2,3,4,5].filter(i=>n-100>>i&1);body=on.map((c,i)=>`<path d="M${i*40/on.length} 0h${40/on.length}v40H${i*40/on.length}z" fill="${QC[c]}"/>`).join('')+'<path d="M20 9l3.3 7.6 8.2.7-6.2 5.4 1.9 8-7.2-4.2-7.2 4.2 1.9-8-6.2-5.4 8.2-.7z" fill="#fff"/>'}
  else body=`<path d="M0 0h40v40H0z" fill="${QC[n]}"/>${CLOTH[n]}`;
  return`<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 40 40">${body}<path d="M0 0h40v40H0z" fill="none" stroke="#2b1230" stroke-width="4"/></svg>`;
}
const quiltArt=(q,label='')=>`<svg class="art quilt" viewBox="0 0 244 84" ${label?`role="img" aria-label="${esc(label)}"`:'aria-hidden="true"'}>${q.map((n,i)=>patch(n,2+(i%6)*40,2+(i/6|0)*40)).join('')}</svg>`;

const HOMES={
 apartment:`${box(84,120,'#d98b5f')}<path d="M-46-120h92" ${Q} stroke-width="9"/>${[-24,0,24].map(x=>[-92,-62].map(y=>pane(x,y)).join('')).join('')}<path d="M-34-52h30M-34-82h30" stroke="#2b1230" stroke-width="3"/>${pane(-24,-18)}${door(14,'#2f5fd0')}`,
 rowhouse:`<g transform="translate(-27 0)">${box(54,66,'#e08a52')}<path d="M-30-64L0-92l30 28z" fill="#7b4327" ${Q}/>${pane(12,-34)}${pane(-12,-34)}${door(-10,'#17a398')}</g><g transform="translate(27 0)">${box(54,66,'#ffd9c7')}<path d="M-30-64L0-92l30 28z" fill="#7b4327" ${Q}/>${pane(12,-34)}${pane(-12,-34)}${door(10,'#e8412f')}</g>`,
 house:`${box(88,54,'#fff4e3')}<path d="M-54-52L0-98l54 46z" fill="#2f5fd0" ${Q}/>${pane(-26,-18)}${pane(26,-18)}${door(0,'#e8412f')}${pane(0,-58)}`,
 bigyard:`${tree(-66,0,1.1)}${box(92,50,'#ffe48a')}<path d="M-56-48L0-90l56 42z" fill="#7a3fa0" ${Q}/>${pane(-26,-16)}${door(6,'#17a398')}<path d="M54 0v-40h52V0" fill="#ffb27a" ${Q}/><path d="M48-42q8-14 14-2 8-14 14 0 8-14 14 0 8-14 20 2z" fill="#5bb04a" ${Q} stroke-width="3"/>`,
 highrise:`${box(70,196,'#bdefff')}<path d="M-26-184h52v16h-52z" fill="#2f5fd0" ${Q} stroke-width="3"/>${[0,1,2,3,4].map(i=>`<path d="M-35 ${-150+i*26}h70" stroke="#2b1230" stroke-width="3"/>${pane(-18,-131+i*26,'#fff')}${pane(16,-131+i*26,'#ffe48a')}`).join('')}<path d="M-14 0v-24h28V0z" fill="#ffd23f" ${Q}/>`
};
/* What is on the horizon, standing on y=500 */
const VIEWS={
 beach:`<path d="M0 440h700v90H0z" fill="#2f9fd0"/><path d="M0 458q30-12 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0" fill="none" stroke="#fff" stroke-width="5"/><path d="M0 496q180-26 350-6t350-8v60H0z" fill="#ffe0a3" ${Q}/><g transform="translate(116 502)"><path d="M0 0q-6-60 10-104" fill="none" ${Q} stroke-width="12"/><path d="M10-104q-40-28-62 8 34-12 62-8 40-30 62 6-34-10-62-6-6 24-24 34 0-24 24-34z" fill="#3f9a4a" ${Q}/></g><path d="M560 494l0-52M516 446q44-40 88 0z" fill="#e8412f" ${Q}/>`,
 skyline:`<path d="M0 520V400h52v-70h64v110h40V290h30l14-40 14 40h30v150h46V350h70v90h36V310h62v130h40V270h56v170h44v-90h60v90h42v80z" fill="#a58bd0" ${Q}/><g fill="#ffe48a">${[[70,350],[92,350],[70,374],[172,312],[206,312],[172,340],[206,366],[312,372],[338,396],[412,332],[440,358],[412,384],[512,292],[540,318],[512,344],[540,370],[636,372]].map(([x,y])=>`<path d="M${x} ${y}h10v13h-10z"/>`).join('')}</g>`,
 mountains:`<path d="M-20 520L130 270l90 130 120-190 150 220 80-110 150 200z" fill="#7d8fc9" ${Q}/><path d="M130 270l-42 70 26-12 18 20 20-20 24 4zM340 210l-50 80 30-14 20 24 24-24 30 8zM570 320l-26 36 24-4 26 12z" fill="#fff" ${Q}/>`,
 trees:`<path d="M0 520V430q60-60 120-10 50-70 120-10 60-50 120 6 60-64 130-4 50-46 100 2 50-30 110 10v96z" fill="#5bb04a" ${Q}/>${[40,150,300,430,560,668].map((x,i)=>tree(x,512,1.5+i%2*.5)).join('')}`,
 river:`<path d="M0 520V440q180-50 350-10t350-14v104z" fill="#8cc574" ${Q}/><path d="M0 476q170-34 350-12t350-16v44q-170 6-350 14T0 520z" fill="#4fb3dc" ${Q}/><path d="M280 478v-60a90 60 0 0 1 180 0v52" fill="none" ${Q} stroke-width="10"/><path d="M250 440h240" ${Q} stroke-width="10"/><path d="M90 494h56l-10 14h-36zM116 494v-44l28 36z" fill="#fff" ${Q}/>`,
 desert:`<path d="M0 520V430h90l24-70h110l26 70h150l20-100h90l30 100h160v90z" fill="#e07a4a" ${Q}/><path d="M0 520V470q180-40 350-8t350-6v64z" fill="#ffcf8a" ${Q}/>${[[110,506,1],[590,506,1.2]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#3f9a4a" ${Q}><path d="M-10 0v-84a10 10 0 0 1 20 0V0zM-10-34h-14v-24a6 6 0 0 0-12 0v36h26zM10-44h14v-20a6 6 0 0 1 12 0v32H10z"/></g>`).join('')}`,
 farmland:`<path d="M0 520V440q170-60 350-16t350-20v116z" fill="#a8c94f" ${Q}/><path d="M60 520l70-86M190 520l40-96M330 520l6-94M470 520l-30-88M610 520l-70-94" stroke="#7da02f" stroke-width="8"/><g transform="translate(560 450)">${box(76,48,'#e8412f')}<path d="M-46-46l18-30h56l18 30z" fill="#7b4327" ${Q}/><path d="M-14 0v-30h28V0z" fill="#fff" ${Q}/></g><g transform="translate(120 486)" ${Q}><path d="M-22 0v-14M18 0v-14" stroke-width="7"/><path d="M-32-38h56v26h-56zM24-44h22v18H24z" fill="#fff"/><path d="M-22-38h16v12h-16zM4-26h14v12H4z" fill="#2b1230"/></g>`,
 streets:`<path d="M0 520V${420}l40-34 40 34 40-34 40 34 40-34 40 34 40-34 40 34 40-34 40 34 40-34 40 34 40-34 40 34 40-34 40 34 40-34 40 34v100z" fill="#e6a4bd" ${Q}/>${[...Array(9)].map((_,i)=>`<path d="M${32+i*80} 450h16v22h-16z" fill="#ffe48a" ${Q} stroke-width="3"/>`).join('')}`
};
const SKY=['#cfe3f5','#cdd9ea','#ffc2d1','#ffd9a8','#ffe08a'];
/* a: a set of answers, complete or not. Anything missing is left out of the picture. */
function scenery(a,label=''){
  const c=a.weather??3,snow=c===1,rain=c===2;
  const ground=snow?'#fff':a.window==='desert'?'#ffcf8a':'#a8dc8f';
  let s=`<path d="M0 0h700v700H0z" fill="${SKY[c-1]}"/>`;
  s+=c>=3?`<g class="sunny"><circle cx="${c===5?520:560}" cy="${c===5?250:300}" r="${[0,0,40,48,70][c-1]}" fill="#ffd23f" ${Q}/></g>`:'';
  s+=`<g fill="${rain?'#93a3bd':'#fff'}" ${rain?Q:''}><path class="cloud" d="M110 270q4-34 40-28 20-30 54-8 38-4 36 36z"/><path class="cloud slow" d="M${c<3?420:300} 190q4-34 40-28 20-30 54-8 38-4 36 36z"/></g>`;
  /* the street sits a little above the road so the truck does not hide it */
  s+='<g transform="translate(0 -46)">';
  s+=a.window?VIEWS[a.window]:'<path d="M0 520V450q170-50 350-14t350 14v70z" fill="#f86f95"/>';
  s+=`<path d="M0 500h700v110H0z" fill="${ground}"/>`;
  const near=[],h=a.home&&HOMES[a.home];
  if(h)near.push(...(a.home==='bigyard'?[[140,1],[560,1]]:a.home==='highrise'?[[110,1],[205,.86],[590,1]]:[[118,1],[226,.96],[588,1]]).map(([x,k])=>`<g transform="translate(${x} 592) scale(${k*1.08})">${h}</g>`));
  if(a.shuls?.length){const n=a.shuls.length;a.shuls.forEach((i,j)=>near.push(`<g transform="translate(${400+(j-(n-1)/2)*(n>2?74:92)} 592) scale(${[0,1.15,.88,.72][n]})">${TOWN_ART.shul.replace('#17a398',QC[i])}</g>`))}
  if(a.food>0)near.push(`<g transform="translate(494 596) scale(.8)">${a.food>2?TOWN_ART.pizza:TOWN_ART.bakery}</g>`);
  s+=near.join('');
  s+='<path d="M0 592h700v22H0z" fill="#d9c6d6"/><path d="M0 592h700M0 614h700" stroke="#2b1230" stroke-width="4"/><path d="M0 616h700v130H0z" fill="#6b5272"/>';
  const n=[0,1,3,6,10,16][a.people??0],C=['#2f5fd0','#e8412f','#17a398','#7a3fa0','#ffd23f','#ff8b2b','#2b1230'];
  for(let i=0;i<n;i++){const x=n===1?330:70+i*(560/(n-1))-16;s+=person({x:x-14,y:546+(i%3)*4,s:.44,coat:C[i%7],skirt:i%2===1,hat:i%2?'none':i%4?'kippah':'fedora',beard:i%4===0&&i>0,hair:['#6b3b22','#d9a441','#c9662b','#5a3524'][i%4===3?3:i%3],style:['long','bob','pony'][(i>>1)%3],arm:['wave','down','up'][i%3]})}
  s+='</g>';
  if(snow||rain){let d='';for(let i=0;i<46;i++){const x=(i*97)%700,y=(i*61)%600;d+=snow?`<circle cx="${x}" cy="${y}" r="${4+i%3}" fill="#fff" stroke="#8fb0cc" stroke-width="1.5"/>`:`<path d="M${x} ${y}l-5 18" stroke="#2f5fd0" stroke-width="3.5" stroke-linecap="round"/>`}s+=`<g class="falls">${d}</g>`}
  return`<svg viewBox="0 0 700 700" preserveAspectRatio="xMidYMax slice" class="art" ${label?`role="img" aria-label="${esc(label)}"`:'aria-hidden="true"'}>${s}</svg>`;
}
const wheel=x=>`<g transform="translate(${x} 672)"><g class="wheel"><circle r="19" fill="#2b1230"/><circle r="9" fill="#fff"/><path d="M-9 0H9M0-9V9" stroke="#2b1230" stroke-width="3"/></g></g>`;
/* The truck carries one patchwork box for every answer so far */
function truck(q){
  const boxes=q.map((n,i)=>`<g class="${i===q.length-1?'toss':''}">${patch(n,180+(i%6)*34,614-((i/6|0)+1)*34,34)}</g>`).join('');
  return`<svg viewBox="0 0 700 700" preserveAspectRatio="xMidYMax slice" class="art lorry" aria-hidden="true"><g class="dashes"><path d="M-80 688h860" stroke="#fff" stroke-width="5" stroke-dasharray="40 40"/></g><g class="bob">${boxes}
  <path d="M168 612h222v46H168z" fill="#ffd23f" ${Q}/><path d="M168 612v-62M390 612v-70" ${Q} stroke-width="7"/><text x="279" y="645" text-anchor="middle" font-family="Lilita One,Arial Black,sans-serif" font-size="25" fill="#2b1230">MOVING DAY</text>
  <path d="M394 658V566h50q14 0 20 14l14 30 22 8q8 4 8 12v28z" fill="#e8412f" ${Q}/><path d="M412 580h30q8 0 12 8l10 22h-52z" fill="#bdefff" ${Q}/><circle cx="432" cy="598" r="9" fill="#f6c59b" ${Q} stroke-width="3"/><path d="M422 593q10-13 20 0z" fill="#2b1230"/><path d="M500 634h10" stroke="#ffd23f" stroke-width="8" stroke-linecap="round"/><path d="M160 658h352" ${Q} stroke-width="8"/></g>${wheel(216)}${wheel(262)}${wheel(462)}</svg>`;
}
const townSign=(name,where)=>{const long=name.length>17,cut=long?name.lastIndexOf(' ',Math.max(17,name.length/2)):-1,lines=cut>0?[name.slice(0,cut),name.slice(cut+1)]:[name],size=Math.min(46,540/Math.max(...lines.map(l=>l.length))*1.15);
  return`<svg class="art townsign" viewBox="0 0 400 ${lines.length*44+108}" aria-hidden="true"><path d="M60 80v220M340 80v220" ${Q} stroke-width="13"/><rect x="6" y="6" width="388" height="${lines.length*44+58}" rx="18" fill="#0d756d" ${Q} stroke-width="6"/><rect x="16" y="16" width="368" height="${lines.length*44+38}" rx="11" fill="none" stroke="#fff" stroke-width="4"/><g text-anchor="middle" fill="#fff" font-family="Lilita One,Arial Black,sans-serif">${lines.map((l,i)=>`<text x="200" y="${60+i*44}" font-size="${Math.min(size,42)}">${esc(l)}</text>`).join('')}<text x="200" y="${lines.length*44+38}" font-size="19" font-family="Fredoka,sans-serif">${esc(where)}</text></g></svg>`};
SHOPS.moving=svg('0 0 360 500',`<path d="M26 500V150h308v350z" fill="#5fc4e8" ${O}/><path d="M292 150h42v350h-42z" fill="#2f9fd0"/><path d="M26 500V150h308v350z" fill="none" ${O}/><path d="M12 150h336" ${O} stroke-width="14"/>
 <g transform="translate(180 142)">${[0,1,2,3,4,5,6].map(i=>`<g transform="translate(${[-112,-66,-20,26,72,-60,10][i]} ${i>4?-92:-46})">${patch(i,0,0,46)}</g>`).join('')}</g>
 ${sign(176,'Moving Day','#e8412f','#fff')}<path d="M62 490V280h236v210z" fill="#fff4d6" ${O}/><path d="M62 304h236M62 328h236" stroke="#2b1230" stroke-width="3"/>
 <g transform="translate(180 482)"><path d="M-78-14v-92H34v92z" fill="#ffd23f" ${O}/><path d="M34-14v-66h26l20 34v32z" fill="#e8412f" ${O}/><path d="M42-70h14l12 22H42z" fill="#bdefff" stroke="#2b1230" stroke-width="3"/><circle cx="-44" cy="-10" r="17" fill="#2b1230"/><circle cx="-44" cy="-10" r="7" fill="#fff"/><circle cx="50" cy="-10" r="17" fill="#2b1230"/><circle cx="50" cy="-10" r="7" fill="#fff"/></g><path d="M14 490h332v14H14z" fill="#fff" ${O}/>`);
