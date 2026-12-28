/* Top Shelf answers. Five tiers per prompt, from obvious (10) to rare (100).
   Comma separates answers, slash separates accepted spellings; the first is shown. */
const PROMPTS = [
 {q:'Name a parsha in the Torah', a:[
  'Bereishis/Genesis,Noach/Noah,Lech Lecha,Shemos/Exodus',
  'Vayera,Toldos,Vayetzei,Beshalach,Yisro,Mishpatim,Korach,Balak,Devarim,Vayikra,Bamidbar',
  'Chayei Sarah,Vayishlach,Vayeshev,Miketz,Vayigash,Vayechi,Bo,Vaera,Terumah,Ki Sisa,Shelach/Shelach Lecha/Shlach,Pinchas,Vaeschanan,Shoftim,Vezos Habracha/Zos Habracha',
  'Tetzaveh,Vayakhel,Pekudei,Tzav,Shemini,Kedoshim,Naso,Behaaloscha,Chukas,Eikev,Reeh,Ki Seitzei/Ki Tetzei,Ki Savo,Nitzavim,Haazinu',
  'Tazria,Metzora,Acharei Mos/Acharei,Emor,Behar,Bechukosai,Matos,Masei,Vayelech']},
 {q:'Name a masechta', a:[
  'Berachos/Brachos,Shabbos,Bava Kamma/BK,Bava Metzia/BM',
  'Bava Basra/BB,Pesachim,Sukkah,Megillah,Rosh Hashanah,Yoma,Gittin,Kiddushin,Kesubos,Avos/Pirkei Avos,Sanhedrin,Makkos',
  'Eruvin,Beitzah,Taanis,Moed Katan,Chagigah,Yevamos,Nedarim,Sotah,Avodah Zarah,Chullin,Niddah,Nazir',
  'Shekalim,Shevuos,Horayos,Zevachim,Menachos,Bechoros,Tamid,Peah,Challah,Bikkurim,Sheviis,Mikvaos,Terumos,Orlah,Kilayim,Parah',
  'Demai,Maasros,Maaser Sheni,Eduyos,Arachin,Temurah,Kerisos,Meilah,Middos,Kinnim,Keilim,Ohalos,Negaim,Taharos,Machshirin,Zavim,Tevul Yom,Yadayim,Uktzin']},
 {q:'Name a sefer of Tanach', a:[
  'Bereishis/Genesis,Shemos/Exodus,Tehillim/Psalms,Esther/Megillas Esther',
  'Vayikra/Leviticus,Bamidbar/Numbers,Devarim/Deuteronomy,Yehoshua/Joshua,Shoftim/Judges,Shmuel/Samuel,Melachim/Kings,Mishlei/Proverbs,Rus/Ruth,Yonah/Jonah',
  'Yeshayahu/Yeshaya/Isaiah,Yirmiyahu/Yirmiya/Jeremiah,Yechezkel/Ezekiel,Shir Hashirim/Song of Songs,Koheles/Ecclesiastes,Eichah/Lamentations,Iyov/Job,Daniel',
  'Divrei Hayamim/Chronicles,Ezra,Nechemiah,Hoshea/Hosea,Yoel/Joel,Amos,Malachi,Zechariah,Michah,Trei Asar',
  'Ovadiah/Obadiah,Nachum,Chavakuk/Habakkuk,Tzefaniah/Zephaniah,Chaggai']},
 {q:'Name a Jewish king from Tanach', a:[
  'David/Dovid/David Hamelech,Shlomo/Solomon/Shlomo Hamelech,Shaul/Saul',
  'Achav/Ahab,Chizkiyahu/Chizkiya/Hezekiah,Yeravam/Jeroboam,Rechavam/Rehoboam',
  'Menashe/Manasseh,Yoshiyahu/Yoshiya/Josiah,Yehoshafat/Jehoshaphat,Tzidkiyahu/Tzidkiya/Zedekiah,Uziyahu/Uziya/Uzziah/Azariah,Yehu/Jehu',
  'Asa,Achaz,Omri,Zimri,Yehoash/Yoash/Joash,Yehoyachin/Jehoiachin,Yehoyakim/Jehoiakim,Hoshea ben Elah/Hoshea/Hosea,Achazyahu/Achazya/Ahaziah,Yehoram/Yoram',
  'Aviyah/Aviyam/Abijah,Amatzyahu/Amatzya/Amaziah,Yosam/Jotham,Amon,Yehoachaz/Jehoahaz,Nadav,Basha/Baasa,Elah,Zechariah,Shalum/Shallum,Menachem ben Gadi/Menachem,Pekachyah,Pekach,Ish Boshes']},
 {q:'Name one of the shevatim', note:'Efraim and Menashe count', a:[
  'Yehudah/Judah,Levi,Yosef/Joseph','Reuven/Reuben,Shimon/Simeon,Binyamin/Benjamin','Dan,Menashe/Manasseh,Efraim','Naftali,Yissachar,Zevulun/Zebulun','Gad,Asher']},
 {q:'Name one of the ten makkos', a:[
  'Dam/Blood,Tzefardeia/Tzfardeya/Frogs/Frog','Choshech/Darkness,Kinim/Lice,Makkas Bechoros/Bechoros/Firstborn/Death of the firstborn/Slaying of the firstborn','Arbeh/Locusts/Locust,Barad/Hail','Arov/Wild animals/Wild beasts/Beasts','Dever/Pestilence/Cattle plague,Shechin/Boils']},
 {q:'Name a month in the Jewish calendar', a:[
  'Tishrei,Nissan,Adar','Kislev,Elul','Av/Menachem Av,Sivan,Shevat','Iyar,Teves,Cheshvan/Marcheshvan','Tammuz,Adar Sheni/Adar 2/Adar II/Second Adar,Adar Rishon/Adar 1/Adar I/First Adar']},
 {q:'Name one of the 39 melachos', note:'Hebrew or English', a:[
  'Cooking/Bishul/Baking/Ofeh,Kindling/Mavir/Lighting a fire/Fire/Burning,Writing/Kosev,Carrying/Hotzaah',
  'Building/Boneh,Selecting/Borer/Sorting,Tearing/Korea,Planting/Zorea/Sowing,Erasing/Mochek,Extinguishing/Mechabeh/Putting out a fire',
  'Tying/Kosher,Untying/Matir,Sewing/Tofer,Plowing/Choresh/Ploughing,Harvesting/Kotzer/Reaping,Grinding/Tochen,Kneading/Lash,Trapping/Tzad,Cutting/Mechatech,Demolishing/Soser/Destroying,Shechting/Shochet/Slaughtering',
  'Threshing/Dash,Winnowing/Zoreh,Sifting/Meraked,Weaving/Oreg,Dyeing/Tzoveia,Shearing/Gozez,Smoothing/Memachek/Memareach,Spinning/Toveh,Finishing blow/Makeh Bpatish/Final hammer blow',
  'Gathering/Meamer/Binding sheaves,Laundering/Melaben/Whitening/Washing,Combing/Menapetz,Warping/Meisach/Mounting the warp,Making two loops/Oseh Beis Batei Nirin/Threading heddles,Separating threads/Potzea/Removing threads,Skinning/Mafshit/Flaying,Tanning/Meabed/Salting,Marking lines/Mesartet/Scoring']},
 {q:'Name a woman in Tanach', a:[
  'Sarah/Sarai,Rivkah/Rebecca,Rachel,Leah,Esther/Hadassah','Miriam,Chava/Eve,Rus/Ruth,Devorah/Deborah',
  'Chanah,Yael,Naomi,Bilhah,Zilpah,Vashti,Yocheved,Basya/Bisya/Bas Paroh,Hagar,Dinah,Tamar,Tziporah',
  'Batsheva/Bathsheba,Avigail/Abigail,Rachav/Rahab,Michal,Delilah,Chuldah/Huldah,Izevel/Jezebel,Orpah,Elisheva,Shifrah,Puah,Zeresh,Peninah',
  'Serach/Serach bas Asher,Asnas/Osnas,Machlah,Noa,Chaglah,Milkah,Tirtzah,Keturah,Asalyah/Athaliah,Avishag,Merav,Naamah,Adah,Tzilah,Kozbi/Cozbi,Basmas,Yiskah,Ritzpah,Yehudis/Judith,Timna,Shlomis,Gomer,Machalas,Yemimah,Ketziah,Oholivamah']},
 {q:'Name a city or town in Eretz Yisrael', a:[
  'Yerushalayim/Jerusalem,Tel Aviv,Haifa',
  'Tzfas/Safed/Tsfat,Beit Shemesh,Bnei Brak,Eilat,Netanya,Teveria/Tiberias,Beer Sheva/Beersheba,Chevron/Hebron',
  'Ashdod,Ashkelon,Modiin,Raanana,Herzliya,Petach Tikva,Yafo/Jaffa,Efrat,Rishon Lezion,Rechovot,Akko/Acre,Nahariya,Ramat Gan,Kfar Saba,Meron,Beit Lechem/Bethlehem',
  'Beitar Illit/Beitar,Elad,Nazareth/Natzeret,Lod,Ramla,Dimona,Caesarea,Maale Adumim,Zichron Yaakov,Modiin Illit/Kiryat Sefer,Beit Shean,Afula,Holon,Bat Yam,Hadera,Givatayim,Karmiel,Kiryat Gat,Arad,Sderot,Beit El,Ariel,Yericho/Jericho,Shechem,Telz Stone/Kiryat Yearim',
  'Yerucham,Ofakim,Netivot,Rosh Haayin,Kiryat Shmona,Metula,Mitzpe Ramon,Migdal Haemek,Nof Hagalil,Kiryat Malachi,Yavne,Rosh Pina,Katzrin,Yokneam,Tirat Carmel,Or Akiva,Kiryat Ata,Kiryat Motzkin,Kiryat Bialik,Kiryat Yam,Kiryat Arba,Gedera,Shoham,Or Yehuda,Nesher,Maalot,Rechasim,Harish,Tekoa,Yad Binyamin,Hod Hasharon,Ness Ziona,Givat Shmuel,Kiryat Ono,Ramat Hasharon,Emmanuel']},
 {q:'Name something you eat or drink at a kiddush', a:[
  'Cholent/Chulent,Kugel/Potato kugel,Herring,Challah',
  'Cake,Chips/Potato chips,Gefilte fish,Rugelach,Cookies/Cookie,Soda/Coke/Cola,Wine,Grape juice',
  'Kishke/Kishka,Crackers/Tam Tams,Yerushalmi kugel,Lokshen kugel/Noodle kugel,Egg salad,Babka,Chopped liver/Liver,Kichel,Popcorn,Fruit,Watermelon,Pickles,Lox,Whiskey/Scotch/Bourbon/Schnapps,Water,Brownies',
  'Tuna/Tuna salad,Sushi,Franks in blanks/Hot dogs/Pigs in a blanket,Pretzels,Candy,Honey cake/Lekach,Cheesecake,Salad,Coleslaw,Deli roll,Seltzer,Olives,Dips/Hummus,Nuts,Melon,Pineapple,Grapes',
  'Petcha/Galareta,Yapchik/Overnight potato kugel,Jachnun,Kubbeh,Kokosh cake/Kokosh,Matjes herring,Schmaltz herring,Pastrami/Deli,Bourekas,Arbes/Chickpeas,Sponge cake,Marble cake,Black and white cookies,Rainbow cookies,Kasha varnishkes,Salami,Whitefish,Mandelbrot']},
 {q:'Name a special day on the Jewish calendar', a:[
  'Pesach/Passover,Chanukah,Purim,Rosh Hashanah,Yom Kippur','Sukkos/Sukkot,Shavuos,Simchas Torah,Shabbos',
  'Lag Baomer,Tu Bishvat,Tisha Bav/9 Av,Shemini Atzeres,Rosh Chodesh,Taanis Esther/Fast of Esther',
  'Shiva Asar Btammuz/17 Tammuz/17th of Tammuz,Tzom Gedaliah/Fast of Gedaliah,Asarah Bteves/10 Teves/10th of Teves,Hoshana Rabbah,Shushan Purim,Chol Hamoed,Shabbos Hagadol',
  'Pesach Sheni,Purim Katan,Isru Chag,Tu Bav,Taanis Bechoros/Fast of the Firstborn,Yom Haatzmaut,Yom Yerushalayim,Yom Hazikaron,Zos Chanukah,Sigd,Mimouna,Shabbos Shuvah,Shabbos Shirah,Shabbos Chazon,Shabbos Nachamu,Yud Tes Kislev/19 Kislev']},
 {q:'Name a Tanna or Amora', note:'Chachamim of the Mishnah and Gemara', a:[
  'Rabbi Akiva,Hillel,Shammai,Rabbi Shimon bar Yochai/Rashbi/Rabbi Shimon',
  'Rabbi Meir/Rabbi Meir Baal Haness,Rabbi Eliezer,Rabbi Yehoshua,Rabban Gamliel,Rava,Abaye,Rabbi Yehudah Hanasi/Rebbi/Rebbe,Ravina,Rav Ashi',
  'Rabbi Yehudah,Rabbi Yosi,Rabbi Tarfon,Rabbi Elazar ben Azariah,Rabban Yochanan ben Zakkai,Rabbi Yochanan,Reish Lakish/Rabbi Shimon ben Lakish,Rav,Shmuel,Rav Huna,Rav Yosef,Elisha ben Avuyah/Acher,Ben Zoma,Rabbi Yishmael,Rabbi Chanina ben Dosa',
  'Rav Papa,Rav Nachman,Rav Chisda,Rav Sheshes,Rabbah,Rabbah bar bar Chanah,Rabbi Elazar,Rabbi Nechemiah,Ben Azzai,Choni Hameagel/Choni,Nachum Ish Gamzu,Rabbi Chiya,Rav Yehudah,Shimon ben Shetach,Rabbi Zeira,Rabbi Abahu,Pinchas ben Yair,Rabbi Yehoshua ben Levi,Shemayah,Avtalyon,Antignos/Antignos Ish Socho,Shimon Hatzaddik',
  'Mar Zutra,Ameimar,Rav Kahana,Rami bar Chama,Rav Dimi,Ravin,Ulla,Bar Kappara,Yosi ben Yoezer,Yosi ben Yochanan,Nitai Haarbeli,Yehoshua ben Perachyah,Yehudah ben Tabbai,Akavya ben Mahalalel,Yehudah ben Teima,Rabbi Chanina ben Teradyon,Rabbi Elazar ben Arach,Rabbi Yosi Haglili,Abba Shaul,Rafram,Rav Acha,Karna,Rabbi Chanina,Rav Amram,Rabbi Ami,Rabbi Assi']},
 {q:'Name something found in the Mishkan', note:'The Kohanim’s clothing counts', a:[
  'Aron/Ark/Aron Kodesh,Menorah,Mizbeach/Altar',
  'Shulchan/Table,Kiyor/Laver/Washbasin,Paroches/Curtain,Keruvim/Cherubim,Luchos/Tablets,Lechem Hapanim/Showbread/Bread',
  'Mizbeach Haketores/Mizbeach Hazahav/Golden altar/Incense altar,Mizbeach Hanechoshes/Copper altar,Kapores/Ark cover,Choshen/Breastplate,Ephod/Eifod,Kerashim/Planks/Boards/Beams,Adanim/Sockets,Ketores/Incense',
  'Yerios/Coverings/Tapestries,Amudim/Pillars,Masach/Screen,Tzitz/Headplate,Meil/Robe,Mitznefes/Turban,Kesones/Tunic,Avnet/Belt/Sash,Shemen Hamishchah/Anointing oil/Oil,Michnasayim/Pants',
  'Yeseidos/Pegs,Meisarim/Cords/Ropes,Vavim/Hooks,Krasim/Clasps,Badim/Poles,Brichim/Bars,Paamonim/Golden bells,Yaim/Shovels,Mizrakos/Basins,Mizlagos/Forks,Machtos/Fire pans/Pans,Urim Vetumim,Jar of Mann/Tzintzenes Haman/Mann']},
 {q:'Name a classic meforash or posek', note:'By name or by sefer', a:[
  'Rashi,Rambam/Maimonides,Ramban/Nachmanides',
  'Tosafos,Ibn Ezra,Sforno,Rashbam,Vilna Gaon/Gra,Chofetz Chaim/Mishnah Berurah,Rav Yosef Karo/Shulchan Aruch/Beis Yosef,Rama/Rema',
  'Rosh,Rif,Ran,Rashba,Ritva,Radak,Maharal,Or Hachaim/Ohr Hachaim,Kli Yakar,Malbim,Rav Hirsch/Rav Samson Raphael Hirsch,Onkelos',
  'Maharsha,Maharshal,Taz,Shach,Magen Avraham,Netziv/Haamek Davar,Abarbanel,Ralbag,Rabbeinu Bachya,Meiri,Tur/Baal Haturim,Rabbeinu Tam,Chasam Sofer,Rabbi Akiva Eiger,Aruch Hashulchan,Chazon Ish,Ben Ish Chai,Meshech Chochmah/Ohr Sameach,Pnei Yehoshua,Kitzur Shulchan Aruch,Rav Moshe Feinstein/Igros Moshe',
  'Raavad,Mordechai,Nimukei Yosef,Rabbeinu Chananel,Rabbeinu Gershom,Chizkuni,Sefer Hachinuch,Smag,Smak,Ketzos Hachoshen/Ketzos,Nesivos Hamishpat/Nesivos,Minchas Chinuch,Pri Megadim,Beis Shmuel,Chelkas Mechokek,Levush,Bach,Alshich,Rashash,Kesef Mishneh,Maggid Mishneh,Rabbeinu Yonah,Siftei Chachamim,Mizrachi,Bartenura,Tosafos Yom Tov,Tiferes Yisrael,Chida,Noda Biyehudah']}
];
const POINTS = [10,25,50,75,100];
const SHELVES = ['Bottom shelf','Eye level','Tiptoes','On the ladder','Top shelf'];

