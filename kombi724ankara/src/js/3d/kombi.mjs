// Kombi modeli: bir kez kurulur; her sahne kendi durumunu (kapak, ayrılma, seçim, kamera) uygulayıp çizer.
import { AmbientLight, Color, DirectionalLight, Group, Mesh, PerspectiveCamera, PointLight, Scene, SpotLight, Vector3 } from 'three';
import { modelYukle } from './model.mjs';
import { alevKur } from './alev.mjs';
import { duvarGolgesi, geceOrtami, malzemeFabrikasi, studyoOrtami } from './malzeme.mjs';
import { motor } from './motor.mjs';
import { karis, sinirla, yumusak } from './yay.mjs';
import { AYRIK, NOKTA, ONE, PARCALAR } from './yerlesim.mjs';

const RAD = Math.PI / 180;
const v = new Vector3(), v2 = new Vector3();
// İki ışık düzeni: beyaz sayfadaki stüdyo ve ana ekrandaki gece. Yalnız değerler değişir; ışık sayısı aynı kalır, gölgelendirici yeniden derlenmez.
// ana: gölge üreten spot (uzaklıkla azalır, ön yüzde Cycles'taki gibi yumuşak geçiş verir), ic: karşıdan dolgu, alev: brülörün ışığı
const ISIK = {
  gun: { ana: [[1, 0.99, 0.975], 294, [-7.5, 10.5, 9], [0, 4.2, 0.5], 0.42, 0.6], ic: [[1, 0.965, 0.92], 0.95, [-1.5, 5, 9], [0.2, 3.4, 0]], alev: [13, 3.4], dolgu: 0.12 },
  gece: { ana: [[1, 0.84, 0.66], 700, [-1.2, 0.6, 12], [1.1, 3.9, 0.4], 0.436, 1], ic: [[0.80, 0.90, 1], 0.12, [2.6, 5.2, 14], [0.2, 3.7, 0]], alev: [12, 1.6], dolgu: 0.04 },
};

export class Kombi {
  static async yukle({ model, doku, golge, renderer }) {
    const k = new Kombi();
    const [dugumler] = await Promise.all([modelYukle(model)]);
    const hafif = k.hafif = motor.hafif, fab = malzemeFabrikasi({ ince: hafif, atlasUrl: doku, renderer });
    k.sahne = new Scene();
    k.ortam = { gun: studyoOrtami(renderer) }; k.renderer = renderer;
    k.kok = new Group(); k.sahne.add(k.kok); // ısıtma sistemi sahnesi bu kökü çizim sırasında ödünç alır
    k.d = {}; k.koyu = { value: 0 }; // 1: lacivert zemin
    for (const n of dugumler) {
      const g = new Group();
      const u = { vurgu: { value: 0 }, sonuk: { value: 0 }, koyu: k.koyu };
      g.position.set(...n.yer);
      g.userData = { u, yer: new Vector3(...n.yer), mat: [] };
      for (const p of n.ilkel) {
        const mat = fab.olustur(p.m, u);
        const m = new Mesh(p.geo, mat);
        m.castShadow = n.ad !== 'baca' && p.m !== 'saydam'; m.receiveShadow = true;
        if (p.m === 'saydam') { m.renderOrder = 20; k.pencere = m; }
        if (p.m === 'dolu') { m.renderOrder = 21; m.visible = false; k.dokumKapak = m; }
        g.userData.mat.push(mat); g.add(m);
      }
      k.d[n.ad] = g; k.kok.add(g);
    }
    k.alevler = alevKur(); k.d.yanma.add(k.alevler.g);
    k.duvar = duvarGolgesi(golge); k.sahne.add(k.duvar);
    const ana = k.ana = new SpotLight(0xffffff, 1, 0, 0.42, 0.6, 2);
    ana.castShadow = !hafif; ana.shadow.mapSize.set(1536, 1536); ana.shadow.bias = -0.0004; ana.shadow.normalBias = 0.035; ana.shadow.radius = 4;
    ana.shadow.camera.near = 5; ana.shadow.camera.far = 28;
    k.ic = new DirectionalLight(0xffffff, 0);
    k.alev = new PointLight(new Color(1, 0.30, 0.055), 0, 3.4, 1.7); k.alev.position.set(0.3, 4.72, -0.2);
    k.dolgu = new AmbientLight(0xe6f0ff, 0.12);
    k.sahne.add(ana, ana.target, k.ic, k.ic.target, k.alev, k.dolgu); k.isikla('gun');
    k.kamera = new PerspectiveCamera(24, 1, 1, 90);
    k.dokuHazir = new Promise((r) => { if (fab.atlas.image?.complete) r(); else fab.atlas.hazir = r; setTimeout(r, 4000); });
    return k;
  }

