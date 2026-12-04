/* ===================== v2.20 (collected comments 3–4 Dec 2026) ===================== */
(function(){
const css=document.createElement("style");css.textContent=`
/* 1. very big countdown */
.aC.cdBig{grid-column:1/-1;display:flex;align-items:baseline;justify-content:center;gap:8px;margin:6px auto 2px;padding:6px 18px;border-radius:999px;background:rgba(232,194,122,.16);border:1px solid rgba(232,194,122,.45);opacity:1}
.aC.cdBig small{font-size:calc(15px*var(--scale));font-weight:700;opacity:.9}
.aC.cdBig b{font-size:calc(34px*var(--scale));font-weight:800;letter-spacing:.03em;font-variant-numeric:tabular-nums;color:#f1d79f;direction:ltr;unicode-bidi:isolate;line-height:1.15}
.pNext{display:grid;justify-items:center;gap:2px;text-align:center;padding:14px 12px;background:linear-gradient(160deg,#0e4a52,#13707b);color:#fff;border:0}
.pNext .pnK{font-size:calc(15px*var(--scale));opacity:.92;font-weight:700}
.pNext .pnT{font-size:calc(22px*var(--scale));font-weight:800;color:#f1d79f}
.pNext .pnC{font-size:calc(40px*var(--scale));font-weight:800;letter-spacing:.03em;font-variant-numeric:tabular-nums;direction:ltr;unicode-bidi:isolate;line-height:1.1}
.pNext .pnL{font-size:calc(13px*var(--scale));opacity:.85}
.easyNext small{font-size:26px;font-weight:800}
/* prayer page: compact tiles + folded settings */
.pTiles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.pTiles .tile{padding:8px 2px;font-size:11.5px;gap:4px;border-radius:14px;grid-column:auto!important;line-height:1.25;word-break:break-word}
.pTiles .tile .ic svg{width:22px;height:22px}
@media(max-width:360px){.pTiles{grid-template-columns:repeat(3,minmax(0,1fr))}}
details.pMore{padding:0;overflow:hidden}
details.pMore>summary{list-style:none;cursor:pointer;padding:14px 16px;font-weight:800;display:flex;justify-content:space-between;align-items:center}
details.pMore>summary::-webkit-details-marker{display:none}
details.pMore>summary::after{content:"▾";font-size:18px;transition:transform .2s}
details.pMore[open]>summary::after{transform:rotate(180deg)}
details.pMore>.pmIn{display:grid;gap:10px;padding:0 10px 12px}
details.pMore>.pmIn>.card{box-shadow:none}
.cityHead{font-size:12px;font-weight:700;color:var(--muted);padding:4px 2px}
/* kids replay */
.kidRep{display:block;margin:12px auto 0;font-size:20px;font-weight:800;padding:12px 22px;border-radius:999px;border:0;background:#e08a2e;color:#fff;box-shadow:0 4px 0 rgba(0,0,0,.15);min-height:52px}
/* prayer-learning animation from the picture */
.lpBox{position:relative;width:100%;max-width:420px;margin:0 auto;aspect-ratio:250/290;border-radius:20px;overflow:hidden;background:#fbf1d5;border:1px solid var(--line)}
.lpBox img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:opacity .6s ease,transform .6s ease}
.lpBox img.out{opacity:0;transform:scale(.97) translateY(6px)}
.lpBox .lpRak{position:absolute;top:10px;inset-inline-start:10px;background:rgba(14,74,82,.9);color:#fff;font-weight:800;font-size:13px;padding:4px 12px;border-radius:999px}
.lpBox .lpNo{position:absolute;top:10px;inset-inline-end:10px;background:rgba(255,255,255,.92);color:#0e4a52;font-weight:800;font-size:13px;padding:4px 10px;border-radius:999px}
.lpBox .lpSal{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);background:#e0a83a;color:#fff;font-weight:800;padding:4px 14px;border-radius:999px;font-size:15px;white-space:nowrap}
.lpBar{height:6px;border-radius:6px;background:var(--line);overflow:hidden;max-width:420px;margin:8px auto 0}
.lpBar i{display:block;height:100%;background:linear-gradient(90deg,#13707b,#e0a83a);transition:width .4s}
.lpDots{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}
.lpDots button{width:12px;height:12px;border-radius:50%;border:0;padding:0;background:var(--line)}
.lpDots button[aria-current="true"]{background:#e0a83a;transform:scale(1.25)}
.lpCtl{display:grid;grid-template-columns:1fr 1.3fr 1fr;gap:8px}
.lpCtl .btn{min-height:50px;font-size:16px}
.istC{border-inline-start:5px solid #e0a83a}
.istC .hd{font-size:calc(21px*var(--scale))}
.eraL .li .tx b{font-size:19px}
.eraL .eraAr{font-family:"Amiri",serif;font-size:16px;color:var(--muted);margin-inline-start:8px}
`;document.head.appendChild(css);

/* ---------- 1. very big countdown (home, prayer page, easy home) ---------- */
function cdParts(nx){const s=countdown(nx);const p=S("inT");return s.indexOf(p)===0?[p,s.slice(p.length).trim()]:["",s]}
function cdHTML(nx){const [a,b]=cdParts(nx);return `${a?`<small>${esc(a)}</small>`:""}<b>${esc(b)}</b>`}
const _home=VIEWS.home;
VIEWS.home=function(){const r=_home.apply(this,arguments);try{const e=$("#cd");if(e){e.classList.add("cdBig");const n=nextPrayer(prayerToday());e.innerHTML=n?cdHTML(n):"";
  clearInterval(window._cd);window._cd=setInterval(()=>{const e2=$("#cd");if(!e2){clearInterval(window._cd);return}const n2=nextPrayer(prayerToday());const b=e2.querySelector("b");if(n2&&b){const [,t]=cdParts(n2);b.textContent=t}else e2.innerHTML=n2?cdHTML(n2):""},1000)}}catch(_){}return r};

/* ---------- 2. prayer page: big countdown, tiles under the times, settings folded, city by search ---------- */
const _pr=VIEWS.prayer;
VIEWS.prayer=function(){const r=_pr.apply(this,arguments);try{
  const box=$("#app main .stack");if(!box)return r;
  const kids=[...box.children];const top=kids[0];const pt=$(".ptimes",box);
  const nx=nextPrayer(prayerToday());
  if(top&&nx){top.insertAdjacentHTML("afterend",`<div class="card pNext" id="pNext"><span class="pnK">${S("nextPrayer")}</span><span class="pnT">${S(nx.k)} · ${fmtT(nx.t)}</span><span class="pnC" id="cdP">${esc(cdParts(nx)[1])}</span><span class="pnL">${esc(cdParts(nx)[0])}</span></div>`);
   clearInterval(window._cdP);window._cdP=setInterval(()=>{const e=$("#cdP");if(!e){clearInterval(window._cdP);return}const n2=nextPrayer(prayerToday());if(n2)e.textContent=cdParts(n2)[1]},1000)}
  /* tiles right under the times */
  const tiles=[...box.children].find(x=>x.classList&&x.classList.contains("grid2")&&x.querySelector('[data-go]'));
  const note=pt&&pt.nextElementSibling&&pt.nextElementSibling.classList.contains("note")?pt.nextElementSibling:pt;
  if(tiles&&note){tiles.classList.remove("grid2");tiles.classList.add("pTiles");tiles.querySelectorAll(".tile").forEach(t=>{t.style.gridColumn=""});note.after(tiles)}
  /* everything that is a setting goes into one closed card */
  const city=$("#cityPanel",box);
  const keep=new Set([top,$("#pNext",box),pt,note,tiles,city].filter(Boolean));
  const sil=[...box.children].find(x=>x.querySelector&&x.querySelector("#silentBtn"));if(sil)keep.add(sil);
  const fold=[...box.children].filter(x=>!keep.has(x));
  if(fold.length){const d=document.createElement("details");d.className="card pMore";d.innerHTML=`<summary>${S("moreSet")}</summary><div class="pmIn"></div>`;const inn=d.querySelector(".pmIn");
   if(window.__ios&&window.NoorAdhan)inn.insertAdjacentHTML("beforeend",`<p class="small muted" style="margin:0 4px">🔔 ${S("adhanIos")}</p>`);
   fold.forEach(x=>{if(x.hidden)return;inn.appendChild(x)});(tiles||note).after(d);if(route.pm)d.open=true;d.addEventListener("toggle",()=>{route.pm=d.open})}
  /* the city choice opens under the top card, as a search */
  if(city&&top){city.hidden=!route.cp;top.after(city);const cs=$("#citySearch",city);if(cs)cs.placeholder=S("cityHint")}
 }catch(e){console.log("v220 prayer",e)}return r};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#cityBtn");if(!b)return;const cp=$("#cityPanel");if(!cp)return;e.stopImmediatePropagation();e.preventDefault();route.cp=!route.cp;cp.hidden=!route.cp;if(route.cp){const cs=$("#citySearch");if(cs)setTimeout(()=>cs.focus(),60)}},true);
/* city list: recent cities first; the long list only while typing */
const _cl=cityListHtml;
function cityRow(c){return `<button class="li" data-city="${esc(c[1])}" style="min-height:46px"><span class="tx"><b>${esc(L([c[0],c[1],c[2]]))}</b><span>${c[7]>=0?"✓ "+S("tableCity"):esc(c[6]||"")}</span></span></button>`}
cityListHtml=function(q){if(q&&String(q).trim())return _cl.apply(this,arguments);
  try{const rc=(st.rcC||[]).filter(k=>k!==st.cityKey);const seen=new Set();const out=[];
   rc.forEach(k=>{const c=ALLC.find(x=>x[1]===k);if(c&&!seen.has(k)){seen.add(k);out.push(c)}});
   let h="";if(out.length)h+=`<div class="cityHead">${S("cityRecent")}</div>`+out.map(cityRow).join("");
   const top=ALLC.filter(c=>c[7]>=0&&!seen.has(c[1])&&c[1]!==st.cityKey).slice(0,out.length?4:8);
   if(top.length)h+=(out.length?`<div class="cityHead">—</div>`:"")+top.map(cityRow).join("");return h}catch(_){return _cl.apply(this,arguments)}};
document.addEventListener("click",e=>{const cb=e.target.closest&&e.target.closest("[data-city]");if(!cb)return;try{const k=cb.dataset.city;const prev=st.cityKey;st.rcC=[k,prev,...(st.rcC||[])].filter((x,i,a)=>x&&a.indexOf(x)===i).slice(0,6)}catch(_){}},true);
const _wel=VIEWS.welcome;if(_wel)VIEWS.welcome=function(){const r=_wel.apply(this,arguments);try{const cs=$("#citySearch");if(cs)cs.placeholder=S("cityHint")}catch(_){}return r};

/* ---------- 3. children's letters: sound never gets stuck on repeat / previous; clear replay button ---------- */
let ktok=0;window._kLast=null;
const _ks=kidSay;
kidSay=function(t,lg){window._kLast=[t,lg];const my=++ktok;
  if(window.NoorTTS&&!window.__ios){/* Android: speak() itself replaces what is playing — no separate stop (that raced with the new speech) */
   try{stopHuman()}catch(_){}setTimeout(()=>{if(my!==ktok)return;const r=speak(t,lg);if(r===false&&lg==="ku")toast(S("kNoKu"))},60);return}
  try{stopTTS()}catch(_){}
  setTimeout(()=>{if(my!==ktok)return;const r=speak(t,lg);if(r===false&&lg==="ku")toast(S("kNoKu"));
   setTimeout(()=>{if(my!==ktok)return;try{if(!window.NoorTTS&&window.speechSynthesis&&!speechSynthesis.speaking&&!speechSynthesis.pending)speak(t,lg)}catch(_){}},800)},220)};
function addReplay(){const k=$("#app .kidBig");if(!k||$("#kidRep"))return;k.insertAdjacentHTML("afterend",`<button class="kidRep" id="kidRep">${S("kRep")}</button>`)}
["kidAr","kidKu","kidNum"].forEach(n=>{const f=VIEWS[n];if(!f)return;VIEWS[n]=function(){const r=f.apply(this,arguments);try{if(route.i!=null)addReplay()}catch(_){}return r}});
document.addEventListener("click",e=>{if(!(e.target.closest&&e.target.closest("#kidRep")))return;const l=window._kLast;if(l)kidSay(l[0],l[1])});

/* ---------- 4. prayer lesson: the user's picture, one pose at a time, moving, auto-play ---------- */
/* frame: [picture 1..14, step of PRAY_STEPS, rak'ah] */
const FR=[[4,0,1],[1,1,1],[2,2,1],[3,3,1],[4,4,1],[5,5,1],[6,6,1],[7,5,1],[8,2,2],[9,3,2],[10,4,2],[11,5,2],[12,6,2],[13,5,2],[14,7,2],[14,8,2],[14,9,2],[14,10,2]];
const ALT="اللّٰهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلّٰهِ كَثِيرًا، وَسُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيلًا";
window.PRAY_ALT=ALT;
let lpT=null;
function lpFrame(){let f=route.f;if(f==null&&route.i!=null){f=Math.max(0,FR.findIndex(x=>x[1]===route.i));route.f=f}delete route.i;return Math.min(FR.length-1,Math.max(0,f||0))}
function lpHold(s){const t=(s&&s.ar)||"";return Math.min(16000,3200+t.length*70)}
VIEWS.learn=function(){clearTimeout(lpT);const f=lpFrame(),fr=FR[f],s=PRAY_STEPS[fr[1]]||{};const P=window.POSE_IMG||[];const prev=window._lpImg;
  let hand=false;try{hand=HAND.has(fr[1])}catch(_){}
  const sal=fr[1]===9?"→ السَّلَامُ عَلَيْكُمْ":fr[1]===10?"السَّلَامُ عَلَيْكُمْ ←":"";
  page(S("learnPrayer"),`<div class="stack">
  <div class="lpBox" id="lpBox">${prev&&prev!==fr[0]?`<img src="${P[prev-1]}" alt="" id="lpOld">`:""}<img src="${P[fr[0]-1]}" alt="${esc(L(s.t))}" id="lpImg" class="${prev&&prev!==fr[0]?"out":""}"><span class="lpRak">${S(fr[2]===1?"rak1":"rak2")}</span><span class="lpNo">${N(f+1)}/${N(FR.length)}</span>${sal?`<span class="lpSal" dir="rtl">${sal}</span>`:""}</div>
  <div class="lpBar"><i style="width:${((f+1)/FR.length*100).toFixed(1)}%"></i></div>
  <div class="lpCtl"><button class="btn ghost" data-lf="${Math.max(0,f-1)}">${S("prev")}</button><button class="btn gold" id="lpAuto">${route.auto?"⏸ "+S("pause"):"▶ "+S("auto")}</button><button class="btn" data-lf="${Math.min(FR.length-1,f+1)}">${S("next")}</button></div>
  <div class="row" style="justify-content:center;gap:8px"><button class="chip" id="lpLoop" aria-pressed="${!!st.lpLoop}">${S("lpLoop")}</button><button class="chip" data-go='{"n":"prayText"}'>📝 ${S("prTxtT")}</button></div>
  <div class="card stack"><div class="small muted">${S("steps")} ${N(fr[1]+1)}/${N(PRAY_STEPS.length)}</div><div class="h3" style="margin:0">${esc(L(s.t))}</div>${hand?`<p class="prHandL" style="margin:0">✋ ${S("prHandHere")}</p>`:""}
   ${s.ar?`<div class="row" style="justify-content:flex-end"><button class="ib" data-say="${esc(s.ar)}" aria-label="${S("listen")}">${ic("speak")}</button></div><p class="hd" style="margin:0">${s.ar}</p>`:""}
   <p class="body" style="margin:4px 0">${esc(L(s.d))}</p><p class="src" style="margin:0">${esc(srcL(s.src))}</p></div>
  ${fr[1]===2?altCard():""}
  <div class="lpDots">${FR.map((x,k)=>`<button data-lf="${k}" aria-current="${k===f}" aria-label="${k+1}"></button>`).join("")}</div>
  <button class="btn ghost" data-go='{"n":"section","sec":"prayers"}'>${S("ptypes")}</button></div>`);
  window._lpImg=fr[0];
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const im=$("#lpImg"),old=$("#lpOld");if(im)im.classList.remove("out");if(old)old.classList.add("out");setTimeout(()=>{const o=$("#lpOld");if(o)o.remove()},700)}));
  if(route.auto){if(s.ar)setTimeout(()=>{if(route.n==="learn"&&route.auto)speak(s.ar,"ar")},350);
   lpT=setTimeout(()=>{if(route.n!=="learn"||!route.auto)return;if(f+1>=FR.length){if(st.lpLoop){route.f=0}else{route.auto=false;render();return}}else route.f=f+1;render()},lpHold(s))}
};
function altCard(){return `<details class="card stack istC"><summary class="h3" style="margin:0;cursor:pointer">🌟 ${S("istT")}</summary><p class="small muted" style="margin:6px 0 0">${S("istSub")}</p><div class="row" style="justify-content:flex-end"><button class="ib" data-say="${ALT}" aria-label="${S("listen")}">${ic("speak")}</button></div><p class="hd" style="margin:0">${ALT}</p><p class="body" style="margin:0;line-height:1.9">${esc(S("istHad"))}</p><p class="src" style="margin:0">صحيح مسلم ٦٠١</p></details>`}
window.altOpenCard=altCard;
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
  const lf=t.closest("[data-lf]");if(lf){e.stopPropagation();clearTimeout(lpT);route.f=+lf.dataset.lf;route.auto=false;try{stopTTS()}catch(_){}render();return}
  if(t.closest("#lpAuto")){e.stopPropagation();clearTimeout(lpT);route.auto=!route.auto;if(route.auto&&(route.f||0)>=FR.length-1)route.f=0;if(!route.auto)try{stopTTS()}catch(_){}render();return}
  if(t.closest("#lpLoop")){e.stopPropagation();st.lpLoop=!st.lpLoop;save();const b=$("#lpLoop");if(b)b.setAttribute("aria-pressed",!!st.lpLoop);return}},true);
