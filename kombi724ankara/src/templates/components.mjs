// Ortak bileşenler: üst bilgi, menü, CTA alanları, kartlar, form, SSS, footer.
import { existsSync } from 'node:fs';
import { isCC } from '../content/gorsel-politika.mjs';
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { mahalleler, mahalleSayisi } from '../content/mahalleler.mjs';
import areaMeta from '../assets/harita/bolge-haritasi.json' with { type: 'json' };
import { kisaYol } from './harita.mjs';
import { site, districtOrder } from '../config.mjs';
import { services, formServiceOptions, formDistricts, formBrands } from '../content/services.mjs';
import { districts, districtBySlug } from '../content/districts.mjs';
import { blogCategories } from '../../content/blog-kategorileri.mjs';
import { esc, html } from '../lib/html.mjs';
import { icon, logoMark } from './icons.mjs';
import { sahneByKey } from '../../content/sahneler.mjs';

// İletişim: "ara" telefon numarasını arar (tel:), "yaz" WhatsApp sohbetini hazır mesajla açar (wa.me).
export const telHref = `tel:${site.phone.e164}`;
export const waHref = (msg = site.whatsapp.defaultMessage) => `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(msg)}`;
export const waServiceMsg = (name) =>
  `Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. ${name} için teknik servis desteği almak istiyorum.`;

const orderedDistricts = districtOrder.map((s) => districtBySlug[s]);
const byGroup = (g) => services.filter((s) => s.group === g);

// ---------------------------------------------------------------------------
// İletişim düğmeleri
// Eylem kartları: ne olacağını iki satırda söyleyen geniş dokunma alanları (ara, yaz, servis kaydı, gönder).
const eylemIc = (ikon, baslik, alt) =>
  html`<span class="eylem__ikon">${icon(ikon)}</span><span class="eylem__metin"><strong>${baslik}</strong><small>${alt}</small></span>${icon('chev-r', 'ico eylem__ok')}`;

export const araKart = ({ loc = 'genel' } = {}) =>
  html`<a class="eylem eylem--ara" href="${telHref}" data-track="phone_click" data-loc="${loc}">${eylemIc('phone', 'Telefonla Arayın', site.phone.display)}</a>`;

export const yazKart = ({ msg, loc = 'genel', baslik = 'WhatsApp’tan Yazın' } = {}) =>
  html`<a class="eylem eylem--yaz" href="${waHref(msg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="${loc}">${eylemIc('whatsapp', baslik, 'Hazır mesajla sohbet açılır')}</a>`;

export const formKart = ({ href = '/servis-kaydi/', loc = 'genel', alt = 'Formu WhatsApp’tan gönderin' } = {}) =>
  html`<a class="eylem eylem--form" href="${href}" data-track="form_cta_click" data-loc="${loc}">${eylemIc('form', 'Servis Kaydı Oluştur', alt)}</a>`;

export const gonderKart = ({ loc = 'genel', sinif = '' } = {}) =>
  html`<button class="eylem eylem--gonder ${sinif}" type="submit" data-track="whatsapp_click" data-loc="${loc}">${eylemIc('whatsapp', 'WhatsApp ile Gönder', 'Mesajınız hazır açılır')}</button>`;

// Yan yana iki yol: telefon ve WhatsApp
export const ikili = ({ msg, loc = 'genel' } = {}) => html`<div class="eylemler eylemler--iki">${araKart({ loc })}${yazKart({ msg, loc })}</div>`;

// Üç yol birlikte: servis kaydı, WhatsApp, telefon
export const eylemSeti = ({ loc, waMsg, formHref, theme = 'light' } = {}) =>
  html`<div class="eylemler eylemler--${theme}">${formKart({ href: formHref, loc })}${yazKart({ msg: waMsg, loc })}${araKart({ loc })}</div>`;

// Tek satırlık düğmeler. Alt alta dizilen (btn--block) düğmeler kendiliğinden eylem kartı olur; kart:true/false ile zorlanabilir.
const kartMi = (cls, kart) => (kart === undefined ? /btn--block/.test(cls) : kart);

export const callBtn = ({ cls = 'btn btn--ink', label = 'Hemen Arayın', showNumber = true, loc = 'genel', kart } = {}) =>
  kartMi(cls, kart)
    ? araKart({ loc })
    : html`<a class="${cls}" href="${telHref}" data-track="phone_click" data-loc="${loc}"${showNumber ? html` aria-label="Telefonla arayın: ${site.phone.display}"` : ''}>${icon('phone')}<span>${showNumber ? site.phone.display : label}</span></a>`;

export const waBtn = ({ cls = 'btn btn--wa', label = 'WhatsApp’tan Yazın', msg, loc = 'genel', kart } = {}) =>
  kartMi(cls, kart)
    ? yazKart({ msg, loc })
    : html`<a class="${cls}" href="${waHref(msg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="${loc}">${icon('whatsapp')}<span>${label}</span></a>`;

export const formBtn = ({ cls = 'btn btn--ember', label = 'Servis Kaydı Oluştur', href = '/servis-kaydi/', loc = 'genel', kart } = {}) =>
  kartMi(cls, kart)
    ? formKart({ href, loc })
    : html`<a class="${cls}" href="${href}" data-track="form_cta_click" data-loc="${loc}">${icon('form')}<span>${label}</span></a>`;

// ---------------------------------------------------------------------------
// Üst şerit ve header
export const topbar = () => html`<nav class="topbar" aria-label="Kısa bağlantılar">
  <div class="topbar__ic">
    <a class="topbar__durum" href="/servis-kaydi/" data-track="form_click" data-loc="topbar"><span class="live-dot" aria-hidden="true"></span>7/24 servis talebi</a>
    <p class="topbar__yer">${icon('pin')}Keçiören merkezli, Ankara’nın 9 ilçesinde kombi servisi</p>
    <ul class="topbar__link">
      <li><a href="/sahadan-kareler/">${icon('camera')}Sahadan kareler</a></li>
      <li><a href="/kombiler/">${icon('tag')}Modeller</a></li>
      <li><a href="/sss/">${icon('info')}Sık sorulanlar</a></li>
    </ul>
  </div>
</nav>`;

export const brandLink = ({ light = false, size = 44, tag = true } = {}) => html`<a class="brand${light ? ' brand--light' : ''}" href="/">
  ${logoMark(size)}
  <span class="brand__text">
    <span class="brand__name">KOMBİ 7/24</span>
    <span class="brand__sub"><span class="brand__city">ANKARA</span>${tag ? html`<span class="brand__tag">Profesyonel Teknik Servis</span>` : ''}</span>
  </span><span class="sr-only">, ana sayfa</span>
</a>`;

const megaCol = (title, items, tum) => html`<div class="mega__col">
  <p class="mega__title">${title}</p>
  <ul>${items.map((i) => html`<li><a href="${i.href}"><span>${i.text}</span></a></li>`)}</ul>
  ${tum ? html`<a class="link-strong mega__tum" href="${tum.href}">${tum.text}${icon('chev-r', 'ico ico--sm')}</a>` : ''}
</div>`;

