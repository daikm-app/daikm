// node snap.js lang route1,route2 ... ; routes as JSON-ish names; saves /tmp/s_<lang>_<n>.png ; optional DOM dump
const {chromium}=require('playwright');(async()=>{const f='/home/claude/rec/work/index221.html';const lang=process.argv[2]||'ku';const routes=(process.argv[3]||'home').split(',');const W=+(process.argv[4]||412);const dark=process.argv[5]==='dark';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:W,height:915},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
await p.addInitScript(([l,d])=>{try{localStorage.setItem("daikm",JSON.stringify({wel:1,lang:l,v:5,city:"Sulaymaniyah",theme:d?"dark":undefined}))}catch(e){}},[lang,dark]);
await p.goto('file://'+f);await p.waitForTimeout(1800);
for(const r of routes){const [n,...q]=r.split(':');await p.evaluate(([n,q])=>{route={n};if(q.length)Object.assign(route,JSON.parse(q.join(':')));render();window.scrollTo(0,0)},[n,q]);await p.waitForTimeout(700);
 await p.screenshot({path:`/tmp/s_${lang}_${n}${W!=412?'_'+W:''}${dark?'_d':''}.png`,fullPage:true})}
console.log('errors:',[...new Set(errs)].slice(0,8).join(' || '));await b.close()})()
