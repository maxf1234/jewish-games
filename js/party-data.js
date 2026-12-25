/* Party Night: trivia written for this game, friendly votes, and the deck builder. First answer is the right one. */
const TRIVIA=[
['How many Chanukah candles are lit over all eight nights, counting the shamash?','44','36','45','64'],
['What does it mean to kvell?','To burst with pride','To complain','To eat too fast','To get lost'],
['An esrog is which kind of fruit?','A citron','A lime','A quince','A pear'],
['What do we smell at Havdalah?','Besamim','Challah','Wine','The candle'],
['How many questions are in Mah Nishtanah?','Four','Three','Seven','Ten'],
['Which of these is the lowest place on dry land on Earth?','The shore of the Dead Sea','The shore of the Kinneret','The beach in Eilat','The Tel Aviv boardwalk'],
['Which word has a gematria of 18?','Chai','Lev','Tov','Emes'],
['What does it mean to shlep?','To drag something along','To whisper','To dance in a circle','To fall asleep'],
['Which is the largest city in Israel by population?','Yerushalayim','Tel Aviv','Haifa','Be’er Sheva'],
['How many shofar blasts do most shuls blow on Rosh Hashanah?','100','30','60','10'],
['About how long does one cycle of Daf Yomi take?','Seven and a half years','One year','Three years','Twelve years'],
['The Kosel is a wall around which place?','Har Habayis','Masada','Me’aras Hamachpelah','The palace of Shlomo'],
['What does “gefilte” mean, as in gefilte fish?','Stuffed','Cold','Sweet','Chopped'],
['How many strings hang from each corner of a tallis?','Eight','Four','Six','Ten'],
['What is the first letter of the Torah?','Beis','Aleph','Hey','Yud'],
['What is a chavrusa?','A learning partner','A shul seat','A wedding speech','A kind of kugel'],
['What is the afikoman?','The last matzah eaten at the seder','The first cup of wine','The egg on the seder plate','The opening song'],
['Which Israeli city is the furthest south?','Eilat','Be’er Sheva','Ashkelon','Dimona'],
['Who are your machatunim?','Your child’s in-laws','Your cousins','Your neighbors','Your teachers'],
['What does Tisha B’Av mourn?','The destruction of both Batei Mikdash','The makkos in Mitzrayim','The Flood','The death of Moshe'],
['Lag Baomer is which day of the Omer?','The 33rd','The 18th','The 40th','The 49th'],
['How many melachos are listed for Shabbos?','39','10','24','48'],
['What is the main ingredient in hummus?','Chickpeas','Lentils','Eggplant','White beans'],
['Which food is the custom on Shavuos?','Cheesecake','Hamantashen','Latkes','Honey cake'],
['How many people make a minyan?','Ten','Three','Seven','Twelve'],
['What does the word “nudnik” describe?','A pest','A hero','A baker','A great singer'],
['How many sections of Mishnah are there?','Six','Five','Four','Twelve'],
['What covers the challah on Friday night?','A cloth','A lid','A tallis','Foil, always foil']
];
const VOTES=['bring too much food to a Shabbaton','fall asleep at the seder','know everybody at a wedding','turn “one minute” into an hour','find the afikoman first','start the singing','remember everyone’s birthday','arrive early','win a hamantash-eating contest','give a surprisingly good dvar Torah','lead the dancing','host forty guests with a day’s notice'];
const PARTY_TOPICS={life:'Jewish life',parsha:'Parsha',quotes:'Who said it?',bracha:'Brachos'};
/* Each card: {q, said?, art?, options:[4], right:index, where?} */
function card(q,right,options,extra){return{q,options,right:options.indexOf(right),...extra}}
function partyDeck(topics,count,rnd=Math.random){
  const src={
    life:()=>shuffle(TRIVIA,rnd).map(([q,...o])=>card(q,o[0],shuffle(o,rnd))),
    parsha:()=>mixRound('',rnd).concat(mixRound('',rnd)).map(x=>card(x.q,x.right,x.options,{said:x.said,where:x.where})),
    quotes:()=>shuffle(QUOTES,rnd).map(x=>askQuote(x,rnd)).map(x=>card(x.q,x.right,x.options,{said:x.said,where:x.where})),
    bracha:()=>shuffle(BRACHA_FOODS,rnd).map(f=>{const right=RISHONA[f.b],w=shuffle(Object.values(RISHONA).filter(x=>x!==right),rnd).slice(0,3);return card(`Which bracha do you make on ${f.n.toLowerCase()}?`,right,shuffle([right,...w],rnd),{art:f.n,where:f.w})})
  };
  const piles=topics.map(t=>src[t]()),out=[],seen=new Set();
  for(let i=0;out.length<count&&i<400;i++){const c=piles[i%piles.length].shift();if(!c)continue;const k=c.q+(c.said||'');if(!seen.has(k)){seen.add(k);out.push(c)}}
  return shuffle(out,rnd);
}
/* A vote card: four players to choose from. Agreeing with the room scores. */
function voteCard(names,rnd=Math.random){return{q:`Who is most likely to ${shuffle(VOTES,rnd)[0]}?`,options:shuffle(names,rnd).slice(0,4),vote:true}}
const speedPoints=(ms,limit)=>500+Math.round(500*Math.max(0,1-ms/limit)/10)*10;
/* answers: {id:{i, ms}}. Returns {right:[option indexes], points:{id:n}} */
function scoreCard(c,answers,limit){
  const counts=c.options.map((_,i)=>Object.values(answers).filter(a=>a.i===i).length),top=Math.max(...counts);
  const right=c.vote?(top?counts.flatMap((n,i)=>n===top?[i]:[]):[]):[c.right],points={};
  for(const [id,a] of Object.entries(answers))points[id]=right.includes(a.i)?(c.vote?300:speedPoints(a.ms,limit)):0;
  return{right,counts,points};
}
if(typeof module!=='undefined') module.exports={TRIVIA,partyDeck,voteCard,scoreCard,speedPoints};