const KB_MENU = [
  ['/kombi-teknik-bilgi-merkezi/kombi-nasil-calisir/', 'Kombi nasıl çalışır?', 'gear'],
  ['/kombi-teknik-bilgi-merkezi/kombi-parcalari/', 'Kombi parçaları', 'wrench'],
  ['/kombi-teknik-bilgi-merkezi/kombi-arizalari/', 'Kombi arızaları', 'alert'],
  ['/kombi-teknik-bilgi-merkezi/kombi-bakimi/', 'Kombi bakımı', 'check'],
  ['/kombi-teknik-bilgi-merkezi/kombi-kullanimi/', 'Kombi kullanımı', 'gauge'],
  ['/kombi-teknik-bilgi-merkezi/petek-ve-kalorifer-tesisati/', 'Petek ve tesisat', 'radiator'],
  ['/kombi-teknik-bilgi-merkezi/enerji-verimliligi/', 'Enerji verimliliği', 'leaf'],
  ['/kombi-teknik-bilgi-merkezi/kombi-markalari/', 'Kombi markaları', 'tag'],
  ['/kombi-teknik-bilgi-merkezi/teknik-sozluk/', 'Teknik sözlük', 'book'],
];

// Menüdeki "Hizmet Bölgeleri": her ilçe açılır; mahalleler ilk açılışta JS ile listelenir (veri JSON olarak gömülü,
// sayfa başına 500 bağlantı yerine ~7 KB). JS yoksa ilçe bağlantısı, mahalle listesi olan ilçe sayfasına gider.
const menuBolgeler = () => {
  const list = orderedDistricts.filter((d) => mahalleler[d.slug]);
  const data = Object.fromEntries(list.map((d) => [d.slug, mahalleler[d.slug].gruplar.filter((g) => g.liste.length).map((g) => [g.ad, g.liste])]));
  return html`<div class="mega mega--bolge" id="mega-bolge" data-sub>
    <div class="mega__inner">
      <div class="mbolge">
        <p class="mega__title">İlçenizi açın, mahallenizi seçin</p>
        <div class="mbolge__list">
          ${list.map((d) => html`<details class="mbolge__ilce" data-mbolge-ilce="${d.slug}" data-ad="${d.name}">
            <summary><span class="mbolge__ad">${d.name}</span><span class="mbolge__sayi">${mahalleSayisi(d.slug)}</span>${icon('chev-d', 'ico ico--sm mbolge__chev')}</summary>
            <div class="mbolge__body">
              <div data-mbolge-liste></div>
              <a class="mbolge__more" href="/bolgeler/${d.path}/">${d.name} kombi servisi sayfası${icon('chev-r', 'ico ico--sm')}</a>
            </div>
          </details>`)}
        </div>
        <a hidden href="/servis-kaydi/" data-mbolge-form>Servis kaydı</a>
        <script type="application/json" data-mbolge-veri>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
      </div>
      <div class="mega__col mega__feature">
        <p class="mega__title">Tüm bölgeler</p>
        <p>Mahallenizi seçtiğinizde servis kaydı formu, ilçe ve mahalle yazılı olarak açılır.</p>
        <a class="link-strong" href="/bolgeler/">Hizmet bölgeleri sayfası${icon('chev-r', 'ico ico--sm')}</a>
      </div>
    </div>
  </div>`;
};

const MENU_ALT = { 'kombi-tamirati': 'Arızayı bulma ve onarım', 'kombi-bakimi': 'Temizlik, ölçüm ve ayar', 'kombi-revizyonu': 'Yıpranan parçaların yenilenmesi', 'kombi-anakart-tamiri': 'Kontrol kartı onarımı', 'petek-temizligi': 'Makineli, ilaçsız temizlik', 'kombi-ariza-tespiti': 'Ölçümle teşhis' };

