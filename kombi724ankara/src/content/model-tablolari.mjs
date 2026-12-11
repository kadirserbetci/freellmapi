// PDF'ten (yedek parça satıcısının servis derlemesi) çıkarılan model bazlı arıza kodu tabloları.
// Kaynak: scripts/model-tablolari.py → model-tablolari.json. Üretici kılavuzuyla birebir doğrulanmamıştır;
// doğrulanmış genel kod tablolarına (content/hata-kodlari.mjs) karıştırılmaz.
import { readFileSync } from 'node:fs';
import { CODES_ROOT } from '../../content/bilgi-merkezi.mjs';

const veri = JSON.parse(readFileSync(new URL('./model-tablolari.json', import.meta.url), 'utf8'));
export const MODEL_KAYNAK_NOTU = 'Bu tablo, servis ekiplerinin kullandığı bir yedek parça ve arıza kodu derlemesinden hazırlanmıştır; üretici kılavuzuyla birebir doğrulanmamıştır. Kod anlamı cihazın üretim yılına ve kartına göre değişebilir.';

export const modelPath = (m) => `${CODES_ROOT}${m.markaSlug}/model/${m.slug}/`;
// PDF'te bazı kodlar hane hane ayrık yazılmış ("1 01" → "101")
const kodDuzelt = (m) => (m.tur === 'kod' ? m.satirlar.map((r) => (r[0] === '§' ? r : [String(r[0]).replace(/^(\d) ([0-9A-Z]\d)$/, '$1$2'), ...r.slice(1)])) : m.satirlar);
export const modeller = veri.modeller.map((m) => ({ ...m, satirlar: kodDuzelt(m), path: modelPath(m) }));
for (const m of modeller) if (m.slug === 'kod') throw new Error(`Model adresi önizleme paketiyle çakışıyor: ${m.path}`);

const sira = new Map();
for (const m of modeller) {
  if (!sira.has(m.markaSlug)) sira.set(m.markaSlug, { slug: m.markaSlug, name: m.marka, modeller: [] });
  sira.get(m.markaSlug).modeller.push(m);
}
export const modelMarkalari = [...sira.values()].sort((a, b) => a.name.localeCompare(b.name, 'tr'));
export const modelMarkasi = Object.fromEntries(modelMarkalari.map((b) => [b.slug, b]));
