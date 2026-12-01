// Ortak bileşenler: üst bilgi, menü, CTA alanları, kartlar, form, SSS, footer.
import { site, brands, districtOrder } from '../config.mjs';
import { services, formServiceOptions } from '../content/services.mjs';
import { districts, districtBySlug } from '../content/districts.mjs';
import { esc, html, attrs } from '../lib/html.mjs';
import { icon, logoMark, gaugeSvg, illustrations } from './icons.mjs';

export const telHref = `tel:${site.phone.e164}`;
export const waHref = (msg = site.whatsapp.defaultMessage) => `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(msg)}`;
export const waServiceMsg = (name) =>
  `Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. ${name} için teknik servis desteği almak istiyorum.`;

const orderedDistricts = districtOrder.map((s) => districtBySlug[s]);
const byGroup = (g) => services.filter((s) => s.group === g);

// ---------------------------------------------------------------------------
// İletişim düğmeleri
export const callBtn = ({ cls = 'btn btn--navy', label = 'Hemen Ara', showNumber = true, loc = 'genel' } = {}) =>
  html`<a class="${cls}" href="${telHref}" data-track="phone_click" data-loc="${loc}">${icon('phone')}<span>${label}${
    showNumber ? html`<span class="btn__num">${site.phone.display}</span>` : ''
  }</span></a>`;

export const waBtn = ({ cls = 'btn btn--wa', label = 'WhatsApp’tan Yazın', msg, loc = 'genel' } = {}) =>
  html`<a class="${cls}" href="${waHref(msg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="${loc}">${icon('whatsapp')}<span>${label}</span></a>`;

export const formBtn = ({ cls = 'btn btn--ember', label = 'Servis Kaydı Oluştur', href = '/servis-kaydi/', loc = 'genel' } = {}) =>
  html`<a class="${cls}" href="${href}" data-track="form_cta_click" data-loc="${loc}">${icon('form')}<span>${label}</span></a>`;

export const ctaTrio = ({ loc, waMsg, formHref, theme = 'light' } = {}) => html`<div class="cta-row">
  ${formBtn({ href: formHref, loc })}
  ${callBtn({ cls: theme === 'dark' ? 'btn btn--light' : 'btn btn--navy', loc })}
  ${waBtn({ msg: waMsg, loc })}
</div>`;

// ---------------------------------------------------------------------------
// Üst şerit ve header
export const topbar = () => html`<div class="topbar">
  <div class="wrap topbar__inner">
    <p class="topbar__status"><span class="live-dot" aria-hidden="true"></span>Servis talepleri ${site.hours.label} açık</p>
    <p class="topbar__meta">${icon('pin')}Keçiören merkezli, Ankara’nın 9 ilçesinde hizmet</p>
    <p class="topbar__links">
      <a href="${telHref}" data-track="phone_click" data-loc="topbar">${icon('phone')}${site.phone.display}</a>
      <a href="${waHref()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="topbar">${icon('whatsapp')}WhatsApp</a>
    </p>
  </div>
</div>`;

const megaCol = (title, items) => html`<div class="mega__col">
  <p class="mega__title">${title}</p>
  <ul>${items.map((i) => html`<li><a href="${i.href}">${i.icon ? icon(i.icon) : ''}<span>${i.text}</span></a></li>`)}</ul>
</div>`;

