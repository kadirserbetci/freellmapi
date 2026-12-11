#!/usr/bin/env node
// Statik site üretici. Bağımlılık gerektirmez (yalnızca Node.js 18+).
//   node src/build.mjs            → dist/     (Netlify'a yüklenecek canlı site)
//   node src/build.mjs --preview  → preview/  (göreli bağlantılı, CSS/JS gömülü önizleme)

import { mkdirSync, rmSync, writeFileSync, readFileSync, readdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join, relative, posix } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { site, districtOrder } from './config.mjs';
import { aiFor, aiImages } from './content/ai-hedefler.mjs';
import { isCC, CC_IMAGES } from './content/gorsel-politika.mjs';
import { services } from './content/services.mjs';
import { districts, districtBySlug } from './content/districts.mjs';
import { legalPages } from './content/pages.mjs';
import { parseFrontMatter } from './lib/markdown.mjs';
import { setImageManifest, setSahneGomulu, sahneler } from './templates/components.mjs';
import { fotolariYerlestir } from './templates/foto.mjs';
import { setAssets } from './templates/layout.mjs';
import * as P from './templates/pages.mjs';
import * as KBT from './templates/kb.mjs';
import * as BT from './templates/blog.mjs';
import * as MT from './templates/markalar.mjs';
import { ucretPage, UCRET_YOLU } from './templates/hesaplayici.mjs';
import { modelHubPage, gorselEnvanteriPage, ENVANTER_YOLU, kodBulucu, servisModelVerisi } from './templates/modeller.mjs';
import { MODELLER_YOLU } from '../content/modeller.mjs';
import { areaMapCss } from './templates/components.mjs';
import { BRANDS } from './content/markalar.mjs';
import { boilerDiagram } from './templates/diagram.mjs';
import { kb, KB_ROOT, CODES_ROOT, setBlogIndex, allCodes, codeAnchor, eskiKodYonlendirmeleri } from '../content/bilgi-merkezi.mjs';
import { brands as codeBrands } from '../content/hata-kodlari.mjs';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SRC = join(ROOT, 'src');
const PREVIEW = process.argv.includes('--preview');
const OUT = join(ROOT, PREVIEW ? 'preview' : 'dist');
const today = new Date().toISOString().slice(0, 10);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const write = (rel, content) => {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  // Yapay zekâ fotoğrafları: sayfanın ilgili bölümüne (content/foto-plani.mjs)
  if (rel.endsWith('index.html')) {
    const yeni = fotolariYerlestir('/' + rel.slice(0, -'index.html'.length), content);
    // Önizlemede sonradan eklenen fotoğraflar da yalnızca WebP ve dosya-göreli bağlantı kullanır
    content = PREVIEW && yeni !== content
      ? relativize(yeni.replace(/<source type="image\/avif"[^>]*>/g, '').replace(/ srcset="[^"]*"/g, '').replace(/ sizes="[^"]*"/g, ''), '/' + rel.slice(0, -'index.html'.length))
      : yeni;
  }
  writeFileSync(file, content);
};
const copy = (from, rel) => {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  copyFileSync(from, file);
};
const hash = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 10);

// ---------------------------------------------------------------- varlıklar
const minCss = (s) =>
  s
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,>])\s*/g, '$1')
    .replace(/:\s+/g, ':')
    .replace(/;}/g, '}')
    .trim();
let css = minCss(readFileSync(join(SRC, 'assets/css/site.css'), 'utf8'));
css += areaMapCss(); // hizmet bölgesi haritası pin konumları (CSP: satır içi stil yok)
const ucretJs = readFileSync(join(SRC, 'assets/js/ucret.js'), 'utf8');
// Önizlemede (tek dosya) hesaplayıcı betiği ana betiğe eklenir; canlıda yalnızca hesaplayıcı sayfasında yüklenir.
const js = readFileSync(join(SRC, 'assets/js/site.js'), 'utf8') + (PREVIEW ? '\n' + ucretJs : '');
const fonts = { latin: 'archivo-tr-latin.woff2', ext: 'archivo-tr-ext.woff2' };

let cssTag, jsTag;
if (PREVIEW) {
  // Önizleme ortamı yalnızca gömülü CSS/JS'e izin verir; fontlar data URI olarak eklenir.
  for (const f of Object.values(fonts)) {
    const b64 = readFileSync(join(SRC, 'assets/fonts', f)).toString('base64');
    css = css.replaceAll(`url(/assets/${f})`, `url(data:font/woff2;base64,${b64})`);
  }
  cssTag = `<style>${css}</style>`;
  jsTag = `<script>${js}</script>`;
} else {
  const fontNames = {};
  for (const [k, f] of Object.entries(fonts)) {
    const buf = readFileSync(join(SRC, 'assets/fonts', f));
    const name = f.replace('.woff2', `.${hash(buf)}.woff2`);
    fontNames[k] = name;
    copy(join(SRC, 'assets/fonts', f), `assets/${name}`);
    css = css.replaceAll(`url(/assets/${f})`, `url(/assets/${name})`);
  }
  const cssName = `site.${hash(css)}.css`;
  const jsName = `site.${hash(js)}.js`;
  write(`assets/${cssName}`, css);
  write(`assets/${jsName}`, js);
  const ucretName = `ucret.${hash(ucretJs)}.js`;
  write(`assets/${ucretName}`, ucretJs);
  setAssets({ extra: { ucret: `/assets/${ucretName}` }, css: `/assets/${cssName}`, js: `/assets/${jsName}`, fontLatin: `/assets/${fontNames.latin}`, fontExt: `/assets/${fontNames.ext}` });
}

