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

export const SOFBEN_ROOT = '/sofben-hata-kodlari/';
export const modelPath = (m) => (m.sofben ? (m.sofbenTek ? `${SOFBEN_ROOT}${m.markaSlug}/` : `${SOFBEN_ROOT}${m.markaSlug}/${m.slug}/`) : `${CODES_ROOT}${m.markaSlug}/model/${m.slug}/`);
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
    const x = { ...m, model: ad, tip, slug: s2, grup, satirlar: kodDuzelt(m), ...(/şofben/i.test(ad) ? { sofben: true } : {}) };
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
  const var_ = r.sofben ? null : ilkler.get(k);
  if (var_ && !var_.rehber) { var_.rehber = r.satirlar; var_.gorseller = gorselListe(r); continue; }
  let slug = trSlug(r.model) || 'genel';
  if (slug === 'kod') slug = 'kod-model';
  let s2 = slug, i = 2;
  const on = r.sofben ? 'sofben:' : '';
  while (kullanilan.has(`${on}${r.markaSlug}/${s2}`)) s2 = `${slug}-${i++}`;
  kullanilan.add(`${on}${r.markaSlug}/${s2}`);
  const x = { markaSlug: r.markaSlug, marka: r.marka, model: r.model, slug: s2, tip: '', tur: 'aciklama', basliklar: [], satirlar: [], rehber: r.satirlar, gorseller: gorselListe(r), ...(r.sofben ? { sofben: true } : {}) };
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
// Açıklamayı "ne anlama gelir" ve "nasıl düzeltilir" cümlelerine ayır. Rehberde karşılığı olmayan kısım,
// kodun türüne göre yazılmış genel açıklamayla tamamlanır (genel: true; sayfada ayrıca belirtilir).
const COZUM_DESEN = /(m[ae]l[iı](sin[iı]z)?\b|meniz|manız|\b(resetle|reset at|kontrol ed|emin olun|bas[ıi]n|basma|basıp|kapat|çevir|deneyin|açın|açık bırak|temizle|değiştir|bekleyin|aray|başvur|servis kaydı|yapılmal|yaptır)|gerek(ir|mektedir|ebilir)|tavsiye|önerilir)/i;
const GENEL = {
  atesleme: ['Kombi brülörde alevi algılayamadığında ya da ateşleme başarısız olduğunda bu kodu verir. Gaz beslemesi, ateşleme ve iyonizasyon elektrotları, gaz valfi veya elektronik kart kaynaklı olabilir.', 'Ana gaz vanasının açık olduğundan ve evdeki ocağın yandığından emin olun. Kombiyi bir kez resetleyin. Kod yeniden gelirse elektrot, gaz valfi ve kartın ölçümle kontrol edilmesi gerekir; servis kaydı açın.'],
  basinc: ['Tesisattaki su basıncı ya da su dolaşımıyla ilgili bir sorunu gösterir. Basıncın düşmesi, pompa, akış sensörü veya tıkalı tesisat ve filtre bu koda yol açabilir.', 'Manometreye bakın; kombi soğukken basınç 1 ile 1,5 bar arasında olmalıdır. Düşükse kombinin altındaki doldurma musluğundan 1,5 bara kadar su basın ve musluğu mutlaka kapatın. Basınç sık düşüyorsa tesisatta kaçak olabilir; servis kaydı açın.'],
  isinma: ['Kombi suyu güvenlik sınırının üzerine çıktığında limit termostat ya da sıcaklık sensörü cihazı durdurur. Su dolaşımının zayıflaması, kapalı vanalar, pompa veya eşanjör tıkanıklığı neden olabilir.', 'Petek ve tesisat vanalarının açık olduğunu kontrol edin, kombinin soğumasını bekleyip bir kez resetleyin. Kod tekrar ederse pompa, eşanjör ve sensörlerin kontrol edilmesi gerekir; servis kaydı açın.'],
  baca: ['Atık gazın dışarı atılmasıyla ilgili bir sorunu gösterir. Fan, hava presostatı, baca bağlantısı ya da tıkalı baca bu koda yol açabilir.', 'Dışarıdaki baca çıkışının kapanmadığını, buz ya da engel olmadığını gözle kontrol edin ve kombiyi bir kez resetleyin. Baca ve fana kendiniz müdahale etmeyin; kod tekrar ederse servis kaydı açın.'],
  sensor: ['Sıcaklık sensörlerinden (NTC) birinin arızalandığını, kablosunun koptuğunu ya da kısa devre yaptığını gösterir.', 'Kombiyi kapatıp açarak bir kez resetleyin. Kod sürüyorsa sensör ve kablosunun ölçülerek kontrol edilmesi, gerekirse sensörün değiştirilmesi gerekir; servis kaydı açın.'],
  elektronik: ['Elektronik kart, besleme gerilimi ya da kartlar arası iletişimle ilgili bir sorunu gösterir.', 'Kombinin elektriğini 1-2 dakika kesip yeniden verin; prizin ve topraklamanın sağlam olduğundan emin olun. Kod tekrar ederse kartın ölçümle kontrol edilmesi gerekir; servis kaydı açın.'],
  bilgi: ['Bu kod bir arıza değildir; kombinin o anki çalışma durumunu bildirir.', 'Genellikle müdahale gerekmez; durum kendiliğinden sona erer. Kod uzun süre ekranda kalırsa servis kaydı açın.'],
  diger: ['Kodun anlamı yukarıda yazıldığı gibidir; kesin nedeni cihaz üzerinde ölçümle belirlenir.', 'Kombiyi bir kez resetleyin. Kod yeniden gelirse kombinize kendiniz müdahale etmeyin; servis kaydı açın, ekibimiz gelsin, kombinize baksın.'],
};
const TR_BUYUK = (c) => (c === 'i' ? 'İ' : c === 'ı' ? 'I' : c.toLocaleUpperCase('tr'));
const metinDuzelt = (t) => String(t || '').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').replace(/\s+([.,;:!?])/g, '$1').replace(/([.!?])\s+([a-zçğıöşü])/g, (x, n, c) => `${n} ${TR_BUYUK(c)}`).replace(/^([a-zçğıöşü])/, (c) => TR_BUYUK(c)).replace(/\s{2,}/g, ' ').trim();
const aciklamaAyir = (r) => {
  const cumleler = metinDuzelt(r.aciklama).split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter(Boolean);
  const cozum = [], ne = [];
  for (const c of cumleler) (r.ek ? ne : COZUM_DESEN.test(c) ? cozum : ne).push(c);
  const bilgi = /arıza (durumu )?değil|normal çalışma|uyarı değil/i.test(`${r.anlam} ${ne.join(' ')}`);
  const g = bilgi ? GENEL.bilgi : GENEL[r.tur] || GENEL.diger;
  return { ne: ne.join(' ') || g[0], neGenel: !ne.length, cozum: cozum.join(' ') || g[1], cozumGenel: !cozum.length };
};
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
  for (const r of liste) Object.assign(r, aciklamaAyir(r));
  m.kodlar = liste;
  m.gorseller ||= [];
}
// PDF1 şofben modelleri: adres şofben bölümüne taşınır
for (const m of _modeller) if (m.sofben) { if (m.model === 'Şofben') m.model = m.marka; else m.model = m.model.replace(/\s*şofben$/i, '') || m.marka; m.path = modelPath(m); }
export const sofbenModeller = _modeller.filter((m) => m.sofben);
export const modeller = _modeller.filter((m) => !m.sofben);
for (const m of modeller) if (m.slug === 'kod') throw new Error(`Model adresi önizleme paketiyle çakışıyor: ${m.path}`);

