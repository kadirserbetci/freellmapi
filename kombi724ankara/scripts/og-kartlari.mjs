#!/usr/bin/env node
// Paylaşım (WhatsApp, Facebook, X) önizleme kartları: 1200×630 JPG.
// Üretilenler (src/assets/og/):
//   blog-<slug>.jpg   kendi fotoğrafı olmayan blog yazıları (özgün kapak tasarımı)
//   marka-<slug>.jpg  marka sayfaları (baş harf rozeti + düz marka adı; üretici logosu kullanılmaz)
//   ilce-<slug>.jpg   ilçe sayfaları (hizmet bölgesi haritası, ilçe vurgulu)
// Playwright ile yerelde çalıştırılır; çıktılar depoya kaydedilir (Netlify derlemesi Playwright gerektirmez).
// Yeni marka, ilçe veya özgün kapaklı blog yazısı eklenince yeniden çalıştırın: node scripts/og-kartlari.mjs
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontMatter } from '../src/lib/markdown.mjs';
import { coverArt } from '../src/templates/kapak.mjs';
import { sprite } from '../src/templates/icons.mjs';
import { aiFor } from '../src/content/ai-hedefler.mjs';
import { isCC } from '../src/content/gorsel-politika.mjs';
import { BRANDS } from '../src/content/markalar.mjs';
import { districts } from '../src/content/districts.mjs';
import { mahalleSayisi } from '../src/content/mahalleler.mjs';
import { site } from '../src/config.mjs';
import { readSiteCss } from '../src/lib/css.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/assets/og');
mkdirSync(OUT, { recursive: true });

const dataUrl = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Sitenin yazı tipi: stil dosyasındaki @font-face blokları (src/assets/css/01-temel.css), dosyalar gömülü
const css = readSiteCss();
const fontFaces = (css.match(/@font-face\s*{[^}]*}/g) || [])
  .map((b) => b.replace(/url\(\/assets\/([^)]+)\)/g, (m, f) => `url(${dataUrl(join(ROOT, 'src/assets/fonts', f), 'font/woff2')})`))
  .join('\n');
const LOGO_LIGHT = dataUrl(join(ROOT, 'public/brand/logo-yatay-light.svg'), 'image/svg+xml'); // açık zemin
const LOGO_DARK = dataUrl(join(ROOT, 'public/brand/logo-yatay-dark.svg'), 'image/svg+xml'); // koyu zemin
const FOREIGN = new Set(['vaillant', 'bosch', 'buderus', 'viessmann', 'ariston', 'protherm', 'ferroli']);

const shell = (body, extra = '') => `<!doctype html><html lang="tr"><head><meta charset="utf-8"><style>
${fontFaces}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{font-family:Archivo,system-ui,sans-serif;color:#0b2545;background:#f3f6fa}
.sprite{position:absolute;width:0;height:0;overflow:hidden}
${extra}
</style></head><body>${sprite}${body}</body></html>`;

const cards = [];

// 1) Blog: kendi görseli olmayan yazılar
const blogDir = join(ROOT, 'content/blog');
for (const f of readdirSync(blogDir).filter((x) => x.endsWith('.md'))) {
  const slug = f.replace(/\.md$/, '');
  const { data } = parseFrontMatter(readFileSync(join(blogDir, f), 'utf8'));
  if (aiFor('blog:' + slug) || (data.cover && !isCC(data.cover))) continue;
  const svg = coverArt({ slug, title: data.title, category: data.category });
  cards.push({ file: `blog-${slug}.jpg`, html: shell(`<div class="c">${svg}</div>`, '.c,.c svg{width:1200px;height:630px;display:block}') });
}

// 2) Marka sayfaları
for (const b of BRANDS) {
  const initial = b.name.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g, '').charAt(0).toLocaleUpperCase('tr');
  const name = FOREIGN.has(b.slug) ? `<span lang="en">${esc(b.name)}</span>` : esc(b.name);
  cards.push({
    file: `marka-${b.slug}.jpg`,
    html: shell(`<div class="g"></div>
<div class="l"><img class="site" src="${LOGO_LIGHT}" alt="">
  <h1>${name} kombi<br>bakım ve tamiri</h1>
  <p class="s">Ankara · Profesyonel teknik servis</p>
  <p class="t">${esc(site.phone.display)}</p>
  <p class="n">Bağımsız kombi teknik servisi; ${name} yetkili servisi değildir. Marka adı yalnızca hizmet verilen cihazı belirtir.</p></div>
<div class="r"><div class="card"><span class="mono">${initial}</span><span class="bn">${name}</span></div></div>`, `
.g{position:absolute;inset:0;background:radial-gradient(circle at 85% 20%,rgba(224,52,0,.10),transparent 45%),repeating-linear-gradient(0deg,#e6ecf2 0 1px,transparent 1px 40px),repeating-linear-gradient(90deg,#e6ecf2 0 1px,transparent 1px 40px)}
.l{position:absolute;left:64px;top:52px;width:600px;height:530px;display:flex;flex-direction:column;align-items:flex-start}
.site{height:58px;display:block;margin-bottom:44px}
h1{font-size:54px;line-height:1.02;font-weight:800;font-stretch:112%;text-transform:uppercase;letter-spacing:-.5px}
.s{margin-top:22px;font-size:26px;color:#4d5b70;font-weight:600}
.t{margin-top:18px;display:inline-block;padding:10px 20px;border-radius:12px;background:#e03400;color:#fff;font-size:28px;font-weight:800;letter-spacing:.5px}
.n{margin-top:auto;width:560px;font-size:17px;color:#6b7a90}
.r{position:absolute;right:64px;top:115px;width:420px;height:400px;display:grid;place-items:center}
.card{width:420px;height:340px;border-radius:28px;background:#fff;border:1px solid #d5dde7;box-shadow:0 30px 60px rgba(11,37,69,.14);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;padding:40px}
.mono{width:150px;height:150px;border-radius:32px;background:#0b2545;color:#fff;display:grid;place-items:center;font-size:96px;font-weight:800;font-stretch:112%;line-height:1;box-shadow:inset 0 -10px 0 #e03400}
.bn{font-size:40px;font-weight:800;font-stretch:112%;color:#0b2545;letter-spacing:-.3px}`),
  });
}

