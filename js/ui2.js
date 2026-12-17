/* ui2.js — connected knowledge system: element sheets, reaction library, universal search, molar-mass
   calculator, study tools and glossary. Entities are linked with data-go attributes (el:, cp:, rx:, gl:). */
Object.assign(DICT,{'Reactions':'Reacciones','Calculator':'Calculadora','Study':'Estudio','Glossary':'Glosario'});Object.values(FAM).forEach(([e,s])=>DICT[e]=s);
const isMetalCat=c=>['Alkali metal','Alkaline earth','Transition metal','Post-transition metal','Lanthanide','Actinide'].includes(c);
const cname=c=>L(c,DICT[c]);
const PROG=(()=>{try{return JSON.parse(localStorage.getItem('jc-progress'))}catch(e){return null}})()||{fc:{},quiz:{},seen:{el:[],cp:[],rx:[],gl:[]}};
const saveP=()=>{try{localStorage.setItem('jc-progress',JSON.stringify(PROG))}catch(e){}};
const seen=(k,id)=>{const a=PROG.seen[k];if(!a.includes(id)){a.push(id);saveP()}};
const go_=(type,id)=>`data-go="${type}:${String(id).replace(/"/g,'')}"`;
const chip=(type,id,label)=>`<button class="chip" ${go_(type,id)}>${label}</button>`;
const eltName=E=>L(E.n,nameES(E.n)),eltAlt=E=>L(nameES(E.n),E.n);
// ---------- reactions: unified library ----------
const REACTIONS=[],CLS={syn:['Synthesis','Síntesis'],dec:['Decomposition','Descomposición'],sd:['Single displacement','Desplazamiento simple'],dd:['Double displacement','Doble desplazamiento'],comb:['Combustion','Combustión'],neu:['Neutralization','Neutralización'],ppt:['Precipitation','Precipitación'],redox:['Oxidation–reduction','Oxidación–reducción'],ab:['Acid–base','Ácido–base'],gas:['Gas-forming','Formación de gas']};
const GASK=['H2','O2','N2','F2','Cl2','CO2','SO2','NO','NO2','CO','NH3','HCl','HF','HBr','HI','H2S','CH4','C2H6','C3H8','C2H4'],LIQK=['Br2','H2O','CS2','Hg'];
const spk=(k,c)=>{const m=k.match(/^(.*)\((aq|s|l|g)\)$/);return {f:m?m[1]:k,st:m?m[2]:(GASK.includes(k)?'g':LIQK.includes(k)?'l':'s'),c}};
const SRCES={'OpenStax Chemistry 2e, Ch. 14 (acids/bases) and Appendices H–I':'OpenStax Chemistry 2e, cap. 14 (ácidos y bases) y apéndices H–I','OpenStax Chemistry 2e, Ch. 4 (solubility rules, reaction types)':'OpenStax Chemistry 2e, cap. 4 (reglas de solubilidad, tipos de reacción)','OpenStax Chemistry 2e, Ch. 15 and Appendix J (solubility products)':'OpenStax Chemistry 2e, cap. 15 y apéndice J (productos de solubilidad)','ATcT v1.228 (Argonne), enthalpies of formation':'ATcT v1.228 (Argonne), entalpías de formación'},srcT=x=>L(x,SRCES[x]||x);
const libBy=f=>LIB.find(x=>x.f==f);
const spName=(f)=>{const x=libBy(f);return x?[x.en,x.es]:[f,f]};
const XES={ab:['Fuerte ácido + base fuerte (HCl + NaOH)','Ácido estomacal + bicarbonato (antiácido)','El bicarbonato neutraliza una base fuerte','El carbonato amortigua un ácido','Tampón de fosfato: capta H⁺','El amoníaco amortigua un ácido (NH₃ → NH₄⁺)','Antiácido: CaCO₃ + 2 H⁺'],rx:['Zn + Cu²⁺ (pila de Daniell)','Fe + Cu²⁺','Cu + 2 Ag⁺','Mg + 2 H⁺ (metal en ácido)','Zn + 2 H⁺','Cu + 2 H⁺ (no hay reacción)'],bio:['Respiración aerobia: glucosa + O₂','Catalasa: 2 H₂O₂ → 2 H₂O + O₂','Tampón bicarbonato: HCO₃⁻ + H⁺ → CO₂ + H₂O']};
const EVD={'H|O':['Fuel cells and rocket fuel','Pilas de combustible y combustible de cohetes'],'C|O':['Burning fuels, charcoal, and the CO₂ you exhale','Combustión de combustibles, carbón y el CO₂ que exhalas'],'Fe|O':['Rusting of iron and steel','Oxidación (herrumbre) del hierro y el acero'],'Cl|Na':['Making table salt; classic demonstration','Formación de sal de mesa; demostración clásica'],
 'Ag|S':['Tarnish on silverware','Deslustre de la platería'],'Mg|O':['Camera flashes and fireworks (historic)','Flashes fotográficos y fuegos artificiales (históricos)'],'N|O':['Formed in lightning and engines','Se forma en los rayos y en los motores'],'Al|O':['The protective film on aluminium','La película protectora del aluminio'],
 'NaHCO3+CH3COOH':['Baking soda and vinegar “volcano”; leavening in baking','“Volcán” de bicarbonato y vinagre; esponjado en repostería'],'CaCO3+CH3COOH':['Vinegar dissolving chalk or limescale','Vinagre disolviendo tiza o sarro'],'HCl+NaHCO3':['Antacids neutralising stomach acid','Antiácidos que neutralizan el ácido gástrico'],'AgNO3+NaCl':['Classic test for chloride ions','Prueba clásica de iones cloruro'],
 'Zn|CuSO4':['The idea behind the Daniell battery','La idea de la pila de Daniell'],'Na2CO3+CaCl2':['Hard-water scale and water softening','Sarro del agua dura y ablandamiento del agua']};
function build(){
 R.forEach((r,i)=>{const Rr=r[2].map(([c,k])=>spk(k,c)),Pp=r[3].map(([c,k])=>spk(k,c)),cls=['syn','redox'];if(r[0]=='O'||r[1]=='O'){if(/burn|flame/i.test(r[4]))cls.push('comb')}
  const pf=Pp[0].f,nm=spName(pf);REACTIONS.push({id:'e'+i,src:'el',R:Rr,P:Pp,cls,n:['Synthesis of '+nm[0],'Síntesis de '+nm[1]],obs:[r[4]],pre:[r[5]],why:[r[6]],bd:r[7]||null,th:spTh(r[2],r[3]),sig:[r[0],r[1]].sort().join('|')})});
 const xc={ab:[['neu','ab'],['ab','gas'],['ab'],['ab'],['ab'],['neu','ab'],['ab','gas']],rx:[['sd','redox'],['sd','redox'],['sd','redox'],['sd','redox'],['sd','redox'],['sd','redox']],bio:[['comb','redox'],['dec','redox'],['ab','gas']]};
 ['ab','rx','bio'].forEach(g=>X[g].forEach((r,i)=>{const Rr=r[2].map(([c,k])=>spk(k,c)),Pp=r[3].map(([c,k])=>spk(k,c));REACTIONS.push({id:g+i,src:'x',R:Rr,P:Pp,cls:xc[g][i],n:[r[0],XES[g][i]],obs:[r[4]],pre:[r[5]],why:[r[6]],th:spTh(r[2],r[3]),sig:''})}));
 const EX=[['NaHCO3','CH3COOH'],['HCl','NaOH'],['HCl','Mg(OH)2'],['HNO3','KOH'],['HCl','NH3'],['HCl','Na2CO3'],['HCl','CaCO3'],['CH3COOH','CaCO3'],['HCl','CH3COONa'],['AgNO3','NaCl'],['Na2CO3','CaCl2'],['BaCl2','Na2SO4'],['Pb(NO3)2','KI'],['CuSO4','NaOH'],['FeCl3','NaOH'],['NH4Cl','NaOH'],['H2SO4','Ba(OH)2'],['Zn','CuSO4'],['Mg','HCl'],['Zn','HCl'],['Fe','CuSO4'],['Cu','AgNO3'],['HCl','NaHCO3']];
 EX.forEach(([a,b],i)=>{const A=libBy(a)||ITEMS.find(x=>x.f==a),B=libBy(b)||ITEMS.find(x=>x.f==b),r=predict(A,B);if(r.status!='reaction')return;
  const m={neut:['neu','ab'],gas:['ab','gas'],ppt:['ppt','dd'],sd:['sd','redox'],pt:['ab'],amm:['ab','gas'],hw:['ab']}[r.kind]||['ab'];const nm=x=>[cap(x.en),cap(x.es)];
  REACTIONS.push({id:'c'+i,src:'cc',R:r.R,P:r.P,cls:m,n:[nm(A)[0]+' + '+B.en,nm(A)[1]+' + '+B.es],obs:[r.obs.en,r.obs.es],pre:null,why:[r.why.en,r.why.es],th:thermoNet(r.ion.net),ion:r.ion,sig:a+'+'+b,note:r.notes?[r.notes.en,r.notes.es]:null})})}
