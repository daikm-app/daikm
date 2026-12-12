const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const [lang,routes,dark]=process.argv.slice(2);
const errs=[];for(const r of routes.split(',')){const p=await b.newPage({viewport:{width:412,height:915},deviceScaleFactor:2});p.on('pageerror',e=>errs.push(r+': '+e.message));
await p.addInitScript(([l,d])=>localStorage.setItem("bawkm",JSON.stringify({lang:l,dark:d?1:0})),[lang,!!dark]);
await p.goto('file:///home/claude/bawkm2/www/index.html');await p.waitForTimeout(500);
if(r!=='home'){const [n,k,id]=r.split(':');await p.evaluate(([n,k,id])=>{route={n,k,id};render()},[n,k,id]);await p.waitForTimeout(300)}
const ov=await p.evaluate(()=>{const W=innerWidth;return [...document.querySelectorAll('body *')].filter(e=>{const b=e.getBoundingClientRect();return b.width>0&&(b.right>W+1||b.left<-1)}).slice(0,3).map(e=>e.tagName+'.'+e.className)});
await p.screenshot({path:`/tmp/b_${lang}_${r.replace(/:/g,'_')}${dark?'_d':''}.png`});if(ov.length)errs.push(r+' overflow '+ov.join(','));await p.close()}
console.log(lang,'errors:',errs.join(' | ')||'none');await b.close()})()
