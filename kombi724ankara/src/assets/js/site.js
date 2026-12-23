/* Kombi 7/24 Ankara — site betiği (bağımlılık yok)
   - Menü ve alt menü
   - Servis kayıt formu: doğrulama ve WhatsApp mesajı olarak gönderim (veri sunucuya gönderilmez)
   - Bilgi merkezi ve blog araması
   - İsteğe bağlı GA4 (yalnızca ölçüm kimliği tanımlıysa ve kullanıcı onay verirse)
*/
(function () {
  'use strict';

  var root = document.documentElement;
  var WA = root.getAttribute('data-wa') || '905357212190';
  var GA_ID = root.getAttribute('data-ga') || '';
  var IS_PREVIEW = root.getAttribute('data-env') === 'preview';
  var PHONE_DISPLAY = '0535 721 21 90';

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function store(kind) { try { return window[kind]; } catch (e) { return null; } }

  // ------------------------------------------------------------ eski servis çalışanını kaldır
  try {
    if (!IS_PREVIEW && 'serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(function (regs) { regs.forEach(function (r) { r.unregister(); }); }).catch(function () {});
    }
  } catch (e) { /* önizleme ortamı engelleyebilir */ }

  // ------------------------------------------------------------ analitik
  var analytics = {
    ready: false,
    queue: [],
    track: function (name, params) {
      if (!GA_ID) return;
      params = params || {};
      if (this.ready && typeof window.gtag === 'function') window.gtag('event', name, params);
      else this.queue.push([name, params]);
    },
    load: function () {
      if (!GA_ID || this.ready || IS_PREVIEW) return;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', GA_ID, { anonymize_ip: true });
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
      document.head.appendChild(s);
      this.ready = true;
      var q = this.queue; this.queue = [];
      q.forEach(function (e) { window.gtag('event', e[0], e[1]); });
    },
  };

  function setupConsent() {
    if (!GA_ID) return;
    var bar = $('[data-consent]');
    var ls = store('localStorage');
    var saved = null;
    try { saved = ls && ls.getItem('k724-consent'); } catch (e) {}
    if (saved === 'yes') { analytics.load(); return; }
    if (saved === 'no' || !bar) return;
    bar.hidden = false;
    function choose(v) {
      try { ls && ls.setItem('k724-consent', v); } catch (e) {}
      bar.hidden = true;
      if (v === 'yes') analytics.load();
    }
    $('[data-consent-yes]', bar).addEventListener('click', function () { choose('yes'); });
    $('[data-consent-no]', bar).addEventListener('click', function () { choose('no'); });
  }

  // Tıklama ölçümü: telefon, WhatsApp, form çağrıları (kişisel veri gönderilmez)
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('[data-track]');
    if (!a) return;
    analytics.track(a.getAttribute('data-track'), { link_location: a.getAttribute('data-loc') || '', page_type: root.getAttribute('data-page-type') || '' });
  });

  if (root.getAttribute('data-page-type') === 'service') {
    analytics.track('service_page_view', { service: root.getAttribute('data-page-key') || '' });
  }

  // ------------------------------------------------------------ menü
  var nav = $('[data-nav]');
  var menuBtn = $('[data-menu-btn]');
  function setMenu(open) {
    if (!nav || !menuBtn) return;
    if (open) {
      nav.setAttribute('data-open', ''); root.setAttribute('data-menu-open', '');
      // Telefon menüsünde hizmetler ilk açılışta açık gelir (en çok aranan bağlantılar bir dokunuş yakında olsun)
      $$('[data-mobil-acik][aria-expanded="false"]', nav).forEach(function (b) { b.removeAttribute('data-mobil-acik'); b.click(); });
    }
    else { nav.removeAttribute('data-open'); root.removeAttribute('data-menu-open'); }
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  }
  if (nav) {
    nav.addEventListener('click', function (ev) {
      var link = ev.target.closest && ev.target.closest('a');
      if (link) setMenu(false);
    });
  }

  $$('[data-sub-toggle]').forEach(function (btn) {
    var item = btn.parentElement;
    function setSub(open) {
      if (open) item.setAttribute('data-open', ''); else item.removeAttribute('data-open');
      btn.setAttribute('aria-expanded', String(open));
    }
    btn.addEventListener('click', function (ev) { ev.stopPropagation(); setSub(btn.getAttribute('aria-expanded') !== 'true'); });
    // Esc: panel, imleç üstünde olsa bile kapanır; imleç menüden çıkınca üzerine gelme yeniden çalışır
    item.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { setSub(false); item.setAttribute('data-sus', ''); btn.focus(); } });
    item.addEventListener('pointerleave', function () { item.removeAttribute('data-sus'); });
    document.addEventListener('click', function (ev) { if (!item.contains(ev.target)) setSub(false); });
    item.addEventListener('focusout', function (ev) {
      if (window.matchMedia('(min-width: 1100px)').matches && ev.relatedTarget && !item.contains(ev.relatedTarget)) setSub(false);
    });
  });

  // Menü: Hizmet Bölgeleri — ilçe açılınca mahalleleri servis kaydı bağlantısı olarak listele (bir kez).
  (function menuBolgeler() {
    var veriEl = $('[data-mbolge-veri]'), formA = $('[data-mbolge-form]');
    if (!veriEl || !formA) return;
    var veri; try { veri = JSON.parse(veriEl.textContent); } catch (e) { return; }
    var base = formA.getAttribute('href');
    $$('[data-mbolge-ilce]').forEach(function (det) {
      det.addEventListener('toggle', function () {
        if (det.open) {
          $$('[data-mbolge-ilce]').forEach(function (o) { if (o !== det) o.open = false; });
        }
        if (!det.open || det.getAttribute('data-dolu')) return;
        det.setAttribute('data-dolu', '');
        var box = det.querySelector('[data-mbolge-liste]'), ad = det.getAttribute('data-ad');
        (veri[det.getAttribute('data-mbolge-ilce')] || []).forEach(function (g, i, all) {
          if (all.length > 1) { var h = document.createElement('p'); h.className = 'mbolge__grp'; h.textContent = g[0]; box.appendChild(h); }
          var ul = document.createElement('ul'); ul.className = 'mbolge__ul';
          g[1].forEach(function (m) {
            var li = document.createElement('li'), a = document.createElement('a');
            a.href = base + '?ilce=' + encodeURIComponent(ad) + '&mahalle=' + encodeURIComponent(m);
            a.textContent = m;
            li.appendChild(a); ul.appendChild(li);
          });
          box.appendChild(ul);
        });
      });
    });
  })();

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && menuBtn && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth >= 1100) setMenu(false); });

  // ------------------------------------------------------------ servis kayıt formu (yalnızca WhatsApp)
  // Orijinal sitedeki gibi: form doğrulanır, "Yeni Servis Talebi" mesajı hazırlanır ve wa.me ile açılır.
  // Veriler hiçbir sunucuya gönderilmez. Fotoğraflar wa.me ile taşınamadığından sohbete eklenmesi istenir.
  var MAX_PHOTOS = 3;
  var MAX_PHOTO_BYTES = 5 * 1024 * 1024;

  function normalizePhone(raw) {
    var d = String(raw || '').replace(/\D/g, '');
    if (d.length === 12 && d.indexOf('90') === 0) d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
    return d;
  }
  function validPhone(raw) { var d = normalizePhone(raw); return d.length === 10 && /^[2-5]/.test(d); }
  function formatPhone(raw) {
    var d = normalizePhone(raw);
    if (d.length !== 10) return raw;
    return '0' + d.slice(0, 3) + ' ' + d.slice(3, 6) + ' ' + d.slice(6, 8) + ' ' + d.slice(8);
  }
  function clean(s) { return String(s || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/[ \t]+/g, ' ').trim(); }
  function trDate(iso) {
    if (!iso) return '';
    var p = iso.split('-');
    return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] : iso;
  }

  // Mahalle açılır listesi: "__diger" = "Mahallem listede yok" (ad, yandaki metin alanına yazılır)
  var MAHALLE_DIGER = '__diger', MODEL_DIGER = '__diger';
  function mahalleDegeri(form) {
    var sel = form.elements.mahalle; if (!sel) return '';
    if (sel.value === MAHALLE_DIGER) return clean(form.elements.mahalle_diger ? form.elements.mahalle_diger.value : '');
    return clean(sel.value);
  }

  var RULES = {
    ad: [function (v) { return v.length >= 3 && /\S\s+\S/.test(v); }, 'Adınızı ve soyadınızı yazın.'],
    telefon: [validPhone, 'Geçerli bir telefon numarası yazın (ör. 0535 721 21 90).'],
    ilce: [function (v) { return !!v; }, 'İlçenizi seçin.'],
    mahalle: [function (v) { return v.length >= 2; }, 'Mahallenizi yazın.'],
    adres: [function (v) { return v.length >= 5; }, 'Cadde/sokak, bina ve daire numarasını yazın.'],
    marka: [function (v) { return !!v; }, 'Kombi markasını seçin; bilmiyorsanız “Diğer” seçeneğini işaretleyin.'],
    ariza: [function (v) { return !!v; }, 'Arıza veya talep türünü seçin.'],
    foto: [null, ''],
    kvkk: [null, 'Devam etmek için KVKK: WhatsApp ile iletim onayını işaretleyin.'],
  };

  function photoError(input) {
    var files = input && input.files ? Array.prototype.slice.call(input.files) : [];
    if (files.length > MAX_PHOTOS) return 'En fazla ' + MAX_PHOTOS + ' fotoğraf seçebilirsiniz.';
    for (var i = 0; i < files.length; i++) {
      if (!/^image\//.test(files[i].type) && !/\.(jpe?g|png|webp|heic|heif)$/i.test(files[i].name)) return '“' + files[i].name + '” bir fotoğraf dosyası değil.';
      if (files[i].size > MAX_PHOTO_BYTES) return '“' + files[i].name + '” 5 MB’tan büyük. Daha küçük bir fotoğraf seçin.';
    }
    return '';
  }

  // Tek alanı doğrular; hata varsa {el,msg} döner
  function validateField(form, name) {
    var el = form.elements[name];
    if (!el) return null;
    var msg = '';
    if (name === 'kvkk') msg = el.checked ? '' : RULES.kvkk[1];
    else if (name === 'foto') msg = photoError(el);
    else if (name === 'mahalle') {
      var digerMi = el.value === MAHALLE_DIGER;
      msg = mahalleDegeri(form).length >= 2 ? '' : (digerMi ? 'Mahallenizin adını yazın.' : (form.elements.ilce && form.elements.ilce.value ? 'Listeden mahallenizi seçin.' : 'Önce ilçenizi, sonra mahallenizi seçin.'));
      if (digerMi && form.elements.mahalle_diger) {
        if (msg) form.elements.mahalle_diger.setAttribute('aria-invalid', 'true'); else form.elements.mahalle_diger.removeAttribute('aria-invalid');
        if (msg) { var e2 = document.getElementById(form.id + '-mahalle-err'); if (e2) { e2.textContent = msg; e2.hidden = false; } return { el: form.elements.mahalle_diger, msg: msg }; }
      }
    }
    else msg = RULES[name][0](clean(el.value)) ? '' : RULES[name][1];
    var errEl = document.getElementById(form.id + '-' + name + '-err');
    if (!msg) {
      el.removeAttribute('aria-invalid');
      if (errEl) { errEl.textContent = ''; errEl.hidden = true; }
      return null;
    }
    el.setAttribute('aria-invalid', 'true');
    if (errEl) { errEl.textContent = msg; errEl.hidden = false; }
    return { el: el, msg: msg };
  }
  function validate(form) { return Object.keys(RULES).map(function (n) { return validateField(form, n); }).filter(Boolean); }

  // Kapalı "Randevu zamanı, fotoğraf ve not" bölümündeki alan görünür olmalı
  function bolumuAc(el) { var d = el && el.closest && el.closest('details'); if (d) d.open = true; }
  // Alan, formun başka bir adımındaysa o adıma geçilir (adimlar.js)
  function gorunurYap(el) { bolumuAc(el); if (el && el.form && el.form._adimAc) el.form._adimAc(el); }

  function showSummary(form, errors) {
    var box = $('[data-error-summary]', form);
    if (!box) return;
    if (!errors.length) { box.hidden = true; box.innerHTML = ''; return; }
    box.innerHTML = '';
    var p = document.createElement('p');
    p.innerHTML = '<strong>Formda düzeltilmesi gereken ' + errors.length + ' alan var:</strong>';
    var ul = document.createElement('ul');
    errors.forEach(function (e) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + e.el.id;
      a.textContent = e.msg;
      a.addEventListener('click', function (ev) { ev.preventDefault(); gorunurYap(e.el); e.el.focus(); });
      bolumuAc(e.el);
      li.appendChild(a); ul.appendChild(li);
    });
    box.appendChild(p); box.appendChild(ul);
    gorunurYap(errors[0].el);
    box.hidden = false;
    box.focus();
  }

  function collect(form) {
    var d = {};
    ['ad', 'telefon', 'ilce', 'mahalle', 'adres', 'marka', 'model', 'kod', 'ariza', 'tarih', 'saat', 'aciklama'].forEach(function (n) {
      d[n] = form.elements[n] ? clean(form.elements[n].value) : '';
    });
    d.mahalle = mahalleDegeri(form);
    if (d.model === MODEL_DIGER) d.model = form.elements.model_diger ? clean(form.elements.model_diger.value) : '';
    d.telefon = formatPhone(d.telefon);
    var f = form.elements.foto;
    d.fotoSayisi = f && f.files ? f.files.length : 0;
    var pref = form.querySelector('input[name="iletisim"]:checked');
    d.iletisim = pref ? pref.value : '';
    d.kaynak = form.getAttribute('data-kaynak') || '';
    return d;
  }

  // Mesaj biçimi orijinal sitedekiyle aynıdır; yeni alanlar araya eklenmiştir.
  function waMessage(d) {
    var zaman = [trDate(d.tarih), d.saat].filter(Boolean).join(', ');
    return [
      'Yeni Servis Talebi',
      'Ad Soyad: ' + d.ad,
      'Telefon: ' + d.telefon,
      'İlçe: ' + d.ilce,
      'Mahalle: ' + d.mahalle,
      'Adres: ' + d.adres,
      'Marka: ' + d.marka,
      'Model: ' + (d.model || '-'),
      'Hata kodu: ' + (d.kod || '-'),
      'Talep: ' + d.ariza,
      'Tercih edilen zaman: ' + (zaman || 'Fark etmez'),
      'Fotoğraf: ' + (d.fotoSayisi ? d.fotoSayisi + ' adet (sohbete eklenecek)' : '-'),
      'Not: ' + (d.aciklama || '-'),
      'İletişim tercihi: ' + (d.iletisim || 'Fark etmez'),
    ].concat(d.kaynak ? ['Geldiği sayfa: ' + d.kaynak] : []).join('\n');
  }
  function waUrl(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }
  // WhatsApp'ı yeni sekmede açar; bu sayfadaki "mesajınız hazırlandı" kutusu ve fotoğraf yönlendirmesi yerinde kalır.
  // "noopener" özelliği verilirse window.open her zaman null döndürür ve sayfa da WhatsApp'a giderdi; bağ bu yüzden elle koparılır.
  function waAc(url) {
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (e) { /* başka kaynağa geçmiş */ } }
    else window.location.href = url; // açılır pencere engellendi: aynı sekmede aç
  }

  $$('[data-service-form]').forEach(function (form) {
    // Mahalle açılır listesi: ilçe seçilince o ilçenin mahalleleri listelenir (veri formun içinde JSON).
    (function () {
      var sel = form.querySelector('[data-mahalle-sec]'), veriEl = form.querySelector('[data-mahalle-veri]');
      var ilce = form.elements.ilce, digerAlan = form.querySelector('[data-mahalle-diger-alan]');
      var diger = form.elements.mahalle_diger;
      if (!sel || !veriEl || !ilce) return;
      var veri; try { veri = JSON.parse(veriEl.textContent); } catch (e) { return; }
      var secenek = function (v, t) { var o = document.createElement('option'); o.value = v; o.textContent = t; sel.appendChild(o); };
      var digerGoster = function () {
        if (!digerAlan) return;
        var acik = sel.value === MAHALLE_DIGER;
        digerAlan.hidden = !acik;
        if (diger) diger.required = acik;
      };
      var doldur = function () {
        var onceki = sel.value, liste = veri[ilce.value] || [];
        sel.textContent = '';
        secenek('', liste.length ? 'Mahallenizi seçin (' + liste.length + ' mahalle)' : 'Önce ilçenizi seçin');
        liste.forEach(function (m) { secenek(m, m); });
        if (liste.length) secenek(MAHALLE_DIGER, 'Mahallem listede yok');
        sel.value = (onceki === MAHALLE_DIGER || liste.indexOf(onceki) !== -1) ? onceki : '';
        digerGoster();
      };
      // Dışarıdan seçim (bağlantı, mahalle arama, dizin): listede yoksa "listede yok" + metin
      form._mahalleSec = function (il, m) {
        if (il) { for (var i = 0; i < ilce.options.length; i++) if (ilce.options[i].text === il || ilce.options[i].value === il) { ilce.selectedIndex = i; break; } }
        doldur();
        if (!m) return;
        m = String(m).slice(0, 80);
        if ((veri[ilce.value] || []).indexOf(m) !== -1) sel.value = m;
        else if (ilce.value) { sel.value = MAHALLE_DIGER; if (diger) diger.value = m; }
        digerGoster();
      };
      ilce.addEventListener('change', doldur);
      sel.addEventListener('change', function () {
        digerGoster();
        if (sel.value === MAHALLE_DIGER && diger) setTimeout(function () { diger.focus(); }, 0);
      });
      if (diger) diger.addEventListener('input', function () { if (sel.getAttribute('aria-invalid') === 'true' || diger.getAttribute('aria-invalid') === 'true') validateField(form, 'mahalle'); });
      doldur();
    })();
    var photoInput = form.elements.foto;
    var photoList = $('[data-photo-list]', form);
    var done = $('[data-done]', form);

    // Bugünden önceki tarihler seçilemez
    var dateEl = $('[data-min-today]', form);
    if (dateEl) {
      var t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
      dateEl.min = t.toISOString().slice(0, 10);
    }

    // URL ile ön doldurma: ?hizmet= (talep türü), ?konu= (not), ?ilce=, ?telefon= (hızlı talep kartı)
    try {
      var qs = new URLSearchParams(location.search);
      // Yedek: bazı gömülü önizlemeler sayfa geçişinde adres sorgusunu düşürür; mahalle bağlantısına
      // dokunulurken saklanan ilçe/mahalle burada kullanılır (tek seferlik).
      if (!qs.get('mahalle')) {
        try {
          var sk = JSON.parse(sessionStorage.getItem('servis-secim') || 'null');
          if (sk && sk.m && Date.now() - sk.t < 600000) { qs.set('ilce', sk.i); qs.set('mahalle', sk.m); }
        } catch (e) {}
      }
      try { sessionStorage.removeItem('servis-secim'); } catch (e) {}
      var setSel = function (name, val) {
        var el = form.elements[name]; if (!el || !val) return;
        for (var i = 0; i < el.options.length; i++) if (el.options[i].text === val || el.options[i].value === val) { el.selectedIndex = i; return; }
      };
      setSel('ariza', qs.get('hizmet'));
      setSel('ilce', qs.get('ilce'));
      setSel('marka', qs.get('marka'));
      if (form._mahalleSec) form._mahalleSec(null, qs.get('mahalle'));
      var bekleyenModel = qs.get('model');
      if (qs.get('telefon') && form.elements.telefon) form.elements.telefon.value = qs.get('telefon').slice(0, 20);
      var notlar = [];
      if (qs.get('konu')) notlar.push('Konu: ' + qs.get('konu').slice(0, 240));
      if (qs.get('kod') && form.elements.kod) form.elements.kod.value = qs.get('kod').slice(0, 12);
      if (notlar.length && form.elements.aciklama && !form.elements.aciklama.value) { form.elements.aciklama.value = notlar.join('\n'); bolumuAc(form.elements.aciklama); }
      if (qs.get('kod') && !qs.get('hizmet')) setSel('ariza', 'Kombi ekranında hata / arıza kodu var');
      // Geldiği sayfa: aynı sitedeki önceki sayfa (marka, model, fiyat teklifi vb.)
      var ref = document.referrer && new URL(document.referrer);
      if (ref && ref.origin === location.origin && ref.pathname !== location.pathname) form.setAttribute('data-kaynak', ref.pathname);
    } catch (e) { /* eski tarayıcılar */ }

    // Marka → kayıtlı model seçimi (veri ilk ihtiyaçta yüklenir); listede yoksa metin alanı
    var SM = null, yukleniyor = null;
    var mSel = $('[data-model-sec]', form), mAlan = $('[data-model-diger-alan]', form);
    var mDiger = form.elements.model_diger;
    function veri() {
      if (SM || yukleniyor) return yukleniyor || Promise.resolve(SM);
      yukleniyor = fetch((document.documentElement.getAttribute('data-kok') || '/') + 'servis-modelleri.json').then(function (r) { return r.json(); }).then(function (j) { SM = j; return j; }).catch(function () { SM = {}; return SM; });
      return yukleniyor;
    }
    function modelListesi() { return ((SM && SM[form.elements.marka.value]) || { modeller: [] }).modeller; }
    function modelDigerGoster() {
      if (!mAlan || !mSel) return;
      mAlan.hidden = mSel.value !== MODEL_DIGER;
    }
    function modelDoldur() {
      if (!mSel) return;
      var onceki = mSel.value, marka = form.elements.marka.value, liste = modelListesi();
      mSel.textContent = '';
      var ekle = function (v, t) { var o = document.createElement('option'); o.value = v; o.textContent = t; mSel.appendChild(o); };
      if (!marka) ekle('', 'Önce markanızı seçin');
      else if (!SM) ekle('', 'Modeller yükleniyor…');
      else ekle('', liste.length ? 'Model seçin (' + liste.length + ' kayıtlı model)' : 'Model seçin (opsiyonel)');
      var gruplar = SM && SM[marka] && SM[marka].gruplar;
      if (gruplar) gruplar.forEach(function (g) {
        var og = document.createElement('optgroup'); og.label = g[0];
        g[1].forEach(function (m) { var o = document.createElement('option'); o.value = m; o.textContent = m; og.appendChild(o); });
        mSel.appendChild(og);
      });
      else liste.forEach(function (m) { ekle(m, m); });
      if (marka && SM) ekle(MODEL_DIGER, 'Modelim listede yok');
      mSel.disabled = !marka;
      mSel.value = (onceki === MODEL_DIGER || liste.indexOf(onceki) !== -1) ? onceki : '';
      modelDigerGoster();
    }
    // Dışarıdan seçim (model bağlantısı): listede yoksa "listede yok" + metin
    form._modelSec = function (m) {
      if (!mSel) return Promise.resolve();
      return veri().then(function () {
        modelDoldur();
        if (!m || !form.elements.marka.value) return;
        m = String(m).slice(0, 80);
        if (modelListesi().indexOf(m) !== -1) mSel.value = m;
        else { mSel.value = MODEL_DIGER; if (mDiger) mDiger.value = m; }
        modelDigerGoster();
        form.dispatchEvent(new Event('change'));
      });
    };
    if (mSel && form.elements.marka) {
      form.elements.marka.addEventListener('focus', veri);
      form.elements.marka.addEventListener('change', function () { modelDoldur(); veri().then(modelDoldur); });
      mSel.addEventListener('change', function () {
        modelDigerGoster();
        if (mSel.value === MODEL_DIGER && mDiger) setTimeout(function () { mDiger.focus(); }, 0);
      });
      if (bekleyenModel) form._modelSec(bekleyenModel);
      else if (form.elements.marka.value) veri().then(modelDoldur);
    }

    // Mesaj önizlemesi
    var onizleme = $('[data-wa-onizleme]', form);
    if (onizleme) {
      var onizle = function () { onizleme.textContent = waMessage(collect(form)); };
      form.addEventListener('input', onizle); form.addEventListener('change', onizle); onizle();
    }

    // Alan bazında doğrulama: alan bırakıldığında ve hatalı alan düzeltilirken
    Object.keys(RULES).forEach(function (n) {
      var el = form.elements[n]; if (!el) return;
      el.addEventListener('blur', function () { if (n !== 'foto' && n !== 'kvkk' && clean(el.value)) validateField(form, n); });
      el.addEventListener(el.tagName === 'SELECT' || el.type === 'checkbox' || el.type === 'file' ? 'change' : 'input', function () {
        if (el.getAttribute('aria-invalid') === 'true' || n === 'foto') validateField(form, n);
      });
    });
    if (form.elements.telefon) form.elements.telefon.addEventListener('blur', function () {
      if (validPhone(this.value)) this.value = formatPhone(this.value);
    });

    // Fotoğraf önizlemesi
    if (photoInput && photoList) {
      photoInput.addEventListener('change', function () {
        photoList.innerHTML = '';
        var files = Array.prototype.slice.call(photoInput.files || []);
        files.slice(0, 6).forEach(function (f) {
          var li = document.createElement('li');
          // Küçük resim tuvale çizilir: sitenin güvenlik kuralı (CSP img-src) blob: adresli görsele izin vermez
          if (/^image\//.test(f.type) && window.createImageBitmap) {
            var tuval = document.createElement('canvas');
            tuval.width = tuval.height = 96; tuval.setAttribute('aria-hidden', 'true');
            li.appendChild(tuval);
            createImageBitmap(f).then(function (b) {
              var k = Math.min(b.width, b.height);
              tuval.getContext('2d').drawImage(b, (b.width - k) / 2, (b.height - k) / 2, k, k, 0, 0, 96, 96);
              if (b.close) b.close();
            }).catch(function () { tuval.remove(); });
          }
          var span = document.createElement('span');
          span.textContent = f.name + ' · ' + (f.size < 1e5 ? Math.max(1, Math.round(f.size / 1024)) + '\u00a0KB' : (f.size / 1048576).toFixed(1).replace('.', ',') + '\u00a0MB');
          li.appendChild(span);
          photoList.appendChild(li);
        });
        photoList.hidden = !files.length;
      });
    }

    // Adımlı form (adimlar.js) ve sayfadaki "servis kaydı" düğmeleri için
    form._oku = function () { return collect(form); };
    form._hatalar = function (kap) { return Object.keys(RULES).filter(function (n) { return form.elements[n] && kap.contains(form.elements[n]); }).map(function (n) { return validateField(form, n); }).filter(Boolean); };
    form._alanaGit = function (el) { gorunurYap(el); el.focus(); }; // kapalı bölümdeyse önce onu açar
    form._basla = function () { // ilk boş zorunlu alana gider
      var el = ['ad', 'telefon', 'ilce', 'mahalle', 'adres', 'marka', 'ariza', 'kvkk'].map(function (n) { return form.elements[n]; }).filter(function (x) { return x && (x.type === 'checkbox' ? !x.checked : !clean(x.value)); })[0];
      if (el) { gorunurYap(el); el.focus({ preventScroll: true }); }
    };

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (form._adimSonra && form._adimSonra()) return; // ara adımda Enter: sonraki adım
      // Spam tuzağı: gizli alan doluysa (bot) hiçbir şey gönderilmez
      if (form.elements.web && form.elements.web.value) return;
      var errors = validate(form);
      showSummary(form, errors);
      if (errors.length) return;
      var d = collect(form);
      var url = waUrl(waMessage(d));
      analytics.track('generate_lead', { method: 'whatsapp', service: d.ariza, district: d.ilce });
      waAc(url);
      if (done) {
        var again = $('[data-wa-again]', done); if (again) again.href = url;
        var help = $('[data-photo-help]', done);
        if (help) {
          help.hidden = !d.fotoSayisi;
          var shareBtn = $('[data-photo-share]', help);
          var files = photoInput && photoInput.files ? Array.prototype.slice.call(photoInput.files, 0, MAX_PHOTOS) : [];
          var canShare = false;
          try { canShare = !!(files.length && navigator.canShare && navigator.canShare({ files: files })); } catch (e) { canShare = false; }
          if (shareBtn) {
            shareBtn.hidden = !canShare;
            shareBtn.onclick = function () {
              navigator.share({ files: files, title: 'Servis talebi fotoğrafları', text: 'Servis talebi fotoğrafları — ' + d.ad + ', ' + d.telefon }).catch(function () {});
            };
          }
        }
        done.hidden = false;
        done.focus();
      }
    });
  });

  // İletişim formu (yalnızca WhatsApp): kısa genel mesaj
  $$('[data-contact-form]').forEach(function (form) {
    var rules = {
      ad: function (v) { return v.length >= 3 && /\S\s+\S/.test(v) ? '' : 'Adınızı ve soyadınızı yazın.'; },
      telefon: function (v) { return validPhone(v) ? '' : 'Geçerli bir telefon numarası yazın (ör. 0535 721 21 90).'; },
      mesaj: function (v) { return v.length >= 10 ? '' : 'Mesajınızı yazın (en az 10 karakter).'; },
      kvkk: function () { return form.elements.kvkk.checked ? '' : 'Devam etmek için KVKK: WhatsApp ile iletim onayını işaretleyin.'; },
    };
    function check(name) {
      var el = form.elements[name];
      var msg = rules[name](clean(el.value));
      var err = document.getElementById(form.id + '-' + name + '-err');
      if (msg) { el.setAttribute('aria-invalid', 'true'); if (err) { err.textContent = msg; err.hidden = false; } return { el: el, msg: msg }; }
      el.removeAttribute('aria-invalid'); if (err) { err.textContent = ''; err.hidden = true; }
      return null;
    }
    Object.keys(rules).forEach(function (n) {
      var el = form.elements[n];
      el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', function () { if (el.getAttribute('aria-invalid') === 'true') check(n); });
    });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var errors = Object.keys(rules).map(check).filter(Boolean);
      showSummary(form, errors);
      if (errors.length) return;
      var text = ['Yeni Mesaj', 'Ad Soyad: ' + clean(form.elements.ad.value), 'Telefon: ' + formatPhone(clean(form.elements.telefon.value)),
        'Konu: ' + clean(form.elements.konu.value), 'Mesaj: ' + clean(form.elements.mesaj.value)].join('\n');
      var url = waUrl(text);
      analytics.track('generate_lead', { method: 'whatsapp', form: 'iletisim' });
      waAc(url);
      var done = $('[data-done]', form); if (done) { done.hidden = false; done.focus(); }
    });
  });

  // Hızlı talep kartı (ana sayfa): hizmet ve ilçe seçimi WhatsApp mesajına eklenir (JS yoksa genel mesajla açılır)
  $$('[data-quick-form]').forEach(function (qf) {
    qf.addEventListener('submit', function (e) {
      var hz = $('[data-quick="hizmet"]', qf), il = $('[data-quick="ilce"]', qf);
      var text = 'Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum.\nHizmet: ' + (hz ? hz.value : '') + (il && il.value ? '\nİlçe: ' + il.value : '') + '\nServis talebi oluşturmak istiyorum.';
      e.preventDefault();
      analytics.track('generate_lead', { method: 'whatsapp', form: 'hizli-talep' });
      waAc(waUrl(text));
    });
  });

  // Ana sayfadaki form bölümü görünür olduğunda bir kez "form_open" (görüntüleme) olayı
  if ('IntersectionObserver' in window) {
    var formSec = $('#servis-kaydi');
    if (formSec) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { analytics.track('form_view', { page_type: root.getAttribute('data-page-type') || '' }); io.disconnect(); } });
      }, { threshold: 0.25 });
      io.observe(formSec);
    }
  }

  // ---------------------------------------------------------------- Arama (bilgi merkezi, blog)
  var trNorm = function (t) {
    return String(t || '').toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/i̇/g, 'i')
      .replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9.]+/g, ' ').trim();
  };
  var isPreview = root.getAttribute('data-env') === 'preview';
  var indexPromise = null;
  function loadIndex(link) {
    if (!indexPromise) {
      var url = link ? link.href : '/arama-dizini.json';
      indexPromise = fetch(url).then(function (r) { if (!r.ok) throw new Error('index'); return r.json(); }).then(function (list) {
        var base = url.replace(/arama-dizini\.json.*$/, '');
        return list.map(function (it) {
          var u = it.u;
          if (isPreview) {
            var parts = u.split('#');
            var path = parts[0].charAt(0) === '/' ? parts[0].slice(1) : parts[0];
            u = base + path + (path.slice(-1) === '/' || path === '' ? 'index.html' : '') + (parts[1] ? '#' + parts[1] : '');
          }
          return { t: it.t, d: it.d, u: u, c: it.c, n: trNorm(it.t), m: trNorm(it.d + ' ' + (it.k || '') + ' ' + it.c) };
        });
      });
    }
    return indexPromise;
  }
  function searchList(list, q, limit) {
    var nq = trNorm(q); if (nq.length < 2) return [];
    var words = nq.split(' ').filter(Boolean);
    var scored = [];
    list.forEach(function (it) {
      var s = 0;
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        if (it.n.indexOf(w) === 0) s += 6; else if (it.n.indexOf(' ' + w) > -1) s += 5; else if (it.n.indexOf(w) > -1) s += 3;
        else if (it.m.indexOf(w) > -1) s += 1; else { s = 0; break; }
      }
      if (s && it.n === nq) s += 10;
      if (s) scored.push([s, it]);
    });
    scored.sort(function (a, b) { return b[0] - a[0] || a[1].t.length - b[1].t.length; });
    return scored.slice(0, limit || 8).map(function (x) { return x[1]; });
  }
  var escH = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var itemHtml = function (it) { return '<a href="' + escH(it.u) + '"><em>' + escH(it.c) + '</em><strong>' + escH(it.t) + '</strong><span>' + escH(it.d) + '</span></a>'; };

  $$('[data-search]').forEach(function (form) {
    var scope = form.getAttribute('data-search');
    var input = $('[data-search-input]', form);
    var box = $('[data-search-results]', form);
    var link = $('[data-search-index]', form);
    if (!input) return;

    // Sözlük: terimleri süz
    if (scope === 'sozluk') {
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      input.addEventListener('input', function () {
        var q = trNorm(input.value);
        $$('[data-term]').forEach(function (el) { el.hidden = !!q && trNorm(el.textContent).indexOf(q) === -1; });
      });
      return;
    }
    // Arama sayfası: sonuçları sayfada listele
    if (scope === 'sayfa') {
      var listEl = $('[data-search-list]'); var status = $('[data-search-status]'); var bos = $('[data-search-bos]');
      var run = function () {
        var q = input.value.trim();
        if (q.length < 2) { listEl.innerHTML = ''; status.textContent = ''; bos.hidden = false; return; }
        loadIndex(link).then(function (list) {
          var res = searchList(list, q, 40);
          bos.hidden = res.length > 0;
          status.textContent = res.length ? '“' + q + '” için ' + res.length + ' sonuç' : '“' + q + '” için sonuç bulunamadı. Daha kısa veya farklı bir kelime deneyin.';
          listEl.innerHTML = res.map(function (it) { return '<li>' + itemHtml(it) + '</li>'; }).join('');
        }).catch(function () { status.textContent = 'Arama dizini yüklenemedi. Sayfayı yenileyip tekrar deneyin.'; });
      };
      var qs = new URLSearchParams(location.search).get('q'); if (qs) input.value = qs;
      form.addEventListener('submit', function (e) { e.preventDefault(); run(); if (history.replaceState) history.replaceState(null, '', '?q=' + encodeURIComponent(input.value.trim())); });
      input.addEventListener('input', run); run();
      return;
    }
    // Açılır öneri kutusu
    var active = -1, current = [];
    var close = function () { box.hidden = true; active = -1; input.setAttribute('aria-expanded', 'false'); };
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-expanded', 'false');
    box.setAttribute('role', 'listbox'); box.id = box.id || (input.id + '-sonuc'); input.setAttribute('aria-controls', box.id);
    var render = function () {
      var q = input.value.trim();
      if (q.length < 2) { close(); return; }
      loadIndex(link).then(function (list) {
        current = searchList(scope === 'blog' ? list.filter(function (it) { return it.c === 'Blog'; }) : list, q, 8);
        box.innerHTML = current.length ? current.map(itemHtml).join('') : '<p class="search__empty">Sonuç bulunamadı. Enter ile tüm sonuçları görebilirsiniz.</p>';
        $$('a', box).forEach(function (a, i) { a.setAttribute('role', 'option'); a.id = box.id + '-' + i; });
        box.hidden = false; active = -1; input.setAttribute('aria-expanded', 'true');
      }).catch(function () { box.innerHTML = '<p class="search__empty">Arama şu anda kullanılamıyor.</p>'; box.hidden = false; });
    };
    input.addEventListener('input', render);
    input.addEventListener('focus', function () { loadIndex(link).catch(function () {}); if (input.value.trim().length > 1) render(); });
    input.addEventListener('keydown', function (e) {
      var opts = $$('a', box);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (box.hidden || !opts.length) return; e.preventDefault();
        active = (active + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
        opts.forEach(function (a, i) { a.setAttribute('aria-selected', i === active ? 'true' : 'false'); });
        input.setAttribute('aria-activedescendant', opts[active].id);
      } else if (e.key === 'Escape') { close(); }
      else if (e.key === 'Enter' && active > -1 && opts[active]) { e.preventDefault(); location.href = opts[active].href; }
    });
    document.addEventListener('click', function (e) { if (!form.contains(e.target)) close(); });
    form.addEventListener('submit', function (e) {
      if (current.length === 1) { e.preventDefault(); location.href = $('a', box).href; return; }
      analytics.track('search', { search_term: input.value.trim().slice(0, 60) });
    });
  });


  // ---------------------------------------------------------------- Kaydırınca üst menü: önce gölge, sonra tek satıra daralma
  (function ustMenu() {
    var header = $('[data-header]');
    if (header) {
      var onScroll = function () {
        var y = window.scrollY;
        header.classList.toggle('is-scrolled', y > 8);
        header.classList.toggle('is-dar', y > 112);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      // İlk değer ilk boyamadan sonra okunur: scrollY okuması açılışta sayfa yerleşimini zorlar
      requestAnimationFrame(onScroll);
    }
  })();

  // ---------------------------------------------------------------- Telefonda yazı yazılırken sabit çubuk gizlenir (klavyenin üstünde alanı örtmesin)
  (function () {
    var cubuk = $('.action-bar');
    if (!cubuk) return;
    document.addEventListener('focusin', function (e) {
      var a = e.target;
      cubuk.classList.toggle('action-bar--gizli', !!(a.form && a.matches('textarea, input:not([type="checkbox"]):not([type="radio"]):not([type="file"])')));
    });
    document.addEventListener('focusout', function () { cubuk.classList.remove('action-bar--gizli'); });
  })();

  // ---------------------------------------------------------------- Yana taşan alanlar klavyeyle de kaydırılır: yalnızca gerçekten taşıyorsa sekme sırasına girer
  if ('ResizeObserver' in window) {
    var tasma = new ResizeObserver(function (l) {
      l.forEach(function (g) {
        var el = g.target;
        if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) el.tabIndex = 0;
        else el.removeAttribute('tabindex');
      });
    });
    $$('.table-wrap, .table-scroll, .sahaic__foto, [data-wa-onizleme]').forEach(function (el) { tasma.observe(el); });
  }

  // ---------------------------------------------------------------- Kartlarda fareyi izleyen 3D eğim
  // Yalnızca fareli cihazlarda ve hareket azaltma tercihi yoksa çalışır.
  (function egim() {
    var mm = window.matchMedia;
    if (!mm || !mm('(hover: hover) and (pointer: fine)').matches || mm('(prefers-reduced-motion: reduce)').matches) return;
    var aktif = null, kare = 0, son = null;
    function uygula() {
      kare = 0;
      if (!aktif || !son) return;
      var r = aktif.getBoundingClientRect();
      aktif.style.setProperty('--rx', ((0.5 - (son.clientY - r.top) / r.height) * 8).toFixed(2) + 'deg');
      aktif.style.setProperty('--ry', (((son.clientX - r.left) / r.width - 0.5) * 8).toFixed(2) + 'deg');
    }
    function birak() {
      if (!aktif) return;
      aktif.classList.remove('is-egik'); aktif.style.removeProperty('--rx'); aktif.style.removeProperty('--ry');
      aktif = null;
    }
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest && e.target.closest('.feature, .k3, .ilkart, .maketfig__kutu, .hat__gorsel, .ust--makro .ust__img, .ust--esya .ust__img');
      if (el !== aktif) { birak(); aktif = el; if (aktif) aktif.classList.add('is-egik'); }
      son = e;
      if (aktif && !kare) kare = requestAnimationFrame(uygula);
    }, { passive: true });
    document.addEventListener('pointerleave', birak);
  })();

  // Türkçe harf duyarsız karşılaştırma (mahalle ve SSS aramaları)
  var trFold = function (v) { return v.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i'); };

  // İlçe sayfası: mahalle arama
  $$('[data-mahalle]').forEach(function (box) {
    var input = box.querySelector('[data-mahalle-input]'), empty = box.querySelector('[data-mahalle-empty]');
    if (!input) return;
    var norm = trFold;
    // Uzun listede ilk satırlar görünür; düğme ya da arama tamamını açar (JS yoksa liste zaten açıktır)
    var hepsi = box.querySelectorAll('.mahalle__list li'), ILK = 24, ac = null;
    if (hepsi.length > ILK * 1.5) {
      hepsi.forEach(function (li, i) { if (i >= ILK) li.setAttribute('data-fazla', ''); });
      box.querySelectorAll('.mahalle__grp').forEach(function (g) { if (!g.querySelector('li:not([data-fazla])')) g.setAttribute('data-fazla', ''); });
      ac = document.createElement('button');
      ac.type = 'button'; ac.className = 'btn btn--outline mahalle__ac'; ac.textContent = 'Tümünü göster (' + hepsi.length + ')';
      var son = box.querySelectorAll('.mahalle__grp'); son[son.length - 1].after(ac);
      box.classList.add('mahalle--kisa');
      ac.addEventListener('click', function () {
        var ilk = box.querySelector('li[data-fazla] a');
        box.classList.remove('mahalle--kisa'); ac.remove(); ac = null;
        if (ilk) ilk.focus({ preventScroll: true });
      });
    }
    input.addEventListener('input', function () {
      var q = norm(input.value.trim()), shown = 0;
      if (ac) { box.classList.toggle('mahalle--kisa', !q); ac.hidden = !!q; }
      box.querySelectorAll('.mahalle__list li').forEach(function (li) { var ok = !q || norm(li.textContent).indexOf(q) !== -1; li.hidden = !ok; if (ok) shown++; });
      box.querySelectorAll('.mahalle__grp').forEach(function (g) { g.hidden = !g.querySelector('li:not([hidden])'); });
      if (empty) empty.hidden = shown > 0;
    });
  });

  // Mahalle bağlantılarına dokunulduğunda seçim saklanır (servis kaydı sayfası sorgu düşerse buradan doldurur).
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="mahalle="]');
    if (!a || (a.closest('.mdizin, .mfind') && document.getElementById('servis-formu'))) return;
    try {
      var u = new URL(a.getAttribute('href'), location.href);
      if (u.searchParams.get('mahalle')) sessionStorage.setItem('servis-secim', JSON.stringify({ i: u.searchParams.get('ilce') || '', m: u.searchParams.get('mahalle'), t: Date.now() }));
    } catch (er) {}
  }, true);

  // İlçe ilçe mahalle dizini: sayfada servis formu varsa mahalleye dokununca form doldurulur ve forma kaydırılır;
  // yoksa bağlantı servis kaydı sayfasını ?ilce=&mahalle= ile açar.
  (function mahalleDizini() {
    var form = document.getElementById('servis-formu');
    if (!form || !form.elements.ilce || !form.elements.mahalle) return;
    $$('.mdizin').forEach(function (box) {
      box.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('.mdizin__ul a');
        if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (er) { return; }
        var ilce = u.searchParams.get('ilce'), m = u.searchParams.get('mahalle');
        if (!ilce || !m) return;
        e.preventDefault();
        form.elements.ilce.value = ilce;
        if (form._mahalleSec) form._mahalleSec(null, m); else form.elements.mahalle.value = m;
        ['ilce', 'mahalle'].forEach(function (n) {
          ['input', 'change'].forEach(function (t) { form.elements[n].dispatchEvent(new Event(t, { bubbles: true })); });
        });
        form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        setTimeout(form._basla, 450);
      });
    });
  })();

  // Ana sayfa: "Mahallenizi arayın". Sonuç seçilince sayfadaki servis formu ilçe ve mahalleyle dolar;
  // form yoksa servis kaydı sayfası ?ilce=&mahalle= ile açılır.
  (function mahalleFinder() {
    var box = $('[data-mfind]');
    if (!box) return;
    var input = $('[data-mfind-input]', box), list = $('[data-mfind-list]', box), status = $('[data-mfind-status]', box);
    var formLink = $('[data-mfind-form]', box), dataEl = $('[data-mfind-data]', box);
    var data;
    try { data = JSON.parse(dataEl.textContent); } catch (e) { return; }
    var ilceHref = {};
    $$('[data-mfind-ilce]', box).forEach(function (a) { ilceHref[a.getAttribute('data-mfind-ilce')] = a.getAttribute('href'); });
    var all = [];
    data.forEach(function (d) { d[2].forEach(function (m) { all.push({ m: m, ilce: d[0], slug: d[1], n: trFold(m) }); }); });
    var form = document.getElementById('servis-formu');
    var formBase = formLink.getAttribute('href');

    function fill(hit) {
      if (!form || !form.elements.ilce || !form.elements.mahalle) return false;
      form.elements.ilce.value = hit.ilce;
      if (form._mahalleSec) form._mahalleSec(null, hit.m); else form.elements.mahalle.value = hit.m;
      ['ilce', 'mahalle'].forEach(function (n) {
        ['input', 'change'].forEach(function (t) { form.elements[n].dispatchEvent(new Event(t, { bubbles: true })); });
      });
      form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      setTimeout(form._basla, 450);
      status.textContent = hit.m + ' (' + hit.ilce + ') servis kaydı formuna yazıldı.';
      return true;
    }

    function render() {
      var q = trFold(input.value.trim());
      list.textContent = '';
      if (q.length < 2) { status.textContent = ''; return; }
      var hits = all.filter(function (h) { return h.n.indexOf(q) !== -1; });
      hits.sort(function (a, b) { return (b.n.indexOf(q) === 0) - (a.n.indexOf(q) === 0) || a.m.localeCompare(b.m, 'tr'); });
      status.textContent = hits.length ? hits.length + ' mahalle bulundu' + (hits.length > 6 ? ', ilk 6 tanesi gösteriliyor.' : '.') : 'Bu adla bir mahalle bulamadık. Mahallenizi servis kaydı formuna kendiniz yazabilirsiniz.';
      hits.slice(0, 6).forEach(function (h) {
        var li = document.createElement('li');
        var go = document.createElement('a');
        go.className = 'mfind__go';
        go.href = formBase + '?ilce=' + encodeURIComponent(h.ilce) + '&mahalle=' + encodeURIComponent(h.m);
        var name = document.createElement('strong'); name.textContent = h.m;
        var where = document.createElement('span'); where.textContent = h.ilce;
        var act = document.createElement('em'); act.textContent = 'Forma yaz';
        go.appendChild(name); go.appendChild(where); go.appendChild(act);
        go.addEventListener('click', function (e) { if (fill(h)) e.preventDefault(); });
        li.appendChild(go);
        if (ilceHref[h.slug]) {
          var more = document.createElement('a');
          more.className = 'mfind__ilce';
          more.href = ilceHref[h.slug];
          more.textContent = h.ilce + ' sayfası';
          li.appendChild(more);
        }
        list.appendChild(li);
      });
    }
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var first = $('.mfind__go', list);
      if (first) { e.preventDefault(); first.click(); }
    });
  })();

  // SSS merkezi: sorularda arama (soru ve cevap metninde); eşleşmeyen sorular ve boş gruplar gizlenir
  (function faqSearch() {
    var input = $('[data-faq-input]'), hub = $('[data-faqhub]');
    if (!input || !hub) return;
    var empty = $('[data-faq-empty]', hub);
    var items = $$('.faq__item', hub).map(function (d) { return { el: d, text: trFold(d.textContent) }; });
    var initial = items.map(function (it) { return it.el.open; });
    var timer;
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var q = trFold(input.value.trim()), first = null, shown = 0;
        items.forEach(function (it, k) {
          var ok = !q || q.split(/\s+/).every(function (w) { return it.text.indexOf(w) !== -1; });
          it.el.hidden = !ok;
          if (ok) { shown++; if (!first) first = it.el; }
          it.el.open = q ? false : initial[k];
        });
        if (q && first) first.open = true;
        $$('.faqhub__group', hub).forEach(function (g) { g.hidden = !g.querySelector('.faq__item:not([hidden])'); });
        if (empty) empty.hidden = shown > 0;
      }, 120);
    });
  })();

  // Alt bilgi: telefonda bağlantı grupları kapalı başlar (geniş ekranda her zaman açık)
  if (window.matchMedia && window.matchMedia('(max-width: 719px)').matches) {
    $$('.footer__acc').forEach(function (d) { d.removeAttribute('open'); });
  }

  // Ana sayfa “Rakamlarla” bandı: görünür olunca sıfırdan son değere sayar (HTML'de son değer yazılıdır)
  (function facts() {
    var list = $('[data-facts]');
    if (!list || !('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var nums = $$('[data-count]', list);
    var fmt = function (n) { return String(n); };
    // Kartlar 3D dönerek açılır
    list.classList.add('is-3d');
    $$('li', list).forEach(function (li, i) { li.style.setProperty('--i', i); });
    var io = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      io.disconnect();
      list.classList.add('is-acik');
      var t0 = null, dur = 1200;
      var step = function (t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(1 - k, 3);
        nums.forEach(function (el) { el.textContent = fmt(Math.round(+el.getAttribute('data-count') * ease)); });
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(list);
  })();

  // Uzun yazılarda okuma ilerleme çubuğu (blog ve bilgi merkezi)
  (function readbar() {
    var art = $('[data-progress]');
    if (!art) return;
    var bar = document.createElement('div');
    bar.className = 'readbar'; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var ticking = false;
    var update = function () {
      ticking = false;
      var r = art.getBoundingClientRect(), total = r.height - window.innerHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    requestAnimationFrame(update);
  })();

  // Model kataloğu (/kombiler/): markaya dokununca yalnız o markanın modelleri; arama bütün markalarda süzer
  (function () {
    var f = $('[data-model-ara]'); if (!f) return;
    var input = $('input', f), bos = $('[data-model-bos]'), nav = $('[data-model-marka]'), gruplar = $$('.modelgrup'), secili = gruplar[0].id;
    function goster(id) {
      if (id !== undefined) secili = id;
      gruplar.forEach(function (g) { g.hidden = !!secili && g.id !== secili; });
      $$('a', nav).forEach(function (a) { var bu = a.hasAttribute('data-model-hepsi') ? '' : a.hash.slice(1); if (bu === secili) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    }
    function adres() { var id = decodeURIComponent(location.hash.slice(1)); return id === 'tum-modeller' ? '' : gruplar.some(function (g) { return g.id === id; }) ? id : undefined; }
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    input.addEventListener('input', function () {
      var q = trNorm(input.value), n = 0;
      $$('[data-model]').forEach(function (li) { var ok = !q || trNorm(li.getAttribute('data-model')).indexOf(q) > -1; li.hidden = !ok; if (ok) n++; });
      $$('[data-model-alt]').concat(gruplar).forEach(function (g) { g.hidden = !$$('[data-model]', g).some(function (li) { return !li.hidden; }); });
      if (bos) bos.hidden = n > 0;
      if (!q) goster(); else $$('[aria-current]', nav).forEach(function (a) { a.removeAttribute('aria-current'); });
    });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      e.preventDefault(); history.replaceState(null, '', a.hash);
      if (input.value) { input.value = ''; $$('[data-model], [data-model-alt]').forEach(function (x) { x.hidden = false; }); if (bos) bos.hidden = true; }
      goster(adres()); nav.classList.add('is-secildi');
    });
    window.addEventListener('hashchange', function () { var id = adres(); if (id !== undefined) goster(id); });
    goster(adres()); if (adres()) nav.scrollIntoView();
  })();

  // Arıza bulucu: belirti grubu seçilince yalnızca o grubun seçenekleri görünür.
  (function () {
    var kutu = document.querySelector('[data-tani]');
    if (!kutu) return;
    var gruplar = kutu.querySelectorAll('[data-tani-grup]');
    var paneller = kutu.querySelectorAll('[data-tani-panel]');
    kutu.classList.add('tani--js');
    for (var i = 0; i < paneller.length; i++) paneller[i].hidden = true;
    function sec(a, odak) {
      var id = a.getAttribute('href').slice(1);
      for (var j = 0; j < gruplar.length; j++) gruplar[j].setAttribute('aria-expanded', gruplar[j] === a ? 'true' : 'false');
      for (var k = 0; k < paneller.length; k++) paneller[k].hidden = paneller[k].id !== id;
      var p = document.getElementById(id);
      if (odak && p) { p.focus({ preventScroll: true }); p.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }); }
      if (window.gtag) try { window.gtag('event', 'ariza_bulucu', { grup: a.getAttribute('data-tani-grup') }); } catch (e) { /* yok */ }
    }
    for (var g = 0; g < gruplar.length; g++) {
      gruplar[g].setAttribute('aria-expanded', 'false');
      gruplar[g].setAttribute('aria-controls', gruplar[g].getAttribute('href').slice(1));
      gruplar[g].addEventListener('click', function (e) { e.preventDefault(); sec(this, true); });
    }
    // #tani-<grup> bağlantısıyla gelinirse o grup açık başlar.
    var ilk = location.hash && kutu.querySelector('[data-tani-grup][href="' + location.hash.replace(/"/g, '') + '"]');
    if (ilk) sec(ilk, true);
  })();

  // Bakım hatırlatıcısı: tarih yalnızca burada hesaplanır; hiçbir yere gönderilmez.
  (function () {
    var kutu = document.querySelector('[data-hatirlat]');
    if (!kutu) return;
    var f = kutu.querySelector('[data-hatirlat-form]');
    var sonuc = kutu.querySelector('[data-hatirlat-sonuc]');
    var google = kutu.querySelector('[data-hatirlat-google]');
    var randevu = kutu.querySelector('[data-hatirlat-randevu]');
    var AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    var bugun = new Date();
    for (var y = bugun.getFullYear(); y >= bugun.getFullYear() - 4; y--) {
      var o = document.createElement('option'); o.value = y; o.textContent = y; f.yil.appendChild(o);
    }
    f.ay.value = String(bugun.getMonth());
    var tel = kutu.getAttribute('data-tel') || '';
    var url = kutu.getAttribute('data-url') || '';
    var iki = function (n) { return (n < 10 ? '0' : '') + n; };
    var gun = function (d) { return d.getFullYear() + iki(d.getMonth() + 1) + iki(d.getDate()); };
    function hesapla() {
      var son = new Date(+f.yil.value, +f.ay.value, 1);
      var sonraki = new Date(son.getFullYear() + 1, son.getMonth(), 1);
      var buAy = new Date(bugun.getFullYear(), bugun.getMonth(), 1);
      // Bir yıldan uzun süre geçtiyse hatırlatma gelecek ayın başına kurulur.
      var gecti = sonraki < buAy;
      var hedef = gecti ? new Date(bugun.getFullYear(), bugun.getMonth() + 1, 1) : sonraki;
      return { son: son, sonraki: sonraki, hedef: hedef, gecti: gecti, gelecek: son > buAy };
    }
    function metin(h) {
      return 'Son bakım: ' + AY[h.son.getMonth()] + ' ' + h.son.getFullYear() + '. Yıllık kombi bakımı zamanı.\nRandevu için Kombi 7/24 Ankara: ' + tel + '\n' + url;
    }
    function guncelle() {
      var h = hesapla();
      var ad = AY[h.hedef.getMonth()] + ' ' + h.hedef.getFullYear();
      sonuc.textContent = '';
      var b = document.createElement('strong');
      if (h.gelecek) {
        b.textContent = 'Seçtiğiniz ay henüz gelmedi.';
        sonuc.appendChild(b);
        sonuc.appendChild(document.createTextNode(' Son bakımın yapıldığı ayı seçin.'));
      } else if (h.gecti) {
        b.textContent = 'Son bakımın üzerinden bir yıldan fazla geçmiş.';
        sonuc.appendChild(b);
        sonuc.appendChild(document.createTextNode(' Bakım zamanı gelmiş görünüyor. Hatırlatmayı ' + ad + ' başına kurarız; isterseniz hemen randevu isteyebilirsiniz.'));
      } else {
        b.textContent = 'Sonraki bakım: ' + ad;
        sonuc.appendChild(b);
        sonuc.appendChild(document.createTextNode(' (son bakımdan bir yıl sonra).'));
      }
      randevu.hidden = !h.gecti;
      var tekrar = f.tekrar.checked;
      var bitis = new Date(h.hedef.getFullYear(), h.hedef.getMonth(), 2);
      google.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Kombi bakımı zamanı') +
        '&dates=' + gun(h.hedef) + '/' + gun(bitis) + '&details=' + encodeURIComponent(metin(h)) + (tekrar ? '&recur=' + encodeURIComponent('RRULE:FREQ=YEARLY') : '');
      kutu.querySelector('[data-hatirlat-ics]').disabled = h.gelecek;
      google.setAttribute('aria-disabled', h.gelecek ? 'true' : 'false');
      return h;
    }
    function ics() {
      var h = guncelle();
      if (h.gelecek) return;
      var kac = function (s) { return s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); };
      var simdi = new Date();
      var damga = simdi.getUTCFullYear() + iki(simdi.getUTCMonth() + 1) + iki(simdi.getUTCDate()) + 'T' + iki(simdi.getUTCHours()) + iki(simdi.getUTCMinutes()) + '00Z';
      var satir = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kombi 7/24 Ankara//Bakim hatirlatma//TR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        'UID:bakim-' + gun(h.hedef) + '-' + simdi.getTime() + '@kombi724ankara.com',
        'DTSTAMP:' + damga,
        'DTSTART;VALUE=DATE:' + gun(h.hedef),
        'DTEND;VALUE=DATE:' + gun(new Date(h.hedef.getFullYear(), h.hedef.getMonth(), h.hedef.getDate() + 1)),
        f.tekrar.checked ? 'RRULE:FREQ=YEARLY' : '',
        'SUMMARY:' + kac('Kombi bakımı zamanı'),
        'DESCRIPTION:' + kac(metin(h)),
        'URL:' + url,
        'TRANSP:TRANSPARENT',
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + kac('Kombi bakımı zamanı'), 'TRIGGER;RELATED=START:PT10H', 'END:VALARM',
        'END:VEVENT', 'END:VCALENDAR'
      ].filter(Boolean).map(function (l) {
        // RFC 5545: 75 baytı aşan satırlar katlanır (UTF-8 karakterler bölünmeden).
        var out = '', n = 0;
        for (var i = 0; i < l.length; i++) {
          var c = l[i], b = encodeURIComponent(c).replace(/%../g, 'x').length;
          if (n + b > 73) { out += '\r\n '; n = 1; }
          out += c; n += b;
        }
        return out;
      }).join('\r\n') + '\r\n';
      var blob = new Blob([satir], { type: 'text/calendar;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'kombi-bakim-hatirlatma.ics';
      document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      if (window.gtag) try { window.gtag('event', 'bakim_hatirlatma', { yontem: 'ics' }); } catch (e) { /* yok */ }
    }
    f.addEventListener('change', guncelle);
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    kutu.querySelector('[data-hatirlat-ics]').addEventListener('click', ics);
    google.addEventListener('click', function (e) {
      if (google.getAttribute('aria-disabled') === 'true') { e.preventDefault(); return; }
      if (window.gtag) try { window.gtag('event', 'bakim_hatirlatma', { yontem: 'google' }); } catch (er) { /* yok */ }
    });
    guncelle();
    kutu.hidden = false;
  })();

  // Saha videoları: görünür olunca sessiz ve döngüde oynar, görünmez olunca durur. Hareket azaltma tercihinde
  // kendiliğinden oynamaz (denetimler görünür, kullanıcı başlatır).
  (() => {
    const vids = document.querySelectorAll('video[data-oto]');
    if (!vids.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: 0.35 });
    vids.forEach((v) => io.observe(v));
  })();

  setupConsent();

  // ---------------------------------------------------------------- Betik yüklenmeden yazılan ya da geri dönünce tarayıcının doldurduğu arama metni de işlenir
  $$('input[type="search"]').forEach(function (i) {
    if (i.value && (i === document.activeElement || i.getAttribute('role') !== 'combobox')) i.dispatchEvent(new Event('input', { bubbles: true }));
  });
})();