function spTh(Rr,Pp){const s=(L_,i)=>L_.reduce((t,[c,k])=>t+c*SP[k][i],0);try{return {H:s(Pp,0)-s(Rr,0),S:s(Pp,1)-s(Rr,1)}}catch(e){return null}}
build();
const rxName=r=>L(r.n[0],r.n[1]),rxH=r=>rxName(r).replace(/([A-Z][a-z]?|\))(\d+)/g,'$1<sub>$2</sub>'),rxTxt=a=>a?L(a[0],a[1]||(typeof ESX!=='undefined'&&ESX[a[0]])||DICT[a[0]]||a[0]):'';
// ---------- explanation of what happens at the molecular level ----------
const HOMO={H2:'H–H',O2:'O=O',N2:'N≡N',F2:'F–F',Cl2:'Cl–Cl',Br2:'Br–Br',I2:'I–I'};
function kindOf(s){if(HOMO[s.f])return 'homo';let el;try{el=parseF(s.f).el}catch(e){return 'mol'}const sy=Object.keys(el);
 if(/\^/.test(s.f))return 'ionaq';if(sy.length==1)return isMetalCat(elOfSym(sy[0]).cat)?'metal':'netw';if(s.ions&&s.st=='aq')return 'ionaq';return sy.some(x=>isMetalCat(elOfSym(x).cat))?'ionic':'mol'}
function oxSet(f){let o=null;try{o=oxOf(f)}catch(e){}if(o)return o;const x=(typeof LIB!=='undefined')&&LIB.find(q=>q.f==f);if(x&&x.t=='salt'&&x.c&&x.a){try{const a=oxOf(ISTR(x.c)),b=oxOf(ISTR(x.a));if(a&&b)return Object.assign({},a,b)}catch(e){}}return null}
function redoxInfo(Rr,Pp){const m={};let unk=false;const add=(L_,side)=>L_.forEach(s=>{const o=oxSet(s.f);if(!o){unk=true;return}for(const e in o){(m[e]=m[e]||{R:new Set(),P:new Set()})[side].add(o[e])}});add(Rr,'R');add(Pp,'P');
 const ch=[];for(const e in m){const a=[...m[e].R],b=[...m[e].P];if(!a.length||!b.length)continue;if(a.length==b.length&&a.every(v=>b.includes(v)))continue;
  const mnR=Math.min(...a),mxR=Math.max(...a),mnP=Math.min(...b),mxP=Math.max(...b);
  if(mxP>mxR||(mxP>mnR&&a.length==1))ch.push({e,a:mnR,b:mxP});if(mnP<mnR||(mnP<mxR&&a.length==1))ch.push({e,a:mxR,b:mnP})}
 ch.unk=unk;return ch}
function explain(r){const out=[];const Rr=r.R,Pp=r.P;
 const nb=[...new Set(Rr.map(s=>{const k=kindOf(s);return k=='homo'?[`${HOMO[s.f]} `+L('bonds in','enlaces en')+' '+sub(s.f),'']:k=='metal'?[L('metallic bonding in solid ','enlace metálico en ')+sub(s.f),'']:k=='netw'?[L('covalent bonds within solid ','enlaces covalentes dentro del sólido ')+sub(s.f),'']:k=='ionic'?[L('ionic lattice of ','red iónica de ')+sub(s.f),'']:k=='ionaq'?[L('none (ions of ','ninguno (iones de ')+sub(s.f)+L(' are already separate)',' ya están separados)'),'']:[L('covalent bonds in ','enlaces covalentes en ')+sub(s.f),'']}).map(a=>a[0]))];
 const nf=[...new Set(Pp.map(s=>{const k=kindOf(s);return k=='homo'?`${HOMO[s.f]} `+L('bonds in','enlaces en')+' '+sub(s.f):k=='metal'?L('metallic bonding in solid ','enlace metálico en ')+sub(s.f):k=='netw'?L('covalent bonds within solid ','enlaces covalentes dentro del sólido ')+sub(s.f):k=='ionic'?L('ionic bonds (lattice) in ','enlaces iónicos (red) en ')+sub(s.f):k=='ionaq'?L('ions of ','iones de ')+sub(s.f)+L(' dissolved and hydrated',' disueltos e hidratados'):L('covalent bonds in ','enlaces covalentes en ')+sub(s.f)}))];
 out.push([L('Bonds broken','Enlaces que se rompen'),nb.join('; ')]);out.push([L('Bonds formed','Enlaces que se forman'),nf.join('; ')]);
 const cnt={};Rr.forEach(s=>{const e=parseF(s.f).el;for(const k in e)cnt[k]=(cnt[k]||0)+e[k]*s.c});
 out.push([L('Atoms rearranged','Átomos que se reorganizan'),L('The same atoms regroup (conserved: ','Los mismos átomos se reagrupan (se conservan: ')+Object.entries(cnt).map(([k,v])=>v+' '+k).join(', ')+')']);
 const ch=redoxInfo(Rr,Pp);
 if(ch.length){const ox=ch.filter(c=>c.b>c.a),rd=ch.filter(c=>c.b<c.a);out.push([L('Electron transfer','Transferencia de electrones'),L('Yes: electrons move from the oxidised to the reduced species.','Sí: los electrones pasan de la especie que se oxida a la que se reduce.')]);
  if(ox.length)out.push([L('Oxidation','Oxidación'),ox.map(c=>`${c.e}: ${oxStr(c.a)} → ${oxStr(c.b)} (${L('loses','pierde')} ${(c.b-c.a)} e⁻ ${L('per atom','por átomo')})`).join('; ')]);
  if(rd.length)out.push([L('Reduction','Reducción'),rd.map(c=>`${c.e}: ${oxStr(c.a)} → ${oxStr(c.b)} (${L('gains','gana')} ${(c.a-c.b)} e⁻ ${L('per atom','por átomo')})`).join('; ')])}
 else if(ch.unk)out.push([L('Electron transfer','Transferencia de electrones'),L('Oxidation numbers could not be determined automatically for every species here, so redox is not classified.','No se pudieron determinar automáticamente los números de oxidación de todas las especies, por lo que no se clasifica como redox.')]);
 else out.push([L('Electron transfer','Transferencia de electrones'),L('No oxidation number changes, so it is not a redox reaction (it involves proton transfer or ion exchange).','No cambia ningún número de oxidación, por lo que no es una reacción redox (hay transferencia de protones o intercambio de iones).')]);
 if(Pp.some(s=>s.st=='s')&&Rr.some(s=>s.st=='aq'))out.push([L('Precipitate','Precipitado'),L('A solid product forms from dissolved ions.','Se forma un producto sólido a partir de iones disueltos.')]);
 if(Pp.some(s=>s.st=='g')&&!Rr.some(s=>s.st=='g'&&Pp.some(q=>q.f==s.f)))out.push([L('Gas','Gas'),L('A gaseous product is released.','Se libera un producto gaseoso.')]);
 if(r.th)out.push([L('Energy','Energía'),r.th.H<0?L(`Releases heat: ΔH° = ${fx(r.th.H)} kJ/mol (exothermic).`,`Libera calor: ΔH° = ${fx(r.th.H)} kJ/mol (exotérmica).`):L(`Absorbs heat: ΔH° = ${fx(r.th.H)} kJ/mol (endothermic).`,`Absorbe calor: ΔH° = ${fx(r.th.H)} kJ/mol (endotérmica).`)]);
 return out}
const CONCEPTS={redox:['oxidation','reduction','oxnum'],ab:['acid','base'],neu:['neutral','acid','base'],ppt:['precip','solub'],syn:['ionic','covalent'],comb:['oxidation'],gas:['acid'],sd:['oxidation','reduction'],dec:['oxidation'],dd:['solub']};
// ---------- reaction tab ----------
let rxFilter='All',rxCur=null;
function rxLink(s){const f=s.f,x=ITEMS.find(i=>i.f==f);if(x)return chip('cp',f,sub(f));try{const sy=Object.keys(parseF(f).el);if(sy.length==1)return chip('el',elOfSym(sy[0]).z,sub(f))}catch(e){}return sub(f)}
function rxList(){const L_=REACTIONS.filter(r=>rxFilter=='All'||r.cls.includes(rxFilter));
 $('rxl').innerHTML=L_.map(r=>`<div class="card cpi" ${go_('rx',r.id)} style="margin-top:8px;cursor:pointer"><div class="row" style="justify-content:space-between"><div><b>${rxH(r)}</b><div class="note" style="margin:2px 0 0">${sideC(r.R)} → ${sideC(r.P)}</div></div><div>${r.cls.map(c=>`<span class="tag no">${L(CLS[c][0],CLS[c][1])}</span>`).join(' ')}</div></div></div>`).join('')||`<p class="note">${t('none')}</p>`;
 $('rxn').textContent=L_.length+' / '+REACTIONS.length}
