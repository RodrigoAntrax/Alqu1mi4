/* polish.js — theme (light/dark), phone-friendly periodic table, "back to table" button. */
(function(){
const root=document.documentElement,sv=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},ld=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
// ---- theme: saved choice, else the system preference ----
const mq=matchMedia('(prefers-color-scheme: light)');
const cur=()=>root.dataset.theme||(mq.matches?'light':'dark');
function applyTheme(t,save){root.dataset.theme=t;if(save)sv('alq-theme',t);
 const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t=='light'?'#f6f7fa':'#0d152a';
 const b=$('thm');if(b){b.textContent=t=='light'?'🌙':'☀️';b.setAttribute('aria-label',t=='light'?L('Switch to dark theme','Cambiar a tema oscuro'):L('Switch to light theme','Cambiar a tema claro'));b.title=b.getAttribute('aria-label');b.removeAttribute('aria-pressed')}
 const sk=document.querySelector('.skip');if(sk)sk.textContent=L('Skip to content','Saltar al contenido');const nv=document.querySelector('nav');if(nv)nv.setAttribute('aria-label',L('Sections','Secciones'))
 if(typeof draw=='function')draw();try{const bg=M3BG();if(typeof m3v!='undefined'&&m3v&&m3v.setBackgroundColor){m3v.setBackgroundColor(bg);m3v.render()}if(window.crSetBg)crSetBg(bg);if(window.cellBg)cellBg(bg)}catch(e){}}
window.M3BG=()=>cur()=='light'?'#eef2f7':'#0a0c10';
const tb=document.createElement('button');tb.id='thm';tb.type='button';const lg=$('lang');if(lg&&lg.parentNode)lg.parentNode.insertBefore(tb,$('lnk')||lg);
tb.onclick=()=>applyTheme(cur()=='light'?'dark':'light',true);
hooks.push(()=>applyTheme(cur(),false));
applyTheme(cur(),false);
mq.addEventListener&&mq.addEventListener('change',()=>{if(!ld('alq-theme'))applyTheme(cur(),false)});

// ---- accessibility: every form control gets an accessible name (label[for], or placeholder/id fallback) ----
function names(){document.querySelectorAll('label:not([for])').forEach(l=>{const c=[...l.parentElement.querySelectorAll('input,select,textarea')].filter(x=>x.id&&!x.labels.length);if(c.length==1)l.htmlFor=c[0].id});
 document.querySelectorAll('input:not([type=hidden]),select,textarea').forEach(x=>{if(x.labels&&x.labels.length||x.getAttribute('aria-label')||x.getAttribute('aria-labelledby'))return;x.setAttribute('aria-label',x.placeholder||x.title||x.id||'field')})}
new MutationObserver(()=>{clearTimeout(names._t);names._t=setTimeout(names,60)}).observe(document.body,{childList:true,subtree:true});names();

// ---- periodic table sizing on phones: "fit to screen" or "comfortable" ----
const phone=matchMedia('(max-width: 700px)');
let fit=ld('alq-fit')=='1';
function size(){const g=$('grid'),w=document.querySelector('.wrap');if(!g||!w)return;
 g.classList.toggle('fit',phone.matches&&fit);
 if(phone.matches&&fit){const ts=Math.floor((w.clientWidth-17*2-2)/18);g.style.setProperty('--ts',Math.max(14,ts)+'px')}else g.style.removeProperty('--ts');
 const hh=document.querySelector('.mobhint');if(hh)hh.style.display=(phone.matches&&fit)?'none':'';const b=$('tfit');if(b){b.hidden=!phone.matches;b.textContent=fit?L('🔍 Larger tiles','🔍 Casillas grandes'):L('🔍 Fit to screen','🔍 Ajustar a la pantalla');b.setAttribute('aria-pressed',fit)}}
const hint=document.querySelector('.mobhint');
if(hint){const b=document.createElement('button');b.id='tfit';b.type='button';b.className='chip';b.style.marginTop='8px';hint.after(b);b.onclick=()=>{fit=!fit;sv('alq-fit',fit?'1':'0');size()}}
hooks.push(size);phone.addEventListener&&phone.addEventListener('change',size);addEventListener('resize',size);size();

// ---- a click/tap on a tile brings its sheet into view (all screen sizes); a floating button returns to the table ----
const up=document.createElement('button');up.id='up';up.type='button';up.textContent='↑';up.hidden=true;document.body.appendChild(up);
hooks.push(()=>{up.setAttribute('aria-label',L('Back to the periodic table','Volver a la tabla periódica'));up.title=up.getAttribute('aria-label')});
up.setAttribute('aria-label','Back to the periodic table');
up.onclick=()=>{const w=document.querySelector('.wrap');(w||document.body).scrollIntoView({behavior:'smooth',block:'start'});
 setTimeout(()=>{const s=$('grid').querySelector('.el.sel');if(s)s.focus({preventScroll:true})},450)};
document.addEventListener('click',e=>{const t=e.target.closest('#grid .el');if(!t)return;
 setTimeout(()=>{const d=$('detail');if(!d)return;const top=d.getBoundingClientRect().top;
  if(top>innerHeight*.3||top<0)d.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})},80)},true);
function upVis(){const on=$('pt').classList.contains('on'),w=document.querySelector('.wrap');up.hidden=!(on&&w&&w.getBoundingClientRect().top<-100)}
addEventListener('scroll',upVis,{passive:true});
})();
