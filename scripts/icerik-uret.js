// Otomatik içerik üretici: data/konu-havuzu.json'daki sıradaki konulardan rehber yazısı üretir
// ve data/otomatik/ klasörüne kaydeder. Ardından `node scripts/build.js` ile siteye eklenir.
//
// Kullanım:  ANTHROPIC_API_KEY=... node scripts/icerik-uret.js [adet]
// Konu havuzu bittiğinde, yeni konu fikirlerini de model üretip havuza ekler.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const HAVUZ = path.join(ROOT, 'data/konu-havuzu.json');
const OTO = path.join(ROOT, 'data/otomatik');
const API_KEY = process.env.ANTHROPIC_API_KEY;
const MODEL = process.env.ICERIK_MODELI || 'claude-sonnet-5-5';
const ADET = Math.max(1, parseInt(process.argv[2] || process.env.ICERIK_ADEDI || '1', 10));

const IZINLI = new Set(['h2', 'h3', 'p', 'ul', 'ol', 'li', 'strong', 'em', 'br']);
// Modelin döndürdüğü HTML'den yalnızca izinli etiketleri bırakır, nitelikleri siler.
function temizle(html) {
  return String(html)
    .replace(/<(script|style|iframe)[\s\S]*?<\/\1>/gi, '')
    .replace(/<\/?([a-z0-9]+)[^>]*>/gi, (m, tag) => {
      tag = tag.toLowerCase();
      if (!IZINLI.has(tag)) return '';
      return m.startsWith('</') ? `</${tag}>` : `<${tag}>`;
    })
    .trim();
}

async function claude(prompt, maxTokens = 4000) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, messages: [{ role: 'user', content: prompt }] })
  });
  if (!res.ok) throw new Error(`API hatası ${res.status}: ${await res.text()}`);
  const data = await res.json();
  const text = data.content.filter(c => c.type === 'text').map(c => c.text).join('');
  const json = text.slice(text.indexOf('{') !== -1 && text.indexOf('[') !== -1 ? Math.min(text.indexOf('{'), text.indexOf('[')) : Math.max(text.indexOf('{'), text.indexOf('[')));
  return JSON.parse(json.slice(0, Math.max(json.lastIndexOf('}'), json.lastIndexOf(']')) + 1));
}

const YAZI_TALIMATI = konu => `Sen ramazanmenusu.com için Türkçe içerik yazan, beslenme konusunda dikkatli bir editörsün.
Konu: "${konu.konu}"
Kategori: ${konu.kategori}

Okuyucu Türkiye'de oruç tutan yetişkinler. Bir rehber yazısı yaz.

Kurallar:
- 500-750 kelime, sade ve sıcak bir Türkçe. Gereksiz giriş cümlesi yok; ilk paragraf doğrudan konuya girsin.
- Yalnızca genel kabul görmüş, güncel beslenme bilgilerini kullan. Kesin olmayan iddialar, mucize etkiler, "detoks" vaatleri, kesin kalori/doz sayıları ve ilaç önerileri YAZMA.
- Kronik hastalık, gebelik, ilaç kullanımı geçen her yerde "hekiminize danışın" uyarısı ver.
- Dini hüküm verme. Gerekirse yalnızca "Diyanet İşleri Başkanlığı'na göre" diyerek genel bilinen açıklamalara değin; emin değilsen hiç değinme.
- Başka sitelerden alıntı yapma, kaynak uydurma, kişi/uzman adı uydurma.
- HTML gövdede yalnızca şu etiketleri kullan: h2, h3, p, ul, ol, li, strong, em. En az 3 adet h2 olsun.

Yanıtın YALNIZCA şu JSON nesnesi olsun (başka metin yok):
{
  "baslik": "SEO uyumlu, 50-70 karakter, soru veya fayda içeren başlık",
  "ozet": "140-160 karakterlik meta açıklama",
  "govde": "HTML gövde",
  "sss": [["Soru 1?", "Kısa yanıt"], ["Soru 2?", "Kısa yanıt"], ["Soru 3?", "Kısa yanıt"]]
}`;

async function yeniKonular(mevcut) {
  const liste = mevcut.map(k => '- ' + k.konu).join('\n');
  const yeni = await claude(`ramazanmenusu.com için Ramazan'da beslenme, iftar, sahur ve oruçta sağlık üzerine 20 yeni rehber yazısı konusu öner.
Türkiye'de insanların Google'da gerçekten aradığı sorulara odaklan (ör. "sahurda ne yemeli", "iftarda mide ağrısı"). Aşağıdakileri TEKRARLAMA:
${liste}

Yanıtın YALNIZCA şu biçimde bir JSON dizisi olsun:
[{"slug":"kucuk-harf-tireli-ascii","konu":"Konu cümlesi","kategori":"Sahur|İftar|Sağlık|Özel Durumlar|Pratik|Bayram"}]`, 3000);
  return yeni.filter(k => k.slug && k.konu && !mevcut.some(m => m.slug === k.slug));
}

(async () => {
  if (!API_KEY) { console.error('ANTHROPIC_API_KEY tanımlı değil.'); process.exit(1); }
  fs.mkdirSync(OTO, { recursive: true });
  let havuz = JSON.parse(fs.readFileSync(HAVUZ, 'utf8'));
  const planliDir = path.join(ROOT, 'data/yazilar-planli');
  const elle = require('../data/yazilar.js').map(y => y.slug).concat(fs.existsSync(planliDir) ? fs.readdirSync(planliDir).filter(f => f.endsWith('.js')).flatMap(f => require(path.join(planliDir, f)).map(y => y.slug)) : []);
  const yazilmis = new Set([...elle, ...fs.readdirSync(OTO).filter(f => f.endsWith('.json')).map(f => f.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.json$/, ''))]);

  let bekleyen = havuz.filter(k => !yazilmis.has(k.slug));
  if (bekleyen.length < ADET) {
    console.log('Konu havuzu azaldı, yeni konular üretiliyor…');
    const ek = await yeniKonular(havuz);
    havuz = havuz.concat(ek);
    fs.writeFileSync(HAVUZ, JSON.stringify(havuz, null, 2) + '\n');
    bekleyen = havuz.filter(k => !yazilmis.has(k.slug));
  }

  const bugun = new Date().toISOString().slice(0, 10);
  for (const konu of bekleyen.slice(0, ADET)) {
    console.log('Yazılıyor:', konu.konu);
    const y = await claude(YAZI_TALIMATI(konu));
    const govde = temizle(y.govde);
    if (!y.baslik || !y.ozet || (govde.match(/<h2>/g) || []).length < 2 || govde.length < 1500) {
      console.warn('  ✗ Yazı kalite kontrolünden geçmedi, atlandı.');
      continue;
    }
    const kayit = {
      slug: konu.slug, baslik: String(y.baslik).trim(), ozet: String(y.ozet).trim(), kategori: konu.kategori,
      govde, sss: Array.isArray(y.sss) ? y.sss.filter(s => Array.isArray(s) && s.length === 2).slice(0, 5) : [],
      tarih: bugun, otomatik: true
    };
    fs.writeFileSync(path.join(OTO, `${bugun}-${konu.slug}.json`), JSON.stringify(kayit, null, 2) + '\n');
    console.log('  ✓', kayit.baslik);
  }
})().catch(e => { console.error(e); process.exit(1); });
