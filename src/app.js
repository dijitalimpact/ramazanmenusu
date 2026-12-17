(function () {
  // Mobil menü
  var btn = document.querySelector('.menu-btn'), nav = document.querySelector('.nav');
  if (btn && nav) btn.addEventListener('click', function () { nav.classList.toggle('open'); });

  // İl arama
  document.querySelectorAll('.il-ara').forEach(function (inp) {
    var list = document.getElementById(inp.getAttribute('data-hedef'));
    var norm = function (s) { return s.toLocaleLowerCase('tr-TR'); };
    inp.addEventListener('input', function () {
      var q = norm(inp.value.trim());
      list.querySelectorAll('a').forEach(function (a) {
        a.style.display = !q || norm(a.textContent).indexOf(q) > -1 ? '' : 'none';
      });
    });
  });

  // Çerez onayı (Google Analytics, KVKK)
  var cerez = document.getElementById('cerez');
  var cerezGet = function () { try { return localStorage.getItem('rm-cerez'); } catch (e) { return null; } };
  var cerezSet = function (v) { try { if (v) localStorage.setItem('rm-cerez', v); else localStorage.removeItem('rm-cerez'); } catch (e) {} };
  if (cerez && !cerezGet()) cerez.hidden = false;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-cerez]');
    if (!b) return;
    var v = b.getAttribute('data-cerez');
    if (v === 'sifirla') { cerezSet(null); if (cerez) cerez.hidden = false; if (window.gtag) gtag('consent', 'update', { analytics_storage: 'denied' }); return; }
    cerezSet(v);
    if (window.gtag) gtag('consent', 'update', { analytics_storage: v === 'evet' ? 'granted' : 'denied' });
    if (cerez) cerez.hidden = true;
  });

  // Tarih sayfalarındaki geri sayımlar
  var gsler = document.querySelectorAll('[data-hedef]:not(.il-ara)');
  function gsCiz() {
    var now = Date.now();
    gsler.forEach(function (el) {
      var ms = new Date(el.getAttribute('data-hedef')).getTime() - now;
      if (ms <= 0) { el.textContent = 'Geldi'; var n = el.parentNode.querySelector('[data-gs-not]'); if (n) n.textContent = 'Bu tarih geride kaldı.'; return; }
      var s = Math.floor(ms / 1000), g = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
      el.textContent = (g ? g + ' gün ' : '') + (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (s % 60 < 10 ? '0' : '') + s % 60;
    });
  }
  if (gsler.length) { gsCiz(); setInterval(gsCiz, 1000); }

  // Takvimde geçmiş ve sıradaki günleri işaretle
  document.querySelectorAll('[data-takvim]').forEach(function (ul) {
    var bugun = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10), isaretli = false;
    ul.querySelectorAll('li').forEach(function (li) {
      var t = li.getAttribute('data-t');
      if (t < bugun) li.classList.add('gecti');
      else if (!isaretli) { li.classList.add('sonraki'); isaretli = true; }
    });
  });

  var D = window.RM;
  if (!D) return;
  var GUN = 864e5;
  var base = new Date(D.baslangic + 'T00:00:00+03:00').getTime();
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var at = function (i, hm) { var p = hm.split(':'); return new Date(base + i * GUN + (+p[0] * 60 + +p[1]) * 6e4); };
  var bugunIndex = function (now) { return Math.floor((now.getTime() - base) / GUN); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  function durum(v, now) {
    var ilk = at(0, v[0][0]);
    if (now < ilk) {
      var uzun = ilk - now > 2 * GUN;
      return { tip: 'once', hedef: ilk, i: 0, baslik: uzun ? "Ramazan'ın başlamasına kalan süre" : 'İlk sahurun bitmesine (imsak) kalan süre' };
    }
    for (var i = 0; i < v.length; i++) {
      var im = at(i, v[i][0]), ak = at(i, v[i][1]);
      if (now < im) return { tip: 'sahur', hedef: im, i: i, baslik: 'Sahurun bitmesine (imsak) kalan süre' };
      if (now < ak) return { tip: 'iftar', hedef: ak, i: i, baslik: 'İftara kalan süre' };
    }
    return { tip: 'bitti' };
  }

  function sure(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    var g = Math.floor(s / 86400); s -= g * 86400;
    var h = Math.floor(s / 3600); s -= h * 3600;
    var m = Math.floor(s / 60); s -= m * 60;
    if (g >= 2) return g + ' gün ' + h + ' sa';
    h += g * 24;
    return pad(h) + ':' + pad(m) + ':' + pad(s);
  }

  var el = function (id) { return document.getElementById(id); };
  var sayac = el('sayac');
  if (!sayac) return;
  var sec = el('il-sec');
  var aktif;

  function ilBul(slug) { for (var i = 0; i < D.iller.length; i++) if (D.iller[i].s === slug) return D.iller[i]; return null; }
  function ilLink(il) { return D.prefix + 'iftar-vakti/' + il.s + '/' + D.idx; }

  function ciz() {
    var now = new Date();
    var d = durum(aktif.v, now);
    // Gösterilen gün: sayacın hedeflediği gün (iftardan sonra ertesi günün sahuru)
    var gIdx = d.tip === 'bitti' ? aktif.v.length - 1 : d.i;
    if (d.tip === 'bitti') {
      el('sayac-baslik').textContent = 'Ramazan sona erdi';
      el('sayac-zaman').textContent = 'Bayramınız mübarek olsun';
      el('sayac-zaman').style.fontSize = '1.8rem';
    } else {
      el('sayac-baslik').textContent = d.baslik;
      el('sayac-zaman').textContent = sure(d.hedef - now);
    }
    var gunEt = el('sayac-gun');
    if (gunEt) gunEt.textContent = (gIdx + 1) + '. gün';
    el('sayac-imsak').textContent = aktif.v[gIdx][0];
    el('sayac-iftar').textContent = aktif.v[gIdx][1];
    var gunAd = el('sayac-tarih');
    if (gunAd) gunAd.textContent = D.tarihler[gIdx];
  }

  function sec_il(slug) {
    aktif = ilBul(slug) || ilBul('istanbul');
    if (sec) sec.value = aktif.s;
    var l = el('sayac-link'); if (l) { l.href = ilLink(aktif); l.textContent = aktif.a + ' imsakiyesinin tamamı →'; }
    ciz();
  }

  if (sec) {
    D.iller.forEach(function (il) { var o = document.createElement('option'); o.value = il.s; o.textContent = il.a; sec.appendChild(o); });
    sec.addEventListener('change', function () { store.set('rm-il', sec.value); sec_il(sec.value); });
  }
  sec_il(D.sabit || store.get('rm-il') || 'istanbul');
  setInterval(ciz, 1000);

  // İmsakiye tablosunda bugünü vurgula
  var bi = bugunIndex(new Date());
  var tr = document.querySelector('tr[data-i="' + bi + '"]');
  if (tr) tr.classList.add('today');

  // Ramazan'da ana sayfadaki menüyü bugünün menüsüyle değiştir
  if (D.menuler && bi >= 0 && bi < D.menuler.length && document.getElementById('gunun-menusu')) {
    var m = D.menuler[bi], kok = document.getElementById('gunun-menusu');
    el('gm-baslik').textContent = "Bugünün menüsü · Ramazan'ın " + m.g + '. günü: ' + m.b;
    el('gm-link').href = D.prefix + 'menu/' + m.g + '-gun/' + D.idx;
    var v = kok.querySelectorAll('.menu-list .v'); [m.i.corba, m.i.ana, m.i.yan, m.i.tatli].forEach(function (t, j) { if (v[j]) v[j].textContent = t; });
    var sl = kok.querySelector('.sahur-list'); if (sl) { sl.innerHTML = ''; m.s.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; sl.appendChild(li); }); }
    el('gm-oneri-b').textContent = 'Günün önerisi: ' + m.o.baslik; el('gm-oneri-m').textContent = m.o.metin;
  }

  // Bugünün menüsü bağlantısı
  var bm = el('bugun-menu');
  if (bm && bi >= 0 && bi < D.tarihler.length) {
    bm.href = D.prefix + 'menu/' + (bi + 1) + '-gun/' + D.idx;
    bm.textContent = 'Bugünün menüsü: Ramazan ' + (bi + 1) + '. gün →';
  }
})();
