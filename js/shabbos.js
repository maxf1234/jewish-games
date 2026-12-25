/* Decides when the street is closed for Shabbos and Yom Tov.
   We never ask for a location. Instead we take the visitor's time zone and use several cities in it:
   close 30 minutes before the earliest sunset among them, reopen 72 minutes after the latest one. */
const ZONES={
 'America/New_York':[[42.36,-71.06],[44.8,-68.8],[25.76,-80.19],[42.33,-83.05],[39.77,-86.16],[33.75,-84.39]],
 'America/Toronto':[[43.65,-79.38],[45.5,-73.57],[48.38,-89.25]],
 'America/Detroit':[[42.33,-83.05],[46.5,-87.4]],
 'America/Chicago':[[41.88,-87.63],[29.76,-95.37],[44.98,-93.27],[32.78,-96.8],[30.4,-86.6],[46.8,-100.8]],
 'America/Denver':[[39.74,-104.99],[40.76,-111.89],[31.76,-106.49],[43.6,-116.2]],
 'America/Phoenix':[[33.45,-112.07]],
 'America/Los_Angeles':[[34.05,-118.24],[47.61,-122.33],[36.17,-115.14],[32.72,-117.16]],
 'Asia/Jerusalem':[[31.78,35.22],[32.8,34.99],[29.56,34.95],[32.96,35.5]],
 'Europe/London':[[51.51,-.13],[53.48,-2.24],[55.86,-4.25],[54.96,-1.6]],
 'Europe/Paris':[[48.86,2.35],[43.3,5.37],[48.58,7.75],[48.4,-4.5]],
 'Europe/Brussels':[[51.22,4.4],[50.85,4.35]],'Europe/Zurich':[[47.38,8.54],[46.2,6.14]],
 'America/Mexico_City':[[19.43,-99.13]],'America/Argentina/Buenos_Aires':[[-34.6,-58.38]],'America/Sao_Paulo':[[-23.55,-46.63],[-22.9,-43.2]],
 'Africa/Johannesburg':[[-26.2,28.05],[-33.92,18.42]],'Australia/Melbourne':[[-37.81,144.96]],'Australia/Sydney':[[-33.87,151.21]]
};
ZONES['Asia/Tel_Aviv']=ZONES['Asia/Jerusalem'];ZONES['America/Buenos_Aires']=ZONES['America/Argentina/Buenos_Aires'];
/* Sunset as a timestamp, for the calendar day y-m-d at that place */
function sunset(y,m,d,lat,lon){
  const R=Math.PI/180,n=Math.round((Date.UTC(y,m,d)-Date.UTC(2000,0,1))/864e5),J=n-lon/360,M=(357.5291+.98560028*J)%360,
    C=1.9148*Math.sin(M*R)+.02*Math.sin(2*M*R),L=(M+C+282.9372)%360,noon=J+.0053*Math.sin(M*R)-.0069*Math.sin(2*L*R),
    dec=Math.asin(Math.sin(L*R)*Math.sin(23.44*R)),w=Math.acos((Math.sin(-.833*R)-Math.sin(lat*R)*Math.sin(dec))/(Math.cos(lat*R)*Math.cos(dec)));
  return Date.UTC(2000,0,1,12)+(noon+w/(2*Math.PI))*864e5;
}
/* A Date only used as a calendar day, held at noon UTC */
const civil=(y,m,d)=>new Date(Date.UTC(y,m,d,12));
const HEB=new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',month:'long',timeZone:'UTC'});
function holyDay(day,israel){
  const p=Object.fromEntries(HEB.formatToParts(day).map(x=>[x.type,x.value])),k=p.month+' '+(+p.day);
  const yt={'Tishri 1':'Yom Tov','Tishri 2':'Yom Tov','Tishri 10':'Yom Kippur','Tishri 15':'Yom Tov','Tishri 22':'Yom Tov','Nisan 15':'Yom Tov','Nisan 21':'Yom Tov','Sivan 6':'Yom Tov'};
  if(!israel)for(const x of['Tishri 16','Tishri 23','Nisan 16','Nisan 22','Sivan 7'])yt[x]='Yom Tov';
  return yt[k]||(day.getUTCDay()===6?'Shabbos':null);
}
const userZone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone;
const inIsrael=z=>/Jerusalem|Tel_Aviv/.test(z);
function localDay(ms,zone){const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:zone,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(ms).map(x=>[x.type,+x.value]));return civil(p.year,p.month-1,p.day)}
function windowFor(day,zone){
  const at=(dt,f)=>{const pts=ZONES[zone];
    if(pts)return Math[f](...pts.map(([a,b])=>sunset(dt.getUTCFullYear(),dt.getUTCMonth(),dt.getUTCDate(),a,b)));
    /* unknown zone: a wide window by the clock, 3 pm to 10 pm */
    const guess=Date.UTC(dt.getUTCFullYear(),dt.getUTCMonth(),dt.getUTCDate(),f==='min'?15:22),
      seen=new Date(new Date(guess).toLocaleString('en-US',{timeZone:zone})+' UTC').getTime();return guess-(seen-guess)};
  return [at(new Date(day-864e5),'min')-30*6e4,at(day,'max')+72*6e4];
}
/* null when open, otherwise {name, until} */
function closedNow(now=Date.now(),zone=userZone()){
  const today=localDay(now,zone);let day=null,name,end;
  for(const add of[0,1]){const d=new Date(+today+add*864e5),h=holyDay(d,inIsrael(zone));if(h){const [a,b]=windowFor(d,zone);if(now>=a&&now<b){day=d;name=h;end=b;break}}}
  if(!day)return null;
  for(;;){day=new Date(+day+864e5);const h=holyDay(day,inIsrael(zone));if(!h)break;end=windowFor(day,zone)[1]}
  return {name,until:end};
}
if(typeof module!=='undefined') module.exports={sunset,holyDay,closedNow,civil};
