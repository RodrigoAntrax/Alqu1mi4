/* fmt.js — one formatter for numbers across the whole site.
   NUM(v, sig)   → "−572", "0.0450", "2.7 × 10<sup>3</sup>"  (HTML; true minus sign U+2212)
   SCI(v, sig)   → always scientific: "1.2 × 10<sup>−5</sup>"
   POW10(lg)     → a power of ten given its log10, e.g. K = 10^83.07 → "1.2 × 10<sup>83</sup>"
   SIGOF("20.0") → number of significant figures typed by the user (3)
   A small pass over the page also turns any leftover hyphen-minus before a number into "−" and any
   leftover computer notation such as 2.7e+3 into 2.7 × 10³, so every tab shows the same notation. */
(function(){
const MINUS='\u2212';
const supExp=e=>'<sup>'+(e<0?MINUS:'')+Math.abs(e)+'</sup>';
function SCI(v,sig){sig=sig||3;if(!isFinite(v))return '—';if(v===0)return '0';
 const a=Math.abs(v);let e=Math.floor(Math.log10(a)),m=a/Math.pow(10,e);
 let ms=m.toPrecision(sig);if(parseFloat(ms)>=10){e++;ms=(m/10).toPrecision(sig)}
 return (v<0?MINUS:'')+ms+' × 10'+supExp(e)}
function NUM(v,sig,keepZeros){sig=sig||3;if(v===null||v===undefined||!isFinite(v))return '—';
 const a=Math.abs(v);if(v!==0&&(a>=1e4||a<1e-3))return SCI(v,sig);
 let s=v.toPrecision(sig);if(/e/i.test(s))return SCI(v,sig);
 if(!keepZeros&&s.includes('.'))s=s.replace(/\.?0+$/,'');
 if(/^-0(\.0*)?$/.test(s))s=s.slice(1);
 return s.replace(/^-/,MINUS)}
function POW10(lg,sig){sig=sig||2;if(!isFinite(lg))return '—';
 if(Math.abs(lg)<3)return NUM(Math.pow(10,lg),sig);
 let e=Math.floor(lg),m=Math.pow(10,lg-e),ms=m.toPrecision(sig);if(parseFloat(ms)>=10){e++;ms=(m/10).toPrecision(sig)}
 return ms+' × 10'+supExp(e)}
function SIGOF(str){let s=String(str).trim().replace(',','.').replace(/^[+\-−]/,'');if(!s||isNaN(+s))return 3;
 s=s.replace(/e.*$/i,'');
 if(s.includes('.')){const d=s.replace('.','').replace(/^0+/,'');return Math.max(1,d.length)}
 const d=s.replace(/^0+/,'');return Math.max(1,d.length)}
function DPOF(str){const s=String(str).trim().replace(',','.');const i=s.indexOf('.');return i<0?0:s.length-i-1}
Object.assign(window,{NUM,SCI,POW10,SIGOF,DPOF,MINUS});

// ---- page-wide notation pass ----
const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','SELECT','OPTION','CODE','PRE','NOSCRIPT']);
const reMinus=/(^|[\s(\[·:=≈,/;])-(?=\.?\d)/g, reSci=/(\d+(?:\.\d+)?)e([+-]?)(\d+)(?![\w])/g;
function fixNode(n){const t=n.nodeValue;if(!t||t.length>4000)return;
 let s=t.replace(reMinus,'$1'+MINUS);
 if(reSci.test(s)){reSci.lastIndex=0;const span=document.createElement('span');
  span.innerHTML=s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(reSci,(m,a,sg,b)=>a+' × 10'+supExp((sg=='-'?-1:1)*+b));
  n.replaceWith(...span.childNodes);return}
 reSci.lastIndex=0;if(s!==t)n.nodeValue=s}
function pass(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){
  for(let p=n.parentElement;p&&p!==root.parentElement;p=p.parentElement){if(SKIP.has(p.tagName)||p.classList.contains('clx')||p.isContentEditable)return NodeFilter.FILTER_REJECT}
  return /-\.?\d|\de[+-]?\d/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});
 const list=[];while(w.nextNode())list.push(w.currentNode);list.forEach(fixNode)}
let queued=false;
function run(){queued=false;try{pass(document.body)}catch(e){}}
function start(){run();new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(run)}}).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
