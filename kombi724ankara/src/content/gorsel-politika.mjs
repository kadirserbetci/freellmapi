// Görsel politikası: sitede yalnızca Gemini ile üretilen görseller ve işletmenin kendi (orijinal sitedeki) fotoğrafları kullanılır.
// Creative Commons lisanslı stok fotoğraflar (src/content/credits.json) kullanılmaz.
import credits from './credits.json' with { type: 'json' };
import { aiFor } from './ai-hedefler.mjs';
export const CC_IMAGES = new Set(credits.map((c) => c.file));
export const isCC = (name) => !!name && CC_IMAGES.has(name);
// Blog kapağı kendi görseli yoksa kategorisine uygun Gemini görseli
const BLOG_FALLBACK = {
  'kombi-bakimi': 'ai-kombi-bakimi', 'mevsimsel-bakim-rehberleri': 'ai-kombi-bakimi', 'kombi-arizalari': 'ai-kombi-ariza-tespiti',
  'kombi-hata-kodlari': 'ai-kombi-ariza-tespiti', 'petek-temizligi': 'ai-petek-temizleme-makinesi', 'kalorifer-tesisati': 'ai-petek-temizleme-makinesi',
  'kombi-parcalari': 'ai-kombi-revizyonu', 'kombi-kullanimi': 'ai-kombi-manometre', 'enerji-verimliligi': 'ai-ankara-kombi-servisi',
  'kombi-markalari': 'ai-kombi-tamiri', 'kombi-karsilastirmalari': 'ai-ankara-kombi-servisi', 'teknik-bilgiler': 'ai-kombi-anakart-tamiri',
};
export const blogFallback = (category) => BLOG_FALLBACK[category] || 'ai-ankara-kombi-servisi';