/* the written steps get the second opening du'a under step 3 */
const _ptx=VIEWS.prayText;if(_ptx)VIEWS.prayText=function(){const r=_ptx.apply(this,arguments);try{const c=document.querySelectorAll("#app .prSt")[2];if(c&&!$("#app .istC"))c.insertAdjacentHTML("afterend",altCard())}catch(_){}return r};
/* adhkar of the prayer: the full hadith with the Muslim 601 dhikr */
try{LIB.forEach(sec=>sec.items.forEach(it=>{if(it&&typeof it.ar==="string"&&it.ar.indexOf("كَبِيرًا، وَالْحَمْدُ")>=0&&it.ar.indexOf("بُكْرَةً")>=0&&it.ar.length<120){const T=window.T220.istHad;it.d=[T[0],T[1],T[2]];const m={};["bad","id","bn","tr","fa","fr","zh","ha","es","de","hi","pt","so","uz","yo","ta","bs","sq"].forEach((l,i)=>{m[l]=T[i+3]});XT.set(it.d,m);if(!it.src||it.src.indexOf("٦٠١")<0)it.src="صحيح مسلم ٦٠١"}}))}catch(_){}

/* ---------- 5. names: from the Prophet's ﷺ time, in every language ---------- */
const _nm=VIEWS.names;
VIEWS.names=function(){if(route.k!=="e"){const r=_nm.apply(this,arguments);try{const ch=$("#app .chips");if(ch&&!ch.querySelector('[data-nk="e"]'))ch.insertAdjacentHTML("beforeend",`<button class="chip" data-nk="e" aria-pressed="false">📜 ${S("eraT")}</button>`)}catch(_){}return r}
  const E=window.ERA_NAMES;const li=Math.max(0,E.lg.indexOf(st.lang));const col=li+1;
  const nm=row=>{let v=row[col];if(v==="=")v=row[1];return v};
  const list=(arr)=>arr.map(r=>{const n=nm(r),ar=r[3];return `<div class="li"><span class="tx"><b>${esc(n)}${(st.lang!=="ar"&&n!==ar)?`<span class="eraAr">${esc(ar)}</span>`:""}</b><span>${esc(S("r_"+r[0]))}</span></span><button class="ib" data-say="${esc(ar)}" aria-label="${S("listen")}">${ic("speak")}</button></div>`}).join("");
  page(S("names"),`<div class="stack"><div class="chips"><button class="chip" data-nk="b" aria-pressed="false">👦 ${S("boys")}</button><button class="chip" data-nk="g" aria-pressed="false">👧 ${S("girls")}</button><button class="chip" data-nk="e" aria-pressed="true">📜 ${S("eraT")}</button></div>
  <p class="small muted" style="margin:0">${S("eraNote")}</p>
  <div class="h3">👦 ${S("boys")}</div><div class="list eraL">${list(E.b)}</div>
  <div class="h3">👧 ${S("girls")}</div><div class="list eraL">${list(E.g)}</div>
  <p class="src">صحيح مسلم ٢١٣٢ · الأحزاب ٣٧ · التحريم ١١–١٢</p></div>`)};

