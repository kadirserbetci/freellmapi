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

// 3D modelde ayrı düğümü olmayan parçaların çizimleri (scripts/3d/parcalar.py): bilgi merkezi sayfası → [görsel, alternatif metin, açıklama]
export const PARCA_CIZIM = {
  'uc-yollu-vana': ['vana', 'Üç ağızlı pirinç gövdesi ve üstündeki motoruyla üç yollu vana', 'Üstteki motor, vanayı kalorifer ile sıcak su yönü arasında çevirir.'],
  'hava-prosestati': ['prosestat', 'İki hortumu ve üç uçlu elektrik kontağıyla hava prosestatı', 'Hortumlar basınç farkını gövdedeki diyaframa taşır; kontak bu farkla kapanır.'],
  'ntc-sensoru': ['ntc', 'Pirinç gövdeli daldırma tipi NTC sensörü ve iki kablosu', 'Suya giren ince uçta, direnci sıcaklıkla değişen eleman bulunur.'],
  'akis-turbini': ['turbin', 'Önü açılmış akış türbini: kırmızı pervane, beyaz yönlendirici kanatlar ve mıknatıslı halka', 'Kesit: su akınca pervane döner, arkasındaki mıknatıslar dönüşü sensöre iletir.'],
  'debi-sensoru': ['debi', 'Su grubunun üzerine takılan üç kablolu debi sensörü', 'Beyaz gövdedeki sensör, borunun içinde dönen mıknatısın her geçişini sayar.'],
  'emniyet-ventili': ['emniyet', 'Kırmızı kapaklı, 3 bar yazılı pirinç emniyet ventili ve bakır tahliye borusu', 'Basınç yaklaşık 3 bara ulaşınca ventil açılır; fazla su tahliye borusundan akar.'],
  'doldurma-muslugu': ['doldurma', 'Mavi çevirmeli doldurma musluğu ve örgülü bağlantı hortumu', 'Musluk açılınca şebeke suyu tesisata dolar; basınç tamamlanınca sonuna kadar kapatılır.'],
  'otomatik-hava-purjoru': ['purjor', 'Önü açılmış otomatik hava purjörü: suda yüzen kırmızı şamandıra', 'Kesit: hava biriktikçe şamandıra alçalır, üstteki ağız açılır ve hava dışarı çıkar.'],
  'atesleme-elektrodu': ['atesleme', 'Seramik gövdeli ateşleme elektrodu, iki ucunun arasında kıvılcım', 'Yüksek gerilim, iki uç arasındaki birkaç milimetrelik boşlukta kıvılcım oluşturur.'],
  'iyonizasyon-elektrodu': ['iyon', 'Brülör alevinin içine uzanan iyonizasyon elektrodu', 'Elektrodun ucu alevin içinde durur; kart, alevden geçen çok küçük akımı ölçer.'],
  sigorta: ['sigorta', 'Kart üzerinde sağlam, önünde atmış cam sigorta', 'Arkadaki sigorta sağlam. Öndekinin teli kopmuş, camı kararmış.'],
  manometre: ['manometre', 'İbresi 1 ile 1,5 bar arasında duran kombi manometresi', 'Soğuk tesisatta ibrenin 1–1,5 bar arasında durması beklenir.'],
  'su-basinc-sensoru': ['basinc', 'Paslanmaz gövdeli, üç kablolu su basınç sensörü', 'Dişli ucu suya bağlanır; ölçülen basınç üç kabloyla karta iletilir.'],
  'baca-sistemi': ['baca', 'Önü açılmış iç içe iki borulu kombi bacası', 'Kesit: kırmızı ok dışarı atılan atık gazı, mavi oklar içeri alınan temiz havayı gösterir.'],
  'kondens-sifonu': ['sifon', 'Saydam hazneli kondens sifonu ve gider hortumu', 'Haznede kalan su, atık gazın gider hattına geçmesini önler; fazlası yandan akar.'],
  'tesisat-filtresi': ['filtre', 'İki vanalı manyetik tesisat filtresi: saydam haznedeki mıknatısa tutunmuş siyah çamur', 'Mıknatıs, suyun taşıdığı demir oksidi (siyah çamuru) tutar. Temizlikte iki vana kapatılır.'],
  'gaz-dagitim-sistemi': ['gazdagitim', 'Pirinç enjektörleri sıralanmış gaz kolektörü ve sarı gaz borusu', 'Gaz alttan girer, kolektöre yayılır ve enjektörlerden brülör çubuklarına püskürür.'],
  'su-akis-anahtari': ['akisanahtari', 'Önü açılmış su akış anahtarı: yaylı ve mıknatıslı piston, üstünde kontak', 'Kesit: akan su pistonu iter, mıknatıs üstteki kontağı kapatır. Akış durunca yay pistonu geri getirir.'],
  'limit-termostat': ['limit', 'Bakır gidiş borusuna kelepçeyle bağlanmış limit termostat', 'Boru aşırı ısınırsa içindeki bimetal disk ters döner ve devreyi açar.'],
  'alev-algilama-sistemi': ['alev', 'Brülör alevi, alevin içindeki elektrot ve denetim kartı', 'Zincirin üç halkası: alev, onu algılayan elektrot ve alev yoksa gazı kestiren kart.'],
  'sicaklik-sensorleri': ['sicaklik', 'Boru üstü, daldırma ve dış hava tipi üç sıcaklık sensörü', 'Soldan sağa: boruya kelepçelenen, suya dalan ve dış havayı ölçen sensör.'],
  'yogusma-gideri': ['gider', 'Eğimli beyaz hortumdan gri gider borusuna damlayan yoğuşma suyu', 'Hortum gidere doğru eğimlidir; yoğuşma suyu kendi ağırlığıyla akar.'],
};
for (const c of Object.values(PARCA_CIZIM)) c[0] = `uc-parca-${c[0]}`;
/** Bir parça sayfasının 3D görseli: canlı modeldeki sekiz bileşen ya da ayrı çizilen parça */
export const parcaGorseli = (slug) => (ucByKb[slug] ? `uc-parca-${ucByKb[slug].ad}` : PARCA_CIZIM[slug]?.[0]);

