// ramazanmenusu.com statik site üreticisi
// Kullanım: node scripts/build.js            -> dist/ (yayın için, temiz URL'ler)
//           PREVIEW=1 node scripts/build.js  -> dist-preview/ (index.html'li bağlantılar)
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://ramazanmenusu.com';
const PREVIEW = process.env.PREVIEW === '1';
const OUT = path.join(ROOT, PREVIEW ? 'dist-preview' : 'dist');
const IDX = PREVIEW ? 'index.html' : '';

const imsakiye = require('../data/imsakiye-2027.json');
const menuler = require('../data/menuler.js');
const yazilarElle = require('../data/yazilar.js');
const dini = require('../data/dini.js');
const AYAR = require('../data/ayarlar.json');
const YAYIN = '2026-12-17';
const GA = (process.env.GA4_ID || AYAR.ga4 || '').trim();
const IL = require('../src/illus.js');
const otoDir = path.join(ROOT, 'data/otomatik');
const yazilarOto = fs.existsSync(otoDir)
  ? fs.readdirSync(otoDir).filter(f => f.endsWith('.json')).sort().map(f => JSON.parse(fs.readFileSync(path.join(otoDir, f), 'utf8')))
  : [];
// Tarihli yazılar: data/yazilar-planli/*.js — yalnızca yayın tarihi gelenler (Türkiye saatiyle) yayınlanır
const BUGUN_TR = process.env.BUGUN || new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
const planliDir = path.join(ROOT, 'data/yazilar-planli');
const yazilarPlanli = fs.existsSync(planliDir) ? fs.readdirSync(planliDir).filter(f => f.endsWith('.js')).sort().flatMap(f => require(path.join(planliDir, f))) : [];
const yayinda = y => !y.tarih || y.tarih <= BUGUN_TR;
const tumYazilar = [...yazilarElle];
for (const y of [...yazilarPlanli, ...yazilarOto]) if (!tumYazilar.some(e => e.slug === y.slug)) tumYazilar.push(y);
const yazilar = tumYazilar.filter(yayinda);
const bekleyen = tumYazilar.filter(y => !yayinda(y)).sort((a, b) => a.tarih.localeCompare(b.tarih));
// Henüz yayınlanmamış yazılara verilen bağlantıları, yazı yayınlanana kadar düz metne çevir
const bekleyenSlug = new Set(bekleyen.map(y => y.slug));
const linkTemizle = html => html.replace(/<a href="(?:\.\.\/)+(?:rehber\/)?([a-z0-9-]+)\/"[^>]*>(.*?)<\/a>/g, (m, slug, txt) => bekleyenSlug.has(slug) ? txt : m);
for (const y of yazilar) y.govde = linkTemizle(y.govde);
// En yeni yazılar önce (ana sayfa ve rehber listesi için)
const yaziSirali = [...yazilar].sort((a, b) => (b.tarih || '2026-12-17').localeCompare(a.tarih || '2026-12-17'));

// ---------- yardımcılar ----------
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const BAS = new Date(Date.UTC(2027, 1, 8));
const gunTarih = i => { const d = new Date(BAS.getTime() + i * 864e5); return { d, kisa: `${d.getUTCDate()} ${AYLAR[d.getUTCMonth()]}`, uzun: `${d.getUTCDate()} ${AYLAR[d.getUTCMonth()]} ${d.getUTCFullYear()} ${GUNLER[d.getUTCDay()]}`, iso: d.toISOString().slice(0, 10) }; };
const N = imsakiye.meta.gun;
const TARIHLER = Array.from({ length: N }, (_, i) => gunTarih(i).uzun);
const KADIR_IDX = 25; // 5 Mart 2027 Cuma (Kadir Gecesi: 5 Mart'ı 6 Mart'a bağlayan gece)
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Türkçe bulunma eki: İstanbul'da, Kars'ta, Rize'de, Tokat'ta
const de = ad => {
  const sesli = ad.toLocaleLowerCase('tr-TR').match(/[aıoueiöü]/g).pop();
  const son = ad.slice(-1).toLocaleLowerCase('tr-TR');
  const sert = 'fstkçşhp'.includes(son) ? 't' : 'd';
  return `${ad}'${sert}${'aıou'.includes(sesli) ? 'a' : 'e'}`;
};
const pzr = (s, n = 155) => s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s;

let sitemap = [];
function yaz(rel, html) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const LOGO = `<svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><path d="M20.5 4.5a12 12 0 1 0 7 21.7A10 10 0 0 1 20.5 4.5z" fill="#d4a24c"/><path d="M24 8l.9 2.1 2.1.9-2.1.9L24 14l-.9-2.1-2.1-.9 2.1-.9z" fill="#f3e3bd"/></svg>`;

function sayfa({ yol, baslik, aciklama, govde, schema = [], aktif = '', hero = '', ekScript = '' }) {
  const derinlik = yol === '' ? 0 : yol.replace(/\/$/, '').split('/').length;
  const p = '../'.repeat(derinlik);
  const L = to => to === '' ? (p || './') + IDX : p + to + (to.endsWith('/') ? IDX : '');
  const canon = SITE + '/' + yol;
  sitemap.push(canon);
  const navItem = (to, ad, key) => `<a href="${L(to)}"${aktif === key ? ' aria-current="page"' : ''}>${ad}</a>`;
  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(baslik)}</title>
