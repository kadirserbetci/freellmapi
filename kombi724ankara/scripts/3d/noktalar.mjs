#!/usr/bin/env node
// Poster üzerindeki işaret noktalarını modelden hesaplar: src/assets/3d/noktalar.json (yüzde)
//   node scripts/3d/noktalar.mjs
// Kamera ve parça yerleri tarayıcı sahnesiyle aynı dosyadan (src/js/3d/yerlesim.mjs) okunur.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';
import { AYRIK, GORUNUM, NOKTA, PARCALAR } from '../../src/js/3d/yerlesim.mjs';

const kok = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const ham = readFileSync(join(kok, 'src/assets/3d/kombi.bin'));
const buf = ham[0] === 0x1f && ham[1] === 0x8b ? gunzipSync(ham) : ham;
const { dugum } = JSON.parse(buf.subarray(4, 4 + buf.readUInt32LE(0)).toString('utf8'));
const yer = Object.fromEntries(dugum.map((d) => [d.ad, d.yer]));

const RAD = Math.PI / 180;
const eksi = (a, b) => a.map((v, i) => v - b[i]);
const carp = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const ic = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const birim = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };

function izdusur(p, g) {
  const y = g.yatay * RAD, d = g.dikey * RAD, h = g.hedef;
  const goz = [h[0] + Math.sin(y) * Math.cos(d) * g.uzaklik, h[1] + Math.sin(d) * g.uzaklik, h[2] + Math.cos(y) * Math.cos(d) * g.uzaklik];
  const ileri = birim(eksi(h, goz)), sag = birim(carp(ileri, [0, 1, 0])), yukari = carp(sag, ileri);
  const f = eksi(p, goz), z = ic(f, ileri), t = Math.tan((g.fov * RAD) / 2) * z;
  return [50 + (50 * ic(f, sag)) / (t * g.oran), 50 - (50 * ic(f, yukari)) / t].map((v) => Math.round(v * 10) / 10);
}

const sonuc = { acik: {}, ayrik: {} };
for (const ad of PARCALAR) {
  const n = NOKTA[ad], o = yer[ad], a = AYRIK[ad];
  sonuc.acik[ad] = izdusur([o[0] + n[0], o[1] + n[1], o[2] + n[2]], GORUNUM.anatomi);
  const c = Math.cos(a[3] * RAD), s = Math.sin(a[3] * RAD);
  sonuc.ayrik[ad] = izdusur([o[0] + a[0] + n[0] * c + n[2] * s, o[1] + a[1] + n[1], o[2] + a[2] - n[0] * s + n[2] * c], GORUNUM.ayrik);
}
writeFileSync(join(kok, 'src/assets/3d/noktalar.json'), JSON.stringify(sonuc) + '\n');
console.log(sonuc);
