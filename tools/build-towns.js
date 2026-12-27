/* Turns the research fact sheets into js/moving-data.js. Run: node tools/build-towns.js */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),dir=path.join(root,'research_notes/Jewish community profiles');
const want=[...fs.readFileSync(dir+'/LIST.md','utf8').matchAll(/^- `(.+?)`/gm)].map(m=>m[1]);
const fixes=fs.existsSync(dir+'/fixes.json')?JSON.parse(fs.readFileSync(dir+'/fixes.json')):{};
const MIX=['chassidish','yeshivish','chabad','modern','sephardi','traditional'],by={},bad=[];
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.json')&&f!=='fixes.json'))for(const t of JSON.parse(fs.readFileSync(dir+'/'+f)))by[t.id]={...t,...fixes[t.id]};
const oneOf={country:['US','UK','AU'],home:['apartment','rowhouse','house','bigyard','highrise'],view:['beach','skyline','mountains','trees','river','desert','farmland','streets'],school:['none','small','dayschool','several','everything'],commute:['walk','subway','train','drive','remote'],trend:['growing','steady','shrinking']};
const range={size:[1,5],price:[1,5],climate:[1,5],food:[0,5],learning:[0,3],pace:[1,5],age:[1,5]};
/* American towns get American spelling */
const US=[['eighbour','eighbor'],['olour','olor'],['onour','onor'],['avourite','avorite'],['entre\\b','enter'],['storey\\b','story'],['metre','meter'],['heatre\\b','heater'],['umour','umor'],['modelled','modeled']].map(([a,b])=>[new RegExp(a,'g'),b]);
const spell=(t,x)=>t.country==='US'&&x?US.reduce((s,[a,b])=>s.replace(a,b),x):x;
const out=[];
for(const id of want){const t=by[id];if(!t){bad.push(id+': missing');continue}
  for(const k in oneOf)if(!oneOf[k].includes(t[k]))bad.push(`${id}: ${k}=${t[k]}`);
  for(const k in range)if(!Number.isInteger(t[k])||t[k]<range[k][0]||t[k]>range[k][1])bad.push(`${id}: ${k}=${t[k]}`);
  if(MIX.some(m=>!Number.isInteger(t.mix?.[m])))bad.push(id+': mix');
  if(!t.clue||!t.line||!(t.known?.length>=2)||!(t.sources?.length>=1))bad.push(id+': text');
  out.push({id,n:t.name,w:t.where,c:t.country,pop:spell(t,t.pop)||'',s:t.size,m:MIX.map(m=>t.mix[m]),p:t.price,pn:t.priceNote||'',cl:t.climate,h:t.home,v:t.view,f:t.food,sc:t.school,l:t.learning,co:t.commute,pa:t.pace,a:t.age,tr:t.trend,e:t.eruv,mk:t.mikvah,k:t.known.slice(0,3).map(x=>spell(t,x)),clue:spell(t,t.clue),line:spell(t,t.line),ok:t.confidence,src:t.sources.slice(0,3)});
}
fs.writeFileSync(root+'/js/moving-data.js','/* Made by tools/build-towns.js from the research notes. Change the notes, not this file. */\nconst TOWNS=[\n'+out.map(t=>JSON.stringify(t)).join(',\n')+'\n];\nif(typeof module!==\'undefined\')module.exports={TOWNS};\n');
console.log(out.length+' of '+want.length+' towns written');if(bad.length){console.log(bad.join('\n'));process.exitCode=1}
