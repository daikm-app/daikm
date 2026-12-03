/* ===================== Daikm 2.19 ===================== */
(function(){
const $$=(q,r)=>Array.from((r||document).querySelectorAll(q));
const ARD=/[٠-٩۰-۹]/;

/* ---------- 1. "·" next to Arabic-Indic digits looks like zero (٠) ---------- */
function fixDots(node){
  const w=document.createTreeWalker(node,NodeFilter.SHOW_TEXT,null);let n;
  while((n=w.nextNode())){const t=n.nodeValue;if(t.indexOf("·")<0||!ARD.test(t))continue;
    const v=t.replace(/([٠-٩۰-۹])\s*·\s*/g,"$1، ").replace(/\s*·\s*([٠-٩۰-۹])/g,": $1");if(v!==t)n.nodeValue=v}
}
const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData"){const p=m.target.parentNode;if(p)fixDots(p)}else m.addedNodes.forEach(x=>{if(x.nodeType===1)fixDots(x);else if(x.nodeType===3&&x.parentNode)fixDots(x.parentNode)})}
  bigLoad();hideRobot()});
document.addEventListener("DOMContentLoaded",()=>{});
setTimeout(()=>{mo.observe(document.body,{childList:true,subtree:true,characterData:true});fixDots(document.body);bigLoad();hideRobot()},50);

/* ---------- 2. big, clear loading indicator ---------- */
let ldT=null;
function bigLoad(){
  const lt=S("loading");
  $$("#app main p.muted").forEach(p=>{if(p.dataset.bl||p.textContent.trim()!==lt)return;p.dataset.bl=1;
    p.className="bigLd";p.innerHTML=`<span class="ldSpin" aria-hidden="true"></span><b>${esc(lt)}</b><span class="ldSlow" hidden>${esc(S("ldSlow"))}<br><button class="btn ghost ldRe">↺ ${esc(S("retry"))}</button></span>`;
    clearTimeout(ldT);ldT=setTimeout(()=>{const s=p.querySelector(".ldSlow");if(s&&p.isConnected)s.hidden=false},9000)});
}
document.addEventListener("click",e=>{if(e.target.closest(".ldRe")){render()}});

/* ---------- 3. mushaf: page buttons at the bottom + easier swipe ---------- */
function mushafNav(){
  if(route.n!=="mushaf")return;const pn=$(".pNum");if(!pn||pn.dataset.nv)return;pn.dataset.nv=1;
  const p=+(route.p||st.mp||1);
  pn.classList.add("pNav");
  pn.insertAdjacentHTML("afterbegin",`<button class="ib mpBig" data-mp="${Math.min(604,p+1)}" aria-label="next" ${p>=604?"disabled":""}>‹</button>`);
  pn.insertAdjacentHTML("beforeend",`<button class="ib mpBig" data-mp="${Math.max(1,p-1)}" aria-label="prev" ${p<=1?"disabled":""}>›</button>`);
  const fr=$(".mFrame");if(fr&&!fr.dataset.sw){fr.dataset.sw=1;let x0=null,y0=null,t0=0;
    fr.addEventListener("touchstart",e=>{if(e.touches.length!==1){x0=null;return}x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true});
    fr.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
      const old=Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5&&e.target.closest("#mPage");if(old)return;
      if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.15&&Date.now()-t0<900){fr.classList.add(dx>0?"flipL":"flipR");setTimeout(()=>gotoPage(p+(dx>0?1:-1)),120)}},{passive:true});
    /* tap on the outer edge of the page */
    fr.addEventListener("click",e=>{if(e.target.closest("button,a,.mv"))return;const r=fr.getBoundingClientRect(),x=e.clientX-r.left;if(x<r.width*0.12)gotoPage(p+1);else if(x>r.width*0.88)gotoPage(p-1)});
  }
}

/* ---------- 4. auto-scroll: floating mini control that stays on screen ---------- */
let asHide=null;
function asFloat(){
  let f=$("#asFloat");
  if(!(typeof _as!=="undefined"&&_as)||route.n!=="surah"){if(f)f.remove();return}
  if(!f){document.body.insertAdjacentHTML("beforeend",`<div id="asFloat" class="asF"><button class="asMini" aria-label="auto-scroll">⇣</button><div class="asFull"><button data-asf="tog" aria-label="pause">⏸</button><button data-asf="dn" aria-label="slower">−</button><b id="asSpV"></b><button data-asf="up" aria-label="faster">+</button><button data-asf="x" aria-label="stop">✕</button></div></div>`);f=$("#asFloat")}
  $("#asSpV").textContent=N(st.asSp||3);f.classList.remove("mini");clearTimeout(asHide);asHide=setTimeout(()=>{const g=$("#asFloat");if(g)g.classList.add("mini")},3000);
}
function asStart(){if(typeof _as!=="undefined"&&_as)return;_as=setInterval(()=>{if(route.n!=="surah"){clearInterval(_as);_as=null;asFloat();return}window.scrollBy(0,(st.asSp||3)*0.5)},40)}
function asStop(){if(typeof _as!=="undefined"&&_as){clearInterval(_as);_as=null}}
function asSync(){const b=$("#asTog");if(b)b.textContent=((typeof _as!=="undefined"&&_as)?"⏸":"⇣")+" "+S("asT");const r=$("#asSp");if(r)r.value=st.asSp||3}
document.addEventListener("click",e=>{
  if(e.target.closest("#asTog")){setTimeout(()=>{asFloat()},0);return}
  const m=e.target.closest(".asMini");if(m){asFloat();return}
  const b=e.target.closest("[data-asf]");if(b){const a=b.dataset.asf;
    if(a==="tog"){if(_as){asStop();b.textContent="▶";clearTimeout(asHide);asSync();return}asStart();b.textContent="⏸"}
    else if(a==="up"){st.asSp=Math.min(10,(st.asSp||3)+1);save()}else if(a==="dn"){st.asSp=Math.max(1,(st.asSp||3)-1);save()}
    else if(a==="x"){asStop();asSync();asFloat();return}
    asSync();asFloat();return}
});
/* tapping the Quran text while scrolling pauses / resumes */
document.addEventListener("click",e=>{if(route.n!=="surah"||!$("#asFloat"))return;if(e.target.closest("button,a,select,input,#asFloat,details,summary"))return;if(!e.target.closest("#verses"))return;
  if(_as){asStop();const t=$("[data-asf=tog]");if(t)t.textContent="▶"}else{asStart();const t=$("[data-asf=tog]");if(t)t.textContent="⏸"}asSync();asFloat()});

