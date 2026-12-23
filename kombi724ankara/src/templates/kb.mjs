// Kombi Teknik Bilgi Merkezi ve marka rehberi şablonları.
import { arizaBulucu } from './sihirbaz.mjs';
import { site } from '../config.mjs';
import { serviceBySlug } from '../content/services.mjs';
import { esc, html, stripTags, trDate } from '../lib/html.mjs';
import { markdown } from '../lib/markdown.mjs';
import { icon } from './icons.mjs';
import { page, abs, businessId, faqSchema } from './layout.mjs';
import { waBtn, formBtn, section, faqList, img, imageManifest, ogFor, sahneImg, sahneFig, sahneByHedef } from './components.mjs';
import { HOME, finalCta, pageHero, sideCard } from './ic.mjs';
import { kb, KB_ROOT, articleByKey } from '../../content/bilgi-merkezi.mjs';
import { diagramParts } from './diagram.mjs';
import { brandSideCard, brandNameHtml, independentNote } from './markalar.mjs';
import { BRANDS, brandPath } from '../content/markalar.mjs';
import { districts } from '../content/districts.mjs';
import { mahalleler } from '../content/mahalleler.mjs';
import { UC_PARCALAR, ucByKb, PARCA_CIZIM, CALISMA_CIZIM, parcaGorseli } from '../content/uc-parcalar.mjs';
import { anatomiBolumu, sistemBolumu } from './uc-boyut.mjs';
import { ucGorsel } from './ic.mjs';

const KB = { name: 'Teknik Bilgi Merkezi', path: KB_ROOT };
const md = (s) => markdown(s || '').html;
const list = (items, cls = 'dotlist') => (items?.length ? html`<ul class="${cls}">${items.map((t) => html`<li>${md(t).replace(/^<p>|<\/p>$/g, '')}</li>`)}</ul>` : '');
const waMsgFor = (phrase) => `Merhaba, Kombi 7/24 Ankara. ${phrase} Servis talebi oluşturmak istiyorum.`;
const formHrefFor = (svc, note) => `/servis-kaydi/?hizmet=${encodeURIComponent(svc)}${note ? `&konu=${encodeURIComponent(note)}` : ''}`;

