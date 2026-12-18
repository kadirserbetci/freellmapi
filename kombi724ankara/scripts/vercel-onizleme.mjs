#!/usr/bin/env node
// Vercel önizleme sitesi: dist/ klasörünün arama motorlarına kapalı (noindex) bir kopyasını
// Vercel'e yükler. Netlify'a özgü _headers ve _redirects dosyaları vercel.json'a çevrilir.
// Canlı siteye (kombi724ankara.com) ve Netlify projesine dokunmaz.
//
// Kullanım:
//   node src/build.mjs && node scripts/vercel-onizleme.mjs [--kuru] [--tmp <klasör>] [--name <proje-adı>]
//   --kuru: yalnızca vercel.json ve dosya listesini hazırlar, hiçbir şey yüklemez.
//
// Yetkilendirme: VERCEL_TOKEN ortam değişkeni varsa o kullanılır. Bulut oturumunda anahtar ağ
// vekili (proxy) tarafından eklenir; betik yalnızca yer tutucu bir değer gönderir. Anahtar hiçbir
// dosyaya yazılmaz. Gizli olmayan durum bilgisi .vercel-onizleme.json dosyasında saklanır.
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { noindexYap } from './onizleme-noindex.mjs';

const pexec = promisify(execFile);
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const STATE = join(ROOT, '.vercel-onizleme.json');
const API = 'https://api.vercel.com';
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : d; };
const KURU = process.argv.includes('--kuru');
const NAME = arg('--name', 'kombi724ankara-onizleme');
const TOKEN = process.env.VERCEL_TOKEN || 'proxy-injected';

async function api(method, path, { json, file, headers = [] } = {}) {
  const args = ['-sS', '-X', method, '-H', `Authorization: Bearer ${TOKEN}`, '-w', '\n%{http_code}', '--max-time', '300'];
  for (const h of headers) args.push('-H', h);
  if (json !== undefined) args.push('-H', 'Content-Type: application/json', '--data-binary', '@-');
  if (file) args.push('-H', 'Content-Type: application/octet-stream', '--data-binary', `@${file}`);
  args.push(`${API}${path}`);
  const child = pexec('curl', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (json !== undefined) { child.child.stdin.write(JSON.stringify(json)); child.child.stdin.end(); }
  const { stdout } = await child;
  const nl = stdout.lastIndexOf('\n');
  const status = Number(stdout.slice(nl + 1));
  let body = stdout.slice(0, nl);
  try { body = JSON.parse(body); } catch { /* düz metin */ }
  return { status, body };
}

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

// Netlify yol deseni → Vercel (path-to-regexp) deseni
const desenBaslik = (p) => (p === '/*' ? '/(.*)' : p.replace(/\*/g, '(.*)'));
const desenKaynak = (p) => p.replace(/\/\*$/, '/:path*');
const desenHedef = (p) => p.replace(/:splat/g, ':path*');

/** _headers → [{ source, headers: [{ key, value }] }] */
export function basliklariCevir(text) {
  const out = [];
  let cur = null;
  for (const line of text.split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) { cur = { source: desenBaslik(line.trim()), headers: [] }; out.push(cur); continue; }
    const i = line.indexOf(':');
    if (cur && i > 0) cur.headers.push({ key: line.slice(0, i).trim(), value: line.slice(i + 1).trim() });
  }
  return out.filter((r) => r.headers.length);
}

/** _redirects → [{ source, destination, permanent }] */
export function yonlendirmeleriCevir(text) {
  const out = [];
  for (const line of text.split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const [from, to, code = '301'] = t.split(/\s+/);
    if (!from || !to) continue;
    const kalici = code.startsWith('301') || code.startsWith('308');
    // trailingSlash:true iken Vercel yolları sonda "/" ile eşler ve "/x/:path*" deseni "/x/" ile eşleşmez;
    // bu yüzden joker kurallar "/x/:path*/" biçiminde de eklenir.
    if (from.endsWith('/*')) out.push({ source: desenKaynak(from) + '/', destination: desenHedef(to), permanent: kalici });
    out.push({ source: desenKaynak(from), destination: desenHedef(to), permanent: kalici });
  }
  return out;
}

async function havuz(isler, n, fn) {
  let i = 0;
  const calisan = Array.from({ length: n }, async () => { while (i < isler.length) { const k = i++; await fn(isler[k], k); } });
  await Promise.all(calisan);
}

if (!existsSync(join(DIST, 'index.html'))) { console.error('dist/ bulunamadı: önce node src/build.mjs çalıştırın.'); process.exit(1); }

// 1) Kopya + noindex
const work = mkdtempSync(join(arg('--tmp', tmpdir()), 'vercel-'));
const site = join(work, 'site');
cpSync(DIST, site, { recursive: true });
const htmlCount = noindexYap(site);
// Paylaşım kartı görseli önizlemenin kendi adresinden okunsun (canlı sitedeki eski görsel yerine)
const ONIZLEME_URL = `https://${arg('--name', 'kombi724ankara-onizleme')}.vercel.app`;
(function ogDuzelt(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) { ogDuzelt(p); continue; }
    if (!n.endsWith('.html')) continue;
    const s = readFileSync(p, 'utf8');
    const t = s.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")https:\/\/kombi724ankara\.com\//g, `$1${ONIZLEME_URL}/`);
    if (t !== s) writeFileSync(p, t);
  }
})(site);

