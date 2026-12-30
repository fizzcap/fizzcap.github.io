// Dil tarayıcıdan seçilir, menüden değiştirilir; seçim yalnızca adreste taşınır (?dil=de), hiçbir şey saklanmaz.
(function(){
  var h=document.documentElement,s=document.querySelector('select.dil'),diller=[].map.call(s.options,function(o){return o.value}),istek='en';
  function koy(d,m){
    if(d!==istek)return;
    h.lang=d==='zh'?'zh-Hant':d;h.dir=d==='ar'?'rtl':'ltr';h.dataset.dil=d;s.value=d;
    document.querySelectorAll('[data-m]').forEach(function(e){if(m[e.dataset.m])e.innerHTML=m[e.dataset.m]});
    document.querySelectorAll('[data-tr]').forEach(function(i){i.src='img/'+i.dataset.tr+'-'+d+'.webp'});
    document.querySelectorAll('a[data-ic]').forEach(function(a){a.href=a.dataset.ic+'?dil='+d});
  }
  window.SITE_METIN=koy;
  function sec(d){istek=d;var b=document.createElement('script');b.src='metin/'+d+'.js';document.body.appendChild(b)}
  var p=new URLSearchParams(location.search).get('dil'),l=[p].concat(navigator.languages||[navigator.language]),d='en';
  for(var i=0;i<l.length;i++){var k=(l[i]||'').toLowerCase().split('-')[0];if(k==='in')k='id';if(diller.indexOf(k)>=0){d=k;break}}
  sec(d);
  s.onchange=function(){sec(s.value);try{history.replaceState(null,'','?dil='+s.value)}catch(e){}};
})();
