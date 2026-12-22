/* Sayfalar arası 3 boyutlu geçiş. Hareketin kendisi CSS'tedir (site.css, "sayfa geçişi"); bu betik yönü ve
   ortak görseli belirler. Tarayıcı desteklemiyorsa ya da "hareketi azalt" açıksa bağlantılar olağan biçimde açılır.
   - İleri: eski sayfa kombinin ön kapağı gibi sol menteşeden açılır.
   - Geri: kapak kapanır (geçiş türü "geri").
   - Hizmet kartının fotoğrafı, hizmet sayfasının üst görseline dönüşür; geri dönüşte karta geri iner.
   İlk çizimden önce hazır olmalı: sayfa başında blocking="render" ile yüklenir (layout.mjs). */
(function () {
  if (!('onpagereveal' in window)) return;
  var AD = 'ust-gorsel', ANAHTAR = 'gecis', kart = null, ilk = true, adlilar = [];

  function kapakGorseli() { return document.querySelector('.ust--makro .ust__img'); }
  function gorunur(el) {
    var r = el && el.getBoundingClientRect();
    return !!r && r.width > 0 && r.bottom > 60 && r.top < innerHeight - 40 && r.right > 20 && r.left < innerWidth - 20;
  }
  function adVer(el, ad) { if (el) { el.style.viewTransitionName = ad; adlilar.push(el); } }
  function temizle() { adlilar.forEach(function (el) { el.style.viewTransitionName = ''; }); adlilar = []; }
  function depo(v) {
    try {
      if (v !== undefined) sessionStorage.setItem(ANAHTAR, v);
      return sessionStorage.getItem(ANAHTAR) || '';
    } catch (e) { return ''; }
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.feature a');
    var medya = a && a.closest('.feature').querySelector('.feature__media');
    kart = medya && a.pathname === medya.pathname ? { yol: medya.pathname, gorsel: medya.querySelector('img') } : null;
  }, true);

  // Ayrılan sayfa: ortak görsel yalnız karttan hizmet sayfasına ya da oradan karta dönerken adlandırılır
  addEventListener('pageswap', function (e) {
    if (!e.viewTransition) return;
    var hedef = '';
    try { hedef = new URL(e.activation.entry.url).pathname; } catch (h) { /* hedef bilinmiyor */ }
    var kapak = kapakGorseli();
    var kartla = kart && kart.yol === hedef && gorunur(kart.gorsel);
    var donus = !kartla && kapak && depo() === hedef && gorunur(kapak);
    if (!donus) adVer(kapak, 'none');
    if (kartla) adVer(kart.gorsel, AD);
    depo(kartla || donus ? location.pathname : '');
    kart = null;
  });

  // Gelen sayfa
  addEventListener('pagereveal', function (e) {
    var onbellekten = !ilk;
    ilk = false;
    temizle();
    var vt = e.viewTransition;
    if (!vt) return;
    var a = window.navigation && navigation.activation;
    var geri = a && a.from && a.entry ? a.navigationType === 'traverse' && a.entry.index < a.from.index : onbellekten;
    if (geri && vt.types) vt.types.add('geri');
    var onceki = depo(), kapak = kapakGorseli(), hedefKart = null;
    if (geri && onceki) {
      document.querySelectorAll('.feature__media').forEach(function (m) {
        if (!hedefKart && m.pathname === onceki && gorunur(m)) hedefKart = m.querySelector('img');
      });
    }
    if (hedefKart || !onceki || geri) adVer(kapak, 'none');
    adVer(hedefKart, AD);
    vt.finished.then(temizle, temizle);
  });
})();
