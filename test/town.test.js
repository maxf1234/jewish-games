const test=require('node:test'),assert=require('node:assert');
const T=require('../js/town-data.js'),{seeded}=require('../js/shelf-data.js');
function play(rnd,smart){const t=T.newTown();while(!t.over){const e=T.drawEvent(t,rnd);assert.ok(e,'ran out of events');
 const val=x=>{const a=T.apply({...t},x);return a.m<0?-1e3:Math.min(a.p,45)+Math.min(a.l,45)+Math.min(a.k,45)+a.m*.6+a.f*.3+(a.p+a.l+a.k)*.2-(Math.min(a.p,a.l,a.k)<15?40:0)};
 const o=smart?e.o.reduce((a,b)=>val(b[2])>val(a[2])?b:a):e.o[Math.floor(rnd()*e.o.length)];T.apply(t,o[2]);
 const b=Object.keys(T.BUILDINGS).filter(b=>T.canBuild(t,b)&&(!smart||t.m-T.BUILDINGS[b].cost>=4));
 if(b.length&&(smart||rnd()<.5)){const pick=smart&&t.k<40&&b.includes('lot')?'lot':b[Math.floor(rnd()*b.length)];T.buildIt(t,pick)}T.endWeek(t)}return t}
test('events are complete',()=>{for(const e of T.EVENTS){assert.ok(e.o.length>=2,e.t);for(const o of e.o){assert.equal(o.length,3,e.t);assert.ok(Object.keys(o[2]).every(k=>'mplkf'.includes(k)))}for(const b of[e.need,e.not])if(b)assert.ok(T.BUILDINGS[b])}});
test('a careful mayor usually makes it, a careless one often does not',()=>{const rnd=seeded(7),N=3000;for(const smart of[false,true]){const r={},s=[];let b=0;for(let i=0;i<N;i++){const t=play(rnd,smart);r[t.over]=(r[t.over]||0)+1;if(t.over==='win'){s.push(T.townScore(t));b+=t.built.length}}s.sort((a,b)=>a-b);
 console.log(smart?'careful':'random',r,'scores 10/50/90%',[.1,.5,.9].map(q=>s[Math.floor(q*s.length)]),'built',(b/s.length).toFixed(1));const w=(r.win||0)/N;assert.ok(smart?w>.8:w>.15&&w<.6,'win rate '+w)}});
