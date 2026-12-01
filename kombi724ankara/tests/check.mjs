// Statik kalite kontrolü (bağımlılık yok): node tests/check.mjs
// dist/ altındaki tüm HTML sayfalarını tarar ve şunları doğrular:
//  - iç bağlantılar ve görseller mevcut dosyalara gidiyor (ya da _redirects kuralına uyuyor)
//  - her sayfada tek H1, benzersiz <title> ve meta description, doğru canonical
//  - JSON-LD geçerli JSON; FAQPage soruları sayfada görünür
//  - tüm görsellerde alt, width ve height var
//  - telefon ve WhatsApp bağlantıları doğru numaraya gidiyor
//  - sitemap'teki her adres bir dosyaya karşılık geliyor; noindex sayfalar sitemap'te yok
//  - beyaz eşya içeriği yok

import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST = join(ROOT, 'dist');
const SITE = 'https://kombi724ankara.com';
const PHONE = '+905357212190';
const WA = '905357212190';

const errors = [];
const warn = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html'));
const redirects = readFileSync(join(DIST, '_redirects'), 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).map((l) => l.trim().split(/\s+/)[0]);

const toUrlPath = (file) => {
  const rel = '/' + posix.normalize(file.slice(DIST.length + 1).split('\\').join('/'));
  return rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
};
const resolves = (p) => {
  const clean = decodeURIComponent(p.split('#')[0].split('?')[0]);
  if (!clean) return true;
  const f = join(DIST, clean);
  if (existsSync(f) && statSync(f).isFile()) return true;
  if (existsSync(join(f, 'index.html'))) return true;
  return redirects.some((r) => (r.endsWith('/*') ? clean.startsWith(r.slice(0, -1)) : clean === r));
};

const titles = new Map();
const descs = new Map();
let linkCount = 0;

for (const file of htmlFiles) {
  const page = toUrlPath(file);
  const html = readFileSync(file, 'utf8');
  const noindex = /<meta name="robots" content="noindex/.test(html);

  const h1 = html.match(/<h1[\s>]/g) || [];
  if (h1.length !== 1) fail(page, `${h1.length} adet H1`);

  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!title) fail(page, 'title yok');
  if (!desc) fail(page, 'description yok');
  if (title && title.length > 70) warn.push(`${page}: title ${title.length} karakter`);
  if (desc && (desc.length < 70 || desc.length > 170)) warn.push(`${page}: description ${desc.length} karakter`);
  if (!noindex) {
    if (titles.has(title)) fail(page, `title tekrar ediyor (${titles.get(title)})`);
    if (descs.has(desc)) fail(page, `description tekrar ediyor (${descs.get(desc)})`);
    titles.set(title, page);
    descs.set(desc, page);
  }

  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (!canonical) fail(page, 'canonical yok');
  else if (page !== '/404.html' && canonical !== SITE + page) fail(page, `canonical uyuşmuyor: ${canonical}`);

  // Bağlantılar ve kaynaklar
  for (const [, attr, url] of html.matchAll(/(href|src)="([^"]+)"/g)) {
    linkCount++;
    if (url.startsWith('/') && !url.startsWith('//')) {
      if (!resolves(url)) fail(page, `kırık ${attr}: ${url}`);
    } else if (url.startsWith('#') && url.length > 1) {
      const id = url.slice(1);
      if (!html.includes(`id="${id}"`)) fail(page, `sayfa içi bağlantı hedefi yok: ${url}`);
    } else if (url.startsWith('tel:')) {
      if (url !== `tel:${PHONE}` && url !== 'tel:187') fail(page, `beklenmeyen telefon: ${url}`);
    } else if (url.includes('wa.me/')) {
      if (!url.startsWith(`https://wa.me/${WA}?text=`)) fail(page, `beklenmeyen WhatsApp bağlantısı: ${url.slice(0, 60)}`);
    }
  }
  for (const [, set] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of set.split(', ')) {
      const u = part.split(' ')[0];
      if (!resolves(u)) fail(page, `srcset kırık: ${u}`);
    }
  }

  // Görseller
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="[^"]*"/.test(tag)) fail(page, `alt eksik: ${tag.slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) fail(page, `width/height eksik: ${tag.slice(0, 80)}`);
  }

  // Yapılandırılmış veri
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ld.length) fail(page, 'JSON-LD yok');
  for (const [, json] of ld) {
    let data;
    try { data = JSON.parse(json); } catch (e) { fail(page, 'JSON-LD geçersiz: ' + e.message); continue; }
    const faq = (data['@graph'] || []).find((g) => g['@type'] === 'FAQPage');
    if (faq) {
      for (const q of faq.mainEntity) if (!html.includes(q.name)) fail(page, `FAQ sorusu sayfada görünmüyor: ${q.name}`);
    }
  }

  // Form
  if (html.includes('data-service-form')) {
    for (const need of ['data-netlify="true"', 'name="form-name" value="servis-kaydi"', 'netlify-honeypot="bot-field"', 'name="kvkk_onay"']) {
      if (!html.includes(need)) fail(page, `form özniteliği eksik: ${need}`);
    }
  }

  // Kapsam dışı içerik
  const text = html.replace(/<[^>]+>/g, ' ').toLocaleLowerCase('tr');
  for (const bad of ['beyaz eşya', 'çamaşır makinesi', 'bulaşık makinesi', 'buzdolabı', 'televizyon']) {
    if (text.includes(bad)) fail(page, `kapsam dışı ifade: ${bad}`);
  }
  if (/lorem ipsum/i.test(text)) fail(page, 'yer tutucu metin');
}

// Sitemap
const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ''));
for (const loc of locs) if (!resolves(loc)) errors.push(`sitemap: dosya yok ${loc}`);
for (const file of htmlFiles) {
  const page = toUrlPath(file);
  const html = readFileSync(file, 'utf8');
  const noindex = /noindex/.test((html.match(/<meta name="robots" content="([^"]+)"/) || [])[1] || '');
  if (noindex && locs.includes(page)) errors.push(`sitemap: noindex sayfa listede ${page}`);
  if (!noindex && !locs.includes(page)) errors.push(`sitemap: sayfa eksik ${page}`);
}
const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) errors.push('robots.txt sitemap satırı yok');

console.log(`${htmlFiles.length} sayfa, ${linkCount} bağlantı/kaynak, sitemap'te ${locs.length} adres tarandı.`);
if (warn.length) console.log(`Uyarılar (${warn.length}):\n  ` + warn.join('\n  '));
if (errors.length) {
  console.error(`HATALAR (${errors.length}):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log('Statik kontroller: tümü başarılı.');
