// Tarayıcı testleri (Playwright/Chromium): node tests/e2e.mjs
// Yerel test sunucusunu başlatır, tüm sayfaları telefon / iPad / masaüstünde açar ve
// menü, iletişim bağlantıları ve servis formunun uçtan uca gönderimini doğrular.

import { spawn, execSync } from 'node:child_process';
import { readFileSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const PORT = 8899;
const BASE = `http://localhost:${PORT}`;
const SUB = join(ROOT, 'tests/.submissions.jsonl');

let pw;
try { pw = await import('playwright'); } catch { pw = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright'); }
const { chromium, devices } = pw;

rmSync(SUB, { force: true });
const server = spawn(process.execPath, [join(ROOT, 'scripts/serve.mjs'), String(PORT)], { stdio: 'pipe' });
await new Promise((r) => server.stdout.once('data', r));

const results = [];
const ok = (name) => { results.push(name); console.log('  ✓', name); };
const browser = await chromium.launch();

const profiles = {
  phone: { ...devices['iPhone 13'] },
  ipad: { ...devices['iPad (gen 7)'] },
  ipadLandscape: { ...devices['iPad (gen 7) landscape'] },
  desktop: { viewport: { width: 1440, height: 900 } },
};

try {
  // 1) Tüm sayfalar: konsol hatası yok, yatay kaydırma yok, görseller yükleniyor
  const sitemap = readFileSync(join(ROOT, 'dist/sitemap.xml'), 'utf8');
  const paths = [...sitemap.matchAll(/<loc>https:\/\/kombi724ankara\.com([^<]+)<\/loc>/g)].map((m) => m[1]);
  paths.push('/tesekkurler/');
  for (const [pname, prof] of Object.entries(profiles)) {
    const ctx = await browser.newContext({ ...prof, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    const problems = [];
    page.on('pageerror', (e) => problems.push(`${page.url()} pageerror ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') problems.push(`${page.url()} console ${m.text()}`); });
    page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASE)) problems.push(`${r.status()} ${r.url()}`); });
    for (const p of paths) {
      await page.goto(BASE + p, { waitUntil: 'load' });
      const m = await page.evaluate(async () => {
        // tembel yüklenen görselleri tetikle
        for (const img of document.images) img.loading = 'eager';
        await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
        return {
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          broken: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src),
          h1: document.querySelectorAll('h1').length,
        };
      });
      if (m.overflow > 1) problems.push(`${p}: yatay taşma ${m.overflow}px`);
      if (m.broken.length) problems.push(`${p}: yüklenmeyen görsel ${m.broken.join(', ')}`);
      if (m.h1 !== 1) problems.push(`${p}: ${m.h1} H1`);
    }
    assert.deepEqual(problems, [], problems.join('\n'));
    ok(`${pname}: ${paths.length} sayfa hatasız açıldı (konsol, taşma, görsel, H1)`);
    await ctx.close();
  }

  // 2) 404 sayfası
  {
    const ctx = await browser.newContext(profiles.phone);
    const page = await ctx.newPage();
    const res = await page.goto(BASE + '/olmayan-bir-sayfa/');
    assert.equal(res.status(), 404);
    assert.match(await page.textContent('h1'), /bulunamadı/);
    const r301 = await fetch(BASE + '/kecioren-kombi-servisi/', { redirect: 'manual' });
    assert.equal(r301.status, 301);
    assert.equal(r301.headers.get('location'), '/bolgeler/kecioren-kombi-servisi/');
    ok('404 sayfası ve 301 yönlendirmesi çalışıyor');
    await ctx.close();
  }

  // 3) Mobil menü
  {
    const ctx = await browser.newContext(profiles.phone);
    const page = await ctx.newPage();
    await page.goto(BASE + '/');
    const nav = page.locator('#site-nav');
    assert.equal(await nav.isVisible(), false);
    await page.click('[data-menu-btn]');
    await page.waitForTimeout(250);
    assert.equal(await nav.isVisible(), true);
    assert.equal(await page.getAttribute('[data-menu-btn]', 'aria-expanded'), 'true');
    await page.click('[data-sub-toggle]');
    assert.equal(await page.locator('#mega-hizmet').isVisible(), true);
    await page.click('#mega-hizmet a[href="/hizmetler/petek-temizligi/"]');
    await page.waitForURL('**/hizmetler/petek-temizligi/');
    ok('mobil menü ve hizmetler alt menüsü açılıyor, bağlantılar çalışıyor');
    await page.click('[data-menu-btn]');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(250);
    assert.equal(await nav.isVisible(), false);
    ok('mobil menü Escape ile kapanıyor');
    await ctx.close();
  }

  // 4) Masaüstü alt menü (fare ve klavye)
  {
    const ctx = await browser.newContext(profiles.desktop);
    const page = await ctx.newPage();
    await page.goto(BASE + '/');
    await page.hover('[data-sub-toggle]');
    assert.equal(await page.locator('#mega-hizmet').isVisible(), true);
    await page.mouse.move(5, 600);
    await page.focus('[data-sub-toggle]');
    await page.keyboard.press('Enter');
    assert.equal(await page.getAttribute('[data-sub-toggle]', 'aria-expanded'), 'true');
    await page.keyboard.press('Escape');
    assert.equal(await page.getAttribute('[data-sub-toggle]', 'aria-expanded'), 'false');
    ok('masaüstü alt menü fareyle ve klavyeyle açılıp kapanıyor');
    await ctx.close();
  }

  // 5) İletişim bağlantıları
  {
    const ctx = await browser.newContext(profiles.phone);
    const page = await ctx.newPage();
    await page.goto(BASE + '/');
    const bar = await page.$$eval('.action-bar a', (as) => as.map((a) => a.getAttribute('href')));
    assert.equal(bar[0], 'tel:+905357212190');
    assert.ok(bar[1].startsWith('https://wa.me/905357212190?text=Merhaba'));
    assert.equal(bar[2], '/servis-kaydi/');
    assert.equal(await page.locator('.action-bar').isVisible(), true);
    const waText = decodeURIComponent(bar[1].split('text=')[1]);
    assert.match(waText, /Kombi 7\/24 Ankara internet sitesi üzerinden ulaşıyorum/);
    ok('mobil sabit çubuk: telefon, WhatsApp (hazır mesajlı) ve servis kaydı doğru');
    await ctx.close();
  }

  // 6) Servis formu: doğrulama, gönderim, çift gönderim engeli
  {
    const ctx = await browser.newContext(profiles.phone);
    const page = await ctx.newPage();
    await page.goto(BASE + '/servis-kaydi/?hizmet=' + encodeURIComponent('Petek Temizliği'));
    assert.equal(await page.inputValue('#servis-formu-hizmet'), 'Petek Temizliği');
    ok('?hizmet= parametresi hizmet türünü önceden seçiyor');

    await page.click('[data-submit]');
    const summary = page.locator('[data-error-summary]');
    assert.equal(await summary.isVisible(), true);
    const invalid = await page.$$eval('[aria-invalid="true"]', (els) => els.map((e) => e.name));
    for (const n of ['ad', 'telefon', 'ilce', 'mahalle', 'marka', 'aciklama', 'kvkk_onay']) assert.ok(invalid.includes(n), n);
    ok('boş form gönderilemiyor; hata özeti ve alan hataları gösteriliyor');

    await page.fill('#servis-formu-tel', '12345');
    await page.fill('#servis-formu-ad', 'Mehmet Demir');
    await page.click('[data-submit]');
    assert.ok(await page.$('#servis-formu-tel[aria-invalid="true"]'));
    await page.fill('#servis-formu-tel', '5321234567');
    await page.locator('#servis-formu-tel').blur();
    assert.equal(await page.inputValue('#servis-formu-tel'), '0532 123 45 67');
    ok('telefon doğrulaması ve otomatik biçimlendirme çalışıyor');

    await page.check('input[name="iletisim_tercihi"][value="WhatsApp’tan yazın"]', { force: true });
    await page.selectOption('#servis-formu-ilce', 'Yenimahalle');
    await page.fill('#servis-formu-mahalle', 'Batıkent');
    await page.selectOption('#servis-formu-marka', 'Baymak');
    await page.fill('#servis-formu-aciklama', 'Peteklerin alt kısmı soğuk kalıyor, ev geç ısınıyor.');
    await page.check('#servis-formu-kvkk');

    // WhatsApp ile gönder: window.open ile açılan adres
    await page.evaluate(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); return {}; }; });
    await page.click('[data-wa-send]');
    const opened = await page.evaluate(() => window.__opened[0]);
    const msg = decodeURIComponent(opened.split('text=')[1]);
    assert.ok(opened.startsWith('https://wa.me/905357212190?text='));
    for (const s of ['Ad Soyad: Mehmet Demir', 'Telefon: 0532 123 45 67', 'İlçe: Yenimahalle', 'Mahalle: Batıkent', 'Kombi Markası: Baymak', 'Hizmet Türü: Petek Temizliği', 'Arıza / Talep Açıklaması: Peteklerin alt']) assert.ok(msg.includes(s), s);
    ok('“WhatsApp ile Gönder” form bilgilerini hazır mesaja yerleştiriyor');

    await page.waitForTimeout(3200); // fonksiyondaki 3 sn insan-hızı kontrolünü geç
    await page.click('[data-submit]');
    await page.locator('[data-success]').waitFor({ state: 'visible', timeout: 8000 });
    assert.match(await page.textContent('[data-success]'), /Servis talebiniz alındı/);
    assert.match(await page.textContent('[data-success-text]'), /WhatsApp üzerinden yazarak/);
    const lines = existsSync(SUB) ? readFileSync(SUB, 'utf8').trim().split('\n') : [];
    assert.equal(lines.length, 1, 'gönderim kayda geçmeli');
    const rec = JSON.parse(lines[0]);
    assert.equal(rec['form-name'], 'servis-kaydi');
    assert.equal(rec.ad, 'Mehmet Demir');
    assert.equal(rec.telefon, '0532 123 45 67');
    assert.equal(rec.ilce, 'Yenimahalle');
    assert.equal(rec.hizmet, 'Petek Temizliği');
    assert.equal(rec.sayfa, '/servis-kaydi/');
    ok('form sunucu fonksiyonundan geçip Netlify Forms kaydına ulaşıyor; başarı ekranı gösteriliyor');

    // Aynı talebi tekrar gönderme denemesi
    await page.goto(BASE + '/servis-kaydi/?hizmet=' + encodeURIComponent('Petek Temizliği'));
    await page.fill('#servis-formu-ad', 'Mehmet Demir');
    await page.fill('#servis-formu-tel', '0532 123 45 67');
    await page.selectOption('#servis-formu-ilce', 'Yenimahalle');
    await page.fill('#servis-formu-mahalle', 'Batıkent');
    await page.selectOption('#servis-formu-marka', 'Baymak');
    await page.fill('#servis-formu-aciklama', 'Peteklerin alt kısmı soğuk kalıyor, ev geç ısınıyor.');
    await page.check('#servis-formu-kvkk');
    await page.click('[data-submit]');
    await page.locator('[data-success]').waitFor({ state: 'visible' });
    assert.equal(readFileSync(SUB, 'utf8').trim().split('\n').length, 1);
    ok('aynı talep kısa süre içinde ikinci kez kaydedilmiyor');
    await ctx.close();
  }

  // 6b) Fonksiyon dağıtılmamışsa (404) talep doğrudan Netlify Forms'a gider
  {
    const ctx = await browser.newContext(profiles.ipad);
    const page = await ctx.newPage();
    await page.route('**/api/servis-kaydi', (r) => r.fulfill({ status: 404, body: 'Not found' }));
    await page.goto(BASE + '/bolgeler/mamak-kombi-servisi/');
    await page.goto(BASE + '/servis-kaydi/?ilce=Mamak');
    assert.equal(await page.inputValue('#servis-formu-ilce'), 'Mamak');
    await page.fill('#servis-formu-ad', 'Ali Veli');
    await page.fill('#servis-formu-tel', '0505 111 22 33');
    await page.fill('#servis-formu-mahalle', 'Kayaş');
    await page.selectOption('#servis-formu-hizmet', 'Kombi Bakımı');
    await page.selectOption('#servis-formu-marka', 'Bosch');
    await page.fill('#servis-formu-aciklama', 'Yıllık bakım için randevu istiyorum.');
    await page.check('#servis-formu-kvkk');
    await page.click('[data-submit]');
    await page.locator('[data-success]').waitFor({ state: 'visible', timeout: 8000 });
    const lines = readFileSync(SUB, 'utf8').trim().split('\n');
    assert.equal(JSON.parse(lines[lines.length - 1]).ad, 'Ali Veli');
    ok('fonksiyon yoksa talep doğrudan Netlify Forms kaydına ulaşıyor; ?ilce= ön seçimi çalışıyor');
    await ctx.close();
  }

  // 7) Sunucuya ulaşılamazsa kullanıcı sessiz başarı görmüyor
  {
    const ctx = await browser.newContext(profiles.desktop);
    const page = await ctx.newPage();
    await page.route('**/api/servis-kaydi', (r) => r.fulfill({ status: 500, body: '{}' }));
    await page.route(BASE + '/', (r) => (r.request().method() === 'POST' ? r.fulfill({ status: 500, body: '' }) : r.continue()));
    await page.goto(BASE + '/#servis-kaydi');
    await page.fill('#servis-formu-ad', 'Zeynep Kaya');
    await page.fill('#servis-formu-tel', '0312 444 55 66');
    await page.selectOption('#servis-formu-ilce', 'Çankaya');
    await page.fill('#servis-formu-mahalle', 'Ayrancı');
    await page.selectOption('#servis-formu-hizmet', 'Kombi Arıza Tamiri');
    await page.selectOption('#servis-formu-marka', 'Bilmiyorum');
    await page.fill('#servis-formu-aciklama', 'Kombi ateşleme yapmıyor, F28 hatası veriyor.');
    await page.check('#servis-formu-kvkk');
    await page.click('[data-submit]');
    const status = page.locator('[data-status][data-kind="error"]');
    await status.waitFor({ state: 'visible' });
    assert.match(await status.textContent(), /Gönderim tamamlanamadı/);
    assert.ok(await status.locator('a[href^="https://wa.me/905357212190"]').count());
    assert.equal(await page.locator('[data-success]').isVisible(), false);
    ok('gönderim başarısız olursa hata ve WhatsApp/telefon alternatifi gösteriliyor (sessiz başarı yok)');
    await ctx.close();
  }
} finally {
  await browser.close();
  server.kill();
  rmSync(SUB, { force: true });
}
console.log(`Tarayıcı testleri: ${results.length} kontrol başarılı.`);