// Görsel: fotoğraf veya şema
export const diagramSrc = (name) => `/images/sema/${name}.svg`;
/** 3D modeldeki sekiz bileşenin parça sayfasında ve kartında üç boyutlu portre kullanılır */
const ucParcasi = (a) => (a.cat === 'kombi-parcalari' ? ucByKb[a.slug] : undefined);
/** Diğer parçaların ve bir parçayı anlatan yazıların üç boyutlu çizimi: [görsel, alternatif metin, açıklama] */
const ucCizim = (a) => (a.cat === 'kombi-parcalari' ? PARCA_CIZIM : CALISMA_CIZIM)[a.slug];
export const mediaFor = (a, { eager = false, sizes = '(min-width: 900px) 560px, 92vw', sahne = true } = {}) => {
  const uc = ucParcasi(a);
  if (uc) return html`<figure class="kb-fig kb-fig--uc">${img(`uc-parca-${uc.ad}`, `${uc.isim}, üç boyutlu temsilî model`, { loading: eager ? 'eager' : 'lazy', sizes: '(min-width: 900px) 420px, 80vw' })}<figcaption>Genel bir kombinin üç boyutlu modelinden; markaya göre değişir. <a href="#uc-boyutlu">Kombinin içindeki yerini görün</a></figcaption></figure>`;
  const c = ucCizim(a);
  if (c) return html`<figure class="kb-fig kb-fig--uc${c[0].startsWith('uc-parca-') ? '' : ' kb-fig--kat'}">${img(c[0], c[1], { loading: eager ? 'eager' : 'lazy', sizes: '(min-width: 900px) 440px, 80vw' })}<figcaption>${esc(c[2])} Temsilî çizimdir, modele göre değişir.</figcaption></figure>`;
  if (a.image && imageManifest[a.image]) {
    return html`<figure class="kb-fig">${img(a.image, a.imageAlt || a.title, { loading: eager ? 'eager' : 'lazy', sizes })}${
      a.credit ? html`<figcaption>${a.imageCaption ? esc(a.imageCaption) + ' · ' : ''}${a.credit}</figcaption>` : /^(ai|foto)-/.test(a.image) ? html`<figcaption>${a.imageCaption ? esc(a.imageCaption) + ' · ' : ''}Temsilî görsel</figcaption>` : a.imageCaption ? html`<figcaption>${esc(a.imageCaption)}</figcaption>` : ''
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

// Bilgi merkezi girişinde öne çıkan rehberlerin 3D görselleri
const REHBER_UC = {
  'kombi-basinc-dusuruyor': 'is-basinc', 'kombi-sicak-su-vermiyor': 'is-su', 'kombi-petekleri-isitmiyor': 'is-petek', 'kombi-basinci-nasil-ayarlanir': 'uc-manometre',
  'petek-neden-alttan-soguk-kalir': 'makro-petek', 'kombi-dogal-gaz-tuketimi-nasil-azaltilir': 'is-verim',
};
const thumb = (a) => {
  if (REHBER_UC[a.slug]) return img(REHBER_UC[a.slug], '', { sizes: '(min-width: 600px) 300px, 112px', cls: REHBER_UC[a.slug].startsWith('makro-') ? undefined : 'kcard__uc' });
  const uc = a.cat === 'kombi-parcalari' ? parcaGorseli(a.slug) : ucCizim(a)?.[0];
  if (uc) return img(uc, '', { sizes: uc.startsWith('uc-parca-') ? '(min-width: 600px) 190px, 84px' : '(min-width: 600px) 300px, 112px', cls: uc.startsWith('makro-') ? undefined : 'kcard__uc' });
  if (a.image && imageManifest[a.image]) return img(a.image, '', { sizes: '(min-width: 1000px) 300px, (min-width: 600px) 45vw, 112px' }) + (/^(ai|foto)-/.test(a.image) ? '<span class="post-card__not">Temsilî görsel</span>' : '');
  const s = sahneByHedef[a.path];
  if (s) return sahneImg(s.key, { alt: '', cls: 'kcard__sahne' });
  if (a.diagram) return html`<img class="kcard__diagram" src="${diagramSrc(a.diagram)}" alt="" width="300" height="300" loading="lazy" decoding="async">`;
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

const SIK_ARANAN = html`<p class="ust__sik">Sık arananlar <a href="${KB_ROOT}kombi-arizalari/kombi-basinc-dusuruyor/">Basınç düşüyor</a> <a href="${KB_ROOT}kombi-arizalari/kombi-sicak-su-vermiyor/">Sıcak su yok</a> <a href="${KB_ROOT}petek-ve-kalorifer-tesisati/petek-neden-isinmaz/">Petek ısınmıyor</a></p>`;

/** Konu listesi: simge, ad ve içerik sayısı (ana sayfa ve arama sayfası) */
export const konuListesi = () => html`<ul class="konular">${kb.categories.map((c) => html`<li><a href="${c.path}">${img(KATEGORI_UC[c.slug][0], '', { sizes: '54px' })}<span>${esc(c.name)}</span><em>${c.count}</em></a></li>`)}</ul>`;

export const searchBox = ({ id = 'kb-ara', scope = 'tum', placeholder = 'Örn. basınç düşüyor' } = {}) => html`<form class="search" role="search" action="${KB_ROOT}arama/" data-search="${scope}">
  <label class="sr-only" for="${id}">Bilgi merkezinde ara</label>
  <span class="search__ico">${icon('search')}</span>
  <input id="${id}" name="q" type="search" placeholder="${placeholder}" autocomplete="off" enterkeyhint="search" data-search-input>
  <button class="btn btn--ink btn--sm" type="submit">Ara</button>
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

/** Yazıda adı geçen kombi parçaları: küçük 3D görsel ve parça sayfasının bağlantısı */
const parcaListesi = (parts) => html`<ul class="konular konular--parca">${parts.map((c) => html`<li><a href="${c.path}">${img(parcaGorseli(c.slug), '', { sizes: '56px' })}<span>${esc(c.shortTitle)}</span></a></li>`)}</ul>`;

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
    crumbs, tur: 'kb',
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
  title,
  headId: id,
  body: html`<ul class="kcards kcards--4 kcards--sekiz">${items.slice(0, 8).map((x) => kbCard(x, { showCat: true }))}</ul>`,
}) : '');

