
const S="H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
const N="Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium Darmstadtium Roentgenium Copernicium Nihonium Flerovium Moscovium Livermorium Tennessine Oganesson".split(" ");
const M=[1.008,4.003,6.94,9.012,10.81,12.011,14.007,15.999,18.998,20.18,22.99,24.305,26.982,28.085,30.974,32.06,35.45,39.948,39.098,40.078,44.956,47.867,50.942,51.996,54.938,55.845,58.933,58.693,63.546,65.38,69.723,72.63,74.922,78.971,79.904,83.798,85.468,87.62,88.906,91.224,92.906,95.95,98,101.07,102.906,106.42,107.868,112.414,114.818,118.71,121.76,127.6,126.904,131.293,132.905,137.327,138.905,140.116,140.908,144.242,145,150.36,151.964,157.25,158.925,162.5,164.93,167.259,168.934,173.045,174.967,178.486,180.948,183.84,186.207,190.23,192.217,195.084,196.967,200.592,204.38,207.2,208.98,209,210,222,223,226,227,232.038,231.036,238.029,237,244,243,247,247,251,252,257,258,259,266,267,268,269,270,277,278,281,282,285,286,289,289,293,294,294];
const E=[2.2,0,.98,1.57,2.04,2.55,3.04,3.44,3.98,0,.93,1.31,1.61,1.9,2.19,2.58,3.16,0,.82,1,1.36,1.54,1.63,1.66,1.55,1.83,1.88,1.91,1.9,1.65,1.81,2.01,2.18,2.55,2.96,3,.82,.95,1.22,1.33,1.6,2.16,1.9,2.2,2.28,2.2,1.93,1.69,1.78,1.96,2.05,2.1,2.66,2.6,.79,.89,1.1,1.12,1.13,1.14,1.13,1.17,1.2,1.2,1.1,1.22,1.23,1.24,1.25,1.1,1.27,1.3,1.5,2.36,1.9,2.2,2.2,2.28,2.54,2,1.62,2.33,2.02,2,2.2,0,.7,.9,1.1,1.3,1.5,1.38,1.36,1.28];
const ST=[1,3,11,19,37,55,87];
function pos(z){const p=ST.filter(s=>s<=z).length,i=z-ST[p-1];
 if(p==1)return[1,z==1?1:18];
 if(p<4)return[p,i<2?i+1:i+11];
 if(p<6)return[p,i+1];
 if(i<3)return[p,i+1];
 if(i<17)return[p+3,i];
 return[p,i-13]}
const NM=[1,6,7,8,15,16,34],MT=[5,14,32,33,51,52],GAS=[1,2,7,8,9,10,17,18,36,54,86];
const EL=S.map((s,k)=>{const z=k+1,[r,c]=pos(z),f=(z>=57&&z<=71)||(z>=89&&z<=103);
 let cat=f?(z<=71?'Lanthanide':'Actinide'):c==1&&z>1?'Alkali metal':c==2?'Alkaline earth':c>=3&&c<=12?'Transition metal':MT.includes(z)?'Metalloid':NM.includes(z)?'Nonmetal':c==17?'Halogen':c==18?'Noble gas':c==1?'Nonmetal':'Post-transition metal';
 const bl=f?'f':(z<=2||c<=2&&!f)?'s':c>=13?'p':'d',st=GAS.includes(z)?'Gas':[35,80].includes(z)?'Liquid':z>=104?'Unknown':'Solid';
 return{z,s,n:N[k],m:M[k],en:E[k]||0,r,c,cat,bl,st,g:f?'—':c,p:r>7?r-3:r}});
