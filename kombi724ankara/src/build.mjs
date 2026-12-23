#!/usr/bin/env node
// Statik site üretici. Bağımlılık gerektirmez (yalnızca Node.js 18+).
//   node src/build.mjs            → dist/     (Netlify'a yüklenecek canlı site)
//   node src/build.mjs --preview  → preview/  (özel Claude önizlemesi: göreli adresler, seçilmiş sayfalar; src/lib/onizleme.mjs)

import { mkdirSync, rmSync, writeFileSync, readFileSync, readdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join, relative, posix } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { site, districtOrder } from './config.mjs';
import { aiFor } from './content/ai-hedefler.mjs';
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
import { modelHubPage, gorselEnvanteriPage, ENVANTER_YOLU, servisModelVerisi } from './templates/modeller.mjs';
import { MODELLER_YOLU } from '../content/modeller.mjs';
import { areaMapCss } from './templates/components.mjs';
import { homePage } from './templates/anasayfa.mjs';
import { ucNoktaCss } from './templates/uc-boyut.mjs';
import { gorselListesi, onizlemeSayfa, onizlemeSec, panelListesi } from './lib/onizleme.mjs';
import { semtPage, semtYolu } from './templates/semt.mjs';
import { semtSayfalari } from './content/semt-sayfalari.mjs';
import { BRANDS } from './content/markalar.mjs';
import { boilerDiagram } from './templates/diagram.mjs';
import { kb, KB_ROOT, setBlogIndex } from '../content/bilgi-merkezi.mjs';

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
  if (rel.endsWith('index.html') && !PREVIEW) content = fotolariYerlestir('/' + rel.slice(0, -'index.html'.length), content);
  writeFileSync(file, content);
};
const copy = (from, rel) => {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  copyFileSync(from, file);
};
const ozet = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 10);
// Varlık adı: canlıda içerik özetli (uzun süre önbelleğe alınır), önizlemede sabit (yalnız değişen dosya yeniden yüklenir)
const damga = (ad, uz, buf) => (PREVIEW ? `${ad}.${uz}` : `${ad}.${ozet(buf)}.${uz}`);

// ---------------------------------------------------------------- varlıklar
const minCss = (s) =>
  s
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,>])\s*/g, '$1')
    .replace(/:\s+/g, ':')
    .replace(/;}/g, '}')
    .trim();
// Stil sırası: temel + iç sayfalar (site), başlık ve alt bilgi (kabuk), formlar (form), 3D sahneler (uc), sayfa bölümleri (bolumler), iç sayfa düzenleri (ic)
let css = ['site', 'kabuk', 'form', 'uc', 'bolumler', 'ic'].map((n) => minCss(readFileSync(join(SRC, `assets/css/${n}.css`), 'utf8'))).join('');
css += ucNoktaCss(); // 3D poster üzerindeki parça işaretleri (CSP: satır içi stil yok)
const js = readFileSync(join(SRC, 'assets/js/site.js'), 'utf8');
// Yalnızca ihtiyaç duyan sayfada yüklenen stiller (page({ extraCss })): ana sayfa ve ısıtma sistemi bölümü.
// Ana sayfanın dosyası ısıtma sistemini de içerir (tek istek); hizmet bölgesi haritasının pin konumları sona eklenir (CSP: satır içi stil yok).
const EK_STIL = ['ana', 'sistem'];
const ekCss = Object.fromEntries(EK_STIL.map((n) => [n, minCss(readFileSync(join(SRC, `assets/css/${n}.css`), 'utf8'))]));
ekCss.ana = ekCss.sistem + ekCss.ana + areaMapCss();
// Yalnızca ihtiyaç duyan sayfada yüklenen betikler (page({ extraScripts })): fiyat teklifi, ana sayfa bölümleri, 3D yükleyici
const EK_BETIK = ['ucret', 'adimlar', 'bolumler', 'sahne3d'];
// 3D çalışma zamanı ve model: ilgili bölüm yaklaşınca sahne3d.js tarafından istenir (scripts/3d ile üretilir)
const UC_DOSYA = { motor: 'js/uc.js', model: '3d/kombi.bin', doku: '3d/kombi-doku.webp', golge: '3d/duvar-golge.webp', sistem: '3d/sistem.bin' };
const fonts = { archivo: 'archivo-tr-latin.woff2', archivoEk: 'archivo-tr-ext.woff2' };