  /** Işık düzenini değiştirir: 'gun' ya da 'gece'. */
  isikla(ad) {
    if (this.duzen === ad) return;
    this.duzen = ad;
    const { ana, ic, dolgu } = this.isik = ISIK[ad];
    this.sahne.environment = this.ortam[ad] ||= geceOrtami(this.renderer);
    this.ana.color.setRGB(...ana[0]); this.ana.intensity = ana[1]; this.ana.position.set(...ana[2]); this.ana.target.position.set(...ana[3]); this.ana.angle = ana[4]; this.ana.penumbra = ana[5];
    this.ic.color.setRGB(...ic[0]); this.ic.position.set(...ic[2]); this.ic.target.position.set(...ic[3]);
    this.dolgu.intensity = dolgu; this.alev.distance = this.isik.alev[1];
    this.d.tesisat.visible = ad === 'gece'; // vanalar ve inen borular yalnız ana ekranda
  }

  /** Alevin zamanını ilerletir; yeni kare gerekiyorsa true (saniyede ~25 kare yeter). */
  alevAdim(dt) {
    this.biriken = (this.biriken || 0) + dt;
    if (this.biriken < 0.038) return false;
    this.alevler.u.zaman.value += Math.min(this.biriken, 0.1); this.biriken = 0;
    return true;
  }