const CC={'Alkali metal':'#f87171','Alkaline earth':'#fb923c','Transition metal':'#60a5fa','Post-transition metal':'#94a3b8','Metalloid':'#a78bfa','Nonmetal':'#4ade80','Halogen':'#2dd4bf','Noble gas':'#f0abfc','Lanthanide':'#facc15','Actinide':'#f472b6'};
const BC={s:'#f87171',p:'#4ade80',d:'#60a5fa',f:'#facc15'},SC={Solid:'#fbbf24',Liquid:'#38bdf8',Gas:'#f472b6',Unknown:'#475569'};
let view='Category',sel=null;
const $=id=>document.getElementById(id);
// views: base colourings plus property trends (Ptable / RSC style), a temperature slider and a discovery-year slider
const TR={'Atomic radius':['rad','pm',0],'Ionisation energy':['ie','eV',0],'Electron affinity':['ea','eV',0],'Density':['d','g/cm³',1],'Melting point':['mp','K',0],'Boiling point':['bp','K',0]};
const VIEWS=['Category','Block','State of matter','Electronegativity',...Object.keys(TR),'Discovery year'];
let vT=298,vY=2010;const trR={};
function rgba(c,a){if(c[0]=='#'){const n=parseInt(c.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`}const m=c.match(/hsl\((\d+) (\d+)% (\d+(?:\.\d+)?)%\)/);return m?`hsla(${m[1]},${m[2]}%,${m[3]}%,${a})`:c}
const gv=(e,k)=>{const d=(typeof ELX!=='undefined'&&ELX[e.z])||{};const v=d[k];return v==null||v===''?null:+v};
function trRange(k,lg){if(trR[k])return trR[k];const v=EL.map(e=>gv(e,k)).filter(x=>x!=null&&(!lg||x>0)).map(x=>lg?Math.log10(x):x);return trR[k]=[Math.min(...v),Math.max(...v)]}
function stateAt(z,T){const d=(typeof ELX!=='undefined'&&ELX[z])||{};if(z==2)return T<4.22?'Liquid':'Gas';
 if(d.mp!=null&&T<d.mp&&z!=33)return 'Solid';if(d.mp==null||d.bp==null)return 'Unknown';if(d.bp<=d.mp||z==6)return T<d.bp?'Solid':'Gas';return T<d.mp?'Solid':T<d.bp?'Liquid':'Gas'}
const yrOf=e=>{const y=typeof ELX!=='undefined'&&ELX[e.z]?ELX[e.z].yr:null;return y==='Ancient'?-1:y==null?null:+y};
const fmtV=v=>v==null?'':v>=1000?Math.round(v)+'':v>=100?Math.round(v)+'':v>=10?v.toFixed(1):v>=1?v.toFixed(2):v>=.01?v.toFixed(3):(typeof SCI=='function'?SCI(v,1):String(v));
const hl=l=>{l=Math.round(l);return l>=29&&l<=36?(l<32.5?28:37):l};
function col(e){if(view=='Category')return CC[e.cat];if(view=='Block')return BC[e.bl];
 if(view=='State of matter')return SC[stateAt(e.z,vT)];
 if(view=='Electronegativity')return e.en?`hsl(172 65% ${hl(14+e.en*11)}%)`:'#475569';
 if(view=='Discovery year'){const y=yrOf(e);return y==null?'#475569':y<0?'hsl(40 80% 55%)':`hsl(${200+Math.round((y-1669)/(2010-1669)*130)} 65% 60%)`}
 const [k,,lg]=TR[view],v=gv(e,k);if(v==null||(lg&&v<=0))return '#475569';const [lo,hi]=trRange(k,lg),x=(lg?Math.log10(v):v);return `hsl(172 65% ${hl(14+44*(x-lo)/(hi-lo||1))}%)`}
function txtOn(c){let r,g,b;const m=c.match(/hsl\((\d+) (\d+)% (\d+(?:\.\d+)?)%\)/);
 if(m){const h=+m[1],s=m[2]/100,l=m[3]/100,k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));r=f(0)*255;g=f(8)*255;b=f(4)*255}
 else{const n=parseInt(c.slice(1),16);r=n>>16;g=n>>8&255;b=n&255}
 const q=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)},y=.2126*q(r)+.7152*q(g)+.0722*q(b);
 return (y+.05)/.05>=1.05/(y+.05)?'#000':'#fff'}
function tileSub(e){if(TR[view])return fmtV(gv(e,TR[view][0]));if(view=='Discovery year'){const y=yrOf(e);return y==null?'':y<0?'Ancient':y}return null}
function draw(){const g=$('grid');g.innerHTML='';const heat=['Electronegativity',...Object.keys(TR)].includes(view);
 $('tctl').style.display=view=='State of matter'||view=='Discovery year'?'block':'none';
 EL.forEach(e=>{const d=document.createElement('button'),c=col(e);d.type='button';let dim=false;
  if(view=='Discovery year'){const y=yrOf(e);dim=y==null||y>vY}
  d.className='el'+(sel==e.z?' sel':'')+(dim?' dim':'');d.style.cssText=`grid-row:${e.r};grid-column:${e.c};background:${heat?c:rgba(c,.18)};border-color:${rgba(c,.55)}${heat?';color:'+txtOn(c):''}`;if(heat)d.classList.add('hm');
  d.setAttribute('aria-label',e.n+' ('+e.s+'), '+e.z);if(sel==e.z)d.setAttribute('aria-pressed','true');
  const sb=tileSub(e);d.innerHTML=`<i>${e.z}</i><b>${e.s}</b>${sb!==null?`<small class="v">${sb}</small>`:`<small>${e.n}</small>`}`;d.onclick=()=>{sel=e.z;draw();info(e);const nb=$('grid').querySelector('.el.sel');if(nb)nb.focus({preventScroll:true})};g.appendChild(d)});
 const grad=(a,b,u)=>`<span class="grad" style="background:linear-gradient(90deg,hsl(172 65% 14%),hsl(172 65% 58%))"></span><span>${a} → ${b} ${u}</span>`;
 let LG;if(TR[view]){const [k,u,lg]=TR[view],[lo,hi]=trRange(k,lg);LG=`${grad(fmtV(lg?Math.pow(10,lo):lo),fmtV(lg?Math.pow(10,hi):hi),u)}<span style="--c:#475569">No data</span>`}
 else if(view=='Discovery year')LG=`<span style="--c:hsl(40 80% 55%)">Ancient</span><span class="grad" style="background:linear-gradient(90deg,hsl(200 65% 60%),hsl(330 65% 60%))"></span><span>1669 → 2010</span><span style="--c:#475569">No data</span>`;
 else{const L={Category:CC,Block:BC,'State of matter':SC,Electronegativity:{'Low':'hsl(172 65% 24%)','High':'hsl(172 65% 58%)','Unknown':'#475569'}}[view];LG=Object.entries(L).map(([k,v])=>`<span style="--c:${v}">${k}</span>`).join('')}
 $('legend').innerHTML=LG;
 if(view=='State of matter')$('tctl').innerHTML=`<label for="tsl">Temperature: <b>${vT} K (${Math.round(vT-273.15)} °C)</b></label><input type="range" id="tsl" min="0" max="6000" step="1" value="${vT}" style="width:100%;max-width:560px"><p class="note" style="margin:6px 0 0">At 1 atm. Carbon and arsenic sublime; helium stays liquid down to 0 K. Elements with no melting/boiling data are shown as unknown.</p>`;
 else if(view=='Discovery year')$('tctl').innerHTML=`<label for="tsl">Year: <b>${vY}</b> — ${EL.filter(e=>{const y=yrOf(e);return y!=null&&y<=vY}).length} elements known</label><input type="range" id="tsl" min="1669" max="2010" step="1" value="${vY}" style="width:100%;max-width:560px"><p class="note" style="margin:6px 0 0">Elements known since antiquity are always shown.</p>`;
 const sl=$('tsl');if(sl)sl.oninput=()=>{if(view=='State of matter')vT=+sl.value;else vY=+sl.value;updSlider()}}
function updSlider(){const sl=$('tsl');if(!sl)return;const g=$('grid');EL.forEach((e,i)=>{const d=g.children[i];if(!d)return;const c=col(e);d.style.background=rgba(c,.18);d.style.borderColor=rgba(c,.55);d.classList.toggle('dim',view=='Discovery year'&&(yrOf(e)==null||yrOf(e)>vY))});
 const lab=$('tctl').querySelector('label b');if(lab)lab.textContent=view=='State of matter'?`${vT} K (${Math.round(vT-273.15)} °C)`:vY;
 if(view=='Discovery year'){const n=EL.filter(e=>{const y=yrOf(e);return y!=null&&y<=vY}).length,l=$('tctl').querySelector('label');l.lastChild&&(l.lastChild.nodeValue=' — '+n+' elements known')}}
function info(e){$('detail').innerHTML=`<div class="row" style="align-items:center"><div class="big">${e.s}</div><div><div style="font-size:20px;font-weight:600">${e.n}</div><div style="color:var(--m)">${e.cat}</div></div></div>
<div class="kv"><div><small>Atomic number</small>${e.z}</div><div><small>Atomic mass</small>${e.m} u</div><div><small>Group / Period</small>${e.g} / ${e.p}</div><div><small>Block</small>${e.bl}</div><div><small>Electronegativity</small>${e.en||'n/a'}</div><div><small>State, 298 K</small>${e.st}</div></div>
<div class="row" style="margin-top:14px"><button class="chip" onclick="$('A').value='${e.s}';tab('ex')">Use as A</button><button class="chip" onclick="$('B').value='${e.s}';tab('ex')">Use as B</button></div>`}
$('views').innerHTML=VIEWS.map(v=>`<button class="chip${v==view?' on':''}" data-v="${v}">${v}</button>`).join('');
$('views').onclick=e=>{if(e.target.tagName!='BUTTON')return;view=e.target.dataset.v;[...$('views').children].forEach(b=>b.classList.toggle('on',b.dataset.v==view));draw()};
function tab(t){document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id==t));document.querySelectorAll('nav button').forEach(b=>{const on=b.dataset.t==t;b.classList.toggle('on',on);b.setAttribute('role','tab');b.setAttribute('aria-selected',on);if(on&&b.parentElement.scrollWidth>b.parentElement.clientWidth){const n=b.parentElement;n.scrollTo({left:b.offsetLeft-(n.clientWidth-b.offsetWidth)/2,behavior:'smooth'})}})}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>tab(b.dataset.t));
const opts=EL.map(e=>`<option value="${e.s}">${e.s} · ${e.n}</option>`).join('');$('A').innerHTML=opts;$('B').innerHTML=opts;$('A').value='H';$('B').value='O';
// species: [dHf kJ/mol, S J/mol K]
const SP={H2:[0,130.7],O2:[0,205.2],'H2O(l)':[-285.79,69.9],Cl2:[0,223.1],'HCl(g)':[-92.17,186.9],F2:[0,202.8],'HF(g)':[-272.7,173.8],N2:[0,191.6],'NH3(g)':[-45.54,192.8],'NO(g)':[91.19,210.8],Na:[0,51.3],NaCl:[-411.2,72.1],K:[0,64.2],KCl:[-436.5,82.6],Mg:[0,32.7],MgO:[-601.6,27],Ca:[0,41.6],CaO:[-634.9,38.1],Al:[0,28.3],Al2O3:[-1675.7,50.9],Fe:[0,27.3],Fe2O3:[-824.2,87.4],Zn:[0,41.6],ZnO:[-350.5,43.7],Cu:[0,33.2],CuO:[-157.3,42.6],C:[0,5.7],CO2:[-393.48,213.8],S:[0,31.8],SO2:[-296.8,248.2],Ag:[0,42.6],AgCl:[-127,96.2],Na2O:[-414.2,75.1],Li:[0,29.1],Li2O:[-597.9,37.6],NaF:[-573.6,51.5],Na2S:[-364.8,83.7],NaH:[-56.3,40],CaCl2:[-795.4,108.4],MgCl2:[-641.3,89.6],FeCl3:[-399.5,142.3],FeS:[-100,60.3],ZnS:[-206,57.7],CuS:[-53.1,66.5],Mg3N2:[-461.1,87.9],AlCl3:[-704.2,109.3],'H2S(g)':[-20.3,205.8],'Br2(l)':[0,152.2],'HBr(g)':[-35.32,198.7],'I2(s)':[0,116.1],'HI(g)':[26.47,206.6],'CH4(g)':[-74.5,186.3],'CS2(l)':[89,151.3],Si:[0,18.8],SiO2:[-910.7,41.5],NaBr:[-361.1,86.8],KI:[-327.9,106.3],CuCl2:[-220.1,108.1],Ag2S:[-32.6,144],'Hg(l)':[0,75.9],HgO:[-90.8,70.3],Au:[0,47.4],Au2O3:[80.8,125.5],'H^+(aq)':[0,0],'OH^-(aq)':[-230,-10.8],'HCO3^-(aq)':[-692,91.2],'CO3^2-(aq)':[-677.1,-56.9],'NH3(aq)':[-80.3,111.3],'NH4^+(aq)':[-132.5,113.4],'HPO4^2-(aq)':[-1292.1,-33.5],'H2PO4^-(aq)':[-1296.3,90.4],'Cl^-(aq)':[-167.2,56.5],'Zn^2+(aq)':[-153.9,-112.1],'Cu^2+(aq)':[64.8,-99.6],'Fe^2+(aq)':[-89.1,-137.7],'Ag^+(aq)':[105.6,72.7],'Mg^2+(aq)':[-466.9,-138.1],'Ca^2+(aq)':[-542.8,-53.1],'CaCO3(s)':[-1207.6,91.7],'C6H12O6(s)':[-1273.3,212.1],'H2O2(l)':[-187.8,109.6]};
const BE={'H–H':436,'O=O':498,'N≡N':945,'Cl–Cl':242,'F–F':159,'H–Cl':431,'H–F':567,'H–N':391,'H–O':463,'N=O (in NO)':631,'C=O (in CO₂)':799};
$('bt').innerHTML='<tr><th>Bond</th><th>Energy</th></tr>'+Object.entries(BE).map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('');
const R=[
['H','O',[[2,'H2'],[1,'O2']],[[2,'H2O(l)']],'Pale blue flame; water forms and a large amount of heat is released.','H₂/O₂ mixtures are explosive; needs a spark or catalyst to start.','Strong O–H bonds in water release much more energy than breaking H–H and O=O costs. Entropy falls (3 mol gas to 2 mol liquid) but enthalpy dominates.'],
['Cl','H',[[1,'H2'],[1,'Cl2']],[[2,'HCl(g)']],'Colourless HCl gas fumes in moist air; explosive when lit or in UV light.','Cl₂ is toxic and HCl is corrosive. Work only in a fume hood.','Forming two H–Cl bonds releases more energy than breaking H–H and Cl–Cl. ΔS is almost zero (2 mol gas to 2 mol gas), so ΔH decides.',{br:[['H–H',436,1],['Cl–Cl',242,1]],fm:[['H–Cl',431,2]]}],
['F','H',[[1,'H2'],[1,'F2']],[[2,'HF(g)']],'Violent, even in the dark and at low temperature.','F₂ and HF are extremely toxic; HF penetrates skin. Specialist handling only.','The H–F bond is very strong (567 kJ/mol) while F–F is unusually weak (159), so the net release is huge.',{br:[['H–H',436,1],['F–F',159,1]],fm:[['H–F',567,2]]}],
['H','N',[[1,'N2'],[3,'H2']],[[2,'NH3(g)']],'Colourless, pungent ammonia gas (Haber process).','Needs high pressure and an iron catalyst; NH₃ is toxic and caustic.','Exothermic but entropy falls sharply (4 mol gas to 2 mol), so it is spontaneous only at lower T. The very strong N≡N bond makes it slow without a catalyst.',{br:[['N≡N',945,1],['H–H',436,3]],fm:[['N–H',391,6]]}],
['N','O',[[1,'N2'],[1,'O2']],[[2,'NO(g)']],'Occurs in lightning and engines; brown NO₂ forms once NO meets air.','NOx gases are toxic respiratory irritants.','Endothermic: the strong N≡N bond costs more to break than NO bonds return. ΔS is about zero, so it only becomes feasible at very high T (set the slider to 2000 K).',{br:[['N≡N',945,1],['O=O',498,1]],fm:[['N=O',631,2]]}],
['Cl','Na',[[2,'Na'],[1,'Cl2']],[[2,'NaCl']],'Sodium burns with a bright yellow flame, leaving white NaCl crystals.','Sodium reacts violently with water; Cl₂ is toxic.','Sodium easily loses one electron and chlorine readily gains it. The ionic lattice is very stable, giving a large negative ΔH.'],
['Cl','K',[[2,'K'],[1,'Cl2']],[[2,'KCl']],'Potassium burns with a lilac flame, leaving white KCl.','Potassium is more reactive than sodium and ignites in air or water.','Lower ionisation energy than sodium makes electron transfer even easier, with a very stable ionic lattice.'],
['Mg','O',[[2,'Mg'],[1,'O2']],[[2,'MgO']],'Dazzling white flame and white MgO powder.','Never look at the flame directly; burning Mg cannot be put out with water or CO₂.','Mg²⁺ and O²⁻ attract very strongly in the lattice, so heat release is large. Needs ignition energy to start.'],
['Ca','O',[[2,'Ca'],[1,'O2']],[[2,'CaO']],'Brick-red flame; white CaO (quicklime) forms.','CaO reacts exothermically with water and is caustic.','The 2+/2− ionic lattice is highly stable, giving a strongly negative ΔH.'],
['Al','O',[[4,'Al'],[3,'O2']],[[2,'Al2O3']],'Bright white flame; a thin oxide layer forms on aluminium.','Powdered aluminium is a dust explosion hazard.','Al₂O₃ is extremely stable. A thin oxide layer protects the metal, so the spontaneous reaction stalls (kinetic protection).'],
['Fe','O',[[4,'Fe'],[3,'O2']],[[2,'Fe2O3']],'Slow rust in damp air; burning iron wool sparks.','Fine iron powder can ignite spontaneously.','Strongly exothermic and spontaneous, but rusting is slow because of kinetics. Entropy drops as gas is consumed.'],
['O','Zn',[[2,'Zn'],[1,'O2']],[[2,'ZnO']],'Zinc burns with a bluish-green flame, leaving white ZnO.','Zinc oxide fumes cause metal fume fever.','Exothermic with a stable oxide. Negative ΔS means it becomes less favourable at very high T.'],
['Cu','O',[[2,'Cu'],[1,'O2']],[[2,'CuO']],'Copper turns black as CuO forms on heating.','Hot metal burns; CuO is harmful if swallowed.','Mildly exothermic: the Cu–O lattice is less stable than the main-group oxides, so the reaction reverses at high T.'],
['C','O',[[1,'C'],[1,'O2']],[[1,'CO2']],'Carbon glows and burns, producing colourless CO₂.','Incomplete burning forms toxic CO.','Strong C=O bonds, and ΔS is near zero (1 mol gas to 1 mol gas), so it stays feasible at all temperatures.'],
['O','S',[[1,'S'],[1,'O2']],[[1,'SO2']],'Sulfur burns with a blue flame, releasing pungent SO₂.','SO₂ is toxic and causes acid rain.','Strongly exothermic with ΔS near zero, so spontaneous across the temperature range.'],
['Ag','Cl',[[2,'Ag'],[1,'Cl2']],[[2,'AgCl']],'White AgCl solid, light-sensitive.','Cl₂ is toxic; silver salts stain skin.','Exothermic but much weaker than the alkali metals, because silver is less electropositive and its lattice is less stable.'],
['Na','O',[[4,'Na'],[1,'O2']],[[2,'Na2O']],'Silvery sodium tarnishes, then burns with a yellow flame to white oxide.','Store sodium under oil; the oxide reacts violently with water.','Na gives up one electron easily and the O²⁻ lattice is very stable.'],
['Li','O',[[4,'Li'],[1,'O2']],[[2,'Li2O']],'Lithium burns with a crimson flame to white Li₂O.','Reacts with water and moist skin.','Small Li⁺ and O²⁻ ions pack tightly, so the lattice is very stable.'],
['F','Na',[[2,'Na'],[1,'F2']],[[2,'NaF']],'Violent reaction with a bright flame; white NaF forms.','F₂ is extremely toxic and corrosive. Specialist handling only.','Fluorine is the most electronegative element, so electron transfer is extremely favourable.'],
['Na','S',[[2,'Na'],[1,'S']],[[1,'Na2S']],'Vigorous reaction on grinding or warming; yellow-white Na₂S.','Na₂S releases toxic H₂S with acid.','Strong ionic bonding with sulfide; ΔS is small, so ΔH decides.'],
['H','Na',[[2,'Na'],[1,'H2']],[[2,'NaH']],'Grey-white sodium hydride forms in hot hydrogen.','NaH is a strong base and flammable with water.','Exothermic but entropy falls (gas consumed), so NaH breaks down again above the crossover temperature.'],
['Ca','Cl',[[1,'Ca'],[1,'Cl2']],[[1,'CaCl2']],'Calcium burns in chlorine to white CaCl₂.','Cl₂ is toxic.','Ca²⁺ with two Cl⁻ gives a very stable lattice.'],
['Cl','Mg',[[1,'Mg'],[1,'Cl2']],[[1,'MgCl2']],'Magnesium burns brightly in chlorine, leaving white MgCl₂.','Cl₂ is toxic; burning Mg is intensely bright.','Two electrons go to two Cl atoms, giving a very stable ionic solid.'],
['Cl','Fe',[[2,'Fe'],[3,'Cl2']],[[2,'FeCl3']],'Hot iron wool glows in chlorine, forming brown-black FeCl₃.','Cl₂ is toxic; FeCl₃ is corrosive.','Chlorine is a strong oxidant and takes iron to Fe³⁺, not Fe²⁺.'],
['Fe','S',[[1,'Fe'],[1,'S']],[[1,'FeS']],'Heated iron and sulfur glow and form black FeS.','Evolves H₂S with acid.','Exothermic, and ΔS is near zero (solids), so it is favourable at all temperatures.'],
['S','Zn',[[1,'Zn'],[1,'S']],[[1,'ZnS']],'Heated mixture burns with a bright flash to white ZnS.','Ignites vigorously; keep amounts small.','Strongly exothermic with ΔS near zero.'],
['Cu','S',[[1,'Cu'],[1,'S']],[[1,'CuS']],'Copper glows in sulfur vapour, forming dark CuS.','Hot sulfur vapour is flammable.','Exothermic, ΔS near zero, favourable at all temperatures.'],
['Mg','N',[[3,'Mg'],[1,'N2']],[[1,'Mg3N2']],'Burning magnesium also reacts with N₂ in air, giving a yellow-green nitride.','Mg₃N₂ releases ammonia with water.','Strongly exothermic even though the N≡N bond is very strong; the 2+/3− lattice compensates.'],
['Al','Cl',[[2,'Al'],[3,'Cl2']],[[2,'AlCl3']],'Hot aluminium burns in chlorine to white AlCl₃ fumes.','AlCl₃ reacts violently with water, releasing HCl.','Very exothermic; Al³⁺ polarises Cl⁻, so AlCl₃ is partly covalent.'],
['H','S',[[1,'H2'],[1,'S']],[[1,'H2S(g)']],'Foul-smelling H₂S gas forms on heating.','H₂S is highly toxic and flammable.','Weakly exothermic; ΔS is positive (solid to gas), so favourable at all temperatures.'],
['Br','H',[[1,'H2'],[1,'Br2(l)']],[[2,'HBr(g)']],'Colourless HBr fumes; needs heat and a catalyst.','Br₂ is toxic and corrosive.','Gas is generated from liquid, so entropy rises and the exothermic reaction is favourable at all T.'],
['H','I',[[1,'H2'],[1,'I2(s)']],[[2,'HI(g)']],'Violet iodine vapour slowly forms colourless HI.','I₂ stains and is harmful.','Endothermic: the H–I bond is weak. Entropy rises (gas formed), so it is spontaneous only above the crossover temperature.'],
['C','H',[[1,'C'],[2,'H2']],[[1,'CH4(g)']],'Needs a nickel catalyst and heat.','Methane is flammable and explosive in air.','Exothermic but entropy falls (3 mol gas to 1), so methane breaks down at high T.'],
['C','S',[[1,'C'],[2,'S']],[[1,'CS2(l)']],'Heated carbon and sulfur give toxic, volatile CS₂.','CS₂ is toxic and very flammable.','Endothermic and entropy-driven: it needs high temperature.'],
['O','Si',[[1,'Si'],[1,'O2']],[[1,'SiO2']],'Silicon forms a protective SiO₂ layer (quartz, glass).','Fine Si dust is flammable.','The Si–O network is very strong, so ΔH is hugely negative, but the reaction starts slowly.'],
['Br','Na',[[2,'Na'],[1,'Br2(l)']],[[2,'NaBr']],'Hot sodium burns in bromine vapour to white NaBr.','Br₂ is toxic and corrosive.','Ionic lattice formation drives it strongly.'],
['I','K',[[2,'K'],[1,'I2(s)']],[[2,'KI']],'Potassium reacts vigorously with iodine to white KI.','Potassium is highly reactive.','Very low ionisation energy makes electron transfer easy.'],
['Cl','Cu',[[1,'Cu'],[1,'Cl2']],[[1,'CuCl2']],'Hot copper burns in chlorine to brown CuCl₂.','Cl₂ is toxic.','Exothermic; CuCl₂ contains Cu²⁺.'],
['Ag','S',[[2,'Ag'],[1,'S']],[[1,'Ag2S']],'Silver tarnishes black with sulfur compounds.','Tarnish is harmless but unsightly.','Weakly exothermic but favourable at all T; sulfur compounds in air tarnish silver.'],
['Hg','O',[[2,'Hg(l)'],[1,'O2']],[[2,'HgO']],'Mercury slowly forms red HgO on heating; it decomposes again at higher T.','Mercury and its compounds are toxic.','Exothermic with entropy loss, so the reverse (decomposition) takes over above the crossover T. Priestley made O₂ this way.'],
['Au','O',[[4,'Au'],[3,'O2']],[[2,'Au2O3']],'Gold does not oxidise: it stays shiny.','None: gold is chemically inert in air.','Gold oxide is thermodynamically unstable (ΔH > 0, ΔS < 0), so it never forms; this is why gold is a noble metal.']
];
const X={ab:[
['Strong acid + strong base (HCl + NaOH)','',[[1,'H^+(aq)'],[1,'OH^-(aq)']],[[1,'H2O(l)']],'The solution warms as H⁺ and OH⁻ form water; the spectator ions stay dissolved.','Concentrated acids and bases burn skin.','Water is very stable and entropy rises, so neutralisation is strongly favourable (ΔH ≈ −56 kJ/mol).'],
['Stomach acid + bicarbonate (antacid)','',[[1,'H^+(aq)'],[1,'HCO3^-(aq)']],[[1,'CO2'],[1,'H2O(l)']],'Fizzing as CO₂ gas escapes.','Large doses cause gas and alkalosis.','Slightly endothermic but a gas forms, so entropy rises sharply and drives the reaction.'],
['Bicarbonate neutralises a strong base','',[[1,'HCO3^-(aq)'],[1,'OH^-(aq)']],[[1,'CO3^2-(aq)'],[1,'H2O(l)']],'The solution becomes less caustic.','Strong bases burn tissue.','Bicarbonate gives up a proton to hydroxide, forming water; exothermic.'],
['Carbonate buffers acid','',[[1,'CO3^2-(aq)'],[1,'H^+(aq)']],[[1,'HCO3^-(aq)']],'No visible change; pH drops less than expected.','None.','Carbonate is a stronger base than bicarbonate and takes up H⁺ readily.'],
['Phosphate buffer accepts H⁺','',[[1,'HPO4^2-(aq)'],[1,'H^+(aq)']],[[1,'H2PO4^-(aq)']],'No visible change; pH is resisted near neutral.','None.','The reverse (dissociation) has ΔG° ≈ +41 kJ/mol, matching pKa 7.2, which is why phosphate buffers near neutral pH.'],
['Ammonia buffers acid (NH₃ → NH₄⁺)','',[[1,'NH3(aq)'],[1,'H^+(aq)']],[[1,'NH4^+(aq)']],'Ammonia smell fades as ammonium forms.','Ammonia is toxic and caustic.','Strongly favourable: NH₃ is a good proton acceptor.'],
['Antacid: CaCO₃ + 2 H⁺','',[[1,'CaCO3(s)'],[2,'H^+(aq)']],[[1,'Ca^2+(aq)'],[1,'CO2'],[1,'H2O(l)']],'Chalk dissolves with fizzing CO₂.','Strong acid dissolves carbonate quickly.','Gas release and dissolved ions raise entropy, making this strongly favourable.']],
rx:[
['Zn + Cu²⁺ (Daniell cell)','',[[1,'Zn'],[1,'Cu^2+(aq)']],[[1,'Zn^2+(aq)'],[1,'Cu']],'Blue solution fades as red-brown copper deposits on zinc.','Copper salts are toxic.','Zinc loses electrons more easily than copper, so Zn is the reducing agent (≈ 1.1 V cell).'],
['Fe + Cu²⁺','',[[1,'Fe'],[1,'Cu^2+(aq)']],[[1,'Fe^2+(aq)'],[1,'Cu']],'An iron nail turns copper-coloured.','Copper salts are toxic.','Iron is a better reducing agent than copper.'],
['Cu + 2 Ag⁺','',[[1,'Cu'],[2,'Ag^+(aq)']],[[1,'Cu^2+(aq)'],[2,'Ag']],'Silver crystals grow on copper; the solution turns blue.','Silver nitrate stains skin.','Ag⁺ is a stronger oxidant than Cu²⁺.'],
['Mg + 2 H⁺ (metal in acid)','',[[1,'Mg'],[2,'H^+(aq)']],[[1,'Mg^2+(aq)'],[1,'H2']],'Rapid H₂ bubbles; the metal dissolves.','H₂ is flammable.','Mg is a very strong reducing agent, so H⁺ is reduced to H₂.'],
['Zn + 2 H⁺','',[[1,'Zn'],[2,'H^+(aq)']],[[1,'Zn^2+(aq)'],[1,'H2']],'Steady stream of H₂ bubbles.','H₂ is flammable.','Zinc sits above hydrogen in the activity series.'],
['Cu + 2 H⁺ (no reaction)','',[[1,'Cu'],[2,'H^+(aq)']],[[1,'Cu^2+(aq)'],[1,'H2']],'No bubbles: copper does not dissolve in dilute acid.','None.','Copper sits below hydrogen in the activity series, so ΔG is positive at every temperature.']],
bio:[
['Aerobic respiration: glucose + O₂','',[[1,'C6H12O6(s)'],[6,'O2']],[[6,'CO2'],[6,'H2O(l)']],'Cells release this energy gradually as ATP.','Not applicable.','Highly exothermic and entropy-driven (one solid becomes 12 molecules): about −2800 kJ/mol, the cell’s main energy source.'],
['Catalase: 2 H₂O₂ → 2 H₂O + O₂','',[[2,'H2O2(l)']],[[2,'H2O(l)'],[1,'O2']],'Bubbles of O₂ foam up.','Concentrated H₂O₂ is a strong oxidant.','Spontaneous but slow without catalase, which protects cells from peroxide damage.'],
['Bicarbonate buffer: HCO₃⁻ + H⁺ → CO₂ + H₂O','',[[1,'H^+(aq)'],[1,'HCO3^-(aq)']],[[1,'CO2'],[1,'H2O(l)']],'CO₂ is exhaled through the lungs.','None.','Blood buffers excess H⁺ by turning it into CO₂ gas, which the lungs remove.']]};

const f1=x=>NUM(+(Math.abs(x)<10?x.toFixed(1):x.toFixed(0)),6),sub=s=>{s=String(s);let tail='';const mt=s.match(/^(.*[A-Za-z0-9)\]])([+-])$/);if(mt&&!s.includes('^')){s=mt[1];tail='<sup>'+(mt[2]=='-'?'−':'+')+'</sup>'}
 return s.split(/(\^\d?[+-])/).map(p=>p[0]=='^'?'<sup>'+p.slice(1).replace('-','−')+'</sup>':p.replace(/([A-Za-z)\]])(\d+)/g,'$1<sub>$2</sub>')).join('')+tail};
const side=a=>a.map(([n,s])=>(n>1?n+' ':'')+sub(s)).join(' + ');
function sum(a){return a.reduce((t,[n,s])=>[t[0]+n*SP[s][0],t[1]+n*SP[s][1]],[0,0])}
function pop(h,p){$('mh').textContent=h;$('mp').textContent=p;$('modal').classList.add('on')}
$('T').oninput=()=>{$('tv').textContent=$('T').value;if($('out').innerHTML)go(1)};
let mode='el';const ML={el:'Elements',ab:'Acid–base',rx:'Redox',bio:'Biological'};
$('modes').innerHTML=Object.keys(ML).map(k=>`<button class="chip${k=='el'?' on':''}" data-k="${k}">${ML[k]}</button>`).join('');
$('modes').onclick=e=>{const k=e.target.dataset.k;if(!k)return;mode=k;[...$('modes').children].forEach(b=>b.classList.toggle('on',b.dataset.k==k));
 $('elsel').style.display=k=='el'?'flex':'none';$('xsel').style.display=k=='el'?'none':'block';
 if(k!='el')$('X').innerHTML=X[k].map((x,i)=>`<option value="${i}">${x[0]}</option>`).join('');$('out').innerHTML=''};
function show(r,keep){const[,,Rr,Pp,ob,pc,wy,bd]=r,P=sum(Pp),Q=sum(Rr),H=P[0]-Q[0],Sx=P[1]-Q[1],Tc=H*Sx>0?H/Sx*1000:null;
 let rec=298,win,win2='';
 if(H<0&&Sx>=0)win='Spontaneous at every temperature.';
 else if(H<0){win=`Spontaneous below ≈ ${Math.round(Tc)} K; above that, entropy loss wins and the reverse is favoured.`;if(Tc<298)rec=Math.max(200,Math.floor(Tc-25))}
 else if(Sx>0){rec=Math.max(298,Math.min(3500,Math.ceil(Tc/25)*25+25));win=Tc<298?`Spontaneous above ≈ ${Math.round(Tc)} K, so already at room temperature (entropy-driven).`:Tc>3500?`Spontaneous only above ≈ ${Math.round(Tc)} K, which is higher than this tool’s 3500 K limit, so it is not spontaneous anywhere on the slider.`:`Needs heat: spontaneous only above ≈ ${Math.round(Tc)} K.`;if(Tc>3500)win2=Pp.some(x=>x[1]=='NO(g)')?'Not spontaneous does not mean no product: K is small but not zero, so a little NO still forms in lightning and combustion engines.':'Not spontaneous does not mean no product: K is small but not zero, so a little product can still form.'}
 else win='Never spontaneous at any temperature (ΔH > 0 and ΔS < 0).';
 if(!keep){$('T').value=rec;$('tv').textContent=rec}
 const T=+$('T').value,G=H-T*Sx/1000;let bond='';
 if(bd){const br=bd.br.reduce((t,x)=>t+x[1]*x[2],0),fm=bd.fm.reduce((t,x)=>t+x[1]*x[2],0);
 bond=`<h3>Bond-energy estimate</h3><table><tr><td>Bonds broken</td><td>${bd.br.map(x=>x[2]+'×'+x[0]).join(', ')}</td><td>+${br} kJ/mol</td></tr><tr><td>Bonds formed</td><td>${bd.fm.map(x=>x[2]+'×'+x[0]).join(', ')}</td><td>−${fm} kJ/mol</td></tr><tr><td><b>Estimated ΔH</b></td><td>${br} − ${fm}</td><td><b>${NUM(br-fm,4)} kJ/mol</b></td></tr></table>`}
 $('out').innerHTML=`<div class="card"><div class="eq">${side(Rr)} → ${side(Pp)}</div>
 <span class="tag ${H<0?'exo':'endo'}">${H<0?'Exothermic':'Endothermic'}</span> <span class="tag ${G<0?'yes':'no'}">${G<0?'Feasible at '+T+' K':'Not spontaneous at '+T+' K'}</span>
 <div class="rec"><small style="color:var(--m)">REACTION TEMPERATURE</small><br><b>${rec} K (${Math.round(rec-273.15)} °C)</b><br>${win}${win2?`<br><span class="note">${win2}</span>`:''}</div>
 <div class="kv"><div><small>ΔH°</small>${f1(H)} kJ/mol</div><div><small>ΔS°</small>${f1(Sx)} J/(mol·K)</div><div><small>ΔG at ${T} K</small>${f1(G)} kJ/mol</div>${kHTML(G,T)}<div><small>${H<0?'Energy released':'Energy absorbed'}</small>${f1(Math.abs(H))} kJ/mol</div>${Tc?`<div><small>Crossover T</small>≈ ${Math.round(Tc)} K</div>`:''}</div>
 ${kNote(G,T)}${thermoHOW(H,Sx,T,1)}${bond}<h3>Observations</h3><p>${ob}</p><h3>Precautions</h3><p>${pc}</p><h3>Why it happens and stability</h3><p>${wy}</p>
 <p class="note">Thermodynamics shows whether and where a reaction is favourable, not how fast: speed depends on activation energy, catalysts and ignition, which are not computed. Energies per mole of reaction as written.</p></div>`}
function go(keep){const o=$('out');o.innerHTML='';
 if(mode!='el')return show(X[mode][+$('X').value],keep);
 const a=$('A').value,b=$('B').value,ea=EL.find(e=>e.s==a),eb=EL.find(e=>e.s==b);
 if(a==b)return pop('Choose two different elements','Pick two distinct elements to react.');
 const nb=[ea,eb].filter(e=>e.cat=='Noble gas');
 const hv=nb.filter(e=>['Kr','Xe','Rn'].includes(e.s));if(hv.length)return pop('Special case: heavy noble gas',hv.map(e=>e.n).join(' and ')+' can react under special conditions (for example, with fluorine: XeF₂, XeF₄, KrF₂), but this tool has no verified data for this pair.');
 if(nb.length)return pop('Reaction not possible',nb.map(e=>e.n).join(' and ')+' is a noble gas with a full outer shell, so it does not react with other elements under normal conditions.');
 const r=R.find(x=>[x[0],x[1]].sort().join()==[a,b].sort().join());
 if(!r){const pt=s=>R.filter(x=>x[0]==s||x[1]==s).map(x=>x[0]==s?x[1]:x[0]);
  return pop('No verified data for this pair yet',`${ea.n} + ${eb.n} is not in the dataset. Elements with data for ${a}: ${pt(a).join(', ')||'none yet'}. For ${b}: ${pt(b).join(', ')||'none yet'}.`)}
 show(r,keep)}
$('run').onclick=()=>go(0);

draw();
const CG={E:'Energy metabolism',C:'Carbohydrates & digestion',L:'Lipids',N:'Amino acids & nitrogen',G:'DNA, RNA & proteins',S:'Hormones & neurotransmitters',B:'Blood, heme & gases',A:'Acid–base & inorganic',D:'Drugs & xenobiotics',O:'Bone & other'};
const CR=[
['Respiración celular','Cellular respiration','E','C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O','Complete oxidation of glucose; most ATP comes from oxidative phosphorylation.'],
['Hidrólisis del ATP','ATP hydrolysis','E','ATP + H₂O → ADP + Pᵢ','The cell’s energy currency; its hydrolysis drives many endergonic steps.'],
['Síntesis de ATP','ATP synthesis','E','ADP + Pᵢ → ATP + H₂O','Endergonic; driven by the proton gradient through ATP synthase.'],
['Oxidación del NADH','NADH oxidation','E','NADH + H⁺ + ½ O₂ → NAD⁺ + H₂O','Releases enough energy to make about 2.5 ATP via the electron transport chain.'],
['Reducción del NAD⁺','NAD⁺ reduction','E','NAD⁺ + 2 H → NADH + H⁺','Coupled to oxidations, e.g. glyceraldehyde-3-P dehydrogenase, lactate dehydrogenase.'],
['Oxidación del FADH₂','FADH₂ oxidation','E','FADH₂ + ½ O₂ → FAD + H₂O','Enters the chain at complex II; about 1.5 ATP per FADH₂.'],
['Reducción del FAD','FAD reduction','E','FAD + 2 H → FADH₂','Occurs in succinate dehydrogenase and acyl-CoA dehydrogenase.'],
['Glucólisis','Glycolysis','E','Glucose + 2 NAD⁺ + 2 ADP + 2 Pᵢ → 2 pyruvate + 2 NADH + 2 ATP + 2 H₂O','Cytosol; net 2 ATP and 2 NADH per glucose.'],
['Gluconeogénesis','Gluconeogenesis','E','2 pyruvate + 4 ATP + 2 GTP + 2 NADH + 6 H₂O → glucose + 4 ADP + 2 GDP + 6 Pᵢ + 2 NAD⁺','Liver and kidney; bypasses the three irreversible glycolytic steps.'],
['Glucogénesis','Glycogenesis','C','UDP-glucose + glycogenₙ → glycogenₙ₊₁ + UDP','Glycogen synthase; stimulated by insulin.'],
['Glucogenólisis','Glycogenolysis','C','Glycogenₙ + Pᵢ → glycogenₙ₋₁ + glucose-1-phosphate','Phosphorylase; it proceeds because [Pᵢ] is far above [G1P] in cells.'],
['Fermentación láctica','Lactic fermentation','E','Glucose → 2 lactate + 2 H⁺','Regenerates NAD⁺ when oxygen is limited (muscle, red cells).'],
['Fermentación alcohólica','Alcoholic fermentation','E','Glucose → 2 ethanol + 2 CO₂','Yeast; pyruvate decarboxylase and alcohol dehydrogenase.'],
['Conversión de piruvato en acetil-CoA','Pyruvate to acetyl-CoA','E','Pyruvate + CoA + NAD⁺ → acetyl-CoA + CO₂ + NADH','Irreversible link between glycolysis and the Krebs cycle.'],
['Ciclo de Krebs','Krebs cycle','E','Acetyl-CoA + 3 NAD⁺ + FAD + GDP + Pᵢ + 2 H₂O → 2 CO₂ + 3 NADH + FADH₂ + GTP + CoA','Mitochondrial matrix; oxidises acetyl groups to CO₂.'],
['Fosforilación oxidativa','Oxidative phosphorylation','E','NADH/FADH₂ oxidation coupled to ADP + Pᵢ → ATP','Electron flow pumps H⁺; ATP synthase uses the gradient.'],
['Cadena de transporte de electrones','Electron transport chain','E','NADH → complex I → Q → III → cyt c → IV → O₂','Electrons flow from NADH to O₂; the energy is stored as a proton gradient.'],
['Beta oxidación de ácidos grasos','Fatty acid β-oxidation','L','Palmitoyl-CoA + 7 FAD + 7 NAD⁺ + 7 CoA + 7 H₂O → 8 acetyl-CoA + 7 FADH₂ + 7 NADH','Mitochondria; each cycle removes two carbons.'],
['Síntesis de ácidos grasos','Fatty acid synthesis','L','Acetyl-CoA + 7 malonyl-CoA + 14 NADPH → palmitate','Cytosol, fatty acid synthase; consumes NADPH.'],
['Lipólisis','Lipolysis','L','Triacylglycerol + 3 H₂O → glycerol + 3 fatty acids','Hormone-sensitive lipase in adipose; activated by glucagon and adrenaline.'],
['Lipogénesis','Lipogenesis','L','Glycerol-3-P + 3 fatty acyl-CoA → triacylglycerol','Liver and adipose; stimulated by insulin.'],
['Cetogénesis','Ketogenesis','L','2 acetyl-CoA → acetoacetate → β-hydroxybutyrate','Liver mitochondria during fasting; HMG-CoA synthase is key.'],
['Cetólisis','Ketolysis','L','Acetoacetate + succinyl-CoA → acetoacetyl-CoA + succinate','Extrahepatic tissues; the liver lacks the enzyme.'],
['Transaminación de aminoácidos','Amino acid transamination','N','Amino acid + α-ketoglutarate ⇌ α-keto acid + glutamate','Reversible and PLP-dependent (ALT, AST).'],
['Desaminación oxidativa','Oxidative deamination','N','Glutamate + NAD⁺ + H₂O → α-ketoglutarate + NH₄⁺ + NADH','Glutamate dehydrogenase in liver mitochondria.'],
['Ciclo de la urea','Urea cycle','N','CO₂ + NH₄⁺ + aspartate + 3 ATP → urea + fumarate + 2 ADP + AMP + 4 Pᵢ-equivalents','Liver; converts toxic ammonia into urea.'],
['Síntesis de glutamina','Glutamine synthesis','N','Glutamate + NH₄⁺ + ATP → glutamine + ADP + Pᵢ','Glutamine synthetase; transports and detoxifies ammonia.'],
['Hidrólisis de proteínas','Protein hydrolysis','C','Protein + n H₂O → amino acids','Exergonic but slow without proteases (pepsin, trypsin).'],
['Hidrólisis de carbohidratos','Carbohydrate hydrolysis','C','Glycosidic bond + H₂O → monosaccharides','Amylase and brush-border disaccharidases.'],
['Hidrólisis de triglicéridos','Triglyceride hydrolysis','L','Triacylglycerol + 2 H₂O → 2-monoacylglycerol + 2 fatty acids','Pancreatic lipase, with bile salts forming micelles.'],
['Hidrólisis de lactosa','Lactose hydrolysis','C','Lactose + H₂O → glucose + galactose','Lactase; deficiency causes lactose intolerance.'],
['Hidrólisis de sacarosa','Sucrose hydrolysis','C','Sucrose + H₂O → glucose + fructose','Sucrase; much more exergonic than lactose hydrolysis.'],
['Digestión del almidón','Starch digestion','C','Starch → maltose and dextrins → glucose','Salivary and pancreatic α-amylase, then maltase.'],
['Síntesis de colesterol','Cholesterol synthesis','L','18 acetyl-CoA + 16 NADPH + 18 ATP → cholesterol','HMG-CoA reductase is the regulated step (statin target).'],
['Degradación del colesterol','Cholesterol degradation','L','Cholesterol → bile acids (7α-hydroxylase)','Main route of cholesterol elimination in the liver.'],
['Síntesis de fosfolípidos','Phospholipid synthesis','L','Diacylglycerol + CDP-choline → phosphatidylcholine + CMP','Endoplasmic reticulum; activated head group transfer.'],
['Metabolismo de purinas','Purine metabolism','N','PRPP + glutamine + … → IMP; degradation → uric acid','Xanthine oxidase makes uric acid (allopurinol target).'],
['Metabolismo de pirimidinas','Pyrimidine metabolism','N','Carbamoyl phosphate + aspartate → orotate → UMP','Ring is built first, then attached to ribose.'],
['Replicación del ADN','DNA replication','G','dNTP + DNAₙ → DNAₙ₊₁ + PPᵢ','DNA polymerase; PPᵢ hydrolysis makes it effectively irreversible.'],
['Transcripción del ADN','DNA transcription','G','NTP + RNAₙ → RNAₙ₊₁ + PPᵢ','RNA polymerase reads the template strand.'],
['Traducción del ARN mensajero','mRNA translation','G','Aminoacyl-tRNA + ribosome + mRNA → polypeptide','Costs about 4 high-energy phosphate bonds per amino acid.'],
['Síntesis de enlaces peptídicos','Peptide bond synthesis','G','Amino acid + amino acid → dipeptide + H₂O','Endergonic; driven by ATP/GTP through activated tRNAs.'],
['Hidrólisis de enlaces peptídicos','Peptide bond hydrolysis','G','Dipeptide + H₂O → 2 amino acids','Exergonic but kinetically stable; proteases speed it up.'],
['Metilación del ADN','DNA methylation','G','Cytosine + SAM → 5-methylcytosine + SAH','DNA methyltransferases; epigenetic silencing of genes.'],
['Reparación del ADN','DNA repair','G','Damaged base → excision → resynthesis → ligation','Base excision, nucleotide excision and mismatch repair.'],
['Síntesis de ARN','RNA synthesis','G','NTPs → RNA + PPᵢ','Pol I (rRNA), Pol II (mRNA), Pol III (tRNA).'],
['Síntesis de proteínas','Protein synthesis','G','Amino acids + ATP/GTP → protein','Transcription, translation and folding with chaperones.'],
['Fosforilación de proteínas','Protein phosphorylation','G','Protein + ATP → phosphoprotein + ADP','Kinases; typically exergonic, so effectively irreversible.'],
['Desfosforilación de proteínas','Protein dephosphorylation','G','Phosphoprotein + H₂O → protein + Pᵢ','Phosphatases reverse kinase signals.'],
['Hidrólisis de GTP','GTP hydrolysis','G','GTP + H₂O → GDP + Pᵢ','G proteins and translation factors act as molecular switches.'],
['Síntesis de hormonas esteroideas','Steroid hormone synthesis','S','Cholesterol → pregnenolone → steroid hormones','Side-chain cleavage by P450scc in mitochondria.'],
['Conversión de tiroxina en triyodotironina','Thyroxine (T4) to T3','S','T4 → T3 + I⁻ (deiodination)','Selenoenzyme deiodinases; T3 is the active form.'],
['Síntesis de neurotransmisores','Neurotransmitter synthesis','S','Tyrosine → L-DOPA → dopamine; choline + acetyl-CoA → acetylcholine','Rate-limiting enzymes differ by transmitter.'],
['Degradación de neurotransmisores','Neurotransmitter degradation','S','Amine + O₂ + H₂O → aldehyde + NH₃ + H₂O₂ (MAO)','MAO, COMT and reuptake end the signal.'],
['Hidrólisis de acetilcolina','Acetylcholine hydrolysis','S','Acetylcholine + H₂O → choline + acetate','Acetylcholinesterase; one of the fastest enzymes known.'],
['Síntesis de hemoglobina','Hemoglobin synthesis','B','Heme + α/β globin chains → hemoglobin (α₂β₂)','Erythroid precursors in bone marrow.'],
['Degradación de hemoglobina','Hemoglobin degradation','B','Hemoglobin → globin + heme → biliverdin → bilirubin','Spleen macrophages break down old red cells.'],
['Síntesis del grupo hemo','Heme synthesis','B','Glycine + succinyl-CoA → ALA → … → protoporphyrin IX + Fe²⁺ → heme','ALA synthase is the regulated step.'],
['Degradación del grupo hemo','Heme degradation','B','Heme + O₂ + NADPH → biliverdin + CO + Fe²⁺','Heme oxygenase.'],
['Conjugación de bilirrubina','Bilirubin conjugation','B','Bilirubin + 2 UDP-glucuronate → bilirubin diglucuronide + 2 UDP','UGT1A1 makes it water-soluble for excretion in bile.'],
['Metabolismo del hierro','Iron metabolism','B','Fe²⁺ → Fe³⁺ → transferrin → ferritin storage','Hepcidin controls absorption and release.'],
['Formación de metahemoglobina','Methemoglobin formation','B','Hb(Fe²⁺) + oxidant → metHb(Fe³⁺)','Fe³⁺ cannot bind O₂; nitrites and some drugs cause it.'],
['Reducción de metahemoglobina','Methemoglobin reduction','B','MetHb(Fe³⁺) + NADH → Hb(Fe²⁺) + NAD⁺','Cytochrome b₅ reductase keeps iron in the ferrous state.'],
['Unión del oxígeno a la hemoglobina','Oxygen binding to hemoglobin','B','Hb + 4 O₂ ⇌ Hb(O₂)₄','Cooperative; favoured at high pO₂ in the lungs.'],
['Liberación de oxígeno de la hemoglobina','Oxygen release from hemoglobin','B','Hb(O₂)₄ → Hb + 4 O₂','Favoured by low pH, high CO₂ and 2,3-BPG (Bohr effect).'],
['Formación de ácido carbónico','Carbonic acid formation','A','CO₂ + H₂O → H₂CO₃','Carbonic anhydrase makes it fast.'],
['Disociación del ácido carbónico','Carbonic acid dissociation','A','H₂CO₃ ⇌ H⁺ + HCO₃⁻','Apparent pKa ≈ 6.1, so bicarbonate buffers blood well.'],
['Formación de bicarbonato','Bicarbonate formation','A','CO₂ + H₂O ⇌ H⁺ + HCO₃⁻','In red cells; HCO₃⁻ leaves via the chloride shift.'],
['Formación de amonio','Ammonium formation','A','NH₃ + H⁺ → NH₄⁺','NH₃ is a weak base (pKa of NH₄⁺ = 9.25), so at pH 7 almost all of it is present as NH₄⁺.'],
['Equilibrio ácido base','Acid–base equilibrium','A','HA ⇌ H⁺ + A⁻;  pH = pKa + log([A⁻]/[HA])','Henderson–Hasselbalch; buffers resist pH change.'],
['Neutralización ácido base','Acid–base neutralisation','A','H⁺ + OH⁻ → H₂O','Strongly favourable and exothermic: the solution warms.'],
['Reacciones de oxidación reducción','Redox reactions','A','Reductant + oxidant → oxidised + reduced forms','Electrons pass from the reductant to the oxidant. Example: Zn + Cu²⁺ (see Experiment).'],
['Disolución de sales','Salt dissolution','A','NaCl(s) → Na⁺(aq) + Cl⁻(aq)','Slightly endothermic but entropy-driven.'],
['Precipitación de sales','Salt precipitation','A','Ag⁺(aq) + Cl⁻(aq) → AgCl(s)','Corresponds to Ksp ≈ 10⁻¹⁰, so the salt is very insoluble.'],
['Formación de complejos metálicos','Metal complex formation','A','Mⁿ⁺ + L → ML','Examples: Fe²⁺ in heme, Zn²⁺ in enzymes.'],
['Producción de especies reactivas de oxígeno','Reactive oxygen species production','A','O₂ + e⁻ → O₂•⁻ → H₂O₂ → •OH','Mitochondria and NADPH oxidase.'],
['Degradación del peróxido de hidrógeno','Hydrogen peroxide breakdown','A','2 H₂O₂ → 2 H₂O + O₂','As written for 2 mol; computed from the Experiment data.'],
['Reacciones catalizadas por catalasa','Catalase reactions','A','2 H₂O₂ → 2 H₂O + O₂','Heme enzyme with a very high turnover.'],
['Reacciones catalizadas por peroxidasas','Peroxidase reactions','A','H₂O₂ + 2 GSH → 2 H₂O + GSSG','Glutathione peroxidase (selenoenzyme).'],
['Producción de óxido nítrico','Nitric oxide production','A','2 Arginine + 3 NADPH + 3 H⁺ + 4 O₂ → 2 citrulline + 2 NO + 3 NADP⁺ + 4 H₂O','Nitric oxide synthase; NO relaxes smooth muscle.'],
['Síntesis de melanina','Melanin synthesis','O','Tyrosine + O₂ → DOPA → dopaquinone → melanin','Tyrosinase in melanocytes.'],
['Formación de fibrina','Fibrin formation','O','Fibrinogen → fibrin monomers → cross-linked fibrin','Thrombin cleaves fibrinogen; factor XIIIa cross-links.'],
['Degradación de fibrina','Fibrin degradation','O','Fibrin + plasmin → soluble fragments','Plasmin arises from plasminogen through tPA.'],
['Activación de factores de coagulación','Clotting factor activation','O','Zymogen → active serine protease (cascade)','Needs Ca²⁺ and vitamin K-dependent carboxylation.'],
['Hidrólisis enzimática de nutrientes','Enzymatic nutrient hydrolysis','C','Substrate + H₂O → smaller products','Proteases, lipases and amylases in the gut.'],
['Metabolismo de vitaminas','Vitamin metabolism','O','Vitamin → coenzyme (e.g., niacin → NAD⁺)','Many vitamins are coenzyme precursors.'],
['Metabolismo de minerales','Mineral metabolism','O','Ca²⁺, PO₄³⁻, Mg²⁺, Zn²⁺ homeostasis','Minerals act as cofactors, structure and signals.'],
['Metabolismo de lactato','Lactate metabolism','E','Lactate + NAD⁺ → pyruvate + NADH + H⁺','Endergonic as written; the Cori cycle recycles lactate to glucose in the liver.'],
['Metabolismo de creatina','Creatine metabolism','E','Phosphocreatine + ADP → creatine + ATP','Creatine kinase buffers ATP in muscle.'],
['Formación de creatinina','Creatinine formation','O','Creatine (phosphate) → creatinine','Spontaneous cyclisation; excreted by the kidney.'],
['Metabolismo del amoníaco','Ammonia metabolism','N','NH₄⁺ + glutamate + ATP → glutamine + ADP + Pᵢ','Glutamine synthetase traps ammonia as glutamine; the liver turns the rest into urea (urea cycle).'],
['Metabolismo de fármacos','Drug metabolism','D','Phase I (modify) then phase II (conjugate)','Mostly liver; makes compounds more water-soluble.'],
['Oxidación de fármacos','Drug oxidation','D','R–H + O₂ + NADPH + H⁺ → R–OH + H₂O + NADP⁺','Cytochrome P450.'],
['Reducción de fármacos','Drug reduction','D','Nitro/azo group + NADPH → amine','Reductases and gut bacteria.'],
['Hidrólisis de fármacos','Drug hydrolysis','D','Ester/amide + H₂O → acid + alcohol/amine','Esterases and amidases.'],
['Glucuronidación','Glucuronidation','D','Substrate + UDP-glucuronate → glucuronide + UDP','UGT enzymes; main phase II pathway.'],
['Sulfatación','Sulfation','D','Substrate + PAPS → sulfate ester + PAP','Sulfotransferases.'],
['Metabolismo de xenobióticos','Xenobiotic metabolism','D','Uptake → phase I → phase II → excretion','Detoxification of foreign compounds.'],
['Remodelación de matriz ósea','Bone matrix remodelling','O','Osteoclast resorption → osteoblast formation','Collagen matrix turnover coupled to mineral.'],
['Formación de mineral óseo','Bone mineral formation','O','10 Ca²⁺ + 6 PO₄³⁻ + 2 OH⁻ → Ca₁₀(PO₄)₆(OH)₂','Hydroxyapatite deposited by osteoblasts.'],
['Disolución de mineral óseo','Bone mineral dissolution','O','Ca₁₀(PO₄)₆(OH)₂ + 8 H⁺ → 10 Ca²⁺ + 6 HPO₄²⁻ + 2 H₂O','Osteoclasts secrete acid to dissolve mineral.'],
['Reacciones metabólicas de microorganismos','Microbial metabolic reactions','O','Fermentation, respiration, nitrate reduction','Diverse electron acceptors and donors.'],
['Reacciones metabólicas de parásitos','Parasite metabolic reactions','O','e.g., Plasmodium: glycolysis; heme → hemozoin','Parasites rely on host nutrients.'],
['Unión antígeno anticuerpo','Antigen–antibody binding','O','Ag + Ab ⇌ Ag·Ab','Non-covalent but very tight binding (Kd 10⁻⁷ to 10⁻¹⁰ M).']
];
let cg='All',cq='';
function crDraw(){const q=cq.toLowerCase(),LL=CR.filter(r=>(cg=='All'||r[2]==cg)&&(!q||(r[0]+' '+r[1]+' '+r[3]).toLowerCase().includes(q)));
 $('crl').innerHTML=LL.map(r=>`<div class="card crc" style="margin-top:10px"><div><b>${r[1]}</b> <span class="note alt">${r[0]}</span></div><div style="margin:6px 0;color:var(--a)">${r[3]}</div><div class="note" style="margin:0">${r[4]}</div>${typeof crTag=='function'?crGo(CR.indexOf(r)):''}</div>`).join('')||'<p class="note">No matches.</p>';
 $('crn').textContent=LL.length+' of '+CR.length}
$('crg').innerHTML=['All',...Object.keys(CG)].map(k=>`<button class="chip${k=='All'?' on':''}" data-k="${k}">${k=='All'?'All':CG[k]}</button>`).join('');
$('crg').onclick=e=>{const k=e.target.dataset.k;if(!k)return;cg=k;[...$('crg').children].forEach(b=>b.classList.toggle('on',b.dataset.k==k));crDraw()};
$('crq').oninput=e=>{cq=e.target.value;crDraw()};crDraw();
