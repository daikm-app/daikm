/* v2.21 — C14: one smart link for everyone. Android → Google Play, iPhone → App Store (web version until Apple approves). */
(function(){
const GET_URL="https://daikm-app.github.io/daikm/get/";
const IOS_URL="https://apps.apple.com/app/id6843467354";
window.GET_URL=GET_URL;
const isIOSApp=()=>!!(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.noor);
const isIOS=()=>isIOSApp()||/iPhone|iPad|iPod/.test(navigator.userAgent||"");
VIEWS.shareapp=()=>{let svg="";try{const q=qrcode(0,"M");q.addData(GET_URL);q.make();svg=q.createSvgTag({cellSize:5,margin:2,scalable:true})}catch(e){}
 page(S("shareApp"),`<div class="stack" style="text-align:center"><p>${S("shareAppD")}</p><div class="qrBox">${svg}</div>
 <p class="small" style="margin:4px 0 0">🤖 Android · 🍎 iPhone</p>
 <p class="small muted" style="direction:ltr;word-break:break-all;user-select:all">${GET_URL}</p>
 <button class="btn" id="invF">🤝 ${S("invite")}</button><button class="btn ghost" id="shLink">⤴ ${S("shareLink")}</button><button class="btn ghost" id="cpLink">📋 ${S("cpLinkT")}</button></div>`)};
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
 if(t.closest("#invF")){e.stopImmediatePropagation();shareText(S("inviteMsg")+"\n"+GET_URL);return}
 if(t.closest("#shLink")){e.stopImmediatePropagation();shareText(S("app")+" — "+S("sub")+"\n"+GET_URL);return}
 if(t.closest("#cpLink")){e.stopImmediatePropagation();try{navigator.clipboard.writeText(GET_URL).then(()=>toast(S("copied")),()=>toast(GET_URL))}catch(_){toast(GET_URL)}return}
 /* on iPhone, rating / update go to the App Store, never to Google Play */
 const a=t.closest("#rateGo,#updGo,#updNowB");if(a&&isIOS()){e.preventDefault();e.stopImmediatePropagation();try{openUrl(IOS_URL)}catch(_){location.href=IOS_URL}return}
},true);
/* every shared verse, hadith or dhikr carries the smart link at the end */
const _st=shareText;shareText=function(t){t=String(t||"");if(t.indexOf("http")<0)t+="\n"+GET_URL;return _st.call(this,t)};
const T={cpLinkT:["کۆپیکردنی لینک","Copy link","نسخ الرابط","کۆپیکرنا لینکێ","Salin tautan","লিংক কপি করুন","Bağlantıyı kopyala","کپی پیوند","Copier le lien","复制链接","Kwafi mahaɗi","Copiar enlace","Link kopieren","लिंक कॉपी करें","Copiar link","Koobi xiriirka","Havolani nusxalash","Ṣàdàkọ ìjápọ̀","இணைப்பை நகலெடு","Kopiraj link","Kopjo lidhjen"]};
const LG=["ku","en","ar","bad","id","bn","tr","fa","fr","zh","ha","es","de","hi","pt","so","uz","yo","ta","bs","sq"];
for(const k in T){UI[k]=[T[k][0],T[k][1],T[k][2]];LG.forEach((l,i)=>{if(i<3)return;XL[l]=XL[l]||{};XL[l][k]=T[k][i]})}
})();
