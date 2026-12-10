// Sahadan çalışmalarımız: işletmenin kendi fotoğrafları ve videoları (Aralık 2026).
// Fotoğraflarda cihaz üzerindeki marka yazıları bulanıklaştırılmıştır; videolarda ses yoktur.
// Yeni fotoğraf: src/images-src/ altına koyup scripts/images.py OWN listesine ekleyin, sonra buraya yazın.
export const sahaFotolari = [
  { img: 'saha-fan-degisimi', baslik: 'Fan motoru değişimi', aciklama: 'Arızalı fan motoru söküldü; yanma odası ve hava basınç anahtarı kontrol edildikten sonra yenisi takıldı.', hizmet: '/hizmetler/kombi-tamirati/' },
  { img: 'saha-yanma-odasi-temizlik', baslik: 'Yanma odası bakımı', aciklama: 'Ön kapak ve yanma odası kapağı açıldı; brülör, elektrotlar ve eşanjör yüzeyi temizlendi.', hizmet: '/hizmetler/kombi-bakimi/' },
  { img: 'saha-yanma-odasi-olcum', baslik: 'Eşanjör ve yanma kontrolü', aciklama: 'Bakım sırasında eşanjör kanatları ve yanma odası ölçüm cihazıyla kontrol edildi.', hizmet: '/hizmetler/kombi-bakimi/' },
  { img: 'saha-brulor-alev', baslik: 'Alev ve brülör kontrolü', aciklama: 'Kapak açıkken brülör alevinin rengi ve dağılımı kontrol edildi; düzgün mavi alev temiz yanmayı gösterir.', hizmet: '/hizmetler/kombi-ariza-tespiti/' },
  { img: 'saha-kombi-montaj', baslik: 'İş sonrası test', aciklama: 'Parçalar yerine takıldıktan sonra kombi ısıtma ve sıcak su modlarında çalıştırılarak test edildi.', hizmet: '/hizmetler/kombi-bakimi/' },
  { img: 'saha-yogusmali', baslik: 'Yoğuşmalı kombi servisi', aciklama: 'Yoğuşmalı kombide ön kapak açılarak eşanjör, genleşme tankı ve kablo bağlantıları kontrol edildi.', hizmet: '/hizmetler/kombi-ariza-tespiti/' },
  { img: 'saha-eski-kombi', baslik: 'Eski kombide arıza tespiti', aciklama: 'Yıllardır bakım görmemiş kombide paslanma ve kurum birikimi tespit edildi; onarım ile yenileme seçenekleri anlatıldı.', hizmet: '/hizmetler/kombi-revizyonu/' },
  { img: 'saha-baca', baslik: 'Baca çıkışı kontrolü', aciklama: 'Hermetik kombinin dış duvardaki baca çıkışı ve rüzgâr başlığı kontrol edildi.', hizmet: '/hizmetler/kombi-bakimi/' },
];

export const sahaVideolari = [
  { dosya: 'makineli-petek-temizligi', baslik: 'Makineli petek temizliği', aciklama: 'Petek temizleme makinesi tesisata bağlandı; peteklerden gelen kirli, çamurlu su gözle görülüyor.', sure: 'PT18S', hizmet: '/hizmetler/petek-temizligi/', w: 464, h: 832 },
  { dosya: 'petek-montaji', baslik: 'Petek montajı', aciklama: 'Yeni petek duvara yerleştirildi; vana bağlantıları hazırlandı.', sure: 'PT12S', hizmet: '/hizmetler/', w: 464, h: 832 },
];
