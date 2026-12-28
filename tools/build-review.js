/* Builds the reviewer's list of every Torah answer from the live game data: node tools/build-review.js
   Writes review/torah-review.html and review/torah-review.json (the PDF and spreadsheet are made from these). */
const fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..'),J=f=>require(path.join(ROOT,'js',f));
const SB=J('shabbos.js');Object.assign(globalThis,{civil:SB.civil},J('shelf-data.js'));
const P=J('parsha-data.js'),B=J('bracha-data.js'),A=J('arba-data.js').ARBA,PY=J('party-data.js').TRIVIA,SRC=require('./parsha-sources.js');
const S=J('shelf-data.js');
const groups=[],esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const group=(id,title,note,rows)=>groups.push({id,title,note,rows:rows.map((r,i)=>r.head?r:{...r})});
const number=(p,rows)=>{let n=0;for(const r of rows)if(!r.head)r.no=p+(++n);return rows};
/* brachos */
group('B','Brachos','Common Ashkenazi practice. The game asks for the bracha before, and at the harder level the bracha after. It assumes enough was eaten to need one, and that cake and cookies are a snack, not a meal.',
 number('B',B.BRACHA_FOODS.map(f=>({q:f.n,a:`${B.RISHONA[f.b]}. After: ${B.ACHARONA[f.a]}`,note:f.w}))));
/* parsha */
const pr=[];P.PARSHIYOS.forEach(([name,ev,qs],i)=>{const [sefer,...r]=SRC[i];pr.push({head:`${name} (${sefer})`});
 ev.forEach((e,k)=>pr.push({q:e,a:`Happens in ${name}`,where:r[k]}));qs.forEach(([q,a,...w],k)=>pr.push({q,a,wrong:w,where:r[3+k]==='-'?'Layout, not a pasuk':r[3+k]}))});
group('P','Parsha','Used in Parsha Express and Party Night. For each parsha: three things that happen in it, then two questions.',number('P',pr));
group('W','Who said it?','Loose English translations, meant to sound like speech.',number('W',P.QUOTES.map(([n,q,w,where])=>({q:`“${q}”`,a:w,where}))));
group('T','Party trivia','From Party Night. General Jewish knowledge.',number('T',PY.map(([q,a,...w])=>({q,a,wrong:w}))));
/* word puzzle */
const ar=[];A.forEach((z,i)=>{ar.push({head:`Puzzle ${i+1}`});z.forEach(([t,w])=>ar.push({q:t,a:w.join(', ')}))});
group('A','Word puzzle groups','From Arba Minim. Each group of four must really belong together.',number('A',ar));
/* top shelf */
const tr=[];S.PROMPTS.forEach(p=>{tr.push({head:p.q+(p.note?` (${p.note})`:'')});p.a.forEach((l,i)=>tr.push({q:`${S.SHELVES[i]}, ${S.POINTS[i]} points`,a:l.split(',').map(x=>x.split('/')[0]).join(', ')}))});
group('L','Accepted answers in Top Shelf','Players type these. Please look for anything that does not belong and anything important that is missing. Other spellings are accepted too.',number('L',tr));
/* town */
const EV=['Shabbos guests','The eruv is down','Menorah on Main Street','Purim in town','Pesach is coming'];
const T=J('town-data.js'),evs=Object.values(T).find(v=>Array.isArray(v)&&v[0]&&v[0].t);
group('R','Jokes that touch halacha','From Run the Town, a comedy game. Is the tone all right?',number('R',evs.filter(e=>EV.includes(e.t)).map(e=>({q:e.q,a:e.o.map(o=>`${o[0]}: ${o[1]}`).join(' / ')}))));
/* closing times, read from the site's own clock */
const min=6e4,fmt=(t,z)=>new Intl.DateTimeFormat('en-US',{timeZone:z,weekday:'short',hour:'numeric',minute:'2-digit'}).format(t);
const rows=[];for(const [label,z] of[['New York time zone','America/New_York'],['Chicago time zone','America/Chicago'],['Los Angeles time zone','America/Los_Angeles'],['London','Europe/London'],['Israel','Asia/Jerusalem']])
 for(const [d,start] of[['Shabbos, 1 to 2 January 2027',Date.UTC(2027,0,1,6)],['Shabbos, 25 to 26 June 2027',Date.UTC(2027,5,25,6)]]){let a=start;while(!SB.closedNow(a,z))a+=min;const u=SB.closedNow(a,z).until;rows.push({q:`${label}: ${d}`,a:`Closes ${fmt(a,z)}, opens ${fmt(u,z)}`})}
