// 3D kombi: kaydırdıkça dönen, kapağı açılan ve parçaları ayrışan kombi çizimi (yalnızca CSS 3D + satır içi SVG).
// WebGL ve dış kütüphane yok. JS yoksa ya da "hareketi azalt" açıksa parçalar ayrışmış hâlde sabit görünür.
// Çizim temsilîdir: gerçek bir marka veya modelin iç yerleşimi değildir.
import { html } from '../lib/html.mjs';
import { icon } from './icons.mjs';
import { waHref } from './components.mjs';
import { serviceBySlug } from '../content/services.mjs';

// Ön yüz 100 × 160 birimlik bir ızgara: l/t/w/h yüzde (yükseklik için 160'a göre), z ve patlama değerleri kombi genişliğinin katı.
const PARCALAR = [
  {
    id: 'esanjor', ad: 'Ana eşanjör', hizmet: ['kombi-bakimi', 'Kombi bakımı'],
    metin: 'Brülörün ısısını tesisat suyuna aktarır. Üzerinde kurum ve kireç biriktikçe kombi aynı ısı için daha çok gaz yakar; bakımda temizlenir.',
    l: 18, t: 17, w: 64, h: 16, z: -0.02, dz: 0.16, dx: 0, dy: -0.2,
  },
  {
    id: 'yanma', ad: 'Brülör ve yanma odası', hizmet: ['kombi-bakimi', 'Kombi bakımı'],
    metin: 'Gazın yandığı bölümdür. Alev düzeni, ateşleme ve yanma kontrolü bakımda tek tek kontrol edilir.',
    l: 22, t: 34, w: 56, h: 30, z: -0.07, dz: 0.02, dx: 0, dy: 0,
  },
  {
    id: 'fan', ad: 'Fan motoru', hizmet: ['kombi-tamirati', 'Kombi tamiri'],
    metin: 'Yanma için gereken havayı alır, atık gazı bacaya gönderir. Fan sesi ya da fan arızası kombinin hiç yanmamasına yol açabilir.',
    l: 32, t: 3, w: 36, h: 13, z: 0.04, dz: 0.3, dx: 0.04, dy: -0.42,
  },
  {
    id: 'tank', ad: 'Genleşme tankı', hizmet: ['kombi-ariza-tespiti', 'Arıza tespiti'],
    metin: 'Isınan suyun genleşmesini karşılar. Ön basıncı düşerse kombinin su basıncı sık sık düşer ya da emniyet ventilinden su gelir.',
    l: 20, t: 14, w: 60, h: 42, z: -0.17, dz: 0.06, dx: -0.5, dy: -0.22,
  },
  {
    id: 'pompa', ad: 'Sirkülasyon pompası', hizmet: ['petek-temizligi', 'Petek temizliği'],
    metin: 'Sıcak suyu peteklere gönderir. Tortuyla tıkanan petekler pompayı zorlar; bu yüzden petek temizliği ile kombi bakımı birlikte önerilir.',
    l: 7, t: 67, w: 34, h: 19, z: 0.01, dz: 0.2, dx: -0.36, dy: 0.12,
  },
  {
    id: 'plaka', ad: 'Plakalı eşanjör', hizmet: ['kombi-tamirati', 'Kombi tamiri'],
    metin: 'Musluk suyunu ısıtır. Sıcak su geç geliyor, ılık kalıyor ya da sıcaklığı dalgalanıyorsa ilk bakılan parçalardandır.',
    l: 46, t: 63, w: 22, h: 14, z: -0.04, dz: 0.12, dx: 0.1, dy: 0.1,
  },
  {
    id: 'anakart', ad: 'Anakart', hizmet: ['kombi-anakart-tamiri', 'Anakart tamiri'],
    metin: 'Kombinin beynidir: sensörleri okur, fanı, pompayı ve gaz valfini yönetir. Kart arızasında önce onarım seçeneği değerlendirilir.',
    l: 34, t: 76, w: 58, h: 19, z: 0.1, dz: 0.44, dx: 0.26, dy: 0.26,
  },
];
const PARCA = Object.fromEntries(PARCALAR.map((p, i) => [p.id, { ...p, no: i + 1 }]));