/* Folds Ashkenazi, Sephardi and English spellings together: Shabbos = Shabbat, Chanukah = Hanuka */
function fold(s){
  return s.toLowerCase().replace(/ ii$/,' 2').replace(/ i$/,' 1').normalize('NFKD').replace(/[^a-z0-9 ]/g,'').trim()
    .replace(/^(the|parshas|parshat|masechta|maseches|masechet|sefer|makkas|chodesh|city of) (?=.)/,'').replace(/^(r|reb) (?=.)/,'rabbi ')
    .replace(/ /g,'').replace(/ph/g,'f').replace(/kh|ch/g,'h').replace(/tz|ts/g,'z').replace(/th|t/g,'s')
    .replace(/ck|c|q/g,'k').replace(/w/g,'v').replace(/j/g,'y').replace(/ei|ai|ay|ey/g,'e').replace(/oi|oy/g,'o')
    .replace(/(.)\1+/g,'$1').replace(/(.)h$/,'$1');
}
function distance(a,b){
  let row=[...Array(b.length+1).keys()];
  for(let i=1;i<=a.length;i++){let prev=row[0];row[0]=i;
    for(let j=1;j<=b.length;j++){const t=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]!==b[j-1]));prev=t}}
  return row[b.length];
}
for(const p of PROMPTS) p.list=p.a.flatMap((s,tier)=>s.split(',').map(x=>{const n=x.split('/');return{name:n[0],tier,keys:n.map(fold)}}));

/* Exact spelling, then without a rabbinic title, then one small typo if only one answer is that close */
function findAnswer(p,text){
  const k=fold(text); if(!k) return null;
  const exact=p.list.find(x=>x.keys.includes(k)); if(exact) return exact;
  const bare=s=>s.replace(/^(rabi|raban|rabenu|rav)(?=.{3})/,'');
  const short=p.list.filter(x=>x.keys.some(y=>bare(y)===bare(k)));
  if(short.length) return short[0];
  if(k.length<5) return null;
  const near=p.list.filter(x=>x.keys.some(y=>y.length>4&&distance(k,y)<=(k.length>9?2:1)));
  return near.length===1?near[0]:null;
}
/* Same prompts for everyone on a given date */
function seeded(seed){let s=seed>>>0;return()=>{s=s+0x6D2B79F5>>>0;let t=Math.imul(s^s>>>15,s|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function shuffle(a,rnd=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
if(typeof module!=='undefined') module.exports={POINTS,SHELVES,PROMPTS,findAnswer,fold,seeded,shuffle};
