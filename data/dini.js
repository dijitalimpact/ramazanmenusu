// Dini içerikler: dualar, "orucu bozar mı" soruları, Ramazan takvimi sayfaları.
// Hükümler: Diyanet İşleri Başkanlığı Din İşleri Yüksek Kurulu, "Oruç – Sıkça Sorulanlar".
// Tarihler: Diyanet 2026-2027 dini günler takvimi.

const KAYNAK_ORUC = {
  ad: "Diyanet İşleri Başkanlığı Din İşleri Yüksek Kurulu, Oruç – Sıkça Sorulanlar",
  url: "https://webdosya.diyanet.gov.tr/ramazan/UserFiles/00000000-0000-0000-0000-000000000000/2017/5/26/95e0c92d-af79-4bc7-bf77-a6a7bff0c931.pdf"
};

// ---------------- DUALAR ----------------
const dualar = [
{
  slug: "iftar-duasi",
  baslik: "İftar Duası: Arapça Okunuşu ve Türkçe Anlamı",
  kisa: "İftar duası",
  ozet: "Oruç açarken okunan iftar duasının Arapça yazılışı, Türkçe okunuşu ve anlamı. Peygamber Efendimizin iftar duası ve iftar sonrası şükür duası.",
  giris: "İftar vakti, gün boyu tutulan orucun tamamlandığı ve duaların kabulüne vesile olduğuna inanılan bereketli bir andır. Oruç açılırken en çok okunan dua, Peygamber Efendimizin (s.a.s.) iftar ederken okuduğu rivayet edilen kısa duadır; halk arasında bunun biraz daha uzun bir şekli de yaygındır.",
  dualar: [
    { ad: "Kısa iftar duası", arapca: "اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ", okunus: "Allâhümme leke sumtü ve alâ rızkıke eftartü.", anlam: "Allah'ım! Senin rızan için oruç tuttum, senin rızkınla orucumu açtım.", kaynak: "Ebû Dâvûd, Savm, 22" },
    { ad: "Yaygın iftar duası", arapca: "اللَّهُمَّ لَكَ صُمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ", okunus: "Allâhümme leke sumtü ve bike âmentü ve aleyke tevekkeltü ve alâ rızkıke eftartü.", anlam: "Allah'ım! Senin rızan için oruç tuttum, sana inandım, sana güvendim ve senin rızkınla orucumu açtım." },
    { ad: "Yemekten sonra şükür duası", okunus: "Elhamdü lillâhillezî et'amenî hâzâ't-taâme ve razakanîhi min ğayri havlin minnî ve lâ kuvveh.", anlam: "Benim hiçbir gücüm ve kuvvetim olmadan bu yiyeceği bana yediren ve rızık olarak veren Allah'a hamdolsun.", kaynak: "Ebû Dâvûd, Libâs, 1; Tirmizî, Daavât, 55" }
  ],
  ek: "<h2>İftar nasıl açılır?</h2><p>Peygamber Efendimizin iftarını hurma ile, bulamazsa su ile açtığı rivayet edilir. Sağlık açısından da birkaç hurma ve suyla orucu açıp kısa bir ara vermek, mideyi yavaşça hazırlar. İftar sofrasını sağlıklı kurmak için <a href=\"{L:rehber/iftarda-ne-yemeli-mideyi-rahatsiz-etmeyen-yiyecekler/}\">iftar rehberimize</a> göz atabilirsiniz.</p>"
},
{
  slug: "sahur-duasi-ve-oruc-niyeti",
  baslik: "Sahur Duası ve Oruca Niyet: Nasıl Niyet Edilir?",
  kisa: "Sahur duası ve niyet",
  ozet: "Ramazan orucuna nasıl niyet edilir, niyet ne zaman yapılır, sahurda ne söylenir? Diyanet'e göre oruca niyetin hükmü ve örnek niyet cümlesi.",
  giris: "Diyanet'in açıklamasına göre niyet, orucun şartlarındandır ve niyetsiz tutulan oruç geçerli değildir. Niyet için kalben karar vermek yeterlidir; bunu dille ifade etmek ise müstehaptır (güzel görülmüştür). Oruç tutmak amacıyla sahura kalkmak da niyet yerine geçer.",
  dualar: [
    { ad: "Türkçe niyet", okunus: "Niyet ettim Allah rızası için bugünkü Ramazan orucunu tutmaya.", anlam: "Kalpte bu kararı vermek yeterlidir; dille söylemek güzeldir. Gece niyet edenler \"yarınki Ramazan orucunu\" diyebilir." }
  ],
  ek: "<h2>Niyet ne zaman yapılır?</h2><p>Ramazan orucu için her gün ayrı niyet edilir ve niyetin geceden yapılması daha faziletlidir. Kaza, keffaret ve adak oruçlarında ise niyetin güneş batımından imsak vaktine kadar yapılması gerekir.</p><h2>Sahurda okunacak özel bir dua var mı?</h2><p>Sahura özel, metni belirlenmiş bir dua bulunmaz; kişi dilediği şekilde dua edebilir. Sahur yemeğinin bereketli olduğu hadislerde bildirilmiştir; bu yüzden az da olsa sahur yapmak tavsiye edilir. Sahurda ne yiyeceğinizi planlamak için <a href=\"{L:rehber/sahurda-ne-yemeli/}\">sahurda ne yemeli</a> rehberimize bakabilirsiniz.</p>",
  kaynakNot: true
},
{
  slug: "kadir-gecesi-duasi",
  baslik: "Kadir Gecesi Duası: Allâhümme İnneke Afüvvün",
  kisa: "Kadir Gecesi duası",
  ozet: "Peygamber Efendimizin Hz. Âişe'ye öğrettiği Kadir Gecesi duasının Arapçası, okunuşu ve anlamı. 2027 Kadir Gecesi 5 Mart Cuma.",
  giris: "Hz. Âişe, Kadir Gecesi'ne denk gelirse nasıl dua etmesi gerektiğini sorduğunda Peygamber Efendimiz (s.a.s.) ona kısa bir af duası öğretmiştir. 2027 yılında Kadir Gecesi, 5 Mart Cuma'yı 6 Mart'a bağlayan gecedir.",
  dualar: [
    { ad: "Kadir Gecesi duası", arapca: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي", okunus: "Allâhümme inneke afüvvün tuhibbü'l-afve fa'fü annî.", anlam: "Allah'ım! Sen çok affedicisin, affetmeyi seversin; beni de affet.", kaynak: "Tirmizî, Daavât, 84; İbn Mâce, Dua, 5", not: "Bazı rivayet ve dua kitaplarında \"kerîmün\" (cömertsin) ilavesiyle \"Allâhümme inneke afüvvün kerîmün tuhibbü'l-afve fa'fü annî\" şeklinde de geçer." }
  ],
  ek: "<h2>Kadir Gecesi nasıl değerlendirilir?</h2><p>Kadir Gecesi'nde namaz kılmak, Kur'an okumak (özellikle Kadir Suresi), dua, tövbe ve istiğfar etmek tavsiye edilir. Geceyi ibadetle geçirmek isteyenler, ertesi gün yorgun olmamak için gündüz kısa bir dinlenme planlayabilir; iftarı hafif tutmak da geceyi daha zinde geçirmeye yardımcı olur.</p><p>Tarih bilgisi için: <a href=\"{L:ramazan-ne-zaman/kadir-gecesi-2027/}\">Kadir Gecesi 2027 ne zaman?</a></p>"
},
{
  slug: "ramazan-dualari",
  baslik: "Ramazan'da Okunacak Dualar (Okunuşu ve Anlamı)",
  kisa: "Ramazan duaları",
  ozet: "Ramazan ayında sıkça okunan, hadis kaynaklarında yer alan kısa dualar: hidayet, bağışlanma ve afiyet duaları okunuşu ve anlamıyla.",
  giris: "Ramazan, dua ve istiğfarın arttığı bir aydır. Aşağıda, hadis kaynaklarında geçen ve kolayca ezberlenebilecek kısa dualardan bazılarını okunuşu ve anlamıyla bulabilirsiniz. Dua için belirli bir kalıp şart değildir; kişi kendi diliyle de dilediği gibi dua edebilir.",
  dualar: [
    { ad: "Hidayet ve gönül zenginliği duası", okunus: "Allâhümme innî es'elüke'l-hüdâ ve't-tükâ ve'l-afâfe ve'l-ğınâ.", anlam: "Allah'ım! Senden hidayet, takva, iffet ve gönül zenginliği isterim.", kaynak: "Müslim, Zikir, 72" },
    { ad: "Bağışlanma ve afiyet duası", okunus: "Allâhümme'ğfirlî verhamnî vehdinî ve âfinî verzuknî.", anlam: "Allah'ım! Beni bağışla, bana merhamet et, beni doğru yola ilet, bana afiyet ver ve beni rızıklandır.", kaynak: "Müslim, Zikir" },
    { ad: "Kalp sebatı duası", okunus: "Yâ mukallibe'l-kulûb, sebbit kalbî alâ dînik.", anlam: "Ey kalpleri hâlden hâle çeviren Allah'ım! Kalbimi dinin üzere sabit kıl.", kaynak: "Tirmizî, Kader, 7" },
    { ad: "Kadir Gecesi duası", okunus: "Allâhümme inneke afüvvün tuhibbü'l-afve fa'fü annî.", anlam: "Allah'ım! Sen çok affedicisin, affetmeyi seversin; beni de affet.", kaynak: "Tirmizî, Daavât, 84" }
  ],
  ek: "<p>İftar ve sahur dualarına ayrıca bakabilirsiniz: <a href=\"{L:dualar/iftar-duasi/}\">İftar duası</a> · <a href=\"{L:dualar/sahur-duasi-ve-oruc-niyeti/}\">Sahur duası ve niyet</a></p>"
}
];

// ---------------- ORUCU BOZAR MI ----------------
// hukum: "bozmaz" | "bozar" | "duruma"
const bozarmi = [
{ slug: "unutarak-yemek-icmek", pratik: "Hatırladığınız anda ağzınızdaki lokmayı çıkarın ve ağzınızı çalkalayın. Yanınızdaki birinin oruçlu olduğunu unutarak yemek yediğini görürseniz ona nazikçe hatırlatmanız tavsiye edilir. Sabahları alışkanlıkla çay demlemek gibi otomatik davranışlara karşı mutfakta küçük bir not bırakmak da işe yarar.", soru: "Unutarak yemek içmek orucu bozar mı?", hukum: "bozmaz", grup: "Yeme-içme",
  cevap: "Oruçlu olduğunu unutarak yiyen veya içen kişinin orucu bozulmaz. Hatırladığı anda ağzındakini çıkarıp yemeyi bırakmalı ve orucuna devam etmelidir." },
{ slug: "imsaktan-sonra-yemek", pratik: "Sahur sofrasını imsaktan 45-60 dakika önce kurup son lokmayı imsaktan birkaç dakika önce bitirmek en güvenli yoldur. Telefonunuza imsaktan 10 dakika önce çalacak bir alarm kurabilirsiniz. Ezanı beklemek yerine imsak saatine bakın; imsak, sabah ezanından önce gelir.", soru: "İmsak vakti girdikten sonra yemek orucu bozar mı?", hukum: "bozar", grup: "Yeme-içme",
  cevap: "İmsak vaktinin girdiğini bilmeden ya da vaktin girmediğini sanarak yemeye devam eden kişi, sonradan vaktin girmiş olduğunu öğrenirse orucu bozulmuş olur. Bu durumda o günü yemeden içmeden geçirmesi ve sonra o orucu kaza etmesi gerekir.", ipucu: "İlinizin imsak vaktini <a href=\"{L:imsakiye/}\">imsakiye</a> sayfamızdan kontrol edin; sahuru imsaka birkaç dakika kala bitirmek en güvenlisidir." },
{ slug: "vakit-girmeden-iftar-etmek", pratik: "İftar saatini mutlaka bulunduğunuz il için kontrol edin; il merkezleri arasında bir saate yakın fark olabilir. Yolculukta veya başka bir şehirdeyken kendi ilinizin saatine göre değil, bulunduğunuz yerin vaktine göre iftar edin.", soru: "İftar vakti girdi sanıp erken orucu açmak orucu bozar mı?", hukum: "bozar", grup: "Yeme-içme",
  cevap: "Güneşin battığını zannederek iftar eden kişi, daha sonra güneşin henüz batmamış olduğunu öğrenirse orucu bozulmuş olur ve o günün orucunu kaza etmesi gerekir." },
{ slug: "dis-fircalamak", pratik: "Oruçluyken dişleri macunsuz ya da çok az macunla fırçalamak, ağzı çalkalarken başı öne eğmek ve suyu yutmadan tükürmek riski azaltır. Ağız bakımının asıl kısmını sahurdan sonra ve iftardan sonra yapabilirsiniz; bu aynı zamanda ağız kokusunu da azaltır.", soru: "Diş fırçalamak orucu bozar mı?", hukum: "duruma", grup: "Ağız ve diş",
  cevap: "Diş fırçalamakla oruç bozulmaz. Ancak fırçalama sırasında diş macunu ya da su boğaza kaçarsa oruç bozulur ve kaza gerekir. Bu riski ortadan kaldırmak için oruçluyken dişleri macunsuz fırçalamak daha uygundur." },
{ slug: "misvak-kullanmak", pratik: "Misvak çubuğundan kopan lif parçacıklarını yutmamaya dikkat edin. Misvak, gün içinde ağız ferahlığını korumanın macun kullanmadan uygulanabilen pratik bir yoludur.", soru: "Misvak kullanmak orucu bozar mı?", hukum: "bozmaz", grup: "Ağız ve diş",
  cevap: "Misvak kullanmak orucu bozmaz. Peygamber Efendimizin oruçluyken de misvak kullandığı rivayet edilir." },
{ slug: "agiz-calkalamak", pratik: "Ağzı çalkalarken gargara yapmayın, başınızı hafifçe öne eğin ve suyu hemen tükürün. Abdest alırken de ağza ve buruna verilen suyun boğaza kaçmamasına özen gösterin.", soru: "Ağzı su ile çalkalamak orucu bozar mı?", hukum: "bozmaz", grup: "Ağız ve diş",
  cevap: "Boğaza su kaçırmadan ağzı su ile çalkalamak orucu bozmaz. Abdest alırken de ağza ve buruna su verirken boğaza kaçmamasına dikkat etmek gerekir." },
{ slug: "dis-tedavisi-dis-cektirmek", pratik: "Mümkünse diş tedavisini iftardan sonraya planlayın; birçok diş kliniği Ramazan'da akşam randevusu verir. Acil bir tedavi gerekirse hekiminize oruçlu olduğunuzu söyleyin; gerekirse orucu erteleyip sonra kaza etmek dinen mümkündür.", soru: "Dişçiye gitmek, diş çektirmek orucu bozar mı?", hukum: "duruma", grup: "Ağız ve diş",
  cevap: "Dişçiye gitmek, diş çektirmek, dolgu veya kanal tedavisi yaptırmak tek başına orucu bozmaz. Ancak tedavi sırasında boğaza su, kan veya ilaç gibi bir madde kaçarsa oruç bozulur ve kaza gerekir. Mümkünse tedaviyi iftardan sonraya planlamak daha rahat olur." },
{ slug: "parfum-kolonya", pratik: "Parfümü ve kolonyayı yüzünüze yakın sıkmayın; spreyin buhar hâlinde ağza ve buruna kaçmaması için kollara veya kıyafete uygulayın. Tütsü ve buhur gibi dumanlı kokuları bilerek içinize çekmekten kaçının.", soru: "Parfüm ve kolonya orucu bozar mı?", hukum: "bozmaz", grup: "Cilt ve kozmetik",
  cevap: "Diyanet'in açıklamasına göre koklanabilen şeyler orucu bozmaz; bu nedenle kolonya sürmek veya parfüm sıkmak da orucu bozmaz. Yalnızca ürünün ağza kaçmamasına dikkat etmek gerekir." },
{ slug: "dis-kanamasi", pratik: "Diş eti kanaması yaşıyorsanız kanı yutmadan tükürün ve ağzınızı dikkatlice çalkalayın. Sık tekrarlayan diş eti kanaması bir diş eti hastalığının işareti olabilir; diş hekiminize görünün.", soru: "Diş eti kanaması orucu bozar mı?", hukum: "duruma", grup: "Ağız ve diş",
  cevap: "Diş eti kanaması tek başına orucu bozmaz. Ancak çıkan kan, karıştığı tükürüğe eşit veya ondan fazlaysa ve yutulursa oruç bozulur ve kaza gerekir." },
{ slug: "kusmak", pratik: "Mide bulantısı yaşıyorsanız iftar ve sahurda ağır, yağlı yiyeceklerden uzak durun ve porsiyonları küçültün. Sık tekrarlayan kusma vücudu susuz bırakabilir; bu durumda orucu açıp sıvı almak ve hekime başvurmak gerekir.", soru: "Kusmak (istifra etmek) orucu bozar mı?", hukum: "duruma", grup: "Ağız ve diş",
  cevap: "Kendiliğinden gelen kusma (istifra) orucu bozmaz. Kişinin kendi isteğiyle ağız dolusu kusması hâlinde ise oruç bozulur ve kaza gerekir." },
{ slug: "ruj-makyaj", pratik: "Dudak ürünlerini sürerken dudaklarınızı yalamamaya dikkat edin. Ruj yerine renksiz bir dudak koruyucu tercih etmek de oruçlu iken dudak kurumasına karşı işe yarar.", soru: "Ruj ve makyaj orucu bozar mı?", hukum: "duruma", grup: "Cilt ve kozmetik",
  cevap: "Makyaj yapmak ya da ruj sürmek tek başına orucu bozmaz. Ancak dudağa sürülen ruj, parlatıcı ve benzeri ürünler bilerek yalanır veya ağzın içine alınırsa oruca zarar verir; bu konuda dikkatli olmak gerekir." },
{ slug: "krem-merhem-ilacli-bant", pratik: "Cilde sürülen ilaçlar ve nikotin içermeyen ilaçlı bantlar, hekiminizin önerdiği saatlerde kullanılabilir. Oruçta dudak ve cilt kuruluğu sık görülür; nemlendirici kullanmakta bir sakınca yoktur.", soru: "Krem, merhem veya ilaçlı bant kullanmak orucu bozar mı?", hukum: "bozmaz", grup: "Cilt ve kozmetik",
  cevap: "Deri üzerine sürülen krem ve merhemler ile cilde yapıştırılan ilaçlı bantlar orucu bozmaz." },
{ slug: "goz-damlasi", pratik: "Damlatırken başınızı geriye yatırıp gözün iç köşesine hafifçe bastırırsanız, damlanın gözyaşı kanalından boğaza akması azalır. Ağızda acı tat hissetmek damlanın boğaza ulaştığını gösterebilir; bu nedenle mümkünse damlayı iftar ile sahur arasında kullanmak daha rahattır.", soru: "Göz damlası orucu bozar mı?", hukum: "bozmaz", grup: "İlaç ve tedavi",
  cevap: "Göz damlası orucu bozmaz." },
{ slug: "kulak-damlasi", pratik: "Kulak damlasını hekiminizin önerdiği şekilde, başınızı yana yatırarak kullanın. Kulakta ağrı veya akıntı varsa oruç tutup tutmayacağınızı hekiminizle konuşun.", soru: "Kulak damlası orucu bozar mı?", hukum: "bozmaz", grup: "İlaç ve tedavi",
  cevap: "Kulak damlası orucu bozmaz. Diyanet'in açıklamasına göre kulak zarı delik olsa bile ilaç mideye ulaşmadığından oruç bozulmaz." },
{ slug: "burun-damlasi-spreyi", pratik: "Spreyi sıkarken başınızı öne eğin ve ilacı sert bir şekilde içinize çekmeyin; boğaza akan ilacı yutmayıp tükürün. Dekonjestan spreyleri birkaç günden uzun kullanmayın ve kullanım sıklığını hekiminize danışın.", soru: "Burun damlası ve burun spreyi orucu bozar mı?", hukum: "bozmaz", grup: "İlaç ve tedavi",
  cevap: "Diyanet'in açıklamasına göre burun damlası orucu bozmaz. Kullanırken ilacın boğaza akmamasına dikkat etmek iyi olur." },
{ slug: "astim-spreyi", pratik: "Astım ilaçlarınızın saatini Ramazan'dan önce hekiminizle gözden geçirin; bazı ilaçlar sahur ve iftar saatlerine kaydırılabilir. Nefes darlığı arttığında ilacınızı kullanmaktan asla vazgeçmeyin.", soru: "Astım spreyi (Ventolin, inhaler) orucu bozar mı?", hukum: "bozmaz", grup: "İlaç ve tedavi",
  cevap: "Ventolin gibi, astım hastalarının ağza püskürterek kullandığı ilaçlar (inhaler) orucu bozmaz. Ağır nefes darlığı çeken hastalar ise orucu erteleyip daha sonra kaza edebilir; iyileşme umudu yoksa fidye verilir.", saglik: true },
{ slug: "igne-enjeksiyon", pratik: "Hangi iğnenin tedavi, hangisinin besin amaçlı olduğundan emin değilseniz hekiminize veya eczacınıza sorun. Vitamin ve serum gibi besin amaçlı uygulamaları iftardan sonraya planlamak en kolay çözümdür.", soru: "İğne olmak orucu bozar mı?", hukum: "duruma", grup: "İlaç ve tedavi",
  cevap: "Tedavi amacıyla yapılan iğneler ve aşılar orucu bozmaz. Besin, gıda veya keyif verme amacı taşıyan iğneler ise (örneğin vitamin ya da gıda iğnesi) orucu bozar ve kaza gerekir." },
{ slug: "insulin-ignesi", pratik: "İnsülin dozu ve saatleri oruçta mutlaka yeniden düzenlenmelidir; bunu kendi başınıza yapmayın. Gün içinde kan şekerinizi ölçün ve titreme, terleme, bilinç bulanıklığı gibi belirtilerde orucu hemen açın.", soru: "İnsülin iğnesi orucu bozar mı?", hukum: "bozmaz", grup: "İlaç ve tedavi",
  cevap: "Şeker hastalarının kullandığı insülin iğnesi besin niteliği taşımadığı için orucu bozmaz. Ancak insülin kullanan diyabetlilerin oruç tutup tutmayacaklarına ve dozlarına mutlaka hekimleriyle birlikte karar vermesi gerekir.", saglik: true, ipucu: "Ayrıntılar için <a href=\"{L:rehber/diyabet-ve-oruc/}\">Diyabet ve oruç</a> rehberimize bakın." },
{ slug: "kan-sekeri-olcmek", pratik: "Özellikle öğleden sonra ve iftardan önceki saatlerde kan şekerinizi ölçmek, düşüşleri erken fark etmenizi sağlar. Hekiminizin size verdiği alt sınırın altına inildiğinde orucu açmak gerekir.", soru: "Kan şekeri ölçmek orucu bozar mı?", hukum: "bozmaz", grup: "İlaç ve tedavi",
  cevap: "Parmaktan kan şekeri ölçümü orucu bozmaz. Diyabetli bireyler gün içinde gerektiğinde ölçüm yapmaktan çekinmemelidir; kan şekeri düşüklüğü belirtilerinde orucu açmak gerekir.", saglik: true, ipucu: "Ayrıntılar için <a href=\"{L:rehber/diyabet-ve-oruc/}\">Diyabet ve oruç</a> rehberimize bakın." },
{ slug: "serum-takmak", pratik: "Hastanede serum takılması gerekiyorsa sağlığınız önceliklidir; tedaviyi ertelemeyin. O gün tutamadığınız orucu iyileştikten sonra kaza edebilirsiniz.", soru: "Serum takmak orucu bozar mı?", hukum: "bozar", grup: "İlaç ve tedavi",
  cevap: "Damardan serum ya da gıda sıvısı verilmesi orucu bozar ve kaza gerekir." },
{ slug: "asi-olmak", pratik: "Aşı randevunuzu iftardan sonraya almak isterseniz birçok aile sağlığı merkezi ve hastane bu konuda esneklik sağlayabilir. Aşı sonrası halsizlik veya ateş olursa orucu açıp dinlenmekte dinen bir sakınca yoktur.", soru: "Aşı olmak orucu bozar mı?", hukum: "duruma", grup: "İlaç ve tedavi",
  cevap: "Besin değeri taşımayan, iğne ile yapılan aşılar orucu bozmaz. Ağız yoluyla alınan aşılar ise orucu bozar ve kaza gerekir." },
{ slug: "kan-vermek-kan-tahlili", pratik: "Kan bağışından sonra baş dönmesi ve halsizlik görülebilir; bu yüzden bağışı iftardan sonraya planlamak ve bol sıvı almak daha güvenlidir. Aç karnına yapılması gereken tahliller için oruçlu olmanız avantaj sağlayabilir.", soru: "Kan vermek veya kan tahlili yaptırmak orucu bozar mı?", hukum: "bozmaz", grup: "İlaç ve tedavi",
  cevap: "Oruçlu iken kan vermek ya da tahlil için kan aldırmak orucu bozmaz. Buna karşılık vücuda kan nakli yapılması (kan almak) gıda alma kapsamında değerlendirildiği için orucu bozar ve kaza gerekir.", ipucu: "Kan verecekseniz halsizlik yaşamamak için iftardan sonrasını tercih etmeniz daha rahat olabilir." },
{ slug: "anestezi-narkoz", pratik: "Planlı bir ameliyatınız varsa tarihini hekiminizle konuşun. Ameliyat ve sonrasındaki iyileşme döneminde tutulamayan oruçlar daha sonra kaza edilir.", soru: "Anestezi (narkoz) orucu bozar mı?", hukum: "duruma", grup: "İlaç ve tedavi",
  cevap: "Lokal (bölgesel uyuşturma amaçlı yerel) anestezi orucu bozmaz. Bölgesel ve genel anestezide damardan serum verildiği için oruç bozulur ve kaza gerekir." },
{ slug: "endoskopi-kolonoskopi", pratik: "Bu işlemler için genellikle önceden açlık ve bağırsak hazırlığı gerekir; işlemi Ramazan sonrasına planlamak mümkünse daha kolaydır. Acil durumlarda işlemi ertelemeyin.", soru: "Endoskopi ve kolonoskopi orucu bozar mı?", hukum: "duruma", grup: "İlaç ve tedavi",
  cevap: "Bu işlemlerde genellikle cihazla birlikte su verildiği için oruç bozulur ve kaza gerekir. Sindirim sistemine su, yağ veya gıda niteliğinde bir madde verilmezse oruç bozulmaz." },
{ slug: "denize-girmek-yuzmek-dus", pratik: "Oruçluyken yüzecekseniz başınızı suya sokmamaya ve su yutmamaya özen gösterin. Uzun süreli ve yorucu yüzme susuzluğu artırır; yüzmeyi iftardan sonraya almak daha sağlıklıdır.", soru: "Duş almak, yüzmek veya denize girmek orucu bozar mı?", hukum: "duruma", grup: "Günlük hayat",
  cevap: "Oruçluyken duş almak, banyo yapmak, yüzmek veya denize girmek; ağız ve burundan mideye su kaçmadıkça orucu bozmaz. Ancak yüzerken su yutmaktan kaçınmak zor olduğu için ihtiyatlı davranmak daha uygundur." },
{ slug: "sigara-icmek", pratik: "Sigarayı bırakmak isteyenler için Ramazan iyi bir başlangıç olabilir: Gün boyu zaten içilmeyen sigarayı iftardan sonra da azaltmayı hedefleyin. Sigara bırakma desteği için ALO 171 hattını arayabilirsiniz.", soru: "Sigara içmek orucu bozar mı?", hukum: "bozar", grup: "Günlük hayat",
  cevap: "Sigara, nargile ve benzeri tütün kökenli dumanlı maddeler oruç yasakları kapsamındadır; oruçluyken içmek orucu bozar ve kaza gerekir.", ipucu: "Ramazan, sigarayı azaltmak ya da bırakmak için iyi bir fırsat olabilir; destek için ALO 171 Sigara Bırakma Danışma Hattı'nı arayabilirsiniz." },
{ slug: "cunup-olarak-oruc-tutmak", pratik: "Sahura cünüp olarak kalkan kişi önce sahurunu yapıp imsaktan sonra gusledebilir. Gusül sırasında ağız ve burna verilen suyun boğaza kaçmamasına dikkat edin.", soru: "Cünüp olarak oruç tutulur mu, oruç bozulur mu?", hukum: "bozmaz", grup: "Günlük hayat",
  cevap: "Cünüplük oruç tutmaya engel değildir ve orucu bozmaz. Ancak namaz vaktini kaçırmamak için guslü geciktirmemek gerekir. Uykuda ihtilam olmak (rüyada boşalma) da orucu bozmaz." }
];

// ---------------- RAMAZAN NE ZAMAN ----------------
// hedef: geri sayım hedefi (Türkiye saati). gecmis: tarih geçtiyse gösterilecek not.
const tarihler = [
{ slug: "ramazan-2027-ne-zaman", baslik: "Ramazan 2027 Ne Zaman Başlıyor? İlk Oruç Hangi Gün?", kisa: "Ramazan ne zaman başlıyor?",
  hedef: "2027-02-08T00:00:00+03:00", hedefAd: "Ramazan'ın başlamasına",
  ozet: "2027 Ramazan ayı 8 Şubat Pazartesi başlıyor. İlk sahur 7 Şubat'ı 8 Şubat'a bağlayan gece, ilk iftar 8 Şubat akşamı. Ramazan 29 gün sürecek.",
  govde: `<p>Diyanet İşleri Başkanlığı'nın dini günler takvimine göre <strong>2027 Ramazan ayı 8 Şubat Pazartesi günü başlıyor</strong> ve ilk oruç bu gün tutulacak. Hicri takvimde 1 Ramazan 1448'e denk gelen bu günün ardından Ramazan 29 gün sürecek; son oruç 8 Mart Pazartesi günü tutulacak.</p>
<h2>2027 Ramazan takvimi</h2>
{TAKVIM}
<h2>Ramazan neden her yıl farklı tarihte başlıyor?</h2>
<p>Hicri takvim Ay'ın hareketlerine göre düzenlendiği için bir hicri yıl, miladi yıldan yaklaşık 10-11 gün kısadır. Bu nedenle Ramazan her yıl bir önceki yıla göre yaklaşık 10-11 gün erken başlar. 2026'da 19 Şubat'ta başlayan Ramazan, 2027'de 8 Şubat'ta başlıyor.</p>
<h2>Kış Ramazan'ı: Oruç kaç saat sürecek?</h2>
<p>2027 Ramazan'ı kış aylarına denk geldiği için oruç süreleri görece kısa olacak. Örneğin İstanbul'da ilk gün imsak {IST_IMSAK}, iftar {IST_IFTAR}; yani oruç yaklaşık 12 saat sürecek. Ramazan'ın sonuna doğru günler uzadıkça bu süre 13 saati biraz geçecek.</p>`,
  sss: [["2027'de ilk oruç hangi gün?", "2027 yılında ilk oruç 8 Şubat Pazartesi günü tutulacak."], ["2027 Ramazan kaç gün sürecek?", "Diyanet takvimine göre 2027 Ramazan ayı 29 gün sürecek; son oruç 8 Mart Pazartesi günü tutulacak."]] },
{ slug: "ilk-sahur-ne-zaman-2027", baslik: "İlk Sahur Ne Zaman 2027? İlk Teravih Hangi Gece?", kisa: "İlk sahur ne zaman?",
  hedef: "2027-02-07T20:00:00+03:00", hedefAd: "İlk teravih gecesine",
  ozet: "2027'de ilk sahura 7 Şubat Pazar'ı 8 Şubat Pazartesi'ye bağlayan gece kalkılacak. İlk teravih namazı 7 Şubat Pazar akşamı kılınacak.",
  govde: `<p>2027 yılında <strong>ilk sahura 7 Şubat Pazar'ı 8 Şubat Pazartesi'ye bağlayan gece kalkılacak</strong>. İlk teravih namazı da 7 Şubat Pazar akşamı, yatsı namazının ardından kılınacak.</p>
<h2>İlk sahurun bitiş (imsak) saatleri</h2>
<p>8 Şubat sabahı bazı illerde imsak vakitleri şöyle:</p>
{ILK_IMSAK}
<p>Tüm iller için <a href="{L:imsakiye/}">81 il imsakiye</a> sayfamıza bakabilirsiniz.</p>
<h2>İlk sahurda ne yemeli?</h2>
<p>Oruca alışma döneminde sahuru atlamamak, ilk günlerdeki baş ağrısı ve halsizliği azaltır. Protein (yumurta, peynir, yoğurt), yavaş sindirilen karbonhidrat (yulaf, tam buğday ekmeği) ve lif içeren bir tabak tercih edin. <a href="{L:menu/1-gun/}">1. günün sahur menüsü</a> ve <a href="{L:rehber/sahurda-ne-yemeli/}">sahurda ne yemeli</a> rehberimiz size fikir verebilir.</p>`,
  sss: [["2027 ilk sahur hangi gece?", "İlk sahura 7 Şubat'ı 8 Şubat'a bağlayan gece kalkılacak."], ["İlk teravih ne zaman kılınacak?", "İlk teravih namazı 7 Şubat 2027 Pazar akşamı kılınacak."]] },
{ slug: "kadir-gecesi-2027", baslik: "Kadir Gecesi 2027 Ne Zaman? Hangi Gün?", kisa: "Kadir Gecesi ne zaman?",
  hedef: "2027-03-05T19:00:00+03:00", hedefAd: "Kadir Gecesi'ne",
  ozet: "2027 Kadir Gecesi 5 Mart Cuma'yı 6 Mart Cumartesi'ye bağlayan gece idrak edilecek. Kadir Gecesi duası, ibadetleri ve o günün iftar saati.",
  govde: `<p>Diyanet'in takvimine göre <strong>2027 Kadir Gecesi, 5 Mart Cuma'yı 6 Mart Cumartesi'ye bağlayan gece</strong> idrak edilecek. Kur'an-ı Kerim'in indirilmeye başlandığı gece olarak kabul edilen Kadir Gecesi, Ramazan'ın 27. gecesi olarak ihya edilir.</p>
<h2>5 Mart iftar saatleri</h2>
{KADIR_IFTAR}
<h2>Kadir Gecesi'nde ne yapılır?</h2>
<p>Bu gece namaz kılmak, Kur'an okumak, tövbe ve istiğfar etmek, dua etmek tavsiye edilir. Peygamber Efendimizin Hz. Âişe'ye öğrettiği duayı <a href="{L:dualar/kadir-gecesi-duasi/}">Kadir Gecesi duası</a> sayfamızda bulabilirsiniz.</p>`,
  sss: [["2027 Kadir Gecesi hangi gün?", "Kadir Gecesi 5 Mart 2027 Cuma'yı 6 Mart'a bağlayan gecedir."]] },
{ slug: "ramazan-bayrami-2027", baslik: "Ramazan Bayramı 2027 Ne Zaman? Arefe Hangi Gün?", kisa: "Ramazan Bayramı ne zaman?",
  hedef: "2027-03-09T00:00:00+03:00", hedefAd: "Ramazan Bayramı'na",
  ozet: "2027 Ramazan Bayramı 9 Mart Salı başlıyor, 11 Mart Perşembe sona eriyor. Arefe 8 Mart Pazartesi.",
  govde: `<p>Diyanet takvimine göre <strong>2027 Ramazan Bayramı 9 Mart Salı günü başlıyor</strong> ve 11 Mart Perşembe günü sona eriyor. Arefe günü ise Ramazan'ın son günü olan 8 Mart Pazartesi.</p>
<h2>Bayram tarihleri</h2>
<ul><li><strong>Arefe:</strong> 8 Mart 2027 Pazartesi (son oruç)</li><li><strong>1. gün:</strong> 9 Mart 2027 Salı</li><li><strong>2. gün:</strong> 10 Mart 2027 Çarşamba</li><li><strong>3. gün:</strong> 11 Mart 2027 Perşembe</li></ul>
<h2>Bayram namazı saat kaçta?</h2>
<p>Ramazan Bayramı namazı 9 Mart Salı sabahı kılınacak. İlinizin bayram namazı saatini <a href="{L:bayram-namazi-saati/}">bayram namazı saatleri</a> sayfamızda bulabilirsiniz.</p>
<h2>Bayramda sağlıklı beslenme</h2>
<p>Bir ay boyunca iki öğüne alışan sindirim sistemini yormamak için bayram sabahını hafif bir kahvaltıyla açmak ve tatlıyı ölçülü tüketmek iyi olur. Ayrıntılar: <a href="{L:rehber/bayramda-saglikli-beslenme/}">Bayramda sağlıklı beslenme</a>.</p>`,
  sss: [["2027 Ramazan Bayramı hangi gün başlıyor?", "Ramazan Bayramı 9 Mart 2027 Salı günü başlıyor ve 11 Mart Perşembe günü sona eriyor."], ["2027 arefe günü ne zaman?", "Arefe günü 8 Mart 2027 Pazartesi."]] },
{ slug: "kurban-bayrami-2027", baslik: "Kurban Bayramı 2027 Ne Zaman? Arefe Hangi Gün?", kisa: "Kurban Bayramı ne zaman?",
  hedef: "2027-05-16T00:00:00+03:00", hedefAd: "Kurban Bayramı'na",
  ozet: "2027 Kurban Bayramı 16 Mayıs Pazar başlıyor, 19 Mayıs Çarşamba sona eriyor. Arefe 15 Mayıs Cumartesi. Bayram namazı saatleri ve bayram sofrası önerileri.",
  govde: `<p>Diyanet İşleri Başkanlığı'nın dini günler takvimine göre <strong>2027 Kurban Bayramı 16 Mayıs Pazar günü başlıyor</strong> ve dört gün sürerek 19 Mayıs Çarşamba günü sona eriyor. Arefe günü 15 Mayıs Cumartesi.</p>
<h2>Kurban Bayramı tarihleri</h2>
<ul><li><strong>Arefe:</strong> 15 Mayıs 2027 Cumartesi</li><li><strong>1. gün:</strong> 16 Mayıs 2027 Pazar</li><li><strong>2. gün:</strong> 17 Mayıs 2027 Pazartesi</li><li><strong>3. gün:</strong> 18 Mayıs 2027 Salı</li><li><strong>4. gün:</strong> 19 Mayıs 2027 Çarşamba</li></ul>
<p>Bayramın son günü, aynı zamanda Atatürk'ü Anma, Gençlik ve Spor Bayramı olan 19 Mayıs'a denk geliyor.</p>
<h2>Bayram namazı saat kaçta?</h2>
<p>Kurban Bayramı namazı 16 Mayıs Pazar sabahı kılınacak. İlinizin bayram namazı saatini <a href="{L:bayram-namazi-saati/}">bayram namazı saatleri</a> sayfamızda bulabilirsiniz.</p>
<h2>Kurban Bayramı sofrası</h2>
<p>Bayramda kırmızı et tüketimi artar. Kurban etinin doğru saklanması ve sindirimi yormayacak şekilde pişirilmesi için <a href="{L:rehber/kurban-eti-nasil-saklanir-pisirilir/}">kurban eti nasıl saklanır ve pişirilir</a> ile <a href="{L:rehber/kurban-bayraminda-saglikli-beslenme/}">Kurban Bayramı'nda sağlıklı beslenme</a> yazılarımıza göz atabilirsiniz.</p>`,
  sss: [["2027 Kurban Bayramı hangi gün başlıyor?", "2027 Kurban Bayramı 16 Mayıs Pazar başlıyor ve 19 Mayıs Çarşamba sona eriyor."], ["2027 Kurban Bayramı arefesi ne zaman?", "Arefe günü 15 Mayıs 2027 Cumartesi."]] },
{ slug: "berat-kandili-2027", baslik: "Berat Kandili 2027 Ne Zaman?", kisa: "Berat Kandili ne zaman?",
  hedef: "2027-01-22T19:00:00+03:00", hedefAd: "Berat Kandili'ne",
  ozet: "2027 Berat Kandili 22 Ocak Cuma akşamı idrak edilecek. Berat Kandili'nden 17 gün sonra Ramazan başlıyor.",
  govde: `<p>Diyanet takvimine göre <strong>Berat Kandili 22 Ocak 2027 Cuma</strong> günü idrak edilecek. Hicri takvimde 14 Şaban 1448'e denk gelen bu geceyi, Ramazan'ın başlangıcı izleyecek: Berat Kandili'nden 17 gün sonra, 8 Şubat'ta ilk oruç tutulacak.</p>
<h2>Ramazan'a hazırlık</h2>
<p>Berat Kandili, Ramazan'a hazırlığın başladığı dönem olarak da görülür. Bu haftalarda çay ve kahveyi kademeli azaltmak, uyku düzenini erkene çekmek ve kronik rahatsızlığı olanların hekimleriyle görüşmesi, oruca geçişi kolaylaştırır.</p>`,
  sss: [["2027 Berat Kandili hangi gün?", "Berat Kandili 22 Ocak 2027 Cuma günü idrak edilecek."]] },
{ slug: "mirac-kandili-2027", baslik: "Miraç Kandili 2027 Ne Zaman?", kisa: "Miraç Kandili ne zaman?",
  hedef: "2027-01-04T19:00:00+03:00", hedefAd: "Miraç Kandili'ne",
  ozet: "2027 Miraç Kandili 4 Ocak Pazartesi akşamı idrak edilecek. 2027'de Miraç Kandili yıl sonunda, 24 Aralık'ta bir kez daha idrak edilecek.",
  govde: `<p>Diyanet takvimine göre <strong>Miraç Kandili 4 Ocak 2027 Pazartesi</strong> günü idrak edilecek. Bu gün hicri takvimde 26 Recep 1448'e karşılık geliyor.</p>
<p>Hicri yılın miladi yıldan kısa olması nedeniyle 2027'de Miraç Kandili iki kez yaşanacak: ikincisi 24 Aralık 2027 Cuma akşamı idrak edilecek.</p>`,
  sss: [["2027 Miraç Kandili hangi gün?", "Miraç Kandili 4 Ocak 2027 Pazartesi günü idrak edilecek."]] },
{ slug: "uc-aylar-2026-2027", baslik: "Üç Aylar 2026-2027: Ne Zaman Başladı, Ne Zaman Bitiyor?", kisa: "Üç aylar takvimi",
  hedef: "2027-02-08T00:00:00+03:00", hedefAd: "Ramazan'ın başlamasına",
  ozet: "Üç aylar 10 Aralık 2026'da Regaip Kandili ile başladı. Miraç Kandili 4 Ocak, Berat Kandili 22 Ocak, Ramazan 8 Şubat 2027'de.",
  govde: `<p>Recep, Şaban ve Ramazan aylarından oluşan üç aylar, <strong>10 Aralık 2026 Perşembe</strong> günü Recep ayının başlamasıyla girdi ve aynı akşam Regaip Kandili idrak edildi. Üç aylar, Ramazan Bayramı'nın arifesi olan 8 Mart 2027'de sona erecek.</p>
<h2>Üç aylar ve kandil takvimi</h2>
{TAKVIM}`,
  sss: [["Üç aylar ne zaman başladı?", "Üç aylar 10 Aralık 2026 Perşembe günü Recep ayının başlamasıyla başladı."]] }
];

// Ana sayfadaki ve tarih sayfalarındaki takvim
const takvim = [
  ["2026-12-10", "Üç ayların başlangıcı ve Regaip Kandili"],
  ["2027-01-04", "Miraç Kandili"],
  ["2027-01-09", "Şaban ayının başlangıcı"],
  ["2027-01-22", "Berat Kandili"],
  ["2027-02-07", "İlk teravih ve ilk sahur gecesi"],
  ["2027-02-08", "Ramazan'ın başlangıcı, ilk oruç"],
  ["2027-03-05", "Kadir Gecesi"],
  ["2027-03-08", "Arefe, son oruç"],
  ["2027-03-09", "Ramazan Bayramı (9-11 Mart)"],
  ["2027-05-15", "Kurban Bayramı arefesi"],
  ["2027-05-16", "Kurban Bayramı (16-19 Mayıs)"]
];


// "Bozar mı" sayfalarının ortak bilgilendirme bölümü
const genelOlcu = `<h2>Orucu bozan şeylerin genel ölçüsü</h2>
<p>Diyanet İşleri Başkanlığı'nın açıklamalarına göre kural olarak orucu bozan şeyler, vücuda normal yollarla (ağız ve burun gibi) giren yiyecek, içecek, ilaç gibi maddeler ile cinsel ilişkidir. Deri yoluyla emilen ilaçlar, koklanan güzel kokular veya besin niteliği taşımayan tıbbi uygulamalar ise genellikle orucu bozmaz. Unutarak yapılan şeyler orucu bozmaz; asıl belirleyici olan, kişinin bilerek ve isteyerek hareket edip etmediğidir.</p>
<h2>Kaza mı, keffaret mi?</h2>
<p><strong>Kaza</strong>, bozulan veya tutulamayan bir orucun yerine Ramazan'dan sonra bir gün oruç tutmaktır. Hata ile (örneğin vakit girmedi sanarak) ya da hastalık gibi bir mazeret nedeniyle bozulan oruçlar için yalnızca kaza gerekir.</p>
<p><strong>Keffaret</strong> ise Ramazan orucunu meşru bir mazeret olmaksızın, bilerek ve isteyerek yiyip içerek veya cinsel ilişkiyle bozmanın karşılığıdır. Keffaret, bozulan günün kazasına ek olarak 60 gün aralıksız oruç tutmaktır; buna gücü yetmeyen kişi 60 yoksulu doyurur.</p>
<h2>Kimler oruç tutmayabilir?</h2>
<p>Hastalar, yolcular, hamile ve emziren kadınlar gibi oruç tutmakta zorlananlara dinen ruhsat tanınmıştır; mazeret ortadan kalkınca tutulamayan oruçlar kaza edilir. İyileşme umudu olmayan hastalar ve oruç tutamayacak kadar yaşlı olanlar ise tutamadıkları her gün için <strong>fidye</strong> verirler. Sağlık durumunuz oruç tutmanıza engel olabilecekse kararı hekiminizle birlikte verin.</p>`;

module.exports = { dualar, bozarmi, tarihler, takvim, KAYNAK_ORUC, genelOlcu };
