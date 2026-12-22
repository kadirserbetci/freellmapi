import { aiFor } from './ai-hedefler.mjs';
import { BRAND_NAMES } from './markalar.mjs';
// Hizmet sayfaları. Her sayfanın içeriği özgündür; ortak şablon yalnızca düzeni belirler.
// URL'ler mevcut sitedeki adreslerle aynı tutuldu (SEO değeri korunur); yeni sayfalar aynı yapıda eklendi.

const ul = (items, cls = 'dotlist') => `<ul class="${cls}">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const table = (head, rows) =>
  `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`)
    .join('')}</tbody></table></div>`;

const safety = `<aside class="callout callout--danger" aria-label="Gaz kokusu uyarısı"><p><strong>Gaz kokusu alırsanız</strong> kombiyi çalıştırmaya çalışmayın, elektrik anahtarlarına ve prizlere dokunmayın, gaz vanasını kapatın, pencereleri açın ve binadan çıkarak <strong>187 Doğal Gaz Acil</strong> hattını arayın. Bu durum teknik servisten önce acil müdahale gerektirir.</p></aside>`;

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
    image: 'ai-ekip-yanma',
    imageAlt: 'Arızalı fan motorunu kombiden söken teknisyen',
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
        a: 'Vaillant, DemirDöküm, Baymak, Bosch, Buderus, E.C.A., Viessmann, Ariston, Protherm, Ferroli, Airfel ve Alarko başta olmak üzere farklı marka ve modellerde hizmet veriyoruz. Kombi 7/24 Ankara profesyonel bir kombi teknik servisidir; bu markaların yetkili servisi değildir.',
      },
    ],
    related: ['kombi-ariza-tespiti', 'kombi-anakart-tamiri', 'kombi-bakimi'],
  },

  {
    slug: 'kombi-bakimi',
    group: 'ana',
    name: 'Kombi Bakımı',
    menuName: 'Kombi Bakımı',
    formValue: 'Kombi Yıllık Bakımı',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombi bakımı hakkında bilgi almak ve servis talebi oluşturmak istiyorum.',
    icon: 'brush',
    image: 'ai-ekip-bakim',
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
    related: ['petek-temizligi', 'kombi-ariza-tespiti', 'kombi-tamirati'],
  },

  {
    slug: 'petek-temizligi',
    group: 'ana',
    name: 'Petek Temizliği',
    menuName: 'Petek Temizliği',
    formValue: 'Petek Temizliği',
    wa: 'Merhaba, Kombi 7/24 Ankara. Petek temizliği hakkında bilgi almak ve servis talebi oluşturmak istiyorum.',
    icon: 'radiator',
    image: 'ai-petek-temizleme-makinesi',
    imageAlt: 'Petek temizleme makinesi radyatöre bağlıyken çalışan teknisyen, yanda tesisattan alınan kirli su',
    title: 'Ankara Petek Temizliği | Makineli Kalorifer Petek Temizliği',
    description:
      'Petekleriniz geç ısınıyor ya da alt kısmı soğuk kalıyorsa Ankara’da makineli petek temizliği. Petekler sökülmeden, banyodan bağlanan makineyle sırayla ve ilaçsız yıkanır; tesisat doldurulup test edilir.',
    h1: 'Ankara Makineli Petek Temizliği',
    lead: 'Yıllar içinde tesisatta biriken tortu ve çamur, sıcak suyun peteklerde dolaşmasını zorlaştırır. Petekler sökülmez: makine banyodaki peteğin vanasından tesisata bağlanır ve petekler sırayla, basınçlı hava ve suyla yıkanır. İlaç (kimyasal) kullanılmaz; diğer odalarda kir ve su olmaz.',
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
            'Petek temizleme makinesi <strong>banyodaki peteğin vanasından</strong> tesisata bağlanır; kombi korunacak şekilde devre ayarlanır. <strong>Petekler sökülmez.</strong>',
            'Diğer odalardaki peteklerin vanaları sırayla açılıp kapatılır; böylece her petek kendi sırasında, basınçlı hava ve su birlikte verilerek yıkanır. Hava darbeleri peteğin içindeki çamur ve tortuyu yerinden oynatır, su dışarı taşır. <strong>İlaç (kimyasal) kullanılmaz.</strong>',
            'Her petekten temiz su gelene kadar yıkamaya devam edilir; kirli su makineden hortumla banyodaki gidere aktarılır.',
            'Tesisat temiz suyla doldurulur.',
            'Peteklerin havası en son alınır, basınç ayarlanır ve kombi çalıştırılarak her petek kontrol edilir. Kombi, temiz suyla dolu tesisatla çalışmaya devam eder.',
          ]
            .map((s) => `<li>${s}</li>`)
            .join('') +
          '</ol>' +
          '<p>İşlem süresi petek sayısına, tesisatın yaşına ve kirlilik düzeyine göre değişir.</p>',
      },
      {
        h2: 'Evinizde kir ve dağınıklık olur mu?',
        html:
          '<p>Hayır. Petekler yerinden sökülmediği için odalarınızda kir, su veya dağınıklık olmaz.</p>' +
          ul([
            '<strong>Çalışma banyoda yapılır.</strong> Makine banyodaki peteğe bağlanır; kirli su doğrudan banyodaki gidere gider.',
            '<strong>Diğer odalara yalnızca vana için girilir.</strong> Teknisyen o odadaki peteğin vanasını açıp kapatır; odada başka bir işlem yapılmaz.',
            '<strong>Islanabilecek yerler yalnızca banyo ve kombinin bulunduğu küçük alandır.</strong> Bağlantı noktalarının altına kova konur; olası damlalar oraya akar.',
            '<strong>Gitmeden önce temizlenir.</strong> İş bitince banyo ve kombinin çevresi temizlenir, alan aldığımız gibi teslim edilir.',
          ]),
      },
      {
        h2: 'Petek temizliği ve kombi bakımı birlikte yapılmalı',
        html:
          '<p>Petek temizliği ile kombi bakımı birbirini tamamlar. Petekler temizlenip kombinin bakımı yapılmazsa, kirli eşanjör ve brülör yüzünden kombi verimli çalışamaz. Kombinin bakımı yapılıp petekler temizlenmezse, tesisattaki çamur kısa sürede yeniden eşanjöre ve pompaya taşınır. İkisinden biri yapılmadığında diğerinin etkisi tam görülmez.</p>' +
          ul([
            '<strong>Petek temizliği</strong> tesisattaki çamuru ve tortuyu alır; sıcak su peteklerde rahat dolaşır.',
            '<strong>Kombi bakımı</strong> brülörü, eşanjörü, fanı ve emniyet donanımlarını temizler ve kontrol eder; kombi temiz suyu verimli ısıtır.',
            'İkisi <strong>aynı ziyarette</strong> yapıldığında temizlenen tesisat kirli bir kombiye, bakımı yapılmış kombi de çamurlu bir tesisata bağlanmamış olur.',
          ]) +
          '<p>Bu yüzden petek temizliğini kombi bakımıyla birlikte yaptırmanızı öneririz. <a href="/fiyat-teklifi/?hizmet=bakim-petek">İkisi için birlikte fiyat teklifi alın</a>.</p>',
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
        a: 'Hayır. Petekler sökülmez; makine banyodaki peteğin vanasından tesisata bağlanır, diğer odalara yalnızca vanaları açıp kapatmak için girilir. Islanabilecek yerler banyo ve kombinin bulunduğu küçük alandır; bağlantıların altına kova konur ve iş bitince bu alanlar temizlenip öyle ayrılırız.',
      },
      {
        q: 'Petek temizliğinde petekler sökülüyor mu?',
        a: 'Hayır. Makine banyodaki peteğin vanasından tesisata bağlanır. Diğer peteklerin vanaları sırayla açılıp kapatılarak her petek yerinde yıkanır.',
      },
      {
        q: 'Petek temizliğinde ilaç veya kimyasal kullanılıyor mu?',
        a: 'Hayır. Petekler basınçlı hava ve suyla sırayla yıkanır; ilaç (kimyasal) kullanılmaz. Yıkamadan sonra tesisat temiz suyla doldurulur, havası alınır ve kombi temiz suyla çalışmaya devam eder.',
      },
      {
        q: 'Petek temizliğini kombi bakımıyla birlikte mi yaptırmalıyım?',
        a: 'Evet, öneririz. Petek temizliği tesisatı, kombi bakımı kombinin kendisini temizler; ikisi birbirini tamamlar. Biri yapılmazsa diğerinin etkisi tam görülmez. İkisi aynı ziyarette yapılabilir.',
      },
      {
        q: 'Petek temizliğinden sonra petekler hemen ısınır mı?',
        a: 'Temizlik sonrası sistem doldurulup havası alındıktan sonra kombi çalıştırılır ve petekler kontrol edilir. Isınmanın dengesi tesisatın tasarımına da bağlıdır; uzak peteklerde fark devam ediyorsa vana ayarları gözden geçirilir.',
      },
    ],
    related: ['kombi-bakimi', 'kombi-revizyonu', 'kombi-ariza-tespiti'],
  },

  {
    slug: 'kombi-ariza-tespiti',
    group: 'ana',
    name: 'Kombi Arıza Tespiti',
    menuName: 'Kombi Arıza Tespiti',
    symptom: 'Hata kodu veriyor',
    formValue: 'Kombi Arıza Tespiti',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombimde arıza tespiti / genel kontrol yaptırmak istiyorum.',
    icon: 'check',
    illus: 'clipboard',
    image: 'ai-ekip-olcum',
    imageAlt: 'Ön kapağı açık kombide ölçüm cihazıyla kontrol',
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
          '<p>Hata kodları markadan markaya farklıdır; aynı kod iki farklı markada farklı bir arızayı gösterebilir. Bu yüzden servis kaydında kombinizin markasını ve ekranda gördüğünüz kodu yazmanız önemlidir.</p>',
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
    related: ['kombi-tamirati', 'kombi-anakart-tamiri', 'kombi-bakimi'],
  },

  {
    slug: 'kombi-revizyonu',
    group: 'ana',
    name: 'Kombi Revizyonu',
    menuName: 'Kombi Revizyonu',
    formValue: 'Kombi Revizyonu',
    wa: 'Merhaba, Kombi 7/24 Ankara. Kombi revizyonu hakkında bilgi almak ve servis talebi oluşturmak istiyorum.',
    icon: 'cycle',
    image: 'ai-ekip-revizyon',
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
    related: ['kombi-bakimi', 'kombi-tamirati', 'petek-temizligi'],
  },

];