// ---------------------------------------------------------------------------
// Genel makale (çalışma sistemi, kullanım, petek, bakım, enerji)
export function articlePage(a) {
  const { html: bodyHtml, headings } = markdown(a.body || '');
  const extra = a.modes ? html`<figure class="kb-modes" aria-label="Devre akış şeması">
    <div class="kb-modes__grid">${a.modes.map((m) => html`<div><img src="${diagramSrc('mod-' + m)}" alt="${m === 'isitma' ? 'Kalorifer (ısıtma) modunda su akışı' : 'Sıcak su modunda su akışı'}" width="400" height="650" loading="lazy"><p>${m === 'isitma' ? 'Isıtma modu' : 'Sıcak su modu'}</p></div>`)}</div>
    <figcaption>Turuncu: sıcak su/ısıtma gidişi · Mavi: dönüş ve şebeke suyu · Sarı kesikli: gaz hattı. Özgün şematik çizimdir.</figcaption></figure>` : '';
  const related = resolve(a.related);
  const parts = resolve((a.parts || []).map((s) => `kombi-parcalari/${s}`));
  // Bir parçayı ya da çalışma düzenini anlatan yazılarda kesit şeması ve ilgili parçalar yan yana gösterilir
  const semaBas = a.cat === 'kombi-nasil-calisir' ? 'Hangi parçalar çalışır?' : 'İlgili parçalar';
  const sema = CALISMA_CIZIM[a.slug] && parts.length ? html`<section aria-labelledby="calisan-parcalar"><h2 id="calisan-parcalar">${semaBas}</h2><div class="kb-parts">${diagramFig(a)}${parcaListesi(parts)}</div></section>` : '';
  const toc = [...headings, ...(sema ? [{ id: 'calisan-parcalar', text: semaBas }] : []), ...(a.faq?.length ? [{ id: 'sss', text: 'Sık sorulan sorular' }] : [])];
  const faults = resolve((a.faults || []).map((s) => `kombi-arizalari/${s}`));
  return articleShell(a, {
    toc,
    mainHtml: html`${extra}${bodyHtml}${sema}${a.safety === false ? '' : safetyNote()}`,
    aside: html`${sema ? '' : relatedLinks('İlgili parçalar', parts)}${relatedLinks('İlgili arızalar', faults)}`,
    after: relatedSection('Bu konuyla ilgili diğer içerikler', related.length ? related : kb.byCat[a.cat].items.filter((x) => x !== a).slice(0, 4), 'ilgili-icerik'),
  });
}

