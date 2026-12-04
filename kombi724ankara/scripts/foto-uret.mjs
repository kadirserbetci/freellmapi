#!/usr/bin/env node
// İçerik fotoğraflarını (content/foto-plani.mjs, 214 fotoğraf) yapay zekâ ile üretir ve sitedeki yerlerine bağlar.
//
// Sağlayıcılar (--saglayici):
//   sdapi          Kendi bilgisayarınızda açık model; ücretsiz ve sınırsız. Draw Things (Mac/iPad: HTTP API Server),
//                  Stable Diffusion WebUI Forge, SD.Next gibi /sdapi/v1/txt2img destekleyen her uygulama.
//                  --adres http://127.0.0.1:7860  --adim 8  --cfg 1   (Z-Image Turbo / FLUX schnell için uygun değerler)
//   openai-uyumlu  OpenAI uyumlu görsel uç noktası, ör. OmniRoute: --adres http://localhost:20128/v1 --model <görsel modeli>
//                  Anahtar gerekiyorsa OPENAI_API_KEY ortam değişkeni.
//   gemini         Google Gemini (GEMINI_API_KEY). --model gemini-2.5-flash-image (varsayılan)
//   cloudflare     Cloudflare Workers AI, günlük ücretsiz kotası var (kart istemez). Token ortamın ağ gizli anahtarı olarak
//                  (api.cloudflare.com) ya da CLOUDFLARE_API_TOKEN; hesap kimliği CLOUDFLARE_ACCOUNT_ID (yoksa token'dan bulunur).
//                  --model @cf/black-forest-labs/flux-2-klein-4b (varsayılan; 1008x672, günde ~100 fotoğraf ücretsiz)
//   pollinations   Pollinations (gen.pollinations.ai), ücretsiz hesapla sk_ anahtarı. --model tongyi-mai/z-image-turbo (varsayılan)
//
// Diğer seçenekler:
//   --sadece <metin>   kimliği bu metni içeren fotoğraflar (virgülle birden çok; ör. --sadece blog,petek)
//   --adet <n>         en fazla n fotoğraf üret (deneme için: --adet 3)
//   --yeniden <kimlik> var olan fotoğrafı yeniden üret (virgülle birden çok)
//   --bekle <ms>       istekler arası bekleme (varsayılan 0)
//   --deneme           istek atmadan listeyi göster
//   --kontrol          plandaki her sayfanın ve bölümün sitede (dist/) var olduğunu doğrula
//   --isleme           sonda görselleri işleme (python3 scripts/images.py --yeni) adımını atla
//   --aday <n>         her fotoğraf için n aday üret (src/images-src/ai/foto/.adaylar/<kimlik>--a<k>.jpg); siteye girmez.
//                      Adaylar incelenip en gerçekçisi seçilir:
//   --sec <kimlik:k,…> seçilen adayı asıl fotoğraf yapar ve kaydeder (ör. --sec bruler--gorevi:2,manometre--gorevi:1)
//
// Akış: üret → src/images-src/ai/foto/<kimlik>.<uzantı> → src/content/ai-gorseller.json kaydı
//       → python3 scripts/images.py --yeni (AVIF/WebP) → node src/build.mjs (fotoğraf ilgili bölüme yerleşir).
// Var olan fotoğraflar atlanır; yarıda kalırsa komutu yeniden çalıştırmanız yeterli. Anahtarlar hiçbir dosyaya yazılmaz.
import { execFile, spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { fotolar, fotoId, istemOlustur, NEGATIF } from '../content/foto-plani.mjs';

const pexec = promisify(execFile);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src/images-src/ai/foto');
const KAYIT = join(ROOT, 'src/content/ai-gorseller.json');
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i > -1 ? argv[i + 1] : d; };
const SAGLAYICI = opt('--saglayici', 'sdapi');
const VARSAYILAN_MODEL = { gemini: 'gemini-2.5-flash-image', cloudflare: '@cf/black-forest-labs/flux-2-klein-4b', pollinations: 'tongyi-mai/z-image-turbo' };
const MODEL = opt('--model', VARSAYILAN_MODEL[SAGLAYICI] || '');
const ADRES = opt('--adres', SAGLAYICI === 'openai-uyumlu' ? 'http://localhost:20128/v1' : 'http://127.0.0.1:7860').replace(/\/$/, '');
const SADECE = (opt('--sadece', '') || '').split(',').filter(Boolean);
const YENIDEN = new Set((opt('--yeniden', '') || '').split(',').filter(Boolean));
const ADET = Number(opt('--adet', 0)) || Infinity;
const BEKLE = Number(opt('--bekle', 0));
const ADAY = Math.max(1, Number(opt('--aday', 1)) || 1);
const ADAY_DIR = join(OUT, '.adaylar');
const uyku = (ms) => new Promise((r) => setTimeout(r, ms));