{
  const fontNames = {};
  for (const [k, f] of Object.entries(fonts)) {
    const buf = readFileSync(join(SRC, 'assets/fonts', f));
    const name = damga(f.replace('.woff2', ''), 'woff2', buf);
    fontNames[k] = name;
    copy(join(SRC, 'assets/fonts', f), `assets/${name}`);
    css = css.replaceAll(`url(/assets/${f})`, `url(/assets/${name})`);
  }
  if (PREVIEW) css = css.replaceAll('url(/assets/', 'url('); // stil dosyası da assets/ içinde
  const cssName = damga('site', 'css', css);
  const jsName = damga('site', 'js', js);
  write(`assets/${cssName}`, css);
  write(`assets/${jsName}`, js);
  const damgali = (yol) => { // assets/<ad>.<özet>.<uzantı>
    const buf = readFileSync(join(SRC, 'assets', yol)), [ad, uz] = yol.split('/').pop().split('.');
    const name = damga(ad, uz, buf);
    copy(join(SRC, 'assets', yol), `assets/${name}`);
    return `/assets/${name}`;
  };
  const extra = Object.fromEntries(EK_BETIK.map((n) => [n, damgali(`js/${n}.js`)]));
  const uc = Object.fromEntries(Object.entries(UC_DOSYA).map(([k, yol]) => [k, damgali(yol)]));
  // Yükleyici: site betiğini sayfa ilk kez çizildikten sonra başlatır (ilk çizimi ve etkileşimi hızlandırır).
  const yukleJs = readFileSync(join(SRC, 'assets/js/yukle.js'), 'utf8');
  const yukleName = damga('yukle', 'js', yukleJs);
  write(`assets/${yukleName}`, yukleJs);
  const stil = Object.fromEntries(EK_STIL.map((n) => { const ad = damga(n, 'css', ekCss[n]); write(`assets/${ad}`, ekCss[n]); return [n, `/assets/${ad}`]; }));
  setAssets({ stil, gecis: damgali('js/gecis.js'), yukle: `/assets/${yukleName}`, extra, uc, css: `/assets/${cssName}`, js: `/assets/${jsName}`, fontlar: Object.values(fontNames).map((n) => `/assets/${n}`) });
}

// Görseller
const imgDir = join(SRC, 'assets/img');
const IMG_MANIFEST = JSON.parse(readFileSync(join(imgDir, 'manifest.json'), 'utf8'));
// Model fotoğrafı kullanılmaz (modeller yalnızca liste halinde, servis kaydına yönlendirir)
setImageManifest(IMG_MANIFEST);
// Önizlemede görseller en sonda kopyalanır: yalnız seçilen sayfaların kullandıkları (src/lib/onizleme.mjs).
if (!PREVIEW) for (const f of readdirSync(imgDir)) {
  if (f.endsWith('.json') || f === 'modeller') continue; // model fotoğrafları kullanılmıyor
  if (CC_IMAGES.has(f.replace(/(-\d+)?\.(webp|avif|jpg)$/, ''))) continue; // stok fotoğraflar kullanılmıyor
  copy(join(imgDir, f), `images/${f}`);
}
const brandDir = join(SRC, 'assets/brand');
for (const f of ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'logo.svg']) {
  if (existsSync(join(brandDir, f))) copy(join(brandDir, f), `icons/${f}`);
}
if (existsSync(join(brandDir, 'favicon.ico'))) copy(join(brandDir, 'favicon.ico'), 'favicon.ico');
if (existsSync(join(brandDir, 'og-kapak.jpg'))) copy(join(brandDir, 'og-kapak.jpg'), 'images/og-kapak.jpg');
copy(join(ROOT, 'public/brand/favicon.svg'), 'icons/favicon.svg');
// Marka logoları (üreticilerin resmî sitelerinden, kurumsal renkleriyle; yalnızca cihaz markasını belirtmek için),
// statik konum ve bölge haritaları (© OpenStreetMap katkıda bulunanlar, ODbL), paylaşım kartları (scripts/og-kartlari.mjs).
if (!PREVIEW) for (const dir of ['markalar', 'harita', 'video', 'og']) {
  for (const f of readdirSync(join(SRC, 'assets', dir))) {
    if (f.endsWith('.json')) continue;
    copy(join(SRC, 'assets', dir, f), `images/${dir}/${f}`);
  }
}
// Kesit şemaları (özgün SVG)
if (!PREVIEW) for (const [name, svg] of Object.entries(KBT.diagramFiles(boilerDiagram))) write(`images/sema/${name}.svg`, svg);
// Özgün sahne çizimleri (content/sahneler.mjs). Önizlemede sayfalara gömülür.
setSahneGomulu(PREVIEW);
if (!PREVIEW) for (const s of sahneler) write(`images/sahne/${s.key}.svg`, s.svg);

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

