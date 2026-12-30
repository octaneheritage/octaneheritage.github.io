// Google Analytics 4 — loaded only after the visitor accepts cookies.
// Nothing is fetched from Google and no analytics cookies are set before consent.
var OH_GA_ID='G-P3BMHX7YC3', ohGaLoaded=false;
window.ohAnalytics=window.ohAnalytics||[];
function ohConsent(){try{return localStorage.getItem('oh-cookie-consent')==='accepted';}catch(e){return false;}}
function ohLoadGA(){
 if(ohGaLoaded||!ohConsent())return;
 ohGaLoaded=true;
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments);};
 gtag('js',new Date());
 gtag('config',OH_GA_ID);
 var s=document.createElement('script');
 s.async=true;
 s.src='https://www.googletagmanager.com/gtag/js?id='+OH_GA_ID;
 document.head.appendChild(s);
}
function ohTrack(name,data){
 if(!ohConsent())return;
 ohLoadGA();
 var params=data||{};
 params.transport_type='beacon';
 window.ohAnalytics.push({event:name,data:params,ts:Date.now()});
 if(window.gtag)gtag('event',name,params);
}
// Partner (affiliate) link clicks; links carry data-partner/data-car/data-product.
document.addEventListener('click',function(e){var s=e.target.closest('a[data-event]');if(s)ohTrack(s.dataset.event,{page_path:location.pathname});var a=e.target.closest('a[data-partner]');if(a)ohTrack('partner_click',{partner:a.dataset.partner,car:a.dataset.car||'',product:a.dataset.product||'',link_url:a.href,page_path:location.pathname});});
// Engagement: time on page + max scroll depth, sent on pagehide.
var ohStart=Date.now(),ohMaxScroll=0;
addEventListener('scroll',function(){var h=document.documentElement;ohMaxScroll=Math.max(ohMaxScroll,Math.round(100*(h.scrollTop+h.clientHeight)/h.scrollHeight));},{passive:true});
addEventListener('pagehide',function(){ohTrack('engagement',{path:location.pathname,seconds:Math.round((Date.now()-ohStart)/1000),scroll_pct:ohMaxScroll,referrer:document.referrer});});

(function(){
 var KEY='oh-cookie-consent';
 try{
  var stored=localStorage.getItem(KEY);
  if(stored==='accepted'){ ohLoadGA(); }
  else if(!stored){
   var b=document.createElement('div'); b.className='cookie'; b.setAttribute('role','dialog'); b.setAttribute('aria-label','Cookie consent');
   b.innerHTML='<p>We use cookies only with your consent — for analytics and, in future, advertising and affiliate measurement. See our <a href="/privacy/">privacy policy</a>.</p><button class="btn btn-gold" id="ck-yes" type="button">Accept</button><button class="btn btn-ghost" id="ck-no" type="button">Decline</button>';
   document.body.appendChild(b);
   function choose(v){ try{localStorage.setItem(KEY,v);}catch(e){} b.remove(); if(v==='accepted')ohLoadGA(); }
   document.getElementById('ck-yes').onclick=function(){choose('accepted');};
   document.getElementById('ck-no').onclick=function(){choose('declined');};
  }
 }catch(e){}
 var chips=document.querySelectorAll('.chip'), cards=document.querySelectorAll('#grid .card'), search=document.getElementById('search'), empty=document.getElementById('empty');
 if(cards.length){
  var filter='All cars';
  function apply(){ var q=(search&&search.value||'').toLowerCase(), shown=0;
   cards.forEach(function(c){ var ok=(filter==='All cars'||c.dataset.strand===filter)&&(!q||c.dataset.search.indexOf(q)>-1); c.hidden=!ok; if(ok)shown++; });
   if(empty) empty.hidden=shown>0; }
  chips.forEach(function(ch){ ch.onclick=function(){ chips.forEach(function(x){x.classList.remove('active');}); ch.classList.add('active'); filter=ch.dataset.filter; apply(); }; });
  if(search) search.addEventListener('input',apply);
 }
})();

// Surprise Me
var surprise=document.getElementById('surprise');
if(surprise) surprise.onclick=function(){var cars=['audi-rs2-avant', 'audi-sport-quattro-s1-e2', 'bmw-m1', 'ford-escort-rs-cosworth', 'ford-sierra-rs500-cosworth', 'south-african-bmws', 'gmc-syclone', 'honda-nsx', 'lada-niva', 'lancia-thema-832', 'lotus-carlton', 'mercedes-benz-190-e-evolution-ii', 'mercedes-benz-500e', 'mercedes-benz-g-class', 'nissan-skyline-gt-r-r32', 'renault-espace-f1', 'volkswagen-golf-evolution', 'volvo-850-t-5r'];location.href='/cars/'+cars[Math.floor(Math.random()*cars.length)]+'/';};

