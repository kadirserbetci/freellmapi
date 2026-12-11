// PDF'ten (yedek parça satıcısının servis derlemesi) çıkarılan model bazlı arıza kodu tabloları.
// Kaynak: scripts/model-tablolari.py → model-tablolari.json ve scripts/rehber-kodlari.py → rehber-kodlari.json.
// İşletme sahibi iki derlemeyi de doğrulanmış kabul etti (2026-12). Açıklamalı rehber önde, diğer derlemenin ek kodları arkada.
import { readFileSync } from 'node:fs';
import { CODES_ROOT } from '../../content/bilgi-merkezi.mjs';

const veri = JSON.parse(readFileSync(new URL('./model-tablolari.json', import.meta.url), 'utf8'));
// İkinci kaynak: kod + kısa anlam + olası nedenler (scripts/rehber-kodlari.py → rehber-kodlari.json)
const rehber = JSON.parse(readFileSync(new URL('./rehber-kodlari.json', import.meta.url), 'utf8'));
export const REHBER_TURLER = rehber.turler;
// İlk derlemede "Baretta" diye geçen marka Beretta'dır
for (const m of veri.modeller) if (m.markaSlug === 'baretta') { m.markaSlug = 'beretta'; m.marka = 'Beretta'; }
export const MODEL_KAYNAK_NOTU = 'Kodlar ve açıklamalar, ekiplerimizin sahada kullandığı servis arşivinden derlenmiştir. Kombinize kendiniz müdahale etmeyin; servis kaydı açın, ekibimiz gelsin, kombinize baksın.';

