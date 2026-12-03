/* ===================== v2.18.0 ===================== */

/* ---- 1. a page that re-draws itself keeps its scroll place (no jump to the top when a switch is tapped) ---- */
(function(){let lastKey="";const _r=render;
 render=function(){const key=JSON.stringify(Object.assign({},route,{_y:0,count:0}));const same=key===lastKey;const y=window.scrollY;
  const out=_r.apply(this,arguments);lastKey=JSON.stringify(Object.assign({},route,{_y:0,count:0}));
  if(same&&y>0){window.scrollTo(0,y);requestAnimationFrame(()=>window.scrollTo(0,y))}if(!same){const m=document.querySelector("#app main");if(m)m.classList.add("pgIn")}return out};
})();

/* ---- 2. gold highlight between Fajr and sunrise sits on ☀ sunrise ---- */
/* hiK() lives in the main script (needed at first paint) */

/* ---- 3. time left in words when under an hour ---- */
(function(){const _cd=countdown;countdown=function(nx){try{const tgt=Math.round(nx.t*60)*60,now=Math.round((nx.t-nx.d)*3600),sec=Math.max(0,tgt-now);
 if(sec<3600&&sec>0)return S("minLeft").replace("{n}",N(Math.ceil(sec/60)))}catch(_){}return _cd(nx)}})();

/* ---- 4. Kurdish (solar) calendar date under the weekday on the home date card ---- */
const KU_MON=["خاکەلێوە","گوڵان","جۆزەردان","پووشپەڕ","گەلاوێژ","خەرمانان","ڕەزبەر","خەزەڵوەر","سەرماوەز","بەفرانبار","ڕێبەندان","ڕەشەمە"];
function kuDate(dt){try{const p=new Intl.DateTimeFormat("en-u-ca-persian-nu-latn",{year:"numeric",month:"numeric",day:"numeric",timeZone:"UTC"}).formatToParts(dt);
 const g=t=>+p.find(x=>x.type===t).value.replace(/\D/g,"");return{d:g("day"),m:g("month"),y:g("year")+1321}}catch(_){return null}}
function addKuDate(){if(!KUL())return;const band=document.querySelector("#app .dateBand.db3");if(!band||band.querySelector(".kuD"))return;const wd=band.querySelector(".wd");if(!wd)return;
 const k=kuDate(cityNow());if(!k)return;const box=document.createElement("span");box.className="wdBox";wd.replaceWith(box);box.appendChild(wd);
 const e=document.createElement("span");e.className="kuD";e.innerHTML=`<span class="kuS">☀</span> <b>${N(k.d)}</b> ${KU_MON[k.m-1]} <b>${N(k.y)}</b>`;box.appendChild(e)}

