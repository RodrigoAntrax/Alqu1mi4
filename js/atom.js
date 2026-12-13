/* atom.js — simplified nuclear/atomic model for the selected element.
   Nucleus: Z protons + N neutrons for the isotope in NUC (most abundant or longest-lived), packed on a sunflower spiral (2D projection, not to scale).
   Shells: electron counts per shell from shells(z) (configuration engine in chem.js). Bohr/Rutherford-style picture: orbitals are really probability clouds. */
const SHL='KLMNOPQ';let atomAnim=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function rng(seed){let s=(seed*2654435761)>>>0;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
function atomSVG(z,anim){
 const A=NUC[z][0],N=A-z,E=EL[z-1],sh=shells(z),ns=sh.length,W=420,cx=W/2,cy=W/2;
 const rn=Math.max(12,Math.min(66,12+5.4*Math.cbrt(A))),c=rn/Math.sqrt(A),pr=Math.max(2.6,c*0.62);
 const types=[...Array(z).fill('p'),...Array(N).fill('n')],R=rng(z*131+A);
 for(let i=types.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[types[i],types[j]]=[types[j],types[i]]}
 let nuc='';types.forEach((ty,i)=>{const r=c*Math.sqrt(i+0.5),a=i*2.399963,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a);
  nuc+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${pr.toFixed(1)}" fill="${ty=='p'?'#f87171':'#9ca3af'}" stroke="#0a0c10" stroke-width="${pr>4?0.8:0.4}"/>`});
 const inner=rn+24,outer=W/2-12,step=(outer-inner)/Math.max(ns,3);let orb='',els='';
 sh.forEach((n,k)=>{const r=inner+(k+0.5)*step;orb+=`<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="none" stroke="#2f374a" stroke-width="1"/>`;
  let dots='';for(let i=0;i<n;i++){const a=2*Math.PI*i/n-Math.PI/2;dots+=`<circle cx="${(cx+r*Math.cos(a)).toFixed(1)}" cy="${(cy+r*Math.sin(a)).toFixed(1)}" r="3.4" fill="#5eead4"/>`}
  const dir=k%2?-1:1,dur=(5+k*3.5).toFixed(1);
  els+=`<g>${anim?`<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="${360*dir} ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>`:''}${dots}</g>`});
 return `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="${t('modelAria')} ${E.s}" style="width:100%;max-width:420px;background:radial-gradient(circle,#12151c,#0a0c10);border:1px solid var(--b);border-radius:12px">${orb}${nuc}${els}</svg>`}
function atomPanel(z){
 const E=EL[z-1],A=NUC[z][0],N=A-z,kind=NUC[z][1],sh=shells(z);
 const iso=`<sup>${A}</sup>${E.s}`;
 return `<div class="atom"><div id="atomsvg">${atomSVG(z,atomAnim)}</div><div class="atomi"><h3 style="margin-top:0;text-transform:none;font-size:22px">${iso} <span class="st">${t('isotopeOf')} ${eltName(E)}</span></h3>
 <div class="kv"><div><small><span class="dot" style="background:#f87171"></span>${t('protons')}</small>${z}</div><div><small><span class="dot" style="background:#9ca3af"></span>${t('neutrons')}</small>${N}</div><div><small><span class="dot" style="background:#5eead4"></span>${t('electrons')}</small>${z}</div><div><small>${t('massNumber')}</small>${A}</div></div>
 <p class="note" style="margin:10px 0 4px"><b>${t('isotopeChosen')}</b> ${kind=='abundant'?t('isoAbundant'):t('isoLongest')}</p>
 <p class="note" style="margin:4px 0"><b>${t('shellDist')}</b> ${sh.map((n,k)=>`${SHL[k]}: ${n}`).join(' · ')}</p>
 <label class="note" style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" id="atomAnim" ${atomAnim?'checked':''}> ${t('animate')}</label>
 <p class="note">${t('atomNote')}</p></div></div>`}
