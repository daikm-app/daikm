/* ===================== v2.21 — tasbih: scene per dhikr, grows with the count; soft sound + light haptic (C12) ===================== */
(function(){
const css=document.createElement("style");css.textContent=`
.dzScene .dzPic.tsc{padding:0;overflow:hidden;background:none}
.dzScene .dzPic.tsc canvas{display:block;width:100%;aspect-ratio:4/3;border-radius:22px}
.dzEv{font-size:calc(12.5px*var(--scale));color:var(--muted);text-align:center;line-height:1.7;margin:6px 4px 0}
.tDev .tRst{position:static!important;transform:none!important;display:block;margin:10px auto 0;font-size:calc(13px*var(--scale))!important;padding:6px 16px!important;min-height:0!important}
.tsFb{display:flex;gap:8px;justify-content:center;margin-top:10px}
`;document.head.appendChild(css);
const norm=t=>String(t||"").replace(/[ً-ٰٟۡـ]/g,"").replace(/ٱ/g,"ا").trim();
function sceneFor(t){const n=norm(t);
 if(/^استغفر/.test(n))return["rain","نوح ١٠–١٢"];
 if(/^لا اله الا/.test(n))return["tree","إبراهيم ٢٤"];
 if(/^سبحان الله وبحمده/.test(n))return["bird","البخاري ٦٤٠٥"];
 if(/^سبحان/.test(n))return["star","الإسراء ٤٤"];
 if(/^الحمد/.test(n))return["flow","مسلم ٢٢٣"];
 if(/^الله اكبر/.test(n))return["sun",""];
 if(/^اللهم صل/.test(n))return["lamp","مسلم ٤٠٨"];
 if(/^لا حول/.test(n))return["sun",""];
 return["star",""]}
/* sound: tiny synthesized tones, no files */
let AC=null;function ac(){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state!=="running")AC.resume()}catch(e){}return AC}
function tone(f1,f2,d,v,ty){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=ty||"sine";o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02)}
const SND={rain:()=>tone(1400,380,.12,.18),tree:()=>tone(520,480,.09,.14,"triangle"),flow:()=>tone(880,1100,.1,.1),sun:()=>tone(660,640,.12,.12,"triangle"),star:()=>tone(1760,1700,.18,.06),bird:()=>{tone(2200,2600,.05,.05);setTimeout(()=>tone(2400,2900,.05,.04),60)},lamp:()=>tone(740,720,.14,.1,"triangle")};
function chime(){[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,f,.5,.12),i*140))}
function haptic(kind){if(st.tsHap===false)return;try{if(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.noor){window.webkit.messageHandlers.noor.postMessage({a:"haptic",k:kind||"light"});return}}catch(_){}try{navigator.vibrate&&navigator.vibrate(kind==="done"?[60,60,120]:12)}catch(_){}}
window.dkHaptic=haptic;
let last=-1,key="star";
const _ts=VIEWS.tasbih;
VIEWS.tasbih=function(){const r=_ts.apply(this,arguments);try{
 const pic=$(".dzScene .dzPic");const hd=$("#app main .wrap>p.hd");const [k,ev]=sceneFor(hd?hd.textContent:"");key=k;
 if(pic){pic.classList.add("tsc");pic.innerHTML=`<canvas width="880" height="660" aria-hidden="true"></canvas>`;const cv=pic.querySelector("canvas");
  const still=st.oldM||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
  const cnt=$("#tCnt"),tot=$(".lcd small");const num=()=>{const d=s=>+String(s||"").replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/[^\d]/g,"")||0;return[d(cnt&&cnt.textContent),d(tot&&tot.textContent)||33]};
  const [c0,t0]=num();last=c0;
  if(still)TSC.still(cv,k,c0/t0);else{TSC.start(cv,k);TSC.set(c0/t0)}
  if(ev&&!$(".dzEv")){const cap=$(".dzCap");(cap||pic).insertAdjacentHTML("afterend",`<p class="dzEv">${esc(ev)}</p>`)}
  if(cnt){const mo=new MutationObserver(()=>{const [c,t]=num();if(still)TSC.still(cv,k,c/t);else TSC.set(c/t);
    if(c>last){if(!still)TSC.tap();if(st.tsSnd)(SND[k]||SND.star)();haptic(c>=t?"done":"light");if(c>=t&&st.tsSnd)chime()}last=c});mo.observe(cnt,{childList:true,characterData:true,subtree:true})}}
 const dev=$(".tDev");if(dev&&!$("#tsFb"))dev.insertAdjacentHTML("afterend",`<div class="tsFb" id="tsFb"><button class="chip" id="tsHapB" aria-pressed="${st.tsHap!==false}">${st.tsHap===false?"📴":"📳"} ${S("tsHapT")}</button><button class="chip" id="tsSndB" aria-pressed="${!!st.tsSnd}">${st.tsSnd?"🔊":"🔇"} ${S("tsSndT")}</button></div>`);
 }catch(e){console.log("v221 tasbih",e)}return r};
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
 if(t.closest("#tsHapB")){e.stopPropagation();st.tsHap=st.tsHap===false;save();const b=$("#tsHapB");if(b){b.setAttribute("aria-pressed",st.tsHap!==false);b.textContent=(st.tsHap===false?"📴 ":"📳 ")+S("tsHapT")}if(st.tsHap!==false)haptic("light");return}
 if(t.closest("#tsSndB")){e.stopPropagation();st.tsSnd=!st.tsSnd;save();const b=$("#tsSndB");if(b){b.setAttribute("aria-pressed",!!st.tsSnd);b.textContent=(st.tsSnd?"🔊 ":"🔇 ")+S("tsSndT")}if(st.tsSnd)(SND[key]||SND.star)();return}},true);
const _r=render;render=function(){if(route.n!=="tasbih"){try{TSC.stop()}catch(_){}}return _r.apply(this,arguments)};
})();