/* ---------- 5. bookmarks page: play, translation, tafsir, notes, copy, share ---------- */
function bmList(){return (st.bm||[]).map(x=>x.split(":").map(Number))}
VIEWS.bookmarks=()=>{const raw=bmList();
  page(S("bookmarks"),`<p class="muted">${S("loading")}</p>`);
  if(!raw.length){$("#app main .wrap").innerHTML=`<div class="card bmEmpty"><div style="font-size:40px">★</div><p>${esc(S("bmEmpty"))}</p></div>`;return}
  const sortS=st.bmSort==="s";
  const list=sortS?raw.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]):raw.slice().reverse();
  Promise.all([...new Set(list.map(x=>x[0]))].map(loadSurah)).then(()=>{if(route.n!=="bookmarks")return;
    const tk=trKey(),showTr=st.tr!==0,notes=st.bmN||{};
    $("#app main .wrap").innerHTML=`<div class="toolbar"><div class="row"><button class="btn" id="bmPlayAll">${ic("play")}${S("playAll")}</button></div>
    <div class="chips"><button class="chip" data-bms="s" aria-pressed="${sortS}">${esc(S("bmSortS"))}</button><button class="chip" data-bms="d" aria-pressed="${!sortS}">${esc(S("bmSortD"))}</button><button class="chip" id="trT" aria-pressed="${showTr}">${S("translation")}</button><button class="chip" id="tfT" aria-pressed="${!!st.tf}">📘 ${st.tf?esc(TFN(st.tf)):S("tafsir")}</button></div></div>
    <div class="stack" id="verses">${list.map(([s,a])=>{const d=QC[s],k=s+":"+a,nt=notes[k]||"";return `<div class="verse bmV" id="v${s}_${a}" data-bmk="${k}">
      <p class="small" style="margin:0 0 4px"><b>${esc(surahName(s))}: ${N(a)}</b></p>
      <div class="vt bmBtns"><button class="ib" data-bmp="${k}" aria-label="${S("listen")}">${ic("play")}</button><button class="ib" data-go='${JSON.stringify({n:"surah",s,v:a})}' aria-label="${S("open")}">↗</button><button class="ib" data-bmc="${k}" aria-label="${esc(S("copy"))}">⧉</button><button class="ib" data-shv="${k}" aria-label="${S("share")}">⤴</button><button class="ib" data-bmn="${k}" aria-label="${esc(S("bmNote"))}">✎</button><button class="ib bmB on" data-bmx="${k}" aria-label="${S("bookmark")}">★</button></div>
      <p class="ar">${qtext(d,a-1)} <span class="vn">${N(a)}</span></p>
      ${showTr&&d[tk]?`<p class="tr" dir="${LTR()?"ltr":"rtl"}">${esc(d[tk][a-1])}</p>`:""}
      ${st.tf?`<div class="tfx2" data-tfs="${s}" data-tfa="${a}"></div>`:""}
      <div class="bmNote" ${nt?"":"hidden"}><b>✎ ${esc(S("bmNote"))}</b><p>${esc(nt)}</p></div>
    </div>`}).join("")}</div>`;
    if(st.tf){[...new Set(list.map(x=>x[0]))].forEach(s=>tfLoad(s).then(arr=>{$$(`.tfx2[data-tfs="${s}"]`).forEach(el=>{const t=arr&&arr[+el.dataset.tfa-1];el.innerHTML=t?`<details><summary>📘 ${esc(TFN(st.tf))}</summary><p dir="${LTR()?"ltr":"rtl"}">${esc(t)}</p></details>`:(arr?"":`<p class="small muted">${S("needNet")}</p>`)})}).catch(()=>{}))}
  }).catch(()=>{$("#app main .wrap").innerHTML=`<p class="muted">${S("needNet")}</p>`});
};
document.addEventListener("click",e=>{if(route.n!=="bookmarks")return;const t=e.target;
  const so=t.closest("[data-bms]");if(so){st.bmSort=so.dataset.bms;save();render();return}
  if(t.closest("#bmPlayAll")){const l=bmList();if(l.length)playQueue(l.map(([s,a])=>({s,a})),"★ "+S("bookmarks"));e.stopImmediatePropagation();return}
  const p=t.closest("[data-bmp]");if(p){const[s,a]=p.dataset.bmp.split(":").map(Number);playQueue([{s,a}],surahName(s));e.stopImmediatePropagation();return}
  const c=t.closest("[data-bmc]");if(c){const[s,a]=c.dataset.bmc.split(":").map(Number);const txt=`${qtext(QC[s],a-1)} [${surahName(s)}: ${a}]`;try{navigator.clipboard.writeText(txt).then(()=>toast(S("copied")),()=>toast(S("copied")))}catch(_){}e.stopImmediatePropagation();return}
  const n=t.closest("[data-bmn]");if(n){const k=n.dataset.bmn,card=n.closest(".bmV");if(card.querySelector(".bmEd"))return;const box=card.querySelector(".bmNote");box.hidden=false;const cur=(st.bmN||{})[k]||"";
    box.innerHTML=`<b>✎ ${esc(S("bmNote"))}</b><textarea class="bmEd" rows="3">${esc(cur)}</textarea><div class="row"><button class="btn" data-bmsave="${k}">✓</button></div>`;box.querySelector("textarea").focus();e.stopImmediatePropagation();return}
  const sv=t.closest("[data-bmsave]");if(sv){const k=sv.dataset.bmsave,v=(sv.closest(".bmNote").querySelector("textarea").value||"").trim();st.bmN=st.bmN||{};if(v)st.bmN[k]=v;else delete st.bmN[k];save();render();e.stopImmediatePropagation();return}
  const x=t.closest("[data-bmx]");if(x){const k=x.dataset.bmx;const idx=(st.bm||[]).indexOf(k);if(idx<0)return;st.bm.splice(idx,1);save();const card=x.closest(".bmV");if(card)card.remove();
    undoToast(()=>{st.bm=st.bm||[];if(!st.bm.includes(k))st.bm.splice(Math.min(idx,st.bm.length),0,k);save();if(route.n==="bookmarks")render()});
    if(!(st.bm||[]).length)render();e.stopImmediatePropagation();return}
},true);
function undoToast(fn){let u=$("#undoT");if(u)u.remove();document.body.insertAdjacentHTML("beforeend",`<div id="undoT" class="undoT"><span>${esc(S("removed"))}</span><button class="btn ghost">${esc(S("undo"))}</button></div>`);u=$("#undoT");
  u.querySelector("button").onclick=()=>{u.remove();fn()};setTimeout(()=>{if(u.isConnected)u.remove()},6000)}

/* ---------- 6. Kurdish scholars: more entries (data file appended below) ---------- */