function rxShow(id){const r=REACTIONS.find(x=>x.id==id);rxCur=id;if(!r){$('rxd').innerHTML='';return}seen('rx',id);const T=298;
 let h=`<div class="card"><div class="eq" style="margin:0 0 8px">${rxH(r)}</div><div class="eq">${sideC(r.R)} → ${sideC(r.P)}</div>${r.cls.map(c=>`<span class="tag endo" ${go_('rxc',c)} style="cursor:pointer">${L(CLS[c][0],CLS[c][1])}</span>`).join(' ')}`;
 h+=`<div class="kv"><div><small>${t('reactants')}</small>${r.R.map(s=>rxLink(s)).join(' + ')}</div><div><small>${t('products')}</small>${r.P.map(s=>rxLink(s)).join(' + ')}</div></div>`;
 if(r.ion)h+=`<h3>${t('ionic')}</h3><table><tr><td>${t('totalIonic')}</td><td>${sideC(r.ion.total.R)} → ${sideC(r.ion.total.P)}</td></tr><tr><td>${t('netIonic')}</td><td>${sideC(r.ion.net.R)} → ${sideC(r.ion.net.P)}</td></tr></table>`;
 h+=`<h3>${t('molecular')}</h3><table>${explain(r).map(a=>`<tr><td style="white-space:nowrap">${a[0]}</td><td>${a[1]}</td></tr>`).join('')}</table>`;
 h+=`<details open><summary>${t('whyHappens')}</summary><p>${rxTxt(r.why)}${r.note?' '+rxTxt(r.note):''}</p></details>`;
 h+=`<h3>${t('conditions')}</h3><p>${rxTxt(r.obs)}${r.pre?' <b>'+t('precautions')+':</b> '+rxTxt(r.pre):''}</p>`;
 if(r.bd){const br=r.bd.br.reduce((s,x)=>s+x[1]*x[2],0),fm=r.bd.fm.reduce((s,x)=>s+x[1]*x[2],0);h+=`<p class="note">${t('bondEst')}: ${br} − ${fm} = ${NUM(br-fm,4)} kJ/mol (${r.bd.br.map(x=>x[2]+'×'+x[0]).join(', ')} → ${r.bd.fm.map(x=>x[2]+'×'+x[0]).join(', ')})</p>`}
 const ev=EVD[r.sig];if(ev)h+=`<h3>${t('everyday')}</h3><p>${L(ev[0],ev[1])}</p>`;
 if(r.th){const G=r.th.H-T*r.th.S/1000;h+=`<h3>${t('thermo')}</h3><div class="kv"><div><small>ΔH°</small>${fx(r.th.H)} kJ/mol</div><div><small>ΔS°</small>${fx(r.th.S)} J/(mol·K)</div><div><small>ΔG° (298 K)</small>${fx(G)} kJ/mol</div>${kHTML(G,298)}</div>${kNote(G,298)}${thermoHOW(r.th.H,r.th.S,298,1)}<p class="note">${tempAdvice(r.th.H,r.th.S)} ${t('thermoNote')}</p>`}
 else h+=`<h3>${t('thermo')}</h3><p class="note">${t('noThermo')}</p>`;
 const cc=[...new Set(r.cls.flatMap(c=>CONCEPTS[c]||[]))];h+=`<h3>${t('concepts')}</h3><div class="row">${cc.map(c=>chip('gl',c,L(GLOS.find(g=>g[0]==c)[1],GLOS.find(g=>g[0]==c)[2]))).join('')}</div>`;
 h+=`<p class="note">${t('evidence')}: ${r.src=='cc'?t('predRule'):t('academicEx')} · ${srcT(SRC.os4)}; ${srcT(SRC.os14)}</p></div>`;$('rxd').innerHTML=h}
function rxRender(){$('rxc').innerHTML=`<div class="bar" id="rxf">${['All',...Object.keys(CLS)].map(k=>`<button class="chip${k==rxFilter?' on':''}" data-k="${k}">${k=='All'?t('all'):L(CLS[k][0],CLS[k][1])}</button>`).join('')}</div><div class="note" id="rxn"></div><div id="rxl"></div><div id="rxd" style="margin-top:16px"></div>`;
 $('rxf').onclick=e=>{const k=e.target.dataset.k;if(!k)return;rxFilter=k;rxRender();rxShow(rxCur)};rxList();if(rxCur)rxShow(rxCur)}
// ---------- element sheet ----------
let curZ=null,curTab='model';
const relComp=sym=>ITEMS.filter(x=>{try{return x.t=='metal'?x.f==sym:!!parseF(x.f).el[sym]}catch(e){return false}});
const relRx=sym=>REACTIONS.filter(r=>[...r.R,...r.P].some(s=>{try{return !!parseF(s.f).el[sym]}catch(e){return false}}));
const ETABS=['model','gen','conf','prop','app','comp','rxn'];
function boxHtml(l,c){return boxes(l,c).map((v,i)=>`<span class="bx" title="n,l=${l}, ml=${i-l}">${v==0?'':v==1?'↑':'↑↓'}</span>`).join('')}
function elBody(E){const z=E.z,c=config(z),ab=abbrev(z);let h='';
 if(curTab=='model')h+=atomPanel(z);
 if(curTab=='gen'){h+=`<div class="kv"><div><small>${t('atomicNo')}</small>${z}</div><div><small>${t('atomicMass')}</small>${E.m} u</div><div><small>${t('groupPeriod')}</small>${E.g} / ${E.p}</div><div><small>${t('block')}</small>${E.bl}</div><div><small>${t('classif')}</small>${cname(E.cat)}</div><div><small>${t('state')}</small>${cname(E.st)}</div><div><small>${t('valenceE')}</small>${valence(z)}</div></div>`;
  h+=`<div class="row" style="margin-top:14px"><button class="chip" id="useA">${t('useA')}</button><button class="chip" id="useB">${t('useB')}</button></div>`}
 if(curTab=='conf'){const nv=config(z,true);
  h+=`<div class="kv"><div><small>${t('fullCfg')}</small>${cstr(c.sub,1)}</div><div><small>${t('abbrCfg')}</small>${ab.core?'['+S[ab.core-1]+'] ':''}${cstr(ab.rest,1)}</div><div><small>${t('shellDist')}</small>${shells(z).join(', ')}</div><div><small>${t('valenceE')}</small>${valence(z)}</div><div><small>${t('unpaired')}</small>${unpaired(z)}</div><div><small>${t('magnet')}</small>${unpaired(z)?t('para'):t('dia')}</div></div>`;
  if(c.exception)h+=`<p class="note"><b>${t('exception')}</b> ${t('excText')} <span class="st">${t('naive')}: ${cstr(nv.sub,1)}</span></p>`;
  if(c.predicted)h+=`<p class="note">${t('predictedCfg')}</p>`;
  if(EL[z-1].g>=3&&EL[z-1].g<=12)h+=`<p class="note">${t('valNote')}</p>`;
  if(EL[z-1].g==='—'&&z!=2)h+=`<p class="note">${t('valNoteF')}</p>`;
  h+=`<h3>${t('orbDiag')}</h3><div class="orb">${ORDER.filter(([n,l])=>c.sub.some(s=>s[0]==n&&s[1]==l)).map(([n,l])=>{const k=c.sub.find(s=>s[0]==n&&s[1]==l)[2];return `<div class="ob"><b>${n}${LS[l]}</b>${boxHtml(l,k)}<span class="st">${k}/${2*(2*l+1)}</span></div>`}).join('')}</div><p class="note">${t('hundPauli')}</p>`;
  h+=`<h3>${t('moller')}</h3><div class="moller">${[1,2,3,4,5,6,7].map(n=>`<div class="mr"><span class="st">n=${n}</span>${[0,1,2,3].filter(l=>l<n&&(l<2||(l==2&&n<=6)||(l==3&&n<=5))).map(l=>{const s=c.sub.find(q=>q[0]==n&&q[1]==l),k=s?s[2]:0,cap_=2*(2*l+1);return `<button class="sub ${k==cap_?'full':k?'part':''}" data-sub="${n},${l}">${n}${LS[l]}<sup>${k}</sup></button>`}).join('')}</div>`).join('')}</div><div class="note" id="osub">${t('clickSub')}</div><p class="note">${t('order')}: ${ORDER.slice(0,19).map(([n,l])=>n+LS[l]).join(' → ')}</p>`}
 if(curTab=='prop'){const x=ELX[z]||{},k=v=>v==null?t('nodata'):`${v} K (${(v-273.15).toFixed(1)} °C)`;
  h+=`<div class="kv"><div><small>${t('names')}</small>${eltName(E)} / ${eltAlt(E)}</div><div><small>${t('atomicMass')}</small>${E.m} u</div><div><small>${t('electroneg')}</small>${E.en?E.en:t('nodata')}</div><div><small>${t('state')}</small>${cname(E.st)}</div><div><small>${t('density')}</small>${x.d!=null?x.d+' g/cm³':t('nodata')}</div><div><small>${t('mp')}</small>${k(x.mp)}</div><div><small>${t('bp')}</small>${k(x.bp)}</div><div><small>${t('oxStates')}</small>${x.ox?x.ox.map(oxStr).join(', '):t('nodata')}</div><div><small>${t('radAt')}</small>${x.rad!=null?x.rad+' pm':t('nodata')}</div><div><small>${t('radCov')}</small>${x.cov!=null?x.cov+' pm':t('nodata')}</div><div><small>${t('ie1')}</small>${x.ie!=null?x.ie+' eV':t('nodata')}</div><div><small>${t('eaff')}</small>${x.ea!=null?x.ea+' eV':t('nodata')}</div></div>${z>=104?`<p class="note">${t('predictedCfg')}</p>`:''}<p class="note">${t('propSrc')}</p>`}
 if(curTab=='app'){h+=APP[z]?`<p>${L(APP[z][0],APP[z][1])}</p>`:`<p class="note">${t('noApp')}</p>`}
 if(curTab=='comp'){const cs=relComp(E.s);h+=cs.length?`<div class="row">${cs.map(x=>chip('cp',x.f,sub(x.f)+' · '+cap(nameOf(x)))).join('')}</div>`:`<p class="note">${t('none')}</p>`}
 if(curTab=='rxn'){const rs=relRx(E.s);h+=rs.length?rs.map(r=>`<div class="card cpi" ${go_('rx',r.id)} style="margin-top:8px;cursor:pointer"><b>${rxH(r)}</b><div class="note" style="margin:2px 0 0">${sideC(r.R)} → ${sideC(r.P)}</div></div>`).join(''):`<p class="note">${t('none')}</p>`}
 return h}
