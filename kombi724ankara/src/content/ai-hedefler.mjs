// Yapay zekâ görsellerinin sitedeki yerleri: src/content/ai-gorseller.json içindeki "targets" alanı.
//   hero                      ana sayfa büyük görsel
//   hizmet:<slug>             hizmet sayfası ve kartı
//   kb:<kategori>/<slug>      bilgi merkezi makalesi (ör. kb:kombi-parcalari/manometre)
//   blog:<slug>               blog kapağı
import aiImages from './ai-gorseller.json' with { type: 'json' };
const byTarget = {};
for (const g of aiImages) for (const t of g.targets || []) byTarget[t] = g;
/** Hedefe atanmış görsel: { name, title } ya da undefined */
export const aiFor = (target) => byTarget[target];
export { aiImages };
