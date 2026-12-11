// Kombi Teknik Bilgi Merkezi, hata kodu kütüphanesi ve marka rehberi şablonları.
import { arizaBulucu } from './sihirbaz.mjs';
import { site } from '../config.mjs';
import { serviceBySlug } from '../content/services.mjs';
import { esc, html, stripTags, trDate } from '../lib/html.mjs';
import { markdown } from '../lib/markdown.mjs';
import { icon } from './icons.mjs';
import { page, abs, businessId, faqSchema } from './layout.mjs';
import { waHref, waAraHref, waAraIpucu, waIkon, ikili, formKart, callBtn, waBtn, formBtn, ctaTrio, section, faqList, finalCta, sideCard, img, imageManifest, ogFor, sahneImg, sahneFig, sahneByHedef } from './components.mjs';
import { pageHero, HOME } from './pages.mjs';
import { kb, KB_ROOT, CODES_ROOT, articleByKey, codeRefsForPart, codeAnchor, allCodes, codePath, normCode } from '../../content/bilgi-merkezi.mjs';
import { brands as codeBrands, BASINC_NOTU } from '../../content/hata-kodlari.mjs';
import { diagramParts } from './diagram.mjs';
import { brandLogo, brandSideCard, brandNameHtml, independentBox, independentNote } from './markalar.mjs';
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { modeller, modelMarkalari, modelMarkasi, MODEL_KAYNAK_NOTU, REHBER_TURLER, sofbenModeller, sofbenMarkalari, sofbenMarkasi, SOFBEN_ROOT } from '../content/model-tablolari.mjs';
import { districts } from '../content/districts.mjs';
import { mahalleler } from '../content/mahalleler.mjs';

const KB = { name: 'Teknik Bilgi Merkezi', path: KB_ROOT };
const CODES = { name: 'Kombi Hata Kodları', path: CODES_ROOT };
const SOFBEN = { name: 'Şofben Hata Kodları', path: SOFBEN_ROOT };
const md = (s) => markdown(s || '').html;
const list = (items, cls = 'dotlist') => (items?.length ? html`<ul class="${cls}">${items.map((t) => html`<li>${md(t).replace(/^<p>|<\/p>$/g, '')}</li>`)}</ul>` : '');
const waMsgFor = (phrase) => `Merhaba, Kombi 7/24 Ankara. ${phrase} Servis talebi oluşturmak istiyorum.`;
const formHrefFor = (svc, note) => `/servis-kaydi/?hizmet=${encodeURIComponent(svc)}${note ? `&konu=${encodeURIComponent(note)}` : ''}`;

// Görsel: fotoğraf veya şema
export const diagramSrc = (name) => `/images/sema/${name}.svg`;
export const mediaFor = (a, { eager = false, sizes = '(min-width: 1000px) 460px, 92vw', sahne = true } = {}) => {
  if (a.image && imageManifest[a.image]) {
    return html`<figure class="kb-fig">${img(a.image, a.imageAlt || a.title, { loading: eager ? 'eager' : 'lazy', sizes })}${
      a.credit ? html`<figcaption>${a.imageCaption ? esc(a.imageCaption) + ' · ' : ''}${a.credit}</figcaption>` : /^(ai|foto)-/.test(a.image) ? html`<figcaption>${a.imageCaption ? esc(a.imageCaption) + ' · ' : ''}Temsilî görsel, yapay zekâ ile üretildi</figcaption>` : a.imageCaption ? html`<figcaption>${esc(a.imageCaption)}</figcaption>` : ''
    }</figure>`;
  }
  const s = sahne && sahneByHedef[a.path];
  if (s) return sahneHero(s.key, { eager });
  if (a.diagram) return diagramFig(a, { eager });
  return '';
};
const SAHNE_NOT = 'Özgün çizim · genel bir kombiyi temsil eder; marka logosu ve gerçek model içermez.';
export const sahneHero = (key, { eager = false } = {}) => html`<figure class="kb-fig kb-fig--sahne">${sahneImg(key, { loading: eager ? 'eager' : 'lazy', priority: eager })}<figcaption>${SAHNE_NOT}</figcaption></figure>`;
const diagramFig = (a, { eager = false } = {}) => html`<figure class="kb-fig kb-fig--diagram"><img src="${diagramSrc(a.diagram)}" width="400" height="650" alt="${esc(a.diagramAlt || `Kombi kesit şeması: ${a.title}`)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"><figcaption>Özgün şematik çizim · genel yerleşimi gösterir, modele göre değişir.</figcaption></figure>`;

// Kod sayfalarındaki dört adımın süs çizimi (metin zaten adımı anlatır)
const flowArt = (key) => html`<span class="codeflow__art" aria-hidden="true">${sahneImg(key, { alt: '', cls: 'codeflow__img' })}</span>`;

const thumb = (a) => {
  if (a.image && imageManifest[a.image]) return img(a.image, '', { sizes: '(min-width: 1000px) 300px, (min-width: 700px) 45vw, 92vw' }) + (/^(ai|foto)-/.test(a.image) ? '<span class="post-card__not">Temsilî görsel</span>' : '');
  const s = sahneByHedef[a.path];
  if (s) return sahneImg(s.key, { alt: '', cls: 'kcard__sahne' });
  if (a.thumbDiagram || a.diagram) return html`<img class="kcard__diagram" src="${diagramSrc(a.thumbDiagram || a.diagram)}" alt="" width="300" height="300" loading="lazy" decoding="async">`;
  return html`<span class="kcard__icon">${icon(a.icon || 'info', 'ico ico--xl')}</span>`;
};

export const kbCard = (a, { headingLevel = 3, showCat = false } = {}) => html`<li><article class="kcard">
  <a class="kcard__media" href="${a.path}" tabindex="-1" aria-hidden="true">${thumb(a)}</a>
  <div class="kcard__body">
    ${showCat ? html`<p class="kcard__cat">${esc(a.catName)}</p>` : ''}
    <h${headingLevel} class="kcard__title"><a href="${a.path}">${esc(a.title)}</a></h${headingLevel}>
    <p>${esc(a.cardText || a.description)}</p>
  </div>
</article></li>`;

export const searchBox = ({ id = 'kb-ara', scope = 'tum', placeholder = 'Örn. basınç düşüyor, F.28, genleşme tankı' } = {}) => html`<form class="search" role="search" action="${KB_ROOT}arama/" data-search="${scope}">
  <label class="sr-only" for="${id}">Bilgi merkezinde ara</label>
  <span class="search__ico">${icon('search')}</span>
  <input id="${id}" name="q" type="search" placeholder="${placeholder}" autocomplete="off" enterkeyhint="search" data-search-input>
  <button class="btn btn--navy btn--sm" type="submit">Ara</button>
  <div class="search__results" data-search-results hidden></div>
  <a href="/arama-dizini.json" data-search-index hidden tabindex="-1" aria-hidden="true"></a>
</form>`;

// Makale sonu: kaynak + güncelleme
const sourcesBlock = (sources, updated) => html`<section class="kb-sources" aria-labelledby="kaynaklar">
  <h2 id="kaynaklar">Kaynaklar ve inceleme notu</h2>
  ${sources?.length ? html`<ul class="dotlist">${sources.map((s) => html`<li>${s.url ? html`<a href="${s.url}" rel="noopener nofollow" target="_blank">${esc(s.title)}</a>` : esc(s.title)}${s.note ? html` — ${esc(s.note)}` : ''}</li>`)}</ul>` : ''}
  <p class="kb-sources__note">İçerik, üretici kullanma ve montaj kılavuzlarında yer alan genel bilgiler ile ısıtma tekniğinin genel ilkeleri esas alınarak özgün olarak hazırlanmıştır. Değerler modele göre değişebilir; cihazınızın kılavuzu esastır.</p>
  <p class="kb-sources__date">Son güncelleme: <time datetime="${updated}">${trDate(updated)}</time></p>
</section>`;

const safetyNote = () => html`<aside class="note note--tehlike"><p class="note__title">Güvenlik</p><p>Gaz tesisatı, gaz valfi, baca, yanma odası, elektronik kart ve emniyet düzeneklerine kullanıcı müdahalesi yapılmamalıdır. Gaz kokusu alırsanız cihazı ve elektrik anahtarlarını çalıştırmayın, ana gaz vanasını kapatın, ortamı havalandırın ve <strong>187 Doğal Gaz Acil</strong> hattını arayın.</p></aside>`;

const relatedLinks = (title, items) => (items?.length ? html`<nav class="side-links" aria-label="${title}"><p class="side-links__title">${title}</p><ul>${items.map(
  (a) => html`<li><a href="${a.path}">${icon(a.icon || 'chev-r')}<span>${esc(a.shortTitle || a.title)}</span></a></li>`
)}</ul></nav>` : '');

const resolve = (keys) => (keys || []).map((k) => articleByKey[k]).filter(Boolean);
const svcLink = (slug) => {
  const s = serviceBySlug[slug];
  return s ? { path: `/hizmetler/${s.slug}/`, title: s.name, icon: s.icon } : null;
};

function articleSchema(a, path) {
  return {
    '@type': 'TechArticle',
    '@id': abs(path) + '#article',
    headline: a.title,
    description: a.description,
    inLanguage: 'tr-TR',
    dateModified: a.updated,
    datePublished: a.published || a.updated,
    mainEntityOfPage: abs(path),
    author: { '@type': 'Organization', '@id': businessId, name: site.name },
    publisher: { '@id': businessId },
    image: a.image ? abs(`/images/${a.image}.jpg`) : abs('/images/og-kapak.jpg'),
    ...(a.about ? { about: a.about } : {}),
  };
}

// Ortak makale iskeleti
function articleShell(a, { lead, mainHtml, toc, aside = '', after = '', schema = [] }) {
  const cat = kb.byCat[a.cat];
  const crumbs = [HOME, KB, { name: cat.name, path: cat.path }, { name: a.shortTitle || a.title, path: a.path }];
  const svc = serviceBySlug[a.service] || serviceBySlug['kombi-tamirati'];
  const waMsg = waMsgFor(a.wa || `${a.shortTitle || a.title} konusunda destek almak istiyorum.`);
  const formHref = formHrefFor(svc.formValue, a.shortTitle || a.title);
  // Fotoğraflı ya da şemalı makalede (arıza sayfaları hariç: şema parçalar bölümüne taşınır) sahne metnin içinde gösterilir.
  const sahneInline = Boolean(sahneByHedef[a.path] && ((a.image && imageManifest[a.image]) || (a.diagram && a.cat !== 'kombi-arizalari')));
  const body = html`${pageHero({
    crumbs,
    h1: esc(a.h1 || a.title),
    lead: esc(lead || a.lead || a.description),
    media: mediaFor(a, { eager: true, sahne: !sahneInline }),
    extra: html`<p class="phero__meta">${icon('book', 'ico ico--sm')}<a href="${cat.path}">${esc(cat.name)}</a> · Güncelleme: <time datetime="${a.updated}">${trDate(a.updated)}</time></p>`,
  })}
<div class="wrap content-grid">
  <article class="prose kb-article" data-progress>
    ${toc?.length > 2 ? html`<nav class="toc" aria-label="Bu sayfada"><p class="toc__title">Bu sayfada</p><ol>${toc.map((t) => html`<li><a href="#${t.id}">${t.text}</a></li>`)}</ol></nav>` : ''}
    ${sahneInline ? sahneFig(sahneByHedef[a.path].key) : ''}
    ${mainHtml}
    <div class="kb-cta">
      <div><p class="kb-cta__title">Bu sorunu yerinde inceleyelim</p><p>Ankara’nın 9 ilçesinde kombi servisi. Talepler ${site.hours.label} alınır.</p></div>
      <div class="kb-cta__actions">${formBtn({ href: formHref, loc: `kb-${a.cat}` })}${waBtn({ msg: waMsg, loc: `kb-${a.cat}`, label: 'WhatsApp' })}</div>
    </div>
    ${a.faq?.length ? html`<section aria-labelledby="sss"><h2 id="sss">Sık sorulan sorular</h2>${faqList(a.faq.map(([q, ans]) => ({ q, a: ans })), { idPrefix: 'k' })}</section>` : ''}
    ${sourcesBlock(a.sources, a.updated)}
  </article>
  <div class="content-grid__side">
    ${sideCard({ waMsg, formHref, loc: `kb-yan-${a.cat}` })}
    ${aside}
    ${relatedLinks('İlgili hizmet', [svcLink(a.service)].filter(Boolean))}
  </div>
</div>
${after}
${finalCta({ waMsg, formHref, title: 'Kombinizle ilgili teknik destek mi gerekiyor?' })}`;
  return page({
    path: a.path,
    title: a.seoTitle || `${a.title} | Kombi 7/24 Ankara`,
    description: a.description,
    body,
    crumbs,
    waMsg,
    ogType: 'article',
    ogImage: ogFor(a.image),
    pageType: 'kb',
    pageKey: `${a.cat}/${a.slug}`,
    schema: [articleSchema(a, a.path), ...(a.faq?.length ? [faqSchema(a.faq.map(([q, ans]) => ({ q, a: ans })))] : []), ...schema],
  });
}