/* ---------- 7. kids: letters of the app's language ---------- */
const NAT={
 en:[["A","Apple"],["B","Ball"],["C","Cat"],["D","Dog"],["E","Egg"],["F","Fish"],["G","Goat"],["H","House"],["I","Ice"],["J","Juice"],["K","Kite"],["L","Lion"],["M","Moon"],["N","Nest"],["O","Orange"],["P","Pen"],["Q","Queen"],["R","Rain"],["S","Sun"],["T","Tree"],["U","Umbrella"],["V","Van"],["W","Water"],["X","X-ray"],["Y","Yoyo"],["Z","Zebra"]],
 tr:"A B C Ç D E F G Ğ H I İ J K L M N O Ö P R S Ş T U Ü V Y Z",
 fr:"A B C D E F G H I J K L M N O P Q R S T U V W X Y Z",
 id:"A B C D E F G H I J K L M N O P Q R S T U V W X Y Z",
 es:"A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z",
 de:"A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Ä Ö Ü ß",
 pt:"A B C D E F G H I J K L M N O P Q R S T U V W X Y Z",
 ha:"A B Ɓ C D Ɗ E F G H I J K Ƙ L M N O R S Sh T Ts U W Y Ƴ Z",
 so:"B T J X Kh D R S Sh Dh C G F Q K L M N W H Y A E I O U",
 yo:"A B D E Ẹ F G Gb H I J K L M N O Ọ P R S Ṣ T U W Y",
 uz:"A B D E F G H I J K L M N O P Q R S T U V X Y Z Oʻ Gʻ Sh Ch Ng",
 bs:"A B C Č Ć D Dž Đ E F G H I J K L Lj M N Nj O P R S Š T U V Z Ž",
 sq:"A B C Ç D Dh E Ë F G Gj H I J K L Ll M N Nj O P Q R Rr S Sh T Th U V X Xh Y Z Zh",
 fa:"ا ب پ ت ث ج چ ح خ د ذ ر ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ه ی",
 bn:"অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ ক খ গ ঘ ঙ চ ছ জ ঝ ঞ ট ঠ ড ঢ ণ ত থ দ ধ ন প ফ ব ভ ম য র ল শ ষ স হ",
 hi:"अ आ इ ई उ ऊ ए ऐ ओ औ क ख ग घ च छ ज झ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह",
 ta:"அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ க ங ச ஞ ட ண த ந ப ம ய ர ல வ ழ ள ற ன",
 zh:"b p m f d t n l g k h j q x zh ch sh r z c s y w a o e i u ü"
};
function natList(){const v=NAT[st.lang];if(!v)return null;return typeof v==="string"?v.split(" ").map(c=>[c,""]):v}
const KKU_SAVE=KKL2.slice();
const _vKt=VIEWS.ktrace;
VIEWS.ktrace=()=>{const nl=KUL()?null:(natList()||(st.lang==="ar"?KID_AR.map(x=>[x[0],x[3]||""]):null));KKL2.length=0;(nl||KKU_SAVE).forEach(x=>KKL2.push(x));_vKt();
  if(nl){$$(".trBox+div b").forEach(b=>b.style.color="var(--brand2)")}};
const _vKidKu=VIEWS.kidKu;
VIEWS.kidKu=()=>{if(KUL())return _vKidKu();const nl=natList();if(!nl){go({n:"kidAr"});return}
  const i=route.i;
  if(i!=null){const x=nl[i%nl.length];page(S("kKu"),`<div class="kidBig"><button class="kidL" data-ks="${esc(x[0])}" data-kl="${st.lang}">${esc(x[0])}</button>${x[1]?`<button class="kidW" data-ks="${esc(x[1])}" data-kl="${st.lang}">${esc(x[1])}</button>`:""}</div><div class="pager"><button class="btn ghost" data-rep='${JSON.stringify({n:"kidKu",i:(i+nl.length-1)%nl.length})}'>${S("prev")}</button><button class="btn" data-rep='${JSON.stringify({n:"kidKu",i:(i+1)%nl.length})}'>${S("next")}</button></div><button class="btn ghost" data-go='{"n":"ktrace","i":${i}}'>✍️ ${esc(S("kkT"))}</button>`);setTimeout(()=>kidSay(x[1]||x[0],st.lang),250);return}
  page(S("kKu"),`<div class="kidCards">${nl.map((x,k)=>`<button class="kidCard" data-go='{"n":"kidKu","i":${k}}'><span class="kl" style="font-family:inherit">${esc(x[0])}</span>${x[1]?`<span class="kw" style="font-family:inherit">${esc(x[1])}</span>`:""}</button>`).join("")}</div>`)};
const _vKids=VIEWS.kids;
VIEWS.kids=()=>{_vKids();if(KUL())return;const b=$$(".kidTile").find(x=>(x.dataset.go||"").includes('"kidKu"'));if(!b)return;
  if(st.lang==="ar"||!natList()){b.remove();return}const kb=b.querySelector(".kb");const nl=natList();if(kb)kb.textContent=nl.slice(0,2).map(x=>x[0]).join(" ")};

/* the app has two functions named nAr; the later (names search) one replaced the Arabic normaliser
   used for matching recordings, so verse-adhkar and human recordings never matched. Use a private copy. */
