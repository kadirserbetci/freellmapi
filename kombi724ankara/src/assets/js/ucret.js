/* Kombi servisi fiyat teklifi — /fiyat-teklifi/
   Hizmet(ler) → marka → ayrıntılar → ilçe → hazır WhatsApp mesajı. Tutar hesaplanmaz, gösterilmez.
   Veri: sayfadaki #ucret-verisi. Hiçbir bilgi sunucuya gönderilmez; mesaj yalnızca WhatsApp'ta açılır. */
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

  var deger = function (name) { var el = form.elements[name]; if (!el) return ''; if (el.length !== undefined && !el.tagName) { var c = $$('input[name="' + name + '"]:checked'); return c.length ? c[0].value : ''; } return (el.value || '').trim(); };
  var coklu = function (name) { return $$('input[name="' + name + '"]:checked').map(function (x) { return x.value; }); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var hizmetAd = function (id) { return V.hizmet[id] ? V.hizmet[id][0] : id; };
  var secili = function (id) { return coklu('hizmet').indexOf(id) >= 0; };
  var isaretle = function (id, v) { var el = $('input[name="hizmet"][value="' + id + '"]'); if (el) el.checked = v; };

  // ---------------------------------------------------------------- adım 1: bakım + petek birlikte seçilirse birleşik seçenek
  function hizmetDegisti(hedef) {
    var bilgi = $('[data-birlesti]');
    bilgi.hidden = true;
    if (!hedef || !hedef.checked) return;
    if (hedef.value === 'bakim-petek') { isaretle('bakim', false); isaretle('petek', false); }
    else if (hedef.value === 'bakim' || hedef.value === 'petek') {
      isaretle('bakim-petek', false);
      if (secili('bakim') && secili('petek')) { isaretle('bakim', false); isaretle('petek', false); isaretle('bakim-petek', true); bilgi.hidden = false; }
    }
  }

  // ---------------------------------------------------------------- adım 3: seçilen hizmetlere göre alanlar
  var parcaVar = function () { return secili('parca'); };
  function bolumleriAyarla() {
    var g = {
      parca: parcaVar(),
      kod: secili('servis') || secili('parca') || secili('anakart'),
      petek: secili('petek') || secili('bakim-petek'),
    };
    $$('[data-bolum]').forEach(function (b) { b.hidden = !g[b.getAttribute('data-bolum')]; });
    $('[data-sorun-etiket="parca"]').hidden = !g.parca;
    $('[data-sorun-etiket="genel"]').hidden = g.parca;
  }

  // ---------------------------------------------------------------- marka → hata kodu önerileri
  function markaDegisti() {
    var m = deger('marka');
    var kl = $('#ucret-kodlar');
    kl.innerHTML = '';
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
        return '<p><strong>' + esc(x[0]) + '</strong> · ' + esc(x[1]) + (x[2] ? '<small>Kaynak model ailesi: ' + esc(x[2]) + '. Aynı kod başka modellerde farklı anlama gelebilir.</small>' : '') + '</p>';
      }).join('') + '<a class="link-strong" href="/kombi-hata-kodlari/' + esc(m) + '/">' + esc(V.markalar[m] || '') + ' hata kodları tablosu</a>';
      kutu.className = 'ucret__kod-bilgi is-bulundu';
    } else {
      kutu.innerHTML = '<p>' + (m && m !== 'diger' ? 'Bu kod, sitemizdeki doğrulanmış ' + esc(V.markalar[m] || '') + ' tablolarında yok. ' : '') + 'Kodu mesajınızda iletin; kombinizin kılavuzuna göre değerlendirelim.</p>';
      kutu.className = 'ucret__kod-bilgi';
    }
    kutu.hidden = false;
  }

  // ---------------------------------------------------------------- özet ve mesaj
  function ozet() {
    var m = deger('marka'); var hz = coklu('hizmet');
    var o = [];
    o.push([hz.length > 1 ? 'Hizmetler' : 'Hizmet', hz.map(hizmetAd).join(', ') || '-']);
    o.push(['Marka', m === 'diger' ? 'Diğer / bilmiyorum' : V.markalar[m] || '-']);
    if (deger('model')) o.push(['Model', deger('model')]);
    if (deger('sorun')) o.push(['Sorun', deger('sorun')]);
    if (parcaVar() && deger('parca')) o.push(['Değişecek parça', deger('parca')]);
    if (!$('[data-bolum="kod"]').hidden && deger('kod')) o.push(['Hata kodu', deger('kod').toUpperCase()]);
    if (secili('petek') || secili('bakim-petek')) o.push(['Petek sayısı', deger('petekSayisi') || '?']);
    o.push(['İlçe', (deger('ilce') || '-') + (deger('mahalle') ? ' / ' + deger('mahalle') : '')]);
    return o;
  }
  function mesaj() {
    return ['Merhaba, Kombi 7/24 Ankara. Fiyat teklifi almak istiyorum.', '']
      .concat(ozet().map(function (x) { return x[0] + ': ' + x[1]; }))
      .concat(['', 'Teşekkürler.']).join('\n');
  }
  var waAdresi = function (m) { return 'https://wa.me/' + V.wa + '?text=' + encodeURIComponent(m); };
  function kayitAdresi() {
    var q = new URLSearchParams();
    var s = coklu('hizmet');
    if (s.length && V.hizmet[s[0]]) q.set('hizmet', V.hizmet[s[0]][1]);
    var m = deger('marka'); if (V.markalar[m]) q.set('marka', V.markalar[m]); else if (m === 'diger') q.set('marka', 'Diğer');
    if (deger('model')) q.set('model', deger('model'));
    if (deger('ilce') && deger('ilce') !== 'Diğer') q.set('ilce', deger('ilce'));
    if (deger('mahalle')) q.set('mahalle', deger('mahalle'));
    if (deger('kod')) q.set('kod', deger('kod').toUpperCase());
    q.set('konu', [s.map(hizmetAd).join(', '), deger('sorun'), parcaVar() && deger('parca') ? 'Parça: ' + deger('parca') : ''].filter(Boolean).join(' · ').slice(0, 300));
    return '/servis-kaydi/?' + q.toString() + '#servis-kaydi';
  }

  // ---------------------------------------------------------------- son adım: hazır mesaj
  var IKON = function (id) { return '<svg class="ico ico--sm" aria-hidden="true" focusable="false"><use href="#i-' + id + '"></use></svg>'; };
  function sonucGoster() {
    var kutu = $('[data-sonuc]');
    var m = mesaj();
    var h = '';
    h += '<ul class="ucret__ozet">' + ozet().map(function (x) { return '<li><span>' + esc(x[0]) + '</span><strong>' + esc(x[1]) + '</strong></li>'; }).join('') + '</ul>';
    h += '<label class="field teklif__mesaj"><span class="field__label">WhatsApp mesajınız <small>(göndermeden önce düzenleyebilirsiniz)</small></span><textarea rows="9" data-mesaj>' + esc(m) + '</textarea></label>';
    h += '<p class="teklif__not">' + IKON('shield') + '<span>Teklifimizi WhatsApp’tan iletiriz. Kesin ücret cihaz görüldükten sonra, işlemden önce bildirilir; onayınız olmadan işlem yapılmaz.</span></p>';
    h += '<div class="ucret__eylemler">';
    h += '<a class="btn btn--wa btn--lg" href="' + esc(waAdresi(m)) + '" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="teklif-sonuc" data-wa-git>' + IKON('whatsapp') + '<span>WhatsApp ile fiyat teklifi al</span></a>';
    h += '<a class="btn btn--ember btn--lg" href="' + esc(kayitAdresi()) + '" data-track="form_click" data-loc="teklif-sonuc">' + IKON('form') + '<span>Servis kaydı oluştur</span></a>';
    h += '<a class="btn btn--navy btn--lg" href="tel:' + V.tel + '" data-track="phone_click" data-loc="teklif-sonuc">' + IKON('phone') + '<span>Hemen ara</span></a>';
    h += '</div><p class="small-note">Mesaj WhatsApp’ta açılır. Bilgileriniz sitemizde saklanmaz.</p>';
    kutu.innerHTML = h;
    var alan = $('[data-mesaj]', kutu), git = $('[data-wa-git]', kutu);
    alan.addEventListener('input', function () { git.href = waAdresi(alan.value); });
    if (window.gtag) try { window.gtag('event', 'teklif_mesaji', { hizmet: coklu('hizmet').join(',') }); } catch (e) { /* yok */ }
  }

  // ---------------------------------------------------------------- gezinti
  var durum = $('[data-ucret-durum]');
  var geri = $('[data-geri]'), ileri = $('[data-ileri]'), yeniden = $('[data-yeniden]');
  function hataGoster(ad, goster) { var e = $('[data-hata="' + ad + '"]'); if (e) e.hidden = !goster; }
  function gecerli(n) {
    if (n === 1 && !coklu('hizmet').length) { hataGoster('hizmet', true); return false; }
    if (n === 2 && !deger('marka')) { hataGoster('marka', true); return false; }
    if (n === 3 && parcaVar() && !deger('sorun') && !deger('parca')) { hataGoster('parca', true); form.elements.sorun.focus(); return false; }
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
    ileri.querySelector('span').textContent = aktif === SON - 1 ? 'Mesajı hazırla' : 'Devam';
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
    if (n === 'hizmet') { hataGoster('hizmet', false); hizmetDegisti(e.target); }
    if (n === 'marka') { hataGoster('marka', false); markaDegisti(); }
    if (n === 'ilce') hataGoster('ilce', false);
  });
  form.addEventListener('input', function (e) { if (e.target.name === 'sorun' || e.target.name === 'parca') hataGoster('parca', false); });
  form.elements.kod.addEventListener('input', kodDegisti);
  $$('[data-sayac]').forEach(function (b) {
    b.addEventListener('click', function () { var i = form.elements.petekSayisi; i.value = Math.max(1, Math.min(40, (parseInt(i.value, 10) || 0) + +b.getAttribute('data-sayac'))); });
  });
  $$('[data-adim-gosterge]').forEach(function (g) {
    g.addEventListener('click', function () { var no = +g.getAttribute('data-adim-gosterge'); if (no < aktif) git(no); });
  });

  // ---------------------------------------------------------------- adresle ön seçim (ana sayfa, hizmet, model ve hata kodu sayfalarından)
  try {
    var qs = new URLSearchParams(location.search);
    // eski bağlantılardaki hizmet adları
    var ESKI = { tamir: 'servis', tespit: 'servis', 'anakart-tamiri': 'anakart', 'anakart-degisimi': 'parca', 'kis-hazirlik': 'bakim-petek', 'revizyon-bakim': 'revizyon', diger: 'servis' };
    var secildi = 0;
    (qs.get('hizmet') || '').split(',').forEach(function (h) {
      h = h.trim(); h = ESKI[h] || h;
      var el = $('input[name="hizmet"][value="' + h + '"]'); if (el) { el.checked = true; secildi++; }
    });
    if (qs.get('sorun')) { isaretle('servis', true); form.elements.sorun.value = qs.get('sorun').slice(0, 400); secildi++; }
    if (qs.get('parca')) { isaretle('parca', true); form.elements.parca.value = qs.get('parca').slice(0, 80); secildi++; }
    var mk = qs.get('marka');
    var mEl = mk && $('input[name="marka"][value="' + mk + '"]');
    if (mEl) { mEl.checked = true; markaDegisti(); }
    if (qs.get('model')) form.elements.model.value = qs.get('model').slice(0, 60);
    if (qs.get('kod')) { form.elements.kod.value = qs.get('kod').slice(0, 12); kodDegisti(); }
    var iEl = qs.get('ilce') && $('input[name="ilce"][value="' + qs.get('ilce') + '"]'); if (iEl) iEl.checked = true;
    if (secildi) git(mEl ? 3 : 2, false);
  } catch (e) { /* eski tarayıcılar */ }
  form.classList.add('is-hazir');
})();
