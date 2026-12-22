// Tek WebGL bağlamı, birden çok sahne alanı. Yalnızca görünen ve değişen sahne çizilir.
import { NeutralToneMapping, PCFShadowMap, WebGLRenderer } from 'three';
import { sinirla } from './yay.mjs';

/** Dar ekran ya da dokunmatik cihaz: yerleşim ve giriş dizisi kısalır. Çizim kalitesini bu değil, motor.hafif belirler. */
export const mobil = matchMedia('(max-width: 899px), (pointer: coarse)').matches;
export const azHareket = matchMedia('(prefers-reduced-motion: reduce)');

/** Çizimi tuvalin dört kenarında söndürür (g: 0–1): yakın planda taşan parçalar beyaz sayfada sert kesilmez. */
function kenarSondur(c, w, h, g) {
  const n = Math.min(w, h) * 0.17;
  c.save(); c.globalCompositeOperation = 'destination-out';
  for (const [x, y, dx, dy] of [[0, 0, 1, 0], [w, 0, -1, 0], [0, 0, 0, 1], [0, h, 0, -1]]) {
    const r = c.createLinearGradient(x, y, x + dx * n, y + dy * n);
    for (const [k, a] of [[0, 1], [0.3, 0.78], [0.62, 0.28], [1, 0]]) r.addColorStop(k, `rgba(0,0,0,${(a * g).toFixed(3)})`);
    c.fillStyle = r; c.fillRect(dx < 0 ? w - n : 0, dy < 0 ? h - n : 0, dx ? n : w, dy ? n : h);
  }
  c.restore();
}

class Motor {
  constructor() {
    this.sahneler = new Set();
    this.son = 0; this.kare = 0;
    this.enDpr = 2; this.hafif = false; this.taban = 0;
    this.dongu = this.dongu.bind(this);
  }