// ---------------------------------------------------------------------------
// Parça sayfası
export function partPage(p) {
  const connected = resolve((p.connected || []).map((s) => `kombi-parcalari/${s}`));
  const faults = resolve((p.faults || []).map((s) => `kombi-arizalari/${s}`));
  const blocks = [
    ['gorevi', 'Görevi', md(p.task)],
    ['yeri', 'Kombideki yeri', p.diagram ? html`<div class="kb-place"><div class="kb-place__text">${md(p.location)}</div><figure class="kb-zoom"><img src="${diagramSrc(p.diagram)}" width="400" height="650" alt="Kombi kesit şemasında ${esc(p.name)} turuncu ile işaretli" loading="lazy" decoding="async"><figcaption>Turuncu işaret: ${esc(p.name)}. Şematik kesit, modele göre değişir.</figcaption></figure></div>` : md(p.location)],
    ['calisma', 'Çalışma prensibi', md(p.principle)],
    ['baglantili', 'Bağlantılı olduğu parçalar', connected.length ? html`${parcaListesi(connected)}${p.connectedNote ? md(p.connectedNote) : ''}` : md(p.connectedNote)],
    ['belirtiler', 'Arızalandığında görülebilecek belirtiler', list(p.symptoms)],
    ['nedenler', 'Arıza nedenleri', list(p.causes)],
    ['sonuclar', 'Arıza durumunda oluşabilecek sonuçlar', list(p.results)],
    ['kontroller', 'Teknik servisin kontrol ettiği noktalar', list(p.checks, 'checklist')],
    ['kullanici', 'Kullanıcı olarak ne yapabilirsiniz?', html`${p.user ? html`<aside class="note note--guvenli"><p class="note__title">Güvenle yapabilirsiniz</p>${md(p.user)}</aside>` : ''}${safetyNote()}`],
  ];
  const uc = ucParcasi(p);
  if (faults.length) blocks.push(['arizalar', 'İlgili kombi arızaları', html`<ul class="pill-links">${faults.map((f) => html`<li><a href="${f.path}">${esc(f.title)}</a></li>`)}</ul>`]);
  return articleShell(p, {
    toc: [...blocks.map(([id, t]) => ({ id, text: t })), ...(p.faq?.length ? [{ id: 'sss', text: 'Sık sorulan sorular' }] : [])],
    mainHtml: blocks.map(([id, t, h]) => html`<section aria-labelledby="${id}"><h2 id="${id}">${t}</h2>${h}</section>`).join(''),
    aside: relatedLinks('Bağlantılı parçalar', connected.slice(0, 6)),
    after: (uc ? anatomiBolumu({ id: 'uc-boyutlu', tur: 'gece', kb: uc.kb, baslik: `${uc.isim.replace(/ \(.*\)/, '')} kombinin neresinde?`, metin: 'Modeli döndürün, parçaları ayırın. Başka bir parçaya dokunursanız onun görevi ve arıza belirtileri açılır.', parcalar: [uc.ad, ...UC_PARCALAR.map((x) => x.ad).filter((ad) => ad !== uc.ad)] }) : '') + relatedSection('Diğer kombi parçaları', kb.byCat['kombi-parcalari'].items.filter((x) => x.slug !== p.slug && !(p.connected || []).includes(x.slug)).slice(0, 4).concat(connected).slice(0, 8), 'diger-parcalar'),
    schema: [],
  });
}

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
    ['parcalar', 'Arızayla ilişkili parçalar', html`${f.diagram && sahneByHedef[f.path] ? html`<div class="kb-parts">${diagramFig(f)}${parcaListesi(parts)}</div>` : parcaListesi(parts)}`],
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
// Kategorilerin 3D görselleri: bilgi merkezi girişindeki kartlarda ve kategori sayfasının başlığında kullanılır
const KATEGORI_UC = {
  'kombi-nasil-calisir': ['uc-acik', 'Kapağı açılmış yoğuşmalı kombinin üç boyutlu iç görünümü'],
  'kombi-parcalari': ['uc-ayrik', 'Parçaları ayrılmış yoğuşmalı kombinin üç boyutlu görünümü'],
  'kombi-arizalari': ['is-ariza', 'Ekranında örnek hata kodu yazan kombi ve uyarı işareti (3D çizim)'],
  'kombi-bakimi': ['is-bakim', 'Takım çantası, anahtar ve onay işareti (3D çizim)'],
  'kombi-kullanimi': ['is-kullanim', 'Duvar tipi kombi ve oda termostatı (3D çizim)'],
  'petek-ve-kalorifer-tesisati': ['is-petek', 'Petek, oda termometresi ve kar tanesi (3D çizim)'],
  'enerji-verimliligi': ['is-verim', 'Soldan sağa alçalan sütunlar ve para: azalan doğal gaz tüketimi (3D çizim)'],
  'kombi-markalari': ['is-model', 'Üç farklı renkte duvar tipi kombi (3D çizim)'],
  'teknik-sozluk': ['is-sozluk', 'Açık duran teknik sözlük (3D çizim)'],
  'kombi-soru-cevap': ['uc-soru', 'Soru ve onay işaretli iki konuşma balonu (3D çizim)'],
};
const kategoriFig = (slug, [ad, alt] = KATEGORI_UC[slug]) => html`<figure class="kb-fig kb-fig--uc kb-fig--kat">${ucGorsel(ad, alt)}</figure>`;

