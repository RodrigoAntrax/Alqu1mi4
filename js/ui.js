/* ui.js — compound library, compound mixing (Experiment mode), language hooks. */
// equilibrium constant from ΔG° (thermodynamic limit, standard states): K = exp(−ΔG°/RT). Text is English; DICT translates it.
function kcalc(G,T){const lg=-G*1000/(8.314*T*Math.LN10),v=Math.abs(lg)<3?(Math.pow(10,lg)).toPrecision(2):'10^'+lg.toFixed(1).replace('-','−');
 const sup=v.startsWith('10^')?'10<sup>'+v.slice(3)+'</sup>':v;
 const msg=lg>3?'Favours products (essentially complete)':lg<-3?'Favours reactants (almost no product forms)':'A mixture of reactants and products at equilibrium';
 return {sup,msg,lg}}
function kHTML(G,T){return `<div><small>K (${T} K)</small>${kcalc(G,T).sup}</div>`}
function kNote(G,T){return `<p class="note"><span>${kcalc(G,T).msg}.</span> <span>K = exp(−ΔG°/RT) is the thermodynamic limit at standard state; it says nothing about speed and does not replace the reaction quotient Q at real concentrations.</span></p>`}
Object.assign(DICT,{'Substance A':'Sustancia A','Substance B':'Sustancia B','Substance C (optional)':'Sustancia C (opcional)','Compounds & mixing':'Compuestos y mezclas','Search by name, formula or element…':'Busca por nombre, fórmula o elemento…',
'Acids':'Ácidos','Bases':'Bases','Salts':'Sales','Hydroxides':'Hidróxidos','Molecular compounds':'Compuestos moleculares','Metals':'Metales','Language':'Idioma'});
const ITEMS=[...LIB,...SEL_METALS.map(s=>{const e=EL.find(x=>x.s==s);return {t:'metal',f:s,en:e.n.toLowerCase(),es:nameES(e.n).toLowerCase(),cat:'Metals'}})];
const NORM=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replace(/[^a-z0-9()+-]/g,'');
const keysOf=x=>[x.f,x.en,x.es,...(x.cm?x.cm.split('|'):[])].map(NORM);
const elsOf=x=>{try{return Object.keys(parseF(x.f).el).flatMap(e=>[NORM(e),NORM(N[S.indexOf(e)]||''),NORM(NES[S.indexOf(e)]||'')])}catch(e){return []}};
function search(q,cat){q=NORM(q);return ITEMS.filter(x=>!cat||cat=='All'||x.cat==cat).map(x=>{const k=keysOf(x);let s=0;
 if(!q)s=1;else if(k.includes(q))s=100;else if(k.some(a=>a.startsWith(q)))s=60;else if(k.some(a=>a.includes(q)))s=30;else if(q.length>2&&elsOf(x).includes(q))s=10;return [x,s]}).filter(a=>a[1]>0).sort((a,b)=>b[1]-a[1]).map(a=>a[0])}
const nameOf=x=>L(x.en,x.es),label=x=>x.f+' — '+nameOf(x),cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const fx=v=>!isFinite(v)?'—':(v!==0&&(Math.abs(v)>=1e4||Math.abs(v)<1e-3))?v.toExponential(2).replace('e+','×10^').replace('e-','×10^-').replace(/\^(-?\d+)/,(m,a)=>'<sup>'+a.replace('-','−')+'</sup>'):(+v.toPrecision(3)).toString();
const st=s=>'<span class="st">('+s+')</span>';
const sideC=l=>l.map(x=>(x.c>1?x.c+' ':'')+sub(x.s||x.f)+st(x.st)).join(' + ');
function resolve(txt){if(!txt)return null;const q=NORM(txt.split('—')[0]),all=ITEMS.filter(x=>keysOf(x).includes(q));if(all.length)return all[0];const r=search(txt);return r[0]||null}
// ---------- Experiment: compound mixing ----------
const EV={reaction:T2('Predicted (rule-based)','Predicción (basada en reglas)'),none:T2('Rule-based result','Resultado basado en reglas'),cond:T2('Condition-dependent','Depende de las condiciones'),nodata:T2('Insufficient data','Datos insuficientes')};
function refresh_dl(){$('cclist').innerHTML=ITEMS.map(x=>`<option value="${label(x).replace(/"/g,'')}"></option>`).join('')}
function tempAdvice(H,S){const Tc=H*S>0?H/S*1000:null;if(H<0&&S>=0)return L('Spontaneous at every temperature.','Espontánea a cualquier temperatura.');
 if(H<0)return L(`Spontaneous below ≈ ${Math.round(Tc)} K; above that the reverse is favoured.`,`Espontánea por debajo de ≈ ${Math.round(Tc)} K; por encima se favorece la inversa.`);
 if(S>0)return L(`Spontaneous only above ≈ ${Math.round(Tc)} K.`,`Espontánea solo por encima de ≈ ${Math.round(Tc)} K.`);return L('Never spontaneous at any temperature.','Nunca espontánea a ninguna temperatura.')}
