/* v14a.js — "How was this calculated?" fold-outs (idea 1) and the second-temperature comparison (idea 4).
   HOW(rows, src) returns a closed <details> with numbered steps and the source of each value. */
function HOW(rows,src,extra){return `<details class="how"><summary>${L('How was this calculated?','¿Cómo se calculó?')}</summary><ol>${rows.filter(Boolean).map(r=>`<li>${r}</li>`).join('')}</ol>${extra||''}${src?`<p class="note src">${L('Source','Fuente')}: ${src}</p>`:''}</details>`}
const R_GAS=8.314;
function lgK(G,T){return -G*1000/(Math.LN10*R_GAS*T)}
function kStr(G,T){return typeof POW10=='function'?POW10(lgK(G,T),2):String(Math.pow(10,lgK(G,T)))}
const THSRC=()=>L('ΔH°f and S° from this site’s thermodynamic table (ATcT v1.228 for H₂O(l), CO₂, HCl, HF, NH₃, NO, CH₄, H₂S, HBr and HI; the rest from the OpenStax Chemistry 2e tables).','ΔH°f y S° de la tabla termodinámica del sitio (ATcT v1.228 para H₂O(l), CO₂, HCl, HF, NH₃, NO, CH₄, H₂S, HBr y HI; el resto, de las tablas de OpenStax Chemistry 2e).');
// ΔG° = ΔH° − TΔS°, then K; with an input to repeat it at a second temperature
function thermoHOW(H,S,T,terms){const G=H-T*S/1000;
 const rows=[terms?L('ΔH° = Σ ΔH°f(products) − Σ ΔH°f(reactants) = ','ΔH° = Σ ΔH°f(productos) − Σ ΔH°f(reactivos) = ')+NUM(H,4)+' kJ/mol':null,
  terms?L('ΔS° = Σ S°(products) − Σ S°(reactants) = ','ΔS° = Σ S°(productos) − Σ S°(reactivos) = ')+NUM(S,4)+' J/(mol·K)':null,
  `ΔG° = ΔH° − T·ΔS° = ${NUM(H,4)} − ${T} × (${NUM(S,4)} / 1000) = <b>${NUM(G,3)} kJ/mol</b>`,
  `K = e<sup>−ΔG°/RT</sup>; log₁₀K = −ΔG° / (2.303·R·T) = −(${NUM(G,3)} × 1000) / (2.303 × 8.314 × ${T}) = ${NUM(lgK(G,T),3)} → <b>K = ${kStr(G,T)}</b>`,
  L('Rounding: ΔG° to 3 significant figures, K to 2 (K is very sensitive to ΔG°).','Redondeo: ΔG° a 3 cifras significativas y K a 2 (K es muy sensible a ΔG°).')];
 const cmp=`<div class="cmpT" data-h="${H}" data-s="${S}" data-t="${T}"><label>${L('Compare at another temperature','Comparar a otra temperatura')} <input type="number" class="cmpIn" value="${T==298?1000:298}" min="1" max="6000" step="1" inputmode="numeric" style="width:90px"> K</label><div class="cmpOut"></div></div>`;
 return HOW(rows,THSRC(),cmp)}
function cmpRun(box){const H=+box.dataset.h,S=+box.dataset.s,T0=+box.dataset.t,T=+box.querySelector('.cmpIn').value,o=box.querySelector('.cmpOut');
 if(!(T>0&&T<=6000)){o.innerHTML=`<span class="note">${L('Enter a temperature between 1 and 6000 K.','Introduce una temperatura entre 1 y 6000 K.')}</span>`;return}
 const G0=H-T0*S/1000,G=H-T*S/1000,flip=Math.sign(G0)!=Math.sign(G)&&G!=0&&G0!=0;
 o.innerHTML=`<table class="cmpTab"><tr><th></th><th>${T0} K</th><th>${T} K</th></tr><tr><td>ΔG°</td><td>${NUM(G0,3)} kJ/mol</td><td>${NUM(G,3)} kJ/mol</td></tr><tr><td>K</td><td>${kStr(G0,T0)}</td><td>${kStr(G,T)}</td></tr></table><p class="note" style="margin:4px 0 0">${flip?L('ΔG° changes sign between the two temperatures: the favoured direction flips.','ΔG° cambia de signo entre las dos temperaturas: se invierte el sentido favorecido.'):L('Assumes ΔH° and ΔS° stay constant with temperature (a good first approximation).','Supone que ΔH° y ΔS° no cambian con la temperatura (buena primera aproximación).')}</p>`}
document.addEventListener('input',e=>{if(e.target.classList&&e.target.classList.contains('cmpIn'))cmpRun(e.target.closest('.cmpT'))});
document.addEventListener('toggle',e=>{const d=e.target;if(d.classList&&d.classList.contains('how')&&d.open){const b=d.querySelector('.cmpT');if(b&&!b.querySelector('table'))cmpRun(b)}},true);
