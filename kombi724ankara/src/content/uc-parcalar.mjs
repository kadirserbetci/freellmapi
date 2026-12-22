// 3D modeldeki sekiz bileşen (src/js/3d/kombi.mjs PARCALAR ile aynı sıra ve adlar).
// gorev: ne işe yarar · belirtiler: arızada görülebilenler · hizmet: ilgili hizmet sayfası · kb: bilgi merkezi parça sayfası
// ile: WhatsApp mesajında adın ekli hâli · yer: poster üzerindeki işaret noktası (%; 3D açılınca gerçek konumla güncellenir)
export const UC_PARCALAR = [
  {
    ad: 'esanjor', isim: 'Ana eşanjör', ile: 'ana eşanjörüyle', kisa: 'Isıyı suya aktarır',
    gorev: 'Brülörde oluşan ısıyı kalorifer suyuna aktarır. Yoğuşmalı kombide atık gazdaki su buharı da burada yoğuşur ve ısısının bir bölümü geri kazanılır.',
    belirtiler: ['Petekler eskisinden geç ısınıyor', 'Kombiden kaynama ya da fokurdama sesi geliyor', 'Kombi aşırı ısınıp kendini durduruyor'],
    hizmet: 'kombi-bakimi', kb: 'ana-esanjor',
  },
  {
    ad: 'yanma', isim: 'Brülör ve yanma odası', ile: 'brülörüyle', kisa: 'Gaz ile hava burada yanar',
    gorev: 'Gaz ve hava karışımı burada kontrollü bir alevle yanar; kombinin ısı kaynağıdır. Kapağındaki elektrotlar alevi ateşler ve yanıp yanmadığını denetler.',
    belirtiler: ['Ateşleme gecikiyor ya da patlama sesiyle yanıyor', 'Alev yanıp kısa sürede sönüyor', 'Yanma sırasında uğultu artıyor'],
    hizmet: 'kombi-bakimi', kb: 'bruler',
  },
  {
    ad: 'fan', isim: 'Fan motoru', ile: 'fanıyla', kisa: 'Yanma havasını taşır',
    gorev: 'Yanma için gereken havayı dışarıdan alır, atık gazı bacadan dışarı atar. Kombi, fanın çalıştığını doğrulamadan ateşleme yapmaz.',
    belirtiler: ['Uğultu ya da sürtünme sesi', 'Fan dönüyor ama kombi ateşlemeye geçmiyor', 'Ekranda fan ya da baca uyarısı'],
    hizmet: 'kombi-tamirati', kb: 'fan-motoru',
  },
  {
    ad: 'gazvalfi', isim: 'Gaz valfi', ile: 'gaz valfiyle', kisa: 'Gazı açar, keser, ayarlar',
    gorev: 'Brülöre giden gazı açar ve miktarını ayarlar; alev algılanmazsa gazı anında keser. Ayarını yalnızca yetkin personel, ölçüm cihazıyla yapar.',
    belirtiler: ['Ateşleme sesi var ama alev oluşmuyor', 'Isıtma ya da sıcak su gücü düşük kalıyor', 'Alev yanıp hemen sönüyor'],
    uyari: 'Gaz kokusu alırsanız kombiye ve elektrik düğmelerine dokunmayın. Gaz vanasını kapatın, ortamı havalandırın ve 187’yi arayın.',
    hizmet: 'kombi-ariza-tespiti', kb: 'gaz-valfi',
  },
  {
    ad: 'tank', isim: 'Genleşme tankı', ile: 'genleşme tankıyla', kisa: 'Basıncı dengeler',
    gorev: 'Su ısındıkça genleşir; tank bu hacim artışını karşılar ve tesisat basıncını dengede tutar. Hava tarafının ön basıncı bakımda ölçülür.',
    belirtiler: ['Kombi ısındıkça basınç 3 bara yaklaşıyor', 'Soğuyunca basınç belirgin biçimde düşüyor', 'Emniyet ventilinden su geliyor'],
    hizmet: 'kombi-ariza-tespiti', kb: 'genlesme-tanki',
  },
  {
    ad: 'pompa', isim: 'Sirkülasyon pompası', ile: 'sirkülasyon pompasıyla', kisa: 'Suyu peteklere gönderir',
    gorev: 'Isınan suyu peteklere gönderir, soğuyan suyu kombiye geri getirir. Tesisatta biriken tortu suyun akışını zorlaştırır ve pompayı yorar.',
    belirtiler: ['Kombi yanıyor ama petekler ısınmıyor', 'Vınlama ya da su şırıltısı duyuluyor', 'Kombi kısa sürede aşırı ısınıp duruyor'],
    hizmet: 'petek-temizligi', kb: 'sirkulasyon-pompasi',
  },
  {
    ad: 'plaka', isim: 'Plakalı eşanjör', ile: 'plakalı eşanjörüyle', kisa: 'Musluk suyunu ısıtır',
    gorev: 'Kalorifer suyunun ısısını musluğa giden suya aktarır. İki su, ince paslanmaz plakalarla ayrılır; birbirine karışmaz.',
    belirtiler: ['Sıcak su ılık kalıyor ya da geç geliyor', 'Su bir ısınıp bir soğuyor', 'Sıcak suyun debisi azalıyor'],
    hizmet: 'kombi-tamirati', kb: 'plakali-esanjor',
  },
  {
    ad: 'anakart', isim: 'Anakart (kontrol kartı)', ile: 'anakartıyla', kisa: 'Kombiyi yönetir',
    gorev: 'Sensörleri okur; fanı, pompayı, üç yollu vanayı ve gaz valfini yönetir, güvenlik koşullarını denetler. Arızalı kartta önce onarım seçeneği değerlendirilir.',
    belirtiler: ['Ekran yanmıyor ya da donuyor', 'Rastgele, birbirini tutmayan hata kodları', 'Pompa, fan ya da vana komut almıyor'],
    hizmet: 'kombi-anakart-tamiri', kb: 'elektronik-ana-kart',
  },
];
export const ucParca = Object.fromEntries(UC_PARCALAR.map((p) => [p.ad, p]));
/** Bilgi merkezi parça sayfası → 3D modeldeki bileşen */
export const ucByKb = Object.fromEntries(UC_PARCALAR.map((p) => [p.kb, p]));
