/* Serves the site and connects phones to a Party Night host. No dependencies, nothing written to disk:
   rooms and nicknames live in memory and disappear when the party ends.
   The host's browser runs the game; this only passes messages along. */
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const ROOT=__dirname,LETTERS='BCDFGHJKLMNPQRSTVWXZ',MAX_PLAYERS=60,MAX_ROOMS=2000,IDLE=2*60*60e3;
const TYPES={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8'};
const rooms=new Map(),made=new Map();
const key=()=>crypto.randomBytes(16).toString('hex');
const same=(a,b)=>typeof a==='string'&&a.length===b.length&&crypto.timingSafeEqual(Buffer.from(a),Buffer.from(b));
const push=(res,m)=>{if(res&&!res.writableEnded)res.write(`data: ${JSON.stringify(m)}\n\n`)};
/* Hosts such as Railway cut every connection after 15 minutes. The browser is back in a second or two, so
   keep what the host's screen misses, and do not call a phone gone until it has had time to return. */
const BACK=5e3,toHost=(r,m)=>{if(r.host)push(r.host,m);else if(r.missed.length<1000)r.missed.push(m)};
class Refuse extends Error{constructor(code,m){super(m);this.code=code}}
function body(req){return new Promise((ok,no)=>{let s='',n=0;req.on('data',d=>{n+=d.length;if(n>16384){no(new Refuse(413,'Too big'));req.destroy()}else s+=d});req.on('error',no);
  req.on('end',()=>{try{const j=JSON.parse(s||'{}');if(!j||typeof j!=='object')throw 0;ok(j)}catch{no(new Refuse(400,'Bad request'))}})})}
const room=c=>{const r=rooms.get(String(c||'').toUpperCase());if(!r)throw new Refuse(404,'No party has that code');r.touched=Date.now();return r};
function drop(code){const r=rooms.get(code);if(!r)return;push(r.host,{type:'gone'});r.host?.end();for(const p of r.players.values()){push(p.res,{type:'gone'});p.res?.end()}rooms.delete(code)}
const api={
  'GET /party/ping':()=>({party:true}),
  'POST /party/create':(b,req)=>{
    const ip=req.socket.remoteAddress,now=Date.now(),recent=(made.get(ip)||[]).filter(t=>now-t<60e3);
    if(recent.length>=60||rooms.size>=MAX_ROOMS)throw new Refuse(429,'Too many parties right now. Try again in a minute');
    made.set(ip,[...recent,now]);
    let code;do code=Array.from({length:4},()=>LETTERS[crypto.randomInt(LETTERS.length)]).join('');while(rooms.has(code));
    const r={code,key:key(),host:null,missed:[],players:new Map(),last:null,touched:now};rooms.set(code,r);return{code,key:r.key}},
  'POST /party/join':b=>{const r=room(b.code),name=String(b.name||'').replace(/[\p{C}\s]+/gu,' ').trim().slice(0,14);
    if(!name)throw new Refuse(400,'Type a name first');if(r.players.size>=MAX_PLAYERS)throw new Refuse(409,'This party is full');
    if([...r.players.values()].some(p=>p.name.toLowerCase()===name.toLowerCase()))throw new Refuse(409,'Someone already has that name');
    const id=crypto.randomBytes(4).toString('hex'),p={id,key:key(),name,res:null};r.players.set(id,p);toHost(r,{type:'join',id,name});return{id,key:p.key,name,code:r.code}},
  /* asked before reconnecting: is this party still open to me? */
  'POST /party/here':b=>{const r=room(b.code),p=b.id?r.players.get(b.id):r;if(!p||!same(b.key,p.key))throw new Refuse(403,'You are not in this party');return{ok:true}},
  /* a player's answer goes to the host only */
  'POST /party/answer':b=>{const r=room(b.code),p=r.players.get(b.id);if(!p||!same(b.key,p.key))throw new Refuse(403,'You are not in this party');
    toHost(r,{type:'answer',id:p.id,round:Number(b.round),i:Number(b.i)});return{ok:true}},
  /* the host's screen goes to everyone, with a private part for each player */
  'POST /party/host':b=>{const r=room(b.code);if(!same(b.key,r.key))throw new Refuse(403,'Not your party');
    if(b.kick){const p=r.players.get(b.kick);if(p){push(p.res,{type:'gone'});p.res?.end();r.players.delete(b.kick)}}
    if(b.end){drop(r.code);return{ok:true}}
    if(b.state){r.last=b;for(const p of r.players.values())push(p.res,{type:'state',state:b.state,me:b.each?.[p.id]})}return{ok:true}}
};
function listen(req,res,q){
  const r=room(q.get('code')),id=q.get('id'),p=id?r.players.get(id):null;
  if(id?!p||!same(q.get('key'),p.key):!same(q.get('key'),r.key))throw new Refuse(403,'You are not in this party');
  res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store','X-Accel-Buffering':'no'});res.write('retry: 1500\n\n');
  if(p){p.res?.end();p.res=res;toHost(r,{type:'on',id});if(r.last)push(res,{type:'state',state:r.last.state,me:r.last.each?.[id]})}
  else{r.host?.end();r.host=res;push(res,{type:'players',players:[...r.players.values()].map(x=>({id:x.id,name:x.name,on:!!x.res||Date.now()-x.left<BACK}))});for(const m of r.missed.splice(0))push(res,m)}
  const beat=setInterval(()=>res.write(': still here\n\n'),20e3);
  req.on('close',()=>{clearInterval(beat);if(p&&p.res===res){p.res=null;p.left=Date.now();setTimeout(()=>{if(!p.res&&r.players.get(id)===p)toHost(r,{type:'off',id})},BACK).unref()}else if(r.host===res)r.host=null});
}
function file(res,name){
  if(name==='/')name='/index.html';
  if(!/^\/(index\.html|css\/[\w.-]+\.css|js\/[\w.-]+\.js)$/.test(name))throw new Refuse(404,'Not found');
  const data=fs.readFileSync(path.join(ROOT,name));res.writeHead(200,{'Content-Type':TYPES[path.extname(name)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});res.end(data);
}
const server=http.createServer(async(req,res)=>{
  try{const u=new URL(req.url,'http://x'),route=`${req.method} ${u.pathname}`;
    if(route==='GET /party/listen')return listen(req,res,u.searchParams);
    if(Object.hasOwn(api,route)){const out=api[route](req.method==='POST'?await body(req):{},req);res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});return res.end(JSON.stringify(out))}
    if(req.method==='GET'||req.method==='HEAD')return file(res,u.pathname);throw new Refuse(404,'Not found');
  }catch(e){if(res.headersSent)return res.end();const code=e.code==='ENOENT'?404:e instanceof Refuse?e.code:500;if(code===500)console.error(e);res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify({error:code===500?'Something went wrong':e.message}))}
});
setInterval(()=>{const now=Date.now();for(const [c,r] of rooms)if(now-r.touched>IDLE)drop(c);for(const [ip,t] of made)if(now-t.at(-1)>60e3)made.delete(ip)},60e3).unref();
if(require.main===module)server.listen(process.env.PORT||3000,()=>console.log('Open http://localhost:'+server.address().port));
module.exports={server};
