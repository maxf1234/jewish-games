const test=require('node:test'),assert=require('node:assert');
const {PROMPTS,findAnswer,seeded,shuffle}=require('../js/shelf-data.js');
const {FOODS,QUESTIONS,scoreQuiz}=require('../js/kiddush-data.js');
const get=(q,t)=>findAnswer(PROMPTS.find(p=>p.q.includes(q)),t)?.name;
test('every listed spelling finds its own answer',()=>{for(const p of PROMPTS)for(const [tier,s] of p.a.entries())for(const x of s.split(','))for(const n of x.split('/')){const f=findAnswer(p,n);assert.equal(f?.name,x.split('/')[0],p.q+': '+n);assert.equal(f.tier,tier)}});
test('closed lists are complete',()=>{const n=q=>PROMPTS.find(p=>p.q.includes(q)).list.length;assert.equal(n('parsha'),54);assert.equal(n('masechta'),63);assert.equal(n('makkos'),10);assert.equal(n('shevatim'),14)});
test('spelling is forgiving, nonsense is not',()=>{
 for(const [q,t,w] of [['special day','Hanuka','Chanukah'],['special day','shavuot','Shavuos'],['masechta','Brachot','Berachos'],['masechta','ketubot','Kesubos'],['parsha','bereshit','Bereishis'],['parsha','vayeira','Vayera'],['parsha','parshat noach','Noach'],['Tanna','akiva','Rabbi Akiva'],['city','Beer-Sheva','Beer Sheva'],['parsha','pizza',undefined],['parsha','',undefined],['king','Moshe',undefined]]) assert.equal(get(q,t),w,t)});
test('a date always gives the same prompts',()=>{const d=()=>shuffle(PROMPTS,seeded(20261225)).slice(0,6).map(p=>p.q);assert.deepEqual(d(),d());assert.equal(new Set(d()).size,6)});
test('every kiddush food can be reached, none dominates',()=>{const c={};const N=4**QUESTIONS.length;for(let i=0;i<N;i++){const p=QUESTIONS.map((_,k)=>(i>>(2*k))&3);const r=scoreQuiz(p);c[r]=(c[r]||0)+1}
 console.log(Object.fromEntries(Object.entries(c).map(([k,v])=>[k,(v/N*100).toFixed(1)+'%'])));for(const f in FOODS){assert.ok(c[f]/N>.05,f);assert.ok(c[f]/N<.25,f);assert.ok(FOODS[FOODS[f].match])}});
const {ARBA}=require('../js/arba-data.js'),{sunset,holyDay,closedNow,civil}=require('../js/shabbos.js'),{BRACHA_FOODS,RISHONA,ACHARONA}=require('../js/bracha-data.js');
test('arba minim puzzles are 4 by 4 with no repeated word',()=>{for(const p of ARBA){assert.equal(p.length,4);const w=p.flatMap(x=>x[1]);assert.equal(w.length,16);assert.equal(new Set(w).size,16,p[0][0])}});
test('every food has a valid bracha and every bracha has a food',()=>{for(const f of BRACHA_FOODS){assert.ok(RISHONA[f.b],f.n);assert.ok(ACHARONA[f.a],f.n)}for(const b in RISHONA)assert.ok(BRACHA_FOODS.some(f=>f.b===b));for(const a in ACHARONA)assert.ok(BRACHA_FOODS.some(f=>f.a===a))});
test('sunset is right to within three minutes',()=>{const near=(a,b)=>assert.ok(Math.abs(a-Date.parse(b))<18e4,new Date(a).toISOString()+' vs '+b);
 near(sunset(2024,5,20,40.71,-74.01),'2024-06-20T20:31-04:00');near(sunset(2024,11,21,40.71,-74.01),'2024-12-21T16:32-05:00');near(sunset(2024,5,20,51.51,-.13),'2024-06-20T21:21+01:00')});
test('yom tov dates',()=>{const h=(y,m,d,i)=>holyDay(civil(y,m-1,d),i);assert.equal(h(2026,9,12),'Yom Tov');assert.equal(h(2026,9,21),'Yom Kippur');assert.equal(h(2027,4,22),'Yom Tov');assert.equal(h(2027,4,23),'Yom Tov');assert.equal(h(2027,4,23,true),null);assert.equal(h(2027,6,11),'Yom Tov');assert.equal(h(2026,12,26),'Shabbos');assert.equal(h(2026,12,25),null)});
test('the street closes and reopens',()=>{const c=(t,z)=>closedNow(Date.parse(t),z),NY='America/New_York';
 assert.equal(c('2026-12-25T14:00-05:00',NY),null);assert.ok(c('2026-12-25T16:30-05:00',NY));assert.ok(c('2026-12-26T18:00-05:00',NY));assert.equal(c('2026-12-26T21:00-05:00',NY),null);assert.equal(c('2026-12-23T18:00-05:00',NY),null);
 /* Pesach 2027 starts Wednesday night and runs into Shabbos: one long closing outside Israel */
 assert.equal(new Date(c('2027-04-22T12:00-04:00',NY).until).toLocaleDateString('en-US',{timeZone:NY}),'4/24/2027');
 for(const z of ['Asia/Jerusalem','Europe/London','Australia/Sydney','America/Los_Angeles','Asia/Tokyo','Pacific/Auckland','Pacific/Honolulu']){const f=new Intl.DateTimeFormat('en-US',{timeZone:z,weekday:'short',hour:'numeric',hourCycle:'h23'});
  /* zones without listed cities stay shut until 11:12 pm, so Saturday 11 pm is not checked */
  for(let t=Date.parse('2027-02-14T00:00Z');t<Date.parse('2027-02-28T00:00Z');t+=36e5){const [wd,hr]=f.format(t).split(', '),x=!!closedNow(t,z);if(wd==='Sat'&&+hr<17)assert.ok(x,z+wd+hr);if(!['Fri','Sat'].includes(wd)||(wd==='Fri'&&+hr<13))assert.ok(!x,z+wd+hr)}}});