function elSheet(z,tb){const E=EL[z-1];curZ=z;if(tb)curTab=tb;seen('el',z);
 $('detail').innerHTML=`<div class="row" style="align-items:center"><div class="big">${E.s}</div><div><div style="font-size:20px;font-weight:600">${eltName(E)}</div><div style="color:var(--m)">${eltAlt(E)} · ${cname(E.cat)}</div></div></div><div class="bar" style="margin-top:12px" id="etabs">${ETABS.map(k=>`<button class="chip${k==curTab?' on':''}" data-etab="${k}">${t('tab_'+k)}</button>`).join('')}</div><div id="ebody">${elBody(E)}</div>`;
 $('etabs').onclick=e=>{const k=e.target.dataset.etab;if(!k)return;curTab=k;elSheet(curZ)};
 const an=$('atomAnim');if(an)an.onchange=()=>{atomAnim=an.checked;$('atomsvg').innerHTML=atomSVG(z,atomAnim)};
 const a=$('useA'),b=$('useB');if(a){a.onclick=()=>{$('A').value=E.s;tab('ex');$('modes').querySelector('[data-k=el]').click()};b.onclick=()=>{$('B').value=E.s;tab('ex');$('modes').querySelector('[data-k=el]').click()}}}
info=function(e){elSheet(e.z)};
function subInfo(n,l){const c=config(curZ).sub.find(s=>s[0]==n&&s[1]==l),k=c?c[2]:0;$('osub').innerHTML=`<b>${n}${LS[l]}</b>: n = ${n}, l = ${l}, m<sub>l</sub> = ${-l}…${l} (${2*l+1} ${t('orbitals')}), ${t('capacity')} ${2*(2*l+1)} e⁻, ${t('occupancy')} ${k}${k&&boxes(l,k).filter(v=>v==1).length?`, ${boxes(l,k).filter(v=>v==1).length} ${t('unpairedE')}`:''}`}
// ---------- compound sheet extras ----------
function extraBlock(x){seen('cp',x.f);let h='';const el=(()=>{if(x.t=='prot')return [];try{return Object.keys(parseF(x.f).el)}catch(e){return x.t=='metal'?[x.f]:[]}})();
 if(el.length)h+=`<h3>${t('elements')}</h3><div class="row">${el.map(s=>chip('el',elOfSym(s).z,s+' · '+eltName(elOfSym(s)))).join('')}</div>`;
 h+=`<div class="kv">`;const kv=(a,b)=>{if(b)h+=`<div><small>${a}</small>${b}</div>`};kv(t('family'),x.fam?L(FAM[x.fam][0],FAM[x.fam][1]):'');kv(t('sysName'),cap(nameOf(x)));kv(t('tradName'),x.cm?L(x.cm.split('|')[0],x.cm.split('|')[1]):'');kv(t('structF'),x.sf?sub(x.sf).replace(/[0-9]/g,d=>d):'');
 if(x.mp!=null||x.bp!=null){kv(t('mpC'),x.mp!=null?x.mp+' °C':'');kv(t('bpC'),x.bp!=null?x.bp+' °C':'')}h+='</div>';
 if(x.use)h+=`<h3>${t('uses')}</h3><p>${L(x.use[0],x.use[1])}</p>`;if(x.safe)h+=`<h3>${t('safety')}</h3><p>${L(x.safe[0],x.safe[1])}</p>`;
 const rs=REACTIONS.filter(r=>[...r.R,...r.P].some(s=>s.f==x.f));if(rs.length)h+=`<h3>${t('inRx')}</h3><div class="row">${rs.slice(0,8).map(r=>chip('rx',r.id,rxH(r))).join('')}</div>`;h+=x.t=='prot'?protBlock(x):m3block(x);return h}
const _cpShow=cpShow;cpShow=function(x){m3idx=0;m3hold();_cpShow(x);if(x)m3bind(x)};
// compound filters by family
let cpFam='All',cpOrg='All';
cpList=function(){const q=$('cpq').value,r=search(q,'All').filter(x=>(cpFam=='All'||x.fam==cpFam)&&(cpOrg=='All'||(cpOrg=='org'?x.org:!x.org&&x.t!='metal')));
 $('cpl').innerHTML=r.slice(0,60).map(x=>`<div class="card cpi" ${go_('cp',x.f)} style="margin-top:8px;cursor:pointer"><div class="row" style="justify-content:space-between"><div><b>${fdisp(x)}</b> <span class="note">${cap(nameOf(x))}</span></div><span class="tag no">${x.fam?L(FAM[x.fam][0],FAM[x.fam][1]):t('metal')}</span></div></div>`).join('')||`<p class="note">${t('none')}</p>`}
function cpChips(){const fams=[...new Set(LIB.map(x=>x.fam))];$('cpg').innerHTML=`<button class="chip${cpOrg=='All'?' on':''}" data-o="All">${t('all')}</button><button class="chip${cpOrg=='inorg'?' on':''}" data-o="inorg">${t('inorganic')}</button><button class="chip${cpOrg=='org'?' on':''}" data-o="org">${t('organic')}</button> `+fams.map(f=>`<button class="chip${f==cpFam?' on':''}" data-f="${f}">${L(FAM[f][0],FAM[f][1])}</button>`).join('')}
$('cpg').onclick=e=>{if(e.target.dataset.o){cpOrg=e.target.dataset.o;cpFam='All'}else if(e.target.dataset.f)cpFam=cpFam==e.target.dataset.f?'All':e.target.dataset.f;else return;cpChips();cpList()};
$('cpq').oninput=cpList;$('cpl').onclick=null;cpChips();cpList();
// ---------- glossary ----------
let glCur=null;
function glRender(){
 if(!$('glq')){$('glc').innerHTML=`<input id="glq" autocomplete="off" style="width:100%;background:var(--s2);color:var(--t);border:1px solid var(--b);border-radius:8px;padding:10px 12px;font:inherit"><div class="row" style="margin-top:12px;align-items:flex-start"><div id="glt" style="flex:1;min-width:200px"></div><div id="gld" style="flex:2;min-width:240px"></div></div>`;$('glq').oninput=glRender}
 $('glq').placeholder=t('searchGl');
 const q=NORM($('glq').value),terms=GLOS.filter(g=>!q||NORM(g[1]+g[2]+g[3]+g[4]).includes(q)).sort((a,b)=>L(a[1],a[2]).localeCompare(L(b[1],b[2]),lang));
 $('glt').innerHTML=terms.map(g=>`<div><button class="chip" style="margin:3px 0" ${go_('gl',g[0])}>${cap(L(g[1],g[2]))}</button></div>`).join('');
 glShow(glCur||terms[0]&&terms[0][0],1)}