${PREVIEW && yol === '' ? '<meta name="claude:search" content="Ramazan menüsü web sitesi önizlemesi: günlük iftar ve sahur menüleri, tarifler, 81 il imsakiye ve iftar vakti sayaçları, oruçta sağlıklı beslenme rehberi. Lacivert gece temalı, altın vurgulu bir Türkçe içerik sitesi.">\n' : ''}<meta name="description" content="${esc(aciklama)}">
<link rel="canonical" href="${canon}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ramazan Menüsü">
<meta property="og:title" content="${esc(baslik)}">
<meta property="og:description" content="${esc(aciklama)}">
<meta property="og:url" content="${canon}">
<meta property="og:locale" content="tr_TR">
<meta property="og:image" content="${SITE}/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#16213a">
<link rel="icon" href="${p}favicon.svg" type="image/svg+xml">
<link rel="preload" href="${p}assets/fonts/fraunces-latin-ext-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${p}assets/style.css">
${GA ? `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});try{if(localStorage.getItem('rm-cerez')==='evet')gtag('consent','update',{analytics_storage:'granted'})}catch(e){}gtag('js',new Date());gtag('config','${GA}');</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA}"></script>` : ''}
${schema.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>
<body>
<header class="site-header"><div class="wrap">
<a class="logo" href="${L('')}">${LOGO}<span>Ramazan<b>Menüsü</b></span></a>
<button class="menu-btn" aria-label="Menüyü aç">☰</button>
<nav class="nav">
${navItem('iftara-ne-kadar-kaldi/', 'İftara Ne Kadar Kaldı', 'sayac')}
${navItem('imsakiye/', 'İmsakiye', 'imsakiye')}
${navItem('menu/', 'Menü', 'menu')}
${navItem('rehber/', 'Sağlık', 'rehber')}
${navItem('dualar/', 'Dualar', 'dualar')}
${navItem('orucu-bozar-mi/', 'Bozar mı?', 'bozarmi')}
${navItem('ramazan-ne-zaman/', 'Ne Zaman?', 'nezaman')}
</nav>
</div></header>
${(h => h ? h.replace(/<\/section>\s*$/, `<div class="fenerler fl" aria-hidden="true">${IL.fener(120)}${IL.fener(84)}</div><div class="fenerler fr" aria-hidden="true">${IL.fener(96)}${IL.fener(130)}${IL.fener(76)}</div>${IL.skyline}</section>`) : '')(typeof hero === 'function' ? hero(L) : hero)}
<main>
${typeof govde === 'function' ? govde(L) : govde}
</main>
<footer class="site-footer"><div class="wrap">
<div class="foot-grid">
<div><h4>Ramazan Menüsü</h4><p>Her gün için dengeli iftar ve sahur menüleri, 81 il için imsakiye ve oruçta sağlıklı beslenme rehberi.</p></div>
<div><h4>Popüler imsakiyeler</h4><ul>${['istanbul', 'ankara', 'izmir', 'bursa', 'antalya', 'konya'].map(s => { const il = imsakiye.iller.find(x => x.slug === s); return `<li><a href="${L('iftar-vakti/' + s + '/')}">${il.ad} iftar vakti</a></li>`; }).join('')}</ul></div>
<div><h4>Ramazan 2027</h4><ul><li><a href="${L('iftara-ne-kadar-kaldi/')}">İftara ne kadar kaldı?</a></li>${dini.tarihler.slice(0, 4).map(t => `<li><a href="${L('ramazan-ne-zaman/' + t.slug + '/')}">${esc(t.kisa)}</a></li>`).join('')}<li><a href="${L('dualar/iftar-duasi/')}">İftar duası</a></li><li><a href="${L('orucu-bozar-mi/')}">Orucu bozan şeyler</a></li><li><a href="${L('hakkinda/')}">Hakkında</a></li><li><a href="${L('gizlilik/')}">Gizlilik ve çerezler</a></li></ul></div>
<div><h4>Rehber</h4><ul>${yazilar.slice(0, 6).map(y => `<li><a href="${L('rehber/' + y.slug + '/')}">${esc(y.baslik.split(':')[0].split('?')[0])}</a></li>`).join('')}</ul></div>
</div>
<p class="foot-note">Vakitler Diyanet İşleri Başkanlığı'nın hesaplama yöntemiyle hazırlanmıştır; fark varsa en fazla 1 dakika ve güvenli yöndedir. Resmî vakitler için <a href="https://namazvakitleri.diyanet.gov.tr" rel="noopener">namazvakitleri.diyanet.gov.tr</a> adresini esas alın. Sağlık içerikleri genel bilgilendirme amaçlıdır, tıbbi tavsiye yerine geçmez. © 2027 ramazanmenusu.com</p>
</div></footer>
${GA ? `<div class="cerez" id="cerez" hidden><p>Sitenin nasıl kullanıldığını anlamak için Google Analytics çerezlerini kullanmak istiyoruz. Ayrıntılar: <a href="${L('gizlilik/')}">Gizlilik ve çerez politikası</a></p><div><button type="button" class="btn gold" data-cerez="evet">Kabul et</button><button type="button" class="btn ghost" data-cerez="hayir">Reddet</button></div></div>` : ''}
${ekScript}
<script src="${p}assets/app.js" defer></script>
</body>
</html>`;
  yaz(yol + 'index.html', html);
  return L;
}

const rmData = (p, extra = {}) => `<script>window.RM=${JSON.stringify(Object.assign({
  baslangic: imsakiye.meta.baslangic, prefix: p, idx: IDX, tarihler: TARIHLER,
  iller: imsakiye.iller.filter(i => !extra.sabit || i.slug === extra.sabit).map(i => ({ s: i.slug, a: i.ad, v: i.gunler.map(g => [g[0], g[4]]) }))
}, extra))}</script>`;

const sayacKart = (secimli, ilAd) => `
<div class="sayac" id="sayac">
  <div class="sayac-top">
    ${secimli ? `<div><label for="il-sec">İl seçin</label><br><select id="il-sec"></select></div>` : `<div><span class="eyebrow" style="margin:0">${esc(ilAd)}</span></div>`}
    <div style="text-align:right"><label id="sayac-gun"></label><br><small id="sayac-tarih" style="color:#cfc4ab"></small></div>
  </div>
  <p class="sayac-baslik" id="sayac-baslik">Hesaplanıyor…</p>
  <div class="sayac-zaman" id="sayac-zaman">--:--:--</div>
  <div class="sayac-alt">
    <div><small>İmsak (sahur sonu)</small><strong id="sayac-imsak">--:--</strong></div>
    <div><small>İftar (akşam ezanı)</small><strong id="sayac-iftar">--:--</strong></div>
  </div>
  ${secimli ? `<p class="not"><a id="sayac-link" href="#">İmsakiyenin tamamı →</a></p>` : ''}
</div>`;

const menuBoard = m => `
<div class="menu-board">
  <div class="menu-col iftar">
    <h3><span class="ikon">${IL.ikon.corba}</span>İftar menüsü</h3>
    <ul class="menu-list">
      <li><span class="k">Çorba</span><span class="v">${esc(m.iftar.corba)}</span></li>
      <li><span class="k">Ana yemek</span><span class="v">${esc(m.iftar.ana)}</span></li>
      <li><span class="k">Yanında</span><span class="v">${esc(m.iftar.yan)}</span></li>
      <li><span class="k">Tatlı</span><span class="v">${esc(m.iftar.tatli)}</span></li>
    </ul>
  </div>
  <div class="menu-col sahur">
    <h3><span class="ikon">${IL.ikon.cay}</span>Sahur menüsü</h3>
    <ul class="sahur-list">${m.sahur.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
  </div>
</div>`;

const BESIN = require('./besin.js');
const besinSatir = (x, tur) => `<tr><td>${tur ? `<small class="besin-tur">${tur}</small><br>` : ''}<strong>${esc(x.ad)}</strong>${x.porsiyon ? `<br><small>${esc(x.porsiyon)}</small>` : ''}</td><td class="aksam">${x.kcal}</td><td>${x.p} g</td><td>${x.k} g</td><td>${x.y} g</td></tr>`;
const besinToplam = (ad, t) => `<tr class="besin-toplam"><td><strong>${ad}</strong></td><td class="aksam"><strong>≈${t.kcal}</strong></td><td><strong>${t.p} g</strong></td><td><strong>${t.k} g</strong></td><td><strong>${t.y} g</strong></td></tr>`;
const besinTablo = m => { const d = BESIN.gun(m); const tur = ['Çorba', 'Ana yemek', 'Yanında', 'Tatlı'];
  return `<section class="besin" id="kalori">
<h2>Bu menü kaç kalori?</h2>
<p>Bugünkü menü 1 kişilik standart porsiyonlarla toplam <strong>yaklaşık ${d.gunT.kcal} kcal</strong>: iftar sofrası ≈${d.iftarT.kcal} kcal, sahur ≈${d.sahurT.kcal} kcal. Günün toplamında ${d.gunT.p} g protein, ${d.gunT.k} g karbonhidrat, ${d.gunT.y} g yağ ve ${d.gunT.lif} g lif var.</p>
<div class="tablo-wrap"><table class="imsakiye besin-tablo">
<thead><tr><th>Yemek ve porsiyon</th><th>Kalori<span class="uzun"> (kcal)</span></th><th>Protein</th><th><span class="uzun">Karbonhidrat</span><span class="kisa">Karb.</span></th><th>Yağ</th></tr></thead>
<tbody>${d.iftar.map((x, j) => besinSatir(x, tur[j])).join('')}${besinToplam('İftar toplamı', d.iftarT)}
${d.sahur.filter(x => x.kcal > 0).map(x => besinSatir(x, 'Sahur')).join('')}${besinToplam('Sahur toplamı', d.sahurT)}
${besinToplam('Günün toplamı', d.gunT)}</tbody></table></div>
<p class="kaynak">Değerler, her yemeğin standart 1 kişilik tarifindeki çiğ malzeme ağırlıkları üzerinden ABD Tarım Bakanlığı'nın besin veri tabanı <a href="https://fdc.nal.usda.gov/" rel="noopener">USDA FoodData Central (SR Legacy)</a> kullanılarak hesaplanmıştır ve yaklaşıktır; kullandığınız malzeme, yağ miktarı ve porsiyon büyüklüğüne göre değişir. Ekmek, pide ve içecekler dahil değildir: 1 dilim (≈50 g) beyaz ekmek veya pide yaklaşık ${BESIN.PIDE.kcal} kcal ekler. Günlük enerji ihtiyacı yaş, cinsiyet, kilo ve hareket düzeyine göre kişiden kişiye değişir; kronik bir hastalığınız varsa ya da kilo hedefiniz için doktorunuza veya bir diyetisyene danışın.</p>
</section>`; };

const faqSchema = sss => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: sss.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbSchema = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([ad, url], i) => ({ '@type': 'ListItem', position: i + 1, name: ad, item: SITE + '/' + url })) });
const sssHtml = sss => `<div class="sss">${sss.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;


// İllere özgü veri: oruç süresi, iftar sırası, İstanbul farkı
const dk = hm => { const [h, m] = hm.split(':').map(Number); return h * 60 + m; };
const sureYaz = m => `${Math.floor(m / 60)} saat ${m % 60} dakika`;
const IL_STAT = {};
{
  const ilk = imsakiye.iller.map(i => ({ s: i.slug, ift: dk(i.gunler[0][4]) })).sort((a, b) => a.ift - b.ift);
  const ist = imsakiye.iller.find(i => i.slug === 'istanbul');
  for (const i of imsakiye.iller) {
    const s0 = dk(i.gunler[0][4]) - dk(i.gunler[0][0]), sN = dk(i.gunler[N - 1][4]) - dk(i.gunler[N - 1][0]);
    const toplam = i.gunler.reduce((a, g) => a + dk(g[4]) - dk(g[0]), 0);
    IL_STAT[i.slug] = { s0, sN, ort: Math.round(toplam / N), sira: ilk.findIndex(x => x.s === i.slug) + 1, fark: dk(i.gunler[0][4]) - dk(ist.gunler[0][4]) };
  }
}
const farkYaz = (il, f) => f === 0 ? `İstanbul ile aynı saatte` : `İstanbul'dan ${Math.abs(f)} dakika ${f < 0 ? 'önce' : 'sonra'}`;
const ilOzgun = il => { const t = IL_STAT[il.slug]; return `<h2>${de(il.ad)} oruç kaç saat sürecek?</h2>
<p>${de(il.ad)} Ramazan'ın ilk günü oruç <strong>${sureYaz(t.s0)}</strong> sürecek. Günler uzadıkça bu süre artacak ve son gün olan 8 Mart'ta <strong>${sureYaz(t.sN)}</strong> olacak; 29 günün ortalaması ${sureYaz(t.ort)}.</p>
<p>${il.ad}, ilk gün iftarın en erken açıldığı iller sıralamasında 81 il arasında <strong>${t.sira}. sırada</strong>. ${de(il.ad)} ilk iftar ${farkYaz(il, t.fark)} açılıyor.${t.sira <= 10 ? ' Doğu illerinden biri olduğu için iftar ve imsak Türkiye ortalamasından erken.' : t.sira >= 72 ? ' Batı illerinden biri olduğu için iftar ve imsak Türkiye ortalamasından geç.' : ''}</p>`; };

// ---------- temizle + statik dosyalar ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets/fonts'), { recursive: true });
const fontDir = path.join(ROOT, 'node_modules/@fontsource/fraunces/files');
let fontCss = '';
for (const w of [500, 600]) for (const sub of ['latin', 'latin-ext']) {
  const f = `fraunces-${sub}-${w}-normal.woff2`;
  fs.copyFileSync(path.join(fontDir, f), path.join(OUT, 'assets/fonts', f));
  const range = sub === 'latin' ? 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' : 'U+0100-02AF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';
  fontCss += `@font-face{font-family:"Fraunces";font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/${f}) format("woff2");unicode-range:${range}}\n`;
}
fs.writeFileSync(path.join(OUT, 'assets/style.css'), fontCss + fs.readFileSync(path.join(ROOT, 'src/style.css'), 'utf8'));
fs.copyFileSync(path.join(ROOT, 'src/app.js'), path.join(OUT, 'assets/app.js'));
fs.copyFileSync(path.join(ROOT, 'src/sayac.js'), path.join(OUT, 'assets/sayac.js'));
fs.copyFileSync(path.join(ROOT, 'src/og.png'), path.join(OUT, 'og.png'));
fs.writeFileSync(path.join(OUT, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#16213a"/>${LOGO.replace(/<\/?svg[^>]*>/g, '')}</svg>`);

// İl fotoğrafları (scripts/il-gorselleri.js tarafından hazırlanır)
const ILFOTO_DIR = path.join(ROOT, '.cache/iller');
const ILFOTO = fs.existsSync(ILFOTO_DIR) ? fs.readdirSync(ILFOTO_DIR).filter(f => f.endsWith('.webp')).map(f => f.replace('.webp', '')) : [];
const ILFOTO_KREDI = (() => { try { return require('../data/il-gorselleri.json'); } catch (e) { return {}; } })();
if (ILFOTO.length) { fs.mkdirSync(path.join(OUT, 'assets/iller'), { recursive: true }); ILFOTO.forEach(s => fs.copyFileSync(path.join(ILFOTO_DIR, s + '.webp'), path.join(OUT, 'assets/iller', s + '.webp'))); }
const fotoHero = (html, slug, p) => {
  if (!ILFOTO.includes(slug)) return html;
  const k = ILFOTO_KREDI[slug];
  return html.replace('<section class="hero">', `<section class="hero hero-foto" style="--foto:url('${p}assets/iller/${slug}.webp')">`)
    .replace(/<\/div><\/section>\s*$/, `</div>${k ? `<p class="foto-kredi">Fotoğraf: ${esc(k.yazar || '')}${k.kaynak ? ' / ' + esc(k.kaynak) : ''}</p>` : ''}</section>`);
};

// Tarif fotoğrafları
const TFOTO_DIR = path.join(ROOT, '.cache/tarifler');
const TFOTO = fs.existsSync(TFOTO_DIR) ? fs.readdirSync(TFOTO_DIR).filter(f => f.endsWith('.webp')).map(f => +f.replace('.webp', '')) : [];
if (TFOTO.length) { fs.mkdirSync(path.join(OUT, 'assets/tarifler'), { recursive: true }); TFOTO.forEach(n => fs.copyFileSync(path.join(TFOTO_DIR, n + '.webp'), path.join(OUT, 'assets/tarifler', n + '.webp'))); }
// "1 sa 15 dk (ıslatma hariç)" -> PT1H15M
const isoSure = t => { const h = (t.match(/(\d+)\s*sa/) || [])[1], m = (t.match(/(\d+)\s*dk/) || [])[1]; return h || m ? 'PT' + (h ? h + 'H' : '') + (m ? m + 'M' : '') : null; };

const ctx = { linkTemizle, fotoHero, ILFOTO, ilOzgun, IL_STAT, sureYaz, sayfa, esc, de, pzr, gunTarih, imsakiye, N, KADIR_IDX, IDX, SITE, faqSchema, crumbSchema, sssHtml, OUT, ROOT, dini, IL };
require('./build-dini.js')(ctx);

// ---------- ana sayfa ----------
{
  const m1 = menuler[0];
  sayfa({
    yol: '', aktif: '',
    baslik: 'Ramazan Menüsü 2027: İftar-Sahur Menüleri ve İmsakiye',
    aciklama: 'Ramazan 2027 için her güne iftar ve sahur menüsü, 81 il imsakiye ve iftar vakitleri, sahurda tok tutan ve iftarda mideyi yormayan beslenme önerileri.',
    schema: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Ramazan Menüsü', url: SITE + '/', inLanguage: 'tr-TR' }],
    hero: `<section class="hero"><div class="wrap hero-grid">
<div>
<span class="eyebrow">Ramazan 1448 · 8 Şubat – 8 Mart 2027</span>
<h1>Her güne bir iftar ve sahur menüsü</h1>
<p class="lead">Dengeli iftar ve sahur menüleri, 81 il için imsakiye ve oruç tutarken sağlıklı beslenme rehberi. İftarda mideyi yormayan, sahurda iftara kadar tok tutan öneriler burada.</p>
<p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn gold" id="bugun-menu" href="menu/1-gun/${IDX}">İlk günün menüsü →</a><a class="btn ghost" style="color:#fff;border-color:rgba(255,255,255,.3)" href="iftara-ne-kadar-kaldi/${IDX}">İftara ne kadar kaldı?</a></p>
</div>
${sayacKart(true)}
</div></section>`,
    ekScript: rmData('', { menuler: menuler.map(m => ({ g: m.gun, b: m.baslik, i: m.iftar, s: m.sahur, o: m.oneri })) }),
    govde: L => `
<section class="section" id="gunun-menusu"><div class="wrap">
  <div class="section-head"><h2 id="gm-baslik">Ramazan'ın 1. günü: ${esc(m1.baslik)}</h2><a id="gm-link" href="${L('menu/1-gun/')}">Tarif ve öneriyle birlikte →</a></div>
  ${menuBoard(m1)}
  <div class="oneri"><h3 id="gm-oneri-b">Günün önerisi: ${esc(m1.oneri.baslik)}</h3><p id="gm-oneri-m">${esc(m1.oneri.metin)}</p></div>
</div></section>


<section class="section alt"><div class="wrap">
  <div class="band">
    <a href="${L('iftara-ne-kadar-kaldi/')}">${IL.iftarSofrasi}<div><h3>İftara ne kadar kaldı?</h3><p>Konumunuza göre ilinizi bulan canlı iftar geri sayımı.</p></div></a>
    <a href="${L('rehber/sahurda-ne-yemeli/')}">${IL.sahur}<div><h3>Sahurda ne yemeli?</h3><p>İftara kadar tok tutan sahur tabağının dört parçası.</p></div></a>
    <a href="${L('dualar/')}">${IL.dua}<div><h3>Ramazan duaları</h3><p>İftar ve sahur duası, oruca niyet, Kadir Gecesi duası.</p></div></a>
  </div>
</div></section>

<section class="section"><div class="wrap hero-grid" style="align-items:start">
  <div><div class="section-head"><h2>Ramazan 2027 takvimi</h2><a href="${L('ramazan-ne-zaman/')}">Ramazan ne zaman? →</a></div>${ctx.takvimHtml()}</div>
  <div><div class="section-head"><h2>Orucu bozar mı?</h2><a href="${L('orucu-bozar-mi/')}">Tümü →</a></div>
  <div class="bozar-liste" style="grid-template-columns:1fr">${dini.bozarmi.filter(b => ['dis-fircalamak','goz-damlasi','igne-enjeksiyon','kan-vermek-kan-tahlili','unutarak-yemek-icmek','denize-girmek-yuzmek-dus','kusmak','sigara-icmek'].includes(b.slug)).map(b => `<a href="${L('orucu-bozar-mi/' + b.slug + '/')}"><span>${esc(b.soru)}</span><span class="hk hk-${b.hukum}">${{bozmaz:'Bozmaz',bozar:'Bozar',duruma:'Duruma göre'}[b.hukum]}</span></a>`).join('')}</div></div>
</div></section>
<section class="section alt"><div class="wrap">
  <div class="section-head"><h2>29 günlük Ramazan menüsü</h2><a href="${L('menu/')}">Tüm menüler →</a></div>
  <div class="days">${menuler.map((m, i) => `<a class="day" href="${L('menu/' + m.gun + '-gun/')}"><b>${m.gun}. gün</b><small>${gunTarih(i).kisa}</small><span>${esc(m.iftar.ana)}</span></a>`).join('')}</div>
</div></section>

<section class="section"><div class="wrap">
  <div class="section-head"><h2>Oruçta sağlıklı beslenme rehberi</h2><a href="${L('rehber/')}">Tüm yazılar →</a></div>
  <div class="grid g3">${yaziSirali.slice(0, 6).map(y => `<a class="card" href="${L('rehber/' + y.slug + '/')}"><span class="ikon">${IL.ikon[IL.kategoriIkon[y.kategori] || 'fener']}</span><span class="tag">${esc(y.kategori)}</span><h3>${esc(y.baslik)}</h3><p>${esc(y.ozet)}</p></a>`).join('')}</div>
</div></section>

<section class="section alt"><div class="wrap">
  <div class="section-head"><h2>İllere göre iftar ve sahur vakitleri</h2></div>
  <input class="il-ara" data-hedef="il-listesi" placeholder="İl ara… (ör. Trabzon)" aria-label="İl ara">
  <div class="iller" id="il-listesi">${imsakiye.iller.map(i => `<a href="${L('iftar-vakti/' + i.slug + '/')}">${i.ad} <small>iftar vakti</small></a>`).join('')}</div>
</div></section>`
  });
}

// ---------- ilçe verisi ----------
const ILCELER = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/ilce-vakit-2027.json'), 'utf8'));
const ILCE_BY = {};
for (const x of ILCELER) (ILCE_BY[x.ilSlug] = ILCE_BY[x.ilSlug] || []).push(x);
for (const k in ILCE_BY) ILCE_BY[k].sort((a, b) => a.ad.localeCompare(b.ad, 'tr'));

// ---------- il sayfaları ----------
for (const il of imsakiye.iller) {
  const g0 = il.gunler[0], gS = il.gunler[N - 1];
  const sss = [
    [`${de(il.ad)} ilk iftar saat kaçta?`, `${de(il.ad)} ilk oruç 8 Şubat 2027 Pazartesi günü tutulacak ve iftar vakti ${g0[4]}. Ramazan'ın son günü olan 8 Mart'ta iftar vakti ${gS[4]}.`],
    [`${de(il.ad)} ilk sahur ne zaman, imsak kaçta?`, `İlk sahura 7 Şubat'ı 8 Şubat'a bağlayan gece kalkılacak. ${de(il.ad)} 8 Şubat'ta imsak vakti ${g0[0]}.`],
    [`${de(il.ad)} Kadir Gecesi hangi gün?`, `Kadir Gecesi 5 Mart 2027 Cuma'yı 6 Mart'a bağlayan gecedir. O gün ${de(il.ad)} iftar ${il.gunler[KADIR_IDX][4]}.`],
    [`${de(il.ad)} oruç kaç saat sürecek?`, `${de(il.ad)} ilk gün oruç ${sureYaz(IL_STAT[il.slug].s0)}, son gün ${sureYaz(IL_STAT[il.slug].sN)} sürecek.`],
    [`2027 Ramazan Bayramı ne zaman?`, `Arefe 8 Mart 2027 Pazartesi, Ramazan Bayramı ise 9-11 Mart 2027 tarihlerindedir.`]
  ];
  sayfa({
    yol: `iftar-vakti/${il.slug}/`, aktif: 'imsakiye',
    baslik: `${il.ad} İftar Vakti 2027 – İmsakiye, Sahur Saati`,
    aciklama: `${de(il.ad)} iftar saat kaçta? ${il.ad} Ramazan 2027 imsakiyesi: ilk gün imsak ${g0[0]}, iftar ${g0[4]}. 29 günlük imsak, iftar ve namaz vakitleri tablosu.`,
    schema: [faqSchema(sss), crumbSchema([['Ana sayfa', ''], ['İmsakiye', 'imsakiye/'], [`${il.ad} iftar vakti`, `iftar-vakti/${il.slug}/`]])],
    hero: fotoHero(`<section class="hero"><div class="wrap hero-grid">
<div>
<div class="breadcrumb"><a href="../../${IDX}">Ana sayfa</a> › <a href="../../imsakiye/${IDX}">İmsakiye</a> › ${il.ad}</div>
<h1>${il.ad} İftar Vakti ve İmsakiye 2027</h1>
<p class="lead">${de(il.ad)} Ramazan 8 Şubat 2027 Pazartesi başlıyor. İlk gün imsak <strong>${g0[0]}</strong>, iftar <strong>${g0[4]}</strong>. Aşağıda 29 günlük imsakiyenin tamamını bulabilirsiniz.</p>
<div class="vakit-ozet">${['İmsak', 'Güneş', 'Öğle', 'İkindi', 'Akşam', 'Yatsı'].map((k, j) => `<div class="${j === 0 || j === 4 ? 'on' : ''}"><small>${k}</small><strong>${g0[j]}</strong></div>`).join('')}</div>
<p style="font-size:.85rem;color:#a99f87;margin:6px 0 0">Ramazan'ın 1. günü, 8 Şubat 2027</p>
</div>
${sayacKart(false, il.ad)}
</div></section>`, il.slug, '../../'),
    ekScript: rmData('../../', { sabit: il.slug }),
    govde: L => `
<section class="section"><div class="wrap">
  <h2 style="margin-top:0">${il.ad} Ramazan İmsakiyesi 2027</h2>
  <div class="tablo-wrap"><table class="imsakiye">
    <thead><tr><th>Gün / Tarih</th><th>İmsak</th><th>Güneş</th><th>Öğle</th><th>İkindi</th><th>Akşam (İftar)</th><th>Yatsı</th></tr></thead>
    <tbody>${il.gunler.map((g, i) => `<tr data-i="${i}"${i === KADIR_IDX ? ' class="kadir"' : ''}><td><strong>${i + 1}.</strong> ${gunTarih(i).uzun}${i === KADIR_IDX ? ' · <em>Kadir Gecesi</em>' : ''}${i === N - 1 ? ' · <em>Arefe</em>' : ''}</td><td class="imsak">${g[0]}</td><td>${g[1]}</td><td>${g[2]}</td><td>${g[3]}</td><td class="aksam">${g[4]}</td><td>${g[5]}</td></tr>`).join('')}</tbody>
  </table></div>
  <p style="font-size:.9rem;color:var(--muted)">Vakitler ${il.ad} il merkezi için Diyanet İşleri Başkanlığı'nın hesaplama yöntemiyle hazırlanmıştır; fark varsa en fazla 1 dakika ve güvenli yöndedir. Resmî vakitler için <a href="https://namazvakitleri.diyanet.gov.tr" rel="noopener">Diyanet</a> sitesini esas alın.</p>
${(ILCE_BY[il.slug] || []).length ? `<h2>${de(il.ad)} ilçelere göre iftar vakti</h2>
  <p>İlçelerde vakitler il merkezinden birkaç dakika farklı olabilir. İlçenizin 29 günlük imsakiyesi için adına tıklayın (saatler ilk gün iftarı):</p>
  <div class="iller">${ILCE_BY[il.slug].map(x => `<a href="${L('iftar-vakti/' + il.slug + '/' + x.slug + '/')}">${esc(x.ad)} <small>${x.gunler[0][4]}</small></a>`).join('')}</div>` : ''}

  ${ilOzgun(il)}
  <h2>${de(il.ad)} iftar ve sahur için menü önerisi</h2>
  <p>Vakitleri öğrendiniz, peki sofrada ne olsun? Ramazan'ın her günü için hazırladığımız dengeli <a href="${L('menu/')}">iftar ve sahur menülerine</a> göz atın. Sahurda gün boyu tok tutmak için <a href="${L('rehber/sahurda-ne-yemeli/')}">sahurda ne yemeli</a> rehberimizi, iftarda mideyi yormamak için <a href="${L('rehber/iftarda-ne-yemeli-mideyi-rahatsiz-etmeyen-yiyecekler/')}">iftar rehberimizi</a> okuyabilirsiniz.</p>

  <h2>Sık sorulan sorular</h2>
  ${sssHtml(sss)}

  <h2>Diğer illerin iftar vakitleri</h2>
  <input class="il-ara" data-hedef="il-listesi" placeholder="İl ara…" aria-label="İl ara">
  <div class="iller" id="il-listesi">${imsakiye.iller.filter(x => x.slug !== il.slug).map(i => `<a href="${L('iftar-vakti/' + i.slug + '/')}">${i.ad} <small>${i.gunler[0][4]}</small></a>`).join('')}</div>
</div></section>`
  });
}


// ---------- ilçe sayfaları ----------
for (const x of ILCELER) {
  const il = imsakiye.iller.find(i => i.slug === x.ilSlug);
  const g0 = x.gunler[0], gS = x.gunler[N - 1];
  const s0 = dk(g0[4]) - dk(g0[0]), sN = dk(gS[4]) - dk(gS[0]);
  const fark = dk(g0[4]) - dk(il.gunler[0][4]);
  const farkImsak = dk(g0[0]) - dk(il.gunler[0][0]);
  const farkYaz = (f, ne) => f === 0 ? `${il.ad} il merkeziyle aynı dakikada` : `${il.ad} il merkezinden ${Math.abs(f)} dakika ${f < 0 ? 'önce' : 'sonra'}`;
  const kardes = ILCE_BY[x.ilSlug];
  const sira = [...kardes].sort((a, b) => dk(a.gunler[0][4]) - dk(b.gunler[0][4])).indexOf(x) + 1;
  const yol = `iftar-vakti/${x.ilSlug}/${x.slug}/`;
  const tam = `${x.ad} (${il.ad})`;
  const sss = [
    [`${de(x.ad)} ilk iftar saat kaçta?`, `${il.ad} ${x.ad} için ilk oruç 8 Şubat 2027 Pazartesi; iftar vakti ${g0[4]}. Ramazan'ın son günü 8 Mart'ta iftar ${gS[4]}.`],
    [`${de(x.ad)} ilk sahur ne zaman, imsak kaçta?`, `İlk sahura 7 Şubat'ı 8 Şubat'a bağlayan gece kalkılacak. ${de(x.ad)} 8 Şubat'ta imsak vakti ${g0[0]}.`],
    [`${de(x.ad)} oruç kaç saat sürecek?`, `${de(x.ad)} ilk gün oruç ${sureYaz(s0)}, son gün ${sureYaz(sN)} sürecek.`],
    [`${x.ad} ile ${il.ad} merkez iftar saati aynı mı?`, `İlk gün ${de(x.ad)} iftar ${farkYaz(fark)} açılıyor (${x.ad} ${g0[4]}, ${il.ad} merkez ${il.gunler[0][4]}).`]
  ];
  sayfa({
    yol, aktif: 'imsakiye',
    baslik: `${x.ad} İftar Vakti 2027 – ${il.ad} ${x.ad} İmsakiye, Sahur Saati`,
    aciklama: `${il.ad} ${x.ad} iftar saat kaçta? Ramazan 2027 ${x.ad} imsakiyesi: ilk gün imsak ${g0[0]}, iftar ${g0[4]}. 29 günlük imsak, iftar ve namaz vakitleri.`,
    schema: [faqSchema(sss), crumbSchema([['Ana sayfa', ''], ['İmsakiye', 'imsakiye/'], [`${il.ad} iftar vakti`, `iftar-vakti/${il.slug}/`], [`${x.ad} iftar vakti`, yol]])],
    hero: fotoHero(`<section class="hero"><div class="wrap hero-grid">
<div>
<div class="breadcrumb"><a href="../../../${IDX}">Ana sayfa</a> › <a href="../../../imsakiye/${IDX}">İmsakiye</a> › <a href="../${IDX}">${il.ad}</a> › ${esc(x.ad)}</div>
<h1>${esc(x.ad)} İftar Vakti ve İmsakiye 2027</h1>
<p class="lead">${il.ad} ${esc(x.ad)} için Ramazan 8 Şubat 2027 Pazartesi başlıyor. İlk gün imsak <strong>${g0[0]}</strong>, iftar <strong>${g0[4]}</strong>.</p>
<div class="vakit-ozet">${['İmsak', 'Güneş', 'Öğle', 'İkindi', 'Akşam', 'Yatsı'].map((k, j) => `<div class="${j === 0 || j === 4 ? 'on' : ''}"><small>${k}</small><strong>${g0[j]}</strong></div>`).join('')}</div>
<p style="font-size:.85rem;color:#a99f87;margin:6px 0 0">Ramazan'ın 1. günü, 8 Şubat 2027</p>
</div>
${sayacKart(false, tam)}
</div></section>`, il.slug, '../../../'),
    ekScript: rmData('../../../', { sabit: 'ilce', iller: [{ s: 'ilce', a: tam, v: x.gunler.map(g => [g[0], g[4]]) }] }),
    govde: L => `
<section class="section"><div class="wrap">
  <h2 style="margin-top:0">${esc(x.ad)} Ramazan İmsakiyesi 2027</h2>
  <div class="tablo-wrap"><table class="imsakiye">
    <thead><tr><th>Gün / Tarih</th><th>İmsak</th><th>Güneş</th><th>Öğle</th><th>İkindi</th><th>Akşam (İftar)</th><th>Yatsı</th></tr></thead>
    <tbody>${x.gunler.map((g, i) => `<tr data-i="${i}"${i === KADIR_IDX ? ' class="kadir"' : ''}><td><strong>${i + 1}.</strong> ${gunTarih(i).uzun}${i === KADIR_IDX ? ' · <em>Kadir Gecesi</em>' : ''}${i === N - 1 ? ' · <em>Arefe</em>' : ''}</td><td class="imsak">${g[0]}</td><td>${g[1]}</td><td>${g[2]}</td><td>${g[3]}</td><td class="aksam">${g[4]}</td><td>${g[5]}</td></tr>`).join('')}</tbody>
  </table></div>
  <p style="font-size:.9rem;color:var(--muted)">Vakitler ${esc(x.ad)} ilçe merkezinin koordinatlarına göre Diyanet İşleri Başkanlığı'nın hesaplama yöntemiyle hazırlanmıştır; fark varsa en fazla 1 dakika ve güvenli yöndedir (imsak erken, iftar geç). Resmî vakitler için <a href="https://namazvakitleri.diyanet.gov.tr" rel="noopener">Diyanet</a> sitesini esas alın.</p>

  <h2>${de(x.ad)} oruç kaç saat sürecek?</h2>
  <p>${de(x.ad)} Ramazan'ın ilk günü oruç <strong>${sureYaz(s0)}</strong>, son günü (8 Mart) <strong>${sureYaz(sN)}</strong> sürecek. Günler uzadıkça imsak her gün biraz erkene, iftar biraz geçe kayar.</p>
  <h2>${x.ad} ile ${il.ad} merkez arasındaki fark</h2>
  <p>İlk gün ${de(x.ad)} iftar ${farkYaz(fark)}, imsak ise ${farkYaz(farkImsak)} giriyor. ${kardes.length > 1 ? `${de(il.ad)} ${kardes.length} ilçe içinde ${x.ad}, ilk gün iftarın açıldığı ${sira}. ilçe.` : ''}</p>
  <h2>İftar ve sahur için menü önerisi</h2>
  <p>Ramazan'ın her günü için hazırladığımız <a href="${L('menu/')}">iftar ve sahur menülerine</a> göz atın. Sahurda tok kalmak için <a href="${L('rehber/sahurda-ne-yemeli/')}">sahurda ne yemeli</a>, iftarda mideyi yormamak için <a href="${L('rehber/iftarda-ne-yemeli-mideyi-rahatsiz-etmeyen-yiyecekler/')}">iftar rehberimizi</a> okuyabilirsiniz.</p>

  <h2>Sık sorulan sorular</h2>
  ${sssHtml(sss)}

  <h2>${de(il.ad)} diğer ilçelerin iftar vakitleri</h2>
  <div class="iller"><a href="${L('iftar-vakti/' + il.slug + '/')}">${il.ad} merkez <small>${il.gunler[0][4]}</small></a>${kardes.filter(k => k !== x).map(k => `<a href="${L('iftar-vakti/' + il.slug + '/' + k.slug + '/')}">${esc(k.ad)} <small>${k.gunler[0][4]}</small></a>`).join('')}</div>
</div></section>`
  });
}

// ---------- imsakiye listesi ----------
sayfa({
  yol: 'imsakiye/', aktif: 'imsakiye',
  baslik: 'İmsakiye 2027 – 81 İl İftar ve Sahur Vakitleri',
  aciklama: 'Ramazan 2027 imsakiyesi: 81 il için imsak (sahur) ve iftar vakitleri. İlinizi seçin, 29 günlük imsakiyenin tamamını görün.',
  hero: `<section class="hero"><div class="wrap"><span class="eyebrow">Ramazan 2027</span><h1>81 İl İmsakiye ve İftar Vakitleri</h1><p class="lead">İlk oruç 8 Şubat 2027 Pazartesi. Aşağıda her il için ilk günün imsak ve iftar saatleri yer alıyor; ilin adına tıklayarak 29 günlük imsakiyeye ulaşabilirsiniz.</p></div></section>`,
  govde: L => `<section class="section"><div class="wrap">
<input class="il-ara" data-hedef="il-tablo" placeholder="İl ara…" aria-label="İl ara">
<div class="iller" id="il-tablo">${imsakiye.iller.map(i => `<a href="${L('iftar-vakti/' + i.slug + '/')}"><strong>${i.ad}</strong><br><small>İmsak ${i.gunler[0][0]} · İftar ${i.gunler[0][4]}</small></a>`).join('')}</div>
</div></section>`
});

// ---------- menü listesi + gün sayfaları ----------
sayfa({
  yol: 'menu/', aktif: 'menu',
  baslik: 'Ramazan Menüsü 2027 – 29 Günlük İftar ve Sahur Menüsü',
  aciklama: 'Ramazan\'ın her günü için dengeli iftar ve sahur menüsü, günün tarifi ve sağlık önerisi. 29 gün, 29 farklı sofra.',
  hero: `<section class="hero"><div class="wrap"><span class="eyebrow">29 gün · 29 sofra</span><h1>Günlük İftar ve Sahur Menüleri</h1><p class="lead">Her gün için çorba, ana yemek, yan lezzet ve tatlıdan oluşan bir iftar menüsü; iftara kadar tok tutan bir sahur tabağı; bir tarif ve bir sağlık önerisi.</p></div></section>`.replace('<div class="wrap">', '<div class="wrap hero-grid"><div>').replace('</div></section>', `</div><div class="hero-illus">${IL.iftarSofrasi}</div></div></section>`),
  govde: L => `<section class="section"><div class="wrap"><div class="grid g3">${menuler.map((m, i) => `<a class="card" href="${L('menu/' + m.gun + '-gun/')}"><span class="tag">${m.gun}. gün · ${gunTarih(i).kisa}</span><h3>${esc(m.baslik)}</h3><p><strong>İftar:</strong> ${esc(m.iftar.corba)}, ${esc(m.iftar.ana)}<br><strong>Sahur:</strong> ${esc(m.sahur.slice(0, 3).join(', '))}<br><small>≈${BESIN.gun(m).gunT.kcal} kcal / gün</small></p></a>`).join('')}</div></div></section>`
});

menuler.forEach((m, i) => {
  const t = gunTarih(i), onc = menuler[i - 1], son = menuler[i + 1];
  const foto = TFOTO.includes(m.gun);
  const recipe = foto ? {
    '@context': 'https://schema.org', '@type': 'Recipe', name: m.tarif.ad, recipeCuisine: 'Türk mutfağı',
    recipeCategory: 'Ramazan', recipeYield: `${m.tarif.kisi} kişilik`, inLanguage: 'tr-TR',
    image: [`${SITE}/assets/tarifler/${m.gun}.webp`],
    author: { '@type': 'Organization', name: 'Ramazan Menüsü', url: SITE + '/' },
    datePublished: YAYIN,
    description: `Ramazan ${m.gun}. gün iftar menüsü için ${m.tarif.ad} tarifi.`,
    keywords: `${m.tarif.ad}, iftar menüsü, ramazan ${m.gun}. gün`,
    ...(isoSure(m.tarif.sure) ? { totalTime: isoSure(m.tarif.sure) } : {}),
    recipeIngredient: m.tarif.malzeme,
    recipeInstructions: m.tarif.adimlar.map(a => ({ '@type': 'HowToStep', text: a }))
  } : null;
  sayfa({
    yol: `menu/${m.gun}-gun/`, aktif: 'menu',
    baslik: `Ramazan ${m.gun}. Gün İftar ve Sahur Menüsü (${t.kisa} 2027)`,
    aciklama: pzr(`Ramazan'ın ${m.gun}. günü (${t.uzun}) iftar menüsü: ${m.iftar.corba}, ${m.iftar.ana}, ${m.iftar.yan}, ${m.iftar.tatli}. Sahur önerisi, kalori değerleri ve ${m.tarif.ad} tarifi.`),
    schema: [recipe, crumbSchema([['Ana sayfa', ''], ['Günlük menü', 'menu/'], [`${m.gun}. gün`, `menu/${m.gun}-gun/`]])].filter(Boolean),
    hero: `<section class="hero"><div class="wrap hero-grid"><div>
<div class="breadcrumb"><a href="../../${IDX}">Ana sayfa</a> › <a href="../${IDX}">Günlük menü</a> › ${m.gun}. gün</div>
<span class="eyebrow">${t.uzun}${i === KADIR_IDX ? ' · Kadir Gecesi' : ''}${i === N - 1 ? ' · Arefe' : ''}</span>
<h1>Ramazan ${m.gun}. Gün İftar ve Sahur Menüsü</h1>
<p class="lead">${esc(m.baslik)}: ${esc(m.iftar.corba)} ile açılan, ${esc(m.iftar.ana.toLocaleLowerCase('tr-TR'))} ile devam eden bir iftar sofrası ve iftara kadar tok tutan bir sahur.</p>
</div><div class="hero-illus">${IL.iftarSofrasi}</div></div></section>`,
    govde: L => `<section class="section"><div class="wrap">
${menuBoard(m)}
${besinTablo(m)}
<div class="oneri"><h3>Günün sağlık önerisi: ${esc(m.oneri.baslik)}</h3><p>${esc(m.oneri.metin)}</p></div>
<div class="tarif">
  ${foto ? `<img class="tarif-foto" src="../../assets/tarifler/${m.gun}.webp" alt="${esc(m.tarif.ad)}" width="1200" height="900" loading="lazy">` : ''}
  <span class="eyebrow" style="color:var(--olive)">Günün tarifi</span>
  <h2 style="margin-top:.1em">${esc(m.tarif.ad)}</h2>
  <div class="tarif-meta"><span>⏱ ${esc(m.tarif.sure)}</span><span>🍽 ${m.tarif.kisi} kişilik</span></div>
  <div class="tarif-grid">
    <div><h3>Malzemeler</h3><ul>${m.tarif.malzeme.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div><h3>Hazırlanışı</h3><ol>${m.tarif.adimlar.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
  </div>
</div>
<p style="margin-top:22px">Bugünün iftar saatini öğrenmek için ilinizin imsakiyesine bakın: <a href="${L('iftar-vakti/istanbul/')}">İstanbul</a>, <a href="${L('iftar-vakti/ankara/')}">Ankara</a>, <a href="${L('iftar-vakti/izmir/')}">İzmir</a> veya <a href="${L('imsakiye/')}">tüm iller</a>.</p>
<div class="daynav">
  ${onc ? `<a class="btn ghost" href="${L('menu/' + onc.gun + '-gun/')}">← ${onc.gun}. gün</a>` : '<span></span>'}
  ${son ? `<a class="btn" href="${L('menu/' + son.gun + '-gun/')}">${son.gun}. gün →</a>` : `<a class="btn" href="${L('rehber/bayramda-saglikli-beslenme/')}">Bayramda sağlıklı beslenme →</a>`}
</div>
</div></section>`
  });
});

// ---------- rehber ----------
sayfa({
  yol: 'rehber/', aktif: 'rehber',
  baslik: 'Ramazan Sağlık Rehberi – Sahur ve İftarda Sağlıklı Beslenme',
  aciklama: 'Sahurda ne yemeli, iftarda mideyi ne rahatsız etmez, ramazanda su tüketimi, reflü, diyabet ve oruç. Oruçta sağlıklı beslenme rehberi.',
  hero: `<section class="hero"><div class="wrap"><span class="eyebrow">Sağlık rehberi</span><h1>Oruçta Sağlıklı Beslenme</h1><p class="lead">Sahurda tok kalmanın yolları, iftarda mideyi yormayan seçimler ve özel durumlar için pratik bilgiler.</p></div></section>`,
  govde: L => `<section class="section"><div class="wrap"><div class="grid g3">${yaziSirali.map(y => `<a class="card" href="${L('rehber/' + y.slug + '/')}"><span class="ikon">${IL.ikon[IL.kategoriIkon[y.kategori] || 'fener']}</span><span class="tag">${esc(y.kategori)}</span><h3>${esc(y.baslik)}</h3><p>${esc(y.ozet)}</p></a>`).join('')}</div></div></section>`
});

yazilar.forEach(y => {
  const ilgili = yazilar.filter(x => x.slug !== y.slug).sort((a, b) => (b.kategori === y.kategori) - (a.kategori === y.kategori)).slice(0, 3);
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: y.baslik, description: y.ozet, inLanguage: 'tr-TR', mainEntityOfPage: `${SITE}/rehber/${y.slug}/`, image: `${SITE}/og.png`, datePublished: y.tarih || YAYIN, dateModified: y.tarih || YAYIN, author: { '@type': 'Organization', name: 'Ramazan Menüsü', url: SITE + '/' }, publisher: { '@type': 'Organization', name: 'Ramazan Menüsü', url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/og.png' } } },
    crumbSchema([['Ana sayfa', ''], ['Sağlık rehberi', 'rehber/'], [y.baslik, `rehber/${y.slug}/`]])
  ];
  if (y.sss && y.sss.length) schema.push(faqSchema(y.sss));
  sayfa({
    yol: `rehber/${y.slug}/`, aktif: 'rehber',
    baslik: (y.baslik + ' | Ramazan Menüsü').length <= 62 ? y.baslik + ' | Ramazan Menüsü' : y.baslik, aciklama: pzr(y.ozet), schema,
    hero: `<section class="hero"><div class="wrap hero-grid"><div><div class="breadcrumb"><a href="../../${IDX}">Ana sayfa</a> › <a href="../${IDX}">Sağlık rehberi</a></div><span class="eyebrow">${esc(y.kategori)}</span><h1 style="max-width:820px">${esc(y.baslik)}</h1><p class="lead">${esc(y.ozet)}</p></div><div class="hero-illus">${y.kategori === 'Sahur' ? IL.sahur : IL.iftarSofrasi}</div></div></section>`,
    govde: L => `<section class="section"><div class="wrap"><article class="article">
${y.govde}
${y.sss && y.sss.length ? `<h2>Sık sorulan sorular</h2>${sssHtml(y.sss)}` : ''}
<p class="uyari">Bu içerik genel bilgilendirme amaçlıdır ve tıbbi tavsiye yerine geçmez. Kronik bir hastalığınız varsa veya düzenli ilaç kullanıyorsanız oruç tutmadan önce hekiminize danışın.</p>
</article>
<h2>İlgili yazılar</h2>
<div class="grid g3">${ilgili.map(x => `<a class="card" href="${L('rehber/' + x.slug + '/')}"><span class="tag">${esc(x.kategori)}</span><h3>${esc(x.baslik)}</h3></a>`).join('')}</div>
</div></section>`
  });
});

// ---------- hakkında ----------
sayfa({
  yol: 'hakkinda/', aktif: 'hakkinda',
  baslik: 'Hakkında | Ramazan Menüsü',
  aciklama: 'ramazanmenusu.com hakkında: içeriklerimiz, vakit hesaplama yöntemimiz ve sağlık bilgilendirmesi.',
  hero: `<section class="hero"><div class="wrap"><h1>Hakkında</h1><p class="lead">Ramazan sofralarını daha dengeli, oruç günlerini daha rahat geçirmeniz için hazırlandı.</p></div></section>`,
  govde: `<section class="section"><div class="wrap"><article class="article">
<h2>Ne sunuyoruz?</h2>
<p>Ramazan'ın her günü için çorba, ana yemek, yan lezzet ve tatlıdan oluşan bir iftar menüsü; gün boyu tok tutmaya yardımcı bir sahur tabağı; günün tarifi ve kısa bir sağlık önerisi hazırlıyoruz. Bunun yanında oruçta beslenme üzerine rehber yazılar ve 81 il için imsakiye yayınlıyoruz.</p>
<h2>Vakitler nasıl hesaplanıyor?</h2>
<p>İmsak, güneş, öğle, ikindi, akşam ve yatsı vakitleri; il ve ilçe merkezlerinin coğrafi koordinatlarına göre Diyanet İşleri Başkanlığı'nın kullandığı yöntem ve temkin süreleriyle hesaplanmıştır. Hesap, Diyanet'in 2026 imsakiyesindeki 12 il ve 13 ilçeye ait 135 imsak ve iftar vaktiyle karşılaştırılarak ayarlandı: vakitlerin büyük çoğunluğu birebir aynıdır; fark olan yerlerde fark en fazla 1 dakikadır ve her zaman güvenli yöndedir (imsak 1 dakika erken, iftar 1 dakika geç). Resmî vakitler için her zaman <a href="https://namazvakitleri.diyanet.gov.tr" rel="noopener">namazvakitleri.diyanet.gov.tr</a> adresini esas alın.</p>
<h2>Sağlık bilgilendirmesi</h2>
<p class="uyari">Sitedeki beslenme ve sağlık içerikleri genel bilgilendirme amaçlıdır; tanı veya tedavi önerisi değildir. Diyabet, kalp, böbrek hastalığı gibi kronik rahatsızlığı olanlar, hamile ve emziren kadınlar ve düzenli ilaç kullananlar oruç tutmadan önce hekimlerine danışmalıdır.</p>
</article></div></section>`
});


// ---------- gizlilik ----------
sayfa({
  yol: 'gizlilik/', aktif: '',
  baslik: 'Gizlilik ve Çerez Politikası | Ramazan Menüsü',
  aciklama: 'ramazanmenusu.com gizlilik ve çerez politikası: hangi verilerin, hangi amaçla işlendiği ve tercihlerinizi nasıl değiştirebileceğiniz.',
  hero: `<section class="hero"><div class="wrap"><h1>Gizlilik ve Çerez Politikası</h1><p class="lead">Hangi verileri neden kullandığımızı ve tercihlerinizi nasıl yönetebileceğinizi açıklıyoruz.</p></div></section>`,
  govde: L => `<section class="section"><div class="wrap"><article class="article">
<h2>Kişisel veri toplamıyoruz</h2>
<p>Sitemizde üyelik, form veya yorum alanı yoktur; adınız, e-posta adresiniz gibi kişisel bilgilerinizi istemiyor ve saklamıyoruz.</p>
<h2>Konum bilgisi</h2>
<p>"İftara ne kadar kaldı" sayfasında "Konumumu kullan" düğmesine bastığınızda, tarayıcınız izin verirseniz konumunuz yalnızca size en yakın ili bulmak için <strong>cihazınızda</strong> kullanılır. Konum bilginiz sunucularımıza veya üçüncü kişilere gönderilmez.</p>
<h2>Tarayıcıda saklanan tercihler</h2>
<p>Seçtiğiniz il ve çerez tercihiniz, bir sonraki ziyaretinizde hatırlanması için tarayıcınızın yerel depolama alanında (localStorage) saklanır. Bu bilgiler cihazınızdan dışarı çıkmaz; tarayıcı verilerinizi silerek kaldırabilirsiniz.</p>
<h2>Google Analytics</h2>
<p>Ziyaretçi sayısı, hangi sayfaların okunduğu ve sitenin hangi kaynaklardan ziyaret edildiği gibi <strong>toplu istatistikleri</strong> görmek için Google Analytics 4 kullanıyoruz. Google Analytics çerezleri yalnızca çerez bildiriminde <strong>"Kabul et"</strong> seçeneğini seçmeniz hâlinde etkinleşir; reddederseniz analiz çerezi bırakılmaz. Bu hizmet Google LLC tarafından sağlanır ve veriler yurt dışındaki sunucularda işlenebilir. Ayrıntılar için <a href="https://policies.google.com/privacy?hl=tr" rel="noopener">Google Gizlilik Politikası</a>'na bakabilirsiniz.</p>
<h2>Tercihinizi değiştirin</h2>
<p><button type="button" class="btn ghost" data-cerez="sifirla">Çerez tercihimi sıfırla</button></p>
${AYAR.iletisim ? `<h2>İletişim</h2><p>Sorularınız için: ${esc(AYAR.iletisim)}</p>` : ''}
</article></div></section>`
});

// ---------- 404, robots, sitemap, CNAME ----------
{
  const p404 = `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sayfa bulunamadı | Ramazan Menüsü</title><meta name="robots" content="noindex"><link rel="stylesheet" href="/assets/style.css"><link rel="icon" href="/favicon.svg"></head><body><section class="hero" style="min-height:100vh;display:flex;align-items:center"><div class="wrap"><span class="eyebrow">404</span><h1>Aradığınız sayfa bulunamadı</h1><p class="lead">Belki şunlar işinize yarar:</p><p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn gold" href="/">Ana sayfa</a><a class="btn ghost" style="color:#fff" href="/imsakiye/">İmsakiye</a><a class="btn ghost" style="color:#fff" href="/menu/">Günlük menü</a></p></div></section></body></html>`;
  fs.writeFileSync(path.join(OUT, '404.html'), p404);
}
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const bugun = new Date().toISOString().slice(0, 10);
const yaziTarih = Object.fromEntries(yazilar.filter(y => y.tarih).map(y => [`${SITE}/rehber/${y.slug}/`, y.tarih]));
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(sitemap)].map(u => `<url><loc>${u}</loc><lastmod>${yaziTarih[u] || bugun}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'CNAME'), 'ramazanmenusu.com\n');

console.log(`✓ ${[...new Set(sitemap)].length} sayfa üretildi → ${path.relative(ROOT, OUT)}/ (${yazilar.length} yazı yayında, ${bekleyen.length} yazı sırada${bekleyen[0] ? ', sıradaki: ' + bekleyen[0].tarih + ' ' + bekleyen[0].slug : ''})`);
