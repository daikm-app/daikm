/* v2.21 — C20 Qibla accuracy: true north (WMM-2025 declination, NOAA, public domain), smoothing, calibration hint, iPhone Safari permission */
(function(){
const WMM=[[1,0,-29351.8,0.0,12.0,0.0],[1,1,-1410.8,4545.4,9.7,-21.5],[2,0,-2556.6,0.0,-11.6,0.0],[2,1,2951.1,-3133.6,-5.2,-27.7],[2,2,1649.3,-815.1,-8.0,-12.1],[3,0,1361.0,0.0,-1.3,0.0],[3,1,-2404.1,-56.6,-4.2,4.0],[3,2,1243.8,237.5,0.4,-0.3],[3,3,453.6,-549.5,-15.6,-4.1],[4,0,895.0,0.0,-1.6,0.0],[4,1,799.5,278.6,-2.4,-1.1],[4,2,55.7,-133.9,-6.0,4.1],[4,3,-281.1,212.0,5.6,1.6],[4,4,12.1,-375.6,-7.0,-4.4],[5,0,-233.2,0.0,0.6,0.0],[5,1,368.9,45.4,1.4,-0.5],[5,2,187.2,220.2,0.0,2.2],[5,3,-138.7,-122.9,0.6,0.4],[5,4,-142.0,43.0,2.2,1.7],[5,5,20.9,106.1,0.9,1.9],[6,0,64.4,0.0,-0.2,0.0],[6,1,63.8,-18.4,-0.4,0.3],[6,2,76.9,16.8,0.9,-1.6],[6,3,-115.7,48.8,1.2,-0.4],[6,4,-40.9,-59.8,-0.9,0.9],[6,5,14.9,10.9,0.3,0.7],[6,6,-60.7,72.7,0.9,0.9],[7,0,79.5,0.0,-0.0,0.0],[7,1,-77.0,-48.9,-0.1,0.6],[7,2,-8.8,-14.4,-0.1,0.5],[7,3,59.3,-1.0,0.5,-0.8],[7,4,15.8,23.4,-0.1,0.0],[7,5,2.5,-7.4,-0.8,-1.0],[7,6,-11.1,-25.1,-0.8,0.6],[7,7,14.2,-2.3,0.8,-0.2],[8,0,23.2,0.0,-0.1,0.0],[8,1,10.8,7.1,0.2,-0.2],[8,2,-17.5,-12.6,0.0,0.5],[8,3,2.0,11.4,0.5,-0.4],[8,4,-21.7,-9.7,-0.1,0.4],[8,5,16.9,12.7,0.3,-0.5],[8,6,15.0,0.7,0.2,-0.6],[8,7,-16.8,-5.2,-0.0,0.3],[8,8,0.9,3.9,0.2,0.2],[9,0,4.6,0.0,-0.0,0.0],[9,1,7.8,-24.8,-0.1,-0.3],[9,2,3.0,12.2,0.1,0.3],[9,3,-0.2,8.3,0.3,-0.3],[9,4,-2.5,-3.3,-0.3,0.3],[9,5,-13.1,-5.2,0.0,0.2],[9,6,2.4,7.2,0.3,-0.1],[9,7,8.6,-0.6,-0.1,-0.2],[9,8,-8.7,0.8,0.1,0.4],[9,9,-12.9,10.0,-0.1,0.1],[10,0,-1.3,0.0,0.1,0.0],[10,1,-6.4,3.3,0.0,0.0],[10,2,0.2,0.0,0.1,-0.0],[10,3,2.0,2.4,0.1,-0.2],[10,4,-1.0,5.3,-0.0,0.1],[10,5,-0.6,-9.1,-0.3,-0.1],[10,6,-0.9,0.4,0.0,0.1],[10,7,1.5,-4.2,-0.1,0.0],[10,8,0.9,-3.8,-0.1,-0.1],[10,9,-2.7,0.9,-0.0,0.2],[10,10,-3.9,-9.1,-0.0,-0.0],[11,0,2.9,0.0,0.0,0.0],[11,1,-1.5,0.0,-0.0,-0.0],[11,2,-2.5,2.9,0.0,0.1],[11,3,2.4,-0.6,0.0,-0.0],[11,4,-0.6,0.2,0.0,0.1],[11,5,-0.1,0.5,-0.1,-0.0],[11,6,-0.6,-0.3,0.0,-0.0],[11,7,-0.1,-1.2,-0.0,0.1],[11,8,1.1,-1.7,-0.1,-0.0],[11,9,-1.0,-2.9,-0.1,0.0],[11,10,-0.2,-1.8,-0.1,0.0],[11,11,2.6,-2.3,-0.1,0.0],[12,0,-2.0,0.0,0.0,0.0],[12,1,-0.2,-1.3,0.0,-0.0],[12,2,0.3,0.7,-0.0,0.0],[12,3,1.2,1.0,-0.0,-0.1],[12,4,-1.3,-1.4,-0.0,0.1],[12,5,0.6,-0.0,-0.0,-0.0],[12,6,0.6,0.6,0.1,-0.0],[12,7,0.5,-0.1,-0.0,-0.0],[12,8,-0.1,0.8,0.0,0.0],[12,9,-0.4,0.1,0.0,-0.0],[12,10,-0.2,-1.0,-0.1,-0.0],[12,11,-1.3,0.1,-0.0,0.0],[12,12,-0.7,0.2,-0.1,-0.1]],EPOCH=2025.0;
/* geomagnetic declination in degrees (east positive), standard WMM spherical-harmonic synthesis, degree 12, altitude 0 */
window.magDecl=function(lat,lon,date){const N=12,t=((date||new Date()).getFullYear()+((date||new Date()).getMonth())/12)-EPOCH;
 const g=[],h=[];for(let n=0;n<=N;n++){g.push(new Array(N+1).fill(0));h.push(new Array(N+1).fill(0))}
 WMM.forEach(([n,m,gn,hn,dg,dh])=>{g[n][m]=gn+t*dg;h[n][m]=hn+t*dh});
 const a=6378.137,b=6356.7523142,re=6371.2,a2=a*a,b2=b*b,rlat=lat*Math.PI/180,rlon=lon*Math.PI/180,sl=Math.sin(rlat),cl=Math.cos(rlat);
 const q=Math.sqrt(a2-(a2-b2)*sl*sl),q1=0,r2=(a2*a2-(a2*a2-b2*b2)*sl*sl)/(q*q),r=Math.sqrt(r2),d=Math.sqrt(a2*cl*cl+b2*sl*sl);
 const ca=d/r,sa=(a2-b2)*cl*sl/(r*d);/* geocentric colatitude */
 const ct=sl*ca-cl*sa,stt=cl*ca+sl*sa;
 const P=[],dP=[];for(let n=0;n<=N;n++){P.push(new Array(N+1).fill(0));dP.push(new Array(N+1).fill(0))}
 P[0][0]=1;for(let n=1;n<=N;n++)for(let m=0;m<=n;m++){
  if(n===m){P[n][m]=stt*P[n-1][m-1];dP[n][m]=stt*dP[n-1][m-1]+ct*P[n-1][m-1]}
  else{const k=n>1?((n-1)*(n-1)-m*m)/((2*n-1)*(2*n-3)):0;P[n][m]=ct*P[n-1][m]-(n>1?k*P[n-2][m]:0);dP[n][m]=ct*dP[n-1][m]-stt*P[n-1][m]-(n>1?k*dP[n-2][m]:0)}}
 /* Schmidt normalisation */
 const Sn=[];for(let n=0;n<=N;n++)Sn.push(new Array(N+1).fill(0));Sn[0][0]=1;
 for(let n=1;n<=N;n++){Sn[n][0]=Sn[n-1][0]*(2*n-1)/n;for(let m=1;m<=n;m++)Sn[n][m]=Sn[n][m-1]*Math.sqrt((n-m+1)*(m===1?2:1)/(n+m))}
 let X=0,Y=0,ar=re/r,arn=ar*ar;
 for(let n=1;n<=N;n++){arn*=ar;for(let m=0;m<=n;m++){const cm=Math.cos(m*rlon),sm=Math.sin(m*rlon),gg=g[n][m]*Sn[n][m],hh=h[n][m]*Sn[n][m];
  X+=arn*(gg*cm+hh*sm)*dP[n][m];
  if(stt>1e-9)Y+=arn*m*(gg*sm-hh*cm)*P[n][m]/stt}}
 /* rotate to geodetic */
 const Xg=X*ca-0*sa;/* Z not needed for declination; X rotation needs Z, include it */
 let Z=0;arn=ar*ar;for(let n=1;n<=N;n++){arn*=ar;for(let m=0;m<=n;m++){const cm=Math.cos(m*rlon),sm=Math.sin(m*rlon);Z-=arn*(n+1)*(g[n][m]*Sn[n][m]*cm+h[n][m]*Sn[n][m]*sm)*P[n][m]}}
 const Xd=X*ca-Z*sa;return Math.atan2(Y,Xd)*180/Math.PI};
})();
(function(){
const isIOSApp=()=>!!(window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.noor);
let sx=null,sy=null,lastDraw=0,jit=[],raw=null;
function decl(){try{const c=cityObj();return magDecl(c.lat,c.lon,new Date())}catch(_){return 0}}
let D=0,Dt=0;function getD(){const n=Date.now();if(n-Dt>60000){D=decl();Dt=n}return D}
function scr(){try{return (screen.orientation&&screen.orientation.angle)||window.orientation||0}catch(_){return 0}}
/* push one raw heading (degrees from TRUE north) through a circular low-pass filter */
function feed(h){if(h==null||isNaN(h))return;raw=h;const r=h*Math.PI/180,x=Math.cos(r),y=Math.sin(r);
 if(sx==null){sx=x;sy=y}else{const k=.18;sx+=k*(x-sx);sy+=k*(y-sy)}
 jit.push(h);if(jit.length>25)jit.shift();
 const now=performance.now();if(now-lastDraw<60)return;lastDraw=now;
 heading=(Math.atan2(sy,sx)*180/Math.PI+360)%360;updateDial()}
/* how unsteady the sensor is (circular spread of last readings) → calibration hint */
function unsteady(){if(jit.length<15)return false;let x=0,y=0;jit.forEach(h=>{x+=Math.cos(h*Math.PI/180);y+=Math.sin(h*Math.PI/180)});const R=Math.hypot(x,y)/jit.length;return R<.93}
window.onNativeHeading=h=>{headingSrc="native";
 /* iPhone app already sends TRUE north; Android sends MAGNETIC north */
 feed(isIOSApp()?+h:+h+getD())};
onOrient=function(e){if(headingSrc==="native")return;let h=null;
 if(e.webkitCompassHeading!=null)h=e.webkitCompassHeading+getD();
 else if(e.absolute&&e.alpha!=null)h=360-e.alpha+scr()+getD();
 if(h!=null){headingSrc="web";feed((h%360+360)%360)}};
const _upd=updateDial;updateDial=function(){_upd();const m=$("#qMsg");if(!m)return;
 let tip=$("#qTip");if(!tip){m.insertAdjacentHTML("afterend",`<p class="small" id="qTip" style="text-align:center;margin:6px 0 0"></p>`);tip=$("#qTip")}
 const bad=unsteady();tip.textContent=bad?"∞ "+S("qCal"):S("qTrue");tip.style.color=bad?"var(--bad,#c0473d)":"";tip.style.opacity=bad?1:.7};
/* iPhone Safari (web version) needs a tap to allow the compass */
const _q=VIEWS.qibla;VIEWS.qibla=function(){sx=sy=null;jit=[];const r=_q.apply(this,arguments);
 try{if(!isIOSApp()&&window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==="function"&&!$("#qPerm")){
  $("#qMsg").insertAdjacentHTML("beforebegin",`<button class="btn" id="qPerm" style="margin:8px auto">🧭 ${S("qAllow")}</button>`);
  $("#qPerm").onclick=()=>DeviceOrientationEvent.requestPermission().then(s=>{if(s==="granted"){$("#qPerm").remove();startCompass()}}).catch(()=>{})}}catch(_){}
 return r};
const T={qCal:["قیبلەنما ڕێک نییە: مۆبایلەکە بە شێوەی ژمارە ٨ لە هەوادا چەند جارێک بجووڵێنە، و لە ئاسن و موگناتیس و کەیسی موگناتیسی دووری بخەرەوە.","Compass unsteady: move the phone in a figure 8 a few times, away from metal, magnets and magnetic cases.","البوصلة غير مستقرة: حرّك الهاتف على شكل رقم 8 عدة مرات بعيدًا عن المعادن والمغناطيس والأغطية المغناطيسية.","قیبلەنما نە ڕێکە: مۆبایلێ ب شێوێ ژمارە ٨ چەند جاران بلڤینە، و ژ ئاسن و موگناتیسێ دوور بێخە.","Kompas tidak stabil: gerakkan ponsel membentuk angka 8 beberapa kali, jauh dari logam, magnet, dan casing magnetik.","কম্পাস অস্থির: ফোনটি কয়েকবার ৮-এর মতো ঘোরান, ধাতু, চুম্বক ও চুম্বকযুক্ত কভার থেকে দূরে।","Pusula kararsız: telefonu birkaç kez 8 şeklinde hareket ettirin; metal, mıknatıs ve mıknatıslı kılıflardan uzak tutun.","قطب‌نما ناپایدار است: گوشی را چند بار به شکل عدد ۸ حرکت دهید، دور از فلز، آهنربا و قاب مغناطیسی.","Boussole instable : faites un 8 avec le téléphone plusieurs fois, loin du métal, des aimants et des étuis magnétiques.","指南针不稳定：将手机做几次8字形运动，远离金属、磁铁和磁性手机壳。","Kompas bai tsaya ba: juya wayar kamar lamba 8 sau da yawa, nesa da ƙarfe, maganadisu da murfin maganadisu.","Brújula inestable: mueve el teléfono en forma de 8 varias veces, lejos de metales, imanes y fundas magnéticas.","Kompass unruhig: Bewege das Handy einige Male in Form einer 8, fern von Metall, Magneten und Magnethüllen.","कम्पास अस्थिर है: फ़ोन को कुछ बार 8 के आकार में घुमाएँ, धातु, चुंबक और चुंबकीय कवर से दूर।","Bússola instável: mova o telefone em forma de 8 algumas vezes, longe de metais, ímãs e capas magnéticas.","Jihaysuhu ma deggana: telefoonka u dhaqaaji sida lambarka 8 dhowr jeer, kana fogee bir, magnet iyo galal magnet leh.","Kompas beqaror: telefonni bir necha marta 8 shaklida aylantiring, metall, magnit va magnitli g'iloflardan uzoqda.","Kọ́ńpáàsì kò dúró: yí fóònù bí nọ́mbà 8 lẹ́ẹ̀mélòó kan, kúrò lọ́dọ̀ irin, mágínẹ́ẹ̀tì àti àpò mágínẹ́ẹ̀tì.","திசைகாட்டி நிலையற்றது: தொலைபேசியை சில முறை 8 வடிவில் அசைக்கவும், உலோகம், காந்தம், காந்த உறைகளிலிருந்து விலகி.","Kompas nestabilan: pomjeri telefon nekoliko puta u obliku osmice, dalje od metala, magneta i magnetnih maski.","Busulla e paqëndrueshme: lëviz telefonin disa herë në formë 8-she, larg metalit, magneteve dhe këllëfëve magnetikë."],
qTrue:["ئاراستە بە پێی باکووری ڕاستەقینە ڕاست کراوەتەوە. مۆبایلەکە ڕێک و تەخت ڕابگرە.","Corrected to true north. Hold the phone flat.","مُصحَّح إلى الشمال الحقيقي. أمسك الهاتف بشكل أفقي.","ل دویف باکوورێ ڕاستەقینە ڕاستکرییە. مۆبایلێ ب ڕێکی ڕاگرە.","Dikoreksi ke utara sejati. Pegang ponsel mendatar.","প্রকৃত উত্তরে সংশোধিত। ফোনটি সমতলে ধরুন।","Gerçek kuzeye göre düzeltildi. Telefonu düz tutun.","بر اساس شمال واقعی تصحیح شده. گوشی را افقی نگه دارید.","Corrigé vers le nord géographique. Tenez le téléphone à plat.","已校正为真北。请将手机平放。","An gyara zuwa arewa ta gaskiya. Riƙe wayar a kwance.","Corregido al norte verdadero. Sostén el teléfono en horizontal.","Auf geografischen Norden korrigiert. Handy flach halten.","सही उत्तर के अनुसार सुधारा गया। फ़ोन को सीधा समतल रखें।","Corrigido para o norte verdadeiro. Segure o telefone na horizontal.","Waxaa loo saxay waqooyiga dhabta ah. Telefoonka u qabo si siman.","Haqiqiy shimolga tuzatilgan. Telefonni tekis tuting.","A ti tún un ṣe sí àríwá òtítọ́. Di fóònù mú ní pẹrẹsẹ.","உண்மை வடக்கிற்கு திருத்தப்பட்டது. தொலைபேசியைத் தட்டையாகப் பிடிக்கவும்.","Ispravljeno na pravi sjever. Drži telefon vodoravno.","Korrigjuar në veriun e vërtetë. Mbaje telefonin horizontal."],
qAllow:["کارپێکردنی قیبلەنما","Enable compass","تفعيل البوصلة","کارپێکرنا قیبلەنمایێ","Aktifkan kompas","কম্পাস চালু করুন","Pusulayı etkinleştir","فعال‌کردن قطب‌نما","Activer la boussole","启用指南针","Kunna kompas","Activar brújula","Kompass aktivieren","कम्पास चालू करें","Ativar bússola","Shid jihaysuhu","Kompasni yoqish","Tan kọ́ńpáàsì","திசைகாட்டியை இயக்கு","Uključi kompas","Aktivizo busullën"]};
const LG=["ku","en","ar","bad","id","bn","tr","fa","fr","zh","ha","es","de","hi","pt","so","uz","yo","ta","bs","sq"];
for(const k in T){UI[k]=[T[k][0],T[k][1],T[k][2]];LG.forEach((l,i)=>{if(i<3)return;XL[l]=XL[l]||{};XL[l][k]=T[k][i]})}
})();
