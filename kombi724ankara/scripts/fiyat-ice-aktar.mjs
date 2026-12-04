#!/usr/bin/env node
// Fiyat içe aktarma (Fixi veya başka bir kaynaktan izinli olarak dışa aktarılan CSV).
//
//   node scripts/fiyat-ice-aktar.mjs fiyatlar.csv            → yalnızca farkları gösterir
//   node scripts/fiyat-ice-aktar.mjs fiyatlar.csv --uygula   → content/fiyatlar.json'a TASLAK olarak yazar
//
// CSV sütunları (başlık satırı zorunlu, ayraç ; veya ,):  tur;id;min;max;kaynak;tarih
//   tur: hizmet | parca | ulasim    id: content/fiyatlar.json'daki kimlik (ör. pompa, bakim, orta)
//
// Kurallar:
// - İçe aktarılan tutar hiçbir zaman doğrudan "onayli" olmaz; durum "taslak" yapılır. İşletme onayı
//   yönetim panelinden (Fiyat yönetimi) ya da dosyada durum: "onayli" yapılarak verilir.
// - Her değişiklik content/fiyat-gecmisi.json'a eski/yeni tutar, kaynak, tarih ile kaydedilir.
// - Kaynakta bulunmayan kalemler değiştirilmez; tahmin yapılmaz.
// - Parça alış maliyeti, kâr gibi iç bilgiler bu dosyalara yazılmaz.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const FIYAT = join(ROOT, 'content/fiyatlar.json');
const GECMIS = join(ROOT, 'content/fiyat-gecmisi.json');
const [csvYolu] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const UYGULA = process.argv.includes('--uygula');
if (!csvYolu) { console.error('Kullanım: node scripts/fiyat-ice-aktar.mjs <dosya.csv> [--uygula]'); process.exit(1); }

const metin = readFileSync(csvYolu, 'utf8').replace(/^﻿/, '');
const satirlar = metin.split(/\r?\n/).filter((l) => l.trim());
const ayrac = satirlar[0].includes(';') ? ';' : ',';
const baslik = satirlar[0].split(ayrac).map((x) => x.trim().toLowerCase());
const sut = (ad) => baslik.indexOf(ad);
for (const g of ['tur', 'id', 'min', 'max']) if (sut(g) < 0) { console.error(`CSV'de "${g}" sütunu yok.`); process.exit(1); }
const sayi = (v) => { const n = Number(String(v || '').replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.')); return Number.isFinite(n) && String(v).trim() !== '' ? Math.round(n) : null; };

const veri = JSON.parse(readFileSync(FIYAT, 'utf8'));
const liste = { hizmet: veri.hizmetler, parca: veri.parcalar, ulasim: veri.ulasim };
const gecmis = existsSync(GECMIS) ? JSON.parse(readFileSync(GECMIS, 'utf8')) : [];
const bugun = new Date().toISOString().slice(0, 10);
let degisen = 0, atlanan = 0;
for (const l of satirlar.slice(1)) {
  const c = l.split(ayrac).map((x) => x.trim());
  const tur = c[sut('tur')], id = c[sut('id')];
  const k = (liste[tur] || []).find((x) => x.id === id);
  if (!k) { console.warn(`? bilinmeyen kalem: ${tur}/${id}`); atlanan++; continue; }
  const min = sayi(c[sut('min')]), max = sayi(c[sut('max')]);
  if (min == null || max == null || min > max) { console.warn(`? geçersiz tutar: ${tur}/${id} (${c[sut('min')]}–${c[sut('max')]})`); atlanan++; continue; }
  if (k.min === min && k.max === max) continue;
  const kaynak = sut('kaynak') >= 0 ? c[sut('kaynak')] : 'CSV içe aktarma';
  const tarih = (sut('tarih') >= 0 && c[sut('tarih')]) || bugun;
  console.log(`${tur}/${id}: ${k.min ?? '—'}–${k.max ?? '—'} → ${min}–${max} TL  (${kaynak}, ${tarih})`);
  degisen++;
  if (UYGULA) {
    gecmis.push({ tarih: bugun, kalem: `${tur}/${id}`, eski: [k.min, k.max], yeni: [min, max], kaynak, kaynakTarihi: tarih, onaylayan: '' });
    Object.assign(k, { min, max, durum: 'taslak', kaynak });
  }
}
if (UYGULA && degisen) {
  veri.guncelleme = bugun;
  writeFileSync(FIYAT, JSON.stringify(veri, null, 2) + '\n');
  writeFileSync(GECMIS, JSON.stringify(gecmis, null, 2) + '\n');
}
console.log(`${degisen} değişiklik${UYGULA ? ' yazıldı (taslak)' : ' bulundu; yazmak için --uygula'}, ${atlanan} satır atlandı.`);
