// Etkileşimli anatomi: kapak, ayrılma, parça seçimi, döndürme, klavye, işaret noktaları.
import { GORUNUM, PARCALAR } from './yerlesim.mjs';
import { azHareket, mobil, motor } from './motor.mjs';
import { Yay, karis, sinirla, yumusak } from './yay.mjs';

export function anatomiKur(el, kombi) {
  const kok = el.closest('[data-anatomi]');
  const tuval = el.querySelector('canvas');
  const isaret = Object.fromEntries([...kok.querySelectorAll('[data-nokta]')].map((b) => [b.dataset.nokta, b]));
  const ka = GORUNUM.anatomi, ay = GORUNUM.ayrik;
  const y = { kapak: new Yay(0, 16), ayrik: new Yay(0, 13), yakin: new Yay(0, 14), dx: new Yay(0, 90), dy: new Yay(0, 90), sec: new Yay(0, 26), hx: new Yay(0, 26), hy: new Yay(3.7, 26), hz: new Yay(0, 26), uz: new Yay(ka.uzaklik, 26), kay: new Yay(0, 40) };
  for (const p of PARCALAR) { y['s_' + p] = new Yay(0, 30); y['v_' + p] = new Yay(0, 90); }
  let secili = null, dokundu = false, zaman = [];
  const aninda = () => azHareket.matches;
  const git = (k, h, sert) => { if (aninda()) y[k].ata(h); else y[k].git(h, sert); };

  const bildir = () => {
    kok.dataset.kapak = y.kapak.h ? 'acik' : 'kapali';
    kok.dataset.ayrik = y.ayrik.h ? '1' : '0';
    kok.dispatchEvent(new CustomEvent('anatomi:durum', { detail: { kapak: !!y.kapak.h, ayrik: !!y.ayrik.h, secili } }));
    motor.uyan();
  };
  const dur = () => { dokundu = true; zaman.forEach(clearTimeout); zaman = []; };

  const api = {
    kapak(ac) { git('kapak', ac ? 1 : 0); if (!ac) { git('ayrik', 0); api.sec(null, true); } bildir(); },
    ayir(a) { git('ayrik', a ? 1 : 0); if (a) git('kapak', 1); if (!a) api.sec(null, true); bildir(); },
    sec(ad, sessiz) {
      secili = ad;
      for (const p of PARCALAR) git('s_' + p, p === ad ? 1 : 0);
      git('sec', ad ? 1 : 0); git('dx', 0, 40); git('dy', 0, 40);
      if (ad) {
        git('kapak', 1); git('ayrik', 1);
        const o = kombi.odak(ad);
        ['hx', 'hy', 'hz'].forEach((k, i) => git(k, o.hedef[i])); git('uz', o.uzaklik);
      }
      if (!sessiz) bildir(); else motor.uyan();
    },
    vurgula(ad) { for (const p of PARCALAR) y['v_' + p].git(p === ad ? 0.32 : 0); motor.uyan(); },
    sifirla() { git('dx', 0, 40); git('dy', 0, 40); api.sec(null, true); git('kapak', 1); git('ayrik', 0); bildir(); },
    dondur(a, b) { git('dx', sinirla(y.dx.h + a, -75, 75), 60); git('dy', sinirla(y.dy.h + b, -22, 34), 60); motor.uyan(); },
    dur,
    get secili() { return secili; },
    get dokundu() { return dokundu; },
  };

  // Giriş dizisi: yaklaş → kapak aç → ayır → ilk parçayı öne al. Kullanıcı dokunursa biter.
  api.oynat = () => {
    if (dokundu || aninda()) { git('yakin', 1); if (aninda()) { y.kapak.ata(1); y.yakin.ata(1); } bildir(); return; }
    y.kapak.ata(0); y.yakin.git(1); bildir();
    zaman = [setTimeout(() => api.kapak(true), 450), setTimeout(() => api.ayir(true), 1750)];
    if (!mobil) zaman.push(setTimeout(() => { if (!dokundu) kok.dispatchEvent(new CustomEvent('anatomi:tanit')); }, 3300));
  };
  api.acikBasla = () => { y.kapak.ata(1); y.yakin.ata(1); bildir(); };

  // Döndürme: yatay sürükleme modeli çevirir; dikey kaydırma sayfaya bırakılır (touch-action: pan-y)
  let tut = null;
  el.addEventListener('pointerdown', (e) => {
    if (e.button || e.target.closest('button, a')) return;
    tut = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: y.dx.h, dy: y.dy.h, vx: 0, t: performance.now(), tasindi: false };
  });
  el.addEventListener('pointermove', (e) => {
    if (!tut || e.pointerId !== tut.id) return;
    const ax = e.clientX - tut.x, by = e.clientY - tut.y;
    if (!tut.tasindi) { if (Math.abs(ax) < 5 && Math.abs(by) < 5) return; tut.tasindi = true; dur(); el.setPointerCapture?.(tut.id); el.classList.add('uc--tut'); }
    const s = performance.now(), nx = sinirla(tut.dx + ax * 0.32, -75, 75);
    tut.vx = ((nx - y.dx.h) / Math.max(1, s - tut.t)) * 16; tut.t = s;
    y.dx.git(nx, 420); if (e.pointerType === 'mouse') y.dy.git(sinirla(tut.dy + by * 0.16, -22, 34), 420);
    motor.uyan();
  });
  const birak = (e) => {
    if (!tut || e.pointerId !== tut.id) return;
    if (tut.tasindi && !aninda()) y.dx.git(sinirla(y.dx.h + tut.vx * 7, -75, 75), 30);
    tut = null; el.classList.remove('uc--tut'); motor.uyan();
  };
  el.addEventListener('pointerup', birak); el.addEventListener('pointercancel', birak);
  el.addEventListener('keydown', (e) => {
    const h = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 7], ArrowDown: [0, -7] }[e.key];
    if (e.target !== el) return;
    if (h) { e.preventDefault(); dur(); api.dondur(...h); }
    if (e.key === 'Home') { e.preventDefault(); dur(); api.sifirla(); }
  });

  const s = { secim: {}, vurgu: {} }, koyu = kok.classList.contains('anatomi--gece');
  let bosta = 0;
  const alan = motor.ekle({
    el, tuval,
    adim(dt) {
      let h = false; for (const k in y) h = y[k].adim(dt) || h;
      // alev yalnız kapak açık, parçalar yerindeyken yanar; bir süre dokunulmazsa pil için durulur
      if (h) bosta = 0; else bosta += dt;
      if (azHareket.matches || y.kapak.d < 0.4 || y.ayrik.d > 0.2 || y.sec.d > 0.5 || bosta > 14) return h;
      if (kombi.alevAdim(dt)) alan.kirli = true;
      return h || 'sessiz';
    },
    ciz(r, en, boy) {
      const a = y.ayrik.d, q = yumusak(y.sec.d, 0, 1);
      for (const p of PARCALAR) { s.secim[p] = y['s_' + p].d; s.vurgu[p] = y['v_' + p].d; }
      // dar ekranda ayrık parçalar için kamera biraz daha geriye gider
      const genel = karis(karis(ka.uzaklik * 1.16, ka.uzaklik, y.yakin.d), ay.uzaklik, a);
      kombi.uygula({
        koyu, kapak: y.kapak.d, ayrik: a, secim: s.secim, vurgu: s.vurgu,
        yatay: karis(karis(karis(-34, ka.yatay, y.yakin.d), ay.yatay, a), -12, q) + y.dx.d + y.kay.d * 11 * (1 - 0.6 * q), // sayfa kaydıkça hafif dönüş
        dikey: karis(karis(ka.dikey, ay.dikey, a), 7, q) + y.dy.d,
        uzaklik: karis(genel, y.uz.d, q),
        hedef: [karis(ay.hedef[0] * a, y.hx.d, q), karis(karis(ka.hedef[1], ay.hedef[1], a), y.hy.d, q), karis(0, y.hz.d, q)],
        fov: 24, oran: 1,
      }, en, boy);
      kombi.ciz(r);
      alan.kenar = q; // odakta tuvalin dışına taşan parçalar kenarda söner
      const gor = yumusak(y.kapak.d, 0.7, 1);
      for (const n of kombi.noktalar(en, boy)) {
        const b = isaret[n.ad]; if (!b) continue;
        const icerde = n.x > 12 && n.x < en - 12 && n.y > 12 && n.y < boy - 12;
        b.style.transform = `translate3d(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px, 0)`;
        b.style.opacity = icerde ? gor * (secili && secili !== n.ad ? 1 - 0.55 * q : 1) : 0;
        b.style.visibility = icerde && gor > 0.05 ? 'visible' : 'hidden';
      }
    },
    kapat() { kok.classList.remove('uc--hazir'); el.classList.remove('uc--hazir'); },
  });
  motor.kaydir(el, y.kay);
  requestAnimationFrame(() => { el.classList.add('uc--hazir'); kok.classList.add('uc--hazir'); });
  api.alan = alan;
  return api;
}
