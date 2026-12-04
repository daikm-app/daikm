/* v2.20 — Islamic names from the Prophet's ﷺ time, spelled the way each language writes them.
   columns: role, ku, en, ar, bad, id, bn, tr, fa, fr, zh, ha, es, de, hi, pt, so, uz, yo, ta, bs, sq   ("=" = same as ku) */
(function(){
const LG=["ku","en","ar","bad","id","bn","tr","fa","fr","zh","ha","es","de","hi","pt","so","uz","yo","ta","bs","sq"];
const B=[
["nameP","موحەممەد","Muhammad","محمد","=","Muhammad","মুহাম্মদ","Muhammed","محمد","Mohammed","穆罕默德","Muhammadu","Mohamed","Muhammad","मुहम्मद","Muhammad","Maxamed","Muhammad","Muhammed","முஹம்மது","Muhamed","Muhamed"],
["nameP","ئەحمەد","Ahmad","أحمد","=","Ahmad","আহমদ","Ahmed","احمد","Ahmed","艾哈迈德","Ahmadu","Ahmed","Ahmad","अहमद","Ahmad","Axmed","Ahmad","Ahmed","அஹ்மது","Ahmed","Ahmed"],
["loved","عەبدوڵڵا","Abdullah","عبد اللّٰه","=","Abdullah","আব্দুল্লাহ","Abdullah","عبدالله","Abdallah","阿卜杜拉","Abdullahi","Abdalá","Abdullah","अब्दुल्लाह","Abdullah","Cabdullaahi","Abdulloh","Abdullahi","அப்துல்லாஹ்","Abdullah","Abdullah"],
["prophet","ئیبراهیم","Ibrahim (Abraham)","إبراهيم","=","Ibrahim","ইব্রাহিম","İbrahim","ابراهیم","Ibrahim","易卜拉欣","Ibrahim","Ibrahim","Ibrahim","इब्राहीम","Ibrahim","Ibraahim","Ibrohim","Ibrahim","இப்ராஹீம்","Ibrahim","Ibrahim"],
["prophet","مووسا","Musa (Moses)","موسى","=","Musa","মুসা","Musa","موسی","Moussa","穆萨","Musa","Musa","Musa","मूसा","Mussa","Muuse","Muso","Musa","மூஸா","Musa","Musa"],
["prophet","عیسا","Isa (Jesus)","عيسى","=","Isa","ঈসা","İsa","عیسی","Issa","尔萨","Isa","Isa","Isa","ईसा","Issa","Ciise","Iso","Isa","ஈஸா","Isa","Isa"],
["prophet","یووسف","Yusuf (Joseph)","يوسف","=","Yusuf","ইউসুফ","Yusuf","یوسف","Youssef","优素福","Yusuf","Yusuf","Yusuf","यूसुफ़","Yussuf","Yuusuf","Yusuf","Yusuf","யூசுப்","Jusuf","Jusuf"],
["prophet","ئیسماعیل","Ismail (Ishmael)","إسماعيل","=","Ismail","ইসমাইল","İsmail","اسماعیل","Ismaïl","伊斯玛仪","Isma'il","Ismail","Ismail","इस्माईल","Ismail","Ismaaciil","Ismoil","Ismail","இஸ்மாயீல்","Ismail","Ismail"],
["prophet","داود","Dawud (David)","داود","=","Daud","দাউদ","Davud","داوود","Daoud","达伍德","Dauda","Daud","Dawud","दाऊद","Daúd","Daa'uud","Dovud","Dauda","தாவூது","Davud","Daud"],
["prophet","سولەیمان","Sulayman (Solomon)","سليمان","=","Sulaiman","সুলাইমান","Süleyman","سلیمان","Souleymane","苏莱曼","Sulaimanu","Suleiman","Suleiman","सुलेमान","Sulaiman","Suleymaan","Sulaymon","Sulaimon","சுலைமான்","Sulejman","Sulejman"],
["prophet","یەحیا","Yahya (John)","يحيى","=","Yahya","ইয়াহইয়া","Yahya","یحیی","Yahya","叶哈雅","Yahaya","Yahya","Yahya","यह्या","Yahya","Yaxye","Yahyo","Yahaya","யஹ்யா","Jahja","Jahja"],
["prophet","یونس","Yunus (Jonah)","يونس","=","Yunus","ইউনুস","Yunus","یونس","Younes","尤努斯","Yunusa","Yunus","Yunus","यूनुस","Yunus","Yuunus","Yunus","Yunus","யூனுஸ்","Junus","Junus"],
["caliph","ئەبووبەکر","Abu Bakr","أبو بكر","=","Abu Bakar","আবু বকর","Ebubekir","ابوبکر","Abou Bakr","艾布·伯克尔","Abubakar","Abu Bakr","Abu Bakr","अबू बक्र","Abu Bakr","Abuubakar","Abu Bakr","Abubakar","அபூபக்கர்","Ebu Bekr","Ebu Bekr"],
["caliph","عومەر","Umar","عمر","=","Umar","উমর","Ömer","عمر","Omar","欧麦尔","Umaru","Omar","Umar","उमर","Omar","Cumar","Umar","Umar","உமர்","Omer","Omer"],
["caliph","عوسمان","Uthman","عثمان","=","Utsman","উসমান","Osman","عثمان","Othmane","奥斯曼","Usman","Uzmán","Uthman","उस्मान","Usman","Cismaan","Usmon","Usman","உஸ்மான்","Osman","Osman"],
["caliph","عەلی","Ali","علي","=","Ali","আলী","Ali","علی","Ali","阿里","Ali","Ali","Ali","अली","Ali","Cali","Ali","Ali","அலீ","Alija","Ali"],
["uncle","حەمزە","Hamza","حمزة","=","Hamzah","হামজা","Hamza","حمزه","Hamza","哈姆宰","Hamza","Hamza","Hamza","हमज़ा","Hamza","Xamse","Hamza","Hamzat","ஹம்ஸா","Hamza","Hamza"],
["grandson","حەسەن","Hasan","الحسن","=","Hasan","হাসান","Hasan","حسن","Hassan","哈桑","Hassan","Hasan","Hasan","हसन","Hassan","Xasan","Hasan","Hassan","ஹசன்","Hasan","Hasan"],
["grandson","حوسەین","Husayn","الحسين","=","Husain","হুসাইন","Hüseyin","حسین","Hussein","侯赛因","Hussaini","Husein","Husain","हुसैन","Hussein","Xuseen","Husayn","Hussain","ஹுசைன்","Husein","Hysen"],
["compQ","زەید","Zayd","زيد","=","Zaid","যায়েদ","Zeyd","زید","Zayd","宰德","Zaid","Zaid","Zaid","ज़ैद","Zaid","Zayd","Zayd","Zaid","ஸைது","Zejd","Zejd"],
["comp","بیلال","Bilal","بلال","=","Bilal","বেলাল","Bilal","بلال","Bilal","比拉勒","Bilal","Bilal","Bilal","बिलाल","Bilal","Bilaal","Bilol","Bilal","பிலால்","Bilal","Bilal"],
["comp","خالید","Khalid","خالد","=","Khalid","খালিদ","Halid","خالد","Khalid","哈立德","Khalid","Jalid","Chalid","ख़ालिद","Khalid","Khaalid","Xolid","Khalid","காலித்","Halid","Halid"],
["comp","سەعد","Saad","سعد","=","Sa'ad","সাদ","Sa'd","سعد","Saad","赛阿德","Sa'adu","Saad","Saad","साद","Saad","Sacad","Sa'd","Saad","ஸஅது","Sa'd","Sad"],
["comp","ئەنەس","Anas","أنس","=","Anas","আনাস","Enes","انس","Anas","艾奈斯","Anas","Anas","Anas","अनस","Anas","Anas","Anas","Anas","அனஸ்","Enes","Enes"],
["comp","موعاز","Muadh","معاذ","=","Muadz","মুয়াজ","Muaz","معاذ","Mouadh","穆阿兹","Mu'azu","Muad","Muadh","मुआज़","Muadh","Mucaad","Muoz","Muadh","முஆத்","Muaz","Muadh"]
];
const G=[
["mother","خەدیجە","Khadijah","خديجة","=","Khadijah","খাদিজা","Hatice","خدیجه","Khadija","赫蒂彻","Khadijat (Hadiza)","Jadiya","Chadidscha","ख़दीजा","Khadija","Khadiija","Xadicha","Khadijat","கதீஜா","Hatidža","Hatixhe"],
["mother","عائیشە","Aisha","عائشة","=","Aisyah","আয়েশা","Ayşe","عایشه","Aïcha","阿伊莎","Aisha","Aisha","Aischa","आयशा","Aisha","Caa'isha","Oysha","Aishat","ஆயிஷா","Aiša","Aishe"],
["daughter","فاتیمە","Fatimah","فاطمة","=","Fatimah","ফাতিমা","Fatma","فاطمه","Fatima","法蒂玛","Fatima","Fátima","Fatima","फ़ातिमा","Fátima","Faadumo","Fotima","Fatimah","பாத்திமா","Fatima","Fatime"],
["quranW","مەریەم","Maryam (Mary)","مريم","=","Maryam","মরিয়ম","Meryem","مریم","Meryem","麦尔彦","Maryam","Maryam","Maryam","मरियम","Maryam","Maryan","Maryam","Mariam","மர்யம்","Merjem","Merjeme"],
["quranW","ئاسیە","Asiya","آسية","=","Asiyah","আসিয়া","Asiye","آسیه","Assia","阿西娅","Asiya","Asiya","Asiya","आसिया","Assia","Aasiya","Osiyo","Asiyat","ஆசியா","Asija","Asije"],
["wifeIb","هاجەر","Hajar (Hagar)","هاجر","=","Hajar","হাজেরা","Hacer","هاجر","Hajar","哈哲尔","Hajara","Hayar","Hadschar","हाजरा","Hajar","Haajar","Hojar","Hajarat","ஹாஜரா","Hadžera","Haxhere"],
["wifeIb","سارە","Sarah","سارة","=","Sarah","সারা","Sare","ساره","Sarah","萨拉","Saratu","Sara","Sara","सारा","Sara","Saara","Sora","Sarat","சாரா","Sara","Sare"],
["mother","حەفسە","Hafsa","حفصة","=","Hafsah","হাফসা","Hafsa","حفصه","Hafsa","哈芙赛","Hafsat","Hafsa","Hafsa","हफ़्सा","Hafsa","Xafsa","Hafsa","Hafsat","ஹப்ஸா","Hafsa","Hafsa"],
["daughter","زەینەب","Zaynab","زينب","=","Zainab","জয়নব","Zeynep","زینب","Zineb","宰娜布","Zainab","Zainab","Zainab","ज़ैनब","Zainab","Zaynab","Zaynab","Zainab","ஸைனப்","Zejneba","Zejnep"],
["daughter","ڕوقەییە","Ruqayyah","رقية","=","Ruqayyah","রুকাইয়া","Rukiye","رقیه","Rokia","鲁盖娅","Rukayya","Ruqaya","Ruqayya","रुक़य्या","Ruqayya","Ruqiya","Ruqiya","Rukayat","ருகைய்யா","Rukija","Rukije"],
["mother","سەفییە","Safiyyah","صفية","=","Shafiyyah","সাফিয়া","Safiye","صفیه","Safia","索菲娅","Safiya","Safiya","Safiyya","सफ़िय्या","Safiya","Safiya","Safiya","Sofiyat","ஸஃபிய்யா","Safija","Safije"],
["mother","سەودە","Sawdah","سودة","=","Saudah","সাওদা","Sevde","سوده","Sawda","苏黛","Sauda","Sauda","Sauda","सौदा","Sauda","Sawda","Savda","Saudat","சவ்தா","Sevda","Sevde"],
["mother","جوەیریە","Juwayriyah","جويرية","=","Juwairiyah","জুওয়াইরিয়া","Cüveyriye","جویریه","Jouwayria","朱韦丽娅","Juwairiya","Yuwairiya","Dschuwairiya","जुवैरिया","Juwairiya","Juweyriya","Juvayriya","Juwairiyat","ஜுவைரியா","Džuvejrija","Xhuvejrije"],
["mother","مەیموونە","Maymunah","ميمونة","=","Maimunah","মায়মুনা","Meymune","میمونه","Maïmouna","麦穆娜","Maimuna","Maimuna","Maimuna","मैमूना","Maimuna","Maymuuna","Maymuna","Maimunat","மைமூனா","Mejmuna","Mejmune"],
["mother","هیند (ئوم سەلەمە)","Hind (Umm Salamah)","هند (أم سلمة)","=","Hindun (Ummu Salamah)","হিন্দ (উম্মে সালামা)","Hind (Ümmü Seleme)","هند (ام‌سلمه)","Hind (Oum Salama)","杏德（温姆·赛莱麦）","Hindu (Ummu Salama)","Hind (Um Salama)","Hind (Umm Salama)","हिंद (उम्मे सलमा)","Hind (Umm Salama)","Hind (Ummu Salama)","Hind (Ummu Salama)","Hindu (Umm Salamah)","ஹிந்த் (உம்மு ஸலமா)","Hind (Umm Seleme)","Hind (Umm Seleme)"],
["mother","ڕەملە (ئوم حەبیبە)","Ramlah (Umm Habibah)","رملة (أم حبيبة)","=","Ramlah (Ummu Habibah)","রামলা (উম্মে হাবিবা)","Remle (Ümmü Habibe)","رمله (ام‌حبیبه)","Ramla (Oum Habiba)","拉姆莱（温姆·哈比芭）","Ramla (Ummu Habiba)","Ramla (Um Habiba)","Ramla (Umm Habiba)","रमला (उम्मे हबीबा)","Ramla (Umm Habiba)","Ramla (Ummu Xabiiba)","Ramla (Ummu Habiba)","Ramlat (Umm Habibah)","ரம்லா (உம்மு ஹபீபா)","Remla (Umm Habiba)","Remle (Umm Habibe)"],
["motherP","ئامینە","Aminah","آمنة","=","Aminah","আমিনা","Amine","آمنه","Amina","阿米娜","Aminatu","Amina","Amina","आमिना","Amina","Aamina","Omina","Aminat","ஆமினா","Amina","Amine"],
["nurseP","حەلیمە","Halimah","حليمة","=","Halimah","হালিমা","Halime","حلیمه","Halima","哈莉玛","Halima","Halima","Halima","हलीमा","Halima","Xaliima","Halima","Halimat","ஹலீமா","Halima","Halime"],
["nurseP","بەرەکە (ئوم ئەیمەن)","Barakah (Umm Ayman)","بركة (أم أيمن)","=","Barakah (Ummu Aiman)","বারাকাহ (উম্মে আয়মান)","Bereke (Ümmü Eymen)","برکه (ام‌ایمن)","Baraka (Oum Ayman)","白莱凯（温姆·艾曼）","Baraka (Ummu Aiman)","Baraka (Um Aiman)","Baraka (Umm Aiman)","बरकह (उम्मे ऐमन)","Baraka (Umm Aiman)","Baraka (Ummu Aymen)","Baraka (Ummu Ayman)","Barakat (Umm Ayman)","பரக்கா (உம்மு அய்மன்)","Bereka (Umm Ejmen)","Bereke (Umm Ejmen)"],
["sahabiya","سومەییە","Sumayyah","سمية","=","Sumayyah","সুমাইয়া","Sümeyye","سمیه","Soumaya","苏玛娅","Sumayya","Sumaya","Sumayya","सुमय्या","Sumaya","Sumaya","Sumayya","Sumayyah","சுமைய்யா","Sumejja","Sumeje"],
["sahabiya","ئەسما","Asma","أسماء","=","Asma","আসমা","Esma","اسماء","Asma","艾斯玛","Asma'u","Asma","Asma","अस्मा","Asma","Asmaa","Asmo","Asmau","அஸ்மா","Esma","Esma"],
["sahabiya","نوسەیبە","Nusaybah","نسيبة","=","Nusaibah","নুসাইবা","Nesibe","نسیبه","Noussayba","努赛芭","Nusaiba","Nusaiba","Nusaiba","नुसैबा","Nussaiba","Nusayba","Nusayba","Nusaibat","நுஸைபா","Nusejba","Nusejbe"],
["sahabiya","خەولە","Khawlah","خولة","=","Khaulah","খাওলা","Havle","خوله","Khawla","豪莱","Khaula","Jaula","Chaula","ख़ौला","Khaula","Khawla","Xavla","Khaulat","கவ்லா","Havla","Havle"],
["sahabiya","ڕوفەیدە","Rufaydah","رفيدة","=","Rufaidah","রুফাইদা","Rüfeyde","رفیده","Roufayda","鲁菲黛","Rufaida","Rufaida","Rufaida","रुफ़ैदा","Rufaida","Rufayda","Rufayda","Rufaidat","ருஃபைதா","Rufejda","Rufejde"],
["sahabiya","شیفا","Shifa","الشفاء","=","Syifa","শিফা","Şifa","شفاء","Chifa","希法","Shifa'u","Shifa","Schifa","शिफ़ा","Shifa","Shifaa","Shifo","Shifau","ஷிஃபா","Šifa","Shifa"]
];
window.ERA_NAMES={b:B,g:G,lg:LG};
})();
