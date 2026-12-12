// Ortak bileşenler: üst bilgi, menü, CTA alanları, kartlar, form, SSS, footer.
import { existsSync } from 'node:fs';
import { isCC } from '../content/gorsel-politika.mjs';
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { mahalleler, mahalleSayisi } from '../content/mahalleler.mjs';
import areaMeta from '../assets/harita/bolge-haritasi.json' with { type: 'json' };
import { site, brands, districtOrder } from '../config.mjs';
import { services, formServiceOptions, formDistricts, formBrands } from '../content/services.mjs';
import { districts, districtBySlug } from '../content/districts.mjs';
import { blogCategories } from '../../content/blog-kategorileri.mjs';
import { esc, html, attrs } from '../lib/html.mjs';
import { icon, logoMark, gaugeSvg, illustrations } from './icons.mjs';
import { sahneByKey } from '../../content/sahneler.mjs';

// İletişim tamamen WhatsApp üzerinden: "ara" sohbeti boş açar (sesli arama sohbetteki telefon simgesinden başlar),
// "yaz" hazır mesajla açar. Web bağlantısı doğrudan sesli arama başlatamaz; bu yüzden düğme metinleri bunu söyler.
export const waAraHref = `https://wa.me/${site.whatsapp.number}`;
export const waAraIpucu = 'WhatsApp’ta sohbet açılır; sesli arama için sohbetteki telefon simgesine dokunun.';
export const waHref = (msg = site.whatsapp.defaultMessage) => `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(msg)}`;
// WhatsApp logosu + küçük rozet: ahize (ara) veya mesaj balonu (yaz).
export const waIkon = (tur = 'ara', cls = '') =>
  html`<span class="wa-ikon${cls ? ' ' + cls : ''}" aria-hidden="true">${icon('whatsapp')}<span class="wa-ikon__rozet">${icon(tur === 'yaz' ? 'mesaj' : 'phone')}</span></span>`;
export const waServiceMsg = (name) =>
  `Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. ${name} için teknik servis desteği almak istiyorum.`;

const orderedDistricts = districtOrder.map((s) => districtBySlug[s]);
const byGroup = (g) => services.filter((s) => s.group === g);

// ---------------------------------------------------------------------------
// İletişim düğmeleri
// Eylem kartları: büyük, ne olacağını söyleyen dokunma alanları.
// WhatsApp'tan Ara + WhatsApp'tan Yaz tek düğmede; altında Servis Kaydı Aç; formda WhatsApp ile Gönder.
const eylemIc = (ikon, baslik, alt, rozet = '') =>
  html`<span class="eylem__ikon">${icon(ikon)}${rozet ? html`<span class="eylem__rozet">${icon(rozet)}</span>` : ''}</span><span class="eylem__metin"><strong>${baslik}</strong><small>${alt}</small></span>${icon('chev-r', 'ico eylem__ok')}`;

// WhatsApp'tan sesli arama kartı (koyu yeşil): sohbeti açar, arama sohbetteki telefon simgesiyle başlar.
export const araKart = ({ loc = 'genel' } = {}) =>
  html`<a class="eylem eylem--ara" href="${waAraHref}" target="_blank" rel="noopener" data-track="whatsapp_call_click" data-loc="${loc}" title="${waAraIpucu}" aria-label="WhatsApp’tan sesli arayın: ${site.phone.display}">${eylemIc('whatsapp', 'WhatsApp’tan Ara', site.phone.display, 'phone')}</a>`;
export const telKart = araKart;

// WhatsApp düğmesi: tek renk (yeşil), tek dokunuş; büyük numara, altında "WhatsApp'tan arayın veya yazın".
// WhatsApp logosu + ara (ahize) ve yaz (mesaj) rozetleri yan yana.
export const yazKart = ({ msg, loc = 'genel' } = {}) =>
  html`<a class="eylem eylem--yaz" href="${waHref(msg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="${loc}" aria-label="WhatsApp’tan arayın veya yazın: ${site.phone.display}"><span class="eylem__uclu" aria-hidden="true">${icon('whatsapp')}<span class="eylem__mini">${icon('phone')}</span><span class="eylem__mini">${icon('mesaj')}</span></span><span class="eylem__metin"><strong class="eylem__numara">${site.phone.display}</strong><small>WhatsApp’tan arayın veya yazın</small></span>${icon('chev-r', 'ico eylem__ok')}</a>`;

// Ana ekran için kısa "WhatsApp'tan Yaz" kartı (ara kartının yanında): hazır mesajla sohbet açılır.
export const yazKartKisa = ({ msg, loc = 'genel' } = {}) =>
  html`<a class="eylem eylem--yaz" href="${waHref(msg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="${loc}" aria-label="WhatsApp’tan yazın: ${site.phone.display}">${eylemIc('whatsapp', 'WhatsApp’tan Yaz', 'Hazır mesajla hemen yazın', 'mesaj')}</a>`;

// Eski adla çağrılan yerler için: artık tek yeşil WhatsApp düğmesi.
export const ikili = ({ msg, loc = 'genel' } = {}) => yazKart({ msg, loc });

export const formKart = ({ href = '/servis-kaydi/', loc = 'genel' } = {}) =>
  html`<a class="eylem eylem--form" href="${href}" data-track="form_cta_click" data-loc="${loc}">${eylemIc('form', 'Servis Kaydı Aç', 'Formu doldurun, WhatsApp ile gönderin')}</a>`;

