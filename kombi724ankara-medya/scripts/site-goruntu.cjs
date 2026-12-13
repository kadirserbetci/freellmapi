// Tanıtım videosu için sitenin telefon görünümünden ekran görüntüleri alır.
// Önce sitede: node src/build.mjs && node scripts/serve.mjs 8888
// Sonra: node scripts/site-goruntu.cjs  → public/site-video/*.png (390 px genişlik, 2x)
const { chromium } = require('playwright');
const path = require('path');
const OUT = path.join(__dirname, '..', 'public', 'site-video');
const URL = process.env.SITE || 'http://localhost:8888';
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'reduce', isMobile: true, hasTouch: true });
  const p = await ctx.newPage();
  const temiz = async () => p.addStyleTag({ content: '[data-consent]{display:none!important}' });
  const git = async (u) => { await p.goto(URL + u, { waitUntil: 'networkidle' }); await temiz(); await p.waitForTimeout(500); };
  const bolum = async (sel, ad, ust = 70, yukseklik = 844) => {
    const el = p.locator(sel).first(); await el.scrollIntoViewIfNeeded();
    const y = await el.evaluate((e) => e.getBoundingClientRect().top + window.scrollY);
    await p.evaluate((yy) => window.scrollTo(0, yy), y - ust); await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(OUT, ad + '.png') });
  };
  // 1) Ana sayfa: uzun kaydırma (üstten ~3400 px)
  await git('/');
  await p.screenshot({ path: path.join(OUT, 'ana-ust.png') });
  await bolum('.olcum__kart', 'olcum', 80);
  // Uzun görüntüde sabit alt çubuk ve üst menü sayfanın ortasına düşmesin
  await p.addStyleTag({ content: '.action-bar{display:none!important}.header{position:static!important}' });
  await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
  const toplam = await p.evaluate(() => document.documentElement.scrollHeight);
  await p.screenshot({ path: path.join(OUT, 'ana-uzun.png'), fullPage: true, clip: { x: 0, y: 0, width: 390, height: Math.min(3400, toplam) } });
  // 2) Servis kaydı: ilçe → mahalle, marka → model
  await git('/servis-kaydi/');
  const f = p.locator('form[data-service-form]').first();
  await f.locator('select[name=ilce]').selectOption('Keçiören');
  await f.locator('select[name=mahalle]').selectOption({ index: 5 });
  await f.locator('select[name=marka]').selectOption('Vaillant');
  await p.waitForTimeout(900);
  await f.locator('select[name=model]').selectOption({ index: 3 });
  await bolum('form[data-service-form] select[name=ilce]', 'servis-form', 260);
  // 3) Fiyat teklifi
  await git('/fiyat-teklifi/?hizmet=bakim-petek');
  await p.selectOption('select[name=marka]', 'demirdokum'); await p.waitForTimeout(900);
  await p.selectOption('select[name=model]', { index: 2 });
  await p.selectOption('select[name=ilce]', 'Çankaya'); await p.waitForTimeout(200);
  await p.selectOption('select[name=mahalle]', { index: 8 });
  await bolum('#teklif-sihirbazi', 'teklif', 80);
  // 4) Petek temizliği
  await git('/hizmetler/petek-temizligi/');
  await bolum('h2:has-text("Makineli petek temizliği nasıl yapılır?")', 'petek-adimlar', 80);
  await bolum('h2:has-text("Evinizde kir")', 'petek-kir', 80);
  // 5) Sahadan gerçek kareler
  await git('/sahadan-kareler/');
  await bolum('.sgaleri', 'galeri', 70, 844);
  await b.close();
  console.log('tamam');
})();
