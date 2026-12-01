(function(){
var SITE='https://ali-ali-morsy.github.io/website/';
var BASE='https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/';
var SURAHS=[['سورة الإخلاص','112'],['سورة الفلق','113'],['سورة الناس','114'],['سورة يس','036'],['سورة الرحمن','055'],['سورة الملك','067'],['سورة الكهف','018']];
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
var total=document.querySelector('.mas-total');
if(total){
  var w=el('div');w.style.cssText='text-align:center;margin:26px 0 6px';
  var a=el('a','', 'شارك الصدقة على واتساب');
  a.href='https://wa.me/?text='+encodeURIComponent('صدقة جارية لروح المرحوم علي علي مرسي الغباري. ادعُ له وشارك: '+SITE);
  a.target='_blank';a.rel='noopener';
  a.style.cssText='display:inline-block;background:#1f7a5c;color:#fff;text-decoration:none;font-size:17px;padding:13px 26px;border-radius:999px;box-shadow:0 4px 14px rgba(31,122,92,.28)';
  w.appendChild(a);total.parentNode.insertBefore(w,total.nextSibling);
}
var duas=document.getElementById('duas');
if(duas&&duas.parentNode){
  var s=el('section','mas-group');
  s.appendChild(el('p','mas-group-label','استمع واقرأ'));
  s.appendChild(el('h2','mas-group-title','سور مختارة'));
  SURAHS.forEach(function(x,i){
    var c=el('div','mas-audio-card');if(i)c.style.marginTop='14px';
    c.appendChild(el('p','mas-ayah mas-amiri',x[0]));
    var au=document.createElement('audio');au.className='mas-audio';au.controls=true;au.preload='none';au.src=(x[1]==='036'?'https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/36.mp3':BASE+x[1]+'.mp3');
    c.appendChild(au);
    c.appendChild(el('p','mas-caption','بصوت الشيخ مشاري راشد العفاسي'));
    s.appendChild(c);
  });
  duas.parentNode.parentNode.insertBefore(s,duas.parentNode);
  var all=s.querySelectorAll('audio');
  all.forEach(function(p){p.addEventListener('play',function(){all.forEach(function(q){if(q!==p)q.pause()});document.querySelectorAll('audio').forEach(function(q){if(q!==p)q.pause()})})});
}
})();
