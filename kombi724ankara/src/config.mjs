// İşletme bilgileri — tek kaynak.
// Buradaki bilgiler mevcut kombi724ankara.com sitesinden (Ağustos 2026 sürümü)
// alınmıştır. Boş bırakılan alanlar doğrulanmadığı için uydurulmamıştır;
// işletme tarafından doldurulduğunda site otomatik olarak kullanır.

export const site = {
  name: 'Kombi 7/24 Ankara',
  domain: 'kombi724ankara.com',
  // Mevcut sitede canonical alan adı www'suz sürümdür; www → kök alan adına 301 ile gider.
  url: 'https://kombi724ankara.com',
  lang: 'tr',
  locale: 'tr_TR',
  themeColor: '#0b2545',

  phone: {
    display: '0535 721 21 90',
    e164: '+905357212190',
  },
  whatsapp: {
    number: '905357212190',
    // WhatsApp > Aramalar > Arama bağlantısı oluştur (sesli) ile alınan https://call.whatsapp.com/voice/... bağlantısı.
    // Boşsa arama düğmeleri WhatsApp sohbetini açar; müşteri sohbetteki telefon simgesiyle sesli arar.
    callLink: 'https://call.whatsapp.com/voice/A24nIsHBEexOojp3y5CLFN',
    defaultMessage:
      'Merhaba, Kombi 7/24 Ankara internet sitesi üzerinden ulaşıyorum. Kombimle ilgili teknik servis desteği almak istiyorum.',
  },
  // Mevcut sitede e-posta adresi yayınlanmıyor. Eklenirse footer, iletişim ve şemada görünür.
  email: '',

  address: {
    street: 'Osmangazi Mahallesi Aşıkpaşa Caddesi 143C',
    district: 'Keçiören',
    city: 'Ankara',
    postalCode: '06280',
    country: 'TR',
  },
  geo: { lat: 40.0119148, lng: 32.8632261 },
  mapsUrl: 'https://maps.app.goo.gl/4jsDKbn8ioku2HZf9',
  // Google İşletme Profili (harita gömme kodundaki CID'den)
  mapsCidUrl: 'https://www.google.com/maps?cid=7141340254868759488',

  hours: {
    label: '7 gün 24 saat',
    short: '7/24',
    schema: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' }],
  },

  // Mevcut sitedeki şemada yer alan ödeme yöntemleri.
  paymentAccepted: 'Nakit, Kredi Kartı, Havale',

  // İşletmenin sosyal medya hesapları. Alt bilgide, iletişim sayfasında ve şemada (sameAs) görünür.
  // TikTok eklemek için: { name: 'TikTok', handle: '@…', url: 'https://www.tiktok.com/@…', icon: 'tiktok' }
  social: [
    { name: 'Instagram', handle: '@kombi724ankara', url: 'https://www.instagram.com/kombi724ankara/', icon: 'instagram' },
    { name: 'Facebook', handle: 'Kombi 7/24 Ankara', url: 'https://www.facebook.com/profile.php?id=61596321075640', icon: 'facebook' },
  ],

  // Bağımsız servis bildirimi (brif 4.3): metin birebir korunur. Her sayfanın alt bilgisinde,
  // marka ve hata kodu sayfalarının üst kısmında gösterilir.
  independentNotice:
    'Kombi 7/24 Ankara bağımsız bir kombi teknik servisidir; adı geçen markaların yetkili servisi değildir. Marka adları yalnızca hizmet verdiğimiz cihazları belirtmek için kullanılır. Garanti süresi devam eden cihazlarda garanti şartlarınızı kontrol edin.',

  // Ana sayfa kapağındaki vaat cümlesi. Doğrulanabilir çalışma ilkelerine dayanır (abartı yok).
  // Değiştirmek için alternatiflerden birini buraya taşıyın.
  // İşletme sahibinin seçtiği vaat cümlesi (birebir).
  heroPromise: 'Ankara genelinde tüm marka ve model kombilerde; profesyonel teknik uzmanlık, güvenilir işçilik ve koşulsuz müşteri memnuniyeti anlayışıyla, her aşamada şeffaf ve çözüm odaklı servis hizmeti sunuyoruz.',
  heroPromiseAlternatives: [
    'Arızayı yerinde bulur, ücreti işlemden önce söyler, kombinizi test ederek teslim ederiz.',
    'Önce arızayı bulur, ücreti söyler, onayınızla onarırız.',
    'Kombinize evinizde bakar, ne yapılacağını ve ücretini önceden açıklarız.',
    'Teşhis, ücret bilgisi, onarım ve test: her adım sizin onayınızla.',
  ],

  // Ölçüm ve doğrulama — gerçek değerler işletmeden gelmeden boş kalır.
  analytics: {
    ga4MeasurementId: '', // ör. 'G-XXXXXXXXXX' — boşken hiçbir analitik kod yüklenmez
  },
  verification: {
    google: '', // Search Console HTML etiketi içeriği (DNS doğrulaması tercih edilebilir)
  },

  // KVKK metinlerinde veri sorumlusu olarak görünecek bilgiler (işletme dolduracak).
  legal: {
    controllerTitle: '', // Ticari unvan / şahıs işletmesi sahibinin adı
    taxOffice: '',
    taxNumber: '',
    kepAddress: '',
    lastUpdated: '30 Kasım 2026',
  },
};

// Mevcut sitede listelenen hizmet bölgeleri. Yeni ilçe eklenmeden önce
// gerçekten hizmet verildiği doğrulanmalıdır.
export const districtOrder = [
  'cankaya', 'kecioren', 'yenimahalle', 'etimesgut', 'mamak', 'sincan', 'altindag', 'pursaklar', 'golbasi',
];

// Hizmet verilen markalar (asıl liste: src/content/markalar.mjs). Beko, İmmergas, Daikin ve Warmhaus listede yer almaz.
export const brands = [
  'DemirDöküm', 'Vaillant', 'Baymak', 'Bosch', 'Buderus', 'E.C.A.', 'Viessmann', 'Ariston',
  'Airfel', 'Protherm', 'Ferroli', 'Alarko',
];