// 3) İlçe sayfaları: hizmet bölgesi haritası, ilçe ve merkez vurgulu
const meta = JSON.parse(readFileSync(join(ROOT, 'src/assets/harita/bolge-haritasi.json'), 'utf8'));
const MAP = dataUrl(join(ROOT, 'src/assets/harita/bolge-haritasi.webp'), 'image/webp');
const mercY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const pos = ([lat, lng]) => ({ x: ((lng - meta.west) / (meta.east - meta.west)) * 100, y: ((mercY(meta.north) - mercY(lat)) / (mercY(meta.north) - mercY(meta.south))) * 100 });
for (const d of districts) {
  const p = pos(d.geo), shop = pos([site.geo.lat, site.geo.lng]);
  const others = districts.filter((x) => x.slug !== d.slug).map((x) => { const q = pos(x.geo); return `<i class="o" style="left:${q.x}%;top:${q.y}%"></i>`; }).join('');
  cards.push({
    file: `ilce-${d.slug}.jpg`,
    html: shell(`<div class="l"><img class="site" src="${LOGO_DARK}" alt="">
  <h1>${esc(d.name)}<br>kombi servisi</h1>
  <p class="s">Kombi bakım, onarım ve petek temizliği · ${mahalleSayisi(d.slug)} mahalle</p>
  <p class="t">${esc(site.phone.display)}</p></div>
<div class="m"><img src="${MAP}" alt="">${others}<i class="h" style="left:${shop.x}%;top:${shop.y}%"></i><b class="a" style="left:${p.x}%;top:${p.y}%"><i></i><span>${esc(d.name)}</span></b></div>`, `
body{background:#0b2545}
.l{position:absolute;left:0;top:0;width:520px;height:630px;padding:56px 48px;background:radial-gradient(circle at 0% 0%,rgba(224,52,0,.28),transparent 55%),#0b2545;color:#fff;z-index:2}
.site{height:54px;display:block;margin-bottom:70px}
h1{font-size:60px;line-height:1.02;font-weight:800;font-stretch:112%;text-transform:uppercase;color:#fff}
.s{margin-top:22px;font-size:22px;color:#c9d4e3;font-weight:600;line-height:1.35}
.t{margin-top:22px;display:inline-block;padding:10px 20px;border-radius:12px;background:#e03400;color:#fff;font-size:28px;font-weight:800}
.m{position:absolute;left:520px;top:-28px;width:680px;height:${Math.round((680 * meta.height) / meta.width)}px}
.m img{width:100%;height:100%;display:block;filter:grayscale(.85) contrast(1.05) brightness(1.03)}
.m i,.m b{position:absolute;transform:translate(-50%,-50%)}
.o{width:14px;height:14px;border-radius:50%;background:#0b2545;border:3px solid #fff;opacity:.55}
.h{width:18px;height:18px;border-radius:50%;background:#e03400;border:3px solid #fff}
.a{display:flex;align-items:center;gap:8px;font-style:normal}
.a i{position:static;transform:none;width:30px;height:30px;border-radius:50%;background:#e03400;border:4px solid #fff;box-shadow:0 0 0 10px rgba(224,52,0,.25)}
.a span{padding:6px 14px;border-radius:999px;background:#0b2545;color:#fff;font-weight:800;font-size:20px;text-transform:uppercase;letter-spacing:.04em;white-space:nowrap}`),
  });
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const c of cards) {
  await page.setContent(c.html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(OUT, c.file), type: 'jpeg', quality: 80 });
}
await browser.close();
console.log(`${cards.length} paylaşım kartı üretildi → src/assets/og/`, existsSync(OUT) ? '' : '(klasör yok?)');
