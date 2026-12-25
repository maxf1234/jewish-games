/* Which kiddush food are you? Each answer gives points to two foods. */
const FOODS = {
 cholent:{name:'Cholent',line:'You have been working on this since yesterday.',text:'You are warm, dependable and slightly mysterious. Nobody can list everything that went into you, and nobody asks. People come for one minute and are still standing next to you an hour later.',match:'kugel',c:'#a8552a'},
 kugel:{name:'Potato kugel',line:'The corner piece, obviously.',text:'You are the one everyone quietly checks for before deciding whether to stay. Crispy on the outside, soft on the inside, and gone by the time the rabbi finishes speaking.',match:'cholent',c:'#e9b23c'},
 herring:{name:'Herring',line:'Not for everyone. That is the point.',text:'You have strong opinions and a small, loyal following. You were an acquired taste before it was fashionable, and you have never once apologised for the onions.',match:'seltzer',c:'#6fa9c4'},
 rugelach:{name:'Rugelach',line:'Just one more. Then one more.',text:'You are sweet and easy to like, and you know exactly what you are doing. Children trust you. Adults wrap you in a napkin and put you in a jacket pocket.',match:'kichel',c:'#b9743c'},
 sushi:{name:'Kiddush sushi',line:'Someone is sponsoring something big.',text:'You arrive and the whole room notices. You like things done nicely, you sent the invitation early, and there is a line for you before the lids are off.',match:'rugelach',c:'#f27c6b'},
 seltzer:{name:'Seltzer',line:'Refreshing, and a little explosive.',text:'You are the friend who says the honest thing at the exact moment it is needed. Light, quick, zero sugar. Handle with care if someone has shaken you up.',match:'herring',c:'#4fb7b0'},
 kichel:{name:'Kichel',line:'You were here before all of this.',text:'You are old school. You do not chase trends, you have your seat, and you remember when this shul met in a basement. Drier than people expect, in the best way.',match:'herring',c:'#e6c98d'},
 yerushalmi:{name:'Yerushalmi kugel',line:'Sweet. Wait, no. Peppery.',text:'You look like one thing and turn out to be another. There is a story behind you, usually involving a semester in Yerushalayim, and you are happy to tell it.',match:'seltzer',c:'#8e4b23'}
};
const QUESTIONS = [
 {q:'Davening ends. Where are you?',o:[['Already at the food. I heard the lids',['kugel','sushi']],['Helping fold the tallis nobody claimed',['cholent','rugelach']],['Finishing a conversation from last week',['yerushalmi','cholent']],['In my seat. I have always sat here',['kichel','herring']]]},
 {q:'Someone new walks into shul.',o:[['I have invited them for lunch by Aleinu',['cholent','rugelach']],['We discover we are third cousins',['yerushalmi','kugel']],['I tell them which kugel to avoid',['herring','seltzer']],['I let them know that is my seat',['kichel','herring']]]},
 {q:'It is Friday, twenty minutes to candle lighting.',o:[['Table set since Thursday',['sushi','kichel']],['Everything is fine. Why is the shower running?',['seltzer','yerushalmi']],['One more tray just went in the oven',['rugelach','kugel']],['The pot is on. The rest is commentary',['cholent','herring']]]},
 {q:'Your group chat knows you for',o:[['Replying in one word, accurately',['seltzer','kichel']],['Voice notes with chapters',['yerushalmi','cholent']],['Pictures of food, no caption',['sushi','kugel']],['Remembering every birthday',['rugelach','cholent']]]},
 {q:'Pick a job at the simcha.',o:[['Planning. There is a spreadsheet',['sushi','kichel']],['Dancing in the middle, tie gone',['kugel','seltzer']],['Speech. I will be brief (I will not)',['yerushalmi','herring']],['Making sure the grandparents have chairs',['rugelach','cholent']]]},
 {q:'Someone disagrees with you.',o:[['Wonderful. Pull up a chair',['herring','yerushalmi']],['They can be wrong. It is allowed',['kichel','seltzer']],['I change the subject and offer cake',['rugelach','kugel']],['I send them a well organised source sheet',['sushi','herring']]]},
 {q:'What do you take home?',o:[['Leftovers, in a container I came with',['cholent','kichel']],['Nothing. I ate it there',['kugel','herring']],['A centerpiece. I asked. Mostly',['sushi','yerushalmi']],['Three new phone numbers, after Shabbos',['seltzer','rugelach']]]}
];
function scoreQuiz(picks){
  const s={};picks.forEach((p,i)=>QUESTIONS[i].o[p][1].forEach((f,j)=>s[f]=(s[f]||0)+(j?1:2)));
  /* a tie goes to the food picked most recently */
  let best='',top=-1;for(let i=picks.length-1;i>=0;i--){const f=QUESTIONS[i].o[picks[i]][1][0];if(s[f]>top){top=s[f];best=f}}
  return best;
}
if(typeof module!=='undefined') module.exports={FOODS,QUESTIONS,scoreQuiz};
