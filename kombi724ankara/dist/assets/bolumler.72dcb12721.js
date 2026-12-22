// Ana sayfa bölümleri: ana ekran sahnesi, sorun seçici, ilçe seçici ve seçimleri sayfadaki servis formuna yazma.
(function () {
  'use strict';
  var d = document;
  var $ = function (s, k) { return (k || d).querySelector(s); };
  var $$ = function (s, k) { return Array.prototype.slice.call((k || d).querySelectorAll(s)); };
  var az = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------- ana ekran: 3D sahnenin eğimi, saat, amblem
  var kapak = $('[data-kapak]');
  if (kapak) (function () {
    var sahne = $('[data-kapak-sahne]', kapak), saat = $('[data-saat]', kapak), kutu = $('[data-amblem]', kapak);
    // İmleç (bilgisayar) ya da sahne üzerinde gezen parmak (telefon) katmanları ve canlı modeli birlikte döndürür
    function egim(x, y) {
      kapak.style.setProperty('--ry', (x * 6).toFixed(2) + 'deg');
      kapak.style.setProperty('--rx', (-y * 3.4).toFixed(2) + 'deg');
      kapak.dispatchEvent(new CustomEvent('sahne:egim', { detail: { x: x, y: y } }));
    }
    if (!az) {
      var fare = matchMedia('(hover: hover) and (pointer: fine)').matches, kap = fare ? kapak : sahne, kare = 0, son = null, bas = null;
      kap.addEventListener('pointerdown', function (e) { bas = e; }, { passive: true });
      kap.addEventListener('pointermove', function (e) {
        son = e;
        if (!kare) kare = requestAnimationFrame(function () {
          kare = 0;
          if (!son) return;
          var r = kap.getBoundingClientRect(), s = function (v) { return Math.max(-1, Math.min(1, v)); };
          if (son.pointerType === 'mouse') egim((son.clientX - r.left) / r.width * 2 - 1, (son.clientY - r.top) / Math.min(r.height, innerHeight) * 2 - 1);
          else if (bas) egim(s((son.clientX - bas.clientX) / (r.width * 0.4)), 0);
        });
      }, { passive: true });
      ['pointerleave', 'pointerup', 'pointercancel'].forEach(function (o) { kap.addEventListener(o, function (e) { if (o !== 'pointerup' || e.pointerType !== 'mouse') { son = bas = null; egim(0, 0); } }); });
    }
    new IntersectionObserver(function (g) { kapak.classList.toggle('gx--uyku', !g[g.length - 1].isIntersecting); }).observe(sahne);
    // Türkiye yıl boyu UTC+3 (yaz saati yok). Intl kullanılmaz: saat dilimi verisinin yüklenmesi açılışı yavaşlatıyordu.
    function yaz() { var t = new Date(Date.now() + 108e5); saat.textContent = ('0' + t.getUTCHours()).slice(-2) + ':' + ('0' + t.getUTCMinutes()).slice(-2); }
    yaz(); setInterval(yaz, 20000);
    // Amblem, başlık satırlarının yanındaki boş alana yerleşir (yazının üstüne binmez)
    var amb = $('.amb3d', kutu), satir = $$('.gx__satir > span', kutu);
    function kutusu(el) { var x = 0, y = 0, e = el; while (e && e !== kutu) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { ust: y, sag: x + el.offsetWidth, alt: y + el.offsetHeight, h: el.offsetHeight }; }
    function yerlestir() {
      var W = kutu.clientWidth, a = kutusu(satir[0]), b = kutusu(satir[1]), lh = a.h, bosluk = Math.max(16, lh * 0.5);
      var sol = Math.max(a.sag, b.sag) + bosluk, S = Math.min(170, lh * 2.3, W - sol - 8), ust = a.ust + (b.alt - a.ust - S) / 2;
      if (S < lh * 1.4) { sol = a.sag + bosluk; S = Math.min(lh * 1.3, W - sol - 8); ust = a.ust + (lh - S) / 2; }
      amb.classList.toggle('is-hazir', S >= 30);
      amb.style.left = sol.toFixed(1) + 'px'; amb.style.top = ust.toFixed(1) + 'px'; amb.style.setProperty('--as', S.toFixed(1) + 'px');
    }
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(yerlestir); else yerlestir();
    var z = 0; addEventListener('resize', function () { clearTimeout(z); z = setTimeout(yerlestir, 120); }, { passive: true });
  })();

  // ---------------------------------------------------------------- "Kombiniz hangi sorunu yaşıyor?"
  $$('[data-belirti]').forEach(function (kok) {
    var genis = matchMedia('(min-width: 960px)'), dugme = $$('[data-belirti-sec]', kok);
    function ac(b, acik) {
      b.setAttribute('aria-expanded', acik);
      d.getElementById(b.getAttribute('aria-controls')).hidden = !acik;
    }
    // Dar ekranda bölüm kapalı döşemelerle başlar; panel, dokunulan döşemenin altında açılır
    if (!genis.matches) dugme.forEach(function (b) { ac(b, false); });
    kok.classList.add('is-secildi');
    dugme.forEach(function (b) {
      b.addEventListener('click', function () {
        var acik = b.getAttribute('aria-expanded') === 'true';
        if (genis.matches && acik) return; // geniş ekranda her zaman bir panel görünür
        var ust = b.getBoundingClientRect().top;
        dugme.forEach(function (x) { ac(x, x === b && !acik); });
        // Üstteki panel kapanınca dokunulan satır yerinden oynamasın
        if (!genis.matches) scrollBy({ top: b.getBoundingClientRect().top - ust, behavior: 'instant' });
      });
    });
    genis.addEventListener('change', function () {
      if (genis.matches && !dugme.some(function (b) { return b.getAttribute('aria-expanded') === 'true'; })) ac(dugme[0], true);
    });
  });

  // ---------------------------------------------------------------- bölgeler: harita ile ilçe maketleri birbirini gösterir
  $$('[data-ilce-sec]').forEach(function (kok) {
    var raf = $('.ilceler', kok), kart = $$('.ilceler > [data-ilce]', kok), secili = '', kare = 0;
    function yatay() { return raf.scrollWidth > raf.clientWidth + 8; }
    function sec(ad) {
      if (ad === secili) return;
      secili = ad;
      kart.forEach(function (k) { k.classList.toggle('is-secili', k.getAttribute('data-ilce') === ad); });
      $$('.areamap__ilce', kok).forEach(function (y) { y.classList.toggle('areamap__ilce--aktif', y.getAttribute('data-ilce') === ad); });
      $$('.areamap__pin[data-ilce]', kok).forEach(function (y) { y.classList.toggle('areamap__pin--active', y.getAttribute('data-ilce') === ad); });
      $$('.areamap__lejant [data-ilce]', kok).forEach(function (y) { y.classList.toggle('areamap__lejant--aktif', y.getAttribute('data-ilce') === ad); });
    }
    function ortadaki() {
      kare = 0;
      if (!yatay()) return;
      var r = raf.getBoundingClientRect(), o = r.left + r.width / 2, en = 1e9, ad = '';
      kart.forEach(function (k) { var b = k.getBoundingClientRect(), f = Math.abs(b.left + b.width / 2 - o); if (f < en) { en = f; ad = k.getAttribute('data-ilce'); } });
      sec(ad);
    }
    raf.addEventListener('scroll', function () { if (!kare) kare = requestAnimationFrame(ortadaki); }, { passive: true });
    kart.forEach(function (k) { ['pointerenter', 'focusin'].forEach(function (o) { k.addEventListener(o, function () { if (!yatay()) sec(k.getAttribute('data-ilce')); }); }); });
    // Telefonda haritadaki işaret, o ilçenin maketini rafta ortaya getirir; geniş ekranda ilçe sayfasını açar
    $$('.areamap__pin[data-ilce] a, .areamap__lejant [data-ilce] a', kok).forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (!yatay() || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault();
        var ad = a.closest('[data-ilce]').getAttribute('data-ilce'), k = kart.filter(function (x) { return x.getAttribute('data-ilce') === ad; })[0];
        raf.scrollTo({ left: k.offsetLeft - (raf.clientWidth - k.offsetWidth) / 2, behavior: az ? 'auto' : 'smooth' });
      });
    });
    sec('kecioren');
  });

  // ---------------------------------------------------------------- görünce çalışanlar: sayaç tamburları ve manometre ibresi
  if (!az) $$('[data-gorunce]').forEach(function (el) {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('is-bekler');
    new IntersectionObserver(function (g, o) { if (g[g.length - 1].isIntersecting) { o.disconnect(); requestAnimationFrame(function () { el.classList.remove('is-bekler'); }); } }, { rootMargin: '0px 0px -18% 0px' }).observe(el);
  });

  // ---------------------------------------------------------------- hizmet kartları rafı (telefon): ortadaki kart düz, yandakiler 3D açıyla durur
  if (!az) $$('.features--home, [data-raf]').forEach(function (raf) {
    var dar = matchMedia(raf.hasAttribute('data-raf') ? '(max-width: 999px)' : '(max-width: 699px)'), kartlar = Array.prototype.slice.call(raf.children), kare = 0;
    function guncelle() {
      kare = 0;
      if (!dar.matches) return;
      var r = raf.getBoundingClientRect(), orta = r.left + r.width / 2;
      kartlar.map(function (k) { var kr = k.getBoundingClientRect(); return Math.max(-1.6, Math.min(1.6, (kr.left + kr.width / 2 - orta) / (kr.width || 1))); })
        .forEach(function (x, i) { x = Math.sign(x) * Math.max(0, Math.abs(x) - 0.12); kartlar[i].style.setProperty('--d', x.toFixed(3)); kartlar[i].style.setProperty('--ad', Math.abs(x).toFixed(3)); });
    }
    function iste() { if (!kare) kare = requestAnimationFrame(guncelle); }
    raf.classList.add('features--akis');
    raf.addEventListener('scroll', iste, { passive: true });
    window.addEventListener('resize', iste, { passive: true });
    new IntersectionObserver(function (g, o) { if (g[0].isIntersecting) { o.disconnect(); iste(); } }, { rootMargin: '300px' }).observe(raf);
  });

  // ---------------------------------------------------------------- seçimi sayfadaki forma yaz
  var form = d.getElementById('servis-formu');
  if (!form) return;
  function yaz(alan, deger) {
    var el = form.elements[alan];
    if (!el || !deger) return;
    el.value = deger;
    ['input', 'change'].forEach(function (t) { el.dispatchEvent(new Event(t, { bubbles: true })); });
  }
  function git() {
    (d.getElementById('servis-formu-kart') || form).scrollIntoView({ behavior: az ? 'auto' : 'smooth', block: 'start' });
    setTimeout(form._basla, az ? 0 : 700);
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-talep-sec], [data-talep-ilce]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    yaz('ariza', a.getAttribute('data-talep-sec')); yaz('ilce', a.getAttribute('data-talep-ilce'));
    git();
  });
  // Yazılan kod, 3D ekrandaki yedi parçalı rakamlarla yanar (son dört hane)
  var PARCA = { 0: 63, 1: 6, 2: 91, 3: 79, 4: 102, 5: 109, 6: 125, 7: 7, 8: 127, 9: 111, A: 119, B: 124, C: 57, D: 94, E: 121, F: 113, G: 61, H: 118, I: 48, J: 30, K: 117, L: 56, M: 55, N: 84, O: 92, P: 115, Q: 103, R: 80, S: 109, T: 120, U: 62, V: 62, W: 62, X: 118, Y: 110, Z: 91, '-': 64, _: 8, '/': 82 };
  var SADE = { 'İ': 'I', 'Ç': 'C', 'Ş': 'S', 'Ğ': 'G', 'Ü': 'U', 'Ö': 'O' };
  $$('[data-kod-yaz]').forEach(function (alan) {
    var ekran = $('[data-kod-ekran]', alan.closest('.kodcta')), hane = ekran ? $$('g', ekran) : [];
    if (!hane.length) return;
    var ilk = hane.map(function (g) { return $$('path, circle', g).map(function (p) { return p.classList.contains('is-yanik'); }); });
    alan.addEventListener('input', function () {
      var liste = [];
      alan.value.toLocaleUpperCase('tr').split('').forEach(function (c) {
        var nokta = c === '.' || c === ',', son = liste[liste.length - 1];
        if (nokta && son && !son[1]) son[1] = 1;
        else liste.push([PARCA[SADE[c] || c] || 0, nokta ? 1 : 0]);
      });
      liste = liste.slice(-hane.length);
      while (liste.length && liste.length < hane.length) liste.unshift([0, 0]);
      hane.forEach(function (g, i) {
        $$('path, circle', g).forEach(function (p, j) {
          p.classList.toggle('is-yanik', liste.length ? Boolean(j < 7 ? liste[i][0] & (1 << j) : liste[i][1]) : ilk[i][j]);
        });
      });
    });
  });
  $$('.kodcta__form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      yaz('kod', f.elements.kod.value.trim()); yaz('marka', f.elements.marka.value);
      yaz('ariza', 'Kombi ekranında hata / arıza kodu var');
      git();
    });
  });
})();