  hazirla() {
    if (this.r) return this.r;
    const r = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setClearColor(0x000000, 0);
    r.toneMapping = NeutralToneMapping;
    // iPhone ve iPad ekran kartı ("Apple GPU") gölgeyi ve ince dokuyu akıcı çizer; öbür telefonlarda ikisi de kapalıdır
    const gl = r.getContext(), ek = gl.getExtension('WEBGL_debug_renderer_info');
    this.hafif = mobil && !/apple/i.test(String(ek ? gl.getParameter(ek.UNMASKED_RENDERER_WEBGL) : ''));
    this.enDpr = this.hafif ? 1.75 : mobil ? 2.5 : 2;
    r.shadowMap.enabled = !this.hafif;
    r.shadowMap.type = PCFShadowMap;
    r.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault(); this.kayip = true;
      for (const s of this.sahneler) { s.kapat?.(); s.el.dispatchEvent(new CustomEvent('uc:koptu', { bubbles: true })); }
    });
    return (this.r = r);
  }

  /** alan: { el, tuval, adim(dt) -> true (çiz ve sürdür) | 'sessiz' (sürdür, yalnız kirliyse çiz) | false, ciz(r, en, boy), kapat() } */
  ekle(alan) {
    this.sahneler.add(alan);
    alan.ctx = alan.tuval.getContext('2d');
    alan.gorunur = false; alan.kirli = true;
    alan.boyut = () => {
      const b = alan.tuval.parentElement.getBoundingClientRect();
      alan.en = Math.max(1, Math.round(b.width)); alan.boy = Math.max(1, Math.round(b.height));
      alan.kirli = true; this.uyan();
    };
    alan.boyut();
    new ResizeObserver(alan.boyut).observe(alan.tuval.parentElement);
    new IntersectionObserver((g) => {
      alan.gorunur = g[g.length - 1].isIntersecting;
      if (alan.gorunur) { alan.kirli = true; this.uyan(); }
    }, { rootMargin: '80px 0px' }).observe(alan.tuval.parentElement);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this.uyan(); });
    return alan;
  }

  /** Sahne ekranın altından üstüne geçerken yay -1 → 1 değer alır; kamera buna göre hafifçe döner. Kaydırma tutulmaz. */
  kaydir(el, yay) {
    if (azHareket.matches || this.hafif) return;
    const olc = () => {
      const b = el.getBoundingClientRect(), y = innerHeight / 2;
      if (b.bottom < -80 || b.top > innerHeight + 80) return;
      yay.git(sinirla((y - b.top - b.height / 2) / (y + b.height / 2), -1)); this.uyan();
    };
    addEventListener('scroll', olc, { passive: true }); olc(); yay.ata(yay.h);
  }

  /** Sahne hazır: poster yerini canlı tuvale bırakır. Ekran kartı bağlamı o arada koptuysa poster kalır. */
  hazir(...el) { requestAnimationFrame(() => { if (!this.kayip) for (const e of el) e.classList.add('uc--hazir'); }); }

  uyan() {
    if (this.calisiyor || this.kayip) return;
    this.calisiyor = true; this.son = 0; requestAnimationFrame(this.dongu);
  }

  dongu(t) {
    const dt = this.son ? Math.min(0.05, (t - this.son) / 1000) : 1 / 60;
    if (this.son) this.olc(t - this.son);
    this.son = t; this.cizdi = false;
    let surer = false;
    if (!document.hidden && !this.kayip) {
      for (const a of this.sahneler) {
        if (!a.gorunur) continue;
        const hareket = a.adim(dt);
        if (hareket === true || a.kirli) { this.cizAlan(a); a.kirli = false; }
        surer ||= !!hareket;
      }
    }
    if (surer) requestAnimationFrame(this.dongu); else this.calisiyor = false;
  }

  cizAlan(a) {
    this.cizdi = true;
    const r = this.r, dpr = Math.min(devicePixelRatio || 1, this.enDpr);
    const w = Math.round(a.en * dpr), h = Math.round(a.boy * dpr);
    if (a.tuval.width !== w || a.tuval.height !== h) { a.tuval.width = w; a.tuval.height = h; }
    if (r.domElement.width !== w || r.domElement.height !== h) { r.setPixelRatio(1); r.setSize(w, h, false); }
    a.ciz(r, a.en, a.boy);
    a.ctx.clearRect(0, 0, w, h);
    a.ctx.drawImage(r.domElement, 0, 0);
    if (a.kenar > 0.01) kenarSondur(a.ctx, w, h, a.kenar);
  }

  /** Modeli küçük bir alana çizip bir karenin süresini ölçer (ms). readPixels ekran kartının işi bitirmesini bekletir. */
  async hizOlc(kombi, gorunum) {
    const r = this.r, gl = r.getContext(), n = 480, px = new Uint8Array(4);
    r.setPixelRatio(1); r.setSize(n, n, false);
    kombi.uygula({ ayrik: 0, ...gorunum, kapak: 1 }, n, n);
    await r.compileAsync(kombi.sahne, kombi.kamera); // gölgelendiriciler sayfayı dondurmadan, arka planda derlenir
    kombi.uygula({ ayrik: 0, ...gorunum, kapak: 1 }, n, n);
    let en = Infinity;
    for (let i = 0; i < 3 && en > 20; i++) { // ilk kare gölgelendirici derlemesini içerir, sayılmaz
      const t = performance.now();
      kombi.ciz(r); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      if (i) en = Math.min(en, performance.now() - t);
    }
    if (mobil && en > 9) this.enDpr = Math.min(this.enDpr, en > 18 ? 1.5 : 2); // eski telefon: çözünürlük baştan düşük
    return en;
  }

  /** Kare süresi uzarsa çözünürlük kademeli düşer. Çizim yapılmayan karelerin süresi ekranın kendi hızıdır: düşük güç
      kipinde (saniyede 30 kare) bekleme yavaşlık sayılmaz. */
  olc(ms) {
    if (ms > 250) return;
    if (!this.cizdi) { this.taban = this.taban ? this.taban * 0.8 + ms * 0.2 : ms; return; }
    this.ort = this.ort ? this.ort * 0.92 + ms * 0.08 : ms;
    if (++this.kare > 24 && this.ort > (this.taban ? Math.max(26, this.taban * 1.3) : 40) && this.enDpr > 1) { this.enDpr = Math.max(1, this.enDpr - 0.35); this.kare = 0; this.ort = 0; for (const s of this.sahneler) s.kirli = true; }
    else if (this.kare > 60 && this.ort > 42 && this.r.shadowMap.enabled) { this.r.shadowMap.enabled = false; this.kare = 0; this.ort = 0; }
  }
}

export const motor = new Motor();