// Hizmet sayfalarında vurgulanan parçalar ve giriş metni
export const HIZMET_3D = {
  'kombi-tamirati': {
    baslik: 'Tamirde en sık bakılan parçalar',
    giris: 'Arızanın kaynağı çoğu zaman bu parçalardan birindedir. Teknisyenimiz parçayı ölçerek bulur, ücreti işlemden önce söyler.',
    parcalar: ['fan', 'pompa', 'plaka', 'anakart'],
  },
  'kombi-bakimi': {
    baslik: 'Bakımda temizlenen ve kontrol edilen parçalar',
    giris: 'Yıllık bakımda kombinin kapağı açılır; ısının üretildiği ve aktarıldığı parçalar temizlenir, ayarları kontrol edilir.',
    parcalar: ['esanjor', 'yanma', 'fan', 'tank'],
  },
  'kombi-revizyonu': {
    baslik: 'Revizyonda elden geçirilen parçalar',
    giris: 'Revizyon, kombinin ana parçalarının tamamının tek tek kontrol edildiği, gerekenlerin onarıldığı kapsamlı bir işlemdir.',
    parcalar: PARCALAR.map((p) => p.id),
  },
  'kombi-anakart-tamiri': {
    baslik: 'Anakart kombinin neresinde?',
    giris: 'Anakart, sensörlerden gelen bilgiyle fanı, pompayı ve gaz valfini yönetir. Kart arızası bu parçaların hepsini etkileyebilir.',
    parcalar: ['anakart', 'fan', 'pompa'],
  },
  'petek-temizligi': {
    baslik: 'Kirli petekler kombiyi nasıl zorlar?',
    giris: 'Tortuyla tıkanan petekler suyun dolaşımını zorlaştırır; yük en çok pompaya ve ana eşanjöre biner. Petek temizliği ile kombi bakımı birlikte yapıldığında etkisi tam görülür.',
    parcalar: ['pompa', 'esanjor'],
  },
  'kombi-ariza-tespiti': {
    baslik: 'Ölçerek kontrol ettiğimiz noktalar',
    giris: 'Arıza tespitinde parça tahminle değiştirilmez; kart, sensörler, fan ve pompa ölçü aletiyle tek tek kontrol edilir.',
    parcalar: ['anakart', 'fan', 'pompa', 'tank'],
  },
};