function glShow(id,quiet){const g=GLOS.find(x=>x[0]==id);glCur=id;if(!g||!$('gld'))return;if(!quiet)seen('gl',id);$('gld').innerHTML=`<div class="card" style="margin-top:0"><div style="font-size:20px;font-weight:600">${cap(L(g[1],g[2]))}</div><div class="note">${cap(L(g[2],g[1]))}</div><p>${L(g[3],g[4])}</p><h3>${t('related')}</h3><div class="row">${g[5].map(r=>{const o=GLOS.find(x=>x[0]==r);return chip('gl',r,cap(L(o[1],o[2])))}).join('')}</div></div>`}
// ---------- molar mass calculator ----------
function calcRun(){let s=($('clq').value||'').trim(),o=$('clo');if(!s){o.innerHTML='';return}
 const err=m=>{o.innerHTML=`<div class="card"><span class="tag exo">${t('invalid')}</span><p>${m}</p></div>`};
 const SUP={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-'};
 s=s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+[⁺⁻]|[⁺⁻]/g,m=>'^'+[...m].map(c=>SUP[c]).join('')).replace(/\[/g,'(').replace(/\]/g,')').replace(/−/g,'-');
 let chg='';const mc=s.match(/^(.*?)(\^\d*[+\-]|[+\-])$/);
 if(mc){if(mc[2][0]!='^'&&/\d\d$/.test(mc[1]))return err(t('errCharge'));chg=mc[2].replace('^','');s=mc[1]}
 const parts=s.replace(/\s+/g,'').split(/[·•*.]/).filter(x=>x!==''||false);if(!parts.length||/[^A-Za-z0-9()·•*.\[\]]/.test(s.replace(/\s+/g,'')))return err(t('errChars'));
 let depth=0;for(const ch of s){if(ch=='(')depth++;if(ch==')')depth--;if(depth<0)return err(t('errParen'))}if(depth)return err(t('errParen'));
 const tot={};
 for(let p of parts){let k=1;const m=p.match(/^(\d+)(.*)$/);if(m&&parts.length>1){k=+m[1];p=m[2]}if(!p||/^\d/.test(p))return err(t('errStart'));
  if(/^[a-z]/.test(p)||/\(\)/.test(p)||/\([^A-Za-z]/.test(p))return err(t('errCase'));
  const sy=p.match(/[A-Z][a-z]?/g)||[];const bad=sy.find(e=>!ATM[e]);if(bad)return err(t('errElem',bad));
  let f;try{f=parseF(p)}catch(e){return err(t('errCase'))}for(const e in f.el)tot[e]=(tot[e]||0)+f.el[e]*k}
 const rows=Object.entries(tot),sum_=rows.reduce((t_,[e,n])=>t_+n*ATM[e],0);
 const x=ITEMS.find(i=>NORM(i.f)==NORM(s));
 o.innerHTML=`<div class="card"><div class="eq">${sub(s.replace(/[·.*]/g,'·'))}${chg?`<sup>${chg.replace(/^1/,'').replace('-','−')}</sup>`:''}</div>${chg?`<p class="note">${t('ionNote')}</p>`:''}${x?`<p>${chip('cp',x.f,cap(nameOf(x)))}</p>`:''}<div class="kv"><div><small>${L('Molar mass','Masa molar')}</small><b>${sum_.toFixed(3)} g/mol</b></div></div><details class="how"><summary>${L('How was this calculated?','¿Cómo se calculó?')}</summary><table><tr><th>${t('element')}</th><th>${t('atoms')}</th><th>${t('atomicMass')} (u)</th><th>${t('contrib')}</th></tr>${rows.map(([e,n])=>`<tr><td>${chip('el',elOfSym(e).z,e+' · '+eltName(elOfSym(e)))}</td><td>${n}</td><td>${ATM[e]}</td><td>${(n*ATM[e]).toFixed(3)}</td></tr>`).join('')}</table><p>${t('operation')}: ${rows.map(([e,n])=>`${n} × ${ATM[e]}`).join(' + ')} = <b>${sum_.toFixed(3)} g/mol</b></p><p class="note">${L('Each contribution is atoms × atomic mass; the total keeps 3 decimals because the atomic masses are given to 3 or more.','Cada aporte es átomos × masa atómica; el total conserva 3 decimales porque las masas atómicas tienen 3 o más.')}</p></details><p class="note">${t('massSrc')}</p></div>`}
// ---------- universal search ----------
const lev=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>[i,...Array(b.length).fill(0)]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1));return d[a.length][b.length]};
let IDX=null;
function buildIdx(){IDX=[];EL.forEach(e=>IDX.push({ty:'el',id:e.z,k:[e.s,e.n,nameES(e.n),String(e.z)].map(NORM),ti:()=>`${e.s} · ${eltName(e)}`,su:()=>cname(e.cat)}));
 ITEMS.forEach(x=>IDX.push({ty:'cp',id:x.f,k:keysOf(x),ti:()=>`${x.t=='prot'?x.f:sub(x.f)} · ${cap(nameOf(x))}`,su:()=>x.fam?L(FAM[x.fam][0],FAM[x.fam][1]):t('metal')}));
 REACTIONS.forEach(r=>IDX.push({ty:'rx',id:r.id,k:[...r.n,...r.R.map(s=>s.f),...r.P.map(s=>s.f)].map(NORM),ti:()=>rxH(r),su:()=>r.cls.map(c=>L(CLS[c][0],CLS[c][1])).join(', ')}));
 GLOS.forEach(g=>IDX.push({ty:'gl',id:g[0],k:[g[1],g[2]].map(NORM),ti:()=>cap(L(g[1],g[2])),su:()=>t('concept')}));
 Object.keys(CLS).forEach(c=>IDX.push({ty:'rxc',id:c,k:CLS[c].map(NORM),ti:()=>L(CLS[c][0],CLS[c][1]),su:()=>t('rxFamily')}));
 [['econfig',['configuracion electronica','electron configuration','moller','serrucho']]].forEach(([id,ks])=>IDX.push({ty:'gl',id,k:ks.map(NORM),ti:()=>cap(L('electron configuration','configuración electrónica')),su:()=>t('concept')}))}
function gsearch(){const q=NORM($('gq').value),box=$('gr');if(!q){box.innerHTML='';box.style.display='none';return}if(!IDX)buildIdx();
 const hits=IDX.map(e=>{let s=0;if(e.k.includes(q))s=100;else if(e.k.some(a=>a.startsWith(q)))s=60;else if(q.length>2&&e.k.some(a=>a.includes(q)))s=30;return [e,s]}).filter(a=>a[1]).sort((a,b)=>b[1]-a[1]);
 const G={el:t('elements'),cp:t('compounds'),rx:t('reactions'),rxc:t('rxFamily'),gl:t('concepts')};let h='';
 for(const ty of ['el','cp','rx','rxc','gl']){const L_=hits.filter(a=>a[0].ty==ty).slice(0,5);if(L_.length)h+=`<div class="gh">${G[ty]}</div>`+L_.map(a=>`<div class="gi" ${go_(ty,a[0].id)}>${a[0].ti()}<span>${a[0].su()}</span></div>`).join('')}
 if(!h){const sug=IDX.map(e=>[e,Math.min(...e.k.filter(a=>Math.abs(a.length-q.length)<=2).map(a=>lev(q,a)),9)]).filter(a=>a[1]<=2).sort((a,b)=>a[1]-b[1]).slice(0,5);
  h=`<div class="gh">${t('noMatch')}</div>`+(sug.length?`<div class="gh">${t('didYouMean')}</div>`+sug.map(a=>`<div class="gi" ${go_(a[0].ty,a[0].id)}>${a[0].ti()}<span>${a[0].su()}</span></div>`).join(''):'')}
 box.innerHTML=h;box.style.display='block'}
