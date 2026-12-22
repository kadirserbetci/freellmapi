// Hizmet bölgesi haritası: ilçe sınırlarından (OpenStreetMap, src/assets/harita/bolge-haritasi.json) derlemede üretilen
// eğik bakışlı kabartma harita. Levhalar kuzeyden güneye çizilir; seçili ilçe yükseldiğinde kuzeyindeki komşusunun üstünde
// kalır. Etiketler sayfanın yazı tipiyle çizilir ve bağlantıdır;
// JS yoksa da çalışır. Kabartma, aynı yolun <use> ile alt alta tekrarlanmasıyla oluşur (ek dosya ve WebGL yok).
import areaMeta from '../assets/harita/bolge-haritasi.json' with { type: 'json' };
import { districtOrder } from '../config.mjs';
import { districtBySlug } from '../content/districts.mjs';
import { html } from '../lib/html.mjs';

const EN = areaMeta.width, BOY = areaMeta.height;
// Eğik bakış: yukarı doğru daralır (ufuk), düşeyde kısalır.
const nokta = (x, y) => [EN / 2 + (x - EN / 2) * (0.83 + (0.25 * y) / BOY), y * 0.67];
const KALIN = 14; // levha kalınlığı
export const YUKSEL = 34; // seçili levhanın yükselmesi (ic.css ile aynı)

/** Mutlak M/L/Z yolunu (istenirse izdüşürerek) tamsayıya yuvarlar ve bağıl komutlarla kısaltır; sayfaya yazılan yol üçte birine iner. */
export function kisaYol(d, nokta = (x, y) => [x, y], enAz = 2) {
  const parca = [];
  for (const m of d.matchAll(/([MLZ])\s*(-?[\d.]+)?[\s,]*(-?[\d.]+)?/g)) {
    if (m[1] === 'Z') continue;
    const n = nokta(Number(m[2]), Number(m[3])).map(Math.round);
    if (m[1] === 'M') parca.push([n]);
    else {
      const p = parca[parca.length - 1], s = p[p.length - 1];
      if (Math.hypot(n[0] - s[0], n[1] - s[1]) >= enAz) p.push(n);
    }
  }
  const bir = (a, b) => (b < 0 ? `${a}${b}` : `${a} ${b}`);
  return parca.filter((p) => p.length > 3).map((p) => {
    let s = `M${bir(p[0][0], p[0][1])}l`;
    s += p.slice(1).map((n, i) => { const o = p[i]; return bir(n[0] - o[0], n[1] - o[1]); }).join(' ').replace(/ -/g, '-');
    return s + 'z';
  }).join('');
}

// Etiket yeri: ilçenin görsel merkezi; dar ilçelerde komşusuyla çakışmayacak şekilde elle kaydırılır.
const KAYDIR = { altindag: [46, -16], kecioren: [13, 128], cankaya: [-352, -160], golbasi: [20, 8], pursaklar: [100, 78], yenimahalle: [0, 16], etimesgut: [0, 8], mamak: [-14, 4], sincan: [14, 20] };
const ILCE = districtOrder.map((slug) => {
  const n = areaMeta.noktalar[slug], [kx, ky] = KAYDIR[slug] || [0, 0];
  const [x, y] = nokta((n.x / 100) * EN, (n.y / 100) * BOY);
  return { slug, ad: districtBySlug[slug].name, yol: `/bolgeler/${districtBySlug[slug].path}/`, d: kisaYol(areaMeta.ilceYollari[slug], nokta), x: Math.round(x + kx), y: Math.round(y + ky), sira: y };
}).sort((a, b) => a.sira - b.sira);
const merkez = nokta((areaMeta.merkez.x / 100) * EN, (areaMeta.merkez.y / 100) * BOY).map(Math.round);
/** Bağıl yolun sınır kutusu: [x0, y0, x1, y1] */
const kutu = (yollar) => {
  let a = 1e9, b = 1e9, c = -1e9, e = -1e9;
  for (const yol of yollar) for (const alt of yol.split('z')) {
    const s = (alt.match(/-?\d+/g) || []).map(Number);
    let x = 0, y = 0;
    for (let k = 0; k + 1 < s.length; k += 2) { x += s[k]; y += s[k + 1]; a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); e = Math.max(e, y); }
  }
  return [a, b, c, e];
};
const kenar = kutu(ILCE.map((i) => i.d));
const GORUS = [kenar[0] - 12, kenar[1] - YUKSEL - 14, kenar[2] - kenar[0] + 24, kenar[3] - kenar[1] + YUKSEL + KALIN + 34].map(Math.round);

