// run.js — node tests/run.js   (or ALQ_FILE=../Alqu1mi4-v14.html node tests/run.js for the single file)
const load=require('./load.js');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let fails=0;const ok=(c,msg)=>{console.log((c?'  ok   ':'  FAIL ')+msg);if(!c)fails++};
(async()=>{
for(const lang of ['en','es']){
  console.log('== '+lang);
  const {w,d,errors}=await load(lang);const $=id=>d.getElementById(id);
  // every tab opens without errors
  const tabs=[...d.querySelectorAll('nav [data-t]')].map(b=>b.dataset.t);
  for(const t of tabs){w.tab(t);await sleep(20)}
  ok(tabs.length==10,'10 tabs: '+tabs.join(','));
  // removed for good: About tab and course ΔG°′
  ok(!$('ab')&&!d.querySelector('[data-t="ab"]'),'no About section');
  ok(w.eval('CR.every(r=>r.length==5)'),'course reactions have no ΔG°′ column');
  ok(d.querySelectorAll('#ngrp button').length==4,'4 nav groups');
  // no ΔG° or K in Experiment or Reactions
  const reG=/ΔG|(^|[^A-Za-z])K \(\d+ K\)|K = e|log₁₀K/;let gBad=0;
  w.tab('ex');$('run').click();await sleep(20);if(reG.test($('out').textContent))gBad++;
  $('ccA').value='HCl';$('ccB').value='NaOH';w.ccRun();if(reG.test($('out').textContent))gBad++;
  w.tab('rx');for(const id of w.eval('REACTIONS.map(r=>r.id)')){w.rxShow(id);if(reG.test($('rxd').textContent))gBad++}
  ok(gBad==0,'no ΔG° or K in Experiment or Reactions');
  // calculations show their steps
  w.tab('lb');w.eval('typeof calc=="function"&&calc()');await sleep(20);
  ok(!!d.querySelector('#lb details.how'),'Lab shows "how it was calculated"');
  w.tab('cl');$('clq').value='H2SO4';w.calcRun();await sleep(20);
  ok(/98\.07/.test($('clo').textContent),'molar mass of H2SO4 is 98.07');
  // clinical chemistry (defaults HCO3 24, pCO2 40)
  d.querySelector('#clbar [data-p="1"]').click();await sleep(20);
  ok(/7\.40/.test($('cvo').textContent),'blood pH 7.40 from the default values');
  // titration (acetic acid 0.100 M, 25.0 mL, NaOH 0.100 M)
  d.querySelector('#clbar [data-p="2"]').click();await sleep(20);
  const ti=$('tio').textContent;ok(/25/.test(ti)&&/8\.7[23]/.test(ti)&&/4\.76/.test(ti),'titration: equivalence 25 mL at pH 8.72–8.73, half-equivalence pH 4.76');
  // plain-word search, unit cells, shared quiz
  w.eval('buildIdx()');ok(w.eval('JSON.stringify(IDX).includes("vinagre")'),'"vinagre" is searchable');
  ok(w.eval('cellAtoms("NaCl").length')==27&&w.eval('cellAtoms("CsCl").length')==9,'unit cells NaCl 27 atoms, CsCl 9');
  ok(w.eval('openSharedQuiz("not-a-topic~1")')===false,'a bad shared-quiz link is refused');
  // no e-notation or hyphen used as minus on screen
  const c=d.body.cloneNode(true);c.querySelectorAll('script,style,noscript').forEach(x=>x.remove());const txt=c.textContent;
  ok(!/\d(?:\.\d+)?e[+−-]?\d/.test(txt),'no e-notation in visible text');
  ok(errors.length==0,'no script errors'+(errors.length?': '+errors[0].slice(0,200):''));
  w.close();
}
console.log(fails?fails+' failed':'all passed');process.exit(fails?1:0);
})();