const relatedSection = (title, items, id) => (items.length ? section({
  cls: 'section--alt',
  title,
  headId: id,
  body: html`<ul class="kcards kcards--4">${items.slice(0, 8).map((x) => kbCard(x, { showCat: true }))}</ul>`,
}) : '');

// ---------------------------------------------------------------------------
// Genel makale (çalışma sistemi, kullanım, petek, bakım, enerji)
export function articlePage(a) {
  const { html: bodyHtml, headings } = markdown(a.body || '');
  const extra = a.modes ? html`<figure class="kb-modes" aria-label="Devre akış şeması">
    <div class="kb-modes__grid">${a.modes.map((m) => html`<div><img src="${diagramSrc('mod-' + m)}" alt="${m === 'isitma' ? 'Kalorifer (ısıtma) modunda su akışı' : 'Sıcak su modunda su akışı'}" width="400" height="650" loading="lazy"><p>${m === 'isitma' ? 'Isıtma modu' : 'Sıcak su modu'}</p></div>`)}</div>
    <figcaption>Turuncu: sıcak su/ısıtma gidişi · Mavi: dönüş ve şebeke suyu · Sarı kesikli: gaz hattı. Özgün şematik çizimdir.</figcaption></figure>` : '';
  const toc = [...headings, ...(a.faq?.length ? [{ id: 'sss', text: 'Sık sorulan sorular' }] : [])];
  const related = resolve(a.related);
  const parts = resolve((a.parts || []).map((s) => `kombi-parcalari/${s}`));
  const faults = resolve((a.faults || []).map((s) => `kombi-arizalari/${s}`));
  return articleShell(a, {
    toc,
    mainHtml: html`${extra}${bodyHtml}${a.safety === false ? '' : safetyNote()}`,
    aside: html`${relatedLinks('İlgili parçalar', parts)}${relatedLinks('İlgili arızalar', faults)}`,
    after: relatedSection('Bu konuyla ilgili diğer içerikler', related.length ? related : kb.byCat[a.cat].items.filter((x) => x !== a).slice(0, 4), 'ilgili-icerik'),
  });
}

// ---------------------------------------------------------------------------
// Parça sayfası
export function partPage(p) {
  const codes = codeRefsForPart(p.slug);
  const connected = resolve((p.connected || []).map((s) => `kombi-parcalari/${s}`));
  const faults = resolve((p.faults || []).map((s) => `kombi-arizalari/${s}`));
  const blocks = [
    ['gorevi', 'Görevi', md(p.task)],
    ['yeri', 'Kombideki yeri', p.diagram ? html`<div class="kb-place"><div class="kb-place__text">${md(p.location)}</div><figure class="kb-zoom"><img src="${diagramSrc(p.slug + '-yakin')}" width="300" height="300" alt="${esc(p.name)} yakın görünüm (şematik)" loading="lazy"><figcaption>${esc(p.name)}: yakın görünüm (şematik)</figcaption></figure></div>` : md(p.location)],
    ['calisma', 'Çalışma prensibi', md(p.principle)],
    ['baglantili', 'Bağlantılı olduğu parçalar', connected.length ? html`<ul class="pill-links">${connected.map((c) => html`<li><a href="${c.path}">${esc(c.shortTitle)}</a></li>`)}</ul>${p.connectedNote ? md(p.connectedNote) : ''}` : md(p.connectedNote)],
    ['belirtiler', 'Arızalandığında görülebilecek belirtiler', list(p.symptoms)],
    ['nedenler', 'Arıza nedenleri', list(p.causes)],
    ['sonuclar', 'Arıza durumunda oluşabilecek sonuçlar', list(p.results)],
    ['kontroller', 'Teknik servisin kontrol ettiği noktalar', list(p.checks, 'checklist')],
    ['kullanici', 'Kullanıcı olarak ne yapabilirsiniz?', html`${p.user ? html`<aside class="note note--guvenli"><p class="note__title">Güvenle yapabilirsiniz</p>${md(p.user)}</aside>` : ''}${safetyNote()}`],
  ];
  if (faults.length) blocks.push(['arizalar', 'İlgili kombi arızaları', html`<ul class="pill-links">${faults.map((f) => html`<li><a href="${f.path}">${esc(f.title)}</a></li>`)}</ul>`]);
  blocks.push(['kodlar', 'İlgili hata kodları', codes.length ? codesMini(codes) : html`<p>Bu parçayla doğrudan eşleşen, üretici belgesinden doğrulanmış bir hata kodu kütüphanemizde henüz yok. Kombinizin ekranında bir kod görüyorsanız <a href="${CODES_ROOT}">marka bazında hata kodları</a> sayfasına bakabilirsiniz.</p>`]);
  return articleShell(p, {
    toc: [...blocks.map(([id, t]) => ({ id, text: t })), ...(p.faq?.length ? [{ id: 'sss', text: 'Sık sorulan sorular' }] : [])],
    mainHtml: blocks.map(([id, t, h]) => html`<section aria-labelledby="${id}"><h2 id="${id}">${t}</h2>${h}</section>`).join(''),
    aside: relatedLinks('Bağlantılı parçalar', connected.slice(0, 6)),
    after: relatedSection('Diğer kombi parçaları', kb.byCat['kombi-parcalari'].items.filter((x) => x.slug !== p.slug && !(p.connected || []).includes(x.slug)).slice(0, 4).concat(connected).slice(0, 8), 'diger-parcalar'),
    schema: [],
  });
}

const codesMini = (codes) => html`<div class="table-wrap"><table class="codes-mini"><thead><tr><th scope="col">Marka / kod</th><th scope="col">Kaynaktaki anlamı</th></tr></thead><tbody>${codes.slice(0, 12).map(
  (c) => html`<tr><th scope="row"><a href="${c.path || `${CODES_ROOT}${c.brand}/#kod-${c.anchor}`}">${esc(c.brandName)} ${esc(c.code)}</a>${c.group ? html`<span class="codes-mini__model">${esc(c.group)}</span>` : ''}</th><td>${esc(c.meaning)}</td></tr>`
)}</tbody></table></div>${codes.length > 12 ? html`<p class="muted">Bu parçayla ilişkili ${codes.length} kod var; tamamı marka sayfalarında.</p>` : ''}<p class="muted">Kodların anlamı model ve yazılım sürümüne göre değişebilir. Tablolar yalnızca kaynağı gösterilen modeller için geçerlidir.</p>`;

// ---------------------------------------------------------------------------
// Arıza sayfası
export function faultPage(f) {
  const parts = resolve((f.parts || []).map((s) => `kombi-parcalari/${s}`));
  const related = resolve(f.related);
  const blog = (f.blog || []).map((s) => kb.blogBySlug?.[s]).filter(Boolean);
  const blocks = [
    ['aciklama', 'Arızanın açıklaması', md(f.what)],
    ['belirtiler', 'Belirtiler', list(f.symptoms)],
    ['nedenler', 'Olası nedenler', html`<ol class="causes">${(f.causes || []).map(([t, d]) => html`<li><strong>${esc(t)}</strong>${md(d)}</li>`)}</ol>`],
    ['parcalar', 'Arızayla ilişkili parçalar', html`${f.diagram && sahneByHedef[f.path] ? html`<div class="kb-parts">${diagramFig(f)}<ul class="pill-links">${parts.map((c) => html`<li><a href="${c.path}">${esc(c.shortTitle)}</a></li>`)}</ul></div>` : html`<ul class="pill-links">${parts.map((c) => html`<li><a href="${c.path}">${esc(c.shortTitle)}</a></li>`)}</ul>`}`],
    ['markalar', 'Markaya ve modele göre farklılıklar', md(f.brands || 'Belirtinin ekranda nasıl gösterildiği (hata kodu, yanıp sönen simge veya ışık) markaya ve modele göre değişir. Kombinizin kullanma kılavuzundaki arıza tablosu esas alınmalıdır.')],
    ['kontroller', 'Güvenle yapabileceğiniz kontroller', html`<aside class="note note--guvenli"><p class="note__title">Güvenle yapabilirsiniz</p>${list(f.safe, 'checklist')}</aside>`],
    ['servis', 'Teknik servis gerektiren durumlar', html`${list(f.needsService)}${safetyNote()}`],
  ];
  if (blog.length) blocks.push(['yazilar', 'İlgili blog yazıları', html`<ul class="pill-links">${blog.map((b) => html`<li><a href="/blog/${b.slug}/">${esc(b.title)}</a></li>`)}</ul>`]);
  return articleShell(f, {
    toc: [...blocks.map(([id, t]) => ({ id, text: t })), ...(f.faq?.length ? [{ id: 'sss', text: 'Sık sorulan sorular' }] : [])],
    mainHtml: blocks.map(([id, t, h]) => html`<section aria-labelledby="${id}"><h2 id="${id}">${t}</h2>${h}</section>`).join(''),
    aside: relatedLinks('İlgili parçalar', parts.slice(0, 6)),
    after: relatedSection('Benzer arızalar', related.length ? related : kb.byCat['kombi-arizalari'].items.filter((x) => x !== f).slice(0, 4), 'benzer'),
  });
}

