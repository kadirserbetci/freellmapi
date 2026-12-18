// Rakip site tarayıcı (araştırma aracı). Kullanım:
//   node research/tools/crawl.mjs research/tools/sites.json research/data/competitors.json <ekran-görüntüsü-klasörü>
// Her site için ana sayfa + (varsa) bir hizmet, bir blog ve bir iletişim sayfasını Chromium ile açar,
// ölçülebilir özellikleri çıkarır ve masaüstü/mobil ilk ekran görüntüsü alır.
// Ekran görüntüleri yalnızca iç inceleme içindir; depoya eklenmez (telif başkalarına aittir).

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

let pw;
try { pw = await import('playwright'); } catch { pw = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright'); }
const { chromium, devices } = pw;

const [, , listFile, outFile, shotDir] = process.argv;
const sites = JSON.parse(readFileSync(listFile, 'utf8'));
mkdirSync(shotDir, { recursive: true });

const browser = await chromium.launch();
const results = [];

const extract = () => {
  const q = (s) => [...document.querySelectorAll(s)];
  const txt = (e) => (e?.textContent || '').replace(/\s+/g, ' ').trim();
  const meta = (n) => document.querySelector(`meta[name="${n}"],meta[property="${n}"]`)?.content || '';
  const links = q('a[href]').map((a) => a.href);
  const host = location.hostname;
  const internal = [...new Set(links.filter((h) => { try { return new URL(h).hostname === host; } catch { return false; } }).map((h) => h.split('#')[0]))];
  const navLinks = q('header a, nav a').map(txt).filter((t) => t && t.length < 40);
  const schemaTypes = [];
  q('script[type="application/ld+json"]').forEach((s) => {
    try {
      const walk = (o) => { if (!o || typeof o !== 'object') return; if (o['@type']) [].concat(o['@type']).forEach((t) => schemaTypes.push(t)); Object.values(o).forEach(walk); };
      walk(JSON.parse(s.textContent));
    } catch {}
  });
  const fonts = new Map();
  q('h1,h2,h3,p,a,button').slice(0, 300).forEach((e) => { const f = getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim(); fonts.set(f, (fonts.get(f) || 0) + 1); });
  const bodyText = document.body.innerText || '';
  const forms = q('form').map((f) => ({ fields: [...f.querySelectorAll('input,select,textarea')].filter((i) => !['hidden', 'submit', 'button'].includes(i.type)).map((i) => i.name || i.id || i.type).slice(0, 20) }))
    .filter((f) => f.fields.length >= 2 && !f.fields.every((x) => /^(s|search|q|email)$/i.test(x)));
  const fixed = q('a,div,button').filter((e) => { const cs = getComputedStyle(e); return (cs.position === 'fixed' || cs.position === 'sticky') && e.offsetWidth > 0; })
    .map((e) => (e.getAttribute('href') || '') + ' ' + txt(e)).slice(0, 10);
  return {
    url: location.href,
    title: document.title,
    description: meta('description'),
    ogImage: meta('og:image'),
    h1: q('h1').map(txt).slice(0, 3),
    h2: q('h2').map(txt).slice(0, 12),
    nav: [...new Set(navLinks)].slice(0, 25),
    tel: [...new Set(links.filter((h) => h.startsWith('tel:')))].slice(0, 4),
    wa: links.some((h) => /wa\.me|api\.whatsapp|whatsapp\.com\/send/.test(h)),
    forms,
    schemaTypes: [...new Set(schemaTypes)],
    imgCount: q('img').length,
    webp: q('img').filter((i) => /\.webp|\.avif/i.test(i.currentSrc || i.src)).length,
    lazy: q('img[loading="lazy"]').length,
    words: bodyText.split(/\s+/).length,
    fonts: [...fonts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x[0]),
    generator: meta('generator'),
    wordpress: !!document.querySelector('link[href*="wp-content"],script[src*="wp-content"]'),
    viewport: meta('viewport'),
    internal,
    blogLinks: internal.filter((h) => /blog|makale|haber|rehber|bilgi/i.test(h)).slice(0, 10),
    serviceLinks: internal.filter((h) => /bakim|tamir|petek|ariza|hizmet/i.test(h)).slice(0, 10),
    contactLinks: internal.filter((h) => /iletisim|contact|servis-kayd|randevu|talep/i.test(h)).slice(0, 5),
    reviews: /yorum|müşteri görüş|referans/i.test(bodyText),
    prices: /₺|\bTL\b/.test(bodyText),
    errorCodes: /hata kod|arıza kod/i.test(bodyText),
    yetkili: /yetkili servis/i.test(bodyText),
    ozel: /özel servis|bağımsız/i.test(bodyText),
    fixedEls: fixed,
    cookieBanner: /çerez|cookie/i.test(bodyText.slice(-3000)),
  };
};

// Ekran görüntüsünden baskın renkler (beyaz/siyaha yakın tonlar hariç)
const paletteFromPng = (buf) => {
  const out = execSync(`python3 -c "
import sys,io
from PIL import Image
im=Image.open(io.BytesIO(sys.stdin.buffer.read())).convert('RGB').resize((160,100))
q=im.quantize(colors=8,method=Image.MEDIANCUT)
pal=q.getpalette()[:24]; cnt=sorted(q.getcolors(),reverse=True)
res=[]
for c,i in cnt:
  r,g,b=pal[i*3:i*3+3]
  res.append('#%02x%02x%02x %d'%(r,g,b,c))
print(','.join(res))
"`, { input: buf }).toString().trim();
  return out.split(',').map((s) => { const [hex, n] = s.split(' '); return { hex, share: Math.round((+n / 16000) * 100) }; });
};

for (const [i, [city, name, url]] of sites.entries()) {
  const rec = { city, name, url, ok: false, pages: [] };
  const slug = new URL(url).hostname.replace(/^www\./, '');
  try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' });
    const page = await ctx.newPage();
    const t0 = Date.now();
    const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForLoadState('load', { timeout: 15000 }).catch(() => {});
    rec.loadMs = Date.now() - t0;
    rec.status = res?.status();
    await page.waitForTimeout(1200);
    rec.home = await page.evaluate(extract);
    const desk = await page.screenshot({ path: `${shotDir}/${slug}-desk.png` });
    rec.palette = paletteFromPng(desk);
    rec.pages.push(rec.home.url);
    const transfer = await page.evaluate(() => performance.getEntriesByType('resource').reduce((s, r) => s + (r.transferSize || 0), 0) + (performance.getEntriesByType('navigation')[0]?.transferSize || 0));
    rec.transferKB = Math.round(transfer / 1024);
    // İç sayfalar: hizmet, blog, iletişim (birer tane)
    rec.inner = {};
    for (const [kind, list] of [['hizmet', rec.home.serviceLinks], ['blog', rec.home.blogLinks], ['iletisim', rec.home.contactLinks]]) {
      const target = (list || []).find((u) => u !== rec.home.url);
      if (!target) continue;
      try {
        await page.goto(target, { waitUntil: 'domcontentloaded', timeout: 20000 });
        await page.waitForTimeout(600);
        const d = await page.evaluate(extract);
        rec.inner[kind] = { url: d.url, title: d.title, h1: d.h1, h2: d.h2.slice(0, 8), words: d.words, forms: d.forms, schemaTypes: d.schemaTypes, imgCount: d.imgCount };
        rec.pages.push(d.url);
      } catch (e) { rec.inner[kind] = { url: target, error: String(e.message).slice(0, 80) }; }
    }
    await ctx.close();
    const m = await browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1 });
    const mp = await m.newPage();
    await mp.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await mp.waitForTimeout(1500);
    await mp.screenshot({ path: `${shotDir}/${slug}-mob.png` });
    rec.mobileOverflow = await mp.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    rec.mobileFixed = await mp.evaluate(() => [...document.querySelectorAll('a,div,nav')].filter((e) => { const cs = getComputedStyle(e); const r = e.getBoundingClientRect(); return cs.position === 'fixed' && r.bottom >= innerHeight - 2 && r.width > 40; }).map((e) => (e.innerText || e.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40)).slice(0, 6));
    await m.close();
    try {
      const sm = await fetch(new URL('/sitemap.xml', url), { signal: AbortSignal.timeout(10000) });
      rec.sitemap = sm.ok ? (await sm.text()).split('<loc>').length - 1 : 0;
    } catch { rec.sitemap = null; }
    rec.ok = true;
  } catch (e) {
    rec.error = String(e.message).split('\n')[0].slice(0, 140);
  }
  results.push(rec);
  console.log(`${i + 1}/${sites.length} ${rec.ok ? 'ok ' : 'ERR'} ${name} ${rec.error || ''}`);
  writeFileSync(outFile, JSON.stringify(results, null, 1));
}
await browser.close();
