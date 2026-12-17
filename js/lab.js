/* lab.js — "Laboratory" tab: calorimetry (q = m·c·ΔT), limiting reactant with particle diagrams,
   and a levelled equation-balancing game. Everything is computed in the browser; the only thermodynamic
   value used (H⁺ + OH⁻ → H₂O, ΔH°) is derived from the site's own SP table, so it is traceable.
   Inspired by PhET "Reactants, Products and Leftovers" and the ChemCollective calorimetry labs. */
(function(){
const SUB='₀₁₂₃₄₅₆₇₈₉';
const fm=f=>f.replace(/\d/g,d=>SUB[d]);
const num=v=>{v=parseFloat(String(v).replace(',','.'));return isFinite(v)?v:NaN};
const f3=(v,sig)=>NUM(v,sig||3,!!sig);
const sigs=(...ids)=>Math.max(1,Math.min(...ids.map(id=>SIGOF(($(id)||{}).value))));
const sfNote=n=>`<p class="note" style="margin-top:6px">${L(`Results rounded to ${n} significant figure${n>1?'s':''}, the fewest in your data.`,`Resultados redondeados a ${n} cifra${n>1?'s':''} significativa${n>1?'s':''}, la menor cantidad en tus datos.`)}</p>`;
const inp=(id,val,w)=>`<input id="${id}" value="${val}" inputmode="decimal" style="width:${w||110}px;background:var(--s2);color:var(--t);border:1px solid var(--b);border-radius:8px;padding:10px 12px;font:inherit">`;
const fld=(lab,html)=>`<div><label style="display:block;color:var(--m);font-size:12px;margin-bottom:4px">${lab}</label>${html}</div>`;

// ----- material specific heats (J/(g·K), values near room temperature, textbook constants) -----
const MAT=[['water','agua',4.184],['ethanol','etanol',2.44],['aluminium','aluminio',0.897],['iron','hierro',0.449],['copper','cobre',0.385],['custom','otro (introducir c)',null]];

// ΔH° of H⁺ + OH⁻ → H₂O(l), derived from the site's SP table
function dHneut(){try{return SP['H2O(l)'][0]-SP['H^+(aq)'][0]-SP['OH^-(aq)'][0]}catch(e){return NaN}}

// ----- limiting-reactant reactions: [equation reactants/products with coefficients] -----
const LR=[
 {r:[[2,'H2'],[1,'O2']],p:[[2,'H2O']]},
 {r:[[1,'N2'],[3,'H2']],p:[[2,'NH3']]},
 {r:[[2,'Na'],[1,'Cl2']],p:[[2,'NaCl']]},
 {r:[[1,'CH4'],[2,'O2']],p:[[1,'CO2'],[2,'H2O']]},
 {r:[[2,'Mg'],[1,'O2']],p:[[2,'MgO']]}];
const COLS={H2:'#60a5fa',O2:'#f87171',N2:'#a78bfa',NH3:'#34d399',H2O:'#38bdf8',Na:'#fbbf24',Cl2:'#86efac',NaCl:'#e2e8f0',CH4:'#fb923c',CO2:'#94a3b8',Mg:'#f9a8d4',MgO:'#fde68a'};
const dots=(f,n)=>n<=0?'<span style="color:var(--m)">0</span>':Array.from({length:n},()=>`<span title="${f}" style="display:inline-block;width:16px;height:16px;border-radius:50%;background:${COLS[f]||'#94a3b8'};margin:2px"></span>`).join('');
let lrI=0,lrN=[4,3],lrNums=null;

// ----- balancing game -----
const BAL=[
 [ // level 1
  {r:[['H2',{H:2}],['Cl2',{Cl:2}]],p:[['HCl',{H:1,Cl:1}]]},
  {r:[['N2',{N:2}],['H2',{H:2}]],p:[['NH3',{N:1,H:3}]]},
  {r:[['Na',{Na:1}],['Cl2',{Cl:2}]],p:[['NaCl',{Na:1,Cl:1}]]},
  {r:[['Mg',{Mg:1}],['O2',{O:2}]],p:[['MgO',{Mg:1,O:1}]]}],
 [ // level 2
  {r:[['CH4',{C:1,H:4}],['O2',{O:2}]],p:[['CO2',{C:1,O:2}],['H2O',{H:2,O:1}]]},
  {r:[['C3H8',{C:3,H:8}],['O2',{O:2}]],p:[['CO2',{C:1,O:2}],['H2O',{H:2,O:1}]]},
  {r:[['Al',{Al:1}],['O2',{O:2}]],p:[['Al2O3',{Al:2,O:3}]]},
  {r:[['Fe',{Fe:1}],['O2',{O:2}]],p:[['Fe2O3',{Fe:2,O:3}]]},
  {r:[['KClO3',{K:1,Cl:1,O:3}]],p:[['KCl',{K:1,Cl:1}],['O2',{O:2}]]}],
 [ // level 3
  {r:[['C2H6',{C:2,H:6}],['O2',{O:2}]],p:[['CO2',{C:1,O:2}],['H2O',{H:2,O:1}]]},
  {r:[['C6H12O6',{C:6,H:12,O:6}],['O2',{O:2}]],p:[['CO2',{C:1,O:2}],['H2O',{H:2,O:1}]]},
  {r:[['Al',{Al:1}],['HCl',{H:1,Cl:1}]],p:[['AlCl3',{Al:1,Cl:3}],['H2',{H:2}]]},
  {r:[['Fe2O3',{Fe:2,O:3}],['CO',{C:1,O:1}]],p:[['Fe',{Fe:1}],['CO2',{C:1,O:2}]]},
  {r:[['Ca(OH)2',{Ca:1,O:2,H:2}],['H3PO4',{H:3,P:1,O:4}]],p:[['Ca3(PO4)2',{Ca:3,P:2,O:8}],['H2O',{H:2,O:1}]]}]];
let bLv=0,bI=0,bScore=(()=>{try{return JSON.parse(localStorage.getItem('alq-bal'))||{}}catch(e){return {}}})();
const gcd=(a,b)=>b?gcd(b,a%b):a;
function counts(side,co){const t={};side.forEach(([f,a],i)=>{for(const k in a)t[k]=(t[k]||0)+a[k]*co[i]});return t}
function bState(eq,co){const n=eq.r.length,c1=co.slice(0,n),c2=co.slice(n),a=counts(eq.r,c1),b=counts(eq.p,c2),ks=[...new Set([...Object.keys(a),...Object.keys(b)])];
 const rows=ks.map(k=>[k,a[k]||0,b[k]||0]);const ok=co.every(x=>x>0)&&rows.every(r=>r[1]==r[2]);
 return {rows,ok,lowest:co.reduce(gcd,0)==1}}
const eqStr=(eq,co)=>{const side=(s,off)=>s.map(([f],i)=>(co[off+i]>1?co[off+i]+' ':'')+fm(f)).join(' + ');return side(eq.r,0)+' → '+side(eq.p,eq.r.length)};

function render(){
 const el=$('lbc');if(!el)return;
 const keep=document.activeElement&&document.activeElement.id,
  m=(MAT.find(x=>x[0]==(($('lb_mat')||{}).value||'water'))||MAT[0]);
 const dh=dHneut();
 let h=`<h2 style="margin:0 0 4px">${L('Laboratory','Laboratorio')}</h2><p class="note" style="margin-top:0">${L('Four interactive tools for general chemistry: calorimetry, neutralisation, limiting reactant and equation balancing. Pick one below. Study tool only — no procedures or quantities for handling real chemicals.','Cuatro herramientas interactivas de química general: calorimetría, neutralización, reactivo limitante y balanceo de ecuaciones. Elige una abajo. Solo para estudio: sin procedimientos ni cantidades para manipular sustancias reales.')}</p>`;
 // --- calorimetry ---
 h+=`<div class="card"><h3 style="margin-top:0;text-transform:none;letter-spacing:0;font-size:16px">${L('1 · Calorimetry: q = m · c · ΔT','1 · Calorimetría: q = m · c · ΔT')}</h3>
 <p class="note" style="margin-top:0">${L('The heat absorbed by a liquid or solid is q = m·c·ΔT. If a reaction heats the water, the reaction released that heat: ΔH = −q / n.','El calor absorbido por un líquido o sólido es q = m·c·ΔT. Si una reacción calienta el agua, la reacción liberó ese calor: ΔH = −q / n.')}</p>
 <div class="row" style="align-items:flex-end">${fld(L('Material','Material'),`<select id="lb_mat">${MAT.map(x=>`<option value="${x[0]}" ${x[0]==m[0]?'selected':''}>${L(x[0],x[1])}${x[2]?' · '+x[2]+' J/(g·K)':''}</option>`).join('')}</select>`)}
 ${fld(L('Mass m (g)','Masa m (g)'),inp('lb_m',($('lb_m')||{}).value||'100'))}
 ${fld(L('Specific heat c (J/g·K)','Calor específico c (J/g·K)'),inp('lb_c',m[2]!=null?m[2]:(($('lb_c')||{}).value||'1'),110))}
 ${fld(L('T initial (°C)','T inicial (°C)'),inp('lb_t1',($('lb_t1')||{}).value||'20.0',90))}
 ${fld(L('T final (°C)','T final (°C)'),inp('lb_t2',($('lb_t2')||{}).value||'26.5',90))}
 ${fld(L('Moles reacted n (optional)','Moles que reaccionaron n (opcional)'),inp('lb_n',($('lb_n')||{}).value||'',110))}</div><div id="lb_out"></div></div>`;
 // --- neutralisation prediction ---
 h+=`<div class="card"><h3 style="margin-top:0;text-transform:none;letter-spacing:0;font-size:16px">${L('2 · Predict the temperature rise of a neutralisation','2 · Predecir el aumento de temperatura de una neutralización')}</h3>
 <p class="note" style="margin-top:0">${L(`Strong acid + strong base: H⁺ + OH⁻ → H₂O has ΔH° = ${f3(dh,4)} kJ/mol (computed from this site's own thermodynamic table: ΔH°f H₂O(l) − ΔH°f OH⁻(aq)). Assumptions: dilute solutions, density 1.00 g/mL, c = 4.184 J/(g·K) for the mixture, and no heat lost to the calorimeter, so the real rise is somewhat smaller.`,`Ácido fuerte + base fuerte: H⁺ + OH⁻ → H₂O tiene ΔH° = ${f3(dh,4)} kJ/mol (calculado con la tabla termodinámica de esta misma página: ΔH°f H₂O(l) − ΔH°f OH⁻(aq)). Supuestos: disoluciones diluidas, densidad 1.00 g/mL, c = 4.184 J/(g·K) para la mezcla y sin pérdida de calor al calorímetro, por lo que el aumento real es algo menor.`)}</p>
 <div class="row" style="align-items:flex-end">${fld(L('Volume of acid (mL)','Volumen de ácido (mL)'),inp('np_v1',($('np_v1')||{}).value||'50',90))}${fld(L('Acid conc. (mol/L)','Conc. del ácido (mol/L)'),inp('np_c1',($('np_c1')||{}).value||'1.0',90))}
 ${fld(L('Volume of base (mL)','Volumen de base (mL)'),inp('np_v2',($('np_v2')||{}).value||'50',90))}${fld(L('Base conc. (mol/L)','Conc. de la base (mol/L)'),inp('np_c2',($('np_c2')||{}).value||'1.0',90))}</div><div id="np_out"></div></div>`;
 // --- limiting reactant ---
 const R=LR[lrI],rs=R.r.map(([c,f])=>f);
 if(!lrNums||lrNums.length!=R.r.length)lrNums=R.r.map((x,i)=>lrN[i]||4);
 h+=`<div class="card"><h3 style="margin-top:0;text-transform:none;letter-spacing:0;font-size:16px">${L('3 · Limiting reactant (particle diagram)','3 · Reactivo limitante (diagrama de partículas)')}</h3>
 <div class="bar" id="lr_pick">${LR.map((x,i)=>`<button class="chip ${i==lrI?'on':''}" data-lr="${i}" style="${i==lrI?'background:var(--a);color:var(--bg)':''}">${x.r.map(([c,f])=>(c>1?c+' ':'')+fm(f)).join(' + ')} → ${x.p.map(([c,f])=>(c>1?c+' ':'')+fm(f)).join(' + ')}</button>`).join('')}</div>
 <div class="row" style="align-items:flex-end">${R.r.map(([c,f],i)=>fld(L('Molecules of ','Moléculas/átomos de ')+fm(f)+` (0–20)`,inp('lr_n'+i,lrNums[i],90))).join('')}</div><div id="lr_out"></div></div>`;
 // --- balancing ---
 h+=`<div class="card"><h3 style="margin-top:0;text-transform:none;letter-spacing:0;font-size:16px">${L('4 · Balance the equation','4 · Balancea la ecuación')}</h3>
 <div class="bar">${[0,1,2].map(i=>`<button class="chip" data-bl="${i}" style="${i==bLv?'background:var(--a);color:var(--bg)':''}">${L('Level ','Nivel ')}${i+1}${bScore['l'+i]?' ✓'+bScore['l'+i]:''}</button>`).join('')}</div><div id="bl_box"></div></div>`;
 el.innerHTML=h;
 calc();npred();lrRun();balRender();
 if(keep&&$(keep)&&/^(lb|np|lr)_/.test(keep)&&$(keep).tagName=='INPUT'){const e=$(keep);e.focus();try{e.setSelectionRange(e.value.length,e.value.length)}catch(x){}}
}
function calc(){const o=$('lb_out');if(!o)return;const m=num($('lb_m').value),c=num($('lb_c').value),t1=num($('lb_t1').value),t2=num($('lb_t2').value),n=num($('lb_n').value);
 if([m,c,t1,t2].some(isNaN)||m<=0||c<=0){o.innerHTML=`<p class="note">${L('Enter positive numbers for mass and specific heat, and both temperatures.','Introduce números positivos para la masa y el calor específico, y las dos temperaturas.')}</p>`;return}
 const dp=Math.min(DPOF($('lb_t1').value),DPOF($('lb_t2').value)),dT=+(t2-t1).toFixed(dp),q=m*c*dT,sdT=SIGOF(Math.abs(dT).toFixed(dp)),sf=Math.max(1,Math.min(sigs('lb_m','lb_c'),sdT,4));
 let k=`<div class="kv"><div><small>ΔT</small>${(dT<0?MINUS:'')+Math.abs(dT).toFixed(dp)} K</div><div><small style="text-transform:none">q</small>${SCI(q,sf)} J</div><div><small style="text-transform:none">q</small>${f3(q/1000,sf)} kJ</div>`;
 if(!isNaN(n)&&n>0)k+=`<div><small style="text-transform:none">ΔH = −q/n</small>${f3(-q/1000/n,Math.min(sf,SIGOF($('lb_n').value)))} kJ/mol</div>`;k+='</div>'+sfNote(sf);
 k+=HOW([`ΔT = T₂ − T₁ = ${t2} − ${t1} = ${(dT<0?MINUS:'')+Math.abs(dT).toFixed(dp)} K`,`q = m·c·ΔT = ${m} g × ${c} J/(g·K) × ${(dT<0?MINUS:'')+Math.abs(dT).toFixed(dp)} K = ${SCI(q,sf)} J`,!isNaN(n)&&n>0?L(`ΔH = −q / n: the heat the water gained was lost by the reaction, so the sign flips. ${f3(-q/1000,sf)} kJ / ${n} mol`,`ΔH = −q / n: el calor que ganó el agua lo perdió la reacción, por eso cambia el signo. ${f3(-q/1000,sf)} kJ / ${n} mol`):null,L(`Significant figures: the result keeps ${sf}, the fewest among the mass, the specific heat and ΔT (for a subtraction, ΔT keeps the fewest decimal places).`,`Cifras significativas: el resultado conserva ${sf}, la menor cantidad entre la masa, el calor específico y ΔT (en una resta, ΔT conserva la menor cantidad de decimales).`)],L('Calorimetry model q = m·c·ΔT (OpenStax Chemistry 2e, 5.2).','Modelo de calorimetría q = m·c·ΔT (OpenStax Chemistry 2e, 5.2).'));
 let msg=dT>0?L('The water warmed up: the process released heat to it (exothermic, ΔH < 0).','El agua se calentó: el proceso le cedió calor (exotérmico, ΔH < 0).'):dT<0?L('The water cooled down: the process absorbed heat from it (endothermic, ΔH > 0).','El agua se enfrió: el proceso le absorbió calor (endotérmico, ΔH > 0).'):L('No temperature change, so q = 0.','Sin cambio de temperatura, por lo que q = 0.');
 o.innerHTML=k+`<p class="note">${msg} ${L('A temperature difference in °C equals the difference in K. This ideal model ignores heat absorbed by the container and lost to the air, so real ΔH values are underestimated.','Una diferencia de temperatura en °C es igual a la diferencia en K. Este modelo ideal ignora el calor que absorbe el recipiente y el que se pierde al aire, así que los ΔH reales quedan subestimados.')}</p>`}
function npred(){const o=$('np_out');if(!o)return;const v1=num($('np_v1').value),c1=num($('np_c1').value),v2=num($('np_v2').value),c2=num($('np_c2').value),dh=dHneut();
 if([v1,c1,v2,c2].some(x=>isNaN(x)||x<0)||isNaN(dh)||v1+v2<=0){o.innerHTML=`<p class="note">${L('Enter non-negative volumes and concentrations.','Introduce volúmenes y concentraciones no negativos.')}</p>`;return}
 const n1=v1*c1/1000,n2=v2*c2/1000,n=Math.min(n1,n2),Q=-dh*n*1000,mass=v1+v2,dT=Q/(mass*4.184),lim=n1==n2?L('both (exact neutralisation)','ambos (neutralización exacta)'):n1<n2?L('the acid','el ácido'):L('the base','la base'),exc=Math.abs(n1-n2);
 const sf=Math.min(sigs('np_v1','np_c1','np_v2','np_c2'),4);o.innerHTML=`<div class="kv"><div><small>${L('Moles of H⁺ / OH⁻','Moles de H⁺ / OH⁻')}</small>${f3(n1,sf)} mol / ${f3(n2,sf)} mol</div><div><small>${L('Limiting','Limitante')}</small>${lim}</div><div><small>${L('Heat released','Calor liberado')}</small>${f3(Q/1000,sf)} kJ</div><div><small>ΔT ≈</small>+${f3(dT,sf)} K</div></div>${sfNote(sf)}<p class="note">${exc>0?L(`Leftover ${f3(exc,sf)} mol of the excess reagent stays unreacted. `,`Quedan ${f3(exc,sf)} mol del reactivo en exceso sin reaccionar. `):''}</p>${HOW([L(`Moles: n = V(L) × c. Acid ${v1}/1000 × ${c1} = ${f3(n1,sf)} mol; base ${v2}/1000 × ${c2} = ${f3(n2,sf)} mol`,`Moles: n = V(L) × c. Ácido ${v1}/1000 × ${c1} = ${f3(n1,sf)} mol; base ${v2}/1000 × ${c2} = ${f3(n2,sf)} mol`),L(`Only the smaller amount reacts: n = ${f3(n,sf)} mol`,`Solo reacciona la cantidad menor: n = ${f3(n,sf)} mol`),`Q = n·|ΔH| = ${f3(n,sf)} mol × ${f3(Math.abs(dh),3)} kJ/mol = ${f3(Q/1000,sf)} kJ`,L(`ΔT = Q / (m·c) = ${f3(Q,sf)} J / (${mass} g × 4.184 J/(g·K)) = ${f3(dT,sf)} K, taking 1 mL of solution ≈ 1 g with the specific heat of water`,`ΔT = Q / (m·c) = ${f3(Q,sf)} J / (${mass} g × 4.184 J/(g·K)) = ${f3(dT,sf)} K, tomando 1 mL de disolución ≈ 1 g con el calor específico del agua`)],L('ΔH of neutralisation from the thermodynamic table; model from OpenStax Chemistry 2e, 5.2.','ΔH de neutralización de la tabla termodinámica; modelo de OpenStax Chemistry 2e, 5.2.'))}`}
function lrRun(){const o=$('lr_out');if(!o)return;const R=LR[lrI],ns=R.r.map((x,i)=>Math.round(num(($('lr_n'+i)||{}).value))),bad=ns.some(x=>isNaN(x)||x<0||x>20);
 if(bad){o.innerHTML=`<p class="note">${L('Use whole numbers from 0 to 20.','Usa números enteros de 0 a 20.')}</p>`;return}
 lrNums=ns;const ext=Math.min(...R.r.map(([c],i)=>Math.floor(ns[i]/c))),
  left=R.r.map(([c,f],i)=>ns[i]-c*ext),limI=R.r.map(([c],i)=>ns[i]/c),minR=Math.min(...limI),lims=R.r.map(([c,f],i)=>limI[i]==minR?f:null).filter(Boolean);
 const col=(t,arr)=>`<div style="flex:1;min-width:200px"><div style="color:var(--m);font-size:12px;margin-bottom:4px">${t}</div>${arr.map(([f,n])=>`<div style="margin:4px 0"><b>${fm(f)}</b> × ${n}<br>${dots(f,n)}</div>`).join('')}</div>`;
 o.innerHTML=`<div class="row" style="margin-top:12px;align-items:flex-start">${col(L('Before','Antes'),R.r.map(([c,f],i)=>[f,ns[i]]))}${col(L('After','Después'),[...R.p.map(([c,f])=>[f,c*ext]),...R.r.map(([c,f],i)=>[f,left[i]]).filter(x=>x[1]>0)])}</div>
 <p class="note">${ext==0?L('No complete reaction is possible with these amounts.','Con estas cantidades no puede ocurrir ninguna reacción completa.'):L('Limiting reactant: ','Reactivo limitante: ')+lims.map(fm).join(' & ')+L(`. The reaction runs ${ext} time(s). `,`. La reacción ocurre ${ext} vez/veces. `)}${L('Leftover reactant: ','Reactivo sobrante: ')}${left.map((x,i)=>x>0?x+' '+fm(R.r[i][1]):null).filter(Boolean).join(', ')||L('none','ninguno')}.</p>`}
let bCo=null;
function balRender(){const b=$('bl_box');if(!b)return;const eq=BAL[bLv][bI],tot=eq.r.length+eq.p.length;if(!bCo||bCo.length!=tot)bCo=Array(tot).fill(1);
 const side=(s,off)=>s.map(([f],i)=>`<span style="white-space:nowrap"><input type="number" min="1" max="12" value="${bCo[off+i]}" data-bc="${off+i}" aria-label="${L('Coefficient of','Coeficiente de')} ${f}" style="width:58px;background:var(--s2);color:var(--t);border:1px solid var(--b);border-radius:8px;padding:8px;font:inherit"> <b>${fm(f)}</b></span>`).join(' + ');
 const st=bState(eq,bCo);
 b.innerHTML=`<div style="font-size:17px;line-height:2.4">${side(eq.r,0)} → ${side(eq.p,eq.r.length)}</div>
 <table style="margin-top:8px"><tr><th>${L('Atom','Átomo')}</th><th>${L('Left','Izquierda')}</th><th>${L('Right','Derecha')}</th><th></th></tr>${st.rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[1]==r[2]?'✓':'✗'}</td></tr>`).join('')}</table>
 <p class="note" id="bl_msg">${st.ok?(st.lowest?'✅ '+L('Balanced with the smallest whole-number coefficients.','¡Balanceada con los menores coeficientes enteros!'):'⚠ '+L('Balanced, but you can divide all coefficients by a common factor.','Balanceada, pero puedes dividir todos los coeficientes por un factor común.')):L('Not balanced yet: the same number of each atom must appear on both sides.','Aún no está balanceada: debe haber el mismo número de cada átomo en ambos lados.')}</p>
 <div class="row"><button class="chip" id="bl_next">${L('New equation','Otra ecuación')}</button><button class="chip" id="bl_hint">${L('Show answer','Ver respuesta')}</button></div><div id="bl_ans"></div>`;
 b.querySelectorAll('input[data-bc]').forEach(i=>i.oninput=()=>{bCo[+i.dataset.bc]=Math.max(1,Math.min(12,parseInt(i.value)||1));const s=bState(eq,bCo);
  b.querySelector('table').outerHTML=`<table style="margin-top:8px"><tr><th>${L('Atom','Átomo')}</th><th>${L('Left','Izquierda')}</th><th>${L('Right','Derecha')}</th><th></th></tr>${s.rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[1]==r[2]?'✓':'✗'}</td></tr>`).join('')}</table>`;
  $('bl_msg').textContent=s.ok?(s.lowest?'✅ '+L('Balanced with the smallest whole-number coefficients.','¡Balanceada con los menores coeficientes enteros!'):'⚠ '+L('Balanced, but you can divide all coefficients by a common factor.','Balanceada, pero puedes dividir todos los coeficientes por un factor común.')):L('Not balanced yet: the same number of each atom must appear on both sides.','Aún no está balanceada: debe haber el mismo número de cada átomo en ambos lados.');
  if(s.ok&&s.lowest){const k='l'+bLv,key=bLv+':'+bI;bScore.done=bScore.done||{};if(!bScore.done[key]){bScore.done[key]=1;bScore[k]=Object.keys(bScore.done).filter(x=>x[0]==bLv).length;try{localStorage.setItem('alq-bal',JSON.stringify(bScore))}catch(e){}}}});
 $('bl_next').onclick=()=>{bI=(bI+1)%BAL[bLv].length;bCo=null;balRender()};
 $('bl_hint').onclick=()=>{const co=solve(eq);$('bl_ans').innerHTML=`<p class="note">${co?eqStr(eq,co):''}</p>`}}
function solve(eq){const n=eq.r.length+eq.p.length;let best=null;const co=Array(n).fill(1);
 (function rec(i){if(best)return;if(i==n){const s=bState(eq,co);if(s.ok&&s.lowest)best=co.slice();return}for(let v=1;v<=12&&!best;v++){co[i]=v;rec(i+1)}})(0);return best}
window.labSolve=solve;window.labBAL=BAL;window.labBState=bState;
document.addEventListener('click',e=>{const t=e.target.closest('[data-lr],[data-bl]');if(!t||!$('lbc')||!$('lbc').contains(t))return;
 if(t.dataset.lr!=null){lrI=+t.dataset.lr;lrNums=null;render()}else{bLv=+t.dataset.bl;bI=0;bCo=null;render()}});
document.addEventListener('input',e=>{const id=e.target.id||'';if(!$('lbc')||!$('lbc').contains(e.target))return;
 if(id=='lb_mat'){render()}else if(/^lb_/.test(id))calc();else if(/^np_/.test(id))npred();else if(/^lr_n/.test(id))lrRun()});
document.addEventListener('change',e=>{if(e.target.id=='lb_mat'&&$('lbc'))render()});
hooks.push(render);
render();
})();
