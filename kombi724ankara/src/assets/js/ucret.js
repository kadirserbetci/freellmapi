/* Kombi servisi fiyat teklifi formu — /fiyat-teklifi/
   Arıza / talep türü, marka, model (isteğe bağlı), ilçe ve not → hazır WhatsApp mesajı. Tutar hesaplanmaz, gösterilmez.
   Hiçbir bilgi sunucuya gönderilmez; mesaj yalnızca WhatsApp'ta açılır. */
(function () {
  'use strict';
  var form = document.querySelector('[data-teklif]');
  var veriEl = document.getElementById('ucret-verisi');
  if (!form || !veriEl) return;
  var V;
  try { V = JSON.parse(veriEl.textContent); } catch (e) { return; }
  var el = form.elements;
  var mesajAlan = form.querySelector('[data-mesaj]');
  var git = form.querySelector('[data-wa-git]');
  var parcaAlan = form.querySelector('[data-parca-alan]');
  var elle = false; // kullanıcı mesajı kendisi düzenlediyse üzerine yazılmaz
  var d = function (n) { return el[n] ? (el[n].value || '').trim() : ''; };
  var DIGER = '__diger__';

  // Açılır listeler: ilçe → mahalle (sayfaya gömülü veri), marka → model (servis-modelleri.json, ilk ihtiyaçta)
  var mahSel = form.querySelector('[data-teklif-mahalle]'), mahDiger = form.querySelector('[data-teklif-mahalle-diger]');
  var modSel = form.querySelector('[data-teklif-model]'), modDiger = form.querySelector('[data-teklif-model-diger]');
  var SM = null, yuk = null;
  function ekle(sel, v, t, ust) { var o = document.createElement('option'); o.value = v; o.textContent = t; (ust || sel).appendChild(o); }
  function mahalleDoldur(secili) {
    if (!mahSel) return;
    var liste = (V.mahalleler || {})[d('ilce')] || [];
    var onceki = secili != null ? secili : mahSel.value;
    mahSel.textContent = '';
    ekle(mahSel, '', liste.length ? 'Mahallenizi seçin (' + liste.length + ' mahalle)' : (d('ilce') ? 'Mahallenizi yazın' : 'Önce ilçenizi seçin'));
    liste.forEach(function (m) { ekle(mahSel, m, m); });
    if (d('ilce')) ekle(mahSel, DIGER, liste.length ? 'Mahallem listede yok' : 'Mahallemi yazacağım');
    mahSel.disabled = !d('ilce');
    if (onceki && liste.indexOf(onceki) !== -1) mahSel.value = onceki;
    else if (onceki && d('ilce')) { mahSel.value = DIGER; if (onceki !== DIGER) el.mahalle_diger.value = onceki; }
    else mahSel.value = '';
    mahDiger.hidden = mahSel.value !== DIGER;
  }
  function modelVerisi() {
    if (SM || yuk) return yuk || Promise.resolve(SM);
    yuk = fetch((document.documentElement.getAttribute('data-kok') || '/') + 'servis-modelleri.json').then(function (r) { return r.json(); }).then(function (j) { SM = j; return j; }).catch(function () { SM = {}; return SM; });
    return yuk;
  }
  function modelDoldur(secili) {
    if (!modSel) return;
    var ad = V.markalar[d('marka')], kayit = SM && ad && SM[ad];
    var liste = kayit ? kayit.modeller : [];
    var onceki = secili != null ? secili : modSel.value;
    modSel.textContent = '';
    if (!ad) ekle(modSel, '', d('marka') === 'diger' ? 'Model adını yazın' : 'Önce markanızı seçin');
    else if (!SM) ekle(modSel, '', 'Modeller yükleniyor…');
    else ekle(modSel, '', liste.length ? 'Model seçin (' + liste.length + ' kayıtlı model)' : 'Model seçin');
    if (kayit && kayit.gruplar) kayit.gruplar.forEach(function (g) {
      var og = document.createElement('optgroup'); og.label = g[0];
      g[1].forEach(function (m) { ekle(modSel, m, m, og); });
      modSel.appendChild(og);
    });
    else liste.forEach(function (m) { ekle(modSel, m, m); });
    if (d('marka')) ekle(modSel, DIGER, ad ? 'Modelim listede yok' : 'Modelimi yazacağım');
    modSel.disabled = !d('marka');
    if (onceki && liste.indexOf(onceki) !== -1) modSel.value = onceki;
    else if (onceki && d('marka') && (SM || !ad)) { modSel.value = DIGER; if (onceki !== DIGER) el.model_diger.value = onceki; }
    else modSel.value = '';
    modDiger.hidden = modSel.value !== DIGER;
  }
  function markaDegisti(secili) {
    modelDoldur(secili || '');
    if (V.markalar[d('marka')] && !SM) modelVerisi().then(function () { modelDoldur(secili || ''); guncelle(); });
  }

  function mesaj() {
    var m = d('marka');
    var satir = ['Merhaba, Kombi 7/24 Ankara. Kombim için kabataslak ücret tahmini / fiyat teklifi almak istiyorum.', ''];
    satir.push('Arıza / talep: ' + (d('talep') || '-'));
    if (d('talep') === 'Parça değişimi' && d('parca')) satir.push('Değişecek parça: ' + d('parca'));
    satir.push('Marka: ' + (m === 'diger' ? 'Diğer / bilmiyorum' : V.markalar[m] || '-'));
    var model = d('model') === DIGER ? d('model_diger') : d('model');
    if (model) satir.push('Model: ' + model);
    var mah = d('mahalle') === DIGER ? d('mahalle_diger') : d('mahalle');
    satir.push('İlçe: ' + (d('ilce') || '-') + (mah ? ' / ' + mah : ''));
    if (d('not')) satir.push('Not: ' + d('not'));
    return satir.join('\n');
  }
  var waAdresi = function (t) { return 'https://wa.me/' + V.wa + '?text=' + encodeURIComponent(t); };
  function guncelle() {
    parcaAlan.hidden = d('talep') !== 'Parça değişimi';
    if (!elle) mesajAlan.value = mesaj();
    git.href = waAdresi(mesajAlan.value);
  }
  function hata(n, g) { var e = form.querySelector('[data-hata="' + n + '"]'); if (e) e.hidden = !g; }

  form.addEventListener('input', function (e) { if (e.target === mesajAlan) { elle = true; git.href = waAdresi(mesajAlan.value); return; } hata(e.target.name, false); guncelle(); });
  form.addEventListener('change', function (e) {
    if (e.target === mesajAlan) return;
    if (e.target.name === 'ilce') mahalleDoldur('');
    if (e.target.name === 'marka') markaDegisti('');
    if (e.target === mahSel) { mahDiger.hidden = mahSel.value !== DIGER; if (!mahDiger.hidden) el.mahalle_diger.focus(); }
    if (e.target === modSel) { modDiger.hidden = modSel.value !== DIGER; if (!modDiger.hidden) el.model_diger.focus(); }
    hata(e.target.name, false); guncelle();
  });
  el.ilce.addEventListener('focus', function () { modelVerisi(); }, { once: true });
  el.marka.addEventListener('focus', function () { modelVerisi(); }, { once: true });
  git.addEventListener('click', function (e) {
    var eksik = ['talep', 'marka', 'ilce'].filter(function (n) { return !d(n); });
    eksik.forEach(function (n) { hata(n, true); });
    if (eksik.length) { e.preventDefault(); el[eksik[0]].focus(); return; }
    if (window.gtag) try { window.gtag('event', 'teklif_mesaji', { talep: d('talep') }); } catch (x) { /* yok */ }
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); git.click(); });

  // Adresle ön doldurma (ana sayfa, hizmet, model ve hata kodu sayfalarından)
  try {
    var q = new URLSearchParams(location.search);
    var h = (q.get('hizmet') || '').split(',')[0];
    var t = V.kimlik[h] || h;
    if (t && Array.prototype.some.call(el.talep.options, function (o) { return o.value === t; })) el.talep.value = t;
    if (q.get('parca')) { el.talep.value = 'Parça değişimi'; el.parca.value = q.get('parca').slice(0, 80); }
    if (q.get('marka') && V.markalar[q.get('marka')]) el.marka.value = q.get('marka');
    if (q.get('ilce')) el.ilce.value = q.get('ilce');
    mahalleDoldur((q.get('mahalle') || '').slice(0, 60));
    markaDegisti((q.get('model') || '').slice(0, 60));
    var not = [q.get('sorun'), q.get('kod') ? 'Ekrandaki kod: ' + q.get('kod').slice(0, 12) : ''].filter(Boolean).join('. ');
    if (not) el.not.value = not.slice(0, 500);
  } catch (e) { /* eski tarayıcılar */ }
  guncelle();
})();
