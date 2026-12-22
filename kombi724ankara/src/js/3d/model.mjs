// scripts/3d/kucult.mjs ile üretilen ikili modeli çözer. wasm kullanılmaz (CSP izin vermez).
import { BufferAttribute, BufferGeometry } from 'three';

async function indir(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Model alınamadı (${r.status})`);
  const buf = await r.arrayBuffer();
  const b = new Uint8Array(buf, 0, 2);
  if (b[0] !== 0x1f || b[1] !== 0x8b) return buf; // sunucu zaten açmış
  return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

/** Düğüm listesi döndürür: [{ ad, yer:[x,y,z], ilkel:[{ m, geo, min, boy }] }] */
export async function modelYukle(url) {
  const buf = await indir(url);
  const B = new Uint8Array(buf);
  const uz = new DataView(buf).getUint32(0, true);
  const H = JSON.parse(new TextDecoder().decode(B.subarray(4, 4 + uz)));
  let o = 4 + uz;
  const al16 = (n) => { const a = B.subarray(o, o + n), b = B.subarray(o + n, o + 2 * n); o += 2 * n; return (i) => a[i] | (b[i] << 8); };
  const zz = (v) => (v >>> 1) ^ -(v & 1);

  for (const d of H.dugum) {
    for (const p of d.ilkel) {
      const { n, i: m } = p;
      const konum = new Float32Array(n * 3);
      for (let k = 0; k < 3; k++) {
        const f = al16(n); let q = 0; const c = p.boy[k] / 16383;
        for (let i = 0; i < n; i++) { q += zz(f(i)); konum[i * 3 + k] = p.min[k] + q * c; }
      }
      const oc = [new Int8Array(n), new Int8Array(n)];
      for (let k = 0; k < 2; k++) { let q = 0; for (let i = 0; i < n; i++) { q = (q + B[o + i]) << 24 >> 24; oc[k][i] = q; } o += n; }
      const normal = new Int8Array(n * 4);
      for (let i = 0; i < n; i++) {
        let x = oc[0][i] / 127, y = oc[1][i] / 127; const z = 1 - Math.abs(x) - Math.abs(y);
        if (z < 0) { const t = x; x = (1 - Math.abs(y)) * (t < 0 ? -1 : 1); y = (1 - Math.abs(t)) * (y < 0 ? -1 : 1); }
        const l = 127 / Math.hypot(x, y, z);
        normal[i * 4] = Math.round(x * l); normal[i * 4 + 1] = Math.round(y * l); normal[i * 4 + 2] = Math.round(z * l);
      }
      const renk = new Uint8Array(n * 4); // ortam gölgesi (gri)
      { let q = 0; for (let i = 0; i < n; i++) { q = (q + B[o + i]) & 255; renk[i * 4] = renk[i * 4 + 1] = renk[i * 4 + 2] = q; renk[i * 4 + 3] = 255; } o += n; }
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(konum, 3));
      g.setAttribute('normal', new BufferAttribute(normal, 4, true));
      g.setAttribute('color', new BufferAttribute(renk, 4, true));
      if (p.uv) {
        const uv = new Float32Array(n * 2);
        for (const k of [0, 1]) { const f = al16(n); let q = 0; const c = p.uvBoy[k] / 4095; for (let i = 0; i < n; i++) { q += zz(f(i)); uv[i * 2 + k] = p.uvMin[k] + q * c; } }
        g.setAttribute('uv', new BufferAttribute(uv, 2));
      }
      const f = al16(m), dizin = new Uint16Array(m);
      for (let i = 0, hwm = 0; i < m; i++) { const kod = f(i); dizin[i] = hwm - kod; if (kod === 0) hwm++; }
      g.setIndex(new BufferAttribute(dizin, 1));
      p.geo = g;
    }
  }
  return H.dugum;
}