// ---------------------------------------------------------------------------
// Bilgi merkezi ana sayfası
export function kbHub() {
  const crumbs = [HOME, KB];
  const total = kb.all.length + codeBrands.length;
  const body = html`<section class="kb-hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Sayfa konumu"><ol><li><a href="/">Ana Sayfa</a>${icon('chev-r', 'ico ico--xs')}</li><li><span aria-current="page">Teknik Bilgi Merkezi</span></li></ol></nav>
    <div class="kb-hero__grid">
      <div>
        <p class="eyebrow eyebrow--light">Kombi Teknik Bilgi Merkezi</p>
        <h1>Kombiniz hakkında bilmeniz gereken her şey</h1>
        <p class="kb-hero__lead">Kombinin nasıl çalıştığı, parçaların görevleri, arıza belirtileri, markalara göre hata kodları ve günlük kullanım rehberleri. ${total} sayfalık, kaynağı belirtilmiş ve sade Türkçe bir teknik kütüphane.</p>
        ${searchBox({ id: 'kb-ara-hero' })}
        <p class="kb-hero__quick">Sık arananlar: <a href="${KB_ROOT}kombi-arizalari/kombi-basinc-dusuruyor/">Basınç düşüyor</a> · <a href="${CODES_ROOT}vaillant/#kod-f-28">F.28</a> · <a href="${KB_ROOT}kombi-arizalari/kombi-sicak-su-vermiyor/">Sıcak su yok</a> · <a href="${KB_ROOT}petek-ve-kalorifer-tesisati/petek-neden-isinmaz/">Petek ısınmıyor</a></p>
      </div>
      <figure class="kb-hero__diagram"><img src="${diagramSrc('genel-numarali')}" width="400" height="650" alt="Duvar tipi kombinin numaralı şematik kesit görünümü" fetchpriority="high"></figure>
    </div>
  </div>
</section>
${section({
  id: 'kategoriler',
  title: 'Kategoriler',
  intro: 'Sorununuzu bir belirtiden, bir parçadan ya da ekrandaki koddan başlayarak bulabilirsiniz.',
  body: html`<ul class="catgrid">${kb.categories.map((c, i) => html`<li><a class="catcard" href="${c.path}">
    <span class="catcard__num">${String(i + 1).padStart(2, '0')}</span>
    <span class="catcard__icon">${icon(c.icon, 'ico ico--lg')}</span>
    <span class="catcard__name">${esc(c.name)}</span>
    <span class="catcard__text">${esc(c.short)}</span>
    <span class="catcard__count">${c.count} içerik${icon('chev-r', 'ico ico--sm')}</span>
  </a></li>`)}</ul>`,
})}
${section({
  cls: 'section--alt',
  id: 'kesit',
  title: 'Kombinin içinde neler var?',
  intro: 'Şemadaki numaralar, kombinin ana parçalarını gösterir. Her parçanın görevini, arıza belirtilerini ve ilgili hata kodlarını kendi sayfasında anlattık.',
  body: html`<div class="legend-grid"><figure class="legend-grid__fig"><img src="${diagramSrc('genel-numarali')}" width="400" height="650" alt="Numaralı kombi kesit şeması" loading="lazy"></figure>
  <ol class="legend">${kb.legend.map((l) => html`<li>${l.path ? html`<a href="${l.path}">${esc(l.name)}</a>` : esc(l.name)}</li>`)}</ol></div>`,
})}
${section({
  id: 'one-cikan',
  title: 'En çok ihtiyaç duyulan rehberler',
  body: html`<ul class="kcards kcards--4">${kb.featured.map((a) => kbCard(a, { showCat: true }))}</ul>`,
})}
${section({
  cls: 'section--alt',
  id: 'hata-kodlari-ozet',
  title: 'Markalara göre kombi hata kodları',
  intro: 'Kodlar yalnızca üreticinin yayımladığı belgelerden alınır; her tabloda kaynak belge ve kapsadığı modeller belirtilir.',
  body: brandChips(),
})}
${finalCta({ title: 'Okuduğunuz arıza sizde de mi var?', text: 'Sorunu yerinde tespit edelim. Servis talebinizi oluşturun ya da WhatsApp’tan hemen arayın.' })}`;
  return page({
    path: KB_ROOT,
    title: 'Kombi Teknik Bilgi Merkezi | Parçalar, Arızalar, Hata Kodları',
    description: 'Kombi nasıl çalışır, parçalar ne işe yarar, arızaların nedenleri ve markalara göre hata kodları. Kaynaklı ve sade Türkçe kombi bilgi kütüphanesi.',
    body,
    crumbs,
    pageType: 'kb-hub',
    schema: [{ '@type': 'CollectionPage', '@id': abs(KB_ROOT) + '#collection', name: 'Kombi Teknik Bilgi Merkezi', hasPart: kb.categories.map((c) => ({ '@type': 'CollectionPage', name: c.name, url: abs(c.path) })) }],
  });
}

export const brandChips = () => html`<ul class="brandchips">${codeBrands.map((b) => html`<li><a class="brandchip${b.verified ? '' : ' brandchip--pending'}" href="${CODES_ROOT}${b.slug}/"><strong>${esc(b.name)}</strong><span>${b.verified ? `${countCodes(b)} doğrulanmış kod` : 'Kaynak bekleniyor'}</span></a></li>`)}</ul>`;
const countCodes = (b) => b.codes.length;

// ---------------------------------------------------------------------------
// Kategori sayfası
// Soru-cevap kategorisi: görselli kart yerine gruplanmış soru listesi (soru + kısa cevabın başı)
const qaGroupsHtml = (groups) => html`<nav class="qa-nav" aria-label="Soru grupları"><ul class="chips">${groups.map((g, gi) => html`<li><a class="chip" href="#grup-${gi + 1}">${icon(g.icon || 'info', 'ico ico--sm')}${esc(g.title)}<span class="qa-nav__n">${g.items.length}</span></a></li>`)}</ul></nav>
<div class="qa-groups">${groups.map((g, gi) => html`<section class="qa-group" aria-labelledby="grup-${gi + 1}"><h2 class="qa-group__title" id="grup-${gi + 1}"><span class="qa-group__ico">${icon(g.icon || 'info')}</span>${esc(g.title)}</h2><ul class="qa-list">${g.items.map((a) => html`<li><a class="qa-item" href="${a.path}"><span class="qa-item__q">${esc(a.title)}</span><span class="qa-item__a">${esc(a.lead)}</span>${icon('chev-r', 'ico ico--sm qa-item__go')}</a></li>`)}</ul></section>`)}</div>`;

export function kbCategoryPage(cat) {
  const crumbs = [HOME, KB, { name: cat.name, path: cat.path }];
  const groups = cat.groups || [{ title: '', items: cat.items }];
  const body = html`${pageHero({
    crumbs,
    h1: esc(cat.h1 || cat.name),
    lead: esc(cat.lead),
    media: cat.diagram ? html`<figure class="kb-fig kb-fig--diagram"><img src="${diagramSrc(cat.diagram)}" width="400" height="650" alt="${esc(cat.name)} şeması" fetchpriority="high"></figure>` : cat.image ? html`<figure class="kb-fig">${img(cat.image, cat.imageAlt || cat.name, { loading: 'eager' })}</figure>` : (() => { const a = cat.items.find((x) => sahneByHedef[x.path]); return a ? sahneHero(sahneByHedef[a.path].key, { eager: true }) : ''; })(),
    extra: searchBox({ id: `ara-${cat.slug}` }),
  })}
<div class="wrap section kb-cat">
  ${cat.intro ? html`<div class="prose kb-cat__intro">${md(cat.intro)}</div>` : ''}
  ${cat.slug === 'kombi-arizalari' ? arizaBulucu() : ''}
  ${cat.qaGroups ? qaGroupsHtml(groups) : groups.map((g, gi) => html`${g.title ? html`<h2 class="kb-cat__group" id="grup-${gi + 1}">${esc(g.title)}</h2>` : ''}<ul class="kcards kcards--4">${g.items.map((a) => kbCard(a, { headingLevel: g.title ? 3 : 2 }))}</ul>`)}
</div>
${section({ cls: 'section--alt', title: 'Diğer kategoriler', headId: 'diger-kat', body: html`<ul class="chips">${kb.categories.filter((c) => c !== cat).map((c) => html`<li><a class="chip" href="${c.path}">${icon(c.icon, 'ico ico--sm')}${esc(c.name)}</a></li>`)}</ul>` })}
${finalCta()}`;
  return page({
    path: cat.path,
    title: cat.seoTitle || `${cat.name} | Kombi Teknik Bilgi Merkezi`,
    description: cat.description,
    body,
    crumbs,
    pageType: 'kb-cat',
    pageKey: cat.slug,
    schema: [{ '@type': 'CollectionPage', '@id': abs(cat.path) + '#collection', name: cat.name, mainEntity: { '@type': 'ItemList', itemListElement: cat.items.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(a.path), name: a.title })) } }],
  });
}

// ---------------------------------------------------------------------------
// Arama sayfası (istemci tarafı)
export function searchPage() {
  const crumbs = [HOME, KB, { name: 'Arama', path: `${KB_ROOT}arama/` }];
  const body = html`${pageHero({ crumbs, h1: 'Bilgi merkezinde arama', lead: 'Belirti, parça adı, hata kodu ya da marka yazın.', extra: searchBox({ id: 'ara-sayfa', scope: 'sayfa' }) })}
<div class="wrap section"><div class="search-page" data-search-page><p class="muted" data-search-status>Aramak istediğiniz kelimeyi yukarıya yazın.</p><ul class="search-list" data-search-list></ul></div></div>`;
  return page({ path: `${KB_ROOT}arama/`, title: 'Arama | Kombi Teknik Bilgi Merkezi', description: 'Kombi 7/24 Ankara Teknik Bilgi Merkezi, hata kodu kütüphanesi ve blog yazıları arasında belirti, parça adı veya hata koduyla arama yapın.', body, crumbs, noindex: true, pageType: 'search' });
}

export function searchIndex(blogPosts, services) {
  const norm = (s) => stripTags(s || '');
  return [
    ...kb.all.map((a) => ({ t: a.title, d: norm(a.description), u: a.path, c: a.catName, k: (a.keywords || []).join(' ') })),
    ...codeBrands.flatMap((b) => [
      { t: `${b.name} kombi hata kodları`, d: b.verified ? `${countCodes(b)} doğrulanmış kod ve anlamları` : 'Kaynak doğrulaması bekleniyor', u: `${CODES_ROOT}${b.slug}/`, c: 'Hata kodları' },
      ...(b.groups ? b.groups.flatMap((g) => g.codes.map((c) => ({ ...c, g: g.title }))) : (b.codes || [])).map((c) => ({
        t: `${b.name} ${c.code}`, d: c.meaning, u: codePath(b.slug, c.code, b.groups ? c.g : ''), c: `Hata kodu${c.g ? ' · ' + c.g : ''}`,
      })),
    ]),
    ...blogPosts.map((p) => ({ t: p.title, d: p.description, u: `/blog/${p.slug}/`, c: 'Blog' })),
    ...services.map((s) => ({ t: s.name, d: s.short, u: `/hizmetler/${s.slug}/`, c: 'Hizmet' })),
    ...BRANDS.map((b) => ({ t: `${b.name} kombi servisi`, d: `${b.name} kombi bakım, arıza tespiti ve onarımı`, u: brandPath(b.slug), c: 'Marka', k: b.name })),
    // İlçe kayıtlarında semt ve mahalle adları anahtar kelimedir: “Etlik” araması Keçiören sayfasını bulur
    ...districts.map((d) => ({
      t: `${d.name} kombi servisi`, d: d.description, u: `/bolgeler/${d.path}/`, c: 'Hizmet bölgesi',
      k: [...d.neighborhoods, ...(mahalleler[d.slug]?.gruplar || []).flatMap((g) => g.liste)].join(' '),
    })),
  ];
}

export const anchor = codeAnchor;

// ---------------------------------------------------------------------------
// Hata kodları
export function codesHub() {
  const crumbs = [HOME, CODES];
  const verified = codeBrands.filter((b) => b.verified);
  const body = html`${kodCubugu('')}${pageHero({
    crumbs,
    h1: 'Kombi hata kodları ve anlamları',
    lead: 'Ekranda gördüğünüz kodun genel anlamını markanıza göre bulun. Kodları üreticilerin yayımladığı kılavuz ve resmi destek sayfalarından derledik; her marka için tek, genel bir tablo halinde sunuyoruz.',
    extra: searchBox({ id: 'kod-ara', placeholder: 'Kod yazın: F.28, E01…' }),
    media: html`<figure class="phero__fig phero__fig--sahne">${sahneImg('sayfa-hata-kodlari', { loading: 'eager', priority: true })}</figure>`,
  })}
${independentBox()}
<!--KOD-BULUCU-->
<div class="wrap section">
  <div class="prose prose--wide">
    <aside class="note note--dikkat"><p class="note__title">Önemli</p><p>Tablolar kodların genel anlamını verir; aynı kod bazı cihaz serilerinde farklı bir durumu gösterebilir. Ekranda hangi kod olursa olsun, su basıncıyla ilgili kodlar dahil, kombiye kendiniz müdahale etmeyin. Servis kaydı açın; ekibimiz gelsin, kombinize baksın.</p></aside>
  </div>
  <h2 class="kb-cat__group">Doğrulanmış kod tablosu bulunan markalar</h2>
  <ul class="brandcards">${verified.map((b) => html`<li><a class="brandcard brandcard--logo" href="${CODES_ROOT}${b.slug}/">${(() => { const L = BRANDS.find((x) => x.slug === b.slug); return L ? html`<span class="brandcard__logo">${brandLogo(L)}</span>` : ''; })()}<strong>${esc(b.name)}</strong><span>${countCodes(b)} genel kod${modelMarkasi[b.slug] ? ` · ${modelMarkasi[b.slug].modeller.length} model tablosu` : ''}</span>${icon('chev-r', 'ico')}</a></li>`)}</ul>
  <h2 class="kb-cat__group" id="model-markalari">Modellere göre arıza kodu tabloları</h2>
  <p class="muted">Kombinizin markasını, ardından modelini seçin; kodların anlamı, açıklaması ve kontrol edilen parçalar açılır.</p>
  ${tumModelMarkalari()}
  <aside class="sofben-yonlendir"><p><strong>Şofbeniniz mi kod veriyor?</strong> Şofben arıza kodlarını ayrı bir bölümde topladık.</p><a class="btn btn--outline btn--sm" href="${SOFBEN_ROOT}">Şofben hata kodları${icon('chev-r', 'ico ico--sm')}</a></aside>
  ${codeBrands.some((b) => !b.verified) ? html`<h2 class="kb-cat__group">Kaynak doğrulaması devam eden markalar</h2>
  <p class="muted">Bu markalar için üreticinin yayımladığı Türkçe bir kod tablosuna ulaşılamadığından kod listesi yayımlamıyoruz. Sayfalarda kodun nasıl yorumlanacağını ve ne yapmanız gerektiğini anlattık.</p>
  <ul class="brandchips">${codeBrands.filter((b) => !b.verified).map((b) => html`<li><a class="brandchip brandchip--pending" href="${CODES_ROOT}${b.slug}/"><strong>${esc(b.name)}</strong><span>Kılavuz rehberi</span></a></li>`)}</ul>` : ''}
</div>
${section({ cls: 'section--alt', title: 'Hata kodu görünce ne yapmalı?', headId: 'kod-gorunce', body: html`<div class="steps-inline">
  <ol class="process process--compact">
    <li class="process__step"><span class="process__num">1</span><h3>Kodu not edin</h3><p>Harf ve rakamları noktalarıyla yazın (F.28 ile F28 farklı markalarda farklı olabilir).</p></li>
    <li class="process__step"><span class="process__num">2</span><h3>Basınca bakın</h3><p>Kombi çalışmıyorken ve su soğukken gösterge 1,5 bar civarında olmalı. Gördüğünüz değeri not edin.</p></li>
    <li class="process__step"><span class="process__num">3</span><h3>Servis kaydı açın</h3><p>Formda markayı, modeli ve kodu yazın ya da bize WhatsApp’tan ulaşın.</p></li>
    <li class="process__step"><span class="process__num">4</span><h3>Ekibimiz gelsin, baksın</h3><p>Teknisyenimiz arızayı yerinde tespit eder; ücret işlemden önce bildirilir.</p></li>
  </ol></div>` })}
${finalCta({ title: 'Kombiniz hata kodu mu veriyor?', text: 'Kodu ve kombi modelinizi iletin, arızayı yerinde tespit edelim.', waMsg: waMsgFor('Kombim ekranda hata kodu veriyor.') })}`;
  return page({
    path: CODES_ROOT,
    title: 'Kombi Hata Kodları: Markalara Göre Anlamları | Kombi 7/24 Ankara',
    description: 'Vaillant, DemirDöküm, Baymak, Bosch, Buderus ve diğer markaların kombi hata kodları. Üretici kaynaklı genel tablolar, örnek arızalar ve ne yapmanız gerektiği.',
    body,
    crumbs,
    pageType: 'codes-hub',
  });
}

