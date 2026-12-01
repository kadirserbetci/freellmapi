// Hizmet sayfaları. Her sayfanın içeriği özgündür; ortak şablon yalnızca düzeni belirler.
// URL'ler mevcut sitedeki adreslerle aynı tutuldu (SEO değeri korunur); yeni sayfalar aynı yapıda eklendi.

const ul = (items, cls = 'dotlist') => `<ul class="${cls}">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const table = (head, rows) =>
  `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`)
    .join('')}</tbody></table></div>`;

const safety = `<aside class="callout callout--danger" aria-label="Gaz kokusu uyarısı"><p><strong>Gaz kokusu alırsanız</strong> kombiyi çalıştırmaya çalışmayın, elektrik anahtarlarına ve prizlere dokunmayın, gaz vanasını kapatın, pencereleri açın ve binadan çıkarak <a href="tel:187">187 Doğal Gaz Acil</a> hattını arayın. Bu durum teknik servisten önce acil müdahale gerektirir.</p></aside>`;

import { newServices } from './services-new.mjs';

const baseServices = [
  {
    slug: 'kombi-tamirati',
    group: 'ana',
    name: 'Kombi Tamiri',
    menuName: 'Kombi Tamiri',
    formValue: 'Kombi Tamiri / Onarım',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombimde bir arıza bulunuyor. Servis talebi oluşturmak istiyorum.',
    icon: 'wrench',
    image: 'saha-ariza',
    imageAlt: 'Ön kapağı açılmış kombide yanma odası ve eşanjör kontrolü',
    title: 'Ankara Kombi Arıza Servisi ve Tamiri | Kombi 7/24 Ankara',
    description:
      'Kombiniz yanmıyor, sönüyor ya da hata kodu veriyorsa Ankara genelinde arıza tespiti ve onarım. Telefon, WhatsApp veya online servis kaydı ile ulaşın.',
    h1: 'Ankara Kombi Arıza Tamiri',
    lead: 'Kombiniz ateşleme yapmıyor, kendiliğinden sönüyor ya da ekranda hata kodu görünüyorsa önce arızanın kaynağını buluruz. Onarım ve ücret bilgisini paylaşır, onayınızı aldıktan sonra işleme başlarız.',
    short: 'Ateşleme, fan, pompa, vana, sensör ve kart kaynaklı arızalarda yerinde tespit ve onarım.',
    sections: [
      {
        h2: 'Hangi durumlarda servis çağırmalısınız?',
        html:
          '<p>Bazı belirtiler basit bir ayar ya da basınç eksikliğinden kaynaklanır; bazıları ise cihazın içinde bir parçanın görevini yapmadığını gösterir. Aşağıdaki durumlardan biri sürüyorsa teknik kontrol gerekir:</p>' +
          ul([
            'Kombi ateşleme yapmıyor, birkaç denemeden sonra arızaya geçiyor.',
            'Ekranda hata kodu çıkıyor ve reset sonrasında tekrar ediyor.',
            'Kombi çalışırken kendiliğinden sönüyor ya da sık sık kapanıp açılıyor.',
            'Basınç göstergesi sürekli düşüyor veya 2,5–3 bar seviyesine çıkıyor.',
            'Kombinin altından su damlıyor.',
            'Fan, pompa ya da eşanjör bölgesinden alışılmadık sesler geliyor.',
            'Petekler ısınmıyor ya da musluktan sıcak su gelmiyor.',
          ]),
      },
      {
        h2: 'Belirtiye göre olası arıza kaynakları',
        html:
          '<p>Aynı belirtinin birden fazla nedeni olabilir. Bu tablo, servis ekibinin hangi bölümlere öncelikle baktığını anlamanıza yardımcı olur; kesin teşhis yerinde yapılan kontrolle konur.</p>' +
          table(
            ['Belirti', 'Kontrol edilen başlıca noktalar'],
            [
              ['Ateşleme yapmıyor', 'Gaz beslemesi, ateşleme ve iyonizasyon elektrotları, gaz valfi, elektronik kart'],
              ['Kendiliğinden sönüyor', 'Baca ve hava bağlantısı, fan, iyonizasyon sinyali, gaz basıncı'],
              ['Basınç sürekli düşüyor', 'Kombi içi ve tesisat bağlantıları, emniyet ventili, genleşme tankı'],
              ['Sıcak su gelmiyor', 'Üç yollu vana, akış sensörü, plakalı eşanjör'],
              ['Petekler ısınmıyor', 'Sirkülasyon pompası, tesisattaki hava, üç yollu vana, termostat'],
              ['Yüksek ses yapıyor', 'Pompa, fan rulmanı, kireçlenmiş eşanjör, tesisatta hava'],
            ]
          ),
      },
      {
        h2: 'Arıza tamirinde çalışma şeklimiz',
        html:
          '<p>Servis talebinizi aldığımızda kombinizin markasını, belirtiyi ve varsa ekrandaki kodu sorarız. Bu bilgi, ekibin doğru hazırlıkla gelmesini sağlar.</p>' +
          '<p>Yerinde kontrolde cihaz çalıştırılarak arıza gözlemlenir; ateşleme, yanma, su devresi ve elektronik bölümler sırayla kontrol edilir. Arızanın nedeni ve yapılması gereken işlem size anlaşılır biçimde anlatılır. Parça değişimi gerekiyorsa parça ve işçilik bilgisi işlemden önce paylaşılır; <strong>onayınız alınmadan parça değiştirilmez</strong>.</p>' +
          '<p>Onarımdan sonra kombi hem ısıtma hem sıcak su modunda çalıştırılır, basınç ve bağlantılar kontrol edilerek teslim edilir.</p>',
      },
      {
        h2: 'Servisi beklerken yapabileceğiniz güvenli kontroller',
        html:
          ul([
            'Kombiye giden gaz vanasının açık olduğundan emin olun.',
            'Kombinin fişinin takılı ve sigortanın açık olduğunu kontrol edin.',
            'Basınç göstergesine bakın; soğuk kombide değer genellikle 1–1,5 bar arasında olmalıdır.',
            'Hata kodunu ve ne zaman ortaya çıktığını not edin, mümkünse ekranın fotoğrafını çekin.',
            'Kombiyi en fazla bir kez resetleyin; aynı hata tekrar ediyorsa reset denemeye devam etmeyin.',
          ]) +
          '<p class="small-note">Kombinin kapağını açmayın, gaz ve elektrik bağlantılarına müdahale etmeyin. Bu işlemler yetkin teknik personel tarafından yapılmalıdır.</p>' +
          safety,
      },
    ],
    faq: [
      {
        q: 'Kombim sürekli reset istiyor, ne yapmalıyım?',
        a: 'Reset, kombinin bir güvenlik nedeniyle kendini kapattığını gösterir. Bir kez resetlemek sorun değildir; ancak arıza tekrar ediyorsa cihaz aynı nedenle yeniden kapanacaktır. Ekrandaki kodu not edip servis kaydı oluşturmanız, nedenin bulunması için en doğru yoldur.',
      },
      {
        q: 'Arıza tespiti ve onarım ücreti nasıl belirlenir?',
        a: 'Ücret, arızanın türüne, gereken parçaya ve işçiliğe göre değişir. Kontrol sonrasında yapılacak işlem ve ücret bilgisi size iletilir; onayınız olmadan işleme başlanmaz.',
      },
      {
        q: 'Aynı gün servis mümkün mü?',
        a: 'Talebinizi aldığımızda konumunuza ve o günkü yoğunluğa göre en yakın uygun zamanı planlarız; mümkün olduğunda aynı gün içinde yönlendirme yapılır. Kesin saat telefonda ya da WhatsApp üzerinden netleştirilir.',
      },
      {
        q: 'Hangi marka kombilerin arızalarına bakıyorsunuz?',
        a: 'DemirDöküm, Vaillant, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston, Airfel, Protherm, Ferroli, Alarko ve Daikin başta olmak üzere farklı marka ve modellerde hizmet veriyoruz. Kombi 7/24 Ankara profesyonel bir kombi teknik servisidir; bu markaların yetkili servisi değildir.',
      },
    ],
    related: ['kombi-teknik-kontrol', 'parca-degisimi', 'acil-kombi-servisi'],
  },

  {
    slug: 'kombi-bakimi',
    group: 'ana',
    name: 'Kombi Bakımı',
    menuName: 'Kombi Bakımı',
    formValue: 'Kombi Yıllık Bakımı',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombi bakımı hakkında bilgi almak ve servis talebi oluşturmak istiyorum.',
    icon: 'brush',
    image: 'saha-bakim',
    imageAlt: 'Bakım sırasında ön kapağı açılmış kombi',
    title: 'Ankara Kombi Bakımı | Yıllık Periyodik Bakım | Kombi 7/24 Ankara',
    description:
      'Ankara’da yıllık kombi bakımı: yanma odası ve brülör temizliği, fan, elektrot, genleşme tankı ve bağlantı kontrolleri. Kış öncesi bakım için servis kaydı oluşturun.',
    h1: 'Ankara Kombi Bakımı',
    lead: 'Yılda bir kez yapılan periyodik bakım, kombinin güvenli ve verimli çalışmasına yardımcı olur, kış ortasında karşılaşılabilecek arızaların önemli bir kısmını önceden fark etmeyi sağlar.',
    short: 'Yanma odası, brülör, fan, elektrot ve emniyet kontrollerini kapsayan yıllık bakım.',
    sections: [
      {
        h2: 'Neden yıllık bakım?',
        html:
          '<p>Kombi çalıştıkça yanma odasında ve brülörde kurum, eşanjörde kireç, fan ve hava kanallarında toz birikir. Bu birikim yanmayı ve ısı aktarımını zayıflatır; kombi aynı ısıyı üretmek için daha uzun çalışır. Bakım, bu kayıpların önüne geçmenin yanında küçük sorunları büyümeden fark etmeyi sağlar.</p>' +
          '<p>Ankara’da ısıtma sezonu genellikle Ekim’den Nisan’a kadar sürer. Bakımı sezon başlamadan, Eylül–Ekim aylarında yaptırmak, ilk soğuklarda kombinin hazır olmasını sağlar.</p>',
      },
      {
        h2: 'Bakımda yapılan işlemler',
        html:
          '<p>İşlemler cihazın tipine (yoğuşmalı ya da konvansiyonel) ve durumuna göre değişebilir. Standart bir periyodik bakımda şu kontroller yapılır:</p>' +
          ul([
            'Genel görsel kontrol, bağlantılarda su ve gaz sızıntısı kontrolü',
            'Yanma odası ve brülör temizliği',
            'Fan ve hava/baca bağlantısının kontrolü',
            'Ateşleme ve iyonizasyon elektrotlarının kontrolü',
            'Ana eşanjörün kontrolü',
            'Genleşme tankı ön basıncının ölçülmesi ve gerekirse ayarlanması',
            'Sistem su basıncının kontrolü',
            'Yoğuşmalı kombilerde sifon ve yoğuşma giderinin temizlenmesi',
            'Emniyet elemanlarının (aşırı ısınma, basınç, baca emniyeti) kontrolü',
            'Isıtma ve sıcak su modlarında çalıştırma, sıcaklık ve yanma ayarlarının kontrolü',
          ], 'checklist') +
          '<p>Bakım sırasında bir parçanın değişmesi gerektiği görülürse bu size bildirilir; değişim yalnızca onayınızla yapılır.</p>',
      },
      {
        h2: 'Bakım öncesi hazırlık',
        html: ul([
          'Kombinin önünü ve altını boşaltın; ekibin rahat çalışabilmesi için alan açın.',
          'Kombinin markasını ve modelini (cihaz etiketinde yazar) servis kaydında belirtin.',
          'Son bakım tarihini ve son dönemde fark ettiğiniz belirtileri not edin.',
          'Kombi garanti süresi içindeyse garanti belgesindeki bakım şartlarını kontrol edin.',
        ], 'checklist'),
      },
    ],
    faq: [
      {
        q: 'Kombi bakımı ne sıklıkla yapılmalı?',
        a: 'Genel öneri yılda bir kez, ısıtma sezonu başlamadan önce bakım yapılmasıdır. Kombi çok yoğun kullanılıyorsa ya da daha önce sorun yaşadıysa ara kontrol de yapılabilir. Cihazınızın kullanma kılavuzundaki öneri esas alınmalıdır.',
      },
      {
        q: 'Bakım ne kadar sürer?',
        a: 'Cihazın tipine ve kirlilik durumuna göre değişmekle birlikte standart bir bakım genellikle yaklaşık bir saat sürer. Ek işlem gerekirse süre buna göre uzar.',
      },
      {
        q: 'Garanti süresi devam eden kombime bakım yaptırabilir miyim?',
        a: 'Bazı üreticiler garantinin devamı için bakımın kendi yetkili servisleri tarafından yapılmasını şart koşar. Kombi 7/24 Ankara üreticilerin yetkili servisi değildir; garanti süresi devam eden cihazlar için garanti belgenizdeki şartları kontrol etmenizi öneririz.',
      },
      {
        q: 'Bakım gaz tüketimini azaltır mı?',
        a: 'Kirli bir brülör ve kireçlenmiş eşanjör verimi düşürür. Bakım, kombinin tasarlandığı verime yakın çalışmasına yardımcı olur. Tüketimdeki fark cihazın durumuna, yalıtıma ve kullanım alışkanlıklarına bağlıdır.',
      },
    ],
    related: ['petek-temizligi', 'kombi-teknik-kontrol', 'kombi-basinc-sorunu'],
  },

  {
    slug: 'petek-temizligi',
    group: 'ana',
    name: 'Petek Temizliği',
    menuName: 'Petek Temizliği',
    formValue: 'Petek Temizliği',
    wa: 'Merhaba, Kombi 7/24 Ankara. Petek temizliği hakkında bilgi almak ve servis talebi oluşturmak istiyorum.',
    icon: 'radiator',
    image: 'saha-petek',
    imageAlt: 'Petek temizleme makinesi radyatöre bağlıyken çalışan teknisyen, yanda tesisattan alınan kirli su',
    title: 'Ankara Petek Temizliği | Makineli Kalorifer Petek Temizliği',
    description:
      'Petekleriniz geç ısınıyor ya da alt kısmı soğuk kalıyorsa Ankara’da makineli petek temizliği. Tesisattaki tortu ve çamur temizlenir, sistem doldurulup test edilir.',
    h1: 'Ankara Makineli Petek Temizliği',
    lead: 'Yıllar içinde tesisatta biriken tortu ve çamur, sıcak suyun peteklerde dolaşmasını zorlaştırır. Makineli temizlikle bu birikim tesisattan alınır, peteklerin daha dengeli ısınmasına yardımcı olunur.',
    short: 'Tortu ve çamur nedeniyle geç ısınan petekler için makineli temizlik.',
    sections: [
      {
        h2: 'Petek temizliği gerektiğini gösteren belirtiler',
        html:
          ul([
            'Peteklerin üst kısmı ısınırken alt kısmı soğuk kalıyor.',
            'Bazı petekler hiç ısınmıyor ya da diğerlerinden çok geç ısınıyor.',
            'Kombi uzun süre çalışmasına rağmen ev ısınmıyor.',
            'Tesisattan ya da kombiden akış sesleri geliyor.',
            'Petekten hava alırken ya da tahliye sırasında gelen su koyu renkli ve çamurlu.',
          ]) +
          '<p>Peteğin <strong>üst kısmı</strong> soğuk, alt kısmı sıcaksa sorun genellikle havadır ve temizlik gerekmeyebilir. <strong>Alt kısmın</strong> soğuk kalması ise tortu birikiminin tipik işaretidir.</p>',
      },
      {
        h2: 'Makineli petek temizliği nasıl yapılır?',
        html:
          '<ol class="steps-inline">' +
          [
            'Kombi ve tesisat kontrol edilir, petek vanalarının durumu belirlenir.',
            'Petek temizleme makinesi tesisata bağlanır; kombi korunacak şekilde devre ayarlanır.',
            'Uygun temizleme solüsyonu sistemde dolaştırılarak tortu çözülür.',
            'Petekler basınçlı su ile yıkanır; kirli su kapalı hortumla tahliye edilir.',
            'Tesisat temiz suyla durulanır, sistem yeniden doldurulur.',
            'Peteklerin havası alınır, basınç ayarlanır ve kombi çalıştırılarak her petek kontrol edilir.',
          ]
            .map((s) => `<li>${s}</li>`)
            .join('') +
          '</ol>' +
          '<p>İşlem süresi petek sayısına, tesisatın yaşına ve kirlilik düzeyine göre değişir.</p>',
      },
      {
        h2: 'Ne sıklıkla yapılmalı?',
        html:
          '<p>Petek temizliği her yıl yapılması gereken bir işlem değildir. Belirti yoksa gereksiz yere yaptırmanıza gerek yoktur. Tesisatın yaşına, suyun sertliğine ve sisteme ne sıklıkla su eklendiğine bağlı olarak çoğu konutta birkaç yılda bir yeterli olur. Sık sık su eklenen sistemlerde tortu daha hızlı birikir; bu durumda basınç kaybının nedeni de araştırılmalıdır.</p>',
      },
    ],
    faq: [
      {
        q: 'Petek temizliği evde kir veya dağınıklık yaratır mı?',
        a: 'Çalışma sırasında bağlantı noktalarının altına koruyucu örtü serilir ve kirli su hortumla kapalı kaba ya da gidere aktarılır. Petek vanalarında eskime varsa bağlantı sırasında damlama olabileceği önceden belirtilir.',
      },
      {
        q: 'Temizlik solüsyonu kombiye veya peteklere zarar verir mi?',
        a: 'Tesisat temizliği için üretilmiş solüsyonlar, doğru oranda ve süre kullanıldığında metal yüzeylere zarar vermeyecek şekilde tasarlanır. İşlem sonunda sistem temiz suyla durulanır.',
      },
      {
        q: 'Petek temizliğinden sonra petekler hemen ısınır mı?',
        a: 'Temizlik sonrası sistem doldurulup havası alındıktan sonra kombi çalıştırılır ve petekler kontrol edilir. Isınmanın dengesi tesisatın tasarımına da bağlıdır; uzak peteklerde fark devam ediyorsa vana ayarları gözden geçirilir.',
      },
    ],
    related: ['kombi-isitma-sorunu', 'kombi-bakimi', 'kombi-basinc-sorunu'],
  },

  {
    slug: 'kombi-su-kacagi',
    group: 'belirti',
    name: 'Kombi Su Kaçağı',
    menuName: 'Su Kaçağı / Su Damlatma',
    symptom: 'Su damlatıyor',
    formValue: 'Kombi su akıtıyor / su kaçırıyor',
    image: 'tesisat-baglantilari',
    imageAlt: 'Kombinin alt kısmındaki su bağlantıları',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombimden su geliyor / su kaçağı var. Servis talebi oluşturmak istiyorum.',
    icon: 'drop',
    illus: 'leak',
    title: 'Kombi Su Akıtıyor mu? Ankara Kombi Su Kaçağı Servisi',
    description:
      'Kombinin altından su damlıyor ya da basınç sürekli düşüyorsa: suyun nereden geldiğini anlama rehberi ve Ankara’da kombi su kaçağı tespiti ile onarımı.',
    h1: 'Kombi Su Kaçağı ve Su Damlatma',
    lead: 'Kombinin altında biriken su her zaman aynı anlama gelmez. Suyun nereden geldiğini görmek, sorunun ventilden mi, bir bağlantıdan mı yoksa cihazın içinden mi kaynaklandığını anlamaya yardımcı olur.',
    short: 'Damlama, sızıntı ve basınç kaybının kaynağını bulup onarıyoruz.',
    sections: [
      {
        h2: 'Su nereden geliyor?',
        html: table(
          ['Gördüğünüz durum', 'Olası neden'],
          [
            ['Emniyet ventilinin tahliye borusundan su geliyor', 'Sistem basıncı fazla yükselmiş (çoğu kombide yaklaşık 3 bar); genleşme tankı veya doldurma musluğu kontrol edilmeli'],
            ['Kombinin altındaki rakorlardan damlama', 'Gevşemiş bağlantı ya da eskimiş conta'],
            ['Yoğuşmalı kombide gider hortumundan taşma', 'Sifon veya yoğuşma gideri tıkanmış'],
            ['Kombinin içinden su sızıyor', 'Pompa, eşanjör veya vana contalarında kaçak'],
            ['Görünür su yok ama basınç sürekli düşüyor', 'Tesisatta, petek vanasında ya da kombi içinde gizli kaçak'],
          ]
        ),
      },
      {
        h2: 'İlk olarak ne yapmalısınız?',
        html:
          ul([
            'Damlayan noktanın altına bir kap koyun ve suyun geldiği yeri fotoğraflayın.',
            'Su, kombinin fişine veya elektrik bağlantısına ulaşıyorsa kombiyi sigortadan kapatın.',
            'Basınç göstergesindeki değeri not edin.',
            'Kombinin kapağını açmayın, contaları veya bağlantıları sıkmaya çalışmayın.',
          ]) +
          '<p>Yoğuşmalı kombilerde yoğuşma suyunun gider hortumuyla akması normaldir; suyun gidere değil zemine gelmesi ise kontrol gerektirir.</p>',
      },
      {
        h2: 'Servis sürecinde neler yapılır?',
        html:
          '<p>Kombi çalışır ve dururken bağlantılar, ventil, genleşme tankı ve iç devre kontrol edilerek kaçağın kaynağı belirlenir. Duruma göre conta veya rakor yenilenir, ventil ya da genleşme tankı değiştirilir, iç devredeki arızalı parça onarılır. Kaçak kombide değil tesisattaysa tespit edilen bölge size gösterilir ve yapılması gerekenler anlatılır.</p>',
      },
    ],
    faq: [
      {
        q: 'Kombi basınç yükselip su atıyor, neden olur?',
        a: 'Basınç belirli bir seviyeyi aştığında emniyet ventili açılarak suyu dışarı verir; bu bir güvenlik önlemidir. Basıncın yükselmesinin yaygın nedenleri genleşme tankının ön basıncını kaybetmesi ya da doldurma musluğunun su kaçırmasıdır.',
      },
      {
        q: 'Yoğuşmalı kombimden su gelmesi normal mi?',
        a: 'Yoğuşmalı kombiler çalışırken yoğuşma suyu üretir ve bu su gider hortumu ile atılır. Suyun gidere değil kombinin altına ya da zemine gelmesi, sifonun veya giderin tıkandığını gösterebilir.',
      },
      {
        q: 'Su kaçağı olan kombiyi kullanmaya devam edebilir miyim?',
        a: 'Küçük bir damlama bile zamanla elektronik parçalara ulaşabilir ve basınç kaybına yol açar. Kaçak büyükse ya da elektrik bağlantısına yakınsa kombiyi kapatıp servis kaydı oluşturmanız önerilir.',
      },
    ],
    related: ['kombi-basinc-sorunu', 'kombi-tamirati', 'parca-degisimi'],
  },

  {
    slug: 'kombi-sicak-su-sorunu',
    group: 'belirti',
    name: 'Kombi Sıcak Su Problemi',
    menuName: 'Sıcak Su Problemi',
    symptom: 'Sıcak su gelmiyor',
    formValue: 'Musluktan sıcak su gelmiyor',
    image: 'dus-sicak-su',
    imageAlt: 'Duş başlığından akan su',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombim sıcak su vermiyor. Servis talebi oluşturmak istiyorum.',
    icon: 'tap',
    illus: 'tap',
    title: 'Kombi Sıcak Su Vermiyor mu? Ankara Kombi Servisi',
    description:
      'Kombi sıcak su vermiyor, su ılık geliyor ya da sıcaklığı dalgalanıyorsa olası nedenler ve Ankara’da kombi sıcak su arızası tespiti ve onarımı.',
    h1: 'Kombi Sıcak Su Vermiyor mu?',
    lead: 'Musluğu açtığınızda sıcak suyun hiç gelmemesi, ılık kalması ya da bir ısınıp bir soğuması farklı parçalara işaret eder. Peteklerin ısınıp ısınmadığı da teşhis için önemli bir ipucudur.',
    short: 'Sıcak suyun hiç gelmemesi, ılık kalması ve sıcaklık dalgalanması.',
    sections: [
      {
        h2: 'Belirtiye göre olası nedenler',
        html: table(
          ['Belirti', 'Olası neden'],
          [
            ['Petekler ısınıyor, musluktan sıcak su gelmiyor', 'Üç yollu vana sıcak su konumuna geçmiyor'],
            ['Musluğu açınca kombi hiç devreye girmiyor', 'Akış sensörü (debimetre) suyu algılamıyor ya da su debisi çok düşük'],
            ['Su ılık geliyor, sıcaklık yükselmiyor', 'Plakalı eşanjörde kireçlenme veya düşük sıcaklık ayarı'],
            ['Su bir ısınıp bir soğuyor', 'Düşük debi, eşanjörde kireç, sensör ya da gaz basıncı'],
            ['Sadece bir muslukta sorun var', 'Batarya, perlatör (musluk ucu) ya da o hattaki tesisat'],
          ]
        ),
      },
      {
        h2: 'Kendiniz kontrol edebilecekleriniz',
        html: ul([
          'Kombinin yaz ya da kış modunda olduğundan ve sıcak su fonksiyonunun açık olduğundan emin olun.',
          'Sıcak su sıcaklık ayarını kontrol edin; çoğu kullanım için 45–50 °C aralığı yeterlidir.',
          'Sorunun tüm musluklarda mı yoksa yalnızca birinde mi olduğunu deneyin.',
          'Musluğu tam açın; çok düşük akışta kombi devreye girmeyebilir.',
          'Basınç göstergesinin 1–2 bar aralığında olduğunu kontrol edin.',
        ]),
      },
      {
        h2: 'Serviste yapılanlar',
        html:
          '<p>Sıcak su devresi çalıştırılarak akış sensörü, üç yollu vana, plakalı eşanjör ve sıcaklık sensörü kontrol edilir. Kireçlenme varsa eşanjörün temizlenmesi ya da değiştirilmesi, arızalı vana veya sensörün yenilenmesi gibi seçenekler ve ücretleri size bildirilir. İşlem sonrası sıcak su farklı akış seviyelerinde test edilir.</p>',
      },
    ],
    faq: [
      {
        q: 'Sıcak su neden geç geliyor?',
        a: 'Kombi ile musluk arasındaki borularda bekleyen soğuk suyun boşalması biraz zaman alır; mesafe uzadıkça bu süre artar. Ancak süre eskiye göre belirgin şekilde uzadıysa ya da su hiç ısınmıyorsa kontrol gerekir.',
      },
      {
        q: 'Kalorifer çalışıyor ama sıcak su yok, sorun ne olabilir?',
        a: 'Bu belirti çoğunlukla üç yollu vananın sıcak su konumuna geçmediğini ya da akış sensörünün suyu algılamadığını gösterir. Kesin neden yerinde kontrolle belirlenir.',
      },
      {
        q: 'Sıcak su ayarını yüksek tutmak zararlı mı?',
        a: 'Çok yüksek sıcaklık, kireçlenmeyi hızlandırabilir ve gereksiz enerji tüketir. Günlük kullanım için orta bir ayar genellikle yeterlidir; cihazınızın kılavuzundaki öneri esas alınmalıdır.',
      },
    ],
    related: ['kombi-tamirati', 'kombi-bakimi', 'parca-degisimi'],
  },

  {
    slug: 'kombi-isitma-sorunu',
    group: 'belirti',
    name: 'Kombi Isıtma Problemi',
    menuName: 'Isıtma Problemi',
    symptom: 'Petekler ısınmıyor',
    formValue: 'Petekler / radyatörler ısınmıyor',
    image: 'petek-teknisyen',
    imageAlt: 'Peteği kontrol eden teknisyen',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombim petekleri ısıtmıyor. Servis talebi oluşturmak istiyorum.',
    icon: 'heat',
    illus: 'radiator',
    title: 'Kombi Çalışıyor Ama Petekler Isınmıyor | Ankara Kombi Servisi',
    description:
      'Kombi çalıştığı halde ev ısınmıyor ya da bazı petekler soğuk kalıyorsa: havalanma, tıkanıklık, pompa ve termostat kaynaklı nedenler ve Ankara’da servis desteği.',
    h1: 'Kombi Çalışıyor Ama Ev Isınmıyor mu?',
    lead: 'Isınma sorunu her zaman kombinin kendisinden kaynaklanmaz. Peteklerdeki hava, tesisattaki tortu, kapalı bir vana ya da oda termostatının ayarı da evin ısınmasını engelleyebilir.',
    short: 'Peteklerin ısınmaması, geç ısınma ve dengesiz ısınma sorunları.',
    sections: [
      {
        h2: 'Petekler neden ısınmaz?',
        html: table(
          ['Ne görüyorsunuz?', 'Olası neden'],
          [
            ['Peteğin üst kısmı soğuk', 'Petekte hava birikmiş'],
            ['Peteğin alt kısmı soğuk', 'Tortu ve çamur birikimi'],
            ['Uzak odalardaki petekler soğuk', 'Tesisatın dengesiz çalışması, vana ayarları'],
            ['Kombi ısınıyor ama hiçbir petek ısınmıyor', 'Sirkülasyon pompası veya üç yollu vana'],
            ['Kombi sık sık kapanıp açılıyor', 'Düşük basınç, pompa, sensör ya da yüksek sıcaklık ayarı'],
            ['Kombi hiç devreye girmiyor', 'Oda termostatı ayarı veya pili, kış modu kapalı'],
          ]
        ),
      },
      {
        h2: 'Servisten önce kontrol edin',
        html:
          ul([
            'Kombinin kış (ısıtma) modunda olduğunu ve kalorifer sıcaklık ayarını kontrol edin.',
            'Oda termostatı kullanıyorsanız ayarını ve pilini kontrol edin.',
            'Soğuk kalan peteklerin vanalarının açık olduğundan emin olun.',
            'Basınç göstergesinin 1–2 bar aralığında olduğunu kontrol edin.',
          ]) +
          '<p>Peteklerin havasını almak isterseniz önce kombiyi kapatıp peteklerin soğumasını bekleyin; hava alındıktan sonra basınç düşmüş olabilir. Emin değilseniz bu işlemi servis ekibine bırakın.</p>',
      },
      {
        h2: 'Serviste yapılanlar',
        html:
          '<p>Önce kombinin ısıtma devresi kontrol edilir: pompa, vana, sensörler ve basınç. Ardından tesisat tarafına bakılır; peteklerin ısınma dağılımı, vana konumları ve hava durumu değerlendirilir. Sorun tortu birikiminden kaynaklanıyorsa <a href="/hizmetler/petek-temizligi/">makineli petek temizliği</a> önerilir; kombi kaynaklıysa onarım seçenekleri paylaşılır.</p>',
      },
    ],
    faq: [
      {
        q: 'Bazı petekler ısınıyor, bazıları ısınmıyor. Neden?',
        a: 'En sık nedenler peteklerde hava, tortu birikimi ya da kapalı/kısık vanalardır. Kombiye uzak peteklerin soğuk kalması tesisatın dengesiz çalıştığını gösterebilir.',
      },
      {
        q: 'Kombi kalorifer sıcaklığını kaç dereceye ayarlamalıyım?',
        a: 'Yoğuşmalı kombiler düşük dönüş sıcaklıklarında daha verimli çalışır; bu nedenle çoğu durumda orta bir ayar yeterlidir. Çok soğuk günlerde ayar artırılabilir. Evin yalıtımı ve petek sayısı da doğru ayarı etkiler.',
      },
      {
        q: 'Kombi sürekli çalışıyor ama ev ısınmıyor, ne yapmalıyım?',
        a: 'Bu durum düşük basınç, pompa sorunu, tıkanmış petekler veya kombinin kapasitesinin ihtiyaca yetmemesinden kaynaklanabilir. Servis kaydında evin büyüklüğünü ve hangi odaların ısınmadığını belirtmeniz teşhisi hızlandırır.',
      },
    ],
    related: ['petek-temizligi', 'kombi-basinc-sorunu', 'kombi-tamirati'],
  },

  {
    slug: 'kombi-basinc-sorunu',
    group: 'belirti',
    name: 'Kombi Basınç Problemi',
    menuName: 'Basınç Problemi',
    symptom: 'Basınç düşüyor',
    formValue: 'Kombi basıncı düşüyor',
    image: 'termomanometre',
    imageAlt: 'Basınç göstergesi',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombimin basıncı düşüyor/yükseliyor. Servis talebi oluşturmak istiyorum.',
    icon: 'gauge',
    illus: 'gauge',
    title: 'Kombi Basıncı Düşüyor veya Yükseliyor | Ankara Kombi Servisi',
    description:
      'Kombi basıncı kaç bar olmalı, neden sürekli düşer ya da yükselir? Basınç sorunlarının nedenleri, güvenli su ekleme ve Ankara’da kombi basınç arızası servisi.',
    h1: 'Kombi Basıncı Düşüyor veya Yükseliyor mu?',
    lead: 'Kombinin su basıncı, ısıtma devresinin sağlıklı çalışıp çalışmadığını gösteren en kolay okunabilir değerdir. Basıncın sürekli düşmesi ya da yükselmesi bir kaçağa veya arızalı bir parçaya işaret eder.',
    short: 'Basıncın sürekli düşmesi, yükselmesi ve sık su ekleme ihtiyacı.',
    sections: [
      {
        h2: 'Kombi basıncı kaç bar olmalı?',
        html:
          '<p>Çoğu kombide sistem soğukken basıncın <strong>1–1,5 bar</strong> arasında olması önerilir. Kombi çalışıp su ısındıkça basıncın biraz yükselmesi normaldir. Basınç yaklaşık <strong>3 bar</strong> seviyesine ulaştığında emniyet ventili açılarak suyu dışarı verir. Cihazınızın kullanma kılavuzundaki değer her zaman esas alınmalıdır.</p>',
      },
      {
        h2: 'Basınç neden düşer?',
        html: ul([
          'Petek, vana veya tesisat bağlantılarında küçük bir su kaçağı',
          'Kombi içindeki bir bağlantıda veya parçada kaçak',
          'Emniyet ventilinin su atması (çoğunlukla basıncın önce yükselmesinden kaynaklanır)',
          'Genleşme tankının ön basıncını kaybetmesi',
          'Yakın zamanda peteklerin havasının alınması',
        ]),
      },
      {
        h2: 'Basınç neden yükselir?',
        html: ul([
          'Doldurma musluğunun tam kapanmaması ya da içten su kaçırması',
          'Genleşme tankının görevini yapmaması',
          'Plakalı eşanjörde iç kaçak nedeniyle şebeke suyunun ısıtma devresine geçmesi',
        ]),
      },
      {
        h2: 'Su eklemek doğru mu?',
        html:
          '<p>Basınç düştüğünde kullanma kılavuzunda gösterilen doldurma musluğu ile, kombi soğukken basıncı 1–1,5 bar seviyesine getirebilirsiniz. Ancak <strong>sık sık su eklemeniz gerekiyorsa</strong> sistemde bir kaçak ya da arızalı bir parça vardır. Sürekli eklenen taze su tesisata oksijen ve kireç taşır; bu da zamanla korozyona ve tortu birikimine yol açar. Bu durumda nedenin bulunması gerekir.</p>',
      },
    ],
    faq: [
      {
        q: 'Kombi basıncı 0 bar gösteriyor, kombiyi kullanabilir miyim?',
        a: 'Basınç çok düşükken çoğu kombi güvenlik nedeniyle çalışmaz. Kılavuza uygun şekilde su ekleyebilirsiniz; basınç kısa sürede yeniden düşüyorsa kaçak araştırılmalıdır.',
      },
      {
        q: 'Basınç sabah düşük, akşam yüksek oluyor. Normal mi?',
        a: 'Su ısındıkça genleşir ve basınç biraz yükselir; soğuyunca düşer. Bu fark küçükse normaldir. Fark çok büyükse ya da basınç 2,5–3 bar seviyesine çıkıyorsa genleşme tankı kontrol edilmelidir.',
      },
      {
        q: 'Kaç günde bir su eklemek normaldir?',
        a: 'Kapalı bir ısıtma sisteminde düzenli su ekleme ihtiyacı olmamalıdır. Birkaç haftada bir bile su eklemeniz gerekiyorsa sistemi kontrol ettirmeniz önerilir.',
      },
    ],
    related: ['kombi-su-kacagi', 'kombi-isitma-sorunu', 'parca-degisimi'],
  },

  {
    slug: 'kombi-teknik-kontrol',
    group: 'belirti',
    name: 'Kombi Genel Kontrolü',
    menuName: 'Arıza Tespiti ve Genel Kontrol',
    symptom: 'Hata kodu veriyor',
    formValue: 'Kombi Arıza Tespiti',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombimde arıza tespiti / genel kontrol yaptırmak istiyorum.',
    icon: 'check',
    illus: 'clipboard',
    image: 'kombi-yakin-teknisyen',
    imageAlt: 'Kombiyi yakından inceleyen teknisyen',
    title: 'Kombi Arıza Tespiti ve Genel Kontrol | Ankara Kombi Servisi',
    description:
      'Hata kodu tekrar ediyor, yeni taşındığınız evdeki kombinin durumunu bilmiyor ya da kış öncesi kontrol istiyorsanız: Ankara’da kombi arıza tespiti ve genel teknik kontrol.',
    h1: 'Kombi Arıza Tespiti ve Genel Teknik Kontrol',
    lead: 'Sorunun ne olduğundan emin değilseniz ya da kombinizin genel durumunu öğrenmek istiyorsanız kontrol ziyaretiyle başlanabilir. Tespitler size anlatılır, gerekli görülen işlemler için ayrıca onay alınır.',
    short: 'Belirsiz sorunlar, tekrar eden hata kodları ve genel durum kontrolü.',
    sections: [
      {
        h2: 'Kimler için uygun?',
        html: ul([
          'Ekranda arada bir hata kodu çıkan ama sonra normale dönen kombiler',
          'Yeni taşınılan ya da kiralanan evlerde durumu bilinmeyen kombiler',
          'Uzun süre kullanılmadan bekleyen kombiler',
          'Kış öncesinde genel durumunu öğrenmek istediğiniz kombiler',
          'Birden fazla belirti gösteren ve kaynağı belli olmayan sorunlar',
        ]),
      },
      {
        h2: 'Kontrolde bakılan başlıca noktalar',
        html:
          ul([
            'Gaz, su ve elektrik bağlantılarının görsel kontrolü',
            'Baca bağlantısı ve hava girişinin görsel kontrolü',
            'Ateşleme, alev denetimi ve yanmanın gözlemlenmesi',
            'Emniyet elemanlarının çalışması',
            'Sistem basıncı ve genleşme tankı',
            'Pompa ve üç yollu vananın ısıtma ve sıcak su modlarındaki çalışması',
            'Oda termostatı ve kumanda bağlantıları',
            'Destekleyen cihazlarda kayıtlı hata geçmişi',
          ], 'checklist') +
          '<p>Kontrolün sonunda kombinin durumu, varsa tespit edilen sorunlar ve önerilen işlemler size açıkça aktarılır.</p>',
      },
      {
        h2: 'Hata kodları hakkında',
        html:
          '<p>Hata kodları markadan markaya farklıdır; aynı kod iki farklı markada farklı bir arızayı gösterebilir. Bu yüzden servis kaydında kombinizin markasını ve ekranda gördüğünüz kodu yazmanız önemlidir. Genel bilgi için <a href="/blog/kombi-hata-kodlari/">kombi hata kodları rehberimize</a> göz atabilirsiniz.</p>',
      },
    ],
    faq: [
      {
        q: 'Genel kontrol ile bakım arasındaki fark nedir?',
        a: 'Bakım, yanma odası ve brülör temizliği gibi temizlik ve ayar işlemlerini kapsar. Genel kontrol ise kombinin ve bağlantılarının durumunu değerlendirmeye odaklanır. Kontrol sırasında bakım ihtiyacı görülürse bu size ayrıca bildirilir.',
      },
      {
        q: 'Hata kodu bir kez çıktı ve geçti. Yine de kontrol ettirmeli miyim?',
        a: 'Tek seferlik bir kod; elektrik dalgalanması ya da kısa süreli gaz basıncı düşüşü gibi geçici bir nedenden kaynaklanabilir. Aynı kod tekrar ediyorsa ya da kombi davranışında değişiklik fark ediyorsanız kontrol önerilir.',
      },
      {
        q: 'Yeni taşındığım evde kombiyi kontrol ettirmem gerekir mi?',
        a: 'Kombinin son bakımının ne zaman yapıldığını bilmiyorsanız kış başlamadan bir kontrol ya da bakım yaptırmak, olası sorunları önceden görmenizi sağlar.',
      },
    ],
    related: ['kombi-tamirati', 'kombi-bakimi', 'acil-kombi-servisi'],
  },

  {
    slug: 'kombi-revizyonu',
    group: 'ana',
    name: 'Kombi Revizyonu',
    menuName: 'Kombi Revizyonu',
    formValue: 'Kombi Revizyonu',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombi revizyonu hakkında bilgi almak ve servis talebi oluşturmak istiyorum.',
    icon: 'cycle',
    image: 'saha-revizyon',
    imageAlt: 'Kapağı açık kombide fan ve yanma grubu',
    title: 'Ankara Kombi Revizyonu | Eski Kombiler İçin Kapsamlı Yenileme',
    description:
      'Yaşlanan kombilerde aşınan parçaların kapsamlı yenilenmesi ve detaylı temizlik. Revizyonun ne zaman mantıklı olduğunu birlikte değerlendirelim. Ankara geneli servis.',
    h1: 'Ankara Kombi Revizyonu',
    lead: 'Yıllardır çalışan bir kombide birden fazla parça aynı anda yıpranmış olabilir. Revizyon, bu parçaların planlı şekilde yenilenmesi ve cihazın kapsamlı biçimde temizlenmesidir.',
    short: 'Yaşlanan kombilerde aşınan parçaların planlı yenilenmesi ve kapsamlı temizlik.',
    sections: [
      {
        h2: 'Revizyon nedir?',
        html:
          '<p>Tek bir arızanın onarılmasından farklı olarak revizyonda kombinin genel durumu değerlendirilir; ömrünü tamamlamak üzere olan parçalar (örneğin conta ve bağlantı elemanları, elektrotlar, pompa, vana veya eşanjör) birlikte ele alınır. Cihaz detaylı şekilde temizlenir, ayarları yapılır ve uzun süre çalıştırılarak test edilir.</p>',
      },
      {
        h2: 'Revizyon ne zaman mantıklıdır?',
        html:
          ul([
            'Kombinin gövdesi ve ana eşanjörü sağlam, ancak birden fazla yardımcı parça yıpranmışsa',
            'Kombi için yedek parça bulunabiliyorsa',
            'Revizyon maliyeti, cihazın kalan kullanım ömrüyle orantılıysa',
          ]) +
          '<p>Revizyon her durumda en doğru seçenek değildir. Kombinin yaşı, parça bulunabilirliği ve toplam maliyet birlikte değerlendirilir; bu bilgiler size açıkça aktarılır, kararı siz verirsiniz.</p>',
      },
      {
        h2: 'Süreç',
        html:
          '<p>Önce kombi kontrol edilerek hangi parçaların yenilenmesi gerektiği belirlenir. Parça listesi ve ücret bilgisi paylaşıldıktan sonra onayınızla çalışma planlanır. Revizyon sonrası kombi ısıtma ve sıcak su modlarında test edilerek teslim edilir.</p>',
      },
    ],
    faq: [
      {
        q: 'Revizyon kombinin ömrünü uzatır mı?',
        a: 'Yıpranmış parçaların yenilenmesi ve cihazın temizlenmesi, kombinin daha uzun süre sorunsuz çalışmasına yardımcı olabilir. Ne kadar katkı sağlayacağı cihazın genel durumuna bağlıdır ve kontrol sonrasında değerlendirilir.',
      },
      {
        q: 'Revizyon mu yoksa yeni kombi mi?',
        a: 'Revizyon maliyeti yüksekse, parça bulmak zorsa ya da cihaz çok eskiyse yeni bir cihaz daha mantıklı olabilir. Kontrol sonrasında iki seçeneği maliyet ve beklenen kullanım süresi açısından karşılaştırmanız için bilgi veririz.',
      },
    ],
    related: ['parca-degisimi', 'kombi-bakimi', 'kombi-tamirati'],
  },

  {
    slug: 'parca-degisimi',
    group: 'diger',
    name: 'Kombi Parça Değişimi',
    menuName: 'Parça Değişimi',
    formValue: 'Parça Değişimi',
    image: 'saha-kontrol',
    imageAlt: 'Ön kapağı açılmış kombide parça kontrolü',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombimde parça değişimi gerekiyor. Servis talebi oluşturmak istiyorum.',
    icon: 'gear',
    illus: 'parts',
    title: 'Kombi Parça Değişimi Ankara | Fan, Pompa, Vana, Eşanjör',
    description:
      'Kombi fanı, sirkülasyon pompası, üç yollu vana, eşanjör, sensör ve kart gibi parçaların değişimi. Parça ve ücret bilgisi işlemden önce paylaşılır. Ankara geneli servis.',
    h1: 'Kombi Parça Değişimi',
    lead: 'Arızanın kaynağı bir parçaysa, değişim öncesinde hangi parçanın neden değişmesi gerektiği ve ücret bilgisi size iletilir. Orijinal ve uyumlu parça seçenekleri hakkında bilgi verilir.',
    short: 'Fan, pompa, vana, eşanjör, sensör ve elektronik kart değişimi.',
    sections: [
      {
        h2: 'Sık değişen kombi parçaları',
        html: table(
          ['Parça', 'Görevi', 'Arızada görülen belirti'],
          [
            ['Fan', 'Yanma havasını sağlar, atık gazı bacaya iter', 'Ses, ateşleme yapmama, fan hatası'],
            ['Sirkülasyon pompası', 'Suyu petekler arasında dolaştırır', 'Petekler ısınmaz, kombi aşırı ısınır'],
            ['Üç yollu vana', 'Isıtma ile sıcak su devresi arasında geçiş yapar', 'Sıcak su gelmez ya da petekler ısınmaz'],
            ['Plakalı eşanjör', 'Musluk suyunu ısıtır', 'Ilık ya da dalgalı sıcak su'],
            ['Ateşleme / iyonizasyon elektrodu', 'Alevi başlatır ve denetler', 'Ateşleme yapmama, sönme'],
            ['Sensörler (NTC, akış, basınç)', 'Sıcaklık, akış ve basıncı ölçer', 'Hata kodu, düzensiz çalışma'],
            ['Genleşme tankı', 'Isınan suyun genleşmesini karşılar', 'Basınç dalgalanması, ventilden su'],
            ['Elektronik kart', 'Kombinin tüm işlevlerini yönetir', 'Ekran sorunları, rastgele arızalar'],
          ]
        ),
      },
      {
        h2: 'Değişim sürecinde dikkat ettiklerimiz',
        html: ul([
          'Parça değişiminden önce arızanın gerçekten o parçadan kaynaklandığı kontrol edilir.',
          'Parçanın kombinizin modeline uygunluğu doğrulanır.',
          'Parça ve işçilik ücreti işlemden önce bildirilir, onayınız alınır.',
          'Değişim sonrası kombi tüm modlarda çalıştırılarak test edilir.',
        ], 'checklist'),
      },
    ],
    faq: [
      {
        q: 'Orijinal parça mı kullanıyorsunuz?',
        a: 'Kombinizin modeline göre orijinal ve uyumlu parça seçenekleri hakkında bilgi verilir; tercih ve ücret bilgisi işlemden önce sizinle paylaşılır.',
      },
      {
        q: 'Değişen parçaya garanti veriliyor mu?',
        a: 'Parça ve işçilik garantisinin kapsamı, kullanılan parçaya ve yapılan işleme göre değişir. Bu bilgi işlem öncesinde size açıkça bildirilir.',
      },
      {
        q: 'Parça stokta yoksa ne olur?',
        a: 'Bazı modeller için parça temini zaman alabilir. Bu durumda tahmini süre size bildirilir ve parça geldiğinde yeni ziyaret planlanır.',
      },
    ],
    related: ['kombi-tamirati', 'kombi-revizyonu', 'kombi-teknik-kontrol'],
  },

  {
    slug: 'acil-kombi-servisi',
    group: 'diger',
    name: 'Acil Kombi Servisi',
    menuName: 'Acil Kombi Servisi (7/24)',
    formValue: 'Acil Kombi Servisi',
    image: 'servis-ziyareti',
    imageAlt: 'Servis ziyaretine gelen teknisyen',
    wa: 'Merhaba, Kombi 7/24 Ankara. Acil kombi arızası için destek istiyorum.',
    icon: 'clock',
    illus: 'clock',
    title: 'Ankara Acil Kombi Servisi 7/24 | Kombi 7/24 Ankara',
    description:
      'Gece, hafta sonu ya da bayram fark etmeden kombi arızanız için 7/24 telefon ve WhatsApp ile ulaşın. Ankara’da acil kombi arızalarına öncelikli planlama.',
    h1: 'Ankara Acil Kombi Servisi (7/24)',
    lead: 'Kombi arızaları çoğu zaman en soğuk günlerde ve mesai dışında ortaya çıkar. Servis talepleri 7 gün 24 saat alınır; evde hiç ısınma yoksa ya da büyüyen bir su kaçağı varsa öncelikli olarak planlanır.',
    short: 'Gece, hafta sonu ve bayram dahil 7/24 servis talebi, öncelikli planlama.',
    sections: [
      {
        h2: 'Hangi durumlar acildir?',
        html:
          ul([
            'Kış günlerinde evde hiç ısınma yoksa, özellikle evde bebek, yaşlı veya hasta biri varsa',
            'Kombiden gelen su kaçağı büyüyorsa ya da elektrik bağlantısına yaklaşıyorsa',
            'Kombi ateşleme sırasında yüksek ses veya patlama sesi çıkarıyorsa (kombiyi kapatın)',
            'Basınç hızla düşüyor ve kombi sürekli arızaya geçiyorsa',
          ]) + safety,
      },
      {
        h2: 'Acil durumda en hızlı yol',
        html:
          '<p>Acil durumlarda en hızlı iletişim yolu telefondur. Arama sırasında ilçenizi, kombinizin markasını, belirtiyi ve ekrandaki hata kodunu iletmeniz durumu değerlendirmemizi kolaylaştırır. Telefona ulaşamazsanız WhatsApp üzerinden yazabilir ya da online servis kaydı oluşturabilirsiniz; talebiniz geri dönüş için kayda alınır.</p>' +
          '<p>Planlama ve ücret bilgisi arama sırasında size iletilir.</p>',
      },
    ],
    faq: [
      {
        q: 'Gece yarısı arayabilir miyim?',
        a: 'Evet. Servis hattımızdan 7 gün 24 saat talep alınır. Talebin aciliyetine ve konumunuza göre en uygun planlama yapılır.',
      },
      {
        q: 'Hafta sonu ve bayramlarda servis var mı?',
        a: 'Servis talepleri hafta sonu ve resmi tatillerde de alınır. Planlama, o günkü yoğunluğa göre telefonda netleştirilir.',
      },
      {
        q: 'Gaz kokusu alıyorum, sizi mi aramalıyım?',
        a: 'Hayır, önce 187 Doğal Gaz Acil hattını arayın. Gaz vanasını kapatın, elektrik anahtarlarına dokunmayın, ortamı havalandırın ve binadan çıkın. Gaz kaçağı giderildikten sonra kombinizin kontrolü için bize ulaşabilirsiniz.',
      },
    ],
    related: ['kombi-tamirati', 'kombi-su-kacagi', 'kombi-basinc-sorunu'],
  },
];



