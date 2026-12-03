/* Kombi servis ücreti hesaplayıcı — /servis-ucreti-hesapla/
   Veri: sayfadaki #ucret-verisi (content/fiyatlar.json'dan derlenir). Hiçbir veri sunucuya gönderilmez;
   sonuç WhatsApp mesajına ve servis kaydı formuna aktarılır. */
(function () {
  'use strict';
  var form = document.querySelector('[data-ucret]');
  var veriEl = document.getElementById('ucret-verisi');
  if (!form || !veriEl) return;
  var V;
  try { V = JSON.parse(veriEl.textContent); } catch (e) { return; }

  var $ = function (s, r) { return (r || form).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || form).querySelectorAll(s)); };
  var azHareket = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var adimlar = $$('[data-adim]');
  var SON = adimlar.length;
  var aktif = 1;

  var TL = function (n) { return Math.round(n).toLocaleString('tr-TR'); };
  var yuvarla = function (n, yukari) { var y = V.yuvarlama || 1; return (yukari ? Math.ceil(n / y) : Math.floor(n / y)) * y; };
  var deger = function (name) { var el = form.elements[name]; if (!el) return ''; if (el.length !== undefined && !el.tagName) { var c = $$('input[name="' + name + '"]:checked'); return c.length ? c[0].value : ''; } return (el.value || '').trim(); };
  var coklu = function (name) { return $$('input[name="' + name + '"]:checked').map(function (x) { return x.value; }); };
  var metin = function (name, v) { var el = $('input[name="' + name + '"][value="' + v + '"]'); return el ? el.nextElementSibling.textContent : v; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  // ---------------------------------------------------------------- adım 3 bölümleri
  var BOLUMLER = {
    bakim: ['bakim'], tamir: ['belirti'], tespit: ['belirti'], 'anakart-tamiri': ['belirti'], 'anakart-degisimi': ['belirti'], diger: ['belirti'],
    parca: ['parca'], petek: ['petek'], 'kis-hazirlik': ['bakim', 'petek'], revizyon: ['revizyon', 'belirti'], 'revizyon-bakim': ['revizyon', 'belirti'],
  };
  var BASLIK = { bakim: 'Bakım bilgileri', petek: 'Petek bilgileri', 'kis-hazirlik': 'Bakım ve petek bilgileri', parca: 'Değişecek parça', revizyon: 'Cihazın durumu', 'revizyon-bakim': 'Cihazın durumu' };
  function bolumleriAyarla() {
    var h = deger('hizmet');
    var acik = BOLUMLER[h] || ['belirti'];
    $$('[data-bolum]').forEach(function (b) { b.hidden = acik.indexOf(b.getAttribute('data-bolum')) < 0; });
    $('[data-durum-baslik]').textContent = BASLIK[h] || 'Kombinizde ne oluyor?';
  }

  // ---------------------------------------------------------------- marka → model ve kod önerileri
  function markaDegisti() {
    var m = deger('marka');
    var ml = $('#ucret-modeller'), kl = $('#ucret-kodlar');
    ml.innerHTML = ''; kl.innerHTML = '';
    (V.modeller[m] || []).forEach(function (x) { var o = document.createElement('option'); o.value = x; ml.appendChild(o); });
    var gor = {};
    (V.kodlar[m] || []).forEach(function (k) { if (gor[k[0]]) return; gor[k[0]] = 1; var o = document.createElement('option'); o.value = k[0]; o.label = k[1]; kl.appendChild(o); });
    kodDegisti();
  }
  var normKod = function (s) { return String(s || '').toUpperCase().replace(/[\s.\-_]/g, ''); };
  function kodBul() {
    var k = normKod(deger('kod')); var m = deger('marka');
    if (!k || !V.kodlar[m]) return [];
    return V.kodlar[m].filter(function (x) { return normKod(x[0]) === k; });
  }
  function kodDegisti() {
    var kutu = $('[data-kod-bilgi]'); var kod = deger('kod'); var m = deger('marka');
    if (!kod) { kutu.hidden = true; return; }
    var bul = kodBul();
    if (bul.length) {
      kutu.innerHTML = bul.map(function (x) {
        return '<p><strong>' + esc(x[0]) + '</strong> · ' + esc(x[1]) + (x[3] ? '<small>Kaynak model ailesi: ' + esc(x[3]) + '. Aynı kod başka modellerde farklı anlama gelebilir.</small>' : '') + '</p>';
      }).join('') + '<a class="link-strong" href="/kombi-hata-kodlari/' + esc(m) + '/">' + esc(V.markalar[m] || '') + ' hata kodları tablosu</a>';
      kutu.className = 'ucret__kod-bilgi is-bulundu';
    } else {
      kutu.innerHTML = '<p>' + (m && m !== 'diger' ? 'Bu kod, sitemizdeki doğrulanmış ' + esc(V.markalar[m] || '') + ' tablolarında yok. ' : '') + 'Kodu ve modelinizi WhatsApp mesajında iletin; modelinizin kılavuzuna göre değerlendirelim.</p>';
      kutu.className = 'ucret__kod-bilgi';
    }
    kutu.hidden = false;
  }

  // ---------------------------------------------------------------- hesap
  function kalem(liste, id, ad) { var x = liste[id]; return x ? { ad: ad || x[3], min: x[0], max: x[1], t: x[2] } : null; }
  function hesapla() {
    var h = deger('hizmet');
    var satirlar = [], olasi = [], notlar = [];
    var H = V.hizmetler, P = V.parcalar;
    var bakimKalemi = function () {
      var tip = deger('tip');
      if (tip === 'yogusmali') return kalem(H, 'bakim-yogusmali');
      if (tip === 'standart') return kalem(H, 'bakim');
      var a = kalem(H, 'bakim'), b = kalem(H, 'bakim-yogusmali');
      if (!a || !b || a.min == null || b.min == null) return a;
      return { ad: 'Kombi bakımı (tip belirtilmedi)', min: Math.min(a.min, b.min), max: Math.max(a.max, b.max), t: a.t || b.t };
    };
    var petekKalemi = function () {
      var pk = V.petek; var n = Math.max(parseInt(deger('petekSayisi'), 10) || 0, pk[3] || 1);
      if (pk[0] == null) return { ad: 'Makineli petek temizliği (' + n + ' petek)', min: null, max: null, t: 0 };
      var k = (deger('petekBoyu') === 'buyuk' ? pk[4] : 1) * (deger('onceki') === 'hic' ? pk[5] : 1);
      return { ad: 'Makineli petek temizliği (' + n + ' petek)', min: n * pk[0] * k, max: n * pk[1] * k, t: pk[2] };
    };
    var olasiTopla = function () {
      var ids = [];
      coklu('belirti').forEach(function (b) { (V.belirti[b] ? V.belirti[b][1] : []).forEach(function (p) { if (ids.indexOf(p) < 0) ids.push(p); }); });
      kodBul().forEach(function (x) { if (x[2] && ids.indexOf(x[2]) < 0) ids.unshift(x[2]); });
      return ids.map(function (id) { return kalem(P, id) || kalem(H, id); }).filter(Boolean);
    };

    if (h === 'bakim') satirlar.push(bakimKalemi());
    else if (h === 'petek') satirlar.push(petekKalemi());
    else if (h === 'kis-hazirlik') {
      satirlar.push(bakimKalemi(), petekKalemi());
      var pk = V.paket['kis-hazirlik'];
      if (pk && pk[0] && satirlar.every(function (s) { return s && s.min != null; })) {
        var top = satirlar.reduce(function (a, s) { return [a[0] + s.min, a[1] + s.max]; }, [0, 0]);
        satirlar.push({ ad: 'Kışa Hazırlık Paketi indirimi (%' + pk[0] + ')', min: -top[0] * pk[0] / 100, max: -top[1] * pk[0] / 100, t: pk[1], indirim: true });
      }
    } else if (h === 'revizyon' || h === 'revizyon-bakim') {
      satirlar.push(kalem(H, 'revizyon'));
      if (h === 'revizyon-bakim') notlar.push('Kapsamlı revizyon bakım işlemlerini de içerir; ayrıca bakım ücreti eklenmez.');
      notlar.push('Her cihazda aynı parçalar değişmez. Yenilenecek parçalar cihaz görüldükten sonra belirlenir ve onayınıza sunulur.');
    } else if (h === 'anakart-tamiri') satirlar.push(kalem(H, 'anakart-tamiri'));
    else if (h === 'anakart-degisimi') satirlar.push(kalem(H, 'anakart-degisimi'));
    else if (h === 'parca') {
      var sec = coklu('parca');
      if (sec.length) sec.forEach(function (id) { satirlar.push(kalem(P, id)); });
      else { satirlar.push(kalem(H, 'tespit')); notlar.push('Parçayı bilmiyorsanız önce arıza tespiti yapılır; değişecek parça ve ücreti işlemden önce bildirilir.'); }
    } else {
      satirlar.push(kalem(H, 'tespit'));
      olasi = olasiTopla();
    }
    satirlar = satirlar.filter(Boolean);

    // Ulaşım
    var ilce = deger('ilce'); var bolge = V.bolgeler[ilce]; var ulasim = bolge ? V.ulasim[bolge[0]] : null;
    if (ulasim && ulasim[0] != null) { if (ulasim[1] > 0) satirlar.push({ ad: 'Ulaşım (' + ilce + ', yaklaşık ' + bolge[1] + ' km)', min: ulasim[0], max: ulasim[1], t: ulasim[2] }); else satirlar.push({ ad: 'Ulaşım (' + ilce + ')', min: 0, max: 0, t: ulasim[2], sifir: true }); }
    else notlar.push('Adresinize göre bölge farkı varsa teklifte ayrıca belirtilir.');

    var bilinen = satirlar.filter(function (s) { return s.min != null; });
    var anaBilinmiyor = satirlar.some(function (s) { return s.min == null && !s.indirim; });
    var min = bilinen.reduce(function (a, s) { return a + s.min; }, 0);
    var max = bilinen.reduce(function (a, s) { return a + s.max; }, 0);
    var olasiMax = 0;
    if (h === 'tamir') olasi.forEach(function (o) { if (o.max != null) olasiMax = Math.max(olasiMax, o.max); });
    var taslak = satirlar.concat(olasi).some(function (s) { return s && s.t; });
    return { h: h, satirlar: satirlar, olasi: olasi, notlar: notlar, min: yuvarla(min), max: yuvarla(max + olasiMax, true), olasiMax: olasiMax, anaBilinmiyor: anaBilinmiyor, taslak: taslak };
  }

  // ---------------------------------------------------------------- özet, mesaj, bağlantılar
  function ozet() {
    var h = deger('hizmet'); var m = deger('marka');
    var o = [];
    o.push(['Hizmet', V.hizmetAd[h] ? V.hizmetAd[h][0] : '-']);
    o.push(['Marka', m === 'diger' ? 'Diğer / bilinmiyor' : V.markalar[m] || '-']);
    if (deger('model')) o.push(['Model', deger('model')]);
    if (deger('tip')) o.push(['Kombi tipi', metin('tip', deger('tip'))]);
    if (deger('yas')) o.push(['Cihaz yaşı', metin('yas', deger('yas'))]);
    var b = coklu('belirti').map(function (x) { return V.belirti[x] ? V.belirti[x][0] : x; });
    var bol = BOLUMLER[h] || ['belirti'];
    if (bol.indexOf('belirti') >= 0 && b.length) o.push(['Belirti', b.join(', ')]);
    if (bol.indexOf('belirti') >= 0 && deger('kod')) o.push(['Hata kodu', deger('kod').toUpperCase()]);
    if (bol.indexOf('parca') >= 0 && coklu('parca').length) o.push(['Parça', coklu('parca').map(function (x) { return V.parcalar[x] ? V.parcalar[x][3] : x; }).join(', ')]);
    if (bol.indexOf('petek') >= 0) o.push(['Petek', (deger('petekSayisi') || '?') + ' adet, ' + metin('petekBoyu', deger('petekBoyu') || 'standart').toLowerCase() + (deger('onceki') ? ', önceki temizlik: ' + metin('onceki', deger('onceki')).toLowerCase() : '') + (deger('ev') ? ', ev: ' + deger('ev') : '')]);
    if (bol.indexOf('bakim') >= 0 && deger('sonBakim')) o.push(['Son bakım', metin('sonBakim', deger('sonBakim'))]);
    if (bol.indexOf('revizyon') >= 0 && deger('calisma')) o.push(['Cihaz durumu', metin('calisma', deger('calisma'))]);
    if (bol.indexOf('revizyon') >= 0 && deger('gecmis')) o.push(['Geçmiş / bilinen sorunlar', deger('gecmis')]);
    o.push(['İlçe', (deger('ilce') || '-') + (deger('mahalle') ? ' / ' + deger('mahalle') : '')]);
    return o;
  }
  function tahminMetni(r) { return r.anaBilinmiyor && !r.min ? 'teklif ile bildirilecek' : r.min === r.max ? TL(r.min) + ' TL' : TL(r.min) + ' – ' + TL(r.max) + ' TL'; }
  function mesaj(r) {
    return ['Fiyat Teklifi Talebi (ücret hesaplayıcı)'].concat(ozet().map(function (x) { return x[0] + ': ' + x[1]; }))
      .concat(['Hesaplayıcı tahmini: ' + tahminMetni(r), 'Kesin ücreti cihaz görüldükten sonra öğrenmek istiyorum.']).join('\n');
  }
  function kayitAdresi(r) {
    var q = new URLSearchParams();
    var h = deger('hizmet');
    if (V.hizmetAd[h]) q.set('hizmet', V.hizmetAd[h][1]);
    var m = deger('marka'); if (V.markalar[m]) q.set('marka', V.markalar[m]); else if (m === 'diger') q.set('marka', 'Diğer');
    if (deger('model')) q.set('model', deger('model'));
    if (deger('ilce') && deger('ilce') !== 'Diğer') q.set('ilce', deger('ilce'));
    if (deger('mahalle')) q.set('mahalle', deger('mahalle'));
    if (deger('kod')) q.set('kod', deger('kod').toUpperCase());
    var b = coklu('belirti').map(function (x) { return V.belirti[x] ? V.belirti[x][0] : x; });
    q.set('konu', [V.hizmetAd[h] ? V.hizmetAd[h][0] : '', b.join(', '), 'Hesaplayıcı tahmini: ' + tahminMetni(r)].filter(Boolean).join(' · '));
    return '/servis-kaydi/?' + q.toString() + '#servis-kaydi';
  }

  // ---------------------------------------------------------------- sonuç ekranı
  var IKON = function (id) { return '<svg class="ico ico--sm" aria-hidden="true" focusable="false"><use href="#i-' + id + '"></use></svg>'; };
  function tutarHtml(s) {
    if (s.sifir) return '<span class="ucret__tutar">Ek ücret yok</span>';
    if (s.min == null) return '<span class="ucret__tutar is-bos">Teklif alın</span>';
    var a = yuvarla(Math.abs(s.min), !!s.indirim), b = yuvarla(Math.abs(s.max), !s.indirim);
    return '<span class="ucret__tutar">' + (s.indirim ? '−' : '') + (a === b ? TL(a) : TL(a) + ' – ' + TL(b)) + ' TL</span>';
  }
  function sonucGoster() {
    var r = hesapla();
    var kutu = $('[data-sonuc]');
    var bilinmiyor = r.anaBilinmiyor && !r.min && !r.max;
    var o = ozet();
    var waHref = 'https://wa.me/' + V.wa + '?text=' + encodeURIComponent(mesaj(r));
    var h = '';
    h += '<ul class="ucret__ozet">' + o.map(function (x) { return '<li><span>' + esc(x[0]) + '</span><strong>' + esc(x[1]) + '</strong></li>'; }).join('') + '</ul>';
    h += '<div class="ucret__buyuk' + (r.taslak ? ' is-taslak' : '') + '">';
    h += r.taslak ? '<span class="fiyat-rozet">TASLAK</span>' : '';
    if (bilinmiyor) h += '<p class="ucret__buyuk-metin">Bu işlem için ücret, cihaz ve parça bilgisine göre <strong>teklif olarak</strong> bildirilir.</p>';
    else h += '<p class="ucret__buyuk-etiket">Yaklaşık ücret aralığı' + (V.kdvDahil === true ? ' (KDV dahil)' : '') + '</p><p class="ucret__buyuk-tutar"><span data-say="' + r.min + '">' + TL(r.min) + '</span>' + (r.max !== r.min ? ' – <span data-say="' + r.max + '">' + TL(r.max) + '</span>' : '') + ' <small>TL</small></p>';
    h += '<p class="ucret__buyuk-not">' + IKON('shield') + 'Kesin ücret cihaz görüldükten sonra, işlemden önce bildirilir. Onayınız olmadan işlem yapılmaz.</p></div>';
    h += '<h3 class="ucret__alt-baslik">Hesabın dökümü</h3><ul class="ucret__dokum">' + r.satirlar.map(function (s) {
      return '<li><span>' + esc(s.ad) + (s.t ? ' <em class="fiyat-rozet fiyat-rozet--kucuk">taslak</em>' : '') + '</span>' + tutarHtml(s) + '</li>';
    }).join('') + '</ul>';
    if (r.olasi.length) {
      h += '<h3 class="ucret__alt-baslik">' + (r.h === 'tamir' ? 'Olası onarımlar (aralığın üst sınırına dahil)' : 'Tespitten sonra gerekebilecek olası işlemler') + '</h3>';
      h += '<p class="ucret__ipucu">' + IKON('info') + 'Belirtiye ve koda göre sık görülen nedenlerdir; kesin teşhis değildir. Kombinin iç aksamına müdahale etmeyin.</p>';
      h += '<ul class="ucret__dokum ucret__dokum--olasi">' + r.olasi.map(function (s) { return '<li><span>' + esc(s.ad) + (s.t ? ' <em class="fiyat-rozet fiyat-rozet--kucuk">taslak</em>' : '') + '</span>' + tutarHtml(s) + '</li>'; }).join('') + '</ul>';
    }
    if (r.notlar.length) h += '<ul class="ucret__notlar">' + r.notlar.map(function (n) { return '<li>' + IKON('info') + esc(n) + '</li>'; }).join('') + '</ul>';
    if ((r.h === 'bakim' || r.h === 'petek') && V.paket['kis-hazirlik'] && V.paket['kis-hazirlik'][0]) h += '<p class="ucret__oneri">' + IKON('tag') + '<span><strong>Kışa Hazırlık Paketi:</strong> kombi bakımı ile petek temizliğini birlikte yaptırırsanız %' + V.paket['kis-hazirlik'][0] + ' paket indirimi uygulanır.</span></p>';
    h += '<div class="ucret__eylemler">';
    h += '<a class="btn btn--wa btn--lg" href="' + waHref + '" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="ucret-sonuc">' + IKON('whatsapp') + '<span>WhatsApp ile fiyat teklifi al</span></a>';
    h += '<a class="btn btn--ember btn--lg" href="' + esc(kayitAdresi(r)) + '" data-track="form_click" data-loc="ucret-sonuc">' + IKON('form') + '<span>Servis kaydı oluştur</span></a>';
    h += '<a class="btn btn--navy btn--lg" href="tel:' + V.tel + '" data-track="phone_click" data-loc="ucret-sonuc">' + IKON('phone') + '<span>Hemen ara</span></a>';
    h += '</div>';
    h += '<details class="ucret__mesaj"><summary>WhatsApp’a gidecek mesajı gör</summary><pre>' + esc(mesaj(r)) + '</pre><p class="small-note">Mesaj WhatsApp’ta açılır; göndermeden önce düzenleyebilirsiniz. Bilgileriniz sitemizde saklanmaz.</p></details>';
    kutu.innerHTML = h;
    if (!azHareket) $$('[data-say]', kutu).forEach(function (el) {
      var hedef = +el.getAttribute('data-say'); var t0 = null;
      var adim = function (t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 700); el.textContent = TL(yuvarla(hedef * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(adim); else el.textContent = TL(hedef); };
      requestAnimationFrame(adim);
    });
    if (window.gtag) try { window.gtag('event', 'ucret_hesaplandi', { hizmet: r.h }); } catch (e) { /* yok */ }
  }

  // ---------------------------------------------------------------- gezinti
  var durum = $('[data-ucret-durum]');
  var geri = $('[data-geri]'), ileri = $('[data-ileri]'), yeniden = $('[data-yeniden]');
  function hataGoster(ad, goster) { var e = $('[data-hata="' + ad + '"]'); if (e) e.hidden = !goster; }
  function gecerli(n) {
    if (n === 1 && !deger('hizmet')) { hataGoster('hizmet', true); return false; }
    if (n === 4 && !deger('ilce')) { hataGoster('ilce', true); return false; }
    return true;
  }
  function git(n, odak) {
    aktif = Math.max(1, Math.min(SON, n));
    adimlar.forEach(function (a) {
      var no = +a.getAttribute('data-adim'); var acik = no === aktif;
      a.hidden = !acik; a.classList.toggle('is-aktif', acik);
      if (acik && !azHareket) { a.classList.remove('is-giris'); void a.offsetWidth; a.classList.add('is-giris'); }
    });
    $$('[data-adim-gosterge]').forEach(function (g) { var no = +g.getAttribute('data-adim-gosterge'); g.classList.toggle('is-aktif', no === aktif); g.classList.toggle('is-tamam', no < aktif); });
    $('[data-ucret-cubuk]').style.transform = 'scaleX(' + ((aktif - 1) / (SON - 1)) + ')';
    geri.hidden = aktif === 1 || aktif === SON;
    ileri.hidden = aktif === SON;
    yeniden.hidden = aktif !== SON;
    ileri.querySelector('span').textContent = aktif === SON - 1 ? 'Ücreti hesapla' : 'Devam';
    if (aktif === 3) bolumleriAyarla();
    if (aktif === SON) sonucGoster();
    durum.textContent = 'Adım ' + aktif + ' / ' + SON;
    if (odak !== false) {
      var hedef = aktif === SON ? $('.ucret__sonuc') : adimlar[aktif - 1].querySelector('legend') || adimlar[aktif - 1];
      var y = form.getBoundingClientRect().top + window.pageYOffset - 90;
      if (window.pageYOffset > y) window.scrollTo({ top: y, behavior: azHareket ? 'auto' : 'smooth' });
      if (aktif === SON && hedef) hedef.focus({ preventScroll: true });
    }
  }
  ileri.addEventListener('click', function () { if (gecerli(aktif)) git(aktif + 1); });
  geri.addEventListener('click', function () { git(aktif - 1); });
  yeniden.addEventListener('click', function () { git(1); });
  form.addEventListener('submit', function (e) { e.preventDefault(); if (gecerli(aktif)) git(aktif + 1); });
  form.addEventListener('change', function (e) {
    var n = e.target.name;
    if (n === 'hizmet') { hataGoster('hizmet', false); if (!azHareket) setTimeout(function () { if (aktif === 1) git(2); }, 220); else git(2); }
    if (n === 'ilce') hataGoster('ilce', false);
    if (n === 'marka') markaDegisti();
  });
  form.elements.kod.addEventListener('input', kodDegisti);
  $$('[data-sayac]').forEach(function (b) {
    b.addEventListener('click', function () { var i = form.elements.petekSayisi; i.value = Math.max(1, Math.min(40, (parseInt(i.value, 10) || 0) + +b.getAttribute('data-sayac'))); });
  });
  $$('[data-adim-gosterge]').forEach(function (g) {
    g.addEventListener('click', function () { var no = +g.getAttribute('data-adim-gosterge'); if (no < aktif) git(no); });
  });

  // ---------------------------------------------------------------- adresle ön seçim (model / hata kodu sayfalarından)
  try {
    var qs = new URLSearchParams(location.search);
    var sec = function (name, v) { var el = $('input[name="' + name + '"][value="' + v + '"]'); if (el) { el.checked = true; return true; } return false; };
    var hz = qs.get('hizmet'); if (hz) sec('hizmet', hz);
    var mk = qs.get('marka'); if (mk && form.elements.marka) { form.elements.marka.value = mk; markaDegisti(); }
    if (qs.get('model')) form.elements.model.value = qs.get('model').slice(0, 60);
    if (qs.get('kod')) { form.elements.kod.value = qs.get('kod').slice(0, 12); sec('belirti', 'hata-kodu'); kodDegisti(); }
    if (qs.get('ilce')) sec('ilce', qs.get('ilce'));
    if (hz) git(mk ? 3 : 2, false);
  } catch (e) { /* eski tarayıcılar */ }
  form.classList.add('is-hazir');
})();
