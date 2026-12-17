// Semt sayfaları, ikinci bölüm: Çankaya’nın diğer semtleri, Gölbaşı ve Keçiören.
// Kurallar semt-sayfalari.mjs başındakiyle aynıdır: doğrulanamayan sayı, süre, fiyat veya yetki iddiası yok;
// mahalle adları src/content/mahalleler.mjs listesindeki resmî adlardır.

export const semtSayfalari2 = [
  // ------------------------------------------------------------------ Çankaya
  {
    slug: 'esat', ad: 'Esat', de: 'Esat’ta', ilce: 'cankaya', tip: 'apartman', prestij: true,
    mahalleler: ['Büyükesat', 'Küçükesat', 'Esatoğlu'],
    description: 'Esat kombi servisi: Büyükesat, Küçükesat ve Esatoğlu’ndaki köklü apartmanlarda kombi bakımı, petek temizliği ve arıza onarımı.',
    giris: 'Esat’ın sakin sokaklarındaki köklü apartmanlarda daireler geniş, tavanlar yüksektir. Bu evlerde kombinin rahat çalışması için tesisatın da kombi kadar bakımlı olması gerekir.',
    doku: [
      'Esat Caddesi’nin iki yanına yayılan Büyükesat, Küçükesat ve Esatoğlu; Kavaklıdere ile Kurtuluş arasında, yamaçta kurulmuş eski ve sağlam apartmanlardan oluşur. Dairelerin çoğu yıllar içinde merkezi sistemden bireysel kombiye geçmiştir.',
      'Yamaç binalarında bazı daireler bir cepheden bodrum, diğer cepheden giriş katı gibi durur. Toprağa yaslanan odalar daha geç ısınır; bu odalardaki peteklerin temiz ve tam dolu olması farkı belirgin biçimde azaltır.',
    ],
    isler: [
      { b: 'Petek temizliği', m: 'Petekler yerinden sökülmeden, ilaçsız; basınçlı hava ve suyla tek tek yıkanır.' },
      { b: 'Kombi bakımı', m: 'Eşanjör, brülör, fan ve güvenlik kontrolleri yapılır.' },
      { b: 'Geç ısınan odalar', m: 'Hava alma ve vana dengesiyle yamaç tarafındaki odaların ısınması iyileştirilir.' },
    ],
    ipucu: 'Toprağa yaslanan odalarda peteğin önünü kapatmayın ve kapıyı aralık bırakın; sıcak havanın dolaşması bu odaların daha çabuk ısınmasını sağlar.',
    sss: [
      { q: 'Esat’taki eski binamızda bazı petekler hiç ısınmıyor. Kombi mi bozuk?', a: 'Diğer petekler ısınıyorsa sorun genellikle kombide değil, ısınmayan petekte biriken çamur ya da havadadır. Önce hava alınır; gerekirse petek temizliği yapılır.' },
      { q: 'Küçükesat ve Esatoğlu’na da servis veriyor musunuz?', a: 'Evet. Büyükesat, Küçükesat ve Esatoğlu mahallelerinin tamamına servis veriyoruz.' },
    ],
    komsu: ['kavaklidere', 'gaziosmanpasa', 'cebeci', 'seyranbaglari'],
  },
  {
    slug: 'cebeci', ad: 'Cebeci', de: 'Cebeci’de', ilce: 'cankaya', tip: 'apartman', prestij: false,
    mahalleler: ['Cebeci', 'Ön Cebeci', 'Fakülteler'],
    description: 'Cebeci kombi servisi: Cebeci, Ön Cebeci ve Fakülteler’de ev ve öğrenci dairelerindeki kombilerin bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Cebeci’de aileler, öğrenciler ve küçük iş yerleri aynı apartmanları paylaşır. Kiralık dairelerde kombi çoğu zaman yıllarca bakım görmeden çalışır; ilk soğukta da ilk o durur.',
    doku: [
      'Üniversite kampüsünün çevresinde gelişen Cebeci, Ön Cebeci ve Fakülteler’de eski ve çok katlı apartmanlar yoğundur. Kısa süreli kiralamaların çok olduğu bu bölgede kombinin geçmişi çoğu zaman bilinmez.',
      'Yeni taşındığınız bir dairede kombinin son bakım tarihini bilmiyorsanız, kış başlamadan bir kontrol yaptırmak en güvenli yoldur. Bakım sırasında baca bağlantısı ve gaz sızdırmazlığı da denetlenir.',
    ],
    isler: [
      { b: 'Taşınma sonrası kontrol', m: 'Geçmişi bilinmeyen kombide yanma, baca ve güvenlik kontrolleri yapılır.' },
      { b: 'Arıza onarımı', m: 'Ateşleme, basınç ve sıcak su sorunları yerinde incelenir.' },
      { b: 'Petek temizliği', m: 'Yıllanmış tesisattaki çamur, petekler sökülmeden atılır.' },
    ],
    ipucu: 'Kiracıysanız kombi arızasını ev sahibinize de bildirin. Ücretin kimden alınacağını ziyaret öncesinde netleştirmeniz işi hızlandırır.',
    sss: [
      { q: 'Cebeci’de kiracıyım, kombi bozuldu. Servisi kim çağırmalı?', a: 'Servisi siz de ev sahibiniz de çağırabilirsiniz. Teknisyen yapılacak işi ve ücreti başlamadan söyler; ödemeyi kimin yapacağını ev sahibinizle önceden konuşmanızı öneririz.' },
      { q: 'Fakülteler Mahallesi’ne de geliyor musunuz?', a: 'Evet. Cebeci, Ön Cebeci ve Fakülteler mahallelerinin tamamına servis veriyoruz.' },
    ],
    komsu: ['esat', 'seyranbaglari', 'kizilay'],
  },
  {
    slug: 'seyranbaglari', ad: 'Seyranbağları', de: 'Seyranbağları’nda', ilce: 'cankaya', tip: 'apartman', prestij: false,
    mahalleler: ['Seyranbağları'],
    description: 'Seyranbağları kombi servisi: yamaçtaki apartmanlarda kombi bakımı, petek temizliği ve arıza onarımı için WhatsApp’tan yazın veya servis kaydı açın.',
    giris: 'Seyranbağları’nın yamaca kurulu apartmanlarında rüzgâr alan cepheler ile korunaklı odalar arasında belirgin sıcaklık farkı olabilir. Doğru ayarlanmış bir tesisat bu farkı küçültür.',
    doku: [
      'Kızılay’a yakın, şehre bakan bir yamaçta yer alan Seyranbağları; farklı dönemlerden kalma apartmanlarla doludur. Binaların çoğunda daireler bireysel kombiyle ısınır.',
      'Yüksek ve açık cepheli dairelerde kombiyi en yüksek sıcaklığa getirmek yerine petek vanalarını odalara göre ayarlamak hem konforu artırır hem gaz tüketimini dengeler.',
    ],
    isler: [
      { b: 'Oda dengesi ayarı', m: 'Petek vanaları ve hava alma ile odalar arasındaki sıcaklık farkı azaltılır.' },
      { b: 'Kombi bakımı', m: 'Yanma ayarı, eşanjör temizliği ve güvenlik kontrolleri yapılır.' },
      { b: 'Basınç kaybı', m: 'Eski vana ve rakorlardaki kaçaklar bulunur ve giderilir.' },
    ],
    ipucu: 'Rüzgâr alan odadaki peteğin vanasını tam açık, güneş alan odadakini biraz kısık tutmak evin genelinde daha dengeli bir sıcaklık sağlar.',
    sss: [
      { q: 'Seyranbağları’ndaki dairemde salon sıcak, yatak odası soğuk. Neden?', a: 'Sebep çoğu zaman tesisat dengesidir: kombiye yakın petekler suyu önce alır. Vana ayarı ve hava alma ile denge kurulur; soğuk kalan petekte çamur varsa temizlenir.' },
      { q: 'Seyranbağları’na hafta içi akşam servis gelebilir mi?', a: 'Uygun saat o günkü planlamaya göre WhatsApp’tan netleştirilir. Size uyan saat aralığını servis kaydına yazmanız yeterli.' },
    ],
    komsu: ['cebeci', 'esat', 'kizilay'],
  },
  {
    slug: 'maltepe', ad: 'Maltepe', de: 'Maltepe’de', ilce: 'cankaya', tip: 'apartman', prestij: false,
    mahalleler: ['Maltepe', 'Anıttepe'],
    description: 'Maltepe kombi servisi: Maltepe ve Anıttepe’deki apartman ve iş yerlerinde kombi bakımı, arıza onarımı ve petek temizliği için servis kaydı açın.',
    giris: 'Maltepe ve Anıttepe, şehrin merkezinde konut ile iş yerinin iç içe olduğu semtlerdir. Burada kombi servisi çoğu zaman kısa ve planlı bir ziyaretle tamamlanmalıdır.',
    doku: [
      'Anıtkabir’e komşu Anıttepe ve Gazi Mustafa Kemal Bulvarı çevresindeki Maltepe; eski apartmanlar, ofis olarak kullanılan daireler ve küçük dükkânlarla doludur.',
      'Ofis olarak kullanılan dairelerde kombi hafta sonları kapalı kalır, hafta başında yoğun çalışır. Bu kullanım düzeni pompa ve ateşleme parçalarını zorlayabilir; yıllık bakım bu yıpranmayı erken fark ettirir.',
    ],
    isler: [
      { b: 'İş yeri kombisi bakımı', m: 'Ofis ve dükkânlardaki duvar tipi kombilerin bakımı mesai düzenine göre planlanır.' },
      { b: 'Ateşleme ve pompa', m: 'Uzun süre kapalı kalan kombilerde sık görülen arızalar yerinde incelenir.' },
      { b: 'Petek temizliği', m: 'Eski tesisatta ısınmayan petekler ilaçsız yıkanır.' },
    ],
    ipucu: 'Hafta sonu kapalı kalan ofislerde kombiyi tamamen kapatmak yerine düşük sıcaklıkta bırakmak, pazartesi sabahı uzun ısınma süresini kısaltır.',
    sss: [
      { q: 'Maltepe’deki ofisimize öğle arasında servis gelebilir mi?', a: 'Ziyaret saati mesainize göre planlanır. Uygun saat aralığınızı WhatsApp’tan iletmeniz yeterli.' },
      { q: 'Anıttepe’ye de servis veriyor musunuz?', a: 'Evet. Maltepe ile birlikte Anıttepe Mahallesi’nin tamamına servis veriyoruz.' },
    ],
    komsu: ['kizilay', 'bahcelievler', 'cebeci'],
  },
  {
    slug: 'ovecler', ad: 'Öveçler', de: 'Öveçler’de', ilce: 'cankaya', tip: 'karma', prestij: false,
    mahalleler: ['Öveçler', 'Aşağı Öveçler', 'Yukarı Öveçler', 'Huzur'],
    description: 'Öveçler kombi servisi: Öveçler, Aşağı Öveçler, Yukarı Öveçler ve Huzur’da kombi bakımı, arıza onarımı ve petek temizliği için servis kaydı açın.',
    giris: 'Öveçler’de eski bloklar ile dönüşümle yükselen yeni binalar aynı sokakta durur. Bir dairede petek temizliği, yan binada yoğuşmalı kombi bakımı gerekebilir.',
    doku: [
      'Dikmen ile Balgat arasında kalan Öveçler; Aşağı ve Yukarı Öveçler ile Huzur mahallelerinden oluşan, yoğun ama düzenli bir konut bölgesidir.',
      'Kentsel dönüşüm sonrası taşınılan yeni dairelerde kombi genellikle yoğuşmalı tiptedir. Bu cihazların yoğuşma gideri ve sifonu, eski tip kombilerde olmayan bir bakım kalemidir.',
    ],
    isler: [
      { b: 'Yoğuşmalı kombi bakımı', m: 'Eşanjör, brülör, yoğuşma gideri ve sifon temizlenir.' },
      { b: 'Petek temizliği', m: 'Eski bloklardaki ısınmayan petekler ilaçsız yıkanır.' },
      { b: 'Hata kodu veren kombi', m: 'Ekrandaki kodun sebebi yerinde bulunur ve giderilir.' },
    ],
    ipucu: 'Yeni bir binaya taşındıysanız kombinizin markasını ve modelini servis kaydına yazın; teknisyen doğru parça ve bilgiyle gelir.',
    sss: [
      { q: 'Öveçler’deki yeni dairemin kombisinden su damlıyor. Tehlikeli mi?', a: 'Yoğuşmalı kombilerde damlama çoğu zaman yoğuşma giderinin tıkanmasından ya da sifon bağlantısından kaynaklanır. Tehlikeli olmasa da cihaza zarar vermeden giderilmesi gerekir; kombiyi kapatıp servis kaydı açın.' },
      { q: 'Huzur Mahallesi’ne de servis veriyor musunuz?', a: 'Evet. Öveçler, Aşağı Öveçler, Yukarı Öveçler ve Huzur mahallelerine servis veriyoruz.' },
    ],
    komsu: ['dikmen', 'balgat', 'ayranci'],
  },
  {
    slug: 'ahlatlibel', ad: 'Ahlatlıbel', de: 'Ahlatlıbel’de', ilce: 'cankaya', tip: 'villa', prestij: true,
    mahalleler: ['Ahlatlıbel'],
    description: 'Ahlatlıbel kombi servisi: villa ve bahçeli site evlerinde yüksek kapasiteli kombi bakımı, yerden ısıtma ayarı ve arıza onarımı için servis kaydı açın.',
    giris: 'Ahlatlıbel’de evler bahçeli ve geniştir; kombi çoğu zaman birden çok katı ve yerden ısıtmayı birlikte besler. Bakımda yalnızca cihaza değil, evin bütün ısıtma düzenine bakarız.',
    doku: [
      'Çankaya’nın güneyinde, yeşil alanlar ve tepeler arasında gelişen Ahlatlıbel; villa siteleri ve müstakil evlerle İncek ile Oran arasında sakin bir yerleşimdir.',
      'Açık arazide kış geceleri merkeze göre daha sert geçer. Bahçeye bakan geniş camlı salonlarda ısı kaybı artar; kombinin bu yüke göre ayarlanması konforu belirler.',
    ],
    isler: [
      { b: 'Villa kombisi bakımı', m: 'Yüksek kapasiteli cihazlarda yanma ayarı evin ısı ihtiyacına göre kontrol edilir.' },
      { b: 'Yerden ısıtma dengesi', m: 'Su sıcaklığı ve dağıtım kollektörü zemin ısıtmasına uygun hâle getirilir.' },
      { b: 'Donmaya karşı önlem', m: 'Dış duvardan geçen hatlar ve yoğuşma gideri soğuğa karşı kontrol edilir.' },
    ],
    ipucu: 'Bahçe sulama ya da dış musluk hattı kombi tesisatına yakınsa kışa girmeden boşaltın; donan bir dış hat iç tesisatı da etkileyebilir.',
    sss: [
      { q: 'Ahlatlıbel’deki evimde yerden ısıtma var ama zemin geç ısınıyor. Ne yapılabilir?', a: 'Zemin ısıtması doğası gereği yavaş ısınır. Yine de kollektördeki havanın alınması, devrelerin dengelenmesi ve su sıcaklığının doğru ayarlanması farkı belirgin biçimde azaltır.' },
      { q: 'Ahlatlıbel’e servis nasıl planlanıyor?', a: 'Ziyaret, o günkü rota planına göre telefonda netleştirilir. Servis kaydına sitenizin adını ve kombinin evdeki yerini yazmanız işi kolaylaştırır.' },
    ],
    komsu: ['oran', 'incek', 'alacaatli'],
  },
  {
    slug: 'yildiz', ad: 'Yıldız', de: 'Yıldız’da', ilce: 'cankaya', tip: 'site', prestij: true,
    mahalleler: ['Yıldızevler'],
    description: 'Yıldız kombi servisi: Yıldızevler’deki site ve apartman dairelerinde kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın.',
    giris: 'Yıldız, Çankaya’nın yüksek kesimlerinde, şehre bakan site ve apartmanlardan oluşur. Manzaralı ama rüzgâra açık dairelerde iyi ayarlanmış bir kombi kışın farkını hemen gösterir.',
    doku: [
      'Turan Güneş Bulvarı’na yakın Yıldızevler’de bahçeli siteler, yüksek bloklar ve geniş daireler bir aradadır. Çoğu dairede bireysel kombi kullanılır.',
      'Yüksek kesimdeki binalarda dış hava merkeze göre daha soğuktur. Kombinin dış hava sensörü varsa doğru bağlanıp ayarlanması, sıcaklık düştükçe kombinin kendini otomatik uyarlamasını sağlar.',
    ],
    isler: [
      { b: 'Yoğuşmalı kombi bakımı', m: 'Eşanjör, brülör ve yoğuşma gideri temizlenir; baca bağlantısı denetlenir.' },
      { b: 'Dış hava sensörü ve termostat', m: 'Varsa sensör ve termostat ayarları evin ihtiyacına göre yapılır.' },
      { b: 'Arıza onarımı', m: 'Ateşleme, basınç ve sıcak su sorunları yerinde incelenir.' },
    ],
    ipucu: 'Kablosuz oda termostatının pili zayıfladığında kombi yanlış zamanda kapanabilir. Kış başında pili değiştirmek basit ama etkili bir önlemdir.',
    sss: [
      { q: 'Yıldız’daki dairemde termostat ayarlı olmasına rağmen ev soğuk kalıyor. Neden?', a: 'Termostatın yanlış odada ya da güneş alan bir duvarda olması kombiyi erken kapatabilir. Pil, bağlantı ve kombideki su sıcaklığı ayarı da kontrol edilir.' },
      { q: 'Yıldızevler’e hafta sonu servis gelebilir mi?', a: 'Hafta sonu da servis kaydı alıyoruz. Kesin gün ve saat WhatsApp’tan netleştirilir.' },
    ],
    komsu: ['birlik', 'oran', 'gaziosmanpasa'],
  },
  {
    slug: 'birlik', ad: 'Birlik', de: 'Birlik’te', ilce: 'cankaya', tip: 'site', prestij: false,
    mahalleler: ['Birlik'],
    description: 'Birlik kombi servisi: Birlik Mahallesi’ndeki site ve bloklarda kombi bakımı, arıza onarımı ve petek temizliği için servis kaydı oluşturun.',
    giris: 'Birlik Mahallesi’ndeki sitelerde çok sayıda daire benzer kombi ve tesisatla ısınır. Bu yüzden bir dairede çözülen sorun, komşular için de yol gösterir.',
    doku: [
      'Oran ile Yıldız arasında yer alan Birlik; kooperatif siteleri ve düzenli bloklardan oluşan, aileler için tercih edilen bir mahalledir.',
      'Site tipi bloklarda kombiler çoğunlukla mutfak balkonunda durur ve ortak bacaya bağlanır. Balkonu kapatılmış dairelerde havalandırma menfezinin açık kalması güvenli yanma için önemlidir.',
    ],
    isler: [
      { b: 'Yıllık bakım', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri sezon öncesinde yapılır.' },
      { b: 'Kapalı balkon kontrolü', m: 'Kombinin bulunduğu ortamın havalandırması ve baca bağlantısı denetlenir.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla yıkanır.' },
    ],
    ipucu: 'Aynı sitedeki komşularınızla birlikte servis kaydı açarsanız ziyaretleri aynı güne planlamamızı WhatsApp’tan isteyebilirsiniz.',
    sss: [
      { q: 'Birlik’te balkonumu kapattırdım, kombiyi taşımam gerekir mi?', a: 'Her zaman gerekmez. Kombinin bulunduğu alan yeterli havalandırma alıyor ve baca bağlantısı uygunsa cihaz yerinde kalabilir. Bakımda bu koşullar kontrol edilir ve size açıkça söylenir.' },
      { q: 'Site olarak toplu bakım yaptırabilir miyiz?', a: 'Evet. Aynı site veya bloktaki dairelerin bakımı aynı güne planlanabilir. Daire listesini WhatsApp’tan iletmeniz yeterli.' },
    ],
    komsu: ['yildiz', 'oran', 'dikmen'],
  },

  // ------------------------------------------------------------------ Gölbaşı
  {
    slug: 'golbasi-merkez', ad: 'Gölbaşı Merkez', de: 'Gölbaşı merkezde', ilce: 'golbasi', tip: 'karma', prestij: false,
    mahalleler: ['Bahçelievler', 'Seğmenler', 'Eymir', 'Karşıyaka', 'Gaziosmanpaşa'],
    description: 'Gölbaşı merkez kombi servisi: Bahçelievler, Seğmenler, Eymir, Karşıyaka ve Gaziosmanpaşa’da kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Mogan Gölü kıyısındaki Gölbaşı merkezde apartmanlar, siteler ve müstakil evler bir arada. Göl havasının etkisiyle kışlar şehir merkezine göre daha soğuk ve uzun geçer.',
    doku: [
      'Bahçelievler, Seğmenler ve Karşıyaka’da apartman ve site tipi konutlar; Eymir ve Gaziosmanpaşa tarafında ise yeni yapılaşma öne çıkar. Bölgede yoğuşmalı kombiler giderek yaygınlaşmaktadır.',
      'Uzun ve soğuk kış, kombinin daha çok saat çalışması demektir. Bu nedenle Gölbaşı’nda bakımı ısıtma sezonundan önce yaptırmak, sezon ortasında yaşanabilecek arızaların önemli bir kısmını önler.',
    ],
    isler: [
      { b: 'Sezon öncesi bakım', m: 'Uzun kışa girmeden yanma, basınç ve güvenlik kontrolleri yapılır.' },
      { b: 'Donma önlemleri', m: 'Açık balkon ve dış duvardaki hatlar soğuğa karşı kontrol edilir.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden ve ilaçsız yıkanır.' },
    ],
    ipucu: 'Soğuk gecelerde kombiyi tamamen kapatmak yerine düşük sıcaklıkta çalışır bırakmak, sabahları tesisatın donma riskini ve uzun ısınma süresini azaltır.',
    sss: [
      { q: 'Gölbaşı’nda kombi bakımını ne zaman yaptırmalıyım?', a: 'Gölbaşı’nda kış erken başladığı için bakımı ekim ayından önce yaptırmanızı öneririz. Böylece ilk soğuklarda kombi hazır olur.' },
      { q: 'Gölbaşı’nın uzak mahallelerine de geliyor musunuz?', a: 'Evet. Merkez mahallelerin yanında Karagedik, Oyaca ve Karaali semtlerine de rota planına göre randevuyla servis veriyoruz.' },
    ],
    komsu: ['incek', 'karagedik'],
  },
  {
    slug: 'karagedik', ad: 'Karagedik', de: 'Karagedik’te', ilce: 'golbasi', tip: 'villa', prestij: false,
    mahalleler: ['Karagedik Aydın', 'Karagedik Ercan', 'Ahiboz', 'Günalan', 'Kırıklı'],
    description: 'Karagedik kombi servisi: Karagedik Aydın, Karagedik Ercan, Ahiboz, Günalan ve Kırıklı’daki müstakil evlerde kombi bakımı ve arıza onarımı.',
    giris: 'Karagedik ve çevresindeki köy mahallelerinde müstakil evler ve bahçeli konutlar çoğunluktadır. Şehirden uzak olduğu için servisi randevuyla ve tek seferde eksiksiz yapacak şekilde planlarız.',
    doku: [
      'Gölbaşı’nın güneyindeki Karagedik Aydın, Karagedik Ercan, Ahiboz, Günalan ve Kırıklı; tarım arazileri arasında dağınık yerleşimlerdir. Evlerin bir kısmı doğal gaza sonradan bağlanmış, kombileri yenidir.',
      'Müstakil evlerde kombi ile birlikte tesisatın tamamı da ev sahibine aittir. Bu yüzden ziyarette kombinin yanında petek, vana ve dış hatların durumunu da kontrol ederiz.',
    ],
    isler: [
      { b: 'Kombi ve tesisat kontrolü', m: 'Kombi bakımıyla birlikte petek, vana ve dış hatlar gözden geçirilir.' },
      { b: 'Donma koruması', m: 'Soğuk gecelerde donma riski taşıyan hatlar ve gider kontrol edilir.' },
      { b: 'Arıza onarımı', m: 'Ateşleme ve basınç sorunları yerinde incelenir.' },
    ],
    ipucu: 'Uzak bölgelerde ziyaret randevuyla yapılır. Kombinizin markası, modeli ve ekrandaki kodu önceden iletirseniz teknisyen gerekli parçayla gelir.',
    sss: [
      { q: 'Karagedik’e servis ne zaman gelebilir?', a: 'Karagedik ve çevresine servis, rota planına göre önceden randevuyla verilir. Kesin gün ve saat telefonda netleştirilir.' },
      { q: 'Günalan ve Kırıklı’ya da geliyor musunuz?', a: 'Evet. Karagedik semtine bağlı Ahiboz, Günalan ve Kırıklı mahallelerine de randevuyla servis veriyoruz.' },
    ],
    komsu: ['golbasi-merkez', 'incek'],
  },

  // ------------------------------------------------------------------ Keçiören
  {
    slug: 'osmangazi', ad: 'Osmangazi', de: 'Osmangazi’de', ilce: 'kecioren', tip: 'apartman', prestij: false,
    mahalleler: ['Osmangazi', 'Ufuktepe', 'Bademlik', 'Uyanış'],
    description: 'Osmangazi kombi servisi: merkezimizin bulunduğu Osmangazi ile Ufuktepe, Bademlik ve Uyanış’ta kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Servis merkezimiz Osmangazi Mahallesi’nde, Aşıkpaşa Caddesi’ndedir. Osmangazi ve çevresi ekibimizin gün içinde en sık bulunduğu yerdir; buradaki servis kayıtlarını çoğu zaman kolayca planlarız.',
    doku: [
      'Osmangazi, Ufuktepe, Bademlik ve Uyanış; Keçiören’in yoğun apartman dokusunun merkezinde, birbirine yürüme mesafesindeki mahallelerdir. Binaların çoğunda daireler bireysel kombiyle ısınır.',
      'Yakın olmamızın bir avantajı da şudur: kombiniz bakımdan sonra bir sorun çıkarırsa tekrar bakmamız kolaydır. Mahalle esnafı gibi, işin arkasında dururuz.',
    ],
    isler: [
      { b: 'Kombi bakımı', m: 'Eşanjör, brülör ve güvenlik kontrolleri yapılır.' },
      { b: 'Arıza onarımı', m: 'Hata kodu, ateşleme ve basınç sorunları yerinde incelenir.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla yıkanır.' },
    ],
    ipucu: 'Merkezimize gelip bilgi almak isterseniz ekip sahada olabileceği için önce WhatsApp’tan yazın; size uygun bir saat söyleriz.',
    sss: [
      { q: 'Adresiniz tam olarak nerede?', a: 'Osmangazi Mahallesi Aşıkpaşa Caddesi 143C, Keçiören’deyiz. Ekip sahada olabileceği için gelmeden önce 0535 721 21 90 numarasından WhatsApp’tan yazmanızı öneririz.' },
      { q: 'Ufuktepe ve Bademlik’e aynı gün servis gelebilir mi?', a: 'Merkezimize çok yakın olduğu için planlama genellikle kolaydır. Kesin saat o günkü yoğunluğa göre WhatsApp’tan netleştirilir.' },
    ],
    komsu: ['etlik', 'kalaba', 'esertepe', 'subayevleri'],
  },
  {
    slug: 'subayevleri', ad: 'Subayevleri', de: 'Subayevleri’nde', ilce: 'kecioren', tip: 'site', prestij: false,
    mahalleler: ['Kavacık Subayevleri'],
    description: 'Subayevleri kombi servisi: Kavacık Subayevleri’ndeki blok ve sitelerde kombi bakımı, arıza onarımı ve petek temizliği için servis kaydı açın.',
    giris: 'Kavacık Subayevleri’ndeki düzenli bloklarda daireler birbirine benzer; kombiler ve tesisatlar da çoğu zaman aynı dönemden kalmadır.',
    doku: [
      'Keçiören’in sakin bölgelerinden olan Subayevleri, planlı biçimde yapılmış bloklar ve geniş yeşil alanlardan oluşur. Dairelerin çoğu bireysel kombiye geçmiştir.',
      'Aynı dönemde yapılmış bloklarda tesisatlar da benzer yıllarda yaşlanır. Petek temizliği ile kombi bakımını aynı ziyarette yaptırmak bu binalarda en verimli yoldur.',
    ],
    isler: [
      { b: 'Kombi ve petek bakımı birlikte', m: 'Aynı ziyarette kombi bakımı ve ilaçsız petek temizliği yapılır.' },
      { b: 'Basınç kaybı', m: 'Vana ve bağlantılardaki kaçaklar bulunur, genleşme tankı kontrol edilir.' },
      { b: 'Yıllık bakım', m: 'Yanma ayarı ve güvenlik kontrolleri sezon öncesinde yapılır.' },
    ],
    ipucu: 'Petek temizliğinden sonra vanaların ayarını değiştirmeyin; teknisyenin dengelediği ayar odaların eşit ısınmasını sağlar.',
    sss: [
      { q: 'Subayevleri’nde komşularla aynı gün servis alabilir miyiz?', a: 'Evet. Aynı bloktaki dairelerin ziyaretleri aynı güne planlanabilir. Daire numaralarını WhatsApp’tan iletmeniz yeterli.' },
      { q: 'Petek temizliğinde ilaç kullanıyor musunuz?', a: 'Hayır. Petekler yerinden sökülmeden, basınçlı hava ve suyla tek tek yıkanır; tesisat temiz suyla doldurulur.' },
    ],
    komsu: ['osmangazi', 'esertepe', 'etlik'],
  },
  {
    slug: 'esertepe', ad: 'Esertepe', de: 'Esertepe’de', ilce: 'kecioren', tip: 'karma', prestij: false,
    mahalleler: ['Esertepe'],
    description: 'Esertepe kombi servisi: Esertepe’deki eski ve yeni binalarda kombi bakımı, arıza onarımı ve petek temizliği için servis kaydı açın.',
    giris: 'Esertepe’de dönüşümle yenilenen binalar ile eski apartmanlar yan yanadır. Hangi binada oturduğunuza göre kombinizin ihtiyacı da değişir.',
    doku: [
      'Keçiören’in tepelik kesimindeki Esertepe; şehre bakan yamaçlarda kurulmuş, hem eski hem yeni konutların bulunduğu mahallelerdir.',
      'Yüksekte kalan binalarda kış rüzgârı ısı kaybını artırır. Eski binalarda tesisat temizliği, yeni binalarda yoğuşmalı kombinin yıllık bakımı en sık istenen işlerdir.',
    ],
    isler: [
      { b: 'Petek temizliği', m: 'Eski binalarda ısınmayan petekler ilaçsız yıkanır.' },
      { b: 'Yoğuşmalı kombi bakımı', m: 'Yeni binalarda eşanjör ve gider bakımı yapılır.' },
      { b: 'Arıza onarımı', m: 'Ateşleme ve sıcak su sorunları yerinde incelenir.' },
    ],
    ipucu: 'Rüzgâr alan cephedeki pencerelerin fitillerini kışa girmeden kontrol edin; kombi ne kadar iyi çalışırsa çalışsın hava kaçağı ısıyı dışarı taşır.',
    sss: [
      { q: 'Esertepe’ye servis ne kadar sürede gelir?', a: 'Merkezimize yakın olduğu için planlama genellikle kolaydır; kesin saat o günkü yoğunluğa göre WhatsApp’tan netleştirilir.' },
      { q: 'Esertepe dışındaki Keçiören mahallelerine de geliyor musunuz?', a: 'Evet. Keçiören’in tüm mahallelerine servis veriyoruz; mahallenizi servis kaydında seçmeniz yeterli.' },
    ],
    komsu: ['osmangazi', 'kuscagiz', 'subayevleri'],
  },
  {
    slug: 'kuscagiz', ad: 'Kuşcağız', de: 'Kuşcağız’da', ilce: 'kecioren', tip: 'apartman', prestij: false,
    mahalleler: ['Kuşcağız'],
    description: 'Kuşcağız kombi servisi: Kuşcağız Mahallesi’ndeki apartmanlarda kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın.',
    giris: 'Kuşcağız’ın sık apartman dokusunda kombi arızaları genellikle ilk soğuklarla birlikte gelir. Sezon öncesi yapılan kısa bir bakım bu yoğunluktan sizi korur.',
    doku: [
      'Kuşcağız, yoğun yapılaşmanın olduğu, çok katlı apartmanlardan oluşan bir Keçiören mahallesidir.',
      'Yaz boyunca kullanılmayan kombilerde pompa sıkışabilir, tesisat hava yapabilir. İlk çalıştırmada sesli çalışma ya da ısınmayan petekler bu yüzden sık görülür.',
    ],
    isler: [
      { b: 'İlk çalıştırma sorunları', m: 'Sıkışan pompa, havalı tesisat ve ateşleme sorunları giderilir.' },
      { b: 'Kombi bakımı', m: 'Yanma ayarı ve güvenlik kontrolleri yapılır.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız yıkanır.' },
    ],
    ipucu: 'Kombiniz ilk çalıştırmada uğulduyor ya da tıkırdıyorsa çoğu zaman tesisatta hava vardır. Peteklerin havasını almak sorunu çözmezse servis kaydı açın.',
    sss: [
      { q: 'Kuşcağız’daki kombim yazdan sonra sesli çalışıyor. Normal mi?', a: 'Tesisatta biriken hava ya da sıkışan pompa sesli çalışmaya yol açabilir. Hava alma çoğu zaman yeterlidir; ses devam ederse pompa yerinde kontrol edilir.' },
      { q: 'Kuşcağız’a aynı gün servis gelebilir mi?', a: 'Kesin saat o günkü yoğunluğa göre WhatsApp’tan netleştirilir. Size uyan saat aralığını servis kaydına yazmanız yeterli.' },
    ],
    komsu: ['esertepe', 'osmangazi'],
  },
];
