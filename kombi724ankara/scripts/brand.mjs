// Logo, favicon, uygulama simgeleri ve sosyal paylaşım (OG) görselini üretir.
// Playwright (Chromium) gerektirir:  node scripts/brand.mjs
// Çıktılar src/assets/brand/ klasörüne yazılır ve depoya eklenir; derleme sırasında yeniden üretilmez.

import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync, execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { logoSvgFile } from '../src/templates/icons.mjs';
import { gaugeSvg } from '../src/templates/icons.mjs';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT = join(ROOT, 'src/assets/brand');
const font = readFileSync(join(ROOT, 'src/assets/fonts/archivo-tr-latin.woff2')).toString('base64');
const fontExt = readFileSync(join(ROOT, 'src/assets/fonts/archivo-tr-ext.woff2')).toString('base64');
const photo = readFileSync(join(ROOT, 'src/assets/img/saha-kontrol-960.webp')).toString('base64');

// Playwright yerel ya da global kurulu olabilir.
let chromium;
try { ({ chromium } = await import('playwright')); }
catch { ({ chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright')); }

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

async function svgToPng(svg, size, file) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
  await page.screenshot({ path: join(OUT, file), omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
}

await svgToPng(logoSvgFile(), 192, 'icon-192.png');
await svgToPng(logoSvgFile(), 512, 'icon-512.png');
await svgToPng(logoSvgFile('#0f1e36', 0), 512, 'icon-maskable-512.png');
await svgToPng(logoSvgFile('#0f1e36', 0), 180, 'apple-touch-icon.png');
await svgToPng(logoSvgFile(), 512, 'logo-512.png');
await svgToPng(logoSvgFile('#0f1e36', 96), 32, 'favicon-32.png');

// Sosyal paylaşım görseli 1200×630
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<!doctype html><html lang="tr"><head><style>
@font-face{font-family:A;src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:400 800;font-stretch:100% 125%}
@font-face{font-family:A;src:url(data:font/woff2;base64,${fontExt}) format("woff2");font-weight:400 800;font-stretch:100% 125%;unicode-range:U+011E-011F,U+0130,U+015E-015F}
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#0f1e36;color:#fff;font-family:A,Arial,sans-serif;display:grid;grid-template-columns:1fr 430px;overflow:hidden}
.l{padding:64px 0 56px 72px;display:flex;flex-direction:column}
.b{display:flex;align-items:center;gap:16px;font-weight:800;font-stretch:118%;font-size:30px}
.b svg{width:64px;height:64px}
h1{margin:auto 0 0;font-size:76px;line-height:.98;font-weight:800;font-stretch:125%;text-transform:uppercase;letter-spacing:-.005em}
p{margin:22px 0 0;font-size:28px;color:#b9c5d8;font-weight:500}
.t{margin-top:30px;display:flex;gap:14px;align-items:center;font-size:34px;font-weight:750;font-variant-numeric:tabular-nums}
.t span{background:#c2410c;border-radius:12px;padding:8px 18px}
.r{position:relative}.r img{width:100%;height:100%;object-fit:cover;object-position:50% 40%}
.g{position:absolute;left:-60px;bottom:40px;width:150px;background:#fff;border-radius:22px;padding:8px;box-shadow:0 20px 40px -10px rgba(0,0,0,.5)}
</style></head><body>
<div class="l"><div class="b">${logoSvgFile()}<span>Kombi 7/24 Ankara</span></div>
<h1 lang="tr">Ankara Kombi Teknik Servisi</h1>
<p>Arıza tamiri · Bakım · Petek temizliği</p>
<div class="t"><span>0535 721 21 90</span><small style="font-size:24px;color:#b9c5d8;font-weight:500">7/24 servis talebi</small></div></div>
<div class="r"><img src="data:image/webp;base64,${photo}" alt=""><div class="g">${gaugeSvg({ value: 1.5 })}</div></div>
</body></html>`);
await page.waitForTimeout(200);
await page.screenshot({ path: join(OUT, 'og-kapak.png') });
await browser.close();

// PNG → JPEG ve favicon.ico (Pillow)
execFileSync('python3', ['-c', `
from PIL import Image
im = Image.open('${join(OUT, 'og-kapak.png')}').convert('RGB')
im.save('${join(OUT, 'og-kapak.jpg')}', 'JPEG', quality=84, optimize=True, progressive=True)
ico = Image.open('${join(OUT, 'icon-192.png')}').convert('RGBA')
ico.save('${join(OUT, 'favicon.ico')}', sizes=[(16,16),(32,32),(48,48)])
`]);
writeFileSync(join(OUT, 'logo.svg'), logoSvgFile());
console.log('Marka dosyaları üretildi:', OUT);
