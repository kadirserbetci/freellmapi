// Site betiklerini sayfa ilk kez çizildikten sonra sırayla yükler.
// İçerik betiksiz de eksiksiz görünür; betikler etkileşimi (menü, form, animasyon) ekler.
(function () {
  var me = document.currentScript;
  var list = ((me && me.getAttribute('data-js')) || '').split(' ').filter(Boolean);
  // Ana sayfa bölümleri (ana.css): ilk çizimden sonra boş anlarda, yukarıdan aşağıya tek tek yerleştirilir.
  // Sayfa içi bağlantıya dokunulursa hepsi hemen açılır; kaydırma doğru yerde biter.
  var bolum = [].slice.call(document.querySelectorAll('.is-home main > section'));
  function ac(hepsi) {
    do { var s = bolum.shift(); if (s) s.classList.add('acik'); } while (s && hepsi === true);
    if (s) window.requestIdleCallback ? requestIdleCallback(ac, { timeout: 120 }) : setTimeout(ac, 30);
  }
  if (location.hash) ac(true);
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href*="#"], [type="submit"]')) ac(true); }, true);
  function yukle() {
    ac();
    list.forEach(function (src) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false; // sıra korunur
      s.onerror = function () { document.documentElement.classList.add('js-hata'); }; // form adımlara bölünmeden, bütünüyle görünür
      document.body.appendChild(s);
    });
  }
  if (window.requestAnimationFrame) requestAnimationFrame(function () { setTimeout(yukle, 0); });
  else setTimeout(yukle, 0);
})();