export const header = (current = '') => {
  const isCur = (p) => (current === p || (p !== '/' && current.startsWith(p)) ? ' aria-current="page"' : '');
  const sub = (p) => (current.startsWith(p) ? ' data-current' : '');
  const ariza = '/kombi-teknik-bilgi-merkezi/kombi-arizalari/';
  return html`<header class="site-header" data-header>
  <div class="header__ic">
    ${brandLink({ size: 46 })}
    <div class="header__contact">
      <a class="hline" href="${telHref}" data-track="phone_click" data-loc="header"><span class="hline__ico">${icon('phone')}</span><span class="hline__text"><small>Servis hattı</small><strong>${site.phone.display}</strong></span></a>
      ${waBtn({ cls: 'btn btn--wa-outline header__wa', loc: 'header' })}
      ${formBtn({ cls: 'btn btn--ember header__cta', loc: 'header' })}
    </div>
    <div class="header__mobile">
      <a class="icon-btn icon-btn--ara" href="${telHref}" data-track="phone_click" data-loc="header-mobil" aria-label="Telefonla arayın: ${site.phone.display}">${icon('phone')}</a>
      <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" data-menu-btn>
        <span class="menu-btn__open">${icon('menu')}<span class="sr-only">Menüyü aç</span></span>
        <span class="menu-btn__close">${icon('close')}<span class="sr-only">Menüyü kapat</span></span>
      </button>
    </div>
  </div>
  <nav class="nav" id="site-nav" aria-label="Ana menü" data-nav>
    <div class="nav__ic">
      <a class="nav__logo" href="/" aria-label="Kombi 7/24 Ankara, ana sayfa">${logoMark(36)}</a>
      <ul class="nav__list">
        <li class="nav__item nav__item--home"><a href="/"${current === '/' ? ' aria-current="page"' : ''}>Ana Sayfa</a></li>
        <li class="nav__item nav__item--sub">
          <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mega-hizmet" data-sub-toggle data-mobil-acik${sub('/hizmetler/')}>Hizmetler${icon('chev-d', 'ico ico--sm')}</button>
          <div class="mega" id="mega-hizmet" data-sub>
            <div class="mega__inner">
              <div class="mega__col mega__col--ana">
                <p class="mega__title">Kombi servis hizmetleri</p>
                <ul class="mega__hizmet">${byGroup('ana').map((s) => html`<li><a href="/hizmetler/${s.slug}/"${isCur(`/hizmetler/${s.slug}/`)}>${icon(s.icon)}<span><strong>${s.menuName}</strong><small>${MENU_ALT[s.slug]}</small></span></a></li>`)}</ul>
                <a class="link-strong mega__tum" href="/hizmetler/">Tüm hizmetler${icon('chev-r', 'ico ico--sm')}</a>
              </div>
              ${megaCol('Yaşadığınız soruna göre', [
                { href: `${ariza}kombi-devreye-girmiyor/`, text: 'Kombi çalışmıyor' },
                { href: `${ariza}kombi-sicak-su-vermiyor/`, text: 'Kombi sıcak su vermiyor' },
                { href: `${ariza}kombi-petekleri-isitmiyor/`, text: 'Petekler ısınmıyor' },
                { href: `${ariza}kombi-basinc-dusuruyor/`, text: 'Kombi basıncı düşüyor' },
                { href: `${ariza}kombi-su-akitiyor/`, text: 'Kombi su akıtıyor' },
              ], { href: ariza, text: 'Tüm arızalar' })}
            </div>
          </div>
        </li>
        <li class="nav__item nav__item--kod"><a href="/markalar/"${isCur('/markalar/')} data-track="marka_menu_click" data-loc="menu">Markalar</a></li>
        <li class="nav__item nav__item--sub nav__item--bolge">
          <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mega-bolge" data-sub-toggle${sub('/bolgeler/')}>Hizmet Bölgeleri${icon('chev-d', 'ico ico--sm')}</button>
          ${menuBolgeler()}
        </li>
        <li class="nav__item nav__item--sub">
          <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mega-bilgi" data-sub-toggle${sub('/kombi-teknik-bilgi-merkezi/')}>Bilgi Merkezi${icon('chev-d', 'ico ico--sm')}</button>
          <div class="mega mega--kb" id="mega-bilgi" data-sub>
            <div class="mega__inner">
              <div class="mega__col mega__col--ana">
                <p class="mega__title">Teknik bilgi merkezi</p>
                <ul class="mega__grid">${KB_MENU.map(([href, text, ic]) => html`<li><a href="${href}">${icon(ic)}<span>${text}</span></a></li>`)}</ul>
              </div>
              <div class="mega__col mega__feature">
                <p class="mega__title">Aradığınızı bulun</p>
                <p>Parçalar, arızalar ve kullanım rehberleri: kaynaklı ve sade Türkçe.</p>
                <a class="link-strong" href="/kombi-teknik-bilgi-merkezi/">Bilgi merkezine gidin${icon('chev-r', 'ico ico--sm')}</a>
                <a class="link-strong" href="/blog/">Blog yazıları${icon('chev-r', 'ico ico--sm')}</a>
              </div>
            </div>
          </div>
        </li>
        <li class="nav__item nav__item--ucret"><a href="/fiyat-teklifi/"${isCur('/fiyat-teklifi/')} data-track="ucret_click" data-loc="menu">Fiyat Teklifi</a></li>
        <li class="nav__item"><a href="/blog/"${isCur('/blog/')}>Blog</a></li>
        <li class="nav__item"><a href="/hakkimizda/"${isCur('/hakkimizda/')}>Hakkımızda</a></li>
        <li class="nav__item"><a href="/iletisim/"${isCur('/iletisim/')}>İletişim</a></li>
      </ul>
      <div class="nav__sag">
        <a class="icon-btn icon-btn--ara" href="${telHref}" data-track="phone_click" data-loc="header-dar" aria-label="Telefonla arayın: ${site.phone.display}">${icon('phone')}</a>
        ${formBtn({ cls: 'btn btn--ember', label: 'Servis Kaydı', loc: 'header-dar' })}
      </div>
      <div class="nav__mobile-cta">
        ${eylemSeti({ loc: 'menu' })}
        <p class="nav__note">${icon('clock')}Servis talepleri ${site.hours.label} alınır.</p>
      </div>
    </div>
  </nav>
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

const picture = (name, alt, { sizes = '(min-width: 1024px) 40vw, 100vw', widths, w, h, loading = 'lazy', cls = '' } = {}) => {
  const set = (ext) => widths.map((x) => `/images/${name}-${x}.${ext} ${x}w`).join(', ');
  return html`<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><img class="${cls}" src="/images/${name}-${widths[widths.length - 1]}.webp" srcset="${set('webp')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" loading="${loading}"${
    // İlk ekrandaki görsel sayfayla aynı karede çizilir: Safari "async" görseli yazıdan bir süre sonra gösterir.
    loading === 'eager' ? ' decoding="sync" fetchpriority="high"' : ' decoding="async"'
  }></picture>`;
};

export let imageManifest = {};
export const setImageManifest = (m) => (imageManifest = m);
export const img = (name, alt, opts = {}) => {
  const m = imageManifest[name];
  return picture(name, alt, { widths: m.widths, w: m.w, h: m.h, ...opts });
};

// Özgün sahne çizimleri (content/sahneler.mjs). Canlı sitede /images/sahne/<key>.svg dosyası kullanılır.
// Önizleme yayını dosya sayısıyla sınırlı olduğundan önizlemede çizimler sayfaya gömülür (data URI).
const SAHNE_DOSYA = new Set();
let sahneGomulu = false;
export const setSahneGomulu = (v) => (sahneGomulu = v);
export { sahneler, sahneByKey, sahneByHedef, GRUPLAR as SAHNE_GRUPLARI } from '../../content/sahneler.mjs';
export const sahneSrc = (key) =>
  sahneGomulu && !SAHNE_DOSYA.has(key) ? `data:image/svg+xml,${encodeURIComponent(sahneByKey[key].svg).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%3A/g, ':').replace(/%2F/g, '/').replace(/%2C/g, ',').replace(/%3B/g, ';')}` : `/images/sahne/${key}.svg`;
/** 640×400 sahne görseli; varsayılan olarak tembel yüklenir. alt '' verilirse süs görseli sayılır. */
export const sahneImg = (key, { cls = 'sahne', loading = 'lazy', alt, priority = false } = {}) => {
  const s = sahneByKey[key];
  if (!s) return '';
  return html`<img class="${cls}" src="${sahneSrc(key)}" width="640" height="400" alt="${esc(alt ?? s.alt)}" loading="${loading}" decoding="async"${priority ? ' fetchpriority="high"' : ''}>`;
};
/** Metin içi figür: çizim + kısa açıklama. */
export const sahneFig = (key, { cap, cls = '', loading = 'lazy', priority = false } = {}) => {
  const s = sahneByKey[key];
  if (!s) return '';
  return html`<figure class="sahne-fig${cls ? ' ' + cls : ''}">${sahneImg(key, { loading, priority })}<figcaption>${esc(cap || s.alt)}<span class="sahne-fig__not"> · Özgün çizim</span></figcaption></figure>`;
};


/** Talepten teslime dört adım: boru hattı ve her adımın 3D görseli (scripts/3d/esyalar.py) */
export const processSteps = () => {
  const adimlar = [
    ['adim-talep', 'Talep', 'Arayın, WhatsApp’tan yazın ya da formu doldurun. Markayı, belirtiyi ve varsa ekrandaki kodu iletin.'],
    ['adim-randevu', 'Ön bilgi ve randevu', 'Size dönüş yapar, olası nedenleri konuşur ve ziyaret zamanını birlikte belirleriz.'],
    ['adim-teshis', 'Yerinde teşhis ve ücret onayı', 'Kombi çalıştırılıp ölçülür. Arızanın nedeni, yapılacak işlem ve ücret işe başlamadan söylenir.'],
    ['adim-teslim', 'İşlem, test ve teslim', 'Onayınızla işlem yapılır. Kombi ısıtma ve sıcak su konumlarında denenip teslim edilir.'],
  ];
  return html`<div class="hat"><span class="hat__boru" aria-hidden="true"><span class="hat__su"></span></span><ol class="hat__adim">${adimlar.map(([g, t, d], i) => html`
  <li><span class="hat__halka" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${d}</p><span class="hat__gorsel">${img(g, '', { sizes: '(min-width: 1240px) 290px, (min-width: 900px) 23vw, 78vw' })}</span></li>`)}
