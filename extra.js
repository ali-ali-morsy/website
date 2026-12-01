(function(){
var SITE='https://ali-ali-morsy.github.io/website/';
var BASE='https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/';
var SURAHS=[['سورة الإخلاص','112'],['سورة الفلق','113'],['سورة الناس','114'],['سورة يس','036'],['سورة الرحمن','055'],['سورة الملك','067'],['سورة الكهف','018']];
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
var total=document.querySelector('.mas-total');
if(total){
  var w=el('div');w.style.cssText='display:flex;justify-content:center;align-items:center;gap:12px;margin:26px 0 6px;flex-wrap:wrap';
  var a=el('a','', 'شارك الصدقة على واتساب');
  a.href='https://wa.me/?text='+encodeURIComponent('صدقة جارية لروح المرحوم علي علي مرسي الغباري. ادعُ له وشارك: '+SITE);
  a.target='_blank';a.rel='noopener';
  a.style.cssText='display:inline-block;background:#1f7a5c;color:#fff;text-decoration:none;font-size:17px;padding:13px 26px;border-radius:999px;box-shadow:0 4px 14px rgba(31,122,92,.28)';
  w.appendChild(a);
  var SQ='width:48px;height:48px;border-radius:14px;background:#1f7a5c;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(31,122,92,.28)';
  var fb=el('a');fb.href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(SITE);fb.target='_blank';fb.rel='noopener';fb.setAttribute('aria-label','شارك على فيسبوك');fb.style.cssText=SQ;
  fb.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>';
  w.appendChild(fb);
  var note=el('p','mas-copy-note','');note.style.cssText='display:none;width:100%;text-align:center;font-size:14px;color:#1f7a5c;margin:2px 0 0';
  var ig=el('a');ig.href='https://www.instagram.com/';ig.target='_blank';ig.rel='noopener';ig.setAttribute('aria-label','انسخ الرابط وشاركه على انستجرام');ig.style.cssText=SQ;
  ig.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.1" cy="6.9" r="1.15" fill="#fff" stroke="none"/></svg>';
  ig.addEventListener('click',function(ev){
    ev.preventDefault();
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(SITE)}
      else{var t=document.createElement('textarea');t.value=SITE;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}
    }catch(e){}
    var win=window.open('instagram://app','_blank');
    setTimeout(function(){try{if(win&&!win.closed&&win.location){win.location.href='https://www.instagram.com/'}}catch(e){}},1000);
    note.textContent='تم نسخ رابط الموقع، الصقه في ستوري أو رسالة على انستجرام';
    note.style.display='block';
    setTimeout(function(){note.style.display='none'},6000);
  });
  w.appendChild(ig);
  w.appendChild(note);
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
})();