let gt=null;$('gq').oninput=()=>{clearTimeout(gt);gt=setTimeout(gsearch,80)};$('gq').onfocus=gsearch;document.addEventListener('click',e=>{if(!e.target.closest('.gs'))$('gr').style.display='none'});
// ---------- global navigation ----------
function openElement(z){tab('pt');sel=z;draw();elSheet(z);$('detail').scrollIntoView({behavior:'smooth',block:'nearest'})}
function openCompound(f){const x=ITEMS.find(i=>i.f==f);if(!x)return;tab('cp');cpShow(x);$('cpd').scrollIntoView({behavior:'smooth',block:'nearest'})}
function openReaction(id){tab('rx');rxShow(id);$('rxd').scrollIntoView({behavior:'smooth',block:'nearest'})}
function openConcept(id){tab('gl');glRender();glShow(id);}
document.addEventListener('click',e=>{const el=e.target.closest('[data-go]');if(el){const [ty,id]=el.dataset.go.split(':');$('gr').style.display='none';
  if(ty=='el')openElement(+id);else if(ty=='cp')openCompound(id);else if(ty=='rx')openReaction(id);else if(ty=='gl')openConcept(id);else if(ty=='rxc'){rxFilter=id;tab('rx');rxRender()}return}
 const sb=e.target.closest('[data-sub]');if(sb){const [n,l]=sb.dataset.sub.split(',').map(Number);subInfo(n,l)}});
// ---------- study: flashcards, quizzes, progress ----------
let stView='home',deckId=null,card=0,flip=false,quiz=null;
const DECKS={sym:{t:['Symbols and names','Símbolos y nombres'],n:()=>EL.length,f:i=>`<span class="big">${EL[i].s}</span>`,b:i=>`${eltName(EL[i])} (${eltAlt(EL[i])}) · Z = ${EL[i].z}`},
 cat:{t:['Families and blocks','Familias y bloques'],n:()=>EL.length,f:i=>`${EL[i].s} · ${eltName(EL[i])}`,b:i=>`${cname(EL[i].cat)} · ${t('block')} ${EL[i].bl} · ${t('groupPeriod')} ${EL[i].g}/${EL[i].p}`},
 cfg:{t:['Electron configurations','Configuraciones electrónicas'],n:()=>EL.length,f:i=>`${EL[i].s} · ${eltName(EL[i])} (Z = ${EL[i].z})`,b:i=>{const a=abbrev(i+1);return `${cstr(config(i+1).sub,1)}<br>${a.core?'['+S[a.core-1]+'] ':''}${cstr(a.rest,1)}${config(i+1).exception?'<br><span class="st">'+t('exception')+'</span>':''}`}},
 cmp:{t:['Compounds: formula and name','Compuestos: fórmula y nombre'],n:()=>LIB.length,f:i=>`<span class="big">${sub(LIB[i].f)}</span>`,b:i=>`${cap(nameOf(LIB[i]))} · ${L(FAM[LIB[i].fam][0],FAM[LIB[i].fam][1])}`},
 con:{t:['Concepts','Conceptos'],n:()=>GLOS.length,f:i=>cap(L(GLOS[i][1],GLOS[i][2])),b:i=>L(GLOS[i][3],GLOS[i][4])}};
const pick=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
function weakHTML(){const m=PROG.miss||{},ks=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,5);if(!ks.length)return '';const lab=k=>k.startsWith('rx_')?(CLS[k.slice(3)]?L(CLS[k.slice(3)][0]+' reactions','Reacciones de '+CLS[k.slice(3)][1].toLowerCase()):k):RVLAB[k]?L(RVLAB[k][0],RVLAB[k][1]):k;return `<div class="rvg" style="margin-top:12px"><div class="rvh"><b>${L('Your weakest topics so far','Tus temas más débiles hasta ahora')}</b></div><div class="row">${ks.map(([k,v])=>`<span class="tag no">${lab(k)} · ${v}</span>`).join(' ')}</div></div>`}
function stRender(){const c=$('stc');
 if(stView=='home'){const qs=Object.entries(PROG.quiz),fcs=Object.keys(DECKS);
  c.innerHTML=`<div class="card" style="margin-top:0"><h3 style="margin-top:0">${t('flashcards')}</h3><div class="row">${fcs.map(d=>{const k=(PROG.fc[d]||{}).known||[];return `<button class="chip" data-deck="${d}">${L(DECKS[d].t[0],DECKS[d].t[1])} · ${k.length}/${DECKS[d].n()}</button>`}).join('')}</div></div>
  <div class="card"><h3 style="margin-top:0">${t('quizzes')}</h3><div class="row"><button class="chip on" data-quiz="mix">🎲 ${L('Mixed quiz','Cuestionario mixto')}</button>${['el','cfg','cls','rxn','nom','prop'].map(q=>`<button class="chip" data-quiz="${q}">${t('q_'+q)}</button>`).join('')}</div><p class="note" style="margin-bottom:0">${L('10 questions, 4 options each. You get feedback after every answer and a review plan at the end.','10 preguntas con 4 opciones cada una. Recibes retroalimentación tras cada respuesta y un plan de repaso al final.')}</p>${weakHTML()}</div>
  <div class="card"><h3 style="margin-top:0">${t('progress')}</h3><table><tr><th>${t('topic')}</th><th>${t('score')}</th><th></th></tr>${qs.length?qs.map(([k,v])=>`<tr><td>${k=='mix'?L('Mixed quiz','Cuestionario mixto'):t('q_'+k)}</td><td>${v.ok}/${v.n} (${Math.round(v.ok/v.n*100)}%)</td><td>${v.ok/v.n<0.7?`<span class="tag no">${t('review')}</span>`:`<span class="tag yes">OK</span>`}</td></tr>`).join(''):`<tr><td colspan="3" class="note">${t('noProgress')}</td></tr>`}</table>
  <p class="note">${t('studied')}: ${PROG.seen.el.length} ${t('elements').toLowerCase()}, ${PROG.seen.cp.length} ${t('compounds').toLowerCase()}, ${PROG.seen.rx.length} ${t('reactions').toLowerCase()}, ${PROG.seen.gl.length} ${t('concepts').toLowerCase()}. ${t('localOnly')}</p><button class="chip" id="stReset">${t('reset')}</button></div>`;
  c.querySelectorAll('[data-deck]').forEach(b=>b.onclick=()=>{deckId=b.dataset.deck;card=0;flip=false;stView='deck';stRender()});c.querySelectorAll('[data-quiz]').forEach(b=>b.onclick=()=>startQuiz(b.dataset.quiz));
  $('stReset').onclick=()=>{if(!confirm(L('Reset all study progress on this device?','¿Borrar todo el progreso de estudio en este dispositivo?')))return;PROG.fc={};PROG.quiz={};PROG.miss={};PROG.seen={el:[],cp:[],rx:[],gl:[]};saveP();stRender()}}
 else if(stView=='deck'){const D=DECKS[deckId],pr=PROG.fc[deckId]=PROG.fc[deckId]||{known:[],review:[]},order=D.order=D.order||shuf([...Array(D.n()).keys()]),i=order[card%order.length];
  c.innerHTML=`<div class="row"><button class="chip" id="stBack">← ${t('back')}</button><span class="note">${L(D.t[0],D.t[1])} · ${card%order.length+1}/${order.length} · ${t('known')} ${pr.known.length}</span></div><div class="card fc" id="fcard" style="min-height:160px;display:flex;align-items:center;justify-content:center;text-align:center;cursor:pointer;font-size:18px">${flip?D.b(i):D.f(i)}</div><p class="note">${t('flipHint')}</p><div class="row"><button class="go" id="fcKnow">${t('knewIt')}</button><button class="chip" id="fcRev">${t('reviewAgain')}</button></div>`;
  $('stBack').onclick=()=>{stView='home';stRender()};$('fcard').onclick=()=>{flip=!flip;stRender()};
  const nxt=ok=>{pr.known=pr.known.filter(x=>x!=i);pr.review=pr.review.filter(x=>x!=i);(ok?pr.known:pr.review).push(i);saveP();card++;flip=false;stRender()};$('fcKnow').onclick=()=>nxt(1);$('fcRev').onclick=()=>nxt(0)}
 else if(stView=='quiz')quizRender()}