function nA(s){s=String(s).replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"");[["أ","ا"],["إ","ا"],["آ","ا"],["ٱ","ا"],["ى","ي"],["ة","ه"],["ؤ","و"],["ئ","ي"]].forEach(([a,b])=>{s=s.split(a).join(b)});return s.replace(/[^\u0621-\u064A]/g,"")}
quranAdhkar=function(t){const q=nA(t).replace(/[\u0627\u0621]/g,"");if(q.length<10)return null;return QADH[q.slice(0,40)+"|"+q.length]||null};
const CW=["ثلاثمراتوالثالثهيجهربهاويمدبهاصوته","مايهمرهفياليوم","مايهمره","ثلاثمرات","عشرمرات","سبعمرات","اربعمرات","ثلاثا","مرتين"];
function nK(t){let q=nA(String(t).replace(/\([^)]*\)/g," "));CW.forEach(w=>{q=q.split(w).join("")});return q}
humanFile=function(t){if(!AUD.length)return null;const q=nK(t);if(q.length<6)return null;let best=null;for(const[k,f]of AUD){let ok=false;if(k===q)ok=true;else if(q.length>=30&&k.slice(0,30)===q.slice(0,30)&&q.length/k.length>=.6&&q.length/k.length<=1.6)ok=true;else if(q.length>=12&&k.startsWith(q)&&k.length-q.length<=Math.max(8,q.length*.15))ok=true;else if(k.length>=12&&q.startsWith(k)&&q.length<=k.length*1.25)ok=true;else if(q.length>=20){const ix=k.indexOf(q.slice(0,20));if(ix>0&&ix<=30&&Math.abs(k.length-ix-q.length)<=Math.max(10,q.length*.2))ok=true}if(ok){const dd=Math.abs(k.length-q.length);if(!best||dd<best[0])best=[dd,f]}}return best&&best[1]};
/* ---------- 8. human voice for adhkar (Hisn al-Muslim, read by Hamad al-Duraihim) ---------- */
function partsOf(t){return String(t).replace(/\([^)]*[^٠-٩0-9)\s][^)]*\)/g," ").split(/\s*[·•…﴿﴾]\s*|\s*\(\s*[٠-٩0-9]+\s*\)\s*|\s*[\n]+\s*/).map(x=>x.trim()).filter(x=>nA(x).length>=4)}
function quranPart(p){if(!window.QIDX)return null;const q=nA(p).replace(/[\u0627\u0621]/g,"");if(q.length<10)return null;let c=0;const out=[];while(c<q.length-3){const m=QIDX[q.substr(c,16)];if(!m)return null;out.push([m[0],m[1]]);c+=m[2];if(out.length>12)return null}return Math.abs(c-q.length)<=3?out:null}
function resolvePart(p){const z=nA(p);if(z==="الفاتحه")return{q:[[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7]]};if(z==="بسماللهالرحمنالرحيم")return{q:[[1,1]]};if(z.startsWith("اعوذباللهمنالشيطانالرجيم")&&z.length<=26)return{skip:1};const q=quranAdhkar(p);if(q)return{q};const f=humanFile(p);if(f)return{h:f,t:p};const qq=quranPart(p);if(qq)return{q:qq};return null}
function planOf(t){const whole=quranAdhkar(t)||quranPart(t);if(whole)return[{q:whole}];const hf=humanFile(t);if(hf)return[{h:hf,t}];const ps=partsOf(t);if(ps.length<2)return null;const out=[];for(const p of ps){const r=resolvePart(p);if(r&&r.skip)continue;if(!r){if(nA(p).length>=14)return null;continue}out.push(r)}return out.length?out:null}
window.hasHumanVoice=t=>!!planOf(t);
let SEQ=null;
function runSeq(){if(!SEQ)return;const it=SEQ.shift();if(!it){SEQ=null;return}
  if(it.h){playHuman(it.h,"");hAudio.onended=()=>{hAudio.onended=null;runSeq()}}
  else{playQueue(it.q.map(([s,a])=>({s,a})),"📖",1);const R=RECITERS[st.rec]||RECITERS[0];if(R[5]||R[6]){Q.force=2;playCur()}Q.onDone=runSeq}}
window._planOf=planOf;window._runSeq=q=>{SEQ=q.slice();runSeq()};
const _speak=speak;
speak=function(text,lang){
  if((lang||"ar")==="ar"){const q=nA(text);
    if(q.length>=12){const pl=planOf(text);
      if(pl){if(pl.length===1&&!pl[0].q)return _speak(text,lang);if(pl.length===1)return _speak(text,lang);SEQ=pl;runSeq();return true}
      /* no human recording: fall back to the phone voice */}
  }
  return _speak(text,lang)};
function hideRobot(){return;$$("[data-say]").forEach(b=>{if(b.dataset.hr)return;b.dataset.hr=1;const t=b.dataset.say||"";if(nA(t).length>=12&&!planOf(t))b.hidden=true})}

/* ---------- 9. separate reciters: verse-by-verse for reading, whole surah for listening ---------- */
const isFull=i=>{const R=RECITERS[i];return !!(R&&(R[5]||R[6])&&!R[3])};
if(st.recS==null){st.recS=st.rec;if(isFull(st.rec))st.rec=2;save()}
else if(isFull(st.rec)){st.rec=2;save()}
const FULL={0:"server13.mp3quran.net/husr",2:"server10.mp3quran.net/minsh",4:"server7.mp3quran.net/basit",5:"server11.mp3quran.net/sds",6:"server7.mp3quran.net/shur",7:"server12.mp3quran.net/maher",8:"server11.mp3quran.net/yasser",9:"server8.mp3quran.net/afs",10:"server9.mp3quran.net/hthfi",11:"server8.mp3quran.net/ayyub",13:"server7.mp3quran.net/s_gmd",14:"server11.mp3quran.net/shatri",15:"server10.mp3quran.net/ajm"};
window.fullUrl=(i,s)=>{const R=RECITERS[i];if(!R)return null;if(R[5])return R[5](s);const f=FULL[i];return f?`https://${f}/${pad(s)}.mp3`:null};
const _urlFor=urlFor;
urlFor=function(s,a,alt){if(Q.lq&&!alt&&Q.force!=null){const u=fullUrl(Q.force,s);if(u)return u}return _urlFor(s,a,alt)};
/* reading selects: only verse-by-verse reciters */
function filterRecSel(){const sel=$("#recSel");if(!sel||sel.dataset.f)return;sel.dataset.f=1;$$("option",sel).forEach(o=>{if(isFull(+o.value))o.remove()});sel.value=String(st.rec);
  const lab=sel.closest(".row");if(lab&&!lab.querySelector(".recLab"))sel.insertAdjacentHTML("beforebegin",`<span class="recLab small muted">${esc(S("recA"))}</span>`)}
function listenSel(){const sel=$("#setRec2");if(!sel||sel.dataset.f)return;sel.dataset.f=1;sel.value=String(st.recS);sel.insertAdjacentHTML("beforebegin",`<p class="small muted" style="margin:0 0 4px">${esc(S("recS"))}</p>`)}
document.addEventListener("change",e=>{if(e.target.id==="setRec2"){st.recS=+e.target.value;save();e.stopImmediatePropagation()}},true);
document.addEventListener("click",e=>{const lq=e.target.closest("[data-lq]");if(!lq||route.n!=="listenq")return;e.stopImmediatePropagation();
  const n=+lq.dataset.lq,list=Array.from({length:SURAHS[n-1][5]},(_,i)=>({s:n,a:i+1}));stopTTS();
  Q={list,i:0,rep:1,r:0,label:surahName(n),playing:true,force:st.recS,lq:!!fullUrl(st.recS,n)};playCur();fpOpen()},true);

