/* router.js — direct links (deep links) via the URL hash.
   #el/26 or #el/Fe  → element sheet      #cp/HCl   → compound      #rx/e12 → reaction
   #gl/<id>          → glossary entry     #qz/<topic>~<seed> → shared quiz     #ex #lb #st #cr #rf #cl #pt #cp #rx #gl → a tab
   The hash follows the user's navigation (Back/Forward work) and a 🔗 button copies the current link. */
(function(){
const TABS=['pt','ex','cp','rx','cl','st','lb','gl','cr','rf'];
let quiet=0,last='';
const hashOf=()=>decodeURIComponent((location.hash||'').replace(/^#\/?/,''));
function set(h,title){
 const nh='#'+h;last=h;document.title=(title?title+' · ':'')+'Alqu1mi4';if(quiet)return;
 try{if(location.hash!==nh){const cur=hashOf();(h.includes('/')&&cur&&!cur.includes('/')&&TABS.includes(cur)?history.replaceState:history.pushState).call(history,null,'',nh)}}catch(e){}

}
const encId=s=>encodeURIComponent(s).replace(/%2B/g,'+').replace(/%28/g,'(').replace(/%29/g,')');
function toast(msg){let t=$('rt');if(!t){t=document.createElement('div');t.id='rt';t.setAttribute('role','status');t.style.cssText='position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:var(--s2);color:var(--t);border:1px solid var(--a);border-radius:99px;padding:10px 18px;z-index:99;font-size:14px;box-shadow:0 6px 24px #0008;max-width:90vw;text-align:center';document.body.appendChild(t)}
 t.textContent=msg;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(()=>t.style.display='none',2600)}
const nm=e=>lang=='es'?nameES(e.n):e.n;

// ---- follow navigation: wrap the functions that show something ----
const _tab=tab;tab=function(t){_tab(t);if(!quiet&&TABS.includes(t)){const cur=hashOf().split('/')[0];if(cur!=t||hashOf().includes('/'))set(t,tabTitle(t))}};
function tabTitle(t){const b=document.querySelector(`nav button[data-t="${t}"]`);return b?b.textContent.trim():''}
const _el=elSheet;elSheet=function(z,tb){_el(z,tb);const E=EL[z-1];if(E)set('el/'+z,nm(E)+' ('+E.s+')')};
const _cp=cpShow;cpShow=function(x){_cp(x);if(x&&x.f)set('cp/'+encId(x.f),(typeof nameOf=='function'?cap(nameOf(x)):x.f))};
const _rx=rxShow;rxShow=function(id){_rx(id);const r=REACTIONS.find(x=>x.id==id);if(r)set('rx/'+encId(id),L(r.n[0],r.n[1]))};
const _co=crOpen;crOpen=function(i,f){_co(i,f);if(CR[+i]&&!f&&document.getElementById('crp'+i)&&!document.getElementById('crp'+i).hidden)set('cr/'+i,L(CR[+i][1],CR[+i][0]))};
const _gl=glShow;glShow=function(id,q){_gl(id,q);const g=GLOS.find(x=>x[0]==id);if(g&&!q)set('gl/'+encId(id),L(g[1],g[2]))};

// ---- open from the hash ----
function route(){
 const h=hashOf();if(!h||h===last)return;last=h;const [ty,...rest]=h.split('/'),id=rest.join('/');
 quiet++;let ok=true;
 try{
  if(!id){if(TABS.includes(ty)){tab(ty);if(ty=='lb'&&typeof render=='function'){}}else ok=false}
  else if(ty=='el'){const E=/^\d+$/.test(id)?EL[+id-1]:EL.find(e=>e.s.toLowerCase()==id.toLowerCase());if(E)openElement(E.z);else ok=false}
  else if(ty=='cp'){const x=ITEMS.find(i=>i.f==id)||ITEMS.find(i=>i.f.toLowerCase()==id.toLowerCase());if(x)openCompound(x.f);else ok=false}
  else if(ty=='rx'){const r=REACTIONS.find(x=>x.id==id);if(r)openReaction(r.id);else ok=false}
  else if(ty=='cr'){const i=+id;if(CR[i]){tab('cr');crOpen(i)}else ok=false}
  else if(ty=='qz'){if(!(window.openSharedQuiz&&openSharedQuiz(id)))ok=false}
  else if(ty=='gl'){const g=GLOS.find(x=>x[0]==id);if(g)openConcept(g[0]);else ok=false}
  else ok=false;
 }catch(e){ok=false;console.error(e)}
 quiet--;
 if(!ok)toast(L('That link does not point to anything here.','Ese enlace no apunta a nada de esta página.'));
}
window.addEventListener('hashchange',()=>{last='';route()});
window.addEventListener('popstate',()=>{last='';route()});

// ---- copy-link button ----
const b=document.createElement('button');b.id='lnk';b.type='button';b.textContent='🔗';
function lbl(){b.setAttribute('aria-label',L('Copy link to this page','Copiar enlace a esta página'));b.title=b.getAttribute('aria-label')}
lbl();hooks.push(lbl);
b.onclick=async()=>{const u=location.href.startsWith('http')?location.href:location.href;
 try{if(navigator.share&&matchMedia('(pointer:coarse)').matches){await navigator.share({title:document.title,url:u});return}}catch(e){if(e&&e.name=='AbortError')return}
 try{await navigator.clipboard.writeText(u);toast(L('Link copied','Enlace copiado'))}
 catch(e){const t=document.createElement('textarea');t.value=u;document.body.appendChild(t);t.select();try{document.execCommand('copy');toast(L('Link copied','Enlace copiado'))}catch(x){toast(u)}t.remove()}};
const lg=$('lang');if(lg&&lg.parentNode)lg.parentNode.insertBefore(b,lg);
if(hashOf())setTimeout(route,0);
})();