export const gonderKart = ({ loc = 'genel', sinif = '' } = {}) =>
  html`<button class="eylem eylem--gonder ${sinif}" type="submit" data-track="whatsapp_click" data-loc="${loc}">${eylemIc('whatsapp', 'WhatsApp ile Gönder', 'Talebiniz hazır mesaj olarak WhatsApp’ta açılır', 'mesaj')}</button>`;

// WhatsApp ara/yaz tek düğme, altında servis kaydı.
export const eylemSeti = ({ loc, waMsg, formHref, theme = 'light' } = {}) =>
  html`<div class="eylemler eylemler--dikey eylemler--${theme}">${ikili({ msg: waMsg, loc })}${formKart({ href: formHref, loc })}</div>`;

// Alt alta dizilen (btn--block) düğmeler kendiliğinden eylem kartı olur; kart:true/false ile zorlanabilir.
const kartMi = (cls, kart) => (kart === undefined ? /btn--block/.test(cls) : kart);

// Eski adı callBtn: artık WhatsApp'tan sesli arama düğmesi.
export const callBtn = ({ cls = 'btn btn--navy', label = 'WhatsApp’tan Ara', showNumber = true, loc = 'genel', kart } = {}) =>
  kartMi(cls, kart)
    ? araKart({ loc })
    : html`<a class="${cls} btn--ara" href="${waAraHref}" target="_blank" rel="noopener" data-track="whatsapp_call_click" data-loc="${loc}" title="${waAraIpucu}">${waIkon('ara')}<span>${label}${
        showNumber ? html`<span class="btn__num">${site.phone.display}</span>` : ''
      }</span></a>`;

export const waBtn = ({ cls = 'btn btn--wa', label = 'WhatsApp’tan Yazın', msg, loc = 'genel', kart } = {}) =>
  kartMi(cls, kart)
    ? yazKart({ msg, loc })
    : html`<a class="${cls}" href="${waHref(msg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="${loc}">${waIkon('yaz')}<span>${label}</span></a>`;

export const formBtn = ({ cls = 'btn btn--ember', label = 'Servis Kaydı Oluştur', href = '/servis-kaydi/', loc = 'genel', kart } = {}) =>
  kartMi(cls, kart)
    ? formKart({ href, loc })
    : html`<a class="${cls}" href="${href}" data-track="form_cta_click" data-loc="${loc}">${icon('form')}<span>${label}</span></a>`;

export const ctaTrio = (o = {}) => eylemSeti(o);

// ---------------------------------------------------------------------------
// Üst şerit ve header
export const topbar = () => html`<div class="topbar">
  <div class="wrap topbar__inner">
    <a class="topbar__status" href="/servis-kaydi/" data-track="form_click" data-loc="topbar"><span class="live-dot" aria-hidden="true"></span>7/24 SERVİS TALEBİ</a>
    <p class="topbar__meta">${icon('pin')}Keçiören merkezli, Ankara’nın 9 ilçesinde profesyonel kombi servisi</p>
    <p class="topbar__links">
      <a href="/fiyat-teklifi/">${icon('tag')}Fiyat teklifi</a>
      <a href="/markalar/">${icon('tag')}Markalar</a>
      <a href="/bolgeler/">${icon('map')}Hizmet bölgeleri</a>
      <a href="/sss/">${icon('info')}SSS</a>
    </p>
  </div>
</div>`;

export const brandLink = ({ light = false, size = 46, tag = true } = {}) => html`<a class="brand${light ? ' brand--light' : ''}" href="/" aria-label="Kombi 7/24 Ankara — ana sayfa">
  ${logoMark(size)}
  <span class="brand__text" aria-hidden="true">
    <span class="brand__name">KOMBİ 7/24</span>
    <span class="brand__sub"><span class="brand__city">ANKARA</span>${tag ? html`<span class="brand__tag">Profesyonel Teknik Servis</span>` : ''}</span>
  </span>
</a>`;

