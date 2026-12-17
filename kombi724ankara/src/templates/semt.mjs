// Semt sayfaları: /bolgeler/<ilçe>-kombi-servisi/<semt>/
// Her sayfanın görseli, semtin konut dokusundan (villa, site, köklü apartman, karma) üretilen bir siluettir;
// bina yükseklikleri semt adından türetildiği için her semtin silueti farklıdır. Işığı yanan pencereler
// "ısınan evleri" anlatır. Prestij semtlerinde siluet gece sahnesidir ve sayfaya geniş konut bölümü eklenir.
import { html, esc } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { page, abs, businessId, faqSchema } from './layout.mjs';
import { ctaTrio, section, chipLinks, faqList, sideCard, finalCta } from './components.mjs';
import { pageHero, HOME } from './pages.mjs';
import { districtBySlug } from '../content/districts.mjs';
import { services } from '../content/services.mjs';
import { semtSayfalari, semtBySlug } from '../content/semt-sayfalari.mjs';

// Bulunma hâli (Türkçe ses uyumu ve kaynaştırma özel adlarda elle yazılır)
const DE = {
  cayyolu: 'Çayyolu’nda', umitkoy: 'Ümitköy’de', yasamkent: 'Yaşamkent’te', alacaatli: 'Alacaatlı’da', konutkent: 'Konutkent’te',
  bilkent: 'Bilkent’te', oran: 'Oran’da', gaziosmanpasa: 'Gaziosmanpaşa’da', kavaklidere: 'Kavaklıdere’de', cukurambar: 'Çukurambar’da',
  dikmen: 'Dikmen’de', ayranci: 'Ayrancı’da', bahcelievler: 'Bahçelievler’de', balgat: 'Balgat’ta', kizilay: 'Kızılay’da', incek: 'İncek’te',
  batikent: 'Batıkent’te', demetevler: 'Demetevler’de', etlik: 'Etlik’te', kalaba: 'Kalaba’da', baglum: 'Bağlum’da', eryaman: 'Eryaman’da',
  elvankent: 'Elvankent’te', abidinpasa: 'Abidinpaşa’da', torekent: 'Törekent’te', aydinlikevler: 'Aydınlıkevler’de',
};
export const semtDe = (s) => s.de || DE[s.slug] || `${s.ad}’de`;
export const semtYolu = (s) => `/bolgeler/${districtBySlug[s.ilce].path}/${s.slug}/`;
export const semtlerIlce = (ilce) => semtSayfalari.filter((s) => s.ilce === ilce);

const TIP_AD = { villa: 'Villa ve müstakil konut', site: 'Site ve blok konut', apartman: 'Köklü apartman dokusu', karma: 'Eski ve yeni bina bir arada' };
const IS_IKON = ['flame', 'radiator', 'gauge'];

// ---------------------------------------------------------------- siluet
function tohum(str) {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
}

function pencereler(r, x, y, w, h, sx, sy, pw, ph) {
  let o = '';
  for (let yy = y + sy * 0.6; yy + ph < y + h - 6; yy += sy) {
    for (let xx = x + (w - Math.floor((w - 8) / sx) * sx) / 2 + (sx - pw) / 2; xx + pw <= x + w - 4; xx += sx) {
      o += `<rect class="sil__w${r() < 0.42 ? ' sil__w--on' : ''}" x="${xx.toFixed(1)}" y="${yy.toFixed(1)}" width="${pw}" height="${ph}" rx="1"/>`;
    }
  }
  return o;
}

const villa = (r, x, Z) => {
  const w = 62 + r() * 34, h = 46 + r() * 26, y = Z - h, cat = 22 + r() * 14;
  return `<g class="sil__b sil__b--v"><path d="M${x - 6} ${y} L${x + w / 2} ${y - cat} L${x + w + 6} ${y} Z" class="sil__cati"/><rect x="${x}" y="${y}" width="${w}" height="${h}"/>${pencereler(r, x, y, w, h, 20, 22, 11, 12)}</g>`;
};
const blok = (r, x, Z, min, maks, gen) => {
  const w = gen[0] + r() * gen[1], h = min + r() * (maks - min), y = Z - h;
  return `<g class="sil__b"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/><rect class="sil__ust" x="${x}" y="${y}" width="${w}" height="5"/>${pencereler(r, x, y, w, h, 14, 18, 7, 9)}</g>`;
};
const agac = (r, x, Z) => {
  const h = 26 + r() * 22;
  return `<g class="sil__agac"><rect x="${x - 1.5}" y="${Z - 10}" width="3" height="10"/><ellipse cx="${x}" cy="${Z - 10 - h / 2}" rx="${8 + r() * 5}" ry="${h / 2}"/></g>`;
};

