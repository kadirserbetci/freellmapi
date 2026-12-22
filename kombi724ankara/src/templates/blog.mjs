// Blog (Kombi Rehberi) şablonları: liste + öne çıkan yazı, kategori sayfaları, sayfalama ve yazı sayfası.
import { coverArt } from './kapak.mjs';
import { site } from '../config.mjs';
import { serviceBySlug } from '../content/services.mjs';
import { esc, html, stripTags, trDate } from '../lib/html.mjs';
import { markdown } from '../lib/markdown.mjs';
import { icon } from './icons.mjs';
import { page, abs, businessId, faqSchema } from './layout.mjs';
import { section, faqList, img, formBtn, waBtn } from './components.mjs';
import { postCard } from './pages.mjs';
import { HOME, finalCta, pageHero, sideCard } from './ic.mjs';
import { searchBox } from './kb.mjs';
import { blogCategories, blogCategoryBySlug } from '../../content/blog-kategorileri.mjs';
import { articleByKey, creditByImage } from '../../content/bilgi-merkezi.mjs';

export const PER_PAGE = 12;
/** İlk sayfada öne çıkan yazı ayrıca durur; liste öne çıkan dışındaki yazılardan 12'şerli bölünür */
export const blogSayfaSayisi = (posts) => Math.max(1, Math.ceil((posts.length - 1) / PER_PAGE));
const BLOG = { name: 'Blog', path: '/blog/' };

// ---------------------------------------------------------------- yazı ayrıştırma
// Ön bilgi alanları: title, seoTitle, description, date, updated, category, cover, coverAlt, featured,
// services (hizmet slug'ları), kb (bilgi merkezi anahtarları), related (blog slug'ları), sources ("Başlık | url; …")
export function parsePost(slug, data, body) {
  const list = (v) => (v || '').split(',').map((s) => s.trim()).filter(Boolean);
  // "## Sık sorulan sorular" bölümü ayrı işlenir: soru-cevaplar SSS bileşeni ve FAQPage şeması olur
  let main = body, faq = [];
  const m = body.match(/\n## Sık sorulan sorular\s*\n([\s\S]*?)(?=\n## |\s*$)/);
  if (m) {
    main = body.replace(m[0], '\n');
    faq = m[1].split(/\n### /).map((b) => b.replace(/^### /, '').trim()).filter(Boolean).map((b) => {
      const [q, ...rest] = b.split('\n');
      return { q: q.trim(), a: rest.join(' ').replace(/\s+/g, ' ').trim() };
    }).filter((x) => x.q && x.a);
  }
  const { html: bodyHtml, headings } = markdown(main);
  const words = stripTags(bodyHtml).split(/\s+/).length + faq.reduce((n, f) => n + f.a.split(/\s+/).length, 0);
  return {
    slug,
    title: data.title,
    seoTitle: data.seoTitle,
    description: data.description,
    date: data.date,
    updated: data.updated || data.date,
    category: data.category || 'teknik-bilgiler',
    cover: data.cover,
    coverAlt: data.coverAlt || data.title,
    featured: data.featured === 'true',
    services: list(data.services || data.related_services),
    kb: list(data.kb),
    related: list(data.related),
    sources: (data.sources || '').split(';').map((s) => s.trim()).filter(Boolean).map((s) => {
      const [title, url] = s.split('|').map((x) => x.trim());
      return { title, url };
    }),
    faq,
    html: bodyHtml,
    headings,
    readMin: Math.max(2, Math.round(words / 200)),
  };
}

const categoryNav = (current) => html`<nav class="catnav" aria-label="Yazı konuları"><ul>
  <li><a href="/blog/"${!current ? ' aria-current="page"' : ''}>Tümü</a></li>
  ${blogCategories.map((c) => html`<li><a href="/blog/kategori/${c.slug}/"${current === c.slug ? ' aria-current="page"' : ''}>${esc(c.name)}</a></li>`)}
</ul></nav>`;

const pager = (base, pageNo, total) => {
  if (total <= 1) return '';
  const href = (n) => (n === 1 ? base : `${base}sayfa/${n}/`);
  return html`<nav class="pager" aria-label="Sayfalar">
    ${pageNo > 1 ? html`<a class="pager__btn" href="${href(pageNo - 1)}" rel="prev">${icon('chev-r', 'ico ico--sm pager__prev')}Önceki</a>` : '<span></span>'}
    <ol>${Array.from({ length: total }, (_, i) => i + 1).map((n) => html`<li>${n === pageNo ? html`<span aria-current="page">${n}</span>` : html`<a href="${href(n)}">${n}</a>`}</li>`)}</ol>
    ${pageNo < total ? html`<a class="pager__btn" href="${href(pageNo + 1)}" rel="next">Sonraki${icon('chev-r', 'ico ico--sm')}</a>` : '<span></span>'}
  </nav>`;
};