export const header = (current = '') => {
  const isCur = (p) => (current === p || (p !== '/' && current.startsWith(p)) ? ' aria-current="page"' : '');
  return html`<header class="site-header" data-header>
  <div class="wrap header__inner">
    <a class="brand" href="/">
      ${logoMark(44)}
      <span class="brand__text"><span class="brand__name">Kombi 7/24 Ankara</span><span class="brand__tag">Kombi teknik servisi</span></span>
    </a>
    <nav class="nav" id="site-nav" aria-label="Ana menü" data-nav>
      <ul class="nav__list">
        <li class="nav__item nav__item--mobile"><a href="/"${current === '/' ? ' aria-current="page"' : ''}>Ana Sayfa</a></li>
        <li class="nav__item nav__item--sub">
          <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mega-hizmet" data-sub-toggle${
            current.startsWith('/hizmetler/') ? ' data-current' : ''
          }>Kombi Servisi${icon('chev-d', 'ico ico--sm')}</button>
          <div class="mega" id="mega-hizmet" data-sub>
            <div class="mega__inner">
              ${megaCol('Ana hizmetler', [
                ...byGroup('ana').map((s) => ({ href: `/hizmetler/${s.slug}/`, text: s.menuName, icon: s.icon })),
                { href: '/hizmetler/', text: 'Tüm kombi servis hizmetleri', icon: 'chev-r' },
              ])}
              ${megaCol('Sorununuza göre', byGroup('belirti').map((s) => ({ href: `/hizmetler/${s.slug}/`, text: s.menuName, icon: s.icon })))}
              ${megaCol('Diğer hizmetler', [
                ...byGroup('diger').map((s) => ({ href: `/hizmetler/${s.slug}/`, text: s.menuName, icon: s.icon })),
                { href: '/blog/', text: 'Kombi rehberi (blog)', icon: 'info' },
                { href: '/sss/', text: 'Sıkça sorulan sorular', icon: 'info' },
              ])}
            </div>
          </div>
        </li>
        <li class="nav__item nav__item--wide"><a href="/hizmetler/kombi-bakimi/"${isCur('/hizmetler/kombi-bakimi/')}>Kombi Bakımı</a></li>
        <li class="nav__item nav__item--wide"><a href="/hizmetler/kombi-tamirati/"${isCur('/hizmetler/kombi-tamirati/')}>Arıza Tamiri</a></li>
        <li class="nav__item nav__item--wide"><a href="/hizmetler/petek-temizligi/"${isCur('/hizmetler/petek-temizligi/')}>Petek Temizliği</a></li>
        <li class="nav__item"><a href="/bolgeler/"${isCur('/bolgeler/')}>Hizmet Bölgeleri</a></li>
        <li class="nav__item"><a href="/hakkimizda/"${isCur('/hakkimizda/')}>Hakkımızda</a></li>
        <li class="nav__item"><a href="/iletisim/"${isCur('/iletisim/')}>İletişim</a></li>
        <li class="nav__item nav__item--mobile"><a href="/blog/"${isCur('/blog/')}>Kombi Rehberi</a></li>
      </ul>
      <div class="nav__mobile-cta">
        ${formBtn({ cls: 'btn btn--ember btn--block', loc: 'menu' })}
        ${callBtn({ cls: 'btn btn--navy btn--block', loc: 'menu' })}
        ${waBtn({ cls: 'btn btn--wa btn--block', loc: 'menu' })}
        <p class="nav__note">${icon('clock')}Servis talepleri ${site.hours.label} alınır.</p>
      </div>
    </nav>
    <div class="header__actions">
      <a class="header__phone" href="${telHref}" data-track="phone_click" data-loc="header" aria-label="Telefon et: ${site.phone.display}">${icon('phone')}<span>${site.phone.display}</span></a>
      ${formBtn({ cls: 'btn btn--ember header__cta', loc: 'header' })}
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" data-menu-btn>
        <span class="menu-btn__open">${icon('menu')}<span class="sr-only">Menüyü aç</span></span>
        <span class="menu-btn__close">${icon('close')}<span class="sr-only">Menüyü kapat</span></span>
      </button>
    </div>
  </div>
</header>`;
};

// ---------------------------------------------------------------------------
// Breadcrumb
export const breadcrumbs = (items) => html`<nav class="crumbs" aria-label="Sayfa konumu"><ol>
  ${items.map((it, i) =>
    i === items.length - 1
      ? html`<li><span aria-current="page">${esc(it.name)}</span></li>`
      : html`<li><a href="${it.path}">${esc(it.name)}</a>${icon('chev-r', 'ico ico--xs')}</li>`
  )}
</ol></nav>`;

// ---------------------------------------------------------------------------
// Bölümler
export const section = ({ id, cls = '', title, intro, body, headingLevel = 2, headId }) => html`<section class="section ${cls}"${
  id ? ` id="${id}"` : ''
} aria-labelledby="${headId || (id ? id + '-baslik' : '')}">
  <div class="wrap">
    ${title ? html`<header class="section__head"><h${headingLevel} id="${headId || (id ? id + '-baslik' : '')}">${title}</h${headingLevel}>${
      intro ? html`<p class="section__intro">${intro}</p>` : ''
    }</header>` : ''}
    ${body}
  </div>
</section>`;

