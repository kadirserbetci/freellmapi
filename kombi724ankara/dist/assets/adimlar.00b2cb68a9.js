// Servis formunun dört adımı: İletişim → Adres → Kombi → Gönder. Adım değişince form, bir kutunun yan yüzüne döner gibi 3D geçer.
// JS yoksa bütün alanlar alt alta görünür. Alan denetimi ve WhatsApp mesajı site.js'tedir (form._hatalar, form._oku, form._alanaGit).
(function () {
  'use strict';
  var d = document, az = matchMedia('(prefers-reduced-motion: reduce)');
  Array.prototype.forEach.call(d.querySelectorAll('[data-adimli]'), function (form) {
    if (!form._oku) return;
    var tek = function (s) { return form.querySelector(s); };
    var dizi = function (s) { return Array.prototype.slice.call(form.querySelectorAll(s)); };
    var adim = dizi('[data-sadim]'), git = dizi('[data-sadim-git]'), ozet = dizi('[data-sozet]'), son = adim.length - 1;
    var sahne = tek('[data-sadim-sahne]'), geri = tek('[data-sadim-geri]'), ileri = tek('[data-sadim-ileri]'), durum = tek('[data-sadim-durum]');
    var kart = form.closest('.form-card'), hat = git[0].closest('ol'), hata = tek('[data-error-summary]');
    var simdi = 0, enIleri = 0, sure = 0;

    function bitir() {
      clearTimeout(sure);
      sahne.classList.remove('is-donuyor'); sahne.style.height = '';
      adim.forEach(function (a) { a.classList.remove('is-giden'); });
    }
    function yaz() {
      kart.setAttribute('data-kalan', son - simdi);
      hat.style.setProperty('--n', simdi);
      git.forEach(function (b, i) {
        b.disabled = i > enIleri;
        b.parentNode.classList.toggle('is-tamam', i < simdi);
        if (i === simdi) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      geri.hidden = !simdi; ileri.hidden = simdi === son;
      ozetYaz();
    }
    function goster(n, odakla) {
      if (n === simdi) return;
      bitir();
      var eski = adim[simdi], yeni = adim[n], boy = sahne.offsetHeight, yon = n > simdi ? 1 : -1;
      simdi = n; enIleri = Math.max(enIleri, n);
      eski.classList.remove('is-etkin'); yeni.classList.add('is-etkin');
      yaz();
      if (!az.matches) {
        var hedef = yeni.offsetHeight;
        eski.classList.add('is-giden');
        sahne.style.setProperty('--yon', yon);
        sahne.style.height = boy + 'px';
        sahne.classList.add('is-donuyor');
        requestAnimationFrame(function () { sahne.style.height = hedef + 'px'; });
        sure = setTimeout(bitir, 480);
      }
      if (!odakla) return;
      hata.hidden = true;
      durum.textContent = 'Adım ' + (n + 1) + ' / ' + (son + 1);
      yeni.querySelector('legend, .sadim__bas').focus({ preventScroll: true });
      // Kısa adıma geçince formun başı yukarıda kalmasın
      if (hat.getBoundingClientRect().top < 90) kart.scrollIntoView({ behavior: az.matches ? 'auto' : 'smooth', block: 'start' });
    }
    function ilerle() {
      var h = form._hatalar(adim[simdi]);
      if (h.length) form._alanaGit(h[0].el); else goster(simdi + 1, true);
    }

    // Seçimlerin özeti: ara adımlarda diğer adımların bilgisi, son adımda tamamı. Dokununca ilgili adıma döner.
    function ozetYaz() {
      var v = form._oku();
      var satir = [
        [0, 'Kişi', [v.ad, v.telefon], ', '], [1, 'Adres', [v.mahalle, v.ilce], ', '],
        [2, 'Kombi', [v.marka, v.model], ' '], [2, 'Talep', [v.ariza, v.kod && 'kod ' + v.kod], ', '],
      ].map(function (x) { return [x[0], x[1], x[2].filter(Boolean).join(x[3])]; }).filter(function (x) { return x[2]; });
      ozet.forEach(function (ul) {
        var tam = ul.getAttribute('data-sozet') === 'tam', liste = tam ? satir : simdi === son ? [] : satir.filter(function (x) { return x[0] !== simdi; });
        ul.textContent = ''; ul.hidden = !liste.length;
        liste.forEach(function (x) {
          var li = d.createElement('li'), b = d.createElement('button'), s = d.createElement('small'), t = d.createElement('span');
          b.type = 'button'; s.textContent = x[1]; t.textContent = x[2];
          b.appendChild(s); b.appendChild(d.createTextNode(' ')); b.appendChild(t); b.title = 'Değiştir';
          b.addEventListener('click', function () { goster(x[0], true); });
          li.appendChild(b); ul.appendChild(li);
        });
      });
    }

    git.forEach(function (b, i) { b.addEventListener('click', function () { if (i > simdi) { var h = form._hatalar(adim[simdi]); if (h.length) { form._alanaGit(h[0].el); return; } } goster(i, true); }); });
    geri.addEventListener('click', function () { goster(simdi - 1, true); });
    ileri.addEventListener('click', ilerle);
    form.addEventListener('change', ozetYaz);
    form._adimAc = function (el) { adim.forEach(function (a, i) { if (a.contains(el)) goster(i); }); };
    form._adimSonra = function () { if (simdi === son) return false; ilerle(); return true; };
    form.classList.add('is-adimli');
    yaz();
  });
})();
