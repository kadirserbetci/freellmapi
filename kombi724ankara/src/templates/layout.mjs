// Belge iskeleti: <head>, SEO etiketleri, yapılandırılmış veri, sabit bölümler.
import { site, districtOrder } from '../config.mjs';
import { districtBySlug } from '../content/districts.mjs';
import { services } from '../content/services.mjs';
import { esc, html } from '../lib/html.mjs';
import { sprite } from './icons.mjs';
import { topbar, header, footer, actionBar, consentBanner } from './components.mjs';

export const abs = (p) => site.url + p;

export const assets = { css: '/assets/site.css', js: '/assets/site.js', fontlar: [] };
export const setAssets = (a) => Object.assign(assets, a);

export const businessId = `${site.url}/#business`;
export const websiteId = `${site.url}/#website`;

export function businessSchema() {
  const b = {
    '@type': ['HVACBusiness', 'LocalBusiness'],
    '@id': businessId,
    name: site.name,
    description:
      'Ankara’nın 9 ilçesinde kombi arıza tamiri, periyodik bakım, petek temizliği ve kombi teknik servis hizmeti veren profesyonel kombi teknik servisi.',
    url: site.url + '/',
    telephone: site.phone.e164,
    image: [abs('/images/ai-kombi-tamiri.jpg'), abs('/images/ai-ekip-bakim.jpg')],
    logo: abs('/icons/icon-512.png'),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.district,
      addressRegion: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsUrl,
    openingHoursSpecification: site.hours.schema.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    areaServed: districtOrder.map((s) => ({ '@type': 'AdministrativeArea', name: `${districtBySlug[s].name}, Ankara` })),
    // Hizmet kataloğu: fiyat bilgisi verilmez (ücret işlemden önce bildirilir)
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Kombi servis hizmetleri',
      itemListElement: services.filter((s) => s.group === 'ana').map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: abs(`/hizmetler/${s.slug}/`) },
      })),
    },
    paymentAccepted: site.paymentAccepted,
    currenciesAccepted: 'TRY',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.phone.e164,
      contactType: 'customer service',
      areaServed: 'TR',
      availableLanguage: 'Turkish',
      hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: site.hours.schema[0].days, opens: '00:00', closes: '23:59' },
    },
  };
  if (site.email) b.email = site.email;
  if (site.social.length) b.sameAs = site.social.map((s) => s.url);
  return b;
}

const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': websiteId,
  url: site.url + '/',
  name: site.name,
  inLanguage: 'tr-TR',
  publisher: { '@id': businessId },
  // Site içi arama (Kombi Teknik Bilgi Merkezi araması)
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${site.url}/kombi-teknik-bilgi-merkezi/arama/?q={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
});

export const breadcrumbSchema = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
});

export const faqSchema = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

// Arama sonuçlarında kesilmemesi için: başlık 65, açıklama 160 karakteri aşarsa kısaltılır.
// Başlıkta önce marka eki düşer; açıklama cümle sonunda, olmazsa kelime sınırında biter.
const MARKA_EKI = ' | Kombi 7/24 Ankara';
export function seoTitle(t = '') {
  return t.length > 65 && t.endsWith(MARKA_EKI) ? t.slice(0, -MARKA_EKI.length) : t;
}
export function seoDescription(d = '') {
  if (d.length <= 160) return d;
  const bas = d.slice(0, 160);
  const cumle = Math.max(bas.lastIndexOf('. '), bas.lastIndexOf('? '), bas.lastIndexOf('! '));
  if (cumle >= 100) return bas.slice(0, cumle + 1);
  const kelime = d.slice(0, 158).replace(/[\s,;:–-]+\S*$/, '');
  return kelime.replace(/[\s,;:–-]+$/, '') + '…';
}

export function page({
  path,
  title: hamBaslik,
  description: hamAciklama,
  body,
  crumbs,
  schema = [],
  noindex = false,
  ogImage = '/images/og-kapak.jpg',
  ogType = 'website',
  bodyClass = '',
  preload = '',
  waMsg,
  pageType = 'page',
  pageKey = '',
  extraScripts = [],
  extraCss = [],
}) {
  const title = seoTitle(hamBaslik);
  const description = seoDescription(hamAciklama);
  const icerik = String(body);
  const betikler = [...(icerik.includes('data-adimli') ? ['adimlar'] : []), ...extraScripts, ...(icerik.includes(' data-uc="') ? ['sahne3d'] : [])];
  const stiller = [...(path.startsWith('/kombi-teknik-bilgi-merkezi/') ? ['kb'] : []), ...extraCss];
  const canonical = abs(path);
  const graph = [
    ...(path === '/' ? [businessSchema(), websiteSchema()] : []),
    {
      '@type': 'WebPage',
      '@id': canonical + '#webpage',
      url: canonical,
      name: title,
      description,
      inLanguage: 'tr-TR',
      isPartOf: { '@id': websiteId },
      about: { '@id': businessId },
      ...(crumbs ? { breadcrumb: breadcrumbSchema(crumbs) } : {}),
    },
    ...schema,
  ];
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

  return html`<!doctype html>
<html lang="tr" data-wa="${site.whatsapp.number}" data-ga="${site.analytics.ga4MeasurementId}" data-page-type="${pageType}" data-page-key="${pageKey}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
<meta name="theme-color" content="${site.themeColor}">
<meta name="format-detection" content="telephone=no">
${site.verification.google ? html`<meta name="google-site-verification" content="${esc(site.verification.google)}">` : ''}
${assets.fontlar.map((f) => html`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>`)}
${preload}
<link rel="stylesheet" href="${assets.css}">
${stiller.map((n) => html`<link rel="stylesheet" href="${assets.stil[n]}">
`)}<script src="${assets.gecis}" async blocking="render"></script>
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icons/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
<meta property="og:type" content="${ogType}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${abs(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Kombi 7/24 Ankara — Ankara kombi teknik servisi">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${abs(ogImage)}">
<script type="application/ld+json">${ld}</script>
</head>
<body class="${bodyClass}">
<a class="skip-link" href="#icerik">İçeriğe geç</a>
${sprite}
${topbar()}
${header(path)}
<main id="icerik" tabindex="-1">
${body}
</main>
${footer()}
${actionBar(waMsg)}
${site.analytics.ga4MeasurementId ? consentBanner() : ''}
<script src="${assets.yukle}" data-js="${[assets.js, ...betikler.filter((n) => assets.extra?.[n]).map((n) => assets.extra[n])].join(' ')}" defer></script>
</body>
</html>
`;
}
