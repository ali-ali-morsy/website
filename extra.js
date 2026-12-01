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
  w.appendChild(a);
  total.parentNode.insertBefore(w,total.nextSibling);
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
var SB='https://uztzzafwjechbxyteqbw.supabase.co',KEY2='sb_publishable_hvO1orxSg3WzMvurEGXmSg_wv7wHQ0j';
function api(path,opt){opt=opt||{};opt.headers={'apikey':KEY2,'Authorization':'Bearer '+KEY2,'Content-Type':'application/json'};return fetch(SB+path,opt).then(function(r){if(!r.ok)throw new Error(r.status);return r.text().then(function(t){return t?JSON.parse(t):null})})}
function fmt(n){return Number(n).toLocaleString('en-US')}

if(total){
  var g=el('div','mas-total');g.setAttribute('role','status');g.style.marginTop='14px';
  var gl=el('span','mas-total-label','مجموع كل من دعا له');gl.appendChild(el('span','mas-total-sub','دعاء وتسبيح من الزوار جميعًا'));
  var gn=el('span','mas-total-num','...');
  g.appendChild(gl);g.appendChild(gn);
  total.parentNode.insertBefore(g,total.nextSibling);
  var server=null,pending=0,sending=0;
  function show(){if(server!==null)gn.textContent=fmt(server+pending+sending)}
  function pull(){api('/rest/v1/counter?select=total&id=eq.1').then(function(d){if(d&&d[0]){server=Number(d[0].total);show()}}).catch(function(){})}
  function flush(keep){if(!pending||sending)return;var n=Math.min(pending,300);pending-=n;sending=n;
    api('/rest/v1/rpc/add_count',{method:'POST',body:JSON.stringify({n:n}),keepalive:!!keep}).then(function(t){if(typeof t==='number')server=t;else if(server!==null)server+=n;sending=0;show()}).catch(function(){pending+=n;sending=0;show()})}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.mas-circle');if(b){pending++;show()}},true);
  setInterval(function(){flush(false)},5000);
  setInterval(pull,30000);
  document.addEventListener('visibilitychange',function(){if(document.hidden)flush(true)});
  window.addEventListener('pagehide',function(){flush(true)});
  pull();
}
var tas=document.getElementById('tasbeeh');
if(tas&&tas.parentNode&&tas.parentNode.parentNode){
  var sec=el('section','mas-group');
  sec.appendChild(el('p','mas-group-label','شارك بدعوة'));
  sec.appendChild(el('h2','mas-group-title','اترك دعوة له'));
  var card2=el('div','mas-audio-card');
  var ta=document.createElement('textarea');ta.maxLength=200;ta.rows=3;ta.placeholder='اكتب دعاءك لروحه هنا...';ta.setAttribute('aria-label','دعاء');
  ta.style.cssText='width:100%;box-sizing:border-box;font:inherit;font-size:17px;padding:12px;border:1px solid #cfd8d3;border-radius:12px;resize:vertical;direction:rtl';
  var hp=document.createElement('input');hp.type='text';hp.name='website';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.style.cssText='position:absolute;width:0;height:0;border:0;padding:0;opacity:0;pointer-events:none';
  var cnt=el('p','mas-caption','200');cnt.style.textAlign='left';
  var btn=el('button','', 'أرسل الدعوة');btn.type='button';
  btn.style.cssText='display:block;margin:10px auto 0;background:#1f7a5c;color:#fff;border:0;font:inherit;font-size:17px;padding:12px 30px;border-radius:999px;cursor:pointer';
  var msg=el('p','mas-caption','');msg.style.textAlign='center';
  card2.appendChild(ta);card2.appendChild(hp);card2.appendChild(cnt);card2.appendChild(btn);card2.appendChild(msg);
  sec.appendChild(card2);
  var list=el('div');list.style.marginTop='16px';sec.appendChild(list);
  tas.parentNode.parentNode.insertBefore(sec,tas.parentNode.nextSibling);
  ta.addEventListener('input',function(){cnt.textContent=String(200-ta.value.length)});
  function loadDuas(){api('/rest/v1/duas?select=id,body&approved=eq.true&order=id.desc&limit=30').then(function(d){
    list.textContent='';
    (d||[]).forEach(function(x){var c=el('div','mas-audio-card');c.style.marginTop='10px';var p=el('p','mas-ayah mas-amiri',x.body);p.style.fontSize='18px';c.appendChild(p);list.appendChild(c)});
  }).catch(function(){})}
  var LK='mas-dua-last';
  btn.addEventListener('click',function(){
    var v=ta.value.trim();
    if(v.length<2){msg.textContent='اكتب دعاءً أولًا';return}
    var last=Number(localStorage.getItem(LK)||0),wait=60000-(Date.now()-last);
    if(wait>0){msg.textContent='انتظر قليلًا ثم أعد المحاولة';return}
    btn.disabled=true;msg.textContent='جارٍ الإرسال...';
    api('/rest/v1/rpc/add_dua',{method:'POST',body:JSON.stringify({body:v,hp:hp.value})}).then(function(){
      try{localStorage.setItem(LK,String(Date.now()))}catch(e){}
      ta.value='';cnt.textContent='200';msg.textContent='تقبّل الله دعاءك. ستظهر دعوتك هنا بعد المراجعة';loadDuas();
    }).catch(function(){msg.textContent='تعذر الإرسال. تأكد أن الدعاء بدون روابط أو ألفاظ غير لائقة، وحاول لاحقًا'}).then(function(){btn.disabled=false});
  });
  loadDuas();setInterval(loadDuas,60000);
}
var gst=document.createElement('style');
gst.textContent='@keyframes masGlow{0%{box-shadow:0 0 0 0 rgba(110,230,180,.95),0 6px 18px rgba(14,75,67,.35);filter:brightness(1.3)}60%{box-shadow:0 0 40px 26px rgba(110,230,180,.4),0 6px 18px rgba(14,75,67,.35);filter:brightness(1.15)}100%{box-shadow:0 0 0 0 rgba(110,230,180,0),0 6px 18px rgba(14,75,67,.35);filter:none}}.mas-circle.mas-glow{animation:masGlow .9s ease-out}.mas-circle:active{box-shadow:0 0 32px 14px rgba(110,230,180,.6),0 2px 8px rgba(14,75,67,.3);filter:brightness(1.2)}.mas-dua-icon{color:#09382f !important}@keyframes masShareGlow{0%,100%{box-shadow:0 0 12px 2px rgba(46,204,140,.5),0 4px 14px rgba(31,122,92,.28)}50%{box-shadow:0 0 26px 6px rgba(46,204,140,.85),0 4px 14px rgba(31,122,92,.28)}}a[href^="https://wa.me/"]{animation:masShareGlow 2.6s ease-in-out infinite}';
document.head.appendChild(gst);
function masGlowFire(b){b.classList.remove('mas-glow');void b.offsetWidth;b.classList.add('mas-glow');setTimeout(function(){b.classList.remove('mas-glow')},950)}
document.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('.mas-circle');if(b)masGlowFire(b)},true);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.mas-circle');if(b)masGlowFire(b)},true);
(function(){
var QPAGES=[{"name":"سورة إبراهيم","ayat":[[41,"رَبَّنَا ٱغْفِرْ لِى وَلِوَٰلِدَىَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ ٱلْحِسَابُ"]]},{"name":"سورة الإسراء","ayat":[[24,"وَٱخْفِضْ لَهُمَا جَنَاحَ ٱلذُّلِّ مِنَ ٱلرَّحْمَةِ وَقُل رَّبِّ ٱرْحَمْهُمَا كَمَا رَبَّيَانِى صَغِيرًا"]]},{"name":"سورة نوح","ayat":[[28,"رَّبِّ ٱغْفِرْ لِى وَلِوَٰلِدَىَّ وَلِمَن دَخَلَ بَيْتِىَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَٱلْمُؤْمِنَـٰتِ وَلَا تَزِدِ ٱلظَّـٰلِمِينَ إِلَّا تَبَارًۢا"]]},{"name":"سورة الحشر","ayat":[[10,"وَٱلَّذِينَ جَآءُو مِنۢ بَعْدِهِمْ يَقُولُونَ رَبَّنَا ٱغْفِرْ لَنَا وَلِإِخْوَٰنِنَا ٱلَّذِينَ سَبَقُونَا بِٱلْإِيمَـٰنِ وَلَا تَجْعَلْ فِى قُلُوبِنَا غِلًّا لِّلَّذِينَ ءَامَنُوا۟ رَبَّنَآ إِنَّكَ رَءُوفٌ رَّحِيمٌ"]]},{"name":"سورة البقرة","ayat":[[201,"وَمِنْهُم مَّن يَقُولُ رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً وَفِى ٱلْـَٔاخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ"]]}];
function aynum(n){var d='٠١٢٣٤٥٦٧٨٩',s='';String(n).split('').forEach(function(c){s+=d[+c]});return s}
var groups=[].slice.call(document.querySelectorAll('section.mas-group'));
var anchor=null;
for(var i=0;i<groups.length;i++){if(groups[i].querySelector('audio')){anchor=groups[i];break}}
if(!anchor)return;
var sec=el('section','mas-group');
sec.appendChild(el('p','mas-group-label','صفحات من المصحف'));
sec.appendChild(el('h2','mas-group-title','آيات لروحه'));
var wrap=el('div');wrap.className='masq';
var vp=el('div');vp.className='masq-viewport';
var track=el('div');track.className='masq-track';
QPAGES.forEach(function(pg,pi){
  var page=el('div');page.className='masq-page'+(pi===0?' is-active':'');
  var frame=el('div');frame.className='masq-frame';
  var band=el('div');band.className='masq-band';
  band.appendChild(el('span','masq-band-name',pg.name));
  frame.appendChild(band);
  var body=el('p');body.className='masq-text';
  pg.ayat.forEach(function(a,ai){
    if(ai)body.appendChild(document.createTextNode(' '));
    body.appendChild(document.createTextNode(a[1]));
    body.appendChild(el('span','masq-mark','۝'+aynum(a[0])));
  });
  frame.appendChild(body);
  var foot=el('div');foot.className='masq-foot';
  foot.appendChild(el('span','masq-pgnum',aynum(pi+1)));
  frame.appendChild(foot);
  page.appendChild(frame);
  track.appendChild(page);
});
vp.appendChild(track);
wrap.appendChild(vp);
var nav=el('div');nav.className='masq-nav';
var prev=el('button');prev.type='button';prev.className='masq-btn';prev.setAttribute('aria-label','الصفحة السابقة');prev.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>';
var dots=el('div');dots.className='masq-dots';
var next=el('button');next.type='button';next.className='masq-btn';next.setAttribute('aria-label','الصفحة التالية');next.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';
nav.appendChild(prev);nav.appendChild(dots);nav.appendChild(next);
wrap.appendChild(nav);
sec.appendChild(wrap);
anchor.parentNode.insertBefore(sec,anchor.nextSibling);
var idx=0,N=QPAGES.length,dragging=false,startX=0,dx=0,w=0;
var pages=[].slice.call(track.children);
var dotEls=[];
pages.forEach(function(_,i){var d=el('button');d.type='button';d.className='masq-dot';d.setAttribute('aria-label','الصفحة '+(i+1));d.addEventListener('click',function(){go(i)});dots.appendChild(d);dotEls.push(d)});
function render(animate,extra){
  track.style.transition=animate?'transform .55s cubic-bezier(.22,.61,.36,1)':'none';
  track.style.transform='translateX('+(idx*100+(extra||0))+'%)';
  pages.forEach(function(p,i){p.classList.toggle('is-active',i===idx)});
  dotEls.forEach(function(d,i){d.classList.toggle('is-on',i===idx)});
}
function go(i){idx=((i%N)+N)%N;render(true,0)}
prev.addEventListener('click',function(){go(idx-1)});
next.addEventListener('click',function(){go(idx+1)});
vp.addEventListener('touchstart',function(e){dragging=true;startX=e.touches[0].clientX;dx=0;w=vp.clientWidth||1;track.style.transition='none'},{passive:true});
vp.addEventListener('touchmove',function(e){if(!dragging)return;dx=e.touches[0].clientX-startX;track.style.transform='translateX('+(idx*100+dx/w*100)+'%)'},{passive:true});
function endDrag(){if(!dragging)return;dragging=false;var t=w*0.16;if(dx>t){go(idx+1)}else if(dx<-t){go(idx-1)}else{render(true,0)}dx=0}
vp.addEventListener('touchend',endDrag);vp.addEventListener('touchcancel',endDrag);
vp.addEventListener('pointerdown',function(e){if(e.pointerType==='touch')return;dragging=true;startX=e.clientX;dx=0;w=vp.clientWidth||1;track.style.transition='none';try{vp.setPointerCapture(e.pointerId)}catch(err){}});
vp.addEventListener('pointermove',function(e){if(!dragging||e.pointerType==='touch')return;dx=e.clientX-startX;track.style.transform='translateX('+(idx*100+dx/w*100)+'%)'});
vp.addEventListener('pointerup',function(e){if(e.pointerType==='touch')return;endDrag()});
vp.addEventListener('pointercancel',function(e){if(e.pointerType==='touch')return;endDrag()});
var css=document.createElement('style');
css.textContent=[
'.masq{position:relative}',
'.masq-viewport{overflow:hidden;border-radius:22px;touch-action:pan-y}',
'.masq-track{display:flex;flex-direction:row;will-change:transform}',
'.masq-page{flex:0 0 100%;min-width:100%;padding:0 2px;box-sizing:border-box;opacity:.45;transform:scale(.965);transition:opacity .5s ease,transform .55s cubic-bezier(.22,.61,.36,1)}',
'.masq-page.is-active{opacity:1;transform:scale(1)}',
'.masq-frame{position:relative;border-radius:20px;padding:26px 20px 18px;background:radial-gradient(120% 90% at 50% 0%,#14523f 0%,#0d3a2f 55%,#0a2b23 100%);border:1px solid rgba(216,190,126,.45);box-shadow:0 14px 34px rgba(4,22,17,.45),inset 0 0 0 1px rgba(216,190,126,.12);min-height:260px;display:flex;flex-direction:column;justify-content:center}',
'.masq-frame:before{content:"";position:absolute;inset:9px;border:1px solid rgba(216,190,126,.22);border-radius:13px;pointer-events:none}',
'.masq-band{display:flex;align-items:center;justify-content:center;margin-bottom:16px}',
'.masq-band-name{color:#e3cb95;font-size:15px;padding:4px 16px;border:1px solid rgba(216,190,126,.45);border-radius:999px;background:rgba(216,190,126,.07)}',
'.masq-text{font-family:"Amiri Quran","Amiri",serif;font-size:20px;line-height:2.15;color:#f6f1e4;text-align:center;margin:0}',
'.masq-mark{color:#e3cb95;font-size:.95em;padding:0 2px}',
'.masq-foot{display:flex;justify-content:center;margin-top:14px}',
'.masq-pgnum{color:rgba(227,203,149,.75);font-size:12px;border:1px solid rgba(216,190,126,.35);border-radius:999px;padding:1px 9px}',
'.masq-nav{display:flex;direction:ltr;align-items:center;justify-content:center;gap:14px;margin-top:14px}',
'.masq-btn{width:44px;height:44px;border-radius:999px;border:1px solid rgba(216,190,126,.4);background:rgba(20,82,63,.85);color:#e3cb95;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .25s ease,transform .25s ease,box-shadow .25s ease}',
'.masq-btn:active{transform:scale(.93);box-shadow:0 0 22px 6px rgba(46,204,140,.35)}',
'.masq-dots{display:flex;gap:8px}',
'.masq-dot{width:7px;height:7px;padding:0;border-radius:999px;border:0;background:rgba(227,203,149,.3);cursor:pointer;transition:background .3s ease,width .3s ease}',
'.masq-dot.is-on{background:#e3cb95;width:18px}'
].join('');
document.head.appendChild(css);
render(false,0);
})();
})();
