/* ===================== v2.21 — UI comments C1–C6, C13 (6–7 Dec 2026) ===================== */
(function(){
const css=document.createElement("style");css.textContent=`
/* C1: left column = two round buttons like the qibla button */
.homeTop .hbCol{gap:10px}
.homeTop .hbCol .hbtn{width:46px!important;height:46px!important;min-width:46px;padding:4px!important;border-radius:50%!important;border:1.5px solid rgba(255,255,255,.55)!important;background:rgba(255,255,255,.14)!important;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);box-shadow:inset 0 0 0 3px rgba(255,255,255,.06)}
.homeTop .hbCol .hbtn svg{width:24px;height:24px}
.homeTop .hbCol .hbtn.symB{font-size:22px;font-weight:800}
/* C2: next-prayer label lower, always one line, never touches the arch line */
.arch .aK{margin-top:14px;max-width:78%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
.arch .aK.fit{font-size:calc(11.5px*var(--scale))}
.strip .tmr{display:block;font-size:9px;opacity:.75;font-weight:700;line-height:1}
/* C5: stage icons instead of numbers, no faint picture */
.sgEmo{display:none!important}
.sgNum.sgIc{font-size:calc(26px*var(--scale))!important;font-weight:400}
.contCard.ccS .ic.sgIc{font-size:calc(22px*var(--scale));font-weight:400}
/* C6: today carousel — dots below, same height, short text */
section.today .tdH .tdDots{display:none}
section.today .tdDots2{display:flex;justify-content:center;align-items:center;gap:6px;margin:10px 0 2px}
section.today .tdDots2 i{width:7px;height:7px;border-radius:7px;opacity:.38;transition:width .45s,opacity .45s;display:block}
section.today .tdDots2 i.on{width:24px;opacity:1}
section.today .tdRow{align-items:stretch!important}
section.today .tdC>*{height:100%;min-height:250px;max-height:none!important;box-sizing:border-box;display:flex;flex-direction:column}
section.today .tdC>* .hd,section.today .tdC>* p{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
section.today .tdC>* .src{-webkit-line-clamp:2}
section.today .tdC>* .row:last-child{margin-top:auto}
/* C13: dropdown values bigger and dark; tab bar grows with font size */
select,.sel select{font-size:calc(17px*var(--scale))!important;font-weight:700!important;color:var(--ink)!important}
#nav .in a,#nav .in button{min-height:max(58px,calc(52px*var(--scale)));padding-bottom:max(6px,env(safe-area-inset-bottom,0px))}
#nav .in span,#nav .in small{white-space:nowrap;line-height:1.35;overflow:visible}
.chips{scroll-padding-inline:16px}
.chipsScroll{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent 100%)}
/* C4: one appearance card */
.apCard .h3{margin-bottom:6px}
.apCard .apPal{margin-top:10px}
`;document.head.appendChild(css);

const STG_IC={1:"🧸",2:"🎒",3:"📚",4:"🕌",5:"🤲"};
window.stageIcon=n=>STG_IC[n]||"📘";

/* ---------- HOME ---------- */
const _home=VIEWS.home;
VIEWS.home=function(){const r=_home.apply(this,arguments);try{
  /* C1: no search button on home; search lives in Library + Settings */
  document.querySelectorAll('.homeTop .hbCol .hbtn[data-go*="search"]').forEach(b=>b.remove());
  /* C2: label fits one line */
  const ak=$(".arch .aK");if(ak){ak.classList.remove("fit");if(ak.scrollWidth>ak.clientWidth+1)ak.classList.add("fit")}
  /* C1b: after Isha the next prayer is tomorrow's Fajr → show tomorrow's times in the strip, so card and row agree */
  const pt=prayerToday(),nx=nextPrayer(pt);
  if(nx&&nx.k==="fajr"){const n=cityNow(),h=n.getUTCHours()+n.getUTCMinutes()/60;if(h>pt[5]){const tm=new Date(n.getTime()+864e5);const p2=computeTimes(tm.getUTCFullYear(),tm.getUTCMonth()+1,tm.getUTCDate(),cityObj());
    document.querySelectorAll(".strip.s6>div").forEach((d,i)=>{const b=d.querySelector("b");if(b&&!isNaN(p2[i]))b.textContent=fmtT(p2[i],true)});
    const f=document.querySelector(".strip.s6>div");if(f&&!f.querySelector(".tmr"))f.querySelector("span").insertAdjacentHTML("afterend",`<span class="tmr">${esc(S("tomorrowS"))}</span>`)}}
  /* C5: stage card on home shows the icon */
  const cc=$(".contCard.ccS .ic");if(cc){const m=/"s":(\d)/.exec(cc.closest(".contCard").dataset.go||"");if(m){cc.textContent=stageIcon(+m[1]);cc.classList.add("sgIc")}}
  /* C6: today carousel */
  todayUp();
 }catch(e){console.log("v221 home",e)}return r};

function cardColor(el){let c=null;for(const n of [el,...el.querySelectorAll("*")].slice(0,4)){const cs=getComputedStyle(n);const bg=cs.backgroundImage&&cs.backgroundImage!=="none"?(cs.backgroundImage.match(/rgba?\([^)]+\)|#[0-9a-f]{3,6}/i)||[])[0]:null;const b2=cs.backgroundColor;if(bg){c=bg;break}if(b2&&!/rgba\(0, 0, 0, 0\)|transparent/.test(b2)&&!/255, 25[0-5], 2[45]\d/.test(b2)){c=b2;break}}return c||"#13707b"}
let tdTimer=null,tdPause=0;
function todayUp(){const sec=$("section.today");if(!sec)return;const row=sec.querySelector(".tdRow");if(!row)return;const cs=[...row.children];if(cs.length<2)return;
 let dots=sec.querySelector(".tdDots2");if(!dots){dots=document.createElement("div");dots.className="tdDots2";row.after(dots)}
 dots.innerHTML=cs.map((c,i)=>`<i style="background:${cardColor(c.firstElementChild||c)}" data-i="${i}"></i>`).join("");
 const di=[...dots.children];
 const cur=()=>{const mid=row.getBoundingClientRect().left+row.clientWidth/2;let bi=0,bd=1e9;cs.forEach((c,i)=>{const rr=c.getBoundingClientRect();const d=Math.abs(rr.left+rr.width/2-mid);if(d<bd){bd=d;bi=i}});return bi};
 const mark=()=>{const i=cur();di.forEach((d,k)=>d.classList.toggle("on",k===i))};mark();
 row.addEventListener("scroll",()=>{clearTimeout(row._t);row._t=setTimeout(mark,60)},{passive:true});
 const go=i=>{const c=cs[(i+cs.length)%cs.length];const rr=c.getBoundingClientRect(),r0=row.getBoundingClientRect();row.scrollBy({left:(rr.left+rr.width/2)-(r0.left+r0.width/2),behavior:"smooth"})};
 dots.onclick=e=>{const i=e.target.dataset&&e.target.dataset.i;if(i!==undefined){tdPause=Date.now()+10000;go(+i)}};
 ["pointerdown","touchstart","wheel"].forEach(ev=>row.addEventListener(ev,()=>{tdPause=Date.now()+10000},{passive:true}));
 clearInterval(tdTimer);
 const still=st.oldM||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
 if(!still)tdTimer=setInterval(()=>{if(!document.body.contains(row)){clearInterval(tdTimer);return}if(document.hidden||Date.now()<tdPause)return;go(cur()+1)},6000)}

/* ---------- STAGES: icon instead of number ---------- */
const _stages=VIEWS.stages;
if(_stages)VIEWS.stages=function(){const r=_stages.apply(this,arguments);try{document.querySelectorAll(".sgCard").forEach(c=>{const m=/sg(\d)/.exec(c.id||"");const n=c.querySelector(".sgNum");if(m&&n){n.textContent=stageIcon(+m[1]);n.classList.add("sgIc")}})}catch(e){}return r};
const _stage=VIEWS.stage;
if(_stage)VIEWS.stage=function(){const r=_stage.apply(this,arguments);try{const n=$(".sgNum")||$(".stNum");if(n&&route.s){n.textContent=stageIcon(+route.s);n.classList.add("sgIc")}}catch(e){}return r};

/* ---------- SETTINGS (C4): one "appearance" place; language first; no auto-dark option ---------- */
if(st.autoDk){st.autoDk=0;try{save()}catch(_){}}
const _set=VIEWS.settings;
VIEWS.settings=function(){const r=_set.apply(this,arguments);try{
  const ad=$("#autoDk");const top=ad?ad.closest(".card"):null;
  const secs=[...document.querySelectorAll("section.sset")];const ap=secs[0];
  if(top&&ap){const wrap=top.parentElement;const stk=ap.querySelector(".stack");
    const cards=[...stk.children];const lang=cards.find(c=>c.querySelector(".h3")&&/زمان|Language|اللغة/.test(c.querySelector(".h3").textContent)&&c.querySelectorAll(".chip").length>5);
    const theme=cards.find(c=>c.querySelector(".thRow"));
    const toggles=cards.find(c=>c.querySelector("#lockT,#hapT"));
    const palLbl=top.querySelector(".small.muted"),pal=top.querySelector(".chips"),edit=top.querySelector('[data-go*="edit"]');
    if(theme){theme.classList.add("apCard");const h=theme.querySelector(".h3");if(h)h.textContent="🎨 "+h.textContent.replace(/^🎨\s*/,"");
      if(palLbl){palLbl.classList.add("apPal");theme.appendChild(palLbl)}if(pal)theme.appendChild(pal);
      if(edit){const rw=document.createElement("div");rw.className="row";rw.style.marginTop="10px";rw.appendChild(edit);theme.appendChild(rw)}}
    if(lang)stk.prepend(lang);if(theme&&lang)lang.after(theme);if(toggles&&theme)theme.after(toggles);
    top.remove();
    const holder=secs[0].parentElement;holder.parentElement.insertBefore(holder,holder.parentElement.firstChild);
    holder.insertBefore(ap,holder.firstChild);
    const h3=ap.querySelector(".ssh");if(h3&&!ap.classList.contains("open")&&!ap.dataset.v221){ap.dataset.v221=1;if(stk.hidden||getComputedStyle(stk).display==="none")h3.click()}
  }
  /* search reachable from settings */
  if(!$("#setSearch")){const f=$("section.sset");if(f)f.insertAdjacentHTML("beforebegin",`<button class="btn ghost" id="setSearch" data-go='{"n":"search"}' style="width:100%;margin-bottom:10px">🔍 ${esc(S("searchW"))}</button>`)}
 }catch(e){console.log("v221 settings",e)}return r};

/* search reachable from the Library page top */
const _lib=VIEWS.library;
if(_lib)VIEWS.library=function(){const r=_lib.apply(this,arguments);try{if(!$("#libSearch")){const w=$("#app main .wrap")||$("#app main");if(w)w.insertAdjacentHTML("afterbegin",`<button class="btn ghost" id="libSearch" data-go='{"n":"search"}' style="width:100%;margin-bottom:10px;justify-content:flex-start">🔍 ${esc(S("searchW"))}</button>`)}}catch(e){}return r};
{const _l2=VIEWS.lib;if(_l2&&_l2!==VIEWS.library)VIEWS.lib=function(){const r=_l2.apply(this,arguments);try{if(!$("#libSearch")){const w=$("#app main .wrap")||$("#app main");if(w)w.insertAdjacentHTML("afterbegin",`<button class="btn ghost" id="libSearch" data-go='{"n":"search"}' style="width:100%;margin-bottom:10px;justify-content:flex-start">🔍 ${esc(S("searchW"))}</button>`)}}catch(e){}return r};}

/* chip rows that scroll sideways get a soft fade so nothing looks cut */
const mo=new MutationObserver(()=>{document.querySelectorAll(".chips").forEach(c=>{const sc=c.scrollWidth>c.clientWidth+4&&getComputedStyle(c).overflowX!=="visible";c.classList.toggle("chipsScroll",sc)})});
document.addEventListener("DOMContentLoaded",()=>{const a=$("#app");if(a)mo.observe(a,{childList:true,subtree:false})});
})();
/* C1c (8 Dec): the 4 header circles — same size, same gold ring, left pair level with right pair */
(function(){const c=document.createElement("style");c.textContent=`
.homeTop .topRow .logo{width:50px!important;height:50px!important;border:3px solid var(--gold,#b98c3e)!important;box-sizing:border-box;box-shadow:none!important;outline:none!important}
.homeTop .qbM{margin-top:-2px!important}
.homeTop .hbCol{top:7px!important;gap:10px!important}
.homeTop .hbCol .hbtn,.homeTop .qbM{width:50px!important;height:50px!important;min-width:50px;box-sizing:border-box;border:3px solid var(--gold,#b98c3e)!important;background:rgba(255,255,255,.14)!important;border-radius:50%!important}
`;document.head.appendChild(c)})();
