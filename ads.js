// Google Auto ads: banners, anchor ads and full-screen ads between pages (vignettes).
// Set to true only after AdSense has approved the site and the European consent message is published in AdSense.
(function(){
  var ON=false;
  if(!ON || window.BRAND) return;   // no ads on the pages that sell the timetable with a logo
  var s=document.createElement('script'); s.async=true; s.crossOrigin='anonymous';
  s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1924459116813725';
  document.head.appendChild(s);
})();
