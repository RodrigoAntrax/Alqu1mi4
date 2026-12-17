/* v14b.js — v14 layout and study additions. Loaded before router.js so the router wraps what this file changes.
   1. Sections grouped into 4 areas (group bar + the tabs of the current group)
   2. Inline notices instead of the pop-up window
   3. Laboratory: one tool at a time
   4. Study: comes back to the start screen after a finished quiz; study plan; spaced repetition; shareable quiz link
   5. Calculator: molar mass | clinical chemistry | titration curve
   6. Plain-word search, more glossary terms, reactions of a compound, PubChem lookup, printing, unit cells */
(function(){
const ESC=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- 1. grouped navigation ----------
const GRP=[['pt',['Periodic table','Tabla periódica'],['pt']],
 ['mol',['Molecules & reactions','Moléculas y reacciones'],['cp','rx','cr']],
 ['lab',['Lab & calculations','Laboratorio y cálculo'],['ex','lb','cl']],
 ['std',['Study & reference','Estudio y consulta'],['st','gl','rf']]];
const nav=document.querySelector('nav');
GRP.forEach(g=>g[2].forEach(t=>{const b=nav.querySelector(`button[data-t="${t}"]`);if(b)nav.appendChild(b)}));
const bar=document.createElement('div');bar.id='ngrp';nav.parentNode.insertBefore(bar,nav);
const lastIn={};let curG='pt',curT='pt';
const grpOf=t=>{const g=GRP.find(g=>g[2].includes(t));return g?g[0]:null};
function paintNav(){bar.setAttribute('aria-label',L('Areas','Áreas'));
 bar.innerHTML=GRP.map(g=>`<button type="button" data-g="${g[0]}" class="${g[0]==curG?'on':''}" aria-pressed="${g[0]==curG}">${L(g[1][0],g[1][1])}</button>`).join('');
 const g=GRP.find(x=>x[0]==curG);nav.querySelectorAll('button[data-t]').forEach(b=>b.hidden=!g[2].includes(b.dataset.t))}
bar.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=GRP.find(x=>x[0]==b.dataset.g);tab(lastIn[g[0]]||g[2][0])};
const _tab=tab;tab=function(t){
 // Study: a finished quiz is not shown again when you come back to the tab
 if(t=='st'&&curT!='st'&&typeof stView!='undefined'&&stView=='quiz'&&quiz&&quiz.done){stView='home';try{stRender()}catch(e){}}
 _tab(t);const g=grpOf(t);if(g){curG=g;lastIn[g]=t;curT=t;paintNav()}};
paintNav();hooks.push(paintNav);

// ---------- 2. inline notices instead of the pop-up ----------
window.pop=pop=function(h,p){const sec=document.querySelector('section.on'),tgt=(sec&&sec.id=='ex'&&$('out'))||sec;if(!tgt)return;
 const old=tgt.querySelector(':scope > .notice');if(old)old.remove();
 const d=document.createElement('div');d.className='notice';d.setAttribute('role','status');
 d.innerHTML=`<div><b></b><p></p></div><button type="button" class="chip nx" aria-label="${L('Dismiss','Cerrar aviso')}">✕</button>`;
 d.querySelector('b').textContent=h;d.querySelector('p').textContent=p;d.querySelector('.nx').onclick=()=>d.remove();
 tgt.insertBefore(d,tgt.firstChild);if(d.getBoundingClientRect().top<0||d.getBoundingClientRect().top>innerHeight)d.scrollIntoView({block:'nearest'})};

// ---------- 3. Laboratory: one tool at a time ----------
const LT=[['Calorimetry','Calorimetría'],['Neutralisation','Neutralización'],['Limiting reactant','Reactivo limitante'],['Balancing','Balanceo']];let lt=0;
function labPick(){const el=$('lbc');if(!el)return;const cards=[...el.children].filter(c=>c.classList.contains('card'));if(cards.length<LT.length)return;
 let b=$('lbpick');if(!b){b=document.createElement('div');b.id='lbpick';b.className='bar';el.insertBefore(b,cards[0])}
 b.innerHTML=LT.map((x,i)=>`<button type="button" class="chip${i==lt?' on':''}" data-lt="${i}" aria-pressed="${i==lt}">${i+1} · ${L(x[0],x[1])}</button>`).join('');
 cards.forEach((c,i)=>c.hidden=i!=lt)}
if($('lbc')){new MutationObserver(()=>{if(!$('lbpick'))labPick()}).observe($('lbc'),{childList:true});labPick();
 $('lbc').addEventListener('click',e=>{const b=e.target.closest('[data-lt]');if(!b)return;lt=+b.dataset.lt;labPick()})}

// ---------- 4. Study ----------
// 4a. study plan from the topics you miss most (idea 5)
const PK='jc-plan',topicOf=k=>k.startsWith('rx_')?'rxn':['acid','base','salt','mol'].includes(k)?'cls':['block','val','mag'].includes(k)?'prop':k;
const labOf=k=>k.startsWith('rx_')?(CLS[k.slice(3)]?L(CLS[k.slice(3)][0]+' reactions','Reacciones de '+CLS[k.slice(3)][1].toLowerCase()):k):RVLAB[k]?L(RVLAB[k][0],RVLAB[k][1]):k;
const planGet=()=>{try{return JSON.parse(localStorage.getItem(PK))||{}}catch(e){return {}}};
weakHTML=function(){const m=PROG.miss||{},ks=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,5);if(!ks.length)return '';const P=planGet(),done=ks.filter(([k,v])=>P[k]===v).length;
 return `<details class="rvg plan" style="margin-top:12px"${done<ks.length?' open':''}><summary><b>${L('Your study plan','Tu plan de estudio')}</b> <span class="note">${done}/${ks.length}</span></summary><p class="note" style="margin:6px 0">${L('Built from the topics you have missed most. Tick a topic once you have reviewed it; it comes back if you miss it again.','Generado con los temas que más has fallado. Marca un tema cuando lo hayas repasado; vuelve a aparecer si lo fallas otra vez.')}</p>
 ${ks.map(([k,v])=>{const gl=k.startsWith('rx_')?(CONCEPTS[k.slice(3)]||[]):(RVGL[k]||[]);return `<div class="planrow"><label><input type="checkbox" class="planck" data-k="${ESC(k)}" data-v="${v}" ${P[k]===v?'checked':''}> ${labOf(k)} <span class="tag no">${v}</span></label><div class="row">${gl.slice(0,3).map(id=>{const g=GLOS.find(x=>x[0]==id);return g?chip('gl',id,'📖 '+cap(L(g[1],g[2]))):''}).join('')}<button class="chip" data-quiz="${topicOf(k)}">${L('Practise','Practicar')}</button></div></div>`}).join('')}</details>`};