// Marka sayfasında "bu markanın kodları şöyledir, örneğin şu arızayı verir" çerçevesi
const ORNEK_TURLERI = [
  [/su (çok )?az|su yok|yetersiz su(?! sirk)|basıncı (çok )?düşük|düşük (su |sistem )?basınc/i, 'Su basıncı'],
  [/ateşleme|alev (yok|algılanm|sön)|alev sön/i, 'Ateşleme'],
  [/aşırı ısın|sıcaklık sınırlayıcı|limit termostat/i, 'Aşırı ısınma'],
  [/fan|baca|atık gaz/i, 'Fan ve baca'],
  [/sensör|NTC/i, 'Sensör'],
];
const kodOrnekleri = (b) => {
  const secilen = [];
  for (const [re, tur] of ORNEK_TURLERI) {
    const c = b.codes.find((x) => re.test(x.meaning) && !secilen.some((s) => s.c === x));
    if (c && secilen.length < 4) secilen.push({ tur, c });
  }
  if (!secilen.length) return '';
  return html`<section class="kodornek" aria-labelledby="kod-ornek">
  <h2 id="kod-ornek">${esc(b.name)} kombiler hangi arızalarda kod verir?</h2>
  <p>${esc(b.name)} kombi ekranındaki kod, cihazın kendini korumak için durduğunu ve sebebini gösterir. Kodların anlamı marka genelinde aşağı yukarı aynıdır; örneğin:</p>
  <ul class="kodornek__liste">${secilen.map(({ tur, c }) => html`<li><a class="code-pill code-pill--link" href="${codePath(b.slug, c.code, '')}">${esc(c.code)}</a><span><strong>${tur}:</strong> ${esc(c.anlamlar ? c.anlamlar[0] : c.meaning)}</span></li>`)}</ul>
  <div class="kodornek__ne"><p><strong>Basınç:</strong> ${BASINC_NOTU}</p><p><strong>Kod gördüğünüzde</strong>, su basıncıyla ilgili kodlar dahil, kombiye kendiniz müdahale etmeyin. Servis kaydı açın; ekibimiz gelsin, kombinize baksın.</p></div>
</section>`;
};

export function codesBrandPage(b) {
  const path = `${CODES_ROOT}${b.slug}/`;
  const crumbs = [HOME, CODES, { name: `${b.name} hata kodları`, path }];
  const waMsg = waMsgFor(`${b.name} kombim hata kodu veriyor.`);
  const formHref = formHrefFor('Kombi Arıza Tespiti', `${b.name} hata kodu`);
  const guide = kb.brandGuides?.[b.slug];
  const table = (codes) => html`<div class="codes-wrap"><table class="codes" data-codes><thead><tr><th scope="col">Kod</th><th scope="col">Genel anlamı</th><th scope="col">Olası nedenler</th><th scope="col">Ne yapmalısınız?</th><th scope="col">İlgili parça</th></tr></thead><tbody>${codes.map((c) => {
    const part = articleByKey[`kombi-parcalari/${c.part}`];
    const cp = codePath(b.slug, c.code, '');
    return html`<tr id="kod-${anchor(c.code, '')}"><th scope="row" data-label="Kod"><a class="code-pill code-pill--link" href="${cp}" title="${esc(b.name)} ${esc(c.code)} hata kodu: ayrıntılar">${esc(c.code)}</a></th><td data-label="Genel anlamı">${c.anlamlar ? html`<ul class="anlamlar">${c.anlamlar.map((a) => html`<li>${esc(a)}</li>`)}</ul><small class="anlamlar__not">Anlamı cihaz serisine göre değişebilir.</small>` : esc(c.meaning)}</td><td data-label="Olası nedenler">${esc(c.causes)}</td><td data-label="Ne yapmalısınız?">Müdahale etmeyin. Servis kaydı açın; ekibimiz gelsin, kombinize baksın.${codeFixStrip(b, c, cp, '')}</td><td data-label="İlgili parça">${part ? html`<a href="${part.path}">${esc(part.shortTitle)}</a>` : '—'}</td></tr>`;
  })}</tbody></table></div>`;
  const body = html`${kodCubugu(b.slug)}${pageHero({
    crumbs,
    h1: `${esc(b.name)} kombi hata kodları`,
    lead: b.verified ? esc(b.intro) : `${esc(b.name)} kombiler için üreticinin yayımladığı, doğrulayabildiğimiz Türkçe bir hata kodu tablosu henüz bulunmuyor. Yanlış bilgi vermemek için kod listesi yayımlamıyoruz; aşağıda kodu nasıl yorumlayacağınızı ve ne yapmanız gerektiğini anlattık.`,
    extra: b.verified ? searchBox({ id: 'kod-filtre', scope: 'tablo', placeholder: `${b.name} kodunu yazın` }) : '',
    media: brandSideCard(b.slug),
  })}
${independentBox()}
<div class="wrap section">
  ${modelBolumu(b.slug)}
  ${b.verified ? html`
  ${kodOrnekleri(b)}
  <h2 class="kb-cat__group" id="tablo">${esc(b.name)} genel hata kodu tablosu</h2>
  ${table(b.codes)}
  <p class="muted" data-codes-empty hidden>Aradığınız kod bu tabloda yok. Kodun yazılışını kontrol edin ya da cihazınızın kılavuzuna bakın.</p>
  <details class="kaynakca"><summary>Kaynak belgeler (${b.sources.length})</summary><ul class="dotlist">${b.sources.map((s) => html`<li><a href="${s.url}" rel="noopener nofollow" target="_blank">${esc(s.title)}</a></li>`)}</ul><p>Açıklamalar üreticinin yayımladığı belgelerdeki tanımların sadeleştirilmiş Türkçe ifadesidir. Tablo kodların genel anlamını verir; kesin anlam için cihazınızın kılavuzunu esas alın.</p></details>` : unverifiedBrand(b)}
  <div class="prose prose--wide">${safetyNote()}</div>
</div>
${guide ? section({ cls: 'section--alt', title: `${b.name} kombiler hakkında`, headId: 'marka-rehberi', body: html`<p class="section__intro">${esc(guide.description)}</p><p><a class="link-strong" href="${guide.path}">${esc(b.name)} kombi rehberini okuyun${icon('chev-r', 'ico ico--sm')}</a></p>` }) : ''}
${section({ title: 'Diğer markalar', headId: 'diger-markalar', body: brandChips() })}
${finalCta({ waMsg, formHref, title: `${b.name} kombiniz hata mı veriyor?`, text: 'Kodu ve modeli iletin; arızayı yerinde tespit edip işlemden önce bilgi verelim.' })}`;
  return page({
    path,
    title: `${b.name} Kombi Hata Kodları ve Genel Anlamları | Kombi 7/24 Ankara`,
    description: b.verified
      ? `${b.name} kombi hata kodları: ${countCodes(b)} kodun genel anlamı, örnek arızalar ve ne yapmanız gerektiği. Üretici belgelerinden derlenmiş genel tablo.`
      : `${b.name} kombi hata kodu nasıl yorumlanır? Kılavuzu bulma ve ne yapmanız gerektiği. Doğrulanmamış kod listesi yayımlanmaz.`,
    body,
    crumbs,
    waMsg,
    pageType: 'codes',
    pageKey: b.slug,
    schema: b.verified ? [{ '@type': 'TechArticle', '@id': abs(path) + '#article', headline: `${b.name} kombi hata kodları`, inLanguage: 'tr-TR', dateModified: kb.updated, author: { '@id': businessId }, publisher: { '@id': businessId }, citation: b.sources.map((s) => s.url) }] : [],
  });
}


const unverifiedBrand = (b) => html`<div class="prose prose--wide">
  <h2>Kodun anlamını nasıl öğrenirsiniz?</h2>
  <ol>
    <li>Kombinin alt kısmındaki veya ön kapak arkasındaki <strong>bilgi etiketinden</strong> model adını ve seri numarasını not edin.</li>
    <li>Cihazla birlikte verilen <strong>kullanma kılavuzunda</strong> “arıza kodları” ya da “hata mesajları” bölümüne bakın.</li>
    <li>Kılavuz yoksa üreticinin resmi internet sitesindeki <strong>doküman/indirme</strong> bölümünde model adıyla arayın.</li>
    <li>Kodun yazılışını ekranda göründüğü gibi (nokta, harf, rakam) not edin; benzer görünen kodlar farklı anlam taşıyabilir.</li>
  </ol>
  <h2>Kodlar genellikle hangi gruplara ayrılır?</h2>
  <p>Markadan bağımsız olarak kombi arıza kodları çoğunlukla şu sistemleri işaret eder. Bu gruplama yalnızca yön göstermek içindir; kodun sizin cihazınızdaki anlamı kılavuzdan doğrulanmalıdır.</p>
  <div class="table-wrap"><table><thead><tr><th scope="col">Sistem</th><th scope="col">Genellikle ne anlatır?</th><th scope="col">İlgili rehber</th></tr></thead><tbody>
    <tr><th scope="row">Ateşleme / alev</th><td>Brülör yanmadı ya da alev algılanamadı.</td><td><a href="${KB_ROOT}kombi-arizalari/kombi-atesleme-yapmiyor/">Kombi neden ateşleme yapmaz?</a></td></tr>
    <tr><th scope="row">Su basıncı</th><td>Tesisat basıncı düşük ya da basınç sensöründe sorun var.</td><td><a href="${KB_ROOT}kombi-arizalari/kombi-basinc-dusuruyor/">Kombi neden basınç düşürür?</a></td></tr>
    <tr><th scope="row">Aşırı ısınma</th><td>Su dolaşmıyor ya da limit termostat devreye girdi.</td><td><a href="${KB_ROOT}kombi-arizalari/kombi-asiri-isiniyor/">Kombi neden aşırı ısınır?</a></td></tr>
    <tr><th scope="row">Fan / baca</th><td>Atık gaz atımında veya hava beslemesinde sorun var.</td><td><a href="${KB_ROOT}kombi-parcalari/fan-motoru/">Fan motoru</a></td></tr>
    <tr><th scope="row">Sensör</th><td>Sıcaklık ya da basınç sensöründen anlamsız değer geliyor.</td><td><a href="${KB_ROOT}kombi-parcalari/ntc-sensoru/">NTC sensörü</a></td></tr>
    <tr><th scope="row">Elektronik</th><td>Kart, bellek veya iletişim hatası.</td><td><a href="${KB_ROOT}kombi-parcalari/elektronik-ana-kart/">Elektronik ana kart</a></td></tr>
  </tbody></table></div>
  <aside class="note note--guvenli"><p class="note__title">Ne yapmalısınız?</p><ul class="checklist"><li>${BASINC_NOTU}</li><li>Ekranda hangi kod olursa olsun kombiye kendiniz müdahale etmeyin.</li><li>Servis kaydı açın ya da bize WhatsApp’tan ulaşın; ekibimiz gelsin, kombinize baksın.</li></ul></aside>
</div>`;

