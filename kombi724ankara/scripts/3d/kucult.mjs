#!/usr/bin/env node
// Ham GLB'yi web için küçük bir ikili biçime çevirir (çözücü: src/js/3d/model.mjs). wasm gerekmez (site CSP'si izin vermez).
//   NODE_PATH=<gltf-transform + meshoptimizer kurulu node_modules> node scripts/3d/kucult.mjs <ham.glb> <cikti.bin>
//
// Biçim (gzip içinde): u32 başlık uzunluğu · JSON başlık · akışlar
//   Konum: ilkel sınır kutusunda 14 bit, köşeler arası fark + zigzag, düşük/yüksek bayt düzlemleri
//   Normal: sekizyüzlü (oct) 8+8 bit, fark · AO: 8 bit, fark · UV: 12 bit, fark
//   Dizin: "en yüksek görülen" (high-water mark) kodlaması, düşük/yüksek bayt düzlemleri
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';

const req = createRequire(join(process.env.NODE_PATH || process.cwd(), 'x.js'));
const { NodeIO } = await import(req.resolve('@gltf-transform/core'));
const { weld, dedup, prune, reorder } = await import(req.resolve('@gltf-transform/functions'));
const { MeshoptEncoder } = await import(req.resolve('meshoptimizer'));
await MeshoptEncoder.ready;

const [, , girdi, cikti] = process.argv;
const io = new NodeIO().setLogger({ debug() {}, info() {}, warn() {}, error: console.error });
const doc = await io.readBinary(new Uint8Array(readFileSync(girdi)));
const DOKULU = new Set(['atlas', 'ekran', 'brulor', 'akis', 'petek']); // yalnızca bunlar UV kullanır
for (const mesh of doc.getRoot().listMeshes()) {
  for (const p of mesh.listPrimitives()) {
    if (!DOKULU.has(p.getMaterial()?.getName())) p.setAttribute('TEXCOORD_0', null);
    p.setAttribute('TANGENT', null);
  }
}
// Malzemeler yalnız adlarıyla tanınır (tarayıcıda malzeme.mjs kurar): görünümü aynı olan iki ad birleştirilmez
await doc.transform(dedup({ propertyTypes: ['Accessor', 'Mesh', 'Texture'] }), weld({}), reorder({ encoder: MeshoptEncoder, target: 'performance' }));

const zz = (d) => ((d << 1) ^ (d >> 31)) >>> 0;
const planlar = []; // sırayla yazılacak bayt dizileri
const u16 = (dizi) => { const a = new Uint8Array(dizi.length), b = new Uint8Array(dizi.length); dizi.forEach((v, i) => { a[i] = v & 255; b[i] = v >> 8; }); planlar.push(a, b); };
const u8 = (dizi) => planlar.push(Uint8Array.from(dizi, (v) => v & 255));
const oct = ([x, y, z]) => {
  const s = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1; let u = x / s, v = y / s;
  if (z < 0) { const t = u; u = (1 - Math.abs(v)) * (t < 0 ? -1 : 1); v = (1 - Math.abs(t)) * (v < 0 ? -1 : 1); }
  return [Math.round(u * 127), Math.round(v * 127)];
};
const baslik = { v: 1, dugum: [] };
let kose = 0, ucgen = 0;
const yuv = (n) => +n.toFixed(4);
for (const node of doc.getRoot().listNodes()) {
  const mesh = node.getMesh();
  if (!mesh) continue;
  const d = { ad: node.getName(), yer: node.getTranslation().map(yuv), ilkel: [] };
  for (const p of mesh.listPrimitives()) {
    const P = p.getAttribute('POSITION'), N = p.getAttribute('NORMAL'), C = p.getAttribute('COLOR_0'), U = p.getAttribute('TEXCOORD_0'), I = p.getIndices();
    const n = P.getCount(), m = I.getCount();
    if (n > 65535) throw new Error('ilkel çok büyük: ' + n);
    const mn = P.getMin([]), mx = P.getMax([]), el = [], bit = 16383;
    const kutu = [0, 1, 2].map((k) => Math.max(mx[k] - mn[k], 1e-6));
    const ilkel = { m: p.getMaterial().getName(), n, i: m, min: mn.map(yuv), boy: kutu.map(yuv) };
    for (let k = 0; k < 3; k++) { let on = 0; const a = []; for (let i = 0; i < n; i++) { P.getElement(i, el); const q = Math.round(((el[k] - mn[k]) / kutu[k]) * bit); a.push(zz(q - on)); on = q; } u16(a); }
    const o = []; for (let i = 0; i < n; i++) { N.getElement(i, el); o.push(oct(el)); }
    for (let k = 0; k < 2; k++) { let on = 0; u8(o.map((q) => { const f = q[k] - on; on = q[k]; return f; })); }
    { let on = 0; const a = []; for (let i = 0; i < n; i++) { const q = C ? Math.round(C.getElement(i, el)[0] * 255) : 255; a.push(q - on); on = q; } u8(a); }
    if (U) {
      ilkel.uv = 1; let ust = [-1e9, -1e9], alt = [1e9, 1e9];
      for (let i = 0; i < n; i++) { U.getElement(i, el); for (const k of [0, 1]) { ust[k] = Math.max(ust[k], el[k]); alt[k] = Math.min(alt[k], el[k]); } }
      ilkel.uvMin = alt.map(yuv); ilkel.uvBoy = [0, 1].map((k) => yuv(Math.max(ust[k] - alt[k], 1e-6)));
      for (const k of [0, 1]) { let on = 0; const a = []; for (let i = 0; i < n; i++) { U.getElement(i, el); const q = Math.round(((el[k] - alt[k]) / ilkel.uvBoy[k]) * 4095); a.push(zz(q - on)); on = q; } u16(a); }
    }
    { let hwm = 0; const a = []; for (let i = 0; i < m; i++) { const x = I.getScalar(i); a.push(hwm - x); if (x === hwm) hwm++; } u16(a); }
    kose += n; ucgen += m / 3; d.ilkel.push(ilkel);
  }
  baslik.dugum.push(d);
}
const enc = Buffer.from(JSON.stringify(baslik), 'utf8');
const uzun = Buffer.alloc(4); uzun.writeUInt32LE(enc.length);
const ham = Buffer.concat([uzun, enc, ...planlar.map((a) => Buffer.from(a))]);
const gz = gzipSync(ham, { level: 9 });
writeFileSync(cikti, gz);
console.log(`düğüm ${baslik.dugum.length} · ilkel ${baslik.dugum.reduce((a, d) => a + d.ilkel.length, 0)} · köşe ${kose} · üçgen ${ucgen} · ham ${(ham.length / 1024).toFixed(0)} KB · gzip ${(gz.length / 1024).toFixed(0)} KB`);
