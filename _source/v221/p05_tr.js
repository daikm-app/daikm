/* v2.21 UI strings — order: ku,en,ar,bad,id,bn,tr,fa,fr,zh,ha,es,de,hi,pt,so,uz,yo,ta,bs,sq */
(function(){
const LG=["ku","en","ar","bad","id","bn","tr","fa","fr","zh","ha","es","de","hi","pt","so","uz","yo","ta","bs","sq"];
const T={
tomorrowS:["سبەی","tomorrow","غدًا","سبەی","besok","আগামীকাল","yarın","فردا","demain","明天","gobe","mañana","morgen","कल","amanhã","berri","ertaga","ọ̀la","நாளை","sutra","nesër"],
searchW:["گەڕان لە ئەپەکەدا","Search the app","البحث في التطبيق","لێگەڕیان د ئەپێدا","Cari di aplikasi","অ্যাপে খুঁজুন","Uygulamada ara","جستجو در برنامه","Rechercher dans l'app","在应用中搜索","Bincika a manhajar","Buscar en la app","In der App suchen","ऐप में खोजें","Pesquisar no app","Ka raadi app-ka","Ilovada qidirish","Ṣàwárí nínú áàpù","செயலியில் தேடு","Pretraži aplikaciju","Kërko në aplikacion"],
lpRepT:["دووبارە گوێ بگرە","Listen again","استمع مرة أخرى","دووبارە گوهداری بکە","Dengar lagi","আবার শুনুন","Tekrar dinle","دوباره گوش کن","Réécouter","再听一遍","Sake saurare","Escuchar otra vez","Nochmal anhören","फिर से सुनें","Ouvir de novo","Mar kale dhageyso","Qayta tinglash","Tún gbọ́","மீண்டும் கேள்","Poslušaj ponovo","Dëgjo përsëri"],
lpVoiceT:["دەنگ","Voice","الصوت","دەنگ","Suara","শব্দ","Ses","صدا","Voix","声音","Murya","Voz","Ton","आवाज़","Voz","Cod","Ovoz","Ohùn","ஒலி","Zvuk","Zëri"],
lpSlowT:["هێواش","Slow","ببطء","هێدی","Pelan","ধীরে","Yavaş","آهسته","Lent","慢速","A hankali","Lento","Langsam","धीमा","Lento","Tartiib","Sekin","Díẹ̀díẹ̀","மெதுவாக","Sporo","Ngadalë"],
tsHapT:["لەرزین","Vibration","الاهتزاز","لەرزین","Getar","কম্পন","Titreşim","لرزش","Vibration","振动","Girgiza","Vibración","Vibration","कंपन","Vibração","Gariir","Tebranish","Ìmìtìtì","அதிர்வு","Vibracija","Dridhje"],
tsSndT:["دەنگ","Sound","الصوت","دەنگ","Suara","শব্দ","Ses","صدا","Son","声音","Sauti","Sonido","Ton","ध्वनि","Som","Cod","Ovoz","Ohùn","ஒலி","Zvuk","Tingull"]
};
window.T221=T;
for(const k in T){UI[k]=[T[k][0],T[k][1],T[k][2]];LG.forEach((l,i)=>{if(i<3&&l!=="bad")return;XL[l]=XL[l]||{};XL[l][k]=T[k][i]})}
})();
