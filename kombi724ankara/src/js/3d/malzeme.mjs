// Stüdyo ortamı ve malzemeler. Değerler scripts/3d/kombi.py ve studyo.py ile aynı kaynaktan gelir.
import { BackSide, Color, DoubleSide, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, BoxGeometry, PlaneGeometry, PMREMGenerator, RepeatWrapping, SRGBColorSpace, Scene, ShaderMaterial, SphereGeometry, TextureLoader, CanvasTexture } from 'three';

// ad: [renk (doğrusal), metal, pürüz, vernik, vernik pürüzü]
const M = {
  emaye: [[0.86, 0.865, 0.86], 0, 0.34, 0.55, 0.12],
  emaye_yan: [[0.0065, 0.028, 0.083], 0.25, 0.34, 0.5, 0.12],
  cam: [[0.006, 0.0065, 0.008], 0, 0.08, 1, 0.03],
  atlas: [[1, 1, 1], 0, 0.42, 0, 0],
  ekran: [[0.004, 0.0045, 0.006], 0, 0.1, 0, 0],
  sac: [[0.56, 0.575, 0.59], 0.85, 0.42, 0, 0],
  celik: [[0.62, 0.61, 0.595], 1, 0.26, 0, 0],
  aluminyum: [[0.66, 0.67, 0.68], 0.92, 0.46, 0, 0],
  bakir: [[0.83, 0.40, 0.23], 1, 0.3, 0, 0],
  pirinc: [[0.78, 0.56, 0.24], 1, 0.32, 0, 0],
  grafit: [[0.028, 0.032, 0.038], 0, 0.46, 0, 0],
  dokum: [[0.055, 0.06, 0.068], 0.35, 0.52, 0, 0],
  plastik: [[0.80, 0.80, 0.78], 0, 0.45, 0, 0],
  kaucuk: [[0.018, 0.018, 0.02], 0, 0.78, 0, 0],
  tank: [[0.42, 0.435, 0.45], 0.1, 0.36, 0, 0],
  turuncu: [[0.76, 0.036, 0.0015], 0, 0.4, 0, 0],
  isik: [[0.2, 0.04, 0.005], 0, 0.5, 0, 0],
  brulor: [[0.60, 0.565, 0.52], 0.9, 0.38, 0, 0],
  seramik: [[0.88, 0.87, 0.83], 0, 0.25, 0, 0],
  kart: [[0.012, 0.09, 0.06], 0, 0.4, 0, 0],
  mavi: [[0.03, 0.14, 0.42], 0, 0.4, 0, 0],
  sari: [[0.80, 0.42, 0.02], 0, 0.4, 0, 0],
  saydam: [[0.02, 0.03, 0.05], 0, 0.05, 0, 0],
  dolu: [[0.66, 0.67, 0.68], 0.92, 0.46, 0, 0],
};

// Yüzey dokusu (kombi.py'deki gürültünün karşılığı) — ad: [ölçek, kabartma, pürüz oynaması]
const DOKU = { aluminyum: [34, 0.045, 0.10], dolu: [34, 0.045, 0.10], dokum: [30, 0.10, 0.12], tank: [40, 0.02, 0.06], sac: [3.2, 0, 0.20], celik: [4, 0, 0.14], bakir: [3.5, 0, 0.16] };
const GURULTU = `varying vec3 vYer; uniform vec3 uDoku; uniform mat3 normalMatrix;
float hs( vec3 p ){ p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
float gr( vec3 x ){ vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( mix( hs( i ), hs( i + vec3( 1, 0, 0 ) ), f.x ), mix( hs( i + vec3( 0, 1, 0 ) ), hs( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
    mix( mix( hs( i + vec3( 0, 0, 1 ) ), hs( i + vec3( 1, 0, 1 ) ), f.x ), mix( hs( i + vec3( 0, 1, 1 ) ), hs( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }`;

