const {chromium}=require('playwright');(async()=>{const f='/home/claude/rec/work/index.html';const ios=process.argv[2]==='ios';const langs=(process.argv[3]||'ku,en').split(',');
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--allow-file-access-from-files']});
for(const lang of langs){const p=await b.newPage({viewport:{width:412,height:915}});const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,200)));
if(ios)await p.addInitScript(()=>{window.__iosVoices=["ar-SA","en-US","tr-TR"];window.__msgs=[];window.webkit={messageHandlers:{noor:{postMessage:o=>window.__msgs.push(o)}}}});
await p.addInitScript((l)=>{try{localStorage.setItem("daikm",JSON.stringify({wel:1,lang:l,v:5}))}catch(e){}},lang);
await p.goto('file://'+f);await p.waitForTimeout(1500);
const r=await p.evaluate(async(lang)=>{st.lang=lang;const bad=[];for(const v of Object.keys(VIEWS)){try{route={n:v};render();await new Promise(r=>setTimeout(r,15))}catch(e){bad.push(v+": "+String(e).slice(0,140))}}
 const extra=[];for(const rr of [{n:"learn",f:5},{n:"learn",i:2},{n:"names",k:"e"},{n:"kidAr",i:3},{n:"prayer"},{n:"prayText"}]){try{route=rr;render();await new Promise(r=>setTimeout(r,30))}catch(e){extra.push(JSON.stringify(rr)+String(e).slice(0,120))}}
 return {bad,extra,ver:APP_VER,ios:!!window.__ios,ad:ADHANS.map(x=>x[0]).join(',')}},lang);
await p.waitForTimeout(400);console.log(lang,JSON.stringify(r),'| pageerrors:',errs.length,[...new Set(errs)].slice(0,6).join(' || '));await p.close()}
await b.close()})()
