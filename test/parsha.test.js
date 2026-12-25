const test=require('node:test'),assert=require('node:assert');
/* the browser shares these between script files */
Object.assign(globalThis,{civil:require('../js/shabbos.js').civil,shuffle:require('../js/shelf-data.js').shuffle});
const P=require('../js/parsha-data.js'),{seeded}=require('../js/shelf-data.js');
const on=(s,il)=>P.parshaFor(new Date(s+'T12:00Z'),il).nums.map(P.pname).join('-');
test('54 parshiyos, each with three events and two full questions',()=>{assert.equal(P.PARSHIYOS.length,54);const all=P.PARSHIYOS.flatMap(p=>p[1]);assert.equal(new Set(all).size,162);
 for(const [n,e,q] of P.PARSHIYOS){assert.equal(e.length,3,n);assert.equal(q.length,2,n);for(const x of q){assert.equal(x.length,5,n);assert.equal(new Set(x).size,5,n+x[0])}}});
test('the right parsha on known dates',()=>{for(const [d,w,il] of [
 ['2026-12-25','Vayechi'],['2025-03-22','Vayakhel'],['2025-03-29','Pekudei'],['2023-03-18','Vayakhel-Pekudei'],['2025-07-26','Matos-Masei'],['2025-08-02','Devarim'],['2023-07-01','Chukas-Balak'],['2025-09-20','Nitzavim'],['2025-09-27','Vayelech'],['2023-09-09','Nitzavim-Vayelech'],['2025-10-04','Haazinu'],['2025-10-18','Bereishis'],['2016-05-07','Acharei Mos'],['2016-04-30','Acharei Mos',true],['2016-06-11','Naso',true],['2016-06-11','Bamidbar']])assert.equal(on(d,il),w,d)});
test('every reading year covers all 54 in order',()=>{for(let y=5770;y<5870;y++)for(const il of[false,true])assert.deepEqual([...P.readings(y,il).values()].flat(),[...Array(53)].map((_,i)=>i+1),y+' '+il)});
test('every question has four different options including the right one',()=>{const rnd=seeded(3);const check=q=>{assert.equal(q.options.length,4,q.q);assert.equal(new Set(q.options).size,4,q.q+q.options);assert.ok(q.options.includes(q.right))};
 for(let i=0;i<60;i++){for(let n=1;n<55;n++){const r=P.weekRound([n],rnd);assert.ok(r.length>=5);r.forEach(check);assert.equal(new Set(r.map(x=>x.q+x.right)).size,r.length)}P.weekRound([42,43],rnd).forEach(check);P.quoteRound(rnd).forEach(check);for(const s of['',...P.SEFARIM.map(x=>x[0])]){const m=P.mixRound(s,rnd);assert.equal(m.length,10);m.forEach(check)}}});
