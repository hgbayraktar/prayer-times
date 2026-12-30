// Google Auto ads: banners, anchor ads and full-screen ads between pages (vignettes).
// Set to true only after AdSense has approved the site and the European consent message is published in AdSense.
(function(){
  var ON=false;
  // Pages with games, lessons and stories: no automatic ads there, because tapping near an ad gives accidental clicks.
  // They get one fixed ad far below the game. Put the ad unit number from AdSense here when the account is approved.
  var UNIT='';
  var box=document.querySelector('.rek'), quiet=/^\/osmanlica\/(ders|oyunlar|hikayeler|alfabe|adini-yaz)\//.test(location.pathname);
  if(quiet && !(box && UNIT)) return;
  if(quiet && ON){ box.className='rek on'; box.innerHTML='<ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-1924459116813725" data-ad-slot="'+UNIT+'" data-ad-format="auto" data-full-width-responsive="true"></ins>'; (window.adsbygoogle=window.adsbygoogle||[]).push({}); }
  if(!ON || window.BRAND) return;   // no ads on the pages that sell the timetable with a logo
  var s=document.createElement('script'); s.async=true; s.crossOrigin='anonymous';
  s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1924459116813725';
  document.head.appendChild(s);
})();