// Görseller
const imgDir = join(SRC, 'assets/img');
const IMG_MANIFEST = JSON.parse(readFileSync(join(imgDir, 'manifest.json'), 'utf8'));
// Model fotoğrafı kullanılmaz (modeller yalnızca liste halinde, servis kaydına yönlendirir)
setImageManifest(IMG_MANIFEST);
// Önizleme yayını dosya sayısıyla sınırlı olduğundan önizlemede yalnızca WebP kullanılır.
{
  // Önizleme yayını 512 dosyayla sınırlı: önizlemede her görselin yalnızca en geniş WebP sürümü kullanılır.
  const imgManifest = JSON.parse(readFileSync(join(imgDir, 'manifest.json'), 'utf8'));
  const previewKeep = new Set(Object.entries(imgManifest).map(([n, m]) => `${n}-${m.widths[m.widths.length - 1]}.webp`));
  for (const f of readdirSync(imgDir)) {
    if (f.endsWith('.json') || f === 'modeller') continue; // model fotoğrafları kullanılmıyor
    if (CC_IMAGES.has(f.replace(/(-\d+)?\.(webp|avif|jpg)$/, ''))) continue; // stok fotoğraflar kullanılmıyor
    if (PREVIEW && !previewKeep.has(f)) continue;
    copy(join(imgDir, f), `images/${f}`);
  }
}
const brandDir = join(SRC, 'assets/brand');
for (const f of ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'logo.svg']) {
  if (existsSync(join(brandDir, f))) copy(join(brandDir, f), `icons/${f}`);
}
if (existsSync(join(brandDir, 'favicon.ico'))) copy(join(brandDir, 'favicon.ico'), 'favicon.ico');
if (existsSync(join(brandDir, 'og-kapak.jpg'))) copy(join(brandDir, 'og-kapak.jpg'), 'images/og-kapak.jpg');
copy(join(ROOT, 'public/brand/favicon.svg'), 'icons/favicon.svg');
// kodfoto: hata kodu rehberindeki model fotoğrafları (işletme arşivi; yalnızca hata kodu sayfalarında).
// Marka logoları (üreticilerin resmî sitelerinden, kurumsal renkleriyle; yalnızca cihaz markasını belirtmek için),
// statik konum ve bölge haritaları (© OpenStreetMap katkıda bulunanlar, ODbL). Önizlemede yalnızca büyük harita kullanılır.
// Paylaşım kartları (scripts/og-kartlari.mjs) yalnızca canlı derlemede: önizlemede gerekmez, dosya sınırı var.
for (const dir of PREVIEW ? ['markalar', 'harita', 'video', 'kodfoto'] : ['markalar', 'harita', 'video', 'kodfoto', 'og']) {
  for (const f of readdirSync(join(SRC, 'assets', dir))) {
    if (f.endsWith('.json') || (PREVIEW && /-\d+\.webp$/.test(f))) continue; // önizlemede yalnızca büyük sürüm
    copy(join(SRC, 'assets', dir, f), `images/${dir}/${f}`);
  }
}
// Kesit şemaları (özgün SVG)
for (const [name, svg] of Object.entries(KBT.diagramFiles(boilerDiagram))) write(`images/sema/${name}.svg`, svg);
// Özgün sahne çizimleri (content/sahneler.mjs). Önizlemede sayfalara gömülür; yalnızca kod akışı çizimleri dosya olarak yazılır.
setSahneGomulu(PREVIEW);
for (const s of sahneler) if (!PREVIEW || s.hedef.startsWith('kod:')) write(`images/sahne/${s.key}.svg`, s.svg);

// ---------------------------------------------------------------- blog
const blogDir = join(ROOT, 'content/blog');
const posts = readdirSync(blogDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const { data, body } = parseFrontMatter(readFileSync(join(blogDir, f), 'utf8'));
    return BT.parsePost(f.replace(/\.md$/, ''), data, body);
  })
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title, 'tr')));

// Yapay zekâ görselleri blog kapaklarının yerine geçer (src/content/ai-gorseller.json)
for (const p of posts) {
  const g = aiFor('blog:' + p.slug);
  if (g) { p.cover = g.name; p.coverAlt = g.title; }
  // Kendi görseli olmayan yazılar aynı fotoğrafları tekrar etmesin: yazıya özel özgün kapak tasarımı (src/templates/kapak.mjs)
  else if (isCC(p.cover) || !p.cover) { p.cover = undefined; p.coverArt = true; }
}

// İçerik yönetiminden gelen SEO üzerine yazmaları (content/seo.json)
const seo = JSON.parse(readFileSync(join(ROOT, 'content/seo.json'), 'utf8'));
for (const o of seo.hizmetler || []) {
  const svc = services.find((x) => x.slug === o.slug);
  if (!svc) { console.warn('seo.json: bilinmeyen hizmet', o.slug); continue; }
  if (o.title) svc.title = o.title;
  if (o.description) svc.description = o.description;
}

// ---------------------------------------------------------------- sayfalar
const pages = [];
const add = (path, html, { sitemap = true, priority = 0.6, changefreq = 'monthly', lastmod = today } = {}) =>
  pages.push({ path, html, sitemap, priority, changefreq, lastmod });