</ol></div>`;
};

/** Kısa madde listesi (onay işaretli) */
export const sembolListe = (maddeler, cls = 'aside-points') => html`<ul class="${cls}">${maddeler.map((m) => html`<li>${icon('check')}<span>${m}</span></li>`)}</ul>`;

// Ana sayfa: "Mahallenizi arayın" kutusu (brif: mahalle bulununca servis formu o ilçe ve mahalleyle dolar).
// Veri sayfaya JSON olarak gömülür; bağlantı tabanları gizli <a> öğelerinden okunur (önizlemede göreli yollara çevrilir).
export const mahalleFinder = () => {
  const data = orderedDistricts
    .filter((d) => mahalleler[d.slug])
    .map((d) => [d.name, d.slug, mahalleler[d.slug].gruplar.flatMap((g) => g.liste)]);
  return html`<div class="mfind" data-mfind>
  <h3 class="mfind__title" id="mfind-baslik">${icon('search', 'ico')}Mahallenizi arayın</h3>
  <p class="mfind__lead" id="mfind-yardim">Seçtiğiniz mahalle, ilçesiyle birlikte servis kaydı formuna yazılır.</p>
  <label class="mahalle__search mfind__search">${icon('search', 'ico ico--sm')}<span class="sr-only">Mahalle ara</span><input type="search" placeholder="Mahalle adı (ör. Etlik)" autocomplete="off" aria-describedby="mfind-yardim" aria-controls="mfind-sonuc" data-mfind-input></label>
  <p class="mfind__status" role="status" aria-live="polite" data-mfind-status></p>
  <ul class="mfind__list" id="mfind-sonuc" aria-labelledby="mfind-baslik" data-mfind-list></ul>
  <div hidden><a href="/servis-kaydi/" data-mfind-form>Servis kaydı</a>${orderedDistricts.map((d) => html`<a href="/bolgeler/${d.path}/" data-mfind-ilce="${d.slug}">${d.name}</a>`)}</div>
  <script type="application/json" data-mfind-data>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
</div>`;
};

export const faqList = (items, { idPrefix = 'sss', openFirst = true } = {}) => html`<div class="faq">
  ${items.map(
    (f, i) => html`<details class="faq__item"${i === 0 && openFirst ? ' open' : ''}>
      <summary id="${idPrefix}-${i + 1}"><span>${f.q}</span>${icon('chev-d', 'ico faq__chev')}</summary>
      <div class="faq__a"><p>${f.a}</p>${f.link ? html`<p><a href="${f.link.href}">${f.link.text}</a></p>` : ''}</div>
    </details>`
  )}
</div>`;

/** Servisi aramadan önce üç kontrol: 3D basınç göstergesi (ana sayfa, iletişim, SSS) */
export const selfCheck = () => html`<section class="section kontrol" aria-labelledby="kontrol-baslik">
  <div class="wrap kontrol__ic">
    <figure class="kontrol__alet" data-gorunce>
      <span class="kontrol__kadran">${img('uc-manometre', 'Kombi basınç göstergesi: ibre yeşil alanda, 1 ile 1,5 bar arasında', { sizes: '(min-width: 1000px) 420px, 72vw' })}<span class="kontrol__ibre" aria-hidden="true">${img('uc-ibre', '', { sizes: '(min-width: 1000px) 420px, 72vw' })}</span></span>
      <figcaption>Kombi soğukken ibre <strong>1–1,5 bar</strong> arasında olmalı.</figcaption>
    </figure>
    <div>
      <div class="ikibas"><h2 id="kontrol-baslik">Servisi aramadan önce üç kontrol</h2><p>Kombinin kapağını açmadan güvenle yapılır; sorunu daha hızlı anlamamızı sağlar.</p></div>
      <ol class="kontrol__liste">
        <li><strong>Basınç göstergesi</strong> 1–2 bar aralığında mı? Çok düşükse kombi güvenlik nedeniyle çalışmayabilir.</li>
        <li><strong>Gaz vanası</strong> açık mı, kombinin <strong>elektriği</strong> geliyor mu?</li>
        <li><strong>Ekrandaki kodu</strong> not edin. Kombiyi en fazla bir kez resetleyin; hata tekrar ediyorsa denemeyi bırakın.</li>
      </ol>
      <aside class="gazuyari" aria-label="Gaz kokusu uyarısı">${icon('alert')}<p><strong>Gaz kokusu alırsanız</strong> kombiyi çalıştırmayın, elektrik anahtarlarına dokunmayın. Gaz vanasını kapatın, ortamı havalandırın ve <strong>187 Doğal Gaz Acil</strong> hattını arayın.</p></aside>
    </div>
  </div>
