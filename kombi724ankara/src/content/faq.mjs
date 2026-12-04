// Genel sıkça sorulan sorular (ana sayfa ve /sss/ sayfası).
// Cevaplar teknik açıdan genel kabul gören bilgilere dayanır; cihaza özel değerler için kullanma kılavuzu esas alınır.

export const generalFaq = [
  {
    q: 'Kombi bakımında hangi işlemler yapılır?',
    a: 'Periyodik bakımda yanma odası ve brülör temizlenir; fan, ateşleme ve iyonizasyon elektrotları, eşanjör, genleşme tankı ön basıncı, sistem basıncı ve emniyet elemanları kontrol edilir. Yoğuşmalı kombilerde sifon ve yoğuşma gideri de temizlenir. Son olarak kombi ısıtma ve sıcak su modlarında çalıştırılarak ayarları kontrol edilir.',
    link: { href: '/hizmetler/kombi-bakimi/', text: 'Kombi bakımı sayfası' },
  },
  {
    q: 'Kombi su basıncı kaç olmalıdır?',
    a: 'Çoğu kombide sistem soğukken basıncın 1–1,5 bar arasında olması önerilir. Kombi çalışırken basıncın biraz yükselmesi normaldir; 3 bar civarına ulaştığında emniyet ventili su atar. Cihazınızın kullanma kılavuzundaki değer esas alınmalıdır.',
    link: { href: '/kombi-teknik-bilgi-merkezi/kombi-kullanimi/kombi-su-basinci-ne-kadar-olmali/', text: 'Basınç rehberi' },
  },
  {
    q: 'Kombi neden su akıtır?',
    a: 'En sık nedenler; basınç yükseldiğinde emniyet ventilinin su atması, gevşemiş bağlantılar veya eskimiş contalar, yoğuşmalı kombilerde tıkanan yoğuşma gideri ve kombi içindeki pompa ya da eşanjör kaçaklarıdır. Suyun geldiği nokta, nedeni anlamak için en önemli ipucudur.',
    link: { href: '/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-su-akitiyor/', text: 'Kombi su kaçağı sayfası' },
  },
  {
    q: 'Kombi neden ısıtmaz?',
    a: 'Peteklerde hava veya tortu birikmesi, düşük sistem basıncı, sirkülasyon pompası ya da üç yollu vana arızası, kapalı petek vanaları ve oda termostatı ayarı en yaygın nedenlerdir. Peteğin üstünün mü altının mı soğuk kaldığı, sorunun kaynağına dair ipucu verir.',
    link: { href: '/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-petekleri-isitmiyor/', text: 'Isıtma problemi sayfası' },
  },
  {
    q: 'Kombi neden ses yapar?',
    a: 'Tesisatta hava, kireçlenmiş eşanjörde suyun kaynaması, yıpranmış fan rulmanı veya pompa ses yapmanın yaygın nedenleridir. Sesin ne zaman (ateşleme, ısıtma ya da sıcak su kullanımı sırasında) ortaya çıktığı teşhisi kolaylaştırır.',
    link: { href: '/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-ses-yapiyor/', text: 'Kombi sesleri rehberi' },
  },
  {
    q: 'Kombi neden sıcak su vermez?',
    a: 'Petekler ısınıyor ama musluktan sıcak su gelmiyorsa genellikle üç yollu vana ya da akış sensörü kontrol edilir. Su ılık ya da dalgalı geliyorsa plakalı eşanjörde kireçlenme olabilir. Sorunun tek bir muslukta olması ise batarya ya da musluk ucuyla ilgili olabilir.',
    link: { href: '/kombi-teknik-bilgi-merkezi/kombi-arizalari/kombi-sicak-su-vermiyor/', text: 'Sıcak su problemi sayfası' },
  },
  {
    q: 'Kombi arızasında ne zaman teknik servis çağırmalıyım?',
    a: 'Gaz vanası açık, elektrik var, basınç 1–2 bar aralığında olduğu halde kombi çalışmıyorsa; aynı hata kodu reset sonrası tekrar ediyorsa; su kaçağı, alışılmadık ses ya da yanık kokusu varsa servis çağırmanız gerekir. Gaz kokusu alıyorsanız önce 187 Doğal Gaz Acil hattını arayın.',
  },
  {
    q: 'Petekler neden yeterince ısınmaz?',
    a: 'Peteğin üst kısmı soğuksa genellikle havalanma vardır. Alt kısmı soğuksa tortu ve çamur birikmiştir; bu durumda petek temizliği gerekebilir. Kombiden uzak peteklerin soğuk kalması ise tesisatın dengesiz çalıştığına işaret edebilir.',
    link: { href: '/kombi-teknik-bilgi-merkezi/petek-ve-kalorifer-tesisati/petek-neden-alttan-soguk-kalir/', text: 'Petek ısınma rehberi' },
  },
  {
    q: 'Servis kaydı nasıl oluşturulur?',
    a: 'Sitedeki servis kaydı formunu doldurabilir, 0535 721 21 90 numarasını arayabilir ya da WhatsApp üzerinden yazabilirsiniz. Formda ad soyad, telefon, ilçe ve mahalle, kombi markası ve yaşadığınız sorunu belirtmeniz yeterlidir. Talebiniz alındıktan sonra ekibimiz sizinle iletişime geçer.',
    link: { href: '/servis-kaydi/', text: 'Servis kaydı oluşturun' },
  },
  {
    q: 'Kombi bakımı ne zaman yapılmalıdır?',
    a: 'Kombi bakımı yılda bir kez, tercihen ısıtma sezonu başlamadan önce Eylül–Ekim aylarında yapılmalıdır. Böylece ilk soğuklarda kombinin sorunsuz çalışması sağlanır ve olası arızalar önceden fark edilir.',
    link: { href: '/blog/kombi-bakimi-ne-siklikla-yapilmali/', text: 'Bakım sıklığı rehberi' },
  },
  {
    q: 'Hangi marka kombilere hizmet veriyorsunuz?',
    a: 'Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel ve Alarko başta olmak üzere farklı marka ve modellerde hizmet veriyoruz. Kombi 7/24 Ankara profesyonel bir kombi teknik servisidir; bu markaların yetkili servisi değildir.',
  },
  {
    q: 'Hangi ilçelere hizmet veriyorsunuz?',
    a: 'Çankaya, Keçiören, Yenimahalle, Etimesgut, Mamak, Sincan, Altındağ, Pursaklar ve Gölbaşı ilçelerinde hizmet veriyoruz. Merkezimiz Keçiören Osmangazi Mahallesi’ndedir.',
    link: { href: '/bolgeler/', text: 'Hizmet bölgeleri' },
  },
];

// Ana sayfada gösterilecek sorular (ilk 8)
export const homeFaq = generalFaq.slice(0, 10);
