#!/usr/bin/env node
// Statik site üretici. Bağımlılık gerektirmez (yalnızca Node.js 18+).
//   node src/build.mjs            → dist/     (Netlify'a yüklenecek canlı site)
//   node src/build.mjs --preview  → preview/  (göreli bağlantılı, CSS/JS gömülü önizleme)

import { mkdirSync, rmSync, writeFileSync, readFileSync, readdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join, relative, posix } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { site, districtOrder } from './config.mjs';
import { services } from './content/services.mjs';
import { districts, districtBySlug } from './content/districts.mjs';
import { legalPages } from './content/pages.mjs';
import { parseFrontMatter } from './lib/markdown.mjs';
import { setImageManifest } from './templates/components.mjs';
import { setAssets } from './templates/layout.mjs';
import * as P from './templates/pages.mjs';
import * as KBT from './templates/kb.mjs';
import * as BT from './templates/blog.mjs';
import { boilerDiagram } from './templates/diagram.mjs';
import { kb, KB_ROOT, CODES_ROOT, setBlogIndex } from '../content/bilgi-merkezi.mjs';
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
const js = readFileSync(join(SRC, 'assets/js/site.js'), 'utf8');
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
  setAssets({ css: `/assets/${cssName}`, js: `/assets/${jsName}`, fontLatin: `/assets/${fontNames.latin}` });
}

// Görseller
const imgDir = join(SRC, 'assets/img');
setImageManifest(JSON.parse(readFileSync(join(imgDir, 'manifest.json'), 'utf8')));
for (const f of readdirSync(imgDir)) if (!f.endsWith('.json')) copy(join(imgDir, f), `images/${f}`);
const brandDir = join(SRC, 'assets/brand');
for (const f of ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'logo.svg']) {
  if (existsSync(join(brandDir, f))) copy(join(brandDir, f), `icons/${f}`);
}
if (existsSync(join(brandDir, 'favicon.ico'))) copy(join(brandDir, 'favicon.ico'), 'favicon.ico');
if (existsSync(join(brandDir, 'og-kapak.jpg'))) copy(join(brandDir, 'og-kapak.jpg'), 'images/og-kapak.jpg');
copy(join(ROOT, 'public/brand/favicon.svg'), 'icons/favicon.svg');
// Kesit şemaları (özgün SVG)
for (const [name, svg] of Object.entries(KBT.diagramFiles(boilerDiagram))) write(`images/sema/${name}.svg`, svg);

// ---------------------------------------------------------------- blog
const blogDir = join(ROOT, 'content/blog');
const posts = readdirSync(blogDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const { data, body } = parseFrontMatter(readFileSync(join(blogDir, f), 'utf8'));
    return BT.parsePost(f.replace(/\.md$/, ''), data, body);
  })
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title, 'tr')));

// ---------------------------------------------------------------- sayfalar
const pages = [];
const add = (path, html, { sitemap = true, priority = 0.6, changefreq = 'monthly', lastmod = today } = {}) =>
  pages.push({ path, html, sitemap, priority, changefreq, lastmod });

