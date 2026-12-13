/* data.js — chemistry knowledge base (ions, acids, bases, salts, constants, sources).
   Every record carries its provenance in SRC; values not found in a source are left null. */
const SRC={
 os14:'OpenStax Chemistry 2e, Ch. 14 (acids/bases) and Appendices H–I',
 os15:'OpenStax Chemistry 2e, Ch. 15 and Appendix J (solubility products)',
 os4:'OpenStax Chemistry 2e, Ch. 4 (solubility rules, reaction types)',
 c210:'Chem 210 notes (Jasperse), strong acids/bases and solubility chapters',
 os78:'OpenStax Chemistry 2e, Ch. 7–8 (Lewis, VSEPR, hybridisation)',
 os13:'OpenStax Chemistry 2e, Ch. 13 (equilibrium)',
 os12:'OpenStax Chemistry 2e, Ch. 12 (kinetics)',
 os16:'OpenStax Chemistry 2e, Ch. 16 (thermodynamics)',
 atct:'ATcT v1.228 (Argonne), enthalpies of formation'};
const ION={
'H+':{f:'H',q:1,en:'hydrogen',es:'hidrógeno'},'Na+':{f:'Na',q:1,en:'sodium',es:'sodio'},'K+':{f:'K',q:1,en:'potassium',es:'potasio'},
'NH4+':{f:'NH4',q:1,poly:1,en:'ammonium',es:'amonio'},'Ca2+':{f:'Ca',q:2,en:'calcium',es:'calcio'},'Mg2+':{f:'Mg',q:2,en:'magnesium',es:'magnesio'},
'Ba2+':{f:'Ba',q:2,en:'barium',es:'bario'},'Ag+':{f:'Ag',q:1,en:'silver',es:'plata'},'Pb2+':{f:'Pb',q:2,en:'lead(II)',es:'plomo(II)'},
'Fe3+':{f:'Fe',q:3,en:'iron(III)',es:'hierro(III)'},'Fe2+':{f:'Fe',q:2,en:'iron(II)',es:'hierro(II)'},'Cu2+':{f:'Cu',q:2,en:'copper(II)',es:'cobre(II)'},
'Zn2+':{f:'Zn',q:2,en:'zinc',es:'cinc'},'Al3+':{f:'Al',q:3,en:'aluminium',es:'aluminio'},
'Cl-':{f:'Cl',q:-1,en:'chloride',es:'cloruro'},'Br-':{f:'Br',q:-1,en:'bromide',es:'bromuro'},'I-':{f:'I',q:-1,en:'iodide',es:'yoduro'},
'F-':{f:'F',q:-1,en:'fluoride',es:'fluoruro'},'NO3-':{f:'NO3',q:-1,poly:1,en:'nitrate',es:'nitrato'},'SO42-':{f:'SO4',q:-2,poly:1,en:'sulfate',es:'sulfato'},
'CO32-':{f:'CO3',q:-2,poly:1,en:'carbonate',es:'carbonato'},'HCO3-':{f:'HCO3',q:-1,poly:1,en:'hydrogencarbonate',es:'hidrogenocarbonato'},
'OH-':{f:'OH',q:-1,poly:1,en:'hydroxide',es:'hidróxido'},'CH3COO-':{f:'CH3COO',q:-1,poly:1,en:'acetate',es:'acetato'},
'PO43-':{f:'PO4',q:-3,poly:1,en:'phosphate',es:'fosfato'},'CrO42-':{f:'CrO4',q:-2,poly:1,en:'chromate',es:'cromato'}};
const ISTR=id=>{const i=ION[id],a=Math.abs(i.q);return i.f+'^'+(a>1?a:'')+(i.q>0?'+':'-')};
const METAL={'Na+':'Na','K+':'K','Ca2+':'Ca','Ba2+':'Ba','Mg2+':'Mg','Al3+':'Al','Zn2+':'Zn','Fe2+':'Fe','Fe3+':'Fe','Pb2+':'Pb','Cu2+':'Cu','Ag+':'Ag'};
const RANK={K:-5,Ba:-4,Ca:-3,Na:-2,Mg:0,Al:1,Zn:2,Fe:3,Pb:4,Cu:5,Ag:6}; // activity series (more active = lower)
const MOX={Mg:'Mg2+',Al:'Al3+',Zn:'Zn2+',Fe:'Fe2+',Cu:'Cu2+',Ag:'Ag+'};
const SEL_METALS=['Mg','Al','Zn','Fe','Cu','Ag']; // alkali/alkaline-earth metals excluded: violent with water (safety)
const G1=['Na+','K+','NH4+'];
const BAD=[['Fe3+','CO32-'],['Al3+','CO32-'],['Fe3+','I-'],['Cu2+','I-'],['Ag+','OH-'],['Cu2+','CO32-'],['Al3+','CrO42-'],['Fe3+','CrO42-']]; // hydrolysis / redox / oxide formation
const bad=(c,a)=>(a=='HCO3-'&&!G1.includes(c))||BAD.some(p=>p[0]==c&&p[1]==a);
function sol(c,a){ // general solubility rules (OpenStax Ch.4; Chem 210)
 if(G1.includes(c))return 's';
 if(a=='NO3-')return 's'; if(a=='CH3COO-')return c=='Ag+'?'sl':'s';
 if(['Cl-','Br-','I-'].includes(a))return c=='Ag+'?'i':c=='Pb2+'?(a=='Cl-'?'sl':'i'):'s';
 if(a=='SO42-')return c=='Ba2+'||c=='Pb2+'?'i':(c=='Ca2+'||c=='Ag+')?'sl':'s';
 if(a=='CrO42-')return c=='Mg2+'?'s':c=='Ca2+'?'sl':'i';
 if(a=='OH-')return c=='Ba2+'?'s':c=='Ca2+'?'sl':'i';
 if(a=='F-')return ['Ca2+','Mg2+','Ba2+','Pb2+'].includes(c)?'i':'s';
 return 'i';}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function mk(c,a){const C=ION[c],A=ION[a],g=gcd(C.q,-A.q),cn=-A.q/g,an=C.q/g;
 const part=(i,n)=>n>1&&i.poly?'('+i.f+')'+n:i.f+(n>1?n:'');
 if(a=='CH3COO-'&&C.q==1)return {f:'CH3COO'+C.f,cn,an};
 return {f:part(C,cn)+part(A,an),cn,an}}
