// İlçe sayfaları — yalnızca mevcut sitede hizmet verildiği belirtilen 9 ilçe.
// Her sayfanın tanıtım metni, yapı/konut notları ve SSS'si o ilçeye özeldir.
// Mahalle adları ilçenin bilinen semtleridir; adres doğrulaması yapılmadan yeni semt eklenmemelidir.

export const districts = [
  {
    slug: 'kecioren',
    geo: [39.979, 32.866], // ilçe merkezi (hizmet bölgesi haritası)
    path: 'kecioren-kombi-servisi',
    name: 'Keçiören',
    locative: 'Keçiören’de',
    title: 'Keçiören Kombi Servisi | Kombi 7/24 Ankara',
    description:
      'Keçiören kombi servisi: merkezimiz Osmangazi Mahallesi’nde. Etlik, Kalaba, Bağlum ve Aktepe dahil kombi arıza, bakım ve petek temizliği için servis kaydı oluşturun.',
    intro:
      'Kombi 7/24 Ankara’nın adresi Keçiören Osmangazi Mahallesi’ndeki Aşıkpaşa Caddesi’dir. Keçiören, ekibimizin en sık bulunduğu ve en kolay planlama yapabildiğimiz bölgedir.',
    neighborhoods: ['Osmangazi', 'Etlik', 'Kalaba', 'Bağlum', 'Aktepe', 'Şehit Kubilay', 'Ovacık'],
    local: [
      'Keçiören’de yoğun apartman dokusu içinde farklı dönemlerde yapılmış binalar bir arada bulunur. Eski binalarda tesisatın yaşı nedeniyle petek tıkanıklığı ve vana kaynaklı sızıntılar, yeni sitelerde ise yoğuşmalı kombilere özgü sifon ve yoğuşma gideri sorunları sık görülür.',
      'Kış aylarında Etlik ve Bağlum gibi yüksek kesimlerde gece sıcaklıkları belirgin şekilde düşer. Isıtma sezonu başlamadan yapılan bakım, ilk soğuklarda kombinin hazır olmasını sağlar.',
    ],
    faq: [
      {
        q: 'Keçiören’deki adresinize gelerek bilgi alabilir miyim?',
        a: 'Adresimiz Osmangazi Mahallesi Aşıkpaşa Caddesi 143C, Keçiören’dir. Ekip sahada olabileceği için gelmeden önce 0535 721 21 90 numarasından WhatsApp’tan arayıp yazmanızı öneririz.',
      },
      {
        q: 'Keçiören içinde aynı gün servis planlanabilir mi?',
        a: 'Keçiören merkezimize en yakın bölge olduğu için planlama genellikle daha kolaydır. Kesin saat, o günkü yoğunluğa göre telefonda netleştirilir.',
      },
    ],
  },
  {
    slug: 'cankaya',
    geo: [39.9, 32.862], // ilçe merkezi (hizmet bölgesi haritası)
    path: 'cankaya-kombi-servisi',
    name: 'Çankaya',
    locative: 'Çankaya’da',
    title: 'Çankaya Kombi Servisi | Kombi 7/24 Ankara',
    description:
      'Çankaya kombi servisi: Kızılay, Bahçelievler, Ayrancı, Dikmen, Balgat ve Çayyolu’nda kombi arıza tamiri, bakım ve petek temizliği. WhatsApp’tan arayın, yazın ya da online servis kaydı açın.',
    intro:
      'Çankaya, Ankara’nın en kalabalık ve en geniş yerleşim alanlarından biridir. Kızılay’daki eski apartmanlardan Çayyolu’ndaki yeni sitelere kadar çok farklı konut tiplerinde kombi servis talepleri alıyoruz.',
    neighborhoods: ['Kızılay', 'Bahçelievler', 'Ayrancı', 'Dikmen', 'Balgat', 'Çayyolu', 'Ümitköy'],
    local: [
      'Bahçelievler, Ayrancı ve Kızılay çevresinde merkezi sistemden bireysel kombiye geçmiş eski binalar yaygındır. Bu dairelerde tesisatın eski olması, petek temizliği ihtiyacını ve vana kaynaklı basınç kayıplarını öne çıkarır.',
      'Çayyolu ve Ümitköy tarafındaki yeni sitelerde ise yoğuşmalı kombiler çoğunluktadır. Bu cihazlarda yoğuşma giderinin tıkanması ve baca bağlantısından kaynaklanan hatalar, bakımda özellikle kontrol edilen noktalardır.',
    ],
    faq: [
      {
        q: 'Çankaya’da apartman dairemde servis için yöneticiden izin gerekir mi?',
        a: 'Kombi dairenizin içindeyse genellikle izin gerekmez. Petek temizliği gibi işlemlerde bina ortak tesisatına bağlantı yoksa çalışma daire içinde tamamlanır.',
      },
      {
        q: 'Çayyolu ve Ümitköy’e de geliyor musunuz?',
        a: 'Evet, Çayyolu ve Ümitköy Çankaya ilçesi sınırlarındadır ve hizmet bölgemiz içindedir. Planlama, konumunuza ve o günkü yoğunluğa göre yapılır.',
      },
    ],
  },
  {
    slug: 'yenimahalle',
    geo: [39.966, 32.808], // ilçe merkezi (hizmet bölgesi haritası)
    path: 'yenimahalle-kombi-servisi',
    name: 'Yenimahalle',
    locative: 'Yenimahalle’de',
    title: 'Yenimahalle Kombi Servisi | Batıkent, Demetevler | Kombi 7/24 Ankara',
    description:
      'Yenimahalle kombi servisi: Batıkent, Demetevler, Karşıyaka, Şentepe ve İvedik’te kombi tamiri, bakım ve petek temizliği. 7/24 servis talebi.',
    intro:
      'Yenimahalle; Batıkent’in planlı konut alanlarından Demetevler ve Şentepe’nin yoğun apartman dokusuna kadar geniş bir bölgeyi kapsar. Batıkent için ayrı bir sayfa yerine tüm Yenimahalle taleplerini bu sayfada topladık.',
    neighborhoods: ['Batıkent', 'Demetevler', 'Karşıyaka', 'Şentepe', 'İvedik', 'Yenimahalle merkez'],
    local: [
      'Batıkent’teki kooperatif konutlarının önemli bir kısmı benzer dönemlerde inşa edildiği için tesisatları da benzer yaşlardadır. Bu bölgede peteklerin alt kısmının soğuk kalması ve sık su ekleme ihtiyacı gibi tortu ve kaçak kaynaklı şikayetler öne çıkar.',
      'Demetevler ve Şentepe’de dar kombi dolapları ve balkon kapatmalarına monte edilmiş cihazlar sık görülür. Bu yerleşimlerde bakım sırasında cihazın havalandırması ve baca bağlantısı ayrıca kontrol edilir.',
    ],
    faq: [
      {
        q: 'Batıkent hangi ilçede, servis veriyor musunuz?',
        a: 'Batıkent, Yenimahalle ilçesine bağlıdır ve hizmet bölgemiz içindedir. Servis kaydında mahallenizi belirtmeniz yeterlidir.',
      },
      {
        q: 'Balkondaki kombim için ek bir önlem gerekiyor mu?',
        a: 'Kapalı balkona monte edilmiş kombilerde havalandırma ve donma riski önemlidir. Bakım sırasında bu noktalar kontrol edilir ve gerekiyorsa size önerilerde bulunulur.',
      },
    ],
  },
  {
    slug: 'etimesgut',
    geo: [39.946, 32.669], // ilçe merkezi (hizmet bölgesi haritası)
    path: 'etimesgut-kombi-servisi',
    name: 'Etimesgut',
    locative: 'Etimesgut’ta',
    title: 'Etimesgut Kombi Servisi | Eryaman, Elvankent | Kombi 7/24 Ankara',
    description:
      'Etimesgut kombi servisi: Eryaman, Elvankent, Bağlıca ve Göksu’da yoğuşmalı kombi bakımı, arıza tamiri ve petek temizliği. Online servis kaydı oluşturun.',
    intro:
      'Etimesgut, özellikle Eryaman ve Bağlıca tarafında son yıllarda hızla büyüyen yeni konut alanlarıyla öne çıkar. Bu bölgedeki taleplerin önemli bir kısmı yoğuşmalı kombilerin bakım ve ayarıyla ilgilidir.',
    neighborhoods: ['Eryaman', 'Elvankent', 'Bağlıca', 'Göksu', 'Etimesgut merkez'],
    local: [
      'Yeni sitelerde yoğuşmalı kombiler ve yerden ya da panel radyatörlü sistemler yaygındır. Yoğuşmalı kombilerin verimli çalışması için kalorifer sıcaklığının gereğinden yüksek ayarlanmaması ve yoğuşma giderinin açık olması önemlidir.',
      'Eryaman ve Elvankent’teki daha eski bloklarda ise tesisatta tortu birikimi ve genleşme tankı kaynaklı basınç dalgalanmaları sık görülen konulardır.',
    ],
    faq: [
      {
        q: 'Yoğuşmalı kombimin bakımı farklı mı yapılıyor?',
        a: 'Evet. Yoğuşmalı kombilerde standart kontrollere ek olarak sifon ve yoğuşma gideri temizlenir, yanma ayarları cihazın yapısına göre kontrol edilir.',
      },
      {
        q: 'Bağlıca ve Göksu’ya servis geliyor mu?',
        a: 'Bağlıca ve Göksu Etimesgut ilçesi içindedir ve hizmet bölgemize dahildir. Planlama WhatsApp üzerinden, sesli arama ya da mesajla netleştirilir.',
      },
    ],
  },
  {
    slug: 'mamak',
    geo: [39.927, 32.912], // ilçe merkezi (hizmet bölgesi haritası)
    path: 'mamak-kombi-servisi',
    name: 'Mamak',
    locative: 'Mamak’ta',
    title: 'Mamak Kombi Servisi | Kombi 7/24 Ankara',
    description:
      'Mamak kombi servisi: Abidinpaşa, Tuzluçayır, Kayaş, Cengizhan ve Kutludüğün’de kombi arıza tamiri, bakım ve petek temizliği. 7/24 servis talebi alınır.',
    intro:
      'Mamak, eğimli arazisi ve farklı dönemlerden kalma konut dokusuyla Ankara’nın en çeşitli ilçelerinden biridir. Abidinpaşa’dan Kutludüğün’e kadar ilçe genelinde servis talebi alıyoruz.',
    neighborhoods: ['Abidinpaşa', 'Tuzluçayır', 'Kayaş', 'Cengizhan', 'Kutludüğün', 'Demirlibahçe'],
    local: [
      'Yüksek kesimlerde kış aylarında hava sıcaklığı daha hızlı düşer. Dış duvara ya da balkona yakın monte edilmiş kombilerde yoğuşma hortumu ve su bağlantıları donma açısından ayrıca kontrol edilmelidir.',
      'Kentsel dönüşümle yenilenen bölgelerde yeni kombiler ile eski binalardaki uzun süredir kullanılan cihazlar bir arada bulunur. Eski cihazlarda revizyon mu yoksa basit onarım mı gerektiği kontrol sonrasında birlikte değerlendirilir.',
    ],
    faq: [
      {
        q: 'Kombimin hortumu donmuş olabilir mi?',
        a: 'Dışarıya açılan yoğuşma hortumu çok soğuk havalarda donabilir ve kombi arızaya geçebilir. Hortuma müdahale etmeden önce servis kaydı oluşturmanızı ya da bize WhatsApp’tan ulaşmanızı öneririz.',
      },
      {
        q: 'Eski kombim için revizyon mu önerirsiniz?',
        a: 'Bu, kombinin genel durumuna ve parça bulunabilirliğine bağlıdır. Kontrol sonrasında onarım ve revizyon seçeneklerini maliyetleriyle birlikte size anlatırız.',
      },
    ],
  },
  {
    slug: 'sincan',
    geo: [39.969, 32.582], // ilçe merkezi (hizmet bölgesi haritası)
    path: 'sincan-kombi-servisi',
    name: 'Sincan',
    locative: 'Sincan’da',
    title: 'Sincan Kombi Servisi | Yenikent, Fatih | Kombi 7/24 Ankara',
    description:
      'Sincan kombi servisi: Fatih, Pınarbaşı, Yenikent ve Törekent’te kombi bakımı, arıza tamiri, basınç ve su kaçağı sorunları. Servis talebinizi online oluşturun.',
    intro:
      'Sincan, Ankara’nın batısında geniş bir alana yayılan ve hem merkezde hem de Yenikent gibi bölgelerde yoğun konut alanları bulunan bir ilçedir.',
    neighborhoods: ['Sincan merkez', 'Fatih', 'Pınarbaşı', 'Yenikent', 'Törekent'],
    local: [
      'Merkezimizden uzak bir ilçe olduğu için Sincan talepleri, bölgedeki diğer işlerle birlikte planlanır. Servis kaydında mahallenizi ve uygun olduğunuz saat aralığını belirtmeniz planlamayı hızlandırır.',
      'Bölgedeki taleplerde basınç kaybı ve sık su ekleme ihtiyacı öne çıkan konulardandır. Su eklemek geçici bir çözümdür; kaçağın kaynağının bulunması tesisatın uzun vadede korunması için önemlidir.',
    ],
    faq: [
      {
        q: 'Sincan’a servis ne kadar sürede planlanır?',
        a: 'Planlama, o günkü yoğunluğa ve bölgedeki diğer servis kayıtlarına göre yapılır. Telefonda size tahmini zaman bilgisi verilir.',
      },
      {
        q: 'Servis kaydında hangi bilgileri vermeliyim?',
        a: 'Ad soyad, telefon, mahalle, kombi markası ve yaşadığınız sorun yeterlidir. Ekranda hata kodu varsa onu da yazmanız teşhisi kolaylaştırır.',
      },
    ],
  },
  {
    slug: 'altindag',
    geo: [39.946, 32.878], // ilçe merkezi (hizmet bölgesi haritası)
    path: 'altindag-kombi-servisi',
    name: 'Altındağ',
    locative: 'Altındağ’da',
    title: 'Altındağ Kombi Servisi | Ulus, Aydınlıkevler | Kombi 7/24 Ankara',
    description:
      'Altındağ kombi servisi: Ulus, Samanpazarı, Aydınlıkevler ve Karapürçek’te kombi arıza tamiri, parça değişimi ve bakım. Keçiören’deki merkezimize yakın bölge.',
    intro:
      'Altındağ, Ankara’nın tarihi merkezini barındıran ve Keçiören’deki merkezimize komşu bir ilçedir. Ulus ve Samanpazarı çevresinden Aydınlıkevler’e kadar ilçe genelinde hizmet veriyoruz.',
    neighborhoods: ['Ulus', 'Samanpazarı', 'Aydınlıkevler', 'Karapürçek', 'Hacıbayram'],
    local: [
      'Tarihi merkez çevresindeki eski yapılarda kombi dolaplarının dar olması ve baca bağlantılarının sonradan düzenlenmiş olması sık karşılaşılan durumlardır. Bu cihazlarda bakım sırasında havalandırma ve baca bağlantısının görsel kontrolü özellikle önemlidir.',
      'Aydınlıkevler ve Karapürçek gibi yerleşim alanlarında ise uzun yıllardır kullanılan kombilerde parça değişimi ve revizyon talepleri öne çıkar.',
    ],
    faq: [
      {
        q: 'Altındağ’a servis planlaması nasıl yapılıyor?',
        a: 'Altındağ, Keçiören’deki merkezimize komşu olduğu için planlama genellikle kolaydır. Kesin saat telefonda netleştirilir.',
      },
      {
        q: 'Eski binamdaki kombi için baca kontrolü yapılıyor mu?',
        a: 'Bakım ve genel kontrol sırasında kombinin baca bağlantısı ve hava girişi görsel olarak kontrol edilir. Bina bacasıyla ilgili kapsamlı denetim ise ilgili yetkili kuruluşların görev alanındadır.',
      },
    ],
  },
  {
    slug: 'pursaklar',
    geo: [40.037, 32.897], // ilçe merkezi (hizmet bölgesi haritası)
    path: 'pursaklar-kombi-servisi',
    name: 'Pursaklar',
    locative: 'Pursaklar’da',
    title: 'Pursaklar Kombi Servisi | Kombi 7/24 Ankara',
    description:
      'Pursaklar kombi servisi: Pursaklar merkez ve Saray çevresinde kombi bakımı, arıza tamiri ve parça değişimi. Keçiören merkezimize yakın, 7/24 servis talebi.',
    intro:
      'Pursaklar, Keçiören’in kuzeyinde yer alan ve merkezimize yakın ilçelerden biridir. Pursaklar merkezde ve Saray çevresinde servis talebi alıyoruz.',
    neighborhoods: ['Pursaklar merkez', 'Saray'],
    local: [
      'Pursaklar’da son yıllarda inşa edilmiş çok katlı konutlar ve daha eski müstakil yapılar bir arada bulunur. Yeni konutlarda yoğuşmalı kombilerin yıllık bakımı, eski yapılarda ise tesisat kaynaklı ısınma sorunları öne çıkar.',
      'İlçe, kışın şehir merkezine göre daha soğuk olabilir. Isıtma sezonu öncesinde basıncın, genleşme tankının ve kombinin genel durumunun kontrol edilmesi kış ortasında yaşanabilecek kesintileri azaltır.',
    ],
    faq: [
      {
        q: 'Pursaklar’a servis geliyor musunuz?',
        a: 'Evet, Pursaklar hizmet bölgemiz içindedir ve Keçiören’deki merkezimize yakındır. Planlama telefonda netleştirilir.',
      },
      {
        q: 'Kış öncesi kontrol için en uygun zaman ne zaman?',
        a: 'Isıtma sezonu başlamadan, Eylül ve Ekim aylarında bakım ya da kontrol yaptırmak en uygun zamandır.',
      },
    ],
  },
  {
    slug: 'golbasi',
    geo: [39.788, 32.806], // ilçe merkezi (hizmet bölgesi haritası)
    path: 'golbasi-kombi-servisi',
    name: 'Gölbaşı',
    locative: 'Gölbaşı’nda',
    title: 'Gölbaşı Kombi Servisi | İncek | Kombi 7/24 Ankara',
    description:
      'Gölbaşı kombi servisi: Gölbaşı merkez ve İncek çevresinde müstakil ve site konutlarında kombi bakımı, ısınma sorunları ve arıza tamiri. Servis talebi oluşturun.',
    intro:
      'Gölbaşı, merkezimizden uzak ancak hizmet bölgemiz içinde yer alan, müstakil evlerin ve site konutlarının yaygın olduğu bir ilçedir.',
    neighborhoods: ['Gölbaşı merkez', 'İncek'],
    local: [
      'Müstakil ve dubleks konutlarda ısıtılan alan ve petek sayısı daha fazladır; uzun tesisat hatları nedeniyle uzak odalardaki peteklerin geç ısınması sık karşılaşılan bir şikayettir. Bu durumda tesisatın dengesi ve petek vanalarının ayarı da değerlendirilir.',
      'Merkezimize uzak olduğu için Gölbaşı talepleri önceden planlanır. Servis kaydında adres tarifini ve uygun saat aralığını belirtmeniz planlamayı kolaylaştırır.',
    ],
    faq: [
      {
        q: 'Dubleks evimin üst katı ısınmıyor, neden olabilir?',
        a: 'Üst kattaki peteklerde hava birikmesi, tesisatın dengesiz çalışması ya da kombi kapasitesinin ihtiyaca yetmemesi bu duruma yol açabilir. Kontrol sırasında bu noktalar birlikte değerlendirilir.',
      },
      {
        q: 'Gölbaşı’na servis için önceden randevu almam gerekir mi?',
        a: 'Planlamayı kolaylaştırmak için servis kaydı oluşturmanızı ya da WhatsApp’tan arayıp yazmanızı öneririz. Kesin zaman görüşmede netleştirilir.',
      },
    ],
  },
];

export const districtBySlug = Object.fromEntries(districts.map((d) => [d.slug, d]));
