// Site betiklerini sayfa ilk kez çizildikten sonra sırayla yükler.
// İçerik betiksiz de eksiksiz görünür; betikler etkileşimi (menü, form, animasyon) ekler.
(function () {
  var me = document.currentScript;
  var list = ((me && me.getAttribute('data-js')) || '').split(' ').filter(Boolean);
  function yukle() {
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