const markalaraGore = (liste) => {
  const sira = new Map();
  for (const m of liste) {
    if (!sira.has(m.markaSlug)) sira.set(m.markaSlug, { slug: m.markaSlug, name: m.marka, modeller: [] });
    sira.get(m.markaSlug).modeller.push(m);
  }
  for (const b of sira.values()) b.modeller.sort((a, c) => a.model.localeCompare(c.model, 'tr', { numeric: true }));
  return [...sira.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr'));
};
export const sofbenMarkalari = markalaraGore(sofbenModeller);
// Tek modelli şofben markasında model sayfası marka adresinde açılır; çok modellide marka adı taşıyan model "genel" olur
for (const b of sofbenMarkalari) for (const m of b.modeller) {
  m.slug = m.slug.replace(/-sofben$/, '');
  if (b.modeller.length === 1) m.sofbenTek = true;
  else if (m.model === m.marka || m.slug === 'sofben') m.slug = 'genel';
  m.path = modelPath(m);
}
export const sofbenMarkasi = Object.fromEntries(sofbenMarkalari.map((b) => [b.slug, b]));
const sira = new Map();
for (const m of modeller) {
  if (!sira.has(m.markaSlug)) sira.set(m.markaSlug, { slug: m.markaSlug, name: m.marka, modeller: [] });
  sira.get(m.markaSlug).modeller.push(m);
}
for (const b of sira.values()) b.modeller.sort((a, c) => a.model.localeCompare(c.model, 'tr', { numeric: true }));
export const modelMarkalari = [...sira.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr'));
export const modelMarkasi = Object.fromEntries(modelMarkalari.map((b) => [b.slug, b]));