export const trustStrip = () => {
  const items = [
    ['pin', 'Ankara’nın 9 ilçesi', 'Keçiören merkezli; Çankaya’dan Gölbaşı’na'],
    ['clock', '7/24 servis talebi', 'Gece, hafta sonu ve bayram dahil'],
    ['shield', 'Önce bilgi, sonra işlem', 'Ücret paylaşılır, onayınız alınır'],
    ['gear', 'Tüm marka kombiler', 'Profesyonel teknik servis hizmeti'],
  ];
  return html`<section class="trust" aria-label="Çalışma ilkelerimiz">
  <div class="wrap"><ul class="trust__list">
    ${items.map(([ic, t, d]) => html`<li class="trust__item">${icon(ic, 'ico ico--lg')}<span><strong>${t}</strong><span>${d}</span></span></li>`)}
  </ul></div>
</section>`;
};

const picture = (name, alt, { sizes = '(min-width: 1024px) 40vw, 100vw', widths, w, h, loading = 'lazy', cls = '' } = {}) => {
  const set = (ext) => widths.map((x) => `/images/${name}-${x}.${ext} ${x}w`).join(', ');
  return html`<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><img class="${cls}" src="/images/${name}-${widths[widths.length - 1]}.webp" srcset="${set('webp')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" loading="${loading}" decoding="async"${
    loading === 'eager' ? ' fetchpriority="high"' : ''
  }></picture>`;
};

export let imageManifest = {};
export const setImageManifest = (m) => (imageManifest = m);
export const img = (name, alt, opts = {}) => {
  const m = imageManifest[name];
  return picture(name, alt, { widths: m.widths, w: m.w, h: m.h, ...opts });
};

export const featureCard = (s, { headingLevel = 3 } = {}) => html`<article class="feature">
  <a class="feature__media" href="/hizmetler/${s.slug}/" tabindex="-1" aria-hidden="true">${img(s.image, s.imageAlt, {
    sizes: '(min-width: 1100px) 380px, (min-width: 700px) 45vw, 92vw',
  })}</a>
  <div class="feature__body">
    <h${headingLevel} class="feature__title"><a href="/hizmetler/${s.slug}/">${s.name}</a></h${headingLevel}>
    <p>${s.short}</p>
    <p class="feature__links">
      <a class="link-strong" href="/hizmetler/${s.slug}/">Ayrıntıları inceleyin${icon('chev-r', 'ico ico--sm')}</a>
      <a class="link-quiet" href="/servis-kaydi/?hizmet=${encodeURIComponent(s.formValue)}" data-track="form_cta_click" data-loc="kart-${s.slug}">Servis talep et</a>
    </p>
  </div>
</article>`;

const SYMPTOMS = [
  ['kombi-tamirati', 'Kombi yanmıyor veya sönüyor', 'Ateşleme yapmıyor, arızaya geçiyor ya da çalışırken kapanıyor.'],
  ['kombi-sicak-su-sorunu', 'Musluktan sıcak su gelmiyor', 'Su hiç ısınmıyor, ılık kalıyor ya da bir ısınıp bir soğuyor.'],
  ['kombi-isitma-sorunu', 'Petekler ısınmıyor', 'Ev ısınmıyor, bazı petekler soğuk ya da geç ısınıyor.'],
  ['kombi-basinc-sorunu', 'Basınç düşüyor veya yükseliyor', 'Sık su eklemeniz gerekiyor ya da ibre 3 bara yaklaşıyor.'],
  ['kombi-su-kacagi', 'Kombi su damlatıyor', 'Kombinin altında su birikiyor ya da ventilden su geliyor.'],
  ['kombi-teknik-kontrol', 'Ekranda hata kodu var', 'Kod reset sonrası tekrar ediyor ya da arada bir çıkıyor.'],
];

