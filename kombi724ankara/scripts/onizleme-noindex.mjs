#!/usr/bin/env node
// Önizleme kopyasını arama motorlarına kapatır (noindex). Canlı siteye (kombi724ankara.com) dokunmaz.
//
// Netlify GitHub bağlantısında netlify.toml derleme komutunun son adımıdır:
//   node src/build.mjs && node scripts/onizleme-noindex.mjs
// Yalnızca önizleme projesinde çalışır: Netlify'ın derlemede verdiği SITE_NAME
// "kombi724ankara-onizleme" ise ya da ONIZLEME=1 ise. Diğer durumlarda hiçbir şey değiştirmez.
//
// Yerel deneme: SITE_NAME=kombi724ankara-onizleme node scripts/onizleme-noindex.mjs --dir <klasör>
import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ONIZLEME_SITE = 'kombi724ankara-onizleme';

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

/** Klasördeki siteyi noindex yapar; değişen HTML sayısını döndürür. */
export function noindexYap(site) {
  writeFileSync(join(site, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  const hp = join(site, '_headers');
  const headers = existsSync(hp) ? readFileSync(hp, 'utf8') : '';
  if (!headers.startsWith('/*\n  X-Robots-Tag: noindex')) writeFileSync(hp, `/*\n  X-Robots-Tag: noindex, nofollow\n\n${headers}`);
  let htmlCount = 0;
  for (const f of walk(site)) {
    if (!f.endsWith('.html')) continue;
    const s = readFileSync(f, 'utf8');
    const t = /<meta name="robots"[^>]*>/.test(s)
      ? s.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow">')
      : s.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">');
    if (t !== s) { writeFileSync(f, t); htmlCount++; }
  }
  rmSync(join(site, 'sitemap.xml'), { force: true });
  return htmlCount;
}

// Komut satırından çalıştırıldıysa
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const i = process.argv.indexOf('--dir');
  const dir = i > -1 ? resolve(process.argv[i + 1]) : join(root, 'dist');
  const onizleme = process.env.SITE_NAME === ONIZLEME_SITE || process.env.ONIZLEME === '1';
  if (!onizleme) {
    console.log(`Canlı site (SITE_NAME=${process.env.SITE_NAME || '-'}): noindex uygulanmadı.`);
  } else if (!existsSync(join(dir, 'index.html'))) {
    console.error(`${dir} içinde index.html yok: önce node src/build.mjs çalıştırın.`);
    process.exit(1);
  } else {
    console.log(`Önizleme: ${noindexYap(dir)} sayfa noindex yapıldı (${dir}).`);
  }
}
