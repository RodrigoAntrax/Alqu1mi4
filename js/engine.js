/* engine.js — formula parser, equation balancer, reaction predictor, ionic equations, thermodynamics lookup.
   Only produces products when a documented rule applies; otherwise returns an explicit status. */
const ATM={};S.forEach((s,i)=>ATM[s]=M[i]);
function parseF(s){let q=0;const m=s.match(/\^(\d*)([+-])$/);if(m){q=(m[1]?+m[1]:1)*(m[2]=='+'?1:-1);s=s.slice(0,m.index)}
 const st=[{}];let i=0;
 while(i<s.length){const c=s[i];
  if(c=='('){st.push({});i++}
  else if(c==')'){i++;let n='';while(/\d/.test(s[i]||''))n+=s[i++];const top=st.pop(),k=+(n||1),cur=st[st.length-1];for(const e in top)cur[e]=(cur[e]||0)+top[e]*k}
  else{const mm=s.slice(i).match(/^([A-Z][a-z]?)(\d*)/);if(!mm)throw Error('bad formula '+s);const cur=st[st.length-1];cur[mm[1]]=(cur[mm[1]]||0)+(+(mm[2]||1));i+=mm[0].length}}
 return {el:st[0],q}}
const fmass=f=>Object.entries(parseF(f).el).reduce((t,[e,n])=>t+n*ATM[e],0);
function balance(R,P){const sp=[...R,...P].map(parseF),n=sp.length,els=[...new Set(sp.flatMap(x=>Object.keys(x.el)))];
 const sg=j=>j<R.length?1:-1,rows=els.map(e=>sp.map((x,j)=>(x.el[e]||0)*sg(j)));
 if(sp.some(x=>x.q))rows.push(sp.map((x,j)=>x.q*sg(j)));
 const F=(a,b=1)=>{const g=gcd(a,b)||1;if(b<0){a=-a;b=-b}return [a/g,b/g]},add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]),inv=x=>F(x[1],x[0]);
 const A=rows.map(r=>r.map(v=>F(v))),piv=[];let r=0;
 for(let c=0;c<n&&r<A.length;c++){let p=-1;for(let i=r;i<A.length;i++)if(A[i][c][0]!==0){p=i;break}if(p<0)continue;[A[r],A[p]]=[A[p],A[r]];const iv=inv(A[r][c]);A[r]=A[r].map(x=>mul(x,iv));
  for(let i=0;i<A.length;i++)if(i!==r&&A[i][c][0]!==0){const f=A[i][c];A[i]=A[i].map((x,k)=>add(x,mul(F(-f[0],f[1]),A[r][k])))}piv.push(c);r++}
 const free=[...Array(n).keys()].filter(c=>!piv.includes(c));if(free.length!==1)return null;
 const fc=free[0],sol_=Array(n).fill(null);sol_[fc]=F(1);piv.forEach((c,i)=>{sol_[c]=F(-A[i][fc][0],A[i][fc][1])});
 let L=1;sol_.forEach(x=>{L=L*x[1]/gcd(L,x[1])});let v=sol_.map(x=>x[0]*(L/x[1]));const g=v.reduce((a,b)=>gcd(a,b));v=v.map(x=>x/g);
 if(v.every(x=>x<0))v=v.map(x=>-x);return v.every(x=>x>0)?v:null}