export const symptomList = () => html`<ul class="symptoms">
  ${SYMPTOMS.map(([slug, title, text]) => {
    const s = services.find((x) => x.slug === slug);
    return html`<li><a class="symptom" href="/hizmetler/${slug}/">
      <span class="symptom__icon">${icon(s.icon, 'ico ico--lg')}</span>
      <span class="symptom__text"><strong>${title}</strong><span>${text}</span></span>
      ${icon('chev-r', 'ico symptom__chev')}
    </a></li>`;
  })}
</ul>`;

export const chipLinks = (items) => html`<ul class="chips">${items.map((i) => html`<li><a class="chip" href="${i.href}">${i.icon ? icon(i.icon, 'ico ico--sm') : ''}${i.text}</a></li>`)}</ul>`;

export const processSteps = () => {
  const steps = [
    ['Servis talebinizi oluşturun', 'Formu doldurun, arayın ya da WhatsApp’tan yazın. Markayı, belirtiyi ve varsa hata kodunu iletin.'],
    ['Sizinle iletişime geçelim', 'Talebinizi inceleyip seçtiğiniz yoldan size dönüş yaparız; ziyaret zamanını birlikte belirleriz.'],
    ['Sorun yerinde değerlendirilsin', 'Kombi çalıştırılarak kontrol edilir. Arızanın nedeni ve yapılacak işlem size anlatılır.'],
    ['Onayınızla işlem yapılsın', 'Ücret bilgisi işlemden önce paylaşılır. Onay sonrası onarım yapılır, kombi test edilerek teslim edilir.'],
  ];
  return html`<ol class="process">
  ${steps.map(([t, d], i) => html`<li class="process__step"><span class="process__num" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`)}
</ol>`;
};

export const districtGrid = ({ headingLevel = 3 } = {}) => html`<ul class="districts">
  ${orderedDistricts.map(
    (d) => html`<li><a class="district" href="/bolgeler/${d.path}/">
      <h${headingLevel} class="district__name">${d.name}<span class="sr-only"> kombi servisi</span></h${headingLevel}>
      <span class="district__areas">${d.neighborhoods.slice(0, 4).join(', ')}</span>
      ${d.slug === 'kecioren' ? html`<span class="badge">Merkezimiz</span>` : ''}
    </a></li>`
  )}
</ul>`;

export const faqList = (items, { idPrefix = 'sss' } = {}) => html`<div class="faq">
  ${items.map(
    (f, i) => html`<details class="faq__item"${i === 0 ? ' open' : ''}>
      <summary id="${idPrefix}-${i + 1}"><span>${f.q}</span>${icon('chev-d', 'ico faq__chev')}</summary>
      <div class="faq__a"><p>${f.a}</p>${f.link ? html`<p><a href="${f.link.href}">${f.link.text}</a></p>` : ''}</div>
    </details>`
  )}
</div>`;

export const selfCheck = () => html`<section class="section section--check" aria-labelledby="kontrol-baslik">
  <div class="wrap selfcheck">
    <div class="selfcheck__gauge">${gaugeSvg({ value: 1.5 })}<p class="selfcheck__cap">Kombi soğukken ibre <strong>1–1,5 bar</strong> arasında olmalı.</p></div>
    <div class="selfcheck__body">
      <h2 id="kontrol-baslik">Servisi aramadan önce üç kontrol</h2>
      <p>Bu kontroller kombinin kapağını açmadan, güvenle yapılabilir ve sorunu telefonda daha hızlı anlamamızı sağlar.</p>
      <ol class="selfcheck__list">
        <li><span><strong>Basınç göstergesi</strong> 1–2 bar aralığında mı? Çok düşükse kombi güvenlik nedeniyle çalışmayabilir.</span></li>
        <li><span><strong>Gaz vanası</strong> açık mı, kombinin <strong>elektriği</strong> geliyor mu?</span></li>
        <li><span><strong>Ekrandaki kodu</strong> not edin. Kombiyi en fazla bir kez resetleyin; hata tekrar ediyorsa denemeyi bırakın.</span></li>
      </ol>
      <aside class="callout callout--danger" aria-label="Gaz kokusu uyarısı">
        <p>${icon('alert')}<span><strong>Gaz kokusu alırsanız</strong> kombiyi çalıştırmayın, elektrik anahtarlarına dokunmayın, gaz vanasını kapatın, ortamı havalandırın ve <a href="tel:187">187 Doğal Gaz Acil</a> hattını arayın.</span></p>
      </aside>
    </div>
  </div>
</section>`;

