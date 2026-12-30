
let place=null;const M=w=>+w.slice(0,2)*60+ +w.slice(3),two=n=>String(n).padStart(2,'0');
function tick(){
  if(!place)return;const now=new Date(),pt={};new Intl.DateTimeFormat('en-GB',{timeZone:place.tz,hourCycle:'h23',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(now).forEach(x=>pt[x.type]=+x.value);
  const sec=pt.hour*3600+pt.minute*60+pt.second,t=timesOn(place,X.m,dayIn(place.tz)),t2=timesOn(place,X.m,dayIn(place.tz,1));
  const m=t.map(M);if(m[5]<m[4])m[5]+=1440;window.ownTheme=1;setTheme(skyOf(m,sec/60));
  let i=X.iftar?4:m.findIndex((v,k)=>k!==1&&v*60>sec),left,at;
  if(X.iftar?m[4]*60<=sec:i<0){if(!X.iftar)i=0;left=M(t2[i])*60+86400-sec;at=t2[i]}else{left=m[i]*60-sec;at=t[i]}
  const h=Math.floor(left/3600),n=Math.floor(left%3600/60),s=left%60;
  $('big').textContent=two(h)+':'+two(n)+':'+two(s);
  $('say').textContent=X.say.replace('{p}',X.iftar?X.iftar:X.P[i]).replace('{at}',at).replace('{n}',Math.ceil(left/60));
  document.title=(h?h+':'+two(n):n+' '+X.min)+' | '+X.title;
  [...$('today').children].forEach((l,k)=>{l.querySelector('b').textContent=t[k];l.classList.toggle('on',k===i)});
  if($('ram')){const[a,b,c]=dayIn(place.tz),d=Math.round((Date.UTC(2027,1,8)-Date.UTC(a,b-1,c))/864e5);$('ram').textContent=d>0?X.togo.replace('{d}',d):d>-29?X.day.replace('{d}',1-d):''}
}
function onPlace(p){place=p;$('where').textContent=[p.name,country(p.cc,p.cn)].filter(Boolean).join(', ');$('card').hidden=false;try{localStorage.setItem('ezanPlace',JSON.stringify(p))}catch(e){}tick();official(p).then(tick)}
searchBox(X,onPlace);setInterval(tick,1000);
(async()=>{let p;try{p=JSON.parse(localStorage.getItem('ezanPlace'))}catch(e){}if(p&&p.tz)return onPlace(p);onPlace(X.first);try{const g=await getJson('/api/geo');if(g.city&&g.lat!=null)onPlace(await zone({name:g.city,cc:g.country,lat:g.lat,lon:g.lon}))}catch(e){}})();