const SP_=(f,st,extra)=>Object.assign({f,st,ions:null},extra);
const WATER=()=>SP_('H2O','l'),CO2G=()=>SP_('CO2','g'),H2G=()=>SP_('H2','g');
function saltSp(c,a){const m=mk(c,a),s=sol(c,a),st=s=='s'?'aq':'s';return SP_(m.f,st,{ions:st=='aq'?[{id:c,n:m.cn},{id:a,n:m.an}]:null,sol:s,c,a,ksp:KSP[m.f]??null})}
function msol(c,a){const m=mk(c,a),k=KSP[m.f];if(!k)return null;return Math.pow(k/(Math.pow(m.cn,m.cn)*Math.pow(m.an,m.an)),1/(m.cn+m.an))} // molar solubility from Ksp
function acidSp(x){return SP_(x.f,'aq',{ions:x.strong?[{id:'H+',n:x.n},{id:x.an,n:1}]:null})}
function baseSp(b){if(b.f=='NH3')return SP_('NH3','aq');return SP_(b.f,b.st=='s'?'s':'aq',{ions:b.st=='s'?null:[{id:b.cat_,n:1},{id:'OH-',n:b.n}]})}
function itemSp(x){return x.t=='acid'?acidSp(x):x.t=='base'?baseSp(x):x.t=='salt'?SP_(x.f,x.sol=='s'?'aq':'s',{ions:x.sol=='s'?[{id:x.c,n:x.cn},{id:x.a,n:x.an}]:null,sol:x.sol}):x.t=='metal'?SP_(x.f,'s'):SP_(x.f,'aq')}
const T2=(en,es)=>({en,es});
const TYPES={neut:T2('Acid–base neutralization','Neutralización ácido–base'),gas:T2('Acid–base reaction, gas-forming','Reacción ácido–base con formación de gas'),
 ppt:T2('Precipitation (double displacement)','Precipitación (doble desplazamiento)'),sd:T2('Single displacement (redox)','Desplazamiento simple (redox)'),
 pt:T2('Proton transfer (weak acid and conjugate base)','Transferencia de protón (ácido débil y base conjugada)'),amm:T2('Ammonium + hydroxide (gas-forming)','Amonio + hidróxido (formación de gas)'),
 hw:T2('Weak acid displaced by a strong acid','Ácido débil desplazado por un ácido fuerte')};
function finish(R,P,type,txt,flags={}){const co=balance(R.map(x=>x.f),P.map(x=>x.f));
 if(!co)return {status:'nodata',why:T2('The equation could not be balanced unambiguously, so no result is given.','La ecuación no pudo balancearse de forma única, por lo que no se muestra resultado.')};
 R.forEach((x,i)=>x.c=co[i]);P.forEach((x,i)=>x.c=co[R.length+i]);
 const ion=expand(R,P);return Object.assign({status:'reaction',type:TYPES[type],R,P,mol:{R,P},ion,why:txt.why,obs:txt.obs,rev:txt.rev,notes:txt.notes||null,kind:type},flags)}
function expand(R,P){const side=L=>{const out=[];L.forEach(x=>{if(x.ions)x.ions.forEach(i=>out.push({k:ISTR(i.id),s:ISTR(i.id),st:'aq',c:x.c*i.n}));else out.push({k:x.f+'|'+x.st,s:x.f,st:x.st,c:x.c})});
  const m=new Map();out.forEach(o=>{if(m.has(o.k))m.get(o.k).c+=o.c;else m.set(o.k,Object.assign({},o))});return m};
 const l=side(R),r=side(P),tot={R:[...l.values()].map(o=>Object.assign({},o)),P:[...r.values()].map(o=>Object.assign({},o))};
 for(const [k,o] of l)if(r.has(k)&&o.st=='aq'&&k.includes('^')){const m=Math.min(o.c,r.get(k).c);o.c-=m;r.get(k).c-=m}
 return {total:tot,net:{R:[...l.values()].filter(o=>o.c>0),P:[...r.values()].filter(o=>o.c>0)}}}
