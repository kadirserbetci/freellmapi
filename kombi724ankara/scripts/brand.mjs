// Logo SVG'lerinden (public/brand, scripts/logo.py ile üretilir) raster marka dosyalarını üretir:
// favicon, uygulama simgeleri, PNG logolar, sosyal profil/kapak ve Open Graph paylaşım görseli.
// Playwright (Chromium) gerektirir:  python3 scripts/logo.py && node scripts/brand.mjs
// Çıktılar src/assets/brand/ ve public/brand/png/ klasörlerine yazılır ve depoya eklenir.

import { readFileSync, mkdirSync } from 'node:fs';
import { execFileSync, execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { site } from '../src/config.mjs';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT = join(ROOT, 'src/assets/brand');
const PNG = join(ROOT, 'public/brand/png');
mkdirSync(PNG, { recursive: true });
const svg = (n) => readFileSync(join(ROOT, 'public/brand', n + '.svg'), 'utf8');
const b64 = (p) => readFileSync(join(ROOT, p)).toString('base64');
const font = b64('src/assets/fonts/archivo-tr-latin.woff2');
const fontExt = b64('src/assets/fonts/archivo-tr-ext.woff2');
const photo = b64('src/assets/img/kombi-teknisyen-ayar-1024.webp');

let chromium;
try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright')); }
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

const FONTS = `@font-face{font-family:A;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:400 800;font-stretch:100% 125%}
@font-face{font-family:A;src:url(data:font/woff2;base64,${fontExt}) format("woff2");font-weight:400 800;font-stretch:100% 125%;unicode-range:U+011E-011F,U+0130-0131,U+015E-015F}`;

async function shot(markup, w, h, file, { transparent = false, bg = 'transparent' } = {}) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<!doctype html><html lang="tr"><head><style>${FONTS}
  *{box-sizing:border-box}html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:${bg}}
  .fit{width:100%;height:100%;display:grid;place-items:center}.fit svg{display:block}</style></head><body>${markup}</body></html>`);
  await page.waitForTimeout(120);
  await page.screenshot({ path: file, omitBackground: transparent, clip: { x: 0, y: 0, width: w, height: h } });
}
const sized = (s, w, h) => s.replace(/ width="[\d.]+" height="[\d.]+"/, ` width="${w}" height="${h}"`);

// Simgeler
await shot(sized(svg('sembol'), 192, 192), 192, 192, join(OUT, 'icon-192.png'), { transparent: true });
await shot(sized(svg('sembol'), 512, 512), 512, 512, join(OUT, 'icon-512.png'), { transparent: true });
await shot(sized(svg('uygulama-simgesi-maskable'), 512, 512), 512, 512, join(OUT, 'icon-maskable-512.png'));
await shot(sized(svg('uygulama-simgesi-maskable'), 180, 180), 180, 180, join(OUT, 'apple-touch-icon.png'));
await shot(sized(svg('favicon'), 32, 32), 32, 32, join(OUT, 'favicon-32.png'), { transparent: true });
await shot(sized(svg('favicon'), 48, 48), 48, 48, join(PNG, 'favicon-48.png'), { transparent: true });

// PNG logolar (belge, e-posta imzası, sunum için) — 2x
for (const [n, w, h] of [['logo-yatay-light', 352, 70], ['logo-yatay-dark', 352, 70], ['logo-dikey-light', 272, 210],
  ['logo-dikey-dark', 272, 210], ['logo-kompakt-light', 303, 64], ['logo-kompakt-dark', 303, 64]]) {
  await shot(sized(svg(n), w * 3, h * 3), w * 3, h * 3, join(PNG, n + '.png'), { transparent: true });
}
await shot(sized(svg('sembol'), 1024, 1024), 1024, 1024, join(PNG, 'sembol-1024.png'), { transparent: true });

// Sosyal profil (1080×1080): lacivert zemin, ortada sembol
await shot(`<div class="fit" style="background:#0B2545">${sized(svg('sembol-koyu-zemin'), 560, 560)}</div>`, 1080, 1080, join(PNG, 'sosyal-profil-1080.png'));

const ogCss = `body{background:#0B2545;color:#fff;font-family:A,Arial,sans-serif}
.wrap{position:absolute;inset:0;display:grid;grid-template-columns:1fr var(--ph)}
.l{padding:var(--pad);display:flex;flex-direction:column;position:relative;z-index:1}
.l svg{align-self:flex-start;height:var(--logo);width:auto}
h1{margin:auto 0 0;font-size:var(--h1);line-height:.95;font-weight:800;font-stretch:125%;letter-spacing:-.01em}
h1 span{color:#FF8A5C}
p{margin:.55em 0 0;font-size:var(--p);color:#C9D4E5;font-weight:500;line-height:1.3;max-width:24em}
.t{margin-top:var(--gap);display:flex;gap:16px;align-items:center;font-size:var(--tel);font-weight:750;font-variant-numeric:tabular-nums}
.t b{background:#D2401C;border-radius:14px;padding:.22em .6em}
.t small{font-size:.62em;color:#C9D4E5;font-weight:500}
.r{position:relative}.r img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:var(--pos,72% 40%)}
.r:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,#0B2545 0,rgba(11,37,69,0) 38%)}`;
const og = (vars) => `<style>${ogCss}:root{${vars}}</style><div class="wrap"><div class="l">${sized(svg('logo-yatay-dark'), 302, 60)}
<h1>ANKARA<br><span>KOMBİ</span> SERVİSİ</h1>
<p>Kombi bakım, onarım, revizyon ve petek temizliği — Ankara genelinde profesyonel teknik servis.</p>
<div class="t"><b>${site.phone.display}</b><small>Servis kaydı 7/24</small></div></div>
<div class="r"><img src="data:image/webp;base64,${photo}" alt=""></div></div>`;
await shot(og('--ph:470px;--pad:58px 0 54px 64px;--logo:58px;--h1:80px;--p:25px;--tel:34px;--gap:26px'), 1200, 630, join(OUT, 'og-kapak.png'));
await shot(og('--ph:640px;--pad:60px 0 56px 80px;--logo:62px;--h1:86px;--p:26px;--tel:36px;--gap:24px'), 1640, 624, join(PNG, 'sosyal-kapak-1640x624.png'));
await browser.close();

execFileSync('python3', ['-c', `
from PIL import Image
im = Image.open('${join(OUT, 'og-kapak.png')}').convert('RGB')
im.save('${join(OUT, 'og-kapak.jpg')}', 'JPEG', quality=86, optimize=True, progressive=True)
im.save('${join(PNG, 'og-kapak-1200x630.jpg')}', 'JPEG', quality=86, optimize=True, progressive=True)
ico = Image.open('${join(PNG, 'favicon-48.png')}').convert('RGBA')
ico.save('${join(OUT, 'favicon.ico')}', sizes=[(16,16),(32,32),(48,48)])
`]);
execFileSync('cp', [join(ROOT, 'public/brand/logo-yatay-light.svg'), join(OUT, 'logo.svg')]);
execFileSync('rm', ['-f', join(OUT, 'og-kapak.png'), join(OUT, 'logo-512.png')]);
console.log('Marka dosyaları üretildi:', OUT, PNG);