// Parça çizimleri: her biri kendi en-boy oranında (genişlik 100 birim).
const C = { bakir: '#c8742f', bakirA: '#e8a060', bakirK: '#8a4a1c', celik: '#8796ab', celikA: '#c3cddb', koyu: '#1f2b3d', kirmizi: '#c62f22', mavi: '#3d8bfd', yesil: '#1e7a4a', yesilA: '#2fa067' };
const oran = (p) => (p.h * 1.6) / p.w; // yükseklik / genişlik
function cizim(p) {
  const H = Math.round(100 * oran(p) * 10) / 10;
  const svg = (ic) => `<svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true" focusable="false">${ic}</svg>`;
  switch (p.id) {
    case 'esanjor': {
      let k = '';
      for (let x = 6; x < 96; x += 5) k += `<rect x="${x}" y="3" width="2.6" height="${H - 6}" rx="1" fill="${C.bakirA}"/>`;
      return svg(`<rect x="1" y="1" width="98" height="${H - 2}" rx="4" fill="${C.bakir}"/>${k}<rect x="1" y="${H / 2 - 3}" width="98" height="6" rx="3" fill="${C.bakirK}"/><circle cx="4" cy="${H / 2}" r="3.2" fill="${C.celikA}"/><circle cx="96" cy="${H / 2}" r="3.2" fill="${C.celikA}"/>`);
    }
    case 'yanma': {
      let a = '';
      for (let x = 12; x < 92; x += 9) a += `<path class="k3d__alev" d="M${x} ${H - 14} q4 -16 0 -24 q-4 8 -2 14 q-4 -4 -3 -10 q-7 10 1 20 z" fill="${C.mavi}"/>`;
      return svg(`<rect x="1" y="1" width="98" height="${H - 2}" rx="5" fill="${C.koyu}"/><rect x="5" y="5" width="90" height="${H - 10}" rx="3" fill="#2a3a52"/>${a}<rect x="8" y="${H - 14}" width="84" height="6" rx="3" fill="${C.celikA}"/>`);
    }
    case 'fan': {
      const cy = H / 2;
      let k = '';
      for (let i = 0; i < 8; i++) k += `<path d="M50 ${cy} q14 -4 18 -16 q-12 -2 -18 16z" fill="${C.celikA}" transform="rotate(${i * 45} 50 ${cy})"/>`;
      return svg(`<rect x="1" y="1" width="98" height="${H - 2}" rx="8" fill="${C.koyu}"/><g class="k3d__fan">${k}</g><circle cx="50" cy="${cy}" r="6" fill="${C.celik}"/><rect x="80" y="${cy - 8}" width="14" height="16" rx="3" fill="${C.celik}"/>`);
    }
    case 'tank':
      return svg(`<ellipse cx="50" cy="${H / 2}" rx="48" ry="${H / 2 - 2}" fill="${C.kirmizi}"/><ellipse cx="50" cy="${H / 2}" rx="40" ry="${H / 2 - 10}" fill="none" stroke="#e25a4d" stroke-width="2"/><circle cx="50" cy="${H / 2}" r="5" fill="${C.celikA}"/>`);
    case 'pompa':
      return svg(`<rect x="2" y="${H * 0.18}" width="56" height="${H * 0.64}" rx="10" fill="#2f5f93"/><circle cx="30" cy="${H / 2}" r="${H * 0.2}" fill="#9cc3ea"/><circle cx="30" cy="${H / 2}" r="${H * 0.08}" fill="#13315c"/><rect x="56" y="${H * 0.32}" width="40" height="${H * 0.36}" rx="5" fill="${C.celik}"/><rect x="88" y="${H * 0.22}" width="10" height="${H * 0.56}" rx="3" fill="${C.celikA}"/>`);
    case 'plaka': {
      let k = '';
      for (let y = 6; y < H - 4; y += 4.4) k += `<rect x="6" y="${y}" width="88" height="2.2" rx="1" fill="${C.celikA}"/>`;
      return svg(`<rect x="1" y="1" width="98" height="${H - 2}" rx="5" fill="${C.celik}"/>${k}`);
    }
    case 'anakart':
      return svg(`<rect x="1" y="1" width="98" height="${H - 2}" rx="4" fill="${C.yesil}"/><path d="M8 ${H * 0.3} h30 v${H * 0.3} h20 M60 ${H * 0.2} v${H * 0.5} h28 M14 ${H * 0.8} h50" stroke="${C.yesilA}" stroke-width="1.4" fill="none"/><rect x="38" y="${H * 0.25}" width="20" height="${H * 0.4}" rx="2" fill="#16202e"/><rect x="66" y="${H * 0.22}" width="12" height="${H * 0.22}" rx="1.5" fill="#16202e"/><rect x="10" y="${H * 0.55}" width="10" height="${H * 0.28}" rx="2" fill="#e8c860"/><circle cx="86" cy="${H * 0.72}" r="${H * 0.12}" fill="#9aa7b8"/><circle class="k3d__led" cx="90" cy="${H * 0.22}" r="2.6" fill="#7fd6a3"/>`);
    default:
      return '';
  }
}

// Ön kapak: parlak beyaz gövde, koyu cam kontrol paneli, parlayan ekran (marka ve logo yok)
const kapakSvg = `<svg viewBox="0 0 100 160" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs>
<linearGradient id="k3d-kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f1f4f8"/><stop offset="1" stop-color="#d9e0e8"/></linearGradient>
<linearGradient id="k3d-parla" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="k3d-cam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16324f"/><stop offset="1" stop-color="#0a1a2e"/></linearGradient>
<filter id="k3d-isilti" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<rect x="0" y="0" width="100" height="160" rx="8" fill="url(#k3d-kg)"/>
<path d="M6 3 H94 Q97 3 97 6 V40 Q60 30 3 46 V6 Q3 3 6 3Z" fill="#fff" opacity=".7"/>
<rect class="k3d__parilti" x="-40" y="0" width="34" height="160" fill="url(#k3d-parla)" transform="skewX(-18)"/>
<path d="M10 104 H90" stroke="#d2dae4" stroke-width=".8"/>
<rect x="12" y="112" width="76" height="34" rx="6" fill="url(#k3d-cam)"/>
<rect x="12.6" y="112.6" width="74.8" height="10" rx="5.4" fill="#fff" opacity=".06"/>
<g filter="url(#k3d-isilti)"><text x="20" y="133" font-family="Archivo, Arial, sans-serif" font-size="13" font-weight="800" fill="#ff8a55">60°</text>
<circle class="k3d__isaret" cx="78" cy="119" r="1.6" fill="#7fd6a3"/></g>
<text x="51" y="128" font-family="Archivo, Arial, sans-serif" font-size="5.4" font-weight="700" fill="#7fd6a3">1,5 bar</text>
<path d="M76 142 c-3 -3 -2 -6 0 -8 c0 2 1.6 3 2.4 1.6 c1.6 2.4 1.2 5 -2.4 6.4z" fill="#ff8a55"/>
<text x="51" y="136" font-family="Archivo, Arial, sans-serif" font-size="4" font-weight="600" fill="#9fb3c8">Kalorifer</text>
<circle cx="24" cy="152" r="3.2" fill="#fff" stroke="#b8c4d2" stroke-width="1"/><circle cx="76" cy="152" r="3.2" fill="#fff" stroke="#b8c4d2" stroke-width="1"/>
<rect x="40" y="150.6" width="20" height="2.8" rx="1.4" fill="#e03400"/>
</svg>`;