export function semtSilueti(s) {
  const r = tohum(s.slug), Z = 318;
  let x = 8, bin = '', on = '';
  while (x < 630) {
    const t = s.tip === 'karma' ? (r() < 0.5 ? 'apartman' : 'site') : s.tip;
    let g;
    if (t === 'villa') { g = villa(r, x, Z); x += 74 + r() * 34; if (r() < 0.8) { on += agac(r, x - 6, Z); x += 12; } }
    else if (t === 'site') { const w0 = x; g = blok(r, x, Z, 120, 225, [46, 24]); x += 80 + r() * 16; if (r() < 0.55) on += agac(r, w0 - 4, Z); }
    else { g = blok(r, x, Z, 70, 150, [38, 22]); x += 50 + r() * 14; }
    bin += g;
  }
  // Arka plan: uzak tepeler (Ankara’nın yamaçlı silueti)
  const tepe = `M0 ${Z - 60} C 120 ${Z - 110 - r() * 30}, 220 ${Z - 50}, 330 ${Z - 92 - r() * 26} S 540 ${Z - 60}, 640 ${Z - 104 - r() * 20} L640 ${Z} L0 ${Z} Z`;
  const yildiz = s.prestij ? Array.from({ length: 26 }, () => `<circle cx="${(r() * 640).toFixed(0)}" cy="${(r() * 150).toFixed(0)}" r="${(0.6 + r() * 1.2).toFixed(1)}"/>`).join('') : '';
  return `<svg class="sil${s.prestij ? ' sil--gece' : ''}" viewBox="0 0 640 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
<defs><linearGradient id="sil-gok-${s.slug}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sil__g1"/><stop offset="1" class="sil__g2"/></linearGradient></defs>
<rect width="640" height="360" fill="url(#sil-gok-${s.slug})"/><g class="sil__yildiz">${yildiz}</g><circle class="sil__ay" cx="${400 + r() * 70}" cy="${70 + r() * 30}" r="18"/>
<path class="sil__tepe" d="${tepe}"/>${bin}${on}<rect class="sil__zemin" x="0" y="${Z}" width="640" height="${360 - Z}"/></svg>`;
}

const siluetFig = (s) => html`<figure class="semt-art">${semtSilueti(s)}<figcaption class="semt-art__etiket">${icon('pin', 'ico ico--sm')}<span><strong>${s.ad}</strong> ${districtBySlug[s.ilce].name}, Ankara</span></figcaption><span class="semt-art__tip">${TIP_AD[s.tip]}</span></figure>`;

