// Netlify fonksiyonu birim testleri: node tests/function.test.mjs
import assert from 'node:assert/strict';

process.env.URL = 'https://kombi724ankara.com';

const { default: handler } = await import('../netlify/functions/servis-kaydi.mjs');

const valid = {
  'form-name': 'servis-kaydi',
  'bot-field': '',
  baslangic: String(Date.now() - 60000),
  ad: 'Ayşe Yılmaz',
  telefon: '0532 111 22 33',
  iletisim_tercihi: 'Telefonla arayın',
  ilce: 'Keçiören',
  mahalle: 'Etlik',
  hizmet: 'Kombi Bakımı',
  marka: 'Vaillant',
  model: '',
  aciklama: 'Yıllık bakım zamanı geldi, kombi sesli çalışıyor.',
  kvkk_onay: 'Okudum, kabul ediyorum',
  sayfa: '/',
};
let ipCounter = 0;
const call = (fields, { origin = 'https://kombi724ankara.com', ip, method = 'POST' } = {}) =>
  handler(
    new Request('https://kombi724ankara.com/api/servis-kaydi', {
      method,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', ...(origin ? { Origin: origin } : {}) },
      body: method === 'POST' ? new URLSearchParams(fields).toString() : undefined,
    }),
    { ip: ip || `10.0.0.${++ipCounter}` }
  );

let passed = 0;
const test = async (name, fn) => { await fn(); passed++; console.log('  ✓', name); };

await test('geçerli talep kabul edilir', async () => {
  const r = await call(valid);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, telefon: '0532 111 22 33' });
});

await test('telefon farklı biçimlerde normalize edilir', async () => {
  for (const t of ['5321112233', '+90 532 111 22 33', '(0532) 111-22-33', '0312 123 45 67']) {
    const r = await call({ ...valid, telefon: t });
    assert.equal(r.status, 200, t);
    assert.match((await r.json()).telefon, /^0\d{3} \d{3} \d{2} \d{2}$/);
  }
});

await test('eksik veya geçersiz alanlar 422 döner', async () => {
  const r = await call({ ...valid, ad: 'A', telefon: '123', ilce: 'İstanbul', hizmet: 'Buzdolabı tamiri', aciklama: 'kısa', kvkk_onay: '' });
  assert.equal(r.status, 422);
  const j = await r.json();
  for (const k of ['ad', 'telefon', 'ilce', 'hizmet', 'aciklama', 'kvkk_onay']) assert.ok(j.errors[k], k);
});

await test('yalnızca etiketten oluşan açıklama reddedilir', async () => {
  const r = await call({ ...valid, aciklama: '<><><><><><>' });
  assert.equal(r.status, 422);
});

await test('bal küpü dolu ise sessizce kabul edilir ama kaydettirilmez', async () => {
  const r = await call({ ...valid, 'bot-field': 'http://spam' });
  assert.equal(r.status, 200);
  assert.equal((await r.json()).skip, true);
});

await test('3 saniyeden kısa sürede doldurulan form kaydettirilmez', async () => {
  const r = await call({ ...valid, baslangic: String(Date.now() - 500) });
  assert.equal((await r.json()).skip, true);
});

await test('başka bir siteden gelen istek reddedilir', async () => {
  const r = await call(valid, { origin: 'https://kotu-site.example' });
  assert.equal(r.status, 403);
});

await test('aynı IP’den çok sık gönderim 429 döner', async () => {
  let last;
  for (let i = 0; i < 7; i++) last = await call(valid, { ip: '10.9.9.9' });
  assert.equal(last.status, 429);
});

await test('GET isteği 405 döner', async () => {
  const r = await call(valid, { method: 'GET' });
  assert.equal(r.status, 405);
});

console.log(`Fonksiyon testleri: ${passed} test başarılı.`);