const megaCol = (title, items) => html`<div class="mega__col">
  <p class="mega__title">${title}</p>
  <ul>${items.map((i) => html`<li><a href="${i.href}">${i.icon ? icon(i.icon) : ''}<span>${i.text}</span></a></li>`)}</ul>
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
        <p class="mega__title">İlçenizi açın, mahallenize dokunun</p>
        <div class="mbolge__list">
          ${list.map((d) => html`<details class="mbolge__ilce" data-mbolge-ilce="${d.slug}" data-ad="${d.name}">
            <summary>${icon('pin')}<span class="mbolge__ad">${d.name}</span><span class="mbolge__sayi">${mahalleSayisi(d.slug)}</span>${icon('chev-d', 'ico ico--sm mbolge__chev')}</summary>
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
        <p class="mega__title">Servis kaydı</p>
        <p>Mahallenize dokunduğunuzda servis kaydı formu ilçe ve mahalle bilgisi dolu olarak açılır.</p>
        <a class="btn btn--navy btn--sm" href="/bolgeler/">Tüm hizmet bölgeleri${icon('chev-r', 'ico ico--sm')}</a>
      </div>
    </div>
  </div>`;
};

export const header = (current = '') => {
  const isCur = (p) => (current === p || (p !== '/' && current.startsWith(p)) ? ' aria-current="page"' : '');
  const svcCur = current.startsWith('/hizmetler/') && !['kombi-bakimi', 'kombi-tamirati', 'petek-temizligi'].some((s) => current === `/hizmetler/${s}/`);
  const kbCur = current.startsWith('/kombi-teknik-bilgi-merkezi/');
  const direct = [
    ['/hizmetler/kombi-bakimi/', 'Kombi Bakımı'],
    ['/hizmetler/kombi-tamirati/', 'Kombi Tamiri'],
    ['/hizmetler/kombi-revizyonu/', 'Kombi Revizyonu'],
    ['/hizmetler/kombi-anakart-tamiri/', 'Anakart Tamiri'],
    ['/hizmetler/petek-temizligi/', 'Petek Temizliği'],
  ];
  return html`<header class="site-header" data-header>
  <div class="wrap header__top">
    ${brandLink()}
    <div class="header__contact">
      <a class="hline" href="${waAraHref}" target="_blank" rel="noopener" data-track="whatsapp_call_click" data-loc="header" title="${waAraIpucu}" aria-label="WhatsApp servis hattı, sesli arama: ${site.phone.display}"><span class="hline__ico">${waIkon('ara')}</span><span class="hline__text"><small>WhatsApp servis hattı</small><strong>${site.phone.display}</strong></span></a>
      ${waBtn({ cls: 'btn btn--wa-outline header__wa', label: 'WhatsApp’tan Yaz', loc: 'header' })}
      ${formBtn({ cls: 'btn btn--ember header__cta', loc: 'header' })}
    </div>
    <div class="header__mobile">
      <a class="icon-btn icon-btn--wa" href="${waHref()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="header-mobil" aria-label="WhatsApp’tan arayın veya yazın: ${site.phone.display}">${icon('whatsapp')}</a>
      <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" data-menu-btn>
        <span class="menu-btn__open">${icon('menu')}<span class="sr-only">Menüyü aç</span></span>
        <span class="menu-btn__close">${icon('close')}<span class="sr-only">Menüyü kapat</span></span>
      </button>
    </div>
  </div>
  <nav class="nav" id="site-nav" aria-label="Ana menü" data-nav>
    <div class="wrap nav__inner">
      <ul class="nav__list">
        <li class="nav__item nav__item--home"><a href="/"${current === '/' ? ' aria-current="page"' : ''}>Ana Sayfa</a></li>
        <li class="nav__item nav__item--sub">
          <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mega-hizmet" data-sub-toggle${svcCur ? ' data-current' : ''}>Kombi Servisi${icon('chev-d', 'ico ico--sm')}</button>
          <div class="mega" id="mega-hizmet" data-sub>
            <div class="mega__inner">
              ${megaCol('Ana hizmetler', [
                ...byGroup('ana').map((s) => ({ href: `/hizmetler/${s.slug}/`, text: s.menuName, icon: s.icon })),
                { href: '/hizmetler/', text: 'Tüm kombi servis hizmetleri', icon: 'chev-r' },
              ])}
              ${megaCol('Sorununuza göre', [
  { href: '/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-sicak-su-vermiyor/', text: 'Kombi sıcak su vermiyor', icon: 'book' },
  { href: '/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-petekleri-isitmiyor/', text: 'Kombi petekleri ısıtmıyor', icon: 'book' },
  { href: '/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-basinc-dusuruyor/', text: 'Kombi basınç düşürüyor', icon: 'book' },
  { href: '/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-su-akitiyor/', text: 'Kombi su akıtıyor', icon: 'book' },
  { href: '/kombi-teknik-bilgi-merkezi/kombi-arizalari/', text: 'Tüm kombi arızaları', icon: 'chev-r' },
])}
              ${megaCol('Diğer', [
                { href: '/markalar/', text: 'Hizmet verdiğimiz markalar', icon: 'tag' },
                { href: '/bolgeler/', text: 'Hizmet bölgeleri', icon: 'pin' },
                { href: '/hakkimizda/', text: 'Hakkımızda', icon: 'shield' },
                { href: '/sss/', text: 'Sıkça sorulan sorular', icon: 'info' },
              ])}
            </div>
          </div>
        </li>
        <li class="nav__item nav__item--sub nav__item--bolge">
          <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mega-bolge" data-sub-toggle${current.startsWith('/bolgeler/') ? ' data-current' : ''}>Hizmet Bölgeleri${icon('chev-d', 'ico ico--sm')}</button>
          ${menuBolgeler()}
        </li>
        ${direct.map(([href, text]) => html`<li class="nav__item"><a href="${href}"${isCur(href)}>${text}</a></li>`)}
        <li class="nav__item nav__item--kod"><a href="/markalar/"${isCur('/markalar/')} data-track="marka_menu_click" data-loc="menu">${icon('tag', 'ico ico--sm')}Markalar</a></li>
        <li class="nav__item nav__item--ucret"><a href="/fiyat-teklifi/"${isCur('/fiyat-teklifi/')} data-track="ucret_click" data-loc="menu">${icon('tag', 'ico ico--sm')}Fiyat Teklifi</a></li>
        <li class="nav__item nav__item--sub">
          <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mega-bilgi" data-sub-toggle${kbCur ? ' data-current' : ''}>Bilgi Merkezi${icon('chev-d', 'ico ico--sm')}</button>
          <div class="mega mega--kb" id="mega-bilgi" data-sub>
            <div class="mega__inner">
              <div class="mega__col mega__col--wide">
                <p class="mega__title">Kategoriler</p>
                <ul class="mega__grid">${KB_MENU.map(([href, text, ic]) => html`<li><a href="${href}">${icon(ic)}<span>${text}</span></a></li>`)}</ul>
              </div>
              <div class="mega__col mega__feature">
                <p class="mega__title">Bilgi merkezi</p>
                <p>Parçalar, arızalar ve kullanım rehberleri: kaynaklı ve sade Türkçe.</p>
                <a class="btn btn--navy btn--sm" href="/kombi-teknik-bilgi-merkezi/">Bilgi merkezine git${icon('chev-r', 'ico ico--sm')}</a>
              </div>
            </div>
          </div>
        </li>
        <li class="nav__item"><a href="/blog/"${isCur('/blog/')}>Blog</a></li>
        <li class="nav__item"><a href="/iletisim/"${isCur('/iletisim/')}>İletişim</a></li>
      </ul>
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

