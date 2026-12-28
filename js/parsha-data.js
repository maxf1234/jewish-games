/* Parsha Express content, in Torah order.
   Each line: name, three things that happen in it (and in no other parsha listed here), two questions.
   A question is [question, right answer, wrong, wrong, wrong]. */
const SEFARIM=[['Bereishis',12],['Shemos',11],['Vayikra',10],['Bamidbar',10],['Devarim',11]];
const PARSHIYOS=[
['Bereishis',['Hashem rests on the seventh day','Kayin kills Hevel','Adam and Chava are sent out of Gan Eden'],[['What was created on the fourth day?','Sun, moon and stars','Fish and birds','Trees and plants','Animals'],['Who lived the longest, 969 years?','Mesushelach','Adam','Noach','Lemech']]],
['Noach',['People build a tower in Bavel','A rainbow becomes a sign','It rains for forty days and forty nights'],[['Which bird did Noach send out first?','A raven','A dove','An eagle','A sparrow'],['How many pairs of each tahor animal came into the teivah?','Seven','One','Two','Ten']]],
['Lech Lecha',['Avram and Lot go separate ways','Avram fights four kings to rescue Lot','Avraham is given the mitzvah of bris milah'],[['How old was Avram when he left Charan?','75','99','86','100'],['Who came out to Avram with bread and wine?','Malki-Tzedek','Pharaoh','Avimelech','Eliezer']]],
['Vayera',['Three guests visit Avraham in the heat of the day','Avraham brings Yitzchak to the Akeidah','Sedom is destroyed'],[['What happened to Lot’s wife when she looked back?','She became a pillar of salt','She was sent back to Sedom','She lost her sight','She was swallowed by the ground'],['How old was Avraham when Yitzchak was born?','100','90','75','120']]],
['Chayei Sarah',['Avraham buys the Me’aras Hamachpelah','Avraham’s servant meets Rivkah at the well','Avraham marries Keturah'],[['How much silver did Avraham pay for the field and cave?','400 shekel','20 shekel','50 shekel','1,000 shekel'],['How old was Sarah when she died?','127','110','137','100']]],
['Toldos',['Eisav sells his birthright','Yaakov receives the brachos dressed as Eisav','Shepherds argue over Yitzchak’s wells'],[['What did Yaakov give Eisav with bread?','Lentil stew','Barley soup','Roast goat','Figs'],['What did Rivkah put on Yaakov’s hands?','Goat skins','Wool','Linen','Leather gloves']]],
['Vayetzei',['Yaakov dreams of a ladder reaching the sky','Yaakov marries Leah and Rachel','Rachel hides Lavan’s idols'],[['How many years did Yaakov spend with Lavan in all?','20','7','14','21'],['What did Yaakov put by his head when he slept?','Stones','His coat','A sack of grain','A sheepskin']]],
['Vayishlach',['Yaakov wrestles with a man until dawn','Yaakov and Eisav meet and hug','Rachel dies on the way to Efras'],[['How many men were coming with Eisav?','400','70','318','600'],['What new name was Yaakov given?','Yisrael','Edom','Avraham','Yeshurun']]],
['Vayeshev',['Yosef dreams that his brothers’ sheaves bow to his','Yosef is sold by his brothers','The butler and the baker each have a dream'],[['How many pieces of silver was Yosef sold for?','20','30','50','400'],['Which brother suggested selling Yosef?','Yehudah','Reuven','Levi','Binyamin']]],
['Miketz',['Pharaoh dreams of seven fat cows and seven thin ones','Yosef’s goblet is hidden in Binyamin’s sack','Yosef becomes second to Pharaoh'],[['Which brother was held in Mitzrayim until Binyamin came?','Shimon','Reuven','Yehudah','Dan'],['How old was Yosef when he stood before Pharaoh?','30','17','40','22']]],
['Vayigash',['Yosef tells his brothers who he is','Yehudah steps forward to plead for Binyamin','Yaakov’s family moves down to Mitzrayim'],[['Where in Mitzrayim did the family settle?','Goshen','Pisom','Raamses','Midian'],['How many people of Yaakov’s family came to Mitzrayim?','70','12','40','600']]],
['Vayechi',['Yaakov crosses his hands to bless Efraim and Menashe','Yaakov gives each of his sons a message before he dies','Yosef makes his family promise to take his bones out of Mitzrayim'],[['How many years did Yaakov live in Mitzrayim?','17','7','20','40'],['Which son did Yaakov compare to a lion?','Yehudah','Dan','Binyamin','Naftali']]],
['Shemos',['Moshe sees a bush that burns but is not eaten up','A baby is hidden in a basket on the river','Pharaoh makes the people find their own straw for bricks'],[['Where did Moshe run away to?','Midian','Canaan','Goshen','Moav'],['Who were the two midwives?','Shifrah and Puah','Yocheved and Miriam','Bilhah and Zilpah','Adah and Tzilah']]],
['Vaera',['The river turns to blood','Frogs climb into the ovens','Hail falls with fire inside it'],[['Which makkah were Pharaoh’s magicians unable to copy?','Lice','Blood','Frogs','They copied them all'],['How old was Moshe when he spoke to Pharaoh?','80','40','60','120']]],
['Bo',['Bnei Yisrael leave Mitzrayim','It is too dark for anyone to get up for three days','The first Korban Pesach is eaten'],[['How many of the ten makkos are in Parshas Bo?','Three','One','Seven','Ten'],['What was put on the doorposts?','Blood of the korban','Olive oil','Wine','Ashes']]],
['Beshalach',['The sea splits','The mann falls for the first time','Yehoshua fights Amalek while Moshe raises his arms on a hill'],[['Who held up Moshe’s arms during the battle?','Aharon and Chur','Yehoshua and Kalev','Nadav and Avihu','Elazar and Isamar'],['How many springs of water were at Eilim?','12','7','40','70']]],
['Yisro',['The Aseres Hadibros are given at Har Sinai','Moshe is advised to appoint judges to help him','Moshe’s father-in-law comes to the camp'],[['Which of the ten is “Honor your father and your mother”?','The fifth','The third','The seventh','The tenth'],['What are the names of Moshe’s sons?','Gershom and Eliezer','Nadav and Avihu','Elazar and Isamar','Chofni and Pinchas']]],
['Mishpatim',['The laws of an ox that gores are taught','The people say “Na’aseh v’nishma”','The laws of someone who guards another person’s things are taught'],[['After how many years of work does an eved ivri go free?','Six','Three','Ten','Twelve'],['You see your enemy’s donkey fallen under its load. What do you do?','Help him with it','Find a judge','Keep the donkey','Wait for the owner’s family']]],
['Terumah',['Moshe is told to make a Shulchan for the lechem hapanim','The design of the Aron is given','Moshe is shown how to make the Keruvim'],[['What was the Aron made of?','Wood covered with gold','Solid silver','Stone','Copper'],['How many lamps did the Menorah have?','Seven','Six','Eight','Twelve']]],
['Tetzaveh',['The clothes of the Kohen Gadol are described','Aharon is told to wear the names of the shevatim over his heart','The design of the golden mizbeach for ketores is given'],[['How many stones were on the Choshen?','12','10','7','4'],['What hung from the hem of the Me’il?','Bells and pomegranates','Tzitzis','Silver coins','Grapes and figs']]],
['Ki Sisa',['The people hand over their earrings and a golden calf is made','Moshe comes down and sees dancing around the calf','A half shekel is collected, the same from rich and poor'],[['Who was chosen to lead the building of the Mishkan?','Betzalel','Yehoshua','Korach','Isamar'],['Why did Moshe cover his face?','His face was shining','He was in mourning','The sun was strong','He was fasting']]],
['Vayakhel',['People bring so much for the Mishkan that they are told to stop','Moshe gathers everyone and teaches about Shabbos before the building starts','Betzalel makes the Aron'],[['What was the Kiyor made from?','Copper mirrors','Gold earrings','Silver coins','Iron pots'],['Who worked alongside Betzalel?','Oholiav','Nachshon','Elazar','Yisro']]],
['Pekudei',['All the gold, silver and copper used is added up','The Mishkan is put up for the first time','A cloud fills the Mishkan and Moshe cannot go in'],[['When was the Mishkan put up?','The first of Nissan','The tenth of Tishrei','The sixth of Sivan','The first of Tishrei'],['What was written on the Tzitz?','Holy to Hashem','The twelve shevatim','Shema Yisrael','Shabbos']]],
['Vayikra',['Hashem calls to Moshe from the Ohel Moed for the first time to teach the korbanos','Salt must go on every korban','The law of a leader who sins by mistake is taught'],[['What may not be burned on the mizbeach?','Leaven and honey','Oil and flour','Salt','Frankincense'],['Which bird can be brought as a korban?','A dove','A chicken','A duck','A goose']]],
['Tzav',['The fire on the mizbeach must never go out','Moshe dresses Aharon and his sons and starts their training','The korban todah, for giving thanks, is described'],[['What is the first job on the mizbeach each morning?','Lifting off the ashes','Lighting the Menorah','Baking the bread','Blowing trumpets'],['How long did Aharon and his sons stay at the Ohel Moed?','Seven days','One day','Three days','Forty days']]],
['Shemini',['Nadav and Avihu die','Eight small crawling animals are listed as tamei','Fire comes down onto the mizbeach on the eighth day'],[['What does a kosher fish need?','Fins and scales','Fins only','Scales and a tail','A backbone'],['Which animal has split hooves but does not chew its cud?','The pig','The camel','The hare','The cow']]],
['Tazria',['Someone with tzaraas sits alone outside the camp','Tzaraas can appear on clothing','The korban a mother brings after having a baby is described'],[['Who decides whether a mark is tzaraas?','A kohen','A doctor','A king','A navi'],['On which day is a bris?','The eighth','The seventh','The third','The thirtieth']]],
['Metzora',['Tzaraas can appear on the walls of a house','Two birds are used when a person is healed from tzaraas','Stones are pulled out of an affected house'],[['What does someone healed from tzaraas shave off?','All their hair','Only their beard','One lock of hair','Nothing'],['What is tied together with cedar wood and hyssop for the purifying?','Red wool','Blue wool','White linen','Gold thread']]],
['Acharei Mos',['The Kohen Gadol’s avodah on Yom Kippur is described','Two goats are chosen by lottery','Bnei Yisrael are told not to copy the ways of Mitzrayim and Canaan'],[['Where was one of the two goats sent?','Out to the desert','Across the Yarden','Back to its owner','To Har Sinai'],['What did the Kohen Gadol wear into the Kodesh Hakodashim?','White linen','All eight golden garments','Purple wool','A sackcloth']]],
['Kedoshim',['“Love your fellow as yourself”','“Do not put a stumbling block before the blind”','The fruit of a new tree is off limits'],[['For how many years is a new tree’s fruit forbidden as orlah?','Three','One','Seven','Ten'],['Whom are you told to stand up for?','An elderly person','A guest','A soldier','A neighbor']]],
['Emor',['The yomim tovim are listed, with the mitzvos of lulav and sukkah','The Omer is brought, and fifty days are counted to Shavuos','Kohanim are told to stay away from the dead, except close family'],[['On what date does Sukkos begin?','15 Tishrei','10 Tishrei','1 Tishrei','15 Nissan'],['How many loaves went on the Shulchan each week?','12','7','2','10']]],
['Behar',['A shofar announces Yovel on Yom Kippur','A house sold in a walled city can be bought back for one year','Land that was sold goes back to its family'],[['Which year is Yovel?','The fiftieth','The seventh','The fortieth','The hundredth'],['Where does the parsha say Hashem taught Moshe these laws?','Har Sinai','Har Nevo','Mitzrayim','Yerushalayim']]],
['Bechukosai',['“Five of you will chase a hundred”','Every tenth animal that passes under the staff is holy','Someone pledges the value of a person'],[['What is the first bracha promised for keeping the mitzvos?','Rain at the right time','Gold and silver','Long life','A king'],['Which sefer ends with Bechukosai?','Vayikra','Shemos','Bamidbar','Bereishis']]],
['Bamidbar',['The shevatim camp around the Mishkan by their flags','The extra firstborn are redeemed for five shekalim each','The men are counted in the second month of the second year'],[['How many men were counted, not including Levi?','603,550','22,000','70','1,000,000'],['Which shevet led the camp on the east side?','Yehudah','Reuven','Efraim','Dan']]],
['Naso',['Birkas Kohanim is taught','The laws of a nazir are taught','The twelve nesi’im bring gifts for the mizbeach'],[['What may a nazir not drink?','Wine','Milk','Water','Oil'],['How many days did the gifts of the nesi’im take?','12','7','1','40']]],
['Behaaloscha',['Miriam and Aharon speak about Moshe','The people get Pesach Sheni, a second chance','The people complain about the mann and are sent quail'],[['What was blown to gather the people?','Two silver trumpets','A shofar','A golden horn','Copper bells'],['Which food did the people say they missed from Mitzrayim?','Fish','Bread','Dates','Honey']]],
['Shelach',['The twelve spies are listed by name','The people are told they will spend forty years in the desert','The mitzvah of tzitzis is given'],[['What did two men carry back on a pole?','A bunch of grapes','A palm branch','A sack of wheat','An olive tree'],['Which two spies said the land could be won?','Yehoshua and Kalev','Moshe and Aharon','Nadav and Avihu','Dasan and Aviram']]],
['Korach',['Pans of ketores are hammered into a covering for the mizbeach','Aharon’s staff blossoms overnight','A rebellion starts against Moshe and Aharon'],[['What grew on Aharon’s staff?','Almonds','Grapes','Olives','Dates'],['How many men brought pans of ketores with Korach?','250','70','12','600']]],
['Chukas',['The laws of the parah adumah are taught','Moshe is told to speak to the rock, but he hits it','A copper snake is put up on a pole'],[['Who died in Kadesh at the start of the fortieth year?','Miriam','Moshe','Yisro','Nadav'],['On which mountain did Aharon die?','Hor Hahar','Har Nevo','Har Sinai','Har Hacarmel']]],
['Balak',['A donkey talks','A king hires someone to curse Bnei Yisrael','Curses turn into “How good are your tents, Yaakov”'],[['What was standing in the donkey’s way?','A malach with a sword','A lion','A wall of fire','A river'],['How many times did Bilam hit his donkey?','Three','Once','Seven','Ten']]],
['Pinchas',['The daughters of Tzelofchad ask for a share in the land','Yehoshua is chosen to lead after Moshe','The korbanos of every yom tov are listed'],[['What did Hashem give Pinchas?','A covenant of peace','A golden crown','A city of refuge','A new name'],['How many daughters did Tzelofchad have?','Five','Two','Seven','Twelve']]],
['Matos',['A father or husband can cancel certain vows','Bnei Yisrael go to war against Midian','Reuven and Gad ask to live east of the Yarden'],[['Why did Reuven and Gad like the land they asked for?','It was good for their animals','It was near the sea','It had gold','It had high walls'],['What was done with metal pots captured from Midian?','They were passed through fire','They were buried','They were melted for the Mishkan','They were given back']]],
['Masei',['All the stops in the desert are listed','The borders of Eretz Yisrael are set out','Someone who killed by accident must stay in a city of refuge until the Kohen Gadol dies'],[['How many journeys are listed?','42','40','12','70'],['How many cities were given to the Leviim?','48','12','6','24']]],
['Devarim',['Moshe begins his long speech to the people','Moshe retells the story of the spies','A giant king’s bed is measured'],[['What was Og’s bed made of?','Iron','Wood','Gold','Stone'],['Og was the king of which land?','Bashan','Moav','Edom','Midian']]],
['Vaeschanan',['“Shema Yisrael”','Moshe begs to be let into the land','Moshe repeats the Aseres Hadibros'],[['How many cities of refuge did Moshe set aside east of the Yarden?','Three','Six','One','Twelve'],['Where was Moshe told to go to see the land?','The top of the Pisgah','Har Sinai','The bank of the sea','The walls of Yericho']]],
['Eikev',['“A person does not live on bread alone”','The land is praised for seven species','“Vehayah im shamoa,” the second part of Shema'],[['Which mitzvah comes from “You will eat, be full and bless”?','Birkas Hamazon','Kiddush','Challah','Matzah'],['Which of these is not one of the seven species?','Apples','Figs','Barley','Pomegranates']]],
['Re’eh',['Hashem will choose one place for korbanos','“Open your hand” to someone who is poor','The law of a whole city that turns to idols'],[['On which mountain is the bracha given?','Har Gerizim','Har Eival','Har Nevo','Har Sinai'],['On which three yomim tovim do people go up to the chosen place?','Pesach, Shavuos and Sukkos','Rosh Hashanah, Yom Kippur and Sukkos','Pesach, Shavuos and Purim','Shabbos, Pesach and Yovel']]],
['Shoftim',['The laws of a Jewish king are taught','Judges and officers are placed at every gate','The law of the eglah arufah is taught'],[['How many witnesses does a court need?','At least two','One','At least ten','Seven'],['What must a king write for himself?','A Sefer Torah','A list of his wars','A family tree','A song']]],
['Ki Seitzei',['Send away the mother bird before taking the eggs','Remember what Amalek did','Put a fence around your roof'],[['Which two animals may not plow together?','An ox and a donkey','Two oxen','A cow and an ox','Two donkeys'],['Which two materials may not be mixed in clothing?','Wool and linen','Wool and cotton','Linen and silk','Leather and wool']]],
['Ki Savo',['Farmers bring bikkurim and make a declaration','The Leviim call out curses and everyone answers amen','The Torah is written on large stones across the Yarden'],[['What are the bikkurim carried in?','A basket','A clay jar','A silver tray','A sack'],['What were the large stones covered with?','Plaster','Gold','Wax','Leather']]],
['Nitzavim',['“It is not in heaven”','“Choose life”','Everyone, from leaders to water carriers, stands together to enter a covenant'],[['Besides the people standing there, who else is in the covenant?','People who were not there that day','Only the kohanim','The king of Moav','Nobody'],['What will Hashem do for people scattered to the end of the sky?','Gather them back','Count them','Send them mann','Give them new names']]],
['Vayelech',['Moshe says he is 120 years old today','The mitzvah of Hakhel is given','Moshe finishes writing the Torah and has it put beside the Aron'],[['How often is Hakhel?','Every seven years','Every year','Every fifty years','Every three years'],['On which yom tov is Hakhel?','Sukkos','Pesach','Shavuos','Rosh Hashanah']]],
['Haazinu',['Moshe sings a song calling on heaven and earth to listen','“Ask your father and he will tell you”','Moshe is told to go up Har Nevo'],[['Which bird is Hashem’s care compared to?','An eagle','A dove','A raven','A stork'],['How is this song laid out in a Sefer Torah?','In two columns','In a circle','In red ink','In one long line']]],
['Vezos Habracha',['Moshe gives Bnei Yisrael a bracha before he dies','Moshe dies and nobody knows where he is buried','Yehoshua takes over and the people listen to him'],[['How many days did the people cry for Moshe?','30','7','40','12'],['Which shevet is not named in Moshe’s brachos?','Shimon','Dan','Asher','Gad']]]
];
/* [parsha number, quote, who said it, where] */
const QUOTES=[
[1,'Am I my brother’s keeper?','Kayin','Bereishis 4:9'],[1,'The snake tricked me, and I ate.','Chava','Bereishis 3:13'],
[3,'Please, let there be no fighting between me and you.','Avram','Bereishis 13:8'],
[4,'Will the Judge of the whole earth not do justice?','Avraham','Bereishis 18:25'],[4,'Here are the fire and the wood, but where is the lamb?','Yitzchak','Bereishis 22:7'],[4,'Let me not see the child die.','Hagar','Bereishis 21:16'],
[5,'Drink, and I will give your camels water too.','Rivkah','Bereishis 24:46'],
[6,'The voice is Yaakov’s voice, but the hands are Eisav’s hands.','Yitzchak','Bereishis 27:22'],[6,'Give me some of that red stuff, because I am exhausted.','Eisav','Bereishis 25:30'],
[7,'Hashem is in this place, and I did not know.','Yaakov','Bereishis 28:16'],[7,'In our place we do not give the younger one before the older one.','Lavan','Bereishis 29:26'],
[8,'I will not let you go unless you bless me.','Yaakov','Bereishis 32:27'],
[9,'I am looking for my brothers.','Yosef','Bereishis 37:16'],[9,'What do we gain if we kill our brother?','Yehudah','Bereishis 37:26'],
[11,'It was not you who sent me here, but Hashem.','Yosef','Bereishis 45:8'],[11,'The years of my life have been few and hard.','Yaakov','Bereishis 47:9'],
[12,'I know, my son, I know.','Yaakov','Bereishis 48:19'],
[13,'Come, let us be clever with them, in case they multiply.','Pharaoh','Shemos 1:10'],[13,'Shall I go and call a nurse for you?','Moshe’s sister','Shemos 2:7'],[13,'I am not a man of words.','Moshe','Shemos 4:10'],[13,'Who is Hashem, that I should listen to Him?','Pharaoh','Shemos 5:2'],
[14,'It is the finger of Hashem.','Pharaoh’s magicians','Shemos 8:15'],
[17,'What you are doing is not good. You will wear yourself out.','Yisro','Shemos 18:17–18'],
[18,'Everything Hashem said, we will do and we will listen.','Bnei Yisrael','Shemos 24:7'],
[21,'I threw it into the fire, and out came this calf.','Aharon','Shemos 32:24'],
[36,'Please, Hashem, please heal her.','Moshe','Bamidbar 12:13'],
[37,'We should go up and take the land. We can surely do it.','Kalev','Bamidbar 13:30'],[37,'We looked like grasshoppers in our own eyes.','The spies','Bamidbar 13:33'],
[38,'The whole nation is holy. Why do you raise yourselves above them?','Korach and his group','Bamidbar 16:3'],
[40,'What have I done to you, that you hit me these three times?','Bilam’s donkey','Bamidbar 22:28'],[40,'How good are your tents, Yaakov.','Bilam','Bamidbar 24:5'],[40,'Please come and curse this nation for me.','Balak','Bamidbar 22:6'],
[41,'Why should our father’s name be lost because he had no son?','The daughters of Tzelofchad','Bamidbar 27:4'],
[42,'Do not take us across the Yarden.','The shevatim of Gad and Reuven','Bamidbar 32:5']
];
const sefer=n=>{let i=0;for(const [name,c] of SEFARIM){i+=c;if(n<=i)return name}};
const pname=n=>PARSHIYOS[n-1][0];