// Watch the film: reusable lite YouTube embeds.
// Any .lite-embed[data-youtube-id] loads a youtube-nocookie player only on click.
document.querySelectorAll('.lite-embed[data-youtube-id]').forEach(function(el){
  el.addEventListener('click',function(){
    if(el.dataset.loaded) return;
    el.dataset.loaded='1';
    var id=encodeURIComponent(el.dataset.youtubeId);
    var iframe=document.createElement('iframe');
    iframe.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';
    iframe.title=el.dataset.title||'Octane Heritage film';
    iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen=true;
    iframe.referrerPolicy='strict-origin-when-cross-origin';
    el.innerHTML='';
    el.appendChild(iframe);
    ohTrack('video_play',{video_id:el.dataset.youtubeId,path:location.pathname});
  },{once:true});
});

// Garage filters (manufacturer/country/decade/category) + 959 vs F40 vote (device-local, no invented totals)
(function(){
 var cards=document.querySelectorAll('#grid .card');
 var sels={make:document.getElementById('f-make'),country:document.getElementById('f-country'),decade:document.getElementById('f-decade'),category:document.getElementById('f-category')};
 if(cards.length&&sels.make){
  function applyFilters(){var shown=0;cards.forEach(function(c){var ok=true;for(var k in sels){var v=sels[k]&&sels[k].value;if(v&&c.dataset[k]!==v)ok=false;}if(c.hidden===false||ok){/* strand/search handled separately; only hide on mismatch */}c.dataset.filterOk=ok?'1':'0';if(!ok)c.hidden=true;else if(c.dataset.strandOk!=='0')c.hidden=false;if(!c.hidden)shown++;});var e=document.getElementById('empty');if(e)e.hidden=shown>0;}
  Object.values(sels).forEach(function(s){if(s)s.addEventListener('change',applyFilters);});
 }
 var voteBtns=document.querySelectorAll('[data-vote]'),res=document.getElementById('poll-result');
 if(voteBtns.length&&res){
  function show(v){res.textContent=v?('Your vote: '+v+'. Totals are counted from real votes only — no invented percentages here.'):'Pick your winner.';}
  try{show(localStorage.getItem('oh-poll-959-f40'));}catch(e){show(null);}
  voteBtns.forEach(function(b){b.onclick=function(){try{localStorage.setItem('oh-poll-959-f40',b.dataset.vote);}catch(e){}show(b.dataset.vote);if(window.ohTrack)ohTrack('poll_vote',{poll:'porsche-959-vs-ferrari-f40',choice:b.dataset.vote});};});
 }
})();

// Auto story counter from sitemap (updates itself after each publish) + Surprise from live grid
(function(){
 var els=document.querySelectorAll('[data-story-count]');
 if(els.length&&window.fetch){fetch('/sitemap.xml').then(function(r){return r.text();}).then(function(t){var n=(t.match(/\/cars\/[a-z0-9-]+\//g)||[]).length;if(n>0)els.forEach(function(e){e.textContent=n;});}).catch(function(){});}
 var s=document.getElementById('surprise');
 if(s){var links=[].map.call(document.querySelectorAll('#grid .card h3 a'),function(a){return a.getAttribute('href');}).filter(Boolean);
  if(links.length)s.onclick=function(){location.href=links[Math.floor(Math.random()*links.length)];};}
})();

// Footer cookie-settings: clear stored choice and reload so the banner returns.
document.addEventListener('click',function(e){if(e.target.closest('[data-cookie-settings]')){try{localStorage.removeItem('oh-cookie-consent');}catch(err){}location.reload();}});

// 2026-12-29 share buttons + shop/poll CTA on car stories
(function(){
 if(!/^\/cars\//.test(location.pathname))return;
 var url=encodeURIComponent(location.href),title=encodeURIComponent(document.title);
 var box=document.createElement('section');box.className='article-cta';
 box.innerHTML='<h2>Enjoyed this story?</h2><p>Share it with a fellow petrolhead, vote in our 959 vs F40 poll, or visit the official Octane Heritage shop.</p><div class="share-row"><a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u='+url+'">Share on Facebook</a><a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?url='+url+'&text='+title+'">Share on X</a><a target="_blank" rel="noopener" href="https://wa.me/?text='+title+'%20'+url+'">WhatsApp</a><a href="/#poll">959 vs F40 vote</a><a href="https://octane-heritage-shop.fourthwall.com" target="_blank" rel="noopener">Visit the shop</a></div>';
 var footer=document.querySelector('footer'); if(footer)footer.parentNode.insertBefore(box,footer); else document.body.appendChild(box);
})();
