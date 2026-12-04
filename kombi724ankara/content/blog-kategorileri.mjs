// Blog kategorileri (12). Yazıların ön bilgisindeki `category` alanı bu slug'lardan biri olmalıdır.
export const blogCategories = [
  { slug: 'kombi-arizalari', name: 'Kombi Arızaları', desc: 'Arıza belirtilerini yorumlama, servis çağırmadan önce yapılacaklar ve arıza süreçleri üzerine rehberler.' },
  { slug: 'kombi-bakimi', name: 'Kombi Bakımı', desc: 'Periyodik bakımın kapsamı, zamanlaması ve bakımla ilgili kararlar.' },
  { slug: 'kombi-kullanimi', name: 'Kombi Kullanımı', desc: 'Kombiyi günlük hayatta doğru, güvenli ve ekonomik kullanmak için pratik rehberler.' },
  { slug: 'kombi-parcalari', name: 'Kombi Parçaları', desc: 'Parça değişimi, uyumlu parça seçimi ve parçalarla ilgili karar destek yazıları.' },
  { slug: 'kombi-hata-kodlari', name: 'Kombi Hata Kodları', desc: 'Hata kodlarını doğru okumak ve kaynağından doğrulamak üzerine rehberler.' },
  { slug: 'kombi-markalari', name: 'Kombi Markaları', desc: 'Marka ve model bilgisinin bulunması, kılavuz ve garanti konuları.' },
  { slug: 'petek-temizligi', name: 'Petek Temizliği', desc: 'Petek temizliğinin zamanlaması, yöntemleri ve temizlik sonrası yapılacaklar.' },
  { slug: 'kalorifer-tesisati', name: 'Kalorifer Tesisatı', desc: 'Tesisat dengesi, petek seçimi, tadilat ve tesisat sorunları üzerine rehberler.' },
  { slug: 'enerji-verimliligi', name: 'Enerji Verimliliği', desc: 'Doğal gaz faturasını anlamak ve konforu bozmadan tüketimi azaltmak.' },
  { slug: 'teknik-bilgiler', name: 'Teknik Bilgiler', desc: 'Kombi ve ısıtma tekniğine dair derinlemesine anlatımlar.' },
  { slug: 'kombi-karsilastirmalari', name: 'Kombi Karşılaştırmaları', desc: 'Kombi tipleri, teknolojiler ve seçenekler arasında tarafsız karşılaştırmalar.' },
  { slug: 'mevsimsel-bakim-rehberleri', name: 'Mevsimsel Bakım Rehberleri', desc: 'Kış öncesi, kış ortası ve yaz dönemi için kontrol listeleri.' },
];
export const blogCategoryBySlug = Object.fromEntries(blogCategories.map((c) => [c.slug, c]));
