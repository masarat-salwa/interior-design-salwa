/* عارض كتاب «مدخل إلى التصميم الداخلي» كاملًا من الغلاف إلى الغلاف (151 صفحة).
   الرابط: book.html#<رقم الصفحة 1..151> */
(function(){
"use strict";
var FIRST=1, LAST=151, cur=FIRST, zoom=1;
function $(id){ return document.getElementById(id); }
function pad(n){ return ('00'+n).slice(-3); }
function src(n){ return 'assets/fullbook/p'+pad(n)+'.jpg'; }
function th(n){ return 'assets/fullbook/t'+pad(n)+'.jpg'; }
function label(n){ return n===FIRST ? 'الغلاف الأمامي' : n===LAST ? 'الغلاف الخلفي' : 'صفحة '+n+' من '+LAST; }
var strip=$('strip'), h='';
for(var i=FIRST;i<=LAST;i++) h+='<button type="button" data-p="'+i+'" aria-label="'+label(i)+'"><img loading="lazy" alt="" src="'+th(i)+'"><span>'+(i===FIRST?'الغلاف':i===LAST?'الخلفي':i)+'</span></button>';
strip.innerHTML=h;
var pre={};
function preload(n){ if(n<FIRST||n>LAST||pre[n]) return; var im=new Image(); im.src=src(n); pre[n]=im; }
function show(n){
  n=Math.max(FIRST,Math.min(LAST,parseInt(n,10)||FIRST)); cur=n;
  var img=$('img'); img.src=src(n); img.alt=label(n)+' — كتاب التصميم الداخلي';
  $('num').value=n; $('where').textContent=label(n);
  [].forEach.call(strip.querySelectorAll('button'),function(b){ b.classList.toggle('on', +b.getAttribute('data-p')===n); });
  var on=strip.querySelector('button.on'); if(on) strip.scrollLeft = on.offsetLeft - strip.clientWidth/2 + on.clientWidth/2;
  if(history.replaceState) history.replaceState(null,'','#'+n);
  preload(n+1); preload(n-1);
}
function setZoom(z){ zoom=Math.max(1,Math.min(3,z)); $('page').style.width=(zoom*100)+'%'; $('stage').classList.toggle('zoomed',zoom>1); $('zl').textContent=Math.round(zoom*100)+'%'; }
$('prev').onclick=function(){ show(cur-1); };
$('next').onclick=function(){ show(cur+1); };
$('num').onchange=function(){ show(this.value); };
$('zi').onclick=function(){ setZoom(zoom+.5); };
$('zo').onclick=function(){ setZoom(zoom-.5); };
$('img').ondblclick=function(){ setZoom(zoom>1?1:2); };
strip.onclick=function(e){ var b=e.target.closest('button'); if(b) show(b.getAttribute('data-p')); };
$('fs').onclick=function(){ var el=$('viewer');
  if(document.fullscreenElement){ document.exitFullscreen(); return; }
  if(el.requestFullscreen) el.requestFullscreen().catch(function(){}); };
/* في الكتاب العربي: السحب لليمين = الصفحة التالية */
var sx=null, sy=0, st=$('stage');
st.addEventListener('touchstart',function(e){ if(zoom>1) return; sx=e.touches[0].clientX; sy=e.touches[0].clientY; },{passive:true});
st.addEventListener('touchend',function(e){ if(sx===null) return; var dx=e.changedTouches[0].clientX-sx, dy=e.changedTouches[0].clientY-sy; sx=null;
  if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*1.3) show(dx>0?cur+1:cur-1); });
document.addEventListener('keydown',function(e){ if(e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if(e.key==='ArrowLeft') show(cur+1); else if(e.key==='ArrowRight') show(cur-1); });
window.addEventListener('hashchange',function(){ var n=parseInt(location.hash.slice(1),10); if(n && n!==cur) show(n); });
show(parseInt(location.hash.slice(1),10)||FIRST);
})();