document.addEventListener('change',e=>{const c=e.target;if(!c.classList||!c.classList.contains('planck'))return;const P=planGet();if(c.checked)P[c.dataset.k]=+c.dataset.v;else delete P[c.dataset.k];try{localStorage.setItem(PK,JSON.stringify(P))}catch(x){}
 const d=c.closest('details'),s=d&&d.querySelector('summary .note');if(s){const all=d.querySelectorAll('.planck');s.textContent=[...all].filter(x=>x.checked).length+'/'+all.length}});

// 4b. spaced repetition (idea 19): a missed question comes back after 1, then 3, then 7 days
const SK='jc-srs',DAY=864e5,STEPS=[1,3,7];let SRS=[];try{SRS=JSON.parse(localStorage.getItem(SK))||[]}catch(e){}
const getS=()=>{try{SRS=JSON.parse(localStorage.getItem(SK))||[]}catch(e){}return SRS};
const saveS=()=>{try{localStorage.setItem(SK,JSON.stringify(SRS))}catch(e){}};
const keyQ=Q=>String(Q.q).replace(/<[^>]+>/g,'')+'|'+String(Q.ans).replace(/<[^>]+>/g,'');
const dueNow=()=>getS().filter(e=>e.due<=Date.now()&&e.l==lang);
window.srsDue=()=>dueNow().length;
// 4c. shareable quiz (idea 20): the questions come from a seeded random generator
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const QTOP=['mix','el','cfg','cls','rxn','nom','prop'];
function seededQs(tp,seed){const r=Math.random;Math.random=mulberry32(seed);try{return newQs(tp)}finally{Math.random=r}}
const _sq=startQuiz;
startQuiz=function(topic,qs){if(qs||!QTOP.includes(topic))return _sq(topic,qs);const seed=Math.floor(Math.random()*1e9);_sq(topic,seededQs(topic,seed));quiz.seed=seed};
window.openSharedQuiz=function(id){const [tp,sd]=String(id).split('~');if(!QTOP.includes(tp)||!/^\d{1,10}$/.test(sd||''))return false;tab('st');_sq(tp,seededQs(tp,+sd));quiz.seed=+sd;return true};
async function copyText(u,msgEl){let ok=false;try{await navigator.clipboard.writeText(u);ok=true}catch(e){try{const t=document.createElement('textarea');t.value=u;document.body.appendChild(t);t.select();ok=document.execCommand('copy');t.remove()}catch(x){}}
 if(msgEl)msgEl.textContent=ok?L('Link copied. Whoever opens it gets these same 10 questions.','Enlace copiado. Quien lo abra recibe estas mismas 10 preguntas.'):u}
const _qr=quizResult;
quizResult=function(c){
 if(quiz&&quiz.done===true){getS();const now=Date.now();
  quiz.log.forEach(({Q,ok})=>{const k=keyQ(Q),i=SRS.findIndex(e=>e.k==k);
   if(!ok){const e={k,Q,s:0,due:now+DAY,l:lang};if(i>=0)SRS[i]=e;else SRS.push(e)}
   else if(i>=0){const s=SRS[i].s+1;if(s>=STEPS.length)SRS.splice(i,1);else{SRS[i].s=s;SRS[i].due=now+STEPS[s]*DAY}}});
  if(SRS.length>200)SRS=SRS.slice(-200);saveS()}
 _qr(c);
 const act=c.querySelector('.qact');if(!act)return;
 const missed=quiz.log.filter(x=>!x.ok).length;
 if(missed){const p=document.createElement('p');p.className='note';p.style.margin='8px 0 0';p.textContent=L(`The ${missed} missed question${missed>1?'s':''} will come back in “Review today” tomorrow, then after 3 and 7 days.`,`${missed>1?'Las':'La'} ${missed} pregunta${missed>1?'s':''} fallada${missed>1?'s':''} volverá${missed>1?'n':''} en «Repasar hoy» mañana, luego a los 3 y a los 7 días.`);act.after(p)}
 if(quiz.seed!=null&&QTOP.includes(quiz.topic)){const b=document.createElement('button');b.className='chip';b.type='button';b.textContent='🔗 '+L('Share this quiz','Compartir este cuestionario');const m=document.createElement('span');m.className='note';m.setAttribute('role','status');
  b.onclick=()=>copyText(location.href.split('#')[0]+'#qz/'+quiz.topic+'~'+quiz.seed,m);act.appendChild(b);act.appendChild(m)}};
const _sr=stRender;
stRender=function(){_sr();if(stView!='home')return;const cards=$('stc').querySelectorAll('.card');const qc=cards[1];if(!qc)return;
 const due=dueNow(),next=SRS.filter(e=>e.l==lang).map(e=>e.due).sort((a,b)=>a-b)[0];
 const row=document.createElement('div');row.className='row';row.style.margin='0 0 10px';
 if(due.length){row.innerHTML=`<button class="go" id="srsGo">🔁 ${L('Review today','Repasar hoy')} (${Math.min(due.length,10)}${due.length>10?' / '+due.length:''})</button><span class="note">${L('Questions you missed earlier, at growing intervals.','Preguntas que fallaste antes, a intervalos crecientes.')}</span>`;
  qc.insertBefore(row,qc.querySelector('.row'));$('srsGo').onclick=()=>{const qs=due.slice(0,10).map(e=>Object.assign({},e.Q,{opts:e.Q.noShuffle?e.Q.opts:shuf(e.Q.opts)}));startQuiz('retry',qs);quiz.base='mix'}}
 else if(next){row.innerHTML=`<span class="note">🔁 ${L('Next spaced review','Próximo repaso espaciado')}: ${new Date(next).toLocaleDateString(lang=='es'?'es':'en',{weekday:'long',day:'numeric',month:'long'})}</span>`;qc.insertBefore(row,qc.querySelector('.row'))}};

// ---------- 5. Calculator panels (ideas 17 and 18) ----------
const sec=$('cl');let clp=0;
if(sec){const cb=document.createElement('div');cb.id='clbar';cb.className='bar';cb.style.marginBottom='12px';sec.insertBefore(cb,sec.firstChild);
 const ci=document.createElement('div');ci.id='clin';ci.hidden=true;sec.appendChild(ci);const ct=document.createElement('div');ct.id='clti';ct.hidden=true;sec.appendChild(ct);
 cb.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;clp=+b.dataset.p;clPaint()}}
