/* فێربوونی نوێژ بە پیاوی جووڵاو — پلەیەر */
(function(){
const FAT="بِسْمِ اللّٰهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ";
const TASH="التَّحِيَّاتُ لِلّٰهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللّٰهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللّٰهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ";
const SALW="اللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللّٰهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ";
const OPEN="سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَٰهَ غَيْرُكَ";
const R="سُبْحَانَ رَبِّيَ الْعَظِيمِ",SJ="سُبْحَانَ رَبِّيَ الْأَعْلَى",IT="سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ ۝ رَبَّنَا وَلَكَ الْحَمْدُ",JL="رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي",AK="اللّٰهُ أَكْبَرُ";
/* [pose, rak'ah, title, arabic, kurdish, via-pose] */
const ST=[
["stand",1,"ڕاوەستان و نیەت","","ڕوو لە قیبلە ڕاوەستە. لە دڵدا نیەتی ئەو نوێژە بهێنە کە دەیکەیت — پێویست ناکات بە دەم بیڵێیت."],
["takbir",1,"تەکبیری دەستپێک",AK,"هەردوو دەست بەرز بکەرەوە بۆ ئاستی گوێ یان شان، لەپی دەست بەرەو قیبلە، و بڵێ: اللّٰه أكبر. (پێش ئەمە لە دڵدا نیەت بهێنە)"],
["qiyam",1,"دوعای دەستپێک",OPEN,"دەستی ڕاست بخەرە سەر دەستی چەپ لەسەر سنگ، و سەیری شوێنی سوجدە بکە."],
["qiyam",1,"سورەتی فاتیحە",FAT,"فاتیحە بخوێنە و لە کۆتاییدا بڵێ «آمين»، پاشان سورەتێکی کورت بخوێنە."],
["ruku",1,"ڕکووع",R+" (٣ جار)","بە «اللّٰه أكبر» بچەمێوە، دەست لەسەر ئەژنۆ، پشت و سەر ڕاست و یەکسان بن."],
["stand",1,"هەستانەوە لە ڕکووع",IT,"ڕاست بەرەوە و تۆزێک ئارام بە."],
["sujud",1,"سوجدەی یەکەم",SJ+" (٣ جار)","بە «اللّٰه أكبر» بچۆ سوجدە: نێوچەوان و لووت، دوو لەپ، دوو ئەژنۆ و پەنجەی هەردوو پێ لەسەر زەوی بن. ئانیشک لە زەوی بەرز بێت.","kneel"],
["sit",1,"دانیشتن لە نێوان دوو سوجدەدا",JL,"بە «اللّٰه أكبر» دابنیشە، لەسەر پێی چەپ، پێی ڕاست ڕاوەستاو بێت."],
["sujud",1,"سوجدەی دووەم",SJ+" (٣ جار)","بە «اللّٰه أكبر» جارێکی تر سوجدە ببە."],
["stand",2,"هەستان بۆ ڕکاتی دووەم",AK,"بە «اللّٰه أكبر» هەستە بۆ ڕکاتی دووەم.","kneel"],
["qiyam",2,"فاتیحە و سورەت",FAT,"وەک ڕکاتی یەکەم: فاتیحە و سورەتێکی کورت."],
["ruku",2,"ڕکووع",R+" (٣ جار)","بچەمێوە و سێ جار بیڵێ."],
["stand",2,"هەستانەوە",IT,"ڕاست بەرەوە."],
["sujud",2,"سوجدەی یەکەم",SJ+" (٣ جار)","بچۆ سوجدە.","kneel"],
["sit",2,"دانیشتن",JL,"دابنیشە."],
["sujud",2,"سوجدەی دووەم",SJ+" (٣ جار)","سوجدەی دووەم."],
["tash",2,"تەحیات",TASH,"دابنیشە و تەحیات بخوێنە. پەنجەی شایەتمانی دەستی ڕاست بەرز بکەرەوە."],
["tash",2,"صەلاواتی ئیبراهیمی",SALW,"پاشان صەلاوات بدە لەسەر پێغەمبەر ﷺ."],
["salR",2,"سەلامدانەوە بۆ لای ڕاست","السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ","سەرت بسووڕێنە بۆ لای ڕاست و بڵێ."],
["salL",2,"سەلامدانەوە بۆ لای چەپ","السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ","پاشان بۆ لای چەپ. نوێژەکەت تەواو بوو — خوا لێت وەربگرێت 🤲"]
];
const AKEY=[null,"takbir","open","fatiha","ruku","itidal","sujud","jalsa","sujud","takbir","fatiha","ruku","itidal","sujud","jalsa","sujud","tash","salaw",null,null];
let ctx=null,src=null;const BUF={};let unlocked=false;
function b64buf(u){const b=atob(u.split(",")[1]);const a=new Uint8Array(b.length);for(let k=0;k<b.length;k++)a[k]=b.charCodeAt(k);return a.buffer}
function loadBuf(k){if(BUF[k])return BUF[k];BUF[k]=new Promise((res,rej)=>{try{ctx.decodeAudioData(b64buf(PRAY_AUD[k]),res,rej)}catch(e){rej(e)}});return BUF[k]}
function unlock(){try{if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();
  const o=ctx.createBuffer(1,1,22050),s0=ctx.createBufferSource();s0.buffer=o;s0.connect(ctx.destination);s0.start(0);
  Object.keys(PRAY_AUD).forEach(k=>loadBuf(k).catch(()=>{}))}
 if(ctx.state!=="running")ctx.resume();unlocked=true}catch(e){}}
function stopAud(){try{if(src){src.onended=null;src.stop()}}catch(e){}src=null}
function playAud(k,cb){stopAud();if(!voice||!k||!ctx||!window.PRAY_AUD||!PRAY_AUD[k]){cb&&cb(false);return}
 if(ctx.state!=="running")try{ctx.resume()}catch(e){}
 loadBuf(k).then(buf=>{stopAud();const s1=ctx.createBufferSource();s1.buffer=buf;s1.playbackRate.value=slow?.88:1;s1.connect(ctx.destination);s1.onended=()=>{if(src===s1){src=null;cb&&cb(true)}};src=s1;s1.start(0)}).catch(()=>cb&&cb(false))}
const KD=n=>String(n).replace(/[0-9]/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const PS={};for(const k in POSES)PS[k]=PrayFig.solve(POSES[k]);
let curK="stand",cur=PS.stand,i=0,play=false,anim=null,holdT=null,slow=+(localStorage.getItem("pa_slow")||0),voice=+(localStorage.getItem("pa_voice")||1);
const $=s=>document.querySelector(s);
function draw(q){$("#fig").innerHTML=PrayFig.figure(q)}
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
function moveTo(target,ms,done){cancelAnimationFrame(anim);const from=cur,t0=performance.now();
 const f=now=>{const k=Math.min(1,(now-t0)/ms);cur=PrayFig.mix(from,target,ease(k));draw(cur);if(k<1)anim=requestAnimationFrame(f);else{cur=target;done&&done()}};anim=requestAnimationFrame(f)}
function maleAr(){try{const vs=speechSynthesis.getVoices().filter(v=>/^ar/i.test(v.lang));if(!vs.length)return null;
 const M=/male(?!.*female)|maged|naayf|hamed|shakir|hamdan|fahed|tarik|omar|zayd|majed|ard|arz|-ar-x-a[dz]|man\b/i,F=/female|laila|hoda|salma|zariyah|mariam|amina|fatima|sana|layla|are\b|arc\b/i;
 return vs.find(v=>M.test(v.name)&&!F.test(v.name))||vs.find(v=>!F.test(v.name))||vs[0]}catch(e){return null}}
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch(e){}
function speak(t){if(!voice||!t)return;const x=t.replace(/[۝]/g,"،").replace(/\(.*?\)/g,"").replace(/ّٰ/g,"َّ");
 try{if(window.NoorTTS){NoorTTS.stop&&NoorTTS.stop();NoorTTS.speak(x,"ar");return}}catch(e){}
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x);u.lang="ar-SA";const mv=maleAr();if(mv){u.voice=mv;u.lang=mv.lang}u.pitch=.8;u.rate=slow?.7:.85;speechSynthesis.speak(u)}catch(e){}}
function stopSpeak(){stopAud();try{window.NoorTTS?NoorTTS.stop():speechSynthesis.cancel()}catch(e){}}
function show(n,animate=true,early=false){clearTimeout(holdT);i=Math.max(0,Math.min(ST.length-1,n));const s=ST[i];
 $("#rak").textContent=s[1]===1?"ڕکاتی یەکەم":"ڕکاتی دووەم";$("#no").textContent=KD(i+1)+" / "+KD(ST.length);
 $("#tt").textContent=s[2];$("#ar").textContent=s[3];$("#ar").hidden=!s[3];$("#ku").textContent=s[4];
 $("#bar").style.width=((i+1)/ST.length*100)+"%";
 document.querySelectorAll("#dots button").forEach((b,k)=>b.setAttribute("aria-current",k===i));
 const sal=$("#sal");sal.hidden=!(s[0]==="salR"||s[0]==="salL");sal.textContent=s[0]==="salR"?"→ السَّلَامُ عَلَيْكُمْ":"السَّلَامُ عَلَيْكُمْ ←";
 const tgt=PS[s[0]],dur=slow?1700:1100;
 const nextStep=()=>{if(!play)return;if(i<ST.length-1)show(i+1);else{play=false;btn()}};
 const after=()=>{const k=AKEY[i];const timer=()=>{if(play){const hold=Math.min(20000,(slow?4500:3200)+(s[3]||"").length*(slow?95:70));holdT=setTimeout(nextStep,hold)}};
  if(k&&voice){playAud(k,ok=>{if(ok){if(play)holdT=setTimeout(nextStep,slow?1600:900)}else{speak(s[3]);timer()}})}else{speak(s[3]);timer()}};
 const LOW=new Set(["sit","tash","salR","salL","sujud","kneel"]);const via=s[5]||(LOW.has(curK)!==LOW.has(s[0])?"kneel":null);curK=s[0];
 if(!animate){cur=tgt;draw(cur);return}
 stopSpeak();
 if(early){after();if(via)moveTo(PS[via],dur*.8,()=>moveTo(tgt,dur*.9,()=>{}));else moveTo(tgt,dur,()=>{});return}
 if(via)moveTo(PS[via],dur*.8,()=>moveTo(tgt,dur*.9,after));else moveTo(tgt,dur,after)}