// [formula, anion, protons, strong, en, es, Ka list (null = strong step), common en|es]
const ACIDS=[['HCl','Cl-',1,1,'hydrochloric acid','ácido clorhídrico',null,'muriatic acid|ácido muriático'],['HBr','Br-',1,1,'hydrobromic acid','ácido bromhídrico'],
['HI','I-',1,1,'hydroiodic acid','ácido yodhídrico'],['HNO3','NO3-',1,1,'nitric acid','ácido nítrico'],['H2SO4','SO42-',2,1,'sulfuric acid','ácido sulfúrico',[null,1.2e-2]],
['HF','F-',1,0,'hydrofluoric acid','ácido fluorhídrico',[6.4e-4]],['CH3COOH','CH3COO-',1,0,'acetic acid','ácido acético',[1.8e-5],'vinegar (dilute)|vinagre (diluido)'],
['H3PO4','PO43-',3,0,'phosphoric acid','ácido fosfórico',[7.5e-3,6.2e-8,4.2e-13]],['H2CO3','CO32-',2,0,'carbonic acid','ácido carbónico',[4.3e-7,4.7e-11],'dissolved CO₂|CO₂ disuelto']];
// [formula, cation, hydroxide count, strong, state, en, es, Kb, common]
const BASES=[['NaOH','Na+',1,1,'aq','sodium hydroxide','hidróxido de sodio',null,'caustic soda|sosa cáustica'],['KOH','K+',1,1,'aq','potassium hydroxide','hidróxido de potasio',null,'caustic potash|potasa cáustica'],
['Ba(OH)2','Ba2+',2,1,'aq','barium hydroxide','hidróxido de bario'],['Ca(OH)2','Ca2+',2,1,'sl','calcium hydroxide','hidróxido de calcio',null,'slaked lime|cal apagada'],
['Mg(OH)2','Mg2+',2,0,'s','magnesium hydroxide','hidróxido de magnesio'],['NH3','NH4+',0,0,'aq','ammonia','amoníaco',1.8e-5,'ammonia|amoníaco']];
const SALTS=[['Na+','Cl-','table salt|sal de mesa'],['K+','Cl-'],['Na+','Br-'],['K+','I-'],['Na+','F-'],['Ca2+','F-'],['Na+','NO3-'],['K+','NO3-'],['Ag+','NO3-'],['Pb2+','NO3-'],['Ba2+','NO3-'],['Ca2+','NO3-'],['Fe3+','NO3-'],['Cu2+','NO3-'],['Al3+','NO3-'],['NH4+','NO3-'],
['Ag+','Cl-'],['Ag+','Br-'],['Ag+','I-'],['Pb2+','I-'],['Pb2+','Cl-'],['Ba2+','Cl-'],['Ca2+','Cl-'],['Mg2+','Cl-'],['Zn2+','Cl-'],['Cu2+','Cl-'],['Fe3+','Cl-'],['Al3+','Cl-'],['NH4+','Cl-'],
['Na+','SO42-'],['Ca2+','SO42-'],['Ba2+','SO42-'],['Ag+','SO42-'],['Cu2+','SO42-'],['Zn2+','SO42-'],['Mg2+','SO42-'],['Al3+','SO42-'],['NH4+','SO42-'],
['Na+','CO32-','soda ash|carbonato de sodio (sosa)'],['Na+','HCO3-','baking soda|bicarbonato de sodio'],['Ca2+','CO32-','chalk, limestone|tiza, caliza'],['Ba2+','CO32-'],['Mg2+','CO32-'],['Zn2+','CO32-'],['Ag+','CO32-'],
['Na+','CH3COO-'],['Ca2+','CH3COO-'],['Na+','PO43-'],['Ca2+','PO43-'],['Ag+','PO43-'],['K+','CrO42-'],['Ag+','CrO42-'],['Fe3+','OH-'],['Al3+','OH-'],['Cu2+','OH-']];
const KSP={'AgCl':1.6e-10,'AgBr':5.0e-13,'AgI':1.5e-16,'Ag2CrO4':9.0e-12,'Ag2SO4':1.2e-5,'Ag2CO3':8.1e-12,'Ag3PO4':1.8e-18,'BaCO3':1.6e-9,'BaSO4':2.3e-8,'CaCO3':8.7e-9,
 'Ca(OH)2':1.3e-6,'CaF2':4.0e-11,'Ca3(PO4)2':1.3e-32,'CaSO4':6.1e-5,'Al(OH)3':2e-32,'Fe(OH)3':4e-38,'PbI2':1.4e-8,'ZnCO3':2e-10};
