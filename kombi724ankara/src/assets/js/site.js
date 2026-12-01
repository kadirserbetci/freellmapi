/* Kombi 7/24 Ankara — site betiği (bağımlılık yok)
   - Menü ve alt menü
   - Servis kayıt formu: doğrulama, gönderim (Netlify fonksiyonu → Netlify Forms), WhatsApp ile gönderim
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

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && menuBtn && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth >= 1100) setMenu(false); });

  // ------------------------------------------------------------ servis kayıt formu
  function normalizePhone(raw) {
    var d = String(raw || '').replace(/\D/g, '');
    if (d.length === 12 && d.indexOf('90') === 0) d = d.slice(2);
    if (d.length === 11 && d.charAt(0) === '0') d = d.slice(1);
    return d;
  }
  function validPhone(raw) {
    var d = normalizePhone(raw);
    return d.length === 10 && /^[2-5]/.test(d);
  }
  function formatPhone(raw) {
    var d = normalizePhone(raw);
    if (d.length !== 10) return raw;
    return '0' + d.slice(0, 3) + ' ' + d.slice(3, 6) + ' ' + d.slice(6, 8) + ' ' + d.slice(8);
  }
  function clean(s) { return String(s || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim(); }

  var LABELS = {
    ad: 'Ad Soyad', telefon: 'Telefon', iletisim_tercihi: 'İletişim tercihi', ilce: 'İlçe', mahalle: 'Mahalle',
    hizmet: 'Hizmet türü', marka: 'Kombi markası', model: 'Kombi modeli', aciklama: 'Arıza / talep açıklaması',
  };

  var RULES = {
    ad: [function (v) { return v.length >= 3 && /\s/.test(v); }, 'Adınızı ve soyadınızı yazın.'],
    telefon: [validPhone, 'Geçerli bir telefon numarası yazın (ör. 0535 721 21 90).'],
    iletisim_tercihi: [null, 'Size nasıl dönüş yapacağımızı seçin.'],
    ilce: [function (v) { return !!v; }, 'Hizmet alınacak ilçeyi seçin.'],
    mahalle: [function (v) { return v.length >= 2; }, 'Mahallenizi yazın.'],
    hizmet: [function (v) { return !!v; }, 'Hizmet türünü seçin.'],
    marka: [function (v) { return !!v; }, 'Kombi markasını seçin; bilmiyorsanız “Bilmiyorum” seçeneğini işaretleyin.'],
    aciklama: [function (v) { return v.length >= 10; }, 'Sorunu birkaç kelimeyle anlatın (en az 10 karakter).'],
    kvkk_onay: [null, 'Devam etmek için aydınlatma metnini onaylayın.'],
  };

  // Tek bir alanı doğrular, hata mesajını gösterir/gizler. Hata varsa {el,msg} döner.
  function validateField(form, name) {
    var rule = RULES[name];
    var target, ok, errEl;
    if (name === 'iletisim_tercihi') {
      target = form.querySelector('input[name="iletisim_tercihi"]');
      ok = !!form.querySelector('input[name="iletisim_tercihi"]:checked');
      errEl = form.querySelector('[id$="-pref-err"]');
    } else {
      target = form.elements[name];
      ok = name === 'kvkk_onay' ? target.checked : rule[0](clean(target.value));
      var ids = (target.getAttribute('aria-describedby') || '').split(' ');
      errEl = document.getElementById(ids[ids.length - 1]);
    }
    if (ok) {
      target.removeAttribute('aria-invalid');
      if (errEl) { errEl.textContent = ''; errEl.hidden = true; }
      return null;
    }
    target.setAttribute('aria-invalid', 'true');
    if (errEl) { errEl.textContent = rule[1]; errEl.hidden = false; }
    return { el: target, msg: rule[1] };
  }

  function validate(form) {
    return Object.keys(RULES).map(function (n) { return validateField(form, n); }).filter(Boolean);
  }

  function showSummary(form, errors) {
    var box = $('[data-error-summary]', form);
    if (!box) return;
    if (!errors.length) { box.hidden = true; box.innerHTML = ''; return; }
    var ul = document.createElement('ul');
    errors.forEach(function (e) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + (e.el && e.el.id ? e.el.id : '');
      a.textContent = e.msg;
      a.addEventListener('click', function (ev) { ev.preventDefault(); if (e.el && e.el.focus) e.el.focus(); });
      li.appendChild(a); ul.appendChild(li);
    });
    box.innerHTML = '';
    var p = document.createElement('p');
    p.innerHTML = '<strong>Formda düzeltilmesi gereken ' + errors.length + ' alan var:</strong>';
    box.appendChild(p); box.appendChild(ul);
    box.hidden = false;
    box.focus();
  }

  function collect(form) {
    var data = {};
    ['ad', 'telefon', 'ilce', 'mahalle', 'hizmet', 'marka', 'model', 'aciklama'].forEach(function (n) { data[n] = clean(form.elements[n].value); });
    var pref = form.querySelector('input[name="iletisim_tercihi"]:checked');
    data.iletisim_tercihi = pref ? pref.value : '';
    data.telefon = formatPhone(data.telefon);
    return data;
  }

  function waMessage(d) {
    return [
      'Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden servis talebinde bulunuyorum.',
      '',
      'Ad Soyad: ' + d.ad,
      'Telefon: ' + d.telefon,
      'İlçe: ' + d.ilce,
      'Mahalle: ' + d.mahalle,
      'Kombi Markası: ' + d.marka + (d.model ? ' (' + d.model + ')' : ''),
      'Hizmet Türü: ' + d.hizmet,
      'Arıza / Talep Açıklaması: ' + d.aciklama,
      'İletişim tercihi: ' + d.iletisim_tercihi,
    ].join('\n');
  }
  function waUrl(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }

  function setStatus(form, kind, htmlText) {
    var st = $('[data-status]', form);
    if (!st) return;
    if (!kind) { st.hidden = true; st.innerHTML = ''; st.removeAttribute('data-kind'); return; }
    st.setAttribute('data-kind', kind);
    st.innerHTML = htmlText;
    st.hidden = false;
  }

  function encode(obj) {
    return Object.keys(obj).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(obj[k] == null ? '' : obj[k]); }).join('&');
  }

  function fingerprint(d) { return [d.telefon, d.hizmet, d.aciklama].join('|').toLowerCase(); }

  function postTo(url, body) {
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' }, body: body, credentials: 'same-origin' });
  }

  $$('[data-service-form]').forEach(function (form) {
    var card = form.parentElement;
    var success = $('[data-success]', card);
    var submitBtn = $('[data-submit]', form);
    var submitLabel = $('[data-submit-label]', form);
    var started = form.elements.baslangic;
    var busy = false;
    var opened = false;

    // Ön seçim: ?hizmet=…&ilce=…
    try {
      var params = new URLSearchParams(window.location.search);
      var preset = { hizmet: params.get('hizmet'), ilce: params.get('ilce') };
      Object.keys(preset).forEach(function (k) {
        var val = preset[k]; var sel = form.elements[k];
        if (!val || !sel) return;
        for (var i = 0; i < sel.options.length; i++) { if (sel.options[i].value === val || sel.options[i].text === val) { sel.selectedIndex = i; break; } }
      });
    } catch (e) {}

    function markOpened() {
      if (opened) return; opened = true;
      if (started && !started.value) started.value = String(Date.now());
      analytics.track('form_open', { page_type: root.getAttribute('data-page-type') || '' });
    }
    form.addEventListener('focusin', markOpened);

    // Telefonu odaktan çıkınca biçimlendir
    var tel = form.elements.telefon;
    tel.addEventListener('blur', function () { if (validPhone(tel.value)) tel.value = formatPhone(tel.value); });

    // Karakter sayacı
    var ta = form.elements.aciklama;
    var counter = $('[data-count-for="' + ta.id + '"]', form);
    function count() { if (counter) counter.textContent = '(' + ta.value.length + '/1000)'; }
    ta.addEventListener('input', count); count();

    // Hatalı işaretlenmiş bir alan düzeltildiğinde yalnızca o alanı yeniden doğrula
    function recheck(ev) {
      var t = ev.target;
      var name = t.name;
      if (!RULES[name]) return;
      var invalid = name === 'iletisim_tercihi' ? !!form.querySelector('input[name="iletisim_tercihi"][aria-invalid]') : t.getAttribute('aria-invalid') === 'true';
      if (invalid) validateField(form, name);
    }
    form.addEventListener('change', recheck);
    form.addEventListener('input', recheck);

    function lock(on, label) {
      busy = on;
      submitBtn.disabled = on;
      submitBtn.setAttribute('aria-busy', String(on));
      submitLabel.textContent = label || 'Servis Kaydını Gönder';
    }

    function showSuccess(d) {
      var sum = $('[data-summary]', card);
      if (sum) {
        sum.innerHTML = '';
        ['ad', 'telefon', 'ilce', 'mahalle', 'hizmet', 'marka'].forEach(function (k) {
          var dt = document.createElement('dt'); dt.textContent = LABELS[k];
          var dd = document.createElement('dd'); dd.textContent = d[k] + (k === 'mahalle' ? '' : '');
          sum.appendChild(dt); sum.appendChild(dd);
        });
      }
      var txt = $('[data-success-text]', card);
      if (txt) {
        var how = d.iletisim_tercihi === 'WhatsApp’tan yazın' ? 'WhatsApp üzerinden yazarak' : d.iletisim_tercihi === 'Telefonla arayın' ? 'telefonla arayarak' : 'telefon veya WhatsApp ile';
        txt.innerHTML = '';
        txt.appendChild(document.createTextNode('Talebinizi inceleyip en kısa sürede size ' + how + ' dönüş yapacağız. Acil bir durumda '));
        var a = document.createElement('a'); a.href = 'tel:+905357212190'; a.textContent = PHONE_DISPLAY;
        txt.appendChild(a); txt.appendChild(document.createTextNode(' numarasını arayabilirsiniz.'));
      }
      var follow = $('[data-wa-followup]', card);
      if (follow) follow.href = waUrl(waMessage(d));
      form.hidden = true;
      var head = card.querySelector('.form-card__head p');
      if (head) head.hidden = true;
      success.hidden = false;
      success.focus();
      success.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }

    function failure(d, reason) {
      var msg = reason === 'rate'
        ? 'Kısa süre içinde çok sayıda gönderim yapıldı. Talebinizi telefonla ya da WhatsApp üzerinden iletebilirsiniz.'
        : 'Talebiniz şu anda iletilemedi; bağlantınızı kontrol edip yeniden deneyebilir ya da aşağıdaki yollardan birini kullanabilirsiniz.';
      setStatus(form, 'error', '<p><strong>Gönderim tamamlanamadı.</strong> ' + msg + '</p><div class="cta-row"><a class="btn btn--wa" target="_blank" rel="noopener" href="' + waUrl(waMessage(d)) + '">WhatsApp ile gönder</a><a class="btn btn--navy" href="tel:+905357212190">' + PHONE_DISPLAY + '</a></div>');
      analytics.track('form_submit_error', { reason: reason || 'network' });
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (busy) return;
      setStatus(form, null);
      var errors = validate(form);
      showSummary(form, errors);
      if (errors.length) { analytics.track('form_validation_error', { count: errors.length }); return; }

      var d = collect(form);
      analytics.track('form_submit', { service: d.hizmet, district: d.ilce });

      if (IS_PREVIEW) {
        setStatus(form, 'info', '<p><strong>Bu bir önizlemedir.</strong> Form doğrulaması çalıştı; gerçek gönderim yalnızca kombi724ankara.com yayındayken Netlify üzerinden yapılır. Aynı bilgileri şimdi WhatsApp ile gönderebilirsiniz.</p><div class="cta-row"><a class="btn btn--wa" target="_blank" rel="noopener" href="' + waUrl(waMessage(d)) + '">WhatsApp ile gönder</a></div>');
        return;
      }

      // Aynı talebin kısa sürede iki kez gönderilmesini önle
      var ss = store('sessionStorage');
      try {
        var last = ss && JSON.parse(ss.getItem('k724-last') || 'null');
        if (last && last.fp === fingerprint(d) && Date.now() - last.t < 10 * 60 * 1000) { showSuccess(d); return; }
      } catch (e) {}

      lock(true, 'Gönderiliyor…');
      var payload = {
        'form-name': 'servis-kaydi',
        'bot-field': form.elements['bot-field'].value,
        baslangic: started.value || '',
        sayfa: form.elements.sayfa.value,
        ad: d.ad, telefon: d.telefon, iletisim_tercihi: d.iletisim_tercihi, ilce: d.ilce, mahalle: d.mahalle,
        hizmet: d.hizmet, marka: d.marka, model: d.model, aciklama: d.aciklama, kvkk_onay: 'Okudum, kabul ediyorum',
      };
      var body = encode(payload);

      // 1) Sunucu tarafında doğrulama (Netlify fonksiyonu). 2) Kayıt, ziyaretçinin tarayıcısından Netlify Forms'a.
      //    Fonksiyon yoksa ya da beklenmedik hata verirse talep yine Netlify Forms'a gönderilir (talep kaybolmaz).
      postTo('/api/servis-kaydi', body)
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (j) { return { status: res.status, j: j }; });
        }, function () { return { status: 0, j: {} }; })
        .then(function (v) {
          if (v.status === 422 || v.status === 429 || v.status === 403) return { ok: false, status: v.status, j: v.j };
          if (v.status === 200 && v.j && v.j.skip) return { ok: true };
          return postTo('/', body).then(function (r2) { return { ok: r2.ok, status: r2.status }; });
        })
        .then(function (r) {
          lock(false);
          if (r.ok) {
            try { ss && ss.setItem('k724-last', JSON.stringify({ fp: fingerprint(d), t: Date.now() })); } catch (e) {}
            analytics.track('generate_lead', { service: d.hizmet, district: d.ilce });
            showSuccess(d);
          } else if (r.status === 422 && r.j && r.j.errors) {
            setStatus(form, 'error', '<p><strong>Bazı bilgiler doğrulanamadı.</strong> ' + Object.keys(r.j.errors).map(function (k) { return (LABELS[k] || k) + ': ' + r.j.errors[k]; }).join(' ').replace(/</g, '&lt;') + '</p>');
          } else {
            failure(d, r.status === 429 ? 'rate' : 'server');
          }
        })
        .catch(function () { lock(false); failure(d, 'network'); });
    });

    // WhatsApp ile gönder: aynı doğrulama, mesaj kullanıcı onayıyla WhatsApp'ta açılır
    var waBtn = $('[data-wa-send]', form);
    if (waBtn) {
      waBtn.addEventListener('click', function () {
        setStatus(form, null);
        var errors = validate(form);
        showSummary(form, errors);
        if (errors.length) return;
        var d = collect(form);
        analytics.track('whatsapp_click', { link_location: 'form-gonder' });
        var w = window.open(waUrl(waMessage(d)), '_blank', 'noopener');
        if (!w) window.location.href = waUrl(waMessage(d));
      });
    }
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

  // ---------------------------------------------------------------- Arama (bilgi merkezi, blog, hata kodları)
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
    var compact = nq.replace(/\s/g, '');
    var codeLike = /^[a-z]{0,2}\.?\d{1,3}$|^\d[a-z]$|^[a-z]{1,2}\d?$/.test(compact);
    var scored = [];
    list.forEach(function (it) {
      var s = 0;
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        if (it.n.indexOf(w) === 0) s += 6; else if (it.n.indexOf(' ' + w) > -1) s += 5; else if (it.n.indexOf(w) > -1) s += 3;
        else if (it.m.indexOf(w) > -1) s += 1; else { s = 0; break; }
      }
      if (s && it.n === nq) s += 10;
      if (s && codeLike && it.c.indexOf('Hata kodu') === 0) s += 4;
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

    // Hata kodu tablosu: sayfadaki satırları süz
    if (scope === 'tablo') {
      form.addEventListener('submit', function (e) { e.preventDefault(); });
      input.addEventListener('input', function () {
        var q = trNorm(input.value).replace(/\s/g, ''); var shown = 0;
        $$('[data-codes] tbody tr').forEach(function (tr) {
          var t = trNorm(tr.textContent).replace(/\s/g, ''); var code = trNorm($('th', tr).textContent).replace(/\s/g, '');
          var ok = !q || code.indexOf(q) === 0 || code.replace(/\./g, '') === q.replace(/\./g, '') || (q.length > 2 && t.indexOf(q) > -1);
          tr.hidden = !ok; if (ok) shown++;
        });
        var empty = $('[data-codes-empty]'); if (empty) empty.hidden = shown > 0;
      });
      return;
    }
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
        current = searchList(list, q, 8);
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

  setupConsent();
})();