// Parçaya geçince kombinin döndüğü açı (derece): parça izleyiciye dönük görünsün
const ACI = {
  esanjor: [-14, 14], yanma: [0, 6], fan: [12, 18], tank: [34, 8], pompa: [26, 2], plaka: [-22, 4], anakart: [-30, 0],
};

function nesne(ilgili) {
  return html`<div class="k3d__sahne" aria-hidden="true" data-k3d-sahne>
  <span class="k3d__isik"></span>
  <span class="k3d__podyum"><i></i><i></i><i></i></span>
  <div class="k3d__egim">
    <div class="k3d__salinim">
      <div class="k3d__nesne">
        <i class="k3d__yuz k3d__yuz--arka"></i><i class="k3d__yuz k3d__yuz--sol"></i><i class="k3d__yuz k3d__yuz--sag"></i><i class="k3d__yuz k3d__yuz--ust"></i><i class="k3d__yuz k3d__yuz--alt"></i>
        <i class="k3d__boru"></i>
        ${PARCALAR.map((p, i) => html`<div class="k3d__p k3d__p--${p.id}${ilgili && !ilgili.includes(p.id) ? ' is-disari' : ''}" data-parca="${i}">${cizim(p)}<b class="k3d__no">${i + 1}</b><span class="k3d__etiket">${p.ad}</span></div>`)}
        <div class="k3d__kapak">${kapakSvg}</div>
      </div>
    </div>
  </div>
  <span class="k3d__ipucu">${icon('chev-l', 'ico ico--sm')}Kaydırın${icon('chev-r', 'ico ico--sm')}</span>
</div>`;
}

const kart = (p, { link = true } = {}) => html`<li class="k3d__kart" data-madde="${p.no - 1}" data-ry="${ACI[p.id][0]}" data-rx="${ACI[p.id][1]}"><span class="k3d__kart-ust"><span class="k3d__kart-no">${p.no}</span><span class="k3d__kart-tur">Parça</span></span><h3>${p.ad}</h3><p>${p.metin}</p>${link ? html`<a class="link-strong" href="/hizmetler/${p.hizmet[0]}/">${p.hizmet[1]}${icon('chev-r', 'ico ico--sm')}</a>` : ''}</li>`;

const girisKart = (adet) => html`<li class="k3d__kart k3d__kart--uc k3d__kart--giris" data-uc="giris" data-ry="-26" data-rx="8"><span class="k3d__kart-ust"><span class="k3d__kart-ikon">${icon('gear', 'ico')}</span><span class="k3d__kart-tur">Kapak kapalı</span></span><h3>Kapağı açın</h3><p>Kartı sola kaydırın: kapak açılır, ${adet} parça ayrışır ve her biri sırayla öne çıkar. En başa ya da en sona geldiğinizde kapak yeniden kapanır.</p><span class="k3d__surukle" aria-hidden="true">${icon('chev-l', 'ico ico--sm')}${icon('chev-l', 'ico ico--sm')}<span>Sola kaydırın</span></span></li>`;

const sonKart = ({ baslik, metin, waMsg, formHref }) => html`<li class="k3d__kart k3d__kart--uc k3d__kart--son" data-uc="son" data-ry="24" data-rx="6"><span class="k3d__kart-ust"><span class="k3d__kart-ikon">${icon('check', 'ico')}</span><span class="k3d__kart-tur">Kapak kapandı</span></span><h3>${baslik}</h3><p>${metin}</p><span class="k3d__eylem"><a class="k3d__wa" href="${waHref(waMsg)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-loc="kombi-3d">${icon('whatsapp', 'ico')}WhatsApp’tan yazın</a><a class="k3d__kayit" href="${formHref}" data-track="form_cta_click" data-loc="kombi-3d">${icon('form', 'ico')}Servis kaydı aç</a></span></li>`;