function resultCard(A,B,r){const T=+$('T').value,R_=8.314;let h=`<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><div class="eq" style="margin:0">${sub(A.f)} + ${sub(B.f)}</div>`;
 const cls={reaction:'yes',none:'no',cond:'no',nodata:'no'}[r.status];
 h+=`<span class="tag ${cls}">${{reaction:L('Reaction identified','Reacción identificada'),none:L('No net reaction','Sin reacción neta'),cond:L('Condition-dependent','Depende de las condiciones'),nodata:L('No validated reaction available','Sin reacción validada')}[r.status]}</span></div>`;
 if(r.status!='reaction'){const msg=r.status=='nodata'?L('No validated reaction is available for this combination in the current database.','No hay una reacción validada para esta combinación en la base de datos actual.')+' '+L('This does not mean that no reaction exists; it only means the database has no verified information.','Esto no significa que no exista una reacción; solo que la base de datos no tiene información verificada.'):L(r.why.en,r.why.es);
  return h+`<p style="margin:10px 0 4px">${msg}</p><p class="note">${L('Evidence: ','Evidencia: ')}${L(EV[r.status].en,EV[r.status].es)}</p></div>`}
 const hasIons=r.ion.total.R.length!=r.R.length||r.ion.total.R.some((o,i)=>o.s!=r.R[i]?.f);
 h+=`<div class="eq" style="margin-top:12px">${sideC(r.R)} → ${sideC(r.P)}</div><span class="tag endo">${L(r.type.en,r.type.es)}</span> <span class="tag no">${L(EV.reaction.en,EV.reaction.es)}</span>`;
 const gas=r.P.some(x=>x.st=='g'),ppt=r.P.some(x=>x.st=='s'),wat=r.P.some(x=>x.f=='H2O');
 h+=` ${gas?`<span class="tag exo">${L('Gas formed','Se forma gas')}</span>`:''} ${ppt?`<span class="tag exo">${L('Precipitate','Precipitado')}</span>`:''} ${wat?`<span class="tag yes">${L('Water formed','Se forma agua')}</span>`:''}`;
 h+=`<h3>${L('Ionic equations','Ecuaciones iónicas')}</h3><table><tr><td>${L('Total ionic','Iónica total')}</td><td>${sideC(r.ion.total.R)} → ${sideC(r.ion.total.P)}</td></tr><tr><td>${L('Net ionic','Iónica neta')}</td><td>${sideC(r.ion.net.R)} → ${sideC(r.ion.net.P)}</td></tr></table>`;
 h+=`<h3>${L('Observations','Observaciones')}</h3><p>${L(r.obs.en,r.obs.es)}</p>`;
 h+=`<h3>${L('Reversibility','Reversibilidad')}</h3><p>${r.rev&&r.rev.en?L(r.rev.en,r.rev.es):r.rev?L('Reversible reaction (it can proceed in both directions).','Reacción reversible (puede avanzar en ambos sentidos).'):L('Treated as going to completion under normal conditions.','Se trata como completa en condiciones normales.')}</p>`;
 h+=`<details><summary>${L('Why does this happen?','¿Por qué ocurre?')}</summary><p>${L(r.why.en,r.why.es)}${r.notes?' '+L(r.notes.en,r.notes.es):''}</p></details>`;
 const prod=r.P.filter(x=>x.sol);if(prod.length)h+=`<h3>${L('Solubility (rules)','Solubilidad (reglas)')}</h3><p>${prod.map(x=>sub(x.f)+': '+{s:L('soluble','soluble'),i:L('insoluble','insoluble'),sl:L('slightly soluble','poco soluble')}[x.sol]+(x.ksp?` (Ksp = ${fx(x.ksp)})`:'')).join('; ')}</p>`;
 const th=thermoNet(r.ion.net);h+=`<h3>${L('Thermodynamics','Termodinámica')}</h3>`;
 if(th){const G=th.H-T*th.S/1000;h+=`<div class="kv"><div><small>ΔH°</small>${fx(th.H)} kJ</div><div><small>ΔS°</small>${fx(th.S)} J/K</div><div><small>ΔG° (${T} K)</small>${fx(G)} kJ</div>${kHTML(G,T)}</div>${kNote(G,T)}<p class="note">${tempAdvice(th.H,th.S)} ${L('Computed from the net ionic equation with standard-state data (aqueous ions at 1 M, pH 0 for H⁺). Real conditions differ; spontaneity is not speed.','Calculado con la ecuación iónica neta y datos de estado estándar (iones acuosos a 1 M, pH 0 para H⁺). Las condiciones reales difieren; espontaneidad no es velocidad.')}</p>`}
 else h+=`<p class="note">${L('Thermodynamic data for these species are not available in the database, so no ΔH, ΔS or ΔG is shown.','Los datos termodinámicos de estas especies no están disponibles en la base de datos, por lo que no se muestran ΔH, ΔS ni ΔG.')}</p>`;
 h+=`<p class="note">${L('Sources: ','Fuentes: ')}${SRC.os4}; ${SRC.os14}; ${SRC.os15}.</p></div>`;return h}
