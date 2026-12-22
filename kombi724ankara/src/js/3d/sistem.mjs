// Isıtma sistemi: su devreleri, petekler ve musluk. İki çalışma biçimi: ısıtma ve sıcak su.
import { AmbientLight, Color, DoubleSide, Group, Mesh, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, SpotLight, Vector3 } from 'three';
import { modelYukle } from './model.mjs';
import { azHareket, motor } from './motor.mjs';
import { Yay, karis, sinirla } from './yay.mjs';

const RAD = Math.PI / 180;
const GENIS = { hedef: [4.65, -0.3, 0.6], uzaklik: 67, yatay: -15, dikey: 10, fov: 21, oran: 4 / 3 };
const DAR = { hedef: [0.9, -0.2, 0.6], uzaklik: 66, yatay: -13, dikey: 10, fov: 21.5, oran: 0.9 };

// Doğrusal renkler (scripts/3d/posterler.py ile aynı)
const TURUNCU = [0.80, 0.050, 0.003], MAVI = [0.042, 0.157, 0.42], ILIK = [0.90, 0.24, 0.07], SOGUK = [0.17, 0.40, 0.72];
// hat: [renk, ısıtmada akar mı, sıcak su alırken akar mı]
const HAT = {
  gidis: [TURUNCU, 1, 0], gidis2: [TURUNCU, 1, 0], donus: [MAVI, 1, 0], donus2: [MAVI, 1, 0],
  soguk: [SOGUK, 0, 1], soguk2: [SOGUK, 0, 0], sicak: [ILIK, 0, 1], akan: [ILIK, 0, 1],
  k_donus: [MAVI, 1, 0], k_pompa: [MAVI, 1, 1], k_sarmal: [TURUNCU, 1, 1], k_gidis: [TURUNCU, 1, 1], k_vana: [TURUNCU, 1, 0],
  k_plaka: [TURUNCU, 0, 1], k_soguk: [SOGUK, 0, 1], k_sicak: [ILIK, 0, 1],
};
// Etiketlerin bağlandığı noktalar (three.js ekseni: x, yukarı, öne)
const ETIKET = {
  kombi: [0, 9.2, 0.6], esanjor: [0.3, 5.55, 1.2], plaka: [-0.36, 1.78, 0.9], pompa: [1.55, 2.3, 1.2], gidis: [8.4, -1.25, -0.8], donus: [6.6, -8.95, -0.7],
  petek: [7.7, -5.4, -0.2], sicak: [-3.9, -1.95, -0.6], soguk: [-7.4, -3.05, -1.2], vana: [-1.72, 2.46, 1.0],
};
const TABAN = {
  duvar: [[0.88, 0.905, 0.93], 0, 0.85], zemin: [[0.60, 0.65, 0.72], 0, 0.7], beyaz: [[0.84, 0.84, 0.825], 0, 0.4], dolap: [[0.80, 0.81, 0.82], 0, 0.5],
  camgri: [[0.46, 0.56, 0.64], 0, 0.2, [0.32, 0.41, 0.49]], grafit: [[0.028, 0.032, 0.038], 0, 0.46], celik: [[0.62, 0.61, 0.595], 1, 0.24], kaucuk: [[0.018, 0.018, 0.02], 0, 0.78],
  pirinc: [[0.78, 0.56, 0.24], 1, 0.32], aluminyum: [[0.66, 0.67, 0.68], 0.92, 0.46], sari: [[0.80, 0.50, 0.03], 0, 0.4],
};
const v = new Vector3();

function akisMalzemesi(renk) {
  const u = { uZaman: { value: 0 }, uAktif: { value: 0 }, uRenk: { value: new Color(...renk) } };
  const m = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.34 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float yol;\nvarying float vYol;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvYol = yol;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vYol;\nuniform float uZaman, uAktif;\nuniform vec3 uRenk;')
      .replace('#include <color_fragment>', `#include <color_fragment>
  float faz = fract( vYol * 0.30 - uZaman );
  float dalga = smoothstep( 0.0, 0.62, faz ) * ( 1.0 - smoothstep( 0.66, 1.0, faz ) );
  diffuseColor.rgb = mix( vec3( 0.50, 0.51, 0.52 ), uRenk, smoothstep( 0.0, 1.0, uAktif ) );`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += ( uRenk * 0.22 + mix( uRenk, vec3( 1.0 ), 0.24 ) * dalga * 0.42 ) * uAktif;');
  };
  m.customProgramCacheKey = () => 'akis';
  m.userData.u = u;
  return m;
}