/* ---------- 10. full-screen player ---------- */
let fpSleepT=null,fpSleepAt=0;
function fpOpen(){if($("#fpOv"))return fpPaint();document.body.insertAdjacentHTML("beforeend",`<div id="fpOv" class="fpOv" role="dialog"><div class="fpBg" aria-hidden="true">${fpArt()}</div><div class="fpIn">
  <div class="fpTop"><button class="ib fpX" id="fpMin" aria-label="minimize">⌄</button><span class="fpRec" id="fpRec"></span></div>
  <div class="fpMid"><div class="fpSur" id="fpSur"></div><div class="fpAy" id="fpAy"></div><div class="fpTr" id="fpTr"></div></div>
  <div class="fpBot"><input type="range" id="fpSeek" min="0" max="1000" value="0"><div class="fpTm"><span id="fpCur">0:00</span><span id="fpDur">0:00</span></div>
   <div class="fpCtl"><button class="ib" id="fpPrevS" aria-label="previous surah">⏮</button><button class="ib" id="fpB10" aria-label="-10">↺10</button><button class="ib" id="fpPrevA" aria-label="previous">‹</button><button class="fpPlay" id="fpPlay" aria-label="play">⏸</button><button class="ib" id="fpNextA" aria-label="next">›</button><button class="ib" id="fpF10" aria-label="+10">10↻</button><button class="ib" id="fpNextS" aria-label="next surah">⏭</button></div>
   <div class="fpOpt"><button class="chip" id="fpRep">🔁 ×${N(Q.rep||1)}</button><button class="chip" id="fpSpd">${esc(S("fpSpeed"))} ×${audio.playbackRate||1}</button><button class="chip" id="fpSlp">⏾ ${esc(S("fpSleep"))}</button><button class="chip" id="fpStop">⏹ ${esc(S("stop"))}</button></div></div>
  </div></div>`);document.body.classList.add("fpOn");fpPaint()}
function fpClose(){const o=$("#fpOv");if(o)o.remove();document.body.classList.remove("fpOn")}
function fpArt(){let g="";for(let i=0;i<7;i++)for(let j=0;j<12;j++){const x=i*60+(j%2?30:0),y=j*52;g+=`<path d="M${x} ${y-24}l${8} 16h17l-13 11 6 17-18-10-18 10 6-17-13-11h17z" fill="none" stroke="rgba(214,178,94,.13)" stroke-width="1.2"/>`}
  return `<svg viewBox="0 0 420 620" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><radialGradient id="fpg" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="#16485a"/><stop offset="1" stop-color="#06141c"/></radialGradient></defs><rect width="420" height="620" fill="url(#fpg)"/>${g}<path d="M60 620V470q150-130 300 0v150z" fill="rgba(214,178,94,.10)" stroke="rgba(214,178,94,.35)" stroke-width="2"/><path d="M110 620V500q100-85 200 0v120z" fill="none" stroke="rgba(214,178,94,.25)" stroke-width="1.5"/><circle cx="330" cy="90" r="26" fill="rgba(250,238,218,.85)"/><circle cx="342" cy="82" r="24" fill="#123a49"/></svg>`}