function ccRun(){const ins=['ccA','ccB','ccC'].map(i=>resolve($(i).value)).filter(Boolean),o=$('out');o.innerHTML='';
 if(ins.length<2)return pop(L('Select two substances','Selecciona dos sustancias'),L('Type a name or formula (for example NaHCO3 or acetic acid) and choose from the list.','Escribe un nombre o fórmula (por ejemplo NaHCO3 o ácido acético) y elige de la lista.'));
 const pairs=ins.length==2?[[0,1]]:[[0,1],[0,2],[1,2]];o.innerHTML=pairs.map(([i,j])=>resultCard(ins[i],ins[j],predict(ins[i],ins[j]))).join('')+`<p class="note">${L('Educational simulator: no procedures, quantities or operating conditions are given. Alkali and alkaline-earth metals are excluded from the metal list because they react violently with water.','Simulador educativo: no se dan procedimientos, cantidades ni condiciones operativas. Los metales alcalinos y alcalinotérreos se excluyen de la lista de metales porque reaccionan violentamente con el agua.')}</p>`}
const oldGo=go;go=function(k){return mode=='cc'?ccRun(k):oldGo(k)};
const oldM=$('modes').onclick;$('modes').insertAdjacentHTML('beforeend','<button class="chip" data-k="cc">Compounds &amp; mixing</button>');
$('modes').onclick=e=>{const k=e.target.dataset.k;if(!k)return;if(k=='cc'){mode='cc';[...$('modes').children].forEach(b=>b.classList.toggle('on',b.dataset.k==k));$('elsel').style.display='none';$('xsel').style.display='none';$('ccsel').style.display='flex';$('out').innerHTML=''}else{$('ccsel').style.display='none';oldM(e)}};
$('run').onclick=()=>go(0);refresh_dl();
// ---------- Compound library ----------
const CATS=['All','Acids','Bases','Salts','Hydroxides','Molecular compounds'];let cpCat='All',cpSel=null;
function hydro(x){if(x.t!='salt')return null;const sc=['Na+','K+','Ca2+','Ba2+'].includes(x.c),sa=['Cl-','Br-','I-','NO3-','SO42-'].includes(x.a),wa=['CO32-','HCO3-','CH3COO-','PO43-','F-','CrO42-'].includes(x.a);
 if(x.sol=='i')return L('Not applicable (insoluble)','No aplica (insoluble)');if(sc&&sa)return L('Neutral solution (ions of strong acid and strong base)','Disolución neutra (iones de ácido y base fuertes)');
 if(sc&&wa)return L('Basic solution (anion is the conjugate base of a weak acid)','Disolución básica (el anión es la base conjugada de un ácido débil)');if(x.c=='NH4+'&&sa)return L('Acidic solution (NH₄⁺ is a weak acid)','Disolución ácida (el NH₄⁺ es un ácido débil)');
 if(['Fe3+','Al3+','Cu2+','Zn2+'].includes(x.c)&&sa)return L('Acidic solution (hydrated metal ion)','Disolución ácida (ion metálico hidratado)');return L('Not classified here','No clasificado aquí')}
