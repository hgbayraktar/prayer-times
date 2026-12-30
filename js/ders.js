// Ottoman script lessons: trace a letter, read a word, spell a word. Progress stays in this browser.
(()=>{
const D=window.DERS,$=(q,r=document)=>r.querySelector(q),mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const KEY='osmanlicaDers',get=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}},put=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const mark=()=>{const o=get();document.querySelectorAll('[data-ders]').forEach(a=>{const b=a.querySelector('.done');if(b)b.hidden=!o[a.dataset.ders]})};mark();
if(!D)return;

/* ---- 1. tracing ---- */
const T=$('#trace');
if(T){
  const cv=$('canvas',T),c=cv.getContext('2d'),N=600,msg=$('.tmsg',T),bar=$('.tl',T);cv.width=cv.height=N;
  let cur=D.trace[0],lines=[],line=null;
  const off=()=>{const o=document.createElement('canvas');o.width=o.height=N;return o.getContext('2d',{willReadFrequently:true})};
  const col=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  // the letter always fills the same part of the square
  function glyph(x,fat){x.direction='rtl';x.textAlign='center';x.textBaseline='alphabetic';let s=300;x.font=s+'px Amiri';let m=x.measureText(cur[0]);
    const w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;s=Math.min(430*s/w,430*s/h,520);x.font=s+'px Amiri';m=x.measureText(cur[0]);
    const X=N/2+(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,Y=N/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
    if(fat){x.lineWidth=fat;x.lineJoin='round';x.strokeText(cur[0],X,Y)}x.fillText(cur[0],X,Y)}
  const draw=(x,w)=>{x.lineCap=x.lineJoin='round';x.lineWidth=w;lines.forEach(l=>{x.beginPath();x.moveTo(l[0][0],l[0][1]);l.forEach(p=>x.lineTo(p[0]+.01,p[1]));x.stroke()})};
  function paint(){c.clearRect(0,0,N,N);c.save();c.globalAlpha=.28;c.fillStyle=col('--ink');glyph(c);c.restore();c.strokeStyle=col('--fill');draw(c,24)}
  const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*N/r.width,(e.clientY-r.top)*N/r.height]};
  cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);line=[at(e)];lines.push(line);msg.textContent='';paint()};
  cv.onpointermove=e=>{if(!line)return;(e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e]).forEach(v=>line.push(at(v)));paint()};
  cv.onpointerup=cv.onpointercancel=()=>{line=null};
  function check(){if(!lines.length){msg.textContent='Önce harfin üstünden parmağınla veya fareyle geç.';return}
    const g=off();g.fillStyle='#000';glyph(g);const G=g.getImageData(0,0,N,N).data,u=off();u.strokeStyle='#000';draw(u,64);const U=u.getImageData(0,0,N,N).data,f=off();f.fillStyle=f.strokeStyle='#000';glyph(f,56);const F=f.getImageData(0,0,N,N).data;
    let all=0,hit=0;for(let i=3;i<G.length;i+=16)if(G[i]>128){all++;if(U[i]>128)hit++}
    let len=0,ok=0;lines.forEach(l=>l.forEach((p,i)=>{const q=l[i-1]||p,d=Math.hypot(p[0]-q[0],p[1]-q[1])||1;len+=d;const x=Math.round(p[0]),y=Math.round(p[1]);if(x>=0&&y>=0&&x<N&&y<N&&F[(y*N+x)*4+3]>60)ok+=d}));
    const a=hit/all,b=ok/len;msg.textContent=a>.85&&b>.8?'Güzel oldu. Sıradaki harfe geçebilirsin.':b<=.8?'Çizgi harfin dışına taşmış. Temizle, daha yavaş dene.':'Bir kısmı eksik kaldı. Noktaları da koymayı unutma.';msg.dataset.ok=+(a>.85&&b>.8)}
  function show(l){cur=l;lines=[];msg.textContent='';$('.tname',T).textContent=l[1];$('.thow',T).textContent=l[2]||'';[...bar.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l[0]));cv.setAttribute('aria-label',l[1]+' harfini çizme alanı');paint()}
  D.trace.forEach(l=>{const b=el('button','ota',l[0]);b.type='button';b.dataset.l=l[0];b.lang='ota';b.setAttribute('aria-label',l[1]);b.onclick=()=>show(l);bar.appendChild(b)});
  $('.tclear',T).onclick=()=>{lines=[];msg.textContent='';paint()};$('.tcheck',T).onclick=check;
  document.fonts.load('300px Amiri',D.trace.map(l=>l[0]).join('')).then(()=>show(D.trace[0]));
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['data-t']});
  window.traceTest={check,set:l=>{lines=l},glyphAt:()=>{const g=off();g.fillStyle='#000';glyph(g);return g.getImageData(0,0,N,N).data}};
}