const KSPNOTE={CaSO4:'Value in the source is for CaSO₄·2H₂O.',BaSO4:'Value as printed in OpenStax Appendix J; other tables list a much smaller value (~1×10⁻¹⁰). Discrepancy recorded.',CaCO3:'Value as printed in OpenStax Appendix J; other editions list ≈3.4×10⁻⁹. Discrepancy recorded.'};
const KANOTE={HF:'OpenStax Appendix H lists 6.4×10⁻⁴; other mirrors/editions list 3.5×10⁻⁴. Discrepancy recorded.',H2CO3:'Second Ka is 4.7×10⁻¹¹ in the main OpenStax table; one mirror lists 5.6×10⁻¹¹. Discrepancy recorded. H₂CO₃ exists in water mostly as dissolved CO₂.'};
const GEO={H2O:{lp:2,d:4,g:['bent','angular'],a:'≈104.5°',h:'sp³',p:['polar','polar'],i:['hydrogen bonding','enlaces de hidrógeno']},
 CO2:{lp:0,d:2,g:['linear','lineal'],a:'180°',h:'sp',p:['nonpolar (bond dipoles cancel)','apolar (los dipolos de enlace se cancelan)'],i:['London dispersion','dispersión de London']},
 NH3:{lp:1,d:4,g:['trigonal pyramidal','piramidal trigonal'],a:'≈107°',h:'sp³',p:['polar','polar'],i:['hydrogen bonding','enlaces de hidrógeno']},
 HCl:{lp:3,d:null,g:['linear (diatomic)','lineal (diatómica)'],a:'n/a',h:'—',p:['polar','polar'],i:['dipole–dipole','dipolo–dipolo']},
 HF:{lp:3,d:null,g:['linear (diatomic)','lineal (diatómica)'],a:'n/a',h:'—',p:['polar','polar'],i:['hydrogen bonding','enlaces de hidrógeno']},
 CH4:{lp:0,d:4,g:['tetrahedral','tetraédrica'],a:'109.5°',h:'sp³',p:['nonpolar','apolar'],i:['London dispersion','dispersión de London']}};
const MOLS=[['H2O','water','agua','water|agua'],['CO2','carbon dioxide','dióxido de carbono','carbon dioxide|dióxido de carbono'],['CH4','methane','metano']];
const LIB=[];
ACIDS.forEach(a=>LIB.push({t:'acid',f:a[0],an:a[1],n:a[2],strong:!!a[3],en:a[4],es:a[5],Ka:a[6]||null,cm:a[7],cat:'Acids'}));
BASES.forEach(b=>LIB.push({t:'base',f:b[0],cat_:b[1],n:b[2],strong:!!b[3],st:b[4],en:b[5],es:b[6],Kb:b[7]||null,cm:b[8],cat:'Bases'}));
SALTS.forEach(s=>{const m=mk(s[0],s[1]),C=ION[s[0]],A=ION[s[1]],oh=s[1]=='OH-';
 LIB.push({t:'salt',f:m.f,c:s[0],a:s[1],cn:m.cn,an:m.an,sol:sol(s[0],s[1]),en:C.en+' '+A.en,es:A.es+' de '+C.es,cm:s[2],cat:oh?'Hydroxides':'Salts',ksp:KSP[m.f]??null})});
MOLS.forEach(m=>LIB.push({t:'mol',f:m[0],en:m[1],es:m[2],cm:m[3],cat:'Molecular compounds'}));
const ACID_BY_AN={};ACIDS.forEach(a=>ACID_BY_AN[a[1]]=LIB.find(x=>x.t=='acid'&&x.f==a[0]));