</section>`;


// ---------------------------------------------------------------------------
// Servis kayıt formu: orijinal sitedeki alanlar ve "WhatsApp ile Gönder", dört kısa adıma bölünmüş (adimlar.js; JS yoksa hepsi alt alta).
// Veriler siteye kaydedilmez; tarayıcıda doğrulanıp wa.me bağlantısıyla WhatsApp mesajı olarak hazırlanır.
// Eklenen alanlar: mahalle, kombi modeli, tercih edilen tarih/saat, fotoğraf (WhatsApp sohbetine eklenir), KVKK onayı.
export const serviceForm = ({ id = 'servis-formu', presetService = '', headingLevel = 2, title = 'Servis Kaydı Aç' } = {}) => {
  const opt = (v, sel) => html`<option${sel ? ' selected' : ''}>${esc(v)}</option>`;
  const err = (name) => html`<p class="field__err" id="${id}-${name}-err" hidden></p>`;
  const zorunlu = html` <span class="req" aria-hidden="true">*</span>`;
  const mahalleVeri = JSON.stringify(Object.fromEntries(districts.filter((d) => mahalleler[d.slug]).map((d) => [d.name, mahalleler[d.slug].gruplar.flatMap((g) => g.liste)]))).replace(/</g, '\\u003c');
  return html`<div class="form-card form-card--adimli" id="${id}-kart">
  <div class="form-card__head">
    <h${headingLevel} id="${id}-baslik">${title}</h${headingLevel}>
    <p class="req-note"><span aria-hidden="true">*</span> işaretli alanlar zorunludur.</p>
    <span class="form-card__gorsel" aria-hidden="true">${img('uc-kayit', '', { sizes: '170px' })}</span>
  </div>
  <form class="sform sform--adimli" id="${id}" action="https://wa.me/${site.whatsapp.number}" method="get" target="_blank" novalidate data-service-form data-adimli aria-labelledby="${id}-baslik">
    <div class="sform__errors" role="alert" tabindex="-1" hidden data-error-summary></div>
    <ol class="sadimlar" aria-label="Formun adımları">${['İletişim', 'Adres', 'Kombi', 'Gönder'].map((ad, i) => html`<li><button type="button" data-sadim-git="${i}"${i ? ' disabled' : ' aria-current="step"'}><i>${i + 1}</i><span>${ad}</span></button></li>`)}</ol>
    <ul class="sozet" aria-label="Seçtikleriniz" hidden data-sozet></ul>
    <p class="sr-only" role="status" data-sadim-durum></p>
    <div class="sform__sahne" data-sadim-sahne>
    <div class="sadim is-etkin" data-sadim>
    <fieldset class="sgrup">
      <legend tabindex="-1">Size nasıl ulaşalım?</legend><div class="sgrup__ic">
      <div class="field">
        <label for="${id}-ad">Ad Soyad${zorunlu}</label>
        <input id="${id}-ad" name="ad" type="text" autocomplete="name" required maxlength="80" aria-describedby="${id}-ad-err">
        ${err('ad')}
      </div>
      <div class="field">
        <label for="${id}-telefon">Telefon${zorunlu}</label>
        <input id="${id}-telefon" name="telefon" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="05XX XXX XX XX" aria-describedby="${id}-telefon-err">
        ${err('telefon')}
      </div>
      </div>
    </fieldset>
    <fieldset class="sgrup sgrup--tercih choice">
      <legend>İletişim Tercihi</legend><div class="sgrup__ic">
      <div class="choice__row field--full">
        <label class="choice__opt"><input type="radio" name="iletisim" value="Telefonla aranmak istiyorum" checked><span>${icon('phone')}Beni arayın</span></label>
        <label class="choice__opt"><input type="radio" name="iletisim" value="WhatsApp’tan yazılmasını istiyorum"><span>${icon('whatsapp')}WhatsApp’tan yazın</span></label>
      </div>
      </div>
    </fieldset>
    </div>
    <div class="sadim" data-sadim>
    <fieldset class="sgrup">
      <legend tabindex="-1">Kombi nerede?</legend><div class="sgrup__ic">
      <div class="field">
        <label for="${id}-ilce">İlçe${zorunlu}</label>
        <select id="${id}-ilce" name="ilce" required aria-describedby="${id}-ilce-err">
          <option value="">Seçiniz</option>
          ${formDistricts.map((d) => opt(d))}
        </select>
        ${err('ilce')}
      </div>
      <div class="field">
        <label for="${id}-mahalle">Mahalle${zorunlu}</label>
        <select id="${id}-mahalle" name="mahalle" required aria-describedby="${id}-mahalle-err" data-mahalle-sec>
          <option value="">Önce ilçenizi seçin</option>
        </select>
        <script type="application/json" data-mahalle-veri>${mahalleVeri}</script>
        ${err('mahalle')}
      </div>
      <div class="field" hidden data-mahalle-diger-alan>
        <label for="${id}-mahalle-diger">Mahallenizin adı${zorunlu}</label>
        <input id="${id}-mahalle-diger" name="mahalle_diger" type="text" maxlength="80" autocomplete="address-level4" aria-describedby="${id}-mahalle-err">
      </div>
      <div class="field field--full">
        <label for="${id}-adres">Adres${zorunlu}</label>
        <textarea id="${id}-adres" name="adres" rows="2" required maxlength="300" autocomplete="street-address" placeholder="Cadde ya da sokak, bina ve daire no" aria-describedby="${id}-adres-err"></textarea>
        ${err('adres')}
      </div>
      </div>
    </fieldset>
    </div>
    <div class="sadim" data-sadim>
    <fieldset class="sgrup">
      <legend tabindex="-1">Kombiniz ve sorun</legend><div class="sgrup__ic">
      <div class="field">
        <label for="${id}-marka">Kombi Markası${zorunlu}</label>
        <select id="${id}-marka" name="marka" required aria-describedby="${id}-marka-err">
          <option value="">Seçiniz</option>
          ${formBrands.map((b) => opt(b))}
        </select>
        ${err('marka')}
      </div>
      <div class="field">
        <label for="${id}-model">Kombi Modeli <small>isteğe bağlı</small></label>
        <select id="${id}-model" name="model" aria-describedby="${id}-model-hint" data-model-sec disabled>
          <option value="">Önce markanızı seçin</option>
        </select>
        <p class="field__hint" id="${id}-model-hint">Listede yoksa “Modelim listede yok”u seçip yazabilirsiniz.</p>
        <details class="sform__onizleme sform__etiket"><summary>Modelimi nereden öğrenirim?</summary><div>${img('uc-etiket', '', { sizes: '(min-width: 700px) 320px, 82vw' })}<p>Model adı, kombinin ön yüzünde, alt kısmında ya da ön kapağın iç tarafındaki bilgi etiketinde yazar. Bulamazsanız bu alanı boş bırakın; ekibimiz geldiğinde bakar.</p></div></details>
      </div>
      <div class="field" hidden data-model-diger-alan>
        <label for="${id}-model-diger">Kombi modelinin adı <small>isteğe bağlı</small></label>
        <input id="${id}-model-diger" name="model_diger" type="text" maxlength="80" autocomplete="off" placeholder="Etiketteki model adı">
      </div>
      <div class="field">
        <label for="${id}-ariza">Arıza / Talep Türü${zorunlu}</label>
        <select id="${id}-ariza" name="ariza" required aria-describedby="${id}-ariza-err">
          <option value="">Seçiniz</option>
          ${formServiceOptions.map((o) => opt(o, o === presetService))}
        </select>
        ${err('ariza')}
      </div>
      <div class="field">
        <label for="${id}-kod">Ekrandaki Hata Kodu <small>isteğe bağlı</small></label>
        <input id="${id}-kod" name="kod" type="text" maxlength="12" placeholder="Ör. F.28" autocomplete="off">
      </div>
      </div>
    </fieldset>
    <details class="sek" data-sform-ek>
      <summary><span><strong>Randevu zamanı, fotoğraf ve not ekleyin</strong><small>İsteğe bağlı</small></span>${icon('chev-d')}</summary>
      <div class="sgrup__ic">
        <div class="field">
          <label for="${id}-tarih">Tercih Edilen Tarih</label>
          <input id="${id}-tarih" name="tarih" type="date" data-min-today>
        </div>
        <div class="field">
          <label for="${id}-saat">Saat Aralığı</label>
          <select id="${id}-saat" name="saat">
            <option value="">Fark etmez</option>
            <option>08:00–12:00</option>
            <option>12:00–16:00</option>
            <option>16:00–20:00</option>
          </select>
        </div>
        <div class="field field--full">
          <label for="${id}-foto">Fotoğraf</label>
          <div class="upload">
            <input id="${id}-foto" name="foto" type="file" accept="image/*" multiple aria-describedby="${id}-foto-hint ${id}-foto-err" data-photo-input>
            <p class="upload__label">${icon('camera')}<span><strong>Fotoğraf seçin</strong> veya çekin</span></p>
          </div>
          <p class="field__hint" id="${id}-foto-hint">En fazla 3 fotoğraf, her biri en fazla 5 MB. Kombinin ekranı, etiketi ya da arızalı bölge yeterlidir. Fotoğraflar WhatsApp sohbetine eklenir.</p>
          <ul class="upload__list" data-photo-list hidden></ul>
          ${err('foto')}
        </div>
        <div class="field field--full">
          <label for="${id}-aciklama">Eklemek İstedikleriniz</label>
          <textarea id="${id}-aciklama" name="aciklama" rows="3" maxlength="1000" placeholder="Örneğin sorunun ne zaman başladığı"></textarea>
        </div>
      </div>
    </details>
    </div>
    <div class="sadim" data-sadim>
    <p class="sadim__bas" tabindex="-1">Kontrol edip gönderin</p>
    <ul class="sozet sozet--tam" aria-label="Talebinizin özeti" hidden data-sozet="tam"></ul>
    <div class="field sform__onay">
      <label class="check">
        <input id="${id}-kvkk" name="kvkk" type="checkbox" required aria-describedby="${id}-kvkk-err">
        <span>Servis talebimin WhatsApp üzerinden Kombi 7/24 Ankara’ya iletilmesine açık rıza veriyorum.${zorunlu}</span>
      </label>
      ${err('kvkk')}
      <p class="check__not">Kişisel verileriniz <a href="/kvkk-aydinlatma-metni/" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a> kapsamında, yalnızca bu servis talebi için işlenir. WhatsApp kullanmak istemezseniz bizi arayabilir ya da Keçiören’deki adresimize uğrayabilirsiniz.</p>
    </div>
    <div class="sform__actions">
      ${gonderKart({ loc: 'servis-formu', sinif: 'sform__submit' })}
      <details class="sform__onizleme"><summary>WhatsApp mesajını önizle</summary><pre data-wa-onizleme></pre></details>
      <p class="sform__note">${icon('lock', 'ico ico--sm')}<span>Talebiniz, WhatsApp’ta mesajı gönderdiğinizde bize ulaşır. Bilgileriniz sitemizde saklanmaz.</span></p>
      <p class="sform__note">${icon('shield', 'ico ico--sm')}<span>Servis ücreti, adrese geliş ve arıza tespiti için alınan ziyaret ücretidir. Kesin ücret arıza tespitinden sonra, işlemden önce bildirilir.</span></p>
    </div>
    </div>
    </div>
    <div class="hp" aria-hidden="true">
      <label for="${id}-web">Bu alanı boş bırakın</label>
      <input id="${id}-web" name="web" type="text" tabindex="-1" autocomplete="off">
    </div>
    <div class="sform__gecis">
      <button class="btn btn--outline" type="button" hidden data-sadim-geri>${icon('chev-r', 'ico ico--sm')}<span>Geri</span></button>
      <button class="btn btn--ember" type="button" data-sadim-ileri><span>Devam</span>${icon('chev-r', 'ico ico--sm')}</button>
    </div>
    <div class="sform__done" tabindex="-1" hidden data-done>
      <p class="sform__done-title">${icon('check')}WhatsApp mesajınız hazırlandı</p>
      <p>Açılan WhatsApp penceresinde <strong>gönder</strong> düğmesine dokunmayı unutmayın. WhatsApp açılmadıysa <a href="#" data-wa-again target="_blank" rel="noopener">buraya dokunun</a> ya da <strong>${site.phone.display}</strong> numarasını arayın.</p>
      <div class="sform__photos" data-photo-help hidden>
        <p><strong>Fotoğraflarınızı ekleyin:</strong> WhatsApp sohbetinde ataç (📎) veya kamera simgesine dokunarak seçtiğiniz fotoğrafları gönderin.</p>
        <button class="btn btn--wa-outline" type="button" data-photo-share hidden>${icon('camera')}<span>Fotoğrafları WhatsApp’ta paylaş</span></button>
      </div>
    </div>
  </form>