const pK=v=>(-Math.log10(v)).toFixed(2);
function acStep(x,i){const core=ION[x.an].f,H=m=>m<1?'':'H'+(m>1?m:''),ac=x.f=='CH3COOH',ha=ac?'CH3COOH':H(x.n-i)+core,ba=(ac?core:H(x.n-i-1)+core)+'^'+(i+1>1?i+1:'')+'-';return {ha,ba}}
function cpList(){const q=$('cpq').value,r=search(q,cpCat);$('cpl').innerHTML=r.slice(0,60).map(x=>`<div class="card cpi" data-f="${x.f}" style="margin-top:8px;cursor:pointer"><div class="row" style="justify-content:space-between"><div><b>${sub(x.f)}</b> <span class="note">${cap(nameOf(x))}</span></div><span class="tag no">${L(x.cat=='Metals'?'Metals':x.cat,DICT[x.cat])}</span></div></div>`).join('')||`<p class="note">${L('No matches.','Sin resultados.')}</p>`}
const BOND_ION=['MgO','CaO','Al2O3','Fe2O3','NaH','NaHSO4','NaH2PO4','Cu2(OH)2CO3','Na2O2'];
function bondOf(x){if(x.t=='salt'||BOND_ION.includes(x.f))return L('Ionic','Iónico');if(x.f=='SiO2')return L('Covalent network','Red covalente');if(x.t=='acid')return L('Covalent, ionizes in water','Covalente, se ioniza en agua');if(x.t=='base')return L('Ionic','Iónico');return L('Covalent (molecular)','Covalente (molecular)')}
function cpShow(x){cpSel=x;if(!x){$('cpd').innerHTML='';return}let h=`<div class="card"><div class="row" style="align-items:center"><div class="big">${fdisp(x)}</div><div><div style="font-size:20px;font-weight:600">${cap(nameOf(x))}</div>${x.cm?`<div style="color:var(--m)">${L(x.cm.split('|')[0],x.cm.split('|')[1])}</div>`:''}</div></div><div class="kv">`;
 const kv=(a,b)=>h+=`<div><small>${a}</small>${b}</div>`;if(x.t!='metal'&&x.t!='prot'){kv(L('Formula mass','Masa formular'),fmass(x.f).toFixed(2)+' g/mol');kv(L('Category','Categoría'),L(x.cat,DICT[x.cat]));
  kv(L('Bonding','Enlace'),bondOf(x))}
 if(x.t=='salt'){kv(L('Cation','Catión'),sub(ISTR(x.c))+' ('+L(ION[x.c].en,ION[x.c].es)+')');kv(L('Anion','Anión'),sub(ISTR(x.a))+' ('+L(ION[x.a].en,ION[x.a].es)+')');kv(L('Solubility in water','Solubilidad en agua'),{s:L('Soluble','Soluble'),i:L('Insoluble','Insoluble'),sl:L('Slightly soluble','Poco soluble')}[x.sol]);
  kv('Ksp (25 °C)',x.ksp?fx(x.ksp):L('not available','no disponible'));kv(L('Hydrolysis','Hidrólisis'),hydro(x))}
 if(x.t=='acid'){kv(L('Ionizable protons','Protones ionizables'),x.n);kv(L('Strength','Fuerza'),x.strong?L('Strong (first step)','Fuerte (primer paso)'):L('Weak','Débil'));kv(L('Conjugate base (first step)','Base conjugada (primer paso)'),sub(acStep(x,0).ba))}
 if(x.t=='base'){kv(L('Strength','Fuerza'),x.strong?L('Strong','Fuerte'):L('Weak / sparingly soluble','Débil / poco soluble'));if(x.Kb)kv('Kb / pKb',fx(x.Kb)+' / '+pK(x.Kb));kv(L('Conjugate acid','Ácido conjugado'),x.f=='NH3'?sub('NH4^+'):'—')}
 h+='</div>';h+=extraBlock(x);
 if(x.t=='acid'){const ks=x.Ka||[];h+=`<h3>${L('Ionization','Ionización')}</h3><table><tr><th>${L('Step','Paso')}</th><th>${L('Equation','Ecuación')}</th><th>Ka</th><th>pKa</th></tr>`;
  for(let i=0;i<x.n;i++){const s=acStep(x,i),k=ks[i];h+=`<tr><td>${i+1}</td><td>${sub(s.ha)} ${x.strong&&i==0?'→':'⇌'} ${sub('H^+')} + ${sub(s.ba)}</td><td>${k?fx(k):x.strong&&i==0?L('strong','fuerte'):L('n/a','n/d')}</td><td>${k?pK(k):'—'}</td></tr>`}
  h+='</table>';if(KANOTE[x.f])h+=`<p class="note">${KANOTE[x.f]}</p>`}
 if(GEO[x.f]){const g=GEO[x.f];h+=`<details open><summary>${L('Structure and bonding (VSEPR)','Estructura y enlace (VSEPR)')}</summary><div class="kv"><div><small>${L('Electron domains','Dominios electrónicos')}</small>${g.d??L('n/a (diatomic)','n/a (diatómica)')}</div><div><small>${L('Lone pairs (central atom)','Pares libres (átomo central)')}</small>${g.lp}</div><div><small>${L('Molecular geometry','Geometría molecular')}</small>${L(g.g[0],g.g[1])}</div><div><small>${L('Bond angle','Ángulo de enlace')}</small>${g.a}</div><div><small>${L('Hybridization','Hibridación')}</small>${g.h}</div><div><small>${L('Polarity','Polaridad')}</small>${L(g.p[0],g.p[1])}</div><div><small>${L('Intermolecular forces','Fuerzas intermoleculares')}</small>${L(g.i[0],g.i[1])}</div></div></details>`}
 else if(x.t=='salt')h+=`<p class="note">${L('Ionic lattice: no molecular bond angles apply. The ions are held by electrostatic attraction.','Red iónica: no se aplican ángulos de enlace moleculares. Los iones se mantienen por atracción electrostática.')}</p>`;
 
 const rs=ITEMS.filter(o=>o!==x).map(o=>({o,r:predict(x,o)})).filter(a=>a.r.status=='reaction');
 if(!x.nomix)h+=`<details open><summary>${L('Documented reactions (rule-based) with other library substances','Reacciones (basadas en reglas) con otras sustancias de la biblioteca')}</summary>${rs.length?'<table>'+rs.slice(0,10).map(a=>`<tr><td>${sub(x.f)} + ${sub(a.o.f)}</td><td>${sideC(a.r.R)} → ${sideC(a.r.P)}</td></tr>`).join('')+'</table>'+(rs.length>10?`<p class="note">+ ${rs.length-10} ${L('more in the Experiment tab','más en la pestaña Experimento')}</p>`:''):`<p class="note">${L('None found with the current rules.','Ninguna con las reglas actuales.')}</p>`}</details>`;
 if(x.nomix){h+=`<p class="note">${L('Evidence: ','Evidencia: ')}${x.t=='prot'?L('AlphaFold Protein Structure Database (predicted structure) and UniProt','AlphaFold Protein Structure Database (estructura predicha) y UniProt'):L('names and structures follow IUPAC carbohydrate nomenclature; 3D geometry computed with RDKit and checked as described above','nombres y estructuras según la nomenclatura IUPAC de carbohidratos; geometría 3D calculada con RDKit y comprobada como se indica arriba')}</p></div>`;$('cpd').innerHTML=h;return}
 h+=`<div class="row" style="margin-top:12px"><button class="chip" id="cpuse">${L('Use in Experiment','Usar en Experimento')}</button></div><p class="note">${L('Evidence: ','Evidencia: ')}${x.t=='acid'||x.t=='base'||x.ksp?L('Supported by academic source','Respaldado por fuente académica'):L('Rule-based classification','Clasificación basada en reglas')} · ${SRC.os14}; ${SRC.os15}; ${SRC.c210}</p></div>`;
 $('cpd').innerHTML=h;$('cpuse').onclick=()=>{$('ccA').value=label(x);tab('ex');$('modes').querySelector('[data-k=cc]').click()}}
$('cpq').oninput=cpList;$('cpl').onclick=e=>{const c=e.target.closest('.cpi');if(!c)return;cpShow(ITEMS.find(x=>x.f==c.dataset.f));$('cpd').scrollIntoView({behavior:'smooth',block:'nearest'})};
$('cpg').innerHTML=CATS.map(k=>`<button class="chip${k==cpCat?' on':''}" data-k="${k}">${k}</button>`).join('');
$('cpg').onclick=e=>{const k=e.target.dataset.k;if(!k)return;cpCat=k;[...$('cpg').children].forEach(b=>b.classList.toggle('on',b.dataset.k==k));cpList()};cpList();
// ---------- language ----------
document.querySelectorAll('#lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
hooks.push(()=>{draw();crDraw();refresh_dl();cpList();cpShow(cpSel);if(mode=='cc'&&$('out').innerHTML)ccRun()});
