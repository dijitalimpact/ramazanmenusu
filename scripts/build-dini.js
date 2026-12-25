// Dualar, orucu bozar mı, Ramazan ne zaman ve "iftara ne kadar kaldı" sayfaları.
// build.js tarafından çağrılır; ortak yardımcılar ctx ile gelir.
const fs = require('fs');
const path = require('path');

module.exports = function (ctx) {
  const { linkTemizle, fotoHero, ILFOTO, ilOzgun, sayfa, esc, de, pzr, gunTarih, imsakiye, N, KADIR_IDX, IDX, SITE, faqSchema, crumbSchema, sssHtml, OUT, ROOT, dini, IL } = ctx;
  const { dualar, bozarmi, tarihler, takvim, KAYNAK_ORUC, genelOlcu } = dini;
  const doldur = (html, L) => linkTemizle(html.replace(/\{L:([^}]*)\}/g, (_, p) => L(p)));
  const HK = { bozmaz: 'Bozmaz', bozar: 'Bozar', duruma: 'Duruma göre' };
  const hk = h => `<span class="hk hk-${h}">${HK[h]}</span>`;
  const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const GN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const trTarih = iso => { const d = new Date(iso + 'T12:00:00Z'); return `${d.getUTCDate()} ${AY[d.getUTCMonth()]} ${d.getUTCFullYear()} ${GN[d.getUTCDay()]}`; };
  const crumb = (L, items) => `<div class="breadcrumb">${items.map(([ad, p]) => p === null ? esc(ad) : `<a href="${L(p)}">${esc(ad)}</a>`).join(' › ')}</div>`;
  const il = s => imsakiye.iller.find(x => x.slug === s);

  // Arapça yazı tipi
  fs.copyFileSync(path.join(ROOT, 'node_modules/@fontsource/amiri/files/amiri-arabic-400-normal.woff2'), path.join(OUT, 'assets/fonts/amiri-arabic-400-normal.woff2'));
  fs.appendFileSync(path.join(OUT, 'assets/style.css'), '\n@font-face{font-family:"Amiri";font-style:normal;font-weight:400;font-display:swap;src:url(fonts/amiri-arabic-400-normal.woff2) format("woff2");unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF}\n');
  // Vakit hesaplama kütüphanesi (tarayıcı)
  fs.copyFileSync(path.join(ROOT, 'node_modules/adhan/lib/bundles/adhan.umd.min.js'), path.join(OUT, 'assets/adhan.min.js'));

  const takvimHtml = () => `<ul class="takvim" data-takvim>${takvim.map(([iso, ad]) => `<li data-t="${iso}"><b>${trTarih(iso)}</b><span>${esc(ad)}</span></li>`).join('')}</ul>`;
  ctx.takvimHtml = takvimHtml;

  // ================= DUALAR =================
  sayfa({
    yol: 'dualar/', aktif: 'dualar',
    baslik: 'Ramazan Duaları – İftar Duası, Sahur Duası, Kadir Gecesi Duası',
    aciklama: 'İftar duası, sahur duası ve oruca niyet, Kadir Gecesi duası ve Ramazan\'da okunacak dualar: Arapça yazılışı, Türkçe okunuşu ve anlamı.',
    hero: L => `<section class="hero"><div class="wrap hero-grid"><div>${crumb(L, [['Ana sayfa', ''], ['Dualar', null]])}<span class="eyebrow">Okunuşu ve anlamıyla</span><h1>Ramazan Duaları</h1><p class="lead">İftar ve sahur duaları, oruca niyet, Kadir Gecesi duası ve Ramazan'da okunabilecek kısa dualar; hadis kaynaklarıyla birlikte.</p></div><div class="hero-illus">${IL.dua}</div></div></section>`,
    govde: L => `<section class="section"><div class="wrap"><div class="grid g3">${dualar.map(d => `<a class="card" href="${L('dualar/' + d.slug + '/')}"><span class="ikon">${IL.ikon[d.slug.includes('iftar') ? 'hurma' : d.slug.includes('sahur') ? 'cay' : d.slug.includes('kadir') ? 'hilal' : 'eller']}</span><h3>${esc(d.baslik)}</h3><p>${esc(d.ozet)}</p></a>`).join('')}</div></div></section>`
  });
  dualar.forEach(d => {
    const diger = dualar.filter(x => x !== d);
    sayfa({
      yol: `dualar/${d.slug}/`, aktif: 'dualar',
      baslik: (d.baslik + ' | Ramazan Menüsü').length <= 62 ? d.baslik + ' | Ramazan Menüsü' : d.baslik, aciklama: pzr(d.ozet),
      schema: [{ '@context': 'https://schema.org', '@type': 'Article', headline: d.baslik, description: d.ozet, inLanguage: 'tr-TR' }, crumbSchema([['Ana sayfa', ''], ['Dualar', 'dualar/'], [d.kisa, `dualar/${d.slug}/`]])],
      hero: L => `<section class="hero"><div class="wrap hero-grid"><div>${crumb(L, [['Ana sayfa', ''], ['Dualar', 'dualar/'], [d.kisa, null]])}<span class="eyebrow">Dualar</span><h1>${esc(d.baslik)}</h1><p class="lead">${esc(d.ozet)}</p></div><div class="hero-illus">${d.slug.includes('iftar') ? IL.iftarSofrasi : d.slug.includes('sahur') ? IL.sahur : IL.dua}</div></div></section>`,
      govde: L => `<section class="section"><div class="wrap"><article class="article">
<p>${esc(d.giris)}</p>
${d.dualar.map(x => `<div class="dua"><h3>${esc(x.ad)}</h3>${x.arapca ? `<p class="ar" lang="ar">${x.arapca}</p>` : ''}<p class="ok"><strong>Okunuşu:</strong> ${esc(x.okunus)}</p><p class="an"><strong>Anlamı:</strong> ${esc(x.anlam)}</p>${x.kaynak ? `<p class="kn">Kaynak: ${esc(x.kaynak)}</p>` : ''}${x.not ? `<p class="nt">${esc(x.not)}</p>` : ''}</div>`).join('')}
${doldur(d.ek || '', L)}
${d.kaynakNot ? `<p class="kaynak">Kaynak: <a href="${KAYNAK_ORUC.url}" rel="noopener">${esc(KAYNAK_ORUC.ad)}</a></p>` : ''}
</article>
<h2>Diğer dualar</h2><div class="grid g3">${diger.map(x => `<a class="card" href="${L('dualar/' + x.slug + '/')}"><h3>${esc(x.kisa)}</h3><p>${esc(x.ozet)}</p></a>`).join('')}</div>
</div></section>`
    });
  });

  // ================= ORUCU BOZAR MI =================
  const gruplar = [...new Set(bozarmi.map(b => b.grup))];
  sayfa({
    yol: 'orucu-bozar-mi/', aktif: 'bozarmi',
    baslik: 'Orucu Bozan ve Bozmayan Şeyler – Diyanet\'e Göre Orucu Bozar mı?',
    aciklama: 'Diş fırçalamak, göz damlası, iğne, kan vermek, yüzmek, kusmak orucu bozar mı? Diyanet\'e göre orucu bozan ve bozmayan durumların listesi.',
    schema: [faqSchema(bozarmi.map(b => [b.soru, b.cevap]))],
    hero: L => `<section class="hero"><div class="wrap hero-grid"><div>${crumb(L, [['Ana sayfa', ''], ['Orucu bozar mı?', null]])}<span class="eyebrow">Diyanet'e göre</span><h1>Orucu Bozan ve Bozmayan Şeyler</h1><p class="lead">Ramazan'da en çok sorulan "bu orucu bozar mı?" sorularının yanıtları; Diyanet İşleri Başkanlığı Din İşleri Yüksek Kurulu'nun açıklamalarına göre.</p><p>${hk('bozmaz')} ${hk('duruma')} ${hk('bozar')}</p></div><div class="hero-illus" style="max-width:220px">${IL.ikon.soru}</div></div></section>`,
    govde: L => `<section class="section"><div class="wrap">${gruplar.map(g => `<h2>${esc(g)}</h2><div class="bozar-liste">${bozarmi.filter(b => b.grup === g).map(b => `<a href="${L('orucu-bozar-mi/' + b.slug + '/')}"><span>${esc(b.soru)}</span>${hk(b.hukum)}</a>`).join('')}</div>`).join('')}
<p class="uyari" style="margin-top:28px">Bu sayfadaki bilgiler Diyanet İşleri Başkanlığı Din İşleri Yüksek Kurulu'nun "Oruç – Sıkça Sorulanlar" yayınına dayanır. Farklı mezheplerde farklı görüşler bulunabilir; kendi durumunuz için Diyanet'in ALO 190 hattına veya dinisorular.diyanet.gov.tr adresine başvurabilirsiniz.</p>
<p class="kaynak">Kaynak: <a href="${KAYNAK_ORUC.url}" rel="noopener">${esc(KAYNAK_ORUC.ad)}</a></p></div></section>`
  });
  bozarmi.forEach(b => {
    const benzer = bozarmi.filter(x => x !== b && x.grup === b.grup).concat(bozarmi.filter(x => x.grup !== b.grup)).slice(0, 6);
    const kisaYanit = { bozmaz: 'Hayır, bozmaz.', bozar: 'Evet, bozar.', duruma: 'Duruma göre değişir.' }[b.hukum];
    sayfa({
      yol: `orucu-bozar-mi/${b.slug}/`, aktif: 'bozarmi',
      baslik: b.soru.length <= 46 ? `${b.soru} Diyanet'e Göre` : b.soru,
      aciklama: pzr(`${b.soru} ${kisaYanit} ${b.cevap}`),
      schema: [faqSchema([[b.soru, `${kisaYanit} ${b.cevap}`]]), crumbSchema([['Ana sayfa', ''], ['Orucu bozar mı?', 'orucu-bozar-mi/'], [b.soru, `orucu-bozar-mi/${b.slug}/`]])],
      hero: L => `<section class="hero"><div class="wrap">${crumb(L, [['Ana sayfa', ''], ['Orucu bozar mı?', 'orucu-bozar-mi/'], [b.grup, null]])}<span class="eyebrow">${esc(b.grup)}</span><h1 style="max-width:820px">${esc(b.soru)}</h1><p>${hk(b.hukum)}</p></div></section>`,
      govde: L => `<section class="section"><div class="wrap"><article class="article">
<div class="cevap-kutu ${b.hukum}"><strong>${kisaYanit}</strong> ${esc(b.cevap)}</div>
${b.pratik ? `<h2>Pratik öneriler</h2><p>${esc(b.pratik)}</p>` : ''}
${b.ipucu ? `<p>${doldur(b.ipucu, L)}</p>` : ''}
${genelOlcu}
${b.saglik ? `<p class="uyari">Sağlık durumunuz oruç tutmanıza engel olabilir. Kronik hastalığınız varsa oruç tutup tutmamaya hekiminizle birlikte karar verin.</p>` : ''}
<p class="kaynak">Kaynak: <a href="${KAYNAK_ORUC.url}" rel="noopener">${esc(KAYNAK_ORUC.ad)}</a>. Farklı mezheplerde farklı görüşler bulunabilir; ayrıntı için Diyanet'in ALO 190 hattına başvurabilirsiniz.</p>
</article>
<h2>Benzer sorular</h2><div class="bozar-liste">${benzer.map(x => `<a href="${L('orucu-bozar-mi/' + x.slug + '/')}"><span>${esc(x.soru)}</span>${hk(x.hukum)}</a>`).join('')}</div>
<p style="margin-top:18px"><a href="${L('orucu-bozar-mi/')}">Orucu bozan ve bozmayan tüm durumlar →</a></p>
</div></section>`
    });
  });

  // ================= RAMAZAN NE ZAMAN =================
  const gsKart = (hedef, ad) => `<div class="geri-sayim-kart"><small>${esc(ad)} kalan süre</small><div class="gs" data-hedef="${hedef}">--</div><small data-gs-not></small></div>`;
  const vakitListe = (gunIdx, kolon, iller) => `<div class="tablo-wrap"><table class="imsakiye"><thead><tr><th>İl</th><th>${kolon === 0 ? 'İmsak' : 'İftar (akşam)'}</th></tr></thead><tbody>${iller.map(s => { const i = il(s); return `<tr><td><a href="{L:iftar-vakti/${s}/}">${i.ad}</a></td><td class="${kolon === 0 ? 'imsak' : 'aksam'}">${i.gunler[gunIdx][kolon]}</td></tr>`; }).join('')}</tbody></table></div>`;
  const BUYUK = ['istanbul', 'ankara', 'izmir', 'bursa', 'antalya', 'konya', 'adana', 'gaziantep', 'diyarbakir', 'trabzon', 'erzurum', 'van'];
  const yerTut = (html, L) => doldur(html
    .replace('{TAKVIM}', takvimHtml())
    .replace('{IST_IMSAK}', il('istanbul').gunler[0][0]).replace('{IST_IFTAR}', il('istanbul').gunler[0][4])
    .replace('{ILK_IMSAK}', vakitListe(0, 0, BUYUK))
    .replace('{KADIR_IFTAR}', vakitListe(KADIR_IDX, 4, BUYUK)), L);

  sayfa({
    yol: 'ramazan-ne-zaman/', aktif: 'nezaman',
    baslik: 'Ramazan 2027 Ne Zaman? Ramazan Takvimi, Kandiller ve Bayram',
    aciklama: 'Ramazan 2027 ne zaman başlıyor? İlk sahur, Kadir Gecesi, Ramazan Bayramı, Berat ve Miraç Kandili tarihleri ve geri sayım.',
    hero: L => `<section class="hero"><div class="wrap hero-grid"><div>${crumb(L, [['Ana sayfa', ''], ['Ramazan ne zaman?', null]])}<span class="eyebrow">Diyanet 2027 takvimi</span><h1>Ramazan 2027 Ne Zaman?</h1><p class="lead">Ramazan 8 Şubat 2027 Pazartesi başlıyor. İlk sahur 7 Şubat'ı 8 Şubat'a bağlayan gece; Ramazan Bayramı 9 Mart Salı.</p></div>${gsKart('2027-02-08T00:00:00+03:00', "Ramazan'ın başlamasına")}</div></section>`,
    govde: L => `<section class="section"><div class="wrap"><div class="grid g3">${tarihler.map(t => `<a class="card" href="${L('ramazan-ne-zaman/' + t.slug + '/')}"><span class="ikon">${IL.ikon.takvim}</span><h3>${esc(t.kisa)}</h3><p>${esc(t.ozet)}</p></a>`).join('')}<a class="card" href="${L('bayram-namazi-saati/')}"><span class="ikon">${IL.ikon.saat}</span><h3>Bayram namazı saat kaçta?</h3><p>2027 Ramazan ve Kurban Bayramı namazı saatleri, 81 il.</p></a></div>
<h2>2026-2027 dini günler takvimi</h2>${takvimHtml()}</div></section>`
  });
  tarihler.forEach(t => {
    sayfa({
      yol: `ramazan-ne-zaman/${t.slug}/`, aktif: 'nezaman',
      baslik: t.baslik, aciklama: pzr(t.ozet),
      schema: [faqSchema(t.sss), crumbSchema([['Ana sayfa', ''], ['Ramazan ne zaman?', 'ramazan-ne-zaman/'], [t.kisa, `ramazan-ne-zaman/${t.slug}/`]])],
      hero: L => `<section class="hero"><div class="wrap hero-grid"><div>${crumb(L, [['Ana sayfa', ''], ['Ramazan ne zaman?', 'ramazan-ne-zaman/'], [t.kisa, null]])}<span class="eyebrow">Ramazan 2027</span><h1>${esc(t.baslik)}</h1><p class="lead">${esc(t.ozet)}</p></div>${gsKart(t.hedef, t.hedefAd)}</div></section>`,
      govde: L => `<section class="section"><div class="wrap"><article class="article">${yerTut(t.govde, L)}<h2>Sık sorulan sorular</h2>${sssHtml(t.sss)}<p class="kaynak">Tarihler Diyanet İşleri Başkanlığı'nın 2026-2027 dini günler takvimine göredir.</p></article>
<h2>Diğer tarihler</h2><div class="grid g3">${tarihler.filter(x => x !== t).slice(0, 6).map(x => `<a class="card" href="${L('ramazan-ne-zaman/' + x.slug + '/')}"><h3>${esc(x.kisa)}</h3><p>${esc(x.ozet)}</p></a>`).join('')}</div></div></section>`
    });
  });


  // ================= BAYRAM NAMAZI SAATLERİ =================
  const BAYRAM = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/bayram-2027.json'), 'utf8'));
  const bayramNasil = `<h2>Bayram namazı nasıl kılınır?</h2>
<p>Bayram namazı, bayramın birinci günü güneş doğduktan ve kerahat vakti çıktıktan sonra cemaatle kılınan iki rekâtlık bir namazdır. Hanefi mezhebine göre vaciptir. Kılınışı kısaca şöyledir:</p>
<ul>
<li>Bayram namazına niyet edilir ve iftitah tekbiriyle namaza başlanır, Sübhaneke okunur.</li>
<li><strong>Birinci rekâtta</strong> imamla birlikte üç kez tekbir alınır; ilk iki tekbirde eller kaldırılıp yana salınır, üçüncüsünde bağlanır. Ardından Fâtiha ve bir sure okunur, rükû ve secdeler yapılır.</li>
<li><strong>İkinci rekâtta</strong> Fâtiha ve sureden sonra yine üç kez tekbir alınıp eller yana salınır, dördüncü tekbirle rükûya gidilir.</li>
<li>Namaz tamamlandıktan sonra hutbe okunur.</li>
</ul>
<p>Camilerde din görevlileri namaz öncesinde kılınışı hatırlatır.</p>`;
  const bayramNot = `<p class="kaynak">Saatler, Diyanet İşleri Başkanlığı'nın 2026 Ramazan ve Kurban bayramlarında il il açıkladığı bayram namazı saatleriyle kalibre edilmiş bir yöntemle hesaplanmıştır (75 il-saatin 66'sı birebir, en büyük fark 1 dakika). Diyanet, 2027 bayram namazı saatlerini bayramdan önce ayrıca açıklar; kesin saat için camideki duyuruyu ve <a href="https://namazvakitleri.diyanet.gov.tr" rel="noopener">Diyanet</a>'i esas alın.</p>`;
  sayfa({
    yol: 'bayram-namazi-saati/', aktif: 'nezaman',
    baslik: 'Bayram Namazı Saati 2027 – 81 İl Ramazan ve Kurban Bayramı Namazı',
    aciklama: 'Bayram namazı saat kaçta? 2027 Ramazan Bayramı (9 Mart) ve Kurban Bayramı (16 Mayıs) namazı saatleri 81 il için. İstanbul, Ankara, İzmir ve tüm iller.',
    schema: [faqSchema([['2027 Ramazan Bayramı namazı ne zaman?', 'Ramazan Bayramı namazı 9 Mart 2027 Salı sabahı kılınacak.'], ['2027 Kurban Bayramı namazı ne zaman?', 'Kurban Bayramı namazı 16 Mayıs 2027 Pazar sabahı kılınacak.'], ['Bayram namazı güneş doğduktan kaç dakika sonra kılınır?', 'Bayram namazı güneş doğduktan ve kerahat vakti çıktıktan sonra kılınır; Diyanet saatleri genellikle güneşin doğuşundan yaklaşık 40 dakika sonrasına denk gelir.']])],
    hero: L => `<section class="hero"><div class="wrap hero-grid"><div>${crumb(L, [['Ana sayfa', ''], ['Ramazan ne zaman?', 'ramazan-ne-zaman/'], ['Bayram namazı saati', null]])}<span class="eyebrow">2027 · 81 il</span><h1>Bayram Namazı Saatleri 2027</h1><p class="lead">Ramazan Bayramı namazı 9 Mart Salı, Kurban Bayramı namazı 16 Mayıs Pazar sabahı kılınacak. İlinizin bayram namazı saati aşağıda.</p></div>${gsKart('2027-03-09T07:58:00+03:00', 'İstanbul Ramazan Bayramı namazına')}</div></section>`,
    govde: L => `<section class="section"><div class="wrap">
<input class="il-ara" data-hedef="bayram-tablo" placeholder="İl ara…" aria-label="İl ara">
<div class="tablo-wrap"><table class="imsakiye"><thead><tr><th>İl</th><th>Ramazan Bayramı<br>9 Mart 2027</th><th>Kurban Bayramı<br>16 Mayıs 2027</th></tr></thead><tbody id="bayram-tablo">${BAYRAM.iller.map(b => `<tr><td><a href="${L('bayram-namazi-saati/' + b.slug + '/')}">${b.ad}</a></td><td class="aksam">${b.ramazan}</td><td class="imsak">${b.kurban}</td></tr>`).join('')}</tbody></table></div>
${bayramNot}
<article class="article">${bayramNasil}</article>
</div></section>`
  });
  for (const b of BAYRAM.iller) {
    const il = imsakiye.iller.find(x => x.slug === b.slug);
    const sss = [[`${de(b.ad)} Ramazan Bayramı namazı saat kaçta?`, `2027 Ramazan Bayramı namazı ${de(b.ad)} 9 Mart Salı sabahı saat ${b.ramazan} civarında kılınacak.`], [`${de(b.ad)} Kurban Bayramı namazı saat kaçta?`, `2027 Kurban Bayramı namazı ${de(b.ad)} 16 Mayıs Pazar sabahı saat ${b.kurban} civarında kılınacak.`]];
    sayfa({
      yol: `bayram-namazi-saati/${b.slug}/`, aktif: 'nezaman',
      baslik: `${b.ad} Bayram Namazı Saati 2027 – Saat Kaçta?`,
      aciklama: `${de(b.ad)} bayram namazı saat kaçta? 2027 Ramazan Bayramı namazı ${b.ramazan} (9 Mart), Kurban Bayramı namazı ${b.kurban} (16 Mayıs).`,
      schema: [faqSchema(sss), crumbSchema([['Ana sayfa', ''], ['Bayram namazı saati', 'bayram-namazi-saati/'], [b.ad, `bayram-namazi-saati/${b.slug}/`]])],
      hero: L => fotoHero(`<section class="hero"><div class="wrap hero-grid"><div>${crumb(L, [['Ana sayfa', ''], ['Bayram namazı saati', 'bayram-namazi-saati/'], [b.ad, null]])}<span class="eyebrow">2027</span><h1>${esc(b.ad)} Bayram Namazı Saati</h1>
<div class="vakit-ozet" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="on"><small>Ramazan Bayramı · 9 Mart</small><strong>${b.ramazan}</strong></div><div class="on"><small>Kurban Bayramı · 16 Mayıs</small><strong>${b.kurban}</strong></div></div></div>
${gsKart(`2027-03-09T${b.ramazan}:00+03:00`, 'Ramazan Bayramı namazına')}</div></section>`, b.slug, '../../'),
      govde: L => `<section class="section"><div class="wrap"><article class="article">
<p>${de(b.ad)} <strong>2027 Ramazan Bayramı namazı 9 Mart Salı sabahı saat ${b.ramazan}</strong>, <strong>Kurban Bayramı namazı ise 16 Mayıs Pazar sabahı saat ${b.kurban}</strong> civarında kılınacak. Camiye namaz saatinden 15-20 dakika önce gitmek, hem yer bulmayı hem de namaz öncesi tekbirlere katılmayı kolaylaştırır.</p>
${bayramNot}
<h2>${de(b.ad)} Ramazan'ın son günü</h2>
<p>Ramazan'ın son günü (arefe, 8 Mart) ${de(b.ad)} iftar saati <strong>${il.gunler[N - 1][4]}</strong>; bayram sabahı ise oruç tutulmaz. Tüm vakitler için <a href="${L('iftar-vakti/' + b.slug + '/')}">${b.ad} imsakiyesine</a> bakabilirsiniz.</p>
${bayramNasil}
<h2>Sık sorulan sorular</h2>${sssHtml(sss)}
</article>
<h2>Diğer illerin bayram namazı saatleri</h2><div class="iller">${BAYRAM.iller.filter(x => x !== b).map(x => `<a href="${L('bayram-namazi-saati/' + x.slug + '/')}">${x.ad} <small>${x.ramazan}</small></a>`).join('')}</div>
</div></section>`
    });
  }

  // ================= İFTARA NE KADAR KALDI =================
  const ILLER_MIN = imsakiye.iller.map(i => ({ s: i.slug, a: i.ad, la: i.lat, lo: i.lng }));
  const sayacScript = (p, sabit) => `<script>window.SAYAC=${JSON.stringify({ fotolar: ILFOTO, iller: ILLER_MIN, sabit: sabit || null, prefix: p, idx: IDX, baslangic: imsakiye.meta.baslangic, gun: N })}</script><script src="${p}assets/adhan.min.js" defer></script><script src="${p}assets/sayac.js" defer></script>`;
  const buyukSayac = (sabitAd) => `<div class="buyuk-sayac" id="buyuk-sayac">
<div class="il-satir"><label class="sr" for="bs-il">İl seçin</label><select id="bs-il"></select><button class="konum" id="bs-konum" type="button">📍 Konumumu kullan</button></div>
<p class="etiket" id="bs-etiket">${sabitAd ? esc(de(sabitAd)) + ' iftara kalan süre' : 'İftara kalan süre'}</p>
<div class="zaman" id="bs-zaman">--:--:--</div>
<p class="dk" id="bs-dk">&nbsp;</p>
<div class="ilerleme" aria-hidden="true"><i id="bs-bar"></i></div>
<div class="kutular"><div><small>İmsak</small><strong id="bs-imsak">--:--</strong></div><div><small>İftar</small><strong id="bs-iftar">--:--</strong></div><div><small>Sahura kalan</small><strong id="bs-sahur">--:--</strong></div></div>
<p class="durum"><span id="bs-not"></span> <span id="bs-durum"></span></p>
</div>`;

  sayfa({
    yol: 'iftara-ne-kadar-kaldi/', aktif: 'sayac',
    baslik: 'İftara Ne Kadar Kaldı? Bulunduğunuz İle Göre Canlı Geri Sayım',
    aciklama: 'İftara kaç dakika kaldı? Konumunuza göre ilinizi otomatik bulan canlı iftar ve sahur geri sayımı. 81 il için güncel akşam ezanı ve imsak vakitleri.',
    schema: [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: 'İftara Ne Kadar Kaldı', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', inLanguage: 'tr-TR', offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' } }],
    hero: L => `<section class="hero"><div class="wrap">${crumb(L, [['Ana sayfa', ''], ['İftara ne kadar kaldı?', null]])}<h1 style="text-align:center">İftara Ne Kadar Kaldı?</h1>${buyukSayac()}</div></section>`,
    ekScript: sayacScript('../'),
    govde: L => `<section class="section"><div class="wrap"><article class="article">
<h2>Nasıl çalışır?</h2>
<p>"Konumumu kullan" düğmesine bastığınızda tarayıcınız izin isterse onaylayın; konumunuza en yakın il merkezi otomatik seçilir ve iftara kalan süre saniye saniye gösterilir. Konum bilginiz yalnızca cihazınızda kullanılır, hiçbir yere gönderilmez. Dilerseniz ilinizi listeden de seçebilirsiniz; seçiminiz bir sonraki ziyaretiniz için hatırlanır.</p>
<p>Vakitler, Diyanet İşleri Başkanlığı'nın hesaplama yöntemi ve temkin süreleriyle il merkezlerine göre hesaplanır. İlçelerde birkaç dakikalık farklar olabilir.</p>
<h2>İllere göre iftara ne kadar kaldı?</h2></article>
<input class="il-ara" data-hedef="il-sayac" placeholder="İl ara…" aria-label="İl ara">
<div class="iller" id="il-sayac">${imsakiye.iller.map(i => `<a href="${L('iftara-ne-kadar-kaldi/' + i.slug + '/')}">${i.ad} <small>iftara kaç dk?</small></a>`).join('')}</div>
</div></section>`
  });
  for (const i of imsakiye.iller) {
    sayfa({
      yol: `iftara-ne-kadar-kaldi/${i.slug}/`, aktif: 'sayac',
      baslik: `${i.ad} İftara Ne Kadar Kaldı? Canlı Geri Sayım`,
      aciklama: `${de(i.ad)} iftara kaç dakika kaldı? ${i.ad} için canlı iftar ve sahur geri sayımı, bugünün akşam ezanı ve imsak saati.`,
      hero: L => fotoHero(`<section class="hero"><div class="wrap">${crumb(L, [['Ana sayfa', ''], ['İftara ne kadar kaldı?', 'iftara-ne-kadar-kaldi/'], [i.ad, null]])}<h1 style="text-align:center">${esc(i.ad)} İftara Ne Kadar Kaldı?</h1>${buyukSayac(i.ad)}</div></section>`, i.slug, '../../'),
      ekScript: sayacScript('../../', i.slug),
      govde: L => `<section class="section"><div class="wrap"><article class="article">
<p>${de(i.ad)} Ramazan 2027'de ilk iftar 8 Şubat'ta saat <strong>${i.gunler[0][4]}</strong>, son iftar 8 Mart'ta <strong>${i.gunler[N - 1][4]}</strong>. 29 günlük tüm vakitler için <a href="${L('iftar-vakti/' + i.slug + '/')}">${i.ad} imsakiyesine</a> bakabilirsiniz.</p>
${ilOzgun(i)}
<p>İftar sofranız için bugünün önerisi: <a href="${L('menu/')}">günlük iftar ve sahur menüleri</a> · Oruç açarken: <a href="${L('dualar/iftar-duasi/')}">iftar duası</a></p>
</article>
<h2>Diğer iller</h2><div class="iller">${imsakiye.iller.filter(x => x !== i).map(x => `<a href="${L('iftara-ne-kadar-kaldi/' + x.slug + '/')}">${x.ad}</a>`).join('')}</div>
</div></section>`
    });
  }
};