/** Işık panellerinden ortam haritası. gok: [renk, alt parlaklık, üst parlaklık]; panel: [x, y, z, en, boy, parlaklık]. */
function ortam(renderer, [renk, alt, ust], paneller) {
  const s = new Scene();
  const kure = new Mesh(new SphereGeometry(60, 24, 16), new ShaderMaterial({
    side: BackSide, depthWrite: false,
    vertexShader: 'varying float y; void main(){ y = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying float y; uniform vec3 renk; uniform float alt, ust; void main(){ gl_FragColor = vec4(renk * mix(alt, ust, y * .5 + .5), 1.); }',
    uniforms: { renk: { value: renk }, alt: { value: alt }, ust: { value: ust } },
  }));
  s.add(kure);
  for (const [x, y, z, w, h, r] of paneller) {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(...r), side: DoubleSide }));
    m.position.set(x, y - 3.6, z); m.lookAt(0, 0, 0); s.add(m);
  }
  const p = new PMREMGenerator(renderer);
  const t = p.fromScene(s, 0.015, 0.1, 100);
  p.dispose();
  s.traverse((x) => { if (x.isMesh) { x.geometry.dispose(); x.material.dispose(); } });
  return t.texture;
}

/** Cycles stüdyosundaki softbox'ların ve koyu kenar panellerinin aynı yön ve parlaklıkta ortam haritası. */
export const studyoOrtami = (renderer) => ortam(renderer, [[0.90, 0.945, 1], 0.16, 0.62], [
  [-7.5, 10.5, 9, 5, 6.5, [5.5, 5.45, 5.35]], // ana ışığın kalanı gölgeli spot ışıktan gelir
  [8.5, 6, 3.6, 1.6, 9, [8.7, 9.05, 9.45]], [0.5, 13, 2.5, 7, 5, [4.32, 4.32, 4.32]], [3, 3.4, 14, 8, 8, [0.97, 0.985, 1]],
  // koyu paneller: beyaz yüzeylerin ve metalin kenarı beyaz sayfada belli olsun
  [6.2, 3.2, 4.6, 1.5, 14, [0.004, 0.012, 0.03]], [-6.4, 3.2, 3.2, 1.6, 14, [0.004, 0.012, 0.03]],
]);
/** Ana ekranın gece ışığı (scripts/3d/studyo.py gece): sağda serin pencere, tepede ve önde dolgu, lacivert ortam. Sıcak çalışma lambası spot ışıktan gelir. */
export const geceOrtami = (renderer) => ortam(renderer, [[0.24, 0.40, 0.74], 0.05, 0.24], [
  [9.5, 8.2, 2, 3.2, 6, [3.06, 4.45, 6.96]], [-3.5, 13, 3, 4, 2, [2.98, 4.06, 5.97]], [2.6, 5.2, 14, 5, 5, [3.9, 4.4, 4.9]],
]);

function delikDokusu() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#15110f';
  for (const [x, y] of [[16, 16], [48, 16], [0, 48], [32, 48], [64, 48]]) { g.beginPath(); g.arc(x, y, 6.4, 0, 7); g.fill(); }
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(1, 9); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  return t;
}

