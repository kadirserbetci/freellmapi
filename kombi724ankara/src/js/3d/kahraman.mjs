// Ana ekran: gece ışığında, alevi yanan açık kombi. İmleç ya da parmak gezdikçe model, sahnenin öbür katmanlarıyla
// (oda, teknisyen, kartlar: bolumler.js --rx --ry) aynı açıda döner. Sayfa kaydırması hiç tutulmaz.
import { GORUNUM } from './yerlesim.mjs';
import { azHareket, motor } from './motor.mjs';
import { Yay, sinirla } from './yay.mjs';

const EGIM = [6, 3.4]; // derece; bolumler.js'teki katman eğimiyle aynı

export function kahramanKur(el, kombi) {
  const tuval = el.querySelector('canvas');
  const g = GORUNUM.kahraman;
  const y = { px: new Yay(0, 30), py: new Yay(0, 30), kay: new Yay(0, 60) };
  const kapsam = el.closest('[data-kapak]') || el;

  const olc = () => {
    const b = el.getBoundingClientRect();
    y.kay.git(sinirla((innerHeight * 0.12 - b.top) / Math.max(1, b.height * 0.9))); motor.uyan();
  };
  if (!azHareket.matches) {
    addEventListener('scroll', olc, { passive: true });
    kapsam.addEventListener('sahne:egim', (e) => { y.px.git(e.detail.x); y.py.git(e.detail.y); motor.uyan(); });
  }

  const alan = motor.ekle({
    el, tuval,
    adim(dt) {
      let h = false; for (const k in y) h = y[k].adim(dt) || h;
      if (azHareket.matches) return h;
      if (kombi.alevAdim(dt)) alan.kirli = true;
      return h || 'sessiz';
    },
    ciz(r, en, boy) {
      const p = y.kay.d;
      kombi.uygula({
        gece: true, kapak: 1, ayrik: 0, golgesiz: true, yatay: g.yatay - y.px.d * EGIM[0] - p * 6, dikey: g.dikey + y.py.d * EGIM[1] + p * 5,
        uzaklik: g.uzaklik, hedef: g.hedef, fov: g.fov, oran: g.oran,
      }, en, boy);
      kombi.ciz(r);
    },
    kapat() { el.classList.remove('uc--hazir'); },
  });
  olc(); y.kay.ata(y.kay.h);
  requestAnimationFrame(() => el.classList.add('uc--hazir'));
  return alan;
}