const featuredCard = (p) => {
  const cat = blogCategoryBySlug[p.category];
  return html`<article class="feat-post">
    <a class="feat-post__media" href="/blog/${p.slug}/" tabindex="-1" aria-hidden="true">${p.cover ? img(p.cover, '', { loading: 'eager', sizes: '(min-width: 1000px) 640px, 92vw' }) : coverArt(p, { uid: 'f' })}</a>
    <div class="feat-post__body">
      <p class="eyebrow">Öne çıkan · ${cat ? esc(cat.name) : ''}</p>
      <h2 class="feat-post__title"><a href="/blog/${p.slug}/">${esc(p.title)}</a></h2>
      <p>${esc(p.description)}</p>
      <p class="post-card__meta"><time datetime="${p.updated}">${trDate(p.updated)}</time> · ${p.readMin} dk okuma</p>
      <p><a class="link-strong" href="/blog/${p.slug}/" tabindex="-1" aria-hidden="true">Yazıyı okuyun${icon('chev-r', 'ico ico--sm')}</a></p>
    </div>
  </article>`;
};

// ---------------------------------------------------------------- blog ana sayfası ve sayfalama
export function blogIndex(posts, pageNo = 1) {
  const total = blogSayfaSayisi(posts);
  const path = pageNo === 1 ? '/blog/' : `/blog/sayfa/${pageNo}/`;
  const crumbs = pageNo === 1 ? [HOME, BLOG] : [HOME, BLOG, { name: `Sayfa ${pageNo}`, path }];
  const featured = posts.find((p) => p.featured) || posts[0];
  const slice = posts.filter((p) => p !== featured).slice((pageNo - 1) * PER_PAGE, pageNo * PER_PAGE);
  const body = html`${pageHero({
    crumbs, tur: 'ara',
    h1: pageNo === 1 ? 'Kombi Rehberi' : `Kombi Rehberi — Sayfa ${pageNo}`,
    lead: 'Mevsimsel bakım, enerji tasarrufu, arıza durumunda yapılacaklar, karşılaştırmalar ve karar destek rehberleri. Teknik ayrıntılar için yazılarda Teknik Bilgi Merkezi’ne bağlantı verilir.',
    extra: searchBox({ id: 'blog-ara', scope: 'blog', placeholder: 'Blogda arayın: fatura, petek, garanti, termostat…' }),
  })}
<div class="wrap blog-wrap">
  ${categoryNav('')}
  ${pageNo === 1 && featured ? featuredCard(featured) : ''}
  <h2 class="blog-wrap__title">${pageNo === 1 ? 'Son yazılar' : 'Yazılar'}</h2>
  <ul class="posts posts--3">${slice.map((p) => postCard(p))}</ul>
  ${pager('/blog/', pageNo, total)}
</div>
${section({ title: 'Kategoriler', headId: 'kategoriler', body: html`<ul class="catlist">${blogCategories.map((c) => {
    const n = posts.filter((p) => p.category === c.slug).length;
    return html`<li><a href="/blog/kategori/${c.slug}/"><strong>${esc(c.name)}</strong><span>${esc(c.desc)}</span><em>${n} yazı</em></a></li>`;
  })}</ul>` })}
${finalCta()}`;
  return page({
    path,
    title: pageNo === 1 ? 'Kombi Rehberi ve Blog | Kombi 7/24 Ankara' : `Kombi Rehberi — Sayfa ${pageNo} | Kombi 7/24 Ankara`,
    description: pageNo === 1
      ? 'Kombi bakımı, arıza durumunda yapılacaklar, petek temizliği, doğal gaz tasarrufu, karşılaştırmalar ve mevsimsel kontrol listeleri. Kombi 7/24 Ankara blog.'
      : `Kombi 7/24 Ankara blogu, sayfa ${pageNo}: kombi bakımı, arıza durumunda yapılacaklar, petek temizliği, enerji tasarrufu ve karşılaştırma yazıları.`,
    body,
    crumbs,
    pageType: 'blog-hub',
    schema: [{ '@type': 'Blog', '@id': abs('/blog/') + '#blog', name: 'Kombi Rehberi', url: abs('/blog/'), publisher: { '@id': businessId }, blogPost: slice.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: abs(`/blog/${p.slug}/`) })) }],
  });
}