function btn(){$("#play").innerHTML=play?"⏸ وەستان":"▶ دەستپێکردن";$("#play").classList.toggle("on",play)}
$("#play").onclick=()=>{unlock();play=!play;btn();if(play){if(i===0||i>=ST.length-1)show(1,true,true);else show(i)}else{clearTimeout(holdT);stopSpeak()}};
$("#prev").onclick=()=>{unlock();play=false;btn();show(i-1)};
$("#next").onclick=()=>{unlock();play=false;btn();show(i+1)};
$("#slow").onclick=()=>{slow=slow?0:1;localStorage.setItem("pa_slow",slow);$("#slow").setAttribute("aria-pressed",!!slow)};
$("#voice").onclick=()=>{voice=voice?0:1;localStorage.setItem("pa_voice",voice);$("#voice").textContent=voice?"🔊 دەنگ":"🔇 بێدەنگ";if(!voice)stopSpeak()};
$("#rep").onclick=()=>{unlock();const k=AKEY[i];if(k&&voice)playAud(k,ok=>{if(!ok)speak(ST[i][3])});else speak(ST[i][3])};
$("#dots").innerHTML=ST.map((s,k)=>`<button aria-label="${k+1}"></button>`).join("");
document.querySelectorAll("#dots button").forEach((b,k)=>b.onclick=()=>{unlock();play=false;btn();show(k)});
$("#slow").setAttribute("aria-pressed",!!slow);$("#voice").textContent=voice?"🔊 دەنگ":"🔇 بێدەنگ";
$("#defs").innerHTML=PrayFig.defs;$("#rug").innerHTML=PrayFig.rug();
show(0,false);btn();
})();