export const reviewsPanel = () => html`<section class="section" id="yorumlar" aria-labelledby="yorumlar-baslik">
  <div class="wrap">
    <div class="reviews">
      <div class="reviews__text">
        <h2 id="yorumlar-baslik">Müşteri yorumları</h2>
        <p>Hizmetimiz hakkındaki gerçek müşteri değerlendirmelerini Google İşletme Profilimizde okuyabilirsiniz. Servis aldıysanız deneyiminizi orada paylaşmanız, başka Ankaralıların doğru servisi bulmasına yardımcı olur.</p>
      </div>
      <div class="reviews__actions">
        <a class="btn btn--outline" href="${site.mapsUrl}" target="_blank" rel="noopener">${icon('star')}<span>Google yorumlarını görün</span></a>
        <p class="reviews__hint">Google Haritalar’da işletme sayfamızı açıp “Yorumlar” bölümünden okuyabilir ve yorum yazabilirsiniz.</p>
      </div>
    </div>
  </div>
</section>`;

export const finalCta = ({ title = 'Kombinizle ilgili teknik destek mi gerekiyor?', text = 'Servis talebinizi oluşturun ya da hemen bizimle iletişime geçin. Talepler 7 gün 24 saat alınır.', waMsg, loc = 'son-cta', formHref } = {}) =>
  html`<section class="final-cta" aria-labelledby="son-cta-baslik">
  <div class="wrap final-cta__inner">
    <div class="final-cta__text">
      <h2 id="son-cta-baslik">${title}</h2>
      <p>${text}</p>
    </div>
    ${ctaTrio({ loc, waMsg, formHref, theme: 'dark' })}
  </div>
</section>`;

// Hizmet ve ilçe sayfalarında yan kolon
export const sideCard = ({ waMsg, formHref = '/servis-kaydi/', loc = 'yan' } = {}) => html`<aside class="side-card" aria-label="Servis talebi">
  <p class="side-card__title">Servis talebi oluşturun</p>
  <p class="side-card__text">Talepler ${site.hours.label} alınır. Size seçtiğiniz yoldan dönüş yaparız.</p>
  <div class="side-card__actions">
    ${formBtn({ cls: 'btn btn--ember btn--block', href: formHref, loc })}
    ${callBtn({ cls: 'btn btn--navy btn--block', loc })}
    ${waBtn({ cls: 'btn btn--wa btn--block', msg: waMsg, loc })}
  </div>
  <p class="side-card__note">${icon('shield', 'ico ico--sm')}Ücret bilgisi işlemden önce paylaşılır; onayınız olmadan parça değiştirilmez.</p>
</aside>`;

export const illusTile = (key) => html`<div class="illus-tile">${illustrations[key]()}</div>`;

