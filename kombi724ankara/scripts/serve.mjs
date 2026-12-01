// Yerel test sunucusu — Netlify davranışını yaklaşık olarak taklit eder:
//  - dist/ klasörünü sunar (dizin → index.html, bulunamazsa 404.html)
//  - _redirects dosyasındaki 301 kurallarını uygular
//  - POST /api/servis-kaydi → netlify/functions/servis-kaydi.mjs (sunucu doğrulaması)
//  - POST / (form-name=servis-kaydi) → Netlify Forms yerine tests/.submissions.jsonl dosyasına yazar
// Kullanım: node scripts/serve.mjs [port]

import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, appendFileSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST = join(ROOT, 'dist');
const PORT = Number(process.argv[2] || 8888);
const SUBMISSIONS = join(ROOT, 'tests/.submissions.jsonl');
process.env.URL = `http://localhost:${PORT}`;

const { default: handler } = await import(join(ROOT, 'netlify/functions/servis-kaydi.mjs'));

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
};

const redirects = existsSync(join(DIST, '_redirects'))
  ? readFileSync(join(DIST, '_redirects'), 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).map((l) => l.trim().split(/\s+/))
  : [];

function findFile(pathname) {
  let p = decodeURIComponent(pathname);
  if (p.includes('..')) return null;
  let f = join(DIST, p);
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (existsSync(f) && statSync(f).isFile()) return f;
  return null;
}

const readBody = (req) => new Promise((res) => { let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => res(b)); });

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === 'POST' && url.pathname === '/api/servis-kaydi') {
    const body = await readBody(req);
    const r = await handler(new Request(url, { method: 'POST', headers: req.headers, body }), { ip: req.socket.remoteAddress });
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(await r.text());
    return;
  }
  if (req.method === 'POST') {
    const body = new URLSearchParams(await readBody(req));
    if (body.get('form-name') === 'servis-kaydi') {
      if (!body.get('bot-field')) appendFileSync(SUBMISSIONS, JSON.stringify(Object.fromEntries(body)) + '\n');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(readFileSync(join(DIST, 'tesekkurler/index.html')));
      return;
    }
    res.writeHead(404); res.end(); return;
  }

  for (const [from, to, code] of redirects) {
    const m = from.endsWith('/*') ? url.pathname.startsWith(from.slice(0, -1)) || url.pathname === from.slice(0, -2) : url.pathname === from;
    if (m && !findFile(url.pathname)) { res.writeHead(Number(code) || 301, { Location: to }); res.end(); return; }
  }

  let file = findFile(url.pathname);
  if (!file && !url.pathname.endsWith('/') && findFile(url.pathname + '/')) { res.writeHead(301, { Location: url.pathname + '/' }); res.end(); return; }
  const status = file ? 200 : 404;
  file = file || join(DIST, '404.html');
  res.writeHead(status, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