// Formdaki hizmet türü seçenekleri (montaj işletme tarafından doğrulanmadığı için yer almıyor)
const ORDER = ['kombi-tamirati', 'kombi-bakimi', 'kombi-revizyonu', 'kombi-anakart-tamiri', 'petek-temizligi', 'kalorifer-tesisati',
  'kombi-teknik-kontrol', 'kombi-sicak-su-sorunu', 'kombi-isitma-sorunu', 'kombi-basinc-sorunu', 'kombi-su-kacagi', 'parca-degisimi', 'acil-kombi-servisi'];
const all = [...baseServices, ...newServices];
export const services = ORDER.map((slug) => all.find((s) => s.slug === slug));
// Orijinal sitedeki servis formunun "Arıza / Talep Türü" seçenekleri (+ yeni hizmetler: anakart tamiri, kalorifer tesisatı)
export const formServiceOptions = [
  'Kombi Yıllık Bakımı', 'Kombi Tamiri / Onarım', 'Kombi Arızası', 'Acil Kombi Servisi', 'Kombi Revizyonu', 'Kombi Anakart Tamiri',
  'Petek Temizliği', 'Kalorifer Tesisatı', 'Kombi Arıza Tespiti', 'Parça Değişimi', 'Genel Servis Talebi',
  'Kombi hiç çalışmıyor / yanmıyor', 'Kombi ateşleme yapmıyor', 'Musluktan sıcak su gelmiyor', 'Petekler / radyatörler ısınmıyor',
  'Kalorifer / petekler geç ısınıyor', 'Kombi su akıtıyor / su kaçırıyor', 'Kombi basıncı düşüyor', 'Sürekli kombiye su eklemek gerekiyor',
  'Kombi basıncı yükseliyor', 'Kombi ekranında hata / arıza kodu var', 'Kombi ses yapıyor / gürültülü çalışıyor',
  'Kombi kendiliğinden sönüyor / kapanıyor', 'Kombi reset istiyor', 'Kombi suyu az ısıtıyor', 'Kombi fazla ısıtıyor', 'Diğer / Emin Değilim',
];
// Orijinal formdaki ilçe ve marka sıraları
export const formDistricts = ['Çankaya', 'Keçiören', 'Altındağ', 'Etimesgut', 'Gölbaşı', 'Mamak', 'Pursaklar', 'Sincan', 'Yenimahalle'];
export const formBrands = ['DemirDöküm', 'Vaillant', 'Baymak', 'Bosch', 'Buderus', 'E.C.A.', 'Viessmann', 'Ariston', 'Airfel', 'Protherm', 'Ferroli', 'Daikin', 'Alarko', 'Warmhaus', 'Immergas', 'Diğer'];
export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
