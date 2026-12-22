// Yerel test sunucusu — Netlify davranışını yaklaşık olarak taklit eder:
//  - dist/ klasörünü sunar (dizin → index.html, bulunamazsa 404.html)
//  - _redirects dosyasındaki 301 kurallarını uygular
//  - _headers dosyasındaki güvenlik başlıklarını (CSP dahil) uygular; böylece canlıda engellenecek betik, stil ya da görsel testte de engellenir
//  - Servis formu yalnızca WhatsApp mesajı hazırladığı için sunucu tarafı form işlemi yoktur
// Kullanım: node scripts/serve.mjs [port]

import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST = join(ROOT, 'dist');
const PORT = Number(process.argv[2] || 8888);
process.env.URL = `http://localhost:${PORT}`;


const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4',
};

const redirects = existsSync(join(DIST, '_redirects'))
  ? readFileSync(join(DIST, '_redirects'), 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).map((l) => l.trim().split(/\s+/))
  : [];

// _headers: yol satırı, altında girintili "Ad: değer" satırları. HTTPS'e zorlayan kurallar yerelde uygulanmaz.
const headerRules = [];
if (existsSync(join(DIST, '_headers'))) {
  for (const l of readFileSync(join(DIST, '_headers'), 'utf8').split('\n')) {
    if (!l.trim() || l.startsWith('#')) continue;
    if (!/^\s/.test(l)) { headerRules.push([new RegExp('^' + l.trim().replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$'), {}]); continue; }
    const [, ad, deger] = l.trim().match(/^([^:]+):\s*(.*)$/) || [];
    if (ad && ad !== 'Strict-Transport-Security') headerRules.at(-1)[1][ad] = deger.replace(/;?\s*upgrade-insecure-requests/, '');
  }
}

function findFile(pathname) {
  let p = decodeURIComponent(pathname);
  if (p.includes('..')) return null;
  let f = join(DIST, p);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (existsSync(f) && statSync(f).isFile()) return f;
  return null;
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); res.end(); return; }

  for (const [from, to, code] of redirects) {
    const m = from.endsWith('/*') ? url.pathname.startsWith(from.slice(0, -1)) || url.pathname === from.slice(0, -2) : url.pathname === from;
    if (m && !findFile(url.pathname)) { res.writeHead(Number(code) || 301, { Location: to }); res.end(); return; }
  }

  let file = findFile(url.pathname);
  if (!file && !url.pathname.endsWith('/') && findFile(url.pathname + '/')) { res.writeHead(301, { Location: url.pathname + '/' }); res.end(); return; }
  const status = file ? 200 : 404;
  file = file || join(DIST, '404.html');
  // Netlify gibi metin dosyalarını sıkıştırarak sun (ölçümlerin gerçekçi olması için)
  const type = TYPES[extname(file)] || 'application/octet-stream';
  let body = readFileSync(file);
  const headers = { 'Content-Type': type };
  if (/text|javascript|json|xml|svg|manifest/.test(type) && /gzip/.test(req.headers['accept-encoding'] || '')) {
    body = gzipSync(body); headers['Content-Encoding'] = 'gzip'; headers.Vary = 'Accept-Encoding';
  }
  for (const [re, h] of headerRules) if (re.test(url.pathname)) Object.assign(headers, h);
  if (url.pathname.startsWith('/assets/')) headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  res.writeHead(status, headers);
  res.end(body);
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