add('/', P.homePage(posts), { priority: 1.0, changefreq: 'weekly' });
add('/hizmetler/', P.servicesHub(), { priority: 0.9, changefreq: 'weekly' });
for (const s of services) add(`/hizmetler/${s.slug}/`, P.servicePage(s), { priority: s.group === 'ana' ? 0.9 : 0.8 });
add('/bolgeler/', P.districtsHub(), { priority: 0.8, changefreq: 'weekly' });
for (const d of districts) add(`/bolgeler/${d.path}/`, P.districtPage(d), { priority: 0.7 });
add('/markalar/', MT.brandHubPage(), { priority: 0.7 });
for (const b of BRANDS) add(`/markalar/${b.slug}-kombi-servisi/`, MT.brandPage(b), { priority: 0.7 });
setBlogIndex(posts);
// Teknik bilgi merkezi
add(KB_ROOT, KBT.kbHub(), { priority: 0.9, changefreq: 'weekly' });
add(`${KB_ROOT}arama/`, KBT.searchPage(), { sitemap: false });
for (const c of kb.categories) {
  if (c.external) continue;
  if (c.glossary) {
    add(c.path, KBT.glossaryPage(c), { priority: 0.7 });
    for (const t of c.items) add(t.path, KBT.termPage(t), { priority: 0.5, lastmod: t.updated });
    continue;
  }
  add(c.path, KBT.kbCategoryPage(c), { priority: 0.8, changefreq: 'weekly' });
  for (const a of c.items) {
    const render = c.slug === 'kombi-parcalari' ? KBT.partPage : c.slug === 'kombi-arizalari' ? KBT.faultPage : c.slug === 'kombi-markalari' ? KBT.brandGuidePage : KBT.articlePage;
    add(a.path, render(a), { priority: c.slug === 'kombi-arizalari' ? 0.8 : 0.7, lastmod: a.updated });
  }
}
add(CODES_ROOT, KBT.codesHub(), { priority: 0.9, changefreq: 'weekly' });
for (const b of codeBrands) add(`${CODES_ROOT}${b.slug}/`, KBT.codesBrandPage(b), { priority: b.verified ? 0.8 : 0.5 });
for (const b of KBT.modelMarkalari) if (!codeBrands.some((x) => x.slug === b.slug)) add(`${CODES_ROOT}${b.slug}/`, KBT.modelMarkaPage(b), { priority: 0.6 });
// Önizleme sürümü en fazla 511 dosya tutabilir: önizlemede bir markanın tüm kod sayfaları tek dosyada toplanır
// (/kombi-hata-kodlari/<marka>/kod/index.html?k=<kod>). Canlı derlemede her kod sayfası ayrı yazılır.
const CODE_BUNDLE = (slug) => `${CODES_ROOT}${slug}/kod/`;
const codeSlugOf = (path) => path.split('/').filter(Boolean).pop();
const MODEL_BUNDLE = (slug) => `${CODES_ROOT}${slug}/model/`;
const codeAliasMap = new Map(PREVIEW ? [...allCodes.map((x) => [x.path, `${CODE_BUNDLE(x.b.slug)}index.html?k=${codeSlugOf(x.path)}`]), ...KBT.modeller.map((m) => [m.path, `${MODEL_BUNDLE(m.markaSlug)}index.html?k=${m.slug}`])] : []);
const codeAlias = (s) => (codeAliasMap.size ? s.replace(/"(\/kombi-hata-kodlari\/[a-z0-9-]+\/(?:model\/)?[a-z0-9-]+\/)"/g, (m, u) => (codeAliasMap.has(u) ? `"${codeAliasMap.get(u)}"` : m)) : s);
const codePages = [];
for (const x of allCodes) {
  if (codeSlugOf(x.path) === 'kod') throw new Error(`Kod adresi önizleme paketiyle çakışıyor: ${x.path}`);
  if (PREVIEW) codePages.push({ bundle: CODE_BUNDLE(x.b.slug), key: codeSlugOf(x.path), g: `Hata kodları · ${x.b.name}`, html: KBT.codePage(x) });
  else add(x.path, KBT.codePage(x), { priority: 0.6 });
}
for (const m of KBT.modeller) {
  if (PREVIEW) codePages.push({ bundle: MODEL_BUNDLE(m.markaSlug), key: m.slug, g: `Model kod tabloları · ${m.marka}`, html: KBT.modelPage(m) });
  else add(m.path, KBT.modelPage(m), { priority: 0.5 });
}
// Şofben hata kodları: ayrı bölüm (önizlemede de ayrı dosya; az sayıda sayfa)
add(KBT.SOFBEN_ROOT, KBT.sofbenHub(), { priority: 0.7, changefreq: 'monthly' });
for (const b of KBT.sofbenMarkalari) if (b.modeller.length > 1) add(`${KBT.SOFBEN_ROOT}${b.slug}/`, KBT.sofbenMarkaPage(b), { priority: 0.5 });
for (const m of KBT.sofbenModeller) add(m.path, KBT.modelPage(m), { priority: 0.5 });
// Servis kaydı formu ve kod bulucu: marka → modeller ve markanın genel hata kodları
write('servis-modelleri.json', JSON.stringify(servisModelVerisi()));
write('arama-dizini.json', codeAlias(JSON.stringify(KBT.searchIndex(posts, services))));
const blogPages = Math.ceil(posts.length / BT.PER_PAGE);
for (let n = 1; n <= blogPages; n++) add(n === 1 ? '/blog/' : `/blog/sayfa/${n}/`, BT.blogIndex(posts, n), { priority: n === 1 ? 0.7 : 0.4, changefreq: 'weekly' });
for (const c of BT.blogCategories) add(`/blog/kategori/${c.slug}/`, BT.blogCategoryPage(c, posts), { priority: 0.5, changefreq: 'weekly' });
for (const p of posts) add(`/blog/${p.slug}/`, BT.blogPost(p, posts), { priority: 0.6, lastmod: p.updated });
add('/hakkimizda/', P.aboutPage(), { priority: 0.5, changefreq: 'yearly' });
add('/iletisim/', P.contactPage(), { priority: 0.7, changefreq: 'yearly' });
add('/servis-kaydi/', P.formPage(), { priority: 0.8, changefreq: 'yearly' });
add(UCRET_YOLU, ucretPage(), { priority: 0.9, changefreq: 'weekly' });
add(MODELLER_YOLU, modelHubPage(), { priority: 0.8, changefreq: 'weekly' });
add(ENVANTER_YOLU, gorselEnvanteriPage(), { sitemap: false });
add('/sss/', P.faqPage(), { priority: 0.6 });
add('/gorsel-kaynaklari/', P.creditsPage(), { priority: 0.2, changefreq: 'yearly' });
for (const slug of Object.keys(legalPages)) add(`/${slug}/`, P.legalPage(slug), { priority: 0.2, changefreq: 'yearly' });
add('/404.html', P.notFoundPage(), { sitemap: false });

const outFile = (path) => (path.endsWith('.html') ? path.slice(1) : posix.join(path.slice(1), 'index.html'));
// Önizlemede ana sayfa ana-sayfa/ klasörüne yazılır; kök sayfa düzenleme ekranıdır.
const PREVIEW_HOME = 'ana-sayfa/index.html';
const pageFile = (path) => (PREVIEW && path === '/' ? PREVIEW_HOME : outFile(path));