// Formdaki hizmet türü seçenekleri (montaj işletme tarafından doğrulanmadığı için yer almıyor)
const ORDER = ['kombi-tamirati', 'kombi-bakimi', 'kombi-revizyonu', 'kombi-anakart-tamiri', 'petek-temizligi', 'kombi-ariza-tespiti'];
const all = [...baseServices, ...newServices];
export const services = ORDER.map((slug) => all.find((s) => s.slug === slug));
// Orijinal sitedeki servis formunun "Arıza / Talep Türü" seçenekleri (+ yeni hizmetler: anakart tamiri, kalorifer tesisatı)
export const formServiceOptions = [
  'Kombi Yıllık Bakımı', 'Kombi Tamiri / Onarım', 'Kombi Arızası', 'Kombi Revizyonu', 'Kombi Anakart Tamiri',
  'Petek Temizliği', 'Kombi Arıza Tespiti', 'Parça Değişimi', 'Genel Servis Talebi',
  'Kombi hiç çalışmıyor / yanmıyor', 'Kombi ateşleme yapmıyor', 'Musluktan sıcak su gelmiyor', 'Petekler / radyatörler ısınmıyor',
  'Kalorifer / petekler geç ısınıyor', 'Kombi su akıtıyor / su kaçırıyor', 'Kombi basıncı düşüyor', 'Sürekli kombiye su eklemek gerekiyor',
  'Kombi basıncı yükseliyor', 'Kombi ekranında hata / arıza kodu var', 'Kombi ses yapıyor / gürültülü çalışıyor',
  'Kombi kendiliğinden sönüyor / kapanıyor', 'Kombi reset istiyor', 'Kombi suyu az ısıtıyor', 'Kombi fazla ısıtıyor', 'Diğer / Emin Değilim',
];
// Orijinal formdaki ilçe ve marka sıraları
export const formDistricts = ['Çankaya', 'Keçiören', 'Altındağ', 'Etimesgut', 'Gölbaşı', 'Mamak', 'Pursaklar', 'Sincan', 'Yenimahalle'];
export const formBrands = [...BRAND_NAMES, 'Diğer'];
// Yapay zekâ görselleri (src/content/ai-gorseller.json) hizmet görsellerinin yerine geçer
for (const s of services) { const g = aiFor('hizmet:' + s.slug); if (g) { s.image = g.name; s.imageAlt = g.title; } }
// İşletme sahibinin isteği (Aralık 2026): gerçek saha fotoğrafları yalnızca “Sahadan gerçek kareler” bölümlerinde;
// hizmet sayfalarının üst görseli ve kartlar yapay zekâ görselidir.
// İşletme sahibinin isteği (Aralık 2026): kombi bakımı sayfasının üst görseli daha iyi bir yapay zekâ görseli olsun
{ const b = services.find((s) => s.slug === 'kombi-bakimi'); b.ustGorsel = 'ai-kombi-bakimi'; b.ustAlt = 'Ön kapağı açılmış kombide fırçayla yanma odası ve brülör temizliği yapan teknisyen'; }
export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));
