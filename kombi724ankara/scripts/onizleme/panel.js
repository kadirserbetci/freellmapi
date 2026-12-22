// Önizleme paneli: yalnız Claude önizlemesinde yüklenir, canlı sitede yoktur.
(function () {
  'use strict';
  var d = document, kok = d.documentElement.getAttribute('data-kok') || './', simdi = d.documentElement.getAttribute('data-sayfa');
  var GRUP = /*SAYFALAR*/[];
  var BOLUM = [['hero-baslik', '3D kombi kapağı'], ['hizmetler', 'Hizmet kartları'], ['kombinin-ici', 'Kombinin içi, 3D'], ['belirtiler', 'Sorun seçici'], ['hata-kodu', 'Hata kodu'], ['nasil-calisiyoruz', 'Dört adım'], ['servis-kaydi', 'Servis formu'], ['markalar', 'Markalar'], ['bolgeler', 'Hizmet bölgeleri'], ['isitma-sistemi', 'Isıtma sistemi, 3D'], ['bilgi-merkezi', 'Bilgi merkezi'], ['sss', 'Sorular']];
  function el(ad, sinif, metin) { var e = d.createElement(ad); if (sinif) e.className = sinif; if (metin) e.textContent = metin; return e; }

  var dugme = el('button', 'opanel__ac', 'Önizleme paneli');
  dugme.type = 'button'; dugme.setAttribute('aria-haspopup', 'dialog');
  var dlg = el('dialog', 'opanel'); dlg.setAttribute('aria-label', 'Önizleme paneli');
  var bas = el('div', 'opanel__bas'), kapat = el('button', 'opanel__kapat', 'Kapat');
  kapat.type = 'button';
  bas.append(el('strong', '', 'Önizleme paneli'), kapat);
  dlg.append(bas, el('p', 'opanel__not', 'Bu ekranı yalnız siz görürsünüz. Canlı site değişmedi.'));

  var bolumler = el('div', 'opanel__bolum');
  BOLUM.forEach(function (b) {
    var a = el('a', '', b[1]); a.href = simdi === '/' ? '#' + b[0] : kok + 'index.html#' + b[0];
    a.addEventListener('click', function () { dlg.close(); });
    bolumler.append(a);
  });
  dlg.append(el('h2', '', 'Ana sayfa bölümleri'), bolumler, el('h2', '', 'Sayfalar'));
  GRUP.forEach(function (g) {
    var k = el('details'), s = el('summary', '', g[0]), l = el('ul');
    s.append(el('span', '', String(g[1].length)));
    g[1].forEach(function (x) {
      var i = el('li', x[2] ? 'alt' : ''), a = el('a', '', x[0]); a.href = kok + x[1];
      if ('/' + x[1].replace(/index\.html$/, '') === simdi) { a.setAttribute('aria-current', 'page'); k.open = true; }
      i.append(a); l.append(i);
    });
    k.append(s, l); dlg.append(k);
  });
  dugme.addEventListener('click', function () { dlg.showModal(); });
  kapat.addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  d.body.append(dugme, dlg);

  // Kısa bilgi: önizlemeye alınmayan sayfalar ve açılamayan WhatsApp penceresi
  var bilgi = el('p', 'opanel__bilgi'); bilgi.setAttribute('role', 'status'); d.body.append(bilgi);
  var z = 0;
  function haber(metin, sure) {
    bilgi.textContent = metin; bilgi.classList.add('gorunur');
    clearTimeout(z); z = setTimeout(function () { bilgi.classList.remove('gorunur'); }, sure);
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-onizleme-yok]');
    if (!a) return;
    e.preventDefault(); haber('Bu sayfa henüz önizlemede değil.', 3200);
  });
  // Önizleme çerçevesi yeni pencereye izin vermezse sayfa yerinde kalır (canlı sitede WhatsApp aynı sekmede açılırdı)
  var ac = window.open;
  window.open = function () {
    var w = null;
    try { w = ac.apply(window, arguments); } catch (e) { /* çerçeve engelledi */ }
    if (w) return w;
    haber('WhatsApp önizlemede açılmıyor. Canlı sitede mesajınız hazır olarak açılır.', 6000);
    return {};
  };
})();