</div>`;
};

// ---------------------------------------------------------------------------
// Footer
// Sosyal medya hesapları (config: site.social). Liste boşsa hiçbir şey basılmaz.
export const socialLinks = ({ cls = 'social', loc = '', withHandle = false } = {}) =>
  site.social.length
    ? html`<ul class="social ${cls}" aria-label="Sosyal medya hesaplarımız">${site.social.map(
        (s) => html`<li><a class="social__link" href="${s.url}" target="_blank" rel="noopener me" data-track="social_click" data-loc="${loc}" data-net="${s.name.toLowerCase()}">${icon(s.icon)}<span>${s.name}${withHandle && s.handle ? html`<small>${s.handle}</small>` : ''}</span></a></li>`
      )}</ul>`
    : '';

export const footer = () => {
  const y = new Date().getFullYear();
  // Telefonda sütunlar açılır-kapanır başlık olur (site.js kapatır); JS yoksa ve geniş ekranda hepsi açık kalır
  const col = (title, items, label = title) => html`<nav class="footer__col" aria-label="${label}">
      <details class="footer__acc" open>
        <summary class="footer__title">${title}${icon('chev-d', 'ico ico--sm footer__chev')}</summary>
        <ul>${items.map(([href, text]) => html`<li><a href="${href}">${text}</a></li>`)}</ul>
      </details>
    </nav>`;
  return html`<footer class="site-footer">
  <div class="wrap footer__ust">
    <div class="footer__marka">
      ${brandLink({ light: true })}
      <p>Ankara’da kombi bakımı, tamiri, revizyonu, anakart tamiri ve petek temizliği yapan bağımsız teknik servis. Keçiören merkezli, 9 ilçede hizmet.</p>
    </div>
    <div class="footer__hat">
      <p class="footer__hat-alt">Servis hattı, ${site.hours.label}</p>
      <a class="footer__tel" href="${telHref}" data-track="phone_click" data-loc="footer" aria-label="Telefonla arayın: ${site.phone.display}">${site.phone.display}</a>
      <ul class="footer__yol">
        <li><a href="${waHref()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="footer">${icon('whatsapp')}WhatsApp’tan yazın</a></li>
        <li><a href="/servis-kaydi/" data-track="form_cta_click" data-loc="footer">${icon('form')}Servis kaydı oluşturun</a></li>
      </ul>
    </div>
    <address class="footer__adres">
      <a href="${site.mapsUrl}" target="_blank" rel="noopener">${icon('pin')}<span>${site.address.street}<br>${site.address.district}, ${site.address.city}</span></a>
      ${site.email ? html`<a href="mailto:${site.email}">${icon('mail')}<span>${site.email}</span></a>` : ''}
      ${socialLinks({ cls: 'footer__social', loc: 'footer' })}
    </address>
  </div>
  <div class="wrap footer__grid">
    ${col('Hizmetler', [...byGroup('ana').map((s) => [`/hizmetler/${s.slug}/`, s.name]), ['/hizmetler/', 'Tüm hizmetler'], ['/fiyat-teklifi/', 'Fiyat teklifi']])}
    ${col('Hizmet bölgeleri', orderedDistricts.map((d) => [`/bolgeler/${d.path}/`, `${d.name} kombi servisi`]))}
    ${col('Teknik bilgi merkezi', KB_MENU.map(([href, text]) => [href, text]))}
    ${col('Blog', [['/blog/', 'Tüm yazılar'], ...blogCategories.map((c) => [`/blog/kategori/${c.slug}/`, c.name])], 'Blog kategorileri')}
    ${col('Kurumsal', [['/hakkimizda/', 'Hakkımızda'], ['/sahadan-kareler/', 'Sahadan kareler'], ['/iletisim/', 'İletişim'], ['/sss/', 'Sıkça sorulan sorular'], ['/kombiler/', 'Kombi modelleri'], ['/gorsel-kaynaklari/', 'Görsel kaynakları']])}
  </div>
  <nav class="wrap footer__brands" aria-label="Hizmet verdiğimiz kombi markaları">
    <p class="footer__brands-title">Hizmet verdiğimiz markalar</p>
    <ul>${BRANDS.map((b) => html`<li><a href="${brandPath(b.slug)}">${b.name}</a></li>`)}<li><a class="footer__brands-all" href="/markalar/">Tüm markalar</a></li></ul>
  </nav>
  <div class="wrap footer__legal">
    <p class="footer__note">${site.independentNotice}</p>
    <ul class="footer__legal-links">
      <li><a href="/kvkk-aydinlatma-metni/">KVKK Aydınlatma Metni</a></li>
      <li><a href="/gizlilik-politikasi/">Gizlilik Politikası</a></li>
      <li><a href="/cerez-politikasi/">Çerez Politikası</a></li>
      <li><a href="/kullanim-sartlari/">Kullanım Şartları</a></li>
      <li><a href="/yasal-bilgiler/">Künye, telif ve marka bildirimi</a></li>
    </ul>
    <p>© ${y} Kombi 7/24 Ankara. Sitedeki metin, fotoğraf ve tasarımlar 5846 sayılı Fikir ve Sanat Eserleri Kanunu kapsamında korunur; izinsiz kopyalanamaz. Kombi marka adları ve logoları sahiplerine aittir.</p>
  </div>