// ---------------------------------------------------------------- kategori sayfası
export function blogCategoryPage(cat, posts) {
  const path = `/blog/kategori/${cat.slug}/`;
  const crumbs = [HOME, BLOG, { name: cat.name, path }];
  const list = posts.filter((p) => p.category === cat.slug);
  const body = html`${pageHero({ crumbs, h1: `${esc(cat.name)} yazıları`, lead: esc(cat.desc) })}
<div class="wrap blog-wrap">
  ${categoryNav(cat.slug)}
  ${list.length ? html`<ul class="posts posts--3">${list.map((p) => postCard(p, { headingLevel: 2 }))}</ul>` : html`<p class="muted">Bu kategoride henüz yazı yok.</p>`}
</div>
${finalCta()}`;
  return page({
    path,
    title: `${cat.name} | Kombi Rehberi | Kombi 7/24 Ankara`,
    description: `${cat.desc} Kombi 7/24 Ankara blogunda ${cat.name.toLocaleLowerCase('tr')} kategorisindeki yazılar.`,
    body,
    crumbs,
    pageType: 'blog-cat',
    pageKey: cat.slug,
    schema: [{ '@type': 'CollectionPage', '@id': abs(path) + '#collection', name: cat.name, mainEntity: { '@type': 'ItemList', itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(`/blog/${p.slug}/`), name: p.title })) } }],
  });
}

