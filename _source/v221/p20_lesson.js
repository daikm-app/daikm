/* ===================== v2.21 — animated prayer lesson (man in Kurdish clothes, human voice) ===================== */
(function(){
if(!window.PrayFig||!window.POSES)return;
const css=document.createElement("style");css.textContent=`
.lpBox.lpAnim{background:linear-gradient(180deg,#fbf3dc,#f3e3bb);aspect-ratio:430/380}
html[data-theme="dark"] .lpBox.lpAnim{background:linear-gradient(180deg,#1d2a2c,#243538)}
.lpBox.lpAnim svg{position:absolute;inset:0;width:100%;height:100%}
.lpVoice{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
`;document.head.appendChild(css);
const FR=[[4,0,1],[1,1,1],[2,2,1],[3,3,1],[4,4,1],[5,5,1],[6,6,1],[7,5,1],[8,2,2],[9,3,2],[10,4,2],[11,5,2],[12,6,2],[13,5,2],[14,7,2],[14,8,2],[14,9,2],[14,10,2]];
const POSE={stand:"stand",takbir:"takbir",qiyam:"qiyam",ruku:"ruku",itidal:"stand",sujud:"sujud",jalsa:"sit",tashahhud:"tash",salamR:"salR",salamL:"salL"};
/* human recordings per frame (al-Duraihim adhkar, Alafasy al-Fatiha); null = phone voice (male if available) */
const AUD=[null,["takbir"],["open","fatiha"],["ruku"],["itidal"],["sujud"],["jalsa"],["sujud"],["takbir","fatiha"],["ruku"],["itidal"],["sujud"],["jalsa"],["sujud"],["tash"],["salaw"],null,null];
const LOW=new Set(["sit","tash","salR","salL","sujud","kneel"]);
const PS={};for(const k in POSES)PS[k]=PrayFig.solve(POSES[k]);
let cur=PS.stand,curK="stand",anim=null,holdT=null,ctx=null,src=null,tok=0;const BUF={};
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function draw(){const g=$("#lpFig");if(g)g.innerHTML=PrayFig.figure(cur)}
function moveTo(target,ms,done){cancelAnimationFrame(anim);const from=cur,t0=performance.now();const f=now=>{const k=Math.min(1,(now-t0)/ms);cur=PrayFig.mix(from,target,ease(k));draw();if(k<1)anim=requestAnimationFrame(f);else{cur=target;done&&done()}};anim=requestAnimationFrame(f)}
function b64(u){const b=atob(u.split(",")[1]);const a=new Uint8Array(b.length);for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k);return a.buffer}
function unlock(){try{if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();const o=ctx.createBuffer(1,1,22050),s0=ctx.createBufferSource();s0.buffer=o;s0.connect(ctx.destination);s0.start(0)}if(ctx.state!=="running")ctx.resume()}catch(e){}}
function buf(k){if(BUF[k])return BUF[k];BUF[k]=new Promise((res,rej)=>{try{ctx.decodeAudioData(b64(PRAY_AUD[k]),res,rej)}catch(e){rej(e)}});return BUF[k]}
function stopAud(){tok++;try{if(src){src.onended=null;src.stop()}}catch(e){}src=null;try{stopTTS()}catch(_){}}
function playSeq(keys,cb){stopAud();const my=tok;if(!keys||!keys.length||!ctx||!window.PRAY_AUD||st.lpVoice===false){cb&&cb(false);return}
 let i=0;const nx=()=>{if(my!==tok)return;if(i>=keys.length){cb&&cb(true);return}const k=keys[i++];if(!PRAY_AUD[k]){nx();return}
  buf(k).then(b=>{if(my!==tok)return;const s1=ctx.createBufferSource();s1.buffer=b;s1.playbackRate.value=st.lpSlow?.88:1;s1.connect(ctx.destination);s1.onended=()=>{if(src===s1){src=null;nx()}};src=s1;s1.start(0)}).catch(()=>{if(i===1){cb&&cb(false)}else nx()})};nx()}
