// Ottoman script: games and tap-to-read stories. Uses the helpers of ders.js.
(()=>{
const{mix,el,btn,load,save,speak,NAMES}=window.OSM,D=window.DERS||{},$=(q,r=document)=>r.querySelector(q),KR='osmanlicaRekor';
const G=$('#oyun');
const uniq=(a,k)=>[...new Map(a.map(w=>[w[k],w])).values()];
const best=(id,v)=>{const o=load(KR),old=o[id]||0;if(v>old){o[id]=v;save(KR,o)}return[Math.max(v,old),v>old&&old>0]};
const rec=(id,u)=>{const o=load(KR)[id];return o?'Rekorun: '+o+' '+u:''};
document.querySelectorAll('[data-oyun]').forEach(a=>{const o=load(KR)[a.dataset.oyun],s=$('.rk',a);if(o&&s)s.textContent='Rekor: '+o});
const letters=D.harf||[],words=uniq(D.words||[],1);
const level=(on)=>{const w=el('div','bts lv'),a=[['Harfler',letters],['Kelimeler',words]];a.forEach(([t,l],i)=>{const b=btn('',t,()=>{[...w.children].forEach(x=>x.setAttribute('aria-pressed',x===b));on(l)});b.setAttribute('aria-pressed',i===0);w.appendChild(b)});return w};

const GAMES={
/* letters fall; press the right name before they land */
yagmur(){let L=letters,run=0,score,lives,cur,y,v,last;const top=el('p','qn'),f=el('div','field'),o=el('div','qo'),s=el('p','');s.setAttribute('role','status');const go=btn('go','Başla',start);G.append(level(l=>{L=l;stop()}),top,f,o,s,go);const drop=el('span','ota drop');drop.lang='ota';top.textContent=rec('yagmur','puan')||'Üç canın var.';
  const info=()=>top.textContent='Puan: '+score+', can: '+lives;
  function stop(m){run=0;drop.remove();o.innerHTML='';go.hidden=false;go.textContent=m?'Yeniden oyna':'Başla';s.textContent=m||''}
  function next(){cur=mix(L.filter(x=>x!==cur))[0];drop.textContent=cur[0];y=-60;f.appendChild(drop);drop.style.left=15+Math.random()*50+'%';o.innerHTML='';mix([cur,...mix(L.filter(x=>x[1]!==cur[1])).slice(0,3)]).forEach(x=>o.appendChild(btn('',x[1],e=>{if(!run)return;if(x===cur){score++;v+=2.2;speak(cur[1]);s.textContent='';info();next()}else{e.currentTarget.classList.add('no');e.currentTarget.disabled=true;miss()}})))}
  function miss(){lives--;info();s.textContent='Bu '+cur[1]+'.';if(lives<=0){const[b,n]=best('yagmur',score);speak(cur[1]);stop('Oyun bitti. Son harf '+cur[1]+' idi. '+score+' puan'+(n?', yeni rekor!':', rekorun '+b+'.'))}}
  function tick(t){if(!run)return;const dt=Math.min(.05,(t-last)/1000);last=t;y+=v*dt;if(y>f.clientHeight-70){miss();if(run)next()}drop.style.transform='translateY('+y+'px)';if(run)requestAnimationFrame(tick)}
  function start(){score=0;lives=3;v=38;run=1;go.hidden=true;s.textContent='';info();next();last=performance.now();requestAnimationFrame(tick)}
  document.addEventListener('visibilitychange',()=>{last=performance.now()});
  window.oyunTest={cur:()=>cur}},

/* memory cards */
hafiza(){let L=letters;const top=el('p','qn'),g=el('div','cards'),again=btn('go','Yeni oyun',()=>deal());G.append(level(l=>{L=l;deal()}),top,g,again);let open=[],n=0,left=6,lock=false;
  function deal(){open=[];n=0;left=6;lock=false;g.innerHTML='';top.textContent='Aynı ikiliyi bul.';const w=mix(uniq(L,1)).slice(0,6);
    mix(w.flatMap(x=>[[x,0],[x,1]])).forEach(([x,k])=>{const b=btn('card',null,()=>flip(b));b.dataset.k=x[1];b.dataset.t=x[k];b.dataset.o=k?'':1;b.setAttribute('aria-label','Kapalı kart');g.appendChild(b)})}
  const show=(b,on)=>{b.classList.toggle('open',on);b.textContent=on?b.dataset.t:'';b.lang=b.dataset.o?'ota':'tr';b.classList.toggle('ota',on&&!!b.dataset.o);on?b.removeAttribute('aria-label'):b.setAttribute('aria-label','Kapalı kart')};
  function flip(b){if(lock||b.classList.contains('open'))return;show(b,true);open.push(b);if(open.length<2)return;n++;const[a,c]=open;open=[];
    if(a.dataset.k===c.dataset.k){speak(a.dataset.k);[a,c].forEach(x=>x.classList.add('won'));if(!--left){const o=load(KR),r=o.hafizaHamle;if(!r||n<r){o.hafizaHamle=n;save(KR,o)}top.textContent=n+' hamlede bitirdin.'+(!r||n<r?' En iyi sonucun bu.':' En iyi sonucun '+r+'.');return}}else{lock=true;setTimeout(()=>{show(a,false);show(c,false);lock=false},900)}top.textContent=n+' hamle'}
  deal()},

/* put the dots */
nokta(){const B='\u066e',X=[['ب','be',B,0,1],['پ','pe',B,0,3],['ت','te',B,2,0],['ث','se',B,3,0],['ج','cim','ح',0,1],['چ','çim','ح',0,3],['ح','ha','ح',0,0],['خ','hı','ح',1,0],['د','dal','د',0,0],['ذ','zel','د',1,0],['ر','re','ر',0,0],['ز','ze','ر',1,0],['ژ','je','ر',3,0],['س','sin','س',0,0],['ش','şın','س',3,0],['ص','sad','ص',0,0],['ض','dad','ص',1,0],['ط','tı','ط',0,0],['ظ','zı','ط',1,0],['ع','ayın','ع',0,0],['غ','gayın','ع',1,0],['ف','fe','\u06a1',1,0],['ق','kaf','\u066f',2,0],['ن','nun','\u06ba',1,0]];
  let list,i=0,up,dn,row=0;const q=el('p','sw'),box=el('div','dotbox'),u=btn('dz','',()=>{up=(up+1)%4;draw()}),b=el('p','ota body'),d=btn('dz','',()=>{dn=(dn+1)%4;draw()}),s=el('p','');b.lang='ota';s.setAttribute('role','status');u.setAttribute('aria-label','Üste nokta ekle');d.setAttribute('aria-label','Alta veya içine nokta ekle');box.append(u,b,d);const a=el('div','bts');const ok=btn('go','Kontrol et',check),nx=btn('','Sıradaki',()=>{i++;ask()});a.append(ok,nx);G.append(q,box,s,a);
  const dots=(e,n)=>{e.innerHTML='';if(!n){e.textContent='nokta ekle';return}for(let k=0;k<n;k++)e.appendChild(el('i','dot'))};
  function draw(){dots(u,up);dots(d,dn)}
  function ask(){if(!list||i>=list.length){list=mix(X);i=0}up=dn=0;b.textContent=list[i][2];q.textContent='Bunu "'+list[i][1]+'" yap.';s.textContent=row?'Üst üste '+row+' doğru.':'Üst veya alt alana dokun, her dokunuş bir nokta ekler. Bazı harfler noktasızdır.';ok.disabled=false;draw();speak(list[i][1])}
  function check(){const x=list[i];if(up===x[3]&&dn===x[4]){row++;b.textContent=x[0];u.textContent=d.textContent='';ok.disabled=true;const[r,n]=best('nokta',row);s.textContent='Doğru, bu '+x[1]+'. Üst üste '+row+(n?', yeni rekor!':', rekorun '+r+'.');speak(x[1])}
    else{row=0;s.textContent='Olmadı. '+x[1]+': '+(x[3]?'üstte '+x[3]+' nokta.':x[4]?(x[2]==='ح'?'içinde ':'altta ')+x[4]+' nokta.':'noktasız.')}}
  window.oyunTest={cur:()=>list[i]};ask()},

/* 60 seconds: is the reading right? */
hizli(){let L=letters,t=0,end=0,score,cur,truth;const top=el('p','qn'),w=el('p','qw'),r=el('p','sw'),a=el('div','bts big2'),s=el('p',''),go=btn('go','Başla',start);w.lang='ota';r.style.textAlign='center';s.setAttribute('role','status');const y=btn('','Doğru',()=>ans(true)),n=btn('','Yanlış',()=>ans(false));a.append(y,n);a.hidden=true;top.textContent=rec('hizli','puan')||'60 saniyen var. Yanlış cevap 1 puan götürür.';G.append(level(l=>{L=l;finish(1)}),top,w,r,a,s,go);
  function ask(){cur=mix(L)[0];truth=Math.random()<.5;w.textContent=cur[0];r.textContent=truth?cur[1]:mix(L.filter(x=>x[1]!==cur[1]))[0][1]}
  function ans(v){if(!end)return;if(v===truth){score++;s.textContent='Doğru.'}else{score=Math.max(0,score-1);s.textContent='O '+cur[1]+' idi.'}show();ask()}
  const show=()=>top.textContent=Math.max(0,Math.ceil((end-Date.now())/1000))+' saniye, '+score+' puan';
  function finish(q){clearInterval(t);if(end&&!q){const[b,x]=best('hizli',score);s.textContent='Süre doldu. '+score+' puan'+(x?', yeni rekor!':', rekorun '+b+'.')}else s.textContent='';end=0;a.hidden=true;w.textContent=r.textContent='';go.hidden=false;go.textContent='Başla'}
  function start(){score=0;end=Date.now()+6e4;go.hidden=true;a.hidden=false;s.textContent='';ask();show();t=setInterval(()=>Date.now()>=end?finish():show(),250)}
  window.oyunTest={truth:()=>truth,stop:()=>{end=Date.now()-1}}},

/* word search: right to left and top to bottom */
av(){const N=8,ALL='ابپتجچحخدرزسشصطعغفقكلمنوهی',g=el('div','grid8'),li=el('ul','avl'),s=el('p',''),again=btn('go','Yeni bulmaca',make);s.setAttribute('role','status');G.append(g,li,s,again);let cells,put,sel=null,left;
  function make(){for(let t=0;t<200;t++){const W=Array(N*N).fill('');put=[];for(const w of mix(words.filter(w=>w[0].length>2&&w[0].length<7&&!/[\u200c ]/.test(w[0])))){if(put.length===6)break;const k=w[0].length,d=Math.random()<.5;for(let j=0;j<30;j++){const x=Math.random()*(d?N-k+1:N)|0,y=Math.random()*(d?N:N-k+1)|0,at=[...w[0]].map((c,i)=>d?y*N+x+i:(y+i)*N+x);if(at.every((p,i)=>!W[p]||W[p]===w[0][i])&&!put.some(q=>q.at.filter(p=>at.includes(p)).length>1)){at.forEach((p,i)=>W[p]=w[0][i]);put.push({w,at});break}}}if(put.length===6){draw(W.map(c=>c||ALL[Math.random()*ALL.length|0]));return}}}
  function draw(W){g.innerHTML='';li.innerHTML='';sel=null;left=6;s.textContent='Kelimenin önce ilk, sonra son harfine dokun. Sağdan sola veya yukarıdan aşağı.';cells=W.map((c,i)=>{const b=btn('ota',c,()=>tap(i));b.lang='ota';g.appendChild(b);return b});put.forEach(p=>{p.li=el('li','',p.w[1]);p.done=false;li.appendChild(p.li)})}
  function tap(i){if(sel===null){sel=i;cells[i].classList.add('sel');return}const a=sel;sel=null;cells[a].classList.remove('sel');const p=put.find(p=>!p.done&&p.at[0]===a&&p.at[p.at.length-1]===i);if(!p){if(a!==i)s.textContent='Burada yok, bir daha bak.';return}p.done=true;p.at.forEach(k=>cells[k].classList.add('hit'));p.li.className='hit';p.li.textContent=p.w[1]+' ';const o=el('span','ota',p.w[0]);o.lang='ota';p.li.appendChild(o);speak(p.w[1]);s.textContent=--left?'Buldun: '+p.w[1]+'. Kalan '+left+'.':'Altısını da buldun, tebrikler.'}
  window.oyunTest={put:()=>put};make()},

/* put the words of a sentence in order */
diz(){build(G,mix(D.cumle),'diz')}
};
function build(root,list,id){let i=0,at,row=0;const q=el('p','sw'),line=el('div','line'),pool=el('div','sk'),s=el('p',''),a=el('div','bts');s.setAttribute('role','status');line.setAttribute('aria-label','Cümlen');a.append(btn('','Baştan',ask),btn('','Göster',()=>{s.textContent='';const o=el('span','oi',list[i][0]);o.lang='ota';s.appendChild(o);row=0}),btn('go','Sıradaki',()=>{i=(i+1)%list.length;ask()}));root.append(q,line,pool,s,a);
  function ask(){const c=list[i],w=c[0].split(' ');at=0;q.textContent=c[1];line.innerHTML=pool.innerHTML='';s.textContent=row?'Üst üste '+row+' cümle.':'Sağdan başla, kelimelere sırayla dokun.';
    mix(w.map((x,k)=>[x,k])).forEach(([x])=>{const b=btn('ota',x,()=>{if(x===w[at]){at++;const t=el('span','ota',x);t.lang='ota';line.appendChild(t);b.remove();if(at===w.length){row++;if(id)best(id,row);s.textContent='Doğru dizdin.';speak(c[1])}else s.textContent=''}else{b.classList.add('no');setTimeout(()=>b.classList.remove('no'),450);s.textContent='Sıradaki kelime bu değil.';row=0}});b.lang='ota';pool.appendChild(b)})}
  ask();return{cur:()=>list[i]}}
if(G)(GAMES[G.dataset.oyun]||window.PUZZLE[G.dataset.oyun])(G);

/* ---- stories ---- */
const H=$('#hik');
if(H){
  const info=$('#hinfo');let on=null;
  H.querySelectorAll('.w').forEach(b=>b.onclick=()=>{if(on)on.classList.remove('sel');on=b;b.classList.add('sel');info.innerHTML='';const a=el('b','',b.dataset.r);info.append(a);if(b.dataset.m)info.append(', '+b.dataset.m);speak(b.dataset.r)});
  H.querySelectorAll('.say').forEach(b=>b.onclick=()=>speak(b.dataset.s));
  const t=$('#hoku');t.onclick=()=>{const y=H.classList.toggle('read');t.textContent=y?'Okunuşları gizle':'Okunuşları göster';t.setAttribute('aria-pressed',y)};
  const p=$('#hson');if(p)p.onclick=()=>{$('.son',H).hidden=false;p.remove()};
  const Q=$('#hsoru'),s=$('.qmsg',Q);let done=0,good=0;
  Q.querySelectorAll('fieldset').forEach(f=>f.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(f.dataset.d)return;f.dataset.d=1;const ok=b.dataset.ok;f.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.dataset.ok)x.classList.add('ok')});if(ok)good++;else b.classList.add('no');if(++done===Q.querySelectorAll('fieldset').length){s.textContent=done+' sorudan '+good+' doğru. '+(good===done?'Hikâyeyi gerçekten okumuşsun.':'Metne dönüp bir daha bak.');const o=load('osmanlicaHikaye');o[H.dataset.id]=1;save('osmanlicaHikaye',o)}}));
  window.dizTest=build($('#hdiz'),D.cumle);
}
const o=load('osmanlicaHikaye');document.querySelectorAll('[data-hik]').forEach(a=>{const d=$('.done',a);if(d)d.hidden=!o[a.dataset.hik]});
})();