function clPaint(){const cb=$('clbar');if(!cb)return;
 cb.innerHTML=[['Molar mass','Masa molar'],['Clinical chemistry','Química clínica'],['Titration curve','Curva de titulación']].map((x,i)=>`<button type="button" class="chip${i==clp?' on':''}" data-p="${i}" aria-pressed="${i==clp}">${L(x[0],x[1])}</button>`).join('');
 $('clc').hidden=clp!=0;$('clin').hidden=clp!=1;$('clti').hidden=clp!=2;if(clp==1)clinRender();if(clp==2)tiRender()}
// clinical chemistry
const CV={hco3:'24',pco2:'40',na:'140',cl:'104',glu:'90',bun:'14',osm:'',alb:''};let cls_=0;
const nIn=(id,lab,unit)=>`<div><label for="cv_${id}">${lab}${unit?` (${unit})`:''}</label><input id="cv_${id}" data-cv="${id}" type="number" inputmode="decimal" step="any" value="${ESC(CV[id])}" style="width:120px"></div>`;
const num_=id=>{const v=parseFloat(CV[id]);return isFinite(v)?v:NaN};
function clinRender(){const el=$('clin');if(!el)return;
 const tabs=[['Acid–base (pH)','Ácido-base (pH)'],['Osmolality','Osmolalidad'],['Anion gap','Anión gap']];
 let h=`<div class="card" style="margin-top:0"><div class="bar" id="clsub">${tabs.map((x,i)=>`<button type="button" class="chip${i==cls_?' on':''}" data-s="${i}">${L(x[0],x[1])}</button>`).join('')}</div>`;
 if(cls_==0)h+=`<p class="note">${L('Henderson–Hasselbalch for the bicarbonate buffer in blood.','Henderson–Hasselbalch para el tampón bicarbonato de la sangre.')}</p><div class="row" style="align-items:flex-end">${nIn('hco3','HCO₃⁻','mmol/L')}${nIn('pco2','pCO₂','mmHg')}</div><div id="cvo"></div>`;
 if(cls_==1)h+=`<p class="note">${L('Calculated serum osmolality with glucose and urea nitrogen (BUN) in mg/dL.','Osmolalidad sérica calculada con glucosa y nitrógeno ureico (BUN) en mg/dL.')}</p><div class="row" style="align-items:flex-end">${nIn('na','Na⁺','mmol/L')}${nIn('glu',L('Glucose','Glucosa'),'mg/dL')}${nIn('bun','BUN','mg/dL')}${nIn('osm',L('Measured (optional)','Medida (opcional)'),'mOsm/kg')}</div><div id="cvo"></div>`;
 if(cls_==2)h+=`<p class="note">${L('The anion gap estimates the anions that are not measured (albumin, phosphate, lactate…).','El anión gap estima los aniones que no se miden (albúmina, fosfato, lactato…).')}</p><div class="row" style="align-items:flex-end">${nIn('na','Na⁺','mmol/L')}${nIn('cl','Cl⁻','mmol/L')}${nIn('hco3','HCO₃⁻','mmol/L')}${nIn('alb',L('Albumin (optional)','Albúmina (opcional)'),'g/dL')}</div><div id="cvo"></div>`;
 h+=`<p class="note" style="margin-bottom:0">${L('Study tool, not for patient care. Reference ranges vary between laboratories.','Herramienta de estudio, no para decisiones clínicas. Los rangos de referencia varían entre laboratorios.')}</p></div>`;
 el.innerHTML=h;clinCalc()}
