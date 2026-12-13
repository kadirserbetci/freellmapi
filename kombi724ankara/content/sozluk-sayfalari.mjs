// Teknik sözlükte kendi sayfası olan terimler.
// - Aynı adlı terim teknik-sozluk.mjs listesinde varsa onunla birleşir (kısa tanım oradan gelir).
// - Yeni terimlerde `def` (bir-iki cümlelik kısa tanım) zorunludur.
// - Bir parçanın veya makalenin kendi sayfası varsa o kavram için terim sayfası açılmaz; sözlük o sayfaya bağlanır.
//   Böylece aynı soruya iki sayfa cevap vermez.
// Alanlar: desc (meta açıklama), body (markdown), parts / faults (slug), related ('kategori/slug'), faq, safety.

const T = (term, slug, o) => ({ term, slug, ...o });

export const termPages = [
  T('By-pass', 'by-pass', {
    desc: 'Kombide by-pass nedir, ne işe yarar? Petek vanaları kapalıyken pompayı ve eşanjörü koruyan kısa devre hattının çalışması ve arızada görülen belirtiler.',
    parts: ['sirkulasyon-pompasi', 'ana-esanjor', 'uc-yollu-vana'],
    faults: ['kombi-pompa-sesi', 'kombi-asiri-isiniyor'],
    related: ['kombi-nasil-calisir/sirkulasyon-sisteminin-gorevi', 'petek-ve-kalorifer-tesisati/termostatik-vana-nedir', 'teknik-sozluk/kavitasyon'],
    body: `## Neden gerekir?

Kombi çalışırken sirkülasyon pompası suyu ana eşanjörden geçirip peteklere gönderir. Evdeki petek vanalarının çoğu kapalıysa veya termostatik vanalar odalar ısındıkça kısılmışsa, suyun gidebileceği yol daralır. Su akmadığında:

- eşanjördeki su kısa sürede aşırı ısınır, kombi sık sık söner;
- pompa kapalı bir devreye karşı çalışır, ses yapar ve yıpranır.

By-pass bu durum için açılan **kısa bir yan yoldur**. Gidiş ile dönüş arasındaki basınç farkı belirli bir değeri aşınca açılır ve suyun bir kısmını peteklere uğramadan doğrudan kombiye geri döndürür.

## Kombide nerede bulunur?

Duvar tipi kombilerin çoğunda by-pass, alt kısımdaki **hidrolik grubun** içinde, küçük bir yaylı valf olarak bulunur. Bazı tesisatlarda kollektör üzerinde ayrıca ayarlanabilir bir by-pass vanası da kullanılır. Yeri ve ayarı modele göre değişir.

## Sorun olduğunda nasıl anlaşılır?

- **By-pass takılı kalırsa (açık):** Suyun bir kısmı sürekli kısa devreden döner, uzaktaki petekler geç ısınır.
- **By-pass çalışmazsa (kapalı):** Vanalar kısıldığında pompadan uğultu gelir, kombi aşırı ısınma nedeniyle kısa aralıklarla söner.

Bu belirtiler hava, kirli tesisat veya pompa arızasıyla da görülebilir. Nedenin ayrımı servis kontrolüyle yapılır.

## Kullanıcı olarak bilmeniz gerekenler

Evdeki **bütün petek vanalarını aynı anda kapatmayın**; en az bir-iki peteği (genellikle banyo veya koridor) açık bırakmak by-pass'ın yükünü azaltır. Termostatik vana kullanılan evlerde bu peteğe termostatik başlık takılmaması önerilir.`,
    faq: [['By-pass vanasını ben ayarlayabilir miyim?', 'Kombinin içindeki by-pass bir servis ayarıdır; kapak açılmadan ulaşılamaz. Kollektördeki harici by-pass vanası varsa ayarı da tesisatı bilen bir teknisyene bırakılmalıdır.']],
  }),

  T('Modülasyon', 'modulasyon', {
    en: 'modulation',
    desc: 'Kombide modülasyon nedir? Kombinin gücünü ihtiyaca göre kademesiz ayarlaması, modülasyon oranı, kısa döngüyle ilişkisi ve tasarrufa etkisi.',
    parts: ['gaz-valfi', 'fan-motoru', 'elektronik-ana-kart'],
    faults: ['kombi-kisa-araliklarla-calisiyor', 'kombi-fazla-gaz-yakiyor'],
    related: ['kombi-nasil-calisir/kombi-sicakligi-nasil-kontrol-eder', 'enerji-verimliligi/kombi-kapasitesi-nasil-secilir', 'teknik-sozluk/histerezis'],
    body: `## Açık-kapalı çalışmadan farkı

Eski ısıtıcıların çoğu tek güçte çalışırdı: ya tam güçte yanar ya da söner. Modülasyonlu bir kombi ise brülöre giden **gaz miktarını ve hava miktarını** birlikte azaltıp artırarak gücünü ihtiyaca göre ayarlar. Ev soğukken yüksek güçte, ayar sıcaklığına yaklaşırken düşük güçte yanmaya devam eder.

## Modülasyon oranı ne demek?

Kombinin en yüksek gücünün en düşük gücüne oranıdır. Örneğin en düşük gücü 4 kW, en yüksek gücü 24 kW olan bir cihazın oranı 1:6'dır. Oran büyüdükçe kombi az ısı gereken günlerde sönmeden, küçük alevle çalışmaya devam edebilir. Değerler cihazın teknik föyünde yazar.

## Neden önemlidir?

- **Kısa döngüyü azaltır.** Isı ihtiyacı kombinin en düşük gücünün altına düşerse kombi yanıp söner. Bu durum parçaları yıpratır ve verimi düşürür.
- **Yoğuşmayı kolaylaştırır.** Düşük güçte çalışan kombide dönüş suyu daha serin kalır; yoğuşmalı kombiler bu sayede daha verimli çalışır.
- **Konforu artırır.** Petek sıcaklığı daha dengeli olur, sıcak su sıcaklığı daha az dalgalanır.

## Uygulamada dikkat edilenler

Gereğinden büyük kapasiteli bir kombi, ne kadar iyi modülasyon yaparsa yapsın, ılık günlerde en düşük gücünde bile fazla gelir. Bu yüzden kapasite seçimi ve servis menüsündeki **ısıtma gücü sınırı** ayarı birlikte değerlendirilir. Gaz valfi ve fan ayarları kombinin kılavuzuna göre yalnızca servis tarafından yapılır.`,
  }),

  T('Histerezis', 'histerezis', {
    desc: 'Kombide histerezis nedir? Kombinin söndükten sonra yeniden yanmak için beklediği sıcaklık aralığı, sık yanıp sönmeyle ilişkisi ve termostat ayarı.',
    faults: ['kombi-kisa-araliklarla-calisiyor', 'kombi-calisip-duruyor'],
    related: ['kombi-nasil-calisir/kombi-sicakligi-nasil-kontrol-eder', 'kombi-kullanimi/oda-termostati-nasil-kullanilir', 'teknik-sozluk/modulasyon'],
    body: `## Basit bir örnek

Kalorifer suyu sıcaklığını 60 °C'ye ayarladınız. Kombi suyu 60 °C'nin biraz üstüne ısıtınca brülörü söndürür. Su soğumaya başlar. Kombi suyun **60 °C'ye düşmesini değil**, örneğin 55 °C'ye inmesini bekleyip yeniden yanar. Aradaki bu bilinçli fark histerezistir.

## Neden gerekir?

Histerezis olmasaydı kombi ayar sıcaklığının etrafında saniyeler içinde yanıp sönerdi. Her ateşlemede:

- ön havalandırma ve ateşleme adımları tekrar edilir;
- elektrotlar, gaz valfi ve röleler bir çevrim daha yıpranır;
- yanmanın en verimsiz anı olan başlangıç sık yaşanır.

## Nerelerde karşınıza çıkar?

- **Kombinin kendi su sıcaklığı kontrolü:** Aralık kartın yazılımında tanımlıdır; bazı modellerde servis menüsünden ayarlanır.
- **Açık-kapalı oda termostatları:** Termostat oda sıcaklığı ayarın biraz altına inince kombiyi çalıştırır, biraz üstüne çıkınca durdurur. Bu fark çoğu cihazda 0,2–0,5 °C civarındadır ve bazılarında menüden değiştirilebilir.
- **Bekleme süresi (anti-cycling):** Pek çok kombi söndükten sonra kısa bir süre yeniden yanmaz. Bu süre de aynı amaca hizmet eder.

## Kullanıcı için anlamı

Kombinin birkaç dakikada bir yanıp sönmesi her zaman arıza değildir; ama sık tekrarlanıyorsa kapasite, pompa hızı, histerezis veya bekleme süresi ayarlarının kontrol edilmesi gerekir. Bu ayarlar servis menüsündedir.`,
  }),

  T('Kavitasyon', 'kavitasyon', {
    en: 'cavitation',
    desc: 'Kombi pompasında kavitasyon nedir? Düşük basınçta oluşan buhar kabarcıklarının çıkardığı ses, pompaya zararı ve önlemek için yapılması gerekenler.',
    parts: ['sirkulasyon-pompasi', 'manometre', 'genlesme-tanki'],
    faults: ['kombi-pompa-sesi', 'kombi-ses-yapiyor', 'kombi-dusuk-basincta-calismiyor'],
    related: ['petek-ve-kalorifer-tesisati/tesisattaki-su-basinci-neden-onemlidir', 'kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali', 'teknik-sozluk/by-pass'],
    body: `## Nasıl oluşur?

Suyun kaynama sıcaklığı basınca bağlıdır: basınç düştükçe su daha düşük sıcaklıkta buharlaşır. Sirkülasyon pompasının çarkı dönerken emiş tarafında yerel olarak basınç düşer. Tesisat basıncı zaten düşükse ve su sıcaksa, bu noktada **küçük buhar kabarcıkları** oluşur. Kabarcıklar basıncın yüksek olduğu bölgeye geçince aniden söner (çöker).

## Belirtileri

- Pompadan veya kombinin altından **çakıl taşı dökülüyormuş gibi** bir hışırtı ya da tıkırtı;
- Su çok ısındığında artan, basınç yükseltilince azalan ses;
- Uzun vadede pompa çarkında oyuklar ve aşınma.

Benzer sesler tesisattaki havadan da gelebilir. Fark, kavitasyonun özellikle **sıcak suda ve düşük basınçta** belirginleşmesidir.

## Neden zararlıdır?

Kabarcıkların çökmesi metal yüzeyde küçük darbeler oluşturur. Zamanla çark aşınır, pompa verimi düşer ve petekler geç ısınır. Ayrıca kabarcıklar eşanjörde ısı aktarımını bozabilir.

## Önlemek için

1. Soğuk tesisatta basıncın kılavuzdaki aralıkta (çoğu kombide 1–1,5 bar) olduğunu düzenli kontrol edin.
2. Basınç sık düşüyorsa yalnızca su eklemekle yetinmeyin; kaçak veya genleşme tankı sorunu aranmalıdır.
3. Tesisatın havası alınmış olmalıdır.
4. Kazan suyu sıcaklığını gereğinden yüksek tutmayın.

Pompa hızı ve tank ön basıncı ayarları servis işidir.`,
  }),

  T('Çamur (magnetit)', 'camur-magnetit', {
    en: 'magnetite sludge',
    desc: 'Kalorifer tesisatında çamur (magnetit) nedir, nasıl oluşur? Peteklerde soğuk bölge, pompa ve eşanjöre etkisi, temizlik ve koruma yolları.',
    parts: ['tesisat-filtresi', 'sirkulasyon-pompasi', 'ana-esanjor', 'plakali-esanjor'],
    faults: ['kombi-peteklerin-tamamini-isitmiyor', 'kombi-gec-isitiyor', 'kombi-pompa-sesi'],
    related: ['petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir', 'petek-ve-kalorifer-tesisati/petek-temizligi-nedir', 'petek-ve-kalorifer-tesisati/petek-neden-alttan-soguk-kalir', 'teknik-sozluk/inhibitor'],
    body: `## Nereden gelir?

Peteklerin ve çelik boruların iç yüzeyi, tesisat suyundaki oksijenle yavaş yavaş paslanır. Kapalı bir kalorifer devresinde bu pas zamanla **siyah, ince taneli ve mıknatısa yapışan** bir çamura dönüşür: magnetit (demir oksit). Tesisata sık su eklenmesi (her seferinde yeni oksijen girer), kaçaklar ve eski boru tipleri çamur oluşumunu hızlandırır.

## Nerede birikir?

- **Peteklerin alt kısmında:** Akış yavaş olduğu için çamur dibe çöker. Petek üstten sıcak, alttan soğuk kalır.
- **Pompanın içinde:** Mıknatıslı rotora tutunur; pompa zorlanır, ses yapabilir veya sıkışabilir.
- **Eşanjörlerde ve dar kanallarda:** Isı aktarımı azalır, akış daralır; aşırı ısınma ve sıcak su dalgalanması görülebilir.

## Nasıl anlaşılır?

Peteğin havası alınırken veya tesisattan su boşaltılırken **siyah renkli su** gelmesi çamurun en açık işaretidir. Alttan soğuk petekler ve zamanla uzayan ısınma süresi de yaygın belirtilerdir.

## Ne yapılır?

1. **Temizlik:** Petekler sökülmeden, basınçlı hava ve suyla sırayla yıkanarak biriken çamur dışarı atılır.
2. **Filtre:** Dönüş hattına takılan manyetik tesisat filtresi dolaşan çamuru yakalar; periyodik olarak temizlenir.
3. **Kombi bakımı:** Petek temizliğiyle aynı ziyarette yapılan kombi bakımı, eşanjör ve pompanın da temiz çalışmasını sağlar.
4. **Kaçakların giderilmesi:** Sürekli su eklenen tesisatta çamur sorunu geri döner.`,
  }),

  T('İnhibitör', 'inhibitor', {
    en: 'inhibitor',
    desc: 'Kalorifer tesisatında inhibitör nedir, ne işe yarar? Korozyon ve kireç önleyici kimyasalın kullanımı, ne zaman eklendiği ve dikkat edilecekler.',
    parts: ['ana-esanjor', 'tesisat-filtresi'],
    related: ['petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir', 'petek-ve-kalorifer-tesisati/petek-temizligi-nedir', 'teknik-sozluk/camur-magnetit'],
    body: `## Ne işe yarar?

Kalorifer tesisatında çelik petekler, bakır borular, pirinç rakorlar ve kombinin eşanjörü aynı suyun içindedir. Farklı metaller ve suyun içindeki oksijen zamanla **korozyon** (paslanma) ve çamur oluşturur. İnhibitör, tesisat suyuna eklenen ve metal yüzeylerde ince bir koruyucu tabaka oluşturarak bu süreci yavaşlatan kimyasal bir katkıdır. Bazı ürünler kireç ve bakteri oluşumuna karşı da koruma sağlar.

## Ne zaman eklenir?

- Yeni tesisat ilk kez doldurulduğunda;
- **Petek veya tesisat temizliğinden sonra**, temiz su ile doldurulurken;
- Tesisatın büyük kısmı boşaltılıp yeniden doldurulduğunda;
- Üreticinin önerdiği aralıklarla konsantrasyon kontrolünden sonra.

## Dikkat edilecekler

- **Kombi üreticisinin onayladığı veya uygun bulduğu** ürün tercih edilmelidir. Özellikle alüminyum eşanjörlü yoğuşmalı kombilerde her kimyasal uygun değildir.
- Miktar tesisattaki toplam su hacmine göre hesaplanır; fazlası da azı da istenmez.
- Farklı markaların ürünleri karıştırılmamalıdır.
- İnhibitör, sızan bir tesisatın yerine geçmez. Sık su eklenen tesisatta katkı da seyrelir.

## Kullanıcı için özet

İnhibitör bir “tamir” ürünü değil, **koruma** ürünüdür. Temiz bir tesisatı uzun süre temiz tutmaya yardımcı olur; birikmiş çamuru tek başına gidermez. Uygulaması, tesisatın boşaltma ve doldurma işlemiyle birlikte teknisyen tarafından yapılır.`,
  }),

  T('Balans ayarı', 'balans-ayari', {
    en: 'hydraulic balancing',
    desc: 'Kalorifer tesisatında balans ayarı (hidrolik dengeleme) nedir? Bazı peteklerin geç ısınmasının nedeni, ayarın mantığı ve kimin yapması gerektiği.',
    faults: ['kombi-peteklerin-tamamini-isitmiyor', 'kombi-gec-isitiyor'],
    related: ['petek-ve-kalorifer-tesisati/petek-neden-yarim-isinir', 'petek-ve-kalorifer-tesisati/petek-vanalari-nasil-calisir', 'petek-ve-kalorifer-tesisati/peteklerin-verimli-calismasi', 'teknik-sozluk/kolektor'],
    body: `## Sorun: su kolay yolu seçer

Kombiden çıkan sıcak su, peteklere giden boruların içinde **en az dirençle karşılaştığı yoldan** akar. Kombiye yakın ve borusu kısa olan petekler fazla su alır, çabuk ısınır. Uzaktaki odaların petekleri ise az su alır; ılık kalır veya çok geç ısınır. Sonuç: bir oda bunaltıcı sıcakken diğeri üşür ve kombi gereğinden uzun çalışır.

## Balans ayarı ne yapar?

Her peteğin genellikle **dönüş tarafındaki** ayar vanası (rekor ya da balans vanası) kısılarak yakındaki peteklerin fazla su alması engellenir. Böylece su, uzaktaki peteklere de yeterli miktarda ulaşır. Amaç bütün peteklerin gidiş ve dönüş sıcaklıkları arasındaki farkın birbirine yakın olmasıdır.

## Nasıl yapılır?

1. Önce tesisatın havası alınır, basınç ve pompa ayarı kontrol edilir; kirli tesisatta önce temizlik yapılır.
2. Bütün petekler tam açık konuma getirilir, sistem ısıtılır.
3. Kombiye en yakın petekten başlanarak dönüş vanaları kademeli kısılır.
4. Peteklerin sıcaklıkları temaslı termometre ile ölçülür; en uzak petek yeterince ısınana kadar ayar tekrarlanır.

Ön ayarlı termostatik vanalarda ayar, vananın gövdesindeki rakamlı halka ile yapılır.

## Kullanıcı için not

Dönüş vanalarını ezbere kısmak sorunu çözmek yerine yer değiştirebilir. Bir odanın hiç ısınmaması çoğu zaman balansla değil **hava, çamur veya kapalı vana** ile ilgilidir. Bu nedenler önce elenmelidir.`,
  }),

  T('Gizli ısı', 'gizli-isi', {
    en: 'latent heat',
    desc: 'Gizli ısı nedir, yoğuşmalı kombiler bunu nasıl kullanır? Baca gazındaki su buharı, çiy noktası ve dönüş suyu sıcaklığının verime etkisi.',
    parts: ['ana-esanjor', 'kondens-sifonu', 'yogusma-gideri'],
    related: ['kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi', 'enerji-verimliligi/yogusmali-kombi-verimi-nasil-artirilir', 'kombi-kullanimi/yogusmali-kombi-nasil-kullanilir', 'teknik-sozluk/cig-noktasi'],
    body: `## Gizli ısı ile hissedilen ısı

Bir maddeyi ısıttığınızda sıcaklığı yükselir; bu **hissedilen ısıdır**. Su ise kaynarken bir süre sıcaklığı değişmeden enerji alır ve buhara dönüşür. Buhar yeniden suya dönüşürken (yoğuşurken) bu enerjiyi geri verir. Sıcaklık değişmeden alınıp verilen bu enerjiye **gizli ısı** denir.

## Kombiyle ne ilgisi var?

Doğal gaz yandığında su buharı da oluşur. Klasik (konvansiyonel) kombide bu buhar bacadan sıcak gaz halinde dışarı atılır; buharın taşıdığı gizli ısı kaybolur.

Yoğuşmalı kombinin eşanjörü, baca gazını **çiy noktasının altına kadar** soğutacak şekilde tasarlanmıştır. Buhar eşanjör yüzeyinde suya dönüşür ve gizli ısısını kalorifer suyuna bırakır. Yoğuşan su (kondens) sifon ve gider hattıyla atılır.

## Bu ısıyı geri kazanmanın koşulu

Gizli ısı ancak eşanjöre dönen su yeterince serinse geri kazanılır. Doğal gaz baca gazında bu sınır yaklaşık **55 °C dönüş suyu sıcaklığıdır**. Dönüş suyu bunun üzerinde kalırsa yoğuşmalı kombi de büyük ölçüde klasik kombi gibi çalışır.

Pratikte bu şu demektir:

- Kalorifer suyu sıcaklığını gereğinden yüksek tutmamak,
- Oda termostatı ve dış hava sensörü gibi düşük sıcaklıkta uzun süre çalışmayı sağlayan kontrolleri kullanmak,
- Peteklerin temiz ve dengeli olması.

## Yüzde 100'ü aşan verim nereden gelir?

Bazı kataloglarda yoğuşmalı kombiler için %100'ün üzerinde verim yazar. Bu, verimin gizli ısıyı hesaba katmayan **alt ısıl değere** göre hesaplanmasından kaynaklanır. Enerji yoktan var olmaz; gizli ısı hesaba katılınca verim %100'ün altındadır.`,
  }),

  T('Hermetik kombi', 'hermetik-kombi', {
    en: 'room-sealed boiler',
    desc: 'Hermetik kombi nedir? Kapalı yanma odası, koaksiyel baca, bacalı kombiden farkı ve hermetik kombide dikkat edilmesi gereken güvenlik noktaları.',
    parts: ['baca-sistemi', 'fan-motoru', 'hava-prosestati'],
    related: ['kombi-nasil-calisir/yanma-sisteminin-calisma-prensibi', 'kombi-nasil-calisir/kombinin-baca-ve-atik-gaz-sistemi', 'kombi-nasil-calisir/konvansiyonel-ve-yogusmali-kombi-farklari', 'teknik-sozluk/bacali-kombi'],
    body: `## Hermetik ne demek?

“Hermetik” sözcüğü sızdırmaz, kapalı anlamına gelir. Hermetik kombide yanma odası kapalı bir kutunun içindedir ve **odanın havasıyla bağlantısı yoktur**:

- Yanma için gereken hava dışarıdan, iç içe geçmiş (koaksiyel) bacanın dış halkasından alınır.
- Atık gaz, bacanın iç borusundan bir fan yardımıyla dışarı atılır.

## Bacalı (atmosferik) kombiden farkı

Bacalı kombiler yanma havasını kurulu oldukları odadan alır ve atık gazı doğal çekişle bina bacasına verir. Bu yüzden kurulu oldukları yerin havalandırması ve bacanın çekişi hayati önem taşır. Hermetik kombide oda havası yanmaya karışmadığı için mutfak, banyo ya da kapalı balkon gibi yerlere kurulum daha esnektir. Günümüzde satılan duvar tipi kombilerin büyük çoğunluğu hermetiktir; yoğuşmalı kombilerin tamamı kapalı yanma odalıdır.

## Güvenliği sağlayan parçalar

- **Fan:** Atık gazın dışarı atılmasını sağlar.
- **Hava prosestatı veya fan devri denetimi:** Fan yeterli akışı sağlamazsa ateşlemeye izin vermez.
- **Contalar ve yanma odası kapağı:** Kapalı yapının korunmasını sağlar.
- **Baca bağlantısı:** Bağlantı yerlerinin sızdırmaz ve baca ucunun açık olması gerekir.

## Dikkat edilecekler

- Baca ucunun önü kapatılmamalı, balkon kapatılırken baca ucu içeride kalmamalıdır.
- Baca boru uzunluğu ve dirsek sayısı kılavuzdaki sınırları aşmamalıdır.
- Bakımda yanma odası contaları ve baca bağlantıları kontrol edilir.

Hermetik olması, kombinin hiç zararlı gaz çıkarmayacağı anlamına gelmez; bacadaki bir ayrılma veya bozuk conta gazın içeri sızmasına yol açabilir. Gazlı cihaz bulunan evde CO dedektörü kullanmak bu yüzden önerilir.`,
    safety: true,
  }),

  T('Karbon monoksit (CO)', 'karbonmonoksit', {
    en: 'carbon monoxide',
    desc: 'Karbon monoksit (CO) nedir, kombiden nasıl kaynaklanabilir? Zehirlenme belirtileri, CO dedektörü, risk oluşturan durumlar ve acil durumda yapılacaklar.',
    parts: ['baca-sistemi', 'bruler', 'fan-motoru'],
    related: ['kombi-bakimi/baca-gazi-analizi-nedir', 'kombi-nasil-calisir/kombinin-baca-ve-atik-gaz-sistemi', 'kombi-nasil-calisir/kombinin-guvenlik-sistemleri', 'teknik-sozluk/co-dedektoru'],
    body: `## Neden tehlikelidir?

Karbon monoksit **renksiz, kokusuz ve tatsız** bir gazdır. Solunduğunda kandaki hemoglobine oksijenden çok daha kolay bağlanır ve vücudun oksijen almasını engeller. Kokusu olmadığı için fark edilmeden birikebilir. Doğal gaza katılan koku maddesi yalnızca **gaz kaçağını** fark ettirir; yanma sonucu oluşan CO'yu fark ettirmez.

## Kombiden nasıl kaynaklanabilir?

CO, yakıtın yeterli oksijenle yanmadığı **eksik yanma** durumunda oluşur. Kombilerde başlıca riskler:

- Bacanın tıkanması, ayrılması veya baca ucunun kapatılması;
- Bacalı (atmosferik) cihazlarda odanın yetersiz havalandırılması, çekişin bozulması;
- Brülör veya eşanjörün aşırı kirlenmesi, yanlış gaz ayarı;
- Yanma odası contalarının bozulması.

## Zehirlenme belirtileri

Baş ağrısı, baş dönmesi, bulantı, halsizlik ve uyku hali. Belirtilerin **evden çıkınca azalması** ve evde birden fazla kişide aynı anda görülmesi önemli bir uyarıdır.

## Ne yapmalı?

1. Belirti varsa veya CO alarmı çalarsa kapı ve pencereleri açın, cihazı kapatın ve ortamdan çıkın.
2. Belirtisi olan kişiler için **112 Acil Çağrı** aranmalıdır.
3. Kombi, bacası kontrol edilip sorun giderilmeden yeniden çalıştırılmamalıdır.

## Önlem

- Yıllık bakımda **baca gazı analizi** yapılması,
- Baca bağlantısı ve baca ucunun kontrolü,
- Kombinin bulunduğu evde standartlara uygun bir **CO dedektörü** kullanılması.`,
    safety: true,
  }),

  T('Ön basınç', 'on-basinc', {
    en: 'pre-charge pressure',
    desc: 'Genleşme tankında ön basınç nedir, kaç bar olmalı? Ön basıncın düşmesi, basıncın sürekli inip çıkması ve emniyet ventilinden su atmasıyla ilişkisi.',
    parts: ['genlesme-tanki', 'emniyet-ventili', 'manometre'],
    faults: ['kombi-basinc-yukseltiyor', 'kombi-yuksek-basinca-cikiyor', 'kombi-su-akitiyor'],
    related: ['kombi-nasil-calisir/genlesme-sisteminin-calisma-prensibi', 'kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali', 'teknik-sozluk/membran'],
    body: `## Tankın içi iki bölümdür

Genleşme tankı esnek bir zarla (membran) ikiye ayrılır: bir tarafta tesisat suyu, diğer tarafta basınçlandırılmış hava veya azot bulunur. Su ısınıp genleştiğinde zar havayı sıkıştırır ve fazla hacim tankta karşılanır. Bu sayede tesisat basıncı kontrollü biçimde yükselir.

**Ön basınç**, tankın su tarafı boşken hava tarafında bulunan basınçtır.

## Kaç bar olmalı?

Değer kombinin kılavuzunda yazar. Apartman dairesindeki duvar tipi kombilerin çoğunda fabrika ön basıncı **yaklaşık 0,75–1 bar** civarındadır. Ön basınç, tesisatın soğukken doldurulduğu basınçtan biraz düşük olacak şekilde seçilir. Yüksek katlı veya özel tesisatlarda farklı değer gerekebilir.

## Ön basınç düşerse ne olur?

Hava tarafı zamanla (ventilden, zardan) basınç kaybeder. Ön basınç azaldığında tank genleşmeyi karşılayamaz:

- Kombi ısındıkça manometre hızla yükselir, soğuyunca belirgin düşer;
- Basınç 3 bara yaklaşınca **emniyet ventili su atar**;
- Atılan su yüzünden soğuk tesisatta basınç düşer, kullanıcı tekrar su ekler; döngü tekrarlanır.

## Nasıl ölçülür ve ayarlanır?

Ölçüm, tankın hava ventilinden ve **tankın su tarafı basınçsızken** yapılır; yani kombinin su tarafı boşaltılır veya basıncı sıfırlanır. Tesisat doluyken yapılan ölçüm yanıltıcıdır. Ayar pompa ve manometre ile servis tarafından yapılır. Zar delinmişse (ventilden su gelirse) tank değiştirilir.`,
  }),

  T('Son sirkülasyon', 'son-sirkulasyon', {
    en: 'pump overrun',
    desc: 'Kombide son sirkülasyon nedir? Brülör söndükten sonra pompanın çalışmaya devam etmesinin nedeni, süresi ve arıza sanılan normal davranışlar.',
    parts: ['sirkulasyon-pompasi', 'ana-esanjor', 'limit-termostat'],
    faults: ['kombi-pompa-sesi', 'kombi-asiri-isiniyor'],
    related: ['kombi-nasil-calisir/pompanin-calisma-prensibi', 'kombi-nasil-calisir/kombinin-kalorifer-modunda-calismasi', 'teknik-sozluk/by-pass'],
    body: `## Brülör söndü, pompa neden hâlâ çalışıyor?

Kombi ayar sıcaklığına ulaşınca veya oda termostatı “yeter” dediğinde brülörü söndürür. Ancak ana eşanjörün metal gövdesi ve içindeki su o anda hâlâ çok sıcaktır. Pompa hemen dursaydı:

- eşanjördeki su yerinde ısınmaya devam eder, sıcaklık kısa süreliğine yükselirdi;
- aşırı ısı emniyeti (limit termostat) gereksiz yere devreye girebilirdi;
- eşanjörde biriken ısı boşa giderdi.

Bu yüzden kombiler brülör söndükten sonra pompayı **bir süre daha çalıştırır**. Bu süreye son sirkülasyon denir.

## Ne kadar sürer?

Süre, kombinin yazılımında tanımlıdır ve modele göre değişir; genellikle birkaç dakikadır. Bazı cihazlarda servis menüsünden ayarlanabilir. Sıcak su kullanımından sonra da kısa bir son sirkülasyon olabilir.

## Normal olan davranışlar

- Ekranda alev simgesi söndükten sonra kombinin bir süre daha **hafif bir uğultuyla** çalışması;
- Musluk kapandıktan sonra kısa süre pompanın dönmesi;
- Isıtma kapalıyken bile kombinin günde bir kez pompayı kısa süre çalıştırması. Bu ayrı bir işlevdir ve pompanın sıkışmasını önler.

## Ne zaman servis gerekir?

Pompa **hiç durmuyorsa**, son sirkülasyondan sonra da sürekli dönüyorsa veya brülör söner sönmez pompa da duruyor ve kombi aşırı ısınma hatası veriyorsa kart, sensör ya da pompa kontrol edilmelidir.`,
  }),

  T('Sahte alev', 'sahte-alev', {
    en: 'false flame',
    desc: 'Kombide sahte alev hatası nedir? Brülör kapalıyken alev sinyali algılanmasının nedenleri, kombinin neden kilitlendiği ve servisin kontrol ettiği noktalar.',
    parts: ['iyonizasyon-elektrodu', 'alev-algilama-sistemi', 'elektronik-ana-kart', 'gaz-valfi'],
    faults: ['kombi-reset-istiyor', 'kombi-hata-kodu-veriyor'],
    related: ['kombi-nasil-calisir/kombinin-guvenlik-sistemleri', 'kombi-nasil-calisir/kombinin-alev-olusturma-sureci', 'teknik-sozluk/on-havalandirma'],
    body: `## Kombi alevi nasıl “görür”?

Kombilerin çoğu alevi bir iyonizasyon elektroduyla algılar. Alev, elektriği çok az da olsa iletir. Kart, elektrot ile brülör arasından geçen bu küçük akımı ölçerek alevin yanıp yanmadığını anlar.

Güvenlik açısından iki durum kritiktir:

1. **Alev olması gerekirken sinyal yoksa:** Gaz verilip alev oluşmamış olabilir. Kombi gazı keser.
2. **Alev olmaması gerekirken sinyal varsa:** Buna sahte alev denir.

## Sahte alev neden tehlikeli sayılır?

Kombi her ateşlemeden önce “şu anda alev yok” durumunu doğrular. Brülör kapalıyken alev sinyali görülüyorsa kart, algılama devresine **güvenemez**: gerçek bir alev kaybını fark edemeyebilir. Bu nedenle kombi kendini kilitler ve çoğu modelde ekranda bir hata kodu gösterir.

## Olası nedenler

- İyonizasyon elektrodu veya kablosunda **nem, kurum ya da kaçak akım**;
- Elektrotun gövdeye veya brülöre yakın durması, seramik izolatörün çatlaması;
- Gaz valfinin tam kapanmaması nedeniyle brülörde küçük bir alevin kalması (seyrek ama ciddi);
- Kartın algılama devresinde arıza;
- Topraklama ve faz-nötr bağlantı sorunları.

## Ne yapılmalı?

Bir kez reset denenebilir. Hata kısa sürede tekrar ediyorsa reset tuşuna art arda basılmamalıdır. Elektrot, kablo, gaz valfi ve kart ölçümleri servis tarafından yapılır.`,
    safety: true,
  }),

  T('Ön havalandırma', 'on-havalandirma', {
    en: 'pre-purge',
    desc: 'Kombide ön havalandırma nedir? Ateşlemeden önce fanın yanma odasını süpürmesi, kaç saniye sürdüğü ve bu aşamada kalan kombinin olası arızaları.',
    parts: ['fan-motoru', 'hava-prosestati', 'baca-sistemi', 'elektronik-ana-kart'],
    faults: ['kombi-atesleme-yapmiyor', 'kombi-devreye-girmiyor'],
    related: ['kombi-nasil-calisir/kombinin-alev-olusturma-sureci', 'kombi-nasil-calisir/gaz-ve-hava-sisteminin-gorevi', 'teknik-sozluk/sahte-alev'],
    body: `## Ateşleme sırasının ilk adımı

Isı talebi geldiğinde kombi doğrudan gazı açmaz. Önce fan çalışır ve yanma odasındaki havayı bacadan dışarı atar. Bu birkaç saniyelik süreye ön havalandırma denir. Amaç, odada önceki çalışmadan kalmış olabilecek gazı uzaklaştırmak ve ateşleme anında **yalnızca temiz hava** bulunmasını sağlamaktır.

## Kombi bu sırada neyi kontrol eder?

- **Fanın gerçekten döndüğünü:** Hava prosestatı (fark basınç şalteri) veya fan devir sinyaliyle;
- **Hava yolunun açık olduğunu:** Baca tıkalıysa veya hortum çıkmışsa prosestat kapanmaz;
- **Alev sinyali olmadığını:** Sahte alev varsa ateşlemeye geçilmez.

Bu koşullar sağlanmadan kombi ateşleme kıvılcımını başlatmaz ve gaz valfini açmaz.

## Ön havalandırmada kalan kombi

Fan sesi duyulduğu halde kombi ateşlemeye geçmiyor, bir süre sonra hata veriyorsa olası nedenler:

- Hava prosestatı hortumunda su, kir veya çatlak;
- Prosestatın kendisinin arızalı olması;
- Baca ucunun kapalı, bacanın tıkalı veya hatalı monte edilmiş olması;
- Fanın düşük devirde dönmesi;
- Kartın fan sinyalini okuyamaması.

Fan hiç çalışmıyorsa sorun fan motoru, kablosu veya kart tarafındadır.

## Normal davranış

Kombi her çalışmaya başlamadan önce kısa bir fan sesi duyulması ve alevin birkaç saniye sonra yanması normaldir. Bazı modellerde ateşleme denemesi başarısız olursa yeniden ön havalandırma yapılır.`,
  }),

  T('Kolektör', 'kolektor', {
    en: 'manifold',
    desc: 'Kalorifer tesisatında kolektör nedir? Peteklere su dağıtan kolektörlü sistemin çalışması, vana ve hava purjörleri, sık görülen sorunlar.',
    faults: ['kombi-peteklerin-tamamini-isitmiyor'],
    related: ['petek-ve-kalorifer-tesisati/kalorifer-tesisati-nasil-calisir', 'petek-ve-kalorifer-tesisati/petek-vanalari-nasil-calisir', 'teknik-sozluk/balans-ayari'],
    body: `## Kolektörlü tesisat nasıl çalışır?

Kolektör, kombiden gelen sıcak suyu birden fazla hatta paylaştıran **dağıtım borusu**dur. Kolektörlü tesisatta:

- kombiden çıkan gidiş hattı kolektörün **gidiş** tarafına bağlanır;
- her peteğe kolektörden ayrı bir gidiş borusu, petekten de kolektörün **dönüş** tarafına ayrı bir boru gider;
- dönüş kolektöründe toplanan soğumuş su tek hatla kombiye döner.

Borular genellikle şapın içinden geçen esnek borulardır. Kolektör çoğunlukla bir dolap içinde, koridor veya banyo duvarında bulunur.

## Dallı (T bağlantılı) tesisattan farkı

Eski tesisatlarda petekler ana boruya T parçalarla sırayla bağlanır. Kolektörlü sistemde her petek kendi hattına sahip olduğu için **ayrı ayrı kapatılabilir**, dengeleme daha kolay yapılır ve bir peteğin sökülmesi diğerlerini etkilemez.

## Kolektörde neler bulunur?

- Her hat için kapatma veya ayar vanaları;
- Hava purjörleri (çoğu zaman uçlarda);
- Bazı tesisatlarda doldurma-boşaltma muslukları ve termometreler;
- Yerden ısıtmada debi göstergeli ayar vanaları.

## Sık görülen sorunlar

- **Bir petek hiç ısınmıyor:** Kolektördeki o hattın vanası kapalı veya hatta hava kalmış olabilir.
- **Kolektör dolabında nem veya damlama:** Rakor ve vana bağlantılarında küçük kaçaklar zamanla tesisat basıncının düşmesine yol açar.
- **Uzaktaki odalar geç ısınıyor:** Hatlar arasında dengeleme yapılmamış olabilir.`,
  }),

  T('Debi', 'debi', {
    en: 'flow rate',
    desc: 'Kombide debi nedir? Sıcak su debisi, kalorifer suyu debisi, litre/dakika ölçüsü, düşük debide kombinin sıcak su vermemesi ve sıcaklık dalgalanması.',
    parts: ['debi-sensoru', 'akis-turbini', 'plakali-esanjor', 'su-akis-anahtari'],
    faults: ['kombi-sicak-su-vermiyor', 'kombi-sicak-su-dalgali', 'kombi-sicak-suya-gecmiyor'],
    related: ['kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi', 'kombi-kullanimi/kombi-sicak-su-ayari-nasil-yapilir', 'teknik-sozluk/sicak-su-kapasitesi'],
    body: `## Basit tanım

Debi, bir borudan belirli sürede geçen su miktarıdır. Kombilerde genellikle **litre/dakika** ile ifade edilir. Bir kovayı musluktan doldurup süresini ölçerek evdeki musluk debisini kabaca hesaplayabilirsiniz: 10 litrelik kova 1 dakikada doluyorsa debi 10 litre/dakikadır.

## Kombide debinin iki anlamı

**1. Kullanım sıcak suyu debisi**

Musluk açıldığında kombinin sıcak su moduna geçmesi için suyun belirli bir hızla akması gerekir. Akış türbini veya debi sensörü bu akışı algılar. Debi eşik değerin altındaysa (birçok cihazda yaklaşık 2 litre/dakika civarı, modele göre değişir) kombi devreye girmez veya brülör sönüp yanar.

**2. Kalorifer suyu debisi**

Pompanın kombi ile petekler arasında dolaştırdığı su miktarıdır. Debi yetersizse eşanjörde ısı birikir, kombi aşırı ısınır, petekler geç ısınır.

## Düşük debinin yaygın nedenleri

- Musluk perlatörü veya duş başlığında kireç;
- Kombinin soğuk su girişindeki süzgecin tıkanması;
- Plakalı eşanjörde kireç;
- Şebeke basıncının düşük olması;
- Kalorifer tarafında kirli tesisat, hava veya pompa sorunu.

## Debi ile sıcaklık ilişkisi

Kombinin gücü sabitken musluktan ne kadar çok su akarsa su o kadar az ısınır. Duşta sıcaklık düşüyorsa debiyi biraz azaltmak suyu ısıtır. Kombinin hangi debide kaç derece ısıtabileceği teknik föydeki sıcak su kapasitesi değerinde yazar.`,
  }),

  T('Bar', 'bar', {
    desc: 'Bar nedir, kombi basıncında ne anlama gelir? Bar, mbar, psi ve metre su sütunu dönüşümleri, su basıncı ile gaz basıncı arasındaki fark.',
    parts: ['manometre', 'su-basinc-sensoru', 'emniyet-ventili'],
    related: ['kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali', 'kombi-kullanimi/kombide-basinc-nasil-okunur', 'petek-ve-kalorifer-tesisati/tesisattaki-su-basinci-neden-onemlidir', 'teknik-sozluk/on-basinc'],
    body: `## Bir bar ne kadar?

Bar bir basınç birimidir. 1 bar, deniz seviyesindeki hava basıncına çok yakındır. Kombilerde kullanılan birimlerle karşılaştırması:

| Birim | 1 bar karşılığı |
|---|---|
| kilopaskal (kPa) | 100 kPa |
| milibar (mbar) | 1000 mbar |
| metre su sütunu (mSS) | yaklaşık 10,2 m |
| psi | yaklaşık 14,5 psi |

## Kombide hangi basınç bar ile gösterilir?

Kombinin ön panelindeki manometre veya ekran, **kalorifer tesisatındaki su basıncını** bar cinsinden gösterir. Bu basınç sayesinde su, en üstteki peteğe kadar dolar ve pompa hava emmeden çalışır.

- Çoğu kombi için soğuk tesisatta önerilen aralık **1–1,5 bar** civarıdır. Değer kılavuzda yazar.
- Kombi ısındıkça su genleşir, basınç biraz yükselir; bu normaldir.
- Yaklaşık **3 bar**da emniyet ventili su atar.

Manometredeki “0” atmosfer basıncına göre ölçümdür. Yani manometre 0 gösteriyorsa tesisatta ek basınç yok demektir.

## Gaz basıncı farklıdır

Doğal gaz kombiye çok daha düşük basınçla gelir ve **milibar (mbar)** ile ölçülür. Konutlardaki gazlı cihazların giriş basıncı yaklaşık 21 mbar'dır, yani 0,021 bar. Gaz basıncı ölçümü ve ayarı yalnızca yetkin servis tarafından yapılır.

## Pratik bilgi

Su basıncı 1 bar artarsa su yaklaşık 10 metre daha yükseğe itilebilir. Bu yüzden müstakil iki katlı bir evde ya da kombinin en üst kattaki peteklerden çok aşağıda olduğu tesisatlarda daha yüksek basınç gerekebilir.`,
  }),

  T('Membran', 'membran', {
    en: 'diaphragm',
    desc: 'Kombide membran nedir? Genleşme tankı zarı, hava prosestatı ve gaz valfindeki membranlar, membran delinmesinin belirtileri ve sonuçları.',
    parts: ['genlesme-tanki', 'hava-prosestati', 'gaz-valfi'],
    faults: ['kombi-basinc-yukseltiyor', 'kombi-su-akitiyor'],
    related: ['kombi-nasil-calisir/genlesme-sisteminin-calisma-prensibi', 'teknik-sozluk/on-basinc'],
    body: `## Esnek bir ayırıcı

Membran, iki bölümü birbirinden ayıran **esnek bir zardır**. Genellikle kauçuk veya benzeri elastik bir malzemeden yapılır. Bir taraftaki basınç değiştiğinde zar esneyerek hareket eder ve bu hareket bir işe dönüştürülür: hacim karşılamak, bir kontağı kapatmak veya bir vanayı açmak gibi.

## Kombide membran nerelerde bulunur?

**Genleşme tankı**

En bilinen membran buradadır. Zar, tesisat suyunu tankın hava tarafından ayırır. Su ısınıp genleşince zar havayı sıkıştırır; su soğuyunca hava zarı geri iter.

**Hava prosestatı**

Fanın oluşturduğu basınç farkı, prosestatın içindeki küçük bir membranı iter ve bir elektrik kontağını kapatır. Kombi bu sinyalle fanın yeterli hava akışı sağladığını anlar.

**Gaz valfi ve bazı hidrolik parçalar**

Gaz valflerinin içinde basınç ayarına yardımcı olan membranlar bulunur. Bazı eski tip kombilerde sıcak su akışını algılayan su vanası da membranlıdır.

## Membran delinirse

- **Genleşme tankında:** Tankın hava ventilinden su gelir, tank su ile dolar ve genleşmeyi karşılayamaz. Isınınca basınç hızla yükselir ve emniyet ventili su atar.
- **Hava prosestatında:** Kontak kapanmaz, kombi ateşlemeye geçmez ve hata verir.
- **Gaz valfinde:** Gaz ayarı bozulabilir. Bu bir güvenlik konusudur; valf onarılmaz, değiştirilir.

Membranlar yaşla ve yüksek sıcaklıkla sertleşir. Bakımda tank ön basıncı ve prosestat çalışması kontrol edilir.`,
  }),

  T('Ön karışımlı brülör', 'premix-brulor', {
    en: 'premix burner',
    title: 'Ön karışımlı (premix) brülör nedir?',
    desc: 'Premix (ön karışımlı) brülör nedir? Gaz ile havanın brülörden önce karıştırılması, atmosferik brülörden farkları, yoğuşmalı kombilerdeki yeri.',
    parts: ['bruler', 'fan-motoru', 'gaz-valfi', 'ana-esanjor'],
    related: ['kombi-nasil-calisir/yanma-sisteminin-calisma-prensibi', 'kombi-nasil-calisir/gaz-ve-hava-sisteminin-gorevi', 'kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi', 'teknik-sozluk/modulasyon'],
    body: `## İki tip brülör

**Atmosferik (kısmi ön karışımlı) brülör:** Klasik kombilerde kullanılır. Gaz, enjektörlerden yüksek hızla çıkarken çevresindeki havanın bir kısmını kendisiyle birlikte çeker. Yanma için gereken havanın geri kalanı alevin çevresinden alınır. Brülör yan yana dizilmiş paslanmaz çelik çubuklar şeklindedir ve alevler mavi, sivri dillerdir.

**Ön karışımlı (premix) brülör:** Yoğuşmalı kombilerde kullanılır. Gaz ile hava, bir fan yardımıyla **brülöre girmeden önce** belirli bir oranda karıştırılır. Karışım, genellikle silindir veya düz plaka şeklindeki gözenekli bir yüzeyden çıkarak yanar. Alev kısa ve yüzeye yakındır.

## Premix brülörün avantajları

- **Hassas oran:** Gaz-hava oranı fan hızına göre ayarlandığı için temiz ve tam bir yanma sağlanır.
- **Geniş modülasyon:** Kombi düşük güçte de dengeli yanabilir.
- **Düşük emisyon:** Alev sıcaklığı kontrollü olduğu için NOx ve CO emisyonu düşüktür.
- **Kompakt yapı:** Yoğuşmalı eşanjörle birlikte küçük bir yanma odası oluşturur.

## Dikkat isteyen yanları

- Gaz-hava oranı hassastır. Ayar **baca gazı analizi** ile yapılır ve kılavuzdaki değerlere uyulur.
- Brülör yüzeyindeki gözenekler kirlenmeye ve hasara duyarlıdır; temizliği özen ister.
- Brülör contaları ve yalıtım plakası bakımda kontrol edilir; hasarlı conta sızıntıya yol açabilir.

Brülör sökme, temizleme ve gaz ayarı kullanıcı tarafından yapılmaz.`,
    safety: true,
  }),

  T('Çiy noktası', 'cig-noktasi', {
    en: 'dew point',
    def: 'Baca gazındaki su buharının yoğuşmaya başladığı sıcaklık. Doğal gaz baca gazında yaklaşık 55–57 °C’dir.',
    desc: 'Çiy noktası nedir, yoğuşmalı kombi için neden önemlidir? Baca gazının yoğuşma sıcaklığı, dönüş suyu sıcaklığı ve verim ilişkisi.',
    link: '/kombi-teknik-bilgi-merkezi/kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi/',
    parts: ['ana-esanjor', 'kondens-sifonu'],
    related: ['enerji-verimliligi/yogusmali-kombi-verimi-nasil-artirilir', 'kombi-kullanimi/yogusmali-kombi-nasil-kullanilir', 'teknik-sozluk/gizli-isi', 'teknik-sozluk/delta-t'],
    body: `## Günlük hayattan örnek

Soğuk bir bardağın dışında su damlacıkları oluşur. Bardağın yüzeyi, havadaki nemin yoğuşacağı sıcaklığın altına inmiştir. Bu sınır sıcaklığa çiy noktası denir.

## Baca gazında çiy noktası

Doğal gaz yandığında oluşan baca gazı bol miktarda su buharı içerir. Normal yanma koşullarında bu buhar yaklaşık **55–57 °C**'nin altına soğutulduğunda yoğuşmaya başlar. Kesin değer, yanmadaki hava fazlalığına bağlıdır: hava fazlalığı arttıkça çiy noktası biraz düşer.

## Yoğuşmalı kombi için anlamı

Yoğuşmalı kombi, buharın gizli ısısını geri kazanmak için baca gazını eşanjörde çiy noktasının altına kadar soğutmak ister. Baca gazını soğutan şey, eşanjöre **dönen kalorifer suyudur**. Bu yüzden:

- Dönüş suyu çiy noktasının altındaysa buhar yoğuşur, kombi yüksek verimle çalışır.
- Dönüş suyu bu değerin üstündeyse yoğuşma azalır veya durur, kazanç kaybolur.

Kombinin “gidiş” sıcaklığını 50–60 °C civarında tutmak, gidiş-dönüş farkının makul olması ve petekleri temiz tutmak dönüş suyunu düşük tutmaya yardım eder. Soğuk günlerde daha yüksek sıcaklık gerekebilir; amaç gereksiz yüksek ayar yapmamaktır.

## Klasik kombilerde neden istenmez?

Konvansiyonel kombilerin eşanjörü ve bacası yoğuşma suyuna dayanacak şekilde yapılmamıştır. Baca gazı asidik olduğu için bu cihazlarda yoğuşma korozyona yol açar. Bu nedenle klasik kombilerde dönüş suyunun çok düşük kalması istenmez.`,
  }),

  T('Bacalı kombi', 'bacali-kombi', {
    en: 'open-flued boiler',
    def: 'Yanma havasını kurulu olduğu odadan alan ve atık gazı doğal çekişle bina bacasına veren açık yanma odalı (atmosferik) kombi.',
    desc: 'Bacalı (atmosferik) kombi nedir? Hermetik kombiden farkı, havalandırma ve baca çekişi şartları, bacalı cihazlarda karbon monoksit riski.',
    link: '/kombi-teknik-bilgi-merkezi/kombi-nasil-calisir/kombinin-baca-ve-atik-gaz-sistemi/',
    parts: ['baca-sistemi', 'bruler'],
    related: ['kombi-nasil-calisir/yanma-sisteminin-calisma-prensibi', 'teknik-sozluk/hermetik-kombi', 'teknik-sozluk/karbonmonoksit', 'teknik-sozluk/co-dedektoru'],
    body: `## Çalışma şekli

Bacalı kombide yanma odası açıktır. Brülör, yanma için gereken havayı **kombinin bulunduğu odadan** alır. Yanma sonrası oluşan sıcak gazlar, sıcak havanın yükselmesiyle oluşan doğal çekişle kombinin üstündeki baca başlığından bina bacasına gider. Cihazda genellikle fan bulunmaz.

## Neden özel şartlar gerekir?

Bacalı bir cihazın güvenli çalışması, iki şeye bağlıdır:

1. **Odaya yeterli taze hava girmesi.** Kapı ve pencereler sıkı kapalıysa, havalandırma menfezleri tıkanmışsa yanma için hava yetmez, eksik yanma ve karbon monoksit oluşabilir.
2. **Bacanın iyi çekmesi.** Tıkalı, yetersiz kesitli veya başka cihazlarla paylaşılan baca, gazların geri dönmesine yol açabilir.

Bacalı cihazlarda baca gazı geri tepmesini algılayan bir **baca sensörü (baca termostatı)** bulunur; gaz geri gelirse cihazı kapatır. Bu parçanın devre dışı bırakılması hayati risk oluşturur.

## Hermetik kombiden farkı

| | Bacalı (atmosferik) | Hermetik |
|---|---|---|
| Yanma havası | Odadan | Dışarıdan, baca boru üzerinden |
| Atık gaz | Doğal çekişle bina bacasına | Fanla koaksiyel bacadan |
| Kurulum yeri | Havalandırması uygun, yaşam alanından ayrılmış yer | Daha esnek |

## Dikkat edilecekler

- Kombinin bulunduğu yerdeki havalandırma menfezleri kapatılmamalıdır.
- Aynı ortamda güçlü aspiratör çalıştırmak çekişi ters çevirebilir.
- Baca ve baca bağlantısı düzenli kontrol edilmeli, evde CO dedektörü bulunmalıdır.
- Eski bacalı cihazların değişimi gündeme geldiğinde, gaz dağıtım şirketinin kuralları ve proje gereklilikleri dikkate alınır.`,
    safety: true,
  }),

  T('CO dedektörü', 'co-dedektoru', {
    en: 'carbon monoxide alarm',
    def: 'Ortamdaki karbon monoksit gazını ölçen ve tehlikeli seviyede sesli alarm veren cihaz. Gaz kaçak dedektöründen farklıdır.',
    desc: 'CO dedektörü nedir, nereye takılır? Karbon monoksit alarmı ile doğal gaz alarmının farkı, yerleşim, test ve kullanım ömrü hakkında bilmeniz gerekenler.',
    related: ['kombi-nasil-calisir/kombinin-guvenlik-sistemleri', 'kombi-bakimi/baca-gazi-analizi-nedir', 'teknik-sozluk/karbonmonoksit', 'teknik-sozluk/bacali-kombi'],
    body: `## İki farklı alarm

| | CO dedektörü | Doğal gaz (metan) dedektörü |
|---|---|---|
| Neyi algılar? | Yanmadan çıkan karbon monoksiti | Kaçan doğal gazı |
| Neden önemli? | CO kokusuzdur, fark edilmez | Kokulu olsa da uyurken fark edilmeyebilir |
| Tipik yer | Cihazın bulunduğu oda ve yatak odaları | Doğal gaz havadan hafif olduğu için tavana yakın |

Biri diğerinin yerini tutmaz. Kombi ve ocak gibi gazlı cihaz bulunan evlerde ikisi birlikte kullanılabilir.

## Nereye takılır?

Yerleşim, cihazın kendi kılavuzuna göre yapılmalıdır. Genel olarak:

- Gazlı cihazın bulunduğu odada, cihazdan **bir-üç metre** uzakta;
- Yatak odalarında, uyurken alarm duyulabilecek yerde;
- Köşelere, perde arkasına, pencere ve havalandırma ağzının hemen yanına, ocak buharının doğrudan geldiği yere takılmaz.

## Seçerken

- Üzerinde **EN 50291** standardına uygunluk işareti bulunan cihaz tercih edilmelidir.
- Pil ile çalışanlarda pil durumu, kabloya bağlı olanlarda yedek pil önemlidir.
- Sensörlerin bir kullanım ömrü vardır. Bu süre ürüne göre değişir ve cihazın üzerinde yazar; süre dolunca cihaz değiştirilir.

## Kullanım

- Test düğmesiyle cihaz düzenli aralıklarla denenmelidir.
- Alarm çalarsa: kapı ve pencereleri açın, gazlı cihazları kapatın, ortamı terk edin. Rahatsızlık hissedilirse **112** aranır.
- Cihaz susturulup kombi yeniden çalıştırılmamalı; baca ve kombi kontrol edilmelidir.

Dedektör bir **son uyarı** önlemidir. Kombinin düzenli bakımı ve baca kontrolünün yerine geçmez.`,
    safety: true,
  }),

  T('Delta T (gidiş-dönüş farkı)', 'delta-t', {
    en: 'ΔT',
    def: 'Kalorifer suyunun kombiden çıkış (gidiş) sıcaklığı ile kombiye dönüş sıcaklığı arasındaki fark.',
    desc: 'Kombide Delta T (ΔT) nedir? Gidiş ve dönüş suyu sıcaklığı farkının anlamı, normal değerler, çok yüksek veya çok düşük farkın gösterdiği sorunlar.',
    link: '/kombi-teknik-bilgi-merkezi/petek-ve-kalorifer-tesisati/kalorifer-tesisati-nasil-calisir/',
    parts: ['sirkulasyon-pompasi', 'ntc-sensoru', 'sicaklik-sensorleri'],
    faults: ['kombi-asiri-isiniyor', 'kombi-peteklerin-tamamini-isitmiyor', 'kombi-kisa-araliklarla-calisiyor'],
    related: ['petek-ve-kalorifer-tesisati/peteklerin-verimli-calismasi', 'teknik-sozluk/cig-noktasi', 'teknik-sozluk/balans-ayari'],
    body: `## Ne anlatır?

Kombiden 60 °C çıkan su, peteklerde ısısını odaya verip kombiye 45 °C dönüyorsa Delta T (ΔT) 15 °C'dir. Bu fark, suyun tesisatta ne kadar ısı bıraktığını gösterir. Aynı ısı, iki şekilde taşınabilir:

- **Çok su, küçük fark:** Pompa hızlı döner, su az soğur.
- **Az su, büyük fark:** Su yavaş akar, peteklerde daha çok soğur.

## Hangi değerler normaldir?

Konut tesisatları çoğunlukla **15–20 °C** civarında bir farkla tasarlanır. Yoğuşmalı kombilerde dönüş suyunu düşük tutmak için farkın biraz daha büyük olması istenebilir. Bazı kombiler pompa hızını bu farkı sabit tutacak şekilde otomatik ayarlar. Doğru değer, kombinin ve tesisatın tasarımına bağlıdır.

## Fark çok büyükse

Su peteklerde çok fazla soğuyorsa, yani dönüş sıcaklığı çok düşükse:

- Pompa yeterli suyu dolaştıramıyor olabilir (düşük devir, arıza, hava);
- Tesisat kirli, filtre tıkalı ya da vanalar kısık olabilir;
- Uzak petekler ılık kalır, kombi aşırı ısınma uyarısı verebilir.

## Fark çok küçükse

Gidiş ile dönüş neredeyse aynı sıcaklıktaysa:

- Su peteklere uğramadan kısa devreden (by-pass) dönüyor olabilir;
- Petek vanalarının çoğu kapalı veya termostatik vanalar kısılmış olabilir;
- Kombi kısa sürede ayar sıcaklığına ulaşır ve sık yanıp söner.

## Nasıl ölçülür?

Bazı kombiler gidiş ve dönüş sıcaklığını servis menüsünde gösterir. Ayrıca kombinin altındaki gidiş ve dönüş borularına temaslı termometre ile bakılabilir. Ölçüm, kombi kararlı çalışırken yapılmalıdır.`,
  }),

  T('Alt ve üst ısıl değer', 'alt-ve-ust-isil-deger', {
    en: 'net and gross calorific value',
    def: 'Yakıtın yanınca verdiği ısı. Üst ısıl değer su buharının yoğuşma ısısını da içerir; alt ısıl değer içermez.',
    desc: 'Alt ısıl değer ve üst ısıl değer nedir? Yoğuşmalı kombilerde yüzde 100’ü aşan verim değerlerinin anlamı ve doğal gazın enerji içeriği.',
    related: ['kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi', 'enerji-verimliligi/yogusmali-kombi-verimi-nasil-artirilir', 'teknik-sozluk/gizli-isi', 'teknik-sozluk/dogal-gaz-m3-ve-kwh'],
    body: `## İki farklı hesap

Doğal gaz yandığında ısı ve su buharı oluşur. Yakıtın enerjisini hesaplarken iki yol vardır:

- **Üst ısıl değer (Hs, brüt):** Baca gazındaki su buharının yoğuşturulup gizli ısısının da alındığı varsayılır.
- **Alt ısıl değer (Hi, net):** Su buharının buhar olarak bacadan çıktığı varsayılır; gizli ısı hesaba katılmaz.

Doğal gazda üst ısıl değer, alt ısıl değerden yaklaşık **%11** daha büyüktür.

## %109 verim nasıl olur?

Avrupa'da kombi verimleri uzun süre **alt ısıl değere** göre ifade edildi. Klasik kombi buharı zaten yoğuşturmadığı için bu hesap mantıklıydı. Yoğuşmalı kombi ise buharın bir kısmını yoğuşturup gizli ısıyı da geri kazanır. Bu ek ısı alt ısıl değere oranlandığında sonuç %100'ü geçer; kataloglarda %105–109 gibi değerler bu yüzden görülür.

Aynı cihazın verimi üst ısıl değere göre hesaplandığında **%100'ün altında** kalır. Yani enerji yoktan var olmaz; sadece ölçüt farklıdır.

## Bugünkü enerji etiketlerinde

Avrupa Birliği'nin ErP düzenlemesiyle birlikte ürün bilgi föylerinde **mevsimsel ısıtma verimi** (ηs) yer alır ve bu değer üst ısıl değer esas alınarak hesaplanır. Bu nedenle etiketteki değer %90'lar civarındadır ve katalogdaki %108 gibi değerle doğrudan karşılaştırılamaz.

## Kullanıcı için anlamı

İki kombiyi karşılaştırırken verim değerinin **hangi ölçüte göre** verildiğine bakın. Yoğuşmalı bir kombinin katalog verimine gerçekten yaklaşması ise dönüş suyunun düşük tutulmasına bağlıdır.`,
  }),

  T('kcal/h ve kW', 'kcal-h-ve-kw', {
    def: 'Isıtma gücü birimleri. 1 kW yaklaşık 860 kcal/h’e eşittir; 24 kW’lık bir kombi yaklaşık 20.600 kcal/h güç verir.',
    desc: 'kcal/h ve kW nedir, nasıl çevrilir? Kombi gücünün iki birimi, 24 kW kaç kcal/h eder, eski ve yeni kombi kapasitelerini karşılaştırma.',
    link: '/kombi-teknik-bilgi-merkezi/enerji-verimliligi/kombi-kapasitesi-nasil-secilir/',
    related: ['enerji-verimliligi/kombi-kapasitesi-nasil-secilir', 'teknik-sozluk/modulasyon', 'teknik-sozluk/sicak-su-kapasitesi'],
    body: `## İki birim, aynı şey

Bir kombinin ısıtma gücü iki birimle ifade edilebilir:

- **kW (kilovat):** Uluslararası birim. Günümüzde kombi kataloglarında ve etiketlerinde kullanılır.
- **kcal/h (kilokalori/saat):** Eskiden yaygın olan birim. Türkiye'de özellikle eski kombilerde ve petek hesaplarında hâlâ karşınıza çıkar.

**1 kW ≈ 860 kcal/h**

## Sık kullanılan değerler

| kW | Yaklaşık kcal/h |
|---|---|
| 20 kW | 17.200 kcal/h |
| 24 kW | 20.600 kcal/h |
| 28 kW | 24.100 kcal/h |
| 30 kW | 25.800 kcal/h |
| 35 kW | 30.100 kcal/h |

Örneğin eski bir “20.000'lik” kombi yaklaşık 23–24 kW güce denk gelir.

## Kataloglarda dikkat edilecekler

Bir kombinin teknik föyünde birden fazla güç değeri yazar:

- **Isıtma gücü** ve **sıcak su gücü** farklı olabilir. Birçok kombide sıcak su gücü daha yüksektir.
- **Isıl yük** (yakılan gazın enerjisi) ile **ısıl güç** (suya aktarılan ısı) farklıdır; aradaki fark verimden kaynaklanır.
- Yoğuşmalı kombilerde güç, sıcaklık rejimine göre (örneğin 80/60 °C veya 50/30 °C) ayrı ayrı verilir.

## Peteklerde de aynı birim

Petek (panel radyatör) katalogları da ısı verimini çoğunlukla watt veya kcal/h olarak verir. Evdeki peteklerin toplam ısı verimi, kombinin ısıtma gücüyle uyumlu olmalıdır.`,
  }),

  T('Sıcak su kapasitesi', 'sicak-su-kapasitesi', {
    def: 'Kombinin belirli bir sıcaklık artışında dakikada kaç litre sıcak su verebildiği; teknik föyde ΔT 25 veya ΔT 30 değeriyle yazılır.',
    desc: 'Kombinin sıcak su kapasitesi nedir? ΔT 25 ve ΔT 30 litre/dakika değerlerinin anlamı, aynı anda iki musluk kullanımı ve kışın suyun neden az ısındığı.',
    link: '/kombi-teknik-bilgi-merkezi/kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi/',
    parts: ['plakali-esanjor', 'akis-turbini', 'debi-sensoru'],
    faults: ['kombi-sicak-su-dalgali', 'kombi-sicak-su-vermiyor'],
    related: ['kombi-kullanimi/kombi-sicak-su-ayari-nasil-yapilir', 'teknik-sozluk/debi', 'teknik-sozluk/kcal-h-ve-kw'],
    body: `## Teknik föyde ne yazar?

Kombi kataloglarında sıcak su kapasitesi şöyle verilir: “ΔT 25 °C'de 13,8 litre/dakika” veya “ΔT 30 °C'de 11,5 litre/dakika”. Bu, kombinin şebeke suyunun sıcaklığını **25 ya da 30 derece artırarak** dakikada bu kadar sıcak su verebileceği anlamına gelir.

Örnek: Şebeke suyu 10 °C ise, ΔT 30 ile kombi 40 °C su verir.

## Güç ile kapasite ilişkisi

Yaklaşık hesap şöyledir:

**litre/dakika ≈ güç (kW) × 14,3 ÷ ΔT**

24 kW'lık bir kombi için:
- ΔT 25 → yaklaşık 13,8 litre/dakika
- ΔT 30 → yaklaşık 11,5 litre/dakika

Gerçek değer, cihazın sıcak su gücüne ve veriminine göre değişir; esas alınacak değer teknik föydekidir.

## Kışın su neden daha az ısınır?

Kışın şebeke suyu daha soğuk gelir. Kombinin gücü sabit olduğu için aynı debide suyu ancak aynı miktar ısıtabilir. Yazın 15 °C gelen su 45 °C'ye çıkarken, kışın 5 °C gelen su aynı debide 35 °C'de kalabilir. Debiyi biraz azaltmak sıcaklığı yükseltir.

## Aynı anda iki musluk

Kombili sistemde sıcak su anlık ısıtılır; depo yoktur. İki musluk birlikte açıldığında toplam debi kapasiteyi aşarsa her iki musluktan da daha ılık su gelir. Banyo sayısı fazla olan evlerde bu durum kapasite seçimi yapılırken dikkate alınır.

## Kapasiteyi düşüren durumlar

- Plakalı eşanjörde kireç;
- Kombinin giriş süzgecinde tıkanma;
- Gaz basıncının veya kombi gaz ayarının yetersiz olması;
- Sıcak su sıcaklık ayarının düşük tutulması.`,
  }),

  T('Doğal gaz m³ ve kWh', 'dogal-gaz-m3-ve-kwh', {
    def: 'Doğal gaz sayaçta metreküp (m³) olarak ölçülür; faturada bu hacim gazın ısıl değeriyle kilovatsaate (kWh) çevrilir.',
    desc: 'Doğal gaz faturasında m³ ve kWh ne demek? Isıl değer ile çevirme, bir metreküp gazın enerjisi ve kombi tüketimini kabaca hesaplama.',
    link: '/kombi-teknik-bilgi-merkezi/enerji-verimliligi/kombi-dogal-gaz-tuketimi-nasil-azaltilir/',
    faults: ['kombi-fazla-gaz-yakiyor'],
    related: ['enerji-verimliligi/kombi-dogal-gaz-tuketimi-nasil-azaltilir', 'enerji-verimliligi/isi-kayiplari-nereden-olur', 'teknik-sozluk/alt-ve-ust-isil-deger', 'teknik-sozluk/kcal-h-ve-kw'],
    body: `## Sayaç hacmi, fatura enerjiyi gösterir

Evdeki doğal gaz sayacı geçen gazın **hacmini** metreküp (m³) olarak ölçer. Oysa gazın her metreküpünün içerdiği enerji, gazın bileşimine göre küçük farklılıklar gösterir. Bu yüzden faturada hacim, o döneme ait **ortalama ısıl değer** ile çarpılarak kilovatsaate (kWh) çevrilir ve ücret enerji üzerinden hesaplanır.

Türkiye'de dağıtılan doğal gazın üst ısıl değeri bir metreküp için yaklaşık **10,5–10,7 kWh** civarındadır. Faturanızda kullanılan değer ayrıca yazar.

## Kombi tüketimini kabaca hesaplamak

24 kW'lık bir kombi **tam güçte** bir saat yansa yaklaşık 2,5 m³ gaz yakar. Ancak kombiler çoğu zaman tam güçte çalışmaz; modülasyon yapar, ayar sıcaklığına ulaşınca söner. Bu nedenle günlük tüketim:

- dış sıcaklığa,
- evin yalıtımına ve büyüklüğüne,
- termostat ve kazan suyu ayarlarına,
- sıcak su kullanımına

bağlı olarak çok değişir. Komşu dairelerin tüketimini karşılaştırmak bu yüzden yanıltıcı olabilir.

## Tüketimi takip etmek

- Sayaç endeksini haftanın aynı gününde not etmek, ayar değişikliklerinin etkisini görmeyi kolaylaştırır.
- Aynı aylardaki tüketimi yıllar arasında karşılaştırırken o ayların hava sıcaklıkları da dikkate alınmalıdır.
- Tüketimde açıklanamayan ani bir artış varsa kombinin ayarları, bakımı ve tesisattaki olası sorunlar kontrol edilmelidir.

Gaz kokusu hissedilen her durumda tüketim hesabı değil, **187 Doğal Gaz Acil** hattı önceliklidir.`,
  }),

  T('ErP ve enerji etiketi', 'erp-enerji-etiketi', {
    en: 'ErP / energy label',
    def: 'Kombilerin verim, ses ve emisyon gereksinimlerini belirleyen Avrupa düzenlemeleri ve bunun sonucunda ürünlere konan enerji sınıfı etiketi.',
    desc: 'Kombide ErP ve enerji etiketi nedir? Isıtma sınıfı, mevsimsel verim, sıcak su profili, ses gücü ve etiketin nasıl okunacağı.',
    related: ['enerji-verimliligi/yogusmali-kombi-verimi-nasil-artirilir', 'kombi-nasil-calisir/konvansiyonel-ve-yogusmali-kombi-farklari', 'teknik-sozluk/alt-ve-ust-isil-deger', 'teknik-sozluk/nox-sinifi'],
    body: `## ErP ne demek?

ErP (Energy related Products), enerji kullanan ürünler için Avrupa Birliği'nin **ekotasarım** ve **enerji etiketleme** kurallarının genel adıdır. Gazlı kombiler için bu kurallar 2015'ten itibaren uygulanmaya başladı. Türkiye de bu düzenlemeleri kendi mevzuatına uyumlaştırdı. Kurallar; asgari verim, azot oksit (NOx) emisyonu ve bilgi verme yükümlülüklerini kapsar.

## Etikette neler yazar?

Kombi etiketinde genellikle iki bölüm bulunur:

1. **Ortam ısıtma sınıfı:** A+++'tan G'ye harf sınıfı. Yoğuşmalı kombiler çoğunlukla A sınıfındadır.
2. **Sıcak su ısıtma sınıfı:** Harf sınıfıyla birlikte bir **yük profili** (M, L, XL gibi). Profil, cihazın test edildiği sıcak su kullanım senaryosunu gösterir; büyüdükçe daha yoğun kullanıma uygundur.

Ayrıca etikette **kW cinsinden ısıtma gücü** ve **dB cinsinden ses gücü** yer alır.

## Ürün bilgi föyü

Etiketin yanında verilen föyde daha ayrıntılı değerler bulunur. En önemlisi **mevsimsel ortam ısıtma verimi (ηs)**'dir. Bu değer üst ısıl değere göre ve yıl boyu farklı yük koşulları hesaba katılarak hesaplanır. Bu nedenle katalogdaki %108 gibi değerlerden daha düşüktür ve kombileri karşılaştırmak için daha adil bir ölçüttür.

## Paket etiketi

Kombi bir oda termostatı, dış hava sensörü veya güneş sistemiyle birlikte kurulduğunda, paketin toplam sınıfı yükselebilir. Bu, kontrol cihazlarının tasarrufa katkısını gösterir.

## Kullanıcı için özet

Etiket, aynı tip cihazları karşılaştırmayı kolaylaştırır. Ancak gerçek tüketim; evin ısı kaybına, doğru kapasite seçimine, ayarlara ve bakıma bağlıdır.`,
  }),

  T('NOx sınıfı', 'nox-sinifi', {
    en: 'NOx class',
    def: 'Kombinin azot oksit (NOx) emisyon düzeyini gösteren sınıf; en düşük emisyonlu cihazlar 6. sınıftadır.',
    desc: 'Kombide NOx sınıfı nedir? Azot oksit emisyonu, sınıf 5 ve sınıf 6 farkı, ekotasarım sınırı ve emisyonu etkileyen etkenler.',
    parts: ['bruler', 'gaz-valfi'],
    related: ['kombi-nasil-calisir/yanma-sisteminin-calisma-prensibi', 'kombi-bakimi/baca-gazi-analizi-nedir', 'teknik-sozluk/premix-brulor', 'teknik-sozluk/erp-enerji-etiketi'],
    body: `## NOx nedir?

Yanma sırasında havadaki azot ile oksijen yüksek sıcaklıkta birleşerek **azot oksitleri** (NO ve NO₂, kısaca NOx) oluşturur. NOx hava kirliliğine, asit yağmurlarına ve solunum yolu sorunlarına katkıda bulunur. Alev sıcaklığı yükseldikçe NOx oluşumu artar.

## Sınıflar

Gazlı ısıtma cihazları için Avrupa standartları NOx emisyonunu sınıflara ayırır. Sınıf numarası büyüdükçe emisyon azalır:

- **Sınıf 5:** Eski düşük NOx'lu cihazlar için tipik sınıf.
- **Sınıf 6:** En düşük emisyon sınıfı; yaklaşık **56 mg/kWh** ve altı.

Ekotasarım düzenlemesi de gazlı kombiler için 56 mg/kWh üst sınırını getirmiştir. Günümüzde satılan yoğuşmalı kombilerin büyük çoğunluğu sınıf 6'dır.

## Düşük NOx nasıl sağlanır?

- **Ön karışımlı (premix) brülör:** Gaz ile hava önceden karıştığı için alev sıcaklığı daha kontrollüdür.
- **Doğru gaz-hava oranı:** Hava fazlalığı ve gaz ayarı baca gazı analiziyle kılavuz değerlerine getirilir.
- **Soğutulmuş brülör tasarımları:** Bazı eski düşük NOx'lu kombilerde alevi soğutan özel çubuklar kullanılır.

## Kullanıcıyı nasıl ilgilendirir?

NOx sınıfı kombinin çevreye etkisini gösterir; ısıtma performansını doğrudan göstermez. Ancak yanlış gaz ayarı veya kirli brülör hem emisyonu hem de verimi kötüleştirir. Bu nedenle yıllık bakımda yanma değerlerinin ölçülmesi önemlidir.`,
  }),

  T('Su sertliği', 'su-sertligi', {
    en: 'water hardness',
    def: 'Suda çözünmüş kalsiyum ve magnezyum miktarı. Sert su ısındıkça kireç bırakır; plakalı eşanjör ve musluklarda birikir.',
    desc: 'Su sertliği nedir, kombiye etkisi ne? Kireçlenme, plakalı eşanjör tıkanması, Fransız ve Alman sertlik dereceleri ve kireci azaltma yolları.',
    parts: ['plakali-esanjor', 'akis-turbini', 'debi-sensoru'],
    faults: ['kombi-sicak-su-dalgali', 'kombi-sicak-su-vermiyor', 'kombi-ses-yapiyor'],
    related: ['kombi-kullanimi/kombi-sicak-su-ayari-nasil-yapilir', 'teknik-sozluk/kirec-onleyici-filtre', 'teknik-sozluk/debi'],
    body: `## Sertlik nasıl ölçülür?

Su sertliği, suyun içindeki kalsiyum ve magnezyum tuzlarının miktarıdır. Türkiye'de en sık iki ölçü kullanılır:

- **Fransız sertliği (°fH)**
- **Alman sertliği (°dH)**: 1 °dH ≈ 1,78 °fH

Yaklaşık olarak 15 °fH'nin altı yumuşak, 15–30 °fH orta sert, 30 °fH'nin üstü sert su kabul edilir. Bulunduğunuz bölgenin şebeke suyu sertliğini su idaresinin yayımladığı analizlerden öğrenebilirsiniz.

## Kireç kombide nereye birikir?

Sertlik veren tuzlar, su ısındıkça katı kirece dönüşür. Kombide en çok etkilenen yer **kullanım sıcak suyunu ısıtan plakalı eşanjördür**. Ayrıca:

- akış türbini ve sıcak su devresindeki dar kanallar,
- musluk perlatörleri ve duş başlıkları

kireçle tıkanabilir. Kalorifer devresi kapalı devre olduğu için, sık su eklenmedikçe kireç sorunu çok daha azdır.

## Belirtileri

- Sıcak suyun **dalgalı gelmesi**, bir sıcak bir ılık olması;
- Sıcak su debisinin zamanla azalması;
- Sıcak su kullanırken kombiden tıkırtı veya kaynama sesi;
- Bazı durumlarda kombinin sıcak su modunda aşırı ısınma uyarısı vermesi.

## Kireci azaltmak için

1. Sıcak su sıcaklığını gereğinden yüksek ayarlamayın; çoğu ev için 45–50 °C yeterlidir. Kireç oluşumu yüksek sıcaklıkta hızlanır.
2. Sert su olan bölgelerde kombi girişine uygun bir kireç önleyici kullanılabilir.
3. Kireçlenen plakalı eşanjör, servis tarafından uygun kimyasalla temizlenir veya değiştirilir.`,
  }),

  T('Kireç önleyici filtre', 'kirec-onleyici-filtre', {
    en: 'scale inhibitor',
    def: 'Kombinin soğuk su girişine takılan ve sıcak su devresinde kireç oluşumunu azaltan filtre; çoğunlukla polifosfat kristalleriyle çalışır.',
    desc: 'Kombi kireç önleyici (polifosfat) filtre nedir, işe yarar mı? Çalışma şekli, nereye takıldığı, kristal değişimi ve beklentiyi doğru kurmak.',
    parts: ['plakali-esanjor'],
    faults: ['kombi-sicak-su-dalgali'],
    related: ['teknik-sozluk/su-sertligi', 'kombi-bakimi/kombi-bakimi-nasil-yapilir'],
    body: `## Nasıl çalışır?

En yaygın kireç önleyiciler, şeffaf bir haznenin içindeki **polifosfat kristalleriyle** çalışır. Su hazneden geçerken kristallerden çok az miktarda çözülür. Polifosfat, sudaki kalsiyumun ısınınca katı kireç olarak yüzeylere yapışmasını zorlaştırır. Kireç tamamen ortadan kalkmaz, ama **plakalı eşanjörde birikme hızı azalır**.

Manyetik veya elektronik olarak tanıtılan başka cihazlar da vardır; etkileri ürüne ve su koşullarına göre değişir.

## Nereye takılır?

Kireç önleyici, kombinin **soğuk su girişine**, yani kullanım suyunun kombiye girdiği hatta takılır. Kalorifer tesisatına takılan filtrelerle karıştırılmamalıdır; onlar çamur tutmak içindir.

## Bakımı

- Hazne şeffafsa kristallerin azaldığı görülür. Kristaller bittiğinde etkisi de biter.
- Değişim aralığı su tüketimine ve sertliğe bağlıdır; ürün kılavuzunda belirtilir.
- Kullanım suyuna katkı yapan bir ürün olduğu için **içme suyuyla temasa uygun** belgeli ürün kullanılmalı ve dozaj sınırları aşılmamalıdır.

## Beklenti nasıl olmalı?

Kireç önleyici, kirecin oluşmasını yavaşlatan bir önlemdir. Hâlihazırda kireçle tıkanmış bir plakalı eşanjörü temizlemez. Çok sert su olan yerlerde bile sıcak su sıcaklığını makul tutmak, kirece karşı en kolay ve masrafsız önlemdir.`,
  }),

  T('Rakor', 'rakor', {
    def: 'Boruları birbirine veya bir cihaza sökülebilir şekilde bağlayan, içinde conta bulunan dişli bağlantı parçası.',
    desc: 'Kombide rakor nedir? Kombinin altındaki su ve gaz bağlantıları, rakordan damlayan su, conta değişimi ve kullanıcının dokunmaması gereken bağlantılar.',
    parts: ['emniyet-ventili', 'doldurma-muslugu', 'gaz-dagitim-sistemi'],
    faults: ['kombi-su-akitiyor', 'kombi-su-eksiltiyor', 'kombi-basinc-dusuruyor'],
    related: ['teknik-sozluk/conta', 'teknik-sozluk/kuresel-vana', 'teknik-sozluk/sizdirmazlik-testi'],
    body: `## Kombinin altındaki bağlantılar

Duvar tipi bir kombinin altında genellikle beş bağlantı bulunur:

1. Kalorifer gidiş
2. Kullanım sıcak suyu çıkışı
3. Doğal gaz girişi
4. Şebeke soğuk suyu girişi
5. Kalorifer dönüş

Bu hatlar kombiye çoğunlukla **rakorla** bağlanır. Rakor, iki parçanın sıkıştırılmasıyla aradaki contayı ezerek sızdırmazlık sağlar. Böylece kombi, boruları kesmeden sökülüp takılabilir.

## Rakordan su damlıyorsa

- **Conta yaşlanmış olabilir:** Zamanla sertleşen veya ezilen conta sızdırır. Rakor açılıp conta yenilenir.
- **Bağlantı gevşemiş olabilir:** Isınma ve soğuma döngüleri bağlantıyı gevşetebilir.
- **Gereğinden fazla sıkılmış olabilir:** Aşırı sıkma contayı ve dişleri bozar; sızıntıyı artırabilir.

Damla küçük olsa bile kalorifer tarafındaysa tesisat **basıncını zamanla düşürür**. Sürekli su eklenen tesisatta çamur ve korozyon da hızlanır.

## Kullanıcının dikkat etmesi gerekenler

- **Gaz bağlantısına kesinlikle müdahale edilmez.** Gaz rakorunun sökülmesi, takılması ve sızdırmazlık testi yetkin kişi işidir.
- Su tarafında damlama varsa altına bir kap koyup kaynağını not etmek servis için faydalıdır: hangi borudan, kombi çalışırken mi, sürekli mi?
- Kombinin altındaki bir borudan **ısınınca** su geliyorsa sorun rakor değil, emniyet ventili olabilir.`,
    safety: true,
  }),

  T('Conta', 'conta', {
    en: 'gasket / seal',
    def: 'İki parça arasındaki boşluğu kapatarak su, gaz veya baca gazı sızmasını önleyen esnek ara parça.',
    desc: 'Kombide conta nedir, nerelerde kullanılır? Su bağlantısı, yanma odası ve baca contaları, contanın yaşlanma belirtileri ve neden yeniden kullanılmadığı.',
    parts: ['ana-esanjor', 'plakali-esanjor', 'bruler', 'baca-sistemi'],
    faults: ['kombi-su-akitiyor', 'kombi-su-eksiltiyor'],
    related: ['kombi-bakimi/kombi-bakimi-nasil-yapilir', 'teknik-sozluk/rakor', 'teknik-sozluk/hermetik-kombi'],
    body: `## Kombide hangi contalar var?

**Su tarafı contaları**

Rakorların, plakalı eşanjör bağlantılarının, pompa ve üç yollu vana gövdelerinin arasındaki contalardır. Lif, kauçuk veya O-ring şeklinde olabilir. Bozulduklarında damlama ve basınç kaybı görülür.

**Yanma odası contaları**

Hermetik ve yoğuşmalı kombilerde yanma odası kapağı, brülör flanşı ve fan bağlantısı contalarla kapatılır. Bu contalar yanma gazlarının kombinin içine ve odaya sızmasını önler. Isıya dayanıklı özel malzemedendir.

**Baca contaları**

Baca boruları birbirine geçirilirken aradaki contalar sızdırmazlığı sağlar. Yoğuşmalı kombilerde ayrıca yoğuşma suyunun sızmaması için önemlidir.

## Contalar neden bozulur?

- Isınma-soğuma döngüleriyle zamanla sertleşir, esnekliğini kaybeder.
- Kireç ve tesisat kimyasalları yüzeyini bozabilir.
- Parça söküldüğünde eski conta ezilmiş halde kalır.

## Neden yeniden kullanılmaz?

Bir conta sıkıştırıldığında yerleştiği yüzeyin şeklini alır. Söküldüğünde aynı şekilde oturmaz. Bu nedenle bakım veya onarımda açılan bağlantılarda **conta genellikle yenilenir**. Özellikle yanma odası ve brülör contaları, açıldıklarında değiştirilmesi gereken parçalardandır; bu kural kombinin kılavuzunda belirtilir.

## Kullanıcı için

Contaların değişimi kombinin açılmasını gerektirir. Kullanıcının yapabileceği, kombinin altında nem veya damla görmesi halinde bunu not edip servise iletmektir.`,
  }),

  T('Sızdırmazlık testi', 'sizdirmazlik-testi', {
    en: 'tightness test',
    def: 'Gaz veya su hattında kaçak olup olmadığının basınç ölçümü, kaçak arama spreyi veya köpüğüyle kontrol edilmesi.',
    desc: 'Kombi ve doğal gaz hattında sızdırmazlık testi nedir? Gaz kaçağı ve su kaçağı kontrolü, ne zaman yapıldığı ve asla yapılmaması gerekenler.',
    parts: ['gaz-dagitim-sistemi', 'gaz-valfi'],
    faults: ['kombi-basinc-dusuruyor', 'kombi-su-eksiltiyor'],
    related: ['kombi-nasil-calisir/kombinin-guvenlik-sistemleri', 'teknik-sozluk/rakor', 'teknik-sozluk/conta'],
    body: `## İki tür sızdırmazlık

**Gaz tarafı:** Doğal gaz hattında ve kombinin gaz bağlantılarında kaçak olmadığının doğrulanmasıdır. Bir bağlantı açılıp kapandıktan sonra, örneğin gaz valfi veya kombi gaz rakoru söküldüğünde mutlaka yapılır.

**Su tarafı:** Kalorifer tesisatında ve kombinin su devresinde kaçak olup olmadığının kontrolüdür. Basıncı sürekli düşen tesisatlarda kaçak araştırmasının bir parçasıdır.

## Nasıl yapılır?

- **Kaçak arama spreyi veya köpüğü:** Bağlantıya sürülür; kaçak varsa kabarcık oluşur.
- **Basınç ölçümü:** Hat belirli bir basınçta kapatılır ve bir süre manometreyle izlenir. Basınç düşüyorsa kaçak vardır.
- **Elektronik gaz dedektörü:** Gaz bağlantıları çevresinde hassas tarama için kullanılır.
- Su kaçağında, görünmeyen hatlar için bölüm bölüm kapatma, nem ölçümü veya termal kamera gibi yöntemler de kullanılabilir.

## Asla yapılmaması gereken

Gaz kaçağı **çakmak, kibrit veya herhangi bir alevle** aranmaz. Bu, yangın ve patlamaya yol açabilir.

## Gaz kokusu alırsanız

1. Elektrik düğmelerine dokunmayın, cihaz çalıştırmayın.
2. Ana gaz vanasını kapatın.
3. Kapı ve pencereleri açın.
4. Binadan çıkıp **187 Doğal Gaz Acil** hattını arayın.

Gaz hattının testi ve onarımı yetkin kişilerce yapılır. Kombinin gaz bağlantısına dokunan her işlemden sonra test yapılması standart bir uygulamadır.`,
    safety: true,
  }),

  T('Topraklama', 'topraklama', {
    en: 'earthing',
    def: 'Elektrikli cihazın gövdesinin toprak hattına bağlanması; kaçak akımın güvenli şekilde akmasını ve çarpılmanın önlenmesini sağlar.',
    desc: 'Kombi için topraklama neden şart? Elektrik çarpması riski, alev algılama hataları, kaçak akım rölesi ile ilişkisi ve kontrol edilmesi gerekenler.',
    parts: ['elektronik-ana-kart', 'iyonizasyon-elektrodu', 'sigorta'],
    faults: ['kombi-alev-algilamiyor', 'kombi-sigorta-attiriyor', 'kombi-elektrik-almiyor'],
    related: ['teknik-sozluk/faz-notr-yonu', 'teknik-sozluk/kacak-akim-rolesi', 'teknik-sozluk/sahte-alev'],
    body: `## Neden önemlidir?

Kombi su, gaz ve elektriğin bir arada bulunduğu bir cihazdır. Bir kablonun yalıtımı bozulup metal gövdeye temas ederse, topraklama olmayan bir cihazda gövde elektrikli hale gelir. Topraklama, bu kaçak akımı toprak hattına aktararak **elektrik çarpmasını önler** ve koruma cihazlarının (sigorta, kaçak akım rölesi) devreyi kesmesini sağlar.

## Kombinin çalışmasına etkisi

Topraklama yalnızca güvenlik için değil, kombinin düzgün çalışması için de gereklidir:

- **Alev algılama:** İyonizasyon yöntemiyle alev algılayan kombilerde ölçüm devresi topraklama referansına dayanır. Topraklama zayıfsa kombi alevi göremeyebilir, ateşledikten birkaç saniye sonra söner ve hata verir.
- **Elektronik kart:** Parazitler ve dengesiz gerilim kartın hatalı davranmasına yol açabilir.

## Belirtiler

- Ateşleme olduğu halde alevin kısa sürede sönmesi ve alev hatası;
- Metal gövdeye veya borulara dokunulduğunda hafif karıncalanma hissi (bu durumda cihaza dokunmayın, sigortayı kapatın);
- Kaçak akım rölesinin sık atması.

## Kontrol

Kombinin bağlı olduğu prizin veya bağlantı kutusunun topraklı olması gerekir. Topraklama hattının sağlamlığı, priz ve tesisat ölçümleri **yetkin elektrikçi** veya servis tarafından ölçü aletiyle kontrol edilir. Topraksız uzatma kablosu veya çoklu priz ile kombi çalıştırmak önerilmez.`,
    safety: true,
  }),

  T('Faz-nötr yönü', 'faz-notr-yonu', {
    en: 'polarity',
    def: 'Kombinin elektrik bağlantısında faz ve nötr kablolarının doğru uçlara bağlanması; bazı kombiler ters bağlantıda alev algılayamaz.',
    desc: 'Kombide faz-nötr yönü (polarite) neden önemli? Ters bağlantının alev algılama hatasına yol açması, priz değişiminden sonra başlayan arızalar.',
    parts: ['elektronik-ana-kart', 'iyonizasyon-elektrodu'],
    faults: ['kombi-alev-algilamiyor', 'kombi-atesleme-yapmiyor', 'kombi-reset-istiyor'],
    related: ['teknik-sozluk/topraklama', 'teknik-sozluk/sahte-alev', 'kombi-nasil-calisir/kombinin-alev-olusturma-sureci'],
    body: `## Faz ve nötr

Evdeki elektrik tesisatında iki ana kablo vardır: **faz** (L) ve **nötr** (N). Bunlara ek olarak koruma için **toprak** kablosu bulunur. Çoğu ev aletinde faz ile nötrün yer değiştirmesi çalışmayı etkilemez.

## Kombi neden farklı olabilir?

Bazı kombilerde alev, iyonizasyon akımıyla algılanır. Kartın bu küçük akımı doğru ölçebilmesi için faz ve nötrün **belirli uçlara** bağlı olması gerekir. Ters bağlantıda:

- kombi ateşler, alev oluşur ama kart alevi göremez;
- birkaç saniye sonra gaz kesilir, kombi tekrar dener;
- sonunda alev hatası verip kilitlenir.

Her model buna duyarlı değildir; kombinin montaj kılavuzunda bağlantı şekli belirtilir.

## Ne zaman akla gelmeli?

- Kombi yeni takıldıktan veya yer değiştirdikten sonra alev hatası başladıysa;
- Kombinin bağlı olduğu **priz, fiş veya bağlantı kutusu değiştirildiyse**;
- Elektrik tesisatında bir onarım yapıldıysa.

Fişli bağlantılarda fişin prize ters takılması da aynı etkiyi yapabilir.

## Kontrol

Faz-nötr yönü ve topraklama, ölçü aletiyle kontrol edilir ve gerekirse bağlantı düzeltilir. Bu işlem elektrik tesisatına müdahale içerdiği için **yetkin kişi** tarafından yapılmalıdır. Kendi başınıza kombinin içindeki bağlantı klemenslerini açmayın.`,
    safety: true,
  }),

  T('Kaçak akım rölesi', 'kacak-akim-rolesi', {
    en: 'residual current device',
    def: 'Faz ile nötr arasındaki akım farkını algılayıp devreyi saniyenin küçük bir bölümünde kesen, insanları elektrik çarpmasına karşı koruyan şalter.',
    desc: 'Kombi kaçak akım rölesini attırıyorsa ne olabilir? Kaçak akım rölesinin görevi, kombiden kaynaklanan nedenler ve güvenli kontrol adımları.',
    parts: ['sirkulasyon-pompasi', 'elektronik-ana-kart', 'sigorta'],
    faults: ['kombi-sigorta-attiriyor', 'kombi-elektrik-almiyor'],
    related: ['teknik-sozluk/topraklama', 'teknik-sozluk/faz-notr-yonu'],
    body: `## Görevi

Sağlıklı bir devrede fazdan giden akım, nötrden aynen geri döner. Bir kablo yalıtımı bozulursa veya bir kişi elektrikli bir yüzeye dokunursa akımın bir kısmı toprağa kaçar. Kaçak akım rölesi bu farkı algılar ve devreyi hemen keser. Konutlarda insan güvenliği için genellikle **30 mA** hassasiyetinde röleler kullanılır.

Kaçak akım rölesi, aşırı akıma karşı koruyan otomatik sigortadan farklıdır. Sigorta kısa devre ve aşırı yükte, röle kaçak akımda devreyi açar.

## Kombi rölenin atmasına neden olabilir mi?

Evet. Kombiden kaynaklanan başlıca nedenler:

- **Kombinin içine su sızması:** Bir rakor, pompa veya eşanjörden damlayan su elektrik bağlantılarına ulaşabilir.
- **Pompa motoru arızası:** Motor sargısında yalıtım bozulması.
- **Nemli ortam:** Kapalı balkonda veya rutubetli yerdeki kombide yoğuşma.
- **Kart veya kablo hasarı:** Isı, kemirgen ya da yaşlanma kaynaklı yalıtım bozulması.

Rölenin attığı her durumda kombi suçlu değildir; aynı hatta bağlı başka cihazlar da neden olabilir.

## Güvenli kontrol adımları

1. Röle attıysa önce kombinin fişini çekin veya kombi sigortasını kapatın, sonra röleyi kaldırın.
2. Röle bu kez atmıyorsa sorun kombi hattında olabilir; kombiyi yeniden bağlamadan servis çağırın.
3. Kombinin altında veya içinde su ya da nem görüyorsanız cihazı çalıştırmayın.

Röleyi defalarca kaldırmak veya devre dışı bırakmak tehlikelidir.`,
    safety: true,
  }),

  T('Basınç düşürücü', 'basinc-dusurucu', {
    en: 'pressure reducing valve',
    def: 'Şebeke suyu basıncını belirli bir değere sabitleyen vana; yüksek basınçtan kombiyi ve tesisatı korur.',
    desc: 'Kombi için basınç düşürücü vana gerekli mi? Yüksek şebeke basıncının etkileri, ayar değeri, sıcak su dalgalanması ve doldurma sırasında basınç artışı.',
    parts: ['plakali-esanjor', 'doldurma-muslugu', 'emniyet-ventili'],
    faults: ['kombi-sicak-su-dalgali', 'kombi-yuksek-basinca-cikiyor'],
    related: ['teknik-sozluk/hidrofor', 'teknik-sozluk/bar', 'teknik-sozluk/cek-valf'],
    body: `## Neden gerekir?

Şehir şebekesinin veya bina hidroforunun basıncı gün içinde değişebilir. Bazı binalarda, özellikle alt katlarda, basınç oldukça yüksek olabilir. Yüksek ve dalgalı basınç:

- musluk ve bataryalarda ses ve sızıntıya,
- kombinin sıcak su devresindeki parçaların zorlanmasına,
- sıcak suyun sıcaklığının dalgalanmasına

yol açabilir. Basınç düşürücü, girişindeki basınç ne olursa olsun çıkışta **ayarlanan sabit basıncı** korur.

## Nereye takılır?

Genellikle dairenin ana su girişine, sayaçtan sonra takılır. Böylece kombi dahil bütün daire korunur. Bazı tesisatlarda yalnızca kombi girişine de takılabilir.

## Ayar değeri

Konutlarda çıkış basıncı çoğunlukla **3–4 bar** civarına ayarlanır. Kombinin kılavuzunda soğuk su girişi için izin verilen en yüksek basınç yazar; bu değer aşılmamalıdır.

## Doldurma sırasında basınç artışı

Kombi doldurma musluğu kapalı olduğu halde tesisat basıncı kendiliğinden yükseliyorsa, şebeke suyu kalorifer devresine sızıyor olabilir. Bunun bir nedeni **doldurma musluğunun tam kapanmaması**, bir başkası da bazı tip kombilerde plakalı eşanjörün iç kaçağıdır. Şebeke basıncının yüksek olması bu durumu belirginleştirir.

## Bakım

Basınç düşürücülerin içinde süzgeç bulunur ve kireçlenebilir. Zamanla ayarı kayabilir. Çıkışındaki manometreden değer izlenebilir; ayar ve değişim tesisatçı işidir.`,
  }),

  T('Çek valf', 'cek-valf', {
    en: 'check valve',
    def: 'Suyun yalnızca bir yöne akmasına izin veren, ters akışı engelleyen tek yönlü vana.',
    desc: 'Çek valf nedir, kombide nerede kullanılır? Tek yönlü vananın görevi, doldurma hattı ve tesisattaki yeri, arızalandığında görülen belirtiler.',
    parts: ['doldurma-muslugu', 'sirkulasyon-pompasi'],
    faults: ['kombi-yuksek-basinca-cikiyor'],
    related: ['teknik-sozluk/basinc-dusurucu', 'teknik-sozluk/hidrofor'],
    body: `## Çalışma prensibi

Çek valfin içinde yay veya ağırlıkla kapanan bir klape bulunur. Su doğru yönde aktığında klapeyi iterek açar. Akış durduğunda ya da su geri gelmeye çalıştığında klape kapanır. Böylece akış **tek yönlü** kalır.

## Kombi ve tesisatta nerelerde bulunur?

- **Doldurma hattı:** Kalorifer suyunun şebeke suyuna geri karışmasını önlemek için doldurma düzeneklerinde tek yönlü vana kullanılır. Kalorifer suyu kirli ve katkılı olabileceğinden bu, içme suyunun korunması için önemlidir.
- **Su girişi ve sayaç sonrası:** Binanın veya dairenin su girişinde ters akışı önlemek için.
- **Hidrofor ve pompa çıkışları:** Pompa durduğunda suyun geri boşalmasını önlemek için.
- **Bazı tesisatlarda pompa hatları:** İki pompanın veya iki devrenin bulunduğu sistemlerde istenmeyen akış yönünü engellemek için.

## Arızalandığında

- **Kapanmayan çek valf:** Ters akışa izin verir. Doldurma hattındaysa tesisat suyu ile şebeke suyu arasında geçiş olabilir; tesisat basıncı şebeke basıncına göre inip çıkabilir.
- **Açılmayan veya sıkışan çek valf:** Akışı kısar; su geç gelir, pompa zorlanır.

Kireç ve tesisat kiri, klapenin oturduğu yüzeyi bozarak en sık arıza nedenidir. Çek valfin değişimi ilgili hattın boşaltılmasını gerektirir.`,
  }),

  T('Küresel vana', 'kuresel-vana', {
    en: 'ball valve',
    def: 'İçindeki delikli bir kürenin çeyrek tur döndürülmesiyle akışı açan veya kapatan vana; kombinin altındaki gaz ve su vanaları genellikle bu tiptir.',
    desc: 'Kombinin altındaki vanalar ne işe yarar? Sarı kollu gaz vanası, su vanaları, açık-kapalı konumların anlaşılması ve acil durumda hangi vananın kapatılacağı.',
    parts: ['gaz-dagitim-sistemi', 'doldurma-muslugu'],
    faults: ['kombi-atesleme-yapmiyor', 'kombi-sicak-su-vermiyor', 'kombi-petekleri-isitmiyor'],
    related: ['kombi-kullanimi/kombi-uzun-sure-kullanilmayacaksa', 'teknik-sozluk/rakor', 'teknik-sozluk/sizdirmazlik-testi'],
    body: `## Kombinin altındaki vanalar

Duvar tipi kombilerin altında genellikle şu vanalar bulunur:

- **Gaz vanası:** Kolu çoğunlukla **sarı** renktedir. Kombiye giden doğal gazı açar ve kapatır.
- **Soğuk su giriş vanası:** Kullanım suyu için kombiye gelen şebeke suyunu keser.
- **Kalorifer gidiş ve dönüş vanaları:** Kombiyi tesisattan ayırmaya yarar; servis sırasında petekleri boşaltmadan kombiye müdahale etmeyi sağlar.

Vanaların sayısı ve rengi tesisata göre değişebilir.

## Açık mı, kapalı mı?

Küresel vanalarda kural basittir:

- Kol **boruya paralelse** vana açıktır.
- Kol **boruya dikse** vana kapalıdır.

Vana çeyrek tur (90 derece) döner. Zorlayarak fazla çevirmeye çalışmayın.

## Kullanıcı ne zaman kullanır?

- **Gaz kokusu alındığında:** Ana gaz vanası kapatılır ve 187 aranır. Kombinin altındaki gaz vanası da kapatılabilir.
- **Kombiden su sızdığında:** Soğuk su giriş vanası kapatılarak sızıntı sınırlanabilir.
- **Uzun süre evden ayrılırken:** Kombinin kılavuzundaki önerilere göre vanaların konumu belirlenir. Kış aylarında donma korumasının çalışması için gaz ve elektriğin açık kalması gerekebilir.

## Dikkat

- Gaz vanasını açtıktan sonra kombi çalışmıyorsa vana tam açık olmayabilir; bunun dışında gaz hattına müdahale edilmez.
- Kalorifer gidiş-dönüş vanaları kapalıyken kombi çalıştırılmamalıdır.
- Uzun süre hiç çevrilmeyen vanalar sıkışabilir; zorlamak yerine servise bildirin.`,
    safety: true,
  }),

  T('Hidrofor', 'hidrofor', {
    en: 'booster pump',
    def: 'Şebeke basıncının yetersiz kaldığı binalarda suyu basınçlandırarak dairelere gönderen pompa ve tank düzeneği.',
    desc: 'Hidrofor kombiyi nasıl etkiler? Basınç dalgalanmaları, sıcak suyun bir sıcak bir soğuk gelmesi, kombinin sıcak su modunda yanıp sönmesi.',
    parts: ['akis-turbini', 'debi-sensoru', 'plakali-esanjor'],
    faults: ['kombi-sicak-su-dalgali', 'kombi-sicak-su-vermiyor'],
    related: ['teknik-sozluk/basinc-dusurucu', 'teknik-sozluk/debi', 'teknik-sozluk/sicak-su-kapasitesi'],
    body: `## Neden kullanılır?

Şehir şebekesinin basıncı yüksek katlara suyu yeterince çıkaramayabilir. Hidrofor, binanın su deposundan veya şebekeden aldığı suyu bir pompa ve basınç tankı yardımıyla basınçlandırır. Basınç belirli bir alt değere inince pompa çalışır, üst değere ulaşınca durur.

## Kombiye etkisi

Kombi, kullanım sıcak suyunu anlık ısıtır ve **akış debisine** göre çalışır. Hidroforun devreye girip çıkması evdeki su basıncını ve debiyi dalgalandırır:

- Debi artınca su bir anda **ılıklaşır**, debi azalınca **ısınır**.
- Debi eşik değerin altına düşerse kombi sıcak su modundan çıkar; su bir süre soğuk akar.
- Duşta sıcaklık dalga dalga değişir.

Bu belirtiler kombi arızasıyla karıştırılabilir.

## Nasıl ayırt edilir?

- Dalgalanma soğuk su musluğunda da basınç değişimi olarak hissediliyor mu?
- Belirli saatlerde, binada su kullanımı artınca mı belirginleşiyor?
- Hidrofor dairesinden pompanın çalışıp durduğu duyuluyor mu?

Yanıtlar “evet” ise sorun büyük olasılıkla bina tesisatındadır.

## Çözüm yolları

- Hidroforun basınç ayarları ve tankının ön basıncı bina yönetimi veya hidrofor servisince kontrol edilir.
- Daire girişine takılan **basınç düşürücü** basıncı sabitleyerek dalgalanmayı azaltabilir.
- Kombinin sıcak su ayarları ve akış sensörü servis tarafından kontrol edilir.`,
  }),

  T('Şofben', 'sofben', {
    en: 'instantaneous gas water heater',
    def: 'Yalnızca kullanım sıcak suyu üreten, musluk açılınca devreye giren gazlı anlık su ısıtıcı; kalorifer ısıtması yapmaz.',
    desc: 'Şofben nedir, kombiden farkı ne? Anlık su ısıtıcının çalışması, bacalı ve hermetik şofben, kombiyle birlikte kullanım ve güvenlik noktaları.',
    related: ['kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi', 'teknik-sozluk/bacali-kombi', 'teknik-sozluk/termokupl', 'teknik-sozluk/sicak-su-kapasitesi'],
    body: `## Kombi ile şofben arasındaki fark

| | Kombi | Şofben |
|---|---|---|
| Kalorifer (petek) ısıtma | Var | Yok |
| Kullanım sıcak suyu | Var | Var |
| Pompa ve kalorifer devresi | Var | Yok |
| Tipik kullanım | Evin tüm ısınması ve sıcak suyu | Yalnızca sıcak su; merkezi ısıtmalı binalarda veya ek olarak |

Kombi aslında içinde bir sıcak su ısıtıcısı da barındıran bir ısıtma cihazıdır. Şofben ise yalnızca suyu ısıtır.

## Şofben nasıl çalışır?

Musluk açılınca su akışı bir membranı veya akış sensörünü harekete geçirir. Gaz açılır, brülör yanar ve su bir ısı değiştiriciden geçerken ısınır. Musluk kapanınca gaz kesilir. Depo olmadığı için sıcak su **bitmez**, ama aynı anda açılabilecek musluk sayısı cihazın kapasitesiyle sınırlıdır.

## Bacalı ve hermetik şofben

Eski şofbenlerin çoğu bacalıdır; yanma havasını bulunduğu ortamdan alır. Bu tip cihazların banyoda veya havalandırması yetersiz yerlerde kullanılması **karbon monoksit zehirlenmesi** riskini artırır. Hermetik şofbenler, kombiler gibi havayı dışarıdan alır ve gazı fanla dışarı atar.

## Güvenlik

- Bacalı şofbenin bulunduğu ortamın havalandırması kapatılmamalıdır.
- Şofbenin bacası ve baca sensörü düzenli kontrol edilmelidir.
- Gazlı su ısıtıcısı bulunan evlerde CO dedektörü önerilir.`,
    safety: true,
  }),

  T('Kazan', 'kazan', {
    en: 'boiler',
    def: 'Kalorifer suyunu ısıtan yer tipi ısıtma cihazı; apartmanların merkezi sistemlerinde ve büyük konutlarda kullanılır.',
    desc: 'Kazan ile kombi arasındaki fark nedir? Merkezi kazan, yer tipi yoğuşmalı kazan, sıcak su için boyler ihtiyacı ve kullanım alanları.',
    related: ['kombi-nasil-calisir/kombinin-temel-calisma-prensibi', 'teknik-sozluk/boyler', 'teknik-sozluk/kcal-h-ve-kw'],
    body: `## Kombi de bir kazandır

Teknik olarak kombi, duvara asılan küçük bir **kazandır**. Kombi adı, ısıtma ve sıcak su işlevlerini tek cihazda “kombine” etmesinden gelir. Günlük dilde ise kazan denince genellikle yerde duran, daha büyük güçlü ısıtma cihazları kastedilir.

## Kazanın kullanıldığı yerler

- **Apartman merkezi sistemleri:** Binanın bodrumundaki kazan dairesinde bulunan bir veya birden fazla kazan bütün daireleri ısıtır.
- **Büyük müstakil evler ve villalar:** Yüksek ısı ihtiyacı ve birden fazla banyo bulunan yapılarda.
- **İş yerleri, okullar, oteller:** Daha büyük ısıtma ve sıcak su ihtiyacı olan binalarda.

## Kombiden farkları

| | Kombi | Kazan |
|---|---|---|
| Montaj | Duvar tipi | Çoğunlukla yer tipi |
| Güç | Çoğunlukla 20–35 kW | Onlarca kW'tan yüzlerce kW'a |
| Sıcak su | Anlık, cihazın içinde | Genellikle ayrı bir boyler ile |
| Yer ihtiyacı | Küçük | Kazan dairesi veya teknik hacim |

## Yoğuşmalı kazanlar

Kombilerde olduğu gibi kazanlarda da yoğuşma teknolojisi kullanılır. Merkezi sistemlerde yoğuşmalı kazanlar; dış hava kompanzasyonu ve doğru ayarlanmış tesisatla birlikte önemli tasarruf sağlayabilir.

## Bakım

Kazanların bakımı; brülör ayarı, baca gazı analizi, güvenlik ekipmanları ve tesisat suyu kalitesi açısından kombilerle benzer ilkelere dayanır. Merkezi sistemlerde bakım bina yönetiminin sorumluluğundadır.`,
  }),

  T('Boyler', 'boyler', {
    en: 'hot water cylinder',
    def: 'Kullanım sıcak suyunu ısıtıp depolayan yalıtımlı tank; kombi, kazan veya güneş sistemiyle birlikte kullanılabilir.',
    desc: 'Boyler nedir, kombiye boyler bağlanır mı? Depolu sıcak su sisteminin çalışması, boylerli kombi, kullanım avantajları ve dikkat edilecekler.',
    related: ['kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi', 'teknik-sozluk/sicak-su-kapasitesi', 'teknik-sozluk/kazan'],
    body: `## Anlık ısıtma ile depolu ısıtma

Standart bir kombi kullanım suyunu **anlık** ısıtır: musluk açılınca ısıtmaya başlar. Boyler ise suyu önceden ısıtıp yalıtımlı bir tankta bekletir. Musluk açıldığında hazırdaki sıcak su kullanılır.

## Boyler nasıl ısıtılır?

Boylerin içinde bir **serpantin** (ısıtma borusu) bulunur. Kombi veya kazandan gelen sıcak su bu serpantinden geçerek tanktaki kullanım suyunu ısıtır; iki su birbirine karışmaz. Bazı boylerlerde ek olarak elektrikli ısıtıcı veya güneş kolektörü için ikinci bir serpantin bulunur.

## Kombiyle boyler kullanımı

- **Isıtma amaçlı (sistem) kombiler:** Yalnızca ısıtma yapan ve sıcak suyu harici bir boylerle sağlayan modeller vardır.
- **Boyler bağlantısına uygun kombiler:** Bazı kombiler bir boyler sensörü ve üç yollu vana ile boyleri yönetebilir.
- **Dahili depolu kombiler:** İçinde küçük bir sıcak su deposu bulunan modeller.

## Ne zaman tercih edilir?

- Birden fazla banyonun aynı anda kullanıldığı büyük evlerde;
- Şebeke basıncının veya debinin düşük olduğu yerlerde;
- Güneş enerjisiyle su ısıtma sistemleriyle birlikte.

## Dikkat edilecekler

- Depolu sistemlerde suyun uzun süre ılık bekletilmesi bakteri üremesine uygun ortam oluşturabilir. Bu yüzden boyler sıcaklığı ve dezenfeksiyon ayarları kılavuza göre yapılmalıdır.
- Boylerin emniyet ventili ve genleşme tankı kullanım suyu tarafı için ayrıca gereklidir.
- Kireç, boylerin serpantininde ve dibinde birikebilir.`,
  }),

  T('Yerden ısıtma', 'yerden-isitma', {
    en: 'underfloor heating',
    def: 'Döşemenin altına yerleştirilen borulardan düşük sıcaklıkta su geçirilerek zeminin ısıtıldığı ısıtma sistemi.',
    desc: 'Kombi ile yerden ısıtma olur mu? Düşük sıcaklıkta çalışma, karışım vanası, yoğuşmalı kombiyle uyumu, kolektör ayarı ve dikkat edilecekler.',
    parts: ['sirkulasyon-pompasi', 'genlesme-tanki'],
    related: ['teknik-sozluk/kolektor', 'teknik-sozluk/cig-noktasi', 'enerji-verimliligi/dis-hava-sensoru-ve-isitma-egrisi'],
    body: `## Nasıl çalışır?

Yerden ısıtmada borular şap betonunun içine kıvrımlar halinde döşenir. Isıtma suyu bu borulardan geçerek zemini ısıtır; zemin de odayı alttan, geniş bir yüzeyden ısıtır. Petekli sisteme göre çok daha **düşük su sıcaklığı** yeterlidir; çoğu sistemde gidiş suyu 30–45 °C civarındadır.

## Kombiyle uyumu

**Yoğuşmalı kombi** ile yerden ısıtma iyi bir ikilidir. Düşük gidiş ve dönüş sıcaklığı, baca gazının çiy noktasının altında kalmasını kolaylaştırır; kombi yüksek verimle çalışır.

Dikkat edilmesi gerekenler:

- **Sıcaklık sınırı:** Şap ve döşeme kaplaması yüksek sıcaklığa dayanıklı değildir. Kombinin çıkış sıcaklığı sınırlanmalı veya bir **karışım vanası** kullanılmalıdır.
- **Pompa kapasitesi:** Uzun boru devreleri kombinin dahili pompasının basabileceğinden fazla direnç oluşturabilir. Bazı tesisatlarda ayrı pompa grubu gerekir.
- **Kolektör ayarı:** Her devrenin debisi kolektördeki ayar vanalarıyla dengelenir.

## Petek ile birlikte kullanım

Aynı evde hem petek hem yerden ısıtma varsa, iki devrenin sıcaklık ihtiyaçları farklıdır. Bu durumda karışım vanalı ayrı bir devre veya iki zonu yönetebilen bir kontrol sistemi kullanılır.

## Kullanımda

- Yerden ısıtma yavaş ısınır ve yavaş soğur. Sık sık açıp kapatmak yerine sabit ve düşük bir sıcaklıkta çalıştırmak daha uygundur.
- Kalın halılar ısı geçişini azaltır.
- Tesisat suyunun temiz tutulması, ince borularda çamur birikmesini önler.`,
  }),

  T('Panel radyatör tipleri', 'panel-radyator-tipleri', {
    en: 'panel radiator types',
    def: 'Peteklerin panel ve kanatçık sayısına göre sınıflandırılması: tip 11 (PK), 21 (PKP), 22 (PKKP), 33 (PKKPKP).',
    desc: 'Petek tipleri nelerdir? PK, PKP, PKKP ve PKKPKP panel radyatörlerin farkı, ısı verimi, derinlik ve oda için petek seçimi.',
    link: '/kombi-teknik-bilgi-merkezi/petek-ve-kalorifer-tesisati/petek-nasil-calisir/',
    related: ['petek-ve-kalorifer-tesisati/petek-nasil-calisir', 'petek-ve-kalorifer-tesisati/peteklerin-verimli-calismasi', 'teknik-sozluk/kcal-h-ve-kw'],
    body: `## Harflerin anlamı

Türkiye'de panel radyatörler genellikle harf koduyla anılır:

- **P:** Panel. İçinden su geçen düz çelik levha.
- **K:** Konvektör. Panelin arkasına kaynaklı, havayı ısıtarak yukarı akış oluşturan dalgalı kanatçıklar.

| Tip | Harf kodu | Yapı |
|---|---|---|
| Tip 11 | PK | 1 panel + 1 konvektör |
| Tip 21 | PKP | 2 panel + 1 konvektör |
| Tip 22 | PKKP | 2 panel + 2 konvektör |
| Tip 33 | PKKPKP | 3 panel + 3 konvektör |

## Hangisi daha çok ısıtır?

Aynı boy ve yükseklikte, panel ve konvektör sayısı arttıkça peteğin ısı verimi artar. Örneğin aynı ölçüdeki bir PKKP, bir PK'den belirgin biçimde fazla ısı verir. Karşılığında petek daha derin olur ve duvardan daha fazla taşar.

Isı verimi üretici kataloglarında, belirli bir su sıcaklığı için (örneğin 75/65/20 °C) watt veya kcal/h olarak verilir. Kombi suyu daha düşük sıcaklıkta çalıştığında petekler katalogdakinden daha az ısı verir.

## Seçimde dikkat edilenler

- Odanın ısı kaybı (yalıtım, cam alanı, dış duvar sayısı);
- Peteğin yerleştirileceği alan (pencere altı genişliği, yükseklik);
- Yoğuşmalı kombilerde düşük sıcaklıkta çalışma hedefi: daha büyük yüzeyli petek, aynı ısıyı daha düşük su sıcaklığıyla verebilir.

## Bakım

Petek tipi ne olursa olsun, havanın alınması ve tesisatın temiz tutulması verimi doğrudan etkiler. Konvektör kanatçıklarının arası toz tuttuğunda ısı geçişi azalır; üst ızgara açılabilen modellerde kanatçıklar zaman zaman temizlenebilir.`,
  }),

  T('Pompa blokaj koruması', 'pompa-blokaj-korumasi', {
    en: 'pump anti-seize',
    def: 'Kombinin, uzun süre çalışmadığında pompayı ve üç yollu vanayı belirli aralıklarla kısa süre hareket ettirerek sıkışmalarını önleyen işlevi.',
    desc: 'Kombide pompa blokaj koruması nedir? Yazın pompanın sıkışmasını önleyen otomatik çalışma, kombinin elektriğini kesmenin etkisi ve sıkışan pompa belirtileri.',
    parts: ['sirkulasyon-pompasi', 'uc-yollu-vana'],
    faults: ['kombi-pompa-sesi', 'kombi-petekleri-isitmiyor'],
    related: ['kombi-kullanimi/kombi-yazin-kapatilir-mi', 'kombi-kullanimi/kombi-yaz-modunda-nasil-kullanilir', 'teknik-sozluk/son-sirkulasyon'],
    body: `## Neden gerekir?

Sirkülasyon pompası ve üç yollu vana, içinde hareketli parçalar bulunan ve tesisat suyunun içinde çalışan elemanlardır. Yaz boyunca hiç çalışmadıklarında tesisattaki çamur ve kireç bu parçaların çevresinde birikip **onları yerine yapıştırabilir**. Sonbaharda ısıtma açıldığında pompa dönmez veya vana takılı kalır.

## Nasıl çalışır?

Kombilerin çoğu, belirli bir süre (genellikle 24 saat) ısıtma talebi olmazsa pompayı kısa süre çalıştırır ve üç yollu vanayı bir kez hareket ettirir. Kullanıcı bunu çoğu zaman fark etmez; bazen kombiden kısa süreli hafif bir uğultu duyulur.

## Bu koruma için ne gerekir?

İşlevin çalışabilmesi için kombinin **elektriğinin açık olması** gerekir. Kombi yaz modunda veya bekleme konumunda kalabilir; ancak fişinin çekilmesi veya sigortasının kapatılması korumayı devre dışı bırakır.

Bu yüzden, özel bir neden yoksa yazın kombinin elektriğini tamamen kesmek yerine **yaz moduna** almak önerilir. Uzun süre evden ayrılırken yapılacaklar kombinin kılavuzunda belirtilir.

## Pompa sıkıştıysa

- Isıtma açılınca kombinin çalıştığı ama peteklerin ısınmadığı,
- Kombinin kısa sürede aşırı ısınma uyarısı verdiği,
- Pompadan uğultu gelip suyun dolaşmadığı

durumlar görülebilir. Sıkışan pompanın kurtarılması veya değiştirilmesi servis işidir.`,
  }),

  T('Baca test modu', 'baca-test-modu', {
    en: 'chimney sweep mode',
    def: 'Kombinin bakım sırasında baca gazı ölçümü için belirli bir güçte sabit çalıştırıldığı servis fonksiyonu.',
    desc: 'Kombide baca test modu nedir? Baca gazı analizi için kombinin sabit güçte çalıştırılması, ekranda görünen simge ve kullanıcının bu modu neden açmaması gerektiği.',
    parts: ['baca-sistemi', 'gaz-valfi', 'bruler'],
    related: ['kombi-bakimi/baca-gazi-analizi-nedir', 'kombi-bakimi/kombi-bakimi-nasil-yapilir', 'teknik-sozluk/hava-fazlalik-katsayisi'],
    body: `## Ne işe yarar?

Baca gazı analizi yapılırken kombinin yanma değerlerinin **kararlı** olması gerekir. Normal çalışmada kombi gücünü sürekli değiştirir, ayar sıcaklığına ulaşınca söner. Baca test modu (bazı kılavuzlarda baca temizleyici veya baca süpürge fonksiyonu) kombiyi bir süre boyunca **en yüksek veya en düşük güçte sabit** çalıştırır.

Teknisyen bu sırada:

- baca gazı analiz cihazının probunu bacadaki ölçüm noktasına yerleştirir;
- CO, CO₂ veya O₂ değerlerini ve atık gaz sıcaklığını okur;
- değerleri kılavuzdaki aralıklarla karşılaştırır, gerekirse gaz ayarını yapar.

## Nasıl açılır?

Her markada farklıdır: bir tuş kombinasyonu, uzun basma veya servis menüsü. Mod açıkken ekranda genellikle bir baca simgesi veya özel bir kod görünür. Mod belirli bir süre sonra kendiliğinden kapanır.

## Kullanıcı neden açmamalı?

- Kombi bu sırada **yüksek sıcaklıkta** ve tam güçte çalışabilir; petek vanaları kapalıysa aşırı ısınma uyarısı oluşabilir.
- Bazı modellerde güvenlik dışı olmayan ama normal kontrol mantığını atlayan bir çalışmadır.
- Ölçüm cihazı olmadan bu modda yapılacak bir şey yoktur.

Ekranda beklenmedik bir baca simgesi görüyorsanız bir tuşa yanlışlıkla uzun basılmış olabilir. Kombinin kılavuzundaki çıkış adımına bakın veya modun kendiliğinden kapanmasını bekleyin.`,
  }),

  T('OpenTherm', 'opentherm', {
    def: 'Kombi ile oda termostatı arasında sıcaklık ve güç bilgisinin iki yönlü paylaşılmasını sağlayan iletişim protokolü.',
    desc: 'OpenTherm nedir? Açık-kapalı termostat ile modülasyonlu (OpenTherm) termostat farkı, kombi uyumluluğu ve sağladığı avantajlar.',
    parts: ['elektronik-ana-kart'],
    related: ['kombi-kullanimi/oda-termostati-nasil-kullanilir', 'enerji-verimliligi/oda-termostati-tuketimi-nasil-etkiler', 'teknik-sozluk/modulasyon', 'teknik-sozluk/histerezis'],
    body: `## Açık-kapalı termostat nasıl çalışır?

Klasik oda termostatı bir anahtar gibidir: oda soğuyunca kombiye “çalış”, ısınınca “dur” der. Kombi çalışırken kendi ayarına göre su ısıtır; termostat suyun ne sıcaklıkta olacağına karışmaz.

## OpenTherm farkı

OpenTherm destekleyen bir termostat kombiyle **konuşur**. Oda sıcaklığının hedefe ne kadar uzak olduğuna göre kombiden istenen **kalorifer suyu sıcaklığını** sürekli ayarlar:

- Oda hedefe yakınsa düşük sıcaklıkta su ister, kombi küçük alevle uzun süre çalışır.
- Oda çok soğuksa sıcaklığı yükseltir.

Ayrıca kombi; su sıcaklığı, basınç, hata kodları gibi bilgileri termostata gönderebilir.

## Avantajları

- Daha az açma-kapama, daha dengeli oda sıcaklığı;
- Yoğuşmalı kombide daha düşük dönüş suyu, daha yüksek verim;
- Bazı termostatlarda hata kodlarının ve basıncın ekrandan görülmesi.

## Uyumluluk

- Kombinin OpenTherm desteklemesi gerekir. Bazı üreticiler yalnızca kendi iletişim protokollerini (BUS sistemleri) kullanır; bu durumda markanın kendi kontrol cihazları veya uygun arayüzler gerekir.
- Termostatın kombiye **iki kablolu düşük gerilim** bağlantısı OpenTherm terminallerine yapılır; açık-kapalı termostat terminalleri farklıdır.
- Bağlantı kombinin elektrik terminallerine müdahale gerektirdiği için servis tarafından yapılmalıdır.

Termostat alırken kombinin modelini belirterek uyumluluğu kontrol etmek, gereksiz masrafı önler.`,
  }),

  T('Hava fazlalık katsayısı', 'hava-fazlalik-katsayisi', {
    en: 'excess air ratio (lambda)',
    def: 'Yanmaya verilen hava miktarının, yakıtı tam yakmak için teorik olarak gereken hava miktarına oranı; λ (lambda) ile gösterilir.',
    desc: 'Hava fazlalık katsayısı (lambda) nedir? Baca gazı analizinde CO₂ ve O₂ değerleriyle ilişkisi, az veya fazla havanın kombiye etkileri.',
    parts: ['fan-motoru', 'gaz-valfi', 'bruler'],
    related: ['kombi-bakimi/baca-gazi-analizi-nedir', 'kombi-nasil-calisir/gaz-ve-hava-sisteminin-gorevi', 'teknik-sozluk/premix-brulor', 'teknik-sozluk/baca-test-modu'],
    body: `## Teorik hava ve gerçek hava

Bir metreküp doğal gazı tam yakmak için teorik olarak belli bir miktar hava gerekir. Gerçekte kombiler biraz **fazla hava** ile çalıştırılır; çünkü gaz ile havanın kusursuz karışması mümkün değildir. Fazla hava, her gaz molekülünün oksijen bulmasını sağlar.

- **λ = 1:** Teorik hava miktarı.
- **λ > 1:** Fazla hava. Kombilerde tipik değerler 1,2–1,5 civarındadır; kesin aralık cihazın kılavuzunda verilir.
- **λ < 1:** Hava eksik. Eksik yanma ve karbon monoksit riski.

## Baca gazı analiziyle ilişkisi

Lambda doğrudan ölçülmez; baca gazındaki **O₂** veya **CO₂** oranından hesaplanır:

- Hava fazlalığı arttıkça baca gazındaki O₂ artar, CO₂ azalır.
- Hava azaldıkça CO₂ artar, O₂ azalır; bir noktadan sonra CO hızla yükselir.

Bu nedenle yoğuşmalı kombilerin kılavuzlarında, en yüksek ve en düşük güç için **CO₂ aralığı** verilir. Teknisyen gaz valfi ayarını bu aralığa göre yapar.

## Fazla hava da sorundur

Gereğinden fazla hava, yanmaya katılmayan havanın da ısıtılıp bacadan atılması demektir. Bu:

- verimi düşürür;
- yoğuşmalı kombide çiy noktasını düşürerek yoğuşmayı azaltır;
- alevin kararsızlaşmasına yol açabilir.

## Kim ayarlar?

Gaz-hava oranının ayarı yalnızca **analiz cihazıyla** ve kılavuzdaki değerlere göre servis tarafından yapılır. Analiz yapılmadan “kulaktan” yapılan gaz ayarı tehlikelidir.`,
    safety: true,
  }),

  T('Termokupl', 'termokupl', {
    en: 'thermocouple',
    def: 'Alevle ısınınca küçük bir gerilim üreten ve gaz emniyet ventilini açık tutan alev emniyet elemanı; ocak, soba ve şofbenlerde kullanılır.',
    desc: 'Termokupl nedir, kombide var mı? Alev emniyetinin termokupl ve iyonizasyonla sağlanması, aradaki farklar ve hangi cihazlarda kullanıldığı.',
    parts: ['iyonizasyon-elektrodu', 'alev-algilama-sistemi'],
    related: ['kombi-nasil-calisir/kombinin-guvenlik-sistemleri', 'teknik-sozluk/sahte-alev', 'teknik-sozluk/sofben'],
    body: `## Nasıl çalışır?

Termokupl, iki farklı metalin uç uca birleştirilmesiyle yapılır. Birleşim noktası ısınınca çok küçük bir elektrik gerilimi oluşur. Bu gerilim, gaz hattındaki küçük bir **mıknatıslı emniyet ventilini** açık tutar. Alev sönerse termokupl soğur, gerilim kaybolur ve ventil yayla kapanarak gazı keser.

## Nerelerde kullanılır?

- Gazlı ocak ve fırınların düğmelerinde;
- Doğal gaz sobalarında;
- Bazı şofbenlerde ve eski tip ısıtıcılarda.

Bu cihazlarda kullanıcının düğmeye birkaç saniye basılı tutması gerekir; çünkü termokuplun ısınıp ventili tutacak gerilimi üretmesi zaman alır.

## Kombilerde ne kullanılır?

Günümüz kombilerinde alev emniyeti çoğunlukla **iyonizasyon** yöntemiyle sağlanır. Kart, alevin içinden geçen çok küçük bir akımı ölçer. Bu yöntemin üstünlükleri:

- Alev kaybını **saniyeden kısa** sürede algılar; termokupl ise birkaç saniye sonra tepki verir.
- Elektronik kartla birlikte tekrar ateşleme ve kilitlenme mantığı kurulabilir.
- Hareketli mıknatıslı ventil yerine kartın kontrol ettiği gaz valfi kullanılır.

Eski bazı bacalı ve pilot alevli kombilerde termokupl bulunabilir.

## Pratik not

Termokupllu bir cihazda düğme bırakılınca alev sönüyorsa termokupl veya emniyet ventili arızalı olabilir. Kombide alev hemen sönüyorsa nedenler farklıdır; iyonizasyon, topraklama ve gaz basıncı kontrol edilir.`,
  }),

  T('Kombi dolabı', 'kombi-dolabi', {
    def: 'Kombiyi gizlemek için etrafına yapılan dolap; servis boşluğu ve havalandırma şartlarına uygun olmalıdır.',
    desc: 'Kombi dolabı nasıl olmalı? Servis boşlukları, havalandırma, baca ve vanalara erişim, bacalı ve hermetik kombide dolap kuralları.',
    parts: ['baca-sistemi', 'emniyet-ventili', 'gaz-dagitim-sistemi'],
    related: ['teknik-sozluk/hermetik-kombi', 'teknik-sozluk/bacali-kombi', 'teknik-sozluk/kuresel-vana'],
    body: `## Neden önemlidir?

Kombiyi mutfak dolaplarının arasına ya da özel bir dolabın içine almak estetik açıdan tercih edilir. Ancak yanlış yapılan bir dolap:

- kombinin havalandırmasını bozabilir,
- servis ve bakım sırasında kombiye erişimi zorlaştırabilir,
- emniyet ventilinden atılan suyun veya bir sızıntının fark edilmesini geciktirebilir.

## Uyulması gereken temel kurallar

1. **Kılavuzdaki boşluklar:** Her kombinin montaj kılavuzunda yanlar, üst ve alt için bırakılması gereken en az mesafeler yazar. Dolap bu ölçüler korunarak yapılmalıdır.
2. **Ön kapak:** Kapak tamamen açılabilmeli veya sökülebilmeli; servis kombinin ön kapağını rahatça çıkarabilmelidir.
3. **Altta erişim:** Gaz vanası, su vanaları, doldurma musluğu ve manometre kolayca görülebilmeli ve ulaşılabilmelidir.
4. **Baca:** Baca bağlantısı dolabın içinde sızdırmaz kalmalı, dolap bacayı ezmemelidir.
5. **Malzeme:** Kombinin sıcak yüzeylerine temas etmeyen, neme dayanıklı malzeme tercih edilmelidir.

## Bacalı ve hermetik kombi farkı

- **Hermetik kombi** yanma havasını dışarıdan aldığı için dolap içine alınabilir; yine de üreticinin istediği boşluklar ve gerekiyorsa havalandırma açıklıkları korunur.
- **Bacalı kombi** yanma havasını ortamdan aldığı için kapalı bir dolaba alınması uygun değildir; yeterli havalandırma hayati önem taşır.

## Pratik öneri

Dolabın kapağında küçük bir pencere veya açıklık bırakmak, manometreyi ve ekranı dolabı açmadan görmeyi sağlar. Dolabın tabanında su birikmesini fark ettirecek açık renkli bir yüzey de işe yarar.`,
  }),

  T('Eco ve konfor modu', 'eco-ve-konfor-modu', {
    def: 'Kombinin sıcak su için plakalı eşanjörü önceden ılık tutup tutmamasını belirleyen ayar. Konfor modu suyu daha hızlı getirir, eco modu gaz tasarrufu sağlar.',
    desc: 'Kombide eco ve konfor modu nedir? Sıcak su ön ısıtma fonksiyonu, gaz tüketimine etkisi ve hangi durumda hangi modun seçileceği.',
    parts: ['plakali-esanjor', 'ntc-sensoru'],
    related: ['kombi-kullanimi/kombi-sicak-su-ayari-nasil-yapilir', 'kombi-kullanimi/kombi-ekonomik-nasil-kullanilir', 'kombi-kullanimi/kombi-ekranindaki-semboller', 'teknik-sozluk/sicak-su-kapasitesi'],
    body: `## Konfor (ön ısıtma) modu

Musluk açıldığında sıcak suyun gelmesi için kombinin ateşlemesi, eşanjörü ısıtması ve suyun borulardan musluğa ulaşması gerekir. Konfor modunda kombi, sıcak su kullanılmadığı zamanlarda da **plakalı eşanjörü belirli bir sıcaklıkta tutar**. Böylece musluk açıldığında sıcak su daha çabuk gelir.

Bunun bedeli, kombinin gün içinde zaman zaman sadece eşanjörü ılık tutmak için yanmasıdır. Kullanım az olan evlerde bu küçük ama sürekli bir gaz tüketimi demektir.

## Eco modu

Eco modunda ön ısıtma kapalıdır. Kombi yalnızca musluk açıldığında sıcak su üretmeye başlar. Su biraz daha geç ısınır, ama boşa yanma olmaz.

Bazı markalarda “eco” adı farklı anlamda da kullanılabilir; örneğin ısıtmada daha düşük sıcaklık veya gece düşürme. Kombinizdeki simgenin anlamını kılavuzdan doğrulayın.

## Hangisini seçmeli?

- **Eco:** Gün içinde sıcak su kullanımı seyrek olan, tasarrufu öncelik sayan evler.
- **Konfor:** Sıcak suyu sık ve kısa süreli kullanan, beklemekten rahatsız olan evler.
- **Zaman programlı ön ısıtma:** Bazı kombilerde ön ısıtma yalnızca sabah ve akşam saatlerinde açılabilir; iki modun iyi bir ortasıdır.

## Sık sorulan durum

Kimse sıcak su kullanmadığı halde kombinin kısa süreliğine yandığını görüyorsanız, kombi konfor modunda olabilir. Bu bir arıza değildir.`,
  }),

  T('Kondens suyu', 'kondens-suyu', {
    en: 'condensate',
    def: 'Yoğuşmalı kombide baca gazındaki su buharının yoğuşmasıyla oluşan, hafif asidik su; sifon ve gider hattıyla atılır.',
    desc: 'Yoğuşmalı kombide kondens suyu nedir? Asidik yapısı, günlük miktarı, gider hattının donması ve kombinin kondens nedeniyle durması.',
    link: '/kombi-teknik-bilgi-merkezi/kombi-parcalari/kondens-sifonu/',
    parts: ['kondens-sifonu', 'yogusma-gideri'],
    faults: ['kombi-devreye-girmiyor', 'kombi-hata-kodu-veriyor'],
    related: ['kombi-bakimi/yogusmali-kombi-bakimi', 'teknik-sozluk/cig-noktasi', 'teknik-sozluk/gizli-isi'],
    body: `## Ne kadar su oluşur?

Yoğuşmalı bir kombi soğuk havada uzun süre çalıştığında **günde birkaç litre**, hatta daha fazla kondens suyu oluşturabilir. Miktar; dış sıcaklığa, kombinin çalışma süresine ve dönüş suyu sıcaklığına bağlıdır. Dönüş suyu düştükçe yoğuşma ve dolayısıyla su miktarı artar.

## Neden asidiktir?

Baca gazındaki karbondioksit ve diğer yanma ürünleri yoğuşan suyla birleşir. Bu yüzden kondens suyu hafif asidiktir; pH değeri genellikle **3–5** civarındadır. Bu nedenle:

- Gider hattı plastik malzemeden yapılır; metal borular korozyona uğrar.
- Kondens suyu evin atık su tesisatına verilir; yağmur suyu oluğuna ya da toprağa doğrudan verilmesi uygun değildir.

## Gider hattı donarsa

Kondens hattı dış duvardan, açık balkondan veya ısıtılmayan bir alandan geçiyorsa, Ankara'nın soğuk gecelerinde **donabilir**. Su gidemeyince sifon dolar ve birçok kombi güvenlik gereği durur, ekranda hata gösterir. Belirtiler genellikle en soğuk sabahlarda başlar.

Önlemler:

- Gider hattının mümkünse iç mekândan geçirilmesi;
- Dışarıdan geçen hattın yalıtılması ve yeterli eğimle döşenmesi;
- Hattın çapının ve eğiminin kılavuza uygun olması.

Donmuş hatta kaynar su dökmek veya alevle ısıtmak boruya zarar verebilir.

## Sifonun temizliği

Kondens sifonunda zamanla tortu birikir. Yıllık bakımda sifon sökülüp temizlenir ve yeniden suyla doldurulur. Boş bir sifon baca gazının gider hattına kaçmasına yol açabilir.`,
  }),

  T('Antifriz', 'antifriz', {
    en: 'antifreeze',
    def: 'Tesisat suyunun donma noktasını düşüren katkı; kullanılmayan veya donma riski yüksek tesisatlarda kullanılır.',
    desc: 'Kalorifer tesisatına antifriz konur mu? Donma riski, kombi uyumu, ısı taşıma kapasitesine etkisi ve kış boyunca boş kalacak evlerde seçenekler.',
    faults: ['kombi-donma-korumasina-geciyor'],
    related: ['kombi-kullanimi/kombi-donmaya-karsi-nasil-korunur', 'kombi-kullanimi/kombi-uzun-sure-kullanilmayacaksa', 'teknik-sozluk/inhibitor'],
    body: `## Ne zaman gündeme gelir?

Kalorifer tesisatı donarsa su genleşerek boruları, petekleri ve kombinin eşanjörünü çatlatabilir. Genellikle bu risk, kombinin kendi **donma koruması** ve evin minimum düzeyde ısıtılmasıyla önlenir. Ancak:

- kış boyunca boş kalan yazlık veya bağ evleri,
- elektrik veya gaz kesintisinin uzun sürebileceği yerler,
- tesisatın bir kısmının ısıtılmayan alanlardan geçtiği evler

için antifriz bir seçenek olarak düşünülebilir.

## Dikkat edilecekler

- **Doğru ürün:** Isıtma tesisatları için üretilmiş, korozyon önleyici içeren **propilen glikol** esaslı ürünler tercih edilir. Araç antifrizleri kullanılmaz.
- **Kombi uyumu:** Kombi üreticisinin izin verdiği ürün ve oran kullanılmalıdır. Uygun olmayan katkı eşanjör, conta ve pompaya zarar verebilir veya garantiyi etkileyebilir.
- **Oran:** Antifriz oranı arttıkça donma noktası düşer, ancak suyun ısı taşıma kapasitesi azalır ve pompa daha zor çalışır.
- **Kontrol:** Karışımın donma noktası ve koruma katkısı zamanla azalır; periyodik ölçüm gerekir.

## Alternatifler

- Kombinin elektriği ve gazı açık bırakılarak donma korumasının çalışmasına izin vermek;
- Ev boş kalırken termostatı düşük bir değere ayarlamak;
- Kullanılmayacak tesisatı uzman eşliğinde tamamen boşaltmak.

Hangi yolun uygun olduğu evin konumu, tesisatı ve kullanım şekline göre değişir. Antifriz uygulaması tesisatı bilen bir teknisyen tarafından yapılmalıdır.`,
  }),

  T('Pislik tutucu (Y filtre)', 'pislik-tutucu', {
    en: 'Y-strainer',
    def: 'Boru hattına takılan, içindeki elek ile sudaki kum, pas ve kir parçalarını tutan Y şeklindeki süzgeç.',
    desc: 'Kalorifer tesisatında pislik tutucu (Y filtre) nedir? Görevi, nereye takıldığı, tıkanma belirtileri ve manyetik tesisat filtresinden farkı.',
    parts: ['tesisat-filtresi', 'sirkulasyon-pompasi'],
    faults: ['kombi-gec-isitiyor', 'kombi-asiri-isiniyor'],
    related: ['petek-ve-kalorifer-tesisati/kalorifer-filtresi-ne-ise-yarar', 'teknik-sozluk/camur-magnetit', 'teknik-sozluk/delta-t'],
    body: `## Görevi

Pislik tutucu, adını şeklinden alan bir süzgeçtir. Su ana gövdeden geçerken, Y'nin kolundaki **paslanmaz çelik elekten** süzülür. Kum, kaynak çapağı, pas parçacıkları ve kir burada kalır. Böylece pompa, vanalar ve kombinin dar kanalları korunur.

## Nereye takılır?

- **Kalorifer dönüş hattı:** Tesisattan kombiye dönen suyu süzmek için, kombinin hemen öncesine.
- **Şebeke suyu girişi:** Daire veya kombi soğuk su girişinde, şebekeden gelen kumu tutmak için.

Elek kapağına ulaşılabilmesi ve temizlik sırasında hattın kapatılabilmesi için önüne ve arkasına vana konması önerilir.

## Tıkanınca ne olur?

Elek doldukça suyun geçişi zorlaşır:

- Kalorifer dönüşündeyse dolaşım azalır, petekler geç ısınır, kombi aşırı ısınma uyarısı verebilir, pompa zorlanır.
- Su girişindeyse sıcak su debisi düşer, kombi sıcak su moduna geç geçer.

## Manyetik filtreden farkı

Pislik tutucu, eleğinden büyük **katı parçaları** tutar. Kalorifer tesisatının asıl sorunu olan çok ince, siyah magnetit çamuru ise büyük ölçüde elekten geçer. Bu çamuru yakalamak için **manyetik tesisat filtreleri** kullanılır. İki filtre birlikte de kullanılabilir.

## Temizlik

Hat vanaları kapatılıp elek kapağı açılır, elek temizlenir ve yerine takılır. Kalorifer tarafındaki işlemden sonra tesisat basıncı ve havası kontrol edilmelidir. Tesisat basıncı düşük olan veya vanası olmayan hatlarda işlemi servise bırakmak daha güvenlidir.`,
  }),

  T('Kurum', 'kurum', {
    en: 'soot',
    def: 'Eksik yanma sonucunda oluşan siyah karbon birikintisi; kombide görülmesi yanma ayarında veya hava yolunda sorun olduğunu gösterir.',
    desc: 'Kombide kurum neden olur? Eksik yanma, karbon monoksit riski, eşanjör ve brülördeki siyah birikinti, sarı alev ve servis gerektiren belirtiler.',
    parts: ['bruler', 'ana-esanjor', 'fan-motoru', 'baca-sistemi'],
    faults: ['kombi-fazla-gaz-yakiyor', 'kombi-asiri-isiniyor', 'kombi-alevi-kesiyor'],
    related: ['kombi-bakimi/baca-gazi-analizi-nedir', 'teknik-sozluk/karbonmonoksit', 'teknik-sozluk/hava-fazlalik-katsayisi'],
    body: `## Doğal gaz neden normalde kurum yapmaz?

Doğal gaz doğru oranda havayla yandığında temiz, mavi bir alev oluşur ve atık gazlar başlıca karbondioksit ile su buharıdır. Kurum, yakıtın yeterli oksijen bulamadığı **eksik yanma** durumunda oluşur.

## Kurum nerede görülür?

- Ana eşanjörün kanatçıklarında siyah tabaka;
- Brülör yüzeyinde ve yanma odasında siyahlaşma;
- Baca ucunda veya kombinin çevresindeki duvarda is izi.

Bu belirtiler genellikle bakım sırasında kombi açıldığında fark edilir. Dışarıdan görülebilen is izleri ise acil kontrol gerektirir.

## Olası nedenler

- Yanma havasının yetersiz kalması: tıkalı hava girişi veya baca, fan sorunu;
- Yanlış gaz ayarı veya gaz tipine uygun olmayan ayar;
- Brülörün kirli veya hasarlı olması;
- Bacalı cihazlarda odanın yetersiz havalandırılması.

## Neden ciddiye alınmalı?

1. **Karbon monoksit:** Eksik yanmanın diğer ürünü CO'dur; renksiz ve kokusuzdur.
2. **Verim kaybı:** Kurum ısıyı iyi iletmez; eşanjörde biriktiğinde gaz tüketimi artar.
3. **Tıkanma ve aşırı ısınma:** Biriken kurum gaz geçişini daraltır, yanmayı daha da kötüleştirir.

## Belirti görürseniz

Alevin mavi yerine **sarı veya turuncu** olması, kombinin çevresinde is izi, keskin bir yanma kokusu ya da evde baş ağrısı ve bulantı şikâyetleri varsa kombiyi kapatın, ortamı havalandırın ve servis çağırın. Rahatsızlık varsa 112 aranmalıdır.`,
    safety: true,
  }),

  T('Gaz tipi ve LPG dönüşümü', 'gaz-tipi-ve-lpg-donusumu', {
    def: 'Kombinin hangi gazla (doğal gaz veya LPG) çalışacak şekilde ayarlandığı; gaz tipi değişikliği özel parça ve ayar gerektirir.',
    desc: 'Kombi LPG ile çalışır mı? Doğal gaz ve LPG farkı, dönüşüm kiti, gaz ayarı ve dönüşümün neden yalnızca yetkin kişilerce yapılması gerektiği.',
    parts: ['gaz-valfi', 'bruler'],
    related: ['kombi-nasil-calisir/gaz-ve-hava-sisteminin-gorevi', 'teknik-sozluk/hava-fazlalik-katsayisi', 'teknik-sozluk/bar'],
    body: `## İki farklı gaz

| | Doğal gaz | LPG |
|---|---|---|
| Ana bileşen | Metan | Propan ve bütan |
| Havaya göre | Hafif, yükselir | Ağır, aşağıda toplanır |
| Enerji (aynı hacim) | Daha düşük | Daha yüksek |
| Cihaz giriş basıncı | Daha düşük | Daha yüksek |

Bu farklar nedeniyle bir kombi, hangi gazla çalışacaksa ona göre ayarlanır. Kombinin etiketinde gaz kategorisi ve fabrika ayarı yazar.

## Dönüşüm neden kendiliğinden olmaz?

Doğal gaza ayarlı bir kombiye LPG verilirse brülöre gereğinden fazla enerji gider; alev büyür, eksik yanma ve aşırı ısınma oluşabilir. Tersi durumda alev zayıf kalır, kombi ateşlemede zorlanır. Bu nedenle dönüşümde:

- **Dönüşüm kiti:** Gaz meme(leri), diyafram veya üreticinin öngördüğü diğer parçalar değiştirilir.
- **Ayar:** Gaz valfi ve gerekiyorsa kart parametreleri yeni gaz tipine göre yapılır.
- **Ölçüm:** Baca gazı analiziyle yanma değerleri kılavuz aralığına getirilir.
- **Etiketleme:** Kombinin yeni gaz tipi cihaz üzerinde belirtilir.

Her model dönüşüme uygun olmayabilir; üreticinin izin verdiği kit ve yöntem kullanılır.

## LPG kullanımında güvenlik

LPG havadan ağır olduğu için kaçak halinde **yerde ve çukurlarda** toplanır. LPG tüplü veya tanklı sistemlerde tesisat, regülatör ve havalandırma kurallarına özellikle dikkat edilmelidir.

Gaz tipi dönüşümü ve gaz ayarı yalnızca **yetkin teknik servis** tarafından yapılmalıdır.`,
    safety: true,
  }),

  T('Yanma odası', 'yanma-odasi', {
    en: 'combustion chamber',
    def: 'Kombide brülörün yandığı ve sıcak gazların ana eşanjöre ısı verdiği, hermetik kombilerde kapalı olan bölüm.',
    desc: 'Kombide yanma odası nedir? İçinde hangi parçaların bulunduğu, kapalı yanma odasının önemi, kapak contaları ve bakımda yapılan kontroller.',
    parts: ['bruler', 'ana-esanjor', 'atesleme-elektrodu', 'iyonizasyon-elektrodu', 'fan-motoru'],
    related: ['kombi-nasil-calisir/yanma-sisteminin-calisma-prensibi', 'kombi-bakimi/kombi-bakimi-nasil-yapilir', 'teknik-sozluk/hermetik-kombi', 'teknik-sozluk/conta'],
    body: `## İçinde neler var?

Yanma odası, kombinin “kalbi” sayılabilecek bölümdür. Tipik olarak şunları içerir:

- **Brülör:** Gaz-hava karışımının yandığı yer;
- **Ateşleme elektrodu:** Kıvılcımla alevi başlatır;
- **İyonizasyon (alev algılama) elektrodu:** Alevin varlığını denetler;
- **Ana eşanjör:** Sıcak gazların ısısını kalorifer suyuna aktarır;
- Hermetik kombilerde, odanın çıkışında atık gazı bacaya gönderen **fan** veya duman toplama başlığı.

Yanma odasının iç yüzeyleri genellikle ısı yalıtım plakalarıyla kaplıdır.

## Kapalı yanma odası neden önemli?

Hermetik ve yoğuşmalı kombilerde yanma odası, kombinin dış kasasından ayrı **kapalı bir kutudur**. Kapak ve bağlantılar contalarla sızdırmaz hale getirilir. Bu sayede:

- yanma havası yalnızca bacadan alınır,
- atık gaz evin içine sızmaz,
- fanın oluşturduğu hava akışı kontrollü kalır.

Kapağı eksik veya contası hasarlı bir yanma odası, hem verimi düşürür hem de güvenlik riski oluşturur.

## Bakımda yapılanlar

- Yanma odası açılır; brülör, elektrotlar ve eşanjörün yanma tarafı kontrol edilir ve gerekirse temizlenir.
- Elektrotların konumu, aralığı ve aşınması kontrol edilir.
- Yalıtım plakalarında çatlak veya dökülme olup olmadığına bakılır.
- Kapak contası ve bağlantılar kontrol edilir, gerekiyorsa conta yenilenir.
- Kapak kapatıldıktan sonra yanma değerleri ölçülür.

Yanma odası, gaz ve yüksek sıcaklıkla ilgili güvenlik elemanları içerdiği için kullanıcı tarafından açılmamalıdır.`,
    safety: true,
  }),

  T('Kaskad sistem', 'kaskad-sistem', {
    en: 'cascade system',
    def: 'Birden fazla kombinin veya kazanın aynı tesisatı birlikte ısıttığı, ihtiyaca göre sırayla devreye girdiği bağlantı düzeni.',
    desc: 'Kaskad sistem nedir? Birden fazla kombinin aynı tesisatı birlikte ısıtması, kaskad kontrol, hidrolik ayırıcı ve bakımda dikkat edilecekler.',
    parts: ['elektronik-ana-kart', 'sirkulasyon-pompasi'],
    related: ['teknik-sozluk/hidrolik-ayirici', 'teknik-sozluk/modulasyon', 'teknik-sozluk/kazan', 'enerji-verimliligi/kombi-kapasitesi-nasil-secilir'],
    body: `## Nasıl çalışır?

Kaskad sistemde iki veya daha fazla duvar tipi kombi (ya da kazan) yan yana monte edilir ve ortak bir gidiş-dönüş hattına bağlanır. Bir **kaskad kontrol cihazı** veya cihazların kendi kartları ısı ihtiyacını izler:

- İhtiyaç azken yalnızca bir cihaz düşük güçte çalışır.
- İhtiyaç arttıkça ikinci, üçüncü cihaz sırayla devreye girer.
- Yıpranma eşit dağılsın diye cihazların hangisinin önce çalışacağı dönüşümlü olarak değiştirilebilir.

Cihazlar ile tesisat arasında genellikle bir **hidrolik ayırıcı** bulunur. Böylece her cihazın pompası kendi devresini, tesisatın pompaları da bina devresini birbirini etkilemeden çalıştırır.

## Nerelerde kullanılır?

- Tek bir kombinin gücünün yetmediği büyük müstakil evler ve villalar,
- dükkân, ofis, atölye gibi iş yerleri,
- kazan dairesi yerine duvar tipi cihazlarla ısıtılan küçük apartmanlar.

## Avantajları

- **Geniş modülasyon aralığı:** Bahar aylarında tek cihaz düşük güçte çalıştığı için kısa aralıklarla açılıp kapanma azalır.
- **Yedeklilik:** Bir cihaz arızalandığında diğerleri ısıtmaya devam eder; ev tamamen soğuk kalmaz.
- **Bakım kolaylığı:** Cihazlar tek tek bakıma alınabilir, sistem bütünüyle durmaz.

## Dikkat edilecekler

Kaskad sistemlerin tasarımı baca bağlantısı (ortak kaskad bacası veya ayrı bacalar), hidrolik denge, kontrol kablolaması ve gaz hattı kapasitesi açısından projelendirme gerektirir. Kurulum ile baca ve gaz tesisatındaki değişiklikler, doğal gaz dağıtım şirketinin yetkilendirdiği firmalarca yapılır.

Bakımda her cihaz ayrı ayrı kontrol edilir. Ayrıca kaskad kontrolün sıralama ayarları, ortak sensörler ve pompaların çalışması gözden geçirilir.`,
    faq: [['Evdeki iki kombiyi birbirine bağlayabilir miyim?', 'İki kombinin aynı tesisata bağlanması; hidrolik ayırıcı, uygun kontrol ve baca çözümü gerektiren bir projedir. Gelişigüzel yapılan bağlantıda cihazlar birbirinin akışını bozar ve arıza sıklaşır.']],
  }),

  T('Zon vanası', 'zon-vanasi', {
    en: 'zone valve',
    def: 'Tesisatın bir bölümüne (zona) giden suyu, o bölümün termostatından gelen komutla açıp kapatan motorlu vana.',
    desc: 'Zon vanası nedir? Evi bölgelere ayırarak ısıtma, her zona ayrı termostat, kombiye çalışma sinyali, by-pass ihtiyacı ve arıza belirtileri.',
    parts: ['sirkulasyon-pompasi', 'elektronik-ana-kart'],
    faults: ['kombi-peteklerin-tamamini-isitmiyor', 'kombi-oda-termostatina-tepki-vermiyor'],
    related: ['enerji-verimliligi/termostatik-vana-ile-oda-bazli-isitma', 'kombi-kullanimi/oda-termostati-nasil-kullanilir', 'teknik-sozluk/by-pass', 'teknik-sozluk/kolektor'],
    body: `## Zon nedir?

Zon, aynı programla ve aynı sıcaklıkta ısıtılan **tesisat bölümüdür**. Dubleks bir evde alt ve üst kat, bir dairede gündüz yaşanan bölüm ile yatak odaları ya da petek ve yerden ısıtma devreleri ayrı zonlar olabilir.

## Zon vanası nasıl çalışır?

1. Her zonun kendi oda termostatı vardır.
2. Termostat ısı istediğinde o zonun motorlu vanası açılır.
3. Vana tam açıldığında üzerindeki yardımcı kontak kombiye “çalış” sinyali verir.
4. Bütün zonlar istenen sıcaklığa ulaştığında vanalar kapanır ve kombi durur.

Vana motorları genellikle birkaç dakikada açılıp kapanır. Termostat ısı istedikten sonra kombinin hemen çalışmaması bu yüzden normaldir.

## Termostatik vanadan farkı

Termostatik vana tek bir peteği, bulunduğu odanın sıcaklığına göre kısar ve kombiye haber vermez. Zon vanası ise bir grup peteği veya bütün bir devreyi açıp kapatır ve kombinin çalışmasını yönetir. İkisi aynı evde birlikte de kullanılabilir.

## Dikkat edilecekler

- Bütün zonlar kapandığında pompa kapalı bir devreye basmasın diye tesisatta **by-pass** bulunmalı ya da pompa kombiyle birlikte durmalıdır.
- Zonların boru çapları ve petek sayıları dengeli olmalıdır; aksi halde bir zon ısınırken diğeri geride kalır.
- Birçok vana motorunda elle açma kolu bulunur. Motor arızalandığında vana bu kolla açık konuma alınarak o bölüm geçici olarak ısıtılabilir.

## Arıza belirtileri

- Bir katın veya bölümün petekleri soğuk, diğerleri sıcaksa,
- termostat ısı istediği halde kombi hiç çalışmıyorsa,
- vana motorundan uğultu geliyor ama vana hareket etmiyorsa

zon vanası, motoru veya kablolaması kontrol edilmelidir.`,
  }),

  T('Termostatik karışım vanası', 'termostatik-karisim-vanasi', {
    en: 'thermostatic mixing valve',
    def: 'Sıcak ve soğuk suyu karıştırarak çıkıştaki suyu ayarlanan sıcaklıkta tutan vana; haşlanma riskini azaltır.',
    desc: 'Termostatik karışım vanası nedir? Sıcak suyu sabit sıcaklıkta tutması, güneş enerjisi ve boylerle kullanımı, haşlanma koruması ve kirecin etkisi.',
    parts: ['plakali-esanjor', 'akis-turbini'],
    faults: ['kombi-sicak-su-cok-sicak-geliyor', 'kombi-sicak-su-dalgali'],
    related: ['kombi-kullanimi/kombi-sicak-su-ayari-nasil-yapilir', 'kombi-soru-cevap/gunes-enerjisi-kombiye-baglanir-mi', 'teknik-sozluk/boyler', 'teknik-sozluk/su-sertligi'],
    body: `## Nasıl çalışır?

Vananın içinde sıcaklığa duyarlı bir eleman (genellikle mumlu bir kartuş) bulunur. Çıkış suyu ayarlanandan sıcaksa eleman genişler, sıcak su girişini kısar ve soğuk suyu açar. Su soğursa bunun tersini yapar. Böylece vanaya gelen suyun sıcaklığı değişse bile musluğa giden su yaklaşık sabit kalır.

## Kombili evlerde nerede kullanılır?

- **Güneş enerjisi veya boyler ön ısıtması varsa:** Güneşte ısınan su yazın çok yüksek sıcaklığa çıkabilir. Bu su musluklara ulaşmadan önce karışım vanasından geçirilir.
- **Çocuk, yaşlı veya engelli bireylerin bulunduğu evlerde:** Banyo hattına takılan karışım vanası, musluktan haşlayacak sıcaklıkta su gelmesini sınırlar.
- **Termostatik bataryalar:** Duşlarda kullanılan termostatik bataryalar da aynı ilkeyle çalışır.

Kombinin kendi sıcak su ayarı da suyu sınırlar. Ancak dışarıdan ön ısıtılmış su geldiğinde termostatik karışım vanası ek bir güvenlik katmanı sağlar.

## Yerden ısıtmadaki karışım vanası farklıdır

Yerden ısıtma devrelerinde kullanılan **üç yollu karışım vanası**, kalorifer suyunu soğutarak döşemeye uygun sıcaklıkta gönderir. Adı benzese de kullanım suyundaki termostatik karışım vanasından farklı bir parçadır.

## Kireç ve bakım

Sert suda kartuşun çevresinde kireç birikir; vana geç tepki verir veya sıcaklık dalgalanır. Vana girişlerindeki süzgeçler ve kartuş belirli aralıklarla kontrol edilmelidir. Karışım vanası arızalandığında sıcak su “bir sıcak bir soğuk” gelebilir ve bu durum kombi arızasıyla karıştırılabilir.`,
  }),

  T('Tek ve çift borulu tesisat', 'tek-ve-cift-borulu-tesisat', {
    en: 'one-pipe and two-pipe systems',
    def: 'Peteklerin kalorifer hattına bağlanma şekli: tek borulu sistemde petekler aynı halkaya sırayla, çift borulu sistemde ayrı gidiş ve dönüş hatlarına bağlanır.',
    desc: 'Tek borulu ve çift borulu kalorifer tesisatı nedir? Peteklerin bağlanma şekli, sıcaklık dağılımı, kolektörlü sistem ve kombiye geçişteki önemi.',
    parts: ['sirkulasyon-pompasi'],
    faults: ['kombi-peteklerin-tamamini-isitmiyor'],
    related: ['petek-ve-kalorifer-tesisati/kalorifer-tesisati-nasil-calisir', 'teknik-sozluk/ters-donuslu-tesisat', 'teknik-sozluk/kolektor', 'teknik-sozluk/balans-ayari'],
    body: `## Çift borulu tesisat

Türkiye’deki konut tesisatlarında en yaygın düzen çift borulu tesisattır. Kombiden çıkan **gidiş hattı** her peteğe sıcak su götürür. Peteklerden çıkan su ayrı bir **dönüş hattında** toplanıp kombiye geri gelir.

- Her petek yaklaşık aynı sıcaklıkta su alır.
- Petekler birbirinden bağımsız açılıp kapatılabilir.
- Uzaktaki peteklerin de ısınması için balans ayarı gerekir.

## Kolektörlü sistem

Çift borulu sistemin bir türüdür. Her petek, dairenin ortasındaki bir **kolektöre** kendi gidiş ve dönüş borusuyla bağlanır. Yeni binalarda ve yerden ısıtmada yaygındır. Her hattın ayrı ayarlanabilmesi dengelemeyi kolaylaştırır.

## Tek borulu tesisat

Tek borulu sistemde su, peteklerin bağlı olduğu tek bir halka içinde dolaşır. Her petek bu halkadan suyun bir bölümünü alır ve soğuyan suyu yine aynı halkaya bırakır. Bu yüzden:

- halkanın sonundaki peteklere daha soğuk su ulaşır,
- son peteklerin daha büyük seçilmesi gerekir,
- bir peteğin kapatılması diğerlerinin dengesini etkileyebilir.

Tek borulu sistemlere daha çok eski binalarda ve bazı merkezi sistemlerde rastlanır.

## Neden bilmek gerekir?

- **Petek ısınmama şikâyetlerinde:** “Son oda hep soğuk” sorunu tek borulu sistemde tesisatın yapısından kaynaklanabilir. Çift borulu sistemde ise genellikle balans veya kirlilik sorunudur.
- **Merkezi sistemden kombiye geçişte:** Tesisatın türü, pompa seçimi ve gereken hazırlık buna göre değişir.
- **Termostatik vana takarken:** Tek borulu sistemlere uygun, by-pass’lı özel bağlantı parçaları gerekir.`,
  }),

  T('Ters dönüşlü tesisat', 'ters-donuslu-tesisat', {
    en: 'reverse return (Tichelmann)',
    def: 'İlk sıcak suyu alan peteğin dönüşte en son toplandığı, böylece her peteğin su yolunun yaklaşık eşit uzunlukta olduğu çift borulu tesisat düzeni.',
    desc: 'Ters dönüşlü (Tichelmann) tesisat nedir? Eşit boru yolu mantığı, peteklerin dengeli ısınması, kullanıldığı yerler ve balans ayarıyla ilişkisi.',
    faults: ['kombi-peteklerin-tamamini-isitmiyor'],
    related: ['teknik-sozluk/tek-ve-cift-borulu-tesisat', 'teknik-sozluk/balans-ayari', 'petek-ve-kalorifer-tesisati/petek-neden-isinmaz', 'teknik-sozluk/kolektor'],
    body: `## Doğrudan dönüşlü tesisatta ne olur?

Klasik çift borulu tesisatta kombiye en yakın petek hem gidişte hem dönüşte en kısa yola sahiptir; en uzaktaki petek ise en uzun yola. Su, direnci az olan yolu tercih ettiği için yakın petekler hızlı ısınır, uzaktakiler geride kalır. Bu fark balans ayarıyla kapatılır.

## Ters dönüşte yollar eşitlenir

Ters dönüşlü düzende dönüş borusu, gidişin **tersi yönde** toplanır:

- Gidişte ilk sıcak suyu alan petek, dönüşte kombiye en son bağlanır.
- Gidişte en son su alan petek, dönüşte ilk sırada bağlanır.

Sonuçta her peteğin gidiş ve dönüş yollarının toplamı yaklaşık eşit olur ve su petekler arasında daha dengeli dağılır. Bu düzen, onu tarif eden mühendisin adıyla **Tichelmann sistemi** olarak da anılır.

## Nerelerde kullanılır?

- Aynı hizada çok sayıda peteğin bulunduğu uzun koridorlu yapılar, okullar, ofisler,
- güneş kolektörü grupları veya kaskad kazanlar gibi eşit akış istenen paralel bağlantılar,
- bazı konut projelerinde petek hatları.

## Sınırları

Ters dönüş ek boru gerektirir ve petekler farklı büyüklükteyse dengeyi tek başına sağlamaz. Bu yüzden ters dönüşlü tesisatlarda da petek dönüş rekorlarıyla ince ayar yapılabilir. Kirli veya havalı bir tesisatta ise düzen ne olursa olsun petekler eşit ısınmaz; önce tesisatın temizliği ve havası kontrol edilmelidir.`,
  }),

  T('Hidrolik ayırıcı (denge kabı)', 'hidrolik-ayirici', {
    en: 'hydraulic separator, low loss header',
    def: 'Kombi veya kazan devresini, kendi pompaları olan tesisat devrelerinden hidrolik olarak ayıran düşük dirençli kap.',
    desc: 'Hidrolik ayırıcı (denge kabı) nedir? Kombi devresi ile tesisat devrelerinin ayrılması, kaskad ve çok devreli sistemler, hava ve çamur ayırma görevi.',
    parts: ['sirkulasyon-pompasi', 'tesisat-filtresi'],
    related: ['teknik-sozluk/kaskad-sistem', 'teknik-sozluk/yerden-isitma', 'teknik-sozluk/hava-ayirici', 'teknik-sozluk/camur-magnetit'],
    body: `## Sorun: pompalar birbirini etkiler

Sıradan bir dairede kombinin kendi pompası bütün tesisatı dolaştırır. Tesisatta birden fazla pompa varsa, örneğin petek devresi, yerden ısıtma devresi ve boyler devresi ayrı pompalarla çalışıyorsa, bu pompalar aynı hatta birbirinin akışını iter ya da keser. Kombinin içinden geçen su miktarı da sürekli değişir.

## Çözüm: düşük dirençli bir ara bölge

Hidrolik ayırıcı, geniş çaplı dikey bir kaptır:

- **Birincil taraf:** Kombi veya kazanlar, gidiş ve dönüşlerini kabın bir yanına bağlar.
- **İkincil taraf:** Tesisat devreleri kendi pompalarıyla kabın diğer yanından su çeker ve geri verir.

Kabın içinde su çok yavaş hareket ettiği için iki taraf arasında belirgin bir basınç farkı oluşmaz. Böylece her pompa yalnızca kendi devresini döndürür.

## Ek görevleri

Su kabın içinde yavaşladığı için:

- havası üstteki otomatik purjörden atılır,
- çamur ve tortu alttaki boşaltma vanasında toplanır; bazı modellerde mıknatıslı bölme de bulunur.

## Nerelerde gerekir?

- Kaskad (birden fazla cihazlı) sistemlerde,
- petek ve yerden ısıtmanın ayrı pompalarla çalıştığı evlerde,
- büyük hacimli veya eski, geniş çaplı tesisatlara kombi bağlanırken.

Sıradan bir daire tesisatında genellikle gerekmez. Gereksiz bir ayırıcı, kombiye dönen suyu gidiş suyuyla karıştırıp ısıttığı için yoğuşmalı kombinin verimini düşürebilir. Bu nedenle ayırıcı ihtiyacı tesisata bakılarak belirlenir.`,
  }),

  T('Tampon tank', 'tampon-tank', {
    en: 'buffer tank',
    def: 'Kalorifer suyunu depolayan yalıtımlı tank; ısı üreten cihaz ile tesisat arasında ısı birikimi sağlar. Kullanım suyunu depolayan boylerden farklıdır.',
    desc: 'Tampon tank (akümülasyon tankı) nedir, boylerden farkı ne? Isı pompası, katı yakıt ve güneş sistemlerinde kullanımı; kombili evlerde gerekip gerekmediği.',
    faults: ['kombi-kisa-araliklarla-calisiyor'],
    related: ['teknik-sozluk/boyler', 'teknik-sozluk/hidrolik-ayirici', 'teknik-sozluk/modulasyon', 'kombi-soru-cevap/gunes-enerjisi-kombiye-baglanir-mi'],
    body: `## Boylerden farkı

İki tank dışarıdan benzer görünür ama içlerindeki su farklıdır:

| | Tampon tank | Boyler |
|---|---|---|
| İçindeki su | Kalorifer (tesisat) suyu | Musluktan akan kullanım suyu |
| Görevi | Isıyı depolamak, cihazın çalışmasını dengelemek | Hazır sıcak su sağlamak |
| Basınç | Kalorifer devresinin basıncı | Şebeke suyunun basıncı |

## Hangi sistemlerde kullanılır?

- **Isı pompaları:** Sık çalışıp durmalarını önlemek ve buz çözme sırasında ısı sağlamak için.
- **Katı yakıtlı kazanlar:** Kazan tam güçte yanarken üretilen fazla ısıyı depolayıp sonra tesisata vermek için.
- **Güneş ve hibrit sistemler:** Farklı ısı kaynaklarını tek bir depoda toplamak için.
- **Hacmi çok küçük tesisatlar:** Az sayıda petekli veya zonlara bölünmüş sistemlerde cihazın kısa aralıklarla açılıp kapanmasını azaltmak için.

## Kombili evlerde gerekir mi?

Gücünü düşürebilen (modüle edebilen) bir kombi, sıradan bir daire tesisatında tampon tanka ihtiyaç duymaz. Gereksiz bir tank ısınmayı geciktirir ve yüzeyinden ısı kaybettirir.

Tampon tank; kombinin en düşük gücü bile tesisatın ihtiyacından fazlaysa, zon vanaları tesisatı sık sık kapatıyorsa veya kombi başka bir ısı kaynağıyla birlikte çalışacaksa değerlendirilir. Karar, tesisatın hacmine ve cihazın modülasyon aralığına bakılarak verilir.

## Bakımda dikkat edilecekler

Tankın yalıtımı sağlam olmalı, üst noktasından havası alınabilmeli ve altında biriken tortu boşaltılabilmelidir. Tank da tesisatın bir parçası olduğu için tesisat suyunun kalitesi ve basıncı ona göre kontrol edilir.`,
  }),

  T('U değeri', 'u-degeri', {
    en: 'U-value (thermal transmittance)',
    def: 'Bir duvar, pencere veya çatının metrekaresinden, iç ve dış arasında 1 derece fark varken geçen ısı miktarı (W/m²K). Düşük olması daha iyi yalıtım demektir.',
    desc: 'U değeri nedir, W/m²K ne demek? Duvar, pencere ve çatının ısı geçirgenliği, yalıtımla değişimi; kombi kapasitesine ve ısı kaybına etkisi.',
    related: ['enerji-verimliligi/isi-kayiplari-nereden-olur', 'enerji-verimliligi/kombi-kapasitesi-nasil-secilir', 'teknik-sozluk/isi-koprusu', 'kombi-soru-cevap/mantolamadan-sonra-kombi-ayari-degismeli-mi'],
    body: `## Basit tanım

U değeri, bir yapı elemanının ısıyı ne kadar kolay geçirdiğini gösterir. Birimi **W/m²K**’dir: 1 m² yüzeyden, iç ve dış sıcaklık arasında 1 °C fark varken geçen ısının watt cinsinden değeridir.

U değeri ne kadar **küçükse**, eleman o kadar iyi yalıtılmıştır.

## Bir örnekle

Bir duvarın U değeri 1,0 W/m²K olsun. İçerisi 21 °C, dışarısı −4 °C ise sıcaklık farkı 25 °C’dir. Bu duvarın her metrekaresinden yaklaşık 1,0 × 25 = 25 watt ısı kaybolur. Aynı duvar yalıtılıp U değeri 0,4’e düşerse kayıp metrekare başına yaklaşık 10 watt’a iner.

## Hangi elemanlar ne kadar ısı geçirir?

Değerler malzemeye, kalınlığa ve uygulamaya göre değişir. Genel eğilim şöyledir:

- **Tek camlı eski pencereler** en çok ısı kaybettiren elemanlardandır.
- **Çift camlı ve ısı kontrol kaplamalı camlar** pencere kaybını belirgin şekilde azaltır.
- **Yalıtımsız betonarme kolon ve kirişler** tuğla duvardan daha fazla ısı geçirir.
- **Yalıtımlı (mantolu) duvarlar ve çatılar** en düşük değerlere sahiptir.

Türkiye’de binaların ısı yalıtım hesapları **TS 825** standardına göre yapılır. Standart, iklim bölgesine göre izin verilen en yüksek U değerlerini belirler.

## Kombiyle ilişkisi

- Evin ısı kaybı; her elemanın U değeri, alanı ve iç-dış sıcaklık farkı çarpılarak hesaplanır. **Kombi kapasitesi ve petek boyutu** bu hesaba dayanır.
- Mantolama ve pencere değişikliği U değerlerini düşürür. Ev daha az ısı ister, kombi daha uzun süre düşük güçte çalışabilir.
- Aynı kombi ve aynı ayarlarla iki evin faturası çok farklıysa, fark büyük ölçüde binaların U değerlerinden ve hava sızıntılarından kaynaklanır.`,
  }),

  T('Isı köprüsü', 'isi-koprusu', {
    en: 'thermal bridge',
    def: 'Yapı kabuğunda yalıtımın kesildiği veya zayıfladığı, ısının çevresine göre daha kolay kaçtığı bölge; kolon, kiriş, balkon döşemesi ve pencere kenarları gibi.',
    desc: 'Isı köprüsü nedir? Kolon, kiriş, balkon ve pencere kenarlarında ısı kaçağı, köşelerde küf ve terleme; petek yerleşimine ve kombi tüketimine etkisi.',
    related: ['enerji-verimliligi/isi-kayiplari-nereden-olur', 'teknik-sozluk/u-degeri', 'kombi-soru-cevap/kullanilmayan-odanin-petegi-kapatilmali-mi', 'enerji-verimliligi/kombi-dogal-gaz-tuketimi-nasil-azaltilir'],
    body: `## Nerelerde oluşur?

- **Betonarme kolon ve kirişler:** Tuğla duvar yalıtımlı olsa bile beton elemanlar ısıyı daha kolay iletir.
- **Balkon döşemeleri:** İçerideki döşeme dışarıya kesintisiz uzandığı için soğuğu içeri taşır.
- **Pencere ve kapı kenarları:** Doğrama ile duvarın birleştiği yerler, lento ve denizlik altları.
- **Duvar-tavan ve duvar-döşeme köşeleri:** Özellikle çatı katı ve zemin kat dairelerinde.
- **Panjur kutuları ve petek nişleri:** Duvarın inceldiği yerler.

## Nasıl anlaşılır?

Isı köprüsü olan bölgenin iç yüzeyi odanın geri kalanından daha soğuktur. Bu yüzden:

- kışın köşelerde ve tavan birleşimlerinde **terleme, kararma ve küf** görülür,
- elle dokunulduğunda duvarın belirli bir hattı belirgin şekilde soğuk hissedilir,
- termal kamerayla bakıldığında soğuk çizgiler halinde görünür.

Küf, yüzey sıcaklığı odadaki havanın yoğuşma sıcaklığının altına indiğinde başlar. Yani sorun yalnızca nem değil, soğuk yüzeydir.

## Isıtma açısından önemi

- Isı köprüleri evin ısı kaybını artırır; kombi aynı konfor için daha fazla gaz yakar.
- Köprü olan duvarın önüne konan eşyalar havanın dolaşımını keser ve küf riskini büyütür.
- Odayı çok düşük sıcaklıkta tutmak soğuk köşelerde yoğuşmayı artırabilir. Kullanılmayan odaların tamamen soğutulmaması bu yüzden önerilir.

## Ne yapılabilir?

Kalıcı çözüm, yalıtımın kesintisiz uygulanmasıdır: dış cephe mantolamasında kolon-kiriş hizalarının da kaplanması, balkon döşemelerinin alttan ve üstten yalıtılması, pencere değişiminde doğrama birleşimlerinin doğru yapılması. Kısa vadede düzenli havalandırma, mobilyaları dış duvardan biraz uzak tutmak ve odaları dengeli ısıtmak belirtileri azaltır.`,
  }),

  T('Pompa basma yüksekliği', 'pompa-basma-yuksekligi', {
    en: 'pump head',
    def: 'Pompanın suya kazandırabildiği basıncın metre su sütunu (mSS) cinsinden ifadesi; tesisattaki boru ve petek dirençlerini yenme gücünü gösterir.',
    desc: 'Pompa basma yüksekliği nedir? Metre su sütunu, pompa eğrisi, kademe ve değişken devir; bina yüksekliğiyle karıştırılan bu değerin kombideki anlamı.',
    parts: ['sirkulasyon-pompasi'],
    faults: ['kombi-pompa-sesi', 'kombi-peteklerin-tamamini-isitmiyor'],
    related: ['kombi-nasil-calisir/pompanin-calisma-prensibi', 'teknik-sozluk/debi', 'teknik-sozluk/kavitasyon', 'teknik-sozluk/on-basinc'],
    body: `## Metre su sütunu ne demek?

Basma yüksekliği, pompanın suyu açık bir boruda kaç metre yukarı itebileceği şeklinde tanımlanır ve **mSS** (metre su sütunu) ile gösterilir. Yaklaşık olarak 10 mSS, 1 bar basınç farkına karşılık gelir.

## Bina yüksekliğiyle ilgisi yok

Sık yapılan bir yanlış, kombi pompasının suyu üst kattaki peteğe “çıkardığını” düşünmektir. Kalorifer tesisatı **kapalı bir devredir**: yukarı çıkan suyun ağırlığı, aşağı inen suyun ağırlığıyla dengelenir. Pompanın yendiği şey yükseklik değil, suyun borulardan, dirseklerden, vanalardan ve peteklerden geçerken karşılaştığı **sürtünme direncidir**.

Binanın yüksekliği ise tesisatın **dolum basıncını** belirler. Bu da manometrede okunan değer ve genleşme tankının ön basıncıyla ilgilidir.

## Pompa eğrisi

Her pompanın bir **eğrisi** vardır: debi arttıkça basma yüksekliği düşer. Tesisatın da bir direnç eğrisi vardır. Pompa, bu iki eğrinin kesiştiği noktada çalışır. Tesisat kirlenip daraldıkça direnç artar, debi düşer ve uzak petekler ısınmaz.

## Kademe ve değişken devir

- **Kademeli pompalar:** Eski kombilerde genellikle üç hız kademesi bulunur. Kademe büyüdükçe basma yüksekliği ve debi artar.
- **Değişken devirli pompalar:** Yeni kombilerde kart, pompa hızını ihtiyaca göre sürekli ayarlar. Bazı modellerde sabit basınç veya oransal basınç modu servis menüsünden seçilir.

## Ne zaman önemlidir?

- Uzak peteklerin ısınmadığı büyük dairelerde ve dubleks evlerde,
- yerden ısıtma gibi uzun borulu devrelerde,
- tesisat değiştirildiğinde veya petek eklendiğinde.

Pompa kademesini yükseltmek her sorunu çözmez; fazla debi gürültüye ve dönüş suyunun ısınmasına yol açabilir. Önce tesisatın temizliği, havası ve balansı kontrol edilmelidir.`,
  }),

  T('Hava ayırıcı', 'hava-ayirici', {
    en: 'air separator (micro-bubble)',
    def: 'Tesisat suyunun içindeki çok küçük hava kabarcıklarını yakalayıp üstündeki purjörden dışarı atan, genellikle gidiş hattına takılan parça.',
    desc: 'Hava ayırıcı (mikro kabarcık ayırıcı) nedir? Sudaki çözünmüş havanın ayrılması, otomatik purjörden farkı, takıldığı yer ve sürekli hava yapan tesisatlar.',
    parts: ['otomatik-hava-purjoru', 'sirkulasyon-pompasi'],
    faults: ['kombi-ses-yapiyor', 'kombi-pompa-sesi'],
    related: ['petek-ve-kalorifer-tesisati/tesisatta-hava-nasil-olusur', 'petek-ve-kalorifer-tesisati/peteklerde-hava-nasil-olusur', 'teknik-sozluk/hidrolik-ayirici', 'teknik-sozluk/korozyon'],
    body: `## Su neden hava yapar?

Musluk suyunda çözünmüş halde hava bulunur. Su ısındıkça bu havanın bir bölümü çözünmüş halden çıkar ve **mikro kabarcıklara** dönüşür. Kombinin eşanjörü tesisattaki en sıcak nokta olduğu için kabarcıklar en çok burada oluşur. Ardından suyla birlikte dolaşır ve suyun yavaşladığı yerlerde, yani peteklerin üst kısımlarında birikir.

## Hava ayırıcı ne yapar?

Ayırıcının gövdesinde suyun içinden geçtiği **tel örgü veya özel bir dolgu elemanı** bulunur. Küçük kabarcıklar bu yüzeylere tutunur, birleşip büyür ve yükselerek üstteki hava odasında toplanır. Buradaki şamandıralı purjör havayı dışarı atar.

## Purjörden farkı

- **Otomatik purjör:** Bir noktada birikmiş havayı dışarı atar. Kabarcıklar zaten oraya ulaşmışsa işe yarar.
- **Hava ayırıcı:** Suyun içinde dolaşan mikro kabarcıkları aktif olarak yakalar. Böylece hava peteklere ulaşmadan tutulur.

Kombinin içinde, pompanın üzerinde bir otomatik purjör bulunur. Ayrı bir hava ayırıcı ise tesisata dışarıdan eklenir.

## Ne zaman faydalı olur?

- Peteklerden sık sık hava alınması gerekiyorsa,
- pompadan veya eşanjörden şırıltı ya da kaynama sesi geliyorsa,
- tesisat büyük, çok katlı veya yerden ısıtmalıysa.

Ayırıcı genellikle kombi çıkışındaki **gidiş hattına**, suyun en sıcak olduğu yere takılır.

## Önce nedeni bulun

Sürekli hava yapan bir tesisatta hava ayırıcı belirtiyi azaltır ama nedeni ortadan kaldırmaz. Sık sık su eklenmesi, küçük sızıntılar, oksijen geçiren borular veya korozyon kaynaklı gaz oluşumu ayrıca araştırılmalıdır.`,
  }),

  T('pH değeri (tesisat suyu)', 'ph-degeri', {
    en: 'pH value',
    def: 'Suyun asidik veya bazik olduğunu gösteren 0–14 arası ölçü; kalorifer suyunda metallerin aşınmasını doğrudan etkiler.',
    desc: 'Kalorifer suyunun pH değeri neden önemli? Asidik ve bazik su, alüminyum eşanjörlü kombiler, inhibitörün etkisi ve pH ölçümünün yapılışı.',
    parts: ['ana-esanjor', 'tesisat-filtresi'],
    related: ['teknik-sozluk/korozyon', 'teknik-sozluk/inhibitor', 'teknik-sozluk/su-sertligi', 'petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir'],
    body: `## pH ölçeği

- **pH 7:** Nötr.
- **7’nin altı:** Asidik. Değer düştükçe su metalleri daha hızlı aşındırır.
- **7’nin üstü:** Bazik (alkali).

Ölçek logaritmiktir: pH 6, pH 7’ye göre on kat daha asidiktir.

## Kalorifer suyunda neden önemlidir?

Kapalı tesisatta aynı su yıllarca dolaşır. Bu suyun pH değeri:

- **çelik petek ve borular** için hafif bazik olduğunda aşınmayı yavaşlatır,
- **alüminyum eşanjörler** için çok yüksek olmamalıdır, çünkü alüminyum yüksek pH’ta da aşınır.

Bu yüzden özellikle alüminyum veya alüminyum-silisyum eşanjörlü yoğuşmalı kombilerde üreticiler tesisat suyu için belirli bir pH aralığı verir. Aralık markaya ve eşanjör malzemesine göre değişir; doğru değer cihazın kurulum kılavuzunda yazar. Avrupa’da bu konuda sık başvurulan kaynak, Alman **VDI 2035** rehberidir.

## pH neden değişir?

- Yeni doldurulan tesisatta su kısa sürede metallerle tepkimeye girer ve pH kendiliğinden değişir.
- Kimyasal temizleyici yanlış dozda kullanılıp iyi durulanmamış olabilir.
- Tesisata sürekli taze su giriyor olabilir.
- Farklı metaller aynı devrede bulunuyor olabilir.

## Nasıl ölçülür ve düzeltilir?

pH, tesisattan alınan su örneğinde test şeridi veya dijital pH ölçerle ölçülür. Petek temizliğinden sonra ve yeni dolumdan birkaç hafta sonra bakmak anlamlıdır. Uygun bir **inhibitör**, hem pH’ı dengede tutmaya hem de metal yüzeylerde koruyucu bir tabaka oluşturmaya yardımcı olur. Kimyasal seçilirken eşanjör malzemesine uygun olup olmadığına bakılmalıdır.`,
  }),

  T('Korozyon', 'korozyon', {
    en: 'corrosion',
    def: 'Metallerin su ve oksijenle tepkimeye girerek aşınması; kalorifer tesisatında çamur, delinme ve sık hava yapmanın başlıca nedenlerinden biri.',
    desc: 'Kalorifer tesisatında korozyon nedir? Oksijen girişi, galvanik korozyon, siyah çamur ve petek delinmesi; belirtileri ve korozyonu yavaşlatmanın yolları.',
    parts: ['ana-esanjor', 'sirkulasyon-pompasi', 'tesisat-filtresi'],
    faults: ['kombi-su-eksiltiyor', 'kombi-peteklerin-tamamini-isitmiyor'],
    related: ['teknik-sozluk/camur-magnetit', 'teknik-sozluk/inhibitor', 'teknik-sozluk/oksijen-difuzyonu', 'teknik-sozluk/ph-degeri', 'petek-ve-kalorifer-tesisati/tesisat-suyu-neden-kirlenir'],
    body: `## Kapalı tesisatta korozyon nasıl olur?

Kalorifer tesisatı kapalı bir devre olduğu için içindeki oksijen ilk dolumdan kısa süre sonra tükenir ve korozyon yavaşlar. Sorun, devreye **sürekli yeni oksijen girmesiyle** başlar:

- tesisata sık sık taze su eklenmesi (küçük kaçaklar, emniyet ventilinden su atılması),
- oksijen geçiren eski tip plastik borular,
- tesisatın bazı noktalarının eksi basınca düşüp contalardan hava çekmesi.

## Siyah çamur (magnetit)

Oksijenin az olduğu ortamda çelik petekler yavaşça aşınır ve siyah, ince, mıknatısa yapışan bir çamur oluşur. Bu çamur peteklerin alt kısmında birikir, eşanjörün dar kanallarını tıkar ve pompayı zorlar.

## Galvanik korozyon

Farklı metaller (örneğin bakır boru, çelik petek ve alüminyum eşanjör) aynı suyla temas ettiğinde küçük bir pil gibi davranır. Daha “aktif” olan metal, diğerinin yerine aşınır. Bu yüzden karışık metalli tesisatlarda su kalitesi ve inhibitör daha da önemlidir.

## Belirtiler

- Peteklerden alınan suyun siyah veya kahverengi olması,
- peteklerin alt kısımlarının soğuk kalması,
- sık sık hava alma ihtiyacı (korozyon sırasında gaz da oluşabilir),
- peteklerde iğne deliği gibi küçük sızıntılar,
- eşanjör tıkanmasına bağlı kaynama sesi ve aşırı ısınma.

## Korozyonu yavaşlatmak

1. Tesisattaki kaçakları gidermek, sık su eklemeyi önlemek.
2. Kirlenen tesisatı basınçlı hava ve suyla temizletip temiz suyla doldurmak.
3. Dönüş hattına çamur ayırıcı veya mıknatıslı filtre takmak.
4. Tesisat suyunun pH değerini ve inhibitör seviyesini belirli aralıklarla kontrol ettirmek.`,
  }),

  T('Oksijen difüzyonu', 'oksijen-difuzyonu', {
    en: 'oxygen diffusion',
    def: 'Havadaki oksijenin bazı plastik boruların duvarından geçerek kalorifer suyuna karışması; tesisatta korozyon ve çamurun gizli nedenlerinden biri.',
    desc: 'Oksijen difüzyonu nedir? Oksijen bariyersiz plastik borular, yerden ısıtmada çamur sorunu, EVOH bariyerli boru ve tesisatı korumanın yolları.',
    parts: ['tesisat-filtresi', 'ana-esanjor'],
    related: ['teknik-sozluk/korozyon', 'teknik-sozluk/yerden-isitma', 'teknik-sozluk/boru-tipleri', 'teknik-sozluk/camur-magnetit'],
    body: `## Boru sağlam olsa bile

Metal borular oksijen geçirmez. Bazı plastik borular ise gözle görülmeyecek kadar az da olsa oksijeni duvarlarından geçirir. Borunun dışındaki havada oksijen, içindeki suda olduğundan çok daha fazladır; bu fark yüzünden oksijen dışarıdan içeriye doğru yavaş ama sürekli süzülür. Tesisat hiç sızdırmasa bile suya her gün bir miktar oksijen girer.

## Neden önemlidir?

Kalorifer suyuna giren oksijen; çelik petek, pompa gövdesi ve eşanjör gibi metal parçalarda korozyonu besler. Sonuç:

- siyah çamur (magnetit) birikmesi,
- eşanjörün ve dar kanalların tıkanması,
- pompanın zorlanması ve sık arıza.

Sorun özellikle **eski yerden ısıtma** tesisatlarında belirgindir. Döşemenin içindeki yüzlerce metre boru, suyla temas eden çok büyük bir yüzey oluşturur.

## Oksijen bariyerli borular

Günümüzde ısıtma tesisatında kullanılan PEX ve PE-RT borular genellikle **EVOH** gibi bir oksijen bariyer katmanıyla üretilir. Alüminyum ara katmanlı çok katmanlı borular da oksijen geçirmez. Borunun üzerindeki baskıda oksijen bariyeri bilgisi yer alır.

## Bariyersiz tesisat varsa ne yapılır?

Döşemenin altındaki boruyu değiştirmek çoğu zaman pratik değildir. Bu durumda:

- yerden ısıtma devresi bir **plakalı eşanjörle** kombi devresinden ayrılabilir; böylece oksijenli su kombiye ulaşmaz,
- tesisata uygun bir **korozyon inhibitörü** eklenir ve düzeyi düzenli kontrol edilir,
- dönüş hattına çamur ayırıcı veya mıknatıslı filtre takılır.

Hangi çözümün uygun olduğu; tesisatın yaşına, boru türüne ve kombinin eşanjör malzemesine göre belirlenir.`,
  }),

  T('Kalorifer borusu tipleri', 'boru-tipleri', {
    en: 'heating pipe types',
    def: 'Kalorifer ve sıcak su tesisatında kullanılan boru malzemeleri: siyah çelik, bakır, PPR, PEX/PE-RT ve çok katmanlı borular.',
    desc: 'Kalorifer tesisatında hangi borular kullanılır? Siyah çelik, bakır, PPR, PEX ve çok katmanlı boruların farkları, ısıl genleşme ve oksijen bariyeri.',
    related: ['petek-ve-kalorifer-tesisati/kalorifer-tesisati-nasil-calisir', 'teknik-sozluk/oksijen-difuzyonu', 'teknik-sozluk/rakor', 'teknik-sozluk/boru-izolasyonu'],
    body: `## Siyah çelik boru

Eski binaların kalorifer tesisatlarında en sık görülen borudur. Dayanıklıdır, ancak iç yüzeyi zamanla paslanır ve tesisattaki çamurun kaynaklarından biri olabilir. Dişli veya kaynaklı bağlantılarla birleştirilir.

## Bakır boru

Isıya dayanıklı, ince cidarlı ve uzun ömürlüdür. Kombi bağlantılarında, kolektör hatlarında ve sıcak su tesisatında kullanılır. Lehimli veya pres bağlantılarla birleştirilir. Çelik ve alüminyumla aynı devrede bulunduğunda su kalitesine dikkat edilmelidir.

## PPR (polipropilen) boru

Kaynak makinesiyle ısıtılarak birleştirilir; hızlı ve ekonomik olduğu için konutlarda yaygındır. Sıcak suda ısıl genleşmesi yüksektir. Bu yüzden kalorifer hatlarında genellikle **cam elyaf veya alüminyum takviyeli** PPR borular tercih edilir. Takviyesiz boru uzun hatlarda sarkma ve eğilme yapabilir.

## PEX ve PE-RT boru

Esnek plastik borulardır; kolektörlü sistemlerde ve yerden ısıtmada kullanılır. Rulo halinde geldiği için ek yeri az olur. Isıtma tesisatında **oksijen bariyerli** olanları tercih edilmelidir.

## Çok katmanlı (kompozit) boru

İç ve dış katmanı plastik, ortası alüminyum olan borudur. Şeklini korur, genleşmesi azdır ve oksijen geçirmez. Pres veya sıkıştırma rakorlarıyla birleştirilir.

## Kombi açısından neden önemli?

- **Bağlantılar:** Kombinin altındaki rakorlar ve geçiş parçaları boru tipine uygun olmalıdır. Farklı malzemelerin birleştiği yerlerde sızıntı riski artar.
- **Genleşme:** Sıcak suyla uzayan borular, sabitlenme biçimine göre tıkırtı ve çıtırtı yapabilir.
- **Su kalitesi:** Boru malzemesi, tesisattaki çamur ve korozyon davranışını etkiler.

Tesisatın hangi borularla yapıldığını bilmek, petek temizliği yöntemini seçerken ve olası sızıntılarda doğru müdahale için de işe yarar.`,
  }),

  T('Boru izolasyonu', 'boru-izolasyonu', {
    en: 'pipe insulation',
    def: 'Kalorifer ve sıcak su borularının ısı kaybını azaltmak, soğuk hatların donmasını ve terlemesini önlemek için yalıtım malzemesiyle kaplanması.',
    desc: 'Kalorifer ve sıcak su borularında izolasyon neden önemli? Isı kaybı, donma, terleme, balkon ve çatı arasındaki borular, malzeme seçimi ve UV koruması.',
    faults: ['kombi-donma-korumasina-geciyor', 'kombi-gec-isitiyor'],
    related: ['kombi-kullanimi/kombi-donmaya-karsi-nasil-korunur', 'enerji-verimliligi/isi-kayiplari-nereden-olur', 'kombi-soru-cevap/sicak-su-musluga-neden-gec-gelir', 'teknik-sozluk/boru-tipleri'],
    body: `## Hangi borular yalıtılmalı?

- **Isıtılmayan alanlardan geçen kalorifer boruları:** Bodrum, çatı arası, merdiven boşluğu ve açık balkonlar. Bu borulardaki ısı, evi ısıtmadan kaybolur.
- **Sıcak su boruları:** Uzun hatlarda yalıtım, suyun musluğa daha sıcak ve daha çabuk ulaşmasına yardımcı olur.
- **Balkondaki kombinin altındaki borular:** Soğuk su girişi, kalorifer gidiş-dönüşü ve yoğuşma tahliye hortumu dondan korunmalıdır.
- **Soğuk su boruları:** Yazın terleyip damlamaması için.

Isıtılan odaların içinden geçen kalorifer borularını yalıtmak genellikle gerekmez; bu borulardan çıkan ısı zaten odayı ısıtır.

## Malzemeler

- **Elastomerik kauçuk köpük:** Esnek ve nem geçirmezdir; hem sıcak hem soğuk hatlarda kullanılır.
- **Polietilen köpük:** Ekonomiktir, iç mekânda yaygındır.
- **Taş yünü kabuklar:** Yüksek sıcaklık ve yangın dayanımı gereken yerlerde kullanılır.

Malzemenin kalınlığı, borunun çapına ve bulunduğu ortama göre seçilir. Dış ortamdaki yalıtım **güneş ışığına** karşı korunmalıdır; aksi halde kısa sürede ufalanır. Bunun için kaplama, bant veya boya kullanılabilir.

## Donmaya karşı yeterli mi?

Yalıtım donmayı **geciktirir** ama tek başına önlemez. Su uzun süre hareketsiz kalırsa yalıtımlı boru da donabilir. Kombinin donma koruması ise ancak kombi elektrik ve gaz alıyorsa çalışır. Çok soğuk yerlerde, kombiden uzak açık hatlar için ısıtıcı kablolar da kullanılır.

## Uygulamada dikkat

- Ek yerleri, vanalar ve dirsekler açıkta bırakılmamalıdır; donma çoğunlukla bu noktalardan başlar.
- Yalıtım, emniyet ventili ve doldurma musluğu gibi kullanılan parçalara erişimi kapatmamalıdır.
- Kombinin hava girişi ve baca bağlantıları yalıtım malzemesiyle örtülmemelidir.`,
  }),
];