/* Which parsha is read on each Shabbos. days are civil dates held at noon UTC, as in shabbos.js. */
const HEBFULL=new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
function heb(day){const p=Object.fromEntries(HEBFULL.formatToParts(day).map(x=>[x.type,x.value]));return{m:p.month,d:+p.day,y:parseInt(p.year,10)}}
const DAY=864e5,plus=(d,n)=>new Date(+d+n*DAY);
function skipped(h,israel){return h.m==='Tishri'&&(h.d<3||h.d===10||h.d>=15&&h.d<=(israel?22:23))||h.m==='Nisan'&&h.d>=15&&h.d<=(israel?21:22)||h.m==='Sivan'&&(h.d===6||!israel&&h.d===7)}
const yearCache={};
/* The reading year that begins with the Bereishis after Simchas Torah on or before `day` */
function readings(startYear,israel){
  const key=startYear+(israel?'i':'d');if(yearCache[key])return yearCache[key];
  let d=civil(startYear-3761,8,1);while(!(heb(d).m==='Tishri'&&heb(d).d===1))d=plus(d,1);
  const st=plus(d,israel?21:22),out=new Map(),zones=[[],[],[],[],[]];
  /* Sort the free Shabbosos into: before Pesach, before Shavuos, up to Shabbos Chazon, before Rosh Hashanah, before Sukkos */
  let z=0;
  for(let s=plus(st,1),n=0;n<420;s=plus(s,1),n++){const h=heb(s);
    if(z===0&&h.m==='Nisan'&&h.d===15)z=1;if(z===1&&h.m==='Sivan'&&h.d===6)z=2;if(z===2&&h.m==='Av'&&h.d===10)z=3;
    if(h.m==='Tishri'&&h.y>startYear){z=4;if(h.d===15)break}
    if(s.getUTCDay()===6&&!skipped(h,israel))zones[z].push(s)}
  let next=1;
  const fill=(days,target,pairs)=>{let extra=target===null?0:target-next+1-days.length;const use=new Set(pairs.slice(0,Math.max(0,extra)));
    for(const s of days){if(use.has(next)){out.set(+s,[next,next+1]);next+=2}else out.set(+s,[next++])}};
  const leap=zones[0].length>25;
  fill(zones[0],leap?null:25,[22]);
  fill(zones[1],leap?null:34,[27,29,32]);
  fill(zones[2],44,[42,39]);
  fill(zones[3],zones[4].length===2?51:52,[51]);
  fill(zones[4],53,[]);
  return yearCache[key]=out;
}
/* The coming Shabbos's parsha, or the next regular one if yom tov is in the way */
function parshaFor(day,israel){
  let s=plus(day,(6-day.getUTCDay()+7)%7);
  const h=heb(day);
  if(h.m==='Tishri'&&h.d<=(israel?22:23)&&h.d>2){const r=readings(h.y-1,israel);for(let t=s;heb(t).m==='Tishri'&&heb(t).d<15;t=plus(t,7))if(r.has(+t))return{nums:r.get(+t),shabbos:t};return{nums:[54],shabbos:null}}
  for(let i=0;i<6;i++,s=plus(s,7)){const y=heb(s).y;for(const k of[y,y-1]){const r=readings(k,israel);if(r.has(+s))return{nums:r.get(+s),shabbos:s}}}
}

