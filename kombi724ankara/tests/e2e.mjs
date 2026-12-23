// Tarayıcı testleri (Playwright/Chromium). Yerel test sunucusunu başlatır (canlıdaki CSP dahil) ve siteyi uçtan uca dener:
// bütün sayfalar telefon ve masaüstünde; menüler, arama, marka → model → servis kaydı, WhatsApp mesajları, 3D sahneler, sayfa geçişi.
//   node tests/e2e.mjs                               hepsi (işler aynı anda yürür)
//   node tests/e2e.mjs --yalniz=form,uc              yalnız adı geçen gruplar: sayfa, menu, form, akis, arama, uc, gecis, temel, yon
//   node tests/e2e.mjs --yalniz=sayfa --parca=1/2    sayfa taramasının bir bölümü
import { spawn, execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { availableParallelism } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const WA = '905357212190';
const TEL = 'tel:+905357212190';
const secenek = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')));
const gruplar = secenek.yalniz ? secenek.yalniz.split(',') : null;
const [parca, parcaSayisi] = (secenek.parca || '1/1').split('/').map(Number);

let pw;
try { pw = await import('playwright'); } catch { pw = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright'); }
const { chromium, devices } = pw;

const PORT = await new Promise((r) => { const s = createServer().listen(0, () => { const { port } = s.address(); s.close(() => r(port)); }); });
const BASE = `http://localhost:${PORT}`;
const server = spawn(process.execPath, [join(ROOT, 'scripts/serve.mjs'), String(PORT)], { stdio: 'pipe' });
await new Promise((r) => server.stdout.once('data', r));
const browser = await chromium.launch();

const TELEFON = { ...devices['iPhone 13'], deviceScaleFactor: 1 };
const MASAUSTU = { viewport: { width: 1440, height: 900 } };
const isler = [];
const test = (grup, ad, calis) => { if (!gruplar || gruplar.includes(grup)) isler.push({ grup, ad, calis }); };

/** Yeni sayfa: konsol ve betik hataları (CSP engelleri dahil) toplanır; test sonunda boş olmalıdır.
 *  3D varsayılan olarak posterle çalışır; canlı modeli yalnızca "uc" grubu açar. */
async function ac(profil, { uc = 'kapali', sahteAc = false, ...ek } = {}) {
  const ctx = await browser.newContext({ ...profil, ...ek });
  await ctx.addInitScript(() => { window.__yuklenen = []; document.addEventListener('load', (e) => { if (e.target.tagName === 'SCRIPT') window.__yuklenen.push(e.target.src); }, true); });
  // İlk çizimden başlayarak sayfanın en geniş hâli (telefonda taşma, sayfayı uzaklaştırıp her şeyi küçültür)
  await ctx.addInitScript(() => { const o = () => { window.__enGenis = Math.max(window.__enGenis || 0, innerWidth, document.documentElement.scrollWidth); }; for (const a of ['DOMContentLoaded', 'load', 'pagereveal']) addEventListener(a, o); });
  if (uc) await ctx.addInitScript((v) => { try { sessionStorage.setItem('3d', v); } catch { /* yok */ } }, uc);
  if (sahteAc) await ctx.addInitScript(() => { window.__opened = []; window.open = (u) => { window.__opened.push(String(u)); return {}; }; });
  const page = await ctx.newPage();
  const sorun = [];
  page.on('pageerror', (e) => sorun.push(`${page.url()} betik hatası: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') sorun.push(`${page.url()} konsol: ${m.text()}`); });
  page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASE)) sorun.push(`${r.status()} ${r.url()}`); });
  return { ctx, page, sorun };
}
/** Tek bağlamlı test: iş bitince hata kalmadığı denetlenir ve bağlam kapanır. */
const sayfada = (profil, ayar, is) => async () => {
  const o = await ac(profil, ayar);
  try { const not = await is(o); assert.deepEqual(o.sorun, []); return not; } finally { await o.ctx.close(); }
};
/** Sayfayı açar ve ilk çizimden sonra yüklenen betiklerin çalışmasını bekler. */
const git = async (page, yol) => {
  await page.goto(BASE + yol, { waitUntil: 'load' });
  await page.waitForFunction(() => { const son = document.querySelector('[data-js]').dataset.js.split(' ').pop(); return window.__yuklenen.some((u) => u.endsWith(son)); });
};
const deger = (page, s) => page.$eval(s, (e) => e.value);
const alan = (ad, form = '#servis-formu') => `${form} [name=${ad}]`;

// ================================================================= sayfa: bütün sayfalar
const sitemap = readFileSync(join(ROOT, 'dist/sitemap.xml'), 'utf8');
const hepsi = [...sitemap.matchAll(/<loc>https:\/\/kombi724ankara\.com([^<]+)<\/loc>/g)].map((m) => m[1]).concat('/kombi-teknik-bilgi-merkezi/arama/');
const ornek = [
  '/', '/hizmetler/', '/hizmetler/kombi-bakimi/', '/hizmetler/kombi-anakart-tamiri/', '/hizmetler/kalorifer-tesisati/', '/servis-kaydi/', '/fiyat-teklifi/', '/iletisim/',
  '/bolgeler/', '/bolgeler/kecioren-kombi-servisi/', '/bolgeler/cankaya-kombi-servisi/cayyolu/', '/kombi-teknik-bilgi-merkezi/', '/kombi-teknik-bilgi-merkezi/kombi-parcalari/',
  '/kombi-teknik-bilgi-merkezi/kombi-parcalari/genlesme-tanki/', '/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-basinc-dusuruyor/',
  '/kombi-teknik-bilgi-merkezi/kombi-nasil-calisir/kombinin-temel-calisma-prensibi/', '/kombi-teknik-bilgi-merkezi/teknik-sozluk/', '/kombi-teknik-bilgi-merkezi/arama/',
  '/kombi-teknik-bilgi-merkezi/kombi-markalari/vaillant/', '/markalar/', '/markalar/baymak-kombi-servisi/', '/kombiler/',
  '/blog/', '/blog/kategori/enerji-verimliligi/', '/blog/ankara-kis-sartlarinda-verimli-isinma/', '/blog/kombi-mi-isi-pompasi-mi/', '/hakkimizda/', '/sahadan-kareler/', '/sss/', '/gorsel-kaynaklari/', '/kvkk-aydinlatma-metni/',
];
const profiller = [
  ['telefon 390', TELEFON, hepsi],
  ['masaüstü 1440', MASAUSTU, hepsi],
  ['küçük telefon 360', { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true }, ornek],
  ['tablet dikey 810', { ...devices['iPad (gen 7)'], deviceScaleFactor: 1 }, ornek],
  ['tablet yatay 1080', { ...devices['iPad (gen 7) landscape'], deviceScaleFactor: 1 }, ornek],
  ['tablet yatay 1024', { viewport: { width: 1024, height: 768 }, isMobile: true, hasTouch: true }, ornek],
  ['geniş ekran 1920', { viewport: { width: 1920, height: 1080 } }, ornek],
];
const taramaOzet = {};
for (const [ad, profil, yollar] of profiller) {
  const bolum = yollar.filter((_, i) => i % parcaSayisi === parca - 1);
  for (let i = 0; i < bolum.length; i += 40) {
    const liste = bolum.slice(i, i + 40);
    test('sayfa', null, async () => {
      const { ctx, page, sorun } = await ac(profil);
      try {
        for (const p of liste) {
          await page.goto(BASE + p, { waitUntil: 'load' });
          const m = await page.evaluate(async (en) => {
            for (const img of document.images) img.loading = 'eager';
            await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 4000); }))));
            // Yatay taşma: gövde "clip" olduğundan belge genişliği yetmez; kenarı aşan öğeler de aranır (kaydırılan raflar hariç)
            const kesik = (e) => { for (let k = e.parentElement; k && k !== document.body; k = k.parentElement) { const s = getComputedStyle(k); if (s.overflowX !== 'visible' || s.position === 'fixed') return true; } return false; };
            const asan = [...document.querySelectorAll('main h1,main h2,main h3,main p,main a,main button,main li,main input,main select,main textarea,main img,main svg,footer a,footer p')]
              .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && (r.right > en + 1 || r.left < -1) && !e.closest('svg svg, .sr-only') && !kesik(e); });
            return {
              tasma: document.documentElement.scrollWidth - en, ilk: window.__enGenis - en, asan: asan.slice(0, 2).map((e) => `${e.tagName}.${e.className.baseVal ?? e.className}`),
              kirik: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.currentSrc || i.src),
            };
          }, profil.viewport.width);
          if (m.tasma > 1) sorun.push(`${p}: yatay taşma ${m.tasma}px`);
          else if (m.ilk > 1) sorun.push(`${p}: ilk çizimde yatay taşma ${m.ilk}px`);
          if (m.asan.length) sorun.push(`${p}: ekran dışına çıkan öğe ${m.asan.join(', ')}`);
          if (m.kirik.length) sorun.push(`${p}: yüklenmeyen görsel ${m.kirik.slice(0, 2).join(', ')}`);
        }
        const o = (taramaOzet[ad] ||= { sayfa: 0, sorun: [] });
        o.sayfa += liste.length; o.sorun.push(...sorun);
      } finally { await ctx.close(); }
    });
  }
}

// ================================================================= menu: üst menü ve hızlı iletişim
test('menu', 'mobil menü: açılır, alt menü çalışır, Esc ile kapanır; bütün ana öğeler var', sayfada(TELEFON, {}, async ({ page }) => {
  await page.goto(BASE + '/');
  await page.click('[data-menu-btn]');
  await page.waitForSelector('[data-nav][data-open]');
  await page.click('#mega-hizmet >> xpath=..//button');
  assert.equal(await page.isVisible('#mega-hizmet a[href="/hizmetler/kombi-anakart-tamiri/"]'), true);
  await page.keyboard.press('Escape');
  assert.equal(await page.getAttribute('[data-menu-btn]', 'aria-expanded'), 'false');
  for (const label of ['Ana Sayfa', 'Kombi Bakımı', 'Kombi Tamiri', 'Kombi Revizyonu', 'Anakart Tamiri', 'Petek Temizliği', 'Blog', 'Hakkımızda', 'İletişim']) {
    assert.ok(await page.locator(`.nav__list >> text="${label}"`).count(), `menüde yok: ${label}`);
  }
}));
test('menu', 'mobil menü: kaydırılmış sayfada da tam ekran açılır', sayfada(TELEFON, {}, async ({ page }) => {
  await page.goto(BASE + '/');
  await page.waitForFunction(() => document.querySelector('[data-header]'));
  await page.evaluate(() => scrollTo(0, 1500));
  await page.waitForFunction(() => document.querySelector('[data-header]').classList.contains('is-scrolled'));
  await page.click('[data-menu-btn]');
  await page.waitForSelector('[data-nav][data-open]');
  const h = await page.evaluate(() => document.querySelector('[data-nav]').getBoundingClientRect().height);
  assert.ok(h > 400, `menü sıkışıyor: ${Math.round(h)}px`);
}));
test('menu', 'masaüstü başlık: mega menü açılır; telefon, WhatsApp ve servis kaydı görünür', sayfada(MASAUSTU, {}, async ({ page }) => {
  await page.goto(BASE + '/');
  await page.hover('button[aria-controls="mega-bilgi"]');
  await page.waitForSelector('#mega-bilgi a[href="/kombi-teknik-bilgi-merkezi/kombi-arizalari/"]', { state: 'visible' });
  assert.equal(await page.locator('a[href*="hata-kodlari"]').count(), 0);
  assert.equal(await page.isVisible('.nav__item--kod > a[href="/markalar/"]'), true);
  assert.equal(await page.isVisible(`.header__contact a.hline[href="${TEL}"]`), true);
  assert.equal(await page.isVisible('.header__contact a[href^="https://wa.me/905357212190"]'), true);
  assert.equal(await page.isVisible('.header__contact a[href="/servis-kaydi/"]'), true);
}));
test('menu', 'sabit mobil çubuk: ARA telefonu, WHATSAPP sohbeti açar ve kaydırınca yerinde kalır', sayfada(TELEFON, {}, async ({ page }) => {
  for (const yol of ['/', '/hizmetler/petek-temizligi/', '/blog/']) {
    await page.goto(BASE + yol);
    for (const y of [0, 1800]) {
      await page.evaluate((v) => scrollTo(0, v), y);
      const k = await page.$$eval('.action-bar a', (a) => a.map((x) => { const r = x.getBoundingClientRect(); return [x.getAttribute('href').split('?')[0], r.height, r.bottom <= innerHeight + 1 && r.top > innerHeight - 120]; }));
      assert.deepEqual(k.map((x) => x[0]), [TEL, `https://wa.me/${WA}`]);
      assert.ok(k.every((x) => x[1] >= 48 && x[2]), `${yol}: çubuk ${JSON.stringify(k)}`);
    }
  }
}));
test('menu', 'üst menü Hizmet Bölgeleri: ilçe → mahalle → servis kaydı formu dolu açılır', sayfada({ viewport: { width: 1280, height: 900 } }, {}, async ({ page }) => {
  await page.goto(BASE + '/blog/');
  await page.click('.nav__item--bolge .nav__toggle');
  await page.click('[data-mbolge-ilce="golbasi"] summary');
  await page.click('[data-mbolge-ilce="golbasi"] .mbolge__ul a >> text=İncek');
  await page.waitForURL(/\/servis-kaydi\//);
  await page.waitForFunction(() => document.getElementById('servis-formu').elements.mahalle.value === 'İncek');
  assert.equal(await deger(page, alan('ilce')), 'Gölbaşı');
}));

// ================================================================= form: servis kaydı (yalnızca WhatsApp)
const f = '#servis-formu';
const png = Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d49444154789c6360000002000154a24f5d0000000049454e44ae426082', 'hex');
const foto = (n, boy = png.length) => Array.from({ length: n }, (_, i) => ({ name: `kombi-${i + 1}.png`, mimeType: 'image/png', buffer: boy > png.length ? Buffer.concat([png, Buffer.alloc(boy - png.length)]) : png }));
// Form dört adımlıdır: İletişim → Adres → Kombi → Gönder. Her adım dolunca “Devam” ile geçilir.
const devam = (page) => page.click(`${f} [data-sadim-ileri]`);
/** n. adım görünene ve 3D geçiş bitene kadar bekler */
const adimda = (page, n) => page.waitForFunction(([s, i]) => {
  const k = document.querySelector(s), a = [...k.querySelectorAll('[data-sadim]')];
  return !k.querySelector('.is-donuyor') && a.every((x, j) => (x.offsetParent !== null) === (j === i - 1)) && k.querySelector('[data-sadim-git][aria-current=step]').dataset.sadimGit === String(i - 1);
}, [f, n]);
const adimlar = [
  async (page) => { await page.fill(alan('ad'), 'Ayşe Yılmaz'); await page.fill(alan('telefon'), '0532 111 22 33'); },
  async (page) => { await page.selectOption(alan('ilce'), 'Keçiören'); await page.selectOption(alan('mahalle'), 'Osmangazi'); await page.fill(alan('adres'), 'Örnek Sokak No: 5 Daire: 3'); },
  async (page) => { await page.selectOption(alan('marka'), 'Vaillant'); await page.selectOption(alan('ariza'), 'Kombi basıncı düşüyor'); },
];
/** Önceki adımları doldurarak n. adıma kadar ilerler */
async function adimaGel(page, n) {
  await page.waitForSelector(`${f}.is-adimli`);
  for (let i = 1; i < n; i++) { await adimlar[i - 1](page); await devam(page); await adimda(page, i + 1); }
}
const hatalar = (page) => page.$$eval(`${f} [aria-invalid=true]`, (a) => a.map((x) => x.name));
for (const [cihaz, profil] of [['telefon', TELEFON], ['masaüstü', MASAUSTU]]) {
  test('form', `servis formu (${cihaz}): her adım kendi alanlarını denetler, tam bilgi doğru WhatsApp mesajını açar`, sayfada(profil, { sahteAc: true }, async ({ page }) => {
    await page.goto(BASE + '/servis-kaydi/');
    await adimda(page, 1);
    await devam(page);
    assert.deepEqual(await hatalar(page), ['ad', 'telefon']);
    await page.fill(alan('telefon'), '123');
    await devam(page);
    assert.match(await page.textContent('#servis-formu-telefon-err'), /Geçerli bir telefon/);
    await adimda(page, 1);
    await adimaGel(page, 2);
    await devam(page);
    assert.deepEqual(await hatalar(page), ['ilce', 'mahalle', 'adres']);
    await adimlar[1](page);
    await devam(page);
    await adimda(page, 3);
    await devam(page);
    assert.deepEqual(await hatalar(page), ['marka', 'ariza']);

    // İsteğe bağlı bölüm: tarih, saat, fotoğraf, not
    assert.equal(await page.isVisible(alan('tarih')), false);
    await page.click(`${f} [data-sform-ek] > summary`);
    await page.setInputFiles(alan('foto'), foto(4));
    assert.match(await page.textContent('#servis-formu-foto-err'), /En fazla 3/);
    await page.setInputFiles(alan('foto'), foto(1, 6 * 1024 * 1024));
    assert.match(await page.textContent('#servis-formu-foto-err'), /5 MB/);
    // Hatalı fotoğrafla bölüm kapatılsa da adım geçilmez, bölüm yeniden açılır
    await adimlar[2](page);
    await page.click(`${f} [data-sform-ek] > summary`);
    await devam(page);
    await page.waitForSelector('#servis-formu-foto-err', { state: 'visible' });
    await adimda(page, 3);

    await page.waitForSelector(`${alan('model')} option[value="ecoTEC intro"]`, { state: 'attached' });
    await page.selectOption(alan('model'), 'ecoTEC intro');
    await page.fill(alan('tarih'), '2030-01-15');
    await page.selectOption(alan('saat'), '08:00–12:00');
    await page.setInputFiles(alan('foto'), foto(2));
    await page.fill(alan('aciklama'), 'Ekranda F.22 görünüyor.');
    await devam(page);
    await adimda(page, 4);
    assert.deepEqual(await page.$$eval(`${f} [data-sozet="tam"] button`, (a) => a.map((x) => x.textContent)), ['Kişi Ayşe Yılmaz, 0532 111 22 33', 'Adres Osmangazi, Keçiören', 'Kombi Vaillant ecoTEC intro', 'Talep Kombi basıncı düşüyor']);
    await page.click(`${f} button[type=submit]`);
    assert.match(await page.textContent(`${f} [data-error-summary]`), /KVKK/);
    assert.deepEqual(await page.evaluate(() => window.__opened), []);
    await page.check(alan('kvkk'));
    await page.click(`${f} button[type=submit]`);
    const acilan = await page.evaluate(() => window.__opened);
    assert.equal(acilan.length, 1);
    const url = new URL(acilan[0]);
    assert.equal(url.origin + url.pathname, `https://wa.me/${WA}`);
    assert.equal(url.searchParams.get('text'), [
      'Yeni Servis Talebi', 'Ad Soyad: Ayşe Yılmaz', 'Telefon: 0532 111 22 33', 'İlçe: Keçiören', 'Mahalle: Osmangazi', 'Adres: Örnek Sokak No: 5 Daire: 3',
      'Marka: Vaillant', 'Model: ecoTEC intro', 'Hata kodu: -', 'Talep: Kombi basıncı düşüyor', 'Tercih edilen zaman: 15.01.2030, 08:00–12:00',
      'Fotoğraf: 2 adet (sohbete eklenecek)', 'Not: Ekranda F.22 görünüyor.', 'İletişim tercihi: Telefonla aranmak istiyorum',
    ].join('\n'));
    assert.equal(await page.isVisible('[data-done]'), true);
    assert.equal(await page.isVisible('[data-photo-help]'), true);
  }));
}
test('form', 'servis formu adımları: geri dönülür, özetten adım açılır, bilgiler korunur, Enter sonraki adıma geçer', sayfada(TELEFON, { sahteAc: true }, async ({ page }) => {
  await page.goto(BASE + '/servis-kaydi/');
  await adimda(page, 1);
  assert.deepEqual(await page.$$eval(`${f} [data-sadim-git]`, (b) => b.map((x) => x.disabled)), [false, true, true, true]);
  await adimlar[0](page);
  await page.press(alan('telefon'), 'Enter');
  await adimda(page, 2);
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Kombi nerede?');
  assert.match(await page.textContent(`${f} [data-sadim-durum]`), /2 \/ 4/);
  await page.click(`${f} [data-sadim-geri]`);
  await adimda(page, 1);
  assert.equal(await deger(page, alan('ad')), 'Ayşe Yılmaz');
  await devam(page);
  await adimda(page, 2);
  await adimlar[1](page);
  await devam(page);
  await adimda(page, 3);
  await adimlar[2](page);
  // Ara adımda özet: diğer adımların bilgisi; dokununca o adım açılır
  await page.click(`${f} [data-sozet=""] button:has-text("Osmangazi, Keçiören")`);
  await adimda(page, 2);
  await page.fill(alan('adres'), 'Yeni Sokak No: 7');
  await page.click(`${f} [data-sadim-git="2"]`);
  await adimda(page, 3);
  assert.equal(await deger(page, alan('marka')), 'Vaillant');
  await devam(page);
  await adimda(page, 4);
  assert.match(await page.textContent('[data-wa-onizleme]'), /Adres: Yeni Sokak No: 7\n/);
  // Gönderirken eski bir adımda eksik çıkarsa o adım açılır ve alan gösterilir
  await page.check(alan('kvkk'));
  await page.$eval(alan('ad'), (e) => { e.value = ''; });
  await page.click(`${f} button[type=submit]`);
  await adimda(page, 1);
  assert.deepEqual(await hatalar(page), ['ad']);
  assert.equal(await page.isVisible(`${f} [data-error-summary]`), true);
  assert.deepEqual(await page.evaluate(() => window.__opened), []);
}));
test('form', 'servis formu: adım betiği yüklenemezse bütün alanlar görünür ve form yine çalışır', async () => {
  const { ctx, page } = await ac(TELEFON, { sahteAc: true });
  try {
    await ctx.route(/\/assets\/adimlar\.[^/]*js$/, (r) => r.abort());
    await page.goto(BASE + '/servis-kaydi/');
    await page.waitForSelector('html.js-hata', { state: 'attached' });
    for (const ad of ['ad', 'ilce', 'adres', 'marka', 'kvkk']) assert.equal(await page.isVisible(alan(ad)), true, `${ad} görünmüyor`);
    assert.equal(await page.isVisible(`${f} [data-sadim-ileri]`), false);
    await page.click(`${f} button[type=submit]`);
    assert.equal(await page.locator(`${f} [data-error-summary] li`).count(), 8, 'boş gönderimde 8 zorunlu alan hatası beklenir');
    for (const a of adimlar) await a(page);
    await page.check(alan('kvkk'));
    await page.click(`${f} button[type=submit]`);
    assert.equal((await page.evaluate(() => window.__opened)).length, 1);
  } finally { await ctx.close(); }
});
test('form', 'servis formu: WhatsApp yeni sekmede açılır; sayfa yerinde kalır ve “hazırlandı” kutusu görünür', async () => {
  const { ctx, page, sorun } = await ac(TELEFON);
  try {
    await ctx.route('https://wa.me/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'WhatsApp' }));
    await page.goto(BASE + '/servis-kaydi/');
    await adimaGel(page, 4);
    await page.check(alan('kvkk'));
    const [yeni] = await Promise.all([ctx.waitForEvent('page'), page.click(`${f} button[type=submit]`)]);
    await yeni.waitForURL(/wa\.me/);
    await page.waitForSelector('[data-done]', { state: 'visible' });
    assert.equal(new URL(page.url()).pathname, '/servis-kaydi/');
    assert.match(await page.textContent('[data-done]'), /gönder.*düğmesine dokunmayı unutmayın/s);
    assert.match(await page.getAttribute('[data-wa-again]', 'href'), /^https:\/\/wa\.me\/905357212190\?text=/);
    assert.deepEqual(sorun, []);
  } finally { await ctx.close(); }
});
test('form', 'servis formu: gizli alanı dolduran bot hiçbir şey gönderemez', sayfada(TELEFON, { sahteAc: true }, async ({ page }) => {
  await page.goto(BASE + '/servis-kaydi/');
  await adimaGel(page, 4);
  await page.check(alan('kvkk'));
  await page.$eval(alan('web'), (e) => { e.value = 'x'; });
  await page.click(`${f} button[type=submit]`);
  assert.deepEqual(await page.evaluate(() => window.__opened), []);
}));
test('form', '?hizmet=, ?konu= ve ?kod= bağlantıları talep türünü, notu ve kodu hazır getirir', sayfada(TELEFON, {}, async ({ page }) => {
  await page.goto(BASE + '/servis-kaydi/?hizmet=' + encodeURIComponent('Petek Temizliği') + '&konu=' + encodeURIComponent('Petek neden ısınmaz?'));
  await page.waitForFunction((s) => document.querySelector(s).value === 'Petek Temizliği', alan('ariza'));
  assert.match(await deger(page, alan('aciklama')), /Konu: Petek neden ısınmaz\?/);
  await adimlar[0](page); await devam(page); await adimda(page, 2);
  await adimlar[1](page); await devam(page); await adimda(page, 3);
  assert.equal(await page.isVisible(alan('aciklama')), true, 'hazır not kapalı bölümde gizli kalmamalı');
  await page.goto(BASE + '/servis-kaydi/?kod=F.28&marka=Vaillant');
  await page.waitForFunction((s) => document.querySelector(s).value === 'F.28', alan('kod'));
  assert.equal(await deger(page, alan('marka')), 'Vaillant');
}));
test('form', 'model listesi: marka seçilince dolar, listede olmayan model elle yazılır', sayfada(TELEFON, {}, async ({ page }) => {
  await page.goto(BASE + '/servis-kaydi/');
  await adimaGel(page, 3);
  assert.equal(await page.$eval(alan('model'), (e) => e.disabled), true);
  await page.selectOption(alan('marka'), 'Baymak');
  await page.waitForSelector(`${alan('model')} option[value="__diger"]`, { state: 'attached' });
  const n = await page.$$eval(`${alan('model')} option`, (o) => o.length);
  assert.ok(n > 10, 'Baymak modelleri listelenmedi: ' + n);
  await page.selectOption(alan('model'), 'Duotec');
  await page.selectOption(alan('marka'), 'Vaillant');
  await page.waitForSelector(`${alan('model')} option[value="ecoTEC pure"]`, { state: 'attached' });
  assert.equal(await deger(page, alan('model')), '');
  await page.selectOption(alan('model'), '__diger');
  assert.equal(await page.isVisible(alan('model_diger')), true);
  await page.fill(alan('model_diger'), 'Eski Model 2009');
  assert.match(await page.textContent(`${f} [data-wa-onizleme]`), /Model: Eski Model 2009/);
  await page.goto(BASE + '/servis-kaydi/?marka=Baymak&model=' + encodeURIComponent('Bilinmeyen X'));
  await page.waitForFunction((s) => document.querySelector(s).value === '__diger', alan('model'));
  assert.equal(await deger(page, alan('model_diger')), 'Bilinmeyen X');
}));
test('form', 'mahalle listesi: ilçeye göre dolar; “listede yok” ile elle yazılır', sayfada(MASAUSTU, {}, async ({ page }) => {
  await page.goto(BASE + '/servis-kaydi/');
  const sec = alan('mahalle');
  await adimaGel(page, 2);
  await page.waitForFunction((s) => document.querySelectorAll(`${s} option`).length === 1, sec);
  await page.selectOption(alan('ilce'), 'Altındağ');
  assert.equal(await page.locator(`${sec} option`).count(), 26 + 2);
  await page.selectOption(sec, 'Aydınlıkevler');
  await page.selectOption(alan('ilce'), 'Pursaklar');
  assert.equal(await deger(page, sec), '');
  await page.selectOption(sec, '__diger');
  await page.waitForSelector(alan('mahalle_diger'), { state: 'visible' });
  await page.fill(alan('mahalle_diger'), 'Yeni Mahalle');
  assert.match(await page.textContent('[data-wa-onizleme]'), /Mahalle: Yeni Mahalle/);
  await page.goto(BASE + '/servis-kaydi/?ilce=Mamak&mahalle=Bilinmeyen');
  await page.waitForFunction(() => document.getElementById('servis-formu').elements.mahalle_diger.value === 'Bilinmeyen');
}));
test('form', 'iletişim formu doğrular ve WhatsApp mesajı açar; servis kayıt formu da sayfada', sayfada(TELEFON, { sahteAc: true }, async ({ page }) => {
  await page.goto(BASE + '/iletisim/');
  const i = '#iletisim-formu';
  await page.click(`${i} button[type=submit]`);
  assert.equal(await page.locator(`${i} [data-error-summary] li`).count(), 4);
  await page.fill(alan('ad', i), 'Mehmet Kaya');
  await page.fill(alan('telefon', i), '0312 555 44 33');
  await page.selectOption(alan('konu', i), 'Ücret bilgisi');
  await page.fill(alan('mesaj', i), 'Petek temizliği hakkında bilgi almak istiyorum.');
  await page.check(alan('kvkk', i));
  await page.click(`${i} button[type=submit]`);
  const m = new URL((await page.evaluate(() => window.__opened))[0]).searchParams.get('text');
  assert.equal(m, 'Yeni Mesaj\nAd Soyad: Mehmet Kaya\nTelefon: 0312 555 44 33\nKonu: Ücret bilgisi\nMesaj: Petek temizliği hakkında bilgi almak istiyorum.');
  assert.ok(await page.locator(f).count());
}));
test('form', 'fiyat teklifi: eksik alan uyarır; seçimler WhatsApp mesajına yazılır, tutar gösterilmez', sayfada(TELEFON, {}, async ({ page }) => {
  await page.goto(BASE + '/fiyat-teklifi/');
  const t = '#teklif-sihirbazi';
  await page.waitForFunction(() => document.querySelector('[data-mesaj]').value.includes('Arıza / talep'));
  await page.click(`${t} [data-wa-git]`);
  assert.equal(await page.locator(`${t} [data-hata]:visible`).count(), 3);
  await page.selectOption(alan('talep', t), 'Petek temizliği');
  await page.selectOption(alan('marka', t), 'baymak');
  await page.selectOption(alan('ilce', t), 'Mamak');
  await page.selectOption(alan('mahalle', t), 'Kayaş');
  const u = new URL(await page.getAttribute(`${t} [data-wa-git]`, 'href'));
  assert.equal(u.origin + u.pathname, `https://wa.me/${WA}`);
  assert.match(u.searchParams.get('text'), /Arıza \/ talep: Petek temizliği\nMarka: Baymak\nİlçe: Mamak \/ Kayaş/);
  assert.doesNotMatch(await page.innerText('main'), /\d+\s?(TL|₺)/);
}));

// ================================================================= akis: ana sayfa ve sayfalar arası akışlar
test('akis', 'modeller ve şofbenler: seçilen model servis kaydını marka ve modelle hazır açar', sayfada(TELEFON, {}, async ({ page }) => {
  await page.goto(BASE + '/kombiler/');
  assert.deepEqual(await page.$$eval('.modelgrup:not([hidden])', (g) => g.map((x) => x.id)), ['vaillant'], 'önce tek marka açık durur');
  await page.fill('#model-ara', 'hgw'); assert.deepEqual(await page.$$eval('.modelgrup:not([hidden])', (g) => g.map((x) => x.id)), ['sofbenler'], 'arama bütün markalarda süzer');
  await page.click('.modelnav a[href="#tum-modeller"]'); assert.equal(await page.locator('.modelgrup:visible').count(), await page.locator('.modelgrup').count());
  await page.click('.modelnav a[href="#baymak"]'); assert.equal(await page.locator('.modelgrup:visible').count(), 1);
  await page.click('#baymak .seri >> nth=0');
  await page.waitForURL(/\/servis-kaydi\//);
  await page.waitForFunction((s) => document.querySelector(s).value === 'Duotec', alan('model'));
  assert.equal(await deger(page, alan('marka')), 'Baymak');
  await page.goto(BASE + '/kombiler/');
  assert.equal(await page.$$eval('#sofbenler a.seri', (a) => a.length), 7);
  await page.click('.modelnav a[href="#sofbenler"]');
  await page.click('#sofbenler a.seri:has-text("E.C.A. HGW 11 Şofben")');
  await page.waitForURL(/\/servis-kaydi\//);
  await page.waitForFunction((s) => document.querySelector(s).value === 'E.C.A. HGW 11 Şofben', alan('model'));
  assert.equal(await deger(page, alan('marka')), 'E.C.A.');
  assert.deepEqual(await page.$$eval(`${alan('model')} optgroup`, (g) => g.map((x) => x.label)), ['Kombi', 'Şofben']);
  assert.match(await page.textContent(`${f} [data-wa-onizleme]`), /Model: E\.C\.A\. HGW 11 Şofben/);
}));
test('akis', 'markalar: markaya dokununca modeller açılır, model servis kaydını hazır açar', sayfada(TELEFON, {}, async ({ page }) => {
  await page.goto(BASE + '/markalar/');
  await page.click('.mizgara a[href="/markalar/vaillant-kombi-servisi/#modeller"]');
  await page.waitForURL(/\/markalar\/vaillant-kombi-servisi\/#modeller$/);
  const ilk = (await page.textContent('#modeller .seri__ad >> nth=0')).trim();
  await page.click('#modeller .seri >> nth=0');
  await page.waitForURL(/\/servis-kaydi\//);
  assert.equal(await deger(page, alan('marka')), 'Vaillant');
  await page.waitForFunction((s) => document.querySelector(s).value, alan('model'));
  const v = await deger(page, alan('model'));
  assert.equal(v === '__diger' ? await deger(page, alan('model_diger')) : v, ilk);
}));
test('akis', 'hata kodu: ana sayfada formu yerinde doldurur, marka sayfasından servis kaydına kodla gider', sayfada(TELEFON, {}, async ({ page }) => {
  await git(page, '/');
  const kod = async () => {
    await page.fill('.kodcta__form [name=kod]', 'F.28');
    await page.selectOption('.kodcta__form [name=marka]', 'Vaillant');
    await page.click('.kodcta__form button[type=submit]');
    await page.waitForFunction((s) => document.querySelector(s)?.value === 'F.28', alan('kod'));
    assert.equal(await deger(page, alan('marka')), 'Vaillant');
    assert.equal(await page.$eval(alan('ariza'), (e) => e.options[e.selectedIndex].text), 'Kombi ekranında hata / arıza kodu var');
  };
  await kod();
  assert.equal(new URL(page.url()).pathname, '/');
  await git(page, '/markalar/');
  await kod();
  assert.equal(new URL(page.url()).pathname, '/servis-kaydi/');
}));
test('akis', 'ana sayfa hızlı talep kartı: hizmet ve ilçe WhatsApp mesajına eklenir', sayfada(TELEFON, { sahteAc: true }, async ({ page }) => {
  await git(page, '/');
  await page.selectOption('[data-quick-form] [data-quick=hizmet]', 'Kombi Revizyonu');
  await page.selectOption('[data-quick-form] [data-quick=ilce]', 'Mamak');
  await page.click('[data-quick-form] button[type=submit]');
  const u = new URL((await page.evaluate(() => window.__opened))[0]);
  assert.equal(u.origin + u.pathname, `https://wa.me/${WA}`);
  assert.match(u.searchParams.get('text'), /Hizmet: Kombi Revizyonu\nİlçe: Mamak/);
}));
for (const [cihaz, profil] of [['telefon', TELEFON], ['masaüstü', MASAUSTU]]) {
  test('akis', `sorun seçici (${cihaz}): sekiz belirti; seçilen belirti formdaki talep türünü seçer`, sayfada(profil, {}, async ({ page }) => {
    await git(page, '/');
    const b = page.locator('[data-belirti-sec]');
    assert.equal(await b.count(), 8);
    // Telefonda bölüm kapalı döşemelerle başlar, geniş ekranda ilk belirtinin paneli açıktır
    const ilkte = cihaz === 'telefon' ? 0 : 1;
    assert.equal(await page.locator('[data-belirti-panel]:visible').count(), ilkte);
    for (let i = 7; i > 0; i -= 3) {
      await b.nth(i).click();
      assert.equal(await page.locator('[data-belirti-panel]:visible').count(), 1);
      assert.equal(await b.nth(i).getAttribute('aria-expanded'), 'true');
    }
    await b.nth(1).click(); // açık döşemeye yeniden dokunma: telefonda kapanır, geniş ekranda açık kalır
    assert.equal(await page.locator('[data-belirti-panel]:visible').count(), ilkte);
    if (!ilkte) await b.nth(1).click();
    const kayit = page.locator('[data-belirti-panel]:visible [data-talep-sec]');
    const talep = await kayit.getAttribute('data-talep-sec');
    await kayit.click();
    await page.waitForFunction(([s, v]) => document.querySelector(s).value === v, [alan('ariza'), talep]);
    assert.equal(new URL(page.url()).pathname, '/');
  }));
}
test('akis', 'hizmet bölgeleri: harita ile dokuz ilçe maketi birbirini gösterir; ilçe sayfası ve dolu servis kaydı açılır', async () => {
  const secili = (page) => page.$$eval('.ilceler .is-secili', (a) => a.map((x) => x.dataset.ilce).join());
  const haritada = (page) => page.$$eval('#bolgeler .areamap__ilce--aktif', (a) => a.map((x) => x.dataset.ilce).join());
  await sayfada(TELEFON, {}, async ({ page }) => {
    await git(page, '/');
    assert.equal(await page.locator('.ilceler > li[data-ilce]').count(), 9);
    // Haritadaki işaret maketi rafta ortaya getirir; raf kayınca haritada o ilçe yanar
    await page.locator('#bolgeler .areamap__pin--mamak a').click();
    await page.waitForFunction(() => document.querySelector('.ilceler .is-secili').dataset.ilce === 'mamak');
    assert.equal(await haritada(page), 'mamak');
    assert.equal(new URL(page.url()).pathname, '/');
    await page.$eval('.ilceler', (r) => { r.scrollTo({ left: 0, behavior: 'instant' }); });
    await page.waitForFunction(() => document.querySelector('.ilceler .is-secili').dataset.ilce !== 'mamak');
    assert.equal(await haritada(page), await secili(page));
  })();
  await sayfada(MASAUSTU, {}, async ({ page }) => {
    await git(page, '/');
    await page.locator('.ilceler [data-ilce="golbasi"]').hover();
    assert.equal(await haritada(page), 'golbasi');
    await page.click('.ilceler [data-ilce="golbasi"] [data-talep-ilce]');
    await page.waitForFunction((s) => document.querySelector(s).value === 'Gölbaşı', alan('ilce'));
    assert.equal(new URL(page.url()).pathname, '/');
    await page.click('#bolgeler .areamap__pin--cankaya a');
    await page.waitForURL(/\/bolgeler\/cankaya-kombi-servisi\/$/);
  })();
});
test('akis', 'fareyle eğilen kartlarda ve 3D panoda her düğme, üstüne gelindiğinde gerçekten tıklanabilir', sayfada(MASAUSTU, {}, async ({ page }) => {
  for (const [yol, secici, enAz] of [['/', '.ilceler [data-talep-ilce], .ilceler .ilce__ad a, .yollar a, .uc__dugme button', 20], ['/hizmetler/kombi-bakimi/', '.uc__dugme button, .pkart:not([hidden]) a', 5]]) {
    await git(page, yol);
    const ogeler = await page.$$(secici), ortulu = [];
    assert.ok(ogeler.length >= enAz, `${yol}: ${ogeler.length} öğe`);
    for (const o of ogeler) {
      const [x, y] = await o.evaluate(async (e) => { e.scrollIntoView({ block: 'center', behavior: 'instant' }); for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
      await page.mouse.move(x - 24, y - 18); await page.mouse.move(x, y, { steps: 3 });
      await page.waitForTimeout(180); // kart eğilir, düğme öne çıkar
      const ad = await o.evaluate((e, [a, b]) => { const h = document.elementFromPoint(a, b); return h && h.closest('a, button') === e ? '' : `${e.textContent.trim()} ← ${h && (h.closest('a, button') || h).outerHTML.slice(0, 90)}`; }, [x, y]);
      if (ad) ortulu.push(ad);
    }
    assert.deepEqual(ortulu, [], yol);
  }
}));
test('akis', 'ana sayfa: yazılan hata kodu cihazın ekranında yanar; sayaç ve basınç ibresi görününce çalışır', sayfada(TELEFON, {}, async ({ page }) => {
  await git(page, '/');
  const ekran = () => page.$$eval('[data-kod-ekran] g', (g) => g.map((x) => [...x.children].map((p) => Number(p.classList.contains('is-yanik'))).join('')).join(' '));
  const bos = await ekran();
  await page.fill('.kodcta__form [name=kod]', 'E1');
  const e1 = await ekran();
  assert.notEqual(e1, bos);
  assert.match(e1, /1001111\S* 0110000\S*$/, `ekran: ${e1}`); // E ve 1
  await page.fill('.kodcta__form [name=kod]', '');
  assert.equal(await ekran(), bos);
  const bekleyen = await page.locator('[data-gorunce].is-bekler').count();
  assert.ok(bekleyen > 0, 'sayaç ve ibre başlangıç konumunda beklemiyor');
  for (const k of await page.$$('[data-gorunce]')) await k.scrollIntoViewIfNeeded().then(() => k.waitForElementState('stable'));
  await page.evaluate(async () => { for (const e of document.querySelectorAll('[data-gorunce]')) { e.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise((r) => setTimeout(r, 200)); } });
  await page.waitForFunction(() => !document.querySelector('.is-bekler'));
}));
test('akis', 'mahalle arama ve mahalle dizini: ilçe ve mahalle servis formuna yazılır', sayfada({ viewport: { width: 1280, height: 900 } }, {}, async ({ page }) => {
  const mahalle = (m) => page.waitForFunction((v) => document.getElementById('servis-formu')?.elements.mahalle.value === v, m);
  await page.goto(BASE + '/');
  await page.fill('[data-mfind-input]', 'etlik');
  await page.waitForSelector('.mfind__go');
  assert.match(await page.textContent('.mfind__go'), /Etlik.*Keçiören/s);
  await page.click('.mfind__go');
  await mahalle('Etlik');
  assert.equal(await deger(page, alan('ilce')), 'Keçiören');
  await page.fill('[data-mfind-input]', 'qqzz');
  assert.match(await page.textContent('[data-mfind-status]'), /bulamadık/);
  await page.goto(BASE + '/bolgeler/');
  assert.equal(await page.locator('.mdizin__ul a').count(), 500);
  await page.click('.mdizin__ilce:has-text("Sincan") summary');
  await page.click('.mdizin__ilce[open] .mdizin__ul a >> text=Tatlar');
  await page.waitForURL(/\/servis-kaydi\//);
  await mahalle('Tatlar');
  assert.equal(await deger(page, alan('ilce')), 'Sincan');
  // Sorgu düşse bile (gömülü önizleme) saklanan seçimle dolar
  await page.goto(BASE + '/bolgeler/');
  await page.click('.mdizin__ilce:has-text("Mamak") summary');
  await page.evaluate(() => { const a = document.querySelector('.mdizin__ilce[open] .mdizin__ul a'); a.addEventListener('click', (e) => e.preventDefault()); a.click(); });
  await page.goto(BASE + '/servis-kaydi/');
  await page.waitForFunction(() => document.getElementById('servis-formu').elements.ilce.value === 'Mamak');
}));

// ================================================================= arama
test('arama', 'bilgi merkezi, blog, sözlük ve soru aramaları sonuç verir', sayfada({ viewport: { width: 1280, height: 900 } }, {}, async ({ page }) => {
  await page.goto(BASE + '/kombi-teknik-bilgi-merkezi/');
  await page.fill('#kb-ara-hero', 'genleşme');
  await page.waitForSelector('#kb-ara-hero-sonuc a');
  assert.match(await page.textContent('#kb-ara-hero-sonuc'), /Genleşme tankı/);
  await page.goto(BASE + '/kombi-teknik-bilgi-merkezi/arama/?q=bas%C4%B1n%C3%A7');
  await page.waitForSelector('[data-search-list] li');
  assert.ok((await page.locator('[data-search-list] li').count()) > 5);
  assert.equal(await page.isVisible('[data-search-bos]'), false);
  await page.goto(BASE + '/kombi-teknik-bilgi-merkezi/arama/');
  assert.equal(await page.isVisible('[data-search-bos]'), true);
  await page.goto(BASE + '/kombi-teknik-bilgi-merkezi/teknik-sozluk/');
  await page.fill('#sozluk-ara', 'by-pass');
  await page.waitForFunction(() => [...document.querySelectorAll('[data-term]')].filter((e) => e.offsetParent).length === 1);
  await page.goto(BASE + '/blog/');
  await page.fill('#blog-ara', 'fatura');
  await page.waitForSelector('#blog-ara-sonuc a');
  assert.match(await page.textContent('#blog-ara-sonuc'), /Doğal Gaz Faturası/);
  await page.goto(BASE + '/sss/');
  const once = await page.locator('.faq__item:visible').count();
  await page.fill('[data-faq-input]', 'petek');
  await page.waitForFunction((n) => { const v = [...document.querySelectorAll('.faq__item')].filter((e) => e.offsetParent).length; return v > 0 && v < n; }, once);
}));

// ================================================================= uc: 3D kombi
const ANATOMI = '[data-uc="anatomi"]';
const kapali = (page) => page.getAttribute('[data-uc-kapak]', 'aria-pressed');
for (const [ad, profil, uc] of [['canlı 3D, masaüstü', MASAUSTU, 'zorla'], ['canlı 3D, telefon', TELEFON, 'zorla'], ['WebGL olmadan, telefon', TELEFON, 'kapali']]) {
  test('uc', `kombinin içi (${ad}): parça seçilir, kapak ve parçalar açılıp kapanır, klavye ve sıfırlama çalışır`, sayfada(profil, { uc }, async ({ page }) => {
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await page.locator('#kombinin-ici').scrollIntoViewIfNeeded();
    if (uc === 'zorla') {
      await page.waitForFunction((s) => document.querySelector(s)._api, ANATOMI, { timeout: 45000 });
      await page.waitForTimeout(2500); // giriş dizisi
    }
    for (const [parca, metin] of [['plaka', /Plakalı eşanjör/i], ['gazvalfi', /Gaz valfi/i], ['anakart', /Anakart|kontrol kartı/i]]) {
      await page.locator(`#sec-${parca}`).click();
      const p = page.locator('[data-parca-panel]:visible');
      assert.equal(await p.count(), 1);
      assert.match(await p.textContent(), metin);
      assert.ok(await p.locator('a[href^="/hizmetler/"]').count(), `${parca}: hizmet bağlantısı yok`);
      assert.ok(await p.locator(`a[href^="https://wa.me/${WA}?text="]`).count(), `${parca}: WhatsApp bağlantısı yok`);
      assert.equal(await page.getAttribute(`#sec-${parca}`, 'aria-pressed'), 'true');
    }
    assert.equal(await page.getAttribute('[data-uc-ayir]', 'aria-pressed'), 'true');
    // Klavye: parça listesinde ok tuşu, modelde döndürme
    await page.focus('#sec-esanjor');
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'sec-yanma');
    if (uc === 'zorla') { await page.focus(ANATOMI); await page.keyboard.press('ArrowLeft'); await page.keyboard.press('Home'); }
    await page.click('[data-uc-sifirla]');
    await page.waitForFunction(() => document.querySelector('[data-uc-ayir]').getAttribute('aria-pressed') === 'false');
    const once = await kapali(page);
    await page.click('[data-uc-kapak]');
    await page.waitForFunction((v) => document.querySelector('[data-uc-kapak]').getAttribute('aria-pressed') !== v, once);
    // Metin seçeneği: bütün parçalar aynı anda okunur
    await page.click('[data-parca-liste]');
    assert.equal(await page.locator('[data-parca-panel]:visible').count(), 8);
  }));
}
test('uc', 'sayfadaki 3D sahneler görünürken çizer, ekrandan çıkınca durur', sayfada(MASAUSTU, { uc: 'zorla' }, async ({ page }) => {
  await page.addInitScript(() => {
    const eski = CanvasRenderingContext2D.prototype.drawImage; window.__cizim = 0;
    CanvasRenderingContext2D.prototype.drawImage = function (...a) { window.__cizim++; return eski.apply(this, a); };
  });
  await page.goto(BASE + '/', { waitUntil: 'load' });
  await page.waitForFunction(() => document.querySelector('[data-uc="kahraman"]')._api, null, { timeout: 45000 });
  await page.waitForFunction(() => window.__cizim > 0);
  await page.locator('#sss').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  const a = await page.evaluate(() => window.__cizim);
  await page.waitForTimeout(1500);
  assert.equal(await page.evaluate(() => window.__cizim), a, 'ekran dışındaki sahne çizmeye devam ediyor');
}));
test('uc', 'yavaş cihazda hazır görsel kalır, model düğmeyle açılır; tarayıcı 3D’yi geri alırsa denetimler görsellerle sürer', sayfada(TELEFON, { uc: null }, async ({ page }) => {
  // Bir karenin çizimi 120 ms sürüyormuş gibi davranan ekran kartı
  await page.addInitScript(() => { const P = WebGL2RenderingContext.prototype, o = P.readPixels; P.readPixels = function (...a) { const r = o.apply(this, a), t = performance.now(); while (performance.now() - t < 120); return r; }; });
  await page.goto(BASE + '/', { waitUntil: 'load' });
  await page.locator(ANATOMI).scrollIntoViewIfNeeded();
  const dugme = page.locator(`${ANATOMI} [data-uc-ac]`);
  await dugme.waitFor({ state: 'visible', timeout: 45000 });
  assert.equal(await page.evaluate(() => [...document.querySelectorAll('[data-uc]')].filter((x) => x._api).length), 0);
  await dugme.click();
  await page.waitForFunction((s) => document.querySelector(s)._api, ANATOMI, { timeout: 45000 });
  await dugme.waitFor({ state: 'hidden' });
  await page.evaluate(async () => { const m = await import(new URL(document.querySelector('[data-uc]').dataset.motor, location.href).href); m.motor.r.forceContextLoss(); });
  await page.waitForFunction((s) => !document.querySelector(s).classList.contains('uc--hazir'), ANATOMI);
  await page.locator('#sec-pompa').click();
  assert.match(await page.locator('[data-parca-panel]:visible').textContent(), /pompa/i);
  assert.match(await page.locator(`${ANATOMI} picture:visible img`).evaluate((i) => i.currentSrc), /uc-ayrik/);
}));
test('uc', 'ısıtma sistemi: ısıtma ve sıcak su anlatımı arasında geçilir', sayfada(TELEFON, {}, async ({ page }) => {
  await git(page, '/');
  const k = await page.$$eval('#isitma-sistemi [data-kip-sec]', (b) => b.map((x) => x.getAttribute('data-kip-sec')));
  assert.ok(k.length >= 2);
  for (const kip of k) {
    await page.click(`#isitma-sistemi [data-kip-sec="${kip}"]`);
    assert.ok(await page.locator(`[data-kip-adim="${kip}"]:visible`).count());
    assert.equal(await page.locator(`[data-kip-adim]:not([data-kip-adim="${kip}"]):visible`).count(), 0);
  }
}));

// ================================================================= gecis: sayfalar arası 3D geçiş
const gecisIzle = () => addEventListener('pagereveal', (e) => {
  const v = e.viewTransition; window.__gecis = v ? 'var' : 'yok';
  if (v) v.ready.then(() => { window.__animasyon = document.getAnimations().map((a) => a.animationName).filter(Boolean); window.__tur = [...(v.types || [])]; }, () => {});
});
for (const [cihaz, profil] of [['telefon', TELEFON], ['masaüstü', MASAUSTU]]) {
  test('gecis', `sayfa geçişi (${cihaz}): ileri giderken kapak açılır, geri dönerken kapanır`, sayfada(profil, {}, async ({ page }) => {
    await page.addInitScript(gecisIzle);
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await page.locator('.feature__title a').first().scrollIntoViewIfNeeded();
    await page.locator('.feature__title a').first().click();
    await page.waitForURL(/\/hizmetler\//);
    await page.waitForFunction(() => window.__animasyon);
    assert.ok((await page.evaluate(() => window.__animasyon)).includes('kapak-ac'));
    await page.waitForTimeout(700);
    await page.goBack();
    await page.waitForFunction(() => window.__tur && window.__tur.includes('geri') && window.__animasyon.includes('kapak-kapa'));
    await page.waitForTimeout(700);
    assert.equal(await page.evaluate(() => [...document.querySelectorAll('img')].filter((i) => i.style.viewTransitionName).length), 0, 'geçiş adı temizlenmemiş');
  }));
}
test('gecis', '“hareketi azalt” açıkken geçiş ve kendiliğinden dönen 3D çalışmaz', sayfada(MASAUSTU, { uc: null, reducedMotion: 'reduce' }, async ({ page }) => {
  await page.addInitScript(gecisIzle);
  await page.goto(BASE + '/', { waitUntil: 'load' });
  await page.locator('.feature__title a').first().click();
  await page.waitForURL(/\/hizmetler\//);
  await page.waitForFunction(() => window.__gecis);
  assert.equal(await page.evaluate(() => window.__gecis), 'yok');
  await git(page, '/');
  await page.waitForTimeout(1200);
  assert.equal(await page.evaluate(() => [...document.querySelectorAll('[data-uc]')].filter((e) => e._api).length), 0);
  assert.equal(await page.locator('.is-bekler').count(), 0, 'sayaçlar bitmiş hâlde durmalı');
  assert.deepEqual(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.effect.getComputedTiming().iterations === Infinity).map((a) => a.animationName)), [], 'sürekli dönen animasyon');
  // Form adımı 3D dönmeden, anında değişir
  await page.goto(BASE + '/servis-kaydi/');
  await page.waitForSelector(`${f}.is-adimli`);
  await adimlar[0](page);
  await devam(page);
  assert.equal(await page.evaluate((s) => document.querySelector(s).querySelectorAll('.is-donuyor, .is-giden').length, f), 0);
  await adimda(page, 2);
}));

// ================================================================= temel: JavaScript yokken, klavye
test('temel', 'JavaScript kapalıyken içerik, 3D parça listesi, belirtiler ve iletişim bağlantıları erişilebilir', sayfada(TELEFON, { uc: null, javaScriptEnabled: false }, async ({ page }) => {
  await page.goto(BASE + '/', { waitUntil: 'load' });
  const goster = (s) => page.locator(`${s}:visible`).count();
  assert.equal(await goster('h1'), 1);
  assert.equal(await goster('[data-parca-panel]'), 8);
  assert.equal(await goster('[data-belirti-panel]'), 8);
  assert.equal(await goster('.ilceler > li h3 a[href^="/bolgeler/"]'), 9);
  assert.ok(await goster(`a[href="${TEL}"]`));
  assert.equal(await page.getAttribute(f, 'action'), `https://wa.me/${WA}`);
  for (const ad of ['ad', 'telefon', 'ilce', 'adres', 'marka', 'ariza', 'kvkk']) assert.equal(await page.isVisible(alan(ad)), true, `${ad} alanı görünmüyor`);
  assert.equal(await page.isVisible(`${f} button[type=submit]`), true);
}));
test('temel', 'duran kartlarda 3D katman bırakılmaz (Safari kaydırırken böyle katmanları kartın dışında çiziyordu)', sayfada(TELEFON, {}, async ({ page }) => {
  for (const yol of ['/', '/hizmetler/', '/bolgeler/', '/markalar/']) {
    await page.goto(BASE + yol, { waitUntil: 'load' });
    const k = await page.$$eval('main li, main a, main article, main .k3', (a) => a.filter((x) => !x.closest('[data-kapak-sahne], .sayac') && getComputedStyle(x).transformStyle === 'preserve-3d').map((x) => x.className));
    assert.deepEqual(k, [], yol);
  }
}));
test('temel', 'klavye: “içeriğe geç” ilk odakta görünür, menü klavyeyle açılır', sayfada(MASAUSTU, {}, async ({ page }) => {
  await git(page, '/');
  await page.keyboard.press('Tab');
  const ilk = await page.evaluate(() => { const e = document.activeElement, r = e.getBoundingClientRect(); return [e.getAttribute('href'), r.top >= 0 && r.width > 0]; });
  assert.deepEqual(ilk, ['#icerik', true]);
  await page.focus('button[aria-controls="mega-hizmet"]');
  await page.keyboard.press('Enter');
  assert.equal(await page.getAttribute('button[aria-controls="mega-hizmet"]', 'aria-expanded'), 'true');
  await page.waitForSelector('#mega-hizmet a[href="/hizmetler/kombi-bakimi/"]', { state: 'visible' });
  await page.keyboard.press('Escape');
  assert.equal(await page.getAttribute('button[aria-controls="mega-hizmet"]', 'aria-expanded'), 'false');
}));

// ================================================================= yon: yönlendirmeler ve 404
test('yon', 'eski hata kodu ve kök ilçe adresleri 301 ile yeni sayfaya gider; olmayan sayfa 404 verir', async () => {
  for (const [eski, yeni] of [
    ['/kombi-hata-kodlari/vaillant/f-28/', '/markalar/vaillant-kombi-servisi/'], ['/sofben-hata-kodlari/', '/markalar/'], ['/kecioren-kombi-servisi/', '/bolgeler/kecioren-kombi-servisi/'],
  ]) {
    const r = await fetch(BASE + eski, { redirect: 'manual' });
    assert.equal(r.status, 301); assert.equal(r.headers.get('location'), yeni);
  }
  assert.equal((await fetch(BASE + '/olmayan-sayfa/')).status, 404);
});

// ================================================================= çalıştır
const t0 = Date.now();
let gecen = 0;
const kalan = [];
const sira = isler.slice().sort((a, b) => (a.grup === 'uc' ? -1 : 0) - (b.grup === 'uc' ? -1 : 0)); // uzun sürenler önce
await Promise.all(Array.from({ length: Math.min(sira.length, availableParallelism()) }, async () => {
  for (let is; (is = sira.shift());) {
    try { await is.calis(); if (is.ad) { gecen++; console.log('  ✓', is.ad); } } catch (e) { kalan.push([is.ad || 'sayfa taraması', e]); console.log('  ✗', is.ad || 'sayfa taraması'); }
  }
}));
for (const [ad, o] of Object.entries(taramaOzet)) {
  if (o.sorun.length) kalan.push([`${ad}: ${o.sayfa} sayfa`, new Error(`${o.sorun.length} sorun\n${o.sorun.slice(0, 15).join('\n')}`)]);
  else { gecen++; console.log(`  ✓ ${ad}: ${o.sayfa} sayfada konsol hatası, kırık istek, taşma ve yüklenmeyen görsel yok`); }
}
await browser.close();
server.kill();
if (kalan.length) {
  console.error(`\nTEST BAŞARISIZ (${kalan.length}):`);
  for (const [ad, e] of kalan) console.error(`\n✗ ${ad}\n${String(e.message).slice(0, 1800)}`);
  process.exitCode = 1;
}
console.log(`\n${gecen} tarayıcı testi geçti${kalan.length ? `, ${kalan.length} başarısız` : ''}. ${Math.round((Date.now() - t0) / 1000)} sn`);
