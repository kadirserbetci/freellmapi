#!/usr/bin/env node
// Netlify önizleme sitesi: dist/ klasörünün arama motorlarına kapalı (noindex) bir kopyasını
// kombi724ankara-onizleme.netlify.app adresine yükler. Canlı siteye (kombi724ankara.com) dokunmaz.
//
// Kullanım:
//   node src/build.mjs && node scripts/netlify-onizleme.mjs [--tmp <klasör>] [--name <site-adı>]
//
// Yetkilendirme: NETLIFY_AUTH_TOKEN ortam değişkeni varsa o kullanılır. Bulut oturumunda anahtar
// ağ vekili (proxy) tarafından eklenir; betik yalnızca yer tutucu bir değer gönderir. Anahtar
// hiçbir dosyaya yazılmaz. Site kimliği (gizli değildir) .netlify-onizleme.json dosyasında saklanır.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const STATE = join(ROOT, '.netlify-onizleme.json');
const API = 'https://api.netlify.com/api/v1';
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : d; };
const SITE_NAME = arg('--name', 'kombi724ankara-onizleme');
const TOKEN = process.env.NETLIFY_AUTH_TOKEN || 'proxy-injected';

function api(method, path, { json, file, contentType } = {}) {
  const args = ['-sS', '-X', method, '-H', `Authorization: Bearer ${TOKEN}`, '-w', '\n%{http_code}', `${API}${path}`];
  if (json) args.push('-H', 'Content-Type: application/json', '--data-binary', JSON.stringify(json));
  if (file) args.push('-H', `Content-Type: ${contentType}`, '--data-binary', `@${file}`, '--max-time', '900');
  const out = execFileSync('curl', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const nl = out.lastIndexOf('\n');
  const status = Number(out.slice(nl + 1));
  let body = out.slice(0, nl);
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

if (!existsSync(join(DIST, 'index.html'))) { console.error('dist/ bulunamadı: önce node src/build.mjs çalıştırın.'); process.exit(1); }

// 1) Kopya + arama motorlarına kapatma
const work = mkdtempSync(join(arg('--tmp', tmpdir()), 'onizleme-'));
const site = join(work, 'site');
cpSync(DIST, site, { recursive: true });
writeFileSync(join(site, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
const headers = readFileSync(join(site, '_headers'), 'utf8');
writeFileSync(join(site, '_headers'), `/*\n  X-Robots-Tag: noindex, nofollow\n\n${headers}`);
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
console.log(`Kopya hazır: ${htmlCount} sayfa noindex yapıldı.`);

// 2) Zip
const zip = join(work, 'site.zip');
execFileSync('zip', ['-qrX', zip, '.'], { cwd: site });
console.log(`Zip: ${(statSync(zip).size / 1048576).toFixed(1)} MB`);

// 3) Site (varsa yeniden kullan)
let state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : null;
if (state?.site_id) {
  const r = api('GET', `/sites/${state.site_id}`);
  if (r.status !== 200) { console.log(`Kayıtlı site bulunamadı (${r.status}); yeniden oluşturulacak.`); state = null; }
}
if (!state?.site_id) {
  let name = SITE_NAME;
  let r = api('POST', '/sites', { json: { name } });
  if (r.status === 422) { name = `${SITE_NAME}-${Math.random().toString(36).slice(2, 6)}`; r = api('POST', '/sites', { json: { name } }); }
  if (r.status >= 300) { console.error('Site oluşturulamadı:', r.status, r.body); process.exit(1); }
  state = { site_id: r.body.id, name: r.body.name, url: r.body.ssl_url || r.body.url, admin_url: r.body.admin_url };
  writeFileSync(STATE, JSON.stringify(state, null, 2) + '\n');
  console.log(`Site oluşturuldu: ${state.url}`);
}

// 4) Dağıtım
const d = api('POST', `/sites/${state.site_id}/deploys?title=${encodeURIComponent('Önizleme ' + new Date().toISOString().slice(0, 16))}`, { file: zip, contentType: 'application/zip' });
if (d.status >= 300) { console.error('Dağıtım başlatılamadı:', d.status, d.body); process.exit(1); }
const deployId = d.body.id;
let deploy = d.body;
for (let i = 0; i < 120 && !['ready', 'error'].includes(deploy.state); i++) {
  execFileSync('sleep', ['5']);
  deploy = api('GET', `/deploys/${deployId}`).body;
  if (i % 6 === 0) console.log(`Durum: ${deploy.state}`);
}
rmSync(work, { recursive: true, force: true });
if (deploy.state !== 'ready') { console.error('Dağıtım tamamlanamadı:', deploy.state, deploy.error_message || ''); process.exit(1); }
writeFileSync(STATE, JSON.stringify({ ...state, last_deploy: deployId, deployed_at: deploy.published_at || deploy.updated_at }, null, 2) + '\n');
console.log(`Hazır: ${state.url}`);