// Önizlemede kök-göreli bağlantıları dosya-göreli hale getirir (…/index.html).
function relativize(html, fromPath) {
  const fromDir = posix.dirname('/' + pageFile(fromPath));
  return html.replace(/(href|src|action|poster)="(\/[^"]*)"/g, (m, attr, url) => {
    if (url.startsWith('//')) return m;
    let [p, hashPart] = url.split('#');
    let query = '';
    if (p.includes('?')) [p, query] = p.split('?');
    if (p === '' && hashPart !== undefined) return m;
    let target = p.endsWith('/') ? p + 'index.html' : p;
    if (!/\.[a-z0-9]+$/i.test(target)) target += '/index.html';
    if (target === '/index.html') target = '/' + PREVIEW_HOME;
    let rel = posix.relative(fromDir, target) || 'index.html';
    return `${attr}="${rel}${query ? '?' + query : ''}${hashPart !== undefined ? '#' + hashPart : ''}"`;
  }).replace(/srcset="([^"]+)"/g, (m, set) =>
    `srcset="${set.split(', ').map((part) => {
      const [u, w] = part.split(' ');
      return u.startsWith('/') ? `${posix.relative(fromDir, u)} ${w}` : part;
    }).join(', ')}"`
  );
}

// Yabancı marka adları büyük harfe çevrilen başlık ve düğmelerde Türkçe kurala göre “VAİLLANT” olmasın diye
// yalnızca metin düğümlerinde lang="en" ile işaretlenir (ekran okuyucular da adı doğru telaffuz eder).
const FOREIGN_BRANDS = /\b(Vaillant|Bosch|Buderus|Viessmann|Ariston|Protherm|Ferroli)\b/g;
const markForeign = (s) => s.replace(/<(h[1-3]|strong|a class="btn[^"]*"|span class="logocard__name")([^>]*)>([\s\S]*?)<\/(h[1-3]|strong|a|span)>/g, (m, open, attrs, inner, close) =>
  /<(h[1-3]|strong|a|span)\b/.test(inner) && open.startsWith('h') === false ? m
    : `<${open}${attrs}>${inner.replace(/(^|>)([^<]+)/g, (mm, gt, text) => gt + text.replace(FOREIGN_BRANDS, '<span lang="en">$1</span>'))}</${close}>`);

// Büyük harfe çevrilen başlıklarda birimler yazıldığı gibi kalsın (“kWh”, “KWH” olmasın)
const BIRIM = /(^|[\s(])(kWh|kW|kcal\/h|mbar|m³)(?=[\s,.?)!:;]|$)/g;
const markUnits = (s) => s.replace(/<(h[1-3])([^>]*)>([\s\S]*?)<\/\1>/g, (m, t, a, inner) =>
  `<${t}${a}>${inner.replace(/(^|>)([^<]+)/g, (mm, gt, text) => gt + text.replace(BIRIM, '$1<span class="birim">$2</span>'))}</${t}>`);

// Önizleme: CSS/JS gömülür, yalnızca WebP kullanılır, bağlantılar dosya-göreli olur.
const previewize = (html, path) => relativize(codeAlias(html
  .replace(/<link rel="stylesheet" href="[^"]+">/, () => cssTag)
  .replace(/<script src="[^"]+" defer><\/script>/, () => jsTag)
  .replace(/<link rel="preload"[^>]+>\n?/g, '')
  .replace(/<link rel="manifest"[^>]+>\n?/, '')
  .replace('<html lang="tr"', () => `<html lang="tr" data-env="preview" data-kok="${(posix.relative(posix.dirname('/' + pageFile(path)), '/') || '.') + '/'}"`)
  .replace(/<source type="image\/avif"[^>]*>/g, '')
  .replace(/ srcset="[^"]*"/g, '')
  .replace(/ sizes="[^"]*"/g, '')
  // Önizleme penceresi dış çerçeveleri engeller: Google haritası yerine statik konum haritası görünür
  .replace(/<iframe class="mapbox__frame"[^>]*><\/iframe>/g, '')), path);

for (const p of pages) {
  const html = markUnits(markForeign(p.html)).replace('<!--KOD-BULUCU-->', () => kodBulucu());
  write(pageFile(p.path), PREVIEW ? previewize(html, p.path) : html);
}

// Önizleme: marka başına hata kodu paketi. Sayfa iskeleti (üst bilgi, alt bilgi, CSS/JS) bir kez yazılır; her kodun
// <main> içeriği gömülü JSON'da tutulur ve adresteki ?k=<kod> değerine göre yerine yazılır. Tekrarlanan gömülü
// çizimler (data URI) bir kez saklanır.
const codeBundles = [];
if (PREVIEW) {
  const MAIN_OPEN = '<main id="icerik" tabindex="-1">';
  const byBrand = new Map();
  for (const c of codePages) {
    if (!byBrand.has(c.bundle)) byBrand.set(c.bundle, []);
    byBrand.get(c.bundle).push(c);
  }
  for (const [bundlePath, list] of byBrand) {
    const pool = [];
    const poolIdx = new Map();
    const entries = {};
    let shell = '';
    for (const { key, g, html: raw } of list) {
      const html = previewize(markForeign(raw), bundlePath);
      const a = html.indexOf(MAIN_OPEN) + MAIN_OPEN.length;
      const b = html.lastIndexOf('</main>');
      const main = html.slice(a, b).replace(/src="(data:image\/svg\+xml,[^"]*)"/g, (m, uri) => {
        if (!poolIdx.has(uri)) { poolIdx.set(uri, pool.length); pool.push(uri); }
        return `src="__S${poolIdx.get(uri)}__"`;
      });
      const unesc = (t) => t.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
      const ab = html.match(/<nav class="action-bar"[\s\S]*?<\/nav>/)[0];
      entries[key] = {
        t: unesc(html.match(/<title>([^<]*)<\/title>/)[1]),
        d: unesc(html.match(/<meta name="description" content="([^"]*)">/)[1]),
        w: unesc(ab.match(/href="(https:\/\/wa\.me\/[^"]+)"/)[1]),
        m: main,
      };
      if (!shell) shell = html.slice(0, a) + '__KOD_MAIN__' + html.slice(b);
      codeBundles.push({ p: `${bundlePath}?k=${key}`, t: (raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1], g });
    }
    const data = JSON.stringify({ s: pool, k: entries, b: '../index.html' }).replace(/</g, '\\u003c');
    const writer = `<script type="application/json" id="kod-veri">${data}</script>
<script>(function(){var D=JSON.parse(document.getElementById('kod-veri').textContent);var q=/[?&]k=([a-z0-9-]+)/.exec(location.search);var e=q&&D.k[q[1]];
if(!e){document.title='Hata kodu bulunamadı | Kombi 7/24 Ankara';document.write('<section class="phero phero--light phero--compact"><div class="wrap"><h1>Hata kodu bulunamadı</h1><p class="phero__lead">Aradığınız kod sayfası bulunamadı. <a href="'+D.b+'">Hata kodu tablosuna dönün</a>.</p></div></section>');return;}
document.title=e.t;var m=document.querySelector('meta[name="description"]');if(m)m.setAttribute('content',e.d);window.__kodWa=e.w;
document.write(e.m.replace(/__S(\\d+)__/g,function(_,i){return D.s[+i];}));})();</script>`;
    const tail = `<script>(function(){var w=window.__kodWa;if(!w)return;var a=document.querySelectorAll('.action-bar a[data-track="whatsapp_click"],a.wa-float');for(var i=0;i<a.length;i++)a[i].href=w;})();</script>`;
    write(pageFile(bundlePath), shell
      .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/, '')
      .replace('__KOD_MAIN__', () => writer)
      .replace('</body>', () => tail + '</body>'));
  }
}