/* ---- 2. reading quiz ---- */
const Q=$('#quiz');
if(Q){
  const say=$('.qmsg',Q),word=$('.qw',Q),opt=$('.qo',Q),num=$('.qn',Q),next=$('.qnext',Q);let list,i,good;
  function start(){list=mix(D.words).slice(0,8);i=good=0;ask()}
  function ask(){const w=list[i];num.textContent=(i+1)+' / '+list.length;word.textContent=w[0];say.textContent='';next.hidden=true;opt.innerHTML='';
    const o=mix([w,...mix(D.words.filter(x=>x[1]!==w[1])).filter((x,k,a)=>a.findIndex(y=>y[1]===x[1])===k).slice(0,3)]);
    o.forEach(x=>{const b=el('button','',x[1]);b.type='button';b.onclick=()=>{const ok=x[1]===w[1];if(ok)good++;[...opt.children].forEach(y=>{y.disabled=true;if(y.textContent===w[1])y.className='ok'});if(!ok)b.className='no';
      say.textContent=(ok?'Doğru. ':'Doğrusu: ')+w[1]+(w[2]?', '+w[2]:'')+'.';next.hidden=false;next.textContent=i+1<list.length?'Sonraki':'Bitir';next.focus({preventScroll:true})};opt.appendChild(b)})}
  next.onclick=()=>{if(next.dataset.again){delete next.dataset.again;start();return}
    if(++i<list.length){ask();return}opt.innerHTML='';word.textContent='';num.textContent='';const pass=good/list.length>=.7;
    say.textContent=list.length+' sorudan '+good+' doğru. '+(pass?'Bu dersi tamamladın.':'Yukarıdaki kelimelere bir kez daha bak, sonra tekrar dene.');if(pass){const o=get();o[D.id]=1;put(o);mark()}next.textContent='Tekrar dene';next.dataset.again=1;next.hidden=false};
  start();
}

/* ---- 3. spelling ---- */
const S=$('#spell');
if(S){
  const ALL='ابپتجچحخدرزسشصطعغفقكگڭلمنوهی',ask=$('.sw',S),box=$('.sb',S),keys=$('.sk',S),say=$('.smsg',S),W=D.words.filter(w=>!/[\s\u200c]/.test(w[0])&&w[0].length>1&&w[0].length<8);let list=mix(W),i=0,cur='';
  const strip=s=>s.replace(/[گڭ]/g,'ك');
  function go(){const w=list[i%list.length];cur='';box.textContent='';say.textContent='';ask.textContent=w[1]+(w[2]?' ('+w[2]+')':'');keys.innerHTML='';
    const L=[...new Set(w[0])],more=mix([...ALL].filter(x=>!L.includes(x))).slice(0,Math.max(3,8-L.length));
    mix([...L,...more]).forEach(k=>{const b=el('button','ota',k);b.type='button';b.lang='ota';b.onclick=()=>{if(cur.length<10){cur+=k;box.textContent=cur;say.textContent=''}};keys.appendChild(b)})}
  $('.sdel',S).onclick=()=>{cur=[...cur].slice(0,-1).join('');box.textContent=cur;say.textContent=''};
  $('.scheck',S).onclick=()=>{const w=list[i%list.length][0];say.textContent=!cur?'Sağdan başlayarak harflere bas.':cur===w?'Doğru yazdın.':strip(cur)===strip(w)?'Doğru. Bu derste '+w+' diye yazıyoruz, eski metinlerde ikisi de görülür.':'Olmadı, bir daha dene.'};
  $('.sshow',S).onclick=()=>{cur=list[i%list.length][0];box.textContent=cur;say.textContent='Harf harf: '+[...cur].join(' + ')};
  $('.snext',S).onclick=()=>{i++;go()};go();
}
})();