// ---------------------------------------------------------------------------
// Marka rehberi
export function brandGuidePage(g) {
  const codes = codeBrands.find((b) => b.slug === g.codeSlug || b.slug === g.slug);
  const { html: bodyHtml, headings } = markdown(g.body || '');
  const blocks = html`${brandSideCard(g.slug)}${independentNote()}${bodyHtml}
  <h2 id="hata-kodlari">${esc(g.name)} hata kodları</h2>
  ${codes?.verified ? html`<p>${esc(g.name)} için ${countCodes(codes)} kodu, üreticinin belgelerindeki model kapsamıyla birlikte listeledik.</p><p><a class="btn btn--navy btn--wrap" href="${CODES_ROOT}${codes.slug}/"><span>${(() => { const L = BRANDS.find((x) => x.slug === codes.slug); return L ? brandNameHtml(L) : esc(g.name); })()} hata kodları tablosu</span>${icon('chev-r', 'ico ico--sm')}</a></p>` : html`<p>${esc(g.name)} için doğrulanmış bir Türkçe kod tablosuna henüz ulaşamadık; bu nedenle kod listesi yayımlamıyoruz. <a href="${CODES_ROOT}${g.slug}/">Kodun nasıl yorumlanacağını anlatan rehber</a> sayfasına bakabilirsiniz.</p>`}
  <h2 id="bakim">Bakım ve kullanım</h2>
  <p>Marka fark etmeksizin kombilerin ısıtma sezonu öncesi yılda bir kez bakımdan geçirilmesi, basıncın düzenli izlenmesi ve yoğuşmalı modellerde yoğuşma giderinin açık tutulması önerilir. Garanti süresi devam eden cihazlarda bakım şartları için garanti belgesine bakılmalıdır.</p>
  <ul class="pill-links"><li><a href="${KB_ROOT}kombi-bakimi/kombi-bakimi-nasil-yapilir/">Kombi bakımı nasıl yapılır?</a></li><li><a href="${KB_ROOT}kombi-kullanimi/kombi-basinci-nasil-ayarlanir/">Basınç nasıl ayarlanır?</a></li><li><a href="${KB_ROOT}kombi-kullanimi/kombi-ekranindaki-semboller/">Ekrandaki semboller</a></li></ul>
  <h2 id="ariza-belirtileri">Sık görülen arıza belirtileri</h2>
  <ul class="pill-links">${resolve(['kombi-arizalari/kombi-sicak-su-vermiyor', 'kombi-arizalari/kombi-petekleri-isitmiyor', 'kombi-arizalari/kombi-basinc-dusuruyor', 'kombi-arizalari/kombi-atesleme-yapmiyor', 'kombi-arizalari/kombi-ses-yapiyor']).map((a) => html`<li><a href="${a.path}">${esc(a.title)}</a></li>`)}</ul>`;
  return articleShell({ ...g, faq: g.faq }, {
    toc: [...headings, { id: 'hata-kodlari', text: 'Hata kodları' }, { id: 'bakim', text: 'Bakım ve kullanım' }, { id: 'ariza-belirtileri', text: 'Arıza belirtileri' }, ...(g.faq?.length ? [{ id: 'sss', text: 'Sık sorulan sorular' }] : [])],
    mainHtml: blocks,
    after: section({ cls: 'section--alt', title: 'Diğer markalar', headId: 'diger-markalar', body: html`<ul class="chips">${kb.byCat['kombi-markalari'].items.filter((x) => x !== g).map((x) => html`<li><a class="chip" href="${x.path}">${esc(x.name)}</a></li>`)}</ul>` }),
  });
}

// ---------------------------------------------------------------------------
// Teknik sözlük
export function glossaryPage(cat) {
  const terms = cat.terms;
  const letters = [...new Set(terms.map((t) => t.term[0].toLocaleUpperCase('tr')))];
  const crumbs = [HOME, KB, { name: cat.name, path: cat.path }];
  const tid = (t) => 'terim-' + t.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const body = html`${pageHero({ crumbs, h1: 'Kombi teknik sözlüğü', lead: esc(cat.lead), extra: searchBox({ id: 'sozluk-ara', scope: 'sozluk', placeholder: 'Terim arayın: by-pass, NTC, modülasyon…' }) })}
<div class="wrap section">
  <nav class="az" aria-label="Harf dizini">${letters.map((l) => html`<a href="#harf-${l}">${l}</a>`)}</nav>
  ${letters.map((l) => html`<section class="gloss" aria-labelledby="harf-${l}"><h2 id="harf-${l}" class="gloss__letter">${l}</h2><dl>${terms.filter((t) => t.term[0].toLocaleUpperCase('tr') === l).map((t) => html`<div class="gloss__item" id="${tid(t.term)}" data-term><dt>${t.slug ? html`<a href="${termPath(t)}">${esc(t.term)}</a>` : esc(t.term)}${t.en ? html` <span lang="en">(${esc(t.en)})</span>` : ''}</dt><dd>${md(t.def)}${t.slug || t.link ? html`<p>${t.slug ? html`<a class="link-strong" href="${termPath(t)}">${esc(t.term)} nedir?${icon('chev-r', 'ico ico--sm')}</a>` : ''}${t.slug && t.link ? ' · ' : ''}${t.link ? html`<a class="link-strong" href="${t.link}">${t.slug ? 'İlgili konu' : 'Ayrıntılı bilgi'}${icon('chev-r', 'ico ico--sm')}</a>` : ''}</p>` : ''}</dd></div>`)}</dl></section>`)}
</div>
${finalCta()}`;
  return page({
    path: cat.path,
    title: 'Kombi Teknik Sözlüğü: Terimler ve Anlamları | Kombi 7/24 Ankara',
    description: cat.description,
    body,
    crumbs,
    pageType: 'kb-glossary',
    schema: [{ '@type': 'DefinedTermSet', '@id': abs(cat.path) + '#terms', name: 'Kombi teknik sözlüğü', hasDefinedTerm: terms.map((t) => ({ '@type': 'DefinedTerm', name: t.term, description: stripTags(md(t.def)), url: t.slug ? abs(termPath(t)) : abs(cat.path) + '#' + tid(t.term) })) }],
  });
}

// Sözlük terim sayfası: kısa tanım kutusu + açıklama + ilgili parça/arıza/konu bağlantıları
const termPath = (t) => `${kb.byCat['teknik-sozluk'].path}${t.slug}/`;
export function termPage(t) {
  const { html: bodyHtml, headings } = markdown(t.body || '');
  const related = resolve(t.related);
  const parts = resolve((t.parts || []).map((s) => `kombi-parcalari/${s}`));
  const faults = resolve((t.faults || []).map((s) => `kombi-arizalari/${s}`));
  const deep = t.deep ? kb.all.find((x) => x.path === t.deep) || null : null;
  const cat = kb.byCat['teknik-sozluk'];
  const near = cat.items.filter((x) => x !== t && !related.includes(x));
  const i = cat.items.indexOf(t);
  const neighbours = [cat.items[i - 1], cat.items[i + 1]].filter(Boolean);
  const box = html`<aside class="note note--bilgi term-def"><p class="note__title">Kısaca</p><p><dfn>${esc(t.term)}</dfn>${t.en ? html` <span lang="en">(${esc(t.en)})</span>` : ''}: ${stripTags(md(t.def))}</p></aside>`;
  const deepLink = t.deep ? html`<p class="term-deep">${icon('book', 'ico ico--sm')}Konunun ayrıntısı: <a class="link-strong" href="${t.deep}">${esc(deep ? deep.title : 'bilgi merkezindeki ilgili sayfa')}</a></p>` : '';
  return articleShell(t, {
    lead: t.lead || t.description,
    toc: headings,
    mainHtml: html`${box}${bodyHtml}${deepLink}${t.safety ? safetyNote() : ''}`,
    aside: html`${relatedLinks('İlgili parçalar', parts)}${relatedLinks('İlgili arızalar', faults)}${relatedLinks('Sözlükte yakın terimler', neighbours)}`,
    after: relatedSection('İlgili içerikler', (related.length ? related : near.slice(0, 4)).slice(0, 8), 'ilgili-icerik'),
    schema: [{ '@type': 'DefinedTerm', '@id': abs(t.path) + '#terim', name: t.term, description: stripTags(md(t.def)), inDefinedTermSet: abs(cat.path) + '#terms', url: abs(t.path) }],
  });
}

// Şema dosyaları (build sırasında /images/sema/ altına yazılır)
export function diagramFiles(boilerDiagram) {
  const files = { 'genel-numarali': boilerDiagram({ numbered: true }), 'genel': boilerDiagram({}), 'mod-isitma': boilerDiagram({ mode: 'isitma' }), 'mod-sicak-su': boilerDiagram({ mode: 'sicak-su' }) };
  for (const a of kb.all) {
    if (a.diagramSpec) files[a.diagram] = boilerDiagram(a.diagramSpec);
    if (a.cat === 'kombi-parcalari' && a.diagramSpec) files[a.slug + '-yakin'] = boilerDiagram({ ...a.diagramSpec, zoom: true });
  }
  for (const c of kb.categories) if (c.diagramSpec) files[c.diagram] = boilerDiagram(c.diagramSpec);
  return files;
}

export { diagramParts };

// ---------------------------------------------------------------------------
// "Ekiplerimiz gelsin baksın": her kodun altında WhatsApp ara → WhatsApp yaz → Servis kaydı yönlendirmesi
const codeWaMsg = (b, c) => waMsgFor(`${b.name} kombim ${c.code} hata kodu veriyor (${c.meaning}).`);
const codeFormHref = (b, c, model) => `/servis-kaydi/?hizmet=${encodeURIComponent('Kombi Arıza Tespiti')}&marka=${encodeURIComponent(b.name)}${model ? `&model=${encodeURIComponent(model.slice(0, 60))}` : ''}&konu=${encodeURIComponent(`${b.name} ${c.code} hata kodu`)}#servis-formu`;
const codeFixStrip = (b, c, cp, model) => html`<div class="codefix"><p class="codefix__t">Kod tekrar ediyorsa <strong>ekiplerimiz gelsin baksın</strong></p><div class="codefix__btns">
<a class="codefix__btn codefix__btn--call" href="${waAraHref}" target="_blank" rel="noopener" data-track="whatsapp_call_click" data-loc="kod-satir" title="${waAraIpucu}">${waIkon('ara')}<span>WhatsApp’tan ara</span></a>
<a class="codefix__btn codefix__btn--wa" href="${waHref(codeWaMsg(b, c))}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="kod-satir">${waIkon('yaz')}<span>WhatsApp’tan yaz</span></a>
<a class="codefix__btn codefix__btn--form" href="${codeFormHref(b, c, model)}" data-track="form_cta_click" data-loc="kod-satir">${icon('form', 'ico ico--sm')}<span>Servis kaydı</span></a>
</div><a class="codefix__more" href="${cp}">${esc(c.code)} ayrıntıları${icon('chev-r', 'ico ico--sm')}</a></div>`;