add('/', homePage(posts), { priority: 1.0, changefreq: 'weekly' });
add('/hizmetler/', P.servicesHub(), { priority: 0.9, changefreq: 'weekly' });
for (const s of services) add(`/hizmetler/${s.slug}/`, P.servicePage(s), { priority: s.group === 'ana' ? 0.9 : 0.8 });
add('/bolgeler/', P.districtsHub(), { priority: 0.8, changefreq: 'weekly' });
for (const d of districts) add(`/bolgeler/${d.path}/`, P.districtPage(d), { priority: 0.7 });
for (const st of semtSayfalari) add(semtYolu(st), semtPage(st), { priority: st.prestij ? 0.7 : 0.6 });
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
// Servis kaydı formu: marka → modeller
write('servis-modelleri.json', JSON.stringify(servisModelVerisi()));
write('arama-dizini.json', JSON.stringify(KBT.searchIndex(posts, services)));
const blogPages = BT.blogSayfaSayisi(posts);
for (let n = 1; n <= blogPages; n++) add(n === 1 ? '/blog/' : `/blog/sayfa/${n}/`, BT.blogIndex(posts, n), { priority: n === 1 ? 0.7 : 0.4, changefreq: 'weekly' });
for (const c of BT.blogCategories) add(`/blog/kategori/${c.slug}/`, BT.blogCategoryPage(c, posts), { priority: 0.5, changefreq: 'weekly' });
for (const p of posts) add(`/blog/${p.slug}/`, BT.blogPost(p, posts), { priority: 0.6, lastmod: p.updated });
add('/hakkimizda/', P.aboutPage(), { priority: 0.5, changefreq: 'yearly' });
add(P.SAHA_YOLU, P.sahaGaleriPage(), { priority: 0.4, changefreq: 'yearly' });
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

