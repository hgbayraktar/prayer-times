// Ottoman script course: letter workshop, listening, matching, quiz, spelling, review. Progress stays in this browser.
(()=>{
const D=window.DERS||{},$=(q,r=document)=>r.querySelector(q),mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const btn=(c,x,f)=>{const b=el('button',c,x);b.type='button';b.onclick=f;return b};
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}},save=(k,o)=>{try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}};
const KD='osmanlicaDers',KH='osmanlicaHarf',KY='osmanlicaYanlis';
const NAMES=window.HARF||{},still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- listening: the Turkish voice of the device ---- */
const canSay='speechSynthesis' in window;
function speak(t){if(!canSay)return;const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';u.rate=.85;const v=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}
if(!canSay)document.documentElement.classList.add('nosay');
window.OSM={mix,el,btn,load,save,speak,NAMES};
/* ---- finished lessons ---- */
function mark(){const o=load(KD),a=[...document.querySelectorAll('[data-ders]')];a.forEach(x=>{const b=$('.done',x);if(b)b.hidden=!o[x.dataset.ders]});const p=$('#prog');if(p&&a.length){const n=a.filter(x=>o[x.dataset.ders]).length;$('b',p).textContent=n+' / '+a.length+' ders bitti';$('i',p).style.width=100*n/a.length+'%'}}
const finish=id=>{if(!id)return;const o=load(KD);o[id]=1;save(KD,o);mark()};mark();
/* ---- the letters of a word, one by one ---- */
const letters=w=>[...w].filter(c=>c!=='\u200c'&&c!==' ');
function chips(w){const d=el('div','chips');letters(w).forEach(c=>{const s=el('span');const a=el('b','ota',c);a.lang='ota';s.append(a,el('small','',NAMES[c]||''));d.appendChild(s)});return d}
document.querySelectorAll('.wtab tbody tr').forEach(r=>{const b=$('button',r);if(!b)return;b.onclick=()=>{const n=r.nextElementSibling,open=n&&n.className==='dec';document.querySelectorAll('tr.dec').forEach(x=>{x.previousElementSibling.querySelector('button').setAttribute('aria-expanded','false');x.remove()});speak(b.dataset.s);if(open)return;const t=el('tr','dec'),d=el('td');d.colSpan=3;d.appendChild(chips(b.dataset.w));t.appendChild(d);r.after(t);b.setAttribute('aria-expanded','true')}});

/* ---- 1. workshop: look, listen, watch, trace ---- */
// centre lines in the direction of writing; [box of the drawn shape, stroke, stroke...]; the other letters share these shapes
const PATH={
'ا':[[268,126,321,487],[[292,130],[288,200],[298,330],[304,480]]],
'ب':[[100,134,508,332],[[482,145],[490,190],[498,225],[488,262],[430,290],[340,307],[250,308],[170,292],[122,252],[113,210],[140,170]]],
'ج':[[130,92,490,495],[[160,140],[190,114],[260,117],[340,126],[420,120]],[[400,130],[330,142],[250,165],[185,220],[148,290],[142,350],[160,410],[210,452],[280,472],[370,472],[480,447]]],
'د':[[227,199,385,404],[[290,210],[330,240],[365,285],[378,330],[368,362],[320,378],[270,385],[240,365]]],
'ر':[[193,169,410,434],[[365,178],[380,220],[400,270],[394,315],[360,365],[310,405],[260,417],[196,400]]],
'س':[[95,153,510,444],[[500,160],[498,210],[485,248],[445,235],[441,178]],[[440,200],[425,245],[385,265],[355,250],[343,206]],[[343,215],[357,290],[340,350],[290,405],[210,432],[140,415],[103,370],[104,310],[130,250]]],
'ص':[[92,179,512,419],[[360,258],[410,210],[465,187],[503,212],[488,250],[440,277],[370,285],[310,272],[286,226]],[[285,232],[302,290],[295,340],[250,388],[190,408],[130,390],[101,350],[106,300],[130,253]]],
'ط':[[130,104,477,498],[[250,455],[300,405],[350,365],[420,335],[468,352],[450,410],[380,452],[300,476],[210,484],[140,452]],[[262,110],[270,180],[277,300],[280,400],[262,440]]],
'ع':[[155,93,449,507],[[275,122],[235,108],[192,132],[170,175],[195,208],[240,215],[290,195],[332,165]],[[320,180],[270,205],[210,250],[172,310],[163,380],[182,440],[230,480],[300,495],[370,488],[445,460]]],
'ف':[[93,229,507,477],[[478,325],[430,342],[405,318],[412,262],[448,240],[482,285],[500,350],[480,392],[400,430],[300,458],[200,465],[125,440],[100,390],[122,325]]],
'ق':[[155,213,445,502],[[418,325],[370,340],[335,310],[345,250],[385,224],[422,262],[438,340],[420,400],[360,455],[280,484],[205,468],[165,410],[176,340],[211,280]]],
'ك':[[158,92,434,502],[[380,100],[393,180],[408,280],[424,380],[424,440],[400,470],[300,478],[165,475]]],
'گ':[[92,161,509,480],[[505,178],[400,228],[330,265],[302,300],[330,335],[368,372],[378,408],[340,443],[250,463],[170,463],[112,438],[98,400],[115,355]]],
'ل':[[177,92,420,507],[[385,100],[394,200],[406,300],[414,380],[400,440],[350,478],[270,488],[205,462],[185,410],[192,360],[221,316]]],
'م':[[224,95,384,507],[[375,190],[368,150],[318,112],[278,125],[262,175],[300,185],[365,190]],[[330,192],[265,205],[235,245],[250,310],[268,400],[278,500]]],
'ن':[[188,199,419,475],[[375,207],[385,250],[407,310],[410,370],[385,420],[330,453],[260,460],[208,430],[196,370],[222,295]]],
'و':[[188,166,408,431],[[380,285],[345,288],[318,250],[330,192],[365,177],[393,220],[398,290],[370,342],[310,403],[260,421],[190,405]]],
'ه':[[235,209,362,395],[[292,216],[258,265],[246,330],[268,375],[318,378],[350,335],[342,275],[296,222]]],
'ی':[[130,142,463,453],[[455,190],[430,155],[375,175],[325,230],[313,280],[355,308],[420,318],[446,345],[420,385],[340,425],[240,440],[165,410],[138,340],[152,270],[188,220]]]};
const SAME={'پ':'ب','ت':'ب','ث':'ب','چ':'ج','ح':'ج','خ':'ج','ذ':'د','ز':'ر','ژ':'ر','ش':'س','ض':'ص','ظ':'ط','غ':'ع','ڭ':'ك'};
const T=$('#trace');
if(T&&D.trace){
  const cv=$('canvas',T),c=cv.getContext('2d'),N=600,msg=$('.tmsg',T),bar=$('.tl',T),nx=$('.tnext',T);cv.width=cv.height=N;
  let k=0,cur=D.trace[0],lines=[],line=null,run=0,shape=null;
  const off=()=>{const o=document.createElement('canvas');o.width=o.height=N;return o.getContext('2d',{willReadFrequently:true})};
  const col=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  function glyph(x,fat){x.direction='rtl';x.textAlign='center';x.textBaseline='alphabetic';let s=300;x.font=s+'px Amiri';let m=x.measureText(cur[0]);
    const w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent,W=cur[0].length>1?540:430;s=Math.min(W*s/w,430*s/h,520);x.font=s+'px Amiri';m=x.measureText(cur[0]);
    const X=N/2+(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,Y=N/2+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;
    if(fat){x.lineWidth=fat;x.lineJoin='round';x.strokeText(cur[0],X,Y)}x.fillText(cur[0],X,Y)}
  // split the drawn letter into its body and its dots
  function parts(){const g=off();g.fillStyle='#000';glyph(g);const px=g.getImageData(0,0,N,N).data,H=N/2,L=new Int16Array(H*H),P=[];
    for(let i=0;i<H*H;i++){if(L[i]||px[((i/H|0)*2*N+(i%H)*2)*4+3]<100)continue;const id=P.length+1,q=[i];L[i]=id;let n=0,x0=H,x1=0,y0=H,y1=0;
      while(q.length){const j=q.pop(),x=j%H,y=j/H|0;n++;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=x+a,v=y+b,t=v*H+u;if(u<0||v<0||u>=H||v>=H||L[t]||px[(v*2*N+u*2)*4+3]<100)continue;L[t]=id;q.push(t)}}
      if(n>12)P.push({n,b:[x0*2,y0*2,x1*2+2,y1*2+2]})}
    P.sort((a,b)=>b.n-a.n);return{body:P[0].b,dots:P.slice(1).map(p=>p.b).sort((a,b)=>b[2]-a[2])}}
  function strokes(){const p=cur[0].length===1&&PATH[SAME[cur[0]]||cur[0]];if(!p)return null;const[a,b,e,f]=p[0],[x0,y0,x1,y1]=shape.body,sx=(x1-x0)/(e-a),sy=(y1-y0)/(f-b);
    return{w:88*Math.max(.62,Math.min(1.1,(sx+sy)/2)),l:p.slice(1).map(s=>{const o=[];for(let i=0;i<s.length-1;i++){const p0=s[i-1]||s[i],p1=s[i],p2=s[i+1],p3=s[i+2]||p2;for(let t=0;t<1;t+=.1){const h=q=>.5*(2*p1[q]+(p2[q]-p0[q])*t+(2*p0[q]-5*p1[q]+4*p2[q]-p3[q])*t*t+(3*p1[q]-p0[q]-3*p2[q]+p3[q])*t*t*t);o.push([x0+(h(0)-a)*sx,y0+(h(1)-b)*sy])}}const z=s[s.length-1];o.push([x0+(z[0]-a)*sx,y0+(z[1]-b)*sy]);return o})}}
  const draw=(x,w,ls=lines)=>{x.lineCap=x.lineJoin='round';x.lineWidth=w;ls.forEach(l=>{x.beginPath();x.moveTo(l[0][0],l[0][1]);l.forEach(p=>x.lineTo(p[0]+.01,p[1]));x.stroke()})};
  function paint(){c.clearRect(0,0,N,N);c.save();c.globalAlpha=.28;c.fillStyle=col('--ink');glyph(c);c.restore();
    const s=strokes();if(s&&!lines.length){const p=s.l[0][0];c.fillStyle=col('--turq');c.beginPath();c.arc(p[0],p[1],15,0,7);c.fill()}
    c.strokeStyle=col('--fill');draw(c,24)}
  // show how the letter is written: the pen uncovers the letter in the order of writing, then come the dots
  function mask(f){const m=off(),s=strokes(),d=shape.dots.length*.12,body=Math.min(1,f/(1-d));let pen=null;m.strokeStyle=m.fillStyle='#000';
    if(s){let all=s.l.reduce((n,l)=>n+l.length,0),left=Math.round(all*body);const part=[];for(const l of s.l){if(left<=0)break;const q=l.slice(0,Math.max(1,left));part.push(q);pen=q[q.length-1];left-=l.length}draw(m,s.w,part);
      if(body>=1){m.fillRect(shape.body[0],shape.body[1],shape.body[2]-shape.body[0],shape.body[3]-shape.body[1]);pen=null}
      shape.dots.forEach((b,i)=>{const on=f>(1-d)+i*.12+.03;if(on)m.fillRect(b[0]-2,b[1]-2,b[2]-b[0]+4,b[3]-b[1]+4);else m.clearRect(b[0]-2,b[1]-2,b[2]-b[0]+4,b[3]-b[1]+4)})}
    else m.fillRect(N*(1-f),0,N,N);
    m.globalCompositeOperation='source-in';m.fillStyle=col('--fill');glyph(m);return{m,pen}}
  function frame(f){lines=[];c.clearRect(0,0,N,N);c.save();c.globalAlpha=.2;c.fillStyle=col('--ink');glyph(c);c.restore();const{m,pen}=mask(f);c.drawImage(m.canvas,0,0);if(pen){c.fillStyle=col('--turq');c.beginPath();c.arc(pen[0],pen[1],13,0,7);c.fill()}}
  function play(){const id=++run,t0=performance.now(),ms=still?1:(cur[0].length>1?2200:2600);msg.textContent='';const go=t=>{if(id!==run)return;const f=Math.min(1,(t-t0)/ms);frame(f);if(f<1)requestAnimationFrame(go);else setTimeout(()=>{if(id===run)paint()},900)};requestAnimationFrame(go)}
  const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*N/r.width,(e.clientY-r.top)*N/r.height]};
  cv.onpointerdown=e=>{e.preventDefault();run++;try{cv.setPointerCapture(e.pointerId)}catch(x){}line=[at(e)];lines.push(line);msg.textContent='';paint()};
  cv.onpointermove=e=>{if(!line)return;const g=e.getCoalescedEvents?e.getCoalescedEvents():[];(g.length?g:[e]).forEach(v=>line.push(at(v)));paint()};
  cv.onpointerup=cv.onpointercancel=()=>{line=null};
  function ticks(){const o=load(KH);let n=0;[...bar.children].forEach(b=>{const y=!!o[b.dataset.l];b.classList.toggle('got',y);if(y)n++});$('.tcount',T).textContent=n+' / '+D.trace.length+(D.trace[0][0].length>1?' kelime':' harf')+' çizildi'}
  function check(){if(!lines.length){msg.textContent='Önce soluk şeklin üstünden parmağınla veya fareyle geç.';return}
    const g=off();g.fillStyle='#000';glyph(g);const G=g.getImageData(0,0,N,N).data,u=off();u.strokeStyle='#000';draw(u,64);const U=u.getImageData(0,0,N,N).data,f=off();f.fillStyle=f.strokeStyle='#000';glyph(f,56);const F=f.getImageData(0,0,N,N).data;
    let all=0,hit=0;for(let i=3;i<G.length;i+=16)if(G[i]>128){all++;if(U[i]>128)hit++}
    let len=0,ok=0;lines.forEach(l=>l.forEach((p,i)=>{const q=l[i-1]||p,d=Math.hypot(p[0]-q[0],p[1]-q[1])||1;len+=d;const x=Math.round(p[0]),y=Math.round(p[1]);if(x>=0&&y>=0&&x<N&&y<N&&F[(y*N+x)*4+3]>60)ok+=d}));
    // every dot must be touched
    const miss=shape.dots.some(b=>!lines.some(l=>l.some(p=>p[0]>b[0]-22&&p[0]<b[2]+22&&p[1]>b[1]-22&&p[1]<b[3]+22)));
    const a=hit/all,b=ok/len,good=a>.85&&b>.8&&!miss;msg.dataset.ok=+good;
    if(good){const o=load(KH);o[cur[0]]=1;save(KH,o);ticks();const left=D.trace.filter(l=>!o[l[0]]).length;msg.textContent=left?'Güzel oldu.':'Hepsini çizdin, eline sağlık.';nx.classList.add('go')}
    else msg.textContent=b<=.8?'Çizgi dışarı taşmış. Temizleyip daha yavaş dene.':miss?'Noktayı unuttun, yerine dokun.':'Bir kısmı eksik kaldı, tamamla ve yeniden kontrol et.'}
  function show(i,anim){k=(i+D.trace.length)%D.trace.length;cur=D.trace[k];lines=[];run++;msg.textContent='';delete msg.dataset.ok;nx.classList.remove('go');shape=parts();
    $('.tname',T).textContent=cur[1];$('.tsound',T).textContent=cur[3]||'';$('.thow',T).textContent=cur[2]||'';
    const f=$('.tforms',T);f.innerHTML='';(cur[4]||[]).forEach((x,j)=>{const d=el('div');const a=el('span','ota',x);a.lang='ota';d.append(el('small','',['yalın','başta','ortada','sonda'][j]),a);f.appendChild(d)});
    const e=$('.tex',T);e.innerHTML='';if(cur[5]){const a=el('span','oi',cur[5]);a.lang='ota';e.append('Örnek: ',a,' ',el('b','',cur[6]))}
    [...bar.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===k));cv.setAttribute('aria-label',cur[1]+' için çizim alanı');anim?play():paint()}
  D.trace.forEach((l,i)=>{const b=btn('ota',l[0],()=>{show(i,true);speak(l[1])});b.dataset.l=l[0];b.lang='ota';b.setAttribute('aria-label',l[1]);bar.appendChild(b)});
  $('.tclear',T).onclick=()=>{run++;lines=[];msg.textContent='';paint()};$('.tcheck',T).onclick=check;$('.tplay',T).onclick=play;$('.tsay',T).onclick=()=>speak(cur[1]+(cur[6]?', '+cur[6]:''));
  nx.onclick=()=>{show(k+1,true);speak(cur[1])};
  document.fonts.load('300px Amiri',D.trace.map(l=>l[0]).join('')).then(()=>{show(0);ticks()});
  new MutationObserver(()=>{if(shape&&!line)paint()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-t']});
  window.traceTest={set:l=>{run++;lines=l},frame:f=>{run++;frame(f)},show,parts:()=>shape,
    cover:()=>{const s=strokes();if(!s)return 1;const m=off();m.strokeStyle='#000';draw(m,s.w,s.l);const M=m.getImageData(0,0,N,N).data,g=off();g.fillStyle='#000';glyph(g);const G=g.getImageData(0,0,N,N).data,b=shape.body;let a=0,h=0;for(let y=b[1];y<b[3];y+=2)for(let x=b[0];x<b[2];x+=2){const i=(y*N+x)*4+3;if(G[i]>128&&!shape.dots.some(d=>x>=d[0]&&x<=d[2]&&y>=d[1]&&y<=d[3])){a++;if(M[i]>128)h++}}return h/a},
    ideal:()=>{const s=strokes(),l=s?s.l.map(x=>x.slice()):[];shape.dots.forEach(b=>l.push([[(b[0]+b[2])/2-(b[2]-b[0])/4,(b[1]+b[3])/2],[(b[0]+b[2])/2+(b[2]-b[0])/4,(b[1]+b[3])/2]]));return l}};
}

/* ---- 2. matching ---- */
const M=$('#match');
if(M&&D.words){
  const A=$('.ma',M),B=$('.mb',M),say=$('.mmsg',M);let sel=null,left=0,tries=0;
  function deal(){sel=null;tries=0;say.textContent='';A.innerHTML=B.innerHTML='';const seen=new Set(),w=mix(D.words).filter(x=>!seen.has(x[1])&&seen.add(x[1])).slice(0,6);left=w.length;
    const mk=(x,t,ota)=>{const b=btn(ota?'ota':'',t,()=>tap(b));b.dataset.k=x[1];b.dataset.s=ota?'a':'b';if(ota)b.lang='ota';return b};mix(w).forEach(x=>A.appendChild(mk(x,x[0],1)));mix(w).forEach(x=>B.appendChild(mk(x,x[1],0)))}
  function tap(b){if(sel===b){b.classList.remove('sel');sel=null;return}if(!sel||sel.dataset.s===b.dataset.s){if(sel)sel.classList.remove('sel');sel=b;b.classList.add('sel');return}
    tries++;const s=sel;sel=null;s.classList.remove('sel');if(s.dataset.k===b.dataset.k){[s,b].forEach(x=>{x.classList.add('ok');x.disabled=true});speak(b.dataset.k);if(!--left)say.textContent=tries===6?'Hepsi ilk seferde, tebrikler.':'Bitti, '+tries+' denemede.'}
    else{[s,b].forEach(x=>x.classList.add('no'));setTimeout(()=>[s,b].forEach(x=>x.classList.remove('no')),500)}}
  $('.mnew',M).onclick=deal;deal();
}

/* ---- 3. quiz, both directions; a mistake comes back at the end ---- */
const FAM=['بپتثنی','جچحخ','دذرزژو','سشصض','طظعغ','فقو','كگڭل','امهل'];
const Q=$('#quiz');
if(Q){
  let pool=D.words;
  if(D.all){const o=load(KD),y=load(KY),ids=Object.keys(D.all),d=ids.filter(i=>o[i]);pool=(d.length?d:ids.slice(0,2)).flatMap(i=>D.all[i]);const bad=ids.flatMap(i=>D.all[i]).filter(w=>y[w[0]]);D.first=[...new Map(bad.map(w=>[w[0],w])).values()];pool=[...new Map([...pool,...bad].map(w=>[w[0],w])).values()]}
  const say=$('.qmsg',Q),word=$('.qw',Q),opt=$('.qo',Q),num=$('.qn',Q),next=$('.qnext',Q),bar=$('.qbar i',Q),LEN=D.n||8;let list,i,good,row,total,again;
  function start(){again=false;list=[...mix(D.first||[]).slice(0,5)];list=[...list,...mix(pool.filter(w=>!list.includes(w)))].slice(0,LEN).map((w,j)=>({w,rev:j%3===2}));total=list.length;i=good=row=0;ask()}
  const near=w=>{const f=w[0].length===1&&FAM.find(x=>x.includes(w[0]));const o=mix(pool.filter(x=>x[1]!==w[1]&&x[0]!==w[0]));return f?[...o.filter(x=>f.includes(x[0])),...o.filter(x=>!f.includes(x[0]))]:o};
  function ask(){const{w,rev}=list[i];num.textContent=(i+1)+' / '+list.length+(row>2?', üst üste '+row+' doğru':'');bar.style.width=100*i/list.length+'%';word.textContent=rev?w[1]:w[0];word.className='qw'+(rev?' lat':'');word.lang=rev?'tr':'ota';say.textContent='';next.hidden=true;opt.innerHTML='';
    const o=mix([w,...near(w).filter((x,k,a)=>a.findIndex(y=>y[1]===x[1])===k).slice(0,3)]);
    o.forEach(x=>{const b=btn(rev?'ota':'',rev?x[0]:x[1],()=>{const ok=x[0]===w[0]||x[1]===w[1],y=load(KY);if(ok){row++;if(!list[i].re)good++;if(y[w[0]]&&!--y[w[0]])delete y[w[0]]}else{row=0;y[w[0]]=2;if(!list[i].re)list.push({w,rev,re:1})}save(KY,y);
      [...opt.children].forEach(z=>{z.disabled=true;if(z.dataset.k===w[0])z.classList.add('ok')});if(!ok)b.classList.add('no');speak(w[1]);say.textContent=(ok?'Doğru: ':'Doğrusu: ')+w[0]+' '+w[1]+(w[2]?', '+w[2]:'')+'.';next.hidden=false;next.textContent=i+1<list.length?'Sonraki':'Bitir';next.focus({preventScroll:true})});b.dataset.k=x[0];if(rev)b.lang='ota';opt.appendChild(b)})}
  next.onclick=()=>{if(again){start();return}if(++i<list.length){ask();return}opt.innerHTML='';word.textContent='';num.textContent='';bar.style.width='100%';const pass=good/total>=.7;
    say.textContent=total+' sorudan '+good+' tanesini ilk seferde bildin. '+(D.all?'Yarın yine uğra, takıldıkların önce sorulur.':pass?'Bu dersi tamamladın.':'Yukarıya bir kez daha bak, sonra tekrar dene.');if(pass)finish(D.id);next.textContent='Tekrar oyna';again=true;next.hidden=false};
  start();
}

/* ---- 4. spelling ---- */
const S=$('#spell');
if(S&&D.words){
  const ALL='ابپتجچحخدرزسشصطعغفقكگڭلمنوهی',ask=$('.sw',S),box=$('.sb',S),keys=$('.sk',S),say=$('.smsg',S),W=D.words.filter(w=>!/[\s\u200c]/.test(w[0])&&w[0].length>1&&w[0].length<8);let list=mix(W),i=0,cur='',won=0;
  const strip=s=>s.replace(/[گڭ]/g,'ك');
  function go(){const w=list[i%list.length];cur='';box.textContent='';say.textContent=won?won+' kelime yazdın.':'';ask.textContent=w[1]+(w[2]?' ('+w[2]+')':'');keys.innerHTML='';
    const L=[...new Set(w[0])],more=mix([...ALL].filter(x=>!L.includes(x))).slice(0,Math.max(3,8-L.length));
    mix([...L,...more]).forEach(k=>{const b=btn('ota',k,()=>{if(cur.length<10){cur+=k;box.textContent=cur;say.textContent='';if(cur===w[0])win(w[0])}});b.lang='ota';b.setAttribute('aria-label',NAMES[k]||k);keys.appendChild(b)})}
  function win(w,alt){won++;say.textContent=alt?'Doğru. Bu derste '+w+' diye yazıyoruz, eski metinlerde ikisi de görülür.':'Doğru yazdın.';speak(list[i%list.length][1])}
  $('.sdel',S).onclick=()=>{cur=[...cur].slice(0,-1).join('');box.textContent=cur;say.textContent=''};
  $('.scheck',S).onclick=()=>{const w=list[i%list.length][0];if(!cur)say.textContent='İlk harften başlayarak bas.';else if(cur===w)say.textContent='Doğru yazdın.';else if(strip(cur)===strip(w))win(w,1);else say.textContent=w.startsWith(cur)?'Buraya kadar doğru, devam et.':'Olmadı. Sil tuşuyla geri dön, bir daha dene.'};
  $('.sshow',S).onclick=()=>{const w=list[i%list.length][0];cur=w;box.textContent=w;say.textContent='';say.appendChild(chips(w))};
  $('.snext',S).onclick=()=>{i++;go()};go();
}

/* ---- 5. names ---- */
const I=$('#isim');
if(I&&D.names){
  const q=$('input',I),out=$('.iw',I),msg=$('.imsg',I),ch=$('.ich',I),acts=$('.iacts',I),pl=s=>s.toLocaleLowerCase('tr').replace(/[âîû]/g,m=>({'â':'a','î':'i','û':'u'})[m]).replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim(),MAP=new Map(D.names.map(n=>[pl(n[1]),n]));let now=null;
  function put(n){now=n;out.textContent=n[0];ch.innerHTML='';ch.appendChild(chips(n[0]));msg.textContent=n[1]+(n[2]?': '+n[2]:'');acts.hidden=false}
  const find=()=>{const v=pl(q.value);if(!v)return;const n=MAP.get(v)||MAP.get(v.replace(/d$/,'t'));if(n)put(n);else{now=null;out.textContent='';ch.innerHTML='';acts.hidden=true;msg.textContent='Bu ad listemizde yok. Yanlış yazmaktansa eklemedik. Bize yazarsan bakıp ekleriz.'}};
  $('form',I).onsubmit=e=>{e.preventDefault();find()};q.oninput=()=>{if(MAP.has(pl(q.value)))find()};
  document.querySelectorAll('.itab button').forEach(b=>b.onclick=()=>{q.value=b.dataset.s;find();I.scrollIntoView({behavior:still?'auto':'smooth'})});
  async function image(){await document.fonts.load('300px Amiri',now[0]);const cv=document.createElement('canvas');cv.width=cv.height=1080;const c=cv.getContext('2d');const g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#14265c');g.addColorStop(1,'#0b211d');c.fillStyle=g;c.fillRect(0,0,1080,1080);c.strokeStyle='#e2b557';c.lineWidth=5;c.strokeRect(50,50,980,980);c.textAlign='center';c.direction='rtl';c.fillStyle='#f1efe4';let s=400;c.font=s+'px Amiri';s=Math.min(s,s*820/c.measureText(now[0]).width);c.font=s+'px Amiri';c.fillText(now[0],540,600);c.direction='ltr';c.fillStyle='#ecc777';c.font='600 64px Readex, sans-serif';c.fillText(now[1],540,850);c.fillStyle='#a9bdb4';c.font='30px Readex, sans-serif';c.fillText('ezanclock.com/osmanlica',540,960);return new Promise(r=>cv.toBlob(r,'image/png'))}
  const fn=()=>pl(now[1]).replace(/[^a-z]/g,'')+'-osmanlica.png';
  $('.isave',I).onclick=async()=>{const a=el('a');a.href=URL.createObjectURL(await image());a.download=fn();document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)};
  const sh=$('.ishare',I);if(navigator.canShare&&navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]}))sh.hidden=false;sh.onclick=async()=>{try{await navigator.share({files:[new File([await image()],fn(),{type:'image/png'})]})}catch(e){}};
  put(MAP.get('halil')||D.names[0]);
}
})();
