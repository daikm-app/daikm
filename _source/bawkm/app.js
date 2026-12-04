/* باوکم — ڕووکار */
const SECS=[
 {k:"fa",t:"فریاکەوتن",e:"⛑️",c:"#c0392b",d:"ژیان ڕزگار بکە",L:()=>FA},
 {k:"drive",t:"سەلامەتی شۆفێری",e:"🚗",c:"#1f6fb2",d:"ڕێگای سەلامەت",L:()=>DRIVE},
 {k:"work",t:"سەلامەتی کار",e:"👷",c:"#d68910",d:"بۆ کرێکار و وەستا",L:()=>WORK},
 {k:"home",t:"سەلامەتی ماڵ",e:"🏠",c:"#7d5a3c",d:"گاز، ئاگر، منداڵ",L:()=>HOME},
 {k:"adab",t:"ئادابی ناو خەڵک",e:"🤝",c:"#1e8449",d:"بە ئایەت و فەرموودە",L:()=>ADAB},
 {k:"read",t:"فێربوونی خوێندن",e:"📖",c:"#6c3483",d:"بۆ گەورەکان",L:null},
 {k:"health",t:"تەندروستیی خێزان",e:"🩺",c:"#117a8b",d:"تا، فشار، شەکرە",L:()=>HEALTH},
 {k:"fix",t:"چاککردنەوە",e:"🔧",c:"#5d6d7e",d:"کارە سادەکانی ماڵ",L:()=>FIX},
 {k:"money",t:"حسابی ماڵ",e:"💰",c:"#9a7d0a",d:"داهات و خەرجی",L:null}
];
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KD=n=>String(n).replace(/[0-9]/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
let st={fs:1,dark:0,money:[]};try{Object.assign(st,JSON.parse(localStorage.getItem("bawkm")||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem("bawkm",JSON.stringify(st))}catch(e){}};
let route={n:"home"},stack=[];
function go(r){stack.push(Object.assign({},route,{_y:window.scrollY}));route=r;render();window.scrollTo(0,0)}
window.noorBack=function(){if(stack.length){route=stack.pop();const y=route._y||0;render();window.scrollTo(0,y);return "1"}if(route.n!=="home"){route={n:"home"};render();return "1"}return "0"};
function bar(c){try{window.NoorUI&&window.NoorUI.bar(c)}catch(e){}}
function say(t,l){try{if(window.NoorTTS){window.NoorTTS.stop&&window.NoorTTS.stop();window.NoorTTS.speak(t,l||"ar");return}}catch(e){}try{const u=new SpeechSynthesisUtterance(t);u.lang=l==="ar"?"ar-SA":l;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const SOS=`<div class="sos"><a href="tel:122" class="s1"><b>١٢٢</b><span>فریاکەوتن</span></a><a href="tel:104" class="s2"><b>١٠٤</b><span>پۆلیس</span></a><a href="tel:115" class="s3"><b>١١٥</b><span>ئاگرکوژێنەوە</span></a></div>`;
function head(title,color,back=true){bar(color);return `<header style="background:${color}">${back?`<button class="bk" data-back aria-label="گەڕانەوە">→</button>`:""}<h1>${title}</h1></header>`}
function page(title,color,body){$("#app").innerHTML=head(title,color)+`<main>${body}</main>`}
function render(){document.documentElement.style.setProperty("--fs",st.fs);document.documentElement.dataset.theme=st.dark?"dark":"light";const v=VIEWS[route.n]||VIEWS.home;v()}
const VIEWS={};
function dinCard(k){const D=(typeof DIN!=="undefined"&&DIN[k])||[];if(!D.length)return "";const H=h=>`<div class="had"><p class="ar">${h[0]}</p><p>«${esc(h[1])}»</p><small>${esc(h[2])}</small><button class="say" data-say="${esc(h[0])}" aria-label="گوێگرتن">🔊</button></div>`;return `<div class="din"><div class="dh">🕌 لە ڕوانگەی دینەوە</div>${H(D[0])}${D.length>1?`<details><summary>زیاتر (${KD(D.length-1)})</summary>${D.slice(1).map(H).join("")}</details>`:""}</div>`}
VIEWS.home=function(){bar("#14324d");
 $("#app").innerHTML=`<div class="hero"><img src="${LOGO}" alt=""><div><h1>باوکم</h1><p>بە یادی باوکم · خێرێکی بەردەوام</p></div></div>
 <main>${SOS}
 <div class="srch"><input id="q" placeholder="🔍 بگەڕێ… (بۆ نموونە: سووتان، گاز، پشتێن)" value="${esc(route.q||"")}"></div><div id="res"></div>
 <div class="grid">${SECS.map(s=>`<button class="tile" data-sec="${s.k}" style="--c:${s.c}"><span class="te">${s.e}</span><b>${s.t}</b><small>${s.d}</small></button>`).join("")}</div>
 <div class="tools"><button class="chip" data-fs="-1">ا−</button><button class="chip" data-fs="1">ا+ گەورەکردنی نووسین</button><button class="chip" data-dark>${st.dark?"☀️ ڕووناک":"🌙 تاریک"}</button></div>
 <p class="note">⚠️ ئەم زانیارییانە بۆ فێربوون و یارمەتی سەرەتاییە و جێگای پزیشک ناگرێتەوە. لە حاڵەتی مەترسیدا یەکەم کار پەیوەندی بە ١٢٢ بکە.</p>
 <p class="note">زانیارییەکانی فریاکەوتن بە پێی ڕێنماییەکانی خاچی سووری نێودەوڵەتی (IFRC) و ڕێکخراوی تەندروستی جیهانی (WHO).</p></main>`;
 const q=$("#q");q.oninput=()=>{route.q=q.value;search(q.value)};if(route.q)search(route.q)};
function allTopics(){const out=[];SECS.forEach(s=>{if(s.L)s.L().forEach(t=>out.push([s,t]))});return out}
function norm(x){return String(x).replace(/[ًٌٍَُِّْٰ]/g,"").replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/ة/g,"ە").toLowerCase()}
function search(v){const r=$("#res");v=norm(v.trim());if(v.length<2){r.innerHTML="";return}
 const hits=allTopics().filter(([s,t])=>norm(t.t+" "+(t.i||"")+" "+(t.s||[]).join(" ")).includes(v)).slice(0,12);
 r.innerHTML=hits.length?`<div class="list">${hits.map(([s,t])=>`<button class="li" data-topic="${s.k}:${t.id}"><span class="le">${t.e}</span><span><b>${esc(t.t)}</b><small>${s.t}</small></span></button>`).join("")}</div>`:`<p class="note">هیچ نەدۆزرایەوە.</p>`}
VIEWS.sec=function(){const s=SECS.find(x=>x.k===route.k);if(s.k==="read")return VIEWS.read();if(s.k==="money")return VIEWS.money();
 page(s.e+" "+s.t,s.c,`${s.k==="fa"?SOS:""}${dinCard(s.k)}<div class="list">${s.L().map(t=>`<button class="li" data-topic="${s.k}:${t.id}"><span class="le">${t.e}</span><span><b>${esc(t.t)}</b>${t.i?`<small>${esc(t.i.slice(0,70))}${t.i.length>70?"…":""}</small>`:""}</span></button>`).join("")}</div>`)};
VIEWS.topic=function(){const s=SECS.find(x=>x.k===route.k);const L=s.L();const i=L.findIndex(x=>x.id===route.id);const t=L[i];
 const nav=`<div class="pn">${i>0?`<button class="btn ghost" data-topic="${s.k}:${L[i-1].id}" data-rep>→ ${esc(L[i-1].t)}</button>`:"<span></span>"}${i<L.length-1?`<button class="btn ghost" data-topic="${s.k}:${L[i+1].id}" data-rep>${esc(L[i+1].t)} ←</button>`:"<span></span>"}</div>`;
 page(s.e+" "+s.t,s.c,`<article class="card"><h2>${t.e} ${esc(t.t)}</h2>${t.i?`<p class="intro">${esc(t.i)}</p>`:""}
 ${t.em?`<div class="em">🚨 ${esc(t.em)}</div>`:""}
 ${t.s?`<ol class="steps">${t.s.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:""}
 ${t.no?`<div class="no"><b>❌ مەکە:</b><ul>${t.no.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}
 ${t.call?`<div class="call"><b>📞 کەی پەیوەندی بە ١٢٢ بکەیت:</b><p>${esc(t.call)}</p><a class="btn red" href="tel:122">پەیوەندی بە ١٢٢</a></div>`:""}
 ${t.h?`<div class="hads">${t.h.map(h=>`<div class="had"><p class="ar">${h[0]}</p><p>«${esc(h[1])}»</p><small>${esc(h[2])}</small><button class="say" data-say="${esc(h[0])}" aria-label="گوێگرتن">🔊</button></div>`).join("")}</div>`:""}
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
 page("📖 فێربوونی خوێندن",c,`${dinCard("read")}<div class="chips">${tabs}</div>${b}`)};
const NUMW=["سفر","یەک","دوو","سێ","چوار","پێنج","شەش","حەوت","هەشت","نۆ","دە","یازدە","دوازدە","سێزدە","چواردە","پازدە","شازدە","حەڤدە","هەژدە","نۆزدە","بیست"];
function newQ(){const add=Math.random()<.6;let a=1+Math.floor(Math.random()*20),b=1+Math.floor(Math.random()*20);if(!add&&b>a)[a,b]=[b,a];const r=add?a+b:a-b;const o=new Set([r]);while(o.size<4){const x=r+Math.floor(Math.random()*9)-4;if(x>=0)o.add(x)}return {a,b,op:add?"+":"−",r,o:[...o].sort(()=>Math.random()-.5)}}
/* ---- حسابی ماڵ ---- */
VIEWS.money=function(){const c="#9a7d0a";const m=new Date().toISOString().slice(0,7);const rows=st.money.filter(x=>x.m===m);
 const inc=rows.filter(x=>x.k==="in").reduce((a,x)=>a+x.v,0),out=rows.filter(x=>x.k==="out").reduce((a,x)=>a+x.v,0);
 const fmt=n=>KD(Math.round(n).toLocaleString("en-US"));
 page("💰 حسابی ماڵ",c,`${dinCard("money")}<div class="card"><h2>ئەم مانگە (${KD(m)})</h2><div class="sum"><div class="in"><small>داهات</small><b>${fmt(inc)}</b></div><div class="out"><small>خەرجی</small><b>${fmt(out)}</b></div><div class="bal"><small>ماوە</small><b>${fmt(inc-out)}</b></div></div><p class="note">بە دینار</p></div>
 <div class="card"><div class="frm"><input id="mt" placeholder="بۆ چی؟ (نان، کرێ، مووچە…)"><input id="mv" inputmode="numeric" placeholder="بڕ (دینار)"><div class="row2"><button class="btn green" data-madd="in">+ داهات</button><button class="btn red" data-madd="out">− خەرجی</button></div></div></div>
 <div class="list">${rows.slice().reverse().map(x=>`<div class="li mr ${x.k}"><span><b>${esc(x.t||"—")}</b><small>${KD(x.d)}</small></span><b class="mv">${x.k==="in"?"+":"−"}${fmt(x.v)}</b><button class="del" data-mdel="${x.id}">✕</button></div>`).join("")||`<p class="note">هێشتا هیچ تۆمار نەکراوە.</p>`}</div>
 <p class="note">💡 ئامۆژگاری: هەر کاتێک مووچەت وەرگرت، سەرەتا بەشێک (بۆ نموونە ١٠٪) لابدە بۆ پاشەکەوت، پاشان خەرجی بکە.</p>`)};
/* ---- کلیک ---- */
document.addEventListener("click",e=>{const t=e.target.closest("button,a");if(!t)return;
 if(t.hasAttribute("data-back")){window.noorBack();return}
 if(t.dataset.sec){go({n:"sec",k:t.dataset.sec});return}
 if(t.dataset.topic){const [k,id]=t.dataset.topic.split(":");if(t.hasAttribute("data-rep")){route={n:"topic",k,id};render();window.scrollTo(0,0)}else go({n:"topic",k,id});return}
 if(t.dataset.say){say(t.dataset.say,"ar");return}
 if(t.dataset.fs){st.fs=Math.min(1.6,Math.max(.9,+(st.fs+(+t.dataset.fs)*.1).toFixed(1)));save();render();return}
 if(t.hasAttribute("data-dark")){st.dark=st.dark?0:1;save();render();return}
 if(t.dataset.rt){route.t=t.dataset.rt;delete route.i;render();return}
 if(t.dataset.abc!=null){if(t.hasAttribute("data-rep")){route.i=+t.dataset.abc;render()}else go({n:"read",t:"abc",i:+t.dataset.abc});return}
 if(t.dataset.ans!=null){const ok=+t.dataset.ans===route.mq.r;t.classList.add(ok?"ok":"bad");if(ok){route.score=(route.score||0)+1;setTimeout(()=>{route.mq=newQ();render()},700)}else{const r=$("#mres");if(r)r.textContent="❌ هەوڵ بدەرەوە"}return}
 if(t.dataset.madd){const v=parseFloat(String($("#mv").value).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/,/g,""));if(!(v>0))return;const d=new Date();st.money.push({id:Date.now(),k:t.dataset.madd,t:$("#mt").value.trim(),v,m:d.toISOString().slice(0,7),d:d.toISOString().slice(0,10)});save();render();return}
 if(t.dataset.mdel){st.money=st.money.filter(x=>String(x.id)!==t.dataset.mdel);save();render();return}
});
render();
