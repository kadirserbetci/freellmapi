#!/usr/bin/env node
// Statik site denetimi (dist/): bağlantılar, SEO, içerik kuralları, iletişim bağlantıları, form, sitemap.
// Kullanım: node src/build.mjs && node tests/check.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST = join(ROOT, 'dist');
const SITE = 'https://kombi724ankara.com';
const PHONE = 'tel:+905357212190';
const WA = '905357212190';
const { site: CFG } = await import('../src/config.mjs');
const NOTICE = CFG.independentNotice;
const SOCIAL = CFG.social;

const errors = [];
const warn = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

// ---------------------------------------------------------------- sayfaları topla
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html')) files.push(p);
  }
})(DIST);
const pathOf = (file) => '/' + posix.relative(DIST.split('\\').join('/'), file.split('\\').join('/')).replace(/index\.html$/, '');
const pages = new Map(files.map((f) => [pathOf(f), readFileSync(f, 'utf8')]));
const redirects = readFileSync(join(DIST, '_redirects'), 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).map((l) => l.trim().split(/\s+/));

const idsOf = new Map();
const ids = (path) => {
  if (!idsOf.has(path)) idsOf.set(path, new Set([...(pages.get(path) || '').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return idsOf.get(path);
};
const visibleText = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');

const titles = new Map();
const descs = new Map();
let linkCount = 0, anchorCount = 0, imgCount = 0;

// ---------------------------------------------------------------- sayfa bazında kontroller
for (const [path, h] of pages) {
  if (path.includes('_artifact') || path.startsWith('/yonetim/')) continue;
  const noindex = /<meta name="robots" content="noindex/.test(h);
  if (!/^<!doctype html>/i.test(h)) fail(path, 'doctype yok');
  if (!/<html lang="tr"/.test(h)) fail(path, 'lang="tr" yok');

  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (!title) fail(path, 'title yok');
  else {
    if (titles.has(title) && path !== '/404.html') fail(path, `title tekrar ediyor (${titles.get(title)})`);
    titles.set(title, path);
    if (title.length > 75) warn.push(`${path}: title uzun (${title.length})`);
  }
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!desc) fail(path, 'meta description yok');
  else {
    if (descs.has(desc) && path !== '/404.html') fail(path, `description tekrar ediyor (${descs.get(desc)})`);
    descs.set(desc, path);
    if (desc.length < 70 || desc.length > 175) warn.push(`${path}: description uzunluğu ${desc.length}`);
  }
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fail(path, `${h1} adet H1`);
  const canon = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (!canon) fail(path, 'canonical yok');
  else if (path !== '/404.html' && canon !== SITE + path) fail(path, `canonical yanlış: ${canon}`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { fail(path, 'JSON-LD geçersiz: ' + e.message); }
  }
  if (!/<meta property="og:image" content="https:\/\//.test(h)) fail(path, 'og:image yok');

  // İç bağlantılar ve çapalar
  for (const m of h.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    let url = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:|#$)/.test(url) || url.startsWith('//')) continue;
    if (url.startsWith('#')) {
      anchorCount++;
      if (!ids(path).has(decodeURIComponent(url.slice(1)))) fail(path, `sayfa içi çapa yok: ${url}`);
      continue;
    }
    if (!url.startsWith('/')) { fail(path, `göreli bağlantı: ${url}`); continue; }
    linkCount++;
    const [noHash, hash] = url.split('#');
    const target = noHash.split('?')[0];
    let exists = pages.has(target) || existsSync(join(DIST, target)) && statSync(join(DIST, target)).isFile();
    if (!exists && !target.endsWith('/') && pages.has(target + '/')) exists = true;
    const viaRedirect = redirects.some(([from]) => (from.endsWith('/*') ? target.startsWith(from.slice(0, -1)) : target === from));
    if (!exists && !viaRedirect) { fail(path, `kırık bağlantı: ${url}`); continue; }
    if (hash && pages.has(target)) { anchorCount++; if (!ids(target).has(decodeURIComponent(hash))) fail(path, `çapa bulunamadı: ${url}`); }
  }

  // Görseller
  for (const m of h.matchAll(/<img\s([^>]+)>/g)) {
    imgCount++;
    const a = m[1];
    if (!/\salt="/.test(' ' + a)) fail(path, 'alt niteliği olmayan görsel');
    if (!/width="\d+"/.test(a) || !/height="\d+"/.test(a)) fail(path, 'boyutsuz görsel: ' + a.slice(0, 80));
  }

  // İletişim bağlantıları
  for (const m of h.matchAll(/href="(tel:[^"]+)"/g)) if (![PHONE, 'tel:187', 'tel:112'].includes(m[1])) fail(path, `beklenmeyen telefon: ${m[1]}`);
  for (const m of h.matchAll(/https:\/\/wa\.me\/(\d+)/g)) if (m[1] !== WA) fail(path, `beklenmeyen WhatsApp numarası: ${m[1]}`);
  for (const m of h.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(m[0])) fail(path, 'target=_blank bağlantıda noopener yok');

  // İçerik kuralları
  const text = visibleText(h);
  const lower = text.toLocaleLowerCase('tr');
  if (/özel teknik servis|özel kombi servis|özel servis/.test(lower) || /ÖZEL TEKNİK SERVİS/.test(h)) fail(path, '“özel teknik servis” ifadesi kullanılmış');
  for (const w of ['beyaz eşya', 'çamaşır makinesi', 'bulaşık makinesi', 'buzdolabı', 'klima servisi']) if (lower.includes(w)) fail(path, `kapsam dışı ifade: ${w}`);
  // v3: sitede yer almayan markalar ve kaldırılan ifadeler
  for (const w of ['beko', 'immergas', 'daikin', 'warmhaus', 'gece, hafta sonu', 'bayram dahil', 'kalorifer tesisatı hizmeti']) if (lower.includes(w)) fail(path, `kaldırılan marka/ifade: ${w}`);
  for (const m of text.matchAll(/[^.!?]*yetkili servis[^.!?]*[.!?]?/gi)) {
    const s = m[0].toLocaleLowerCase('tr');
    const ok = ['değil', 'başvur', 'üreticinin', 'yetkilendirilmiş', 'logo', 'iddia', 'listesinden', 'şart koş', 'yetki göster', 'öncelikle', 'ifadesi', 'fark', 'garanti', 'gelmez'].some((k) => s.includes(k));
    if (!ok) fail(path, `doğrulanmamış yetki ifadesi olabilir: “${m[0].trim().slice(0, 140)}”`);
  }
  if (/lorem ipsum|TODO|undefined|\[object Object\]|NaN/.test(text)) fail(path, 'şablon artığı metin (undefined/NaN/TODO)');
  // Brif: bağımsız servis bildirimi birebir, sosyal medya alt bilgide, marka logolarında alt metin
  // Logo kullanılan her sayfada bağımsız servis bildirimi de olmalı (alt bilgide zaten var; yukarıda denetlenir)
  for (const m of h.matchAll(/<img class="brandlogo"[^>]*>/g)) if (!/alt="[^"]+ logosu"/.test(m[0])) fail(path, 'marka logosunda alt metin eksik');
  if (/<footer class="site-footer"/.test(h)) {
    const foot = h.slice(h.indexOf('<footer'));
    if (!foot.includes(NOTICE)) fail(path, 'alt bilgide bağımsız servis bildirimi (birebir) yok');
    for (const s of SOCIAL) if (!foot.includes(`href="${s.url}"`)) fail(path, `alt bilgide sosyal bağlantı yok: ${s.name}`);
  }
  if (/^\/(markalar\/[a-z]+-kombi-servisi|kombi-hata-kodlari(\/[a-z]+)?|kombi-teknik-bilgi-merkezi\/kombi-markalari\/[a-z]+)\/$/.test(path)) {
    const main = h.slice(h.indexOf('<main'), h.indexOf('</main>'));
    if (!/<aside class="indep"/.test(main) || !main.includes(NOTICE)) fail(path, 'marka/hata kodu sayfasında üstte bağımsız servis bildirimi yok');
  }
  for (const w of ['yetkili bayi', 'resmi servis', 'resmî servis', 'orijinal servis', 'marka servisi']) if (lower.includes(w)) fail(path, `yasak ifade: ${w}`);
  if (noindex && !['/404.html', '/kombi-teknik-bilgi-merkezi/arama/'].includes(path)) warn.push(`${path}: noindex`);
}

// ---------------------------------------------------------------- servis formu
const formPage = pages.get('/servis-kaydi/');
const home = pages.get('/');
for (const [name, h] of [['/servis-kaydi/', formPage], ['/', home]]) {
  if (!h || !/data-service-form/.test(h)) { fail(name, 'servis formu yok'); continue; }
  for (const f of ['ad', 'telefon', 'ilce', 'mahalle', 'adres', 'marka', 'model', 'ariza', 'tarih', 'saat', 'foto', 'aciklama', 'kvkk']) {
    if (!new RegExp(`name="${f}"`).test(h)) fail(name, `form alanı yok: ${f}`);
  }
  if (/data-netlify|form-name/.test(h)) fail(name, 'formda sunucu gönderimi kalmış (yalnızca WhatsApp olmalı)');
  if (!/WhatsApp ile Gönder/.test(h)) fail(name, '“WhatsApp ile Gönder” düğmesi yok');
  if (!/id="kayit"/.test(h) && name === '/') fail(name, '#kayit çapası yok');
}

// ---------------------------------------------------------------- sitemap ve robots
const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const smUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ''));
for (const u of smUrls) {
  if (!pages.has(u)) fail('sitemap.xml', `sayfası olmayan adres: ${u}`);
  else if (/<meta name="robots" content="noindex/.test(pages.get(u))) fail('sitemap.xml', `noindex sayfa sitemap’te: ${u}`);
}
const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt', 'sitemap satırı yok');
if (/Disallow: \/\s*$/m.test(robots)) fail('robots.txt', 'site tamamen engellenmiş');
if (!existsSync(join(DIST, 'arama-dizini.json'))) fail('arama-dizini.json', 'yok');
else JSON.parse(readFileSync(join(DIST, 'arama-dizini.json'), 'utf8'));
const headers = readFileSync(join(DIST, '_headers'), 'utf8');
for (const hname of ['Content-Security-Policy', 'X-Content-Type-Options', 'Referrer-Policy', 'Strict-Transport-Security']) if (!headers.includes(hname)) fail('_headers', `${hname} yok`);

// ---------------------------------------------------------------- sayılar
const count = (re) => [...pages.keys()].filter((p) => re.test(p)).length;
const stats = {
  sayfa: pages.size,
  'bilgi merkezi makalesi': count(/^\/kombi-teknik-bilgi-merkezi\/[^/]+\/[^/]+\/$/),
  'hata kodu marka sayfası': count(/^\/kombi-hata-kodlari\/[^/]+\/$/),
  'blog yazısı': count(/^\/blog\/(?!kategori|sayfa)[^/]+\/$/),
  'hizmet sayfası': count(/^\/hizmetler\/[^/]+\/$/),
  'ilçe sayfası': count(/^\/bolgeler\/[^/]+\/$/),
  'sitemap adresi': smUrls.length,
  'iç bağlantı': linkCount,
  'çapa': anchorCount,
  görsel: imgCount,
};
// v3: merkezi marka listesi, 6 ana hizmet ve 7/24 servis talebi
{
  const { BRAND_NAMES, REMOVED_BRAND_SLUGS } = await import('../src/content/markalar.mjs');
  const form = readFileSync(join(DIST, 'servis-kaydi/index.html'), 'utf8');
  const sel = (form.match(/<select[^>]*name="marka"[\s\S]*?<\/select>/) || [''])[0];
  const opts = [...sel.matchAll(/<option(?: value="([^"]*)")?[^>]*>([^<]*)<\/option>/g)].map((m) => (m[1] ?? m[2]).replace(/&amp;/g, '&')).filter(Boolean);
  if (JSON.stringify(opts) !== JSON.stringify([...BRAND_NAMES, 'Diğer'])) fail('/servis-kaydi/', `marka seçenekleri merkezi listeyle aynı değil: ${opts.join(', ')}`);
  for (const m of REMOVED_BRAND_SLUGS) {
    if (!redirects.some(([from]) => from.startsWith(`/kombi-hata-kodlari/${m}/`))) fail('_redirects', `${m} hata kodu sayfası için 301 yok`);
  }
  const svc = readdirSync(join(DIST, 'hizmetler'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
  const want = ['kombi-anakart-tamiri', 'kombi-ariza-tespiti', 'kombi-bakimi', 'kombi-revizyonu', 'kombi-tamirati', 'petek-temizligi'];
  if (JSON.stringify(svc) !== JSON.stringify(want)) fail('/hizmetler/', `hizmet sayfaları 6 ana hizmetle aynı değil: ${svc.join(', ')}`);
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  if (!/<a class="live-btn" href="#servis-talebi"[^>]*><span class="live-dot"[\s\S]*?7\/24 KOMBİ SERVİS TALEBİ<\/strong>/.test(home)) fail('/', 'kapaktaki çevrim içi 7/24 KOMBİ SERVİS TALEBİ düğmesi yok');
  if (!/id="servis-talebi"/.test(home) || !/>7\/24 KOMBİ SERVİS TALEBİ<\/h2>/.test(home)) fail('/', '7/24 KOMBİ SERVİS TALEBİ bölümü yok');
}

// Her doğrulanmış hata kodunun kendi sayfası var; sayfa arıza → sebep → "ekiplerimiz gelsin baksın" akışını
// ve Ara / WhatsApp / Servis kaydı yönlendirmesini içerir. Tablo satırları da aynı yönlendirmeyi taşır.
{
  const { allCodes } = await import('../content/bilgi-merkezi.mjs');
  if (allCodes.length < 300) fail('/kombi-hata-kodlari/', `hata kodu sayfası sayısı beklenenden az: ${allCodes.length}`);
  for (const x of allCodes) {
    const f = join(DIST, x.path.slice(1), 'index.html');
    if (!existsSync(f)) { fail(x.path, 'hata kodu sayfası üretilmemiş'); continue; }
    const h = readFileSync(f, 'utf8');
    if (!/Ekiplerimiz gelsin baksın/.test(h)) fail(x.path, '"Ekiplerimiz gelsin baksın" bölümü yok');
    if (!/class="codeflow__btns">[\s\S]*?href="tel:[\s\S]*?href="https:\/\/wa\.me\/[^"]*\?text=[\s\S]*?href="\/servis-kaydi\/\?hizmet=/.test(h)) fail(x.path, 'Ara → WhatsApp → Servis kaydı sırası yok');
    if (!h.includes('adı geçen markaların yetkili servisi değildir')) fail(x.path, 'bağımsız servis bildirimi yok');
  }
  const brandSlugs = [...new Set(allCodes.map((x) => x.b.slug))];
  for (const slug of brandSlugs) {
    const h = readFileSync(join(DIST, 'kombi-hata-kodlari', slug, 'index.html'), 'utf8');
    const rows = (h.match(/<tr id="kod-/g) || []).length;
    const strips = (h.match(/class="codefix"/g) || []).length;
    if (rows !== strips) fail(`/kombi-hata-kodlari/${slug}/`, `${rows} kod satırından ${strips} tanesinde servis yönlendirmesi var`);
  }
}
// v3: yalnızca Gemini görselleri ve işletme fotoğrafları (stok fotoğraf yok)
{
  const { CC_IMAGES } = await import('../src/content/gorsel-politika.mjs');
  const ccRe = new RegExp(`/images/(${[...CC_IMAGES].join('|')})(-\\d+)?\\.(webp|avif|jpg)`);
  for (const f of files) { const m = readFileSync(f, 'utf8').match(ccRe); if (m) fail(f.replace(DIST, ''), `stok fotoğraf kullanılmış: ${m[1]}`); }
}
// Faz D: blog denetimi — her yazıda en az 2 SSS, hizmet ve bilgi merkezi bağlantısı, yazı içi servis çağrısı
{
  for (const [path, h] of pages) {
    if (!/^\/blog\/[^/]+\/$/.test(path) || path.startsWith('/blog/kategori/') || path.startsWith('/blog/sayfa/')) continue;
    const start = h.indexOf('<article class="prose blog-article">');
    if (start < 0) continue;
    const endCands = [h.indexOf('id="ilgili-yazilar"', start), h.indexOf('<footer', start)].filter((i) => i > 0);
    const region = h.slice(start, Math.min(...endCands));
    const faqN = (region.match(/class="faq__item"/g) || []).length;
    if (faqN < 2) fail(path, `blog yazısında ${faqN} SSS var (en az 2 olmalı)`);
    if (!region.includes('href="/hizmetler/')) fail(path, 'blog yazısında hizmet sayfası bağlantısı yok');
    if (!region.includes('href="/kombi-teknik-bilgi-merkezi/')) fail(path, 'blog yazısında bilgi merkezi bağlantısı yok');
    if (!region.includes('class="kb-cta"')) fail(path, 'blog yazısında servis çağrısı (CTA) yok');
  }
}
// Paylaşım görseli: her sayfadaki og:image adresi dist içinde gerçek bir dosyaya karşılık gelmeli
{
  for (const [path, h] of pages) {
    const m = h.match(/<meta property="og:image" content="https?:\/\/[^/"]+(\/[^"]*)"/);
    if (m && !existsSync(join(DIST, decodeURIComponent(m[1])))) fail(path, `og:image dosyası yok: ${m[1]}`);
  }
}
// Teknik SEO: site haritası görselleri ve tarihleri, şemadaki görsel adresleri, arama ve hizmet kataloğu şeması
{
  const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  for (const [, u] of sm.matchAll(/<image:loc>https?:\/\/[^/<]+(\/[^<]*)<\/image:loc>/g)) if (!existsSync(join(DIST, u))) fail('sitemap.xml', `image:loc dosyası yok: ${u}`);
  for (const [, d] of sm.matchAll(/<lastmod>([^<]*)<\/lastmod>/g)) if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) fail('sitemap.xml', `geçersiz lastmod: ${d}`);
  for (const [path, h] of pages) {
    for (const [, block] of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      for (const [, u] of block.matchAll(/"https?:\/\/kombi724ankara\.com(\/[^"]+\.(?:png|jpe?g|webp|svg))"/g)) if (!existsSync(join(DIST, u))) fail(path, `şemadaki görsel yok: ${u}`);
    }
  }
  const home = pages.get('/') || '';
  if (!home.includes('"SearchAction"')) fail('/', 'WebSite şemasında SearchAction yok');
  const cat = home.match(/"hasOfferCatalog":\{[\s\S]*?"itemListElement":\[([\s\S]*?)\]\}/);
  if (!cat || (cat[1].match(/"@type":"Offer"/g) || []).length !== 6) fail('/', 'hizmet kataloğu şeması 6 hizmet içermiyor');
}
console.log('Sayılar:', JSON.stringify(stats, null, 1));
if (warn.length) console.log(`\nUyarılar (${warn.length}):\n` + warn.slice(0, 40).join('\n') + (warn.length > 40 ? `\n… +${warn.length - 40}` : ''));
if (errors.length) {
  console.error(`\nHATALAR (${errors.length}):\n` + errors.slice(0, 80).join('\n') + (errors.length > 80 ? `\n… +${errors.length - 80}` : ''));
  process.exit(1);
}
console.log('\nTüm statik kontroller geçti.');
