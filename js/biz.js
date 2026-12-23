
let bz={name:'',line:'',logo:null,open:false},bt;window.BRAND=()=>bz;
const again=()=>{clearTimeout(bt);bt=setTimeout(()=>{if(place)render();mail()},250)};
const mail=()=>{const p=place?[place.name,place.area,country(place.cc,place.cn)].filter(Boolean).join(', '):'';$('order').href='mailto:info@ezanclock.com?subject='+encodeURIComponent(B.title+(bz.name?': '+bz.name:''))+'&body='+encodeURIComponent(B.hello+'\n\n'+B.a+': '+bz.name+'\n'+B.b+': '+p+'\n'+B.c+': '+bz.line+'\n\n'+B.d)};
addEventListener('DOMContentLoaded',()=>{mail();$('bn').oninput=e=>{bz.name=e.target.value.trim().slice(0,60);again()};$('bl').oninput=e=>{bz.line=e.target.value.trim().slice(0,90);again()};
$('order').onclick=mail;
$('bf').onchange=e=>{const f=e.target.files[0];if(!f){bz.logo=null;return again()}const i=new Image();i.onload=()=>{if(!i.naturalWidth){i.width=600;i.height=600}bz.logo=i;again()};i.src=URL.createObjectURL(f)};
const k=new URLSearchParams(location.search).get('k');if(k)crypto.subtle.digest('SHA-256',new TextEncoder().encode(k)).then(h=>{if([...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')===B.key){bz.open=true;document.querySelector('.act').hidden=false;again()}})});