// Tek hata kodu sayfası
export function codePage(x) {
  const { b, g, c, path, scope } = x;
  const brandPathCodes = `${CODES_ROOT}${b.slug}/`;
  const crumbs = [HOME, CODES, { name: `${b.name} hata kodları`, path: brandPathCodes }, { name: c.code, path }];
  const part = articleByKey[`kombi-parcalari/${c.part}`];
  const faults = (part?.faults || []).map((f) => articleByKey[`kombi-arizalari/${f}`]).filter(Boolean).slice(0, 4);
  const same = allCodes.filter((o) => o.b.slug !== b.slug && normCode(o.c.code) === normCode(c.code));
  const groupCodes = allCodes.filter((o) => o.b === b && o.g === g);
  const k = groupCodes.findIndex((o) => o.c === c);
  const prev = groupCodes[k - 1];
  const next = groupCodes[k + 1];
  const samePart = allCodes.filter((o) => o.b === b && o.c.part === c.part && o.c !== c).slice(0, 10);
  const waMsg = codeWaMsg(b, c);
  const formHref = codeFormHref(b, c, '');
  const label = `${b.name} ${c.code}`;
  const body = html`${kodCubugu(b.slug)}${pageHero({
    crumbs,
    h1: `${esc(label)} hata kodu`,
    lead: c.anlamlar ? html`Bu kod ${esc(b.name)} kombilerde cihaz serisine göre şu durumlardan birini gösterir: <strong>${esc(c.anlamlar.join(' ya da '))}.</strong> Kesin anlam için cihazınızın kılavuzunu esas alın.` : html`<strong>${esc(c.meaning)}.</strong> Bu, kodun ${esc(b.name)} kombilerdeki genel anlamıdır ve üreticinin yayımladığı belgelere dayanır; kesin anlam için cihazınızın kılavuzunu esas alın.`,
    extra: html`<div class="eylemler eylemler--kod">${ikili({ msg: waMsg, loc: 'kod-hero' })}</div>`,
    media: html`<div class="codecard" aria-hidden="true"><span class="codecard__brand">${esc(b.name)}</span><span class="codecard__code">${esc(c.code)}</span><span class="codecard__scope">Genel hata kodu</span></div>`,
  })}
${independentBox()}
<div class="wrap section">
  <ol class="codeflow" aria-label="${esc(label)} için adım adım yönlendirme">
    <li class="codeflow__step codeflow__step--ariza">${flowArt('kod-ariza')}<span class="codeflow__k">${icon('alert', 'ico ico--sm')}Arıza</span><h2>Kombi ${esc(c.code)} gösteriyorsa</h2><p>${esc(c.meaning)}.</p></li>
    <li class="codeflow__step codeflow__step--sebep">${flowArt('kod-sebep')}<span class="codeflow__k">${icon('search', 'ico ico--sm')}Sebebi</span><h2>Olası nedenler</h2><p>${esc(c.causes)}.</p></li>
    <li class="codeflow__step codeflow__step--siz">${flowArt('kod-siz')}<span class="codeflow__k">${icon('check', 'ico ico--sm')}Siz ne yapmalısınız?</span><h2>Müdahale etmeyin</h2><p>${esc(c.user)}</p></li>
    <li class="codeflow__step codeflow__step--biz">${flowArt('kod-biz')}<span class="codeflow__k">${icon('wrench', 'ico ico--sm')}Çözüm</span><h2>Ekiplerimiz gelsin baksın</h2><p>Kodun sebebi cihazın içinde ölçüm ve kontrolle bulunur. Teknisyenimiz arızayı yerinde ölçümle tespit eder; ücret kombi görüldükten ve arıza tespiti yapıldıktan sonra, işlemden önce bildirilir.</p>
      <div class="codeflow__btns">
        ${ikili({ msg: waMsg, loc: 'kod-cozum' })}
        ${formKart({ href: formHref, loc: 'kod-cozum' })}
      </div></li>
  </ol>
</div>
${part ? section({ cls: 'section--alt', title: `İlgili parça: ${part.name}`, headId: 'ilgili-parca', body: html`<div class="codepart">
  <div class="prose"><p>${esc(part.task)}</p>${part.checks?.length ? html`<h3>Ekibimiz yerinde neleri kontrol eder?</h3>${list(part.checks)}` : ''}
  <p><a class="link-strong" href="${part.path}">${esc(part.title)}${icon('chev-r', 'ico ico--sm')}</a></p></div>
  ${part.symptoms?.length ? html`<aside class="codepart__aside"><p class="codepart__t">Bu parçada sorun olduğunda sık görülen belirtiler</p>${list(part.symptoms.slice(0, 5))}</aside>` : ''}
</div>` }) : ''}
${faults.length ? section({ title: 'Benzer belirtiler için rehberler', headId: 'belirtiler', body: html`<ul class="kcards kcards--4">${faults.map((a) => kbCard(a))}</ul>` }) : ''}
${same.length ? section({ cls: faults.length ? 'section--alt' : '', title: `${c.code} kodu diğer markalarda`, headId: 'diger-markalar-kod', body: html`<p class="section__intro">Aynı kod farklı markalarda bambaşka bir arızayı gösterebilir. Kombinizin markasını kontrol edin.</p><div class="table-wrap"><table class="codes-mini"><thead><tr><th scope="col">Marka</th><th scope="col">Genel anlamı</th></tr></thead><tbody>${same.map((o) => html`<tr><th scope="row"><a href="${o.path}">${esc(o.b.name)} ${esc(o.c.code)}</a></th><td>${esc(o.c.meaning)}</td></tr>`)}</tbody></table></div>` }) : ''}
<div class="wrap section codenav">
  ${samePart.length ? html`<h2 class="kb-cat__group">Aynı parçayla ilgili diğer ${esc(b.name)} kodları</h2><ul class="chips">${samePart.map((o) => html`<li><a class="chip" href="${o.path}"><strong>${esc(o.c.code)}</strong>&nbsp;${esc(o.c.meaning.length > 48 ? o.c.meaning.slice(0, 46) + '…' : o.c.meaning)}</a></li>`)}</ul>` : ''}
  <nav class="codenav__pn" aria-label="Önceki ve sonraki kod">
    ${prev ? html`<a class="codenav__a" href="${prev.path}" rel="prev"><small>Önceki kod</small><strong>${esc(prev.c.code)}</strong></a>` : '<span></span>'}
    <a class="codenav__a codenav__a--all" href="${brandPathCodes}"><small>Tüm tablo</small><strong>${esc(b.name)} hata kodları</strong></a>
    ${next ? html`<a class="codenav__a codenav__a--next" href="${next.path}" rel="next"><small>Sonraki kod</small><strong>${esc(next.c.code)}</strong></a>` : '<span></span>'}
  </nav>
  <div class="prose prose--wide"><aside class="note note--bilgi"><p class="note__title">Su basıncı hakkında</p><p>${BASINC_NOTU} Ekranda ${esc(c.code)} ya da başka bir kod varsa, basınç ne olursa olsun servis kaydı açın; ekibimiz gelsin, kombinize baksın.</p></aside>${safetyNote()}</div>
</div>
${finalCta({ waMsg, formHref, title: `${esc(b.name)} kombiniz ${esc(c.code)} mı gösteriyor?`, text: 'Kodu ve kombinizin markasını iletin; ekiplerimiz gelip baksın. Arızayı yerinde tespit eder, ücreti işlemden önce bildiririz.' })}`;
  const desc = `${label} hata kodu: ${c.meaning}. Olası nedenler ve ne yapmanız gerektiği: ekibimiz gelsin, kombinize baksın.`;
  return page({
    path,
    title: `${label} Hata Kodu: Anlamı, Nedeni, Çözümü | Kombi 7/24`,
    description: desc.length > 170 ? desc.slice(0, 166).replace(/\s+\S*$/, '') + '…' : desc,
    body,
    crumbs,
    waMsg,
    pageType: 'code',
    pageKey: `${b.slug}-${normCode(c.code)}`,
    schema: [{ '@type': 'TechArticle', '@id': abs(path) + '#article', headline: `${label} hata kodu`, about: `${b.name} kombi`, inLanguage: 'tr-TR', dateModified: kb.updated, author: { '@id': businessId }, publisher: { '@id': businessId }, citation: b.sources.map((s) => s.url) }],
  });
}

// ---------------------------------------------------------------------------
// Model bazlı arıza kodu tabloları (servis derlemesi; doğrulanmış tablolara karışmaz)
const LED_YANAR = new Set(['●', '0', '+', 'SABİT', 'AÇIK']);
const LED_YANIP = new Set(['☼', 'YAN SÖN', 'HIZLI YAN SÖN']);
const LED_DEGER = new Set([...LED_YANAR, ...LED_YANIP, 'O', '-', 'KAPALI', '—', '']);
const mSatir1 = (m) => m.satirlar.filter((r) => r[0] !== '§').length;
const mSatir = (m) => (m.kodlar?.length || mSatir1(m));
const mAd = (m) => (m.model === m.marka ? m.marka : `${m.marka} ${m.model}`);
const TR_MARKA = new Set(['alarko', 'arcelik', 'baykan', 'baymak', 'demirdokum', 'dizayn', 'maktek', 'sanica', 'susler', 'termodinamik', 'termoteknik', 'termostar', 'altus', 'silver', 'emko', 'etna', 'copa', 'hexel']);
const markaH = (slug, name) => (TR_MARKA.has(slug) ? esc(name) : html`<span lang="en">${esc(name)}</span>`);
const mAdH = (m) => (m.model === m.marka ? markaH(m.markaSlug, m.marka) : html`${markaH(m.markaSlug, m.marka)} <span lang="en">${esc(m.model)}</span>`);
const mDurum = (v) => (v === '—' ? ['yok', 'Okunamadı'] : LED_YANIP.has(v) ? ['yanip', v === 'HIZLI YAN SÖN' ? 'Hızlı yanıp sönüyor' : 'Yanıp sönüyor'] : LED_YANAR.has(v) ? ['yanik', 'Yanıyor'] : ['sonuk', 'Sönük']);
const ledHucre = (v, h) => { const [k, t] = mDurum(v); return html`<td class="mt-led" data-label="${esc(h)}"><span class="led led--${k}" title="${t}" aria-hidden="true"></span><span class="sr-only">${esc(h)}: ${t}</span><span class="mt-led__h" aria-hidden="true">${esc(h)}</span></td>`; };
const modelFormHref = (m, kod) => `/servis-kaydi/?hizmet=${encodeURIComponent('Kombi Arıza Tespiti')}&marka=${encodeURIComponent(m.marka)}&model=${encodeURIComponent(m.model.slice(0, 60))}&konu=${encodeURIComponent(kod ? `${mAd(m)} ${kod} hata kodu` : `${mAd(m)} arıza kodu`)}#servis-formu`;

const modelTablo = (m) => {
  const H = m.basliklar;
  const led = H.map((h, i) => m.tur === 'gosterge' && m.satirlar.every((r) => r[0] === '§' || LED_DEGER.has(String(r[i] ?? '').trim())));
  const ilkMetin = led.findIndex((x) => !x);
  return html`<div class="codes-wrap"><table class="codes codes--model${m.tur === 'gosterge' ? ' codes--led' : H.length === 2 ? ' codes--iki' : ''}" data-codes><caption class="sr-only">${esc(mAd(m))} arıza kodları</caption><thead><tr>${H.map((h) => html`<th scope="col">${esc(h)}</th>`)}</tr></thead><tbody>${m.satirlar.map((r) => {
    if (r[0] === '§') return html`<tr class="mt-grup"><th colspan="${H.length}" scope="colgroup">${esc(r[1])}</th></tr>`;
    return html`<tr>${H.map((h, i) => {
      const v = String(r[i] ?? '').trim();
      if (led[i]) return ledHucre(v, h);
      if (m.tur === 'kod' && i === 0) return html`<th scope="row" data-label="${esc(h)}"><span class="code-pill">${esc(v || '—')}</span></th>`;
      if (m.tur === 'gosterge' && i === ilkMetin) return html`<th scope="row" class="mt-ad" data-label="${esc(h)}">${esc(v || '—')}</th>`;
      return html`<td data-label="${esc(h)}">${esc(v || '—')}</td>`;
    })}</tr>`;
  })}</tbody></table></div>`;
};

