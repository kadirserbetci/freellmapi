// Semt sayfaları, üçüncü bölüm: Yenimahalle, Etimesgut, Mamak, Sincan, Altındağ ve Pursaklar.
// Kurallar semt-sayfalari.mjs başındakiyle aynıdır.

export const semtSayfalari3 = [
  // ------------------------------------------------------------------ Yenimahalle
  {
    slug: 'besevler', ad: 'Beşevler', de: 'Beşevler’de', ilce: 'yenimahalle', tip: 'apartman', prestij: false,
    mahalleler: ['Emniyet'],
    description: 'Beşevler kombi servisi: Emniyet Mahallesi’ndeki aile ve öğrenci dairelerinde kombi bakımı, arıza onarımı ve petek temizliği için servis kaydı açın.',
    giris: 'Beşevler’de üniversite çevresindeki apartmanlarda aileler ile öğrenciler komşudur. Sık el değiştiren dairelerde kombinin bakım geçmişi çoğu zaman bilinmez.',
    doku: [
      'Emniyet Mahallesi sınırlarındaki Beşevler, kampüs çevresinde gelişmiş, eski ve orta yaşlı apartmanlardan oluşan canlı bir semttir.',
      'Kiralık dairelerde kombi yıllarca bakımsız kalabilir. Bakımsız bir kombide eşanjör kirlenir, gaz tüketimi artar ve yanma bozulur. Taşınır taşınmaz yaptırılan bir kontrol, kışı rahat geçirmenin en kolay yoludur.',
    ],
    isler: [
      { b: 'Taşınma sonrası kontrol', m: 'Geçmişi bilinmeyen kombide yanma, baca ve güvenlik kontrolleri yapılır.' },
      { b: 'Kombi bakımı', m: 'Eşanjör ve brülör temizlenir, yanma ayarı yapılır.' },
      { b: 'Sıcak su sorunları', m: 'Ilık gelen ya da kesilen sıcak suyun sebebi yerinde bulunur.' },
    ],
    ipucu: 'Duşta su ılık geliyorsa önce kombinin sıcak su ayarını kontrol edin. Ayar doğruysa ve sorun sürüyorsa plaka eşanjör tıkanmış olabilir; servis kaydı açın.',
    sss: [
      { q: 'Beşevler’deki kiralık dairemde sıcak su ılık geliyor. Neden?', a: 'Sık görülen sebepler plaka eşanjörde kireç, üç yollu vanada sorun ya da yanlış sıcaklık ayarıdır. Teknisyen sebebi yerinde bulur ve işe başlamadan ücreti söyler.' },
      { q: 'Beşevler hangi mahalleye bağlı, servis veriyor musunuz?', a: 'Beşevler, Yenimahalle’nin Emniyet Mahallesi sınırlarındadır. Emniyet Mahallesi’nin tamamına servis veriyoruz.' },
    ],
    komsu: ['yenimahalle-merkez', 'demetevler', 'karsiyaka'],
  },
  {
    slug: 'yenimahalle-merkez', ad: 'Yenimahalle Merkez', de: 'Yenimahalle merkezde', ilce: 'yenimahalle', tip: 'apartman', prestij: false,
    mahalleler: ['Çarşı', 'Ragıp Tüzün'],
    description: 'Yenimahalle merkez kombi servisi: Çarşı ve Ragıp Tüzün mahallelerindeki apartmanlarda kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Yenimahalle’nin çarşı bölgesi, Ankara’nın ilk planlı konut alanlarından birinin kalbidir. Alçak katlı eski binalar ile yenilenen apartmanlar aynı sokakları paylaşır.',
    doku: [
      'Çarşı ve Ragıp Tüzün mahallelerinde bahçeli eski evlerin yerini zamanla apartmanlar almıştır. Bir kısmı yenilenmiş, bir kısmı ilk hâliyle kullanılmaktadır.',
      'Eski binalarda tesisat genellikle kombiden yaşlıdır. Bu yüzden kombi değiştiren ama tesisatı temizletmeyen dairelerde yeni cihaz kısa sürede zorlanabilir.',
    ],
    isler: [
      { b: 'Petek ve tesisat temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla yıkanır.' },
      { b: 'Kombi bakımı', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri yapılır.' },
      { b: 'Arıza onarımı', m: 'Hata kodu veren kombilerde sebep yerinde bulunur.' },
    ],
    ipucu: 'Kombinizi yeni değiştirdiyseniz ilk yıl içinde bir petek temizliği yaptırmak, yeni cihazın eski tesisattan gelen çamurla zorlanmasını önler.',
    sss: [
      { q: 'Yenimahalle’de yeni kombi taktırdım; petek temizliği gerekli mi?', a: 'Eski tesisata bağlanan yeni kombilerde önerilir. Tesisattaki çamur yeni cihazın pompasını ve eşanjörünü zorlar; temizlik bu riski azaltır.' },
      { q: 'Ragıp Tüzün’e de servis veriyor musunuz?', a: 'Evet. Çarşı ve Ragıp Tüzün ile Yenimahalle’nin tüm mahallelerine servis veriyoruz.' },
    ],
    komsu: ['besevler', 'demetevler', 'karsiyaka'],
  },
  {
    slug: 'karsiyaka', ad: 'Karşıyaka', de: 'Karşıyaka’da', ilce: 'yenimahalle', tip: 'karma', prestij: false,
    mahalleler: ['Karşıyaka'],
    description: 'Yenimahalle Karşıyaka kombi servisi: kentsel dönüşümle yenilenen ve eski binalarda kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Yenimahalle’nin Karşıyaka Mahallesi’nde kentsel dönüşüm hızla ilerliyor. Yeni dairelerdeki kombiler genç; eski binalarda ise tesisat yorgun.',
    doku: [
      'Karşıyaka’da gecekondu ve eski binaların yerini yüksek bloklar ve siteler almaktadır. Aynı sokakta hem yeni yoğuşmalı kombiler hem de eski tip cihazlar bulunur.',
      'Yeni binaya taşınan ailelerin en sık yaşadığı sorun, tesisattaki havanın zamanla çıkmasıyla basıncın düşmesidir. Bu çoğu zaman basit bir hava alma işlemiyle çözülür.',
    ],
    isler: [
      { b: 'Yeni kombinin ilk bakımı', m: 'Montaj kalıntıları ve tesisattaki hava temizlenir.' },
      { b: 'Basınç kontrolü', m: 'Hava alınır, genleşme tankı ve bağlantılar kontrol edilir.' },
      { b: 'Petek temizliği', m: 'Eski binalardaki ısınmayan petekler ilaçsız yıkanır.' },
    ],
    ipucu: 'Basınç 1 barın altına düştüyse doldurma musluğuyla 1,5 bara tamamlayın. Bu işlem haftada birden fazla gerekiyorsa servis kaydı açın.',
    sss: [
      { q: 'Karşıyaka’daki yeni dairemde basınç sık düşüyor. Ne yapmalıyım?', a: 'Yeni tesisatta ilk aylarda borulardaki havanın çıkması basıncı düşürebilir. Sorun tekrar ediyorsa kaçak ve genleşme tankı kontrol edilmelidir.' },
      { q: 'Keçiören’deki Karşıyaka ile karıştırılmasın; burası Yenimahalle mi?', a: 'Evet, bu sayfa Yenimahalle’ye bağlı Karşıyaka Mahallesi içindir. Keçiören ve Gölbaşı’ndaki Karşıyaka mahallelerine de servis veriyoruz.' },
    ],
    komsu: ['yenimahalle-merkez', 'besevler', 'ivedik'],
  },
  {
    slug: 'ivedik', ad: 'İvedik', de: 'İvedik’te', ilce: 'yenimahalle', tip: 'karma', prestij: false,
    mahalleler: ['İvedikköy', 'İvedik OSB'],
    description: 'İvedik kombi servisi: İvedikköy’deki konutlarda ve İvedik OSB’deki iş yerlerinde duvar tipi kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'İvedik’te konutlar ile atölyeler, ofisler ve imalathaneler yan yanadır. İş yerlerindeki duvar tipi kombiler, evdekilerden farklı bir kullanım temposuyla çalışır.',
    doku: [
      'İvedikköy’deki konutların yanında İvedik Organize Sanayi Bölgesi’nde çok sayıda iş yeri bulunur. Ofis ve atölyelerde ısınma genellikle duvar tipi kombilerle sağlanır.',
      'Toz ve talaşın olduğu atölyelerde kombinin hava girişi daha hızlı kirlenir. Fan ve brülörün temiz tutulması bu ortamlarda güvenli yanma için özellikle önemlidir.',
    ],
    isler: [
      { b: 'İş yeri kombisi bakımı', m: 'Ofis ve atölyelerdeki kombiler mesai düzenine göre planlanarak bakılır.' },
      { b: 'Fan ve brülör temizliği', m: 'Tozlu ortamlarda kirlenen hava yolları temizlenir.' },
      { b: 'Arıza onarımı', m: 'Ateşleme ve fan arızaları yerinde incelenir.' },
    ],
    ipucu: 'Atölyenizde kombi toz alan bir yerdeyse çevresini temiz tutun ve kombinin altına malzeme istiflemeyin; hava girişinin açık kalması gerekir.',
    sss: [
      { q: 'İvedik OSB’deki iş yerimize servis veriyor musunuz?', a: 'Evet. Duvar tipi kombi kullanılan ofis ve atölyelerde bakım ve onarım yapıyoruz. Ziyaret saati mesainize göre planlanır.' },
      { q: 'Atölyedeki kombinin bakımı ne sıklıkla yapılmalı?', a: 'Yılda bir bakım temel öneridir. Tozlu ortamlarda fan ve hava yolları daha hızlı kirlendiği için bakım sırasında bu kısımlara özellikle bakılır.' },
    ],
    komsu: ['karsiyaka', 'batikent'],
  },

  // ------------------------------------------------------------------ Etimesgut
  {
    slug: 'etimesgut-merkez', ad: 'Etimesgut Merkez', de: 'Etimesgut merkezde', ilce: 'etimesgut', tip: 'karma', prestij: false,
    mahalleler: ['İstasyon', 'Piyade', 'Süvari', 'Topçu'],
    description: 'Etimesgut merkez kombi servisi: İstasyon, Piyade, Süvari ve Topçu mahallelerinde kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Etimesgut’un merkezinde, istasyon çevresinde eski ve yeni binalar bir aradadır. Kombi servisinde ihtiyaç, binanın yaşına göre değişir.',
    doku: [
      'İstasyon, Piyade, Süvari ve Topçu mahalleleri Etimesgut’un ilk yerleşim alanlarıdır. Eski apartmanların yanında yeni yapılan bloklar da çoğalmaktadır.',
      'Eski binalarda petek temizliği ve vana kontrolleri, yeni binalarda yoğuşmalı kombilerin yıllık bakımı en sık istenen işlerdir.',
    ],
    isler: [
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla yıkanır.' },
      { b: 'Kombi bakımı', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri yapılır.' },
      { b: 'Basınç kaybı', m: 'Eski vana ve bağlantılardaki kaçaklar bulunur.' },
    ],
    ipucu: 'Bir peteğin altı soğuk, üstü sıcaksa sorun çoğu zaman çamurdur; yalnızca hava almak bu durumu çözmez.',
    sss: [
      { q: 'Etimesgut merkeze servis ne zaman gelebilir?', a: 'Kesin saat o günkü rota planına göre WhatsApp’tan ya da servis kaydından sonra telefonda netleştirilir.' },
      { q: 'Piyade ve Süvari mahallelerine de geliyor musunuz?', a: 'Evet. İstasyon, Piyade, Süvari ve Topçu ile Etimesgut’un tüm mahallelerine servis veriyoruz.' },
    ],
    komsu: ['goksu', 'seker', 'eryaman'],
  },
  {
    slug: 'goksu', ad: 'Göksu', de: 'Göksu’da', ilce: 'etimesgut', tip: 'site', prestij: false,
    mahalleler: ['Göksu'],
    description: 'Göksu kombi servisi: Göksu Mahallesi’ndeki site ve bloklarda kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın.',
    giris: 'Göksu, büyük parkın çevresinde kurulmuş site ve bloklardan oluşan, aileler için tercih edilen bir mahalledir. Dairelerin çoğu bireysel kombiyle ısınır.',
    doku: [
      'Göksu Parkı çevresindeki sitelerde benzer planlı daireler ve benzer tesisatlar bulunur. Kombiler genellikle mutfak balkonunda yer alır.',
      'Site tipi binalarda ortak bacaya bağlı kombilerin bağlantı sızdırmazlığı, bakımın en önemli güvenlik adımıdır. Kapatılmış balkonlarda havalandırma da ayrıca kontrol edilir.',
    ],
    isler: [
      { b: 'Yıllık bakım', m: 'Yanma ayarı, eşanjör temizliği ve güvenlik kontrolleri yapılır.' },
      { b: 'Baca bağlantısı', m: 'Ortak bacaya bağlı kombilerde bağlantı ve conta kontrol edilir.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden ve ilaçsız yıkanır.' },
    ],
    ipucu: 'Kombinizin bulunduğu kapalı balkonda menfezi kapatmayın; kombi yanma için ortamdan hava alıyorsa bu menfez güvenliğiniz içindir.',
    sss: [
      { q: 'Göksu’daki sitemizde birçok daire aynı kombiyi kullanıyor. Toplu bakım olur mu?', a: 'Evet. Aynı site veya bloktaki dairelerin bakımı aynı güne planlanabilir. Daire listesini WhatsApp’tan iletmeniz yeterli.' },
      { q: 'Kombi bakımında baca da kontrol ediliyor mu?', a: 'Evet. Baca bağlantısı ve sızdırmazlık, her bakımın güvenlik adımlarındandır.' },
    ],
    komsu: ['etimesgut-merkez', 'eryaman', 'seker'],
  },
  {
    slug: 'seker', ad: 'Şeker', de: 'Şeker Mahallesi’nde', ilce: 'etimesgut', tip: 'karma', prestij: false,
    mahalleler: ['Şeker'],
    description: 'Etimesgut Şeker Mahallesi kombi servisi: eski lojmanlardan yeni sitelere kombi bakımı, arıza onarımı ve petek temizliği için servis kaydı açın.',
    giris: 'Etimesgut’un Şeker Mahallesi’nde eski binalar ile yeni siteler bir aradadır. Eski tesisatların temizliği ile yeni kombilerin bakımı aynı mahallede yan yana istenir.',
    doku: [
      'Şeker Mahallesi, zaman içinde yeni konut projeleriyle büyümüştür. Eski bloklarda tesisatlar yaşlı, yeni sitelerde kombiler yenidir.',
      'Eski bloklarda bireysel kombiye sonradan geçilmiş dairelerde petekler çoğunlukla ilk günkü hâliyle kullanılır. Bu petekleri yerinden sökmeden temizlemek mümkündür.',
    ],
    isler: [
      { b: 'Petek temizliği', m: 'Eski peteklerdeki çamur, sökülmeden ve ilaçsız atılır.' },
      { b: 'Yoğuşmalı kombi bakımı', m: 'Yeni sitelerdeki cihazların eşanjör ve gider bakımı yapılır.' },
      { b: 'Arıza onarımı', m: 'Ateşleme, basınç ve sıcak su sorunları yerinde incelenir.' },
    ],
    ipucu: 'Eski peteklerde hava alma tapası paslanmış olabilir. Zorlamadan önce servis kaydı açın; kırılan bir tapa su kaçağına yol açar.',
    sss: [
      { q: 'Şeker Mahallesi’ndeki eski peteklerimiz değiştirilmeli mi?', a: 'Delik veya ciddi paslanma yoksa çoğu zaman temizlenerek kullanılabilir. Teknisyen petekleri inceleyip değişimin gerekip gerekmediğini nedenleriyle söyler.' },
      { q: 'Şeker Mahallesi’ne servis veriyor musunuz?', a: 'Evet. Şeker Mahallesi ile Etimesgut’un tüm mahallelerine servis veriyoruz.' },
    ],
    komsu: ['etimesgut-merkez', 'goksu'],
  },
  {
    slug: 'yapracik', ad: 'Yapracık', de: 'Yapracık’ta', ilce: 'etimesgut', tip: 'site', prestij: false,
    mahalleler: ['Yapracık'],
    description: 'Yapracık kombi servisi: toplu konut ve sitelerde kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın veya servis kaydı açın.',
    giris: 'Yapracık, toplu konut projeleriyle şehrin batısında hızla büyüyen bir yerleşimdir. Benzer dairelerde benzer kombiler, benzer bakım ihtiyaçları doğurur.',
    doku: [
      'Etimesgut’un batı ucundaki Yapracık’ta yüksek bloklardan oluşan toplu konutlar çoğunluktadır. Dairelerin büyük kısmı bireysel kombiyle ısınır.',
      'Şehir merkezine uzak, açık bir arazide kurulduğu için kış rüzgârı burada daha etkilidir. Yüksek katlardaki dairelerde kombinin doğru ayarlanması konforu doğrudan belirler.',
    ],
    isler: [
      { b: 'Yıllık bakım', m: 'Yanma ayarı ve güvenlik kontrolleri sezon öncesinde yapılır.' },
      { b: 'Isı ayarı', m: 'Su sıcaklığı ve petek vanaları dairenin ihtiyacına göre ayarlanır.' },
      { b: 'Arıza onarımı', m: 'Hata kodu, ateşleme ve basınç sorunları yerinde incelenir.' },
    ],
    ipucu: 'Servis kaydında blok ve daire numarasını eksiksiz yazın. Büyük toplu konutlarda bu bilgi teknisyenin sizi hızlı bulmasını sağlar.',
    sss: [
      { q: 'Yapracık’a servis ne zaman gelebilir?', a: 'Yapracık’a servis rota planına göre verilir. Kesin gün ve saat WhatsApp’tan ya da servis kaydından sonra telefonda netleştirilir.' },
      { q: 'Yüksek kattaki dairem ısınmıyor. Kombi yetersiz mi?', a: 'Her zaman değil. Önce peteklerin tam ısınıp ısınmadığına ve tesisat dengesine bakılır. Kombinin kapasitesi gerçekten yetersizse teknisyen bunu açıkça söyler.' },
    ],
    komsu: ['eryaman', 'elvankent'],
  },

  // ------------------------------------------------------------------ Mamak
  {
    slug: 'kayas', ad: 'Kayaş', de: 'Kayaş’ta', ilce: 'mamak', tip: 'karma', prestij: false,
    mahalleler: ['Kayaş', 'Küçük Kayaş'],
    description: 'Kayaş kombi servisi: Kayaş ve Küçük Kayaş’taki yeni siteler ve eski binalarda kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Kayaş, Mamak’ın doğusunda yeni konut projeleriyle hızla değişen bir semttir. Yeni sitelerdeki kombilerle eski evlerdeki cihazlar farklı bakım ister.',
    doku: [
      'Kayaş ve Küçük Kayaş’ta eski müstakil evler ve küçük apartmanların yanında son yıllarda yapılan siteler çoğalmıştır.',
      'Yeni sitelerde yoğuşmalı kombilerin gider ve sifon bakımı, eski evlerde ise tesisat ve petek temizliği öne çıkar.',
    ],
    isler: [
      { b: 'Yoğuşmalı kombi bakımı', m: 'Eşanjör, brülör, gider ve sifon temizlenir.' },
      { b: 'Petek temizliği', m: 'Eski tesisatlarda ısınmayan petekler ilaçsız yıkanır.' },
      { b: 'Arıza onarımı', m: 'Ateşleme ve basınç sorunları yerinde incelenir.' },
    ],
    ipucu: 'Yoğuşmalı kombinizin gider hortumu açık bir yerden geçiyorsa kışın donmaya karşı yalıtılmasını isteyin.',
    sss: [
      { q: 'Kayaş’taki yeni sitede kombim soğuk sabahlarda duruyor. Neden?', a: 'En sık sebep donmuş ya da tıkanmış yoğuşma gideridir. Gider açıldığında kombi genellikle yeniden çalışır; tekrar etmemesi için hattın yalıtımı gözden geçirilir.' },
      { q: 'Küçük Kayaş’a da servis veriyor musunuz?', a: 'Evet. Kayaş ve Küçük Kayaş ile Mamak’ın tüm mahallelerine servis veriyoruz.' },
    ],
    komsu: ['abidinpasa', 'demirlibahce', 'lalahan'],
  },
  {
    slug: 'demirlibahce', ad: 'Demirlibahçe', de: 'Demirlibahçe’de', ilce: 'mamak', tip: 'apartman', prestij: false,
    mahalleler: ['Demirlibahçe'],
    description: 'Demirlibahçe kombi servisi: Demirlibahçe’deki apartmanlarda kombi bakımı, arıza onarımı ve petek temizliği için WhatsApp’tan yazın veya servis kaydı açın.',
    giris: 'Demirlibahçe, Mamak’ın şehir merkezine yakın, yoğun apartman dokusuna sahip mahallelerinden biridir. Kombi bakımı ile petek temizliği burada çoğu zaman birlikte istenir.',
    doku: [
      'Demirlibahçe’de farklı dönemlerden kalma çok katlı apartmanlar bulunur. Dairelerin çoğu bireysel kombiyle ısınır ve tesisatlar binanın yaşını taşır.',
      'Eski tesisatta dolaşan çamur kombinin pompasını ve eşanjörünü zorlar. Kombi bakımı ile petek temizliğini aynı ziyarette yaptırmak, iki işi ayrı yaptırmaktan daha verimlidir.',
    ],
    isler: [
      { b: 'Kombi ve petek bakımı birlikte', m: 'Aynı ziyarette kombi bakımı ve ilaçsız petek temizliği yapılır.' },
      { b: 'Basınç kaybı', m: 'Vana ve bağlantılardaki kaçaklar bulunur.' },
      { b: 'Arıza onarımı', m: 'Hata kodu veren kombilerde sebep yerinde bulunur.' },
    ],
    ipucu: 'Kombi ekranındaki hata kodunun fotoğrafını WhatsApp’tan gönderin; teknisyen sorunu önceden değerlendirip gerekli parçayla gelebilir.',
    sss: [
      { q: 'Demirlibahçe’de kombi bakımı ile petek temizliği aynı gün yapılır mı?', a: 'Evet ve öneriyoruz. Temizlenen tesisat kombiyi korur, iki işin aynı ziyarette yapılması da zaman kazandırır.' },
      { q: 'Demirlibahçe’ye aynı gün servis gelebilir mi?', a: 'Kesin saat o günkü yoğunluğa göre WhatsApp’tan netleştirilir.' },
    ],
    komsu: ['abidinpasa', 'kayas', 'huseyingazi'],
  },
  {
    slug: 'huseyingazi', ad: 'Hüseyingazi', de: 'Hüseyingazi’de', ilce: 'mamak', tip: 'karma', prestij: false,
    mahalleler: ['Hüseyingazi'],
    description: 'Hüseyingazi kombi servisi: yamaçtaki eski evlerden yeni bloklara kombi bakımı, arıza onarımı ve petek temizliği için servis kaydı açın.',
    giris: 'Hüseyingazi, Mamak’ın yamaçlarına kurulmuş, eski evlerin yerini zamanla yeni blokların aldığı bir mahalledir. Yüksekte kalan evlerde kışlar daha sert geçer.',
    doku: [
      'Hüseyingazi Tepesi’nin eteklerine yayılan mahallede tek katlı eski evler, küçük apartmanlar ve dönüşümle yapılan yeni bloklar bir aradadır.',
      'Yamaçtaki evlerde rüzgâr ve soğuk ısı kaybını artırır. Kombinin bakımlı ve doğru ayarlı olması, aynı ısınma için daha az gaz harcanmasını sağlar.',
    ],
    isler: [
      { b: 'Kış öncesi bakım', m: 'Soğuklar başlamadan yanma ayarı ve güvenlik kontrolleri yapılır.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla yıkanır.' },
      { b: 'Arıza onarımı', m: 'Ateşleme ve basınç sorunları yerinde incelenir.' },
    ],
    ipucu: 'Rüzgâr alan cephedeki odalarda pencere fitillerini kışa girmeden yenileyin; kombinin ürettiği ısıyı içeride tutmanın en ucuz yolu budur.',
    sss: [
      { q: 'Hüseyingazi’deki evime servis gelebilir mi?', a: 'Evet. Hüseyingazi ile Mamak’ın tüm mahallelerine servis veriyoruz; kesin saat WhatsApp’tan netleştirilir.' },
      { q: 'Kombi bakımı gaz faturasını düşürür mü?', a: 'Kirli bir eşanjör ve bozuk yanma ayarı aynı ısı için daha çok gaz harcatır. Bakım bu kayıpları giderir; farkın ne kadar olacağı cihazın durumuna ve kullanımınıza bağlıdır.' },
    ],
    komsu: ['demirlibahce', 'abidinpasa'],
  },
  {
    slug: 'lalahan', ad: 'Lalahan', de: 'Lalahan’da', ilce: 'mamak', tip: 'villa', prestij: false,
    mahalleler: ['Lalahan', 'Kutludüğün', 'Bayındır', 'Yeni Bayındır'],
    description: 'Lalahan kombi servisi: Lalahan, Kutludüğün, Bayındır ve Yeni Bayındır’daki müstakil evlerde kombi bakımı ve arıza onarımı, randevuyla.',
    giris: 'Lalahan ve çevresindeki kırsal mahallelerde müstakil evler çoğunluktadır. Merkeze uzak olduğu için servisi randevuyla ve tek ziyarette eksiksiz yapacak şekilde planlarız.',
    doku: [
      'Mamak’ın doğusundaki Lalahan, Kutludüğün, Bayındır ve Yeni Bayındır; bahçeli müstakil evlerin ve küçük yerleşimlerin olduğu kırsal mahallelerdir.',
      'Müstakil evlerde tesisatın tamamı ev sahibine aittir ve dış duvarlardan geçen hatlar kışın donma riski taşır. Ziyarette kombiyle birlikte bu hatları da kontrol ederiz.',
    ],
    isler: [
      { b: 'Kombi ve tesisat kontrolü', m: 'Kombi bakımıyla birlikte petek, vana ve dış hatlar gözden geçirilir.' },
      { b: 'Donma önlemleri', m: 'Dış duvardaki hatlar ve yoğuşma gideri soğuğa karşı kontrol edilir.' },
      { b: 'Arıza onarımı', m: 'Ateşleme ve basınç sorunları yerinde incelenir.' },
    ],
    ipucu: 'Uzun süre boş kalacak bir evde kombiyi tamamen kapatmayın; donma koruma modunda bırakın ve elektriğini kesmeyin.',
    sss: [
      { q: 'Lalahan’a servis nasıl planlanıyor?', a: 'Kırsal mahallelere servis, rota planına göre önceden randevuyla verilir. Kombinizin markasını ve sorunu önceden iletirseniz teknisyen gerekli parçayla gelir.' },
      { q: 'Kutludüğün ve Bayındır’a da geliyor musunuz?', a: 'Evet. Lalahan, Kutludüğün, Bayındır ve Yeni Bayındır mahallelerine randevuyla servis veriyoruz.' },
    ],
    komsu: ['kayas'],
  },

  // ------------------------------------------------------------------ Sincan
  {
    slug: 'sincan-merkez', ad: 'Sincan Merkez', de: 'Sincan merkezde', ilce: 'sincan', tip: 'apartman', prestij: false,
    mahalleler: ['Atatürk', 'Fatih', 'Pınarbaşı', 'Mevlana', 'Plevne'],
    description: 'Sincan merkez kombi servisi: Atatürk, Fatih, Pınarbaşı, Mevlana ve Plevne mahallelerinde kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Sincan merkezin yoğun apartman dokusunda kış başında kombi arızaları belirgin biçimde artar. Sezon öncesi bakım, bu yoğunluğa yakalanmamanın en kolay yoludur.',
    doku: [
      'Atatürk, Fatih, Pınarbaşı, Mevlana ve Plevne; Sincan’ın çarşı çevresindeki, çok katlı apartmanların yoğun olduğu merkez mahalleleridir.',
      'İlk soğuklarla birlikte en sık gelen kayıtlar basınç kaybı ve ateşleme sorunlarıdır. Bunların önemli bir kısmı yaz boyunca kapalı kalan kombinin bakım görmeden çalıştırılmasından kaynaklanır.',
    ],
    isler: [
      { b: 'Sezon öncesi bakım', m: 'Pompa, basınç ve ateşleme soğuklar başlamadan kontrol edilir.' },
      { b: 'Basınç kaybı', m: 'Kaçak noktası bulunur, genleşme tankı kontrol edilir.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden ve ilaçsız yıkanır.' },
    ],
    ipucu: 'Bakımı eylül ya da ekim ayında yaptırırsanız hem ilk soğuklara hazır olursunuz hem de kış ortasındaki yoğun dönemde beklemezsiniz.',
    sss: [
      { q: 'Sincan merkeze servis ne zaman gelebilir?', a: 'Kesin saat o günkü rota planına göre WhatsApp’tan ya da servis kaydından sonra telefonda netleştirilir.' },
      { q: 'Kombim basınç kaybediyor, su ekleyerek kullanabilir miyim?', a: 'Kısa süre için basıncı 1,5 bara tamamlayabilirsiniz. Ancak sık su eklemek gerekiyorsa tesisatta kaçak vardır; giderilmeden sürekli su eklemek kombiye zarar verebilir.' },
    ],
    komsu: ['torekent', 'yenikent'],
  },
  {
    slug: 'yenikent', ad: 'Yenikent', de: 'Yenikent’te', ilce: 'sincan', tip: 'karma', prestij: false,
    mahalleler: ['29 Ekim', 'Adalet', 'Fevzi Çakmak', 'Menderes', 'Mustafa Kemal'],
    description: 'Yenikent kombi servisi: 29 Ekim, Adalet, Fevzi Çakmak, Menderes ve Mustafa Kemal mahallelerinde kombi bakımı ve arıza onarımı, randevuyla.',
    giris: 'Sincan’ın batısındaki Yenikent, merkeze uzak ama kendi içinde büyük bir yerleşimdir. Servisi rota planına göre, tek ziyarette eksiksiz yapacak şekilde düzenleriz.',
    doku: [
      'Yenikent semtinde apartmanlar, müstakil evler ve yeni konut projeleri bir aradadır. 29 Ekim, Adalet, Fevzi Çakmak, Menderes ve Mustafa Kemal semtin başlıca mahalleleridir.',
      'Uzak bölgelerde ikinci ziyarete gerek kalmaması için kombinizin markasını, modelini ve sorunu önceden almak işimizi kolaylaştırır.',
    ],
    isler: [
      { b: 'Kombi bakımı', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri yapılır.' },
      { b: 'Arıza onarımı', m: 'Ateşleme, basınç ve sıcak su sorunları yerinde incelenir.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla yıkanır.' },
    ],
    ipucu: 'Servis kaydına kombinizin etiketindeki marka ve modeli yazın; etiketi bulamazsanız kombinin fotoğrafını WhatsApp’tan göndermeniz yeterli.',
    sss: [
      { q: 'Yenikent’e servis ne zaman gelebilir?', a: 'Yenikent’e servis, gün içindeki rota planına göre önceden randevuyla verilir. Kesin saat telefonda netleştirilir.' },
      { q: 'Yenikent’in diğer mahallelerine de geliyor musunuz?', a: 'Evet. Yenikent semtindeki tüm mahallelere randevuyla servis veriyoruz.' },
    ],
    komsu: ['sincan-merkez', 'temelli'],
  },
  {
    slug: 'temelli', ad: 'Temelli', de: 'Temelli’de', ilce: 'sincan', tip: 'villa', prestij: false,
    mahalleler: ['Cumhuriyet', 'Gazi', 'Hürriyet', 'İstiklal', 'Malıköy'],
    description: 'Temelli kombi servisi: Cumhuriyet, Gazi, Hürriyet, İstiklal ve Malıköy’deki ev ve iş yerlerinde kombi bakımı ve arıza onarımı, randevuyla.',
    giris: 'Temelli, Ankara’nın batı ucunda, müstakil evler ve sanayi bölgeleriyle büyüyen bir semttir. Uzak olduğu için servisi önceden randevuyla planlarız.',
    doku: [
      'Temelli’de bahçeli müstakil evler ve az katlı binaların yanında organize sanayi bölgelerindeki iş yerleri bulunur. Konutlarda ve ofislerde duvar tipi kombiler yaygındır.',
      'Açık arazide kışlar sert geçer. Müstakil evlerde dış hatların donmaya karşı korunması, kombinin kendisi kadar önemlidir.',
    ],
    isler: [
      { b: 'Kombi ve tesisat kontrolü', m: 'Kombiyle birlikte dış hatlar ve petekler gözden geçirilir.' },
      { b: 'İş yeri kombisi', m: 'Sanayi bölgesindeki ofislerde bakım ve onarım mesaiye göre planlanır.' },
      { b: 'Donma önlemleri', m: 'Soğuğa açık hatlar ve yoğuşma gideri kontrol edilir.' },
    ],
    ipucu: 'Uzak bölgelerde kombinizin fotoğrafını ve hata kodunu önceden göndermeniz, teknisyenin doğru parçayla tek seferde gelmesini sağlar.',
    sss: [
      { q: 'Temelli’ye servis veriyor musunuz?', a: 'Evet. Temelli’ye servis, rota planına göre önceden randevuyla verilir. Kesin gün ve saat telefonda netleştirilir.' },
      { q: 'Malıköy’deki iş yerimize de gelir misiniz?', a: 'Evet. Duvar tipi kombi kullanılan iş yerlerinde bakım ve onarım yapıyoruz; ziyaret randevuyla planlanır.' },
    ],
    komsu: ['yenikent', 'sincan-merkez'],
  },

  // ------------------------------------------------------------------ Altındağ
  {
    slug: 'ulus', ad: 'Ulus', de: 'Ulus’ta', ilce: 'altindag', tip: 'apartman', prestij: false,
    mahalleler: ['Hacı Bayram', 'Kale'],
    description: 'Ulus kombi servisi: Hacı Bayram ve Kale mahallelerindeki tarihî dokuda ev ve iş yerlerinin kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Ulus, Ankara’nın tarihî merkezidir. Eski yapılar, han ve iş yerleri ile konutlar iç içedir; kombi servisi burada dar sokaklara ve park koşullarına göre planlanır.',
    doku: [
      'Hacı Bayram ve Kale mahallelerinde yüzyıllık sokaklar, restore edilmiş evler ve eski iş hanları bir aradadır. Bazı yapılarda kombi sonradan, sınırlı alana yerleştirilmiştir.',
      'Dar alana yerleştirilmiş kombilerde havalandırma ve baca bağlantısı güvenli yanmanın şartıdır. Bakım sırasında bu koşullar özellikle kontrol edilir.',
    ],
    isler: [
      { b: 'Baca ve havalandırma', m: 'Sınırlı alana yerleştirilmiş kombilerde hava girişi ve baca bağlantısı denetlenir.' },
      { b: 'İş yeri kombisi', m: 'Dükkân ve ofislerdeki kombilerin bakımı mesaiye göre planlanır.' },
      { b: 'Arıza onarımı', m: 'Ateşleme ve basınç sorunları yerinde incelenir.' },
    ],
    ipucu: 'Dar sokaklarda araçla yaklaşmak zor olabilir. Servis kaydına binanın girişini ve en yakın durma noktasını yazmanız ziyareti kısaltır.',
    sss: [
      { q: 'Ulus’taki dükkânımızın kombisine bakabilir misiniz?', a: 'Evet. Duvar tipi kombi kullanılan dükkân ve ofislerde bakım ve onarım yapıyoruz; ziyaret saati mesainize göre planlanır.' },
      { q: 'Eski bir binada kombi kullanmak güvenli mi?', a: 'Kombinin bulunduğu alan yeterli havalandırma alıyor ve baca bağlantısı uygunsa güvenle kullanılabilir. Bakımda bu koşullar kontrol edilir; risk varsa size açıkça söylenir.' },
    ],
    komsu: ['hacettepe', 'aydinlikevler'],
  },
  {
    slug: 'hacettepe', ad: 'Hacettepe', de: 'Hacettepe’de', ilce: 'altindag', tip: 'apartman', prestij: false,
    mahalleler: ['Hacettepe'],
    description: 'Hacettepe kombi servisi: Hacettepe Mahallesi’ndeki eski ve restore edilmiş binalarda kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Hacettepe, Samanpazarı ile hastaneler bölgesi arasında, eski Ankara evlerinin ve apartmanlarının bulunduğu köklü bir mahalledir.',
    doku: [
      'Yokuşlu sokaklara yerleşmiş Hacettepe’de restore edilmiş eski evler, küçük apartmanlar ve öğrenci daireleri bir aradadır.',
      'Restore edilmiş eski evlerde tesisat genellikle yenilenmiştir ama kombinin yeri sınırlıdır. Bu evlerde havalandırma ve baca bağlantısı bakımın en önemli kalemleridir.',
    ],
    isler: [
      { b: 'Kombi bakımı', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri yapılır.' },
      { b: 'Havalandırma kontrolü', m: 'Sınırlı alanlardaki kombilerde hava girişi denetlenir.' },
      { b: 'Petek temizliği', m: 'Eski apartmanlarda ısınmayan petekler ilaçsız yıkanır.' },
    ],
    ipucu: 'Kombiniz banyoda ya da küçük bir dolaptaysa ortamın havalandırmasını kapatmayın; kombinin güvenli çalışması buna bağlıdır.',
    sss: [
      { q: 'Hacettepe’deki eski evimizde kombi banyoda. Sorun olur mu?', a: 'Kombinin tipi ve ortamın havalandırması belirleyicidir. Bakım sırasında cihazın bulunduğu yer, baca bağlantısı ve hava girişi kontrol edilir; uygun değilse size açıkça söylenir.' },
      { q: 'Hacettepe’ye servis veriyor musunuz?', a: 'Evet. Hacettepe ile Altındağ’ın tüm mahallelerine servis veriyoruz.' },
    ],
    komsu: ['ulus', 'aydinlikevler'],
  },

  // ------------------------------------------------------------------ Pursaklar
  {
    slug: 'pursaklar-merkez', ad: 'Pursaklar Merkez', de: 'Pursaklar merkezde', ilce: 'pursaklar', tip: 'site', prestij: false,
    mahalleler: ['Merkez', 'Fatih', 'Yunus Emre', 'Tevfik İleri'],
    description: 'Pursaklar merkez kombi servisi: Merkez, Fatih, Yunus Emre ve Tevfik İleri’deki yeni ve eski binalarda kombi bakımı ve arıza onarımı.',
    giris: 'Pursaklar, son yıllarda hızla büyüyen bir ilçe. Merkezdeki yeni sitelerde yoğuşmalı kombiler, eski binalarda ise yorgun tesisatlar servis ihtiyacını belirler.',
    doku: [
      'Merkez, Fatih, Yunus Emre ve Tevfik İleri mahallelerinde yeni siteler ile eski apartmanlar bir aradadır. Yeni binalarda yoğuşmalı kombiler yaygındır.',
      'Keçiören’deki merkezimize yakın olduğu için Pursaklar’a servisi çoğu zaman kolay planlarız.',
    ],
    isler: [
      { b: 'Yoğuşmalı kombi bakımı', m: 'Eşanjör, brülör, gider ve sifon temizlenir.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden, ilaçsız; basınçlı hava ve suyla yıkanır.' },
      { b: 'Arıza onarımı', m: 'Hata kodu veren kombilerde sebep yerinde bulunur.' },
    ],
    ipucu: 'Yeni dairenizdeki kombinin garanti belgesini saklayın; bakım sırasında teknisyen garanti şartlarına uygun hareket edilmesi için bu bilgiyi sorabilir.',
    sss: [
      { q: 'Pursaklar’a aynı gün servis gelebilir mi?', a: 'Merkezimize yakın olduğu için planlama genellikle kolaydır. Kesin saat o günkü yoğunluğa göre WhatsApp’tan netleştirilir.' },
      { q: 'Garantideki kombime bakım yaparsanız garanti bozulur mu?', a: 'Bazı üreticiler garantinin devamı için bakımın kendi yetkili servislerince yapılmasını şart koşar. Biz üreticilerin yetkili servisi değiliz; garanti belgenizdeki şartları kontrol etmenizi öneririz.' },
    ],
    komsu: ['saray'],
  },
  {
    slug: 'saray', ad: 'Saray', de: 'Saray’da', ilce: 'pursaklar', tip: 'karma', prestij: false,
    mahalleler: ['Saray Cumhuriyet', 'Saray Fatih', 'Saray Gümüşoluk', 'Saray Osmangazi'],
    description: 'Saray kombi servisi: Saray Cumhuriyet, Saray Fatih, Saray Gümüşoluk ve Saray Osmangazi’de kombi bakımı, arıza onarımı ve petek temizliği.',
    giris: 'Pursaklar’ın kuzeyindeki Saray, dört mahalleden oluşan, eski evlerle yeni konutların bir arada olduğu bir semttir.',
    doku: [
      'Saray Cumhuriyet, Saray Fatih, Saray Gümüşoluk ve Saray Osmangazi; müstakil evler, küçük apartmanlar ve yeni konut projelerinden oluşur.',
      'Müstakil evlerde kombiyle birlikte tesisatın tamamı ev sahibine aittir. Ziyarette kombiyi, petekleri ve dış hatları birlikte kontrol ederiz.',
    ],
    isler: [
      { b: 'Kombi bakımı', m: 'Yanma ayarı, eşanjör ve güvenlik kontrolleri yapılır.' },
      { b: 'Tesisat kontrolü', m: 'Müstakil evlerde petek, vana ve dış hatlar gözden geçirilir.' },
      { b: 'Petek temizliği', m: 'Petekler sökülmeden ve ilaçsız yıkanır.' },
    ],
    ipucu: 'Müstakil evinizde dış duvardan geçen hatlar varsa kışa girmeden yalıtımını kontrol ettirin; donan bir hat kombiyi de durdurur.',
    sss: [
      { q: 'Saray’a servis ne zaman gelebilir?', a: 'Saray mahallelerine servis rota planına göre verilir; kesin saat telefonda netleştirilir.' },
      { q: 'Saray Gümüşoluk’a da geliyor musunuz?', a: 'Evet. Saray’ın dört mahallesine de servis veriyoruz.' },
    ],
    komsu: ['pursaklar-merkez'],
  },
];