// 2) vercel.json
const headers = basliklariCevir(readFileSync(join(site, '_headers'), 'utf8'));
const redirects = yonlendirmeleriCevir(readFileSync(join(site, '_redirects'), 'utf8'));
rmSync(join(site, '_headers')); rmSync(join(site, '_redirects'));
const config = { trailingSlash: true, cleanUrls: false, headers, redirects };
writeFileSync(join(site, 'vercel.json'), JSON.stringify(config, null, 2) + '\n');

// 3) Dosya listesi
const files = walk(site).map((p) => {
  const buf = readFileSync(p);
  return { file: relative(site, p).split(sep).join('/'), sha: createHash('sha1').update(buf).digest('hex'), size: buf.length, path: p };
});
const toplam = files.reduce((n, f) => n + f.size, 0);
console.log(`Kopya hazır: ${htmlCount} sayfa noindex, ${headers.length} başlık kuralı, ${redirects.length} yönlendirme, ${files.length} dosya (${(toplam / 1048576).toFixed(1)} MB).`);

if (KURU) {
  console.log(`Kuru çalışma: yükleme yapılmadı. Klasör: ${site}`);
  process.exit(0);
}

// 4) Hesap ve dağıtım
// Kişisel anahtar /v2/user'dan, yalnızca bir hesaba (takıma) bağlı anahtar ise projenin kendisinden hesabı bulur.
const me = await api('GET', '/v2/user');
let teamId = me.status === 200 ? me.body.user?.defaultTeamId : undefined;
if (me.status !== 200) {
  const p = await api('GET', `/v9/projects/${encodeURIComponent(NAME)}`);
  if (p.status !== 200) { console.error('Vercel hesabına erişilemedi:', me.status, me.body, '/ proje:', p.status, p.body); process.exit(1); }
  teamId = p.body.accountId?.startsWith('team_') ? p.body.accountId : undefined;
}
const q = teamId ? `teamId=${encodeURIComponent(teamId)}` : '';
const deployBody = {
  name: NAME,
  target: 'production',
  files: files.map(({ file, sha, size }) => ({ file, sha, size })),
  projectSettings: { framework: null, buildCommand: null, installCommand: null, outputDirectory: null, devCommand: null },
};
const yeniDagitim = () => api('POST', `/v13/deployments?skipAutoDetectionConfirmation=1${q ? '&' + q : ''}`, { json: deployBody });

let d = await yeniDagitim();
if (d.status === 400 && d.body?.error?.code === 'missing_files') {
  const eksik = new Set(d.body.error.missing || []);
  const yukle = files.filter((f) => eksik.delete(f.sha));
  console.log(`Yüklenecek dosya: ${yukle.length}`);
  let biten = 0;
  await havuz(yukle, 8, async (f) => {
    for (let deneme = 1; ; deneme++) {
      const r = await api('POST', `/v2/files${q ? '?' + q : ''}`, { file: f.path, headers: [`x-vercel-digest: ${f.sha}`] });
      if (r.status < 300) break;
      if (deneme >= 4) throw new Error(`${f.file} yüklenemedi: ${r.status} ${JSON.stringify(r.body).slice(0, 400)}`);
      await new Promise((ok) => setTimeout(ok, 1000 * deneme));
    }
    if (++biten % 100 === 0) console.log(`  ${biten}/${yukle.length}`);
  });
  d = await yeniDagitim();
}
if (d.status >= 300) { console.error('Dağıtım başlatılamadı:', d.status, JSON.stringify(d.body).slice(0, 500)); process.exit(1); }

// 5) Hazır olmasını bekle
const id = d.body.id;
let dep = d.body;
for (let i = 0; i < 120 && !['READY', 'ERROR', 'CANCELED'].includes(dep.readyState); i++) {
  await new Promise((ok) => setTimeout(ok, 5000));
  dep = (await api('GET', `/v13/deployments/${id}${q ? '?' + q : ''}`)).body;
  if (i % 6 === 0) console.log(`Durum: ${dep.readyState}`);
}
rmSync(work, { recursive: true, force: true });
if (dep.readyState !== 'READY') { console.error('Dağıtım tamamlanamadı:', dep.readyState, dep.errorMessage || ''); process.exit(1); }

// 6) Vercel yeni projelerde "Vercel Authentication" korumasını açar; o zaman link yalnızca
// Vercel'e giriş yapmış hesap sahibine açılır. Bu yalnızca bir inceleme önizlemesi olduğu için
// bu projede kapatılır (sayfalar zaten noindex).
const proje = await api('GET', `/v9/projects/${encodeURIComponent(NAME)}${q ? '?' + q : ''}`);
if (proje.status === 200 && proje.body.ssoProtection) {
  const r = await api('PATCH', `/v9/projects/${encodeURIComponent(NAME)}${q ? '?' + q : ''}`, { json: { ssoProtection: null } });
  console.log(r.status < 300 ? 'Giriş koruması kapatıldı: link herkese açık (noindex).' : `Giriş koruması kapatılamadı: ${r.status}`);
}

const adresler = [...new Set([...(dep.alias || []), dep.url].filter(Boolean))].sort((a, b) => a.length - b.length);
const url = `https://${adresler[0]}`;
writeFileSync(STATE, JSON.stringify({ project: NAME, url, deployment: id, deployed_at: new Date(dep.ready || Date.now()).toISOString() }, null, 2) + '\n');
console.log(`Hazır: ${url}`);
if (adresler.length > 1) console.log(`Diğer adresler: ${adresler.slice(1).map((a) => 'https://' + a).join(' ')}`);