// --- Kontrol ----------------------------------------------------------------
if (argv.includes('--kontrol')) {
  let eksik = 0;
  for (const [yol, bolum] of fotolar) {
    const p = join(ROOT, 'dist', yol, 'index.html');
    const ok = existsSync(p) && new RegExp(`<h2[^>]*\\sid="${bolum}"`).test(readFileSync(p, 'utf8'));
    if (!ok) { eksik++; console.log(`Bulunamadı: ${yol}#${bolum}`); }
  }
  console.log(eksik ? `${eksik} hedef bulunamadı.` : `Tüm hedefler sitede var (${fotolar.length} fotoğraf).`);
  process.exit(eksik ? 1 : 0);
}

// --- HTTP (curl: bulut ortamındaki ağ vekiliyle de çalışır) ------------------
async function istek(url, { govde, form, dosyalar = {}, basliklar = [], ikili = false } = {}) {
  const args = ['-sS', '-w', '\n%{http_code}', '--max-time', '600', ...basliklar.flatMap((h) => ['-H', h])];
  if (govde !== undefined) args.push('-X', 'POST', '-H', 'Content-Type: application/json', '--data-binary', '@-');
  if (form) for (const [k, v] of Object.entries(form)) args.push('--form-string', `${k}=${v}`);
  for (const [k, yol] of Object.entries(dosyalar)) args.push('-F', `${k}=@${yol}`);
  args.push(url);
  const cocuk = pexec('curl', args, { encoding: 'buffer', maxBuffer: 256 * 1024 * 1024 });
  if (govde !== undefined) { cocuk.child.stdin.write(JSON.stringify(govde)); cocuk.child.stdin.end(); }
  const { stdout } = await cocuk;
  const nl = stdout.lastIndexOf(0x0a);
  const buf = stdout.subarray(0, nl);
  return { status: Number(stdout.subarray(nl + 1).toString()), text: ikili ? '' : buf.toString('utf8'), buf };
}
const json = (r) => { try { return JSON.parse(r.text); } catch { return null; } };
const hata = (r) => Object.assign(new Error(`HTTP ${r.status}: ${(json(r)?.error?.message || json(r)?.errors?.[0]?.message || r.text).toString().slice(0, 300)}`), { status: r.status });

async function indir(url) {
  const tmp = join(OUT, '.indirilen');
  await pexec('curl', ['-sSfL', '--max-time', '300', '-o', tmp, url]);
  return readFileSync(tmp);
}