// Ortak yapı: başlık, 3D sahne ve yana kaydırılan kartlar (kapalı başlangıç → parçalar → kapalı son).
// Sayfanın dikey kaydırmasına karışmaz.
function bolum({ cls, id, baslik, giris, parcalar, ilgili, slug, son }) {
  const toplam = parcalar.length + 2;
  return html`<section class="k3d ${cls}"${id ? ` id="${id}"` : ''} aria-labelledby="k3d-baslik" data-k3d>
  <div class="wrap k3d__ic">
    <div class="k3d__metin">
      <h2 id="k3d-baslik">${baslik}</h2>
      <p class="k3d__giris">${giris}</p>
    </div>
    ${nesne(ilgili)}
    <div class="k3d__gezgin">
      <ol class="k3d__serit" data-k3d-serit tabindex="0" aria-label="Kombi parçaları: sağa sola kaydırın">${girisKart(parcalar.length)}${parcalar.map((p) => kart(p, { link: p.hizmet[0] !== slug }))}${sonKart(son)}</ol>
      <div class="k3d__kontrol">
        <button type="button" class="k3d__ok" data-k3d-geri aria-label="Önceki kart">${icon('chev-l', 'ico')}</button>
        <span class="k3d__noktalar">${Array.from({ length: toplam }, (_, i) => html`<button type="button" class="k3d__nokta${i === 0 || i === toplam - 1 ? ' k3d__nokta--uc' : ''}" data-k3d-git="${i}" aria-label="${i === 0 ? 'Başlangıç: kapak kapalı' : i === toplam - 1 ? 'Son: kapak kapalı' : `${parcalar[i - 1].ad}`}"></button>`)}</span>
        <button type="button" class="k3d__ok" data-k3d-ileri aria-label="Sonraki kart">${icon('chev-r', 'ico')}</button>
      </div>
      <p class="k3d__sayac" data-k3d-sayac aria-live="polite">Kapak kapalı</p>
      <p class="k3d__not">Çizim temsilîdir; iç yerleşim marka ve modele göre değişir.</p>
    </div>
  </div>
</section>`;
}

export function kombi3dAna() {
  return bolum({
    cls: 'k3d--ana', id: 'kombinin-ici',
    baslik: 'Kombinizin içinde neler var?',
    giris: 'Kartları sağa sola kaydırın: kapak açılır, kombi her parçaya döner. Parçanın ne işe yaradığını ve hangi hizmette ele alındığını görürsünüz.',
    parcalar: PARCALAR.map((p) => PARCA[p.id]),
    son: {
      baslik: 'Sorun hangi parçada?',
      metin: 'Belirtiyi yazmanız yeterli. Teknisyenimiz parçayı ölçerek bulur, ücreti işlemden önce söyler; onayınız olmadan işleme başlanmaz.',
      waMsg: 'Merhaba, Kombi 7/24 Ankara. Kombimle ilgili servis talebi oluşturmak istiyorum.',
      formHref: '/servis-kaydi/',
    },
  });
}

export function kombi3dHizmet(slug) {
  const v = HIZMET_3D[slug];
  const s = serviceBySlug[slug];
  if (!v || !s) return '';
  return bolum({
    cls: 'k3d--hizmet', baslik: v.baslik, giris: v.giris, parcalar: v.parcalar.map((id) => PARCA[id]), ilgili: v.parcalar, slug,
    son: {
      baslik: `${s.name} için servis talebi`,
      metin: 'Uygun gün ve saati birlikte belirleriz. Ücret işlemden önce bildirilir; onayınız olmadan işleme başlanmaz.',
      waMsg: s.wa || `Merhaba, Kombi 7/24 Ankara. ${s.name} için servis talebi oluşturmak istiyorum.`,
      formHref: `/servis-kaydi/?hizmet=${encodeURIComponent(s.formValue)}`,
    },
  });
}

// Parça konumları CSS olarak üretilir: sitenin CSP'si (style-src 'self') HTML içindeki style="" özniteliklerini engeller.
export const kombi3dCss = () => PARCALAR.map((p, i) => `.k3d__p[data-parca="${i}"]{--i:${i};--l:${p.l}%;--t:${(p.t / 160 * 100).toFixed(2)}%;--w:${p.w}%;--h:${(p.h / 160 * 100).toFixed(2)}%;--z:${p.z};--dz:${p.dz};--dx:${p.dx};--dy:${p.dy}}`).join('')
  + PARCALAR.filter((p) => p.id === 'fan').map((p) => `.k3d__fan{transform-origin:50px ${Math.round(100 * oran(p) * 10) / 20}px}`).join('');
