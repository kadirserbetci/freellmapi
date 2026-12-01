// Servis kaydı doğrulama uç noktası (Netlify Functions v2) — POST /api/servis-kaydi
//
// 1. Kaynak (Origin) kontrolü, gönderim sıklığı sınırı, bal küpü (honeypot) ve doldurma süresi kontrolü
// 2. Sunucu tarafında alan doğrulaması (izinli ilçe, hizmet ve marka listeleri dahil)
//
// Doğrulama geçerse { ok: true } döner; site betiği talebi ardından ziyaretçinin tarayıcısından
// Netlify Forms'a ("servis-kaydi") gönderir. Kaydın tarayıcıdan gitmesi bilinçli bir tercihtir:
// Netlify'ın spam filtresi gerçek ziyaretçinin IP adresini görür; tüm talepler tek bir sunucu
// IP'sinden gelseydi gerçek talepler spam klasörüne düşüp e-posta bildirimi gönderilmeyebilirdi.
// Kayıtlar Netlify panelinde saklanır ve Netlify'ın e-posta bildirimi kullanılır; gizli anahtar gerekmez.
//
// Fonksiyon dağıtılmamışsa veya beklenmedik bir hata verirse site betiği talebi yine Netlify Forms'a
// gönderir; böylece hiçbir müşteri talebi kaybolmaz.

const ALLOWED_HOSTS = ['kombi724ankara.com', 'www.kombi724ankara.com'];
const DISTRICTS = ['Çankaya', 'Keçiören', 'Yenimahalle', 'Etimesgut', 'Mamak', 'Sincan', 'Altındağ', 'Pursaklar', 'Gölbaşı'];
const SERVICES = [
  'Kombi Arıza Tamiri', 'Kombi Bakımı', 'Kombi Genel Kontrolü', 'Kombi Su Kaçağı', 'Kombi Isınma Problemi', 'Kombi Sıcak Su Problemi',
  'Kombi Basınç Problemi', 'Petek Temizliği', 'Kombi Revizyonu', 'Parça Değişimi', 'Acil Kombi Arızası', 'Diğer Kombi Teknik Servis Talebi',
];
const BRANDS = ['DemirDöküm', 'Vaillant', 'Baymak', 'Bosch', 'Buderus', 'E.C.A.', 'Viessmann', 'Ariston', 'Airfel', 'Protherm', 'Ferroli', 'Alarko', 'Daikin', 'Diğer marka', 'Bilmiyorum'];
const PREFS = ['Telefonla arayın', 'WhatsApp’tan yazın', 'Fark etmez'];

// Basit, örnek başına bellek içi sınır (Netlify örnekleri kısa ömürlüdür; ek koruma olarak
// Netlify Forms'un kendi spam filtresi de devrededir).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

const clean = (v, max) =>
  String(v ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, max);

const normalizePhone = (raw) => {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('90')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return d;
};

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

export default async (req, context) => {
  if (req.method !== 'POST') return json(405, { ok: false, error: 'method' });

  const origin = req.headers.get('origin');
  if (origin) {
    let host = '';
    try { host = new URL(origin).hostname; } catch {}
    const siteHost = (() => { try { return new URL(process.env.URL || '').hostname; } catch { return ''; } })();
    const ok = ALLOWED_HOSTS.includes(host) || host === siteHost || host.endsWith('--' + siteHost) || host.endsWith('.netlify.app');
    if (!ok) return json(403, { ok: false, error: 'origin' });
  }

  const ip = context?.ip || req.headers.get('x-nf-client-connection-ip') || 'unknown';
  if (rateLimited(ip)) return json(429, { ok: false, error: 'rate' });

  const len = Number(req.headers.get('content-length') || 0);
  if (len > 8000) return json(413, { ok: false, error: 'size' });

  let form;
  try {
    form = new URLSearchParams(await req.text());
  } catch {
    return json(400, { ok: false, error: 'body' });
  }

  // Bal küpü dolu ya da form 3 saniyeden kısa sürede doldurulduysa sessizce "kabul et" ama kaydettirme (bota bilgi verme).
  const started = Number(form.get('baslangic') || 0);
  if (form.get('bot-field') || (started && Date.now() - started < 3000)) return json(200, { ok: true, skip: true });

  const d = {
    ad: clean(form.get('ad'), 80),
    telefon: clean(form.get('telefon'), 20),
    iletisim_tercihi: clean(form.get('iletisim_tercihi'), 40),
    ilce: clean(form.get('ilce'), 40),
    mahalle: clean(form.get('mahalle'), 80),
    hizmet: clean(form.get('hizmet'), 60),
    marka: clean(form.get('marka'), 40),
    model: clean(form.get('model'), 60),
    aciklama: clean(form.get('aciklama'), 1000),
    kvkk_onay: clean(form.get('kvkk_onay'), 40),
    sayfa: clean(form.get('sayfa'), 120),
  };

  const errors = {};
  if (d.ad.length < 3 || !/\s/.test(d.ad)) errors.ad = 'Ad ve soyad gerekli.';
  const phone = normalizePhone(d.telefon);
  if (phone.length !== 10 || !/^[2-5]/.test(phone)) errors.telefon = 'Geçerli bir telefon numarası gerekli.';
  if (!PREFS.includes(d.iletisim_tercihi)) errors.iletisim_tercihi = 'Geçerli bir iletişim tercihi seçin.';
  if (!DISTRICTS.includes(d.ilce)) errors.ilce = 'Hizmet bölgesindeki bir ilçe seçin.';
  if (d.mahalle.length < 2) errors.mahalle = 'Mahalle gerekli.';
  if (!SERVICES.includes(d.hizmet)) errors.hizmet = 'Geçerli bir hizmet türü seçin.';
  if (!BRANDS.includes(d.marka)) errors.marka = 'Geçerli bir marka seçin.';
  if (d.aciklama.length < 10) errors.aciklama = 'Açıklama en az 10 karakter olmalı.';
  if (!d.kvkk_onay) errors.kvkk_onay = 'Aydınlatma metni onayı gerekli.';
  if (Object.keys(errors).length) return json(422, { ok: false, errors });

  d.telefon = `0${phone.slice(0, 3)} ${phone.slice(3, 6)} ${phone.slice(6, 8)} ${phone.slice(8)}`;
  return json(200, { ok: true, telefon: d.telefon });
};

export const config = { path: '/api/servis-kaydi' };