// ---------------------------------------------------------------------------
// Servis kayıt formu (Netlify Forms + sunucu tarafı doğrulama yapan fonksiyon)
export const serviceForm = ({ id = 'servis-formu', page = '/', presetService = '', headingLevel = 2, title = 'Servis kaydı oluşturun' } = {}) => {
  const opt = (v, sel) => html`<option${sel ? ' selected' : ''}>${esc(v)}</option>`;
  return html`<div class="form-card" id="${id}-kart">
  <div class="form-card__head">
    <h${headingLevel} id="${id}-baslik">${title}</h${headingLevel}>
    <p>Formu doldurun, talebinizi inceleyip size dönüş yapalım. <span class="req-note"><span aria-hidden="true">*</span> işaretli alanlar zorunludur.</span></p>
  </div>
  <form class="sform" id="${id}" name="servis-kaydi" method="POST" action="/tesekkurler/" data-netlify="true" netlify-honeypot="bot-field" novalidate data-service-form aria-labelledby="${id}-baslik">
    <input type="hidden" name="form-name" value="servis-kaydi">
    <input type="hidden" name="sayfa" value="${esc(page)}">
    <input type="hidden" name="baslangic" value="">
    <p class="hp" aria-hidden="true"><label>Bu alanı boş bırakın <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>

    <div class="sform__errors" role="alert" tabindex="-1" hidden data-error-summary></div>

    <fieldset class="sform__group">
      <legend>Size nasıl ulaşalım?</legend>
      <div class="field">
        <label for="${id}-ad">Ad Soyad <span class="req" aria-hidden="true">*</span></label>
        <input id="${id}-ad" name="ad" type="text" autocomplete="name" required maxlength="80" aria-describedby="${id}-ad-err">
        <p class="field__err" id="${id}-ad-err" hidden></p>
      </div>
      <div class="field">
        <label for="${id}-tel">Telefon Numarası <span class="req" aria-hidden="true">*</span></label>
        <input id="${id}-tel" name="telefon" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="05XX XXX XX XX" aria-describedby="${id}-tel-hint ${id}-tel-err">
        <p class="field__hint" id="${id}-tel-hint">Cep veya sabit hat; başında 0 olmadan da yazabilirsiniz.</p>
        <p class="field__err" id="${id}-tel-err" hidden></p>
      </div>
      <div class="field field--full">
        <fieldset class="choice" aria-describedby="${id}-pref-err">
          <legend>Size nasıl dönüş yapalım? <span class="req" aria-hidden="true">*</span></legend>
          <div class="choice__row">
            <label class="choice__opt"><input type="radio" name="iletisim_tercihi" value="Telefonla arayın" checked><span>Telefonla arayın</span></label>
            <label class="choice__opt"><input type="radio" name="iletisim_tercihi" value="WhatsApp’tan yazın"><span>WhatsApp’tan yazın</span></label>
            <label class="choice__opt"><input type="radio" name="iletisim_tercihi" value="Fark etmez"><span>Fark etmez</span></label>
          </div>
          <p class="field__err" id="${id}-pref-err" hidden></p>
        </fieldset>
      </div>
    </fieldset>

    <fieldset class="sform__group">
      <legend>Hizmet adresi</legend>
      <div class="field">
        <label for="${id}-ilce">Hizmet Alınacak İlçe <span class="req" aria-hidden="true">*</span></label>
        <select id="${id}-ilce" name="ilce" required aria-describedby="${id}-ilce-err">
          <option value="">İlçe seçin</option>
          ${orderedDistricts.map((d) => opt(d.name))}
        </select>
        <p class="field__err" id="${id}-ilce-err" hidden></p>
      </div>
      <div class="field">
        <label for="${id}-mahalle">Mahalle <span class="req" aria-hidden="true">*</span></label>
        <input id="${id}-mahalle" name="mahalle" type="text" required maxlength="80" autocomplete="off" aria-describedby="${id}-mahalle-hint ${id}-mahalle-err">
        <p class="field__hint" id="${id}-mahalle-hint">Açık adresinizi servis planlanırken ayrıca alırız.</p>
        <p class="field__err" id="${id}-mahalle-err" hidden></p>
      </div>
    </fieldset>

    <fieldset class="sform__group">
      <legend>Kombi ve talep bilgisi</legend>
      <div class="field">
        <label for="${id}-hizmet">Hizmet Türü <span class="req" aria-hidden="true">*</span></label>
        <select id="${id}-hizmet" name="hizmet" required aria-describedby="${id}-hizmet-err">
          <option value="">Hizmet türü seçin</option>
          ${formServiceOptions.map((o) => opt(o, o === presetService))}
        </select>
        <p class="field__err" id="${id}-hizmet-err" hidden></p>
      </div>
      <div class="field">
        <label for="${id}-marka">Kombi Markası <span class="req" aria-hidden="true">*</span></label>
        <select id="${id}-marka" name="marka" required aria-describedby="${id}-marka-err">
          <option value="">Marka seçin</option>
          ${brands.map((b) => opt(b))}
          <option>Diğer marka</option>
          <option>Bilmiyorum</option>
        </select>
        <p class="field__err" id="${id}-marka-err" hidden></p>
      </div>
      <div class="field">
        <label for="${id}-model">Kombi Modeli <span class="opt">(isteğe bağlı)</span></label>
        <input id="${id}-model" name="model" type="text" maxlength="60" autocomplete="off" aria-describedby="${id}-model-hint">
        <p class="field__hint" id="${id}-model-hint">Kombinin ön yüzünde ya da yan etiketinde yazar.</p>
      </div>
      <div class="field field--full">
        <label for="${id}-aciklama">Arıza veya Talep Açıklaması <span class="req" aria-hidden="true">*</span></label>
        <textarea id="${id}-aciklama" name="aciklama" rows="4" required minlength="10" maxlength="1000" aria-describedby="${id}-aciklama-hint ${id}-aciklama-err" placeholder="Örn. Kombi sabah ateşleme yapmıyor, ekranda F28 yazıyor. Basınç 1 bar."></textarea>
        <p class="field__hint" id="${id}-aciklama-hint">Belirtiyi, ne zamandan beri sürdüğünü ve ekrandaki hata kodunu yazmanız teşhisi hızlandırır. <span data-count-for="${id}-aciklama"></span></p>
        <p class="field__err" id="${id}-aciklama-err" hidden></p>
      </div>
    </fieldset>

    <div class="field field--full field--consent">
      <label class="consent" for="${id}-kvkk">
        <input id="${id}-kvkk" name="kvkk_onay" type="checkbox" value="Okudum, kabul ediyorum" required aria-describedby="${id}-kvkk-err">
        <span><a href="/kvkk-aydinlatma-metni/" target="_blank">KVKK Aydınlatma Metni</a>’ni okudum; servis talebimle ilgili benimle iletişime geçilmesini kabul ediyorum. <span class="req" aria-hidden="true">*</span></span>
      </label>
      <p class="field__err" id="${id}-kvkk-err" hidden></p>
    </div>

    <div class="sform__actions">
      <button class="btn btn--ember btn--lg" type="submit" data-submit>${icon('form')}<span data-submit-label>Servis Kaydını Gönder</span></button>
      <button class="btn btn--wa-outline btn--lg" type="button" data-wa-send>${icon('whatsapp')}<span>WhatsApp ile Gönder</span></button>
    </div>
    <p class="sform__note">${icon('shield', 'ico ico--sm')}<span><strong>Servis Kaydını Gönder</strong> seçeneğinde bilgileriniz şifreli bağlantıyla yalnızca Kombi 7/24 Ankara’ya iletilir. <strong>WhatsApp ile Gönder</strong> seçeneğinde mesaj WhatsApp uygulamanızda hazır olarak açılır; göndermek size kalır.</span></p>
    <div class="sform__status" role="status" aria-live="polite" data-status hidden></div>
  </form>

  <div class="sform__success" tabindex="-1" hidden data-success>
    ${icon('check', 'ico ico--xl sform__success-ico')}
    <h3>Servis talebiniz alındı</h3>
    <p data-success-text>Talebinizi inceleyip en kısa sürede size dönüş yapacağız. Acil bir durumda <a href="${telHref}">${site.phone.display}</a> numarasını arayabilirsiniz.</p>
    <dl class="sform__summary" data-summary></dl>
    <div class="cta-row">
      <a class="btn btn--wa" href="${waHref()}" target="_blank" rel="noopener" data-wa-followup data-track="whatsapp_click" data-loc="form-basari">${icon('whatsapp')}<span>Talebi WhatsApp’tan da iletin</span></a>
      ${callBtn({ cls: 'btn btn--outline', loc: 'form-basari' })}
    </div>
  </div>
</div>`;
};