</footer>`;
};

// ---------------------------------------------------------------------------
// Mobilde sabit iletişim çubuğu (Ara, WhatsApp) + masaüstünde WhatsApp düğmesi
export const actionBar = (waMsg) => html`<nav class="action-bar" aria-label="Hızlı iletişim">
  <a class="action-bar__btn action-bar__btn--ara" href="${telHref}" data-track="phone_click" data-loc="sabit-cubuk">${icon('phone')}<span class="action-bar__iki"><small>Hemen arayın</small><strong>${site.phone.display}</strong></span></a>
  <a class="action-bar__btn action-bar__btn--wa" href="${waHref(waMsg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="sabit-cubuk">${icon('whatsapp')}<span>WhatsApp</span></a>
</nav>
<a class="wa-float" href="${waHref(waMsg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="yuzen-buton" aria-label="WhatsApp’tan yazın">${icon('whatsapp')}</a>`;

export const consentBanner = () => html`<div class="consent-bar" role="region" aria-label="Çerez tercihi" hidden data-consent>
  <p>Sitenin nasıl kullanıldığını anlamak için analitik çerezleri kullanmak istiyoruz. Form içeriğiniz analitik araçlarına gönderilmez. <a href="/cerez-politikasi/">Çerez Politikası</a></p>
  <div class="consent-bar__actions"><button class="btn btn--outline btn--sm" type="button" data-consent-no>Reddet</button><button class="btn btn--ink btn--sm" type="button" data-consent-yes>Kabul et</button></div>
</div>`;

export { orderedDistricts, byGroup };

// Konum haritası: Google Haritalar yalnızca ziyaretçi düğmeye bastığında yüklenir (izinsiz üçüncü taraf çerezi açılmaz). Altında OpenStreetMap'ten üretilmiş statik harita
// bulunur; Google haritası yüklenene kadar (veya engellenirse) konum yine görünür.
export const mapEmbed = ({ large = false } = {}) => html`<figure class="mapbox${large ? ' mapbox--large' : ''}">
  <div class="mapbox__map">
    <img class="mapbox__img" src="/images/harita/konum-haritasi.webp" srcset="/images/harita/konum-haritasi-800.webp 800w, /images/harita/konum-haritasi.webp 1200w" sizes="(min-width: 1200px) 1140px, 100vw" width="1200" height="600" loading="lazy" decoding="async" alt="Kombi 7/24 Ankara’nın Keçiören Osmangazi Mahallesi Aşıkpaşa Caddesi’ndeki konumunu gösteren harita">
    <span class="mapbox__marker" aria-hidden="true"><span class="mapbox__pulse"></span>${img('uc-igne', '', { sizes: '72px' })}<b>KOMBİ 7/24 ANKARA</b></span>
    <div class="mapbox__izin" data-harita="${site.mapsCidUrl}&amp;output=embed&amp;hl=tr"><button class="btn btn--ink btn--sm" type="button" data-harita-ac>${icon('pin', 'ico ico--sm')}<span>Google Haritalar’ı yükle</span></button><small>Yüklediğinizde Google çerez kullanabilir. <a href="/cerez-politikasi/#ucuncu-taraf">Ayrıntılar</a></small></div>
  </div>
  <figcaption class="mapbox__cap">${icon('pin', 'ico ico--sm')}<span>${site.address.street}, ${site.address.postalCode} ${site.address.district} / ${site.address.city}</span><small>Harita verisi © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıda bulunanlar · Google Haritalar</small></figcaption>
</figure>`;

