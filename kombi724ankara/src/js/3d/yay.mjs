// Kritik sönümlü yay: her an yeni hedef alabilir (animasyon ortasında kesilebilir), taşma yapmaz.
export class Yay {
  constructor(deger = 0, sertlik = 42) { this.d = deger; this.h = deger; this.v = 0; this.w = Math.sqrt(sertlik); }
  git(hedef, sertlik) { this.h = hedef; if (sertlik) this.w = Math.sqrt(sertlik); return this; }
  ata(deger) { this.d = this.h = deger; this.v = 0; return this; }
  adim(dt) {
    const x = this.d - this.h;
    if (Math.abs(x) < 1e-4 && Math.abs(this.v) < 1e-4) { this.d = this.h; this.v = 0; return false; }
    const w = this.w, j = this.v + x * w, e = Math.exp(-w * dt);
    this.d = this.h + (x + j * dt) * e;
    this.v = (this.v - j * w * dt) * e;
    return true;
  }
}
export const sinirla = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** a..b aralığını 0..1'e yumuşak taşır. */
export const yumusak = (x, a, b) => { const t = sinirla((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const karis = (a, b, t) => a + (b - a) * t;