export function kbHub() {
  const crumbs = [HOME, KB];
  const total = kb.all.length;
  const body = html`${pageHero({
    crumbs, boy: 'buyuk', tur: 'kombi',
    h1: 'Kombiniz hakkında bilmeniz gereken her şey',
    lead: `Kombinin nasıl çalıştığı, parçaların görevleri, arıza belirtileri ve günlük kullanım rehberleri. ${total} sayfalık, kaynağı belirtilmiş ve sade Türkçe bir teknik kütüphane.`,
    media: ucGorsel('uc-acik', 'Kapağı açılmış duvar tipi kombinin üç boyutlu iç görünümü'),
    extra: html`${searchBox({ id: 'kb-ara-hero' })}${SIK_ARANAN}`,
  })}
${section({
  id: 'kategoriler',
  title: 'Kategoriler',
  intro: 'Sorununuzu bir belirtiden ya da bir parçadan başlayarak bulabilirsiniz.',
  body: html`<ul class="catgrid">${kb.categories.map((c) => html`<li><a class="catcard" href="${c.path}">
    <span class="catcard__uc">${img(KATEGORI_UC[c.slug][0], '', { sizes: '(min-width: 1000px) 210px, (min-width: 600px) 42vw, 92px' })}</span>
    <span class="catcard__name">${esc(c.name)}</span>
    <span class="catcard__text">${esc(c.short)}</span>
    <span class="catcard__count">${c.count} içerik${icon('chev-r', 'ico ico--sm')}</span>
  </a></li>`)}</ul>`,
})}
${anatomiBolumu({ tur: 'gece', baslik: 'Kombinin içinde neler var?', metin: 'Bir parçaya dokunun: kombideki yeri, görevi ve arıza belirtileri açılır.' })}
${section({
  id: 'kesit',
  title: 'Numaralı kesit şeması',
  intro: 'Şemadaki numaralar, kombinin 22 ana parçasını gösterir. Her parçanın görevini ve arıza belirtilerini kendi sayfasında anlattık.',
  body: html`<div class="legend-grid"><figure class="legend-grid__fig"><img src="${diagramSrc('genel-numarali')}" width="400" height="650" alt="Numaralı kombi kesit şeması" loading="lazy"></figure>
  <ol class="legend">${kb.legend.map((l) => html`<li>${l.path ? html`<a href="${l.path}">${esc(l.name)}</a>` : esc(l.name)}</li>`)}</ol></div>`,
})}
${section({
  id: 'one-cikan',
  title: 'En çok ihtiyaç duyulan rehberler',
  body: html`<ul class="kcards kcards--4 kcards--sekiz">${kb.featured.map((a) => kbCard(a, { showCat: true }))}</ul>`,
})}
${finalCta({ title: 'Okuduğunuz arıza sizde de mi var?', text: 'Sorunu yerinde tespit edelim. Servis talebinizi oluşturun ya da WhatsApp’tan hemen arayın.' })}`;
  return page({
    path: KB_ROOT,
    title: 'Kombi Teknik Bilgi Merkezi | Parçalar, Arızalar, Kullanım',
    description: 'Kombi nasıl çalışır, parçalar ne işe yarar, arızaların nedenleri ve kullanım rehberleri. Kaynaklı ve sade Türkçe kombi bilgi kütüphanesi.',
    body,
    crumbs,
    pageType: 'kb-hub',
    schema: [{ '@type': 'CollectionPage', '@id': abs(KB_ROOT) + '#collection', name: 'Kombi Teknik Bilgi Merkezi', hasPart: kb.categories.map((c) => ({ '@type': 'CollectionPage', name: c.name, url: abs(c.path) })) }],
  });
}