const NONE=(en,es)=>({status:'none',why:T2(en,es)}),COND=(en,es)=>({status:'cond',why:T2(en,es)}),NODATA=()=>({status:'nodata',why:T2('No validated reaction is available for this combination in the current database.','No hay una reacción validada para esta combinación en la base de datos actual.')});
const isCarb=x=>x.t=='salt'&&(x.a=='CO32-'||x.a=='HCO3-');
function predict(A,B){if(A===B)return NONE('Select two different substances.','Selecciona dos sustancias distintas.');if(A.nomix||B.nomix)return NODATA();
 const by=t=>A.t==t?A:B.t==t?B:null,o=x=>x===A?B:A,nm=(a,b)=>a.t==b;
 if(A.t=='mol'||B.t=='mol')return NODATA();
 const ac=by('acid'),ba=by('base'),sa=by('salt'),me=by('metal');
 if(A.t=='metal'&&B.t=='metal')return NODATA();
 if(me){const x=o(me),M_=me.f;
  if(x.t=='acid'){if(['HNO3','H2SO4','H3PO4','H2CO3'].includes(x.f))return COND('With oxidizing or polyprotic acids the products depend on concentration and conditions (for example NOₓ or SO₂ instead of H₂). Not modelled.','Con ácidos oxidantes o poliprótidos los productos dependen de la concentración y las condiciones (por ejemplo NOₓ o SO₂ en lugar de H₂). No se modela.');
   if(!(M_ in MOX))return NODATA();
   const ms=SP_(M_,'s'),R=[ms,acidSp(x)],P=[saltSp(MOX[M_],x.an),H2G()];if(bad(MOX[M_],x.an))return NODATA();
   if(M_=='Cu'||M_=='Ag')return NONE(`${M_} lies below hydrogen in the activity series, so it cannot reduce H⁺ from this acid: no net reaction.`,`${M_} está debajo del hidrógeno en la serie de actividad, por lo que no reduce el H⁺ de este ácido: no hay reacción neta.`);
   return finish(R,P,'sd',{why:T2(`${M_} is above hydrogen in the activity series, so it is oxidized and H⁺ is reduced to H₂ gas.`,`${M_} está por encima del hidrógeno en la serie de actividad: se oxida y el H⁺ se reduce a H₂ gas.`),obs:T2('Bubbles of H₂ gas; the metal dissolves.','Burbujas de H₂ gas; el metal se disuelve.'),rev:false,
    notes:M_=='Al'?T2('Aluminium is protected by an oxide layer, so the reaction can be slow to start (kinetics, not thermodynamics).','El aluminio está protegido por una capa de óxido, por lo que puede iniciar lentamente (cinética, no termodinámica).'):null})}
  if(x.t=='salt'){const cm=METAL[x.c];if(!cm||x.sol!='s')return NONE('The salt is not dissolved, so there is no net reaction in water.','La sal no está disuelta, por lo que no hay reacción neta en agua.');
   if(x.c=='Fe3+')return COND('Fe³⁺ is reduced to Fe²⁺ by many metals; the outcome depends on conditions. Not modelled.','El Fe³⁺ es reducido a Fe²⁺ por muchos metales; el resultado depende de las condiciones. No se modela.');
   if(x.c=='NH4+'||!(cm in RANK))return NONE('The metal is not more reactive than the cation: no net reaction.','El metal no es más reactivo que el catión: no hay reacción neta.');
   if(!(M_ in MOX)||M_==cm)return NONE('No displacement: same metal.','Sin desplazamiento: mismo metal.');
   if(RANK[M_]<RANK[cm]){const ox=MOX[M_];if(bad(ox,x.a))return NODATA();
    const R=[SP_(M_,'s'),saltSp(x.c,x.a)],P=[saltSp(ox,x.a),SP_(cm,'s')];R[1]=itemSp(x);
    return finish(R,P,'sd',{why:T2(`${M_} is above ${cm} in the activity series, so ${M_} gives up electrons to ${cm} ions and displaces it from solution.`,`${M_} está por encima de ${cm} en la serie de actividad: cede electrones a los iones ${cm} y lo desplaza de la disolución.`),obs:T2(`${cm} deposits as a solid on the ${M_}; the colour of the solution may change.`,`El ${cm} se deposita como sólido sobre el ${M_}; el color de la disolución puede cambiar.`),rev:false})}
   return NONE(`${M_} is less reactive than ${cm}, so it cannot displace it: no net reaction.`,`${M_} es menos reactivo que ${cm}, por lo que no puede desplazarlo: no hay reacción neta.`)}
  if(x.t=='base'){return (M_=='Al'||M_=='Zn')?COND('Amphoteric metals react with strong bases to form complex ions; not modelled.','Los metales anfóteros reaccionan con bases fuertes formando iones complejos; no se modela.'):NONE('No net reaction: the metal is not oxidized by hydroxide.','No hay reacción neta: el metal no se oxida con el hidróxido.')}}
 if(ac&&ba){
  if(ac.f=='H2CO3')return COND('H₂CO₃ is not isolated: in water it is mostly dissolved CO₂.','El H₂CO₃ no se aísla: en agua es principalmente CO₂ disuelto.');
  if(ba.f=='NH3'){const R=[acidSp(ac),SP_('NH3','aq')],P=[saltSp('NH4+',ac.an)];if(ac.n>1)return COND('Polyprotic acids give different products depending on the ratio of reagents.','Los ácidos poliprótidos dan productos distintos según la proporción de reactivos.');
   return finish(R,P,'neut',{why:T2('Ammonia is a Brønsted–Lowry base: it accepts H⁺ from the acid to form NH₄⁺. No water is produced.','El amoníaco es una base de Brønsted–Lowry: acepta H⁺ del ácido y forma NH₄⁺. No se produce agua.'),obs:T2('Heat is released; the solution stays clear.','Se libera calor; la disolución permanece transparente.'),rev:!ac.strong})}
  const R=[acidSp(ac),baseSp(ba)],P=[saltSp(ba.cat_,ac.an),WATER()];
  return finish(R,P,'neut',{why:T2('H⁺ from the acid combines with OH⁻ from the base to form water; the remaining ions form a salt. This is a Brønsted–Lowry proton transfer.','El H⁺ del ácido se combina con el OH⁻ de la base para formar agua; los demás iones forman una sal. Es una transferencia de protón de Brønsted–Lowry.'),
   obs:T2('The solution warms (exothermic); a solid dissolves or a precipitate forms depending on the salt’s solubility.','La disolución se calienta (exotérmica); un sólido se disuelve o se forma un precipitado según la solubilidad de la sal.'),rev:!(ac.strong&&ba.strong),
   notes:ac.n>1?T2('Idealised complete neutralization; with polyprotic acids the product depends on the acid:base ratio.','Neutralización completa idealizada; con ácidos poliprótidos el producto depende de la proporción ácido:base.'):null})}
 if(ac&&sa){const s=sa;
  if(ac.f=='H2CO3')return COND('H₂CO₃ is not isolated: in water it is mostly dissolved CO₂.','El H₂CO₃ no se aísla: en agua es principalmente CO₂ disuelto.');
  if(isCarb(s)){if(ac.n>1&&!ac.strong)return COND('The stoichiometry depends on the acid:salt ratio (stepwise protonation).','La estequiometría depende de la proporción ácido:sal (protonación por pasos).');
   const R=[acidSp(ac),itemSp(s)],P=[saltSp(s.c,ac.an),WATER(),CO2G()];if(bad(s.c,ac.an))return NODATA();
   return finish(R,P,'gas',{why:T2(`The acid donates H⁺ to ${s.a=='HCO3-'?'hydrogencarbonate':'carbonate'}, forming carbonic acid (H₂CO₃). H₂CO₃ is unstable and decomposes into water and CO₂ gas. The escape of CO₂ drives the reaction forward. It is an acid–base reaction classified as gas-forming.`,`El ácido cede H⁺ al ${s.a=='HCO3-'?'hidrogenocarbonato':'carbonato'} y forma ácido carbónico (H₂CO₃). El H₂CO₃ es inestable y se descompone en agua y CO₂ gas. La salida del CO₂ empuja la reacción hacia los productos. Es una reacción ácido–base clasificada como formación de gas.`),
    obs:T2('Fizzing (effervescence) as CO₂ gas is released.','Efervescencia por la liberación de CO₂ gas.'),rev:T2('Reversible in a closed vessel (CO₂ + H₂O ⇌ H₂CO₃); effectively one-way when CO₂ escapes.','Reversible en recipiente cerrado (CO₂ + H₂O ⇌ H₂CO₃); prácticamente unidireccional si el CO₂ escapa.')})}
  const X=s.a,wk=ACID_BY_AN[X],p1=saltSp(s.c,ac.an),p2=wk?acidSp(wk):null;
  if(bad(s.c,ac.an))return NODATA();
  if(wk&&ac.strong&&!wk.strong&&wk.f!='H2CO3'&&ac.n==1&&wk.n==1){return finish([acidSp(ac),itemSp(s)],[p1,acidSp(wk)],'hw',{why:T2(`A strong acid fully gives up H⁺; ${X=='CH3COO-'?'acetate':'the anion'} is the conjugate base of a weak acid and takes up H⁺, forming the weak acid.`,'Un ácido fuerte cede completamente su H⁺; el anión es la base conjugada de un ácido débil y capta el H⁺, formando el ácido débil.'),obs:T2('No visible change (ions stay dissolved).','Sin cambio visible (los iones siguen disueltos).'),rev:true})}
  if(wk&&!ac.strong&&!wk.strong&&ac.n==1&&wk.n==1&&ac.Ka[0]>wk.Ka[0]){return finish([acidSp(ac),itemSp(s)],[p1,acidSp(wk)],'pt',{why:T2(`The stronger acid (larger Ka) transfers H⁺ to the conjugate base of the weaker acid. K ≈ Ka(acid)/Ka(conjugate acid) = ${(ac.Ka[0]/wk.Ka[0]).toPrecision(2)}, so the equilibrium favours products only modestly.`,'El ácido más fuerte (Ka mayor) transfiere H⁺ a la base conjugada del ácido más débil. K ≈ Ka(ácido)/Ka(ácido conjugado) = '+(ac.Ka[0]/wk.Ka[0]).toPrecision(2)+', por lo que el equilibrio favorece los productos solo modestamente.'),obs:T2('No visible change.','Sin cambio visible.'),rev:true})}
  if(p1.sol=='i'||p1.sol=='sl'){const ppt=p1.sol=='i';
   if(!ppt)return COND('The product is only slightly soluble; whether a solid forms depends on concentration.','El producto es poco soluble; que se forme un sólido depende de la concentración.');
   if(!p2)return NODATA();
   if(s.sol!='s'&&!(wk&&!wk.strong&&ac.strong)){ // the salt is already a (poorly) soluble solid: swapping only helps if the product is clearly less soluble
    const a_=msol(s.c,s.a),b_=msol(s.c,ac.an);
    if(!(a_&&b_&&b_<a_/10))return NONE('No net reaction: the solid is not dissolved by this acid (its anion is the conjugate base of a strong acid, so it is not protonated) and the possible product is not clearly less soluble than the solid you started with.','No hay reacción neta: el ácido no disuelve el sólido (su anión es la base conjugada de un ácido fuerte, por lo que no se protona) y el producto posible no es claramente menos soluble que el sólido de partida.');
   }
   if(!ac.strong&&wk&&wk.strong){ // weak acid + salt of a strong acid -> insoluble salt of the weak acid
    const Kt=(ac.Ka||[]).reduce((t,k)=>t*(k||1),1),ks=KSP[p1.f];
    if(!ks)return COND('A weak acid is being asked to give a strong acid; whether the solid forms depends on concentration and pH. Not modelled.','Se pide a un ácido débil producir un ácido fuerte; que se forme el sólido depende de la concentración y el pH. No se modela.');
    const K=Math.pow(Kt,mk(s.c,ac.an).an)/ks;
    if(K<1)return NONE(`No net reaction: a weak acid cannot supply enough anion to form this solid. The strong acid that would form also dissolves it (K ≈ ${K.toExponential(1)} for the precipitation, far below 1).`,`No hay reacción neta: un ácido débil no aporta suficiente anión para formar este sólido. El ácido fuerte que se formaría también lo disolvería (K ≈ ${K.toExponential(1)} para la precipitación, muy por debajo de 1).`);
   }
   const R=[acidSp(ac),itemSp(s)],P=[p1];P.push(p2);
   return finish(R,P,'ppt',{why:T2('Two aqueous reactants swap ions and one possible product is insoluble (solubility rules), so it leaves the solution as a solid.','Dos reactivos acuosos intercambian iones y uno de los productos posibles es insoluble (reglas de solubilidad), por lo que sale de la disolución como sólido.'),obs:T2('A solid precipitate appears.','Aparece un precipitado sólido.'),rev:false})}
  return NONE('Swapping the ions gives only soluble, fully dissociated products, so the ions just stay in solution (spectator ions): a physical mixture, no net reaction.','Al intercambiar los iones solo se obtienen productos solubles y totalmente disociados, por lo que los iones permanecen en disolución (iones espectadores): mezcla física, sin reacción neta.')}
 if(A.t=='acid'&&B.t=='acid')return NONE('Mixing two acids gives no net reaction (both donate H⁺; no base is present).','Mezclar dos ácidos no produce reacción neta (ambos ceden H⁺; no hay base).');
 if(A.t=='base'&&B.t=='base')return NONE('Mixing two bases gives no net reaction.','Mezclar dos bases no produce reacción neta.');
 if(ba&&sa){const s=sa,Bs=ba;
  if(Bs.f=='NH3')return NODATA();
  if(s.a=='HCO3-'){const R=[baseSp(Bs),itemSp(s)],P=Bs.cat_==s.c?[saltSp(s.c,'CO32-'),WATER()]:[saltSp(s.c,'CO32-'),saltSp(Bs.cat_,'CO32-'),WATER()];
   return finish(R,P,'neut',{why:T2('Hydroxide removes H⁺ from hydrogencarbonate (an amphiprotic ion), giving carbonate and water.','El hidróxido retira el H⁺ del hidrogenocarbonato (un ion anfiprótico), dando carbonato y agua.'),obs:T2('No visible change unless a carbonate precipitates.','Sin cambio visible, salvo que precipite un carbonato.'),rev:true})}
  if(s.c=='NH4+'){return finish([baseSp(Bs),itemSp(s)],[SP_('NH3','g'),WATER(),saltSp(Bs.cat_,s.a)],'amm',{why:T2('Hydroxide removes H⁺ from NH₄⁺, producing ammonia gas and water.','El hidróxido retira un H⁺ del NH₄⁺ y produce amoníaco gas y agua.'),obs:T2('Pungent ammonia gas is released.','Se libera amoníaco gas de olor penetrante.'),rev:false,notes:T2('Ammonia is toxic and irritating.','El amoníaco es tóxico e irritante.')})}
  if(bad(Bs.cat_,s.a)||bad(s.c,'OH-'))return COND('The products would be unstable or undergo further reactions.','Los productos serían inestables o reaccionarían más.');
  const p1=saltSp(Bs.cat_,s.a),p2=saltSp(s.c,'OH-');if(s.sol!='s'||Bs.st=='s')return NONE('A solid does not dissolve, so there is no net reaction in water.','Un sólido que no se disuelve no reacciona de forma neta en agua.');
  if(p2.sol=='i'||p1.sol=='i'){return finish([baseSp(Bs),itemSp(s)],[p1,p2],'ppt',{why:T2('The ions swap partners and one product is insoluble (solubility rules), so it precipitates.','Los iones intercambian pareja y uno de los productos es insoluble (reglas de solubilidad), por lo que precipita.'),obs:T2('A solid precipitate forms.','Se forma un precipitado sólido.'),rev:false})}
  return NONE('Swapping ions gives only soluble products: spectator ions, no net reaction.','Al intercambiar iones solo se obtienen productos solubles: iones espectadores, sin reacción neta.')}
 if(A.t=='salt'&&B.t=='salt'){const s1=A,s2=B;
  if(s1.c==s2.c||s1.a==s2.a)return NONE('The salts share an ion, so exchanging partners gives the same compounds: no net reaction.','Las sales comparten un ion, por lo que al intercambiar parejas resultan los mismos compuestos: no hay reacción neta.');
  if(s1.sol!='s'||s2.sol!='s')return NONE('One reagent is an insoluble solid and does not dissolve, so it is a physical mixture.','Un reactivo es un sólido insoluble y no se disuelve: es una mezcla física.');
  if(bad(s1.c,s2.a)||bad(s2.c,s1.a))return COND('One of the possible products is unstable (hydrolysis or redox), so the outcome depends on conditions. Not modelled.','Uno de los productos posibles es inestable (hidrólisis o redox), por lo que el resultado depende de las condiciones. No se modela.');
  const p1=saltSp(s1.c,s2.a),p2=saltSp(s2.c,s1.a);
  if(p1.sol=='i'||p2.sol=='i')return finish([itemSp(s1),itemSp(s2)],[p1,p2],'ppt',{why:T2('Two soluble salts swap ions; at least one product is insoluble (solubility rules), so it leaves solution as a solid. The other ions are spectators.','Dos sales solubles intercambian iones; al menos un producto es insoluble (reglas de solubilidad), por lo que sale de la disolución como sólido. Los demás iones son espectadores.'),obs:T2('A solid precipitate forms.','Se forma un precipitado sólido.'),rev:false});
  if(p1.sol=='sl'||p2.sol=='sl')return COND('One product is only slightly soluble; whether it precipitates depends on concentration.','Un producto es poco soluble; que precipite depende de la concentración.');
  return NONE('Swapping ions gives only soluble products, so all ions stay dissolved (spectator ions): no net reaction.','Al intercambiar iones solo se obtienen productos solubles, por lo que todos los iones permanecen disueltos (espectadores): no hay reacción neta.')}
 return NODATA()}
// thermodynamics from the net ionic equation, only if every species has data in SP
function spKey(o){const base=o.k&&o.k.includes('^')?o.k:o.s;const cand=[base+'('+o.st+')',base];for(const k of cand)if(SP[k])return k;return null}
function thermoNet(net){const g=L=>L.map(o=>({k:spKey(o),c:o.c}));const r=g(net.R),p=g(net.P);if([...r,...p].some(x=>!x.k))return null;
 const s=(L,i)=>L.reduce((t,x)=>t+x.c*SP[x.k][i],0);return {H:s(p,0)-s(r,0),S:s(p,1)-s(r,1)}}
