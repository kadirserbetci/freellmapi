// Sitenin tek merkezi marka listesi: servis kayıt formu, hata kodları, marka rehberleri ve çipler buradan beslenir.
// Bir marka eklenip çıkarıldığında yalnızca bu liste güncellenir.
// Logolar src/assets/markalar/ altındadır: üreticilerin resmî internet sitelerinden, kendi kurumsal renkleriyle alınmıştır (Bosch: Wikimedia Commons).
// Logolar yalnızca hizmet verilen cihazın markasını belirtmek için kullanılır; Kombi 7/24 Ankara bağımsız bir kombi teknik servisidir, bu markaların yetkili servisi değildir.
export const BRANDS = [
  { slug: 'vaillant', name: 'Vaillant', logo: { file: 'vaillant.svg', w: 136, h: 36 } },
  { slug: 'demirdokum', name: 'DemirDöküm', logo: { file: 'demirdokum.png', w: 480, h: 84 } },
  { slug: 'baymak', name: 'Baymak', logo: { file: 'baymak.svg', w: 415, h: 112 } },
  { slug: 'bosch', name: 'Bosch', logo: { file: 'bosch.svg', w: 433, h: 97 } },
  { slug: 'buderus', name: 'Buderus', logo: { file: 'buderus.svg', w: 193, h: 37 } },
  { slug: 'eca', name: 'E.C.A.', logo: { file: 'eca.svg', w: 200, h: 48 } },
  { slug: 'viessmann', name: 'Viessmann', logo: { file: 'viessmann.png', w: 359, h: 80 } },
  { slug: 'ariston', name: 'Ariston', logo: { file: 'ariston.svg', w: 280, h: 47 } },
  { slug: 'protherm', name: 'Protherm', logo: { file: 'protherm.png', w: 200, h: 49 } },
  { slug: 'ferroli', name: 'Ferroli', logo: { file: 'ferroli.svg', w: 65, h: 24 } },
  { slug: 'airfel', name: 'Airfel', logo: { file: 'airfel.png', w: 100, h: 51 } },
  { slug: 'alarko', name: 'Alarko', logo: { file: 'alarko.svg', w: 172, h: 28 } },
];
/** Marka sayfası adresi */
export const brandPath = (slug) => `/markalar/${slug}-kombi-servisi/`;
export const brandBySlug = (slug) => BRANDS.find((b) => b.slug === slug);
export const BRAND_SLUGS = BRANDS.map((b) => b.slug);
export const BRAND_NAMES = BRANDS.map((b) => b.name);
/** Sitede yer almayan, kaldırılmış marka adresleri (301 ile yönlendirilir). */
export const REMOVED_BRAND_SLUGS = ['beko', 'immergas', 'daikin', 'warmhaus'];
/** Metin içinde kullanılacak liste: "Vaillant, DemirDöküm, … ve Alarko" */
export const brandSentence = () => BRAND_NAMES.slice(0, -1).join(', ') + ' ve ' + BRAND_NAMES[BRAND_NAMES.length - 1];