// --- Sağlayıcılar -----------------------------------------------------------
const SAGLAYICILAR = {
  async sdapi(istem) {
    const r = await istek(`${ADRES}/sdapi/v1/txt2img`, {
      govde: { prompt: istem, negative_prompt: NEGATIF, width: Number(opt('--genislik', 1216)), height: Number(opt('--yukseklik', 832)), steps: Number(opt('--adim', 8)), cfg_scale: Number(opt('--cfg', 1)), seed: -1, ...(MODEL ? { override_settings: { sd_model_checkpoint: MODEL } } : {}) },
    });
    if (r.status !== 200) throw hata(r);
    const b64 = json(r)?.images?.[0];
    if (!b64) throw new Error('Yanıtta görsel yok.');
    return Buffer.from(b64, 'base64');
  },
  async 'openai-uyumlu'(istem) {
    if (!MODEL) throw new Error('--model gerekli (OmniRoute panelindeki görsel modelinin adı).');
    const key = process.env.OPENAI_API_KEY;
    const r = await istek(`${ADRES}/images/generations`, {
      govde: { model: MODEL, prompt: istem, n: 1, size: opt('--boyut', '1536x1024'), response_format: 'b64_json' },
      basliklar: key ? [`Authorization: Bearer ${key}`] : [],
    });
    if (r.status !== 200) throw hata(r);
    const d = json(r)?.data?.[0];
    if (d?.b64_json) return Buffer.from(d.b64_json, 'base64');
    if (d?.url) return indir(d.url);
    throw new Error('Yanıtta görsel yok.');
  },
  async gemini(istem) {
    const key = process.env.GEMINI_API_KEY || 'proxy-injected';
    const r = await istek(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      govde: { contents: [{ parts: [{ text: istem }] }], generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '3:2' } } },
      basliklar: [`x-goog-api-key: ${key}`],
    });
    if (r.status !== 200) throw hata(r);
    const part = json(r)?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
    if (!part) throw new Error('Yanıtta görsel yok (içerik filtresi olabilir).');
    return Buffer.from(part.inlineData.data, 'base64');
  },
  async cloudflare(istem, referans) {
    const yetki = [`Authorization: Bearer ${process.env.CLOUDFLARE_API_TOKEN || 'proxy-injected'}`];
    // Hesap kimliği verilmemişse token'ın erişebildiği ilk hesap kullanılır.
    cfHesap ||= process.env.CLOUDFLARE_ACCOUNT_ID || json(await istek('https://api.cloudflare.com/client/v4/accounts', { basliklar: yetki }))?.result?.[0]?.id;
    if (!cfHesap) throw Object.assign(new Error('Cloudflare hesabı bulunamadı (token geçersiz olabilir). CLOUDFLARE_ACCOUNT_ID verin.'), { status: 401 });
    const url = `https://api.cloudflare.com/client/v4/accounts/${cfHesap}/ai/run/${MODEL}`;
    const seed = String(Math.floor(Math.random() * 1e9));
    // FLUX.2 modelleri çok parçalı form ister; FLUX.1 schnell JSON.
    const r = MODEL.includes('flux-2')
      ? await istek(url, { basliklar: yetki, form: { prompt: istem, width: opt('--genislik', '1008'), height: opt('--yukseklik', '672'), seed }, dosyalar: referans ? { input_image_0: referans } : {} })
      : await istek(url, { basliklar: yetki, govde: { prompt: istem, steps: Number(opt('--adim', 8)), seed: Number(seed) } });
    if (r.status !== 200) {
      // Günlük ücretsiz kota (10.000 neuron) dolduysa yeniden denemenin anlamı yok: 00:00 UTC'de yenilenir.
      if (/4006|daily free allocation/i.test(r.text)) throw Object.assign(new Error('Cloudflare günlük ücretsiz kotası doldu (00:00 UTC\'de yenilenir).'), { status: 'KOTA' });
      throw hata(r);
    }
    const b64 = json(r)?.result?.image;
    if (!b64) throw new Error('Yanıtta görsel yok.');
    return Buffer.from(b64, 'base64');
  },
  // Pollinations (gen.pollinations.ai): ücretsiz hesapla verilen sk_ anahtarı; varsayılan model Z-Image Turbo.
  async pollinations(istem) {
    const q = new URLSearchParams({ model: MODEL, width: opt('--genislik', '1536'), height: opt('--yukseklik', '1024'), seed: String(Math.floor(Math.random() * 1e9)) });
    const r = await istek(`https://gen.pollinations.ai/image/${encodeURIComponent(istem)}?${q}`, {
      basliklar: [`Authorization: Bearer ${process.env.POLLINATIONS_API_KEY || 'proxy-injected'}`], ikili: true,
    });
    if (r.status !== 200) throw hata({ ...r, text: r.buf.toString('utf8', 0, 600) });
    return r.buf;
  },
};
let cfHesap = '';

