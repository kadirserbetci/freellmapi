#!/usr/bin/env node
// Google Gemini ile site görsellerini üretir (bağımlılık yok, Node 18+).
//
//   macOS / Linux:   export GEMINI_API_KEY=...   &&  node scripts/gorsel-uret.mjs
//   Windows:         $env:GEMINI_API_KEY="..."; node scripts\gorsel-uret.mjs
//
// Seçenekler:
//   --sadece hero,kombi-parcalari   yalnızca bu klasörlerdeki görseller
//   --model gemini-2.5-flash-image  (varsayılan) veya imagen-4.0-generate-001
//   --saglayici openai              ChatGPT/OpenAI ile üretir (gpt-image-1, OPENAI_API_KEY)
//   --yeniden hero/ankara-kombi-servisi   var olan dosyayı yeniden üretir (virgülle birden çok)
//   --deneme                        istek atmadan listeyi gösterir
//
// Liste: content/gorsel-plani.json · Çıktı: src/images-src/ai/<klasör>/<ad>.png
// Var olan dosyalar atlanır; iş yarıda kalırsa komutu yeniden çalıştırmanız yeterlidir.
// API anahtarı hiçbir yere yazılmaz ve depoya eklenmez.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/images-src/ai');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i > -1 ? args[i + 1] : null; };
const PROVIDER = opt('--saglayici') || 'gemini';
const MODEL = opt('--model') || (PROVIDER === 'openai' ? 'gpt-image-1' : 'gemini-2.5-flash-image');
const ONLY = (opt('--sadece') || '').split(',').filter(Boolean);
const AGAIN = (opt('--yeniden') || '').split(',').filter(Boolean);
const DRY = args.includes('--deneme');
const KEY = (PROVIDER === 'openai' ? process.env.OPENAI_API_KEY : process.env.GEMINI_API_KEY) || '';
const API = 'https://generativelanguage.googleapis.com/v1beta/models';

const plan = JSON.parse(readFileSync(join(ROOT, 'content/gorsel-plani.json'), 'utf8'));
const list = plan.gorseller.filter((g) => !ONLY.length || ONLY.includes(g.dosya.split('/')[0]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function help(status, body) {
  console.error(`\nGemini isteği reddetti (HTTP ${status}).`);
  if (status === 401 || status === 403) {
    console.error(PROVIDER === 'openai' ? '- API anahtarını kontrol edin: platform.openai.com/api-keys (ChatGPT aboneliğinden ayrıdır)' : '- API anahtarını kontrol edin: aistudio.google.com/apikey');
    console.error('- Bilgisayarınızda: GEMINI_API_KEY ortam değişkenini ayarlayın (yukarıdaki örneklere bakın).');
    console.error('- Görsel modelleri için Google hesabında faturalandırmanın açık olması gerekebilir.');
  } else if (status === 429) {
    console.error('- Kota doldu. Bir süre bekleyip komutu yeniden çalıştırın; üretilen görseller atlanır.');
  }
  const msg = (() => { try { return JSON.parse(body).error.message; } catch { return String(body).slice(0, 300); } })();
  if (msg) console.error('- Gemini mesajı: ' + msg);
}

async function generateOpenAI(prompt) {
  // Anahtar yoksa (bulut ortamı) ağ vekili Authorization başlığını kendi ekler
  const headers = { 'content-type': 'application/json', authorization: `Bearer ${KEY || 'proxy-injected'}` };
  const body = { model: MODEL, prompt, n: 1, size: '1536x1024', quality: 'high' };
  for (let attempt = 1; ; attempt++) {
    const res = await fetch('https://api.openai.com/v1/images/generations', { method: 'POST', headers, body: JSON.stringify(body) });
    const text = await res.text();
    if (res.ok) {
      const b64 = JSON.parse(text).data?.[0]?.b64_json;
      if (!b64) throw Object.assign(new Error('Yanıtta görsel yok.'), { status: 200 });
      return Buffer.from(b64, 'base64');
    }
    if ((res.status === 429 || res.status >= 500) && attempt < 4) { await sleep(5000 * attempt * attempt); continue; }
    throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status, body: text });
  }
}

async function generate(prompt) {
  if (PROVIDER === 'openai') return generateOpenAI(prompt);
  const headers = { 'content-type': 'application/json' };
  if (KEY) headers['x-goog-api-key'] = KEY; // anahtar yoksa (bulut ortamı) ağ vekili ekler
  const imagen = MODEL.startsWith('imagen');
  const url = `${API}/${MODEL}:${imagen ? 'predict' : 'generateContent'}`;
  const body = imagen
    ? { instances: [{ prompt }], parameters: { sampleCount: 1, aspectRatio: '16:9' } }
    : { contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '16:9' } } };
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
    const text = await res.text();
    if (res.ok) {
      const json = JSON.parse(text);
      const b64 = imagen
        ? json.predictions?.[0]?.bytesBase64Encoded
        : json.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData?.data;
      if (!b64) throw Object.assign(new Error('Yanıtta görsel yok (güvenlik filtresi veya model hatası).'), { status: 200 });
      return Buffer.from(b64, 'base64');
    }
    if ((res.status === 429 || res.status >= 500) && attempt < 4) { await sleep(5000 * attempt * attempt); continue; }
    throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status, body: text });
  }
}

const done = [], skipped = [], failed = [];
console.log(`${list.length} görsel · ${PROVIDER} · model: ${MODEL}${DRY ? ' · deneme (istek atılmaz)' : ''}\n`);
for (const g of list) {
  const file = join(OUT, g.dosya + '.png');
  if (existsSync(file) && !AGAIN.includes(g.dosya)) { skipped.push(g.dosya); continue; }
  if (DRY) { console.log(`  ${String(g.no).padStart(2)}  ${g.dosya}.png  (${g.kullanim})`); continue; }
  process.stdout.write(`  ${String(g.no).padStart(2)}  ${g.dosya} … `);
  try {
    const img = await generate(`${g.istem}\n\n${plan.ortak}`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, img);
    done.push(g.dosya);
    console.log(`tamam (${Math.round(img.length / 1024)} KB)`);
  } catch (e) {
    console.log('hata');
    failed.push(g.dosya);
    if (e.status === 401 || e.status === 403 || e.status === 429) { help(e.status, e.body); break; }
    console.error('     ' + e.message);
  }
  await sleep(2000);
}
console.log(`\nÜretilen: ${done.length} · zaten var: ${skipped.length} · hata: ${failed.length}`);
if (failed.length) console.log('Hata verenler: ' + failed.join(', ') + '\nKomutu yeniden çalıştırmanız yeterli.');
if (done.length) console.log('\nGörselleri kontrol edin: yazı, logo, bozuk el varsa --yeniden <dosya> ile yeniden üretin.\nSonra: git add src/images-src/ai && git commit -m "AI görselleri" && git push');
process.exit(failed.length && !done.length && !DRY ? 1 : 0);
