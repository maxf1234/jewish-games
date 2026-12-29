/* All artwork is hand-written SVG. Outline colour is --ink, set in site.css. */
const svg=(box,body,cls='',label='')=>`<svg viewBox="${box}" ${/map/.test(cls)?'preserveAspectRatio="xMidYMid slice"':''} class="art ${cls}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${body}</svg>`;

/* A woman's hair. The back never meets under the chin, so the neck and collar always show and it reads as hair, not a scarf. */
const HAIR={
  bob:c=>`<path d="M25 30Q9 44 15 66q-2 6-8 7 12 6 22-1l4-14zM63 30q16 14 10 36 2 6 8 7-12 6-22-1l-4-14z" fill="${c}"/>`,
  long:c=>`<path d="M25 30Q7 46 13 76q0 10-6 16 14 3 22-8l4-26zM63 30q18 16 12 46 0 10 6 16-14 3-22-8l-4-26z" fill="${c}"/>`,
  pony:c=>`<path d="M58 22q22-14 28 8 4 20-6 34-2-12-10-16-10-8-12-26z" fill="${c}"/>`
};
/* A little person. hat: 'fedora' | 'kippah' | 'none'. style: a woman's hair, 'bob' | 'long' | 'pony' */
function person({x=0,y=0,s=1,coat='#2f5fd0',hat='kippah',hair='#6b3b22',beard=false,skirt=false,skin='#f6c59b',arm='down',style='bob'}={}){
  const arms={down:'M24 78q-9 14-6 30M64 78q9 14 6 30',up:'M24 80q-14-10-12-34M64 80q14-10 12-34',wave:'M24 78q-9 14-6 30M64 80q16-8 14-34'}[arm];
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke-linecap="round" stroke-linejoin="round" stroke="#2b1230" stroke-width="4">
  <path d="${arms}" fill="none" stroke-width="17"/><path d="${arms}" fill="none" stroke="${coat}" stroke-width="9"/>
  ${skirt?`<path d="M34 128v24M54 128v24" stroke-width="7"/>${HAIR[style](hair)}<path d="M38 62h12v14H38z" fill="${skin}"/><path d="M29 73h9q6 7 12 0h9l12 63H17z" fill="${coat}"/>`:`<path d="M34 118v34M54 118v34" stroke-width="13"/><path d="M26 70h36l4 56H22z" fill="${coat}"/><path d="M37 70l7 14 7-14z" fill="#fff"/>`}
  <path d="M26 154h12M50 154h12" stroke-width="7"/>
  <circle cx="44" cy="46" r="23" fill="${skin}"/>
  ${beard?`<path d="M22 50q1 34 22 34t22-34q-8 9-22 9t-22-9z" fill="${hair}"/>`:`<path d="M37 55q7 7 14 0" fill="none" stroke-width="3"/>`}
  <circle cx="36" cy="45" r="2.5" fill="#2b1230" stroke="none"/><circle cx="52" cy="45" r="2.5" fill="#2b1230" stroke="none"/>
  ${hat==='fedora'?'<path d="M12 31q32 9 64 0l-10-5q0-22-12-20-10 4-20 0-12-2-12 20z" fill="#2b1230"/><path d="M23 25q21 6 42 0" stroke="#8a6f91" fill="none"/>'
   :skirt?`<path d="M21 43q-4-25 23-25t23 27q-3-12-13-17-12 10-33 15z" fill="${hair}"/>`
   :`<path d="M21 42q-2-22 23-22t23 22q-10-10-23-10t-23 10z" fill="${hair}"/>${hat==='kippah'?'<path d="M29 24q15-13 30 0-15 6-30 0z" fill="#fff"/>':''}`}</g>`;
}
const O='stroke="#2b1230" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const win=(x,y,lit='#ffe48a')=>`<path d="M${x} ${y+62}V${y+20}a21 21 0 0 1 42 0v42z" fill="${lit}" ${O}/><path d="M${x+21} ${y}v62M${x} ${y+34}h42" ${O} fill="none" stroke-width="3.5"/><path d="M${x-5} ${y+62}h52" ${O} stroke-width="8"/>`;
const awning=(y,a,b)=>{let s='';for(let i=0;i<8;i++)s+=`<path d="M${18+i*40.5} ${y}h40.5v44a20.25 18 0 0 1-40.5 0z" fill="${i%2?b:a}" ${O} stroke-width="4"/>`;return s};
const sign=(y,t,bg,fg)=>`<rect x="30" y="${y}" width="300" height="58" rx="10" fill="${bg}" ${O}/><text x="180" y="${y+42}" text-anchor="middle" font-family="Lilita One,Arial Black,sans-serif" font-size="38" fill="${fg}">${t}</text>`;
const bookRow=(x,y,n,seed)=>{let s='',cx=x;const c=['#e8412f','#2f5fd0','#ffd23f','#17a398','#7a3fa0','#fff'];for(let i=0;i<n;i++){const w=11+(i*7+seed)%8,h=36+(i*5+seed*3)%14;s+=`<rect x="${cx}" y="${y-h}" width="${w}" height="${h}" fill="${c[(i*5+seed)%6]}" stroke="#2b1230" stroke-width="3"/>`;cx+=w}return s};

const MINIM=`<g ${O}><path d="M92 160Q86 70 100 6q14 64 8 154z" fill="#5bb04a"/><path d="M100 20v136" stroke-width="3"/><path d="M82 160Q70 100 44 40M118 160q12-60 38-120" fill="none"/><g fill="#8da83a" stroke-width="4"><path d="M50 56q-26-2-30-20 24-4 30 20zM52 60q2-26 20-28 2 24-20 28zM62 86q-26 0-32-16 24-8 32 16zM66 88q0-24 20-28 4 24-20 28zM72 116q-24 2-32-14 22-10 32 14z"/></g><g fill="#7fdcb0" stroke-width="4"><path d="M150 54q-2-24 18-34 8 24-18 34zM144 68q22-14 34-2-14 16-34 2zM138 86q-8-22 6-32 14 18-6 32zM132 100q20-16 34-6-10 18-34 6z"/></g><path d="M80 124h42v14H80z" fill="#c9772f"/><path d="M160 104q26 8 24 32-4 26-26 26t-24-26q0-22 26-32z" fill="#ffd23f"/></g>`;
const SHOPS={
 sukkah:svg('0 0 360 500',`
  <path d="M30 500V150h300v350z" fill="#f4a261" ${O}/><path d="M80 150v350M130 150v350M180 150v350M230 150v350M280 150v350" stroke="#2b1230" stroke-width="3" opacity=".35"/><path d="M288 150h42v350h-42z" fill="#d97f3c" opacity=".7"/><path d="M30 500V150h300v350z" fill="none" ${O}/>
  <g fill="#5bb04a" ${O} stroke-width="4">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${22+i*42} 146q-22-28-8-${58+i%3*12} 26 14 30 ${58+i%3*12}z"/><path d="M${34+i*42} 148q4-34 32-42-2 34-32 42z" fill="#8da83a"/>`).join('')}</g>
  <path d="M10 142h340v18H10z" fill="#8a4b2a" ${O}/><path d="M34 164q40 34 74 0 36 34 72 0 36 34 72 0 36 34 74 0" fill="none" stroke="#fff" stroke-width="5"/><g ${O} stroke-width="3.5"><circle cx="71" cy="188" r="11" fill="#e8412f"/><circle cx="144" cy="188" r="11" fill="#ffd23f"/><circle cx="216" cy="188" r="11" fill="#7a3fa0"/><circle cx="289" cy="188" r="11" fill="#17a398"/></g>
  ${sign(212,'Arba Minim','#17a398','#fff')}
  <path d="M106 500V296h148v204z" fill="#7b4327" ${O}/><path d="M106 296h62q-4 120-54 170h-8zM254 296h-62q4 120 54 170h8z" fill="#e8412f" ${O}/>
  <g transform="translate(118 360) scale(.62)">${MINIM}</g><path d="M96 470h168v30H96z" fill="#fff" ${O}/>`),
 lot:svg('0 0 360 500',`
  <path d="M92 500V60M124 500V60M92 60h32M92 60l32 50-32 50 32 50-32 50 32 50-32 50" fill="none" ${O}/><path d="M20 60h320M108 20L20 60M108 20l200 40M108 20v40" fill="none" ${O}/><path d="M20 60h36v32H20z" fill="#6b5272" ${O}/><path d="M280 60v96" ${O} stroke-width="3.5"/><path d="M226 156h108v44H226z" fill="#ffd23f" ${O}/><path d="M280 156v44M253 178h54" ${O} stroke-width="3.5"/>
  <path d="M150 500V290h180v210z" fill="#d9c6d6" ${O}/><path d="M176 330h40v44h-40zM262 330h40v44h-40z" fill="#6b5272" ${O}/><path d="M150 290v-34M190 290v-50M240 290v-24M290 290v-44M330 290v-30" ${O}/>
  ${[0,1,2,3,4,5,6].map(i=>`<path d="M${14+i*48} 500V404l24-16 24 16v96z" fill="${i%2?'#fff':'#ff8b2b'}" ${O} stroke-width="4"/>`).join('')}
  ${sign(420,'Opening soon','#fff','#2b1230')}`),
 seforim:svg('0 0 360 500',`
  <path d="M26 500V96L62 58h236l36 38v404z" fill="#2f5fd0" ${O}/><path d="M298 58l36 38v404h-38V96z" fill="#214aae"/><path d="M26 500V96L62 58h236l36 38v404z" fill="none" ${O}/>
  <path d="M14 98h332" ${O} stroke-width="14"/><path d="M150 58q30-52 60 0z" fill="#ffd23f" ${O}/>
  ${win(66,124)}${win(159,124,'#ffb3c7')}${win(252,124)}
  ${sign(210,'Top Shelf','#ffd23f','#2b1230')}${awning(280,'#e8412f','#fff')}
  <rect x="42" y="350" width="172" height="112" fill="#7b4327" ${O}/>${bookRow(47,402,11,2)}${bookRow(47,458,11,5)}<path d="M42 404h172" ${O}/>
  <path d="M236 500V350h82v150z" fill="#17a398" ${O}/><rect x="250" y="364" width="54" height="66" fill="#ffe48a" ${O} stroke-width="4"/><circle cx="250" cy="446" r="4" fill="#2b1230"/>`),
 bakery:svg('0 0 360 500',`
  <path d="M26 500V150h308v350z" fill="#ffd23f" ${O}/><path d="M290 150h44v350h-44z" fill="#f2b01e"/><path d="M26 500V150h308v350z" fill="none" ${O}/>
  <path d="M10 152L70 62h220l60 90z" fill="#e8412f" ${O}/><path d="M55 86h250M39 110h282M24 132h312" stroke="#2b1230" stroke-width="3" opacity=".45"/>
  <g transform="translate(122 8)"><path d="M4 66Q-6 26 32 22q12-24 44-10 38-2 38 34 2 18-8 20z" fill="#c9772f" ${O}/><path d="M22 28q18 8 16 34M50 14q20 14 16 48M80 14q16 18 12 48" fill="none" ${O} stroke-width="4"/><path d="M30 36h.1M58 28h.1M86 34h.1M46 48h.1M76 50h.1" stroke="#ffe48a" stroke-width="6" stroke-linecap="round"/></g>
  ${sign(190,'Bracha Rush','#fff','#e8412f')}${awning(262,'#17a398','#fff')}
  <path d="M46 500V340h78v160z" fill="#e8412f" ${O}/><rect x="60" y="354" width="50" height="66" fill="#bdefff" ${O} stroke-width="4"/><circle cx="112" cy="444" r="4" fill="#2b1230"/>
  <rect x="146" y="336" width="172" height="92" fill="#fff4d6" ${O}/>
  <path d="M154 424q0-28 24-28t24 28zM206 424q0-34 26-34t26 34z" fill="#c9772f" ${O} stroke-width="4"/><circle cx="284" cy="406" r="18" fill="#e8412f" ${O} stroke-width="4"/><path d="M284 388q2-12 12-14" ${O} fill="none" stroke-width="4"/>
  <path d="M136 440h192l-10 60H146z" fill="#8a4b2a" ${O}/><g ${O} stroke-width="4"><circle cx="168" cy="440" r="15" fill="#ff8b2b"/><circle cx="200" cy="440" r="15" fill="#ff8b2b"/><circle cx="184" cy="426" r="15" fill="#ff8b2b"/><circle cx="246" cy="440" r="15" fill="#5bb04a"/><circle cx="278" cy="440" r="15" fill="#5bb04a"/><circle cx="262" cy="426" r="15" fill="#5bb04a"/></g>`),
 shul:svg('0 0 360 500',`
  <path d="M26 500V176h308v324z" fill="#fff4e3" ${O}/><path d="M292 176h42v324h-42z" fill="#f4d3b0"/><path d="M26 500V176h308v324z" fill="none" ${O}/>
  <path d="M84 176Q84 60 180 60t96 116z" fill="#17a398" ${O}/><path d="M236 78q40 30 40 98h-34q4-60-6-98z" fill="#0f8077"/><path d="M84 176Q84 60 180 60t96 116z" fill="none" ${O}/><path d="M180 60V34" ${O}/><path d="M180 6l9 16h-18zM180 28l-9-16h18z" fill="#ffd23f" stroke="#2b1230" stroke-width="3" stroke-linejoin="round"/>
  <path d="M12 178h336" ${O} stroke-width="14"/><circle cx="180" cy="126" r="25" fill="#ffe48a" ${O}/><path d="M180 108l16 27h-32zM180 144l-16-27h32z" fill="none" stroke="#2f5fd0" stroke-width="4" stroke-linejoin="round"/>
  ${sign(204,'Kiddush Quiz','#e8412f','#fff')}
  ${win(54,298,'#bdefff')}${win(264,298,'#bdefff')}
  <path d="M124 500V346a56 56 0 0 1 112 0v154z" fill="#7a3fa0" ${O}/><path d="M180 290v210" ${O}/><circle cx="168" cy="410" r="4" fill="#ffd23f"/><circle cx="192" cy="410" r="4" fill="#ffd23f"/>
  <path d="M96 500v-16h168v16z" fill="#f4a261" ${O}/>
  <g><path d="M30 440h74M36 440v58M98 440v58" ${O}/><path d="M46 438v-18h42v18z" fill="#a8552a" ${O} stroke-width="4"/><path d="M56 408q-6-8 0-16M70 408q-6-8 0-16" fill="none" ${O} stroke-width="3.5"/></g>`)
};
/* Pot, kugel, herring … for quiz results */
const FOOD_ART={
 cholent:`<path d="M60 40q-10-14 0-28M100 40q-10-14 0-28M140 40q-10-14 0-28" fill="none" ${O}/><path d="M24 84H8v22h18M176 84h16v22h-18" fill="none" ${O} stroke-width="9"/><path d="M24 68h152v62q0 28-28 28H52q-28 0-28-28z" fill="#e8412f" ${O}/><ellipse cx="100" cy="68" rx="76" ry="18" fill="#7b4327" ${O}/><g ${O} stroke-width="3"><ellipse cx="66" cy="66" rx="10" ry="6" fill="#ffe0b0"/><ellipse cx="106" cy="74" rx="10" ry="6" fill="#b04a2e"/><circle cx="134" cy="65" r="8" fill="#f2c14e"/><ellipse cx="92" cy="61" rx="8" ry="5" fill="#ffe0b0"/></g>`,
 kugel:`<path d="M20 86l84-40 78 34-84 44z" fill="#c9772f" ${O}/><path d="M20 86l78 38v38L20 124z" fill="#ffe48a" ${O}/><path d="M98 124l84-44v38l-84 44z" fill="#f2c14e" ${O}/><path d="M56 84l16-8M86 96l18-10M92 68l14-6M124 88l18-10M38 108l10 5M66 134l12 6M116 132l14-8M150 108l14-8" ${O} stroke-width="4"/>`,
 herring:`<ellipse cx="100" cy="112" rx="92" ry="44" fill="#fff" ${O}/><path d="M34 106q50-46 104-4l28-22q-4 26 0 50l-28-20q-54 40-104-4z" fill="#6fa9c4" ${O}/><circle cx="58" cy="102" r="5" fill="#2b1230"/><path d="M78 92q8 14 0 28" fill="none" ${O} stroke-width="4"/><circle cx="106" cy="102" r="14" fill="none" stroke="#7a3fa0" stroke-width="5"/><circle cx="126" cy="114" r="11" fill="none" stroke="#7a3fa0" stroke-width="5"/>`,
 rugelach:`<path d="M20 130q0-70 80-74 80 4 80 74-22 14-34-8-44-26-92 0-12 22-34 8z" fill="#c9772f" ${O}/><path d="M66 66q-10 22-4 48M100 56v50M134 66q10 22 4 48" fill="none" ${O}/><path d="M50 90h.1M84 78h.1M118 80h.1M152 92h.1M84 96h.1" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
 sushi:`<path d="M14 132h172v16H14zM36 148v14M164 148v14" fill="#c9772f" ${O}/>${[[56,100],[106,100],[156,100],[81,58],[131,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="26" fill="#1e4d40" ${O}/><circle cx="${x}" cy="${y}" r="18" fill="#fff"/><circle cx="${x-4}" cy="${y-3}" r="7" fill="#f27c6b"/><circle cx="${x+6}" cy="${y+4}" r="6" fill="#5bb04a"/>`).join('')}`,
 seltzer:`<path d="M72 160q-8 0-8-10V78q0-14 22-28V28h28v22q22 14 22 28v72q0 10-8 10z" fill="#bdefff" ${O}/><path d="M82 12h36v18H82z" fill="#2f5fd0" ${O}/><rect x="64" y="90" width="72" height="38" fill="#fff" ${O}/><path d="M76 109q8-10 16 0t16 0 16 0" fill="none" stroke="#2f5fd0" stroke-width="5"/><g fill="#fff" stroke="#2b1230" stroke-width="3"><circle cx="86" cy="142" r="5"/><circle cx="108" cy="146" r="4"/><circle cx="100" cy="74" r="5"/><circle cx="118" cy="70" r="4"/></g>`,
 kichel:`<path d="M20 118L70 74l-44-26 74 10 76-14-46 34 52 40-80-14z" fill="#e6c98d" ${O}/><path d="M22 142l54-24 22 10 26-12 56 28-80 14z" fill="#d8b56f" ${O}/><path d="M60 58h.1M92 78h.1M124 64h.1M140 102h.1M66 104h.1M108 98h.1" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
 yerushalmi:`<path d="M26 84v40q0 34 74 34t74-34V84z" fill="#8e4b23" ${O}/><ellipse cx="100" cy="80" rx="74" ry="34" fill="#b0652f" ${O}/><path d="M46 82q50-34 106-6M56 94q50-28 98-8M72 60q36-8 62 4M44 122q8 12 22 14M88 144q26 4 44-4" fill="none" stroke="#e9b23c" stroke-width="5" stroke-linecap="round"/><path d="M82 78h.1M118 88h.1M100 70h.1M138 78h.1M66 88h.1" stroke="#2b1230" stroke-width="5" stroke-linecap="round"/>`
};
