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
  var d = function (n) { return (el[n].value || '').trim(); };

  function mesaj() {
    var m = d('marka');
    var satir = ['Merhaba, Kombi 7/24 Ankara. Kombim için kabataslak ücret tahmini / fiyat teklifi almak istiyorum.', ''];
    satir.push('Arıza / talep: ' + (d('talep') || '-'));
    if (d('talep') === 'Parça değişimi' && d('parca')) satir.push('Değişecek parça: ' + d('parca'));
    satir.push('Marka: ' + (m === 'diger' ? 'Diğer / bilmiyorum' : V.markalar[m] || '-'));
    if (d('model')) satir.push('Model: ' + d('model'));
    satir.push('İlçe: ' + (d('ilce') || '-') + (d('mahalle') ? ' / ' + d('mahalle') : ''));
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
  form.addEventListener('change', function (e) { if (e.target !== mesajAlan) { hata(e.target.name, false); guncelle(); } });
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
    if (q.get('model')) el.model.value = q.get('model').slice(0, 60);
    if (q.get('ilce')) el.ilce.value = q.get('ilce');
    var not = [q.get('sorun'), q.get('kod') ? 'Ekrandaki kod: ' + q.get('kod').slice(0, 12) : ''].filter(Boolean).join('. ');
    if (not) el.not.value = not.slice(0, 500);
  } catch (e) { /* eski tarayıcılar */ }
  guncelle();
})();