const parca = (slug, not) => [PARCA_CIZIM[slug][0], PARCA_CIZIM[slug][1], not || PARCA_CIZIM[slug][2]];
const bilesen = (ad, not) => [`uc-parca-${ad}`, `${ucParca[ad].isim}, üç boyutlu temsilî model`, not];
// "Kombi nasıl çalışır" yazılarının görselleri: yazı → [görsel, alternatif metin, açıklama]
export const CALISMA_CIZIM = {
  'kombinin-temel-calisma-prensibi': ['uc-sistem', 'Kombi, iki petek ve aralarındaki borular: sıcak gidiş turuncu, soğuyan dönüş mavi', 'Kombide ısınan su peteklere gider, ısısını odaya bırakıp geri döner.'],
  'kombinin-kalorifer-modunda-calismasi': ['makro-petek', 'Üstten sıcak suyu alan petek; üst bölümü sıcak, altı daha serin', 'Turuncu boru sıcak gidişi, mavi boru soğuyan dönüşü gösterir.'],
  'kombinin-sicak-su-modunda-calismasi': bilesen('plaka', 'Kalorifer suyu ile musluk suyu, ince plakaların iki yanından geçer; birbirine karışmadan ısı aktarır.'),
  'yanma-sisteminin-calisma-prensibi': bilesen('yanma', 'Gaz ile hava, kapağın arkasındaki delikli silindirin yüzeyinde yanar.'),
  'gaz-ve-hava-sisteminin-gorevi': ['uc-parca-gazhava', 'Gaz valfi, fan ve alevli brülör: sarı borudan gaz, fan ağzından hava giriyor', 'Sarı hat gazı, mavi ok havayı gösterir. İkisi fanda karışır ve brülörde yanar.'],
  'isi-esanjorunun-calisma-prensibi': bilesen('esanjor', 'Alev, paslanmaz sarmalın ortasında yanar; sarmalın içinden geçen su ısınır.'),
  'sirkulasyon-sisteminin-gorevi': bilesen('pompa', 'Pompa, suyu kombi ile petekler arasında sürekli dolaştırır.'),
  'elektronik-kontrol-kartinin-calisma-prensibi': bilesen('anakart', 'Sensör bilgileri karta girer; fan, pompa, vana ve gaz valfi karttan yönetilir.'),
  'sensorlerin-calisma-sistemi': parca('sicaklik-sensorleri'),
  'genlesme-sisteminin-calisma-prensibi': ['uc-parca-tankkesit', 'Önü açılmış genleşme tankı: üstte su, ortada kauçuk zar, altta basınçlı gaz', 'Kesit: ısınan su genleşip zarı aşağı iter; alttaki gaz sıkışarak yer açar.'],
  'pompanin-calisma-prensibi': ['uc-parca-pompakesit', 'Önü açılmış pompa: kırmızı çark ve suyun izlediği yol', 'Kesit: su çarkın ortasından girer, kanatlarla dışa savrulur ve üst ağızdan çıkar.'],
  'uc-yollu-vananin-calisma-prensibi': ['uc-parca-vanakesit', 'Önü açılmış üç yollu vana: klape sağ ağzı kapatmış, su sola gidiyor', 'Kesit: klape sağ ağzı kapattığı için alttan giren su sola yönelir. Motor klapeyi çevirince yön değişir.'],
  'kombinin-alev-olusturma-sureci': parca('atesleme-elektrodu'),
  'kombi-sicakligi-nasil-kontrol-eder': parca('ntc-sensoru', 'Sıcaklığı bu sensör ölçer; kart, alevin gücünü gelen değere göre ayarlar.'),
  'kombinin-guvenlik-sistemleri': parca('emniyet-ventili', 'Emniyet ventili elektrikten bağımsız çalışır: basınç yaklaşık 3 bara ulaşınca suyu boşaltır.'),
  'kombinin-baca-ve-atik-gaz-sistemi': parca('baca-sistemi'),
  'yogusmali-kombinin-calisma-prensibi': ['uc-parca-yogusma', 'Önü açılmış yoğuşmalı eşanjör: ortada alev, çevresinde su borusu sarmalı, soğuk uçta damlalar', 'Kesit: sıcak gaz sarmaldan geçerken soğur; içindeki su buharı mavi (soğuk) sıralarda damlaya dönüşür.'],
  'konvansiyonel-ve-yogusmali-kombi-farklari': ['uc-parca-fark', 'Yan yana iki kombi: soldakinin bacasından kalın kırmızı ok, sağdakinden ince mavi ok çıkıyor; sağdakinin altında su damlaları var', 'Solda konvansiyonel kombi: ısının bir bölümü sıcak atık gazla dışarı gider. Sağda yoğuşmalı kombi: gaz soğutulur, ısısı geri kazanılır.'],
  // diğer bölümlerde tek bir parçayı anlatan yazılar
  'kalorifer-filtresi-ne-ise-yarar': parca('tesisat-filtresi'),
  'tesisatta-hava-nasil-olusur': parca('otomatik-hava-purjoru'),
  'tesisattaki-su-basinci-neden-onemlidir': parca('manometre'),
  'kombi-pompasinin-gorevi-nedir': bilesen('pompa', 'Pompa, ısınan suyu peteklere gönderir ve soğuyan suyu geri çeker.'),
  'yogusmali-kombi-verimi-nasil-artirilir': ['uc-parca-yogusma', 'Önü açılmış yoğuşmalı eşanjör: ortada alev, çevresinde su borusu sarmalı, soğuk uçta damlalar', 'Dönüş suyu ne kadar serinse, atık gazdaki buhar o kadar çok yoğuşur ve ısısı suda kalır.'],
  'kombinin-dusuk-verimle-calismasinin-nedenleri': bilesen('esanjor', 'Eşanjördeki kurum ve kireç, alevin ısısının suya geçmesini zorlaştırır.'),
  'yogusmali-kombi-bakimi': parca('kondens-sifonu'),
  'baca-gazi-analizi-nedir': parca('baca-sistemi', 'Ölçüm, atık gazın çıktığı iç borudan yapılır.'),
};
