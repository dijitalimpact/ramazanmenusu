// src/iller/ klasöründeki il fotoğraflarını web için küçültür (1600px, WebP) ve .cache/iller/ altına yazar.
const fs = require('fs'), path = require('path'), sharp = require('sharp');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'src/iller'), OUT = path.join(ROOT, '.cache/iller');
const iller = require('../data/imsakiye-2027.json').iller.map(i => i.slug);
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  if (!fs.existsSync(SRC)) return;
  let n = 0;
  for (const f of fs.readdirSync(SRC)) {
    const m = f.toLowerCase().match(/^([a-z0-9-]+)\.(jpe?g|png|webp)$/);
    if (!m) continue;
    if (!iller.includes(m[1])) { console.warn(`  ! ${f}: il adı tanınmadı (ör. istanbul.jpg, sanliurfa.jpg)`); continue; }
    const hedef = path.join(OUT, m[1] + '.webp');
    if (fs.existsSync(hedef) && fs.statSync(hedef).mtimeMs > fs.statSync(path.join(SRC, f)).mtimeMs) { n++; continue; }
    await sharp(path.join(SRC, f)).rotate().resize({ width: 1600, height: 900, fit: 'cover', withoutEnlargement: true }).webp({ quality: 70 }).toFile(hedef);
    n++;
  }
  console.log(`✓ ${n} il fotoğrafı hazır`);
  // Tarif fotoğrafları: src/tarifler/{gün}.jpg -> .cache/tarifler/{gün}.webp
  const TS = path.join(ROOT, 'src/tarifler'), TO = path.join(ROOT, '.cache/tarifler');
  fs.mkdirSync(TO, { recursive: true });
  let t = 0;
  if (fs.existsSync(TS)) for (const f of fs.readdirSync(TS)) {
    const m = f.toLowerCase().match(/^(\d{1,2})\.(jpe?g|png|webp)$/);
    if (!m || +m[1] < 1 || +m[1] > 29) continue;
    const hedef = path.join(TO, +m[1] + '.webp');
    if (!(fs.existsSync(hedef) && fs.statSync(hedef).mtimeMs > fs.statSync(path.join(TS, f)).mtimeMs))
      await sharp(path.join(TS, f)).rotate().resize({ width: 1200, height: 900, fit: 'cover', withoutEnlargement: true }).webp({ quality: 75 }).toFile(hedef);
    t++;
  }
  console.log(`✓ ${t} tarif fotoğrafı hazır`);
})().catch(e => { console.error(e); process.exit(1); });