function petekMalzemesi(uIsi) {
  const m = new MeshStandardMaterial({ color: new Color(0.86, 0.86, 0.85), roughness: 0.4, vertexColors: true, side: DoubleSide });
  m.onBeforeCompile = (s) => {
    s.uniforms.uIsi = uIsi;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 isi;\nvarying float vIsi;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvIsi = 1.0 - isi.y; // glTF v ekseni ters');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vIsi;\nuniform float uIsi;')
      .replace('#include <color_fragment>', `#include <color_fragment>
  { vec3 alt = vec3( 0.80, 0.815, 0.83 ), orta = vec3( 0.88, 0.80, 0.745 ), ust = vec3( 0.90, 0.33, 0.17 );
    vec3 c = vIsi < 0.45 ? mix( alt, orta, vIsi / 0.45 ) : mix( orta, ust, ( vIsi - 0.45 ) / 0.55 );
    diffuseColor.rgb = mix( diffuseColor.rgb, c * diffuseColor.rgb / 0.86, uIsi ); }`);
  };
  m.customProgramCacheKey = () => 'petek';
  return m;
}

// Peteğin üzerinde yükselen sıcak hava: yumuşak, düşük opaklıkta
const isiDalgasi = (uZaman, uIsi) => new ShaderMaterial({
  transparent: true, depthWrite: false, uniforms: { uZaman, uIsi },
  vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
  fragmentShader: `varying vec2 vU; uniform float uZaman, uIsi;
  float r( vec2 p ){ return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
  float g( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( r( i ), r( i + vec2( 1, 0 ) ), f.x ), mix( r( i + vec2( 0, 1 ) ), r( i + vec2( 1, 1 ) ), f.x ), f.y ); }
  void main(){
    vec2 p = vec2( vU.x * 9.0, vU.y * 2.2 - uZaman * 0.9 );
    p.x += ( g( p * 0.6 ) - 0.5 ) * 1.6 * vU.y;
    float d = smoothstep( 0.32, 0.86, g( p ) * 0.65 + g( p * 2.1 + 7.0 ) * 0.35 );
    float kenar = smoothstep( 0.0, 0.12, vU.x ) * smoothstep( 1.0, 0.88, vU.x );
    float sol = smoothstep( 0.0, 0.05, vU.y ) * pow( 1.0 - vU.y, 1.5 );
    gl_FragColor = vec4( 0.94, 0.33, 0.10, d * sol * kenar * uIsi * 0.36 );
  }`,
});