const bitmis = new Map(pages.map((p) => [p.path, markUnits(markForeign(p.html))]));
if (!PREVIEW) for (const [path, html] of bitmis) write(outFile(path), html);
else {
  const sayfalar = new Set(pages.map((p) => p.path));
  const bagli = new Set([...bitmis.get('/').matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]));
  const yalniz = (process.argv.find((a) => a.startsWith('--sayfalar=')) || '').slice(11);
  const dahil = onizlemeSec(pages, bagli, yalniz && yalniz.split(','));
  const cikti = new Map();
  // Kesit şemaları sayfaya gömülür (dosya sayısı sınırı)
  const semalar = KBT.diagramFiles(boilerDiagram);
  const semaGom = (h) => h.replace(/src="\/images\/sema\/([^"]+)\.svg"/g, (m, n) => `src="data:image/svg+xml,${encodeURIComponent(semalar[n])}"`);
  for (const path of dahil) cikti.set(path, onizlemeSayfa(semaGom(fotolariYerlestir(path, bitmis.get(path))), path, dahil, sayfalar));
  for (const [path, html] of cikti) write(outFile(path), html);
  // Yalnız kullanılan görseller
  const kaynak = [[/^images\/(markalar|harita|video|og)\//, (f) => join(SRC, 'assets', f.slice(7))], [/^images\//, (f) => join(imgDir, f.slice(7))], [/^icons\//, () => null]];
  const eksik = [];
  for (const f of gorselListesi([...cikti.values()], css + Object.values(ekCss).join(''))) {
    if (existsSync(join(OUT, f))) continue;
    const yol = kaynak.find(([re]) => re.test(f))[1](f);
    if (yol && existsSync(yol)) copy(yol, f); else if (yol) eksik.push(f);
  }
  if (eksik.length) console.warn('Önizlemede bulunamayan görsel:', eksik.join(', '));
  // Arama dizini yalnız önizlemedeki sayfaları gösterir; panel sayfa listesiyle birlikte yazılır
  write('arama-dizini.json', JSON.stringify(KBT.searchIndex(posts, services).filter((x) => dahil.has(x.u.split('#')[0]))));
  write('assets/onizleme-panel.css', readFileSync(join(ROOT, 'scripts/onizleme/panel.css'), 'utf8'));
  write('assets/onizleme-panel.js', readFileSync(join(ROOT, 'scripts/onizleme/panel.js'), 'utf8').replace('/*SAYFALAR*/[]', () => JSON.stringify(panelListesi(pages, dahil))));
  console.log(`Önizlemede ${dahil.size} sayfa`);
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
      // Sayfada kullanılan özgün çizimler de eklenir.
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
    ...['beko', 'daikin', 'warmhaus'].map((m) => `/kombi-teknik-bilgi-merkezi/kombi-markalari/${m}/* /kombi-teknik-bilgi-merkezi/kombi-markalari/  301`),
    '/bolgeler/batikent-kombi-servisi/* /bolgeler/yenimahalle-kombi-servisi/  301',
    ...districtOrder.map((s) => `/${districtBySlug[s].path}/* /bolgeler/${districtBySlug[s].path}/  301`),
    '/iletisim.html /iletisim/  301',
    '# Hata kodları bölümü kaldırıldı (işletme sahibinin kararı): eski adresler marka sayfalarının model listesine gider',
    ...BRANDS.map((b) => `/kombi-hata-kodlari/${b.slug}/* /markalar/${b.slug}-kombi-servisi/  301`),
    '/kombi-hata-kodlari/* /markalar/  301',
    '/sofben-hata-kodlari/* /markalar/  301',
    '/hata-kodlari/* /markalar/  301',
    '/blog/kombi-hata-kodlari/* /markalar/  301',
    '/blog/kategori/kombi-hata-kodlari/* /blog/  301',
    '/blog/internetteki-hata-kodu-listeleri-neden-yaniltir/* /blog/  301',
    '/blog/kombi-hata-kodu-dogru-nasil-okunur/* /blog/  301',
    '# Bilgi merkezi: eski blog yazıları ve kısa adresler',
    '/blog/kombi-su-basinci-kac-olmali/* /kombi-teknik-bilgi-merkezi/kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali/  301',
    '/blog/kombi-neden-ses-yapar/* /kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-ses-yapiyor/  301',
    '/blog/petek-ustu-sicak-alti-soguk/* /kombi-teknik-bilgi-merkezi/petek-ve-kalorifer-tesisati/petek-neden-alttan-soguk-kalir/  301',
    '/bilgi-merkezi/* /kombi-teknik-bilgi-merkezi/:splat  301',
    '/teknik-bilgi/* /kombi-teknik-bilgi-merkezi/:splat  301',
    '/servis-kaydi.html /servis-kaydi/  301',
    '/tesekkurler/* /servis-kaydi/  301',
    '/kayit /#kayit  301',
    '# Model sayfaları kaldırıldı: modeller /kombiler/ listesinde, servis kaydına yönlendirir',
    ...BRANDS.map((b) => `/kombiler/${b.slug}/* /kombiler/#${b.slug}  301`),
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
