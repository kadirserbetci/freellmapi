// Sitenin tek merkezi marka listesi: servis kayıt formu, hata kodları, marka rehberleri ve çipler buradan beslenir.
// Bir marka eklenip çıkarıldığında yalnızca bu liste güncellenir.
export const BRANDS = [
  { slug: 'vaillant', name: 'Vaillant' },
  { slug: 'demirdokum', name: 'DemirDöküm' },
  { slug: 'baymak', name: 'Baymak' },
  { slug: 'bosch', name: 'Bosch' },
  { slug: 'buderus', name: 'Buderus' },
  { slug: 'eca', name: 'E.C.A.' },
  { slug: 'viessmann', name: 'Viessmann' },
  { slug: 'ariston', name: 'Ariston' },
  { slug: 'protherm', name: 'Protherm' },
  { slug: 'ferroli', name: 'Ferroli' },
  { slug: 'airfel', name: 'Airfel' },
  { slug: 'alarko', name: 'Alarko' },
];
export const BRAND_SLUGS = BRANDS.map((b) => b.slug);
export const BRAND_NAMES = BRANDS.map((b) => b.name);
/** Sitede yer almayan, kaldırılmış marka adresleri (301 ile yönlendirilir). */
export const REMOVED_BRAND_SLUGS = ['beko', 'immergas', 'daikin', 'warmhaus'];
/** Metin içinde kullanılacak liste: "Vaillant, DemirDöküm, … ve Alarko" */
export const brandSentence = () => BRAND_NAMES.slice(0, -1).join(', ') + ' ve ' + BRAND_NAMES[BRAND_NAMES.length - 1];
