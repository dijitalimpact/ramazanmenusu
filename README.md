# ramazanmenusu.com

Ramazan 2027 (8 Şubat – 8 Mart) için statik site: 29 günlük iftar ve sahur menüsü, her güne bir tarif ve sağlık önerisi, 81 il imsakiye ve canlı iftar/sahur sayacı, sağlık rehberi yazıları. Siteye her gün otomatik yeni yazı ekleyen bir altyapı da var.

## Klasörler
- `data/menuler.js`: 29 günlük menü, tarif ve öneriler
- `data/yazilar.js`: Elle yazılmış rehber yazıları
- `data/otomatik/`: Otomatik üretilen yazılar (her biri bir JSON dosyası)
- `data/konu-havuzu.json`: Otomatik yazılacak konular. Havuz bitince yeni konuları da yapay zekâ üretir.
- `data/dini.js`: Dualar, "orucu bozar mı" soruları (Diyanet'e göre) ve Ramazan takvimi sayfaları
- `src/illus.js`: Siteye özel çizilmiş SVG illüstrasyonlar (fener, cami silueti, iftar/sahur sofrası, dua)
- `src/sayac.js`: "İftara ne kadar kaldı" sayacı (konumdan en yakın ili bulur, vakitleri tarayıcıda hesaplar)
- `data/imsakiye-2027.json`: 81 il vakitleri (`npm run vakit` ile yeniden hesaplanır)
- `scripts/build.js`: Siteyi `dist/` klasörüne üretir
- `scripts/icerik-uret.js`: Claude API ile yeni rehber yazısı üretir

## Yerelde çalıştırma
```
npm install
npm run build        # dist/ klasörü hazır, herhangi bir statik hostinge yüklenebilir
```

## Yayına alma ve otomasyon (GitHub Pages, ücretsiz)
1. GitHub'da yeni bir depo açın ve bu klasörü `main` dalına gönderin.
2. Deponun Settings → Pages bölümünde Source olarak **GitHub Actions** seçin.
3. Settings → Secrets → Actions altına `ANTHROPIC_API_KEY` adıyla Anthropic API anahtarınızı ekleyin (console.anthropic.com).
4. Alan adı yönetim panelinizde ramazanmenusu.com için GitHub Pages DNS kayıtlarını girin
   (A kayıtları: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; www için CNAME: `<kullanici-adi>.github.io`).
   Pages ayarlarında Custom domain'e `ramazanmenusu.com` yazın ve "Enforce HTTPS" kutusunu işaretleyin.
5. Bundan sonra `.github/workflows/yayinla.yml` her gün 06:17'de yeni bir yazı üretir, depoya kaydeder ve siteyi yeniden yayınlar.
   Actions sekmesindeki "Run workflow" düğmesiyle istediğiniz sayıda yazıyı hemen de ürettirebilirsiniz.

Netlify veya Cloudflare Pages da kullanılabilir: Build komutu `npm run build`, yayın klasörü `dist`.

## Önemli notlar
- Vakitler Diyanet temkinleriyle hesaplandı ve İstanbul ile Ankara resmî imsakiyesiyle karşılaştırıldı (imsak ve iftar dakikası dakikasına aynı).
  Yine de sitede resmî kaynak olarak Diyanet'e yönlendirme yer alıyor.
- Otomatik yazılar sağlık konularında temkinli yazacak şekilde yönlendirilir; buna rağmen haftada bir göz gezdirmeniz önerilir.
  Bir yazıyı kaldırmak için `data/otomatik/` içindeki dosyasını silmeniz yeterli.
- Gelecek yıl için: `scripts/vakit-hesapla.js` içindeki başlangıç tarihini ve gün sayısını güncelleyin, `npm run vakit` çalıştırın.
