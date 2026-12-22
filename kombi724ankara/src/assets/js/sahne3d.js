// 3D sahneler. Cihaz uygunsa canlı modeli bölüm yaklaşınca yükler; değilse poster kalır.
// Anatomi ve ısıtma sistemi denetimleri iki durumda da çalışır (posterde hazır görseller değişir).
(function () {
  'use strict';
  var d = document;
  var $ = function (s, k) { return (k || d).querySelector(s); };
  var $$ = function (s, k) { return Array.prototype.slice.call((k || d).querySelectorAll(s)); };
  var sahneler = $$('[data-uc]');
  if (!sahneler.length || !('IntersectionObserver' in window)) return;
  var az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobil = matchMedia('(max-width: 899px), (pointer: coarse)').matches;

  // ---------------------------------------------------------------- cihaz denetimi: 'tam' | 'sinirli' | 'yok'
  var zorla = null;
  try { zorla = sessionStorage.getItem('3d'); } catch (e) {}
  function destek() {
    if (zorla === 'kapali') return 'yok';
    if (!('ResizeObserver' in window) || typeof DecompressionStream === 'undefined') return 'yok';
    var gl = null, hizli = true, c = d.createElement('canvas');
    try { gl = c.getContext('webgl2', { failIfMajorPerformanceCaveat: true }); } catch (e) {}
    if (!gl) { hizli = false; try { gl = d.createElement('canvas').getContext('webgl2'); } catch (e) {} }
    if (!gl) return 'yok';
    var birak = gl.getExtension('WEBGL_lose_context');
    if (birak) birak.loseContext();
    if (zorla === 'zorla') return 'tam';
    var ag = navigator.connection || {};
    if (!hizli || az || ag.saveData || /2g/.test(ag.effectiveType || '') || (navigator.deviceMemory || 8) < 4) return 'sinirli'; // çekirdek sayısına bakılmaz: iPhone gizlilik için hep 2 bildirir. Gerçek hızı motor.hizOlc ölçer
    return 'tam';
  }

  var modul = null;
  var mutlak = function (el, a) { return new URL(el.getAttribute(a), location.href).href; };
  function kur(el, istendi) {
    if (el._kurulum) return el._kurulum;
    var ayar = { zorla: istendi || zorla === 'zorla', model: mutlak(el, 'data-model'), doku: mutlak(el, 'data-doku'), golge: mutlak(el, 'data-golge'), sistem: mutlak(el, 'data-sistem') };
    if (!modul) modul = import(mutlak(el, 'data-motor'));
    el._kurulum = modul.then(function (m) { return m[el.getAttribute('data-uc')](el, ayar); }).then(function (api) {
      el._api = api;
      el.dispatchEvent(new CustomEvent('uc:hazir', { bubbles: true, detail: api }));
      return api;
    });
    el._kurulum.catch(function (h) { // poster kalır
      el._kurulum = null;
      if (h && h.yavas) dugmeyleAc(); else modul = null;
    });
    return el._kurulum;
  }

  // Yavaş ya da kısıtlı cihaz: model kendiliğinden açılmaz; anatomi ve sistem sahnelerinde düğmeyle açılabilir
  var dugmeyle = false;
  function dugmeyleAc() {
    if (dugmeyle) return;
    dugmeyle = true;
    sahneler.forEach(function (el) {
      var b = $('[data-uc-ac]', el);
      if (!b || el.getAttribute('data-uc') === 'kahraman') return;
      b.hidden = false;
      b.addEventListener('click', function () {
        b.setAttribute('aria-busy', 'true');
        kur(el, true).then(function () { b.hidden = true; el.focus({ preventScroll: true }); }, function () { b.hidden = true; });
      });
    });
  }

  // ---------------------------------------------------------------- posterle çalışma (3D yokken)
  function poster(el, ad) {
    var ilk = $('picture', el);
    var p = el._poster || (el._poster = { acik: ilk });
    if (!p[ad]) {
      var y = ilk.cloneNode(true);
      $$('source, img', y).forEach(function (x) {
        ['srcset', 'src'].forEach(function (a) {
          var v = x.getAttribute(a);
          if (!v) return;
          v = v.replace(/uc-acik/g, 'uc-' + ad);
          if (ad === 'kapali') v = v.replace(/kapali-480/g, 'kapali-420').replace(/kapali-800/g, 'kapali-900');
          x.setAttribute(a, v);
        });
        x.removeAttribute('loading');
      });
      p[ad] = y; ilk.after(y);
    }
    Object.keys(p).forEach(function (k) { p[k].hidden = k !== ad; });
  }

  // ---------------------------------------------------------------- anatomi denetimleri
  $$('[data-anatomi]').forEach(function (kok) {
    var el = $('[data-uc="anatomi"]', kok), api = null;
    var kapakB = $('[data-uc-kapak]', kok), ayirB = $('[data-uc-ayir]', kok), liste = $('[data-parca-liste]', kok);
    var secB = $$('[data-parca]', kok), paneller = $$('[data-parca-panel]', kok), noktalar = $$('[data-nokta]', kok);
    var durum = { kapak: true, ayrik: false };

    function yaz(k) {
      durum.kapak = k.kapak; durum.ayrik = k.ayrik;
      kapakB.setAttribute('aria-pressed', k.kapak); $('span', kapakB).textContent = k.kapak ? 'Kapağı kapat' : 'Kapağı aç';
      ayirB.setAttribute('aria-pressed', k.ayrik); $('span', ayirB).textContent = k.ayrik ? 'Parçaları topla' : 'Parçaları ayır';
      noktalar.forEach(function (n) { n.setAttribute('aria-pressed', n.getAttribute('data-nokta') === k.secili); });
    }
    function panel(ad, kaydir) {
      paneller.forEach(function (p) { p.hidden = p.getAttribute('data-parca-panel') !== ad; });
      secB.forEach(function (b) {
        var bu = b.getAttribute('data-parca') === ad;
        b.setAttribute('aria-pressed', bu);
        var kutu = b.closest('ul');
        if (bu && kaydir && kutu.scrollWidth > kutu.clientWidth) kutu.scrollTo({ left: b.offsetLeft - (kutu.clientWidth - b.offsetWidth) / 2, behavior: az ? 'auto' : 'smooth' });
      });
    }
    function posterDurum(k) {
      kok.dataset.kapak = k.kapak ? 'acik' : 'kapali'; kok.dataset.ayrik = k.ayrik ? '1' : '0';
      poster(el, !k.kapak ? 'kapali' : k.ayrik ? 'ayrik' : 'acik'); yaz(k);
    }
    function sec(ad) {
      panel(ad, true);
      if (api) { api.dur(); api.sec(ad); } else posterDurum({ kapak: true, ayrik: true, secili: ad });
    }

    secB.forEach(function (b, i) {
      var ad = b.getAttribute('data-parca');
      b.addEventListener('click', function () { sec(ad); });
      b.addEventListener('pointerenter', function (e) { if (api && e.pointerType === 'mouse') api.vurgula(ad); });
      b.addEventListener('pointerleave', function () { if (api) api.vurgula(null); });
      b.addEventListener('keydown', function (e) {
        var y = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!y) return;
        e.preventDefault(); secB[(i + y + secB.length) % secB.length].focus();
      });
    });
    noktalar.forEach(function (n) { n.addEventListener('click', function () { sec(n.getAttribute('data-nokta')); }); });
    kapakB.addEventListener('click', function () {
      if (api) { api.dur(); api.kapak(!durum.kapak); } else posterDurum({ kapak: !durum.kapak, ayrik: false, secili: null });
    });
    ayirB.addEventListener('click', function () {
      if (api) { api.dur(); api.ayir(!durum.ayrik); } else posterDurum({ kapak: true, ayrik: !durum.ayrik, secili: null });
    });
    $('[data-uc-sifirla]', kok).addEventListener('click', function () {
      if (api) { api.dur(); api.sifirla(); } else posterDurum({ kapak: true, ayrik: false, secili: null });
    });
    liste.addEventListener('click', function () {
      var ac = kok.classList.toggle('anatomi--metin');
      liste.setAttribute('aria-pressed', ac);
      liste.textContent = ac ? '3D görünüme dönün' : 'Tüm parçaları metin olarak göster';
      if (ac) $('[data-parca-kutu]', kok).scrollIntoView({ block: 'start', behavior: az ? 'auto' : 'smooth' });
    });

    kok.addEventListener('anatomi:durum', function (e) { yaz(e.detail); });
    // Tarayıcı 3D bağlamını geri aldıysa (bellek baskısı) denetimler hazır görsellerle sürer
    kok.addEventListener('uc:koptu', function () { api = null; posterDurum({ kapak: durum.kapak, ayrik: durum.ayrik, secili: null }); });
    kok.addEventListener('anatomi:tanit', function () { var ilk = secB[0].getAttribute('data-parca'); panel(ilk); api.sec(ilk); });
    kok.addEventListener('uc:hazir', function (e) {
      api = e.detail;
      if (el._poster) poster(el, 'acik');
      var b = el.getBoundingClientRect();
      if (b.top < innerHeight * 0.8 && b.bottom > 0) { api.acikBasla(); setTimeout(function () { if (api && !api.dokundu) api.ayir(true); }, 900); return; }
      yaz({ kapak: false, ayrik: false, secili: null }); // giriş dizisi kapalı kapakla başlar
      var g = new IntersectionObserver(function (k) {
        if (!k[k.length - 1].isIntersecting) return;
        g.disconnect(); api.oynat();
      }, { threshold: mobil ? 0.55 : 0.45 });
      g.observe(el);
    });
  });

  // ---------------------------------------------------------------- ısıtma sistemi denetimleri
  $$('[data-sistem]').forEach(function (kok) {
    var api = null, dugme = $$('[data-kip-sec]', kok), adim = $$('[data-kip-adim]', kok);
    if (!dugme.length) return;
    dugme.forEach(function (b) {
      b.addEventListener('click', function () {
        var kip = b.getAttribute('data-kip-sec');
        kok.dataset.kip = kip;
        dugme.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        adim.forEach(function (a) { a.hidden = a.getAttribute('data-kip-adim') !== kip; });
        if (api) api.kip(kip);
      });
    });
    kok.addEventListener('uc:hazir', function (e) { api = e.detail; if (kok.dataset.kip !== 'isitma') api.kip(kok.dataset.kip); });
    kok.addEventListener('uc:koptu', function () { api = null; });
  });

  // ---------------------------------------------------------------- yükleme zamanı
  var seviye = destek();
  if (seviye === 'yok') return;
  if (seviye === 'sinirli') { dugmeyleAc(); return; }
  var bosta = window.requestIdleCallback ? function (f) { requestIdleCallback(f, { timeout: 2500 }); } : function (f) { setTimeout(f, 600); };
  function ilkHareket(is) {
    var oldu = false, olay = ['scroll', 'pointerdown', 'touchstart', 'keydown'];
    var basla = function () { if (oldu) return; oldu = true; olay.forEach(function (o) { removeEventListener(o, basla); }); is(); };
    olay.forEach(function (o) { addEventListener(o, basla, { passive: true }); });
    return basla;
  }
  sahneler.forEach(function (el) {
    if (el.getAttribute('data-uc') === 'kahraman') {
      var basla = ilkHareket(function () { bosta(function () { kur(el); }); });
      // Telefonda ilk dokunuş beklenir; dokunulmazsa sayfa açıldıktan 2,5 saniye sonra kendiliğinden başlar
      var acil = function () { if (mobil) setTimeout(function () { bosta(basla); }, 2500); else bosta(basla); };
      if (d.readyState === 'complete') acil(); else addEventListener('load', acil);
      return;
    }
    var izle = function () {
      var g = new IntersectionObserver(function (k) {
        if (!k[k.length - 1].isIntersecting) return;
        g.disconnect(); bosta(function () { kur(el); });
      }, { rootMargin: '1200px 0px' });
      g.observe(el);
    };
    // Telefonda pano ilk ekranın hemen altında olabilir: açılışı yavaşlatmasın diye ilk dokunuş ya da kaydırma beklenir
    if (mobil) ilkHareket(izle); else izle();
  });
})();
