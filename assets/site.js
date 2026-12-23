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
document.addEventListener('click',function(e){var a=e.target.closest('a[data-partner]');if(a)ohTrack('partner_click',{partner:a.dataset.partner,car:a.dataset.car||'',product:a.dataset.product||'',link_url:a.href,page_path:location.pathname});});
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
