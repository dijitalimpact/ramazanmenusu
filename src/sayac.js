// İftara ne kadar kaldı: konuma göre en yakın il + canlı geri sayım.
// Vakitler Diyanet temkinleriyle tarayıcıda hesaplanır (Ramazan dışında da çalışır).
(function () {
  var S = window.SAYAC, A = window.adhan;
  if (!S || !A) return;
  var ADJ = { fajr: 0.25, sunrise: -6.75, dhuhr: 5, asr: 3, maghrib: 6.25, isha: -0.75 };
  var $ = function (id) { return document.getElementById(id); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var hm = function (d) { return d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }); };
  var DE = function (ad) { // Türkçe bulunma eki
    var l = ad.toLocaleLowerCase('tr-TR'), v = (l.match(/[aıoueiöü]/g) || ['e']).pop(), s = l.slice(-1);
    return ad + "'" + ('fstkçşhp'.indexOf(s) > -1 ? 't' : 'd') + ('aıou'.indexOf(v) > -1 ? 'a' : 'e');
  };
  // Türkiye takvim günü (UTC+3) için Y-A-G
  function trGun(t) { var d = new Date(t + 3 * 3600e3); return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()]; }
  function vakit(il, t) {
    var g = trGun(t), p = A.CalculationMethod.Turkey();
    p.methodAdjustments = ADJ; p.rounding = A.Rounding ? A.Rounding.Nearest : 'nearest';
    return new A.PrayerTimes(new A.Coordinates(il.la, il.lo), new Date(g[0], g[1], g[2]), p);
  }
  function enYakin(lat, lng) {
    var best = null, bd = 1e9;
    S.iller.forEach(function (i) {
      var dx = (i.lo - lng) * Math.cos(lat * Math.PI / 180), dy = i.la - lat, d = dx * dx + dy * dy;
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  }
  function bul(s) { for (var i = 0; i < S.iller.length; i++) if (S.iller[i].s === s) return S.iller[i]; return null; }
  function sure(ms) {
    var s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
    return pad(h) + ':' + pad(m) + ':' + pad(s % 60);
  }

  var sec = $('bs-il'), aktif;
  S.iller.forEach(function (i) { var o = document.createElement('option'); o.value = i.s; o.textContent = i.a; sec.appendChild(o); });

  function ilSec(il, kaynak) {
    aktif = il; sec.value = il.s;
    var hero = document.querySelector('.hero');
    if (hero && !S.sabit) {
      if ((S.fotolar || []).indexOf(il.s) > -1) { hero.classList.add('hero-foto'); hero.style.setProperty('--foto', "url('" + S.prefix + 'assets/iller/' + il.s + ".webp')"); }
      else { hero.classList.remove('hero-foto'); hero.style.removeProperty('--foto'); }
    }
    $('bs-etiket').textContent = DE(il.a) + ' iftara kalan süre';
    $('bs-not').textContent = kaynak === 'konum' ? 'Konumunuza en yakın il: ' + il.a + '. Vakitler il merkezine göredir.' : '';
    ciz();
  }
  sec.addEventListener('change', function () {
    store.set('rm-il', sec.value);
    if (S.sabit) { location.href = S.prefix + 'iftara-ne-kadar-kaldi/' + sec.value + '/' + S.idx; return; }
    ilSec(bul(sec.value));
    if (window.gtag) gtag('event', 'il_secimi', { il: sec.value, yontem: 'liste' });
  });

  function konumIste(sessiz) {
    if (!navigator.geolocation) { if (!sessiz) $('bs-not').textContent = 'Tarayıcınız konum özelliğini desteklemiyor; lütfen ilinizi listeden seçin.'; return; }
    if (!sessiz) $('bs-not').textContent = 'Konumunuz alınıyor…';
    navigator.geolocation.getCurrentPosition(function (p) {
      var il = enYakin(p.coords.latitude, p.coords.longitude);
      store.set('rm-il', il.s);
      if (S.sabit && il.s !== S.sabit) { location.href = S.prefix + 'iftara-ne-kadar-kaldi/' + il.s + '/' + S.idx; return; }
      ilSec(il, 'konum');
      if (window.gtag) gtag('event', 'il_secimi', { il: il.s, yontem: 'konum' });
    }, function () {
      if (!sessiz) $('bs-not').textContent = 'Konum izni verilmedi. İlinizi listeden seçebilirsiniz.';
    }, { timeout: 10000, maximumAge: 3600e3 });
  }
  $('bs-konum').addEventListener('click', function () { konumIste(false); });

  function ciz() {
    if (!aktif) return;
    var now = Date.now();
    var bugun = vakit(aktif, now), yarin = vakit(aktif, now + 864e5);
    var iftar = bugun.maghrib.getTime() > now ? bugun.maghrib : yarin.maghrib;
    var imsak = bugun.fajr.getTime() > now ? bugun.fajr : yarin.fajr;
    var gosterGun = bugun.maghrib.getTime() > now ? bugun : yarin;
    var kalan = iftar.getTime() - now;
    $('bs-zaman').textContent = sure(kalan);
    var dk = Math.ceil(kalan / 6e4);
    $('bs-dk').textContent = dk <= 1 ? 'İftar vakti geldi sayılır, hayırlı iftarlar!' : (bugun.maghrib.getTime() > now ? 'Bugün' : 'Yarın') + ' akşam ezanına ' + dk.toLocaleString('tr-TR') + ' dakika var';
    $('bs-imsak').textContent = hm(gosterGun.fajr);
    $('bs-iftar').textContent = hm(iftar);
    $('bs-sahur').textContent = sure(imsak.getTime() - now).slice(0, 5);
    // ilerleme: imsaktan iftara kadar geçen oruç süresi
    var bas = gosterGun.fajr.getTime(), bit = iftar.getTime();
    var oran = now < bas ? 0 : Math.min(1, (now - bas) / (bit - bas));
    $('bs-bar').style.width = (oran * 100).toFixed(1) + '%';
    // Ramazan bilgisi
    var r0 = new Date(S.baslangic + 'T00:00:00+03:00').getTime(), gi = Math.floor((now - r0) / 864e5);
    var bilgi = gi < 0 ? 'Ramazan 8 Şubat 2027\'de başlıyor (' + Math.ceil(-gi) + ' gün kaldı). Şu an akşam ezanına kalan süreyi görüyorsunuz.'
      : gi < S.gun ? 'Ramazan\'ın ' + (gi + 1) + '. günü. Hayırlı oruçlar!' : 'Ramazan sona erdi; akşam ezanına kalan süreyi görüyorsunuz.';
    if ($('bs-durum').textContent !== bilgi) $('bs-durum').textContent = bilgi;
    document.title = sure(kalan) + ' · ' + aktif.a + ' iftara ne kadar kaldı';
  }

  var kayitli = store.get('rm-il');
  if (S.sabit) ilSec(bul(S.sabit));
  else if (kayitli && bul(kayitli)) ilSec(bul(kayitli));
  else {
    ilSec(bul('istanbul'));
    // Konum izni daha önce verilmişse sormadan kullan; verilmemişse bir kez iste
    try {
      if (navigator.permissions) navigator.permissions.query({ name: 'geolocation' }).then(function (r) { if (r.state !== 'denied') konumIste(true); }).catch(function () {});
      else konumIste(true);
    } catch (e) {}
  }
  setInterval(ciz, 1000);
})();
