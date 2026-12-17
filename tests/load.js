// load.js — opens the site (index.html and its js/ and css/ files) in jsdom, without a browser.
const {JSDOM,VirtualConsole}=require('jsdom');
const fs=require('fs'),path=require('path');
const SITE=path.join(__dirname,'..');
function page(file){
  let html=fs.readFileSync(file,'utf8');const dir=path.dirname(file);
  html=html.replace(/<script src="(js\/[^"?]+)(?:\?v=\d+)?"><\/script>/g,(m,f)=>'<script>'+fs.readFileSync(path.join(dir,f),'utf8')+'</script>');
  html=html.replace(/<link rel="stylesheet" href="(css\/[^"?]+)(?:\?v=\d+)?">/g,(m,f)=>'<style>'+fs.readFileSync(path.join(dir,f),'utf8')+'</style>');
  return html;
}
module.exports=async function load(lang='en',file=process.env.ALQ_FILE||path.join(SITE,'index.html')){
  const errors=[];const vc=new VirtualConsole();
  vc.on('jsdomError',e=>errors.push(String(e.detail&&e.detail.stack||e.message)));
  vc.on('error',(...a)=>errors.push('console.error: '+a.join(' ')));
  const dom=new JSDOM(page(file),{runScripts:'dangerously',pretendToBeVisual:true,url:'https://rodrigoantrax.github.io/Alqu1mi4/',virtualConsole:vc,
    beforeParse(w){
      w.localStorage.setItem('jc-lang',lang);
      w.matchMedia=w.matchMedia||(q=>({matches:false,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}));
      w.IntersectionObserver=class{observe(){}unobserve(){}disconnect(){}};
      w.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};
      w.HTMLCanvasElement.prototype.getContext=()=>null;
      w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=function(){};
      w.fetch=()=>Promise.reject(new Error('offline test'));w.print=()=>{};
    }});
  await new Promise(r=>setTimeout(r,300));
  return {w:dom.window,d:dom.window.document,errors};
};