// ---------------------------------------------------------------------------
// Footer
export const footer = () => {
  const y = new Date().getFullYear();
  return html`<footer class="site-footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <a class="brand brand--light" href="/">${logoMark(44)}<span class="brand__text"><span class="brand__name">Kombi 7/24 Ankara</span><span class="brand__tag">Kombi teknik servisi</span></span></a>
      <p>Keçiören merkezli profesyonel kombi teknik servisi. Ankara’nın 9 ilçesinde kombi arıza tamiri, bakım ve petek temizliği hizmeti veriyoruz.</p>
      <ul class="footer__contact">
        <li>${icon('phone')}<a href="${telHref}" data-track="phone_click" data-loc="footer">${site.phone.display}</a></li>
        <li>${icon('whatsapp')}<a href="${waHref()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="footer">WhatsApp ile yazın</a></li>
        ${site.email ? html`<li>${icon('mail')}<a href="mailto:${site.email}">${site.email}</a></li>` : ''}
        <li>${icon('pin')}<a href="${site.mapsUrl}" target="_blank" rel="noopener">${site.address.street}, ${site.address.district} / ${site.address.city}</a></li>
        <li>${icon('clock')}<span>Servis talepleri: ${site.hours.label}</span></li>
      </ul>
    </div>
    <nav class="footer__col" aria-label="Hizmetler">
      <p class="footer__title">Hizmetler</p>
      <ul>${services.map((s) => html`<li><a href="/hizmetler/${s.slug}/">${s.name}</a></li>`)}</ul>
    </nav>
    <nav class="footer__col" aria-label="Hizmet bölgeleri">
      <p class="footer__title">Hizmet bölgeleri</p>
      <ul>${orderedDistricts.map((d) => html`<li><a href="/bolgeler/${d.path}/">${d.name} Kombi Servisi</a></li>`)}</ul>
    </nav>
    <nav class="footer__col" aria-label="Kurumsal">
      <p class="footer__title">Kurumsal</p>
      <ul>
        <li><a href="/hakkimizda/">Hakkımızda</a></li>
        <li><a href="/iletisim/">İletişim</a></li>
        <li><a href="/servis-kaydi/">Servis Kaydı</a></li>
        <li><a href="/sss/">Sıkça Sorulan Sorular</a></li>
        <li><a href="/blog/">Kombi Rehberi</a></li>
      </ul>
      <p class="footer__title footer__title--spaced">Yasal</p>
      <ul>
        <li><a href="/kvkk-aydinlatma-metni/">KVKK Aydınlatma Metni</a></li>
        <li><a href="/gizlilik-politikasi/">Gizlilik Politikası</a></li>
        <li><a href="/cerez-politikasi/">Çerez Politikası</a></li>
        <li><a href="/kullanim-sartlari/">Kullanım Şartları</a></li>
      </ul>
    </nav>
  </div>
  <div class="wrap footer__legal">
    <p>© ${y} Kombi 7/24 Ankara. Tüm hakları saklıdır.</p>
    <p>Kombi 7/24 Ankara profesyonel bir kombi teknik servisidir; sitede geçen marka adları yalnızca hizmet verilen cihazları belirtir ve ilgili markaların yetkili servisi olduğumuz anlamına gelmez.</p>
  </div>
</footer>`;
};