// Referans görseli (işletmenin saha fotoğrafı) en fazla 512 piksele küçültülür; FLUX.2 girdi görseli sınırı.
const REF_DIR = join(OUT, '.referans');
function referansHazirla(ad) {
  const hedef = join(REF_DIR, ad);
  if (!existsSync(hedef)) {
    mkdirSync(REF_DIR, { recursive: true });
    const py = spawnSync('python3', ['-I', '-c', 'import sys;from PIL import Image;im=Image.open(sys.argv[1]).convert("RGB");im.thumbnail((512,512));im.save(sys.argv[2],quality=90)', join(ROOT, 'src/images-src', ad), hedef]);
    if (py.status !== 0) throw new Error(`Referans hazırlanamadı: ${ad}`);
  }
  return hedef;
}

const uzanti = (b) => (b[0] === 0x89 && b[1] === 0x50 ? 'png' : b[0] === 0xff && b[1] === 0xd8 ? 'jpg' : b.slice(8, 12).toString() === 'WEBP' ? 'webp' : null);
const mevcut = (id) => (existsSync(OUT) ? readdirSync(OUT).find((f) => f.replace(/\.(png|jpg|webp)$/, '') === id) : undefined);

function kaydet(id, dosya, [yol, bolum, , alt], referans) {
  const liste = JSON.parse(readFileSync(KAYIT, 'utf8'));
  const name = `foto-${id}`;
  const kayit = {
    name,
    src: `ai/foto/${dosya}`,
    title: alt,
    where: `${yol}#${bolum}`,
    tool: `Yapay zekâ ile üretildi (${SAGLAYICI}${MODEL ? ' · ' + MODEL : ''}${referans ? ' · örnek: işletmenin kendi saha fotoğrafı' : ''})`,
    widths: [560, 960],
    targets: [`foto:${yol}#${bolum}`],
  };
  const i = liste.findIndex((g) => g.name === name);
  if (i > -1) liste[i] = kayit; else liste.push(kayit);
  writeFileSync(KAYIT, JSON.stringify(liste, null, 1) + '\n');
}

// --- Ana akış ---------------------------------------------------------------
const uret = SAGLAYICILAR[SAGLAYICI];
if (!uret) { console.error(`Bilinmeyen sağlayıcı: ${SAGLAYICI}. Seçenekler: ${Object.keys(SAGLAYICILAR).join(', ')}`); process.exit(1); }
const adaySayisi = (id) => (existsSync(ADAY_DIR) ? readdirSync(ADAY_DIR).filter((d) => d.startsWith(`${id}--a`)).length : 0);
// Seçim: --sec kimlik:k → aday asıl fotoğraf olur
if (argv.includes('--sec')) {
  let n = 0;
  for (const parca of opt('--sec', '').split(',').filter(Boolean)) {
    const [id, k] = parca.split(':');
    const sira = fotolar.findIndex((f) => fotoId(f) === id);
    const aday = existsSync(ADAY_DIR) && readdirSync(ADAY_DIR).find((d) => d.replace(/\.(png|jpg|webp)$/, '') === `${id}--a${k}`);
    if (sira < 0 || !aday) { console.log(`Bulunamadı: ${parca}`); continue; }
    const eski = mevcut(id);
    if (eski) unlinkSync(join(OUT, eski));
    const dosya = `${id}${aday.slice(aday.lastIndexOf('.'))}`;
    copyFileSync(join(ADAY_DIR, aday), join(OUT, dosya));
    const { referans } = istemOlustur(fotolar[sira], sira);
    kaydet(id, dosya, fotolar[sira], Boolean(referans) && SAGLAYICI === 'cloudflare');
    n++;
  }
  console.log(`${n} aday seçildi.`);
  process.exit(0);
}
const liste = fotolar
  .map((f, sira) => ({ f, id: fotoId(f), sira }))
  .filter(({ id, f }) => !SADECE.length || SADECE.some((s) => id.includes(s) || f[0].includes(s)))
  .filter(({ id }) => YENIDEN.has(id) || (!mevcut(id) && (ADAY === 1 || adaySayisi(id) < ADAY)))
  .slice(0, ADET);