// ---------------------------------------------------------------- geniş konut / köklü bina bölümü (prestij)
const GENIS = {
  villa: { baslik: 'Villa ve geniş evlerde ısıtma', maddeler: [
    ['flame', 'Kombi kapasitesi', 'Ev büyüdükçe kombinin kapasitesi ile petek ve zemin yükünün uyumu önem kazanır; bakımda yanma ayarı bu yüke göre kontrol edilir.'],
    ['drop', 'Sıcak su düzeni', 'Uzak banyolarda geç gelen sıcak su, çoğu zaman kombi değil hat uzunluğu, boyler ya da sirkülasyon meselesidir.'],
    ['radiator', 'Yerden ısıtma', 'Zemin ısıtması düşük su sıcaklığıyla çalışır; kombi ve karışım vanası buna göre ayarlanmazsa konfor düşer, tüketim artar.'],
  ] },
  site: { baslik: 'Geniş site dairelerinde ısıtma', maddeler: [
    ['flame', 'Yoğuşmalı kombi', 'Yoğuşmalı cihazlar düşük su sıcaklığında en verimli çalışır; ayar ve yıllık bakım verimi doğrudan etkiler.'],
    ['radiator', 'Kat ve oda dengesi', 'Dubleks ve geniş dairelerde petekler arasındaki fark, çoğu zaman hava ve vana ayarıyla giderilir.'],
    ['gauge', 'Ortak baca ve gider', 'Ortak bacaya bağlı kombilerde bağlantı sızdırmazlığı ve yoğuşma giderinin açık olması güvenli çalışmanın şartıdır.'],
  ] },
  apartman: { baslik: 'Köklü binalarda ısıtma', maddeler: [
    ['radiator', 'Eski petek, yeni kombi', 'Bireysel kombiye geçilmiş eski binalarda tesisattaki çamur yeni kombiyi zorlar; petek temizliği ilaçsız, petekler sökülmeden yapılır.'],
    ['drop', 'Vana ve bağlantılar', 'Yıllanmış vana ve rakorlardaki küçük kaçaklar basıncı düşürür; bakımda bu noktalar tek tek kontrol edilir.'],
    ['flame', 'Havalandırma', 'Dar balkon ya da dolaptaki kombilerde hava girişi ve baca bağlantısı güvenli yanmanın şartıdır.'],
  ] },
};
GENIS.karma = GENIS.site;

const genisBolum = (s) => {
  const g = GENIS[s.tip];
  return html`<section class="semt-genis" aria-labelledby="genis-baslik"><div class="wrap">
  <h2 id="genis-baslik">${g.baslik}</h2>
  <ul class="semt-genis__liste">${g.maddeler.map(([ic, b, m]) => html`<li><span class="semt-genis__ic">${icon(ic, 'ico')}</span><strong>${b}</strong><p>${m}</p></li>`)}</ul>
</div></section>`;
};