/* ---- 5. live mini Qibla on the home page (sensor only, nothing leaves the phone) ---- */
let qbMini=null;
function qbMiniAdd(){if(route.n!=="home")return;const hdr=document.querySelector(".homeTop .in");if(!hdr||hdr.querySelector(".qbM"))return;
 const c=cityObj(),qb=qiblaBearing(c.lat,c.lon);
 const b=document.createElement("button");b.className="qbM";b.type="button";b.dataset.go='{"n":"qibla"}';b.setAttribute("aria-label",S("qibla"));
 b.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="2"/><g class="qbR"><path d="M24 9 L29 21 H26 V35 H22 V21 H19 Z" fill="currentColor"/><rect x="20.5" y="3" width="7" height="7" rx="1.2" fill="#e0b048" stroke="#7a5a12" stroke-width=".8"/></g></svg>`;
 hdr.appendChild(b);qbMini={qb,el:b};try{startCompass()}catch(_){}paintQb()}
function paintQb(){if(!qbMini||!qbMini.el.isConnected)return;const r=qbMini.el.querySelector(".qbR");if(heading==null){r.style.transform=`rotate(${qbMini.qb}deg)`;qbMini.el.classList.add("nos");return}
 qbMini.el.classList.remove("nos");const a=((qbMini.qb-heading)%360+360)%360;r.style.transform=`rotate(${a}deg)`;const ok=a<6||a>354;
 if(ok&&!qbMini.el.classList.contains("ok")){try{navigator.vibrate&&navigator.vibrate(30)}catch(_){}}qbMini.el.classList.toggle("ok",ok)}
(function(){const _u=typeof updateDial==="function"?updateDial:null;updateDial=function(){try{_u&&_u.apply(this,arguments)}catch(_){}paintQb()}})();
document.addEventListener("visibilitychange",()=>{if(route.n!=="home")return;try{document.hidden?stopCompass():startCompass()}catch(_){}});

/* ---- 6. home header: ⚙ 🔍 ❓ in one column, no extra height ---- */
function hbColumn(){const tr=document.querySelector(".homeTop .topRow");if(!tr||tr.querySelector(".hbCol"))return;const bs=[...tr.querySelectorAll(":scope>.hbtn")];if(!bs.length)return;
 const rank=b=>/settings/.test(b.dataset.go||"")?0:/search/.test(b.dataset.go||"")?1:b.classList.contains("hpB")?2:3;
 const col=document.createElement("div");col.className="hbCol";bs.sort((a,b)=>rank(a)-rank(b)).forEach(b=>col.appendChild(b));tr.appendChild(col)}
/* the ❓ button arrives a moment later: move it into the column too */
setInterval(()=>{const col=document.querySelector(".homeTop .hbCol");if(!col)return;const h=document.querySelector(".homeTop .topRow .hpB");if(h&&col.lastElementChild!==h)col.appendChild(h)},300);

/* ---- 7. library: one column, one design, a picture for each section ---- */
const LIB_EMO={manhaj:"☝️",asma:"✨",tajweed:"🎙️",qurra:"🎧",ruqya:"🛡️",akhira:"⚖️",seerah:"🌴",caliphs:"🏛️",sahaba:"🤝",anbiya:"📜",qisas:"📚",ulama:"🎓",arkan:"⭐",prayers:"🕌",azkar:"📿",dua2:"🤲",sawm:"🌙",zakat:"💰",hajj:"🕋",umrah:"🧳",janaza:"🕊️",mother:"👩‍👧",father:"👨‍👦",nisa:"🌸",adab:"🌿",newm:"🌱",fawaid:"💎",fatawa:"❓",haram:"🚫"};
function libPolish(){document.querySelectorAll("#app .lbCard").forEach(c=>{if(c.dataset.e)return;c.dataset.e="1";try{const g=JSON.parse(c.dataset.go||"{}");const e=LIB_EMO[g.sec];const ic=c.querySelector(".lbIc");if(e&&ic){ic.textContent=e;ic.classList.add("emo")}}catch(_){}})}

/* ---- 8. theme: a sliding sun / moon switch + Auto ---- */
function themeSwitch(){const chs=document.querySelectorAll('#app [data-set*="\\"theme\\""]');if(!chs.length)return;const box=chs[0].parentElement;if(!box||box.dataset.tsw)return;box.dataset.tsw="1";
 const auto=st.theme==="auto",dark=st.theme==="dark"||(auto&&matchMedia("(prefers-color-scheme: dark)").matches);
 box.innerHTML=`<div class="thRow"><button type="button" class="thSw ${dark?"dk":""}" role="switch" aria-checked="${dark}" aria-label="${esc(S("light"))} / ${esc(S("dark"))}" data-set='["theme","${dark?"light":"dark"}"]'><span class="thT"><span class="thSun">☀️</span><span class="thMoon">🌙</span></span><span class="thK"></span></button><span class="thL">${esc(dark?S("dark"):S("light"))}</span><button type="button" class="chip" data-set='["theme","auto"]' aria-pressed="${auto}">${esc(S("auto"))}</button></div>`}
(function(){/* "auto" follows the phone */try{const mq=matchMedia("(prefers-color-scheme: dark)");const ap=()=>{if(st.theme==="auto"){document.documentElement.setAttribute("data-theme",mq.matches?"dark":"light")}};mq.addEventListener&&mq.addEventListener("change",ap);setInterval(ap,4000);ap()}catch(_){}})();

/* ---- 9. emotional design: a small celebration for real achievements ---- */
function celebrate(){try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(_){}if(document.querySelector(".celeb"))return;
 const o=document.createElement("div");o.className="celeb";o.setAttribute("aria-hidden","true");let h="";const E=["✨","🌟","⭐","💫","🌿"];
 for(let i=0;i<18;i++){const x=Math.random()*100,d=Math.random()*.5,s=14+Math.random()*16;h+=`<i style="left:${x}%;animation-delay:${d}s;font-size:${s}px">${E[i%E.length]}</i>`}
 o.innerHTML=h;document.body.appendChild(o);setTimeout(()=>o.remove(),2300)}
(function(){const _t=toast;const RE=/🌟|🎉|🏆|ماشاءالله|ما شاء الله|MashaAllah|Masha'Allah|Mashallah|MâşâAllah|Maşallah/;toast=function(m){const r=_t.apply(this,arguments);try{if(RE.test(String(m)))celebrate()}catch(_){}return r}})();

/* ---- 10. prayer in writing: the 4 places where the hands are raised, as pills on top ---- */
function prHandPills(){const p=document.querySelector("#app .prTxt");if(!p||p.querySelector(".prHP"))return;const st0=[...p.querySelectorAll(".prSt")];if(!st0.length)return;
 const ttl=i=>{const b=st0[i]&&st0[i].querySelector("b");return b?b.textContent:""};
 const items=[[1,ttl(1)],[3,ttl(3)],[4,ttl(4)],[7,S("hr3")]];
 const d=document.createElement("div");d.className="card prHP";d.innerHTML=`<b>${esc(S("prHand4"))}</b><div class="prHPr">${items.map(([i,t])=>`<button type="button" class="chip" data-prj="${i}">✋ ${esc(t)}</button>`).join("")}</div>`;
 const first=p.querySelector(".prSt");first.parentElement.insertBefore(d,first)}
document.addEventListener("click",e=>{const j=e.target.closest("[data-prj]");if(!j)return;const s=document.querySelectorAll("#app .prSt")[+j.dataset.prj];if(s){s.scrollIntoView({behavior:"smooth",block:"center"});s.classList.add("prFlash");setTimeout(()=>s.classList.remove("prFlash"),1600)}});

/* ---- 11. children's letters: speech never gets stuck when repeating or going to the next letter ---- */
(function(){let tok=0;const _k=kidSay;kidSay=function(t,lg){const my=++tok;try{stopTTS()}catch(_){}try{speechSynthesis.cancel()}catch(_){}
 setTimeout(()=>{if(my!==tok)return;_k(t,lg);
  /* the phone's voice sometimes drops the first sentence right after a stop: try once more */
  setTimeout(()=>{if(my!==tok)return;try{if(!window.NoorTTS&&window.speechSynthesis&&!speechSynthesis.speaking&&!speechSynthesis.pending)_k(t,lg)}catch(_){}},700)},180)};
 /* the automatic say on a new letter waits for the page and does not overlap */
})();

/* ---- 12. nearby places open with one tap (Google Maps searches near you; the app sends no location) ---- */
(function(){const Q={fuel:"gas station",repair:"car repair",food:"restaurant",mosque:"mosque"};const _n=window.nearSearch;
 window.nearSearch=nearSearch=function(kind){const q=(kind==="food"&&st.halalOnly)?"halal restaurant":Q[kind];if(!q)return _n&&_n.apply(this,arguments);
  const a=document.createElement("a");a.href="https://www.google.com/maps/search/"+encodeURIComponent(q+" near me");a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()}})();

/* ---- 13. reminder strip: no daily cap; first 20 s after opening, then every 5 min (often: 3 min) — see source patch ---- */

/* ---- 14. city list keeps full-size rows ---- */
function cityListFix(){document.querySelectorAll("#app .list.liC").forEach(l=>{const cs=getComputedStyle(l);if(/(auto|scroll)/.test(cs.overflowY)||l.closest("#cityList,.cityList,[style*='overflow']"))l.classList.remove("liC","nmG")})}

/* ---- 15. ⬆ back to the top on long pages ---- */
(function(){const b=document.createElement("button");b.className="toTop";b.type="button";b.hidden=true;b.textContent="⬆";document.addEventListener("DOMContentLoaded",()=>document.body.appendChild(b));try{document.body&&document.body.appendChild(b)}catch(_){}
 const NOP=new Set(["mushaf","tasbih","qibla","kidPlay","kidGame","tawaf"]);
 const upd=()=>{b.setAttribute("aria-label",S("toTop"));b.hidden=!(window.scrollY>1400&&!NOP.has(route.n))};window.addEventListener("scroll",upd,{passive:true});
 b.addEventListener("click",()=>{try{window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}catch(_){window.scrollTo(0,0)}});
 window.addEventListener("hashchange",()=>setTimeout(upd,50))})();

/* ---- 16. screen stays on while reading the Quran or a lesson ---- */
(function(){let wl=null;const ON=new Set(["mushaf","surah","entry","tafsir","hifz","lesson","prayText","fstories","pstories","madinah","wbw"]);
 async function sync(){try{if(ON.has(route.n)&&!document.hidden){if(!wl&&navigator.wakeLock){wl=await navigator.wakeLock.request("screen");wl.addEventListener("release",()=>{wl=null})}}else if(wl){await wl.release();wl=null}}catch(_){wl=null}}
 setInterval(sync,3000);document.addEventListener("visibilitychange",sync)})();

/* ---- 17. dhikr scenes: every tap grows the picture ---- */
const DZ_SC=[
 [/استغفر|أستغفر/,"ist","﴿فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا ۝ يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا ۝ وَيُمْدِدْكُم بِأَمْوَالٍ وَبَنِينَ وَيَجْعَل لَّكُمْ جَنَّاتٍ وَيَجْعَل لَّكُمْ أَنْهَارًا﴾","نوح ٧١:١٠-١٢"],
 [/سبحان الله وبحمده|سُبْحَانَ اللَّهِ وَبِحَمْدِهِ/,"sea","«مَنْ قَالَ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، فِي يَوْمٍ مِائَةَ مَرَّةٍ، حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ»","البخاري ٦٤٠٥ · مسلم ٢٦٩١"],
 [/^الحمد لله$|^الْحَمْدُ لِلَّهِ$/,"hamd","«وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ»","مسلم ٢٢٣"],
 [/لا حول|لَا حَوْلَ/,"haw","«لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ كَنْزٌ مِنْ كُنُوزِ الْجَنَّةِ»","البخاري ٤٢٠٥ · مسلم ٢٧٠٤"],
 [/صل على محمد|صَلِّ عَلَى مُحَمَّدٍ/,"sal","«مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا»","مسلم ٤٠٨"],
 [/./,"star","﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾","الرعد ١٣:٢٨"]];
const nAr2=s=>String(s||"").replace(/[ً-ٰٟۖ-ۭ]/g,"").replace(/[إأآٱ]/g,"ا").replace(/\s+/g," ").trim();
function dzPick(txt){const n=nAr2(txt);for(const s of DZ_SC){if(s[0].test(n)||s[0].test(txt))return s}return DZ_SC[DZ_SC.length-1]}
const rnd=k=>{const x=Math.sin(k*999.7)*43758.5453;return x-Math.floor(x)};
function dzSvg(kind,f){/* f = progress 0..1 */const S2=(a,b)=>Math.max(0,Math.min(1,(f-a)/(b-a)));let g="";
 if(kind==="ist"){const sky=`hsl(${35-15*S2(.1,.4)+170*S2(.6,1)},${40+20*S2(.6,1)}%,${80-10*S2(.1,.4)+8*S2(.6,1)}%)`;
  g+=`<rect width="320" height="200" fill="${sky}"/>`;
  const cl=S2(.03,.25),rain=S2(.1,.3)*(1-S2(.7,.9));
  for(let i=0;i<5;i++)g+=`<g opacity="${cl}" fill="${S2(.6,.9)>0?"#fff":"#b7bcc6"}"><ellipse cx="${30+i*65}" cy="${30+rnd(i)*14}" rx="30" ry="12"/><ellipse cx="${45+i*65}" cy="${22+rnd(i)*14}" rx="20" ry="11"/></g>`;
  for(let i=0;i<40*rain;i++)g+=`<line x1="${rnd(i+3)*320}" y1="${45+rnd(i+7)*60}" x2="${rnd(i+3)*320-3}" y2="${55+rnd(i+7)*60}" stroke="#7fa7d8" stroke-width="1.4" opacity=".8"/>`;
  g+=`<rect y="120" width="320" height="80" fill="hsl(${35+75*S2(.35,.7)},${35+15*S2(.35,.7)}%,${62-14*S2(.35,.7)}%)"/>`;
  const pond=S2(.08,.3);g+=`<ellipse cx="160" cy="140" rx="${10+40*pond}" ry="${3+10*pond}" fill="#4f93cf" stroke="#d7d0c0" stroke-width="2"/>`;
  const riv=S2(.25,.45);if(riv>0)g+=`<path d="M160 150 Q150 170 175 185 T165 ${150+50*riv}" stroke="#5a9fd8" stroke-width="${5*riv+1}" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<8;i++){const x=15+i*42,t=S2(.45+i*.03,.75+i*.02),lf=S2(.55+i*.02,.8);g+=`<g transform="translate(${x} 122)"><line y2="-${18+8*t}" stroke="#7a5532" stroke-width="2"/>${lf>0?`<circle cy="-${22+8*t}" r="${4+9*lf}" fill="#4f9a45"/>`:""}</g>`}
  const fl=S2(.75,1);for(let i=0;i<30*fl;i++)g+=`<circle cx="${rnd(i+11)*320}" cy="${130+rnd(i+13)*66}" r="2.2" fill="${["#f3d35b","#f28ab2","#fff","#c79af5"][i%4]}"/>`;
  const bf=S2(.85,1);for(let i=0;i<5*bf;i++)g+=`<text x="${40+rnd(i+21)*240}" y="${80+rnd(i+23)*50}" font-size="11">🦋</text>`}
 else if(kind==="sea"){g+=`<rect width="320" height="200" fill="hsl(200,${50+20*f}%,${70+12*f}%)"/><circle cx="260" cy="${60-30*f}" r="18" fill="#ffd66b" opacity="${.4+.6*f}"/>`;
  g+=`<rect y="110" width="320" height="90" fill="hsl(200,60%,${40+15*f}%)"/>`;
  for(let w=0;w<4;w++)g+=`<path d="M0 ${118+w*20} Q40 ${110+w*20} 80 ${118+w*20} T160 ${118+w*20} T240 ${118+w*20} T320 ${118+w*20}" stroke="#fff" stroke-opacity=".35" fill="none" stroke-width="2"/>`;
  const n=Math.round(60*(1-f));for(let i=0;i<n;i++)g+=`<circle cx="${rnd(i+5)*320}" cy="${112+rnd(i+9)*84}" r="${2+rnd(i)*4}" fill="#fff" opacity=".85"/>`}
 else if(kind==="hamd"){g+=`<rect width="320" height="200" fill="#f3ead6"/><rect x="157" y="40" width="6" height="130" fill="#8a6a2a"/><rect x="110" y="170" width="100" height="10" rx="3" fill="#8a6a2a"/>`;
  const tilt=-14*f;g+=`<g transform="rotate(${tilt} 160 50)"><rect x="60" y="47" width="200" height="6" rx="3" fill="#b38b3a"/>
  <line x1="75" y1="50" x2="60" y2="110" stroke="#8a6a2a"/><line x1="75" y1="50" x2="90" y2="110" stroke="#8a6a2a"/><path d="M50 110 h50 a25 12 0 0 1 -50 0z" fill="#d9b25f"/>
  <line x1="245" y1="50" x2="230" y2="110" stroke="#8a6a2a"/><line x1="245" y1="50" x2="260" y2="110" stroke="#8a6a2a"/><path d="M220 110 h50 a25 12 0 0 1 -50 0z" fill="#d9b25f"/>`;
  for(let i=0;i<Math.round(14*f);i++)g+=`<circle cx="${62+(i%5)*9}" cy="${106-Math.floor(i/5)*7}" r="4" fill="#f5d36b" stroke="#a6801e" stroke-width=".6"/>`;g+=`</g>`}
 else if(kind==="haw"){g+=`<rect width="320" height="200" fill="#1d2b3a"/>`;for(let i=0;i<25;i++)g+=`<circle cx="${rnd(i)*320}" cy="${rnd(i+1)*90}" r="1" fill="#fff" opacity="${.3+.7*f}"/>`;
  g+=`<rect x="100" y="110" width="120" height="70" rx="6" fill="#7a4b20" stroke="#e0b048" stroke-width="3"/><path d="M100 110 q60 ${-45-10*f} 120 0" fill="#8f5a28" stroke="#e0b048" stroke-width="3"/>`;
  const n=Math.round(30*f);for(let i=0;i<n;i++)g+=`<polygon points="0,-5 4,0 0,5 -4,0" transform="translate(${112+rnd(i+30)*96} ${108-rnd(i+40)*30*f})" fill="${["#6fd3ff","#ff6f91","#7dff9a","#ffd66b","#c79af5"][i%5]}"/>`;
  g+=`<circle cx="160" cy="105" r="${20+50*f}" fill="#ffd66b" opacity="${.15*f}"/>`}
 else if(kind==="sal"){g+=`<rect width="320" height="200" fill="hsl(230,40%,${16+10*f}%)"/>`;const n=10;for(let i=0;i<n;i++){const on=f*n>i,x=20+i*31,y=50+(i%2)*30;
  g+=`<line x1="${x}" y1="0" x2="${x}" y2="${y-14}" stroke="#a88a4a"/><g transform="translate(${x} ${y})">${on?`<circle r="18" fill="#ffd66b" opacity=".25"/>`:""}<rect x="-8" y="-12" width="16" height="24" rx="5" fill="${on?"#ffcc4d":"#55597a"}" stroke="#a88a4a"/></g>`}
  g+=`<path d="M0 200 V170 Q80 150 160 165 T320 160 V200z" fill="#1a2238"/>`}
 else{g+=`<rect width="320" height="200" fill="hsl(232,45%,${12+6*f}%)"/>`;const n=Math.round(70*f)+5;for(let i=0;i<n;i++)g+=`<circle cx="${rnd(i+2)*320}" cy="${rnd(i+6)*150}" r="${.8+rnd(i)*1.6}" fill="#fff" opacity="${.5+rnd(i+1)*.5}"/>`;
  g+=`<circle cx="250" cy="40" r="16" fill="#f4e7b5"/><circle cx="257" cy="35" r="14" fill="hsl(232,45%,${12+6*f}%)"/><path d="M0 200 V160 L60 120 L110 155 L170 105 L240 150 L320 125 V200z" fill="#141a30"/>`}
 return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`}
function dzMount(){const dev=document.querySelector("#app .tDev");if(!dev||document.querySelector("#app .dzScene"))return;
 let txt="";if(route.n==="entry"){try{txt=secById(route.sec).items[route.i].ar||""}catch(_){}}else{const h=document.querySelector("#app p.hd");txt=h?h.textContent:""}
 const sc=dzPick(txt);const box=document.createElement("div");box.className="dzScene";box.dataset.k=sc[1];box.innerHTML=`<div class="dzPic"></div><p class="dzCap">${esc(S("sc_"+sc[1]))}</p>`;
 dev.parentElement.insertBefore(box,dev);dzPaint()}
function dzTarget(){if(route.n==="entry"){try{return secById(route.sec).items[route.i].n||33}catch(_){return 33}}return route.tt||33}
function dzPaint(){const box=document.querySelector("#app .dzScene");if(!box)return;const k=box.dataset.k,f=Math.min(1,(route.count||0)/dzTarget());
 box.querySelector(".dzPic").innerHTML=dzSvg(k,f);
 if(f>=1&&!box.querySelector(".dzEv")){const sc=DZ_SC.find(x=>x[1]===k);box.insertAdjacentHTML("beforeend",`<div class="dzEv"><p class="ar" dir="rtl">${sc[2]}</p><p class="src">${esc(sc[3])}</p></div>`);celebrate()}
 if(f<1){const e=box.querySelector(".dzEv");if(e)e.remove()}}
document.addEventListener("click",e=>{if(e.target.closest("#tasbih,#resetC,[data-tw],[data-tt]"))setTimeout(()=>{dzMount();dzPaint()},30)});

/* ---- 18. icons that were hard to see get a word next to them (night card) ---- */

/* ---- symbol-only buttons (✓ ✕ ▶ ⏹ ← → + −) get a bigger, bolder glyph everywhere ---- */
function symBtns(){document.querySelectorAll("#app button:not(.symB),#app .btn:not(.symB)").forEach(b=>{if(b.querySelector("svg,img"))return;const t=(b.textContent||"").trim();if(t&&t.length<=3&&!/[\p{L}\p{N}]/u.test(t))b.classList.add("symB")})}
/* ---- the post-render hook for everything above ---- */
function v218Post(){try{hbColumn()}catch(e){}try{addKuDate()}catch(e){}try{qbMiniAdd()}catch(e){}try{libPolish()}catch(e){}try{themeSwitch()}catch(e){}try{cityListFix()}catch(e){}try{symBtns()}catch(e){}try{dzMount()}catch(e){}}
(function(){const _r2=render;render=function(){const o=_r2.apply(this,arguments);try{v218Post()}catch(_){}setTimeout(()=>{try{v218Post()}catch(_){}},60);setTimeout(()=>{try{v218Post()}catch(_){}},400);return o}})();
try{new MutationObserver(()=>{clearTimeout(window._v218m);window._v218m=setTimeout(()=>{try{v218Post()}catch(_){}},80)}).observe(document.getElementById("app")||document.body,{childList:true,subtree:true})}catch(_){}

/* ---- styles ---- */
(function(){const c=document.createElement("style");c.textContent=`
/* home header column */
.homeTop .topRow{position:relative}
.hbCol{position:absolute;inset-inline-end:0;top:0;display:flex;flex-direction:column;gap:6px;z-index:3}
.hbCol .hbtn{width:40px!important;height:38px!important;margin:0!important;flex:0 0 auto}
html[dir=rtl] .hbCol{inset-inline-end:auto;left:0}html[dir=ltr] .hbCol{inset-inline-end:auto;right:0}
.homeTop .topRow .ttl{padding-inline-end:52px}
/* Kurdish date */
.wdBox{justify-self:center;display:flex;flex-direction:column;align-items:center;gap:3px}
.kuD{font-size:calc(14px*var(--scale));font-weight:600;color:var(--muted);white-space:nowrap}.kuD b{font-weight:800}.kuS{color:var(--goldT)}
/* mini qibla */
.homeTop .in{position:relative}
.qbM{position:absolute;top:81px;inset-inline-start:auto;width:46px;height:46px;border-radius:50%;padding:4px;border:1.5px solid rgba(255,255,255,.55);background:rgba(255,255,255,.14);color:#fff;z-index:3;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
html[dir=rtl] .qbM{right:16px}html[dir=ltr] .qbM{left:16px}
.qbM svg{width:100%;height:100%;display:block}.qbM .qbR{transform-origin:24px 24px;transition:transform .25s linear}
.qbM.ok{border-color:#ffd66b;box-shadow:0 0 0 4px rgba(255,214,107,.35),0 0 18px rgba(255,214,107,.6);color:#ffe9a8}
.qbM.nos{opacity:.85}
/* library: one column, one design */
#app .lbGrid{display:grid!important;grid-template-columns:1fr!important;gap:8px!important}
#app .lbCard{display:grid!important;grid-template-columns:48px 1fr auto!important;align-items:center!important;gap:12px!important;text-align:start!important;min-height:64px;padding:10px 12px!important}
#app .lbCard .lbIc{width:44px!important;height:44px!important;border-radius:14px!important;display:grid!important;place-items:center!important;font-size:22px!important;line-height:1!important}
#app .lbCard .lbIc.emo{background:color-mix(in srgb,var(--c) 14%,var(--surface))!important;color:inherit!important}
#app .lbCard .lbTx{display:flex;flex-direction:column;gap:2px;min-width:0}
#app .lbCard .lbTx b{font-size:calc(16px*var(--scale))!important}
#app .lbCard .lbTx span{font-size:calc(13px*var(--scale))!important;color:var(--muted)!important;white-space:normal!important}
#app .lbCard .lbCnt{position:static!important;min-width:32px;text-align:center}
/* theme switch */
.thRow{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.thSw{position:relative;width:76px;height:38px;border-radius:99px;border:1px solid var(--line);background:linear-gradient(90deg,#ffe7a3,#ffd36b);padding:0;flex:0 0 auto;transition:background .3s}
.thSw.dk{background:linear-gradient(90deg,#1c2541,#3a4a7a)}
.thT{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 9px;font-size:16px}
.thK{position:absolute;top:3px;width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.3);transition:inset-inline-start .3s,left .3s,right .3s}
html[dir=rtl] .thK{right:3px}html[dir=rtl] .thSw.dk .thK{right:41px}html[dir=ltr] .thK{left:3px}html[dir=ltr] .thSw.dk .thK{left:41px}
.thL{font-weight:700}
/* celebration */
.celeb{position:fixed;inset:0;pointer-events:none;z-index:2000;overflow:hidden}
.celeb i{position:absolute;top:-30px;font-style:normal;animation:celF 1.9s ease-in forwards}
@keyframes celF{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:1}100%{transform:translateY(105vh) rotate(260deg);opacity:0}}
@media (prefers-reduced-motion: reduce){.celeb{display:none}}
/* soft motion when a page opens */
@media (prefers-reduced-motion: no-preference){#app main.pgIn .wrap>*{animation:v218In .28s ease both}}
@keyframes v218In{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
/* prayer hand pills */
.prHP{display:grid;gap:8px;border-color:var(--gold)!important}.prHPr{display:flex;flex-wrap:wrap;gap:6px}.prHPr .chip{font-size:calc(14px*var(--scale))}
.prFlash{outline:3px solid var(--gold);outline-offset:2px;transition:outline .3s}
/* city list */
#app .list.liC>.li{min-height:auto!important}
#cityList .li,#cityList>*{min-height:44px!important}
/* stages: plain colour headers (no stripes), across the app */
.sgBand::before{background-image:none!important;display:none!important}
/* to top */
.toTop{position:fixed;bottom:calc(84px + env(safe-area-inset-bottom,0px));inset-inline-end:max(16px,env(safe-area-inset-right,0px));width:48px;height:48px;border-radius:50%;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-size:22px;box-shadow:0 6px 16px -6px rgba(0,0,0,.4);z-index:800}
/* icons that were hard to see: bigger glyphs, clear contrast in light and dark */
#app .ib{min-width:40px;min-height:40px;font-size:20px!important;font-weight:700}
#app .btn.ghost.small{font-size:calc(15px*var(--scale))}
#app .lsnB,#app [data-say]{font-size:20px!important}
html[data-theme=dark] #app .lsnB,html[data-theme=dark] #app .btn.ghost[data-say]{background:rgba(255,255,255,.92)!important;color:#123!important;border-color:#fff!important}
#app .pager .btn{font-size:calc(17px*var(--scale));font-weight:800;min-height:46px}
#app .back svg,#app .hbtn svg{stroke-width:2.4}
html[data-theme=dark] #app .back,html[data-theme=dark] #app .hbtn{color:#fff!important;border-color:rgba(255,255,255,.45)!important}
#app .rmdX,.rmdX{font-size:18px;font-weight:800}
#app #tasbih~.tR,#app #resetC{font-size:20px}
.nightC .btn.ghost.small{background:#fff!important;color:#1e2a78!important;font-weight:800;font-size:calc(15px*var(--scale))!important;border:0!important;min-height:44px}
html[data-theme=dark] .nightC .btn.ghost.small{background:rgba(255,255,255,.9)!important}
#app .symB{font-size:22px!important;font-weight:800!important;line-height:1!important;min-width:44px;min-height:44px}
/* dhikr scene */
.dzScene{display:grid;gap:6px;margin:6px 0 10px}
.dzPic{border-radius:18px;overflow:hidden;aspect-ratio:16/10;max-width:100%;box-shadow:0 8px 20px -12px rgba(0,0,0,.5)}
.dzPic svg{width:100%;height:100%;display:block}
.dzCap{margin:0;text-align:center;font-size:calc(14px*var(--scale));color:var(--muted);line-height:1.6}
.dzEv{border:1px solid var(--gold);border-radius:14px;padding:10px 12px;background:color-mix(in srgb,var(--gold) 8%,var(--surface))}
.dzEv .ar{margin:0;font-size:calc(19px*var(--scale));line-height:2;text-align:center}.dzEv .src{margin:4px 0 0;text-align:center}
`;document.head.appendChild(c)})();