export const trustStrip = () => {
  const items = [
    ['pin', 'Ankara’nın 9 ilçesi', 'Keçiören merkezli, 500 mahalle'],
    ['clock', '7/24 servis talebi', 'Gece gündüz yazabilirsiniz'],
    ['shield', 'Önce bilgi, sonra işlem', 'Ücret paylaşılır, onayınız alınır'],
    ['gear', 'Tüm marka kombiler', 'Bakım, onarım ve revizyon'],
  ];
  return html`<section class="trust" aria-label="Çalışma ilkelerimiz">
  <div class="wrap"><ul class="trust__list">
    ${items.map(([ic, t, d]) => html`<li class="trust__item">${icon(ic, 'ico ico--lg')}<span><strong>${t}</strong>${d ? html`<span>${d}</span>` : ''}</span></li>`)}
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

export const featureCard = (s, { headingLevel = 3, does } = {}) => html`<article class="feature${does ? ' feature--does' : ''}">
  <a class="feature__media" href="/hizmetler/${s.slug}/" tabindex="-1" aria-hidden="true">${img(s.image, s.imageAlt, {
    sizes: '(min-width: 1100px) 380px, (min-width: 700px) 45vw, 92vw',
  })}${s.image.startsWith('ai-') ? '<span class="post-card__not">Temsilî görsel</span>' : ''}</a>
  <div class="feature__body">
    <h${headingLevel} class="feature__title"><a href="/hizmetler/${s.slug}/">${s.name}</a></h${headingLevel}>
    <p>${s.short}</p>
    ${does ? html`<ul class="feature__does" aria-label="Neler yapılır">${does.map((d) => html`<li>${icon('check', 'ico ico--sm')}<span>${d}</span></li>`)}</ul>` : ''}
    <p class="feature__links">
      <a class="link-strong" href="/hizmetler/${s.slug}/">DETAYLARI İNCELE${icon('chev-r', 'ico ico--sm')}</a>
      <a class="link-quiet" href="/servis-kaydi/?hizmet=${encodeURIComponent(s.formValue)}" data-track="form_cta_click" data-loc="kart-${s.slug}">SERVİS KAYDI OLUŞTUR</a>
      <a class="link-wa" href="${waHref(s.wa)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="kart-${s.slug}" aria-label="${s.name} için WhatsApp’tan yazın">${icon('whatsapp', 'ico ico--sm')}WhatsApp</a>
    </p>
  </div>
</article>`;

const SYMPTOMS = [
  ['kombi-tamirati', 'Kombi yanmıyor veya sönüyor', 'Ateşleme yapmıyor, arızaya geçiyor ya da çalışırken kapanıyor.'],
  ['kombi-tamirati', 'Musluktan sıcak su gelmiyor', 'Su hiç ısınmıyor, ılık kalıyor ya da bir ısınıp bir soğuyor.'],
  ['kombi-tamirati', 'Petekler ısınmıyor', 'Ev ısınmıyor, bazı petekler soğuk ya da geç ısınıyor.'],
  ['kombi-tamirati', 'Basınç düşüyor veya yükseliyor', 'Sık su eklemeniz gerekiyor ya da ibre 3 bara yaklaşıyor.'],
  ['kombi-tamirati', 'Kombi su damlatıyor', 'Kombinin altında su birikiyor ya da ventilden su geliyor.'],
  ['kombi-ariza-tespiti', 'Ekranda hata kodu var', 'Kod reset sonrası tekrar ediyor ya da arada bir çıkıyor.'],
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

const SUREC_SAHNE = ['ana-surec-talep', 'ana-surec-randevu', 'ana-surec-teshis', 'ana-surec-teslim'];
export const processSteps = () => {
  const steps = [
    ['form', 'Talep', 'WhatsApp’tan arayın, yazın ya da online servis kaydı oluşturun. Markayı, belirtiyi ve varsa hata kodunu iletin.'],
    ['mesaj', 'Ön bilgi ve randevu', 'Talebinizi inceleyip size dönüş yaparız; olası nedenleri anlatır, ziyaret zamanını birlikte belirleriz.'],
    ['gauge', 'Yerinde teşhis ve ücret onayı', 'Kombi çalıştırılarak kontrol edilir. Arızanın nedeni, yapılacak işlem ve ücret işlemden önce size bildirilir.'],
    ['check', 'İşlem, test ve teslim', 'Onayınızla işlem yapılır; kombi ısıtma ve sıcak su modlarında test edilerek teslim edilir.'],
  ];
  return html`<div class="process-wrap" data-process><span class="process__line" aria-hidden="true"><span class="process__fill"></span></span><ol class="process">
  ${steps.map(([ic, t, d], i) => html`<li class="process__step"><span class="process__num" aria-hidden="true">${icon(ic, 'ico')}<b>${i + 1}</b></span><h3><span class="sr-only">${i + 1}. adım: </span>${t}</h3><p>${d}</p><span class="process__art" aria-hidden="true">${sahneImg(SUREC_SAHNE[i], { alt: '', cls: 'process__img' })}</span></li>`)}
</ol></div>`;
};

export const districtGrid = ({ headingLevel = 3 } = {}) => html`<ul class="districts">
  ${orderedDistricts.map(
    (d) => html`<li><a class="district district--art" href="/bolgeler/${d.path}/">
      <span class="district__art" aria-hidden="true">${sahneImg(`ilce-${d.slug}`, { alt: '', cls: 'district__img' })}</span>
      <h${headingLevel} class="district__name">${d.name}<span class="sr-only"> kombi servisi</span></h${headingLevel}>
      <span class="district__areas">${d.neighborhoods.slice(0, 4).join(', ')}</span>
      ${mahalleSayisi(d.slug) ? html`<span class="district__count">${mahalleSayisi(d.slug)} mahalle${icon('chev-r', 'ico ico--sm')}</span>` : ''}
      ${d.slug === 'kecioren' ? html`<span class="badge">Merkezimiz</span>` : ''}
    </a></li>`
  )}
</ul>`;

export const faqList = (items, { idPrefix = 'sss', openFirst = true } = {}) => html`<div class="faq">
  ${items.map(
    (f, i) => html`<details class="faq__item"${i === 0 && openFirst ? ' open' : ''}>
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
        <p>${icon('alert')}<span><strong>Gaz kokusu alırsanız</strong> kombiyi çalıştırmayın, elektrik anahtarlarına dokunmayın, gaz vanasını kapatın, ortamı havalandırın ve <strong>187 Doğal Gaz Acil</strong> hattını arayın.</span></p>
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
  <div class="side-card__actions">${eylemSeti({ loc, waMsg, formHref })}</div>
  <p class="side-card__note">${icon('shield', 'ico ico--sm')}Ücret bilgisi işlemden önce paylaşılır; onayınız olmadan parça değiştirilmez.</p>
</aside>`;

export const illusTile = (key) => html`<div class="illus-tile">${illustrations[key]()}</div>`;

// ---------------------------------------------------------------------------
// Servis kayıt formu — orijinal sitedeki formun yapısı (alan adları, sıra, "WhatsApp ile Gönder").
// Veriler siteye kaydedilmez; tarayıcıda doğrulanıp wa.me bağlantısıyla WhatsApp mesajı olarak hazırlanır.
// Eklenen alanlar: mahalle, kombi modeli, tercih edilen tarih/saat, fotoğraf (WhatsApp sohbetine eklenir), KVKK onayı.
export const serviceForm = ({ id = 'servis-formu', presetService = '', headingLevel = 2, title = 'Servis Kaydı Aç' } = {}) => {
  const opt = (v, sel) => html`<option${sel ? ' selected' : ''}>${esc(v)}</option>`;
  const err = (name) => html`<p class="field__err" id="${id}-${name}-err" hidden></p>`;
  return html`<div class="form-card" id="${id}-kart">
  <div class="form-card__head">
    <p class="pill">${icon('form', 'ico ico--sm')}Online servis kayıt formu</p>
    <h${headingLevel} id="${id}-baslik">${title}</h${headingLevel}>
    <p>Formu doldurun, size en kısa sürede dönüş yapalım ve talebinizi alalım. <span class="req-note"><span aria-hidden="true">*</span> işaretli alanlar zorunludur.</span></p>
  </div>
  <form class="sform" id="${id}" action="https://wa.me/${site.whatsapp.number}" method="get" target="_blank" novalidate data-service-form aria-labelledby="${id}-baslik">
    <div class="sform__errors" role="alert" tabindex="-1" hidden data-error-summary></div>
    <div class="sform__grid">
      <div class="field">
        <label for="${id}-ad">Ad Soyad <span class="req" aria-hidden="true">*</span></label>
        <input id="${id}-ad" name="ad" type="text" autocomplete="name" required maxlength="80" placeholder="Adınız Soyadınız" aria-describedby="${id}-ad-err">
        ${err('ad')}
      </div>
      <div class="field">
        <label for="${id}-telefon">Telefon <span class="req" aria-hidden="true">*</span></label>
        <input id="${id}-telefon" name="telefon" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="05XX XXX XX XX" aria-describedby="${id}-telefon-err">
        ${err('telefon')}
      </div>
      <div class="field">
        <label for="${id}-ilce">İlçe <span class="req" aria-hidden="true">*</span></label>
        <select id="${id}-ilce" name="ilce" required aria-describedby="${id}-ilce-err">
          <option value="">Seçiniz</option>
          ${formDistricts.map((d) => opt(d))}
        </select>
        ${err('ilce')}
      </div>
      <div class="field">
        <label for="${id}-mahalle">Mahalle <span class="req" aria-hidden="true">*</span></label>
        <select id="${id}-mahalle" name="mahalle" required aria-describedby="${id}-mahalle-err" data-mahalle-sec>
          <option value="">Önce ilçenizi seçin</option>
        </select>
        <script type="application/json" data-mahalle-veri>${JSON.stringify(Object.fromEntries(districts.filter((d) => mahalleler[d.slug]).map((d) => [d.name, mahalleler[d.slug].gruplar.flatMap((g) => g.liste)]))).replace(/</g, '\\u003c')}</script>
        ${err('mahalle')}
      </div>
      <div class="field" hidden data-mahalle-diger-alan>
        <label for="${id}-mahalle-diger">Mahallenizin adı <span class="req" aria-hidden="true">*</span></label>
        <input id="${id}-mahalle-diger" name="mahalle_diger" type="text" maxlength="80" autocomplete="address-level4" placeholder="Mahallenizi yazın" aria-describedby="${id}-mahalle-err">
      </div>
      <div class="field field--full">
        <label for="${id}-adres">Adres <span class="req" aria-hidden="true">*</span></label>
        <textarea id="${id}-adres" name="adres" rows="2" required maxlength="300" autocomplete="street-address" placeholder="Cadde/sokak, bina ve daire no" aria-describedby="${id}-adres-err"></textarea>
        ${err('adres')}
      </div>
      <div class="field">
        <label for="${id}-marka">Kombi Markası <span class="req" aria-hidden="true">*</span></label>
        <select id="${id}-marka" name="marka" required aria-describedby="${id}-marka-err">
          <option value="">Seçiniz</option>
          ${formBrands.map((b) => opt(b))}
        </select>
        ${err('marka')}
      </div>
      <div class="field">
        <label for="${id}-model">Kombi Modeli <small>(opsiyonel)</small></label>
        <select id="${id}-model" name="model" aria-describedby="${id}-model-hint" data-model-sec disabled>
          <option value="">Önce markanızı seçin</option>
        </select>
        <p class="field__hint" id="${id}-model-hint">Markayı seçince kayıtlı modeller listelenir. Listede yoksa “Modelim listede yok”u seçip yazabilirsiniz.</p>
      </div>
      <div class="field" hidden data-model-diger-alan>
        <label for="${id}-model-diger">Kombi modelinin adı <small>(opsiyonel)</small></label>
        <input id="${id}-model-diger" name="model_diger" type="text" maxlength="80" autocomplete="off" placeholder="Etiketteki model adı">
      </div>
      <div class="field">
        <label for="${id}-kod">Ekrandaki Hata Kodu <small>(opsiyonel)</small></label>
        <input id="${id}-kod" name="kod" type="text" maxlength="12" placeholder="Ör. F.28" autocomplete="off" aria-describedby="${id}-kod-hint">
        <p class="field__hint" id="${id}-kod-hint">Kombinin ekranında bir kod görüyorsanız yazın.</p>
      </div>
      <div class="field field--full">
        <label for="${id}-ariza">Arıza / Talep Türü <span class="req" aria-hidden="true">*</span></label>
        <select id="${id}-ariza" name="ariza" required aria-describedby="${id}-ariza-err">
          <option value="">Seçiniz</option>
          ${formServiceOptions.map((o) => opt(o, o === presetService))}
        </select>
        ${err('ariza')}
      </div>
      <div class="field">
        <label for="${id}-tarih">Tercih Edilen Tarih <small>(opsiyonel)</small></label>
        <input id="${id}-tarih" name="tarih" type="date" data-min-today>
      </div>
      <div class="field">
        <label for="${id}-saat">Saat Aralığı <small>(opsiyonel)</small></label>
        <select id="${id}-saat" name="saat">
          <option value="">Fark etmez</option>
          <option>08:00–12:00</option>
          <option>12:00–16:00</option>
          <option>16:00–20:00</option>
        </select>
      </div>
      <div class="field field--full">
        <label for="${id}-foto">Fotoğraf <small>(opsiyonel)</small></label>
        <div class="upload">
          <input id="${id}-foto" name="foto" type="file" accept="image/*" multiple aria-describedby="${id}-foto-hint ${id}-foto-err" data-photo-input>
          <p class="upload__label">${icon('camera')}<span><strong>Fotoğraf seçin</strong> veya çekin</span></p>
        </div>
        <p class="field__hint" id="${id}-foto-hint">En fazla 3 fotoğraf, her biri en fazla 5 MB. Kombinin ekranı, etiketi veya arızalı bölgenin fotoğrafı yeterlidir. Fotoğraflar WhatsApp sohbetine eklenir.</p>
        <ul class="upload__list" data-photo-list hidden></ul>
        ${err('foto')}
      </div>
      <div class="field field--full">
        <label for="${id}-aciklama">Eklemek İstedikleriniz <small>(opsiyonel)</small></label>
        <textarea id="${id}-aciklama" name="aciklama" rows="3" maxlength="1000" placeholder="Varsa ek detay yazabilirsiniz (ekrandaki hata kodu, ne zaman başladığı vb.)"></textarea>
      </div>
      <fieldset class="field field--full choice">
        <legend>İletişim Tercihi</legend>
        <div class="choice__row">
          <label class="choice__opt"><input type="radio" name="iletisim" value="WhatsApp’tan sesli aranmak istiyorum" checked><span>${waIkon('ara')}WhatsApp’tan arayın</span></label>
          <label class="choice__opt"><input type="radio" name="iletisim" value="WhatsApp’tan yazılmasını istiyorum"><span>${waIkon('yaz')}WhatsApp’tan yazın</span></label>
        </div>
      </fieldset>
      <div class="hp" aria-hidden="true">
        <label for="${id}-web">Bu alanı boş bırakın</label>
        <input id="${id}-web" name="web" type="text" tabindex="-1" autocomplete="off">
      </div>
      <div class="field field--full">
        <label class="check">
          <input id="${id}-kvkk" name="kvkk" type="checkbox" required aria-describedby="${id}-kvkk-err">
          <span>Servis talebimin WhatsApp üzerinden Kombi 7/24 Ankara’ya iletilmesine açık rıza veriyorum. <span class="req" aria-hidden="true">*</span></span>
        </label>
        ${err('kvkk')}
        <p class="check__not">Kişisel verileriniz <a href="/kvkk-aydinlatma-metni/" target="_blank" rel="noopener">KVKK Aydınlatma Metni</a> kapsamında, yalnızca bu servis talebi için işlenir. WhatsApp kullanmak istemezseniz Keçiören’deki adresimize uğrayabilirsiniz.</p>
      </div>
    </div>
    <div class="sform__actions">
      ${gonderKart({ loc: 'servis-formu', sinif: 'sform__submit' })}
      <details class="sform__onizleme"><summary>WhatsApp mesajını önizle</summary><pre data-wa-onizleme></pre></details>
      <p class="sform__note">${icon('lock', 'ico ico--sm')}WhatsApp’a yönlendirileceksiniz. Bilgileriniz sitemizde saklanmaz.</p>
      <p class="sform__note">${icon('shield', 'ico ico--sm')}Servis ücreti, adrese geliş ve arıza tespiti için alınan ziyaret ücretidir. Kesin ücret, arıza tespitinden sonra işlemden önce bildirilir.</p>
    </div>
    <div class="sform__done" tabindex="-1" hidden data-done>
      <p class="sform__done-title">${icon('check')}WhatsApp mesajınız hazırlandı</p>
      <p>Açılan WhatsApp penceresinde <strong>gönder</strong> düğmesine dokunmayı unutmayın. WhatsApp açılmadıysa <a href="#" data-wa-again target="_blank" rel="noopener">buraya dokunun</a> veya WhatsApp’ta <strong>${site.phone.display}</strong> numarasına yazın.</p>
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
  <div class="wrap footer__cta">
    <div>
      <p class="footer__cta-title">Kombiniz için servis talebi oluşturun</p>
      <p class="footer__cta-text">Talepler ${site.hours.label} alınır. Ücret bilgisi işlemden önce paylaşılır.</p>
    </div>
    <div class="footer__cta-actions">
      ${formBtn({ cls: 'btn btn--ember', loc: 'footer' })}
      ${callBtn({ cls: 'btn btn--light', loc: 'footer', showNumber: false })}
      ${waBtn({ cls: 'btn btn--wa', loc: 'footer', label: 'WhatsApp’tan Yaz' })}
    </div>
  </div>
  <div class="wrap footer__grid">
    <div class="footer__brand">
      ${brandLink({ light: true })}
      <p>Ankara’da kombi bakım, onarım, revizyon, anakart tamiri ve petek temizliği hizmetleri veren profesyonel kombi teknik servisi. Keçiören merkezli, Ankara’nın 9 ilçesinde hizmet.</p>
      <ul class="footer__contact">
        <li>${waIkon('ara')}<a href="${waAraHref}" target="_blank" rel="noopener" data-track="whatsapp_call_click" data-loc="footer" title="${waAraIpucu}">${site.phone.display} <small>WhatsApp’tan arayın</small></a></li>
        <li>${waIkon('yaz')}<a href="${waHref()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="footer">WhatsApp’tan yazın</a></li>
        ${site.email ? html`<li>${icon('mail')}<a href="mailto:${site.email}">${site.email}</a></li>` : ''}
        <li>${icon('pin')}<a href="${site.mapsUrl}" target="_blank" rel="noopener">${site.address.street}, ${site.address.district} / ${site.address.city}</a></li>
        <li>${icon('clock')}<span>Servis talepleri: ${site.hours.label}</span></li>
      </ul>
      ${socialLinks({ cls: 'footer__social', loc: 'footer' })}
    </div>
    ${col('Hizmetler', [...byGroup('ana').map((s) => [`/hizmetler/${s.slug}/`, s.name]), ['/hizmetler/', 'Tüm hizmetler'], ['/servis-kaydi/', 'Servis kaydı oluştur']])}
    ${col('Teknik Bilgi Merkezi', KB_MENU.map(([href, text]) => [href, text]))}
    ${col('Blog', [['/blog/', 'Tüm yazılar'], ...blogCategories.map((c) => [`/blog/kategori/${c.slug}/`, c.name])], 'Blog kategorileri')}
    <div class="footer__col">
      ${col('Hizmet bölgeleri', orderedDistricts.map((d) => [`/bolgeler/${d.path}/`, `${d.name} kombi servisi`]))}
      ${col('Kurumsal', [['/hakkimizda/', 'Hakkımızda'], ['/iletisim/', 'İletişim'], ['/sss/', 'Sıkça sorulan sorular'], ['/gorsel-kaynaklari/', 'Görsel kaynakları']])}
    </div>
  </div>
  <nav class="wrap footer__brands" aria-label="Hizmet verdiğimiz kombi markaları">
    <p class="footer__brands-title">Hizmet verdiğimiz markalar</p>
    <ul>${BRANDS.map((b) => html`<li><a href="${brandPath(b.slug)}">${b.name}</a></li>`)}<li><a class="footer__brands-all" href="/markalar/">Tüm markalar</a></li></ul>
  </nav>
  <div class="wrap footer__legal">
    <ul class="footer__legal-links">
      <li><a href="/kvkk-aydinlatma-metni/">KVKK Aydınlatma Metni</a></li>
      <li><a href="/gizlilik-politikasi/">Gizlilik Politikası</a></li>
      <li><a href="/cerez-politikasi/">Çerez Politikası</a></li>
      <li><a href="/kullanim-sartlari/">Kullanım Şartları</a></li>
      <li><a href="/yasal-bilgiler/">Künye, telif ve marka bildirimi</a></li>
    </ul>
    <p>© ${y} Kombi 7/24 Ankara. Sitedeki metin, fotoğraf ve tasarımlar 5846 sayılı Fikir ve Sanat Eserleri Kanunu kapsamında korunur; izinsiz kopyalanamaz. Kombi marka adları ve logoları sahiplerine aittir.</p>
    <p class="footer__note">${site.independentNotice}</p>
  </div>
</footer>`;
};

// ---------------------------------------------------------------------------
// Mobilde sabit iletişim çubuğu + masaüstünde WhatsApp düğmesi
export const actionBar = (waMsg) => html`<nav class="action-bar" aria-label="Hızlı iletişim">
  <a class="action-bar__btn action-bar__btn--wa" href="${waHref(waMsg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="sabit-cubuk" aria-label="WhatsApp’tan arayın veya yazın: ${site.phone.display}">${icon('whatsapp')}<span class="action-bar__iki"><small>WhatsApp ara · yaz</small><strong>${site.phone.display}</strong></span></a>
  <a class="action-bar__btn action-bar__btn--form" href="/servis-kaydi/" data-track="form_cta_click" data-loc="sabit-cubuk">${icon('form')}<span>Servis Kaydı Aç</span></a>
</nav>
<a class="wa-float" href="${waHref(waMsg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="yuzen-buton" aria-label="WhatsApp ile yazın">${icon('whatsapp')}</a>`;

export const consentBanner = () => html`<div class="consent-bar" role="region" aria-label="Çerez tercihi" hidden data-consent>
  <p>Sitenin nasıl kullanıldığını anlamak için analitik çerezleri kullanmak istiyoruz. Form içeriğiniz analitik araçlarına gönderilmez. <a href="/cerez-politikasi/">Çerez Politikası</a></p>
  <div class="consent-bar__actions"><button class="btn btn--outline btn--sm" type="button" data-consent-no>Reddet</button><button class="btn btn--navy btn--sm" type="button" data-consent-yes>Kabul et</button></div>
</div>`;

export { orderedDistricts, byGroup };

// Konum haritası: Google Haritalar yalnızca ziyaretçi düğmeye bastığında yüklenir (izinsiz üçüncü taraf çerezi açılmaz). Altında OpenStreetMap'ten üretilmiş statik harita
// bulunur; Google haritası yüklenene kadar (veya engellenirse) konum yine görünür.
export const mapEmbed = ({ large = false } = {}) => html`<figure class="mapbox${large ? ' mapbox--large' : ''}">
  <div class="mapbox__map">
    <img class="mapbox__img" src="/images/harita/konum-haritasi.webp" srcset="/images/harita/konum-haritasi-800.webp 800w, /images/harita/konum-haritasi.webp 1200w" sizes="(min-width: 1200px) 1140px, 100vw" width="1200" height="600" loading="lazy" decoding="async" alt="Kombi 7/24 Ankara’nın Keçiören Osmangazi Mahallesi Aşıkpaşa Caddesi’ndeki konumunu gösteren harita">
    <span class="mapbox__marker" aria-hidden="true"><span class="mapbox__pulse"></span>${icon('pin', 'ico ico--xl')}<b>KOMBİ 7/24 ANKARA</b></span>
    <div class="mapbox__izin" data-harita="${site.mapsCidUrl}&amp;output=embed&amp;hl=tr"><button class="btn btn--navy btn--sm" type="button" data-harita-ac>${icon('pin', 'ico ico--sm')}<span>Google Haritalar’ı yükle</span></button><small>Yüklediğinizde Google çerez kullanabilir. <a href="/cerez-politikasi/#ucuncu-taraf">Ayrıntılar</a></small></div>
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
const ilceSvg = (active) => html`<svg class="areamap__svg" viewBox="0 0 ${areaMeta.width} ${areaMeta.height}" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path class="areamap__dis" fill-rule="evenodd" d="M0 0H${areaMeta.width}V${areaMeta.height}H0Z${areaMeta.genelSinir}"/>
      ${orderedDistricts.map((d) => html`<path class="areamap__ilce${d.slug === active ? ' areamap__ilce--aktif' : ''}" d="${areaMeta.ilceYollari[d.slug]}"/>`)}
      <path class="areamap__sinir" d="${areaMeta.genelSinir}"/>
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
      ${orderedDistricts.map((d, i) => html`<li class="areamap__pin areamap__pin--${d.slug}${d.slug === active ? ' areamap__pin--active' : ''}"><a href="/bolgeler/${d.path}/"${d.slug === active ? ' aria-current="page"' : ''}><span class="areamap__dot" aria-hidden="true">${i + 1}</span><span class="areamap__label">${d.name}<span class="sr-only"> kombi servisi</span></span></a></li>`)}
      <li class="areamap__pin areamap__pin--${SHOP} areamap__pin--home areamap__pin--${areaMeta.merkezYon}"><a href="/iletisim/"><span class="areamap__dot" aria-hidden="true"></span><span class="areamap__label">Merkezimiz</span></a></li>
    </ul>
  </div>
  <ol class="areamap__lejant" aria-label="Hizmet verdiğimiz ilçeler">
    ${orderedDistricts.map((d, i) => html`<li${d.slug === active ? ' class="areamap__lejant--aktif"' : ''}><a href="/bolgeler/${d.path}/"><span class="areamap__no" aria-hidden="true">${i + 1}</span>${d.name}</a></li>`)}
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