const fmt=t=>{t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
function fpPaint(){const o=$("#fpOv");if(!o)return;const it=Q.list[Q.i];if(!it){return}
  const R=RECITERS[Q.force!=null?Q.force:st.rec]||RECITERS[0];$("#fpRec").textContent=L(R);
  $("#fpSur").textContent=SURAHS[it.s-1][1].replace(/^سُوْرَةُ\s*/,"");
  const full=Q.full||Q.lq;const d=QC[it.s];
  if(!full&&d){$("#fpAy").innerHTML=`${qtext(d,it.a-1)} <span class="vn">${N(it.a)}</span>`;const tk=trKey();$("#fpTr").textContent=(st.tr!==0&&d[tk])?d[tk][it.a-1]:""}
  else{$("#fpAy").textContent=surahName(it.s);$("#fpTr").textContent=`${N(SURAHS[it.s-1][5])} ${S("verses")}`}
  $("#fpPlay").textContent=audio.paused?"▶":"⏸";$("#fpRep").textContent="🔁 ×"+N(Q.rep||1);
  $("#fpSpd").textContent=S("fpSpeed")+" ×"+(audio.playbackRate||1);
  $("#fpSlp").textContent="⏾ "+S("fpSleep")+(fpSleepAt?" · "+N(Math.max(0,Math.round((fpSleepAt-Date.now())/60000)))+"′":"");
  if(!d&&it)loadSurah(it.s).then(()=>fpPaint()).catch(()=>{});
}
function fpTime(){const o=$("#fpOv");if(!o)return;const du=audio.duration||0,cu=audio.currentTime||0;$("#fpCur").textContent=fmt(cu);$("#fpDur").textContent=fmt(du);const sk=$("#fpSeek");if(sk&&!sk.dataset.drag)sk.value=du?Math.round(cu/du*1000):0}
audio.addEventListener("timeupdate",fpTime);audio.addEventListener("play",fpPaint);audio.addEventListener("pause",fpPaint);audio.addEventListener("loadedmetadata",()=>{fpPaint();fpTime()});
document.addEventListener("input",e=>{if(e.target.id==="fpSeek"){e.target.dataset.drag=1;const du=audio.duration||0;if(du)$("#fpCur").textContent=fmt(du*e.target.value/1000)}});
document.addEventListener("change",e=>{if(e.target.id==="fpSeek"){const du=audio.duration||0;if(du)audio.currentTime=du*e.target.value/1000;delete e.target.dataset.drag}});
function goSurah(n){if(n<1||n>114)return;const list=Array.from({length:SURAHS[n-1][5]},(_,i)=>({s:n,a:i+1}));const f=Q.force,lq=Q.lq;stopTTS();Q={list,i:0,rep:Q.rep||1,r:0,label:surahName(n),playing:true,force:f,lq:lq&&!!fullUrl(f!=null?f:st.rec,n)};playCur();fpPaint()}
document.addEventListener("click",e=>{const t=e.target;
  if(t.closest("#abar .in span")){fpOpen();return}
  if(!t.closest("#fpOv"))return;
  if(t.closest("#fpMin")){fpClose();return}
  if(t.closest("#fpPlay")){togglePause();setTimeout(fpPaint,50);return}
  if(t.closest("#fpB10")){audio.currentTime=Math.max(0,audio.currentTime-10);return}
  if(t.closest("#fpF10")){audio.currentTime=Math.min((audio.duration||0)-0.2,audio.currentTime+10);return}
  if(t.closest("#fpNextA")){if(Q.full||Q.lq){audio.currentTime=Math.min((audio.duration||0)-0.2,audio.currentTime+30);return}if(Q.i<Q.list.length-1){Q.i++;Q.r=0;Q.playing=true;playCur();fpPaint()}return}
  if(t.closest("#fpPrevA")){if(Q.full||Q.lq){audio.currentTime=Math.max(0,audio.currentTime-30);return}if(Q.i>0){Q.i--;Q.r=0;Q.playing=true;playCur();fpPaint()}return}
  if(t.closest("#fpNextS")){const it=Q.list[Q.i];if(it)goSurah(it.s+1);return}
  if(t.closest("#fpPrevS")){const it=Q.list[Q.i];if(it)goSurah(it.s-1);return}
  if(t.closest("#fpRep")){const c=[1,3,5,10],k=c.indexOf(Q.rep||1);Q.rep=c[(k+1)%c.length];fpPaint();return}
  if(t.closest("#fpSpd")){const c=[0.75,1,1.25,1.5],k=c.indexOf(audio.playbackRate||1);audio.playbackRate=c[(k+1)%c.length];try{preA.playbackRate=audio.playbackRate}catch(_){}fpPaint();return}
  if(t.closest("#fpSlp")){const c=[0,15,30,60],cur=fpSleepAt?Math.round((fpSleepAt-Date.now())/60000):0;let k=c.findIndex(x=>x>=cur&&x>0);const nx=c[(c.indexOf(cur)>=0?c.indexOf(cur):(k<0?0:k-1))+1]||0;clearTimeout(fpSleepT);fpSleepAt=0;if(nx){fpSleepAt=Date.now()+nx*60000;fpSleepT=setTimeout(()=>{stopAudio();fpSleepAt=0;fpPaint()},nx*60000)}fpPaint();return}
  if(t.closest("#fpStop")){stopAudio();fpClose();return}
});
audio.addEventListener("playing",()=>{try{audio.playbackRate=audio.playbackRate}catch(_){}});
/* keep the chosen speed across verse files */
let _rate=1;audio.addEventListener("ratechange",()=>{_rate=audio.playbackRate});audio.addEventListener("loadstart",()=>{if(_rate!==1)setTimeout(()=>{try{audio.playbackRate=_rate}catch(_){}},0)});

/* ---------- 11. prayer times: own area or province centre ---------- */
const PROV={25:[2,3,4,5,6,7,9,10,18,19,20,21,22,23,27,29],13:[17,26,28,34],8:[0,1,32],11:[12]};
const CEN={};for(const c in PROV)PROV[c].forEach(i=>CEN[i]=+c);
const CEN_NAME={Shaqlawa:13,Rawanduz:13,Choman:13,Soran:13};
function centreOf(c){if(c.kt!=null&&c.kt>=0)return CEN[c.kt];const en=L1(c.name);return CEN_NAME[en]}
function L1(n){return Array.isArray(n)?n[1]:n}
const _cityObj=cityObj;
cityObj=function(){const c=_cityObj();if(!st.ptC)return c;const ce=centreOf(c);if(ce==null)return c;return Object.assign({},c,{kt:ce,ptc:ce})};
window.provInfo=()=>{const c=_cityObj();const ce=centreOf(c);return ce==null?null:{ce,name:L([KTIMES[ce][0],KTIMES[ce][1],KTIMES[ce][2]])}};
function ptChips(){if(route.n!=="prayer")return;const w=$("#app main .wrap");if(!w||$("#ptCh"))return;const pi=provInfo();if(!pi)return;
  w.insertAdjacentHTML("afterbegin",`<div class="chips" id="ptCh"><button class="chip" data-ptc="0" aria-pressed="${!st.ptC}">📍 ${esc(S("ptOwn"))}</button><button class="chip" data-ptc="1" aria-pressed="${!!st.ptC}">🏛 ${esc(S("ptCen").replace("{p}",pi.name))}</button></div>${st.ptC?`<p class="small muted" style="margin:-4px 0 6px">${esc(S("ptUsing").replace("{p}",pi.name))}</p>`:""}`)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-ptc]");if(!b)return;st.ptC=b.dataset.ptc==="1";save();try{adhanSchedule()}catch(_){}render()});

/* ---------- after every render ---------- */
const _render=render;
render=function(){const r=_render.apply(this,arguments);setTimeout(()=>{try{mushafNav()}catch(_){}try{filterRecSel()}catch(_){}try{listenSel()}catch(_){}try{ptChips()}catch(_){}try{asFloat()}catch(_){}bigLoad();hideRobot()},0);setTimeout(()=>{try{mushafNav();filterRecSel();ptChips()}catch(_){}},700);return r};
setInterval(()=>{try{mushafNav();filterRecSel();listenSel();ptChips()}catch(_){}},1500);

/* styles */
document.head.insertAdjacentHTML("beforeend",`<style>
.bigLd{display:flex;flex-direction:column;align-items:center;gap:10px;margin:28px auto;padding:22px 18px;max-width:320px;border-radius:18px;background:var(--card,#fff);border:1px solid var(--line,#ddd);text-align:center;font-size:19px}
.bigLd b{font-size:20px}
.ldSpin{width:44px;height:44px;border-radius:50%;border:5px solid rgba(201,162,75,.25);border-top-color:var(--gold,#c9a24b);animation:ldS 0.9s linear infinite}
@keyframes ldS{to{transform:rotate(360deg)}}
.ldSlow{font-size:15px;opacity:.85}
.pNav{display:flex;align-items:center;justify-content:center;gap:14px}
.mpBig{width:52px;height:52px;font-size:30px;line-height:1;border-radius:50%}
.mFrame.flipL{animation:flL .14s ease-in}.mFrame.flipR{animation:flR .14s ease-in}
@keyframes flL{to{transform:translateX(30px);opacity:.4}}@keyframes flR{to{transform:translateX(-30px);opacity:.4}}
.asF{position:fixed;z-index:60;left:50%;transform:translateX(-50%);bottom:calc(150px + env(safe-area-inset-bottom,0px));background:rgba(15,40,48,.92);color:#fff;border-radius:30px;padding:6px 8px;box-shadow:0 4px 16px rgba(0,0,0,.3);display:flex;align-items:center}
.asF .asFull{display:flex;align-items:center;gap:4px}.asF button{background:none;border:0;color:#fff;font-size:22px;min-width:42px;min-height:42px;border-radius:50%}
.asF b{min-width:22px;text-align:center;font-size:16px}
.asF .asMini{display:none}.asF.mini{padding:4px}.asF.mini .asFull{display:none}.asF.mini .asMini{display:block;opacity:.85}
.bmBtns{flex-wrap:wrap;gap:6px}.bmNote{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(201,162,75,.12)}.bmNote p{margin:4px 0 0;white-space:pre-wrap}.bmEd{width:100%;margin:6px 0;font:inherit}
.bmEmpty{text-align:center;padding:26px 16px;font-size:17px}
.undoT{position:fixed;z-index:70;left:50%;transform:translateX(-50%);bottom:calc(150px + env(safe-area-inset-bottom,0px));background:#1d2a30;color:#fff;border-radius:14px;padding:8px 10px 8px 16px;display:flex;gap:12px;align-items:center;box-shadow:0 4px 16px rgba(0,0,0,.3)}.undoT .btn{color:#f2c14e;border-color:#f2c14e}
.recLab{flex-basis:100%}
.fpOv{position:fixed;inset:0;z-index:90;color:#f4ecd8;display:flex}
.fpBg{position:absolute;inset:0}.fpBg svg{display:block}
.fpIn{position:relative;flex:1;display:flex;flex-direction:column;padding:calc(12px + env(safe-area-inset-top,0px)) 18px calc(18px + env(safe-area-inset-bottom,0px));max-width:560px;margin:0 auto;width:100%}
.fpTop{display:flex;align-items:center;gap:10px}.fpX{color:#f4ecd8;font-size:26px;background:rgba(255,255,255,.08)}.fpRec{font-size:15px;opacity:.9}
.fpMid{flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center;gap:14px;overflow:auto;padding:10px 0}
.fpSur{font-family:'KFGQPC Hafs','Amiri',serif;font-size:42px;color:#e8c77a}
.fpAy{font-family:'KFGQPC Hafs','Amiri',serif;font-size:27px;line-height:2;direction:rtl}.fpAy .vn{font-size:16px;opacity:.8}
.fpTr{font-size:16px;opacity:.85;line-height:1.7}
.fpBot input[type=range]{width:100%;accent-color:#e8c77a}.fpTm{display:flex;justify-content:space-between;font-size:13px;opacity:.85;direction:ltr}
.fpCtl{display:flex;justify-content:space-between;align-items:center;margin:10px 0;direction:ltr}.fpCtl .ib{color:#f4ecd8;background:rgba(255,255,255,.08);font-size:18px;min-width:44px;min-height:44px}
.fpPlay{width:72px;height:72px;border-radius:50%;border:0;background:#e8c77a;color:#0b2530;font-size:30px}
.fpOpt{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.fpOpt .chip{background:rgba(255,255,255,.1);color:#f4ecd8;border-color:rgba(232,199,122,.4)}
body.fpOn #abar{display:none}
#abar .in span{cursor:pointer;text-decoration:underline dotted rgba(127,127,127,.6)}
</style>`);
})();