// İşletmenin yeri: Keçiören levhasına batırılmış iğne (levhayla birlikte yükselir)
const pim = `<g class="kh__merkez" aria-hidden="true"><path d="M${merkez[0]} ${merkez[1]}v-46"/><circle cx="${merkez[0]}" cy="${merkez[1] - 54}" r="10"/></g>`;

/**
 * @param {{ aktif?: string, baglanti?: boolean, on?: string, etiket?: string }} o
 * aktif: yükselen ilçe; baglanti: her ilçe kendi sayfasına bağlanır; on: kimlik ön eki (sayfada birden çok harita varsa)
 */
export const kabartmaHarita = ({ aktif, baglanti = true, on = 'hrt', etiket } = {}) => {
  // Yükselen levha en son çizilir (komşuları etiketini örtmez). İğne yalnızca Keçiören seçiliyken ya da genel haritada durur;
  // başka ilçede Keçiören etiketi, yükselen güney komşusunun altında kalmasın diye yukarı alınır.
  const merkezli = !aktif || aktif === 'kecioren';
  // Keçiören yükseldiğinde etiketi komşularına yaklaşır: onlarınki biraz dışa kayar
  const pay = aktif === 'kecioren' ? { yenimahalle: [-34, 6], pursaklar: [22, -4], altindag: [10, 0] } : aktif === 'yenimahalle' ? { kecioren: [13, 0] } : aktif ? { yenimahalle: [-16, 0] } : { kecioren: [0, -22] };
  const sirali = [...ILCE.filter((i) => i.slug !== aktif), ...ILCE.filter((i) => i.slug === aktif)];
  const adim = Array.from({ length: KALIN / 2 }, (_, i) => KALIN - i * 2);
  const ilce = (i) => {
    const ic = `<g class="kh__levha"><g class="kh__yan">${adim.map((y) => `<use href="#${on}-${i.slug}" y="${y}"/>`).join('')}</g><use class="kh__ust" href="#${on}-${i.slug}"/><text class="kh__ad" x="${i.x + (pay[i.slug]?.[0] || 0)}" y="${(i.slug === 'kecioren' && !merkezli ? i.y - 46 : i.y) + (pay[i.slug]?.[1] || 0)}">${i.ad}</text>${i.slug === 'kecioren' && merkezli ? pim : ''}</g>`;
    const sinif = `kh__ilce${i.slug === aktif ? ' is-secili' : ''}`;
    return baglanti
      ? `<a class="${sinif}" href="${i.yol}" data-ilce="${i.slug}"${i.slug === aktif ? ' aria-current="true"' : ''} aria-label="${i.ad} kombi servisi">${ic}</a>`
      : `<g class="${sinif}" data-ilce="${i.slug}">${ic}</g>`;
  };
  const baslik = etiket || (aktif ? `${districtBySlug[aktif].name} ilçesi ve hizmet verdiğimiz diğer sekiz ilçe` : 'Ankara’da hizmet verdiğimiz dokuz ilçe');
  return html`<svg class="kh" viewBox="${GORUS.join(' ')}" ${baglanti ? `role="group" aria-label="${baslik}"` : `role="img" aria-label="${baslik}"`} focusable="false"><defs><linearGradient id="${on}-sicak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8f4e"/><stop offset="1" stop-color="#ea5f16"/></linearGradient>${ILCE.map((i) => `<path id="${on}-${i.slug}" d="${i.d}"/>`).join('')}</defs>${sirali.map(ilce).join('')}</svg>`;
};

export const haritaKaynak = 'İlçe sınırları © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> katkıda bulunanlar; sınırlar resmî değildir.';