// ---------------------------------------------------------------- sayfa
export function semtPage(s) {
  const d = districtBySlug[s.ilce];
  const path = semtYolu(s);
  const de = semtDe(s);
  const crumbs = [HOME, { name: 'Hizmet Bölgeleri', path: '/bolgeler/' }, { name: `${d.name} Kombi Servisi`, path: `/bolgeler/${d.path}/` }, { name: `${s.ad} Kombi Servisi`, path }];
  const waMsg = `Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. ${s.ad} (${d.name}) için kombi teknik servis desteği almak istiyorum.`;
  const formHref = `/servis-kaydi/?ilce=${encodeURIComponent(d.name)}${s.mahalleler.length === 1 ? `&mahalle=${encodeURIComponent(s.mahalleler[0])}` : ''}`;
  const komsular = s.komsu.map((k) => semtBySlug[k]).filter(Boolean);
  const ayniIlce = semtlerIlce(s.ilce).filter((x) => x.slug !== s.slug && !s.komsu.includes(x.slug));

  const body = html`${pageHero({
    crumbs,
    h1: `${s.ad} Kombi Servisi`,
    lead: s.giris,
    ctas: ctaTrio({ loc: 'semt-hero', waMsg, formHref }),
    media: siluetFig(s),
    extra: html`<p class="phero__areas">${icon('pin', 'ico ico--sm')}<span>${s.mahalleler.join(', ')}</span></p>`,
  })}
<div class="wrap content-grid">
  <article class="prose semt">
    <h2>${de} kombi servisi</h2>
    ${s.doku.map((p) => html`<p>${p}</p>`)}
    <h2>${de} en çok istenen işler</h2>
    <ul class="semt-isler">${s.isler.map((x, i) => html`<li><span class="semt-isler__ic">${icon(IS_IKON[i % IS_IKON.length], 'ico')}</span><span><strong>${x.b}</strong>${x.m}</span></li>`)}</ul>
    ${(s.ek || []).map((e) => html`<h2>${e.h}</h2>${e.p ? e.p.map((x) => html`<p>${x}</p>`) : ''}${e.liste ? html`<ol class="semt-takvim">${e.liste.map(([b, m]) => html`<li><strong>${b}</strong><span>${m}</span></li>`)}</ol>` : ''}`)}
    <aside class="semt-ipucu" aria-label="${s.ad} için ipucu"><span class="semt-ipucu__ic">${icon('info', 'ico')}</span><p><strong>${s.ad} için ipucu.</strong> ${s.ipucu}</p></aside>
    <h2>Servis verdiğimiz mahalleler</h2>
    <p>${s.ad} çevresindeki aşağıdaki mahallelere servis veriyoruz. Mahallenize dokunduğunuzda servis kaydı formu ilçe ve mahalle bilgisi dolu olarak açılır.</p>
    ${s.mahalleNot ? html`<dl class="semt-mahalle">${s.mahalleNot.map((x) => html`<div><dt>${icon('pin', 'ico ico--sm')}${x.m}</dt><dd>${x.t}</dd></div>`)}</dl>` : ''}
    <ul class="chips">${s.mahalleler.map((m) => html`<li><a class="chip" href="/servis-kaydi/?ilce=${encodeURIComponent(d.name)}&amp;mahalle=${encodeURIComponent(m)}">${icon('pin', 'ico ico--sm')}${esc(m)}</a></li>`)}</ul>
    <h2 id="sss">${s.ad} kombi servisi hakkında sorular</h2>
    ${faqList(s.sss, { idPrefix: 's' })}
  </article>
  <div class="content-grid__side">${sideCard({ waMsg, formHref, loc: 'semt-yan' })}</div>
</div>
${s.prestij ? genisBolum(s) : ''}
${section({
  cls: s.prestij ? '' : 'section--alt',
  title: `${s.ad} kombi bakımı, tamiri ve petek temizliği`,
  intro: `${de} verdiğimiz bütün hizmetler. Hizmete dokunarak ayrıntılarını görebilirsiniz.`,
  headId: 'hizmetler',
  body: html`<ul class="service-rows service-rows--compact">${services.map((x) => html`<li><a class="service-row" href="/hizmetler/${x.slug}/"><span class="service-row__icon">${icon(x.icon)}</span><span><strong>${x.name}</strong></span>${icon('chev-r', 'ico')}</a></li>`)}</ul>`,
})}
${section({
  cls: s.prestij ? 'section--alt' : '',
  title: 'Yakındaki semtler',
  headId: 'yakin-semtler',
  body: chipLinks([
    ...komsular.map((k) => ({ href: semtYolu(k), text: `${k.ad} Kombi Servisi`, icon: 'pin' })),
    ...ayniIlce.map((k) => ({ href: semtYolu(k), text: `${k.ad} Kombi Servisi`, icon: 'pin' })),
    { href: `/bolgeler/${d.path}/`, text: `${d.name} Kombi Servisi`, icon: 'map' },
  ]),
})}
${finalCta({ waMsg, formHref, loc: 'semt-son', title: `${de} kombiniz için servis mi gerekiyor?` })}`;

  return page({
    path,
    title: `${s.ad} Kombi Servisi, Bakım ve Tamir | Kombi 7/24 Ankara`,
    description: s.description,
    ogImage: `/images/og/ilce-${s.ilce}.jpg`,
    body,
    crumbs,
    waMsg,
    pageType: 'district',
    pageKey: s.ilce,
    schema: [
      {
        '@type': 'Service',
        '@id': abs(path) + '#service',
        name: `${s.ad} Kombi Servisi`,
        serviceType: 'Kombi teknik servisi',
        url: abs(path),
        provider: { '@id': businessId },
        areaServed: { '@type': 'Place', name: `${s.ad}, ${d.name}, Ankara`, containedInPlace: { '@type': 'AdministrativeArea', name: `${d.name}, Ankara` } },
      },
      faqSchema(s.sss),
    ],
  });
}

// İlçe sayfasında ve bölgeler sayfasında semt bağlantıları
export const semtBaglantilari = (ilce, { kisa = false } = {}) => chipLinks(semtlerIlce(ilce).map((s) => ({ href: semtYolu(s), text: kisa ? s.ad : `${s.ad} Kombi Servisi`, icon: 'pin' })));
