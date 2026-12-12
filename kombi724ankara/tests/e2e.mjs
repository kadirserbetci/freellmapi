// Tarayıcı testleri (Playwright/Chromium): node tests/e2e.mjs
// Yerel test sunucusunu başlatır; sayfaları telefon, iPad ve masaüstü görünümlerinde açar;
// menüleri, aramayı, marka → model → servis kaydı akışını ve servis formunun WhatsApp mesajını uçtan uca doğrular.
import { spawn, execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const PORT = 8901;
const BASE = `http://localhost:${PORT}`;
const WA = '905357212190';

let pw;
try { pw = await import('playwright'); } catch { pw = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright'); }
const { chromium, devices } = pw;

const server = spawn(process.execPath, [join(ROOT, 'scripts/serve.mjs'), String(PORT)], { stdio: 'pipe' });
await new Promise((r) => server.stdout.once('data', r));
const browser = await chromium.launch();
const passed = [];
const ok = (name) => { passed.push(name); console.log('  ✓', name); };

const sitemap = readFileSync(join(ROOT, 'dist/sitemap.xml'), 'utf8');
const all = [...sitemap.matchAll(/<loc>https:\/\/kombi724ankara\.com([^<]+)<\/loc>/g)].map((m) => m[1]);
const sample = [
  '/', '/hizmetler/', '/hizmetler/kombi-bakimi/', '/hizmetler/kombi-anakart-tamiri/', '/hizmetler/kalorifer-tesisati/', '/servis-kaydi/', '/iletisim/',
  '/bolgeler/', '/bolgeler/kecioren-kombi-servisi/', '/kombi-teknik-bilgi-merkezi/', '/kombi-teknik-bilgi-merkezi/kombi-parcalari/',
  '/kombi-teknik-bilgi-merkezi/kombi-parcalari/genlesme-tanki/', '/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-basinc-dusuruyor/',
  '/kombi-teknik-bilgi-merkezi/kombi-nasil-calisir/kombinin-temel-calisma-prensibi/', '/kombi-teknik-bilgi-merkezi/teknik-sozluk/',
  '/kombi-teknik-bilgi-merkezi/kombi-markalari/vaillant/', '/markalar/', '/markalar/baymak-kombi-servisi/', '/kombiler/',
  '/blog/', '/blog/kategori/enerji-verimliligi/', '/blog/ankara-kis-sartlarinda-verimli-isinma/', '/blog/kombi-mi-isi-pompasi-mi/', '/gorsel-kaynaklari/', '/kvkk-aydinlatma-metni/',
];
const profiles = [
  ['telefon (iPhone 13)', { ...devices['iPhone 13'] }, all],
  ['masaüstü 1440', { viewport: { width: 1440, height: 900 } }, all],
  ['küçük telefon 360', { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true }, sample],
  ['iPad dikey', { ...devices['iPad (gen 7)'] }, sample],
  ['iPad yatay', { ...devices['iPad (gen 7) landscape'] }, sample],
  ['geniş ekran 1920', { viewport: { width: 1920, height: 1080 } }, sample],
];

const pageProblems = async (page, paths) => {
  const problems = [];
  page.on('pageerror', (e) => problems.push(`${page.url()} pageerror ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`${page.url()} console ${m.text()}`); });
  page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASE)) problems.push(`${r.status()} ${r.url()}`); });
  for (const p of paths) {
    await page.goto(BASE + p, { waitUntil: 'load' });
    const m = await page.evaluate(async () => {
      for (const img of document.images) img.loading = 'eager';
      await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 4000); }))));
      return {
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        broken: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.currentSrc || i.src),
      };
    });
    if (m.overflow > 1) problems.push(`${p}: yatay taşma ${m.overflow}px`);
    if (m.broken.length) problems.push(`${p}: yüklenmeyen görsel ${m.broken.slice(0, 2).join(', ')}`);
  }
  return problems;
};

try {
  // 1) Sayfalar: konsol hatası, 4xx/5xx, yatay taşma, yüklenmeyen görsel
  for (const [name, prof, paths] of profiles) {
    const ctx = await browser.newContext({ ...prof, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const problems = await pageProblems(page, paths);
    assert.deepEqual(problems, [], `${name}:\n` + problems.slice(0, 15).join('\n'));
    ok(`${name}: ${paths.length} sayfa — konsol hatası, kırık istek, yatay taşma ve yüklenmeyen görsel yok`);
    await ctx.close();
  }

  // 2) Mobil menü ve alt menü
  {
    const ctx = await browser.newContext({ ...devices['iPhone 13'] });
    const page = await ctx.newPage();
    await page.goto(BASE + '/');
    await page.click('[data-menu-btn]');
    await page.waitForSelector('[data-nav][data-open]');
    assert.equal(await page.isVisible('text=Teknik Bilgi Merkezi'), true);
    await page.click('#mega-hizmet >> xpath=..//button');
    assert.equal(await page.isVisible('#mega-hizmet a[href="/hizmetler/kombi-anakart-tamiri/"]'), true);
    await page.keyboard.press('Escape');
    assert.equal(await page.getAttribute('[data-menu-btn]', 'aria-expanded'), 'false');
    for (const label of ['Ana Sayfa', 'Kombi Bakımı', 'Kombi Tamiri', 'Kombi Revizyonu', 'Anakart Tamiri', 'Petek Temizliği', 'Blog', 'İletişim']) {
      assert.ok(await page.locator(`.nav__list >> text="${label}"`).count(), `menüde yok: ${label}`);
    }
    ok('mobil menü: açılır, alt menü çalışır, Esc ile kapanır; talimattaki 10 menü öğesi mevcut');
    await ctx.close();
  }
  {
    // Sayfa kaydırılmışken (üst çubuk buzlu camdayken) menü ekranın tamamını kaplamalı
    const ctx = await browser.newContext({ ...devices['iPhone 13'] });
    const page = await ctx.newPage();
    await page.goto(BASE + '/');
    await page.mouse.wheel(0, 1500);
    await page.waitForFunction(() => document.querySelector('[data-header]').classList.contains('is-scrolled'));
    await page.click('[data-menu-btn]');
    await page.waitForSelector('[data-nav][data-open]');
    const h = await page.evaluate(() => document.querySelector('[data-nav]').getBoundingClientRect().height);
    assert.ok(h > 400, `kaydırılmış sayfada menü sıkışıyor: ${Math.round(h)}px`);
    ok(`mobil menü: kaydırılmış sayfada da tam ekran açılır (${Math.round(h)}px)`);
    await ctx.close();
  }
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(BASE + '/');
    await page.hover('button[aria-controls="mega-bilgi"]');
    assert.equal(await page.isVisible('#mega-bilgi a[href="/kombi-teknik-bilgi-merkezi/kombi-arizalari/"]'), true);
    assert.equal(await page.locator('a[href*="hata-kodlari"]').count(), 0);
    assert.equal(await page.isVisible('.nav__item--kod > a[href="/markalar/"]'), true);
    assert.equal(await page.isVisible('.header__contact a.hline[href="https://wa.me/905357212190"]'), true);
    assert.equal(await page.locator('a[href^="tel:"]').count(), 0);
    assert.equal(await page.isVisible('.header__contact a[href^="https://wa.me/905357212190"]'), true);
    ok('masaüstü başlık: bilgi merkezi mega menüsü açılır; telefon, WhatsApp ve servis kaydı başlıkta görünür');
    await ctx.close();
  }

  // 3) Servis formu (yalnızca WhatsApp)
  {
    const ctx = await browser.newContext({ ...devices['iPhone 13'] });
    await ctx.addInitScript(() => { window.__opened = []; window.open = (u) => { window.__opened.push(String(u)); return {}; }; });
    const page = await ctx.newPage();
    await page.goto(BASE + '/servis-kaydi/');
    const f = '#servis-formu';

    await page.click(`${f} button[type=submit]`);
    const errCount = await page.locator(`${f} [data-error-summary] li`).count();
    assert.equal(errCount, 8, 'boş gönderimde 8 zorunlu alan hatası beklenir');
    assert.deepEqual(await page.evaluate(() => window.__opened), []);
    ok('form: boş gönderimde 8 zorunlu alan hatası gösterilir, WhatsApp açılmaz');

    await page.fill(`${f} [name=ad]`, 'Ayşe Yılmaz');
    await page.fill(`${f} [name=telefon]`, '123');
    await page.click(`${f} button[type=submit]`);
    assert.match(await page.textContent(`#servis-formu-telefon-err`), /Geçerli bir telefon/);
    ok('form: geçersiz telefon numarası reddedilir');

    const png = Buffer.from('89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000d49444154789c6360000002000154a24f5d0000000049454e44ae426082', 'hex');
    const files = (n, size = png.length) => Array.from({ length: n }, (_, i) => ({ name: `kombi-${i + 1}.png`, mimeType: 'image/png', buffer: size > png.length ? Buffer.concat([png, Buffer.alloc(size - png.length)]) : png }));
    await page.setInputFiles(`${f} [name=foto]`, files(4));
    assert.match(await page.textContent('#servis-formu-foto-err'), /En fazla 3/);
    await page.setInputFiles(`${f} [name=foto]`, files(1, 6 * 1024 * 1024));
    assert.match(await page.textContent('#servis-formu-foto-err'), /5 MB/);
    ok('form: 3’ten fazla fotoğraf ve 5 MB üzeri dosya reddedilir');

    await page.fill(`${f} [name=telefon]`, '0532 111 22 33');
    await page.selectOption(`${f} [name=ilce]`, 'Keçiören');
    await page.selectOption(`${f} [name=mahalle]`, 'Osmangazi');
    await page.fill(`${f} [name=adres]`, 'Örnek Sokak No: 5 Daire: 3');
    await page.selectOption(`${f} [name=marka]`, 'Vaillant');
    await page.waitForSelector(`${f} [name=model] option[value="ecoTEC intro"]`, { state: 'attached' });
    await page.selectOption(`${f} [name=model]`, 'ecoTEC intro');
    await page.selectOption(`${f} [name=ariza]`, 'Kombi basıncı düşüyor');
    await page.fill(`${f} [name=tarih]`, '2030-01-15');
    await page.selectOption(`${f} [name=saat]`, '08:00–12:00');
    await page.setInputFiles(`${f} [name=foto]`, files(2));
    await page.fill(`${f} [name=aciklama]`, 'Ekranda F.22 görünüyor.');
    await page.click(`${f} button[type=submit]`);
    assert.match(await page.textContent(f + ' [data-error-summary]'), /KVKK/);
    await page.check(`${f} [name=kvkk]`);
    await page.click(`${f} button[type=submit]`);
    const opened = await page.evaluate(() => window.__opened);
    assert.equal(opened.length, 1);
    const url = new URL(opened[0]);
    assert.equal(url.origin + url.pathname, `https://wa.me/${WA}`);
    const msg = url.searchParams.get('text');
    const expected = [
      'Yeni Servis Talebi', 'Ad Soyad: Ayşe Yılmaz', 'Telefon: 0532 111 22 33', 'İlçe: Keçiören', 'Mahalle: Osmangazi', 'Adres: Örnek Sokak No: 5 Daire: 3',
      'Marka: Vaillant', 'Model: ecoTEC intro', 'Hata kodu: -', 'Talep: Kombi basıncı düşüyor', 'Tercih edilen zaman: 15.01.2030, 08:00–12:00',
      'Fotoğraf: 2 adet (sohbete eklenecek)', 'Not: Ekranda F.22 görünüyor.', 'İletişim tercihi: WhatsApp’tan sesli aranmak istiyorum',
    ].join('\n');
    assert.equal(msg, expected);
    assert.equal(await page.isVisible('[data-done]'), true);
    assert.equal(await page.isVisible('[data-photo-help]'), true);
    ok('form: geçerli gönderim 0535 721 21 90 numarasına orijinal biçimde “Yeni Servis Talebi” mesajı açar; onay ve fotoğraf yönlendirmesi görünür');

    await page.goto(BASE + '/servis-kaydi/?hizmet=' + encodeURIComponent('Petek Temizliği') + '&konu=' + encodeURIComponent('Petek neden ısınmaz?'));
    assert.equal(await page.$eval(`${f} [name=ariza]`, (e) => e.value), 'Petek Temizliği');
    assert.match(await page.$eval(`${f} [name=aciklama]`, (e) => e.value), /Konu: Petek neden ısınmaz\?/);
    ok('form: ?hizmet= ve ?konu= parametreleri talep türünü ve notu doldurur');

    await page.goto(BASE + '/kombiler/');
    await page.click('#baymak .seri >> nth=0');
    await page.waitForURL(/\/servis-kaydi\//);
    assert.equal(await page.$eval(`${f} [name=marka]`, (e) => e.value), 'Baymak');
    await page.waitForFunction((s) => document.querySelector(s).value === 'Duotec', `${f} [name=model]`);
    ok('modeller: model listesindeki model servis kaydını marka ve modelle hazır açar');

    // Model listesi: marka seçilmeden kapalı, marka seçilince kayıtlı modeller tıklanarak seçilir
    await page.goto(BASE + '/servis-kaydi/');
    assert.equal(await page.$eval(`${f} [name=model]`, (e) => e.disabled), true);
    await page.selectOption(`${f} [name=marka]`, 'Baymak');
    await page.waitForSelector(`${f} [name=model] option[value="__diger"]`, { state: 'attached' });
    const bn = await page.$$eval(`${f} [name=model] option`, (o) => o.length);
    assert.ok(bn > 10, 'Baymak modelleri listelenmedi: ' + bn);
    await page.selectOption(`${f} [name=model]`, 'Duotec');
    await page.selectOption(`${f} [name=marka]`, 'Vaillant');
    await page.waitForSelector(`${f} [name=model] option[value="ecoTEC pure"]`, { state: 'attached' });
    assert.equal(await page.$eval(`${f} [name=model]`, (e) => e.value), '');
    await page.selectOption(`${f} [name=model]`, '__diger');
    assert.equal(await page.isVisible(`${f} [name=model_diger]`), true);
    await page.fill(`${f} [name=model_diger]`, 'Eski Model 2009');
    assert.match(await page.textContent(`${f} [data-wa-onizleme]`), /Model: Eski Model 2009/);
    await page.goto(BASE + '/servis-kaydi/?marka=Baymak&model=' + encodeURIComponent('Bilinmeyen X'));
    await page.waitForFunction((s) => document.querySelector(s).value === '__diger', `${f} [name=model]`);
    assert.equal(await page.$eval(`${f} [name=model_diger]`, (e) => e.value), 'Bilinmeyen X');
    ok('form: marka seçilince kayıtlı modeller listelenir; listede olmayan model elle yazılır');

    // Şofbenler: /kombiler/ ayrı bölüm → servis kaydı (marka ve şofben modeli seçili, "Şofben" grubunda)
    await page.goto(BASE + '/kombiler/');
    assert.equal(await page.$$eval('#sofbenler a.seri', (a) => a.length), 7);
    await page.click('#sofbenler a.seri:has-text("E.C.A. HGW 11 Şofben")');
    await page.waitForURL(/\/servis-kaydi\//);
    assert.equal(await page.$eval(`${f} [name=marka]`, (e) => e.value), 'E.C.A.');
    await page.waitForFunction((s) => document.querySelector(s).value === 'E.C.A. HGW 11 Şofben', `${f} [name=model]`);
    assert.deepEqual(await page.$$eval(`${f} [name=model] optgroup`, (g) => g.map((x) => x.label)), ['Kombi', 'Şofben']);
    assert.match(await page.textContent(`${f} [data-wa-onizleme]`), /Model: E\.C\.A\. HGW 11 Şofben/);
    ok('şofbenler: ayrı bölümdeki şofben servis kaydını marka ve şofben modeliyle hazır açar');

    await page.goto(BASE + '/markalar/');
    await page.click('.logowall a.logocard[href="/markalar/vaillant-kombi-servisi/#modeller"]');
    await page.waitForURL(/\/markalar\/vaillant-kombi-servisi\/#modeller$/);
    assert.equal(await page.isVisible('#modeller .seri >> nth=0'), true);
    const ilkModel = (await page.textContent('#modeller .seri__ad >> nth=0')).trim();
    await page.click('#modeller .seri >> nth=0');
    await page.waitForURL(/\/servis-kaydi\//);
    assert.equal(await page.$eval(`${f} [name=marka]`, (e) => e.value), 'Vaillant');
    await page.waitForFunction((s) => { const e = document.querySelector(s); return e.value && e.value !== '' ; }, `${f} [name=model]`);
    {
      const v = await page.$eval(`${f} [name=model]`, (e) => e.value);
      const gercek = v === '__diger' ? await page.$eval(`${f} [name=model_diger]`, (e) => e.value) : v;
      assert.equal(gercek, ilkModel);
    }
    ok(`markalar: markaya dokununca modeller açılır, model (${ilkModel}) servis kaydını hazır açar`);

    await page.goto(BASE + '/');
    await page.fill('.kodcta__form [name=kod]', 'F.28');
    await page.selectOption('.kodcta__form [name=marka]', 'Vaillant');
    await page.click('.kodcta__form button[type=submit]');
    await page.waitForURL(/\/servis-kaydi\/\?kod=/);
    assert.equal(await page.$eval(`${f} [name=kod]`, (e) => e.value), 'F.28');
    assert.equal(await page.$eval(`${f} [name=marka]`, (e) => e.value), 'Vaillant');
    assert.equal(await page.$eval(`${f} [name=ariza]`, (e) => e.options[e.selectedIndex].text), 'Kombi ekranında hata / arıza kodu var');
    ok('hata kodu bölümü: yazılan kod ve marka servis kaydını hazır açar, talep türü “hata kodu” seçilir');

    await page.goto(BASE + '/');
    await page.evaluate(() => { window.__opened = []; });
    await page.selectOption('[data-quick-form] [data-quick=hizmet]', 'Kombi Revizyonu');
    await page.selectOption('[data-quick-form] [data-quick=ilce]', 'Mamak');
    await page.click('[data-quick-form] button[type=submit]');
    const qm = new URL((await page.evaluate(() => window.__opened))[0]);
    assert.equal(qm.origin + qm.pathname, `https://wa.me/${WA}`);
    assert.match(qm.searchParams.get('text'), /Hizmet: Kombi Revizyonu\nİlçe: Mamak/);
    ok('ana sayfa hızlı talep kartı: hizmet ve ilçe seçimi WhatsApp mesajına eklenir');

    await page.goto(BASE + '/iletisim/');
    await page.evaluate(() => { window.__opened = []; });
    await page.click('#iletisim-formu button[type=submit]');
    assert.equal(await page.locator('#iletisim-formu [data-error-summary] li').count(), 4);
    await page.fill('#iletisim-formu [name=ad]', 'Mehmet Kaya');
    await page.fill('#iletisim-formu [name=telefon]', '0312 555 44 33');
    await page.selectOption('#iletisim-formu [name=konu]', 'Ücret bilgisi');
    await page.fill('#iletisim-formu [name=mesaj]', 'Petek temizliği hakkında bilgi almak istiyorum.');
    await page.check('#iletisim-formu [name=kvkk]');
    await page.click('#iletisim-formu button[type=submit]');
    const cm = new URL((await page.evaluate(() => window.__opened))[0]).searchParams.get('text');
    assert.equal(cm, 'Yeni Mesaj\nAd Soyad: Mehmet Kaya\nTelefon: 0312 555 44 33\nKonu: Ücret bilgisi\nMesaj: Petek temizliği hakkında bilgi almak istiyorum.');
    assert.ok(await page.locator('#iletisim #servis-formu, #servis-formu').count());
    ok('iletişim sayfası: genel iletişim formu doğrular ve WhatsApp mesajı açar; servis kayıt formu da sayfada');
    await ctx.close();
  }

  // 4) Arama, sözlük
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(BASE + '/kombi-teknik-bilgi-merkezi/');
    await page.fill('#kb-ara-hero', 'genleşme');
    await page.waitForSelector('#kb-ara-hero-sonuc a');
    assert.match(await page.textContent('#kb-ara-hero-sonuc'), /Genleşme tankı/);
    ok('bilgi merkezi araması: “genleşme” sonuç verir');

    await page.goto(BASE + '/kombi-teknik-bilgi-merkezi/arama/?q=bas%C4%B1n%C3%A7');
    await page.waitForSelector('[data-search-list] li');
    assert.ok((await page.locator('[data-search-list] li').count()) > 5);
    ok('arama sayfası: ?q= ile sonuç listesi oluşur');

    await page.goto(BASE + '/kombi-teknik-bilgi-merkezi/teknik-sozluk/');
    await page.fill('#sozluk-ara', 'by-pass');
    assert.equal(await page.locator('[data-term]:visible').count(), 1);
    ok('teknik sözlük filtresi çalışır');

    await page.goto(BASE + '/blog/');
    await page.fill('#blog-ara', 'fatura');
    await page.waitForSelector('#blog-ara-sonuc a');
    assert.match(await page.textContent('#blog-ara-sonuc'), /Doğal Gaz Faturası/);
    ok('blog araması yalnızca blog yazılarında sonuç verir');

    // Brif madde 13: ana sayfada "Mahallenizi arayın" kutusu formu doldurur
    await page.goto(BASE + '/');
    await page.fill('[data-mfind-input]', 'etlik');
    await page.waitForSelector('.mfind__go');
    assert.match(await page.textContent('.mfind__go'), /Etlik.*Keçiören/s);
    await page.click('.mfind__go');
    await page.waitForFunction(() => document.getElementById('servis-formu').elements.mahalle.value === 'Etlik');
    assert.equal(await page.$eval('#servis-formu', (f) => f.elements.ilce.value), 'Keçiören');
    await page.fill('[data-mfind-input]', 'qqzz');
    assert.match(await page.textContent('[data-mfind-status]'), /bulamadık/);
    ok('mahalle arama kutusu ilçe ve mahalleyi servis formuna yazar');

    // İlçe ilçe mahalle dizini: ana sayfada formu yerinde doldurur, bölgeler sayfasında servis kaydına gider
    await page.click('#bolgeler .mdizin__ilce:nth-child(2) summary');
    await page.click('#bolgeler .mdizin__ilce[open] .mdizin__ul a >> text=Aktepe');
    await page.waitForFunction(() => document.getElementById('servis-formu').elements.mahalle.value === 'Aktepe');
    assert.equal(await page.$eval('#servis-formu', (f) => f.elements.ilce.value), 'Keçiören');
    await page.goto(BASE + '/bolgeler/');
    assert.equal(await page.locator('.mdizin__ul a').count(), 500);
    await page.click('.mdizin__ilce:has-text("Sincan") summary');
    await page.click('.mdizin__ilce[open] .mdizin__ul a >> text=Tatlar');
    await page.waitForURL(/\/servis-kaydi\//);
    await page.waitForFunction(() => document.getElementById('servis-formu').elements.mahalle.value === 'Tatlar');
    assert.equal(await page.$eval('#servis-formu', (f) => f.elements.ilce.value), 'Sincan');
    // Sorgu düşse bile (gömülü önizleme) saklanan seçimle dolar
    await page.goto(BASE + '/bolgeler/');
    await page.click('.mdizin__ilce:has-text("Mamak") summary');
    await page.evaluate(() => document.querySelector('.mdizin__ilce[open] .mdizin__ul a').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })) );
    await page.goto(BASE + '/servis-kaydi/');
    await page.waitForFunction(() => document.getElementById('servis-formu').elements.ilce.value === 'Mamak');
    ok('mahalle dizini: 500 mahalle; dokununca servis kaydı formu ilçe ve mahalleyle dolar');

    // Üst menü: Hizmet Bölgeleri → ilçe → mahalle → servis kaydı (masaüstü)
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(BASE + '/blog/');
    await page.click('.nav__item--bolge .nav__toggle');
    await page.click('[data-mbolge-ilce="golbasi"] summary');
    await page.click('[data-mbolge-ilce="golbasi"] .mbolge__ul a >> text=İncek');
    await page.waitForURL(/\/servis-kaydi\//);
    await page.waitForFunction(() => document.getElementById('servis-formu').elements.mahalle.value === 'İncek');
    assert.equal(await page.$eval('#servis-formu', (f) => f.elements.ilce.value), 'Gölbaşı');
    ok('üst menü Hizmet Bölgeleri: ilçe → mahalle → servis kaydı formu dolu açılır');

    // Servis kaydı: ilçe seçilmeden mahalle listesi boş; ilçe seçilince o ilçenin mahalleleri; "listede yok" seçeneği
    await page.goto(BASE + '/servis-kaydi/');
    const sec = '#servis-formu [name=mahalle]';
    assert.equal(await page.locator(`${sec} option`).count(), 1);
    await page.selectOption('#servis-formu [name=ilce]', 'Altındağ');
    assert.equal(await page.locator(`${sec} option`).count(), 26 + 2);
    await page.selectOption(sec, 'Aydınlıkevler');
    await page.selectOption('#servis-formu [name=ilce]', 'Pursaklar');
    assert.equal(await page.$eval(sec, (s) => s.value), '');
    await page.selectOption(sec, '__diger');
    await page.waitForSelector('#servis-formu [name=mahalle_diger]', { state: 'visible' });
    await page.fill('#servis-formu [name=mahalle_diger]', 'Yeni Mahalle');
    assert.match(await page.textContent('[data-wa-onizleme]'), /Mahalle: Yeni Mahalle/);
    await page.goto(BASE + '/servis-kaydi/?ilce=Mamak&mahalle=Bilinmeyen');
    await page.waitForFunction(() => document.getElementById('servis-formu').elements.mahalle_diger.value === 'Bilinmeyen');
    ok('servis kaydı: ilçe seçilince mahalle açılır listesi dolar; “listede yok” ile elle yazılır');
    await ctx.close();
  }

  // 5) Yönlendirmeler ve 404
  {
    const r1 = await fetch(BASE + '/kombi-hata-kodlari/vaillant/f-28/', { redirect: 'manual' });
    assert.equal(r1.status, 301); assert.equal(r1.headers.get('location'), '/markalar/vaillant-kombi-servisi/');
    const r1b = await fetch(BASE + '/sofben-hata-kodlari/', { redirect: 'manual' });
    assert.equal(r1b.status, 301); assert.equal(r1b.headers.get('location'), '/markalar/');
    const r2 = await fetch(BASE + '/kecioren-kombi-servisi/', { redirect: 'manual' });
    assert.equal(r2.status, 301); assert.equal(r2.headers.get('location'), '/bolgeler/kecioren-kombi-servisi/');
    const r3 = await fetch(BASE + '/olmayan-sayfa/');
    assert.equal(r3.status, 404);
    ok('yönlendirmeler (eski hata kodu adresleri → marka sayfaları, kök ilçe adresi → /bolgeler/) ve 404 sayfası');
  }

  console.log(`\n${passed.length} tarayıcı testi geçti.`);
} catch (e) {
  console.error('\nTEST BAŞARISIZ:', e.message);
  process.exitCode = 1;
} finally {
  await browser.close();
  server.kill();
}