function sayStep(s){if(st.lpVoice===false||!s||!s.ar)return;try{speak(s.ar,"ar")}catch(_){}}
function lpFrame(){let f=route.f;if(f==null&&route.i!=null){f=Math.max(0,FR.findIndex(x=>x[1]===route.i));route.f=f}delete route.i;return Math.min(FR.length-1,Math.max(0,f||0))}
function altCard(){return window.altOpenCard?window.altOpenCard():""}
VIEWS.learn=function(){clearTimeout(holdT);stopAud();const f=lpFrame(),fr=FR[f],s=PRAY_STEPS[fr[1]]||{};
 let hand=false;try{hand=HAND.has(fr[1])}catch(_){}
 const sal=fr[1]===9?"→ السَّلَامُ عَلَيْكُمْ":fr[1]===10?"السَّلَامُ عَلَيْكُمْ ←":"";
 page(S("learnPrayer"),`<div class="stack">
 <div class="lpBox lpAnim" id="lpBox"><svg viewBox="-150 -345 430 380" role="img" aria-label="${esc(L(s.t))}"><g>${PrayFig.defs}</g><g>${PrayFig.rug()}</g><g id="lpFig"></g></svg><span class="lpRak">${S(fr[2]===1?"rak1":"rak2")}</span><span class="lpNo">${N(f+1)}/${N(FR.length)}</span>${sal?`<span class="lpSal" dir="rtl">${sal}</span>`:""}</div>
 <div class="lpBar"><i style="width:${((f+1)/FR.length*100).toFixed(1)}%"></i></div>
 <div class="lpCtl"><button class="btn ghost" data-lf2="${Math.max(0,f-1)}">${S("prev")}</button><button class="btn gold" id="lpAuto2">${route.auto?"⏸ "+S("pause"):"▶ "+S("auto")}</button><button class="btn" data-lf2="${Math.min(FR.length-1,f+1)}">${S("next")}</button></div>
 <div class="lpVoice"><button class="chip" id="lpRep2">🔁 ${S("lpRepT")}</button><button class="chip" id="lpVoiceB" aria-pressed="${st.lpVoice!==false}">${st.lpVoice===false?"🔇":"🔊"} ${S("lpVoiceT")}</button><button class="chip" id="lpSlowB" aria-pressed="${!!st.lpSlow}">🐢 ${S("lpSlowT")}</button><button class="chip" id="lpLoop" aria-pressed="${!!st.lpLoop}">${S("lpLoop")}</button><button class="chip" data-go='{"n":"prayText"}'>📝 ${S("prTxtT")}</button></div>
 <div class="card stack"><div class="small muted">${S("steps")} ${N(fr[1]+1)}/${N(PRAY_STEPS.length)}</div><div class="h3" style="margin:0">${esc(L(s.t))}</div>${hand?`<p class="prHandL" style="margin:0">✋ ${S("prHandHere")}</p>`:""}
  ${s.ar?`<p class="hd" style="margin:0">${s.ar}</p>`:""}
  <p class="body" style="margin:4px 0">${esc(L(s.d))}</p><p class="src" style="margin:0">${esc(srcL(s.src))}</p></div>
 ${fr[1]===2?altCard():""}
 <div class="lpDots">${FR.map((x,k)=>`<button data-lf2="${k}" aria-current="${k===f}" aria-label="${k+1}"></button>`).join("")}</div>
 <button class="btn ghost" data-go='{"n":"section","sec":"prayers"}'>${S("ptypes")}</button></div>`);
 const tgtK=POSE[s.p]||"stand",tgt=PS[tgtK];const still=st.oldM||(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
 const dur=st.lpSlow?1700:1100;const via=LOW.has(curK)!==LOW.has(tgtK)?"kneel":null;curK=tgtK;
 draw();
 const next=()=>{if(route.n!=="learn"||!route.auto)return;if(f+1>=FR.length){if(st.lpLoop)route.f=0;else{route.auto=false;render();return}}else route.f=f+1;render()};
 const voice=()=>{if(!route.auto&&!route.say)return;route.say=0;playSeq(AUD[f],ok=>{if(route.n!=="learn")return;if(ok){if(route.auto)holdT=setTimeout(next,st.lpSlow?1600:900)}else{sayStep(s);if(route.auto)holdT=setTimeout(next,Math.min(16000,(st.lpSlow?4500:3200)+(s.ar||"").length*(st.lpSlow?95:70)))}})};
 if(still){cur=tgt;draw();voice()}
 else if(route.auto&&route.early){route.early=0;voice();if(via)moveTo(PS[via],dur*.8,()=>moveTo(tgt,dur*.9));else moveTo(tgt,dur)}
 else if(via)moveTo(PS[via],dur*.8,()=>moveTo(tgt,dur*.9,voice));else moveTo(tgt,dur,voice)};
document.addEventListener("click",e=>{const t=e.target;if(!t.closest||route.n!=="learn")return;
 const lf=t.closest("[data-lf2]");if(lf){e.stopPropagation();unlock();clearTimeout(holdT);route.f=+lf.dataset.lf2;route.auto=false;route.say=1;render();return}
 if(t.closest("#lpAuto2")){e.stopPropagation();unlock();clearTimeout(holdT);route.auto=!route.auto;if(route.auto){const f=route.f||0;if(f===0||f>=FR.length-1){route.f=1;route.early=1}}else stopAud();render();return}
 if(t.closest("#lpRep2")){e.stopPropagation();unlock();const f=lpFrame();playSeq(AUD[f],ok=>{if(!ok)sayStep(PRAY_STEPS[FR[f][1]])});return}
 if(t.closest("#lpVoiceB")){e.stopPropagation();st.lpVoice=st.lpVoice===false;save();if(st.lpVoice===false)stopAud();render();return}
 if(t.closest("#lpSlowB")){e.stopPropagation();st.lpSlow=!st.lpSlow;save();render();return}},true);
const _r221=render;render=function(){if(route.n!=="learn"){try{stopAud();clearTimeout(holdT);cancelAnimationFrame(anim)}catch(_){}}return _r221.apply(this,arguments)};
})();