// ---------------------------------------------------------------- yazı sayfası
export function blogPost(p, all) {
  const path = `/blog/${p.slug}/`;
  const cat = blogCategoryBySlug[p.category];
  const crumbs = [HOME, BLOG, ...(cat ? [{ name: cat.name, path: `/blog/kategori/${cat.slug}/` }] : []), { name: p.title, path }];
  const services = p.services.map((s) => serviceBySlug[s]).filter(Boolean);
  const kbLinks = p.kb.map((k) => articleByKey[k]).filter(Boolean);
  const mainSvc = services[0];
  const waMsg = `Merhaba, Kombi 7/24 Ankara. “${p.title}” yazınızı okudum; kombim için servis talebi oluşturmak istiyorum.`;
  const formHref = `/servis-kaydi/?${mainSvc ? `hizmet=${encodeURIComponent(mainSvc.formValue)}&` : ''}konu=${encodeURIComponent(p.title)}`;
  const related = [
    ...p.related.map((s) => all.find((x) => x.slug === s)).filter(Boolean),
    ...all.filter((x) => x.slug !== p.slug && x.category === p.category),
    ...all.filter((x) => x.slug !== p.slug),
  ].filter((x, i, arr) => x.slug !== p.slug && arr.indexOf(x) === i).slice(0, 3);
  const credit = creditByImage[p.cover];
  const toc = [...p.headings, ...(p.faq.length ? [{ id: 'sss', text: 'Sık sorulan sorular' }] : []), { id: 'kaynakca', text: 'Kaynakça' }];
  const media = !p.cover ? html`<figure class="phero__fig phero__fig--art">${coverArt(p, { label: `${p.title} – yazı kapağı`, uid: 'h' })}</figure>` : html`<figure class="phero__fig">${img(p.cover, p.coverAlt, { loading: 'eager', sizes: '(min-width: 1000px) 480px, 92vw' })}${
    credit ? html`<figcaption class="credit">Fotoğraf: ${esc(credit.creator)} · <a href="/gorsel-kaynaklari/#${p.cover}">${esc(credit.license)}</a></figcaption>` : p.cover.startsWith('ai-') ? html`<figcaption class="credit">Temsilî görsel · <a href="/gorsel-kaynaklari/#${p.cover}">Görsel kaynakları</a></figcaption>` : ''}</figure>`;
  const body = html`${pageHero({
    crumbs, tur: 'kb',
    h1: esc(p.title),
    lead: esc(p.description),
    media,
    extra: html`<p class="phero__meta phero__meta--yazi">${cat ? html`<a href="/blog/kategori/${cat.slug}/">${esc(cat.name)}</a>` : ''}<span>${icon('calendar', 'ico ico--sm')}Yayın: <time datetime="${p.date}">${trDate(p.date)}</time></span><span>Güncelleme: <time datetime="${p.updated}">${trDate(p.updated)}</time></span><span>${icon('clock', 'ico ico--sm')}${p.readMin} dk okuma</span></p>`,
  })}
<div class="wrap content-grid">
  <article class="prose blog-article" data-progress>
    ${toc.length > 3 ? html`<nav class="toc" aria-label="Bu yazıda"><p class="toc__title">İçindekiler</p><ol>${toc.map((h) => html`<li><a href="#${h.id}">${h.text}</a></li>`)}</ol></nav>` : ''}
    ${p.html}
    <div class="kb-cta">
      <div><p class="kb-cta__title">Kombiniz için destek mi gerekiyor?</p><p>Ankara’nın 9 ilçesinde kombi servisi. Talepler ${site.hours.label} alınır.</p></div>
      <div class="kb-cta__actions">${formBtn({ href: formHref, loc: 'blog-ic' })}${waBtn({ msg: waMsg, loc: 'blog-ic', label: 'WhatsApp' })}</div>
    </div>
    ${p.faq.length ? html`<section aria-labelledby="sss"><h2 id="sss">Sık sorulan sorular</h2>${faqList(p.faq, { idPrefix: 'b' })}</section>` : ''}
    <section class="kb-sources" aria-labelledby="kaynakca">
      <h2 id="kaynakca">Kaynakça</h2>
      <ul class="dotlist">
        ${p.sources.map((s) => html`<li>${s.url ? html`<a href="${s.url}" rel="noopener nofollow" target="_blank">${esc(s.title)}</a>` : esc(s.title)}</li>`)}
        ${kbLinks.map((a) => html`<li><a href="${a.path}">${esc(a.title)}</a> — Kombi Teknik Bilgi Merkezi</li>`)}
      </ul>
      <p class="kb-sources__note">Bu yazı genel bilgilendirme amaçlıdır; cihazınıza özel değerler için kullanma kılavuzu esastır. Gaz, elektrik, baca ve yanma odasıyla ilgili işlemler yetkin teknik personel tarafından yapılmalıdır.</p>
      <p class="kb-sources__date">Son güncelleme: <time datetime="${p.updated}">${trDate(p.updated)}</time></p>
    </section>
  </article>
  <div class="content-grid__side">
    ${sideCard({ waMsg, formHref, loc: 'blog-yan' })}
    ${services.length ? html`<nav class="side-links" aria-label="İlgili hizmetler"><p class="side-links__title">İlgili hizmetler</p><ul>${services.map((s) => html`<li><a href="/hizmetler/${s.slug}/">${icon(s.icon)}<span>${esc(s.name)}</span></a></li>`)}</ul></nav>` : ''}
    ${kbLinks.length ? html`<nav class="side-links" aria-label="Teknik bilgi"><p class="side-links__title">Teknik Bilgi Merkezi</p><ul>${kbLinks.map((a) => html`<li><a href="${a.path}">${icon('book')}<span>${esc(a.shortTitle || a.title)}</span></a></li>`)}</ul></nav>` : ''}
  </div>
</div>
${related.length ? section({ title: 'İlgili yazılar', headId: 'ilgili-yazilar', body: html`<ul class="posts posts--3">${related.map((r) => postCard(r))}</ul>` }) : ''}
${finalCta({ waMsg, formHref })}`;
  return page({
    path,
    title: p.seoTitle || `${p.title} | Kombi 7/24 Ankara`,
    description: p.description,
    body,
    crumbs,
    waMsg,
    ogType: 'article',
    ogImage: p.cover ? `/images/${p.cover}.jpg` : p.coverArt ? `/images/og/blog-${p.slug}.jpg` : undefined,
    pageType: 'blog',
    pageKey: p.slug,
    schema: [
      {
        '@type': 'BlogPosting',
        '@id': abs(path) + '#article',
        headline: p.title,
        description: p.description,
        datePublished: p.date,
        dateModified: p.updated,
        inLanguage: 'tr-TR',
        articleSection: cat ? cat.name : undefined,
        mainEntityOfPage: abs(path),
        author: { '@type': 'Organization', '@id': businessId, name: site.name },
        publisher: { '@id': businessId },
        image: abs(p.cover ? `/images/${p.cover}.jpg` : p.coverArt ? `/images/og/blog-${p.slug}.jpg` : '/images/og-kapak.jpg'),
        ...(p.sources.length ? { citation: p.sources.filter((s) => s.url).map((s) => s.url) } : {}),
      },
      ...(p.faq.length ? [faqSchema(p.faq)] : []),
    ],
  });
}

export { blogCategories };
