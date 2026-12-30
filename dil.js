// Türkçe tarayıcıda Türkçe, diğerlerinde İngilizce açılır; seçim yalnızca adreste taşınır (?dil=tr), hiçbir şey saklanmaz.
(function(){
  var h=document.documentElement,p=new URLSearchParams(location.search).get('dil');
  function sec(d){
    h.lang=d;
    document.querySelectorAll('[data-tr]').forEach(function(i){i.src='img/'+i.dataset.tr+'-'+d+'.webp'});
    document.querySelectorAll('a[data-ic]').forEach(function(a){a.href=a.dataset.ic+'?dil='+d});
    document.querySelector('.dil').textContent=d==='tr'?'English':'Türkçe';
  }
  sec(p==='tr'||p==='en'?p:/^tr/i.test(navigator.language)?'tr':'en');
  document.querySelector('.dil').onclick=function(){sec(h.lang==='tr'?'en':'tr')};
})();