console.log(`${fotolar.length} fotoğraflık plan · üretilecek: ${liste.length} · sağlayıcı: ${SAGLAYICI}${MODEL ? ' (' + MODEL + ')' : ''}`);
if (argv.includes('--deneme')) { for (const { id, f } of liste) console.log(`  ${id}  →  ${f[0]}#${f[1]}`); process.exit(0); }
mkdirSync(OUT, { recursive: true });

let tamam = 0, basarisiz = 0, kotaDoldu = false;
for (const [n, { f, id, sira }] of liste.entries()) {
  const { istem, referans } = istemOlustur(f, sira);
  for (let k = ADAY > 1 && !YENIDEN.has(id) ? adaySayisi(id) + 1 : 1; k <= ADAY && !kotaDoldu; k++)
  for (let deneme = 1; ; deneme++) {
    try {
      const refKullan = referans && SAGLAYICI === 'cloudflare' && MODEL.includes('flux-2');
      const buf = await uret(istem, refKullan ? referansHazirla(referans) : null);
      const ext = uzanti(buf);
      if (!ext) throw new Error('Gelen dosya görsel değil.');
      if (ADAY > 1) {
        mkdirSync(ADAY_DIR, { recursive: true });
        writeFileSync(join(ADAY_DIR, `${id}--a${k}.${ext}`), buf);
        console.log(`[${n + 1}/${liste.length}] ✓ ${id} aday ${k}/${ADAY} (${Math.round(buf.length / 1024)} KB)`);
        if (k === ADAY) tamam++;
        break;
      }
      const dosya = `${id}.${ext}`;
      writeFileSync(join(OUT, dosya), buf);
      kaydet(id, dosya, f, refKullan);
      tamam++;
      console.log(`[${n + 1}/${liste.length}] ✓ ${id} (${Math.round(buf.length / 1024)} KB)`);
      break;
    } catch (e) {
      if (e.status === 'KOTA') { console.log(`\n${e.message} Bugünlük ${tamam} fotoğraf üretildi; kalanlar için komutu yarın yeniden çalıştırın.`); kotaDoldu = true; break; }
      const tekrar = deneme < 4 && (!e.status || e.status === 429 || e.status >= 500);
      if (!tekrar) { basarisiz++; console.log(`[${n + 1}/${liste.length}] ✗ ${id}: ${e.message}`); if (e.status === 401 || e.status === 403) process.exit(1); break; }
      await uyku(e.status === 429 ? 20000 * deneme : 3000 * deneme);
    }
  }
  if (kotaDoldu) break;
  if (BEKLE) await uyku(BEKLE);
}
console.log(`\nBitti: ${tamam} yeni fotoğraf${basarisiz ? `, ${basarisiz} başarısız (komutu yeniden çalıştırın)` : ''}.`);

if (ADAY > 1) { console.log(`Adaylar: ${ADAY_DIR}  → inceleyip seçin: --sec kimlik:k,…`); process.exit(0); }
if (tamam && !argv.includes('--isleme')) {
  console.log('Görseller işleniyor (AVIF/WebP)…');
  const py = spawnSync(process.platform === 'win32' ? 'python' : 'python3', [join(ROOT, 'scripts/images.py'), '--yeni'], { stdio: 'inherit', cwd: ROOT });
  if (py.status !== 0) console.log('İşleme adımı çalışmadı. Elle: python3 scripts/images.py --yeni');
}
if (tamam) console.log('Siteyi derleyin: node src/build.mjs  (fotoğraflar ilgili bölümlere yerleşir)');