function mkOpts(correct,pool,n=4){const o=new Set([correct]);for(const p of shuf(pool)){if(o.size>=n)break;o.add(p)}return shuf([...o])}
const CLSQ=['acid','base','salt','mol'];
function genQ0(topic){
 if(topic=='el'){const e=pick(EL),ans=eltName(e);return {q:`${t('qSym')} <b>${e.s}</b>?`,opts:mkOpts(ans,EL.map(eltName)),ans,ex:`${e.s} = ${eltName(e)} (Z = ${e.z}, ${t('groupPeriod')} ${e.g}/${e.p}, ${cname(e.cat)}).`,z:e.z}}
 if(topic=='cfg'){const z=pick([...Object.keys(EXC).map(Number).filter(z=>z<104),...Array.from({length:36},(_,i)=>i+3)]),E=EL[z-1],a=abbrev(z),f=(zz)=>{const b=abbrev(zz);return (b.core?'['+S[b.core-1]+'] ':'')+cstr(b.rest)},ans=f(z),nv=config(z,true),ab=abbrev(z);
  const naive=(()=>{const c=nv;const nc=NOBLE.filter(n=>n<z).pop();const core=nc?config(nc).sub:[];return (nc?'['+S[nc-1]+'] ':'')+cstr(c.sub.filter(s=>!core.some(q=>q[0]==s[0]&&q[1]==s[1])))})();
  const pool=[...new Set([naive,f(Math.max(3,z-1)),f(Math.min(118,z+1)),f(Math.min(118,z+2)),f(Math.max(3,z-2)),f(Math.min(118,z+3))])].filter(x=>x!=ans);
  return {q:`${t('qCfg')} <b>${E.s}</b> (${eltName(E)}, Z = ${z})?`,opts:mkOpts(ans,pool),ans,ex:`${t('exFill')} ${ORDER.slice(0,12).map(([n,l])=>n+LS[l]).join(' → ')}… ${t('exTotal')} ${z} e⁻: ${cstr(config(z).sub)}.${config(z).exception?' '+t('excText')+' ('+t('naive')+': '+cstr(nv.sub)+')':''}`,z}}
 if(topic=='cls'){const pool=LIB.filter(x=>x.t=='acid'&&x.f!='H2CO3'||x.t=='base'&&x.f!='NH3'||x.t=='salt'&&x.a!='OH-'||['CH4','C2H6','C2H4','C2H5OH','(CH3)2CO','C6H6'].includes(x.f)),x=pick(pool),k=x.t,lab={acid:t('cAcid'),base:t('cBase'),salt:t('cSalt'),mol:t('cMol')};
  const ex={acid:t('exAcid'),base:t('exBase'),salt:t('exSalt',sub(ISTR(x.c||'Na+')),sub(ISTR(x.a||'Cl-'))),mol:t('exMol')}[k];return {q:`${t('qCls')} <b>${sub(x.f)}</b> (${cap(nameOf(x))})?`,opts:CLSQ.map(c=>lab[c]),ans:lab[k],ex,noShuffle:true,f:x.f,kind:k}}
 if(topic=='rxn'){const r=pick(REACTIONS.filter(r=>r.cls.length)),a=r.cls[0],lab=c=>L(CLS[c][0],CLS[c][1]),ans=lab(a);return {q:`${t('qRx')}<div class="eq">${sideC(r.R)} → ${sideC(r.P)}</div>`,opts:mkOpts(ans,['syn','dec','sd','dd','comb','neu','ppt','ab'].filter(c=>!r.cls.includes(c)).map(lab)),ans,ex:explain(r).slice(2,5).map(a=>a[0]+': '+a[1]).join(' '),rid:r.id,kind:a}}
 if(topic=='nom'){const NP=LIB.filter(x=>['acid','base','salt'].includes(x.t)||x.fam=='Oxides'),x=pick(NP),ans=cap(nameOf(x));return {q:`${t('qNom')} <b>${sub(x.f)}</b>?`,opts:mkOpts(ans,NP.filter(y=>y.t==x.t||Math.random()<.3).map(y=>cap(nameOf(y)))),ans,ex:x.t=='salt'?t('exNomSalt',cap(L(ION[x.c].en,ION[x.c].es)),L(ION[x.a].en,ION[x.a].es),ans):t('exNom',ans),f:x.f,kind:x.t}}
 const e=pick(EL.filter(e=>e.z<=86)),kind=pick(['block','val','mag']);
 if(kind=='block'){const ans=e.bl;return {q:`${t('qBlock')} <b>${e.s}</b>?`,opts:['s','p','d','f'],ans,ex:`${e.s}: ${t('exBlock')} ${cstr(config(e.z).sub)} → ${ans}.`,noShuffle:true,kind:'block',z:e.z}}
 if(kind=='val'){const ans=String(valence(e.z));return {q:`${t('qVal')} <b>${e.s}</b>?`,opts:mkOpts(ans,['1','2','3','4','5','6','7','8','10','12']),ans,ex:`${e.s}: ${cstr(config(e.z).sub)} → ${ans}.`,kind:'val',z:e.z}}
 const u=unpaired(e.z),ans=String(u);return {q:L(`How many unpaired electrons does <b>${e.s}</b> have in its ground state?`,`¿Cuántos electrones desapareados tiene <b>${e.s}</b> en su estado fundamental?`),opts:mkOpts(ans,['0','1','2','3','4','5','6','7']),ans,ex:`${e.s}: ${cstr(config(e.z).sub)} → ${u} ${t('unpairedE')} (${(u?t('para'):t('dia')).toLowerCase()}).`,kind:'mag',z:e.z}}
// Each question carries what to review if it is missed: a concept (grouping key + label) and links.
const RVLAB={el:['Element symbols and names','Símbolos y nombres de los elementos'],cfg:['Electron configuration (Aufbau, Pauli, Hund)','Configuración electrónica (Aufbau, Pauli, Hund)'],
 acid:['Acids','Ácidos'],base:['Bases and hydroxides','Bases e hidróxidos'],salt:['Salts (cation + anion)','Sales (catión + anión)'],mol:['Molecular compounds','Compuestos moleculares'],
 nom:['Nomenclature','Nomenclatura'],block:['Blocks of the periodic table (s, p, d, f)','Bloques de la tabla periódica (s, p, d, f)'],val:['Valence electrons','Electrones de valencia'],mag:['Unpaired electrons and magnetism (Hund’s rule)','Electrones desapareados y magnetismo (regla de Hund)']};
const RVGL={el:['atom'],cfg:['econfig','aufbau','pauli','hund'],acid:['acid'],base:['base'],salt:['ionic','solub'],mol:['covalent','molecule'],nom:['ion','cation','anion'],block:['econfig','orbital'],val:['valence'],mag:['hund','econfig']};
function genQ(topic){const tp=topic=='mix'?pick(['el','cfg','cls','rxn','nom','prop']):topic,Q=genQ0(tp);Q.tp=tp;
 let k;if(tp=='el')k='el';else if(tp=='cfg')k='cfg';else if(tp=='cls')k=Q.kind;else if(tp=='nom')k='nom';else if(tp=='rxn')k='rx_'+Q.kind;else k=Q.kind;
 const lab=k.startsWith('rx_')?[CLS[Q.kind][0]+' reactions','Reacciones de '+CLS[Q.kind][1].toLowerCase()]:RVLAB[k];
 const gl=k.startsWith('rx_')?(CONCEPTS[Q.kind]||[]):(RVGL[k]||[]);
 const go=Q.z?['el',Q.z,EL[Q.z-1].s+' · '+eltName(EL[Q.z-1])]:Q.f?['cp',Q.f,sub(Q.f)]:Q.rid?['rx',Q.rid,rxName(REACTIONS.find(r=>r.id==Q.rid)).replace(/([A-Z][a-z]?|\))(\d+)/g,'$1<sub>$2</sub>')]:null;
 Q.rv={k,lab,gl,go};
 // always exactly four options
 if(Q.opts.length<4){const extra=shuf(EL.map(eltName));while(Q.opts.length<4&&extra.length){const x=extra.pop();if(!Q.opts.includes(x))Q.opts.push(x)}}
 if(Q.opts.length>4){const rest=Q.opts.filter(o=>o!=Q.ans);Q.opts=shuf([Q.ans,...rest.slice(0,3)])}
 return Q}
