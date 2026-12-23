const RTL=l=>l==='ar'||l==='fa', LOCALE={ar:'ar-u-ca-gregory-nu-latn',fa:'fa-u-ca-gregory'};
const $=i=>document.getElementById(i);
let lang=PAGE_LANG;

/* ---- prayer times: the same calculation as the city pages ---- */
const R=Math.PI/180,sn=v=>Math.sin(v*R),cs=v=>Math.cos(v*R),mod=(a,b)=>a-b*Math.floor(a/b);
function sunAt(n){const g=357.529+0.98560028*n,q=mod(280.459+0.98564736*n,360),L=q+1.915*sn(g)+0.02*sn(2*g),e=23.439-0.00000036*n;
  return[Math.asin(sn(e)*sn(L))/R,mod(12-q/15+mod(Math.atan2(cs(e)*sn(L),cs(L))/R/15,24),24)]}
function dayTimes(lat,lon,Y,M,D,off,isha,tune){
  const n0=Date.UTC(Y,M-1,D)/864e5-10957.5-lon/360;
  const ang=(a,h,ccw)=>{const[d,noon]=sunAt(n0+h/24),v=(-sn(a)-sn(d)*sn(lat))/(cs(d)*cs(lat));if(Math.abs(v)>1)return null;const H=Math.acos(v)/R/15;return ccw?noon-H:noon+H};
  const dec=sunAt(n0+13/24)[0],asr=ang(-Math.atan(1/(1+Math.tan(Math.abs(lat-dec)*R)))/R,13);
  const t=[ang(18,5,1),ang(.833,6,1),sunAt(n0+.5)[1],asr,ang(.833,18),ang(isha,18)].map(x=>x===null?null:x+off-lon/15);
  if(t[1]!==null&&t[4]!==null){const night=mod(t[1]-t[4],24);let p=18/60*night;
    if(t[0]===null||mod(t[1]-t[0],24)>p)t[0]=t[1]-p;p=isha/60*night;if(t[5]===null||mod(t[5]-t[4],24)>p)t[5]=t[4]+p}
  return t.map((x,i)=>{if(x===null)return'--:--';const m=Math.floor(mod(x+(tune[i]+.5)/60,24)*60);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')})}
function offset(tz,Y,M,D){const d=new Date(Date.UTC(Y,M-1,D,12)),p={};new Intl.DateTimeFormat('en-GB',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(d).forEach(x=>p[x.type]=+x.value);
  return(Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-d)/36e5}
const isha16=tz=>/^Europe\/(?!(Istanbul|Madrid|Lisbon|Athens|Sofia|Skopje|Tirane)$)/.test(tz)||/^America\/(New_York|Detroit|Chicago|Denver|Boise|Phoenix|Los_Angeles|Anchorage|Toronto|Montreal|Vancouver|Edmonton|Winnipeg|Regina|Halifax|Moncton|St_Johns|Indiana\/.*|Kentucky\/.*|North_Dakota\/.*)$/.test(tz)||/^Asia\/(Almaty|Qyzylorda|Qostanay|Aqtobe|Aqtau|Atyrau|Oral|Shanghai|Urumqi)$/.test(tz);
function allDays(p,m){const o=[];for(let i=0;i<30;i++){const d=new Date(Date.UTC(2027,1,8+i)),Y=2027,M=d.getUTCMonth()+1,D=d.getUTCDate();
  const isha=m===13&&isha16(p.tz)?16:17;
  o.push({d,t:dayTimes(p.lat,p.lon,Y,M,D,offset(p.tz,Y,M,D),isha,m===13?[0,-7,5,4,7,0]:[0,0,0,0,0,0])})}return o}

/* ---- places ---- */
async function getJson(u){const c=new AbortController(),k=setTimeout(()=>c.abort(),9000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw Error(r.status);return await r.json()}finally{clearTimeout(k)}}
const country=(c,f)=>{try{return c?new Intl.DisplayNames([lang],{type:'region'}).of(c.toUpperCase()):f||''}catch(e){return f||''}};
const TYPES=['city','town','village','hamlet','suburb','quarter','neighbourhood','borough','municipality','locality','isolated_dwelling'];
async function photon(q){const d=await getJson('https://photon.komoot.io/api/?limit=12&osm_tag=place&q='+encodeURIComponent(q)+'&lang='+(lang==='de'||lang==='fr'||lang==='en'?lang:'default')),seen=new Set();
  return(d.features||[]).filter(f=>f.properties.name&&TYPES.includes(f.properties.osm_value)).map(f=>{const a=f.properties;return{name:a.name,area:[a.county,a.state].filter((x,i,A)=>x&&x!==a.name&&A.indexOf(x)===i).join(', '),cc:a.countrycode,cn:a.country,lat:f.geometry.coordinates[1],lon:f.geometry.coordinates[0]}}).filter(p=>{const k=[p.name,p.area,p.cc].join();return!seen.has(k)&&seen.add(k)}).slice(0,7)}
async function nominatim(q){const d=await getJson('https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&featureType=settlement&limit=1&accept-language='+lang+'&q='+encodeURIComponent(q));
  return d.map(x=>{const a=x.address||{},n=x.name||a.village||a.town||a.city;return{name:n,area:[a.county||a.town,a.province||a.state].filter((v,i,A)=>v&&v!==n&&A.indexOf(v)===i).join(', '),cc:a.country_code,cn:a.country,lat:+x.lat,lon:+x.lon}})}

const dayIn=(tz,off=0)=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()+off*864e5)).split('-').map(Number);return p};
function timesOn(p,m,ymd){const[Y,M,D]=ymd;return dayTimes(p.lat,p.lon,Y,M,D,offset(p.tz,Y,M,D),m===13&&isha16(p.tz)?16:17,m===13?[0,-7,5,4,7,0]:[0,0,0,0,0,0])}
async function zone(p){if(!p.tz)p.tz=(await getJson(`https://api.aladhan.com/v1/timings/08-02-2027?latitude=${p.lat}&longitude=${p.lon}&method=3`)).data.meta.timezone;return p}
// search box: #f #q #sg #msg, calls onPlace(p)
function searchBox(X,onPlace){let n=0,t;const close=()=>{$('sg').innerHTML='';$('sg').hidden=true},say=(s,b)=>{$('msg').textContent=s;$('msg').className=b?'bad':''};
  const take=async p=>{close();say(X.load);try{await zone(p);say('');onPlace(p)}catch(e){say(X.err,1)}};
  $('f').onsubmit=async e=>{e.preventDefault();const q=$('q').value.trim();if(!q)return;clearTimeout(t);n++;close();say(X.load);let bad=0,p;for(const f of[nominatim,photon]){try{p=(await f(q))[0];if(p)break}catch(e){bad++}}p?take(p):say(bad===2?X.err:X.nf,1)};
  $('q').oninput=()=>{clearTimeout(t);const my=++n,q=$('q').value.trim();if(q.length<3){close();return}t=setTimeout(async()=>{try{const l=await photon(q);if(my!==n)return;close();l.forEach(p=>{const b=document.createElement('button');b.type='button';b.textContent=[p.name,p.area,country(p.cc,p.cn)].filter(Boolean).join(', ');b.onclick=()=>{$('q').value=p.name;n++;take(p)};$('sg').appendChild(b)});$('sg').hidden=!l.length}catch(e){close()}},500)};
  document.addEventListener('click',e=>{if(!e.target.closest('#f'))close()})}