// Önizleme yayınının ana sayfası (scripts/onizleme-kabuk.html): araç çubuğu olmadan doğrudan sitenin ana sayfasını açar.
if (PREVIEW) {
  copy(join(ROOT, 'public/brand/png/og-kapak-1200x630.jpg'), 'thumb.jpg'); // galeri kartı küçük resmi
  const KB_GROUP = {};
  for (const p of pages) {
    const m = p.path.match(/^\/kombi-teknik-bilgi-merkezi\/([^/]+)\/$/);
    if (m) KB_GROUP[m[1]] = (p.html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1];
  }
  const clean = (t) => String(t || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  const groupOf = (path) => {
    if (path === '/' || /^\/(hakkimizda|iletisim|servis-kaydi|sss)\//.test(path)) return 'Ana sayfa ve kurumsal';
    if (path.startsWith('/hizmetler/')) return 'Hizmetler';
    if (path.startsWith('/bolgeler/')) return 'Hizmet bölgeleri';
    if (path.startsWith('/kombi-hata-kodlari/')) return 'Hata kodları';
    if (path.startsWith('/blog/')) return 'Blog';
    const kb = path.match(/^\/kombi-teknik-bilgi-merkezi\/([^/]+)\//);
    if (kb && KB_GROUP[kb[1]]) return 'Bilgi merkezi · ' + clean(KB_GROUP[kb[1]]);
    if (path.startsWith('/kombi-teknik-bilgi-merkezi/')) return 'Bilgi merkezi';
    return 'Yasal ve diğer';
  };
  const list = pages
    .filter((p) => p.path !== '/404.html' && p.path !== '/kombi-teknik-bilgi-merkezi/arama/')
    .map((p) => {
      const h1 = clean((p.html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]);
      const t = p.path === '/' ? 'Ana sayfa' : h1 || clean((p.html.match(/<title>([^<]*)<\/title>/) || [])[1]).split(' | ')[0];
      return { p: p.path, t, g: groupOf(p.path) };
    })
    .concat(codeBundles.map((c) => ({ p: c.p, t: clean(c.t), g: c.g })));
  const groups = [];
  for (const it of list) {
    let g = groups.find((x) => x.g === it.g);
    if (!g) groups.push((g = { g: it.g, items: [] }));
    g.items.push(it);
  }
  const escH = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const options = groups
    .map((g) => `<optgroup label="${escH(g.g)}">${g.items.map((it) => `<option value="${escH(it.p)}">${escH(it.t)}</option>`).join('')}</optgroup>`)
    .join('');
  const pagesJson = JSON.stringify(list.map(({ p, t }) => ({ p, t }))).replace(/</g, '\\u003c');
  const logo = readFileSync(join(ROOT, 'public/brand/sembol.svg'), 'utf8').replace(/<\?xml[^>]*>\s*/, '').replace(/ width="64" height="64"/, '').replace('role="img" aria-label="Kombi 7/24 Ankara"', 'aria-hidden="true"');
  void logo; void options; void pagesJson; // sayfa listesi artık yalnızca kontrol için üretilir
  write('_artifact-main.html', readFileSync(join(ROOT, 'scripts/onizleme-kabuk.html'), 'utf8'));
}

// ---------------------------------------------------------------- SEO ve Netlify dosyaları
if (!PREVIEW) {
  // lastmod: sayfanın JSON-LD dateModified değeri (blog ve bilgi merkezi), yoksa derleme günü.
  // image:image: sayfaya özel paylaşım görseli (genel kapak değilse) Google Görseller'e bildirilir.
  const xmlEsc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const sm = pages
    .filter((p) => p.sitemap)
    .map((p) => {
      const mod = (p.html.match(/"dateModified":"(\d{4}-\d{2}-\d{2})/) || [])[1] || p.lastmod;
      const og = (p.html.match(/<meta property="og:image" content="([^"]+)"/) || [])[1];
      // Sayfada kullanılan özgün çizimler de (kod sayfalarındaki ortak süs çizimleri hariç) eklenir.
      const imgs = [...(og && !og.endsWith('/images/og-kapak.jpg') ? [og] : []), ...new Set([...p.html.matchAll(/<img class="sahne" src="(\/images\/sahne\/[a-z0-9-]+\.svg)"/g)].map((m) => site.url + m[1]))];
      const img = imgs.map((u) => `\n    <image:image>\n      <image:loc>${xmlEsc(u)}</image:loc>\n    </image:image>`).join('');
      return `  <url>\n    <loc>${site.url}${p.path}</loc>\n    <lastmod>${mod}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority.toFixed(1)}</priority>${img}\n  </url>`;
    })
    .join('\n');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${sm}\n</urlset>\n`);

  write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /kombi-teknik-bilgi-merkezi/arama/\nDisallow: /yonetim/\n\nSitemap: ${site.url}/sitemap.xml\n`);

  const redirects = [
    '# Eski veya alternatif adresler → yeni sayfalar (kalıcı 301)',
    '/ankara-kombi-servisi /  301',
    '/ankara-kombi-servisi/ /  301',
    '/ankara-kombi-bakimi/* /hizmetler/kombi-bakimi/  301',
    '/ankara-kombi-ariza-servisi/* /hizmetler/kombi-tamirati/  301',
    '/ankara-kombi-tamiri/* /hizmetler/kombi-tamirati/  301',
    '/ankara-petek-temizligi/* /hizmetler/petek-temizligi/  301',
    '/ankara-acil-kombi-servisi/* /hizmetler/kombi-tamirati/  301',
    '/hizmetler/kombi-servisi/* /hizmetler/  301',
    '/hizmetler/kombi-ariza-tamiri/* /hizmetler/kombi-tamirati/  301',
    '/hizmetler/ariza-tespiti/* /hizmetler/kombi-ariza-tespiti/  301',
    '/servis-ucreti-hesapla /fiyat-teklifi/  301',
    '/servis-ucreti-hesapla/* /fiyat-teklifi/  301',
    '/hizmetler/kombi-teknik-kontrol/* /hizmetler/kombi-ariza-tespiti/  301',
    '/hizmetler/kalorifer-tesisati/* /hizmetler/petek-temizligi/  301',
    '/hizmetler/parca-degisimi/* /hizmetler/kombi-tamirati/  301',
    '/hizmetler/acil-kombi-servisi/* /hizmetler/kombi-tamirati/  301',
    '/hizmetler/kombi-sicak-su-sorunu/* /kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-sicak-su-vermiyor/  301',
    '/hizmetler/kombi-isitma-sorunu/* /kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-petekleri-isitmiyor/  301',
    '/hizmetler/kombi-basinc-sorunu/* /kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-basinc-dusuruyor/  301',
    '/hizmetler/kombi-su-kacagi/* /kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-su-akitiyor/  301',
    '# Sitede yer almayan markalar',
    '/kombi-teknik-bilgi-merkezi/kombi-markalari/immergas/* /kombi-teknik-bilgi-merkezi/kombi-markalari/  301',
    ...['beko', 'daikin', 'warmhaus'].flatMap((m) => [`/kombi-hata-kodlari/${m}/* /kombi-hata-kodlari/  301`, `/kombi-teknik-bilgi-merkezi/kombi-markalari/${m}/* /kombi-teknik-bilgi-merkezi/kombi-markalari/  301`]),
    '/bolgeler/batikent-kombi-servisi/* /bolgeler/yenimahalle-kombi-servisi/  301',
    ...districtOrder.map((s) => `/${districtBySlug[s].path}/* /bolgeler/${districtBySlug[s].path}/  301`),
    '/iletisim.html /iletisim/  301',
    '# Bilgi merkezi ve hata kodları: eski blog yazısı ve kısa adresler',
    '/blog/kombi-hata-kodlari/* /kombi-hata-kodlari/  301',
    '/blog/kombi-su-basinci-kac-olmali/* /kombi-teknik-bilgi-merkezi/kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali/  301',
    '/blog/kombi-neden-ses-yapar/* /kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-ses-yapiyor/  301',
    '/blog/petek-ustu-sicak-alti-soguk/* /kombi-teknik-bilgi-merkezi/petek-ve-kalorifer-tesisati/petek-neden-alttan-soguk-kalir/  301',
    '/hata-kodlari/* /kombi-hata-kodlari/:splat  301',
    '/bilgi-merkezi/* /kombi-teknik-bilgi-merkezi/:splat  301',
    '/teknik-bilgi/* /kombi-teknik-bilgi-merkezi/:splat  301',
    '/servis-kaydi.html /servis-kaydi/  301',
    '/tesekkurler/* /servis-kaydi/  301',
    '/kayit /#kayit  301',
    '# Model sayfaları kaldırıldı: modeller /kombiler/ listesinde, servis kaydına yönlendirir',
    ...BRANDS.map((b) => `/kombiler/${b.slug}/* /kombiler/#${b.slug}  301`),
    '# Modele göre ayrılmış eski hata kodu sayfaları → markanın genel kod sayfası',
    ...eskiKodYonlendirmeleri.map(([eski, yeni]) => `${eski} ${yeni}  301`),
    '# Eski görseller',
    '/images/gercek-2.jpg /images/saha-kontrol.jpg  301',
    '/images/gercek-3.jpg /images/saha-kontrol.jpg  301',
    '/images/gercek-4.jpg /images/saha-bakim.jpg  301',
    '/images/gercek-5.jpg /images/saha-ariza.jpg  301',
    '/images/gercek-6.jpg /images/saha-revizyon.jpg  301',
    '/images/petek-temizligi.jpg /images/saha-petek.jpg  301',
    '/images/logo-alev.png /icons/icon-512.png  301',
    '/images/app-icon.png /icons/icon-512.png  301',
    '/images/favicon.svg /icons/favicon.svg  301',
  ];
  write('_redirects', redirects.join('\n') + '\n');

  const csp = [
    "default-src 'self'",
    "script-src 'self' https://www.googletagmanager.com",
    "style-src 'self'",
    "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
    "font-src 'self'",
    "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
    "frame-src https://www.google.com",
    "frame-ancestors 'self'",
    "form-action 'self' https://wa.me https://api.whatsapp.com",
    "base-uri 'self'",
    "object-src 'none'",
    "manifest-src 'self'",
    "worker-src 'self'",
    'upgrade-insecure-requests',
  ].join('; ');
  // Güvenlik başlıkları: CSP site bölümlerine ayrı ayrı uygulanır; böylece /yonetim/ altındaki içerik yönetim
  // aracı (Decap CMS) kendi daha geniş politikasıyla çalışabilir (Netlify aynı başlığı birleştirdiği için).
  const common = `  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=(), usb=()\n  X-Frame-Options: SAMEORIGIN\n  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload\n  Cross-Origin-Opener-Policy: same-origin\n`;
  const sections = [...new Set(pages.map((p) => p.path.split('/')[1]).filter((x) => x && x !== 'yonetim' && !x.endsWith('.html')))].sort();
  const cmsCsp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-eval' https://unpkg.com",
    "style-src 'self' 'unsafe-inline' https://unpkg.com",
    "img-src 'self' data: blob: https://*.githubusercontent.com",
    "font-src 'self' data:",
    "connect-src 'self' https://api.github.com https://api.netlify.com http://localhost:8081",
    "frame-src 'self'",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "object-src 'none'",
  ].join('; ');
  const blocks = [
    `/\n  Content-Security-Policy: ${csp}\n${common}`,
    `/*.html\n  Content-Security-Policy: ${csp}\n${common}`,
    ...sections.map((sec) => `/${sec}/*\n  Content-Security-Policy: ${csp}\n${common}`),
    `/yonetim/*\n  Content-Security-Policy: ${cmsCsp}\n${common}  X-Robots-Tag: noindex, nofollow\n  Cache-Control: no-cache\n`,
    `/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`,
    `/images/*\n  Cache-Control: public, max-age=2592000\n`,
    `/icons/*\n  Cache-Control: public, max-age=2592000\n`,
    `/sw.js\n  Cache-Control: no-cache\n`,
  ];
  write('_headers', blocks.join('\n'));

  // İçerik yönetimi (Decap CMS): blog yazıları ve hizmet SEO alanları. GitHub OAuth kurulumu gerektirir (README).
  write('yonetim/icerik/index.html', `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>İçerik yönetimi | Kombi 7/24 Ankara</title>
<link rel="cms-config-url" type="text/yaml" href="/yonetim/icerik/config.yml">
</head>
<body>
<script src="https://unpkg.com/decap-cms@3.17.3/dist/decap-cms.js"></script>
</body>
</html>
`);
  const imageNames = Object.keys(JSON.parse(readFileSync(join(imgDir, 'manifest.json'), 'utf8'))).sort();
  const yq = (s) => `'${String(s).replace(/'/g, "''")}'`;
  write('yonetim/icerik/config.yml', `# Decap CMS yapılandırması — Kombi 7/24 Ankara
# Kurulum: README.md → "İçerik yönetimi". "repo" satırını kendi GitHub deponuzla değiştirin.
backend:
  name: github
  repo: KULLANICI/DEPO
  branch: main
  base_url: https://api.netlify.com
local_backend: true
locale: tr
publish_mode: editorial_workflow
media_folder: kombi724ankara/src/images-src/cms
public_folder: /images
collections:
  - name: blog
    label: Blog yazıları
    label_singular: Blog yazısı
    folder: kombi724ankara/content/blog
    create: true
    delete: true
    slug: '{{slug}}'
    extension: md
    format: frontmatter
    summary: '{{title}} — {{category}}'
    fields:
      - { label: Başlık, name: title, widget: string }
      - { label: SEO başlığı, name: seoTitle, widget: string, required: false, hint: 'En fazla ~60 karakter. Boşsa "Başlık | Kombi 7/24 Ankara" kullanılır.' }
      - { label: Meta açıklama, name: description, widget: text, hint: '120–160 karakter önerilir.' }
      - { label: Yayın tarihi, name: date, widget: datetime, format: 'YYYY-MM-DD', date_format: 'YYYY-MM-DD', time_format: false }
      - { label: Güncelleme tarihi, name: updated, widget: datetime, format: 'YYYY-MM-DD', date_format: 'YYYY-MM-DD', time_format: false }
      - label: Kategori
        name: category
        widget: select
        options:
${BT.blogCategories.map((c) => `          - { label: ${yq(c.name)}, value: ${c.slug} }`).join('\n')}
      - label: Kapak görseli
        name: cover
        widget: select
        hint: 'Lisanslı görsel havuzundan seçin. Yeni görsel eklemek için scripts/images.py ve research/gorsel-kaynaklari.md güncellenmelidir.'
        options: [${imageNames.map((n) => yq(n)).join(', ')}]
      - { label: Kapak görseli açıklaması (alt metin), name: coverAlt, widget: string }
      - { label: Öne çıkan, name: featured, widget: boolean, required: false, default: false }
      - { label: İlgili hizmetler (virgülle), name: services, widget: string, required: false, hint: 'ör. kombi-bakimi, petek-temizligi' }
      - { label: Bilgi merkezi bağlantıları (virgülle), name: kb, widget: string, required: false, hint: 'ör. kombi-arizalari/kombi-basinc-dusuruyor' }
      - { label: İlgili yazılar (virgülle), name: related, widget: string, required: false }
      - { label: Kaynakça, name: sources, widget: text, required: false, hint: 'Başlık | adres; Başlık | adres' }
      - { label: Metin, name: body, widget: markdown, hint: 'Sık sorulan sorular için "## Sık sorulan sorular" başlığı ve altına "### Soru" + cevap paragrafı yazın.' }
  - name: ayarlar
    label: SEO ayarları
    files:
      - name: hizmetler
        label: Hizmet sayfaları SEO başlık ve açıklamaları
        file: kombi724ankara/content/seo.json
        fields:
          - { label: Açıklama, name: aciklama, widget: hidden }
          - label: Hizmetler
            name: hizmetler
            widget: list
            fields:
              - label: Hizmet
                name: slug
                widget: select
                options: [${services.map((x) => yq(x.slug)).join(', ')}]
              - { label: SEO başlığı, name: title, widget: string, required: false }
              - { label: Meta açıklama, name: description, widget: text, required: false }
      - name: fiyatlar
        label: Fiyat notları (sitede gösterilmez)
        file: kombi724ankara/content/fiyatlar.json
        editor: { preview: false }
        fields:
          - { label: Açıklama, name: _aciklama, widget: hidden }
          - { label: Son güncelleme, name: guncelleme, widget: datetime, format: 'YYYY-MM-DD', date_format: 'YYYY-MM-DD', time_format: false }
          - { label: Onaylayan, name: onaylayan, widget: string, required: false }
          - { label: 'Fiyatlar KDV dahil mi?', name: kdvDahil, widget: boolean, required: false }
          - { label: Yuvarlama (TL), name: yuvarlama, widget: number, value_type: int }
          - { label: Kaynaklar, name: kaynaklar, widget: hidden }
${['hizmetler', 'parcalar', 'ulasim'].map((n) => `          - label: ${{ hizmetler: 'Hizmetler', parcalar: 'Parça değişimleri (parça + işçilik)', ulasim: 'Ulaşım bedeli kademeleri' }[n]}
            name: ${n}
            widget: list
            summary: '{{fields.ad}} — {{fields.min}}–{{fields.max}} TL ({{fields.durum}})'
            fields:
              - { label: Kimlik, name: id, widget: string, hint: 'Değiştirmeyin (hesaplayıcı bu adı kullanır).' }
              - { label: Ad, name: ad, widget: string }
${n === 'hizmetler' ? "              - { label: Açıklama, name: aciklama, widget: text, required: false }\n" : ''}              - { label: En düşük (TL), name: min, widget: number, value_type: int, required: false }
              - { label: En yüksek (TL), name: max, widget: number, value_type: int, required: false }
              - { label: Durum, name: durum, widget: select, options: [ { label: 'Onaylı (canlıda görünür)', value: onayli }, { label: 'Taslak (yalnızca önizleme)', value: taslak }, { label: 'Boş (Teklif alın)', value: bos } ] }
              - { label: Kaynak, name: kaynak, widget: string, required: false }`).join('\n')}
          - label: Petek temizliği
            name: petek
            widget: object
            fields:
              - { label: Ad, name: ad, widget: string }
              - { label: Açıklama, name: aciklama, widget: text }
              - { label: Petek başı en düşük (TL), name: petekBasiMin, widget: number, value_type: int, required: false }
              - { label: Petek başı en yüksek (TL), name: petekBasiMax, widget: number, value_type: int, required: false }
              - { label: En az petek sayısı, name: asgariPetek, widget: number, value_type: int }
              - { label: Büyük petek katsayısı, name: buyukPetekKatsayi, widget: number, value_type: float }
              - { label: Hiç temizlenmemiş tesisat katsayısı, name: ilkTemizlikKatsayi, widget: number, value_type: float }
              - { label: Durum, name: durum, widget: select, options: [ onayli, taslak, bos ] }
              - { label: Kaynak, name: kaynak, widget: string, required: false }
          - label: Paketler
            name: paketler
            widget: list
            summary: '{{fields.ad}} — %{{fields.indirimYuzde}} ({{fields.durum}})'
            fields:
              - { label: Kimlik, name: id, widget: string }
              - { label: Ad, name: ad, widget: string }
              - { label: İçerik, name: icerik, widget: string }
              - { label: İndirim (%), name: indirimYuzde, widget: number, value_type: int }
              - { label: Durum, name: durum, widget: select, options: [ onayli, taslak, bos ] }
              - { label: Kaynak, name: kaynak, widget: string, required: false }
          - label: İlçeler ve mesafe kademeleri
            name: bolgeler
            widget: list
            summary: '{{fields.ilce}} — {{fields.km}} km ({{fields.kademe}})'
            fields:
              - { label: İlçe, name: ilce, widget: string }
              - { label: Merkeze uzaklık (km), name: km, widget: string }
              - { label: Kademe, name: kademe, widget: select, options: [ yakin, orta, uzak ] }
          - { label: Fiyatı etkileyen unsurlar, name: etkenler, widget: list, field: { label: Unsur, name: unsur, widget: string } }
`);

  write(
    'manifest.webmanifest',
    JSON.stringify(
      {
        name: site.name,
        short_name: 'Kombi 7/24',
        description: 'Ankara kombi teknik servisi',
        lang: 'tr',
        start_url: '/',
        display: 'browser',
        background_color: '#ffffff',
        theme_color: site.themeColor,
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      null,
      2
    )
  );

  // Eski sitedeki servis çalışanını (kombi724-v*) temizleyen, kendini kaldıran çalışan.
  write(
    'sw.js',
    `// Önceki sürümün önbelleğini temizler ve kendini kaldırır. Yeni sitede servis çalışanı kullanılmaz.\nself.addEventListener('install', () => self.skipWaiting());\nself.addEventListener('activate', (event) => {\n  event.waitUntil((async () => {\n    const keys = await caches.keys();\n    await Promise.all(keys.filter((k) => k.startsWith('kombi724')).map((k) => caches.delete(k)));\n    await self.registration.unregister();\n  })());\n});\n`
  );

  const llms = [
    `# ${site.name}`,
    '',
    '> Ankara’nın 9 ilçesinde kombi arıza tamiri, periyodik bakım, makineli petek temizliği ve kombi teknik servis hizmeti veren, Keçiören merkezli profesyonel kombi teknik servisi.',
    '',
    '## İletişim',
    `- Telefon ve WhatsApp: ${site.phone.display} (${site.phone.e164})`,
    `- Adres: ${site.address.street}, ${site.address.postalCode} ${site.address.district} / ${site.address.city}`,
    `- Servis talepleri: ${site.hours.label}`,
    `- Online servis kaydı: ${site.url}/servis-kaydi/`,
    `- Google Haritalar: ${site.mapsUrl}`,
    ...site.social.map((x) => `- ${x.name}: ${x.url}`),
    '',
    '## Hizmetler',
    ...services.map((s) => `- [${s.name}](${site.url}/hizmetler/${s.slug}/): ${s.short}`),
    '',
    '## Hizmet bölgeleri',
    ...districtOrder.map((s) => `- [${districtBySlug[s].name}](${site.url}/bolgeler/${districtBySlug[s].path}/)`),
    '',
    '## Hizmet verilen kombi markaları',
    ...BRANDS.map((b) => `- [${b.name} kombi bakım ve tamiri](${site.url}/markalar/${b.slug}-kombi-servisi/)`),
    '- Listede olmayan markalar dahil tüm marka kombilere hizmet verilir.',
    '',
    '## Kombi rehberi',
    ...posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}/)`),
    '',
    '## Not',
    'Kombi 7/24 Ankara profesyonel bir kombi teknik servisidir; kombi üreticilerinin yetkili servisi değildir.',
  ];
  write('llms.txt', llms.join('\n') + '\n');
}

console.log(`${PREVIEW ? 'Önizleme' : 'Canlı site'} oluşturuldu: ${relative(process.cwd(), OUT) || '.'} — ${pages.length} sayfa`);