function newQs(topic){const out=[],seenQ=new Set();let tries=0;while(out.length<10&&tries<80){tries++;const Q=genQ(topic),key=Q.q.replace(/<[^>]+>/g,'');if(seenQ.has(key))continue;seenQ.add(key);out.push(Q)}return out}
function startQuiz(topic,qs){quiz={topic,i:0,ok:0,qs:qs||newQs(topic),log:[],done:false,ans:null};stView='quiz';stRender();scrollQuiz()}
function scrollQuiz(){const c=$('stc');if(c&&c.getBoundingClientRect().top<0)c.scrollIntoView({block:'start'})}
const qTitle=tp=>tp=='retry'?L('Review: missed questions','Repaso: preguntas falladas'):tp=='mix'?L('Mixed quiz','Cuestionario mixto'):t('q_'+tp);
function quizRender(){const c=$('stc'),n=quiz.qs.length;
 if(quiz.done){quizResult(c);return}
 const Q=quiz.qs[quiz.i],pct=Math.round(quiz.i/n*100);
 c.innerHTML=`<div class="qhead"><button class="chip" id="qHome">← ${t('back')}</button><span class="note">${qTitle(quiz.topic)}</span><span class="qcount">${L('Question','Pregunta')} ${quiz.i+1} ${L('of','de')} ${n} · ✓ ${quiz.ok}</span></div>
 <div class="qbar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${quiz.i}" aria-label="${L('Progress','Progreso')}"><i style="width:${pct}%"></i></div>
 <div class="card qcard"><p class="qq">${Q.q}</p><div class="qopts" role="group" aria-label="${L('Answer options','Opciones de respuesta')}">${Q.opts.map((o,j)=>`<button class="qo" data-j="${j}"><span class="ql">${'ABCD'[j]}</span><span>${o}</span></button>`).join('')}</div><div id="qfb" aria-live="polite"></div></div>`;
 $('qHome').onclick=()=>{if(quiz.i>0&&!confirm(L('Leave this quiz? Your answers so far will be lost.','¿Salir del cuestionario? Se perderán las respuestas de este intento.')))return;stView='home';stRender()};
 c.querySelectorAll('.qo').forEach(b=>b.onclick=()=>{if(quiz.ans!==null)return;const o=Q.opts[+b.dataset.j],ok=o==Q.ans;quiz.ans=o;if(ok)quiz.ok++;
  quiz.log.push({Q,chosen:o,ok});
  c.querySelectorAll('.qo').forEach(x=>{x.disabled=true;const v=Q.opts[+x.dataset.j];if(v==Q.ans)x.classList.add('right');else if(v==o)x.classList.add('wrongc')});
  $('qfb').innerHTML=`<div class="qmsg ${ok?'ok':'bad'}"><b>${ok?'✓ '+L('Correct!','¡Correcto!'):'✗ '+L('Incorrect','Incorrecto')}</b>${ok?'':` <span>${t('correctIs')}: <b>${Q.ans}</b></span>`}</div><p class="note qex">${Q.ex}</p><button class="go" id="qNext">${quiz.i==n-1?L('See results','Ver resultados'):L('Next question','Siguiente pregunta')} →</button>`;
  const nb=$('qNext');nb.focus({preventScroll:true});if(nb.getBoundingClientRect().bottom>innerHeight)nb.scrollIntoView({block:'nearest',behavior:'smooth'});
  nb.onclick=()=>{quiz.ans=null;if(quiz.i==n-1)quiz.done=true;else quiz.i++;quizRender();scrollQuiz()}})}
function quizResult(c){const n=quiz.qs.length,pct=Math.round(quiz.ok/n*100),bad=quiz.log.filter(x=>!x.ok);
 if(quiz.done===true){if(quiz.topic!='retry'){const tp=quiz.topic,v=PROG.quiz[tp]=PROG.quiz[tp]||{n:0,ok:0};v.n+=n;v.ok+=quiz.ok}
  PROG.miss=PROG.miss||{};bad.forEach(x=>{const k=x.Q.rv.k;PROG.miss[k]=(PROG.miss[k]||0)+1});saveP();quiz.done='saved'}
 const grade=pct>=90?L('Excellent','Excelente'):pct>=70?L('Good — a few things to review','Bien: hay algunas cosas por repasar'):pct>=50?L('On the way — review the topics below','Vas avanzando: repasa los temas de abajo'):L('Needs review — start with the topics below','Necesitas repasar: empieza por los temas de abajo');
 // group misses by concept
 const G={};bad.forEach(x=>{const r=x.Q.rv;(G[r.k]=G[r.k]||{lab:r.lab,gl:r.gl,go:[],n:0}).n++;if(r.go&&!G[r.k].go.some(g=>g[0]==r.go[0]&&g[1]==r.go[1]))G[r.k].go.push(r.go)});
 const groups=Object.values(G).sort((a,b)=>b.n-a.n);
 const glChip=id=>{const g=GLOS.find(x=>x[0]==id);return g?chip('gl',id,'📖 '+cap(L(g[1],g[2]))):''};
 c.innerHTML=`<div class="qhead"><button class="chip" id="qHome">← ${t('back')}</button><span class="note">${qTitle(quiz.topic)}</span></div>
 <div class="card qres"><div class="qscore ${pct>=70?'ok':pct>=50?'mid':'bad'}" role="img" aria-label="${pct}%"><b>${pct}%</b><small>${quiz.ok} / ${n}</small></div><div><h3 style="margin:0 0 4px">${t('finished')}</h3><p style="margin:0">${grade}.</p><p class="note" style="margin:6px 0 0">${L('Correct','Correctas')}: ${quiz.ok} · ${L('Incorrect','Incorrectas')}: ${bad.length}</p></div></div>
 ${bad.length?`<div class="card"><h3 style="margin-top:0">${L('What to review','Qué repasar')}</h3><p class="note" style="margin-top:0">${L('Built from your incorrect answers, most-missed topic first.','Generado a partir de tus respuestas incorrectas; primero el tema con más errores.')}</p>${groups.map(g=>`<div class="rvg"><div class="rvh"><b>${L(g.lab[0],g.lab[1])}</b><span class="tag no">${g.n} ${g.n==1?L('error','error'):L('errors','errores')}</span></div><div class="row">${g.gl.map(glChip).join('')}${g.go.map(x=>chip(x[0],x[1],x[2])).join('')}</div></div>`).join('')}</div>
 <div class="card"><h3 style="margin-top:0">${L('Questions you missed','Preguntas que fallaste')} (${bad.length})</h3>${bad.map((x,i)=>`<div class="qmiss"><p class="qq" style="font-size:15px;margin:0 0 6px">${i+1}. ${x.Q.q}</p><p style="margin:2px 0"><span class="tag exo">${L('Your answer','Tu respuesta')}</span> ${x.chosen}</p><p style="margin:2px 0"><span class="tag yes">${L('Correct answer','Respuesta correcta')}</span> ${x.Q.ans}</p><p class="note" style="margin:6px 0 0">${x.Q.ex}</p></div>`).join('')}</div>`
 :`<div class="card"><p style="margin:0">🎉 ${L('No mistakes — nothing to review in this quiz.','Sin errores: no hay nada que repasar en este cuestionario.')}</p></div>`}
 <div class="row qact">${bad.length?`<button class="go" id="qRetry">${L('Retry only the missed ones','Repetir solo las falladas')} (${bad.length})</button>`:''}<button class="${bad.length?'chip':'go'}" id="qAgain">${L('New quiz','Nuevo cuestionario')}</button><button class="chip" id="qHome2">${L('Back to Study','Volver a Estudio')}</button></div>`;
 const home=()=>{stView='home';stRender()};$('qHome').onclick=home;$('qHome2').onclick=home;
 $('qAgain').onclick=()=>startQuiz(quiz.topic=='retry'?(quiz.base||'mix'):quiz.topic);
 if(bad.length)$('qRetry').onclick=()=>{const base=quiz.topic=='retry'?quiz.base:quiz.topic,qs=bad.map(x=>Object.assign({},x.Q,{opts:x.Q.noShuffle?x.Q.opts:shuf(x.Q.opts)}));startQuiz('retry',qs);quiz.base=base}}
// ---------- render shell + language hooks ----------
function shell(){$('gq').placeholder=t('globalSearch');$('gq').title=t('globalSearchT');$('clc').innerHTML=`<div class="card" style="margin-top:0"><div class="row"><div><label>${t('formula')}</label><input id="clq" value="Al2(SO4)3" style="background:var(--s2);color:var(--t);border:1px solid var(--b);border-radius:8px;padding:10px 12px;font:inherit;width:260px"></div></div><div class="bar" style="margin-top:12px">${['H2O','NaCl','H2SO4','Ca(OH)2','Al2(SO4)3','CuSO4·5H2O','K4[Fe(CN)6]','NH4+','SO4^2-'].map(f=>`<button class="chip clx" data-f="${f}" aria-label="${f}">${sub(f)}</button>`).join('')}</div></div><div id="clo"></div>`;
 $('clq').oninput=calcRun;document.querySelectorAll('.clx').forEach(b=>b.onclick=()=>{$('clq').value=b.dataset.f;calcRun()});calcRun();rxRender();glRender();stRender()}
function fillEl(){const a=$('A').value,b=$('B').value,o=EL.map(e=>`<option value="${e.s}">${e.s} · ${L(e.n,nameES(e.n))}</option>`).join('');$('A').innerHTML=o;$('B').innerHTML=o;$('A').value=a||'H';$('B').value=b||'O'}
hooks.push(fillEl);
hooks.push(()=>{shell();cpChips();cpList();if(curZ)elSheet(curZ);if(!IDX)IDX=null;gsearch()});
shell();
setLang(lang);
