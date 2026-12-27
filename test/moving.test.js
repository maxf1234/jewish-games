const test=require('node:test'),assert=require('node:assert');
const {TOWNS}=require('../js/moving-data.js'),L=require('../js/moving-logic.js'),{seeded}=require('../js/shelf-data.js');
const {MOVE_QS,moveRank,townAnswers,quilt}=L;
test('every town answers every question with a real option',()=>{for(const t of TOWNS){const q=quilt(townAnswers(t));assert.equal(q.length,12);q.forEach((n,i)=>assert.ok(n>=0,t.id+' '+MOVE_QS[i].id))}});
test('ids, names and clues are unique, and a clue never names its town',()=>{for(const k of['id','n','clue'])assert.equal(new Set(TOWNS.map(t=>t[k])).size,TOWNS.length,k);
 for(const t of TOWNS){const c=t.clue.toLowerCase();for(const part of t.n.replace(/\(.*?\)/g,'').split(/ and |, /)){const w=part.trim().toLowerCase();if(w.length>3)assert.ok(!c.includes(w),`${t.id}: ${t.clue}`)}}});
test('no two towns have the same quilt',()=>{const seen={};for(const t of TOWNS){const k=quilt(townAnswers(t)).join();assert.ok(!seen[k],`${t.id} = ${seen[k]}`);seen[k]=t.id}});
test('answering as a town would puts that town among the four signs',()=>{let first=0;const bad=[];for(const t of TOWNS){const r=moveRank(townAnswers(t),TOWNS).findIndex(x=>x.t===t);if(!r)first++;if(r>3)bad.push(t.id+' '+r)}console.log('comes first for',first,'of',TOWNS.length);assert.deepEqual(bad,[])});
test('random players reach many towns and no town dominates',()=>{const rnd=seeded(3),c={},N=4000,any=a=>a[Math.floor(rnd()*a.length)];for(let i=0;i<N;i++){const a={};for(const q of MOVE_QS)a[q.id]=q.id==='shuls'?[...new Set([any(q.o)[0],any(q.o)[0]])].sort():any(q.o)[0];const t=any(moveRank(a,TOWNS).slice(0,4)).t.id;c[t]=(c[t]||0)+1}
 const top=Object.entries(c).sort((a,b)=>b[1]-a[1]);console.log(top.length,'towns reached; most common',top.slice(0,5));assert.ok(top.length>TOWNS.length*.7);assert.ok(top[0][1]/N<.08)});
test('skipping everything still gives an answer',()=>{assert.equal(moveRank({road:null,shuls:null},TOWNS).length,TOWNS.length)});