const parcaLink = (p) => { const a = p[0] && articleByKey[`kombi-parcalari/${p[0]}`]; return a ? html`<a class="mt-parca" href="${a.path}">${esc(p[1])}</a>` : html`<span class="mt-parca">${esc(p[1])}</span>`; };
// Birleşik kod tablosu: kod | anlam + tür + açıklama + kontrol edilen parçalar
const kodTablo = (m) => html`<div class="codes-wrap"><table class="codes codes--model codes--rehber" data-codes><caption class="sr-only">${esc(mAd(m))} arıza kodları, anlamları ve açıklamaları</caption><thead><tr><th scope="col">Kod</th><th scope="col">Anlamı, açıklaması ve çözümü</th></tr></thead><tbody>${m.kodlar.map((r) => html`<tr data-tur="${r.tur}"><th scope="row" data-label="Kod"><span class="code-pill${r.kod.length > 9 ? ' code-pill--uzun' : ''}">${esc(r.kod)}</span></th><td class="kt-hucre"><p class="kt-anlam"><span class="mt-tur mt-tur--${r.tur}">${esc(REHBER_TURLER[r.tur] || 'Diğer')}</span><strong>${esc(r.anlam)}</strong></p><div class="kt-blok"><p class="kt-blok__t">Ne anlama gelir?</p><p class="kt-aciklama">${esc(r.ne)}</p></div><div class="kt-blok kt-blok--cozum"><p class="kt-blok__t">${icon('check', 'ico ico--sm')}Nasıl düzeltilir?${r.cozumGenel ? html`<span class="kt-genel">genel öneri</span>` : ''}</p><p class="kt-aciklama">${esc(r.cozum)}</p></div>${r.parca.length ? html`<p class="kt-parca"><span class="kt-parca__t">Kontrol edilen parçalar</span><span class="mt-parcalar">${r.parca.map(parcaLink)}</span></p>` : ''}</td></tr>`)}</tbody></table></div>`;
// Marka logosu; logosu olmayan markada yazı işareti
export const markaLogo = (slug, name, { eager = false } = {}) => {
  const b = BRANDS.find((x) => x.slug === slug);
  if (b?.logo) return brandLogo(b, { eager });
  return html`<span class="wordmark wordmark--${slug}" role="img" aria-label="${esc(name)}">${markaH(slug, name)}</span>`;
};
const modelGorsel = (m, g, i, { eager = false } = {}) => html`<img src="${g.src}" width="${g.w}" height="${g.h}" alt="${esc(mAd(m))} kombi ${i ? `görseli ${i + 1}` : 'kontrol paneli'}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
const modelHeroMedya = (m) => (m.gorseller.length ? html`<figure class="mfoto"><div class="mfoto__cerceve">${modelGorsel(m, m.gorseller[0], 0, { eager: true })}</div><figcaption><span class="mfoto__logo">${markaLogo(m.markaSlug, m.marka, { eager: true })}</span><span>${esc(m.model === m.marka ? m.marka : m.model)}</span></figcaption></figure>` : '');
const modelGaleri = (m) => (m.gorseller.length > 1 ? html`<section class="mgaleri" aria-labelledby="gorseller"><h2 class="kb-cat__group" id="gorseller">${mAdH(m)} görselleri</h2><ul class="mgaleri__l">${m.gorseller.map((g, i) => html`<li><figure>${modelGorsel(m, g, i)}</figure></li>`)}</ul></section>` : '');
const turFiltre = (m) => {
  const say = {};
  for (const r of m.kodlar) say[r.tur] = (say[r.tur] || 0) + 1;
  const turler = Object.keys(REHBER_TURLER).filter((t) => say[t]);
  if (turler.length < 2) return '';
  return html`<div class="mt-filtre" role="group" aria-label="Arıza türüne göre süz" data-tur-filtre><button type="button" class="mt-filtre__b" aria-pressed="true" data-tur="">Tümü <span>${m.kodlar.length}</span></button>${turler.map((t) => html`<button type="button" class="mt-filtre__b mt-filtre__b--${t}" aria-pressed="false" data-tur="${t}">${esc(REHBER_TURLER[t])} <span>${say[t]}</span></button>`)}</div>`;
};
// Hata kodları çubuğu: tüm kod sayfalarında markalar arasında hızlı geçiş
export const kodCubugu = (aktif) => html`<nav class="kodcubuk" aria-label="Hata kodu markaları"><div class="wrap kodcubuk__ic"><a class="kodcubuk__ana${aktif ? '' : ' is-aktif'}" href="${CODES_ROOT}">${icon('alert', 'ico ico--sm')}<span>Hata kodları</span></a><ul class="kodcubuk__l">${modelMarkalari.map((b) => html`<li><a href="${CODES_ROOT}${b.slug}/"${b.slug === aktif ? ' aria-current="true" class="is-aktif"' : ''}>${esc(b.name)}</a></li>`)}<li><a href="${SOFBEN_ROOT}">Şofben kodları</a></li></ul></div></nav>`;

const ledLejant = () => html`<ul class="mt-lejant" aria-label="Işık işaretleri"><li><span class="led led--yanik" aria-hidden="true"></span>Yanıyor</li><li><span class="led led--yanip" aria-hidden="true"></span>Yanıp sönüyor</li><li><span class="led led--sonuk" aria-hidden="true"></span>Sönük</li><li><span class="led led--yok" aria-hidden="true"></span>Kaynakta okunamadı</li></ul>`;

const modelKartlari = (b, { haric } = {}) => html`<ul class="mcards">${b.modeller.filter((m) => m !== haric).map((m) => html`<li><a class="mcard${m.gorseller.length ? ' mcard--foto' : ''}" href="${m.path}">${m.gorseller.length ? html`<img class="mcard__foto" src="${m.gorseller[0].src}" width="${m.gorseller[0].w}" height="${m.gorseller[0].h}" alt="" loading="lazy" decoding="async">` : ''}<span class="mcard__ad">${esc(m.model === m.marka ? `${m.marka} (genel)` : m.model)}</span><span class="mcard__n">${mSatir(m)} ${m.tur === 'gosterge' && !m.kodlar.length ? 'ışık durumu' : 'kod'}${m.rehber ? ', açıklamalı' : ''}</span>${icon('chev-r', 'ico ico--sm')}</a></li>`)}</ul>`;

// Marka sayfasına eklenen "model bazında" bölümü
export const modelBolumu = (slug, { baslik = true } = {}) => {
  const b = modelMarkasi[slug];
  if (!b) return '';
  return html`<section class="mt-bolum" aria-labelledby="model-tablolari">
  ${baslik ? html`<h2 class="kb-cat__group" id="model-tablolari">${esc(b.name)} modellerine göre arıza kodları</h2>` : html`<h2 class="sr-only" id="model-tablolari">${esc(b.name)} modelleri</h2>`}
  <p class="mt-bolum__not">Modelinizi seçin; o modelin kodları, anlamları ve açıklamaları açılır.</p>
  ${modelKartlari(b)}
</section>`;
};

const markaKartiMedya = (slug, name, alt) => (BRANDS.some((x) => x.slug === slug) ? brandSideCard(slug) : html`<div class="brandhero brandhero--sm"><span class="brandhero__logo">${markaLogo(slug, name, { eager: true })}</span><small class="brandhero__note">${esc(alt)} · arıza kodları, anlamları ve açıklamaları</small></div>`);

// Sitede genel kod tablosu olmayan markalar için marka sayfası (yalnızca model listesi)
export function modelMarkaPage(b) {
  const path = `${CODES_ROOT}${b.slug}/`;
  const crumbs = [HOME, CODES, { name: `${b.name} hata kodları`, path }];
  const waMsg = waMsgFor(`${b.name} kombim hata kodu veriyor.`);
  const body = html`${kodCubugu(b.slug)}${pageHero({
    crumbs,
    h1: html`${markaH(b.slug, b.name)} kombi arıza kodları`,
    lead: `${esc(b.name)} kombiler için ${b.modeller.length > 1 ? `${b.modeller.length} modelin` : 'markanın'} arıza kodu tablosu. Modelinizi seçin; ekrandaki kodun anlamını ve nasıl düzeltildiğini görün. Kombinize kendiniz müdahale etmeyin; servis kaydı açın, ekibimiz gelsin, kombinize baksın.`,
    media: markaKartiMedya(b.slug, b.name, b.modeller.length > 1 ? `${b.modeller.length} model` : `${mSatir(b.modeller[0])} kayıt`),
  })}
${independentBox()}
<div class="wrap section">
  ${modelBolumu(b.slug, { baslik: false })}
  <div class="prose prose--wide">${safetyNote()}</div>
</div>
${section({ cls: 'section--alt', title: 'Diğer markalar', headId: 'diger-markalar', body: tumModelMarkalari() })}
${finalCta({ waMsg, formHref: formHrefFor('Kombi Arıza Tespiti', `${b.name} hata kodu`), title: `${b.name} kombiniz hata mı veriyor?`, text: 'Kodu ve modeli iletin; arızayı yerinde tespit edip işlemden önce bilgi verelim.' })}`;
  return page({
    path,
    title: `${b.name} Kombi Arıza Kodları: Modellere Göre | Kombi 7/24 Ankara`,
    description: `${b.name} kombi arıza kodları model model: ${b.modeller.map((m) => m.model).slice(0, 4).join(', ')}. Kodun anlamı ve ne yapmanız gerektiği.`,
    body,
    crumbs,
    waMsg,
    pageType: 'codes',
    pageKey: b.slug,
  });
}

// Hata kodları merkezinde: tüm markalar ve model sayıları
export const tumModelMarkalari = () => html`<ul class="brandchips">${modelMarkalari.map((b) => html`<li><a class="brandchip brandchip--logo" href="${CODES_ROOT}${b.slug}/"><span class="brandchip__logo">${markaLogo(b.slug, b.name)}</span><strong>${markaH(b.slug, b.name)}</strong><span>${b.modeller.length} model · ${b.modeller.reduce((t, m) => t + mSatir(m), 0)} kod</span></a></li>`)}</ul>`;

export function modelPage(m) {
  const sf = !!m.sofben;
  const cihaz = sf ? 'şofben' : 'kombi';
  const cihazlar = sf ? 'şofbenlerde' : 'kombilerde';
  const cihaziniz = sf ? 'Şofbeninize' : 'Kombinize';
  const b = sf ? sofbenMarkasi[m.markaSlug] : modelMarkasi[m.markaSlug];
  const brandCodes = sf ? `${SOFBEN_ROOT}${m.markaSlug}/` : `${CODES_ROOT}${m.markaSlug}/`;
  const ad = mAd(m);
  const crumbs = sf
    ? [HOME, SOFBEN, ...(m.sofbenTek ? [] : [{ name: `${m.marka} şofben`, path: brandCodes }]), { name: m.sofbenTek ? `${m.marka} şofben` : m.model === m.marka ? 'Genel kod tablosu' : m.model, path: m.path }]
    : [HOME, CODES, { name: `${m.marka} hata kodları`, path: brandCodes }, { name: m.model === m.marka ? 'Arıza kodu tablosu' : m.model, path: m.path }];
  const waMsg = waMsgFor(`${ad} ${cihaz}im arıza kodu veriyor.`);
  const formHref = sf ? formHrefFor('Kombi Arıza Tespiti', `${ad} şofben arıza kodu`) : modelFormHref(m);
  const n = mSatir(m);
  const genel = !sf && codeBrands.find((x) => x.slug === m.markaSlug && x.verified);
  const body = html`${sf ? sofbenCubugu(m.markaSlug) : kodCubugu(m.markaSlug)}${pageHero({
    crumbs,
    h1: sf ? html`${mAdH(m)} şofben arıza kodları` : html`${mAdH(m)} arıza kodları`,
    lead: (m.tip ? `Cihaz tipi: ${esc(m.tip)}. ` : '') + (m.rehber ? `${esc(ad)} ${cihazlar} ekranda görülen ${n} arıza kodunun anlamı, açıklaması ve kontrol edilen parçalar. ${cihaziniz} kendiniz müdahale etmeyin; servis kaydı açın, ekibimiz gelsin, ${cihaz}inize baksın.` : m.tur === 'gosterge'
      ? `${esc(ad)} kombilerde arıza, ekrandaki ışıkların yanma biçimiyle gösterilir. Tabloda ${n} ışık durumunun anlamını bulun. Kombinize kendiniz müdahale etmeyin; servis kaydı açın, ekibimiz gelsin, ${cihaz}inize baksın.`
      : `${esc(ad)} ${cihazlar} ekranda görülen ${n} arıza kodunun anlamı. Kodu tabloda bulun; ${cihaziniz.toLowerCase()} kendiniz müdahale etmeyin. Servis kaydı açın, ekibimiz gelsin, ${cihaz}inize baksın.`),
    extra: searchBox({ id: 'kod-filtre', scope: 'tablo', placeholder: m.tur === 'gosterge' && !m.kodlar.length ? 'Arıza yazın: sensör, fan…' : 'Kodu ya da arızayı yazın' }),
    media: modelHeroMedya(m) || (sf ? html`<div class="brandhero brandhero--sm"><span class="brandhero__logo">${markaLogo(m.markaSlug, m.marka, { eager: true })}</span><small class="brandhero__note">${esc(m.model === m.marka ? 'Şofben' : `${m.model} şofben`)} · ${n} arıza kodu ve açıklaması</small></div>` : markaKartiMedya(m.markaSlug, m.marka, m.model === m.marka ? `${n} kayıt` : m.model)),
  })}
