
(function(){
 var KEY='oh-cookie-consent';
 try{ if(!localStorage.getItem(KEY)){
  var b=document.createElement('div'); b.className='cookie'; b.setAttribute('role','dialog'); b.setAttribute('aria-label','Cookie consent');
  b.innerHTML='<p>We use cookies only with your consent — for analytics and, in future, advertising and affiliate measurement. See our <a href="/privacy/">privacy policy</a>.</p><button class="btn btn-gold" id="ck-yes" type="button">Accept</button><button class="btn btn-ghost" id="ck-no" type="button">Decline</button>';
  document.body.appendChild(b);
  function choose(v){ try{localStorage.setItem(KEY,v);}catch(e){} b.remove(); }
  document.getElementById('ck-yes').onclick=function(){choose('accepted');};
  document.getElementById('ck-no').onclick=function(){choose('declined');};
 }}catch(e){}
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
if(surprise) surprise.onclick=function(){var cars=['audi-rs2-avant', 'audi-sport-quattro-s1-e2', 'bmw-m1', 'ford-escort-rs-cosworth', 'ford-sierra-rs500-cosworth', 'gmc-syclone', 'honda-nsx', 'lada-niva', 'lancia-thema-832', 'lotus-carlton', 'mercedes-benz-190-e-evolution-ii', 'mercedes-benz-500e', 'mercedes-benz-g-class', 'nissan-skyline-gt-r-r32', 'renault-espace-f1', 'volkswagen-golf-evolution', 'volvo-850-t-5r'];location.href='/cars/'+cars[Math.floor(Math.random()*cars.length)]+'/';};
// Analytics placeholder (privacy-friendly): no GA/tracker loaded until account + consent setup.
// Events queue locally; partner links use data-partner/data-car/data-product attributes.
window.ohAnalytics=window.ohAnalytics||[];
function ohTrack(name,data){try{if(localStorage.getItem('oh-cookie-consent')==='accepted')window.ohAnalytics.push({event:name,data:data||{},ts:Date.now()});}catch(e){}}
document.addEventListener('click',function(e){var a=e.target.closest('a[data-partner]');if(a)ohTrack('partner_click',{partner:a.dataset.partner,car:a.dataset.car||'',product:a.dataset.product||'',href:a.href});});
var ohStart=Date.now(),ohMaxScroll=0;
addEventListener('scroll',function(){var h=document.documentElement;ohMaxScroll=Math.max(ohMaxScroll,Math.round(100*(h.scrollTop+h.clientHeight)/h.scrollHeight));},{passive:true});
addEventListener('pagehide',function(){ohTrack('engagement',{path:location.pathname,seconds:Math.round((Date.now()-ohStart)/1000),scroll_pct:ohMaxScroll,referrer:document.referrer});});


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
    if(window.ohTrack) ohTrack('video_play',{video_id:el.dataset.youtubeId,path:location.pathname});
  },{once:true});
});