export const modelPath = (m) => `${CODES_ROOT}${m.markaSlug}/model/${m.slug}/`;
// PDF'te bazı kodlar hane hane ayrık yazılmış ("1 01" → "101")
const kodDuzelt = (m) => (m.tur === 'kod' ? m.satirlar.map((r) => (r[0] === '§' ? r : [String(r[0]).replace(/^(\d) ([0-9A-Z]\d)$/, '$1$2'), ...r.slice(1)])) : m.satirlar);
// PDF'te birden çok model aynı tabloyla verilmiş; her model ayrı sayfa alır ("toplu yapma").
const ELLE = {
  86: [['Econcept 50'], ['Econcept 51'], ['Econcept 101 A'], ['Energy Top']],
  87: [['Econcept 15 A-C'], ['Econcept 25 A-C'], ['Econcept 35 A-C']],
};
const trSlug = (t) => t.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ayir = (m) => {
  if (ELLE[m.sayfa]) return ELLE[m.sayfa].map(([ad, tip]) => ({ ad, tip }));
  if (!m.model.includes(',')) return [{ ad: m.model, tip: '' }];
  let govde = m.model, ortakTip = '';
  const son = govde.match(/^([^()]*)\(([^()]*)\)$/);
  if (son) { govde = son[1].trim(); ortakTip = son[2].trim(); }
  return govde.split(/,\s*/).map((x) => {
    const t = x.match(/^(.*?)\s*\(([^()]*)\)$/);
    return t ? { ad: t[1].trim(), tip: t[2].trim() } : { ad: x.trim(), tip: ortakTip };
  });
};
const _modeller = [];
const kullanilan = new Set();
for (const m of veri.modeller) {
  const parca = ayir(m);
  const grup = { kaynak: m.model, sayfa: m.sayfa, uyeler: [] };
  for (const { ad: ad0, tip } of parca) {
    const ad = ad0 === `${m.marka} (genel)` ? m.marka : ad0;
    let slug = parca.length > 1 || ELLE[m.sayfa] ? trSlug(ad) : m.slug;
    if (!slug || slug === 'kod') slug = `${trSlug(ad)}-model`;
    let s2 = slug, i = 2;
    while (kullanilan.has(`${m.markaSlug}/${s2}`)) s2 = `${slug}-${i++}`;
    kullanilan.add(`${m.markaSlug}/${s2}`);
    const x = { ...m, model: ad, tip, slug: s2, grup, satirlar: kodDuzelt(m) };
    x.path = modelPath(x);
    grup.uyeler.push(x);
    _modeller.push(x);
  }
}
// İki kaynağı birleştir: aynı markada adı eşleşen modelde açıklamalı tablo aynı sayfaya eklenir; eşleşmeyen model yeni sayfa alır.
const normAd = (t, marka) => t.toLocaleLowerCase('tr').replace(marka.toLocaleLowerCase('tr'), '').replace(/\b(baxi|brötje|brotje|logomax)\b/g, '').replace(/[^a-z0-9çğıöşü]/g, '');
const gorselListe = (r) => (r.gorseller || []).map((f, i) => ({ src: `/images/kodfoto/${f}`, w: r.gorselOlcu?.[i]?.[0] || 960, h: r.gorselOlcu?.[i]?.[1] || 720 }));
const ilkler = new Map(_modeller.map((m) => [`${m.markaSlug}/${normAd(m.model, m.marka)}`, m]));
for (const r of rehber.modeller) {
  const k = `${r.markaSlug}/${normAd(r.model, r.marka)}`;
  const var_ = ilkler.get(k);
  if (var_ && !var_.rehber) { var_.rehber = r.satirlar; var_.gorseller = gorselListe(r); continue; }
  let slug = trSlug(r.model) || 'genel';
  if (slug === 'kod') slug = 'kod-model';
  let s2 = slug, i = 2;
  while (kullanilan.has(`${r.markaSlug}/${s2}`)) s2 = `${slug}-${i++}`;
  kullanilan.add(`${r.markaSlug}/${s2}`);
  const x = { markaSlug: r.markaSlug, marka: r.marka, model: r.model, slug: s2, tip: '', tur: 'aciklama', basliklar: [], satirlar: [], rehber: r.satirlar, gorseller: gorselListe(r) };
  x.grup = { kaynak: r.model, uyeler: [x] };
  x.path = modelPath(x);
  _modeller.push(x);
}
// Birleşik kod listesi: rehber satırları + diğer derlemede olup rehberde olmayan kodlar (yalnızca kod tabloları)
const TUR_DESEN = [
  [/alev|ateşleme|iyon|gaz yok|yanma/, 'atesleme'], [/basınç|su yok|su eksik|sirkülasyon|dolaşım|susuz|pompa/, 'basinc'],
  [/aşırı ısı|aşırı sıcak|limit|emniyet termostat|yüksek sıcaklık|maksimum sıcaklık|stb/, 'isinma'],
  [/baca|atık gaz|fan|vantilatör|pr[oe]s[ae]stat|hava basınç|hava akış/, 'baca'], [/sensör|ntc|sonda/, 'sensor'],
  [/kart|eeprom|iletişim|yazılım|voltaj|gerilim|elektrik|röle|pcb|dahili/, 'elektronik'], [/normal çalışma|bekleme|stand-?by|bilgi/, 'bilgi'],
];
const turBul = (t) => (TUR_DESEN.find(([d]) => d.test(t.toLocaleLowerCase('tr'))) || [0, 'diger'])[1];
const kn = (k) => String(k).toLocaleUpperCase('tr').replace(/[^A-Z0-9ÇĞİÖŞÜ]/g, '');
for (const m of _modeller) {
  const liste = (m.rehber || []).map((r) => ({ ...r }));
  if (m.tur === 'kod' && m.satirlar.length) {
    const var_ = new Set(liste.map((r) => kn(r.kod)));
    const H = m.basliklar;
    let grupAd = '';
    for (const r of m.satirlar) {
      if (r[0] === '§') { grupAd = r[1]; continue; }
      const kod = String(r[0] ?? '').trim();
      if (!kod || kod === '—' || var_.has(kn(kod))) continue;
      var_.add(kn(kod));
      const v = (i) => String(r[i] ?? '').trim();
      const son = H.length - 1;
      const anlam = v(son) && v(son) !== '—' ? v(son) : '—';
      const ek = H.slice(1, son).map((h, j) => (v(j + 1) && v(j + 1) !== '—' ? `${h}: ${v(j + 1)}` : '')).filter(Boolean);
      if (grupAd) ek.unshift(grupAd);
      liste.push({ kod, anlam: anlam[0].toLocaleUpperCase('tr') + anlam.slice(1), aciklama: ek.length ? `${ek.join('. ')}.` : '', parca: [], tur: turBul(anlam), ek: true });
    }
  }
  m.kodlar = liste;
  m.gorseller ||= [];
}
export const modeller = _modeller;
for (const m of modeller) if (m.slug === 'kod') throw new Error(`Model adresi önizleme paketiyle çakışıyor: ${m.path}`);

const sira = new Map();
for (const m of modeller) {
  if (!sira.has(m.markaSlug)) sira.set(m.markaSlug, { slug: m.markaSlug, name: m.marka, modeller: [] });
  sira.get(m.markaSlug).modeller.push(m);
}
for (const b of sira.values()) b.modeller.sort((a, c) => a.model.localeCompare(c.model, 'tr', { numeric: true }));
export const modelMarkalari = [...sira.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr'));
export const modelMarkasi = Object.fromEntries(modelMarkalari.map((b) => [b.slug, b]));