${independentBox()}
<div class="wrap section">
  ${m.kodlar.length ? html`<div class="kt-bas"><h2 class="kb-cat__group" id="tablo">${mAdH(m)} arıza kodları ve açıklamaları</h2><p class="kt-ozet">${m.kodlar.length} kodun her biri için ne anlama geldiği ve nasıl düzeltildiği. ${sf ? MODEL_KAYNAK_NOTU.replace('Kombinize', 'Şofbeninize').replace('kombinize', 'şofbeninize') : MODEL_KAYNAK_NOTU}</p></div>
  ${turFiltre(m)}
  ${kodTablo(m)}` : ''}
  ${m.tur === 'gosterge' && m.satirlar.length ? html`<h2 class="kb-cat__group"${m.kodlar.length ? ' id="tablo-2"' : ' id="tablo"'}>${mAdH(m)} ışık ve arıza tablosu</h2>
  ${m.kodlar.length ? '' : html`<p class="kt-ozet">${sf ? MODEL_KAYNAK_NOTU.replace('Kombinize', 'Şofbeninize').replace('kombinize', 'şofbeninize') : MODEL_KAYNAK_NOTU}</p>`}
  ${ledLejant()}
  ${modelTablo(m)}` : ''}
  ${m.satirlar.length && m.grup.uyeler.length > 1 ? html`<aside class="mt-ortak"><p class="mt-ortak__t">${icon('info', 'ico ico--sm')}Aynı kod tablosunu kullanan modeller</p><ul class="mt-ortak__l">${m.grup.uyeler.map((u) => (u === m ? html`<li><span aria-current="page">${esc(u.model)}</span></li>` : html`<li><a href="${u.path}">${esc(u.model)}</a></li>`))}</ul></aside>` : ''}
  <p class="muted" data-codes-empty hidden>Aradığınız kod bu tabloda yok. Kodun yazılışını kontrol edin ya da servis kaydı açın.</p>
  <div class="mt-cta"><p class="mt-cta__t">${sf ? 'Şofbeniniz' : 'Kombiniz'} bu kodlardan birini mi gösteriyor? <strong>Ekiplerimiz gelsin baksın.</strong></p><div class="eylemler">${ikili({ msg: waMsg, loc: 'model-tablo' })}${formKart({ href: formHref, loc: 'model-tablo' })}</div></div>
  ${genel ? html`<p><a class="link-strong" href="${brandCodes}#tablo">${esc(m.marka)} genel hata kodu tablosu (üretici kaynaklı)${icon('chev-r', 'ico ico--sm')}</a></p>` : ''}
  ${modelGaleri(m)}
  <div class="prose prose--wide">${safetyNote()}</div>
</div>
${b.modeller.length > 1 ? section({ cls: 'section--alt', title: sf ? `Diğer ${m.marka} şofbenleri` : `Diğer ${m.marka} modelleri`, headId: 'diger-modeller', body: modelKartlari(b, { haric: m }) }) : ''}
${finalCta({ waMsg, formHref, title: html`${mAdH(m)} ${cihaz}iniz arıza mı veriyor?`, text: 'Kodu ve modeli iletin; arızayı yerinde tespit edip ücreti işlemden önce bildirelim.' })}`;
  return page({
    path: m.path,
    title: sf ? `${ad} Şofben${!m.sofbenTek && m.model === m.marka ? ' Genel' : ''} Arıza Kodları | Kombi 7/24 Ankara` : [`${ad} Arıza Kodları ve Anlamları | Kombi 7/24 Ankara`, `${ad} Arıza Kodları | Kombi 7/24 Ankara`, `${ad} Arıza Kodları | Kombi 7/24`].find((t) => t.length <= 75) || `${ad.slice(0, 44).replace(/[\s,]+\S*$/, '')} Arıza Kodları | Kombi 7/24`,
    description: `${ad} ${cihaz} ${m.tur === 'gosterge' && !m.kodlar.length ? 'ışık ve arıza' : 'arıza kodu'} tablosu: ${n} kodun anlamı ve açıklaması. Kendiniz müdahale etmeyin; servis kaydı açın, ekibimiz gelsin, ${cihaz}inize baksın.`.slice(0, 170),
    body,
    crumbs,
    waMsg,
    pageType: 'codes',
    pageKey: sf ? `sofben-${m.markaSlug}` : m.markaSlug,
  });
}
export { modeller, modelMarkalari, sofbenModeller, sofbenMarkalari, SOFBEN_ROOT };

// ---------------------------------------------------------------------------
// Şofben hata kodları: kombiden ayrı bölüm
export const sofbenCubugu = (aktif) => html`<nav class="kodcubuk" aria-label="Şofben markaları"><div class="wrap kodcubuk__ic"><a class="kodcubuk__ana${aktif ? '' : ' is-aktif'}" href="${SOFBEN_ROOT}">${icon('alert', 'ico ico--sm')}<span>Şofben kodları</span></a><ul class="kodcubuk__l">${sofbenMarkalari.map((b) => html`<li><a href="${SOFBEN_ROOT}${b.slug}/"${b.slug === aktif ? ' aria-current="true" class="is-aktif"' : ''}>${esc(b.name)}</a></li>`)}<li><a href="${CODES_ROOT}">Kombi kodları</a></li></ul></div></nav>`;
const sofbenNotu = () => html`<aside class="note note--tehlike"><p class="note__title">Şofbende güvenlik</p><p>Şofben, banyoda ya da mutfakta yanma havasını ortamdan alır; baca bağlantısındaki bir sorun karbonmonoksit zehirlenmesine yol açabilir. Arıza kodu gördüğünüzde şofbeni tekrar tekrar çalıştırmayın, kapağını açmayın. Baş ağrısı, baş dönmesi ya da gaz kokusu fark ederseniz cihazı kapatın, ortamı havalandırın; gaz kokusunda <strong>187 Doğal Gaz Acil</strong>, zehirlenme şüphesinde <strong>112</strong>’yi arayın.</p></aside>`;
const sofbenSay = (b) => b.modeller.reduce((t, m) => t + mSatir(m), 0);
export const sofbenMarkaKartlari = () => html`<ul class="brandchips">${sofbenMarkalari.map((b) => html`<li><a class="brandchip brandchip--logo" href="${b.modeller.length === 1 ? b.modeller[0].path : `${SOFBEN_ROOT}${b.slug}/`}"><span class="brandchip__logo">${markaLogo(b.slug, b.name)}</span><strong>${markaH(b.slug, b.name)}</strong><span>${b.modeller.length > 1 ? `${b.modeller.length} model · ` : ''}${sofbenSay(b)} kod</span></a></li>`)}</ul>`;

export function sofbenHub() {
  const crumbs = [HOME, SOFBEN];
  const waMsg = waMsgFor('Şofbenim ekranda hata kodu veriyor.');
  const toplam = sofbenModeller.reduce((t, m) => t + mSatir(m), 0);
  const body = html`${sofbenCubugu('')}${pageHero({
    crumbs,
    h1: 'Şofben hata kodları ve anlamları',
    lead: `${sofbenMarkalari.length} markanın şofbenlerinde görülen ${toplam} arıza kodunun anlamı ve nasıl düzeltildiği. Markanızı seçin, kodu tabloda bulun. Şofbeninize kendiniz müdahale etmeyin; servis kaydı açın, ekibimiz gelsin, şofbeninize baksın.`,
    media: html`<figure class="phero__fig phero__fig--sahne">${sahneImg('sayfa-hata-kodlari', { loading: 'eager', priority: true })}</figure>`,
  })}
${independentBox()}
<div class="wrap section">
  <h2 class="kb-cat__group" id="sofben-markalari">Markaya göre şofben arıza kodları</h2>
  <p class="muted">Şofbeninizin markasını seçin; kodların anlamı, açıklaması ve kontrol edilen parçalar açılır.</p>
  ${sofbenMarkaKartlari()}
  <div class="prose prose--wide">${sofbenNotu()}</div>
  <p><a class="link-strong" href="${CODES_ROOT}">Kombi hata kodlarına geç${icon('chev-r', 'ico ico--sm')}</a></p>
</div>
${finalCta({ waMsg, formHref: formHrefFor('Kombi Arıza Tespiti', 'Şofben hata kodu'), title: 'Şofbeniniz hata kodu mu veriyor?', text: 'Markayı ve ekrandaki kodu iletin; arızayı yerinde tespit edip ücreti işlemden önce bildirelim.' })}`;
  return page({
    path: SOFBEN_ROOT,
    title: 'Şofben Hata Kodları: Markalara Göre Anlamları | Kombi 7/24 Ankara',
    description: `${sofbenMarkalari.map((b) => b.name).slice(0, 6).join(', ')} ve diğer markaların şofben hata kodları: ${toplam} kodun anlamı ve nasıl düzeltildiği. Kendiniz müdahale etmeyin; servis kaydı açın.`.slice(0, 170),
    body,
    crumbs,
    waMsg,
    pageType: 'codes-hub',
  });
}

export function sofbenMarkaPage(b) {
  const path = `${SOFBEN_ROOT}${b.slug}/`;
  const crumbs = [HOME, SOFBEN, { name: `${b.name} şofben`, path }];
  const waMsg = waMsgFor(`${b.name} şofbenim hata kodu veriyor.`);
  const body = html`${sofbenCubugu(b.slug)}${pageHero({
    crumbs,
    h1: html`${markaH(b.slug, b.name)} şofben arıza kodları`,
    lead: `${esc(b.name)} şofbenler için ${b.modeller.length} modelin arıza kodu tablosu. Modelinizi seçin; ekrandaki kodun anlamını ve nasıl düzeltildiğini görün. Şofbeninize kendiniz müdahale etmeyin; servis kaydı açın, ekibimiz gelsin, şofbeninize baksın.`,
    media: html`<div class="brandhero brandhero--sm"><span class="brandhero__logo">${markaLogo(b.slug, b.name, { eager: true })}</span><small class="brandhero__note">${b.modeller.length} şofben modeli · arıza kodları ve açıklamaları</small></div>`,
  })}
${independentBox()}
<div class="wrap section">
  <h2 class="sr-only">${esc(b.name)} şofben modelleri</h2>
  ${modelKartlari(b)}
  <div class="prose prose--wide">${sofbenNotu()}</div>
</div>
${section({ cls: 'section--alt', title: 'Diğer şofben markaları', headId: 'diger-markalar', body: sofbenMarkaKartlari() })}
${finalCta({ waMsg, formHref: formHrefFor('Kombi Arıza Tespiti', `${b.name} şofben hata kodu`), title: `${b.name} şofbeniniz hata mı veriyor?`, text: 'Kodu ve modeli iletin; arızayı yerinde tespit edip işlemden önce bilgi verelim.' })}`;
  return page({
    path,
    title: `${b.name} Şofben Arıza Kodları | Kombi 7/24 Ankara`,
    description: `${b.name} şofben arıza kodları model model: ${b.modeller.map((m) => m.model).slice(0, 4).join(', ')}. Kodun anlamı ve ne yapmanız gerektiği.`.slice(0, 170),
    body,
    crumbs,
    waMsg,
    pageType: 'codes',
    pageKey: `sofben-${b.slug}`,
  });
}
