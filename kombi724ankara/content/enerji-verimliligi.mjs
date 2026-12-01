// Enerji verimliliği bilgi merkezi. Kesin tasarruf yüzdeleri verilmez; etkiler binaya göre değişir.

export const energy = [
  {
    slug: 'kombi-dogal-gaz-tuketimi-nasil-azaltilir',
    title: 'Kombi doğal gaz tüketimi nasıl azaltılır?',
    desc: 'Kombi doğal gaz tüketimini azaltmanın teknik yolları: sıcaklık ayarları, oda termostatı, termostatik vana, bakım, tesisat temizliği, havalandırma ve yalıtım; öncelik sırasıyla.',
    image: 'isinma-maliyeti', imageAlt: 'Petek üzerinde banknotlar: ısınma maliyeti',
    service: 'kombi-bakimi',
    related: ['enerji-verimliligi/oda-termostati-tuketimi-nasil-etkiler', 'enerji-verimliligi/termostatik-vana-ile-oda-bazli-isitma', 'kombi-kullanimi/kombi-ekonomik-nasil-kullanilir'],
    body: `## Tüketimi belirleyen üç şey

1. **Binanın ısı kaybı:** Duvarlar, pencereler, çatı ve hava sızıntıları.
2. **İstenen iç sıcaklık ve süre:** Kaç derece, kaç saat.
3. **Sistemin verimi:** Kombi, tesisat ve kontrol düzeni.

Kombi tarafındaki iyileştirmeler üçüncü maddeyi etkiler; en büyük kazançlar çoğu zaman ilk iki maddeden gelir.

## Öncelik sırasıyla yapılacaklar

| Adım | Maliyet | Açıklama |
| --- | --- | --- |
| Oda sıcaklığını 1–2 °C düşürmek | Yok | En etkili tek adım |
| Gece/yokluk programı | Düşük | Programlanabilir termostatla |
| Kalorifer sıcaklığını optimize etmek | Yok | Özellikle yoğuşmalı kombilerde |
| Peteklerin önünü açmak, hava almak | Yok | Isı odaya ulaşır |
| Termostatik vanalar | Orta | Güneş alan ve az kullanılan odalarda |
| Yıllık bakım | Orta | Yanma ve eşanjör verimi |
| Petek temizliği | Orta | Alttan soğuk petekler varsa |
| Pencere/kapı sızdırmazlığı | Düşük–orta | Fitil, conta, kapı altı |
| Yalıtım | Yüksek | Uzun vadede en büyük etki |

## Ölçerek ilerleyin

Faturalar dönemden döneme farklı gün sayıları ve dış sıcaklıklar içerir. İyileştirmelerin etkisini görmek için sayaç değerini haftalık okuyup aynı haftaların dış sıcaklıklarıyla birlikte not etmek daha sağlıklıdır.

> [!bilgi] İnternette sıkça görülen “%30 tasarruf” gibi rakamlar belirli bina ve kullanım koşullarına aittir. Gerçek etki evinize göre değişir; bu nedenle burada kesin oran vermiyoruz.`,
    faq: [
      ['Kombiyi değiştirmeden tasarruf mümkün mü?', 'Evet. Termostat kullanımı, doğru sıcaklık ayarı, bakım ve tesisat iyileştirmeleri çoğu evde mevcut kombiyle de belirgin fark yaratabilir.'],
      ['En pahalı ama en etkili adım hangisi?', 'Genellikle bina yalıtımıdır; ısı kaybını kalıcı olarak azaltır.'],
    ],
  },
  {
    slug: 'oda-termostati-tuketimi-nasil-etkiler',
    title: 'Oda termostatı tüketimi nasıl etkiler?',
    desc: 'Oda termostatı doğal gaz tüketimini nasıl etkiler? Termostatsız ve termostatlı çalışma farkı, programlama, modülasyonlu termostat ve doğru konumun tüketime etkisi.',
    image: 'termostat-ayari', imageAlt: 'Akıllı oda termostatının ayarlanması',
    related: ['kombi-kullanimi/oda-termostati-nasil-kullanilir', 'enerji-verimliligi/kombi-dogal-gaz-tuketimi-nasil-azaltilir', 'enerji-verimliligi/dis-hava-sensoru-ve-isitma-egrisi'],
    body: `## Termostatsız kombi ne yapar?

Oda termostatı olmayan bir kombi, yalnızca kalorifer suyunun sıcaklığına bakar. Ev istenen sıcaklığa ulaşsa bile kombi bunu bilemez ve suyu ayarlanan sıcaklıkta tutmaya devam eder. Sonuç: gereğinden sıcak odalar, pencerelerin açılması ve boşa giden enerji.

## Termostat ne değiştirir?

- Isıtma **yalnızca ev soğuduğunda** devreye girer.
- **Programlama** ile gece ve evde kimse yokken daha düşük sıcaklık uygulanır.
- İstenen sıcaklık **sabit** tutulur; “çok sıcak–pencere aç–soğudu” döngüsü ortadan kalkar.

## Modülasyonlu termostat

Aç-kapa termostatlar kombiye yalnızca “çalış/dur” der. Modülasyonlu (iletişimli) termostatlar ise oda sıcaklığı hedefe yaklaştıkça kombiden kazan suyu sıcaklığını düşürmesini ister. Kombi daha düşük ve sabit güçte çalışır; özellikle yoğuşmalı kombilerde verim artar. Bu tip termostatların kombiyle uyumlu olması gerekir.

## Konum etkisi

Petek üstüne, güneş alan duvara veya mutfağa yakın takılan termostat odayı olduğundan sıcak ölçer; ev yetersiz ısınır, termostat yükseltilir ve kazanç kaybolur. Doğru konum, termostatın faydasının ön koşuludur.`,
    faq: [
      ['Termostat almak tasarruf sağlar mı?', 'Termostatsız kullanılan bir kombide genellikle anlamlı bir fark yaratır; ancak oranı evin yapısına ve kullanım alışkanlıklarına göre değişir.'],
      ['Akıllı termostatın ek faydası nedir?', 'Uzaktan kontrol ve öğrenen programlar sayesinde boş evde ısıtma süresini azaltmayı kolaylaştırır.'],
    ],
  },
  {
    slug: 'termostatik-vana-ile-oda-bazli-isitma',
    title: 'Termostatik vana ile oda bazlı ısıtma',
    desc: 'Termostatik vanalarla oda bazlı ısıtma nasıl planlanır? Oda kullanımına göre ayar, güneş ve iç ısı kazançları, oda termostatıyla uyum ve dikkat edilmesi gerekenler.',
    image: 'termostatik-vana-hesap', imageAlt: 'Termostatik vana kafaları ve hesap',
    related: ['petek-ve-kalorifer-tesisati/termostatik-vana-nedir', 'enerji-verimliligi/oda-termostati-tuketimi-nasil-etkiler'],
    body: `## Her oda aynı sıcaklığı istemez

| Oda | Önerilen yaklaşım |
| --- | --- |
| Salon / yaşam alanı | Konfor sıcaklığı; oda termostatı buradaysa vana tam açık |
| Yatak odası | Gece için biraz daha serin |
| Çocuk odası | Konfor sıcaklığı; çocuğun yaşına göre |
| Banyo | Kullanım saatlerinde sıcak; havlupan varsa ayrı değerlendirin |
| Mutfak | Pişirme ısısı nedeniyle daha düşük ayar |
| Az kullanılan oda | Düşük kademe; tamamen kapatmayın |

## Isı kazançlarını değerlendirin

Güneş alan odalar, mutfaklar ve kalabalık odalar ek ısı kazanır. Termostatik vana bu kazançları algılayarak peteği kısar; böylece kombi aynı ısıyı boşa üretmez.

## Dikkat edilecekler

- Vana kafasının önünü kapatmayın; aksi halde vana sıcak havayı ölçer ve peteği erken kısar.
- Tüm vanaları birden kısmak kombinin kısa döngüye girmesine yol açabilir.
- Uzun süre kapalı tutulan odalarda yüzey sıcaklığı düşer; yoğuşma ve küf riski artar.
- Yaz başında vanaları en yüksek konuma alın; pim sıkışmasını önler.`,
    faq: [
      ['Termostatik vana her peteğe takılmalı mı?', 'Oda termostatının bulunduğu oda dışındaki peteklere takılması yaygın bir yaklaşımdır.'],
      ['Termostatik vana takmak için tesisatı boşaltmak gerekir mi?', 'Vana gövdesi değişecekse genellikle gerekir; bu nedenle petek temizliği veya bakım sırasında yapılması pratik olabilir.'],
    ],
  },
  {
    slug: 'yogusmali-kombi-verimi-nasil-artirilir',
    title: 'Yoğuşmalı kombi verimi nasıl artırılır?',
    desc: 'Yoğuşmalı kombiden en yüksek verim nasıl alınır? Düşük dönüş sıcaklığı, ısıtma eğrisi, modülasyonlu kontrol, kısa döngünün önlenmesi ve tesisatın uyumu.',
    image: 'kombi-mutfak-genis', imageAlt: 'Mutfakta duvara monte yoğuşmalı kombi',
    highlight: ['yogusma'],
    parts: ['ana-esanjor', 'kondens-sifonu'],
    related: ['kombi-nasil-calisir/yogusmali-kombinin-calisma-prensibi', 'kombi-kullanimi/yogusmali-kombi-nasil-kullanilir', 'enerji-verimliligi/dis-hava-sensoru-ve-isitma-egrisi'],
    body: `## Anahtar: dönüş suyu sıcaklığı

Yoğuşmalı kombinin ek kazancı, peteklerden dönen suyun baca gazındaki su buharını yoğuşturacak kadar soğuk olmasına bağlıdır. Doğal gazda bu sınır yaklaşık 55–57 °C’dir. Dönüş suyu bunun ne kadar altındaysa yoğuşma o kadar fazladır.

## Verimi artıran ayarlar

1. **Kalorifer sıcaklığını düşürün:** Evin ısındığı en düşük gidiş sıcaklığını bulun.
2. **Dış hava sensörü ve ısıtma eğrisi:** Kombinin dış sıcaklığa göre kazan suyu sıcaklığını otomatik düşürmesini sağlar.
3. **Modülasyonlu oda termostatı:** Kombinin aç-kapa yerine düşük güçte sürekli çalışmasına yardımcı olur.
4. **Maksimum ısıtma gücünü tesisata göre ayarlayın:** Aşırı yüksek güç, kısa döngüye yol açar (servis ayarı).
5. **Petek yüzeyini artırın:** Petekler büyük ve temizse aynı ısı daha düşük su sıcaklığıyla verilebilir.

## Verimi düşüren durumlar

- Kalorifer sıcaklığının en yüksekte tutulması
- Tüm termostatik vanaların kısılmasıyla oluşan kısa döngü
- Çamurlu tesisat ve alttan soğuk petekler
- Bakımsız eşanjör ve bozuk yanma ayarı

> [!bilgi] Ankara’nın soğuk günlerinde, yalıtımı zayıf binalarda yüksek sıcaklık gerekebilir. Bu durumda bile ılık günlerde sıcaklığı düşürmek sezon genelinde verimi artırır.`,
    faq: [
      ['Yoğuşmalı kombi yaz modunda da yoğuşma yapar mı?', 'Sıcak su modunda şebeke suyu soğuk olduğu için yoğuşma koşulları sağlanabilir; ancak verim sıcak su sıcaklığına ve kullanım şekline bağlıdır.'],
      ['Yoğuşma yapıp yapmadığını nasıl anlarım?', 'Gider hattından su gelmesi ve soğuk havalarda bacadan buhar çıkması yoğuşmanın işaretleridir.'],
    ],
  },
  {
    slug: 'dis-hava-sensoru-ve-isitma-egrisi',
    title: 'Dış hava sensörü ve ısıtma eğrisi',
    desc: 'Kombi dış hava sensörü ne işe yarar? Isıtma eğrisi (dış hava kompanzasyonu) nasıl çalışır, nasıl ayarlanır; konfor ve tasarrufa etkisi.',
    highlight: ['ntc-sensoru', 'elektronik-ana-kart'],
    parts: ['sicaklik-sensorleri', 'elektronik-ana-kart'],
    related: ['kombi-nasil-calisir/kombi-sicakligi-nasil-kontrol-eder', 'enerji-verimliligi/yogusmali-kombi-verimi-nasil-artirilir'],
    body: `## Fikir: dışarısı ne kadar soğuksa su o kadar sıcak

Bir evin ihtiyaç duyduğu ısı, dış sıcaklıkla doğrudan ilişkilidir. Dış hava sensörü, binanın dışına (genellikle kuzey cepheye) takılan bir sıcaklık sensörüdür. Kombi bu bilgiyle kazan suyu sıcaklığını otomatik belirler:

- Dışarısı ılıkken düşük gidiş sıcaklığı
- Dışarısı soğudukça daha yüksek gidiş sıcaklığı

## Isıtma eğrisi

Dış sıcaklık ile kazan suyu sıcaklığı arasındaki bu ilişkiye **ısıtma eğrisi** denir. Eğrinin **eğimi** (dış hava her derece düştüğünde suyun ne kadar ısınacağı) ve **paralel kayması** (eğrinin bütün olarak yukarı-aşağı kaydırılması) kombinin menüsünden ayarlanır.

## Nasıl ayarlanır? (genel yaklaşım)

1. Başlangıçta üreticinin önerdiği eğriyle başlanır.
2. **Soğuk günlerde** ev soğuk kalıyorsa eğim artırılır.
3. **Ilık günlerde** ev soğuk kalıyorsa paralel kayma yükseltilir.
4. Her değişiklikten sonra birkaç gün gözlem yapılır.

## Faydası

Kombi, ihtiyaçtan fazla sıcak su üretmez; özellikle yoğuşmalı kombilerde daha düşük dönüş sıcaklığı ve daha az açma-kapama sağlanır. Konfor da daha dengeli olur.

> [!bilgi] Isıtma eğrisi menü adları ve değer aralıkları modele göre farklıdır. Ayarlar kılavuza göre veya servis tarafından yapılmalıdır.`,
    faq: [
      ['Dış hava sensörü her kombiye takılabilir mi?', 'Kombinin bu özelliği desteklemesi gerekir; birçok yoğuşmalı model destekler.'],
      ['Oda termostatıyla birlikte kullanılabilir mi?', 'Evet. Dış hava sensörü kazan suyu sıcaklığını, oda termostatı ise ısıtmanın açılıp kapanmasını kontrol eder.'],
    ],
  },
  {
    slug: 'kombi-kapasitesi-nasil-secilir',
    title: 'Kombi kapasitesi nasıl seçilir?',
    desc: 'Kombi kapasitesi (kW) nasıl seçilir? Isı kaybı hesabı, sıcak su ihtiyacı, büyük kombinin dezavantajları, modülasyon aralığı ve yanlış seçimin belirtileri.',
    image: 'kombi-modern-duvar', imageAlt: 'Duvara monte modern kombi',
    related: ['kombi-arizalari/kombi-kisa-araliklarla-calisiyor', 'kombi-nasil-calisir/konvansiyonel-ve-yogusmali-kombi-farklari'],
    body: `## İki ihtiyaç, tek cihaz

Kombi kapasitesi iki ihtiyaca göre değerlendirilir:

1. **Isıtma ihtiyacı:** Binanın en soğuk günde kaybettiği ısı. Metrekareden çok yalıtım, cephe, kat ve pencere alanına bağlıdır.
2. **Sıcak su ihtiyacı:** Aynı anda kaç muslukta sıcak su kullanılacağı. Kombiler sıcak suyu anlık ürettiği için bu ihtiyaç çoğu zaman ısıtmadan daha yüksek güç ister.

## “Büyük olsun, zararı olmaz” doğru mu?

Gereğinden büyük kombi:
- Isıtmada en düşük gücüyle bile fazla ısı üretir, **kısa döngüye** girer.
- Daha fazla açma-kapama, daha düşük verim ve daha hızlı yıpranma demektir.

Bu nedenle kapasite seçiminde **modülasyon aralığı** (en düşük güç) da önemlidir: geniş aralıklı bir kombi hem duş için yüksek güç verebilir hem de ılık günlerde düşük güçte sakin çalışabilir.

## Doğru seçim için

- Isı kaybı hesabı veya en azından bina özelliklerinin değerlendirilmesi
- Sıcak su kullanım alışkanlıkları (banyo sayısı, aynı anda kullanım)
- Baca ve yoğuşma gideri imkânları
- Gaz tesisatı ve sayaç kapasitesi

> [!bilgi] Yalnızca metrekareye göre yapılan seçimler yanıltıcı olabilir. Aynı metrekaredeki iki daireden biri yalıtımlı ara kat, diğeri yalıtımsız çatı katı ise ihtiyaçları çok farklıdır.`,
    faq: [
      ['24 kW kombi kaç metrekareye yeter?', 'Tek bir sayı vermek doğru değildir; yalıtım ve kat durumu belirleyicidir. Isıtma için çoğu dairede yeterli olabilir, belirleyici olan genellikle sıcak su ihtiyacıdır.'],
      ['Kapasite yanlışsa nasıl anlaşılır?', 'Küçük kombide soğuk günlerde yetersiz ısınma ve zayıf sıcak su; büyük kombide ılık günlerde sık yanıp sönme görülür.'],
    ],
  },
  {
    slug: 'isi-kayiplari-nereden-olur',
    title: 'Isı kayıpları nereden olur?',
    desc: 'Evde ve kalorifer tesisatında ısı kaybı nereden olur? Duvar, pencere, çatı, hava sızıntıları, petek arkası ve tesisat boruları; kayıpları azaltmak için pratik adımlar.',
    image: 'karli-ev', imageAlt: 'Kış aylarında bir ev',
    related: ['enerji-verimliligi/kombi-dogal-gaz-tuketimi-nasil-azaltilir', 'petek-ve-kalorifer-tesisati/isinma-sistemi-neden-verimsiz-calisir'],
    body: `## Binadan kayıp

Isı, sıcak ortamdan soğuk ortama doğru akar. Evden dışarıya başlıca şu yollardan kaçar:

- **Dış duvarlar:** Yalıtımsız duvarlar, özellikle köşe ve kolon-kiriş birleşimlerindeki ısı köprüleri.
- **Pencereler ve kapılar:** Tek camlı veya contası bozulmuş pencereler; kapı altı boşlukları.
- **Çatı ve döşeme:** Çatı katları ve pilotiye bakan zemin katlar.
- **Hava sızıntıları:** Pencere kasası çevresi, priz ve tesisat geçişleri.

## Tesisattan kayıp

- **Isıtılmayan alanlardan geçen borular:** Balkon, çatı arası veya bodrumdaki yalıtımsız borular ısıyı yol üzerinde kaybeder.
- **Petek arkası:** Dış duvara monte peteklerin arkasındaki duvar ısınır ve ısının bir kısmı dışarı geçer.
- **Kombinin kendisi:** Bakımsız cihazda ısı bacadan daha fazla kaçar.

## Pratik adımlar

| Adım | Etki alanı |
| --- | --- |
| Pencere/kapı contaları ve fitiller | Hava sızıntısı |
| Kapı altı rüzgârlığı | Hava sızıntısı |
| Petek arkasına yansıtıcı levha | Petek arkası kaybı |
| Açıkta kalan boruların yalıtımı | Tesisat kaybı |
| Gece perdelerin kapatılması | Pencere kaybı |
| Bina yalıtımı | En büyük ve kalıcı etki |`,
    faq: [
      ['Çatı katları neden daha çok yakar?', 'Çatıdan ve çoğu zaman daha fazla dış duvardan ısı kaybederler; yalıtım yoksa ihtiyaç belirgin biçimde artar.'],
      ['Isı kaybını nasıl tespit edebilirim?', 'Cereyan hissedilen noktalar ve yoğuşma görülen soğuk yüzeyler ipucu verir. Termal kamera ile yapılan ölçümler kayıpları görünür hale getirir.'],
    ],
  },
  {
    slug: 'kombinin-dusuk-verimle-calismasinin-nedenleri',
    title: 'Kombinin düşük verimle çalışmasının nedenleri',
    desc: 'Kombi neden düşük verimle çalışır? Kurumlu eşanjör, bozuk yanma ayarı, kısa döngü, yüksek dönüş sıcaklığı, kireç ve çamur; verim kaybının teknik nedenleri.',
    highlight: ['ana-esanjor', 'bruler', 'fan-motoru'],
    service: 'kombi-bakimi',
    parts: ['ana-esanjor', 'bruler', 'gaz-valfi', 'sirkulasyon-pompasi'],
    faults: ['kombi-fazla-gaz-yakiyor', 'kombi-kisa-araliklarla-calisiyor'],
    related: ['petek-ve-kalorifer-tesisati/isinma-sistemi-neden-verimsiz-calisir', 'kombi-bakimi/baca-gazi-analizi-nedir'],
    body: `## Verim nedir?

Kombi verimi, yakılan gazın enerjisinin ne kadarının suya aktarıldığıdır. Geri kalanı çoğunlukla bacadan sıcak gaz olarak kaçar. Verim düştüğünde aynı konfor için daha fazla gaz yakılır.

## Teknik nedenler

1. **Kurumlu veya kirli eşanjör:** Yanma tarafındaki birikinti ısının suya geçişini engeller; baca gazı daha sıcak çıkar.
2. **Kireçli eşanjör:** Su tarafındaki kireç aynı etkiyi yapar ve yerel aşırı ısınmalara yol açar.
3. **Bozuk gaz-hava oranı:** Fazla hava ısıyı bacadan taşır; az hava eksik yanma ve kurum oluşturur.
4. **Kısa döngü:** Sık açma-kapama her seferinde kayıp yaratır.
5. **Yüksek dönüş sıcaklığı (yoğuşmalılarda):** Yoğuşma olmaz, ek kazanç kaybolur.
6. **Çamurlu tesisat:** Isı peteklere iyi aktarılmaz, kombi daha uzun çalışır.
7. **Hatalı parametreler:** Yanlış cihaz tipi, gereğinden yüksek ısıtma gücü veya pompa ayarı.

## Nasıl tespit edilir?

Baca gazı analizi, gidiş-dönüş sıcaklık ölçümleri ve çalışma döngüsünün gözlemlenmesiyle. Bu ölçümler bakımın parçasıdır.`,
    faq: [
      ['Eski kombinin verimi düşer mi?', 'Bakımsız kalan her kombide verim zamanla düşer. Düzenli bakım bu düşüşü büyük ölçüde sınırlar.'],
      ['Verim düşüklüğü güvenlik sorunu mudur?', 'Her zaman değildir; ancak eksik yanma kaynaklı verim düşüklüğü karbonmonoksit riskiyle birlikte görülebilir ve ölçümle kontrol edilmelidir.'],
    ],
  },
];