// ---------------------------------------------------------------------------
// Kategori sayfası
// Soru-cevap kategorisi: görselli kart yerine gruplanmış soru listesi (soru + kısa cevabın başı)
const qaGroupsHtml = (groups) => html`<nav class="qa-nav" aria-label="Soru grupları"><ul class="chips">${groups.map((g, gi) => html`<li><a class="chip" href="#grup-${gi + 1}">${icon(g.icon || 'info', 'ico ico--sm')}${esc(g.title)}<span class="qa-nav__n">${g.items.length}</span></a></li>`)}</ul></nav>
<div class="qa-groups">${groups.map((g, gi) => html`<section class="qa-group" aria-labelledby="grup-${gi + 1}"><h2 class="qa-group__title" id="grup-${gi + 1}"><span class="qa-group__ico">${icon(g.icon || 'info')}</span>${esc(g.title)}</h2><ul class="qa-list">${g.items.map((a) => html`<li><a class="qa-item" href="${a.path}"><span class="qa-item__q">${esc(a.title)}</span><span class="qa-item__a">${esc(a.lead)}</span>${icon('chev-r', 'ico ico--sm qa-item__go')}</a></li>`)}</ul></section>`)}</div>`;


// Kategori başlığının altındaki etkileşimli 3D bölüm
const KATEGORI_SAHNE = {
  'kombi-parcalari': () => anatomiBolumu({ tur: 'gece', baslik: 'Parçaları üç boyutlu kombide inceleyin', metin: 'Bir parçaya dokunun: kombideki yeri, görevi ve arıza belirtileri açılır.' }),
  'kombi-nasil-calisir': () => sistemBolumu({ cls: 'section' }),
};

export function kbCategoryPage(cat) {
  const crumbs = [HOME, KB, { name: cat.name, path: cat.path }];
  const groups = cat.groups || [{ title: '', items: cat.items }];
  const body = html`${pageHero({
    crumbs, tur: 'kb',
    h1: esc(cat.h1 || cat.name),
    lead: esc(cat.lead),
    media: kategoriFig(cat.slug, cat.slug === 'petek-ve-kalorifer-tesisati' ? ['uc-sistem', 'Kombi, petekler ve tesisat borularının üç boyutlu gösterimi: sıcak gidiş turuncu, soğuyan dönüş mavi'] : undefined),
    extra: searchBox({ id: `ara-${cat.slug}` }),
  })}
${KATEGORI_SAHNE[cat.slug]?.() || ''}
<div class="wrap section kb-cat">
  ${cat.intro ? html`<div class="prose kb-cat__intro">${md(cat.intro)}</div>` : ''}
  ${cat.slug === 'kombi-arizalari' ? arizaBulucu() : ''}
  ${cat.qaGroups ? qaGroupsHtml(groups) : groups.map((g, gi) => html`${g.title ? html`<h2 class="kb-cat__group" id="grup-${gi + 1}">${esc(g.title)}</h2>` : ''}<ul class="kcards kcards--4">${g.items.map((a) => kbCard(a, { headingLevel: g.title ? 3 : 2 }))}</ul>`)}
</div>
${section({ title: 'Diğer kategoriler', headId: 'diger-kat', body: html`<ul class="chips">${kb.categories.filter((c) => c !== cat).map((c) => html`<li><a class="chip" href="${c.path}">${icon(c.icon, 'ico ico--sm')}${esc(c.name)}</a></li>`)}</ul>` })}
${finalCta()}`;
  return page({
    path: cat.path,
    title: cat.seoTitle || `${cat.name} | Kombi Teknik Bilgi Merkezi`,
    description: cat.description,
    body,
    crumbs,
    pageType: 'kb-cat',
    pageKey: cat.slug,
    extraCss: cat.slug === 'kombi-nasil-calisir' ? ['sistem'] : [],
    schema: [{ '@type': 'CollectionPage', '@id': abs(cat.path) + '#collection', name: cat.name, mainEntity: { '@type': 'ItemList', itemListElement: cat.items.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(a.path), name: a.title })) } }],
  });
}