export async function sistemKur(el, kombi, { sistem }) {
  const kok = el.closest('[data-sistem]');
  const tuval = el.querySelector('canvas');
  const etiket = Object.fromEntries([...el.querySelectorAll('[data-etiket]')].map((b) => [b.dataset.etiket, b]));
  const dugumler = await modelYukle(sistem);
  const sahne = new Scene();
  sahne.environment = kombi.sahne.environment; sahne.environmentIntensity = 1.15;
  const mat = {}, su = {};
  const uIsi = { value: 1 }, uZaman = { value: 0 };
  const malzeme = (ad) => (mat[ad] ||= (() => { const [r, m, p, isik] = TABAN[ad] || TABAN.beyaz; return new MeshStandardMaterial({ color: new Color(...r), metalness: m, roughness: p, vertexColors: true, ...(isik ? { emissive: new Color(...isik) } : {}) }); })());
  for (const d of dugumler) {
    const g = new Group(); g.position.set(...d.yer);
    for (const p of d.ilkel) {
      let m;
      if (p.m === 'akis') {
        const ad = d.ad.replace(/^su_/, '');
        const n = p.geo.attributes.uv.count, yol = new Float32Array(n);
        for (let i = 0; i < n; i++) yol[i] = p.geo.attributes.uv.getX(i);
        p.geo.setAttribute('yol', new p.geo.attributes.position.constructor(yol, 1)); p.geo.deleteAttribute('uv'); p.geo.deleteAttribute('color');
        m = akisMalzemesi((HAT[ad] || HAT.gidis)[0]); su[ad] = { u: m.userData.u, g, y: new Yay(HAT[ad]?.[1] ?? 0, 18) };
      } else if (p.m === 'petek') {
        p.geo.setAttribute('isi', p.geo.attributes.uv); p.geo.deleteAttribute('uv');
        m = mat.petek ||= petekMalzemesi(uIsi);
      } else m = malzeme(p.m);
      const x = new Mesh(p.geo, m);
      x.castShadow = !(d.ad === 'oda' && ['duvar', 'zemin', 'camgri'].includes(p.m)); x.receiveShadow = true;
      g.add(x);
    }
    sahne.add(g);
    if (d.ad === 'radyator') { const k = g.clone(); k.position.x += 7.6; sahne.add(k); }
  }
  for (const x of [7.7, 15.3]) {
    const m = new Mesh(new PlaneGeometry(5.7, 3.6), isiDalgasi(uZaman, uIsi));
    m.position.set(x, -3.1 + 1.85, -0.45); m.renderOrder = 3; sahne.add(m);
  }
  const ana = new SpotLight(new Color(1, 0.985, 0.96), 1500, 0, 0.62, 0.7, 2); ana.position.set(-13, 21, 20); ana.target.position.set(4, -1, 0);
  ana.castShadow = !motor.hafif; ana.shadow.mapSize.set(2048, 2048); ana.shadow.bias = -0.0005; ana.shadow.normalBias = 0.05; ana.shadow.radius = 5; ana.shadow.camera.near = 12; ana.shadow.camera.far = 60;
  sahne.add(ana, ana.target, new AmbientLight(0xeaf1fb, 0.95));
  const kamera = new PerspectiveCamera(21, 1, 10, 140);

  const y = { px: new Yay(0, 22), py: new Yay(0, 22), dx: new Yay(0, 60), dy: new Yay(0, 60), isi: new Yay(1, 3), kay: new Yay(0, 40) };
  let kip = 'isitma', t = 0;
  const api = {
    kip(k) {
      kip = k; const i = k === 'isitma' ? 1 : 2;
      for (const ad in su) { const h = HAT[ad]?.[i] ?? 0; if (azHareket.matches) su[ad].y.ata(h); else su[ad].y.git(h); }
      if (azHareket.matches) y.isi.ata(i === 1 ? 1 : 0.3); else y.isi.git(i === 1 ? 1 : 0.3);
      motor.uyan();
    },
  };

  let tut = null;
  el.addEventListener('pointerdown', (e) => { if (!e.button && !e.target.closest('button, a')) tut = { id: e.pointerId, x: e.clientX, dx: y.dx.h }; });
  el.addEventListener('pointermove', (e) => {
    if (!tut || tut.id !== e.pointerId) return;
    const ax = e.clientX - tut.x; if (Math.abs(ax) < 5) return;
    el.setPointerCapture?.(tut.id); y.dx.git(sinirla(tut.dx + ax * 0.1, -26, 42), 300); motor.uyan();
  });
  for (const o of ['pointerup', 'pointercancel']) el.addEventListener(o, () => { tut = null; });
  el.addEventListener('keydown', (e) => {
    if (e.target !== el) return;
    const h = { ArrowLeft: -8, ArrowRight: 8 }[e.key];
    if (h) { e.preventDefault(); y.dx.git(sinirla(y.dx.h + h, -26, 42)); motor.uyan(); }
    if (e.key === 'Home') { e.preventDefault(); y.dx.git(0); motor.uyan(); }
  });

  const durum = { kapak: 1, ayrik: 0, secim: {}, vurgu: {}, yatay: 0, dikey: 0, uzaklik: 60, hedef: [0, 0, 0], fov: 21, oran: 1 };
  let biriken = 0;
  const alan = motor.ekle({
    el, tuval,
    adim(dt) {
      let h = false;
      for (const k in y) h = y[k].adim(dt) || h;
      for (const k in su) h = su[k].y.adim(dt) || h;
      if (azHareket.matches) return h;
      t += dt; biriken += dt;
      if (biriken > 0.03) { kombi.alevAdim(biriken); biriken = 0; alan.kirli = true; } // akış saniyede ~30 kare yeter
      return 'sessiz';
    },
    ciz(r, en, boy) {
      uZaman.value = t * 1.0; uIsi.value = y.isi.d;
      for (const ad in su) { const s = su[ad]; s.u.uZaman.value = (t * 0.62) % 1; s.u.uAktif.value = s.y.d; if (ad === 'akan') s.g.visible = s.y.d > 0.5; if (ad.startsWith('k_plaka')) s.g.visible = s.y.d > 0.02; }
      const g = en / boy < 1.12 ? DAR : GENIS;
      // kombi modeli bu sahneye ödünç alınır
      durum.vurgu.esanjor = 0.18; kombi.uygula(durum, 1, 1); kombi.kok.updateMatrixWorld();
      const alevli = kombi.alev; const alevOn = alevli.parent;
      sahne.add(kombi.kok, alevli);
      const a = (g.yatay + y.dx.d + y.kay.d * 7) * RAD, d = (g.dikey + y.dy.d) * RAD, h = g.hedef;
      kamera.position.set(h[0] + Math.sin(a) * Math.cos(d) * g.uzaklik, h[1] + Math.sin(d) * g.uzaklik, h[2] + Math.cos(a) * Math.cos(d) * g.uzaklik);
      kamera.lookAt(h[0], h[1], h[2]);
      const o = en / boy, yari = Math.tan((g.fov * RAD) / 2);
      kamera.fov = (2 * Math.atan(o >= g.oran ? yari : (yari * g.oran) / o)) / RAD; kamera.aspect = o; kamera.updateProjectionMatrix(); kamera.updateMatrixWorld();
      r.render(sahne, kamera);
      kombi.sahne.add(kombi.kok); alevOn.add(alevli);
      for (const ad in etiket) {
        const e = ETIKET[ad]; if (!e) continue;
        v.set(...e).project(kamera);
        const x = (v.x * 0.5 + 0.5) * en, yy = (-v.y * 0.5 + 0.5) * boy;
        etiket[ad].style.transform = `translate3d(${x.toFixed(1)}px, ${yy.toFixed(1)}px, 0)`;
        etiket[ad].style.visibility = x < 4 || x > en - 4 ? 'hidden' : 'visible';
      }
    },
    kapat() { el.classList.remove('uc--hazir'); },
  });
  motor.kaydir(el, y.kay);
  requestAnimationFrame(() => el.classList.add('uc--hazir'));
  api.alan = alan;
  return api;
}
export { karis };