/* ===================== prayer figure, redrawn (man / woman) ===================== */
(function(){
Object.assign(POSE.takbir,{e:[110,70],w:[106,42]});
Object.assign(POSE.qiyam,{e:[96,96],w:[112,84]});
Object.assign(POSE.ruku,{h:[160,110],n:[142,110],hp:[92,112],k:[98,150],f:[96,186],s:[138,112],e:[114,130],w:[104,148]});
Object.assign(POSE.sujud,{h:[152,176],n:[134,164],hp:[78,142],k:[100,184],f:[50,182],s:[130,162],e:[128,172],w:[144,184]});
Object.assign(POSE.jalsa,{w:[116,160],e:[96,138]});Object.assign(POSE.tashahhud,{w:[116,160],e:[96,138]});
Object.assign(POSE.salamR,{w:[116,160],e:[96,138]});Object.assign(POSE.salamL,{w:[116,160],e:[96,138]});
const C={robe:"#fbf8f1",robe2:"#e9e2d3",ol:"#8f8472",sk:"#d9a77c",sk2:"#b9875f",cap:"#ffffff",beard:"#4a3a2c",hij:"#3d6e7a",hij2:"#2f5761",dress:"#6c8f99",dress2:"#55767f"};
const tap=(a,b,w1,w2,c,o)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;return `<path d="M${a[0]+nx*w1} ${a[1]+ny*w1}L${b[0]+nx*w2} ${b[1]+ny*w2}A${w2} ${w2} 0 0 1 ${b[0]-nx*w2} ${b[1]-ny*w2}L${a[0]-nx*w1} ${a[1]-ny*w1}A${w1} ${w1} 0 0 1 ${a[0]+nx*w1} ${a[1]+ny*w1}Z" fill="${c}" stroke="${o}" stroke-width="1.4" stroke-linejoin="round"/>`};
const mid=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
window._poseKey=null;
drawFig=function(p){
  const fem=st.pFig==="f";const R=fem?C.dress:C.robe,R2=fem?C.dress2:C.robe2,O=fem?"#3e5a61":C.ol;
  let g=`<defs><linearGradient id="pbg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3efe4"/><stop offset="1" stop-color="#e4ddca"/></linearGradient><pattern id="rugq" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#8e2b2b"/><path d="M6 1l5 5-5 5-5-5z" fill="#d9b56a" opacity=".85"/><circle cx="6" cy="6" r="1.4" fill="#8e2b2b"/></pattern><linearGradient id="robeG" x1="0" x2="1"><stop offset="0" stop-color="${R2}"/><stop offset=".55" stop-color="${R}"/><stop offset="1" stop-color="${R2}"/></linearGradient></defs>`;
  g+=`<rect width="200" height="200" rx="16" fill="url(#pbg2)"/>`;
  /* mihrab */
  g+=`<path d="M146 188V78c0-24 15-40 30-46 15 6 30 22 30 46v110z" fill="#0e4a52" opacity=".10"/><path d="M154 188V82c0-18 10-30 22-35 12 5 22 17 22 35v106" fill="none" stroke="#b98c3e" stroke-width="2.2" opacity=".75"/><path d="M162 188V90c0-12 6-20 14-24 8 4 14 12 14 24v98" fill="none" stroke="#b98c3e" stroke-width="1" opacity=".45"/>`;
  g+=`<line x1="176" y1="6" x2="176" y2="26" stroke="#b98c3e" stroke-width="1.5"/><path d="M167 26h18l-3 11h-12z" fill="#e2b85c"/><circle cx="176" cy="42" r="3.4" fill="#f6d77a"/>`;
  /* rug */
  g+=`<rect x="10" y="186" width="176" height="11" rx="2" fill="url(#rugq)" stroke="#d9b56a" stroke-width="1.5"/>`;
  g+=`<ellipse cx="${(p.hp[0]+p.f[0])/2+6}" cy="187" rx="40" ry="3.2" fill="#000" opacity=".13"/>`;
  const shin=p.kneel?[p.f[0]+10,p.f[1]-1]:p.f;
  const L2=(a,b,w,c)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const limb=(a,b,w,c)=>L2(a,b,w+3,O)+L2(a,b,w,c);
  /* foot */
  if(p.kneel){g+=`<path d="M${p.f[0]-14} ${p.f[1]}q2-9 12-9l14 1-2 8z" fill="${C.sk}" stroke="${C.sk2}" stroke-width="1"/>`}
  else g+=`<path d="M${p.f[0]-6} ${p.f[1]}q0-8 8-8l12 3q4 3 2 5z" fill="${C.sk}" stroke="${C.sk2}" stroke-width="1"/>`;
  /* legs */
  const up0=!p.kneel&&Math.abs(p.n[0]-p.hp[0])<20;
  if(!up0)g+=limb(p.hp,p.k,22,R2)+limb(p.k,shin,17,R2);
  /* torso */
  const nk=mid(p.n,p.h,0.35);
  g+=limb(p.hp,p.n,30,R)+L2(mid(p.hp,p.n,.1),mid(p.hp,p.n,.9),10,R2);
  /* long robe when upright */
  const up=!p.kneel&&Math.abs(p.n[0]-p.hp[0])<20;
  if(up)g+=`<path d="M${p.hp[0]-16} ${p.hp[1]-10}L${p.f[0]-17} ${p.f[1]-6}Q${p.f[0]} ${p.f[1]-1} ${p.f[0]+18} ${p.f[1]-6}L${p.hp[0]+16} ${p.hp[1]-10}Z" fill="url(#robeG)" stroke="${O}" stroke-width="1.5" stroke-linejoin="round"/><path d="M${p.hp[0]-3} ${p.hp[1]}L${p.f[0]-5} ${p.f[1]-9}M${p.hp[0]+6} ${p.hp[1]+2}L${p.f[0]+8} ${p.f[1]-9}" stroke="${O}" stroke-width=".8" opacity=".35"/>`;
  else if(p.kneel)g+=`<path d="M${p.hp[0]-14} ${p.hp[1]+8}Q${(p.hp[0]+p.k[0])/2} ${p.k[1]+5} ${p.k[0]+10} ${p.k[1]}L${p.k[0]+8} ${p.k[1]-16}Q${(p.hp[0]+p.k[0])/2} ${p.hp[1]-2} ${p.hp[0]+10} ${p.hp[1]-12}Z" fill="url(#robeG)" stroke="${O}" stroke-width="1.4" stroke-linejoin="round"/>`;
  /* neck */
  g+=L2(p.n,nk,9,C.sk);
  /* arm */
  g+=limb(p.s,p.e,12,R)+limb(p.e,p.w,10,R);
  /* hand */
  g+=`<ellipse cx="${p.w[0]}" cy="${p.w[1]}" rx="6.5" ry="5" fill="${C.sk}" stroke="${C.sk2}" stroke-width="1" transform="rotate(${(Math.atan2(p.w[1]-p.e[1],p.w[0]-p.e[0])*180/Math.PI).toFixed(0)} ${p.w[0]} ${p.w[1]})"/>`;
  if(p.finger)g+=`<line x1="${p.w[0]+2}" y1="${p.w[1]-2}" x2="${p.w[0]+9}" y2="${p.w[1]-13}" stroke="${C.sk}" stroke-width="3.4" stroke-linecap="round"/>`;
  /* head */
  const ang=Math.atan2(p.h[0]-p.n[0],-(p.h[1]-p.n[1]))*180/Math.PI,tr=p.turn||0,h=p.h;
  g+=`<g transform="rotate(${ang.toFixed(1)} ${h[0]} ${h[1]})">`;
  if(fem){g+=`<path d="M${h[0]-15} ${h[1]+2}a15 16 0 0 1 30 0l4 24h-38z" fill="${C.hij}" stroke="${C.hij2}" stroke-width="1.3"/><ellipse cx="${h[0]+3+tr*3}" cy="${h[1]+2}" rx="9" ry="10.5" fill="${C.sk}"/><path d="M${h[0]-8+tr*3} ${h[1]-7}q11-7 22 0" fill="none" stroke="${C.hij2}" stroke-width="3"/>`}
  else{g+=`<ellipse cx="${h[0]}" cy="${h[1]}" rx="12.5" ry="13.5" fill="${C.sk}" stroke="${C.sk2}" stroke-width="1"/><path d="M${h[0]-12.5} ${h[1]-2}a12.5 12.5 0 0 1 25 0z" fill="${C.cap}" stroke="${C.ol}" stroke-width="1"/><path d="M${h[0]-7+tr*3} ${h[1]+6}q8 13 17 1q-2 7-9 8q-6-1-8-9z" fill="${C.beard}" opacity=".85"/>`}
  g+=`<circle cx="${h[0]+5+tr*4}" cy="${h[1]+1}" r="1.5" fill="#2b1f15"/></g>`;
  if(tr)g+=`<path d="M${h[0]+tr*24} ${h[1]-6}q${tr*10} 7 0 14" fill="none" stroke="#b98c3e" stroke-width="3" stroke-linecap="round"/>`;
  /* teaching hints */
  const k=window._poseKey,gold="#d18f1c";
  if(k==="takbir")g+=`<circle cx="${p.w[0]}" cy="${p.w[1]}" r="11" fill="none" stroke="${gold}" stroke-width="2" stroke-dasharray="3 3"/>`;
  if(k==="qiyam")g+=`<circle cx="${p.w[0]-2}" cy="${p.w[1]}" r="11" fill="none" stroke="${gold}" stroke-width="2" stroke-dasharray="3 3"/>`;
  if(k==="ruku")g+=`<line x1="${p.hp[0]-6}" y1="${p.hp[1]-17}" x2="${p.h[0]+4}" y2="${p.hp[1]-17}" stroke="${gold}" stroke-width="2" stroke-dasharray="5 4"/>`;
  if(k==="sujud")[[p.h[0]+6,p.h[1]+12],[p.w[0],p.w[1]+2],[p.k[0],p.k[1]+2],[p.f[0]-10,p.f[1]+1]].forEach(([x,y])=>{g+=`<circle cx="${x}" cy="${y}" r="5" fill="${gold}" opacity=".85"/>`});
  if(k==="tashahhud")g+=`<circle cx="${p.w[0]+9}" cy="${p.w[1]-13}" r="7" fill="none" stroke="${gold}" stroke-width="2" stroke-dasharray="3 3"/>`;
  return `<svg viewBox="0 0 200 200" role="img">${g}</svg>`};
/* remember which pose is shown (for the hint marks) + man / woman switch */
const _ap=animPose;animPose=function(id){window._poseKey=id;return _ap(id)};
const _vl=VIEWS.learn;VIEWS.learn=()=>{_vl();const pb=$("#poseBox");if(pb&&!$("#pFigCh"))pb.insertAdjacentHTML("afterend",`<div class="chips" id="pFigCh" style="justify-content:center"><button class="chip" data-pfig="m" aria-pressed="${st.pFig!=="f"}">🧔</button><button class="chip" data-pfig="f" aria-pressed="${st.pFig==="f"}">🧕</button></div>`)};
document.addEventListener("click",e=>{const b=e.target.closest("[data-pfig]");if(!b)return;st.pFig=b.dataset.pfig;save();window._lp=null;render()});
})();
/* first run in another language: repaint once all language packs are loaded */
setTimeout(()=>{try{if(st.langAuto){st.langAuto=0;save();render()}}catch(_){}},60);
/* speaker buttons: show when a human / reciter recording exists, otherwise when the phone has a voice */
try{hideNoAudio=function(){try{const okAr=ttsHas("ar");document.querySelectorAll("button.ib[data-say],.chip[data-say]").forEach(b=>{const lg=b.dataset.kl||"ar";const t=b.dataset.say||"";let real=false;if(lg==="ar"){try{real=!!window.hasHumanVoice(t)}catch(e){}}b.hidden=!(real||(lg==="ar"?okAr:ttsHas(lg)))})}catch(e){}}}catch(_){}
