/* باوکم ٢ — ڕووکار (شێوەی دایکم) */
const SECS=[
 {k:"fa",e:"⛑️",c:"#c0392b",L:()=>FA},{k:"drive",e:"🚗",c:"#1f6fb2",L:()=>DRIVE},{k:"work",e:"👷",c:"#d68910",L:()=>WORK},
 {k:"home",e:"🏠",c:"#7d5a3c",L:()=>HOME},{k:"quake",e:"🌍",c:"#8e5a2b",L:null,nw:1},{k:"heater",e:"🔥",c:"#c0562b",L:null,nw:1},
 {k:"health",e:"🩺",c:"#117a8b",L:()=>HEALTH},{k:"elder",e:"👴",c:"#6d4c8a",L:null,nw:1},{k:"adab",e:"🤝",c:"#1e8449",L:()=>ADAB},
 {k:"halal",e:"⚖️",c:"#0e4a52",L:null,nw:1},{k:"sadaqa",e:"🌱",c:"#2e7d32",L:null,nw:1},{k:"scam",e:"🛡️",c:"#455a64",L:null,nw:1},
 {k:"read",e:"📖",c:"#6c3483",L:null},{k:"fix",e:"🔧",c:"#5d6d7e",L:()=>FIX},{k:"money",e:"💰",c:"#9a7d0a",L:null}];
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let st={fs:1,dark:0,money:[],lang:"",fav:[]};try{Object.assign(st,JSON.parse(localStorage.getItem("bawkm")||"{}"))}catch(e){}
if(!st.lang){const n=(navigator.language||"ku").toLowerCase();st.lang=n.startsWith("ar")?"ar":n.startsWith("en")?"en":"ku"}
const KD=n=>st.lang==="en"?String(n):String(n).replace(/[0-9]/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const save=()=>{try{localStorage.setItem("bawkm",JSON.stringify(st))}catch(e){}};
let route={n:"home"},stack=[];
function go(r){stack.push(Object.assign({},route,{_y:window.scrollY}));route=r;render();window.scrollTo(0,0)}
window.noorBack=function(){if(stack.length){route=stack.pop();const y=route._y||0;render();window.scrollTo(0,y);return "1"}if(route.n!=="home"){route={n:"home"};render();return "1"}return "0"};
function bar(c){try{window.NoorUI&&window.NoorUI.bar(c)}catch(e){}}
function say(t,l){try{if(window.NoorTTS){window.NoorTTS.stop&&window.NoorTTS.stop();window.NoorTTS.speak(t,l||"ar");return}}catch(e){}try{const u=new SpeechSynthesisUtterance(t);u.lang=l==="ar"?"ar-SA":l;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const SOS=()=>`<div class="sos"><a href="tel:122" class="s1"><b>${KD(122)}</b><span>${S("amb")}</span></a><a href="tel:104" class="s2"><b>${KD(104)}</b><span>${S("pol")}</span></a><a href="tel:115" class="s3"><b>${KD(115)}</b><span>${S("fire")}</span></a></div>`;
const TABS=()=>`<nav class="tabs">${[["home","🏠"],["search","🔍"],["saved","⭐"],["settings","⚙️"]].map(([k,i])=>`<button class="${(route.n===k||(k==="home"&&!["search","saved","settings"].includes(route.n)))?"on":""}" data-tab="${k}"><i>${i}</i>${S(k)}</button>`).join("")}</nav>`;
function head(title){bar("#0e4a52");return `<header class="sub"><button class="rb" data-back aria-label="${S("back")}"><span style="direction:ltr;unicode-bidi:isolate;display:inline-block">${st.lang==="en"?"‹":"›"}</span></button><h1>${title}</h1><img class="lg" src="${LOGO}" alt=""></header>`}
function page(title,color,body){$("#app").innerHTML=head(title)+`<main style="--acc:${color||"#0e4a52"}">${body}</main>`+TABS()}
function render(){const h=document.documentElement;h.style.setProperty("--fs",st.fs);h.dataset.theme=st.dark?"dark":"light";h.lang=st.lang==="bad"?"ku":st.lang;h.dir=st.lang==="en"?"ltr":"rtl";const v=VIEWS[route.n]||VIEWS.home;v()}
const VIEWS={};
const sec=k=>SECS.find(x=>x.k===k);
const CD=()=>st.lang==="en"?' dir="rtl"':'';
function kuNote(){const m=S("kuOnly");return m?`<p class="kun">🌐 ${m}</p>`:""}
function dinCard(k){const D=(typeof DIN!=="undefined"&&DIN[k])||[];if(!D.length)return "";const H=h=>`<div class="had"><p class="ar">${h[0]}</p><p>«${esc(h[1])}»</p><small>${esc(h[2])}</small><button class="say" data-say="${esc(h[0])}" aria-label="${S("listen")}">🔊</button></div>`;return `<div class="din"><div class="dh">${S("din")}</div>${H(D[0])}${D.length>1?`<details><summary>${S("more")} (${KD(D.length-1)})</summary>${D.slice(1).map(H).join("")}</details>`:""}</div>`}
VIEWS.home=function(){bar("#0e4a52");
 $("#app").innerHTML=`<div class="top"><div class="pat"></div><div class="row"><img class="logo" src="${LOGO}" alt=""><button class="cb" data-help aria-label="?">?</button></div>
 <div class="ttl"><h1>${S("app")}</h1><p>${S("tag")}</p></div>
 <div class="langs">${LANGS.map(([k,n])=>`<button class="${st.lang===k?"on":""}" data-lang="${k}">${n}</button>`).join("")}</div></div>
 <main>${SOS()}<div class="g">${SECS.map(s=>`<button class="t${s.nw?" new":""}" data-sec="${s.k}" style="--c:${s.c}" data-n="${S("new")}"><i>${s.e}</i><b>${SN(s.k)}</b></button>`).join("")}</div>
 <p class="note">${S("warn")}</p><p class="note">${S("src")}</p></main>`+TABS()};
function allTopics(){const out=[];SECS.forEach(s=>{if(s.L)s.L().forEach(t=>out.push([s,t]))});return out}
function norm(x){return String(x).replace(/[ًٌٍَُِّْٰ]/g,"").replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/ة/g,"ە").toLowerCase()}
function hits(v){v=norm(v.trim());if(v.length<2)return null;return allTopics().filter(([s,t])=>norm(t.t+" "+(t.i||"")+" "+(t.s||[]).join(" ")).includes(v)).slice(0,30)}
const LI=(s,t)=>`<button class="li" data-topic="${s.k}:${t.id}"><span class="le">${t.e}</span><span><b>${esc(t.t)}</b><small>${SN(s.k)}</small></span></button>`;
VIEWS.search=function(){page("🔍 "+S("search"),"",`<div class="srch"><input id="q" placeholder="🔍 ${S("q")}" value="${esc(route.q||"")}" autocomplete="off"></div><div id="res"></div>`);
 const q=$("#q");const run=()=>{route.q=q.value;const h=hits(q.value);$("#res").innerHTML=h==null?"":h.length?`<div class="list">${h.map(([s,t])=>LI(s,t)).join("")}</div>`:`<p class="note">${S("none")}</p>`};q.oninput=run;run();setTimeout(()=>q.focus(),50)};
VIEWS.saved=function(){const L=(st.fav||[]).map(id=>{const [k,i]=id.split(":");const s=sec(k);const t=s&&s.L&&s.L().find(x=>x.id===i);return t?[s,t]:null}).filter(Boolean);
 page("⭐ "+S("saved"),"",L.length?`<div class="list">${L.map(([s,t])=>LI(s,t)).join("")}</div>`:`<p class="note">${S("noSaved")}</p>`)};
VIEWS.settings=function(){page("⚙️ "+S("settings"),"",`<div class="card"><h2>${S("lang")}</h2><div class="chips">${LANGS.map(([k,n])=>`<button class="chip${st.lang===k?" on":""}" data-lang="${k}">${n}</button>`).join("")}</div></div>
 <div class="card"><h2>${S("size")}</h2><div class="chips"><button class="chip" data-fs="-1">A−</button><span class="fsv">${KD(Math.round(st.fs*100))}٪</span><button class="chip" data-fs="1">A+</button></div></div>
 <div class="card"><h2>${S("theme")}</h2><div class="chips"><button class="chip${!st.dark?" on":""}" data-dk="0">☀️ ${S("light")}</button><button class="chip${st.dark?" on":""}" data-dk="1">🌙 ${S("dark")}</button></div></div>`)};
VIEWS.about=function(){page("ℹ️ "+S("about"),"",`<div class="card" style="text-align:center"><img src="${LOGO}" alt="" style="width:110px;height:110px;border-radius:50%;border:4px solid var(--gold)"><h2 style="margin-top:10px">${S("app")}</h2><p>${S("ded")}</p><p class="note">${S("ver")} ${KD("2.0")}</p></div><p class="note">${S("src")}</p>`)};
VIEWS.sec=function(){const s=sec(route.k);if(s.k==="read")return VIEWS.read();if(s.k==="money")return VIEWS.money();
 if(!s.L){page(s.e+" "+SN(s.k),s.c,`<div class="card soon"><div style="font-size:54px">${s.e}</div><p>${S("soon")}</p></div>`);return}
 page(s.e+" "+SN(s.k),s.c,`${kuNote()}${s.k==="fa"?SOS():""}${dinCard(s.k)}<div class="list"${CD()}>${s.L().map(t=>`<button class="li" data-topic="${s.k}:${t.id}"><span class="le">${t.e}</span><span><b>${esc(t.t)}</b>${t.i?`<small>${esc(t.i.slice(0,70))}${t.i.length>70?"…":""}</small>`:""}</span></button>`).join("")}</div>`)};
VIEWS.topic=function(){const s=sec(route.k);const L=s.L();const i=L.findIndex(x=>x.id===route.id);const t=L[i];const fid=s.k+":"+t.id,isF=(st.fav||[]).includes(fid);
 const nav=`<div class="pn">${i>0?`<button class="btn ghost" data-topic="${s.k}:${L[i-1].id}" data-rep>${S("prev")}</button>`:"<span></span>"}${i<L.length-1?`<button class="btn" data-topic="${s.k}:${L[i+1].id}" data-rep>${S("next")}</button>`:"<span></span>"}</div>`;
 page(s.e+" "+SN(s.k),s.c,`${kuNote()}<article class="card"${CD()}><div class="th"><h2>${t.e} ${esc(t.t)}</h2><button class="fav${isF?" on":""}" data-fav="${fid}" aria-label="☆">${isF?"★":"☆"}</button></div>${t.i?`<p class="intro">${esc(t.i)}</p>`:""}
 ${t.em?`<div class="em">🚨 ${esc(t.em)}</div>`:""}
 ${t.s?`<ol class="steps">${t.s.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:""}
 ${t.no?`<div class="no"><b>${S("dont")}</b><ul>${t.no.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}
 ${t.call?`<div class="call"><b>${S("whenCall")}</b><p>${esc(t.call)}</p><a class="btn red" href="tel:122">${S("callNow")}</a></div>`:""}
 ${t.h?`<div class="hads">${t.h.map(h=>`<div class="had"><p class="ar">${h[0]}</p><p>«${esc(h[1])}»</p><small>${esc(h[2])}</small><button class="say" data-say="${esc(h[0])}" aria-label="${S("listen")}">🔊</button></div>`).join("")}</div>`:""}
 </article>${nav}`)};
/* ---- خوێندەواری ---- */
VIEWS.read=function(){const tab=route.t||"abc";const c="#6c3483";
 const tabs=[["abc","پیتەکان"],["words","وشە"],["sent","ڕستە"],["num","ژمارە"],["math","ژمێرە"]].map(([k,n])=>`<button class="chip${tab===k?" on":""}" data-rt="${k}">${n}</button>`).join("");
 let b="";
 if(tab==="abc"){const i=route.i;
  if(i!=null){const a=ABC[i];b=`<div class="card big"><div class="bigL">${a[0]}</div><div class="bigW">${a[2]} ${a[1]}</div><p class="note">لە وشەی «${a[1]}» دا پیتی «${a[0]}» هەیە.</p>
   <div class="pn">${i>0?`<button class="btn ghost" data-abc="${i-1}" data-rep>→ پێشوو</button>`:"<span></span>"}${i<ABC.length-1?`<button class="btn" data-abc="${i+1}" data-rep>دواتر ←</button>`:"<span></span>"}</div></div>`}
  else b=`<p class="note">لە پیتێک بدە بۆ بینینی وشەیەک.</p><div class="abc">${ABC.map((a,k)=>`<button data-abc="${k}">${a[0]}</button>`).join("")}</div>`}
 if(tab==="words")b=`<div class="list">${WORDS.map(w=>`<div class="li wd"><b class="w">${w[0]}</b><span class="sp">${w[1]}</span></div>`).join("")}</div>`;
 if(tab==="sent")b=`<div class="list">${SENT.map(x=>`<div class="li sn">${x}</div>`).join("")}</div>`;
 if(tab==="num")b=`<div class="nums">${Array.from({length:21},(_,n)=>`<div><b>${KD(n)}</b><span>${n}</span><small>${NUMW[n]}</small></div>`).join("")}</div>`;
 if(tab==="math"){const q=route.mq||newQ();route.mq=q;b=`<div class="card big"><div class="mq">${KD(q.a)} ${q.op} ${KD(q.b)} = ؟</div><div class="opts">${q.o.map(o=>`<button class="opt" data-ans="${o}">${KD(o)}</button>`).join("")}</div><p id="mres" class="mres">${route.score?`✅ ${KD(route.score)} وەڵامی دروست`:""}</p></div>`}
 page("📖 "+SN("read"),c,`${kuNote()}${dinCard("read")}<div class="chips">${tabs}</div>${b}`)};
const NUMW=["سفر","یەک","دوو","سێ","چوار","پێنج","شەش","حەوت","هەشت","نۆ","دە","یازدە","دوازدە","سێزدە","چواردە","پازدە","شازدە","حەڤدە","هەژدە","نۆزدە","بیست"];
function newQ(){const add=Math.random()<.6;let a=1+Math.floor(Math.random()*20),b=1+Math.floor(Math.random()*20);if(!add&&b>a)[a,b]=[b,a];const r=add?a+b:a-b;const o=new Set([r]);while(o.size<4){const x=r+Math.floor(Math.random()*9)-4;if(x>=0)o.add(x)}return {a,b,op:add?"+":"−",r,o:[...o].sort(()=>Math.random()-.5)}}
/* ---- حسابی ماڵ ---- */
VIEWS.money=function(){const c="#9a7d0a";const m=new Date().toISOString().slice(0,7);const rows=st.money.filter(x=>x.m===m);
 const inc=rows.filter(x=>x.k==="in").reduce((a,x)=>a+x.v,0),out=rows.filter(x=>x.k==="out").reduce((a,x)=>a+x.v,0);
 const fmt=n=>KD(Math.round(n).toLocaleString("en-US"));
 page("💰 "+SN("money"),c,`${kuNote()}${dinCard("money")}<div class="card"><h2>ئەم مانگە (${KD(m)})</h2><div class="sum"><div class="in"><small>داهات</small><b>${fmt(inc)}</b></div><div class="out"><small>خەرجی</small><b>${fmt(out)}</b></div><div class="bal"><small>ماوە</small><b>${fmt(inc-out)}</b></div></div><p class="note">بە دینار</p></div>
 <div class="card"><div class="frm"><input id="mt" placeholder="بۆ چی؟ (نان، کرێ، مووچە…)"><input id="mv" inputmode="numeric" placeholder="بڕ (دینار)"><div class="row2"><button class="btn green" data-madd="in">+ داهات</button><button class="btn red" data-madd="out">− خەرجی</button></div></div></div>
 <div class="list">${rows.slice().reverse().map(x=>`<div class="li mr ${x.k}"><span><b>${esc(x.t||"—")}</b><small>${KD(x.d)}</small></span><b class="mv">${x.k==="in"?"+":"−"}${fmt(x.v)}</b><button class="del" data-mdel="${x.id}">✕</button></div>`).join("")||`<p class="note">هێشتا هیچ تۆمار نەکراوە.</p>`}</div>
 <p class="note">💡 ئامۆژگاری: هەر کاتێک مووچەت وەرگرت، سەرەتا بەشێک (بۆ نموونە ١٠٪) لابدە بۆ پاشەکەوت، پاشان خەرجی بکە.</p>`)};
/* ---- کلیک ---- */
document.addEventListener("click",e=>{const t=e.target.closest("button,a");if(!t)return;
 if(t.hasAttribute("data-back")){window.noorBack();return}
 if(t.dataset.tab){const k=t.dataset.tab;stack=[];route=k==="home"?{n:"home"}:{n:k};render();window.scrollTo(0,0);return}
 if(t.dataset.lang){st.lang=t.dataset.lang;save();render();return}
 if(t.hasAttribute("data-help")){go({n:"about"});return}
 if(t.dataset.fav){st.fav=st.fav||[];const f=t.dataset.fav;st.fav=st.fav.includes(f)?st.fav.filter(x=>x!==f):st.fav.concat(f);save();render();return}
 if(t.dataset.dk!=null){st.dark=+t.dataset.dk;save();render();return}
 if(t.dataset.sec){go({n:"sec",k:t.dataset.sec});return}
 if(t.dataset.topic){const [k,id]=t.dataset.topic.split(":");if(t.hasAttribute("data-rep")){route={n:"topic",k,id};render();window.scrollTo(0,0)}else go({n:"topic",k,id});return}
 if(t.dataset.say){say(t.dataset.say,"ar");return}
 if(t.dataset.fs){st.fs=Math.min(1.6,Math.max(.9,+(st.fs+(+t.dataset.fs)*.1).toFixed(1)));save();render();return}
 if(t.dataset.rt){route.t=t.dataset.rt;delete route.i;render();return}
 if(t.dataset.abc!=null){if(t.hasAttribute("data-rep")){route.i=+t.dataset.abc;render()}else go({n:"read",t:"abc",i:+t.dataset.abc});return}
 if(t.dataset.ans!=null){const ok=+t.dataset.ans===route.mq.r;t.classList.add(ok?"ok":"bad");if(ok){route.score=(route.score||0)+1;setTimeout(()=>{route.mq=newQ();render()},700)}else{const r=$("#mres");if(r)r.textContent="❌ هەوڵ بدەرەوە"}return}
 if(t.dataset.madd){const v=parseFloat(String($("#mv").value).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/,/g,""));if(!(v>0))return;const d=new Date();st.money.push({id:Date.now(),k:t.dataset.madd,t:$("#mt").value.trim(),v,m:d.toISOString().slice(0,7),d:d.toISOString().slice(0,10)});save();render();return}
 if(t.dataset.mdel){st.money=st.money.filter(x=>String(x.id)!==t.dataset.mdel);save();render();return}
});
render();
