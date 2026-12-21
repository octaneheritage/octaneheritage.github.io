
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
 var chips=document.querySelectorAll('.chip'), cards=document.querySelectorAll('.card'), search=document.getElementById('search'), empty=document.getElementById('empty');
 if(cards.length){
  var filter='All cars';
  function apply(){ var q=(search&&search.value||'').toLowerCase(), shown=0;
   cards.forEach(function(c){ var ok=(filter==='All cars'||c.dataset.strand===filter)&&(!q||c.dataset.search.indexOf(q)>-1); c.hidden=!ok; if(ok)shown++; });
   if(empty) empty.hidden=shown>0; }
  chips.forEach(function(ch){ ch.onclick=function(){ chips.forEach(function(x){x.classList.remove('active');}); ch.classList.add('active'); filter=ch.dataset.filter; apply(); }; });
  if(search) search.addEventListener('input',apply);
 }
})();
