// 29 günlük Ramazan menüsü. Her gün: iftar (4 kap), sahur, günün tarifi, günün sağlık önerisi.
// Yeni gün/menü eklemek için aynı yapıda bir nesne ekleyin; build otomatik sayfa üretir.
module.exports = [
{
  gun: 1, baslik: "Klasik açılış",
  iftar: { corba: "Mercimek çorbası", ana: "Fırında tavuk but, sebzeli", yan: "Sade pirinç pilavı", tatli: "Sütlaç" },
  sahur: ["Haşlanmış yumurta", "Beyaz peynir ve zeytin (az tuzlu)", "Tam buğday ekmeği", "Domates, salatalık, yeşillik", "Bir avuç ceviz"],
  tarif: {
    ad: "Mercimek Çorbası", sure: "35 dk", kisi: 4,
    malzeme: ["1,5 su bardağı kırmızı mercimek", "1 adet kuru soğan", "1 adet havuç", "1 adet patates", "1 yemek kaşığı tereyağı", "1 tatlı kaşığı pul biber", "6-7 su bardağı sıcak su", "Tuz, kimyon"],
    adimlar: ["Mercimeği bol suda yıkayın.", "Soğan, havuç ve patatesi küp doğrayıp tereyağında 3-4 dakika kavurun.", "Mercimeği ve sıcak suyu ekleyin, kısık ateşte 25 dakika pişirin.", "Blenderdan geçirin, tuz ve kimyonla tatlandırın.", "Ayrı bir tavada pul biberi az tereyağında yakmadan kızdırıp üzerine gezdirin."]
  },
  oneri: { baslik: "İlk gün mideyi şaşırtmayın", metin: "Oruca alışma döneminde mide hacmi ve sindirim ritmi değişir. İlk iftarlarda büyük porsiyonlar yerine çorba ile başlayıp 10-15 dakika ara verin, ana yemeğe sonra geçin. Bu ara, tokluk sinyalinin beyne ulaşmasına zaman tanır." }
},
{
  gun: 2, baslik: "Hafif ve doyurucu",
  iftar: { corba: "Ezogelin çorbası", ana: "Zeytinyağlı taze fasulye", yan: "Bulgur pilavı ve yoğurt", tatli: "Mevsim meyvesi" },
  sahur: ["Menemen (az yağlı)", "Lor peyniri", "Çavdar ekmeği", "Yeşil biber, maydanoz", "1 kase yoğurt"],
  tarif: {
    ad: "Ezogelin Çorbası", sure: "40 dk", kisi: 4,
    malzeme: ["1 su bardağı kırmızı mercimek", "2 yemek kaşığı pirinç", "2 yemek kaşığı ince bulgur", "1 adet kuru soğan", "1 yemek kaşığı domates salçası", "1 tatlı kaşığı kuru nane", "7 su bardağı sıcak su", "Zeytinyağı, tuz"],
    adimlar: ["Mercimek, pirinç ve bulguru yıkayın.", "Soğanı zeytinyağında pembeleştirin, salçayı ekleyip kavurun.", "Bakliyatları ve suyu ekleyin, 30 dakika kısık ateşte pişirin.", "Tuz ve naneyi ekleyip 2 dakika daha kaynatın. İsterseniz limonla servis edin."]
  },
  oneri: { baslik: "Sahurda tuzu azaltın", metin: "Tuzlu peynir, zeytin, sucuk ve turşu gün içinde susuzluk hissini belirgin biçimde artırır. Peyniri birkaç saat suda bekletmek ya da az tuzlu çeşitleri tercih etmek, öğleden sonraki susuzluğu hafifletir." }
},
{
  gun: 3, baslik: "Ev yapımı lezzetler",
  iftar: { corba: "Yayla çorbası", ana: "Karnıyarık (fırında patlıcanla)", yan: "Şehriyeli pirinç pilavı", tatli: "Hurma ve ceviz" },
  sahur: ["Yulaf lapası (sütlü, muzlu)", "1 avuç badem", "Haşlanmış yumurta", "Salatalık"],
  tarif: {
    ad: "Fırın Patlıcanlı Karnıyarık", sure: "60 dk", kisi: 4,
    malzeme: ["4 adet bostan patlıcan", "250 g kıyma", "1 adet kuru soğan", "2 diş sarımsak", "2 adet domates", "2 adet sivri biber", "1 yemek kaşığı salça", "Maydanoz, tuz, karabiber"],
    adimlar: ["Patlıcanları alacalı soyun, az yağ sürüp 200°C fırında 20 dakika yumuşayana kadar pişirin (kızartmaya göre çok daha hafif olur).", "Soğan ve sarımsağı kavurup kıymayı ekleyin, suyunu çekene kadar pişirin.", "Doğranmış domates, biber ve salçayı ekleyip 5 dakika pişirin, maydanozu ilave edin.", "Patlıcanların ortasını yarıp harcı doldurun, üzerine domates-biber dizin.", "Yarım su bardağı salçalı su ile 180°C fırında 20 dakika pişirin."]
  },
  oneri: { baslik: "Kızartma yerine fırın", metin: "Kızartılmış patlıcan yağı sünger gibi çeker; aynı yemeği fırında pişirilmiş patlıcanla yapmak hem kaloriyi ciddi ölçüde düşürür hem de iftar sonrası ağırlık ve hazımsızlık hissini azaltır." }
},
{
  gun: 4, baslik: "Deniz esintisi",
  iftar: { corba: "Domates çorbası", ana: "Fırında somon veya hamsi buğulama", yan: "Roka-marul salatası", tatli: "Güllaç (küçük porsiyon)" },
  sahur: ["Peynirli omlet", "Tam buğday ekmeği", "Avokado veya zeytinyağlı domates", "1 bardak süt veya kefir"],
  tarif: {
    ad: "Fırında Limonlu Somon", sure: "25 dk", kisi: 4,
    malzeme: ["4 dilim somon fileto", "1 adet limon", "2 diş sarımsak", "2 yemek kaşığı zeytinyağı", "Dereotu", "Tuz, karabiber"],
    adimlar: ["Fırını 200°C'ye ısıtın.", "Zeytinyağı, rendelenmiş sarımsak, limon suyu ve dereotunu karıştırın.", "Somonları yağlı kağıda dizip sosu sürün, üzerlerine limon dilimleri koyun.", "15-18 dakika pişirin; balığın ortası opaklaşınca hazırdır."]
  },
  oneri: { baslik: "Haftada iki kez balık", metin: "Balık, kaliteli protein ve omega-3 yağ asitleri sağlar. Ramazan boyunca da haftada en az iki öğün balık planlamak, kırmızı et ağırlıklı iftar sofralarını dengeler." }
},
{
  gun: 5, baslik: "Baklagil günü",
  iftar: { corba: "Tarhana çorbası", ana: "Kuru fasulye (az yağlı)", yan: "Bulgur pilavı, turşusuz salata", tatli: "Kayısı tatlısı" },
  sahur: ["Yumurtalı ıspanak", "Beyaz peynir", "Tam tahıllı ekmek", "Ceviz", "Kuru kayısı (2-3 adet)"],
  tarif: {
    ad: "Etsiz Kuru Fasulye", sure: "1 sa 15 dk (ıslatma hariç)", kisi: 4,
    malzeme: ["2 su bardağı kuru fasulye (bir gece ıslatılmış)", "1 adet kuru soğan", "1 yemek kaşığı domates salçası", "1 yemek kaşığı biber salçası", "2 yemek kaşığı zeytinyağı", "1 tatlı kaşığı pul biber", "Tuz"],
    adimlar: ["Islattığınız fasulyeyi haşlayın, ilk suyunu dökün (şişkinliği azaltır).", "Soğanı zeytinyağında kavurup salçaları ekleyin.", "Fasulye ve üzerini 2 parmak geçecek kadar sıcak su ekleyin.", "Kısık ateşte fasulyeler yumuşayana kadar 50-60 dakika pişirin, tuzu en son ekleyin."]
  },
  oneri: { baslik: "Baklagillerde şişkinliğe karşı", metin: "Kuru baklagilleri bir gece suda bekletip ilk haşlama suyunu dökmek, gaz yapan oligosakkaritlerin bir kısmını uzaklaştırır. Yanına kimyon eklemek ve iyi çiğnemek de rahatlatır." }
},
{
  gun: 6, baslik: "Anadolu sofrası",
  iftar: { corba: "Düğün çorbası", ana: "Etli nohut", yan: "Pirinç pilavı, cacık", tatli: "Muhallebi" },
  sahur: ["Sucuksuz yumurta (sahanda)", "Lor peyniri, maydanoz", "Çavdar ekmeği", "Domates", "1 kase yoğurt"],
  tarif: {
    ad: "Etli Nohut", sure: "1 sa 30 dk (ıslatma hariç)", kisi: 4,
    malzeme: ["2 su bardağı nohut (bir gece ıslatılmış)", "250 g kuşbaşı dana eti", "1 adet kuru soğan", "1 yemek kaşığı salça", "1 yemek kaşığı tereyağı", "Tuz, karabiber, pul biber"],
    adimlar: ["Nohutları haşlayıp suyunu süzün.", "Eti tencerede kendi suyunu çekene kadar pişirin, soğanı ekleyip kavurun.", "Salça ve tereyağını ilave edin.", "Nohut ve sıcak su ekleyip kısık ateşte 45-60 dakika pişirin."]
  },
  oneri: { baslik: "Sahurda protein şart", metin: "Yumurta, peynir, yoğurt gibi protein kaynakları mideden daha yavaş boşalır ve tokluk hormonlarını uyarır. Sahuru yalnızca ekmek ve çayla geçiştirmek, öğlen saatlerinde güçlü bir açlık hissine yol açar." }
},
{
  gun: 7, baslik: "Hafta sonu ziyafeti",
  iftar: { corba: "Tavuk suyuna şehriye çorbası", ana: "Fırında köfte ve patates", yan: "Çoban salata", tatli: "Fırın sütlaç" },
  sahur: ["Yulaflı gözleme (az yağlı tavada)", "Beyaz peynir", "Domates-salatalık", "Ayran"],
  tarif: {
    ad: "Fırında Köfte Patates", sure: "50 dk", kisi: 4,
    malzeme: ["500 g kıyma", "1 adet rendelenmiş soğan", "1 dilim bayat ekmek içi", "1 adet yumurta", "4 adet patates", "2 adet domates, 2 adet biber", "Kimyon, tuz, karabiber, maydanoz"],
    adimlar: ["Kıyma, soğan, ekmek içi, yumurta ve baharatları yoğurun; 20 dakika buzdolabında dinlendirin.", "Patatesleri elma dilim doğrayın, az zeytinyağı ve tuzla karıştırın.", "Köfteleri şekillendirip patates, domates ve biberle tepsiye dizin.", "Yarım su bardağı salçalı su gezdirip 200°C fırında 35 dakika pişirin."]
  },
  oneri: { baslik: "Yavaş yiyin", metin: "Tokluk hissinin oluşması yaklaşık 20 dakika sürer. Uzun açlıktan sonra hızlı yemek, ihtiyacınızdan çok daha fazlasını yemenize ve iftar sonrası şişkinliğe neden olur. Lokmaları küçük alın, çatalı ara ara bırakın." }
},
{
  gun: 8, baslik: "Zeytinyağlılar",
  iftar: { corba: "Sebze çorbası", ana: "Tavuk sote", yan: "Zeytinyağlı enginar", tatli: "Hurma ve süt" },
  sahur: ["Yulaf lapası, tarçın ve ceviz", "Haşlanmış yumurta", "1 adet muz", "Bol su"],
  tarif: {
    ad: "Sebzeli Tavuk Sote", sure: "30 dk", kisi: 4,
    malzeme: ["500 g tavuk göğsü", "2 adet sivri biber, 1 adet kırmızı biber", "1 adet soğan", "2 adet domates", "1 yemek kaşığı zeytinyağı", "Kekik, tuz, karabiber"],
    adimlar: ["Tavukları kuşbaşı doğrayın, zeytinyağında suyunu çekene kadar yüksek ateşte soteleyin.", "Soğan ve biberleri ekleyip 5 dakika pişirin.", "Rendelenmiş domatesi ekleyin, kısık ateşte 10 dakika pişirin.", "Kekik, tuz ve karabiberle tatlandırın."]
  },
  oneri: { baslik: "Suyu gece boyunca yayın", metin: "İftarla sahur arasında 8-10 bardak suyu tek seferde değil, saat başı bir-iki bardak olacak şekilde dağıtın. Sahurda bir anda 1 litre içmek böbreklerin fazlasını hızla atmasına yol açar; vücutta tutulmaz." }
},
{
  gun: 9, baslik: "Karadeniz usulü",
  iftar: { corba: "Lahana çorbası", ana: "Hamsili pilav (ya da fırın hamsi)", yan: "Mevsim salatası", tatli: "Laz böreği (küçük dilim)" },
  sahur: ["Mıhlama yerine peynirli yumurta (az yağlı)", "Mısır ekmeği", "Domates, yeşillik", "Ayran"],
  tarif: {
    ad: "Fırında Hamsi", sure: "25 dk", kisi: 4,
    malzeme: ["750 g hamsi (temizlenmiş)", "2 adet domates", "1 adet limon", "2 yemek kaşığı zeytinyağı", "Mısır unu (az)", "Tuz, maydanoz"],
    adimlar: ["Hamsileri yıkayıp süzün, hafif tuzlayın.", "Tepsiye ince dilim domatesleri dizin.", "Hamsileri balıksırtı şeklinde üzerine yerleştirin, az mısır unu serpin.", "Zeytinyağı gezdirip 220°C fırında 15 dakika pişirin; limonla servis edin."]
  },
  oneri: { baslik: "Çay ve kahvede ölçü", metin: "İftardan sonra art arda içilen demli çay ve kahve, uyku kalitesini bozabilir ve fazlası idrar miktarını artırır. Gece boyunca 2-3 bardak açık çayı aşmamaya, sahurda ise kafeini sınırlamaya çalışın." }
},
{
  gun: 10, baslik: "Akdeniz tabağı",
  iftar: { corba: "Brokoli çorbası", ana: "Zeytinyağlı biber dolması", yan: "Yoğurt, közlenmiş patlıcan salatası", tatli: "İncir tatlısı" },
  sahur: ["Menemen", "Lor peyniri, zeytin (az)", "Tam buğday ekmeği", "Kefir"],
  tarif: {
    ad: "Zeytinyağlı Biber Dolması", sure: "60 dk", kisi: 4,
    malzeme: ["10 adet dolmalık biber", "1,5 su bardağı pirinç", "2 adet kuru soğan", "1 yemek kaşığı salça", "1/3 su bardağı zeytinyağı", "1 tatlı kaşığı kuru nane, karabiber, yenibahar", "Maydanoz, dereotu, tuz"],
    adimlar: ["Soğanı zeytinyağında kavurun, yıkanmış pirinci ekleyip 3 dakika çevirin.", "Salça, baharatlar ve yarım su bardağı sıcak su ekleyip pirinç suyu çekene kadar pişirin; yeşillikleri ilave edin.", "Biberleri iç harçla 3/4 oranında doldurun, kapaklarını kapatın.", "Tencereye dizip 1,5 su bardağı sıcak su ekleyin; kısık ateşte 35-40 dakika pişirin. Ilık servis edin."]
  },
  oneri: { baslik: "Lif dostunuzdur", metin: "Oruçta kabızlık sık görülen bir şikayettir. Sebze yemekleri, salata, tam tahıllar ve kuru baklagiller lif alımını artırır; liflerin işini yapabilmesi için de su tüketimi yeterli olmalıdır." }
},
{
  gun: 11, baslik: "Kolay ve pratik",
  iftar: { corba: "Mercimekli sebze çorbası", ana: "Fırında tavuk kanat (yoğurtlu marine)", yan: "Bulgur salatası (kısır)", tatli: "Meyveli yoğurt" },
  sahur: ["Yumurtalı ekmek yerine haşlanmış yumurta", "Beyaz peynir", "Domates, salatalık", "Ceviz ve 1 adet hurma"],
  tarif: {
    ad: "Yoğurtlu Fırın Tavuk", sure: "45 dk (+ marine)", kisi: 4,
    malzeme: ["1 kg tavuk kanat veya but", "1 su bardağı yoğurt", "1 yemek kaşığı salça", "2 diş sarımsak", "1 yemek kaşığı zeytinyağı", "Kırmızı toz biber, kekik, tuz"],
    adimlar: ["Yoğurt, salça, sarımsak, zeytinyağı ve baharatları karıştırın.", "Tavukları sosa bulayıp en az 1 saat (sahurda hazırlarsanız iftara kadar) buzdolabında bekletin.", "Tepsiye dizip 200°C fırında 35-40 dakika, üzerleri kızarana kadar pişirin."]
  },
  oneri: { baslik: "İftarı hazırlıkla kolaylaştırın", metin: "Sahurda 5 dakika ayırıp akşamın etini marine etmek ya da bakliyatı ıslatmak, iftar öncesindeki yorgun ve aç saatlerde hazır gıdalara ve kızartmalara yönelme ihtimalini azaltır." }
},
{
  gun: 12, baslik: "Ege mutfağı",
  iftar: { corba: "Kabak çorbası", ana: "İzmir köfte", yan: "Zeytinyağlı börülce", tatli: "Hurma, kuru incir" },
  sahur: ["Otlu peynirli omlet", "Tam tahıllı ekmek", "Zeytinyağlı domates", "Yoğurt"],
  tarif: {
    ad: "Fırında İzmir Köfte", sure: "55 dk", kisi: 4,
    malzeme: ["500 g kıyma", "1 adet rendelenmiş soğan", "1 adet yumurta", "3 adet patates", "3 adet sivri biber, 2 adet domates", "1 yemek kaşığı salça", "Kimyon, tuz, karabiber"],
    adimlar: ["Kıyma, soğan, yumurta ve baharatları yoğurup uzun köfteler yapın.", "Patatesleri elma dilim kesip tepsiye köftelerle sırayla dizin.", "Aralara biber ve domates yerleştirin.", "1 su bardağı salçalı sıcak suyu gezdirip 200°C fırında 40 dakika pişirin."]
  },
  oneri: { baslik: "Pideye dikkat", metin: "Ramazan pidesi sıcakken çok lezzetlidir ama porsiyonu kolay kaçar. Bir pidenin dörtte biri ya da üçte biri, çorba ve ana yemekle birlikte çoğu yetişkin için yeterli bir ekmek miktarıdır." }
},
{
  gun: 13, baslik: "Güneydoğu esintisi",
  iftar: { corba: "Ezogelin", ana: "Patlıcan kebabı (fırında)", yan: "Bulgur pilavı, sumaklı soğan", tatli: "Şekerpare yerine fırın ayva" },
  sahur: ["Yeşil mercimek salatası", "Haşlanmış yumurta", "Lor peyniri", "Bazlama (yarım)"],
  tarif: {
    ad: "Fırın Ayva Tatlısı (az şekerli)", sure: "60 dk", kisi: 4,
    malzeme: ["2 adet ayva", "3 yemek kaşığı toz şeker", "4-5 adet karanfil", "1 su bardağı su", "Ceviz içi, kaymak veya yoğurt (servis için)"],
    adimlar: ["Ayvaları soyup ikiye kesin, çekirdek yatağını çıkarın (çekirdekleri atmayın).", "Ayvaları tepsiye dizip şeker, karanfil ve çekirdekleri serpiştirin.", "Suyu ekleyip üzerini folyoyla kapatın; 180°C fırında 45 dakika pişirin.", "Folyoyu açıp 10 dakika daha pişirin, ceviz ve yoğurtla servis edin."]
  },
  oneri: { baslik: "Şerbetli tatlıları sınırlayın", metin: "İftardan hemen sonra yenen şerbetli tatlılar kan şekerini hızla yükseltip düşürür; bu da kısa süre sonra yeniden acıkmaya ve halsizliğe yol açar. Tatlıyı iftardan 1-2 saat sonra, sütlü veya meyveli seçeneklerden küçük bir porsiyon olarak tercih edin." }
},
{
  gun: 14, baslik: "Hafif akşam",
  iftar: { corba: "Yoğurtlu şehriye çorbası", ana: "Sebzeli bulgur pilavı üzerine ızgara tavuk", yan: "Mevsim salatası", tatli: "Elma tatlısı (fırın)" },
  sahur: ["Yulaflı muzlu pankek (şekersiz)", "Yoğurt", "1 avuç fındık", "Bol su"],
  tarif: {
    ad: "Sebzeli Bulgur Pilavı", sure: "30 dk", kisi: 4,
    malzeme: ["2 su bardağı pilavlık bulgur", "1 adet soğan", "1 adet kırmızı biber, 2 adet yeşil biber", "1 adet domates", "1 yemek kaşığı salça", "1 yemek kaşığı tereyağı", "3,5 su bardağı sıcak su", "Tuz, karabiber"],
    adimlar: ["Soğan ve biberleri tereyağında kavurun.", "Domates ve salçayı ekleyip 3 dakika pişirin.", "Bulguru ekleyip çevirin, sıcak su ve tuzu ilave edin.", "Suyunu çekene kadar kısık ateşte pişirin, 10 dakika demlendirin."]
  },
  oneri: { baslik: "İftar sonrası hafif yürüyüş", metin: "İftardan 1-1,5 saat sonra 20-30 dakikalık sakin bir yürüyüş sindirime yardımcı olur ve kan şekerinin dengelenmesini destekler. Yoğun egzersizi ise oruçluyken değil, iftardan sonraya planlayın." }
},
{
  gun: 15, baslik: "Ramazan'ın yarısı",
  iftar: { corba: "Mercimek çorbası", ana: "Hünkar beğendi (hafifletilmiş)", yan: "Pirinç pilavı", tatli: "Güllaç" },
  sahur: ["Sebzeli omlet", "Beyaz peynir", "Tam buğday ekmeği", "Kefir", "Kuru kayısı"],
  tarif: {
    ad: "Hafifletilmiş Hünkar Beğendi", sure: "60 dk", kisi: 4,
    malzeme: ["400 g kuşbaşı dana eti", "1 adet soğan, 2 adet domates, 1 adet biber", "1 yemek kaşığı salça", "4 adet patlıcan (közlenmiş)", "1 yemek kaşığı tereyağı, 1 yemek kaşığı un", "1,5 su bardağı süt", "Rendelenmiş kaşar (2 yemek kaşığı), tuz"],
    adimlar: ["Eti kendi suyunda pişirip soğan, biber, domates ve salçayla 40 dakika kısık ateşte pişirin.", "Közlenmiş patlıcanları kabuklarından ayırıp ince kıyın.", "Tereyağında unu kavurup sütü yavaşça ekleyin, koyulaşınca patlıcan ve kaşarı ilave edin.", "Beğendiyi tabağa yayıp üzerine eti koyarak servis edin."]
  },
  oneri: { baslik: "Ara kontrol: Nasıl hissediyorsunuz?", metin: "Ramazan'ın ortasında baş ağrısı, aşırı halsizlik veya baş dönmesi yaşıyorsanız; uyku, su tüketimi ve sahur düzeninizi gözden geçirin. Kronik bir hastalığınız varsa ve şikayetleriniz sürüyorsa hekiminize danışın." }
},
{
  gun: 16, baslik: "Fırından gelenler",
  iftar: { corba: "Tarhana çorbası", ana: "Fırında sebzeli tavuk (güveç)", yan: "Cacık", tatli: "Kabak tatlısı (az şekerli)" },
  sahur: ["Yumurta, avokado", "Çavdar ekmeği", "Domates, roka", "1 kase yoğurt, 1 tatlı kaşığı bal"],
  tarif: {
    ad: "Tavuk Güveç", sure: "60 dk", kisi: 4,
    malzeme: ["500 g tavuk but (kemiksiz)", "1 adet patlıcan, 1 adet kabak", "2 adet biber, 2 adet domates", "1 adet soğan", "1 yemek kaşığı salça", "2 yemek kaşığı zeytinyağı", "Kekik, tuz, karabiber"],
    adimlar: ["Tavuk ve sebzeleri iri küp doğrayın.", "Salça, zeytinyağı, baharatlar ve yarım su bardağı suyu karıştırın.", "Tüm malzemeyi güveç kabına koyup sosu dökün.", "Üzerini kapatıp 200°C fırında 40 dakika, kapağını açıp 10 dakika daha pişirin."]
  },
  oneri: { baslik: "Uyku da beslenme kadar önemli", metin: "Sahur için kalkılan gecelerde toplam uyku süresi kısalır. İftardan sonra ekrana bakma süresini azaltıp erken yatmak ya da gün içinde 20 dakikalık kısa bir şekerleme yapmak, iştah ve enerji dengesine olumlu katkı sağlar." }
},
{
  gun: 17, baslik: "Bakliyat ve tahıl",
  iftar: { corba: "Ezogelin", ana: "Yeşil mercimek yemeği", yan: "Bulgur pilavı, yoğurt", tatli: "Hurma ve badem" },
  sahur: ["Yulaf lapası, elma ve tarçın", "Haşlanmış yumurta", "Ceviz", "Bol su"],
  tarif: {
    ad: "Yeşil Mercimek Yemeği", sure: "45 dk", kisi: 4,
    malzeme: ["1,5 su bardağı yeşil mercimek", "1 adet soğan", "1 adet havuç", "1 yemek kaşığı salça", "2 yemek kaşığı pirinç veya bulgur", "2 yemek kaşığı zeytinyağı", "Pul biber, tuz"],
    adimlar: ["Mercimeği yıkayıp 10 dakika haşlayın, suyunu süzün.", "Soğan ve havucu zeytinyağında kavurup salçayı ekleyin.", "Mercimek, pirinç ve 4 su bardağı sıcak suyu ekleyin.", "Kısık ateşte 25-30 dakika pişirin, tuz ve pul biberle tatlandırın."]
  },
  oneri: { baslik: "Sahurda kompleks karbonhidrat", metin: "Yulaf, bulgur, tam tahıllı ekmek ve baklagiller, beyaz ekmek ve şekerli gıdalara göre daha yavaş sindirilir. Bu sayede enerji gün boyu daha dengeli salınır ve açlık daha geç başlar." }
},
{
  gun: 18, baslik: "Misafir sofrası",
  iftar: { corba: "Düğün çorbası", ana: "Kuzu tandır (yağsız kısımlardan)", yan: "İç pilav (küçük porsiyon)", tatli: "Sütlü irmik tatlısı" },
  sahur: ["Menemen", "Beyaz peynir, zeytin (az)", "Tam buğday ekmeği", "Ayran"],
  tarif: {
    ad: "Fırında Kuzu Tandır", sure: "3 sa", kisi: 6,
    malzeme: ["1,5 kg kuzu kol veya but", "2 adet soğan", "4 diş sarımsak", "1 tatlı kaşığı kekik", "1 su bardağı sıcak su", "Tuz, karabiber"],
    adimlar: ["Eti tuz, karabiber ve kekikle ovun.", "Tepsiye halka doğranmış soğanları serip eti üzerine koyun, sarımsakları ekleyin.", "Suyu ekleyip üzerini folyoyla sıkıca kapatın.", "160°C fırında 2,5 saat pişirin; folyoyu açıp 220°C'de 15 dakika üzerini kızartın. Servis ederken görünür yağları ayırın."]
  },
  oneri: { baslik: "Kalabalık sofrada porsiyon kontrolü", metin: "Misafirli iftarlarda çok çeşit olduğunda her şeyden tatma isteği porsiyonları büyütür. Tabağınızın yarısını salata ve sebzeye, dörtte birini proteine, dörtte birini pilav veya ekmeğe ayırmak pratik bir yöntemdir." }
},
{
  gun: 19, baslik: "Sebze ağırlıklı",
  iftar: { corba: "Mantar çorbası", ana: "Etli kabak dolması", yan: "Yoğurt", tatli: "Meyve salatası" },
  sahur: ["Peynirli, yeşillikli omlet", "Çavdar ekmeği", "Domates, salatalık", "Bir avuç fındık"],
  tarif: {
    ad: "Etli Kabak Dolması", sure: "60 dk", kisi: 4,
    malzeme: ["6 adet dolmalık kabak", "250 g kıyma", "1/2 su bardağı pirinç", "1 adet soğan", "1 adet domates", "1 yemek kaşığı salça", "Nane, maydanoz, tuz, karabiber"],
    adimlar: ["Kabakları ikiye kesip içlerini oyun.", "Kıyma, pirinç, rendelenmiş soğan ve domates, baharatlar ve yeşillikleri yoğurun.", "Kabakları doldurup tencereye dizin.", "Salçalı sıcak su ekleyip kısık ateşte 40 dakika pişirin; yoğurtla servis edin."]
  },
  oneri: { baslik: "Hurma ile açmanın faydası", metin: "Hurma, uzun açlıktan sonra hızla enerji sağlayan doğal şeker ve lif içerir. Bir-iki hurma ve su ile orucu açıp birkaç dakika bekledikten sonra yemeğe geçmek, mideyi yavaşça hazırlar." }
},
{
  gun: 20, baslik: "Sıcak ve doyurucu",
  iftar: { corba: "Paça yerine tavuk suyu çorbası", ana: "Fırında mantı (az yağlı sosla)", yan: "Mevsim salatası", tatli: "Hurma" },
  sahur: ["Yoğurtlu yulaf (overnight oats)", "Haşlanmış yumurta", "Ceviz, chia veya keten tohumu", "Su"],
  tarif: {
    ad: "Gece Bekletilen Yulaf (Overnight Oats)", sure: "5 dk (+1 gece)", kisi: 1,
    malzeme: ["4 yemek kaşığı yulaf ezmesi", "1 kase yoğurt", "1/2 su bardağı süt", "1 tatlı kaşığı chia tohumu", "1 tatlı kaşığı bal", "1/2 muz veya bir avuç meyve", "Tarçın, ceviz"],
    adimlar: ["Yulaf, yoğurt, süt, chia ve balı bir kavanozda karıştırın.", "Kapağını kapatıp iftardan sonra buzdolabına koyun.", "Sahurda üzerine meyve, tarçın ve ceviz ekleyerek tüketin."]
  },
  oneri: { baslik: "Sahuru pratik hale getirin", metin: "Gece hazırlanan yulaf kasesi, sahurda uykulu halde hazırlık yapma zahmetini ortadan kaldırır. Yoğurt ve sütten protein, yulaftan yavaş sindirilen karbonhidrat ve lif alırsınız." }
},
{
  gun: 21, baslik: "Son on gün başlıyor",
  iftar: { corba: "Mercimek çorbası", ana: "Izgara köfte", yan: "Piyaz", tatli: "Sütlaç" },
  sahur: ["Sahanda yumurta", "Lor peyniri", "Tam buğday ekmeği", "Domates, yeşillik", "Kefir"],
  tarif: {
    ad: "Piyaz", sure: "15 dk", kisi: 4,
    malzeme: ["2 su bardağı haşlanmış kuru fasulye", "1 adet kırmızı soğan", "2 adet domates", "Yarım demet maydanoz", "2 yemek kaşığı zeytinyağı", "1 yemek kaşığı sirke veya limon suyu", "Sumak, tuz", "2 adet haşlanmış yumurta (isteğe bağlı)"],
    adimlar: ["Soğanı piyazlık doğrayıp sumak ve tuzla ovun.", "Fasulye, doğranmış domates ve maydanozu ekleyin.", "Zeytinyağı ve sirkeyi çırpıp salataya dökün.", "Üzerini dilimlenmiş yumurtayla süsleyin."]
  },
  oneri: { baslik: "Son on günde enerjiyi koruyun", metin: "Teravih, ibadet ve yoğun programla son on gün daha yorucu geçebilir. Sahuru atlamamak, iftarda dengeli bir tabak kurmak ve uyku düzenini korumak bu dönemde özellikle önemlidir." }
},
{
  gun: 22, baslik: "Klasik Türk mutfağı",
  iftar: { corba: "Yayla çorbası", ana: "Etli taze fasulye", yan: "Pirinç pilavı", tatli: "Mevsim meyvesi" },
  sahur: ["Yulaf lapası", "Haşlanmış yumurta", "Beyaz peynir", "Ceviz, 2 kuru incir"],
  tarif: {
    ad: "Yayla Çorbası", sure: "30 dk", kisi: 4,
    malzeme: ["1/2 su bardağı pirinç", "1,5 su bardağı yoğurt", "1 adet yumurta sarısı", "1 yemek kaşığı un", "6 su bardağı su veya tavuk suyu", "1 yemek kaşığı tereyağı, 1 tatlı kaşığı kuru nane", "Tuz"],
    adimlar: ["Pirinci suda yumuşayana kadar haşlayın.", "Yoğurt, yumurta sarısı ve unu çırpın.", "Çorbadan birkaç kepçe alıp yoğurtlu karışıma ekleyerek ılıştırın, sonra tencereye dökün.", "Sürekli karıştırarak bir taşım kaynatın. Tereyağında naneyi kızdırıp üzerine gezdirin."]
  },
  oneri: { baslik: "Yoğurt ve kefirin yeri", metin: "Yoğurt, kefir ve ayran hem protein hem sıvı sağlar. Sahurda bir kase yoğurt eklemek tokluk süresini uzatabilir; ayranda ise tuz miktarına dikkat edin." }
},
{
  gun: 23, baslik: "Balık ve yeşillik",
  iftar: { corba: "Balık çorbası", ana: "Fırında levrek", yan: "Roka salatası, közlenmiş sebzeler", tatli: "Tahin-pekmez (1'er kaşık)" },
  sahur: ["Ispanaklı yumurta", "Tam tahıllı ekmek", "Domates", "Yoğurt"],
  tarif: {
    ad: "Kağıtta Levrek", sure: "30 dk", kisi: 4,
    malzeme: ["4 adet levrek fileto", "1 adet kabak, 1 adet havuç", "1 adet domates", "1 adet limon", "2 yemek kaşığı zeytinyağı", "Dereotu, tuz, karabiber"],
    adimlar: ["Sebzeleri ince jülyen doğrayın.", "Her fileto için bir yağlı kağıt hazırlayın; sebzeleri altına, balığı üstüne koyun.", "Zeytinyağı, limon, dereotu ve baharat ekleyip kağıdı paket şeklinde kapatın.", "200°C fırında 18-20 dakika pişirin."]
  },
  oneri: { baslik: "Tahin-pekmez ölçülü", metin: "Tahin-pekmez besleyici ama enerji yoğunluğu yüksek bir ikilidir. Bir-iki yemek kaşığı yeterlidir; kaşık kaşık tüketildiğinde iftar sonrası kalori kolayca yükselir." }
},
{
  gun: 24, baslik: "Anneanne yemekleri",
  iftar: { corba: "Tarhana", ana: "Fırında sebzeli kıymalı patates oturtma", yan: "Cacık", tatli: "Ayva tatlısı (küçük)" },
  sahur: ["Menemen", "Beyaz peynir", "Çavdar ekmeği", "Ayran", "1 adet hurma"],
  tarif: {
    ad: "Tarhana Çorbası", sure: "20 dk", kisi: 4,
    malzeme: ["4 yemek kaşığı ev tarhanası", "1 yemek kaşığı domates salçası", "1 yemek kaşığı tereyağı", "6 su bardağı su", "Kuru nane, tuz"],
    adimlar: ["Tarhanayı 1 su bardağı soğuk suda 10 dakika bekletin.", "Tereyağında salçayı kavurun, kalan suyu ekleyin.", "Kaynayınca tarhanalı suyu sürekli karıştırarak ilave edin.", "Kısık ateşte 10 dakika pişirip nane ile servis edin."]
  },
  oneri: { baslik: "Mide yanması yaşıyorsanız", metin: "Asitli, baharatlı, kızartılmış ve çok yağlı yiyecekler iftar sonrası mide yanmasını tetikleyebilir. Porsiyonu küçültmek, yemekten sonra 2-3 saat uzanmamak ve gece geç saatte yemek yememek şikayetleri azaltır." }
},
{
  gun: 25, baslik: "Hafif ama lezzetli",
  iftar: { corba: "Kremasız brokoli çorbası", ana: "Izgara tavuk şiş", yan: "Kinoa veya bulgur salatası", tatli: "Muhallebi" },
  sahur: ["Yulaflı muz pankek", "Yoğurt", "Ceviz", "Su ve bitki çayı"],
  tarif: {
    ad: "Tavuk Şiş", sure: "30 dk (+ marine)", kisi: 4,
    malzeme: ["600 g tavuk göğsü", "1/2 su bardağı yoğurt", "1 yemek kaşığı zeytinyağı", "1 tatlı kaşığı biber salçası", "1 diş sarımsak", "Kekik, kimyon, tuz", "Şiş için biber, soğan"],
    adimlar: ["Tavukları kuşbaşı doğrayın.", "Yoğurt, salça, zeytinyağı, sarımsak ve baharatlarla marine edip 1 saat bekletin.", "Biber ve soğanla sırayla şişlere dizin.", "Izgarada ya da 220°C fırında 15-20 dakika çevirerek pişirin."]
  },
  oneri: { baslik: "Hazır içecekler yerine su", metin: "Gazlı ve şekerli içecekler hem susuzluğu gidermez hem de boş kalori ekler. Su, maden suyu (tuz miktarına dikkat ederek), ayran ve şekersiz komposto daha iyi seçeneklerdir." }
},
{
  gun: 26, baslik: "Kadir Gecesi sofrası",
  iftar: { corba: "Düğün çorbası", ana: "Etli bamya veya etli bezelye", yan: "Pirinç pilavı", tatli: "Güllaç" },
  sahur: ["Sebzeli omlet", "Lor peyniri", "Tam buğday ekmeği", "Kefir"],
  tarif: {
    ad: "Güllaç", sure: "30 dk (+ dinlenme)", kisi: 8,
    malzeme: ["8 yaprak güllaç", "1,5 litre süt", "1 su bardağı toz şeker (isteğe göre azaltın)", "1 su bardağı dövülmüş ceviz", "1 tatlı kaşığı gül suyu", "Nar taneleri"],
    adimlar: ["Sütü şekerle ılıtın (kaynatmayın), gül suyunu ekleyin.", "Tepsiye 2 yaprak güllaç serip her birine bir kepçe süt gezdirin.", "Yarım katta ceviz serpin, kalan yaprakları sütleyerek üzerine yerleştirin.", "Kalan sütü dökün, en az 2 saat buzdolabında bekletin; nar ile servis edin."]
  },
  oneri: { baslik: "Güllaç hafif bir tatlıdır", metin: "Şerbet yerine sütle hazırlanan güllaç, şerbetli tatlılara göre daha hafif bir seçenektir. Şeker miktarını tarifteki ölçünün yarısına indirseniz bile lezzetinden çok şey kaybetmez." }
},
{
  gun: 27, baslik: "Kadir Gecesi'nin ertesi",
  iftar: { corba: "Mercimek çorbası", ana: "Fırında sebzeli balık", yan: "Mevsim salatası", tatli: "Hurma ve süt" },
  sahur: ["Haşlanmış yumurta", "Avokado", "Tam tahıllı ekmek", "Yoğurt, bal"],
  tarif: {
    ad: "Fırında Sebzeli Balık", sure: "35 dk", kisi: 4,
    malzeme: ["4 parça beyaz etli balık (levrek, çipura vb.)", "2 adet patates (ince dilim)", "1 adet kırmızı soğan", "1 adet biber, 1 adet domates", "2 yemek kaşığı zeytinyağı", "Limon, kekik, tuz"],
    adimlar: ["Patatesleri ince dilimleyip tepsiye dizin, 10 dakika fırınlayın.", "Soğan, biber ve domatesi üzerine ekleyin.", "Balıkları sebzelerin üzerine yerleştirip zeytinyağı, limon ve kekik gezdirin.", "200°C fırında 20 dakika pişirin."]
  },
  oneri: { baslik: "Gece uyanıklığında atıştırma tuzağı", metin: "İbadetle geçen uzun gecelerde çekirdek, kuruyemiş ve tatlı atıştırmaları fark etmeden çoğalır. Yanınızda su ve birkaç parça meyve bulundurmak daha hafif bir alternatif sunar." }
},
{
  gun: 28, baslik: "Bayram hazırlığı",
  iftar: { corba: "Yayla çorbası", ana: "Fırında tavuk", yan: "Bulgur pilavı, cacık", tatli: "Meyve" },
  sahur: ["Menemen", "Beyaz peynir", "Çavdar ekmeği", "Ayran", "Ceviz"],
  tarif: {
    ad: "Fırında Bütün Tavuk", sure: "1 sa 30 dk", kisi: 6,
    malzeme: ["1 adet bütün tavuk (1,5 kg)", "2 yemek kaşığı zeytinyağı", "1 tatlı kaşığı salça", "3 diş sarımsak", "1 adet limon", "Kekik, kırmızı biber, tuz", "Patates, havuç (isteğe bağlı)"],
    adimlar: ["Zeytinyağı, salça, ezilmiş sarımsak ve baharatlarla sos hazırlayın.", "Tavuğun her yerine sosu sürün, içine yarım limon koyun.", "Sebzelerle birlikte tepsiye yerleştirin, 1 su bardağı su ekleyin.", "180°C fırında yaklaşık 1 saat 15 dakika, suyunu salana kadar pişirin."]
  },
  oneri: { baslik: "Bayrama yumuşak geçiş", metin: "Bir ay boyunca iki öğüne alışan sindirim sistemi, bayramın ilk gününde yoğun tatlı ve et ikramlarıyla zorlanabilir. Bayram sabahını hafif bir kahvaltıyla açıp öğünleri yavaş yavaş üçe çıkarmak en rahat geçiştir." }
},
{
  gun: 29, baslik: "Son iftar (Arefe)",
  iftar: { corba: "Ezogelin", ana: "Etli taze fasulye veya etli nohut", yan: "Pirinç pilavı, yoğurt", tatli: "Sütlaç" },
  sahur: ["Yulaf lapası", "Haşlanmış yumurta", "Beyaz peynir", "Domates, salatalık", "Bol su"],
  tarif: {
    ad: "Fırın Sütlaç", sure: "50 dk", kisi: 6,
    malzeme: ["1 litre süt", "1/2 su bardağı pirinç", "2 su bardağı su", "2/3 su bardağı toz şeker", "2 yemek kaşığı pirinç unu", "1 paket vanilya", "Tarçın"],
    adimlar: ["Pirinci suda iyice yumuşayana kadar haşlayın.", "Sütü ekleyip kaynatın, şekeri ilave edin.", "Pirinç ununu yarım su bardağı soğuk sütte açıp tencereye ekleyin; 10 dakika karıştırarak pişirin, vanilyayı ekleyin.", "Fırın kaplarına paylaştırıp fırının üst rafında üzerleri kızarana kadar (yaklaşık 10-15 dakika) pişirin."]
  },
  oneri: { baslik: "Hayırlı bayramlar", metin: "Ramazan boyunca kazandığınız yavaş yeme, porsiyon kontrolü ve bol su içme alışkanlıklarını bayramdan sonra da sürdürmek, ayın sağlık kazanımlarını kalıcı hale getirir." }
}
];
