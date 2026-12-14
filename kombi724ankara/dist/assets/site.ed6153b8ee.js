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
    if (open) { nav.setAttribute('data-open', ''); root.setAttribute('data-menu-open', ''); }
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
    item.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { setSub(false); btn.focus(); } });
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
      a.addEventListener('click', function (ev) { ev.preventDefault(); e.el.focus(); });
      li.appendChild(a); ul.appendChild(li);
    });
    box.appendChild(p); box.appendChild(ul);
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
      if (notlar.length && form.elements.aciklama && !form.elements.aciklama.value) form.elements.aciklama.value = notlar.join('\n');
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
          if (/^image\//.test(f.type) && window.URL && URL.createObjectURL) {
            var im = document.createElement('img');
            im.alt = ''; im.src = URL.createObjectURL(f);
            im.onload = function () { URL.revokeObjectURL(im.src); };
            li.appendChild(im);
          }
          var span = document.createElement('span');
          span.textContent = f.name + ' · ' + (f.size / 1048576).toFixed(1).replace('.', ',') + ' MB';
          li.appendChild(span);
          photoList.appendChild(li);
        });
        photoList.hidden = !files.length;
      });
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      // Spam tuzağı: gizli alan doluysa (bot) hiçbir şey gönderilmez
      if (form.elements.web && form.elements.web.value) return;
      var errors = validate(form);
      showSummary(form, errors);
      if (errors.length) return;
      var d = collect(form);
      var url = waUrl(waMessage(d));
      analytics.track('generate_lead', { method: 'whatsapp', service: d.ariza, district: d.ilce });
      var w = window.open(url, '_blank', 'noopener');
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
      // Açılır pencere engellendiyse aynı sekmede aç
      if (!w) window.location.href = url;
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
      var w = window.open(url, '_blank', 'noopener');
      var done = $('[data-done]', form); if (done) { done.hidden = false; done.focus(); }
      if (!w) window.location.href = url;
    });
  });

  // Hızlı talep kartı (ana sayfa): hizmet ve ilçe seçimi WhatsApp mesajına eklenir (JS yoksa genel mesajla açılır)
  $$('[data-quick-form]').forEach(function (qf) {
    qf.addEventListener('submit', function (e) {
      var hz = $('[data-quick="hizmet"]', qf), il = $('[data-quick="ilce"]', qf);
      var text = 'Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum.\nHizmet: ' + (hz ? hz.value : '') + (il && il.value ? '\nİlçe: ' + il.value : '') + '\nServis talebi oluşturmak istiyorum.';
      e.preventDefault();
      analytics.track('generate_lead', { method: 'whatsapp', form: 'hizli-talep' });
      var url = waUrl(text); var w = window.open(url, '_blank', 'noopener'); if (!w) window.location.href = url;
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
            if (path === '') path = 'ana-sayfa/';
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
      var listEl = $('[data-search-list]'); var status = $('[data-search-status]');
      var run = function () {
        var q = input.value.trim();
        if (q.length < 2) { listEl.innerHTML = ''; status.textContent = 'Aramak istediğiniz kelimeyi yukarıya yazın.'; return; }
        loadIndex(link).then(function (list) {
          var res = searchList(list, q, 40);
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


  // ---------------------------------------------------------------- Hareket: kaydırınca beliren bölümler ve başlık gölgesi
  (function motion() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var header = $('[data-header]');
    if (header) {
      var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
      window.addEventListener('scroll', onScroll, { passive: true });
      // İlk değer ilk boyamadan sonra okunur: scrollY okuması açılışta sayfa yerleşimini zorlar
      requestAnimationFrame(onScroll);
    }
    if (reduce || !('IntersectionObserver' in window)) return;
    // Görünme animasyonu tarayıcı boşa çıkınca kurulur (açılıştaki uzun görevi böler)
    var later = window.requestIdleCallback ? function (fn) { window.requestIdleCallback(fn, { timeout: 700 }); } : function (fn) { setTimeout(fn, 150); };
    later(setupReveal);
    function setupReveal() {
      var SEL = '.section__head, .feature, .task, .trust__item, .catcard, .kcard, .post-card, .why__list > li, .why__photo, .step, .codechip, .brandchip, .faq details, .footer__cta, .kb-cat__group, .credits__grid > li, .district-card, .split-list, .feat-post, .route, .price__factors > li, .mosaic__grid > li, .logocard, .kodcta__inner, .process__step';
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      var groups = new Map();
      // Konumlar JS'te tek tek okunmaz (sayfa büyüdükçe uzun görev oluşturur); ilk gözlemci
      // turu hangi öğelerin ekranda olduğunu tarayıcının kendi hesabıyla bildirir.
      // İlk ekranda görünen ve yukarıda kalan öğelere dokunulmaz.
      var first = new IntersectionObserver(function (entries) {
        first.disconnect();
        var bekleyen = entries.filter(function (e) {
          return !(e.isIntersecting || e.boundingClientRect.top < (e.rootBounds ? e.rootBounds.height : 800) * 0.92);
        });
        // Öğeler 20'şerli parçalarla işaretlenir: tek seferde yüzlerce öğenin stili yeniden hesaplanmaz
        (function parca() {
          bekleyen.splice(0, 20).forEach(function (e) {
            var el = e.target, parent = el.parentElement, i = groups.get(parent) || 0;
            groups.set(parent, i + 1);
            el.style.setProperty('--reveal-delay', Math.min(i, 5) * 70 + 'ms');
            el.setAttribute('data-reveal', '');
            io.observe(el);
          });
          if (bekleyen.length) later(parca);
        })();
      });
      $$(SEL).forEach(function (el) { first.observe(el); });
    }
  })();

  // Türkçe harf duyarsız karşılaştırma (mahalle ve SSS aramaları)
  var trFold = function (v) { return v.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i'); };

  // İlçe sayfası: mahalle arama
  $$('[data-mahalle]').forEach(function (box) {
    var input = box.querySelector('[data-mahalle-input]'), empty = box.querySelector('[data-mahalle-empty]');
    if (!input) return;
    var norm = trFold;
    input.addEventListener('input', function () {
      var q = norm(input.value.trim()), shown = 0;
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
        var next = form.elements.adres || form.elements.ad;
        if (next) setTimeout(function () { next.focus({ preventScroll: true }); }, 450);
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
      var next = form.elements.adres || form.elements.ad;
      if (next) setTimeout(function () { next.focus({ preventScroll: true }); }, 450);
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
  if (window.matchMedia && window.matchMedia('(max-width: 699px)').matches) {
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

  // Hizmet süreci: kaydırdıkça adımlar arasındaki çizgi turuncuya dolar, adımlar sırayla yanar.
  // JS yoksa veya hareket azaltılmışsa çizgi dolu ve tüm adımlar görünür kalır.
  (function processLine() {
    var wrap = $('[data-process]');
    if (!wrap) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var fill = $('.process__fill', wrap), steps = $$('.process__step', wrap), best = 0, ticking = false;
    wrap.classList.add('is-js');
    var paint = function (p) {
      if (fill) fill.style.setProperty('--p', p.toFixed(3));
      var lit = p <= 0.02 ? 0 : Math.min(steps.length, Math.floor(p * (steps.length - 1) + 1.0001));
      steps.forEach(function (st, i) { st.classList.toggle('is-lit', i < lit); });
    };
    var update = function () {
      ticking = false;
      var r = wrap.getBoundingClientRect(), vh = window.innerHeight || 800;
      var p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.25)));
      if (p <= best) return;
      best = p; paint(p);
      if (p >= 1) window.removeEventListener('scroll', onScroll);
    };
    var onScroll = function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    // Bölüm ekrana yaklaşınca dinlemeye başlanır; açılışta konum okunmaz
    var near = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      near.disconnect();
      window.addEventListener('scroll', onScroll, { passive: true });
      requestAnimationFrame(update);
    }, { rootMargin: '0px 0px 25% 0px' });
    paint(0);
    near.observe(wrap);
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

  // Model kataloğu (/kombiler/): model adına göre süz
  (function () {
    var f = $('[data-model-ara]'); if (!f) return;
    var input = $('input', f); var bos = $('[data-model-bos]');
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    input.addEventListener('input', function () {
      var q = trNorm(input.value); var n = 0;
      $$('[data-model]').forEach(function (li) { var ok = !q || trNorm(li.getAttribute('data-model')).indexOf(q) > -1; li.hidden = !ok; if (ok) n++; });
      $$('[data-model-alt], .modelgrup').forEach(function (g) { g.hidden = !$$('[data-model]', g).some(function (li) { return !li.hidden; }); });
      if (bos) bos.hidden = n > 0;
    });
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

  // İmleç efektleri: kartlarda ışık, rota/özellik kartlarında hafif eğim, ana sayfa hero'sunda sıcak parıltı.
  // Yalnızca fareli cihazlarda ve hareket azaltma tercihi yoksa çalışır.
  (function () {
    var mm = window.matchMedia;
    if (!mm || !mm('(hover: hover) and (pointer: fine)').matches || mm('(prefers-reduced-motion: reduce)').matches) return;
    var KART = '.route, .feature, .kcard, .eylem, .seri, .post-card, .brandcard, .phero__fig';
    var EGIK = '.route, .feature, .phero__fig';
    $$(KART).forEach(function (el) { el.classList.add('isik'); });
    var aktif = null, kare = 0, son = null;
    function uygula() {
      kare = 0;
      if (!aktif || !son) return;
      var r = aktif.getBoundingClientRect();
      var x = (son.clientX - r.left) / r.width, y = (son.clientY - r.top) / r.height;
      aktif.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      aktif.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      if (aktif.matches(EGIK)) {
        aktif.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
        aktif.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(2) + 'deg');
      }
    }
    function birak(el) {
      el.classList.remove('is-egik');
      el.style.removeProperty('--rx'); el.style.removeProperty('--ry');
    }
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest && e.target.closest('.isik');
      if (el !== aktif) {
        if (aktif) birak(aktif);
        aktif = el;
        if (aktif && aktif.matches(EGIK)) aktif.classList.add('is-egik');
      }
      son = e;
      if (aktif && !kare) kare = requestAnimationFrame(uygula);
    }, { passive: true });
    document.addEventListener('pointerleave', function () { if (aktif) birak(aktif); aktif = null; });

    var hero = $('[data-hero-isi]');
    if (hero) {
      var hk = 0, hs = null;
      hero.addEventListener('pointermove', function (e) {
        hs = e;
        if (hk) return;
        hk = requestAnimationFrame(function () {
          hk = 0;
          var r = hero.getBoundingClientRect();
          hero.style.setProperty('--gx', ((hs.clientX - r.left) / r.width * 100).toFixed(1) + '%');
          hero.style.setProperty('--gy', ((hs.clientY - r.top) / r.height * 100).toFixed(1) + '%');
          hero.style.setProperty('--rx', ((0.5 - (hs.clientY - r.top) / r.height) * 5).toFixed(2) + 'deg');
          hero.style.setProperty('--ry', (((hs.clientX - r.left) / r.width - 0.5) * 7).toFixed(2) + 'deg');
          hero.style.setProperty('--hx', ((hs.clientX - r.left) / r.width - 0.5).toFixed(3));
          hero.style.setProperty('--hy', ((hs.clientY - r.top) / r.height - 0.5).toFixed(3));
        });
      }, { passive: true });
      hero.addEventListener('pointerleave', function () { ['--rx', '--ry', '--hx', '--hy'].forEach(function (k) { hero.style.removeProperty(k); }); });
    }
  })();

  (function () {
    // Hero ekrandan çıkınca sonsuz animasyonlar durur (pil ve işlemci tasarrufu)
    var hero = $('[data-hero-isi]');
    if (hero && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { hero.classList.toggle('gx--uyku', !es[0].isIntersecting); }).observe(hero);
    }
  })();

  (function () {
    // Ana ekran durum kartı: İstanbul saatiyle canlı saat
    var saat = $('[data-gx-saat]');
    if (saat) {
      // Türkiye yıl boyu UTC+3 (yaz saati uygulaması yok). Intl kullanılmaz: saat dilimi verisinin yüklenmesi açılışı yavaşlatıyordu.
      var yaz = function () {
        var d = new Date(Date.now() + 3 * 3600e3);
        saat.textContent = ('0' + d.getUTCHours()).slice(-2) + ':' + ('0' + d.getUTCMinutes()).slice(-2);
      };
      yaz(); setInterval(yaz, 20000);
    }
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

// 3D kombi: kartlar yana kaydırılır (ya da kombi yana sürüklenir), kombi seçilen parçaya döner.
// İlk ve son kartta kapak kapalıdır. Sayfanın dikey kaydırmasına hiç dokunulmaz.
(function () {
  var els = [].slice.call(document.querySelectorAll('[data-k3d]'));
  if (!els.length) return;
  var mm = window.matchMedia;
  var azHareket = mm && mm('(prefers-reduced-motion: reduce)').matches;
  var fare = mm && mm('(hover: hover) and (pointer: fine)').matches;
  els.forEach(function (el) {
    var serit = el.querySelector('[data-k3d-serit]');
    var kartlar = serit ? [].slice.call(serit.children) : [];
    var parcalar = [].slice.call(el.querySelectorAll('[data-parca]'));
    var noktalar = [].slice.call(el.querySelectorAll('[data-k3d-git]'));
    var geri = el.querySelector('[data-k3d-geri]'), ileri = el.querySelector('[data-k3d-ileri]');
    var sayac = el.querySelector('[data-k3d-sayac]');
    var sahne = el.querySelector('[data-k3d-sahne]');
    if (!kartlar.length) return;
    var akt = -1, n = kartlar.length, kapali = null, gecisZ = 0;
    function adim() { return n > 1 ? kartlar[1].offsetLeft - kartlar[0].offsetLeft : serit.clientWidth; }
    function sec(i, kaydir) {
      i = Math.max(0, Math.min(n - 1, i));
      if (kaydir) serit.scrollTo({ left: i * adim(), behavior: azHareket ? 'auto' : 'smooth' });
      if (i === akt) return;
      akt = i;
      var k = kartlar[i], uc = k.getAttribute('data-uc');
      var no = uc ? null : k.getAttribute('data-madde');
      if (kapali !== !!uc) {
        if (kapali !== null) {
          el.classList.add('k3d--gecis');
          clearTimeout(gecisZ);
          gecisZ = setTimeout(function () { el.classList.remove('k3d--gecis'); }, 1500);
        }
        kapali = !!uc;
        el.classList.toggle('k3d--kapakli', kapali);
      }
      kartlar.forEach(function (x, j) { x.classList.toggle('is-aktif', j === i); });
      noktalar.forEach(function (x, j) { x.classList.toggle('is-aktif', j === i); x.setAttribute('aria-current', j === i ? 'step' : 'false'); });
      parcalar.forEach(function (p) { p.classList.toggle('is-aktif', p.getAttribute('data-parca') === no); });
      el.classList.toggle('k3d--secili', !uc);
      el.style.setProperty('--ry', k.getAttribute('data-ry') + 'deg');
      el.style.setProperty('--rx', k.getAttribute('data-rx') + 'deg');
      if (sayac) {
        var h = k.querySelector('h3');
        sayac.textContent = uc === 'giris' ? 'Kapak kapalı · kaydırınca açılır'
          : uc === 'son' ? 'Kapak kapandı'
          : 'Parça ' + i + ' / ' + (n - 2) + ' · ' + (h ? h.textContent : '');
      }
      if (geri) geri.disabled = i === 0;
      if (ileri) ileri.disabled = i === n - 1;
    }
    function dokundu() { el.classList.add('k3d--dokunuldu'); }
    var kare = 0;
    serit.addEventListener('scroll', function () {
      if (kare) return;
      kare = requestAnimationFrame(function () {
        kare = 0;
        var f = Math.max(0, Math.min(n - 1, serit.scrollLeft / Math.max(1, adim())));
        sec(Math.round(f), false);
        // Kart kayarken kombi de iki kartın açısı arasında canlı döner
        var a = Math.floor(f), b = Math.min(n - 1, a + 1), t = f - a;
        if (a !== b && t > 0.02 && t < 0.98) {
          var ka = kartlar[a], kb = kartlar[b];
          el.style.setProperty('--ry', (+ka.getAttribute('data-ry') * (1 - t) + +kb.getAttribute('data-ry') * t).toFixed(2) + 'deg');
          el.style.setProperty('--rx', (+ka.getAttribute('data-rx') * (1 - t) + +kb.getAttribute('data-rx') * t).toFixed(2) + 'deg');
        } else {
          var kk = kartlar[Math.round(f)];
          el.style.setProperty('--ry', kk.getAttribute('data-ry') + 'deg');
          el.style.setProperty('--rx', kk.getAttribute('data-rx') + 'deg');
        }
      });
    }, { passive: true });
    serit.addEventListener('pointerdown', dokundu, { passive: true });
    if (geri) geri.addEventListener('click', function () { dokundu(); sec(akt - 1, true); });
    if (ileri) ileri.addEventListener('click', function () { dokundu(); sec(akt + 1, true); });
    noktalar.forEach(function (b) { b.addEventListener('click', function () { dokundu(); sec(+b.getAttribute('data-k3d-git'), true); }); });
    if (sahne) {
      // Kombinin üstünde yana sürükleme: kombi parmağı/fareyi canlı izler, bırakınca sonraki/önceki parçaya geçer.
      // Yön ilk birkaç pikselde belirlenir; dikey hareket sayfayı kaydırır (touch-action: pan-y).
      var bx = null, by = 0, yon = '', sonDx = 0, kimlik = null;
      function birak(e, iptal) {
        if (bx === null) return;
        var dx = (e && !iptal ? e.clientX : bx + sonDx) - bx, dy = e && !iptal ? e.clientY - by : 0;
        var y = yon; bx = null; yon = ''; kimlik = null;
        el.classList.remove('k3d--surukle');
        el.style.setProperty('--ryo', '0deg');
        if (y === 'x') {
          if (Math.abs(dx) > 40) { dokundu(); sec(akt + (dx < 0 ? 1 : -1), true); }
          return;
        }
        if (iptal || !e) return;
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
          dokundu();
          // Kapalıyken dokununca kapak açılır; açıkken dokunulan parçanın kartı seçilir
          if (kapali) { sec(akt === 0 ? 1 : n - 2, true); return; }
          var p = e.target.closest && e.target.closest('[data-parca]');
          if (!p) return;
          var no = p.getAttribute('data-parca');
          kartlar.forEach(function (k, j) { if (k.getAttribute('data-madde') === no) sec(j, true); });
        }
      }
      sahne.addEventListener('pointerdown', function (e) {
        if (e.button > 0) return;
        bx = e.clientX; by = e.clientY; yon = ''; sonDx = 0; kimlik = e.pointerId;
      });
      sahne.addEventListener('pointermove', function (e) {
        if (bx === null || e.pointerId !== kimlik) return;
        var dx = e.clientX - bx, dy = e.clientY - by;
        if (!yon) {
          if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
          yon = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
          if (yon === 'y') { bx = null; return; } // dikey: sayfa kaysın
          dokundu();
          el.classList.add('k3d--surukle');
          try { sahne.setPointerCapture(e.pointerId); } catch (_) {}
        }
        sonDx = dx;
        // Kenarlarda (ilk/son kart) direnç: kombi biraz döner, geri yaylanır
        var uc = (dx > 0 && akt === 0) || (dx < 0 && akt === n - 1);
        var aci = Math.max(-55, Math.min(55, dx * (uc ? 0.12 : 0.32)));
        if (!azHareket) el.style.setProperty('--ryo', aci.toFixed(2) + 'deg');
        if (e.cancelable) e.preventDefault();
      });
      sahne.addEventListener('pointerup', function (e) { if (e.pointerId === kimlik) birak(e, false); });
      sahne.addEventListener('pointercancel', function (e) { if (e.pointerId === kimlik) birak(e, true); });
      // Dokunmada yakalama önce alt öğededir; ondan gelen (kabarcıklanan) olay sürüklemeyi bitirmesin
      sahne.addEventListener('lostpointercapture', function (e) { if (e.target === sahne && e.pointerId === kimlik && yon === 'x') birak(null, true); });
      // Fare sürüklerken resim/yazı seçimi başlamasın
      sahne.addEventListener('dragstart', function (e) { e.preventDefault(); });
      if (fare && !azHareket) {
        sahne.addEventListener('pointermove', function (e) {
          if (yon || bx !== null) return; // sürüklerken eğim yerine sürükleme açısı geçerli
          var r = sahne.getBoundingClientRect();
          el.style.setProperty('--ryo', (((e.clientX - r.left) / r.width - 0.5) * 22).toFixed(2) + 'deg');
          el.style.setProperty('--rxo', ((0.5 - (e.clientY - r.top) / r.height) * 12).toFixed(2) + 'deg');
        }, { passive: true });
        sahne.addEventListener('pointerleave', function () { el.style.setProperty('--ryo', '0deg'); el.style.setProperty('--rxo', '0deg'); });
      }
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { el.classList.toggle('is-gorunur', es[0].isIntersecting); }, { threshold: 0.15 }).observe(el);
    } else el.classList.add('is-gorunur');
    sec(0, false);
  });
})();

// Hizmet kartları şeridi (telefon): ortadaki kart düz, yandakiler 3D açıyla döner
(function () {
  var mm = window.matchMedia;
  if (!mm || mm('(prefers-reduced-motion: reduce)').matches) return;
  var dar = mm('(max-width: 899px)');
  [].slice.call(document.querySelectorAll('.features--home')).forEach(function (serit) {
    var kartlar = [].slice.call(serit.children), kare = 0;
    function guncelle() {
      kare = 0;
      if (!dar.matches) return;
      var r = serit.getBoundingClientRect(), orta = r.left + r.width / 2;
      kartlar.forEach(function (k) {
        var kr = k.getBoundingClientRect();
        var d = Math.max(-1.6, Math.min(1.6, (kr.left + kr.width / 2 - orta) / kr.width));
        k.style.setProperty('--d', d.toFixed(3));
        k.style.setProperty('--ad', Math.abs(d).toFixed(3));
      });
    }
    function iste() { if (!kare) kare = requestAnimationFrame(guncelle); }
    serit.classList.add('features--akis');
    serit.addEventListener('scroll', iste, { passive: true });
    window.addEventListener('resize', iste, { passive: true });
    guncelle();
  });
})();

// Ana ekran amblemi: başlığın satır genişliğine göre boş alana yerleşir (yazının üstüne binmez)
(function () {
  var kap = document.querySelector('.gx__baslik-kap'), a = kap && kap.querySelector('.amb3d');
  if (!a) return;
  var satir = kap.querySelectorAll('.gx__satir > span');
  if (satir.length < 2) return;
  // Ölçüm transform'dan etkilenmeyen yerleşim değerleriyle yapılır (başlık açılış animasyonu sırasında da doğru)
  function kutu(el) {
    var x = 0, y = 0, e = el;
    while (e && e !== kap) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    return { sol: x, ust: y, sag: x + el.offsetWidth, alt: y + el.offsetHeight, h: el.offsetHeight };
  }
  function yerlestir() {
    var W = kap.clientWidth, r1 = kutu(satir[0]), r2 = kutu(satir[1]);
    var lh = r1.h, bosluk = Math.max(16, lh * 0.5), sol, ust, S;
    sol = Math.max(r1.sag, r2.sag) + bosluk;
    S = Math.min(170, lh * 2.3, W - sol - 8);
    if (S >= lh * 1.4) { ust = r1.ust + (r2.alt - r1.ust - S) / 2; }
    else {
      sol = r1.sag + bosluk;
      S = Math.min(lh * 1.3, W - sol - 8);
      ust = r1.ust + (lh - S) / 2;
    }
    if (S < 30) { a.classList.remove('is-hazir'); return; }
    a.style.left = sol.toFixed(1) + 'px'; a.style.top = ust.toFixed(1) + 'px'; a.style.setProperty('--as', S.toFixed(1) + 'px');
    a.classList.add('is-hazir');
  }
  var z = 0;
  function iste() { clearTimeout(z); z = setTimeout(yerlestir, 120); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(yerlestir); else yerlestir();
  window.addEventListener('load', yerlestir);
  window.addEventListener('resize', iste, { passive: true });
})();
