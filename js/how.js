/* v14a.js — "How was this calculated?" fold-outs (idea 1) with ΔH°, ΔS° and the crossover temperature.
   HOW(rows, src) returns a closed <details> with numbered steps and the source of each value. */
function HOW(rows,src,extra){return `<details class="how"><summary>${L('How was this calculated?','¿Cómo se calculó?')}</summary><ol>${rows.filter(Boolean).map(r=>`<li>${r}</li>`).join('')}</ol>${extra||''}${src?`<p class="note src">${L('Source','Fuente')}: ${src}</p>`:''}</details>`}
const THSRC=()=>L('ΔH°f and S° from this site’s thermodynamic table (ATcT v1.228 for H₂O(l), CO₂, HCl, HF, NH₃, NO, CH₄, H₂S, HBr and HI; the rest from the OpenStax Chemistry 2e tables).','ΔH°f y S° de la tabla termodinámica del sitio (ATcT v1.228 para H₂O(l), CO₂, HCl, HF, NH₃, NO, CH₄, H₂S, HBr y HI; el resto, de las tablas de OpenStax Chemistry 2e).');
// ΔH° and ΔS° from the tables, and the crossover temperature where they balance
function thermoHOW(H,S,T,terms){
 const rows=[L('ΔH° = Σ ΔH°f(products) − Σ ΔH°f(reactants) = ','ΔH° = Σ ΔH°f(productos) − Σ ΔH°f(reactivos) = ')+`<b>${NUM(H,4)} kJ/mol</b>`,
  L('ΔS° = Σ S°(products) − Σ S°(reactants) = ','ΔS° = Σ S°(productos) − Σ S°(reactivos) = ')+`<b>${NUM(S,4)} J/(mol·K)</b>`,
  H*S>0?L(`Crossover temperature = ΔH° / ΔS° = ${NUM(H,4)} × 1000 / ${NUM(S,4)} ≈ <b>${Math.round(H/S*1000)} K</b>; the favoured direction changes there.`,`Temperatura de cruce = ΔH° / ΔS° = ${NUM(H,4)} × 1000 / ${NUM(S,4)} ≈ <b>${Math.round(H/S*1000)} K</b>; ahí cambia el sentido favorecido.`)
   :L('ΔH° and ΔS° have opposite signs, so there is no crossover temperature.','ΔH° y ΔS° tienen signos opuestos, así que no hay temperatura de cruce.'),
  L('Each species’ ΔH°f and S° is multiplied by its coefficient. ΔH° and ΔS° are taken as constant with temperature.','El ΔH°f y el S° de cada especie se multiplican por su coeficiente. ΔH° y ΔS° se toman como constantes con la temperatura.')];
 return HOW(rows,THSRC())}