  /** durum: { gece, koyu, kapak, ayrik, secim:{ad:0..1}, vurgu, yatay, dikey, uzaklik, hedef:[x,y,z], fov, oran } */
  uygula(s, en, boy) {
    const { d } = this;
    this.isikla(s.gece ? 'gece' : 'gun'); this.koyu.value = s.koyu ? 1 : 0;
    // kapak: öne çıkar, sola kayar ve kaybolur
    const kp = d.kapak, t = s.kapak;
    const one = yumusak(t, 0, 0.5), yana = yumusak(t, 0.34, 1);
    kp.position.set(-6.2 * yana, 3.6 + 0.25 * yana, 1.3 + 2.1 * one - 0.4 * yana);
    kp.rotation.y = 38 * RAD * yana;
    const op = 1 - yumusak(t, 0.62, 1);
    kp.visible = op > 0.004;
    for (const m of kp.userData.mat) { const say = op < 0.999; if (m.transparent !== say) { m.transparent = say; m.needsUpdate = true; } m.opacity = op; }
    for (const m of kp.children) m.castShadow = !this.hafif && op > 0.6;

    const secili = Math.max(0, ...PARCALAR.map((p) => s.secim?.[p] || 0));
    PARCALAR.forEach((ad, i) => {
      const g = d[ad], a = AYRIK[ad], o = ONE[ad], sec = s.secim?.[ad] || 0;
      const e = yumusak(s.ayrik, i * 0.045, 0.73 + i * 0.045);
      g.position.copy(g.userData.yer);
      g.position.x += a[0] * e + o[0] * sec; g.position.y += a[1] * e + o[1] * sec; g.position.z += a[2] * e + o[2] * sec;
      g.rotation.y = (a[3] * e + o[3] * sec) * RAD;
      g.userData.u.vurgu.value = Math.max(sec * 0.55, s.vurgu?.[ad] || 0);
      g.userData.u.sonuk.value = secili * (1 - sec) * 0.72;
    });
    for (const ad of ['govde', 'borular', 'baca']) d[ad].userData.u.sonuk.value = secili * 0.72;
    this.duvar.material.uniforms.guc.value = 0.62 * (1 - secili) * yumusak(Math.cos(s.yatay * RAD), 0.2, 0.7);
    this.duvar.visible = !s.golgesiz && this.duvar.material.uniforms.guc.value > 0.005;
    this.ic.intensity = this.isik.ic[1] * yumusak(t, 0.3, 1);
    // alev: kapak açılınca görünür, brülör yerinden çıkınca söner; ışığı hafifçe titrer
    const z = this.alevler.u.zaman.value, guc = yumusak(t, 0.3, 0.9) * (1 - yumusak(s.ayrik, 0.06, 0.2)) * (1 - yumusak(secili, 0.05, 0.5));
    this.alevler.u.guc.value = guc; this.alevler.g.visible = guc > 0.02;
    this.alev.intensity = this.isik.alev[0] * yumusak(t, 0.3, 0.9) * (1 - 0.6 * secili) * (1 + 0.07 * Math.sin(z * 9.1) + 0.05 * Math.sin(z * 14.7 + 1.3) * guc);

    // yanma odası kapağı: yerindeyken alevi gösteren pencere, brülör sökülünce gerçek döküm kapak
    const dolu = yumusak(s.ayrik, 0.03, 0.2), dk = this.dokumKapak;
    dk.visible = dolu > 0.004; dk.material.opacity = dolu; dk.material.depthWrite = dolu > 0.5; this.pencere.visible = dolu < 0.996;

    // kamera: hedef etrafında yörünge; alan dar ise taban kare hep sığar ("contain")
    const k = this.kamera, y = s.yatay * RAD, p = s.dikey * RAD;
    v.set(...s.hedef);
    k.position.set(v.x + Math.sin(y) * Math.cos(p) * s.uzaklik, v.y + Math.sin(p) * s.uzaklik, v.z + Math.cos(y) * Math.cos(p) * s.uzaklik);
    k.lookAt(v);
    const oran = en / boy, yari = Math.tan((s.fov * RAD) / 2);
    k.fov = (2 * Math.atan(oran >= s.oran ? yari : (yari * s.oran) / oran)) / RAD;
    k.aspect = oran;
    k.updateProjectionMatrix(); k.updateMatrixWorld();
  }

  ciz(r) { this.duvar.material.uniforms.alan.value = [r.domElement.width, r.domElement.height]; r.render(this.sahne, this.kamera); }

  /** İşaret noktalarının ekran konumu (piksel). uygula() sonrası çağrılır. */
  noktalar(en, boy) {
    this.kok.updateMatrixWorld();
    return PARCALAR.map((ad) => {
      const n = NOKTA[ad];
      v2.set(n[0], n[1], n[2]).applyMatrix4(this.d[ad].matrixWorld).project(this.kamera);
      return { ad, x: (v2.x * 0.5 + 0.5) * en, y: (-v2.y * 0.5 + 0.5) * boy, on: v2.z < 1 };
    });
  }

  /** Seçilen parçanın odak hedefi ve uzaklığı (ayrık ve öne alınmış hâl için). */
  odak(ad) {
    const g = this.d[ad], a = AYRIK[ad], o = ONE[ad], n = NOKTA[ad];
    const dx = ad === 'tank' ? 0 : ad === 'fan' ? -0.05 : ad === 'yanma' ? 0 : 0;
    return { hedef: [g.userData.yer.x + a[0] + o[0] + dx, g.userData.yer.y + a[1] + o[1], g.userData.yer.z + a[2] + o[2]], uzaklik: sinirla((n[3] / Math.sin(12 * RAD)) * 1.28, 8.5, 16) };
  }
}