// ---------------------------------------------------------------------------
// Arama sayfası (istemci tarafı)
export function searchPage() {
  const crumbs = [HOME, KB, { name: 'Arama', path: `${KB_ROOT}arama/` }];
  const body = html`${pageHero({ crumbs, tur: 'ara', h1: 'Bilgi merkezinde arama', lead: 'Belirti, parça adı ya da marka yazın.', extra: html`${searchBox({ id: 'ara-sayfa', scope: 'sayfa' })}${SIK_ARANAN}` })}
<div class="wrap section search-page" data-search-page>
  <p class="muted" data-search-status aria-live="polite"></p>
  <ul class="search-list" data-search-list></ul>
  <div data-search-bos><h2>Konudan başlayın</h2>${konuListesi()}</div>
</div>`;
  return page({ path: `${KB_ROOT}arama/`, title: 'Arama | Kombi Teknik Bilgi Merkezi', description: 'Kombi 7/24 Ankara Teknik Bilgi Merkezi ve blog yazıları arasında belirti, parça adı veya marka adıyla arama yapın.', body, crumbs, noindex: true, pageType: 'search' });
}

export function searchIndex(blogPosts, services) {
  const norm = (s) => stripTags(s || '');
  return [
    ...kb.all.map((a) => ({ t: a.title, d: norm(a.description), u: a.path, c: a.catName, k: (a.keywords || []).join(' ') })),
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

// ---------------------------------------------------------------------------
// Marka rehberi
export function brandGuidePage(g) {
  const { html: bodyHtml, headings } = markdown(g.body || '');
  const blocks = html`${brandSideCard(g.slug)}${independentNote()}${bodyHtml}
  ${BRANDS.some((x) => x.slug === g.slug) ? html`<h2 id="modeller">${esc(g.name)} kombi modelleri</h2>
  <p>${esc(g.name)} kombinizin modelini seçin; servis kaydı marka ve modeliyle hazır açılır.</p>
  <p><a class="btn btn--ink btn--wrap" href="${brandPath(g.slug)}#modeller"><span>${(() => { const L = BRANDS.find((x) => x.slug === g.slug); return brandNameHtml(L); })()} modelleri</span>${icon('chev-r', 'ico ico--sm')}</a></p>` : ''}
  <h2 id="bakim">Bakım ve kullanım</h2>
  <p>Marka fark etmeksizin kombilerin ısıtma sezonu öncesi yılda bir kez bakımdan geçirilmesi, basıncın düzenli izlenmesi ve yoğuşmalı modellerde yoğuşma giderinin açık tutulması önerilir. Garanti süresi devam eden cihazlarda bakım şartları için garanti belgesine bakılmalıdır.</p>
  <ul class="pill-links"><li><a href="${KB_ROOT}kombi-bakimi/kombi-bakimi-nasil-yapilir/">Kombi bakımı nasıl yapılır?</a></li><li><a href="${KB_ROOT}kombi-kullanimi/kombi-basinci-nasil-ayarlanir/">Basınç nasıl ayarlanır?</a></li><li><a href="${KB_ROOT}kombi-kullanimi/kombi-ekranindaki-semboller/">Ekrandaki semboller</a></li></ul>
  <h2 id="ariza-belirtileri">Sık görülen arıza belirtileri</h2>
  <ul class="pill-links">${resolve(['kombi-arizalari/kombi-sicak-su-vermiyor', 'kombi-arizalari/kombi-petekleri-isitmiyor', 'kombi-arizalari/kombi-basinc-dusuruyor', 'kombi-arizalari/kombi-atesleme-yapmiyor', 'kombi-arizalari/kombi-ses-yapiyor']).map((a) => html`<li><a href="${a.path}">${esc(a.title)}</a></li>`)}</ul>`;
  return articleShell({ ...g, faq: g.faq }, {
    toc: [...headings, ...(BRANDS.some((x) => x.slug === g.slug) ? [{ id: 'modeller', text: 'Modeller' }] : []), { id: 'bakim', text: 'Bakım ve kullanım' }, { id: 'ariza-belirtileri', text: 'Arıza belirtileri' }, ...(g.faq?.length ? [{ id: 'sss', text: 'Sık sorulan sorular' }] : [])],
    mainHtml: blocks,
    after: section({ title: 'Diğer markalar', headId: 'diger-markalar', body: html`<ul class="chips">${kb.byCat['kombi-markalari'].items.filter((x) => x !== g).map((x) => html`<li><a class="chip" href="${x.path}">${esc(x.name)}</a></li>`)}</ul>` }),
  });
}

// ---------------------------------------------------------------------------
// Teknik sözlük
export function glossaryPage(cat) {
  const terms = cat.terms;
  const letters = [...new Set(terms.map((t) => t.term[0].toLocaleUpperCase('tr')))];
  const crumbs = [HOME, KB, { name: cat.name, path: cat.path }];
  const tid = (t) => 'terim-' + t.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const body = html`${pageHero({ crumbs, tur: 'kb', h1: 'Kombi teknik sözlüğü', lead: esc(cat.lead), media: kategoriFig(cat.slug), extra: searchBox({ id: 'sozluk-ara', scope: 'sozluk', placeholder: 'Terim arayın: by-pass, NTC, modülasyon…' }) })}
<div class="wrap section">
  <nav class="az" aria-label="Harf dizini">${letters.map((l) => html`<a href="#harf-${l}">${l}</a>`)}</nav>
  ${letters.map((l) => html`<section class="gloss" aria-labelledby="harf-${l}"><h2 id="harf-${l}" class="gloss__letter">${l}</h2><dl>${terms.filter((t) => t.term[0].toLocaleUpperCase('tr') === l).map((t) => html`<div class="gloss__item" id="${tid(t.term)}" data-term><dt>${t.slug ? html`<a href="${termPath(t)}">${esc(t.term)}</a>` : esc(t.term)}${t.en ? html` <span lang="en">(${esc(t.en)})</span>` : ''}</dt><dd>${md(t.def)}${t.slug || t.link ? html`<p class="gloss__git">${t.slug ? html`<a class="link-strong" href="${termPath(t)}">${esc(t.term)} nedir?${icon('chev-r', 'ico ico--sm')}</a>` : ''}${t.link ? html`<a class="link-strong" href="${t.link}">${t.slug ? 'İlgili konu' : 'Ayrıntılı bilgi'}${icon('chev-r', 'ico ico--sm')}</a>` : ''}</p>` : ''}</dd></div>`)}</dl></section>`)}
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
  const files = { 'genel-numarali': boilerDiagram({ numbered: true }), 'mod-isitma': boilerDiagram({ mode: 'isitma' }), 'mod-sicak-su': boilerDiagram({ mode: 'sicak-su' }) };
  for (const a of kb.all) {
    if (a.diagramSpec) files[a.diagram] = boilerDiagram(a.diagramSpec);
  }
  return files;
}

export { diagramParts };