add('/', P.homePage(posts), { priority: 1.0, changefreq: 'weekly' });
add('/hizmetler/', P.servicesHub(), { priority: 0.9, changefreq: 'weekly' });
for (const s of services) add(`/hizmetler/${s.slug}/`, P.servicePage(s), { priority: s.group === 'ana' ? 0.9 : 0.8 });
add('/bolgeler/', P.districtsHub(), { priority: 0.8, changefreq: 'weekly' });
for (const d of districts) add(`/bolgeler/${d.path}/`, P.districtPage(d), { priority: 0.7 });
setBlogIndex(posts);
// Teknik bilgi merkezi
add(KB_ROOT, KBT.kbHub(), { priority: 0.9, changefreq: 'weekly' });
add(`${KB_ROOT}arama/`, KBT.searchPage(), { sitemap: false });
for (const c of kb.categories) {
  if (c.external) continue;
  if (c.glossary) { add(c.path, KBT.glossaryPage(c), { priority: 0.6 }); continue; }
  add(c.path, KBT.kbCategoryPage(c), { priority: 0.8, changefreq: 'weekly' });
  for (const a of c.items) {
    const render = c.slug === 'kombi-parcalari' ? KBT.partPage : c.slug === 'kombi-arizalari' ? KBT.faultPage : c.slug === 'kombi-markalari' ? KBT.brandGuidePage : KBT.articlePage;
    add(a.path, render(a), { priority: c.slug === 'kombi-arizalari' ? 0.8 : 0.7, lastmod: a.updated });
  }
}
add(CODES_ROOT, KBT.codesHub(), { priority: 0.9, changefreq: 'weekly' });
for (const b of codeBrands) add(`${CODES_ROOT}${b.slug}/`, KBT.codesBrandPage(b), { priority: b.verified ? 0.8 : 0.5 });
write('arama-dizini.json', JSON.stringify(KBT.searchIndex(posts, services)));
const blogPages = Math.ceil(posts.length / BT.PER_PAGE);
for (let n = 1; n <= blogPages; n++) add(n === 1 ? '/blog/' : `/blog/sayfa/${n}/`, BT.blogIndex(posts, n), { priority: n === 1 ? 0.7 : 0.4, changefreq: 'weekly' });
for (const c of BT.blogCategories) add(`/blog/kategori/${c.slug}/`, BT.blogCategoryPage(c, posts), { priority: 0.5, changefreq: 'weekly' });
for (const p of posts) add(`/blog/${p.slug}/`, BT.blogPost(p, posts), { priority: 0.6, lastmod: p.updated });
add('/hakkimizda/', P.aboutPage(), { priority: 0.5, changefreq: 'yearly' });
add('/iletisim/', P.contactPage(), { priority: 0.7, changefreq: 'yearly' });
add('/servis-kaydi/', P.formPage(), { priority: 0.8, changefreq: 'yearly' });
add('/sss/', P.faqPage(), { priority: 0.6 });
add('/gorsel-kaynaklari/', P.creditsPage(), { priority: 0.2, changefreq: 'yearly' });
for (const slug of Object.keys(legalPages)) add(`/${slug}/`, P.legalPage(slug), { priority: 0.2, changefreq: 'yearly' });
add('/404.html', P.notFoundPage(), { sitemap: false });

const outFile = (path) => (path.endsWith('.html') ? path.slice(1) : posix.join(path.slice(1), 'index.html'));

// Önizlemede kök-göreli bağlantıları dosya-göreli hale getirir (…/index.html).
function relativize(html, fromPath) {
  const fromDir = posix.dirname('/' + outFile(fromPath));
  return html.replace(/(href|src|action)="(\/[^"]*)"/g, (m, attr, url) => {
    if (url.startsWith('//')) return m;
    let [p, hashPart] = url.split('#');
    let query = '';
    if (p.includes('?')) [p, query] = p.split('?');
    if (p === '' && hashPart !== undefined) return m;
    let target = p.endsWith('/') ? p + 'index.html' : p;
    if (!/\.[a-z0-9]+$/i.test(target)) target += '/index.html';
    let rel = posix.relative(fromDir, target) || 'index.html';
    return `${attr}="${rel}${query ? '?' + query : ''}${hashPart !== undefined ? '#' + hashPart : ''}"`;
  }).replace(/srcset="([^"]+)"/g, (m, set) =>
    `srcset="${set.split(', ').map((part) => {
      const [u, w] = part.split(' ');
      return u.startsWith('/') ? `${posix.relative(fromDir, u)} ${w}` : part;
    }).join(', ')}"`
  );
}

for (const p of pages) {
  let html = p.html;
  if (PREVIEW) {
    html = html
      .replace(/<link rel="stylesheet" href="[^"]+">/, () => cssTag)
      .replace(/<script src="[^"]+" defer><\/script>/, () => jsTag)
      .replace(/<link rel="preload"[^>]+>\n?/, '')
      .replace(/<link rel="manifest"[^>]+>\n?/, '')
      .replace('<html lang="tr"', '<html lang="tr" data-env="preview"');
    html = relativize(html, p.path);
  }
  write(outFile(p.path), html);
}