/* ---------- 6. the name of Allah ---------- */
try{LIB.forEach(sec=>sec.items.forEach(it=>{if(it&&Array.isArray(it.t)&&it.t[1]==="Allah"&&it.t[0]==="الله"){it.t[0]="ﷲ ﷻ";it.t[2]="ﷲ ﷻ";it.t[1]="Allah ﷻ";if(it.ar)it.ar="اللّٰه"}}))}catch(_){}
/* the phone voice reads the plain spelling */
try{const _tts=speakTTS;speakTTS=function(t,l){return _tts(String(t).replace(/ّٰ/g,"َّ").replace(/[ﷲ]/g,"الله").replace(/ﷻ/g,"جل جلاله"),l)}}catch(_){}

/* ---------- 7. adhan of Sheikh Nasser Al-Qatami (bundled on iPhone; Android gets it with its sound file) ---------- */
try{if(window.__ios||window.NoorAdhan){const i=ADHANS.findIndex(x=>x[0]==="beep");ADHANS.splice(i<0?ADHANS.length:i,0,["qatami",["ناصر القطامي","Sheikh Nasser Al-Qatami","الشيخ ناصر القطامي"]])}}catch(_){}

/* ---------- 8. iPhone app extras ---------- */
if(window.__ios){
 /* opening the adhan notification plays the whole adhan */
 window.__iosOpen=function(routeJson,snd){try{if(routeJson){const r=JSON.parse(routeJson);if(r&&r.n&&VIEWS[r.n])go(r)}}catch(_){}
  try{if(snd&&ADHANS.some(x=>x[0]===snd)&&!["beep","vib"].includes(snd)){window.NoorAdhan.test(snd);toast("🕌 "+S("adhan")+" — ⏹ "+S("stop"))}}catch(_){}};
 /* the strip under the bottom bar takes the bar's colour (light / dark theme) */
 let _nc="";const navCol=()=>{try{const n=document.querySelector(".nav");const c=n?getComputedStyle(n).backgroundColor:getComputedStyle(document.body).backgroundColor;if(c&&c!==_nc){_nc=c;window.webkit.messageHandlers.noor.postMessage({a:"bottom",c})}}catch(_){}};
 const _rn=render;render=function(){const r=_rn.apply(this,arguments);setTimeout(navCol,30);return r};setTimeout(navCol,600);
 /* offline audio download is an Android feature: hide its buttons here */
 const c2=document.createElement("style");c2.textContent=`html.ios [data-dls],html.ios [data-dlj],html.ios [data-dldel],html.ios #shApk,html.ios #batBtn{display:none!important}`;document.head.appendChild(c2);
}
})();