group('S','Shabbos and Yom Tov closing','The site closes 30 minutes before the earliest sunset in the visitor’s time zone and opens 72 minutes after the latest one, so in most cities it closes earlier and opens later than needed. It keeps two days of Yom Tov outside Israel and one inside. It stays open on Chol Hamoed, Purim, Chanukah and all fast days except Yom Kippur.',number('S',rows));
/* the ones where a rav may well say something different */
const find=(g,t)=>{const r=groups.find(x=>x.id===g).rows.find(r=>!r.head&&r.q.includes(t));if(!r)throw Error('not found: '+t);return r.no};
const FIRST=[
 [find('S','New York'),'Should the site also close, or show something different, on Tisha B’Av? It is open now. Are 30 minutes before sunset and 72 minutes after it the right margins?'],
 [find('B','Chocolate cake'),'Marked Mezonos and Al Hamichyah. This is only right as a snack. Should the game say so?'],
 [find('B','Milk chocolate'),'Marked Shehakol as the common custom. Some hold differently. Keep it or drop it?'],
 [find('B','Grapes'),'The bracha after is called “Al Ha’etz” for grapes, dates, olives and pomegranate. The game does not mention the different ending for fruit from Eretz Yisrael.'],
 [find('W','Drink, and I'),'The words follow the pasuk where Avraham’s servant repeats what Rivkah said, not the moment she said it.'],
 [find('P','Who died in Kadesh'),'The pasuk gives only the month. The fortieth year comes from the mefarshim.'],
 [find('P','How many journeys'),'42 is the traditional count. The parsha lists the places without giving a total.'],
 [find('T','How many strings hang'),'Marked eight. It is four strings folded over. Is the wording fair?'],
 [find('T','How many shofar blasts'),'Marked 100, as most shuls do.'],
 [groups.find(x=>x.id==='L').rows.filter(r=>!r.head&&/Yom Haatzmaut/.test(r.a))[0].no,'“Name a special day” accepts Yom Haatzmaut, Yom Yerushalayim, Yom Hazikaron, Sigd and Mimouna. Is that right for this site?']
];
const total=groups.reduce((n,g)=>n+g.rows.filter(r=>!r.head).length,0);
const row=(r,src)=>r.head?`<tr class="h"><th colspan="${src?5:4}">${esc(r.head)}</th></tr>`:`<tr><td class="n">${r.no}</td><td>${esc(r.q)}</td><td><b>${esc(r.a)}</b>${r.wrong?`<small>Wrong choices: ${esc(r.wrong.join(', '))}</small>`:''}${r.note?`<small>${esc(r.note)}</small>`:''}</td>${src?`<td class="w">${esc((r.where||'').replace(/,/g,', '))}</td>`:''}<td class="c"><i></i></td></tr>`;
const sections=groups.map(g=>`<section><h2>${esc(g.title)}</h2><p>${esc(g.note)}</p><table${['P','W'].includes(g.id)?'':` class="${'AL R'.includes(g.id)?'long':'ns'}"`}><thead><tr><th>No.</th><th>${g.id==='B'?'Food':g.id==='L'?'Shelf':g.id==='A'?'Group':'Question or clue'}</th><th>What the site says</th>${['P','W'].includes(g.id)?'<th>Source</th>':''}<th>OK, or correction</th></tr></thead>${g.rows.map(r=>row(r,['P','W'].includes(g.id))).join('')}</table></section>`).join('');
const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Torah answers to review</title><style>
@page{size:letter;margin:14mm 13mm 16mm}*{box-sizing:border-box}body{margin:0;font:10.5pt/1.4 "Liberation Sans",Arial,sans-serif;color:#111}h1{font-size:25pt;line-height:1.1;margin:0 0 8pt}h2{font-size:16pt;margin:20pt 0 3pt;break-after:avoid}p{margin:0 0 8pt;max-width:165mm}
section>p{break-after:avoid}table{width:100%;border-collapse:collapse;table-layout:fixed}thead{display:table-header-group}th{text-align:left;font-size:9pt}thead th{border-bottom:1.5pt solid #111;padding:3pt 5pt;vertical-align:bottom}td{border-bottom:.5pt solid #999;padding:4.5pt 5pt;vertical-align:top;overflow-wrap:anywhere}tr{break-inside:avoid}
th:nth-child(1){width:12mm}th:nth-child(3){width:58mm}th:nth-child(4){width:25mm}th:nth-child(5){width:42mm}.h th{width:auto;font-size:11pt;padding:9pt 5pt 3pt;border-bottom:.5pt solid #999;background:#eee}.h{break-after:avoid}
.ns th:nth-child(3){width:75mm}.ns th:nth-child(4),.long th:nth-child(4){width:42mm}.long th:nth-child(3){width:92mm}.long td b{font-weight:400}
small{display:block;font-size:8.5pt;color:#444;margin-top:1pt}.n,.w{font-size:9pt}.c i{display:block;width:4.2mm;height:4.2mm;border:1pt solid #111}.first td:nth-child(2){font-size:10.5pt}.first th:nth-child(2){width:auto}.first th:nth-child(3){width:48mm}
.sign{display:flex;gap:10mm;margin:12pt 0 16pt}.sign span{flex:1;border-bottom:1pt solid #111;padding-bottom:12pt;font-size:9pt}ul{margin:0 0 8pt;padding-left:16pt}</style></head><body>
<h1>Torah answers to review</h1><p>These are the Torah, halacha and Jewish knowledge answers on a new website of Jewish games. Please check them before families and schools start using it.</p>
<div class="sign"><span>Reviewed by</span><span>Date</span></div>
<ul><li>Tick the box if the answer is right. Otherwise write the correction beside it.</li><li>Every line has a number, so corrections can also be sent as a message, such as “P14: should be…”.</li><li>There are ${total} lines. If time is short, start with the ${FIRST.length} questions on this page.</li><li>The answers were written by an AI. The parsha and quote sources were compared with an online Chumash. Nothing else has been checked against a source.</li><li>Hashem’s name does not appear in Hebrew anywhere in this list.</li></ul>
<h2>Please look at these first</h2><table class="first"><thead><tr><th>No.</th><th>Question for you</th><th>Your answer</th></tr></thead>${FIRST.map(([n,t])=>`<tr><td class="n">${n}</td><td>${esc(t)}</td><td></td></tr>`).join('')}</table>
${sections}</body></html>`;
fs.mkdirSync(path.join(ROOT,'review'),{recursive:true});fs.writeFileSync(path.join(ROOT,'review/torah-review.html'),html);
fs.writeFileSync(path.join(ROOT,'review/torah-review.json'),JSON.stringify({groups,first:FIRST}));console.log(total,groups.map(g=>g.title+' '+g.rows.filter(r=>!r.head).length).join('; '));