const rng=(v,lo,hi)=>v<lo?`<span class="tag no">${L('low','bajo')}</span>`:v>hi?`<span class="tag no">${L('high','alto')}</span>`:`<span class="tag yes">${L('in range','en rango')}</span>`;
function clinCalc(){const o=$('cvo');if(!o)return;const bad=`<p class="note">${L('Enter positive numbers.','Introduce números positivos.')}</p>`;
 if(cls_==0){const b=num_('hco3'),p=num_('pco2');if(!(b>0&&p>0)){o.innerHTML=bad;return}
  const pH=6.1+Math.log10(b/(0.03*p));let pat;
  if(pH<7.35)pat=p>45&&b<22?L('Acidaemia with high pCO₂ and low HCO₃⁻: suggests a mixed respiratory and metabolic acidosis.','Acidemia con pCO₂ alta y HCO₃⁻ bajo: sugiere acidosis mixta, respiratoria y metabólica.'):p>45?L('Acidaemia with high pCO₂: suggests respiratory acidosis.','Acidemia con pCO₂ alta: sugiere acidosis respiratoria.'):L('Acidaemia with low HCO₃⁻: suggests metabolic acidosis.','Acidemia con HCO₃⁻ bajo: sugiere acidosis metabólica.');
  else if(pH>7.45)pat=p<35&&b>26?L('Alkalaemia with low pCO₂ and high HCO₃⁻: suggests a mixed alkalosis.','Alcalemia con pCO₂ baja y HCO₃⁻ alto: sugiere alcalosis mixta.'):p<35?L('Alkalaemia with low pCO₂: suggests respiratory alkalosis.','Alcalemia con pCO₂ baja: sugiere alcalosis respiratoria.'):L('Alkalaemia with high HCO₃⁻: suggests metabolic alkalosis.','Alcalemia con HCO₃⁻ alto: sugiere alcalosis metabólica.');
  else pat=(p<35||p>45||b<22||b>26)?L('pH in range but pCO₂ or HCO₃⁻ is not: this can be a compensated or mixed disorder.','pH en rango pero la pCO₂ o el HCO₃⁻ no: puede ser un trastorno compensado o mixto.'):L('All three values in range.','Los tres valores están en rango.');
  o.innerHTML=`<div class="kv"><div><small>pH</small><b>${pH.toFixed(2)}</b> ${rng(pH,7.35,7.45)}</div><div><small>HCO₃⁻</small>${b} ${rng(b,22,26)}</div><div><small>pCO₂</small>${p} ${rng(p,35,45)}</div></div><p>${pat}</p>`+
  HOW([`pH = pKa + log([HCO₃⁻] / (0.03 × pCO₂))`,`pH = 6.1 + log(${b} / (0.03 × ${p})) = 6.1 + log(${NUM(b/(0.03*p),3)}) = <b>${pH.toFixed(2)}</b>`,L('6.1 is the pKa of the bicarbonate system at 37 °C; 0.03 mmol/(L·mmHg) converts pCO₂ into dissolved CO₂.','6.1 es el pKa del sistema bicarbonato a 37 °C; 0.03 mmol/(L·mmHg) convierte la pCO₂ en CO₂ disuelto.'),L('Typical ranges: pH 7.35–7.45, HCO₃⁻ 22–26 mmol/L, pCO₂ 35–45 mmHg. The pattern line is a simplified first step, not a full acid–base analysis.','Rangos habituales: pH 7.35–7.45, HCO₃⁻ 22–26 mmol/L, pCO₂ 35–45 mmHg. La frase del patrón es un primer paso simplificado, no un análisis ácido-base completo.')],'')}
 if(cls_==1){const na=num_('na'),g=num_('glu'),u=num_('bun'),m=num_('osm');if(!(na>0&&g>=0&&u>=0)){o.innerHTML=bad;return}
  const c=2*na+g/18+u/2.8,gap=m>0?m-c:NaN;
  o.innerHTML=`<div class="kv"><div><small>${L('Calculated','Calculada')}</small><b>${NUM(c,3)} mOsm/kg</b> ${rng(c,275,295)}</div>${isFinite(gap)?`<div><small>${L('Osmolal gap','Brecha osmolal')}</small>${NUM(gap,2)} mOsm/kg ${gap>10?`<span class="tag no">${L('high','alta')}</span>`:`<span class="tag yes">≤ 10</span>`}</div>`:''}</div>`+
  HOW([`${L('Osmolality','Osmolalidad')} ≈ 2·Na⁺ + ${L('glucose','glucosa')}/18 + BUN/2.8`,`= 2 × ${na} + ${g}/18 + ${u}/2.8 = ${2*na} + ${NUM(g/18,3)} + ${NUM(u/2.8,3)} = <b>${NUM(c,3)} mOsm/kg</b>`,L('Na⁺ is doubled for its anions; 18 and 2.8 convert mg/dL into mmol/L (molar masses 180 g/mol for glucose and 28 g/mol for the two N atoms of urea).','Na⁺ se duplica por sus aniones; 18 y 2.8 convierten mg/dL a mmol/L (masas molares 180 g/mol de la glucosa y 28 g/mol de los dos N de la urea).'),isFinite(gap)?L(`Osmolal gap = measured − calculated = ${m} − ${NUM(c,3)} = ${NUM(gap,2)}; above about 10 suggests unmeasured osmoles (for example alcohols).`,`Brecha osmolal = medida − calculada = ${m} − ${NUM(c,3)} = ${NUM(gap,2)}; por encima de 10 aproximadamente sugiere osmoles no medidos (por ejemplo, alcoholes).`):null,L('Typical range 275–295 mOsm/kg.','Rango habitual 275–295 mOsm/kg.')],'')}
 if(cls_==2){const na=num_('na'),cl=num_('cl'),b=num_('hco3'),al=num_('alb');if(!(na>0&&cl>=0&&b>=0)){o.innerHTML=bad;return}
  const ag=na-(cl+b),cor=al>0?ag+2.5*(4-al):NaN;
  o.innerHTML=`<div class="kv"><div><small>${L('Anion gap','Anión gap')}</small><b>${NUM(ag,3)} mmol/L</b> ${rng(ag,8,12)}</div>${isFinite(cor)?`<div><small>${L('Corrected for albumin','Corregido por albúmina')}</small>${NUM(cor,3)} mmol/L ${rng(cor,8,12)}</div>`:''}</div>`+
  HOW([`AG = Na⁺ − (Cl⁻ + HCO₃⁻) = ${na} − (${cl} + ${b}) = <b>${NUM(ag,3)} mmol/L</b>`,isFinite(cor)?L(`Albumin correction: AG + 2.5 × (4.0 − albumin) = ${NUM(ag,3)} + 2.5 × (4.0 − ${al}) = ${NUM(cor,3)}`,`Corrección por albúmina: AG + 2.5 × (4.0 − albúmina) = ${NUM(ag,3)} + 2.5 × (4.0 − ${al}) = ${NUM(cor,3)}`):null,L('Typical range about 8–12 mmol/L without K⁺; many laboratories now use lower ranges. A high gap with low HCO₃⁻ points to an added acid (lactate, ketones…).','Rango habitual de 8–12 mmol/L sin K⁺; muchos laboratorios usan ahora rangos más bajos. Un gap alto con HCO₃⁻ bajo apunta a un ácido añadido (lactato, cetonas…).')],'')}}
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.cv;if(!k)return;CV[k]=e.target.value;clinCalc()});
document.addEventListener('click',e=>{const b=e.target.closest('#clsub [data-s]');if(!b)return;cls_=+b.dataset.s;clinRender()});
// titration curve
const TA=[['HCl',null,['Hydrochloric acid (strong)','Ácido clorhídrico (fuerte)']],['CH3COOH',4.76,['Acetic acid (weak, pKa 4.76)','Ácido acético (débil, pKa 4.76)']],['x',null,['Other weak acid (enter pKa)','Otro ácido débil (introduce el pKa)']]];
const TV={a:'1',pka:'4.20',va:'25.0',ca:'0.100',cb:'0.100'};const KW=1e-14;
function phAt(Ca,Va,Cb,Vb,Ka){const Vt=Va+Vb,A=Ca*Va/Vt,Na=Cb*Vb/Vt;let lo=-15,hi=1;
 for(let i=0;i<70;i++){const m=(lo+hi)/2,h=Math.pow(10,m),f=h+Na-KW/h-(Ka?A*Ka/(Ka+h):A);if(f>0)hi=m;else lo=m}return -(lo+hi)/2}
function tiRender(){const el=$('clti');if(!el)return;
 el.innerHTML=`<div class="card" style="margin-top:0"><p class="note" style="margin-top:0">${L('An acid in the flask titrated with NaOH from the burette, at 25 °C. The curve is solved exactly from the charge balance, not drawn by hand.','Un ácido en el matraz titulado con NaOH desde la bureta, a 25 °C. La curva se resuelve exactamente con el balance de cargas, no está dibujada a mano.')}</p>
 <div class="row" style="align-items:flex-end"><div><label for="ti_a">${L('Acid','Ácido')}</label><select id="ti_a" data-tv="a">${TA.map((x,i)=>`<option value="${i}" ${i==TV.a?'selected':''}>${L(x[2][0],x[2][1])}</option>`).join('')}</select></div>
 ${TV.a=='2'?`<div><label for="ti_pka">pKa</label><input id="ti_pka" data-tv="pka" type="number" step="any" value="${ESC(TV.pka)}" style="width:90px"></div>`:''}
 <div><label for="ti_va">${L('Acid volume (mL)','Volumen de ácido (mL)')}</label><input id="ti_va" data-tv="va" type="number" step="any" value="${ESC(TV.va)}" style="width:90px"></div>
 <div><label for="ti_ca">${L('Acid conc. (mol/L)','Conc. del ácido (mol/L)')}</label><input id="ti_ca" data-tv="ca" type="number" step="any" value="${ESC(TV.ca)}" style="width:90px"></div>
 <div><label for="ti_cb">${L('NaOH conc. (mol/L)','Conc. de NaOH (mol/L)')}</label><input id="ti_cb" data-tv="cb" type="number" step="any" value="${ESC(TV.cb)}" style="width:90px"></div></div><div id="tio"></div></div>`;tiCalc()}
