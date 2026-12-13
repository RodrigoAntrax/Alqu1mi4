/* bio.js — carbohydrates (with 3D models in mol3d.js) and example proteins (AlphaFold DB structures loaded at run time).
   Items marked nomix are shown in the compound library but are not part of the reaction-prediction engine. */
FAM['Carbohydrates']=['Carbohydrates','Carbohidratos'];FAM['Proteins']=['Proteins (predicted structures)','Proteínas (estructuras predichas)'];
ORGFAM.push('Carbohydrates','Proteins');
// formula alias so that fmass()/parseF() work on unique ids (several sugars share C6H12O6)
const FALIAS={};const _parseF=parseF;parseF=function(s){return _parseF(FALIAS[s]||s)};
// [id, formula, en, es, trad "en|es", structure text, use [en,es], safety [en,es]]
const CARBS=[
['D-galactose','C6H12O6','D-galactose','D-galactosa','brain sugar|azúcar cerebral','C₆H₁₂O₆ (epimer of glucose at C-4)',['Component of lactose, glycolipids and glycoproteins','Componente de la lactosa, glucolípidos y glucoproteínas'],['Not hazardous','No peligrosa']],
['D-fructose','C6H12O6','D-fructose','D-fructosa','fruit sugar|azúcar de la fruta','C₆H₁₂O₆ (ketohexose)',['Fruit and honey sugar; sweetener; metabolised mainly in the liver','Azúcar de frutas y miel; edulcorante; se metaboliza sobre todo en el hígado'],['Not hazardous','No peligrosa']],
['D-ribose','C5H10O5','D-ribose','D-ribosa',null,'C₅H₁₀O₅ (aldopentose)',['Sugar of RNA, ATP, NAD⁺ and coenzymes','Azúcar del ARN, ATP, NAD⁺ y coenzimas'],['Not hazardous','No peligrosa']],
['2-deoxy-D-ribose','C5H10O4','2-deoxy-D-ribose','2-desoxi-D-ribosa','deoxyribose|desoxirribosa','C₅H₁₀O₄ (no OH on C-2)',['Sugar of the DNA backbone','Azúcar del esqueleto del ADN'],['Not hazardous','No peligrosa']],
['sucrose','C12H22O11','sucrose','sacarosa','table sugar|azúcar de mesa','glucose + fructose joined by an α-1,2 glycosidic bond',['Table sugar; digested to glucose and fructose','Azúcar de mesa; se digiere a glucosa y fructosa'],['Not hazardous','No peligrosa']],
['lactose','C12H22O11','lactose','lactosa','milk sugar|azúcar de la leche','galactose + glucose joined by a β-1,4 bond',['Main sugar of milk; split by lactase','Principal azúcar de la leche; la lactasa la hidroliza'],['Not hazardous (lactase deficiency causes intolerance)','No peligrosa (la deficiencia de lactasa causa intolerancia)']],
['maltose','C12H22O11','maltose','maltosa','malt sugar|azúcar de malta','two glucoses joined by an α-1,4 bond',['Product of starch digestion by amylase','Producto de la digestión del almidón por la amilasa'],['Not hazardous','No peligrosa']],
['cellobiose','C12H22O11','cellobiose','celobiosa',null,'two glucoses joined by a β-1,4 bond',['Repeat unit of cellulose (dietary fibre, not digested by humans)','Unidad repetitiva de la celulosa (fibra dietética, no la digieren los humanos)'],['Not hazardous','No peligrosa']],
['maltotriose','C18H32O16','maltotriose','maltotriosa','amylose / starch fragment|fragmento de amilosa / almidón','three glucoses joined by α-1,4 bonds (short fragment of a long chain)',['Shows how starch chains are built; real amylose has hundreds of units','Muestra cómo se construyen las cadenas de almidón; la amilosa real tiene cientos de unidades'],['Not hazardous','No peligrosa']],
['glycogen-branch','C18H32O16','glycogen branch point (fragment)','punto de ramificación del glucógeno (fragmento)','glycogen fragment|fragmento de glucógeno','a glucose carrying one α-1,4 chain (at C-4) and one α-1,6 branch (at C-6)',['Glycogen is the storage form of glucose in liver and muscle; branches allow fast release','El glucógeno es la forma de almacenar glucosa en hígado y músculo; las ramas permiten liberarla rápido'],['Not hazardous','No peligrosa']],
['glucose-6-phosphate','C6H13O9P','glucose 6-phosphate','glucosa 6-fosfato','G6P|G6P','glucose with a phosphate on C-6 (shown as the neutral acid)',['First intermediate of glycolysis and of the pentose phosphate pathway','Primer intermediario de la glucólisis y de la vía de las pentosas fosfato'],['Not hazardous','No peligrosa']]];
CARBS.forEach(r=>{FALIAS[r[0]]=r[1];LIB.push({t:'mol',f:r[0],fm:r[1],fam:'Carbohydrates',en:r[2],es:r[3],cm:r[4],sf:r[5],mp:null,bp:null,use:r[6],safe:r[7],cat:FAM['Carbohydrates'][0],org:true,nomix:true})});
LIB.forEach(x=>{if(x.f=='C6H12O6'){x.fam='Carbohydrates';x.cat=FAM['Carbohydrates'][0];x.org=true}});
// proteins: [UniProt accession, en, es, residues, function [en,es], trad]
const PROTS=[
['P69905','haemoglobin subunit alpha','hemoglobina, subunidad alfa',142,['Carries O₂ in red blood cells (with the β subunit, 4 subunits in total)','Transporta O₂ en los glóbulos rojos (con la subunidad β, 4 subunidades en total)'],'hemoglobin α|hemoglobina α'],
['P68871','haemoglobin subunit beta','hemoglobina, subunidad beta',147,['Carries O₂; sickle-cell disease is caused by a Glu6Val change here','Transporta O₂; la anemia falciforme se debe a un cambio Glu6Val aquí'],'hemoglobin β|hemoglobina β'],
['P01308','insulin (precursor)','insulina (precursor)',110,['Hormone that lowers blood glucose; the entry is the precursor before cleavage into chains A and B','Hormona que reduce la glucosa en sangre; la entrada es el precursor antes de separarse en las cadenas A y B'],'insulin|insulina'],
['P02144','myoglobin','mioglobina',154,['Stores O₂ in muscle','Almacena O₂ en el músculo'],'myoglobin|mioglobina'],
['P02768','serum albumin','albúmina sérica',609,['Most abundant plasma protein; keeps oncotic pressure and carries drugs and fatty acids','Proteína más abundante del plasma; mantiene la presión oncótica y transporta fármacos y ácidos grasos'],'albumin|albúmina'],
['P61626','lysozyme C','lisozima C',148,['Enzyme that breaks bacterial cell walls (tears, saliva)','Enzima que rompe la pared de las bacterias (lágrimas, saliva)'],'lysozyme|lisozima'],
['P04637','cellular tumor antigen p53','antígeno tumoral celular p53',393,['Tumour suppressor ("guardian of the genome"); mutated in many cancers','Supresor de tumores («guardián del genoma»); mutado en muchos cánceres'],'p53|p53']];
PROTS.forEach(r=>LIB.push({t:'prot',f:r[0],fam:'Proteins',en:r[1],es:r[2],len:r[3],use:r[4],cm:r[5],cat:FAM['Proteins'][0],org:true,nomix:true}));
const fdisp=x=>x.t=='prot'?x.f:sub(x.fm||x.f);