// Önizleme yayını için ana sayfanın iskeletsiz sürümü (yayın aracı kendi <html>/<body> iskeletini ekler).
if (PREVIEW) {
  const home = readFileSync(join(OUT, 'index.html'), 'utf8');
  const htmlAttrs = [...home.match(/<html([^>]*)>/)[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]);
  const bodyClass = (home.match(/<body class="([^"]*)"/) || [])[1] || '';
  const head = home.match(/<head>([\s\S]*?)<\/head>/)[1]
    .replace(/<meta charset[^>]*>\n?/, '')
    .replace(/<meta name="viewport"[^>]*>\n?/, '')
    .replace(/<title>[^<]*<\/title>/, '<title>Kombi 7/24 Ankara Önizleme</title>\n<meta name="claude:viewport-fit-sides" content="cover">');
  const body = home.match(/<body[^>]*>([\s\S]*?)<\/body>/)[1];
  const boot = `<script>(function(){var r=document.documentElement;${htmlAttrs
    .map(([k, v]) => `r.setAttribute(${JSON.stringify(k)},${JSON.stringify(v)});`)
    .join('')}var b=function(){document.body.className=${JSON.stringify(bodyClass)};};if(document.body)b();else document.addEventListener('DOMContentLoaded',b);})();</script>`;
  // <title> ilk satırda olmalı (yayın aracı ilk 8 KB'ta arar)
  const titleTag = head.match(/<title>[^<]*<\/title>\n<meta name="claude:viewport-fit-sides"[^>]*>/)[0];
  write('_artifact-main.html', `${titleTag}\n${head.replace(titleTag, '')}\n${boot}\n${body}`);
}

// ---------------------------------------------------------------- SEO ve Netlify dosyaları
if (!PREVIEW) {
  const sm = pages
    .filter((p) => p.sitemap)
    .map((p) => `  <url>\n    <loc>${site.url}${p.path}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority.toFixed(1)}</priority>\n  </url>`)
    .join('\n');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm}\n</urlset>\n`);

  write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /kombi-teknik-bilgi-merkezi/arama/\n\nSitemap: ${site.url}/sitemap.xml\n`);

  const redirects = [
    '# Eski veya alternatif adresler → yeni sayfalar (kalıcı 301)',
    '/ankara-kombi-servisi /  301',
    '/ankara-kombi-servisi/ /  301',
    '/ankara-kombi-bakimi/* /hizmetler/kombi-bakimi/  301',
    '/ankara-kombi-ariza-servisi/* /hizmetler/kombi-tamirati/  301',
    '/ankara-kombi-tamiri/* /hizmetler/kombi-tamirati/  301',
    '/ankara-petek-temizligi/* /hizmetler/petek-temizligi/  301',
    '/ankara-acil-kombi-servisi/* /hizmetler/acil-kombi-servisi/  301',
    '/hizmetler/kombi-servisi/* /hizmetler/  301',
    '/hizmetler/kombi-ariza-tamiri/* /hizmetler/kombi-tamirati/  301',
    '/hizmetler/ariza-tespiti/* /hizmetler/kombi-teknik-kontrol/  301',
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
    "frame-src 'none'",
    "frame-ancestors 'self'",
    "form-action 'self' https://wa.me https://api.whatsapp.com",
    "base-uri 'self'",
    "object-src 'none'",
    "manifest-src 'self'",
    "worker-src 'self'",
    'upgrade-insecure-requests',
  ].join('; ');
  write(
    '_headers',
    `/*\n  Content-Security-Policy: ${csp}\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: geolocation=(), microphone=(), camera=(), payment=(), usb=()\n  X-Frame-Options: SAMEORIGIN\n  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload\n  Cross-Origin-Opener-Policy: same-origin\n\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/images/*\n  Cache-Control: public, max-age=2592000\n\n/icons/*\n  Cache-Control: public, max-age=2592000\n\n/sw.js\n  Cache-Control: no-cache\n`
  );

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
    '',
    '## Hizmetler',
    ...services.map((s) => `- [${s.name}](${site.url}/hizmetler/${s.slug}/): ${s.short}`),
    '',
    '## Hizmet bölgeleri',
    ...districtOrder.map((s) => `- [${districtBySlug[s].name}](${site.url}/bolgeler/${districtBySlug[s].path}/)`),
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
