// Kombi çalışma sistemi — süreç ve sistem odaklı anlatımlar. Parça ayrıntıları parça sayfalarındadır.
// highlight / mode: kesit şemasında vurgulanacak parçalar veya canlandırılacak devre.

export const workings = [
  {
    slug: 'kombinin-temel-calisma-prensibi',
    title: 'Kombinin temel çalışma prensibi',
    desc: 'Kombi nasıl çalışır? Doğal gazın yakılmasından ısının peteklere ve musluğa ulaşmasına kadar duvar tipi kombinin temel çalışma prensibi, şemalı ve adım adım.',
    modes: ['isitma', 'sicak-su'],
    mode: 'isitma',
    parts: ['bruler', 'ana-esanjor', 'sirkulasyon-pompasi', 'uc-yollu-vana', 'plakali-esanjor', 'elektronik-ana-kart'],
    related: ['kombi-nasil-calisir/kombinin-kalorifer-modunda-calismasi', 'kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi', 'kombi-nasil-calisir/kombinin-guvenlik-sistemleri', 'kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi'],
    body: `## Kombi ne yapar?

“Kombi”, **kombine (birleşik) cihaz** anlamına gelir: aynı cihaz hem evi ısıtır hem de musluğa sıcak su verir. Bunu, doğal gazı yakarak elde ettiği ısıyı iki ayrı su devresine aktararak yapar:

- **Kalorifer (ısıtma) devresi:** Kombi ile petekler arasında dolaşan, kapalı ve hep aynı kalan su.
- **Sıcak kullanım suyu devresi:** Şebekeden gelen, kombide anlık ısıtılıp musluğa giden su.

İki devrenin suyu birbirine karışmaz; ısı, plakalı eşanjör adı verilen bir ısı değiştirici üzerinden aktarılır.

## Adım adım çalışma

1. **Talep:** Oda termostatı “ısıt” der ya da bir sıcak su musluğu açılır.
2. **Güvenlik kontrolleri:** Kart; su basıncını, sensörleri ve fanın çalıştığını doğrular.
3. **Ateşleme:** Gaz valfi açılır, ateşleme elektrodu kıvılcım çakar, brülör yanar; iyonizasyon elektrodu alevi doğrular.
4. **Isı aktarımı:** Yanma gazları ana eşanjörden geçerken içindeki suyu ısıtır.
5. **Yönlendirme:** Üç yollu vana sıcak suyu ya peteklere ya da plakalı eşanjöre gönderir; pompa suyu dolaştırır.
6. **Ayar ve modülasyon:** Kart, NTC sensörlerinden okuduğu sıcaklığa göre gaz miktarını sürekli ayarlar.
7. **Durma:** İstenen sıcaklığa ulaşılınca brülör söner; pompa bir süre daha çalışarak ısıyı tesisata aktarır.

## Kombinin “beyni” ve “kalbi”

Elektronik ana kart bütün bu adımları yöneten **beyin**, sirkülasyon pompası ise suyu dolaştıran **kalptir**. Kart, her adımda bir güvenlik koşulunu kontrol eder; koşul sağlanmazsa çalışmayı durdurur ve bir hata kodu gösterir.

> [!bilgi] Şemadaki turuncu çizgiler ısınmış suyu, mavi çizgiler dönüş ve şebeke suyunu, sarı kesikli çizgi gaz hattını gösterir. Çizim genel bir duvar tipi kombiyi temsil eder; parçaların yerleşimi modele göre değişir.

## Konvansiyonel ve yoğuşmalı kombi

Temel çalışma iki tipte de aynıdır. Yoğuşmalı kombiler ayrıca baca gazındaki su buharını yoğuşturarak ek ısı kazanır; bu nedenle bir yoğuşma gideri ve sifon bulunur. Ayrıntılar için [yoğuşmalı kombinin çalışma prensibi](/kombi-teknik-bilgi-merkezi/kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi/) sayfasına bakabilirsiniz.`,
    faq: [
      ['Kombi sıcak suyu depolar mı?', 'Hayır. Standart kombiler sıcak suyu anlık olarak ısıtır; depolu (boylerli) sistemlerde ise ayrı bir sıcak su deposu bulunur.'],
      ['Kombi kalorifer ve sıcak suyu aynı anda verebilir mi?', 'Kombilerde sıcak su önceliklidir. Musluk açıkken kombi ısıtmayı kısa süreliğine bırakıp sıcak suya yönelir; musluk kapanınca ısıtmaya döner.'],
    ],
  },
  {
    slug: 'kombinin-kalorifer-modunda-calismasi',
    title: 'Kombinin kalorifer modunda çalışması',
    desc: 'Kombi kalorifer (ısıtma) modunda nasıl çalışır? Termostat talebi, kazan suyu sıcaklığı, pompa, üç yollu vana ve son sirkülasyon; animasyonlu devre şeması.',
    mode: 'isitma',
    parts: ['sirkulasyon-pompasi', 'uc-yollu-vana', 'ana-esanjor', 'ntc-sensoru', 'genlesme-tanki'],
    faults: ['kombi-petekleri-isitmiyor', 'kombi-gec-isitiyor'],
    related: ['kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi', 'kombi-kullanimi/petek-sicakligi-nasil-ayarlanir', 'kombi-kullanimi/oda-termostati-nasil-kullanilir'],
    body: `## Isıtma talebi nereden gelir?

Kombi kış modundayken ısıtma talebini iki yoldan alır: **oda termostatından** (bağlıysa) ya da yalnızca kendi **kazan suyu sıcaklık ayarından**. Termostat bağlı değilse kombi, kalorifer suyunu ayarlanan sıcaklıkta tutmak için çalışır; ev ne kadar ısınırsa ısınsın kendini durduramaz. Oda termostatı ise ortam sıcaklığına göre talebi açıp kapatır.

## Isıtma döngüsü

1. Talep gelince pompa çalışmaya başlar ve üç yollu vana **kalorifer** konumunda durur.
2. Güvenlik kontrolleri tamamlanınca brülör yanar.
3. Ana eşanjörde ısınan su (gidiş) peteklere gider, ısısını odalara bırakıp soğuyarak kombiye geri döner (dönüş).
4. Kart, gidiş NTC’sinden okuduğu sıcaklığı ayar değeriyle karşılaştırır ve brülör gücünü (modülasyon) buna göre düşürür veya artırır.
5. Ayar sıcaklığına ulaşıldığında ve ihtiyaç minimum güçten azsa brülör söner; su soğuyunca yeniden yanar.

## Gidiş ve dönüş sıcaklığı

Gidiş ile dönüş arasındaki fark, peteklerin ne kadar ısı verdiğini gösterir. Tipik konvansiyonel sistemlerde bu fark 10–20 °C civarındadır. Fark çok büyükse su yavaş dolaşıyor (pompa, hava, çamur) demektir; kombiler bu durumu bir güvenlik koşulu olarak izler.

## Son sirkülasyon ve bekleme süresi

Brülör söndükten sonra pompa kısa bir süre daha çalışır ve eşanjördeki ısıyı tesisata aktarır; bu hem enerjiyi değerlendirir hem eşanjörü aşırı ısınmadan korur. Birçok kombide ayrıca, brülör söndükten sonra yeniden yanmadan önce kısa bir bekleme süresi uygulanır; bu, sık açma-kapamayı (kısa döngü) azaltır.

> [!bilgi] Isıtma modunda kombi genellikle sıcak su moduna göre daha düşük güçte çalışır. Bu yüzden evin ısınması, bir duşun ısınmasından çok daha uzun sürer.`,
    faq: [
      ['Kalorifer sıcaklığı kaç derece olmalı?', 'Dış sıcaklığa ve tesisata göre değişir. Birçok konvansiyonel sistemde 60–70 °C, yoğuşmalı kombilerde ise yoğuşmayı korumak için mümkün olduğunca düşük (ör. 50–60 °C) değerler tercih edilir.'],
      ['Termostat olmadan kombi nasıl karar verir?', 'Yalnızca kalorifer suyunun sıcaklığına bakar. Oda sıcaklığını bilmediği için ev ısındıktan sonra da çalışmaya devam edebilir.'],
    ],
  },
  {
    slug: 'kombinin-sicak-su-modunda-calismasi',
    title: 'Kombinin sıcak su modunda çalışması',
    desc: 'Kombi sıcak su modunda nasıl çalışır? Akış algılama, sıcak su önceliği, plakalı eşanjör ve debiye göre güç ayarı; animasyonlu sıcak su devresi şeması.',
    mode: 'sicak-su',
    parts: ['akis-turbini', 'debi-sensoru', 'uc-yollu-vana', 'plakali-esanjor', 'ntc-sensoru'],
    faults: ['kombi-sicak-su-vermiyor', 'kombi-sicak-su-dalgali'],
    related: ['kombi-nasil-calisir/uc-yollu-vananin-calisma-prensibi', 'kombi-kullanimi/kombi-sicak-su-ayari-nasil-yapilir', 'kombi-arizalari/kombi-sicak-suya-gecmiyor'],
    body: `## Sıcak su nasıl başlar?

Musluk açıldığında şebeke suyu kombiye girer. Akış türbini döner, debi sensörü (veya akış anahtarı) bunu karta bildirir. Kart, ısıtma yapıyor olsa bile sıcak suya **öncelik** verir: üç yollu vana sıcak su konumuna geçer ve brülör yanar ya da gücünü artırır.

## Isı nasıl aktarılır?

Ana eşanjörde ısınan kalorifer suyu bu kez peteklere değil **plakalı eşanjöre** gider. Plakalı eşanjörün bir tarafında bu sıcak su, diğer tarafında şebeke suyu akar; ısı ince paslanmaz çelik plakalar üzerinden aktarılır ve musluğa sıcak su ulaşır. Kalorifer suyu eşanjörden çıkıp pompaya, oradan yeniden ana eşanjöre döner.

## Sıcaklık nasıl sabit tutulur?

Sıcak su çıkışındaki NTC sensörü sıcaklığı ölçer; kart, ölçülen değeri ayar sıcaklığıyla karşılaştırarak brülör gücünü sürekli değiştirir. Debi arttıkça (musluk daha fazla açılınca) daha fazla güç gerekir. Kombinin en yüksek gücü yetmezse su ayarın altında kalır; en düşük gücü bile fazla gelirse (çok az açık musluk) kombi açılıp kapanarak dalgalanma yapabilir.

> [!bilgi] Kombinin ne kadar sıcak su verebileceği gücüne bağlıdır. Örneğin 24 kW sınıfında bir kombinin sıcak su kapasitesi, şebeke suyunun sıcaklığına göre değişir; kış aylarında şebeke suyu daha soğuk olduğundan aynı kombi daha az debide sıcak su verir.

## Musluk kapanınca

Akış durunca kart sıcak su talebini sonlandırır. Isıtma talebi varsa üç yollu vana kalorifer konumuna döner; yoksa brülör söner ve pompa kısa bir son sirkülasyon yapar.`,
    faq: [
      ['Sıcak su neden birkaç saniye geç gelir?', 'Kombinin akışı algılaması, ateşleme yapması ve plakalı eşanjörün ısınması birkaç saniye sürer; buna boruda bekleyen soğuk suyun boşalma süresi eklenir.'],
      ['Aynı anda iki muslukta sıcak su kullanılabilir mi?', 'Kombinin gücü yeterliyse evet; ancak toplam debi arttıkça su sıcaklığı düşebilir.'],
    ],
  },
  {
    slug: 'yanma-sisteminin-calisma-prensibi',
    title: 'Yanma sisteminin çalışma prensibi',
    desc: 'Kombide yanma nasıl olur? Doğal gaz ve hava karışımı, brülör, kapalı yanma odası, yanma ürünleri ve iyi yanmanın koşulları. Kombi yanma sistemi anlatımı.',
    highlight: ['yanma'],
    parts: ['bruler', 'gaz-valfi', 'fan-motoru', 'gaz-dagitim-sistemi', 'baca-sistemi'],
    faults: ['kombi-alevi-kesiyor', 'kombi-atesleme-yapmiyor'],
    related: ['kombi-nasil-calisir/gaz-ve-hava-sisteminin-gorevi', 'kombi-nasil-calisir/kombinin-alev-olusturma-sureci', 'kombi-nasil-calisir/kombinin-baca-ve-atik-gaz-sistemi'],
    body: `## Yanma nedir?

Doğal gazın büyük bölümü metandır. Metan, havadaki oksijenle birleşerek yanar; sonucunda ısı, karbondioksit ve su buharı açığa çıkar. Kombinin görevi bu kimyasal tepkimeyi **kontrollü, tam ve güvenli** biçimde gerçekleştirmektir.

## Tam yanma için üç koşul

1. **Doğru gaz-hava oranı:** Yeterince hava yoksa yanma eksik kalır ve zehirli karbon monoksit (CO) oluşur; fazla hava ise ısıyı bacadan boşa taşır.
2. **İyi karışım:** Gaz ve hava brülör yüzeyinde homojen karışmalıdır.
3. **Atık gazın engelsiz atılması:** Yanma ürünleri dışarı atılamazsa yanma bozulur.

## Kapalı (hermetik) yanma odası

Günümüz kombilerinin çoğunda yanma odası yaşam alanından tamamen ayrılmıştır. Yanma havası iç içe borulu baca ile **dışarıdan** alınır, atık gaz yine dışarıya atılır. Bu sayede kombi odanın havasını tüketmez ve atık gazın içeri sızma riski azalır. Eski tip “bacalı” (atmosferik) cihazlar ise yanma havasını odadan alır; bu cihazlar için ortamın havalandırılması hayati önemdedir.

## Modülasyon

Kombi her zaman tam güçte yanmaz. Kart; gaz valfi ve (yoğuşmalılarda) fan devrini birlikte ayarlayarak gücü ihtiyaca göre düşürür. Gücün geniş aralıkta ayarlanabilmesi, sık açma-kapamayı azaltır ve verimi artırır.

> [!tehlike] Yanma ayarı (gaz basıncı, CO₂/O₂ değerleri) yalnızca baca gazı analiz cihazıyla ve yetkin personel tarafından yapılır. Sarı ve isli alev, is kokusu, baş ağrısı veya baş dönmesi fark ederseniz kombiyi kapatın, ortamı havalandırın ve servis çağırın.`,
    faq: [
      ['Kombi alevi neden mavidir?', 'Tam yanmada doğal gaz alevi mavidir. Sarı-turuncu alev genellikle eksik yanmayı veya kirlenmeyi gösterir.'],
      ['Karbon monoksit dedektörü gerekli mi?', 'Gazlı cihaz bulunan evlerde karbon monoksit dedektörü kullanılması önerilir; renksiz ve kokusuz olan bu gazı yalnızca dedektör algılar.'],
    ],
  },
  {
    slug: 'gaz-ve-hava-sisteminin-gorevi',
    title: 'Kombide gaz ve hava sisteminin görevi',
    desc: 'Kombide gaz ve hava nasıl ayarlanır? Gaz valfi, fan, venturi karıştırıcı ve hava prosestatının birlikte çalışması; gaz-hava oranının önemi.',
    highlight: ['gaz-valfi', 'gaz-dagitim-sistemi', 'fan-motoru', 'hava-prosestati'],
    parts: ['gaz-valfi', 'fan-motoru', 'hava-prosestati', 'gaz-dagitim-sistemi'],
    related: ['kombi-nasil-calisir/yanma-sisteminin-calisma-prensibi', 'kombi-nasil-calisir/kombinin-baca-ve-atik-gaz-sistemi'],
    body: `## İki besleme hattı

Kombinin yanabilmesi için iki şeyin doğru miktarda ve aynı anda gelmesi gerekir: **gaz** ve **hava**. Gaz, sayaç ve kombi vanası üzerinden gaz valfine gelir; hava ise baca sisteminin dış borusundan fan aracılığıyla çekilir.

## Konvansiyonel hermetik kombilerde

- Fan genellikle **sabit devirde** çalışır ve atık gazı emerek dışarı atar.
- Hava akışının yeterli olduğunu **hava prosestatı** doğrular; doğrulama olmadan gaz valfi açılmaz.
- Gaz miktarı, gaz valfinin modülasyon bobiniyle ayarlanır; gaz, kolektördeki enjektörlerden brülöre püskürtülür.

## Yoğuşmalı (tam ön karışımlı) kombilerde

- Fan **değişken devirlidir**; gaz ve hava fan öncesinde bir **venturi karıştırıcıda** buluşur.
- Fan hızlandıkça daha fazla hava çeker ve venturideki vakum artar; gaz valfi bu vakuma oranlı olarak daha fazla gaz verir. Böylece gaz-hava oranı her güçte yaklaşık sabit kalır.
- Hava akışı çoğunlukla fan devir sinyaliyle doğrulanır.

## Gaz-hava oranı neden önemli?

Oran bozulursa yanma ya eksik kalır (CO artışı, kurumlanma) ya da fazla hava nedeniyle verim düşer ve alev kararsızlaşır. Bu nedenle bakımda baca gazı analizi yapılır ve değerler üreticinin belirttiği aralıkla karşılaştırılır.

> [!tehlike] Gaz valfi ayarlarına, prosestat hortumlarına veya baca bağlantılarına kullanıcı müdahalesi yapılmamalıdır.`,
    faq: [
      ['Kombi havayı odadan mı alır?', 'Hermetik ve yoğuşmalı kombiler havayı baca üzerinden dışarıdan alır. Eski atmosferik (bacalı) cihazlar ise odadan alır.'],
      ['Gaz basıncı düşük olursa ne olur?', 'Alev zayıflar veya tutunamaz; kombi ateşleme ya da alev kopması hatası verebilir. Gaz basıncı ölçümle kontrol edilir.'],
    ],
  },
  {
    slug: 'isi-esanjorunun-calisma-prensibi',
    title: 'Isı eşanjörünün çalışma prensibi',
    desc: 'Kombide ısı eşanjörü nasıl çalışır? Ana eşanjör ile plakalı eşanjörün görev farkı, ısı geçişi, malzemeler ve kireç ile kurumun verime etkisi.',
    highlight: ['ana-esanjor', 'plakali-esanjor'],
    parts: ['ana-esanjor', 'plakali-esanjor'],
    related: ['kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi', 'kombi-bakimi/kombi-bakimi-nasil-yapilir'],
    body: `## Eşanjör ne demektir?

Eşanjör (ısı değiştirici), iki akışkanı birbirine karıştırmadan aralarında ısı aktaran bir yüzeydir. Kombilerde iki eşanjör vardır:

| Eşanjör | Isıyı nereden alır? | Isıyı nereye verir? |
| --- | --- | --- |
| Ana (birincil) eşanjör | Brülördeki yanma gazları | Kalorifer suyu |
| Plakalı (ikincil) eşanjör | Kalorifer suyu | Musluğa giden şebeke suyu |

## Isı geçişini ne belirler?

Aktarılan ısı; iki taraf arasındaki **sıcaklık farkına**, **temas yüzeyine** ve yüzeyin **temizliğine** bağlıdır. Bu yüzden eşanjörler kanatçıklı veya plakalı yapılarak yüzey alanı artırılır. Yüzeyde biriken her ince tabaka bir yalıtkan gibi davranır:

- **Yanma tarafında kurum ve toz** ısının suya geçişini zorlaştırır; ısı bacadan boşa gider.
- **Su tarafında kireç** ısının suya aktarılmasını engeller; eşanjör metalinin sıcaklığı yükselir, su yerel olarak kaynar ve ses yapar.

## Malzeme farkları

Konvansiyonel kombilerde bakır veya alüminyum alaşımlı eşanjörler yaygındır. Yoğuşmalı kombilerde baca gazındaki asidik yoğuşma suyuna dayanıklı **paslanmaz çelik** veya **alüminyum-silisyum** eşanjörler kullanılır. Plakalı eşanjörler genellikle paslanmaz çelik plakaların lehimlenmesiyle üretilir.

> [!bilgi] Tesisata sık su eklemek, her seferinde yeni kireç ve oksijen girişi demektir. Basıncın sık düşmesi bu nedenle yalnızca konfor değil eşanjör ömrü açısından da önemlidir.`,
    faq: [
      ['Kireçlenmiş eşanjör nasıl anlaşılır?', 'Kaynama sesi, aşırı ısınma kilitlenmesi ve ısınma süresinin uzaması tipik belirtilerdir. Kesin değerlendirme serviste yapılır.'],
      ['Plakalı eşanjör hangi suyu ısıtır?', 'Musluğa giden şebeke suyunu. Kalorifer suyu ile şebeke suyu plakalar arasında birbirine karışmadan ısı alışverişi yapar.'],
    ],
  },
  {
    slug: 'sirkulasyon-sisteminin-gorevi',
    title: 'Sirkülasyon sisteminin görevi',
    desc: 'Kalorifer sirkülasyon sistemi nasıl çalışır? Kapalı devre, pompa, gidiş-dönüş, by-pass, hava ve çamurun dolaşıma etkisi. Sirkülasyonun ısınmadaki rolü.',
    highlight: ['kalorifer-devresi'],
    mode: 'isitma',
    parts: ['sirkulasyon-pompasi', 'otomatik-hava-purjoru', 'tesisat-filtresi', 'genlesme-tanki'],
    faults: ['kombi-peteklerin-tamamini-isitmiyor', 'kombi-pompa-sesi'],
    related: ['kombi-nasil-calisir/pompanin-calisma-prensibi', 'petek-ve-kalorifer-tesisati/kalorifer-tesisati-nasil-calisir'],
    body: `## Kapalı devre

Kalorifer tesisatı **kapalı bir devredir**: aynı su yıllarca kombi ile petekler arasında dolaşır. Bu suyun görevi, kombide üretilen ısıyı peteklere taşımaktır. Su ne kadar düzgün dolaşırsa ısı o kadar eşit dağılır.

## Dolaşımın parçaları

- **Pompa:** Suya hareket verir; tesisatın direncini yenecek basınç farkını oluşturur.
- **Gidiş hattı:** Kombiden peteklere giden sıcak su.
- **Dönüş hattı:** Peteklerden soğuyarak kombiye dönen su.
- **By-pass:** Petek vanalarının çoğu kapandığında bile kombinin içinde minimum bir dolaşım sağlayan kısa yol (çoğu kombide dahilidir).
- **Hava purjörleri ve filtre:** Dolaşımı bozan hava ve tortuyu ayırır.
- **Genleşme tankı:** Isınan suyun hacim artışını karşılar, basıncı dengeler.

## Dolaşımı bozan üç düşman

1. **Hava:** Peteklerin üst kısmında birikir, pompada ses yapar, dolaşımı keser.
2. **Çamur (magnetit):** Peteklerin alt kısmında birikir, kesiti daraltır, pompayı ve eşanjörü aşındırır.
3. **Dengesizlik:** Su en kolay yolu seçer; kombiye yakın petekler fazla, uzak petekler az su alır.

> [!guvenli] Peteklerin havasını almak ve ardından kombi basıncını 1–1,5 bara tamamlamak, dolaşım sorunlarında kullanıcının güvenle yapabileceği ilk adımdır.`,
    faq: [
      ['By-pass ne işe yarar?', 'Termostatik vanaların çoğu kapandığında bile kombinin içinden su geçmesini sağlayarak eşanjörün aşırı ısınmasını ve pompanın zorlanmasını önler.'],
      ['Kalorifer suyunun değiştirilmesi gerekir mi?', 'Normalde gerekmez; kapalı devre suyu zamanla oksijenini kaybeder ve daha az korozif olur. Çamurlu tesisatta petek temizliği ile su yenilenir.'],
    ],
  },
  {
    slug: 'elektronik-kontrol-kartinin-calisma-prensibi',
    title: 'Elektronik kontrol kartının çalışma prensibi',
    desc: 'Kombi kartı nasıl çalışır? Girişler (sensörler, termostat), çıkışlar (pompa, fan, vana, gaz valfi), güvenlik zinciri, parametreler ve hata kodlarının üretilmesi.',
    highlight: ['kontrol'],
    parts: ['elektronik-ana-kart', 'sigorta', 'ntc-sensoru', 'su-basinc-sensoru'],
    faults: ['kombi-ekranda-hata-gosteriyor', 'kombi-elektrik-almiyor'],
    related: ['kombi-nasil-calisir/sensorlerin-calisma-sistemi', 'kombi-nasil-calisir/kombinin-guvenlik-sistemleri'],
    body: `## Girişler ve çıkışlar

Kontrol kartını bir karar merkezi gibi düşünebilirsiniz. **Girişlerinden** bilgi toplar, yazılımındaki kurallara göre karar verir ve **çıkışlarıyla** parçaları çalıştırır.

| Girişler | Çıkışlar |
| --- | --- |
| Oda termostatı / kumanda talebi | Sirkülasyon pompası |
| Sıcak su akış sinyali | Fan (ve devri) |
| Gidiş, dönüş, sıcak su NTC’leri | Üç yollu vana motoru |
| Su basıncı sensörü | Ateşleme trafosu |
| Alev (iyonizasyon) sinyali | Gaz valfi bobinleri ve modülasyon |
| Fan devri / hava prosestatı | Ekran ve uyarılar |
| Limit termostatlar | Haberleşme hattı (termostat/kumanda) |

## Güvenlik zinciri

Kart, gaz valfini açmadan önce bir dizi koşulu sırayla kontrol eder: basınç yeterli mi, sensörler mantıklı değer veriyor mu, fan çalışıyor mu, alev sinyali başlangıçta yok mu? Herhangi bir koşul sağlanmazsa çalışma başlamaz. Çalışma sırasında da bu koşullar sürekli izlenir.

## Parametreler

Kartın belleğinde cihaz tipi, maksimum ısıtma gücü, pompa ayarı, bekleme süreleri gibi **parametreler** bulunur. Kart değiştirildiğinde bu değerlerin cihaza uygun şekilde yeniden girilmesi gerekebilir; yanlış parametre, verimsiz veya güvensiz çalışmaya yol açar.

## Hata kodu nasıl oluşur?

Kart, bir koşulun sağlanmadığını belirlediğinde bunu bir koda dönüştürüp ekrana yazar. Kod, kartın gördüğü **belirtiyi** anlatır; asıl nedeni bulmak için ölçüm gerekir.

> [!tehlike] Kart kutusu şebeke gerilimi taşır. Nem, su sızıntısı ve aşırı gerilim kartın en büyük düşmanlarıdır; kartla ilgili tüm işlemler yetkin personel tarafından yapılmalıdır.`,
    faq: [
      ['Kombi kartı neden bozulur?', 'En sık nedenler su sızıntısı veya nem, şebeke dalgalanmaları ve kısa devre yapan bir parçanın kartı zorlamasıdır.'],
      ['Kart değişince ayarlar kaybolur mu?', 'Yeni kart fabrika değerleriyle gelir. Birçok modelde cihaz tipinin ve bazı ayarların servis menüsünden yeniden girilmesi gerekir.'],
    ],
  },
  {
    slug: 'sensorlerin-calisma-sistemi',
    title: 'Kombide sensörlerin çalışma sistemi',
    desc: 'Kombide hangi sensörler vardır ve nasıl çalışır? Sıcaklık, basınç, akış ve alev sensörleri; analog ve dijital sinyaller, güvenlik amaçlı çift kontrol.',
    highlight: ['ntc-sensoru', 'ntc-sicak-su', 'ntc-donus', 'su-basinc-sensoru', 'debi-sensoru', 'iyonizasyon-elektrodu'],
    parts: ['ntc-sensoru', 'sicaklik-sensorleri', 'su-basinc-sensoru', 'debi-sensoru', 'iyonizasyon-elektrodu', 'limit-termostat'],
    related: ['kombi-nasil-calisir/elektronik-kontrol-kartinin-calisma-prensibi', 'kombi-nasil-calisir/kombi-sicakligi-nasil-kontrol-eder'],
    body: `## Kombinin duyu organları

Kart, kombinin içinde ne olduğunu ancak sensörler aracılığıyla “görür”. Sensörler dört grupta toplanabilir:

| Grup | Örnek | Ne ölçer? | Sinyal tipi |
| --- | --- | --- | --- |
| Sıcaklık | NTC sensörleri | Gidiş, dönüş, sıcak su, baca gazı | Direnç (analog) |
| Basınç | Su basınç sensörü / presostat | Tesisat basıncı | Gerilim veya aç-kapa |
| Akış | Debi sensörü, akış anahtarı | Sıcak su çekişi | Darbe veya aç-kapa |
| Alev / hava | İyonizasyon elektrodu, prosestat, fan devri | Alev varlığı, hava akışı | Akım, aç-kapa, darbe |

## Ölçüm ve emniyet ayrımı

Bazı elemanlar **ölçüm** yapar (NTC), bazıları ise belirli bir sınırda **kontak açan emniyet elemanıdır** (limit termostat, atık gaz termostatı). Emniyet elemanları, ölçüm sensörü veya kart hata yapsa bile bağımsız olarak brülörü kesebilecek biçimde tasarlanır.

## Akla yatkınlık kontrolü

Kart sensör değerlerini birbirleriyle karşılaştırır. Örneğin gidiş sıcaklığı dönüşten düşükse, sıcaklık saniyeler içinde anormal hızla yükseliyorsa veya bir sensör “imkânsız” bir değer gösteriyorsa (kopuk veya kısa devre) kart bunu arıza olarak kabul eder. Bu kontroller, birçok hata kodunun kaynağıdır.

## Sensör arızaları nasıl görünür?

- **Kopma veya kısa devre:** Genellikle hemen hata kodu.
- **Değer kayması:** Kod olmadan yanlış davranış (aşırı sıcak su, erken kapanma).
- **Temas kaybı:** Sensör boruya iyi oturmadığında gecikmeli ölçüm ve dalgalanma.`,
    faq: [
      ['Sensör arızası her zaman hata kodu verir mi?', 'Hayır. Kopma ve kısa devre genellikle kod verir; değer kayması ise çoğunlukla yalnızca yanlış çalışma olarak ortaya çıkar.'],
      ['Sensör değerleri nasıl ölçülür?', 'Servis, sensörün direncini veya sinyalini ölçüp üreticinin tablosu ve gerçek sıcaklık/basınçla karşılaştırır.'],
    ],
  },
  {
    slug: 'genlesme-sisteminin-calisma-prensibi',
    title: 'Genleşme sisteminin çalışma prensibi',
    desc: 'Kalorifer tesisatında genleşme neden olur? Suyun ısınınca hacim artışı, membranlı genleşme tankı, ön basınç, emniyet ventili ve basınç dengesi.',
    highlight: ['basinc'],
    parts: ['genlesme-tanki', 'emniyet-ventili', 'manometre', 'doldurma-muslugu'],
    faults: ['kombi-basinc-yukseltiyor', 'kombi-yuksek-basinca-cikiyor'],
    related: ['petek-ve-kalorifer-tesisati/tesisattaki-su-basinci-neden-onemlidir', 'kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali'],
    body: `## Su ısınınca genleşir

Su, ısındıkça hacim kazanır. Örneğin 10 °C’den 80 °C’ye ısınan su yaklaşık **%3** genleşir. 100 litrelik bir kalorifer tesisatında bu, yaklaşık 3 litre ek hacim demektir. Kapalı ve sıkıştırılamayan bir su devresinde bu hacim bir yere gidemezse basınç çok hızlı yükselir.

## Membranlı genleşme tankı

Kombideki genleşme tankı bir membranla ikiye ayrılmıştır: bir tarafta tesisat suyu, diğer tarafta basınçlı hava veya azot. Su genleştikçe membranı iter ve hava tarafını sıkıştırır; basınç yavaş ve kontrollü yükselir. Su soğuyunca hava suyu geri iter.

## Ön basınç ve dolum basıncı

Tankın doğru çalışması iki değerin uyumuna bağlıdır:

- **Ön basınç (tank hava tarafı):** Tesisat tarafı boşken ölçülür; birçok kombide 0,75–1 bar aralığındadır.
- **Soğuk dolum basıncı (manometre):** Genellikle 1–1,5 bar.

Ön basınç düşerse tank, su henüz soğukken membranın büyük kısmını suyla doldurur ve ısınma sırasında genleşmeyi karşılayamaz. Sonuç: basınç 3 bara çıkar ve emniyet ventili su atar.

## Emniyet ventili son korumadır

Genleşme tankı yetersiz kalırsa emniyet ventili (genellikle 3 bar) açılarak tesisatı korur. Ventilin sık açılması, genleşme sisteminde bir sorun olduğunu gösterir.

> [!guvenli] Basıncı soğuk kombide okuyup not etmek ve ısınınca ne kadar yükseldiğine bakmak, genleşme sisteminin sağlığı hakkında fikir verir. 1 barın üzerinde artış kontrol gerektirebilir.`,
    faq: [
      ['Genleşme tankı her kombide var mı?', 'Duvar tipi kombilerin büyük çoğunluğunda dahili bir genleşme tankı bulunur. Büyük tesisatlarda ek harici tank gerekebilir.'],
      ['Isınınca basıncın ne kadar artması normal?', 'Tesisat hacmine bağlı olarak genellikle 0,3–0,7 bar civarı. Artış 1 barı aşıyor ve 2,5 bara yaklaşıyorsa kontrol önerilir.'],
    ],
  },
  {
    slug: 'pompanin-calisma-prensibi',
    title: 'Pompanın çalışma prensibi',
    desc: 'Kombi pompası nasıl çalışır? Santrifüj ıslak rotorlu pompa, debi ve basma yüksekliği, pompa kademeleri, modülasyonlu pompalar ve son sirkülasyon.',
    highlight: ['sirkulasyon-pompasi'],
    parts: ['sirkulasyon-pompasi', 'otomatik-hava-purjoru'],
    faults: ['kombi-pompa-sesi', 'kombi-petekleri-isitmiyor'],
    related: ['kombi-nasil-calisir/sirkulasyon-sisteminin-gorevi', 'petek-ve-kalorifer-tesisati/kombi-pompasinin-gorevi-nedir'],
    body: `## Santrifüj pompa

Kombi pompaları santrifüj tiptedir. Dönen pervane, ortasından aldığı suyu merkezkaç kuvvetiyle dışarı savurur; bu hareket pompanın çıkışında basınç oluşturur. Pompa suyu “yukarı basmaz”; kapalı bir devrede yalnızca boruların ve peteklerin **sürtünme direncini** yener.

## Debi ve basma yüksekliği

Bir pompanın performansı iki değerle anlatılır:

- **Debi:** Saatte ne kadar su dolaştırdığı (m³/h veya l/h).
- **Basma yüksekliği:** Yenebildiği direnç (metre su sütunu).

Direnç arttıkça (uzun borular, çok petek, kirli tesisat) pompanın sağlayabildiği debi düşer. Pompa eğrisi ile tesisat direncinin kesiştiği nokta çalışma noktasıdır.

## Kademeli ve modülasyonlu pompalar

Eski kombilerde pompanın genellikle 3 sabit hız kademesi vardır. Yeni nesil kombilerde **değişken devirli (yüksek verimli)** pompalar kullanılır: kart pompa hızını ısıtma ihtiyacına ve sıcaklık farkına göre ayarlar, bu da elektrik tüketimini ve akış sesini azaltır.

## Pompayı koruyan özellikler

- **Son sirkülasyon:** Brülör söndükten sonra kısa süre çalışarak eşanjörü soğutur.
- **Sıkışma önleme:** Uzun süre talep yoksa birçok kombi pompayı günde bir kez kısa süreliğine döndürür.
- **Hava ayırma:** Pompa üzerindeki otomatik purjör havayı atar.

> [!bilgi] Pompanın gereğinden yüksek kademede çalışması akış sesi ve vanalarda ıslık yapabilir; çok düşük kademe ise uzak peteklerin ısınmamasına yol açabilir. Doğru ayar tesisata göre belirlenir.`,
    faq: [
      ['Pompa sesi normal mi?', 'Yeni bir pompa neredeyse sessiz çalışır. Şırıltı genellikle hava, uğultu ise aşınma veya yüksek kademe kaynaklıdır.'],
      ['Yazın kombinin elektriğini kesmek pompaya zarar verir mi?', 'Elektrik kesik kalırsa sıkışma önleme çalışamaz; pompa sonbaharda sıkışmış olabilir. Bu nedenle kombinin yaz modunda elektriği açık bırakılması önerilir.'],
    ],
  },
  {
    slug: 'uc-yollu-vananin-calisma-prensibi',
    title: 'Üç yollu vananın çalışma prensibi',
    desc: 'Kombide üç yollu vana nasıl çalışır? Sıcak su önceliği, motorlu ve hidrolik vanalar, konum değiştirme süresi ve vananın arızalandığında görülen belirtiler.',
    highlight: ['uc-yollu-vana'],
    modes: ['isitma', 'sicak-su'],
    parts: ['uc-yollu-vana', 'plakali-esanjor', 'debi-sensoru'],
    faults: ['kombi-sicak-suya-gecmiyor', 'kombi-sicak-su-vermiyor'],
    related: ['kombi-nasil-calisir/kombinin-sicak-su-modunda-calismasi', 'kombi-nasil-calisir/kombinin-kalorifer-modunda-calismasi'],
    body: `## Bir giriş, iki çıkış

Üç yollu vananın bir girişi ve iki çıkışı vardır. Giriş, ana eşanjörden gelen sıcak sudur. Çıkışlardan biri kalorifer tesisatına (peteklere), diğeri plakalı eşanjöre gider. Vana aynı anda yalnızca bir yönü açık tutar.

## Sıcak su önceliği

Kombili sistemlerde öncelik sıcak sudadır. Isıtma yapılırken bir musluk açılırsa:

1. Akış sensörü talebi bildirir.
2. Kart üç yollu vanayı **sıcak su** konumuna alır.
3. Brülör gücü sıcak su ihtiyacına göre ayarlanır.
4. Musluk kapanınca vana yeniden **kalorifer** konumuna döner.

Yukarıdaki iki şema, aynı kombinin ısıtma ve sıcak su modlarındaki su yolunu karşılaştırır.

## Vana tipleri

- **Motorlu (elektrikli) vana:** Küçük bir motor pistonu iter veya çeker. Konum değiştirmesi birkaç saniye sürer.
- **Hidrolik (diyaframlı) vana:** Şebeke suyunun akışıyla oluşan basınç farkı bir diyaframı iterek pistonu hareket ettirir. Elektrik gerektirmez ama diyafram zamanla yıpranabilir.

## Vananın “arada kalması”

Piston kireç ve tortu nedeniyle tam hareket edemezse vana iki konum arasında kalabilir. Bu durumda hem sıcak su ılık gelir hem de petekler hafif ısınır. Tipik belirtiler: sıcak su kullanırken peteklerin ısınması veya kalorifer açıkken peteklerin yeterince ısınmaması.`,
    faq: [
      ['Üç yollu vana olmadan kombi çalışır mı?', 'Kombili sistemlerde sıcak su ile ısıtma arasında geçişi bu vana sağlar. Bazı özel tasarımlarda iki ayrı pompa veya farklı hidrolik çözümler kullanılabilir.'],
      ['Vana konum değiştirirken ses yapar mı?', 'Motorlu vanalarda kısa bir motor sesi normaldir. Sürekli tıkırtı veya vınlama motor arızasını düşündürebilir.'],
    ],
  },
  {
    slug: 'kombinin-alev-olusturma-sureci',
    title: 'Kombinin alev oluşturma süreci',
    desc: 'Kombi nasıl ateşleme yapar? Ön havalandırma, gaz valfinin açılması, kıvılcım, alev algılama ve güvenlik süresi; ateşleme sırasının adım adım anlatımı.',
    highlight: ['atesleme-elektrodu', 'iyonizasyon-elektrodu', 'gaz-valfi', 'fan-motoru', 'alev'],
    parts: ['atesleme-elektrodu', 'iyonizasyon-elektrodu', 'gaz-valfi', 'fan-motoru', 'alev-algilama-sistemi'],
    faults: ['kombi-atesleme-yapmiyor', 'kombi-alev-algilamiyor'],
    related: ['kombi-nasil-calisir/yanma-sisteminin-calisma-prensibi', 'kombi-nasil-calisir/kombinin-guvenlik-sistemleri'],
    body: `## Ateşleme sırası

Bir kombinin her çalışmaya başlayışı, birkaç saniyelik ve her seferinde aynı sırayla yürüyen bir güvenlik prosedürüdür:

1. **Başlangıç kontrolü:** Kart; basıncın yeterli olduğunu, alev sinyali olmadığını ve fanın/prosestatın başlangıç konumunda olduğunu doğrular.
2. **Ön havalandırma:** Fan çalışır ve yanma odasındaki olası gaz kalıntılarını dışarı atar. Hava akışı doğrulanır.
3. **Gaz ve kıvılcım:** Gaz valfi açılır ve aynı anda ateşleme elektrodu kıvılcım üretmeye başlar.
4. **Alev doğrulama:** İyonizasyon elektrodu birkaç saniyelik **güvenlik süresi** içinde alevi algılamalıdır.
5. **Stabilizasyon:** Alev algılanınca kıvılcım durur; kombi kısa bir süre başlangıç gücünde yanar, ardından ihtiyaç duyulan güce geçer.

## Alev algılanmazsa

Güvenlik süresi içinde alev algılanmazsa gaz valfi hemen kapanır. Kombi modeline göre birkaç kez yeniden dener; her denemeden önce fan yanma odasını yeniden havalandırır. Denemeler başarısız olursa kombi **kilitlenir** ve reset ister.

## Neden bu kadar katı?

Yanmamış gazın yanma odasında birikmesi, bir sonraki kıvılcımda ani tutuşmaya (patlamalı ateşleme) yol açabilir. Ön havalandırma, kısa güvenlik süreleri ve deneme sınırı bu riski önlemek içindir.

> [!tehlike] Ateşleme hatasında art arda reset yapmayın. Bir kez denedikten sonra hata tekrar ediyorsa servis çağırın. Gaz kokusu varsa 187’yi arayın.`,
    faq: [
      ['Ateşleme sırasında duyulan tık tık sesi nedir?', 'Ateşleme elektrodunun kıvılcım sesidir; alev algılanınca kesilir.'],
      ['Kombi kaç kez ateşleme dener?', 'Modele göre değişir; örneğin Baymak Luna Avant kılavuzu 3 deneme, DemirDöküm Nitromix Ioni kılavuzu 5 deneme sonrasında kilitlenmeyi tanımlar.'],
    ],
  },
  {
    slug: 'kombi-sicakligi-nasil-kontrol-eder',
    title: 'Kombi sıcaklığı nasıl kontrol eder?',
    desc: 'Kombi sıcaklığı nasıl ayarlar? NTC ölçümü, modülasyon, aç-kapa çalışma, oda termostatı, dış hava kompanzasyonu ve histerezis. Sıcaklık kontrolünün mantığı.',
    highlight: ['ntc-sensoru', 'ntc-sicak-su', 'gaz-valfi', 'elektronik-ana-kart'],
    parts: ['ntc-sensoru', 'sicaklik-sensorleri', 'gaz-valfi', 'elektronik-ana-kart'],
    related: ['kombi-kullanimi/kombi-sicakligi-nasil-ayarlanir', 'enerji-verimliligi/dis-hava-sensoru-ve-isitma-egrisi', 'kombi-kullanimi/oda-termostati-nasil-kullanilir'],
    body: `## İki aşamalı kontrol

Kombi sıcaklığı iki yöntemi birlikte kullanarak kontrol eder:

1. **Modülasyon:** Brülör gücünü (gaz miktarını) sürekli değiştirerek sıcaklığı ayar değerine yakın tutar.
2. **Aç-kapa:** İhtiyaç, kombinin en düşük gücünden de azsa brülörü söndürür, su soğuyunca yeniden yakar.

Modülasyon aralığı geniş bir kombi (örneğin en düşük gücü en yüksek gücünün küçük bir bölümü olan) aç-kapa yapmadan daha uzun süre düzgün çalışabilir.

## Histerezis

Kombi, sıcaklık ayar değerine ulaşınca hemen söner ama tam ayar değerinin altına inince hemen yanmaz; birkaç derecelik bir aralık bekler. Bu aralığa **histerezis** denir ve brülörün saniyeler içinde açılıp kapanmasını önler.

## Kazan suyu mu, oda sıcaklığı mı?

- **Termostatsız çalışma:** Kombi yalnızca kazan suyu sıcaklığını kontrol eder.
- **Aç-kapa oda termostatı:** Oda sıcaklığı düşünce talep verir, yeterince ısınınca keser.
- **Modülasyonlu oda termostatı:** Kombiye “ne kadar” ısı gerektiğini iletir; kombi kazan suyu sıcaklığını buna göre düşürür.
- **Dış hava sensörü:** Dış sıcaklığa göre kazan suyu sıcaklığını otomatik ayarlar (ısıtma eğrisi).

## Sıcak suda kontrol

Sıcak su modunda kontrol daha hızlıdır: debi aniden değişebildiği için kart, sıcak su NTC’sini ve debi bilgisini birlikte kullanarak gücü saniyeler içinde ayarlar.`,
    faq: [
      ['Kombi neden ayarladığım sıcaklığı tam tutmuyor?', 'Histerezis ve modülasyon sınırları nedeniyle birkaç derecelik salınım normaldir. Daha büyük sapmalar sensör veya dolaşım sorununu gösterebilir.'],
      ['Modülasyonlu termostatın faydası nedir?', 'Kombinin daha düşük ve sabit güçte çalışmasını sağlayarak açma-kapamayı azaltır, konforu ve verimi artırır. Kombi ile uyumlu olması gerekir.'],
    ],
  },
  {
    slug: 'kombinin-guvenlik-sistemleri',
    title: 'Kombinin güvenlik sistemleri',
    desc: 'Kombide hangi güvenlik sistemleri var? Alev denetimi, aşırı ısınma termostatı, basınç koruması, baca/hava doğrulama, emniyet ventili, donma ve pompa koruması.',
    highlight: ['guvenlik'],
    parts: ['alev-algilama-sistemi', 'limit-termostat', 'emniyet-ventili', 'hava-prosestati', 'su-basinc-sensoru', 'gaz-valfi'],
    faults: ['kombi-reset-istiyor', 'kombi-surekli-kapaniyor'],
    related: ['kombi-nasil-calisir/kombinin-alev-olusturma-sureci', 'kombi-nasil-calisir/elektronik-kontrol-kartinin-calisma-prensibi'],
    body: `## Katmanlı koruma

Kombinin güvenliği tek bir parçaya değil, birbirini tamamlayan katmanlara dayanır. Bir katman hata yaparsa diğeri devreye girer.

| Koruma | Neyi önler? | Nasıl çalışır? |
| --- | --- | --- |
| Alev denetimi | Yanmamış gaz birikmesi | Alev doğrulanmazsa gaz saniyeler içinde kesilir |
| Çift bobinli gaz valfi | Gazın kontrolsüz geçişi | İki seri emniyet kapağı; elektrik kesilince kapanır |
| Hava/baca doğrulama | Atık gazın içeri dolması | Fan veya prosestat doğrulamadan ateşleme yapılmaz |
| Limit (aşırı ısı) termostatı | Aşırı sıcaklık | Belirli sıcaklıkta kontağını açarak brülörü keser |
| Atık gaz sıcaklık koruması | Baca aşırı ısınması | Baca gazı sıcaklığı sınırı aşınca durdurur (modele göre) |
| Düşük basınç koruması | Susuz çalışma | Basınç eşiğin altındaysa çalışmaz |
| Emniyet ventili | Aşırı basınç | Yaklaşık 3 barda su tahliye eder |
| Donma koruması | Donma hasarı | Su soğuyunca pompayı/brülörü kısa süre çalıştırır |
| Pompa sıkışma önleme | Pompa kilitlenmesi | Uzun beklemede pompayı kısa süre döndürür |

## Kilitlenme ve otomatik kurtarma

Bazı korumalar koşul düzelince kendiliğinden kalkar (ör. düşük basınç doldurulunca). Ateşleme hatası, sahte alev veya aşırı ısınma gibi ciddi durumlarda ise kombi **kilitlenir** ve kullanıcı reset’i ister. Bu ayrım, kodun ciddiyetini anlamaya yardımcı olur.

> [!tehlike] Hiçbir güvenlik elemanı köprülenmemeli, devre dışı bırakılmamalı veya ayarı değiştirilmemelidir. Bu tür müdahaleler yangın, patlama ve karbon monoksit zehirlenmesi riskini doğrudan artırır.`,
    faq: [
      ['Kombi neden bazen kendiliğinden düzelir?', 'Bazı korumalar koşul düzelince otomatik kalkar; örneğin basınç tamamlanınca kombi yeniden çalışır.'],
      ['Elektrik kesilince kombi güvenli midir?', 'Evet. Gaz valfi elektriksiz kaldığında yay kuvvetiyle kapanır.'],
    ],
  },
  {
    slug: 'kombinin-baca-ve-atik-gaz-sistemi',
    title: 'Kombinin baca ve atık gaz sistemi',
    desc: 'Kombi bacası nasıl çalışır? Koaksiyel baca, hava emişi ve atık gaz atımı, yatay ve dikey baca, yoğuşmalı kombilerde baca eğimi ve güvenlik.',
    highlight: ['baca-sistemi', 'fan-motoru', 'hava-prosestati'],
    image: 'baca-kontrol', imageAlt: 'Dış duvardaki kombi baca ucu',
    parts: ['baca-sistemi', 'fan-motoru', 'hava-prosestati', 'yogusma-gideri'],
    related: ['kombi-nasil-calisir/gaz-ve-hava-sisteminin-gorevi', 'kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi'],
    body: `## Bacanın iki görevi

Hermetik ve yoğuşmalı kombilerde baca hem **egzoz** hem **hava girişi** görevi görür. En yaygın tip olan koaksiyel (iç içe) bacada:

- İç boru atık gazı dışarı atar.
- Dış boru ile iç boru arasındaki halka biçimli boşluktan taze hava kombiye çekilir.

Bu düzenek, giren havayı çıkan sıcak gazla hafifçe ısıtır ve yanma havasının odadan alınmasını önler.

## Yatay ve dikey baca

Duvar tipi kombilerde baca çoğunlukla dış duvardan **yatay** çıkar. Dış duvara ulaşılamayan yerlerde çatıdan **dikey** baca kullanılır. Her iki durumda da üreticinin belirttiği **en fazla uzunluk** ve **dirsek sayısı** aşılmamalıdır; her dirsek akışa direnç ekler.

## Eğim

- **Konvansiyonel hermetik kombilerde** baca genellikle dışarıya doğru hafif eğimle döşenir; yağmur suyu içeri girmez.
- **Yoğuşmalı kombilerde** ise baca kombiye doğru eğimli olur; baca içinde oluşan yoğuşma suyu kombiye geri akıp gidere ulaşır.

## Güvenli baca ucu

Baca ucu pencere, balkon ve havalandırma açıklıklarına yönetmelik ve üretici talimatlarının izin verdiği mesafede olmalı; önü kapanmamalıdır. Kar, buz ve kuş yuvası gibi engeller kombinin kilitlenmesine yol açar.

> [!tehlike] Baca bağlantısındaki bir kaçak, atık gazın ve karbon monoksitin yaşam alanına sızmasına neden olabilir. Baca montajı ve kontrolü yalnızca yetkin personel tarafından yapılmalıdır.`,
    faq: [
      ['Bacadan çıkan beyaz duman normal mi?', 'Yoğuşmalı kombilerde soğuk havalarda baca ucundan beyaz buhar çıkması normaldir; bu, yoğuşan su buharıdır.'],
      ['Baca ucu rüzgârdan etkilenir mi?', 'Evet. Kuvvetli rüzgâra açık uçlar akışı bozabilir ve kombinin baca/fan hatası vermesine yol açabilir.'],
    ],
  },
  {
    slug: 'yogusmali-kombinin-calisma-prensibi',
    title: 'Yoğuşmalı kombinin çalışma prensibi',
    desc: 'Yoğuşmalı kombi nasıl çalışır? Baca gazındaki su buharının yoğuşmasıyla gizli ısının geri kazanılması, düşük dönüş sıcaklığının önemi, yoğuşma suyu ve gider.',
    highlight: ['yogusma'],
    image: 'kondens-borusu-donma', imageAlt: 'Yoğuşmalı kombinin dış duvardan geçen kondens borusu',
    parts: ['ana-esanjor', 'kondens-sifonu', 'yogusma-gideri', 'fan-motoru', 'baca-sistemi'],
    faults: ['kombi-donma-korumasina-geciyor'],
    related: ['kombi-nasil-calisir/konvansiyonel-ve-yogusmali-kombi-farklari', 'kombi-kullanimi/yogusmali-kombi-nasil-kullanilir', 'enerji-verimliligi/yogusmali-kombi-verimi-nasil-artirilir'],
    body: `## Gizli ısı nedir?

Doğal gaz yandığında su buharı oluşur. Bu buhar, oluşurken ısı enerjisini içinde taşır. Konvansiyonel kombilerde buhar sıcak baca gazıyla birlikte dışarı atılır ve bu enerji kaybolur. Yoğuşmalı kombiler baca gazını, içindeki su buharının **yoğuşacağı** sıcaklığa kadar soğutur; buhar suya dönüşürken taşıdığı ısıyı (gizli ısı) eşanjöre bırakır.

## Yoğuşma nasıl sağlanır?

Yoğuşmanın gerçekleşmesi için eşanjör yüzeyinin, baca gazındaki su buharının yoğuşma noktasının (doğal gazda yaklaşık **55–57 °C**) altında olması gerekir. Eşanjör yüzeyini soğutan şey, peteklerden dönen sudur. Bu nedenle:

- **Dönüş suyu sıcaklığı ne kadar düşükse yoğuşma o kadar fazladır.**
- Dönüş suyu 55 °C’nin üzerindeyse yoğuşma büyük ölçüde durur ve kombi neredeyse konvansiyonel bir kombi gibi çalışır.

## Yoğuşma suyu

Yoğuşma sonucu oluşan su hafif asidiktir. Eşanjörün altındaki **kondens sifonunda** toplanır ve **yoğuşma gideri** ile atık su tesisatına aktarılır. Bu nedenle yoğuşmalı kombilerde eşanjör ve baca malzemeleri asite dayanıklıdır ve baca kombiye doğru eğimli döşenir.

## Pratik sonuç

Yoğuşmalı bir kombiden en yüksek verimi almak için kazan suyu sıcaklığını mümkün olan en düşük konforlu değerde tutmak, oda termostatı veya dış hava sensörü kullanmak ve petekleri temiz tutmak gerekir.`,
    faq: [
      ['Yoğuşmalı kombi her zaman yoğuşma yapar mı?', 'Hayır. Dönüş suyu sıcaklığı yüksekse (yaklaşık 55 °C üzeri) yoğuşma azalır veya durur.'],
      ['Yoğuşma suyu tehlikeli mi?', 'Hafif asidiktir; normal atık su tesisatına bağlanır. Metal gider borularıyla değil, plastik borularla taşınmalıdır.'],
    ],
  },
  {
    slug: 'konvansiyonel-ve-yogusmali-kombi-farklari',
    title: 'Konvansiyonel ve yoğuşmalı kombi arasındaki farklar',
    desc: 'Konvansiyonel kombi ile yoğuşmalı kombi arasındaki farklar: verim, eşanjör, baca, yoğuşma gideri, ön karışımlı brülör, bakım ve kullanım farklılıkları.',
    highlight: ['yogusma'],
    parts: ['ana-esanjor', 'bruler', 'fan-motoru', 'kondens-sifonu', 'baca-sistemi'],
    related: ['kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi', 'enerji-verimliligi/kombi-kapasitesi-nasil-secilir', 'kombi-bakimi/yogusmali-kombi-bakimi'],
    body: `## Temel fark: atık gazdaki ısı

Konvansiyonel kombi baca gazını görece yüksek sıcaklıkta dışarı atar ve su buharındaki gizli ısıyı kullanamaz. Yoğuşmalı kombi bu ısının önemli kısmını geri kazanır. Bu nedenle aynı ısı için daha az gaz harcar; kazancın büyüklüğü ise tesisatın ne kadar düşük sıcaklıkta çalıştığına bağlıdır.

## Karşılaştırma

| Özellik | Konvansiyonel (hermetik) | Yoğuşmalı |
| --- | --- | --- |
| Baca gazı sıcaklığı | Görece yüksek | Düşük (çalışma koşuluna göre) |
| Eşanjör | Genellikle bakır/alüminyum alaşımı | Paslanmaz çelik veya alüminyum-silisyum |
| Brülör ve karışım | Atmosferik karışımlı rampa brülör | Tam ön karışımlı brülör, değişken devirli fan |
| Modülasyon aralığı | Daha dar | Genellikle daha geniş |
| Yoğuşma gideri | Yok | Var (sifon + gider hattı) |
| Baca eğimi | Dışarıya doğru | Kombiye doğru |
| Verimi etkileyen ana faktör | Bakım ve ayar | Dönüş suyu sıcaklığı, bakım ve ayar |

## Kullanım farkı

Yoğuşmalı kombilerde “yüksek sıcaklıkta kısa süre” yerine “düşük sıcaklıkta uzun süre” çalışma daha verimlidir. Yoğuşma giderinin donmaması ve tıkanmaması için de ayrıca dikkat gerekir.

## Bakım farkı

Yoğuşmalı kombilerin bakımında ek olarak sifon ve yoğuşma gideri temizlenir, eşanjör yoğuşma tarafından kontrol edilir ve yanma ayarı (CO₂/O₂) ölçülerek doğrulanır.

> [!bilgi] Türkiye’de yeni bina ve cihaz uygulamalarında enerji verimliliği mevzuatı nedeniyle yoğuşmalı cihazlar yaygınlaşmıştır. Mevcut konvansiyonel bir kombinin değiştirilmesine karar verirken baca ve gider uyumu da değerlendirilmelidir.`,
    faq: [
      ['Yoğuşmalı kombi her evde tasarruf sağlar mı?', 'Genellikle sağlar; ancak tesisat çok yüksek sıcaklıkta çalıştırılırsa yoğuşma azalır ve kazanç küçülür.'],
      ['Konvansiyonel kombinin yerine yoğuşmalı takılabilir mi?', 'Çoğu durumda evet; ancak baca tipi, yoğuşma gideri bağlantısı ve kapasite seçimi yerinde değerlendirilmelidir.'],
    ],
  },
];
