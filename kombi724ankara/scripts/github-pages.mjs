#!/usr/bin/env node
// GitHub Pages önizlemesi: dist/ klasörünün arama motorlarına kapalı (noindex) bir kopyasını
// kombi724ankara/onizleme-sitesi/ klasörüne yazar. Depo ayarlarında GitHub Pages bu dal için
// "Deploy from a branch → / (root)" olarak açıldığında site şu adreste görünür:
//   https://kadirserbetci.github.io/freellmapi/            (kökteki index.html buraya yönlendirir)
//   https://kadirserbetci.github.io/freellmapi/kombi724ankara/onizleme-sitesi/
// Canlı siteye (kombi724ankara.com) dokunmaz; kanonik adresler canlı siteyi göstermeye devam eder.
//
// Kullanım: node src/build.mjs && node scripts/github-pages.mjs
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = resolve(ROOT, '..');
const DIST = join(ROOT, 'dist');
const OUT = join(ROOT, 'onizleme-sitesi');
const BASE = '/freellmapi/kombi724ankara/onizleme-sitesi/';

if (!existsSync(join(DIST, 'index.html'))) { console.error('dist/ bulunamadı: önce node src/build.mjs çalıştırın.'); process.exit(1); }

const walk = (dir, out = []) => {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
};

// Kök-göreli adresleri (/…) site tabanına (BASE) taşır; // ile başlayan ve tam adresler değişmez.
const prefix = (u) => (u.startsWith('/') && !u.startsWith('//') ? BASE + u.slice(1) : u);
const fixHtml = (s) => s
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow">')
  .replace(/\b(href|src|action|poster)="(\/[^"]*)"/g, (m, a, u) => `${a}="${prefix(u)}"`)
  .replace(/\bsrcset="([^"]+)"/g, (m, set) => `srcset="${set.split(/,\s*/).map((part) => { const [u, ...rest] = part.trim().split(/\s+/); return [prefix(u), ...rest].join(' '); }).join(', ')}"`)
  .replace(/url\((\/[^)]*)\)/g, (m, u) => `url(${prefix(u)})`);

rmSync(OUT, { recursive: true, force: true });
cpSync(DIST, OUT, { recursive: true });
// Netlify'a özgü dosyalar GitHub Pages'te kullanılmaz; site haritası canlı adresleri listeler.
for (const f of ['_headers', '_redirects', 'sitemap.xml', 'sw.js']) rmSync(join(OUT, f), { force: true });
writeFileSync(join(OUT, 'robots.txt'), 'User-agent: *\nDisallow: /\n');

let n = 0;
for (const f of walk(OUT)) {
  let s;
  if (f.endsWith('.html')) s = fixHtml(readFileSync(f, 'utf8'));
  else if (f.endsWith('.css')) s = readFileSync(f, 'utf8').replace(/url\((\/[^)]*)\)/g, (m, u) => `url(${prefix(u)})`);
  else if (f.endsWith('.js')) s = readFileSync(f, 'utf8').replaceAll("'/arama-dizini.json'", `'${BASE}arama-dizini.json'`);
  else if (f.endsWith('.json') || f.endsWith('.webmanifest')) s = readFileSync(f, 'utf8').replace(/"(u|src|start_url|scope)":\s*"(\/[^"]*)"/g, (m, k, u) => `"${k}":"${prefix(u)}"`);
  else continue;
  writeFileSync(f, s);
  n++;
}

// Depo kökü: Jekyll kapalı (dosyalar olduğu gibi sunulur) ve kısa adresten siteye yönlendirme.
writeFileSync(join(REPO, '.nojekyll'), '');
writeFileSync(join(REPO, 'index.html'), `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kombi 7/24 Ankara · Önizleme</title>
<meta http-equiv="refresh" content="0; url=kombi724ankara/onizleme-sitesi/">
<link rel="canonical" href="https://kombi724ankara.com/"></head>
<body style="font-family:system-ui,sans-serif;padding:24px"><p><a href="kombi724ankara/onizleme-sitesi/">Kombi 7/24 Ankara önizleme sitesini aç</a></p></body></html>
`);
console.log(`GitHub Pages kopyası hazır: ${OUT} (${n} dosya uyarlandı)`);