// Hizmet bölgesi haritası (OpenStreetMap, scripts/bolge-haritasi.py). Pin konumları CSP gereği satır içi stil yerine
// derlemede stil dosyasına eklenen sınıf kurallarıyla verilir (areaMapCss).
const mercY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const areaPos = ([lat, lng]) => ({
  x: (((lng - areaMeta.west) / (areaMeta.east - areaMeta.west)) * 100).toFixed(2),
  y: (((mercY(areaMeta.north) - mercY(lat)) / (mercY(areaMeta.north) - mercY(areaMeta.south))) * 100).toFixed(2),
});
const SHOP = 'merkez';
// Geniş haritada eşit genişlikte ilçe adı etiketleri (her biri kendi ilçesinin sınırı içinde); dar haritada
// (telefon, ilçe sayfası) ilçenin içine sığan numaralı işaretler ve haritanın altında eşit kutulu ilçe listesi.
// Yerler ve genişlik scripts/bolge-haritasi.py tarafından hesaplanır.
const ETIKET_G = areaMeta.etiketGenislik;
export const areaMapCss = () => {
  const m = areaPos([site.geo.lat, site.geo.lng]);
  if (Math.abs(m.x - areaMeta.merkez.x) > 0.3 || Math.abs(m.y - areaMeta.merkez.y) > 0.3)
    throw new Error('Harita merkezi config.mjs site.geo ile uyuşmuyor: scripts/bolge-haritasi.py içindeki MERKEZ değerini güncelleyin.');
  const pos = (k, p) => `.areamap__pin--${k}{left:${p.x}%;top:${p.y}%}`;
  return `.areamap__pin{width:${ETIKET_G}%}.areamap__pin a{font-size:calc(${ETIKET_G}cqw / 10.5)}`
    + orderedDistricts.map((d) => pos(d.slug, areaMeta.etiketler[d.slug])).join('') + pos(SHOP, areaMeta.merkez)
    + `@container areamap (max-width: 880px){${orderedDistricts.map((d) => pos(d.slug, areaMeta.noktalar[d.slug])).join('')}}`;
};
const GENEL_SINIR = kisaYol(areaMeta.genelSinir);
const ILCE_YOL = Object.fromEntries(Object.entries(areaMeta.ilceYollari).map(([k, d]) => [k, kisaYol(d)]));
const ilceSvg = (active) => html`<svg class="areamap__svg" viewBox="0 0 ${areaMeta.width} ${areaMeta.height}" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path class="areamap__dis" fill-rule="evenodd" d="M0 0H${areaMeta.width}V${areaMeta.height}H0Z${GENEL_SINIR}"/>
      ${orderedDistricts.map((d) => html`<path class="areamap__ilce${d.slug === active ? ' areamap__ilce--aktif' : ''}" data-ilce="${d.slug}" d="${ILCE_YOL[d.slug]}"/>`)}
      <path class="areamap__sinir" d="${GENEL_SINIR}"/>
    </svg>`;

// eager: harita ilk ekrandaysa (ilçe sayfası kapağı) yüksek öncelikle yüklenir; diğer yerlerde tembel yüklenir.
export const serviceAreaMap = ({ active, compact = false, eager = false } = {}) => {
  const act = orderedDistricts.find((d) => d.slug === active);
  const alt = act
    ? `${act.name} ilçesinin sınırlarını, Kombi 7/24 Ankara’nın hizmet verdiği 9 ilçeyi ve Keçiören Osmangazi’deki merkezini gösteren Ankara haritası`
    : 'Kombi 7/24 Ankara’nın hizmet verdiği 9 ilçenin sınırlarını, hizmet alanının dış sınırını ve Keçiören Osmangazi’deki merkezini gösteren Ankara haritası';
  return html`<figure class="areamap${act ? ' areamap--focus' : ''}${compact ? ' areamap--compact' : ''}">
  <div class="areamap__map">
    <img class="areamap__img" src="/images/harita/bolge-haritasi.webp" srcset="/images/harita/bolge-haritasi-600.webp 600w, /images/harita/bolge-haritasi-900.webp 900w, /images/harita/bolge-haritasi.webp 1200w" sizes="${compact ? '(min-width: 900px) 520px, 92vw' : '(min-width: 1200px) 1140px, 94vw'}" width="${areaMeta.width}" height="${areaMeta.height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="${alt}">
    ${ilceSvg(active)}
    <ul class="areamap__pins">
      ${orderedDistricts.map((d, i) => html`<li class="areamap__pin areamap__pin--${d.slug}${d.slug === active ? ' areamap__pin--active' : ''}" data-ilce="${d.slug}"><a href="/bolgeler/${d.path}/"${d.slug === active ? ' aria-current="page"' : ''}><span class="areamap__dot" aria-hidden="true">${i + 1}</span><span class="areamap__label">${d.name}<span class="sr-only"> kombi servisi</span></span></a></li>`)}
      <li class="areamap__pin areamap__pin--${SHOP} areamap__pin--home areamap__pin--${areaMeta.merkezYon}"><a href="/iletisim/"><span class="areamap__dot" aria-hidden="true"></span><span class="areamap__label">Merkezimiz</span></a></li>
    </ul>
  </div>
  <ol class="areamap__lejant" aria-label="Hizmet verdiğimiz ilçeler">
    ${orderedDistricts.map((d, i) => html`<li${d.slug === active ? ' class="areamap__lejant--aktif"' : ''} data-ilce="${d.slug}"><a href="/bolgeler/${d.path}/"><span class="areamap__no" aria-hidden="true">${i + 1}</span>${d.name}</a></li>`)}
    <li class="areamap__lejant--merkez"><a href="/iletisim/"><span class="areamap__no" aria-hidden="true"></span>Merkezimiz</a></li>
  </ol>
  <figcaption class="areamap__cap">${icon('pin', 'ico ico--sm')}<span>${compact ? '' : 'İnce çizgiler ilçe sınırlarını, turuncu çizgi hizmet verdiğimiz alanın tamamını gösterir; 9 ilçenin tüm mahallelerine geliyoruz. '}Harita ve sınır verisi © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıda bulunanlar; sınırlar resmî değildir.</span></figcaption>
</figure>`;
};

// Paylaşım görseli: sayfanın kendi fotoğrafının JPG sürümü varsa ve stok (CC) değilse onu kullan
const IMG_DIR = new URL('../assets/img/', import.meta.url);
export const ogFor = (name) => (name && !isCC(name) && existsSync(new URL(`${name}.jpg`, IMG_DIR)) ? `/images/${name}.jpg` : undefined);

// Google Haritalar bölümü: işletmenin Google kaydı (puan ve yorum bağlantısı Google kartında canlı görünür) + büyük konum haritası
export const googleMapsSection = ({ cls = '', id = 'google-haritalar' } = {}) => html`<section class="section gmaps ${cls}" id="${id}" aria-labelledby="${id}-baslik">
  <div class="wrap">
    <div class="section__head gmaps__head">
      <div>
        <h2 id="${id}-baslik">Google Haritalar’da Kombi 7/24 Ankara</h2>
        <p class="section__intro">Konumumuzu, Google puanımızı ve müşteri yorumlarını haritadaki işletme kartından görebilirsiniz. Servis aldıysanız yorumunuzu Google’da paylaşabilirsiniz.</p>
      </div>
      <div class="gmaps__actions">
        <a class="btn btn--ember" href="${site.mapsCidUrl}" target="_blank" rel="noopener" data-track="reviews_click" data-loc="${id}">${icon('star')}<span>Google yorumlarını oku</span></a>
        <a class="btn btn--outline" href="${site.mapsCidUrl}" target="_blank" rel="noopener" data-track="review_write_click" data-loc="${id}">${icon('form')}<span>Yorum yazın</span></a>
        <a class="btn btn--outline" href="https://www.google.com/maps/dir/?api=1&amp;destination=${site.geo.lat},${site.geo.lng}" target="_blank" rel="noopener" data-track="directions_click" data-loc="${id}">${icon('route')}<span>Yol tarifi al</span></a>
      </div>
    </div>
    ${mapEmbed({ large: true })}
    <p class="gmaps__note">${icon('info', 'ico ico--sm')}Puan ve yorumlar, haritayı yüklediğinizde Google Haritalar’dan canlı gösterilir; sitede yorum metni kopyalanmaz.</p>
  </div>
</section>`;
