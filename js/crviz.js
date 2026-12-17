/* crviz.js — Course reactions: click a reaction to see the equation in large type and a 3D scene of what reacted
   (reactants on the left, products on the right). Species come from the equation text; a species is drawn only if a model with a checked formula exists
   (MOL3D / ION3D from mol3d.js, MET3D from met3d.js). Everything else is listed as "no 3D model" instead of being invented.
   The atom-balance table counts the heavy atoms (not H, not charge: protonation states vary with pH) of the drawn models, and appears only
   when every species of the reaction has a model. */
(function(){
const SUPS={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁺':'+','⁻':'-','ᵢ':'i','₊':'+','₋':'-'};
const norm=s=>s.replace(/[₀-₉⁰¹²³⁴-⁹⁺⁻ᵢ₊₋]/g,c=>SUPS[c]||c).replace(/\((aq|s|l|g)\)\s*$/i,'').trim().toLowerCase();
const M=(k)=>({s:'MET',k}),O=(k)=>({s:'MOL',k}),I=(k)=>({s:'ION',k});
const MAP={'h2o':O('H2O'),'o2':M('O2'),'co2':O('CO2'),'nh3':O('NH3'),'nh4+':I('NH4+'),'h2o2':O('H2O2'),'hco3-':I('HCO3-'),'h2co3':O('H2CO3'),'oh-':I('OH-'),'po43-':I('PO43-'),'hpo42-':M('Pi'),
 'pi':M('Pi'),'ppi':M('PPi'),'atp':O('C10H16N5O13P3'),'adp':M('ADP'),'amp':M('AMP'),'gtp':M('GTP'),'gdp':M('GDP'),'nadh':M('NADH'),'nad+':M('NAD+'),'nadph':M('NADPH'),'nadp+':M('NADP+'),
 'fadh2':M('FADH2'),'fad':M('FAD'),'coa':M('CoA'),'acetyl-coa':M('acetylCoA'),'glucose':O('C6H12O6'),'c6h12o6':O('C6H12O6'),'pyruvate':M('pyruvate'),'lactate':M('lactate'),'ethanol':O('C2H5OH'),
 'acetate':M('acetate'),'acetoacetate':M('acetoacetate'),'β-hydroxybutyrate':M('bHB'),'succinate':M('succinate'),'fumarate':M('fumarate'),'α-ketoglutarate':M('aKG'),'glutamate':M('glutamate'),
 'aspartate':M('aspartate'),'glutamine':M('glutamine'),'tyrosine':M('tyrosine'),'urea':M('urea'),'glycerol':M('glycerol'),'palmitate':M('palmitate'),'creatine':M('creatine'),'creatinine':M('creatinine'),
 'uric acid':M('uric'),'acetylcholine':M('acetylcholine'),'choline':M('choline'),'l-dopa':M('LDOPA'),'dopa':M('LDOPA'),'dopamine':M('dopamine'),'co':M('CO'),'no':M('NO'),'cholesterol':M('cholesterol'),
 'arginine':M('arginine'),'citrulline':M('citrulline'),'gsh':M('GSH'),'gssg':M('GSSG'),'glycine':O('C2H5NO2'),'galactose':O('D-galactose'),'fructose':O('D-fructose'),'lactose':O('lactose'),
 'sucrose':O('sucrose'),'na+':M('Na+'),'cl-':M('Cl-'),'ag+':M('Ag+'),'ca2+':M('Ca2+'),'fe2+':M('Fe2+'),'fe3+':M('Fe3+'),'i-':M('I-')};
const SPECIAL={'h+':['a bare proton (H⁺) has no structure of its own: in water it is H₃O⁺ and more','el protón desnudo (H⁺) no tiene estructura propia: en agua es H₃O⁺ y mayores'],'h':['reducing equivalents (hydride or H atoms) are not a molecule','los equivalentes reductores (hidruro o átomos de H) no son una molécula'],'e-':['an electron has no structure to draw','un electrón no tiene estructura que dibujar']};
const ES={'glucose':'glucosa','pyruvate':'piruvato','lactate':'lactato','ethanol':'etanol','glycerol':'glicerol','acetate':'acetato','succinate':'succinato','fumarate':'fumarato','glutamate':'glutamato','aspartate':'aspartato','glutamine':'glutamina','tyrosine':'tirosina','cholesterol':'colesterol','palmitate':'palmitato','choline':'colina','acetylcholine':'acetilcolina','creatine':'creatina','creatinine':'creatinina','acetoacetate':'acetoacetato','β-hydroxybutyrate':'β-hidroxibutirato','α-ketoglutarate':'α-cetoglutarato','acetyl-coa':'acetil-CoA','succinyl-coa':'succinil-CoA','galactose':'galactosa','fructose':'fructosa','lactose':'lactosa','sucrose':'sacarosa','glycine':'glicina','arginine':'arginina','citrulline':'citrulina','triacylglycerol':'triacilglicerol','uric acid':'ácido úrico','urea':'urea','fatty acids':'ácidos grasos','amino acids':'aminoácidos','amino acid':'aminoácido','protein':'proteína','substrate':'sustrato','heme':'hemo','bilirubin':'bilirrubina','biliverdin':'biliverdina','cholesterol ':'colesterol'};
const model=r=>r.s=='MET'?MET3D[r.k]:r.s=='MOL'?MOL3D[r.k]:ION3D[r.k];
const coefOf=s=>{const m=s.match(/^(\d+(?:\/\d+)?|½|n)\s+(.*)$/);if(!m)return{c:1,t:s.trim()};return{c:m[1]=='½'?.5:m[1]=='n'?NaN:m[1].includes('/')?eval(m[1]):+m[1],t:m[2].trim(),show:m[1]}};
const splitTerms=side=>side.split(/\s\+\s|\s*;\s*|\s+or\s+/).map(s=>s.trim()).filter(Boolean);
function parse(eq){const sides=eq.split(/\s*(?:→|⇌)\s*/);if(sides.length!=2)return null;
 return sides.map((sd,si)=>splitTerms(sd).map(x=>{const q=coefOf(x),n=norm(q.t);const ref=MAP[n]||null,sp=SPECIAL[n]||null;return{side:si,c:q.c,show:q.show||'',txt:q.t,n,ref,sp,d:ref?model(ref)&&model(ref)[0]:null}}))}
const dispName=t=>{if(lang!='es')return t;const k=t.toLowerCase();return ES[k]?(t[0]==t[0].toUpperCase()&&t[0]!=t[0].toLowerCase()?ES[k][0].toUpperCase()+ES[k].slice(1):ES[k]):t};
function stats(i){const P=parse(CR[i][3]);if(!P)return{eq:false,n:0,m:0};const all=[...P[0],...P[1]].filter(x=>!x.sp);return{eq:true,P,n:all.filter(x=>x.d).length,m:all.length}}
// balance check for every course equation (idea 12). Formulas are checked fully (all atoms and charge);
// species known only by name are checked through their 3D model, heavy atoms only. Anything else: no verdict.
const SUBD={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9'},SUPD={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9'};
function fCount(t){const m=t.match(/^([A-Z][A-Za-z₀-₉()]*)([⁰-⁹¹²³]*)([⁺⁻]?)$/);if(!m)return null;
 const f=m[1].replace(/[₀-₉]/g,c=>SUBD[c]);let q=m[3]?((m[2]?+m[2].replace(/./g,c=>SUPD[c]):1)*(m[3]=='⁺'?1:-1)):0;
 try{const p=parseF(f);for(const e in p.el)if(!S.includes(e))return null;return {el:p.el,q}}catch(e){return null}}
window.crBalance=function(i){const P=parse(CR[i][3]);if(!P)return 'na';let heavyOnly=false;const tot=[{},{}],qs=[0,0];
 for(let s=0;s<2;s++)for(const x of P[s]){if(isNaN(x.c))return 'na';const f=fCount(x.txt.replace(/\s+/g,''));
  if(f){for(const e in f.el)tot[s][e]=(tot[s][e]||0)+x.c*f.el[e];qs[s]+=x.c*f.q;continue}
  if(x.d){heavyOnly=true;for(const a of m3atoms(x.d.e))tot[s][a]=(tot[s][a]||0)+x.c;continue}
  return 'na'}
 const els=new Set([...Object.keys(tot[0]),...Object.keys(tot[1])]);if(heavyOnly)els.delete('H');
 const eq=(a,b)=>Math.abs(a-b)<1e-6;let ok=[...els].every(e=>eq(tot[0][e]||0,tot[1][e]||0));if(!heavyOnly&&!eq(qs[0],qs[1]))ok=false;
 return ok?(heavyOnly?'okh':'ok'):'simp'};
window.crBalTag=function(i){const b=crBalance(i);if(b=='na')return '';
 return b=='simp'?`<span class="tag endo" title="${L('Atoms do not add up as written: by-products or cofactors are left out to keep it short.','Los átomos no cuadran tal como está escrita: se omiten subproductos o cofactores para abreviar.')}">≈ ${L('Simplified equation','Ecuación simplificada')}</span>`
  :`<span class="tag yes" title="${b=='okh'?L('Checked with the 3D models: heavy atoms (not H, not charge).','Comprobada con los modelos 3D: átomos pesados (sin H ni carga).'):L('Every atom and the charge add up on both sides.','Todos los átomos y la carga cuadran en ambos lados.')}">✓ ${L('Balanced','Balanceada')}</span>`};
window.crTag=function(i){const s=stats(i);if(!s.eq||!s.n)return '';return `<span class="tag crtag" title="${L('Species with a 3D model / species in the equation','Especies con modelo 3D / especies en la ecuación')}">3D ${s.n}/${s.m}</span>`};
window.crGo=function(i){return `<div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="chip crgo" data-cr="${i}" aria-expanded="false" aria-controls="crp${i}">${L('Equation and 3D model','Ecuación y modelo 3D')} ▸</button>${crTag(i)}${crBalTag(i)}</div><div class="crp" id="crp${i}" hidden></div>`};
let open=-1,cv=null,csel=-1,cstyle='bs',cspin=false,cview='all',cscene=[],cstop=0;
function heavy(P){const cnt=[{},{}];for(let s=0;s<2;s++)for(const x of P[s]){if(!x.d||isNaN(x.c))return null;for(const a of m3atoms(x.d.e))if(a!='H')cnt[s][a]=(cnt[s][a]||0)+x.c}return cnt}
function balanceHTML(P){if([...P[0],...P[1]].some(x=>x.sp||!x.d))return '';const c=heavy(P);if(!c)return '';const els=[...new Set([...Object.keys(c[0]),...Object.keys(c[1])])].sort((a,b)=>'CNOPS'.indexOf(a)-'CNOPS'.indexOf(b)||a.localeCompare(b));const ok=els.every(e=>(c[0][e]||0)==(c[1][e]||0));
 return `<div class="crbal"><b>${L('Atom balance (from the drawn models)','Balance de átomos (a partir de los modelos dibujados)')}</b> ${ok?'<span class="tag yes">✓ '+L('conserved','conservados')+'</span>':'<span class="tag endo">≠ '+L('not balanced as written','no balanceada tal como está escrita')+'</span>'}<div class="st">${els.map(e=>`${e}: ${NUM(c[0][e]||0,4)} → ${NUM(c[1][e]||0,4)}`).join(' · ')}</div><div class="st">${L('Heavy atoms only (not H, not charge): protonation states change with pH.','Solo átomos pesados (no H ni carga): los estados de protonación cambian con el pH.')}</div>${ok?'':`<div class="st">${L('The course equation is simplified (by-products or cofactors omitted, or alternatives listed), so the atoms of the drawn species do not add up. That is a property of the shorthand, not of the models.','La ecuación del curso está simplificada (se omiten subproductos o cofactores, o se listan alternativas), por eso los átomos de las especies dibujadas no cuadran. Es una propiedad de la abreviatura, no de los modelos.')}</div>`}</div>`}
function termHTML(x,idx){const nm=dispName(x.txt),co=x.show?`<span class="crco">${x.show}</span>`:'';
 if(x.d)return `<span class="crt">${co}<button type="button" class="crsp has3d" data-i="${idx}" title="${L('Show this molecule','Ver esta molécula')}: ${(L(x.d.l[0],x.d.l[1])).replace(/"/g,'&quot;')}">${nm}</button></span>`;
 const why=x.sp?L(x.sp[0],x.sp[1]):L('No 3D model: macromolecule, generic class or no verified structure yet','Sin modelo 3D: macromolécula, clase genérica o aún sin estructura verificada');
 return `<span class="crt">${co}<span class="crsp no3d" title="${why.replace(/"/g,'&quot;')}">${nm}</span></span>`}
// ---- redox colouring: average oxidation state of each element in each drawn species ----
let credox=false;
function fOf(d){const c={};m3atoms(d.e).forEach(a=>c[a]=(c[a]||0)+1);const q=Object.values(d.q||{}).reduce((a,b)=>a+b,0);
 const ord=Object.keys(c).sort((a,b)=>(a=='C'?-2:a=='H'?-1:0)-(b=='C'?-2:b=='H'?-1:0)||a.localeCompare(b));
 return ord.map(e=>e+(c[e]>1?c[e]:'')).join('')+(q?'^'+(Math.abs(q)>1?Math.abs(q):'')+(q>0?'+':'-'):'')}
function oxD(d){if(d._ox!==undefined)return d._ox;let o=null;try{o=oxOf(fOf(d))}catch(e){}if(o&&Object.values(o).some(v=>!isFinite(v)))o=null;d._ox=o;return o}
const COUPLE=k=>typeof MET3D!='undefined'&&MET3D[k]&&MET3D[k][0];let RXS=null;
function redoxOf(P){if(!P||typeof oxOf!='function')return null;const its=[...P[0],...P[1]].filter(x=>x.d);
 if(!RXS)RXS=new Set(['O2','NAD+','NADH','NADP+','NADPH','FAD','FADH2','Fe2+','Fe3+','GSH','GSSG'].map(COUPLE).filter(Boolean));
 if(!its.some(x=>RXS.has(x.d)||fOf(x.d)=='H2O2'))return null;const vals=[{},{}];
 for(const x of its){const o=oxD(x.d);if(!o)continue;for(const e in o)(vals[x.side]=vals[x.side]||{},vals[x.side][e]=vals[x.side][e]||[]).push(o[e])}
 const r=new Map();const near=(a,list)=>list.some(b=>Math.abs(a-b)<1e-6);
 for(const x of its){const o=oxD(x.d);if(!o)continue;const other=vals[1-x.side]||{};for(const e in o){if(e=='H'&&o[e]==1)continue;const ol=other[e];if(!ol||near(o[e],ol))continue;
   const avg=ol.reduce((a,b)=>a+b,0)/ol.length,up=x.side==0?avg>o[e]:o[e]>avg;(r.get(x)||r.set(x,{}).get(x))[e]=up?'ox':'red'}}
 return r.size?r:null}
function applyRedox(){if(!cv)return;cv.setStyle({},style3());if(credox){const r=redoxOf([cscene.filter(x=>x.side==0),cscene.filter(x=>x.side==1)]);
  if(r)r.forEach((els,x)=>{for(const e in els){const col=els[e]=='ox'?'#f97316':'#3b82f6',st=style3(),o={};for(const k in st)o[k]=Object.assign({},st[k],{color:col,colorscheme:undefined});cv.setStyle({model:x._m,elem:e},o)}})}
 cv.render();const c=$('crcap');if(c&&credox)c.innerHTML=`<span style="color:#f97316">●</span> ${L('loses electrons (is oxidised)','pierde electrones (se oxida)')} · <span style="color:#3b82f6">●</span> ${L('gains electrons (is reduced)','gana electrones (se reduce)')}<br><span class="st">${L('Based on the average oxidation state of each element in each species, worked out from its formula.','Según el estado de oxidación promedio de cada elemento en cada especie, calculado a partir de su fórmula.')}</span>`}
window.crSetBg=bg=>{if(cv){try{cv.setBackgroundColor(bg);cv.render()}catch(e){}}};
function savePNG(v,name){try{const a=document.createElement('a');a.href=v.pngURI();a.download=(name||'alqu1mi4-3d')+'.png';document.body.appendChild(a);a.click();a.remove()}catch(e){}}
window.m3SavePNG=savePNG;function panelHTML(i){const r=CR[i],S=stats(i),dg='';
 if(!S.eq)return `<div class="crbig"><span class="crraw">${r[3]}</span></div><p class="note">${L('This entry lists a process, not a balanced equation, so there is nothing to draw.','Esta entrada describe un proceso, no una ecuación balanceada, así que no hay nada que dibujar.')}</p>${dg}`;
 cscene=[];const P=S.P;let idx=0;const side=s=>P[s].map(x=>{x._i=idx++;cscene.push(x);return termHTML(x,x._i)}).join('<span class="crplus">+</span>');
 const eqH=`<div class="crbig" role="group" aria-label="${L('Equation','Ecuación')}">${side(0)}<span class="crarr" aria-hidden="true">${/⇌/.test(r[3])?'⇌':'→'}</span>${side(1)}</div>`;
 const miss=[...P[0],...P[1]].filter(x=>!x.d&&!x.sp).map(x=>dispName(x.txt));
 const viewer=S.n?`<div class="crbar"><button type="button" class="chip on" data-v="all">${L('All','Todo')}</button><button type="button" class="chip" data-v="0">${L('Reactants','Reactivos')}</button><button type="button" class="chip" data-v="1">${L('Products','Productos')}</button><button type="button" class="chip" data-a="style">${L('Style','Estilo')}</button><button type="button" class="chip" data-a="spin" aria-pressed="false">${L('Rotate','Girar')}</button>${redoxOf(S.P)?`<button type="button" class="chip" data-a="redox" aria-pressed="false" title="${L('Colour the atoms whose average oxidation state changes','Colorea los átomos cuyo estado de oxidación promedio cambia')}">${L('Redox colours','Colores redox')}</button>`:''}<button type="button" class="chip" data-a="png" title="${L('Save the 3D view as an image','Guardar la vista 3D como imagen')}">${L('Save image','Guardar imagen')}</button></div><div class="crbox" id="crbox" role="img" aria-label="${L('3D scene of the reactants and products','Escena 3D de reactivos y productos')}"><p class="note" style="padding:14px">${L('Loading 3D…','Cargando 3D…')}</p></div><div class="crcap" id="crcap" aria-live="polite">${L('Click a species in the equation to zoom to it. Drag to rotate, scroll or pinch to zoom.','Pulsa una especie de la ecuación para acercarte a ella. Arrastra para girar; rueda o pellizco para acercar.')}</div>`:`<p class="note">${L('None of the species of this reaction has a verified 3D model yet.','Ninguna especie de esta reacción tiene aún un modelo 3D verificado.')}</p>`;
 return `${eqH}${viewer}${balanceHTML(P)}${miss.length&&S.n?`<p class="note st">${L('No model yet for','Sin modelo todavía para')}: ${miss.join(', ')}. ${L('Macromolecules, generic classes and anything without a checked structure are not drawn rather than guessed.','Las macromoléculas, las clases genéricas y lo que no tiene estructura comprobada no se dibujan en lugar de inventarlas.')}</p>`:''}<p class="note st">${L('Geometries are calculated (MMFF94/UFF, lowest-energy conformer), not measured; carboxylates are drawn as anions and nucleotide phosphates as neutral acids. Models share one scale (Å), so small species look small.','Las geometrías son calculadas (MMFF94/UFF, conformero de menor energía), no medidas; los carboxilatos se dibujan como aniones y los fosfatos de nucleótidos como ácidos neutros. Todos los modelos comparten escala (Å), así que las especies pequeñas se ven pequeñas.')}</p>`}
function style3(){return cstyle=='bs'?{stick:{radius:.14,colorscheme:'Jmol'},sphere:{scale:.26,colorscheme:'Jmol'}}:cstyle=='sp'?{sphere:{scale:1,colorscheme:'Jmol'}}:{stick:{radius:.18,colorscheme:'Jmol'}}}
function fitZoom(items){if(!cv||!items.length)return 1;const bw=$('crbox').clientWidth||600,bh=$('crbox').clientHeight||340;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const it of items){x0=Math.min(x0,it._x-it._r);x1=Math.max(x1,it._x+it._r);y0=Math.min(y0,it._y-it._r);y1=Math.max(y1,it._y+it._r+2.4)}
 const W=x1-x0,H=y1-y0,D=Math.hypot(W,H),cap=H>.8*W?.78:3.2;return Math.max(.5,Math.min(cap,.68*D*Math.min(bw/W,bh/H)/Math.min(bw,bh)))}
function drawScene(){const box=$('crbox');if(!box)return;const stop=++cstop;
 m3load().then(()=>{if(stop!=cstop||!$('crbox'))return;box.innerHTML='';const el=document.createElement('div');el.style.cssText='width:100%;height:100%;position:relative';box.appendChild(el);
  cv=$3Dmol.createViewer(el,{backgroundColor:(window.M3BG?M3BG():'#0a0c10')});const items=cscene.filter(x=>x.d),rad=d=>{let m=0;for(let k=0;k<d.c.length;k+=3)m=Math.max(m,Math.hypot(d.c[k],d.c[k+1],d.c[k+2]));return m+1};
  items.forEach(it=>{it._r=rad(it.d)});const gap=3,mid=9,wide=(sd)=>items.filter(z=>z.side==sd).reduce((a,z)=>a+2*z._r+gap,-gap);
  const bw=box.clientWidth||600,bh=box.clientHeight||340,single=(wide(0)+wide(1)+mid)<=62&&bw/bh>1.1;let arrow=null;
  if(single){let x=0,w0=wide(0),tot=w0+mid+wide(1),off=-tot/2;for(const sd of [0,1]){x=0;for(const it of items.filter(z=>z.side==sd)){x+=it._r;it._x=off+(sd?w0+mid:0)+x;it._y=0;x+=it._r+gap}}
   arrow=[{x:off+w0+2,y:0},{x:off+w0+mid-2,y:0}]}
  else{const maxW=Math.max(34,Math.min(60,34*bw/bh));let yc=0;for(const sd of [0,1]){const its=items.filter(z=>z.side==sd),rows=[[]];let wd=0;for(const it of its){const w=2*it._r+gap;if(wd+w-gap>maxW&&rows[rows.length-1].length){rows.push([]);wd=0}rows[rows.length-1].push(it);wd+=w}
    for(const row of rows){const rw=row.reduce((a,z)=>a+2*z._r+gap,-gap),rh=Math.max(...row.map(z=>2*z._r))+3.4;let x=-rw/2;for(const it of row){x+=it._r;it._x=x;it._y=yc-rh/2+1.2;x+=it._r+gap}yc-=rh}
    if(sd==0){arrow=[{x:0,y:yc+1.6},{x:0,y:yc-4}];yc-=6}}}
  items.forEach((it,k)=>{const d=it.d,c=d.c.map((v,i)=>i%3==0?v+it._x:i%3==1?v+it._y:v);it._m=k;cv.addModel(m3sdf(Object.assign({},d,{c})),'sdf');
   const lab=(isNaN(it.c)||it.c==1?'':(it.show+' × '))+dispName(it.txt);cv.addLabel(lab,{position:{x:it._x,y:it._y+it._r+.2,z:0},fontSize:12,fontColor:'white',showBackground:true,backgroundColor:'#000',backgroundOpacity:.55,alignment:'center'})});
  if(items.some(z=>z.side==0)&&items.some(z=>z.side==1)&&arrow)cv.addArrow({start:{x:arrow[0].x,y:arrow[0].y,z:0},end:{x:arrow[1].x,y:arrow[1].y,z:0},radius:.18,radiusRatio:2.4,mid:.7,color:'#9aa6b2'});
  cv.setStyle({},style3());if(credox)applyRedox();cv.zoomTo();cv.zoom(fitZoom(items));cv.spin(cspin?'y':false);cv.render();crView(cview)},()=>{if($('crbox'))$('crbox').innerHTML=`<p class="note" style="padding:14px">${t('m3fail')}</p>`})}
function crView(v){cview=v;document.querySelectorAll('.crbar [data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v==v));if(!cv)return;const its=cscene.filter(x=>x.d&&(v=='all'||x.side==+v));
 if(v=='all')cv.zoomTo();else cv.zoomTo({model:its.map(x=>x._m)});cv.zoom(fitZoom(its),350);cv.render()}
function crPick(idx){const x=cscene[idx];if(!x||!x.d||!cv)return;document.querySelectorAll('.crsp').forEach(b=>b.classList.toggle('sel',+b.dataset.i===idx));cv.zoomTo({model:x._m});cv.zoom(fitZoom([x]),450);cv.render();
 const c=$('crcap');if(c)c.innerHTML=m3caption({d:x.d,ion:false})+`<br><span class="st">${L('Calculated geometry, not measured.','Geometría calculada, no medida.')}</span>`}
function close(){cstop++;if(open>=0){const p=$('crp'+open);if(p){p.hidden=true;p.innerHTML=''}const b=document.querySelector(`.crgo[data-cr="${open}"]`);if(b){b.setAttribute('aria-expanded','false');b.textContent=L('Equation and 3D model','Ecuación y modelo 3D')+' ▸'}}
 if(cv){try{cv.clear()}catch(e){}cv=null}open=-1}
window.crOpen=function(i,force){i=+i;if(!CR[i])return;if(open==i&&!force){close();return}
 if(!$('crp'+i)){cg='All';cq='';const q=$('crq');if(q)q.value='';[...$('crg').children].forEach(b=>b.classList.toggle('on',b.dataset.k=='All'));crDraw()}
 const keep=force&&open==i;if(!keep)close();const p=$('crp'+i);if(!p)return;open=i;p.hidden=false;p.innerHTML=panelHTML(i);cspin=false;cview='all';credox=false;
 const b=document.querySelector(`.crgo[data-cr="${i}"]`);if(b){b.setAttribute('aria-expanded','true');b.textContent=L('Hide','Ocultar')+' ▾'}
 if(stats(i).n)drawScene();if(!force)p.scrollIntoView({block:'nearest',behavior:'smooth'})};
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('.crgo');if(g){crOpen(g.dataset.cr);return}
 const sp=e.target.closest&&e.target.closest('.crsp.has3d');if(sp){crPick(+sp.dataset.i);return}
 const v=e.target.closest&&e.target.closest('.crbar [data-v]');if(v){crView(v.dataset.v);return}
 const a=e.target.closest&&e.target.closest('.crbar [data-a]');if(a){if(a.dataset.a=='style'){cstyle=cstyle=='bs'?'sp':cstyle=='sp'?'st':'bs';if(cv)applyRedox()}else if(a.dataset.a=='redox'){credox=!credox;a.setAttribute('aria-pressed',credox);a.classList.toggle('on',credox);applyRedox()}else if(a.dataset.a=='png'){if(cv)savePNG(cv,'alqu1mi4-'+(open>=0?L(CR[open][1],CR[open][0]):'3d').toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g,'-'))}else{cspin=!cspin;a.setAttribute('aria-pressed',cspin);a.classList.toggle('on',cspin);if(cv)cv.spin(cspin?'y':false)}return}
 const card=e.target.closest&&e.target.closest('#crl .card');if(card&&!e.target.closest('.crp,a,button,input')){const b=card.querySelector('.crgo');if(b)crOpen(b.dataset.cr)}});
if(typeof hooks!='undefined')hooks.push(()=>{const keep=open;crDraw();if(keep>=0){open=-1;crOpen(keep,true)}});
crDraw();
})();
