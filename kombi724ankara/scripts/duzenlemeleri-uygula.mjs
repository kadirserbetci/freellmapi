// Önizleme düzenleme ekranında kaydedilen yazı değişikliklerini kaynak dosyalara işler.
//
//   node scripts/duzenlemeleri-uygula.mjs duzenlemeler.json          → yalnızca rapor (hiçbir dosya değişmez)
//   node scripts/duzenlemeleri-uygula.mjs duzenlemeler.json --yaz    → eşleşen yerleri değiştirir
//
// Girdi: önizlemenin "duzenlemeler" koleksiyonundaki belgeler (dizi). Her yazı değişikliği
// { tur: 'yazi', eski, yeni, sayfa } biçimindedir. Fotoğraf değişiklikleri ({ tur: 'gorsel', gorsel, varlik, alt })
// yalnızca listelenir: yeni fotoğraf önizlemenin dosya deposundan indirilip src/images-src altına konur ve
// scripts/images.py yeniden çalıştırılır.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const [input, flag] = process.argv.slice(2);
if (!input) {
  console.error('Kullanım: node scripts/duzenlemeleri-uygula.mjs duzenlemeler.json [--yaz]');
  process.exit(1);
}
const WRITE = flag === '--yaz';
const raw = JSON.parse(readFileSync(input, 'utf8'));
const edits = (Array.isArray(raw) ? raw : raw.docs || raw.items || []).map((d) => d.data || d);

// İçeriğin bulunduğu kaynaklar (üretilen belgeler ve araştırma dosyaları hariç)
const SOURCES = ['content', 'src/content', 'src/templates', 'src/config.mjs'];
const SKIP = /editorial-calendar\.md$|\/research\//;
function walk(p, out = []) {
  const abs = join(ROOT, p);
  if (statSync(abs).isDirectory()) for (const f of readdirSync(abs)) walk(join(p, f), out);
  else if (/\.(mjs|md|json)$/.test(p) && !SKIP.test(p)) out.push(p);
  return out;
}
const files = SOURCES.flatMap((s) => walk(s));
const text = Object.fromEntries(files.map((f) => [f, readFileSync(join(ROOT, f), 'utf8')]));

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Sayfadaki yazı kaynakta HTML karakter kodlarıyla, farklı kesme işaretiyle veya satır kırılımıyla yazılmış olabilir.
function pattern(s, short) {
  const body = s
    .split(/\s+/)
    .map((w) => esc(w).replace(/&/g, '(?:&|&amp;)').replace(/['’]/g, "(?:'|’|&#39;|\\\\')").replace(/"/g, '(?:"|&quot;|\\\\")'))
    .join('\\s+');
  // Kısa yazılar (menü adı, düğme yazısı) yalnızca tek başına duran bir metin olarak eşleşir: 'Blog' veya >Blog<
  return short ? new RegExp(`(?<=['"\`>])${body}(?=['"\`<])`, 'g') : new RegExp(body, 'g');
}

const report = [];
const changed = new Set();
for (const e of edits.filter((x) => x.tur === 'yazi')) {
  const short = e.eski.length < 30;
  const re = pattern(e.eski, short);
  const hits = [];
  for (const f of files) {
    const n = (text[f].match(re) || []).length;
    if (n) hits.push([f, n]);
  }
  const total = hits.reduce((a, [, n]) => a + n, 0);
  report.push({ sayfa: e.sayfa, eski: e.eski, yeni: e.yeni, dosyalar: hits.map(([f, n]) => `${f} (${n})`), durum: total ? 'bulundu' : 'ELLE YAPILACAK' });
  if (WRITE && total) {
    for (const [f] of hits) {
      text[f] = text[f].replace(re, () => e.yeni.replace(/'/g, f.endsWith('.mjs') ? '’' : "'"));
      changed.add(f);
    }
  }
}
for (const r of report) {
  console.log(`\n[${r.durum}] ${r.sayfa}`);
  console.log(`  eski: ${r.eski}`);
  console.log(`  yeni: ${r.yeni}`);
  for (const d of r.dosyalar) console.log(`  → ${d}`);
}
const images = edits.filter((x) => x.tur === 'gorsel');
if (images.length) {
  console.log('\nFotoğraf değişiklikleri (elle işlenir):');
  for (const g of images) console.log(`  ${g.gorsel}: ${g.varlik ? 'yeni dosya ' + g.varlik : 'dosya aynı'}${typeof g.alt === 'string' ? ` · yeni açıklama: ${g.alt}` : ''} (${g.sayfa})`);
}
if (WRITE) {
  for (const f of changed) writeFileSync(join(ROOT, f), text[f]);
  console.log(`\n${changed.size} dosya güncellendi: ${[...changed].map((f) => relative(ROOT, join(ROOT, f))).join(', ') || '-'}`);
} else {
  console.log('\nRapor modu: hiçbir dosya değişmedi. Yazmak için --yaz ekleyin.');
}
