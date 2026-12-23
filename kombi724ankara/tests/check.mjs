#!/usr/bin/env node
// Statik site denetimi (dist/): bağlantılar, SEO, içerik kuralları, iletişim bağlantıları, form, sitemap.
// Kullanım: node src/build.mjs && node tests/check.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST = join(ROOT, 'dist');
const SITE = 'https://kombi724ankara.com';
const TEL = 'tel:+905357212190'; // arama yalnızca işletmenin hattına; 187/112 gibi acil numaralar düz metindir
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
const stats0 = {};

// ---------------------------------------------------------------- sayfa bazında kontroller
for (const [path, h] of pages) {
  if (path.includes('_artifact') || path.startsWith('/yonetim/')) continue;
  const noindex = /<meta name="robots" content="noindex/.test(h);
  if (!/^<!doctype html>/i.test(h)) fail(path, 'doctype yok');
  if (!/<html lang="tr"/.test(h)) fail(path, 'lang="tr" yok');
  // CSP (style-src 'self') satır içi style özniteliklerini engeller; canlıda bu stiller hiç uygulanmaz.
  if (/<[a-z][^>]*\sstyle="/i.test(h)) fail(path, 'satır içi style="" var (CSP engeller; değeri CSS dosyasına taşıyın)');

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
  // Arama 0535 721 21 90'a, mesaj aynı numaranın WhatsApp'ına gider (işletme sahibinin kararı; 187/112 düz metin)
  for (const m of h.matchAll(/href="(tel:[^"]+)"/g)) if (m[1] !== TEL) fail(path, `beklenmeyen telefon bağlantısı: ${m[1]}`);
  if (/<header class="site-header"/.test(h)) {
    if (!h.includes(`class="hline" href="${TEL}"`)) fail(path, 'üstteki servis hattı telefonu aramıyor');
    const cubuk = (h.match(/<nav class="action-bar"[\s\S]*?<\/nav>/) || [''])[0];
    if (!cubuk.includes(`href="${TEL}"`) || !cubuk.includes(`href="https://wa.me/${WA}?text=`)) fail(path, 'telefondaki sabit ARA / WHATSAPP çubuğu eksik');
  }
  for (const m of h.matchAll(/https:\/\/wa\.me\/(\d+)/g)) if (m[1] !== WA) fail(path, `beklenmeyen WhatsApp numarası: ${m[1]}`);
  for (const m of h.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(m[0])) fail(path, 'target=_blank bağlantıda noopener yok');

  // Erişilebilirlik: kimlikler tekil, başvurular geçerli, düğme ve bağlantıların adı, alanların etiketi var
  {
    const kimlik = [...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const tekrar = kimlik.filter((k, i) => kimlik.indexOf(k) !== i);
    if (tekrar.length) fail(path, `tekrarlanan id: ${[...new Set(tekrar)].slice(0, 5).join(', ')}`);
    const var_ = new Set(kimlik);
    for (const m of h.matchAll(/\s(aria-labelledby|aria-describedby|aria-controls|for)="([^"]+)"/g)) for (const k of m[2].split(/\s+/)) if (!var_.has(k)) fail(path, `${m[1]} olmayan öğeyi gösteriyor: ${k}`);
    for (const m of h.matchAll(/<(a|button)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
      const ad = visibleText(m[3]).trim() || (m[3].match(/\salt="([^"]+)"/) || [])[1] || (m[2].match(/aria-label="([^"]+)"/) || [])[1];
      if (!ad && !/aria-hidden="true"/.test(m[2])) fail(path, `adı olmayan ${m[1] === 'a' ? 'bağlantı' : 'düğme'}: ${m[0].slice(0, 90)}`);
    }
    for (const m of h.matchAll(/<(input|select|textarea)\b([^>]*)>/g)) {
      if (/type="(hidden|submit|button)"/.test(m[2]) || /aria-label(ledby)?="/.test(m[2])) continue;
      const id = (m[2].match(/\sid="([^"]+)"/) || [])[1];
      const once = h.slice(0, m.index);
      if (!(id && h.includes(`for="${id}"`)) && once.lastIndexOf('<label') <= once.lastIndexOf('</label>')) fail(path, `etiketi olmayan alan: ${m[0].slice(0, 90)}`);
    }
    // Başlık düzeyi atlanmaz (h2'den h4'e geçilmez)
    let onceki = 0;
    for (const m of h.slice(h.indexOf('<main'), h.indexOf('</main>')).matchAll(/<h([1-6])[\s>]/g)) { const n = Number(m[1]); if (onceki && n > onceki + 1) { fail(path, `başlık düzeyi atlanmış: h${onceki} → h${n}`); break; } onceki = n; }
    if (!/<a class="skip[^"]*" href="#icerik"/.test(h) || !/<main[^>]*id="icerik"/.test(h)) fail(path, '“içeriğe geç” bağlantısı ya da hedefi yok');
  }

  // 3D sahne dosyaları yayında olmalı
  for (const m of h.matchAll(/\sdata-(?:motor|model|doku|golge|sistem|js)="(\/[^"]+)"/g)) for (const u of m[1].split(' ')) if (!existsSync(join(DIST, u))) fail(path, `betik ya da 3D dosyası yok: ${u}`);

  // İçerik kuralları
  const text = visibleText(h);
  const lower = text.toLocaleLowerCase('tr');
  if (/özel teknik servis|özel kombi servis|özel servis/.test(lower) || /ÖZEL TEKNİK SERVİS/.test(h)) fail(path, '“özel teknik servis” ifadesi kullanılmış');
  for (const w of ['beyaz eşya', 'çamaşır makinesi', 'bulaşık makinesi', 'buzdolabı', 'klima servisi']) if (lower.includes(w)) fail(path, `kapsam dışı ifade: ${w}`);
  // v3: sitede yer almayan markalar ve kaldırılan ifadeler
  for (const w of ['beko', 'daikin', 'warmhaus', 'gece, hafta sonu', 'bayram dahil', 'kalorifer tesisatı hizmeti']) if (lower.includes(w)) fail(path, `kaldırılan marka/ifade: ${w}`);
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
  if (/^\/(markalar\/[a-z]+-kombi-servisi|kombi-teknik-bilgi-merkezi\/kombi-markalari\/[a-z]+)\/$/.test(path)) {
    const main = h.slice(h.indexOf('<main'), h.indexOf('</main>'));
    if (!/<aside class="indep"/.test(main) || !main.includes(NOTICE)) fail(path, 'marka sayfasında üstte bağımsız servis bildirimi yok');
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
// Dizine açık her sayfa site haritasında olmalı
for (const [path, h] of pages) if (!/<meta name="robots" content="noindex/.test(h) && !path.startsWith('/yonetim/') && !smUrls.includes(path)) fail('sitemap.xml', `eksik sayfa: ${path}`);
const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt', 'sitemap satırı yok');
if (/Disallow: \/\s*$/m.test(robots)) fail('robots.txt', 'site tamamen engellenmiş');
if (!existsSync(join(DIST, 'arama-dizini.json'))) fail('arama-dizini.json', 'yok');
else JSON.parse(readFileSync(join(DIST, 'arama-dizini.json'), 'utf8'));
const headers = readFileSync(join(DIST, '_headers'), 'utf8');
for (const hname of ['Content-Security-Policy', 'X-Content-Type-Options', 'Referrer-Policy', 'Strict-Transport-Security']) if (!headers.includes(hname)) fail('_headers', `${hname} yok`);

// Güvenlik başlıkları her sayfa yolunu kapsamalı (Netlify "/*.html" kuralı klasör adreslerine uygulanmaz)
{
  const kural = headers.split('\n').filter((l) => /^\//.test(l)).map((l) => l.trim());
  for (const path of pages.keys()) if (!kural.some((k) => (k.endsWith('/*') ? path.startsWith(k.slice(0, -1)) : k === path || (k === '/*.html' && path.endsWith('.html'))))) fail('_headers', `CSP uygulanmayan sayfa: ${path}`);
}
// Dosya boyutu sınırları (gzip): sayfa açılışını yavaşlatacak büyüme burada yakalanır
{
  const { gzipSync } = await import('node:zlib');
  const kb = (f) => gzipSync(readFileSync(f)).length / 1024;
  const varlik = readdirSync(join(DIST, 'assets'));
  const top = (re) => varlik.filter((f) => re.test(f)).reduce((t, f) => t + kb(join(DIST, 'assets', f)), 0);
  const olcu = { 'ortak CSS': [top(/^site\..*css$/), 34], 'ana sayfaya özel CSS': [top(/^ana\..*css$/), 16], 'bilgi merkezine özel CSS': [top(/^kb\..*css$/), 6], 'açılış betikleri': [top(/^(gecis|yukle|site|adimlar|bolumler|sahne3d)\..*js$/), 34], '3D motoru (sonradan yüklenir)': [top(/^uc\..*js$/), 160], 'ana sayfa HTML': [kb(join(DIST, 'index.html')), 58] };
  for (const [ad, [n, sinir]] of Object.entries(olcu)) { if (n > sinir) fail('boyut', `${ad}: ${n.toFixed(1)} KB (sınır ${sinir} KB)`); stats0[ad + ' KB'] = Number(n.toFixed(1)); }
}

// Sayfaya özel stil dosyaları: yalnız ek dosyada tanımlı bir sınıf, o dosyayı yüklemeyen sayfada kullanılırsa stilsiz kalır
{
  const oku = (re) => readdirSync(join(DIST, 'assets')).filter((f) => re.test(f)).map((f) => readFileSync(join(DIST, 'assets', f), 'utf8')).join('\n');
  const siniflar = (css) => new Set([...css.replace(/url\([^)]*\)/g, '').matchAll(/\.([A-Za-z_][\w-]*)/g)].map((m) => m[1]));
  const ortak = siniflar(oku(/^site\..*css$/));
  for (const ad of ['ana', 'sistem', 'kb']) {
    const ozel = [...siniflar(oku(new RegExp(`^${ad}\\..*css$`)))].filter((s) => !ortak.has(s));
    const baska = ['ana', 'sistem', 'kb'].filter((b) => b !== ad).map((b) => [b, siniflar(oku(new RegExp(`^${b}\\..*css$`)))]);
    for (const [path, h] of pages) {
      if (h.includes(`/assets/${ad}.`)) continue;
      const kullanilan = new Set([...h.matchAll(/\sclass="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)));
      const yuklu = baska.filter(([b]) => h.includes(`/assets/${b}.`)).map(([, s]) => s);
      const eksik = ozel.filter((s) => kullanilan.has(s) && !yuklu.some((y) => y.has(s)));
      if (eksik.length) fail(path, `stili yalnız ${ad}.css içinde olan sınıf kullanılıyor: ${eksik.slice(0, 5).join(', ')}`);
    }
  }
}

// ---------------------------------------------------------------- sayılar
const count = (re) => [...pages.keys()].filter((p) => re.test(p)).length;
const stats = {
  sayfa: pages.size,
  'bilgi merkezi makalesi': count(/^\/kombi-teknik-bilgi-merkezi\/[^/]+\/[^/]+\/$/),
  'blog yazısı': count(/^\/blog\/(?!kategori|sayfa)[^/]+\/$/),
  'hizmet sayfası': count(/^\/hizmetler\/[^/]+\/$/),
  'ilçe sayfası': count(/^\/bolgeler\/[^/]+\/$/),
  'sitemap adresi': smUrls.length,
  'iç bağlantı': linkCount,
  'çapa': anchorCount,
  görsel: imgCount,
  ...stats0,
};
// v3: merkezi marka listesi, 6 ana hizmet ve 7/24 servis talebi
{
  const { BRAND_NAMES, REMOVED_BRAND_SLUGS } = await import('../src/content/markalar.mjs');
  const form = readFileSync(join(DIST, 'servis-kaydi/index.html'), 'utf8');
  const sel = (form.match(/<select[^>]*name="marka"[\s\S]*?<\/select>/) || [''])[0];
  const opts = [...sel.matchAll(/<option(?: value="([^"]*)")?[^>]*>([^<]*)<\/option>/g)].map((m) => (m[1] ?? m[2]).replace(/&amp;/g, '&')).filter(Boolean);
  if (JSON.stringify(opts) !== JSON.stringify([...BRAND_NAMES, 'Diğer'])) fail('/servis-kaydi/', `marka seçenekleri merkezi listeyle aynı değil: ${opts.join(', ')}`);
  for (const m of REMOVED_BRAND_SLUGS) {
    if (!redirects.some(([from]) => from.startsWith(`/kombi-teknik-bilgi-merkezi/kombi-markalari/${m}/`))) fail('_redirects', `${m} marka rehberi için 301 yok`);
  }
  const svc = readdirSync(join(DIST, 'hizmetler'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
  const want = ['kombi-anakart-tamiri', 'kombi-ariza-tespiti', 'kombi-bakimi', 'kombi-revizyonu', 'kombi-tamirati', 'petek-temizligi'];
  if (JSON.stringify(svc) !== JSON.stringify(want)) fail('/hizmetler/', `hizmet sayfaları 6 ana hizmetle aynı değil: ${svc.join(', ')}`);
  const home = readFileSync(join(DIST, 'index.html'), 'utf8');
  if (!/<a class="gx__ust" href="#servis-talebi"[^>]*>(?:(?!<\/a>)[\s\S])*class="live-dot"(?:(?!<\/a>)[\s\S])*<strong>7\/24 KOMBİ SERVİS TALEBİ<\/strong>/.test(home)) fail('/', 'kapaktaki 7/24 KOMBİ SERVİS TALEBİ düğmesi yok');
  if (!/id="servis-talebi"/.test(home) || !/>7\/24 KOMBİ SERVİS TALEBİ<\/h2>/.test(home)) fail('/', '7/24 KOMBİ SERVİS TALEBİ bölümü yok');
}

// Hata kodları bölümü kaldırıldı (işletme sahibinin kararı): hiçbir sayfa o bölüme bağlantı vermez,
// eski adresler 301 ile marka sayfalarına gider. Marka → model → servis kaydı akışı çalışır.
{
  const GONE = /(?:href|action)="(\/(?:kombi-hata-kodlari|sofben-hata-kodlari|hata-kodlari)\/[^"]*)"/;
  for (const [path, h] of pages) { const m = h.match(GONE); if (m) fail(path, `kaldırılan hata kodları bölümüne bağlantı: ${m[1]}`); }
  for (const dir of ['kombi-hata-kodlari', 'sofben-hata-kodlari']) if (existsSync(join(DIST, dir))) fail(`/${dir}/`, 'kaldırılan bölüm hâlâ derleniyor');
  for (const from of ['/kombi-hata-kodlari/*', '/sofben-hata-kodlari/*', '/hata-kodlari/*']) if (!redirects.some(([f]) => f === from)) fail('_redirects', `${from} için 301 yok`);
  const { BRANDS, brandPath } = await import('../src/content/markalar.mjs');
  const { markaModelListesi, markaSofbenleri } = await import('../content/modeller.mjs');
  for (const b of BRANDS) {
    if (!redirects.some(([f, to]) => f === `/kombi-hata-kodlari/${b.slug}/*` && to === brandPath(b.slug))) fail('_redirects', `${b.name}: eski hata kodu adresi marka sayfasına gitmiyor`);
    const n = markaModelListesi(b.slug).length + markaSofbenleri(b.slug).length;
    if (!n) continue;
    const h = pages.get(brandPath(b.slug));
    const sec = (h.match(/<section class="section[^"]*"[^>]*\sid="modeller"[\s\S]*?<\/section>/) || [''])[0];
    if (!sec) { fail(brandPath(b.slug), 'model listesi bölümü (#modeller) yok'); continue; }
    const links = (sec.match(/href="\/servis-kaydi\/\?marka=[^"]*&(?:amp;)?model=[^"]*#servis-formu"/g) || []).length;
    if (links !== n) fail(brandPath(b.slug), `${n} modelden ${links} tanesi servis kaydına bağlanıyor`);
    if (h.indexOf('id="modeller"') > h.indexOf('class="wrap content-grid"')) fail(brandPath(b.slug), 'model listesi sayfanın üstünde değil');
  }
  const hub = pages.get('/markalar/');
  for (const b of BRANDS) if (markaModelListesi(b.slug).length && !hub.includes(`href="${brandPath(b.slug)}#modeller"`)) fail('/markalar/', `${b.name} kartı model listesine gitmiyor`);
  // “Kombiniz hata kodu mu veriyor?” bölümü: kod servis kaydına yazılır; kodun anlamı sitede yazılmaz
  for (const p of ['/', '/markalar/', ...BRANDS.map((b) => brandPath(b.slug))]) {
    const sec = ((pages.get(p) || '').match(/<section class="section kodcta"[\s\S]*?<\/section>/) || [''])[0];
    if (!sec) { fail(p, '“Kombiniz hata kodu mu veriyor?” bölümü yok'); continue; }
    if (!sec.includes('action="/servis-kaydi/#servis-formu"') || !sec.includes('name="kod"')) fail(p, 'hata kodu bölümü servis kaydına kodla yönlendirmiyor');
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
// Özgün sahne çizimleri: sayı, dosya, erişilebilirlik ve yerleşim
{
  const { sahneler } = await import('../content/sahneler.mjs'), man = JSON.parse(readFileSync(join(ROOT, 'src/assets/img/manifest.json'), 'utf8'));
  const keys = new Set();
  for (const s of sahneler) {
    if (keys.has(s.key)) fail('sahneler', `tekrarlanan anahtar: ${s.key}`);
    keys.add(s.key);
    if (!man[s.gorsel]) { fail('sahneler', `görsel yok: ${s.gorsel}`); continue; }
    if (s.alt.length < 10) fail('sahneler', `${s.key}: alternatif metin yok`);
    const h = pages.get(s.hedef);
    if (!h) fail('sahneler', `${s.key}: hedef sayfa yok (${s.hedef})`);
    else if (!h.includes(`/images/${s.gorsel}-`)) fail(s.hedef, `çizim kullanılmamış: ${s.gorsel}`);
  }
  // Rehber, arıza ve hizmet sayfalarının tamamında 3D çizim, ilçe sayfalarında o ilçenin seçili olduğu kabartma harita olmalı
  for (const [path, h] of pages) {
    if (/^\/(kombi-teknik-bilgi-merkezi\/(kombi-parcalari|kombi-nasil-calisir|kombi-bakimi|kombi-kullanimi|petek-ve-kalorifer-tesisati|enerji-verimliligi|kombi-markalari|kombi-arizalari|teknik-sozluk|kombi-soru-cevap)\/[^/]+\/|hizmetler\/[^/]+\/)$/.test(path) && !/<figure class="(kb-fig kb-fig--uc|sahne-fig)/.test(h)) fail(path, 'sayfada 3D çizim yok');
    if (/^\/bolgeler\/[^/]+\/$/.test(path) && !/<svg class="kh/.test(h)) fail(path, 'ilçe haritası yok');
  }
  stats['3D sahne çizimi'] = sahneler.length;
  // Parça haritası: her arıza ve parça sayfasında bir tane; numaraların çizgileri görselin içinde kalmalı
  let harita = 0;
  for (const [path, h] of pages) {
    const n = (h.match(/<figure class="yer[ "]/g) || []).length; harita += n;
    if (/^\/kombi-teknik-bilgi-merkezi\/(kombi-parcalari|kombi-arizalari)\/[^/]+\/$/.test(path) && n !== 1) fail('parça haritası', `${path}: ${n} harita`);
    // Haritadaki numaralar yanındaki listeyle bire bir aynı olmalı
    const no = [...h.matchAll(/<svg class="yer__no"[\s\S]*?<\/svg>/g)].flatMap(([svg]) => [...svg.matchAll(/<text [^>]*>(\d+)</g)].map((m) => +m[1])).sort((x, y) => x - y).join(), liste = path === '/kombi-teknik-bilgi-merkezi/' ? Array.from({ length: (h.match(/<ol class="legend">[\s\S]*?<\/ol>/)?.[0].match(/<li>/g) || []).length }, (_, i) => i + 1).join() : [...h.matchAll(/<b class="konular__no">(\d+)</g)].map((m) => m[1]).join();
    if (no !== liste) fail('parça haritası', `${path}: numaralar listeyle uyuşmuyor (${no} / ${liste})`);
    // Haritadaki her numara, listede aynı sıradaki parçanın sayfasını açar
    const numaraBag = [...h.matchAll(/<a class="yer__n yer__n--(\d+)" href="([^"]+)"/g)].sort((a, b) => a[1] - b[1]).map((m) => m[2]);
    if (numaraBag.length) {
      const listeBag = [...(h.match(path === '/kombi-teknik-bilgi-merkezi/' ? /<ol class="legend">[\s\S]*?<\/ol>/ : /<div class="kb-parts">[\s\S]*?<\/ul>/)?.[0] || '').matchAll(/<li><a href="([^"]+)"/g)].map((m) => m[1]);
      if (numaraBag.join() !== listeBag.join()) fail('parça haritası', `${path}: numaraların bağlantıları listeyle uyuşmuyor`);
    } else if (liste) fail('parça haritası', `${path}: numaralar bağlantı değil`);
    for (const [svg] of h.matchAll(/<svg class="yer__no"[\s\S]*?<\/svg>/g)) for (const m of svg.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)"/g)) if (+m[1] < 0 || +m[1] > 100 || +m[2] < 0 || +m[2] > 100) fail('parça haritası', `${path}: nokta görselin dışında (${m[1]}, ${m[2]})`);
  }
  stats['3D parça haritası'] = harita;
}
// Önizleme (varsa): dosya sınırı, göreli bağlantılar dosyaya çözülüyor
{
  const PV = join(ROOT, 'preview');
  if (existsSync(join(PV, 'index.html'))) {
    const pvFiles = [];
    const walkPv = (d) => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) walkPv(p); else pvFiles.push(p); } };
    walkPv(PV);
    // Claude önizlemesine bir seferde en çok 256 dosya gönderilir
    if (pvFiles.length > 256) warn.push(`preview: önizleme 256 dosyadan büyük (${pvFiles.length}); birkaç seferde gönderilir`);
    let broken = 0;
    for (const f of pvFiles.filter((p) => p.endsWith('.html') && !p.endsWith('_artifact-main.html'))) {
      const h = readFileSync(f, 'utf8').replace(/<script(?! type="application\/json")[\s\S]*?<\/script>/g, '');
      for (const [, u] of h.matchAll(/(?:href|src)="([^"#:?]+)(?:[?#][^"]*)?"/g)) {
        if (u.startsWith('//') || u.startsWith('data') || u === '') continue;
        if (!existsSync(join(dirname(f), u))) { if (broken++ < 10) fail(posix.relative(PV, f), `önizlemede kırık göreli bağlantı: ${u}`); }
      }
    }
    stats['önizleme dosyası'] = pvFiles.length;
  }
}
console.log('Sayılar:', JSON.stringify(stats, null, 1));
if (warn.length) console.log(`\nUyarılar (${warn.length}):\n` + warn.slice(0, 40).join('\n') + (warn.length > 40 ? `\n… +${warn.length - 40}` : ''));
if (errors.length) {
  // Tür başına sayı ve ilk örnekler; tek bir kural yüzlerce sayfada takılınca liste okunur kalır
  const tur = new Map();
  for (const e of errors) { const k = e.replace(/^[^:]+: /, '').replace(/[:(“].*$/, '').trim(); if (!tur.has(k)) tur.set(k, []); tur.get(k).push(e); }
  console.error(`\nHATALAR (${errors.length}):`);
  for (const [k, l] of [...tur].sort((x, y) => y[1].length - x[1].length)) console.error(`\n${l.length} × ${k}\n  ` + l.slice(0, 6).join('\n  ') + (l.length > 6 ? `\n  … +${l.length - 6}` : ''));
  process.exit(1);
}
console.log('\nTüm statik kontroller geçti.');