/* Questions as {q, right, options, where} */
function askEvent(n,rnd,avoid=[]){ /* which of these happens in this parsha? */
  const mine=shuffle(PARSHIYOS[n-1][1],rnd)[0],same=PARSHIYOS.map((_,i)=>i+1).filter(i=>i!==n&&!avoid.includes(i)&&sefer(i)===sefer(n));
  const wrong=shuffle(same,rnd).slice(0,3).map(i=>shuffle(PARSHIYOS[i-1][1],rnd)[0]);
  return{q:`Which of these is in Parshas ${pname(n)}?`,right:mine,options:shuffle([mine,...wrong],rnd),where:`Parshas ${pname(n)}`};
}
function askWhere(n,rnd){
  const e=shuffle(PARSHIYOS[n-1][1],rnd)[0],same=PARSHIYOS.map((_,i)=>i+1).filter(i=>i!==n&&sefer(i)===sefer(n));
  return{q:'Which parsha is this in?',said:e,right:pname(n),options:shuffle([pname(n),...shuffle(same,rnd).slice(0,3).map(pname)],rnd),where:`Sefer ${sefer(n)}`,event:e};
}
const askFact=(n,i,rnd)=>{const [q,...o]=PARSHIYOS[n-1][2][i];return{q,right:o[0],options:shuffle(o,rnd),where:`Parshas ${pname(n)}`}};
function askQuote(x,rnd){
  const near=[...new Set(QUOTES.filter(y=>y[2]!==x[2]&&sefer(y[0])===sefer(x[0])).map(y=>y[2]))].filter(s=>!(s==='Avram'&&x[2]==='Avraham')&&!(s==='Avraham'&&x[2]==='Avram'));
  let w=shuffle(near,rnd).slice(0,3);if(w.includes('Avram')&&w.includes('Avraham'))w=[...w.filter(s=>s!=='Avram'),near.find(s=>!w.includes(s))];
  return{q:'Who said it?',said:`“${x[1]}”`,right:x[2],options:shuffle([x[2],...w],rnd),where:x[3]};
}
function askNext(n,rnd){const o=[n+1,n-1,n+2,n-2,n+3,n-3,n+4,n+5].filter(i=>i>0&&i<55).slice(0,4);return{q:`Which parsha comes right after ${pname(n)}?`,right:pname(n+1),options:shuffle(o.map(pname),rnd),where:`Sefer ${sefer(n+1)}`}}
function weekRound(nums,rnd=Math.random){
  const out=[];for(const n of nums)out.push(askFact(n,0,rnd),askFact(n,1,rnd));
  const quotes=shuffle(QUOTES.filter(x=>nums.includes(x[0])),rnd);if(quotes[0])out.push(askQuote(quotes[0],rnd));
  const last=nums.at(-1);if(last<54)out.push(askNext(last,rnd));
  /* three different things from the parsha itself */
  const things=shuffle(nums.flatMap(n=>PARSHIYOS[n-1][1].map(e=>[n,e])),rnd);
  for(const [n,e] of things){if(out.length>=7)break;const q=askEvent(n,rnd,nums);const o=q.options.map(x=>x===q.right?e:x);out.push({...q,right:e,options:o})}
  return shuffle(out,rnd);
}
function mixRound(name,rnd=Math.random){
  const ns=PARSHIYOS.map((_,i)=>i+1).filter(n=>!name||sefer(n)===name),pick=shuffle(ns,rnd).slice(0,10);
  return pick.map((n,i)=>i%2?askWhere(n,rnd):askFact(n,Math.floor(rnd()*2),rnd));
}
const quoteRound=(rnd=Math.random)=>shuffle(QUOTES,rnd).slice(0,10).map(x=>askQuote(x,rnd));
if(typeof module!=='undefined') module.exports={PARSHIYOS,QUOTES,SEFARIM,parshaFor,readings,weekRound,mixRound,quoteRound,askQuote,pname,heb};