function tiCalc(){const o=$('tio');if(!o)return;const va=parseFloat(TV.va),ca=parseFloat(TV.ca),cb=parseFloat(TV.cb),A=TA[+TV.a];let pka=A[1];if(TV.a=='2')pka=parseFloat(TV.pka);
 if(!(va>0&&ca>0&&cb>0&&va<=1000&&ca<=5&&cb<=5)||(TV.a=='2'&&!(pka>0&&pka<14))){o.innerHTML=`<p class="note">${L('Enter positive values (volume up to 1000 mL, concentrations up to 5 mol/L, pKa between 0 and 14).','Introduce valores positivos (volumen hasta 1000 mL, concentraciones hasta 5 mol/L, pKa entre 0 y 14).')}</p>`;return}
 const Ka=pka==null?0:Math.pow(10,-pka),veq=ca*va/cb,vmax=2*veq,N=240,pts=[];for(let i=0;i<=N;i++){const v=vmax*i/N;pts.push([v,phAt(ca,va,cb,v,Ka)])}
 const W=600,H=300,PL=44,PR=14,PT=12,PB=40,X=v=>PL+(W-PL-PR)*v/vmax,Y=p=>PT+(H-PT-PB)*(1-p/14);
 const peq=phAt(ca,va,cb,veq,Ka),p0=pts[0][1],phalf=Ka?phAt(ca,va,cb,veq/2,Ka):null;
 const ind=[['Methyl orange','Naranja de metilo',3.1,4.4],['Methyl red','Rojo de metilo',4.4,6.2],['Bromothymol blue','Azul de bromotimol',6.0,7.6],['Phenolphthalein','Fenolftaleína',8.2,10.0]];
 const fit=ind.filter(x=>peq>=x[2]-0.3&&peq<=x[3]+0.3);
 let g='';for(let p=0;p<=14;p+=2)g+=`<line x1="${PL}" x2="${W-PR}" y1="${Y(p)}" y2="${Y(p)}" style="stroke:var(--b)"/><text x="${PL-6}" y="${Y(p)+4}" text-anchor="end" style="fill:var(--m);font-size:11px">${p}</text>`;
 for(let k=0;k<=4;k++){const v=vmax*k/4;g+=`<text x="${X(v)}" y="${H-PB+16}" text-anchor="middle" style="fill:var(--m);font-size:11px">${NUM(v,3)}</text>`}
 const path=pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join(' ');
 const svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${L('Titration curve: pH against volume of NaOH added','Curva de titulación: pH frente al volumen de NaOH añadido')}" style="width:100%;max-width:${W}px;height:auto;display:block">${g}
 <line x1="${X(veq)}" x2="${X(veq)}" y1="${PT}" y2="${H-PB}" style="stroke:var(--m);stroke-dasharray:4 4"/>
 <path d="${path}" style="fill:none;stroke:var(--a);stroke-width:2.5"/>
 <circle cx="${X(veq)}" cy="${Y(peq)}" r="5" style="fill:var(--a)"/>${phalf!=null?`<circle cx="${X(veq/2)}" cy="${Y(phalf)}" r="5" style="fill:none;stroke:var(--a);stroke-width:2"/>`:''}
 <text x="${(PL+W-PR)/2}" y="${H-6}" text-anchor="middle" style="fill:var(--m);font-size:12px">${L('NaOH added (mL)','NaOH añadido (mL)')}</text>
 <text x="12" y="${(PT+H-PB)/2}" text-anchor="middle" transform="rotate(-90 12 ${(PT+H-PB)/2})" style="fill:var(--m);font-size:12px">pH</text></svg>`;
 o.innerHTML=`${svg}<div class="kv"><div><small>${L('Equivalence point','Punto de equivalencia')}</small>${NUM(veq,3)} mL · pH ${peq.toFixed(2)}</div>${phalf!=null?`<div><small>${L('Half-equivalence','Media equivalencia')}</small>${NUM(veq/2,3)} mL · pH ${phalf.toFixed(2)}</div>`:''}<div><small>${L("Starting pH","pH inicial")}</small>${p0.toFixed(2)}</div><div><small>${L('Indicator','Indicador')}</small>${fit.length?fit.map(x=>L(x[0],x[1])).join(', '):L('none of the usual ones fits well','ninguno de los habituales encaja bien')}</div></div>`+
 HOW([L(`Moles of acid = ${ca} mol/L × ${va} mL / 1000 = ${NUM(ca*va/1000,3)} mol. Equivalence when moles of NaOH = moles of acid: V = ${NUM(ca*va/1000,3)} / ${cb} × 1000 = ${NUM(veq,3)} mL.`,`Moles de ácido = ${ca} mol/L × ${va} mL / 1000 = ${NUM(ca*va/1000,3)} mol. Equivalencia cuando moles de NaOH = moles de ácido: V = ${NUM(ca*va/1000,3)} / ${cb} × 1000 = ${NUM(veq,3)} mL.`),
  L('Each point solves the charge balance [H⁺] + [Na⁺] = [OH⁻] + [A⁻], with [OH⁻] = Kw/[H⁺] (Kw = 1.0 × 10⁻¹⁴ at 25 °C)'+(Ka?' and [A⁻] = C·Ka/(Ka + [H⁺]).':' and [A⁻] = C for a strong acid.'),'Cada punto resuelve el balance de cargas [H⁺] + [Na⁺] = [OH⁻] + [A⁻], con [OH⁻] = Kw/[H⁺] (Kw = 1.0 × 10⁻¹⁴ a 25 °C)'+(Ka?' y [A⁻] = C·Ka/(Ka + [H⁺]).':' y [A⁻] = C para un ácido fuerte.')),
  Ka?L(`At half-equivalence [HA] = [A⁻], so pH ≈ pKa = ${NUM(pka,3)} (the open circle).`,`En la media equivalencia [HA] = [A⁻], así que pH ≈ pKa = ${NUM(pka,3)} (el círculo vacío).`):null,
  Ka?L('At equivalence only A⁻ remains, and it is a weak base, so the pH is above 7.','En la equivalencia solo queda A⁻, que es una base débil, por eso el pH es mayor que 7.'):L('At equivalence only Na⁺ and Cl⁻ remain, which do not change the pH, so it is 7.00.','En la equivalencia solo quedan Na⁺ y Cl⁻, que no cambian el pH, por eso es 7.00.'),
  L('A good indicator changes colour inside the steep part around the equivalence point.','Un buen indicador cambia de color dentro de la parte empinada alrededor del punto de equivalencia.')],L('Acetic acid pKa and indicator ranges: OpenStax Chemistry 2e (14.7 and Appendix H).','pKa del ácido acético y rangos de indicadores: OpenStax Chemistry 2e (14.7 y Apéndice H).'))}
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.tv;if(!k||k=='a')return;TV[k]=e.target.value;tiCalc()});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.tv;if(k!='a')return;TV.a=e.target.value;tiRender()});
clPaint();hooks.push(clPaint);

// ---------- 6a. plain-word search (idea 8) ----------
const SYN={NaCl:['table salt','salt','sal','sal de mesa','sal comun'],CH3COOH:['vinegar','vinagre'],NaHCO3:['baking soda','bicarbonato','bicarbonato de sodio'],H2O2:['peroxide','agua oxigenada'],CaO:['quicklime','cal viva'],'Ca(OH)2':['slaked lime','cal apagada'],
 C6H12O6:['blood sugar','dextrose','dextrosa','azucar de la sangre'],C2H5OH:['alcohol','ethyl alcohol','alcohol etilico'],Fe2O3:['rust','oxido','herrumbre'],NaOH:['lye','caustic soda','soda caustica','sosa caustica'],
 HCl:['muriatic acid','stomach acid','acido muriatico','acido del estomago'],CH4:['natural gas','gas natural'],CaCO3:['limestone','chalk','marble','caliza','tiza','marmol'],CO2:['dry ice','hielo seco'],'Mg(OH)2':['milk of magnesia','leche de magnesia'],
 H2SO4:['battery acid','acido de bateria'],Na2CO3:['washing soda','soda de lavar'],CaSO4:['gypsum','yeso'],SiO2:['sand','quartz','arena','cuarzo'],KNO3:['saltpetre','saltpeter','salitre'],H2O:['water','agua']};
const _bi=buildIdx;buildIdx=function(){_bi();for(const f in SYN){const e=IDX.find(x=>x.ty=='cp'&&x.id==f);if(e)SYN[f].forEach(w=>{const k=NORM(w);if(!e.k.includes(k))e.k.push(k)})}};
IDX=null;

// ---------- 6b. more glossary terms (idea 23) ----------
[['buffer','buffer','tampón (buffer)','A solution of a weak acid and its conjugate base (or a weak base and its conjugate acid) that resists changes in pH when small amounts of acid or base are added.','Disolución de un ácido débil y su base conjugada (o de una base débil y su ácido conjugado) que resiste cambios de pH al añadir pequeñas cantidades de ácido o base.',['acid','base','pka','ph']],
 ['ph','pH','pH','pH = −log[H⁺]. Below 7 is acidic, 7 is neutral and above 7 is basic at 25 °C; each unit is a tenfold change in [H⁺].','pH = −log[H⁺]. Menor que 7 es ácido, 7 es neutro y mayor que 7 es básico a 25 °C; cada unidad equivale a un cambio de diez veces en [H⁺].',['acid','base','buffer']],
 ['pka','pKa','pKa','pKa = −log Ka. The smaller the pKa, the stronger the acid; a buffer works best when pH is close to its pKa.','pKa = −log Ka. Cuanto menor es el pKa, más fuerte es el ácido; un tampón funciona mejor cuando el pH está cerca de su pKa.',['acid','buffer','ph']],
 ['keq','equilibrium constant (K)','constante de equilibrio (K)','Ratio of product to reactant activities at equilibrium, each raised to its coefficient. K > 1 favours products; K < 1 favours reactants. It changes only with temperature.','Cociente de las actividades de productos y reactivos en el equilibrio, cada una elevada a su coeficiente. K > 1 favorece los productos; K < 1, los reactivos. Solo cambia con la temperatura.',['gibbs','lechat']],
 ['lechat','Le Chatelier’s principle','principio de Le Chatelier','When a system at equilibrium is disturbed (concentration, pressure or temperature), it shifts in the direction that partly undoes the change.','Cuando un sistema en equilibrio se altera (concentración, presión o temperatura), se desplaza en el sentido que contrarresta en parte el cambio.',['keq']],
 ['catalyst','catalyst','catalizador','A substance that speeds up a reaction by offering a path with lower activation energy, without being used up. It does not change ΔH, ΔG or K.','Sustancia que acelera una reacción al ofrecer un camino con menor energía de activación, sin consumirse. No cambia ΔH, ΔG ni K.',['actE','enzyme']],
 ['actE','activation energy','energía de activación','The minimum energy colliding particles need to react. It sets how fast a reaction goes, not whether it is favourable.','Energía mínima que necesitan las partículas al chocar para reaccionar. Determina la velocidad de la reacción, no si es favorable.',['catalyst','gibbs']],
 ['enzyme','enzyme','enzima','A biological catalyst, usually a protein, that binds its substrate in an active site and lowers the activation energy of one specific reaction.','Catalizador biológico, casi siempre una proteína, que une su sustrato en un sitio activo y reduce la energía de activación de una reacción concreta.',['catalyst','actE']],
 ['limiting','limiting reactant','reactivo limitante','The reactant that runs out first and so fixes how much product can form; the others are left in excess.','El reactivo que se agota primero y por eso fija cuánto producto se puede formar; los demás quedan en exceso.',['mole']],
 ['titration','titration','titulación (valoración)','Adding a solution of known concentration from a burette until the reaction with the sample is complete, to find the sample’s concentration.','Añadir una disolución de concentración conocida desde una bureta hasta completar la reacción con la muestra, para hallar la concentración de esta.',['eqpoint','acid','base']],
 ['eqpoint','equivalence point','punto de equivalencia','The point in a titration where the moles added exactly match the moles in the sample, as the equation requires. An indicator’s colour change (end point) should be close to it.','Punto de una titulación en que los moles añadidos coinciden exactamente con los de la muestra, según la ecuación. El cambio de color del indicador (punto final) debe quedar cerca.',['titration','ph']],
 ['osmol','osmolality','osmolalidad','Concentration of dissolved particles per kilogram of water (mOsm/kg). In blood it is mostly set by Na⁺ and its anions, glucose and urea.','Concentración de partículas disueltas por kilogramo de agua (mOsm/kg). En la sangre depende sobre todo del Na⁺ y sus aniones, la glucosa y la urea.',['solub','ion']],
 ['aniongap','anion gap','anión gap','Na⁺ − (Cl⁻ + HCO₃⁻): an estimate of the anions not measured in blood. A high value with low bicarbonate points to an added acid.','Na⁺ − (Cl⁻ + HCO₃⁻): estimación de los aniones que no se miden en la sangre. Un valor alto con bicarbonato bajo apunta a un ácido añadido.',['anion','buffer']],
 ['unitcell','unit cell','celda unidad','The smallest repeating box of a crystal; stacking it in three directions builds the whole lattice.','La caja más pequeña que se repite en un cristal; apilada en tres direcciones construye toda la red.',['ionic','metallic']],
 ['sigfig','significant figures','cifras significativas','The digits of a measurement that carry meaning. Multiplying or dividing: keep the fewest significant figures; adding or subtracting: keep the fewest decimal places.','Los dígitos de una medida que tienen significado. Al multiplicar o dividir se conservan las menos cifras significativas; al sumar o restar, los menos decimales.',['spheat']],
 ['spheat','specific heat capacity','calor específico','Heat needed to raise 1 g of a substance by 1 K (J/(g·K)). Water’s is high, 4.184 J/(g·K), so it warms and cools slowly.','Calor necesario para elevar 1 K la temperatura de 1 g de una sustancia (J/(g·K)). El del agua es alto, 4.184 J/(g·K), por eso se calienta y enfría despacio.',['enthalpy','sigfig']]
].forEach(g=>{if(!GLOS.some(x=>x[0]==g[0]))GLOS.push(g)});

// ---------- 6c. reactions a compound takes part in (idea 24) ----------
const SUBD='₀₁₂₃₄₅₆₇₈₉',uni=f=>String(f).replace(/\^?(\d*)([+-])$/,(m,n,s)=>(n?[...n].map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''):'')+(s=='+'?'⁺':'⁻')).replace(/\d/g,d=>SUBD[d]);
const species=eq=>String(eq).split(/\s+(?:\+|→|⇌|↔|⟶)\s+/).map(s=>s.trim().replace(/^\d+\s+/,'').replace(/\((?:aq|s|l|g)\)$/,''));
const _cs=cpShow;cpShow=function(x){_cs(x);try{const d=$('cpd');if(!x||!x.f||!d)return;
 const rs=REACTIONS.filter(r=>[...r.R,...r.P].some(s=>s.f==x.f)),u=uni(x.f),cr=CR.map((r,i)=>[r,i]).filter(([r])=>species(r[3]).includes(u));
 if(!rs.length&&!cr.length)return;
 const box=document.createElement('details');box.className='card cprx';
 box.innerHTML=`<summary>${L('Reactions with this compound','Reacciones con este compuesto')} (${rs.length+cr.length})</summary>${rs.length?`<div class="row" style="margin-top:8px">${rs.slice(0,24).map(r=>chip('rx',r.id,rxH(r))).join('')}</div>`:''}${cr.length?`<p class="note" style="margin:10px 0 4px">${L('Course reactions','Reacciones del curso')}</p><div class="row">${cr.map(([r,i])=>`<button type="button" class="chip" data-crgo="${i}">${ESC(L(r[1],r[0]))}</button>`).join('')}</div>`:''}`;
 d.appendChild(box)}catch(e){console.error(e)}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-crgo]');if(!b)return;const i=+b.dataset.crgo;tab('cr');crOpen(i);const p=$('crp'+i);if(p)p.scrollIntoView({block:'nearest'})});

// ---------- 6d. PubChem lookup when nothing matches (idea 6, needs internet) ----------
const _cl=cpList;cpList=function(){_cl();const q=($('cpq').value||'').trim(),l=$('cpl');if(!l||q.length<3||l.querySelector('.cpi'))return;
 l.insertAdjacentHTML('beforeend',`<div class="card" id="pcbox" style="margin-top:8px"><p style="margin:0 0 8px">${L('Not in this site’s library.','No está en la biblioteca del sitio.')}</p><button type="button" class="chip" id="pcgo">${L('Look it up in PubChem','Buscar en PubChem')}</button> <span class="note">${L('Needs an internet connection.','Necesita conexión a internet.')}</span><div id="pco"></div></div>`);
 $('pcgo').onclick=()=>pubchem(q)};
$('cpq').oninput=()=>cpList();
async function pubchem(q){const o=$('pco');if(!o)return;o.innerHTML=`<p class="note">${L('Searching…','Buscando…')}</p>`;
 try{const r=await fetch('https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/'+encodeURIComponent(q)+'/property/MolecularFormula,MolecularWeight,IUPACName,Title/JSON');
  if(r.status==404){o.innerHTML=`<p class="note">${L('PubChem has no compound with that name. Try the English name.','PubChem no tiene un compuesto con ese nombre. Prueba con el nombre en inglés.')}</p>`;return}
  if(!r.ok)throw new Error(r.status);const j=await r.json(),p=j.PropertyTable&&j.PropertyTable.Properties&&j.PropertyTable.Properties[0];if(!p)throw new Error('empty');
  const cid=parseInt(p.CID,10);
  o.innerHTML=`<div class="kv" style="margin-top:10px"><div><small>${L('Name','Nombre')}</small>${ESC(p.Title||q)}</div><div><small>${L('Formula','Fórmula')}</small>${sub(ESC(p.MolecularFormula||''))}</div><div><small>${L('Molar mass','Masa molar')}</small>${ESC(p.MolecularWeight||'')} g/mol</div></div>${p.IUPACName?`<p class="note">IUPAC: ${ESC(p.IUPACName)}</p>`:''}<p class="note">${L('Data from PubChem (NIH), not checked by this site.','Datos de PubChem (NIH), no revisados por este sitio.')} ${cid>0?`<a href="https://pubchem.ncbi.nlm.nih.gov/compound/${cid}" target="_blank" rel="noopener">PubChem CID ${cid}</a>`:''}</p>`}
 catch(e){o.innerHTML=`<p class="note">${L('PubChem could not be reached. Check the connection and try again.','No se pudo conectar con PubChem. Revisa la conexión e inténtalo de nuevo.')}</p>`}}

// ---------- 6e. printing (idea 21) ----------
const crRow=$('crq')&&$('crq').parentNode;
if(crRow){const pb=document.createElement('button');pb.type='button';pb.className='chip';pb.id='crprint';const lb=()=>{pb.textContent='🖨 '+L('Print this list','Imprimir esta lista')};lb();hooks.push(lb);pb.onclick=()=>window.print();crRow.appendChild(pb)}
addEventListener('beforeprint',()=>{document.querySelectorAll('section.on details').forEach(d=>{if(!d.open){d.open=true;d.dataset.pr=1}})});
addEventListener('afterprint',()=>{document.querySelectorAll('details[data-pr]').forEach(d=>{d.open=false;delete d.dataset.pr})});

// ---------- 6f. unit cells (idea 15) ----------
const CELLS={NaCl:{a:5.64,n:['4 Na⁺ + 4 Cl⁻','4 Na⁺ + 4 Cl⁻'],cn:'6 : 6',t:['Rock salt: two interpenetrating face-centred cubic lattices.','Sal gema: dos redes cúbicas centradas en las caras entrelazadas.']},
 CsCl:{a:4.12,n:['1 Cs⁺ + 1 Cl⁻','1 Cs⁺ + 1 Cl⁻'],cn:'8 : 8',t:['Simple cubic Cl⁻ with one Cs⁺ in the centre (not body-centred cubic: the two ions differ).','Cl⁻ en cúbica simple con un Cs⁺ en el centro (no es cúbica centrada en el cuerpo: los dos iones son distintos).']},
 C:{a:3.567,n:['8 C','8 C'],cn:'4',t:['Diamond: each carbon bonded to four others in a tetrahedron (C–C 1.54 Å).','Diamante: cada carbono unido a otros cuatro en un tetraedro (C–C 1.54 Å).']}};
function cellAtoms(k){const A=[],add=(e,x,y,z)=>{if([x,y,z].every(v=>v>=-1e-6&&v<=1+1e-6))A.push([e,x,y,z])};
 if(k=='NaCl'){for(let i=0;i<=2;i++)for(let j=0;j<=2;j++)for(let l=0;l<=2;l++)add((i+j+l)%2?'Na':'Cl',i/2,j/2,l/2)}
 if(k=='CsCl'){for(let i=0;i<=1;i++)for(let j=0;j<=1;j++)for(let l=0;l<=1;l++)add('Cl',i,j,l);add('Cs',.5,.5,.5)}
 if(k=='C'){const f=[[0,0,0],[0,.5,.5],[.5,0,.5],[.5,.5,0]],seen=new Set();for(const b of [[0,0,0],[.25,.25,.25]])for(const p of f)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let l=-1;l<=1;l++){const x=p[0]+b[0]+i,y=p[1]+b[1]+j,z=p[2]+b[2]+l,key=[x,y,z].map(v=>v.toFixed(3)).join();if(!seen.has(key)){seen.add(key);add('C',x,y,z)}}}
 return A}
window.cellAtoms=cellAtoms;
const rf=$('rf');let cellV=null,cellK='NaCl';
if(rf){const d=document.createElement('details');d.className='card';d.id='cells';rf.insertBefore(d,rf.children[1]||null);
 const paint=()=>{const C=CELLS[cellK];d.querySelector('summary')?0:0;
  d.innerHTML=`<summary><b>${L('Unit cells in 3D','Celdas unidad en 3D')}</b></summary><div class="bar" style="margin-top:10px">${Object.keys(CELLS).map(k=>`<button type="button" class="chip${k==cellK?' on':''}" data-cell="${k}">${k=='C'?L('Diamond (C)','Diamante (C)'):k}</button>`).join('')}</div>
  <div class="kv"><div><small>${L('Edge a','Arista a')}</small>${C.a} Å</div><div><small>${L('Per cell','Por celda')}</small>${L(C.n[0],C.n[1])}</div><div><small>${L('Coordination','Coordinación')}</small>${C.cn}</div></div><p class="note">${L(C.t[0],C.t[1])} ${L('Ions are drawn small so you can see inside; atoms on corners, edges and faces are shared with neighbouring cells.','Los iones se dibujan pequeños para ver el interior; los átomos de vértices, aristas y caras se comparten con las celdas vecinas.')}</p>
  <div id="cellbox" class="m3box" style="position:relative;height:320px;border-radius:12px;overflow:hidden;background:var(--m3bg)"></div><p class="note" id="cellmsg"></p>`;
  if(d.open)cellDraw()};
 d.addEventListener('toggle',()=>{if(d.open)cellDraw()});d.addEventListener('click',e=>{const b=e.target.closest('[data-cell]');if(!b)return;cellK=b.dataset.cell;cellV=null;paint()});
 paint();hooks.push(paint)}
window.cellBg=bg=>{if(cellV&&cellV.setBackgroundColor){cellV.setBackgroundColor(bg);cellV.render()}};
function cellDraw(){const box=$('cellbox');if(!box||typeof m3load!='function')return;const msg=$('cellmsg');
 m3load().then(()=>{if(!window.$3Dmol)throw 0;box.innerHTML='';const v=$3Dmol.createViewer(box,{backgroundColor:(window.M3BG?M3BG():'#0a0c10')});cellV=v;
  const C=CELLS[cellK],A=cellAtoms(cellK).map(([e,x,y,z])=>[e,x*C.a,y*C.a,z*C.a]),col={Na:'#a78bfa',Cl:'#4ade80',Cs:'#f59e0b',C:'#9ca3af'},rad={Na:.45,Cl:.6,Cs:.6,C:.3};
  A.forEach(([e,x,y,z])=>v.addSphere({center:{x,y,z},radius:rad[e],color:col[e]}));
  const a=C.a,E=[[0,0,0],[a,0,0],[0,a,0],[0,0,a],[a,a,0],[a,0,a],[0,a,a],[a,a,a]];
  E.forEach((p,i)=>E.forEach((q,j)=>{if(j>i&&[0,1,2].filter(k=>p[k]!=q[k]).length==1)v.addCylinder({start:{x:p[0],y:p[1],z:p[2]},end:{x:q[0],y:q[1],z:q[2]},radius:.03,color:'#94a3b8',dashed:true})}));
  if(cellK=='C')A.forEach((p,i)=>A.forEach((q,j)=>{if(j>i){const dd=Math.hypot(p[1]-q[1],p[2]-q[2],p[3]-q[3]);if(dd<1.6)v.addCylinder({start:{x:p[1],y:p[2],z:p[3]},end:{x:q[1],y:q[2],z:q[3]},radius:.12,color:'#cbd5e1'})}}));
  v.zoomTo();v.render();if(msg)msg.textContent=Object.entries(col).filter(([e])=>A.some(x=>x[0]==e)).map(([e,c])=>e+': '+({Na:L('purple','morado'),Cl:L('green','verde'),Cs:L('orange','naranja'),C:L('grey','gris')}[e])).join(' · ')})
 .catch(()=>{if(msg)msg.textContent=L('The 3D viewer could not load.','No se pudo cargar el visor 3D.')})}
})();