/** Her düğüm için ayrı uniform'lar (vurgu, sönüklük) kullanan malzeme üreticisi. */
export function malzemeFabrikasi({ ince, atlasUrl, renderer }) {
  const atlas = new TextureLoader().load(atlasUrl, () => atlas.hazir?.());
  atlas.flipY = false; // UV'ler glTF düzeninde
  atlas.colorSpace = SRGBColorSpace; atlas.minFilter = LinearMipmapLinearFilter; atlas.magFilter = LinearFilter;
  atlas.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const delik = delikDokusu();

  const yama = (mat, u) => {
    const doku = !ince && DOKU[mat.name];
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uVurgu = u.vurgu; sh.uniforms.uSonuk = u.sonuk;
      if (doku) { // döküm ve sac yüzeyde ince pütür; piksel ayrıntıyı göstermeyecek kadar uzaktaysa kendiliğinden söner
        sh.uniforms.uDoku = { value: doku };
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vYer;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvYer = position;');
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', '#include <common>\n' + GURULTU)
          .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
  vec3 yp = vYer * uDoku.x;
  float yk = 1.0 - smoothstep( 0.35, 1.0, max( length( dFdx( yp ) ), length( dFdy( yp ) ) ) ), yh = gr( yp );
  roughnessFactor = clamp( roughnessFactor + ( yh * 0.65 + gr( yp * 2.03 + 7.0 ) * 0.35 - 0.5 ) * uDoku.z * yk, 0.06, 1.0 );`)
          .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  if ( uDoku.y > 0.0 ) { vec3 eg = normalMatrix * ( vec3( gr( yp + vec3( 0.3, 0, 0 ) ), gr( yp + vec3( 0, 0.3, 0 ) ), gr( yp + vec3( 0, 0, 0.3 ) ) ) - yh ) / 0.3;
    normal = normalize( normal - uDoku.y * yk * ( eg - dot( eg, normal ) * normal ) ); }`);
      }
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uVurgu;\nuniform float uSonuk;')
        .replace('#include <opaque_fragment>', `#include <opaque_fragment>
  { vec3 bak = normalize( vViewPosition );
    float kenar = pow( 1.0 - clamp( dot( normal, bak ), 0.0, 1.0 ), 3.2 );
    float gri = dot( gl_FragColor.rgb, vec3( 0.3, 0.59, 0.11 ) );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, mix( vec3( 0.50, 0.57, 0.67 ), vec3( 0.93, 0.945, 0.97 ), smoothstep( 0.0, 0.85, gri ) ), uSonuk ); // beyaz sayfada geri çekilen parça açılır
    gl_FragColor.rgb = mix( gl_FragColor.rgb, vec3( 0.80, 0.045, 0.002 ), min( 1.0, uVurgu * kenar * 1.35 ) ); }`);
    };
    mat.customProgramCacheKey = () => (doku ? 'k724d' : 'k724');
    return mat;
  };

  const olustur = (ad, u) => {
    const [r, metal, puruz, vernik, vp] = M[ad] || M.plastik;
    const o = { color: new Color(...r), metalness: metal, roughness: puruz, vertexColors: true };
    if (ad === 'atlas') o.map = atlas;
    if (ad === 'brulor') o.map = delik;
    if (ad === 'ekran') { o.emissive = new Color(1, 1, 1); o.emissiveMap = atlas; o.emissiveIntensity = 1.15; }
    if (ad === 'saydam') { o.transparent = true; o.opacity = 0.10; o.depthWrite = false; o.envMapIntensity = 1.3; } // brülör penceresi: alev arkasından görünür
    if (ad === 'dolu') { o.transparent = true; o.opacity = 0; } // aynı kapağın döküm yüzü: brülör sökülünce pencerenin yerini alır (kombi.mjs)
    if (ad === 'isik') { o.emissive = new Color(1, 0.15, 0.008); o.emissiveIntensity = 1.1; }
    if (ad === 'sac') o.side = DoubleSide; // ötekiler kapalı yüzey: arka yüz çizilirse kenarda koyu kırıntı oluşur
    const mat = vernik && !ince ? new MeshPhysicalMaterial({ ...o, clearcoat: vernik, clearcoatRoughness: vp }) : new MeshStandardMaterial(o);
    mat.name = ad;
    return yama(mat, u);
  };
  return { olustur, atlas };
}

/** Duvara düşen yumuşak gölge (Cycles'ta bir kez çizilir): sayfa zemini duvar olur. Tuval kenarında söner. */
export function duvarGolgesi(url) {
  const doku = new TextureLoader().load(url);
  doku.minFilter = LinearFilter; doku.generateMipmaps = false;
  const m = new Mesh(new PlaneGeometry(13, 13), new ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false,
    uniforms: { doku: { value: doku }, guc: { value: 0.62 }, alan: { value: [1, 1] } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 u; uniform sampler2D doku; uniform float guc; uniform vec2 alan;
  float yum( float v, float e ){ return smoothstep( 0.0, e, v ); }
  void main(){
    vec2 k = min( u, 1.0 - u ), s = gl_FragCoord.xy / alan; s = min( s, 1.0 - s );
    float a = texture2D( doku, u ).g * guc * yum( k.x, 0.10 ) * yum( k.y, 0.10 ) * yum( s.x, 0.24 ) * yum( s.y, 0.22 );
    gl_FragColor = vec4( 0.043, 0.145, 0.271, a );
  }`,
  }));
  m.position.set(0, 3.6, -1.63); m.renderOrder = -1;
  return m;
}