// Mobilde sabit iletişim çubuğu + masaüstünde WhatsApp düğmesi
export const actionBar = (waMsg) => html`<nav class="action-bar" aria-label="Hızlı iletişim">
  <a class="action-bar__btn action-bar__btn--call" href="${telHref}" data-track="phone_click" data-loc="sabit-cubuk">${icon('phone')}<span>Ara</span></a>
  <a class="action-bar__btn action-bar__btn--wa" href="${waHref(waMsg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="sabit-cubuk">${icon('whatsapp')}<span>WhatsApp</span></a>
  <a class="action-bar__btn action-bar__btn--form" href="/servis-kaydi/" data-track="form_cta_click" data-loc="sabit-cubuk">${icon('form')}<span>Servis Kaydı</span></a>
</nav>
<a class="wa-float" href="${waHref(waMsg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="yuzen-buton" aria-label="WhatsApp ile yazın">${icon('whatsapp')}</a>`;

export const consentBanner = () => html`<div class="consent-bar" role="region" aria-label="Çerez tercihi" hidden data-consent>
  <p>Sitenin nasıl kullanıldığını anlamak için analitik çerezleri kullanmak istiyoruz. Form içeriğiniz analitik araçlarına gönderilmez. <a href="/cerez-politikasi/">Çerez Politikası</a></p>
  <div class="consent-bar__actions"><button class="btn btn--outline btn--sm" type="button" data-consent-no>Reddet</button><button class="btn btn--navy btn--sm" type="button" data-consent-yes>Kabul et</button></div>
</div>`;

export { orderedDistricts, byGroup };
