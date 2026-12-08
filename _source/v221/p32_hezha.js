/* v2.21 — Hezha Nawroz: 59 full surahs inside the app (with his permission) */
(function(){
const HZ=[2,4,5,6,7,8,9,10,11,12,14,15,18,19,20,21,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,42,44,45,46,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,68,69,75,82,86];
const set=new Set(HZ);window.HZ_HAS=s=>set.has(+s);
const hzI=()=>RECITERS.findIndex(r=>r[6]==="yt");
const css=document.createElement("style");css.textContent=`
.hzGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;text-align:start}
.hzS{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:var(--card,#fff);border:1px solid var(--line,#e3e8ea);font:inherit;color:inherit;cursor:pointer;min-width:0}
.hzS .n{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--acc,#0e4a52);color:#fff;font-size:12px}
.hzS .t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}
.hzS.yt .n{background:#c4302b}
.hzHead{font-weight:700;margin:14px 0 6px;text-align:start}`;document.head.appendChild(css);
const nm=s=>{try{return surahName(s)}catch(e){return SURAHS[s-1][1]}};
VIEWS.hezha=()=>{const inApp=HZ.map(s=>`<button class="hzS" data-hzp="${s}"><span class="n">${N(s)}</span><span class="t">${esc(nm(s))}</span></button>`).join("");
 return page(S("hezha"),`<div class="stack" style="text-align:center"><div style="font-size:56px">🎙️</div><p>${S("hezhaSub")}</p>
 <div class="hzHead">▶ ${S("hzInApp")} (${N(HZ.length)})</div><div class="hzGrid">${inApp}</div>
 <button class="btn big" data-url="${HEZHA_YT}" style="width:100%;margin-top:14px">▶ ${S("hezhaOpen")}</button><p class="small muted">${S("hzRest")}</p></div>`)};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-hzp]");if(!b)return;e.stopImmediatePropagation();
 const n=+b.dataset.hzp,k=hzI();if(k<0)return;const list=Array.from({length:SURAHS[n-1][5]},(_,i)=>({s:n,a:i+1}));stopTTS();
 Q={list,i:0,rep:1,r:0,label:nm(n),playing:true,force:k,lq:true};playCur();try{fpOpen()}catch(_){}},true);
const T={hzInApp:["گوێگرتن لەناو ئەپەکەدا","Listen inside the app","الاستماع داخل التطبيق","گوهداری د ناڤ ئەپێدا","Dengarkan di aplikasi","অ্যাপের ভেতরে শুনুন","Uygulama içinde dinle","گوش دادن در برنامه","Écouter dans l'app","在应用内收听","Saurara a cikin manhaja","Escuchar en la app","In der App anhören","ऐप में सुनें","Ouvir no app","Ka dhageyso app-ka gudihiisa","Ilova ichida tinglash","Gbọ́ nínú áàpù","செயலியில் கேளுங்கள்","Slušaj u aplikaciji","Dëgjo në aplikacion"],
hzRest:["سورەتەکانی تر لە کەناڵی فەرمیی یوتیوبی مامۆستا هێژا دەکرێنەوە.","Other surahs open on his official YouTube channel.","تُفتح بقية السور من قناته الرسمية على يوتيوب.","سوورەتێن دی ل کەناڵێ وی یێ فەرمی ل یوتیوبێ ڤەدبن.","Surah lainnya dibuka di kanal YouTube resminya.","অন্যান্য সূরা তাঁর অফিসিয়াল ইউটিউব চ্যানেলে খোলে।","Diğer sureler resmi YouTube kanalında açılır.","سوره‌های دیگر در کانال رسمی یوتیوب او باز می‌شوند.","Les autres sourates s'ouvrent sur sa chaîne YouTube officielle.","其他章节在他的官方 YouTube 频道打开。","Sauran surori suna buɗewa a tasharsa ta YouTube.","Las demás suras se abren en su canal oficial de YouTube.","Weitere Suren öffnen sich auf seinem offiziellen YouTube-Kanal.","अन्य सूरह उनके आधिकारिक YouTube चैनल पर खुलती हैं।","As outras suratas abrem no canal oficial dele no YouTube.","Suuradaha kale waxay ka furmaan kanaalkiisa YouTube.","Boshqa suralar uning rasmiy YouTube kanalida ochiladi.","Àwọn sùúrà yòókù ń ṣí lórí ìkànnì YouTube rẹ̀.","மற்ற சூராக்கள் அவரது YouTube சேனலில் திறக்கும்.","Ostale sure otvaraju se na njegovom YouTube kanalu.","Suret e tjera hapen në kanalin e tij zyrtar në YouTube."]};
const LG=["ku","en","ar","bad","id","bn","tr","fa","fr","zh","ha","es","de","hi","pt","so","uz","yo","ta","bs","sq"];
for(const k in T){UI[k]=[T[k][0],T[k][1],T[k][2]];LG.forEach((l,i)=>{if(i<3)return;XL[l]=XL[l]||{};XL[l][k]=T[k][i]})}
})();