// Google Haritalar: yalnızca ziyaretçi isteyince yüklenir
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-harita-ac]');
  if (!b) return;
  var k = b.closest('[data-harita]');
  var f = document.createElement('iframe');
  f.className = 'mapbox__frame'; f.src = k.getAttribute('data-harita'); f.title = 'Kombi 7/24 Ankara konumu – Google Haritalar';
  f.referrerPolicy = 'no-referrer-when-downgrade'; f.allowFullscreen = true;
  k.replaceWith(f);
});

// Sahadan gerçek kareler: fotoğrafa dokununca kırpılmamış büyük hâli pencerede açılır (JS yoksa bağlantı resmi açar)
(function () {
  var dlg = document.querySelector('[data-buyut-pencere]');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  var yazi = dlg.querySelector('[data-buyut-yazi]'), im = null;
  var linkler = [].slice.call(document.querySelectorAll('[data-buyut]')), son = null;
  linkler.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault(); son = a;
      var k = a.querySelector('img'), cap = a.closest('figure').querySelector('figcaption');
      if (im) im.remove();
      im = document.createElement('img'); im.decoding = 'async';
      im.width = +a.getAttribute('data-w'); im.height = +a.getAttribute('data-h');
      im.src = a.getAttribute('href'); im.alt = k ? k.alt : '';
      yazi.textContent = cap ? cap.textContent : '';
      dlg.querySelector('[data-buyut-fig]').insertBefore(im, yazi);
      dlg.showModal();
    });
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', function () { if (son) son.focus(); });
})();
